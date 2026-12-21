(()=>{if(typeof GAL==='undefined')return ['SKIP galaxy needs v23.84+'];closeGuide();const R=[];const ok=(n,c,x)=>R.push((c?'PASS ':'FAIL ')+n+(c?'':' -> '+JSON.stringify(x)));
ok('closed on fresh',!galOpen()&&buyGal(0,1)===0);
S.maxWave=30000;S.research.carto=5;S.research.hyperCarto=10;S.nodes=NODES.slice(0,5499).map(n=>n.id);rebuild();ok('5,499 lit: still closed',!galOpen());
S.nodes=NODES.slice(0,5500).map(n=>n.id);rebuild();ok('5,500 lit: open',galOpen()&&S.galOpen===true);
S.astralCubes=1e30;const d0=dmgMult(),g0=goldMult(),p0=petGlobal(),t0=tRate(),m0=multi();
S.astralCubes=1e30;const c0=galCost(0),c1=galCost(1);ok('first cost 1e6',c0===1e6&&c1===1e6,[c0,c1]);
const aBefore=S.astralCubes;ok('buy 10 arsenal',buyGal(0,10)===10&&galN(0)===10);S.astralCubes=aBefore;
ok('arsenal dmg ×1.004^10',Math.abs(dmgMult()/d0/(astralOverflow?1:1)-1.004**10)<1e-6,dmgMult()/d0);
ok('own cost ×1.01^10, other ×1.005^10',galCost(0)===Math.ceil(1e6*1.01**10*1.005**0)&&galCost(1)===Math.ceil(1e6*1.005**10),[galCost(0),galCost(1)]);
buyGal(1,5);buyGal(2,5);buyGal(4,5);buyGal(5,100);
ok('gold',Math.abs(goldMult()/g0-1.01**5)<1e-9,goldMult()/g0);ok('pets',Math.abs(petGlobal()/p0-1.005**5)<1e-9);ok('temporal',Math.abs(tRate()/t0-1.01)<1e-9,tRate()/t0);ok('multistrike +0.2',Math.abs(multi()-m0-0.2)<1e-9,multi()-m0);
S.astralCubes=5;ok('poor: no buy',buyGal(3,1)===0);
S.astralCubes=1e300;S.gal[6]=999;ok('cap 1000',buyGal(6,10)===1&&galN(6)===1000&&buyGal(6,1)===0);
// resets keep galaxy
const keep=JSON.stringify(S.gal);let err='';
try{S.nodes=[NODES.find(n=>n.root).id];rebuild()}catch(e){err=e.message}
ok('stars wiped: galaxy stays open + counts kept',galOpen()&&JSON.stringify(S.gal)===keep&&!err,[err]);
// save
const m=mergeSave(fresh(),JSON.parse(JSON.stringify(S)));ok('save keeps gal',JSON.stringify(m.gal)===keep&&m.galOpen===true,[m.gal,m.galOpen]);
const old=mergeSave(fresh(),{wave:5});ok('old save: gal zero, closed',old.gal.length===10&&old.gal.every(x=>x===0)&&old.galOpen===false,[old.gal,old.galOpen]);
const bad=mergeSave(fresh(),{gal:'x',galOpen:5});ok('junk sanitized',Array.isArray(bad.gal)&&bad.gal.length===10&&typeof bad.galOpen==='boolean',[bad.gal,bad.galOpen]);
// UI and map
S.view='rift';ui();const t=btns.map(b=>String(b.label())).join('|');ok('panel buttons',/✦ Arsenal 10\/1000/.test(t)&&/✦ Singularity 0\/1000/.test(t),t.match(/✦ [A-Z][a-z]+ \d+\/1000/g));
try{openMap();drawMap();view.z=.025;drawMap();view.z=.3;view.x=10400;view.y=0;drawMap()}catch(e){err='map:'+e.message}ok('map draws',!err,err);
ok('galaxy text in map bar',/Galaxy: \d+\/10,000/.test(document.body.innerHTML),'');

for(let i=0;i<300;i++)step(0.25);ui();const nf=Object.entries(S).filter(([k,v])=>typeof v==='number'&&!isFinite(v)).map(x=>x[0]);ok('no non-finite',!nf.length,nf);
return R})()
