const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),cv=createCanvas(1280,720),sm=createCanvas(800,450)

global.document={createElement:()=>createCanvas(1,1),querySelector:()=>cv};global.window={};cv.setPointerCapture=()=>{}
cv.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight})
eval(fs.readFileSync('game.js','utf8').replace(/assets\/\d+\.(png|webp)/g,(f,ext)=>'data:image/'+ext+';base64,'+fs.readFileSync(f).toString('base64')).split('async function boot43()')[0]+`;(async()=>{await Promise.all(sources.map((src,i)=>{let im=new Image();imgs[i]=im;im.src=src;return im.decode()}))
function shot(name){paint();sm.getContext('2d').drawImage(cv,0,0,800,450);fs.writeFileSync(name+'.png',sm.toBuffer('image/png'))}
const eq=require('assert').strictEqual
pair=0
function init(){bot=false;reset();delay=0}
function run(n){while(n--)step()}
function setup(gap=370){init();let [a,b]=P;b.x=a.x+gap;a.energy=90;return [a,b]}
let [a,b]=setup();act(a,2);run(10);eq(a.windowM>0,true);eq(a.r,25);act(a,1);eq(a.v,2);run(45);eq(a.r,50);eq(b.hp,11540)
;[a,b]=setup();act(a,2);run(10);act(a,0);eq(a.v,5);run(54);eq(b.hp,11600)
;[a,b]=setup();act(a,2);run(11);joy=-1;act(a,2);eq(a.v,4);joy=0;run(24);eq(a.energy,40)
;[a,b]=setup();act(a,2);run(3);resolve(b,100,15,0,0);eq(a.hp,11970);eq(a.v,6);eq(a.energy,50)
;[a,b]=setup();resolve(b,100,15,0,0);act(a,2);eq(a.energy,30);eq(a.v,6)
;[a,b]=setup();joy=1;run(14);act(a,2);eq(a.v,7)
;[a,b]=setup(165);keys.add('KeyA');run(105);console.log('combo',a.chain,b.hp)
;[a,b]=setup();a.r=100;act(a,4);run(180);eq(b.hp,11050)
console.log('tests ok')
init();shot('Perf'); [a,b]=P;act(a,1);run(36);console.log(a.r,b.hp);run(600);keys.add('Digit2');act(a,2);run(22);console.log(a.v);run(51);a.r=100;act(a,4);run(20);shot('VanKiem');run(161);console.log(b.hp)
for(pair=0;pair<42;pair++){init();bot=true;for(let i=0;i<700;i++){step();if(i%110===0)paint()}}
console.log('pass')
})()`)
