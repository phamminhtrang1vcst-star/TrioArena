function paint(){
 time=frame/60
 g.save();shakeWorld()
 roads();g.translate(-cam,0)
 for(let a of P){
 if(a.land&&!lite)dust(a.x,ground(a),(16-a.land)/16)
 if(a.smoke){
   let u=(25-a.smoke)/25
   g.save();g.globalAlpha=Math.min(1,a.smoke/7)
   g.translate(a.ghost,Math.min(a.ghostFloor-18,a.ghostY-105+300*u*u))
   for(let j=0;j<5;j++)glow(Math.cos(j*5)*55*u,Math.sin(j*5)*70*u,52,'#84ebff')
   g.rotate(-1.1+u*2.9);g.fillStyle='#623721';g.fillRect(-43,-15,86,30)
   line(-42,-8,42,-8,'#bb7840',5);disc(42,0,15,'#edbe85','#482a19',3);arc(42,0,8,'#986332',2);g.restore()
 }
 const size=shadowScale(a)
 g.save();g.globalAlpha=size*size;g.fillStyle='#09102499';g.beginPath();g.ellipse(a.x,ground(a),(a.m>=2?97:121)*size,17*size,0,0,7);g.fill();g.strokeStyle=colors[a.i];g.lineWidth=3;g.stroke();g.restore()
 if(a.m===1&&(other(a).slow||other(a).bind)){
 let b=other(a);g.save();g.translate(b.x,ground(b));g.scale(1,.22);arc(0,0,166,'#e391ff',8);arc(0,0,142,'#b256ff',4);g.restore()
 for(let d of [-1,1])lightning(b.x,ground(b),b.x+d*113,ground(b)-240,16)
 if(b.bind)for(let j=0;j<30;j++)for(let d of [-1,1])arc(b.x+d*110*Math.sin(j*.22),ground(b)-j*15,10,'#e1acff',4)
 }}
 for(let a of [...P].sort((a,b)=>ground(a)-ground(b)||a.n-b.n)){
 const holder=other(a)
 if(holder.m===0&&holder.n===1&&holder.move==='grab'&&holder.hit&&a.bind&&holder.t<68)continue
 g.save();g.translate(freeze&&a.flash===12?4*a.sparkSide:0,ground(a)-floor)
 if(a.flash>6&&a.stun&&!a.prone&&!a.fly&&!a.fall){
 const recoil=(a.flash-6)/6
 g.translate(a.x-a.sparkSide*7*recoil,floor);g.rotate(-a.sparkSide*.14*recoil);g.translate(-a.x,-floor)
 }
 fighterPose(a)
 if(a.prone&&a.m!==14&&a.m!==13&&a.m!==12&&a.m!==11&&a.m!==10&&a.m!==8&&a.m!==2&&a.m!==6&&a.m!==0){let u=Math.min(1,(61-a.prone)/7,a.prone/10);g.translate(a.x,floor-28*u);g.rotate(-(a.sparkSide||a.f)*u*1.45);g.translate(-a.x,-floor)}
 if(!same(...P)&&ground(a)>ground(other(a))&&dist(a)<165)g.globalAlpha=.68
 a.m===14?peachDraw(a):a.m===13?grapeDraw(a):a.m===12?draw13(a):a.m===11?plumDraw(a):a.m===10?melonDraw(a):a.m===9?thornDraw(a):a.m===8?appleDraw(a):a.m===7?duDraw(a):a.m===6?mageDraw(a):a.m===5?goldDraw(a):a.m===4?kabuto(a):a.m===3?berry(a):a.m===2?citrus(a):a.m?dark(a):hero(a);g.restore()
 }
 for(const a of P)if(a.m===7)duEffects(a);else if(a.m===8)appleEffects(a);else if(a.m===9)thornFX(a);else if(a.m===10)melonFX(a);else if(a.m===11)plumFX(a);else if(a.m===12)fx13(a);else if(a.m===13)grapeFX(a);else if(a.m===14)peachFX(a)
 marks();paintDarts();for(const a of P)if(!a.m)nqFX(a)
 for(let a of P){
 spark(a)
 }
 g.restore()
 scoreInk40();trim40();if(teams)hud43()
 const me=P[seat]
 controls.forEach(([x,y,r],i)=>{
 if(!showButton41(me,i))return
 g.save()
 if(P.some(a=>Math.abs(a.x-cam-x)<r+105&&y>ground(a)-height(a)-(a.m>=2?190:310)))g.globalAlpha=.47
 let berryMode=me.m===3||me.m===4,sky=me.m===3&&airborne(me),again=berryMode&&(i===1&&me.recast||i===2&&me.tag)
 const rec=!me.m&&nqAgain(me,i)
 if(!me.m&&[1,2,4].includes(i)){
  const cell=rec?{grab:175,warp:199,storm:214}[rec]:i===4?143:i===1?(me.form?186:109):(me.form?206:120)
  g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();disc(x,y,r,'#142335');nqTile(cell,x,y,r*2.6);g.restore();arc(x,y,r,rec?'#63ffdb':me.form?'#ed91ff':'#ffda76',4)
 }else if(i<=4)badge(me.m,me.m===5&&me.light&&(i===1||i===2)?5+i:again?(i===1?4:8):sky&&i===1?6:sky&&i===2?7:i+1,x,y,r)
 else {disc(x,y,r,'#152537cc','#ade3ff');text('»',x,y-4,54,'#ffda62')}
 let cool=i===5?(me.dashCount?0:me.dashTimer):i<5?me.cd[i]:0
 if(me.m===6&&(i===1&&frame<me.freeOne||i===2&&frame<me.freeDash))cool=0
 if(sky&&(i===1||i===2))cool=me['air'+i]
 if(berryMode&&i===3)cool=sky||me.stock?0:me.reload
 if(me.m===14){
  if(i===1||i===2){
   if(!me.chakra)cool=180-(me.regen||0)
   if(peachLink(me,i))arc(x,y,r+5,'#ffe14d',5,0,Math.PI*2)
   if(i===1)for(let q=0;q<3;q++)disc(x-22+q*22,y-r-15,8,q<me.chakra?'#ff82c2':'#281228','#ffcfdd',2)
  }
  if(i===4)for(let q=0;q<4;q++)disc(x-30+q*20,y-r-14,7,me.peachBits&(1<<q)?'#fff35e':'#31192d','#ffe7bf',2)
 }
 if(me.m===13&&grapeLink(me,i)){cool=0;arc(x,y,r+5,'#ffe14d',5,-1.57,-1.57+6.28*Math.max(0,(i===1?me.grapeS2Until:me.grapeUltFollow)-frame)/55)}
 if(me.m===12&&link13(me,i)){cool=0;arc(x,y,r+5,"#daff39",5,-1.57,-1.57+6.28*(me.flowUntil-frame)/135)}
 if(me.m===9&&me.n===i&&(i===1||i===2)&&!me.second&&me.t>=10){cool=0;arc(x,y,r+6,ripe(me)?"#ffec45":"#ffffff",6)}
 if(rec||again||i===3&&me.extra||i===2&&me.seal)cool=0
 if(berryMode&&i===3&&!sky){disc(x+43,y-40,22,'#911137','#ffceb3');text(me.stock,x+43,y-40,24);if(me.reload)arc(x,y,r+5,'#ffc246',5,-1.57,4.71-me.reload/(me.m===4?720:600)*6.28)}
 if(again)text(((i===1?me.recast:me.tag)/60).toFixed(1),x,y-33,21)
 for(const finger of held.values())if(finger===i){arc(x,y,r+3,'#fff7be',5);break}
 const ready41=usable41(me,i,cool,again||rec||i===2&&me.seal||i===3&&me.extra)
 if(i>0)edge41(x,y,r,ready41,i===4&&(ready41||me.r<100&&!rec))
 if(i===3&&sky)text('↓',x,y,40)
 if(cool)text(Math.ceil(cool/60),x,y,30)
 if(i===5){
 if(me.dashTimer)arc(x,y,r+4,'#51ffdc',5,-Math.PI/2,Math.PI*(1.5-2*me.dashTimer/55))
 disc(x+40,y-36,21,me.dashCount?'#085064':'#66293a','#d3f9ff',2);text(me.dashCount,x+40,y-36,25)
 }
 if(ready41&&(me.m===6&&(i===1&&frame<me.freeOne||i===2&&(frame<me.freeDash||me.windowM))||me.m===5&&i===3&&goldWindow(me)||again||i===2&&me.seal||i===3&&me.buff||next(me)===i||i===3&&me.extra )&&i!==4)arc(x,y,r+8,'#95ffda',5)
 g.restore()
 })
 if(teams&&delay&&mode==='play')banner43()
 if(mode!=='play'){
 g.fillStyle='#05091cb8';g.fillRect(0,0,1600,900);panel(460,151,680,658,'#101829f5',34)
 text(mode==='end'?result:'Tạm dừng',800,218,51,'#ffe0a2')
 text(P[0].m===14?'S1 / S2 BA NẤC  •  DÙNG CHUNG 3 NỘI NĂNG':P[0].m===13?'S1 LƯỚT VÔ ĐỊCH  •  S2 LẠC LÔI  •  S2 → S1 HỒI THIỂM  •  ULT → S2':P[0].m===12?'C1 / C2 × 2  •  A LƯU CHUYỂN  •  C1 → C2 LIÊN TRẢM  •  C2 → C1 XUYÊN ĐAO':P[0].m===11?'S1 PHI LÔI (+A 3 KUNAI)  •  S2 RASENGAN (ẤN BIẾN)  •  S3 PHẢN ĐÒN':P[0].m===10?'S1 XOAY CHÙY  •  S2 NHẢY ĐẬP CẢNH BÁO  •  S3 THIẾT ĐẦU':P[0].m===9?'S1 / S2 BẤM LẠI KHI LÓE  •  S3 ĐIỀU HƯỚNG':P[0].m===8?'S1 + A TỎA  •  CẦN NGẮM S2  •  S3 → A':P[0].m===7?'S1 ↔ S2  •  A NỐI CHIÊU  •  S3 PHẢN ĐÒN':!P[0].m?'2 ĐÒN ĐỔI DẠNG  •  S1 / S2 BẤM LẠI KHI SÁNG':P[0].m===6?'S2 → A  •  S2 → S1  •  100 Ý GIỮ S2  •  4 ĐIỂM ULT':P[0].m===5?'T ĐỔI KIẾM   •   GIỮ S1 KHI DÙNG QUANG KIẾM':P[0].m===4?'A → A → A   •   S1 → BAY   •   S3 × 2':P[0].m===3?'S1 → BAY   •   S3 × 2   •   S2 trên không → DỊCH':P[0].m===2?'Quýt  ·  S2 → Ấn    /    S3 → giữ A':P[0].m?'Ma Bá  ·  2 1 3 3 R':'Ngũ Quả  ·  A A 1 2 3 R',800,282,23)
 ;[mode==='end'?'Đấu lại':'Tiếp tục',teams?'Chọn lại đội': 'Đổi cặp  ›  '+pairs[(pair+1)%pairs.length].map(i=>names[i].split(' ')[0]).join(' vs '),bot?'Chuyển sang bia tập':'Bật đối thủ máy','Đấu lại từ đầu','Toàn màn hình','Về sảnh'].forEach((s,i)=>{panel(535,320+i*78,530,63,i?'#2a3a55':'#167466');text(s,800,352+i*78,27)})
 }}
