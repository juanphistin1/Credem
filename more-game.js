(function(){
  var menu=document.getElementById('moreMenu');
  if(!menu) return;
  function addGame(id,text,bg,color,find){
    if(document.getElementById(id)) return;
    var b=document.createElement('button');
    b.id=id;
    b.textContent=text;
    b.style.cssText='display:block;width:100%;padding:14px;margin:8px 0;border:0;border-radius:12px;font-weight:bold;font-size:16px;background:'+bg+';color:'+color;
    b.onclick=function(){
      var all=document.querySelectorAll('button');
      for(var i=0;i<all.length;i++){
        if(all[i].id!==id && all[i].textContent.indexOf(find)>-1){ all[i].click(); return; }
      }
      alert(text+' page no found yet');
    };
    menu.appendChild(b);
  }
  addGame('moreMemory','🧠 Memory Match','#7c3aed','#fff','Memory Match');
  addGame('moreWhot','🇳🇬 Naija Whot','#16a34a','#fff','Whot');
})();
