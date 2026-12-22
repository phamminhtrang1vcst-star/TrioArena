sources.push(...['assets/63.webp', 'assets/64.webp', 'assets/65.png', 'assets/66.png'])
const pick13=new Image();pick13.src='assets/pick13.webp'
const photo13=new Image();photo13.src=sources[63]
atlasIds.push([63,64,65,66])
names.push('Măng Cụt Đao Vương')
skills.push(['Ngũ Trảm','Hồi Đao','Ảnh Bộ','Lưu Chuyển','Tử Lôi Đoạn Không'])
for(let i=0;i<12;i++)pairs.push([12,i],[i,12])
function link13(a,i){
 return a.flowUntil>frame && (a.n<0||a.n===a.flowKey&&a.t>=10||a.variant==='blink'&&a.t>=9)&&
 (i===a.flowKey||i===3-a.flowKey&&!a.cd[i]||!i&&!a.flowUsed)
}
function act13(a,i){
 if(i===7&&a.n<0){a.jump=46;return}
 if(i<0||i>4)return
 let link=link13(a,i),k=a.flowKey
 if(!link&&(a.n>=0||a.cd[i]||i===4&&a.r<100))return
 let v=link?(!i?'blink':i===k?(k===1?'wave':'grab'):k===1?'storm':'pierce'):['basic','back','rush','blink','ultimate'][i]
 if(link&&axisX()&&(!a.i||online))a.f=Math.sign(axisX())
 a.variant=v;a.t=0;a.n=v==='blink'?3:i;a.queue=-1;a.hit=a.confirm=false;a.follow=0
 a.len={back:27,rush:25,blink:19,wave:36,grab:44,storm:38,pierce:40,ultimate:76}[v]
 if(v==='basic'){
 a.chain=frame-a.last<47?a.chain%5+1:1;a.last=frame
 a.pre=[0,5,6,7,6,9][a.chain];a.len=[0,16,17,19,22,27][a.chain]
 }else{
 a.last=-100
 if(!link||i&&i!==k)a.cd[i]=[0,480,540,390,0][i]
 if(i===4){a.r=0;a.inv=76}
 playSFX(a,v==='blink'||v==='rush'?'dash':'cast')
 }
 if(v==='back'||v==='rush'){a.flowKey=i;a.flowUntil=frame+135;a.flowUsed=false}
 else if(link&&!i){a.flowUsed=true;a.flowUntil=frame+135}
 else a.flowUntil=0
}
function step13(a){
 const b=other(a),{variant:v,t,f,chain:j}=a
 function cut(d,r=330,up=0,lock=0,kind=0){
 const dx=f*(b.x-a.x),ok=dx>=-52&&dx<=r&&Math.abs(a.depth-b.depth)<(a.n===4?115:79)&&height(b)<290
 a.fx.push({x:a.x,y:a.depth,f,at:frame,kind,size:kind===3?860:kind===2?630:a.n?480:350})
 if(a.n&&kind!==3)playSFX(a,'swing',j||1)
 if(!ok||!resolve(a,d,22,a.n===4?0:a.n?10:6))return false
 a.hit=true
 if(lock){b.fly=b.bounce=0;b.bind=b.stun=lock}
 if(up){b.bind=b.bounce=0;b.fly=b.stun=up;b.throwTicks=8;b.throwDir=f}
 return true
 }
 if(v==='basic'){
 if(t<=a.pre)advance(a,j===3?27:12,151)
 if(t===a.pre)cut([0,67,77,84,53,146][j],310,j===5?39:0)
 if(j===4&&t===12)cut(53,325)
 }else if(v==='back'){
 if(t<=10)a.x-=f*9
 if(t===6||t===11)cut(83,398)
 }else if(v==='rush'||v==='blink'){
 if(t===2)a.inv=v==='rush'?8:5
 if(t>=3&&t<=9)advance(a,v==='rush'?49:61,140)
 if(t===9)cut(v==='rush'?159:122,324,0,0,1)
 }else if(v==='wave'){
 if(t===9){a.wave13={x:a.x,y:a.depth,f,age:0};playSFX(a,'dash')}
 }else if(v==='storm'){
 if(t<=8)advance(a,53,148)
 if([8,13,18,23,28].includes(t))cut(t===28?145:55,345,t===28?37:0)
 }else{
 const ult=v==='ultimate',end=ult?62:v==='grab'?32:28
 if(t<=8)advance(a,ult?23:40,140)
 if(t===9){if(!cut(ult?144:73,ult?415:264,0,end+3,1)){a.len=21;return}}
 if(!a.hit||!b.bind||b.inv)return
 if(t<end&&t>9){
 if(ult&&[16,28,40].includes(t)){a.f=-f;a.x=b.x-a.f*155;a.depth=b.depth;playSFX(a,'dash')}
 if(ult?[18,24,30,36,42,48,54].includes(t):v==='grab'&&[15,21,26].includes(t))cut(ult?64:49,450)
 }
 if(t===end){
 b.bind=0
 if(cut(ult?325:v==='grab'?126:294,465,ult?0:41,0,ult?3:1)){
 if(ult){floorHit(b);b.x+=f*99}
 if(v==='pierce'){a.x=b.x+f*175;a.f=-f;playSFX(a,'dash')}
 }
 }
 }
}
function tick13(a){
 a.fx=a.fx.filter(e=>frame-e.at<(e.kind===3?24:11))
 let w=a.wave13,b=other(a)
 if(!w)return
 w.x+=w.f*31;w.age++
 if(Math.abs(w.x-b.x)<122&&Math.abs(w.y-b.depth)<87&&height(b)<265){
 if(resolve(a,230,29,20,1)){b.fly=b.stun=39;b.throwDir=w.f;b.throwTicks=10}
 a.wave13=null
 }else if(w.age>=25)a.wave13=null
}
function draw13(a){
 const {n,t,variant:v}=a
 let age=frame-(a.fx.at(-1)?.at??-100)
 let j=a.prone||a.stun||a.fly||a.bounce?8:a.jump?6:a.walk||n===8?1:0
 if(n>=0&&n<=4)j=age<6?(a.fx.at(-1).kind===1?5:a.fx.at(-1).kind===3?7:[3,4,7][a.fx.length%3]):n===4&&t>=50&&t<62?6:t<9&&n!==1?1:t>a.len-5?0:2
 const im=imgs[66],w=im.width/3,h=im.height/3,s=[288,312,307,330,349,370,280,313,290][j]
 g.save();g.translate(a.x,floor-height(a));g.scale(a.f,1)
 if(a.prone){g.translate(-90,-45);g.rotate(1.48)}
 if(!j)g.scale(1,1+.014*Math.sin(frame*.11))
 if(j===1)g.translate(0,-6*Math.abs(Math.sin(frame*.39)))
 const tile=x=>g.drawImage(im,j%3*w,Math.floor(j/3)*h,w,h,x-s*(j===5?.34:.5),-s*[.93,.87,.93,.82,.81,.77,.91,.76,.9][j],s,s)
 if(j===1||j===5){g.globalAlpha=.18;tile(-105);g.globalAlpha=.39;tile(-53);g.globalAlpha=1}
 tile(0);g.restore()
}
function fx13(a){
 if(a.n===4&&a.hit&&a.t<63){g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='#17032e66';g.fillRect(0,0,c.width,c.height);g.restore()}
 function slash(x,y,f,w,angle,alpha,thrust){
 g.save();g.translate(x,y);g.scale(f,1);g.rotate(angle);g.globalAlpha=alpha
 const h=w*(thrust?.55:.81)
 g.drawImage(imgs[thrust?64:65],-w/2,-h/2,w,h);g.restore()
 }
 let q=a.wave13
 if(q){
 g.save();g.translate(q.x,q.y-125);g.scale(q.f,1)
 for(let j=20;j>0;j--){
 const y=48*Math.sin(j*.37-q.age*.46),r=51-j*2.3
 disc(-j*18,y,r,'#49088eaa','#d086ff',2)
 line(-j*18,y-r,-j*18-32,y-r-18,'#d9ff55',2)
 }
 slash(-56,0,1,535,0,1,false)
 for(const d of [-1,1]){
 g.save();g.scale(1,d);g.beginPath();g.moveTo(-104,-92);g.lineTo(18,-40);g.lineTo(84,-9);g.lineTo(6,-13);g.lineTo(-64,-29);g.lineTo(-18,-34);g.closePath();g.fillStyle='#330963';g.fill();g.strokeStyle='#f0caff';g.lineWidth=3;g.stroke()
 line(-15,-36,23,-22,'#e5ff39',6);g.restore()
 }
 g.restore()
 }
 for(let e of a.fx){
 let u=(frame-e.at)/(e.kind===3?24:11),w=e.size*(.77+.53*u),x=e.x+e.f*139,y=e.y-124
 if(u>=1)continue
 slash(x,y,e.f,w,e.kind?0:(e.at%3-1)*.52,1-u,e.kind===1)
 if(e.kind===3){
 slash(x,y,-e.f,w,0,1-u,false);glow(x,y,320*(1-u),'#b440ff')
 arc(x,y,45+330*u,'rgba(237,255,95,'+(1-u)+')',9)
 for(let i=0;i<6;i++)slash(x,y,e.f,w*.88,i*Math.PI/3,.8*(1-u),true)
 }
 }
}

