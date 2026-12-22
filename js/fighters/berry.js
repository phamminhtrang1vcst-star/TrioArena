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
