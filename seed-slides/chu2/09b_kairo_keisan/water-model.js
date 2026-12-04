/* Angled classroom model. All reservoirs stand on the same horizontal bench. */
(() => {
  const T = window.THREE;
  if (!T) return;
  let renderer;
  try { renderer = new T.WebGLRenderer({antialias:true,alpha:false}); } catch { return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.setClearColor(0xf2f8f8);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const wrap = document.createElement('div');
  wrap.style.cssText='position:absolute;inset:0;pointer-events:none';
  const canvas=renderer.domElement;
  canvas.style.cssText='width:100%;height:100%;display:block';
  const labels=document.createElementNS('http://www.w3.org/2000/svg','svg');
  labels.style.cssText='position:absolute;inset:0;width:100%;height:100%;font:700 24px "Yu Gothic",sans-serif;text-anchor:middle';
  wrap.append(canvas,labels);
  const vec=(x,y,z)=>new T.Vector3(x,y,z);
  let scene,camera,flows=[],annotations=[],host,w,h;
  function mesh(geo,mat,x=0,y=0,z=0) {
    const m=new T.Mesh(geo,mat);m.position.set(x,y,z);scene.add(m);return m;
  }
  const mat=(color,settings={})=>new T.MeshStandardMaterial({color,roughness:.38,...settings});
  function box(x,y,z,a,b,c,m) {return mesh(new T.BoxGeometry(a,b,c),m,x,y,z);}
  function cylinder(a,b,r,m) {
    const d=b.clone().sub(a),mid=a.clone().lerp(b,.5);
    const o=mesh(new T.CylinderGeometry(r,r,d.length(),18),m,mid.x,mid.y,mid.z);
    o.quaternion.setFromUnitVectors(vec(0,1,0),d.normalize());return o;
  }
  function pipe(points,rate,total) {
    const color=mat(rate?0x298ca8:0x8c9ba4),ring=mat(0x486c78);
    const path=new T.CurvePath();
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i];
      cylinder(a,b,.095,color);
      path.add(new T.LineCurve3(a,b));
      mesh(new T.SphereGeometry(.099,14,10),color,a.x,a.y,a.z);
      const d=b.clone().sub(a);
      if(d.length()>1.4){const m=a.clone().lerp(b,.5),e=d.normalize().multiplyScalar(.035);cylinder(m.clone().sub(e),m.clone().add(e),.12,ring);}
    }
    if(!rate)return;
    const len=path.getLength(),count=Math.max(2,Math.round(len/.62));
    for(let j=0;j<count;j++){
      const point=mesh(new T.SphereGeometry(.05,8,6),new T.MeshBasicMaterial({color:0xffffff}));
      // Offset the tracer onto the visible surface of the pipe.
      flows.push({point,path,len,phase:j/count,speed:1.65*rate/total});
    }
  }
  function tank(x,height,name,value){
    const width=1.58,depth=1.35,wall=3.02;
    const liquid=mat(0x26b6d2,{transparent:true,opacity:.83,roughness:.2});
    box(x,height/2+.12,0,width,height,depth,liquid);
    box(x,height+.12,0,width,.027,depth,mat(0x74e4ea,{roughness:.12}));
    const edge=mat(0x769aa6), base=mat(0x61828c);
    box(x,.09,0,width+.14,.16,depth+.12,base);
    const glass=mat(0xc6f1f3,{transparent:true,opacity:.09,depthWrite:false});
    for(const z of [-depth/2,depth/2]) {
      box(x,wall/2+.12,z,width,wall,.025,glass);
      cylinder(vec(x-width/2,wall+.12,z),vec(x+width/2,wall+.12,z),.022,edge);
      for(const side of [-1,1])cylinder(vec(x+side*width/2,.12,z),vec(x+side*width/2,wall+.12,z),.017,edge);
    }
    for(const side of [-1,1])cylinder(vec(x+side*width/2,wall+.12,-depth/2),vec(x+side*width/2,wall+.12,depth/2),.022,edge);
    for(const z of [-.36,.1,.42]) {
      const curve=new T.CatmullRomCurve3([vec(x-.6,height+.15,z),vec(x-.12,height+.16,z+.065),vec(x+.54,height+.15,z-.025)]);
      mesh(new T.TubeGeometry(curve,12,.013,5,false),mat(0xcdf9f6));
    }
    annotations.push({pt:vec(x,.04,1.03),text:name});
    if(value!=null)annotations.push({pt:vec(x,height+.38,.54),text:String(value),color:'#075c75'});
  }
  function valve(x,z,name,open=true){
    const bronze=mat(0x996633);
    cylinder(vec(x-.15,.43,z),vec(x+.15,.43,z),.16,bronze);
    cylinder(vec(x,.43,z),vec(x,.91,z),.045,bronze);
    const wheel=mesh(new T.TorusGeometry(.19,.045,8,24),mat(open?0xb77335:0x9f3831),x,.92,z);wheel.rotation.x=Math.PI/2;
    annotations.push({pt:vec(x,1.19,z),text:name,color:'#75431b'});
  }
  function build(data){
    flows=[];annotations=[];scene=new T.Scene();
    scene.add(new T.HemisphereLight(0xffffff,0xb7c9d0,2.3));
    const sun=new T.DirectionalLight(0xfff4de,3);sun.position.set(-3,9,6);sun.castShadow=true;scene.add(sun);
    sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-10;sun.shadow.camera.right=10;
    const bench=box(0,-.12,.1,10.4,.18,6.5,mat(0xe0e9e8));bench.receiveShadow=true;
    const {kind,rates,levels,segment,names}=data;
    const mixed=['mixed','switch'].includes(kind),branch=mixed||kind==='parallel',three=mixed||kind==='series';
    const xs=three?[-4,-1.22,3.7]:[-3.8,3.7];
    const mid=three,vs=levels.length?levels:xs.map(()=>null);
    const number=Number(host.closest('section').dataset.id.split('-').at(-1));
    const local=host.closest('.calculation-chapter')?number-16:number;
    const remainder=({3:12/18,4:8/12,11:3/12,12:6/14,13:3/9,15:rates[1]?0.5:2/3})[local]??0.5;
    const heights=levels.length?vs.map(v=>.63+2.12*(v-vs.at(-1))/(vs[0]-vs.at(-1))):(three?[2.75,.63+2.12*remainder,.63]:[2.75,.63]);
    xs.forEach((x,i)=>tank(x,heights[i],i===0?'入口':i===xs.length-1?'出口':mixed?'分かれ目':'途中',vs[i]));
    const V=(x,z)=>vec(x,.43,z),total=rates.reduce((a,b)=>a+b,0);
    const gates=names||(mixed?['A','B','C']:['A','B']);
    if(mid){pipe([V(xs[0]+.79,0),V(xs[1]-.79,0)],total,total);valve((xs[0]+xs[1])/2,0,gates[0]);}
    const start=xs.at(-2),end=xs.at(-1);
    if(branch){
      [-1.28,1.55].forEach((z,i)=>{
        pipe([V(start,.58*Math.sign(z)),V(start,z),V(end,z),V(end,.58*Math.sign(z))],rates[i],total);
        valve((start+end)/2,z,gates[(mixed?1:0)+i],!!rates[i]);
      });
    }else{pipe([V(start+.79,0),V(end-.79,0)],total,total);valve((start+end)/2,0,gates[three?1:0]);}
    // Separate return route behind the working branches.
    pipe([V(end+.68,-.42),V(end+.95,-.42),V(end+.95,-2.52),V(xs[0]-.75,-2.52),V(xs[0]-.75,-.5)],total,total);
    const pump=mesh(new T.CylinderGeometry(.37,.37,.6,32),mat(0x27596f),-.15,.56,-2.52);pump.rotation.z=Math.PI/2;
    annotations.push({pt:vec(-.15,1.10,-2.52),text:'ポンプ'});
    if(segment){
      const [i,j]=segment, x=(xs[i]+xs[j])/2,z=.69;
      annotations.push({bracket:[vec(xs[i]+.72,heights[i]+.12,z),vec(x,heights[i]+.12,z),vec(x,heights[j]+.12,z),vec(xs[j]-.72,heights[j]+.12,z)],diff:vs[i]-vs[j]});
    }
    camera=new T.OrthographicCamera(-5,5,3,-3,.1,100);
    camera.position.set(3.4,6.1,15.5);camera.lookAt(0,1.30,-.1);camera.updateMatrixWorld();
    scene.traverse(o=>{if(o.isMesh && !o.material.transparent)o.castShadow=true;});
  }
  function redraw(){
    const W=host.clientWidth,H=host.clientHeight; if(!W||!H)return;
    renderer.setSize(W,H,false);const half=Math.max(2.85,5.82*H/W);
    camera.left=-half*W/H;camera.right=-camera.left;camera.top=half;camera.bottom=-half;camera.updateProjectionMatrix();
    labels.setAttribute('viewBox','0 0 960 '+(960*H/W)); const vh=960*H/W;
    const project=pt=>{const p=pt.clone().project(camera);return [(p.x+1)*480,(1-p.y)*vh/2];};
    const text=(x,y,v,c)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" stroke="#f5fbfc" stroke-width="6" paint-order="stroke">'+v+'</text>';
    labels.innerHTML=annotations.map(a=>{
      if(a.pt){const [x,y]=project(a.pt);return text(x,y,a.text,a.color||'#234d5b');}
      const [l,t,b,r]=a.bracket.map(project);
      return '<path d="M'+l+'L'+t+' M'+b+'L'+r+'" stroke="#a26020" stroke-width="3" stroke-dasharray="6 5" fill="none"/><path d="M'+t+'L'+b+'" stroke="#9d5818" stroke-width="5"/>'+text(t[0]+38,(t[1]+b[1])/2+7,'差 '+a.diff,'#8a4710');
    }).join('');
    w=W;h=H;
  }
  function switchHost(){
    const active=[...document.querySelectorAll('.slide:not([hidden]) [data-model]')].find(e=>e.offsetWidth);
    if(active===host)return;
    wrap.remove();
    if(scene){scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});scene=null;}
    host=active;
    if(!host)return;
    build(JSON.parse(host.dataset.model));host.append(wrap);redraw();
  }
  const stage=document.querySelector('.stage');
  new MutationObserver(switchHost).observe(stage,{subtree:true,attributes:true,attributeFilter:['hidden','data-step']});
  switchHost();
  function tick(t){
    requestAnimationFrame(tick);if(!host||document.hidden)return;
    if(w!==host.clientWidth||h!==host.clientHeight)redraw();
    const seconds=matchMedia('(prefers-reduced-motion: reduce)').matches?0:t/1000;
    flows.forEach(f=>{const pos=f.path.getPointAt((seconds*f.speed/f.len+f.phase)%1);f.point.position.copy(pos);f.point.position.y+=.085;f.point.position.z+=.03;});
    renderer.render(scene,camera);
  }
  requestAnimationFrame(tick);
})();
