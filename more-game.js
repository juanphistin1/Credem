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
(function(){
  setInterval(function(){
    var btn=document.getElementById('coinsBtn');
    if(!btn) return;
    btn.style.display='none';

    document.querySelectorAll('#moreMenu button').forEach(function(el){
      if(el.textContent.includes('Coins') && !el.dataset.coinWired){
        el.dataset.coinWired='1';
        el.addEventListener('click',function(e){
          e.preventDefault();
          e.stopPropagation();
          var close=document.getElementById('moreClose');
          if(close) close.click();
          setTimeout(function(){ btn.click(); },100);
        },true);
      }
    });
  },500);
})();
(function(){
  setInterval(function(){
    document.querySelectorAll('button').forEach(function(el){
      if(el.textContent.trim()=='🪪 ID'){
        el.style.display='none';
      }
    });
  },500);
})();
(function(){
  setInterval(function(){
    var h=[...document.querySelectorAll('button')].find(x=>['☰','☰ More','More'].includes(x.textContent.trim()));
    var x=document.getElementById('moreClose');
    if(!h||!x||h.dataset.fixed)return;
    h.dataset.fixed='1';
    h.addEventListener('click',function(){h.style.display='none'});
    x.addEventListener('click',function(){h.style.display=''});
  },500);
})();
(function(){
  var KEY='credem_notes',query='';
  function load(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}}
  function save(n){localStorage.setItem(KEY,JSON.stringify(n))}
  function fmt(d){return new Date(d).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
  function badge(d){var x=new Date(d);return '<div style="background:#22c55e;color:#fff;border-radius:8px;padding:6px;text-align:center;min-width:52px"><div style="font-size:11px;font-weight:bold">'+x.toLocaleDateString('en-GB',{month:'short'}).toUpperCase()+'</div><div style="font-size:20px;font-weight:bold;line-height:1">'+x.getDate()+'</div><div style="font-size:11px">'+x.getFullYear()+'</div></div>'}
  function esc(s){return (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
  function list(pg){
    pg.innerHTML='<h3>📝 Personal Notes</h3><div style="background:#dcfce7;color:#166534;border:1px solid #22c55e;border-radius:10px;padding:10px 12px;margin:10px 0;font-size:14px">ℹ️ Saved on this phone only. Register to save permanently.</div><input id="noteSearch" placeholder="🔍 Search title, date or year" value="'+esc(query)+'" style="color:#111;background:#fff;width:100%;box-sizing:border-box;border:0;border-radius:20px;padding:13px 16px;margin:4px 0 8px;font-size:15px"><div id="noteList"></div><button id="noteAdd" style="position:fixed;right:20px;bottom:155px;width:58px;height:58px;border-radius:50%;border:0;background:#22c55e;color:#fff;font-size:30px;box-shadow:0 2px 10px #0006;z-index:9999">+</button>';
    function render(){
      var q=query.toLowerCase();
      var notes=load().sort((a,b)=>b.created_at-a.created_at).filter(n=>!q||(n.title+' '+n.body+' '+fmt(n.created_at)+' '+new Date(n.created_at).getFullYear()).toLowerCase().includes(q));
      document.getElementById('noteList').innerHTML=notes.length?notes.map(n=>'<div data-id="'+n.id+'" style="display:flex;gap:12px;background:#fff;color:#111;border-radius:12px;padding:10px;margin:10px 0;cursor:pointer">'+badge(n.created_at)+'<div style="overflow:hidden"><b>'+esc(n.title||'Untitled')+'</b><div style="color:#555;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc((n.body||'').split('\n')[0])+'</div></div></div>').join(''):'<p>'+(q?'No note found for "'+esc(query)+'"':'No notes yet. Tap + to write your first note.')+'</p>';
      pg.querySelectorAll('[data-id]').forEach(el=>el.onclick=()=>editor(pg,load().find(n=>n.id==el.dataset.id)));
    }
    document.getElementById('noteSearch').oninput=function(){query=this.value;render()};
    document.getElementById('noteAdd').onclick=()=>editor(pg,null);
    render();
  }
  function editor(pg,note){
    var now=note?note.created_at:Date.now();
    pg.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><button id="noteBack" style="background:none;border:0;color:#fff;font-size:22px">←</button><b>Write note</b><button id="noteSave" style="background:none;border:0;color:#22c55e;font-size:26px">✓</button></div><div style="background:#fff;color:#15803d;border-radius:10px;padding:13px;margin:12px 0;font-weight:bold">📅 '+fmt(now)+'</div><input id="noteTitle" placeholder="✏️ Add title" value="'+esc(note?note.title:'')+'" style="color:#111;background:#fff;width:100%;box-sizing:border-box;border:0;border-radius:10px;padding:14px;margin-bottom:12px;font-size:16px"><textarea id="noteBody" placeholder="Start typing here" style="color:#111;width:100%;box-sizing:border-box;height:55vh;border:0;border-radius:10px;padding:14px;font-size:16px;line-height:28px;background:repeating-linear-gradient(#fff,#fff 27px,#d1d5db 28px)">'+esc(note?note.body:'')+'</textarea>'+(note?'<button id="noteDel" style="margin-top:12px;background:#dc2626;color:#fff;border:0;border-radius:20px;padding:10px 18px">Delete note</button>':'');
    document.getElementById('noteBack').onclick=()=>list(pg);
    document.getElementById('noteSave').onclick=function(){
      var t=document.getElementById('noteTitle').value.trim(),b=document.getElementById('noteBody').value.trim();
      if(!t&&!b){alert('Note is empty');return}
      var notes=load();
      if(note){var i=notes.findIndex(n=>n.id==note.id);notes[i].title=t;notes[i].body=b;notes[i].updated_at=Date.now();notes[i].synced=false}
      else notes.push({id:Date.now(),title:t,body:b,created_at:now,updated_at:now,synced:false});
      save(notes);list(pg);
    };
    var del=document.getElementById('noteDel');
    if(del)del.onclick=function(){if(confirm('Delete this note?')){save(load().filter(n=>n.id!=note.id));list(pg)}};
  }
  setInterval(function(){
    var m=document.getElementById('moreMenu'),pg=document.getElementById('morePage');
    if(!m||!pg||document.getElementById('notesBtn'))return;
    var b=document.createElement('button');
    b.id='notesBtn';b.textContent='📝 Personal Notes';
    b.style.cssText='display:block;width:100%;text-align:left;padding:16px;margin:10px 0;border:1px solid #2a3644;border-radius:12px;background:#151d26;color:#fff;font-size:16px';
    b.onclick=function(){
      m.style.display='none';pg.style.display='block';
      var back=[...document.querySelectorAll('button')].find(x=>x.textContent.includes('Back'));
      if(back)back.style.display='block';
      list(pg);
    };
    m.appendChild(b);
  },500);
})();
/* Personal Notes Supabase sync */
(function(){
  var KEY='credem_notes', busy=false, timer=null, NK=null;
  function uid(){
    try{
      var x=JSON.parse(localStorage.getItem('credemIdentity')||'null');
      return x&&x.id?String(x.id):null;
    }catch(e){return null;}
  }
  function nb64(a){var s='';a.forEach(function(b){s+=String.fromCharCode(b)});return btoa(s)}
  function unb64(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0)})}
  async function notesKey(){
    if(NK)return NK;
    try{
      var x=JSON.parse(localStorage.getItem('credemIdentity')||'{}');
      var w=Array.isArray(x.words)?x.words.join(' '):String(x.words||'');
      if(!w&&typeof identity!=='undefined'&&identity.words)
        w=Array.isArray(identity.words)?identity.words.join(' '):String(identity.words);
      if(!w)return null;
      var buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('credem-notes:'+w.toLowerCase().trim()));
      NK=new Uint8Array(buf);return NK;
    }catch(e){return null}
  }
  function encNote(s){
    if(!NK||!s)return s||'';
    var nonce=nacl.randomBytes(24);
    var box=nacl.secretbox(new TextEncoder().encode(s),nonce,NK);
    return 'enc1:'+nb64(nonce)+':'+nb64(box);
  }
  function decNote(s){
    if(!s||String(s).indexOf('enc1:')!==0)return s||'';
    if(!NK)return '';
    try{
      var p=String(s).split(':');
      var out=nacl.secretbox.open(unb64(p[2]),unb64(p[1]),NK);
      return out?new TextDecoder().decode(out):'';
    }catch(e){return ''}
  }
  function local(){
    try{return JSON.parse(localStorage.getItem(KEY)||'[]');}
    catch(e){return [];}
  }
  function row(n,u){
    return {
      id:String(n.id), user_id:u,
      title:encNote(n.title), body:encNote(n.body),
      created_at:n.created_at||n.id,
      updated_at:n.updated_at||n.created_at||n.id,
      deleted:false
    };
  }
  async function push(oldNotes,newNotes){
    var u=uid();
    if(!u||typeof db==='undefined')return;
    if(!await notesKey())return;
    try{
      if(newNotes.length)
        await db.from('personal_notes')
          .upsert(newNotes.map(function(n){return row(n,u);}));
      var gone=oldNotes.filter(function(o){
        return !newNotes.some(function(n){return String(n.id)===String(o.id);});
      });
      for(var i=0;i<gone.length;i++){
        await db.from('personal_notes')
          .update({deleted:true,title:'',body:'',updated_at:Date.now()})
          .eq('id',String(gone[i].id)).eq('user_id',u);
      }
    }catch(e){}
  }
  async function pull(){
    var u=uid();
    if(!u||typeof db==='undefined'||busy)return;
    busy=true;
    await notesKey();
    try{
      var r=await db.from('personal_notes').select('*').eq('user_id',u);
      if(r.error)throw r.error;
      if(!NK&&(r.data||[]).some(function(x){return String(x.title||'').indexOf('enc1:')===0||String(x.body||'').indexOf('enc1:')===0})){busy=false;return;}
      (r.data||[]).forEach(function(x){x.title=decNote(x.title);x.body=decNote(x.body);});
      var notes=local(), changed=false;
      (r.data||[]).forEach(function(c){
        var i=notes.findIndex(function(n){return String(n.id)===String(c.id);});
        if(c.deleted){
          if(i>-1){notes.splice(i,1);changed=true;}
        }else if(i===-1){
          notes.push({id:isNaN(+c.id)?c.id:+c.id,title:c.title,body:c.body,
            created_at:+c.created_at,updated_at:+c.updated_at});
          changed=true;
        }else if((+c.updated_at)>(notes[i].updated_at||notes[i].created_at||0)){
          notes[i].title=c.title;notes[i].body=c.body;
          notes[i].updated_at=+c.updated_at;changed=true;
        }
      });
      if(changed){
        origSet.call(localStorage,KEY,JSON.stringify(notes));
        var s=document.getElementById('noteSearch');
        if(s)s.dispatchEvent(new Event('input'));
      }
      push([],notes);
    }catch(e){}
    busy=false;
  }
  var origSet=localStorage.setItem;
  localStorage.setItem=function(k,v){
    var old=(k===KEY)?local():null;
    origSet.apply(localStorage,arguments);
    if(k===KEY&&old){
      clearTimeout(timer);
      timer=setTimeout(function(){
        try{push(old,JSON.parse(v||'[]'));}catch(e){}
      },400);
    }
  };
  setTimeout(pull,1500);
  document.addEventListener('visibilitychange',function(){
    if(!document.hidden)pull();
  });
})();
