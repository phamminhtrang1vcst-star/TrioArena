let netInput,netQueue=[null,null],events=[],rtc,pipe,live=false,ready=false,peerReady=false,roundVotes=[false,false],remoteHero,playing=false
const el=id=>document.getElementById(id)
function inputFor(a,fn){
 if(!online)return fn()
 const prev=[keys,held,joy,jy,queued],v=netInput[a.i]
 keys=new Set;held=new Map(v[2].map((x,i)=>[i,x]));joy=v[0];jy=v[1];queued=netQueue[a.i]
 try{return fn()}finally{netQueue[a.i]=queued;[keys,held,joy,jy,queued]=prev}
}
function readInput(){
 const norm=Math.max(1,Math.hypot(axisX(),jy))
 let buttons=Array.from(held.values()).filter(i=>i>=0)
 ;['KeyA','Digit1','Digit2','Digit3','KeyR'].forEach((k,i)=>{if(keys.has(k))buttons.push(i)})
 return [axisX(),jy||+keys.has('ArrowDown')-keys.has('ArrowUp'),buttons,events.splice(0,12)]
}
function sendRoom(v){if(pipe?.readyState==='open')pipe.send(JSON.stringify(v))}
function report(s){el('note').textContent=s}
function roomChoice(){
 el('pad46').hidden=true
 el('room').className=''
 el('room').hidden=el('setup').hidden=el('back').hidden=false
 el('codes').hidden=el('exitroom').hidden=el('again').hidden=el('heading').hidden=true
 report('')
}
function result45(title){
 el('room').className='result';el('back').hidden=true;el('heading').hidden=false;el('heading').textContent=title;el('exitroom').textContent='Rời phòng'
}
let ack48=0,wait48=false,stamp48=0,seen48=0,closed48=false
function waitLink48(){
 release();events=[];latest=[0,0,[],[]];acc=0
 if(wait48)return
 wait48=true;paint()
 panel(465,378,670,110,'#160e1df2')
 text('Đang chờ đồng bộ hai máy…',800,432,36,'#ffe7a3')
}
function stopRoom(s){
 closed48=true;bot=false
 result45('Mất kết nối')
 live=playing=online=false;release();mode='pause';el('room').hidden=false;el('setup').hidden=el('codes').hidden=el('again').hidden=el('netbar').hidden=true;el('exitroom').hidden=false;report(s)
}
function netRound(){
 if(closed48||!live||!ready||!peerReady)return
 ack48=0;wait48=false;stamp48=seen48=Date.now()
 lastInput47=Date.now();sequence47=serial47=0;prior47=[];sounds47=[];dirty47=false
 latest=[0,0,[],[]];pending=[];roundVotes=[false,false];release();events=[];netQueue=[null,null];reset();delay=120;bot=false;playing=online=true
 el('room').hidden=true;el('netbar').hidden=true;el('netbar').textContent='P'+(seat+1)+' · Rời phòng';last=acc=0
}
function tickRoom(){
 if(!playing||seat||!online||!live||bot)return
 for(const a of P)inputFor(a,()=>{
 faceInput(a)
 for(let n of netInput[a.i][3])if(n===6)escapeInput(a);else if([0,1,2,3,4,7,8].includes(n))press(n,a)
 })
 step()
 publish47()
 if(mode==='end')finish47()
}
// Only the host advances combat. Ordered deltas between periodic full frames.
let lastInput47=0,sequence47=0,prior47=[],sounds47=[],dirty47=false,serial47=0
function publish47(){
 const full=sequence47%60===0||prior47[0]!==P[0]
 if(full)prior47=[P[0],{},{}]
 const actors=P.map((a,i)=>{
  const prev=prior47[i+1],patch={}
  for(const k of Object.keys(a)){
   const v=a[k],tag=v&&typeof v==='object'?JSON.stringify(v):v
   if(full||prev[k]!==tag)patch[k]=v
   prev[k]=tag
  }
  return patch
 })
 sendRoom({state:++sequence47,full,actors,frame,delay,freeze,clock43,bout,slots,score,mode,
 ko:!!ko43,shake,shakeLength,shakePower,shakeDir,sounds:sounds47.splice(0),
 waves:waves.map(q=>({...q,owner:q.owner.i})),darts:darts.map(q=>({...q,a:q.a.i}))})
}
function receive47(m){
 if(m.state!==sequence47+1)throw Error('sequence')
 seen48=Date.now();wait48=false;sequence47=m.state
 const change=m.bout!==bout
 if(change){release();events=[];cam=wanted=0}
 P=m.actors.map((v,i)=>m.full?v:{...P[i],...v})
 ;({frame,delay,freeze,clock43,bout,slots,score,mode,shake,shakeLength,shakePower,shakeDir}=m)
 waves=m.waves.map(q=>({...q,owner:P[q.owner]}))
 darts=m.darts.map(q=>({...q,a:P[q.a]}))
 ko43=''
 if(m.ko){
 const over=score.some(n=>n>=3)
 result=score.every(n=>n>=3)||!over&&P.every(a=>!a.hp)?'Hòa':(over?score[seat]>=3:P[seat].hp)?'Chiến thắng':'Thất bại'
 ko43=over?result.toUpperCase():result==='Hòa'?'HÒA':P[seat].hp?'THẮNG HIỆP '+bout:'THUA HIỆP '+bout
 }
 for(const [i,type,chain] of m.sounds)playSFX(P[i],type,chain)
 follow47();dirty47=true
 if(mode==='end')finish47()
}
function finish47(){
 result45(result);playing=false;el('netbar').hidden=true;el('room').hidden=false;el('heading').textContent=result;report('Tỉ số  '+score.join(' – '));el('again').hidden=el('again').disabled=false
}
let latest=[0,0,[],[]],pending=[],lastPacket=0
function netFrame(now){
 if(!playing)return
 if(Date.now()-(seat?seen48:stamp48)>10000)return stopRoom('Đồng bộ bị gián đoạn. Trận đã dừng.')
 if(!last)last=now-17
 if(seat){
  if(Date.now()-seen48>500)waitLink48()
  if(now-last>=15||events.length){sendRoom({input:readInput(),ack:sequence47,serial:++serial47});last=now}
  if(wait48)return
  if(dirty47){dirty47=false;paint()}
 }else{
  if(!serial47||Date.now()-lastInput47>350||sequence47-ack48>=12){
   last=now;acc=0
   if(Date.now()-stamp48>350||Date.now()-lastInput47>350)waitLink48()
   return
  }
  wait48=false
  acc+=Math.min(90,now-last);last=now
  if(acc<16.66||pipe.bufferedAmount>40000)return
  while(acc>=16.66&&playing&&sequence47-ack48<12){
   netInput=[readInput(),latest];tickRoom();latest=[latest[0],latest[1],latest[2],[]];acc-=16.66
  }
  paint()
 }
}
function valid(v){return Array.isArray(v)&&v.length===4&&v.slice(0,2).every(x=>Number.isFinite(x)&&Math.abs(x)<=1)&&v.slice(2).every(x=>Array.isArray(x)&&x.length<=32&&x.every(Number.isInteger))}
function bindRoom(ch){
 pipe=ch
 ch.onclose=()=>stopRoom('Kết nối đã đóng. Hãy tạo phòng mới.')
 ch.onopen=()=>{live=true;lastPacket=Date.now();sendRoom({team:picks,protocol:48});report('Đã nối hai máy. Đang tải tướng…');el('codes').hidden=true}
 ch.onmessage=async e=>{
 try{
 if(closed48)return
 lastPacket=Date.now()
 const m=JSON.parse(e.data)
 if(Array.isArray(m.team)&&remoteHero===undefined){
 if(m.protocol!==48||m.team.length!==3||new Set(m.team).size!==3||!m.team.every(n=>Number.isInteger(n)&&n>=0&&n<names.length))throw Error()
 remoteHero=m.team
 await loadTeams(seat?[m.team,picks]:[picks,m.team],true)
 if(!live)return
 ready=true;sendRoom({ready:true})
 }else if(m.ready)peerReady=true
 else if(m.vote){roundVotes[1-seat]=true;if(roundVotes[seat])netRound();else report('Đối thủ muốn đấu lại.')}
 else if(playing&&seat&&m.state){receive47(m)}
 else if(playing&&!seat&&valid(m.input)&&m.serial>serial47){if(!Number.isInteger(m.ack)||m.ack<ack48||m.ack>sequence47)throw Error()
 if(m.ack>ack48){ack48=m.ack;stamp48=Date.now()}
 lastInput47=Date.now();serial47=m.serial;m.input[3]=latest[3].concat(m.input[3]).slice(0,24);latest=m.input}
 if(ready&&peerReady&&!online){netRound()}
 }catch{stopRoom('Không đồng bộ được. Hãy mở cùng bản V48 trên hai máy.')}
 }
}
let peer,claimed=false
const relay=typeof location!=='undefined'&&location.protocol.startsWith('http')&&location.search.includes('relay')
function invite(code){
 el('outcode').value=code;el('copycode').hidden=el('outcode').hidden=false
 report('ID phòng  ·  Chờ đối thủ kết nối…')
}
function attachPeer(conn){
 if(claimed){conn.close();return}
 claimed=true
 const ch={get readyState(){return conn.open?'open':'closed'},get bufferedAmount(){return conn.dataChannel?.bufferedAmount||0},send(data){conn.send(data)}}
 bindRoom(ch)
 conn.on('open',()=>ch.onopen());conn.on('data',data=>ch.onmessage({data}));conn.on('close',()=>ch.onclose())
 conn.on('error',()=>stopRoom('Không thể kết nối trực tiếp. Thử đổi mạng hoặc dùng máy chủ chuyển tiếp.'))
}
function startRoom(i,code){
 el('room').className='wait';el('back').hidden=true;el('exitroom').textContent='Hủy';seat=i;initAudio();el('setup').hidden=el('applycode').hidden=el('incode').hidden=true;el('codes').hidden=false;el('exitroom').hidden=false
 report(i?'Đang kết nối…':'Đang tạo phòng…')
 if(relay){
 const ws=new WebSocket(location.origin.replace(/^http/,'ws')+'/battle/'+(i?code:'new'))
 ws.onmessage=e=>{
 const msg=JSON.parse(e.data)
 if(msg.code)invite(msg.code)
 if(msg.error)stopRoom(msg.error)
 if(msg.go){
 const ch={readyState:'open',get bufferedAmount(){return ws.bufferedAmount},send(s){ws.send(s)}}
 bindRoom(ch);ws.onmessage=ch.onmessage;ws.onclose=ch.onclose;ch.onopen()
 }
 }
 ws.onclose=()=>stopRoom('Phòng đã đóng, mã sai hoặc phòng đã đủ hai người.')
 return
 }
 const lib=document.createElement('script')
 lib.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js'
 lib.onerror=()=>stopRoom('Không tải được PeerJS. Kiểm tra mạng hoặc thử máy chủ chuyển tiếp.')
 lib.onload=()=>{
 setTimeout(()=>{if(!live&&seat)stopRoom('Không nối được sau 35 giây. Thử đổi mạng hoặc dùng máy chủ chuyển tiếp.')},35000)
 const prefix='trio48-'
 const id=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000)
 peer=new Peer(i?undefined:prefix+id,{secure:true})
 peer.on('error',e=>{if(!live)stopRoom('Không kết nối được. Kiểm tra mã phòng và mạng. '+e.type)})
 peer.on('open',()=>{
 if(!i)invite(id)
 else attachPeer(peer.connect(prefix+code,{reliable:true,serialization:'json'}))
 })
 peer.on('connection',conn=>{if(!i&&!claimed)attachPeer(conn);else conn.close()})
 }
 document.head.appendChild(lib)
}
function lobby(){
 el('room').hidden=false
 el('fighter').innerHTML=names.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')
 el('fighter').value=9
 report(relay?'Máy chủ chuyển tiếp · Mã 6 số':'Kết nối trực tiếp qua PeerJS · Mã 6 chữ số · Chỉ chia sẻ với người bạn tin cậy')
 el('solo').onclick=async()=>{
 initAudio()
 const rest=names.map((_,i)=>i).filter(i=>!picks.includes(i)),enemy=[]
 while(enemy.length<3)enemy.push(rest.splice(Math.floor(Math.random()*rest.length),1)[0])
 try{await loadTeams([picks,enemy],false)}catch{stopRoom('Tải dữ liệu thất bại. Hãy mở lại trận.')}
 }
 el('netbar').onclick=()=>{if(!online||confirm('Rời trận đấu?'))location.reload()}
 el('exitroom').onclick=()=>location.reload()
 el('make').onclick=()=>startRoom(0)
 const field=el('incode')
 const pad=el('pad46')
 field.value='';field.maxLength=6;field.inputMode='none';field.readOnly=true
 function type46(k){
 if(el('room').hidden||el('room').className!=='typing')return
 if(k==='Enter')return el('applycode').onclick()
 if(k==='Escape')return roomChoice()
 if(k==='Backspace')field.value=field.value.slice(0,-1)
 else if(k==='Delete')field.value=''
 else if(field.value.length<field.maxLength&&(/^[0-9]$/).test(k))field.value+=k.toUpperCase()
 report('')
 }
 const rows=['123','456','789','0']
 pad.innerHTML=rows.map((row,i)=>'<div>'+[...row].map(k=>'<button data-key="'+k+'">'+k+'</button>').join('')+(i===3?'<button class="erase" aria-label="Xóa ký tự" data-key="Backspace">⌫</button><button class="reset" data-key="Delete">Xóa</button>':'')+'</div>').join('')
 pad.onclick=e=>{const k=e.target.dataset.key;if(k)type46(k)}
 document.addEventListener?.('keydown',e=>{
 if(el('room').hidden||el('room').className!=='typing'||e.ctrlKey||e.metaKey||e.altKey)return
 if(e.key==='Enter'&&e.target.tagName==='BUTTON')return
 if(/^[a-z0-9]$/i.test(e.key)||['Enter','Backspace','Escape','Delete'].includes(e.key)){e.preventDefault();type46(e.key)}
 })
 el('back').onclick=()=>{if(!el('codes').hidden)return roomChoice();el('room').hidden=true;draft=true;drawDraft()}
 el('join').onclick=()=>{el('setup').hidden=true;el('codes').hidden=field.hidden=el('applycode').hidden=false;el('room').className='typing';pad.hidden=false;field.focus()}
 el('applycode').onclick=()=>{
 let code=el('incode').value.trim().toUpperCase()
 if(!(/^\d{6}$/).test(code))return report('ID gồm 6 chữ số')
 pad.hidden=true;field.blur();startRoom(1,code)
 }
 el('again').onclick=()=>{el('again').disabled=true;roundVotes[seat]=true;sendRoom({vote:true});if(roundVotes[1-seat])netRound();else report('Chờ đối thủ đồng ý…')}
 el('outcode').onclick=el('copycode').onclick=async()=>{
 const o=el('outcode');o.select()
 try{await navigator.clipboard.writeText(o.value)}catch{if(!document.execCommand('copy'))return report('Nhấn giữ ID để sao chép')}
 report('Đã sao chép ID  ·  Chờ đối thủ…')
 }
 setInterval(()=>{if(live){sendRoom({ping:1});if(Date.now()-lastPacket>18000)stopRoom('Mất kết nối với đối thủ.')}},3000)
}

pair=pairs.findIndex(p=>p[0]===9&&p[1]===8)

async function boot43(){
 lobby();draft=true;el('room').hidden=true;portrait=el('portraits')
 await Promise.all([portrait.decode(),berryPick.decode(),photo13.decode(),pick13.decode(),pick14.decode(),pick15.decode()]);document.querySelector('p').hidden=true;drawDraft();requestAnimationFrame(loop)
}
boot43().catch(()=>document.querySelector('p').textContent='Không tải được ảnh đội hình.')
