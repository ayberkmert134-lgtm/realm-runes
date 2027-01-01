# bash hy/uret.sh ad... : yapıları iki koldan üretir → out/h_*.bin, günlük /tmp/hy.log
cd /home/claude/k3; : > /tmp/hy.log; py(){ case $1 in kamp*) echo hy/yapilar.py;; koy*|kale*|burc*) echo hy/sehirler.py;; sefer*|kule*|magara*|damar*|taht*) echo hy/klan.py;; *) echo hy/vahalar.py;; esac; }
printf '%s\n' "$@" | while read a; do echo "$(py $a) $a"; done | xargs -P 3 -L 1 /home/claude/blender/v/bin/python >> /tmp/hy.log 2>&1; echo BITTI >> /tmp/hy.log
