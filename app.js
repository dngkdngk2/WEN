{
// 되돌리기 스위치: 마지막 연출 'pot'(양은냄비) 또는 'coin'(슬롯과 동전)
const FINALE='pot',SHOW_NEAR=false; // SHOW_NEAR: 결과 아래 밥집 찾기
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,DAY=864e5;
const COL={red:['#d4002f','#fff'],gold:['#ffd21f','#3b0018'],cream:['#fff3d6','#3b0018'],orange:['#ff8a1f','#3b0018'],pink:['#ff7fb4','#3b0018'],sky:['#7fdcff','#3b0018'],teal:['#00b8a6','#2a0011'],brown:['#6b3414','#fff3d6'],green:['#8fd14f','#2a0011']};
/* 네온 간판. 색은 메뉴 성격에서 온다: 찬 음식 하늘, 매운 음식 빨강, 나머지는 음식 색 */
const NEON={r:'#ff4b5c',o:'#ff9a2e',y:'#ffe14a',g:'#7dff6a',b:'#ff7ad1',w:'#e9e4ff'};
const neon=d=>d.temp===0?'#5fe3ff':d.hot>1?'#ff4b5c':NEON[d.col]||'#ffe14a';
// 긴 이름은 뜻이 끊기지 않는 자리에서 두 줄로 나눈다
const TAIL=/^(.{2,}?)(샌드위치|토스트|파스타|스테이크|칼국수|비빔밥|볶음밥|주먹밥|유부초밥|떡볶이|해장국|순두부|볶음우동|소바|쌀국수|샐러드|불고기|닭갈비|돈까스|덮밥|국밥|찌개|전골|볶음|조림|구이|라멘|치킨|피자|냉면|국수|버거|카레|커리|만두|찜)$/;
const lines=n=>{if(n.includes(' ')){const w=n.split(' ');return[w[0],w.slice(1).join(' ')]}const m=n.length>4&&n.match(TAIL);return m?[m[1],m[2]]:[n]};
function sign(el,ls,k){el.style.setProperty('--k',k);el.style.setProperty('--n',Math.max(2,...ls.map(l=>l.length)));el.replaceChildren(...ls.map(l=>{const s=document.createElement('span');s.textContent=l;return s}));el.setAttribute('aria-label',ls.join(' '))}
const STAY=['넌 그냥','집에서','먹어라'],show=el=>{const d=dish();el.classList.toggle('tall',S.home);S.home?sign(el,STAY,'#ff7ad1'):sign(el,lines(d.n),neon(d));if(!S.home)el.setAttribute('aria-label',d.n)};
const CHEER=['얼쑤!','좋다!','지화자!','잘한다!','아싸!','옳지!','얼씨구!','그렇지!'];
let S={view:'pick',mode:'solo',home:false,stayed:false,ex:[],picks:[],ask:'',list:[],at:0,town:'',wide:false,log:[]};
try{const o=JSON.parse(localStorage.getItem('wen-solo'));if(o)for(const k of['town','log'])if(o[k])S[k]=o[k]}catch{}
const keep=()=>{try{localStorage.setItem('wen-solo',JSON.stringify({town:S.town,log:S.log}))}catch{}};
const recent=()=>S.log.filter(l=>Date.now()-l.at<3*DAY).map(l=>l.n),askOf=id=>ASK.find(q=>q.id===id),dish=()=>MENU.find(d=>d.n===(S.side||S.list[S.at]));
const pickRnd=a=>a[Math.random()*a.length|0];
/* 반짝이와 동전 */
const cv=$('fx'),g=cv.getContext('2d');let W,HH,stars=[],coins=[];
function size(){const r=Math.min(devicePixelRatio||1,2);W=innerWidth;HH=innerHeight;cv.width=W*r;cv.height=HH*r;g.setTransform(r,0,0,r,0,0);stars=Array.from({length:Math.min(60,W/9|0)},()=>({x:Math.random()*W,y:Math.random()*HH,s:3+Math.random()*9,p:Math.random()*6.3,v:1+Math.random()*2.5,c:pickRnd(['#ffd21f','#fff3d6','#ff7fb4'])}));if(calm)paint(1e3)}
function paint(t){g.clearRect(0,0,W,HH);
 if(S.view!=='play'&&S.view!=='draw')for(const s of stars){const a=Math.sin(t/1000*s.v+s.p);if(a<=0)continue;const r=s.s*a;g.globalAlpha=a*.8;g.fillStyle=s.c;g.beginPath();for(let i=0;i<8;i++){const q=i*Math.PI/4,l=i%2?r*.2:r;g.lineTo(s.x+Math.cos(q)*l,s.y+Math.sin(q)*l)}g.fill()}
 g.globalAlpha=1;for(const c of coins){c.vy+=.35;c.x+=c.vx;c.y+=c.vy;c.a+=c.va;const w=Math.abs(Math.cos(c.a))*c.r+2;g.fillStyle='#b06a00';g.beginPath();g.ellipse(c.x+2,c.y+2,w,c.r,0,0,7);g.fill();g.fillStyle='#ffd21f';g.beginPath();g.ellipse(c.x,c.y,w,c.r,0,0,7);g.fill();g.fillStyle='#ffef9a';g.beginPath();g.ellipse(c.x,c.y,w*.6,c.r*.6,0,0,7);g.fill()}coins=coins.filter(c=>c.y<HH+40);mist();cv.style.zIndex=coins.length||steam.length?5:-1}
/* 김 */
const puff=document.createElement('canvas');puff.width=puff.height=96;{const p=puff.getContext('2d'),q=p.createRadialGradient(48,48,4,48,48,48);q.addColorStop(0,'#fffaf0');q.addColorStop(.5,'#fffaf0b0');q.addColorStop(1,'#fffaf000');p.fillStyle=q;p.fillRect(0,0,96,96)}
let steam=[];
const blow=(n,x,y,w,k)=>{if(!calm)for(let i=0;i<n;i++)steam.push({x:x+(Math.random()-.5)*w,y:y+Math.random()*20,vx:(Math.random()-.5)*2.4*k,vy:-(1+Math.random()*3)*k,r:14+Math.random()*22*k,a:.85,d:.008+Math.random()*.01})};
function mist(){for(const p of steam){p.x+=p.vx;p.y+=p.vy;p.vy*=.985;p.r*=1.018;p.a-=p.d;if(p.a>0){g.globalAlpha=p.a;g.drawImage(puff,p.x-p.r,p.y-p.r,p.r*2,p.r*2)}}g.globalAlpha=1;steam=steam.filter(p=>p.a>0)}
const loop=t=>{if(!document.hidden)paint(t);requestAnimationFrame(loop)};
const burst=n=>{if(!calm)for(let i=0;i<n;i++)coins.push({x:W/2+(Math.random()-.5)*W*.5,y:HH*.45,vx:(Math.random()-.5)*11,vy:-6-Math.random()*13,r:9+Math.random()*9,a:Math.random()*6,va:.1+Math.random()*.25})};
addEventListener('resize',size);size();if(!calm)requestAnimationFrame(loop);
/* 미러볼 */
{let h='<path d="M100-600V52" stroke="#fff3d6" stroke-width="3"/>';const L=[-.5,-.6,.62];
 for(let r=0;r<11;r++){const a=-Math.PI/2+r*Math.PI/11,b=a+Math.PI/11;for(let c=0;c<12;c++){const u=-Math.PI/2+c*Math.PI/12,v=u+Math.PI/12,P=(f,l)=>`${(100+94*Math.cos(f)*Math.sin(l)).toFixed(1)},${(146+94*Math.sin(f)).toFixed(1)}`,m=(a+b)/2,n=(u+v)/2,li=Math.max(0,Math.cos(m)*Math.sin(n)*L[0]+Math.sin(m)*L[1]+Math.cos(m)*Math.cos(n)*L[2]);
 const col=['#6b0a3a','#b3195f','#ff5fa2','#ffa9cc','#ffe6f0','#fff'][Math.min(5,li*5.2+Math.random()*1.3|0)],p=`${P(a,u)} ${P(a,v)} ${P(b,v)} ${P(b,u)}`;h+=`<polygon points="${p}" fill="${col}" stroke="#4a0626" stroke-width="1.3"/>`;if(Math.random()<.16)h+=`<polygon class="t" style="animation-delay:${(-Math.random()*3).toFixed(1)}s" points="${p}" fill="${pickRnd(['#ffd21f','#fff','#7fdcff'])}"/>`}}$('ball').innerHTML=h}
/* 화면 전환 */
function view(v){S.view=v;if(v!=='draw')window.Lots3D?.stop();document.body.dataset.v=v;for(const i of['pick','home','play','jack','draw','res'])$(i).hidden=i!==v;$('menu').hidden=v==='pick';scrollTo(0,0);if(calm)paint(1e3)}
/* 슬롯 */
const cell=(o,l)=>`<div class="cell" style="background:${COL[o[3]][0]};color:${COL[o[3]][1]}"><b class="big">${o[0]}</b>${l&&o[1]?`<small>${o[1]}</small>`:''}</div>`;
const pool=ASK.flatMap(q=>[q.a,q.b]);let spins=[],busy=false,run=0;
function spin(el,o,ms,words=pool){
 el.innerHTML=`<div class="strip">${cell(o,1)}${Array.from({length:8},()=>cell(pickRnd(words))).join('')}</div>`;
 const land=()=>Sound.clunk();
 if(calm){land();return Promise.resolve()}
 const a=el.firstChild.animate([{transform:'translateY(-88.888%)'},{transform:'translateY(1%)',offset:.9},{transform:'none'}],{duration:ms,easing:'cubic-bezier(.2,.5,.35,1)'});spins.push(a);
 return a.finished.then(land,()=>{});
}
let sides=[],skip=null;
const pause=ms=>new Promise(r=>{const t=setTimeout(r,ms);skip=()=>{clearTimeout(t);r()}});
async function ask(){
 const me=++run,q=askOf(S.ask);busy=true;spins=[];$('yes').hidden=true;$('q').textContent=q.q;$('num').textContent=`${S.picks.length+1}번째 질문`;$('back').textContent=S.picks.length?'한 번 무르기':'그만하기';Sound.speed=S.picks.length;
 sides=Math.random()<.5?[true,false]:[false,true];
 const all=sides.map((l,i)=>{const b=$('r'+i),o=l?q.a:q.b;b.className='reel';b.setAttribute('aria-label',o[0]+', '+o[1]);return spin(b,o,i?800:500)});
 await Promise.all(all);if(me===run)busy=false;
}
const stopNow=()=>{spins.forEach(a=>{try{a.finish()}catch{}});skip?.()};
async function choose(i){
 if(S.view!=='play')return;if(busy){stopNow();return}busy=true;const me=++run;
 const q=askOf(S.ask),l=sides[i],o=l?q.a:q.b,y=$('yes');Sound.pick();
 y.style.background=COL[o[3]][0];y.style.color=COL[o[3]][1];y.innerHTML=`<span>${pickRnd(CHEER)}</span><b>${o[0]}</b>`;y.hidden=false;
 if(!calm)y.animate([{clipPath:i?'inset(0 0 0 50% round 14px)':'inset(0 50% 0 0 round 14px)'},{clipPath:'inset(0 round 14px)'}],{duration:220,easing:'ease-out'});
 S.picks.push([S.ask,l]); S.ask=nextAsk(S.picks,S.ex)?.id||'';
 await pause(calm?300:850);if(me!==run)return;$('yes').hidden=true;
 S.ask?ask():jackpot();
}
function start(){S.mode='solo';S.home=false;S.picks=[];S.list=[];S.from=S.side='';S.ask=nextAsk([],S.ex).id;view('play');ask()}
function back(){run++;busy=false;stopNow();$('yes').hidden=true;if(!S.picks.length){view('home');home();return}S.ask=S.picks.pop()[0];ask()}
async function jackpot(){
 const me=++run;S.list=rank(S.picks,S.ex,recent()).map(d=>d.n);S.at=0;
 // 숨은 결과는 연달아 두 번 나오지 않는다
 S.home=!S.stayed&&!!homey(S.picks);S.stayed=S.home;view('jack');spins=[];busy=true;
 if(FINALE==='pot')return pot(me);
 $('jt').textContent='돌아간다 돌아간다';$('pot').toggleAttribute('hidden',true);$('slot3').hidden=false;
 const o=[['오늘은','','drop','red'],['바로','','drop','gold'],['이거!','','fire','pink']];
 await Promise.all([...document.querySelectorAll('#three .reel')].map((r,i)=>spin(r,o[i],800+i*550)));
 await new Promise(r=>setTimeout(r,calm?200:500));if(me!==run)return;result(true);
}
/* 양은냄비: 뚜껑이 들썩이다가 열리면서 김과 함께 음식이 올라온다 */
async function pot(me){
 $('jt').textContent='보글보글, 다 됐어요';$('slot3').hidden=true;$('pot').toggleAttribute('hidden',false);$('pop').hidden=true;
 if(calm){await pause(400);if(me===run)result(true);return}
 const b=$('pot').getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height*.53,lid=$('lid');lid.style.transformBox='fill-box';lid.style.transformOrigin='50% 100%';
 const jig=lid.animate([0,-2.5,2,-3,3,-1,0].map((a,i)=>({transform:`translateY(${i%2?-7:0}px) rotate(${a}deg)`})),{duration:380,iterations:4});
 for(let i=0;i<5;i++){blow(3,x+(i%2?1:-1)*b.width*.3,y,30,.7);Sound.clunk();await pause(260);if(me!==run)return jig.cancel()}
 jig.cancel();show($('pop'));$('pop').hidden=false;
 lid.animate([{transform:'none'},{transform:'translate(90px,-150px) rotate(38deg)',offset:.5},{transform:'translate(210px,-420px) rotate(95deg)'}],{duration:800,easing:'ease-out',fill:'forwards'});
 $('pop').animate([{transform:`translateY(${b.height*.3}px) scale(.05)`,opacity:.4},{transform:`translateY(${-b.height*.12}px) scale(1.04)`,opacity:1,offset:.7},{transform:`translateY(${-b.height*.1}px)`,opacity:1}],{duration:750,easing:'cubic-bezier(.2,.8,.3,1)',fill:'forwards'});
 Sound.steam();blow(46,x,y,b.width*.6,2);await pause(1050);
 lid.getAnimations().forEach(a=>a.cancel());$('pop').getAnimations().forEach(a=>a.cancel());if(me===run)result(true);
}
function result(boom){
 const d=dish();if(!d)return view('home');run++;busy=false;view('res');show($('name'));
 const lot=S.mode==='lot';$('see').hidden=lot;$('why').className=lot||S.home?'':'big meme';$('why').textContent=!lot?meme(d):S.from?whyText(d,S.picks,S.ex,S.from):fortune(d);
 if(d.share&&lot)$('why').textContent+=' 2인분부터 파는 집이 많아요.';$('near').hidden=!SHOW_NEAR;$('nh').textContent=d.n+' 밥집 찾기';$('town').value=S.town;$('out').replaceChildren();S.wide=false;seg();
 $('stay').hidden=!S.home;$('more').hidden=S.home;
 if(S.home){const c=cookAtHome(S.picks);$('why').textContent=homey(S.picks).filter(p=>p[0]!=='mild').slice(0,4).map(([id,l])=>`"${(l?askOf(id).a:askOf(id).b)[0]}"`).join(', ')+'. 이러면 나갈 이유가 없잖아요.';$('cook').textContent=c[0];$('how').textContent=c[1]}
 $('alts').replaceChildren(...similar(d,S.ex,5,S.list).map(m=>{const b=document.createElement('button');b.className='pill';b.textContent=m.n;b.onclick=()=>{S.from=d.n;S.side=m.n;result(true);scrollTo({top:0})};return b}));
 $('other').hidden=S.home;if(SHOW_NEAR&&S.town)search();
 if(boom){Sound.jackpot();if(S.mode==='solo')FINALE==='pot'?blow(14,W/2,220,260,1.3):burst(70);if(!calm)$('name').animate([{opacity:.35},{opacity:1,offset:.15},{opacity:.4,offset:.3},{opacity:1,offset:.45},{opacity:.7,offset:.6},{opacity:1}],{duration:650});$('name').focus({preventScroll:true});if(S.home)return;
  S.log=[{n:d.n,at:Date.now()},...S.log.filter(l=>l.n!==d.n)].slice(0,30);keep()}
}
/* 밥집 찾기 */
function seg(){const d=dish(),w=placeWord(d);$('seg').replaceChildren(...[[false,w+' 파는 집'],[true,LAND[d.land]+' 전체']].map(([v,t])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',S.wide===v);b.onclick=()=>{S.wide=v;seg();search()};return b}))}
let look=0;
async function search(){
 const o=$('out'),me=++look,town=S.town.trim();if(!town){o.innerHTML='<p style="margin-top:12px">동네나 역 이름을 먼저 적어 주세요.</p>';$('town').focus();return}
 o.innerHTML='<p style="margin-top:12px">찾는 중이에요.</p>';let r;try{r=await findPlaces({town,menu:dish(),wide:S.wide})}catch{if(me===look)o.innerHTML='<p style="margin-top:12px">밥집을 불러오지 못했어요. 찾기를 다시 눌러 주세요.</p>';return}
 if(me!==look)return;o.replaceChildren();
 if(r.sample){const n=document.createElement('p');n.className='note';n.textContent='아직 실제 검색 전이에요. 아래는 화면을 보여 주는 예시예요.';o.append(n)}
 if(!r.items.length){const n=document.createElement('p');n.style.marginTop='12px';n.textContent=`${town} 근처에서 못 찾았어요. "${LAND[dish().land]} 전체"로 넓혀 보세요.`;o.append(n);return}
 const u=document.createElement('ul');u.id='shops';r.items.forEach(p=>{const l=document.createElement('li'),a=document.createElement('span'),b=document.createElement('span'),m=document.createElement(p.url?'a':'button');a.className='big';a.textContent=p.name;b.textContent=`${p.kind}, 걸어서 ${Math.max(1,Math.round(p.meters/67))}분, ${p.address}`;m.textContent='지도';if(p.url){m.href=p.url;m.target='_blank';m.rel='noopener'}else m.disabled=true;l.append(a,b,m);u.append(l)});o.append(u)}
$('find').onsubmit=e=>{e.preventDefault();S.town=$('town').value;keep();search()};$('town').oninput=e=>{S.town=e.target.value;keep()};
/* 상황 고르기: 어느 화면에서든 돌아온다. 새 상황은 여기에 연결한다 */
function pick(){run++;busy=false;stopNow();steam=[];coins=[];$('yes').hidden=true;view('pick')}
$('menu').onclick=pick;$('solo').onclick=()=>{view('home');home()};$('lazy').onclick=()=>{S.mode='lot';S.home=false;S.picks=[];S.list=[];lots()};
/* 귀찮을 때: 통이 달그락거리고, 누른 제비가 쑥 뽑혀 나오며 끝에 적힌 메뉴가 보인다 */
// 3차원 장면(lots3d.js)이 되면 그것을 쓰고, 안 되는 기기에서는 bamboo.js 그림으로 대신한다
let d3=null;
const load3=()=>d3||(d3=new Promise(ok=>{const s=document.createElement('script');s.src='lots3d.js';s.onload=()=>document.fonts.load("84px 'Black Han Sans'",'제비').catch(()=>{}).then(()=>ok(!!window.Lots3D?.init($('gl'))));s.onerror=()=>ok(false);document.head.append(s)}));
async function lots(){
 const me=++run;S.from=S.side='';busy=true;view('draw');$('dt').textContent='';
 const ok=await Promise.race([load3(),new Promise(r=>setTimeout(r,6000,false))]);if(me!==run)return;$('draw').classList.toggle('d3',ok);if(!ok)return lots2();
 const G=Lots3D;busy=false;$('dt').textContent=S.list.length?'한 번 더 뽑아 봐요':'하나 뽑아 봐요';G.size();G.deal();G.go();
 $('lots').replaceChildren(...Array.from({length:G.N},(_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',i+1+'번째 제비');b.onclick=()=>pull3(i);b.onfocus=()=>G.hover(i);b.onblur=()=>G.hover(-1);return b}));
 if(calm)return;G.shake();for(let i=0;i<6;i++){if(me!==run||busy)return;Sound.clunk();await new Promise(r=>setTimeout(r,165))}
}
async function pull3(i){
 if(busy||S.view!=='draw')return;busy=true;const me=++run,d=drawLot(S.list,recent());S.list.push(d.n);S.at=S.list.length-1;Sound.pick();$('dt').textContent='';
 await Lots3D.pull(i,d.n,calm,()=>Sound.clunk());if(me!==run)return;await pause(1300);if(me!==run)return;result(true);
}
{const at=e=>{const r=$('gl').getBoundingClientRect();return Lots3D.pick(e.clientX-r.left,e.clientY-r.top,e.pointerType==='mouse'?22:36)};
$('gl').onclick=e=>{if(!busy){const i=at(e);if(i>=0)pull3(i)}};$('gl').onpointermove=e=>{if(e.pointerType==='mouse'&&!busy)Lots3D.hover(at(e))};
addEventListener('resize',()=>{if(S.view==='draw'&&$('draw').classList.contains('d3'))Lots3D.size()})}
const LOTS=12; // 뒷줄 여섯은 길게, 앞줄 여섯은 짧게. 줄마다 부채꼴로 벌어져 하나씩 누를 수 있다
function lots2(){
 const me=++run,{CX,MY,SW}=Bamboo;S.from=S.side='';busy=false;view('draw');$('dt').textContent=S.list.length?'한 번 더 뽑아 봐요':'하나 뽑아 봐요';Bamboo.draw($('tubef'),$('tubeb'));
 $('sticks').replaceChildren(...Array.from({length:LOTS},(_,i)=>{
  const b=document.createElement('button'),row=i<LOTS/2?0:1,t=(i%(LOTS/2)-2.5)/2.5+(row?.09:-.09),r=n=>(Math.random()-.5)*n,e=Math.round((row?100:168)-Math.abs(t)*10+r(16)),x=CX+t*56,y=MY+(row?7:-5),a=t*25+r(3);
  b.className='lot';b.pos={e,x,y,a};b.style.cssText=`left:${x-SW/2}px;top:${y-e}px;transform-origin:50% ${e}px;transform:rotate(${a}deg);--e:${e}px;background-image:url(${Bamboo.skin(i)})`;
  b.setAttribute('aria-label',i+1+'번째 제비');b.onclick=()=>pull(b);return b}));
 if(calm)return;
 $('cup').animate([0,-5,5,-4,4,-2,0].map((a,i)=>({transform:`translateY(${i%2?-8:0}px) rotate(${a}deg)`})),{duration:420,iterations:2});
 [...$('sticks').children].forEach((b,i)=>b.animate([0,-9,2,-13,0].map(y=>({translate:`0 ${y}px`})),{duration:210+i*17,iterations:4}));
 (async()=>{for(let i=0;i<5;i++){if(me!==run)return;Sound.clunk();await new Promise(r=>setTimeout(r,170))}})();
}
async function pull(b){
 if(busy||S.view!=='draw')return;busy=true;const me=++run,d=drawLot(S.list,recent());S.list.push(d.n);S.at=S.list.length-1;Sound.pick();
 const s=document.createElement('span');s.className='big';s.textContent=d.n;s.style.fontSize=Math.min(18,204/d.n.length)+'px';b.append(s);$('dt').textContent='나왔다!';
 const{e,x,y,a}=b.pos,{SL,CX}=Bamboo,k=Math.min(1.9,(HH-110)/SL),ty=HH/2+26-$('cup').getBoundingClientRect().top-(SL/2-e)*k-y,out=-(SL-e+26),
  A=`translate(0,0) rotate(${a}deg) translateY(${out}px) scale(1)`,Z=`translate(${CX-x}px,${ty}px) rotate(0deg) translateY(0) scale(${k})`;b.classList.add('up');
 if(calm){b.style.transform=Z;b.style.zIndex=5}
 else{
  const up=b.animate([{transform:`translate(0,0) rotate(${a}deg) translateY(0) scale(1)`},{transform:A}],{duration:620,easing:'cubic-bezier(.5,0,.2,1)',fill:'forwards'});await up.finished.catch(()=>{});if(me!==run)return;
  Sound.clunk();b.style.zIndex=5;
  b.animate([{transform:A},{transform:Z}],{duration:420,easing:'cubic-bezier(.3,1.3,.5,1)',fill:'forwards'});
 }
 await pause(1450);if(me!==run)return;result(true);
}
/* 혼자일 때 시작 화면 */
function home(){$('say').textContent=pickRnd(MEME[MEME.length-1][1])}
/* 나의길: 버튼을 눌렀을 때만 보인다 */
$('see').onclick=()=>{$('path').innerHTML=S.picks.map(([id,l],i)=>{const q=askOf(id),o=l?q.a:q.b;return`<li><i class="big">${i+1}</i><span>${q.q}</span><b class="big" style="background:${COL[o[3]][0]};color:${COL[o[3]][1]}">${o[0]}</b></li>`}).join('');$('picks').showModal();$('picks').scrollTop=0};
$('shut').onclick=()=>$('picks').close();$('picks').onclick=e=>{if(e.target===$('picks'))$('picks').close()};
$('start').onclick=start;$('again').onclick=()=>{if(S.mode==='lot')return pick();view('home');home()};$('back').onclick=back;$('other').onclick=()=>{if(S.mode==='lot')return lots();S.from=S.side='';if(S.at<S.list.length-1){S.at++;result(true);return}$('why').className='';$('why').textContent='고른 것에 맞는 메뉴는 여기까지예요. 처음부터 다시 골라 볼까요?';$('other').hidden=true};
$('r0').onclick=()=>choose(0);$('r1').onclick=()=>choose(1);
$('play').addEventListener('pointerdown',e=>{if(busy&&!e.target.closest('button'))stopNow()});
addEventListener('keydown',e=>{if(S.view==='play'&&!e.repeat){if(e.key==='ArrowLeft')choose(0);if(e.key==='ArrowRight')choose(1)}});
$('out2').onclick=()=>{S.home=false;result(true);scrollTo(0,0)};
$('snd').onclick=()=>{const on=Sound.toggle();$('snd').title=on?'반주 끄기':'반주 켜기';$('snd').setAttribute('aria-pressed',on)};
const boot=d=>{if(d&&d.picks&&d.picks.some(p=>!askOf(p[0])))d=null;if(d&&d.view)S={...S,...d,ex:[]};home();if(S.view==='play'&&askOf(S.ask)){view('play');ask()}else if(S.view==='draw')lots();else if((S.view==='res'||S.view==='jack')&&dish())result();else view(S.view==='home'?'home':'pick');
 // 제비뽑기 장면은 준비에 시간이 좀 걸려서, 첫 화면이 뜬 뒤에 미리 불러 둔다
 setTimeout(async()=>{if(await load3()&&S.view!=='draw'){Lots3D.deal()}},700)};
const hot=window.claude?.hot;hot?.snapshot?.(()=>S);hot?.ready?hot.ready(boot):boot(hot?.data);
}
