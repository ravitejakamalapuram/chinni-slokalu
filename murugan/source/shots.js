const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('file:///tmp/work/src/index.html');await p.waitForFunction('window.ready',null,{timeout:20000});await p.evaluate(()=>document.fonts.ready);
const T=await p.evaluate('window.TIMING');const ts=[0.5,2,4.5,...T.starts.map(s=>s+1.8),T.outro+2.5];
for(let i=0;i<ts.length;i++){await p.evaluate(t=>render(t),ts[i]);await p.screenshot({path:`/tmp/work/shot${String(i).padStart(2,'0')}.png`})}
console.log('errors',errs.slice(0,8));await b.close()})()
