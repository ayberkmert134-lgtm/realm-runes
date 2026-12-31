# HD dokular → KTX2 (BasisLZ): bash hd.sh   (önce doku_hd.py, zemin_hd.py, arazi_hd.py, kabart_hd.py)
B=/home/claude/dis/arac/ktx/KTX-Software-4.4.2-Linux-x86_64; export LD_LIBRARY_PATH=$B/lib; cd /home/claude/k3
S="--generate-mipmap --mipmap-wrap wrap --encode basis-lz --clevel 2 --threads 2"
yap(){ $B/bin/ktx create --format $1 $2 --layers $(ls /tmp/hd/$3 | wc -l) $S --qlevel $5 /tmp/hd/$3/*.png out/$4.ktx2 && ls -la out/$4.ktx2 | awk '{print $5,$9}'; }
[ -z "$1" -o "$1" = d ] && yap R8G8B8_SRGB "--assign-tf srgb" doku doku 100
[ -z "$1" -o "$1" = z ] && yap R8G8B8_SRGB "--assign-tf srgb" zemin zemin 235
[ -z "$1" -o "$1" = a ] && yap R8G8B8_SRGB "--assign-tf srgb" arazi arazi 235
[ -z "$1" -o "$1" = k ] && yap R8G8B8A8_UNORM "--assign-tf linear" kab kabart 130
[ -z "$1" -o "$1" = c ] && yap R8G8B8_UNORM "--assign-tf linear" canli canli 200
