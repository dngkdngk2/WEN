// 왜 이 메뉴인지 설명. 이 메뉴에 정말 맞는 선택만, 이 메뉴를 많이 밀어 준 순서로 세 개 고른다
const bat=w=>{const c=w.charCodeAt(w.length-1)-44032;return c>=0&&c<11172&&c%28>0};
// 뜻이 겹치는 이유는 하나만 말한다
const SAME=['hot fire mild soy','land near cj wa ks viet taco asia','meat seaveg bp kp fish legs crab','cq sq','rice noodle bread dough fried mixrice','wet thick','boil cook pan','won won2','saucy marin chicken soy','raw sashimi salmon yeoneo','thick milky','squid nakji legs'].map(x=>x.split(' '));
const DULL=['meatR','noodleR','riceR','breadR','doughR','malaR','crabR','jeonR','cheeseR','kimchiR','tofuR','sesameR','curryR','cutletR','handcutR','innardsR','porridgeR','triangleR','hotpotR','sweetR','leafR']; // "면이 아닌"처럼 심심한 이유는 다른 게 없을 때만
function reasons(d,picks,ex){
  const at=MENU.indexOf(d),a=picks.map(([id,l],i)=>{const q=byId[id],o=l?q.a:q.b,before=weights(picks.slice(0,i),ex)[at],after=weights(picks.slice(0,i+1),ex)[at];
    return{id,i,label:o[0],say:o[4],ok:q.f(d)===(l?1:0),lift:Math.log2(after/before||1)*(DULL.includes(id+(l?'L':'R'))?.1:1)}}).filter(r=>r.ok&&r.lift>0).sort((x,y)=>y.lift-x.lift);
  const kin=(x,y)=>SAME.some(g=>g.includes(x)&&g.includes(y)),out=[];
  for(const r of a)if(out.length<3&&!out.some(o=>kin(o.id,r.id)))out.push(r);
  return out;
}
function whyText(d,picks,ex,from){
  const r=reasons(d,picks,ex),n=d.n+(bat(d.n)?'이에요':'예요');
  if(!r.length)return from?`${from}${bat(from)?'과':'와'} 비슷한 메뉴로 바꿨어요.`:`고른 것에 가장 가까운 게 ${n}.`;
  const top=r[0].label;
  return`${[...r].sort((a,b)=>a.i-b.i).map(x=>x.say).join(', ')} 걸 찾았죠? 결정타는 "${top}"${bat(top)?'이었어요':'였어요'}.`;
}
// 비슷한 메뉴: 국물, 맵기, 나라, 재료, 맛이 가까운 순서. 빼기로 한 재료가 든 메뉴는 나오지 않는다
function similar(d,ex,n=5,skip=[]){
  const far=m=>(m.land!==d.land)*('KS'.includes(m.land)&&'KS'.includes(d.land)?.5:2)+(m.base!==d.base)*2+(m.wet!==d.wet)*2+Math.abs(m.hot-d.hot)*.9+Math.abs(m.temp-d.temp)*.9+Math.abs(m.full-d.full)*.4+Math.abs(m.oil-d.oil)*.5+(m.pro!==d.pro)*1.2+(m.taste!==d.taste)*1.1+(m.tex!==d.tex)*.7+(m.pic!==d.pic)*1.2+(m.col!==d.col)*.4+Math.abs(m.won-d.won)*.3;
  return MENU.filter(m=>m!==d&&!skip.includes(m.n)&&!banned(m,ex)).map(m=>({m,f:far(m)})).sort((a,b)=>a.f-b.f).slice(0,n).map(x=>x.m);
}
