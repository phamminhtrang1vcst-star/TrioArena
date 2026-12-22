function menu(i){
 release()
 if(i===0){if(mode==='end')reset(!!teams);else mode='play'}
 if(i===1){if(teams)return location.reload();loadPair((pair+1)%pairs.length)}
 if(i===2){bot=!bot;reset()}
 if(i===3)reset()
 if(i===5){location.reload();return}
 if(i===4){if(!document.fullscreenElement)document.documentElement.requestFullscreen?.().catch(()=>{});else document.exitFullscreen()}
}
function point(e){
 let r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
 return innerHeight>innerWidth?[1600*y,900*(1-x)]:[1600*x,900*y]
}
function stick(x,y){let d=Math.max(74,Math.hypot(x-218,y-698));joy=(x-218)/d;jy=(y-698)/d;if(!online)faceInput(P[0])}
c.onpointerdown=e=>{
 e.preventDefault();if(loading||c.hidden)return;initAudio()
 let [x,y]=point(e)
 if(draft)return choose43(x,y)
 if(mode!=='play'){let i=Math.floor((y-320)/78);if(i>=0&&i<=5&&x>535&&x<1065)menu(i);return}
 if(Math.hypot(x-1570,y-34)<50){if(online){if(confirm('Rời trận đấu?'))location.reload();return}release();mode='pause';return}
 if(Math.hypot(x-932,y-819)<64){noteTap(e);online?events.push(6):escapeInput(P[0]);return}
 try{c.setPointerCapture(e.pointerId)}catch{return}
 if(x<365&&y>498){for(const id of held.values())if(id===-1)return;noteTap(e);held.set(e.pointerId,-1);stick(x,y);return}
 let i=controls.findIndex(([X,Y,r],j)=>showButton41(P[seat],j)&&Math.hypot(x-X,y-Y)<r+10)
 if(i>=0){noteTap(e);held.set(e.pointerId,i);online?events.push([0,1,2,3,4,8,7][i]):press([0,1,2,3,4,8,7][i])}
}
c.onpointermove=e=>{if(held.get(e.pointerId)===-1)stick(...point(e))}
c.onpointerup=c.onpointercancel=c.onlostpointercapture=e=>{if(held.get(e.pointerId)===-1)joy=jy=0;held.delete(e.pointerId)}
oncontextmenu=()=>false
onkeydown=e=>{if(draft)return;if(document.getElementById&&!el('room').hidden)return;if(loading||c.hidden)return;initAudio();
 if(['ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();if(e.repeat)return
 if(e.code==='Escape'){if(online)return;release();if(mode==='play')mode='pause';else menu(0);return}
 if(e.code==="KeyF"){online?events.push(6):escapeInput(P[0]);return}
 if(mode!=="play")return;keys.add(e.code);if(!online)faceInput(P[0]);let n=e.code==='KeyT'&&P[seat].m===5?3:['KeyA','Digit1','Digit2','Digit3','KeyR','','','Space','ShiftLeft'].indexOf(e.code)
 if(n>=0&&showButton41(P[seat],n))online?events.push(n):press(n)
}
onkeyup=e=>keys.delete(e.code)
onblur=()=>{release();events=[];if(online)return;if(mode==='play')mode='pause'}
document.addEventListener?.('visibilitychange',()=>{if(document.hidden)onblur()})
let last=0,acc=0,shown='',count=0,stamp=0,spent=0,prev=0
function loop(now){
 requestAnimationFrame(loop)
 if(closed48||draft||loading||teams&&live&&!online)return
 if(online){netFrame(now);return}
 if(!el("room").hidden)return
 if(loading||c.hidden)return
 if(mode!=='play'){
 const winner=mode==='end'&&P.find(a=>!a.m&&a.hp>other(a).hp)
 if(winner&&(winner.winTick||0)<30){winner.winTick=(winner.winTick||0)+1;paint()}
 else if(shown!==mode)paint()
 last=stamp=prev=acc=count=spent=0;shown=mode;return
 }
 shown=mode
 const dt=1000/60
 if(!last){last=stamp=now;acc=dt}
 acc+=Math.min(100,now-last);last=now
 if(acc<dt-.15)return
 let start=performance.now()
 while(acc>=dt-.15){step();acc-=dt}
 paint()
 const done=performance.now()
 recordPaint(done)
 spent+=done-start
 if(prev){const span=now-prev;stats.max=Math.max(stats.max,span);if(span>=50)stats.stalls++}
 if(prev)lost+=Math.max(0,Math.round((now-prev)/dt)-1)
 prev=now
 if(now-stamp>=1000){
 const fps=Math.round(count*1000/(now-stamp)),avg=spent/(count+1)
 reading=fps+' FPS   ·   '+avg.toFixed(1)+' ms   ·   Lỡ '+lost
 tune(fps,avg)
 stamp=now;spent=count=0
 }
 count++
}
