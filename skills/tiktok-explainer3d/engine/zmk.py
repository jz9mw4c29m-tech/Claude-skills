import json, sys, base64, io, re, os
from PIL import Image
D = sys.argv[1]; TOTAL = float(sys.argv[2]); HOT = sys.argv[3].split(','); OVER = open(f'{D}/over.html').read()
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'tiktok-lowpoly', 'engine', 'fonts') + '/'
b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
pop = b64(F + 'Poppins-Bold.ttf'); pix = b64(F + 'PixelifySans-Medium.ttf')
im = Image.open(f'{D}/product.png').convert('RGBA'); im.thumbnail((640, 640)); bb = io.BytesIO(); im.save(bb, 'PNG'); prod = base64.b64encode(bb.getvalue()).decode(); im2 = Image.open(f'{D}/product.png').convert('RGB'); im2.thumbnail((1024,1024)); b2 = io.BytesIO(); im2.save(b2, 'JPEG', quality=92); prodraw = base64.b64encode(b2.getvalue()).decode()
W = json.load(open(f'{D}/words.json'))
groups = []; cur = []
for i, w in enumerate(W):
    if cur:
        txt = ' '.join(x['text'] for x in cur) + ' ' + w['text']
        prev = cur[-1]
        endw = re.search(r'[.,!?…:]["”]?$', w['text']) and len(cur) < 4 and len(txt) <= 21
        if (len(cur) >= 3 or len(txt) > 17) and not endw or re.search(r'[.,!?…:]["”]?$', prev['text']) or w['start'] - prev['end'] > .35:
            groups.append(cur); cur = []
    cur.append(w)
groups.append(cur)
CAPG = []
for i, g in enumerate(groups):
    end = groups[i + 1][0]['start'] if i + 1 < len(groups) else TOTAL
    CAPG.append([g[0]['start'], end, [[x['text'], x['start']] for x in g]])
shell = f'''<!doctype html>
<html lang="pl"><head><meta charset="utf-8">
<style>
@font-face{{font-family:Cap;src:url(data:font/ttf;base64,{pop});font-weight:700}}
@font-face{{font-family:Pix;src:url(data:font/ttf;base64,{pix})}}
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:1080px;height:1920px;overflow:hidden;background:#000}}
#root{{position:relative;width:1080px;height:1920px;overflow:hidden;background:#000;font-family:Cap,sans-serif}}
#c{{position:absolute;left:0;top:0;width:1080px;height:1920px;display:block}}
#vig{{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 55%,rgba(0,0,0,.55) 100%);pointer-events:none}}
.tag{{font:700 50px Cap;padding:16px 36px;border-radius:999px;background:#fff;color:#111;box-shadow:0 10px 30px rgba(0,0,0,.45)}}
.co{{position:absolute;opacity:0;width:0;height:0}} .co .dot{{position:absolute;left:-12px;top:-12px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 0 0 6px rgba(255,255,255,.3)}} .co .ln{{position:absolute;left:0;top:-2px;height:4px;background:#fff;transform-origin:0 50%}} .co .lb{{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;font:700 46px Cap;color:#fff;background:rgba(10,14,18,.78);padding:10px 26px;border-radius:16px;border:3px solid #fff}}
#dim{{position:absolute;inset:0;background:radial-gradient(circle at 50% 35%,rgba(0,0,0,.2),rgba(0,0,0,.85));opacity:0}}
.cap{{position:absolute;left:60px;width:960px;top:1360px;text-align:center;font:700 64px/1.15 Cap;color:#fff;
  text-shadow:-3px -3px 0 #000,3px -3px 0 #000,-3px 3px 0 #000,3px 3px 0 #000,0 -3px 0 #000,0 3px 0 #000,-3px 0 0 #000,3px 0 0 #000,0 6px 12px rgba(0,0,0,.6)}}
.cap span{{opacity:.45}} .cap span.on{{opacity:1}} .cap span.hot{{color:#ffd400}}
.ov{{position:absolute;left:50%;transform:translate(-50%,0);opacity:0;white-space:nowrap}}
.pill{{font:400 52px Pix;padding:14px 34px;border:6px solid #000;box-shadow:0 10px 0 #000;letter-spacing:2px}}
#prod{{top:170px;width:620px;background:#fff;border-radius:40px;padding:18px;box-shadow:0 20px 60px rgba(0,0,0,.6)}}
#cart{{top:1080px;background:#ffd400;color:#111;display:flex;align-items:center;gap:22px;font:700 54px Cap;padding:18px 40px;border-radius:999px;border:none;box-shadow:0 10px 30px rgba(0,0,0,.5)}}
#cart svg{{width:70px;height:70px}}
</style>
<script type="importmap">{{"imports":{{"three":"./vendor/three/three.module.js","three/addons/":"./vendor/three/addons/"}}}}</script>
</head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="__DURATION__" data-fps="30" data-width="1080" data-height="1920">
<canvas id="c" width="720" height="1280"></canvas><div id="vig"></div>
<div id="dim"></div>
<img id="prod" class="ov" src="data:image/png;base64,{prod}"><img id="prodraw" style="display:none" src="data:image/jpeg;base64,{prodraw}" >
<div id="cart" class="ov"><svg viewBox="0 0 24 24"><path fill="#111" d="M2 3h3l2.6 11.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L22 7H6.2" stroke="#111" stroke-width="1.6" fill-opacity="0"/><circle cx="10" cy="20" r="1.8" fill="#111"/><circle cx="18" cy="20" r="1.8" fill="#111"/></svg>KLIKNIJ W ŻÓŁTY KOSZYK</div>
{OVER}
<div id="cap" class="cap"></div>
<script type="module">
import * as THREE from "three";
import {{ RoomEnvironment }} from "three/addons/environments/RoomEnvironment.js";
import {{ RoundedBoxGeometry }} from "three/addons/geometries/RoundedBoxGeometry.js";
const SPEC = __SPEC__;
const CAPG = {json.dumps(CAPG, ensure_ascii=False)};
const HOT = new Set({json.dumps(HOT, ensure_ascii=False)});
{open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'zlib.js')).read()}
{open(f'{D}/body.js').read()}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div></body></html>'''
open(f'{D}/scene.html', 'w').write(shell)
json.dump({'template': 'scene.html', 'lines': ['', ''], 'hold': round(TOTAL - 4.8, 3), 'out': 'raw.mp4'}, open(f'{D}/spec.lowpoly.json', 'w'))
print(len(CAPG), 'groups;', [' '.join(w for w, _ in g[2]) for g in CAPG][:12])
