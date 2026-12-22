const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),cv=createCanvas(1280,720),sm=createCanvas(800,450)

global.document={createElement:()=>createCanvas(1,1),querySelector:()=>cv};global.window={};cv.setPointerCapture=()=>{}
cv.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight})
eval(fs.readFileSync('game.js','utf8').replace(/assets\/\d+\.(png|webp)/g,(f,ext)=>'data:image/'+ext+';base64,'+fs.readFileSync(f).toString('base64')).split('async function boot43()')[0]+`;(async()=>{await Promise.all(sources.map((src,i)=>{let im=new Image();imgs[i]=im;im.src=src;return im.decode()}))
function shot(name){paint();sm.getContext('2d').drawImage(cv,0,0,800,450);fs.writeFileSync(name+'.png',sm.toBuffer('image/png'))}
const eq=require('assert').strictEqual
function init(){bot=false;reset();delay=0}
function run(n){while(n--)step()}
function setup(gap=370){init();let [a,b]=P;b.x=a.x+gap;a.energy=90;return [a,b]}
pair=pairs.findIndex(p=>p[0]===3&&p[1]===8)
for(let n of [1,2])for(let dir of [1,-1])for(let dodge of [false,true]){
let [a,b]=setup();a.x=750;b.x=750+dir*460;a.depth=643;b.depth=831
press(3);run(14);press(8);eq(a.n,8);run(7);press(n);eq(a.n,n);eq(a.f,dir)
if(dodge)b.depth=643
run(84);eq(b.hp===12000,dodge);eq(a.flight>0,true);eq(a['air'+n]>0,true)
}
let [a,b]=setup();press(3);run(7);press(1);eq(a.kind,'triple');run(37);press(8);eq(a.n,8)
;[a,b]=setup();a.r=100;press(3);run(15);press(4);eq(a.n,4);run(55);eq(b.hp<12000,true)
;[a,b]=setup();press(3);run(16);press(3);run(48);eq(height(a),0)
pair=pairs.findIndex(p=>p[0]===6&&p[1]===8)
;[a,b]=setup();eq(showButton41(a,3),false);eq(usable41(a,4,0,false),false);shot('/tmp/locked')
a.r=100;eq(usable41(a,4,0,false),true);shot('/tmp/ready')
for(const i of [1,2,4]){[a,b]=setup();a.r=100;press(i);eq(a.n,i)}
console.log('Berry & Mage OK')
})()`)
