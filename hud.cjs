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
let [a,b]=setup(210);a.r=100;press(4)
for(let i=0;i<170;i++){step();if(b.hits===11&&freeze===1)shot('/tmp/f40')}
eq(controls.length,6);eq(b.displayHits,17)
console.log('ok')
})()`)
