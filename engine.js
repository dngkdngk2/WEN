// 추리 로직. 사실 질문(국물, 고기, 면, 나라)과 어긋나는 메뉴는 바로 빠진다.
// 느낌 질문(담백함, 든든함, 씹는 맛)은 사람마다 달라서 빼지 않고 점수만 깎는다. 그래서 한두 개가 어긋나도 맞힐 수 있다.
// 질문은 큰 방향(1단계)에서 시작해 세부 질문으로 좁혀 가고, 한 메뉴가 확실해지면 끝난다.
// 보통 2인분부터 파는 메뉴
const SHARE=/전골|감자탕|해물탕|매운탕|꽃게탕|닭한마리|아귀찜|해물찜|낙곱새|찜닭|닭볶음탕|닭갈비|삼겹살|목살구이|항정살|돼지갈비|소갈비|LA갈비|차돌박이|등심구이|한우구이|구이$|보쌈|족발|수육|생선회|오징어회|주물럭|팔보채|양장피|동파육|샤브|스키야키|밀푀유|편백찜|조개찜|가리비찜|훠궈|마라샹궈|빠에야|두루치기|탕수육|꿔바로우|깐풍기|유린기|라조기|새우$/;
const NOTSHARE=/생선구이/;
MENU.forEach(d=>d.share=SHARE.test(d.n)&&!NOTSHARE.test(d.n));
const MIN=6,MAX=17,BIG=3,SURE=.9; // 최소, 최대 질문 수, 큰 방향 질문 수, 이만큼 확실하면 끝
const MISS=.2; // 느낌 질문에서 어긋났을 때 남는 점수 비율
const EX=[['f','해산물'],['b','소고기'],['p','돼지고기'],['k','닭고기'],['hot','매운 것'],['r','날것']];
const banned=(d,ex)=>ex.some(e=>e==='hot'?d.hot>1:e==='f'?/[fr]/.test(d.has):d.has.includes(e));
const byId=Object.fromEntries(ASK.map(q=>[q.id,q]));
const FEEL=new Set('full temp sq cq oil odd won won2 sweet gs saucy soy solo one ks cook fire mild thick chunk dunk bean bone boyang hotpot fat stir broth mixrice namul triangle boil marin fatty pan brunch leaf ugeoji'.split(' '));
// 왼쪽을 고를 확률. 한 칸 차이로 매운 메뉴는 맵기 질문에서도 바로 빼지 않는다
const lean=(q,d)=>{const v=q.f(d),e=FEEL.has(q.id)?MISS:0;if(q.id==='hot'&&d.hot===1)return MISS;return v===null?.3:v===.5?.5:v?1-e:e};
MENU.forEach(d=>{d.v={};d.p={};for(const q of ASK){d.v[q.id]=q.f(d);d.p[q.id]=lean(q,d)}});
const one=(d,[id,l])=>d.v[id]===null?.15:l?d.p[id]:1-d.p[id];
function weights(picks,ex=[]){const big=picks.some(p=>p[0]==='solo'&&!p[1]);
  const w=MENU.map(d=>banned(d,ex)?0:picks.reduce((s,p)=>s*one(d,p),d.share&&!big?.6:1)),t=w.reduce((a,b)=>a+b,0)||1;return w.map(x=>x/t)}
const H=p=>p<=0||p>=1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p),HM=H(MISS);
// 지금 점수에서 답을 들었을 때 가장 많이 알게 되는 질문을 고른다. null이면 결과를 낸다
function nextAsk(picks,ex=[],rnd=Math.random){
  const w=weights(picks,ex),n=picks.length,near=leaning(picks);
  // 대답이 집밥 쪽으로만 이어지고 있으면 하나 더 물어본다 (home.js)
  const more=near===ENOUGH-1;if(n>=MAX||n>=MIN&&Math.max(...w)>=SURE&&!more)return null;
  const used=new Set(picks.map(p=>p[0])),c=[];
  for(const q of ASK){
    if(used.has(q.id)||n<BIG&&q.step!==1)continue;
    let l=0,r=0,na=0,mean=0,noise=0;
    MENU.forEach((d,i)=>{const x=w[i];if(!x)return;const v=d.v[q.id],p=d.p[q.id];if(v===null){na+=x;return}if(v===1)l+=x;else if(v===0)r+=x;mean+=x*p;noise+=x*(p===.5?1:p===0||p===1?0:HM)});
    if(na>.08||Math.min(l,r)<(n<BIG?.2:.015))continue;
    const s=1-na;c.push({q,s:(H(mean/s)-noise/s)*(q.step===3?1.4:1)});
  }
  c.sort((a,b)=>b.s-a.s);
  const h=near<ENOUGH&&n>=BIG&&(more||n<10&&n%2)?c.filter(x=>x.q.id in HOMEY):[];if(h.length)return h[rnd()*Math.min(2,h.length)|0].q;
  if(n>=MIN&&Math.max(...w)>=SURE)return null;if(!c.length||c[0].s<.01)return null;
  const top=c.slice(0,n?4:6).filter(x=>x.s>=c[0].s*.75);return top[rnd()*top.length|0].q;
}
// 결과 후보를 잘 맞는 순서로. 사실 질문과 어긋난 메뉴는 아예 없으니 "다른 거"에도 관계없는 메뉴가 나오지 않는다.
// 최근 3일 안에 나온 메뉴는 조금 뒤로 간다
function rank(picks,ex=[],recent=[],rnd=Math.random){
  const w=weights(picks,ex),old=d=>recent.includes(d.n)?1:0;
  return MENU.map((d,i)=>({d,w:w[i],s:w[i]*(.9+rnd()*.2)*(old(d)?.3:1)})).filter(x=>x.w>0).sort((a,b)=>b.s-a.s).map(x=>x.d);
}
if(typeof module!=='undefined')module.exports={};
