(()=>{const $=s=>document.querySelector(s);
const old=$('.hx-type'),g=new Image();g.src='theme/design.png';g.className='gr';g.alt='';old.after(g);
if(matchMedia('(max-width:900px)').matches)document.querySelectorAll('[class*=hx-t]:not(.hx-type)').forEach(e=>e.style.zIndex=-1);
const mv=document.createElement('div');mv.className='mv';mv.innerHTML='<i></i><i></i><i></i>';mv.setAttribute('aria-hidden','true');g.before(mv);
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
const b=[...mv.children],k=[[.24,.3],[-.18,-.22],[-.3,.14]];let tx=0,ty=0,x=0,y=0,raf=0;
const step=()=>{x+=(tx-x)*.06;y+=(ty-y)*.06;b.forEach((e,i)=>e.style.transform=`translate3d(${x*innerWidth*k[i][0]}px,${y*innerHeight*k[i][1]}px,0)`);
raf=Math.abs(tx-x)+Math.abs(ty-y)>.001?requestAnimationFrame(step):0};
addEventListener('pointermove',e=>{if(scrollY>innerHeight)return;tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;raf=raf||requestAnimationFrame(step)},{passive:true})}
const ol=$('#olCard'),mf=$('#mfCard'),gr=ol.parentNode;gr.prepend(mf);gr.insertBefore(ol,gr.children[3].nextSibling);if(gr.children[3]!==ol)gr.insertBefore(ol,gr.children[3]);
gr.style.marginTop="40px";const nw=$('.new');if(nw){nw.style.cssText='margin:0;color:#fff';ol.querySelector('.case-info').prepend(nw)}
const nc=$('.cats.pcat .nc');nc&&nc.classList.add('ac');
const hp=$('.hero.hx>.hx-p');if(hp){const fy=()=>{const r=hp.getBoundingClientRect(),q=hp.parentNode.getBoundingClientRect();if(!r.height)return;document.body.style.setProperty('--fy',Math.round(r.top+scrollY)+'px');document.body.style.setProperty('--fh',Math.round(r.top-q.top)+'px')};
fy();addEventListener('load',fy);addEventListener('resize',fy);document.fonts&&document.fonts.ready.then(fy);new ResizeObserver(fy).observe(hp.parentNode)}
const h=$('header'),f=()=>h.classList.toggle('on',scrollY>20);addEventListener('scroll',f,{passive:true});f();
})();;(()=>{
const HEROES=[{"n":"кіт","o":"#fff","eye":"#0e0b0c","pupil":1,"ew":2,"eh":2,"ey":[[3,5],[8,5]],"c":{"k":"#0e0b0c","p":"#ff3c9e","w":"#fff"},"b":[".k.........k..",".kk.......kk..",".kpk.....kpk..",".kkkkkkkkkkk..","kkkkkkkkkkkkk.","kkkkkkkkkkkkk.","kkkkkkkkkkkkk.","kkkkkkpkkkkkk.",".kkkkkkkkkkk.k","..kkkkkkkkk..k","..kkkkkkkkkkk.","..kkkkkkkkk..."],"l":[["..kk.....kk...","..kk.....kk..."],["...kk...kk....","...kk...kk...."]]},{"n":"крапелька","o":"#fff","eye":"#0e0b0c","pupil":1,"ew":2,"eh":2,"ey":[[3,5],[8,5]],"c":{"k":"#ff1f8a","p":"#ff9dcb","w":"#fff"},"b":["......k.......",".....kkk......","....kkkkk.....","..kkppkkkkk...",".kkppkkkkkkk..",".kpkkkkkkkkk..","kkkkkkkkkkkkk.","kkkkkkkkkkkkk.","kkkkkkkkkkkkk.","kkkkkkkkkkkkk.",".kkkkkkkkkkk..","..kkkkkkkkk..."],"l":[["...kk...kk....","...kk...kk...."],["....kk.kk.....","....kk.kk....."]]}];
const CASE=(location.pathname.match(/cases\/([\w-]+)/)||[])[1]||null,CAT=window.PETCAT||[],ROOT=CASE?'../../index.html':'';
const lg=()=>{const l=document.documentElement.lang||localStorage.getItem('kamiLang');return l==='en'||l==='it'?l:'uk'};
const L3=(uk,en,it)=>({en,it})[lg()]||uk;
const GN={social:{uk:'для соцмереж',en:'for social media',it:'per i social'},web:{uk:'картинки для сайту й маркетплейсу',en:'images for a website or marketplace',it:'immagini per sito e marketplace'},site:{uk:'зробити сам сайт',en:'build a website',it:'creare il sito'},print:{uk:'на друк',en:'for print',it:'per la stampa'},pres:{uk:'презентації та PDF',en:'presentations and PDF',it:'presentazioni e PDF'},brand:{uk:'логотип і бренд',en:'logo and brand',it:'logo e brand'},sub:{uk:'дизайн щомісяця',en:'monthly design',it:'design mensile'},work:{uk:'кейси',en:'case studies',it:'progetti'},extra:{uk:'додатково',en:'extras',it:'extra'}};
function grp(el){
 if(el.matches('.case')||el.closest('#works'))return'work';
 if((el.querySelector('h3,h4')?.dataset.t||'')[0]==='x'&&el.matches('a.nc'))return'site';
 const d=el.closest('details.acc');
 if(d){const id=d.id;return id.startsWith('pl-')?'print':id==='dg-0'?'social':id==='dg-1'?'pres':id==='dg-2'?'web':'extra'}
 if(el.closest('#brand'))return'brand';
 const k=el.querySelector('h3,h4')?.dataset.t||'';return k[0]==='x'?'site':'sub';
}
const T={uk:{hi:'клацни на мене, допоможу',works:'тут кейси',digital:'тисни +, щоб побачити ціни',poly:'тисни +, щоб побачити ціни',brand:'обери послугу',terms:'тут оплата й терміни',end:'напиши мені',me:'тепер я '},
en:{hi:'click me for help',works:'case studies',digital:'press + to see prices',poly:'press + to see prices',brand:'pick a service',terms:'payment and timing',end:'message me',me:'now I am a '},
it:{hi:'clicca e ti aiuto',works:'qui i progetti',digital:'premi + per vedere i prezzi',poly:'premi + per vedere i prezzi',brand:'scegli un servizio',terms:'pagamento e tempi',end:'scrivimi',me:'ora sono '}};
const t=()=>T[lg()];
const css=document.createElement('style');css.textContent=`
.pet{position:fixed;left:0;bottom:6px;z-index:60;pointer-events:none;will-change:transform}
.pet canvas{display:block;image-rendering:pixelated;pointer-events:auto;cursor:pointer}
.pet-x{position:absolute;top:-6px;right:-10px;width:20px;height:20px;border-radius:50%;border:0;background:#fff;color:#000;font:14px/20px sans-serif;padding:0;cursor:pointer;pointer-events:auto;opacity:0}
.pet:hover .pet-x,.pet-x:focus-visible{opacity:1}
.pet-say{position:fixed;left:0;bottom:0;z-index:60;max-width:230px;padding:8px 14px;border-radius:14px;background:#fff;color:#0e0b0c;font:14px/1.35 Manrope,sans-serif;pointer-events:none;opacity:0;transition:opacity .2s}
.pet-say.on{opacity:1}
.pet-fx{position:fixed;z-index:59;pointer-events:none;width:5px;height:5px;margin:-2px}`;
document.head.append(css);
const el=document.createElement('div');el.className='pet';
const cv=document.createElement('canvas'),x2=cv.getContext('2d');cv.width=18;cv.height=20;cv.setAttribute('aria-label','піксельний помічник');
const say=document.createElement('div');say.className='pet-say';
el.append(cv);document.body.append(el,say);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let chat=false,home=0,S=3,hero=0,base=0,tbase=0,x=0,y=0,tx=0,dir=1,jump=null,pend=null,mx=0,my=0,last=performance.now(),active=last,sayT=0,sec='',dead=false;
try{const i=HEROES.findIndex(h=>h.n===localStorage.getItem('kamiHero'));if(i>=0)hero=i}catch(e){}
const ph=()=>innerWidth<700,LF=()=>ph()?60:0;let tuck=0,tuckTo=0;
const size=()=>{S=ph()?2:3;cv.style.width=18*S+'px';cv.style.height=20*S+'px';x=Math.min(x,innerWidth-18*S);tx=Math.min(tx,innerWidth-18*S)};
x=tx=innerWidth;size();x=tx=innerWidth-18*S-(ph()?10:64);
let asking=false,asked=false;
let sayF=null,saidAt=0;const hush=()=>{clearTimeout(sayT);sayT=setTimeout(()=>say.classList.remove('on'),ph()?3600:4500)};
let pendS=null,pendT=0;
const speak=(m,must)=>{if(ph()||scrollY<50){pendS=[m,must];waitSay();return}say0(m)};
const waitSay=()=>{clearTimeout(pendT);pendT=setTimeout(()=>{if(!pendS||chat||dead)return;if(jump)return waitSay();const[m,must]=pendS;pendS=null;
 if(tuckTo||sayBlocked(m)){const s=saySpot(m);if(s){tuckTo=0;leapTo(s.px,s.up,s.on);setTimeout(()=>{if(!chat&&!dead&&!sayBlocked(m))say0(m)},still?60:850);return}if(!must){if(!m.short){const f=()=>(ph()?L3('торкнись мене','tap me','toccami'):L3('клацни на мене','click me','cliccami'));f.short=1;pendS=[f,0];pendT=setTimeout(()=>{waitSay()},50)}return}}say0(m)},1000)};
addEventListener('scroll',()=>{if(!ph())return;if(!asking)say.classList.remove('on');if(pendS)waitSay()},{passive:true});
const say0=m=>{if(asking)return;sayF=typeof m==='function'?m:()=>m;say.textContent=sayF();say.classList.add('on');saidAt=performance.now();hush()};
function draw(now){
 const h=HEROES[hero],run=Math.abs(tx-x)>2,sleep=now-active>14000&&!run&&!jump;
 const L=h.l[run||jump?Math.floor(now/110)%2:0],rows=h.b.concat(L),g={},oy=19-rows.length;
 rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!=='.')g[(i+1)+','+(j+oy)]=h.c[ch]}));
 x2.clearRect(0,0,18,20);
 if(h.o){x2.fillStyle=h.o;for(const k in g){const[a,b]=k.split(',').map(Number);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(!g[(a+dx)+','+(b+dy)])x2.fillRect(a+dx,b+dy,1,1)}}
 for(const k in g){const[a,b]=k.split(',').map(Number);x2.fillStyle=g[k];x2.fillRect(a,b,1,1)}
 const r=cv.getBoundingClientRect(),dx=(mx-(r.left+r.width/2))*dir,lx=dx>60?1:dx<-60?-1:0,ly=my-(r.top+r.height/2)>60?1:0;
 const blink=sleep||now%3600<130;
 h.ey.forEach(([ex,ey])=>{ex++;ey+=oy;
  if(h.pupil){x2.fillStyle='#fff';if(blink)x2.fillRect(ex,ey+1,2,1);else{x2.fillRect(ex,ey,2,2);x2.fillStyle=h.eye;x2.fillRect(ex+(lx>0?1:0),ey+ly,1,1)}return}
  x2.fillStyle=h.eye;if(blink){x2.fillRect(ex,ey+h.eh-1,h.ew,1);return}x2.fillRect(ex+(h.glint?0:lx),ey+(h.glint?0:ly),h.ew,h.eh);if(h.glint){x2.fillStyle='#fff';x2.fillRect(ex+(lx>0?1:0),ey+ly,1,1)}});
 if(sleep){x2.fillStyle='#fff';const q=Math.floor(now/600)%2;[[14,q],[15,q],[16,q],[15,q+1],[14,q+2],[15,q+2],[16,q+2]].forEach(([a,b])=>x2.fillRect(a,b,1,1))}
}
function burst(px,py){if(still)return;for(let i=0;i<12;i++){const s=document.createElement('i');s.className='pet-fx';s.style.cssText=`left:${px}px;top:${py}px;background:${i%2?'#fff':'#ff3c9e'}`;document.body.append(s);const a=i/12*6.283,d=28+i%3*12;
 s.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px)`,opacity:0}],{duration:550,easing:'steps(7)'}).onfinish=()=>s.remove()}}
let perch=null,nod=-1e4,lastLeap=-1e5,busyT=-1e5;
const PL='.case,a.nc .nb,.qp,.step,details.acc,figure,.card';
const floorY=()=>innerHeight-6-LF(),clampX=v=>Math.max(4,Math.min(innerWidth-18*S-4,v));
const upOf=p=>{const r=p.el.getBoundingClientRect();return floorY()-(p.edge==='top'?r.top+3:r.bottom-8)};
const gone=p=>{const r=p.el.getBoundingClientRect(),f=floorY()-upOf(p);return!r.height||f<72+20*S||f>floorY()+(LF()?30:6)};
function leapTo(px,up,on,apex,pt){
 const u0=base;x=clampX(x);px=clampX(px);if(Math.abs(px-x)>3)dir=px>x?1:-1;perch=null;tx=px;
 const h=apex!=null?Math.max(40,apex-(u0+up)/2):60+Math.abs(up-u0)*.15;
 jump={t:0,d:still?.001:.7,x0:x,x1:px,u0,u1:up,on,h,pt};
}
function goFloor(){if(base>4||perch||jump)leapTo(corner(),0,null);else tx=corner()}
function loop(now){
 if(dead)return;const dt=Math.min(.05,(now-last)/1000);last=now;
 if(jump){const j=jump;j.t+=dt/j.d;const p=Math.min(1,j.t),u1=j.on?upOf(j.on):j.u1;x=j.x0+(j.x1-j.x0)*p;base=j.u0+(u1-j.u0)*p+j.h*4*p*(1-p);
  if(j.pt&&p>=.5){burst(j.pt[0],j.pt[1]);j.pt=null}if(p===1){jump=null;perch=j.on;base=u1;tx=x}}
 else if(perch){if(gone(perch))leapTo(x,0,null);else{base=upOf(perch);x=tx=clampX(perch.el.getBoundingClientRect().left+perch.dx)}}
 else{base=0;const d=tx-x;if(Math.abs(d)>2){dir=d>0?1:-1;x+=dir*Math.min(Math.abs(d),(still?1e5:520)*dt)}}
 const walk=!jump&&!perch&&Math.abs(tx-x)>2,nd=now-nod,bob=walk?(Math.floor(now/110)%2)*S:nd<360&&!jump&&!still?Math.round(Math.sin(nd/360*Math.PI)*2)*S:0;
 if(jump||perch||chat||base>1||!ph())tuckTo=0;tuck+=(tuckTo-tuck)*Math.min(1,dt*10);if(Math.abs(tuckTo-tuck)<.01)tuck=tuckTo;
 const W=18*S,px=x+(innerWidth-13-x)*tuck,cx=Math.min(px,innerWidth-W),off=px-cx;if(tuck>.5)dir=-1;
 el.style.overflow=off>0?'hidden':'';el.style.transform=`translate3d(${Math.round(cx)}px,${Math.round(-LF()-base-bob)}px,0)`;cv.style.transform=`translateX(${Math.round(off)}px) scaleX(${dir})`;
 const w=say.offsetWidth;say.style.transform=`translate3d(${Math.max(8,Math.min(innerWidth-w-8,x+9*S-w/2))}px,${-Math.round(Math.min(LF()+base+20*S+12,innerHeight-say.offsetHeight-12))}px,0)`;
 cv.style.pointerEvents=jump||walk?'none':'auto';
 if(!jump&&!chat&&home&&now-home>(ph()?1300:3500)){home=0;avoid()}
 draw(now);requestAnimationFrame(loop);
}
addEventListener('pointerdown',e=>{if(dead||el.contains(e.target)||tg.contains(e.target)||say.contains(e.target))return;if(chat){if(!box.contains(e.target)&&innerWidth<700)openChat(false);return}if(box.contains(e.target))return;active=performance.now();if(ph()){mx=e.clientX;my=e.clientY;return}
 if(still){burst(e.clientX,e.clientY);return}
 // натиснули щось корисне: не стрибаємо, лише поглянути й кивнути; вільне місце — стрибок зрідка
 mx=e.clientX;my=e.clientY;const T0=e.target,cs=T0.closest&&getComputedStyle(T0).cursor;
 busyT=performance.now();
 if((T0.closest&&T0.closest('a,button,summary,input,select,textarea,label,[role=button]'))||/pointer|grab|resize/.test(cs)||jump){if(!perch||!jump)nod=busyT;return}
 lastLeap=busyT;
 home=performance.now();const pt=[e.clientX,e.clientY],pl=e.target.closest&&e.target.closest(PL),spot=pl&&spotOn(pl,e.clientX-9*S);
 if(spot)leapTo(spot.px,spot.up,spot.on,null,pt);
 else leapTo(e.clientX-9*S,0,null,Math.max(0,floorY()-e.clientY-7*S),pt)},{capture:true,passive:true});
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;active=performance.now()},{passive:true});
addEventListener('scroll',()=>{active=performance.now();
 let id='';for(const k of['works','digital','poly','brand','terms']){const s=document.getElementById(k);if(s&&s.getBoundingClientRect().top<innerHeight*.5)id=k}
 if(scrollY+innerHeight>document.documentElement.scrollHeight-300)id='end';
 if(id!==sec&&!CASE){sec=id;if(id&&!chat&&!seen[id]){seen[id]=1;speak(()=>t()[id])}}},{passive:true});
el.addEventListener('click',()=>{active=performance.now();openChat(!chat)});
const seen={},corner=()=>innerWidth-18*S-(ph()?10:64),en=()=>localStorage.getItem('kamiLang')==='en';
css.textContent+=`
.pet-box{position:fixed;right:16px;bottom:88px;z-index:61;width:min(340px,calc(100vw - 32px));max-height:min(520px,calc(100vh - 180px));box-sizing:border-box;padding:16px;border-radius:24px;background:#0e0b0c;border:1px solid rgba(255,255,255,.18);color:#fff;font:14px/1.35 Manrope,sans-serif;box-shadow:0 16px 48px rgba(0,0,0,.55);display:none;flex-direction:column;gap:10px}
.pet-box.on{display:flex}
.pet-box .top,.pet-box .ft{display:flex;justify-content:space-between;align-items:center;gap:8px}
.pet-box strong{font-weight:600;font-size:16px}
.pet-box .cl{width:32px;height:32px;border-radius:50%;border:0;background:#221c1f;color:#fff;font:18px/1 sans-serif;cursor:pointer}
.pet-box input{width:100%;box-sizing:border-box;padding:12px 16px;border-radius:99px;border:0;background:#fff;color:#0e0b0c;font:16px Manrope,sans-serif}
.pet-res{overflow-y:auto;overflow-x:hidden;min-height:0;flex:1}
.pet-res h5{margin:10px 0 2px;font:400 12px Manrope,sans-serif;color:#9d9499}
.pet-res button,.pet-res a{display:flex;justify-content:space-between;gap:10px;width:100%;box-sizing:border-box;text-align:left;margin-top:4px;padding:11px 14px;border:0;border-radius:14px;background:#1b1618;color:#fff;font:14px/1.3 Manrope,sans-serif;text-decoration:none;cursor:pointer}
.pet-res button:hover,.pet-res a:hover{background:#fff;color:#0e0b0c}
.pet-res b{font-weight:600;white-space:nowrap;flex:none}
.pet-res span{min-width:0;overflow-wrap:anywhere}
.pet-box .ft a,.pet-box .sw{white-space:nowrap;flex:none}
.pet-box .ft a{padding:9px 16px;border-radius:99px;background:#fff;color:#0e0b0c;text-decoration:none;font-size:13px}
.pet-box .sw{border:0;background:none;padding:0;color:#9d9499;font:12px Manrope,sans-serif;text-decoration:underline;cursor:pointer}
.pet-tg{position:fixed;right:14px;bottom:14px;z-index:62;height:38px;min-width:38px;padding:0;border-radius:99px;border:1px solid rgba(255,255,255,.3);background:#0e0b0c;color:#fff;font:18px/1 Manrope,sans-serif;cursor:pointer}
.pet-tg.off{padding:0 16px;font-size:13px}
.pet-res small{display:block;margin-top:2px;font-size:12px;color:#9d9499;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pet-res button:hover small{color:#5d5559}
.pet-res p{margin:4px 0;font-weight:600}
.pet-res span{flex:1}
.pet-res b{align-self:center}
.pet-box input,.pet-box{font-family:Manrope,sans-serif}
.pet-hit{outline:3px solid #ff3c9e!important;outline-offset:4px;border-radius:14px}`;
const box=document.createElement('div');box.className='pet-box';box.setAttribute('role','dialog');box.setAttribute('aria-label','пошук по сайту');document.body.append(box);
const norm=v=>(v||'').toLowerCase().replace(/[’'ʼ]/g,'').replace(/\s+/g,' ').trim();
const SYN={'лого':'логотип','інста':'instagram інстаграм','інстаграм':'instagram','візитк':'візитки','упаков':'пакування','коробк':'пакування коробк','етикет':'етикет','лендинг':'сайт лендінг','лендінг':'сайт','презент':'презентац','меню':'меню','банер':'банер','мерч':'мерч','назв':'неймінг','фірмов':'айдентика','logo':'логотип','price':'прайс'};
function index(){
 if(CASE)return CAT.map(c=>{const l=lg(),v=c[l]||c.uk;return{el:null,id:c.id,g:c.g,title:v[0],t:norm(v[0]+' '+c.uk[0]),b:norm(v[1]+' '+c.uk[1]),d:v[1]}});
 const out=[],add=(el,key,title,body,desc)=>{title&&out.push({el,id:key,g:grp(el),title:title.trim(),t:norm(title),b:norm(body),d:(desc||'').trim()})};
 document.querySelectorAll('.case').forEach(c=>{const h=c.querySelector('h3');add(c,h?.dataset.t,h?.textContent,'кейс '+c.textContent,'')});
 document.querySelectorAll('a.nc').forEach(c=>{const h=c.querySelector('h3,h4');add(c,h?.dataset.t,h?.textContent,c.textContent,c.querySelector('p')?.textContent)});
 document.querySelectorAll('.accb .r').forEach(r=>{const d=r.closest('details'),n=r.querySelector('.nm'),h=n?.firstElementChild;add(r,h?.dataset.t,h?.textContent||n?.childNodes[0]?.textContent,(d?.querySelector('summary h3')?.textContent||'')+' '+r.textContent,n?.querySelector('p')?.textContent)});
 document.querySelectorAll('details.acc').forEach(d=>{const h=d.querySelector('summary h3');d.id&&!d.id.startsWith('terms')&&add(d,h?.dataset.t,h?.textContent,d.textContent,'')});
 return out.filter(o=>o.el.closest('details')||o.el.getClientRects().length);
}
window.petIndex=index;
const INTENT=[
 [/напис|звяз|контакт|замов|телеграм|telegram|contact|order/,{uk:'написати в telegram',en:'message on Telegram'},'https://t.me/designkami'],
 [/резюме|\bcv\b|resume/,{uk:'відкрити резюме',en:'open CV'},()=>document.querySelector('[data-cv]')?.href],
 [/кейс|робот|портфол|work|case/,{uk:'усі кейси',en:'all case studies'},'#works'],
 [/прайс|цін|скільки|вартіст|price|cost/,{uk:'увесь прайс',en:'full price list'},'#price'],
 [/умов|оплат|передоплат|термін|правк|строк|terms|pay/,{uk:'умови роботи',en:'terms'},'#terms']];
function search(q){
 q=norm(q);const words=q.split(' ').filter(w=>w.length>1&&!/^(скільки|коштує|ціна|мені|треба|потрібен|потрібна|потрібно|хочу|для|як|де|на|зробити)$/.test(w));
 const st=words.map(w=>{const s=w.length>4?w.slice(0,Math.max(4,w.length-2)):w,k=Object.keys(SYN).find(k=>w.startsWith(k));return[s].concat(k?SYN[k].split(' '):[])});
 const seenT=new Set(),hits=index().map(o=>({o,s:st.reduce((n,v)=>n+(v.some(w=>o.t.includes(w))?5:v.some(w=>o.b.includes(w))?1:0),0)+(st.some(v=>v.some(w=>o.t===w))?6:st.some(v=>v.some(w=>o.t.startsWith(w)))?3:0)+(o.el.matches('a.nc,.case')&&st.some(v=>v.some(w=>o.t.includes(w)))?3:0)})).filter(h=>h.s>0).sort((a,b)=>b.s-a.s);
 const top=hits.length&&hits[0].s>=5?hits.filter(h=>h.s>=5):hits;
 return{list:top.map(h=>h.o).filter(o=>!seenT.has(o.g+o.title)&&seenT.add(o.g+o.title)).slice(0,6),intents:INTENT.filter(i=>i[0].test(q))};
}
function go(el){
 if(innerWidth<700)openChat(false);for(let d=el.closest('details');d;d=d.parentElement.closest('details'))d.open=true;
 el.scrollIntoView({behavior:still?'auto':'smooth',block:'center'});
 setTimeout(()=>{document.querySelectorAll('.pet-hit').forEach(e=>e.classList.remove('pet-hit'));const r=el.getBoundingClientRect();el.classList.add('pet-hit');setTimeout(()=>el.classList.remove('pet-hit'),3000);
  if(!chat){home=performance.now();const sp=spotOn(el.querySelector('.nb')||el,r.left);if(sp)leapTo(sp.px,sp.up,sp.on,null,[sp.px+9*S,floorY()-sp.up]);else leapTo(r.left-9*S,0,null,floorY()-r.top,[Math.max(12,r.left),r.top]);speak(()=>L3('ось. ще варіанти: клацни на мене','here. tap me for more','eccolo. clicca per altro'))}},still?50:800);
}
const POP=['406','447','x22','161','31','s1','s5'];
function row(o){const btn=document.createElement('button');btn.type='button';const n=document.createElement('span');n.textContent=o.title;btn.append(n);
 if(o.d){const s=document.createElement('small');s.textContent=o.d;n.append(s)}
 const a=document.createElement('b');a.textContent='→';btn.append(a);btn.onclick=()=>o.el?go(o.el):location.href=ROOT+'#go-'+o.id;return btn}
function grouped(res,list,ask){const m=new Map();list.forEach(o=>(m.get(o.g)||m.set(o.g,[]).get(o.g)).push(o));
 if(ask&&m.has('print')&&(m.has('web')||m.has('social'))){const p=document.createElement('p');p.textContent=({uk:'Є різні варіанти. Де це буде?',en:'There are different options. Where will it be used?',it:'Ci sono opzioni diverse. Dove verrà usato?'})[lg()];res.append(p)}
 m.forEach((a,g)=>{res.append(head(GN[g][lg()]));a.forEach(o=>res.append(row(o)))})}
function link(label,u){const a=document.createElement('a');a.textContent=label;a.href=u[0]==='#'?ROOT+u:u;
 if(u[0]==='#'&&CASE){}else if(u[0]==='#')a.onclick=e=>{e.preventDefault();if(innerWidth<700)openChat(false);document.querySelector(u).scrollIntoView({behavior:still?'auto':'smooth'})};else{a.target='_blank';a.rel='noopener'}return a}
function head(txt){const h=document.createElement('h5');h.textContent=txt;return h}
const ORDER=['cities-of-future','dose','kr-group','maison-fuzzle','mountea','olve','portmone','ringel','visar'];
const WANT={'olve':['406','374','377','447'],'maison-fuzzle':['406','359','377','423'],'ringel':['447','406','35','161'],'visar':['406','356','161','284'],'dose':['406','362','231','266'],'mountea':['406','374','377','362'],'cities-of-future':['447','406','289','251'],'kr-group':['406','43','51','31'],'portmone':['103','251','35','31']};
function caseHome(res,find){
 const L=lg(),w={uk:['хочу так само','у цьому кейсі','далі','наступний кейс','усі кейси','весь прайс'],en:['I want something like this','in this case study','next','next case study','all case studies','full price list'],it:['voglio qualcosa di simile','in questo progetto','avanti','prossimo progetto','tutti i progetti','listino completo']}[L];
 res.append(head(w[0]));(WANT[CASE]||[]).map(find).filter(Boolean).forEach(o=>{const b=row(o);b.querySelector('small').textContent=GN[o.g][L];res.append(b)});
 const hs=[...document.querySelectorAll('section h2')].filter(h=>h.textContent.trim()&&h.getClientRects().length);
 if(hs.length){res.append(head(w[1]));hs.forEach(h=>{const b=document.createElement('button');b.type='button';const n=document.createElement('span');n.textContent=h.textContent.replace(/\s+/g,' ').trim();b.append(n);b.onclick=()=>{if(innerWidth<700)openChat(false);h.scrollIntoView({behavior:still?'auto':'smooth',block:'start'})};res.append(b)})}
 const nx=ORDER[(ORDER.indexOf(CASE)+1)%ORDER.length];
 res.append(head(w[2]),link(w[3]+' →','../'+nx+'/index.html'),link(w[4],'#works'),link(w[5],'#digital'));
}
function show(q){
 const res=box.querySelector('.pet-res'),L=lg();res.textContent='';res.scrollTop=0;
 if(!q.trim()){const all=index(),find=id=>all.find(o=>o.id===id&&o.g!=='work');
  if(CASE){caseHome(res,find);return}
  res.append(head(L3('часто питають','popular','i più richiesti')));
  grouped(res,POP.map(find).filter(Boolean));
  res.append(head(L3('перейти','go to','vai a')),link(L3('усі кейси','all case studies','tutti i progetti'),'#works'),link(L3('умови й оплата','terms and payment','condizioni e pagamento'),'#terms'));return}
 const{list,intents}=search(q);
 intents.forEach(([,label,href])=>{const u=typeof href==='function'?href():href;u&&res.append(link(label[L]+' →',u))});
 grouped(res,list,true);
 if(!res.children.length)res.append(head(L3('нічого не знайшов','nothing found','nessun risultato')),link(L3('спитати Настю в telegram →','ask Anastasiia on Telegram →','chiedi ad Anastasiia su Telegram →'),'https://t.me/designkami'));
}
let lastQ='';
function openChat(v){
 chat=v;el.classList.toggle('open',v);if(v){endAsk();cv.style.opacity=1}box.classList.toggle('on',v);say.classList.remove('on');if(!v)return;
 goFloor();home=0;
 box.innerHTML=`<div class="top"><strong>${L3('Чим допомогти?','How can I help?','Come posso aiutarti?')}</strong><button type="button" class="cl" aria-label="${L3('закрити','close','chiudi')}">×</button></div><form><input type="text" autocomplete="off" enterkeyhint="search" placeholder="${L3('логотип, сайт, меню…','logo, website, menu…','logo, sito, menu…')}" aria-label="${L3('Пошук','Search','Cerca')}"></form><div class="pet-res" aria-live="polite"></div><div class="ft"><a href="https://t.me/designkami" target="_blank" rel="noopener">${(ph()?L3('написати Насті','message me','scrivimi'):L3('написати Насті','message Anastasiia','scrivi ad Anastasiia'))}</a><button type="button" class="sw hd">${L3('сховати','hide','nascondi')}</button><button type="button" class="sw pk">${(ph()?L3('герой','character','aspetto'):L3('інший герой','change character','cambia personaggio'))}</button></div>`;
 const inp=box.querySelector('input');inp.value=lastQ;show(lastQ);inp.oninput=()=>{lastQ=inp.value;show(lastQ)};
 box.querySelector('form').onsubmit=e=>{e.preventDefault();box.querySelector('.pet-res button,.pet-res a')?.click()};
 box.querySelector('.cl').onclick=()=>openChat(false);
 box.querySelector('.pk').onclick=picker;box.querySelector('.hd').onclick=()=>setHidden(true,true);
 if(matchMedia('(hover:hover)').matches)inp.focus({preventScroll:true});
}
addEventListener('keydown',e=>{if(e.key==='Escape'&&chat)openChat(false)});
const tg=document.createElement('button');tg.className='pet-tg';tg.type='button';document.body.append(tg);
function face(v){tg.textContent=v?(ph()?'?':''):'×';if(v&&!ph()){const c=document.createElement('canvas');c.width=18;c.height=20;sprite(c.getContext('2d'),HEROES[hero]);tg.append(c)}}
function setHidden(v,save){
 if(v&&chat)openChat(false);if(v)endAsk();dead=v;el.style.display=say.style.display=v?'none':'';say.classList.remove('on');
 tg.classList.toggle('off',v);face(v);
 tg.setAttribute('aria-label',v?L3('повернути помічника','show helper','mostra assistente'):L3('сховати помічника','hide helper','nascondi assistente'));tg.title=v?'':L3('сховати','hide','nascondi');
 if(save)try{localStorage.setItem('kamiPet',v?'0':'1')}catch(e){}
 if(!v){last=performance.now();active=last;requestAnimationFrame(loop)}
}
tg.onclick=()=>setHidden(!dead,true);
css.textContent+=`
.pet-say.ask{pointer-events:auto;width:256px;max-width:calc(100vw - 24px);padding:12px;border-radius:18px;box-sizing:border-box}
.pet-say .q{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;font-weight:600;font-size:13px}
.pet-say .q button{border:0;background:none;color:#77777f;font:18px/1 sans-serif;padding:0;cursor:pointer}
.pet-say .g{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.pet-say .g button{border:0;border-radius:99px;padding:8px 4px;background:#0e0b0c;color:#fff;font:11.5px/1.3 Manrope,sans-serif;white-space:nowrap;cursor:pointer}
.pet-say .g button:hover{background:#ff2d8f}`;
function endAsk(){asking=false;say.classList.remove('ask','on')}
function guide(){
 const c=document.querySelector('.cats.pcat');if(!c)return;const r=c.getBoundingClientRect(),vis=r.height&&r.top<innerHeight*.8&&r.bottom>120;
 if(vis&&!asking&&!asked&&!chat&&!dead){
  if(innerWidth<600){asked=true;speak(()=>L3('обери, що вам потрібно','pick what you need','scegli cosa ti serve'));return}
  clearTimeout(sayT);asking=true;goFloor();home=0;
  say.innerHTML=`<div class="q"><span>${L3('Що вам потрібно?','What do you need?','Di cosa hai bisogno?')}</span><button type="button" aria-label="${L3('закрити','close','chiudi')}">×</button></div><div class="g"></div>`;
  say.querySelector('.q button').onclick=()=>{asked=true;endAsk()};
  c.querySelectorAll('a.nc').forEach(a=>{const b=document.createElement('button');b.type='button';const k=a.querySelector('h3')?.dataset.t,i=[...c.querySelectorAll('a.nc')].indexOf(a);b.textContent=(({uk:['Для соцмереж','Зробити сайт','На друк','Логотип і бренд'],en:['Social media','Build a website','Print','Logo and brand'],it:['Social','Creare un sito','Stampa','Logo e brand']})[lg()])[i];
   b.onclick=()=>{asked=true;endAsk();a.click()};say.querySelector('.g').append(b)});
  say.classList.add('on','ask');
 }else if(asking&&!vis)endAsk();
}
addEventListener('scroll',guide,{passive:true});
// репліки в кейсах
const SAY=[
 [/^(about|task|why|name|idea|tasks)$/,['спершу коротко: що було треба','first, what the task was','prima, cosa serviva']],
 [/^(logo|identity)$/,['а це знак. з нього все починається','the mark. it all starts here','il marchio. tutto parte da qui']],
 [/^(build|draw|proc)$/,['гортай повільно, тут усе збирається','scroll slowly, watch it come together','scorri piano, si compone tutto']],
 [/^(system|elements|gfx|forms|book|guide)$/,['фірмові елементи, які тримають стиль','the elements that hold the style','gli elementi che tengono lo stile']],
 [/^colors$/,['кольори бренду, мій улюблений блок','brand colours, my favourite part','i colori del brand, la mia parte preferita']],
 [/^type$/,['шрифти теж мають характер','type has a character too','anche i font hanno carattere']],
 [/^(patterns|fold|tube|tabs)$/,['роздивись деталі зблизька','take a closer look at the details','guarda i dettagli da vicino']],
 [/^(pack|teas|pouches|cans|boxes|line|cup)$/,['пакування. хочеться взяти в руки','packaging you want to hold','packaging da prendere in mano']],
 [/^(spin|whole)$/,['це можна покрутити, спробуй','you can spin this, try it','questo si può ruotare, prova']],
 [/^(print|cards|card|small|polaroids|stickers|every)$/,['а так це виглядає в друці','and this is how it looks printed','ed ecco come viene stampato']],
 [/^(social|insta|instagram|serv|reels|hl|rubrics|case44|case64|stories|chan|links)$/,['тут візуал для соцмереж і реклами','visuals for social and ads','visual per social e pubblicità']],
 [/^(voice)$/,['бренд ще й розмовляє','the brand has a voice too','il brand ha anche una voce']],
 [/^(city|scm|truck|windows|studio|wall|kennel)$/,['а тут бренд уже в житті','the brand out in real life','il brand nella vita reale']],
 [/^(sets|gift|toys|dogs)$/,['ось це я б собі забрала','I would take this one home','questo me lo porterei a casa']],
 [/^(renders|real)$/,['майже як на полиці','almost like on the shelf','quasi come sullo scaffale']],
 [/^result$/,['а це результат. подобається?','and that is the result. like it?','ed ecco il risultato. ti piace?']]];
const MORE=[['гортай далі, там ще цікавіше','keep scrolling, it gets better','continua, il bello arriva'],['хочете так само? клацни на мене','want something like this? tap me','vuoi qualcosa di simile? clicca'],['тут теж було багато правок і любові','lots of love went into this bit','qui c’è tanto amore']];
const TIP={"cities-of-future/system":["натискай кнопки: знак і кольори змінюються","tap the buttons to switch the mark and colours","tocca i pulsanti: cambiano marchio e colori"],"cities-of-future/patterns":["обери елемент і посунь повзунок","pick an element and move the slider","scegli un elemento e sposta il cursore"],"dose/idea":["потягни повзунок вбік і порівняй","drag the slider sideways to compare","trascina il cursore di lato e confronta"],"dose/logo":["перемкни кольори логотипа кнопками","switch the logo colours with the buttons","cambia i colori del logo con i pulsanti"],"dose/windows":["натискай номери на вітрині","tap the numbers on the window","tocca i numeri sulla vetrina"],"dose/stickers":["покрути наліпку мишкою або пальцем","spin the sticker with your mouse or finger","gira l’adesivo con il mouse o il dito"],"dose/print":["картку можна перевернути, а ще постав штамп","flip the card, and try stamping it","gira la carta e prova a timbrarla"],"dose/renders":["перетягни фото вбік, там наступне","drag the photo aside to see the next one","trascina la foto di lato per la prossima"],"kr-group/system":["натискай, щоб побачити інші версії знака","tap to see other versions of the mark","tocca per vedere le altre versioni"],"kr-group/case44":["гортай карусель стрілочками або пальцем","swipe the carousel or use the arrows","scorri il carosello o usa le frecce"],"kr-group/anat":["це карусель, гортай і дивись як вона з’єднана","it is a carousel, see how the slides connect","è un carosello, guarda come si collega"],"kr-group/kit":["наведи на деталь, покажу з чого зібраний пост","hover a part to see how a post is built","passa sopra un pezzo per vedere com’è fatto"],"maison-fuzzle/dogs":["обери смак, пакет складеться","pick a flavour and the pouch folds","scegli un gusto e la busta si piega"],"maison-fuzzle/fold":["покрути мене і подивись з іншого боку","spin it and look from the other side","giralo e guarda l’altro lato"],"maison-fuzzle/polaroids":["фото можна тягати, спробуй","you can drag these photos, try it","puoi trascinare le foto, prova"],"maison-fuzzle/toys":["натисни «поставити миску» і дивись","press the bowl button and watch","premi il pulsante della ciotola e guarda"],"maison-fuzzle/kennel":["дах у будиночка піднімається","the roof of the kennel lifts","il tetto della cuccia si solleva"],"maison-fuzzle/paper":["гортай стрілочками й переверни картку","use the arrows and flip the card","sfoglia con le frecce e gira la carta"],"mountea/system":["перемикай версії знака кнопками","switch between versions of the mark","passa tra le versioni del marchio"],"mountea/teas":["обери чай, у кожного свій характер","pick a tea, each has its own mood","scegli un tè, ognuno ha il suo carattere"],"mountea/cup":["покрути стаканчик і подивись з іншого боку","spin the cup to see the other side","gira il bicchiere per vedere l’altro lato"],"mountea/small":["натисни, щоб перевернути картку","tap to flip the card","tocca per girare la carta"],"mountea/sets":["покрути банки й обери набір","spin the jars and pick a set","gira i barattoli e scegli un set"],"olve/logo":["натисни, щоб побачити побудову знака","tap to see how the mark is built","tocca per vedere la costruzione del marchio"],"olve/forms":["перемикай три форми флакона","switch between the three bottle shapes","cambia tra le tre forme del flacone"],"olve/spin":["потягни, щоб покрутити й побачити боки та звороти","drag to spin it and see the sides and back","trascina per girarlo e vedere lati e retro"],"portmone/scm":["натисни на флаєр, щоб побачити іншу сторону","tap the flyer to see the other side","tocca il volantino per vedere l’altro lato"],"ringel/logo":["перемикай версії логотипа","switch between the logo versions","passa tra le versioni del logo"],"ringel/colors":["натисни на колір, і HEX скопіюється","tap a colour to copy its HEX","tocca un colore per copiare l’HEX"],"ringel/rubrics":["обери рубрику й подивись приклад","pick a rubric to see an example","scegli una rubrica per un esempio"],"visar/identity":["натисни, щоб перевернути й побачити зворот","tap to flip it and see the back","tocca per girarla e vedere il retro"],"visar/pack":["потягни, щоб покрутити упаковку","drag to spin the packaging","trascina per girare la confezione"],"visar/studio":["натисни на буклет або обери сторону","tap the booklet or pick a side","tocca il pieghevole o scegli il lato"]};
const said=new Set();let more=0,saySec=0;
function caseTalk(){
 if(!CASE||dead||chat)return;let cur=null;
 for(const s of document.querySelectorAll('section[id]')){const r=s.getBoundingClientRect();if(r.height&&r.top<innerHeight*.55&&r.bottom>innerHeight*.45)cur=s}
 if(HT.classList.contains('pet-wait')||!cur||cur.id==='top'||said.has(cur.id))return;
 const wait=1800-(performance.now()-saidAt);if(wait>0){clearTimeout(saySec);saySec=setTimeout(caseTalk,wait+20);return}
 said.add(cur.id);const hit=SAY.find(x=>x[0].test(cur.id)),line=TIP[CASE+'/'+cur.id]||(hit?hit[1]:MORE[more++%MORE.length]);speak(()=>L3(...line),!!TIP[CASE+'/'+cur.id]);
}
addEventListener('scroll',caseTalk,{passive:true});
// не закривати текст
function textRects(){
 const out=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),r=document.createRange(),seenP=new Map();
 for(let n;(n=w.nextNode());){const p=n.parentElement;if(!p||!n.data.trim()||el.contains(p)||say.contains(p)||box.contains(p)||p===tg||/SCRIPT|STYLE/.test(p.tagName)||p.closest('.mark'))continue;
  let ok=seenP.get(p);if(ok===undefined){const b=p.getBoundingClientRect();ok=b.bottom>0&&b.top<innerHeight&&b.width>0&&(p.checkVisibility?p.checkVisibility({visibilityProperty:true,opacityProperty:true,contentVisibilityAuto:true}):getComputedStyle(p).visibility!=='hidden');seenP.set(p,ok)}
  if(!ok)continue;r.selectNodeContents(n);for(const q of r.getClientRects())q.width&&out.push(q)}
 document.querySelectorAll('a.pill,.chips a,.arr,.plus,input').forEach(e=>{if(e.checkVisibility&&!e.checkVisibility({visibilityProperty:true,contentVisibilityAuto:true}))return;const q=e.getBoundingClientRect();q.width&&q.bottom>0&&q.top<innerHeight&&out.push(q)});
 return out;
}
function sayBlocked(m,X=x,B0=base,rs){const was=say.textContent;say.textContent=typeof m==='function'?m():m;const w=say.offsetWidth,h=say.offsetHeight;say.textContent=was;
 const L=Math.max(8,Math.min(innerWidth-w-8,X+9*S-w/2)),B=innerHeight-(LF()+B0+20*S+12),T=B-h;return T<76||(rs||textRects()).some(r=>r.right>L&&r.left<L+w&&r.bottom>T&&r.top<B)}
function saySpot(m){const free=freeFn(),rs=textRects(),c=allSpots(free);for(let px=corner();px>=8;px-=32)if(free(px,0))c.push({px,up:0,on:null});
 return c.filter(p=>!sayBlocked(m,p.px,p.up,rs)).sort((a,b)=>Math.hypot(a.px-x,a.up-base)-Math.hypot(b.px-x,b.up-base))[0]}
function freeFn(){
 const rs=textRects(),W=18*S,H=20*S,m=5;
 return(px,up)=>{const feet=floorY()-up,L=px-m,R=px+W+m,T=feet-H-m,B=feet-3;return T>70&&feet<=(LF()?floorY()+1:innerHeight)&&!rs.some(q=>q.right>L&&q.left<R&&q.bottom>T&&q.top<B)};
}
function spots(pl,free){
 const out=[],r=pl.getBoundingClientRect();if(!r.height||r.bottom<80||r.top>innerHeight||(pl.checkVisibility&&!pl.checkVisibility({visibilityProperty:true,opacityProperty:true,contentVisibilityAuto:true})))return out;
 for(const edge of['top','bottom']){const on={el:pl,edge},up=upOf(on);
  for(let dx=8;dx<=r.width-18*S-8;dx+=24){const px=r.left+dx;if(px>=4&&px<=innerWidth-18*S-4&&free(px,up))out.push({px,up,on:{el:pl,edge,dx}})}}
 return out;
}
function spotOn(pl,prefX){const a=spots(pl,freeFn());a.sort((p,q)=>Math.abs(p.px-prefX)-Math.abs(q.px-prefX));return a[0]}
const allSpots=free=>[...document.querySelectorAll(PL)].flatMap(p=>spots(p,free));
function avoid(){ if(dead||chat||asking||jump)return;
 const free=freeFn();
 if((perch||base<1)&&free(x,base)){cv.style.opacity=1;tuckTo=0;return}
 let best=null;const take=(c,cost)=>{if(!best||cost<best.cost)best={...c,cost}};
 allSpots(free).forEach(c=>take(c,Math.hypot(c.px-x,c.up-base)));
 for(let px=corner();px>=8;px-=32)if(free(px,0))take({px,up:0,on:null},Math.abs(px-x)+base+160);
 if(best){tuckTo=0;leapTo(best.px,best.up,best.on);cv.style.opacity=1}else{goFloor();if(ph()){cv.style.opacity=1;tuckTo=1}else cv.style.opacity=.35}
}
// іноді сам перестрибує на іншу вільну плашку
const TIPS=[()=>L3('шукаєш щось? напиши мені','looking for something? ask me','cerchi qualcosa? chiedimi'),()=>L3('не знаєш, що обрати? торкнись мене','not sure what to pick? tap me','non sai cosa scegliere? toccami'),()=>L3('підкажу, скільки що коштує','I can show you the prices','ti mostro i prezzi'),()=>L3('є питання? напиши Насті','got a question? message Anastasiia','hai domande? scrivi ad Anastasiia')];
let tipN=0,stopped=0;addEventListener('scroll',()=>{stopped=0},{passive:true});
setInterval(()=>{if(!ph()||dead||chat||asking||document.hidden)return;if(++stopped===9)speak(TIPS[tipN++%TIPS.length])},1000);
if(!still)setInterval(()=>{if(ph())return;const idle=performance.now()-active;if(dead||chat||asking||jump||document.hidden||idle<6000||idle>30000||performance.now()-busyT<20000)return;
 const a=allSpots(freeFn()).filter(c=>Math.hypot(c.px-x,c.up-base)>120);const c=a[Math.floor(Math.random()*a.length)];c&&leapTo(c.px,c.up,c.on)},22000);
let avT=0;const later=()=>{clearTimeout(avT);avT=setTimeout(()=>{if(!home)avoid()},350)};
addEventListener('scroll',()=>{if(ph()&&!perch&&!jump&&!chat)tuckTo=1;later()},{passive:true});addEventListener('resize',later);document.addEventListener('click',()=>{clearTimeout(avT);avT=setTimeout(()=>{if(!home)avoid()},1100)});setTimeout(avoid,1500);
// вибір героя
css.textContent+=`
.pet-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:6px}
.pet-res .pet-grid button{margin:0;padding:6px;justify-content:center;background:#1b1618}
.pet-res .pet-grid button.sel{outline:2px solid #ff2d8f}
.pet-grid canvas{width:36px;height:40px;image-rendering:pixelated}`;
function sprite(c2,h,oy){
 const g={},rows=h.b.concat(h.l[0]);oy=19-rows.length;
 rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!=='.')g[(i+1)+','+(j+oy)]=h.c[ch]}));
 if(h.o){c2.fillStyle=h.o;for(const k in g){const[a,b]=k.split(',').map(Number);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(!g[(a+dx)+','+(b+dy)])c2.fillRect(a+dx,b+dy,1,1)}}
 for(const k in g){const[a,b]=k.split(',').map(Number);c2.fillStyle=g[k];c2.fillRect(a,b,1,1)}
 h.ey.forEach(([a,b])=>{if(h.pupil){c2.fillStyle='#fff';c2.fillRect(a+1,b+oy,2,2);c2.fillStyle=h.eye;c2.fillRect(a+1,b+oy,1,1)}else{c2.fillStyle=h.eye;c2.fillRect(a+1,b+oy,h.ew,h.eh);if(h.glint){c2.fillStyle='#fff';c2.fillRect(a+1,b+oy,1,1)}}});
}
function picker(){
 const res=box.querySelector('.pet-res');res.textContent='';res.scrollTop=0;res.append(head(L3('обери героя','choose a character','scegli il personaggio')));
 const gr=document.createElement('div');gr.className='pet-grid';
 HEROES.forEach((h,i)=>{const b=document.createElement('button');b.type='button';const nm=h.n==='кіт'?L3('котик','cat','gatto'):L3('крапелька','drop','goccia');b.title=nm;b.setAttribute('aria-label',nm);if(i===hero)b.className='sel';
  const c=document.createElement('canvas');c.width=18;c.height=20;sprite(c.getContext('2d'),h);b.append(c);
  b.onclick=()=>{hero=i;try{localStorage.setItem('kamiHero',h.n)}catch(e){}gr.querySelectorAll('button').forEach(q=>q.className='');b.className='sel';burst(x+9*S,floorY()-10*S-base)};gr.append(b)});
 res.append(gr);
}
css.textContent+=`
.pet-say{font-size:14px;padding:8px 14px;border-radius:14px;max-width:230px}
.pet-say.ask{width:274px;padding:13px;border-radius:19px}
.pet-say .q{font-size:14.5px}
.pet-say .g button{font-size:13px;padding:9px 4px}
.pet-box{width:320px;right:16px;bottom:82px;max-height:min(480px,calc(100vh - 170px));padding:16px;border-radius:22px;gap:10px;font-size:14px}
.pet-box strong{font-size:16px}
.pet-box .cl{width:30px;height:30px;font-size:17px;padding:0;display:grid;place-items:center}
.pet-box input{padding:11px 16px;font-size:15px}
.pet-res h5{margin:9px 0 2px;font-size:12.5px}
.pet-res button,.pet-res a{padding:10px 14px;border-radius:13px;font-size:14.5px;margin-top:4px}
.pet-res small{font-size:12.5px;margin-top:2px}
.pet-res p{font-size:14.5px}
.pet-box .ft a{padding:9px 15px;font-size:13.5px}
.pet-box .sw{font-size:13px}
.pet-box .hd{display:none}
.pet-tg{width:40px;height:40px;min-width:40px;font-size:20px;display:grid;place-items:center}
.pet-tg.off{padding:0;width:52px;height:52px}
.pet-tg canvas{width:36px;height:40px;image-rendering:pixelated;display:block}
@media(max-width:699px){
.pet-say{font-size:12px;padding:6px 10px;border-radius:12px;max-width:170px}
.pet-box{width:min(300px,calc(100vw - 24px));right:12px;bottom:114px;max-height:min(420px,58vh);padding:14px;gap:9px;border-radius:20px}
.pet-box strong{font-size:15px}
.pet-res button,.pet-res a{font-size:14px;padding:10px 13px;margin-top:4px}
.pet-res small{font-size:11.5px}
.pet-res h5{font-size:12px}
.pet-res p{font-size:13.5px}
.pet-box .hd{display:block}
.pet-box .ft{gap:8px}
.pet-box .ft a{padding:8px 13px;font-size:12.5px}
.pet-box .sw{font-size:12px;padding:6px 0}
.pet-tg:not(.off){display:none}
.pet-tg.off{right:12px;bottom:56px;width:34px;min-width:34px;height:34px;padding:0;font-size:15px}
}
@media(pointer:coarse){.pet-box input{font-size:16px;padding:9px 14px}}`;
addEventListener('resize',size);
let off=false;try{off=localStorage.getItem('kamiPet')==='0'}catch(e){}
function caseSpeech(){if(!CASE)return;const c={uk:['допоможу з кейсом, клацни','хочеш так само? клацни на мене'],en:['tap me, I can guide you','want something like this? tap me'],it:['clicca, ti guido','vuoi qualcosa di simile? clicca']}[lg()];T[lg()].hi=c[0];T[lg()].end=c[1]}
caseSpeech();
// поки сторінка вантажиться або грає заставка, помічника не видно
css.textContent+=`html.pet-wait .pet,html.pet-wait .pet-say,html.pet-wait .pet-tg,html.pet-wait .pet-box{visibility:hidden!important;opacity:0!important;pointer-events:none!important}.pet,.pet-tg{transition:opacity .4s}`;
const HT=document.documentElement;HT.classList.add('pet-wait');const t00=performance.now();
(function ready(){const pr=document.getElementById('pre'),it=document.getElementById('intro'),rg=document.getElementById('rgOv');
 const busy=(document.readyState!=='complete'&&performance.now()-t00<15000)||(pr&&!pr.classList.contains('out')&&pr.getClientRects().length&&getComputedStyle(pr).visibility!=='hidden')||(it&&!it.classList.contains('gone'))||(rg&&!rg.hidden);
 if(busy)return setTimeout(ready,200);setTimeout(()=>{HT.classList.remove('pet-wait');avoid()},1100)})();
function greet(){if(HT.classList.contains('pet-wait'))return setTimeout(greet,300);const o=document.getElementById('rgOv');if(document.querySelector('#intro:not(.gone)')||(o&&!o.hidden))return setTimeout(greet,500);later();speak(()=>t().hi)}
function fromHash(){const m=location.hash.match(/^#go-([\w-]+)$/);if(!m||CASE)return;const h=document.querySelector(`[data-t="${m[1]}"]:is(h3,h4)`),el=h&&(h.closest('.r,a.nc,summary')||h);el&&setTimeout(()=>go(el.matches('summary')?el.parentElement:el),700)}
addEventListener('hashchange',fromHash);
let curL=lg();
new MutationObserver(()=>{if(lg()===curL)return;curL=lg();setTimeout(relang,120)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
function relang(){
 caseSpeech();
 if(say.classList.contains('on')&&!asking&&sayF){say.textContent=sayF();hush()}
 cv.setAttribute('aria-label',L3('піксельний помічник','pixel helper','assistente pixel'));
 box.setAttribute('aria-label',L3('пошук по сайту','site search','cerca nel sito'));
 
 tg.setAttribute('aria-label',dead?L3('повернути помічника','show helper','mostra assistente'):L3('сховати помічника','hide helper','nascondi assistente'));tg.title=dead?'':L3('сховати','hide','nascondi');
 if(chat){lastQ='';openChat(true)}
 if(asking){endAsk();guide()}
}
if(off)setHidden(true);else{setHidden(false);setTimeout(greet,900)}
fromHash();
})();
