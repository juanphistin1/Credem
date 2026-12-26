function openFallingCoins(){
  let old=document.getElementById('coinGame');
  if(old)old.remove();
  let box=document.createElement('div');
  box.id='coinGame';
  box.style.cssText='position:fixed;inset:0;z-index:10003;background:#111;color:white;text-align:center;font-family:sans-serif';
  box.innerHTML=`
    <h2>🪙 Falling Coins</h2>
    <p>Score: <b id="coinScore">0</b> | Time: <b id="coinTime">30</b></p>
    <button id="coinStart" style="padding:12px 20px;background:gold;border:0;border-radius:10px;font-weight:bold">Start</button>
    <button id="coinClose" style="padding:12px 20px;border:0;border-radius:10px">Close</button>
    <div id="coinArea" style="position:relative;height:72vh;overflow:hidden;touch-action:none">
      <div id="basket" style="position:absolute;bottom:10px;left:45%;font-size:55px">🧺</div>
    </div>`;
  document.body.appendChild(box);

  let score=0,time=30,spawn,timer;
  let area=document.getElementById('coinArea');
  let basket=document.getElementById('basket');

  area.onpointermove=e=>{
    let r=area.getBoundingClientRect();
    let x=e.clientX-r.left-30;
    basket.style.left=Math.max(0,Math.min(x,r.width-60))+'px';
  };

  document.getElementById('coinClose').onclick=()=>{
    clearInterval(spawn);clearInterval(timer);box.remove();
  };

  document.getElementById('coinStart').onclick=()=>{
    score=0;time=30;
    document.getElementById('coinScore').textContent=0;
    document.getElementById('coinTime').textContent=30;
    clearInterval(spawn);clearInterval(timer);

    spawn=setInterval(()=>{
      let r=Math.random();
      let item=document.createElement('div');
      item.textContent=r<0.15?'⭐':r<0.3?'💣':'🪙';
      item.dataset.value=r<0.15?5:r<0.3?-3:1;
      item.style.cssText='position:absolute;top:-40px;font-size:40px;left:'+(Math.random()*85)+'%';
      area.appendChild(item);
      let y=-40;
      let fall=setInterval(()=>{
        y+=6;item.style.top=y+'px';
        let a=item.getBoundingClientRect(),b=basket.getBoundingClientRect();
        if(a.bottom>=b.top&&a.left<b.right&&a.right>b.left){
          score+=Number(item.dataset.value);
          document.getElementById('coinScore').textContent=score;
          clearInterval(fall);item.remove();
        }
        if(y>area.clientHeight){clearInterval(fall);item.remove();}
      },30);
    },700);

    timer=setInterval(()=>{
      time--;document.getElementById('coinTime').textContent=time;
      if(time<=0){clearInterval(spawn);clearInterval(timer);alert('Game over! Score: '+score);}
    },1000);
  };
}
setInterval(()=>{
  if(document.getElementById('fallingCoinsBtn'))return;
let games=[...document.querySelectorAll('div')].filter(d=>d.textContent.trim().endsWith('Games')).sort((a,b)=>a.textContent.length-b.textContent.length)[0];
if(!games)return;
let btn=document.createElement('button');
btn.id='fallingCoinsBtn';
btn.textContent='🪙 Falling Coins';
btn.style.cssText='display:block;width:100%;margin-top:12px;background:#16a34a;color:#fff;border:0;border-radius:12px;padding:16px;font-weight:bold;text-align:left';
btn.onclick=openFallingCoins;
games.after(btn);
},500);
