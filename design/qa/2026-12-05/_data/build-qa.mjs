import fs from 'fs'; import path from 'path';
const ROOT = '~/Downloads/Gourmet Log';
const CAP = ROOT + '/design/04-build/captures';
const OUT_SHOTS = path.resolve('out');
const DEST = ROOT + '/design/qa/2026-12-05';
const { folders, findings } = JSON.parse(fs.readFileSync('findings.json', 'utf8'));
const bundles = JSON.parse(fs.readFileSync('bundles.json', 'utf8'));
fs.mkdirSync(DEST, { recursive: true });
const sevOrder = { Critical: 0, Major: 1, Minor: 2, Pass: 3 };
const missing = [];
for (const f of findings) {
  const dir = path.join(DEST, f.folder, 'before');
  fs.mkdirSync(dir, { recursive: true });
  fs.mkdirSync(path.join(DEST, f.folder, 'after'), { recursive: true });
  f.files = f.img.map((ref, i) => {
    const [kind, name] = ref.split(':');
    const src = kind === 'cap' ? `${CAP}/${name}@mobile.png` : `${OUT_SHOTS}/${name}.png`;
    const file = `${f.id}-${i + 1}-${name}.png`;
    if (!fs.existsSync(src)) { missing.push(src); return null; }
    if (!fs.existsSync(path.join(dir, file))) fs.copyFileSync(src, path.join(dir, file));
    return `${f.folder}/before/${file}`;
  }).filter(Boolean);
  const af = path.join(DEST, f.folder, 'after');
  f.afterFiles = fs.readdirSync(af).filter(x => x.startsWith(f.id + '-')).map(x => `${f.folder}/after/${x}`);
}
// folder READMEs
for (const [folder, desc] of Object.entries(folders)) {
  const list = findings.filter(f => f.folder === folder).sort((a, b) => sevOrder[a.sev] - sevOrder[b.sev]);
  let md = `# ${folder}\n\n${desc}\n\n| id | 심각도 | 어디 | 무엇 | 품 |\n|---|---|---|---|---|\n`;
  md += list.map(f => `| ${f.id} | ${f.sev} | ${f.where} | ${f.title} | ${f.effort} |`).join('\n') + '\n\n';
  for (const f of list) {
    md += `## ${f.id} · ${f.title}\n\n- 심각도: **${f.sev}** · 근거: \`${f.tag}\` · 어디: ${f.where} · 품: ${f.effort}\n\n`;
    md += `**이전 (지금)**\n\n${f.before}\n\n` + f.files.map(p => `![](${path.basename(p).replace(/^/, 'before/')})`).join(' ') + '\n\n';
    md += `**이후 (${f.afterFiles.length ? "고친 뒤 · 2026-12-05 G5 승인" : "제안"})**\n\n${f.after}\n\n` + (f.afterFiles.length ? f.afterFiles.map(p => `![](after/${path.basename(p)})`).join(' ') : '_고친 뒤 after/ 에 같은 id 로 캡처를 넣어요._') + '\n\n---\n\n';
  }
  fs.writeFileSync(path.join(DEST, folder, 'README.md'), md);
}
// summary README
const count = (folder, sev) => findings.filter(f => (!folder || f.folder === folder) && f.sev === sev).length;
let md = `# 먹었지 전체 QA — 2026-12-05\n\n한눈에 보기: \`index.html\` 을 브라우저로 열면 지적마다 **이전(캡처) → 이후(제안)** 이 나란히 나와요.\n\n`;
md += `## 어떻게 봤나\n- 로컬 프로토타입(가짜 데이터, 390×844)에서 14개 화면 · 115개 상태 캡처를 모두 보고, 주요 흐름은 직접 눌러 보며(움직임은 70ms 간격 연속 캡처) 확인했어요.\n- 실제 주소(refeat-xi.vercel.app)는 읽기만 했어요 — 첫 진입 · 카카오 지도 · 로딩 속도. 데이터는 바꾸지 않았고, 개인 기록이 보이는 화면은 캡처로 남기지 않았어요.\n\n`;
md += `## 폴더별 개수\n| 폴더 | Major | Minor |\n|---|---|---|\n` + Object.keys(folders).map(k => `| [${k}](${encodeURI(k)}/README.md) | ${count(k, 'Major')} | ${count(k, 'Minor')} |`).join('\n') + `\n| 합계 | ${count(null, 'Major')} | ${count(null, 'Minor')} |\n\nCritical(쓸 수 없게 막는 문제)은 없었어요.\n\n`;
md += `## 온보딩 — 이해가능성 · 예측가능성 (사용자 의견 반영)\n` + findings.filter(f => f.group === '온보딩').map(f => `- **${f.id}** ${f.title} (${f.sev})`).join('\n') + '\n\n';
md += `## 진행 상황\n- **A(온보딩 이해 · 예측) + G(말 통일)**: 고침 완료 — 2026-12-05 21:12 최종 승인(G5) · 검수 4회차 PASS · 미해결 0. 해당 ${findings.filter(f => f.afterFiles.length).length}건은 index.html 에서 이전 → 이후 캡처가 나란히 나와요 (\`온보딩만\` 버튼으로 모아 보기).\n- B · C · D · E · F: 아직 고르지 않음.\n\n`;
md += `## 고칠 묶음 제안\n` + bundles.map(b => `### ${b.key}. ${b.name} — ${b.size}\n${b.why}\n\n포함: ${b.ids.join(' · ')}\n`).join('\n');
fs.writeFileSync(path.join(DEST, 'README.md'), md);
// index.html
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const card = f => `<article class="card" data-folder="${f.folder}" data-sev="${f.sev}">
<header><span class="id">${f.id}</span><span class="sev ${f.sev}">${f.sev}</span><span class="where">${esc(f.where)}</span><span class="eff">품 ${f.effort}</span></header>
<h3>${esc(f.title)}</h3><p class="tag">근거 ${esc(f.tag)}</p>
<div class="ba"><section><h4>이전 · 지금</h4><p>${esc(f.before)}</p><div class="imgs">${f.files.map(p => `<a href="${encodeURI(p)}" target="_blank"><img src="${encodeURI(p)}" loading="lazy"></a>`).join('') || '<div class="noimg">캡처 없음 (실제 주소 · 텍스트 근거)</div>'}</div></section>
<div class="arrow">→</div>
<section class="after"><h4>${f.afterFiles.length ? "이후 · 고친 뒤 ✓" : "이후 · 제안"}</h4><p>${esc(f.after)}</p><div class="imgs">${f.afterFiles.map(p => `<a href="${encodeURI(p)}" target="_blank"><img src="${encodeURI(p)}" loading="lazy"></a>`).join('') || '<div class="noimg">고른 묶음을 고친 뒤 캡처가 여기에 들어가요</div>'}</div></section></div></article>`;
const ordered = Object.keys(folders).flatMap(k => findings.filter(f => f.folder === k).sort((a, b) => (a.group === '온보딩' ? -1 : 0) - (b.group === '온보딩' ? -1 : 0) || sevOrder[a.sev] - sevOrder[b.sev]));
const html = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>먹었지 QA 2026-12-05 — 이전 → 이후</title><style>
body{margin:0;font:14px/1.6 -apple-system,"Pretendard","Malgun Gothic",sans-serif;background:#f4f1ea;color:#22201c}
.top{position:sticky;top:0;background:#fffdf8;border-bottom:1px solid #e5dfd3;padding:14px 24px;z-index:2}
.top h1{margin:0 0 8px;font-size:18px}.f button{border:1px solid #cfc6b6;background:#fff;border-radius:16px;padding:4px 12px;margin:0 4px 4px 0;cursor:pointer;font:inherit}
.f button.on{background:#b93901;color:#fff;border-color:#b93901}
main{max-width:1280px;margin:0 auto;padding:20px 24px}.fh{margin:28px 0 8px;font-size:17px;border-left:4px solid #b93901;padding-left:10px}
.bundles{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px}.bundles div{background:#fffdf8;border:1px solid #e5dfd3;border-radius:10px;padding:10px 14px}
.card{background:#fffdf8;border:1px solid #e5dfd3;border-radius:12px;padding:14px 18px;margin:12px 0}
.card header{display:flex;gap:10px;align-items:center;font-size:12px;color:#6b645a}.id{font-weight:700;color:#22201c}
.sev{padding:1px 8px;border-radius:10px;color:#fff}.Major{background:#b93901}.Minor{background:#8a7f70}.Pass{background:#3c7a4a}.Critical{background:#7a0000}
h3{margin:6px 0 2px;font-size:16px}.tag{margin:0 0 8px;font-size:12px;color:#8a7f70}
.ba{display:grid;grid-template-columns:1fr 32px 1fr;gap:8px;align-items:start}.arrow{font-size:24px;color:#b93901;text-align:center;padding-top:30px}
.ba section{background:#f8f5ee;border-radius:8px;padding:10px 12px}.ba .after{background:#fff4ec}
h4{margin:0 0 4px;font-size:12px;color:#6b645a}.ba p{margin:0 0 8px}
.imgs{display:flex;gap:6px;flex-wrap:wrap}.imgs img{width:150px;border-radius:6px;border:1px solid #ddd}
.noimg{font-size:12px;color:#9a9083;border:1px dashed #cfc6b6;border-radius:6px;padding:16px;width:100%;text-align:center}
</style></head><body><div class="top"><h1>먹었지 전체 QA · 2026-12-05 — 이전 → 이후</h1><div class="f"><button class="on" data-k="all">전체 ${findings.length}</button>${Object.keys(folders).map(k => `<button data-k="${k}">${k} ${findings.filter(f => f.folder === k).length}</button>`).join('')}<button data-k="sev:Major">Major만</button><button data-k="grp:온보딩">온보딩만</button></div></div>
<main><p style="background:#eaf4ec;border:1px solid #bcd9c3;border-radius:10px;padding:10px 14px;margin:0 0 8px"><b>A + G 고침 완료</b> — 2026-12-05 21:12 최종 승인(G5) · 검수 4회차 PASS · 미해결 0 · 고친 ${findings.filter(f => f.afterFiles.length).length}건은 「이후 · 고친 뒤 ✓」에 새 캡처가 있어요. B~F 는 아직 고르지 않았어요.</p><h2 class="fh">고칠 묶음 제안</h2><div class="bundles">${bundles.map(b => `<div><b>${b.key}. ${esc(b.name)}</b> <small>${esc(b.size)}</small><p style="margin:4px 0">${esc(b.why)}</p><small>${b.ids.join(' · ')}</small></div>`).join('')}</div>
${Object.keys(folders).map(k => `<h2 class="fh" data-fh="${k}">${k} <small style="font-weight:400;color:#8a7f70">${esc(folders[k])}</small></h2>` + ordered.filter(f => f.folder === k).map(f => card(f).replace('<article', `<article data-grp="${f.group || ''}"`)).join('')).join('')}
</main><script>
document.querySelectorAll('.f button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.f button').forEach(x=>x.classList.toggle('on',x===b));const k=b.dataset.k;
document.querySelectorAll('.card').forEach(c=>{const show=k==='all'||c.dataset.folder===k||(k.startsWith('sev:')&&c.dataset.sev===k.slice(4))||(k.startsWith('grp:')&&c.dataset.grp===k.slice(4));c.style.display=show?'':'none'});
document.querySelectorAll('[data-fh]').forEach(h=>h.style.display=(k==='all'||h.dataset.fh===k||k.includes(':'))?'':'none')});
</script></body></html>`;
fs.writeFileSync(path.join(DEST, 'index.html'), html);
console.log('findings', findings.length, 'missing', missing);
