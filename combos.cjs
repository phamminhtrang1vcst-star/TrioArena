const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),cv=createCanvas(1280,720),sm=createCanvas(800,450)

global.document={createElement:()=>createCanvas(1,1),querySelector:()=>cv};global.window={};cv.setPointerCapture=()=>{}
cv.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight})
eval(fs.readFileSync('game.js','utf8').replace(/assets\/\d+\.(png|webp)/g,(f,ext)=>'data:image/'+ext+';base64,'+fs.readFileSync(f).toString('base64')).split('async function boot43()')[0]+`;(async()=>{await Promise.all(sources.map((src,i)=>{let im=new Image();imgs[i]=im;im.src=src;return im.decode()}))
function shot(name){paint();sm.getContext('2d').drawImage(cv,0,0,800,450);fs.writeFileSync(name+'.png',sm.toBuffer('image/png'))}
const eq=require('assert').strictEqual
pair=0
function init(){bot=false;reset();delay=0}
function run(n){while(n--)step()}
let a,b
function setup(x=610,en=0){init();[a,b]=P;b.x=a.x+x;a.energy=en}
function play(n,until=0){act(a,n);let id=a.n===0?'A'+a.chain:a.n<0?'!':a.v;let start=a.t;for(let i=0;i<210&&a.n>=0&&(!until||a.t<until);i++)step();process.stdout.write(id+'('+ (12000-b.hp)+') ')}
setup(480);play(1);play(2);for(let i=0;i<4;i++)play(0);play(1);console.log()
setup(610,30);joy=1;run(12);act(a,2);joy=0;run(45);console.log('7',b.hp);for(let i=0;i<5;i++)play(0);console.log()
setup(170,25);for(let i=0;i<3;i++)play(0);play(2,6);play(0);play(1);console.log()
for(let n of [1,0]){setup(440,75);play(2,12);play(2,11);play(n);for(let i=0;i<(n?5:3);i++)play(0);console.log()}
setup(170,60);resolve(b,100,15,0,0);play(2);play(1);play(2);for(let i=0;i<4;i++)play(0);console.log()
setup(610,100);a.r=100;keys.add('Digit2');act(a,2);run(23);keys.clear();run(67);act(a,4);let seen=new Set;while(a.n===4){seen.add(Math.floor(a.t*48/180));if(a.t===31)shot('Cockpit');if(a.t===71)shot('Rain');step()}console.log(seen.size,b.hp);play(1);play(2);console.log()
})()`)
