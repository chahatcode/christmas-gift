const pages=['welcome','letter','memories','twinu','wish','kiss','hug'];
let current=0;
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=id=>document.getElementById(id);

function heartBurst(event){
 if(reduce)return;
 const btn=event&&event.currentTarget; if(!btn)return;
 const r=btn.getBoundingClientRect();
 ['💗','💕','❤️','💖','💘','💞','💓','💗'].forEach((h,i)=>{
  const el=document.createElement('span');
  el.className='heart-pop';el.textContent=h;
  el.style.left=(r.left+r.width/2+(Math.random()-.5)*170)+'px';
  el.style.top=(r.top+r.height/2+(Math.random()-.5)*50)+'px';
  el.style.animationDelay=(i*.045)+'s';
  document.body.appendChild(el);setTimeout(()=>el.remove(),1700);
 });
}

/* background music: loops on every slide; pauses while a video is playing; a small mute button */
const bgm=$('bgm');
const MUSIC_VOL=0.2;
let musicOn=true,videoActive=false,fade=null;
bgm.volume=0;
function fadeTo(target,done){
 clearInterval(fade);
 fade=setInterval(()=>{
  const d=target-bgm.volume;
  if(Math.abs(d)<0.02){bgm.volume=target;clearInterval(fade);done&&done();return}
  bgm.volume=Math.max(0,Math.min(1,bgm.volume+Math.sign(d)*0.02));
 },60);
}
function syncMusic(){
 if(musicOn&&!videoActive){
  const p=bgm.play();
  if(p&&p.catch)p.catch(()=>{});
  fadeTo(MUSIC_VOL);
 }else{
  fadeTo(0,()=>bgm.pause());
 }
}
['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,function unlock(){
 if(!bgm.paused)return;
 syncMusic();
},{passive:true}));
const ICON={
 vol:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zM16 8.5a5 5 0 0 1 0 7v-7zM18.5 6a8.5 8.5 0 0 1 0 12l-1.4-1.4a6.5 6.5 0 0 0 0-9.2L18.5 6z"/></svg>',
 mute:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zM15.3 9.7l1.4-1.4 2.3 2.3 2.3-2.3 1.4 1.4-2.3 2.3 2.3 2.3-1.4 1.4-2.3-2.3-2.3 2.3-1.4-1.4 2.3-2.3-2.3-2.3z"/></svg>'
};
function paintCtl(){
 const mb=$('muteBtn');
 mb.innerHTML=bgm.muted?ICON.mute:ICON.vol;
 mb.setAttribute('aria-label',bgm.muted?'Unmute music':'Mute music');mb.title=bgm.muted?'Unmute music':'Mute music';
}
$('muteBtn').addEventListener('click',()=>{bgm.muted=!bgm.muted;paintCtl()});
paintCtl();
/* the video songs take over: music ducks while any video plays, then comes back */
document.querySelectorAll('.page-video').forEach(v=>{
 v.addEventListener('play',()=>{videoActive=true;syncMusic()});
 ['pause','ended'].forEach(ev=>v.addEventListener(ev,()=>{
  videoActive=[...document.querySelectorAll('.page-video')].some(x=>!x.paused&&!x.ended);
  syncMusic();
 }));
});

/* flip cards */
document.querySelectorAll('.tcard').forEach(card=>{
 function flip(e){
  const open=card.classList.toggle('is-flipped');
  card.classList.add('was-flipped');
  card.setAttribute('aria-pressed',open?'true':'false');
  if(open&&!reduce)heartBurst({currentTarget:card});
 }
 card.addEventListener('click',flip);
 card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip(e)}});
});

function show(){
 pages.forEach((p,i)=>$(p).classList.toggle('active',i===current));
 document.body.className='pg-'+pages[current];
 document.querySelectorAll('.dot').forEach((d,i)=>{d.classList.toggle('on',i===current);d.setAttribute('aria-current',i===current?'page':'false')});
 $('prevBtn').disabled=current===0;
 $('nextBtn').disabled=current===pages.length-1;
 window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});
 syncMusic();
}
function go(id){current=pages.indexOf(id);show()}
function previous(){current=Math.max(current-1,0);show()}
function next(){current=Math.min(current+1,pages.length-1);show()}

pages.forEach((p,i)=>{
 const d=document.createElement('button');
 d.className='dot';d.setAttribute('aria-label','Go to page '+(i+1));
 d.onclick=()=>{current=i;show()};
 $('dots').appendChild(d);
});

function openVideoGift(event){
 heartBurst(event);
 const m=$('videoGiftModal');m.classList.add('open');m.setAttribute('aria-hidden','false');document.documentElement.classList.add('vid-open');
}
function closeVideoGift(){
 const m=$('videoGiftModal');m.classList.remove('open');m.setAttribute('aria-hidden','true');document.documentElement.classList.remove('vid-open');
 m.querySelectorAll('video').forEach(v=>v.pause());
}
$('videoGiftModal').addEventListener('click',e=>{if(e.target===e.currentTarget)closeVideoGift()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')closeVideoGift();
 if(e.target&&e.target.matches&&e.target.matches('textarea,input'))return;
 if($('videoGiftModal').classList.contains('open')||current===0)return;
 if(e.key==='ArrowRight')next();
 if(e.key==='ArrowLeft')previous();
});

function goFull(video){
 if(video.requestFullscreen){video.requestFullscreen().catch(()=>{})}
 else if(video.webkitEnterFullscreen){video.webkitEnterFullscreen()}
}

if(!reduce){
 const snow=$('snow');
 for(let i=0;i<30;i++){
  const f=document.createElement('span');f.className='flake';
  const heart=i%6===0;f.textContent=heart?'♥':['✦','❄','·'][i%3];if(heart){f.style.color='#ff5a73';f.style.textShadow='0 1px 6px #ffc2cf'}
  f.style.left=Math.random()*100+'%';
  f.style.animationDuration=(9+Math.random()*13)+'s';
  f.style.animationDelay=(-Math.random()*20)+'s';
  f.style.fontSize=(8+Math.random()*13)+'px';
  snow.appendChild(f);
 }
}
show();

/* easter egg: click the "Merry Christmas!" sign more than 7 times */
(function(){
 const sign=$('merrySign'),modal=$('eggModal'),stage=$('eggStage');
 if(!sign||!modal||!stage)return;
 const img=stage.querySelector('img'),src=img.getAttribute('src');
 /* gif is 21 frames x 130ms = 2730ms; the nose touches the glass at ~1300ms (frame 10) and covers it by 1430ms */
 const LOOP=2730,KISS_AT=1290;
 const LIPS='<img src="images/kiss_mark.png" alt="" draggable="false">';
 let clicks=0,closeT=null,raf=null,blobUrl=null,blobP=null;

 /* preload the gif + lips once, so opening the egg never waits on the network */
 const lips=new Image();lips.src='images/kiss_mark.png';
 function loadBlob(){
  if(blobP)return blobP;
  blobP=fetch(src).then(r=>r.blob()).catch(()=>null);
  return blobP;
 }
 loadBlob();

 function stamp(){
  const m=document.createElement('div');m.className='kiss-mark';m.innerHTML=LIPS;
  m.style.left=(61+(Math.random()-.5)*3)+'%';
  m.style.top=(32+(Math.random()-.5)*3)+'%';
  m.style.setProperty('--r',(-18+Math.random()*12)+'deg');
  stage.appendChild(m);setTimeout(()=>m.remove(),2300);
 }
 /* clock-based sync (no setInterval drift): stamp once per gif loop, right when the nose lands */
 function startKisses(t0){
  cancelAnimationFrame(raf);
  let n=0;
  (function tick(){
   const due=t0+KISS_AT+n*LOOP;
   if(performance.now()>=due){stamp();n++}
   raf=requestAnimationFrame(tick);
  })();
 }
 function close(){
  modal.classList.remove('open');modal.setAttribute('aria-hidden','true');
  clearTimeout(closeT);cancelAnimationFrame(raf);
  stage.querySelectorAll('.kiss-mark').forEach(m=>m.remove());
  if(blobUrl){URL.revokeObjectURL(blobUrl);blobUrl=null}
 }
 async function openEgg(){
  const blob=await loadBlob();
  if(blobUrl)URL.revokeObjectURL(blobUrl);
  /* a fresh blob URL restarts the gif at frame 0 without re-downloading it */
  blobUrl=blob?URL.createObjectURL(blob):null;
  img.onload=()=>{img.onload=null;startKisses(performance.now())};
  img.src='';img.src=blobUrl||(src+'?t='+Date.now());
  modal.classList.add('open');modal.setAttribute('aria-hidden','false');
  clearTimeout(closeT);closeT=setTimeout(close,8000);
  if(!reduce)heartBurst({currentTarget:sign});
 }
 sign.addEventListener('click',()=>{
  clicks++;
  if(clicks>7){clicks=0;openEgg()}
 });
 modal.addEventListener('click',close);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
})();

/* Easter egg: tap the 😘 on the kiss slide -> rain of kisses */
(function(){
 const SRC='images/kiss_rain.png';
 const pre=new Image();pre.src=SRC;
 function rain(){
  const layer=document.createElement('div');layer.className='kiss-rain';layer.setAttribute('aria-hidden','true');
  const W=window.innerWidth,small=W<600,count=small?55:90;
  for(let i=0;i<count;i++){
   const img=document.createElement('img');img.src=SRC;img.alt='';img.draggable=false;
   const size=(small?36:48)+Math.random()*(small?50:70);
   img.style.width=size+'px';
   img.style.left=(Math.random()*(W-size))+'px';
   img.style.setProperty('--r0',(Math.random()*90-45)+'deg');
   img.style.setProperty('--r1',(Math.random()*160-80)+'deg');
   img.style.setProperty('--dx',(Math.random()*120-60)+'px');
   img.style.setProperty('--fall',(100+Math.random()*25)+'vh');
   img.style.setProperty('--d',(2.2+Math.random()*1.6)+'s');
   img.style.setProperty('--delay',(Math.random()*1.4)+'s');
   layer.appendChild(img);
  }
  document.body.appendChild(layer);
  setTimeout(()=>layer.remove(),5200);
 }
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.kiss-egg'))rain()});
 document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('kiss-egg')){e.preventDefault();rain()}});
})();

/* wish slide: sends the wish to email, then a lantern floats up and fades */
(function(){
 const form=$('wishForm'),nameBox=$('wishName'),box=$('wishText'),btn=$('wishBtn'),status=$('wishStatus'),sky=$('lanternSky');
 /* PASTE YOUR WEB3FORMS ACCESS KEY between the quotes (web3forms.com). It is safe to be public. If empty, FormSubmit is used instead. */
 const WEB3FORMS_KEY='fd4ede78-ad79-47d4-96ba-ca642223f427';
 const ENDPOINT='https://formsubmit.co/ajax/picugifts@gmail.com';
 function lantern(){
  const l=document.createElement('div');l.className='lantern';
  l.style.left=(18+Math.random()*64)+'%';
  l.innerHTML='<div class="sway"><div class="l-top"></div><div class="l-body"><i></i><i></i><i></i></div><div class="l-bot"></div><div class="l-flame"></div><div class="l-glow"></div></div>';
  sky.appendChild(l);
  setTimeout(()=>l.remove(),reduce?4200:10200);
 }
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  const wish=box.value.trim();
  if(!wish){status.textContent='write your wish first ♡';box.focus();return}
  const who=(nameBox.value.trim()||'Pari').slice(0,40);
  btn.disabled=true;status.textContent='sending your wish...';
  try{
   let ok=false,msg='';
   if(WEB3FORMS_KEY){
    const res=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
     body:JSON.stringify({access_key:WEB3FORMS_KEY,subject:'🏮 '+who+' made a wish!',from_name:who,name:who,message:wish,botcheck:$('wishHoney').value})});
    const data=await res.json().catch(()=>({}));
    ok=res.ok&&data.success===true;msg=data.message||('server said '+res.status);
   }else{
    const res=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
     body:JSON.stringify({name:who,message:wish,_subject:'🏮 '+who+' made a wish!',_template:'box',_captcha:'false',_honey:$('wishHoney').value})});
    const data=await res.json().catch(()=>({}));
    ok=res.ok&&data.success!==false&&data.success!=='false';msg=data.message||('server said '+res.status);
   }
   if(!ok)throw new Error(msg);
   lantern();box.value='';nameBox.value='';
   status.textContent='lighting your lantern... ✨';
  }catch(err){
   const why=(err&&err.name==='TypeError')?"couldn't reach the email service (is the page opened straight from a file? it needs to be on the hosted site)":(err&&err.message)||'unknown';
   status.textContent="hmm, your wish didn't go through. please try again ♡";
   console.error('wish send failed:',err);
   status.insertAdjacentHTML('beforeend','<br><small class="wish-why"></small>');
   status.querySelector('.wish-why').textContent='['+why+']';
  }finally{btn.disabled=false}
 });
})();
