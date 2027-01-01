# bash yayin.sh "mesaj" : 2B+3B+sunucu dosyalarını depoya koyar ve gönderir
set -e; cd /home/claude; cp -r on/out/. realm-runes/; cp on/src/* realm-runes/server/; cp on/dil/ek.txt on/dil/sunucu.txt realm-runes/server/../kaynak3d/ 2>/dev/null || true; cd k3; bash yay.sh "$1"; git -C ../realm-runes rev-parse HEAD | tee /tmp/sonyayin
