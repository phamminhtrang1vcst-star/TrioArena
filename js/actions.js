function reset(clear=true){
 if(teams){if(clear){slots=[0,0];bout=1}clock43=0;ko43='';netQueue=[null,null];events=[]}
 startStats();if(clear)score=[0,0]
 lost=cam=wanted=0;waves=[];darts=[];release();frame=0;delay=teams?120:70;mode='play';shake=freeze=plumSlow=0
 P=[0,1].map(i=>({i,m:teams?teams[i][slots[i]]:pairs[pair][i],ammo:[],fx:[],intent:0,heat:0,soundAt:-99,fire:-99,form:0,beats:0,shift:-99,shots:[],blades:[],orbUntil:0,stormUntil:0,energy:0,runM:0,windowM:0,pending:0,v:-1,bufferF:0,grace:0,notice:0,reserveCD:[0,0,0],dashCount:3,dashTimer:0,escape:0,safe:0,prone:0,smoke:0,hits:0,lastHit:-100,locked:0,push:0,depth:737,walkZ:0,land:0,lift:0,airHits:0,haste:0,flight:0,down:0,raise:0,fall:0,stock:2,reload:0,air1:0,air2:0,trail:0,tag:0,recast:0,seal:0,cuts:0,buff:0,x:i?1110:490,f:i?-1:1,hp:12000,r:0,cd:Array(9).fill(0),n:-1,t:0,marks:0,expiry:0,stun:0,jump:0,fly:0,bind:0,slow:0,bounce:0,chain:0,last:-100,walk:0,flash:0,extra:0,rush:-100,inv:0,hit:false,queue:-1}))
}
reset()
const other=a=>P[1-a.i],dist=a=>Math.abs(a.x-other(a).x)
function launchHeight(a){
 const duration=Math.max(1,a.flightSpan||a.fly)
 const u=Math.max(0,Math.min(1,1-a.fly/duration))
 const start=a.launchY||0
 const peak=a.flightPeak||Math.min(190,91+duration*1.85)
 // z(t) = z0 + v*t - g*t²/2, with z(duration) = 0.
 return (1-u)*(start+4*peak*u)
}
function height(a){
 if(swordCombo(a)){
  if(a.chain===4)return 70*Math.sin(Math.PI*Math.min(1,a.t/29))**2
  if(a.chain===5)return 385*(phase(a.t,1,20)-phase(a.t,35,45))
 }
 if(a.fly&&!a.bind)return launchHeight(a)
 if(!a.m){
  if(a.n===4)return 232*Math.max(0,Math.min(1,(a.t-5)/15,(46-a.t)/11))
  if(a.n===2&&a.move==='dive')return 130*Math.sin(Math.PI*Math.min(1,a.t/12))
  if(a.n===0&&a.chain===5)return 83*Math.sin(Math.PI*Math.min(1,a.t/15))
 }
 if(a.m===11&&a.n===2&&a.plumAir&&!a.fly&&!a.bind)return a.plumAir
 if(a.m===10&&!a.jump&&!a.fly&&!a.bind&&!a.bounce&&!a.fall)return melonHeight(a)
 if(a.m===9&&a.n===4)return 0
 if(a.m===9&&a.n===2&&a.t<16)return 74*Math.sin(Math.PI*a.t/16)
 if(a.m===8&&!a.jump&&!a.fly&&!a.bind&&!a.bounce&&!a.fall)return appleLift(a)
 if(a.m===7&&!a.jump&&!a.fly&&!a.bind&&!a.bounce&&!a.fall)return a.n===4&&a.hit?161*(phase(a.t,57,70)-phase(a.t,71,77)):a.n===1?62*(phase(a.t,7,13)-phase(a.t,14,24)):0
 if(a.m===6&&a.n===2&&a.v===5)return 154*Math.sin(Math.PI*a.t/a.len);if(a.fall)return 170*a.fall/8;if((a.m===13||a.m===14)&&!a.jump&&!a.fly&&!a.bind&&!a.bounce)return 0
 if(a.m>=3&&!a.jump&&!a.fly&&!a.bind&&!a.bounce)return a.m===5?goldHeight(a):berryHeight(a);return a.bind?156:a.fly?launchHeight(a):a.rebound?(a.bounce>=30?0:85*Math.sin(Math.PI*a.bounce/30)):a.bounce?169*Math.sin(Math.PI*a.bounce/48):a.jump?214*Math.sin(Math.PI*a.jump/46):0}
function next(a){
 if(!a.m||!a.hit)return -1
 if(a.m)return a.n===3&&a.extra?3:-1
 return a.n>0&&a.n<4&&a.t>=a.pre+[0,18,20,16][a.n]&&a.t<a.pre+[0,18,20,16][a.n]+36?a.n+1:-1
}
function axisX(){
 const k=+keys.has('ArrowRight')-keys.has('ArrowLeft')
 return Math.abs(joy)>.19?joy:k
}
function faceInput(a){
 if((online||!a.i)&&a.n<0&&!a.stun&&axisX())a.f=Math.sign(axisX())
}
function front(a,b){return a.f*(b.x-a.x)>=0}
function advance(a,speed,stop){
 const b=other(a),ahead=a.f*(b.x-a.x)
 a.x+=a.f*(same(a,b)&&ahead>=0?Math.min(speed,Math.max(0,ahead-stop)):speed)
}
// V28: stage-specific timing. Keep native strike frames and final recovery.
const linkRatio=[0,.667,.671,.729,.75,.785]
const dashSpeed=[44,44,43,41,39,36,32,28,24,20,16,13,10]
function lastNormal(a){return [5,5,5,4,3,a.light?6:5,5,5,5,6,5,5,5,5,6][a.m]}
function linkTick(a){if(swordCombo(a)&&a.chain<5)return [0,22,29,37,32][a.chain];return a.chain>=lastNormal(a)?a.len:Math.round(a.len*linkRatio[a.chain])}
function normalReady(a){return a.n===0&&a.confirm&&a.t>=linkTick(a)&&a.t<a.len}
function normalInput(a,held=false){
 if(a.n!==0)return act(a,0)
 if(normalReady(a)){
  a.n=-1;a.queue=-1;a.confirm=false;a.follow=0
  perform(a,0)
 }else if(!held&&(a.m===14?a.chain<6&&a.t>=2:a.t>=linkTick(a)-7)){
  a.queue=0
 }
}
function press(n,player=P[0]){
 if(mageLock())return
 queued=null
 const a=player,old=a.n,t=a.t
 if(old===0&&n===0)return normalInput(a)
 act(a,n)
 if(cancelReady(a,n)||mode!=="play"||delay||a.stun||a.bind||a.prone||a.n!==old||a.t!==t||a.queue>=0||a.pending)return
 if((old>=0&&a.len-t<=10)||(old<0&&a.jump&&a.jump<=10))
 queued={n,expires:frame+10}
 else if(old===0&&!a.confirm&&(n===8||n>=1&&n<=3))queued={n,expires:frame+4,onHit:true}
}
function cancelReady(a,n){
 return a.n===0&&a.t>0&&a.confirm&&(n===8||n>=1&&n<=3)
}
function act(a,n){
 if(mageLock())return
 if(!cancelReady(a,n))return perform(a,n)
 // Keep native recasts and sword links intact.
 if(a.m===2&&n===2&&a.seal||a.m===5&&n!==8&&goldWindow(a)||a.m===6&&n!==8)return perform(a,n)
 if(a.stun||a.prone||a.bind||a.fly||a.bounce||a.fall||a.jump||a.pending)return
 const old={n:a.n,t:a.t,f:a.f,queue:a.queue,hit:a.hit}
 a.n=-1
 perform(a,n)
 if(a.n<0)Object.assign(a,old)
 else {a.confirm=false;a.follow=0}
}
function perform(a,n){if(P.some(p=>p.m===6&&p.n===4&&p.t<48))return
 faceInput(a)
 if(a.m===6&&n===2&&mode==='play'&&!delay&&a.hp){
 if(a.stun&&!a.prone&&!a.bind&&a.energy>=60&&!a.cd[2]){counterM(a,60);return}
 }
 if(a.stun||a.prone||a.bind||a.fly||a.bounce||a.fall)return
 if(mode==='play'&&!delay&&a.hp&&a.m===2&&n===2&&a.seal){a.seal=0;a.cuts=30;return}
 if(mode!=='play'||delay||a.stun||!a.hp)return
 if(airLink(a,n)){
  if(n===8&&!a.dashCount||n===4&&a.r<100||n===1&&a.air1||n===2&&!a.tag&&a.air2)return
  const h=height(a)
  a.n=-1;a.queue=-1;a.jump=a.raise=0;a.recast=0
  if(n===3){a.flight=0;a.down=Math.max(1,Math.round(h*45/245));return}
  if(!a.flight){a.down=Math.max(1,Math.round(h*45/245))}
  if(n===8&&(a.i===0||online)&&axisX())a.f=Math.sign(axisX())
 }else if(a.jump)return
 if(n===8){
 if(a.n>=0||!a.dashCount)return
 if(a.dashCount===3)a.dashTimer=55
 a.dashCount--;a.n=8;a.t=0;a.len=13;a.hit=false;a.queue=-1;a.inv=Math.max(9,a.inv);return
 }
 if(!a.m&&[1,2,4].includes(n))return nqAct(a,n)
 if(a.m===14)return peachAct(a,n)
 if(a.m===13)return grapeAct(a,n)
 if(a.m===12)return act13(a,n)
 if(a.m===11)return plumAct(a,n)
 if(a.m===10)return melonAct(a,n)
 if(a.m===9)return thornAct(a,n)
 if(a.m===8)return appleAct(a,n)
 if(a.m===7)return duAct(a,n)
 if(a.m===6)return mageAct(a,n);if(a.m===5)return goldAct(a,n)
 if(a.m===4)return kAct(a,n)
 if(a.m===3)return berryAction(a,n)
 if(a.n>=0&&next(a)!==n){if(a.m===1&&a.n>0&&a.n!==4&&n>0&&n<5)a.queue=n;return}
 if(n===7){a.jump=46;return}
 if(n===3&&a.extra)n=5
 if(a.cd[n]||n===4&&a.r<100)return
 const b=other(a)
 a.n=n;a.t=0;a.hit=false;a.queue=-1
 ;[a.pre,a.len,a.cd[n]]=timing[a.m][n]
 if(n===0){a.chain=frame-a.last<42?a.chain%5+1:1;a.last=frame}
 if(!a.m&&n===0){a.pre=[0,6,7,9,10,15][a.chain];a.len=[0,18,19,22,23,28][a.chain]}
 if(a.m===2&&n===0){a.enhanced=a.buff>0;if(a.enhanced){a.pre=3;a.len=11}else{if(a.chain<=3||a.f!==a.comboDir||frame-a.prevStart>42)a.cross=false;a.prevStart=frame;a.comboDir=a.f;a.pre=orangeTimes[a.chain][0];a.len=[0,32,38,41,40,83][a.chain]}}
 if(n===5)a.extra=0
 a.power=n===4&&(a.m?(a.marks===3||b.stun||b.slow):(a.marks===3&&b.bounce))
 if(n===4)a.r=0
}
function impact(a){
 let b=other(a),n=a.n
 if(!same(a,b)||b.inv||(!b.m&&b.n===4&&b.t<14)||dist(a)>[246,277,650,360,3200,370][n]||a.f*(b.x-a.x)<-15||(b.jump||b.flight||b.down)&&height(b)>126&&n!==4)return
 const linked=b.fly&&a.marks===1,heldBefore=b.bind&&a.marks===2
 let dmg=[78+6*a.chain,175,125,214,a.power?920:505,250+Math.round((12000-b.hp)*.045)][n],cc=n===0?7:12
 if(n===0&&b.bounce)return
 if(!resolve(a,dmg,cc,n===4?0:20))return
 a.hit=true
 if(n>0&&n<4&&!b.prone){
 if(!a.m){
 if(n===1){b.fly=54;cc=54;a.marks=1}
 if(n===2){if(linked){b.fly=0;b.bind=72;cc=72;a.marks=2}else{b.slow=90;a.marks=0}}
 if(n===3){if(heldBefore){b.bind=0;b.bounce=48;cc=48;a.marks=3}else{a.marks=0;b.x+=a.f*98}}
 }else{
 let link=n===1&&b.slow||n===2&&frame-a.rush<75||n===3&&a.marks>=2
 if(n===1){a.rush=frame;if(link){b.fly=48;cc=48}}
 if(n===2){b.slow=120;if(link){b.bind=72;b.fly=0;cc=72}}
 a.marks=Math.min(3,a.marks+(n===1&&link?2:1));a.expiry=240
 if(link)for(let j=1;j<=3;j++)a.cd[j]=Math.max(0,a.cd[j]-90)
 if(n===3&&a.marks===3)a.extra=150
 }}
 if(n===4)a.marks=0
 if(!b.prone)b.stun=Math.max(cc,b.stun)
 freeze=Math.max(freeze,[1,1,1,2,2,2][n])
}
function control(a,d){
 if(a.stun||a.prone||a.fly||a.bind||a.bounce||a.fall){a.walk=0;return}
 let b=other(a)
 if(a.n===-1){
 a.walk=d||a.walkZ
 if(d){a.x+=d*(a.slow?3:6)*(a.haste?1.3:1)*(a.m===4&&a.flight?1.2:1);if(!a.jump)a.f=Math.sign(d)}
 }else a.walk=0
}
