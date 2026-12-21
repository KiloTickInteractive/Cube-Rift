const {chromium}=require('playwright');let f=0;const ok=(n,c,x='')=>{if(!c)f++;console.log((c?'PASS ':'FAIL ')+n+(c?'':' -> '+x))};
(async()=>{const b=await chromium.launch(),p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(300);await p.getByText('Enter Cube Rift').first().click();await p.waitForTimeout(900);
const r=await p.evaluate(()=>{closeGuide();S.activeChal=null;S.realm=33;S.dim=8;let w=capWave()+300;while(w%bossEvery())w++;S.wave=w;S.farm=false;spawn();
 const o={a0:Math.round(cubes.find(c=>c.boss).arM)};bossLeft=0.01;step(0.05);o.esc=JSON.stringify(armFat);o.wave=S.wave;o.farm=S.farm;
 for(let i=0;i<60&&S.wave!==w;i++){farmT=125;step(0.05)}o.retry=S.wave;o.a1=Math.round((cubes.find(c=>c.boss)||{}).arM||0);
 armFat={w,n:30};S.wave=w;spawn();o.amin=Math.round(cubes.find(c=>c.boss).arM);return o});
console.log(JSON.stringify(r));
ok('escape adds fatigue',JSON.parse(r.esc).n===1&&r.farm);ok('auto retry with fatigue',r.retry===r.wave+1,JSON.stringify(r));
ok('armor x0.85',Math.abs(r.a1/r.a0-0.85)<0.02,r.a1/r.a0);ok('floor 5%',Math.abs(r.amin/r.a0-0.05)<0.01,r.amin/r.a0);
ok('no errors',errs.length===0,errs.join('|'));await b.close();process.exit(f?1:0)})()
