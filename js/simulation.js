function heldButton(button){for(const i of held.values())if(i===button)return true;return false}
function step(){
 const timed=teams&&mode==='play'&&!delay&&!ko43
 if(timed)clock43++
 advanceCombat()
 if(timed&&clock43>=ROUND_TICKS&&!ko43&&mode==='play'){
  // Reuse the same elimination, score and PvP transitions as a knockout.
  const best=Math.max(P[0].hp,P[1].hp),tie=P[0].hp===P[1].hp
  for(const a of P)if(tie||a.hp<best)a.hp=0
  checkKO()
 }
}
function advanceCombat(){
 if(mode==='play'&&!delay&&plumSlow>0){
  plumSlow--
  if(shake)shake--
  if(plumSlow%2===1)return
 }
 const active=mode==='play'&&!delay&&!freeze
 simulationTick()
 if(!active)return
 for(const a of P){
  if(!a.contactFX?.pending)continue
  a.contactFX.pending=false
  if(a.fly&&!a.contactFX.heavy){
   a.contactFX.heavy=true;hitShake(1,-a.contactFX.side);freeze=3
  }
  if(a.flash===12)freeze=Math.max(freeze,a.contactFX.heavy?3:2)
 }
 freeze=Math.min(3,freeze)
}
function simulationTick(){
 if(mode!=='play')return
 if(delay){delay--;if(!delay&&ko43)next43();return}
 if(shake)shake--
 if(freeze){freeze--;return}
 const locked=mageLock()
 if(locked){
 const victim=other(locked)
 locked.t++;locked.inv=Math.max(0,locked.inv-1)
 if(victim.flash)victim.flash--
 if(locked.t===121){locked.boom=frame;playSFX(locked,'ult')}
 mageStep(locked)
 if(locked.t>=locked.len){
 locked.captured=locked.hit=false;locked.n=-1;locked.inv=0
 recover34(victim,RISE_SAFE)
 checkKO()
 }
 return
 }
 const caster=P.find(a=>a.m===6&&a.n===4&&a.t<48)
 if(caster){caster.t++;caster.inv--;return}
 frame++;moveLanes()
 for(const a of P){a.previousX=a.x;a.beforeY=height(a);a.beforeFly=a.fly}
 for(let a of P){
 if(a.rebound&&(!a.bounce||a.fly||a.bind))a.rebound=false
 if(a.rebound&&a.bounce===1){floorHit(a);a.stun=a.prone=30}
 if((a.fly===1||a.fall===1)&&!a.bind&&!a.bounce&&!a.prone){
   playSFX(a,'land')
   if(!tier(a)&&!a.swept){
    a.fly=a.fall=0;a.rebound=true;a.bounce=a.stun=31;a.land=16
   }else floorHit(a)
 }
 if(a.fly===1||a.fall===1||a.bounce===1)a.land=16
 for(let k of ['haste','buff','seal','jump','stun','bind','fly','bounce','slow','extra','inv','flash'])if(a[k])a[k]--
 if(a.m===3||a.m===4)berryTimer(a);else if(a.fall)a.fall--
 if(a.dashTimer&&!--a.dashTimer&&++a.dashCount<3)a.dashTimer=55
 if(a.m===5||a.m===0)for(const i of [1,2])if(a.reserveCD[i]>0)a.reserveCD[i]--
 for(let i=0;i<a.cd.length;i++)if(a.cd[i]>0)a.cd[i]--
 if(a.m&&a.expiry&&!--a.expiry)a.marks=0
 if(!a.m&&!other(a).stun)a.marks=0
 }
 for(const a of P)if(a.m===14)peachTick(a);else if(a.m===13)grapeTick(a);else if(a.m===12)tick13(a);else if(a.m===9)a.fx=a.fx.filter(e=>frame-e.time<22);else if(a.m===10)a.fx=a.fx.filter(e=>frame-e.time<36);else if(a.m===11){a.fx=a.fx.filter(e=>frame-e.time<44);if(a.kunaiTimer>0)a.kunaiTimer--;if(a.plumMark>0)a.plumMark--;if(a.plumS1Kunai>0)a.plumS1Kunai--}
 P.forEach(combatTick);for(let a of P)if(a.m===6)inputFor(a,()=>mageTick(a))
 for(let a of (frame%2?P:[P[1],P[0]])){
 if(a.n<0)continue
 inputFor(a,()=>{
 if(a.follow&&a.n===0&&same(a,other(a))){advance(a,4,158);a.follow--}
 a.t++
 if(a.t===1){
 a.confirm=false;a.follow=0
 if(a.n===4)playSFX(a,'voice',2)
 else if(a.n>=1&&a.n<=3)playSFX(a,'voice',1)
 else if(a.n===0&&a.chain===3)playSFX(a,'voice',0)
 if(a.n===0&&a.m!==8)playSFX(a,'swing',a.chain)
 if(a.n===8||a.m===6&&a.n===2&&[3,4,7].includes(a.v))playSFX(a,'dash')
 }
 if(a.m===6&&a.n===1&&a.t===9||a.m===5&&a.light&&a.n===2&&a.t===7)playSFX(a,'cast')
 if(a.n===4&&a.t===[46,36,53,48,48,57,121,77,72,78,62,62,62,62,64][a.m]){
 a.boom=frame;playSFX(a,'ult')
 }
 if(a.n===8)a.x+=a.f*dashSpeed[a.t-1]
 else if(a.m===14)peachStep(a);else if(a.m===13)grapeStep(a);else if(a.m===12)step13(a);else if(a.m===11)plumStep(a);else if(a.m===10)melonStep(a);else if(a.m===9)thornStep(a);else if(a.m===8)appleStep(a);else if(a.m===7)duStep(a);else if(!a.m)nqStep(a);else if(a.m===6)mageStep(a);else if(a.m===5)goldStep(a);else if(a.m===4)kStep(a)
 else if(a.m===3)berryStep(a)
 else if(a.m===2)bladeStep(a)
 else{
 if(a.n===1&&a.t<=a.pre)advance(a,a.m?34:15,204)
 if(a.t===a.pre)impact(a)
 }
 })
 if(mageLock())return
 if(a.queue===0&&normalReady(a)&&!freeze){inputFor(a,()=>normalInput(a));continue}
 if(a.t>=a.len){a.n=-1;a.hit=false;let q=a.queue;a.queue=-1;if(q>=0)inputFor(a,()=>act(a,q))}
 }
 projectiles();dartStep();for(const a of P)if(a.m===8)appleTick(a);for(const a of P)if(!a.m)nqShots(a)
 for(const a of P){
  if(a.fly&&a.fly>Math.max(0,a.beforeFly-1)){
   a.fly=Math.max(1,Math.round(a.fly*[1,.78,.56,.45][tier(a)]))
   a.flightSpan=a.fly;a.launchY=a.beforeY
   const high=!a.orangeFall&&swordCombo(other(a))&&other(a).chain>=3
   a.flightPeak=Math.max(22,(high?257:Math.min(190,91+a.fly*1.85))-a.beforeY*.52)*[1,.8,.48,.35][tier(a)];a.land=0
  }
 }
 for(const local of online?P:[P[0]])inputFor(local,()=>{
 if(queued){
 let a=local
 if(a.stun||a.prone||frame>queued.expires)queued=null
 else if(!queued.onHit&&a.n<0&&!a.jump||cancelReady(a,queued.n)){let n=queued.n;queued=null;act(a,n)}
 }
 if(local.bufferF&&eligible(local))substitute(local)
 control(local,axisX()/(local.diagonal||1))
 if(!queued&&(keys.has('KeyA')||heldButton(0)))normalInput(local,true)
 })
 if(!online) cpu(P[1])
 for(let a of P)a.x=Math.min(2130,Math.max(-565,a.x))
 let separation=152*Math.sqrt(Math.max(0,1-((P[0].depth-P[1].depth)/52)**2))
 if(!P.some(a=>swordCombo(a)&&a.cross&&a.chain>=3)&&dist(P[0])<separation&&!P.some(a=>a.jump||a.n===8||a.m===14&&(a.n===1||a.n===2||a.n===4||a.n===0&&a.chain===3)||a.m===13&&(a.n===1||a.n===4)||a.m===11&&(a.n===1||a.n===2||a.n===3||a.n===4)||a.m===10&&(a.n===2||a.n===3||a.n===4)||a.m===9&&(a.n===0&&a.chain===6||a.n===1&&a.second)||a.m===7&&a.n===2&&a.t<=19||a.m===6&&(a.n===2&&[3,4,7].includes(a.v)||a.n===0&&a.chain===5)||a.m===5&&(a.n===4||a.n===0&&a.light&&a.chain===4&&a.drive))){
 let l=P[0].x<P[1].x?P[0]:P[1],mid=Math.max(-565+separation/2,Math.min(2130-separation/2,(P[0].x+P[1].x)/2));l.x=mid-separation/2;other(l).x=mid+separation/2}
 follow47()
 checkKO()
}
function follow47(){
 let focus=P[seat].x
 let shift=focus-wanted
 wanted=Math.min(800,Math.max(-800,wanted+(shift<372?shift-372:shift>1228?shift-1228:0)))
 if(dist(P[0])<1420){
 const left=Math.min(...P.map(a=>a.x)),right=Math.max(...P.map(a=>a.x))
 wanted=Math.max(-800,Math.min(800,Math.max(right-1510,Math.min(left-90,wanted))))
 }
 cam+=(wanted-cam)*.21
 cam=Math.max(focus-1390,Math.min(focus-210,cam))
 if(Math.abs(cam-wanted)<.4)cam=wanted

}
function checkKO(){
 if(teams){
 if(!ko43&&P.some(a=>!a.hp)){
 for(const a of P)if(!a.hp)score[1-a.i]++
 let over=score.some(n=>n>=3)
 result=score.every(n=>n>=3)||!over&&P.every(a=>!a.hp)?'Hòa':(over?score[seat]>=3:P[seat].hp)?'Chiến thắng':'Thất bại'
 ko43=over?result.toUpperCase():result==='Hòa'?'HÒA':P[seat].hp?'THẮNG HIỆP '+bout:'THUA HIỆP '+bout
 delay=105;release();events=[]
 }
 return
 }
 if(P.some(a=>!a.hp)){let win=Math.sign(P[0].hp-P[1].hp);if(win)score[win>0?0:1]++;mode='end';result=online&&win?((win>0?0:1)===seat?'Bạn thắng':'Bạn thua'):win===0?'Hòa':win>0?'Bạn thắng':'Máy thắng';release()}
}
let noiseBuf=null
