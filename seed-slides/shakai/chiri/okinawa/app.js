(()=>{
const slides=window.SeedOkinawaSlides;
const stage=document.getElementById('stage'),jump=document.getElementById('jump'),count=document.getElementById('count');
const notes=document.getElementById('notes'),noteText=document.getElementById('noteText');
let index=0,step=0;
slides.forEach((s,i)=>{let o=document.createElement('option');o.value=i;o.textContent=`${i+1}. ${s.title}`;jump.append(o)});
function render(){const s=slides[index];stage.innerHTML=`<section class="slide ${s.cover?'cover':''}"><div class="head"><p class="eyebrow">中学社会　地理｜沖縄地方</p><h1 class="title">${s.title}</h1></div><div class="main"><div class="visual">${s.visual}</div><div class="side"><div class="prompt">${s.prompt}</div>${s.reveals.map((r,i)=>`<div class="reveal ${i<step?'show':''}" data-step="${i+1}">${r}</div>`).join('')}</div></div><footer class="footer"><span>沖縄地方｜一年中あたたかい地域の暮らし</span><b>SeeD EDUCATION</b></footer></section>`;jump.value=index;count.textContent=`${index+1}/${slides.length}・${step+1}/${s.reveals.length+1}`;noteText.textContent=s.note;location.hash=`${index+1}-${step}`}
function next(){if(step<slides[index].reveals.length)step++;else if(index<slides.length-1){index++;step=0}render()}
function prev(){if(step>0)step--;else if(index>0){index--;step=slides[index].reveals.length}render()}
document.getElementById('next').onclick=next;document.getElementById('prev').onclick=prev;
stage.addEventListener('click',e=>{if(e.button===0)next()});document.addEventListener('contextmenu',e=>{if(stage.contains(e.target)){e.preventDefault();prev()}});
document.addEventListener('keydown',e=>{if(['INPUT','SELECT','TEXTAREA'].includes(document.activeElement?.tagName))return;if(e.key==='ArrowRight'){e.preventDefault();next()}if(e.key==='ArrowLeft'){e.preventDefault();prev()}});
jump.onchange=()=>{index=Number(jump.value);step=0;render()};
document.getElementById('memo').onclick=()=>{notes.hidden=!notes.hidden};document.getElementById('close').onclick=()=>{notes.hidden=true};
notes.addEventListener('click',e=>e.stopPropagation());document.getElementById('full').onclick=()=>{if(!document.fullscreenElement)stage.requestFullscreen?.();else document.exitFullscreen?.()};
const m=location.hash.match(/^#(\d+)(?:-(\d+))?$/);if(m){index=Math.max(0,Math.min(slides.length-1,Number(m[1])-1));step=Math.max(0,Math.min(slides[index].reveals.length,Number(m[2]||0)))}render();
})();

