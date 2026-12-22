const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),cv=createCanvas(1280,720),sm=createCanvas(800,450)

global.document={createElement:()=>createCanvas(1,1),querySelector:x=>x==='canvas'?cv:{}};global.window={};cv.setPointerCapture=()=>{}
cv.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight})
eval(fs.readFileSync('game.js','utf8').replace(/assets\/\d+\.(png|webp)/g,(f,ext)=>'data:image/'+ext+';base64,'+fs.readFileSync(f).toString('base64')).split('async function boot43()')[0]+`;(async()=>{
const eq=require('assert').strictEqual
let min=1e10,max=0
for(let i=0;i<pairs.length;i++){
 await loadPair(i)
 eq(c.hidden,false);eq(pair,i)
 const mem=imgs.reduce((s,img)=>s+(img?img.width*img.height*4:0),0)
 min=Math.min(mem,min);max=Math.max(mem,max)
 delay=0;bot=false
 for(let p of P){p.r=100;p.energy=100}
 paint()
 act(P[0],4)
 for(let t=0;t<190;t++){step();if(t%9===0)paint()}
}
console.log('90 pairs decoded',min,max)
pair=pairs.findIndex(p=>p[0]===2&&p[1]===1)
await loadPair(pair);delay=0
let [a,b]=P;a.n=0;b.fly=22
for(let i=0;i<6;i++)resolve(a,1,8,0,0)
eq(b.prone,0);eq(b.fly>0,true);eq(b.inv,0)
reset();delay=0;[a,b]=P
b.stun=210;for(let i=0;i<180;i++)step()
eq(b.safe,0);eq(b.stun,30)
reset();delay=0;[a,b]=P
for(let i=0;i<13;i++)resolve(a,1,10,0,0)
eq(b.inv,0);eq(b.prone,0)
console.log('limits ok')
reset();delay=0;[a,b]=P
a.n=0;a.chain=1;b.fly=30
resolve(a,1200,10,0,0);eq(tier(b),1)
resolve(a,1200,10,0,0);eq(b.damage,1080);eq(tier(b),2)
resolve(a,1200,10,0,0);eq(b.damage,840);eq(tier(b),3)
combatTick(b);eq(b.inv,60);eq(tier(b),0)
reset();delay=0;[a,b]=P;floorHit(b)
eq(resolve(a,100,12,0,0),false)
eq(resolve(a,100,12,0,1),true);eq(b.fly,48)
floorHit(b);eq(resolve(a,100,12,0,1),false)
console.log('protection and sweep ok')
})()`)
