# Regenerates public/images from the raw files in ../work:
#   python scripts/prepare-assets.py ../work public preview.jpg
# - mattes the hero portrait (black background -> alpha) and
# - converts project images to WebP at 1600w and 800w.
# Needs: pip install pillow numpy scipy
import numpy as np, os, sys
from PIL import Image, ImageDraw, ImageFilter
src, out = sys.argv[1], sys.argv[2]
os.makedirs(out+'/images', exist_ok=True)
# ---- portrait matte
im = Image.open(src+'/hero-cutout.jpg').convert('RGB')
a = np.asarray(im).astype(np.float32)
m = a.max(axis=2)
from scipy import ndimage
cand = m <= 22
lab,_ = ndimage.label(cand)
border = set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]]))) - {0}
bg = np.isin(lab, list(border))
bgimg = Image.fromarray((bg*255).astype(np.uint8))
near = np.asarray(bgimg.filter(ImageFilter.MaxFilter(7)))>0  # band around background
alpha = np.ones_like(m)
soft = np.clip((m-8)/45.0, 0, 1)
alpha = np.where(near, soft, 1.0)
alpha[bg] = 0
alpha_img = Image.fromarray((alpha*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
al = np.asarray(alpha_img).astype(np.float32)/255
rgb = np.where(al[...,None]>0.02, np.clip(a/np.maximum(al[...,None],0.35),0,255), a)
rgba = np.dstack([rgb, al*255]).astype(np.uint8)
p = Image.fromarray(rgba,'RGBA')
p.save(out+'/images/portrait.webp', quality=88, method=6)
p.resize((p.width//2, p.height//2), Image.LANCZOS).save(out+'/images/portrait-sm.webp', quality=85, method=6)
# preview on cream
prev = Image.new('RGB', p.size, (241,235,228)); prev.paste(p,(0,0),p); prev.save(sys.argv[3])
# ---- project images
names = {
 'Bangladesh E Passport Poral.png':'epassport',
 'Domino\u2019s Pizza Ordering Experience website.png':'dominos-live',
 'Ordering Pizza in Dhaka, Without the Friction.png':'dominos-case',
 'Walton Plaza Showroom Laptop Display website.png':'walton',
 'Mobile App Splash Screen.jpeg':'obaknil-splash',
 'Mobile app Main screen.jpeg':'obaknil-app',
 'aurum.webp':'aurum','bombay.webp':'bombay','courier.webp':'courier','ecostay.webp':'ecostay',
 'gozayaan.webp':'gozayaan','homeward.webp':'homeward','minister.webp':'minister','rithos.webp':'rithos',
}
for fn, slug in names.items():
    i = Image.open(os.path.join(src,fn)).convert('RGB')
    for w,suf,q in ((1600,'',80),(800,'-sm',76)):
        j = i.copy()
        if j.width > w: j = j.resize((w, round(j.height*w/j.width)), Image.LANCZOS)
        j.save(f'{out}/images/{slug}{suf}.webp', quality=q, method=6)
    print(slug, i.size)
