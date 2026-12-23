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
 const tile=x=>g.drawImage(im,j%4*w,Math.floor(j/4)*h,w,h,x-95.5,-189,191,191)
 if(n===1&&!a.plumS1Alt&&t>=5&&t<=31||n===2&&t>=3&&t<=20||n===3&&a.plumCounter&&t<=45||n===4&&t>=10&&t<=38){
  g.save();g.globalAlpha=.28;tile(-110);g.globalAlpha=.52;tile(-55);g.restore()
 }
 tile(0);g.restore()
}



