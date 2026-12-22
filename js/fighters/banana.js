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

