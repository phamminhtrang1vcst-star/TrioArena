const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),cv=createCanvas(1280,720),sm=createCanvas(800,450)

global.document={createElement:()=>createCanvas(1,1),querySelector:x=>x==='canvas'?cv:{}};global.window={};cv.setPointerCapture=()=>{}
cv.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight})
eval(fs.readFileSync('game.js','utf8').replace(/assets\/\d+\.(png|webp)/g,(f,ext)=>'data:image/'+ext+';base64,'+fs.readFileSync(f).toString('base64')).split('async function boot43()')[0]+`;(async()=>{
const eq=require('assert').strictEqual
global.innerWidth=1600;global.innerHeight=900;global.requestAnimationFrame=()=>{}
const tap=(pointerId,x,y)=>c.onpointerdown({pointerId,clientX:x,clientY:y,preventDefault(){},timeStamp:performance.now()})
await loadPair(pairs.findIndex(p=>p[0]===2))
eq(c.hidden,false);bot=false;delay=0
tap(1,90,719);tap(2,1407,719);eq(held.size,2);eq(P[0].n,0);eq(P[0].f,-1)
loop(100);eq(stats.samples,1)
c.onpointercancel({pointerId:2});eq(held.size,1);eq(joy,-1)
c.onlostpointercapture({pointerId:1});eq(joy,0)
tap(3,490,869);eq(details,true);tap(4,480,819);eq(lite,true)
loop(155);eq(stats.stalls,1);tap(4,480,819);eq(lite,false)
tap(4,480,819);eq(quality,0)
tune(42,18);tune(45,16);eq(lite,true)
for(let i=0;i<4;i++)tune(60,7)
eq(lite,false)
for(let k=1;k<=61;k++)loop(155+k*1000/60)
paint();fs.writeFileSync('mobile-check.png',cv.toBuffer('image/png'))
tap(5,250,719);onblur();eq(held.size,0);eq(mode,'pause');eq(joy,0)
menu(0);global.innerWidth=900;global.innerHeight=1600
tap(6,900-719,245);eq(joy,1);tap(7,900-822,1138);eq(P[0].n,8)
console.log('touch & performance tests passed')
})()`)
