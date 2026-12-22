const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),cv=createCanvas(1280,720),sm=createCanvas(800,450)

global.document={createElement:()=>createCanvas(1,1),querySelector:()=>cv};global.window={};cv.setPointerCapture=()=>{}
cv.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight})
eval(fs.readFileSync('game.js','utf8').replace(/assets\/\d+\.(png|webp)/g,(f,ext)=>'data:image/'+ext+';base64,'+fs.readFileSync(f).toString('base64')).split('async function boot43()')[0]+`;(async()=>{await Promise.all(sources.map((src,i)=>{let im=new Image();imgs[i]=im;im.src=src;return im.decode()}))
function shot(name){paint();sm.getContext('2d').drawImage(cv,0,0,800,450);fs.writeFileSync(name+'.png',sm.toBuffer('image/png'))}
const eq=require('assert').strictEqual
function init(){bot=false;reset();delay=0}
function run(n){while(n--)step()}
function setup(gap=370){init();let [a,b]=P;b.x=a.x+gap;a.energy=90;return [a,b]}
pair=pairs.findIndex(p=>p[0]===8&&p[1]===7)
for(const f of [1,-1])for(let n=0;n<=4;n++){
 let [a,b]=setup();a.x=800-f*260;a.f=f;b.x=a.x+f*(n===3?360:540);b.f=-f;a.r=100
 let hits=0,seen=new Set(),chain=new Set()
 if(!n)keys.add('KeyA')
 press(n)
 for(let i=0;i<210;i++){
  const hp=b.hp;step()
  if(a.n===0)chain.add(a.chain)
  if(a.n===3&&a.hit&&!a.volley)press(0)
  for(const q of a.ammo)seen.add(q)
  if(hp>b.hp)hits++
  if(a.t===[7,22,39,33,54][n]&&!freeze&&a.n===n&&(!n?a.chain===3:true))shot('tao'+n+f)
  if(!n&&a.chain===5)keys.clear()
 }
 console.log(n,hits,seen.size,chain.size)
 eq(hits>0,true)
 if(!n)eq(chain.size,5)
 if(n===1)eq(seen.size,6)
 if(n===2)eq(seen.size,12)
 if(n===3)eq(seen.size,3)
 if(n===4)eq(hits,15)
}
for(let n of [1,2]){
 let [a,b]=setup(1000);a.heat=100;press(n);if(n===1)press(0);run(32)
 eq(a.ammo.length,n===1?12:18);eq(a.hot,true)
 if(n===1)eq(new Set(a.ammo.map(q=>q.row)).size,3)
}
for(const d of [-500,500]){
 let [a,b]=setup(d);if(d>0)b.depth=643
 press(0);run(50);eq(b.hp,12000)
}
console.log('Tao OK')
})()`)
