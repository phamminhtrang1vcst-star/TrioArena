const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),cv=createCanvas(1280,720),sm=createCanvas(800,450)

global.document={createElement:()=>createCanvas(1,1),querySelector:()=>cv};global.window={};cv.setPointerCapture=()=>{}
cv.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight})
eval(fs.readFileSync('game.js','utf8').replace(/assets\/\d+\.(png|webp)/g,(f,ext)=>'data:image/'+ext+';base64,'+fs.readFileSync(f).toString('base64')).split('async function boot43()')[0]+`;(async()=>{await Promise.all(sources.map((src,i)=>{let im=new Image();imgs[i]=im;im.src=src;return im.decode()}))
function shot(name){paint();sm.getContext('2d').drawImage(cv,0,0,800,450);fs.writeFileSync(name+'.png',sm.toBuffer('image/png'))}
const eq=require('assert').strictEqual
function init(){bot=false;reset();delay=0}
function run(n){while(n--)step()}
function setup(gap=370){init();let [a,b]=P;b.x=a.x+gap;a.energy=90;return [a,b]}
pair=pairs.findIndex(p=>p[0]===0&&p[1]===1)
for(const [n,power,duration] of [[0,2.5,5],[1,6,9],[2,6,9],[3,6,9],[4,11,14]]){
 let [a,b]=setup(180)
 b.inv=30;resolve(a,50,5,0,n);eq(shake,0)
 b.inv=0;resolve(a,50,5,0,n);eq(shakePower,power);eq(shake,duration)
 let start=g.getTransform();paint();eq(g.getTransform().e,start.e)
 freeze=16;run(duration);eq(shake,0)
}
setup(650);press(0);run(15);eq(shake,0)
console.log('shake ok')
})()`)