// Loads a Cube Rift build in Chromium, clicks "Enter Cube Rift", evaluates a check file that returns an array of
// "PASS name" / "FAIL name -> detail" / "SKIP reason" strings, and exits 1 on any FAIL or page error.
// Usage: node tests/run-eval.js /abs/build.html tests/checks/x.eval.js
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const file=process.argv[2],code=fs.readFileSync(process.argv[3],'utf8');
 const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+file);await p.waitForTimeout(400);await p.getByText('Enter Cube Rift').first().click();await p.waitForTimeout(1000);
 let out;try{out=await p.evaluate(c=>(0,eval)(c),code)}catch(e){out=['FAIL evaluate -> '+e.message]}
 [].concat(out||[]).forEach(l=>console.log(l));if(errs.length)console.log('FAIL page errors -> '+errs.join(' | '));
 await b.close();process.exit([].concat(out||[]).some(l=>/^FAIL/.test(l))||errs.length?1:0)})();
