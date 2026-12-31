# deneme sunucuları; kapanmışsa açar, hesabı ve köyü kurar
curl -s -o /dev/null --noproxy localhost http://localhost:8140/ || (cd /home/claude/k3/out; setsid nohup python3 -m http.server 8140 >/dev/null 2>&1 &)
curl -s -o /dev/null --noproxy localhost http://localhost:8150/ || { (cd /home/claude/on; setsid nohup node mock3.mjs >/tmp/mock.log 2>&1 &); sleep 2; cd /home/claude/k3; timeout 60 python3 d1.py >/dev/null 2>&1; timeout 40 python3 koyac.py 10 2>&1 | tail -1; }
