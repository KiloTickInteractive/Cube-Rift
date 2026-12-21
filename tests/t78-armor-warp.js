const {chromium}=require('playwright');let f=0;const ok=(n,c,x='')=>{if(!c)f++;console.log((c?'PASS ':'FAIL ')+n+(c?'':' -> '+x))};
(async()=>{const b=await chromium.launch(),p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(300);await p.getByText('Enter Cube Rift').first().click();await p.waitForTimeout(900);
const r=await p.evaluate(()=>{closeGuide();S.activeChal=null;S.realm=20;S.dim=8;S.stats.warps=3;S.wave=capWave()+50;S.legacyPending=5;hitRate=100;
 const o={arm:onArmor(),T:warpStallT()};wStallT=200;farmT=200;bossFails=3;o.n1=warpNudge();wStallT=o.T+1;o.n2=warpNudge();S.wave=100;o.T0=warpStallT();return o});
console.log(JSON.stringify(r));ok('armor wave detected',r.arm&&r.T>=600);ok('no warp on armor stall < T',!r.n1);ok('warp after T',r.n2);ok('normal waves 120 s',r.T0===120);
ok('no errors',errs.length===0,errs.join('|'));await b.close();process.exit(f?1:0)})()
