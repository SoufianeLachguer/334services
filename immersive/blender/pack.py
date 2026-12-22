import os,sys
from PIL import Image
import numpy as np
O='/home/user/334services/img/'
def grade(im):
    a=np.asarray(im.convert('RGB')).astype('float32')/255; l=a@np.array([.3,.59,.11],'float32'); b=np.clip((a[...,2]-a[...,0])*3,0,1)[...,None]*.42
    a=a*(1-b)+l[...,None]*b; n=np.array([23,42,57],'float32')/255; a=1-(1-a)*(1-n*.34*(1-l[...,None])); return Image.fromarray((np.clip(a,0,1)*255).astype('uint8'))
for k in 'abcd':
    for src,dst,pv in ((f'w{k}',f'hero-{k}',f'pw{k}'),(f'm_{k}',f'hero-{k}-m',f'pm{k}'),(f's{k}',f'step-{k}',f'ps{k}')):
        s=src if os.path.exists(f'/tmp/bl/{src}-z.png') else pv
        im=grade(Image.open(f'/tmp/bl/{s}.png')); print(dst,s)
        im.save(O+dst+'.webp',quality=88 if dst[:4]=='hero' and dst[-2:]!='-m' else 84,method=5)
        if dst[:4]=='hero':
            from PIL import ImageFilter
            Image.open(f'/tmp/bl/{s}-z.png').filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.GaussianBlur(1.6)).save(O+dst+'-z.webp',quality=80)
