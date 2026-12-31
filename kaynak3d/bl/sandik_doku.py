# sandık dokusu: renk×gölge + pürüz, kabartma xy + metal
from PIL import Image; import numpy as np, os
T='/home/claude/dis/sandik/textures/treasure_chest_'; o=lambda k:np.asarray(Image.open(T+k+'_2k.jpg').convert('RGB').resize((2048,2048),Image.LANCZOS)).astype(float); d,a,n=o('diff'),o('arm'),o('nor_gl')
os.makedirs('/tmp/hd/sandik',exist_ok=True); d=d*(.45+.55*a[...,:1]/255); Image.fromarray(np.dstack([d,a[...,1:2]]).clip(0,255).astype('u1'),'RGBA').save('/tmp/hd/sandik/a.png'); Image.fromarray(np.dstack([n[...,0],n[...,1],a[...,2]]).clip(0,255).astype('u1')).save('/tmp/hd/sandik/n.png')
