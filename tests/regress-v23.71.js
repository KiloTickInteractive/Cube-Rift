const {chromium}=require('playwright');const file=process.argv[2];let f=0;
const ok=(n,c,x='')=>{if(!c)f++;console.log((c?'PASS ':'FAIL ')+n+(c?'':' -> '+x))};
const has=(v,k)=>[].concat(v||[]).includes(k);
(async()=>{const b=await chromium.launch(),p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+file);await p.waitForTimeout(500);await p.getByText('Enter Cube Rift').first().click();await p.waitForTimeout(1500);
let r=await p.evaluate(()=>{S.chalProgress=[125,125,125,125,0,0,0,0,0,0];S.chalNodes={};S.cpMode='pct';S.cpPct={off:70,gold:12,cube:18};cpSync();skills();
 const a={...S.cpAlloc};const o={sum:a.off+a.gold+a.cube,pool:cpPool(),cp:cp(),a};
 S.chalProgress[4]=77;cpSync();skills();o.sum2=cpAllocSpent();o.pool2=cpPool();o.free2=cp()-cpPool();
 S.cpPct={off:0,gold:50,cube:50};S.chalProgress=[1,0,0,0,0,0,0,0,0,0];cpSync();const b=S.cpAlloc;o.tiny=[b.off,b.gold,b.cube];
 return o});
ok('pct sums to 500',r.sum===500&&r.pool===500,JSON.stringify(r));
ok('70/12/18 = 350/60/90',r.a.off===350&&r.a.gold===60&&r.a.cube===90,JSON.stringify(r.a));
ok('pool caps 550, excess free',r.sum2===550&&r.free2===27,JSON.stringify(r));
ok('remainder to active sliders',r.tiny[0]===0&&r.tiny[1]+r.tiny[2]===1,JSON.stringify(r.tiny));
r=await p.evaluate(()=>{const m1=mergeSave(fresh(),{cpMode:'bad',cpPct:{off:50,gold:50,cube:50}}),m2=mergeSave(fresh(),{cpMode:'pct',cpPct:{off:10,gold:20,cube:70}});return {a:m1.cpMode,ap:m1.cpPct,b:m2.cpMode,bp:m2.cpPct,old:mergeSave(fresh(),{}).cpMode}});
ok('invalid sanitized',r.a==='flat'&&r.ap.off===34&&r.ap.gold===33,JSON.stringify(r));
ok('valid kept; missing->flat',r.b==='pct'&&r.bp.cube===70&&r.old==='flat',JSON.stringify(r));
r=await p.evaluate(()=>{S.cpMode='flat';S.cpAlloc={off:0,gold:0,cube:0};skills();
 A.k.slot=3;S.petActive=['nova','needle','spark'];S.petFrontier=[];S.petCharms={fang:2,apex:3,bell:7,lens:1,collar:1,crown:1};S.petCharmEq={};charmDirty();
 const AR=arena();const base=skDurMult(0);S.petCharmEq={nova:'fang'};const capOn=auraVal('nova');S.petCharms.fang=0;const capOff=auraVal('nova');S.petCharms.fang=2;
 S.petCharmEq={needle:'bell'};const dur=skDurMult(0)/base;
 S.petActive=['nova','needle'];S.petFrontier=['spark'];S.petCharmEq={spark:'apex'};const ap=anyCharmBonus('apex',1);S.petCharmEq={nova:['apex']};const apA=anyCharmBonus('apex',1);S.petFrontier=[];S.petActive=['nova','needle','spark'];
 S.maxWave=300;S.petCharmEq={};S.doctrine='chronomancer';acSig=undefined;sinkStep(k=>k==='autocharm');const c1={...S.petCharmEq};
 S.doctrine='artillerist';sinkStep(k=>k==='autocharm');const c2={...S.petCharmEq};
 return {A:AR,capOn,capOff,dur,ap,apA,c1,c2}});
ok('arena pets',r.A.length>=2,JSON.stringify(r.A));
ok('fang raises aura',r.capOn>r.capOff);
ok('bell +4%',Math.abs(r.dur-1.04)<1e-9,r.dur);
ok('apex from Frontier only',r.ap===3&&r.apA===0,JSON.stringify([r.ap,r.apA]));
ok('chrono Fang on Nova',has(r.c1.nova,'fang'),JSON.stringify(r.c1));
ok('artillerist Fang on Needle',has(r.c2.needle,'fang'),JSON.stringify(r.c2));
r=await p.evaluate(()=>{S.maxWave=3000;S.autoChalCycle=true;startChal(0);const c0=S.activeChal.c;chalStallT=179.9;lastChalWave=S.wave;step(1);step(1);const a1=S.activeChal&&S.activeChal.c;S.chalProgress[a1]=124;S.activeChal.t=124;chalCleared();return {c0,a1,a2:S.activeChal&&S.activeChal.c}});
ok('auto-cycle: 3min stall advances',r.c0===0&&r.a1===1,JSON.stringify(r));
ok('auto-cycle: mastery advances',r.a2===2,JSON.stringify(r));
r=await p.evaluate(()=>{endChal(false);S.autoChalCycle=false;const m=mergeSave(fresh(),{});return {d:m.autoChalCycle,n:nextAvailableChal(0)}});
ok('auto-cycle default off; next chal found',r.d===false&&r.n>=1,JSON.stringify(r));
r=await p.evaluate(()=>{A.k.slot=3;S.petActive=['nova','needle'];S.petFrontier=['spark'];S.petCharms={fang:1};S.petCharmEq={spark:'fang'};S.doctrine='chronomancer';autoCharmPlace();return {...S.petCharmEq}});
ok('autocharm pulls charm off Frontier pet',has(r.nova,'fang')&&!r.spark,JSON.stringify(r));
// v23.58: What's New popup + codex header count
await p.evaluate(()=>closeGuide());await p.waitForTimeout(1000);
r=await p.evaluate(()=>({sv:S.seenVer,gv:GAME_VER,txt:$('guideModal').textContent,hd:[...document.querySelectorAll('*')].some(e=>e.children.length===0&&/Achievement Codex \(1,000 Badges\)/.test(e.textContent))}));
ok('fresh game: no What\'s New, marked seen',r.sv===r.gv&&!/What's new/.test(r.txt),JSON.stringify(r).slice(0,200));
ok('codex header shows 1,000 badges',r.hd);
r=await p.evaluate(()=>{S.seenVer='v23.50';S.maxWave=500;closeGuide();maybeWhatsNew();const g=$('guideModal');const o={vis:!g.hidden,t:g.textContent,n:g.querySelectorAll('li').length,sv:S.seenVer};closeGuide();maybeWhatsNew();o.again=!$('guideModal').hidden;return o});
ok('old save: What\'s New shows once',r.vis&&/What's new/.test(r.t)&&r.n>=3&&r.sv===r.t.match(/v\d+\.\d+/)[0]&&!r.again,JSON.stringify(r).slice(0,200));
// v23.59: option D numbers + HUD warp nudge
r=await p.evaluate(()=>{const o={r10:reqDimForRealm(10),r33:reqDimForRealm(33),r9:reqDimForRealm(9)};const d=S.dim;S.dim=2;o.g=dimGate();S.dim=d;return o});
ok('option D: R10 D2, R33 D8, gate +400/Dim',r.r10===2&&r.r33===8&&r.r9===0&&r.g===3800,JSON.stringify(r));
r=await p.evaluate(()=>{S.activeChal=null;S.stats.warps=0;S.wave=101;S.farm=false;S.legacyPending=4;ui();return {n:warpNudge(),pill:!!document.querySelector('#hud .warpn')}});
ok('warp nudge: shown for first warp at W101',r.n&&r.pill,JSON.stringify(r));
await p.locator('#hud .warpn').click();await p.waitForTimeout(300);
const wt=await p.locator('#hud .warpn').textContent();
ok('warp nudge: first click arms',/Click again/.test(wt),wt);
await p.locator('#hud .warpn').click();await p.waitForTimeout(300);
r=await p.evaluate(()=>({w:S.stats.warps,pend:S.legacyPending,n:warpNudge()}));
ok('warp nudge: second click warps',r.w===1&&r.pend===0&&!r.n,JSON.stringify(r));
r=await p.evaluate(()=>{S.wave=150;S.legacyPending=9;ui();return warpNudge()});
ok('warp nudge: hidden after first warp until a stall',r===false);

// v23.60: HUD stability
r=await p.evaluate(()=>{closeGuide();const pos=()=>[...document.querySelectorAll('#hud .hpill')].map(e=>{const b=e.getBoundingClientRect();return Math.round(b.x)+','+Math.round(b.y)+','+Math.round(b.width)}).join('|');
 S.surgeBank=60;S.gold=1;S.legacyPending=0;S.stats.warps=1;ui();const a=pos(),n1=document.querySelectorAll('#hud .hpill').length;
 S.surgeBank=0;S.gold=1.23e45;S.farm=true;S.wave+=1234;ui();const b=pos(),n2=document.querySelectorAll('#hud .hpill').length,off=!!document.querySelector('#hud .hpill.off[data-htip="surge"]');S.farm=false;return {same:a===b,n1,n2,off}});
ok('HUD: pills keep position and count as values change',r.same&&r.n1===r.n2,JSON.stringify(r));
ok('HUD: Surge pill stays (dimmed) at 0',r.off,JSON.stringify(r));

// v23.62: splitMix survives load
r=await p.evaluate(()=>JSON.stringify(mergeSave(fresh(),{splitMix:{100:[1374,4912,43]}}).splitMix));
ok('splitMix kept by mergeSave',r==='{"100":[1374,4912,43]}',r);

// v23.57: UI flows (Minify gate, Descend, slot switch) + Siphon on skipped bosses
const vis=async t=>{const l=p.getByText(t,{exact:true});for(let i=0;i<await l.count();i++)if(await l.nth(i).isVisible())return l.nth(i)};
const arm=async loc=>{loc=await loc.elementHandle();await loc.click();await p.waitForTimeout(450);await loc.click();await p.waitForTimeout(300)};
r=await p.evaluate(()=>{S.activeChal=null;S.maxWave=12000;S.realm=10;S.dim=0;S.cube.best=[33,33,33,33,33,33];rebuild();ui();return 1});
await (await vis('Prestige')).click();await p.waitForTimeout(200);await p.locator('#side button',{hasText:'Realm & Dim'}).first().click();await p.waitForTimeout(300);
let mb=p.locator('#side button',{hasText:'Minify World'}).first();
ok('minify gate: shows D requirement (R10 needs D2)',/Requires D2/.test(await mb.textContent()),await mb.textContent());
ok('minify gate: button disabled',await mb.isDisabled());
await mb.click({force:true}).catch(()=>{});await p.waitForTimeout(500);await mb.click({force:true}).catch(()=>{});
ok('minify gate: click does nothing',await p.evaluate(()=>S.realm)===10);
await p.evaluate(()=>{S.dim=3;let w=S.wave;while(!canMinify()&&w<1e7){w=Math.ceil(w*1.05)+1;S.wave=w}ui()});await p.waitForTimeout(200);
ok('minify gate: enabled when met',!(await mb.isDisabled()),await mb.textContent());
await arm(mb);
ok('minify via UI: R10 -> R11',await p.evaluate(()=>S.realm)===11,await p.evaluate(()=>S.realm));
const db=p.locator('#side button',{hasText:'Descend to Depth'}).first();
await p.evaluate(()=>{S.cube.best=[33,33,33,33,33,33];S.realm=33;ui()});await p.waitForTimeout(200);
await arm(db);
r=await p.evaluate(()=>({d:cubeDepth(),b:S.cube.best.join(','),fb:S.faceBestWave.join(',')}));
ok('descend via UI: depth +1, face bests reset',r.d===1&&r.b==='0,0,0,0,0,0'&&r.fb==='1,1,1,1,1,1',JSON.stringify(r));
r=await p.evaluate(()=>{S.activeChal=null;S.realm=1;const run=lv=>{S.dimLaws.siphon=lv;S.dimShards=0;skipRewards(1000,1000);return S.dimShards};const a=run(0),b=run(20);return {a,b,extra:b-a}});
ok('siphon pays on skipped bosses (~50 expected)',r.extra>=20&&r.extra<=85,JSON.stringify(r));
const mw=await p.evaluate(()=>{S.wave=1;S.maxWave=4321;saveNow();return S.maxWave});
const swTo=async n=>{await (await vis('Stats & Settings')).click();await p.waitForTimeout(300);await Promise.all([p.waitForEvent('load'),p.locator('button',{hasText:'Switch to Slot '+n}).first().click()]);await p.waitForTimeout(600);const e=p.getByText('Enter Cube Rift').first();if(await e.isVisible().catch(()=>false)){await e.click();await p.waitForTimeout(800)}};
await swTo(2);r=await p.evaluate(()=>({s:activeSlot,mw:S.maxWave}));
ok('slot switch reload: now slot 2 (fresh)',r.s==2&&r.mw!==4321,JSON.stringify(r));
await swTo(1);r=await p.evaluate(()=>({s:activeSlot,mw:S.maxWave}));
ok('slot switch back: slot 1 kept its save',r.s==1&&r.mw===mw,JSON.stringify(r));
ok('no runtime errors',errs.length===0,errs.join('|'));
await b.close();process.exit(f?1:0)})()
