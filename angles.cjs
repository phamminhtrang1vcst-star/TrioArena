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
for(const dir of [1,-1])for(const n of [1,2,3,4]){
 let [a,b]=setup();a.x=800-dir*120;a.f=dir;b.x=a.x+dir*215;b.f=-dir;b.depth=754;a.r=100;press(n)
 const at=[0,23,21,24,77][n]
 for(let i=0;a.t<at&&i<160;i++)step()
 eq(a.t,at);eq(a.hit,true)
 if(n===2)eq(a.duBack,true)
 if(n===4){eq(a.duMarks[77].y,a.duFloor-a.duChest);eq(a.duMarks[77].x,a.duTarget)}
 if(n<=2){
  const [x,y]=duPoint(a,at,0,0)
  eq(a.x+dir*x,a.duMarks[at].x);eq(ground(a)+y,a.duMarks[at].y)
  eq(Math.sign(x),n===1?1:-1)
 }
 shot('angle'+n+(dir>0?'R':'L'))
}
console.log('angles OK')
})()`)
