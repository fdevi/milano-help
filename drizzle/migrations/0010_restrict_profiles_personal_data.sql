CREATE FUNCTION public.get_profili_pubblici(_user_ids uuid[])
RETURNS TABLE(user_id uuid, nome text, cognome text, avatar_url text, quartiere text, nome_attivita text, tipo_account text, created_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT p.user_id, p.nome, p.cognome, p.avatar_url, p.quartiere, p.nome_attivita, p.tipo_account, p.created_at
  FROM public.profiles p
  WHERE auth.uid() IS NOT NULL AND p.user_id = ANY(_user_ids)
$$;

CREATE FUNCTION public.get_contatti_annunci(_annuncio_ids uuid[])
RETURNS TABLE(annuncio_id uuid, email text, telefono text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT a.id,
    CASE WHEN a.mostra_email OR p.mostra_email THEN p.email END,
    CASE WHEN a.mostra_telefono OR p.mostra_telefono THEN p.telefono END
  FROM public.annunci a
  JOIN public.profiles p ON p.user_id = a.user_id
  WHERE auth.uid() IS NOT NULL
    AND a.id = ANY(_annuncio_ids)
    AND (a.stato = 'attivo' OR a.user_id = auth.uid()
      OR public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'))
$$;

CREATE FUNCTION public.get_profili_moderazione(_user_ids uuid[])
RETURNS TABLE(user_id uuid, nome text, cognome text, email text, username text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT p.user_id, p.nome, p.cognome, p.email, p.username
  FROM public.profiles p
  WHERE (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'))
    AND p.user_id = ANY(_user_ids)
$$;

CREATE FUNCTION public.conta_utenti_bloccati()
RETURNS integer
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT CASE WHEN public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator')
    THEN (SELECT count(*)::integer FROM public.profiles p WHERE p.bloccato) ELSE 0 END
$$;

REVOKE ALL ON FUNCTION public.get_profili_pubblici(uuid[]), public.get_contatti_annunci(uuid[]), public.get_profili_moderazione(uuid[]), public.conta_utenti_bloccati() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_profili_pubblici(uuid[]), public.get_contatti_annunci(uuid[]), public.get_profili_moderazione(uuid[]), public.conta_utenti_bloccati() TO authenticated, service_role;

CREATE POLICY "Admin can view all profiles" ON public.profiles FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
DROP POLICY "Authenticated users can view all profiles" ON public.profiles;