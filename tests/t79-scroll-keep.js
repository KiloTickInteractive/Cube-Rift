const {chromium}=require('playwright');let f=0;const ok=(n,c,x='')=>{if(!c)f++;console.log((c?'PASS ':'FAIL ')+n+(c?'':' -> '+x))};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:982,height:593}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(400);await p.getByText('Enter Cube Rift').first().click();await p.waitForTimeout(900);
await p.evaluate(()=>{closeGuide();S.maxWave=3000;PET_ORD.forEach(k=>S.petRank[k]=5);S.petActive=['spark'];S.petFrontier=['boulder','needle'];ui()});
await p.getByText('Pets & Frontier',{exact:true}).first().click();await p.waitForTimeout(800);
await p.evaluate(()=>{toggleExpPet('orbit');toggleExpPet('nova');ui()});await p.waitForTimeout(300);
const r=await p.evaluate(async()=>{const L=$('left'),Pn=$('panels');L.scrollTop=50;Pn.scrollTop=40;const a=[L.scrollTop,Pn.scrollTop];
 const bt=[...document.querySelectorAll('button')].find(x=>/^Dispatch/.test(x.textContent)&&x.offsetParent);
 const o=window.startExpedition;window.startExpedition=ti=>{o(ti);L.scrollTop=0;Pn.scrollTop=0};bt.click();await new Promise(r=>setTimeout(r,300));return {a,b:[L.scrollTop,Pn.scrollTop],exp:S.petExp.length}});
console.log(JSON.stringify(r));ok('dispatched',r.exp===1);ok('scroll kept',r.a[0]===r.b[0]&&r.a[1]===r.b[1],JSON.stringify(r));
ok('no errors',errs.length===0,errs.join('|'));await b.close();process.exit(f?1:0)})()
