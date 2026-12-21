const {chromium}=require('playwright');let f=0;const ok=(n,c,x='')=>{if(!c)f++;console.log((c?'PASS ':'FAIL ')+n+(c?'':' -> '+x))};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(300);await p.getByText('Enter Cube Rift').first().click();await p.waitForTimeout(900);
let r=await p.evaluate(()=>{closeGuide();const o={};S.maxWave=5000;S.chalProgress=Array(10).fill(125);S.faceChalProgress=Array(6).fill(50);S.chalNodes={};
 o.d0=chalDone();o.c0=cpCap();S.endlessT=25;o.d1=chalDone();o.c1=cpCap();
 S.cpMode='pct';S.cpPct={off:100,gold:0,cube:0};cpSync();skills();o.pool=cpPool();o.off=cpVal('off');
 S.cpMode='flat';S.cpAlloc={off:0,gold:0,cube:0};skills();o.m=mergeSave(fresh(),{cpAlloc:{off:700,gold:0,cube:0},endlessT:25}).cpAlloc.off;
 ui();return o});
console.log(JSON.stringify(r));
ok('endless +10 CP per 10 tiers',r.d1-r.d0===20);ok('cap 550 -> 570',r.c0===550&&r.c1===570);ok('pool and slider use cap',r.pool===570&&r.off===570,JSON.stringify(r));ok('save keeps >550',r.m===700);
await p.getByText('Challenges',{exact:true}).first().click();await p.waitForTimeout(300);await p.evaluate(()=>{closeGuide();[...document.querySelectorAll('button')].find(b=>/^Skill Tree/.test(b.textContent)).click()});await p.waitForTimeout(400);
r=await p.evaluate(()=>({t:/\/570 CP/.test(document.body.innerText),mx:[...document.querySelectorAll('input[type=range]')].some(e=>e.max==='570')}));ok('UI shows cap 570',r.t&&r.mx,JSON.stringify(r));
ok('no errors',errs.length===0,errs.join('|'));await b.close();process.exit(f?1:0)})()
