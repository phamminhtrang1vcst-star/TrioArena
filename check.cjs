const fs=require('fs'),assert=require('assert')
const ctx=new Proxy({measureText:()=>({width:50})},{get:(o,k)=>o[k]||(()=>ctx)})
const cv={width:1280,height:720,getContext:()=>ctx,style:{},addEventListener(){}}
global.Image=class{constructor(){this.width=this.height=this.naturalWidth=1254}}
global.document={querySelector:()=>cv,createElement:()=>cv};global.window={}
eval(Array.from(fs.readFileSync(__dirname+'/index.html','utf8').matchAll(/<script src="([^"]+)"/g),m=>fs.readFileSync(__dirname+'/'+m[1].split('?')[0],'utf8')).join('\n').split('async function boot43()')[0]+`
sources.forEach((v,i)=>imgs[i]=new Image())
portrait=new Image();draft=true;choose43(1250,543);choose43(1000,240);choose43(1140,240)
assert.deepEqual(picks,[12,0,1]);draft=false
bot=false
for(let dir of [-1,1])for(let m=0;m<12;m++)for(let seq of ['0','11','22','12','21','101','3','4','miss']){
 teams=[[12,0,1],[m,2,3]];reset();delay=0;let [a,b]=P;a.r=100;a.f=dir;b.f=-dir;a.x=800;b.x=a.x+dir*(seq==='miss'?930:190);press(seq==='miss'?4:+seq[0]);let k=1
 for(let i=0;i<180;i++){step();if(seq==='0'&&normalReady(a))normalInput(a);if(k<seq.length&&a.t===12&&seq!=='miss')press(+seq[k++]);if(i%12===0&&m===0)paint()}
 if(!m)console.log(seq,a.variant,a.chain,12000-b.hp)
 assert(seq==='miss'?b.hp===12000:b.hp<12000)
 assert(Number.isFinite(a.x+b.x+b.hp))
 if(seq==='0')assert.equal(a.chain,5)
}
console.log('216 OK')
for(let dir of [-1,1])for(let m=0;m<13;m++)for(let seq of ['0','1','2','21','4','42','miss']){
 teams=[[13,0,1],[m,2,3]];reset();delay=0;let [a,b]=P;a.r=100;a.f=dir;b.f=-dir;a.x=800;b.x=a.x+dir*(seq==='miss'?950:seq==='2'?240:190)
 const startX=a.x;let maxChain=0,returned=false,ultS2=false
 press(seq==='miss'?4:+seq[0])
 for(let i=0;i<180;i++){
  step();if(seq==='0'&&normalReady(a)&&maxChain<5)normalInput(a);if(a.chain>maxChain)maxChain=a.chain
  if(seq==='21'&&a.n===2&&a.t===10)press(1)
  if(seq==='21'&&a.variant==='blinkBack'&&a.t===18&&Math.abs(a.x-startX)<4)returned=true
  if(seq==='42'&&a.n===4&&a.t===63)press(2)
  if(seq==='42'&&a.n===2&&a.variant==='storm'&&i>60)ultS2=true
  if(i%15===0&&m===0)paint()
 }
 if(!m&&dir===1)console.log('grape',seq,12000-b.hp)
 assert(seq==='miss'?b.hp===12000:b.hp<12000);assert(Number.isFinite(a.x+b.x+b.hp))
 if(seq==='0')assert.equal(maxChain,5)
 if(seq==='21')assert(returned)
 if(seq==='42')assert(ultS2)
}
teams=[[13,0,1],[12,2,3]];reset();delay=0;draft=true;picks=[];drawDraft();choose43(1363,520);assert.deepEqual(picks,[13]);draft=false;lineup(100,false)
let grapeTiles=0
ctx.drawImage=(img,...args)=>{
 if(img===imgs[68]){assert(args.every(Number.isFinite));grapeTiles++}
}
for(const pose of [{},{walk:1},{jump:10},{stun:4},{prone:8},{n:8},{n:0,chain:1},{n:0,chain:2},{n:1},{n:2},{n:4,t:1},{n:4,t:30}]){
 const a={...P[0],...pose},before=grapeTiles
 assert(Number.isFinite(height(a)))
 grapeDraw(a)
 assert(grapeTiles>before)
}
console.log('GRAPE 182 OK + 12 render checks')
for(let dir of [-1,1])for(let m=0;m<15;m++)for(let seq of ['0','1','111','222','12','4','miss']){
 teams=[[14,0,1],[m,2,3]];reset();delay=0;let [a,b]=P;a.r=100;a.f=dir;b.f=-dir;a.x=800;b.x=a.x+dir*(seq==='miss'?1200:190)
 step();press(seq==='miss'?4:+seq[0]);let k=1,max=0
 for(let i=0;i<220;i++){step();if(seq==='0'&&normalReady(a)&&max<6)normalInput(a);max=Math.max(max,a.chain||0);if(k<seq.length&&a.n>0&&a.t===a.len-5)press(+seq[k++]);paint()}
 if(m===0&&dir===1)console.log('peach',seq,12000-b.hp,max,a.chakra)
 assert(seq==='miss'?b.hp===12000:b.hp<12000,seq+' '+m);assert(Number.isFinite(a.x+b.x+b.hp));if(seq==='0')assert.equal(max,6)
}
draft=true;picks=[];drawDraft();choose43(971+4*120+20,200+2*151+20);assert.deepEqual(picks,[14]);picks=[14,0,1];drawDraft();draft=false;teams=[[14,0,1],[13,2,3]];lineup(100,false)
teams=[[14,0,1],[11,2,3]];reset();delay=0;{let [pa,pb]=P;peachTick(pa);pb.x=pa.x+140;pa.peachBits=15;pa.r=100;peachAct(pa,4);assert(pa.special&&Number.isFinite(height(pa)));pa.t=64;pb.hp=1500;peachStep(pa);assert.equal(pb.hp,840);assert.equal(pb.m,11);assert.equal(pa.m,14);assert.deepEqual(teams,[[14,0,1],[11,2,3]])}
console.log('PEACH OK')
for(const dir of [-1,1])for(const timing of [2,4,9,15]){
 teams=[[14,1,2],[9,3,4]];reset();delay=0
 const [a,b]=P;a.x=800;b.x=800+dir*190;a.f=dir;b.f=-dir;press(0)
 let hp=b.hp,count=0
 for(let i=0;i<180&&count<6;i++){
  step()
  if(a.n===0&&a.chain<6&&a.t===timing)press(0)
  if(b.hp!==hp){count++;hp=b.hp;assert.equal(a.chain,count);assert.equal(!!b.prone,count===6)}
  if(count&&count<6)assert(b.stun>0&&!b.prone)
 }
 assert.equal(count,6);assert.equal(hp,11480)
}
for(let m=0;m<15;m++)for(let v=0;v<15;v++)for(let dir of [-1,1]){
 teams=[[m,1,2],[v,3,4]];reset();delay=0
 const [a,b]=P;a.x=800;b.x=800+175*dir;a.f=dir;b.f=-dir;b.escape=900
 keys.add('KeyA')
 let hp=b.hp,count=0,free=0
 for(let i=0;i<650&&!b.safe;i++){
  step()
  if(b.hp<hp){hp=b.hp;count++}
  if(count&&!b.stun&&!b.fly&&!b.fall&&!b.bounce&&!b.prone&&!b.bind&&!b.safe)free++
 }
 assert(b.safe&&b.escape>0&&free===0&&count>=3,[m,v,dir,count,free]);assert(!resolve(a,100,20,0));assert.equal(b.hp,hp)
}
keys.clear()
for(const state of ['stun','bind','fly','bounce','fall']){
 teams=[[14,1,2],[9,3,4]];reset();delay=0
 const [a,b]=P;b.escape=900
 for(let i=0;i<BREAK_LIMIT;i++){
  if(i===80)floorHit(b)
  if(i===85){assert(resolve(a,50,15,0,1)&&b.swept);b.contactFX=null;b.fly=freeze=0}
  if(!b.prone)b[state]=6
  step()
 }
 assert(b.breakFall&&b.prone)
 for(let i=0;i<12;i++)step()
 assert(b.safe&&!b.stun&&!b.prone&&!b.bind&&b.escape>0)
 for(let i=0;i<RISE_SAFE;i++)step()
 assert(resolve(a,100,10,0,1))
}
console.log('450 matchups + 5 recovery tests OK')
keys.clear();bot=false
for(let m=0;m<15;m++){
 teams=[[3,1,2],[m,4,5]];reset();delay=0
 const [a,b]=P
 press(3);assert(a.flight>0)
 for(let i=0;i<237;i++){
  assert(a.flight||a.down)
  for(let n of [0,1,2,3,4])assert(!resolve(b,100,30,0,n))
  assert(a.hp===12000&&!a.stun&&!a.bind)
  step()
 }
 assert(!a.flight&&!a.down)
 assert(resolve(b,100,30,0,1))
}
for(const delta of [1,0,-1]){
 teams=[[3,1,2],[9,4,5]];reset()
 for(let i=0;i<120;i++)step()
 assert.equal(clock43,0)
 P[0].hp=5000+delta;P[1].hp=5000
 for(let i=0;i<7199;i++)step()
 assert(!ko43&&clock43===7199)
 freeze=2;step()
 assert(ko43&&clock43===7200)
 assert.deepEqual(score,[+(delta>=0),+(delta<=0)])
 for(let i=0;i<105;i++)step()
 assert.equal(bout,2);assert.equal(clock43,0)
 assert.deepEqual(slots,[+(delta<=0),+(delta>=0)])
 assert.equal(P[0].hp,delta>0?5001:12000);assert.equal(P[1].hp,delta<0?5000:12000)
}
console.log('V4 flight + timeout OK')
`)
