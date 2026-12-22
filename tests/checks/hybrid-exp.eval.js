(()=>{if(typeof petTags==='undefined')return ['SKIP Hybrids on Expeditions needs v23.88+'];const R=[];const ok=(n,c,x)=>R.push((c?'PASS ':'FAIL ')+n+(c?'':' -> '+JSON.stringify(x)));
S.maxWave=Math.max(S.maxWave,500);['spark','boulder','arc','needle','leech'].forEach(id=>S.petRank[id]=5);
const h=hyKey('spark','leech');S.petRank[h]=3;S.petActive=[];S.petFrontier=[];S.petExp=[];
const t=petTags(h);ok('hybrid carries both parents\' tags',['spark','leech'].every(p=>(PET_TAGS[p]||[]).every(x=>t.includes(x))),t);
ok('owned hybrid is benched',benchedPets().includes(h),benchedPets());
expSel=[];toggleExpPet(h);toggleExpPet('arc');ok('hybrid can be picked for an Expedition',expSel.includes(h),expSel);
startExpedition(0);ok('Expedition starts with the hybrid',S.petExp.length===1&&S.petExp[0].pets.includes(h),S.petExp.map(e=>e.pets));
ok('hybrid is busy while out',busyExpPets().has(h)&&!benchedPets().includes(h),0);
S.petExp[0].end=Date.now()-1;let c=false;try{claimExpedition(0);c=S.petExp.length===0}catch(e){c='err '+e.message}ok('Expedition with a hybrid can be claimed',c===true,c);
S.petExp=[];autoPickExp(1);ok('Auto-Pick can use the hybrid',expSel.includes(h),expSel);
try{ui()}catch(e){}const b=[...document.querySelectorAll('button')].filter(x=>!x.hidden&&x.textContent.startsWith(P(h).n+' ('));ok('squad picker shows the hybrid',b.length>=1,b.length);
const g=GUIDES.map(x=>x[2]).join(' ');ok('guide says Arena slots up to 12',/up to 12/.test(g)&&!/1 slot base, up to 7\)/.test(g),0);
return R})()
