(function(){
if(document.getElementById('coinsBtn'))return;
let b=document.createElement('button');
b.id='coinsBtn';b.textContent='🪙 Coins';
b.style.cssText='position:fixed;left:16px;bottom:150px;width:auto!important;z-index:9999;background:#7c3aed;color:#fff;border:0;border-radius:999px;padding:10px 18px;font-size:16px;font-weight:bold';
document.body.appendChild(b);
function sound(f,d,type='sine',v=0.15){try{let a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.value=v;o.connect(g);g.connect(a.destination);o.start();g.gain.exponentialRampToValueAtTime(0.001,a.currentTime+d);o.stop(a.currentTime+d);}catch(e){}}
b.onclick=function(){
let score=0,time=30,bx=innerWidth/2;
let best=+localStorage.getItem('coinsBest')||0;
let o=document.createElement('div');
o.style.cssText='position:fixed;inset:0;z-index:10000;background:linear-gradient(#111827,#312e81);color:#fff;overflow:hidden;font-family:sans-serif;touch-action:none';
o.innerHTML='<div style="padding:20px;font-size:22px;font-weight:bold">🪙 <span id="sc">0</span> &nbsp; ⏱ <span id="tm">30</span>s <button id="cl" style="float:right;width:auto!important;font-size:20px;border-radius:50%">✕</button></div><p style="text-align:center">Move finger to move 🧺 &nbsp; Catch 🪙⭐ Avoid 💣<br>🏆 Best: '+best+'</p>';
document.body.appendChild(o);
let sc=o.querySelector('#sc');
let basket=document.createElement('div');basket.textContent='🧺';
basket.style.cssText='position:absolute;bottom:30px;font-size:64px;transform:translateX(-50%);left:'+bx+'px';
o.appendChild(basket);
function move(x){bx=Math.max(40,Math.min(innerWidth-40,x));basket.style.left=bx+'px';}
o.addEventListener('touchmove',e=>move(e.touches[0].clientX),{passive:true});
o.addEventListener('mousemove',e=>move(e.clientX));
o.querySelector('#cl').onclick=()=>{clearInterval(t);clearInterval(s);o.remove();};
let s=setInterval(()=>{
let r=Math.random(),type=r<0.25?'💣':r<0.35?'⭐':'🪙';
let c=document.createElement('div');c.textContent=type;
let x=30+Math.random()*(innerWidth-60);
c.style.cssText='position:absolute;top:-50px;font-size:42px;left:'+x+'px';
o.appendChild(c);
let y=-50,speed=4+Math.random()*4;
let f=setInterval(()=>{
y+=speed;c.style.top=y+'px';
if(y>innerHeight-110&&y<innerHeight-40&&Math.abs(x+20-bx)<55){
clearInterval(f);c.remove();
if(type==='💣'){score=Math.max(0,score-5);navigator.vibrate&&navigator.vibrate([200,50,200]);sound(90,0.5,'sawtooth',0.3);o.style.background='#7f1d1d';setTimeout(()=>o.style.background='linear-gradient(#111827,#312e81)',250);}
else if(type==='⭐'){score+=5;sound(1320,0.25);}
else{score++;sound(990,0.15);}
sc.textContent=score;
}
if(y>innerHeight){clearInterval(f);c.remove();}
},30);
},650);
let t=setInterval(()=>{time--;o.querySelector('#tm').textContent=time;if(time<=5&&time>0)sound(660,0.12);if(time<=0){clearInterval(t);clearInterval(s);sound(523,0.4);navigator.vibrate&&navigator.vibrate(300);if(score>best){best=score;localStorage.setItem('coinsBest',best);alert('🎉 New Best! '+best+' coins');}else alert('🏆 Game over! '+score+' coins\nBest: '+best);o.remove();}},1000);
};
})();
