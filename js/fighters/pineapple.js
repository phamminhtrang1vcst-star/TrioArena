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
