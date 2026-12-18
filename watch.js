'use strict';
(() => {
 const get=id=>document.getElementById(id);
 const labels={calls:'呼出',courts:'コート進行',next:'次の試合',schedule:'時刻表',results:'試合結果',draws:'対戦表',standings:'リーグ順位',bracket:'トーナメント'};
 const hints={next:'各コートの次の予定です。実際の呼出をご確認ください。',standings:'途中経過を含みます。順位は変更される場合があります。',schedule:'時刻は目安です。実際の呼出をご確認ください。'};
 let data,tag,selected,shown,timer,controller,expiry;
 const pad=n=>String(n).padStart(2,'0');
 const clock=n=>n?pad(Math.floor(n/60))+':'+pad(n%60):'時刻未定';
 const points=games=>games.map(g=>g.join('–')).join(' / ');
 function line(row){
  const li=document.createElement('li');
  const small=document.createElement('small'),strong=document.createElement('strong'),span=document.createElement('span');
  const area=['種目'+row.event,row.stage&&'第'+row.stage+'ステージ',row.group&&row.group+'組',row.round&&row.round+'回戦',row.match&&'試合'+row.match].filter(Boolean);
  small.textContent=area.join(' ・ ');
  strong.textContent='出場番号 '+(row.left||'未定')+' vs '+(row.right||'未定');
  const court=row.court?row.court+'コート':'コート未定';
  switch(selected){
   case 'calls':span.textContent=court+'へお集まりください';break;
   case 'courts':span.textContent=court+(row.playing?' 試合中':' 呼出中');break;
   case 'schedule':case 'next':span.textContent=[row.day,clock(row.time),court].join(' ');break;
   case 'standings':
    strong.textContent=row.rank+'位'+(row.tied?'（同順位）':'')+'　出場番号 '+row.entry;
    span.textContent=row.played+'戦 '+row.wins+'勝 '+(row.played-row.wins-row.draws)+'敗 '+row.draws+'分';break;
   case 'bracket':
    if(row.bye)strong.textContent='出場番号 '+row.winner+'　不戦通過';
    else span.textContent=row.winner?'勝者 '+row.winner:'未確定';break;
   case 'results':{
    const details=row.legs.length?'区間 '+points(row.legs):row.rubbers.map((g,i)=>g.length?'第'+(i+1)+'試合 '+points(g):'').filter(Boolean).join('　');
    span.textContent=[row.draw?'引分け':'勝者 '+row.winner,row.walkover?'棄権等':points(row.games),details].filter(Boolean).join('　');break;
   }
  }
  li.append(small,strong,span);return li;
 }
 function render(){
  if(!data)return;
  const entry=get('entry').value.trim();
  const rows=(data[selected]||[]).filter(r=>!entry||[r.entry,r.left,r.right].includes(Number(entry))&&Number(entry)>0);
  get('heading').textContent=selected?labels[selected]+'（'+rows.length+'件）':'';
  get('hint').textContent=selected?(rows.length?(hints[selected]||'出場番号は種目ごとに異なります。'):'該当する情報はありません。'):'';
  get('rows').replaceChildren(...rows.slice(0,shown).map(line));
  get('more').hidden=rows.length<=shown;
 }
 function display(){
  get('name').textContent=data.info?.title||'大会速報';
  get('date').textContent=data.info?.date||'';
  const sections=Object.keys(labels).filter(key=>Array.isArray(data[key]));
  if(!sections.includes(selected)){selected=sections[0];shown=50;}
  get('sections').replaceChildren(...sections.map(key=>{
   const b=document.createElement('button');b.type='button';b.textContent=labels[key];
   b.setAttribute('aria-pressed',String(key===selected));
   b.onclick=()=>{selected=key;shown=50;display();get('sections').children[sections.indexOf(key)].focus({preventScroll:true});};
   return b;
  }));
  get('filter').hidden=!selected;
  get('content').hidden=false;
  render();
 }
 function clear(text){
  clearTimeout(expiry);
  data=tag=undefined;
  get('content').hidden=true;
  for(const id of ['name','date','sections','heading','hint','rows'])get(id).replaceChildren();
  get('status').textContent=text;
 }
 function pause(){
  clearTimeout(timer);controller?.abort();controller=null;
  clear('公開状況を確認中…');
 }
 async function load(){
  if(document.hidden||controller)return;
  clearTimeout(timer);
  const id=location.hash.slice(1);
  if(!/^[A-Za-z0-9_-]{1,128}$/.test(id))return clear('閲覧用リンクをご確認ください。');
  const request=controller=new AbortController();
  const timeout=setTimeout(()=>request.abort(),5000);
  try{
   const r=await fetch('/api/watch/'+id,{signal:request.signal,cache:'no-store',credentials:'omit',redirect:'error',headers:tag?{'If-None-Match':tag}:{}});
   if(controller!==request)return;
   if(r.status===404||r.status===403)return clear('現在は公開されていません。');
   if(r.ok){
    const body=await r.json();
    if(controller!==request||request.signal.aborted)return;
    data=body;tag=r.headers.get('etag');display();
   }else if(r.status!==304||!data)throw Error();
   get('status').textContent='最終確認 '+new Date().toLocaleTimeString('ja-JP')+' ・ 自動更新中';
   clearTimeout(expiry);expiry=setTimeout(()=>clear('再確認中…'),16000);
  }catch{
   if(controller===request)clear('通信できません。自動で再確認します。');
  }finally{
   clearTimeout(timeout);
   if(controller===request){controller=null;timer=setTimeout(load,10000);}
  }
 }
 get('entry').oninput=()=>{shown=50;render();};
 get('more').onclick=()=>{shown+=50;render();};
 get('refresh').onclick=load;
 addEventListener('hashchange',()=>{pause();get('entry').value='';load();});
 addEventListener('pagehide',pause);
 addEventListener('pageshow',load);
 addEventListener('offline',()=>{pause();clear('オフラインのため表示を停止しました。');});
 addEventListener('online',load);
 document.addEventListener('visibilitychange',()=>document.hidden?pause():load());
 load();
})();
