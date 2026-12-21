(()=>{const facePressOrd0=()=>{const s0=S.sinks.ward;S.sinks.ward=0;const v=facePressOrd();S.sinks.ward=s0;return v};if(typeof wardSpare==='undefined')return ['SKIP sink upgrades need v23.82+'];closeGuide();const o={};const R=[];const ok=(n,c,x)=>R.push((c?'PASS ':'FAIL ')+n+(c?'':' -> '+JSON.stringify(x)));
// t76 logic carried over
S.maxWave=30000;S.dimShards=1000;S.titanRelics=5000;S.temporal=1e6;S.astralCubes=5e6;cubeObj().shards=100;
const w0=wRate(1),h0=petHaste();o.bv=buySink('vel',5);o.wr=wRate(1)/w0;o.bs=buySink('star',2);o.ph=petHaste()/h0;o.bw=buySink('ward',1);o.cs=cubeObj().shards;o.bk=buySink('spike',1);o.af=armFatF(5);
ok('vel 5',o.bv===5&&Math.abs(o.wr-1.1)<1e-9,o);ok('starfall',o.bs===2&&Math.abs(o.ph-1.02)<1e-9,o);ok('ward',o.bw===1&&o.cs===75,o);ok('spike',Math.abs(o.af-0.99)<1e-9,o);
S.shards=Infinity;S.temporal=NaN;capCur();ok('overflow guard',S.shards===1e300&&S.temporal===0,[S.shards,S.temporal]);
// Gravity Lens


// Max button
S.dimShards=1e5;const lv0=sinkLv('vel');const nm=buySink('vel',1e4);ok('max buys many, stays >=0',nm>5&&S.dimShards>=0&&S.dimShards<sinkCost('vel'),[nm,S.dimShards]);
// ward overflow
cubeObj().face=0;cubeObj().press=[0,-1,-1,-1,-1,-1];S.sinks.ward=7;ok('ward spare face1',wardSpare()===7&&Math.abs(essMult()-1.07)<1e-9,[wardSpare(),essMult()]);
cubeObj().face=1;cubeObj().press=[0,0,-1,-1,-1,-1];S.research.pressRes=0;const need=Math.ceil(10*facePressOrd0());S.sinks.ward=need+5;ok('ward spare face2',wardSpare()===5,[wardSpare(),need]);S.sinks.ward=need;ok('ward none spare',wardSpare()===0,wardSpare());
cubeObj().face=0;
// lab
S.sinks.lab=10;ALL_RES.forEach(r=>S.research[r[0]]=0);ok('lab: research left -> no exp boost',expBoost()===1);ALL_RES.forEach(r=>S.research[r[0]]=r[2]);ok('lab: all research -> +10%',Math.abs(expBoost()-1.1)<1e-9&&labDone(),expBoost());
// auto sinks 5% rule
A.k.autolaws=1;A.k.autooc=1;A.k.autohyper=1;A.k.autotemp=1;S.auto.autolaws=true;S.auto.autooc=true;S.auto.autohyper=true;S.auto.autotemp=true;
S.dimShards=1e9;const dsb=S.dimShards,vb=sinkLv('vel'),lb=sinkLv('lens');autoSinks(k=>A.k[k]&&S.auto[k]);
ok('auto: buys vel, keeps >=50%',sinkLv('vel')>vb&&S.dimShards>=0.5*dsb,[sinkLv('vel')-vb,sinkLv('lens')-lb,S.dimShards/dsb]);
ok('auto: next level >5%',sinkCost('vel')>0.05*S.dimShards,[sinkCost('vel'),S.dimShards]);
S.dimShards=1;const v2=sinkLv('vel');autoSinks(k=>A.k[k]&&S.auto[k]);ok('auto: poor -> nothing',sinkLv('vel')===v2);
S.auto.autolaws=false;S.dimShards=1e12;const v3=sinkLv('vel');autoSinks(k=>A.k[k]&&S.auto[k]);ok('auto off -> nothing',sinkLv('vel')===v3);
S.autoAstralSpec=true;S.astralCubes=1e12;const st0=sinkLv('star');autoSinks(()=>false);ok('starfall waits for stars',S.nodes.length>=starLimit()||sinkLv('star')===st0,[S.nodes.length,starLimit()]);
// sinkStep runs with autos
let err='';try{sinkStep(k=>A.k[k]&&S.auto[k])}catch(e){err=e.message}ok('sinkStep ok',!err,err);
// expedition boost applied in claim
S.petExp=[{k:'scout',end:Date.now()-1,cubes:100,shards:10,dupXp:0,matches:0}];const pc=S.petCubes;try{claimExpedition(0)}catch(e){err=e.message}ok('claim ok',!err,err);const got=S.petCubes-pc;ok('exp +10% cubes',got===Math.round(100*petCubeMult()*1.1),[got,petCubeMult()]);
// save
const m=mergeSave(fresh(),JSON.parse(JSON.stringify(S)));ok('save keeps sinks',m.sinks.vel===sinkLv('vel'),m.sinks);
// UI
ui();const t=btns.map(b=>String(b.label())).join('|')+[...document.querySelectorAll('button')].map(b=>b.textContent).join('|');
ok('buttons',/♾ Max Rift Velocity/.test(t)&&/♾ Max Chrono Lab/.test(t)&&/♾ Max Pressure Ward/.test(t)&&/♾ Max Starfall/.test(t)&&/♾ Max Relic Spikes/.test(t),t.match(/♾[^|]*/g));
ok('whats new has an entry with 3+ bullets',WHATS_NEW.some(w=>w[1].length>=3));
// short soak
for(let i=0;i<400;i++)step(0.25);ui();
const bad=Object.entries(S).filter(([k,v])=>typeof v==='number'&&!isFinite(v)).map(x=>x[0]);ok('no non-finite S numbers',!bad.length,bad);
return R})()
