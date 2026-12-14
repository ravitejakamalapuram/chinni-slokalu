// ---------- map, hook, outro
const scenes=[];
function mk(fn,st,en){const root=G(sv),cam=G(root);CUR={g:cam,A:[],root,cam,st,en};scenes.push(CUR);fn();return CUR}
const BLUE='#6ec8ff',GOLD='#ffd23f';
const hookDots=[];
function hookScene(){sky(['#07061a','#1a1240','#3a1a5a']);stars(80,21);chakra(540,860,420,'#ffd98a',.16);const hp=indiaOutline(null,90,200,1.4,3,.9);A().push(l=>hp.setAttribute('opacity',.9*eo(cl((l-.1)/1.0))));
 PL.forEach((p,i)=>{const[x,y]=mp(p[5],p[6],90,200,1.4);const g=G(null);E('circle',{r:30,fill:glow('#8fd8ff'),style:'mix-blend-mode:screen'},g);E('circle',{r:6,fill:'#fff'},g);hookDots.push({g,x,y,i})});
 A().push(l=>hookDots.forEach(d=>{const t0=.6+d.i*.18,u=eb(cl((l-t0)/.35));d.g.setAttribute('opacity',cl((l-t0)/.2));d.g.setAttribute('transform',`translate(${d.x} ${d.y}) scale(${lerp(.2,1,u)*(1+.1*Math.sin(l*6+d.i))})`)}));
 const ring=E('circle',{cx:mp(15.8,80.2,90,200,1.4)[0],cy:mp(15.8,80.2,90,200,1.4)[1],r:150,fill:'none',stroke:'#ffd98a','stroke-width':3,'stroke-dasharray':'8 8'});A().push(l=>ring.setAttribute('opacity',cl((l-2)/.5)*.8))}
function outroScene(){sky(['#07061a','#1a1240','#3a1a5a']);stars(80,22);chakra(540,760,380,'#ffd98a',.3);E('circle',{cx:540,cy:760,r:400,fill:glow('#ffb347'),opacity:.35,style:'mix-blend-mode:screen'});
 const hp=indiaOutline(null,250,420,.8,2.4,.6);for(const i of[8,9]){const[x,y]=mp(PL[i][5],PL[i][6],250,420,.8);const g=G(null,{transform:`translate(${x} ${y})`});E('circle',{r:46,fill:glow('#ffd23f'),style:'mix-blend-mode:screen'},g);E('circle',{r:7,fill:'#fff3c4'},g)}
 namam(540,1010,1.2,.95);diyas(14,23)}
mk(hookScene,0,T.hook);
for(let i=0;i<N;i++){const st=S[i],en=i<N-1?S[i+1]:T.outro;mk(SC[i],st,en)}
mk(outroScene,T.outro,T.total);
// ---------- map inset (AP and Telangana zoom) + India mini-map
const ui=G(sv),INS=[36,118,440,330,2.6];
const insX0=(INS[0]+INS[2]/2)-(80.8-68.17)*20.934*INS[4],insY0=(INS[1]+INS[3]/2)-(838.115-1202.579*Math.log(Math.tan(Math.PI/4+16*Math.PI/360)))*INS[4];
const inset=G(ui);const cid='insclip';const cp=E('clipPath',{id:cid},defs);E('rect',{x:INS[0],y:INS[1],width:INS[2],height:INS[3],rx:24},cp);
E('rect',{x:INS[0],y:INS[1],width:INS[2],height:INS[3],rx:24,fill:'#08040e',opacity:.72},inset);const ic=G(inset,{'clip-path':`url(#${cid})`});indiaOutline(ic,insX0,insY0,INS[4],1.6,.95);{const fg=G(ic,{transform:`translate(${insX0} ${insY0}) scale(${INS[4]})`,fill:'rgba(255,208,120,.16)'});INP.forEach(d=>E('path',{d},fg))}
E('rect',{x:INS[0],y:INS[1],width:INS[2],height:INS[3],rx:24,fill:'none',stroke:'#ffd98a','stroke-width':2,opacity:.6},inset);
const lab=(t,la,lo)=>{const[x,y]=mp(la,lo,insX0,insY0,INS[4]);const e=E('text',{x,y,'font-size':20,fill:'#fff','text-anchor':'middle','font-family':'TE',opacity:.4},ic);e.textContent=t};
lab('ఆంధ్ర ప్రదేశ్',15.5,77.7);lab('తెలంగాణ',18.4,79.0);
const idots=PL.map((p,i)=>{const[x,y]=mp(p[5],p[6],insX0,insY0,INS[4]);const g=G(ic,{transform:`translate(${x} ${y})`});const gl2=E('circle',{r:22,fill:glow(p[7]?'#ffd23f':'#8fd8ff'),opacity:0,style:'mix-blend-mode:screen'},g);const c=E('circle',{r:6,fill:'#fff',opacity:.3},g);return{g,c,gl2,x,y,dd:p[7]}});
const iping=E('circle',{r:10,fill:'none',stroke:'#fff','stroke-width':3,opacity:0},ic);const iname=E('text',{'font-size':24,'font-weight':700,'text-anchor':'middle','font-family':'TE',fill:'#fff',stroke:'#08040e','stroke-width':5,'paint-order':'stroke',opacity:0},ic);
const UIM=[800,118,200,228];const mm=G(ui);E('rect',{x:UIM[0]-20,y:UIM[1]-0,width:UIM[2]+40,height:UIM[3]+30,rx:24,fill:'#08040e',opacity:.6},mm);indiaOutline(mm,UIM[0],UIM[1]+14,UIM[2]/612,1.4,.85);
const mdots=PL.map(p=>{const[x,y]=mp(p[5],p[6],UIM[0],UIM[1]+14,UIM[2]/612);return E('circle',{cx:x,cy:y,r:3,fill:'#fff',opacity:.4},mm)});
// inset box is 440 wide at x36..476; mini is at 780..1020: no overlap
const idxAt=t=>{let k=-1;for(let i=0;i<N;i++)if(t>=S[i])k=i;return k};
const $c=id=>document.getElementById(id);
function render(t,cover){
 const inHook=cover||t<T.hook,inOutro=!cover&&t>=T.outro,k=cover?-1:idxAt(t);
 scenes.forEach((sc,ix)=>{let vis=false,l=0,op=1;
  if(cover){vis=ix===0;l=T.hook-.1}else{const st=sc.st-(ix?.4:0);if(t>=st&&t<sc.en+.02){vis=true;l=t-st;op=ix?cl((t-st)/.4):1}}
  sc.root.style.display=vis?'':'none';if(!vis)return;sc.root.setAttribute('opacity',op);
  const dur=sc.en-sc.st+.4;const z=1+.08*cl(l/dur);sc.cam.setAttribute('transform',`translate(0 100) translate(540 640) scale(${z}) translate(-540 -640)`);sc.A.forEach(f=>f(l))});
 const showMap=!inHook&&!inOutro;ui.setAttribute('opacity',showMap?1:0);
 const ddFound=k<0?0:PL.slice(0,k+1).filter(p=>p[7]).length;
 idots.forEach((d,i)=>{const lit=k>=i,col=d.dd?GOLD:BLUE;d.c.setAttribute('fill',lit?col:'#fff');d.c.setAttribute('opacity',lit?1:.3);d.c.setAttribute('r',k===i?10:6);d.gl2.setAttribute('opacity',lit?.95:0)});
 mdots.forEach((d,i)=>{const lit=k>=i;d.setAttribute('fill',lit?(PL[i][7]?GOLD:BLUE):'#fff');d.setAttribute('opacity',lit?1:.4);d.setAttribute('r',k===i?5:3)});
 if(k>=0&&showMap){const d=idots[k],u=((t-S[k])*1.1)%1;iping.setAttribute('cx',d.x);iping.setAttribute('cy',d.y);iping.setAttribute('r',12+u*34);iping.setAttribute('opacity',(1-u)*.9);iping.setAttribute('stroke',d.dd?GOLD:BLUE);
  iname.textContent=PL[k][1];const nx=cl(d.x,INS[0]+80,INS[0]+INS[2]-80);iname.setAttribute('x',nx);iname.setAttribute('y',d.y>INS[1]+60?d.y-24:d.y+42);iname.setAttribute('opacity',cl((t-S[k])/.3))}else{iping.setAttribute('opacity',0);iname.setAttribute('opacity',0)}
 const hk=$('hk'),hk2=$('hk2'),chip=$c('chip'),nm=$('nm'),te=$('te'),dei=$c('dei'),loc=$c('loc'),fam=$('fam'),cnt=$c('cnt');
 [hk,hk2,chip,nm,te,dei,loc,fam,cnt].forEach(e=>{e.style.opacity=0;e.innerHTML=''});$('title').style.opacity=inHook&&!cover?0:.95;
 if(inHook){const l=cover?9:t;hk.style.top='1290px';hk.innerHTML='108 దివ్య దేశాలు';hk.style.opacity=eo(cl((l-.2)/.5));hk.style.transform=`scale(${lerp(.85,1,eb(cl((l-.2)/.5)))})`;
  hk2.style.top='1470px';hk2.innerHTML='ఆంధ్ర–తెలంగాణలో ఉన్నవి కేవలం <span style="color:#ffd23f;font-weight:700;font-size:62px">2</span>!<br>ఏవో చెప్పగలరా? 👇';hk2.style.opacity=eo(cl((l-1.8)/.5))}
 else if(inOutro){const l=t-T.outro;hk.style.top='1290px';hk.innerHTML='<span style="color:#ffd23f">అహోబిలం + తిరుమల</span>';hk.style.fontSize='74px';hk.style.opacity=eo(cl((l-.3)/.4));hk.style.transform=`scale(${lerp(.85,1,eb(cl((l-.3)/.5)))})`;
  hk2.style.top='1430px';hk2.innerHTML='మిగతావి గొప్ప క్షేత్రాలే — కానీ<br>108 దివ్య దేశాల జాబితాలో లేవు<br><span style="color:#fff">Save & share 🙏</span>';hk2.style.opacity=eo(cl((l-1.4)/.5))}
 else if(k>=0){const p=PL[k],l=t-S[k],dd=p[7];
  cnt.innerHTML=`దివ్య దేశాలు &nbsp;<span style="color:#ffd23f">${'★'.repeat(ddFound)}${'☆'.repeat(2-ddFound)}</span> &nbsp;${ddFound} / 2`;cnt.style.opacity=1;
  chip.innerHTML=dd?'<span style="color:#ffd23f;border-color:#ffd23f;background:rgba(255,210,63,.14)">✦ దివ్య దేశం · 108 లో ఒకటి ✦</span>':'<span style="color:#9fd8ff;border-color:#6ec8ff;background:rgba(110,200,255,.12)">ప్రముఖ విష్ణు క్షేత్రం · దివ్య దేశం కాదు</span>';chip.style.opacity=cl(l/.25);
  nm.textContent=p[0];nm.style.fontSize=p[0].length>14?'80px':p[0].length>11?'92px':'104px';nm.style.color=dd?'#ffe9a8':'#fff';nm.style.opacity=cl(l/.2);nm.style.transform=`translateY(${(1-eb(cl(l/.5)))*40}px) scale(${lerp(.88,1,eb(cl(l/.5)))})`;
  te.textContent=p[1];te.style.opacity=eo(cl((l-.3)/.3));dei.textContent=p[2];dei.style.opacity=eo(cl((l-.5)/.3));loc.textContent=p[3];loc.style.opacity=eo(cl((l-.7)/.3));fam.textContent=p[4];fam.style.opacity=eo(cl((l-.95)/.4))}}
window.render=render;window.DUR=T.total;window.ready=true;render(0);
</script></body></html>
