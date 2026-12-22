const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),cv=createCanvas(1280,720),sm=createCanvas(800,450)

global.document={createElement:()=>createCanvas(1,1),querySelector:()=>cv};global.window={};cv.setPointerCapture=()=>{}
cv.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight})
eval(fs.readFileSync('game.js','utf8').replace(/assets\/\d+\.(png|webp)/g,(f,ext)=>'data:image/'+ext+';base64,'+fs.readFileSync(f).toString('base64')).split('async function boot43()')[0]+`;(async()=>{await Promise.all(sources.map((src,i)=>{let im=new Image();imgs[i]=im;im.src=src;return im.decode()}))
function shot(name){paint();sm.getContext('2d').drawImage(cv,0,0,800,450);fs.writeFileSync(name+'.png',sm.toBuffer('image/png'))}
const eq=require('assert').strictEqual
function init(){bot=false;reset();delay=0}
function run(n){while(n--)step()}
function setup(gap=370){init();let [a,b]=P;b.x=a.x+gap;a.energy=90;return [a,b]}
portrait=new Image();portrait.src='data:image/webp;base64,'+fs.readFileSync('index.html','utf8').split('id="portraits" src="data:image/webp;base64,')[1].split('"')[0];await portrait.decode()
for(let i=0;i<10;i++){let x=1037+i%4*150,y=252+Math.floor(i/4)*151;choose43(x,y);eq(picks[0],i);choose43(x,y);eq(picks.length,0)}
picks=[9,2,8];drawDraft()
function capture(n){sm.getContext('2d').drawImage(cv,0,0,800,450);fs.writeFileSync('/tmp/'+n+'.png',sm.toBuffer('image/png'))}
for(let k of [0,3,6]){picks=[k,k+1,k+2];drawDraft();capture("set"+k)}picks=[9,2,8];drawDraft()
capture('draft');teams=[picks,[0,4,7]];lineup(80);capture('load');reset();bot=false;run(70);shot('/tmp/intro');run(60);P[0].hp=8400
for(let i of [1,0,1,0,1]){
 P[i].hp=0;checkKO();run(105)
 if(mode==='end')break
 eq(delay,120);run(130);if(bout===2){eq(P[0].hp,8400);shot('/tmp/round')}
}
eq(mode,'end');eq(result,'Chiến thắng');eq(bout,5);reset();eq(bout,1)
console.log('teams ok')
})()`)
