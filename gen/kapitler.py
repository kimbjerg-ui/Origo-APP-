# Origo · henter kapitlerne pr. studie ud af appen til velkomstsiden (kræver playwright).
from playwright.sync_api import sync_playwright
import subprocess,sys,time,json
srv=subprocess.Popen([sys.executable,'-m','http.server','8814'],cwd='/home/claude/origo-app-',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1); R={}
with sync_playwright() as p:
    b=p.chromium.launch(); T={}
    for l in('da','en'):
        pg=b.new_page(); pg.add_init_script(f"localStorage.setItem('origo-velkommen','1');localStorage.setItem('origo-sprog','{l}')"); pg.goto('http://localhost:8814/app.html#laer'); pg.wait_for_timeout(1500)
        T[l]=pg.evaluate("()=>[Object.fromEntries([...document.querySelectorAll('a.kap,.kap')].map(a=>[(a.getAttribute('href')||a.querySelector('a')?.getAttribute('href')||'').slice(1),(a.querySelector('.t,h3,h4,b')||a).innerText.trim()])),OB.KERNE,Object.fromEntries(OB.KAPITLER.map(k=>[k.id,k.titel]))]"); pg.close()
    print(list(T['en'][0].items())[:4])
    R={u:[[T['da'][2][i],T['en'][0].get(i) or T['en'][2][i]] for i in l] for u,l in T['da'][1].items()}; b.close()
srv.terminate(); json.dump(R,open('/tmp/kaps.json','w'),ensure_ascii=False); print(R['syg'])
