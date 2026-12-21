(()=>{if(typeof galAt==='undefined')return ['SKIP galaxy map clicks need v23.85+'];closeGuide();const R=[];const ok=(n,c,x)=>R.push((c?'PASS ':'FAIL ')+n+(c?'':' -> '+JSON.stringify(x)));
S.maxWave=30000;S.research.carto=5;S.research.hyperCarto=10;S.nodes=NODES.slice(0,5500).map(n=>n.id);rebuild();S.astralCubes=1e30;S.gal=Array(10).fill(0);
openMap();mc.setPointerCapture=()=>{};mc.releasePointerCapture=()=>{};
const b=mc.getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height/2;
const click=(x,y)=>{mc.onpointerdown({clientX:x,clientY:y,pointerId:1});mc.onpointerup({clientX:x,clientY:y,pointerId:1})};
const G=galPts();view.x=G[3].x;view.y=G[3].y;view.z=.3;drawMap();click(cx,cy);
ok('click swirl centre selects it',galSel===3&&sel===null,[galSel]);
ok('card shows swirl + Buy 10',$('mCard').style.display==='block'&&/Frontier swirl/.test($('mInfo').textContent)&&!$('mGal10').hidden,$('mInfo').textContent);
const a0=S.astralCubes,c0=galCost(3);$('mBuy').click();ok('Buy next star',galN(3)===1&&S.astralCubes===a0-c0,[galN(3)]);
$('mGal10').click();ok('Buy 10',galN(3)===11,galN(3));
view.x=G[3].p[40];view.y=G[3].p[41];drawMap();click(cx,cy);ok('click on a swirl star keeps that swirl',galSel===3,galSel);
view.x=G[7].x;view.y=G[7].y;drawMap();click(cx,cy);ok('click another swirl switches',galSel===7&&/Relic swirl/.test($('mInfo').textContent),galSel);
view.x=G[7].x+4000;view.y=G[7].y+4000;drawMap();click(cx,cy);ok('click empty space clears',galSel===null&&$('mCard').style.display==='none',[galSel,$('mCard').style.display]);
const n=NODES.find(x=>x.id===5);view.x=n.x;view.y=n.y;view.z=1;drawMap();click(cx,cy);ok('tree stars still select',sel&&sel.id===5&&galSel===null,[sel&&sel.id,galSel]);
S.astralCubes=1;view.x=G[0].x;view.y=G[0].y;view.z=.3;drawMap();click(cx,cy);card();ok('poor: buy disabled',$('mBuy').disabled&&$('mGal10').disabled);
$('mClear').click();ok('Clear deselects',galSel===null);
S.galOpen=false;view.x=G[2].x;view.y=G[2].y;drawMap();click(cx,cy);ok('closed galaxy: no select',galSel===null);S.galOpen=true;
$('mClose').click();return R})()
