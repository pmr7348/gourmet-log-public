import { createRequire } from 'module';
const require = createRequire('~/Downloads/Gourmet Log/package.json');
const { chromium } = require('playwright'); const fs = require('fs');
const D = '~/Downloads/Gourmet Log/marketing/instagram/00-account/profile/';
const names = ['instagram-profile-a-brick','instagram-profile-b-paper','instagram-profile-c-seal'];
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1080 } });
for (const n of names) { await p.goto('file:///' + D + n + '.svg'); await p.screenshot({ path: D + n + '.png' }); }
const sizes = [320, 150, 77, 32];
const html = `<html><body style="margin:0;padding:24px;background:#fff;font:14px sans-serif">${names.map(n => `<div style="display:flex;align-items:center;gap:28px;margin-bottom:28px"><div style="width:90px">${n.split('-')[2].toUpperCase()}</div>${sizes.map(s => `<div style="text-align:center"><img src="file:///${D}${n}.png" style="width:${s}px;height:${s}px;border-radius:50%;display:block;${n.includes('paper')?'box-shadow:0 0 0 1px #e5e5e5':''}"><div style="color:#888;margin-top:6px">${s}px</div></div>`).join('')}<div style="display:flex;align-items:center;gap:10px;margin-left:20px"><img src="file:///${D}${n}.png" style="width:77px;height:77px;border-radius:50%;${n.includes('paper')?'box-shadow:0 0 0 1px #e5e5e5':''}"><b style="font-size:20px">iatelog</b></div></div>`).join('')}</body></html>`;
fs.writeFileSync(D + '_preview.html', html);
const q = await b.newPage({ viewport: { width: 1100, height: 900 } });
await q.goto('file:///' + D + '_preview.html'); await q.waitForTimeout(500);
await q.screenshot({ path: D + 'instagram-profile-preview.png', fullPage: true }); await b.close();
fs.unlinkSync(D + '_preview.html');
