// Мультиплеер: хост держит комнату и считает очки, остальные подключаются к нему по WebRTC (PeerJS).
const PFX='gd2quiz-';
let mpPeer=null,mpHist=[],mpOnMsg=null;
// постоянный id устройства: после перезагрузки вкладки можно вернуться под тем же именем
let mpCid=Math.random().toString(36).slice(2);try{mpCid=localStorage.getItem('gd2cid')||mpCid;localStorage.setItem('gd2cid',mpCid)}catch(e){}
addEventListener('pagehide',()=>mpClose());
function mpClose(){mpOnMsg=null;if(mpPeer){mpPeer.destroy();mpPeer=null}}
function mpLeave(){mpClose();history.replaceState(null,'',location.pathname);home()}
const mpMenu=()=>el('button',{className:'s',textContent:'← Выйти',onclick:mpLeave});
function mpScreen(...k){document.body.classList.remove('full');app.replaceChildren(...k);scrollTo(0,0)}
function mpFail(text){mpClose();mpScreen(el('h1',{textContent:'Мультиплеер'}),el('p',{textContent:text}),mpMenu())}
function mp(code=''){mpClose();
 let saved='';try{saved=localStorage.getItem('gd2name')||''}catch(e){}
 const name=el('input',{className:'in',placeholder:'Твоё имя',maxLength:16,value:saved});
 const room=el('input',{className:'in',placeholder:'Код комнаты',maxLength:5,value:code,autocapitalize:'characters'});
 const need=()=>{const n=name.value.trim();if(!n){name.focus();return''}try{localStorage.setItem('gd2name',n)}catch(e){}return n};
 mpScreen(el('h1',{textContent:'Мультиплеер'}),name,
  ...(code?[]:[el('button',{textContent:'Создать комнату',onclick:()=>{const n=need();if(n)mpHost(n)}}),el('p',{className:'m',textContent:'или войти в чужую:'})]),
  room,el('button',{textContent:'Войти',onclick:()=>{const n=need(),c=room.value.trim().toUpperCase();if(n&&c)mpJoin(n,c)}}),el('p',{},mpMenu()))}

function mpHost(myName,tries=0){
 const code=Array.from({length:5},()=>pick([...'ABCDEFGHJKMNPQRSTUVWXYZ23456789'])).join('');
 const players=new Map([[myName,{score:0,time:0,conn:null}]]);
 let qs=[],i=-1,answers=new Map(),shown=0,state=null;
 const online=()=>[...players].filter(([n,p])=>n===myName||p.conn);
 const all=m=>{for(const[,p]of players)if(p.conn)p.conn.send(m);mpRender(m,myName,host)};
 const board=()=>[...players].map(([name,p])=>({name,score:p.score,time:p.time})).sort((a,b)=>b.score-a.score||a.time-b.time);
 const lobby=()=>all(state={t:'lobby',code,names:online().map(o=>o[0])});
 const count=()=>{const m={t:'count',a:answers.size,n:online().length};all(m);if(online().every(([n])=>answers.has(n)))reveal()};
 const next=()=>{i++;if(i>=qs.length)return all(state={t:'end',board:board()});answers=new Map();shown=Date.now();const x=qs[i];
  all(state={t:'q',i,total:qs.length,x:{t:x.t,q:x.q,all:x.all,order:x.order}})};
 const reveal=()=>{if(state.t!=='q')return;const x=qs[i],res={};
  for(const[name,a]of answers){const C=a.mine.filter(v=>x.c.includes(v)).length,W=a.mine.length-C,K=x.c.length,N=x.order.length;
   const sc=x.t==='s'?(C&&!W?1:0):(a.mine.length===N?0:Math.max(0,C/K-W/(N-K)));res[name]={mine:a.mine,sc};const p=players.get(name);p.score+=sc;p.time+=a.ms}
  all(state={t:'reveal',i,total:qs.length,x:{t:x.t,q:x.q,all:x.all,order:x.order,c:x.c,ex:x.ex},res,board:board()})};
 const answer=(name,m)=>{if(state.t!=='q'||m.i!==i||answers.has(name)||!Array.isArray(m.mine))return;const mine=[...new Set(m.mine)].filter(v=>qs[i].order.includes(v));if(!mine.length)return;answers.set(name,{mine,ms:Date.now()-shown});count()};
 const host={start(set){qs=set().filter(x=>x.t!=='w').map(x=>({...x,order:x.all||mix([...x.c,...x.w])}));for(const[,p]of players){p.score=0;p.time=0}i=-1;next()},next,reveal,lobby,answer:m=>answer(myName,m)};
 mpScreen(el('p',{textContent:'Создаю комнату…'}),mpMenu());
 const peer=mpPeer=new Peer(PFX+code,window.PEER_OPTS);
 peer.on('open',()=>{if(!state)lobby()});
 peer.on('disconnected',()=>{if(!peer.destroyed)peer.reconnect()});
 peer.on('error',e=>{if(e.type==='unavailable-id'&&tries<3){mpClose();mpHost(myName,tries+1)}else if(!state)mpFail('Не удалось создать комнату ('+e.type+'). Проверь интернет и попробуй ещё раз.')});
 peer.on('connection',conn=>{let me=null;
  conn.on('data',m=>{if(!m)return;
   if(m.t==='join'){const name=String(m.name||'').trim().slice(0,16);let p=players.get(name);
    if(!name||name===myName||(p&&p.conn&&p.conn.open&&p.cid!==m.cid))return conn.send({t:'err',msg:'Это имя уже занято, выбери другое.'});
    if(!p)players.set(name,p={score:0,time:0});if(p.conn&&p.conn!==conn)p.conn.close();p.conn=conn;p.cid=m.cid;me=name;
    if(state.t==='lobby')lobby();else{conn.send({...state,done:state.t==='q'&&answers.has(name)});if(state.t==='q')count()}}
   else if(m.t==='ans'&&me)answer(me,m)});
  conn.on('close',()=>{const p=me&&players.get(me);if(!p||p.conn!==conn)return;p.conn=null;if(state.t==='lobby')lobby();else if(state.t==='q')count()})})}

function mpJoin(myName,code){
 mpScreen(el('p',{textContent:'Подключаюсь к комнате '+code+'…'}),mpMenu());
 const peer=mpPeer=new Peer(window.PEER_OPTS);let joined=false;
 const slow=setTimeout(()=>{if(mpPeer===peer&&!joined)mpFail('Не получилось подключиться. Проверь код, и что хост не закрыл вкладку.')},15000);
 peer.on('error',e=>{if(mpPeer===peer&&!joined){clearTimeout(slow);mpFail(e.type==='peer-unavailable'?'Комнаты '+code+' нет.':'Ошибка подключения ('+e.type+').')}});
 peer.on('open',()=>{const conn=peer.connect(PFX+code,{reliable:true});
  const guest={answer:m=>conn.send(m)};
  conn.on('open',()=>conn.send({t:'join',name:myName,cid:mpCid}));
  conn.on('data',m=>{joined=true;clearTimeout(slow);if(m.t==='err')return mpFail(m.msg);mpRender(m,myName,guest)});
  conn.on('close',()=>{if(mpPeer===peer&&!document.querySelector('.mpend'))mpFail('Связь с хостом потеряна. Зайди по тому же коду и имени, очки сохранятся.')})})}

const mpTable=(board,me)=>el('div',{},...board.map((p,k)=>el('div',{className:'row'+(p.name===me?' me':'')},el('span',{textContent:`${['🥇','🥈','🥉'][k]||k+1+'.'} ${p.name}`}),el('b',{textContent:f(p.score)}))));

function mpRender(m,me,api){const isHost=!!api.start;
 if(m.t==='count'){const c=document.getElementById('mpc');if(c)c.textContent=`Ответили: ${m.a} из ${m.n}`;return}
 if(m.t==='lobby'){const link=location.origin+location.pathname+'?room='+m.code;mpHist=[];
  const copy=el('button',{className:'s',textContent:'Скопировать ссылку',onclick:()=>navigator.clipboard.writeText(link).then(()=>copy.textContent='Скопировано ✓')});
  return mpScreen(el('h1',{textContent:'Комната '+m.code}),el('p',{className:'m',textContent:link}),copy,
   el('h2',{textContent:`Игроки (${m.names.length})`}),...m.names.map(n=>el('div',{className:'row'+(n===me?' me':'')},el('span',{textContent:n}))),
   ...(isHost?[el('p',{className:'m',textContent:'Когда все зайдут, выбери набор. Не закрывай вкладку: комната живёт, пока она открыта.'}),
     el('button',{textContent:'Variant 0',onclick:()=>api.start(()=>V0.map(x=>({...x})))}),el('button',{textContent:'Финал: 20 + 10',onclick:()=>api.start(()=>variant(20,10,0))}),el('button',{textContent:'Расчёты: 10',onclick:()=>api.start(()=>Array.from({length:10},()=>pick(G)()))})]
    :[el('p',{className:'m',textContent:'Ждём, пока хост начнёт.'})]),el('p',{},mpMenu()))}
 if(m.t==='end'){const mine=mpHist.filter(Boolean);
  return mpScreen(el('h1',{className:'mpend',textContent:'Итоги'}),mpTable(m.board,me),
   ...(mine.length?[el('button',{textContent:'Мой разбор по вопросам',onclick:()=>{Q=mine;pos=0;endless=false;make=()=>mine.map(x=>({...x,res:null,order:null}));mpClose();finish()}})]:[]),
   ...(isHost?[el('button',{className:'s',textContent:'Ещё игра',onclick:api.lobby})]:[]),mpMenu())}
 const x=m.x,revealed=m.t==='reveal',mineRes=revealed?m.res[me]:null;
 if(revealed)mpHist[m.i]={...x,res:mineRes||null};
 document.body.classList.add('full');
 const top=el('div',{className:'top'},mpMenu(),el('span',{className:'tag',textContent:`${m.i+1} / ${m.total}`}));
 const body=el('div',{className:'body'},el('div',{className:'tag',textContent:x.t==='s'?'Выбери один ответ':'Выбери все верные (1–3)'}),el('h2',{textContent:x.q}));
 const act=el('div',{className:'act'}),wait=el('p',{className:'m',id:'mpc'});
 const send=el('button',{className:'main',textContent:'Ответить',disabled:true});
 const opts=x.order.map(v=>{const inp=el('input',{type:x.t==='s'?'radio':'checkbox',name:'q'});return{v,inp,l:el('label',{},inp,el('span',{textContent:label(x,v)}))}});
 const lock=()=>{for(const o of opts)o.inp.disabled=true;act.replaceChildren(el('p',{className:'m',textContent:'Ответ принят, ждём остальных.'}))};
 const submit=()=>{const mine=opts.filter(o=>o.inp.checked).map(o=>o.v);lock();api.answer({t:'ans',i:m.i,mine})};
 for(const o of opts)o.inp.onchange=()=>x.t==='s'?submit():send.disabled=!opts.some(o=>o.inp.checked);
 send.onclick=submit;body.append(...opts.map(o=>o.l));
 if(revealed){for(const o of opts){o.inp.disabled=true;o.inp.checked=!!mineRes&&mineRes.mine.includes(o.v);if(x.c.includes(o.v))o.l.classList.add('ok');else if(o.inp.checked)o.l.classList.add('no')}
  const sc=mineRes?mineRes.sc:0;
  body.append(el('div',{className:'fb '+(sc===1?'good':'bad')},el('b',{textContent:!mineRes?'⏱ Без ответа':sc===1?'✅ Верно':sc>0?`Частично верно: ${f(sc)} балла`:'❌ Неверно'}),el('div',{textContent:'Правильный ответ: '+x.c.map(v=>label(x,v)).join('; ')}),el('div',{className:'ex',textContent:x.ex})),
   el('h2',{textContent:'Таблица'}),mpTable(m.board,me));
  act.append(isHost?el('button',{className:'main',textContent:m.i+1===m.total?'Итоги →':'Дальше →',onclick:api.next}):el('p',{className:'m',textContent:'Ждём хоста.'}))}
 else{if(m.done)lock();else if(x.t==='m')act.append(send);
  body.append(wait);if(isHost)body.append(el('button',{className:'s',textContent:'Показать ответ, не ждать',onclick:api.reveal}))}
 app.replaceChildren(top,body,el('div',{className:'foot'},act));if(!revealed)scrollTo(0,0)}
const mpRoom=new URLSearchParams(location.search).get('room');
if(mpRoom)mp(mpRoom.toUpperCase().slice(0,5));
