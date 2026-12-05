import fs from 'fs'; import path from 'path';
const ROOT='~/Downloads/Gourmet Log', CAP=ROOT+'/design/04-build/captures', DEST=ROOT+'/design/qa/2026-12-05';
const { findings } = JSON.parse(fs.readFileSync('findings.json','utf8'));
const map = {
 'O-01':['cap:onboarding--default'], 'O-02':['cap:onboarding--default','cap:onboarding--page-2'],
 'O-03':['cap:onboarding--page-2','cap:place-detail--default--share-card'], 'O-04':['cap:onboarding--page-3','cap:scan--default'],
 'O-05':['cap:onboarding--page-2','cap:onboarding--page-3'], 'O-06':['cap:onboarding--default','cap:onboarding--page-3','cap:home--empty'],
 'O-07':['out:after-swipe-03-p2','out:after-swipe-04-reload'], 'O-08':['cap:onboarding--default'],
 'M-04':['out:after-swipe-00','out:after-swipe-01-drag','out:after-swipe-02-release','out:after-swipe-03-p2'],
 'W-01':['cap:home--default','cap:map--all-unplaced--unplaced-sheet'], 'W-02':['cap:onboarding--page-2','cap:home--default','cap:place-detail--default--share-card'],
 'W-03':['cap:home--default','cap:visit-detail--default'], 'W-04':['cap:receipt--camera-unavailable','cap:map--locate-denied--location-denied'],
 'W-05':['cap:receipt--default'], 'W-06':['cap:map--error'], 'W-07':['cap:settings--default'], 'W-08':['cap:home--default','cap:scan--done'] };
let n=0;
for (const [id, refs] of Object.entries(map)) {
  const f = findings.find(x=>x.id===id); const dir = path.join(DEST,f.folder,'after');
  refs.forEach((ref,i)=>{ const [k,name]=ref.split(':'); const src = k==='cap'?`${CAP}/${name}@mobile.png`:`out/${name}.png`;
    fs.copyFileSync(src, path.join(dir, `${id}-${i+1}-${name}.png`)); n++; });
}
console.log('copied', n);
