# depodaki yeni kaynakları (otomatik onarım) k3'e al: depo son yayından beri değiştiyse kaynak dosyalarını kopyalar; öteki değişiklikleri listeler
cd /home/claude/realm-runes; git pull -q --rebase --autostash; S=$(cat /tmp/sonyayin 2>/dev/null || echo HEAD)
git diff --name-only $S HEAD | grep -v "^oyun3d\|^koy3d\|^3d.html" | while read f; do case $f in kaynak3d/*) g=../k3/${f#kaynak3d/}; if git show $S:$f 2>/dev/null | cmp -s - $g; then cp $f $g; echo "alındı $f"; else echo "ELLE BİRLEŞTİR $f"; fi;; notlar.json) echo "not değişti";; *) echo "ELLE BAK $f";; esac; done
