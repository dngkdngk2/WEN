// 귀찮을 때: 제비뽑기. 질문 없이 메뉴 하나를 뽑고, 점괘 같은 한마디를 붙인다
// 앞의 조건에 맞는 메뉴에만 그 점괘가 나온다. 조건이 없으면 아무 메뉴에나 나온다
const LUCK=[
 [d=>d.wet===2&&d.temp===2,'뜨끈한 국물에 근심이 풀릴 괘로다.'],
 [d=>d.wet===2&&d.temp===2,'국물 한 숟갈에 막힌 일이 뚫릴 운세예요.'],
 [d=>d.hot>=2,'매운맛이 액운을 쫓아 주는 날이에요.'],
 [d=>d.hot>=2,'땀 한번 흘리고 나면 속이 시원해질 괘로다.'],
 [d=>d.base==='N','면발처럼 일이 술술 풀릴 운세예요.'],
 [d=>d.base==='N','길고 가늘게, 오늘 하루도 무사할 괘로다.'],
 [d=>d.base==='R','밥심으로 버티면 귀인이 나타날 운세예요.'],
 [d=>d.tex==='c','바삭 소리에 복이 굴러들어 올 괘로다.'],
 [d=>d.temp===0,'찬 것이 열을 식히니 다툴 일이 없겠어요.'],
 [d=>d.full===3,'배가 든든하니 무서울 것이 없는 날이에요.'],
 [d=>d.full<=1,'가볍게 먹고 가볍게 풀리는 날이에요.'],
 [d=>d.taste==='d','단맛을 보니 단 일이 따라올 괘로다.'],
 [0,'망설이면 식고, 바로 가면 복이 와요.'],
 [0,'고민을 내려놓으니 배가 부를 운세예요.'],
 [0,'오늘의 귀인은 밥집 사장님이에요.'],
 [0,'귀찮음 끝에 맛이 온다는 괘로다.'],
];
// 같은 메뉴에는 늘 같은 점괘가 나온다
function fortune(d){const a=LUCK.filter(l=>!l[0]||l[0](d));let h=7;for(const c of d.n)h=h*31+c.charCodeAt(0)>>>0;return a[h%a.length][1]}
// 이번에 이미 뽑은 메뉴는 빼고, 최근 사흘 안에 나온 메뉴는 덜 나오게 뽑는다
function drawLot(done,recent){
 const all=MENU.filter(d=>!done.includes(d.n)),w=(all.length?all:MENU).map(d=>[d,recent.includes(d.n)?.3:1]);
 let r=Math.random()*w.reduce((s,x)=>s+x[1],0);for(const[d,k]of w)if((r-=k)<0)return d;return w[w.length-1][0];
}
