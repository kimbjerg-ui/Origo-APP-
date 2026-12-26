#!/usr/bin/env python3
"""Billedet, der vises, når linket til Origo bliver delt (1200×630). Kør fra repoets rod: python3 gen/delebillede.py
Laver img/del-da.jpg og img/del-en.jpg af Origos egne tegninger og skrifttyper."""
import os, subprocess, sys, time
from playwright.sync_api import sync_playwright
T = {'da': ('Én patient', 'om dagen.', 'Bent ryster og sveder.', 'Hvad er der galt?', 'Gratis · for sundhedsstuderende'),
     'en': ('One patient', 'a day.', 'Bent is shaking and sweating.', 'What is wrong?', 'Free · for health students')}
CSS = """*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:#13110E;color:#F2ECE1;font-family:"IBM Plex Sans";overflow:hidden;position:relative}
.l{position:absolute;left:64px;top:54px;bottom:54px;width:600px;display:flex;flex-direction:column}
.o{font:600 48px Fraunces}.o b{color:#C6F432}h1{font:600 108px/1 Fraunces;margin-top:auto;letter-spacing:-.02em;white-space:nowrap}h1 em{display:block;font-weight:500;color:#D6CEC1}
.f{margin-top:auto;font-size:31px;font-weight:500;color:#C6F432;white-space:nowrap}
.k{position:absolute;right:56px;top:54px;width:452px;height:522px;background:#1C1915;border:2px solid #6d8527;border-radius:36px;padding:0 28px;text-align:center;display:flex;flex-direction:column;justify-content:center}
.k img{width:270px;height:270px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 22px}.k p{font-size:32px;line-height:1.25;color:#D6CEC1}.k h2{font:600 46px/1.1 Fraunces;margin-top:12px;white-space:nowrap}"""
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8864'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1200, 'height': 630})
        for l, (a, c, s, q, f) in T.items():
            pg.goto('http://localhost:8864/licenser/')
            pg.set_content(f'<base href="http://localhost:8864/"><link rel="stylesheet" href="vendor/fonts/fonts.css"><style>{CSS}</style><div class="l"><div class="o">Origo Study<b>.</b></div><h1>{a}<em>{c}</em></h1><div class="f">{f}</div></div><div class="k"><img src="img/a-mm3.svg"><p>{s}</p><h2>{q}</h2></div>')
            pg.wait_for_timeout(300); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(500)
            pg.screenshot(path=f'img/del-{l}.jpg', type='jpeg', quality=88); print(l, os.path.getsize(f'img/del-{l}.jpg') // 1024, 'KB')
finally: srv.kill()
