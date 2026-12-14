const {chromium}=require('playwright');const fs=require('fs');
const W=4,FPS=30;
(async()=>{const b=await chromium.launch();fs.mkdirSync('/tmp/work2/fr',{recursive:true});
const mk=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file:///tmp/work2/src/index.html');await p.waitForFunction('window.ready');await p.evaluate(()=>document.fonts.ready);return p};
const p0=await mk();const N=Math.floor((await p0.evaluate('window.DUR'))*FPS);
await p0.evaluate(()=>render(0,true));await p0.screenshot({path:'/tmp/work2/cover.png'});
await Promise.all([...Array(W)].map(async(_,w)=>{const p=w?await mk():p0;for(let f=w;f<N;f+=W){await p.evaluate(t=>render(t),f/FPS);await p.screenshot({path:`/tmp/work2/fr/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:93})}}));
console.log('frames',N);await b.close()})()
