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
