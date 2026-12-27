import { createRequire } from 'module';
const require = createRequire('~/Downloads/Gourmet Log/package.json');
const { chromium } = require('playwright'); const fs = require('fs');
const D = '~/Downloads/Gourmet Log/marketing/instagram/';
const A = '~/Downloads/Gourmet Log/public/assets/';
const C = { brand:'#B93901', weak:'#FBEBE3', weakP:'#F6DACD', paper:'#FFFDF8', paperW:'#F4F1EA', ink:'#22201C', muted:'#6B655B', line:'#D8D0C3' };
const S = `fill="none" stroke="${C.brand}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;
// 64-unit line icons, same stroke language as the app mark
const icons = {
  'how': `<path d="M32 18 C26 14 16 14 10 16 V50 C16 48 26 48 32 52 C38 48 48 48 54 50 V16 C48 14 38 14 32 18 Z" ${S}/><path d="M32 18 V52" ${S}/><path d="M16 26 h9 M16 34 h9 M39 26 h9 M39 34 h9" ${S} stroke-width="3.5" opacity=".55"/>`,
  'record': `<rect x="10" y="14" width="44" height="36" rx="7" ${S}/><path d="M10 40 l12 -11 l9 8 l7 -6 l16 13" ${S} stroke-width="4" opacity=".55"/><circle cx="46" cy="44" r="11" fill="${C.weak}" stroke="${C.brand}" stroke-width="5"/><path d="M41 44 l3.5 3.5 l6 -7" ${S} stroke-width="4.5"/>`,
  'stamp': `<circle cx="32" cy="32" r="22" ${S}/><circle cx="32" cy="32" r="16.5" ${S} stroke-width="2.2" stroke-dasharray="3 3.4" opacity=".7"/><text x="32" y="41" text-anchor="middle" font-family="Pretendard" font-weight="800" font-size="24" fill="${C.brand}">3</text>`,
  'share': `<rect x="14" y="10" width="30" height="40" rx="6" ${S}/><path d="M20 40 h12 M20 34 h8" ${S} stroke-width="3.5" opacity=".55"/><path d="M38 34 l14 -10 M52 24 h-9 M52 24 v9" ${S} stroke-width="5"/><path d="M38 34 v10" stroke="${C.weak}" stroke-width="0"/>`,
};
const hl = [['how','사용법'],['record','기록'],['stamp','도장'],['share','공유 카드']];
const svgIcon = (k, size) => `<svg viewBox="0 0 64 64" width="${size}" height="${size}">${icons[k]}</svg>`;
const b = await chromium.launch();
const shot = async (html, w, h, out) => { const p = await b.newPage({ viewport: { width: w, height: h } }); await p.setContent(html); await p.waitForTimeout(400); await p.screenshot({ path: out }); await p.close(); };
const base = `*{margin:0;box-sizing:border-box}body{font-family:Pretendard,'Malgun Gothic',sans-serif;}`;
for (const [i, [k]] of hl.entries()) {
  await shot(`<html><style>${base}</style><body style="width:1080px;height:1920px;background:${C.weak};display:flex;align-items:center;justify-content:center">${svgIcon(k, 600)}</body></html>`, 1080, 1920, `${D}00-account/highlight/instagram-highlight-0${i+1}-${k}.png`);
}
const img = f => 'data:image/webp;base64,' + fs.readFileSync(A + 'photo/' + f).toString('base64');
const lockup = 'data:image/svg+xml;base64,' + fs.readFileSync(A + '2d-graphic/logo/lockup-a.svg').toString('base64');
const post = `<html><style>${base}
.w{width:1080px;height:1350px;background:${C.paper};padding:72px 80px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center}.top img{height:56px}.top span{color:${C.muted};font-size:26px;font-weight:500}
h1{margin-top:56px;font-size:66px;line-height:1.28;font-weight:800;color:${C.ink};letter-spacing:-1.5px}
h1 em{font-style:normal;color:${C.brand}}
.sub{margin-top:20px;font-size:32px;color:${C.muted};font-weight:500;line-height:1.45}
.plate{margin-top:48px;background:${C.weak};border-radius:36px;padding:24px;flex:1;display:flex}
.ph{position:relative;flex:1;border-radius:24px;background:url(${img('fixture-food-deulgireum.webp')}) center/cover}
.seal{position:absolute;right:28px;bottom:28px;width:150px;height:150px;border-radius:28px;background:${C.paper};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.seal .c{width:96px;height:96px;border-radius:50%;border:5px solid ${C.brand};background:${C.weak};display:flex;align-items:center;justify-content:center;position:relative}
.seal .c:after{content:'';position:absolute;inset:7px;border-radius:50%;border:2px dashed ${C.brand};opacity:.6}
.seal b{font-size:46px;color:${C.brand};font-weight:800}.seal i{font-style:normal;font-size:22px;color:${C.brand};font-weight:700}
.steps{margin-top:40px;display:flex;align-items:center;gap:18px;font-size:30px;font-weight:700;color:${C.ink}}
.steps .n{display:inline-flex;width:44px;height:44px;border-radius:50%;border:3px solid ${C.brand};color:${C.brand};font-size:24px;align-items:center;justify-content:center;margin-right:10px}
.steps .ar{color:${C.line};font-weight:400}
.cta{margin-top:28px;font-size:26px;color:${C.muted}}</style><body><div class="w">
<div class="top"><img src="${lockup}"><span>@iatelog</span></div>
<h1>‘그 집에서 뭘 먹었더라’<br>이제 <em>사진</em>이 기억해요</h1>
<div class="sub">음식 사진만 고르면 식당별로 정리되는<br>내 식당 기록장, 먹었지</div>
<div class="plate"><div class="ph"><div class="seal"><div class="c"><b>3</b></div><i>번째</i></div></div></div>
<div class="steps"><span><span class="n">1</span>사진 고르기</span><span class="ar">→</span><span><span class="n">2</span>자동 정리</span><span class="ar">→</span><span><span class="n">3</span>기록함에 저장</span></div>
<div class="cta">프로필 링크에서 바로 써 볼 수 있어요</div></div></body></html>`;
await shot(post, 1080, 1350, D + 'feed/post-01-intro/instagram-post-01-intro.png');
// preview: profile header mock with highlights + post
const pv = `<html><style>${base} body{background:#fff;padding:32px;width:1100px}.row{display:flex;gap:28px;margin-top:28px}.h{text-align:center;font-size:15px;color:#222}.h div{width:86px;height:86px;border-radius:50%;padding:3px;border:1px solid #dbdbdb}.h img{width:100%;height:100%;border-radius:50%;object-fit:cover}</style><body>
<div style="display:flex;align-items:center;gap:40px"><img src="file:///${D}00-account/profile/instagram-profile-a-brick.png" style="width:150px;border-radius:50%"><div><b style="font-size:26px">iatelog</b><div style="margin-top:10px;font-size:16px">게시물 1 &nbsp; 팔로워 0 &nbsp; 팔로우 0</div><div style="margin-top:10px;font-size:15px"><b>먹었지</b><br>음식 사진으로 쌓는 내 식당 기록장</div></div></div>
<div class="row">${hl.map(([k,l],i)=>`<div class="h"><div><img src="file:///${D}00-account/highlight/instagram-highlight-0${i+1}-${k}.png"></div><p style="margin-top:6px">${l}</p></div>`).join('')}</div>
<div style="margin-top:28px;border-top:1px solid #eee;padding-top:4px"><img src="file:///${D}feed/post-01-intro/instagram-post-01-intro.png" style="width:340px"></div></body></html>`;
fs.writeFileSync(D + '_pv.html', pv);
const p = await b.newPage({ viewport: { width: 1160, height: 900 } }); await p.goto('file:///' + D + '_pv.html'); await p.waitForTimeout(600);
await p.screenshot({ path: D + '00-account/instagram-set-preview.png', fullPage: true }); await b.close(); fs.unlinkSync(D + '_pv.html');
