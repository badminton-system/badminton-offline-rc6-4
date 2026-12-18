import {readBridge,writeBridge,clearBridge} from './bridge.js';
// All authority and revision checks are repeated by the server. This page never posts
// the local tournament except when its owner explicitly chooses to create a room.
const $=id=>document.getElementById(id);
const node=(tag,text='',id='')=>{
 const n=document.createElement(tag);
 n.textContent=text;
 if(id)n.id=id;
 return n;
};
const button=(text,action,id='',light=false)=>{
 const b=node('button',text,id);
 if(light)b.className='light';
 b.onclick=action;
 return b;
};
const input=(id,value='',type='text')=>Object.assign(node('input','',id),{type,value,autocomplete:'off'});
const select=(id,options,value)=>{
 const s=node('select','',id);
 for(const [key,label] of options)s.add(new Option(label,key));
 if(value!=null)s.value=String(value);
 return s;
};
const labeled=(text,control)=>{
 const label=node('label',text);
 label.append(control);
 return label;
};
const actions=(...items)=>{
 const bar=node('div');
 bar.className='actions';
 bar.append(...items);
 return bar;
};
const say=(text,ok=false)=>{
 $('message').textContent=text;
 $('message').className=ok?'success':'';
};
const fields={info:'大会名・開催日',draws:'対戦表',results:'試合結果',standings:'リーグ順位',bracket:'トーナメント',schedule:'時刻表',courts:'コート進行',calls:'呼出',next:'次の試合'};
for(const [key,label] of Object.entries(fields)){
 const item=node('label');
 item.append(input('',key,'checkbox'),label);
 $('fields').append(item);
}
const checks=[...$('fields').querySelectorAll('input')];
const status={waiting:'待機',called:'呼出中',playing:'試合中',completed:'終了',bye:'不戦'};
let room,auth,draft,pending,source,revoked=false,writing=false,reading=false,fieldEdit=false,limit=40;
let events,entries,byId,players;
const stateKey='bdmt-online-v1';
function persist(){
 try{
  sessionStorage.setItem(stateKey,JSON.stringify({auth,draft,pending}));
  $('draft').textContent=draft?'入力内容はこのタブに一時保存中です。タブを閉じる前に確定してください。':'';
  return true;
 }catch{
  say('タブの保存領域が不足しています。未確定の内容を控え、ページを閉じないでください。');
  $('draft').textContent='下書きを端末に保存できません。';
  return false;
 }
}
const memberName=id=>entries.get(id)?.name||'未定';
const name=m=>memberName(m.left)+' 対 '+memberName(m.right);
const gameText=games=>games?.map(pair=>pair.join('−')).join(' / ')||'';
function summary(m){
 const score=m.relayProgress?gameText([...m.relayProgress.completed,...m.relayProgress.draft?[m.relayProgress.draft]:[]]):
  m.rubbers?.length?m.rubbers.map((r,i)=>(i+1)+'本目 '+(gameText(r.games)||'―')).join(' ・ '):gameText(m.games);
 const result=m.winner?'勝者 '+memberName(m.winner):m.draw?'引き分け':'';
 return [status[m.status],m.court?'第'+m.court+'コート':'コート未定',score,result].filter(Boolean).join('　');
}
function list(){
 const q=$('search').value.trim().toLowerCase(),filter=$('filter').value;
 const matches=room.tournament.matches.filter(m=>m.status!=='bye'&&(!filter||m.status===filter)&&
  (!q||[m.number,m.displayNumber,events.get(m.eventId)?.name,name(m)].join(' ').toLowerCase().includes(q)));
 $('count').textContent=matches.length+' 試合';
 $('matches').replaceChildren();
 for(const m of matches.slice(0,limit)){
  const b=button('',()=>openMatch(m.id));
  b.dataset.match=m.id;
  const clock=m.time?String(Math.floor(m.time/60)).padStart(2,'0')+':'+String(m.time%60).padStart(2,'0'):'';
  b.append(node('strong',[m.displayNumber||m.number,events.get(m.eventId)?.name,m.scheduledDate,clock].filter(Boolean).join('　')),name(m),node('div',summary(m)));
  $('matches').append(b);
 }
 $('more').hidden=matches.length<=limit;
}
$('search').oninput=$('filter').onchange=()=>{limit=40;list();};
$('more').onclick=()=>{limit+=40;list();};
function owner(){
 const live=room.fields?.length>0;
 $('visibility').textContent=live?'公開中':'非公開';
 $('roomId').value=room.roomId;
 $('code').value=room.code;
 if(!fieldEdit)for(const c of checks)c.checked=room.fields?.includes(c.value)||false;
 $('publicLink').hidden=$('stop').hidden=!live;
 $('publicLink').href=live?'./watch.html#'+encodeURIComponent(room.publicId):'';
 $('publicLink').textContent=live?$('publicLink').href:'';
 const stage=$('stage'),selected=stage.value;
 stage.replaceChildren();
 for(const s of room.tournament.stages.filter(s=>s.kind==='league')){
  stage.add(new Option(events.get(s.eventId).name+' ・ '+s.name,s.id,false,s.id===selected));
 }
}
$('fields').onchange=()=>{fieldEdit=true;};
function display(data){
 if(!data.unchanged){
  room=data;
  const t=room.tournament;
  events=new Map(t.events.map(e=>[e.id,e]));
  entries=new Map(t.events.flatMap(e=>e.entries.map(p=>[p.id,p])));
  byId=new Map(t.matches.map(m=>[m.id,m]));
  players=new Map(t.roster?.map(p=>[p.id,p.name]));
  $('login').hidden=true;
  $('room').hidden=false;
  $('title').textContent=t.name;
  $('manage').hidden=room.role!=='owner';
  if(room.role==='owner')owner();
  list();
  if(draft&&$('editor').hidden)openMatch(draft.id,true);
  updateEditor();
 }
 $('sync').textContent=(room.role==='owner'?'主催者':'参加者')+' ・ 同期済み #'+room.revision+' ・ '+new Date().toLocaleTimeString('ja-JP');
}
async function request(path,body){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),18000);
 try{
  const response=await fetch('./api/'+path,{method:'POST',cache:'no-store',credentials:'omit',redirect:'error',
   headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:controller.signal});
  const result=await response.json();
  if(!response.ok){
   const reason={403:'権限またはコードを確認してください。',413:'データ容量の上限を超えています。',422:'操作を確定できません。得点・進行条件・訂正理由をご確認ください。',429:'接続が集中しています。1分後にお試しください。'};
   throw Object.assign(Error(reason[response.status]||'処理に失敗しました。'),{status:response.status});
  }
  return result;
 }finally{clearTimeout(timer);}
}
async function login(path,data){
 if(writing||auth)return;
 writing=true;
 try{
  if(!isSecureContext)throw Error('HTTPS で接続してください。');
  say('接続しています…');
  const result=await request(path,data);
  auth={roomId:result.roomId,token:result.token};
  $('secret').value=$('joinCode').value='';
  await clearBridge('bdmt-source');
  display(result);
  if(persist())say('接続しました。',true);
 }catch(e){say(e.status||!isSecureContext?e.message:'共同運営サーバーに接続できません。接続先と通信状態を確認してください。');}
 finally{writing=false;}
}
$('enter').onsubmit=e=>{e.preventDefault();login('join',{code:$('joinCode').value.trim()});};
$('create').onclick=()=>{
 if(source&&confirm('名簿を含む「'+source.name+'」を '+location.host+' へ送信します。同じ大会がある場合はサーバー側の内容を再開します。'))login('create',{secret:$('secret').value,tournament:source});
};
$('recover').onclick=()=>login('recover',{secret:$('secret').value,roomId:$('recoverId').value.trim()});
$('logout').onclick=async()=>{
 if(writing||!confirm('このタブの運営権限と下書きを消去して退出します。観客への公開は継続します。'))return;
 draft=pending=auth=null;
 sessionStorage.removeItem(stateKey);
 if(location.hash!=='#bdmt-create'||!source)await clearBridge('bdmt-source');
 location.replace('./online.html');
};
function disconnected(e){
 if(e.status===403){
  revoked=true;
  $('manage').hidden=true;
  $('refresh').disabled=true;
  $('entry').disabled=true;
  $('list').hidden=true;
  $('retry').hidden=true;
  $('close').disabled=true;
 }
 $('sync').textContent=e.status===403?'参加権限がありません。退出後、新しいコードで参加してください。':'通信を確認中 ・ 自動再接続します';
 if(e.status===403&&$('room').hidden){
  $('room').hidden=false;
  $('list').hidden=$('login').hidden=true;
 }
}
async function refresh(){
 if(!auth||revoked||writing||reading)return;
 reading=true;
 const saved=auth;
 try{
  const data=await request('state',{...auth,revision:room?.revision});
  if(auth===saved&&!writing&&(!room||data.revision>=room.revision))display(data);
 }catch(e){if(!writing)disconnected(e);}
 finally{reading=false;}
}
$('refresh').onclick=refresh;
function mutate(action,command){
 if(revoked)return;
 if(pending||writing)return say('前の送信結果を確認してから操作してください。');
 pending={operationId:crypto.randomUUID(),action,command,expectedRevision:command.matchId?draft.revision:room.revision};
 if(!persist()){pending=null;return;}
 transmit();
}
function pendingState(){
 $('retry').hidden=revoked||!pending||writing;
 $('entry').disabled=revoked||!!pending||!$('review').hidden;
 $('close').disabled=revoked||!!pending;
 $('restart').disabled=revoked||!!pending;
}
async function transmit(){
 if(writing||!pending)return;
 writing=true;
 pendingState();
 say('送信中…');
 let data;
 try{
  data=await request('mutate',{...auth,...pending});
 }catch(e){
  if(e.status>=400&&e.status<500){
   if(e.status===403)disconnected(e);
   if(e.status===409&&draft&&pending.command.matchId){
    draft.stale=true;
    updateEditor();
   }
   pending=null;
   persist();
   say(e.status===409?'更新が競合しました。最新の確定内容を確認してください。入力は保持しています。':e.message);
  }else{
   disconnected(e);
   say('確定を確認できません。接続回復後に同じ操作を再送してください。');
  }
 }finally{writing=false;}
 if(data){
  const {action,command}=pending;
  pending=null;
  if(action==='publish')fieldEdit=false;
  if(action==='score')clearEditor();
  if(action==='progress'&&draft&&!data.replay){
   const updated=data.tournament.matches.find(m=>m.id===command.matchId);
   if(updated&&JSON.stringify({...draft.base,status:updated.status,court:updated.court})===JSON.stringify(basis(updated))){
    draft.revision=data.revision;
    draft.base=basis(updated);
   }
  }
  display(data);
  if(action==='progress'&&draft&&$('review').hidden)openMatch(draft.id,true);
  say('サーバーで確定しました。',true);
  persist();
 }else if(!pending)refresh();
 pendingState();
}
$('retry').onclick=transmit;
$('publish').onclick=()=>{
 const selected=checks.filter(c=>c.checked).map(c=>c.value);
 if(!selected.length)return say('公開項目を選んでください。');
 if(confirm('次の情報を観客に公開します。\n'+selected.map(k=>fields[k]).join('、')))mutate('publish',{fields:selected});
};
$('stop').onclick=()=>mutate('publish',{fields:[]});
$('rotate').onclick=()=>{if(confirm('現在の参加者は全員アクセスできなくなります。'))mutate('membership',{});};
$('promote').onclick=()=>{if(confirm('確定済みの予選結果で決勝を生成します。'))mutate('structure',{kind:'promote',stageId:$('stage').value,format:$('format').value,top:Number($('top').value),byRank:$('byRank').checked});};
$('remove').onclick=()=>{if(confirm('選択した予選の決勝を取り消します。'))mutate('structure',{kind:'remove',stageId:$('stage').value,reason:$('removeReason').value});};
$('backup').onclick=async()=>{
 if(pending||draft?.dirty)return say('先に未確定の入力を確認してください。');
 try{
  const data=await request('state',auth);
  await writeBridge('bdmt-return',JSON.stringify(data.tournament));
  location.assign('./#bdmt-return');
 }catch{say('最新版の取得または一時保存ができません。通信と空き容量を確認してください。');}
};

function basis(m){
 return {status:m.status,court:m.court,left:m.left,right:m.right,games:m.games,rubbers:m.rubbers,
  relayProgress:m.relayProgress,winner:m.winner,decision:m.decision};
}
function clearEditor(){
 draft=null;
 $('editor').hidden=true;
 $('list').hidden=false;
 $('entry').replaceChildren();
 persist();
}
function updateEditor(){
 if(!draft)return;
 const m=byId.get(draft.id);
 $('latest').textContent=m?'最新の確定内容　'+name(m)+' ・ '+summary(m):'この試合は既に取り消されました。';
 $('review').hidden=!draft.stale&&!!m&&JSON.stringify(basis(m))===JSON.stringify(draft.base);
 pendingState();
}
$('restart').onclick=()=>{
 if(!confirm('入力途中の内容を破棄して、最新の確定内容からやり直しますか？'))return;
 const id=draft.id;
 clearEditor();
 if(byId.has(id))openMatch(id);
};
$('close').onclick=()=>{
 if(draft.dirty&&!confirm('下書きを破棄して一覧に戻りますか？'))return;
 clearEditor();
};
$('entry').oninput=e=>{
 if(!draft||!e.target.id)return;
 draft.values[e.target.id]=e.target.value;
 draft.dirty=true;
 persist();
};
function openMatch(id,restore=false){
 if(pending&&!restore)return say('送信結果を先に確認してください。');
 const m=byId.get(id);
 if(!restore){
  draft={id,revision:room.revision,base:basis(m),values:{},eventId:m.eventId,number:m.displayNumber||m.number};
  say('');
  persist();
 }
 $('manage').open=false;
 $('list').hidden=true;
 $('editor').hidden=false;
 $('editor').scrollIntoView({block:'start'});
 const base=draft.base,e=events.get(draft.eventId),form=$('entry');
 form.replaceChildren();
 $('pair').textContent=draft.number+'　'+name(base);
 const score=(kind,command={})=>{
  const reason=$('reason').value.trim();
  if(['walkover','cancel','rewind','decide','representative'].includes(kind)||kind==='score'&&base.status==='completed'){
   if(!reason)return say('訂正・取消・判定の理由を入力してください。');
   if(!confirm('この操作を確定しますか？'))return;
  }
  mutate('score',{matchId:id,kind,...command,reason});
 };
 const progress=kind=>mutate('progress',{kind,matchId:id,...kind==='court'?{court:Number($('court').value)}:{}});
 if(!e||!base.left||!base.right){
  form.append('対戦相手が確定するまでお待ちください。');
  updateEditor();
  return;
 }
 if(base.status!=='completed'){
  const bar=actions();
  if(base.status==='waiting'){
   const court=input('court',base.court,'number');
   court.min='0';
   court.inputMode='numeric';
   form.append(labeled('コート（0 は未割当）',court));
   bar.append(button('割当を保存',()=>progress('court'),'assign',true),button('呼出',()=>progress('call'),'call'));
  }
  if(base.status==='called')bar.append(button('試合開始',()=>progress('start'),'start'),button('呼出取消',()=>progress('uncall'),'uncall',true));
  form.append(bar);
 }
 const reason=input('reason');
 reason.maxLength=1000;
 form.append(labeled('訂正・取消・判定時の理由',reason));
 if(e.type==='team'&&base.status==='waiting'&&!base.rubbers?.some(r=>r.games.length)){
  const order=node('details');
  order.open=!base.rubbers?.length;
  order.append(node('summary','オーダー'));
  const sizes=e.team?.orderSizes||base.rubbers?.map(r=>r.left.length)||[1,1,1];
  const rows=sizes.map((size,i)=>{
   order.append(node('h3',(i+1)+'本目'));
   const row=node('div'),controls={left:[],right:[]};
   row.className='scores';
   for(const side of ['left','right']){
    const col=node('div',memberName(base[side]));
    const opts=entries.get(base[side]).players.filter(p=>!p.startsWith('TEAM-PENDING-')).map(p=>[p,players.get(p)||p]);
    for(let j=0;j<size;j++){
     const item=select('order'+i+side+j,[['','選手を選択'],...opts],base.rubbers?.[i]?.[side][j]);
     item.setAttribute('aria-label',(i+1)+'本目 '+memberName(base[side])+' '+(j+1)+'人目');
     col.append(item);
     controls[side].push(item);
    }
    row.append(col);
   }
   order.append(row);
   return controls;
  });
  order.append(button('オーダー確定',()=>score('order',{orders:rows.map(r=>({left:r.left.map(s=>s.value),right:r.right.map(s=>s.value)}))}),'order'));
  form.append(order);
 }
 function games(parent,count,initial,prefix=''){
  const rows=[];
  for(let i=0;i<count;i++){
   const row=node('div');
   row.className='scores';
   const controls=['L','R'].map((side,j)=>{
    const n=input(prefix+'g'+i+side,initial[i]?.[j]??'','number');
    n.inputMode=e.handicap?'decimal':'numeric';
    n.min='-99';n.max='199';
    n.setAttribute('aria-label',(i+1)+'ゲーム '+memberName(j?base.right:base.left));
    return n;
   });
   row.append(controls[0],'−',controls[1]);
   parent.append(row);
   rows.push(controls);
  }
  return action=>{
   const result=[];
   for(const [i,pair] of rows.entries()){
    if(pair.every(n=>n.value===''))continue;
    if(i!==result.length||pair.some(n=>n.value===''||!n.checkValidity()))return say('上から順に左右の得点を入力してください。');
    result.push(pair.map(n=>Number(n.value)));
   }
   if(!result.length)return say('得点を入力してください。');
   action(result);
  };
 }
 if(e.relay&&base.rubbers?.length){
  const completed=base.relayProgress?.completed.length||0;
  if(completed<e.relay.targets.length){
   form.append(node('h3','リレー '+(completed+1)+'区間 ・ '+e.relay.targets[completed]+'点まで'));
   const read=games(form,1,[base.relayProgress?.draft]);
   const save=partial=>read(([points])=>score('relay',{points,partial}));
   form.append(actions(button('区間を確定',()=>save(false),'save'),button('途中保存',()=>save(true),'partial',true)));
  }
  if(completed||base.relayProgress?.draft){
   form.append(button('直前の区間を取り消す',()=>score('rewind',{completed:base.relayProgress?.draft?completed:completed-1}),'rewind',true));
  }
 }else if(e.type!=='team'||base.rubbers?.length){
  form.append(node('h3',e.rule.base+'点 ・ '+e.rule.wins+'ゲーム先取（上限'+e.rule.cap+'点）'));
  const group=node('div');
  function draw(index){
   group.replaceChildren();
   const rubber=base.rubbers?.[index],representative=index===-2;
   const initial=representative?base.decision?.games||[]:rubber?.games||base.games;
   const opt=rubber?{rubber:index}:{};
   const read=games(group,2*e.rule.wins-1,initial,rubber?'r'+index:representative?'tie':'');
   group.append(button('得点を確定',()=>read(result=>score(representative?'representative':'score',{...opt,games:result})),'save'));
   if(initial.length&&!representative)group.append(button('結果を取り消す',()=>score('cancel',opt),'cancel',true));
   restoreValues(group);
  }
  if(e.type==='team'){
   const opts=base.rubbers.map((r,i)=>[i,(i+1)+'本目 ・ '+[r.left,r.right].map(a=>a.map(p=>players.get(p)||p).join('/')).join(' 対 ')]);
   if(e.team?.tieBreak==='representative')opts.push([-2,'代表決定戦']);
   const pick=select('rubber',opts,draft.values.rubber??base.rubbers.findIndex(r=>!r.games.length));
   if(!pick.value)pick.selectedIndex=0;
   pick.onchange=()=>draw(Number(pick.value));
   form.append(labeled('入力する対戦',pick));
   draw(Number(pick.value));
  }else draw(-1);
  form.append(group);
 }
 if(e.type==='team'&&e.team?.tieBreak==='manual'&&base.rubbers?.every(r=>r.winner)){
  form.append(node('h3','同点時の勝者を裁定'),actions(...['left','right'].map(side=>button(memberName(base[side]),()=>score('decide',{side})))));
 }
 if(base.status!=='completed'){
  const walk=node('details');
  walk.append(node('summary','不戦勝を登録'),node('p','勝者を選んでください。'),actions(...['left','right'].map(side=>button(memberName(base[side]),()=>score('walkover',{side})))));
  form.append(walk);
 }else if(e.type==='team'||base.winner&&!base.games.length){
  form.append(button('試合結果を取り消す',()=>score('cancel'),'reset',true));
 }
 function restoreValues(parent){
  for(const n of parent.querySelectorAll('input,select'))if(Object.hasOwn(draft.values,n.id))n.value=draft.values[n.id];
 }
 restoreValues(form);
 updateEditor();
}
try{
 source=JSON.parse(await readBridge('bdmt-source')||'null');
 $('source').textContent=source?'選択中の大会　'+source.name:'大会を作成するには本体で大会を開いてください。';
 $('create').disabled=!source;
 $('setup').open=!!source;
 ({auth,draft,pending}=JSON.parse(sessionStorage.getItem(stateKey)||'{}'));
 if(auth){
  $('login').hidden=true;
  $('sync').textContent='共同運営に再接続中…';
  if(location.hash==='#bdmt-create'&&source)say('前回の共同運営を再開します。別の大会を開始するには退出してください。');
  if(pending)say('送信結果が未確認の操作があります。同じ操作を再送できます。');
  refresh();
 }
}catch{say('タブの保存領域を確認してください。');}
addEventListener('online',refresh);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
addEventListener('beforeunload',e=>{if(pending||draft?.dirty){e.preventDefault();e.returnValue='';}});
setInterval(()=>{if(!document.hidden)refresh();},5000);
