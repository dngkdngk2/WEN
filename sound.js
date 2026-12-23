// 뽕짝 반주. 음원 파일 없이 브라우저가 직접 연주한다. 처음엔 꺼져 있다.
const Sound=(()=>{let c,out,timer,step=0,at=0,on=false,bpm=126;
 const hz=m=>440*2**((m-69)/12),MEL=[69,0,72,74,76,0,74,72,69,72,69,67,64,0,0,0,67,0,69,72,74,0,72,69,67,69,67,64,69,0,0,0],ROOT=[45,45,50,45,43,43,40,45];
 function tone(m,t,l,type,g,slide){const o=c.createOscillator(),v=c.createGain();o.type=type;o.frequency.setValueAtTime(hz(m)*(slide||1),t);o.frequency.exponentialRampToValueAtTime(hz(m),t+Math.min(.06,l));v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+l);o.connect(v).connect(out);o.start(t);o.stop(t+l+.02)}
 function noise(t,l,g){const b=c.createBuffer(1,c.sampleRate*l,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s=c.createBufferSource(),v=c.createGain(),f=c.createBiquadFilter();f.type='highpass';f.frequency.value=3000;v.gain.value=g;s.buffer=b;s.connect(f).connect(v).connect(out);s.start(t)}
 function tick(){if(document.hidden){at=c.currentTime+.1;return}while(at<c.currentTime+.25){const e=30/bpm,r=ROOT[(step>>2)%8],m=MEL[step%32];
  if(step%2){[12,15,19].forEach(k=>tone(r+k+12,at,.09,'square',.025));noise(at,.05,.08)}else tone(r-(step%4?5:0),at,.2,'triangle',.3);
  if(m)tone(m,at,e*1.5,'sawtooth',.05,.94);step++;at+=e}}
 const ok=()=>on&&c;
 return{get on(){return on},set speed(q){bpm=126+q*5},
 toggle(){on=!on;if(on){c=c||new(window.AudioContext||window.webkitAudioContext)();if(!out){out=c.createGain();out.connect(c.destination)}out.gain.value=.5;c.resume();at=c.currentTime+.08;step=0;timer=setInterval(tick,60)}else{clearInterval(timer);out.gain.value=0}return on},
 clunk(){if(ok()){tone(38,c.currentTime,.12,'square',.18);noise(c.currentTime,.05,.25)}},
 steam(){if(ok())noise(c.currentTime,.9,.35)},
 pick(){if(ok())[76,81].forEach((m,i)=>tone(m,c.currentTime+i*.07,.14,'square',.08))},
 jackpot(){if(ok())for(let i=0;i<20;i++)tone([81,84,88,93][i%4],c.currentTime+i*.06,.1,'square',.07)}}})();
