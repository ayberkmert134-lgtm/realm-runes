# yayınla: bash yay.sh "mesaj"
cd /home/claude/k3; cp out/{3d.html,koy3d.js,oyun3d.html,oyun3d.js,savas3.js,ses.mp3} out/*.webp out/*.bin ../realm-runes/; cp out/en/savas3.js ../realm-runes/en/; mkdir -p ../realm-runes/kaynak3d/{agac3d,yontu}; cp $(ls *.js *.html *.py *.sh | grep -v taslar.js) ../realm-runes/kaynak3d/; cp agac3d/*.{js,mjs,py} ../realm-runes/kaynak3d/agac3d/; cp yontu/*.py yontu/*.sh ../realm-runes/kaynak3d/yontu/; [ -d kahraman ] && mkdir -p ../realm-runes/kaynak3d/kahraman && cp kahraman/*.{js,py} ../realm-runes/kaynak3d/kahraman/ && mkdir -p ../realm-runes/kaynak3d/kahraman/mh && cp kahraman/mh/* ../realm-runes/kaynak3d/kahraman/mh/
cd ../realm-runes; git add -A; git status --short | grep -iE "taslar|model/" && { echo DUR; exit 1; }; git status --short | wc -l; git commit -qm "$1

Co-Authored-By: Claude <noreply@anthropic.com>"; git push -q origin main 2>&1 | tail -2; git log --oneline -1
