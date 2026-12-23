// Nho Tia Chớp (ID 13) — 60fps engine implementation matching TrioArena V51 combat API.
function grapeLink(a,i){
 if(!a||a.m!==13)return false
 // S2 -> S1: blink-dash forward then snap back while casting S2 (or brief grace window).
 if(i===1)return (a.grapeS2Until>frame||a.n===2&&a.t>=6)&&!a.grapeBlinkUsed&&(a.n<0||a.n===2&&a.t>=6)
 // Ult -> S2 follow-up right after the thunder sphere burst.
 if(i===2)return a.grapeUltFollow>frame&&!a.cd[2]&&(a.n<0||a.n===4&&a.t>=62)
 return false
}
function grapeAct(a,i){
 if(i===7&&a.n<0){a.jump=46;return}
 if(i===3||i<0||i>4)return
 const link=grapeLink(a,i)
 if(!link&&(a.n>=0||a.cd[i]||i===4&&a.r<100))return
 if(link&&axisX()&&(!a.i||online))a.f=Math.sign(axisX())
 const v=link?(i===1?'blinkBack':'storm'):['basic','pierce','storm','','ultimate'][i]
 a.variant=v;a.t=0;a.n=i;a.queue=-1;a.hit=a.confirm=false;a.follow=0
 if(v==='basic'){
  a.chain=frame-a.last<46?a.chain%5+1:1;a.last=frame
  a.pre=[0,5,6,6,7,9][a.chain];a.len=[0,16,18,19,21,28][a.chain]
  a.grapeS2Until=0;a.grapeUltFollow=0
 }else if(v==='pierce'){
  a.last=-100;a.len=26;a.cd[1]=390;a.inv=Math.max(a.inv,18);a.grapeS2Until=0;a.grapeUltFollow=0
  playSFX(a,'dash')
 }else if(v==='blinkBack'){
  a.last=-100;a.len=24;a.cd[1]=300;a.inv=Math.max(a.inv,18)
  a.grapeHomeX=a.x;a.grapeS2Until=0;a.grapeBlinkUsed=true;a.grapeUltFollow=0
  playSFX(a,'dash',1)
 }else if(v==='storm'){
  a.last=-100;a.len=32;a.cd[2]=450
  a.grapeS2Until=frame+48;a.grapeBlinkUsed=false;a.grapeUltFollow=0
  playSFX(a,'cast')
 }else{
  a.last=-100;a.len=70;a.r=0;a.inv=Math.max(a.inv,66)
  a.grapeS2Until=0;a.grapeBlinkUsed=false;a.grapeUltFollow=0
  playSFX(a,'cast',1)
 }
}
function grapeHit(a,d,r=320,up=0,cc=12,frontMin=-60,lane=82){
 const b=other(a),dx=a.f*(b.x-a.x)
 if(dx<frontMin||dx>r||Math.abs(a.depth-b.depth)>=lane||height(b)>=290)return false
 if(!resolve(a,d,cc,a.n===4?0:a.n?10:6))return false
 a.hit=true
 if(up){b.bind=b.bounce=0;b.fly=b.stun=up;b.throwTicks=8;b.throwDir=a.f}
 return true
}
function grapeStep(a){
 const b=other(a),{variant:v,t,f,chain:j}=a
 if(v==='basic'){
  if(t<=a.pre)advance(a,j===5?18:11,148)
  if(t===a.pre){
   const reach=j===5?350:j>=3?305:278
   a.fx.push({kind:0,x:a.x+f*115,y:ground(a)-108,f,at:frame,size:j===5?370:280})
   grapeHit(a,[0,68,76,84,96,155][j],reach,j===5?40:0,j===5?16:9)
  }
 }else if(v==='pierce'){
  if(t>=2&&t<=15)a.x+=f*36
  if(t===4)a.fx.push({kind:1,x:a.x+f*130,y:ground(a)-104,f,at:frame,size:400})
  if(t===9)grapeHit(a,225,360,22,15,-180,88)
 }else if(v==='blinkBack'){
  if(t<=9)a.x+=f*32
  if(t===3)a.fx.push({kind:1,x:a.x+f*120,y:ground(a)-104,f,at:frame,size:360})
  if(t===10){
   grapeHit(a,215,340,26,18,-220,88)
   a.fx.push({kind:0,x:a.x+f*90,y:ground(a)-110,f,at:frame,size:300})
  }
  if(t===18){
   a.fx.push({kind:0,x:a.x,y:ground(a)-100,f:-f,at:frame,size:240})
   a.x=a.grapeHomeX;playSFX(a,'dash',2)
  }
 }else if(v==='storm'){
  if(t===9||t===15||t===21){
   const offset=[165,300,435][(t-9)/6]
   const bx=Math.max(-565,Math.min(2130,a.x+f*offset))
   a.fx.push({kind:2,x:bx,y:ground(a)-140,f,at:frame,size:300})
   if(Math.abs(b.x-bx)<118&&Math.abs(a.depth-b.depth)<92&&height(b)<320){
    if(resolve(a,130,18,12)){a.hit=true;if(t===21){b.bind=b.bounce=0;b.fly=b.stun=34;b.throwTicks=6;b.throwDir=f}}
   }
   playSFX(a,'heavy',t/6)
  }
 }else if(v==='ultimate'){
  if(t===1)a.grapeUltGoal=Math.abs(b.x-a.x)<=640?b.x-f*110:a.x+f*320
  if(t<=10){
   const goal=a.grapeUltGoal??(a.x+f*320),stepX=Math.sign(goal-a.x)*Math.min(44,Math.abs(goal-a.x))
   if(Math.abs(a.depth-b.depth)>8&&Math.abs(b.x-a.x)<=640)a.depth+=Math.sign(b.depth-a.depth)*Math.min(18,Math.abs(b.depth-a.depth))
   a.x+=stepX
  }
  if(t===8)a.fx.push({kind:1,x:a.x+f*90,y:ground(a)-105,f,at:frame,size:440})
  if(t===14)grapeHit(a,160,340,0,26,-160,120)
  if(t===32){
   a.fx.push({kind:2,x:a.x+f*40,y:ground(a)-130,f,at:frame,size:360})
   grapeHit(a,220,330,0,30,-220,125)
  }
  if(t===62){
   a.fx.push({kind:3,x:a.x,y:ground(a)-110,f,at:frame,size:640})
   if(Math.abs(b.x-a.x)<360&&Math.abs(a.depth-b.depth)<130&&height(b)<320){
    if(resolve(a,560,32,0)){a.hit=true;floorHit(b);b.x+=f*85}
   }
   // Allow immediate S2 follow-up right after the thunder sphere burst.
   a.cd[2]=0;a.grapeUltFollow=frame+55;a.grapeBlinkUsed=false
   hitShake(2,f)
  }
 }
}
function grapeTick(a){
 a.fx=a.fx.filter(e=>frame-e.at<(e.kind===3?26:e.kind===2?22:14))
}
function grapeDraw(a){
 const {n,t,variant:v}=a
 let j=a.prone||a.stun||a.fly||a.bounce?7:a.jump?4:a.walk||n===8?1:0
 if(n===0)j=a.chain%2?2:3
 else if(n===1)j=v==='blinkBack'&&t>17?0:4
 else if(n===2)j=5
 else if(n===4)j=t<15?4:6
 const im=imgs[68],cw=im.width/4,ch=im.height/2
 // Calibrated so body stands ~182px tall with feet flush on floor (matching Dâu & Mận).
 const dw=218,dh=245,foot=[.95,.975,.947,.95,.886,.937,.937,.921][j]
 g.save();g.translate(a.x,floor-height(a));g.scale(a.f,1)
 if(a.prone){g.translate(-86,-42);g.rotate(1.48)}
 if(!j)g.scale(1,1+.014*Math.sin(frame*.11))
 if(j===1)g.translate(0,-5*Math.abs(Math.sin(frame*.39)))
 const tile=x=>g.drawImage(im,j%4*cw,Math.floor(j/4)*ch,cw,ch,x-dw*.5,-dh*foot[j],dw,dh)
 if(n===1||n===4&&t<16){g.globalAlpha=.2;tile(-96);g.globalAlpha=.4;tile(-48);g.globalAlpha=1}
 tile(0);g.restore()
}
function grapeFX(a){
 if(a.n===4&&a.t<64){g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='#19073466';g.fillRect(0,0,c.width,c.height);g.restore()}
 const im=imgs[69]
 if(!im)return
 const cw=im.width/2,ch=im.height/2
 for(const e of a.fx){
  const life=e.kind===3?26:e.kind===2?22:14,u=(frame-e.at)/life
  if(u>=1)continue
  const w=e.size*(e.kind===3?.75+.45*u:e.kind===2?.88+.2*u:.8+.4*u),h=w*(ch/cw)
  g.save();g.translate(e.x,e.y);g.scale(e.f,1);g.globalCompositeOperation='screen';g.globalAlpha=Math.min(1,(1-u)*1.35)
  g.drawImage(im,(e.kind%2)*cw,Math.floor(e.kind/2)*ch,cw,ch,-w/2,-h/2,w,h)
  g.restore()
 }
}
