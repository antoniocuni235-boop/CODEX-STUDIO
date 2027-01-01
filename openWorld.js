// Open-world originale stile GTA (nessun asset/logo/nome GTA): citta, traffico,
// pedoni, guida, minimappa, missioni, soldi, polizia, salute, chat, mobile.
export function openWorldFiles(prompt, plan, unrealFiles) {
  const html = `<!doctype html><html lang="it"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no">
<title>Neon Harbor — Open World Originale</title><link rel="stylesheet" href="style.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>window.THREE||document.write('<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js"><\\/script>')</script>
<script>window.THREE||document.write('<script src="https://unpkg.com/three@0.128.0/build/three.min.js"><\\/script>')</script></head>
<body>
<canvas id="game"></canvas>
<div id="hud"><div><b>NEON HARBOR</b><div id="mission">Missione: raggiungi il cerchio giallo</div></div>
<div id="stats"><span id="money">$250</span><span id="wanted">☆☆☆☆☆</span>
<div id="healthbar"><i id="health"></i></div><span id="mode">A piedi · WASD · Shift corri · F entra in auto</span></div></div>
<canvas id="minimap" width="170" height="170"></canvas>
<div id="toast" aria-live="polite"></div><button id="audioBtn" title="Audio motore/ambiente">🔊 Audio</button>
<div id="chat"><div id="log">Sistema: benvenuto a Neon Harbor. Comandi chat: missione, auto, soldi, polizia off, salute, giorno, notte, hq.</div>
<form id="form"><input id="msg" placeholder="Scrivi un comando o parla con la citta..." autocomplete="off"><button>Invia</button></form></div>
<div id="joy"><button data-k="w">▲</button><button data-k="a">◀</button><button data-k="s">▼</button><button data-k="d">▶</button><button data-k="f">F</button></div>
<script src="app.js"></script></body></html>`;
  const css = `*{box-sizing:border-box}body{margin:0;overflow:hidden;font-family:Inter,system-ui;background:linear-gradient(#8ec9e8 0%,#cfeeff 55%,#7fbf6a 100%);color:#fff}
#game{position:fixed;inset:0;width:100%;height:100%;display:block;background:linear-gradient(#8ec9e8,#dff5ff 60%,#8fce74)}
#hud{position:fixed;z-index:3;top:10px;left:10px;right:10px;display:flex;justify-content:space-between;gap:12px;pointer-events:none;text-shadow:0 2px 8px #000}
#hud b{font-size:clamp(20px,4vw,34px);letter-spacing:.08em}#mission{background:#0009;border-left:4px solid #facc15;border-radius:10px;padding:8px 12px;margin-top:6px;max-width:520px}
#stats{text-align:right;font-weight:800}#money{color:#4ade80;font-size:26px;margin-right:14px}#wanted{color:#facc15;font-size:24px;letter-spacing:2px}
#healthbar{width:190px;height:14px;background:#000a;border:1px solid #fff8;border-radius:99px;margin:7px 0 7px auto;overflow:hidden}#health{display:block;height:100%;width:100%;background:linear-gradient(90deg,#22c55e,#a3e635)}
#mode{display:block;background:#0008;border-radius:9px;padding:6px 9px;font-size:13px}
#minimap{position:fixed;z-index:3;left:12px;bottom:112px;width:150px;height:150px;border:3px solid #ffffffcc;border-radius:50%;background:#16233b;box-shadow:0 12px 35px #000a}
#audioBtn{position:fixed;z-index:5;top:92px;right:12px;background:#000a;border:1px solid #fff6}#toast{position:fixed;z-index:4;top:22%;left:50%;transform:translateX(-50%);background:#000c;border:1px solid #facc15;border-radius:16px;padding:14px 22px;font-size:22px;font-weight:900;opacity:0;transition:.25s;pointer-events:none;text-align:center}
#chat{position:fixed;z-index:3;left:178px;right:12px;bottom:12px;background:#07111fe8;border:1px solid #ffffff33;border-radius:18px;padding:10px}
#log{max-height:64px;overflow:auto;margin-bottom:8px;font-size:14px}form{display:flex;gap:8px}
input{flex:1;padding:13px;border-radius:12px;border:1px solid #ffffff33;background:#0f172a;color:#fff;min-width:0}
button{border:0;border-radius:12px;padding:12px 16px;background:#16a34a;color:#fff;font-weight:900;cursor:pointer}
#joy{position:fixed;z-index:4;right:14px;bottom:118px;display:grid;grid-template-columns:repeat(3,52px);gap:6px}
#joy button{padding:15px 0;background:#0f172acc;border:1px solid #fff5}#joy [data-k=w]{grid-column:2}#joy [data-k=a]{grid-column:1}
#joy [data-k=s]{grid-column:2}#joy [data-k=d]{grid-column:3}#joy [data-k=f]{grid-column:2;background:#b45309}
@media(max-width:700px){#minimap{width:104px;height:104px;bottom:150px}#chat{left:12px}#mission{font-size:13px}#mode{display:none}#money{font-size:20px}}`;
  const js = `
function fallback2D(reason){
  var c=document.getElementById('game');c.width=innerWidth;c.height=innerHeight;
  var x=c.getContext('2d');var W=c.width,H=c.height;
  var sky=x.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#6fc3ff');sky.addColorStop(.55,'#dff5ff');sky.addColorStop(.56,'#58a05c');sky.addColorStop(1,'#3f7a45');
  x.fillStyle=sky;x.fillRect(0,0,W,H);
  x.fillStyle='#fff7ae';x.beginPath();x.arc(W*.85,H*.14,42,0,7);x.fill();
  x.fillStyle='#ffffff';for(var i=0;i<7;i++){x.beginPath();x.ellipse((i*173)%W,50+(i*37)%110,70,20,0,0,7);x.fill()}
  var cols=['#d8c7a8','#b8c4cc','#c9a189','#8fa3b8','#e8e2d4'];
  for(var b=0;b<16;b++){var bw=W/13,bh=H*(.22+((b*29)%30)/100),bx=b*bw*.92,by=H*.58-bh;
    x.fillStyle=cols[b%5];x.fillRect(bx,by,bw,bh);x.fillStyle='#7dd3fc';
    for(var wy=by+14;wy<H*.55;wy+=26)for(var wx=bx+8;wx<bx+bw-12;wx+=22)x.fillRect(wx,wy,12,15)}
  x.fillStyle='#2b2f36';x.beginPath();x.moveTo(W*.32,H);x.lineTo(W*.47,H*.58);x.lineTo(W*.56,H*.58);x.lineTo(W*.78,H);x.fill();
  x.strokeStyle='#facc15';x.lineWidth=6;x.setLineDash([26,22]);x.beginPath();x.moveTo(W*.53,H);x.lineTo(W*.515,H*.58);x.stroke();x.setLineDash([]);
  function car(cx,cy,col){x.fillStyle=col;x.fillRect(cx,cy,92,30);x.fillRect(cx+18,cy-24,54,26);x.fillStyle='#111';x.beginPath();x.arc(cx+20,cy+32,13,0,7);x.arc(cx+72,cy+32,13,0,7);x.fill()}
  car(W*.42,H*.78,'#dc2626');car(W*.60,H*.68,'#2563eb');
  x.fillStyle='#0f172a';x.font='900 26px system-ui';x.textAlign='center';
  x.fillText('NEON HARBOR — anteprima luminosa',W/2,H*.30);
  x.font='700 17px system-ui';x.fillText(reason||'WebGL/Three.js non disponibile: scena 2D di riserva, mai schermo nero.',W/2,H*.30+34);
  var log=document.getElementById('log');if(log)log.innerHTML='Sistema: '+(reason||'fallback 2D attivo')+' Ricarica con connessione per il 3D completo.';
}
if(typeof THREE==='undefined'){fallback2D('Three.js CDN non caricato: fallback 2D luminoso attivo.')}else{

var canvas=document.getElementById('game');
var scene=new THREE.Scene();scene.background=new THREE.Color(0xaee3ff);scene.fog=new THREE.Fog(0xcfeeff,140,380);
var camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,500);
var renderer;try{renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true})}catch(e){fallback2D('WebGL non disponibile: fallback 2D luminoso attivo.');throw e}renderer.setClearColor(0xaee3ff,1);renderer.setSize(innerWidth,innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.38;
scene.add(new THREE.HemisphereLight(0xffffff,0x8fbf7a,1.45));scene.add(new THREE.AmbientLight(0xffffff,.55));
var sun=new THREE.DirectionalLight(0xfff2d5,1.95);sun.position.set(70,110,40);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-130;sun.shadow.camera.right=130;sun.shadow.camera.top=130;sun.shadow.camera.bottom=-130;scene.add(sun);
function mat(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r==null?.6:r,metalness:m||0})}
function box(x,y,z,sx,sy,sz,c,parent){var o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat(c));o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;(parent||scene).add(o);return o}
var CITY=190, BLOCK=38, ROAD=13;
var ground=new THREE.Mesh(new THREE.PlaneGeometry(520,520),mat(0x58a05c,.95));ground.rotation.x=-Math.PI/2;ground.position.y=-.08;ground.receiveShadow=true;scene.add(ground);
var sea=new THREE.Mesh(new THREE.PlaneGeometry(520,150),new THREE.MeshStandardMaterial({color:0x0e7490,roughness:.12,metalness:.35,transparent:true,opacity:.92}));
sea.rotation.x=-Math.PI/2;sea.position.set(0,-.04,-255);scene.add(sea);
var colliders=[], buildings=[];
for(var gx=-2;gx<=2;gx++)for(var gz=-2;gz<=2;gz++){
  var cx=gx*BLOCK, cz=gz*BLOCK;
  var slab=box(cx,.04,cz,BLOCK-ROAD,.12,BLOCK-ROAD,0x9aa0a3);slab.castShadow=false;
  var n=2+((gx*7+gz*13+20)%3);
  for(var i=0;i<n;i++){
    var bw=8+((i*5+gx+gz+10)%6), bd=8+((i*3+gz+10)%6), bh=14+((gx*gx+i*11+gz*7+30)%42);
    var bx=cx-7+(i%2)*14, bz=cz-7+Math.floor(i/2)*14;
    var col=[0xb8c4cc,0xd8c7a8,0x8fa3b8,0xc9a189,0x7d8aa0][Math.abs(gx+gz+i)%5];
    var b=box(bx,bh/2,bz,bw,bh,bd,col);buildings.push(b);colliders.push({x:bx,z:bz,hw:bw/2+1,hd:bd/2+1});
    box(bx,bh+.35,bz,bw+.7,.7,bd+.7,0x334155);
    for(var wy=3;wy<bh-2;wy+=3.4)for(var wx=-bw/2+1.6;wx<bw/2-1;wx+=2.4){
      var win=new THREE.Mesh(new THREE.PlaneGeometry(1.25,1.7),new THREE.MeshStandardMaterial({color:0x12324a,emissive:0x7dd3fc,emissiveIntensity:((wx+wy)%3<1)?.55:.08,roughness:.15,metalness:.5}));
      win.position.set(bx+wx,wy,bz+bd/2+.03);scene.add(win);
    }
  }
}
for(var r=-2;r<=3;r++){
  var p=-BLOCK*2.5+r*BLOCK+ROAD/2-6.5;
  var rv=new THREE.Mesh(new THREE.PlaneGeometry(ROAD,CITY+30),mat(0x343a42,.92));rv.rotation.x=-Math.PI/2;rv.position.set(p,0,0);rv.receiveShadow=true;scene.add(rv);
  var rh=new THREE.Mesh(new THREE.PlaneGeometry(CITY+30,ROAD),mat(0x343a42,.92));rh.rotation.x=-Math.PI/2;rh.position.set(0,.01,p);rh.receiveShadow=true;scene.add(rh);
  for(var d=-100;d<105;d+=8){box(p,.03,d,.35,.05,3.4,0xfacc15).castShadow=false;box(d,.04,p,3.4,.05,.35,0xfacc15).castShadow=false}
}
for(var t=0;t<46;t++){var tx=-105+(t*37)%210,tz=-105+(t*53)%210;
  if(Math.abs((tx+95)%BLOCK)<8||Math.abs((tz+95)%BLOCK)<8)continue;
  var trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.34,6.5,8),mat(0x7c4a21));trunk.position.set(tx,3.25,tz);trunk.castShadow=true;scene.add(trunk);
  for(var j=0;j<6;j++){var leaf=new THREE.Mesh(new THREE.ConeGeometry(.5,5,5),mat(0x15803d));leaf.position.set(tx+Math.cos(j*1.05)*1.6,7,tz+Math.sin(j*1.05)*1.6);leaf.rotation.z=Math.cos(j*1.05)*1.15;leaf.rotation.x=Math.sin(j*1.05)*1.15;scene.add(leaf)}
}
function makePerson(shirt,skin,hairColor,pants){
  // Persona web dettagliata stile MetaHuman (NON foto vera, NON MetaHuman compilato):
  // proporzioni ~1.8m, pelle, capelli, occhi, collo, giacca/camicia, mani, pantaloni, scarpe.
  var g=new THREE.Group();skin=skin||0xd6a17a;hairColor=hairColor||0x2b1c12;pants=pants||0x1f2937;
  var skinMat=mat(skin,.62),hairMat=mat(hairColor,.85),shirtMat=mat(shirt,.78),pantsMat=mat(pants,.82);
  function part(geo,material,x,y,z,parent){var o=new THREE.Mesh(geo,material);o.position.set(x,y,z);o.castShadow=true;(parent||g).add(o);return o}
  // gambe con perno anca + scarpe
  function leg(side){var hip=new THREE.Group();hip.position.set(.19*side,.92,0);g.add(hip);
    part(new THREE.CylinderGeometry(.16,.13,.82,10),pantsMat,0,-.4,0,hip);
    var shoes=part(new THREE.BoxGeometry(.24,.13,.42),mat(0xf8fafc,.55),0,-.86,.07,hip);shoes.name='shoes';
    part(new THREE.BoxGeometry(.25,.05,.44),mat(0x111827,.7),0,-.93,.07,hip);return hip}
  var legL=leg(-1),legR=leg(1);
  // bacino + torso vestito (camicia + giacca aperta + cintura)
  part(new THREE.CylinderGeometry(.34,.3,.34,14),pantsMat,0,1.02,0);
  part(new THREE.CylinderGeometry(.42,.34,.72,16),shirtMat,0,1.42,0);
  part(new THREE.BoxGeometry(.2,.62,.05),mat(0xf8fafc,.8),0,1.42,.4);
  part(new THREE.BoxGeometry(.16,.66,.06),mat(shirt,.7),-.3,1.42,.36);
  part(new THREE.BoxGeometry(.16,.66,.06),mat(shirt,.7),.3,1.42,.36);
  part(new THREE.TorusGeometry(.34,.045,8,20),mat(0x111827,.5,.2),0,1.16,0).rotation.x=Math.PI/2;
  // braccia con perno spalla, avambraccio pelle, mani
  function arm(side){var sh=new THREE.Group();sh.position.set(.5*side,1.68,0);g.add(sh);
    part(new THREE.CylinderGeometry(.13,.11,.52,10),shirtMat,0,-.24,0,sh);
    part(new THREE.CylinderGeometry(.1,.085,.46,10),skinMat,0,-.68,0,sh);
    part(new THREE.SphereGeometry(.11,10,8),skinMat,0,-.96,0,sh);return sh}
  var armL=arm(-1),armR=arm(1);
  // collo, testa pelle, capelli, occhi, naso
  part(new THREE.CylinderGeometry(.13,.15,.24,10),skinMat,0,1.9,0);
  var head=part(new THREE.SphereGeometry(.34,24,18),skinMat,0,2.22,0);head.scale.set(.92,1.08,.98);
  var hair=part(new THREE.SphereGeometry(.36,24,16),hairMat,0,2.34,-.05);hair.name='hair';hair.scale.set(.96,.82,1);
  part(new THREE.BoxGeometry(.62,.5,.14),hairMat,0,2.12,-.3);
  [-1,1].forEach(function(side){part(new THREE.SphereGeometry(.035,8,8),mat(0x111827,.35),.12*side,2.26,.31)});
  part(new THREE.ConeGeometry(.045,.14,8),skinMat,0,2.16,.35).rotation.x=Math.PI/2;
  g.userData={legL:legL,legR:legR,armL:armL,armR:armR,head:head};
  return g}
function animatePerson(g,phase,amt){var u=g.userData;
  u.legL.rotation.x=Math.sin(phase)*amt;u.legR.rotation.x=-Math.sin(phase)*amt;
  u.armL.rotation.x=-Math.sin(phase)*amt*.85;u.armR.rotation.x=Math.sin(phase)*amt*.85;
  u.armL.rotation.z=.08;u.armR.rotation.z=-.08;
  g.position.y=Math.abs(Math.sin(phase))*.055*amt;u.head.rotation.y=Math.sin(phase*.5)*.06*amt}
var player=makePerson(0x111827,0xc98d64);player.position.set(0,0,24);scene.add(player);
var peds=[];
for(var pi=0;pi<26;pi++){var ped=makePerson([0x2563eb,0xdc2626,0x16a34a,0xf59e0b,0x7c3aed,0xec4899][pi%6],[0xf1c27d,0xd6a17a,0x8d5524,0xffdbac][pi%4],[0x111111,0x4a2c14,0xb45309,0xd6d3d1,0x7c2d12][pi%5],[0x1f2937,0x334155,0x78350f,0x111827][pi%4]);
  ped.position.set(-90+(pi*29)%180,0,-90+(pi*41)%180);ped.rotation.y=pi*1.7;scene.add(ped);
  peds.push({g:ped,dir:pi%4,speed:1.4+(pi%5)*.35,phase:pi,flee:0})}
function makeCar(color,police){var g=new THREE.Group();
  var body=box(0,.62,0,2.05,.75,4.5,color,g);box(0,1.18,-.15,1.8,.62,2.2,police?0x111827:0x12324a,g);
  box(0,.78,2.28,1.7,.28,.12,0xfef08a,g);box(0,.78,-2.28,1.7,.28,.12,0xef4444,g);
  if(police){box(0,.66,0,2.12,.5,1.5,0xf8fafc,g);var siren=box(0,1.62,-.15,1.15,.24,.55,0x2563eb,g);g.userData.siren=siren}
  var wg=new THREE.CylinderGeometry(.42,.42,.34,16);
  [[-.95,1.45],[.95,1.45],[-.95,-1.45],[.95,-1.45]].forEach(function(w){var wheel=new THREE.Mesh(wg,mat(0x111111,.9));wheel.rotation.z=Math.PI/2;wheel.position.set(w[0],.42,w[1]);wheel.castShadow=true;g.add(wheel)});
  return g}
var cars=[];
var carColors=[0xdc2626,0x2563eb,0xf59e0b,0x16a34a,0xe5e7eb,0x7c3aed,0x0ea5e9,0x111827];
for(var ci=0;ci<18;ci++){var vertical=ci%2===0;var lane=(ci%4<2)?-3.2:3.2;
  var car=makeCar(carColors[ci%8],false);
  var roadPos=-95+Math.floor(ci/3)*BLOCK;
  if(vertical)car.position.set(roadPos+lane,0,-95+(ci*31)%190);else car.position.set(-95+(ci*37)%190,0,roadPos+lane);
  scene.add(car);cars.push({g:car,vertical:vertical,dir:lane>0?1:-1,speed:8+(ci%6)*1.7,parked:ci>13,angle:vertical?(lane>0?0:Math.PI):(lane>0?Math.PI/2:-Math.PI/2)})}
cars.forEach(function(c){c.g.rotation.y=c.angle});
var police=[];
for(var qi=0;qi<3;qi++){var pc=makeCar(0x111827,true);pc.position.set(-70+qi*65,0,-78+qi*30);scene.add(pc);police.push({g:pc,speed:0,angle:0})}

// --- Nexus HQ: interno aperto, agenti al lavoro vero su PC/monitor ---
var hqAgents=[];
(function(){var hx=76,hz=76;
  box(hx,.15,hz,34,.3,30,0xe8e2d4); // pavimento marmo interno
  box(hx,5,hz+15,34,10,.6,0xf3ead8);box(hx-17,5,hz,.6,10,30,0xf3ead8);box(hx+17,5,hz,.6,10,30,0xf3ead8);
  var glassF=new THREE.Mesh(new THREE.BoxGeometry(34,9,.25),new THREE.MeshStandardMaterial({color:0x9be7ff,transparent:true,opacity:.22,roughness:.05,metalness:.45}));
  glassF.position.set(hx,4.5,hz-15);scene.add(glassF);
  box(hx,10.2,hz,35,.5,31,0xd6c7a8); // tetto/balcone
  for(var cix=-1;cix<=1;cix++)box(hx+cix*11,5,hz-14.4,.7,10,.7,0xb8862b);
  for(var i=0;i<12;i++){var dx=hx-12+(i%4)*8,dz=hz-8+Math.floor(i/4)*8;
    box(dx,.78,dz,4.8,.22,1.9,0x4b3424); // scrivania
    [-1.2,0,1.2].forEach(function(off,mi){var mon=box(dx+off,1.72,dz-.55,1.05,.72,.08,0x0f172a);
      var scr=new THREE.Mesh(new THREE.PlaneGeometry(.92,.58),new THREE.MeshStandardMaterial({color:0x082f3a,emissive:[0x22c55e,0x38bdf8,0xfacc15][mi],emissiveIntensity:.85,roughness:.2}));
      scr.position.set(dx+off,1.72,dz-.5);scene.add(scr);
      for(var ln=0;ln<4;ln++)box(dx+off-.32+ln*.08,1.55+ln*.13,dz-.48,.5,.035,.02,0xe0f2fe).castShadow=false;});
    box(dx,1.02,dz+.05,1.7,.06,.55,0x111827); // tastiera
    box(dx,0.55,dz+1.35,.85,1.1,.85,0x1f2937); // sedia
    var ag=makePerson([0x1e3a8a,0x14532d,0x581c87,0x7c2d12][i%4],[0xf1c27d,0xd6a17a,0x8d5524][i%3],[0x111111,0x4a2c14,0xd6d3d1][i%3]);
    ag.position.set(dx,0,dz+1.25);ag.rotation.y=Math.PI;scene.add(ag);hqAgents.push({g:ag,phase:i*1.3});
  }
  var sign=box(hx,8.6,hz-15.4,16,1.4,.3,0x111827);sign.material.emissive=new THREE.Color(0xfacc15);sign.material.emissiveIntensity=.35;
})();
// lampioni (si accendono di notte)
var streetLights=[];
for(var li=0;li<24;li++){var lx=-95+(li%6)*38,lz=-95+Math.floor(li/6)*57;
  box(lx,3.4,lz,.22,6.8,.22,0x334155);
  var lamp=new THREE.Mesh(new THREE.SphereGeometry(.34,12,10),new THREE.MeshStandardMaterial({color:0xfef9c3,emissive:0xfacc15,emissiveIntensity:.15}));
  lamp.position.set(lx,7,lz);scene.add(lamp);streetLights.push(lamp)}
// audio: motore + onde ambiente (WebAudio, parte solo con click utente)
var audioCtx=null,engineOsc=null,engineGain=null;
document.getElementById('audioBtn').onclick=function(){
  if(audioCtx){audioCtx.close();audioCtx=null;log('Audio off.');return}
  audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  engineOsc=audioCtx.createOscillator();engineOsc.type='sawtooth';engineOsc.frequency.value=55;
  engineGain=audioCtx.createGain();engineGain.gain.value=0;
  var filt=audioCtx.createBiquadFilter();filt.type='lowpass';filt.frequency.value=420;
  engineOsc.connect(filt);filt.connect(engineGain);engineGain.connect(audioCtx.destination);engineOsc.start();
  log('Audio on: motore quando guidi, ambiente citta.');toast('Audio attivo')};
var dayT=.30; // 0..1 ciclo giorno/notte
var marker=new THREE.Mesh(new THREE.CylinderGeometry(3,3,.35,36),new THREE.MeshStandardMaterial({color:0xfacc15,emissive:0xf59e0b,emissiveIntensity:.9,transparent:true,opacity:.85}));
marker.position.set(38,.2,-38);scene.add(marker);
var beam=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,26,16),new THREE.MeshBasicMaterial({color:0xfacc15,transparent:true,opacity:.35}));
beam.position.set(38,13,-38);scene.add(beam);
var state={money:250,health:100,wanted:0,mission:1,driving:null,speed:0,angle:0,policeOff:false};
var missions=[
 {x:38,z:-38,text:'Missione 1: raggiungi il cerchio giallo al porto',pay:150},
 {x:-57,z:-19,text:'Missione 2: consegna il pacco al centro',pay:220},
 {x:57,z:57,text:'Missione 3: prendi un auto (F) e arriva al garage',pay:320,needCar:true},
 {x:-76,z:76,text:'Missione 4: fuga finale, arriva al faro',pay:500}];
function setMission(){var m=missions[(state.mission-1)%missions.length];marker.position.set(m.x,.2,m.z);beam.position.set(m.x,13,m.z);
 document.getElementById('mission').textContent=m.text+' · premio $'+m.pay}
function toast(s){var el=document.getElementById('toast');el.textContent=s;el.style.opacity=1;setTimeout(function(){el.style.opacity=0},2600)}
function log(s){var el=document.getElementById('log');el.innerHTML+='<br>'+String(s).replace(/[&<>]/g,'');el.scrollTop=el.scrollHeight}
function hud(){document.getElementById('money').textContent='$'+state.money;
 document.getElementById('wanted').textContent='★★★★★'.slice(0,state.wanted)+'☆☆☆☆☆'.slice(0,5-state.wanted);
 document.getElementById('health').style.width=Math.max(0,state.health)+'%';
 document.getElementById('mode').textContent=state.driving?'In auto · W accelera · S frena/retromarcia · A/D sterza · F scendi':'A piedi · WASD · Shift corri · F entra in auto'}
function addWanted(n,why){if(state.policeOff)return;state.wanted=Math.min(5,state.wanted+n);hud();if(why)toast('Polizia: '+why+' · ricercato '+state.wanted+'/5')}
function blocked(x,z){for(var i=0;i<colliders.length;i++){var c=colliders[i];if(Math.abs(x-c.x)<c.hw&&Math.abs(z-c.z)<c.hd)return true}return false}
function nearestCar(){var best=null,bd=7;cars.forEach(function(c){var d=Math.hypot(player.position.x-c.g.position.x,player.position.z-c.g.position.z);if(d<bd){bd=d;best=c}});return best}
function toggleCar(){if(state.driving){var c=state.driving;state.driving=null;player.visible=true;
   player.position.set(c.g.position.x+2.4,0,c.g.position.z);state.speed=0;log('Sei sceso dall auto.');hud();return}
  var car=nearestCar();if(!car){toast('Avvicinati a un auto e premi F');return}
  state.driving=car;car.parked=true;state.angle=car.angle;state.speed=0;player.visible=false;log('Guida: W/S gas e freno, A/D sterzo, F scendi.');hud()}
var keys={};
addEventListener('keydown',function(e){keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='f')toggleCar()});
addEventListener('keyup',function(e){keys[e.key.toLowerCase()]=false});
document.querySelectorAll('#joy button').forEach(function(b){var k=b.dataset.k;
 b.onpointerdown=function(){keys[k]=true;if(k==='f')toggleCar()};b.onpointerup=b.onpointerleave=function(){keys[k]=false}});
document.getElementById('form').onsubmit=function(e){e.preventDefault();var v=document.getElementById('msg').value.trim();if(!v)return;
 document.getElementById('msg').value='';log('Padrone: '+v);var s=v.toLowerCase();
 if(s.indexOf('soldi')>=0){state.money+=500;log('Citta: bonus $500 accreditato.')}
 else if(s.indexOf('polizia off')>=0){state.policeOff=true;state.wanted=0;log('Polizia disattivata in questa partita.')}
 else if(s.indexOf('salute')>=0){state.health=100;log('Salute ripristinata.')}
 else if(s.indexOf('auto')>=0){var c=nearestCar();if(c){player.position.set(c.g.position.x+2.5,0,c.g.position.z);log('Auto piu vicina raggiunta: premi F.')}else log('Nessuna auto vicina.')}
 else if(s.indexOf('notte')>=0){dayT=.78;log('Notte a Neon Harbor: lampioni e finestre accesi.')}
 else if(s.indexOf('giorno')>=0){dayT=.3;log('Giorno a Neon Harbor.')}
 else if(s.indexOf('hq')>=0||s.indexOf('ufficio')>=0){player.position.set(76,0,58);log('Nexus HQ: entra, 12 agenti lavorano ai PC con monitor veri.')}
 else if(s.indexOf('missione')>=0){setMission();log(document.getElementById('mission').textContent)}
 else log('Citta: comando ricevuto. Prova missione, auto, soldi, polizia off, salute, giorno, notte, hq.');
 hud()};
var mm=document.getElementById('minimap').getContext('2d');
function minimap(){mm.clearRect(0,0,170,170);mm.fillStyle='#22314f';mm.fillRect(0,0,170,170);
 mm.strokeStyle='#64748b';mm.lineWidth=7;
 for(var r=-2;r<=3;r++){var p=85+(-95+r*BLOCK)*.72;mm.beginPath();mm.moveTo(p,0);mm.lineTo(p,170);mm.stroke();mm.beginPath();mm.moveTo(0,p);mm.lineTo(170,p);mm.stroke()}
 function dot(x,z,c,s){mm.fillStyle=c;mm.beginPath();mm.arc(85+x*.72,85+z*.72,s,0,7);mm.fill()}
 dot(marker.position.x,marker.position.z,'#facc15',6);
 police.forEach(function(p){if(state.wanted>0)dot(p.g.position.x,p.g.position.z,'#60a5fa',4)});
 var pp=state.driving?state.driving.g.position:player.position;dot(pp.x,pp.z,'#ffffff',5);dot(pp.x,pp.z,'#16a34a',3)}
setMission();hud();
var last=performance.now(),walkPhase=0,hitCooldown=0;
function animate(now){requestAnimationFrame(animate);var dt=Math.min(.05,(now-last)/1000);last=now;hitCooldown-=dt;
 var focus=state.driving?state.driving.g.position:player.position;
 if(state.driving){var car=state.driving;
   if(keys.w||keys.arrowup)state.speed+=26*dt;else if(keys.s||keys.arrowdown)state.speed-=20*dt;else state.speed*=Math.pow(.35,dt);
   state.speed=Math.max(-13,Math.min(34,state.speed));
   if(keys.a||keys.arrowleft)state.angle+=1.65*dt*Math.sign(state.speed||1);
   if(keys.d||keys.arrowright)state.angle-=1.65*dt*Math.sign(state.speed||1);
   var nx=car.g.position.x+Math.sin(state.angle)*state.speed*dt;
   var nz=car.g.position.z+Math.cos(state.angle)*state.speed*dt;
   if(!blocked(nx,nz)&&Math.abs(nx)<112&&Math.abs(nz)<112){car.g.position.x=nx;car.g.position.z=nz}
   else if(Math.abs(state.speed)>7){state.health-=4;state.speed*=-.25;toast('Urto! Salute '+Math.round(state.health));hud()}
   car.g.rotation.y=state.angle;car.angle=state.angle;player.position.copy(car.g.position);
 }else{
   var dx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0);
   var dz=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
   var len=Math.hypot(dx,dz)||1,sp=keys.shift?10.5:5.4;
   if(dx||dz){var px=player.position.x+dx/len*sp*dt,pz=player.position.z+dz/len*sp*dt;
     if(!blocked(px,pz)){player.position.x=Math.max(-112,Math.min(112,px));player.position.z=Math.max(-112,Math.min(112,pz))}
     player.rotation.y=Math.atan2(dx,dz);walkPhase+=dt*sp*1.7;animatePerson(player,walkPhase,.65)}
   else animatePerson(player,walkPhase,.05);
 }
 cars.forEach(function(c){if(c===state.driving||c.parked)return;
   if(c.vertical){c.g.position.z+=c.dir*c.speed*dt;if(Math.abs(c.g.position.z)>112)c.g.position.z*=-1}
   else{c.g.position.x+=c.dir*c.speed*dt;if(Math.abs(c.g.position.x)>112)c.g.position.x*=-1}
   if(Math.hypot(focus.x-c.g.position.x,focus.z-c.g.position.z)<2.6&&hitCooldown<=0){
     hitCooldown=1.2;if(state.driving){addWanted(1,'incidente');state.speed*=.45}else{state.health-=10;toast('Investito! Salute '+Math.round(state.health))}hud()}
 });
 peds.forEach(function(p){var d=Math.hypot(focus.x-p.g.position.x,focus.z-p.g.position.z);
   if(d<3&&state.driving&&Math.abs(state.speed)>6&&hitCooldown<=0){hitCooldown=1.5;p.flee=4;addWanted(1,'pedone colpito');state.speed*=.55}
   if(d<9&&state.driving&&Math.abs(state.speed)>10)p.flee=Math.max(p.flee,1.5);
   var sp=p.speed*(p.flee>0?2.6:1);p.flee-=dt;p.phase+=dt*sp*2.2;
   var ang=p.flee>0?Math.atan2(p.g.position.x-focus.x,p.g.position.z-focus.z):p.dir*Math.PI/2;
   var nx2=p.g.position.x+Math.sin(ang)*sp*dt,nz2=p.g.position.z+Math.cos(ang)*sp*dt;
   if(!blocked(nx2,nz2)&&Math.abs(nx2)<110&&Math.abs(nz2)<110){p.g.position.x=nx2;p.g.position.z=nz2}else p.dir=(p.dir+1)%4;
   p.g.rotation.y=ang;animatePerson(p.g,p.phase,p.flee>0?.9:.55)});
 police.forEach(function(p,i){if(p.g.userData.siren)p.g.userData.siren.material=mat(Math.floor(now/220+i)%2?0xef4444:0x2563eb,.3,.2);
   if(state.wanted<=0||state.policeOff)return;
   var ang=Math.atan2(focus.x-p.g.position.x,focus.z-p.g.position.z);
   var sp=11+state.wanted*2.4;
   var nx3=p.g.position.x+Math.sin(ang)*sp*dt,nz3=p.g.position.z+Math.cos(ang)*sp*dt;
   if(!blocked(nx3,nz3)){p.g.position.x=nx3;p.g.position.z=nz3}p.g.rotation.y=ang;
   if(Math.hypot(focus.x-p.g.position.x,focus.z-p.g.position.z)<3.2&&hitCooldown<=0){
     hitCooldown=1.4;state.health-=7;state.speed*=.4;toast('Polizia ti ha fermato! Salute '+Math.round(state.health));hud();
     if(state.health<=0){state.health=100;state.wanted=0;state.money=Math.max(0,state.money-200);player.position.set(0,0,24);toast('Ospedale: -$200, ricercato azzerato');hud()}}
 });
 var m=missions[(state.mission-1)%missions.length];
 if(Math.hypot(focus.x-m.x,focus.z-m.z)<4.2&&(!m.needCar||state.driving)){
   state.money+=m.pay;toast('Missione completata +$'+m.pay);log('Missione '+state.mission+' completata: +$'+m.pay);
   state.mission++;if(state.mission>missions.length){state.mission=1;log('Nuovo giro di missioni sbloccato.')}setMission();hud()}
 marker.rotation.y+=dt*1.4;marker.scale.setScalar(1+Math.sin(now/280)*.08);
 var camDist=state.driving?17:13,camH=state.driving?8:7;
 var back=state.driving?state.angle:player.rotation.y;
 camera.position.set(focus.x-Math.sin(back)*camDist,camH,focus.z-Math.cos(back)*camDist);
 camera.lookAt(focus.x,1.8,focus.z);
 hqAgents.forEach(function(a){a.phase+=dt*7;var u=a.g.userData;u.armL.rotation.x=-.9+Math.sin(a.phase)*.18;u.armR.rotation.x=-.9-Math.sin(a.phase)*.18;u.head.rotation.y=Math.sin(a.phase*.23)*.22});
 dayT=(dayT+dt/360)%1;var sunAng=dayT*Math.PI*2-Math.PI/2;var daylight=.38+.62*Math.max(0,Math.sin(dayT*Math.PI*2));
 sun.position.set(Math.cos(sunAng)*120,Math.max(8,Math.sin(dayT*Math.PI*2)*110),50);sun.intensity=.75+daylight*1.25;
 scene.background.setHSL(.58,.62,.34+daylight*.38);scene.fog.color.copy(scene.background);
 streetLights.forEach(function(l){l.material.emissiveIntensity=daylight<.35?1.6:.15});
 sea.position.y=-.04+Math.sin(now/900)*.05;
 if(audioCtx&&engineGain){var target=state.driving?.035+Math.abs(state.speed)*.0022:.006;engineGain.gain.value+=(target-engineGain.gain.value)*.08;engineOsc.frequency.value=state.driving?55+Math.abs(state.speed)*4.2:48}
 minimap();renderer.render(scene,camera)}
requestAnimationFrame(animate);
addEventListener('resize',function(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
}`;
  const files = [
    { name: 'index.html', content: html },
    { name: 'style.css', content: css },
    { name: 'app.js', content: js },
  ];
  if (unrealFiles) files.push(...unrealFiles(prompt, plan));
  files.push({ name: 'README.md', content: `# Neon Harbor — Open World Originale\n\nRichiesta: ${prompt}\n\nGioco originale stile GTA (open-world urbano): NON e GTA/GTA 6, nessun asset, logo o mappa Rockstar.\n\n## Gioca ora (web)\nApri index.html: citta 3D Three.js, strade, palazzi, traffico, pedoni, minimappa, missioni, soldi, polizia con stelle, salute.\n- A piedi: WASD/frecce, Shift corri, F entra/esci auto, joystick mobile.\n- Guida: W accelera, S frena/retromarcia, A/D sterza.\n- Chat comandi: missione, auto, soldi, polizia off, salute.\n\n## Unreal / Blender / MetaHuman\nPacchetto sorgente incluso (unreal/, blender/, metahuman/, substance/, houdini/).\nLimite vero: Unreal NON compilato in questo ZIP; serve PC Windows con GPU + Unreal Engine 5 + account Epic/MetaHuman per qualita film/GTA. Il web e Three.js professionale giocabile, non Unreal.\n\n## Piano API (solo stati reali)\n${plan}\n` });
  return files;
}
