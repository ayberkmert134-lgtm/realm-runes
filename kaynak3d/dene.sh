npx esbuild dene.js --bundle --minify --format=iife --global-name=D --outfile=out/dene.js --log-level=error
curl -s -o /dev/null http://127.0.0.1:8140/ || (cd out && nohup python3 -m http.server 8140 >/dev/null 2>&1 & sleep 1)
