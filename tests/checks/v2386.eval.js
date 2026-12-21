(()=>{if(typeof nextNewW==='undefined')return ['SKIP fun test + mobile checks need v23.86+'];closeGuide();const R=[];const ok=(n,c,x)=>R.push((c?'PASS ':'FAIL ')+n+(c?'':' -> '+JSON.stringify(x)));
S.activeChal=null;
// Buy All: new weapon first, then saving for it
S.lv=S.lv.map((l,i)=>i===0?5:0);let nw=nextNewW();S.gold=nw.c*1.2;maxAll();ok('Buy All buys an affordable new weapon',S.lv[nw.i]===1,S.lv);
S.lv=S.lv.map((l,i)=>i<3?5:0);nw=nextNewW();S.gold=nw.c*0.6;const g1=S.gold;maxAll();ok('Buy All saves when the next weapon is within 2x gold',S.gold===g1&&S.lv[nw.i]===0,[S.gold,g1]);
S.gold=nw.c*0.1;const g2=S.gold;maxAll();ok('Buy All spends normally when the next weapon is far off',S.gold<g2,[S.gold,g2]);
S.lv=S.lv.map(()=>5);S.gold=1e6;maxAll();ok('Buy All with every weapon owned still spends',S.gold<1e6,S.gold);
// Regular Auto-Buy unlock
S.stats.warps=0;S.maxWave=49;const a49=regAuto('autobuy');S.maxWave=50;ok('Regular Auto-Buy unlocks at W50',!a49&&regAuto('autobuy')&&basicAutoBuy()===!A.k.autobuy,[a49]);
// HUD counters
S.hudSeen={};S.legacy=0;S.legacyTotal=0;S.legacyPending=0;S.maxWave=40;S.wave=40;ui();const hud=()=>$('hud').textContent;
ok('no Legacy, Pet or Temporal pill at W40',!/Legacy|Pet \d|Temporal/.test(hud()),hud());
S.maxWave=60;S.wave=60;ui();ok('Legacy estimate pill at W60',/Legacy ~\+\d+ by W150/.test(hud())&&!/Temporal/.test(hud()),hud());
S.maxWave=160;S.wave=160;S.legacyPending=3;ui();ok('real Legacy, Pet and Temporal pills from W150',/Legacy 0 \(\+3\)/.test(hud())&&/Pet /.test(hud())&&/Temporal/.test(hud()),hud());
// settings
ok('tapInfo and dmgNums saved settings',typeof S.tapInfo==='boolean'&&S.dmgNums===true,[S.tapInfo,S.dmgNums]);
floats.length=0;dmgNum({x:400,y:200,s:40},12345);dmgNum({x:400,y:200,s:40},1);ok('damage number shows',floats.filter(f=>f.dmg).length>=1,floats.length);
floats.length=0;const c0={x:300,y:200,s:40};dmgNum(c0,5);dmgNum(c0,5);ok('damage numbers throttled per cube',floats.filter(f=>f.dmg).length===1,floats.length);
S.dmgNums=false;floats.length=0;dmgNum({x:1,y:1,s:40},5);ok('damage numbers can be turned off',floats.length===0,floats.length);S.dmgNums=true;
// guides wait 20 s after closing
showGuide(1,false,true);closeGuide();S.tipsSeen={};checkGuides();ok('next guide waits after one is closed',$('guideModal').hidden,0);
// CSS + layout
ok('arena touch-action none',getComputedStyle($('c')).touchAction==='none',getComputedStyle($('c')).touchAction);
const st=btns.filter(o=>o.b.parentElement&&o.b.parentElement.classList.contains('stage-row')).map(o=>String(o.label()));const iR=st.findIndex(t=>/Reset to Stage 1/.test(t)),iP=st.indexOf('Stage +1');
ok('Reset to Stage 1 sits after Stage +1',iR>iP&&iP>=0,st);
ok('version v23.86 or later',(([a,b])=>a>23||a===23&&b>=86)(GAME_VER.slice(1).split('.').map(Number)),GAME_VER);
return R})()
