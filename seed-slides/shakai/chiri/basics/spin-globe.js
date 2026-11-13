/* 正射図法の球体。地図データと描画ライブラリは同梱してオフラインで動かす。 */
window.SeedGeoSpinAnswer=function(slide){
  const [lon,lat]=slide.arg.split(',').map(Number);
  const latitude=Math.abs(Math.round(lat));
  const longitude=Math.abs(Math.round(lon));
  const ns=lat>=0?'北緯':'南緯';
  const ew=longitude===0?'経度0°':`${lon>=0?'東経':'西経'}${longitude}°`;
  return `およそ${ns}${latitude}°・${ew}`;
};
window.SeedGeoSpinGlobe=function(slide,p){
  const [targetLon,targetLat,startLon]=slide.arg.split(',').map(Number);
  const travel=Math.min(1,p/.62),ease=travel*travel*(3-2*travel);
  const lon=startLon+(targetLon-startLon)*ease,lat=targetLat*.58*ease;
  const projection=d3.geoOrthographic().rotate([-lon,-lat]).translate([450,312]).scale(208).clipAngle(90);
  const path=d3.geoPath(projection);
  const graticule=d3.geoGraticule().step([30,30])();
  const sphere=path({type:'Sphere'});
  const land=SeedGeoGlobe.features.map(f=>`<path d="${path(f)||''}" fill="#ddd5c5" stroke="#a89f91" stroke-width=".8"/>`).join('');
  const point=[targetLon,targetLat],visible=d3.geoDistance(point,[lon,lat])<Math.PI/2;
  const xy=projection(point),showPoint=p>=.58&&visible;
  const parallel={type:'LineString',coordinates:Array.from({length:361},(_,i)=>[i-180,targetLat])};
  const meridian={type:'LineString',coordinates:Array.from({length:181},(_,i)=>[targetLon,i-90])};
  const latLine=p>=.75?`<path d="${path(parallel)||''}" fill="none" stroke="#c4161c" stroke-width="3.5" opacity=".88"/>`:'';
  const lonLine=p>=.88?`<path d="${path(meridian)||''}" fill="none" stroke="#2a718a" stroke-width="3.5" opacity=".9"/>`:'';
  const pointMark=showPoint?`<circle cx="${xy[0]}" cy="${xy[1]}" r="13" fill="#fff" stroke="#c4161c" stroke-width="5"/><circle cx="${xy[0]}" cy="${xy[1]}" r="4" fill="#c4161c"/>`:'';
  const phase=p<.58?'球体を回して地点を探す':p<.75?'赤い点が目標の地点':p<.88?'赤い緯線で南北を読む':'青い経線で東西を読む';
  return `<svg viewBox="0 0 900 610" role="img" aria-label="回転する地球で${slide.title}。${phase}" xmlns="http://www.w3.org/2000/svg">
    <text x="450" y="43" text-anchor="middle" fill="#282622" font-family="Noto Sans JP,Yu Gothic,sans-serif" font-size="31" font-weight="800">球体で位置を読む</text>
    <rect x="70" y="66" width="760" height="476" rx="16" fill="#eaf1f1"/>
    <path d="${sphere}" fill="#c9e3e9" stroke="#6e9eaa" stroke-width="3"/>
    <path d="${path(graticule)}" fill="none" stroke="#8eafb6" stroke-width="1.35" opacity=".75"/>
    ${land}${latLine}${lonLine}${pointMark}
    <text x="450" y="581" text-anchor="middle" fill="#2a718a" font-family="Noto Sans JP,Yu Gothic,sans-serif" font-size="29" font-weight="800">${phase}</text>
  </svg>`;
};
