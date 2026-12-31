# asıl oyunun sürümünü yeniler (oyunculara "Oyun güncellendi" kartı çıkar): bash kaynak3d/otomatik/surum.sh
set -e; cd "$(dirname "$0")/../.."; E=$(sed -n 's/.*RR_V = .\([0-9a-f]\{7\}\).*/\1/p' hata.js); V=$(cat $(ls *.js | grep -v 3d) en/*.js index.html | sed "s/$E/@@V/" | sha256sum | cut -c1-7); sed -i "s/RR_V = '$E'/RR_V = '$V'/" hata.js; echo "{\"v\": \"$V\"}" > surum.json; echo "$E → $V"
