const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];let bad=0;
for(const [w,h] of [[970,600],[1280,800],[1920,1080],[390,844]]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(400);await p.getByText('Enter Cube Rift').first().click();await p.waitForTimeout(1000);
await p.evaluate(()=>{closeGuide();S.stats.warps=1;S.maxWave=2500;S.wave=49;S.farm=true;S.gold=1969;S.growth=165;S.petCubes=209;S.temporal=2307;ui()});await p.waitForTimeout(1200);
const row=[];
for(const v of ['Rift Arena','Pets & Frontier','Loadouts & Mods','Challenges','Stats & Settings']){await p.getByText(v,{exact:true}).first().click();await p.waitForTimeout(500);
 const r=await p.evaluate(()=>{const H=document.getElementById('hud'),pills=[...H.querySelectorAll('.hpill')].filter(e=>e.offsetParent).map(e=>e.getBoundingClientRect());let ov=0;
  for(let i=0;i<pills.length;i++)for(let j=i+1;j<pills.length;j++){const a=pills[i],c=pills[j];if(a.left<c.right-1&&c.left<a.right-1&&a.top<c.bottom-1&&c.top<a.bottom-1)ov++}
  const g=document.getElementById('guideModal'),gb=g.hidden?0:Math.round(g.getBoundingClientRect().height),pn=Math.round(document.getElementById('panels').getBoundingClientRect().height);
  return {hud:Math.round(H.getBoundingClientRect().height),ov,guide:gb,guideFull:g.hidden?0:g.scrollHeight<=g.clientHeight+2,panels:pn}});
 if(r.ov)bad++;row.push(v.split(' ')[0]+':hud'+r.hud+'/ov'+r.ov+'/g'+r.guide+'/p'+r.panels);
 if(w===970)await p.screenshot({path:require('path').join(process.env.SHOT_DIR||'shots','f_'+v.replace(/\W+/g,'_')+'.png'),clip:{x:0,y:0,width:970,height:260}})}
console.log(w+'x'+h,row.join('  '));await p.close()}
console.log('overlaps',bad,'errors',errs.length);await b.close();process.exit(bad||errs.length?1:0)})()
