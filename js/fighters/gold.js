names.push('Đế Hoàng Hiệp')
skills.push(['Liên kích','Kiếm Kích Xung Phong','Liên Trảm Phản Kích','Chuyển kiếm','Thiên Quang Hoàng Kim'])
pairs.unshift([5,4],[5,2],[5,3],[5,0],[5,1],[4,5],[2,5],[3,5],[0,5],[1,5])
function goldLabel(a){
 return a.n===3?(a.link?(a.light?'Hoàng Kim Trọng Kích':'Quang Giải Trảm'):'Chuyển kiếm'):
 a.light&&a.n===1?'Quang Nhận Tụ Lực':a.light&&a.n===2?'Quang Kiếm Truy Hồn':skills[5][a.n]
}
function goldWindow(a){return a.n>=0&&a.n<3&&a.hit&&a.len-a.t<=11&&!(a.n===0&&a.light&&a.chain===6)}
function goldAct(a,n){
 let b=other(a),L=a.light,link=goldWindow(a),old=a.n
 if(a.bind||a.fly||a.bounce||a.fall||a.cd[n]||n===4&&a.r<100)return
 if(old>=0){
 if(n===0&&a.len-a.t<=9&&old!==8){a.queue=0;return}
 if(!link||n>4||n===0)return
 }
 if(n===7){a.jump=46;return}
 let d=(a.i&&!online)?0:joy||+keys.has('ArrowRight')-keys.has('ArrowLeft')
 a.vert=(a.i&&!online)?0:jy||+keys.has('ArrowDown')-keys.has('ArrowUp')
 a.drive=a.i&&!online||Math.abs(d)>.19
 a.crossed=false;a.link=link;a.n=n;a.t=0;a.hit=false;a.queue=-1;a.seek=0;a.charge=0;a.parry=false
 if(n===0){
 a.chain=frame-a.last<52?a.chain%(L?6:5)+1:1
 if(frame<a.branchEnd){a.chain=a.branch;a.branchEnd=0}
 a.last=frame
 }else{a.last=-100;a.branchEnd=0}
 if(n===1)a.cd[1]=480
 if(n===2)a.cd[2]=600
 if(n===4)a.r=0
 a.len=[(L?[0,16,21,19,21,24,30]:[0,18,20,25,24,29])[a.chain],L?32:36,L?52:38,link?22:17,80,0,0,0,13][n]
}
function goldStep(a){
 let {n,t,f,light:L,chain:k}=a,b=other(a),gap=dist(a),dx=(b.x-a.x)*f
 const near=(r,h=133)=>same(a,b)&&dx>=-30&&gap<=r&&height(b)<=h
 function cut(d,c,p=0,up=0){
 if(!same(a,b))return false
 let air=height(b)>45
 b.juggle=air?(b.juggle||0)+1:0
 if(!qiDamage(a,d,Math.max(5,c-b.juggle*4),[3,8,5,8,0][n]))return false
 a.hit=true;b.x+=p*f
 if(up&&b.juggle<3){b.fly=up;b.jump=b.bounce=0}
 if(p>=100&&!b.prone&&!b.swept){b.fly=b.bounce=0;b.fall=8;}
 return true
 }
 if(n===0){
 if(L&&k===4&&a.drive&&t<=8){if(dx>=0&&dx<220&&same(a,b))a.crossed=true;a.x+=f*34}
 if(L&&k===2&&t===6&&near(218))cut(43,16)
 if(t===Math.floor(a.len*.48)){
 if(L&&k===4&&a.crossed&&gap<220&&same(a,b)){cut(95,21)}
 else if(near(L?285:234,k>=4?260:145)){
 let lift=k===(L?5:4),end=k===(L?6:5)
 cut((L?[0,68,52,86,95,112,168]:[0,80,89,117,103,142])[k],lift?34:end?23:20,end?(L?140:35):k===3?45:10,lift?46:0)
 }
 }
 }
 if(n===1&&!L){
 if(t<=15&&!a.hit){a.x+=f*39;if(same(a,b)&&f*(b.x-a.x)>=0&&dist(a)<196&&height(b)<(a.vert<-.4?260:130))cut(185,30,21,32)}
 if(t===17&&!a.hit){a.cd[1]+=60;a.len+=10}
 }
 if(n===1&&L){
 if(t===10&&a.charge<72&&((a.i&&!online)?a.charge<37:keys.has('Digit1')||heldButton(1))){
 a.t--;a.charge++;if((!a.i||online))a.x+=joy*1.6
 }
 if(!b.prone&&!defense(b)&&t>=7&&t<19&&near(325+5*a.charge,180)&&!b.inv)b.x-=f*Math.min(13,Math.max(0,gap-165))
 if(t===19&&near(300+3*a.charge,185))cut(154+a.charge*2,32,16)
 }
 if(n===2&&!L){
 
 if(t===12&&near(247,170))cut(90,20,-20)
 if(t===25&&near(267,a.vert>.4&&!b.swept?80:210)&&cut(146,32,a.vert>.4?130:18,a.vert>.4?0:45)){
 a.branch=a.parry?3:4;a.branchEnd=frame+34}
 }
 if(n===2&&L){
 if(!a.hit&&!a.seek&&t>=7&&t<=29&&Math.abs(dx-(t-6)*30)<65&&near(730,178)&&cut(84,31)){a.seek=t;a.len=t+24}
 if(a.seek&&t-a.seek<11)a.x+=f*Math.min(61,Math.max(0,dx-161))
 if(a.seek&&t===a.seek+11&&near(242,200)&&cut(145,29)){a.branch=4;a.branchEnd=frame+35}
 }
 if(n===3){
 if(a.link&&t===10&&near(292,245)&&cut(L?142:96,26,L?50:5)&&L){a.branch=3;a.branchEnd=frame+31}
 if(t===a.len){
 a.light=!L
 for(const i of [1,2]){
 const previous=a.cd[i]
 a.cd[i]=a.reserveCD[i]
 a.reserveCD[i]=previous
 }
}
 }
 if(n===4){
 if(t===18){a.stride=35;if(near(565,225)&&cut(135,45))a.stride=(gap+110)/14}
 if(t>18&&t<=32)a.x+=f*a.stride
 if(t===33&&gap<258&&(dx>=0||a.hit))cut(165,33)
 if(t===57&&gap<315&&(dx>=0||a.hit)&&cut(510,38,165)){freeze=2}
 }
}
function goldHeight(a){
 let t=a.t
 if(a.n===4&&t>=33&&t<57)return 202*Math.sin((t-33)*Math.PI/24)
 if(a.n===1&&!a.light&&a.vert<-.4)return 146*Math.sin(t*Math.PI/a.len)
 if(a.n===0&&!a.light&&a.chain===5)return 151*Math.sin(t*Math.PI/a.len)
 return 0
}
function goldDraw(a){
 let {n,t,light:L,chain:k,f}=a,u=pose(a),y=floor-height(a),im=16,xs,top,h,z,j,cx
 if(n===0){
 im=18;top=(L?580:42)+(k-1)*(L?95:100);h=L?86:92;z=2.63
 xs=[112,239,359,487,613,707,828];j=Math.min(5,Math.floor(u*6));cx=[183,290,409,532,664,780][j]
 }else if(n>0&&n<=4){
 im=17;let r=n===4?5:n===3?2:n-1+(L?3:0)
 top=[6,129,257,384,510,631][r];h=[113,118,118,112,114,124][r];z=2.03
 xs=[199,379,579,760,956,1138,1314]
 if(!r)xs[1]=350
 if(r===5)xs[2]=583
 j=Math.floor(u*6)
 if(r===4)j=a.seek?Math.min(5,3+Math.floor((t-a.seek)/7)):t<7?0:t<30?2:5
 if(r===5)j=t<13?0:t<19?1:t<33?2:t<57?3:t<66?4:5
 cx=[282,459,658,852,1030,1234][j]
 }else{
 let r=a.stun||!a.hp?4:a.jump?2:n===8?3:a.walk?1:0
 top=[11,171,320,474,612][r];h=[153,145,152,134,140][r];z=1.51
 xs=r===3?[152,349,589,833,1064,1232]:[151,327,511,710,898,1089,1255]
 j=Math.floor((r===3?u:r===2?1-a.jump/46:r===4?Math.min(.99,(12-a.flash)/13):frame%(r?30:66)/(r?30:66))*(xs.length-1))
 cx=r===3?[251,486,712,960,1156][j]:[240,430,617,802,990,1180][j]
 }
 g.save();g.translate(a.x,y);g.scale(f,1)
 if(L){g.save();g.globalAlpha*=.32;glow(0,-93,122,'#ffa91e');g.restore()}
 if(a.flash>6)g.filter='brightness(1.6)'
 g.drawImage(imgs[im],xs[j],top,xs[j+1]-xs[j],h,(xs[j]-cx)*z,-h*z,(xs[j+1]-xs[j])*z,h*z)
 g.filter='none'
 if(n===2&&L&&!a.seek&&t>=7&&t<=29){let x=(t-6)*30;glow(x,-105,51,'#ff9e00');line(x-85,-105,x+44,-105,'#fff4ab',10)}
 if(n===1&&L&&t<=18)arc(138,-111,52+a.charge,'#ffdf68',5,frame*.2,frame*.2+5)
 if(n===4&&t<14)glow(0,-120,40,'#ff3112')
 if(n===4&&t>=13&&t<21)line(65,-100,565,-100,'#ffdc68',14)
 g.restore()
}
function goldIcon(i,x,y,r){
 let [im,l,t,w]=[[16,209,24,69],[18,395,239,85],[17,838,32,83],[17,456,144,87],[17,251,268,95],[17,988,637,110],[17,457,392,100],[17,660,524,87]][i]
 disc(x,y,r,'#391b0b','#ffd67a');g.drawImage(imgs[im],l,t,w,w,x-r,y-r,r*2,r*2)
}
function goldParry(b,a){
 if(b.m===5&&!b.light&&b.n===2&&b.t<9&&a.n!==4&&!b.parry){b.parry=true;b.t=9;b.inv=3;return true}
 return false
}

names.push('Chuối Pháp Sư')
pairs.unshift(...[5,2,3,4,1,0].flatMap(i=>[[6,i],[i,6]]))
const spells=['Thái Cực Kiếm','Khí Ngự Phi Kiếm','Phi Kiếm Truy Ảnh','Thái Cực Du Thân','Hồi Phong Kiếm','Không Trung Liên Trảm','Bát Quái Hộ Thể','Tụ Khí Xung Kích','Liệt Vân Phân Tiêu','Vạn Kiếm Quy Tông']
skills.push(spells)
// Dừa Song Kiếm
