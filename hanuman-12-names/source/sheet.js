const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()=='error')console.log('C',m.text())});await p.goto('file:///tmp/hn/src/index.html');await p.waitForFunction('window.ready');
const T=await p.evaluate('D.T');for(let i=0;i<T.length;i++){await p.evaluate(t=>render(t),T[i].s+1.6);await p.screenshot({path:`/tmp/hn/sh${String(i).padStart(2,'0')}.png`})}await b.close()})()
