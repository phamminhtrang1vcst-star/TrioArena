const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),cv=createCanvas(1280,720),sm=createCanvas(800,450)

global.document={createElement:()=>createCanvas(1,1),querySelector:()=>cv};global.window={};cv.setPointerCapture=()=>{}
cv.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight})
eval(fs.readFileSync('game.js','utf8').replace(/assets\/\d+\.(png|webp)/g,(f,ext)=>'data:image/'+ext+';base64,'+fs.readFileSync(f).toString('base64')).split('async function boot43()')[0]+`;(async()=>{await Promise.all(sources.map((src,i)=>{let im=new Image();imgs[i]=im;im.src=src;return im.decode()}))
function shot(name){paint();sm.getContext('2d').drawImage(cv,0,0,800,450);fs.writeFileSync(name+'.png',sm.toBuffer('image/png'))}
const eq=require('assert').strictEqual
function init(){bot=false;reset();delay=0}
function run(n){while(n--)step()}
function setup(gap=370){init();let [a,b]=P;b.x=a.x+gap;a.energy=90;return [a,b]}
for(let m=0;m<7;m++){
 pair=pairs.findIndex(p=>p[0]===m)
 let [a,b]=setup(180)
 press(0)
 const len=a.len,at=linkTick(a)
 for(let i=0;i<40&&a.t<at-2;i++)step()
 eq(a.confirm,true);press(0);eq(a.queue,0)
 run(2);eq(a.chain,2);eq(a.t,0);eq(a.n,0)
 console.log('link',m,at,len)
 ;[a,b]=setup(600);press(0);run(at-1);press(0);run(1);eq(a.chain,1);eq(a.n,0)
 run(len-at);eq(a.chain,2)
 ;[a,b]=setup(180);press(0);run(at+2);keys.add('ArrowLeft');press(0);eq(a.f,-1);eq(a.chain,2)
 ;[a,b]=setup(185);keys.add('KeyA')
 let seen=new Set()
 for(let i=0;i<125;i++){step();seen.add(a.chain);if(i%15===0)paint()}
 console.log('chain',m,[...seen])
}
let [a,b]=setup(900),x=a.x;press(8);run(13);eq(Math.round(a.x-x),390)
;[a,b]=setup(900);x=a.x;keys.add('ArrowRight');keys.add('ArrowUp');run(8);eq(Math.round(Math.hypot(a.x-x,a.depth-737)),48)
;[a,b]=setup(180);a.fly=a.flightSpan=35;a.launchY=0
let samples=[];for(let j=0;j<=35;j++){samples.push(height(a));step()}
eq(samples[0],0);eq(samples[35],0);eq(Math.max(...samples)>130,true)
pair=pairs.findIndex(p=>p[0]===0&&p[1]===1);[a,b]=setup(180);press(0);run(14);shot('OpenLink')
console.log('cadence ok')
})()`)
