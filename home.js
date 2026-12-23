// 숨은 결과: 대답이 집밥 쪽으로 여러 개 겹치면 "넌 그냥 집에서 먹어라"가 나온다
// 음식에 대한 질문만 본다. [질문, 집밥 쪽 대답이 왼쪽인가]
const HOMEY={won:true,full:false,hot:false,solo:true,odd:true,oil:false,one:true,mild:false};
const ENOUGH=4; // 집밥 쪽 대답이 이만큼 겹치고, 반대쪽 대답이 하나도 없고, 만원 안쪽으로 먹겠다고 했을 때만
const homey=picks=>{const a=picks.filter(p=>p[0]in HOMEY);return a.length>=ENOUGH&&a.every(p=>p[1]===HOMEY[p[0]])&&a.some(p=>p[0]==='won')?a:null};
// 집밥 쪽 대답만 몇 개 이어졌는지. 반대쪽 대답이 하나라도 있으면 끝(99)
const leaning=picks=>{const a=picks.filter(p=>p[0]in HOMEY);return a.every(p=>p[1]===HOMEY[p[0]])?a.length:99};
// 집에서 하기 쉬운 메뉴: [이름, 한마디, 특징]. 고른 답과 제일 많이 맞는 것을 권한다
const COOK=[
 ['라면','물 550밀리에 4분이면 끝나요.',{wet:1,noodle:1,rice:0,temp:1}],
 ['간장계란밥','밥에 계란 하나, 간장 한 숟갈이면 돼요.',{wet:0,noodle:0,rice:1,meat:0}],
 ['김치볶음밥','묵은 김치랑 찬밥이면 돼요.',{wet:0,noodle:0,rice:1,meat:1}],
 ['계란국에 밥','국물 내고 계란만 풀면 돼요.',{wet:1,noodle:0,rice:1,temp:1}],
 ['비빔국수','소면 삶아서 양념장에 비비면 돼요.',{wet:0,noodle:1,rice:0,temp:0}],
 ['짜장라면','봉지 하나 끓여서 비비면 돼요.',{wet:0,noodle:1,rice:0,temp:1}],
 ['계란토스트','식빵에 계란만 부쳐 얹으면 돼요.',{wet:0,noodle:0,rice:0,land:0}],
 ['두부부침','두부 썰어서 노릇하게 굽기만 하면 돼요.',{wet:0,noodle:0,rice:0,land:1}],
];
function cookAtHome(picks){let best=COOK[0],top=-9;for(const c of COOK){let s=0;for(const[id,l]of picks)if(id in c[2])s+=c[2][id]===(l?1:0)?1:-1;if(s>top){top=s;best=c}}return best}
