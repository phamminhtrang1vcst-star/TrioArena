const fs=require('fs'),assert=require('assert')
const ctx=new Proxy({measureText:()=>({width:50})},{get:(o,k)=>o[k]||(()=>ctx)})
const cv={width:1280,height:720,getContext:()=>ctx,style:{},addEventListener(){}}
global.Image=class{constructor(){this.width=this.height=this.naturalWidth=1254}}
global.document={querySelector:()=>cv,createElement:()=>cv};global.window={}
eval(Array.from(fs.readFileSync(__dirname+'/index.html','utf8').matchAll(/<script src="([^"]+)"/g),m=>fs.readFileSync(__dirname+'/'+m[1],'utf8')).join('\n').split('async function boot43()')[0]+`
sources.forEach((v,i)=>imgs[i]=new Image())
portrait=new Image();draft=true;choose43(1250,543);choose43(1000,240);choose43(1140,240)
assert.deepEqual(picks,[12,0,1]);draft=false
bot=false
for(let dir of [-1,1])for(let m=0;m<12;m++)for(let seq of ['0','11','22','12','21','101','3','4','miss']){
 teams=[[12,0,1],[m,2,3]];reset();delay=0;let [a,b]=P;a.r=100;a.f=dir;b.f=-dir;a.x=800;b.x=a.x+dir*(seq==='miss'?930:190);press(seq==='miss'?4:+seq[0]);let k=1
 for(let i=0;i<180;i++){step();if(seq==='0'&&normalReady(a))normalInput(a);if(k<seq.length&&a.t===12&&seq!=='miss')press(+seq[k++]);if(i%12===0&&m===0)paint()}
 if(!m)console.log(seq,a.variant,a.chain,12000-b.hp)
 assert(seq==='miss'?b.hp===12000:b.hp<12000)
 assert(Number.isFinite(a.x+b.x+b.hp))
 if(seq==='0')assert.equal(a.chain,5)
}
console.log('216 OK')`)
