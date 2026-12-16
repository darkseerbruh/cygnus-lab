-- Playtest notes from the tester code (ARIELLETEST). Separate from game saves, so notes never eat the 50 KB save budget.
create table if not exists public.cygnus_feedback (
  id bigserial primary key,
  code text not null,
  created_at timestamptz not null default now(),
  entry jsonb not null
);
alter table public.cygnus_feedback enable row level security;
revoke all on public.cygnus_feedback from anon, authenticated;

create or replace function public.cygnus_fb_ok(p_code text) returns boolean
language sql immutable as $$ select upper(regexp_replace(coalesce(p_code,''),'[^A-Za-z0-9]','','g')) in ('ARIELLETEST') $$;

create or replace function public.cygnus_fb_add(p_code text, p_entry jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare n int; new_id bigint;
begin
  if not cygnus_fb_ok(p_code) then return jsonb_build_object('status','not_tester'); end if;
  if pg_column_size(p_entry) > 12000 then return jsonb_build_object('status','too_big'); end if;
  select count(*) into n from cygnus_feedback where code = 'ARIELLETEST';
  if n >= 3000 then return jsonb_build_object('status','full'); end if;
  insert into cygnus_feedback(code, entry) values ('ARIELLETEST', p_entry) returning id into new_id;
  return jsonb_build_object('status','ok','id',new_id);
end $$;

create or replace function public.cygnus_fb_list(p_code text) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not cygnus_fb_ok(p_code) then return jsonb_build_object('status','not_tester'); end if;
  return jsonb_build_object('status','ok','items', coalesce((select jsonb_agg(jsonb_build_object('id',id,'at',created_at,'entry',entry) order by id)
    from cygnus_feedback where code = 'ARIELLETEST'), '[]'::jsonb));
end $$;

create or replace function public.cygnus_fb_del(p_code text, p_id bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not cygnus_fb_ok(p_code) then return jsonb_build_object('status','not_tester'); end if;
  delete from cygnus_feedback where id = p_id and code = 'ARIELLETEST';
  return jsonb_build_object('status','ok');
end $$;

revoke all on function public.cygnus_fb_add(text,jsonb), public.cygnus_fb_list(text), public.cygnus_fb_del(text,bigint) from public;
grant execute on function public.cygnus_fb_add(text,jsonb), public.cygnus_fb_list(text), public.cygnus_fb_del(text,bigint) to anon;
