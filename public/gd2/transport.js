// Замена PeerJS поверх публичного MQTT-брокера (WebSocket): работает там, где прямое WebRTC-соединение не проходит.
// Интерфейс тот же, что нужен multi.js: on/connect/destroy у Peer, on/send/close у соединения.
(()=>{
const ROOT='gd2quiz/v1/';
// Публичные брокеры по очереди; первая буква кода комнаты говорит, на каком она создана.
const BROKERS=['wss://public:public@public.cloud.shiftr.io','wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const emitter=o=>{const h={};o.on=(e,fn)=>{(h[e]=h[e]||[]).push(fn);return o};o.emit=(e,v)=>(h[e]||[]).forEach(fn=>fn(v));return o};
window.Peer=function(id){
 const peer=emitter({destroyed:false,reconnect(){}}),host=!!id,me=host?'host':'g'+Math.random().toString(36).slice(2,10);
 const conns=new Map();let room=id||'',client=null,opened=false,timer=null;
 const pub=(topic,m)=>client&&client.publish(ROOT+room+'/'+topic,JSON.stringify(m),{qos:1});
 const conn=(other,topic)=>{const c=emitter({open:true,send:d=>pub(topic,{from:me,k:'data',d}),close(){if(!c.open)return;c.open=false;pub(topic,{from:me,k:'close'});conns.delete(other)}});conns.set(other,c);return c};
 const drop=other=>{const c=conns.get(other);if(c){c.open=false;conns.delete(other);c.emit('close')}};
 const incoming=(_,raw)=>{let m;try{m=JSON.parse(raw)}catch(e){return}if(!m||m.from===me)return;
  if(host){if(m.k==='open'){let c=conns.get(m.from);if(!c){c=conn(m.from,'g/'+m.from);peer.emit('connection',c)}pub('g/'+m.from,{from:me,k:'ack'})}
   else if(m.k==='data'){const c=conns.get(m.from);if(c)c.emit('data',m.d)}else if(m.k==='close')drop(m.from)}
  else{const c=conns.get('host');if(!c)return;if(m.k==='ack'&&!c.ready){c.ready=true;clearTimeout(timer);c.emit('open')}else if(m.k==='data')c.emit('data',m.d);else if(m.k==='close')drop('host')}};
 const dial=()=>{client=mqtt.connect(window.MQTT_URL||BROKERS['ABC'.indexOf(room.slice(-5,-4))]||BROKERS[0],{keepalive:20,connectTimeout:8000,reconnectPeriod:2000,
   will:{topic:ROOT+room+(host?'/all':'/h'),payload:JSON.stringify({from:me,k:'close'}),qos:1}});
  if(host)timer=setTimeout(()=>{if(!opened)peer.emit('error',{type:'network'})},7000);
  client.on('message',incoming);
  client.on('connect',()=>client.subscribe((host?['h']:['g/'+me,'all']).map(t=>ROOT+room+'/'+t),{qos:1},err=>{if(err)return peer.emit('error',{type:'network'});
   if(host)clearTimeout(timer);if(!host){pub('h',{from:me,k:'open'});if(!opened)timer=setTimeout(()=>peer.emit('error',{type:'peer-unavailable'}),7000)}else if(!opened)peer.emit('open');opened=true}));
  client.on('error',()=>{if(!opened)peer.emit('error',{type:'network'})})};
 peer.connect=target=>{room=target;const c=conn('host','h');c.ready=false;dial();return c};
 peer.destroy=()=>{if(peer.destroyed)return;peer.destroyed=true;clearTimeout(timer);for(const c of [...conns.values()])c.close();if(client){client.end(false);client=null}};
 if(host)dial();else setTimeout(()=>peer.emit('open'));
 return peer};
})();
