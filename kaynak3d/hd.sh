# HD dokular → KTX2 (BasisLZ): bash hd.sh   (önce doku_hd.py, zemin_hd.py, arazi_hd.py, kabart_hd.py)
B=/home/claude/dis/arac/ktx/KTX-Software-4.4.2-Linux-x86_64; export LD_LIBRARY_PATH=$B/lib; cd /home/claude/k3
S="--generate-mipmap --mipmap-wrap wrap --encode basis-lz --clevel 2 --threads 2"
yap(){ $B/bin/ktx create --format $1 $2 --layers $(ls /tmp/hd/$3 | wc -l) $S --qlevel $5 /tmp/hd/$3/*.png out/$4.ktx2 && ls -la out/$4.ktx2 | awk '{print $5,$9}'; }
[ -z "$1" -o "$1" = d ] && yap R8G8B8_SRGB "--assign-tf srgb" doku doku 100
[ -z "$1" -o "$1" = z ] && yap R8G8B8_SRGB "--assign-tf srgb" zemin zemin 235
[ -z "$1" -o "$1" = a ] && yap R8G8B8_SRGB "--assign-tf srgb" arazi arazi 235
[ -z "$1" -o "$1" = k ] && yap R8G8B8A8_UNORM "--assign-tf linear" kab kabart 130
[ -z "$1" -o "$1" = c ] && yap R8G8B8_UNORM "--assign-tf linear" canli canli 200
# kahramanlar: renk (saydamlıklı) + kabartma
if [ "$1" = g ]; then for f in ${2:-0m 0f 1m 1f 2m 2f}; do $B/bin/ktx create --format R8G8B8A8_UNORM --assign-tf linear --generate-mipmap --encode basis-lz --clevel 2 --threads 2 --qlevel 190 /tmp/hd/kahr/g$f.png out/g$f.ktx2; $B/bin/ktx create --format R8G8B8_UNORM --assign-tf linear --generate-mipmap --encode basis-lz --clevel 2 --threads 2 --qlevel 150 /tmp/hd/kahr/g${f}n.png out/g${f}n.ktx2; ls -la out/g$f*.ktx2 | awk '{print $5,$9}'; done; fi
[ "$1" = y ] && yap R8G8B8A8_SRGB "--assign-tf srgb" doga doga 170
# sandık
if [ "$1" = s ]; then $B/bin/ktx create --format R8G8B8A8_UNORM --assign-tf linear --generate-mipmap --encode basis-lz --clevel 2 --threads 2 --qlevel 180 /tmp/hd/sandik/a.png out/sandik.ktx2; $B/bin/ktx create --format R8G8B8_UNORM --assign-tf linear --generate-mipmap --encode basis-lz --clevel 2 --threads 2 --qlevel 190 /tmp/hd/sandik/n.png out/sandikn.ktx2; ls -la out/sandik*; fi
# gerçek ağaç ve kayalar (dunya3d/paket.py)
[ "$1" = o ] && yap R8G8B8A8_SRGB "--assign-tf srgb" orman orman 150 && yap R8G8B8_SRGB "--assign-tf srgb" ormank ormank 170 && yap R8G8B8_UNORM "--assign-tf linear" ormann ormann 170
# hayvanlar ve yaratıklar (dunya3d/canli_al.py)
[ "$1" = h ] && yap R8G8B8A8_SRGB "--assign-tf srgb" hayvan hayvan 150 && yap R8G8B8_UNORM "--assign-tf linear" hayvann hayvann 160
# askerler ve halk (yontu/asker3.py doku)
[ "$1" = w ] && yap R8G8B8A8_UNORM "--assign-tf linear" asker asker 170 && yap R8G8B8_UNORM "--assign-tf linear" askern askern 150
# harita yapıları (hy/doku.py)
[ "$1" = q ] && yap R8G8B8_SRGB "--assign-tf srgb" hy hy 105 && yap R8G8B8A8_UNORM "--assign-tf linear" hyn hyn 85
[ "$1" = x ] && yap R8G8B8_SRGB "--assign-tf srgb" canavar canavar 120 && yap R8G8B8A8_UNORM "--assign-tf linear" canavarn canavarn 110
