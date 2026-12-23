// 제비뽑기 그림: 대나무 원통과 제비를 점 하나하나 계산해서 그린다 (사진 파일 없음)
const Bamboo=(()=>{
 const S=2,W=328,H=470,CX=164,MY=222,RO=92,RYO=25,RI=81,RYI=20,END=432; // 통의 가운데, 입구 높이, 바깥과 안쪽 반지름, 바닥
 const NODES=[92,176]; // 마디 위치 (입구에서 아래로)
 const hash=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
 const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,a=f*f*(3-2*f),b=g*g*(3-2*g);return(hash(i,j)*(1-a)+hash(i+1,j)*a)*(1-b)+(hash(i,j+1)*(1-a)+hash(i+1,j+1)*a)*b};
 const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),bump=(d,w)=>Math.exp(-d*d/(w*w));
 // 세로 결: 가로로는 촘촘하고 세로로는 길게 늘어진 무늬
 const grain=(s,v)=>.5*noise(s*.9,v*.012)+.3*noise(s*2.3+40,v*.02)+.2*noise(s*.22+90,v*.03);
 function pixels(c,w,h,f){c.width=w*S;c.height=h*S;const g=c.getContext('2d'),im=g.createImageData(w*S,h*S),d=im.data;for(let y=0,k=0;y<h*S;y++)for(let x=0;x<w*S;x++,k+=4){const p=f((x+.5)/S,(y+.5)/S);if(p){d[k]=p[0];d[k+1]=p[1];d[k+2]=p[2];d[k+3]=p[3]*255}}g.putImageData(im,0,0)}
 const edge=d=>clamp(d*S+.5); // 가장자리를 매끈하게
 const ell=(dx,rx,ry)=>{const t=1-dx*dx/(rx*rx);return t>0?ry*Math.sqrt(t):0};
 // 잘린 입구의 단면
 const cut=(dx,dy)=>{const a=Math.atan2(dy*3.6,dx),n=noise(a*38+200,Math.hypot(dx/RO,dy/RYO)*16),l=.86+.16*Math.cos(a+2.4);return mix([196,150,84],[246,218,160],n).map(v=>v*l)};
 function front(x,y){
  const dx=x-CX,ax=Math.abs(dx);if(y<MY||ax>RO+5)return null;
  const inn=MY+ell(dx,RI,RYI),out=MY+ell(dx,RO,RYO);
  if(y<inn-.5)return null;
  if(y<out&&ax<RO){const c=cut(dx,y-MY),k=1-.35*bump(y-inn,1.3);return[...c.map(v=>v*k),edge(y-inn)]}
  const v0=y-MY-ell(dx,RO,RYO);let R=RO;for(const n of NODES)R+=3.2*bump(v0-n,6);R-=1.2*Math.sin(clamp(v0/(END-MY))*Math.PI);
  const u=dx/R;if(Math.abs(u)>=1.01)return null;
  const z=Math.sqrt(Math.max(0,1-u*u)),low=END+z*RYO-y;if(low<-.5)return null;
  const th=Math.asin(clamp(u,-1,1)),s=th*46+60;let c=mix([171,118,50],[233,190,110],clamp(grain(s,v0)*1.5-.25));
  c=mix(c,[139,89,34],.55*clamp((noise(s*1.6+300,v0*.03)-.72)*4));            // 짙은 결 몇 가닥
  c=mix(c,[186,164,84],.35*noise(th*2+9,v0*.012));                             // 옅은 풀빛
  for(const n of NODES){const e=v0-n+noise(s*.09,n)*2.4;c=mix(c,[92,54,18],.85*bump(e+3.2,1.5));c=mix(c,[250,222,158],.6*bump(e-.6,2.2));c=mix(c,[112,70,26],.5*bump(e-5,1.8));if(e>5)c=mix(c,[240,224,180],.28*Math.exp(-(e-5)/9))}
  const dif=Math.max(0,-.5*u+.866*z),sp=Math.pow(Math.max(0,-.27*u+.963*z),70)*.0+Math.pow(Math.max(0,-.52*u+.854*z),60)*.42*(.7+.5*noise(s*.8,v0*.03)),
   l=(.2+.92*dif)*(1-.3*bump(v0,5))*(1-.45*bump(low,9))+.1*clamp((u-.8)*5);
  c=c.map((v,i)=>v*l+[255,240,205][i]*sp);
  return[...c,Math.min(edge(R-ax),edge(low))];
 }
 function back(x,y){ // 입구 안쪽: 뒤쪽 테두리와 그늘
  const dx=x-CX,dy=y-MY,o=Math.hypot(dx/RO,dy/RYO);if(o>1.02)return null;const i=Math.hypot(dx/RI,dy/RYI);
  if(i>1)return[...cut(dx,dy),clamp((1-o)*RYO*S+.5)];
  const deep=clamp((dy+ell(dx,RI,RYI))/26),c=mix([128,84,38],[22,9,6],Math.pow(deep,.55));return[...c.map(v=>v*(.75+.5*noise(dx*.7,3))),1];
 }
 const SW=22,SL=260;
 function stick(c,seed){ // 납작하게 깎은 대나무 제비, 끝에 붉은 칠
  pixels(c,SW,SL,(x,y)=>{
   const dx=x-SW/2,top=1+dx*dx*.018,e=Math.min(SW/2-.5-Math.abs(dx),y-top,SL-1-y);if(e<-.5)return null;
   let q=mix([204,160,92],[246,218,156],clamp(grain(x*1.5+seed*57,y*1.2+seed*31)*1.6-.3));
   q=mix(q,[150,100,44],.5*clamp((noise(x*2+seed*13,y*.02)-.74)*4));
   const n=150+seed%5*9;q=mix(q,[126,80,34],.55*bump(y-n,1.4));q=mix(q,[252,230,176],.4*bump(y-n-3,2));
   const paint=30+4*noise(x*.09+seed*7,1);
   if(y<paint)q=mix([150,20,24],[192,40,34],noise(x*.8+seed,y*.05)).map(v=>v*(y>paint-1.6?.72:1));
   const l=.98-.018*dx-.32*bump(SW/2-1-dx,1.6)+.16*bump(dx+SW/2-2,1.5)+(y<paint?.28*bump(dx+4,1.6):0);
   return[...q.map(v=>v*l),edge(e)];
  });return c}
 let done;const SKIN=[];
 return{SW,SL,CX,MY,H,draw(f,b){if(done)return;done=1;pixels(f,W,H,front);pixels(b,W,H,back)},skin(i){return SKIN[i]||(SKIN[i]=stick(document.createElement('canvas'),i+1).toDataURL())}};
})();
