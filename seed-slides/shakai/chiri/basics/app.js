/* 地理：緯度・経度、時差、気象・気候、世界地誌、日本地誌。 */
const SLIDES=window.SeedGeoSlides, CHAPTERS=window.SeedGeoChapters, MAPS=window.SeedGeoMaps;
const INK='#282622', BLUE='#2a718a', RED='#c4161c', GOLD='#d6a753', LAND='#e5dfd4';
const worldX=lon=>450+lon*2.18, worldY=lat=>292-lat*2.55;
const S=(body,label='地理の図')=>`<svg viewBox="0 0 900 610" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const L=(x1,y1,x2,y2,color=INK,w=4,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" ${dash?`stroke-dasharray="${dash}"`:''}/>`;
const T=(x,y,s,size=28,color=INK,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-family="Noto Sans JP,Yu Gothic,sans-serif" font-size="${size}" font-weight="800">${s}</text>`;
const C=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const baseWorld=(paint=()=>LAND)=>MAPS.world.map(f=>`<path d="${f.d}" fill="${paint(f)}" stroke="#b7b0a5" stroke-width="1.1" fill-rule="evenodd"/>`).join('');
const baseJapan=(paint=()=>LAND)=>MAPS.japan.map(f=>`<path d="${f.d}" fill="${paint(f)}" stroke="#b7b0a5" stroke-width="1.8" fill-rule="evenodd"/>`).join('');
const topLine=(label)=>T(450,43,label,31,INK);

function globeSvg(arg,p){
  let body=`<rect x="47" y="72" width="806" height="402" rx="14" fill="#eaf1f1"/>${baseWorld()}`;
  for(const lat of [-60,-30,0,30,60])body+=L(58,worldY(lat),842,worldY(lat),'#9cb7bb',1.5,'7 8');
  for(const lon of [-120,-60,0,60,120])body+=L(worldX(lon),76,worldX(lon),470,'#9cb7bb',1.5,'7 8');
  const [mode,value]=arg.split(':');
  if(mode==='lat'){
    const y=worldY(Number(value));body+=L(58,y,58+784*p,y,RED,9);
    body+=T(450,546,`${Number(value)<0?'南緯':'北緯'}${Math.abs(Number(value))}°`,42,RED);
  }else if(mode==='lon'){
    const x=worldX(Number(value));body+=L(x,75,x,75+397*p,RED,9);
    body+=T(450,546,Number(value)===0?'経度0°':Number(value)===180?'経度180°':`東経${value}°`,42,RED);
  }else if(mode==='point'){
    const [lon,lat]=value.split(',').map(Number),x=worldX(lon),y=worldY(lat);
    body+=L(58,y,58+(x-58)*p,y,RED,5)+L(x,75,x,75+(y-75)*p,BLUE,5);
    body+=C(x,y,9+12*p,RED);
    body+=T(450,546,`${lat<0?'南緯':'北緯'}${Math.abs(lat)}°・${lon<0?'西経':'東経'}${Math.abs(lon)}°`,34,RED);
  }else if(arg==='bands'){
    body+=`<rect x="58" y="${worldY(60)}" width="784" height="${worldY(0)-worldY(60)}" fill="#d8b56b" opacity="${.18+.18*p}"/><rect x="58" y="${worldY(0)}" width="784" height="${worldY(-60)-worldY(0)}" fill="#83bfd0" opacity="${.16+.2*p}"/>`;
    body+=T(450,546,'北緯　｜　赤道　｜　南緯',34,BLUE);
  }else if(arg==='ew'){
    const x=worldX(0);body+=L(x,75,x,470,RED,7);
    body+=T(240,546,'西経',38,BLUE)+T(660,546,'東経',38,RED);
  }else if(arg==='japan'){
    const f=MAPS.world.find(f=>f.id==='JPN');if(f)body+=`<path d="${f.d}" fill="${RED}" opacity="${.35+.65*p}" stroke="${RED}" stroke-width="2"/>`;
    body+=T(450,546,'北半球・東半球',38,RED);
  }else if(arg==='edges'){
    body+=L(58,75,58,470,RED,5)+L(842,75,842,470,RED,5);
    body+=T(450,546,'左右の端は地球上でつながる',32,RED);
  }else{
    body+=L(58,worldY(0),58+784*p,worldY(0),RED,7)+L(worldX(0),75,worldX(0),75+395*p,BLUE,7);
    body+=T(450,546,'横が緯度　・　縦が経度',34,BLUE);
  }
  return S(topLine('世界の位置を読む')+body,'緯度と経度の世界地図');
}

const focus={
  EastAsia:[119,35,55,'Asia'],SoutheastAsia:[108,8,47,'Asia'],SouthAsia:[78,22,47,'Asia'],WestAsia:[47,27,46,'Asia'],
  Alps:[10,47,24,'Europe'],WestEurope:[1,51,35,'Europe'],Sahara:[12,24,66,'Africa'],Nile:[31,24,35,'Africa'],
  Savanna:[20,8,66,'Africa'],EastAfrica:[38,0,38,'Africa'],SouthAfrica:[25,-28,43,'Africa'],
  Rockies:[-112,42,32,'North America'],GreatPlains:[-99,39,34,'North America'],GreatLakes:[-85,45,28,'North America'],
  Andes:[-71,-19,40,'South America'],Amazon:[-61,-4,52,'South America']
};
const CONTINENTS=['Asia','Europe','Africa','North America','South America','Oceania'];
const regionJapan={Hokkaido:['Hokkaido'],Tohoku:['Tohoku'],Kanto:['Kanto'],Chubu:['Chubu'],Kinki:['Kinki'],ChugokuShikoku:['Chugoku','Shikoku'],KyushuOkinawa:['Kyushu','Okinawa']};

function worldSvg(arg,p){
  const selected=CONTINENTS.includes(arg)?arg:(focus[arg]?.[3]||null);
  const country=MAPS.world.find(f=>f.id===arg);
  const colors={'Asia':'#d9b57a','Europe':'#94bac6','Africa':'#d7a891','North America':'#a9c2aa','South America':'#baaccb','Oceania':'#aec9d2'};
  let body=`<rect x="47" y="72" width="806" height="402" rx="14" fill="#eaf1f1"/>`;
  body+=baseWorld(f=>arg==='continents'?colors[f.continent]||LAND:(CONTINENTS.includes(arg)&&f.continent===selected?'#d8c49d':LAND));
  if(selected&&CONTINENTS.includes(arg))body+=MAPS.world.filter(f=>f.continent===selected).map(f=>`<path d="${f.d}" fill="${RED}" opacity="${.04+.46*p}" stroke="none"/>`).join('');
  if(country)body+=`<path d="${country.d}" fill="${RED}" opacity="${.25+.75*p}" stroke="${RED}" stroke-width="3"/>`;
  if(focus[arg]){
    const [lon,lat,r]=focus[arg],x=worldX(lon),y=worldY(lat);
    body+=`<circle cx="${x}" cy="${y}" r="${r*(.55+.45*p)}" fill="${RED}" opacity="${.10+.14*p}" stroke="${RED}" stroke-width="${3*p}"/>`+C(x,y,7+5*p,RED);
  }
  const label=arg==='continents'?'六つの州を位置で比べる':country?'赤く塗った国に注目':focus[arg]?'赤い印が対象地域':selected?'色の付いた州に注目':'地域の位置を確認';
  body+=T(450,545,label,34,RED);
  return S(topLine('世界の中の位置')+body,'世界地図');
}

function japanSvg(arg,p){
  const regions=regionJapan[arg]||[];
  let body=`<rect x="60" y="72" width="780" height="480" rx="14" fill="#eaf1f1"/>`;
  body+=baseJapan(f=>regions.includes(f.region)?'#d2afa0':LAND);
  if(regions.length)body+=MAPS.japan.filter(f=>regions.includes(f.region)).map(f=>`<path d="${f.d}" fill="${RED}" opacity="${.12+.65*p}" stroke="${RED}" stroke-width="2"/>`).join('');
  else body+=C(130+(144-122)*25,62+(46-44)*22.5,8+5*p,RED)
    +C(130+(128-122)*25,62+(46-26)*22.5,8+5*p,RED);
  return S(topLine('日本の中の位置')+body,'日本の地方区分地図');
}

function clockFace(cx,cy,hour,label){
  const a=Math.PI*(hour%12)/6-Math.PI/2;
  return C(cx,cy,80,'#fff')+`<circle cx="${cx}" cy="${cy}" r="80" fill="none" stroke="${INK}" stroke-width="4"/>`
    +L(cx,cy,cx+43*Math.cos(a),cy+43*Math.sin(a),RED,7)+L(cx,cy,cx,cy-58,BLUE,4)+C(cx,cy,6,INK)
    +T(cx,cy+124,label,28,INK);
}
function timeSvg(arg,p){
  if(arg==='formula')return S(topLine('地球の自転')+T(450,235,'360° ÷ 24時間',56,BLUE)+L(150,285,750,285,GOLD,6)+T(450,398,'15° ＝ 1時間',74,RED),'時差の計算式');
  if(arg==='rotation'){
    const r=175,cx=360,cy=306;
    let body=C(cx,cy,r,'#eaf1f1')+`<path d="M ${cx} ${cy-r} A ${r} ${r} 0 0 0 ${cx} ${cy+r} Z" fill="#6b8ca3" opacity=".65"/>`;
    body+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${BLUE}" stroke-width="7"/>`;
    body+=L(cx-r,cy,cx+r,cy,'#b4ced1',3)+L(cx,cy-r,cx,cy+r,'#b4ced1',3);
    body+=C(745,210,48,'#d5ad5e')+T(360,555,'明るい側と暗い側',37,BLUE);
    return S(topLine('地球が自転する')+body,'地球の昼と夜');
  }
  const config={east:[0,15,'西の地点','東の地点',12,13],west:[0,-15,'基準','西の地点',12,11],eastwest:[-15,15,'西側','東側',11,13],gap30:[0,30,'基準','東へ30°',12,14],gap45:[0,45,'基準','東へ45°',12,15],jst:[0,135,'0°','東経135°',12,21],utc9:[0,135,'0°','東経135°',12,21],clock9:[0,135,'0°','東経135°',12,21],nextday:[0,135,'0°','東経135°',17,2],practice60:[0,60,'基準','東へ60°',8,12],practice30:[0,-30,'基準','西へ30°',15,13]};
  if(['dateline','crosswest','crosseast'].includes(arg)){
    let body=`<rect x="68" y="110" width="764" height="318" rx="12" fill="#eaf1f1"/>${baseWorld()}`;
    body+=L(worldX(180),84,worldX(180),467,RED,8,'16 13');
    body+=T(450,540,arg==='crosswest'?'西へ越える：日付を1日進める':arg==='crosseast'?'東へ越える：日付を1日戻す':'180°付近を通る線',33,RED);
    return S(topLine('日付変更線')+body,'日付変更線の模式図');
  }
  if(arg==='zones'){
    let body=`<rect x="58" y="110" width="784" height="320" rx="12" fill="#eaf1f1"/>${baseWorld()}`;
    for(let i=-165;i<=165;i+=15)body+=L(worldX(i),88,worldX(i),475,BLUE,1.6,'5 9');
    body+=T(450,540,'国・地域の標準時は境界が曲がる',31,RED);
    return S(topLine('基本モデルと実際')+body,'時刻帯の模式図');
  }
  const c=config[arg]||config.east;const [lon1,lon2,label1,label2,h1,h2]=c;
  let body=`<rect x="58" y="88" width="784" height="250" rx="12" fill="#eaf1f1"/><g transform="translate(0,38) scale(1,.56)">${baseWorld()}</g>`;
  body+=L(worldX(lon1),83,worldX(lon1),83+250*p,BLUE,7)+L(worldX(lon2),83,worldX(lon2),83+250*p,RED,7);
  body+=clockFace(270,435,h1,label1)+clockFace(630,435,h2,label2);
  return S(topLine('経度と時計を比べる')+body,'時差の模式図');
}

const chartData={
  temperature:{rain:[.36,.35,.42,.45,.53,.65,.75,.63,.58,.45,.4,.35],temp:[.18,.23,.37,.52,.7,.84,.93,.9,.77,.58,.38,.22]},
  rainfall:{rain:[.18,.2,.28,.35,.48,.7,.86,.83,.66,.48,.34,.2],temp:[.4,.42,.46,.55,.65,.72,.78,.77,.7,.6,.5,.43]},
  basic:{rain:[.2,.22,.33,.44,.62,.74,.79,.66,.59,.5,.32,.22],temp:[.2,.22,.32,.47,.62,.75,.88,.86,.7,.53,.37,.24]},
  tropical:{rain:[.52,.58,.7,.79,.86,.92,.94,.91,.82,.69,.6,.55],temp:[.82,.83,.84,.85,.84,.82,.81,.82,.83,.84,.82,.82]},
  dry:{rain:[.09,.1,.12,.12,.1,.08,.1,.11,.1,.12,.11,.09],temp:[.25,.32,.45,.6,.76,.88,.95,.92,.77,.59,.4,.27]},
  temperate:{rain:[.28,.3,.36,.45,.62,.72,.76,.67,.55,.48,.36,.3],temp:[.19,.23,.35,.51,.68,.81,.9,.88,.74,.55,.37,.23]},
  cold:{rain:[.15,.17,.22,.3,.46,.65,.72,.63,.45,.32,.22,.17],temp:[.05,.07,.17,.36,.58,.72,.81,.75,.55,.33,.15,.07]},
  polar:{rain:[.10,.09,.1,.12,.16,.22,.23,.2,.16,.13,.11,.1],temp:[.03,.03,.06,.12,.2,.3,.36,.31,.21,.12,.06,.03]}
};
function chartSvg(arg,p){
  const d=chartData[arg]||chartData.basic;
  let body=`<rect x="74" y="94" width="752" height="418" rx="12" fill="#fbfaf6"/>`;
  for(let k=0;k<5;k++)body+=L(104,120+k*92,794,120+k*92,'#dedbd5',1.6);
  const points=[];
  d.rain.forEach((v,i)=>{
    const x=119+i*55,bar=315*v*p;
    body+=`<rect x="${x}" y="${490-bar}" width="33" height="${bar}" fill="${BLUE}" opacity=".72"/>`;
    points.push(`${i?'L':'M'}${x+16},${465-330*d.temp[i]}`);
  });
  body+=`<path d="${points.join(' ')}" fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="${p}"/>`;
  body+=T(216,76,'降水量（棒）',27,BLUE)+T(667,76,'気温（線）',27,RED);
  body+=T(450,555,'1月　　　4月　　　7月　　　10月　　　12月',27,INK);
  body+=T(755,590,'模式図・数値は仮',21,'#746e65');
  return S(body,'気温と降水量の模式図');
}

function mountainSvg(arg,p){
  let body=`<rect x="60" y="80" width="780" height="460" rx="14" fill="#edf3f1"/>`;
  body+=`<path d="M 60 500 L 250 500 L 450 185 L 655 500 L 840 500 Z" fill="#b8b3a6" stroke="${INK}" stroke-width="4"/>`;
  body+=`<path d="M 330 375 L 450 185 L 575 375" fill="none" stroke="#eee8da" stroke-width="22"/>`;
  body+=`<circle cx="188" cy="220" r="35" fill="#a9c4cc"/><circle cx="225" cy="205" r="42" fill="#a9c4cc"/><circle cx="260" cy="223" r="32" fill="#a9c4cc"/>`;
  if(['mountain','windward','leeward','japanwinter','pacificwinter'].includes(arg)){
    for(let i=0;i<5;i++)body+=L(165+i*23,275,158+i*23,275+70*p,BLUE,4);
  }
  if(arg==='altitude')body+=L(450,470,450,470-220*p,RED,9);
  body+=T(205,565,arg==='altitude'?'ふもと':'風上',31,BLUE)+T(705,565,arg==='altitude'?'山の上':'風下',31,RED);
  return S(topLine('山と空気の関係')+body,'山地と降水の模式図');
}

function weatherTimelineSvg(arg,p){
  let body=`<rect x="72" y="102" width="756" height="395" rx="14" fill="#f2f4ef"/>`;
  if(arg==='weather'){
    const symbols=['☀','☁','☂','☀','☁'];
    symbols.forEach((symbol,i)=>{
      const x=153+i*148;
      body+=C(x,288,59,i===2?'#b7ced7':'#e7d5a7')+T(x,303,symbol,51,i===2?BLUE:INK);
      body+=T(x,410,`${i+1}日目`,25,INK);
    });
    body+=T(450,550,'日ごとの天気は変わる',34,RED);
  }else{
    for(let i=0;i<16;i++){
      const x=122+i*43;
      body+=`<rect x="${x}" y="${264-(i%4)*15}" width="24" height="${120+(i%4)*15}" fill="${BLUE}" opacity="${.25+.4*p}"/>`;
    }
    body+=L(107,280,797,280,RED,7);
    body+=T(150,440,'長い期間',29,INK)+T(750,440,'平均を見る',29,INK);
    body+=T(450,550,'一日だけでは気候は決まらない',32,RED);
  }
  return S(topLine(arg==='weather'?'短い時間の変化':'長い期間の傾向')+body,'天気と気候の時間スケール');
}

function coastSvg(arg,p){
  let body=`<rect x="70" y="100" width="760" height="392" rx="14" fill="#eef1ec"/>`;
  body+=`<rect x="70" y="310" width="365" height="182" fill="#a7c7d1"/><rect x="435" y="310" width="395" height="182" fill="#d9c6a5"/>`;
  body+=L(435,155,435,492,INK,4);
  body+=C(235,203,46,'#e1bb65')+C(590,236,33,'#bfd1d4')+C(625,220,43,'#bfd1d4')+C(663,240,31,'#bfd1d4');
  if(['wind','monsoon','japansummer'].includes(arg)){
    for(let i=0;i<3;i++)body+=L(180,270+i*26,180+470*p,270+i*26,BLUE,4);
  }
  if(arg==='current'){
    body+=L(125,395,385,395,RED,12)+L(125,440,385,440,BLUE,12);
  }
  body+=T(251,558,'海',36,BLUE)+T(649,558,'陸',36,RED);
  return S(topLine('海と陸を比べる')+body,'海と陸の気候模式図');
}

function climateSvg(arg,p){
  if(['altitude','mountain','windward','leeward','japanwinter','pacificwinter'].includes(arg))return mountainSvg(arg,p);
  if(['weather','climate'].includes(arg))return weatherTimelineSvg(arg,p);
  if(['ocean','current','wind','monsoon','japansummer'].includes(arg))return coastSvg(arg,p);
  if(arg==='typhoon'){
    let body=`<rect x="66" y="91" width="768" height="407" rx="13" fill="#eaf1f1"/>${baseWorld()}`;
    const x=worldX(arg==='typhoon'?132:140),y=worldY(arg==='typhoon'?18:36);
    body+=`<circle cx="${x}" cy="${y}" r="${28+48*p}" fill="${arg==='typhoon'?RED:BLUE}" opacity=".20"/>`;
    body+=T(450,550,arg==='weather'?'一日の変化':arg==='climate'?'長い期間の特徴':arg==='typhoon'?'進路と地形で影響が変わる':'海・風・季節を重ねて見る',31,RED);
    return S(topLine('気候をつくる条件')+body,'気候の世界地図');
  }
  if(arg==='japan')return japanSvg('all',p);
  let body=`<rect x="60" y="90" width="780" height="400" rx="13" fill="#eaf1f1"/>${baseWorld()}`;
  const bands=arg==='tropical'?[[worldY(20),worldY(-20),'#e6b272']]:arg==='polar'?[[worldY(85),worldY(65),'#94bfd0'],[worldY(-60),worldY(-75),'#94bfd0']]:[[worldY(35),worldY(-35),'#e6b272']];
  for(const [a,b,color] of bands)body+=`<rect x="58" y="${Math.min(a,b)}" width="784" height="${Math.abs(b-a)}" fill="${color}" opacity="${.18+.34*p}"/>`;
  body+=T(450,551,arg==='summary'?'緯度・標高・海・風・地形':arg==='bands'?'気候帯は一直線ではない':'赤道からの距離に注目',31,RED);
  return S(topLine('気候の広がり')+body,'気候帯の模式図');
}

function figure(slide,p){
  if(slide.kind==='cover'){
    if(slide.chapter===0)return globeSvg('world',1);
    if(slide.chapter===1)return timeSvg('east',1);
    if(slide.chapter===2)return climateSvg('latitude',1);
    if(slide.chapter===3)return worldSvg('continents',1);
    return japanSvg('all',1);
  }
  if(slide.kind==='spin')return SeedGeoSpinGlobe(slide,p);
  if(slide.kind==='globe')return globeSvg(slide.arg,p);
  if(slide.kind==='time')return timeSvg(slide.arg,p);
  if(slide.kind==='chart')return chartSvg(slide.arg,p);
  if(slide.kind==='climate')return climateSvg(slide.arg,p);
  if(slide.kind==='world')return worldSvg(slide.arg,p);
  return japanSvg(slide.arg,p);
}

let index=0,progress=0,motionToken=0,globeStep=0;
const globeStages=[0,.65,.82,1];
function render(p=progress){
  progress=p;const s=SLIDES[index],ch=CHAPTERS[s.chapter],stage=document.getElementById('stage'),art=figure(s,p);
  if(s.kind==='cover')stage.innerHTML=`<section class="deck section-cover"><p class="eyebrow">地理　／　${ch.name}</p><h1 class="headline">${s.title}</h1><p class="cover-sub">${s.lead}</p><div class="cover-art">${art}</div><footer class="footer"><span>中学地理　${ch.name}</span><b>SeeD EDUCATION</b></footer></section>`;
  else stage.innerHTML=`<section class="deck"><p class="eyebrow">地理　／　${ch.name}</p><h1 class="headline">${s.title}</h1><div class="visual" data-label="${s.kind==='spin'?'球体で調べる':s.kind==='chart'?'雨温図を読む':s.kind==='time'?'時差を考える':'地図で考える'}">${art}</div><div class="copy"><p class="lead">${s.lead}</p><p class="detail">${s.kind==='spin'&&p>=.92?SeedGeoSpinAnswer(s):s.detail}</p></div><footer class="footer"><span>中学地理　${ch.name}</span><b>SeeD EDUCATION</b></footer></section>`;
  document.getElementById('counter').textContent=`${index+1} / ${SLIDES.length}`;
  document.getElementById('memoPanel').textContent=s.notes;
  document.title=`${s.title}｜地理｜SeeD`;
}
function animate(){
  if(document.documentElement.classList.contains('video-mode'))return;
  const token=++motionToken,start=performance.now(),duration=850;
  function step(now){if(token!==motionToken)return;render(Math.min(1,(now-start)/duration));if(now-start<duration)requestAnimationFrame(step);}
  requestAnimationFrame(step);
}
function go(n){motionToken++;index=Math.max(0,Math.min(SLIDES.length-1,n));progress=0;globeStep=0;render();location.hash=`${index+1}`;if(SLIDES[index].kind!=='spin')animate();}
function animateGlobe(from,to){
  const token=++motionToken,start=performance.now(),duration=850;
  function step(now){if(token!==motionToken)return;const t=Math.min(1,(now-start)/duration),ease=t*t*(3-2*t);render(from+(to-from)*ease);if(t<1)requestAnimationFrame(step);}
  requestAnimationFrame(step);
}
function advance(){
  if(SLIDES[index].kind==='spin'&&globeStep<3){const from=progress;globeStep++;animateGlobe(from,globeStages[globeStep]);}
  else go(index+1);
}
function retreat(){
  if(SLIDES[index].kind==='spin'&&globeStep>0){const from=progress;globeStep--;animateGlobe(from,globeStages[globeStep]);}
  else go(index-1);
}
document.getElementById('next').onclick=advance;
document.getElementById('prev').onclick=retreat;
document.getElementById('memo').onclick=()=>{const x=document.getElementById('memoPanel');x.hidden=!x.hidden;};
document.getElementById('stage').onclick=advance;
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();advance()}if(e.key==='ArrowLeft'){e.preventDefault();retreat()}if(e.key==='m'||e.key==='M')document.getElementById('memo').click()});
document.addEventListener('contextmenu',e=>{if(e.target.closest('#stage')){e.preventDefault();retreat()}});
const first=Number(location.hash.slice(1));if(Number.isInteger(first)&&first>=1&&first<=SLIDES.length)index=first-1;
window.SeedGeo={slides:SLIDES,chapters:CHAPTERS,get index(){return index},get globeStep(){return globeStep},setIndex:go,renderAt:p=>render(p)};
render();
