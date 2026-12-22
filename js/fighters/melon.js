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
