create table if not exists rr.conf (k text primary key, v text not null);
create table if not exists rr.push (ep text primary key, uid uuid not null references rr.acct(uid) on delete cascade, p text not null, a text not null, cats text not null default 'aidom', at timestamptz not null default now());
create index if not exists push_uid on rr.push (uid);
create table if not exists rr.due (uid uuid not null references rr.acct(uid) on delete cascade, k text not null, at timestamptz not null, plan boolean not null default true, c text not null, t text not null, b text not null, go text not null default '', primary key (uid, k));
create index if not exists due_at on rr.due (at);
create table if not exists rr.yedek (gun date primary key, n int not null, d jsonb not null, at timestamptz not null default now());
alter table rr.conf enable row level security;
alter table rr.push enable row level security;
alter table rr.due enable row level security;
alter table rr.yedek enable row level security;
/* günlük yedek: dünyanın tam kopyası, son 7 gün */
create or replace function rr.yedekle() returns int language plpgsql set search_path = '' as $$
declare c int;
begin
  insert into rr.yedek (gun, n, d, at) select (now() at time zone 'Europe/Istanbul')::date, count(*), coalesce(jsonb_agg(jsonb_build_array(col, id, d)), '[]'::jsonb), now() from rr.docs where not del and col not in ('chat', 'achat', 'mesaj')
    on conflict (gun) do update set n = excluded.n, d = excluded.d, at = excluded.at;
  delete from rr.yedek where gun < (now() at time zone 'Europe/Istanbul')::date - 6; select n into c from rr.yedek order by gun desc limit 1; return c;
end $$;
/* bir günün yedeğine dönüş: elle çalıştırılır, sohbet olduğu gibi kalır */
create or replace function rr.geri_yukle(g date) returns int language plpgsql set search_path = '' as $$
declare w bigint; c int; y jsonb;
begin
  perform pg_catalog.pg_advisory_xact_lock(7411); select d into y from rr.yedek where gun = g; if y is null then raise exception 'bu gune ait yedek yok'; end if; w := nextval('rr.ver');
  update rr.docs set del = true, d = null, v = w, at = now() where not del and col not in ('chat', 'achat', 'mesaj');
  insert into rr.docs (col, id, d, v, del, at) select x->>0, x->>1, x->2, w, false, now() from jsonb_array_elements(y) x on conflict (col, id) do update set d = excluded.d, v = excluded.v, del = false, at = now(); get diagnostics c = row_count; return c;
end $$;
revoke all on function rr.yedekle() from public, anon, authenticated;
revoke all on function rr.geri_yukle(date) from public, anon, authenticated;

/* fotoğraf bildirimleri */
create table if not exists rr.sikayet (o uuid not null references rr.acct(uid) on delete cascade, uid uuid not null references rr.acct(uid) on delete cascade, ft text not null, at timestamptz not null default now(), primary key (o, uid, ft));
alter table rr.sikayet enable row level security;
