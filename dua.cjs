const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),cv=createCanvas(1280,720),sm=createCanvas(800,450)

global.document={createElement:()=>createCanvas(1,1),querySelector:()=>cv};global.window={};cv.setPointerCapture=()=>{}
cv.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight})
eval(fs.readFileSync('game.js','utf8').replace(/assets\/\d+\.(png|webp)/g,(f,ext)=>'data:image/'+ext+';base64,'+fs.readFileSync(f).toString('base64')).split('async function boot43()')[0]+`;(async()=>{await Promise.all(sources.map((src,i)=>{let im=new Image();imgs[i]=im;im.src=src;return im.decode()}))
function shot(name){paint();sm.getContext('2d').drawImage(cv,0,0,800,450);fs.writeFileSync(name+'.png',sm.toBuffer('image/png'))}
const eq=require('assert').strictEqual
function init(){bot=false;reset();delay=0}
function run(n){while(n--)step()}
function setup(gap=370){init();let [a,b]=P;b.x=a.x+gap;a.energy=90;return [a,b]}
pair=pairs.findIndex(p=>p[0]===7&&p[1]===2)
for(let n of [0,1,2,3,4]){
 let [a,b]=setup(203);a.r=100
 if(!n)keys.add('KeyA');press(n)
 let hits=0
 for(let i=0;i<170;i++){
  let hp=b.hp;step();if(hp>b.hp)hits++
  if(i%12===0)paint()
  if(a.t===[12,23,21,24,79][n]&&(n||a.chain===5))shot('dua'+n)
  if(!n&&hits===8)keys.clear()
 }
 console.log(n,hits,12000-b.hp);eq(hits>0,true);if(n===4)eq(hits,9)
}
let [a,b]=setup(185);press(3);run(6);eq(resolve(b,80,10,0,0),false);eq(a.hp,12000);run(5);eq(b.hp,11602)
;[a,b]=setup(185);press(1);run(18);press(2);eq(a.comboDu,true);eq(a.n,2)
;[a,b]=setup(-300);let hp=b.hp;press(1);run(45);eq(b.hp,hp)
console.log("Dua OK")
})()`)
