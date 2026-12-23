function brush40(str,x,y,h,green,white=false){
 const chars=[...str].map(k=>k==='打'?10:k==='!'?11:+k)
 const width=chars.reduce((s,k)=>s+(k===10?45:k===11?13:29),0)
 g.save();g.translate(x,y);g.scale(h/40,h/40);g.transform(1,0,-.09,1,0,0);g.translate(-width/2,-19)
 let grad=g.createLinearGradient(0,1,0,37)
 grad.addColorStop(0,green?'#18ef79':'#ffb900');grad.addColorStop(.45,green?'#7aff9d':'#ffdd42');grad.addColorStop(1,'#fffef2')
 for(let pass=0;pass<2;pass++){
 g.save();g.lineJoin='round';g.lineCap='round'
 for(const k of chars){
 g.save();if(k===10)g.scale(.95,.89)
 g.beginPath();let first=true
 for(const p of strokes40[k]){
 if(!p){first=true;continue}
 if(first)g.moveTo(...p);else if(p.length===2)g.lineTo(...p);else g.bezierCurveTo(...p)
 first=false
 }
 g.strokeStyle=pass?(white?'#fff':grad):'#07050d';g.lineWidth=pass?(green?5.5:5):(green?11:9);g.stroke()
 g.restore();g.translate(k===10?45:k===11?13:29,0)
 }
 g.restore()
 }
 g.restore()
}
function blot40(x,y,w,h,seed){
 g.save();g.translate(x,y);g.scale(w,h);g.fillStyle='#060508'
 const rand=i=>Math.abs(Math.sin(i*73.347+seed*7.5))
 g.beginPath()
 for(let i=0;i<85;i++){let a=6.283*i/85,s=.7+.26*rand(i)+(i%11===0?.27:0);g.lineTo(Math.cos(a)*s,Math.sin(a)*s)}
 g.closePath();g.fill()
 for(let i=1;i<=26;i++){
 let a=i*2.4,r=1+rand(i)*.73
 g.beginPath();g.ellipse(Math.cos(a)*r,Math.sin(a)*r,.012+.042*rand(i+1),.025+.075*rand(i+4),a,0,7);g.fill()
 }
 g.restore()
}
function scoreInk40(){
 for(const a of P){
 const age=frame-a.popFrame
 if(a.i!==seat&&a.displayHits>=2&&age<46){
 const pop=1+.22*Math.max(0,1-age/8)
 g.save();g.globalAlpha=Math.min(1,(46-age)/10);g.translate(357,343)
 g.scale(pop,pop);blot40(-38,1,100,49,a.displayHits)
 for(let i=0;i<9;i++)line(-163+i*6,30-i*6,106-i*5,-26+i*4,'#060508',5)
 brush40(a.displayHits+'打!',0,0,66,true);g.restore()
 }
 for(const v of a.ink||[]){
 let t=frame-v.at;if(t>=26)continue
 const fresh=v===a.ink.at(-1),u=t/26
 const x=Math.max(114,Math.min(1486,80+.9*(v.x-cam)+u*62+(fresh?0:57)))
 const y=Math.max(134,65+.9*v.y-24-113*u-(fresh?0:44))
 g.save();g.globalAlpha=Math.min(1,(1-u)*2.2)
 if(fresh&&t<9){g.save();g.globalAlpha*=.9-t*.085;blot40(x-12,y+39,60,50,v.at);g.restore()}
 brush40(''+v.d,x,y,(fresh?54:31)*(1+.34*Math.max(0,1-t/6)-u*.19),false,!fresh)
 g.restore()
 }
 }
}
function trim40(){
 g.save()
 const band=g.createLinearGradient(0,0,0,83);band.addColorStop(0,'#100c19fa');band.addColorStop(1,'#231d30f4')
 g.fillStyle=band;g.fillRect(0,0,1600,83)
 for(let i=-1;i<28;i++)for(let j=0;j<3;j++){
 let x=64*i,y=j*28;line(x,y,x+32,y+14,'#b895ce14',2);line(x+32,y+14,x+64,y,'#b895ce14',2)}
 line(0,82,1600,82,'#aa85624f',2)
 for(const a of P){
 const d=a.i?-1:1,x=a.i?1456:144
 g.save();g.translate(x,0);g.scale(d,1)
 g.fillStyle='#080610';g.fillRect(-16,39,325,18)
 const fire=g.createLinearGradient(0,41,0,54);fire.addColorStop(0,'#ff9758');fire.addColorStop(.38,'#fd471c');fire.addColorStop(1,'#981809')
 g.fillStyle=fire;g.fillRect(-14,42,320*a.hp/12000,12)
 for(let j=0;j<4;j++){
 const p=20+j*27;disc(p,68,9,'#100b15','#976134',2)
 if(a.r>j*25){glow(p,68,19,'#ff7800');disc(p,68,7,'#fff593','#ff9500')}
 }
 g.restore()
 text(names[a.m],x+d*17,25,22,'#fff7ed',a.i?'right':'left')
 const px=a.i?1510:90;g.save();g.translate(px,44);g.rotate(.785);g.fillStyle='#100917';g.fillRect(-38,-38,76,76);g.strokeStyle='#dcab81';g.lineWidth=3;g.strokeRect(-37,-37,74,74);g.beginPath();g.rect(-36,-36,72,72);g.clip();g.rotate(-.785);badge(a.m,0,0,0,47);g.restore()
 }
 g.fillStyle='#fff';g.fillRect(1560,22,6,24);g.fillRect(1573,22,6,24)
 g.globalAlpha=.4;disc(218,698,102,'#22190e','#d5b06b',3);g.globalAlpha=.76
 glow(218+joy*65,698+jy*65,68,'#ffcd70');disc(218+joy*65,698+jy*65,43,'#fff6c0','#fff9de',2)
 g.restore()
 const me=P[seat]
 disc(932,819,45,'#211821','#ccb48d',3)
 for(let j=0;j<3;j++)arc(932,819,28-j*7,me.escape?'#837d79':'#f3db9a',5,j*2,j*2+4)
 if(me.escape){disc(932,819,43,'#070510bc');text(Math.ceil(me.escape/60),932,819,28)}
}
function showButton41(a,i){return !(a.m===6&&i===3||(a.m===13||a.m===14)&&i===3)}
function usable41(a,i,cool,repeat){
 if(a.m===14&&(i===1||i===2)&&!(a.chakra>=1))return false
 if(!showButton41(a,i)||cool||!a.hp||delay||mode!=='play'||mageLock()||P.some(p=>p.m===6&&p.n===4&&p.t<48))return false
 if(i===4&&a.r<100&&!repeat)return false
 if(a.m===6&&i===2&&a.stun&&!a.prone&&!a.bind&&a.energy>=60&&!a.cd[2])return true
 if(a.stun||a.fly||a.bind||a.bounce||a.fall||a.prone||a.pending)return false
 const n=i===5?8:i
 if(airLink(a,n))return true
 if(a.jump)return false
 if(i===3&&a.m===4&&(a.flight||a.down))return false
 if(a.m===6&&i===2&&a.windowM&&frame>= (a.freeDash||0)&&a.energy<50)return false
 if(a.n<0||cancelReady(a,n))return true
 if(i===0&&normalReady(a))return true
 if(i===5)return false
 if(a.m===6)return a.n===2&&([3,4].includes(a.v)&&(i===1||i===2&&a.windowM||!i&&a.hit&&a.energy>=25)||i===4&&a.v===8&&a.t>=49)
 if(a.m===14)return peachLink(a,i)
 if(a.m===13)return grapeLink(a,i)
 if(a.m===12)return link13(a,i)
 if(a.m===9)return i===a.n&&(i===1||i===2)&&!a.second&&a.t>=10&&a.t<=35
 if(a.m===8)return !i&&(a.n===1&&a.t<9||a.n===3&&a.hit&&a.t<30)
 if(a.m===7)return (a.n===1||a.n===2)&&a.t>=13&&a.t<30&&(!i||i===3-a.n)
 if(a.m===5)return goldWindow(a)&&i>0
 if(!a.m)return repeat&&a.n===i&&a.t>=(a.move==='swords'?32:12)
 return !!repeat||next(a)===i
}
function edge41(x,y,r,ready,ult){
 if(!ready){
  disc(x,y,r+4,ult?'#060811db':'#0b10209e','#495163',4)
  arc(x,y,r+1,'#151827',3)
  if(ult){
   g.save();g.translate(x,y);g.shadowColor='#000';g.shadowBlur=5
   arc(0,-5,12,'#e1e3ee',5,Math.PI,Math.PI*2)
   panel(-17,-6,34,27,'#e1e3ee',5);disc(0,5,4,'#242538','#242538');line(0,6,0,14,'#242538',4);g.restore()
  }
  return
 }
 const col=ult?'#ffb01b':'#59f3ff'
 g.save();g.shadowColor=col;g.shadowBlur=ult?17:8
 arc(x,y,r+4,col,ult?7:4);g.shadowBlur=0
 arc(x,y,r+1,ult?'#fff6b2':'#deffff',2)
 arc(x,y,r+5,'#ffffff',3,-2.65,-1.52)
 if(ult)arc(x,y,r+10,'#ffd951',4,frame*.065,frame*.065+2)
 g.restore()
}
const controls=[[1428,760,83],[1250,810,53],[1264,651,52],[1090,812,51],[1431,564,65],[798,821,47]]

function text(str,x,y,size=23,col='#fff',align='center'){
 g.save();g.shadowColor='#02040a';g.shadowOffsetY=1;g.fillStyle=col;g.font='bold '+size+'px Arial,DejaVu Sans,sans-serif';g.textAlign=align;g.textBaseline='middle';g.fillText(str,x,y);g.restore()
}
function panel(x,y,w,h,col='#0b1021df',r=12){
 g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=col;g.fill()
}
function disc(x,y,r,bg,stroke,l=3){
 g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=bg;g.fill();g.strokeStyle=stroke;g.lineWidth=l;g.stroke()
}
function badge(m,i,x,y,r){
 const key=m*10000+i*200+r
 let icon=icons.get(key)
 if(!icon){
 const a=Math.ceil((r+6)*.8),prev=g
 icon=surface(2*a,2*a)
 try{g=icon.getContext('2d');g.translate(a,a);g.scale(.8,.8);makeBadge(m,i,0,0,r)}
 finally{g=prev}
 icons.set(key,icon)
 }
 let w=icon.width/.8;g.drawImage(icon,x-w/2,y-w/2,w,w)
}
function makeBadge(m,i,x,y,r){
 disc(x,y,r+3,'#080919','#ffda87')
 g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();if(m===14){disc(x,y,r,'#3a0a28');if(!i)crop44(m,x-r,y-r,r*2,r*2,false);else{const k=[0,0,1,2,2,3][i],im=imgs[peachBase+3]||icon15;if(im.naturalWidth)g.drawImage(im,k*256+12,12,232,232,x-r,y-r,2*r,2*r)}}else if(m===13){disc(x,y,r,'#23123c');if(!i)crop44(m,x-r,y-r,r*2,r*2,false);else{const k=[0,0,1,2,2,3][i],im=imgs[70];if(im)g.drawImage(im,k*256+12,12,232,232,x-r,y-r,r*2,r*2)}}else if(m===12){disc(x,y,r,'#230f39');if(!i)crop44(m,x-r,y-r,r*2,r*2,false);else{let im=imgs[66],w=im.width/3,j=[0,3,4,1,5,6][i];g.drawImage(im,j%3*w,Math.floor(j/3)*w,w,w,x-r,y-r,r*2,r*2);if(i>1)g.drawImage(imgs[i%2?64:65],x-r,y-r*.55,r*2,r*1.4)}}else if(m===11){let im=imgs[61],w=im.width/4,p=[0,8,12,9,13,6][i];g.fillStyle=['#103025','#143828','#0d2b38','#2e2c10','#0e3240','#103025'][i];g.fillRect(x-r,y-r,2*r,2*r);g.drawImage(im,(p%4+.08)*w,(Math.floor(p/4)+.06)*w,.84*w,.84*w,x-r,y-r,2*r,2*r)}else if(m===10){let im=imgs[59],w=im.width/4,p=[0,8,11,9,12,13][i];g.fillStyle=['#3b1210','#0f3c26','#4a150e','#472709','#4f0d09','#3b1210'][i];g.fillRect(x-r,y-r,2*r,2*r);g.drawImage(im,(p%4+.09)*w,(Math.floor(p/4)+.06)*w,.82*w,.82*w,x-r,y-r,2*r,2*r)}else if(m===9){let im=imgs[58],w=im.width/4;g.drawImage(im,([0,4,9,11,12,13][i]%4+.13)*w,(Math.floor([0,4,9,11,12,13][i]/4)+.08)*w,.74*w,.74*w,x-r,y-r,2*r,2*r)}else if(m===8){if(!i)g.drawImage(imgs[56],52,12,202,202,x-r,y-r,2*r,2*r);else appleLight([0,0,1,5,3,8][i],x,y,r*2.22,r*2.22)}else if(m===7){if(!i)g.drawImage(imgs[54],50,14,201,201,x-r,y-r,2*r,2*r);else duLight([0,0,1,6,4,8][i],x,y,r*2.25)}else if(m===0&&i===0)g.drawImage(imgs[34],82,12,130,130,x-r,y-r,2*r,2*r);else if(m===6)tileM([0,3,4,5,7,9][i],[0,2,2,6,4,10][i],x,y,r*(i?2.35:3));else if(m===5)goldIcon(i,x,y,r);else if(m===4){let [xx,yy,ww]=[[58,0,82],[1033,766,50],[918,126,79],[917,216,80],[920,304,78],[920,388,78],[921,470,75]][i];g.drawImage(imgs[15],xx,yy,ww,ww,x-r,y-r,2*r,2*r)}else if(m===3)g.drawImage(imgs[11],668+i%3*279,Math.floor(i/3)*237+3,274,238,x-r,y-r,r*2,r*2);else g.drawImage(imgs[5+m],i%3*512+8,Math.floor(i/3)*512+3,493,493,x-r,y-r,r*2,r*2);g.restore()
}
