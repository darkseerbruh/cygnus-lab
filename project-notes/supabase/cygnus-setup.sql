-- Cygnus Lab: progress saving. Paste all of this into Supabase > SQL Editor > New query, then click Run.
-- Adds ONE small table and two functions. Does not touch anything else in this project.

create table if not exists public.cygnus_stations (
  code        text primary key,
  progress    jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);

-- Nobody can read or write the table directly from the website. Only the two functions below can.
alter table public.cygnus_stations enable row level security;
revoke all on public.cygnus_stations from anon, authenticated;

-- The only station code that exists. Any other code is refused.
insert into public.cygnus_stations (code) values ('[MORGAN-CODE]'), ('ARIELLETEST') on conflict do nothing;

-- Typing is forgiving: case, spaces and dashes don't matter ("morgan one one" works).
create or replace function public.cygnus_norm(p text) returns text
language sql immutable as $$ select upper(regexp_replace(coalesce(p,''), '[^A-Za-z0-9]', '', 'g')) $$;

create or replace function public.cygnus_load(p_code text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare r public.cygnus_stations;
begin
  select * into r from public.cygnus_stations where code = public.cygnus_norm(p_code);
  if not found then return jsonb_build_object('status','unknown_code'); end if;
  return jsonb_build_object('status','ok','progress',r.progress,'updated_at',r.updated_at);
end $$;

create or replace function public.cygnus_save(p_code text, p_progress jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if pg_column_size(p_progress) > 50000 then return jsonb_build_object('status','too_big'); end if;
  update public.cygnus_stations set progress = p_progress, updated_at = now()
   where code = public.cygnus_norm(p_code);
  if not found then return jsonb_build_object('status','unknown_code'); end if;
  return jsonb_build_object('status','ok');
end $$;

revoke all on function public.cygnus_load(text), public.cygnus_save(text,jsonb) from public;
grant execute on function public.cygnus_load(text), public.cygnus_save(text,jsonb) to anon;
