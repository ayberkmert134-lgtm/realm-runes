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

/* yönetim: bildirilen mesajlar ve yapılan işlemlerin kaydı */
create table if not exists rr.msik (mid text not null, c text not null, u uuid not null references rr.acct(uid) on delete cascade, x text not null, uid uuid not null references rr.acct(uid) on delete cascade, at timestamptz not null default now(), primary key (mid, uid));
create table if not exists rr.islem (id bigint generated always as identity primary key, yap uuid not null, a text not null, o text not null default '', d text not null default '', at timestamptz not null default now());
alter table rr.msik enable row level security;
alter table rr.islem enable row level security;
revoke all on rr.msik, rr.islem from public, anon, authenticated;
/* oyuncuların yazdığı sorun raporları */
create table if not exists rr.rapor (id bigint generated always as identity primary key, uid uuid not null references rr.acct(uid) on delete cascade, x text not null, v text not null default '', ua text not null default '', at timestamptz not null default now(), bitti boolean not null default false, c text not null default '');
alter table rr.rapor enable row level security;
revoke all on rr.rapor from public, anon, authenticated;
/* hile takibi: hesapların açıldığı telefon ve bağlantı (yalnız özet), oyuncular arası kaynak akışı; 14 gün */
create table if not exists rr.iz (uid uuid not null references rr.acct(uid) on delete cascade, k text not null, h text not null, son timestamptz not null default now(), primary key (uid, k, h));
create index if not exists iz_h on rr.iz (k, h);
create table if not exists rr.akis (id bigint generated always as identity primary key, at timestamptz not null default now(), a uuid not null references rr.acct(uid) on delete cascade, b uuid not null references rr.acct(uid) on delete cascade, n int not null, k text not null);
create index if not exists akis_at on rr.akis (at);
create table if not exists rr.temiz (a uuid not null references rr.acct(uid) on delete cascade, b uuid not null references rr.acct(uid) on delete cascade, at timestamptz not null default now(), primary key (a, b));
alter table rr.iz enable row level security;
alter table rr.akis enable row level security;
alter table rr.temiz enable row level security;
revoke all on rr.iz, rr.akis, rr.temiz from public, anon, authenticated;
