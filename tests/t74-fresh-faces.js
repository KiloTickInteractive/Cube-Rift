const {chromium}=require('playwright');const fs=require('fs');let f=0;const ok=(n,c,x='')=>{if(!c)f++;console.log((c?'PASS ':'FAIL ')+n+(c?'':' -> '+x))};
(async()=>{const b=await chromium.launch(),p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
if(process.argv[3]){const ck=fs.readFileSync(process.argv[3],'utf8');await p.addInitScript(c=>{if(!sessionStorage.getItem('ld')){sessionStorage.setItem('ld','1');localStorage.setItem('cubeRiftSlot','1');localStorage.setItem('cubeRiftSave1',c)}},ck)}
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(300);
await p.getByText('Enter Cube Rift').first().click();await p.waitForTimeout(900);
let r=await p.evaluate(()=>{closeGuide();const c=cubeObj();c.best=[33,0,0,0,0,0];c.revealed=true;S.realm=33;S.singularity=500;S.singUpg.might=10;c.upg.mom=4;c.upg.mem=2;
 const n0=S.nodes.length,rl0=S.realm,d0=Math.log10(idleDPS()+1e-300);shiftCubeFace(1);const o={realm:S.realm,press:c.press.slice(),sing:S.singularity,might:S.singUpg.might,stars:S.nodes.length,n0,rl0,mb:c.mboost,mom:momBoost(),ast:S.astralCubes,fpo:facePressOrd()};
 o.dm=dmgMult();timeWarp();o.mb2=c.mboost;o.dm2=dmgMult();
 shiftCubeFace(0);o.p0=facePressOrd();o.pr2=c.press.slice();shiftCubeFace(1);o.pr3=c.press.slice();
 const m=mergeSave(fresh(),JSON.parse(JSON.stringify(S)));o.load=m.cube.press;o.old=mergeSave(fresh(),{cube:{face:2}}).cube.press;return o});
console.log(JSON.stringify(r));
ok('fresh start realm',r.realm<=1);ok('pressure set on arrival',r.press[1]>=1&&r.press[0]===0,JSON.stringify(r.press));
ok('singularity kept',r.sing===500&&r.might===10);ok('phase momentum x5 until warp',r.mom===5&&r.mb===1&&r.mb2===0&&Math.abs(r.dm/r.dm2-5)<1e-6,JSON.stringify([r.dm,r.dm2]));
ok('astral memory +500',r.ast>=500,r.ast);ok('face 1 no pressure',r.p0===0);ok('pressure frozen on return',r.pr3[1]===r.press[1],JSON.stringify(r.pr3));
ok('save roundtrip + old default',JSON.stringify(r.load)===JSON.stringify(r.pr3)&&r.old[0]===0&&r.old[2]===-1,JSON.stringify([r.load,r.old]));
await p.getByText('Prestige',{exact:true}).first().click().catch(()=>{});await p.waitForTimeout(300);
ok('no errors',errs.length===0,errs.join('|'));await b.close();process.exit(f?1:0)})()
