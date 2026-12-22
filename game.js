
const c=document.querySelector('canvas');let g=c.getContext('2d',{alpha:false})
g.scale(.8,.8)
let online=false,seat=0;let lost=0,scenery,stone,wanted=0,queued=null,reading='Đang đo…',lite=false
const halos=new Map(),icons=new Map()
function surface(w,h){
 let t=document.createElement('canvas');t.width=w;t.height=h;return t
}
let time=0;
const sources=['assets/00.png','assets/01.png','assets/02.png','assets/03.webp','assets/04.png','assets/05.png','assets/06.png','assets/07.png','assets/08.webp','assets/09.webp','assets/10.webp','assets/11.png','assets/12.webp','assets/13.webp','assets/14.webp','assets/15.png','assets/16.webp','assets/17.webp','assets/18.webp','assets/19.webp','assets/20.webp','assets/21.webp','assets/22.webp','assets/23.webp','assets/24.webp','assets/25.webp','assets/26.webp','assets/27.webp','assets/28.webp','assets/29.webp','assets/30.webp','assets/31.webp','assets/32.png','assets/33.png','assets/34.webp','assets/35.webp','assets/36.webp','assets/37.webp','assets/38.webp','assets/39.webp','assets/40.webp','assets/41.webp','assets/42.webp','assets/43.webp','assets/44.webp','assets/45.webp','assets/46.webp','assets/47.webp','assets/48.webp','assets/49.webp','assets/50.webp','assets/51.webp','assets/52.webp','assets/53.webp']
const imgs=[],atlasIds=[[4,5,...Array.from({length:20},(_,i)=>34+i)],[0,1,2,6],[7,8,9,10],[11,12,13,14],[15],[16,17,18],Array.from({length:13},(_,i)=>19+i)]
let loading=false
async function loadPair(index){
 if(loading)return
 loading=true
 release()
 const msg=document.querySelector('p')
 msg.textContent='Đang tải đấu sĩ…'
 c.hidden=true;msg.hidden=false
 try{
  const active=new Set([32,33,...pairs[index].flatMap(m=>atlasIds[m])])
  for(let i=0;i<imgs.length;i++)if(!active.has(i))imgs[i]=null
  const jobs=[]
  for(const i of active){
   if(!imgs[i]||imgs[i].complete&&!imgs[i].naturalWidth){const im=new Image();im.src=sources[i];imgs[i]=im}
   jobs.push(imgs[i].decode())
  }
  await Promise.all(jobs)
  pair=index;reset();last=stamp=prev=acc=count=spent=0;shown=''
  msg.onclick=null;c.hidden=false;msg.hidden=true
 }catch(err){
  msg.textContent='Không tải được ảnh. Chạm để thử lại.'
  msg.onclick=()=>loadPair(index)
 }finally{loading=false}
}
let cam=0,side=0,score=[0,0],P,frame,mode,result,joy=0,jy=0,bot=true,shake=0,delay,freeze=0,plumSlow=0,audio,keys=new Set,held=new Map
const names=['Ngũ Quả Sư Phụ','Ma Bá Thiên Vương'],colors=['#53f5da','#ff7362'],floor=753
const skills=[['Liên hoàn','Thiên Sơn Bạo Vũ Cước','Lưỡng Nghi Thái Cực Trận','Kinh Thiên Thiết Đầu Chùy','Bách Bội Chí Tôn Ba Động Quyền'],['Liên hoàn','Xích Thố Xung Kích','Hắc Ám Lôi Trận','Ma Vương Liên Trảm','Thiên Ma Hủy Diệt Pháo','Toái Thiên Trảm']]
const timing=[[[6,21,0],[12,70,600],[10,76,720],[16,80,840],[14,78,0]],[[6,21,0],[14,22,300],[14,25,420],[11,27,480],[36,76,0],[22,41,0]]]
let waves=[],pair=0
const pairs=[[2,1],[2,0],[1,2],[0,2],[0,1],[1,0]]
names.push('Quýt Kiếm Sĩ')
skills.push(['Ngũ Liên','Kiếm Khí','Lướt Khắc Ấn','Kiếm Tốc','Ngũ Trọng Kiếm Khí'])
timing.push([[7,22,0],[10,29,240],[4,24,480],[4,19,780],[9,68,0]])
function defense(a){
 if(a.inv||a.m===11&&(a.n===4||a.n===1&&!a.plumS1Alt&&a.t>=5&&a.t<=30||a.n===2&&a.plumTP&&a.t<=20||a.n===0&&a.chain===3&&a.t<=7)||a.m===10&&(a.n===4||a.n===2&&a.t<=25)||a.m===8&&a.n===4&&a.t>=30||a.m===7&&a.n===4&&a.hit||a.m===6&&a.n===4)return 4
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
 const basic=n===0||n===6,last=n===6||basic&&a.chain===[5,5,5,4,3,a.light?6:5,5,5,5,6,5,5][a.m]
 const grab=n===2&&((a.m===0&&b.fly&&a.marks===1)||(a.m===1&&(b.slow||frame-a.rush<75||a.marks>=2)))
 const sweep=a.m===5&&!a.light&&n===2&&a.vert>.4||a.m===10&&(n===2||n===3||n===0&&a.chain===5||n===1&&a.t===35||n===4&&a.t===14)||a.m===11&&(n===0&&a.chain>=4||n===1&&a.plumSweep||n===2||n===3&&a.plumCounter||n===4&&a.t===62)
 const finish=last&&a.m!==8&&!(a.m===2&&n===0&&!a.enhanced&&a.t<65)&&!(a.m===5&&!a.light)||n===5&&a.m===1||n===4&&(a.m<2||a.m===3||a.m===5&&a.t===57||a.m===10&&a.t===62||a.m===11&&a.t===62)
 return {grab,sweep,finish,ground:sweep||n===4&&[0,1,3,5,10,11].includes(a.m)||a.m===10&&n===0&&a.chain===5,force:n===4&&(a.power||a.m===10)?3:n===4||grab||a.m===10&&(n===2||n===3)||a.m===11&&(n===2||n===3&&a.plumCounter)||a.m===5&&!a.light&&basic&&a.chain===3?2:basic&&!last?0:1}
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
 if(online)netQueue[a.i]=null;else if(!a.i)queued=null;clearReaction(a);a.bufferF=a.notice=a.grace=0;a.protection=0;a.swept=false;a.escape=900;a.inv=30;a.safe=30
 a.x=x< -565||x>2130?b.x+b.f*220:x
 a.f=Math.sign(b.x-a.x);a.walkZ=0
 b.orbUntil=b.stormUntil=0;b.cuts=b.tag=b.seal=b.marks=0
 playSFX(a,'dash')
}
function tier(a){return a.protection>=3600?3:a.protection>=2400?2:a.protection>=1200?1:0}
function recover34(a,ticks){
 clearReaction(a);a.protection=0;a.swept=false;a.rebound=false;a.grace=0;a.inv=a.safe=ticks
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
 if(a.prone&&!--a.prone)recover34(a,tier(a)===3?60:24)
 if(a.stun||a.fly||a.bind||a.bounce)a.locked++
 else if(!a.prone&&frame-a.lastHit>26){a.hits=a.locked=a.protection=0;a.swept=false}
 if(!a.prone&&!a.bind&&other(a).n!==4&&(a.locked>=540||tier(a)===3))recover34(a,60)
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
 if(a.m===6){
 p.ground=[2,8].includes(a.strike)
 if(p.ground)p.sweep=true
 if(a.strike===7)p.force=2
 }
 if(b.m===6&&b.parryM&&b.energy>=40&&!b.inv&&!b.stun&&n!==4){counterM(b,40);freeze=2;dmg=Math.round(.3*dmg);b.hp=Math.max(0,b.hp-dmg);b.flash=12;b.damage=dmg;if(dmg>0)contact(a,b,n,p.finish||n===4||n===3||dmg>=200);return false}
 if(b.m===6&&b.guard&&n===0)return false
 if(b.m===6&&b.guard)p.force=0
 if(a.m<10&&b.prone&&tier(b)<3&&!b.swept&&[1,2].includes(n)){p.ground=p.sweep=true}
 if(!b.hp||armor===4||armor===3&&p.force<3||b.prone&&(!p.ground||p.sweep&&b.swept))return false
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
 b.stun=Math.max(b.stun,cc>=34?cc:n===0?15:Math.max(cc,n===4||dmg>=140?27:cc))
 if(n===0&&!b.fly&&!b.bind&&!b.bounce){b.push=7;b.x+=a.f*6}
 return true
}
const qiDamage=resolve
function launch(a,kind){
 const f=a.f
 waves.push({depth:a.depth,owner:a,x:a.x+f*60,y:floor-107,f,kind,age:0})
 playSFX(a,'cast')
}
const orangeTimes=[[],[11],[10],[11,24],[10,23],[45,49,53,57,61,65]]
function swordCombo(a){return a.m===2&&a.n===0&&!a.enhanced}
function phase(t,start,end){
 const u=Math.max(0,Math.min(1,(t-start)/(end-start)))
 return u*u*(3-2*u)
}
function orangeAttack(a,b,t){
 const c=a.chain,k=orangeTimes[c].indexOf(t)
 const travel=(d,s,e)=>d*(phase(t,s,e)-phase(t-1,s,e))
 if(c<=2&&a.confirm&&b.stun&&front(a,b)){
  b.x+=a.f*travel(66,a.pre,a.pre+8)
  advance(a,travel(57,a.pre,a.pre+9),153)
 }
 if(c<=3)advance(a,travel([0,105,68,125][c],a.pre-7,a.pre+1),153)
 if(c===3&&a.cross)a.x+=a.f*travel(360,24,33)
 if(c===4&&a.cross){
  if(t===1)a.sweepDistance=Math.min(380,Math.max(0,(a.x-a.origin)*a.f+20))
  a.x+=a.f*(travel(-a.sweepDistance,4,13)+travel(a.sweepDistance,16,26))
 }
 if(c===5){
  if(t===1){a.dive=a.cross?Math.min(530,Math.max(0,(a.x-(a.f>0?-565:2130))*a.f)):98;a.flameX=a.cross?a.origin+a.f*183:a.x+a.f*220}
  a.x+=a.f*(travel(-a.dive,1,21)+travel(Math.min(125,a.dive*.25),37,45))
  if(t===41)playSFX(a,'cast')
 }
 if(k<0||!same(a,b)||height(b)>335)return
 if(c===5?Math.abs(b.x-a.flameX)>345:c===4&&a.cross?dist(a)>315:!front(a,b)||dist(a)>[0,235,248,275,265][c])return
 const dmg=[[],[68],[72],[39,45],[42,48],[13,13,13,13,13,51]][c][k]
 if(!qiDamage(a,dmg,5,[[],[15],[15],[7,8],[7,8],[2,2,2,2,2,5]][c][k]))return
 a.follow=0
 if(c===5){
  if(k===0){b.fly=0;b.stun=24}
  if(k===5){
   b.fly=b.flightSpan=28;b.launchY=0;b.land=0;b.prone=0;b.stun=28;b.orangeFall=true
  }
  return
 }
 b.stun=Math.max(b.stun,35)
 if(c===3&&k===1||c===4&&k===1){
  if(c===3){a.cross=true;a.origin=a.x}
  b.fly=b.stun=c===3?42:56;b.push=0
 }
}
function orangeFX(a){
 const t=a.t,c=a.chain
 if(c===5){
  if(t<45){
   if(t>34){
    const x=(a.flameX-a.x)*a.f
    for(const [w,color] of [[68,'#ff5c1744'],[33,'#ffac29'],[12,'#fffbd3']])line(30,-112,x,height(a),color,w)
   }
   return
  }
  const x=(a.flameX-a.x)*a.f
  g.globalAlpha*=Math.min(1,(a.len-t)/15)
  glow(x,-85,260,'#ff620e')
  for(let i=0;i<14;i++){
   const u=((t-45+i*5)%13)/13,X=x+Math.sin(i*17)*214
   line(X,-8,X+36*u,-15-(140+i%4*53)*u,i%2?'#ff8120':'#ffe172',15*(1-u))
  }
  for(const at of orangeTimes[c])if(t>=at&&t<at+8)arc(x,-12,22+(t-at)*18,'#fff2aa',9-(t-at),Math.PI,2*Math.PI)
 }else for(const at of orangeTimes[c]){
  const u=(t-at+2)/7
  if(u<0||u>=1)continue
  g.save();g.translate(40,-96);g.scale(1,c===4?1:.72)
  g.globalAlpha*=1-u
  const angle=(c===3||at===8?1:-1)*(1-2*u)
  for(const [w,color] of [[21,'#ff7619'],[6,'#fff6be']])arc(0,0,144,color,w,angle-.94,angle+.94)
  g.restore()
 }
}
function bladeStep(a){
 let t=a.t,b=other(a),n=a.n
 if(n===0&&!a.enhanced)return orangeAttack(a,b,t)
 if(n===0&&t===a.pre){
 if(a.chain===5&&a.enhanced)launch(a,5)
 else if(same(a,b)&&dist(a)<=235&&height(b)<175&&(b.x-a.x)*a.f>=0)qiDamage(a,65+a.chain*7,5,15)
 }
 if(n===1&&t===10)launch(a,1)
 if(n===2&&t>=4&&t<=16){
 advance(a,37,158)
 if(same(a,b)&&!a.hit&&dist(a)<=221&&height(b)<150&&a.f*(b.x-a.x)>0&&qiDamage(a,145,11,20)){
 a.hit=true;a.seal=300
 }}
 if(n===3&&t===4)a.buff=480
 if(n===4&&[9,20,31,42,53].includes(t))launch(a,4)
}
function projectiles(){
 for(let a of P)if(a.cuts>0){
 if((a.cuts-1)%6===0)qiDamage(a,58,6,2,2)
 a.cuts--
 }
 waves=waves.filter(q=>{
 q.age++;q.x+=q.f*(q.kind===4?22:26)
 let b=other(q.owner),big=q.kind===4
 if(Math.abs(q.depth-b.depth)<=45&&Math.abs(q.x-b.x)<(big?96:74)&&Math.abs(q.y-(floor-height(b)-(b.m===2?90:145)))<(big?222:161)){
 if(qiDamage(q.owner,big?175:q.kind===5?139:185,big?9:8,big?0:18,q.kind===5?6:q.kind)||b.lastHit===frame||b.flash===12)return false
 }
 return q.age<72&&q.x> -950&&q.x<2550
 })
}
const frames=[
[[192,374,251],[380,566,438],[572,750,631],[753,937,814],[942,1126,1002],[1131,1321,1193]],
[[192,373,250],[378,565,439],[569,754,631],[755,938,816],[944,1126,1001],[1130,1322,1193]],
[[192,373,251],[378,562,437],[580,758,641],[770,958,840],[957,1142,1021]],
[[169,352,281],[372,562,484],[580,777,683],[790,975,889],[992,1184,1071]],
[[191,369,254],[371,565,439],[568,739,631],[752,910,827],[954,1139,1017]],
[[200,339,278],[385,550,440],[550,757,635],[783,955,843],[976,1105,1042],[1123,1305,1235]],
[[218,355,280],[380,544,439],[568,743,634],[785,907,850],[974,1097,1035],[1129,1308,1237]],
[[209,339,274],[374,553,435],[554,782,613],[783,957,843],[964,1158,1027],[1174,1307,1235]],
[[185,337,265],[343,532,447],[533,747,638],[748,958,839],[959,1099,1035],[1121,1305,1230]],
[[173,331,273],[383,542,441],[543,754,612],[757,946,822],[947,1157,1014],[1168,1307,1238]],
[[173,301,241],[310,486,415],[516,699,601],[700,902,784],[914,1113,966],[1116,1249,1184]],
[[184,324,238],[322,496,440],[497,693,595],[694,916,782],[923,1116,975],[1126,1320,1184]],
[[164,308,239],[313,514,390],[516,695,585],[703,896,779],[918,1101,982],[1125,1248,1182]],
[[154,329,239],[330,497,412],[497,694,611],[720,887,775],[913,1111,970],[1111,1265,1188]],
[[155,314,243],[319,506,398],[510,703,576],[706,889,770],[887,1111,949],[1112,1331,1190]]]
function citrus(a){
 let n=a.n,t=a.t,r=a.stun?4:a.jump?2:n===8?3:n===0?4+a.chain:n===1?10:n===2?11:n===3?13:n===4?14:a.walk?1:0
 let row=frames[r],j=r<2?Math.floor(frame/(r?5:10))%6:r===4?(a.prone?(a.prone>9?2:a.prone>4?3:4):a.fly?1:0):r===2?Math.min(4,Math.floor((46-a.jump)/9)):r===14?Math.min(5,Math.floor(t/11)):Math.min(row.length-1,Math.floor(row.length*pose(a)))
 if(n===0&&!a.enhanced&&r>=5){
 const beats=orangeTimes[a.chain],start=beats.length===2&&t>=beats[1]-4?beats[1]:beats[0]
 j=Math.min(5,Math.max(0,Math.floor(2+(t-start)/2.6)))
 if(a.chain===3&&t>25&&a.cross){r=3;j=Math.min(4,Math.floor((t-26)/2))}
 if(a.chain===4){r=8;j=t<16?Math.min(4,Math.max(0,Math.floor((t-5)/2))):Math.min(5,Math.floor((t-16)/2.6))}
 if(a.chain===5){
  if(t<35){r=2;j=Math.min(4,Math.floor(t/7))}
  else if(t<55)j=Math.min(5,Math.floor((t-35)/3))
  else {r=0;j=Math.floor(t/9)%6}
 }
 row=frames[r]
 }
 if(r===11&&j>=3){r=0;row=frames[0];j=0}
 if(r===14)j=t<8?0:1+Math.min(4,Math.floor((t-8)/11))
 if(r===9&&a.enhanced){r=13;row=frames[r];j=2+Math.min(3,Math.floor(t*4/a.len))}
 let [l,h,cx]=row[j],k=r%5,top=[0,156,306,456,600][k],bottom=[155,302,454,599,755][k],scale=1.43
 if(r===4||r===9||r===14)top=601
 let feet=[154,298,455,597,742,151,302,444,592,743,150,298,444,592,738][r]
 g.save();g.translate(a.x,floor-height(a));g.scale(a.f,1)
 if(!a.hp)g.rotate(-1.4)
 if(a.buff){glow(0,-96,143,'#ec851a');for(let i=0;i<12;i++){let v=(frame*4+i*47)%208,X=85*Math.sin(i*7);line(X,-v,X,-v-16,'#ffd65c',3)}}
 g.save()
 if(swordCombo(a)){
  if(a.cross&&a.chain===4&&t<15)g.scale(-1,1)
  const rush=a.chain===3&&t>24&&t<34||a.chain===4&&t>4&&t<26
  if(rush){
   for(let i=0;i<6;i++)line(-235+i*11,-56-17*i,38,-63-17*i,i%2?'#ff8c48aa':'#fff6deaa',4)
   g.rotate(.31)
  }
  if(a.chain===5&&t<45)g.rotate(-.36*phase(t,0,15)+.93*phase(t,34,41))
 }
 const sprite=offset=>g.drawImage(imgs[8+Math.floor(r/5)],l,top,h-l,bottom-top,(l-cx)*scale+offset,(top-feet)*scale,(h-l)*scale,(bottom-top)*scale)
 if(!lite&&Number.isFinite(a.previousX)&&(n===8||n===0&&Math.abs(a.x-a.previousX)>9)){
  g.save();const dx=(a.previousX-a.x)*a.f
  g.globalAlpha*=.15;sprite(dx*1.8);g.globalAlpha*=1.7;sprite(dx*.9);g.restore()
 }
 sprite(0)
 g.restore();if(n===0&&!a.enhanced&&a.hp)orangeFX(a)
 g.restore()
}
function marks(){
 for(const a of P)if(a.m===2){
 let b=other(a),X=b.x,Y=ground(b)-height(b)-151
 if(a.seal||a.cuts){
 g.save();g.translate(X,Y)
 if(a.seal){
 g.drawImage(imgs[10],1036,187,76,98,-54,-69,108,138)
 g.rotate(frame*.04);arc(0,0,54,'#ff7700',7);arc(0,0,44,'#fff6ac',3);for(let i=0;i<8;i++){g.rotate(Math.PI/4);line(10,0,42,0,'#ffce61',4)}g.restore();text('ẤN '+(a.seal/60).toFixed(1),X,Y-67,26,'#fff4ac')}
 else{g.rotate(Math.floor((30-a.cuts)/6)*2.41);let u=(30-a.cuts)%6
 for(let j=0;j<3;j++){g.rotate(.64);line(-170,-32,170,32,'#ff711c88',22-u*3);line(-170,-32,170,32,'#fff6c0',5)}
 g.restore()}
 }
 }
 for(let q of waves){
 let R=q.kind===4?153:90
 g.save();g.translate(q.x,q.y+q.depth-floor);g.scale(q.f,1);g.globalCompositeOperation='lighter'
 for(let i=0;i<4;i++){
 g.beginPath();g.moveTo(-R,-R);g.quadraticCurveTo(R*1.15,0,-R,R);g.quadraticCurveTo(R*(.25+i*.23),0,-R,-R);g.fillStyle=['#ff360997','#ff691eff','#ffac17','#ffffc9'][i];g.fill()}
 g.restore()
 }}

names.push('Dâu Tây Thợ Săn')
pairs.unshift([3,2],[3,0],[3,1],[2,3],[0,3],[1,3])
skills.push(['Liên trảm','Chém đẩy lùi','Ngũ phi tiêu','Cất cánh','Thiên Không Trảm'])
let darts=[]
const airborne=a=>a.flight>0||a.m===3&&!!(a.raise||a.jump||a.down)
function airLink(a,n){
 if(a.m!==3||!airborne(a)||![1,2,3,4,8].includes(n))return false
 if(a.n<0)return true
 if(a.n===8)return a.t>=6&&n!==8
 if(a.n===3)return a.t>=5&&n!==3
 if(a.n===0)return a.t>=9
 return a.n===1&&a.kind==='triple'&&a.t>=26||a.n===2&&a.kind==='large'&&a.t>=8
}
function berryAim(a){
 const b=other(a)
 a.f=Math.sign(b.x-a.x)||a.f
 a.aim41={x:b.x,z:b.depth,y:floor-height(b)-100}
}
function liftBerry(a){a.flight=192;a.down=0;a.recast=0;a.jump=0;a.raise=0;a.chain=0}
function berryTimer(a){
 for(const k of ['recast','tag','raise','fall','air1','air2','trail'])if(a[k]>0)a[k]--
 if(a.flight&&!--a.flight)a.down=45
 else if(a.down)a.down--
 if(a.stock<2&&--a.reload<=0){a.stock++;a.reload=a.stock===2?0:a.m===4?720:600}
}
function berryAction(a,n){
 let b=other(a)
 if(n===2&&a.tag){
 const side=Math.sign(b.x-a.x)||a.f
 a.tag=0;a.old=a.x;a.trail=15;a.flight=a.down=a.raise=a.jump=0
 if(side>0)b.x=Math.min(1960,b.x);else b.x=Math.max(-395,b.x)
 a.depth=b.depth;a.x=b.x+side*164;a.f=-side;a.kind='back';a.n=2;a.len=18;a.t=0;a.hit=false
 qiDamage(a,245,17,10);return
 }
 if(n===1&&a.recast&&!airborne(a)){liftBerry(a);a.n=3;a.kind='up';a.len=13;a.t=0;return}
 if(a.n>=0){
 if(n===0&&a.n===0&&a.t>a.len-9)a.queue=0
 return}
 if(n===7){if(!a.flight&&!a.down)a.jump=46;return}
 const air=airborne(a)
 if(n===3){
 if(air||!a.stock)return
 if(a.stock===2)a.reload=600
 a.stock--;liftBerry(a)
 }else if(n===4){if(a.r<100)return;a.r=0;a.startH=height(a);a.flight=a.down=a.raise=a.recast=0}
 else if(n===1||n===2){
 if(air){if(a['air'+n])return;a['air'+n]=240}
 else{if(a.cd[n])return;a.cd[n]=n===1?360:420}
 }
 a.n=n;a.t=0;a.hit=false;a.queue=-1
 if(n===1||n===2||n===4)berryAim(a)
 a.kind=['basic',air?'triple':'push',air?'large':'five','up','ult'][n]
 a.len=[23,air?38:27,air?25:40,13,76][n]
 if(n===0){a.chain=frame-a.last<42?a.chain%4+1:1;a.last=frame;if(a.chain===4&&a.raise)a.raise=22}
 else a.chain=0
}
function berryHeight(a){
 if(a.n===4)return a.t<20?a.startH+(320-a.startH)*a.t/20:a.t<39?320:320*Math.max(0,(48-a.t)/9)
 if(a.raise)return a.chain===4?170*Math.max(0,1-a.t/11):170*Math.min(1,(42-a.raise)/8,a.raise/10)
 if(a.fall)return 170*a.fall/8
 if(a.flight)return 245*Math.min(1,(192-a.flight)/12)+4*Math.sin(frame/9)
 return 245*a.down/45
}
function throwStar(a,kind){
 let b=other(a),x=a.x+a.f*49,y=floor-height(a)-100,dx=a.f*(kind==='triple'?460:600),dy=height(a)
 const target=a.m===3?a.aim41:null
 let dz=0
 if(target){dx=target.x-x;dy=target.y-y;dz=target.z-a.depth}
 let speed=kind==='large'?25:29,l=Math.hypot(dx,dy,dz)||1
 darts.push({depth:a.depth,a,kind,x,y,vx:speed*dx/l,vy:speed*dy/l,vz:speed*dz/l,ttl:70})
 playSFX(a,'cast')
}
function dartStep(){
 darts=darts.filter(q=>{
 q.x+=q.vx;q.y+=q.vy;q.depth+=q.vz||0
 let b=other(q.a),h=floor-height(b),size=b.m>=2?177:300
 if(Math.abs(q.depth-b.depth)<=45&&Math.abs(b.x-q.x)<76&&q.y>=h-size-14&&q.y<=h+10){
 let big=q.kind==='large'
 if(qiDamage(q.a,q.rider|| (big?155:q.kind==='five'?51:112),5,big?12:5,2)){
 if(big)q.a.tag=180
 return false}if(b.flash===12)return false}
 return --q.ttl>0&&q.y<=floor+12&&q.x> -800&&q.x<2400})
}
function berryStep(a){
 let t=a.t,b=other(a),k=a.kind
 if(same(a,b)&&front(a,b)&&k==='basic'&&t===9&&dist(a)<240&&Math.abs(height(a)-height(b))<163){
 if(qiDamage(a,[0,77,81,105,142][a.chain],a.chain===3?35:9,16)){
 if(a.chain===3){b.flight=b.down=b.jump=b.bind=b.bounce=0;b.fly=37;a.raise=42}
 if(a.chain===4){b.fly=b.bind=b.bounce=b.flight=b.down=0;if(!b.prone){b.fall=8;b.stun=20};}
 }}
 if(k==='push'&&t===17&&!a.hit)a.recast=180
 if(k==='push'&&t>=4&&t<=17&&!a.hit){
 advance(a,39,160)
 if(same(a,b)&&front(a,b)&&!a.hit&&dist(a)<225&&height(b)<158&&qiDamage(a,191,16,20)){a.hit=true;b.x+=a.f*174;a.recast=180}
 }
 if(k==='triple'&&[6,16,26].includes(t))throwStar(a,k)
 if(k==='five'&&[6,12,18,24,30].includes(t))throwStar(a,k)
 if(k==='large'&&t===8)throwStar(a,k)
 if(k==='ult'&&t===48){freeze=2;if(Math.abs(b.depth-a.aim41.z)>52||!front(a,b)||height(b)>205)return;qiDamage(a,855,40,0)}
}
const berryFrames=[
[24,158,130,321,521,720,914,1112,1315],
[173,304,130,322,522,720,916,1113,1311],
[305,467,130,317,518,726,930,1124],
[469,603,128,344,574,826,1034,1229],
[608,750,130,336,534,725,921,1122],
[22,192,131,328,521,712,920,1120,1310],
[199,375,145,332,530,722,930,1124,1312],
[376,561,150,332,527,719,917,1112,1310],
[568,750,141,332,520,718,921,1115,1312],
[6,118,160,310,513,715,915,1127,1316],
[136,246,160,320,512,710,904,1150,1300],
[257,375,162,316,505,710,900,1118,1300],
[380,495,178,333,516,708,911,1147,1300],
[510,623,160,349,520,699,904,1135,1307],
[633,752,155,312,502,690,900,1141,1317]]
function berry(a){
 let n=a.n,t=a.t,fy=floor-height(a),r=a.stun?4:a.jump||a.down?2:n===8?3:n===0?4+a.chain:n>0?({push:9,five:10,up:11,triple:12,large:13,back:13,ult:14})[a.kind]:a.flight?2:a.walk?1:0
 let [top,bot,...xs]=berryFrames[r],N=xs.length-1
 let j=r<2?Math.floor(frame/(r?5:10))%6:r===4?Math.floor(frame/4)%4:r===2?a.flight?2:a.down?3:Math.min(4,Math.floor((46-a.jump)/10)):Math.min(N-1,Math.floor(pose(a)*N))
 if(r===9)j=Math.min(2,Math.floor(t/7))
 if(r===13)j=a.kind==='back'?Math.min(5,3+Math.floor(t/6)):Math.min(2,Math.floor(t/8))
 if(r===14)j=t<17?0:t<39?1:t<48?2:t<53?3:t<64?4:5
 let scale=r<5?1.47:r<9?1.14:1.74,l=xs[j],w=xs[j+1]-l
 g.save();g.translate(a.x,fy);g.scale(a.f,1)
 if(!a.hp)g.rotate(-1.45)
 if(a.flight||a.down)for(let d of [-1,1]){glow(72*d,-108,44,'#55ddff');line(72*d,-115,85*d,-21+9*Math.sin(frame), '#b4f5ff',6)}
 if(r===14&&t<48)glow(0,-101,70+t*3,'#ff3b51')
 g.drawImage(imgs[r<5?12:r<9?14:13],l,top,w,bot-top,-w*scale/2,-(bot-top)*scale,w*scale,(bot-top)*scale)
 if(r===14&&a.aim41){
 const z=a.aim41.z-a.depth
 if(t<48){g.save();g.translate(0,floor-fy+z);g.globalAlpha=.3;line(0,-4,3200,-4,'#ff3941',9);g.restore()}
 if(t>=48)g.translate(0,z)
 }
 if(r===14&&t>=48){
 g.globalAlpha=Math.max(0,1-(t-48)/28)
 for(let d of [1]){line(0,-9,d*3200,-75,'#ea0d4566',119);line(0,-20,d*3200,-82,'#ff593b',38);line(0,-29,d*3200,-86,'#fff3c2',13)}
 g.save();for(let i=0;i<24;i++){let X=i*98,Y=(t-48)*(t-65)*1.6;line(X,0,X+20,Y*(.6+.4*Math.sin(i*13)),'#ffbf55',5)}g.restore();for(let i=0;i<22;i++){let u=i/22,A=-2.1+u*2.6,V=240-60*u;line(Math.cos(A)*V,-80+Math.sin(A)*V,Math.cos(A+.13)*(V-3),-80+Math.sin(A+.13)*(V-3),'#ff3735',4+26*u);line(Math.cos(A)*V,-80+Math.sin(A)*V,Math.cos(A+.13)*(V-3),-80+Math.sin(A+.13)*(V-3),'#fff9af',2+9*u)}glow(80,-34,108,'#ff4021')}
 g.restore()
 if(a.trail){line(a.old,fy-90,a.x,fy-125,'#ff284a77',23);line(a.x-135,fy-24,a.x+135,fy-196,'#fff4ee',9)}
 if(a.tag){let b=other(a),Y=ground(b)-ground(a)+floor-height(b)-115;arc(b.x,Y,61,'#ff3359',6);arc(b.x,Y,48,'white',2)}
}
function paintDarts(){
 for(let q of darts){
 g.save();g.translate(q.x,q.y+q.depth-floor);g.rotate(Math.atan2(q.vy+(q.vz||0),q.vx))
 let R=q.kind==='large'?74:q.kind==='five'?31:72
 glow(0,0,R*1.35,'#ff163d')
 if(q.kind==='triple'){arc(-R,0,R,'#ff4c21',22,-1.4,1.4);arc(-R,0,R,'#fff6b9',7,-1.4,1.4)}
 else{g.rotate(frame*.48);for(let j=0;j<3;j++){g.rotate(2.094);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(R*.45,-R*.85,R,0);g.quadraticCurveTo(R*.59,-R*.28,0,R*.34);g.fillStyle='#ff2141';g.fill();g.lineWidth=3;g.strokeStyle='#fff5c3';g.stroke()}disc(0,0,R*.23,'#36051f','#ffcd81')}
 g.restore()}
}

names.push('Rider Kabuto')
skills.push(['Liên kích','Lướt chém','Ném phi tiêu','Bay lên','Tung kiếm toàn màn'])
pairs.unshift([4,2],[4,3],[4,0],[4,1],[2,4],[3,4],[0,4],[1,4])
const riderRows={
 idle:[148,201,49,[39,71,110,150,187,225]],
 walk:[150,201,48,[255,289,323,355,384,415,451]],
 run:[151,201,45,[466,509,548,581,613,647,683]],
 jump:[234,281,41,[42,77,111,144,185]],
 air:[232,266,31,[204,244,280,328,367]],
 land:[243,282,34,[379,417,453,486,525]],
 hit:[311,354,38,[44,78,126,183]],
 down:[324,351,21,[437,484,528,569,606,648]],
 light:[379,424,42,[469,520,572,620,659]],
 heavy:[449,491,38,[65,127,199,271,323,365,440]],
 rush:[514,546,31,[218,279,400,510,604]],
 cast:[568,603,35,[51,104,171,245,320,397,465]],
 up:[616,670,48,[78,125,205,271,342,427,515]],
 ult:[692,741,46,[46,113,163,213,272,350,455,550,645,715]],
 win:[771,836,54,[42,78,112,150,189,230]]
}
const KATK=160
function kAct(a,n){
 if(n===1&&a.recast){
  liftBerry(a);a.n=3;a.t=0;a.len=14;a.queue=-1;return
 }
 if(a.n>=0){if(n===0&&a.n===0&&a.t>=a.len-9)a.queue=0;return}
 if(n===7||n===8)return berryAction(a,n)
 if(a.cd[n]||n===4&&a.r<100)return
 if(n===3){
 if(!a.stock||a.flight||a.down)return
 if(a.stock===2)a.reload=720
 a.stock--;liftBerry(a)}
 a.boost=!!a.flight
 if(n===4){a.r=0;a.startH=height(a);a.flight=a.down=a.recast=0}
 a.n=n;a.t=0;a.hit=false;a.queue=-1
 a.cd[n]=[0,360,480,0,0][n]
 if(n===0){a.chain=frame-a.last<43?a.chain%3+1:1;a.last=frame}
 else a.chain=0
 a.len=[a.chain===3?29:18,26,42,14,76][n]
}
function kStep(a){
 const b=other(a),t=a.t,n=a.n,m=a.boost?1.2:1
 if(n===0&&t===(a.chain===3?14:7)&&same(a,b)&&front(a,b)&&dist(a)<235&&Math.abs(height(a)-height(b))<165){
 qiDamage(a,a.chain===3?135:79,7,15)
 }
 if(n===1){
 if(t===5)a.recast=180
 if(t>=4&&t<=16&&!a.hit){
 advance(a,42,151)
 if(same(a,b)&&front(a,b)&&dist(a)<230&&height(b)<180&&qiDamage(a,Math.round(1.2*KATK*m),12,20)){a.hit=true;b.x+=a.f*58}
 }}
 if(n===2&&[6,12,18,24,30].includes(t)){throwStar(a,'five');darts.at(-1).rider=Math.round(.4*KATK*m)}
 if(n===4&&t===48){
 freeze=2
 a.slow=a.stun=a.fly=a.bind=a.bounce=a.fall=0;a.haste=300
 b.seal=b.orbUntil=b.stormUntil=0;b.cuts=b.tag=b.marks=b.expiry=0
 if(same(a,b)&&front(a,b)&&qiDamage(a,Math.round(4.5*KATK*m),90,0)){b.flight=b.down=b.jump=b.bounce=b.bind=0;b.fly=48}
 }}
function kabuto(a){
 let r='idle',u=frame/60,t=a.t
 if(!a.hp){r='down';u=.99}
 else if(mode==='end'&&!other(a).hp)r='win'
 else if(a.stun){r='hit';u=frame/16}
 else if(a.jump){r=a.jump>32?'jump':a.jump<9?'land':'air';u=(46-a.jump)/14}
 else if(a.n>=0){r=a.n===0&&a.chain===3?'heavy':['light','rush','cast','up','ult','','','','run'][a.n];u=pose(a)}
 else if(a.flight||a.down){r='air';u=frame/25}
 else if(a.walk){r=Math.abs(a.walk)<.65?'walk':'run';u=frame/24}
 let [yt,yb,h,xs]=riderRows[r],j=Math.floor(u%1*(xs.length-1)),l=xs[j],w=xs[j+1]-l
 const y=floor-height(a)
 g.save();g.translate(a.x,y);g.scale(a.f,1)
 if(a.flight||a.haste){glow(0,-85,104,'#289cef');for(let i=0;i<6;i++){let z=frame*6%110;line(-z,-30-i*21,-z-62,-25-i*21,'#62e5ff99',3)}}
 if(a.n===1||a.n===8)for(let i=0;i<9;i++)line(-165-i*8,-30-i*12,-35,-40-i*12,'#ff473d99',4)
 if(a.n===4&&t<48)glow(0,-110,40+t*2,'#ff3920')
 let size=190/h
 if(r==='down')size=4.4
 if(r==='ult'&&t>=43&&t<=58)size=5
 g.imageSmoothingEnabled=false
 g.drawImage(imgs[15],l,yt,w,yb-yt,-w*size/2,-(yb-yt)*size,w*size,(yb-yt)*size)
 g.imageSmoothingEnabled=true
 if((a.n===1&&t>4&&t<19)||(a.n===0&&a.chain===3&&t>=10&&t<=22)){
 arc(20,-91,134,'#ff2633',15,-1.14,1.15);arc(20,-91,138,'#fff6e9',4,-1.14,1.15)}
 if(a.n===4&&t>=48){
 let p=(t-48)/28;g.globalAlpha=1-p
 for(let d of [1]){
 line(0,-35,3200*d,-76,'#ef112577',114);line(0,-40,d*3200,-73,'#ff4621',36);line(0,-40,d*3200,-73,'#fffddd',10)
 for(let i=0;i<14;i++){let x=d*(i*100+p*90);line(x,0,x+d*74,-(i%3+1)*40,'#ffbe73',5)}}
 glow(0,-40,194,'#ff3422')}
 g.restore()
}

names.push('Đế Hoàng Hiệp')
skills.push(['Liên kích','Kiếm Kích Xung Phong','Liên Trảm Phản Kích','Chuyển kiếm','Thiên Quang Hoàng Kim'])
pairs.unshift([5,4],[5,2],[5,3],[5,0],[5,1],[4,5],[2,5],[3,5],[0,5],[1,5])
function goldLabel(a){
 return a.n===3?(a.link?(a.light?'Hoàng Kim Trọng Kích':'Quang Giải Trảm'):'Chuyển kiếm'):
 a.light&&a.n===1?'Quang Nhận Tụ Lực':a.light&&a.n===2?'Quang Kiếm Truy Hồn':skills[5][a.n]
}
function goldWindow(a){return a.n>=0&&a.n<3&&a.hit&&a.len-a.t<=11&&!(a.n===0&&a.light&&a.chain===6)}
function goldAct(a,n){
 let b=other(a),L=a.light,link=goldWindow(a),old=a.n
 if(a.bind||a.fly||a.bounce||a.fall||a.cd[n]||n===4&&a.r<100)return
 if(old>=0){
 if(n===0&&a.len-a.t<=9&&old!==8){a.queue=0;return}
 if(!link||n>4||n===0)return
 }
 if(n===7){a.jump=46;return}
 let d=(a.i&&!online)?0:joy||+keys.has('ArrowRight')-keys.has('ArrowLeft')
 a.vert=(a.i&&!online)?0:jy||+keys.has('ArrowDown')-keys.has('ArrowUp')
 a.drive=a.i&&!online||Math.abs(d)>.19
 a.crossed=false;a.link=link;a.n=n;a.t=0;a.hit=false;a.queue=-1;a.seek=0;a.charge=0;a.parry=false
 if(n===0){
 a.chain=frame-a.last<52?a.chain%(L?6:5)+1:1
 if(frame<a.branchEnd){a.chain=a.branch;a.branchEnd=0}
 a.last=frame
 }else{a.last=-100;a.branchEnd=0}
 if(n===1)a.cd[1]=480
 if(n===2)a.cd[2]=600
 if(n===4)a.r=0
 a.len=[(L?[0,16,21,19,21,24,30]:[0,18,20,25,24,29])[a.chain],L?32:36,L?52:38,link?22:17,80,0,0,0,13][n]
}
function goldStep(a){
 let {n,t,f,light:L,chain:k}=a,b=other(a),gap=dist(a),dx=(b.x-a.x)*f
 const near=(r,h=133)=>same(a,b)&&dx>=-30&&gap<=r&&height(b)<=h
 function cut(d,c,p=0,up=0){
 if(!same(a,b))return false
 let air=height(b)>45
 b.juggle=air?(b.juggle||0)+1:0
 if(!qiDamage(a,d,Math.max(5,c-b.juggle*4),[3,8,5,8,0][n]))return false
 a.hit=true;b.x+=p*f
 if(up&&b.juggle<3){b.fly=up;b.jump=b.bounce=0}
 if(p>=100&&!b.prone&&!b.swept){b.fly=b.bounce=0;b.fall=8;}
 return true
 }
 if(n===0){
 if(L&&k===4&&a.drive&&t<=8){if(dx>=0&&dx<220&&same(a,b))a.crossed=true;a.x+=f*34}
 if(L&&k===2&&t===6&&near(218))cut(43,16)
 if(t===Math.floor(a.len*.48)){
 if(L&&k===4&&a.crossed&&gap<220&&same(a,b)){cut(95,21)}
 else if(near(L?285:234,k>=4?260:145)){
 let lift=k===(L?5:4),end=k===(L?6:5)
 cut((L?[0,68,52,86,95,112,168]:[0,80,89,117,103,142])[k],lift?34:end?23:20,end?(L?140:35):k===3?45:10,lift?46:0)
 }
 }
 }
 if(n===1&&!L){
 if(t<=15&&!a.hit){a.x+=f*39;if(same(a,b)&&f*(b.x-a.x)>=0&&dist(a)<196&&height(b)<(a.vert<-.4?260:130))cut(185,30,21,32)}
 if(t===17&&!a.hit){a.cd[1]+=60;a.len+=10}
 }
 if(n===1&&L){
 if(t===10&&a.charge<72&&((a.i&&!online)?a.charge<37:keys.has('Digit1')||heldButton(1))){
 a.t--;a.charge++;if((!a.i||online))a.x+=joy*1.6
 }
 if(!b.prone&&!defense(b)&&t>=7&&t<19&&near(325+5*a.charge,180)&&!b.inv)b.x-=f*Math.min(13,Math.max(0,gap-165))
 if(t===19&&near(300+3*a.charge,185))cut(154+a.charge*2,32,16)
 }
 if(n===2&&!L){
 
 if(t===12&&near(247,170))cut(90,20,-20)
 if(t===25&&near(267,a.vert>.4&&!b.swept?80:210)&&cut(146,32,a.vert>.4?130:18,a.vert>.4?0:45)){
 a.branch=a.parry?3:4;a.branchEnd=frame+34}
 }
 if(n===2&&L){
 if(!a.hit&&!a.seek&&t>=7&&t<=29&&Math.abs(dx-(t-6)*30)<65&&near(730,178)&&cut(84,31)){a.seek=t;a.len=t+24}
 if(a.seek&&t-a.seek<11)a.x+=f*Math.min(61,Math.max(0,dx-161))
 if(a.seek&&t===a.seek+11&&near(242,200)&&cut(145,29)){a.branch=4;a.branchEnd=frame+35}
 }
 if(n===3){
 if(a.link&&t===10&&near(292,245)&&cut(L?142:96,26,L?50:5)&&L){a.branch=3;a.branchEnd=frame+31}
 if(t===a.len){
 a.light=!L
 for(const i of [1,2]){
 const previous=a.cd[i]
 a.cd[i]=a.reserveCD[i]
 a.reserveCD[i]=previous
 }
}
 }
 if(n===4){
 if(t===18){a.stride=35;if(near(565,225)&&cut(135,45))a.stride=(gap+110)/14}
 if(t>18&&t<=32)a.x+=f*a.stride
 if(t===33&&gap<258&&(dx>=0||a.hit))cut(165,33)
 if(t===57&&gap<315&&(dx>=0||a.hit)&&cut(510,38,165)){freeze=2}
 }
}
function goldHeight(a){
 let t=a.t
 if(a.n===4&&t>=33&&t<57)return 202*Math.sin((t-33)*Math.PI/24)
 if(a.n===1&&!a.light&&a.vert<-.4)return 146*Math.sin(t*Math.PI/a.len)
 if(a.n===0&&!a.light&&a.chain===5)return 151*Math.sin(t*Math.PI/a.len)
 return 0
}
function goldDraw(a){
 let {n,t,light:L,chain:k,f}=a,u=pose(a),y=floor-height(a),im=16,xs,top,h,z,j,cx
 if(n===0){
 im=18;top=(L?580:42)+(k-1)*(L?95:100);h=L?86:92;z=2.63
 xs=[112,239,359,487,613,707,828];j=Math.min(5,Math.floor(u*6));cx=[183,290,409,532,664,780][j]
 }else if(n>0&&n<=4){
 im=17;let r=n===4?5:n===3?2:n-1+(L?3:0)
 top=[6,129,257,384,510,631][r];h=[113,118,118,112,114,124][r];z=2.03
 xs=[199,379,579,760,956,1138,1314]
 if(!r)xs[1]=350
 if(r===5)xs[2]=583
 j=Math.floor(u*6)
 if(r===4)j=a.seek?Math.min(5,3+Math.floor((t-a.seek)/7)):t<7?0:t<30?2:5
 if(r===5)j=t<13?0:t<19?1:t<33?2:t<57?3:t<66?4:5
 cx=[282,459,658,852,1030,1234][j]
 }else{
 let r=a.stun||!a.hp?4:a.jump?2:n===8?3:a.walk?1:0
 top=[11,171,320,474,612][r];h=[153,145,152,134,140][r];z=1.51
 xs=r===3?[152,349,589,833,1064,1232]:[151,327,511,710,898,1089,1255]
 j=Math.floor((r===3?u:r===2?1-a.jump/46:r===4?Math.min(.99,(12-a.flash)/13):frame%(r?30:66)/(r?30:66))*(xs.length-1))
 cx=r===3?[251,486,712,960,1156][j]:[240,430,617,802,990,1180][j]
 }
 g.save();g.translate(a.x,y);g.scale(f,1)
 if(L){g.save();g.globalAlpha*=.32;glow(0,-93,122,'#ffa91e');g.restore()}
 if(a.flash>6)g.filter='brightness(1.6)'
 g.drawImage(imgs[im],xs[j],top,xs[j+1]-xs[j],h,(xs[j]-cx)*z,-h*z,(xs[j+1]-xs[j])*z,h*z)
 g.filter='none'
 if(n===2&&L&&!a.seek&&t>=7&&t<=29){let x=(t-6)*30;glow(x,-105,51,'#ff9e00');line(x-85,-105,x+44,-105,'#fff4ab',10)}
 if(n===1&&L&&t<=18)arc(138,-111,52+a.charge,'#ffdf68',5,frame*.2,frame*.2+5)
 if(n===4&&t<14)glow(0,-120,40,'#ff3112')
 if(n===4&&t>=13&&t<21)line(65,-100,565,-100,'#ffdc68',14)
 g.restore()
}
function goldIcon(i,x,y,r){
 let [im,l,t,w]=[[16,209,24,69],[18,395,239,85],[17,838,32,83],[17,456,144,87],[17,251,268,95],[17,988,637,110],[17,457,392,100],[17,660,524,87]][i]
 disc(x,y,r,'#391b0b','#ffd67a');g.drawImage(imgs[im],l,t,w,w,x-r,y-r,r*2,r*2)
}
function goldParry(b,a){
 if(b.m===5&&!b.light&&b.n===2&&b.t<9&&a.n!==4&&!b.parry){b.parry=true;b.t=9;b.inv=3;return true}
 return false
}

names.push('Chuối Pháp Sư')
pairs.unshift(...[5,2,3,4,1,0].flatMap(i=>[[6,i],[i,6]]))
const spells=['Thái Cực Kiếm','Khí Ngự Phi Kiếm','Phi Kiếm Truy Ảnh','Thái Cực Du Thân','Hồi Phong Kiếm','Không Trung Liên Trảm','Bát Quái Hộ Thể','Tụ Khí Xung Kích','Liệt Vân Phân Tiêu','Vạn Kiếm Quy Tông']
skills.push(spells)
// Dừa Song Kiếm
sources.push('assets/54.png','assets/55.png')
atlasIds.push([54,55])
names.push('Dừa Song Kiếm')
skills.push(['Song Kiếm Liên Hoàn','Yến Phản Kiếm','Bạt Kiếm Thuật','Bát Quái Kiếm Trận','Độc Cô Cửu Kiếm'])
pairs.push(...[2,0,1,3,4,5,6].flatMap(i=>[[7,i],[i,7]]))
const duHits=[[],[6],[7],[9],[6,10,14,18],[12]]
function duAct(a,n){
 if(n===7){if(a.n<0)a.jump=46;return}
 if(n<0||n>4||a.cd[n]||n===4&&a.r<100)return
 const prev=a.n,link=(prev===1||prev===2)&&a.t>=13&&a.t<30&&(n===0||n===3-prev)
 if(prev>=0&&!link)return
 a.duMarks={};a.duBack=false;a.comboDu=link;a.counterDu=false;a.hit=a.confirm=false;a.t=0;a.queue=-1;a.n=n
 if(n===0){
  a.chain=link?3:frame-a.last<44?a.chain%5+1:1;a.last=frame
  a.pre=duHits[a.chain][0];a.len=[0,20,21,24,32,31][a.chain]
  if(link&&(!a.i||online))a.depth=Math.max(643,Math.min(831,a.depth+85*(+keys.has('ArrowDown')-keys.has('ArrowUp')||jy)))
 }else{
  a.last=-100;a.pre=[0,10,9,24,15][n];a.len=[0,39,36,45,100][n];a.cd[n]=[0,540,600,900,0][n]
  if(n===4)a.r=0
 }
}
function duStep(a){
 const b=other(a),t=a.t,n=a.n,c=a.chain,dx=(b.x-a.x)*a.f
 const near=(range,z=55)=>Math.abs(a.depth-b.depth)<=z&&dx>=-12&&dx<range&&height(b)<335
 function cut(d,lift=0){
  const px=b.x,py=ground(b)-height(b)-(b.m>=2?112:167)
  if(!resolve(a,d,23,n===4?0:7))return false
  a.duMarks[t]={x:px,y:py}
  a.hit=true
  if(lift&&!b.prone){b.bounce=b.bind=0;b.fly=b.stun=lift}
  return true
 }
 if(!n){
  if(t<=a.pre)advance(a,c===3?(a.comboDu?31:15):5,157)
  if(duHits[c].includes(t)&&near(c===3?304:251))cut([0,68,74,91,29,108][c],c===5?39:0)
 }else if(n===1){
  if(t===8)playSFX(a,'cast')
  if(t===10&&near(389,70))cut(125,34)
  if(t===23&&near(a.comboDu?730:548,85))cut(a.comboDu?222:159,33)
 }else if(n===2){
  if(t===4)playSFX(a,'dash')
  if(t>=5&&t<=15)a.x+=a.f*38
  if(t>=5&&t<=16&&!a.hit&&near(226,69))cut(128)
  if(t===21){a.duBack=a.hit&&dx<0;if((a.duBack&&same(a,b)&&dx>=-460)||near(285))cut(a.comboDu?239:169,32)}
 }else if(n===3){
  if(t===24&&dist(a)<374&&Math.abs(a.depth-b.depth)<90)cut(a.counterDu?398:205,45)
 }else if(n===4){
  if(t<=15&&t>7)advance(a,48,180)
  if(t===15){
   if(!near(353,82)||!cut(75)){a.len=33;return}
   a.duTarget=b.x;a.duFloor=ground(b);a.duChest=(b.m>=2?112:167)+156;b.fly=b.bounce=b.fall=0;b.stun=b.bind=85;a.inv=85
  }
  if(!a.hit)return
  if(t>=22&&t<=64&&(t-22)%7===0)cut(63)
  if(t===77){cut(524);hitShake(4,a.f)}
 }
}
// Source rectangles aligned to the soles, with the blade tips preserved.
const duRects=[[0,0,313,297],[320,0,310,295],[637,0,305,292],[949,0,305,292],[0,350,307,219],[307,320,319,263],[626,320,332,263],[960,320,294,263],[0,652,312,261],[315,607,300,315],[637,612,300,270],[960,608,294,282],[0,952,310,270],[313,950,312,276],[635,968,300,251],[939,935,315,286]]
function duTile(j,x,y,w=272){
 const [sx,sy,sw,sh]=duRects[j]
 g.drawImage(imgs[54],sx,sy,sw,sh,x-w/2,y-sh*w/sw,w,sh*w/sw)
}
function duLight(j,x,y,w,h=w,angle=0,alpha=1){
 const col=j%3,row=Math.floor(j/3),xs=[0,407,840,1254],ys=[0,398,793,1202]
 g.save();g.translate(x,y);g.rotate(angle);g.globalCompositeOperation='lighter';g.globalAlpha*=Math.min(1,Math.max(0,alpha))
 g.drawImage(imgs[55],xs[col],ys[row],xs[col+1]-xs[col],ys[row+1]-ys[row],-w/2,-h/2,w,h);g.restore()
}
function duDraw(a){
 const {n,t,chain:c}=a
 let j=a.prone? (a.prone<9?14:13):a.stun||a.fly||a.bounce?12:a.jump?10:n===8?4:a.walk?2+Math.floor(frame/5)%2:Math.floor(frame/36)%2
 if(n===0)j=t<a.pre-3?8:t>a.len-5?1:c===4?[10,5,6,7][Math.floor(t/4)%4]:[0,5,6,4,10,9][c]
 if(n===1)j=t<8?8:t<17?9:t<22?11:t<31?7:1
 if(n===2)j=t<5?8:t<16?4:t<21?1:t<29?10:7
 if(n===3)j=t<22?7:t<34?15:1
 if(n===4)j=t<8?8:t<15?4:!a.hit?6:t<62?[5,10,6,9][Math.floor(t/4)%4]:t<76?11:t<88?7:14
 g.save();g.translate(a.x,floor-height(a));g.scale(a.f,1)
 if(n===2&&a.duBack&&t>=21&&t<30)g.scale(-1,1)
 if(!lite&&(j===4||n===4&&a.hit&&t<62)){
  g.save();g.globalAlpha=.18;duTile(j,-170,0);g.globalAlpha=.36;duTile(j,-88,0);g.restore()
 }
 duTile(j,0,0);g.restore()
}
// Store confirmed hits in world coordinates. Misses keep the directional animation.
function duPoint(a,at,x,y){
 const p=a.duMarks?.[at]
 return p?[(p.x-a.x)*a.f,p.y-ground(a)]:[x,y]
}
function duEffects(a){
 const {n,t,chain:c}=a
 if(n<0||n>4)return
 g.save();g.translate(a.x,ground(a));g.scale(a.f,1)
 function flare(at,id,x,y,w,h,rot=0,dur=14,lead=2){
  const u=(t-at+lead)/dur
  if(u>=0&&u<1)duLight(id,x,y,w*(.68+.39*phase(u,0,.34)),h,rot,Math.min(1,(1-u)*1.65))
 }
 // Rotate the texture inside the projection, keeping the ellipse parallel to the floor.
 function ring(id,x,y,w,h,angle,opacity){
  g.save();g.translate(x,y);g.scale(1,h/w)
  duLight(id,0,0,w,w,angle,opacity);g.restore()
 }
 if(!n){
  if(c===4)ring(4,97,-122,385,236,t*.36,Math.min(.82,t/6,(a.len-t)/9))
  else flare(a.pre,c===5?6:1,154,-120,c===5?430:273,297,c===5?0:Math.PI+(c%2?-.13:.13),10)
 }
 if(n===1){
  const h=height(a)
  flare(10,1,153,-119-h,464,409,Math.PI-.35)
  const [x,y]=duPoint(a,23,a.comboDu?365:277,-154)
  // Travel from the raised swords into the cross. No aiming before contact.
  const u=phase(t,22,23)
  flare(23,6,112+(x-112)*u,-157+(y+157)*u,a.comboDu?776:604,458,0,14,1)
  flare(29,2,x+57,y,550,288,Math.PI,10)
 }
 if(n===2){
  if(t>=4&&t<=18)duLight(2,-150,-92,526,179,Math.PI,.85)
  if(t>=21){
   const [x,y]=duPoint(a,21,a.duBack?-175:152,-118)
   g.save();if(a.duBack)g.scale(-1,1)
   flare(21,6,a.duBack?-x:x,y,535,400,0,14,0)
   g.restore()
  }
 }
 if(n===3){
  ring(t<8?3:t<27?4:5,0,-82,500+Math.min(280,t*12),294,t*.077,Math.min(.74,t/5,(45-t)/15))
  flare(24,8,0,-239,a.counterDu?820:604,505)
 }
 if(n===4){
  flare(15,1,139,-129,421,346,Math.PI)
  if(a.hit){
   const y=a.duFloor-ground(a),[x,chest]=duPoint(a,77,(a.duTarget-a.x)*a.f,y-a.duChest)
   for(let i=0;i<7;i++){
    const angle=[-.45,.45,-.76,.76,-.25,.25,0][i]
    flare(22+i*7,1,x+74*Math.cos(angle),chest+74*Math.sin(angle),530+i*26,208,angle,9)
   }
   flare(68,6,x,chest,734,531,0,13)
   flare(77,7,x,chest,954,635,0,13)
   flare(87,8,x,y-291,755,614,0,15)
  }
 }
 g.restore()
}
// Táo Thiện Xạ — projectiles retain the direction at the muzzle.
sources.push('assets/56.png','assets/57.png')
atlasIds.push([56,57])
names.push('Táo Thiện Xạ')
skills.push(['Song Pháo Liên Hoàn','Ái Quả Đạo Đạn','Thiên Không Oanh Tạc','Phản Lực Thiết Giáp','Siêu Cấp Ái Quả Đại Pháo'])
pairs.push(...[7,2,0,1,3,4,5,6].flatMap(i=>[[8,i],[i,8]]))
sources.push('assets/58.png')
atlasIds.push([58])
names.push('Thơm Giác Đấu')
skills.push(['Song Đao Liên Hoàn','Thiểm Quang Song Trảm','Hồi Phong Phản Kích','Song Kiếm Luân Vũ','Bồ La Mật Đa Trảm'])
pairs.push(...[8,7,6,5,4,3,2,1,0].flatMap(i=>[[9,i],[i,9]]))
function ripe(a){return a.t>=16&&a.t<=24}
function thornAct(a,n){
 if(a.n>=0){
  if(n===a.n&&(n===1||n===2)&&!a.second&&a.t>=10&&a.t<=35){
   if(ripe(a)){a.intent=Math.min(3,a.intent+1);a.powered=true}
   a.second=true;a.t=36;a.len=62;playSFX(a,'dash')
  }
  return
 }
 if(n===7){a.jump=46;return}
 if(n<0||n>4||a.cd[n]||n===4&&a.r<100)return
 a.n=n;a.t=0;a.hit=a.confirm=a.second=a.powered=false;a.queue=-1
 if(!n){
  a.chain=frame-a.last<42?a.chain%6+1:1;a.last=frame
  a.len=[0,18,19,22,32,24,27][a.chain];a.pre=[0,6,7,8,6,9,8][a.chain]
 }else{
  a.last=-100;a.len=[0,36,36,54,36][n]
  a.powered=n<3&&a.intent===3
  if(a.powered)a.intent=0
  a.cd[n]=Math.round([0,540,720,840,0][n]*(a.powered?.7:1))
  if(n===4)a.r=0
  playSFX(a,'cast')
 }
}
function thornStep(a){
 const b=other(a),{t,n,f,chain:c}=a,d=dist(a),dy=Math.abs(a.depth-b.depth)
 function cut(dmg,range,angle,up=0,both=false){
  const ok=d<=range&&dy<=(n===3?89:58)&&(both||front(a,b))
  const x=ok?b.x:a.x+f*Math.min(176,range*.56)
  a.fx.push({x,y:a.depth-119-(ok?height(b)*.43:0),f,angle,time:frame,w:n===4?t===78?830:499:n?416:295,cross:n===4&&t===78||!n&&c===5})
  if(!ok||!resolve(a,dmg,n===4?35:22,n===4?0:4))return false
  if(up){b.fly=b.stun=up;b.bounce=0;b.rebound=false}
  return true
 }
 if(!n){
  if(t<=a.pre)advance(a,c===3?21:8,145)
  if(c===6&&t>=9&&t<=14)a.x+=f*52
  if(c===4){if(t>=6&&t<=21&&t%3===0)cut(32,286,t%2?.12:-.12)}
  else if(t===a.pre)cut([0,79,89,98,0,128,165][c],289,[0,.28,-.44,0,0,-.8,.08][c],c===5?39:0)
 }else if(n===1||n===2){
  if(t<10){if(n===1)advance(a,44,134);else a.x-=f*18}
  if(t===9){cut(168,n===1?314:615,-.5);if(n===2)a.fx.push({...a.fx.at(-1),angle:.5})}
  if(t>=37&&t<=45)advance(a,n===2?66:47,120)
  if(t===45||a.powered&&(t===48||t===51))cut(a.powered?144:252,318,t===48?.65:-.69,t===(a.powered?51:45)?39:0,n===1)
  if(n===1&&t>=46&&t<=51)a.x+=f*40
 }else if(n===3){
  if(t>5&&t<=44){
   a.x+=((a.i&&!online)?Math.sign(b.x-a.x):axisX())*9
   a.depth=Math.max(643,Math.min(831,a.depth+5*((a.i&&!online)?Math.sign(b.depth-a.depth):jy||+keys.has('ArrowDown')-keys.has('ArrowUp'))))
   if(t%5===0&&cut(44,282,t%10?.22:-.22,0,true))b.x+=(a.x-b.x)*.23
  }
  if(t===45||t===48)cut(105,310,t===45?.74:-.74,t===48?45:0,true)
 }else if(n===4){
  if(t>=6&&t<=14)advance(a,48,145)
  if(t===14&&cut(58,280,.52)){a.hit=true;a.len=96;a.inv=82}
  if(a.hit&&t>14&&t<=78){
   if(b.inv||!b.hp){a.hit=false;a.inv=0;a.len=t+10;return}
   if(t<=74&&(t-14)%4===0){
    a.f=b.x>1900?1:b.x< -350?-1:-f;a.x=b.x-a.f*168
    cut(45,350,Math.sin(t)*1.14,0,true)
   }
   if(t===78){cut(443,380,.75,54,true);hitShake(4,f)}
  }
 }
}
function thornArc(w){
 for(const [s,col] of [[1,'#ff650034'],[.73,'#ff8000aa'],[.47,'#ffdd22'],[.23,'#fffde7']]){
  g.fillStyle=col;g.beginPath();g.moveTo(-w*.55,w*.1)
  g.quadraticCurveTo(w*.03,-w*(.27+s*.19),w*.55,w*.04)
  g.quadraticCurveTo(w*.03,-w*.26,-w*.55,w*.1);g.fill()
 }
}
function thornFX(a){
 for(const e of a.fx){
  let u=(frame-e.time)/(e.w>600?21:10)
  if(u>=1)continue
  g.save();g.translate(e.x,e.y);g.scale(e.f,1);g.globalAlpha=1-u;g.globalCompositeOperation='lighter'
  glow(0,0,e.w*.32,'#ff8a00')
  for(let i=0;i<14;i++){
   g.rotate(2.4);let x=e.w*(u+.1)*(.22+i%4*.09)
   g.fillStyle=i%2?'#ffab12':'#fffda9';g.beginPath();g.moveTo(x,0);g.lineTo(x*.65,4);g.lineTo(x*.32,0);g.fill()
  }
  g.rotate(-14*2.4)
  for(let angle of e.cross?[.78,-.78]:[e.angle]){
   g.save();g.rotate(angle);g.translate(0,e.w*.12);thornArc(e.w*(.93+u*.39));g.translate(-23,17);g.globalAlpha*=.56;thornArc(e.w*.93);g.restore()
  }
  g.restore()
 }
}
function thornDraw(a){
 let {n,t,chain:c}=a,j=a.stun||a.fly||a.prone?3:a.jump?2:n===8?9:a.walk?1:0
 if(!n)j=t<a.pre-2?10:t>a.len-6?15:[0,4,5,6,t%6<3?7:4,8,9][c]
 if(n===1||n===2)j=t<8?n===1?9:11:t<14?4:t<37?10:t<45?9:t<53?t%6<3?5:8:15
 if(n===3)j=t<6?10:t<45?12:t<50?8:15
 if(n===4)j=t<6?10:t<14?9:!a.hit?15:t<73?4+Math.floor(t/4)%2:t<78?13:t<86?14:15
 g.save();g.translate(a.x,floor-height(a));g.scale(a.f,1)
 let im=imgs[58],w=im.width/4,h=im.height/4
 const tile=x=>g.drawImage(im,j%4*w,Math.floor(j/4)*h,w,h,x-148,-268,296,296)
 if(j===9||n===4&&a.hit&&t<74){
  g.save();g.globalAlpha=.22;tile(-149);g.globalAlpha=.43;tile(-78);g.restore()
 }
 if(n===3&&t<45){g.save();g.translate(0,-105);g.scale(1,.46);g.rotate(t*.41);thornArc(555);g.rotate(Math.PI);thornArc(555);g.restore()}
 tile(0)
 if((n===1||n===2)&&ripe(a)){glow(96,-122,92,'#ffb300');}
 g.restore()
}
// Dưa Hấu Chùy Vương (FR-M02 Melon Guardian / 西瓜尊) — Akebino Jinin + Thiết Đầu Công
sources.push('assets/59.png','assets/60.png')
atlasIds.push([59,60])
names.push('Dưa Hấu Chùy Vương')
skills.push(['Lang Nha Liên Kích','Lang Nha Toàn Kích','Thiên Băng Áp Đỉnh','Thiết Đầu Xung Kích','Kinh Thiên Thiết Đầu Chùy'])
pairs.push(...[9,8,7,6,5,4,3,2,1,0].flatMap(i=>[[10,i],[i,10]]))
function melonHeight(a){
 const {n,t}=a
 if(n===2){
  if(t>=6&&t<=14)return 320*Math.sin(Math.PI*(t-6)/16)
  if(t>14&&t<24)return 340
  if(t>=24&&t<=31)return 340*(1-(t-24)/7)
 }
 if(n===4){
  if(t>=22&&t<=36)return 240*Math.sin(Math.PI*(t-22)/28)
  if(t>36&&t<54)return 240
  if(t>=54&&t<=62)return 240*(1-(t-54)/8)
 }
 return 0
}
function melonAct(a,n){
 if(a.n>=0)return
 if(n===7){a.jump=46;return}
 if(n<0||n>4||a.cd[n]||n===4&&a.r<100)return
 a.n=n;a.t=0;a.hit=a.confirm=false;a.queue=-1
 if(!n){
  a.chain=frame-a.last<46?a.chain%5+1:1;a.last=frame
  a.len=[0,16,17,19,20,27][a.chain];a.pre=[0,5,6,6,7,9][a.chain]
 }else{
  a.last=-100;a.len=[0,38,40,30,74][n]
  a.cd[n]=[0,420,540,480,0][n]
  if(n===2)a.targetX=other(a).x
  if(n===4){a.r=0;a.inv=72;a.targetX=other(a).x}
  playSFX(a,'cast')
 }
}
function melonStep(a){
 const b=other(a),{t,n,f,chain:c}=a,d=dist(a),dy=Math.abs(a.depth-b.depth)
 function launchUp(ticks,peak=185,push=0){
  b.jump=b.bounce=b.rebound=b.fall=b.prone=b.bind=0
  b.launchY=height(b);b.fly=b.flightSpan=b.stun=ticks;b.flightPeak=peak
  if(push){b.throwTicks=push;b.throwDir=f}
 }
 function slam(dmg,range,ySpan,up=0,both=false,col='#ff4d2e',peak=185,push=0){
  const ok=dist(a)<=range&&Math.abs(a.depth-b.depth)<=ySpan&&(both||front(a,b))
  const x=ok?b.x:a.x+f*Math.min(185,range*.52)
  a.fx.push({x,y:a.depth,type:n===2||(!n&&c===5)?'crater':n===4?(t===62?'mega':t===14?'crater':'hit'):'hit',time:frame,w:n===4?460:n===2?340:210,col,f})
  if(!ok||!resolve(a,dmg,n===4?42:n===3?34:n===2?36:20,n===4?0:n===2?28:n===3?26:6))return false
  if(up&&!b.prone&&!b.inv)launchUp(up,peak,push)
  return true
 }
 if(!n){
  if(t<=a.pre)advance(a,c===5?18:10,152)
  if(t===a.pre)slam([0,88,102,115,126,188][c],c===5?310:280,68,c===5?38:0,false,'#ff4d2e',165,c===5?10:0)
 }else if(n===1){
  // Đâu Cát · Toàn Kích: quay chùy gai liên hoàn + kéo nhẹ vào giữa + hất tung đòn cuối
  if(t>=5&&t<=35){
   advance(a,5,130)
   if(t%5===0){
    const last=t===35
    if(slam(last?122:54,310,96,last?42:0,true,'#3be875',190,last?11:0)){
     if(!last&&!b.prone&&!b.inv){b.x+=(a.x-b.x)*.24;b.depth+=(a.depth-b.depth)*.22;b.stun=Math.max(b.stun,20)}
    }
    playSFX(a,'swing',1)
   }
  }
 }else if(n===2){
  // Đâu Cát · Áp Thiết: nhảy vút, vòng cảnh báo, giáng chùy nứt đất hất tung + làm chậm + phá giáp
  if(t===6){a.targetX=Math.max(120,Math.min(1480,b.x))}
  if(t>=6&&t<=24)a.targetX=Math.max(-500,Math.min(2060,b.x))
  if(t>=14&&t<=24){a.x+=(a.targetX-a.x)*.28;a.depth+=(b.depth-a.depth)*.22}
  if(t===31){
   const hitOk=slam(275,340,115,48,true,'#ff3e24',220,9)
   hitShake(5,f);playSFX(a,'ult')
   if(hitOk){b.slow=150;b.land=16}
  }
 }else if(n===3){
  // Thiết Đầu Xung Kích: lao húc đầu siêu giáp cấp 2, phá giáp địch + húc bay ngang
  if(t>=4&&t<=24){
   advance(a,34,118)
   if(!a.hit&&dist(a)<=255&&Math.abs(a.depth-b.depth)<=84&&front(a,b)){
    a.hit=true
    if(slam(225,275,92,40,false,'#ff9a24',150,18)){hitShake(4,f);playSFX(a,'heavy')}
   }
  }
 }else if(n===4){
  // Kinh Thiên Thiết Đầu Chùy (Tiên Phủ Tất Thắng + Thiết Đầu Công)
  if(t===14){
   if(slam(195,380,130,44,true,'#ff5222',225,0)){a.hit=true;b.bind=48;b.stun=Math.max(b.stun,52);hitShake(4,f)}
  }
  if(a.hit&&t>=24&&t<=38){a.x+=(b.x-a.x)*.22;a.depth+=(b.depth-a.depth)*.22}
  if((t===42||t===49)&&a.hit){
   b.airHits=0
   if(slam(125,360,130,28,true,'#42ff8a',200,0)){b.bind=18}
  }
  if(t===62){
   if(a.hit&&slam(415,450,150,0,true,'#ff2f18',220,0)){
    b.bind=0;floorHit(b);b.x+=f*125;hitShake(7,f)
   }
  }
 }
}
function melonLight(id,x,y,w,h,rot=0,alpha=1){
 const im=imgs[60];if(!im||!im.naturalWidth)return
 const cw=im.width/2,ch=im.height/2,sx=(id%2)*cw,sy=Math.floor(id/2)*ch
 g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha=Math.max(0,Math.min(1,alpha))
 g.globalCompositeOperation='lighter'
 g.drawImage(im,sx,sy,cw,ch,-w/2,-h/2,w,h)
 g.restore()
}
function melonFX(a){
 const {n,t,f}=a
 // Dramatic Naruto Mobile Ult background dimmer + radial speed lines
 if(n===4&&t>=4&&t<=74){
  const fade=t<14?(t-4)/10:t>62?Math.max(0,(74-t)/12):1
  g.save();g.setTransform(1,0,0,1,0,0)
  g.fillStyle='rgba(10,3,8,'+(0.52*fade)+')';g.fillRect(0,0,c.width,c.height)
  if(t===62||t===63){g.fillStyle='rgba(255,245,210,'+(t===62?.55:.28)+')';g.fillRect(0,0,c.width,c.height)}
  g.restore()
 }
 // S2 ground target warning ring
 if(n===2&&t>=6&&t<31){
  const tx=a.targetX??a.x,u=(t-6)/25
  g.save();g.translate(tx,a.depth-8);g.scale(1,.35)
  g.strokeStyle=t>21?'#ffef45':'#ff3218';g.lineWidth=14;g.beginPath();g.arc(0,0,220*(.62+.38*u),0,7);g.stroke()
  g.strokeStyle='#ffffffbb';g.lineWidth=4;g.beginPath();g.arc(0,0,220*(1-u*.55),0,7);g.stroke()
  g.fillStyle='rgba(255,55,18,'+(0.16+0.28*u)+')';g.beginPath();g.arc(0,0,210,0,7);g.fill()
  g.restore()
 }
 // S1 giant emerald-and-fire whirlwind vortex
 if(n===1&&t>=4&&t<38){
  const u=Math.min(1,(t-4)/6,(38-t)/6)
  g.save();g.translate(a.x,a.depth-102);g.scale(1,.58)
  melonLight(1,0,0,660+Math.sin(t*.7)*45,560+Math.cos(t*.6)*35,t*.28,u*.95)
  g.restore()
  melonLight(1,a.x,a.depth-110,520,240,0,u*.7)
 }
 // S3 blazing headbutt shock cone
 if(n===3&&t>=4&&t<25){
  melonLight(0,a.x+f*110,a.depth-125,460*f,390,.2*f,.92)
 }
 // Hit / slam / ult burst layers
 for(const e of a.fx){
  let u=(frame-e.time)/28
  if(u>=1)continue
  const fade=Math.max(0,1-u*u)
  const dir=e.f||1
  if(e.type==='hit'){
   // Basic attacks & S1 ticks: big anime crescent slash
   const sz=(e.w||260)*(1.7+u*.55)
   melonLight(0,e.x,e.y-125,sz*dir,sz*.82,(dir>0?.15:-.15)+(e.time%3-1)*.35,fade*.96)
   glow(e.x,e.y-115,sz*.28,e.col)
  }else if(e.type==='crater'){
   // S2 / basic finisher: huge magma crater shockwave + flying rock chunks
   const sz=780*(.72+u*.42)
   melonLight(2,e.x,e.y-35,sz,sz*.62,0,fade)
   melonLight(0,e.x,e.y-140,sz*.72*dir,sz*.56,-0.35*dir,fade*.85)
   g.save();g.translate(e.x,e.y-20);g.globalAlpha=fade
   for(let i=0;i<12;i++){
    const ang=-Math.PI*(.08+.84*(i/11)),r=sz*(.22+u*.62)
    g.fillStyle=i%3===0?'#ff9632':i%2?'#4f2b1e':'#2c1914'
    g.beginPath();g.arc(Math.cos(ang)*r,Math.sin(ang)*r*.52-u*40,14*(1-u)+4,0,7);g.fill()
   }
   g.restore()
  }else if(e.type==='mega'){
   // Ult massive impact dome + magma crater + electric shockwave
   const sz=1060*(.68+u*.45)
   melonLight(2,e.x,e.y-25,sz*.92,sz*.58,0,fade)
   melonLight(3,e.x,e.y-155,sz,sz*.78,0,Math.min(1,fade*1.25))
   g.save();g.translate(e.x,e.y-20);g.globalAlpha=fade
   for(let i=0;i<16;i++){
    const ang=-Math.PI*(.06+.88*(i/15)),r=sz*(.25+u*.65)
    g.fillStyle=i%3===0?'#ffe866':i%2?'#ff5222':'#3be875'
    g.beginPath();g.arc(Math.cos(ang)*r,Math.sin(ang)*r*.56-u*55,16*(1-u)+4,0,7);g.fill()
   }
   g.restore()
  }
 }
}
function melonDraw(a){
 let {n,t,chain:c}=a,j=a.prone?14:a.stun||a.fly||a.bounce?3:a.jump?2:n===8?9:a.walk?1:0
 if(!n)j=t<a.pre-2?10:t>a.len-5?15:[0,4,5,6,7,12][c]
 if(n===1)j=t<5?10:t<36?8:15
 if(n===2)j=t<6?10:t<24?11:t<34?12:15
 if(n===3)j=t<4?10:t<25?9:15
 if(n===4)j=t<10?10:t<19?12:t<54?13:t<68?12:15
 if(n===2&&t>=14&&t<24)return
 g.save();g.translate(a.x,floor-height(a));g.scale(a.f,1)
 let im=imgs[59],w=im.width/4,h=im.height/4
 const tile=x=>g.drawImage(im,j%4*w,Math.floor(j/4)*h,w,h,x-156,-276,312,312)
 if(n===3&&t>=4&&t<25||n===4&&t>=24&&t<54){
  g.save();g.globalAlpha=.24;tile(-135);g.globalAlpha=.46;tile(-68);g.restore()
 }
 tile(0)
 if(n===3&&t>=3&&t<26)glow(55,-135,98,'#ff7a18')
 g.restore()
}
// Mận Ninja (Thanh Mai Tôn / 青梅尊) — Minato Namikaze Flying Raijin kit
sources.push('assets/61.png','assets/62.png')
atlasIds.push([61,62])
names.push('Mận Ninja')
skills.push(['Phi Tiêu Liên Trảm','Phi Lôi Thần','Rasengan','Phản Đòn Phi Lôi','Loạn Vũ Toàn Không Thiểm'])
pairs.push(...[10,9,8,7,6,5,4,3,2,1,0].flatMap(i=>[[11,i],[i,11]]))
function plumAct(a,n){
 if(a.n>=0){
  // S1 + A: hủy thành ném 3 kunai hất tung
  if(a.m===11&&a.n===1&&!a.plumS1Alt&&!a.plumSweep&&n===0&&a.t<=14){
   a.plumS1Alt=true;a.t=1;a.len=24;a.hit=false
   a.plumS1Kunai=180;a.cd[1]=Math.min(a.cd[1]||0,120)
   playSFX(a,'cast');return
  }
  // Đang Phản Đòn thành công + bấm S2: hủy sang Rasengan khổng lồ
  if(a.m===11&&a.n===3&&a.plumCounter&&n===2){
   a.plumCounter=false;a.n=2;a.t=0;a.len=46;a.hit=false;a.plumTP=true;a.plumBigR=true;a.plumAir=210;a.cd[2]=480
   a.fx.push({x:a.x,y:a.depth-180,type:'flash',time:frame,w:460,f:a.f})
   playSFX(a,'dash');return
  }
  // S1 recast: dịch chuyển quét qua kunai đã cắm
  if(n===1&&a.n!==4&&a.plumS1Kunai>0){
   a.plumS1Kunai=0;a.plumS1Alt=false;a.plumSweep=true
   a.n=1;a.t=0;a.len=30;a.hit=false;a.cd[1]=420;a.inv=18
   playSFX(a,'dash');return
  }
  return
 }
 if(n===7){a.jump=46;return}
 if(n<0||n>4)return
 // S1 recast khi đang rảnh tay
 if(n===1&&a.plumS1Kunai>0){
  a.plumS1Kunai=0;a.plumS1Alt=false;a.plumSweep=true
  a.n=1;a.t=0;a.len=30;a.hit=false;a.cd[1]=420;a.inv=18
  playSFX(a,'dash');return
 }
 if(n!==4&&a.cd[n]||n===4&&a.r<100)return
 const b=other(a),dir=(a.i&&!online)?0:axisX()
 a.n=n;a.t=0;a.hit=a.confirm=false;a.queue=-1
 a.plumS1Alt=false;a.plumSweep=false;a.plumCounter=false;a.plumTP=false;a.plumBack=false;a.plumBigR=false;a.plumAir=0;a.plumGrab=false
 if(!n){
  a.chain=frame-a.last<46?a.chain%5+1:1;a.last=frame
  a.len=[0,14,15,20,18,24][a.chain];a.pre=[0,5,5,7,6,8][a.chain]
 }else{
  a.last=-100;a.len=[0,36,34,38,76][n]
  a.cd[n]=[0,420,480,420,0][n]
  if(n===1&&dir&&Math.sign(dir)===-a.f){
   // Biến thể ngược hướng: bật lùi + ném 3 kunai
   a.plumBack=true;a.plumS1Alt=true;a.len=24;a.plumS1Kunai=180;a.cd[1]=150
  }
  if(n===2&&(a.plumMark>0&&(dist(a)>290||!a.i&&heldButton(2)))){
   a.plumTP=true
  }
  if(n===4){a.r=0;a.inv=72}
  playSFX(a,'cast')
 }
}
function plumStep(a){
 const b=other(a),{t,n,f,chain:c}=a,d=dist(a),dy=Math.abs(a.depth-b.depth)
 function hit(dmg,range,ySpan,up=0,both=false,type='flash',w=320,mark=false){
  const ok=dist(a)<=range&&Math.abs(a.depth-b.depth)<=ySpan&&(both||front(a,b))
  const x=ok?b.x:a.x+f*Math.min(180,range*.55)
  a.fx.push({x,y:a.depth,type,time:frame,w,f})
  if(!ok||!resolve(a,dmg,n===4?40:22,n===4?0:16))return false
  if(mark){a.plumMark=240;a.kunaiX=b.x;a.kunaiY=b.depth;a.kunaiTimer=240}
  if(up&&!b.prone&&!b.inv){
   b.jump=b.bounce=b.rebound=b.fall=b.prone=0
   b.launchY=height(b);b.fly=b.flightSpan=b.stun=up;b.flightPeak=175
  }
  return true
 }
 if(!n){
  // 5A Minato: 1A chém kunai, 2A đá xoay, 3A lộn ngược ném 2 kunai gắn ấn, 4A biến tới quét đất, 5A trảm hoàng kim
  if(c===1||c===2){
   if(t<=a.pre)advance(a,12,135)
   if(t===a.pre)hit(c===1?68:78,265,68,0,false,'flash',260)
  }else if(c===3){
   if(t<=10)a.x-=f*10
   if(t===a.pre){
    a.kunaiX=Math.max(-500,Math.min(2060,a.x+f*300));a.kunaiY=a.depth;a.kunaiTimer=240
    a.fx.push({x:a.kunaiX,y:a.kunaiY,type:'ring',time:frame,w:230,f})
    hit(88,480,78,26,false,'ring',280,true)
   }
  }else if(c===4){
   if(t===2){
    const tx=a.plumMark>0?b.x-f*125:a.kunaiTimer>0?a.kunaiX:a.x+f*210
    a.x=Math.max(-500,Math.min(2060,tx));if(a.plumMark>0)a.depth=b.depth;a.f=Math.sign(b.x-a.x)||f
    a.fx.push({x:a.x,y:a.depth,type:'flash',time:frame,w:340,f:a.f})
    playSFX(a,'dash')
   }
   if(t===a.pre)hit(98,300,88,30,true,'flash',340)
  }else if(c===5){
   if(t<=a.pre)advance(a,24,132)
   if(t===a.pre)hit(145,320,96,38,true,'flash',420,true)
  }
 }else if(n===1){
  if(a.plumSweep){
   // S1 lần 2: dịch chuyển quét qua tất cả kunai (có quét đất)
   if(t===4||t===12||t===20){
    const tx=t===20?b.x-f*110:b.x+(t===4?155:-155)
    a.x=Math.max(-500,Math.min(2060,tx));a.depth=b.depth;a.f=Math.sign(b.x-a.x)||f
    hit(88,310,110,t===20?38:20,true,'flash',420,t===20)
    playSFX(a,'dash')
   }
  }else if(a.plumS1Alt){
   // S1+A hoặc ngược hướng: bật lùi + ném 3 kunai vàng hất tung
   if(a.plumBack&&t<=10)a.x-=f*22
   if(t===8){
    a.kunaiX=Math.max(-500,Math.min(2060,a.x+f*330));a.kunaiY=a.depth;a.kunaiTimer=180
    a.fx.push({x:a.kunaiX,y:a.kunaiY,type:'ring',time:frame,w:290,f})
    hit(115,520,96,36,false,'ring',330,true)
   }
  }else{
   // S1 thường: Phi Lôi Thần lướt chớp vô địch qua nhiều kunai
   if(t>=6&&t<=30&&(t-6)%8===0){
    if(d<820){a.x=Math.max(-500,Math.min(2060,b.x+(t%16===0?145:-145)));a.f=Math.sign(b.x-a.x)||f;a.depth=b.depth}
    hit(72,285,95,t===30?34:0,true,'flash',400,t===30)
    playSFX(a,'dash')
   }
  }
 }else if(n===2){
  // S2 Rasengan — 2 dạng va chạm kinh điển của Minato:
  // (A) Biến ấn / từ S3 Counter (plumTP): Phi Lôi Thần Nhị Đoạn — biến LÊN ĐỈNH đầu địch rồi ĐẬP THẲNG từ trên xuống lưng!
  // (B) Lướt thường: Đâm thẳng Rasengan vào ngực địch, ghìm cà người trượt dài & nổ xoáy.
  const steer=(a.i&&!online)?Math.sign(b.depth-a.depth):jy||+keys.has('ArrowDown')-keys.has('ArrowUp')
  if(a.plumTP){
   if(t===3){
    a.x=Math.max(-500,Math.min(2060,b.x-f*42));a.depth=b.depth;a.f=Math.sign(b.x-a.x)||f
    a.plumAir=a.plumBigR?215:180
    a.fx.push({x:b.x,y:b.depth-a.plumAir,type:'flash',time:frame,w:420,f:a.f})
    a.fx.push({x:b.x,y:b.depth-a.plumAir+10,type:'ring',time:frame,w:300,f:a.f})
    playSFX(a,'dash')
   }
   // Lơ lửng tích lực 1 nhịp để thấy rõ dáng Minato trên cao (t=4..10)
   if(t>=4&&t<=10){a.x=Math.max(-500,Math.min(2060,b.x-f*36));a.depth=b.depth}
   // Lao thẳng từ trên xuống đập vào lưng địch (t=11..18)
   if(t>=11&&t<=18){
    const u=(t-10)/8
    a.plumAir=Math.round((a.plumBigR?215:180)*(1-u*u))
    a.x=Math.max(-500,Math.min(2060,b.x-f*28))
   }
   if(t===18){
    a.plumAir=0
    const slamW=a.plumBigR?820:700
    a.fx.push({x:b.x,y:b.depth,type:'crater',time:frame,w:slamW,f})
    a.fx.push({x:b.x,y:b.depth,type:'mega',time:frame,w:slamW,f})
    if(hit(a.plumBigR?240:200,340,125,0,true,'slam',slamW)){
     b.bind=0;floorHit(b);b.prone=Math.max(b.prone||0,46);b.stun=Math.max(b.stun||0,46)
     b.x=Math.max(-500,Math.min(2060,b.x+f*35))
     plumSlow=a.plumBigR?38:32
     hitShake(5,f)
     playSFX(a,'ult')
    }
   }
   if(t===28)a.plumAir=0
  }else{
   if(t>=3&&t<=16){
    a.x+=f*32
    a.depth=Math.max(643,Math.min(831,a.depth+steer*6))
   }
   if(t>=4&&t<=16&&!a.plumGrab){
    if(dist(a)<=295&&Math.abs(a.depth-b.depth)<=105&&front(a,b)&&hit(90,295,105,0,false,'orb',460)){
     a.plumGrab=true
     b.bind=Math.max(b.bind||0,20)
     plumSlow=Math.max(plumSlow,10)
     hitShake(4,f)
    }
   }
   if(t>=13&&t<=21&&a.plumGrab&&b.bind){
    // Ghìm cầu Rasengan cà thẳng ngực địch trượt lùi ra sau!
    b.x=Math.max(-500,Math.min(2060,b.x+f*13))
    a.x=Math.max(-500,Math.min(2060,a.x+f*10))
   }
   if(t===22){
    a.fx.push({x:b.x,y:b.depth,type:'crater',time:frame,w:620,f})
    if(a.plumGrab&&b.bind&&hit(185,360,125,40,true,'slam',680)){
     b.bind=0
     b.x=Math.max(-500,Math.min(2060,b.x+f*65))
     plumSlow=28
     hitShake(5,f)
     playSFX(a,'ult')
    }
   }
  }
 }else if(n===3){
  // S3 Phản Đòn Phi Lôi: t=0..34 thủ phản đòn; nếu trúng đòn -> resolve() kích hoạt plumCounter!
  if(a.plumCounter&&t===40){
   if(hit(165,310,120,36,true,'orb',540,true)){
    b.bind=36
    plumSlow=Math.max(plumSlow,18)
    hitShake(5,f)
   }
  }
 }else if(n===4){
  // Ult: Loạn Vũ Toàn Không Thiểm
  if(t===12||t===22||t===32){
   if(t===12&&(dist(a)>520||Math.abs(a.depth-b.depth)>130)||t!==12&&!a.hit)return
   a.x=Math.max(-500,Math.min(2060,b.x+(t===22?-150:150)));a.f=Math.sign(b.x-a.x)||f;a.depth=b.depth
   if(hit(95,310,110,38,true,'flash',460,true)){a.hit=true;b.bind=40}
  }
  if(t===46&&a.hit){a.x=Math.max(-500,Math.min(2060,b.x-f*125));a.depth=b.depth;hit(185,350,120,42,true,'orb',540)}
  if(t===62){
   if(a.hit&&hit(400,470,150,0,true,'mega',980)){b.bind=0;floorHit(b);b.x+=f*110;hitShake(6,f)}
  }
 }
}
function plumLight(id,x,y,w,h,rot=0,alpha=1){
 const im=imgs[62];if(!im||!im.naturalWidth)return
 const cw=im.width/2,ch=im.height/2,sx=(id%2)*cw,sy=Math.floor(id/2)*ch
 g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha=Math.max(0,Math.min(1,alpha))
 g.globalCompositeOperation='lighter'
 g.drawImage(im,sx,sy,cw,ch,-w/2,-h/2,w,h)
 g.restore()
}
function plumFX(a){
 const {n,t}=a,b=other(a)
 if(n===4&&t>=4&&t<=76){
  const fade=t<12?(t-4)/8:t>62?Math.max(0,(76-t)/14):1
  g.save();g.setTransform(1,0,0,1,0,0)
  g.fillStyle='rgba(4,16,22,'+(0.5*fade)+')';g.fillRect(0,0,c.width,c.height)
  if(t===62||t===63){g.fillStyle='rgba(220,255,245,'+(t===62?.52:.25)+')';g.fillRect(0,0,c.width,c.height)}
  g.restore()
 }
 // Dấu ấn Phi Lôi trên địch
 if(a.plumMark>0&&b.hp){
  plumLight(1,b.x,b.depth-195,95,48,frame*.14,.75)
 }
 // Kunai cắm chờ S1 dịch chuyển
 if(a.kunaiTimer>0||a.plumS1Kunai>0){
  const alpha=a.plumS1Kunai>0?1:.72
  plumLight(1,a.kunaiX,a.kunaiY-40,155,72,frame*.2,alpha)
  g.save();g.translate(a.kunaiX,a.kunaiY-60);g.fillStyle='#ffe84a';g.beginPath();g.moveTo(0,-18);g.lineTo(10,8);g.lineTo(0,2);g.lineTo(-10,8);g.closePath();g.fill();g.restore()
 }
 if(plumSlow>0&&(n===2||n===3&&a.plumCounter)){
  const pulse=Math.min(1,plumSlow/16)
  g.save();g.setTransform(1,0,0,1,0,0)
  g.fillStyle='rgba(0,45,75,'+(0.28*pulse)+')';g.fillRect(0,0,c.width,c.height)
  g.restore()
 }
 for(const e of a.fx){
  const life=(e.type==='orb'||e.type==='mega'||e.type==='slam'||e.type==='crater')?42:24
  let u=(frame-e.time)/life
  if(u>=1)continue
  const fade=Math.max(0,1-u*u),sz=(e.w||320)*(.92+u*.38)
  if(e.type==='flash')plumLight(0,e.x,e.y-120,sz,sz*.82,(e.time%5-2)*.25,fade)
  else if(e.type==='ring')plumLight(1,e.x,e.y-110,sz,sz*.6,u*2.4,fade)
  else if(e.type==='crater'){
   // Vòng sóng xung kích ép nát mặt đất khi đập Rasengan từ trên xuống
   g.save();g.translate(e.x,e.y);g.scale(1,.24);g.globalCompositeOperation='lighter'
   g.globalAlpha=Math.min(1,fade*1.15)
   arc(0,0,sz*.35,'#e8fbff',18*(1-u)+4);arc(0,0,sz*.52,'#38c9ff',10*(1-u)+2);arc(0,0,sz*.66,'#ffffff',4*(1-u)+1)
   g.restore()
  }
  else if(e.type==='slam'){
   // Khung va chạm Rasengan kinh điển (chớp trắng xanh + cầu xoáy kép ép sát người/đất)
   if(u<.12){g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='rgba(225,248,255,'+((.12-u)*3.6)+')';g.fillRect(0,0,c.width,c.height);g.restore()}
   plumLight(3,e.x,e.y-95,sz,sz*.85,0,Math.min(1,fade*1.3))
   plumLight(2,e.x,e.y-90,sz*.66,sz*.66,u*5.2,Math.min(1,fade*1.35))
   plumLight(2,e.x,e.y-90,sz*.42,sz*.42,-u*7.0,Math.min(1,fade*1.4))
  }
  else if(e.type==='orb'){
   plumLight(2,e.x,e.y-125,sz,sz,u*4.2,Math.min(1,fade*1.25))
   plumLight(2,e.x,e.y-125,sz*.62,sz*.62,-u*5.5,Math.min(1,fade*1.35))
  }
  else if(e.type==='mega'){plumLight(3,e.x,e.y-145,sz,sz*.78,0,Math.min(1,fade*1.25));plumLight(2,e.x,e.y-120,sz*.72,sz*.72,u*4.5,fade*.92)}
 }
}
function plumDraw(a){
 let {n,t,chain:c}=a,j=a.prone?14:a.stun||a.fly||a.bounce?3:a.jump?2:n===8?1:a.walk?1:0
 if(!n)j=t<a.pre-1?10:t>a.len-4?15:[0,4,5,6,8,8][c]
 if(n===1)j=a.plumS1Alt?7:a.plumSweep?(t<4?10:8):(t<6?10:t<32?8:15)
 if(n===2)j=a.plumTP?(t<4?8:t<28?13:15):(t<6?10:t<20?12:t<30?13:15)
 if(n===3)j=a.plumCounter?(t<44?8:15):9
 if(n===4)j=t<10?10:t<38?8:t<52?12:t<68?13:15
 g.save();g.translate(a.x,floor-height(a));g.scale(a.f,1)
 let im=imgs[61],w=im.width/4,h=im.height/4
 const tile=x=>g.drawImage(im,j%4*w,Math.floor(j/4)*h,w,h,x-145,-260,290,290)
 if(n===1&&!a.plumS1Alt&&t>=5&&t<=31||n===2&&t>=3&&t<=20||n===3&&a.plumCounter&&t<=45||n===4&&t>=10&&t<=38){
  g.save();g.globalAlpha=.28;tile(-110);g.globalAlpha=.52;tile(-55);g.restore()
 }
 tile(0);g.restore()
}



const appleRounds=[[],[5],[5,9],[4,7,10,13,16,19],[8],[12]]
function appleAct(a,n){
 if(a.n===1&&n===0&&a.t<9){a.fan=true;return}
 if(a.n===3&&n===0&&a.hit&&a.t<30){a.volley=true;a.len=47;return}
 if(a.n>=0)return
 if(n===7){a.jump=46;return}
 if(n<0||n>4||a.cd[n]||n===4&&a.r<100)return
 a.n=n;a.hit=a.volley=a.fan=a.confirm=false;a.t=0;a.queue=-1;a.hot=false
 if(n===0){
  a.chain=frame-a.last<45?a.chain%5+1:1;a.last=frame
  a.pre=appleRounds[a.chain][0];a.len=[0,19,21,31,25,32][a.chain]
  a.quick=a.heat>=50
  if(a.quick)a.len=Math.ceil(a.len/1.2)
 }else{
  a.last=-100;a.len=[0,46,53,34,96][n];a.cd[n]=[0,540,720,840,0][n]
  if(n===4)a.r=0
  else if(a.heat>=100){a.heat=0;a.hot=true}
  if(n===2){a.aim=(a.i&&!online)?dist(a):540;a.row=(a.i&&!online)?other(a).depth:a.depth}
 }
}
function appleBlast(a,x,y,id,size){
 a.fx.push({x,y,id,size,at:frame})
 if(a.fx.length>18)a.fx.shift()
}
function appleDamage(a,d,n,up=0){
 const b=other(a),hp=b.hp
 const ok=resolve(a,d,18,n===4?0:4,n)
 if(b.hp<hp&&n!==4)a.heat=Math.min(100,a.heat+6)
 if(ok&&up&&!b.bind&&!b.prone){b.bounce=0;b.rebound=false;b.fly=b.stun=up}
 return ok
}
function appleStep(a){
 const {n,t,chain:c,f}=a,b=other(a),ahead=f*(b.x-a.x)
 function shoot(d,kind=0,row=a.depth,seek=false,up=0){
  a.ammo.push({x:a.x+f*114,row,f,d,kind,seek,up,n,age:0,z:n===3?220:126})
  a.fire=frame
  if(frame-a.soundAt>=5){playSFX(a,'cast');a.soundAt=frame}
 }
 if(n===0){
  const rounds=appleRounds[c]
  if(rounds.some(v=>t===(a.quick?Math.round(v/1.2):v)))shoot([0,68,39,17,86,128][c],c>3?2:0,a.depth,false,c===4?37:c===5?33:0)
  if(t===Math.round(rounds.at(-1)/(a.quick?1.2:1)))a.confirm=true
 }else if(n===1){
  const count=a.hot?12:6,dt=a.hot?2:4,k=(t-9)/dt
  if(Number.isInteger(k)&&k>=0&&k<count){
   const row=a.fan?tracks[[1,0,2][k%3]]:a.depth
   shoot(a.hot?41:55,1,row,!a.fan&&k>=count-2,k===count-1?30:0)
  }
 }else if(n===2){
  if(t<=20&&(!a.i||online)){
   a.aim=Math.max(150,Math.min(1050,a.aim+axisX()*f*22))
   a.row=Math.max(643,Math.min(831,a.row+(+keys.has('ArrowDown')-keys.has('ArrowUp')||jy)*8))
  }
  if(t===21){
   playSFX(a,'cast');a.fire=frame
   for(let i=0;i<(a.hot?18:12);i++){
    const x=a.x+f*(a.aim+([0,-1,1][i%3])*(a.hot?143:100))
    a.ammo.push({rain:true,x:Math.max(-565,Math.min(2130,x)),row:a.row+([0,-1,1,0,1,-1][i%6])*(a.hot?60:34),at:frame+20+i*3,hot:a.hot})
   }
  }
 }else if(n===3){
  if(t===4)playSFX(a,'dash')
  if(t>=5&&t<=19&&!a.hit){
   advance(a,34,154)
   if(ahead>=0&&ahead<231&&same(a,b)&&height(b)<204){
    a.hit=appleDamage(a,a.hot?359:203,3,41)
    if(a.hit){b.x+=f*96;appleBlast(a,b.x,ground(b)-103,a.hot?4:3,a.hot?452:260)}
   }
  }
  if(a.volley&&[30,34,38].includes(t))shoot(48)
 }else if(n===4){
  if(t===24)playSFX(a,'cast')
  if(t>=30&&t<=72&&(t-30)%3===0&&ahead>=0&&ahead<=1540&&Math.abs(a.depth-b.depth)<88&&height(b)<304){
   if(appleDamage(a,t===72?354:46,4,t===72?43:0)){
    a.hit=true
    if(t===72){appleBlast(a,b.x,ground(b)-175,8,735);hitShake(4,f)}
   }
  }
  if(t===72&&!a.hit)appleBlast(a,a.x+f*970,ground(a)-142,8,530)
 }
}
function appleTick(a){
 const b=other(a)
 a.fx=a.fx.filter(q=>frame-q.at<17)
 a.ammo=a.ammo.filter(q=>{
  if(q.rain){
   if(frame<q.at)return true
   appleBlast(a,q.x,q.row-107,5,q.hot?335:252)
   if(Math.abs(b.x-q.x)<(q.hot?160:111)&&Math.abs(b.depth-q.row)<(q.hot?85:58)&&height(b)<265)appleDamage(a,32,2,23)
   return false
  }
  q.age++
  if(q.seek)q.row+=Math.max(-8,Math.min(8,b.depth-q.row))
  if(q.n===3)q.z=Math.max(115,q.z-11)
  const dx=(b.x-q.x)*q.f
  if(dx>=-77&&dx<=58&&Math.abs(b.depth-q.row)<=44&&height(b)<q.z+35){
   if(appleDamage(a,q.d,q.n,q.up))appleBlast(a,b.x,q.row-q.z,q.kind?3:0,q.kind?209:89)
   return false
  }
  q.x+=q.f*(q.kind===1?24:33)
  return dx>=-80&&q.age<48&&q.x>=-650&&q.x<=2220
 })
}
function appleLight(i,x,y,w,h,angle=0,alpha=1){
 const col=i%3,r=Math.floor(i/3),ys=[0,389,799,1225]
 g.save();g.translate(x,y);g.rotate(angle);g.globalAlpha*=Math.max(0,Math.min(1,alpha));g.globalCompositeOperation='lighter'
 g.drawImage(imgs[57],col*418+1,ys[r],416,ys[r+1]-ys[r],-w/2,-h/2,w,h);g.restore()
}
function appleLift(a){return a.n===3&&a.volley?110*Math.sin(Math.PI*Math.max(0,a.t-24)/23):0}
function appleDraw(a){
 const {n,t,chain:c}=a,k=frame-a.fire
 let j=a.prone? (a.prone<8?14:13):a.stun||a.fly||a.bounce?12:a.jump?11:n===8?10:a.walk?2+Math.floor(frame/5)%2:Math.floor(frame/36)%2
 if(n===0)j=t<a.pre-3?1:c===1?4:c===2?5:c===3?6:c===5?15:7
 if(n===1)j=t<6?1:6
 if(n===2)j=t<10?8:t<40?9:1
 if(n===3)j=t<5?8:t>=24&&a.volley?11:t<22?10:1
 if(n===4)j=t<11?8:t<81?15:7
 const y=[290,290,285,290,596,594,594,591,917,918,907,874,1224,1220,1223,1215][j]
 const top=[0,313,617,945][Math.floor(j/4)]
 g.save();g.translate(a.x,floor-height(a));g.scale(a.f,1)
 if(n===3&&j===10)appleLight(2,-166,-74,258,160,Math.PI)
 if(a.heat>=100||a.hot&&n>0)glow(0,-113,149,'#ff4a18')
 const recoil=n===4&&t>=30&&t<75?7+5*Math.sin(t*2):Math.max(0,1-k/6)*(c>=4?19:11)
 g.translate(-recoil,0)
 g.drawImage(imgs[56],Math.round(j%4*313.5),top,313,y-top,-132,-(y-top)*.84,263,(y-top)*.84)
 if(k<5&&[4,5,6,7,11,15].includes(j))appleLight(2,188,j===15?-110:-126,170,151,0,1-k/5)
 if(j===9&&k<7)for(let x of [-48,65])appleLight(2,x,-252,152,99,-Math.PI/2,1-k/7)
 if(n===4&&t>=11&&t<81){
  const u=phase(t,11,30),v=1-phase(t,72,81)
  appleLight(6,118,-110,239*u,239*u,t*.18,v)
  if(t>=30){
   const w=1570*phase(t,29,32)
   appleLight(7,112+w/2,-110,w,(349+31*Math.sin(t)+t*1.7)*v)
  }
 }
 g.restore()
}
function appleEffects(a){
 function mark(x,y,r){
  g.save();g.translate(x,y);g.scale(1,.29);disc(0,0,r,'#ff612422','#ffae31',4);arc(0,0,r*.69,'#ffd580',3);g.restore()
 }
 if(a.n===2&&a.t<21)mark(a.x+a.f*a.aim,a.row,a.hot?244:185)
 for(const q of a.ammo){
  if(q.rain){
   const left=q.at-frame
   if(left<=25)mark(q.x,q.row,64)
   if(left<16)appleLight(1,q.x,q.row-66-left*46,178,131,Math.PI/2)
  }else{
   const w=q.kind===1?157:q.kind?185:115
   appleLight(q.kind===1?1:0,q.x-q.f*w*.37,q.row-q.z,w,q.kind?126:76,q.f<0?Math.PI:0)
  }
 }
 for(const q of a.fx){
  const u=(frame-q.at)/17,w=q.size*(.6+.53*phase(u,0,.52))
  appleLight(q.id,q.x,q.y,w,w,0,(1-u)*(q.id===5?.73:1))
 }
}

function mageLanes(a,dy){
 const i=track(a), second=i===1?(dy<-.2?0:2):1
 return [tracks[i],tracks[second]]
}
function mageLock(){return P&&P.find(a=>a.m===6&&a.n===4&&a.captured)}
function castM(a,v){
 const b=other(a),d=(a.i&&!online)?0:axisX(),dy=(a.i&&!online)?0:jy||+keys.has('ArrowDown')-keys.has('ArrowUp')
 if(d)a.f=Math.sign(d)
 a.parryM=v===3||v===7?a.parryM:0;a.v=v;a.n=v===9?4:v>2?2:v?1:0;a.t=0;a.hit=false;a.queue=-1;a.pending=0
 a.len=[21,28,43,30,24,39,31,42,66,180][v]
 if([4,5,6,7,8].includes(v))a.regenAt=frame+90
 a.energy-=[0,0,0,0,50,25,0,30,100,0][v]
 if(v===1||v===2){a.lanesM=mageLanes(a,dy);a.refundM=false;if(!(frame<a.freeOne))a.cd[1]=480;a.freeOne=0}
 if(v===3)a.freeDash=0
 if(v>=4&&v<=8){a.windowM=0;a.cd[2]=600}
 if(v===9){a.captured=false;a.r=0;a.inv=181;a.scaleM=frame<a.after8?.7:1}
 if(v===3||v===4){
 a.dzM=Math.abs(dy)>.43?Math.sign(dy)*6.3:0;a.dxM=Math.abs(dy)>.43&&!d?0:a.f*(v===3?30:25)
 if(v===3){a.fromThird=a.chain===3&&a.n===2&&frame-a.last<44;a.trap={x:a.x,depth:a.depth,ttl:120};a.guard=15}
 }
 if(v===2||v===8)a.targetM=a.x+a.f*((front(a,b)||v===2&&dist(a)<365)&&same(a,b)&&dist(a)<=750?dist(a):490)
 if(!v){a.chain=frame<a.after5?3:frame-a.last<=44?a.chain%5+1:1;a.after5=0;a.last=frame}
 else a.last=-100
}
function counterM(a,cost){
 clearReaction(a);a.energy-=cost;a.parryM=a.guard=0;castM(a,6);a.shell=48
}
function mageAct(a,n){
 const dash=a.n===2&&(a.v===3||a.v===4),b=other(a)
 if(a.pending||n===3)return
 if(n===4&&a.r===100&&(a.n<0||a.n===2&&a.v===8&&a.t>=49)){castM(a,9);return}
 if(n===0&&(dash&&a.hit||a.windowM&&a.n<0&&a.energy>=25&&a.fromThird)&&a.energy>=25){castM(a,5);return}
 if(n===0&&a.n===0&&a.t>=14){a.queue=0;return}
 if(a.n>=0&&!dash&&!(a.n===0&&(a.chain<=3||a.chain===4&&a.hit)))return
 if(n===0&&a.n<0){a.fromThird=false;castM(a,0)}
 if(n===1&&(!a.cd[1]||frame<a.freeOne)){
 let follow=dash||a.windowM||b.fly||frame<a.after9||frame<a.after5||frame<a.freeOne
 if(a.windowM||dash&&!a.cd[2]){a.windowM=0;a.cd[2]=600}
 castM(a,follow?2:1)
 }
 if(n===2&&(!a.cd[2]||frame<a.freeDash)){
 if(frame<a.freeDash){castM(a,3);return}
 if(a.windowM){if(a.energy>=50)castM(a,4);return}
 if(dash)return
 a.parryM=13
 if((!a.i||online)&&a.energy===100&&(heldButton(2)||keys.has('Digit2'))){a.pending=1;return}
 castM(a,a.runM>=10&&a.energy>=30?7:3)
 }
}
function mageHit(a,v,d,c){
 let b=other(a),hp=b.hp
 a.strike=v
 let ok=resolve(a,d,c,0,v===9?4:v===0?0:2)
 a.strike=null
 if(b.hp<hp){
 if(v===0){a.energy=Math.min(100,a.energy+8);if(a.chain===4&&frame<a.firstRoute)a.freeOne=frame+36}
 if(v===9&&!a.captured){
 a.captured=true;queued=null
 clearReaction(b);b.pending=b.grace=b.inv=b.safe=b.walk=b.walkZ=0
 b.stun=1;a.bufferF=0
 }
 if((v===1||v===2)&&!a.refundM){
 a.refundM=true
 if(a.cd[2]>0)a.cd[2]=Math.ceil(a.cd[2]/2)
 }
 if(v===1)a.firstMark=frame+130
 if(v===3&&frame<a.firstMark){a.firstRoute=frame+180;a.firstMark=0}
 if(v===6)a.freeDash=frame+120
 if(v===0||v===1||v===4||v===7||v===2&&a.t===29||v===5&&a.t===30||v===8&&a.t===49||v===9&&a.t===121)
 freeze=Math.max(freeze,v===0&&a.chain<4||v===1||v===7?1:2)
 if(v===1||v===3||v===2&&!a.hit)a.r=Math.min(100,a.r+25)
 if(v===a.v)a.hit=true
 }
 return ok&&!b.prone
}
function mageTick(a){
 let b=other(a)
 for(let k of ['windowM','shell','guard','parryM'])if(a[k]&&!--a[k]&&k==='windowM')a.cd[2]=600
 if(a.n<0&&!a.stun&&!height(a)&&!a.prone){
 if(!(frame<a.regenAt)&&frame%6===0)a.energy=Math.min(100,a.energy+1)
 a.runM=a.walk?a.runM+1:0
 }else a.runM=0
 if(a.pending){
 if(a.stun||a.prone)a.pending=0
 else if(!keys.has('Digit2')&&!heldButton(2))castM(a,a.runM>=10?7:3)
 else if(++a.pending>=22)castM(a,8)
 }
 let p=a.trap
 if(p&&!--p.ttl)a.trap=null
 else if(p&&Math.abs(p.depth-b.depth)<=45&&Math.abs(p.x-b.x)<82&&height(b)<40){
 if(mageHit(a,10,0,21))b.stun=21
 a.trap=null
 }
 let q=a.sickle
 if(q){
 q.age++;q.x+=q.f*(q.age<=25?30:-5)
 if(q.lanes.some(z=>Math.abs(z-b.depth)<=47)&&Math.abs(b.x-q.x)<135&&height(b)<320&&!b.inv){
 if(mageHit(a,1,260,30))b.x+=q.f*85
 a.sickle=null
 }else if(q.age>=35)a.sickle=null
 }
 if(a.n!==2&&a.v===3&&!a.windowM&&!a.cd[2]){a.cd[2]=600;a.v=-1}
}
function mageStep(a){
 const {t,v,f,chain:k}=a,b=other(a),near=(r,h=185)=>same(a,b)&&dist(a)<=r&&height(b)<=h
 if(!v){
 if(k<=4&&t<=10)advance(a,[0,1,2,3,4,4,4,3,2,1,0][t],152)
 if(k===5&&t>=4&&t<=12){a.inv=1;a.x+=f*36}
 if(t===(k===5?8:9)&&near(k===4?330:245,260)&&(front(a,b)||k===3||k===5)&&mageHit(a,0,[0,80,90,110,120,150][k],15)){
 if(k===3)b.x+=f*54
 if(k===4)b.fly=b.stun=36
 }
 }
 if(v===1&&t===9)a.sickle={x:a.x,f,depth:a.depth,lanes:a.lanesM,age:0}
 if(v===2&&[9,15,21,29].includes(t)&&a.lanesM.some(z=>Math.abs(z-b.depth)<=47)&&Math.abs(b.x-a.targetM)<148){
 if(t===29){a.x=a.targetM-f*161;b.bounce=0}
 if(mageHit(a,2,85,24)&&t===9)b.bind=24
 }
 if(v===3||v===4){
 if(t<=15){
  a.depth=Math.max(643,Math.min(831,a.depth+a.dzM))
 if(v===4&&a.dxM&&same(a,b)&&front(a,b))advance(a,25,155)
 else a.x+=a.dxM
 }
 if(v===3&&!a.hit&&near(135)&&(a.dxM===0||front(a,b))){mageHit(a,3,120,20);if(a.hit)a.windowM=180}
 if(v===4&&t===10&&near(250,260)&&mageHit(a,4,220,42))b.fly=42
 if(v===3&&t===30&&!a.windowM)a.cd[2]=600
 }
 if(v===5&&[5,11,17,23,30].includes(t)&&near(322,300)&&mageHit(a,5,56,18)){
 b.fly=t===30?0:30;if(t===30){b.bounce=b.stun=48;a.after5=frame+42}
 }
 if(v===6&&t===8&&near(450,270)&&mageHit(a,6,240,27))b.x+=Math.sign(b.x-a.x)*210
 if(v===7&&t>15&&t<=35){
 a.x+=30*f
 if(!a.hit&&near(170)&&front(a,b))mageHit(a,7,300,32)
 if(a.hit&&same(a,b)&&!b.inv&&b.stun)b.x=a.x+f*(t===35?205:165)
 }
 if(v===8){
 if([10,18,26,49].includes(t)&&same(a,b)&&Math.abs(b.x-a.targetM)<=200&&mageHit(a,8,t===49?310:80,48))b.fly=48
 if(t===49)a.after8=frame+68
 }
 if(v===9){
 if((t>=60&&t<=88&&(t-60)%4===0||t===121)&&same(a,b)&&Math.abs(b.x-a.x)<1600)mageHit(a,9,Math.round((t===121?470:60)*a.scaleM),30)
 if(t===180){a.after9=frame+36;if(a.scaleM<1)a.freeDash=frame+115}
 }
}
function tileM(s,j,x,y,w){
 g.drawImage(imgs[19+s],j%4*210+2,Math.floor(j/4)*210+2,206,206,x-w/2,y-w/2,w,w)
}
function mageDraw(a){
 let {n,t,v}=a,s=0,j=Math.floor(frame/9)%4,u=pose(a),y=floor-height(a)
 if(a.prone||a.stun||a.fly){s=2;j=a.prone?a.prone<10?10:8:a.fly?5:1}
 else if(a.jump){s=1;j=Math.floor((46-a.jump)/4)}
 else if(n===8)j=8+Math.floor(u*4)
 else if(n>=0){
 s=[3,4,4,5,5,5,6,6,7,8][v]
 j=[2*a.chain-2,0,4,0,4,7,0,6,0,0][v]+Math.floor(u*[2,4,8,4,3,5,6,6,12,12][v])
 if(v!==9){
 const count=[10,18,22,12,18,24,18,20,24][v]
 const tick=Math.floor(u*count),phase=tick/(count-1)
 const poses=[2,4,8,4,3,5,6,6,12][v]
 j=[2*a.chain-2,0,4,0,4,7,0,6,0][v]+Math.round(phase*(poses-1))
 y-=Math.sin(phase*Math.PI)*[6,9,15,5,13,11,5,6,15][v]
 }
 if(v===9){let h=Math.min(47,Math.floor(t*48/180));s=[8,10,11,12][Math.floor(h/12)];j=h%12}
 }else if(a.walk)j+=4
 if(a.trap)tileM(9,1,a.trap.x,floor+a.trap.depth-ground(a),180)
 if(a.sickle){
 const q=a.sickle
 for(const z of q.lanes){
 g.save();g.translate(q.x,floor-128+z-ground(a));g.scale(q.f*3,3)
 g.globalAlpha=.85;glow(0,0,55,'#5cff96')
 arc(-42,0,87,'#ffe673',12,-1,1);arc(-42,0,72,'#72ffa8',6,-1,1)
 g.restore()
 }}
 if(n===1&&v===2)for(const z of a.lanesM)tileM(9,u<.5?2:9,a.targetM,floor-135+z-ground(a),375)
 if(n===2&&v===8)tileM(9,u<.5?2:9,a.targetM,floor-135,375)
 if(n===4){
 g.fillStyle='#070b19a6';g.fillRect(cam,ground(a)-floor-300,1600,1500)
 let h=Math.floor(t*48/180),b=other(a),Y=floor+ground(b)-ground(a)
 g.save();g.globalCompositeOperation='lighter'
 if(h>=3&&h<44)tileM(9,h<16?2:h<24?6:h<32?8:h<36?10:11,b.x,Y-147,388)
 if(h>=16&&h<24)for(let i=0;i<4;i++)tileM(9,5,cam+200+i*400,Y-530+(t*26+i*87)%340,421)
 if(h>=28&&h<36)tileM(9,h<32?9:10,b.x,Y-248,610)
 g.restore()
 if(h>=4&&h<9){
 g.save();g.beginPath();g.arc(cam+800,429,178,0,7);g.clip()
 tileM(8,h,cam+800,429,425);g.restore()
 arc(cam+800,429,178,'#ffe989',4)
 }
 }
 g.save();g.translate(a.x,y);g.scale(a.f,1)
 if(a.shell||a.pending)glow(0,-108,140,'#68ffae')
 let size=n===4?Math.min(370,260+Math.min(t,180-t)*6):260
 if(n===0&&v===0){
 const reach=Math.sin(Math.PI*Math.min(1,t/18))
 g.translate(6*reach,0);g.rotate(.045*reach)
 if(t>=8&&t<=10){g.save();g.globalAlpha=.21;tileM(s,2*a.chain-2,-12,-size*.43,size);g.restore()}
 j=2*a.chain-2+(t>=(a.chain===5?7:8)?1:0)
 }
 tileM(s,j,0,-size*.43,size)
 g.restore()
}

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
 let y=tracks[k],warn=P.find(a=>a.n===4&&track(a)===k&&a.t<=[46,36,53,48,48,57,121,77,72,78,62,62][a.m])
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
let teams=null,picks=[],slots=[0,0],bout=1,clock43=0,ko43='',draft=false,portrait,audioJobs=[]
function ribbon(s,x,y,h,w){
 g.save();g.translate(x,y);g.transform(1,-.025,-.13,h>=100?1.19:1,0,0)
 g.font='italic bold '+h+'px Arial,DejaVu Sans,sans-serif';g.textAlign='center';g.textBaseline='middle'
 let f=g.createLinearGradient(0,-h*.45,0,h*.42)
 f.addColorStop(0,'#ad1206');f.addColorStop(.53,'#ff5106');f.addColorStop(.82,'#ffba22');f.addColorStop(1,'#fff3b3')
 g.lineJoin='miter';g.miterLimit=2.7
 for(let [col,b,dy] of [['#180a11',.155,.048],['#fff6dd',.105,0],['#77200b',.037,0]]){
 g.lineWidth=h*b;g.strokeStyle=col;g.strokeText(s,0,h*dy,w)}
 g.fillStyle=f;g.fillText(s,0,0,w);g.restore()
}
function card43(m,x,y,w,h,j,side=0){
 g.save();g.translate(x,y)
 let grad=g.createLinearGradient(0,0,0,h)
 grad.addColorStop(0,side===1?'#236894':side===2?'#ab3528':'#e79328')
 grad.addColorStop(.6,side===1?'#122e52':side===2?'#611520':'#763322');grad.addColorStop(1,'#130f20')
 g.fillStyle=grad;g.fillRect(0,0,w,h);g.strokeStyle='#ffda86';g.lineWidth=3;g.strokeRect(0,0,w,h)
 g.beginPath();g.rect(0,0,w,h);g.clip()
 if(m!=null){
 let z=Math.min(w*1.23,(h-26)*.81),hh=z*500/360
 g.drawImage(portrait,m%6*360,Math.floor(m/6)*500,360,500,(w-z)/2,(h-hh)/2-12,z,hh)
 g.fillStyle='#100e1bec';g.fillRect(0,h-42,w,42)
 g.font='bold 24px Arial,DejaVu Sans,sans-serif';g.fillStyle='#fff6d2';g.textAlign='center';g.fillText(names[m],w/2,h-13,w-10)
 }else text('+',w/2,h/2,80,'#ffe7ad')
 if(j){disc(33,34,26,'#971c0e','#ffd267');brush40(String(j),32,34,31,false,true)}
 g.restore()
}
function page43(){
 let b=g.createLinearGradient(0,0,1600,900);b.addColorStop(0,'#381b29');b.addColorStop(.54,'#14182c');b.addColorStop(1,'#074051');g.fillStyle=b;g.fillRect(0,0,1600,900)
 for(let i=0;i<18;i++)for(let j=0;j<5;j++)arc(i*104,923,57+j*10,'#ebbd6428',3,Math.PI,Math.PI*2)
}
// Centre of the face, crop width and upper-body width in the portrait atlas.
const faces44=[[190,155,210,285],[188,165,215,285],[185,180,220,285],[180,175,215,285],[195,160,210,280],[182,165,215,285],[185,165,215,285],[185,165,215,285],[185,180,220,285],[185,185,220,285],[185,205,225,295],[185,175,215,275]]
function crop44(m,x,y,w,h,large){
 const [cx,cy,f,b]=faces44[m],sw=Math.min(360,large?b*1.23:f),sh=Math.min(500,sw*h/w)
 const sx=Math.max(0,Math.min(360-sw,cx-sw*.5)),sy=Math.max(0,Math.min(500-sh,cy-sh*(large?.32:.47)))
 g.drawImage(portrait,m%6*360+sx,Math.floor(m/6)*500+sy,sw,sh,x,y,w,h)
}
function rank44(j,x,y,size){
 g.save();g.translate(x,y);g.scale(size,size)
 blot40(0,0,49,49,12)
 let r=g.createLinearGradient(0,-69,0,35);r.addColorStop(0,'#ffaf10');r.addColorStop(.47,'#e13704');r.addColorStop(1,'#47090b')
 g.fillStyle=r;g.beginPath();g.moveTo(-32,19);g.bezierCurveTo(-56,-19,1,-25,-4,-81);g.bezierCurveTo(39,-45,11,-30,36,-10);g.bezierCurveTo(55,46,-11,55,-32,19);g.fill()
 g.font='italic bold 65px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round'
 for(let [color,n] of [['#461000',12],['#fff0a2',7],['#ffa415',3]]){g.lineWidth=n;g.strokeStyle=color;g.strokeText(j,0,0)}
 g.fillStyle='#ed4905';g.fillText(j,0,0);g.restore()
}
function drawDraft(){
 g.save();g.fillStyle='#171526';g.fillRect(0,0,1600,900)
 function wash(x,y,w,h,colors){
 let p=g.createLinearGradient(x,y,x,y+h);colors.forEach((c,i)=>p.addColorStop(i/(colors.length-1),c));g.fillStyle=p;g.fillRect(x,y,w,h)}
 wash(0,94,1600,710,['#ffd836','#f8980e','#a42e0a','#331626'])
 g.save();g.beginPath();g.rect(0,94,935,710);g.clip()
 for(let i=0;i<59;i++){g.fillStyle='#fff29d29';g.beginPath();g.moveTo(512,650);g.lineTo(i*36-550,82);g.lineTo(i*36-541+i%4*4,82);g.fill()}
 for(let i=2;i>=0;i--){
 let x=296*i,m=picks[i]
 if(m==null){disc(x+176,386,54,'#42201155','#ffef9888');text('+',x+176,386,68,'#ffedb3');continue}
 const layer=surface(475,696),old=g
 g=layer.getContext('2d')
 crop44(m,0,0,475,696,true)
 g.globalCompositeOperation='destination-in'
 let mask=g.createLinearGradient(0,0,475,0)
 for(let [pos,alpha] of [[0,0],[.14,1],[.68,1],[.91,i===2?1:0],[1,0]])mask.addColorStop(pos,'rgba(0,0,0,'+alpha+')')
 g.fillStyle=mask;g.fillRect(0,0,475,696);g=old
 g.drawImage(layer,x-52,103)
 }
 wash(0,632,940,180,['#13131a00','#161019ed'])
 for(let i=0;i<3;i++){
 let x=296*i+61,m=picks[i]
 g.save();g.translate(x,157);g.rotate(Math.PI/2)
 blot40(106,0,145,23,13+i);panel(-16,-23,236,46,'#0b0808')
 if(m!=null){g.font='bold 30px Arial,DejaVu Sans,sans-serif';g.fillStyle='#fff8dc';g.scale(Math.min(1,209/g.measureText(names[m]).width),1);g.fillText(names[m],0,10)}
 g.restore();rank44(i+1,x+5,467,.96)
 }
 g.restore()
 wash(930,94,670,710,['#fffae6','#f8e6ba','#ecd29b'])
 for(let x of [0,930,1588])wash(x,94,11,710,['#e3bc67','#563019','#d29d42'])
 for(let y of [90,797]){line(0,y,1600,y,'#675423',12);line(0,y-3,1600,y-3,'#e9bc65',3)}
 for(let i=0;i<18;i++)for(let j=0;j<6;j++)arc(i*103,946-30*(i%2),53+j*10,'#ba9e5666',3,Math.PI,2*Math.PI)
 for(let i=0;i<2;i++){let x=i*1240;for(let j=0;j<7;j++)disc(x+60*j,-10,42+16*Math.cos(j*2),'#eed6a4','#b58842')}
 ribbon('Đội hình ra trận',309,64,80,531)
 text('TRIO ARENA    /    3 VS 3',760,53,25,'#eac682')
 text('Chọn đấu sĩ',1260,143,35,'#593017')
 names.forEach((s,m)=>{
 let x=971+m%4*150,y=186+Math.floor(m/4)*151,j=picks.indexOf(m)+1
 panel(x-5,y-5,143,143,'#422917',9)
 wash(x,y,133,133,['#2d2123','#a36127'])
 crop44(m,x,y,133,133,false)
 g.lineWidth=j?6:3;g.strokeStyle=j?'#ffbd12':'#cea34c';g.strokeRect(x,y,133,133)
 if(j){g.fillStyle='#270b07a1';g.fillRect(x,y,133,133);g.save();g.beginPath();g.rect(x,y,133,133);g.clip();rank44(j,x+66,y+73,1.06);g.restore()}
 })
 text('Chạm theo thứ tự ra trận  •  Chạm lại để bỏ chọn',463,749,28,'#fff4d6')
 line(957,651,1573,651,'#bd955d',2)
 for(let k=0;k<2;k++){
 let x=971+k*300
 panel(x-6,680,294,91,'#632e15',12)
 wash(x,686,282,79,picks.length<3?['#cab189','#946e4c']:k?['#37a89e','#075153']:['#ffcc20','#f07600'])
 text(k?'Đấu cùng bạn':'Đấu máy',x+141,725,33,'#fffbe0')
 }
 g.restore()
}
function choose43(x,y){
 let m=Math.floor((x-963)/150)+4*Math.floor((y-178)/151)
 if(x>=963&&x<1563&&y>=178&&y<631&&m<names.length){
 if(picks.includes(m))picks.splice(picks.indexOf(m),1);else if(picks.length<3)picks.push(m)
 }else if(x>=0&&x<930&&y>=95&&y<708)picks.splice(Math.min(2,Math.floor(x/296)),1)
 else if(picks.length===3&&y>=680&&y<=772&&x>=965&&x<=1561){
 draft=false;el('fighter').value=picks[0]
 if(x>=1262){roomChoice();return}
 el('solo').onclick();return
 }
 drawDraft()
}
function lineup(percent,waiting){
 page43();ribbon('3  VS  3',800,100,85,390)
 for(let i=0;i<2;i++)teams[i].forEach((m,j)=>card43(m,i?824+248*j:542-248*j,200+17*j,235,469,j+1,i+1))
 panel(160,761,1280,17,'#060812');if(percent)panel(160,761,12.8*percent,17,'#ffc356')
 text(waiting?'Đã tải 100% • Chờ đối thủ…':'Đang tải trận  '+percent+'%',800,821,30)
}
async function loadTeams(t,net){
 teams=t;loading=true;release();el('room').hidden=true;c.hidden=false
 try{
 const ids=[...new Set([32,33,...t.flat().flatMap(i=>atlasIds[i])])]
 let done=0,lastDraw=-Infinity
 lineup(0)
 const tasks=ids.map(i=>{const im=imgs[i]=new Image();im.src=sources[i];return im.decode()}).concat(audioJobs)
 await Promise.all(tasks.map(p=>p.then(()=>{done++;if(done===tasks.length||performance.now()-lastDraw>=32){lastDraw=performance.now();lineup(Math.floor(100*done/tasks.length),net&&done===tasks.length)}})))
 await new Promise(ok=>setTimeout(ok,320))
 if(!net){reset();last=stamp=prev=acc=count=spent=0;shown=''}
 }finally{loading=false}
}
function next43(){
 const old=P
 for(const a of old)if(!a.hp)slots[a.i]++
 if(slots.some(i=>i>=3)){mode='end';return}
 bout++;reset(false)
 for(const a of old)if(a.hp)P[a.i].hp=a.hp
}
function hud43(){
 for(let i=0;i<2;i++){
 let k=0
 teams[i].forEach((m,j)=>{
 if(j===slots[i])return
 const x=i?966+96*k:634-96*k;k++
 const out=j<slots[i]||j===slots[i]&&!P[i].hp
 g.save();if(out)g.globalAlpha=.45;badge(m,0,x,42,35);g.restore()
 if(out){for(let d of [-1,1]){line(x-25,42+d*23,x+25,42-d*23,'#360c05',15);line(x-25,42+d*23,x+25,42-d*23,'#ff4412',10)}}
 })
 if(!P[i].hp){let x=i?1510:90;for(let d of [-1,1])line(x-26,43+d*25,x+26,43-d*25,'#ff4412',11)}
 }
 ribbon('HIỆP '+bout,800,19,26,145)
 const sec=Math.floor(clock43/60)
 brush40(String(Math.floor(sec/60)).padStart(2,'0'),760,58,42,false,true)
 brush40(String(sec%60).padStart(2,'0'),840,58,42,false,true)
 for(let y of [51,64])disc(800,y,3,'white')
}
function banner43(){
 const age=ko43?105-delay:delay>66?120-delay:66-delay
 g.save();g.translate(800,387);let z=Math.min(1,age/6+.4)+.07*Math.sin(Math.min(1,age/15)*Math.PI)
 g.scale(z,z);g.globalAlpha=Math.min(1,delay/9)
 blot40(0,0,510,76,7)
 ribbon(ko43||(delay>66?'HIỆP '+bout:'BẮT ĐẦU CHIẾN ĐẤU'),0,0,108,1050)
 g.restore()
}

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
 if(a.m===6&&a.n===2&&a.v===5)return 154*Math.sin(Math.PI*a.t/a.len);if(a.fall)return 170*a.fall/8;if(a.m>=3&&!a.jump&&!a.fly&&!a.bind&&!a.bounce)return a.m===5?goldHeight(a):berryHeight(a);return a.bind?156:a.fly?launchHeight(a):a.rebound?(a.bounce>=30?0:85*Math.sin(Math.PI*a.bounce/30)):a.bounce?169*Math.sin(Math.PI*a.bounce/48):a.jump?214*Math.sin(Math.PI*a.jump/46):0}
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
function lastNormal(a){return [5,5,5,4,3,a.light?6:5,5,5,5,6,5,5][a.m]}
function linkTick(a){if(swordCombo(a)&&a.chain<5)return [0,22,29,37,32][a.chain];return a.chain>=lastNormal(a)?a.len:Math.round(a.len*linkRatio[a.chain])}
function normalReady(a){return a.n===0&&a.confirm&&a.t>=linkTick(a)&&a.t<a.len}
function normalInput(a,held=false){
 if(a.n!==0)return act(a,0)
 if(normalReady(a)){
  a.n=-1;a.queue=-1;a.confirm=false;a.follow=0
  perform(a,0)
 }else if(!held&&a.t>=linkTick(a)-7){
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
function cpu(a){
 if(online||live||closed48)return
 if(bot&&(a.hits>=14||a.locked>=255)&&eligible(a)&&frame-a.lastHit>=5)substitute(a);if(!bot||a.stun)return
 let gap=dist(a),go=Math.sign(other(a).x-a.x)
 if(a.n<0&&!a.jump&&go)a.f=go
 const foe=other(a)
 if(normalReady(a)&&same(a,foe)&&front(a,foe)&&gap<(a.m===8?1100:232)&&!foe.inv&&!foe.prone){
  normalInput(a,true);return
 }
 if(a.n<0&&frame<a.counterUntil&&same(a,foe)&&!foe.safe&&!foe.inv&&foe.n!==4){
   if(gap<214){act(a,0);a.counterUntil=0;return}
   if(gap<450&&!a.cd[1]){act(a,1);a.counterUntil=0;return}
 }
 if(a.n<0&&gap<290&&other(a).safe){control(a,-go);return}
 if(a.n<0&&gap<224&&!other(a).escape&&other(a).hits>=2&&frame%120<13){control(a,-go);return}
 const ranged=[2,3,4,6,8].includes(a.m)&&(!a.cd[1]||!a.cd[2])
 const space=ranged&&frame>= (a.counterUntil||0)&&!foe.stun?335:205
 control(a,gap>space?go:ranged&&gap<145&&!foe.stun?-go:0)
 if(!same(a,other(a))&&!a.tag&&!a.seal)return
 if(a.m===6){
 if(a.n===2&&a.v===3&&a.hit&&a.energy>=25)act(a,0)
 if(a.n<0&&frame%12===0){
 if(a.r===100)act(a,4)
 else if(!a.cd[1]&&gap<750)act(a,1)
 else if(!a.cd[2]&&gap<535)act(a,2)
 else if(gap<234)act(a,0)}
 return}
 if(a.m===5&&goldWindow(a)&&a.n>0){act(a,3);return}
 if(next(a)>0){act(a,next(a));return}
 if(a.m===9&&[1,2].includes(a.n)&&a.t===19){act(a,a.n);return}
 if(a.n>=0||frame%21)return
 if(a.m===11){
 if(a.r===100&&gap<460)act(a,4)
 else if(a.plumS1Kunai>0&&gap<720)act(a,1)
 else if(!a.cd[3]&&gap<270&&other(a).n>=0)act(a,3)
 else if(!a.cd[2]&&(gap<450||a.plumMark>0&&gap<760))act(a,2)
 else if(!a.cd[1]&&gap<680)act(a,1)
 else if(gap<260)act(a,0)
 return}
 if(a.m===10){
 if(a.r===100&&gap<420)act(a,4)
 else if(!a.cd[2]&&gap<680)act(a,2)
 else if(!a.cd[3]&&gap<440)act(a,3)
 else if(!a.cd[1]&&gap<280)act(a,1)
 else if(gap<270)act(a,0)
 return}
 if(a.m===9){
 if(a.r===100&&gap<650)act(a,4)
 else if(gap<290&&!a.cd[3])act(a,3)
 else if(gap<600&&!a.cd[1])act(a,1)
 else if(gap<440&&!a.cd[2])act(a,2)
 else if(gap<270)act(a,0)
 return}
 if(a.m===8){
 if(a.r>=100&&gap<1350)act(a,4)
 else if(gap<287&&!a.cd[3])act(a,3)
 else if(!a.cd[1])act(a,1)
 else if(!a.cd[2])act(a,2)
 else if(gap<1120)act(a,0)
 return}
 if(a.m===7){
 if(a.r>=100&&gap<688)act(a,4)
 else if(!a.cd[3]&&gap<280&&foe.n>=0)act(a,3)
 else if(!a.cd[2]&&gap>255&&gap<610)act(a,2)
 else if(!a.cd[1]&&gap<465)act(a,1)
 else if(gap<233)act(a,0)
 return}
 if(a.m===5){
 if(a.r===100&&gap<540)act(a,4)
 else if(!a.cd[1]&&gap<670)act(a,1)
 else if(!a.cd[2]&&(a.light||gap<255))act(a,2)
 else if(gap<235)act(a,0)
 return}
 if(a.m===4){
 if(a.r===100)act(a,4)
 else if(a.recast)act(a,1)
 else if(!a.cd[1]&&gap<620)act(a,1)
 else if(!a.cd[2])act(a,2)
 else if(a.stock&&!a.flight&&gap>270)act(a,3)
 else if(gap<234)act(a,0)
 return}
 if(a.m===3){
 if(a.tag)act(a,2)
 else if(a.r===100)act(a,4)
 else if(a.recast)act(a,1)
 else if(a.flight)act(a,a.air1?2:1)
 else if(a.chain===3&&frame-a.last<42)act(a,0)
 else if(!a.cd[1])act(a,1)
 else if(!a.cd[2])act(a,2)
 else if(a.stock&&gap>230)act(a,3)
 else if(gap<235)act(a,0)
 return}
 if(a.m===2){
 if(a.seal)act(a,2)
 else if(a.r===100)act(a,4)
 else if(!a.cd[1])act(a,1)
 else if(!a.cd[2]&&gap<580)act(a,2)
 else if(!a.cd[3])act(a,3)
 else if(gap<230)act(a,0)
 return}
 if(!a.m){
 if(nqAgain(a,1))act(a,1)
 else if(nqAgain(a,2))act(a,2)
 else if(a.r===100&&gap<660)act(a,4)
 else if(!a.cd[1]&&gap<(a.form?360:890))act(a,1)
 else if(!a.cd[2]&&gap<660)act(a,2)
 else if(gap<240)act(a,0)
 else if(!a.cd[3]&&gap<350)act(a,3)
 return}
 if(a.r===100&&(a.marks===3||gap>400))act(a,4)
 else if(a.m&&gap<415&&!a.cd[2])act(a,2)
 else if(gap<395&&!a.cd[1])act(a,1)
 else if(gap<320&&!a.cd[3])act(a,3)
 else if(gap<240&&frame%63!==0)act(a,0)
}
function heldButton(button){for(const i of held.values())if(i===button)return true;return false}
function step(){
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
 if(teams)clock43++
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
 clearReaction(victim);victim.grace=victim.safe=victim.inv=0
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
 for(const a of P)if(a.m===9)a.fx=a.fx.filter(e=>frame-e.time<22);else if(a.m===10)a.fx=a.fx.filter(e=>frame-e.time<36);else if(a.m===11){a.fx=a.fx.filter(e=>frame-e.time<44);if(a.kunaiTimer>0)a.kunaiTimer--;if(a.plumMark>0)a.plumMark--;if(a.plumS1Kunai>0)a.plumS1Kunai--}
 P.forEach(combatTick);for(let a of P)if(a.m===6)inputFor(a,()=>mageTick(a))
 for(let a of (frame%2?P:[P[1],P[0]])){
 if(a.n<0)continue
 inputFor(a,()=>{
 if(a.follow&&a.n===0&&same(a,other(a))){advance(a,4,158);a.follow--}
 a.t++
 if(a.t===1){
 a.confirm=false;a.follow=0
 if(a.n===0&&a.m!==8)playSFX(a,'swing',a.chain)
 if(a.n===8||a.m===6&&a.n===2&&[3,4,7].includes(a.v))playSFX(a,'dash')
 }
 if(a.m===6&&a.n===1&&a.t===9||a.m===5&&a.light&&a.n===2&&a.t===7)playSFX(a,'cast')
 if(a.n===4&&a.t===[46,36,53,48,48,57,121,77,72,78,62,62][a.m]){
 a.boom=frame;playSFX(a,'ult')
 }
 if(a.n===8)a.x+=a.f*dashSpeed[a.t-1]
 else if(a.m===11)plumStep(a);else if(a.m===10)melonStep(a);else if(a.m===9)thornStep(a);else if(a.m===8)appleStep(a);else if(a.m===7)duStep(a);else if(!a.m)nqStep(a);else if(a.m===6)mageStep(a);else if(a.m===5)goldStep(a);else if(a.m===4)kStep(a)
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
 if(!P.some(a=>swordCombo(a)&&a.cross&&a.chain>=3)&&dist(P[0])<separation&&!P.some(a=>a.jump||a.n===8||a.m===11&&(a.n===1||a.n===2||a.n===3||a.n===4)||a.m===10&&(a.n===2||a.n===3||a.n===4)||a.m===9&&(a.n===0&&a.chain===6||a.n===1&&a.second)||a.m===7&&a.n===2&&a.t<=19||a.m===6&&(a.n===2&&[3,4,7].includes(a.v)||a.n===0&&a.chain===5)||a.m===5&&(a.n===4||a.n===0&&a.light&&a.chain===4&&a.drive))){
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
const soundIDs=[
 [425,264,1379,820,1498,104,448],
 [1800,2190,820,90,1498,1582,2461],
 [37,1366,1305,403,1851,305,1978],
 [1240,1565,1305,164,1851,104,2354],
 [1641,1379,264,2190,1851,2560,1582],
 [536,403,345,820,1498,1582,448],
 [1641,1366,1565,345,1498,305,2461],
 [37,1305,1565,403,1851,305,1978],
 [1641,264,2190,2354,1498,104,2461],
 [37,1305,1366,820,1851,305,1978],
 [1800,2190,820,90,1498,1582,2461],
 [37,1366,1305,403,1851,305,1978]
]
const samples=new Map(),voices=new Set()
let mix
function loadSounds(){
 if(mix)return
 mix=audio.createDynamicsCompressor()
 mix.threshold.value=-12;mix.ratio.value=5;mix.attack.value=.003;mix.release.value=.11
 mix.connect(audio.destination)
 for(const [id,data] of Object.entries(pixelBank)){
  const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0))
  const job=audio.decodeAudioData(bytes.buffer).then(b=>samples.set(+id,b));job.catch(()=>{});audioJobs.push(job)
 }
}
function sampleFX(a,type,chain){
 const bank=soundIDs[a?.m===5&&a.light?7:a?.m??0]||soundIDs[0]
 const index=type==='swing'?0:type==='dash'?4:type==='cast'?5:type==='ult'?6:type==='heavy'||chain>=4?3:1+(chain%2)
 const sound=samples.get(type==='land'?1221:bank[index])
 if(!sound||!mix)return false
 if(voices.size>=10){const old=voices.values().next().value;old.stop();voices.delete(old)}
 const src=audio.createBufferSource(),gain=audio.createGain()
 src.buffer=sound;src.playbackRate.value=(a?.m===1?.91:1)+(chain%3)*.023
 gain.gain.value=type==='land'?.38:index===0?.42:index===4?.56:index===6?1:.83
 src.connect(gain);gain.connect(mix);voices.add(src)
 src.onended=()=>{voices.delete(src);src.disconnect();gain.disconnect()}
 src.start();return true
}

function initAudio(){
 try{
 const Context=window.AudioContext||window.webkitAudioContext
 if(!Context)return
 if(!audio)audio=new Context()
 if(audio.state==='suspended')audio.resume()?.catch(()=>{})
 if(typeof pixelBank!=="undefined")loadSounds()
 if(!noiseBuf){
 noiseBuf=audio.createBuffer(1,Math.floor(audio.sampleRate*.5),audio.sampleRate)
 const d=noiseBuf.getChannelData(0)
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
 }
 }catch{audio=null;noiseBuf=null}
}
function weaponStyle(a){
 if(!a)return 'fist'
 if(a.m===5)return a.light?'blade':'heavy'
 return ['fist','heavy','blade','blade','fist','heavy','magic','blade','heavy','blade','heavy','blade'][a.m]
}
function playSFX(a,type='hit',chain=0){
 if(online&&!seat&&playing)sounds47.push([a?.i||0,type,chain])
 if(!audio||audio.state!=='running'||!noiseBuf)return
 if(sampleFX(a,type,chain)||type==="land")return
 const now=audio.currentTime,style=weaponStyle(a)
 const fast=a&&(a.m===4||a.m===6),blade=style==='blade',heavy=style==='heavy',magic=style==='magic'
 const dash=type==='dash',swing=type==='swing',ult=type==='ult'
 const noise=audio.createBufferSource(),filter=audio.createBiquadFilter(),ng=audio.createGain()
 noise.buffer=noiseBuf
 const dur=heavy?.25:blade?.13:.15
 filter.type=!dash&&blade?'highpass':'bandpass'
 const base=blade?3100:heavy?850:magic?1900:680
 filter.frequency.setValueAtTime(dash?(fast?950:380):base+chain*180,now)
 if(dash)filter.frequency.exponentialRampToValueAtTime(fast?2600:920,now+.08)
 filter.frequency.exponentialRampToValueAtTime(dash?240:blade?950:180,now+(dash?.16:dur))
 ng.gain.setValueAtTime(dash?.14:swing?.07:blade?.24:.19,now)
 ng.gain.exponentialRampToValueAtTime(.001,now+(dash?.16:swing?.1:dur))
 noise.connect(filter);filter.connect(ng);ng.connect(audio.destination)
 noise.start(now);noise.stop(now+(dash?.17:dur+.02))
 if(swing||dash)return
 const osc=audio.createOscillator(),og=audio.createGain(),len=ult?.42:heavy?.26:.14
 osc.type=heavy||ult?'sawtooth':magic?'sine':'triangle'
 osc.frequency.setValueAtTime(ult?150:heavy?140+chain*20:blade?920+chain*110:magic?760+chain*90:205+chain*35,now)
 osc.frequency.exponentialRampToValueAtTime(blade?260:magic?1180:32,now+len)
 og.gain.setValueAtTime(ult?.3:.22,now)
 og.gain.exponentialRampToValueAtTime(.001,now+len)
 osc.connect(og);og.connect(audio.destination);osc.start(now);osc.stop(now+len+.02)
}
function tone(n){playSFX(P?.[0],n===2?'cast':n>=3?'ult':'hit')}

function arc(X,Y,R,C,B=4,a=0,b=6.29){g.strokeStyle=C;g.lineWidth=B;g.beginPath();g.arc(X,Y,R,a,b);g.stroke()}
function line(X,Y,U,V,C,B){g.strokeStyle=C;g.lineWidth=B;g.beginPath();g.moveTo(X,Y);g.lineTo(U,V);g.stroke()}
function glow(X,Y,R,C){
 if(!(R>0))return
 let t=halos.get(C)
 if(!t){
 t=surface(96,96);let ctx=t.getContext('2d'),a=ctx.createRadialGradient(48,48,0,48,48,48)
 a.addColorStop(0,'white');a.addColorStop(.27,C);a.addColorStop(1,C+'00')
 ctx.fillStyle=a;ctx.fillRect(0,0,96,96)
 if(halos.size<64)halos.set(C,t)
 }
 g.drawImage(t,X-R,Y-R,R*2,R*2)
}
const halo=glow
function lightning(x,y,X,Y,r=12){
 let seed=Math.floor(time*19)+x+y
 g.save();g.beginPath();g.moveTo(x,y)
 for(let i=1,N=lite?7:11;i<=N;i++){let p=i/N,a=i===N?0:r*Math.sin(i*713+seed*53);g.lineTo(x+(X-x)*p+a,y+(Y-y)*p+a*.74)}
 for(let [b,C] of [[7,'#8514ff55'],[3,'#b444ff'],[1.3,'#fff3ff']]){g.strokeStyle=C;g.lineWidth=b;g.stroke()}g.restore()
}
function dust(x,y,p){
 if(p<0||p>1)return
 g.save();g.globalAlpha=1-p
 for(let i=0;i<29;i++){let dx=Math.sin(i*41)*p*235,dy=p*(340*p-155-213*Math.abs(Math.sin(i*11)))
 g.save();g.translate(x+dx,y+dy);g.rotate(i+p*8);g.fillStyle=i%3?'#3c3045':'#ff9557';g.strokeStyle='#170e22';g.lineWidth=2;g.beginPath();g.moveTo(-4,-4);g.lineTo(2,-7-i%6);g.lineTo(6,3);g.lineTo(0,6);g.closePath();g.fill();g.stroke();g.restore()}g.restore()
}
// Sheet numbers 1–11, 13–19, then two separate FX sheets. Sheet 12 is reserved.
const nqNames={orb:'Pháp Trận Âm Dương',grab:'Song Chấn',rift:'Phá Toái Không Gian',swords:'Tam Kiếm Trận',warp:'Dịch Chuyển Trảm',dive:'Không Kích',storm:'Liên Hoàn Quyền',nova:'Galaxy Impact'}
function nqTile(id,x,y,size,flip=1,feet=false){
 const sheet=Math.floor(id/12),cell=id%12
 g.save();g.translate(x,y);g.scale(flip,1)
 // Exclude the one-pixel separators and bilinear sampling bleed from Galaxy Impact.
 const pad=sheet===19?2:0
 g.drawImage(imgs[34+sheet],cell%4*288+pad,Math.floor(cell/4)*288+pad,288-2*pad,288-2*pad,-size/2,feet?-size*280/288:-size/2,size,size)
 g.restore()
}
function nqAgain(a,n){
 if(a.n===2&&a.move==='swords'&&a.t<32)return ''
 if(!a.form&&n===1&&a.orbUntil>frame)return 'grab'
 if(a.form&&n===2&&a.stormUntil>frame)return 'storm'
 if(!a.form&&n===2&&a.blades.some(o=>o.end>frame))return 'warp'
 return ''
}
function nqAct(a,n){
 const b=other(a),again=nqAgain(a,n)
 if(a.n>=0&&!(again&&a.n===n&&a.t>=(a.move==="swords"?32:12)))return
 if(!again&&(a.cd[n]||n===4&&a.r<100))return
 const k=again||(n===1?a.form?'rift':'orb':n===2?a.form?'dive':'swords':'nova')
 a.move=k;a.n=n;a.t=0;a.queue=-1;a.hit=a.confirm=false
 a.len={orb:36,grab:84,rift:36,swords:42,warp:36,dive:20,storm:72,nova:78}[k]
 if(!again)a.cd[n]=[0,600,720,0,0][n]
 if(k==='nova')a.r=0
 if(k==='grab'||k==='storm'){
  a.orbUntil=k==='grab'?0:a.orbUntil
  if(k==='storm')a.stormUntil=0
  a.f=Math.sign(b.x-a.x)||a.f
 }
 if(k==='warp'){
  const cost=o=>Math.hypot(o.x-b.x,o.depth-b.depth)
  a.pick=a.blades.filter(o=>o.end>frame).sort((x,y)=>cost(x)-cost(y))[0]
  a.blades=[]
 }
}
function nqShots(a){
 const b=other(a)
 a.blades=a.blades.filter(q=>q.end>frame)
 a.shots=a.shots.filter(q=>{
  q.age++
  if(q.burst)return ++q.burst<13
  q.x+=q.f*(q.orb?24:33)
  const contact=Math.abs(b.x-q.x)<(q.orb?89:62)&&Math.abs(q.depth-b.depth)<=45&&height(b)<215&&!b.inv
  if(q.orb){
   if(contact){
    if(resolve(a,175,24,20,1))a.orbUntil=frame+150
    q.burst=1;freeze=2
   }
   return q.age<70&&q.x>-700&&q.x<2270
  }
  if(contact||q.age>=20||q.x<=-565||q.x>=2130){
   if(contact)resolve(a,54,13,7,2)
   a.blades.push({x:Math.max(-565,Math.min(2130,q.x)),depth:q.depth,end:frame+228})
   return false
  }
  return true
 })
}
function nqStep(a){
 const {t,n,f,move:k}=a,b=other(a)
 const near=r=>same(a,b)&&front(a,b)&&dist(a)<r&&height(b)<245
 if(n===0){
  if(a.chain===4&&t<=6)advance(a,10,160)
  if(t===a.pre){
   if(a.chain===5)a.beats=0
   else if(++a.beats===2){a.beats=0;a.form^=1;a.shift=frame
    for(const i of [1,2]){
     const remaining=a.cd[i]
     a.cd[i]=a.reserveCD[i]
     a.reserveCD[i]=remaining
    }}
   if(near(250)&&resolve(a,78+6*a.chain,15,20,0)){
    a.hit=true;freeze=a.chain>=4?2:1
    if(a.chain===4&&!b.prone)b.fly=b.stun=32
    
   }
  }
  return
 }
 if(n===3){if(t===16)impact(a);return}
 if(k==='orb'&&t===17||k==='swords'&&[14,23,32].includes(t)){
  a.shots.push({x:a.x+90*f,f,depth:a.depth,orb:k==='orb',age:0});playSFX(a,'cast')
 }
 if(k==='grab'){
  if(t<=8){a.depth+=(b.depth-a.depth)/(9-t);a.x+=(b.x-f*155-a.x)/(9-t)}
  if(t===9&&near(236)&&resolve(a,45,62,4,1)){b.bind=62;b.fly=0;a.hit=true}
  if(a.hit&&b.bind){
   b.x=a.x+155*f
   if(t===27||t===51){resolve(a,87,18,3,1);freeze=4;b.land=16}
   if(t===68){
    b.bind=0
    if(resolve(a,90,29,4,1)){b.throwTicks=15;b.throwDir=f;b.fly=28;freeze=3}
   }
  }
 }
 if(k==='rift'&&t===17&&same(a,b)&&dist(a)<375&&height(b)<230&&resolve(a,275,24,22,1)){
  b.x+=(Math.sign(b.x-a.x)||f)*218;freeze=3
 }
 if(k==='warp'){
  if(t===9){a.x=a.pick.x;a.depth=a.pick.depth;a.f=Math.sign(b.x-a.x)||f;playSFX(a,'dash')}
  if(t===23&&near(300)&&resolve(a,188,28,12,2))b.fly=27
 }
 if(k==='dive'){
  if(t<=12)advance(a,33,158)
  if(t===12&&near(246)&&resolve(a,176,24,18,2)){b.x+=f*98;a.stormUntil=frame+150}
 }
 if(k==='storm'){
  if(t===14&&resolve(a,58,50,4,2)){b.bind=50;b.fly=0;a.hit=true;a.x=b.x-f*159;a.depth=b.depth}
  if(a.hit&&b.bind&&[28,35,42,49,56,62].includes(t)){
   const final=t===62
   if(final)b.bind=0
   if(resolve(a,final?115:27,12,2,2)){
    freeze=final?4:1;
    if(final){b.x+=f*145;b.fly=28}
   }
  }
 }
 if(k==='nova'){
  if(t>34&&t<=45)a.x+=f*21
  if(t===46){freeze=3
   if(same(a,b)&&Math.abs(b.x-a.x-f*80)<390&&height(b)<300)resolve(a,920,46,0,4)
  }
 }
}
function nqFrame(a){
 const {n,t,move:k}=a
 const seq=(first,count,u=t/a.len)=>first+Math.max(0,Math.min(count-1,Math.floor(count*u)))
 if(!a.hp)return 55
 if(mode==="end"&&a.hp>other(a).hp)return 156+Math.min(5,Math.floor((a.winTick||0)/5))
 if(a.prone)return a.prone>44?seq(51,5,(60-a.prone)/16):a.prone>21?55:seq(56,6,(21-a.prone)/21)
 if(a.fly||a.bounce||a.fall)return a.fall?54:a.fly>18?50:a.fly>10?51:53
 if(a.stun||a.bind)return seq(44,6,(frame-a.lastHit)/15)
 if(n===8)return seq(36,8)
 if(a.jump)return seq(24,12,(46-a.jump)/46)
 if(n===0)return seq([0,68,74,80,88,96][a.chain],[0,6,6,8,8,10][a.chain],t<=a.pre?.52*t/a.pre:.52+.48*(t-a.pre)/(a.len-a.pre))
 if(n===1||n===2||n===4){
  if(k==='nova')return seq(132,24)
  if(k==='grab')return 168+[4,9,16,27,34,43,51,58,68,73,78,84].findIndex(end=>t<end)
  if(k==='storm'){
   if(t<28)return 208+Math.floor(t/7)
   if(t<62)return 212+Math.floor((t-28)/7)%2
   return t<68?214:215
  }
  return seq(...({orb:[106,12],grab:[168,12],rift:[180,12],swords:[118,14],warp:[192,12],dive:[204,4],storm:[208,8]})[k])
 }
 if(a.smoke)return seq(62,6,(25-a.smoke)/25)
 if(a.safe)return seq(162,2,(frame%12)/12)
 if(!a.walk&&frame-a.shift<12)return seq(164,4,(frame-a.shift)/12)
 if(a.walk)return Math.abs(a.walk)<.7||a.walkZ&&(a.i||!axisX())?8+Math.floor(frame/5)%8:16+Math.floor(frame/3)%8
 return Math.floor(frame/7)%8
}
function hero(a){
 if(a.n===3&&!a.stun)return oldHero(a)
 const y=floor-height(a)
 nqTile(nqFrame(a),a.x,y,330,a.f,true)
 if(a.n<0&&!a.stun&&!a.prone&&!a.jump&&!a.fly&&!a.walk&&!a.smoke&&a.hp){
  g.save();g.translate(a.x,y);g.scale(a.f,1)
  if(a.form){for(let x of [-65,86])lightning(x-13,-175,x+20,-137,5)}
  else arc(-64,-158,26,'#ffe18aaa',3,frame*.06,frame*.06+5)
  g.restore()
 }
 if(frame-a.shift<14)arc(a.x,y-140,38+9*(frame-a.shift),'#ffeb8a99',4)
 if(a.n===1&&a.move==='orb'&&a.t>=6&&a.t<17)nqTile(216+Math.floor((a.t-6)/3),a.x+a.f*111,y-180,94,a.f)
 if(a.n===4&&a.t>=40&&a.t<76)nqTile(228+Math.floor((a.t-40)/3),a.x+a.f*80,floor,645,a.f,true)
}
function nqFX(a){
 const b=other(a)
 if(a.n===2&&a.move==='storm'&&a.t>=6&&a.t<63){
  g.save();g.translate(b.x,b.depth);g.scale(1,.26)
  arc(0,0,119,'#ff561c',6);arc(0,0,93,'#ffe58c',4);g.restore()
  if(a.hit&&b.bind){
   lightning(b.x,b.depth-395,b.x,b.depth,19)
   for(let i=0;i<15;i++)arc(b.x+69*Math.sin(i*.52),b.depth-22-13*i,10,'#ffb46b',4)
  }
 }
 if(a.n===1&&a.move==='rift'&&a.t>=13&&a.t<=24)
 for(const side of [-1,1])lightning(a.x+side*90,a.depth-165,a.x+side*326,a.depth-145,18)

 for(let q of a.shots){
  if(q.orb)nqTile(q.burst?224+Math.floor(q.burst/3.3):220+Math.floor(q.age/3)%4,q.x,q.depth-146,q.burst?265:168,q.f)
  else nqSword(q.x,q.depth-120,q.f*1.57)
 }
 for(let q of a.blades){
  nqSword(q.x,q.depth-60,0)
  arc(q.x,q.depth-118,20,'#95ffc8',3,-1.57,-1.57+6.28*(q.end-frame)/228)
 }
}
function nqSword(x,y,r){
 g.save();g.translate(x,y);g.rotate(-r)
 line(0,-64,0,56,'#e6ac37',14);line(0,-35,0,55,'#81ffb3',8);line(-21,-36,21,-36,'#ffe78b',7)
 g.restore()
}

function oldHero(a){
 const b=other(a),tick=frame,bind=b.bind,slow=b.slow,y=b.x,base=floor,hit=a.hit,combo=a.chain,perfect=a.power,assets=[imgs[4]],dir=a.f,x=a.x,n=a.jump?7:a.n,p=a.t,B=floor-height(a)-(n===3&&p<16?88*Math.sin(p*Math.PI/16):0),held={has:()=>a.walk}
 if(bind||slow){
 g.save();g.translate(y,base);g.scale(1,.32);g.rotate(tick*.05)
 for(let R of [92,124,148,157])arc(0,0,R,'#ffdf6a')
 g.fillStyle='#ffda47';g.beginPath();g.arc(0,0,88,0,Math.PI);g.arc(-44,0,44,Math.PI,0);g.arc(44,0,44,Math.PI,0,true);g.fill()
 for(let i=0;i<16;i++){g.rotate(Math.PI/8);line(124,0,149,0,'white',4)}
 g.restore()
 for(let i=-2;i<=2;i++){let a=y+i*61;line(a,base,a,base-182,'#ffdb5a66',10);line(a,base,a,base-174,'#fffaac',3);line(a-14,base-140,a+14,base-140,'gold',5)}
 }
 let id=n<0?(held.has(5)||held.has(6)?1+Math.floor(tick/7)%2:0):n===7?3:n===8?4:n===0?4+combo:n===1?p<12?4:!hit?0:p<18?10:11:n===2?12:n===3?p<16?13:14:p<14?0:15
 let bottom=[307,303,303,241,590,606,604,610,932,917,911,931,1246,1246,1231,1234][id]
 g.save();g.translate(x,B);if(n===0)g.rotate(dir*.13*Math.sin((pose(a)-.3)*6));g.scale(dir*1.13,1.13);if(a.stun)g.rotate(-.14);if(!a.hp)g.rotate(-1.4)
 let row=Math.floor(id/4),col=id%4
 g.drawImage(assets[0],314*col,Math.floor(313.5*row),311,311,-143,-(bottom-row*313.5)*.92,286,286)
 let D=hit?Math.max(0,(y-x)*dir):420
 g.globalCompositeOperation='lighter'
 if(n===0&&pose(a)<.8)arc(12,-129,138,['','#ffc732','#f53f38','#80ff32','#c575ff','#ffce62'][combo],9,-1+pose(a),Math.min(2,-.9+pose(a)*5))
 if(n===1&&p<33&&(p<12||hit)){arc(8,-57,146,p<18?'#67ff48':'#b442ff',13,-Math.min(1.95,p*.09),.24)
 if(p>=17)for(let i=0;i<3;i++){let a=50+(p-17)*12,b=-92-(p-17)*(7+2*i);line(a,b,a+58,b-32,'#cb65ff',8);line(a,b,a+58,b-32,'white',2)}}
 if(n===2&&p<27){glow(103,-214,63,'#ffa612');for(let i=-1;i<2;i++)line(95,-210,D+i*49,-Math.max(0,300-p*26),'#ffe361',5)}
 if(n===3&&p<34){if(p<16)glow(33,-238,72,'#ff2820');else{arc(-74,-45,192,'#ff3527',24,-1.6,.23);glow(119,-13,111,'#ff4400');g.scale(1,.27);arc(115,0,(p-15)*16,'#ffcb80',9)}}
 if(n===4&&p<38){
 let colors=['#ffbc23','#ff1b38','#5aff75','#b242ff','#ff9635']
 for(let i=0;i<5;i++){let a=i*1.257+p*.17,R=Math.max(10,146-p*9);glow(R*Math.cos(a),-147+R*Math.sin(a),40,colors[i])}
 glow(0,-147,95,'#ff8e16')
 if(p>=14){let r=perfect?116:57;for(let i=0;i<5;i++){let a=(i-2)*r*.23;line(51,-160,3300,-160+a*2,colors[i]+'99',r*.42)}
 line(63,-160,3300,-160,'#fffbd3',r*.5)
 g.scale(.36,1);for(let i=0;i<7;i++)arc(265+i*443+p*32%443,-160,r*1.15,'#ffcd65',9)}
 }
 g.restore()
}
function dark(a){
 const b=other(a),s=363,w=1600,z=s/w,x=a.x/w,enemy=b.x/w,f=a.f,base=floor,foeY=base-height(b),power=a.power,d=a.walk,air=a.jump?(46-a.jump)/54:-1,dash=a.n===8?a.t/44:-1,atk=a.n===0?a.t/60:-1,k=a.chain-1,skill=a.n>0&&a.n<=5?a.n:0,t=a.t/60,u=a.n===0?pose(a):a.t/21
 let id=a.jump?(a.jump>33?1:2):dash>=0?5:atk>=0?[[8,9],[10,11],[0,12],[10,13],[14,15]][k][u<.3?0:1]:skill?[0,5,7,11,8,t<.37?14:15][skill]:-1
 g.save();g.translate(a.x,base-height(a)-(skill===5&&t<.37?70*Math.sin(t*8.49):0));g.scale(f,1);if(a.stun)g.rotate(-.14);if(!a.hp)g.rotate(-1.4)
function effects(back,id,u){
 const blue='#32bfff',mint='#29ffac',vio='#c25aff',red='#ff4232',gold='#ffac39',white='#ffffff',tau=2*Math.PI
 g.save();g.scale(s/313,s/313);g.globalCompositeOperation='lighter'
 function glow(x,y,r,c,a=1){
 const old=g.globalAlpha;g.globalAlpha=old*a;halo(x,y,r,c);g.globalAlpha=old}
 function line(x,y,X,Y,c,b){g.strokeStyle=c;g.lineWidth=b;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
 function ring(x,y,r,q,c,b){g.strokeStyle=c;g.lineWidth=b;g.beginPath();g.ellipse(x,y,r,q,0,0,tau);g.stroke()}
 function burst(x,y,p,c,N=18){
 if(p<0||p>1)return
 g.save();g.globalAlpha*=1-p;glow(x,y,60,c);for(let i=0;i<N;i++){
 let a=i*2.4,l=16+p*(38+61*(i*7%13)/13),dx=Math.cos(a),dy=Math.sin(a)
 line(x+dx*l,y+dy*l,x+dx*l*1.45,y+dy*l*1.45,i%3?c:white,1+i%3)}
 g.restore()}
 function jet(x,y,angle,len,c){
 g.save();g.translate(x,y);g.rotate(angle);len*=1+.08*Math.sin(time*97+x)
 for(let j=0;j<3;j++){let r=[17,10,5][j],l=len*(1-j*.23),grad=g.createLinearGradient(0,0,l,0);grad.addColorStop(0,j?white:c);grad.addColorStop(.4,j===2?white:c);grad.addColorStop(1,c+'00');g.fillStyle=grad;g.beginPath();g.moveTo(0,-r);g.quadraticCurveTo(l*.37,-r*1.5,l,0);g.quadraticCurveTo(l*.37,r*1.5,0,r);g.fill()}
 for(let i=0;i<10;i++){let t=(time*3+i*.137)%1,v=Math.sin(i*75)*(9+16*t);line(t*len,v,t*len+10,v,c,1.6)}
 glow(0,0,25,c);g.restore()}
 function slash(x,y,r,start,end,c){
 for(let i=0,N=lite?14:26;i<N;i++){let a=start+(end-start)*i/N,b=a+(end-start)/N,t=Math.sin(Math.PI*i/N)
 for(let j=0;j<3;j++){let R=r-j*7;line(x+R*Math.cos(a),y+R*Math.sin(a),x+R*Math.cos(b),y+R*Math.sin(b),j==1?white:c,(j==1?5:13)*t+.5)}}
 }
 if(skill){
 let D=a.hit?Math.max(0,(enemy-x)*f*313/z):420,L=3050
 if(back){
 if(skill===1||skill===4&&t>.55){jet(-65,-180,3.35,210,vio);jet(-69,-115,2.95,160,vio)}
 if(skill===4){g.save();g.globalAlpha=Math.min(.8,t*1.3,(1.26-t)*4);g.drawImage(imgs[2],620,623,634,631,-322,-440+9*Math.sin(time*10),419,417);g.restore()}
 }else{
 if(skill===1){
 glow(18,-198,23,red);glow(45,-192,21,red)
 g.save();g.translate(90,-128);g.rotate(.14)
 for(let i=0;i<10;i++){let p=(i/10+time*2)%1;ring(p*158,0,19*(1-p),61*(1-p),vio,6);ring(p*158,0,15*(1-p),55*(1-p),white,2)}
 lightning(0,-31,158,0);lightning(0,24,158,0);g.restore()
 if(t>.23)burst(D,-112,(t-.23)*6,vio)}
 if(skill===2)for(let X of [-76,63]){
 glow(X,-186,43,vio);let p=Math.min(1,t/.23),a=X+(D-X)*p,b=-186+176*p-65*Math.sin(p*3.14)
 lightning(X,-186,a,b,8);glow(a,b,41,vio);ring(a,b,17,17,white,2)}
 if(skill===3&&t>.07){g.save();g.translate(0,-111);g.scale(1,.35);slash(0,0,225+260*t,-1.6,1.6,red);slash(0,0,205+260*t,-1.5,1.5,vio);g.restore();lightning(96,-170,248,-82);burst(186,-128,(t-.12)*3,red)}
 if(skill===5){
 if(t<.37){glow(-40,-263,58,vio);lightning(-70,-240,85,-321)}
 else{let p=(t-.37)/.3;g.save();g.globalAlpha=1-p*p
 for(let i=0;i<5;i++)slash(-203,-60,366-i*11,-1.25+p*.68,.18,[red,'#680d57',vio,red,'#ff4a54'][i])
 lightning(70,-329,147,-5,22);glow(147,-10,113,red);burst(147,-5,p,red,35)
 ring(147,0,p*313,58*p,vio,7);g.beginPath();g.arc(147,0,146*p,Math.PI,Math.PI*2);g.stroke();dust(147,0,p);g.restore()}}
 if(skill===4){
 g.save();g.translate(8,-146)
 for(let i=0;i<4;i++){let a=t*10+i*1.57,r=25+129*Math.max(0,1-t/.6),C=[mint,red,vio,blue][i];line(0,0,r*Math.cos(a),r*Math.sin(a),C,4);glow(r*Math.cos(a),r*Math.sin(a),21,C)}
 glow(0,0,42+Math.min(.6,t)*102,vio)
 if(t>=.6){
 let R=power?86:43;g.globalAlpha=Math.min(1,(1.26-t)*6);g.rotate(0)
 for(let [r,C] of [[1.7,'#6907ea44'],[1,'#880bde99'],[.61,'#ff4de9'],[.38,white]]){
 g.fillStyle=C;g.beginPath();g.moveTo(0,-6*r);g.lineTo(L,-R*r);g.lineTo(L,R*r);g.lineTo(0,6*r);g.fill()}
 for(let i=0;i<7;i++){let a=35+i*111+(time*390)%111;ring(a,0,12+a*.027,18+a*.18,'#dfacff',5)}
 for(let j of [-1,1])lightning(9,0,L,j*R,28)
 glow(D,0,77,vio);burst(D,0,(t*4)%1,vio)
 if(power)ring((t-.6)*1450,0,32,135,white,8)}
 g.restore()}
 }}

 if(back){
 if(!skill&&(id===5||id===4)){let l=id===5?215:65;jet(-39,-127,3.05,l,blue);jet(-50,-97,2.98,l*.8,mint);jet(-122,-12,3.13,l*.62,blue)}
 if(id===1||id===2){let l=id===1?140:68;jet(-60,id===1?-173:-134,2.13,l+55,blue);jet(-25,-120,1.93,l+35,mint)}
 if(id===6||id===3||id===0&&air>=0)burst(-70,-5,id===6?(dash-.235)/.11:id===3?(air-.69)/.16:air/.09,gold)
 }else{
 if(id===1||id===2){let l=id===1?108:43;jet(id===1?-61:-40,-8,1.78,l,red);jet(id===1?12:15,-12,1.76,l,vio)}
 if(!skill&&id===5){glow(-69,-116,30,blue);for(let i=0;i<9;i++){let X=110-(time*680+i*83)%310;line(X,-12-i*17,X-83,-9-i*17,blue,1.4)}}
 if(atk>=0){
 let p=(u-.32)/.46,C=[mint,vio,red,blue,vio][k],anchors=[[[86,-169,mint],[-87,-128,vio],[-75,-34,red],[82,-35,vio]],[[64,-121,mint],[-78,-143,vio],[-77,-37,red],[67,-37,vio]],[[98,-94,mint],[-86,-84,vio],[10,-67,red],[55,-39,vio]],[],[[44,-236,mint],[-64,-225,vio],[-75,-38,red],[62,-40,vio]]][k]
 if(u<.32){let t=u/.32;for(let [X,Y,col] of anchors){if(k!==4&&col!==C)continue;glow(X,Y,13+t*21,col,.75);ring(X,Y,36-20*t,36-20*t,col,2)}
 if(k===4)for(let [X,Y,col] of anchors){line(X,Y,-6,-150,col,2);glow(X*(1-t)-6*t,Y*(1-t)-150*t,14,col)}}
 if(p>=0&&p<1){
 g.globalAlpha=Math.min(1,(1-p)*4)
 if(k===0){jet(113,-163,Math.PI,110,mint);ring(128+p*48,-163,10+p*9,26+p*34,mint,3);burst(132,-163,p,mint)}
 if(k===1){for(let i=0;i<32;i++){let a=i*.51-time*40;line(32+i*3.7,-145+Math.sin(a)*(31-i*.7),36+i*3.7,-145+Math.sin(a+.51)*(30-i*.7),vio,4)}burst(144,-145,p,vio)}
 if(k===2){slash(-12,-43,171,.12,-1.14,red);burst(129,-205,p,gold);glow(-25,-40,18,vio)}
 if(k===3){slash(-66,-173,133,1.24,-.92,blue);burst(57,-252,p,mint);glow(42,-234,39,mint)}
 if(k===4){slash(-56,-152,211,-1.28,.77,vio);burst(118,-10,p,gold,32);for(let [i,col] of [mint,vio,red,blue].entries()){let r=18+Math.sqrt(p)*(180-i*31);ring(107,-4,r,r*.16,col,3);glow(107-r,-4,16,col)}}
 }}
 }
 g.restore()
}
 effects(true,id,u)
 if(skill===1){for(let i=lite?1:2;i>=0;i--){g.globalAlpha=i?.62-.15*i:1;g.drawImage(imgs[2],0,48,674,505,(-.49-i*.32)*s,-.835*s,1.11*s,.832*s)}}
 else if(skill===2||skill===4)g.drawImage(imgs[2],676,12,552,546,-.44*s,-.86*s,.88*s,.87*s)
 else  if(id<0){let i=Math.floor(time*(d?9:4))%4,a=d?[0,448,886,1335,1774]:[0,440,887,1333,1774];g.drawImage(imgs[0],a[i],d?449:0,a[i+1]-a[i],431,-s*.42,-s*.81,s*.84,s*.83)}
 else{
 let col=id%4,row=id>>2,bottom=[306,290,205,306,595,556,595,595,890,888,885,874,1223,1229,1225,1223][id],top=[0,322,630,928][row],size=id===14? .91:1
 function sprite(off){g.drawImage(imgs[1],col*313.5,top,313.5,bottom-top,(-.5+off)*s*size,-(bottom-top)*s*size/313.5,s*size,(bottom-top)*s*size/313.5)}
 if(skill===1){g.globalAlpha=.14;sprite(-.6);g.globalAlpha=.28;sprite(-.4);g.globalAlpha=.42;sprite(-.2);g.globalAlpha=1}else if(id===5){g.globalAlpha=.18;sprite(-.28);g.globalAlpha=.38;sprite(-.14);g.globalAlpha=1}sprite(0)

 }
 effects(false,id,u);g.restore()
}
// Brush numerals, drawn without a device font.
const strokes40=[
[[22,3],[6,0,0,24,4,34],[13,47,34,7,22,3]],
[[6,12],[17,2],[11,37]],
[[1,14],[8,-7,45,1,2,36],[23,33]],
[[3,9],[32,-8,26,11,10,18],[37,11,19,44,1,34]],
[[19,2],[1,24],[26,20],null,[21,7],[14,38]],
[[25,2],[9,4],[4,19],[30,4,25,41,2,34]],
[[25,2],[6,5,-6,40,11,36],[31,28,19,8,5,24]],
[[1,6],[26,2],[6,37]],
[[10,18],[39,2,13,-4,7,9],[1,19,29,21,18,34],[7,44,-8,29,10,18]],
[[6,37],[25,24,34,-4,14,4],[-1,9,-1,34,21,16]],
[[2,13],[19,8],null,[12,1],[10,36],[4,32],null,[1,26],[18,16],null,[17,6],[39,3],null,[30,6],[27,36],[21,31]],
[[8,3],[4,23],null,[2,32],[2,34]]]
function brush40(str,x,y,h,green,white=false){
 const chars=[...str].map(k=>k==='打'?10:k==='!'?11:+k)
 const width=chars.reduce((s,k)=>s+(k===10?45:k===11?13:29),0)
 g.save();g.translate(x,y);g.scale(h/40,h/40);g.transform(1,0,-.09,1,0,0);g.translate(-width/2,-19)
 let grad=g.createLinearGradient(0,1,0,37)
 grad.addColorStop(0,green?'#18ef79':'#ffb900');grad.addColorStop(.45,green?'#7aff9d':'#ffdd42');grad.addColorStop(1,'#fffef2')
 for(let pass=0;pass<2;pass++){
 g.save();g.lineJoin='round';g.lineCap='round'
 for(const k of chars){
 g.save();if(k===10)g.scale(.95,.89)
 g.beginPath();let first=true
 for(const p of strokes40[k]){
 if(!p){first=true;continue}
 if(first)g.moveTo(...p);else if(p.length===2)g.lineTo(...p);else g.bezierCurveTo(...p)
 first=false
 }
 g.strokeStyle=pass?(white?'#fff':grad):'#07050d';g.lineWidth=pass?(green?5.5:5):(green?11:9);g.stroke()
 g.restore();g.translate(k===10?45:k===11?13:29,0)
 }
 g.restore()
 }
 g.restore()
}
function blot40(x,y,w,h,seed){
 g.save();g.translate(x,y);g.scale(w,h);g.fillStyle='#060508'
 const rand=i=>Math.abs(Math.sin(i*73.347+seed*7.5))
 g.beginPath()
 for(let i=0;i<85;i++){let a=6.283*i/85,s=.7+.26*rand(i)+(i%11===0?.27:0);g.lineTo(Math.cos(a)*s,Math.sin(a)*s)}
 g.closePath();g.fill()
 for(let i=1;i<=26;i++){
 let a=i*2.4,r=1+rand(i)*.73
 g.beginPath();g.ellipse(Math.cos(a)*r,Math.sin(a)*r,.012+.042*rand(i+1),.025+.075*rand(i+4),a,0,7);g.fill()
 }
 g.restore()
}
function scoreInk40(){
 for(const a of P){
 const age=frame-a.popFrame
 if(a.i!==seat&&a.displayHits>=2&&age<46){
 const pop=1+.22*Math.max(0,1-age/8)
 g.save();g.globalAlpha=Math.min(1,(46-age)/10);g.translate(357,343)
 g.scale(pop,pop);blot40(-38,1,100,49,a.displayHits)
 for(let i=0;i<9;i++)line(-163+i*6,30-i*6,106-i*5,-26+i*4,'#060508',5)
 brush40(a.displayHits+'打!',0,0,66,true);g.restore()
 }
 for(const v of a.ink||[]){
 let t=frame-v.at;if(t>=26)continue
 const fresh=v===a.ink.at(-1),u=t/26
 const x=Math.max(114,Math.min(1486,80+.9*(v.x-cam)+u*62+(fresh?0:57)))
 const y=Math.max(134,65+.9*v.y-24-113*u-(fresh?0:44))
 g.save();g.globalAlpha=Math.min(1,(1-u)*2.2)
 if(fresh&&t<9){g.save();g.globalAlpha*=.9-t*.085;blot40(x-12,y+39,60,50,v.at);g.restore()}
 brush40(''+v.d,x,y,(fresh?54:31)*(1+.34*Math.max(0,1-t/6)-u*.19),false,!fresh)
 g.restore()
 }
 }
}
function trim40(){
 g.save()
 const band=g.createLinearGradient(0,0,0,83);band.addColorStop(0,'#100c19fa');band.addColorStop(1,'#231d30f4')
 g.fillStyle=band;g.fillRect(0,0,1600,83)
 for(let i=-1;i<28;i++)for(let j=0;j<3;j++){
 let x=64*i,y=j*28;line(x,y,x+32,y+14,'#b895ce14',2);line(x+32,y+14,x+64,y,'#b895ce14',2)}
 line(0,82,1600,82,'#aa85624f',2)
 for(const a of P){
 const d=a.i?-1:1,x=a.i?1456:144
 g.save();g.translate(x,0);g.scale(d,1)
 g.fillStyle='#080610';g.fillRect(-16,39,325,18)
 const fire=g.createLinearGradient(0,41,0,54);fire.addColorStop(0,'#ff9758');fire.addColorStop(.38,'#fd471c');fire.addColorStop(1,'#981809')
 g.fillStyle=fire;g.fillRect(-14,42,320*a.hp/12000,12)
 for(let j=0;j<4;j++){
 const p=20+j*27;disc(p,68,9,'#100b15','#976134',2)
 if(a.r>j*25){glow(p,68,19,'#ff7800');disc(p,68,7,'#fff593','#ff9500')}
 }
 g.restore()
 text(names[a.m],x+d*17,25,22,'#fff7ed',a.i?'right':'left')
 const px=a.i?1510:90;g.save();g.translate(px,44);g.rotate(.785);g.fillStyle='#100917';g.fillRect(-38,-38,76,76);g.strokeStyle='#dcab81';g.lineWidth=3;g.strokeRect(-37,-37,74,74);g.beginPath();g.rect(-36,-36,72,72);g.clip();g.rotate(-.785);badge(a.m,0,0,0,47);g.restore()
 }
 g.fillStyle='#fff';g.fillRect(1560,22,6,24);g.fillRect(1573,22,6,24)
 g.globalAlpha=.4;disc(218,698,102,'#22190e','#d5b06b',3);g.globalAlpha=.76
 glow(218+joy*65,698+jy*65,68,'#ffcd70');disc(218+joy*65,698+jy*65,43,'#fff6c0','#fff9de',2)
 g.restore()
 const me=P[seat]
 disc(932,819,45,'#211821','#ccb48d',3)
 for(let j=0;j<3;j++)arc(932,819,28-j*7,me.escape?'#837d79':'#f3db9a',5,j*2,j*2+4)
 if(me.escape){disc(932,819,43,'#070510bc');text(Math.ceil(me.escape/60),932,819,28)}
}
function showButton41(a,i){return !(a.m===6&&i===3)}
function usable41(a,i,cool,repeat){
 if(!showButton41(a,i)||cool||!a.hp||delay||mode!=='play'||mageLock()||P.some(p=>p.m===6&&p.n===4&&p.t<48))return false
 if(i===4&&a.r<100&&!repeat)return false
 if(a.m===6&&i===2&&a.stun&&!a.prone&&!a.bind&&a.energy>=60&&!a.cd[2])return true
 if(a.stun||a.fly||a.bind||a.bounce||a.fall||a.prone||a.pending)return false
 const n=i===5?8:i
 if(airLink(a,n))return true
 if(a.jump)return false
 if(i===3&&a.m===4&&(a.flight||a.down))return false
 if(a.m===6&&i===2&&a.windowM&&frame>= (a.freeDash||0)&&a.energy<50)return false
 if(a.n<0||cancelReady(a,n))return true
 if(i===0&&normalReady(a))return true
 if(i===5)return false
 if(a.m===6)return a.n===2&&([3,4].includes(a.v)&&(i===1||i===2&&a.windowM||!i&&a.hit&&a.energy>=25)||i===4&&a.v===8&&a.t>=49)
 if(a.m===9)return i===a.n&&(i===1||i===2)&&!a.second&&a.t>=10&&a.t<=35
 if(a.m===8)return !i&&(a.n===1&&a.t<9||a.n===3&&a.hit&&a.t<30)
 if(a.m===7)return (a.n===1||a.n===2)&&a.t>=13&&a.t<30&&(!i||i===3-a.n)
 if(a.m===5)return goldWindow(a)&&i>0
 if(!a.m)return repeat&&a.n===i&&a.t>=(a.move==='swords'?32:12)
 return !!repeat||next(a)===i
}
function edge41(x,y,r,ready,ult){
 if(!ready){
  disc(x,y,r+4,ult?'#060811db':'#0b10209e','#495163',4)
  arc(x,y,r+1,'#151827',3)
  if(ult){
   g.save();g.translate(x,y);g.shadowColor='#000';g.shadowBlur=5
   arc(0,-5,12,'#e1e3ee',5,Math.PI,Math.PI*2)
   panel(-17,-6,34,27,'#e1e3ee',5);disc(0,5,4,'#242538','#242538');line(0,6,0,14,'#242538',4);g.restore()
  }
  return
 }
 const col=ult?'#ffb01b':'#59f3ff'
 g.save();g.shadowColor=col;g.shadowBlur=ult?17:8
 arc(x,y,r+4,col,ult?7:4);g.shadowBlur=0
 arc(x,y,r+1,ult?'#fff6b2':'#deffff',2)
 arc(x,y,r+5,'#ffffff',3,-2.65,-1.52)
 if(ult)arc(x,y,r+10,'#ffd951',4,frame*.065,frame*.065+2)
 g.restore()
}
const controls=[[1428,760,83],[1250,810,53],[1264,651,52],[1090,812,51],[1431,564,65],[798,821,47]]

function text(str,x,y,size=23,col='#fff',align='center'){
 g.save();g.shadowColor='#02040a';g.shadowOffsetY=1;g.fillStyle=col;g.font='bold '+size+'px Arial,DejaVu Sans,sans-serif';g.textAlign=align;g.textBaseline='middle';g.fillText(str,x,y);g.restore()
}
function panel(x,y,w,h,col='#0b1021df',r=12){
 g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=col;g.fill()
}
function disc(x,y,r,bg,stroke,l=3){
 g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=bg;g.fill();g.strokeStyle=stroke;g.lineWidth=l;g.stroke()
}
function badge(m,i,x,y,r){
 const key=m*10000+i*200+r
 let icon=icons.get(key)
 if(!icon){
 const a=Math.ceil((r+6)*.8),prev=g
 icon=surface(2*a,2*a)
 try{g=icon.getContext('2d');g.translate(a,a);g.scale(.8,.8);makeBadge(m,i,0,0,r)}
 finally{g=prev}
 icons.set(key,icon)
 }
 let w=icon.width/.8;g.drawImage(icon,x-w/2,y-w/2,w,w)
}
function makeBadge(m,i,x,y,r){
 disc(x,y,r+3,'#080919','#ffda87')
 g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();if(m===11){let im=imgs[61],w=im.width/4,p=[0,8,12,9,13,6][i];g.fillStyle=['#103025','#143828','#0d2b38','#2e2c10','#0e3240','#103025'][i];g.fillRect(x-r,y-r,2*r,2*r);g.drawImage(im,(p%4+.08)*w,(Math.floor(p/4)+.06)*w,.84*w,.84*w,x-r,y-r,2*r,2*r)}else if(m===10){let im=imgs[59],w=im.width/4,p=[0,8,11,9,12,13][i];g.fillStyle=['#3b1210','#0f3c26','#4a150e','#472709','#4f0d09','#3b1210'][i];g.fillRect(x-r,y-r,2*r,2*r);g.drawImage(im,(p%4+.09)*w,(Math.floor(p/4)+.06)*w,.82*w,.82*w,x-r,y-r,2*r,2*r)}else if(m===9){let im=imgs[58],w=im.width/4;g.drawImage(im,([0,4,9,11,12,13][i]%4+.13)*w,(Math.floor([0,4,9,11,12,13][i]/4)+.08)*w,.74*w,.74*w,x-r,y-r,2*r,2*r)}else if(m===8){if(!i)g.drawImage(imgs[56],52,12,202,202,x-r,y-r,2*r,2*r);else appleLight([0,0,1,5,3,8][i],x,y,r*2.22,r*2.22)}else if(m===7){if(!i)g.drawImage(imgs[54],50,14,201,201,x-r,y-r,2*r,2*r);else duLight([0,0,1,6,4,8][i],x,y,r*2.25)}else if(m===0&&i===0)g.drawImage(imgs[34],82,12,130,130,x-r,y-r,2*r,2*r);else if(m===6)tileM([0,3,4,5,7,9][i],[0,2,2,6,4,10][i],x,y,r*(i?2.35:3));else if(m===5)goldIcon(i,x,y,r);else if(m===4){let [xx,yy,ww]=[[58,0,82],[1033,766,50],[918,126,79],[917,216,80],[920,304,78],[920,388,78],[921,470,75]][i];g.drawImage(imgs[15],xx,yy,ww,ww,x-r,y-r,2*r,2*r)}else if(m===3)g.drawImage(imgs[11],668+i%3*279,Math.floor(i/3)*237+3,274,238,x-r,y-r,r*2,r*2);else g.drawImage(imgs[5+m],i%3*512+8,Math.floor(i/3)*512+3,493,493,x-r,y-r,r*2,r*2);g.restore()
}
function paint(){
 time=frame/60
 g.save();shakeWorld()
 roads();g.translate(-cam,0)
 for(let a of P){
 if(a.land&&!lite)dust(a.x,ground(a),(16-a.land)/16)
 if(a.smoke){
   let u=(25-a.smoke)/25
   g.save();g.globalAlpha=Math.min(1,a.smoke/7)
   g.translate(a.ghost,Math.min(a.ghostFloor-18,a.ghostY-105+300*u*u))
   for(let j=0;j<5;j++)glow(Math.cos(j*5)*55*u,Math.sin(j*5)*70*u,52,'#84ebff')
   g.rotate(-1.1+u*2.9);g.fillStyle='#623721';g.fillRect(-43,-15,86,30)
   line(-42,-8,42,-8,'#bb7840',5);disc(42,0,15,'#edbe85','#482a19',3);arc(42,0,8,'#986332',2);g.restore()
 }
 const size=shadowScale(a)
 g.save();g.globalAlpha=size*size;g.fillStyle='#09102499';g.beginPath();g.ellipse(a.x,ground(a),(a.m>=2?97:121)*size,17*size,0,0,7);g.fill();g.strokeStyle=colors[a.i];g.lineWidth=3;g.stroke();g.restore()
 if(a.m===1&&(other(a).slow||other(a).bind)){
 let b=other(a);g.save();g.translate(b.x,ground(b));g.scale(1,.22);arc(0,0,166,'#e391ff',8);arc(0,0,142,'#b256ff',4);g.restore()
 for(let d of [-1,1])lightning(b.x,ground(b),b.x+d*113,ground(b)-240,16)
 if(b.bind)for(let j=0;j<30;j++)for(let d of [-1,1])arc(b.x+d*110*Math.sin(j*.22),ground(b)-j*15,10,'#e1acff',4)
 }}
 for(let a of [...P].sort((a,b)=>ground(a)-ground(b)||a.n-b.n)){
 const holder=other(a)
 if(holder.m===0&&holder.n===1&&holder.move==='grab'&&holder.hit&&a.bind&&holder.t<68)continue
 g.save();g.translate(freeze&&a.flash===12?4*a.sparkSide:0,ground(a)-floor)
 if(a.flash>6&&a.stun&&!a.prone&&!a.fly&&!a.fall){
 const recoil=(a.flash-6)/6
 g.translate(a.x-a.sparkSide*7*recoil,floor);g.rotate(-a.sparkSide*.14*recoil);g.translate(-a.x,-floor)
 }
 fighterPose(a)
 if(a.prone&&a.m!==11&&a.m!==10&&a.m!==8&&a.m!==2&&a.m!==6&&a.m!==0){let u=Math.min(1,(61-a.prone)/7,a.prone/10);g.translate(a.x,floor-28*u);g.rotate(-(a.sparkSide||a.f)*u*1.45);g.translate(-a.x,-floor)}
 if(!same(...P)&&ground(a)>ground(other(a))&&dist(a)<165)g.globalAlpha=.68
 a.m===11?plumDraw(a):a.m===10?melonDraw(a):a.m===9?thornDraw(a):a.m===8?appleDraw(a):a.m===7?duDraw(a):a.m===6?mageDraw(a):a.m===5?goldDraw(a):a.m===4?kabuto(a):a.m===3?berry(a):a.m===2?citrus(a):a.m?dark(a):hero(a);g.restore()
 }
 for(const a of P)if(a.m===7)duEffects(a);else if(a.m===8)appleEffects(a);else if(a.m===9)thornFX(a);else if(a.m===10)melonFX(a);else if(a.m===11)plumFX(a)
 marks();paintDarts();for(const a of P)if(!a.m)nqFX(a)
 for(let a of P){
 spark(a)
 }
 g.restore()
 scoreInk40();trim40();if(teams)hud43()
 const me=P[seat]
 controls.forEach(([x,y,r],i)=>{
 if(!showButton41(me,i))return
 g.save()
 if(P.some(a=>Math.abs(a.x-cam-x)<r+105&&y>ground(a)-height(a)-(a.m>=2?190:310)))g.globalAlpha=.47
 let berryMode=me.m===3||me.m===4,sky=me.m===3&&airborne(me),again=berryMode&&(i===1&&me.recast||i===2&&me.tag)
 const rec=!me.m&&nqAgain(me,i)
 if(!me.m&&[1,2,4].includes(i)){
  const cell=rec?{grab:175,warp:199,storm:214}[rec]:i===4?143:i===1?(me.form?186:109):(me.form?206:120)
  g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();disc(x,y,r,'#142335');nqTile(cell,x,y,r*2.6);g.restore();arc(x,y,r,rec?'#63ffdb':me.form?'#ed91ff':'#ffda76',4)
 }else if(i<=4)badge(me.m,me.m===5&&me.light&&(i===1||i===2)?5+i:again?(i===1?4:8):sky&&i===1?6:sky&&i===2?7:i+1,x,y,r)
 else {disc(x,y,r,'#152537cc','#ade3ff');text('»',x,y-4,54,'#ffda62')}
 let cool=i===5?(me.dashCount?0:me.dashTimer):i<5?me.cd[i]:0
 if(me.m===6&&(i===1&&frame<me.freeOne||i===2&&frame<me.freeDash))cool=0
 if(sky&&(i===1||i===2))cool=me['air'+i]
 if(berryMode&&i===3)cool=sky||me.stock?0:me.reload
 if(me.m===9&&me.n===i&&(i===1||i===2)&&!me.second&&me.t>=10){cool=0;arc(x,y,r+6,ripe(me)?"#ffec45":"#ffffff",6)}
 if(rec||again||i===3&&me.extra||i===2&&me.seal)cool=0
 if(berryMode&&i===3&&!sky){disc(x+43,y-40,22,'#911137','#ffceb3');text(me.stock,x+43,y-40,24);if(me.reload)arc(x,y,r+5,'#ffc246',5,-1.57,4.71-me.reload/(me.m===4?720:600)*6.28)}
 if(again)text(((i===1?me.recast:me.tag)/60).toFixed(1),x,y-33,21)
 for(const finger of held.values())if(finger===i){arc(x,y,r+3,'#fff7be',5);break}
 const ready41=usable41(me,i,cool,again||rec||i===2&&me.seal||i===3&&me.extra)
 if(i>0)edge41(x,y,r,ready41,i===4&&(ready41||me.r<100&&!rec))
 if(i===3&&sky)text('↓',x,y,40)
 if(cool)text(Math.ceil(cool/60),x,y,30)
 if(i===5){
 if(me.dashTimer)arc(x,y,r+4,'#51ffdc',5,-Math.PI/2,Math.PI*(1.5-2*me.dashTimer/55))
 disc(x+40,y-36,21,me.dashCount?'#085064':'#66293a','#d3f9ff',2);text(me.dashCount,x+40,y-36,25)
 }
 if(ready41&&(me.m===6&&(i===1&&frame<me.freeOne||i===2&&(frame<me.freeDash||me.windowM))||me.m===5&&i===3&&goldWindow(me)||again||i===2&&me.seal||i===3&&me.buff||next(me)===i||i===3&&me.extra )&&i!==4)arc(x,y,r+8,'#95ffda',5)
 g.restore()
 })
 if(teams&&delay&&mode==='play')banner43()
 if(mode!=='play'){
 g.fillStyle='#05091cb8';g.fillRect(0,0,1600,900);panel(460,151,680,658,'#101829f5',34)
 text(mode==='end'?result:'Tạm dừng',800,218,51,'#ffe0a2')
 text(P[0].m===11?'S1 PHI LÔI (+A 3 KUNAI)  •  S2 RASENGAN (ẤN BIẾN)  •  S3 PHẢN ĐÒN':P[0].m===10?'S1 XOAY CHÙY  •  S2 NHẢY ĐẬP CẢNH BÁO  •  S3 THIẾT ĐẦU':P[0].m===9?'S1 / S2 BẤM LẠI KHI LÓE  •  S3 ĐIỀU HƯỚNG':P[0].m===8?'S1 + A TỎA  •  CẦN NGẮM S2  •  S3 → A':P[0].m===7?'S1 ↔ S2  •  A NỐI CHIÊU  •  S3 PHẢN ĐÒN':!P[0].m?'2 ĐÒN ĐỔI DẠNG  •  S1 / S2 BẤM LẠI KHI SÁNG':P[0].m===6?'S2 → A  •  S2 → S1  •  100 Ý GIỮ S2  •  4 ĐIỂM ULT':P[0].m===5?'T ĐỔI KIẾM   •   GIỮ S1 KHI DÙNG QUANG KIẾM':P[0].m===4?'A → A → A   •   S1 → BAY   •   S3 × 2':P[0].m===3?'S1 → BAY   •   S3 × 2   •   S2 trên không → DỊCH':P[0].m===2?'Quýt  ·  S2 → Ấn    /    S3 → giữ A':P[0].m?'Ma Bá  ·  2 1 3 3 R':'Ngũ Quả  ·  A A 1 2 3 R',800,282,23)
 ;[mode==='end'?'Đấu lại':'Tiếp tục',teams?'Chọn lại đội': 'Đổi cặp  ›  '+pairs[(pair+1)%pairs.length].map(i=>names[i].split(' ')[0]).join(' vs '),bot?'Chuyển sang bia tập':'Bật đối thủ máy','Đấu lại từ đầu','Toàn màn hình','Về sảnh'].forEach((s,i)=>{panel(535,320+i*78,530,63,i?'#2a3a55':'#167466');text(s,800,352+i*78,27)})
 }}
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
 await portrait.decode();document.querySelector('p').hidden=true;drawDraft();requestAnimationFrame(loop)
}
boot43().catch(()=>document.querySelector('p').textContent='Không tải được ảnh đội hình.')
