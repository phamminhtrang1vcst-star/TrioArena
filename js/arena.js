const tracks=[643,737,831]
function ground(a){return a.depth}
function track(a){return Math.round((a.depth-643)/94)}
function same(a,b){return Math.abs(a.depth-b.depth)<=45}
function drift(a,d){
 a.walkZ=0
 if(!d||a.stun||a.bind||a.prone||a.fly||a.bounce||a.fall||a.jump||a.raise||a.pending||a.n>=0&&a.n!==8)return
 let old=a.depth
 a.depth=Math.max(643,Math.min(831,old+d*(a.n===8?8:a.slow?3:6)))
 a.walkZ=a.depth-old
}
function threatens(q,b,f){
 const ahead=(b.x-q.x)*f
 return ahead>100&&ahead<420&&Math.abs(q.depth-b.depth)<=45
}
function moveLanes(){
 if(online){
  for(const a of P)inputFor(a,()=>{a.diagonal=Math.max(1,Math.hypot(joy,jy));drift(a,a.n===8?jy:jy/a.diagonal)})
  return
 }
 let [a,b]=P,d=+keys.has('ArrowDown')-keys.has('ArrowUp')
 if(!d&&Math.abs(jy)>.2)d=jy
 const norm=Math.max(1,Math.hypot(axisX(),d))
 a.diagonal=norm
 drift(a,a.n===8?d:d/norm)
 if(!bot)return
 const incoming=waves.some(q=>q.owner===a&&threatens(q,b,q.f))||
 darts.some(q=>q.a===a&&threatens(q,b,Math.sign(q.vx)))||
 a.shots.some(q=>!q.burst&&threatens(q,b,q.f))||
 (a.sickle&&a.sickle.age<25&&a.sickle.lanes.some(depth=>threatens({...a.sickle,depth},b,a.sickle.f)))
 if(incoming&&frame>=(b.readAgain||0)){
  b.readAgain=frame+50
  if(Math.random()<.48){b.dodgeUntil=frame+14;b.counterUntil=frame+51}
 }
 if(a.n===4&&same(a,b)&&a.t>=4&&a.t<9&&b.evade!==frame-a.t){
   b.evade=frame-a.t
   if(Math.random()<.55){b.dodgeUntil=frame+30;b.counterUntil=frame+75}
 }
 let gap=a.depth-b.depth
 drift(b,frame<b.dodgeUntil?(a.depth>737?-1:1):Math.abs(gap)>8?Math.sign(gap):0)
}
// Preserve the strike pose while shortening the swing between key poses.
function pose(a){
 const u=a.t/a.len
 if(a.n!==0)return u
 return u<.24?u*.7:u<.42?.168+(u-.24)*2.1:.546+(u-.42)*.454/.58
}
function roads(){
 const scenery=imgs[32],stone=imgs[33]
 g.save();g.scale(1.25,1.25)
 g.drawImage(scenery,Math.round(352+cam*.353),8,1280,477,0,0,1280,477)
 g.drawImage(stone,Math.round(656+cam*.72),0,1280,243,0,477,1280,243)
 g.restore()
 g.translate(80,65);g.scale(.9,.9)
 for(let k=0;k<3;k++){
 let y=tracks[k],warn=P.find(a=>a.n===4&&track(a)===k&&a.t<=[46,36,53,48,48,57,121,77,72,78,62,62,62][a.m])
 if(!warn)continue
 y=ground(warn)
 let shade=warn?'#ff3131':k===track(P[0])?'#49ffe3':'#ffe4ab'
 g.fillStyle=shade+(warn?'55':k===track(P[0])?'18':'05');g.fillRect(-90,y-45,1780,90)
 g.save();g.setLineDash([20,13]);line(0,y-45,1600,y-45,shade+'85',2);g.restore()
 if(warn){
 for(let i=0;i<18;i++){
 let X=(i*98+frame*4*warn.f+160000)%1700-40
 line(X,y-21,X+warn.f*20,y,'#ffb39188',5);line(X+warn.f*20,y,X,y+21,'#ffb39188',5)}
 
 }
 }
 line(-90,876,1690,876,'#ffdda680',2)
}
function trackHUD(){
 panel(697,207,206,78,'#0a1224c9')
 for(let i=0;i<3;i++){
 let y=222+24*i
 line(711,y,889,y,track(P[0])===i?'#68e5cd':'#848e9e',2)
 for(let a of P)if(track(a)===i)disc(713+(a.x+800)*.054,222+(a.depth-643)*24/94,8,colors[a.i],'#131621',2)
 }
}

let details=false,quality=0,stats,slowWindows=0,fastWindows=0
function startStats(){
 stats={stalls:0,max:0,tap:-1,ms:0,samples:0,mb:imgs.reduce((n,img)=>n+(img?img.width*img.height*4:0),0)/1e6}
 reading='Đang đo…';slowWindows=fastWindows=0
}
function noteTap(e){
 if(stats.tap>=0)return
 const now=performance.now()
 stats.tap=e.timeStamp>0&&e.timeStamp<=now&&now-e.timeStamp<5000?e.timeStamp:now
}
function recordPaint(now){
 if(stats.tap<0)return
 stats.ms+=(now-stats.tap-stats.ms)/++stats.samples
 stats.tap=-1
}
function tune(fps,avg){
 if(quality){lite=quality===1;return}
 slowWindows=fps<53||avg>15?slowWindows+1:0
 fastWindows=fps>=58&&avg<11?fastWindows+1:0
 if(slowWindows>=2)lite=true
 if(fastWindows>=4)lite=false
}
function release(){stats.tap=-1;queued=null;held.clear();keys.clear();joy=jy=0}
