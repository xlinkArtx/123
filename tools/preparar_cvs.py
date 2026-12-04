"""Converte PDFs de CV em modelo-01.webp ... com marca d'água linkArt.
Uso: python3 tools/preparar_cvs.py pasta_com_pdfs   (requer pdftoppm e Pillow)
Depois, em js/data.js, mude cvCount para o número de modelos."""
import subprocess, glob, sys, os
from PIL import Image, ImageDraw, ImageFont
pdfs = sorted(glob.glob(os.path.join(sys.argv[1], '*.pdf'))); os.makedirs('assets/cvs', exist_ok=True)
try: f = ImageFont.truetype('DejaVuSans-Bold.ttf', 46)
except Exception: f = ImageFont.load_default()
for i, p in enumerate(pdfs, 1):
    subprocess.run(['pdftoppm', '-r', '110', '-png', '-singlefile', p, '/tmp/_cv'], check=True)
    im = Image.open('/tmp/_cv.png').convert('RGB'); w = 1000; h = round(im.height * w / im.width); im = im.resize((w, h), Image.LANCZOS)
    wm = Image.new('RGBA', im.size, (0, 0, 0, 0)); t = Image.new('RGBA', (420, 200), (0, 0, 0, 0)); ImageDraw.Draw(t).text((20, 70), 'linkArt', font=f, fill=(29, 91, 255, 52)); t = t.rotate(28, expand=True)
    for x in range(-100, w, t.width - 60):
        for y in range(-100, h, t.height - 60): wm.paste(t, (x, y), t)
    Image.alpha_composite(im.convert('RGBA'), wm).convert('RGB').save(f'assets/cvs/modelo-{i:02d}.webp', 'WEBP', quality=76, method=6)
    print('ok', i)
