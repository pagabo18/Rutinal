-- Rutinal · especialista principal de cada atleta
--
-- profiles.created_by  = quién creó la cuenta (no cambia; ya existía).
-- profiles.principal_id = el especialista del que depende el atleta ahora (solo se asigna solo a
-- cuentas de atleta: sin especialidades y sin admin; a las demás, solo si el admin lo elige):
--   * al crear la cuenta desde la app del especialista, es quien la creó;
--   * si el atleta se registró solo, es el primer especialista cuya invitación acepta;
--   * si se termina el vínculo con su principal, pasa al especialista activo más antiguo
--     que le quede (o a nadie);
--   * si el principal se desactiva, el atleta sigue activo y lo conserva (el admin lo ve
--     como «sin especialista activo» para reasignarlo); si se borra, queda en null;
--   * el admin lo puede cambiar (función admin-users, acción save con `principal`).
-- El cliente no puede escribir en profiles (no hay políticas de UPDATE ni permisos), así
-- que solo lo cambian este trigger y las funciones del servidor.

alter table public.profiles
  add column if not exists principal_id uuid references auth.users(id) on delete set null;
alter table public.profiles drop constraint if exists profiles_principal_not_self;
alter table public.profiles add constraint profiles_principal_not_self check (principal_id is null or principal_id <> id);
create index if not exists profiles_principal_idx on public.profiles (principal_id);
create index if not exists profiles_created_by_idx on public.profiles (created_by);

-- Relleno de lo que ya existe
-- 1) cuentas creadas por un especialista: su creador
update public.profiles p set principal_id = p.created_by
 where p.principal_id is null and p.created_by is not null and p.created_by <> p.id;
-- 2) el resto: el especialista activo más antiguo (sin contar el vínculo con uno mismo)
update public.profiles p set principal_id = x.specialist_id
  from (select distinct on (l.client_id) l.client_id, l.specialist_id
          from public.links l
         where l.status = 'active' and l.client_id is not null and l.client_id <> l.specialist_id
         order by l.client_id, coalesce(l.accepted_at, l.created_at)) x
 where x.client_id = p.id and p.principal_id is null and cardinality(p.specialties) = 0 and not p.is_admin;

-- Mantenerlo al día con los vínculos
create or replace function private.links_set_principal() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.client_id is null or new.client_id = new.specialist_id then return null; end if;
  if new.status = 'active' and (tg_op = 'INSERT' or old.status is distinct from 'active') then
    update public.profiles set principal_id = new.specialist_id
     where id = new.client_id and principal_id is null and cardinality(specialties) = 0 and not is_admin;
  elsif tg_op = 'UPDATE' and new.status = 'ended' and old.status in ('pending', 'active') then
    -- ¿Le queda algún vínculo (activo o por aceptar) con ese especialista? Si no, y era su principal, pasa al siguiente.
    if not exists (select 1 from public.links l
                    where l.client_id = new.client_id and l.specialist_id = new.specialist_id
                      and l.status in ('pending', 'active')) then
      update public.profiles p
         set principal_id = (select l.specialist_id from public.links l
                              where l.client_id = new.client_id and l.status = 'active' and l.specialist_id <> new.client_id
                              order by coalesce(l.accepted_at, l.created_at) limit 1)
       where p.id = new.client_id and p.principal_id = new.specialist_id;
    end if;
  end if;
  return null;
end $$;
revoke all on function private.links_set_principal() from public, anon, authenticated;

drop trigger if exists links_principal on public.links;
create trigger links_principal after insert or update of status on public.links
  for each row execute function private.links_set_principal();

-- Las listas de vínculos dicen quién es el principal (para marcarlo en la app)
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
                             'since', l.accepted_at, 'keys', to_jsonb(private.role_keys(l.role))) order by l.accepted_at)
                           from public.links l join public.profiles sp on sp.id = l.specialist_id
                           where l.client_id = me.id and l.status = 'active'), '[]'::jsonb),
    'as_specialist', coalesce((select jsonb_agg(x.j order by x.ord) from (
        select l.created_at as ord, jsonb_build_object('id', l.id, 'role', l.role, 'status', l.status, 'code', l.code, 'since', coalesce(l.accepted_at, l.created_at),
                 'client_id', l.client_id, 'name', case when c.id is null then null else private.shown_name(c) end, 'username', c.username,
                 'principal', c.principal_id is not distinct from me.id and c.id is not null,
                 'created_by_me', c.created_by is not distinct from me.id and c.id is not null,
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
