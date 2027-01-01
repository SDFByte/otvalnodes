const impact=1.82, flight=.32
const $=s=>document.querySelector(s), canvas=$('canvas'), ctx=canvas.getContext('2d'),
      cat=new Image(), button=$('button'), bg=document.createElement('canvas')
let c,W,H,X,Y,seed,start,ended=false,frame
const rand=()=> (seed=seed*16807%2147483647)/2147483647
function box(x,y,w,h,color){
  c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))
}
function oval(x,y,w,h,color){
  for(let i=-h;i<=h;i++){
    let a=Math.round(w*Math.sqrt(1-i*i/(h+.35)**2))
    box(x-a,y+i,2*a+1,1,color)
  }
}
function cloud(x,y,s){
  c.save();c.translate(x,y);c.scale(s,s)
  for(const [dy,col] of [[0,'#acdff6'],[-4,'#e1f6ff'],[-7,'#fffef2']]){
    for(const [a,b,r] of [[0,0,9],[13,-6,14],[30,-12,20],[48,-5,12],[61,0,8]]){
      for(let j=0;j<r;j+=2){
        const w=Math.round(Math.sqrt(r*r-j*j)/2)*2
        box(a-w,b+dy-j,w*2,2-b+j+(dy===-7?-3:0),col)
      }
    }
  }
  c.restore()
}
function pine(x,y,h,dark,light){
  box(x-1,y-h,3,h,'#354949')
  for(let k=3;k>=0;k--){
    for(let i=0;i<h*.37;i+=2){
      let w=Math.floor(i*.54+rand()*2)
      box(x-w,y-h+k*h*.17+i,w*2+1,2,dark)
      box(x-w,y-h+k*h*.17+i,w*(.3+rand()),2,light)
    }
  }
}
function landscape(){
  seed=873
  bg.width=W;bg.height=H;c=bg.getContext('2d')
  let horizon=Y-43,sky=c.createLinearGradient(0,0,0,horizon)
  sky.addColorStop(0,'#4099ec');sky.addColorStop(.7,'#8fdfff');sky.addColorStop(1,'#ffeecc')
  box(0,0,W,H,sky)
  for(let i=0;i<W;i+=130)cloud(i-38,horizon-12-rand()*28,1.1+rand())
  cloud(X-198,horizon*.43,1.18);cloud(X+86,horizon*.35,.87)
  cloud(X-50,horizon*.24,.44)
  for(let k=0;k<3;k++){
    let jitter=0
    for(let i=0;i<W;i++){
      jitter=jitter*.96+rand()*2-1
      let y=horizon-32+17*k+13*Math.sin(i*.036+k*4)+7*Math.cos(i*.063)+jitter
      box(i,y,1,H,['#80bbda','#569db5','#378585'][k])
      if(k===2&&rand()<.26)pine(i,y+6,10+rand()*16,'#347985','#509999')
    }
  }
  for(let i=0;i<W;i+=4)pine(i,horizon+12,14+rand()*16+40*(Math.abs(i-X)/X)**4,'#21655c','#388663')
  for(let i=0;i<W;i+=6){
    let y=horizon+6+rand()*5
    oval(i,y,10,7,'#368248');oval(i-2,y-3,8,5,'#76b642')
  }
  for(let i=0;i<W;i++){
    let y=horizon+10+Math.sin(i*.029)*4
    box(i,y,1,H,'#ccdf60')
    box(i,y+9+7*Math.sin(i*.023),1,H,'#a8d44d')
    box(i,Y-9+5*Math.sin(i*.032),1,H,'#8cc640')
    box(i,Y+24+8*Math.cos(i*.022),1,H,'#69ae37')
    box(i,Y+49+6*Math.cos(i*.044),1,H,'#478e39')
  }
  for(let i=0;i<W*(H-horizon)/26;i++){
    let x=rand()*W,y=horizon+16+rand()*(H-horizon),a=(y-horizon)/(H-horizon)
    box(x,y,rand()*13+1,1,rand()<.5?'#ffff883f':'#25733530')
    if(rand()<.24){
      let col=rand()<.5?'#347b36':'#d7e957'
      box(x,y,2,2,col);box(x-1,y-2,1,2,col);box(x+2,y-1,1,1,col)
      if(rand()<.15&&a>.23){
        let f=rand()<.6?'#fffbd8':'#ffb54e'
        box(x,y-5,1,5,'#39813b');box(x-2,y-5,5,2,f);box(x-1,y-6,3,4,f);box(x,y-5,1,1,'#ff912a')
      }
    }
  }
}
const ink='#101b2c'
function rack(x,pl,t){
  c.save();c.translate(x,Y)
  oval(4,1,39,5,'#30522288')
  box(-4,-119,3,44,ink);box(-4,-119,1,42,'#e4faff')
  box(-5,-120,5,4,ink);box(-4,-120,3,3,'#ffd56b')
  for(let i=0;i<32;i++){
    let y=-116+Math.round(1.45*Math.sin(i*.27-t*4))
    box(i-1,y-1,1,20,ink)
    if(i>0&&i<31){
      box(i-1,y,1,18,'#fffdf1')
      if(pl)box(i-1,y+9,1,9,'#ee2544')
      else{box(i-1,y,1,6,'#eb343d');box(i-1,y+12,1,6,'#2056b3')}
      if((i+2)%19<6)box(i-1,y,1,18,'#18234e22')
    }
  }
  box(-30,-82,62,81,ink);box(-27,-84,56,3,ink)
  box(-28,-80,49,76,'#52657a');box(-27,-82,54,2,'#b3c5ce')
  box(-28,-80,2,75,'#8596a7');box(23,-80,7,76,'#303a50')
  for(let i=0;i<13;i++)box(24,-73+i*5,5,2,'#192437')
  for(let j=0;j<9;j++){
    let y=-78+j*8
    box(-25,y,44,8,ink);box(-24,y+1,42,6,'#29394c');box(-24,y+1,42,1,'#697d90')
    for(let i=0;i<10;i++)box(-22+i*2,y+3,1,3,'#101828')
    box(1,y+3,7,2,ink)
    for(let i=0;i<2;i++)box(11+i*4,y+3,2,2,Math.sin(t*7+j*31+i*5)<-.74?'#205449':i?'#62f9a5':'#59dfff')
  }
  for(let i of [-26,17])box(i,-3,10,4,ink)
  function label(y,str){
    box(-34,y,64,15,ink);box(-32,y+2,60,11,'#ffecb6')
    box(-32,y+12,60,1,'#d59b57')
    c.fillStyle=ink;c.font='6px Pixel';c.textAlign='center';c.textBaseline='middle'
    c.fillText(str,-2,y+8)
  }
  if(pl)label(-50,'R9 9950')
  else{label(-60,'E5 2699v4');label(-36,'R9 5950')}
  c.restore()
}
function mascot(t){
  c.save();c.translate(X+83,Y+4)
  oval(1,0,36,5,'#294a2177')
  c.scale(.099,.099);c.translate(-320,-640+Math.sin(t*3)*7)
  const shape=new Path2D('M105 128 Q92 -27 181 94 L264 71 Q351 60 418 74 Q474 -12 478 99 L534 163 546 239 628 392 Q640 430 581 477 L531 637 164 637 107 540 82 390 33 224 Q37 164 105 128Z')
  c.lineJoin='round';c.lineWidth=44;c.strokeStyle=ink;c.stroke(shape)
  c.lineWidth=24;c.strokeStyle='#fff9de';c.stroke(shape)
  c.clip(shape);c.imageSmoothingEnabled=true;c.drawImage(cat,0,0);c.restore()
}
function drone(t){
  let a=(t-impact+flight)/flight
  if(a<0||a>=1)return
  let dx=W*.5+38,dy=Y-16
  c.save();c.translate(X-26+dx*(1-a),-22+dy*a);c.rotate(Math.atan2(dy,-dx))
  c.scale(.7+a*.6,.7+a*.6)
  for(let i=-25;i<=26;i++){
    let h=Math.round((26-i)*.54)
    box(i,-h,1,h*2+1,ink)
    if(i>-23)box(i,-h+2,1,Math.max(1,h*2-3),'#636974')
    if(i>-20)box(i,1,1,h,'#353945')
  }
  box(-29,-4,56,9,ink);box(-22,-3,48,3,'#99a0a5')
  box(-26,-29,9,4,ink);box(-26,25,9,4,ink);box(-31,-10,2,20,ink)
  c.restore()
}
function wreck(){
  box(0,0,W,H,'#21173688')
  oval(X,Y,110,12,'#302935')
  seed=160
  for(let i=0;i<56;i++){
    let x=X-93+rand()*184,y=Y+rand()*10-8
    c.save();c.translate(x,y);c.rotate(rand()-.5)
    box(-9,-7,19,9,ink);box(-8,-6,16,2,'#45404a');box(-6,-3,3,1,'#ff7848')
    c.restore()
  }
}
const clouds=['#303040','#434353','#797480','#5d5c6a','#ff9b35'].map((col,i)=>{
  const sprite=document.createElement('canvas')
  sprite.width=sprite.height=129
  c=sprite.getContext('2d')
  oval(64,64,64,64,col)
  oval(55,50,51,47,i===4?'#ffe899':'#ffffff10')
  return sprite
})
function blast(s){
  if(s<0||s>3.7)return
  const size=Math.hypot(W,H)
  c.globalAlpha=Math.min(1,Math.max(0,(s-.25)*2),Math.max(0,(2.75-s)*.9))
  box(0,0,W,H,'#434353')
  seed=387
  for(let i=0;i<92;i++){
    let angle=rand()*6.28, speed=rand()*.78, delay=rand()*.41
    let d=Math.max(0,s-delay),r=Math.min(1,d*1.25)
    if(!d)continue
    let x=X-26+Math.cos(angle)*speed*size*r,y=Y-38+Math.sin(angle)*speed*size*r-d*d*H*.1
    let radius=Math.ceil((.06+rand()*.13)*size*r)
    c.globalAlpha=Math.min(1,Math.max(0,(3.5-s-rand()*.52)/1.25))
    c.drawImage(clouds[s<.38&&i%3===0?4:i%4],Math.round(x-radius),Math.round(y-radius),2*radius,2*radius)
  }
  c.globalAlpha=Math.min(1,Math.max(0,1-s*4))
  box(0,0,W,H,'#fff5cd');c.globalAlpha=1
}
function draw(t){
  c=ctx;c.imageSmoothingEnabled=false;c.setTransform(3,0,0,3,0,0)
  c.drawImage(bg,0,0)
  if(t<impact+.97){
    rack(X-83,false,t);rack(X-3,true,t);mascot(t);drone(t)
  }else wreck()
  blast(t-impact)
}
function resize(){
  let scale=Math.min(innerWidth/306,innerHeight/228,Math.max(innerWidth/480,innerHeight/310))
  W=Math.ceil(innerWidth/scale);H=Math.ceil(innerHeight/scale)
  X=Math.round(W/2);Y=Math.round(H*.5+61)
  canvas.width=W*3;canvas.height=H*3;landscape()
  draw(elapsed)
}
function statusUI(done){
  ended=done
  document.body.classList.toggle('end',done)
  $('#state').textContent=done?'Не в сети':'В сети'
  button.innerHTML=(done?'Повторить':'Пропустить')+'<svg viewBox="0 0 16 16" fill="currentColor"><path d="'+(done?'M2 1v6h6L5.5 4.5A5 5 0 1 1 3.2 9H1a7 7 0 1 0 3-6z':'M1 2l7 6-7 6zm7 0 7 6-7 6z')+'"/></svg>'
}

let elapsed=0, playing=false, source, buffer
const sound=window.AudioContext ? new AudioContext() : null
async function preloadSound(){
  if(!sound)return
  const response=await fetch('effects.mp3?v=4')
  if(!response.ok)throw Error('Audio unavailable')
  buffer=await sound.decodeAudioData(await response.arrayBuffer())
}
function halt(){
  playing=false
  cancelAnimationFrame(frame)
  source?.stop()
  source=null
}
function syncSound(){
  if(!playing||!buffer||source||document.hidden||sound.state!=='running')return
  const offset=(performance.now()-start)/1000
  if(offset>=buffer.duration)return
  source=sound.createBufferSource()
  source.buffer=buffer
  source.connect(sound.destination)
  source.start(0,Math.max(0,offset))
}
function unlock(){
  if(!sound)return
  if(sound.state==='suspended')sound.resume().then(syncSound)
  else syncSound()
}
for(const type of ['pointerdown','touchend','keydown','click']){
  window.addEventListener(type,unlock,{passive:true})
}
if(sound)sound.onstatechange=syncSound
function tick(){
  if(!playing||document.hidden)return
  elapsed=(performance.now()-start)/1000
  if(elapsed>=impact+1.4&&!ended)statusUI(true)
  draw(elapsed)
  if(elapsed<impact+3.75)frame=requestAnimationFrame(tick)
  else halt()
}
function play(){
  halt()
  statusUI(false)
  playing=true
  elapsed=0
  start=performance.now()
  if(!document.hidden){unlock();tick()}
}
function finish(){
  halt()
  elapsed=10
  statusUI(true)
  draw(elapsed)
}
document.addEventListener('visibilitychange',()=>{
  if(!playing)return
  if(document.hidden){
    cancelAnimationFrame(frame)
    source?.stop()
    source=null
  }else{
    start=performance.now()-elapsed*1000
    unlock()
    tick()
  }
})
cat.src='cat.jpg'
Promise.all([cat.decode(),document.fonts.load('14px Pixel','A'),document.fonts.load('14px Pixel','Я'),
  preloadSound().catch(console.warn)]
  .map(p=>p.then(()=>$('progress').value++))).then(()=>{
    resize()
    window.addEventListener('resize',resize)
    play()
    button.hidden=false
    button.onclick=()=>playing&&!ended?finish():play()
    $('#load').remove()
  }).catch(()=>{$('#load').textContent='Хостинг закрыт. OtvalNodes'})


