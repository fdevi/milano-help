import { createClient } from "npm:@supabase/supabase-js@2";

const SITE_URL = "https://www.milanohelp.it";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function handler(req: Request): Promise<Response> {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) return json({ error: "RESEND_API_KEY not configured" }, 500);

    const db = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
      { auth: { persistSession: false, autoRefreshToken: false } },
    );

    // 1. Solo amministratori e moderatori possono far partire l'email.
    const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
    if (!token) return json({ error: "Unauthorized" }, 401);
    const { data: auth, error: authError } = await db.auth.getUser(token);
    if (authError || !auth.user) return json({ error: "Unauthorized" }, 401);

    const { data: roles, error: rolesError } = await db
      .from("user_roles").select("role")
      .eq("user_id", auth.user.id).in("role", ["admin", "moderator"]);
    if (rolesError) throw new Error(`user_roles: ${rolesError.message}`);
    if (!roles?.length) return json({ error: "Forbidden" }, 403);

    // 2. Dal browser si accettano solo ID e stato atteso. Email, nome, titolo e
    //    motivo arrivano dal database; eventuali altri campi sono ignorati.
    const { annuncioId, stato } = await req.json();
    if (typeof annuncioId !== "string" || !["attivo", "rifiutato"].includes(stato)) {
      return json({ error: "Invalid fields" }, 400);
    }

    const { data: annuncio, error: annuncioError } = await db
      .from("annunci").select("id, titolo, stato, motivo_rifiuto, user_id")
      .eq("id", annuncioId).maybeSingle();
    if (annuncioError) throw new Error(`annunci: ${annuncioError.message}`);
    if (!annuncio) return json({ error: "Annuncio non trovato" }, 404);

    // 3. Lo stato reale deve corrispondere: altrimenti nessuna email.
    if (annuncio.stato !== stato) {
      console.error("Email bloccata: stato non aggiornato", {
        annuncioId, atteso: stato, reale: annuncio.stato, richiestaDa: auth.user.id,
      });
      return json({ error: "Stato non aggiornato", atteso: stato, reale: annuncio.stato }, 409);
    }

    const { data: profilo, error: profiloError } = await db
      .from("profiles").select("email, nome").eq("user_id", annuncio.user_id).maybeSingle();
    if (profiloError) throw new Error(`profiles: ${profiloError.message}`);
    if (!profilo?.email) return json({ error: "Email autore assente" }, 422);

    const approvato = stato === "attivo";
    const nome = esc(profilo.nome || "utente");
    const titolo = esc(annuncio.titolo);
    const link = approvato ? `${SITE_URL}/annuncio/${annuncio.id}` : `${SITE_URL}/miei-annunci`;
    const testo = approvato
      ? `<h2 style="color:#0d9668;">Buongiorno ${nome}!</h2>
         <p>Il tuo annuncio <strong>"${titolo}"</strong> è stato approvato ed è ora visibile su Milano Help.</p>
         <p>Puoi vederlo cliccando il pulsante qui sotto:</p>`
      : `<h2 style="color:#dc2626;">Ciao ${nome},</h2>
         <p>Purtroppo il tuo annuncio <strong>"${titolo}"</strong> non è stato approvato.</p>
         ${annuncio.motivo_rifiuto ? `<p><strong>Motivo:</strong> ${esc(annuncio.motivo_rifiuto)}</p>` : ""}
         <p>Puoi modificare l'annuncio e riprovare dalla sezione "I miei annunci".</p>`;

    const html = `
      <div style="font-family:'Plus Jakarta Sans',sans-serif;max-width:600px;margin:0 auto;background:#ffffff;padding:32px;">
        <div style="text-align:center;margin-bottom:24px;">
          <img src="${SITE_URL}/logo/logo-email-header.png?v=2" alt="Milano Help" width="300" style="display:block;margin:0 auto;width:300px;height:auto;">
        </div>
        ${testo}
        <a href="${link}" style="display:inline-block;background:#0d9668;color:white;padding:12px 24px;border-radius:12px;text-decoration:none;margin-top:16px;">
          ${approvato ? "Vedi il tuo annuncio" : "Vai ai miei annunci"}
        </a>
        <p style="margin-top:24px;color:#888;font-size:12px;">
          ${approvato ? "Grazie per far parte della community di Milano Help!" : "Se hai domande, contattaci tramite la pagina Contatti."}
        </p>
      </div>`;

    // 4. Invio, controllando anche la risposta di Resend.
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendApiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Milano Help <noreply@milanohelp.it>",
        to: [profilo.email],
        subject: `Il tuo annuncio "${String(annuncio.titolo).replace(/[\r\n]+/g, " ")}" è stato ${approvato ? "approvato" : "rifiutato"}`,
        html,
      }),
    });
    const dettagli = await res.text();
    if (!res.ok) {
      console.error(`Resend [${res.status}]: ${dettagli}`);
      return json({ error: "Invio email non riuscito", status: res.status, dettagli }, 502);
    }
    console.log("Email inviata", { annuncioId, stato, dettagli });
    return json({ success: true });
  } catch (error) {
    console.error("notify-annuncio-status:", error);
    return json({ error: "Errore interno" }, 500);
  }
}

if (import.meta.main) Deno.serve(handler);
