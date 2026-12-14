// ---------- map, hook, outro
const scenes=[];
function mk(fn,st,en){const root=G(sv),cam=G(root);CUR={g:cam,A:[],root,cam,st,en};scenes.push(CUR);fn();return CUR}
const BX=90,BY=170,BS=1.4,Zf=4.4;const FOC=mp(10.85,78.6,BX,BY,BS);
const hookDots=[],hookLab=[];let hookZ=null;
function hookScene(){sky(['#05040c','#1a1240','#3a1a5a']);stars(80,21);
 hookZ=G();const hp=indiaOutline(hookZ,BX,BY,BS,3,.9);
 LL.forEach((p,i)=>{const[x,y]=mp(p[0],p[1],BX,BY,BS);const g=G(hookZ,{transform:`translate(${x} ${y})`});E('circle',{r:46,fill:glow(EL[i]),style:'mix-blend-mode:screen'},g);E('circle',{r:9,fill:EL[i]},g);E('circle',{r:4,fill:'#fff'},g);hookDots.push({g,i,x,y});
  const t=E('text',{x:x+16/Zf,y:y+4/Zf,'font-size':34/Zf,'font-weight':700,fill:EL[i],'font-family':'TE'},hookZ);t.textContent=JL[i][6];if(i==2||i==0){t.setAttribute('text-anchor','end');t.setAttribute('x',x-16/Zf)}hookLab.push(t)});
 const rn=[];for(let i=0;i<6;i++)rn.push(E('circle',{r:3,fill:EL[i]}));
 A().push(l=>{const z=lerp(1,Zf,eio(cl((l-.9)/1.7)));hookZ.setAttribute('transform',`translate(540 800) scale(${z}) translate(${-FOC[0]} ${-FOC[1]})`);
  hookDots.forEach(d=>{const t0=2.4+d.i*.35,u=eb(cl((l-t0)/.35));d.g.setAttribute('opacity',cl((l-t0)/.2));d.g.setAttribute('transform',`translate(${d.x} ${d.y}) scale(${lerp(.2,1,u)*(1+.08*Math.sin(l*6+d.i))/z*2.2})`);hookLab[d.i].setAttribute('opacity',cl((l-t0-.2)/.3))});})}
const ring=[];
function outroScene(){sky(['#05040c','#1a1240','#3a1a5a']);stars(80,22);const hl=E('circle',{cx:540,cy:760,r:330,fill:glow('#ffd27a'),opacity:.5,style:'mix-blend-mode:screen'});
 vel(540,1180,1.3,{glow:'#ffd27a'});
 for(let i=0;i<6;i++){const g=G();E('circle',{r:52,fill:glow(EL[i]),style:'mix-blend-mode:screen'},g);E('circle',{r:16,fill:EL[i]},g);ring.push(g)}
 A().push(l=>{hl.setAttribute('opacity',.4+.12*Math.sin(l*2));ring.forEach((g,i)=>{const u=eb(cl((l-.3-i*.15)/.4))*(1-cl((l-(T.total-T.outro)+2.2)/1.2)),a=-Math.PI/2+i/6*6.2832+l*.25;g.setAttribute('transform',`translate(${540+Math.cos(a)*400} ${780+Math.sin(a)*250}) scale(${u*(1+.08*Math.sin(l*7+i))})`)})});diyas(12,23)}
mk(hookScene,0,T.hook);
for(let i=0;i<6;i++){const st=S[i],en=i<5?S[i+1]:T.outro;mk(SC[i],st,en)}
mk(outroScene,T.outro,T.total);
const ui=G(sv),UIM=[775,150,226,257],MZ=5,MF=mp(10.85,78.6,UIM[0],UIM[1],UIM[2]/612);
const cpid='mmclip';const cp=E('clipPath',{id:cpid},defs);E('rect',{x:UIM[0]-24,y:UIM[1]-26,width:UIM[2]+48,height:UIM[3]+52,rx:26},cp);
const mm=G(ui);E('rect',{x:UIM[0]-24,y:UIM[1]-26,width:UIM[2]+48,height:UIM[3]+52,rx:26,fill:'#05040c',opacity:.6},mm);
const mc=G(mm,{'clip-path':`url(#${cpid})`});const mz=G(mc,{transform:`translate(${UIM[0]+UIM[2]/2} ${UIM[1]+UIM[3]/2}) scale(${MZ}) translate(${-MF[0]} ${-MF[1]})`});
indiaOutline(mz,UIM[0],UIM[1],UIM[2]/612,1.6,.85);
const dots=LL.map((p,i)=>{const[x,y]=mp(p[0],p[1],UIM[0],UIM[1],UIM[2]/612);const c=E('circle',{cx:x,cy:y,r:6/MZ,fill:'#ffffff',opacity:.3},mz);const gl2=E('circle',{cx:x,cy:y,r:20/MZ,fill:glow(EL[i]),opacity:0,style:'mix-blend-mode:screen'},mz);return{c,gl2,x,y,i}});
const ping=E('circle',{r:10/MZ,fill:'none',stroke:'#ffd98a','stroke-width':3/MZ,opacity:0},mz);
const idxAt=t=>{let k=-1;for(let i=0;i<6;i++)if(t>=S[i])k=i;return k};
function render(t,cover){
 const inHook=cover||t<T.hook,inOutro=!cover&&t>=T.outro,k=cover?-1:idxAt(t);
 scenes.forEach((sc,ix)=>{let vis=false,l=0,op=1;
  if(cover){vis=ix===0;l=4.8}else{const st=sc.st-(ix?.4:0);if(t>=st&&t<sc.en+.02){vis=true;l=t-st;op=ix?cl((t-st)/.4):1}}
  sc.root.style.display=vis?'':'none';if(!vis)return;sc.root.setAttribute('opacity',op);
  const dur=sc.en-sc.st+.4;const z=1+.09*cl(l/dur);sc.cam.setAttribute('transform',ix===0?'':`translate(0 100) translate(540 640) scale(${z}) translate(-540 -640)`);sc.A.forEach(f=>f(l))});
 const showMap=!inHook&&!inOutro;mm.setAttribute('opacity',showMap?1:0);
 dots.forEach((d,i)=>{const lit=k>=i;d.c.setAttribute('fill',lit?EL[i]:'#fff');d.c.setAttribute('opacity',lit?1:.3);d.c.setAttribute('r',(k===i?9:6)/MZ);d.gl2.setAttribute('opacity',lit?.9:0)});
 if(k>=0&&showMap){ping.setAttribute('cx',dots[k].x);ping.setAttribute('cy',dots[k].y);const u=((t-S[k])*1.2)%1;ping.setAttribute('r',(10+u*26)/MZ);ping.setAttribute('opacity',(1-u)*.9)}else ping.setAttribute('opacity',0);
 const hk=$('hk'),hk2=$('hk2'),num=$('num'),nm=$('nm'),te=$('te'),pl=$('pl'),fam=$('fam'),el=$('el'),el2=$('el2');
 [hk,hk2,num,nm,te,pl,fam,el,el2].forEach(e=>{e.style.opacity=0;e.innerHTML=''});$('title').style.opacity=inHook&&!cover?0:.9;hk.style.top='1360px';
 if(inHook){const l=cover?9:t;hk.innerHTML='6 HOMES OF<br>LORD MURUGAN';hk.style.fontSize='84px';hk.style.opacity=eo(cl((l-.2)/.5));hk.style.transform=`scale(${lerp(.85,1,eb(cl((l-.2)/.5)))})`;hk2.innerHTML='Arupadai Veedu<br><span style="color:#ffd98a">ఆరు పడైవీడులు</span>';hk2.style.top='1600px';hk2.style.opacity=eo(cl((l-1.4)/.5))}
 else if(inOutro){const l=t-T.outro,fade=1-cl((l-(T.total-T.outro)+2)/1);hk.style.fontSize='92px';hk.innerHTML=`Visited any?<br><span style="color:#ffd98a">__ / 6</span>`;hk.style.opacity=eo(cl((l-.3)/.4))*fade;hk.style.transform=`scale(${lerp(.85,1,eb(cl((l-.3)/.5)))})`;hk2.style.top='1600px';hk2.innerHTML='Comment it · Save it for your next yatra<br>ఓం శరవణభవ';hk2.style.opacity=eo(cl((l-2)/.5))*fade}
 else if(k>=0){const p=JL[k],l=t-S[k];
  num.innerHTML=`${String(k+1).padStart(2,'0')} <span style="font-size:24px;opacity:.7">/ 6</span>`;num.style.opacity=cl(l/.2);
  el.innerHTML=p[4].toUpperCase();el.style.color=EL[k];el.style.opacity=eo(cl((l-.1)/.3));el.style.transform=`translateX(${(1-eo(cl((l-.1)/.4)))*-60}px)`;
  el2.innerHTML=p[5];el2.style.color=EL[k];el2.style.opacity=eo(cl((l-.3)/.3));
  nm.textContent=p[0];nm.style.fontSize=p[0].length>13?'80px':'104px';nm.style.opacity=cl(l/.2);nm.style.transform=`translateY(${(1-eb(cl(l/.5)))*50}px) scale(${lerp(.85,1,eb(cl(l/.5)))})`;
  te.textContent=p[1];te.style.opacity=eo(cl((l-.35)/.3));pl.textContent=p[2];pl.style.opacity=eo(cl((l-.5)/.3));
  fam.textContent=p[3];fam.style.opacity=eo(cl((l-.9)/.4));fam.style.color=/traditional/.test(p[3])?'#ffd98a':'#f3e3d0'}}
window.render=render;window.DUR=T.total;window.ready=true;render(0);
</script></body></html>
