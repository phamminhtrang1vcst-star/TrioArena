const soundIDs=[
 [425,264,1379,820,1498,104,448],
 [1800,2190,820,90,1498,1582,2461],
 [37,1366,1305,403,1851,305,1978],
 [1240,1565,1305,164,1851,104,2354],
 [1641,1379,264,2190,1851,2560,1582],
 [536,403,345,820,1498,1582,448],
 [1641,1366,1565,345,1498,305,2461],
 [37,1305,1565,403,1851,305,1978],
 [1641,264,2190,2354,1498,104,2461],
 [37,1305,1366,820,1851,305,1978],
 [1800,2190,820,90,1498,1582,2461],
 [37,1366,1305,403,1851,305,1978],
 [37,1305,1565,403,1851,305,1978],
 [1641,1366,1565,820,1498,305,2461],
 [1240,1565,1305,164,1851,104,2354]
]
const samples=new Map(),voices=new Set()
let mix
function loadSounds(){
 if(mix)return
 mix=audio.createDynamicsCompressor()
 mix.threshold.value=-12;mix.ratio.value=5;mix.attack.value=.003;mix.release.value=.11
 mix.connect(audio.destination)
 for(const [id,data] of Object.entries(pixelBank)){
  const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0))
  const job=audio.decodeAudioData(bytes.buffer).then(b=>samples.set(+id,b));job.catch(()=>{});audioJobs.push(job)
 }
}
function sampleFX(a,type,chain){
 const bank=soundIDs[a?.m===5&&a.light?7:a?.m??0]||soundIDs[0]
 const index=type==='swing'?0:type==='dash'?4:type==='cast'?5:type==='ult'?6:type==='heavy'||chain>=4?3:1+(chain%2)
 const sound=samples.get(type==='land'?1221:bank[index])
 if(!sound||!mix)return false
 if(voices.size>=10){const old=voices.values().next().value;old.stop();voices.delete(old)}
 const src=audio.createBufferSource(),gain=audio.createGain()
 src.buffer=sound;src.playbackRate.value=(a?.m===1?.91:1)+(chain%3)*.023
 gain.gain.value=type==='land'?.38:index===0?.42:index===4?.56:index===6?1:.83
 src.connect(gain);gain.connect(mix);voices.add(src)
 src.onended=()=>{voices.delete(src);src.disconnect();gain.disconnect()}
 src.start();return true
}

function initAudio(){
 try{
 const Context=window.AudioContext||window.webkitAudioContext
 if(!Context)return
 if(!audio)audio=new Context()
 if(audio.state==='suspended')audio.resume()?.catch(()=>{})
 if(typeof pixelBank!=="undefined")loadSounds()
 if(!noiseBuf){
 noiseBuf=audio.createBuffer(1,Math.floor(audio.sampleRate*.5),audio.sampleRate)
 const d=noiseBuf.getChannelData(0)
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
 }
 }catch{audio=null;noiseBuf=null}
}
function weaponStyle(a){
 if(!a)return 'fist'
 if(a.m===5)return a.light?'blade':'heavy'
 return ['fist','heavy','blade','blade','fist','heavy','magic','blade','heavy','blade','heavy','blade','blade','blade','blade'][a.m]
}
function playSFX(a,type='hit',chain=0){
 if(online&&!seat&&playing)sounds47.push([a?.i||0,type,chain])
 if(!audio||audio.state!=='running'||!noiseBuf)return
 if(type==="voice")return playDialog(a,chain)
 if(sampleFX(a,type,chain)||type==="land")return
 const now=audio.currentTime,style=weaponStyle(a)
 const fast=a&&(a.m===4||a.m===6),blade=style==='blade',heavy=style==='heavy',magic=style==='magic'
 const dash=type==='dash',swing=type==='swing',ult=type==='ult'
 const noise=audio.createBufferSource(),filter=audio.createBiquadFilter(),ng=audio.createGain()
 noise.buffer=noiseBuf
 const dur=heavy?.25:blade?.13:.15
 filter.type=!dash&&blade?'highpass':'bandpass'
 const base=blade?3100:heavy?850:magic?1900:680
 filter.frequency.setValueAtTime(dash?(fast?950:380):base+chain*180,now)
 if(dash)filter.frequency.exponentialRampToValueAtTime(fast?2600:920,now+.08)
 filter.frequency.exponentialRampToValueAtTime(dash?240:blade?950:180,now+(dash?.16:dur))
 ng.gain.setValueAtTime(dash?.14:swing?.07:blade?.24:.19,now)
 ng.gain.exponentialRampToValueAtTime(.001,now+(dash?.16:swing?.1:dur))
 noise.connect(filter);filter.connect(ng);ng.connect(audio.destination)
 noise.start(now);noise.stop(now+(dash?.17:dur+.02))
 if(swing||dash)return
 const osc=audio.createOscillator(),og=audio.createGain(),len=ult?.42:heavy?.26:.14
 osc.type=heavy||ult?'sawtooth':magic?'sine':'triangle'
 osc.frequency.setValueAtTime(ult?150:heavy?140+chain*20:blade?920+chain*110:magic?760+chain*90:205+chain*35,now)
 osc.frequency.exponentialRampToValueAtTime(blade?260:magic?1180:32,now+len)
 og.gain.setValueAtTime(ult?.3:.22,now)
 og.gain.exponentialRampToValueAtTime(.001,now+len)
 osc.connect(og);og.connect(audio.destination);osc.start(now);osc.stop(now+len+.02)
}
function tone(n){playSFX(P?.[0],n===2?'cast':n>=3?'ult':'hit')}


// Rows follow roster order. Columns are combo, skill, ultimate.
const dialogIDs=[[891, 477, 409], [1088, 1361, 1980], [1277, 632, 619], [2370, 649, 863], [102, 96, 104], [2298, 2254, 1036], [1727, 976, 1417], [1728, 1796, 1725], [254, 2353, 1084], [1157, 2371, 2236], [136, 85, 22], [1850, 643, 1880], [2042, 2034, 1591], [2370, 649, 863], [2370, 649, 863]]
const dialogRates=[.94,.92,1.05,1.06,1,.98,.99,.97,1,1,.96,.89,1,1.04,1.04]
let speaking=null
function playDialog(a,k){
 const clip=samples.get(30000+dialogIDs[a?.m]?.[k])
 if(!clip||!mix)return
 const t=audio.currentTime
 if(speaking){
  if(k<=speaking.k||t-speaking.t<.24&&k!==2)return
  speaking.g.gain.linearRampToValueAtTime(0,t+.025)
  speaking.s.stop(t+.03)
 }
 const s=audio.createBufferSource(),g=audio.createGain()
 s.buffer=clip;s.playbackRate.value=dialogRates[a.m]
 g.gain.setValueAtTime([.51,.65,.8][k],t)
 s.connect(g);g.connect(mix)
 const start=t+(speaking?.032:0)
 speaking={s,g,k,t}
 s.onended=()=>{if(speaking?.s===s)speaking=null;s.disconnect();g.disconnect()}
 s.start(start)
}
