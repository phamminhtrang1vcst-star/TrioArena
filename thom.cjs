const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),cv=createCanvas(1280,720),sm=createCanvas(800,450)

global.document={createElement:()=>createCanvas(1,1),querySelector:()=>cv};global.window={};cv.setPointerCapture=()=>{}
cv.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight})
eval(fs.readFileSync('game.js','utf8').replace(/assets\/\d+\.(png|webp)/g,(f,ext)=>'data:image/'+ext+';base64,'+fs.readFileSync(f).toString('base64')).split('async function boot43()')[0]+`;(async()=>{await Promise.all(sources.map((src,i)=>{let im=new Image();imgs[i]=im;im.src=src;return im.decode()}))
function shot(name){paint();sm.getContext('2d').drawImage(cv,0,0,800,450);fs.writeFileSync(name+'.png',sm.toBuffer('image/png'))}
const eq=require('assert').strictEqual
function init(){bot=false;reset();delay=0}
function run(n){while(n--)step()}
function setup(gap=370){init();let [a,b]=P;b.x=a.x+gap;a.energy=90;return [a,b]}
pair=pairs.findIndex(p=>p[0]===9&&p[1]===8)
for(let f of [1,-1])for(let n=0;n<=4;n++){
 let [a,b]=setup(191);a.x=800;a.f=f;b.x=a.x+191*f;b.f=-f;a.r=100
 press(n);let hits=0,chain=new Set()
 for(let i=0;i<240;i++){
 let hp=b.hp;step();if(hp>b.hp)hits++
 if(a.n<0)break
 if(!n){chain.add(a.chain);if(normalReady(a))normalInput(a)}
 if((n===1||n===2)&&a.t===19)press(n)
 if(a.t===[8,47,19,26,78][n]&&!freeze)shot('p'+n+f)
 }
 console.log(f,n,hits,chain.size,a.intent,b.stun);eq(hits,[11,4,4,9,17][n])
}
let [a,b]=setup(160);a.r=100;press(4);run(25);substitute(b);let hp=b.hp;run(105);eq(b.hp,hp);eq(b.escape>0,true)
;[a,b]=setup(160);a.intent=3;press(1);eq(a.cd[1],378);eq(a.intent,0)
;[a,b]=setup(160);press(2);a.t=19;press(2);resolve(b,200,20,0,0);eq(a.inv,17);eq(a.hp,12000)
console.log("OK")
})()`)
