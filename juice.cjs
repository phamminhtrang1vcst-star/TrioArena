const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),cv=createCanvas(1280,720),sm=createCanvas(800,450)

global.document={createElement:()=>createCanvas(1,1),querySelector:()=>cv};global.window={};cv.setPointerCapture=()=>{}
cv.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight})
eval(fs.readFileSync('game.js','utf8').replace(/assets\/\d+\.(png|webp)/g,(f,ext)=>'data:image/'+ext+';base64,'+fs.readFileSync(f).toString('base64')).split('async function boot43()')[0]+`;(async()=>{await Promise.all(sources.map((src,i)=>{let im=new Image();imgs[i]=im;im.src=src;return im.decode()}))
function shot(name){paint();sm.getContext('2d').drawImage(cv,0,0,800,450);fs.writeFileSync(name+'.png',sm.toBuffer('image/png'))}
const eq=require('assert').strictEqual
function init(){bot=false;reset();delay=0}
function run(n){while(n--)step()}
function setup(gap=370){init();let [a,b]=P;b.x=a.x+gap;a.energy=90;return [a,b]}
pair=pairs.findIndex(p=>p[0]===1&&p[1]===2)
let [a,b]=setup(180)
press(0);run(a.pre);eq(freeze,2);let tick=frame;run(2);eq(frame,tick);eq(b.contactFX.side,-1);shot('impact33')
;[a,b]=setup(180);b.slow=60;press(1);run(a.pre);eq(freeze,3);eq(b.fly,48)
run(3);let zs=[]
for(let i=0;i<48;i++){zs.push(height(b));if(i===24){eq(shadowScale(b)<.8,true);shot('air33')}step()}
eq(zs[1]>zs[0]&&zs[24]>zs[23]&&zs[47]<zs[46],true)
eq(b.rebound,true);run(30);eq(b.prone>0,true);eq(shadowScale(b),1);run(4);shot('ground33')
console.log('juice ok')
})()`)
