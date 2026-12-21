// v23.87: a save with a pet expedition running (petExp) must survive a reload. v23.82-v23.86 read PETS inside
// mergeSave before PETS was declared, so such saves failed at boot and a new game started.
const {chromium}=require('playwright');let f=0;const ok=(n,c,x='')=>{if(!c)f++;console.log((c?'PASS ':'FAIL ')+n+(c?'':' -> '+x))};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(300);
const has=await p.evaluate(()=>typeof fresh==='function'&&Array.isArray(fresh().petExp));
if(!has){console.log('SKIP build has no pet expeditions');await b.close();process.exit(0)}
await p.evaluate(()=>{const now=Date.now(),d=fresh();d.maxWave=1234;d.wave=1200;
 d.petExp=[{k:'patrol',n:'30m Rift Patrol',pets:['arc','volt','h_arc_volt','bogus'],start:now,end:now+36e5,durSec:3600,cubes:5,shards:5,dupXp:1,charmPct:.4,matches:1},
  {k:'delve',n:'2h Deep Delve',pets:['zzz'],start:now,end:now+72e5,durSec:7200,cubes:5,shards:5,dupXp:1,charmPct:.4,matches:0}];
 noSave=true;localStorage.removeItem(KEY+'_corruptBackup');localStorage.setItem(KEY,JSON.stringify(d))});
await p.reload();await p.waitForTimeout(500);
const r=await p.evaluate(()=>({mw:S.maxWave,exp:(S.petExp||[]).map(e=>e.pets),note:window.__bootNote||'',corrupt:!!localStorage.getItem(KEY+'_corruptBackup')}));
console.log(JSON.stringify(r));
ok('save with a running expedition loads (no new game)',r.mw===1234&&!r.note&&!r.corrupt,JSON.stringify(r));
ok('running expedition kept, unknown pet ids dropped, hybrids kept',r.exp.length===1&&r.exp[0].join()==='arc,volt,h_arc_volt',JSON.stringify(r.exp));
if(errs.length)ok('no page errors',false,errs.join(' | '));
await p.evaluate(()=>{localStorage.clear()});await b.close();process.exit(f?1:0)})();
