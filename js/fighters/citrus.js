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
