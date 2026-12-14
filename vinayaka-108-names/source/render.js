const {chromium}=require('playwright');const fs=require('fs');const m=process.argv[2];const W=4,FPS=30;
(async()=>{const b=await chromium.launch();fs.rmSync(`/tmp/vk/fr_${m}`,{recursive:true,force:true});fs.mkdirSync(`/tmp/vk/fr_${m}`,{recursive:true});
const mk=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file:///tmp/vk/src/index_'+m+'.html');await p.waitForFunction('window.ready');return p};
const p0=await mk();const N=Math.ceil((await p0.evaluate('window.DUR'))*FPS)+10;
await Promise.all([...Array(W)].map(async(_,w)=>{const p=w?await mk():p0;for(let f=w;f<N;f+=W){await p.evaluate(t=>render(t),f/FPS);await p.screenshot({path:`/tmp/vk/fr_${m}/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:92})}}));
console.log('frames',N);await b.close()})()
