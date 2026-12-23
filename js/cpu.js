function cpu(a){
 if(online||live||closed48)return
 if(bot&&(a.hits>=14||a.locked>=255)&&eligible(a)&&frame-a.lastHit>=5)substitute(a);if(!bot||a.stun)return
 let gap=dist(a),go=Math.sign(other(a).x-a.x)
 if(a.n<0&&!a.jump&&go)a.f=go
 const foe=other(a)
 if(normalReady(a)&&same(a,foe)&&front(a,foe)&&gap<(a.m===8?1100:232)&&!foe.inv&&!foe.prone){
  normalInput(a,true);return
 }
 if(a.n<0&&frame<a.counterUntil&&same(a,foe)&&!foe.safe&&!foe.inv&&foe.n!==4){
   if(gap<214){act(a,0);a.counterUntil=0;return}
   if(gap<450&&!a.cd[1]){act(a,1);a.counterUntil=0;return}
 }
 if(a.n<0&&gap<290&&other(a).safe){control(a,-go);return}
 if(a.n<0&&gap<224&&!other(a).escape&&other(a).hits>=2&&frame%120<13){control(a,-go);return}
 const ranged=[2,3,4,6,8].includes(a.m)&&(!a.cd[1]||!a.cd[2])
 const space=ranged&&frame>= (a.counterUntil||0)&&!foe.stun?335:205
 control(a,gap>space?go:ranged&&gap<145&&!foe.stun?-go:0)
 if(!same(a,other(a))&&!a.tag&&!a.seal)return
 if(a.m===6){
 if(a.n===2&&a.v===3&&a.hit&&a.energy>=25)act(a,0)
 if(a.n<0&&frame%12===0){
 if(a.r===100)act(a,4)
 else if(!a.cd[1]&&gap<750)act(a,1)
 else if(!a.cd[2]&&gap<535)act(a,2)
 else if(gap<234)act(a,0)}
 return}
 if(a.m===5&&goldWindow(a)&&a.n>0){act(a,3);return}
 if(next(a)>0){act(a,next(a));return}
 if(a.m===9&&[1,2].includes(a.n)&&a.t===19){act(a,a.n);return}
 if(a.m===13&&grapeLink(a,1)&&a.t>=10){act(a,1);return}
 if(a.m===13&&grapeLink(a,2)){act(a,2);return}
 if(a.m===12&&a.t===14&&link13(a,a.flowKey)){act(a,a.flowKey);return}
 if(a.n>=0||frame%21)return
 if(a.m===14){act(a,a.r===100&&gap<520?4:a.chakra>=1&&gap<420?(frame%2?1:2):0);return}
 if(a.m===13){act(a,a.r===100&&gap<520?4:!a.cd[2]&&gap<500?2:!a.cd[1]&&gap<420?1:0);return}
 if(a.m===12){if(gap<740)act(a,a.r===100&&gap<470?4:!a.cd[2]?2:gap<325&&!a.cd[1]?1:gap<300?0:3);return}
 if(a.m===11){
 if(a.r===100&&gap<460)act(a,4)
 else if(a.plumS1Kunai>0&&gap<720)act(a,1)
 else if(!a.cd[3]&&gap<270&&other(a).n>=0)act(a,3)
 else if(!a.cd[2]&&(gap<450||a.plumMark>0&&gap<760))act(a,2)
 else if(!a.cd[1]&&gap<680)act(a,1)
 else if(gap<260)act(a,0)
 return}
 if(a.m===10){
 if(a.r===100&&gap<420)act(a,4)
 else if(!a.cd[2]&&gap<680)act(a,2)
 else if(!a.cd[3]&&gap<440)act(a,3)
 else if(!a.cd[1]&&gap<280)act(a,1)
 else if(gap<270)act(a,0)
 return}
 if(a.m===9){
 if(a.r===100&&gap<650)act(a,4)
 else if(gap<290&&!a.cd[3])act(a,3)
 else if(gap<600&&!a.cd[1])act(a,1)
 else if(gap<440&&!a.cd[2])act(a,2)
 else if(gap<270)act(a,0)
 return}
 if(a.m===8){
 if(a.r>=100&&gap<1350)act(a,4)
 else if(gap<287&&!a.cd[3])act(a,3)
 else if(!a.cd[1])act(a,1)
 else if(!a.cd[2])act(a,2)
 else if(gap<1120)act(a,0)
 return}
 if(a.m===7){
 if(a.r>=100&&gap<688)act(a,4)
 else if(!a.cd[3]&&gap<280&&foe.n>=0)act(a,3)
 else if(!a.cd[2]&&gap>255&&gap<610)act(a,2)
 else if(!a.cd[1]&&gap<465)act(a,1)
 else if(gap<233)act(a,0)
 return}
 if(a.m===5){
 if(a.r===100&&gap<540)act(a,4)
 else if(!a.cd[1]&&gap<670)act(a,1)
 else if(!a.cd[2]&&(a.light||gap<255))act(a,2)
 else if(gap<235)act(a,0)
 return}
 if(a.m===4){
 if(a.r===100)act(a,4)
 else if(a.recast)act(a,1)
 else if(!a.cd[1]&&gap<620)act(a,1)
 else if(!a.cd[2])act(a,2)
 else if(a.stock&&!a.flight&&gap>270)act(a,3)
 else if(gap<234)act(a,0)
 return}
 if(a.m===3){
 if(a.tag)act(a,2)
 else if(a.r===100)act(a,4)
 else if(a.recast)act(a,1)
 else if(a.flight)act(a,a.air1?2:1)
 else if(a.chain===3&&frame-a.last<42)act(a,0)
 else if(!a.cd[1])act(a,1)
 else if(!a.cd[2])act(a,2)
 else if(a.stock&&gap>230)act(a,3)
 else if(gap<235)act(a,0)
 return}
 if(a.m===2){
 if(a.seal)act(a,2)
 else if(a.r===100)act(a,4)
 else if(!a.cd[1])act(a,1)
 else if(!a.cd[2]&&gap<580)act(a,2)
 else if(!a.cd[3])act(a,3)
 else if(gap<230)act(a,0)
 return}
 if(!a.m){
 if(nqAgain(a,1))act(a,1)
 else if(nqAgain(a,2))act(a,2)
 else if(a.r===100&&gap<660)act(a,4)
 else if(!a.cd[1]&&gap<(a.form?360:890))act(a,1)
 else if(!a.cd[2]&&gap<660)act(a,2)
 else if(gap<240)act(a,0)
 else if(!a.cd[3]&&gap<350)act(a,3)
 return}
 if(a.r===100&&(a.marks===3||gap>400))act(a,4)
 else if(a.m&&gap<415&&!a.cd[2])act(a,2)
 else if(gap<395&&!a.cd[1])act(a,1)
 else if(gap<320&&!a.cd[3])act(a,3)
 else if(gap<240&&frame%63!==0)act(a,0)
}
