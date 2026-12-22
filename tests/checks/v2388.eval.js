(()=>{const R=[];const ok=(n,c,x)=>R.push((c?'PASS ':'FAIL ')+n+(c?'':' -> '+JSON.stringify(x)));
const g=[...document.querySelectorAll('details.clg')];if(!g.length)return ['SKIP changelog groups need v23.88+'];
const names=g.map(d=>d.querySelector('summary').textContent);
ok('changelog has one group per major version, newest first',/^v23 /.test(names[0])&&names.some(n=>/^v11 /.test(n))&&g.length>=13,names);
ok('only the newest version group starts open',g[0].open&&g.slice(1).every(d=>!d.open),g.map(d=>d.open));
ok('no version header glued into an entry',![...document.querySelectorAll('details.clv>div')].some(d=>/\n\s*v\d+\s*$/.test(d.textContent)),0);
const all=[...document.querySelectorAll('details.clv')].length;ok('changelog keeps 150+ entries',all>=150,all);
const gd=GUIDES.find(x=>/Pet Frontier/.test(x[1]));ok('Pet Frontier guide explains Rebirth and Sigils',gd&&/Sigils = \(stage ÷ 100\)\^1\.5/.test(gd[2])&&/Vanguard/.test(gd[2]),gd&&gd[2].slice(-300));
return R})()
