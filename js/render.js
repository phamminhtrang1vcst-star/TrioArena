function arc(X,Y,R,C,B=4,a=0,b=6.29){g.strokeStyle=C;g.lineWidth=B;g.beginPath();g.arc(X,Y,R,a,b);g.stroke()}
function line(X,Y,U,V,C,B){g.strokeStyle=C;g.lineWidth=B;g.beginPath();g.moveTo(X,Y);g.lineTo(U,V);g.stroke()}
function glow(X,Y,R,C){
 if(!(R>0))return
 let t=halos.get(C)
 if(!t){
 t=surface(96,96);let ctx=t.getContext('2d'),a=ctx.createRadialGradient(48,48,0,48,48,48)
 a.addColorStop(0,'white');a.addColorStop(.27,C);a.addColorStop(1,C+'00')
 ctx.fillStyle=a;ctx.fillRect(0,0,96,96)
 if(halos.size<64)halos.set(C,t)
 }
 g.drawImage(t,X-R,Y-R,R*2,R*2)
}
const halo=glow
function lightning(x,y,X,Y,r=12){
 let seed=Math.floor(time*19)+x+y
 g.save();g.beginPath();g.moveTo(x,y)
 for(let i=1,N=lite?7:11;i<=N;i++){let p=i/N,a=i===N?0:r*Math.sin(i*713+seed*53);g.lineTo(x+(X-x)*p+a,y+(Y-y)*p+a*.74)}
 for(let [b,C] of [[7,'#8514ff55'],[3,'#b444ff'],[1.3,'#fff3ff']]){g.strokeStyle=C;g.lineWidth=b;g.stroke()}g.restore()
}
function dust(x,y,p){
 if(p<0||p>1)return
 g.save();g.globalAlpha=1-p
 for(let i=0;i<29;i++){let dx=Math.sin(i*41)*p*235,dy=p*(340*p-155-213*Math.abs(Math.sin(i*11)))
 g.save();g.translate(x+dx,y+dy);g.rotate(i+p*8);g.fillStyle=i%3?'#3c3045':'#ff9557';g.strokeStyle='#170e22';g.lineWidth=2;g.beginPath();g.moveTo(-4,-4);g.lineTo(2,-7-i%6);g.lineTo(6,3);g.lineTo(0,6);g.closePath();g.fill();g.stroke();g.restore()}g.restore()
}
// Sheet numbers 1–11, 13–19, then two separate FX sheets. Sheet 12 is reserved.
const nqNames={orb:'Pháp Trận Âm Dương',grab:'Song Chấn',rift:'Phá Toái Không Gian',swords:'Tam Kiếm Trận',warp:'Dịch Chuyển Trảm',dive:'Không Kích',storm:'Liên Hoàn Quyền',nova:'Galaxy Impact'}
function nqTile(id,x,y,size,flip=1,feet=false){
 const sheet=Math.floor(id/12),cell=id%12
 g.save();g.translate(x,y);g.scale(flip,1)
 // Exclude the one-pixel separators and bilinear sampling bleed from Galaxy Impact.
 const pad=sheet===19?2:0
 g.drawImage(imgs[34+sheet],cell%4*288+pad,Math.floor(cell/4)*288+pad,288-2*pad,288-2*pad,-size/2,feet?-size*280/288:-size/2,size,size)
 g.restore()
}
function nqAgain(a,n){
 if(a.n===2&&a.move==='swords'&&a.t<32)return ''
 if(!a.form&&n===1&&a.orbUntil>frame)return 'grab'
 if(a.form&&n===2&&a.stormUntil>frame)return 'storm'
 if(!a.form&&n===2&&a.blades.some(o=>o.end>frame))return 'warp'
 return ''
}
function nqAct(a,n){
 const b=other(a),again=nqAgain(a,n)
 if(a.n>=0&&!(again&&a.n===n&&a.t>=(a.move==="swords"?32:12)))return
 if(!again&&(a.cd[n]||n===4&&a.r<100))return
 const k=again||(n===1?a.form?'rift':'orb':n===2?a.form?'dive':'swords':'nova')
 a.move=k;a.n=n;a.t=0;a.queue=-1;a.hit=a.confirm=false
 a.len={orb:36,grab:84,rift:36,swords:42,warp:36,dive:20,storm:72,nova:78}[k]
 if(!again)a.cd[n]=[0,600,720,0,0][n]
 if(k==='nova')a.r=0
 if(k==='grab'||k==='storm'){
  a.orbUntil=k==='grab'?0:a.orbUntil
  if(k==='storm')a.stormUntil=0
  a.f=Math.sign(b.x-a.x)||a.f
 }
 if(k==='warp'){
  const cost=o=>Math.hypot(o.x-b.x,o.depth-b.depth)
  a.pick=a.blades.filter(o=>o.end>frame).sort((x,y)=>cost(x)-cost(y))[0]
  a.blades=[]
 }
}
function nqShots(a){
 const b=other(a)
 a.blades=a.blades.filter(q=>q.end>frame)
 a.shots=a.shots.filter(q=>{
  q.age++
  if(q.burst)return ++q.burst<13
  q.x+=q.f*(q.orb?24:33)
  const contact=Math.abs(b.x-q.x)<(q.orb?89:62)&&Math.abs(q.depth-b.depth)<=45&&height(b)<215&&!b.inv
  if(q.orb){
   if(contact){
    if(resolve(a,175,24,20,1))a.orbUntil=frame+150
    q.burst=1;freeze=2
   }
   return q.age<70&&q.x>-700&&q.x<2270
  }
  if(contact||q.age>=20||q.x<=-565||q.x>=2130){
   if(contact)resolve(a,54,13,7,2)
   a.blades.push({x:Math.max(-565,Math.min(2130,q.x)),depth:q.depth,end:frame+228})
   return false
  }
  return true
 })
}
function nqStep(a){
 const {t,n,f,move:k}=a,b=other(a)
 const near=r=>same(a,b)&&front(a,b)&&dist(a)<r&&height(b)<245
 if(n===0){
  if(a.chain===4&&t<=6)advance(a,10,160)
  if(t===a.pre){
   if(a.chain===5)a.beats=0
   else if(++a.beats===2){a.beats=0;a.form^=1;a.shift=frame
    for(const i of [1,2]){
     const remaining=a.cd[i]
     a.cd[i]=a.reserveCD[i]
     a.reserveCD[i]=remaining
    }}
   if(near(250)&&resolve(a,78+6*a.chain,15,20,0)){
    a.hit=true;freeze=a.chain>=4?2:1
    if(a.chain===4&&!b.prone)b.fly=b.stun=32
    
   }
  }
  return
 }
 if(n===3){if(t===16)impact(a);return}
 if(k==='orb'&&t===17||k==='swords'&&[14,23,32].includes(t)){
  a.shots.push({x:a.x+90*f,f,depth:a.depth,orb:k==='orb',age:0});playSFX(a,'cast')
 }
 if(k==='grab'){
  if(t<=8){a.depth+=(b.depth-a.depth)/(9-t);a.x+=(b.x-f*155-a.x)/(9-t)}
  if(t===9&&near(236)&&resolve(a,45,62,4,1)){b.bind=62;b.fly=0;a.hit=true}
  if(a.hit&&b.bind){
   b.x=a.x+155*f
   if(t===27||t===51){resolve(a,87,18,3,1);freeze=4;b.land=16}
   if(t===68){
    b.bind=0
    if(resolve(a,90,29,4,1)){b.throwTicks=15;b.throwDir=f;b.fly=28;freeze=3}
   }
  }
 }
 if(k==='rift'&&t===17&&same(a,b)&&dist(a)<375&&height(b)<230&&resolve(a,275,24,22,1)){
  b.x+=(Math.sign(b.x-a.x)||f)*218;freeze=3
 }
 if(k==='warp'){
  if(t===9){a.x=a.pick.x;a.depth=a.pick.depth;a.f=Math.sign(b.x-a.x)||f;playSFX(a,'dash')}
  if(t===23&&near(300)&&resolve(a,188,28,12,2))b.fly=27
 }
 if(k==='dive'){
  if(t<=12)advance(a,33,158)
  if(t===12&&near(246)&&resolve(a,176,24,18,2)){b.x+=f*98;a.stormUntil=frame+150}
 }
 if(k==='storm'){
  if(t===14&&resolve(a,58,50,4,2)){b.bind=50;b.fly=0;a.hit=true;a.x=b.x-f*159;a.depth=b.depth}
  if(a.hit&&b.bind&&[28,35,42,49,56,62].includes(t)){
   const final=t===62
   if(final)b.bind=0
   if(resolve(a,final?115:27,12,2,2)){
    freeze=final?4:1;
    if(final){b.x+=f*145;b.fly=28}
   }
  }
 }
 if(k==='nova'){
  if(t>34&&t<=45)a.x+=f*21
  if(t===46){freeze=3
   if(same(a,b)&&Math.abs(b.x-a.x-f*80)<390&&height(b)<300)resolve(a,920,46,0,4)
  }
 }
}
function nqFrame(a){
 const {n,t,move:k}=a
 const seq=(first,count,u=t/a.len)=>first+Math.max(0,Math.min(count-1,Math.floor(count*u)))
 if(!a.hp)return 55
 if(mode==="end"&&a.hp>other(a).hp)return 156+Math.min(5,Math.floor((a.winTick||0)/5))
 if(a.prone)return a.prone>44?seq(51,5,(60-a.prone)/16):a.prone>21?55:seq(56,6,(21-a.prone)/21)
 if(a.fly||a.bounce||a.fall)return a.fall?54:a.fly>18?50:a.fly>10?51:53
 if(a.stun||a.bind)return seq(44,6,(frame-a.lastHit)/15)
 if(n===8)return seq(36,8)
 if(a.jump)return seq(24,12,(46-a.jump)/46)
 if(n===0)return seq([0,68,74,80,88,96][a.chain],[0,6,6,8,8,10][a.chain],t<=a.pre?.52*t/a.pre:.52+.48*(t-a.pre)/(a.len-a.pre))
 if(n===1||n===2||n===4){
  if(k==='nova')return seq(132,24)
  if(k==='grab')return 168+[4,9,16,27,34,43,51,58,68,73,78,84].findIndex(end=>t<end)
  if(k==='storm'){
   if(t<28)return 208+Math.floor(t/7)
   if(t<62)return 212+Math.floor((t-28)/7)%2
   return t<68?214:215
  }
  return seq(...({orb:[106,12],grab:[168,12],rift:[180,12],swords:[118,14],warp:[192,12],dive:[204,4],storm:[208,8]})[k])
 }
 if(a.smoke)return seq(62,6,(25-a.smoke)/25)
 if(a.safe)return seq(162,2,(frame%12)/12)
 if(!a.walk&&frame-a.shift<12)return seq(164,4,(frame-a.shift)/12)
 if(a.walk)return Math.abs(a.walk)<.7||a.walkZ&&(a.i||!axisX())?8+Math.floor(frame/5)%8:16+Math.floor(frame/3)%8
 return Math.floor(frame/7)%8
}
function hero(a){
 if(a.n===3&&!a.stun)return oldHero(a)
 const y=floor-height(a)
 nqTile(nqFrame(a),a.x,y,330,a.f,true)
 if(a.n<0&&!a.stun&&!a.prone&&!a.jump&&!a.fly&&!a.walk&&!a.smoke&&a.hp){
  g.save();g.translate(a.x,y);g.scale(a.f,1)
  if(a.form){for(let x of [-65,86])lightning(x-13,-175,x+20,-137,5)}
  else arc(-64,-158,26,'#ffe18aaa',3,frame*.06,frame*.06+5)
  g.restore()
 }
 if(frame-a.shift<14)arc(a.x,y-140,38+9*(frame-a.shift),'#ffeb8a99',4)
 if(a.n===1&&a.move==='orb'&&a.t>=6&&a.t<17)nqTile(216+Math.floor((a.t-6)/3),a.x+a.f*111,y-180,94,a.f)
 if(a.n===4&&a.t>=40&&a.t<76)nqTile(228+Math.floor((a.t-40)/3),a.x+a.f*80,floor,645,a.f,true)
}
function nqFX(a){
 const b=other(a)
 if(a.n===2&&a.move==='storm'&&a.t>=6&&a.t<63){
  g.save();g.translate(b.x,b.depth);g.scale(1,.26)
  arc(0,0,119,'#ff561c',6);arc(0,0,93,'#ffe58c',4);g.restore()
  if(a.hit&&b.bind){
   lightning(b.x,b.depth-395,b.x,b.depth,19)
   for(let i=0;i<15;i++)arc(b.x+69*Math.sin(i*.52),b.depth-22-13*i,10,'#ffb46b',4)
  }
 }
 if(a.n===1&&a.move==='rift'&&a.t>=13&&a.t<=24)
 for(const side of [-1,1])lightning(a.x+side*90,a.depth-165,a.x+side*326,a.depth-145,18)

 for(let q of a.shots){
  if(q.orb)nqTile(q.burst?224+Math.floor(q.burst/3.3):220+Math.floor(q.age/3)%4,q.x,q.depth-146,q.burst?265:168,q.f)
  else nqSword(q.x,q.depth-120,q.f*1.57)
 }
 for(let q of a.blades){
  nqSword(q.x,q.depth-60,0)
  arc(q.x,q.depth-118,20,'#95ffc8',3,-1.57,-1.57+6.28*(q.end-frame)/228)
 }
}
function nqSword(x,y,r){
 g.save();g.translate(x,y);g.rotate(-r)
 line(0,-64,0,56,'#e6ac37',14);line(0,-35,0,55,'#81ffb3',8);line(-21,-36,21,-36,'#ffe78b',7)
 g.restore()
}

function oldHero(a){
 const b=other(a),tick=frame,bind=b.bind,slow=b.slow,y=b.x,base=floor,hit=a.hit,combo=a.chain,perfect=a.power,assets=[imgs[4]],dir=a.f,x=a.x,n=a.jump?7:a.n,p=a.t,B=floor-height(a)-(n===3&&p<16?88*Math.sin(p*Math.PI/16):0),held={has:()=>a.walk}
 if(bind||slow){
 g.save();g.translate(y,base);g.scale(1,.32);g.rotate(tick*.05)
 for(let R of [92,124,148,157])arc(0,0,R,'#ffdf6a')
 g.fillStyle='#ffda47';g.beginPath();g.arc(0,0,88,0,Math.PI);g.arc(-44,0,44,Math.PI,0);g.arc(44,0,44,Math.PI,0,true);g.fill()
 for(let i=0;i<16;i++){g.rotate(Math.PI/8);line(124,0,149,0,'white',4)}
 g.restore()
 for(let i=-2;i<=2;i++){let a=y+i*61;line(a,base,a,base-182,'#ffdb5a66',10);line(a,base,a,base-174,'#fffaac',3);line(a-14,base-140,a+14,base-140,'gold',5)}
 }
 let id=n<0?(held.has(5)||held.has(6)?1+Math.floor(tick/7)%2:0):n===7?3:n===8?4:n===0?4+combo:n===1?p<12?4:!hit?0:p<18?10:11:n===2?12:n===3?p<16?13:14:p<14?0:15
 let bottom=[307,303,303,241,590,606,604,610,932,917,911,931,1246,1246,1231,1234][id]
 g.save();g.translate(x,B);if(n===0)g.rotate(dir*.13*Math.sin((pose(a)-.3)*6));g.scale(dir*1.13,1.13);if(a.stun)g.rotate(-.14);if(!a.hp)g.rotate(-1.4)
 let row=Math.floor(id/4),col=id%4
 g.drawImage(assets[0],314*col,Math.floor(313.5*row),311,311,-143,-(bottom-row*313.5)*.92,286,286)
 let D=hit?Math.max(0,(y-x)*dir):420
 g.globalCompositeOperation='lighter'
 if(n===0&&pose(a)<.8)arc(12,-129,138,['','#ffc732','#f53f38','#80ff32','#c575ff','#ffce62'][combo],9,-1+pose(a),Math.min(2,-.9+pose(a)*5))
 if(n===1&&p<33&&(p<12||hit)){arc(8,-57,146,p<18?'#67ff48':'#b442ff',13,-Math.min(1.95,p*.09),.24)
 if(p>=17)for(let i=0;i<3;i++){let a=50+(p-17)*12,b=-92-(p-17)*(7+2*i);line(a,b,a+58,b-32,'#cb65ff',8);line(a,b,a+58,b-32,'white',2)}}
 if(n===2&&p<27){glow(103,-214,63,'#ffa612');for(let i=-1;i<2;i++)line(95,-210,D+i*49,-Math.max(0,300-p*26),'#ffe361',5)}
 if(n===3&&p<34){if(p<16)glow(33,-238,72,'#ff2820');else{arc(-74,-45,192,'#ff3527',24,-1.6,.23);glow(119,-13,111,'#ff4400');g.scale(1,.27);arc(115,0,(p-15)*16,'#ffcb80',9)}}
 if(n===4&&p<38){
 let colors=['#ffbc23','#ff1b38','#5aff75','#b242ff','#ff9635']
 for(let i=0;i<5;i++){let a=i*1.257+p*.17,R=Math.max(10,146-p*9);glow(R*Math.cos(a),-147+R*Math.sin(a),40,colors[i])}
 glow(0,-147,95,'#ff8e16')
 if(p>=14){let r=perfect?116:57;for(let i=0;i<5;i++){let a=(i-2)*r*.23;line(51,-160,3300,-160+a*2,colors[i]+'99',r*.42)}
 line(63,-160,3300,-160,'#fffbd3',r*.5)
 g.scale(.36,1);for(let i=0;i<7;i++)arc(265+i*443+p*32%443,-160,r*1.15,'#ffcd65',9)}
 }
 g.restore()
}
function dark(a){
 const b=other(a),s=363,w=1600,z=s/w,x=a.x/w,enemy=b.x/w,f=a.f,base=floor,foeY=base-height(b),power=a.power,d=a.walk,air=a.jump?(46-a.jump)/54:-1,dash=a.n===8?a.t/44:-1,atk=a.n===0?a.t/60:-1,k=a.chain-1,skill=a.n>0&&a.n<=5?a.n:0,t=a.t/60,u=a.n===0?pose(a):a.t/21
 let id=a.jump?(a.jump>33?1:2):dash>=0?5:atk>=0?[[8,9],[10,11],[0,12],[10,13],[14,15]][k][u<.3?0:1]:skill?[0,5,7,11,8,t<.37?14:15][skill]:-1
 g.save();g.translate(a.x,base-height(a)-(skill===5&&t<.37?70*Math.sin(t*8.49):0));g.scale(f,1);if(a.stun)g.rotate(-.14);if(!a.hp)g.rotate(-1.4)
function effects(back,id,u){
 const blue='#32bfff',mint='#29ffac',vio='#c25aff',red='#ff4232',gold='#ffac39',white='#ffffff',tau=2*Math.PI
 g.save();g.scale(s/313,s/313);g.globalCompositeOperation='lighter'
 function glow(x,y,r,c,a=1){
 const old=g.globalAlpha;g.globalAlpha=old*a;halo(x,y,r,c);g.globalAlpha=old}
 function line(x,y,X,Y,c,b){g.strokeStyle=c;g.lineWidth=b;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
 function ring(x,y,r,q,c,b){g.strokeStyle=c;g.lineWidth=b;g.beginPath();g.ellipse(x,y,r,q,0,0,tau);g.stroke()}
 function burst(x,y,p,c,N=18){
 if(p<0||p>1)return
 g.save();g.globalAlpha*=1-p;glow(x,y,60,c);for(let i=0;i<N;i++){
 let a=i*2.4,l=16+p*(38+61*(i*7%13)/13),dx=Math.cos(a),dy=Math.sin(a)
 line(x+dx*l,y+dy*l,x+dx*l*1.45,y+dy*l*1.45,i%3?c:white,1+i%3)}
 g.restore()}
 function jet(x,y,angle,len,c){
 g.save();g.translate(x,y);g.rotate(angle);len*=1+.08*Math.sin(time*97+x)
 for(let j=0;j<3;j++){let r=[17,10,5][j],l=len*(1-j*.23),grad=g.createLinearGradient(0,0,l,0);grad.addColorStop(0,j?white:c);grad.addColorStop(.4,j===2?white:c);grad.addColorStop(1,c+'00');g.fillStyle=grad;g.beginPath();g.moveTo(0,-r);g.quadraticCurveTo(l*.37,-r*1.5,l,0);g.quadraticCurveTo(l*.37,r*1.5,0,r);g.fill()}
 for(let i=0;i<10;i++){let t=(time*3+i*.137)%1,v=Math.sin(i*75)*(9+16*t);line(t*len,v,t*len+10,v,c,1.6)}
 glow(0,0,25,c);g.restore()}
 function slash(x,y,r,start,end,c){
 for(let i=0,N=lite?14:26;i<N;i++){let a=start+(end-start)*i/N,b=a+(end-start)/N,t=Math.sin(Math.PI*i/N)
 for(let j=0;j<3;j++){let R=r-j*7;line(x+R*Math.cos(a),y+R*Math.sin(a),x+R*Math.cos(b),y+R*Math.sin(b),j==1?white:c,(j==1?5:13)*t+.5)}}
 }
 if(skill){
 let D=a.hit?Math.max(0,(enemy-x)*f*313/z):420,L=3050
 if(back){
 if(skill===1||skill===4&&t>.55){jet(-65,-180,3.35,210,vio);jet(-69,-115,2.95,160,vio)}
 if(skill===4){g.save();g.globalAlpha=Math.min(.8,t*1.3,(1.26-t)*4);g.drawImage(imgs[2],620,623,634,631,-322,-440+9*Math.sin(time*10),419,417);g.restore()}
 }else{
 if(skill===1){
 glow(18,-198,23,red);glow(45,-192,21,red)
 g.save();g.translate(90,-128);g.rotate(.14)
 for(let i=0;i<10;i++){let p=(i/10+time*2)%1;ring(p*158,0,19*(1-p),61*(1-p),vio,6);ring(p*158,0,15*(1-p),55*(1-p),white,2)}
 lightning(0,-31,158,0);lightning(0,24,158,0);g.restore()
 if(t>.23)burst(D,-112,(t-.23)*6,vio)}
 if(skill===2)for(let X of [-76,63]){
 glow(X,-186,43,vio);let p=Math.min(1,t/.23),a=X+(D-X)*p,b=-186+176*p-65*Math.sin(p*3.14)
 lightning(X,-186,a,b,8);glow(a,b,41,vio);ring(a,b,17,17,white,2)}
 if(skill===3&&t>.07){g.save();g.translate(0,-111);g.scale(1,.35);slash(0,0,225+260*t,-1.6,1.6,red);slash(0,0,205+260*t,-1.5,1.5,vio);g.restore();lightning(96,-170,248,-82);burst(186,-128,(t-.12)*3,red)}
 if(skill===5){
 if(t<.37){glow(-40,-263,58,vio);lightning(-70,-240,85,-321)}
 else{let p=(t-.37)/.3;g.save();g.globalAlpha=1-p*p
 for(let i=0;i<5;i++)slash(-203,-60,366-i*11,-1.25+p*.68,.18,[red,'#680d57',vio,red,'#ff4a54'][i])
 lightning(70,-329,147,-5,22);glow(147,-10,113,red);burst(147,-5,p,red,35)
 ring(147,0,p*313,58*p,vio,7);g.beginPath();g.arc(147,0,146*p,Math.PI,Math.PI*2);g.stroke();dust(147,0,p);g.restore()}}
 if(skill===4){
 g.save();g.translate(8,-146)
 for(let i=0;i<4;i++){let a=t*10+i*1.57,r=25+129*Math.max(0,1-t/.6),C=[mint,red,vio,blue][i];line(0,0,r*Math.cos(a),r*Math.sin(a),C,4);glow(r*Math.cos(a),r*Math.sin(a),21,C)}
 glow(0,0,42+Math.min(.6,t)*102,vio)
 if(t>=.6){
 let R=power?86:43;g.globalAlpha=Math.min(1,(1.26-t)*6);g.rotate(0)
 for(let [r,C] of [[1.7,'#6907ea44'],[1,'#880bde99'],[.61,'#ff4de9'],[.38,white]]){
 g.fillStyle=C;g.beginPath();g.moveTo(0,-6*r);g.lineTo(L,-R*r);g.lineTo(L,R*r);g.lineTo(0,6*r);g.fill()}
 for(let i=0;i<7;i++){let a=35+i*111+(time*390)%111;ring(a,0,12+a*.027,18+a*.18,'#dfacff',5)}
 for(let j of [-1,1])lightning(9,0,L,j*R,28)
 glow(D,0,77,vio);burst(D,0,(t*4)%1,vio)
 if(power)ring((t-.6)*1450,0,32,135,white,8)}
 g.restore()}
 }}

 if(back){
 if(!skill&&(id===5||id===4)){let l=id===5?215:65;jet(-39,-127,3.05,l,blue);jet(-50,-97,2.98,l*.8,mint);jet(-122,-12,3.13,l*.62,blue)}
 if(id===1||id===2){let l=id===1?140:68;jet(-60,id===1?-173:-134,2.13,l+55,blue);jet(-25,-120,1.93,l+35,mint)}
 if(id===6||id===3||id===0&&air>=0)burst(-70,-5,id===6?(dash-.235)/.11:id===3?(air-.69)/.16:air/.09,gold)
 }else{
 if(id===1||id===2){let l=id===1?108:43;jet(id===1?-61:-40,-8,1.78,l,red);jet(id===1?12:15,-12,1.76,l,vio)}
 if(!skill&&id===5){glow(-69,-116,30,blue);for(let i=0;i<9;i++){let X=110-(time*680+i*83)%310;line(X,-12-i*17,X-83,-9-i*17,blue,1.4)}}
 if(atk>=0){
 let p=(u-.32)/.46,C=[mint,vio,red,blue,vio][k],anchors=[[[86,-169,mint],[-87,-128,vio],[-75,-34,red],[82,-35,vio]],[[64,-121,mint],[-78,-143,vio],[-77,-37,red],[67,-37,vio]],[[98,-94,mint],[-86,-84,vio],[10,-67,red],[55,-39,vio]],[],[[44,-236,mint],[-64,-225,vio],[-75,-38,red],[62,-40,vio]]][k]
 if(u<.32){let t=u/.32;for(let [X,Y,col] of anchors){if(k!==4&&col!==C)continue;glow(X,Y,13+t*21,col,.75);ring(X,Y,36-20*t,36-20*t,col,2)}
 if(k===4)for(let [X,Y,col] of anchors){line(X,Y,-6,-150,col,2);glow(X*(1-t)-6*t,Y*(1-t)-150*t,14,col)}}
 if(p>=0&&p<1){
 g.globalAlpha=Math.min(1,(1-p)*4)
 if(k===0){jet(113,-163,Math.PI,110,mint);ring(128+p*48,-163,10+p*9,26+p*34,mint,3);burst(132,-163,p,mint)}
 if(k===1){for(let i=0;i<32;i++){let a=i*.51-time*40;line(32+i*3.7,-145+Math.sin(a)*(31-i*.7),36+i*3.7,-145+Math.sin(a+.51)*(30-i*.7),vio,4)}burst(144,-145,p,vio)}
 if(k===2){slash(-12,-43,171,.12,-1.14,red);burst(129,-205,p,gold);glow(-25,-40,18,vio)}
 if(k===3){slash(-66,-173,133,1.24,-.92,blue);burst(57,-252,p,mint);glow(42,-234,39,mint)}
 if(k===4){slash(-56,-152,211,-1.28,.77,vio);burst(118,-10,p,gold,32);for(let [i,col] of [mint,vio,red,blue].entries()){let r=18+Math.sqrt(p)*(180-i*31);ring(107,-4,r,r*.16,col,3);glow(107-r,-4,16,col)}}
 }}
 }
 g.restore()
}
 effects(true,id,u)
 if(skill===1){for(let i=lite?1:2;i>=0;i--){g.globalAlpha=i?.62-.15*i:1;g.drawImage(imgs[2],0,48,674,505,(-.49-i*.32)*s,-.835*s,1.11*s,.832*s)}}
 else if(skill===2||skill===4)g.drawImage(imgs[2],676,12,552,546,-.44*s,-.86*s,.88*s,.87*s)
 else  if(id<0){let i=Math.floor(time*(d?9:4))%4,a=d?[0,448,886,1335,1774]:[0,440,887,1333,1774];g.drawImage(imgs[0],a[i],d?449:0,a[i+1]-a[i],431,-s*.42,-s*.81,s*.84,s*.83)}
 else{
 let col=id%4,row=id>>2,bottom=[306,290,205,306,595,556,595,595,890,888,885,874,1223,1229,1225,1223][id],top=[0,322,630,928][row],size=id===14? .91:1
 function sprite(off){g.drawImage(imgs[1],col*313.5,top,313.5,bottom-top,(-.5+off)*s*size,-(bottom-top)*s*size/313.5,s*size,(bottom-top)*s*size/313.5)}
 if(skill===1){g.globalAlpha=.14;sprite(-.6);g.globalAlpha=.28;sprite(-.4);g.globalAlpha=.42;sprite(-.2);g.globalAlpha=1}else if(id===5){g.globalAlpha=.18;sprite(-.28);g.globalAlpha=.38;sprite(-.14);g.globalAlpha=1}sprite(0)

 }
 effects(false,id,u);g.restore()
}
// Brush numerals, drawn without a device font.
const strokes40=[
[[22,3],[6,0,0,24,4,34],[13,47,34,7,22,3]],
[[6,12],[17,2],[11,37]],
[[1,14],[8,-7,45,1,2,36],[23,33]],
[[3,9],[32,-8,26,11,10,18],[37,11,19,44,1,34]],
[[19,2],[1,24],[26,20],null,[21,7],[14,38]],
[[25,2],[9,4],[4,19],[30,4,25,41,2,34]],
[[25,2],[6,5,-6,40,11,36],[31,28,19,8,5,24]],
[[1,6],[26,2],[6,37]],
[[10,18],[39,2,13,-4,7,9],[1,19,29,21,18,34],[7,44,-8,29,10,18]],
[[6,37],[25,24,34,-4,14,4],[-1,9,-1,34,21,16]],
[[2,13],[19,8],null,[12,1],[10,36],[4,32],null,[1,26],[18,16],null,[17,6],[39,3],null,[30,6],[27,36],[21,31]],
[[8,3],[4,23],null,[2,32],[2,34]]]
