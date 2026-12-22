function kAct(a,n){
 if(n===1&&a.recast){
  liftBerry(a);a.n=3;a.t=0;a.len=14;a.queue=-1;return
 }
 if(a.n>=0){if(n===0&&a.n===0&&a.t>=a.len-9)a.queue=0;return}
 if(n===7||n===8)return berryAction(a,n)
 if(a.cd[n]||n===4&&a.r<100)return
 if(n===3){
 if(!a.stock||a.flight||a.down)return
 if(a.stock===2)a.reload=720
 a.stock--;liftBerry(a)}
 a.boost=!!a.flight
 if(n===4){a.r=0;a.startH=height(a);a.flight=a.down=a.recast=0}
 a.n=n;a.t=0;a.hit=false;a.queue=-1
 a.cd[n]=[0,360,480,0,0][n]
 if(n===0){a.chain=frame-a.last<43?a.chain%3+1:1;a.last=frame}
 else a.chain=0
 a.len=[a.chain===3?29:18,26,42,14,76][n]
}
function kStep(a){
 const b=other(a),t=a.t,n=a.n,m=a.boost?1.2:1
 if(n===0&&t===(a.chain===3?14:7)&&same(a,b)&&front(a,b)&&dist(a)<235&&Math.abs(height(a)-height(b))<165){
 qiDamage(a,a.chain===3?135:79,7,15)
 }
 if(n===1){
 if(t===5)a.recast=180
 if(t>=4&&t<=16&&!a.hit){
 advance(a,42,151)
 if(same(a,b)&&front(a,b)&&dist(a)<230&&height(b)<180&&qiDamage(a,Math.round(1.2*KATK*m),12,20)){a.hit=true;b.x+=a.f*58}
 }}
 if(n===2&&[6,12,18,24,30].includes(t)){throwStar(a,'five');darts.at(-1).rider=Math.round(.4*KATK*m)}
 if(n===4&&t===48){
 freeze=2
 a.slow=a.stun=a.fly=a.bind=a.bounce=a.fall=0;a.haste=300
 b.seal=b.orbUntil=b.stormUntil=0;b.cuts=b.tag=b.marks=b.expiry=0
 if(same(a,b)&&front(a,b)&&qiDamage(a,Math.round(4.5*KATK*m),90,0)){b.flight=b.down=b.jump=b.bounce=b.bind=0;b.fly=48}
 }}
function kabuto(a){
 let r='idle',u=frame/60,t=a.t
 if(!a.hp){r='down';u=.99}
 else if(mode==='end'&&!other(a).hp)r='win'
 else if(a.stun){r='hit';u=frame/16}
 else if(a.jump){r=a.jump>32?'jump':a.jump<9?'land':'air';u=(46-a.jump)/14}
 else if(a.n>=0){r=a.n===0&&a.chain===3?'heavy':['light','rush','cast','up','ult','','','','run'][a.n];u=pose(a)}
 else if(a.flight||a.down){r='air';u=frame/25}
 else if(a.walk){r=Math.abs(a.walk)<.65?'walk':'run';u=frame/24}
 let [yt,yb,h,xs]=riderRows[r],j=Math.floor(u%1*(xs.length-1)),l=xs[j],w=xs[j+1]-l
 const y=floor-height(a)
 g.save();g.translate(a.x,y);g.scale(a.f,1)
 if(a.flight||a.haste){glow(0,-85,104,'#289cef');for(let i=0;i<6;i++){let z=frame*6%110;line(-z,-30-i*21,-z-62,-25-i*21,'#62e5ff99',3)}}
 if(a.n===1||a.n===8)for(let i=0;i<9;i++)line(-165-i*8,-30-i*12,-35,-40-i*12,'#ff473d99',4)
 if(a.n===4&&t<48)glow(0,-110,40+t*2,'#ff3920')
 let size=190/h
 if(r==='down')size=4.4
 if(r==='ult'&&t>=43&&t<=58)size=5
 g.imageSmoothingEnabled=false
 g.drawImage(imgs[15],l,yt,w,yb-yt,-w*size/2,-(yb-yt)*size,w*size,(yb-yt)*size)
 g.imageSmoothingEnabled=true
 if((a.n===1&&t>4&&t<19)||(a.n===0&&a.chain===3&&t>=10&&t<=22)){
 arc(20,-91,134,'#ff2633',15,-1.14,1.15);arc(20,-91,138,'#fff6e9',4,-1.14,1.15)}
 if(a.n===4&&t>=48){
 let p=(t-48)/28;g.globalAlpha=1-p
 for(let d of [1]){
 line(0,-35,3200*d,-76,'#ef112577',114);line(0,-40,d*3200,-73,'#ff4621',36);line(0,-40,d*3200,-73,'#fffddd',10)
 for(let i=0;i<14;i++){let x=d*(i*100+p*90);line(x,0,x+d*74,-(i%3+1)*40,'#ffbe73',5)}}
 glow(0,-40,194,'#ff3422')}
 g.restore()
}

