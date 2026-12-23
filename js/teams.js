const berryPick=new Image();berryPick.src="assets/berry_pick.webp"
const ROUND_TICKS=120*60
let teams=null,picks=[],slots=[0,0],bout=1,clock43=0,ko43='',draft=false,portrait,audioJobs=[]
function ribbon(s,x,y,h,w){
 g.save();g.translate(x,y);g.transform(1,-.025,-.13,h>=100?1.19:1,0,0)
 g.font='italic bold '+h+'px Arial,DejaVu Sans,sans-serif';g.textAlign='center';g.textBaseline='middle'
 let f=g.createLinearGradient(0,-h*.45,0,h*.42)
 f.addColorStop(0,'#ad1206');f.addColorStop(.53,'#ff5106');f.addColorStop(.82,'#ffba22');f.addColorStop(1,'#fff3b3')
 g.lineJoin='miter';g.miterLimit=2.7
 for(let [col,b,dy] of [['#180a11',.155,.048],['#fff6dd',.105,0],['#77200b',.037,0]]){
 g.lineWidth=h*b;g.strokeStyle=col;g.strokeText(s,0,h*dy,w)}
 g.fillStyle=f;g.fillText(s,0,0,w);g.restore()
}
function card43(m,x,y,w,h,j,side=0){
 g.save();g.translate(x,y)
 let grad=g.createLinearGradient(0,0,0,h)
 grad.addColorStop(0,side===1?'#236894':side===2?'#ab3528':'#e79328')
 grad.addColorStop(.6,side===1?'#122e52':side===2?'#611520':'#763322');grad.addColorStop(1,'#130f20')
 g.fillStyle=grad;g.fillRect(0,0,w,h);g.strokeStyle='#ffda86';g.lineWidth=3;g.strokeRect(0,0,w,h)
 g.beginPath();g.rect(0,0,w,h);g.clip()
 if(m!=null){
 let z=Math.min(w*1.23,(h-26)*.81),hh=z*500/360
 if(m>=13)crop44(m,0,0,w,h-42,true);else if(m===12)g.drawImage(pick13,150,0,2048*w/(h-42),2048,0,0,w,h-42);else g.drawImage(portrait,m%6*360,Math.floor(m/6)*500,360,500,(w-z)/2,(h-hh)/2-12,z,hh)
 g.fillStyle='#100e1bec';g.fillRect(0,h-42,w,42)
 g.font='bold 24px Arial,DejaVu Sans,sans-serif';g.fillStyle='#fff6d2';g.textAlign='center';g.fillText(names[m],w/2,h-13,w-10)
 }else text('+',w/2,h/2,80,'#ffe7ad')
 if(j){disc(33,34,26,'#971c0e','#ffd267');brush40(String(j),32,34,31,false,true)}
 g.restore()
}
function page43(){
 let b=g.createLinearGradient(0,0,1600,900);b.addColorStop(0,'#381b29');b.addColorStop(.54,'#14182c');b.addColorStop(1,'#074051');g.fillStyle=b;g.fillRect(0,0,1600,900)
 for(let i=0;i<18;i++)for(let j=0;j<5;j++)arc(i*104,923,57+j*10,'#ebbd6428',3,Math.PI,Math.PI*2)
}
// Centre of the face, crop width and upper-body width in the portrait atlas.
const faces44=[[190,155,210,285],[188,165,215,285],[185,180,220,285],[180,175,215,285],[195,160,210,280],[182,165,215,285],[185,165,215,285],[185,165,215,285],[185,180,220,285],[185,185,220,285],[185,205,225,295],[185,175,215,275]]
function crop44(m,x,y,w,h,large){
 if(m===3){const sh=large?1152:680,sw=sh*w/h;g.drawImage(berryPick,1150-sw/2,large?0:112,sw,sh,x,y,w,h);return}
 if(m===14){const sh=large?756:390,sw=Math.round(sh*w/h);if(pick15.naturalWidth)g.drawImage(pick15,629-sw/2,large?0:168,sw,sh,x,y,w,h);return}
 if(m===13){
  // Centre on the visor, with more room for the torso on tall cards.
  const sh=large?720:380,sw=sh*w/h
  g.drawImage(pick14,790-sw/2,large?0:60,sw,sh,x,y,w,h)
  return
 }
 if(m===12){g.save();g.translate(x+w,y);g.scale(-1,1);g.drawImage(photo13,large?370:460,large?90:130,large?1320:980,large?1934:980,0,0,w,h);g.restore();return}
 const [cx,cy,f,b]=faces44[m],sw=Math.min(360,large?b*1.23:f),sh=Math.min(500,sw*h/w)
 const sx=Math.max(0,Math.min(360-sw,cx-sw*.5)),sy=Math.max(0,Math.min(500-sh,cy-sh*(large?.32:.47)))
 g.drawImage(portrait,m%6*360+sx,Math.floor(m/6)*500+sy,sw,sh,x,y,w,h)
}
function rank44(j,x,y,size){
 g.save();g.translate(x,y);g.scale(size,size)
 blot40(0,0,49,49,12)
 let r=g.createLinearGradient(0,-69,0,35);r.addColorStop(0,'#ffaf10');r.addColorStop(.47,'#e13704');r.addColorStop(1,'#47090b')
 g.fillStyle=r;g.beginPath();g.moveTo(-32,19);g.bezierCurveTo(-56,-19,1,-25,-4,-81);g.bezierCurveTo(39,-45,11,-30,36,-10);g.bezierCurveTo(55,46,-11,55,-32,19);g.fill()
 g.font='italic bold 65px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round'
 for(let [color,n] of [['#461000',12],['#fff0a2',7],['#ffa415',3]]){g.lineWidth=n;g.strokeStyle=color;g.strokeText(j,0,0)}
 g.fillStyle='#ed4905';g.fillText(j,0,0);g.restore()
}
function drawDraft(){
 g.save();g.fillStyle='#171526';g.fillRect(0,0,1600,900)
 function wash(x,y,w,h,colors){
 let p=g.createLinearGradient(x,y,x,y+h);colors.forEach((c,i)=>p.addColorStop(i/(colors.length-1),c));g.fillStyle=p;g.fillRect(x,y,w,h)}
 wash(0,94,1600,710,['#ffd836','#f8980e','#a42e0a','#331626'])
 g.save();g.beginPath();g.rect(0,94,935,710);g.clip()
 for(let i=0;i<59;i++){g.fillStyle='#fff29d29';g.beginPath();g.moveTo(512,650);g.lineTo(i*36-550,82);g.lineTo(i*36-541+i%4*4,82);g.fill()}
 for(let i=2;i>=0;i--){
 let x=296*i,m=picks[i]
 if(m==null){disc(x+176,386,54,'#42201155','#ffef9888');text('+',x+176,386,68,'#ffedb3');continue}
 const layer=surface(475,696),old=g
 g=layer.getContext('2d')
 m===13?crop44(m,0,0,475,696,true):m===12?g.drawImage(pick13,140,90,1110,1110*696/475,0,0,475,696):crop44(m,0,0,475,696,true)
 g.globalCompositeOperation='destination-in'
 let mask=g.createLinearGradient(0,0,475,0)
 for(let [pos,alpha] of [[0,0],[.14,1],[.68,1],[.91,i===2?1:0],[1,0]])mask.addColorStop(pos,'rgba(0,0,0,'+alpha+')')
 g.fillStyle=mask;g.fillRect(0,0,475,696);g=old
 g.drawImage(layer,x-52,103)
 }
 wash(0,632,940,180,['#13131a00','#161019ed'])
 for(let i=0;i<3;i++){
 let x=296*i+61,m=picks[i]
 g.save();g.translate(x,157);g.rotate(Math.PI/2)
 blot40(106,0,145,23,13+i);panel(-16,-23,236,46,'#0b0808')
 if(m!=null){g.font='bold 30px Arial,DejaVu Sans,sans-serif';g.fillStyle='#fff8dc';g.scale(Math.min(1,209/g.measureText(names[m]).width),1);g.fillText(names[m],0,10)}
 g.restore();rank44(i+1,x+5,467,.96)
 }
 g.restore()
 wash(930,94,670,710,['#fffae6','#f8e6ba','#ecd29b'])
 for(let x of [0,930,1588])wash(x,94,11,710,['#e3bc67','#563019','#d29d42'])
 for(let y of [90,797]){line(0,y,1600,y,'#675423',12);line(0,y-3,1600,y-3,'#e9bc65',3)}
 for(let i=0;i<18;i++)for(let j=0;j<6;j++)arc(i*103,946-30*(i%2),53+j*10,'#ba9e5666',3,Math.PI,2*Math.PI)
 for(let i=0;i<2;i++){let x=i*1240;for(let j=0;j<7;j++)disc(x+60*j,-10,42+16*Math.cos(j*2),'#eed6a4','#b58842')}
 ribbon('Đội hình ra trận',309,64,80,531)
 text('TRIO ARENA    /    3 VS 3',760,53,25,'#eac682')
 text('Chọn đấu sĩ',1260,143,35,'#593017')
 names.forEach((s,m)=>{
 let x=971+m%5*120,y=200+Math.floor(m/5)*151,j=picks.indexOf(m)+1;g.save();g.translate(x,y);g.scale(.8,.8);x=y=0
 panel(x-5,y-5,143,143,'#422917',9)
 wash(x,y,133,133,['#2d2123','#a36127'])
 m===13?crop44(m,x,y,133,133,false):m===12?g.drawImage(pick13,168,165,1060,1060,x,y,133,133):crop44(m,x,y,133,133,false)
 g.lineWidth=j?6:3;g.strokeStyle=j?'#ffbd12':'#cea34c';g.strokeRect(x,y,133,133)
 if(j){g.fillStyle='#270b07a1';g.fillRect(x,y,133,133);g.save();g.beginPath();g.rect(x,y,133,133);g.clip();rank44(j,x+66,y+73,1.06);g.restore()}g.restore()
 })
 text('Chạm theo thứ tự ra trận  •  Chạm lại để bỏ chọn',463,749,28,'#fff4d6')
 line(957,651,1573,651,'#bd955d',2)
 for(let k=0;k<2;k++){
 let x=971+k*300
 panel(x-6,680,294,91,'#632e15',12)
 wash(x,686,282,79,picks.length<3?['#cab189','#946e4c']:k?['#37a89e','#075153']:['#ffcc20','#f07600'])
 text(k?'Đấu cùng bạn':'Đấu máy',x+141,725,33,'#fffbe0')
 }
 g.restore()
}
function choose43(x,y){
 let m=Math.floor((x-963)/120)+5*Math.floor((y-178)/151)
 if(x>=963&&x<1563&&y>=178&&y<631&&m<names.length){
 if(picks.includes(m))picks.splice(picks.indexOf(m),1);else if(picks.length<3)picks.push(m)
 }else if(x>=0&&x<930&&y>=95&&y<708)picks.splice(Math.min(2,Math.floor(x/296)),1)
 else if(picks.length===3&&y>=680&&y<=772&&x>=965&&x<=1561){
 draft=false;el('fighter').value=picks[0]
 if(x>=1262){roomChoice();return}
 el('solo').onclick();return
 }
 drawDraft()
}
function lineup(percent,waiting){
 page43();ribbon('3  VS  3',800,100,85,390)
 for(let i=0;i<2;i++)teams[i].forEach((m,j)=>card43(m,i?824+248*j:542-248*j,200+17*j,235,469,j+1,i+1))
 panel(160,761,1280,17,'#060812');if(percent)panel(160,761,12.8*percent,17,'#ffc356')
 text(waiting?'Đã tải 100% • Chờ đối thủ…':'Đang tải trận  '+percent+'%',800,821,30)
}
async function loadTeams(t,net){
 teams=t;loading=true;release();el('room').hidden=true;c.hidden=false
 try{
 const ids=[...new Set([32,33,...t.flat().flatMap(i=>atlasIds[i])])]
 let done=0,lastDraw=-Infinity
 lineup(0)
 const tasks=ids.map(i=>{const im=imgs[i]=new Image();im.src=sources[i];return im.decode()}).concat(audioJobs)
 await Promise.all(tasks.map(p=>p.then(()=>{done++;if(done===tasks.length||performance.now()-lastDraw>=32){lastDraw=performance.now();lineup(Math.floor(100*done/tasks.length),net&&done===tasks.length)}})))
 await new Promise(ok=>setTimeout(ok,320))
 if(!net){reset();last=stamp=prev=acc=count=spent=0;shown=''}
 }finally{loading=false}
}
function next43(){
 const old=P
 for(const a of old)if(!a.hp)slots[a.i]++
 if(slots.some(i=>i>=3)){mode='end';return}
 bout++;reset(false)
 for(const a of old)if(a.hp)P[a.i].hp=a.hp
}
function hud43(){
 for(let i=0;i<2;i++){
 let k=0
 teams[i].forEach((m,j)=>{
 if(j===slots[i])return
 const x=i?966+96*k:634-96*k;k++
 const out=j<slots[i]||j===slots[i]&&!P[i].hp
 g.save();if(out)g.globalAlpha=.45;badge(m,0,x,42,35);g.restore()
 if(out){for(let d of [-1,1]){line(x-25,42+d*23,x+25,42-d*23,'#360c05',15);line(x-25,42+d*23,x+25,42-d*23,'#ff4412',10)}}
 })
 if(!P[i].hp){let x=i?1510:90;for(let d of [-1,1])line(x-26,43+d*25,x+26,43-d*25,'#ff4412',11)}
 }
 ribbon('HIỆP '+bout,800,19,26,145)
 const sec=Math.max(0,Math.ceil((ROUND_TICKS-clock43)/60))
 brush40(String(Math.floor(sec/60)).padStart(2,'0'),760,58,42,false,true)
 brush40(String(sec%60).padStart(2,'0'),840,58,42,false,true)
 for(let y of [51,64])disc(800,y,3,'white')
}
function banner43(){
 const age=ko43?105-delay:delay>66?120-delay:66-delay
 g.save();g.translate(800,387);let z=Math.min(1,age/6+.4)+.07*Math.sin(Math.min(1,age/15)*Math.PI)
 g.scale(z,z);g.globalAlpha=Math.min(1,delay/9)
 blot40(0,0,510,76,7)
 ribbon(ko43||(delay>66?'HIỆP '+bout:'BẮT ĐẦU CHIẾN ĐẤU'),0,0,108,1050)
 g.restore()
}

