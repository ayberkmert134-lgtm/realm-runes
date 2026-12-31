# bash d3.sh ad x,y,uzaklık ... → harita kareleri yan yana
A="$1"; shift; L=(); i=0; for z in "$@"; do IFS=, read x y d <<< "$z"; L+=("js:(R3.D.git(E.id($x,$y),$d),1)" "w:300" "js:(R3.D.hazirla(60),1)" "w:3500" "cek:_k$i"); i=$((i+1)); done
timeout 117 python3 d2.py 390x780 "tik:[data-a=\"nav:map\"]" w:9000 "${L[@]}" "js:[R3.K.re.info.render.triangles,R3.K.re.info.render.calls]" | grep -v '^js 1$'
python3 - $A $i <<'P'
import sys
from PIL import Image
n=int(sys.argv[2]); I=[Image.open(f'/tmp/_k{i}.png').convert('RGB') for i in range(n)]; w,h=I[0].size
o=Image.new('RGB',(w*n,h)); [o.paste(x,(w*i,0)) for i,x in enumerate(I)]; o.save(f'/tmp/{sys.argv[1]}.png')
P
