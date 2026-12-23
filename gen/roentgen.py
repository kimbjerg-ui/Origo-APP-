# Origo · regner øvelsens røntgenbilleder ud fra 3d/krop.glb (img/roe-*.webp). Kræver playwright, numpy, scipy og pillow. Kør fra repoets rod: python3 gen/roentgen.py [navn ...]
# Billederne er bearbejdninger af 3D-modellen og deles derfor under samme licens (CC BY-SA 4.0, se 3d/LICENSE.md). Ingen rigtige patienter.
import base64, copy, os, subprocess, sys, time
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
from scipy import ndimage as nd

UD = ['x:Diaphragma', 'x:Mm. intercostales externi', 'x:Mm. intercostales intimi', 'x:Mm. intercostales interni']
def organer(loeft=0, hjerte=1):  # hjerte, lever, milt, luftrør og kar findes ikke i modellen og lægges ind som bløde former
    k = lambda p, s, r=(0, 0, 0), v=1.: dict(form='kugle', p=p, s=s, r=r, v=v)
    return [k([.02, 1.232 + loeft * .7, .035], [.056 * hjerte, .06, .045], (0, 0, .65), .75), k([-.02, 1.27 + loeft * .5, .02], [.032, .05, .03], v=.7), k([-.057, 1.082 + loeft, -.01], [.079, .098, .08]), k([.057, 1.072 + loeft, -.01], [.077, .096, .08]), dict(form='cyl', p=[0, 1.34, -.0], s=[.026, .2, .03]), k([.024, 1.338, 0], [.02, .021, .03]), dict(form='cyl', p=[0, 1.42, .0], s=[.0085, .14, .0085], slags='luft'),
            k([-.035, 1.285, .005], [.016, .03, .015], v=.8), k([.04, 1.292, .005], [.016, .026, .015], v=.8)]
ARM = {n: [.052, .012, .03] for n in ['b_scapula', 'subsc', 'infra', 'supra', 'tmin', 'tmaj', 'b_humerus', 'delt', 'bic', 'tri', 'brach', 'corb']}
TH = dict(w=880, h=960, fra=[0, 1.268, -1.8], mod=[0, 1.268, .03], vidde=.355, uden=UD, ekstra=organer(), flyt=ARM, flip=1, kant=60, hud=.026, mb=20, ms=8, lo=.12, hi=2.45)
LAAR = [dict(form='kugle', p=[.088, .585, .02], s=[.045, .14, .022], r=[.12, 0, 0], v=.42)]
KN = dict(w=760, h=900, fra=[1.25, .443, -.02], mod=[.09, .443, -.02], vidde=.185, side=-1, kant=60, hud=.03, lo=.1, hi=1.45, uden=['rf', 'vasti'], ekstra=LAAR)
HA = dict(w=760, h=960, fra=[.281, .775, 1.1], mod=[.281, .775, .03], vidde=.165, side=-1, kant=34, hud=.016, rul=180, lo=.05, hi=.82)
FO = dict(w=640, h=960, fra=[.103, 1.1, .04], mod=[.103, .03, .04], vidde=.155, side=-1, op=[0, 0, 1], kant=40, hud=.018, lo=.07, hi=1.05,
          kun=['b_phalangesfod', 'b_ossametatarsi', 'b_ossatarsi', 'b_talus', 'b_calcaneus', 'intp', 'abddm', 'abdhal', 'fdb', 'lumbp', 'x:M. extensor digitorum brevis', 'x:M. extensor hallucis brevis', 'x:M. quadratus plantae', 'x:M. flexor digiti minimi brevis (fod)', 'x:M. adductor hallucis, caput obliquum', 'x:M. adductor hallucis, caput transversum'])
BA = dict(w=960, h=800, fra=[0, .905, 1.15], mod=[0, .905, -.02], vidde=.385, kant=90, hud=.05, mb=17, ms=7, lo=.35, hi=2.0)
KAEDE = [dict(form='ring', p=[0, 1.405, .035], s=[.05, .084, .05], r=[.5, 0, 0], t=.018, slags='metal'), dict(form='kugle', p=[.003, 1.322, .083], s=[.0085, .0085, .0025], slags='metal')]
RING = [dict(form='ring', p=[.2565, .7665, .0555], s=[.0102, .0102, .0102], r=[1.42, .12, 0], t=.12, slags='metal')]
B = {
    'thorax-god': TH, 'thorax-drejet': {**TH, 'drej': [0, 11, 0]}, 'thorax-indaand': {**TH, 'ekstra': organer(.052, 1.2)}, 'thorax-skaaret': {**TH, 'fra': [0, 1.335, -1.8], 'mod': [0, 1.335, .03]}, 'thorax-kaede': {**TH, 'ekstra': organer() + KAEDE},
    'knae-god': {**KN, 'drej': [0, 1, 0]}, 'knae-lidt': {**KN, 'drej': [0, -5, 0]}, 'knae-drejet': {**KN, 'drej': [0, 14, 0]},
    'haand-god': HA, 'haand-ring': {**HA, 'ekstra': RING}, 'fod-god': FO, 'fod-rystet': {**FO, 'ryst': (17, 1)}, 'baekken-god': BA, 'baekken-drejet': {**BA, 'drej': [0, 8, 0]},
}
def fremkald(a, o):
    kn, sk, W, M = np.clip(a[..., 0], 0, .12), np.clip(a[..., 1], 0, 30), a[..., 2].copy(), np.clip(a[..., 3], 0, .02)
    W[(W > .45) | (W < -.03)] = np.nan; m = np.isnan(W); W0 = np.nan_to_num(W); W = np.clip(np.where(m, nd.median_filter(W0, 31), W0), 0, .4)
    sil = nd.binary_closing(np.pad((W > .002) | (kn > .001), 80, mode='edge'), iterations=int(o['kant'] * .7)); d = nd.distance_transform_edt(~sil)[80:-80, 80:-80]; sil = sil[80:-80, 80:-80]
    W = nd.gaussian_filter(W, 2.2) + o['hud'] * nd.gaussian_filter(np.maximum(np.clip(1 - d / (o['kant'] * .55), 0, 1) ** .5, sil * 1.), 4)  # hud og fedt uden om musklerne
    D = o.get('mb', 26) * .4 * kn + .0215 * nd.gaussian_filter(sk, .8) + o.get('ms', 9) * W + 900 * M
    if o.get('ryst'): dy, dx = o['ryst']; D = (D + .8 * nd.shift(D, (dy * .5, dx), order=1, mode='nearest') + .9 * nd.shift(D, (dy, dx * 2), order=1, mode='nearest') + .5 * nd.shift(D, (-dy * .4, -dx), order=1, mode='nearest')) / 3.2; D = nd.gaussian_filter(D, 1.6)
    x = np.clip((D - o['lo']) / (o['hi'] - o['lo']), 0, 1.15); x = np.clip(x + .4 * (x - nd.gaussian_filter(x, 7)), 0, 1); x = x ** .92
    if o.get('flip'): x = x[:, ::-1]
    if o.get('rul'): x = x[::-1, ::-1]
    r = np.random.default_rng(7).normal(0, 1, x.shape); x = nd.gaussian_filter(x, .6) + nd.gaussian_filter(r, .8) * .02 * (1 - .5 * x)
    return Image.fromarray((np.clip(.02 + .95 * x, 0, 1) * 255).astype('uint8'))
if __name__ == '__main__':
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8891'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    try:
        with sync_playwright() as p:
            g = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']).new_page(); g.goto('http://localhost:8891/gen/roentgen.html'); g.wait_for_function('window.klar', timeout=120000)
            for n, o in B.items():
                if len(sys.argv) > 1 and not any(n.startswith(x) for x in sys.argv[1:]): continue
                a = np.frombuffer(base64.b64decode(g.evaluate('o=>tag(o)', o)), np.float32).reshape(o['h'], o['w'], 4)[::-1]
                fremkald(a, o).save(f'img/roe-{n}.webp', quality=72, method=6)
    finally: srv.kill()
