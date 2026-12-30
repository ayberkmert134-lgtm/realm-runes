/* kurtarma kodunun özeti, hata kayıtları */
alter table rr.acct add column if not exists kk text;
alter table rr.acct add column if not exists kt timestamptz;
create table if not exists rr.hata (k text primary key, m text not null, s text not null default '', w text not null default '', v text not null default '', ua text not null default '', n int not null default 1, ilk timestamptz not null default now(), son timestamptz not null default now(), bitti boolean not null default false);
alter table rr.hata enable row level security;
revoke all on rr.hata from public, anon, authenticated;
/* dış yedekten dönüş: elle çalıştırılır. Paket önce açılır (gzip), auth.users satırları eklenmiş olmalıdır */
create or replace function rr.dis_yukle(p jsonb) returns int language plpgsql set search_path = '' as $$
begin
  insert into rr.acct (uid, nm, name, born, kk, kt) select x.uid, x.nm, x.name, x.born, x.kk, x.kt from jsonb_to_recordset(p->'acct') x(uid uuid, nm text, name text, born timestamptz, kk text, kt timestamptz) on conflict (uid) do update set kk = excluded.kk, kt = excluded.kt;
  insert into rr.yedek (gun, n, d) values ((p->>'gun')::date, (p->>'n')::int, p->'docs') on conflict (gun) do update set n = excluded.n, d = excluded.d; return rr.geri_yukle((p->>'gun')::date);
end $$;
revoke all on function rr.dis_yukle(jsonb) from public, anon, authenticated;
