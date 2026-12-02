-- Rutinal · ¿el atleta puede crear sus propias rutinas?
--
-- links.can_own_routines: lo decide el especialista para cada atleta (en todos sus vínculos con él).
-- Apagado por defecto, también en los vínculos que ya existen: el atleta entrena lo que le asignan.
-- La app del atleta oculta crear, importar, editar y mover rutinas si algún especialista que le da
-- entrenamiento (coach o fisioterapeuta) lo tiene apagado. Sin especialista, o con uno mismo, se puede todo.
-- Solo se cambia con rutinal_set_own_routines (el cliente no escribe en links).

alter table public.links add column if not exists can_own_routines boolean not null default false;

create or replace function public.rutinal_set_own_routines(p_client uuid, p_allow boolean) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me public.profiles; n int;
begin
  me := private.me();
  if me.id is null then return jsonb_build_object('ok', false, 'error', 'session'); end if;
  if p_client is null or p_allow is null then return jsonb_build_object('ok', false, 'error', 'bad'); end if;
  update public.links set can_own_routines = p_allow
   where specialist_id = me.id and client_id = p_client and status = 'active';
  get diagnostics n = row_count;
  if n = 0 then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  return jsonb_build_object('ok', true, 'allow', p_allow);
end $$;
revoke all on function public.rutinal_set_own_routines(uuid, boolean) from public, anon;
grant execute on function public.rutinal_set_own_routines(uuid, boolean) to authenticated;

-- Las listas de vínculos dicen si el atleta puede crear rutinas (y, del lado del atleta, si el vínculo es con uno mismo)
create or replace function public.rutinal_my_links()
 returns jsonb
 language plpgsql
 security definer
 set search_path to ''
as $function$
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
