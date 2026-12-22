const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),cv=createCanvas(1280,720),sm=createCanvas(800,450)

global.document={createElement:()=>createCanvas(1,1),querySelector:()=>cv};global.window={};cv.setPointerCapture=()=>{}
cv.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight})
eval(fs.readFileSync('game.js','utf8').replace(/assets\/\d+\.(png|webp)/g,(f,ext)=>'data:image/'+ext+';base64,'+fs.readFileSync(f).toString('base64')).split('async function boot43()')[0]+`;(async()=>{await Promise.all(sources.map((src,i)=>{let im=new Image();imgs[i]=im;im.src=src;return im.decode()}))
function shot(name){paint();sm.getContext('2d').drawImage(cv,0,0,800,450);fs.writeFileSync(name+'.png',sm.toBuffer('image/png'))}
const eq=require('assert').strictEqual
function init(){bot=false;reset();delay=0}
function run(n){while(n--)step()}
function setup(gap=370){init();let [a,b]=P;b.x=a.x+gap;a.energy=90;return [a,b]}
pair=pairs.findIndex(p=>p[0]===6&&p[1]===1)
for(let z of [643,737,831]){
 let [a,b]=setup(480); a.depth=643;b.depth=z;a.cd[2]=400
 let hp=b.hp;press(1)
 for(let i=0;i<36&&frame<24;i++){
  let old=a.cd[2],before=frame,health=b.hp;step()
  let expected=old-(frame-before)
  eq(a.cd[2],b.hp<health?Math.ceil(expected/2):expected)
 }
 eq(frame,24);paint()
 eq(hp-b.hp,z===831?0:260)
 eq(a.cd[2],z===831?376:187)
}
let [a,b]=setup(175);let x=a.x;press(0);run(7);eq(a.x>x,true)
;[a,b]=setup(175);a.chain=4;a.last=frame;press(0);run(17);eq(a.x>b.x,true)
for(let side of [0,1]){
 pair=pairs.findIndex(p=>p[side]===6&&p[1-side]===1)
 let actors=setup(310),m=actors[side],v=actors[1-side],hp=v.hp
 m.r=100;act(m,4);run(61);eq(mageLock(),m)
 let pos=P.map(p=>p.x)
 for(let i=0;i<119;i++){press(8);escapeInput(v);act(v,0);step();eq(v.n,-1);eq(P[0].x,pos[0]);eq(P[1].x,pos[1])}
 eq(hp-v.hp,950);run(8);eq(m.n,-1);eq(v.stun,0);act(v,0);eq(v.n,0)
}
console.log('banana ok')
})()`)
