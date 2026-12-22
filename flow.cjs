const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),cv=createCanvas(1280,720),sm=createCanvas(800,450)

global.document={createElement:()=>createCanvas(1,1),querySelector:()=>cv};global.window={};cv.setPointerCapture=()=>{}
cv.getBoundingClientRect=()=>({left:0,top:0,width:innerWidth,height:innerHeight})
eval(fs.readFileSync('game.js','utf8').replace(/assets\/\d+\.(png|webp)/g,(f,ext)=>'data:image/'+ext+';base64,'+fs.readFileSync(f).toString('base64')).split('async function boot43()')[0]+`;(async()=>{await Promise.all(sources.map((src,i)=>{let im=new Image();imgs[i]=im;im.src=src;return im.decode()}))
function shot(name){paint();sm.getContext('2d').drawImage(cv,0,0,800,450);fs.writeFileSync(name+'.png',sm.toBuffer('image/png'))}
const eq=require('assert').strictEqual
function init(){bot=false;reset();delay=0}
function run(n){while(n--)step()}
function setup(gap=370){init();let [a,b]=P;b.x=a.x+gap;a.energy=90;return [a,b]}
for(let m=0;m<7;m++){
 pair=pairs.findIndex(p=>p[0]===m)
 let [a,b]=setup(185)
 press(0)
 for(let i=0;i<25&&!a.confirm;i++)step()
 eq(a.confirm,true,'hit '+m)
 press(8);eq(a.n,8);eq(a.dashCount,2)
}
pair=pairs.findIndex(p=>p[0]===2)
let [a,b]=setup(180)
press(0);run(a.pre);a.cd[1]=55;press(1);eq(a.n,0);press(8);eq(a.n,8)
;[a,b]=setup(180);press(0);run(a.pre);press(1);eq(a.n,1)
;[a,b]=setup(180);keys.add('ArrowLeft');press(0);run(a.pre);press(8);eq(a.n,0);eq(a.f,-1);eq(b.hp,12000)
;[a,b]=setup();keys.add("ArrowDown");run(4);keys.clear();press(0);eq(a.n,0);run(10);eq(a.depth,761)
;[a,b]=setup();press(8);run(3);press(0);run(10);eq(a.n,0)
;[a,b]=setup(180);press(0);run(a.pre-2);press(8);run(2);eq(a.n,8);eq(a.dashCount,2)
;[a,b]=setup(600);press(0);run(a.pre-2);press(8);run(7);eq(a.dashCount,3)
for(const edge of [-565,2130]){
 ;[a,b]=setup();a.x=b.x=edge;step();eq(dist(a),152);eq(P.every(p=>p.x>=-565&&p.x<=2130),true)
}
;[a,b]=setup();a.stun=20;escapeInput(a);eq(a.escape,900);eq(a.stun,0);paint();run(3);escapeInput(a);eq(a.escape,897)
;[a,b]=setup();a.depth=703;b.depth=750;eq(same(a,b),false);b.depth=748;eq(same(a,b),true)
;[a,b]=setup();press(1);run(11);b.depth=820;run(50);eq(b.hp,12000)
;[a,b]=setup();press(1);run(61);eq(b.hp<12000,true)
for(let m of [0,1,2,3,4,5,6]){
 pair=pairs.findIndex(p=>p[0]===m)
 ;[a,b]=setup(190);a.r=100;b.depth=825;press(4);eq(a.n,4);run(195);eq(b.hp,12000,'ult '+m)
}
console.log('flow ok')
})() `)
