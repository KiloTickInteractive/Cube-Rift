const {chromium}=require('playwright');let f=0;const ok=(n,c,x='')=>{if(!c)f++;console.log((c?'PASS ':'FAIL ')+n+(c?'':' -> '+x))};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(300);await p.getByText('Enter Cube Rift').first().click();await p.waitForTimeout(900);
let r=await p.evaluate(()=>{closeGuide();const o={};const c=cubeObj();c.best=[33,0,0,0,0,0];c.revealed=true;S.maxWave=30000;S.realm=33;
 o.got=fuseGot('rpg')&&!fuseGot('omega');S.nextLoadout=['rpg','','','','','','omega'];const s0=slotsFor(0);shiftCubeFace(1);
 o.lo=S.loadout.join(',');o.n0=CFG.weapons[0].n;o.n6=CFG.weapons[6].n;o.rate=CFG.weapons[0].rate;o.s1=slotsFor(0)-s0;
 S.lv=[50,50,0,0,0,50,0];S.wave=20;spawn();for(let i=0;i<40;i++)fire(0);for(let i=0;i<100;i++)step(0.05);o.dps=idleDPS()>0;
 o.fd=fuseDef('rpg',5);o.ratio=(o.fd.dmg*o.fd.rate)/(BASE_W[5].dmg*BASE_W[5].rate);
 startChal(2);ui();o.chal=CFG.weapons[0].n;endChal(false);ui();o.after=CFG.weapons[0].n;
 o.m=mergeSave(fresh(),JSON.parse(JSON.stringify(S))).loadout.join(',');o.bad=mergeSave(fresh(),{loadout:['x',1,'','','','','']}).loadout.join(',');return o});
console.log(JSON.stringify({...r,fd:undefined}));
ok('unlock by face R33',r.got);ok('loadout locked at shift',r.lo==='rpg,,,,,,'&&r.n0==='Rift RPG'&&r.n6==='Singularity Orb',r.lo+'|'+r.n6);
ok('rpg auto-fires, +1 mod',r.rate>0&&r.s1===1,JSON.stringify([r.rate,r.s1]));ok('fires + dps',r.dps);ok('raw dps 0.85',Math.abs(r.ratio-0.85)<1e-9,r.ratio);
ok('challenge uses base',r.chal==='Rift Sidearm'&&r.after==='Rift RPG',r.chal+'/'+r.after);ok('save',r.m==='rpg,,,,,,'&&r.bad===',,,,,,',r.m+'|'+r.bad);
await p.getByText('Prestige',{exact:true}).first().click().catch(()=>{});await p.waitForTimeout(300);
r=await p.evaluate(()=>btns.some(b=>/^Slot 1: Rift (RPG|Sidearm)/.test(String(b.label()))));ok('loadout buttons',r);
ok('no errors',errs.length===0,errs.join('|'));await b.close();process.exit(f?1:0)})()
