const PEACH_FOOT=[0.939, 0.937, 0.926, 0.913, 0.892, 0.899, 0.892, 0.86, 0.939, 0.939, 0.944, 0.913, 0.892, 0.902, 0.894, 0.942]

function peachLink(a,i){
 return a.m===14&&(i===1||i===2)&&a.chakra>=1&&(a.n===0&&a.t>=a.pre||(a.n===1||a.n===2)&&(a.t>=a.len-10||a.n!==i&&a.t>=10&&a.variant==="s"+a.n+"0"))
}
function peachAct(a,i){
 if(i===7&&a.n<0){a.jump=46;return}
 if(![0,1,2,4].includes(i))return
 const skill=i===1||i===2
 if(a.n>=0&&!peachLink(a,i))return
 if(skill&&!(a.chakra>=1)||i===4&&a.r<100)return
 if(i===0&&frame-a.last<46&&a.chain<6&&dist(a)<340)a.f=Math.sign(other(a).x-a.x)||a.f;else if((online||!a.i)&&axisX())a.f=Math.sign(axisX())
 if(skill){
  if(a.n===3-i&&a.variant==='s'+a.n+'0')a.stage[i]=2
  if(!(frame<a.window))a.stage=[0,0,0]
  a.variant='s'+i+a.stage[i];a.stage[i]=(a.stage[i]+1)%3;a.chakra--;a.window=frame+150
  a.len=[0,[28,32,42],[30,32,48]][i][+a.variant[2]]
  a.last=-100;playSFX(a,i===1?'cast':'dash')
 }else if(i===4){
  a.special=a.peachBits===15;a.peachBits=0;a.variant='ultimate';a.len=80;a.r=0;a.inv=Math.max(a.inv,76);a.last=-100;playSFX(a,'cast',1)
 }else{
  a.variant='basic';a.chain=frame-a.last<46?a.chain%6+1:1;a.last=frame
  a.pre=[0,5,6,7,7,8,10][a.chain];a.len=[0,16,18,20,20,22,30][a.chain]
 }
 a.t=0;a.n=i;a.queue=-1;a.hit=a.confirm=false;a.follow=0
}
function peachFx(a,kind,x,y,size){if(kind==='ghost')return
 const id=kind==='burst'?3:kind==='arrow'||a.variant==='s11'?1:a.n===2||kind==='wing'?2:0
 a.fx.push({kind:id,x,y:ground(a)-y,f:a.f,at:frame,size})}
function peachHit(a,d,reach,cc,up=0,back=-120){
 const b=other(a),dx=a.f*(b.x-a.x)
 if(dx<back||dx>reach||Math.abs(a.depth-b.depth)>=110||height(b)>=300)return false
 if(!resolve(a,d,cc,a.n?6:8))return false
 const bit={s11:1,s12:2,s21:4,s22:8}[a.variant]
 if(bit)a.peachBits=(a.peachBits||0)|bit
 a.hit=true
 if(up){b.bind=b.bounce=0;b.fly=b.stun=up;b.throwTicks=8;b.throwDir=a.f}
 return true
}
// Thuấn thân tới cách địch 90px; side=1 là trước mặt địch, -1 là sau lưng.
function peachBlink(a,side){
 const b=other(a)
 if(Math.abs(b.depth-a.depth)>=110||Math.abs(b.x-a.x)>700)return
 peachFx(a,'ghost',a.x,0,1)
 a.x=Math.max(-565,Math.min(2130,b.x-a.f*side*90));a.depth=b.depth;a.f=Math.sign(b.x-a.x)||a.f
 playSFX(a,'dash',1)
}
function peachStep(a){
 const b=other(a),{variant:v,t,f}=a
 if(v==='basic'){
  const j=a.chain
  if(j===3&&t===2)peachBlink(a,-1)
  else if(t<=a.pre)advance(a,12,140)
  if(t===a.pre){
   peachFx(a,'slash',a.x+a.f*100,110,j===6?360:240)
   if(peachHit(a,[0,62,68,76,82,92,140][j],j===6?340:270,j===6?26:a.len-a.pre+14,j===4?36:j===5?34:0)&&j===6)floorHit(b)
  }
 }else if(v==='s10'){
  if(t===10){peachFx(a,'wing',a.x+f*140,120,420);peachHit(a,170,380,20,30)}
 }else if(v==='s11'){
  if(t===8||t===14||t===20){peachFx(a,'slash',a.x+f*130,70,300);if(peachHit(a,60,300,20)){b.x=a.x+a.f*130;if(t===20)floorHit(b)}}
 }else if(v==='s12'){
  if(t>=8&&t<=32&&t%4===0){peachFx(a,'arrow',a.x+f*(200+t*14),120,200);peachHit(a,34,760,12,0,0)}
 }else if(v==='s20'){
  if(t<=8)a.x+=f*30
  if(t===10||t===16||t===22){peachFx(a,'slash',a.x+a.f*80,110,280);peachHit(a,62,280,18,0,-200)}
 }else if(v==='s21'){
  if(t===3)peachBlink(a,1)
  
  if(t===8||t===16||t===24){peachFx(a,'slash',a.x+a.f*90,110,300);peachHit(a,68,290,18,t===24?28:0)}
 }else if(v==='s22'){
  if(t<=28&&Math.abs(b.x-a.x)<360&&Math.abs(b.depth-a.depth)<110&&defense(b)!==4)b.x+=(a.x+f*100-b.x)*.12
  if(t===4||t===12||t===20||t===28){peachFx(a,'slash',a.x+a.f*80,190,300);peachHit(a,45,260,16,20)}
  if(t===40){peachFx(a,'burst',a.x+a.f*90,30,360);if(peachHit(a,110,280,26))floorHit(b)}
 }else if(v==='ultimate'){
  if(t>=4&&t<=40&&t%9===4){peachBlink(a,t%18===4?1:-1);peachFx(a,'slash',a.x+a.f*90,120,330);peachHit(a,60,340,30,14)}
  if(t===48)peachFx(a,'wing',a.x,220,700)
  if(t===64){
   peachFx(a,'burst',a.x+a.f*120,200,640)
   if(Math.abs(b.x-a.x)<420&&Math.abs(a.depth-b.depth)<140&&resolve(a,a.special?660:520,34,0)){a.hit=true;floorHit(b);b.x+=a.f*80}
   hitShake(2,a.f)
  }
 }
}
function peachTick(a){
 if(a.chakra===undefined){a.chakra=3;a.stage=[0,0,0];a.window=0;a.regen=0}
 if(a.chakra<3&&++a.regen>=180){a.chakra++;a.regen=0}
 a.fx=a.fx.filter(e=>frame-e.at<28)
}
function peachDraw(a){
 const im=(imgs[peachBase+1]&&imgs[peachBase+1].naturalWidth)?imgs[peachBase+1]:spr15
 if(!im||!im.naturalWidth)return
 const {n,t}=a
 // Mapping 16 frames (4x4): 0-1 idle, 2-3 run, 4-7 basic, 8-9 S1, 10-12 S2, 13 Ult, 14 hurt, 15 prone
 let j=0
 if(a.prone)j=15
 else if(a.stun||a.fly||a.bounce)j=14
 else if(n===0)j=4+((Math.max(1,a.chain||1)-1)%4)
 else if(n===1)j=t<10?8:9
 else if(n===2)j=a.variant==='s22'&&t>20?12:(t<14?10:11)
 else if(n===4)j=t<55?13:12
 else if(a.walk||n===8)j=2+(Math.floor(frame/7)%2)
 else j=Math.floor(frame/18)%2
 const cw=im.naturalWidth/4,ch=im.naturalHeight/4
 const dw=218,dh=245,fy=PEACH_FOOT[j]||0.94
 g.save();g.translate(a.x,floor-height(a));g.scale(j===5?-a.f:a.f,1)
 if(j<=1)g.scale(1,1+.014*Math.sin(frame*.11))
 if(j===2||j===3)g.translate(0,-4*Math.abs(Math.sin(frame*.38)))
 const tile=x=>g.drawImage(im,(j%4)*cw,Math.floor(j/4)*ch,cw,ch,x-dw*.5,-dh*fy,dw,dh)
 if(n===2||n===8||n===4&&t<20){g.globalAlpha=.2;tile(-92);g.globalAlpha=.42;tile(-46);g.globalAlpha=1}
 tile(0);g.restore()
}

function peachFX(a){
 if(a.n===4&&a.t<74){g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=a.special?'#3b040c66':'#06291a66';g.fillRect(0,0,c.width,c.height);g.restore()}
 const im=(imgs[peachBase+2]&&imgs[peachBase+2].naturalWidth)?imgs[peachBase+2]:fx15
 if(!im||!im.naturalWidth||!a.fx)return
 const cw=im.naturalWidth/2,ch=im.naturalHeight/2
 for(const e of a.fx){
  const life=e.kind===3?28:e.kind===1?22:18,u=(frame-e.at)/life
  if(u<0||u>=1)continue
  const w=e.size*(e.kind===3?.75+.45*u:.85+.32*u),h=w*(ch/cw)
  g.save();g.translate(e.x,e.y);g.scale(e.f,1);g.globalCompositeOperation='screen';g.globalAlpha=Math.min(1,(1-u)*1.35)
  g.drawImage(im,(e.kind%2)*cw,Math.floor(e.kind/2)*ch,cw,ch,-w/2,-h/2,w,h)
  g.restore()
 }
}
