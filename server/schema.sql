create schema if not exists rr;
revoke all on schema rr from public, anon, authenticated;
create sequence if not exists rr.ver;
create table if not exists rr.docs (col text not null, id text not null, d jsonb, v bigint not null, del boolean not null default false, at timestamptz not null default now(), primary key (col, id));
create index if not exists docs_v on rr.docs (v);
create index if not exists docs_to on rr.docs ((d->>'to')) where col = 'reports';
create table if not exists rr.acct (uid uuid primary key references auth.users(id) on delete cascade, nm text not null unique, name text not null, born timestamptz not null default now());
create table if not exists rr.gate (k text primary key, n int not null, t timestamptz not null default now());
alter table rr.docs enable row level security;
alter table rr.acct enable row level security;
alter table rr.gate enable row level security;

/* bir oyuncunun görebileceği kayıtlar; rakibin askeri, hammaddesi, araştırması hiç gönderilmez */
create or replace function rr.view(me text, since bigint) returns jsonb language sql stable set search_path = '' as $$
with cv as (select coalesce(max(v), 0) v from rr.docs),
clan as (select id, d->'m' m from rr.docs where col = 'allies' and not del and d->'m' ? me limit 1),
own as (select id, d from rr.docs where col = 'villages' and not del and d->>'o' = me),
z as (select '[0,0,0,0,0,0,0,0,0]'::jsonb z9),
r as (
  select col, id, del, d, v from rr.docs where v > since and (since > 0 or not del) and col in ('world','players','villages','moves','allies','boss','wars','offers','duyuru','kule','sezon','damar')
  union all select * from (select col, id, del, d, v from rr.docs where col = 'reports' and v > since and (del or d->>'to' = me) and (since > 0 or not del) order by v desc limit 60) a
  union all select * from (select col, id, del, d, v from rr.docs where col = 'chat' and v > since and (since > 0 or not del) order by v desc limit 80) b
  union all select * from (select col, id, del, d, v from rr.docs where col = 'achat' and v > since and (since > 0 or not del) and (del or d->>'a' = (select id from clan)) order by v desc limit 80) c
  union all select col, id, del, d, v from rr.docs where col = 'dost' and v > since and position(me in id) > 0 and (since > 0 or not del)
  union all select * from (select col, id, del, d, v from rr.docs where col = 'mesaj' and v > since and (del or me in (d->>'u', d->>'o')) and (since > 0 or not del) order by v desc limit 400) e),
o as (
  select r.col, r.id, r.v, case
    when r.del then null
    when r.col = 'players' and r.id <> me then jsonb_strip_nulls(jsonb_build_object('n', d->'n', 'tr', d->'tr', 'born', d->'born', 'prot', d->'prot', 'seen', d->'seen', 'cer', d->'cer', 'av', d->'av', 'ft', d->'ft',
      'h', case when jsonb_typeof(d->'h') = 'object' then jsonb_build_object('g', d->'h'->'g', 'n', d->'h'->'n', 'xp', d->'h'->'xp', 'hp', d->'h'->'hp') end,
      'gq', case when d ? 'gq' then jsonb_build_object('ti', d->'gq'->'ti', 'ac', d->'gq'->'ac') end))
    when r.col = 'villages' and d->>'o' not in (me, 'npc') then jsonb_strip_nulls(jsonb_build_object('o', d->'o', 'kind', d->'kind', 'tr', d->'tr', 'n', d->'n', 'x', d->'x', 'y', d->'y', 'cap', d->'cap', 'loy', d->'loy', 'born', d->'born', 't', d->'t', 'ot', d->'ot', 'L', d->'L', 'home', d->'home', 'pp', d->'pp')) || jsonb_build_object('pm', 1,
      'l', case when d->>'kind' = 'v' then jsonb_build_object('main', d->'l'->'main') else '{}'::jsonb end, 'r', '[0,0,0,0,0]'::jsonb, 'u', z.z9, 'up', z.z9, 'rs', z.z9, 'q', '[]'::jsonb, 'tq', '{}'::jsonb, 'oz', '{}'::jsonb,
      'sup', coalesce((select jsonb_object_agg(s.key, s.value) from jsonb_each(case when jsonb_typeof(d->'sup') = 'object' then d->'sup' else '{}'::jsonb end) s where s.value->>'o' = me), '{}'::jsonb))
    /* toplu saldırı: çağrıyı bütün klan, yürüyen orduyu katılanlar görür */
    when r.col = 'moves' and d->>'k' = 'kur' and d->>'o' <> me then case when d->>'kl' = (select id from clan) then d end
    when r.col = 'moves' and d ? 'bl' and d->'bl' @> jsonb_build_array(jsonb_build_object('o', me)) then d
    when r.col = 'moves' and d->>'k' = 'kat' and d->>'o' <> me and (select m from clan) ? (d->>'o') then d
    when r.col = 'moves' and d->>'o' <> me then (
      select case when k.k = 'h' or (k.k = 'a' and d->>'k' in ('atk', 'raid')) or (k.mate and d->>'k' <> 'sco') then
        jsonb_build_object('k', d->'k', 'o', d->'o', 'from', d->'from', 'to', d->'to', 'dep', d->'dep', 'arr', d->'arr', 'tr', d->'tr') || case when jsonb_array_length(coalesce(d->'bl', '[]'::jsonb)) > 0 then jsonb_build_object('tp', jsonb_array_length(d->'bl') + 1) else '{}'::jsonb end ||
        case when d->>'k' = 'trd' and k.k = 'h' then jsonb_build_object('r', d->'r', 'mc', d->'mc') when not d ? 'u' then '{}'::jsonb when k.k = 'h' and (d->>'k' in ('sup', 'ret') or k.tw >= 5) then jsonb_build_object('u', d->'u')
             when k.k = 'h' and k.tw > 0 then jsonb_build_object('u', jsonb_build_array(case when k.n < 20 then 10 when k.n < 100 then 60 when k.n < 400 then 250 else 800 end, 0, 0, 0, 0, 0, 0, 0, 0)) else jsonb_build_object('u', z.z9) end end
      from (select case when h.o = me and d->>'k' <> 'sco' then 'h' when h.o is not null and h.o <> me and (select m from clan) ? h.o then 'a' else '' end k, h.tw,
              coalesce((select m from clan) ? (d->>'o'), false) mate, (select coalesce(sum(e::numeric), 0) from jsonb_array_elements_text(case when jsonb_typeof(d->'u') = 'array' then d->'u' else '[]'::jsonb end) e) n
            from (select 1) x left join (select t.d->>'o' o, coalesce((t.d->'l'->>'tower')::int, 0) tw from rr.docs t where t.col = 'villages' and t.id = r.d->>'to' and not t.del) h on true) k)
    when r.col = 'allies' and not coalesce(d->'m' ? me, false) then d - array['lg','aid','an','gv','wk','rq'] || case when coalesce(d->'rq' ? me, false) then jsonb_build_object('rq', jsonb_build_object(me, d->'rq'->me)) else '{}'::jsonb end
    when r.col = 'dost' then case when d ? 'no' or (d ? 'bl' and not d->'bl' ? me) then null when d ? 'bl' then (d - 'bl') || jsonb_build_object('bl', jsonb_build_object(me, 1)) else d end
    else d end d
  from r, z)
select jsonb_build_object('v', (select v from cv), 't', floor(extract(epoch from clock_timestamp()) * 1000), 'c', (select id from clan), 'd', coalesce((select jsonb_agg(jsonb_build_array(col, id, d) order by v) from o), '[]'::jsonb)) $$;
revoke all on function rr.view(text, bigint) from public, anon, authenticated;

create or replace function public.sync(since bigint default 0) returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'giris gerekli' using errcode = '28000'; end if;
  return rr.view(auth.uid()::text, greatest(0, coalesce(since, 0)));
end $$;
revoke all on function public.sync(bigint) from public, anon;
grant execute on function public.sync(bigint) to authenticated;
