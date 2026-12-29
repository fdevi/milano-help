import { supabase } from "@/integrations/supabase/client";

/**
 * Other people's profiles are readable only through these lookups, which return
 * no personal data. Read the profiles table directly only for the signed-in
 * user's own row or on admin-only pages.
 */
export async function fetchPublicProfiles(userIds: (string | null | undefined)[]) {
  const ids = [...new Set(userIds.filter((id): id is string => !!id))];
  if (ids.length === 0) return [];
  const { data } = await supabase.rpc("get_profili_pubblici", { _user_ids: ids });
  return data ?? [];
}

export async function fetchPublicProfile(userId: string | null | undefined) {
  return (await fetchPublicProfiles([userId]))[0] ?? null;
}

/** Contacts the author agreed to show, for signed-in users. */
export async function fetchListingContacts(annuncioIds: string[]) {
  if (annuncioIds.length === 0) return [];
  const { data } = await supabase.rpc("get_contatti_annunci", { _annuncio_ids: annuncioIds });
  return data ?? [];
}

/** Author name and email for admins and moderators. */
export async function fetchModerationProfiles(userIds: string[]) {
  if (userIds.length === 0) return [];
  const { data } = await supabase.rpc("get_profili_moderazione", { _user_ids: userIds });
  return data ?? [];
}
