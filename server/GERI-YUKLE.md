# Yedekten geri yükleme

Oyunun üç yedeği vardır:

- `rr.yedek`: oyun veritabanının içinde, son 7 gün. Dönmek için: `select rr.geri_yukle('2026-12-30');`
- `gun-YYYY-AA-GG`: Cloudflare KV deposunda (`realm-runes-yedek`), son 35 gün.
- `ay-YYYY-AA`: aynı depoda, her ayın ilk yedeği, 400 gün.

## Veritabanı tamamen kaybolursa

1. Yeni bir Supabase projesi aç. `schema.sql`, `bildirim.sql` ve `guvenlik.sql` dosyalarını sırayla çalıştır.
2. KV deposundan en yeni `gun-…` kaydını indir ve aç: `gunzip -c yedek.gz > yedek.json`
3. Hesapları ekle (`$1` = yedek.json içeriği). Şifreler özet olarak gelir, oyuncular aynı şifreyle girer:

```sql
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change)
select '00000000-0000-0000-0000-000000000000', x.id, 'authenticated', 'authenticated', x.email, x.encrypted_password, x.email_confirmed_at, x.created_at, now(), '{"provider":"email","providers":["email"]}', '{}', '', '', '', ''
from jsonb_to_recordset($1::jsonb->'users') x(id uuid, email text, encrypted_password text, email_confirmed_at timestamptz, created_at timestamptz) on conflict (id) do nothing;
```

4. Dünyayı yükle: `select rr.dis_yukle($1::jsonb);`
5. `cloud.js` ve `hata.js` içindeki sunucu adresini yeni projeye çevir, `oyun` işlevini kur.
6. Bir hesapla giriş yapıp denemeden duyurma. Sohbet, özel mesajlar ve profil fotoğrafları yedekte yoktur.
