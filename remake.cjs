const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),cv=createCanvas(1280,720),sm=createCanvas(800,450)

global.document={createElement:()=>createCanvas(1,1),querySelector:x=>x==='canvas'?cv:{}};global.window={};cv.setPointerCapture=()=>{}
cv.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight})
eval(fs.readFileSync('game.js','utf8').replace(/assets\/\d+\.(png|webp)/g,(f,ext)=>'data:image/'+ext+';base64,'+fs.readFileSync(f).toString('base64')).split('async function boot43()')[0]+`;(async()=>{
const eq=require('assert').strictEqual
await loadPair(pair);bot=false
function setupN(gap=205){reset();delay=0;P[0].x=450;P[1].x=450+gap;return P}
function run(n){while(n--){step();if(frame%6===0)paint()}}
function shot(id){paint();fs.writeFileSync(id+'.png',cv.toBuffer('image/png'))}
let [a,b]=setupN(420);shot('nqidle')
press(1);run(19);shot('nqorb');run(18);eq(a.orbUntil>frame,true);press(1);eq(a.move,'grab');run(23);shot('nqgrab');run(80);eq(b.hp<11700,true)
;[a,b]=setupN(450);press(2);run(50);eq(a.blades.length,3);press(2);eq(a.move,'warp');run(39);eq(b.hp<11700,true)
;[a,b]=setupN()
for(let i=1;i<=5;i++){press(0);eq(a.chain,i);run(a.len+2);eq(a.form,+(i===2||i===3))}
;[a,b]=setupN(440);a.form=1;press(2);run(21);eq(a.stormUntil>frame,true);press(2);eq(a.move,'storm');run(95);eq(b.hp<11600,true)
;[a,b]=setupN(-200);a.form=1;press(1);run(40);eq(b.hp,11725)
;[a,b]=setupN(450);a.r=100;press(4);run(53);shot('nqult');eq(b.hp,11080)
;[a,b]=setupN(450);b.depth=826;press(1);run(70);eq(a.orbUntil,0);eq(b.hp,12000)
;[a,b]=setupN(600);b.depth=830
function tick(n){while(n--)step()}
press(1);tick(38);press(2);tick(45)
eq(a.cd[1]>0&&a.cd[2]>0,true)
press(0);tick(19);press(0);tick(20)
eq(a.form,1);eq(a.cd[1],0);eq(a.cd[2],0);eq(nqAgain(a,2),'')
const old1=a.reserveCD[1],old2=a.reserveCD[2],when=frame
press(1);eq(a.move,'rift');tick(38);press(2);eq(a.move,'dive');tick(22)
press(0);tick(19);press(0);tick(20)
eq(a.form,0);eq(a.cd[1],old1-(frame-when));eq(a.cd[2],old2-(frame-when))
eq(a.reserveCD[1]>0&&a.reserveCD[2]>0,true)
eq(nqAgain(a,2),'warp')
;[a,b]=setupN(450);tick(10800);eq(mode,'play');b.hp=0;step();eq(mode,'end');eq(score[0],1)
;[a,b]=setupN(210);a.orbUntil=90;press(1)
const hits=[]
for(let i=0;i<110;i++){let hp=b.hp;step();if(b.hp<hp)hits.push(a.t)}
eq(hits.join(','),'9,27,51,68');eq(b.bind,0);eq(b.throwTicks,0)
;[a,b]=setupN(210);a.form=1;a.stormUntil=90;press(2)
const punches=[]
for(let i=0;i<100;i++){let hp=b.hp;step();if(b.hp<hp)punches.push(a.t)}
eq(punches.join(','),'14,28,35,42,49,56,62');eq(b.bind,0)
console.log('Independent cooldowns, throw, punches, 180s and KO passed')
console.log('remake ok')
})()`)
