// 링크 미리보기 이미지(1200×630) — node marketing/link-preview/_src/og.mjs
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const { chromium } = createRequire(path.join(root, 'package.json'))('playwright');
const img = (f) => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(root, 'marketing/instagram/cardnews/card-01-year-end-2026/01-source', f)).toString('base64');
const mark = fs.readFileSync(path.join(root, 'public/assets/2d-graphic/logo/mark-a.svg'), 'utf8');
const bowl = `<g fill="none" stroke="#B93901" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M28 52h44a22 19 0 0 1-44 0zM42 76h16"/><path d="M40 43q-4-5 0-10M50 41q-4-6 0-12M60 43q-4-5 0-10"/></g>`;
const stamp = (x, y, s, r, inner) => `<svg style="left:${x}px;top:${y}px;width:${s}px;transform:rotate(${r}deg)" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#F6DACD" stroke="#B93901" stroke-width="6"/>${inner}</svg>`;
const third = `<circle cx="50" cy="50" r="37" fill="none" stroke="#B93901" stroke-width="2" stroke-dasharray="4.5 4"/><g fill="#B93901" font-family="Gowun Batang" font-weight="700" text-anchor="middle"><text x="50" y="57" font-size="38">3</text><text x="50" y="74" font-size="14">번째</text></g>`;
const photo = (x, y, r, f) => `<div class="ph" style="left:${x}px;top:${y}px;transform:rotate(${r}deg)"><img src="${img(f)}"></div>`;
const html = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@700&display=block"><style>
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;position:relative;overflow:hidden;color:#22201C;background:repeating-linear-gradient(#FFFDF8 0 68px,#EAE4D8 68px 70px)}
body>svg,.ph{position:absolute;z-index:1}.ph{width:270px;height:300px;padding:14px;background:#fff;box-shadow:0 12px 28px rgba(51,31,10,.26)}.ph img{width:242px;height:242px;object-fit:cover;display:block}
main{position:absolute;left:320px;width:560px;top:0;height:630px;padding-top:58px;text-align:center;background:linear-gradient(90deg,#FFFDF800,#FFFDF8 12%,#FFFDF8 88%,#FFFDF800)}main svg{width:160px;height:160px;display:block;margin:0 auto}
h1{font:700 128px/1.2 'Gowun Batang';letter-spacing:-.03em;margin-top:10px}p{font:700 40px/1.42 Pretendard;letter-spacing:-.02em;margin-top:14px;word-break:keep-all}p b{color:#B93901}
</style>${photo(30, 70, -7, 'food-deulgireum.jpg')}${photo(900, 70, 6, 'food-naengmyeon.jpg')}
${stamp(54, 420, 116, 0, bowl)}${stamp(188, 420, 116, 0, bowl)}${stamp(850, 334, 160, -10, third)}${stamp(1030, 420, 116, 0, bowl)}
<main>${mark}<h1>먹었지</h1><p>사진을 고르면 기록이 되고<br>다시 가면 <b>지난 메뉴</b>가 보여요<br>설치 없이 바로 써요</p></main>`;
const tmp = path.join(here, '_tmp.html'); fs.writeFileSync(tmp, html);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
console.log('fonts', await p.evaluate(() => [document.fonts.check('700 20px "Gowun Batang"', '먹었지'), document.querySelector('main').getBoundingClientRect().bottom]));
await p.screenshot({ path: path.join(here, '../og-refeat.jpg'), type: 'jpeg', quality: 90 }); await b.close(); fs.unlinkSync(tmp);
