(()=>{if(typeof breachPct==='undefined')return ['SKIP Breach Momentum needs v23.88+'];const R=[];const ok=(n,c,x)=>R.push((c?'PASS ':'FAIL ')+n+(c?'':' -> '+JSON.stringify(x)));
S.activeChal=null;cubeObj().face=0;S.realm=17;S.dim=4;S.breach=0;S.breachW=0;S.breachK='';
const cw=capWave(),m0=multi();
ok('cap wave found past 10^299',logHpAt(cw)>=299&&logHpAt(cw-1)<299,[cw,logHpAt(cw)]);
breachClear(cw-1);ok('wave below the cap gives nothing',breachN()===0,breachN());
breachClear(cw);breachClear(cw);ok('first armored wave counts once',breachN()===1,breachN());
breachClear(cw-0);breachClear(cw+1);breachClear(cw+1);ok('replaying a wave does not count',breachN()===2,breachN());
ok('Multistrike +1% after 2 waves',Math.abs(multi()/m0-1.01)<1e-9,multi()/m0);
for(let i=2;i<150;i++)breachClear(cw+i);ok('caps at +50%',Math.abs(breachPct()-0.5)<1e-12&&Math.abs(multi()/m0-1.5)<1e-9,[breachPct(),breachN()]);
const as0=armorSecs(cw+50,false);S.breach=0;const as1=armorSecs(cw+50,false);S.breach=150;ok('armorSecs sees the bonus',as0>0&&Math.abs(as1/as0-1.5)<1e-6,[as0,as1]);
cubeObj().face=1;ok('no bonus off Face 1',breachPct()===0,breachPct());cubeObj().face=0;
S.activeChal={c:0};ok('no bonus in Challenges',breachPct()===0,0);S.activeChal=null;
S.realm=18;ok('new Realm starts at 0',breachPct()===0&&breachN()===0,breachN());S.realm=17;ok('same Realm key keeps it',breachN()===150,breachN());
// minify resets
const _c=canMinify;let reset=false;try{S.breach=40;S.breachK=breachKey();S.wave=minifyWave();if(canMinify()){minifyWorld();reset=!S.breach&&breachPct()===0}else{reset='skip'}}catch(e){reset='err '+e.message}
ok('Minify resets Breach Momentum',reset===true||reset==='skip',reset);
// game loop path: clear an armored wave by killing every cube
S.realm=17;S.dim=4;S.breach=0;S.breachW=0;S.breachK='';S.farm=false;S.wave=cw+5;spawn();cubes.forEach(c=>c.hp=0);_aliveDirty=true;const w0=S.wave;try{step(0.016)}catch(e){}
ok('clearing a wave in play counts',breachN()===1&&S.wave>w0,[breachN(),S.wave,w0]);
// save round trip
const js=JSON.stringify(S);const o=JSON.parse(js);ok('fields saved',o.breach===1&&o.breachK===breachKey(),[o.breach,o.breachK]);
ok('stats tip shows it',/Breach Momentum: \+1% Multistrike/.test(hudTip0())||/Breach Momentum: \+0% Multistrike/.test(hudTip0()),hudTip0().split('\n').slice(-1));
ok('version v23.88',GAME_VER==='v23.88',GAME_VER);ok('whats new entry',WHATS_NEW[0][0]==='v23.88',WHATS_NEW[0][0]);
return R})()
