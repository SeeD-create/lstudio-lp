(()=>{
const NS='http://www.w3.org/2000/svg';
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const txt=(x,y,t,cls='',extra='')=>`<text x="${x}" y="${y}" class="${cls}" ${extra}>${esc(t)}</text>`;
const vis=(at,body)=>`<g data-vis="${at}">${body}</g>`;
const line=(path,color='blue',at=0)=>{const id=color==='red'?'warm-arrow':color==='gold'?'dry-arrow':'blue-arrow';return vis(at,`<path d="${path}" class="wind ${color==='red'?'warmwind':color==='gold'?'drywind':''}" marker-end="url(#${id})"/><path d="${path}" class="flow-dots"/>`)};
function defs(){return `<defs>${[['blue','#2c7e9c'],['warm','#bf6245'],['dry','#bb8b48']].map(([id,c])=>`<marker id="${id}-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="${c}"/></marker>`).join('')}</defs>`;}
function svg(body){return `<svg viewBox="0 0 1100 620" role="img">${defs()}${body}</svg>`;}
function mapBase(labels=true){return `<rect width="1100" height="620" class="sea-bg"/>${(window.MAP_PATHS||[]).map(d=>`<path d="${d}" class="land"/>`).join('')}${labels?txt(35,55,'ユーラシア大陸','region-name diagram-label')+txt(630,325,'日本海','region-name sea-label diagram-label')+txt(950,600,'太平洋','region-name sea-label'):''}${txt(1035,115,'北 ↑','sml')}`;}
function mark(x,y,t,cls=''){return `<circle cx="${x}" cy="${y}" r="52" class="highlow-badge"/>${txt(x,y+18,t,`pressure ${cls}`,'text-anchor="middle"')}`;}
function isobars(cx,cy,rx,ry,n=3){return Array.from({length:n},(_,i)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx+i*42}" ry="${ry+i*32}" class="isobar ${i===0?'strong':''}"/>`).join('');}
function seasonal(kind,config={}){
 const winter=kind==='winter',test=config.test,neutral=config.neutral,route=config.route;
 if(!neutral&&window.SeedCharts)return window.SeedCharts.model(kind,{quiz:test,focus:route?kind+'-route':kind});
 let b=mapBase();
 if(neutral)return b+`<circle cx="745" cy="327" r="7" class="location"/>${txt(770,355,'日本列島','sml diagram-label')}`;
 const w= winter?{hx:310,hy:170,lx:940,ly:215}:{hx:840,hy:450,lx:340,ly:170};
 b+=isobars(w.hx,w.hy,winter?100:145,winter?80:100)+isobars(w.lx,w.ly,winter?75:85,winter?82:60);
 b+=mark(w.hx,w.hy,'高','warm')+mark(w.lx,w.ly,'低','cold');
 if(test)return b+txt(80,565,'模式天気図｜高・低と位置関係から考える','frame-caption');
 if(winter){
  b+=vis(1,txt(80,315,'大陸：強く冷える','sml cold diagram-label'));
  b+=vis(2,txt(775,550,'海：相対的に温かい','sml diagram-label'));
  b+=line('M560 220 Q680 230 810 350','blue',3);
  if(route)b+=vis(1,txt(115,355,'冷たい・乾燥','arrow-label cold diagram-label'))+vis(3,txt(800,410,'北西から','arrow-label cold diagram-label'));
 }else{
  b+=vis(1,txt(60,315,'大陸：強く温まる','sml warm diagram-label'));
  b+=line('M795 390 Q745 310 660 260','red',3);
  if(route)b+=vis(2,txt(780,555,'温暖・湿潤','arrow-label warm diagram-label'));
 }
 return b;
}
function coast(kind,reverse=false,viewOnly=false){
 const night=kind==='night';let b=`<image href="assets/coast-landscape.webp" x="0" y="0" width="1100" height="620" preserveAspectRatio="xMidYMid slice" ${reverse?'transform="translate(1100 0) scale(-1 1)"':''}/>`;
 if(night)b+='<rect width="1100" height="620" class="night-shade"/>';
 b+=txt(70,74,night?'夜：日射がない':'昼：日射で温まる','big diagram-label');
 const sea=reverse?835:240,land=reverse?240:835;
 b+=txt(sea,565,'海','big sea-label diagram-label','text-anchor="middle"')+txt(land,565,'陸','big diagram-label','text-anchor="middle"');
 b+=vis(1,txt(sea,165,night?'相対的に温かい':'温まりにくい','sml diagram-label','text-anchor="middle"')+txt(land,165,night?'冷えやすい':'温まりやすい','sml diagram-label','text-anchor="middle"'));
 const warm=night?sea:land,cool=night?land:sea;
 b+=line(`M${warm} 340 L${warm} 235`,'red',2)+line(`M${cool} 240 L${cool} 330`,'blue',2);
 b+=vis(3,txt(cool,415,'高','big cold diagram-label','text-anchor="middle"')+txt(warm,415,'低','big warm diagram-label','text-anchor="middle"')+txt(550,454,'地表付近の気圧','sml diagram-label','text-anchor="middle"'));
 b+=line(`M${cool+(warm>cool?45:-45)} 355 L${warm+(warm>cool?-45:45)} 355`,night?'blue':'red',4);
 b+=vis(4,`<path d="M${warm} 225 L${cool} 225" class="wind return" marker-end="url(#blue-arrow)"/>`);
 return b;
}
function airmasses(mode){let b=mapBase();
 const items=[{x:310,y:165,name:'シベリア気団',a:'冷たい・乾燥',c:'#78a9cd'}, {x:850,y:125,name:'オホーツク海気団',a:'冷たい・湿潤',c:'#78b5bd'}, {x:360,y:400,name:'揚子江気団',a:'温暖・乾燥',c:'#dca16e'}, {x:850,y:460,name:'小笠原気団',a:'温暖・湿潤',c:'#d99a9a'}];
 if(mode==='airmass-question')return b+`<ellipse cx="850" cy="125" rx="150" ry="80" fill="#cde7ed" stroke="#487f9c" stroke-width="3"/>${txt(850,123,'？','question','text-anchor="middle"')}${txt(850,163,'冷たい・湿っている','sml','text-anchor="middle"')}`;
 if(mode==='map-origin')return b+vis(1,`<ellipse cx="310" cy="240" rx="180" ry="115" fill="#e7caa5" opacity=".7"/>${txt(310,245,'大陸上：乾燥しやすい','sml diagram-label','text-anchor="middle"')}`)+vis(2,`<ellipse cx="870" cy="450" rx="180" ry="100" fill="#9ecedb" opacity=".7"/>${txt(870,450,'海上：湿りやすい','sml diagram-label','text-anchor="middle"')}`);
 items.forEach((v,i)=>b+=vis(i+1,`<ellipse cx="${v.x}" cy="${v.y}" rx="175" ry="85" fill="${v.c}" stroke="${v.c}" class="airmass"/>${txt(v.x,v.y-8,v.name,'sml diagram-label','text-anchor="middle"')}${txt(v.x,v.y+36,v.a,'sml diagram-label','text-anchor="middle"')}`));return b;
}
function matrix(){let b=txt(65,82,'空気の温度','column-head')+txt(410,82,'大陸：乾燥','column-head','text-anchor="middle"')+txt(835,82,'海：湿潤','column-head','text-anchor="middle"');
 const cells=[['冷たい','シベリア気団'],['冷たい','オホーツク海気団'],['温暖','揚子江気団'],['温暖','小笠原気団']];
 cells.forEach((a,i)=>{const x=i%2?650:230,y=i<2?130:350;b+=`<rect x="${x}" y="${y}" width="390" height="170" rx="10" class="term-cell"/>`+vis(i+1,txt(x+195,y+100,a[1],'answer-name','text-anchor="middle"'));});return b+txt(80,230,'冷たい','column-head')+txt(80,450,'温暖','column-head');
}
function heating(){let b=txt(250,65,'熱すると','column-head','text-anchor="middle"')+txt(800,65,'熱するのをやめると','column-head','text-anchor="middle"');
 b+=txt(35,110,'変化の大きさ','sml')+txt(580,110,'変化の大きさ','sml');
 for(const base of [60,610])b+=`<path d="M${base} 140 V490 H${base+410}" fill="none" stroke="#6d6558" stroke-width="2"/>`;
 b+=vis(1,`<rect x="150" y="210" width="110" height="280" fill="#bd7953"/><rect x="310" y="395" width="110" height="95" fill="#5796b6"/>${txt(205,195,'大きい','sml','text-anchor="middle"')}${txt(365,378,'小さい','sml','text-anchor="middle"')}`);
 b+=vis(2,`<rect x="700" y="210" width="110" height="280" fill="#bd7953"/><rect x="860" y="395" width="110" height="95" fill="#5796b6"/>${txt(755,195,'大きい','sml','text-anchor="middle"')}${txt(915,378,'小さい','sml','text-anchor="middle"')}`);
 for(const [x,name] of [[205,'陸'],[365,'海'],[755,'陸'],[915,'海']])b+=txt(x,535,name,'column-head','text-anchor="middle"');
 return b+txt(550,592,'温度が上がる量／下がる量の模式比較。実測値ではない。','sml','text-anchor="middle"');
}
function scale(){return `<rect x="30" y="55" width="490" height="440" rx="15" class="comparison-box"/><rect x="580" y="55" width="490" height="440" rx="15" class="comparison-box"/>${txt(275,120,'海岸の昼と夜','big','text-anchor="middle"')}${txt(825,120,'大陸・海洋の夏と冬','big','text-anchor="middle"')}<image href="assets/coast-landscape.webp" x="50" y="160" width="450" height="220" preserveAspectRatio="xMidYMid slice"/>${txt(825,245,'ユーラシア大陸','column-head','text-anchor="middle"')}${txt(825,335,'日本列島・太平洋','column-head','text-anchor="middle"')}${vis(1,txt(275,450,'海陸風：1日の変化','sml','text-anchor="middle"'))}${vis(2,txt(825,450,'季節風：季節の変化','sml','text-anchor="middle"'))}${vis(3,txt(550,565,'共通点は、陸と海の温度の変わり方','column-head warm','text-anchor="middle"'))}`;}
function mountain(mode){let b='<image href="assets/winter-mountain.webp" x="0" y="85" width="1100" height="500" preserveAspectRatio="xMidYMid slice"/>';
 b+=txt(70,65,mode==='winter-quiz'?'A':'日本海側','column-head')+txt(850,65,mode==='winter-quiz'?'B':'太平洋側','column-head');
 b+=txt(100,590,'日本海','sml sea-label')+txt(500,590,'山地','sml');
 const up='M135 410 Q260 370 365 270 T560 205',down='M590 210 Q720 290 960 410';
 if(mode==='winter-sea'){
  b+=line('M70 330 L330 330','blue',1)+line('M170 470 L170 385','red',1);
  b+=vis(2,txt(115,250,'熱と水蒸気を受け取る','sml diagram-label'))+line(up,'blue',3);
 }else if(mode==='winter-leeward'){
  b+=line(down,'gold',1)+vis(2,txt(780,175,'相対湿度が下がる','sml diagram-label'))+vis(3,txt(840,255,'晴れ・乾燥','column-head warm diagram-label'));
 }else if(mode==='winter-quiz'){
  b+=line('M70 130 L280 130','blue',0)+txt(50,180,'北西から吹く風','sml diagram-label');
  b+=line(up,'blue',2)+line(down,'gold',3);
 }else{
  b+=line(up,'blue',1)+vis(2,txt(280,165,'上昇 → 冷却','column-head cold diagram-label'));
  b+=vis(3,txt(160,260,'雪や雨','column-head cold diagram-label'));
  if(mode==='winter-summary')b+=line(down,'gold',3)+vis(3,txt(800,210,'下降 → 乾燥','sml warm diagram-label'));
 }
 return b;
}
function summerLogic(){return `<rect width="1100" height="620" fill="#f8f5eb"/>${txt(275,85,'高気圧の中心付近','column-head','text-anchor="middle"')}${txt(825,85,'地面が強く熱せられると','column-head','text-anchor="middle"')}<path d="M550 130 V555" stroke="#b8ad99" stroke-width="2"/>${line('M275 150 L275 370','blue',1)}${vis(1,txt(275,435,'下降 → 雲ができにくい','sml','text-anchor="middle"'))}${vis(2,txt(275,520,'蒸し暑い晴天','weather-word warm','text-anchor="middle"'))}${line('M825 400 L825 190','red',3)}${vis(3,txt(825,460,'上昇 → 雲が発達することも','sml','text-anchor="middle"')+txt(825,520,'にわか雨になることも','sml cold','text-anchor="middle"'))}`;}
function travelGraphic(t=0,question=false){
 let b=mapBase(false); const shift=t*460;
 b+=`<g transform="translate(${shift} 0)">${isobars(650,285,95,95,2)}${mark(650,285,'高','warm')}${isobars(190,285,82,85,2)}${mark(190,285,'低','cold')}</g>`;
 b+='<path d="M745 315 V480" class="time-marker"/><circle cx="745" cy="327" r="8" class="location"/>'+txt(770,370,'同じ町','sml diagram-label');
 b+=txt(80,70,'西','big')+txt(990,70,'東','big');
 if(!question)b+=line('M150 120 L960 120','blue',2)+vis(2,txt(550,100,'上空の偏西風','sml diagram-label','text-anchor="middle"'));
 b+=txt(60,590,'高・低の移動を表す模式図。実際の予報ではありません。','sml');
 return b;
}
const getSlide=el=>el.closest('.slide');
let markerSeq=0;
function fixMarkers(el){const svg=el.querySelector('svg');if(!svg)return;const renamed={};svg.querySelectorAll('marker').forEach(m=>{const old=m.id;renamed[old]=old+'-'+(++markerSeq);m.id=renamed[old];});svg.querySelectorAll('[marker-end]').forEach(p=>{const old=p.getAttribute('marker-end').slice(5,-1);if(renamed[old])p.setAttribute('marker-end',`url(#${renamed[old]})`);});}
function init(el){
 const mode=el.dataset.mode;let b='',controls='';
 if(mode==='heating')b=heating();
 else if(mode.startsWith('synoptic'))b=window.SeedCharts.render(mode,JSON.parse(el.dataset.config||'{}'));
 else if(mode==='scale')b=scale();
 else if(mode==='airmass-matrix')b=matrix();
 else if(['airmass-map','map-origin','airmass-question'].includes(mode))b=airmasses(mode);
 else if(mode==='summer-logic')b=summerLogic();
 else if(mode.startsWith('coast')){
  el.dataset.view=mode==='coast-night'?'night':'day';
  b=coast(el.dataset.view,mode==='coast-reverse');
  if(mode==='coast-explore')controls='<div class="scene-controls" data-no-tap><button data-choice="day" class="active">昼</button><button data-choice="night">夜</button></div>';
 }else if(mode.startsWith('winter-'))b=mountain(mode);
 else if(mode.startsWith('travel')){
  b=travelGraphic(0,mode==='travel-question');el.dataset.time='0';
  if(mode==='travel-explore')controls='<div class="scene-controls" data-no-tap><button data-play>再生</button><span>時間</span><input aria-label="天気図の時間" type="range" min="0" max="100" value="0"><output>高気圧が接近</output></div>';
 }else{
  const winter=mode.includes('winter');el.dataset.view=winter?'winter':'summer';
  b=seasonal(winter?'winter':'summer',{test:mode.includes('test'),neutral:mode==='map-neutral',route:mode.includes('route')});
  if(mode==='map-explore'){el.dataset.view='winter';b=seasonal('winter');controls='<div class="scene-controls" data-no-tap><button data-choice="winter" class="active">冬</button><button data-choice="summer">夏</button></div>';}
 }
 el.innerHTML=svg(b)+controls;fixMarkers(el);
 el.querySelectorAll('[data-choice]').forEach(btn=>btn.onclick=()=>{
  el.dataset.view=btn.dataset.choice;
  el.querySelector('svg').innerHTML=defs()+(mode==='coast-explore'?coast(btn.dataset.choice):seasonal(btn.dataset.choice));
  fixMarkers(el);el.querySelectorAll('[data-choice]').forEach(x=>x.classList.toggle('active',x===btn));update(el);
 });
 const range=el.querySelector('input[type=range]');if(range)range.oninput=()=>setTime(el,+range.value/100);
 const play=el.querySelector('[data-play]');if(play)play.onclick=()=>{
  if(el._timer){clearInterval(el._timer);el._timer=null;play.textContent='再生';return;}
  if(+el.dataset.time>=1)setTime(el,0);play.textContent='停止';
  el._timer=setInterval(()=>{if(getSlide(el).hidden){clearInterval(el._timer);el._timer=null;play.textContent='再生';return;}const t=Math.min(1,+el.dataset.time+.006);setTime(el,t);if(t>=1){clearInterval(el._timer);el._timer=null;play.textContent='再生';}},60);
 };
}
function setTime(el,t){el.dataset.time=t;el.querySelector('svg').innerHTML=defs()+travelGraphic(t);fixMarkers(el);const range=el.querySelector('input');if(range)range.value=Math.round(t*100);const o=el.querySelector('output');if(o)o.textContent=t<.3?'高気圧が接近':t<.7?'高気圧が東へ':'低気圧が接近';update(el);}
function update(el){
 const s=getSlide(el),step=+s.dataset.step||0,mode=el.dataset.mode;let vs=step;
 if(mode.startsWith('coast')){
  if(['sea-breeze','land-breeze'].includes(s.dataset.id))vs=step===0?1:step===1?3:4;
  else if(mode==='coast-reverse')vs=step===0?0:step===1?1:4;
  else if(mode==='coast-explore')vs=step===0?0:4;
 }else if(mode==='map-explore')vs=step===0?0:3;
 el.querySelectorAll('[data-vis]').forEach(n=>n.classList.toggle('shown',vs>=+n.dataset.vis));
}
document.querySelectorAll('.weather-visual').forEach(el=>{init(el);update(el);});
document.addEventListener('seed:step',()=>{
 document.querySelectorAll('.weather-visual').forEach(el=>{
  const s=getSlide(el);
  if(s.hidden&&el._timer){clearInterval(el._timer);el._timer=null;const b=el.querySelector('[data-play]');if(b)b.textContent='再生';}
  if(!s.hidden){
   if(+s.dataset.step===0&&((el.dataset.mode==='coast-explore'&&el.dataset.view!=='day')||(el.dataset.mode==='map-explore'&&el.dataset.view!=='winter')))init(el);
   if(+s.dataset.step===0&&el.dataset.mode==='travel-explore'&&el.dataset.time!=='0')setTime(el,0);
   update(el);
  }
 });
});
window.SeedWeather={setTime,update};
})();
