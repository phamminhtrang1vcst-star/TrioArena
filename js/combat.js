function defense(a){
 if(a.m===3&&(a.flight>0||a.down>0))return 4
 if(a.m===14&&a.n===1)return 4
 if(a.inv||a.m===13&&(a.n===4||a.n===1&&a.t>=2&&a.t<=19)||a.m===11&&(a.n===4||a.n===1&&!a.plumS1Alt&&a.t>=5&&a.t<=30||a.n===2&&a.plumTP&&a.t<=20||a.n===0&&a.chain===3&&a.t<=7)||a.m===10&&(a.n===4||a.n===2&&a.t<=25)||a.m===8&&a.n===4&&a.t>=30||a.m===7&&a.n===4&&a.hit||a.m===6&&a.n===4)return 4
 if(a.m===11&&a.n===3&&a.plumCounter)return 2
 if(a.m===10&&(a.n===3&&a.t<=28||a.n===1&&a.t<=38||a.n===2&&a.t<=36))return 2
 if(a.m===10&&a.n===0&&a.chain===5&&a.t<=10)return 1
 if(a.m===8&&a.n===3&&a.t>=4&&a.t<=19)return 2
 if(a.m===6&&(a.shell||a.guard||a.n===2&&a.v===7))return 2
 if(a.m===6&&a.n===0&&a.chain===3)return 1
 if(a.n===4&&a.m===0&&a.t<14)return 3
 if(a.n===4&&a.t<([46,36,53,48,48,57][a.m]))return 2
 if(a.m===5&&!a.light&&a.n===0&&a.chain===3&&a.t>=5&&a.t<=13)return 1
 return 0
}
function profile(a,b,n){
 const basic=n===0||n===6,last=n===6||basic&&a.chain===[5,5,5,4,3,a.light?6:5,5,5,5,6,5,5,5,5,6][a.m]
 const grab=a.m===12&&a.t===9&&["grab","pierce"].includes(a.variant)||n===2&&((a.m===0&&b.fly&&a.marks===1)||(a.m===1&&(b.slow||frame-a.rush<75||a.marks>=2)))
 const sweep=a.m===14&&(n===1||n===2||n===4||n===0&&(a.chain===3||a.chain===6))||a.m===13&&(n===1||n===0&&a.chain===5||n===4&&a.t===62)||a.m===12&&n===1||a.m===5&&!a.light&&n===2&&a.vert>.4||a.m===10&&(n===2||n===3||n===0&&a.chain===5||n===1&&a.t===35||n===4&&a.t===14)||a.m===11&&(n===0&&a.chain>=4||n===1&&a.plumSweep||n===2||n===3&&a.plumCounter||n===4&&a.t===62)
 const finish=last&&a.m!==8&&!(a.m===2&&n===0&&!a.enhanced&&a.t<65)&&!(a.m===5&&!a.light)||n===5&&a.m===1||n===4&&(a.m<2||a.m===3||a.m===5&&a.t===57||a.m===10&&a.t===62||a.m===11&&a.t===62||a.m===13&&a.t===62||a.m===14&&a.t===64)
 return {grab,sweep,finish,ground:sweep||n===4&&[0,1,3,5,10,11,13].includes(a.m)||a.m===10&&n===0&&a.chain===5,force:a.m===14&&a.n===1&&a.variant==="s11"?3:n===4&&(a.power||a.m===10||a.m===13)?3:n===4||grab||a.m===10&&(n===2||n===3)||a.m===11&&(n===2||n===3&&a.plumCounter)||a.m===5&&!a.light&&basic&&a.chain===3?2:basic&&!last?0:1}
}
function eligible(a){
 return mode==='play'&&!delay&&a.hp&&!mageLock()&&!a.escape&&!a.inv&&!a.bind&&!a.prone&&(a.stun||a.fly||a.bounce||a.fall||a.grace&&a.n<0&&!a.jump)
}
function clearReaction(a){
 a.orangeFall=false;a.rebound=false
 a.stun=a.fly=a.bind=a.bounce=a.jump=a.fall=a.raise=a.flight=a.down=a.prone=a.juggle=a.hits=a.locked=a.push=0
 a.throwTicks=0;a.airHits=a.lift=a.land=a.follow=a.bufferF=0;a.confirm=false;a.queue=a.n=-1;a.hit=false;a.last=-100;a.branchEnd=0
}
function escapeInput(a){
 if(mageLock())return
 if(mode!=='play'||delay||!a.hp)return
 if(eligible(a)){substitute(a);return}
 a.notice=36
 a.bufferF=a.escape||a.bind||a.prone||a.inv?0:24
}
function substitute(a){
 if(!eligible(a))return
 let b=other(a),x=b.x-b.f*220
 a.ghostFloor=ground(a);a.ghost=a.x;a.ghostY=ground(a)-height(a);a.smoke=25
 if(online)netQueue[a.i]=null;else if(!a.i)queued=null;clearReaction(a);resetPressure(a);a.bufferF=a.notice=a.grace=0;a.protection=0;a.swept=false;a.escape=900;a.inv=30;a.safe=30
 a.x=x< -565||x>2130?b.x+b.f*220:x
 a.f=Math.sign(b.x-a.x);a.walkZ=0
 b.orbUntil=b.stormUntil=0;b.cuts=b.tag=b.seal=b.marks=0
 playSFX(a,'dash')
}
// Count simulation ticks, not hits. Multi-hit moves share one pressure window.
const BREAK_LIMIT=240, FREE_RESET=12, RISE_SAFE=42
function tier(a){
 const t=a.pressure||0
 return t>=BREAK_LIMIT||a.protection>=3000?3:t>=195||a.protection>=1900?2:t>=145||a.protection>=1000?1:0
}
function resetPressure(a){
 a.pressure=a.freeTicks=a.protection=a.locked=a.hits=0
 a.swept=false
}
function pressureTick(a){
 if(a.breakFall){
  if(!--a.breakFall)recover34(a,RISE_SAFE)
  return
 }
 if(a.stun||a.fly||a.fall||a.bind||a.bounce||a.prone){
  a.pressure=(a.pressure||0)+1
  a.freeTicks=0
 }else if(a.pressure||a.protection||a.hits||a.swept){
  a.freeTicks=(a.freeTicks||0)+1
  if(a.freeTicks>=FREE_RESET)resetPressure(a)
  return
 }else return
 if(tier(a)<3||!a.hp)return
 // Finish a committed ultimate once. Never extend protection for repeated grabs.
 const attacker=other(a)
 if(attacker.n===4&&attacker.hit&&a.pressure<BREAK_LIMIT+90)return
 floorHit(a)
 a.breakFall=12
 a.inv=a.prone=a.stun=13
}
function recover34(a,ticks){
 clearReaction(a);resetPressure(a);a.breakFall=0;a.rebound=false;a.grace=0;a.inv=a.safe=ticks
}
function floorHit(b){
 clearReaction(b);b.land=16;b.prone=b.stun=[60,38,16,1][tier(b)]
}
function combatTick(a){
 if(a.throwTicks>0){
  if(!a.fly||a.prone||a.bind)a.throwTicks=0
  else {a.x+=a.throwDir*(6+a.throwTicks*.96);a.throwTicks--}
 }
 if(a.land)a.land--;if(a.notice)a.notice--
 if(a.grace)a.grace--
 if(a.prone||a.bind||a.inv)a.grace=a.bufferF=0
 else if(a.bufferF)a.bufferF--

 for(let k of ['safe','escape','smoke','push'])if(a[k])a[k]--
 if(!a.breakFall&&a.prone&&!--a.prone)recover34(a,RISE_SAFE)
 if(a.stun||a.fly||a.bind||a.bounce)a.locked++
 pressureTick(a)
 if(a.lift)a.lift--
 if(!a.hits||a.prone)a.airHits=a.lift=0
}
let shakeLength=0, shakePower=0, shakeDir=1
// Impact coordinates are stored in world space, before any pushback.
function contact(a,b,n,heavy){
 b.ink=(b.ink||[]).filter(v=>frame-v.at<26).slice(-2)
 b.ink.push({x:b.x,y:ground(b)-height(b)-(b.m>=2?135:186),at:frame,d:Math.round(b.damage)})
 const side=Math.sign(a.x-b.x)||-a.f
 b.sparkSide=side
 if(a.m===6&&n===4&&a.captured&&a.t!==121){b.contactFX={x:b.x,y:ground(b)-112,side,heavy:false};hitShake(0,-side);return}
 b.contactFX={pending:true,x:b.x+side*(b.m>=2?41:56),y:ground(b)-height(b)-(b.m>=2?112:167),heavy,side}
 hitShake(heavy&&n===0?1:n,-side)
 freeze=Math.max(freeze,heavy?3:2)
}
function spark(a){
 const p=a.contactFX
 if(!p||a.flash<5)return
 const u=(12-a.flash)/8
 g.save();g.translate(p.x,p.y);g.scale(-p.side,1);g.globalAlpha=1-u
 const r=p.heavy?124:79
 glow(0,0,r*(.63-u*.5),'#ff8d23')
 g.rotate(-.67)
 for(const [w,c] of [[14,'#ff8b24'],[5,'#fffbd9']]){
  g.strokeStyle=c;g.lineWidth=w*(1-u);g.beginPath()
  g.moveTo(-r*(.6+u),15);g.quadraticCurveTo(0,-17,r*(.8+u),10);g.stroke()
 }
 for(let i=0;i<12;i+=lite?2:1){
  const v=i*2.399,d=r*(i%2?.52:1),x=d*Math.cos(v),y=d*Math.sin(v)
  line(x*u,y*u,x*(.55+.7*u),y*(.55+.7*u),i%2?'#ffbf38':'#ffffec',5-4*u)
 }
 g.restore()
}
function punchText(label,x,y,size,age,color){
 const s=1+.34*Math.max(0,1-Math.abs(age-2)/5)
 g.save();g.translate(x,y);g.scale(s,s);g.transform(1,0,-.19,1,0,0)
 g.font='900 '+size+'px Impact,Arial Black,DejaVu Sans,sans-serif'
 g.textAlign='center';g.textBaseline='middle';g.lineJoin='round'
 g.strokeStyle='#281528';g.lineWidth=7;g.strokeText(label,0,1)
 g.fillStyle=color;g.fillText(label,0,0);g.restore()
}
function shadowScale(a){return 1-.6*Math.min(1,height(a)/360)}
function fighterPose(a){
 const y=floor-height(a)
 if(a.fly||a.fall||a.prone||a.stun){
  const dir=-(a.sparkSide||a.f),h=a.m>=2?90:145
  const tilt=a.rebound?1.16:a.fly?(a.m===2?.06:.32)+.99*phase(1-a.fly/(a.flightSpan||a.fly),0,.85):a.fall?1.15:a.prone?0:.23*Math.min(1,a.stun/6)
  if(!a.prone&&!a.bind){
   g.translate(a.x,y-h);g.rotate(dir*tilt);g.translate(-a.x,h-y)
  }
  if(a.land>6&&a.prone)g.translate(0,-19*Math.sin(Math.PI*(16-a.land)/10))
  return
 }
 if(a.n!==8&&a.n!==0)return
 const t=a.t,at=a.n===8?3:a.pre||6
 const wind=phase(t,0,at*.5)-phase(t,at*.5,at)
 const drive=phase(t,at*.52,at)-phase(t,at,Math.max(at+2,Math.min(a.len,at+9)))
 const lean=a.n===8?.29:.16
 g.translate(a.x,y);g.transform(1+.09*drive,-.02*drive*a.f,(wind*.09-lean*drive)*a.f,1-.08*wind-.045*drive,0,0);g.translate(-a.x,-y)
}

function hitShake(n,dir){
 const power=n===0?2.5:n===5?18:n===4?11:6
 if(shake && shakePower*shake/shakeLength>power)return
 shakePower=power
 shake=shakeLength=n===0?5:n===5?26:n===4?14:9
 shakeDir=dir<0?-1:1
}
function shakeWorld(){
 if(!shake||mode!=='play')return
 const age=shakeLength-shake, amp=shakePower*shake/shakeLength
 const x=shakeDir*amp*Math.cos(age*2.4), y=amp*.52*Math.cos(age*1.83+.6)
 const zoom=1+amp/620
 g.translate(800+x,450+y);g.scale(zoom,zoom);g.translate(-800,-450)
}
function resolve(a,dmg,cc,rage,n=a.n){
 const b=other(a),p=profile(a,b,n),armor=defense(b)
 if(b.breakFall||b.safe||b.inv)return false
 if(a.m===6){
 p.ground=[2,8].includes(a.strike)
 if(p.ground)p.sweep=true
 if(a.strike===7)p.force=2
 }
 if(b.m===6&&b.parryM&&b.energy>=40&&!b.inv&&!b.stun&&n!==4){counterM(b,40);freeze=2;dmg=Math.round(.3*dmg);b.hp=Math.max(0,b.hp-dmg);b.flash=12;b.damage=dmg;if(dmg>0)contact(a,b,n,p.finish||n===4||n===3||dmg>=200);return false}
 if(b.m===6&&b.guard&&n===0)return false
 if(b.m===6&&b.guard)p.force=0
 if(a.m<10&&b.prone&&tier(b)<2&&!b.swept&&[1,2].includes(n)){p.ground=p.sweep=true}
 if(!b.hp||armor===4||armor===3&&p.force<3||b.prone&&(tier(b)>=2||!p.ground||p.sweep&&b.swept))return false
 if(b.m===9&&b.n===2&&b.second&&b.t<45&&n!==4){
 b.inv=17;b.powered=true;b.x=a.x-a.f*151;b.f=a.f;b.depth=a.depth;b.t=44;return false
 }
 if(b.m===7&&b.n===3&&b.t>=2&&b.t<21&&n!==4){
  b.counterDu=true;b.inv=16;b.t=21;playSFX(b,'cast');return false
 }
 if(b.m===11&&b.n===3&&b.t>=2&&b.t<=34&&n!==4){
  b.plumCounter=true;b.inv=18;b.t=35;b.len=56;b.hit=false
  b.x=Math.max(-500,Math.min(2060,a.x-a.f*140));b.depth=a.depth;b.f=Math.sign(a.x-b.x)||b.f
  b.fx.push({x:b.x,y:b.depth,type:'flash',time:frame,w:440,f:b.f})
  b.fx.push({x:a.x,y:a.depth,type:'ring',time:frame,w:340,f:b.f})
  playSFX(b,'dash');return false
 }
 if(goldParry(b,a))return false
 if((b.fly||b.bounce||b.prone||b.fall)&&!b.bind&&n!==4){
  const power=tier(b)
  b.protection=(b.protection||0)+dmg
  dmg=Math.round(dmg*[1,.9,.7,.7][power])
  if(b.rebound){b.rebound=false;b.orangeFall=false;b.bounce=0;b.fly=22;b.stun=22}
 }
 b.hp=Math.max(0,b.hp-dmg);b.flash=12;b.damage=dmg;if(dmg>0)contact(a,b,n,p.finish||n===4||n===3||dmg>=200)
 if(b.m<5)b.r=Math.min(100,b.r+(a.m<2?7:5))
 a.r=Math.min(100,a.r+rage);if(a.boom!==frame)playSFX(a,p.finish||dmg>=155?'heavy':'hit',n===0?a.chain:0)
 if(armor>p.force){if(n===1||n===2)a.hit=true;return false}
 if(b.prone){
 if(!p.sweep)return false
 b.prone=b.stun=0;b.swept=true;b.fly=48;cc=48
 }
 if(n===0&&a.n===0&&a.m!==8){
   a.confirm=true
   freeze=Math.max(freeze,p.finish?2:1)
   
   if(a.m!==6&&a.m!==8&&!p.finish&&a.f*(b.x-a.x)>165)a.follow=3
 }
 if(b.fly&&!p.sweep&&!p.finish&&!b.bind&&!(swordCombo(a)&&a.chain===4)){
   b.airHits++
   if(b.airHits<=3){
    b.fly=Math.min(54,b.fly+[0,6,4,2][b.airHits])
    b.lift=9
   
   }
 }
 if(online)netQueue[b.i]=null;else if(!b.i)queued=null
 b.sparkSide=Math.sign(a.x-b.x)||-a.f
 b.follow=0
 b.grace=36;b.lastHit=frame;b.hits++;b.n=-1;b.hit=false;b.queue=-1;b.jump=0;b.walkZ=0;b.branchEnd=0
 b.raise=b.flight=b.down=0;b.last=-100
 b.displayHits=b.hits;b.popFrame=frame
 if(p.finish&&(n===0||n===6)){
  b.fly=b.stun=36;b.push=0;b.bounce=0;b.x+=a.f*29
  return true
 }
 if(p.finish){floorHit(b);b.x+=a.f*(n===4?95:65);return true}
 b.stun=Math.max(b.stun,n===0?Math.max(cc,23):Math.max(cc,n===4||dmg>=140?27:cc))
 if(n===0&&!b.fly&&!b.bind&&!b.bounce){b.push=7;b.x+=a.f*6}
 return true
}
const qiDamage=resolve
