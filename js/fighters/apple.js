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

