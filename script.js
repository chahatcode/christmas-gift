function heartBurst(event){
 const btn=event&&event.currentTarget;
 if(btn){const r=btn.getBoundingClientRect();['💗','💕','❤️','💖','💘','💞','💓','💗'].forEach((h,i)=>{const el=document.createElement('span');el.className='heart-pop';el.textContent=h;el.style.left=(r.left+r.width/2+(Math.random()-.5)*170)+'px';el.style.top=(r.top+r.height/2+(Math.random()-.5)*50)+'px';el.style.animationDelay=(i*.045)+'s';document.body.appendChild(el);setTimeout(()=>el.remove(),1600);});}
}
function openVideoGift(event){
 const btn=event&&event.currentTarget;
 if(btn){const r=btn.getBoundingClientRect();['💗','💕','❤️','💖','💘','💞','💓','💗'].forEach((h,i)=>{const el=document.createElement('span');el.className='heart-pop';el.textContent=h;el.style.left=(r.left+r.width/2+(Math.random()-.5)*170)+'px';el.style.top=(r.top+r.height/2+(Math.random()-.5)*50)+'px';el.style.animationDelay=(i*.045)+'s';document.body.appendChild(el);setTimeout(()=>el.remove(),1600);});}
 const m=document.getElementById('videoGiftModal');m.classList.add('open');m.setAttribute('aria-hidden','false');
}
function closeVideoGift(){const m=document.getElementById('videoGiftModal');m.classList.remove('open');m.setAttribute('aria-hidden','true');}
document.getElementById('videoGiftModal').addEventListener('click',function(e){if(e.target===this)closeVideoGift()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeVideoGift()});

const pages=['welcome','letter','memories','kiss'];let current=0;
function go(id){current=pages.indexOf(id);show()}
function show(){pages.forEach((p,i)=>document.getElementById(p).classList.toggle('active',i===current));document.querySelector('.backtop').style.display=current>=2?'flex':'none';window.scrollTo({top:0,behavior:'smooth'})}
function previous(){current=Math.max(current-1,0);show()}
function next(){current=Math.min(current+1,pages.length-1);show()}

document.querySelector('.backtop').style.display='none';
function addVideo(input,id){const file=input.files&&input.files[0];if(!file)return;const slot=document.getElementById(id);slot.innerHTML='';const v=document.createElement('video');v.controls=true;v.src=URL.createObjectURL(file);slot.appendChild(v)}
function setSong(input){const file=input.files&&input.files[0];if(!file)return;const a=document.getElementById('player');a.src=URL.createObjectURL(file);a.hidden=false;a.play().catch(()=>{})}
const snow=document.getElementById('snow');for(let i=0;i<34;i++){const f=document.createElement('span');f.className='flake';f.textContent=['✦','❄','·'][i%3];f.style.left=Math.random()*100+'%';f.style.animationDuration=(8+Math.random()*13)+'s';f.style.animationDelay=(-Math.random()*18)+'s';f.style.fontSize=(8+Math.random()*12)+'px';snow.appendChild(f)}

function goFull(video){ if(video.requestFullscreen){video.requestFullscreen().catch(()=>{});} else if(video.webkitEnterFullscreen){video.webkitEnterFullscreen();} }
