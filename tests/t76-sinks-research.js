const {chromium}=require('playwright');let f=0;const ok=(n,c,x='')=>{if(!c)f++;console.log((c?'PASS ':'FAIL ')+n+(c?'':' -> '+x))};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(300);await p.getByText('Enter Cube Rift').first().click();await p.waitForTimeout(900);
let r=await p.evaluate(()=>{closeGuide();const o={};S.maxWave=30000;S.dimShards=1000;S.titanRelics=5000;S.temporal=1e6;S.astralCubes=5e6;cubeObj().shards=100;
 const w0=wRate(1),h0=petHaste();o.bv=buySink('vel',5);o.ds=S.dimShards;o.wr=wRate(1)/w0;o.bs=buySink('star',2);o.ph=petHaste()/h0;o.bw=buySink('ward',1);o.cs=cubeObj().shards;o.bl=buySink('lab',3);o.bk=buySink('spike',1);o.af=armFatF(5);
 S.shards=Infinity;S.temporal=NaN;capCur();o.cap=[S.shards,S.temporal];
 o.mat=resCost('matrix');RES.forEach(([k,,m])=>S.research[k]=m);RES2.forEach(([k,,m])=>S.research[k]=m);o.r2=res2Done();S.research.msEcho=10;o.mu=multi();S.research.breedLab=10;o.hy=HYF();o.bc=breedCost();S.research.armorBreak=1;o.ar=armorFor(310)/220;
 o.m=mergeSave(fresh(),JSON.parse(JSON.stringify(S))).sinks;return o});
console.log(JSON.stringify(r));
ok('vel 5 lv, cost deducted',r.bv===5&&r.ds<1000&&Math.abs(r.wr-1.1)<1e-9,JSON.stringify(r));ok('starfall',r.bs===2&&Math.abs(r.ph-1.02)<1e-9);ok('ward + cube shards',r.bw===1&&r.cs===75);
ok('spike boss armor',Math.abs(r.af-0.99)<1e-9);ok('overflow guard',r.cap[0]===1e300&&r.cap[1]===0,JSON.stringify(r.cap));ok('doctrine half',r.mat===90);ok('tier2 done',r.r2);
ok('msEcho',Math.abs(r.mu-1.3)<1e-9,r.mu);ok('gene lab',Math.abs(r.hy-0.675)<1e-9&&r.bc===5000,JSON.stringify([r.hy,r.bc]));ok('armor breaking',Math.abs(r.ar-0.97)<1e-9,r.ar);ok('save sinks',r.m.vel===5&&r.m.star===2,JSON.stringify(r.m));
await p.getByText('Stats & Settings',{exact:true}).first().click().catch(()=>{});await p.waitForTimeout(200);
r=await p.evaluate(()=>{ui();const t=btns.map(b=>String(b.label())).join('|')+[...document.querySelectorAll('button')].map(b=>b.textContent).join('|');return {vel:/♾ Rift Velocity/.test(t),spike:/♾ Relic Spikes/.test(t),ward:/♾ Pressure Ward/.test(t),star:/♾ Starfall/.test(t),lab:/♾ Chrono Lab/.test(t),t3:/Tier III/.test(t)}});
ok('sink + tier3 buttons exist',Object.values(r).every(Boolean),JSON.stringify(r));
ok('no errors',errs.length===0,errs.join('|'));await b.close();process.exit(f?1:0)})()
