(function(){
if(document.getElementById('coinsBtn'))return;
let b=document.createElement('button');
b.id='coinsBtn';b.textContent='🪙 Coins';
b.style.cssText='position:fixed;left:16px;bottom:150px;z-index:9999;background:#7c3aed;color:#fff;border:0;border-radius:999px;padding:10px 18px;font-size:16px;font-weight:bold';
document.body.appendChild(b);
function sound(f,d,type='sine',v=0.15){try{let a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.value=v;o.connect(g);g.connect(a.destination);o.start();g.gain.exponentialRampToValueAtTime(0.001,a.currentTime+d);o.stop(a.currentTime+d);}catch(e){}}
b.onclick=function(){
let score=0,time=30;
let o=document.createElement('div');
o.style.cssText='position:fixed;inset:0;z-index:10000;background:linear-gradient(#111827,#312e81);color:#fff;overflow:hidden;font-family:sans-serif;transition:background .15s';
o.innerHTML='<div style="padding:20px;font-size:22px;font-weight:bold">🪙 <span id="sc">0</span> &nbsp; ⏱ <span id="tm">30</span>s <button id="cl" style="float:right;font-size:20px;border-radius:50%">✕</button></div><p style="text-align:center">Tap 🪙 +1 &nbsp; ⭐ +5 &nbsp; Avoid 💣 -5</p>';
document.body.appendChild(o);
let sc=o.querySelector('#sc');
function pop(txt,x,y,color){let p=document.createElement('div');p.textContent=txt;p.style.cssText='position:absolute;font-size:28px;font-weight:bold;color:'+color+';left:'+x+'px;top:'+y+'px;pointer-events:none';o.appendChild(p);setTimeout(()=>p.remove(),700);}
o.querySelector('#cl').onclick=()=>{clearInterval(t);clearInterval(s);o.remove();};
let s=setInterval(()=>{
let r=Math.random(),type=r<0.25?'💣':r<0.35?'⭐':'🪙';
let c=document.createElement('div');c.textContent=type;
c.style.cssText='position:absolute;top:-50px;font-size:46px;cursor:pointer;left:'+(Math.random()*85)+'%';
o.appendChild(c);
let y=-50,speed=4+Math.random()*4;
let f=setInterval(()=>{y+=speed;c.style.top=y+'px';if(y>innerHeight){clearInterval(f);c.remove();}},30);
c.onclick=e=>{
clearInterval(f);c.remove();
if(type==='💣'){score=Math.max(0,score-5);navigator.vibrate&&navigator.vibrate([200,50,200]);sound(90,0.5,'sawtooth',0.3);o.style.background='#7f1d1d';setTimeout(()=>o.style.background='linear-gradient(#111827,#312e81)',250);pop('💥 -5',e.clientX,e.clientY,'#f87171');}
else if(type==='⭐'){score+=5;sound(1320,0.25);setTimeout(()=>sound(1760,0.3),80);pop('+5',e.clientX,e.clientY,'#fde047');}
else{score++;sound(990,0.15);pop('+1',e.clientX,e.clientY,'#4ade80');}
sc.textContent=score;
};
},650);
let t=setInterval(()=>{time--;o.querySelector('#tm').textContent=time;if(time<=5&&time>0)sound(660,0.12);if(time<=0){clearInterval(t);clearInterval(s);sound(523,0.4);navigator.vibrate&&navigator.vibrate(300);alert('🏆 Game over! You collected '+score+' coins');o.remove();}},1000);
};
})();
