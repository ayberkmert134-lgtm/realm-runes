V=$(cat *.js 3d.html out/*.webp out/*.bin out/*.mp3 | md5sum | cut -c1-7)
npx esbuild giris.js --bundle --minify --format=iife --global-name=Koy3D --loader:.webp=dataurl --define:SURUM="\"$V\"" --outfile=out/koy3d.js --log-level=error && sed "s/__V__/$V/" 3d.html > out/3d.html
