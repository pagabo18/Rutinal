-- Rutinal · que lo asignado sí llegue al atleta (dic 2026)
-- 1) rutinal_invite_user(usuario, servicios): el especialista invita a alguien que YA tiene cuenta por su usuario.
--    Crea vínculos pendientes reservados para esa persona; la app del atleta se lo muestra al abrir y acepta con un toque.
-- 2) rutinal_my_links: cada atleta trae `seen` (si esa cuenta ya entró alguna vez), para avisar al especialista
--    cuando le asigna cosas a una cuenta que nadie ha abierto.
-- 3) rutinal_invite_preview: trae `creator` (si quien invita creó la cuenta) para el texto de la invitación.
-- Sin tablas ni columnas nuevas.

create or replace function public.rutinal_invite_user(p_username text, p_roles text[])
returns jsonb language plpgsql security definer set search_path = '' as $$
declare me public.profiles; c public.profiles; v_code text; i int; roles text[]; r text; n int := 0;
begin
  me := private.me();
  if me.id is null then return jsonb_build_object('ok', false, 'error', 'session'); end if;
  select array_agg(distinct x) into roles from unnest(coalesce(p_roles, '{}')) x where x = any(me.specialties);
  if roles is null or array_length(roles, 1) is null or array_length(roles, 1) <> (select count(distinct x) from unnest(p_roles) x) then
    return jsonb_build_object('ok', false, 'error', 'forbidden');
  end if;
  select * into c from public.profiles where username = lower(btrim(coalesce(p_username, ''))) and active;
  if c.id is null then return jsonb_build_object('ok', false, 'error', 'no_user'); end if;
  if c.id = me.id then return jsonb_build_object('ok', false, 'error', 'own_code'); end if;
  delete from public.links where status = 'pending' and created_at < now() - interval '14 days';
  if (select count(*) from public.links where specialist_id = me.id and status = 'pending') >= 20 then
    return jsonb_build_object('ok', false, 'error', 'too_many');
  end if;
  -- una invitación anterior sin aceptar para la misma persona se reemplaza
  delete from public.links where specialist_id = me.id and client_id = c.id and status = 'pending';
  for i in 1..5 loop
    v_code := (select string_agg(substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789', 1 + (get_byte(extensions.gen_random_bytes(1), 0) % 31), 1), '') from generate_series(1, 8));
    if not exists (select 1 from public.links where code = v_code) then
      foreach r in array roles loop
        if not exists (select 1 from public.links where specialist_id = me.id and client_id = c.id and role = r and status = 'active') then
          insert into public.links (specialist_id, client_id, role, code) values (me.id, c.id, r, v_code);
          n := n + 1;
        end if;
      end loop;
      if n = 0 then return jsonb_build_object('ok', true, 'already', true, 'name', private.shown_name(c)); end if;
      return jsonb_build_object('ok', true, 'already', false, 'code', v_code, 'name', private.shown_name(c), 'roles', to_jsonb(roles));
    end if;
  end loop;
  return jsonb_build_object('ok', false, 'error', 'server');
end $$;
revoke all on function public.rutinal_invite_user(text, text[]) from public, anon;
grant execute on function public.rutinal_invite_user(text, text[]) to authenticated;

create or replace function public.rutinal_invite_preview(p_code text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare me public.profiles; sp public.profiles; v_code text := upper(btrim(coalesce(p_code, ''))); v_spec uuid; roles text[]; keys text[];
begin
  me := private.me();
  if me.id is null then return jsonb_build_object('ok', false, 'error', 'session'); end if;
  select min(specialist_id::text)::uuid, array_agg(role order by role) into v_spec, roles
    from public.links where code = v_code and status = 'pending' and created_at > now() - interval '14 days';
  if v_spec is null then return jsonb_build_object('ok', false, 'error', 'bad_code'); end if;
  if v_spec = me.id then return jsonb_build_object('ok', false, 'error', 'own_code'); end if;
  select * into sp from public.profiles where id = v_spec and active;
  if sp.id is null then return jsonb_build_object('ok', false, 'error', 'bad_code'); end if;
  select array_agg(distinct k) into keys from unnest(roles) r, unnest(private.role_keys(r)) k;
  return jsonb_build_object('ok', true, 'role', roles[1], 'roles', to_jsonb(roles), 'specialist', private.shown_name(sp), 'username', sp.username,
                            'creator', me.created_by is not distinct from sp.id, 'keys', to_jsonb(keys));
end $$;

CREATE OR REPLACE FUNCTION public.rutinal_my_links()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare me public.profiles; d7 text := to_char((now() at time zone 'America/Mexico_City')::date - 6, 'YYYY-MM-DD');
begin
  me := private.me();
  if me.id is null then return jsonb_build_object('ok', false, 'error', 'session'); end if;
  return jsonb_build_object('ok', true,
    'as_client', coalesce((select jsonb_agg(jsonb_build_object('id', l.id, 'role', l.role, 'name', private.shown_name(sp), 'username', sp.username,
                             'principal', me.principal_id is not distinct from sp.id,
                             'own_routines', l.can_own_routines, 'self', l.specialist_id = me.id,
                             'since', l.accepted_at, 'keys', to_jsonb(private.role_keys(l.role))) order by l.accepted_at)
                           from public.links l join public.profiles sp on sp.id = l.specialist_id
                           where l.client_id = me.id and l.status = 'active'), '[]'::jsonb),
    'as_specialist', coalesce((select jsonb_agg(x.j order by x.ord) from (
        select l.created_at as ord, jsonb_build_object('id', l.id, 'role', l.role, 'status', l.status, 'code', l.code, 'since', coalesce(l.accepted_at, l.created_at),
                 'client_id', l.client_id, 'name', case when c.id is null then null else private.shown_name(c) end, 'username', c.username,
                 'principal', c.principal_id is not distinct from me.id and c.id is not null,
                 'created_by_me', c.created_by is not distinct from me.id and c.id is not null,
                 'seen', (select u.last_sign_in_at is not null from auth.users u where u.id = c.id),
                 'own_routines', l.can_own_routines,
                 'last_activity', (select max(d.updated_at) from public.user_docs d where d.user_id = l.client_id and d.key = any(private.role_keys(l.role))),
                 'meals7', case when l.role = 'nutriologo' then (select count(*) from public.user_docs d where d.user_id = l.client_id and d.key = 'meal_log' and d.sub >= d7 and d.value is not null and d.value <> '{}'::jsonb) end,
                 'workouts7', case when l.role in ('coach','fisioterapeuta') then (select count(*) from public.user_docs d where d.user_id = l.client_id and d.key = 'gym_logs' and d.sub >= d7 and coalesce(d.value->>'done', '') = 'true') end,
                 'pain7', case when l.role in ('coach','fisioterapeuta') then (
                     select max(q.v) from (
                       select private.safe_num(d.value->'feel'->>'pain') as v
                         from public.user_docs d
                        where d.user_id = l.client_id and d.key = 'gym_logs' and d.sub >= d7
                       union all
                       select private.safe_num(s.value->>'pain')
                         from public.user_docs d
                              cross join lateral jsonb_each(case when jsonb_typeof(d.value->'ex') = 'object' then d.value->'ex' else '{}'::jsonb end) e
                              cross join lateral jsonb_array_elements(case when jsonb_typeof(e.value) = 'array' then e.value else '[]'::jsonb end) s
                        where d.user_id = l.client_id and d.key = 'gym_logs' and d.sub >= d7
                          and jsonb_typeof(s.value) = 'object' and coalesce(s.value->>'done', '') = 'true'
                     ) q where q.v between 0 and 10) end
               ) as j
        from public.links l left join public.profiles c on c.id = l.client_id
        where l.specialist_id = me.id and l.status in ('pending','active')) x), '[]'::jsonb));
end $function$;
