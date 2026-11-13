(()=>{
const values=[[0,4.8],[5,6.8],[10,9.4],[15,12.8],[20,17.3],[25,23.1],[30,30.4]];
function graph(canvas,step){
 const ctx=canvas.getContext('2d'); if(!ctx)return;
 const W=canvas.width,H=canvas.height;ctx.clearRect(0,0,W,H);
 const X=t=>76+(t/30)*660,Y=v=>420-(v/35)*350;
 ctx.fillStyle='#fffefa';ctx.fillRect(0,0,W,H);
 ctx.strokeStyle='#e3e3dd';ctx.lineWidth=1;
 for(let v=0;v<=30;v+=5){let y=Y(v);ctx.beginPath();ctx.moveTo(75,y);ctx.lineTo(745,y);ctx.stroke();ctx.fillStyle='#706d66';ctx.font='19px sans-serif';ctx.fillText(String(v),38,y+6)}
 for(let t=0;t<=30;t+=5){let x=X(t);ctx.beginPath();ctx.moveTo(x,70);ctx.lineTo(x,420);ctx.stroke();ctx.fillStyle='#706d66';ctx.font='19px sans-serif';ctx.fillText(String(t),x-10,448)}
 ctx.strokeStyle='#292724';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(75,65);ctx.lineTo(75,420);ctx.lineTo(748,420);ctx.stroke();
 ctx.fillStyle='#292724';ctx.font='bold 20px sans-serif';ctx.fillText('飽和水蒸気量 (g/m³)',25,43);ctx.fillText('気温 (℃)',670,480);
 ctx.strokeStyle='#bf343b';ctx.lineWidth=5;ctx.beginPath();values.forEach(([t,v],i)=>i?ctx.lineTo(X(t),Y(v)):ctx.moveTo(X(t),Y(v)));ctx.stroke();
 values.forEach(([t,v])=>{ctx.beginPath();ctx.arc(X(t),Y(v),5,0,Math.PI*2);ctx.fillStyle='#bf343b';ctx.fill()});
 const kind=canvas.dataset.kind, actual=+canvas.dataset.actual;
 if(!actual)return;
 if(step>=1){
  ctx.strokeStyle='#277b9c';ctx.lineWidth=3;ctx.setLineDash([10,7]);ctx.beginPath();ctx.moveTo(X(0),Y(actual));ctx.lineTo(X(30),Y(actual));ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='#277b9c';ctx.font='bold 20px sans-serif';ctx.fillText('12.8',7,Y(actual)-7);
 }
 if(step>=2){
  ctx.fillStyle='#143d52';ctx.beginPath();ctx.arc(X(15),Y(12.8),10,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#143d52';ctx.lineWidth=2;ctx.setLineDash([5,5]);ctx.beginPath();ctx.moveTo(X(15),Y(12.8));ctx.lineTo(X(15),420);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='#143d52';ctx.font='bold 25px sans-serif';ctx.fillText('露点 15℃',X(15)+15,Y(12.8)+15);
 }
 if(step>=3&&kind.startsWith('drop')){
  const end=kind==='drop5'?5:10, remaining=kind==='drop5'?6.8:9.4;
  ctx.fillStyle='#146286';ctx.beginPath();ctx.arc(X(end),Y(remaining),9,0,Math.PI*2);ctx.fill();
  ctx.font='bold 23px sans-serif';ctx.fillText(kind==='drop5'?'水滴 6.0 g':'水滴 3.4 g',X(16),Y(26));
 }
}
function update(){
 const s=document.querySelector('.slide:not([hidden])');if(!s)return;
 const step=+s.dataset.step||0;
 s.querySelectorAll('[data-reveal]').forEach(el=>el.classList.toggle('shown',step>=+el.dataset.reveal));
 s.querySelectorAll('.sat-graph').forEach(c=>graph(c,step));
}
document.addEventListener('seed:step',update);
window.addEventListener('resize',update);
update();
window.SeedScenes={drawAt:update};
})();
