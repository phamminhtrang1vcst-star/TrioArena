const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),cv=createCanvas(1280,720),sm=createCanvas(800,450)

global.document={createElement:()=>createCanvas(1,1),querySelector:()=>cv};global.window={};cv.setPointerCapture=()=>{}
cv.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight})
eval(fs.readFileSync('game.js','utf8').replace(/assets\/\d+\.(png|webp)/g,(f,ext)=>'data:image/'+ext+';base64,'+fs.readFileSync(f).toString('base64')).split('async function boot43()')[0]+`;(async()=>{await Promise.all(sources.map((src,i)=>{let im=new Image();imgs[i]=im;im.src=src;return im.decode()}))
function shot(name){paint();sm.getContext('2d').drawImage(cv,0,0,800,450);fs.writeFileSync(name+'.png',sm.toBuffer('image/png'))}
const eq=require('assert').strictEqual
function init(){bot=false;reset();delay=0}
function run(n){while(n--)step()}
function setup(gap=370){init();let [a,b]=P;b.x=a.x+gap;a.energy=90;return [a,b]}
pair=pairs.findIndex(p=>p[0]===2&&p[1]===1)
for(const edge of [false,true])for(const f of [1,-1]){
 let [a,b]=setup(180);a.x=edge?(f>0?1950:-385):600;a.f=f;b.x=a.x+180*f
 keys.add('KeyA');let hits=0
 for(let i=0;i<300;i++){let hp=b.hp;step();if(i%8===0)paint();if(hp>b.hp){hits++;console.log(a.chain,a.t,b.hp,i,a.x,b.x)}if(hits===12)keys.clear();if(b.prone)break}
 eq(hits,12);eq(!!b.prone,true);keys.clear()
}
let [a,b]=setup(180);let hp=b.hp;a.f=-1;keys.add('KeyA');run(192);eq(b.hp,hp)
console.log('Citrus OK')
})()`)
