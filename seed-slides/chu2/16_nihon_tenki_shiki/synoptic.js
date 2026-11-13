(()=>{
const T=(x,y,s,c='',a='')=>`<text x="${x}" y="${y}" class="${c}" ${a}>${String(s).replaceAll('&','&amp;').replaceAll('<','&lt;')}</text>`;
const V=(n,b)=>`<g data-vis="${n}">${b}</g>`;
const xy=(lon,lat)=>[(lon-85)/80*1100,(65-lat)/55*620];
const arrow=(d,at=2,red=false)=>V(at,`<path d="${d}" class="syn-wind ${red?'red':''}" marker-end="url(#${red?'warm':'blue'}-arrow)"/><path d="${d}" class="flow-dots"/>`);
function base(){return '<rect width="1100" height="620" fill="#f7faf9"/>'+window.MAP_PATHS.map(d=>`<path d="${d}" class="syn-land"/>`).join('');}
function front(kind,variant=0){
 const arr=kind==='baiu'?[[111,29],[120,31],[130,33],[140,36],[151,39]]:[[113+variant*3,41-variant*2],[111,36],[108,29],[104,24]];
 let b='';const points=arr.map(p=>xy(...p));
 for(let i=0;i<points.length-1;i++){
  const [x,y]=points[i],[xx,yy]=points[i+1];const len=Math.hypot(xx-x,yy-y),a=Math.atan2(yy-y,xx-x)*180/Math.PI;
  b+=`<path d="M${x},${y} L${xx},${yy}" class="syn-front ${kind==='baiu'?'stationary':'cold-front'}"/>`;
  const n=Math.max(1,Math.floor(len/50));for(let j=0;j<n;j++){
   const t=(j+.5)/n,px=x+t*(xx-x),py=y+t*(yy-y);
   const red=kind==='baiu'&&(i+j)%2===0;
   b+=`<g transform="translate(${px},${py}) rotate(${a})">${red?'<path d="M-12 0 A12 12 0 0 0 12 0" fill="#b43f45"/>':'<path d="M-12 0 L0 16 L12 0Z" fill="#2c6ea1"/>'}</g>`;
  }
 }
 if(kind==='spring'){
  const p=xy(113+variant*3,41-variant*2);b+=`<path d="M${p} Q${p[0]+80} ${p[1]-15} ${p[0]+150} ${p[1]+40}" class="syn-front warm-front"/>`;
  for(let i=1;i<=3;i++)b+=`<path d="M${p[0]+i*38-12},${p[1]+i*7} a12,12 0 0 1 24,0" fill="#b43f45"/>`;
 }
 return b;
}
function model(kind,cfg={}){
 const variant=cfg.variant||0,d=window.SYNOPTIC_DATA[kind+variant];let b=base();
 d.curves.forEach(p=>b+=`<path d="${p.d}" class="syn-isobar ${p.level%20===0?'major':''}"/>`);
 if(!cfg.mini)d.labels.forEach(p=>b+=`<g class="syn-value"><rect x="${p.x-31}" y="${p.y-20}" width="62" height="27" fill="#fbfdfb"/>${T(p.x,p.y,String(p.value),'syn-number','text-anchor="middle"')}</g>`);
 if(kind==='spring'||kind==='baiu')b+=front(kind,variant);
 d.centers.forEach(p=>b+=`<g><circle cx="${p.x}" cy="${p.y}" r="29" fill="#fffdf7" opacity=".9"/>${T(p.x,p.y+13,p.type,p.type==='台'?'syn-center typhoon':'syn-center','text-anchor="middle"')}</g>`);
 if(!cfg.mini){
  b+=T(1035,40,'北 ↑','sml');
  b+=T(40,595,'模式気圧場／等圧線は4 hPaごと','syn-caption');
  if(cfg.focus==='reading')b+=V(1,'<rect x="670" y="250" width="145" height="160" class="syn-focus"/>')+V(2,'<path d="M150 350 Q470 470 800 320" class="syn-guide"/>')+V(3,'<rect x="250" y="190" width="280" height="280" class="syn-focus"/>');
  else if(kind==='winter'){
   b+=V(1,'<rect x="665" y="220" width="130" height="225" class="syn-focus"/>');
   if(!cfg.quiz)b+=arrow('M640 230 Q705 270 790 360',2)+V(3,T(835,420,'寒気','sml cold syn-halo'));
  }else if(kind==='summer'){
   b+=V(1,'<ellipse cx="875" cy="430" rx="205" ry="120" class="syn-focus"/>');
   if(!cfg.quiz)b+=arrow('M810 430 Q775 360 730 295',2,true);
  }else if(kind==='baiu'){
   b+=V(1,'<path d="M350 402 Q620 350 915 286" class="syn-guide"/>');
   if(!cfg.quiz)b+=arrow('M760 490 Q715 420 670 355',2,true)+V(2,T(730,550,'暖かく湿った空気','sml warm syn-halo'));
   b+=V(3,'<path d="M510 335 L470 340 M550 325 L510 330 M590 315 L550 320" class="syn-rain"/>');
  }else if(kind==='spring'){
   b+=V(1,'<rect x="680" y="210" width="145" height="190" class="syn-focus"/>');
   if(!cfg.quiz)b+=arrow('M220 100 L910 100',2)+V(2,T(565,75,'上空の偏西風','sml syn-halo','text-anchor="middle"'));
  }else if(kind==='typhoon'){
   const p=d.centers[0];b+=V(1,`<ellipse cx="${p.x}" cy="${p.y}" rx="110" ry="105" class="syn-focus"/>`);
   if(cfg.focus==='typhoon-route')b+=arrow('M625 530 Q590 400 680 300 T935 145',2,true)+V(3,T(70,540,'進路は一例。周囲の気圧配置で変わる。','sml syn-halo'));
   else if(!cfg.quiz)b+=arrow(`M${p.x+130} ${p.y+35} Q${p.x+90} ${p.y-130} ${p.x-10} ${p.y-95}`,2)+arrow(`M${p.x-130} ${p.y-35} Q${p.x-90} ${p.y+130} ${p.x+10} ${p.y+95}`,2);
  }
 }
 return b;
}
function auth(cfg){
 let b='<rect width="1100" height="620" fill="#fff"/>';
 b+=`<image href="assets/charts/${cfg.chart}.png" x="218" y="0" width="664" height="620" preserveAspectRatio="xMidYMid meet"/>`;
 const box=(x,y,w,h)=>`<rect x="${218+x*664}" y="${y*620}" width="${w*664}" height="${h*620}" class="syn-focus"/>`;
 if(cfg.focus==='winter')b+=V(1,box(.04,.40,.20,.22))+V(2,box(.70,.21,.22,.25))+V(3,box(.48,.15,.17,.45));
 else if(cfg.focus==='summer')b+=V(1,box(.63,.43,.22,.22))+V(2,box(.39,.32,.49,.37))+V(3,box(.5,.00,.35,.18));
 else if(cfg.focus==='spring')b+=V(1,box(.20,.35,.25,.27))+V(2,box(.45,.2,.28,.3))+V(3,'<path d="M290 220 L750 220" class="syn-guide"/>');
 else if(cfg.focus==='typhoon')b+=V(1,box(.30,.29,.45,.45))+V(2,box(.38,.36,.30,.30));
 else {
  b+=V(1,box(.20,.36,.49,.23));
  if(cfg.focus==='both')b+=V(2,box(.53,.60,.22,.25));
  else b+=V(2,box(.25,.37,.36,.22));
 }
 b+=T(30,580,'気象庁の','sml')+T(30,610,'実際の天気図','sml');return b;
}
function pair(cfg){
 const names={spring:'前線を伴う温帯低気圧',typhoon:'台風の模式図',baiu:'梅雨型',summer:'夏型'};let b='<rect width="1100" height="620" fill="#fffdfa"/>';
 cfg.kinds.forEach((k,i)=>{
  const x=20+i*550;b+=`<svg x="${x}" y="80" width="510" height="420" viewBox="0 0 1100 620">${model(k,{mini:true})}</svg>`+T(x+255,65,names[k],'syn-pair-title','text-anchor="middle"');
 });
 b+=V(1,T(550,560,cfg.kinds[0]==='baiu'?'高気圧が強まり、前線が北へ':'同じ「低」でも、成り立ちが違う','syn-pair-title','text-anchor="middle"'));return b;
}
function overview(){
 let b='<rect width="1100" height="620" fill="#fffdfa"/>';const a=[['winter','冬型：縦じま',1,0,15],['summer','夏型：南から張り出す',1,370,15],['spring','春・秋：高低が移動',2,740,15],['baiu','梅雨・秋雨：長い前線',2,185,320],['typhoon','台風：混み合う丸い線',3,555,320]];
 a.forEach(([k,n,at,x,y])=>{b+=`<rect x="${x+5}" y="${y}" width="345" height="245" class="syn-tile"/><svg x="${x+10}" y="${y+8}" width="335" height="200" viewBox="0 0 1100 620">${model(k,{mini:true})}</svg>`+V(at,T(x+177,y+232,n,'syn-tile-title','text-anchor="middle"'));});return b;
}
function engine(){return `<rect width="1100" height="620" fill="#f5fafb"/><image href="assets/charts/typhoon-satellite.png" x="20" y="80" width="400" height="400" preserveAspectRatio="xMidYMid meet"/>${T(220,530,'実際の台風の雲（気象庁）','sml','text-anchor="middle"')}<path d="M460 520 H1070" stroke="#64a2ba" stroke-width="5"/>${T(750,565,'暖かい海','column-head','text-anchor="middle"')}${arrow('M750 480 L750 350',1,true)}${V(1,T(815,420,'水蒸気','sml warm'))}${arrow('M750 320 L750 195',2,true)}${V(2,T(750,150,'凝結 → 熱の放出','column-head','text-anchor="middle"')+T(750,230,'積乱雲が発達','sml','text-anchor="middle"'))}${V(3,T(750,70,'中心付近の気圧が下がる','column-head cold','text-anchor="middle"'))}`;}
function hazard(cfg){
 let b='<rect width="1100" height="620" fill="#fffdfa"/>';
 if(cfg.hazard==='rain'){
  b+=T(550,70,'大雨の水は、どこへ行く？','big','text-anchor="middle"');
  [['土の中','土砂災害'],['地表','浸水害'],['川','洪水・氾濫']].forEach((a,i)=>{const x=185+i*365;b+=arrow(`M550 110 L${x} 215`,i+1)+V(i+1,`<rect x="${x-150}" y="250" width="300" height="115" class="syn-causebox"/>${T(x,315,a[0],'column-head','text-anchor="middle"')}<path d="M${x} 380 V440" class="syn-cause-line" marker-end="url(#blue-arrow)"/>${T(x,510,a[1],'syn-result','text-anchor="middle"')}`);});
 }else if(cfg.hazard==='surge'){
  b+='<image href="assets/coast-landscape.webp" x="0" y="0" width="1100" height="620" preserveAspectRatio="xMidYMid slice"/>';
  b+=T(70,70,'海','column-head syn-halo')+T(960,70,'陸','column-head syn-halo');
  b+=V(1,T(220,165,'気圧が低下','column-head syn-halo','text-anchor="middle"')+'<path d="M80 432 H570" class="syn-normal-level"/>'+T(85,475,'普段の水位','sml syn-halo'));
  b+=arrow('M120 280 L700 280',2)+V(2,T(550,240,'岸へ吹き寄せる風','column-head syn-halo','text-anchor="middle"'));
  b+=V(3,'<path d="M0 380 H630 L770 430 L720 620 H0Z" fill="#5aa4c2" opacity=".65"/><path d="M0 380 H630 L770 430" stroke="#a62c32" stroke-width="5" fill="none"/>'+T(180,350,'海面全体の水位が上がる','sml syn-halo'));
 }else{
  const a=cfg.hazard==='action'?[['普段から','危険な場所・避難先'],['悪化しそうなとき','予報・警報・自治体情報'],['危険が高まる前','安全な行動を早めに']]:[['暴風','物が飛ぶ・交通への被害'],['海上の強風','高波が発達'],['強い寒気・冬型','大雪・吹雪']];
  a.forEach((v,i)=>{const y=100+i*170;b+=V(i+1,`<rect x="60" y="${y-35}" width="280" height="105" class="syn-causebox"/>${T(200,y+29,v[0],'column-head','text-anchor="middle"')}<path d="M370 ${y+20} H510" class="syn-cause-line" marker-end="url(#blue-arrow)"/>${T(550,y+30,v[1],'syn-result')}`);});
 }
 return b;
}
function render(mode,cfg){
 if(mode==='synoptic-auth')return auth(cfg);
 if(mode==='synoptic-pair')return pair(cfg);
 if(mode==='synoptic-overview')return overview();
 if(mode==='synoptic-hazard')return hazard(cfg);
 if(cfg.focus==='typhoon-engine')return engine();
 return model(cfg.kind,cfg);
}
window.SeedCharts={render,model};
})();
