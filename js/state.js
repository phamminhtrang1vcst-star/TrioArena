
const c=document.querySelector('canvas');let g=c.getContext('2d',{alpha:false})
g.scale(.8,.8)
let online=false,seat=0;let lost=0,scenery,stone,wanted=0,queued=null,reading='Đang đo…',lite=false
const halos=new Map(),icons=new Map()
function surface(w,h){
 let t=document.createElement('canvas');t.width=w;t.height=h;return t
}
let time=0;
const sources=['assets/00.png','assets/01.png','assets/02.png','assets/03.webp','assets/04.png','assets/05.png','assets/06.png','assets/07.png','assets/08.webp','assets/09.webp','assets/10.webp','assets/11.png','assets/12.webp','assets/13.webp','assets/14.webp','assets/15.png','assets/16.webp','assets/17.webp','assets/18.webp','assets/19.webp','assets/20.webp','assets/21.webp','assets/22.webp','assets/23.webp','assets/24.webp','assets/25.webp','assets/26.webp','assets/27.webp','assets/28.webp','assets/29.webp','assets/30.webp','assets/31.webp','assets/32.png','assets/33.png','assets/34.webp','assets/35.webp','assets/36.webp','assets/37.webp','assets/38.webp','assets/39.webp','assets/40.webp','assets/41.webp','assets/42.webp','assets/43.webp','assets/44.webp','assets/45.webp','assets/46.webp','assets/47.webp','assets/48.webp','assets/49.webp','assets/50.webp','assets/51.webp','assets/52.webp','assets/53.webp']
const imgs=[],atlasIds=[[4,5,...Array.from({length:20},(_,i)=>34+i)],[0,1,2,6],[7,8,9,10],[11,12,13,14],[15],[16,17,18],Array.from({length:13},(_,i)=>19+i)]
let loading=false
async function loadPair(index){
 if(loading)return
 loading=true
 release()
 const msg=document.querySelector('p')
 msg.textContent='Đang tải đấu sĩ…'
 c.hidden=true;msg.hidden=false
 try{
  const active=new Set([32,33,...pairs[index].flatMap(m=>atlasIds[m])])
  for(let i=0;i<imgs.length;i++)if(!active.has(i))imgs[i]=null
  const jobs=[]
  for(const i of active){
   if(!imgs[i]||imgs[i].complete&&!imgs[i].naturalWidth){const im=new Image();im.src=sources[i];imgs[i]=im}
   jobs.push(imgs[i].decode())
  }
  await Promise.all(jobs)
  pair=index;reset();last=stamp=prev=acc=count=spent=0;shown=''
  msg.onclick=null;c.hidden=false;msg.hidden=true
 }catch(err){
  msg.textContent='Không tải được ảnh. Chạm để thử lại.'
  msg.onclick=()=>loadPair(index)
 }finally{loading=false}
}
let cam=0,side=0,score=[0,0],P,frame,mode,result,joy=0,jy=0,bot=true,shake=0,delay,freeze=0,plumSlow=0,audio,keys=new Set,held=new Map
const names=['Ngũ Quả Sư Phụ','Ma Bá Thiên Vương'],colors=['#53f5da','#ff7362'],floor=753
const skills=[['Liên hoàn','Thiên Sơn Bạo Vũ Cước','Lưỡng Nghi Thái Cực Trận','Kinh Thiên Thiết Đầu Chùy','Bách Bội Chí Tôn Ba Động Quyền'],['Liên hoàn','Xích Thố Xung Kích','Hắc Ám Lôi Trận','Ma Vương Liên Trảm','Thiên Ma Hủy Diệt Pháo','Toái Thiên Trảm']]
const timing=[[[6,21,0],[12,70,600],[10,76,720],[16,80,840],[14,78,0]],[[6,21,0],[14,22,300],[14,25,420],[11,27,480],[36,76,0],[22,41,0]]]
let waves=[],pair=0
const pairs=[[2,1],[2,0],[1,2],[0,2],[0,1],[1,0]]
names.push('Quýt Kiếm Sĩ')
skills.push(['Ngũ Liên','Kiếm Khí','Lướt Khắc Ấn','Kiếm Tốc','Ngũ Trọng Kiếm Khí'])
timing.push([[7,22,0],[10,29,240],[4,24,480],[4,19,780],[9,68,0]])
