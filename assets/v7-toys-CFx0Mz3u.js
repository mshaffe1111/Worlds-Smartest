import{i as jt,s as Ze}from"./v7-audio-BEW_D3dO.js";import{x as Be,J as ge,a2 as Wt,W as Xt,e as bt,t as Vt,S as zt,w as Zt,H as Qt,u as Tt,G as tt,Z as rt,l as Ke,C as mt,j as ue,b as lt,A as Jt,y as Gt,B as St,a8 as Dt,a9 as Lt,aa as Bt,T as ze,ab as it,V as Le,L as ei,a5 as ti,i as ii,D as Yt,F as si,I as ai,M as ot,P as ri,o as oi,p as ni,q as li,d as ci,Q as di,R as ct,f as dt}from"./three-DXUAI9Qk.js";const Ft={MEDICINE:"./assets/v7/plates/medicine.jpg",CHEMISTRY:"./assets/v7/plates/chemistry.jpg",PHYSICS:"./assets/v7/plates/physics.jpg",GADGETS:"./assets/v7/plates/gadgets.jpg",ENGINES:"./assets/v7/plates/engines.jpg",LITERATURE:"./assets/v7/plates/literature.jpg",LEXICON:"./assets/v7/plates/lexicon.jpg","FINE ARTS":"./assets/v7/plates/fine_arts.jpg",SCREEN:"./assets/v7/plates/screen.jpg",JUKEBOX:"./assets/v7/plates/jukebox.jpg",FINANCE:"./assets/v7/plates/finance.jpg",PRICING:"./assets/v7/plates/pricing.jpg",ODDS:"./assets/v7/plates/odds.jpg",ATLAS:"./assets/v7/plates/atlas.jpg",SPORTS:"./assets/v7/plates/sports.jpg",DYNASTIES:"./assets/v7/plates/dynasties.jpg",HEADLINES:"./assets/v7/plates/headlines.jpg",FOLKLORE:"./assets/v7/plates/folklore.jpg",FALLACIES:"./assets/v7/plates/fallacies.jpg",CUISINE:"./assets/v7/plates/cuisine.jpg"};function pi(s,e){const t=Ft[s]??Ft.PHYSICS;return e?t.replace(/^\.\//,e.endsWith("/")?e:`${e}/`):t}const hi={MEDICINE:0,CHEMISTRY:1,PHYSICS:2,GADGETS:3,ENGINES:4,LITERATURE:5,LEXICON:6,"FINE ARTS":7,SCREEN:8,JUKEBOX:9,FINANCE:10,PRICING:11,ODDS:12,ATLAS:13,SPORTS:14,DYNASTIES:15,HEADLINES:16,FOLKLORE:17,FALLACIES:18,CUISINE:19},It=["M3.5,3 L6.2,1.2 L6.2,12.8 M3.5,12.8 L9,12.8","M2.2,4 C2.2,1.2 9.2,1.2 9.2,4.5 C9.2,7.8 2.2,9.5 2.2,12.8 L9.5,12.8","M2.2,3 C2.2,1.2 9.2,1.2 9.2,4 C9.2,6.4 5.5,6.9 5.5,6.9 C5.5,6.9 9.5,7.4 9.5,10.3 C9.5,13.2 2.2,13.2 2.2,10.8","M8,12.8 L8,1.2 L1.8,9 L9.8,9","M9,1.5 L2.6,1.5 L2.6,6.4 C5,5.5 9.4,6.4 9.4,9.8 C9.4,13 3,13.2 2.2,11","M8.5,2.4 C5,0.8 2.2,3.6 2.2,8.4 C2.2,12.4 9,12.8 9,9.4 C9,6.5 2.6,6.5 2.2,8.6","M2.2,1.5 L9.4,1.5 L4.6,12.8","M5.8,6.8 C2.6,6.8 2.6,1.5 5.8,1.5 C9,1.5 9,6.8 5.8,6.8 Z M5.8,6.8 C2.2,6.8 2.2,12.8 5.8,12.8 C9.4,12.8 9.4,6.8 5.8,6.8 Z"],xi={groundTopHex:"#FAF2DF",groundMidHex:"#F5E8CA",groundBotHex:"#EAD8B3",gridHex:"#D9A441",chamberFillHex:"#FFFDF7",chamberStrokeHex:"#E5C167",rivetHex:"#D9A441",accentGlowHex:"#FF6B35"},gi=[{idx:0,cx:60,cy:66,w:116,h:126,motifSvg:""},{idx:1,cx:180,cy:66,w:116,h:126,motifSvg:""},{idx:2,cx:300,cy:66,w:116,h:126,motifSvg:""},{idx:3,cx:420,cy:66,w:116,h:126,motifSvg:""},{idx:4,cx:60,cy:198,w:116,h:126,motifSvg:""},{idx:5,cx:180,cy:198,w:116,h:126,motifSvg:""},{idx:6,cx:300,cy:198,w:116,h:126,motifSvg:""},{idx:7,cx:420,cy:198,w:116,h:126,motifSvg:""}];function ce(s,e){return{category:s,architecturalTitle:e,imagePath:Ft[s],harmony:xi,structuralDraftingSvg:"",chambers:gi}}const Mt={MEDICINE:ce("MEDICINE","1966 Golden Book Anatomical Cutaways & Vital Valves"),CHEMISTRY:ce("CHEMISTRY","1966 Mid-Century Laboratory Glassware & Retorts"),PHYSICS:ce("PHYSICS","1966 Space & Forces Optical Prism & Pendulum Specimen Board"),GADGETS:ce("GADGETS","1966 Precision Cameras, Optics & Electronics Cutaways"),ENGINES:ce("ENGINES","1966 Great Machines, Turbines & Escapement Cutaways"),LITERATURE:ce("LITERATURE","1966 Bookmaking, Marbled Endpapers & Printing Press"),LEXICON:ce("LEXICON","1966 Typography Mechanics, Matrices & Writing Tools"),"FINE ARTS":ce("FINE ARTS","1966 Classical Architecture, Rose Window & Fine Arts"),SCREEN:ce("SCREEN","1966 Hollywood Cinematography, Technicolor & Multiplane Rig"),JUKEBOX:ce("JUKEBOX","1966 Acoustic & Electric Musical Instrument Mechanisms"),FINANCE:ce("FINANCE","1966 Stock Ticker, Bank Time-Locks & Vault Engineering"),PRICING:ce("PRICING","1966 Mechanical Scales, Cash Registers & Retail Contraptions"),ODDS:ce("ODDS","1966 Monte Carlo Probability, Galton Board & Casino Mechanics"),ATLAS:ce("ATLAS","1966 Marine Navigation, Sextant, Astrolabe & Cartography"),SPORTS:ce("SPORTS","1966 Sports Aerodynamics, Chronographs & Athletic Gear"),DYNASTIES:ce("DYNASTIES","1966 Ancient Empires, Castles & Aqueduct Engineering"),HEADLINES:ce("HEADLINES","1966 Rotary Press, Telegraph & Space Recovery History"),FOLKLORE:ce("FOLKLORE","1966 Myths, Clockwork Automata & Wonder Cabinet"),FALLACIES:ce("FALLACIES","1966 Optical Illusions, Paradoxes & Logic Machines"),CUISINE:ce("CUISINE","1966 Culinary Science, Espresso Pressure & Classic Vessels")};function ui(s,e={}){const t=Mt[s]??Mt.PHYSICS,i=hi[t.category]??0,o=pi(t.category,e.assetBaseUrl),l=e.activeZoneIdx??null,f=e.revealedTargetIdx??null,u=e.patentClerkHintIdx??null,d=e.pruneZoneIdx??null,x=e.canaryZoneIdx??null,g=e.uvLoupeActive?e.poisonedZoneIdx??null:null,P=e.className?` ${e.className}`:"",$=`ws8PlateClip${i}`,_=`ws8PlateSheen${i}`,j=t.chambers.map(B=>{const z=Number((B.cx-B.w*.5).toFixed(1)),V=Number((B.cy-B.h*.5).toFixed(1)),ne=l===B.idx,we=f===B.idx,Pe=u===B.idx,W=d===B.idx,Oe=x===B.idx,me=g===B.idx,Fe=ne?"#FFFDF5":we?"#22C55E":W?"#FAF2DF":"#FFFFFF",fe=ne?"0.42":we?"0.16":W?"0.68":"0.001",Ae=ne?"#FFFDF5":we?"#16A34A":W?"#D92B3A":"#D9A441",xe=ne||we||W?"1":"0.45",de=ne||we?"3.6":W?"2.8":"1.4",ae=It[B.idx]??It[0],ye=20,a=19,y=Number((z+B.w-ye-4).toFixed(1)),m=Number((V+B.h-a-4).toFixed(1)),F=Number((y+4.2).toFixed(1)),b=Number((m+2.4).toFixed(1)),S=[];return Pe&&S.push(`<rect x="${z+2}" y="${V+2}" width="${B.w-4}" height="${B.h-4}" rx="7" fill="none" stroke="#008B94" stroke-width="3" stroke-dasharray="7 4"/>`),we&&S.push(`<rect x="${z+1.5}" y="${V+1.5}" width="${B.w-3}" height="${B.h-3}" rx="7" fill="none" stroke="#FFFDF5" stroke-width="1.8"/>`,`<circle cx="${z+B.w-14}" cy="${V+14}" r="10" fill="#16A34A" stroke="#FFFDF5" stroke-width="2"/>`,`<path d="M${z+B.w-19},${V+14} L${z+B.w-15.2},${V+18} L${z+B.w-8.8},${V+10}" fill="none" stroke="#FFFDF5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`),W&&S.push(`<path d="M${z+12},${V+12} L${z+B.w-12},${V+B.h-12} M${z+B.w-12},${V+12} L${z+12},${V+B.h-12}" stroke="#D92B3A" stroke-width="4.2" stroke-linecap="round"/>`),Oe&&S.push(`<circle cx="${z+B.w-15}" cy="${V+15}" r="10" fill="#FAF2DF" stroke="#008B94" stroke-width="2.2"/>`,`<path d="M${z+B.w-20},${V+15} L${z+B.w-16},${V+19} L${z+B.w-9.5},${V+10.5}" fill="none" stroke="#008B94" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`),me&&S.push(`<circle cx="${z+16}" cy="${V+36}" r="9.5" fill="#6D28D9" stroke="#FAF2DF" stroke-width="1.8"/>`,`<polygon points="${z+16},${V+30} ${z+21},${V+36} ${z+16},${V+42} ${z+11},${V+36}" fill="#FAF2DF"/>`),ne&&S.push(`<rect x="${z+2}" y="${V+2}" width="${B.w-4}" height="${B.h-4}" rx="7" fill="none" stroke="#FFD166" stroke-width="4"/>`),`<g class="ws7-cyano-chamber${ne?" is-iris-flash":""}" data-zone-idx="${B.idx}" data-cx="${B.cx}" data-cy="${B.cy}" data-x0="${z}" data-y0="${V}" data-w="${B.w}" data-h="${B.h}" role="button" tabindex="0" style="cursor:pointer;"><rect x="${z}" y="${V}" width="${B.w}" height="${B.h}" rx="6" fill="${Fe}" fill-opacity="${fe}" stroke="${Ae}" stroke-opacity="${xe}" stroke-width="${de}"/><rect x="${y}" y="${m}" width="${ye}" height="${a}" rx="5" fill="#FAF2DF" fill-opacity="0.94" stroke="#8A5A1E" stroke-width="1.4" pointer-events="none"/><g transform="translate(${F},${b})" pointer-events="none"><path d="${ae}" fill="none" stroke="#141B29" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>${S.join("")}</g>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" class="ws7-cyanotype-svg${P}" data-plate-idx="${i}" viewBox="0 0 480 264" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;max-height:100%;display:block;touch-action:manipulation;user-select:none;"><defs><clipPath id="${$}"><rect x="0" y="0" width="480" height="264" rx="11"/></clipPath><linearGradient id="${_}" x1="0%" y1="0%" x2="25%" y2="100%"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.14"/><stop offset="36%" stop-color="#FFFFFF" stop-opacity="0.02"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient></defs><g clip-path="url(#${$})"><rect x="0" y="0" width="480" height="264" fill="#FAF2DF"/><image href="${o}" x="0" y="0" width="480" height="264" preserveAspectRatio="none"/><line x1="120" y1="0" x2="120" y2="264" stroke="#D9A441" stroke-width="2.2" stroke-opacity="0.85" pointer-events="none"/><line x1="240" y1="0" x2="240" y2="264" stroke="#D9A441" stroke-width="2.2" stroke-opacity="0.85" pointer-events="none"/><line x1="360" y1="0" x2="360" y2="264" stroke="#D9A441" stroke-width="2.2" stroke-opacity="0.85" pointer-events="none"/><line x1="0" y1="132" x2="480" y2="132" stroke="#D9A441" stroke-width="2.4" stroke-opacity="0.88" pointer-events="none"/><rect x="1" y="1" width="478" height="262" rx="10.5" fill="none" stroke="#D9A441" stroke-width="2.4" pointer-events="none"/><path d="M4,10 Q240,2 476,10 L476,74 Q240,54 4,82 Z" fill="url(#${_})" pointer-events="none"/></g><g class="ws7-cyano-chambers">${j}</g></svg>`}const fi=6371.0088,Ge=Math.PI/180,Rt=180/Math.PI;function be(s,e,t=1){const i=(90-s)*Ge,o=(e+180)*Ge,l=Math.sin(i),f=-t*l*Math.cos(o),u=t*Math.cos(i),d=t*l*Math.sin(o);return new Be(f,u,d)}function Pt(s){const e=s.clone().normalize(),t=Math.asin(ge.clamp(e.y,-1,1))*Rt;let i=Math.atan2(e.z,-e.x);i<0&&(i+=Math.PI*2);let o=i*Rt-180;return o>180&&(o-=360),o<-180&&(o+=360),{lat:t,lng:o}}function wi(s,e,t,i){const o=(t-s)*Ge,l=(i-e)*Ge,f=s*Ge,u=t*Ge,d=Math.sin(o*.5),x=Math.sin(l*.5),g=d*d+Math.cos(f)*Math.cos(u)*x*x;return 2*fi*Math.asin(Math.min(1,Math.sqrt(Math.max(0,g))))}function pt(s,e){const t=s>=0?"N":"S",i=e>=0?"E":"W";return`${Math.abs(s).toFixed(1)}°${t} ${Math.abs(e).toFixed(1)}°${i}`}const mi=6371.0088,Ut=Math.PI/180,Fi=180/Math.PI,ee={fallback:null,albedo:null,bump:null,specular:null,loadingStarted:!1,listeners:[]};function yi(){if(ee.fallback)return ee.fallback;const s=document.createElement("canvas");s.width=256,s.height=128;const e=s.getContext("2d");if(e){const i=e.createLinearGradient(0,0,0,128);i.addColorStop(0,"#007799"),i.addColorStop(.5,"#0096A6"),i.addColorStop(1,"#12467e"),e.fillStyle=i,e.fillRect(0,0,256,128)}const t=new ci(s);return t.colorSpace=bt,ee.fallback=t,t}function ht(s,e){if(e)return`${e.replace(/\/$/,"")}/${s}`;const t="./";return`${t.endsWith("/")?t:`${t}/`}assets/textures/v6/${s}`}function bi(s,e,t){if(t&&ee.listeners.push(t),ee.loadingStarted){t&&(ee.albedo||ee.bump)&&t();return}ee.loadingStarted=!0;const i=()=>{for(const l of ee.listeners)l()},o=new di;o.load(ht("earth_relief_albedo_4k.webp",e),l=>{l.colorSpace=bt,l.anisotropy=s,l.wrapS=ct,l.wrapT=dt,l.needsUpdate=!0,ee.albedo=l,i()},void 0,()=>{}),o.load(ht("earth_elevation_bump_2k.webp",e),l=>{l.anisotropy=Math.min(4,s),l.wrapS=ct,l.wrapT=dt,ee.bump=l,i()},void 0,()=>{}),o.load(ht("earth_ocean_specular_2k.webp",e),l=>{l.anisotropy=Math.min(4,s),l.wrapS=ct,l.wrapT=dt,ee.specular=l,i()},void 0,()=>{})}function Ei(s,e){const t=wi(s.lat,s.lng,e.lat,e.lng),i=Math.round(t);return t<=350?{plantedCoord:s,targetCoord:e,distanceKm:i,accuracyRatio:1,chipMultiplier:1.25,tierLabel:"BULLSEYE_350KM"}:t<=900?{plantedCoord:s,targetCoord:e,distanceKm:i,accuracyRatio:.65,chipMultiplier:.85,tierLabel:"NEAR_HIT_900KM"}:t<=1600?{plantedCoord:s,targetCoord:e,distanceKm:i,accuracyRatio:.5,chipMultiplier:.5,tierLabel:"REGIONAL_1600KM"}:{plantedCoord:s,targetCoord:e,distanceKm:i,accuracyRatio:0,chipMultiplier:0,tierLabel:"OFF_COURSE"}}function ki(s){const e=new ri(s);e.compileEquirectangularShader();const t=new zt;t.background=new mt(481638);const i=new rt(6,24,16),o=new ot({color:16771256,side:Gt}),l=new ue(i,o);l.scale.set(1,.35,1),l.position.set(3.5,6.5,4),t.add(l);const f=new ze(8.5,.9,12,36),u=new ot({color:16037444}),d=new ue(f,u);d.rotation.x=Math.PI*.42,t.add(d);const x=new oi(9.5,9.5,2.6,24,1,!0),g=new ot({color:39856,side:Yt}),P=new ue(x,g);P.position.y=-2.8,t.add(P);const $=e.fromScene(t,.032);return i.dispose(),o.dispose(),f.dispose(),u.dispose(),x.dispose(),g.dispose(),e.dispose(),$}function Nt(s,e,t){const i=new ni(new Uint8Array([s,e,t,255]),1,1,li);return i.needsUpdate=!0,i}const Kt=38,vi=1.19;function xt(s){const e=Math.tan(Kt*.5*Ut),t=ge.clamp(Number.isFinite(s)?s:1.35,.48,3.2),o=Math.min(e,e*t)*.84,l=vi*Math.sqrt(1+1/(o*o));return ge.clamp(l,3.75,5.6)}class Ai{hostEl;stageEl;coordBadgeEl;statusBadgeEl;options;renderer;pmremTarget;scene;camera;globeRoot;earthMesh;earthMaterial;overlayGroup;cradleGroup;keyLight;raycaster=new Wt;resizeObserver;disposableGeometries=[];disposableMaterials=[];disposableTextures=[];textureListener;livingColorUniforms;camLatDeg=20;camLngDeg=10;camDistance=4.28;targetDistance=4.28;maxZoomDistance=5.6;velLat=0;velLng=0;userHasInteracted=!1;flyTween=null;activePointers=new Map;primaryPointerId=null;pointerDownX=0;pointerDownY=0;pointerDownMs=0;pointerMovedPx=0;lastDragX=0;lastDragY=0;lastPinchDist=0;plantedCoord=null;ivoryPinGroup=null;ivoryPinDropProgress=1;confirmRingShaderMat=null;confirmElapsedMs=0;confirmLockMs;isConfirming=!1;isLocked=!1;lockResolvedSent=!1;postLockElapsedMs=0;revealDwellMs;pendingResult=null;geodesicRingsMat=null;geodesicArcMesh=null;geodesicArcTotalIndices=0;geodesicArcProgress=0;rafId=0;lastFrameMs=0;elapsedSec=0;disposed=!1;constructor(e,t){this.hostEl=e,this.options=t,this.confirmLockMs=Math.max(80,t.confirmLockMs??280),this.revealDwellMs=Math.max(120,t.revealDwellMs??380),t.initialFocus?(this.camLatDeg=ge.clamp(t.initialFocus.lat,-75,75),this.camLngDeg=t.initialFocus.lng):(this.camLatDeg=ge.clamp(t.targetLat*.55+10,-68,68),this.camLngDeg=((t.targetLng+26+180)%360+360)%360-180),this.stageEl=document.createElement("div"),this.stageEl.className="ws7-relief-globe-stage",this.stageEl.style.cssText=["position:relative","width:100%","height:100%","min-height:158px","max-height:100%","border-radius:14px","overflow:hidden","background:radial-gradient(ellipse at 50% 48%, #0e7c8c 0%, #1746A2 62%, #005b66 100%)","box-shadow:inset 0 0 28px rgba(255,232,166,0.22), inset 0 2px 0 rgba(255,253,247,0.35), 0 6px 18px rgba(28,16,8,0.45)","border:2.5px solid #D9A441","box-sizing:border-box","touch-action:none","user-select:none"].join(";"),this.hostEl.appendChild(this.stageEl),this.coordBadgeEl=document.createElement("div"),this.coordBadgeEl.className="ws7-globe-coord-pill",this.coordBadgeEl.style.cssText=["position:absolute","top:8px","left:8px","padding:3px 10px","border-radius:999px","background:linear-gradient(180deg, #FFFDF7 0%, #F4E6C8 100%)","border:1.5px solid #D9A441","color:#141B29","font:800 14px/1.2 'Jost', 'Plus Jakarta Sans', system-ui, sans-serif","font-variant-numeric:tabular-nums","letter-spacing:0.02em","box-shadow:inset 0 1px 0 #FFFFFF, 0 2px 8px rgba(28,16,8,0.34)","pointer-events:none","z-index:2"].join(";"),this.coordBadgeEl.textContent=pt(this.camLatDeg,this.camLngDeg),this.stageEl.appendChild(this.coordBadgeEl),this.statusBadgeEl=document.createElement("div"),this.statusBadgeEl.className="ws7-globe-status-pill",this.statusBadgeEl.style.cssText=["position:absolute","top:8px","right:8px","max-width:54%","padding:3px 9px","border-radius:999px","background:linear-gradient(180deg, #00B2C4 0%, #007E8C 100%)","color:#FFFDF7","font:800 14px/1.2 'Jost', 'Plus Jakarta Sans', system-ui, sans-serif","letter-spacing:0.015em","text-align:center","box-shadow:0 2px 0 #00525E, 0 4px 10px rgba(0,0,0,0.32)","pointer-events:none","z-index:2"].join(";"),this.statusBadgeEl.textContent="DRAG · TAP",this.stageEl.appendChild(this.statusBadgeEl),this.renderer=new Xt({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2.25)),this.renderer.outputColorSpace=bt,this.renderer.toneMapping=Vt,this.renderer.toneMappingExposure=1.16,this.renderer.setClearColor(728627,0),this.renderer.domElement.style.cssText="width:100%;height:100%;display:block;touch-action:none;cursor:grab;",this.stageEl.appendChild(this.renderer.domElement);const i=this.renderer.getContext();let o=null;if(i&&!i.isContextLost())try{o=ki(this.renderer)}catch{o=null}this.pmremTarget=o,this.scene=new zt,this.scene.environment=this.pmremTarget?this.pmremTarget.texture:null;const l=Math.max(160,this.stageEl.clientWidth||340),f=Math.max(160,this.stageEl.clientHeight||220),u=l/f;this.camera=new Zt(Kt,u,.1,36),this.renderer.setSize(l,f,!1);const d=xt(u);this.camDistance=d,this.targetDistance=d,this.maxZoomDistance=Math.max(5.6,d*1.35);const x=new Qt(16775142,1062488,1.05);this.scene.add(x),this.keyLight=new Tt(16774366,2.35),this.keyLight.position.set(4.5,3.2,5.2),this.scene.add(this.keyLight);const g=new Tt(3856622,1.3);g.position.set(-4.5,-1.5,-3.8),this.scene.add(g),this.globeRoot=new tt,this.scene.add(this.globeRoot),this.overlayGroup=new tt,this.globeRoot.add(this.overlayGroup);const P=Nt(255,255,255),$=Nt(90,90,90);this.disposableTextures.push(P,$),this.livingColorUniforms={uOceanMaskMap:{value:ee.specular??P},uElevBumpMap:{value:ee.bump??$},uHasLivingColorMap:{value:ee.albedo?1:0},uHasOceanMask:{value:ee.specular?1:0},uHasElevBump:{value:ee.bump?1:0}};const _=new rt(1,112,84);this.disposableGeometries.push(_),this.earthMaterial=new Ke({map:ee.albedo??yi(),bumpMap:ee.bump??null,bumpScale:.042,specularIntensityMap:ee.specular??null,clearcoatMap:ee.specular??null,roughness:.66,metalness:.04,clearcoat:.5,clearcoatRoughness:.22,envMapIntensity:.48,specularIntensity:.85,specularColor:new mt(10216959)}),this.earthMaterial.onBeforeCompile=B=>{B.uniforms.uOceanMaskMap=this.livingColorUniforms.uOceanMaskMap,B.uniforms.uElevBumpMap=this.livingColorUniforms.uElevBumpMap,B.uniforms.uHasLivingColorMap=this.livingColorUniforms.uHasLivingColorMap,B.uniforms.uHasOceanMask=this.livingColorUniforms.uHasOceanMask,B.uniforms.uHasElevBump=this.livingColorUniforms.uHasElevBump,B.fragmentShader=B.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
          uniform sampler2D uOceanMaskMap;
          uniform sampler2D uElevBumpMap;
          uniform float uHasLivingColorMap;
          uniform float uHasOceanMask;
          uniform float uHasElevBump;`).replace("#include <map_fragment>",`#ifdef USE_MAP
            vec4 sampledDiffuseColor = texture2D( map, vMapUv );
            if (uHasLivingColorMap > 0.5) {
              vec3 sat = pow(max(sampledDiffuseColor.rgb, vec3(0.0001)), vec3(1.0 / 2.2));
              float oceanSample = uHasOceanMask > 0.5
                ? texture2D(uOceanMaskMap, vMapUv).r
                : clamp((sat.b - sat.r) * 3.5, 0.0, 1.0);
              float oceanMask = smoothstep(0.32, 0.62, oceanSample);
              float elev = uHasElevBump > 0.5
                ? texture2D(uElevBumpMap, vMapUv).r
                : clamp((sat.r + sat.g) * 0.5, 0.0, 1.0);
              float satLum = dot(sat, vec3(0.299, 0.587, 0.114));
              float satMax = max(sat.r, max(sat.g, sat.b));
              float satMin = min(sat.r, min(sat.g, sat.b));
              float chroma = satMax - satMin;

              // Peacock Teal & Mid-Century Turquoise Bathymetry Oceans
              float shelf = clamp((satLum - 0.11) * 3.2, 0.0, 1.0);
              vec3 deepPeacock = vec3(0.04, 0.43, 0.58);
              vec3 midTurquoise = vec3(0.11, 0.67, 0.77);
              vec3 shallowAqua = vec3(0.34, 0.85, 0.89);
              vec3 oceanRgb = mix(deepPeacock, midTurquoise, smoothstep(0.05, 0.62, shelf));
              oceanRgb = mix(oceanRgb, shallowAqua, smoothstep(0.55, 1.0, shelf) * 0.62);

              float coastHalo = smoothstep(0.0, 0.45, oceanMask) * (1.0 - smoothstep(0.55, 1.0, oceanMask));

              // Sunlit 1966 Rand McNally Classroom Relief Continents (Harvest Gold, Sage Cream & Terracotta Peaks)
              float dryness = clamp((sat.r - sat.g) * 3.6 + 0.44, 0.0, 1.0);
              float iceMask = smoothstep(0.68, 0.86, satLum) * (1.0 - smoothstep(0.08, 0.22, chroma));
              vec3 sageLowland = vec3(0.80, 0.85, 0.58);
              vec3 warmParchment = vec3(0.94, 0.85, 0.59);
              vec3 harvestGold = vec3(0.96, 0.74, 0.35);
              vec3 sierraRelief = vec3(0.85, 0.53, 0.26);
              vec3 polarIvory = vec3(0.97, 0.95, 0.89);

              vec3 landRgb = mix(sageLowland, warmParchment, smoothstep(0.18, 0.60, dryness));
              landRgb = mix(landRgb, harvestGold, smoothstep(0.55, 0.92, dryness));
              landRgb = mix(landRgb, sierraRelief, smoothstep(0.36, 0.80, elev) * 0.76);
              landRgb = mix(landRgb, polarIvory, iceMask);
              landRgb = mix(landRgb, vec3(0.45, 0.33, 0.16), coastHalo * 0.34);

              vec3 gradedSrgb = mix(landRgb, oceanRgb + vec3(0.16, 0.22, 0.20) * coastHalo * 0.55, oceanMask);
              sampledDiffuseColor.rgb = pow(clamp(gradedSrgb, vec3(0.0), vec3(1.0)), vec3(2.2));
            }
            diffuseColor *= sampledDiffuseColor;
          #endif`)},this.earthMaterial.customProgramCacheKey=()=>"rand-mcnally-1966-living-color-v1",this.disposableMaterials.push(this.earthMaterial),this.earthMesh=new ue(_,this.earthMaterial),this.earthMesh.name="ReliefGlobeEarthV7",this.globeRoot.add(this.earthMesh),this.buildRayleighAtmosphere(),this.buildSubtleGraticule(),this.cradleGroup=this.buildC1FilletedBrassCradle(),this.scene.add(this.cradleGroup);const j=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());this.textureListener=()=>{this.disposed||this.renderer.getContext()?.isContextLost?.()||(ee.albedo&&(this.earthMaterial.map=ee.albedo,this.livingColorUniforms.uHasLivingColorMap.value=1),ee.bump&&(this.earthMaterial.bumpMap=ee.bump,this.livingColorUniforms.uElevBumpMap.value=ee.bump,this.livingColorUniforms.uHasElevBump.value=1),ee.specular&&(this.earthMaterial.specularIntensityMap=ee.specular,this.earthMaterial.clearcoatMap=ee.specular,this.livingColorUniforms.uOceanMaskMap.value=ee.specular,this.livingColorUniforms.uHasOceanMask.value=1),this.earthMaterial.needsUpdate=!0)},bi(j,t.textureBasePath,this.textureListener),this.bindEvents(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(this.stageEl),this.updateCameraTransform(),this.lastFrameMs=performance.now(),this.rafId=requestAnimationFrame(this.tick)}buildRayleighAtmosphere(){const e=new rt(1.058,56,40);this.disposableGeometries.push(e);const t=new lt({uniforms:{uColor:{value:new mt(5092863)}},vertexShader:`
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float rim = clamp(0.65 - dot(vNormal, vViewDir), 0.0, 1.0);
          float glow = pow(rim, 2.7) * 1.1;
          gl_FragColor = vec4(uColor * 1.12, glow * 0.65);
        }
      `,side:Gt,blending:Jt,transparent:!0,depthWrite:!1});this.disposableMaterials.push(t),this.globeRoot.add(new ue(e,t))}buildSubtleGraticule(){const t=[],i=[];for(const d of[-66.5,-23.5,0,23.5,66.5]){const g=d===0?t:i;for(let P=0;P<96;P++){const $=be(d,-180+P/96*360,1.003),_=be(d,-180+(P+1)/96*360,1.003);g.push($.x,$.y,$.z,_.x,_.y,_.z)}}for(let d=-60;d<=60;d+=30){if(d===0)continue;const x=84;for(let g=0;g<x;g++){const P=be(d,-180+g/x*360,1.003),$=be(d,-180+(g+1)/x*360,1.003);i.push(P.x,P.y,P.z,$.x,$.y,$.z)}}for(let d=-180;d<180;d+=30){const g=d===0||d===-180?t:i;for(let P=0;P<56;P++){const $=be(-80+P/56*160,d,1.003),_=be(-80+(P+1)/56*160,d,1.003);g.push($.x,$.y,$.z,_.x,_.y,_.z)}}const o=new St;o.setAttribute("position",new Dt(i,3));const l=new St;l.setAttribute("position",new Dt(t,3)),this.disposableGeometries.push(o,l);const f=new Lt({color:16773577,transparent:!0,opacity:.28,depthWrite:!1}),u=new Lt({color:16766315,transparent:!0,opacity:.52,depthWrite:!1});this.disposableMaterials.push(f,u),this.globeRoot.add(new Bt(o,f),new Bt(l,u))}buildC1FilletedBrassCradle(){const e=new tt,t=new Ke({color:16041556,metalness:.94,roughness:.18,clearcoat:.62,clearcoatRoughness:.12,envMapIntensity:1.55}),i=new Ke({color:11961902,metalness:.9,roughness:.28,clearcoat:.4,envMapIntensity:1.25});this.disposableMaterials.push(t,i);const o=new ze(1.112,.02,24,144),l=new ze(1.09,.0075,16,144),f=new ze(1.132,.007,16,144);this.disposableGeometries.push(o,l,f),e.add(new ue(o,t)),e.add(new ue(l,i)),e.add(new ue(f,i));const u=new it(.0038,.015,4,8),d=new it(.006,.024,6,12),x=new it(.0088,.034,8,14);this.disposableGeometries.push(u,d,x);for(let j=0;j<360;j+=5){const B=j*Ut,z=j%30===0,V=!z&&j%15===0,ne=new ue(z?x:V?d:u,z?t:i),we=z?1.118:1.112;ne.position.set(Math.cos(B)*we,Math.sin(B)*we,0),ne.rotation.z=B+Math.PI*.5,e.add(ne)}const g=[new Le(0,0),new Le(.018,.006),new Le(.019,.075),new Le(.032,.098),new Le(.022,.122),new Le(.034,.145),new Le(.02,.166),new Le(0,.176)],P=new ei(g,24);this.disposableGeometries.push(P);for(const j of[1,-1]){const B=new ue(P,t);B.position.set(0,j*1.006,0),j<0&&(B.rotation.z=Math.PI),e.add(B)}const $=new ze(1.164,.013,18,72,Math.PI*.62);this.disposableGeometries.push($);const _=new ue($,i);return _.rotation.z=-Math.PI*.81,e.add(_),e}createIvoryBrassPushpin(e=!1){const t=new tt,i=new Ke({color:e?16766298:14661728,metalness:.92,roughness:.2,clearcoat:.5,envMapIntensity:1.3}),o=new Ke({color:e?16770170:16446435,emissive:e?10251020:3879458,emissiveIntensity:e?.45:.22,roughness:.18,metalness:e?.55:.04,clearcoat:.92,clearcoatRoughness:.1});this.disposableMaterials.push(i,o);const l=new ti(.011,.082,16),f=new ze(.019,.006,12,24),u=new it(.028,.012,10,20);this.disposableGeometries.push(l,f,u);const d=new ue(l,i);d.rotation.x=Math.PI,d.position.y=.041,t.add(d);const x=new ue(f,i);x.rotation.x=Math.PI*.5,x.position.y=.084,t.add(x);const g=new ue(u,o);if(g.scale.set(1.12,.78,1.12),g.position.y=.112,t.add(g),!e){const P=new ii(.16,.16);this.disposableGeometries.push(P);const $=new lt({uniforms:{uProgress:{value:0}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv * 2.0 - 1.0;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,fragmentShader:`
          uniform float uProgress;
          varying vec2 vUv;
          void main() {
            float r = length(vUv);
            float aa = fwidth(r);
            float band = smoothstep(0.56 - aa, 0.56 + aa, r) * (1.0 - smoothstep(0.86 - aa, 0.86 + aa, r));
            if (band <= 0.001) discard;
            float ang = atan(vUv.x, vUv.y); // -PI..PI, 0 at top
            float normAng = fract(ang / 6.2831853 + 1.0);
            float filled = 1.0 - smoothstep(uProgress - 0.02, uProgress + 0.02, normAng);
            vec3 trackCol = vec3(0.96, 0.93, 0.86);
            vec3 fillCol = vec3(0.98, 0.82, 0.32);
            vec3 col = mix(trackCol * 0.35, fillCol, filled);
            float alpha = band * mix(0.32, 0.98, filled);
            gl_FragColor = vec4(col, alpha);
          }
        `,transparent:!0,side:Yt,depthWrite:!1});this.disposableMaterials.push($),this.confirmRingShaderMat=$;const _=new ue(P,$);_.rotation.x=-Math.PI*.5,_.position.y=.005,t.add(_)}return t}orientToSurface(e,t,i){e.position.copy(t).multiplyScalar(i),e.quaternion.setFromUnitVectors(new Be(0,1,0),t)}plantPin(e,t){if(this.isLocked||this.disposed)return;this.plantedCoord={lat:e,lng:t};const i=be(e,t,1).normalize();this.ivoryPinGroup||(this.ivoryPinGroup=this.createIvoryBrassPushpin(!1),this.overlayGroup.add(this.ivoryPinGroup)),this.orientToSurface(this.ivoryPinGroup,i,1.13),this.ivoryPinDropProgress=0,this.confirmElapsedMs=0,this.isConfirming=!0,this.confirmRingShaderMat&&(this.confirmRingShaderMat.uniforms.uProgress.value=0),this.coordBadgeEl.textContent=`PIN ${pt(e,t)}`,this.statusBadgeEl.textContent="LOCKING STUDIO PIN!",this.statusBadgeEl.style.background="linear-gradient(180deg, #F4A91F 0%, #D48806 100%)",this.statusBadgeEl.style.color="#141B29",this.options.onPinPlanted&&this.options.onPinPlanted({lat:e,lng:t})}lockPinAtCenter(){this.isLocked||this.disposed||(this.velLat=0,this.velLng=0,this.plantPin(this.camLatDeg,this.camLngDeg))}finalizeLockAndReveal(){if(this.disposed||this.renderer.getContext()?.isContextLost?.()||this.isLocked||!this.plantedCoord)return;this.isLocked=!0,this.isConfirming=!1;const e=this.options.targetLat,t=this.options.targetLng,i=be(e,t,1).normalize(),o=this.createIvoryBrassPushpin(!0);o.scale.setScalar(1.12),this.orientToSurface(o,i,1.002),this.overlayGroup.add(o);const l=Math.abs(i.y)<.9?new Be(0,1,0):new Be(1,0,0),f=new Be().crossVectors(l,i).normalize(),u=new Be().crossVectors(i,f).normalize(),d=new rt(1.0055,112,84);this.disposableGeometries.push(d),this.geodesicRingsMat=new lt({uniforms:{uTargetDir:{value:i.clone()},uTangentU:{value:f},uTangentV:{value:u},uEarthRadiusKm:{value:mi},uTime:{value:0}},vertexShader:`
        varying vec3 vUnitPos;
        void main() {
          vUnitPos = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uTargetDir;
        uniform vec3 uTangentU;
        uniform vec3 uTangentV;
        uniform float uEarthRadiusKm;
        uniform float uTime;
        varying vec3 vUnitPos;

        void main() {
          float cosTheta = clamp(dot(normalize(vUnitPos), uTargetDir), -1.0, 1.0);
          float km = acos(cosTheta) * uEarthRadiusKm;
          if (km > 1750.0) discard;

          float dKm = max(fwidth(km), 3.5);
          float az = atan(dot(vUnitPos, uTangentV), dot(vUnitPos, uTangentU));
          float dAz = max(fwidth(az), 0.008);

          // A) Dashed Gold 350 KM (1.0x Bullseye) Geodesic Ring — 20 crisp dashes
          float dist350 = abs(km - 350.0);
          float ring350 = 1.0 - smoothstep(dKm * 0.95, dKm * 2.15, dist350);
          float dashWave = cos(az * 20.0 - uTime * 1.6);
          float dashMask = smoothstep(-0.15 - dAz * 6.0, 0.15 + dAz * 6.0, dashWave);
          float goldAlpha = ring350 * dashMask;
          float goldFill = (1.0 - smoothstep(350.0 - dKm, 350.0 + dKm, km)) * 0.14;

          // B) Ticked Sky-Cyan 900 KM (0.65x Near-Hit) Geodesic Ring — hairline + 36 compass ticks
          float dist900 = abs(km - 900.0);
          float base900 = 1.0 - smoothstep(dKm * 0.8, dKm * 1.9, dist900);
          float tickWave = cos(az * 36.0);
          float tickAngular = smoothstep(0.82 - dAz * 10.0, 0.92 + dAz * 10.0, tickWave);
          float tickRadial = 1.0 - smoothstep(dKm * 3.2, dKm * 4.8, abs(km - 900.0));
          float cyanAlpha = clamp(base900 * 0.88 + tickAngular * tickRadial * 0.95, 0.0, 1.0);

          // C) Subtle 1600 KM Partial-Credit Outer Horizon Hairline
          float ring1600 = (1.0 - smoothstep(dKm * 0.7, dKm * 1.7, abs(km - 1600.0))) * 0.42;

          vec3 goldCol = vec3(1.0, 0.835, 0.32);   // #FFD552 Dashed Gold
          vec3 cyanCol = vec3(0.28, 0.86, 1.0);    // #47DCFF Ticked Sky-Cyan
          vec3 amberCol = vec3(0.92, 0.62, 0.24);

          float outAlpha = max(max(goldAlpha, goldFill), max(cyanAlpha, ring1600));
          if (outAlpha < 0.01) discard;

          vec3 outCol = goldCol * max(goldAlpha, goldFill);
          outCol = mix(outCol, cyanCol, cyanAlpha * (1.0 - goldAlpha));
          outCol = mix(outCol, amberCol, ring1600 * (1.0 - max(goldAlpha, cyanAlpha)));

          gl_FragColor = vec4(outCol, clamp(outAlpha, 0.0, 0.96));
        }
      `,transparent:!0,depthWrite:!1}),this.disposableMaterials.push(this.geodesicRingsMat),this.overlayGroup.add(new ue(d,this.geodesicRingsMat)),this.buildGreatCircleArc(this.plantedCoord.lat,this.plantedCoord.lng,e,t);const x=Ei(this.plantedCoord,{lat:e,lng:t});this.pendingResult=x,this.postLockElapsedMs=0;const P=be(this.plantedCoord.lat,this.plantedCoord.lng,1).normalize().clone().add(i),$=P.lengthSq()>.001?Pt(P.normalize()):{lat:e,lng:t},_=xt(this.camera.aspect),j=ge.clamp(_*.86+x.distanceKm/9500*1.15,2.65,this.maxZoomDistance);this.flyTo($.lat,$.lng,j,this.options.reducedMotion?.15:.34),x.tierLabel==="BULLSEYE_350KM"?(this.statusBadgeEl.textContent=`${x.distanceKm} KM · BULLSEYE! (1.25×)`,this.statusBadgeEl.style.background="linear-gradient(180deg, #16A34A 0%, #117A37 100%)",this.statusBadgeEl.style.color="#FFFDF7"):x.tierLabel==="NEAR_HIT_900KM"?(this.statusBadgeEl.textContent=`${x.distanceKm} KM · CLOSE HIT! (0.85×)`,this.statusBadgeEl.style.background="linear-gradient(180deg, #0096A6 0%, #006E7A 100%)",this.statusBadgeEl.style.color="#FFFDF7"):x.tierLabel==="REGIONAL_1600KM"?(this.statusBadgeEl.textContent=`${x.distanceKm} KM · REGIONAL HIT (0.50×)`,this.statusBadgeEl.style.background="linear-gradient(180deg, #F4A91F 0%, #C9820A 100%)",this.statusBadgeEl.style.color="#141B29"):(this.statusBadgeEl.textContent=`${x.distanceKm} KM OFF TARGET`,this.statusBadgeEl.style.background="linear-gradient(180deg, #E03E36 0%, #A8251E 100%)",this.statusBadgeEl.style.color="#FFFDF7")}buildGreatCircleArc(e,t,i,o){const l=be(e,t,1).normalize(),f=be(i,o,1).normalize(),u=Math.acos(ge.clamp(l.dot(f),-1,1)),d=Math.min(.28,.04+u/Math.PI*.25),x=[],g=56;for(let j=0;j<=g;j++){const B=j/g;let z;if(u<.001)z=l.clone();else if(Math.PI-u<.01){const V=Math.abs(l.y)<.9?new Be(0,1,0):new Be(1,0,0),ne=new Be().crossVectors(l,V).normalize();z=l.clone().multiplyScalar(Math.cos(Math.PI*B)).add(ne.multiplyScalar(Math.sin(Math.PI*B)))}else{const V=Math.sin(u);z=l.clone().multiplyScalar(Math.sin((1-B)*u)/V).add(f.clone().multiplyScalar(Math.sin(B*u)/V)).normalize()}x.push(z.multiplyScalar(1.008+Math.sin(Math.PI*B)*d))}const P=new si(x),$=new ai(P,56,.0085,8,!1);this.disposableGeometries.push($);const _=new ot({color:16769149,transparent:!0,opacity:.96});this.disposableMaterials.push(_),this.geodesicArcMesh=new ue($,_),this.geodesicArcTotalIndices=$.index?$.index.count:0,this.geodesicArcProgress=0,this.geodesicArcTotalIndices>0&&$.setDrawRange(0,0),this.overlayGroup.add(this.geodesicArcMesh)}flyTo(e,t,i=this.camDistance,o=.5){const l=this.camLngDeg,f=(t-l+540)%360-180;this.velLat=0,this.velLng=0,this.flyTween={startLat:this.camLatDeg,startLng:l,startDist:this.camDistance,endLat:ge.clamp(e,-76,76),endLng:l+f,endDist:ge.clamp(i,2.15,this.maxZoomDistance),elapsed:0,duration:Math.max(.1,o)},this.targetDistance=this.flyTween.endDist}bindEvents(){const e=this.renderer.domElement;e.addEventListener("pointerdown",this.onPointerDown),e.addEventListener("pointermove",this.onPointerMove),e.addEventListener("pointerup",this.onPointerUp),e.addEventListener("pointercancel",this.onPointerUp),e.addEventListener("wheel",this.onWheel,{passive:!1}),e.addEventListener("webglcontextlost",this.onContextLost)}onContextLost=e=>{e.preventDefault(),this.dispose()};onPointerDown=e=>{if(this.isLocked||this.disposed)return;const t=this.renderer.domElement;try{t.setPointerCapture(e.pointerId)}catch{}this.activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.userHasInteracted=!0,this.flyTween=null,this.activePointers.size===1?(this.primaryPointerId=e.pointerId,this.pointerDownX=e.clientX,this.pointerDownY=e.clientY,this.pointerDownMs=performance.now(),this.pointerMovedPx=0,this.lastDragX=e.clientX,this.lastDragY=e.clientY,this.velLat=0,this.velLng=0,t.style.cursor="grabbing"):this.activePointers.size===2&&(this.primaryPointerId=null,this.lastPinchDist=this.getPinchDistance())};onPointerMove=e=>{if(!(!this.activePointers.has(e.pointerId)||this.isLocked)){if(this.activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.activePointers.size===2){const t=this.getPinchDistance();if(this.lastPinchDist>1&&t>1){const i=this.lastPinchDist/t;this.targetDistance=ge.clamp(this.targetDistance*Math.pow(i,.9),2.15,this.maxZoomDistance)}this.lastPinchDist=t,this.pointerMovedPx=999;return}if(e.pointerId===this.primaryPointerId){const t=e.clientX-this.lastDragX,i=e.clientY-this.lastDragY;this.lastDragX=e.clientX,this.lastDragY=e.clientY,this.pointerMovedPx+=Math.hypot(t,i);const l=.28*((this.camDistance-1)/1.85),f=-t*l,u=i*l;this.camLngDeg=this.normalizeLng(this.camLngDeg+f),this.camLatDeg=ge.clamp(this.camLatDeg+u,-76,76),this.velLng=f*.84,this.velLat=u*.84,this.updateCameraTransform()}}};onPointerUp=e=>{const t=this.renderer.domElement;try{t.hasPointerCapture(e.pointerId)&&t.releasePointerCapture(e.pointerId)}catch{}const i=e.pointerId===this.primaryPointerId;if(this.activePointers.delete(e.pointerId),this.activePointers.size===0){this.primaryPointerId=null,t.style.cursor=this.isLocked?"default":"grab";const o=performance.now()-this.pointerDownMs,l=Math.hypot(e.clientX-this.pointerDownX,e.clientY-this.pointerDownY);if(i&&!this.isLocked&&l<12&&this.pointerMovedPx<16&&o<450){const f=this.raycastSphere(e.clientX,e.clientY);f&&(this.velLat=0,this.velLng=0,this.plantPin(f.lat,f.lng))}}else if(this.activePointers.size===1){const[o,l]=Array.from(this.activePointers.entries())[0];this.primaryPointerId=o,this.lastDragX=l.x,this.lastDragY=l.y}};onWheel=e=>{if(e.preventDefault(),this.isLocked)return;this.userHasInteracted=!0,this.flyTween=null;const t=e.deltaY>0?1.09:.92;this.targetDistance=ge.clamp(this.targetDistance*t,2.15,this.maxZoomDistance)};getPinchDistance(){const e=Array.from(this.activePointers.values());return e.length<2?0:Math.hypot(e[1].x-e[0].x,e[1].y-e[0].y)}raycastSphere(e,t){const i=this.renderer.domElement.getBoundingClientRect();if(i.width<=0||i.height<=0)return null;const o=new Le((e-i.left)/i.width*2-1,-((t-i.top)/i.height*2-1));this.raycaster.setFromCamera(o,this.camera);const l=this.raycaster.intersectObject(this.earthMesh,!1);if(l.length===0)return null;const f=this.earthMesh.worldToLocal(l[0].point.clone());return Pt(f)}normalizeLng(e){let t=((e+180)%360+360)%360-180;return t===-180&&e>0&&(t=180),t}updateCameraTransform(){const e=be(this.camLatDeg,this.camLngDeg,this.camDistance);this.camera.position.copy(e),this.camera.lookAt(0,0,0),this.cradleGroup.quaternion.copy(this.camera.quaternion);const t=be(ge.clamp(this.camLatDeg+25,-75,75),this.normalizeLng(this.camLngDeg+36),6.5);this.keyLight.position.copy(t),this.plantedCoord||(this.coordBadgeEl.textContent=pt(this.camLatDeg,this.camLngDeg))}handleResize(){if(this.disposed||!this.stageEl.isConnected)return;const e=this.renderer.getContext();if(!e||e.isContextLost())return;const t=Math.max(120,this.stageEl.clientWidth),i=Math.max(120,this.stageEl.clientHeight),o=t/i;this.camera.aspect=o,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,i,!1);const l=xt(o);this.maxZoomDistance=Math.max(5.6,l*1.35),!this.userHasInteracted&&!this.isLocked&&(this.camDistance=l,this.targetDistance=l,this.updateCameraTransform())}tick=e=>{if(this.disposed)return;if(!this.stageEl.isConnected||!this.hostEl.isConnected){this.dispose();return}const t=this.renderer.getContext();if(!t||t.isContextLost()){this.dispose();return}const i=Math.min(.05,Math.max(.001,(e-this.lastFrameMs)/1e3));this.lastFrameMs=e,this.elapsedSec+=i;let o=!1;if(this.flyTween){this.flyTween.elapsed+=i;const f=Math.min(1,this.flyTween.elapsed/this.flyTween.duration),u=1-Math.pow(1-f,3);this.camLatDeg=ge.lerp(this.flyTween.startLat,this.flyTween.endLat,u),this.camLngDeg=this.normalizeLng(ge.lerp(this.flyTween.startLng,this.flyTween.endLng,u)),this.camDistance=ge.lerp(this.flyTween.startDist,this.flyTween.endDist,u),this.targetDistance=this.camDistance,f>=1&&(this.flyTween=null),o=!0}else if(this.activePointers.size===0)if(Math.abs(this.velLng)>.004||Math.abs(this.velLat)>.004){const f=Math.pow(.9,i*60);this.camLngDeg=this.normalizeLng(this.camLngDeg+this.velLng),this.camLatDeg=ge.clamp(this.camLatDeg+this.velLat,-76,76),this.velLng*=f,this.velLat*=f,o=!0}else!this.userHasInteracted&&!this.isConfirming&&!this.isLocked&&!this.options.reducedMotion&&(this.camLngDeg=this.normalizeLng(this.camLngDeg+.035*Fi*i),o=!0);if(Math.abs(this.camDistance-this.targetDistance)>.001&&(this.camDistance=ge.lerp(this.camDistance,this.targetDistance,Math.min(1,i*10)),o=!0),o&&this.updateCameraTransform(),this.ivoryPinGroup&&this.plantedCoord&&this.ivoryPinDropProgress<1){this.ivoryPinDropProgress=Math.min(1,this.ivoryPinDropProgress+i*6);const f=be(this.plantedCoord.lat,this.plantedCoord.lng,1).normalize(),u=1.001+(1-this.ivoryPinDropProgress)*.12;this.orientToSurface(this.ivoryPinGroup,f,u)}if(this.isConfirming&&!this.isLocked){this.confirmElapsedMs+=i*1e3;const f=Math.min(1,this.confirmElapsedMs/this.confirmLockMs);this.confirmRingShaderMat&&(this.confirmRingShaderMat.uniforms.uProgress.value=f),f>=1&&this.finalizeLockAndReveal()}if(this.isLocked&&(this.geodesicRingsMat&&(this.geodesicRingsMat.uniforms.uTime.value=this.elapsedSec),this.geodesicArcMesh&&this.geodesicArcTotalIndices>0&&this.geodesicArcProgress<1&&(this.geodesicArcProgress=Math.min(1,this.geodesicArcProgress+i*3.4),this.geodesicArcMesh.geometry.setDrawRange(0,Math.floor(this.geodesicArcProgress*this.geodesicArcTotalIndices))),!this.lockResolvedSent&&this.pendingResult&&(this.postLockElapsedMs+=i*1e3,this.postLockElapsedMs>=this.revealDwellMs&&(this.lockResolvedSent=!0,this.options.onLock?.(this.pendingResult)))),this.disposed||!this.stageEl.isConnected)return;const l=this.renderer.getContext();if(!l||l.isContextLost()){this.dispose();return}try{this.renderer.render(this.scene,this.camera)}catch{this.dispose();return}this.disposed||(this.rafId=requestAnimationFrame(this.tick))};renderFrameNow(){if(this.disposed||!this.stageEl.isConnected)return;const e=this.renderer.getContext();if(!(!e||e.isContextLost()))try{this.renderer.render(this.scene,this.camera)}catch{this.dispose()}}dispose(){if(this.disposed)return;this.disposed=!0,cancelAnimationFrame(this.rafId),this.resizeObserver.disconnect();const e=ee.listeners.indexOf(this.textureListener);e>=0&&ee.listeners.splice(e,1);const t=this.renderer.domElement;t.removeEventListener("pointerdown",this.onPointerDown),t.removeEventListener("pointermove",this.onPointerMove),t.removeEventListener("pointerup",this.onPointerUp),t.removeEventListener("pointercancel",this.onPointerUp),t.removeEventListener("wheel",this.onWheel),t.removeEventListener("webglcontextlost",this.onContextLost);for(const i of this.disposableGeometries)i.dispose();for(const i of this.disposableMaterials)i.dispose();for(const i of this.disposableTextures)i.dispose();this.pmremTarget?.dispose(),this.renderer.dispose();try{this.renderer.forceContextLoss()}catch{}this.stageEl.parentElement===this.hostEl&&this.hostEl.removeChild(this.stageEl)}}function Ci(s,e){return new Ai(s,e)}const Ti={MEDICINE:"medicine",CHEMISTRY:"chemistry",PHYSICS:"physics",GADGETS:"gadgets",ENGINES:"engines",LITERATURE:"literature",LEXICON:"lexicon","FINE ARTS":"fine_arts",SCREEN:"screen",JUKEBOX:"jukebox",FINANCE:"finance",PRICING:"pricing",ODDS:"odds",ATLAS:"atlas",SPORTS:"sports",DYNASTIES:"dynasties",HEADLINES:"headlines",FOLKLORE:"folklore",FALLACIES:"fallacies",CUISINE:"cuisine"},Si={MEDICINE:"CLINICAL SPECIMEN ARCHIVE",CHEMISTRY:"STUDIO LAB SPECIMEN DESK",PHYSICS:"OPTICS & MECHANICS DESK",GADGETS:"PATENT OFFICE SPECIMEN DESK",ENGINES:"CUTAWAY ENGINEERING DESK",LITERATURE:"FOLIO & PRESS DESK",LEXICON:"EDITORIAL TYPESETTING DESK","FINE ARTS":"GALLERY CURATOR DESK",SCREEN:"35MM TELECINE ARCHIVE",JUKEBOX:"STUDIO MASTERING DESK",FINANCE:"EXCHANGE TICKER DESK",PRICING:"SHOWROOM APPRAISAL DESK",ODDS:"PROBABILITY & FELT DESK",ATLAS:"WORLD CARTOGRAPHY DESK",SPORTS:"BROADCAST REPLAY DESK",DYNASTIES:"HERALDRY & ARCHIVE DESK",HEADLINES:"AP WIREPHOTO DESK",FOLKLORE:"MYTH & FOLIO DESK",FALLACIES:"PERCEPTION LAB DESK",CUISINE:"TEST KITCHEN DESK"};function _e(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Di(s,e="#FAF2DF",t="#D9A441"){const i=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" width="320" height="180">
  <defs>
    <pattern id="crtScan" width="4" height="4" patternUnits="userSpaceOnUse">
      <line x1="0" y1="2" x2="320" y2="2" stroke="#1A120B" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
    <radialGradient id="crtBloom" cx="50%" cy="46%" r="60%">
      <stop offset="0%" stop-color="#FFFDF5" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#1A120B" stop-opacity="0.10"/>
    </radialGradient>
    <clipPath id="crtMask">
      <rect x="6" y="6" width="308" height="168" rx="18"/>
    </clipPath>
  </defs>
  <rect width="320" height="180" rx="20" fill="#5C301B"/>
  <g clip-path="url(#crtMask)">
    <rect x="6" y="6" width="308" height="168" fill="${e}"/>
    ${s}
    <rect x="6" y="6" width="308" height="168" fill="url(#crtBloom)"/>
    <rect x="6" y="6" width="308" height="168" fill="url(#crtScan)"/>
    <path d="M24,14 Q160,8 296,14" fill="none" stroke="#FFFDF5" stroke-opacity="0.42" stroke-width="3" stroke-linecap="round"/>
  </g>
  <rect x="6" y="6" width="308" height="168" rx="18" fill="none" stroke="${t}" stroke-width="3"/>
</svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(i)}`}function Li(s){const e=s.qid,t=String(s.stem||"");if(e===2066||/Nighthawks/i.test(t))return{caption:"EXHIBIT · 1942 CORNER DINER STUDY",bg:"#16202A",svg:`
        <rect x="6" y="6" width="308" height="168" fill="#182628"/>
        <rect x="26" y="34" width="268" height="118" fill="#1D2B2C" stroke="#5C301B" stroke-width="4"/>
        <polygon points="44,44 268,44 282,138 36,138" fill="#F2D06B" fill-opacity="0.92" stroke="#008B94" stroke-width="4"/>
        <rect x="40" y="96" width="236" height="42" fill="#9E4A24"/>
        <path d="M56,96 L256,96" stroke="#D9A441" stroke-width="3"/>
        <circle cx="96" cy="74" r="9" fill="#1F2421"/>
        <path d="M82,96 C82,84 110,84 110,96" fill="#1746A2"/>
        <circle cx="132" cy="72" r="9" fill="#1F2421"/>
        <path d="M118,96 C118,83 146,83 146,96" fill="#E6397A"/>
        <circle cx="194" cy="73" r="9" fill="#1F2421"/>
        <path d="M180,96 C180,84 208,84 208,96" fill="#F7EEDB"/>
        <circle cx="234" cy="76" r="8" fill="#1F2421"/>
        <path d="M222,96 C222,85 246,85 246,96" fill="#3B3E42"/>
        <line x1="36" y1="44" x2="36" y2="138" stroke="#008B94" stroke-width="5"/>
        <line x1="274" y1="44" x2="274" y2="138" stroke="#008B94" stroke-width="5"/>
        <rect x="18" y="138" width="284" height="18" fill="#3D4347"/>
      `};if(e===3338||/Dick Fosbury|blue right shoe|white left shoe/i.test(t))return{caption:"EXHIBIT · 1968 MEXICO CITY TRACK REPLAY",bg:"#FAF2DF",svg:`
        <rect x="6" y="128" width="308" height="46" fill="#C94A38"/>
        <line x1="20" y1="142" x2="300" y2="142" stroke="#FFFDF5" stroke-width="2" stroke-dasharray="10,6"/>
        <line x1="70" y1="32" x2="70" y2="132" stroke="#8C96A0" stroke-width="4"/>
        <line x1="250" y1="32" x2="250" y2="132" stroke="#8C96A0" stroke-width="4"/>
        <line x1="66" y1="54" x2="254" y2="54" stroke="#F2A922" stroke-width="4"/>
        <g transform="translate(88,82) rotate(-14)">
          <path d="M0,26 L44,26 L56,16 L46,10 L26,12 L18,2 L0,8 Z" fill="#1746A2" stroke="#141B29" stroke-width="2"/>
          <rect x="0" y="26" width="56" height="6" rx="2" fill="#FAF2DF" stroke="#141B29" stroke-width="1.5"/>
          <line x1="22" y1="12" x2="32" y2="16" stroke="#FFFDF5" stroke-width="2"/>
        </g>
        <g transform="translate(174,80) rotate(10)">
          <path d="M0,26 L44,26 L56,16 L46,10 L26,12 L18,2 L0,8 Z" fill="#FFFDF5" stroke="#141B29" stroke-width="2"/>
          <rect x="0" y="26" width="56" height="6" rx="2" fill="#1746A2" stroke="#141B29" stroke-width="1.5"/>
          <line x1="22" y1="12" x2="32" y2="16" stroke="#1746A2" stroke-width="2"/>
        </g>
        <text x="115" y="162" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFDF5" text-anchor="middle">R · BLUE</text>
        <text x="205" y="162" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFDF5" text-anchor="middle">L · WHITE</text>
      `};if(e===5758||/photo-finish/i.test(t))return{caption:"EXHIBIT · SLIT-SCAN PHOTO-FINISH STRIP",bg:"#FAF2DF",svg:`
        <rect x="6" y="20" width="308" height="24" fill="#008B94" fill-opacity="0.24"/>
        <rect x="6" y="44" width="308" height="16" fill="#F2A922" fill-opacity="0.28"/>
        <rect x="6" y="60" width="308" height="18" fill="#E6397A" fill-opacity="0.18"/>
        <rect x="6" y="78" width="308" height="22" fill="#008B94" fill-opacity="0.16"/>
        <rect x="6" y="100" width="308" height="58" fill="#C94A38" fill-opacity="0.24"/>
        <line x1="168" y1="12" x2="168" y2="168" stroke="#D92B3A" stroke-width="3" stroke-dasharray="6,4"/>
        <g fill="#141B29">
          <ellipse cx="152" cy="86" rx="14" ry="26" transform="rotate(18 152 86)"/>
          <circle cx="164" cy="54" r="9"/>
          <path d="M148,104 L126,138 L138,142 L156,110 Z"/>
          <path d="M160,104 L182,134 L172,140 L152,110 Z"/>
        </g>
        <g fill="#6E3B23" opacity="0.85">
          <ellipse cx="104" cy="92" rx="12" ry="24" transform="rotate(14 104 92)"/>
          <circle cx="114" cy="62" r="8"/>
        </g>
      `};if(e===9815||/Queensland glass funnel|oozes one blob/i.test(t))return{caption:"EXHIBIT · EST. 1927 LABORATORY FUNNEL",bg:"#FAF2DF",svg:`
        <rect x="58" y="24" width="12" height="132" fill="#6E3B23"/>
        <rect x="44" y="148" width="232" height="12" rx="3" fill="#6E3B23"/>
        <rect x="58" y="54" width="76" height="8" fill="#D9A441"/>
        <polygon points="118,28 202,28 170,86 150,86" fill="#E3F2F3" fill-opacity="0.7" stroke="#008B94" stroke-width="2.5"/>
        <polygon points="124,34 196,34 168,84 152,84" fill="#1C1917"/>
        <rect x="153" y="84" width="14" height="28" fill="#E3F2F3" fill-opacity="0.7" stroke="#008B94" stroke-width="2"/>
        <path d="M156,84 L164,84 L164,108 Q168,122 160,126 Q152,122 156,108 Z" fill="#1C1917"/>
        <rect x="134" y="114" width="52" height="34" rx="4" fill="#E3F2F3" fill-opacity="0.55" stroke="#008B94" stroke-width="2"/>
        <ellipse cx="160" cy="142" rx="18" ry="4" fill="#1C1917"/>
      `};if(e===6759||/crumpled aluminum foil.*pitch-black/i.test(t))return{caption:"EXHIBIT · OPTICAL ABSORPTION COATING",bg:"#E8ECEF",svg:`
        <polygon points="48,30 272,26 286,146 38,152" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
        <polyline points="48,30 96,74 140,34 190,82 272,26" fill="none" stroke="#94A3B8" stroke-width="2"/>
        <polyline points="38,152 108,108 166,144 224,96 286,146" fill="none" stroke="#F8FAFC" stroke-width="2.5"/>
        <circle cx="160" cy="90" r="46" fill="#050505"/>
        <path d="M114,90 Q160,88 206,90" stroke="#111111" stroke-width="1"/>
      `};if(e===6967||/Walkman TPS-L2|TWO headphone sockets/i.test(t))return{caption:"EXHIBIT · 1979 PORTABLE CASSETTE BEZEL",bg:"#FAF2DF",svg:`
        <rect x="56" y="42" width="208" height="114" rx="10" fill="#1746A2" stroke="#141B29" stroke-width="3"/>
        <rect x="56" y="42" width="208" height="28" rx="6" fill="#D5DCE4" stroke="#141B29" stroke-width="2.5"/>
        <circle cx="104" cy="56" r="10" fill="#141B29" stroke="#F2A922" stroke-width="2.5"/>
        <circle cx="104" cy="56" r="4" fill="#F2A922"/>
        <circle cx="144" cy="56" r="10" fill="#141B29" stroke="#F2A922" stroke-width="2.5"/>
        <circle cx="144" cy="56" r="4" fill="#F2A922"/>
        <rect x="192" y="49" width="46" height="14" rx="4" fill="#FF6B35" stroke="#141B29" stroke-width="1.5"/>
        <rect x="86" y="88" width="148" height="52" rx="6" fill="#2A3441" stroke="#D5DCE4" stroke-width="2"/>
        <circle cx="126" cy="114" r="13" fill="#FAF2DF"/>
        <circle cx="194" cy="114" r="13" fill="#FAF2DF"/>
      `};if(e===8685||/Trompe|painted doorway/i.test(t))return{caption:"EXHIBIT · ILLUSIONIST ARCHWAY FRESCO",bg:"#F7EEDB",svg:`
        <rect x="92" y="22" width="136" height="140" fill="#6E3B23" stroke="#D9A441" stroke-width="4"/>
        <path d="M108,154 L108,68 A52,44 0 0,1 212,68 L212,154 Z" fill="#1746A2" fill-opacity="0.25" stroke="#D9A441" stroke-width="3"/>
        <polygon points="122,154 148,118 172,118 198,154" fill="#F2A922" fill-opacity="0.6"/>
        <polygon points="108,154 148,118 148,54 108,42" fill="#008B94" fill-opacity="0.35"/>
        <circle cx="198" cy="108" r="5" fill="#FFD166" stroke="#141B29" stroke-width="1.5"/>
      `};if(e===9637||/1918 Allied warship|zebra zigzags/i.test(t))return{caption:"EXHIBIT · 1918 NAVAL HULL PATTERN",bg:"#B8DCE0",svg:`
        <rect x="6" y="118" width="308" height="56" fill="#008B94"/>
        <g>
          <polygon points="36,118 76,84 268,84 290,104 252,126 48,126" fill="#FAF2DF" stroke="#141B29" stroke-width="2.5"/>
          <polygon points="56,126 92,84 124,84 86,126" fill="#141B29"/>
          <polygon points="130,126 164,84 198,84 162,126" fill="#1746A2"/>
          <polygon points="196,126 228,84 258,84 226,126" fill="#141B29"/>
          <rect x="112" y="54" width="24" height="30" fill="#141B29"/>
          <rect x="148" y="48" width="22" height="36" fill="#008B94"/>
          <rect x="180" y="58" width="34" height="26" fill="#FAF2DF" stroke="#141B29" stroke-width="2"/>
        </g>
      `};if(e===10019||/100-quintillion peng|1946 Hungarian/i.test(t))return{caption:"EXHIBIT · 1946 CENTRAL BANKNOTE",bg:"#E8DFCA",svg:`
        <rect x="34" y="34" width="252" height="112" rx="6" fill="#FAF2DF" stroke="#6E3B23" stroke-width="3"/>
        <rect x="44" y="44" width="232" height="92" fill="none" stroke="#008B94" stroke-width="2" stroke-dasharray="4,2"/>
        <circle cx="88" cy="90" r="26" fill="#F2A922" fill-opacity="0.35" stroke="#6E3B23" stroke-width="2"/>
        <text x="188" y="78" font-family="serif" font-size="18" font-weight="bold" fill="#141B29" text-anchor="middle">100,000,000</text>
        <text x="188" y="100" font-family="serif" font-size="14" font-weight="bold" fill="#D92B3A" text-anchor="middle">BILLION × BILLION</text>
        <text x="188" y="122" font-family="sans-serif" font-size="11" fill="#6E3B23" text-anchor="middle">BUDAPEST · 1946</text>
      `};if(e===10127||/4×4 sliding wood-tile|tiles 14 and 15/i.test(t)){const i=["1","2","3","4","5","6","7","8","9","10","11","12","13","15","14",""];let o='<rect x="88" y="18" width="144" height="144" rx="8" fill="#6E3B23" stroke="#D9A441" stroke-width="3"/>';return i.forEach((l,f)=>{const u=Math.floor(f/4),x=96+f%4*32,g=26+u*32;if(!l)return;const P=l==="14"||l==="15";o+=`<rect x="${x}" y="${g}" width="30" height="30" rx="4" fill="${P?"#FF6B35":"#FAF2DF"}" stroke="#141B29" stroke-width="1.5"/>`,o+=`<text x="${x+15}" y="${g+20}" font-family="sans-serif" font-size="13" font-weight="bold" fill="${P?"#FFFDF5":"#141B29"}" text-anchor="middle">${l}</text>`}),{caption:"EXHIBIT · 1880s WOOD SLIDING TRAY",bg:"#F7EEDB",svg:o}}if(e===10290||/LISTEN.*SILENT|Scramble the glowing marquee/i.test(t)){const i=["L","I","S","T","E","N"];let o="";return i.forEach((l,f)=>{const u=44+f*40;o+=`<rect x="${u}" y="58" width="34" height="44" rx="6" fill="#FFD166" stroke="#6E3B23" stroke-width="2.5"/>`,o+=`<text x="${u+17}" y="88" font-family="sans-serif" font-size="24" font-weight="bold" fill="#141B29" text-anchor="middle">${l}</text>`}),{caption:"EXHIBIT · MARQUEE LETTER TILES",bg:"#16202A",svg:`${o}<text x="160" y="132" font-family="sans-serif" font-size="13" font-weight="bold" fill="#00C4D4" text-anchor="middle">REARRANGE ALL SIX TILES</text>`}}if(e===11048||/Mouse's Tale|curves into the physical shape/i.test(t))return{caption:"EXHIBIT · SHAPED VERSE SPECIMEN",bg:"#FAF2DF",svg:`
        <rect x="64" y="18" width="192" height="144" rx="4" fill="#FFFDF5" stroke="#6E3B23" stroke-width="2"/>
        <path d="M120,36 Q190,48 130,72 Q86,90 156,112 Q204,126 142,148" fill="none" stroke="#141B29" stroke-width="6" stroke-dasharray="14,5,9,4" stroke-linecap="round"/>
      `};if(e===11059||/sunny prism splitting|SECOND prism upside down/i.test(t))return{caption:"EXHIBIT · TWIN PRISM OPTICS BENCH",bg:"#16202A",svg:`
        <line x1="20" y1="88" x2="96" y2="88" stroke="#FFFDF5" stroke-width="4"/>
        <polygon points="90,118 122,56 154,118" fill="#00C4D4" fill-opacity="0.35" stroke="#FAF2DF" stroke-width="2.5"/>
        <line x1="128" y1="74" x2="188" y2="62" stroke="#E6397A" stroke-width="3"/>
        <line x1="130" y1="84" x2="190" y2="84" stroke="#F2A922" stroke-width="3"/>
        <line x1="132" y1="94" x2="192" y2="106" stroke="#00C4D4" stroke-width="3"/>
        <polygon points="168,56 200,118 232,56" fill="#00C4D4" fill-opacity="0.35" stroke="#FAF2DF" stroke-width="2.5"/>
        <line x1="210" y1="88" x2="296" y2="88" stroke="#FFFDF5" stroke-width="4" stroke-dasharray="6,4"/>
        <text x="262" y="76" font-family="sans-serif" font-size="12" font-weight="bold" fill="#FFD166" text-anchor="middle">?</text>
      `};if(e===11079||/pH test strip|sour pickle|milky antacid/i.test(t))return{caption:"EXHIBIT · LITMUS TEST STRIPS",bg:"#FAF2DF",svg:`
        <rect x="78" y="92" width="54" height="58" rx="6" fill="#D4F0C8" stroke="#008B94" stroke-width="2.5"/>
        <rect x="96" y="34" width="18" height="74" rx="2" fill="#1746A2" stroke="#141B29" stroke-width="1.5"/>
        <rect x="96" y="84" width="18" height="24" fill="#D92B3A"/>
        <rect x="188" y="92" width="54" height="58" rx="6" fill="#E8EEF5" stroke="#008B94" stroke-width="2.5"/>
        <rect x="206" y="34" width="18" height="74" rx="2" fill="#D92B3A" stroke="#141B29" stroke-width="1.5"/>
        <rect x="206" y="84" width="18" height="24" fill="#1746A2"/>
        <text x="105" y="164" font-family="sans-serif" font-size="11" font-weight="bold" fill="#141B29" text-anchor="middle">BRINE</text>
        <text x="215" y="164" font-family="sans-serif" font-size="11" font-weight="bold" fill="#141B29" text-anchor="middle">ANTACID</text>
      `};if(e===11098||/rotary telephone.*finger stop/i.test(t)){let i="";for(let o=0;o<10;o++){const l=(-120+o*26)*(Math.PI/180),f=160+Math.cos(l)*40,u=92+Math.sin(l)*40;i+=`<circle cx="${f.toFixed(1)}" cy="${u.toFixed(1)}" r="8" fill="#141B29"/>`}return{caption:"EXHIBIT · ROTARY DIAL ASSEMBLY",bg:"#FAF2DF",svg:`
        <circle cx="160" cy="92" r="56" fill="#F2A922" stroke="#141B29" stroke-width="3"/>
        <circle cx="160" cy="92" r="22" fill="#FFFDF5" stroke="#141B29" stroke-width="2"/>
        ${i}
        <path d="M196,120 L216,136 L208,144 L188,128 Z" fill="#00C4D4" stroke="#141B29" stroke-width="2"/>
      `}}if(e===11110||/bowling ball resting on a stretched trampoline/i.test(t))return{caption:"EXHIBIT · CURVED GRID DEMONSTRATION",bg:"#16202A",svg:`
        <path d="M36,70 Q160,145 284,70" fill="none" stroke="#00C4D4" stroke-width="2"/>
        <path d="M50,90 Q160,165 270,90" fill="none" stroke="#00C4D4" stroke-width="2"/>
        <path d="M64,50 Q160,120 256,50" fill="none" stroke="#00C4D4" stroke-width="2"/>
        <line x1="90" y1="42" x2="120" y2="126" stroke="#00C4D4" stroke-width="1.5"/>
        <line x1="230" y1="42" x2="200" y2="126" stroke="#00C4D4" stroke-width="1.5"/>
        <circle cx="160" cy="96" r="22" fill="#FF6B35" stroke="#FFD166" stroke-width="2.5"/>
        <circle cx="212" cy="74" r="6" fill="#FFFDF5"/>
      `};if(e===11126||/green medical cross glowing above a European/i.test(t))return{caption:"EXHIBIT · EUROPEAN STREET SIGN",bg:"#16202A",svg:`
        <rect x="136" y="34" width="48" height="112" rx="6" fill="#16A34A" stroke="#FAF2DF" stroke-width="3"/>
        <rect x="104" y="66" width="112" height="48" rx="6" fill="#16A34A" stroke="#FAF2DF" stroke-width="3"/>
        <rect x="140" y="38" width="40" height="104" rx="4" fill="#22C55E"/>
        <rect x="108" y="70" width="104" height="40" rx="4" fill="#22C55E"/>
      `};if(e===11139||/striped red-and-white pole twirling/i.test(t))return{caption:"EXHIBIT · STRIPED STREET POLE",bg:"#FAF2DF",svg:`
        <circle cx="160" cy="30" r="12" fill="#D9A441" stroke="#141B29" stroke-width="2"/>
        <rect x="140" y="42" width="40" height="100" rx="6" fill="#FFFDF5" stroke="#141B29" stroke-width="2.5"/>
        <polygon points="140,56 180,44 180,62 140,74" fill="#D92B3A"/>
        <polygon points="140,86 180,74 180,92 140,104" fill="#1746A2"/>
        <polygon points="140,116 180,104 180,122 140,134" fill="#D92B3A"/>
        <circle cx="160" cy="150" r="10" fill="#D9A441" stroke="#141B29" stroke-width="2"/>
      `};if(e===11246||e===14581||/eye doctor chart|giant.*letter "E"/i.test(t))return{caption:"EXHIBIT · 1862 CLINICAL WALL CHART",bg:"#FAF2DF",svg:`
        <rect x="92" y="18" width="136" height="144" rx="4" fill="#FFFDF5" stroke="#141B29" stroke-width="2.5"/>
        <text x="160" y="64" font-family="serif" font-size="44" font-weight="bold" fill="#141B29" text-anchor="middle">E</text>
        <text x="160" y="92" font-family="serif" font-size="22" font-weight="bold" fill="#141B29" text-anchor="middle">F  P</text>
        <text x="160" y="114" font-family="serif" font-size="15" font-weight="bold" fill="#141B29" text-anchor="middle">T  O  Z</text>
        <line x1="112" y1="126" x2="208" y2="126" stroke="#16A34A" stroke-width="2.5"/>
        <text x="160" y="142" font-family="serif" font-size="11" font-weight="bold" fill="#141B29" text-anchor="middle">L P E D</text>
      `};if(e===11268||/seesaw balanced flat|100-pound parent/i.test(t))return{caption:"EXHIBIT · BALANCED FULCRUM BEAM",bg:"#FAF2DF",svg:`
        <polygon points="142,144 160,102 178,144" fill="#6E3B23" stroke="#141B29" stroke-width="2"/>
        <rect x="44" y="92" width="232" height="10" rx="3" fill="#F2A922" stroke="#141B29" stroke-width="2"/>
        <circle cx="106" cy="70" r="18" fill="#1746A2" stroke="#141B29" stroke-width="2"/>
        <text x="106" y="74" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFDF5" text-anchor="middle">100 lb</text>
        <circle cx="256" cy="78" r="12" fill="#FF6B35" stroke="#141B29" stroke-width="2"/>
        <text x="256" y="82" font-family="sans-serif" font-size="10" font-weight="bold" fill="#FFFDF5" text-anchor="middle">50</text>
      `};if(e===11324||e===14532||/little square "Save" button|Save Document/i.test(t))return{caption:"EXHIBIT · TOOLBAR ICON SPECIMEN",bg:"#FAF2DF",svg:`
        <polygon points="104,28 202,28 216,42 216,152 104,152" fill="#1746A2" stroke="#141B29" stroke-width="3"/>
        <rect x="128" y="28" width="60" height="40" fill="#D5DCE4" stroke="#141B29" stroke-width="2"/>
        <rect x="166" y="34" width="14" height="28" fill="#1746A2"/>
        <rect x="122" y="90" width="76" height="54" rx="4" fill="#FFFDF5" stroke="#141B29" stroke-width="2"/>
        <line x1="132" y1="108" x2="188" y2="108" stroke="#008B94" stroke-width="2"/>
        <line x1="132" y1="124" x2="188" y2="124" stroke="#008B94" stroke-width="2"/>
      `};if(e===11419||e===14468||/winged rod.*TWO snakes/i.test(t))return{caption:"EXHIBIT · WINGED STAFF EMBLEM",bg:"#FAF2DF",svg:`
        <rect x="156" y="36" width="8" height="114" rx="4" fill="#D9A441" stroke="#141B29" stroke-width="1.5"/>
        <circle cx="160" cy="34" r="9" fill="#D9A441" stroke="#141B29" stroke-width="1.5"/>
        <path d="M156,48 C118,26 88,36 86,58 C108,58 134,58 156,62" fill="#008B94" stroke="#141B29" stroke-width="2"/>
        <path d="M164,48 C202,26 232,36 234,58 C212,58 186,58 164,62" fill="#008B94" stroke="#141B29" stroke-width="2"/>
        <path d="M142,140 Q186,118 142,96 Q186,74 148,58" fill="none" stroke="#D92B3A" stroke-width="5" stroke-linecap="round"/>
        <path d="M178,140 Q134,118 178,96 Q134,74 172,58" fill="none" stroke="#1746A2" stroke-width="5" stroke-linecap="round"/>
      `};if(e===11473||/red, green, and blue phosphor stripes/i.test(t)){let i="";for(let o=0;o<6;o++){const l=44+o*39;i+=`<rect x="${l}" y="30" width="11" height="120" rx="4" fill="#EF4444"/>`,i+=`<rect x="${l+13}" y="30" width="11" height="120" rx="4" fill="#22C55E"/>`,i+=`<rect x="${l+26}" y="30" width="11" height="120" rx="4" fill="#3B82F6"/>`}return{caption:"EXHIBIT · CRT PHOSPHOR MACRO VIEW",bg:"#111315",svg:i}}if(e===11488||/AMBULANCE printed backward/i.test(t))return{caption:"EXHIBIT · EMERGENCY VEHICLE HOOD",bg:"#FAF2DF",svg:`
        <rect x="44" y="42" width="232" height="96" rx="12" fill="#FFFDF5" stroke="#D92B3A" stroke-width="4"/>
        <g transform="translate(320,0) scale(-1,1)">
          <text x="160" y="102" font-family="sans-serif" font-size="28" font-weight="bold" fill="#D92B3A" text-anchor="middle">AMBULANCE</text>
        </g>
      `};if(e===11565||/TWO razor-thin parallel slits/i.test(t))return{caption:"EXHIBIT · DOUBLE-SLIT INTERFERENCE PATTERN",bg:"#16202A",svg:`
        <rect x="94" y="24" width="10" height="50" fill="#94A3B8"/>
        <rect x="94" y="84" width="10" height="14" fill="#94A3B8"/>
        <rect x="94" y="108" width="10" height="50" fill="#94A3B8"/>
        <line x1="26" y1="90" x2="94" y2="90" stroke="#FF6B35" stroke-width="4"/>
        <rect x="234" y="24" width="14" height="134" fill="#1F2937" stroke="#FAF2DF" stroke-width="1.5"/>
        <rect x="234" y="34" width="14" height="12" fill="#FF6B35" opacity="0.5"/>
        <rect x="234" y="58" width="14" height="14" fill="#FF6B35" opacity="0.8"/>
        <rect x="234" y="82" width="14" height="16" fill="#FF6B35"/>
        <rect x="234" y="108" width="14" height="14" fill="#FF6B35" opacity="0.8"/>
        <rect x="234" y="134" width="14" height="12" fill="#FF6B35" opacity="0.5"/>
      `};if(e===11603||/Indian-head silhouette and bullseye rings/i.test(t))return{caption:"EXHIBIT · 1960s MONOSCOPE TEST CARD",bg:"#16202A",svg:`
        <circle cx="160" cy="90" r="68" fill="#FAF2DF" stroke="#141B29" stroke-width="3"/>
        <circle cx="160" cy="90" r="52" fill="none" stroke="#141B29" stroke-width="2"/>
        <circle cx="160" cy="90" r="32" fill="none" stroke="#141B29" stroke-width="2"/>
        <circle cx="160" cy="90" r="10" fill="#141B29"/>
        <line x1="80" y1="90" x2="240" y2="90" stroke="#141B29" stroke-width="2"/>
        <line x1="160" y1="16" x2="160" y2="164" stroke="#141B29" stroke-width="2"/>
        <rect x="34" y="42" width="38" height="96" fill="#008B94"/>
        <rect x="248" y="42" width="38" height="96" fill="#F2A922"/>
      `};if(e===11681||/green radar sweep rotating/i.test(t))return{caption:"EXHIBIT · CRT PHOSPHOR RADAR SCOPE",bg:"#0E2417",svg:`
        <circle cx="160" cy="90" r="68" fill="#102D1B" stroke="#D9A441" stroke-width="3"/>
        <circle cx="160" cy="90" r="46" fill="none" stroke="#22C55E" stroke-opacity="0.4" stroke-width="1.5"/>
        <circle cx="160" cy="90" r="24" fill="none" stroke="#22C55E" stroke-opacity="0.4" stroke-width="1.5"/>
        <path d="M160,90 L214,48 A68,68 0 0,1 226,98 Z" fill="#4ADE80" fill-opacity="0.35"/>
        <line x1="160" y1="90" x2="226" y2="98" stroke="#86EFAC" stroke-width="2.5"/>
        <circle cx="196" cy="68" r="5" fill="#86EFAC"/>
      `};if(e===12345||/red-hooded boy pedals a flying BMX/i.test(t))return{caption:"EXHIBIT · 1982 NIGHT SKY SILHOUETTE",bg:"#16202A",svg:`
        <circle cx="160" cy="86" r="60" fill="#FFF6E3"/>
        <circle cx="136" cy="118" r="14" fill="none" stroke="#141B29" stroke-width="4"/>
        <circle cx="188" cy="118" r="14" fill="none" stroke="#141B29" stroke-width="4"/>
        <path d="M136,118 L156,96 L184,96 L188,118 M156,96 L150,76 L168,76" fill="none" stroke="#141B29" stroke-width="4"/>
        <circle cx="152" cy="64" r="9" fill="#D92B3A"/>
        <rect x="180" y="84" width="16" height="14" fill="#141B29"/>
      `};if(e===13030||/red-white-and-blue MLB batter silhouette/i.test(t))return{caption:"EXHIBIT · 1968 BASEBALL LEAGUE EMBLEM",bg:"#FAF2DF",svg:`
        <rect x="64" y="42" width="192" height="96" rx="16" fill="#FAF2DF" stroke="#141B29" stroke-width="3"/>
        <path d="M70,48 L156,48 L156,132 L70,132 Z" fill="#1746A2"/>
        <path d="M164,48 L250,48 L250,132 L164,132 Z" fill="#D92B3A"/>
        <circle cx="158" cy="70" r="10" fill="#FFFDF5"/>
        <path d="M148,80 L172,82 L166,128 L142,128 Z" fill="#FFFDF5"/>
        <line x1="170" y1="78" x2="188" y2="54" stroke="#FFFDF5" stroke-width="5" stroke-linecap="round"/>
        <circle cx="110" cy="90" r="6" fill="#FFFDF5"/>
      `};if(e===13541||/copper-colored island silhouette.*olive branches/i.test(t))return{caption:"EXHIBIT · MEDITERRANEAN ISLAND BANNER",bg:"#FAF2DF",svg:`
        <rect x="60" y="34" width="200" height="112" fill="#FFFDF5" stroke="#141B29" stroke-width="2.5"/>
        <path d="M120,86 Q142,68 176,74 L208,60 L194,82 Q166,98 130,96 Z" fill="#D97724" stroke="#6E3B23" stroke-width="1.5"/>
        <path d="M114,110 Q138,128 160,124" fill="none" stroke="#4D7C0F" stroke-width="4" stroke-linecap="round"/>
        <path d="M206,110 Q182,128 160,124" fill="none" stroke="#4D7C0F" stroke-width="4" stroke-linecap="round"/>
      `};if(e===13730||/line-drawn cube stares off the screen/i.test(t))return{caption:"EXHIBIT · AMBIGUOUS WIREFRAME CUBE",bg:"#FAF2DF",svg:`
        <rect x="102" y="36" width="76" height="76" fill="none" stroke="#141B29" stroke-width="3"/>
        <rect x="142" y="68" width="76" height="76" fill="none" stroke="#1746A2" stroke-width="3"/>
        <line x1="102" y1="36" x2="142" y2="68" stroke="#141B29" stroke-width="2.5"/>
        <line x1="178" y1="36" x2="218" y2="68" stroke="#141B29" stroke-width="2.5"/>
        <line x1="102" y1="112" x2="142" y2="144" stroke="#141B29" stroke-width="2.5"/>
        <line x1="178" y1="112" x2="218" y2="144" stroke="#141B29" stroke-width="2.5"/>
      `};if(e===13806||/ceremonial vase.*two noses nearly touch/i.test(t))return{caption:"EXHIBIT · FIGURE-GROUND SILHOUETTE",bg:"#FAF2DF",svg:`
        <rect x="78" y="24" width="164" height="132" fill="#141B29" rx="6"/>
        <path d="M128,28 L192,28 C178,44 176,56 184,72 C170,84 168,94 182,110 C170,124 174,136 196,152 L124,152 C146,136 150,124 138,110 C152,94 150,84 136,72 C144,56 142,44 128,28 Z" fill="#FAF2DF"/>
      `};if(e===14290||/white three-dot curved fan icon/i.test(t))return{caption:"EXHIBIT · WIRELESS ICON PLATE",bg:"#1746A2",svg:`
        <path d="M84,74 A106,106 0 0,1 236,74" fill="none" stroke="#FFFDF5" stroke-width="11" stroke-linecap="round"/>
        <path d="M108,98 A72,72 0 0,1 212,98" fill="none" stroke="#FFFDF5" stroke-width="11" stroke-linecap="round"/>
        <path d="M132,120 A40,40 0 0,1 188,120" fill="none" stroke="#FFFDF5" stroke-width="11" stroke-linecap="round"/>
        <circle cx="160" cy="142" r="10" fill="#FFD166"/>
      `};if(e===14323||/diamond hazard placard divided into blue, red, yellow/i.test(t))return{caption:"EXHIBIT · 4-QUADRANT LAB PLACARD",bg:"#FAF2DF",svg:`
        <g transform="translate(160,90) rotate(45)">
          <rect x="-46" y="-46" width="46" height="46" fill="#1746A2" stroke="#141B29" stroke-width="2"/>
          <rect x="0" y="-46" width="46" height="46" fill="#D92B3A" stroke="#141B29" stroke-width="2"/>
          <rect x="-46" y="0" width="46" height="46" fill="#FFFDF5" stroke="#141B29" stroke-width="2"/>
          <rect x="0" y="0" width="46" height="46" fill="#FFD166" stroke="#141B29" stroke-width="2"/>
        </g>
        <text x="160" y="60" font-family="sans-serif" font-size="16" font-weight="bold" fill="#FFFDF5" text-anchor="middle">3</text>
        <text x="128" y="96" font-family="sans-serif" font-size="16" font-weight="bold" fill="#FFFDF5" text-anchor="middle">2</text>
        <text x="192" y="96" font-family="sans-serif" font-size="16" font-weight="bold" fill="#141B29" text-anchor="middle">1</text>
      `};if(e===14340||/ECG monitor drawing spiky peaks labeled P, Q, R, S/i.test(t))return{caption:"EXHIBIT · CLINICAL TRACE MONITOR",bg:"#102A24",svg:`
        <polyline points="20,104 68,104 78,94 88,104 102,104 110,118 122,36 134,132 144,104 166,104 180,88 194,104 244,104 254,94 264,104 300,104" fill="none" stroke="#4ADE80" stroke-width="3.5" stroke-linejoin="round"/>
        <text x="78" y="84" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FAF2DF" text-anchor="middle">P</text>
        <text x="122" y="28" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFD166" text-anchor="middle">R</text>
        <text x="136" y="148" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FAF2DF" text-anchor="middle">S</text>
        <text x="180" y="78" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FAF2DF" text-anchor="middle">T</text>
      `};if(e===14387||/multicolored dots hiding the secret number "74"/i.test(t)){const i=[[130,56,"#E6397A"],[148,56,"#E6397A"],[162,56,"#E6397A"],[152,74,"#FF6B35"],[144,92,"#E6397A"],[138,112,"#FF6B35"],[182,58,"#E6397A"],[178,76,"#FF6B35"],[176,92,"#E6397A"],[194,92,"#FF6B35"],[196,72,"#E6397A"],[196,112,"#FF6B35"],[104,72,"#4D7C0F"],[114,108,"#65A30D"],[164,126,"#4D7C0F"],[216,86,"#65A30D"],[120,42,"#84CC16"],[208,118,"#4D7C0F"]];let o='<circle cx="160" cy="90" r="64" fill="#FAF2DF" stroke="#6E3B23" stroke-width="2.5"/>';for(const[l,f,u]of i)o+=`<circle cx="${l}" cy="${f}" r="7" fill="${u}"/>`;return{caption:"EXHIBIT · DOTTED PLATE SCREEN",bg:"#E7E5E4",svg:o}}if(e===14496||/circular power symbol—a vertical line piercing/i.test(t))return{caption:"EXHIBIT · CHASSIS SWITCH SYMBOL",bg:"#16202A",svg:`
        <path d="M126,56 A52,52 0 1,0 194,56" fill="none" stroke="#00C4D4" stroke-width="11" stroke-linecap="round"/>
        <line x1="160" y1="30" x2="160" y2="88" stroke="#FFD166" stroke-width="11" stroke-linecap="round"/>
      `};if(e===14641||/three-pronged USB logo ending in a circle, a triangle/i.test(t))return{caption:"EXHIBIT · CONNECTOR SCHEMATIC ICON",bg:"#FAF2DF",svg:`
        <line x1="68" y1="90" x2="236" y2="90" stroke="#141B29" stroke-width="6"/>
        <circle cx="72" cy="90" r="12" fill="#1746A2"/>
        <polygon points="248,90 228,78 228,102" fill="#141B29"/>
        <path d="M116,90 L142,56 L176,56" fill="none" stroke="#141B29" stroke-width="5"/>
        <circle cx="182" cy="56" r="10" fill="#FF6B35"/>
        <path d="M140,90 L166,124 L198,124" fill="none" stroke="#141B29" stroke-width="5"/>
        <rect x="196" y="114" width="18" height="18" fill="#008B94"/>
      `};if(e===14644||/2019 glowing amber doughnut photo/i.test(t))return{caption:"EXHIBIT · RADIO TELESCOPE RECONSTRUCTION",bg:"#110C09",svg:`
        <circle cx="160" cy="90" r="56" fill="#FF6B35" fill-opacity="0.45"/>
        <circle cx="160" cy="90" r="44" fill="#F2A922" fill-opacity="0.85"/>
        <circle cx="160" cy="96" r="38" fill="#FFD166" fill-opacity="0.7"/>
        <circle cx="160" cy="90" r="24" fill="#050505"/>
      `};if(e===14691||/1953 X-ray "Photo 51"/i.test(t))return{caption:"EXHIBIT · 1953 X-RAY DIFFRACTION FILM",bg:"#16202A",svg:`
        <circle cx="160" cy="90" r="64" fill="#E2E8F0" stroke="#141B29" stroke-width="4"/>
        <line x1="118" y1="48" x2="202" y2="132" stroke="#334155" stroke-width="5" stroke-dasharray="8,8"/>
        <line x1="202" y1="48" x2="118" y2="132" stroke="#334155" stroke-width="5" stroke-dasharray="8,8"/>
        <circle cx="160" cy="90" r="10" fill="#FFFDF5" stroke="#334155" stroke-width="2"/>
      `};if(e===14752||/oscilloscope screen tracing glowing green pretzel/i.test(t))return{caption:"EXHIBIT · HARMONIC OSCILLOSCOPE TRACE",bg:"#0E2417",svg:`
        <rect x="64" y="24" width="192" height="132" rx="12" fill="#102D1B" stroke="#D9A441" stroke-width="3"/>
        <path d="M96,90 C96,44 160,44 160,90 C160,136 224,136 224,90 C224,44 160,44 160,90 C160,136 96,136 96,90 Z" fill="none" stroke="#4ADE80" stroke-width="4"/>
      `};if(e===14839||/six-sided organic hexagon ring drawn with a crisp inner circle/i.test(t))return{caption:"EXHIBIT · AROMATIC RING STRUCTURE",bg:"#FAF2DF",svg:`
        <polygon points="160,34 208,62 208,118 160,146 112,118 112,62" fill="#FFFDF5" stroke="#141B29" stroke-width="4"/>
        <circle cx="160" cy="90" r="30" fill="none" stroke="#008B94" stroke-width="4"/>
      `};if(e===15207||/Starry Night.*flame-shaped silhouette/i.test(t))return{caption:"EXHIBIT · 1889 NIGHT CANVAS LEFT EDGE",bg:"#1746A2",svg:`
        <circle cx="236" cy="54" r="22" fill="#FFD166"/>
        <path d="M126,72 Q166,46 206,72 Q166,94 126,72" fill="none" stroke="#93C5FD" stroke-width="5"/>
        <path d="M62,168 L74,76 Q82,30 92,48 Q104,76 112,168 Z" fill="#1F2937" stroke="#141B29" stroke-width="2"/>
        <path d="M74,168 L84,56" stroke="#374151" stroke-width="3"/>
      `};if(e===15216||/Supermarine Spitfire.*silhouette/i.test(t))return{caption:"EXHIBIT · TOP-DOWN AIRFRAME PLANFORM",bg:"#B8DCE0",svg:`
        <ellipse cx="160" cy="86" rx="108" ry="26" fill="#4D7C0F" stroke="#141B29" stroke-width="2.5"/>
        <rect x="148" y="34" width="24" height="106" rx="10" fill="#65A30D" stroke="#141B29" stroke-width="2"/>
        <ellipse cx="160" cy="134" rx="34" ry="10" fill="#4D7C0F" stroke="#141B29" stroke-width="2"/>
        <circle cx="92" cy="86" r="10" fill="#1746A2" stroke="#FFFDF5" stroke-width="3"/>
        <circle cx="228" cy="86" r="10" fill="#1746A2" stroke="#FFFDF5" stroke-width="3"/>
      `};if(e===15961||e===16898||/Marilyn Monroe|subway grate erupts/i.test(t))return{caption:"EXHIBIT · 1954 LEXINGTON AVE GRATE",bg:"#16202A",svg:`
        <rect x="90" y="144" width="140" height="14" fill="#64748B" stroke="#141B29" stroke-width="2"/>
        <line x1="108" y1="144" x2="108" y2="158" stroke="#141B29" stroke-width="2"/>
        <line x1="160" y1="144" x2="160" y2="158" stroke="#141B29" stroke-width="2"/>
        <line x1="212" y1="144" x2="212" y2="158" stroke="#141B29" stroke-width="2"/>
        <path d="M138,70 L182,70 L214,124 Q160,136 106,124 Z" fill="#FFFDF5" stroke="#CBD5E1" stroke-width="2"/>
        <circle cx="160" cy="48" r="13" fill="#FFD166"/>
        <line x1="148" y1="124" x2="144" y2="144" stroke="#FDBA74" stroke-width="6"/>
        <line x1="172" y1="124" x2="176" y2="144" stroke="#FDBA74" stroke-width="6"/>
      `};if(e===16238||/compass rose.*North points straight up/i.test(t))return{caption:"EXHIBIT · CARTOGRAPHER COMPASS ROSE",bg:"#FAF2DF",svg:`
        <circle cx="160" cy="90" r="56" fill="#FFFDF5" stroke="#6E3B23" stroke-width="3"/>
        <polygon points="160,26 170,78 224,90 170,102 160,154 150,102 96,90 150,78" fill="#F2A922" stroke="#141B29" stroke-width="2"/>
        <text x="160" y="20" font-family="serif" font-size="13" font-weight="bold" fill="#D92B3A" text-anchor="middle">N</text>
        <text x="160" y="170" font-family="serif" font-size="13" font-weight="bold" fill="#141B29" text-anchor="middle">S</text>
        <text x="82" y="95" font-family="serif" font-size="13" font-weight="bold" fill="#141B29" text-anchor="middle">W</text>
        <text x="238" y="95" font-family="serif" font-size="14" font-weight="bold" fill="#008B94" text-anchor="middle">?</text>
      `};if(e===16250||/casino die sitting flat with 6 pips/i.test(t))return{caption:"EXHIBIT · STANDARD CASINO DIE",bg:"#166534",svg:`
        <rect x="114" y="44" width="92" height="92" rx="14" fill="#FFFDF5" stroke="#141B29" stroke-width="3"/>
        <circle cx="140" cy="66" r="7" fill="#141B29"/>
        <circle cx="140" cy="90" r="7" fill="#141B29"/>
        <circle cx="140" cy="114" r="7" fill="#141B29"/>
        <circle cx="180" cy="66" r="7" fill="#141B29"/>
        <circle cx="180" cy="90" r="7" fill="#141B29"/>
        <circle cx="180" cy="114" r="7" fill="#141B29"/>
      `};if(e===16278||/overlapping on a chalkboard.*Felines/i.test(t))return{caption:"EXHIBIT · CHALKBOARD VENN DIAGRAM",bg:"#1E3A2F",svg:`
        <circle cx="128" cy="90" r="52" fill="#00C4D4" fill-opacity="0.22" stroke="#FFFDF5" stroke-width="3"/>
        <circle cx="192" cy="90" r="52" fill="#F2A922" fill-opacity="0.22" stroke="#FFFDF5" stroke-width="3"/>
        <text x="102" y="94" font-family="sans-serif" font-size="12" font-weight="bold" fill="#FFFDF5" text-anchor="middle">FELINES</text>
        <text x="218" y="94" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFDF5" text-anchor="middle">BLACK PETS</text>
        <text x="160" y="95" font-family="sans-serif" font-size="16" font-weight="bold" fill="#FFD166" text-anchor="middle">?</text>
      `};if(e===16288||/iron skillet pointing west.*northern Texas/i.test(t))return{caption:"EXHIBIT · PLAINS STATE SILHOUETTE",bg:"#FAF2DF",svg:`
        <path d="M58,64 L254,64 L258,118 Q210,126 146,112 L134,82 L58,82 Z" fill="#FF6B35" stroke="#141B29" stroke-width="3"/>
        <rect x="86" y="122" width="174" height="30" fill="#D9A441" fill-opacity="0.35" stroke="#6E3B23" stroke-width="1.5" stroke-dasharray="4,3"/>
        <text x="174" y="142" font-family="sans-serif" font-size="11" font-weight="bold" fill="#6E3B23" text-anchor="middle">TEXAS BORDER</text>
      `};if(e===16313||/green-and-white.*scarlet red dragon/i.test(t))return{caption:"EXHIBIT · CELTIC NATIONAL BANNER",bg:"#FAF2DF",svg:`
        <rect x="60" y="34" width="200" height="56" fill="#FFFDF5" stroke="#141B29" stroke-width="2"/>
        <rect x="60" y="90" width="200" height="56" fill="#16A34A" stroke="#141B29" stroke-width="2"/>
        <path d="M112,112 C112,84 134,64 160,72 L182,56 L174,80 C196,82 210,96 204,116 L180,104 L164,122 L144,108 L124,124 Z" fill="#D92B3A" stroke="#141B29" stroke-width="2"/>
      `};if(e===16372||/Egyptian hieroglyph shaped like a cross topped with an oval/i.test(t))return{caption:"EXHIBIT · TEMPLE RELIEF HIEROGLYPH",bg:"#F2D06B",svg:`
        <ellipse cx="160" cy="54" rx="22" ry="28" fill="none" stroke="#6E3B23" stroke-width="10"/>
        <line x1="112" y1="90" x2="208" y2="90" stroke="#6E3B23" stroke-width="12" stroke-linecap="round"/>
        <line x1="160" y1="80" x2="160" y2="152" stroke="#6E3B23" stroke-width="12" stroke-linecap="round"/>
      `};if(e===16439||/interlocking colored rings.*Olympic/i.test(t))return{caption:"EXHIBIT · INTERNATIONAL GAMES BANNER",bg:"#FFFDF5",svg:`
        <circle cx="102" cy="78" r="24" fill="none" stroke="#1746A2" stroke-width="5"/>
        <circle cx="160" cy="78" r="24" fill="none" stroke="#141B29" stroke-width="5"/>
        <circle cx="218" cy="78" r="24" fill="none" stroke="#D92B3A" stroke-width="5"/>
        <circle cx="131" cy="102" r="24" fill="none" stroke="#F2A922" stroke-width="5"/>
        <circle cx="189" cy="102" r="24" fill="none" stroke="#16A34A" stroke-width="5"/>
      `};if(e===16519||/crimson vertical bars.*1965/i.test(t))return{caption:"EXHIBIT · 1965 NATIONAL BANNER",bg:"#FAF2DF",svg:`
        <rect x="52" y="34" width="54" height="112" fill="#D92B3A"/>
        <rect x="106" y="34" width="108" height="112" fill="#FFFDF5"/>
        <rect x="214" y="34" width="54" height="112" fill="#D92B3A"/>
        <polygon points="160,52 170,74 190,70 182,90 198,100 176,108 178,122 162,116 162,130 158,130 158,116 142,122 144,108 122,100 138,90 130,70 150,74" fill="#D92B3A"/>
      `};if(e===16557||/1970 Telstar.*World Cup ball/i.test(t))return{caption:"EXHIBIT · 1970 TOURNAMENT MATCH BALL",bg:"#FAF2DF",svg:`
        <circle cx="160" cy="90" r="56" fill="#FFFDF5" stroke="#141B29" stroke-width="3"/>
        <polygon points="160,68 182,84 174,110 146,110 138,84" fill="#141B29"/>
        <polygon points="160,34 178,44 170,56 150,56 142,44" fill="#141B29"/>
        <polygon points="108,82 122,74 128,92 116,104 106,96" fill="#141B29"/>
        <polygon points="212,82 198,74 192,92 204,104 214,96" fill="#141B29"/>
        <line x1="160" y1="68" x2="160" y2="56" stroke="#141B29" stroke-width="2"/>
        <line x1="138" y1="84" x2="124" y2="86" stroke="#141B29" stroke-width="2"/>
        <line x1="182" y1="84" x2="196" y2="86" stroke="#141B29" stroke-width="2"/>
      `};if(e===16607||/three-towered temple silhouette/i.test(t))return{caption:"EXHIBIT · SOUTHEAST ASIAN FLAG",bg:"#FAF2DF",svg:`
        <rect x="52" y="34" width="216" height="28" fill="#1746A2"/>
        <rect x="52" y="62" width="216" height="56" fill="#D92B3A"/>
        <rect x="52" y="118" width="216" height="28" fill="#1746A2"/>
        <path d="M126,112 L194,112 L194,96 L182,96 L176,74 L170,96 L164,96 L160,64 L156,96 L150,96 L144,74 L138,96 L126,96 Z" fill="#FFFDF5"/>
      `};if(e===16639||/diagonal X-cross.*sky-blue banner/i.test(t))return{caption:"EXHIBIT · NORTHERN SALTIRE BANNER",bg:"#FAF2DF",svg:`
        <rect x="52" y="34" width="216" height="112" fill="#0072CE" stroke="#141B29" stroke-width="2"/>
        <line x1="56" y1="38" x2="264" y2="142" stroke="#FFFDF5" stroke-width="18"/>
        <line x1="264" y1="38" x2="56" y2="142" stroke="#FFFDF5" stroke-width="18"/>
      `};if(e===16702||/topographic trail map.*tightly packed/i.test(t))return{caption:"EXHIBIT · TOPOGRAPHIC CONTOUR PLATE",bg:"#FAF2DF",svg:`
        <ellipse cx="160" cy="90" rx="116" ry="62" fill="none" stroke="#9A5B25" stroke-width="2"/>
        <ellipse cx="164" cy="90" rx="92" ry="54" fill="none" stroke="#9A5B25" stroke-width="2"/>
        <ellipse cx="176" cy="90" rx="70" ry="44" fill="none" stroke="#9A5B25" stroke-width="2"/>
        <ellipse cx="192" cy="90" rx="48" ry="34" fill="none" stroke="#D92B3A" stroke-width="2.5"/>
        <ellipse cx="204" cy="90" rx="34" ry="26" fill="none" stroke="#D92B3A" stroke-width="2.5"/>
        <ellipse cx="212" cy="90" rx="22" ry="18" fill="none" stroke="#D92B3A" stroke-width="2.5"/>
      `};if(e===16947||/green cylinder casts soft shadow.*square B/i.test(t))return{caption:"EXHIBIT · CHECKERBOARD SHADOW ILLUSION",bg:"#FAF2DF",svg:`
        <rect x="86" y="30" width="36" height="30" fill="#6B7280"/>
        <rect x="122" y="30" width="36" height="30" fill="#D1D5DB"/>
        <rect x="158" y="30" width="36" height="30" fill="#6B7280"/>
        <rect x="194" y="30" width="36" height="30" fill="#D1D5DB"/>
        <rect x="86" y="60" width="36" height="30" fill="#D1D5DB"/>
        <rect x="122" y="60" width="36" height="30" fill="#6B7280"/>
        <rect x="158" y="60" width="36" height="30" fill="#D1D5DB"/>
        <rect x="194" y="60" width="36" height="30" fill="#6B7280"/>
        <rect x="86" y="90" width="36" height="30" fill="#6B7280"/>
        <rect x="122" y="90" width="36" height="30" fill="#9CA3AF"/>
        <rect x="158" y="90" width="36" height="30" fill="#6B7280"/>
        <rect x="194" y="90" width="36" height="30" fill="#D1D5DB"/>
        <rect x="186" y="24" width="32" height="58" rx="6" fill="#16A34A" stroke="#141B29" stroke-width="2"/>
        <text x="140" y="50" font-family="sans-serif" font-size="13" font-weight="bold" fill="#141B29" text-anchor="middle">A</text>
        <text x="140" y="110" font-family="sans-serif" font-size="13" font-weight="bold" fill="#FFFDF5" text-anchor="middle">B</text>
      `};if(e===17045||/orange center dots.*tiny blue dots/i.test(t)){let i='<circle cx="98" cy="90" r="15" fill="#FF6B35"/>';for(let o=0;o<6;o++){const l=o*Math.PI/3;i+=`<circle cx="${(98+Math.cos(l)*44).toFixed(1)}" cy="${(90+Math.sin(l)*44).toFixed(1)}" r="20" fill="#1746A2"/>`}i+='<circle cx="222" cy="90" r="15" fill="#FF6B35"/>';for(let o=0;o<8;o++){const l=o*Math.PI/4;i+=`<circle cx="${(222+Math.cos(l)*28).toFixed(1)}" cy="${(90+Math.sin(l)*28).toFixed(1)}" r="7" fill="#1746A2"/>`}return{caption:"EXHIBIT · RELATIVE SIZE ILLUSION",bg:"#FAF2DF",svg:i}}if(e===17062||/1915 Postcard.*feathered hat/i.test(t))return{caption:"EXHIBIT · 1915 AMBIGUOUS POSTCARD",bg:"#FAF2DF",svg:`
        <rect x="92" y="22" width="136" height="136" rx="8" fill="#FFFDF5" stroke="#6E3B23" stroke-width="3"/>
        <path d="M126,136 C128,104 140,86 164,76 C188,68 198,84 186,106 C174,124 166,136 166,136 Z" fill="#141B29"/>
        <path d="M138,68 C144,44 176,38 196,52 C178,56 166,68 138,68 Z" fill="#E6397A"/>
        <circle cx="164" cy="76" r="16" fill="#FDE68A"/>
      `};if(e===17240||/zig-zag staircase.*looking down atop steps/i.test(t))return{caption:"EXHIBIT · REVERSIBLE LINE STAIRCASE",bg:"#FFFDF5",svg:`
        <polygon points="74,40 164,40 246,120 246,142 198,142 198,118 160,118 160,94 122,94 122,70 74,70" fill="#E2E8F0" stroke="#141B29" stroke-width="3"/>
        <polyline points="74,40 122,40 122,70 160,70 160,94 198,94 198,118 246,118" fill="none" stroke="#141B29" stroke-width="3"/>
      `};if(e===17301||/flat gray bars look bright along one edge/i.test(t)){const i=["#E5E7EB","#CBD5E1","#94A3B8","#64748B","#475569"];let o="";return i.forEach((l,f)=>{o+=`<rect x="${40+f*48}" y="30" width="48" height="120" fill="${l}"/>`}),{caption:"EXHIBIT · UNIFORM GRAY BANDS",bg:"#16202A",svg:o}}if(e===17344||/black-and-white patterned top.*rings of red/i.test(t))return{caption:"EXHIBIT · ROTATING OPTICAL DISC",bg:"#FAF2DF",svg:`
        <circle cx="160" cy="90" r="62" fill="#FFFDF5" stroke="#141B29" stroke-width="3"/>
        <path d="M160,28 A62,62 0 0,0 160,152 Z" fill="#141B29"/>
        <path d="M174,64 A28,28 0 0,1 184,104" fill="none" stroke="#141B29" stroke-width="5"/>
        <path d="M182,52 A42,42 0 0,1 198,114" fill="none" stroke="#141B29" stroke-width="5"/>
        <path d="M170,40 A54,54 0 0,1 212,96" fill="none" stroke="#141B29" stroke-width="5"/>
      `};if(e===17460||/twelve fuzzy pink circles.*emerald-green/i.test(t)){let i='<line x1="154" y1="90" x2="166" y2="90" stroke="#141B29" stroke-width="2"/><line x1="160" y1="84" x2="160" y2="96" stroke="#141B29" stroke-width="2"/>';for(let o=0;o<12;o++){if(o===2)continue;const l=o*Math.PI/6;i+=`<circle cx="${(160+Math.cos(l)*56).toFixed(1)}" cy="${(90+Math.sin(l)*56).toFixed(1)}" r="9" fill="#F472B6" fill-opacity="0.78"/>`}return{caption:"EXHIBIT · 12-POINT FIXATION RING",bg:"#E5E7EB",svg:i}}if(e===17498||/1966 Orbit Frame.*Buzz Aldrin.*gold visor/i.test(t))return{caption:"EXHIBIT · 1966 ORBITAL EVA FRAME",bg:"#090D12",svg:`
        <path d="M40,154 Q160,118 280,154 L280,174 L40,174 Z" fill="#008B94"/>
        <circle cx="160" cy="84" r="46" fill="#FFFDF5" stroke="#94A3B8" stroke-width="4"/>
        <ellipse cx="160" cy="84" rx="34" ry="26" fill="#F2A922" stroke="#6E3B23" stroke-width="2"/>
        <path d="M134,94 Q160,82 186,94" fill="none" stroke="#00C4D4" stroke-width="4"/>
      `};if(e===17502||/Tiny white crosses.*matrix swell outward/i.test(t)){let i="";for(let o=0;o<5;o++)for(let l=0;l<7;l++){const f=62+l*28,u=30+o*24,d=(o+l)%2===0;i+=`<rect x="${f}" y="${u}" width="28" height="24" fill="${d?"#141B29":"#FFFDF5"}"/>`,o>0&&l>0&&o<4&&l<6&&(i+=`<line x1="${f-4}" y1="${u}" x2="${f+4}" y2="${u}" stroke="#00C4D4" stroke-width="2"/>`,i+=`<line x1="${f}" y1="${u-4}" x2="${f}" y2="${u+4}" stroke="#00C4D4" stroke-width="2"/>`)}return{caption:"EXHIBIT · CORNER-CROSS MATRIX PLATE",bg:"#FAF2DF",svg:i}}return/^Picture This|^Picture (a|an|the|two|three|four)|^Monitor (Wireframe|Silhouette)|Look closely|Stare |Spot the|Examine /i.test(t)?/Pac-Man|pizza/i.test(t)?{caption:"EXHIBIT · 1980 ARCADE SILHOUETTE",bg:"#16202A",svg:`
          <path d="M160,90 L212,60 A60,60 0 1,0 212,120 Z" fill="#FFD166" stroke="#141B29" stroke-width="3"/>
          <circle cx="232" cy="90" r="8" fill="#FFFDF5"/>
          <circle cx="264" cy="90" r="8" fill="#FFFDF5"/>
        `}:/Matterhorn|Toblerone/i.test(t)?{caption:"EXHIBIT · ALPINE PEAK SILHOUETTE",bg:"#FAF2DF",svg:`
          <polygon points="74,148 166,28 246,148" fill="#6E3B23" stroke="#141B29" stroke-width="2.5"/>
          <polygon points="140,68 166,28 192,72 174,82 160,66" fill="#FFFDF5"/>
        `}:/Saturn V|Launch Pad/i.test(t)?{caption:"EXHIBIT · 1969 PAD 39A TELEMETRY",bg:"#1746A2",svg:`
          <ellipse cx="160" cy="144" rx="76" ry="18" fill="#FF6B35" fill-opacity="0.85"/>
          <rect x="146" y="34" width="28" height="96" fill="#FFFDF5" stroke="#141B29" stroke-width="2"/>
          <rect x="146" y="96" width="28" height="24" fill="#141B29"/>
          <polygon points="146,34 160,16 174,34" fill="#FFFDF5" stroke="#141B29" stroke-width="2"/>
        `}:/flag|banner|stripes|canton/i.test(t)?{caption:"EXHIBIT · VEXILLOLOGY MONITOR PLATE",bg:"#FAF2DF",svg:`
          <rect x="64" y="36" width="192" height="108" fill="#1746A2" stroke="#141B29" stroke-width="3"/>
          <rect x="64" y="72" width="192" height="36" fill="#FFFDF5"/>
          <rect x="64" y="108" width="192" height="36" fill="#D92B3A"/>
          <circle cx="160" cy="90" r="14" fill="#F2A922"/>
        `}:/galaxy|Einstein|black hole|solar|orbit|sun|prism|rainbow|laser|x-ray|oscilloscope|radar/i.test(t)?{caption:"EXHIBIT · STUDIO OPTICS & TELEMETRY",bg:"#16202A",svg:`
          <circle cx="160" cy="90" r="52" fill="none" stroke="#00C4D4" stroke-width="2.5" stroke-dasharray="6,4"/>
          <circle cx="160" cy="90" r="26" fill="#F2A922" fill-opacity="0.35" stroke="#FFD166" stroke-width="2.5"/>
          <circle cx="160" cy="38" r="6" fill="#FFFDF5"/>
          <circle cx="212" cy="90" r="6" fill="#FF6B35"/>
          <circle cx="160" cy="142" r="6" fill="#FFFDF5"/>
          <circle cx="108" cy="90" r="6" fill="#FF6B35"/>
        `}:/test tube|flask|funnel|centrifuge|pH|crystal|lava lamp|rainbow sheen|chromatography/i.test(t)?{caption:"EXHIBIT · STUDIO CHEMISTRY PLATE",bg:"#FAF2DF",svg:`
          <polygon points="134,34 186,34 210,142 110,142" fill="#E0F2FE" stroke="#008B94" stroke-width="3"/>
          <polygon points="122,98 198,98 206,138 114,138" fill="#E6397A" fill-opacity="0.75"/>
          <circle cx="150" cy="116" r="6" fill="#FFFDF5"/>
          <circle cx="172" cy="124" r="4" fill="#FFFDF5"/>
        `}:/painting|canvas|vase|crown|mask|hieroglyph|statue|scroll|temple|silhouette|monument/i.test(t)?{caption:"EXHIBIT · FINE ARTS & ARCHIVE FRAME",bg:"#FAF2DF",svg:`
          <rect x="64" y="24" width="192" height="132" rx="6" fill="#6E3B23" stroke="#D9A441" stroke-width="4"/>
          <rect x="78" y="38" width="164" height="104" fill="#FFFDF5"/>
          <circle cx="122" cy="72" r="18" fill="#F2A922"/>
          <polygon points="92,138 156,74 226,138" fill="#008B94"/>
          <polygon points="146,138 192,90 234,138" fill="#FF6B35" fill-opacity="0.85"/>
        `}:/dish|soup|flatbread|coffee|churros|bento|corn|macaron|chef|toque/i.test(t)?{caption:"EXHIBIT · TEST KITCHEN CLOSE-UP",bg:"#FAF2DF",svg:`
          <circle cx="160" cy="90" r="58" fill="#FFFDF5" stroke="#D9A441" stroke-width="4"/>
          <circle cx="160" cy="90" r="42" fill="#FF6B35" fill-opacity="0.22" stroke="#008B94" stroke-width="2" stroke-dasharray="5,4"/>
          <circle cx="144" cy="82" r="10" fill="#F2A922"/>
          <circle cx="176" cy="86" r="11" fill="#16A34A"/>
          <circle cx="160" cy="108" r="9" fill="#D92B3A"/>
        `}:{caption:"EXHIBIT · STUDIO VISUAL SPOTLIGHT",bg:"#FAF2DF",svg:`
        <rect x="44" y="26" width="232" height="128" rx="10" fill="#FFFDF5" stroke="#008B94" stroke-width="3"/>
        <circle cx="160" cy="90" r="38" fill="#F2A922" fill-opacity="0.28" stroke="#D9A441" stroke-width="3"/>
        <circle cx="160" cy="90" r="16" fill="#008B94"/>
        <line x1="160" y1="36" x2="160" y2="54" stroke="#6E3B23" stroke-width="3"/>
        <line x1="160" y1="126" x2="160" y2="144" stroke="#6E3B23" stroke-width="3"/>
        <line x1="106" y1="90" x2="124" y2="90" stroke="#6E3B23" stroke-width="3"/>
        <line x1="196" y1="90" x2="214" y2="90" stroke="#6E3B23" stroke-width="3"/>
      `}:null}function Bi(s){const e=String(s.category||"PHYSICS").toUpperCase(),t=Ti[e]??"physics",i=Li(s);if(i){const d=Di(i.svg,i.bg??"#FAF2DF"),x=i.caption;return{html:`
      <div class="ws10-picture-plate-frame ws10-picture-plate-frame--bespoke" data-plate-mode="bespoke" data-qid="${s.qid??""}">
        <img class="ws10-picture-plate-img" src="${d}" alt="${_e(x)}" />
        <div class="ws10-picture-plate-caption">${_e(x)}</div>
      </div>
    `.trim(),isBespokeVisualPlate:!0,deskLabel:x}}const o=Si[e]??`${e} DESK`,l="CATEGORY DESK MONITOR",f=`./assets/v7/plates/${t}.jpg`;return{html:`
    <div class="ws10-picture-plate-frame ws10-picture-plate-frame--desk" data-plate-mode="desk" data-category="${_e(e)}">
      <img class="ws10-picture-plate-img" src="${f}" alt="${_e(o)}" />
      <div class="ws10-picture-plate-caption">${_e(l)} · ${_e(o)}</div>
    </div>
  `.trim(),isBespokeVisualPlate:!1,deskLabel:l,deskSubtitle:o}}const Ii=["CLASSIC_CUE","HEADLINE_BLANK","PICTURE_MONITOR","SPOT_THE_MYTH","BINARY_SPLIT"],ss=["TOY_01_KNIFE_SWITCH","TOY_02_CONFIDENCE_PNEUMATIC","TOY_03_VERNIER_DIAL","TOY_04_BALANCE_SCALE","TOY_05_RELIEF_GLOBE_3D","TOY_06_FUSE_WIRE_SNIPPER","TOY_07_MAIL_SORTER","TOY_08_CHRONOLOGY_RAIL","TOY_09_SWITCHBOARD_PATCHBAY","TOY_10_CLIFFHANGERS_THROTTLE","TOY_11_MISSING_VOWELS_WHEEL","TOY_12_CONSPIRACY_LASSO","TOY_13_CYANOTYPE_LOUPE","TOY_14_FOUR_SHUTTER_REEL"],as={TOY_01_KNIFE_SWITCH:{toyId:"TOY_01_KNIFE_SWITCH",name:"1966 Studio Push-Button Desk",verbCue:"Tap A, B, C, or D to lock in!",isBlitzLegal:!0},TOY_02_CONFIDENCE_PNEUMATIC:{toyId:"TOY_02_CONFIDENCE_PNEUMATIC",name:"Double-or-Safe Wager Desk",verbCue:"Tap SAFE 0.75× or BOLD 1.25×!",isBlitzLegal:!1},TOY_03_VERNIER_DIAL:{toyId:"TOY_03_VERNIER_DIAL",name:"Studio Range Dial",verbCue:"Spin the Range Dial & tap LOCK IN!",isBlitzLegal:!0},TOY_04_BALANCE_SCALE:{toyId:"TOY_04_BALANCE_SCALE",name:"Golden Twin-Pan Scale",verbCue:"Tap 2 Gold Weights to match Target!",isBlitzLegal:!1},TOY_05_RELIEF_GLOBE_3D:{toyId:"TOY_05_RELIEF_GLOBE_3D",name:"1966 World Atlas Globe",verbCue:"Tap the spot on the World Globe!",isBlitzLegal:!0},TOY_06_FUSE_WIRE_SNIPPER:{toyId:"TOY_06_FUSE_WIRE_SNIPPER",name:"Studio Cable Cutout",verbCue:"Cut wrong cables or tap BANK CASH!",isBlitzLegal:!1},TOY_07_MAIL_SORTER:{toyId:"TOY_07_MAIL_SORTER",name:"Studio Mailbag Twin-Chute",verbCue:"Tap Chute A or B to sort all 4 cards!",isBlitzLegal:!1},TOY_08_CHRONOLOGY_RAIL:{toyId:"TOY_08_CHRONOLOGY_RAIL",name:"Time-Tunnel Timeline",verbCue:"Tap plaques from Earliest to Latest!",isBlitzLegal:!1},TOY_09_SWITCHBOARD_PATCHBAY:{toyId:"TOY_09_SWITCHBOARD_PATCHBAY",name:"Network Control Patchboard",verbCue:"Match all 3 Left Lines to Right Jacks!",isBlitzLegal:!1},TOY_10_CLIFFHANGERS_THROTTLE:{toyId:"TOY_10_CLIFFHANGERS_THROTTLE",name:"Alpine Mountain Range Slider",verbCue:"Slide Mountain Pointer & tap LOCK IN!",isBlitzLegal:!0},TOY_11_MISSING_VOWELS_WHEEL:{toyId:"TOY_11_MISSING_VOWELS_WHEEL",name:"Illuminated Vowel Board",verbCue:"Tap the Vowel Strip to solve the board!",isBlitzLegal:!0},TOY_12_CONSPIRACY_LASSO:{toyId:"TOY_12_CONSPIRACY_LASSO",name:"3-Pin Red-Yarn Corkboard",verbCue:"Pin red yarn across the 3 connected Studio Cards!",isBlitzLegal:!1},TOY_13_CYANOTYPE_LOUPE:{toyId:"TOY_13_CYANOTYPE_LOUPE",name:"Studio Clue Blueprint",verbCue:"Inspect Studio Clue Blueprint — tap Zone A–D!",isBlitzLegal:!1},TOY_14_FOUR_SHUTTER_REEL:{toyId:"TOY_14_FOUR_SHUTTER_REEL",name:"Pop-Art 4-Shutter Wall",verbCue:"Answer for 2.0× or open next Shutter!",isBlitzLegal:!1}},gt=["A","B","C","D"],Mi={MEDICINE:"BODY & MEDICINE",CHEMISTRY:"CHEMISTRY LAB",PHYSICS:"SCIENCE & SPACE",GADGETS:"INVENTIONS",ENGINES:"MACHINES & FLIGHT",LITERATURE:"BOOKS & AUTHORS",LEXICON:"WORDS & WIT","FINE ARTS":"ART & STAGE",SCREEN:"SILVER SCREEN",JUKEBOX:"HIT PARADE",FINANCE:"MONEY & MARKETS",PRICING:"PRICE TAG",ODDS:"LUCK & ODDS",ATLAS:"WORLD ATLAS",SPORTS:"WIDE WORLD SPORTS",DYNASTIES:"EMPIRES & KINGS",HEADLINES:"FRONT PAGE NEWS",FOLKLORE:"MYTHS & LEGENDS",FALLACIES:"BRAIN TWISTERS",CUISINE:"FOOD & FLAVOR"};function Ri(s,e={}){if(e.cardStyle)return e.cardStyle;if(s.cardStyle)return s.cardStyle;if(s.isKlaxonMyth||/\b(myth|bogus|fake|hoax|never happened|odd one out|false claim|not true)\b/i.test(s.stem))return"SPOT_THE_MYTH";if(/_{2,}|\[\s*_+\s*\]|fill in the blank/i.test(s.stem))return"HEADLINE_BLANK";const t=Math.abs(s.qid*7+s.category.length*3+s.answerIdx)%5,i=Ii[t]??"CLASSIC_CUE";return i==="BINARY_SPLIT"&&/\b(four|4)\b/i.test(s.stem)?"PICTURE_MONITOR":i}function ut(s,e,t,i,o){const l=Math.max(-140,Math.min(140,i)),f=Math.max(-140,Math.min(140,o)),u=Math.min(l,f),d=Math.max(l,f),x=Math.max(2,d-u),g=(u-90)*Math.PI/180,P=(u+x-90)*Math.PI/180,$=s+Math.cos(g)*t,_=e+Math.sin(g)*t,j=s+Math.cos(P)*t,B=e+Math.sin(P)*t,z=x>180?1:0;return`M${$.toFixed(1)},${_.toFixed(1)} A${t},${t} 0 ${z},1 ${j.toFixed(1)},${B.toFixed(1)}`}const Ot="ws7-tactile-contraptions-styles";function Pi(){if(typeof document>"u")return;let s=document.getElementById(Ot);s||(s=document.createElement("style"),s.id=Ot,document.head.appendChild(s)),s.dataset.version!=="1966-living-color-v8-shutter-ladder"&&(s.dataset.version="1966-living-color-v8-shutter-ladder",s.textContent=`
    @keyframes ws7PadSlideIn {
      from {
        opacity: 0;
        transform: translateY(7px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    @keyframes ws7ShutterOpen {
      0% {
        opacity: 0.4;
        transform: perspective(520px) rotateX(-78deg) scaleY(0.84);
      }
      70% {
        opacity: 1;
        transform: perspective(520px) rotateX(8deg) scaleY(1.03);
      }
      100% {
        opacity: 1;
        transform: perspective(520px) rotateX(0deg) scaleY(1);
      }
    }
    @keyframes ws7SparkBurst {
      0% {
        opacity: 1;
        transform: scale(0.35) rotate(-18deg);
      }
      55% {
        opacity: 1;
        transform: scale(1.25) rotate(12deg);
      }
      100% {
        opacity: 0;
        transform: scale(1.55) rotate(24deg);
      }
    }
    @keyframes ws7RailMagneticSnap {
      0% {
        transform: translateY(-9px) scale(0.92);
        box-shadow: 0 0 0 4px #FFD166, 0 0 24px rgba(255, 209, 102, 0.9);
      }
      65% {
        transform: translateY(2px) scale(1.03);
      }
      100% {
        transform: translateY(0) scale(1);
      }
    }
    @keyframes ws7ChuteRecoil {
      0% { transform: scale(1); }
      40% { transform: scale(0.93); filter: brightness(1.18); }
      100% { transform: scale(1); filter: brightness(1); }
    }
    @keyframes ws7CardDealIn {
      0% {
        opacity: 0;
        transform: translateY(10px) scale(0.94);
      }
      100% {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
    @keyframes ws7SolariTickPop {
      0% { transform: scale(1); }
      45% { transform: scale(1.04); }
      100% { transform: scale(1); }
    }
    @keyframes ws7TwineDraw {
      from { stroke-dashoffset: 100; }
      to { stroke-dashoffset: 0; }
    }
    @keyframes ws7LoupeReticleLock {
      0% {
        opacity: 0;
        transform: scale(1.55);
      }
      65% {
        opacity: 1;
        transform: scale(0.94);
      }
      100% {
        opacity: 1;
        transform: scale(1);
      }
    }
    .ws7-wire-spark-burst {
      transform-box: fill-box;
      transform-origin: center;
      animation: ws7SparkBurst 0.36s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .ws7-sleeper-slot.is-magnetic-snap {
      animation: ws7RailMagneticSnap 0.28s cubic-bezier(0.22, 1.32, 0.36, 1) both;
    }
    .ws7-chute-btn.is-chute-recoil {
      animation: ws7ChuteRecoil 0.2s cubic-bezier(0.22, 1.25, 0.36, 1) both;
    }
    .ws7-sorter-deck.is-card-deal-in {
      animation: ws7CardDealIn 0.18s cubic-bezier(0.22, 1.15, 0.36, 1) both;
    }
    .ws7-dial-solari-plaque.is-detent-pop,
    .ws7-cliff-readout.is-detent-pop {
      animation: ws7SolariTickPop 0.14s ease-out;
    }
    .ws7-twine-animated {
      stroke-dasharray: 100;
      stroke-dashoffset: 0;
      animation: ws7TwineDraw 0.24s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .ws7-loupe-reticle {
      transform-box: fill-box;
      transform-origin: center;
      animation: ws7LoupeReticleLock 0.26s cubic-bezier(0.22, 1.25, 0.36, 1) both;
    }
    .ws7-pneumatic-gauge {
      display: inline-flex;
      align-items: center;
      flex: 0 0 auto;
    }
    .ws7-pneumatic-gauge-needle {
      transform-origin: 21px 19px;
      transition: transform 0.22s cubic-bezier(0.22, 1.45, 0.36, 1);
    }
    @keyframes ws7VowelPop {
      0% {
        transform: rotateX(-75deg) scale(0.92);
      }
      70% {
        transform: rotateX(12deg) scale(1.06);
      }
      100% {
        transform: rotateX(0deg) scale(1);
      }
    }
    @keyframes ws7GoldPulse {
      from {
        box-shadow:
          inset 0 2px 0 rgba(255, 255, 255, 0.8),
          0 4px 0 #9E6300,
          0 0 12px rgba(244, 169, 31, 0.45);
      }
      to {
        box-shadow:
          inset 0 2px 0 #FFFFFF,
          0 4px 0 #9E6300,
          0 0 24px rgba(255, 209, 102, 0.85);
      }
    }
    @keyframes ws7ClutchHeartbeat {
      0% {
        transform: translateY(3px) scale(1);
        box-shadow:
          inset 0 2px 0 #FFFFFF,
          0 1px 0 #9E6300,
          0 0 0 3px #FFD166,
          0 0 18px rgba(255, 209, 102, 0.72);
      }
      100% {
        transform: translateY(2px) scale(1.015);
        box-shadow:
          inset 0 2px 0 #FFFFFF,
          0 1px 0 #9E6300,
          0 0 0 4px #FFF3B0,
          0 0 38px rgba(255, 190, 46, 0.98);
      }
    }
    @keyframes ws7KlaxonBeacon {
      from {
        opacity: 0.55;
        transform: scale(0.88);
      }
      to {
        opacity: 1;
        transform: scale(1.16);
      }
    }
    @keyframes ws7RevealPop {
      0% {
        transform: scale(0.82);
        opacity: 0;
      }
      70% {
        transform: scale(1.08);
        opacity: 1;
      }
      100% {
        transform: scale(1);
        opacity: 1;
      }
    }
    @keyframes ws7PollGrow {
      from {
        transform: scaleX(0);
      }
      to {
        transform: scaleX(1);
      }
    }
    @keyframes ws7FiftyStampSlam {
      0% {
        opacity: 0;
        transform: scale(1.42) rotate(-9deg);
      }
      65% {
        opacity: 1;
        transform: scale(0.95) rotate(-1deg);
      }
      100% {
        opacity: 1;
        transform: scale(1) rotate(-1.5deg);
      }
    }
    @keyframes ws7PollLeaderSweep {
      0% { background-position: 0% 50%; }
      100% { background-position: 200% 50%; }
    }

    /* Subtle 1966 Backlit Cotton Cue-Card Micro-Grain on Upper Vellum Pane */
    .ws7-clue-vellum-pane:has(~ .ws7-toy-bay > .ws7-toy-root) {
      background-image:
        repeating-linear-gradient(
          0deg,
          rgba(138, 98, 42, 0.025) 0px,
          rgba(138, 98, 42, 0.025) 1px,
          transparent 1px,
          transparent 5px
        ),
        repeating-linear-gradient(
          90deg,
          rgba(138, 98, 42, 0.018) 0px,
          rgba(138, 98, 42, 0.018) 1px,
          transparent 1px,
          transparent 6px
        ),
        linear-gradient(180deg, #fffdf9 0%, #f7eedb 100%);
    }

    /* High-contrast >=10:1 Question Header Cash & Stakes Pills across Amber/Teal/Cobalt/Vermilion ribbons */
    .ws7-clue-vellum-pane:has(~ .ws7-toy-bay > .ws7-toy-root) .ws7-cat-cash-pill {
      background: rgba(79, 41, 23, 0.94) !important;
      color: #FFF6DC !important;
      padding: 2px 9px;
      border-radius: 6px;
      box-shadow: inset 0 0 0 1.5px rgba(255, 213, 107, 0.78), 0 1px 4px rgba(0, 0, 0, 0.25);
      white-space: nowrap;
    }
    .ws7-clue-vellum-pane:has(~ .ws7-toy-bay > .ws7-toy-root) .ws7-clue-stakes-chip {
      background: rgba(79, 41, 23, 0.92) !important;
      color: #FFD56B !important;
      box-shadow: inset 0 0 0 1.5px rgba(255, 213, 107, 0.68);
    }
    .ws7-blank-nowrap {
      white-space: nowrap;
      display: inline-block;
    }
    .ws7-time-emphasis {
      display: inline-block;
      padding: 0 5px;
      margin: 0 1px;
      border-radius: 5px;
      font-weight: 900;
      letter-spacing: 0.03em;
      white-space: nowrap;
    }
    .ws7-time-emphasis--early {
      background: rgba(23, 70, 162, 0.13);
      color: #133A8A;
      border: 1px solid rgba(23, 70, 162, 0.35);
    }
    .ws7-time-emphasis--late {
      background: rgba(217, 119, 6, 0.18);
      color: #9A4804;
      border: 1px solid rgba(180, 83, 9, 0.38);
    }

    /* Safe-centering law: centers when content fits, NEVER clips top above scrollTop=0 on extreme 185-char stems! */
    .ws7-toy-bay:has(> .ws7-toy-root) {
      justify-content: flex-start !important;
      min-height: 0;
    }

    .ws7-toy-root {
      --ws7-toy-sans: 'Plus Jakarta Sans', 'Jost', system-ui, -apple-system, 'Segoe UI', sans-serif;
      --ws7-toy-caps: 'Jost', 'Plus Jakarta Sans', system-ui, sans-serif;
      --ws7-toy-num: 'Michroma', 'Jost', 'Plus Jakarta Sans', sans-serif;
      container-type: inline-size;
      container-name: ws7toy;
      position: relative;
      flex: 0 0 auto;
      width: 100%;
      height: auto;
      min-height: 0;
      margin: auto 0;
      box-sizing: border-box;
      overflow: visible;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      gap: 8px;
      padding: 0;
      font-family: var(--ws7-toy-sans);
      font-size: 15px;
      font-variant-numeric: tabular-nums;
      user-select: none;
      -webkit-user-select: none;
      touch-action: manipulation;
    }
    .ws7-toy-root *, .ws7-toy-root *::before, .ws7-toy-root *::after {
      box-sizing: border-box;
    }

    /* Sleek 1-Line 1966 TV Showcase Prompt Cue (TOY_02..TOY_14) */
    .ws7-showcase-prompt {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 6px;
      padding: 0 4px 2px;
      background: transparent;
      color: #FFF6E3;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 800;
      line-height: 1.2;
      letter-spacing: 0.02em;
      text-align: center;
      flex: 0 0 auto;
    }
    .ws7-showcase-star {
      color: #FFD166;
      font-weight: 900;
      letter-spacing: 0.04em;
      flex: 0 0 auto;
    }

    /* Illuminated 1966 Backlit Acrylite & Brushed-Brass Console Choice Paddle */
    .ws7-cream-plaque {
      position: relative;
      overflow: hidden;
      background:
        repeating-linear-gradient(
          0deg,
          rgba(148, 112, 54, 0.03) 0px,
          rgba(148, 112, 54, 0.03) 1px,
          transparent 1px,
          transparent 4px
        ),
        linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%, rgba(255, 255, 255, 0) 42%),
        linear-gradient(180deg, #FFFDF8 0%, #FFF5DE 65%, #EDD6AE 100%);
      color: #141B29;
      border: 2px solid #C8963E;
      border-radius: 14px;
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        inset 0 -1.5px 0 rgba(168, 126, 62, 0.55),
        0 4px 0 #7E4E22,
        0 8px 18px rgba(28, 14, 6, 0.34);
      transition: transform 0.1s ease, box-shadow 0.12s ease, filter 0.12s ease;
    }

    .ws7-cream-plaque:active:not(:disabled) {
      transform: translateY(2px);
      box-shadow:
        inset 0 1.5px 0 #FFFFFF,
        0 1.5px 0 #7E4E22,
        0 4px 10px rgba(28, 14, 6, 0.28);
    }

    .ws7-choice-copy {
      font-family: var(--ws7-toy-sans);
      font-size: clamp(15.5px, 1.85vw, 18px);
      font-weight: 700;
      line-height: 1.22;
      color: #141B29;
      overflow-wrap: normal;
      word-break: normal;
      hyphens: none;
      -webkit-hyphens: none;
      white-space: normal;
    }

    /* Diegetic Studio Overlays & Lifeline Stamps (>= 14.5px hard floor!) */
    .ws7-meta-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      margin-top: 3px;
    }
    .ws7-meta-row:empty {
      display: none;
    }
    .ws7-stamp-void {
      display: inline-flex;
      align-items: center;
      padding: 1px 7px;
      border-radius: 5px;
      background: #FDE8E8;
      color: #B51722;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 900;
      letter-spacing: 0.04em;
      line-height: 1.15;
      transform: rotate(-2deg);
      box-shadow: inset 0 0 0 2px #B51722;
    }
    .ws7-stamp-void[data-myth-elim="true"] {
      background: #FAF2DF;
      color: #4F2917;
      box-shadow: inset 0 0 0 2px #8C5838;
    }
    .ws7-stamp-fifty {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 1px 7px;
      border-radius: 5px;
      background: #4F2917;
      color: #FFD166;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 900;
      letter-spacing: 0.04em;
      line-height: 1.15;
      transform: rotate(-1.5deg);
      box-shadow: inset 0 0 0 1.8px #FFD166, 0 2px 6px rgba(0, 0, 0, 0.35);
      animation: ws7FiftyStampSlam 0.24s cubic-bezier(0.22, 1.32, 0.36, 1) both;
    }
    .ws7-canary-tick {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 1px 7px;
      border-radius: 5px;
      background: #E0F4FF;
      color: #005A9C;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 800;
      line-height: 1.15;
      transform: rotate(1.5deg);
      box-shadow: inset 0 0 0 1.8px #0077B6;
    }
    .ws7-uv-poison {
      display: inline-flex;
      align-items: center;
      padding: 1px 7px;
      border-radius: 5px;
      background: #F1E6FF;
      color: #5B189A;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 800;
      line-height: 1.15;
      box-shadow: inset 0 0 0 1.8px #7B2CBF, 0 0 10px rgba(123, 44, 191, 0.25);
    }

    /* 50/50 Cut Dimmed State */
    .is-fifty-cut {
      opacity: 0.42 !important;
      filter: saturate(0.24);
      pointer-events: none !important;
      cursor: not-allowed !important;
    }
    .is-fifty-cut .ws7-pad-label,
    .is-fifty-cut .ws7-choice-copy {
      text-decoration: line-through;
      text-decoration-thickness: 2px;
      text-decoration-color: #B51722;
    }

    /* 1966 Solari Tote Audience Poll Percentage Bar Badge */
    .ws7-poll-slot {
      display: none;
      margin-top: 4px;
      width: 100%;
    }
    .ws7-poll-slot.is-visible {
      display: block;
    }
    .ws7-poll-badge {
      display: flex;
      align-items: center;
      gap: 7px;
      width: 100%;
      padding: 2px 6px;
      border-radius: 7px;
      background: #3E2012;
      box-shadow: inset 0 0 0 1.5px rgba(0, 194, 214, 0.55);
    }
    .ws7-poll-badge[data-leader="true"] {
      box-shadow: inset 0 0 0 1.8px #FFD166, 0 0 10px rgba(255, 209, 102, 0.35);
    }
    .ws7-poll-track {
      flex: 1 1 auto;
      min-width: 28px;
      height: 8px;
      border-radius: 999px;
      background: rgba(255, 246, 227, 0.16);
      overflow: hidden;
    }
    .ws7-poll-fill {
      display: block;
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #0096A6 0%, #22D3EE 100%);
      transform-origin: left center;
      animation: ws7PollGrow 0.34s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .ws7-poll-badge[data-leader="true"] .ws7-poll-fill {
      background: linear-gradient(90deg, #E5980B 0%, #FFE484 42%, #FFFDF5 50%, #FFE484 58%, #E5980B 100%);
      background-size: 200% 100%;
      animation:
        ws7PollGrow 0.34s cubic-bezier(0.22, 1, 0.36, 1) both,
        ws7PollLeaderSweep 2.4s linear 0.4s infinite;
    }
    .ws7-poll-pct {
      flex: 0 0 auto;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 900;
      color: #FFF6E3;
      letter-spacing: 0.02em;
      line-height: 1.1;
      min-width: 38px;
      text-align: right;
      white-space: nowrap;
    }
    .ws7-poll-badge[data-leader="true"] .ws7-poll-pct {
      color: #FFD166;
    }

    /* Non-blocking Showcase Lifeline Ribbon (for Dial, Globe, Chrono, Patchbay, Cliffhangers) */
    .ws7-lifeline-ribbon {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 6px;
      padding: 5px 10px;
      border-radius: 9px;
      background: linear-gradient(90deg, #005A63 0%, #007B85 50%, #005A63 100%);
      box-shadow: inset 0 0 0 1.8px #00C2D6, 0 4px 12px rgba(30, 20, 14, 0.35);
      color: #FFF6E3;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 800;
      letter-spacing: 0.02em;
      text-align: center;
      line-height: 1.2;
      animation: ws7RevealPop 0.22s ease-out both;
    }
    .ws7-lifeline-ribbon[data-kind="poll"] {
      box-shadow: inset 0 0 0 1.8px #FFD166, 0 4px 12px rgba(30, 20, 14, 0.35);
    }

    /* ========================================================================
       DYNAMIC 2-BEAT LOCK-IN & TRUE-ANSWER TALLY REVEAL STATES
       ======================================================================== */
    .is-console-locked .ws7-studio-pad:not(.is-amber-lock):not(.is-reveal-correct):not(.is-reveal-wrong),
    .is-console-locked .ws7-pneumatic-row:not(.is-amber-lock):not(.is-reveal-correct):not(.is-reveal-wrong),
    .is-console-locked .ws7-fuse-wire-btn:not(.is-amber-lock):not(.is-reveal-correct):not(.is-reveal-wrong),
    .is-console-locked .ws7-vowel-drum:not(.is-amber-lock):not(.is-reveal-correct):not(.is-reveal-wrong),
    .is-console-locked .ws7-shutter-key-btn:not(.is-amber-lock):not(.is-reveal-correct):not(.is-reveal-wrong) {
      opacity: 0.62;
      pointer-events: none;
    }
    .is-console-locked button {
      pointer-events: none;
    }

    /* Beat 1: Warm 2700K Amber Lock-In */
    .ws7-studio-pad.is-amber-lock,
    .ws7-pneumatic-row.is-amber-lock,
    .ws7-fuse-wire-btn.is-amber-lock,
    .ws7-vowel-drum.is-amber-lock,
    .ws7-shutter-key-btn.is-amber-lock {
      transform: translateY(3px);
      background:
        radial-gradient(circle at 50% 45%, #FFFDF7 0%, #FFF0A8 56%, #F7B728 100%) !important;
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        0 1px 0 #A86B00,
        0 0 0 3px #FFD166,
        0 0 28px rgba(255, 209, 102, 0.9) !important;
    }
    .ws7-studio-pad.is-clutch-lock,
    .ws7-pneumatic-row.is-clutch-lock,
    .ws7-fuse-wire-btn.is-clutch-lock,
    .ws7-vowel-drum.is-clutch-lock,
    .ws7-shutter-key-btn.is-clutch-lock {
      animation: ws7ClutchHeartbeat 0.28s ease-in-out infinite alternate !important;
    }

    /* Beat 2: Radiant Broadcast Emerald (True Answer) */
    .ws7-studio-pad.is-reveal-correct,
    .ws7-pneumatic-row.is-reveal-correct,
    .ws7-fuse-wire-btn.is-reveal-correct,
    .ws7-vowel-drum.is-reveal-correct,
    .ws7-shutter-key-btn.is-reveal-correct {
      opacity: 1 !important;
      filter: none !important;
      transform: translateY(-1px);
      background:
        linear-gradient(180deg, #E8FFF1 0%, #B8F7D2 62%, #7CEBA8 100%) !important;
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        inset 6px 0 0 #0F9D58,
        0 3px 0 #0B7A42,
        0 0 0 3px #22C55E,
        0 0 30px rgba(34, 197, 94, 0.88) !important;
    }

    /* Beat 2: Broadcast Vermilion (Wrong Pick) */
    .ws7-studio-pad.is-reveal-wrong,
    .ws7-pneumatic-row.is-reveal-wrong,
    .ws7-fuse-wire-btn.is-reveal-wrong,
    .ws7-vowel-drum.is-reveal-wrong,
    .ws7-shutter-key-btn.is-reveal-wrong {
      opacity: 1 !important;
      transform: translateY(2px);
      background:
        linear-gradient(180deg, #FFF0F0 0%, #FFD0CE 62%, #FCA5A5 100%) !important;
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        inset 6px 0 0 #C81E1E,
        0 2px 0 #991B1B,
        0 0 0 3px #EF4444,
        0 0 26px rgba(239, 68, 68, 0.8) !important;
    }

    .ws7-lock-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 2px 8px;
      border-radius: 999px;
      background: #141B29;
      color: #FFD166;
      box-shadow: 0 0 0 2px #FFD166, 0 0 14px rgba(255, 209, 102, 0.85);
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 900;
      letter-spacing: 0.05em;
      line-height: 1.1;
      white-space: nowrap;
      flex: 0 0 auto;
      animation: ws7RevealPop 0.18s ease-out both;
    }
    .ws7-tally-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 3px;
      min-width: 30px;
      height: 30px;
      padding: 0 8px;
      border-radius: 999px;
      font-family: var(--ws7-toy-caps);
      font-size: 15px;
      font-weight: 900;
      letter-spacing: 0.03em;
      line-height: 1;
      white-space: nowrap;
      flex: 0 0 auto;
      animation: ws7RevealPop 0.18s ease-out both;
    }
    .ws7-tally-badge.is-correct {
      background: #0F8A49;
      color: #FFFFFF;
      box-shadow: 0 0 0 2px #FFFFFF, 0 0 14px rgba(34, 197, 94, 0.8);
    }
    .ws7-tally-badge.is-wrong {
      background: #C81E1E;
      color: #FFFFFF;
      box-shadow: 0 0 0 2px #FFFFFF, 0 0 14px rgba(239, 68, 68, 0.78);
    }

    /* ========================================================================
       1. TOY_01_KNIFE_SWITCH — 1966 VISUAL TV CARD PRESENTATIONS (4x1 Tall Portrait / 2x2 Short, Landscape & Desktop!)
       ======================================================================== */
    .ws7-classic-pads-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 8px;
      width: 100%;
    }
    @media (min-width: 860px), (max-height: 680px), (orientation: landscape) {
      .ws7-classic-pads-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
    }
    .ws7-studio-pad {
      --pad-accent: #0096A6;
      --pad-accent-top: #00C2D6;
      --pad-accent-lip: #005F6B;
      --pad-medallion-ink: #FFFDF7;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      width: 100%;
      min-height: 52px;
      padding: 7px 12px 7px 10px;
      border: none;
      border-radius: 14px;
      background:
        radial-gradient(circle at 10px 7px, rgba(217, 164, 65, 0.78) 1.6px, transparent 2.1px),
        radial-gradient(circle at calc(100% - 7px) 7px, rgba(217, 164, 65, 0.78) 1.6px, transparent 2.1px),
        radial-gradient(circle at 10px calc(100% - 7px), rgba(217, 164, 65, 0.78) 1.6px, transparent 2.1px),
        radial-gradient(circle at calc(100% - 7px) calc(100% - 7px), rgba(217, 164, 65, 0.78) 1.6px, transparent 2.1px),
        linear-gradient(126deg, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0.22) 32%, rgba(255, 255, 255, 0) 48%),
        radial-gradient(ellipse 84% 95% at 52% 42%, #FFFFFF 0%, #FFF7E2 58%, #ECD6B0 100%),
        linear-gradient(180deg, #FFFDF9 0%, #FFF5DC 64%, #EAD3A8 100%);
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        inset 0 -2px 0 rgba(168, 122, 48, 0.52),
        inset 6px 0 0 var(--pad-accent),
        0 0 0 1.5px rgba(217, 164, 65, 0.72),
        0 4.5px 0 #8F5B1E,
        0 10px 22px rgba(28, 16, 8, 0.42);
      color: #141B29;
      cursor: pointer;
      text-align: left;
      transition: transform 0.1s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.12s ease, background 0.12s ease, opacity 0.14s ease;
    }
    .ws7-studio-pad::after {
      content: '';
      position: absolute;
      inset: 1px 1px auto 6px;
      height: 44%;
      border-radius: 12px 12px 40% 40%;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.56) 0%, rgba(255, 255, 255, 0) 100%);
      pointer-events: none;
    }
    .ws7-studio-pad[data-animated="true"] {
      animation: ws7PadSlideIn 0.22s cubic-bezier(0.2, 0.85, 0.3, 1) both;
    }
    .ws7-studio-pad[data-pad-tone="0"] {
      --pad-accent: #0096A6;
      --pad-accent-top: #00C2D6;
      --pad-accent-lip: #005F6B;
      --pad-medallion-ink: #FFFDF7;
    }
    .ws7-studio-pad[data-pad-tone="1"] {
      --pad-accent: #F4A91F;
      --pad-accent-top: #FFCB52;
      --pad-accent-lip: #AD6F00;
      --pad-medallion-ink: #141B29;
    }
    .ws7-studio-pad[data-pad-tone="2"] {
      --pad-accent: #1E56C5;
      --pad-accent-top: #3B79F2;
      --pad-accent-lip: #11347D;
      --pad-medallion-ink: #FFFDF7;
    }
    .ws7-studio-pad[data-pad-tone="3"] {
      --pad-accent: #FF6738;
      --pad-accent-top: #FF8964;
      --pad-accent-lip: #B33712;
      --pad-medallion-ink: #FFFDF7;
    }
    .ws7-studio-pad:hover:not(:disabled),
    .ws7-studio-pad:focus-visible:not(:disabled) {
      transform: translateY(-1.5px);
      background:
        linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0.15) 50%),
        linear-gradient(180deg, #FFFFFF 0%, #FFF9EC 70%, #F7E9CE 100%);
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        inset 6px 0 0 var(--pad-accent-top),
        0 0 0 1.5px #FFD166,
        0 5px 0 #B87E1E,
        0 10px 24px rgba(30, 20, 14, 0.42);
      outline: none;
    }
    .ws7-studio-pad:active:not(:disabled),
    .ws7-studio-pad.is-thrown {
      transform: translateY(3px);
      background:
        radial-gradient(circle at 50% 45%, #FFFDF7 0%, #FFF1B0 58%, #FFD166 100%);
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        0 1px 0 #A86B00,
        0 0 0 3px #FFD166,
        0 0 30px rgba(255, 209, 102, 0.9);
    }
    /* Spun-Brass Letter Badge Medallion (A / B / C / D) */
    .ws7-pad-medallion {
      position: relative;
      flex: 0 0 40px;
      width: 40px;
      height: 40px;
      border-radius: 11px;
      background:
        radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.46) 0%, transparent 48%),
        linear-gradient(180deg, var(--pad-accent-top) 0%, var(--pad-accent) 100%);
      color: var(--pad-medallion-ink);
      border: 2px solid #F6D379;
      box-shadow:
        inset 0 2px 0 rgba(255, 255, 255, 0.72),
        inset 0 -1.5px 0 rgba(0, 0, 0, 0.25),
        0 0 0 1.5px #8A540C,
        0 3.5px 0 var(--pad-accent-lip);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: var(--ws7-toy-caps);
      font-size: 19px;
      font-weight: 900;
      letter-spacing: 0.02em;
      line-height: 1;
      transition: transform 0.08s ease;
    }
    .ws7-studio-pad:active:not(:disabled) .ws7-pad-medallion {
      transform: translateY(1.5px) scale(0.96);
    }
    .ws7-pad-body {
      flex: 1 1 auto;
      min-width: 0;
      padding-right: 4px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .ws7-pad-label {
      font-family: var(--ws7-toy-sans);
      font-size: clamp(17px, 4.3vw, 19px);
      font-weight: 700;
      line-height: 1.24;
      color: #141B29;
      overflow-wrap: normal;
      word-break: normal;
      hyphens: none;
      -webkit-hyphens: none;
      white-space: normal;
    }
    .ws7-studio-pad[data-long-word="true"] .ws7-pad-label {
      overflow-wrap: anywhere;
    }
    .ws7-pad-tail {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      justify-content: flex-end;
      gap: 6px;
    }
    .ws7-pad-lamp {
      flex: 0 0 15px;
      width: 15px;
      height: 15px;
      border-radius: 50%;
      background: radial-gradient(circle at 34% 30%, #FFFFFF 0%, #FFF7E0 32%, #DFC89F 68%, #9B835B 100%);
      box-shadow:
        inset 0 1.5px 2px rgba(255, 255, 255, 0.8),
        inset 0 -1.5px 2px rgba(20, 27, 41, 0.36),
        0 0 0 2px #9AAEC2,
        0 0 0 3px rgba(20, 27, 41, 0.22);
      transition: background 0.1s ease, box-shadow 0.1s ease, transform 0.1s ease;
    }
    .ws7-studio-pad:hover:not(:disabled) .ws7-pad-lamp {
      background: radial-gradient(circle at 38% 35%, #FFFFFF 0%, #FFD166 68%, #F4A91F 100%);
      box-shadow: 0 0 12px rgba(244, 169, 31, 0.85);
    }
    .ws7-studio-pad.is-thrown .ws7-pad-lamp,
    .ws7-studio-pad.is-amber-lock .ws7-pad-lamp {
      transform: scale(1.28);
      background: radial-gradient(circle at 40% 40%, #FFFFFF 0%, #FFF3B0 55%, #FF9F1C 100%);
      box-shadow: 0 0 16px #FFD166, 0 0 28px #FF9F1C;
    }
    .ws7-studio-pad.is-reveal-correct .ws7-pad-lamp,
    .ws7-studio-pad.is-reveal-wrong .ws7-pad-lamp,
    .ws7-studio-pad.is-clutch-lock .ws7-pad-lamp {
      display: none;
    }

    /* --- CARD STYLE 2: HEADLINE_BLANK (1966 AP Teletype / Press Clipping) --- */
    .ws7-wire-masthead {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 5px 20px;
      border-radius: 9px;
      background:
        radial-gradient(circle at 7px 50%, #3E2012 2.4px, transparent 2.8px),
        radial-gradient(circle at calc(100% - 7px) 50%, #3E2012 2.4px, transparent 2.8px),
        linear-gradient(180deg, #FCF6E3 0%, #EFE2C0 100%);
      color: #141B29;
      border-top: 3px double #141B29;
      border-bottom: 3px double #141B29;
      box-shadow: inset 0 1px 0 #FFFFFF, 0 4px 12px rgba(30, 20, 14, 0.35);
      flex: 0 0 auto;
    }
    .ws7-wire-stamp {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 900;
      letter-spacing: 0.015em;
      color: #B51722;
      text-transform: uppercase;
      white-space: nowrap;
    }
    .ws7-wire-sprocket {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: #B51722;
      box-shadow: 0 0 8px rgba(181, 23, 34, 0.65);
      flex: 0 0 auto;
    }
    .ws7-wire-edition {
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 800;
      color: #4F2917;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      white-space: nowrap;
    }
    .ws7-style-headline_blank .ws7-studio-pad {
      border-radius: 9px;
      background:
        linear-gradient(180deg, #FDF8EA 0%, #F4E9CC 72%, #E8D7B0 100%);
      box-shadow:
        inset 0 0 0 1.5px rgba(20, 27, 41, 0.24),
        inset 0 4px 0 #141B29,
        0 4px 0 #9E8A63,
        0 7px 15px rgba(30, 20, 14, 0.32);
    }
    .ws7-style-headline_blank .ws7-pad-medallion {
      border-radius: 6px;
      background: linear-gradient(180deg, #4F2917 0%, #241309 100%);
      color: #FBF4E0;
      box-shadow:
        inset 0 0 0 1.5px #FFD166,
        0 3px 0 #1E140E;
    }
    .ws7-style-headline_blank .ws7-studio-pad:hover:not(:disabled) {
      box-shadow:
        inset 0 0 0 2px #B51722,
        inset 0 4px 0 #B51722,
        0 5px 0 #9E8A63,
        0 10px 22px rgba(30, 20, 14, 0.38);
    }

    /* --- CARD STYLE 3: PICTURE_MONITOR (1966 American Walnut & Chrome RCA CRT) --- */
    .ws7-picture-shell {
      display: flex;
      flex-direction: column;
      gap: 8px;
      width: 100%;
    }
    .ws7-picture-crt {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 6px 10px;
      border-radius: 14px;
      background:
        repeating-linear-gradient(
          92deg,
          rgba(255, 224, 178, 0.06) 0px,
          rgba(255, 224, 178, 0.06) 3px,
          rgba(34, 14, 4, 0.09) 3px,
          rgba(34, 14, 4, 0.09) 8px
        ),
        linear-gradient(180deg, #8A4D2A 0%, #63341A 56%, #4A2410 100%);
      box-shadow:
        inset 0 2px 0 rgba(255, 224, 178, 0.5),
        inset 0 0 0 2px #D6B485,
        0 4px 0 #321608,
        0 8px 18px rgba(30, 20, 14, 0.44);
      flex: 0 0 auto;
    }
    .ws7-picture-screen {
      flex: 0 0 144px;
      width: 144px;
      height: auto;
      aspect-ratio: 16 / 9;
      border-radius: 11px;
      padding: 2.5px;
      background: linear-gradient(155deg, #FFF3B0 0%, #F2A922 48%, #8F5A12 100%);
      box-shadow:
        inset 0 2px 5px rgba(30, 20, 14, 0.65),
        0 0 10px rgba(242, 169, 34, 0.32),
        0 1px 0 rgba(255, 246, 227, 0.55);
      overflow: hidden;
    }
    .ws10-picture-plate-frame {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border-radius: 8px;
      background: #141B29;
    }
    .ws10-picture-plate-frame--bespoke {
      background: transparent;
    }
    .ws10-picture-plate-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .ws10-picture-plate-frame--bespoke .ws10-picture-plate-img {
      object-fit: contain;
    }
    .ws7-picture-screen .ws10-picture-plate-caption {
      display: none;
    }
    .ws7-picture-color-dots {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      flex: 0 0 auto;
    }
    .ws7-picture-color-dots > i {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      display: inline-block;
    }
    .ws7-picture-meta {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 2px;
    }
    .ws7-picture-ch-tag {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 900;
      letter-spacing: 0.05em;
      color: #FFD166;
      text-transform: uppercase;
      line-height: 1.15;
    }
    .ws7-picture-onair-led {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #FF4A3D;
      box-shadow: 0 0 8px #FF4A3D;
      flex: 0 0 auto;
    }
    .ws7-picture-sub {
      font-family: var(--ws7-toy-sans);
      font-size: 14.5px;
      font-weight: 700;
      color: #FFF6E3;
      line-height: 1.18;
    }
    .ws7-picture-dials {
      display: flex;
      align-items: center;
      gap: 6px;
      flex: 0 0 auto;
    }
    .ws7-crt-knob {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background:
        conic-gradient(from 45deg, #E2ECF5 0deg, #8DA0B5 90deg, #FFFDF7 180deg, #6A7D92 270deg, #E2ECF5 360deg);
      box-shadow:
        inset 0 0 0 2.5px #4F2917,
        0 2px 4px rgba(0, 0, 0, 0.5);
      position: relative;
    }
    .ws7-crt-knob::after {
      content: '';
      position: absolute;
      top: 3px;
      left: 50%;
      width: 2px;
      height: 6px;
      transform: translateX(-50%);
      background: #141B29;
      border-radius: 1px;
    }
    .ws7-style-picture_monitor .ws7-studio-pad {
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        inset 5px 0 0 #00B2C4,
        0 4px 0 #9BB3C9,
        0 7px 16px rgba(30, 20, 14, 0.32);
    }
    @container ws7toy (max-width: 450px) {
      .ws7-picture-dials,
      .ws7-picture-color-dots {
        display: none;
      }
      .ws7-picture-ch-tag {
        font-size: 13px;
        letter-spacing: 0.015em;
        line-height: 1.12;
      }
      .ws7-picture-sub {
        font-size: 13.5px;
        line-height: 1.15;
      }
    }
    @media (max-width: 480px) {
      .ws7-picture-dials,
      .ws7-picture-color-dots {
        display: none;
      }
      .ws7-picture-ch-tag {
        font-size: 13px;
        letter-spacing: 0.015em;
        line-height: 1.12;
      }
      .ws7-picture-sub {
        font-size: 13.5px;
        line-height: 1.15;
      }
    }

    /* --- CARD STYLE 4: SPOT_THE_MYTH (Cerise/Vermilion Klaxon Alert Frame) --- */
    .ws7-klaxon-banner {
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 9px;
      padding: 6px 12px;
      border-radius: 10px;
      background:
        repeating-linear-gradient(
          -45deg,
          rgba(255, 209, 102, 0.14) 0px,
          rgba(255, 209, 102, 0.14) 8px,
          transparent 8px,
          transparent 16px
        ),
        linear-gradient(90deg, #B4124A 0%, #E6397A 50%, #D92626 100%);
      color: #FFFFFF;
      border: 2px solid #FFD166;
      box-shadow: 0 0 18px rgba(230, 57, 122, 0.55), 0 4px 12px rgba(30, 20, 14, 0.35);
      font-family: var(--ws7-toy-caps);
      font-size: 15px;
      font-weight: 900;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      text-align: center;
      line-height: 1.18;
      flex: 0 0 auto;
    }
    .ws7-klaxon-dot {
      width: 11px;
      height: 11px;
      border-radius: 50%;
      background: #FFD166;
      box-shadow: 0 0 10px #FFD166;
      flex: 0 0 auto;
      animation: ws7KlaxonBeacon 0.52s ease-in-out infinite alternate;
    }
    .ws7-style-spot_the_myth .ws7-classic-pads-grid {
      padding: 6px;
      border-radius: 15px;
      background: linear-gradient(135deg, rgba(230, 57, 122, 0.24) 0%, rgba(217, 38, 38, 0.22) 100%);
      box-shadow: inset 0 0 0 2px rgba(230, 57, 122, 0.65);
    }
    .ws7-style-spot_the_myth .ws7-studio-pad {
      --pad-accent: #D61F5E;
      --pad-accent-top: #F24B86;
      --pad-accent-lip: #8C113B;
      --pad-medallion-ink: #FFFDF7;
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        inset 6px 0 0 #E6397A,
        0 4px 0 #B3687E,
        0 7px 16px rgba(42, 6, 20, 0.34);
    }

    /* --- CARD STYLE 5: BINARY_SPLIT / HIGHER_OR_LOWER / BEFORE_OR_AFTER (2-Paddle Duels) --- */
    .ws7-binary-banner {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 5px 12px;
      border-radius: 10px;
      background: linear-gradient(90deg, #007E8C 0%, #5C301B 50%, #D9461A 100%);
      color: #FFFDF7;
      box-shadow: inset 0 0 0 1.8px #FFD166, 0 4px 12px rgba(42, 22, 10, 0.32);
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 900;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      text-align: center;
      flex: 0 0 auto;
    }
    .ws7-style-higher_or_lower .ws7-binary-banner {
      background: linear-gradient(90deg, #007E8C 0%, #6E3B23 50%, #D97706 100%);
    }
    .ws7-style-before_or_after .ws7-binary-banner {
      background: linear-gradient(90deg, #1746A2 0%, #5C301B 50%, #C47A12 100%);
    }
    .ws7-style-higher_or_lower .ws7-binary-paddle[data-side="left"] .ws7-binary-cap {
      background: linear-gradient(180deg, #00A8B5 0%, #00747C 100%);
    }
    .ws7-style-higher_or_lower .ws7-binary-paddle[data-side="right"] .ws7-binary-cap {
      background: linear-gradient(180deg, #F59E0B 0%, #C76F00 100%);
    }
    .ws7-style-before_or_after .ws7-binary-paddle[data-side="left"] .ws7-binary-cap {
      background: linear-gradient(180deg, #2B5EC4 0%, #1746A2 100%);
    }
    .ws7-style-before_or_after .ws7-binary-paddle[data-side="right"] .ws7-binary-cap {
      background: linear-gradient(180deg, #D98A1A 0%, #A95C06 100%);
    }

    /* --- CARD STYLES 7, 8, 9: ODD_ONE_OUT / FINISH_THE_LINE / WHO_WHAT_AM_I (Borderless Editorial Kicker) --- */
    .ws7-cue-style-banner {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 2px 6px 4px;
      border: none;
      background: transparent;
      box-shadow: none;
      font-family: var(--ws7-toy-caps);
      font-size: 13.5px;
      font-weight: 900;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      text-align: center;
      line-height: 1.2;
      color: #ffd56b;
      flex: 0 0 auto;
    }
    .ws7-cue-style-banner--odd {
      color: #ffd56b;
    }
    .ws7-cue-style-banner--line {
      color: #ffe8a3;
    }
    .ws7-style-finish_the_line .ws7-studio-pad {
      box-shadow:
        inset 0 2px 0 #FFFDF7,
        inset 6px 0 0 #D9A441,
        0 4px 0 #9E7C44,
        0 7px 15px rgba(42, 22, 10, 0.26);
    }
    .ws7-style-who_what_am_i .ws7-studio-pad {
      box-shadow:
        inset 0 2px 0 #FFFDF7,
        inset 6px 0 0 #008B94,
        0 4px 0 #8F7648,
        0 7px 15px rgba(42, 22, 10, 0.28);
    }
    .ws7-binary-arena {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 36px minmax(0, 1fr);
      align-items: stretch;
      gap: 6px;
      width: 100%;
    }
    .ws7-binary-vs {
      align-self: center;
      justify-self: center;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: linear-gradient(180deg, #FFE484 0%, #F4A91F 100%);
      color: #141B29;
      box-shadow: inset 0 2px 0 #FFFFFF, 0 3px 0 #9E6300, 0 0 14px rgba(244, 169, 31, 0.65);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: var(--ws7-toy-caps);
      font-size: 15px;
      font-weight: 900;
      letter-spacing: 0.02em;
      z-index: 2;
    }
    .ws7-studio-pad.ws7-binary-paddle {
      flex-direction: column;
      align-items: stretch;
      justify-content: space-between;
      gap: 8px;
      min-height: 118px;
      padding: 0 0 10px 0;
      border-radius: 16px;
      text-align: center;
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        0 5px 0 #BFA576,
        0 10px 22px rgba(30, 20, 14, 0.36);
    }
    .ws7-binary-cap {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      padding: 6px 9px;
      font-family: var(--ws7-toy-caps);
      font-size: clamp(12.5px, 3.4vw, 14.5px);
      font-weight: 900;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      white-space: nowrap;
      color: #FFFDF7;
    }
    .ws7-binary-paddle[data-side="left"] .ws7-binary-cap {
      background: linear-gradient(180deg, #00C2D6 0%, #008B9A 100%);
    }
    .ws7-binary-paddle[data-side="right"] .ws7-binary-cap {
      background: linear-gradient(180deg, #FF855E 0%, #E04B1E 100%);
    }
    .ws7-binary-paddle .ws7-pad-body {
      padding: 2px 11px;
      align-items: center;
      text-align: center;
    }
    .ws7-binary-paddle .ws7-pad-label {
      font-size: clamp(18px, 4.5vw, 22px);
      font-weight: 800;
      line-height: 1.2;
      text-align: center;
    }
    .ws7-binary-paddle[data-long-word="true"] .ws7-pad-label {
      font-size: 14.5px;
      letter-spacing: -0.02em;
      overflow-wrap: break-word;
    }
    .ws7-binary-paddle[data-long-word="true"] .ws7-pad-label {
      font-size: clamp(15.5px, 3.8vw, 19px);
      letter-spacing: -0.01em;
    }
    .ws7-toy-root[data-reduced-motion="true"] .ws7-klaxon-dot,
    .ws7-toy-root[data-reduced-motion="true"] .ws7-bailout-latch.is-armed {
      animation: none !important;
    }
    .ws7-binary-paddle .ws7-pad-tail {
      justify-content: center;
      padding: 0 10px;
      min-height: 22px;
    }

    @container ws7toy (min-width: 540px) {
      .ws7-classic-pads-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }
      .ws7-studio-pad:not(.ws7-binary-paddle) {
        min-height: 64px;
        padding: 10px 15px 10px 12px;
        border-radius: 16px;
      }
      .ws7-pad-medallion {
        flex: 0 0 44px;
        width: 44px;
        height: 44px;
        border-radius: 12px;
        font-size: 20px;
      }
      .ws7-pad-label {
        font-size: clamp(19px, 1.85vw, 21px);
        line-height: 1.24;
      }
      .ws7-studio-pad.ws7-binary-paddle {
        min-height: 136px;
      }
      .ws7-binary-paddle .ws7-pad-label {
        font-size: clamp(20px, 2.2vw, 24px);
      }
    }

    /* Side-by-side CRT Picture Monitor + 2x2 Desk ONLY when bay itself >= 600px (and height > 500px)! */
    @media (min-height: 501px) {
      @container ws7toy (min-width: 600px) {
        .ws7-picture-shell {
          display: grid;
          grid-template-columns: minmax(216px, 240px) minmax(0, 1fr);
          gap: 12px;
          align-items: stretch;
        }
        .ws7-picture-crt {
          flex-direction: column;
          justify-content: center;
          text-align: center;
          padding: 10px;
          gap: 7px;
        }
        .ws7-picture-screen {
          flex: 0 0 auto;
          width: 100%;
          max-width: 224px;
          height: auto;
          aspect-ratio: 16 / 9;
        }
        .ws7-picture-meta {
          align-items: center;
          text-align: center;
        }
      }
    }

    @container ws7toy (max-width: 539px) {
      .ws7-classic-pads-grid {
        gap: 7px;
      }
      .ws7-studio-pad:not(.ws7-binary-paddle) {
        min-height: 54px;
        padding: 6px 11px 6px 9px;
      }
      .ws7-picture-crt {
        padding: 5px 9px;
      }
      .ws7-picture-screen {
        flex: 0 0 136px;
        width: 136px;
        height: auto;
        aspect-ratio: 16 / 9;
      }
    }

    /* ========================================================================
       2. TOY_02_CONFIDENCE_PNEUMATIC — 1966 Double-or-Safe Wager Desk
       ======================================================================== */
    .ws7-pneumatic-rack {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 7px;
      width: 100%;
    }
    @media (min-height: 501px) {
      @container ws7toy (min-width: 600px) {
        .ws7-pneumatic-rack {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }
      }
    }
    .ws7-pneumatic-row {
      display: grid;
      grid-template-columns: 78px minmax(0, 1fr) 78px;
      align-items: stretch;
      gap: 6px;
      padding: 4px;
      border-radius: 14px;
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0) 45%),
        linear-gradient(180deg, #FFFDF8 0%, #FFF6E3 72%, #F2E3C6 100%);
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        0 3px 0 #C5AE84,
        0 6px 14px rgba(30, 20, 14, 0.24);
      transition: transform 0.1s ease, box-shadow 0.12s ease, opacity 0.14s ease;
    }
    @container ws7toy (max-width: 400px) {
      .ws7-pneumatic-row {
        grid-template-columns: 74px minmax(0, 1fr) 74px;
        gap: 4px;
      }
    }
    .ws7-pneumatic-port {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 48px;
      min-width: 64px;
      padding: 4px 5px;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 800;
      line-height: 1.12;
      letter-spacing: 0.02em;
      transition: transform 0.1s ease, filter 0.1s ease, box-shadow 0.1s ease;
    }
    .ws7-pneumatic-port:hover:not(:disabled) {
      filter: brightness(1.08);
      transform: translateY(-1px);
    }
    .ws7-pneumatic-port:active:not(:disabled) {
      transform: translateY(2px);
    }
    .ws7-port-insured {
      background:
        linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 46%),
        linear-gradient(180deg, #00C2D6 0%, #008B9A 100%);
      color: #FFFDF7;
      box-shadow: inset 0 2px 0 rgba(255,255,255,0.52), 0 3px 0 #005E69;
    }
    .ws7-port-spike {
      background:
        linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 46%),
        linear-gradient(180deg, #FF855E 0%, #EB5525 100%);
      color: #FFFDF7;
      box-shadow: inset 0 2px 0 rgba(255,255,255,0.52), 0 3px 0 #A8340E;
    }
    .ws7-pneumatic-slip {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 4px 6px;
      min-width: 0;
      text-align: center;
      gap: 2px;
    }

    /* ========================================================================
       3. TOY_03_VERNIER_DIAL — *Price Is Right* Living Color Range Dial
       ======================================================================== */
    .ws7-vernier-layout {
      display: grid;
      grid-template-columns: 152px minmax(0, 1fr);
      align-items: center;
      justify-content: center;
      gap: 10px;
      width: 100%;
      max-width: 520px;
      margin: 0 auto;
    }
    .ws7-vernier-wheel-box {
      position: relative;
      width: 152px;
      height: 152px;
      margin: 0 auto;
      touch-action: none;
      cursor: grab;
    }
    @container ws7toy (min-width: 460px) {
      .ws7-vernier-layout {
        grid-template-columns: 186px minmax(0, 1fr);
        gap: 16px;
      }
      .ws7-vernier-wheel-box {
        width: 186px;
        height: 186px;
      }
    }
    .ws7-vernier-wheel-box:active {
      cursor: grabbing;
    }
    .ws7-vernier-readout-card {
      width: 100%;
      padding: 2px 0;
      border: none;
      border-radius: 0;
      background: transparent;
      box-shadow: none;
      color: #FFF6E3;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    .ws7-dial-solari-plaque {
      position: relative;
      overflow: hidden;
      padding: 7px 10px;
      border-radius: 12px;
      background:
        linear-gradient(135deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.18) 38%, rgba(255, 255, 255, 0) 52%),
        linear-gradient(180deg, #FFFDF8 0%, #FFF6E3 68%, #ECD8B2 100%);
      border: 2px solid #D9A441;
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        0 0 0 1.5px #5C301B,
        0 4px 0 #8F5B1E,
        0 6px 14px rgba(30, 20, 14, 0.34);
      color: #141B29;
      font-family: var(--ws7-toy-num);
      font-size: clamp(20px, 2.6vw, 25px);
      font-weight: 800;
      text-align: center;
      line-height: 1.15;
    }
    .ws7-range-exact-pill {
      display: none;
      padding: 4px 8px;
      border-radius: 8px;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 900;
      letter-spacing: 0.03em;
      text-align: center;
      line-height: 1.15;
      animation: ws7RevealPop 0.2s ease-out both;
    }
    .ws7-range-exact-pill.is-hit {
      display: block;
      background: #128547;
      color: #FFFFFF;
      box-shadow: 0 0 0 2px #86EFAC, 0 0 14px rgba(34, 197, 94, 0.65);
    }
    .ws7-range-exact-pill.is-miss {
      display: block;
      background: #B91C1C;
      color: #FFFFFF;
      box-shadow: 0 0 0 2px #FFD166, 0 0 14px rgba(239, 68, 68, 0.65);
    }
    .ws7-dial-nudge-pair {
      display: grid;
      grid-template-columns: repeat(2, minmax(48px, 1fr));
      gap: 8px;
    }
    .ws7-step-nudge-btn {
      min-width: 48px;
      min-height: 48px;
      border: none;
      border-radius: 11px;
      background: linear-gradient(180deg, #00C2D6 0%, #008B9A 100%);
      color: #FFFDF7;
      box-shadow: inset 0 2px 0 rgba(255,255,255,0.45), 0 3px 0 #005B66;
      font-family: var(--ws7-toy-caps);
      font-size: 22px;
      font-weight: 900;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.08s ease, filter 0.1s ease;
    }
    .ws7-step-nudge-btn:hover {
      filter: brightness(1.08);
    }
    .ws7-step-nudge-btn:active {
      transform: translateY(2px);
    }
    .ws7-studio-lock-btn {
      min-height: 48px;
      min-width: 96px;
      width: 100%;
      padding: 8px 14px;
      border: none;
      border-radius: 12px;
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0) 48%),
        linear-gradient(180deg, #FF855E 0%, #EB5525 100%);
      color: #FFFDF7;
      box-shadow:
        inset 0 2px 0 rgba(255, 255, 255, 0.52),
        0 4px 0 #A8340E,
        0 6px 14px rgba(235, 85, 37, 0.38);
      font-family: var(--ws7-toy-caps);
      font-size: 16px;
      font-weight: 900;
      letter-spacing: 0.05em;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: transform 0.1s ease, filter 0.1s ease;
    }
    .ws7-studio-lock-btn:hover:not(:disabled) {
      filter: brightness(1.07);
    }
    .ws7-studio-lock-btn:active:not(:disabled) {
      transform: translateY(3px);
      box-shadow: inset 0 2px 0 rgba(255,255,255,0.45), 0 1px 0 #A8340E;
    }
    .ws7-studio-lock-btn:disabled {
      opacity: 0.54;
      cursor: not-allowed;
      filter: saturate(0.55);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32), 0 2px 0 #7C2D12;
    }

    /* ========================================================================
       4. TOY_04_BALANCE_SCALE — Golden Studio Twin-Pan Scale
       ======================================================================== */
    .ws7-scale-stage {
      display: flex;
      flex-direction: column;
      gap: 6px;
      width: 100%;
    }
    .ws7-scale-svg-wrap {
      width: 100%;
      height: clamp(98px, 24vh, 124px);
      background: transparent;
      border: none;
      border-radius: 0;
      box-shadow: none;
      overflow: visible;
    }
    .ws7-weights-rack {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 7px;
      width: 100%;
    }
    @container ws7toy (min-width: 500px) {
      .ws7-weights-rack {
        grid-template-columns: repeat(5, minmax(0, 1fr));
      }
    }
    .ws7-brass-weight {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 54px;
      min-width: 52px;
      padding: 10px 6px 6px;
      border: none;
      border-radius: 12px;
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.58) 0%, rgba(255, 255, 255, 0) 45%),
        linear-gradient(180deg, #FFE082 0%, #F4A91F 72%, #D48806 100%);
      color: #141B29;
      cursor: pointer;
      text-align: center;
      box-shadow:
        inset 0 2px 0 rgba(255, 255, 255, 0.82),
        0 3px 0 #9E6300,
        0 5px 12px rgba(0, 0, 0, 0.28);
      transition: transform 0.12s cubic-bezier(0.22, 1.3, 0.36, 1), box-shadow 0.12s ease, opacity 0.14s ease;
    }
    .ws7-brass-weight::before {
      content: '';
      position: absolute;
      top: 4px;
      left: 50%;
      transform: translateX(-50%);
      width: 24px;
      height: 4px;
      border-radius: 999px;
      background: linear-gradient(180deg, #9E6300 0%, #6E4300 100%);
      box-shadow: 0 1px 0 rgba(255, 255, 255, 0.5);
    }
    .ws7-brass-weight:hover:not(:disabled) {
      transform: translateY(-2px);
      filter: brightness(1.05);
    }
    .ws7-brass-weight:disabled:not(.is-on-pan):not(.is-reveal-correct):not(.is-reveal-wrong):not(.is-fifty-cut) {
      opacity: 0.48;
      cursor: not-allowed;
      filter: saturate(0.62);
    }
    .ws7-brass-weight.is-on-pan {
      transform: translateY(-4px);
      background: linear-gradient(180deg, #FFFDF5 0%, #FFE484 65%, #F4A91F 100%);
      box-shadow:
        0 0 0 3px #00E5FF,
        0 6px 16px rgba(0, 229, 255, 0.48);
    }
    .ws7-brass-weight.is-reveal-correct,
    .ws7-sleeper-slot.is-reveal-correct,
    .ws7-jack-socket.is-reveal-correct,
    .ws7-pin-card.is-reveal-correct,
    .ws7-cyano-legend-btn.is-reveal-correct {
      opacity: 1 !important;
      background: linear-gradient(180deg, #E8FFF1 0%, #B8F7D2 62%, #7CEBA8 100%) !important;
      color: #141B29 !important;
      box-shadow: 0 0 0 3px #22C55E, 0 0 22px rgba(34, 197, 94, 0.8) !important;
    }
    .ws7-brass-weight.is-reveal-wrong,
    .ws7-sleeper-slot.is-reveal-wrong,
    .ws7-jack-socket.is-reveal-wrong,
    .ws7-pin-card.is-reveal-wrong,
    .ws7-cyano-legend-btn.is-reveal-wrong {
      opacity: 1 !important;
      background: linear-gradient(180deg, #FFF0F0 0%, #FFD0CE 62%, #FCA5A5 100%) !important;
      color: #141B29 !important;
      box-shadow: 0 0 0 3px #EF4444, 0 0 20px rgba(239, 68, 68, 0.78) !important;
    }

    /* 5. TOY_05_RELIEF_GLOBE_3D Walnut & Brushed-Brass Turntable Rim */
    .ws7-globe-cradle-frame {
      width: 100%;
      height: clamp(166px, 25vh, 224px);
      border-radius: 15px;
      padding: 4px;
      background:
        linear-gradient(180deg, #7A4426 0%, #4E2712 100%);
      box-shadow:
        inset 0 2px 0 rgba(255, 224, 178, 0.42),
        inset 0 0 0 2px #D6B485,
        0 6px 18px rgba(30, 20, 14, 0.44);
      overflow: hidden;
    }

    /* ========================================================================
       6. TOY_06_FUSE_WIRE_SNIPPER — Studio Cable Cutout + Bank Cash Lever
       ======================================================================== */
    .ws7-fuse-layout {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 110px;
      gap: 8px;
      width: 100%;
      align-items: stretch;
    }
    @container ws7toy (max-width: 400px) {
      .ws7-fuse-layout {
        grid-template-columns: minmax(0, 1fr);
        gap: 7px;
      }
      .ws7-bailout-latch {
        flex-direction: row !important;
        min-height: 48px !important;
        padding: 6px 14px !important;
        gap: 10px !important;
      }
    }
    .ws7-fuse-wires-col {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 6px;
    }
    @media (min-height: 501px) {
      @container ws7toy (min-width: 600px) {
        .ws7-fuse-wires-col {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px;
        }
      }
    }
    .ws7-fuse-wire-btn {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 6px 10px;
      min-height: 48px;
      border: none;
      border-radius: 12px;
      cursor: pointer;
      text-align: left;
      transition: transform 0.1s ease, opacity 0.14s ease, box-shadow 0.12s ease;
    }
    .ws7-fuse-wire-btn:active:not(:disabled) {
      transform: translateY(2px);
    }
    .ws7-fuse-wire-btn.is-snipped {
      opacity: 0.56;
      background: linear-gradient(180deg, #DCE6F0 0%, #C5D3E2 100%);
      cursor: default;
    }
    .ws7-bailout-latch {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 5px;
      min-height: 52px;
      min-width: 96px;
      padding: 8px 8px;
      border: none;
      border-radius: 14px;
      background: linear-gradient(180deg, #6E3B23 0%, #4F2917 100%);
      color: #FFF6E3;
      box-shadow: 0 4px 0 #241309;
      cursor: not-allowed;
      text-align: center;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 800;
      line-height: 1.18;
    }
    .ws7-bailout-latch.is-armed {
      cursor: pointer;
      background: linear-gradient(180deg, #FFD875 0%, #F4A91F 70%, #D48806 100%);
      color: #141B29;
      animation: ws7GoldPulse 0.7s ease-in-out infinite alternate;
    }

    /* ========================================================================
       7. TOY_07_MAIL_SORTER — Studio Mailbag Twin-Chute Sorter
       ======================================================================== */
    .ws7-sorter-layout {
      display: grid;
      grid-template-columns: minmax(88px, 124px) minmax(0, 1fr) minmax(88px, 124px);
      gap: 8px;
      width: 100%;
      min-height: 148px;
      align-items: stretch;
    }
    @container ws7toy (max-width: 400px) {
      .ws7-sorter-layout {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        grid-template-areas:
          "deck deck"
          "left right";
        min-height: 0;
        gap: 8px;
      }
      .ws7-sorter-layout .ws7-sorter-deck {
        grid-area: deck;
        min-height: 92px;
      }
      .ws7-sorter-layout .ws7-chute-btn[data-chute="0"] {
        grid-area: left;
      }
      .ws7-sorter-layout .ws7-chute-btn[data-chute="1"] {
        grid-area: right;
      }
    }
    .ws7-sorter-deck {
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        0 3px 0 #C4AC82,
        0 6px 0 #EFE1C6,
        0 8px 0 #AD956B,
        0 12px 18px rgba(30, 20, 14, 0.34) !important;
    }
    .ws7-sorter-deck.is-sort-hit {
      box-shadow: 0 0 0 3px #22C55E, 0 0 22px rgba(34, 197, 94, 0.72) !important;
    }
    .ws7-sorter-deck.is-sort-miss {
      box-shadow: 0 0 0 3px #EF4444, 0 0 22px rgba(239, 68, 68, 0.72) !important;
    }
    .ws7-chute-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
      min-height: 56px;
      min-width: 84px;
      padding: 10px 8px;
      border: none;
      border-radius: 14px;
      color: #FFFDF7;
      cursor: pointer;
      text-align: center;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 800;
      line-height: 1.2;
      transition: transform 0.1s ease, filter 0.1s ease, box-shadow 0.14s ease;
    }
    .ws7-chute-btn[data-chute="0"] {
      background: linear-gradient(180deg, #00C2D6 0%, #008B9A 100%);
      box-shadow: inset 0 2px 0 rgba(255,255,255,0.48), 0 4px 0 #005C66;
    }
    .ws7-chute-btn[data-chute="1"] {
      background: linear-gradient(180deg, #FF855E 0%, #EB5525 100%);
      box-shadow: inset 0 2px 0 rgba(255,255,255,0.48), 0 4px 0 #A8340E;
    }
    .ws7-chute-btn.is-lifeline-hint {
      box-shadow: 0 0 0 3px #FFD166, 0 0 22px rgba(255, 209, 102, 0.85);
    }
    .ws7-chute-btn:hover {
      filter: brightness(1.08);
    }
    .ws7-chute-btn:active {
      transform: translateY(2px);
    }

    /* ========================================================================
       8. TOY_08_CHRONOLOGY_RAIL — 1966 Time-Tunnel Broadcast Timeline
       ======================================================================== */
    .ws7-chrono-layout {
      display: flex;
      flex-direction: column;
      gap: 8px;
      width: 100%;
    }
    .ws7-sleepers-row {
      position: relative;
      display: grid;
      gap: 6px;
      width: 100%;
    }
    .ws7-sleepers-row::before {
      content: '';
      position: absolute;
      left: 6px;
      right: 6px;
      bottom: 2px;
      height: 4px;
      border-radius: 999px;
      background: linear-gradient(90deg, #9E6300 0%, #FFD166 50%, #9E6300 100%);
      opacity: 0.55;
      pointer-events: none;
    }
    @container ws7toy (max-width: 400px) {
      .ws7-sleepers-row {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      }
    }
    .ws7-chrono-year-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-top: 2px;
      padding: 1px 6px;
      border-radius: 5px;
      background: #5C301B;
      color: #FFD166;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 900;
      letter-spacing: 0.03em;
    }
    .ws7-sleeper-slot {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 52px;
      min-width: 52px;
      padding: 5px 6px;
      border: none;
      border-bottom: 4px solid #F4A91F;
      border-radius: 10px 10px 4px 4px;
      background: rgba(255, 246, 227, 0.08);
      color: #FFD166;
      text-align: center;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 800;
      line-height: 1.16;
      transition: transform 0.14s cubic-bezier(0.22, 1.3, 0.36, 1);
    }
    .ws7-sleeper-slot.is-filled {
      border: none;
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 45%),
        linear-gradient(180deg, #FFFDF7 0%, #FFF6E3 72%, #F2E3C6 100%);
      box-shadow: inset 0 2px 0 #FFFFFF, 0 3px 0 #C5AE84;
      color: #141B29;
      cursor: pointer;
    }
    .ws7-plaques-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 7px;
      width: 100%;
    }
    .ws7-plaque-btn {
      min-height: 50px;
      padding: 7px 10px;
      cursor: pointer;
      text-align: left;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      gap: 4px;
      transition: transform 0.1s ease, opacity 0.14s ease;
    }
    .ws7-plaque-btn:active {
      transform: translateY(2px);
    }
    .ws7-plaque-btn.is-placed {
      opacity: 0.32;
      pointer-events: none;
    }

    /* ========================================================================
       9. TOY_09_SWITCHBOARD_PATCHBAY — 1966 Network Control Patchboard
       ======================================================================== */
    .ws7-patchbay-stage {
      position: relative;
      display: grid;
      grid-template-columns: minmax(110px, 1fr) 48px minmax(110px, 1fr);
      gap: 0;
      width: 100%;
      padding: 6px;
      border-radius: 13px;
      background:
        radial-gradient(circle at 8px 8px, #FFD166 1.8px, #7A4426 2.6px, transparent 3px),
        radial-gradient(circle at calc(100% - 8px) 8px, #FFD166 1.8px, #7A4426 2.6px, transparent 3px),
        radial-gradient(circle at 8px calc(100% - 8px), #FFD166 1.8px, #7A4426 2.6px, transparent 3px),
        radial-gradient(circle at calc(100% - 8px) calc(100% - 8px), #FFD166 1.8px, #7A4426 2.6px, transparent 3px),
        linear-gradient(180deg, rgba(110, 59, 35, 0.42) 0%, rgba(44, 24, 16, 0.68) 100%);
      box-shadow: inset 0 0 0 1.8px rgba(244, 169, 31, 0.45), 0 5px 14px rgba(30, 20, 14, 0.34);
      align-items: stretch;
    }
    .ws7-patch-col {
      display: flex;
      flex-direction: column;
      justify-content: space-around;
      gap: 5px;
      z-index: 2;
    }
    .ws7-caller-plug, .ws7-jack-socket {
      min-height: 48px;
      padding: 6px 9px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      text-align: left;
      font-size: 14.5px;
      font-weight: 700;
      line-height: 1.18;
    }
    .ws7-caller-plug.is-armed {
      box-shadow:
        0 0 0 3px #FFD166,
        0 0 18px rgba(255, 209, 102, 0.78);
    }

    /* ========================================================================
       10. TOY_10_CLIFFHANGERS_THROTTLE — Alpine Mountain Range Slider
       ======================================================================== */
    .ws7-cliff-layout {
      display: flex;
      flex-direction: column;
      gap: 8px;
      width: 100%;
    }
    .ws7-cliff-controls-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 124px;
      gap: 10px;
      align-items: center;
    }
    @container ws7toy (max-width: 400px) {
      .ws7-cliff-controls-row {
        grid-template-columns: minmax(0, 1fr) 110px;
        gap: 8px;
      }
    }
    .ws7-throttle-track {
      position: relative;
      width: 100%;
      min-height: 52px;
      border-radius: 0;
      background: transparent;
      box-shadow: none;
      touch-action: none;
      cursor: ew-resize;
      display: flex;
      align-items: center;
      padding: 0 24px;
    }

    /* ========================================================================
       11. TOY_11_MISSING_VOWELS_WHEEL — *Concentration / Wheel* Letter Board
       ======================================================================== */
    .ws7-vowels-layout {
      display: flex;
      flex-direction: column;
      gap: 8px;
      width: 100%;
    }
    .ws7-solari-rack {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 6px 14px;
      padding: 8px 10px;
      min-height: 54px;
      border-radius: 12px;
      background: linear-gradient(180deg, rgba(79, 41, 23, 0.88) 0%, rgba(110, 59, 35, 0.78) 100%);
      border-bottom: 3px solid #F4A91F;
      box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.45);
    }
    .ws7-solari-word {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex-wrap: nowrap;
    }
    .ws7-flap-tile {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 24px;
      height: 34px;
      padding: 0 5px;
      border-radius: 6px;
      background: linear-gradient(180deg, #FFFFFF 0%, #FFF6E3 48%, #EFE0BE 52%, #FFF6E3 100%);
      box-shadow: inset 0 1.5px 0 #FFFFFF, 0 2px 0 #B8A27A;
      color: #141B29;
      font-family: var(--ws7-toy-caps);
      font-size: 16px;
      font-weight: 900;
      line-height: 1;
    }
    .ws7-flap-tile::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      top: 50%;
      height: 1.2px;
      background:
        radial-gradient(circle at 3px 50%, #7E6842 1.4px, transparent 1.7px),
        radial-gradient(circle at calc(100% - 3px) 50%, #7E6842 1.4px, transparent 1.7px),
        rgba(20, 27, 41, 0.28);
      pointer-events: none;
    }
    .ws7-flap-tile.is-blank {
      background: linear-gradient(180deg, #FFE896 0%, #F4A91F 100%);
      box-shadow: 0 2px 0 #A86B00, 0 0 10px rgba(255, 209, 102, 0.6);
      color: #141B29;
    }
    .ws7-flap-tile.is-revealed {
      background: linear-gradient(180deg, #FFFDF5 0%, #7EF2AD 100%);
      animation: ws7VowelPop 0.24s ease-out both;
    }
    .ws7-drums-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      width: 100%;
    }
    .ws7-vowel-drum {
      min-height: 52px;
      padding: 8px 10px;
      border: none;
      border-radius: 13px;
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 45%),
        linear-gradient(180deg, #FFFDF8 0%, #FFF6E3 70%, #F2E3C6 100%);
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        inset 5px 0 0 #F4A91F,
        0 3px 0 #C5AE84,
        0 6px 14px rgba(30, 20, 14, 0.24);
      color: #141B29;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      font-family: var(--ws7-toy-num);
      font-size: 16px;
      font-weight: 800;
      letter-spacing: 0.05em;
      line-height: 1.2;
      transition: transform 0.1s ease, box-shadow 0.1s ease, opacity 0.14s ease;
    }
    .ws7-vowel-drum:hover:not(:disabled) {
      transform: translateY(-1px);
    }
    .ws7-vowel-drum:active:not(:disabled) {
      transform: translateY(2px);
    }
    .ws7-vowel-drum .ws7-choice-copy {
      display: inline;
      text-align: center;
      line-height: 1.5;
    }
    .ws7-vowel-tile {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 24px;
      height: 28px;
      padding: 0 5px;
      margin: 1px 1.5px;
      border-radius: 5px;
      background: linear-gradient(180deg, #FFFDF7 0%, #FFE896 100%);
      border: 1.5px solid #C89228;
      box-shadow: 0 2px 0 #8A5A16, inset 0 1px 0 #FFFFFF;
      font-family: var(--ws7-toy-num);
      font-size: 15px;
      font-weight: 900;
      letter-spacing: 0.02em;
      color: #141B29;
      vertical-align: middle;
    }

    /* ========================================================================
       12. TOY_12_CONSPIRACY_LASSO — 3x3 Pop-Modernist TV Lightboard
       ======================================================================== */
    .ws7-corkboard {
      position: relative;
      width: 100%;
      padding: 2px 0;
      border-radius: 0;
      background: transparent;
      box-shadow: none;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      grid-template-rows: repeat(3, minmax(48px, 1fr));
      gap: 7px;
      touch-action: none;
    }
    .ws7-pin-card {
      position: relative;
      min-height: 50px;
      padding: 10px 6px 5px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      text-align: center;
      cursor: pointer;
      z-index: 1;
      font-family: var(--ws7-toy-sans);
      font-size: 14.5px;
      font-weight: 800;
      line-height: 1.16;
      color: #141B29;
      transition: transform 0.1s ease, box-shadow 0.12s ease, opacity 0.14s ease;
    }
    .ws7-pin-card.is-lassoed {
      transform: translateY(-2px);
      background: linear-gradient(180deg, #FFFDF5 0%, #FFE89E 100%);
      box-shadow: 0 0 0 3px #FF6738, 0 5px 14px rgba(255, 103, 56, 0.5);
    }
    .ws7-brass-tack {
      position: absolute;
      top: 3px;
      left: 50%;
      transform: translateX(-50%);
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: radial-gradient(circle at 32% 30%, #FFFFFF 0%, #FF6738 48%, #9E1F0C 100%);
      box-shadow: 0 0 0 1.5px #FFD166, 0 2px 3px rgba(30, 20, 14, 0.55);
    }

    /* ========================================================================
       13. TOY_13_CYANOTYPE_LOUPE — 1966 RCA Color TV Visual Monitor
       ======================================================================== */
    .ws7-cyano-outer {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    @media (min-height: 501px) {
      @container ws7toy (min-width: 580px) {
        .ws7-cyano-outer[data-has-legend="true"] {
          display: grid;
          grid-template-columns: minmax(300px, 1.18fr) minmax(220px, 1fr);
          gap: 12px;
          align-items: center;
        }
        .ws7-cyano-legend-grid {
          grid-template-columns: minmax(0, 1fr);
        }
      }
    }
    .ws7-cyanotype-wrap {
      position: relative;
      width: 100%;
      height: clamp(162px, 27vh, 222px);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border-radius: 14px;
      padding: 4px;
      background:
        radial-gradient(circle at 7px 7px, #FFE484 1.6px, #4E2712 2.4px, transparent 2.8px),
        radial-gradient(circle at calc(100% - 7px) 7px, #FFE484 1.6px, #4E2712 2.4px, transparent 2.8px),
        radial-gradient(circle at 7px calc(100% - 7px), #FFE484 1.6px, #4E2712 2.4px, transparent 2.8px),
        radial-gradient(circle at calc(100% - 7px) calc(100% - 7px), #FFE484 1.6px, #4E2712 2.4px, transparent 2.8px),
        repeating-linear-gradient(
          92deg,
          rgba(255, 224, 178, 0.06) 0px,
          rgba(255, 224, 178, 0.06) 3px,
          rgba(34, 14, 4, 0.09) 3px,
          rgba(34, 14, 4, 0.09) 8px
        ),
        linear-gradient(180deg, #8A4D2A 0%, #63341A 56%, #4A2410 100%);
      box-shadow:
        inset 0 2px 0 rgba(255, 224, 178, 0.45),
        inset 0 0 0 2px #D6B485,
        0 6px 18px rgba(30, 20, 14, 0.45);
    }
    .ws7-cyanotype-wrap::after {
      content: '';
      position: absolute;
      inset: 4px 4px auto 4px;
      height: 22%;
      border-radius: 10px 10px 40% 40%;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0) 100%);
      pointer-events: none;
    }
    .ws7-cyano-legend-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 7px;
      width: 100%;
    }
    .ws7-cyano-legend-btn {
      min-height: 48px;
      padding: 6px 10px;
      display: flex;
      flex-direction: column;
      align-items: stretch;
      justify-content: center;
      gap: 3px;
      cursor: pointer;
      text-align: left;
      transition: transform 0.1s ease, opacity 0.14s ease;
    }
    .ws7-cyano-legend-btn:active:not(:disabled) {
      transform: translateY(2px);
    }

    /* ========================================================================
       14. TOY_14_FOUR_SHUTTER_REEL — 1966 *Laugh-In* Pop-Color 4-Shutter Wall
       ======================================================================== */
    .ws7-shutter-layout {
      display: flex;
      flex-direction: column;
      gap: 8px;
      width: 100%;
    }
    .ws7-shutter-top {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 108px;
      gap: 8px;
      align-items: stretch;
    }
    @container ws7toy (max-width: 400px) {
      .ws7-shutter-top {
        grid-template-columns: minmax(0, 1fr) 98px;
        gap: 6px;
      }
    }
    .ws7-shutters-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      grid-template-rows: repeat(2, minmax(44px, 1fr));
      gap: 6px;
    }
    .ws7-shutter-window {
      position: relative;
      padding: 6px 8px;
      border-radius: 11px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      font-family: var(--ws7-toy-sans);
      font-size: 14.5px;
      font-weight: 800;
      line-height: 1.18;
      min-height: 44px;
    }
    .ws7-shutter-window.is-closed::before {
      content: '';
      position: absolute;
      inset: 4px 6px;
      border-radius: 6px;
      background: repeating-linear-gradient(
        180deg,
        rgba(255, 255, 255, 0.14) 0px,
        rgba(255, 255, 255, 0.14) 2px,
        rgba(0, 0, 0, 0.12) 2px,
        rgba(0, 0, 0, 0.12) 7px
      );
      pointer-events: none;
    }
    .ws7-shutter-window.is-closed::after {
      content: '';
      position: absolute;
      bottom: 4px;
      left: 50%;
      transform: translateX(-50%);
      width: 14px;
      height: 4px;
      border-radius: 999px;
      background: linear-gradient(180deg, #FFE484 0%, #B87000 100%);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.45);
      pointer-events: none;
    }
    .ws7-shutter-window.is-closed > span {
      position: relative;
      z-index: 1;
    }
    .ws7-shutter-window.is-newly-opened {
      animation: ws7ShutterOpen 0.22s cubic-bezier(0.22, 1.2, 0.36, 1) both;
    }
    .ws7-shutter-window.is-closed[data-shutter-tone="0"] {
      background: linear-gradient(180deg, #00C2D6 0%, #008594 100%);
      color: #FFFDF7;
      box-shadow: inset 0 2px 0 rgba(255,255,255,0.45), 0 3px 0 #005863;
    }
    .ws7-shutter-window.is-closed[data-shutter-tone="1"] {
      background: linear-gradient(180deg, #FFCB52 0%, #E89B0C 100%);
      color: #141B29;
      box-shadow: inset 0 2px 0 rgba(255,255,255,0.6), 0 3px 0 #A36800;
    }
    .ws7-shutter-window.is-closed[data-shutter-tone="2"] {
      background: linear-gradient(180deg, #3B79F2 0%, #1746A2 100%);
      color: #FFFDF7;
      box-shadow: inset 0 2px 0 rgba(255,255,255,0.45), 0 3px 0 #123884;
    }
    .ws7-shutter-window.is-closed[data-shutter-tone="3"] {
      background: linear-gradient(180deg, #F45B96 0%, #C92663 100%);
      color: #FFFDF7;
      box-shadow: inset 0 2px 0 rgba(255,255,255,0.45), 0 3px 0 #8C1541;
    }
    .ws7-crack-lever {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      min-height: 52px;
      min-width: 96px;
      padding: 6px 6px;
      border: none;
      border-radius: 13px;
      background: linear-gradient(180deg, #FF855E 0%, #EB5525 100%);
      box-shadow: inset 0 2px 0 rgba(255,255,255,0.48), 0 4px 0 #A8340E;
      color: #FFFDF7;
      cursor: pointer;
      text-align: center;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 900;
      line-height: 1.15;
    }
    .ws7-crack-lever:disabled {
      opacity: 0.72;
      background: linear-gradient(180deg, #008B94 0%, #005A63 100%);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28);
      cursor: default;
    }
    .ws7-shutter-ladder-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 9px;
      border-radius: 999px;
      font-family: var(--ws7-toy-caps);
      font-size: 14.5px;
      font-weight: 900;
      letter-spacing: 0.03em;
      line-height: 1.15;
      white-space: nowrap;
      transition: background 0.16s ease, box-shadow 0.16s ease, color 0.16s ease;
    }
    .ws7-shutter-ladder-badge[data-tier="2.0"] {
      background: linear-gradient(90deg, #FF6B35 0%, #F2A922 100%);
      color: #141B29;
      box-shadow: inset 0 1.5px 0 rgba(255, 255, 255, 0.7), 0 0 14px rgba(255, 184, 48, 0.75);
    }
    .ws7-shutter-ladder-badge[data-tier="1.6"] {
      background: linear-gradient(90deg, #00A8B8 0%, #008B94 100%);
      color: #FFFDF7;
      box-shadow: inset 0 0 0 1.5px #FFD166, 0 0 10px rgba(0, 196, 212, 0.5);
    }
    .ws7-shutter-ladder-badge[data-tier="1.3"] {
      background: linear-gradient(90deg, #2563EB 0%, #1746A2 100%);
      color: #FFFDF7;
      box-shadow: inset 0 0 0 1.5px #FFD166;
    }
    .ws7-shutter-ladder-badge[data-tier="1.0"] {
      background: rgba(44, 24, 16, 0.92);
      color: #FFF6E3;
      box-shadow: inset 0 0 0 1.5px rgba(255, 209, 102, 0.55);
    }
    .ws7-shutter-keys {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 7px;
    }
    .ws7-shutter-key-btn {
      min-height: 48px;
      padding: 6px 10px;
      cursor: pointer;
      text-align: left;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      transition: transform 0.1s ease, box-shadow 0.12s ease, opacity 0.14s ease;
    }

    /* ========================================================================
       Compact Mobile Portrait (360x640 / 390x660 / <=700px height WITH Lifeline Bar + Twist Flare):
       ZERO scrollY/scrollX overflow AND generous breathing room across ALL 14 toys!
       ======================================================================== */
    @media (max-height: 700px) and (orientation: portrait) {
      .ws7-toy-root {
        gap: 4px;
      }
      .ws7-showcase-prompt {
        padding: 0 2px;
        font-size: 13.5px;
        line-height: 1.15;
      }
      .ws7-lifeline-ribbon {
        padding: 2px 7px;
        gap: 4px;
        line-height: 1.12;
      }
      .ws7-classic-pads-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 6px;
      }
      .ws7-studio-pad:not(.ws7-binary-paddle) {
        min-height: 48px;
        padding: 5px 8px 5px 7px;
        gap: 7px;
      }
      .ws7-pad-medallion {
        flex: 0 0 32px;
        width: 32px;
        height: 32px;
        border-radius: 9px;
        font-size: 16px;
      }
      .ws7-pad-label {
        font-size: clamp(14.5px, 3.8vw, 16.5px);
        line-height: 1.18;
      }
      .ws7-studio-pad.ws7-binary-paddle {
        min-height: 104px;
      }
      .ws7-picture-shell {
        gap: 5px;
      }
      .ws7-picture-crt {
        padding: 4px 8px;
        gap: 8px;
      }
      .ws7-picture-screen {
        flex: 0 0 104px;
        width: 104px;
        height: auto;
        aspect-ratio: 16 / 9;
      }
      .ws7-style-picture_monitor .ws7-classic-pads-grid {
        gap: 5px;
      }
      .ws7-style-picture_monitor .ws7-studio-pad:not(.ws7-binary-paddle) {
        min-height: 48px;
        padding: 4px 8px 4px 7px;
      }
      .ws7-pneumatic-rack {
        gap: 4px;
      }
      .ws7-pneumatic-row {
        padding: 2px 3px;
        gap: 4px;
      }
      .ws7-pneumatic-port {
        min-height: 48px;
        padding: 2px 5px;
      }
      .ws7-vernier-wheel-box {
        width: 148px;
        height: 148px;
      }
      .ws7-scale-svg-wrap {
        height: 78px;
      }
      .ws7-brass-weight {
        min-height: 48px;
        padding: 5px 4px 4px;
      }
      .ws7-fuse-wires-col {
        gap: 5px;
      }
      .ws7-sorter-layout {
        min-height: 122px;
      }
      .ws7-chrono-layout {
        gap: 4px;
      }
      .ws7-sleeper-slot {
        min-height: 48px;
        padding: 3px 5px;
      }
      .ws7-plaque-btn {
        min-height: 48px;
        padding: 4px 7px;
      }
      .ws7-patchbay-stage {
        padding: 3px 6px;
      }
      .ws7-patch-col {
        gap: 3px;
      }
      .ws7-caller-plug, .ws7-jack-socket {
        min-height: 48px;
        padding: 2px 7px;
      }
      .ws7-corkboard {
        padding: 4px;
        gap: 4px;
        grid-template-rows: repeat(3, minmax(48px, 1fr));
      }
      .ws7-pin-card {
        min-height: 48px;
        padding: 6px 4px 3px;
      }
      .ws7-cyano-outer {
        gap: 4px;
      }
      .ws7-cyanotype-wrap {
        height: 108px;
      }
      .ws7-cyano-legend-grid {
        gap: 4px;
      }
      .ws7-cyano-legend-btn {
        min-height: 48px;
        padding: 3px 7px;
        gap: 1px;
      }
    }

    @media (max-width: 480px) {
      .ws7-binary-banner,
      .ws7-cue-style-banner {
        gap: 6px;
        padding: 5px 8px;
        font-size: 13px;
        letter-spacing: 0.02em;
        line-height: 1.18;
      }
      .ws7-binary-banner > span,
      .ws7-cue-style-banner > span {
        min-width: 0;
      }
    }

    /* ========================================================================
       Compact Mobile Landscape (844x390 / <=500px height):
       ZERO scrollbars inside <=326px right column, EVERY button >=48px, >=14.5px!
       ======================================================================== */
    @media (max-height: 500px) and (orientation: landscape) {
      .ws7-toy-root {
        gap: 4px;
      }
      .ws7-lifeline-ribbon {
        padding: 2px 7px;
        gap: 4px;
        line-height: 1.12;
      }
      .ws7-showcase-prompt {
        padding: 0 2px;
        font-size: 14.5px;
      }
      .ws7-wire-masthead,
      .ws7-klaxon-banner,
      .ws7-binary-banner {
        padding: 3px 9px;
      }
      .ws7-picture-crt {
        padding: 4px 8px;
        gap: 8px;
      }
      .ws7-picture-screen {
        flex: 0 0 112px;
        width: 112px;
        height: auto;
        aspect-ratio: 16 / 9;
      }
      .ws7-picture-dials {
        display: none;
      }
      .ws7-choice-copy {
        font-size: 14.5px;
        line-height: 1.15;
      }
      .ws7-classic-pads-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 5px;
      }
      .ws7-studio-pad:not(.ws7-binary-paddle) {
        min-height: 46px;
        gap: 7px;
        padding: 5px 9px 5px 8px;
      }
      .ws7-studio-pad.ws7-binary-paddle {
        min-height: 98px;
      }
      .ws7-pad-medallion {
        flex: 0 0 34px;
        width: 34px;
        height: 34px;
        border-radius: 9px;
        font-size: 16px;
      }
      .ws7-pad-body {
        padding-right: 4px;
      }
      .ws7-pad-label {
        font-size: clamp(14.5px, 1.75vw, 16.5px);
        line-height: 1.18;
      }
      .ws7-studio-pad[data-long-word="true"] .ws7-pad-label {
        font-size: 14.5px;
        letter-spacing: -0.02em;
        overflow-wrap: break-word;
      }
      .ws7-pad-lamp {
        flex: 0 0 10px;
        width: 10px;
        height: 10px;
      }
      .ws7-pneumatic-rack {
        gap: 4px;
      }
      .ws7-pneumatic-row {
        padding: 2px 3px;
        gap: 4px;
      }
      .ws7-pneumatic-port {
        min-height: 48px;
        padding: 2px 4px;
      }
      .ws7-pneumatic-slip {
        padding: 2px 4px;
      }
      .ws7-vernier-layout {
        grid-template-columns: 158px minmax(0, 1fr);
        gap: 10px;
      }
      .ws7-vernier-wheel-box {
        width: 158px;
        height: 158px;
      }
      .ws7-vernier-readout-card {
        padding: 4px 6px;
        gap: 5px;
      }
      .ws7-scale-svg-wrap {
        height: 78px;
      }
      .ws7-brass-weight {
        min-height: 48px;
        padding: 6px 4px 4px;
      }
      .ws7-fuse-wires-col {
        gap: 5px;
      }
      .ws7-sorter-layout {
        min-height: 130px;
      }
      .ws7-sleeper-slot {
        min-height: 48px;
        padding: 4px 5px;
      }
      .ws7-plaques-grid {
        gap: 5px;
      }
      .ws7-plaque-btn {
        min-height: 48px;
        padding: 5px 8px;
      }
      .ws7-patchbay-stage {
        padding: 3px 6px;
      }
      .ws7-patch-col {
        gap: 3px;
      }
      .ws7-caller-plug, .ws7-jack-socket {
        min-height: 48px;
        padding: 2px 7px;
      }
      .ws7-solari-rack {
        min-height: 48px;
        padding: 5px 8px;
      }
      .ws7-flap-tile {
        height: 28px;
        font-size: 15px;
      }
      .ws7-drums-grid {
        gap: 5px;
      }
      .ws7-vowel-drum {
        min-height: 48px;
        padding: 5px 8px;
      }
      .ws7-corkboard {
        padding: 4px;
        gap: 5px;
        grid-template-rows: repeat(3, minmax(48px, 1fr));
      }
      .ws7-pin-card {
        min-height: 48px;
        padding: 8px 4px 3px;
      }
      .ws7-cyano-outer {
        gap: 4px;
      }
      .ws7-cyanotype-wrap {
        height: 118px;
      }
      .ws7-cyano-legend-grid {
        gap: 4px;
      }
      .ws7-cyano-legend-btn {
        min-height: 48px;
        padding: 3px 7px;
        gap: 1px;
      }
      .ws7-shutters-grid {
        grid-template-rows: repeat(2, minmax(38px, 1fr));
        gap: 4px;
      }
      .ws7-shutter-window {
        min-height: 38px;
        padding: 3px 6px;
      }
      .ws7-shutter-keys {
        gap: 5px;
      }
      .ws7-shutter-key-btn {
        min-height: 48px;
        padding: 4px 8px;
      }
    }
  `)}function K(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ni(){return'<svg width="15" height="15" viewBox="0 0 18 18" fill="none" style="flex:0 0 auto;display:inline-block;vertical-align:-2px;" aria-hidden="true"><circle cx="4.6" cy="4.8" r="2.3" stroke="currentColor" stroke-width="1.8"/><circle cx="4.6" cy="13.2" r="2.3" stroke="currentColor" stroke-width="1.8"/><path d="M6.6,6.1 L15.5,12.8 M6.6,11.9 L15.5,5.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>'}function Ie(){return'<svg width="15" height="15" viewBox="0 0 18 18" fill="currentColor" style="flex:0 0 auto;display:inline-block;vertical-align:-2px;" aria-hidden="true"><rect x="2" y="9" width="3.6" height="7" rx="1"/><rect x="7.2" y="3" width="3.6" height="13" rx="1"/><rect x="12.4" y="6.2" width="3.6" height="9.8" rx="1"/></svg>'}const qt=/^(?:u\.?\s*s\.?\s*(?:highway|hwy|route|rte)|interstate|i-|highway|hwy|route|rte|state\s+route|sr|channel|ch\.?|apollo|studio|stage|floor|pier|no\.?|#|flight|sts-|episode|ep\.?|season|act|round|turn|level|tier|grade|class|mark|mk\.?|type|model|room|suite|deck|gate|track|line|platform|exit|milepost|ward|district|precinct|station|base|zone|sector|box|curtain|door|vault|safe|number)\b/i;function ft(s,e){const t=e.trim();return t?/^[$£€¥]$/.test(t)?`${t}${s}`:/^(?:%|¢|°[FC]?|′|″)$/.test(t)?`${s}${t}`:t==="#"||/^i-$/i.test(t)||/^sts-$/i.test(t)?`${t}${s}`:qt.test(t)?`${t} ${s}`:`${s} ${t}`:s}function $t(s,e,t,i=" – "){const o=t.trim();return o?/^[$£€¥]$/.test(o)||o==="#"||/^i-$/i.test(o)||/^sts-$/i.test(o)?`${o}${s}${i}${o}${e}`:/^(?:%|¢|°[FC]?|′|″)$/.test(o)?`${s}${o}${i}${e}${o}`:qt.test(o)?`${o} ${s}${i}${e}`:`${s}${i}${e} ${o}`:`${s}${i}${e}`}function qe(s,e){const t=s.closest(".ws7-question-chassis");if(!t)return;const i=e??s.querySelector(".ws7-toy-root")?.dataset.cardStyle,o=t.querySelector('[data-role="core-question-ribbon"]')??t.querySelector(".ws7-balanced-copy");if(o){const f=o.textContent??"",u=/(\[\s*_+\s*\])/.test(f),d=i==="BEFORE_OR_AFTER";if(u&&!o.querySelector(".ws7-blank-nowrap")||d&&!o.querySelector(".ws7-time-emphasis")){const x=d?/(\[\s*_+\s*\]|\b(?:FIRST|EARLIER|BEFORE|LATER|AFTER|LAST)\b)/g:/(\[\s*_+\s*\])/g,g=d&&/\b(?:FIRST|EARLIER|BEFORE|LATER|AFTER|LAST)\b/.test(f),P=d&&!g?/(\[\s*_+\s*\]|\b(?:first|earlier|before|later|after|last)\b(?!\s+or\s+(?:after|before)\??))/gi:x;if(P.test(f)){P.lastIndex=0;const $=document.createDocumentFragment();let _=0,j;for(;(j=P.exec(f))!==null;){j.index>_&&$.appendChild(document.createTextNode(f.slice(_,j.index)));const B=j[1];if(/^\[\s*_+\s*\]$/.test(B)){const z=document.createElement("span");z.className="ws7-blank-nowrap ws11-ribbon-blank",z.textContent=B.replace(/\s+/g," "),$.appendChild(z)}else{const z=document.createElement("span"),V=/^(FIRST|EARLIER|BEFORE)$/i.test(B);z.className=`ws7-time-emphasis ${V?"ws7-time-emphasis--early":"ws7-time-emphasis--late"}`,z.textContent=B,$.appendChild(z)}_=j.index+j[0].length}_<f.length&&$.appendChild(document.createTextNode(f.slice(_))),o.textContent="",o.appendChild($)}}}t.querySelectorAll(".ws7-lifeline-btn").forEach(f=>{if(f.querySelector(".ws7-lifeline-copy-stack"))return;const u=(f.textContent??"").trim();if(u){if(f.dataset.lifeline==="fifty-fifty"||/✂/.test(u)){const d=u.replace(/✂\uFE0F?\s*/g,"").trim();f.innerHTML=`<span style="display:inline-flex;align-items:center;justify-content:center;gap:6px;">${Ni()}<span>${K(d)}</span></span>`}else if(f.dataset.lifeline==="audience-poll"||/📊/.test(u)){const d=u.replace(/📊\s*/g,"").trim();f.innerHTML=`<span style="display:inline-flex;align-items:center;justify-content:center;gap:6px;">${Ie()}<span>${K(d)}</span></span>`}}})}function ve(s,e){const t=document.createElement("div");t.className="ws7-showcase-prompt";const i='<svg width="15" height="15" viewBox="0 0 18 18" style="flex:0 0 auto;vertical-align:-2px;" aria-hidden="true"><polygon points="9,0.5 11,6.2 17.5,5 12.6,9 17.5,13 11,11.8 9,17.5 7,11.8 0.5,13 5.4,9 0.5,5 7,6.2" fill="#FFD166"/><circle cx="9" cy="9" r="2.2" fill="#FFFDF7"/></svg>';return t.innerHTML=`<span class="ws7-showcase-star" style="display:inline-flex;align-items:center;gap:4px;">${i}TV BONUS</span><span>${K(e)}</span>`,s.appendChild(t),t}function je(s,e){const t=Math.max(0,Math.min(100,Math.round(s)));return`
    <div class="ws7-poll-badge" data-leader="${e?"true":"false"}">
      <span class="ws7-poll-track"><span class="ws7-poll-fill" style="width:${t}%"></span></span>
      <span class="ws7-poll-pct">${e?"★ ":""}${t}%</span>
    </div>
  `}function We(s,e,t=new Set){const i=[],o=[e.waiverPruneIdx,e.anchorIdx,(s+1)%4,(s+2)%4,(s+3)%4,e.poisonedFixIdx];for(const l of o)if(l>=0&&l<4&&l!==s&&!t.has(l)&&!i.includes(l)&&(i.push(l),i.length===2))break;return i}function Xe(s,e){const t=new Map;if(e.length===0)return t;const i=e.map((d,x)=>{const g=s.length===e.length&&e.length<4?s[x]:s[d];return typeof g=="number"&&Number.isFinite(g)?Math.max(0,g):0}),o=i.reduce((d,x)=>d+x,0);if(o<=0){const d=Math.floor(100/e.length);let x=100-d*e.length;return e.forEach(g=>{t.set(g,d+(x>0?1:0)),x>0&&(x-=1)}),t}let l=0,f=0;const u=i.map((d,x)=>{const g=Math.round(d/o*100);return l+=g,d>i[f]&&(f=x),g});return l!==100&&(u[f]=Math.max(0,u[f]+(100-l))),e.forEach((d,x)=>{t.set(d,u[x])}),t}function Re(s){let e=s.querySelector(".ws7-meta-row");if(e||(e=document.createElement("div"),e.className="ws7-meta-row",(s.querySelector(".ws7-pad-body")??s).appendChild(e)),e.querySelector(".ws7-stamp-void")?.remove(),!e.querySelector(".ws7-stamp-fifty")){const t=document.createElement("span");t.className="ws7-stamp-fifty",t.textContent="50/50 CUT",e.appendChild(t)}}function Ne(s,e,t){const i=[];if(t.pruneActive&&e===s.waiverPruneIdx){const o=!!s.isKlaxonMyth||t.cardStyle==="SPOT_THE_MYTH"||s.cardStyle==="SPOT_THE_MYTH",l=o?"ELIMINATED":"VOID";i.push(`<span class="ws7-stamp-void"${o?' data-myth-elim="true"':""}>${l}</span>`)}return typeof t.canaryTickIdx=="number"&&e===t.canaryTickIdx&&i.push('<span class="ws7-canary-tick"><svg width="14" height="13" viewBox="0 0 14 12" fill="none" aria-hidden="true"><path d="M1.5 6.5L5.2 10L12.5 1.8" stroke="#005A9C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>CANARY TIP</span>'),t.uvLoupeActive&&e===s.poisonedFixIdx&&i.push('<span class="ws7-uv-poison">RIGGED TRAP</span>'),`<div class="ws7-meta-row">${i.join("")}</div>`}function wt(s,e,t,i=""){const o=e===s.answerIdx,l=s.choices[e]??"",f=s.choices[s.answerIdx];return{isCorrect:o,accuracyRatio:o?1:0,chipMultiplier:t,chosenSummary:i?`${i} ${l}`:l,trueAnswerDisplay:f,triggeredKlaxon:!o&&!!s.isKlaxonMyth,fellForPoisonedFix:!o&&e===s.poisonedFixIdx}}function Ht(s){if(s.numeric)return s.numeric;const e=Number.parseFloat(s.choices[s.answerIdx].replace(/[^0-9.-]/g,"")),t=Number.isFinite(e)?e:50,i=Math.max(20,Math.abs(t)*.8),o=Math.round(t-i*.5),l=Math.round(t+i*.5);return{target:t,min:o,max:Math.max(o+10,l),step:1,unit:""}}function Oi(s){return s.balance?s.balance:{unit:"G",targetSum:100,weights:[{label:s.choices[s.answerIdx],value:60},{label:"Counterweight",value:40},{label:s.choices[(s.answerIdx+1)%4],value:25},{label:s.choices[(s.answerIdx+2)%4],value:55},{label:s.choices[(s.answerIdx+3)%4],value:85}],validPair:[0,1]}}function $i(s){return s.geo?s.geo:{lat:37.9715,lng:23.7257,landmarkLabel:s.choices[s.answerIdx],regionHint:"MEDITERRANEAN BASIN"}}function Hi(s){return s.sorter&&s.sorter.items.length>=4?s.sorter:{chuteALabel:"TRUE FACT",chuteBLabel:"FALSE CLAIM",items:[{label:s.choices[s.answerIdx],chute:0},{label:s.choices[(s.answerIdx+1)%4],chute:1},{label:s.choices[(s.answerIdx+2)%4],chute:1},{label:s.choices[(s.answerIdx+3)%4],chute:1}]}}function _i(s){return s.chronology&&s.chronology.events.length>=3?s.chronology:{events:[{label:s.choices[0],year:1850,displayYear:"1850"},{label:s.choices[1],year:1905,displayYear:"1905"},{label:s.choices[2],year:1957,displayYear:"1957"},{label:s.choices[3],year:1989,displayYear:"1989"}]}}function zi(s){return s.patchbay?s.patchbay:{callers:["CHANNEL 1","CHANNEL 2","CHANNEL 3"],jacks:s.choices,correctMapping:[s.answerIdx,(s.answerIdx+1)%4,(s.answerIdx+2)%4]}}function Gi(s){if(s.vowels)return s.vowels;const e=s.choices[s.answerIdx].toUpperCase(),t=[],i=Array.from(e).map(P=>"AEIOU".includes(P)?(t.push(P),"_"):P),o=t.length>0?t:["A","E","I"],l=o.join("-"),f=["A","E","I","O","U"],u=[],d=new Set([l]);for(let P=1;P<=8&&u.length<3;P++){const $=o.map((_,j)=>{const B=Math.max(0,f.indexOf(_));return f[(B+P+j%2)%5]}).join("-");d.has($)||(d.add($),u.push($))}for(;u.length<3;)u.push(`A-O-U-${u.length+1}`);const x=["","","",""];let g=0;for(let P=0;P<4;P++)x[P]=P===s.answerIdx?l:u[g++];return{maskedDisplay:i.join(""),fullAnswer:e,vowelChoices:x,correctChoiceIdx:s.answerIdx}}function Yi(s){if(s.lasso&&s.lasso.cards.length>=9)return s.lasso;const e=s.choices[s.answerIdx];return{connectionPrompt:"Tap the 3 connected Studio Cards!",cards:[e,s.choices[(s.answerIdx+1)%4],`${e} II`,s.choices[(s.answerIdx+2)%4],`${e} III`,s.choices[(s.answerIdx+3)%4],"Studio Decoy A","Studio Decoy B","Studio Decoy C"],triadIndices:[0,2,4]}}function Ui(s){return s.cyanotype?s.cyanotype:{plateId:s.category,targetZoneIdx:Math.abs(s.qid)%8,targetZoneName:s.choices[s.answerIdx]}}function rs(s,e,t,i={},o=()=>{}){Pi(),s.innerHTML="",qe(s);const l=t==="TOY_01_KNIFE_SWITCH"?Ri(e,i):"CLASSIC_CUE",f=!!i.isClutchMoment,u=document.createElement("div");u.className=`ws7-toy-root ws7-toy-${t.toLowerCase()} ws7-style-${l.toLowerCase()}`,u.dataset.toyId=t,u.dataset.cardStyle=l,u.dataset.reducedMotion=i.reducedMotion?"true":"false",s.appendChild(u),qe(s,l);let d=!1,x=!1,g=!1;const P=()=>typeof performance<"u"?performance.now():Date.now();let $=P()+320,_=!1;const j=[],B=[],z=[],V=a=>{if(P()<$){_=!1,a.preventDefault(),a.stopPropagation(),a.stopImmediatePropagation();return}_=!0},ne=a=>{(P()<$||!_)&&(a.preventDefault(),a.stopPropagation(),a.stopImmediatePropagation())},we=a=>{(P()<$||a.detail>0&&!_)&&(a.preventDefault(),a.stopPropagation(),a.stopImmediatePropagation())},Pe=a=>{P()<$&&(a.preventDefault(),a.stopPropagation(),a.stopImmediatePropagation())};u.addEventListener("pointerdown",V,!0),u.addEventListener("pointerup",ne,!0),u.addEventListener("click",we,!0),u.addEventListener("keydown",Pe,!0),B.push(()=>{u.removeEventListener("pointerdown",V,!0),u.removeEventListener("pointerup",ne,!0),u.removeEventListener("click",we,!0),u.removeEventListener("keydown",Pe,!0)});const W=()=>P()>=$,Oe=(a,y)=>{const m=i.reducedMotion?Math.min(80,y):y,F=window.setTimeout(()=>{g||a()},m);j.push(F)},me=(a,y,m=140)=>{const F=i.reducedMotion?Math.min(y,m):y,b=window.setTimeout(()=>{g||a()},F);j.push(b)},Fe=a=>{d||g||(d=!0,o(a))},fe=a=>{if(d||x||g)return;x=!0,a.containerEl.classList.add("is-console-locked"),a.containerEl.querySelectorAll("button").forEach(S=>{S.disabled=!0}),a.chosenEl.classList.add("is-thrown","is-amber-lock"),f&&!i.reducedMotion&&a.chosenEl.classList.add("is-clutch-lock");let y=null;f&&a.chosenTailSlot&&(y=document.createElement("span"),y.className="ws7-lock-badge",y.textContent="LOCKED IN...",a.chosenTailSlot.prepend(y)),i.onLockInStart?.(f),i.onTactileSfx?.(a.sfx);const m=f&&!i.turboMode&&!i.reducedMotion,F=m?950:160,b=m?280:f?240:290;me(()=>{if(g||d)return;a.chosenEl.classList.remove("is-amber-lock","is-clutch-lock"),y&&y.parentElement&&y.remove();const S=(R,H,M)=>{if(!R)return;R.querySelectorAll(".ws7-tally-badge, .ws7-lock-badge").forEach(v=>v.remove());const I=document.createElement("span");I.className=`ws7-tally-badge ${H==="correct"?"is-correct":"is-wrong"}`,I.textContent=M,R.prepend(I)};a.isCorrect?(a.chosenEl.classList.add("is-reveal-correct"),S(a.chosenTailSlot,"correct","✓")):(a.chosenEl.classList.add("is-reveal-wrong"),S(a.chosenTailSlot,"wrong","✗"),a.correctEl&&a.correctEl!==a.chosenEl&&(a.correctEl.classList.add("is-reveal-correct"),S(a.correctTailSlot,"correct","✓"))),a.onBeat2Extra?.(),i.onRevealFlash?.(a.isCorrect),me(()=>{Fe(a.resolution)},b,160)},F,f?220:100)};let Ae=null,xe=()=>[],de=()=>{};const ae=(a,y)=>{const m=u.querySelector(`.ws7-lifeline-ribbon[data-kind="${a}"]`);if(m){m.innerHTML=y;return}const F=document.createElement("div");F.className="ws7-lifeline-ribbon",F.dataset.kind=a,F.innerHTML=y;const b=u.querySelector(".ws7-showcase-prompt");b&&b.nextSibling?u.insertBefore(F,b.nextSibling):b?b.after(F):u.prepend(F)},ye=!!s.closest(".ws7-question-chassis");switch(t){case"TOY_01_KNIFE_SWITCH":{const a=new Set,y=new Map,m=new Map,F=new Map,b=[],S=jt(l);let R;if(S){const H=l==="HIGHER_OR_LOWER",M=l==="BEFORE_OR_AFTER",I=document.createElement("div");I.className="ws7-binary-arena ws7-knife-grid",u.appendChild(I),R=I;const v=e.poisonedFixIdx!==e.answerIdx?e.poisonedFixIdx:(e.answerIdx+1)%4,L=(Math.abs(e.qid)+e.answerIdx)%2===0?[e.answerIdx,v]:[v,e.answerIdx],k=["left","right"],A=H?"SIDE A":M?"PICK A":"CHOICE A",E=H?"SIDE B":M?"PICK B":"CHOICE B",r=H?"OR":"VS";L.forEach((n,h)=>{b.push(n);const c=k[h],p=e.choices[n],N=c==="left"?`<span style="display:inline-flex;align-items:center;gap:5px;"><svg width="9" height="10" viewBox="0 0 10 12" fill="currentColor" style="flex:0 0 auto;" aria-hidden="true"><polygon points="9,1 1,6 9,11"/></svg><span>${A}</span></span>`:`<span style="display:inline-flex;align-items:center;gap:5px;"><span>${E}</span><svg width="9" height="10" viewBox="0 0 10 12" fill="currentColor" style="flex:0 0 auto;" aria-hidden="true"><polygon points="1,1 9,6 1,11"/></svg></span>`,D=document.createElement("button");D.type="button",D.className="ws7-studio-pad ws7-knife-bay ws7-binary-paddle",D.dataset.choiceIdx=String(n),D.dataset.padTone=c==="left"?"0":"3",D.dataset.side=c,/\S{13,}/.test(p)&&(D.dataset.longWord="true"),i.reducedMotion||(D.dataset.animated="true",D.style.animationDelay=`${h*45}ms`),D.setAttribute("aria-label",`${c==="left"?"Left":"Right"} Choice: ${p}`),D.innerHTML=`
            <span class="ws7-binary-cap" aria-hidden="true">
              ${N}
            </span>
            <span class="ws7-pad-body">
              <span class="ws7-pad-label">${K(p)}</span>
              ${Ne(e,n,i)}
              <div class="ws7-poll-slot"></div>
            </span>
            <span class="ws7-pad-tail"><span class="ws7-pad-lamp" aria-hidden="true"></span></span>
          `;const U=D.querySelector(".ws7-pad-tail"),q=D.querySelector(".ws7-poll-slot");if(y.set(n,D),m.set(n,U),F.set(n,q),D.addEventListener("pointerenter",O=>{O.pointerType==="mouse"&&!d&&!x&&!g&&i.onTactileSfx?.("TICK")}),D.addEventListener("click",O=>{if(d||x||g||a.has(n)||!W()||O.detail>0&&!_)return;const G=wt(e,n,1);fe({containerEl:I,chosenEl:D,correctEl:y.get(e.answerIdx)??null,chosenTailSlot:U,correctTailSlot:m.get(e.answerIdx)??null,isCorrect:G.isCorrect,sfx:"THROW_SNAP",resolution:G})}),I.appendChild(D),h===0){const O=document.createElement("div");O.className="ws7-binary-vs",O.setAttribute("aria-hidden","true"),O.textContent=r,I.appendChild(O)}})}else{let H=u;if(l==="PICTURE_MONITOR"){const v=document.createElement("div");v.className="ws7-picture-shell";const C=Bi({qid:e.qid,category:e.category,stem:e.stem,cardStyle:e.cardStyle,choices:[...e.choices],answer:e.choices[e.answerIdx]}),L=document.createElement("div");L.className="ws7-picture-crt";const k=C.isBespokeVisualPlate?C.deskLabel:C.deskSubtitle??Mi[e.category]??e.category,A=C.isBespokeVisualPlate?"CH 6 · VISUAL PLATE":"CATEGORY DESK MONITOR";L.innerHTML=`
            <div class="ws7-picture-screen">${C.html}</div>
            <div class="ws7-picture-meta">
              <span class="ws7-picture-ch-tag"><span class="ws7-picture-onair-led" aria-hidden="true"></span>${K(A)}<span class="ws7-picture-color-dots" aria-hidden="true"><i style="background:#00C4D4;"></i><i style="background:#FFD166;"></i><i style="background:#FF6B35;"></i><i style="background:#E6397A;"></i></span></span>
              <span class="ws7-picture-sub">${K(k)}</span>
            </div>
            <div class="ws7-picture-dials" aria-hidden="true">
              <span class="ws7-crt-knob"></span>
              <span class="ws7-crt-knob"></span>
            </div>
          `,v.appendChild(L),u.appendChild(v),H=v}const M=document.createElement("div");M.className="ws7-classic-pads-grid ws7-knife-grid",H.appendChild(M),R=M;const I=e.choices.some(v=>/\S{15,}/.test(v));e.choices.forEach((v,C)=>{b.push(C);const L=gt[C]??String(C+1),k=document.createElement("button");k.type="button",k.className="ws7-studio-pad ws7-knife-bay",k.dataset.choiceIdx=String(C),k.dataset.padTone=String(C%4),(I||/\S{15,}/.test(v))&&(k.dataset.longWord="true"),i.reducedMotion||(k.dataset.animated="true",k.style.animationDelay=`${C*32}ms`),k.setAttribute("aria-label",`Option ${L}: ${v}`),k.innerHTML=`
            <span class="ws7-pad-medallion" aria-hidden="true">${L}</span>
            <span class="ws7-pad-body">
              <span class="ws7-pad-label">${K(v)}</span>
              ${Ne(e,C,i)}
              <div class="ws7-poll-slot"></div>
            </span>
            <span class="ws7-pad-tail"><span class="ws7-pad-lamp" aria-hidden="true"></span></span>
          `;const A=k.querySelector(".ws7-pad-tail"),E=k.querySelector(".ws7-poll-slot");y.set(C,k),m.set(C,A),F.set(C,E),k.addEventListener("pointerenter",r=>{r.pointerType==="mouse"&&!d&&!x&&!g&&i.onTactileSfx?.("TICK")}),k.addEventListener("click",r=>{if(d||x||g||a.has(C)||!W()||r.detail>0&&!_)return;const n=wt(e,C,1);fe({containerEl:R,chosenEl:k,correctEl:y.get(e.answerIdx)??null,chosenTailSlot:A,correctTailSlot:m.get(e.answerIdx)??null,isCorrect:n.isCorrect,sfx:"THROW_SNAP",resolution:n})}),M.appendChild(k)})}xe=()=>{if(d||x||g)return[];const H=S?b.filter(M=>M!==e.answerIdx).slice(0,1):We(e.answerIdx,e,a);for(const M of H){a.add(M);const I=y.get(M);if(I){I.classList.add("is-fifty-cut"),I.disabled=!0,I.setAttribute("aria-disabled","true"),Re(I);const v=F.get(M);v&&(v.classList.remove("is-visible"),v.innerHTML="")}}return i.onTactileSfx?.("SHUTTER_CLACK"),H},de=H=>{if(d||x||g)return;const M=b.filter(C=>!a.has(C)),I=Xe(H,M);let v=-1;I.forEach(C=>{C>v&&(v=C)}),b.forEach(C=>{const L=F.get(C);if(!L)return;if(a.has(C)){L.classList.remove("is-visible"),L.innerHTML="";return}const k=I.get(C)??0;L.innerHTML=je(k,k===v&&v>0),L.classList.add("is-visible")}),i.onTactileSfx?.("DETENT")};break}case"TOY_02_CONFIDENCE_PNEUMATIC":{const a=ve(u,"Pick SAFE 0.75× or BOLD 1.25×!"),y=document.createElement("span");y.className="ws7-pneumatic-gauge",y.setAttribute("aria-hidden","true"),y.innerHTML=`
        <svg width="42" height="22" viewBox="0 0 42 22">
          <path d="M5,19 A16,16 0 0,1 37,19" fill="#4F2917" stroke="#FFD166" stroke-width="2"/>
          <path d="M7,19 A14,14 0 0,1 21,5" fill="none" stroke="#00C2D6" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M21,5 A14,14 0 0,1 35,19" fill="none" stroke="#FF6738" stroke-width="3.2" stroke-linecap="round"/>
          <line class="ws7-pneumatic-gauge-needle" x1="21" y1="19" x2="21" y2="7" stroke="#FFFDF7" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="21" cy="19" r="3" fill="#FFD166"/>
        </svg>
      `,a.appendChild(y);const m=y.querySelector(".ws7-pneumatic-gauge-needle"),F=document.createElement("div");F.className="ws7-pneumatic-rack",u.appendChild(F);const b=i.dayJob==="VEGAS_ACTUARY"?" +EV":"",S=new Set,R=[],H=[],M=[];e.choices.forEach((I,v)=>{const C=document.createElement("div");C.className="ws7-pneumatic-row",C.dataset.choiceIdx=String(v);const L=document.createElement("button");L.type="button",L.className="ws7-pneumatic-port ws7-port-insured",L.dataset.portKind="INSURED",L.dataset.choiceIdx=String(v),L.innerHTML='<span style="white-space:nowrap;">0.75×</span><span style="white-space:nowrap;">SAFE</span>';const k=document.createElement("div");k.className="ws7-pneumatic-slip",k.innerHTML=`
          <div class="ws7-choice-copy">${K(I)}</div>
          ${Ne(e,v,i)}
          <div class="ws7-poll-slot"></div>
          <div class="ws7-pneumatic-tail"></div>
        `;const A=document.createElement("button");A.type="button",A.className="ws7-pneumatic-port ws7-port-spike",A.dataset.portKind="SPIKE",A.dataset.choiceIdx=String(v),A.innerHTML=`<span style="white-space:nowrap;">1.25×</span><span style="white-space:nowrap;">BOLD${b}</span>`;const E=k.querySelector(".ws7-pneumatic-tail"),r=k.querySelector(".ws7-poll-slot");R.push(C),H.push(E),M.push(r);const n=(h,c)=>{if(d||x||g||S.has(v)||!W())return;m&&(m.style.transform=h===.75?"rotate(-50deg)":"rotate(54deg)");const p=wt(e,v,h,`[${c}]`);fe({containerEl:F,chosenEl:C,correctEl:R[e.answerIdx]??null,chosenTailSlot:E,correctTailSlot:H[e.answerIdx]??null,isCorrect:p.isCorrect,sfx:"PNEUMATIC_THUNK",resolution:p})};L.addEventListener("click",()=>n(.75,"0.75x SAFE")),A.addEventListener("click",()=>n(1.25,"1.25x BOLD")),C.append(L,k,A),F.appendChild(C)}),xe=()=>{if(d||x||g)return[];const I=We(e.answerIdx,e,S);for(const v of I){S.add(v);const C=R[v];C&&(C.classList.add("is-fifty-cut"),C.querySelectorAll("button").forEach(L=>{L.disabled=!0}),Re(C),M[v].classList.remove("is-visible"),M[v].innerHTML="")}return i.onTactileSfx?.("SHUTTER_CLACK"),I},de=I=>{if(d||x||g)return;const v=[0,1,2,3].filter(k=>!S.has(k)),C=Xe(I,v);let L=-1;C.forEach(k=>{k>L&&(L=k)}),[0,1,2,3].forEach(k=>{const A=M[k];if(S.has(k)){A.classList.remove("is-visible"),A.innerHTML="";return}const E=C.get(k)??0;A.innerHTML=je(E,E===L&&L>0),A.classList.add("is-visible")}),i.onTactileSfx?.("DETENT")};break}case"TOY_03_VERNIER_DIAL":{ve(u,"Spin the Range Dial & tap LOCK IN!");const a=Ht(e),y=Math.max(1e-6,a.max-a.min),m=a.step>0?a.step:1,F=m<1?String(m).split(".")[1]?.length??1:0;let b=a.min+y*.5;b=Math.min(a.max,Math.max(a.min,Math.round(b/m)*m));const S=Y=>ft(Y.toFixed(F),a.unit??""),R=Y=>-140+Math.max(0,Math.min(1,(Y-a.min)/y))*280,H=R(a.target),M=R(a.target-y*.18),I=R(a.target+y*.18),v=R(a.target-y*.08),C=R(a.target+y*.08),L=(H-90)*Math.PI/180,k=100+Math.cos(L)*82,A=100+Math.sin(L)*82,E=document.createElement("div");E.className="ws7-vernier-layout",u.appendChild(E);const r=document.createElement("div");r.className="ws7-vernier-wheel-box";const n=document.createElement("div");n.className="ws7-vernier-readout-card";const h=2*Math.PI*92,c=[];for(let Y=0;Y<40;Y++){const ie=Y/40*Math.PI*2,re=Y%5===0?60:68,se=77;c.push(`<line x1="${(100+Math.cos(ie)*re).toFixed(1)}" y1="${(100+Math.sin(ie)*re).toFixed(1)}" x2="${(100+Math.cos(ie)*se).toFixed(1)}" y2="${(100+Math.sin(ie)*se).toFixed(1)}" stroke="#141B29" stroke-width="${Y%5===0?2.6:1.3}" stroke-linecap="round"/>`)}const p=[],w=17;for(let Y=0;Y<w;Y++){const re=(-140+Y/(w-1)*280-90)*Math.PI/180,se=100+Math.cos(re)*89,Ye=100+Math.sin(re)*89;p.push(`<circle class="ws7-dial-bulb" data-bulb-idx="${Y}" cx="${se.toFixed(1)}" cy="${Ye.toFixed(1)}" r="3.3" fill="#6E3B23" stroke="#241309" stroke-width="1"/>`)}r.innerHTML=`
        <svg viewBox="0 0 200 200" width="100%" height="100%" style="display:block;overflow:visible;">
          <defs>
            <radialGradient id="ws7RangeDialCream" cx="46%" cy="38%" r="60%">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="68%" stop-color="#FFF4DA"/>
              <stop offset="100%" stop-color="#EBD7B2"/>
            </radialGradient>
            <filter id="ws7GoldMarkerGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="0" stdDeviation="3.2" flood-color="#FFD166" flood-opacity="0.95"/>
            </filter>
          </defs>
          <!-- Living Color Bezel Halo + #11 Marquee Bulbs -->
          <circle cx="100" cy="100" r="95" fill="#3E2012" stroke="#D9A441" stroke-width="2.5"/>
          <circle class="ws7-dial-lock-arc" cx="100" cy="100" r="92" fill="none" stroke="#16A34A" stroke-width="6" stroke-linecap="round"
            stroke-dasharray="${h.toFixed(1)}" stroke-dashoffset="${h.toFixed(1)}" transform="rotate(-90 100 100)"/>
          <g class="ws7-dial-bulbs">${p.join("")}</g>
          <!-- Top Atomic Tangerine Studio Pointer -->
          <polygon points="100,21 91,3 109,3" fill="#FF6738" stroke="#FFFDF7" stroke-width="1.6"/>
          <!-- Rotating 1966 Tricolor Studio Rotor -->
          <g class="ws7-dial-rotor" transform="rotate(0 100 100)">
            <circle cx="100" cy="100" r="80" fill="url(#ws7RangeDialCream)" stroke="#F4A91F" stroke-width="3.5"/>
            <path d="M100,100 L45,45 A78,78 0 0,1 155,45 Z" fill="#0096A6" fill-opacity="0.22"/>
            <path d="M100,100 L155,45 A78,78 0 0,1 171,131 Z" fill="#F4A91F" fill-opacity="0.25"/>
            ${c.join("")}
            <!-- Sculpted Needle Arm & Hub -->
            <polygon points="100,26 95,94 105,94" fill="#FF6738"/>
            <circle cx="100" cy="40" r="9.5" fill="#FFFDF7" stroke="#FF6738" stroke-width="2.5"/>
            <circle cx="100" cy="100" r="22" fill="#3E2012" stroke="#FFD166" stroke-width="3"/>
            <circle cx="100" cy="100" r="8" fill="#00C2D6"/>
          </g>
          <!-- Curved Acrylic Crystal Specular Reflection -->
          <path d="M46,56 A68,68 0 0,1 146,48" fill="none" stroke="#FFFFFF" stroke-opacity="0.42" stroke-width="4" stroke-linecap="round" pointer-events="none"/>
          <!-- 50/50 Narrowed Range Zone Arc (hidden until lifeline triggered) -->
          <path class="ws7-dial-fifty-arc" d="" fill="none" stroke="#00E5FF" stroke-width="7.5" stroke-opacity="0" stroke-linecap="round"/>
          <!-- Audience Poll Crowd Estimate Pin (hidden until lifeline triggered) -->
          <g class="ws7-dial-poll-pin" opacity="0">
            <polygon points="100,8 93,20 107,20" fill="#00E5FF" stroke="#FFFFFF" stroke-width="1.4"/>
          </g>
          <!-- Price-Is-Right Range Game Reveal: Green Tolerance Band + Glowing Gold Exact Marker -->
          <g class="ws7-dial-reveal-group" opacity="0" style="transition:opacity 0.22s ease-out;">
            <path class="ws7-dial-tol-outer" d="${ut(100,100,82,M,I)}" fill="none" stroke="#4ADE80" stroke-width="10" stroke-opacity="0.62" stroke-linecap="round"/>
            <path class="ws7-dial-tol-inner" d="${ut(100,100,82,v,C)}" fill="none" stroke="#16A34A" stroke-width="10.5" stroke-linecap="round"/>
            <g class="ws7-dial-exact-marker" filter="url(#ws7GoldMarkerGlow)">
              <line x1="100" y1="100" x2="${k.toFixed(1)}" y2="${A.toFixed(1)}" stroke="#FFD166" stroke-width="3.6" stroke-linecap="round"/>
              <circle cx="${k.toFixed(1)}" cy="${A.toFixed(1)}" r="8.2" fill="#FFD166" stroke="#FFFFFF" stroke-width="2.2"/>
              <circle cx="${k.toFixed(1)}" cy="${A.toFixed(1)}" r="3.2" fill="#1E140E"/>
            </g>
          </g>
        </svg>
      `,n.innerHTML=`
        <div class="ws7-dial-range-label" style="font-family:var(--ws7-toy-caps);font-size:14.5px;font-weight:800;color:#FFD166;letter-spacing:0.04em;text-align:center;">
          ${K($t(a.min,a.max,a.unit??""))}
        </div>
        <div class="ws7-dial-value ws7-dial-solari-plaque"></div>
        <div class="ws7-range-exact-pill"></div>
        <div class="ws7-dial-nudge-pair">
          <button type="button" class="ws7-step-nudge-btn" data-step-dir="-1" aria-label="Decrease value">−</button>
          <button type="button" class="ws7-step-nudge-btn" data-step-dir="1" aria-label="Increase value">+</button>
        </div>
        <button type="button" class="ws7-studio-lock-btn ws7-dial-lock-btn">LOCK IN!</button>
      `,E.append(r,n);const T=r.querySelector(".ws7-dial-rotor"),N=r.querySelector(".ws7-dial-lock-arc"),D=r.querySelector(".ws7-dial-reveal-group"),U=r.querySelector(".ws7-dial-fifty-arc"),q=r.querySelector(".ws7-dial-poll-pin"),O=Array.from(r.querySelectorAll(".ws7-dial-bulb")),G=n.querySelector(".ws7-dial-value"),Z=n.querySelector(".ws7-range-exact-pill"),J=n.querySelector(".ws7-dial-lock-btn"),te=n.querySelectorAll(".ws7-step-nudge-btn");let pe=-140+(b-a.min)/y*280,he=pe,Te=0,Se=0,De=0;const $e=Y=>{T.setAttribute("transform",`rotate(${Y.toFixed(2)} 100 100)`);const ie=Math.max(0,Math.min(1,(Y+140)/280)),re=Math.round(ie*(w-1));O.forEach((se,Ye)=>{const Je=Ye<=re;se.setAttribute("fill",Je?"#FFD166":"#6E3B23"),se.setAttribute("r",Je?"3.8":"3.1")})},Qe=Y=>{if(g)return;const ie=Math.min(.032,Math.max(.001,(Y-De)*.001));De=Y;const re=(pe-he)*280;if(Te=(Te+re*ie)*Math.exp(-20*ie),he+=Te*ie,Math.abs(pe-he)<.08&&Math.abs(Te)<.4){he=pe,Te=0,$e(he),Se=0;return}$e(he),Se=requestAnimationFrame(Qe)},Me=(Y=!1)=>{if(pe=-140+(b-a.min)/y*280,G.textContent=S(b),!Y&&!i.reducedMotion&&(G.classList.remove("is-detent-pop"),G.offsetWidth,G.classList.add("is-detent-pop")),Y||i.reducedMotion){he=pe,Te=0,$e(he);return}Se||(De=performance.now(),Se=requestAnimationFrame(Qe))};Me(!0),B.push(()=>{Se&&cancelAnimationFrame(Se)});let X=!1,Q=null,oe=0;z.push(()=>{X=!1,Q=null});const Ee=()=>{if(d||x||g||!W())return;x=!0,i.onLockInStart?.(f),i.onTactileSfx?.("THROW_SNAP");const Y=Math.abs(b-a.target)/y;let ie=0,re=0;Y<=.08?(ie=1,re=1):Y<=.18&&(ie=.6,re=.6);const se=ie>0;N.style.stroke=se?"#22C55E":"#EF4444",N.style.strokeDashoffset="0",D.setAttribute("opacity","1"),J.disabled=!0,J.textContent=se?"✓ IN THE RANGE!":"✗ OFF RANGE",J.style.background=se?"linear-gradient(180deg, #16A34A 0%, #0E7A3D 100%)":"linear-gradient(180deg, #DC2626 0%, #991B1B 100%)",Z.textContent=`★ EXACT: ${S(a.target)}`,Z.className=`ws7-range-exact-pill ${se?"is-hit":"is-miss"}`,i.onRevealFlash?.(se),me(()=>{Fe({isCorrect:se,accuracyRatio:ie,chipMultiplier:re,chosenSummary:S(b),trueAnswerDisplay:S(a.target),triggeredKlaxon:!se&&!!e.isKlaxonMyth,fellForPoisonedFix:!1})},420,240)};te.forEach(Y=>{Y.addEventListener("click",()=>{if(d||x||g||!W())return;const ie=Number(Y.dataset.stepDir??1),re=Math.max(m,Number((y/40).toFixed(F))||m),se=Math.round((b+ie*re)/m)*m;b=Math.max(a.min,Math.min(a.max,Number(se.toFixed(F)))),i.onTactileSfx?.("DETENT"),Me(!1)})}),J.addEventListener("click",Ee);const Ce=(Y,ie,re)=>{const se=r.getBoundingClientRect(),Ye=se.left+se.width*.5,Je=se.top+se.height*.5,kt=Y-Ye,vt=ie-Je,At=Math.hypot(kt,vt),et=Math.atan2(vt,kt);if(re&&At>18){let ke=(et+Math.PI*.5)*180/Math.PI;ke>180&&(ke-=360),ke<-180&&(ke+=360);const Ue=Math.max(0,Math.min(1,(ke+140)/280)),He=Math.round((a.min+Ue*y)/m)*m;b=Math.max(a.min,Math.min(a.max,Number(He.toFixed(F)))),Q=et,i.onTactileSfx?.("DETENT"),Me(!1);return}if(Q!==null&&At>16){let ke=et-Q;ke>Math.PI&&(ke-=Math.PI*2),ke<-Math.PI&&(ke+=Math.PI*2);const Ue=ke/(280*Math.PI/180)*y,He=Math.max(a.min,Math.min(a.max,b+Ue)),Ct=Math.round(He/m)*m;Ct!==b&&(b=Number(Ct.toFixed(F)),i.onTactileSfx?.("DETENT"),Me(!1)),Q=et}else{const ke=Y-oe,Ue=Math.max(a.min,Math.min(a.max,b+ke/160*y)),He=Math.round(Ue/m)*m;He!==b&&(b=Number(He.toFixed(F)),i.onTactileSfx?.("DETENT"),Me(!1))}oe=Y};r.addEventListener("pointerdown",Y=>{if(!(d||x||g||!W())){X=!0,oe=Y.clientX,Q=null;try{r.setPointerCapture(Y.pointerId)}catch{}Ce(Y.clientX,Y.clientY,!0)}}),r.addEventListener("pointermove",Y=>{!X||d||x||g||Ce(Y.clientX,Y.clientY,!1)});const Et=Y=>{if(!(!X||d||g)){X=!1;try{r.hasPointerCapture(Y.pointerId)&&r.releasePointerCapture(Y.pointerId)}catch{}}};r.addEventListener("pointerup",Et),r.addEventListener("pointercancel",Et),xe=()=>{if(d||x||g)return[];const Y=(Math.abs(e.qid)%5-2)*.04*y,ie=Math.max(a.min,Math.round((a.target-y*.18+Y)/m)*m),re=Math.min(a.max,Math.round((a.target+y*.18+Y)/m)*m);return U.setAttribute("d",ut(100,100,82,R(ie),R(re))),U.setAttribute("stroke-opacity","0.88"),ae("fifty",`<span class="ws7-stamp-fifty">NARROW RANGE</span><span>TARGET ZONE: ${K(S(ie))} – ${K(S(re))}</span>`),i.onTactileSfx?.("SHUTTER_CLACK"),[0,1]},de=Y=>{if(d||x||g)return;const ie=e.qid%2===0?1:-1,re=Math.max(a.min,Math.min(a.max,Math.round((a.target+ie*y*.045)/m)*m)),se=Math.max(58,Math.min(88,Math.round(Math.max(...Y,68))));q.setAttribute("transform",`rotate(${R(re).toFixed(1)} 100 100)`),q.setAttribute("opacity","1"),ae("poll",`<span style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">${Ie()} STUDIO POLL (${se}% CONSENSUS): AROUND <strong style="color:#FFD166;">${K(S(re))}</strong></span>`),i.onTactileSfx?.("DETENT")};break}case"TOY_04_BALANCE_SCALE":{const a=Oi(e),y=!!e.balance,m=a.unit?` ${a.unit}`:"";ye||ve(u,y?`Tap 2 Weights summing to ${a.targetSum}${m}, then tap LOCK IN!`:"Pair True Answer (60 G) + Counterweight (40 G) for 100 G, then LOCK IN!");const F=[],b=new Set,S=document.createElement("div");S.className="ws7-scale-svg-wrap";const R=document.createElement("div");R.className="ws7-scale-stage",S.innerHTML=`
        <svg viewBox="0 0 420 124" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="ws12ScaleBrassPost" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#B8760E"/>
              <stop offset="35%" stop-color="#FFE48F"/>
              <stop offset="68%" stop-color="#F2A922"/>
              <stop offset="100%" stop-color="#8F5605"/>
            </linearGradient>
            <linearGradient id="ws12ScaleBrassBeam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#FFF5C8"/>
              <stop offset="48%" stop-color="#F4A91F"/>
              <stop offset="100%" stop-color="#9A5D06"/>
            </linearGradient>
            <linearGradient id="ws12ScaleBrassPan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FFF2BD"/>
              <stop offset="52%" stop-color="#E89D19"/>
              <stop offset="100%" stop-color="#8A4E04"/>
            </linearGradient>
          </defs>
          <path d="M178,26 A38,38 0 0,1 242,26" fill="none" stroke="#FFF6E3" stroke-width="2.2" stroke-opacity="0.65"/>
          <path d="M203,11 A38,38 0 0,1 217,11" fill="none" stroke="#2ECC71" stroke-width="4.8" stroke-linecap="round"/>
          <line x1="186" y1="21" x2="190" y2="25" stroke="#FFD166" stroke-width="1.6"/>
          <line x1="195" y1="15" x2="198" y2="20" stroke="#FFD166" stroke-width="1.6"/>
          <line x1="210" y1="6" x2="210" y2="14" stroke="#7EF2AD" stroke-width="2.4"/>
          <line x1="225" y1="15" x2="222" y2="20" stroke="#FFD166" stroke-width="1.6"/>
          <line x1="234" y1="21" x2="230" y2="25" stroke="#FFD166" stroke-width="1.6"/>
          <!-- Turned 24K Brass Pillar & Stepped Pedestal Base -->
          <polygon points="196,104 224,104 215,34 205,34" fill="url(#ws12ScaleBrassPost)" stroke="#5C301B" stroke-width="1.3"/>
          <ellipse cx="210" cy="64" rx="8.5" ry="3" fill="#FFF3C4" stroke="#8F5605" stroke-width="1"/>
          <rect x="172" y="102" width="76" height="6.5" rx="3.2" fill="url(#ws12ScaleBrassBeam)" stroke="#5C301B" stroke-width="1.2"/>
          <rect x="154" y="108" width="112" height="9" rx="4.5" fill="#5C301B" stroke="#FFD166" stroke-width="1.4"/>
          <rect x="164" y="110" width="92" height="4" rx="2" fill="#0096A6" opacity="0.88"/>
          <!-- Sculpted Brass Balance Beam, Hanging Chains & Dished Brass Pans -->
          <g class="ws7-scale-beam" transform="rotate(-12 210 38)">
            <path d="M62,38 Q136,30 210,35 Q284,30 358,38 L354,43 Q284,37 210,41 Q136,37 66,43 Z" fill="url(#ws12ScaleBrassBeam)" stroke="#5C301B" stroke-width="1.2"/>
            <circle cx="84" cy="39" r="4.2" fill="#FFF3C4" stroke="#5C301B" stroke-width="1.2"/>
            <circle cx="336" cy="39" r="4.2" fill="#FFF3C4" stroke="#5C301B" stroke-width="1.2"/>
            <polygon class="ws7-scale-needle" points="210,10 205.5,36 214.5,36" fill="#FF6738" stroke="#FFFDF7" stroke-width="0.9"/>
            <circle cx="210" cy="38" r="6.8" fill="url(#ws12ScaleBrassPan)" stroke="#3E2012" stroke-width="1.6"/>
            <circle cx="210" cy="38" r="2.6" fill="#0096A6"/>
            <circle class="ws7-scale-eq-halo" cx="210" cy="38" r="13.5" fill="none" stroke="#22C55E" stroke-width="3" stroke-opacity="0"/>
            <g class="ws7-left-pan-plumb" transform="rotate(12 84 38)">
              <circle cx="84" cy="43" r="2.6" fill="none" stroke="#FFE48F" stroke-width="1.5"/>
              <line x1="83" y1="45" x2="52" y2="83" stroke="#FFE48F" stroke-width="2.1" stroke-dasharray="3.2 1.6" stroke-linecap="round"/>
              <line x1="85" y1="45" x2="116" y2="83" stroke="#FFE48F" stroke-width="2.1" stroke-dasharray="3.2 1.6" stroke-linecap="round"/>
              <line x1="84" y1="45" x2="84" y2="83" stroke="#D99018" stroke-width="1.3" stroke-dasharray="2.6 2"/>
              <rect x="36" y="54" width="96" height="26" rx="7" fill="#FF6738" stroke="#FFFDF7" stroke-width="1.3"/>
              <text x="84" y="72" text-anchor="middle" fill="#FFFDF7" font-family="Jost, sans-serif" font-size="14.5" font-weight="900">GOAL ${a.targetSum}</text>
              <path d="M38,82 Q84,96 130,82 L124,79 Q84,89 44,79 Z" fill="url(#ws12ScaleBrassPan)" stroke="#5C301B" stroke-width="1.2"/>
              <ellipse cx="84" cy="81" rx="44" ry="3.2" fill="none" stroke="#FFF6D6" stroke-width="1.1"/>
            </g>
            <g class="ws7-right-pan-plumb" transform="rotate(12 336 38)">
              <circle cx="336" cy="43" r="2.6" fill="none" stroke="#FFE48F" stroke-width="1.5"/>
              <line x1="335" y1="45" x2="304" y2="83" stroke="#FFE48F" stroke-width="2.1" stroke-dasharray="3.2 1.6" stroke-linecap="round"/>
              <line x1="337" y1="45" x2="368" y2="83" stroke="#FFE48F" stroke-width="2.1" stroke-dasharray="3.2 1.6" stroke-linecap="round"/>
              <line x1="336" y1="45" x2="336" y2="83" stroke="#D99018" stroke-width="1.3" stroke-dasharray="2.6 2"/>
              <rect class="ws7-right-pan-badge" x="288" y="54" width="96" height="26" rx="7" fill="#0096A6" stroke="#FFFDF7" stroke-width="1.3"/>
              <text class="ws7-right-pan-sum" x="336" y="72" text-anchor="middle" fill="#FFFDF7" font-family="Jost, sans-serif" font-size="14.5" font-weight="900">SUM 0</text>
              <path d="M290,82 Q336,96 382,82 L376,79 Q336,89 296,79 Z" fill="url(#ws12ScaleBrassPan)" stroke="#5C301B" stroke-width="1.2"/>
              <ellipse cx="336" cy="81" rx="44" ry="3.2" fill="none" stroke="#FFF6D6" stroke-width="1.1"/>
            </g>
          </g>
        </svg>
      `;const H=document.createElement("div");H.className="ws7-weights-rack";const M=S.querySelector(".ws7-scale-beam"),I=S.querySelector(".ws7-left-pan-plumb"),v=S.querySelector(".ws7-right-pan-plumb"),C=S.querySelector(".ws7-scale-needle"),L=S.querySelector(".ws7-scale-eq-halo"),k=S.querySelector(".ws7-right-pan-badge"),A=S.querySelector(".ws7-right-pan-sum"),E=[];let r=-12,n=-12,h=0,c=0,p=0;const w=O=>{M.setAttribute("transform",`rotate(${O.toFixed(2)} 210 38)`),I.setAttribute("transform",`rotate(${(-O).toFixed(2)} 84 38)`),v.setAttribute("transform",`rotate(${(-O).toFixed(2)} 336 38)`);const G=Math.abs(O)<1.2;C.setAttribute("fill",G?"#2ECC71":"#FF6738"),k.setAttribute("fill",G?"#16A34A":"#0096A6"),L?.setAttribute("stroke-opacity",G?"0.92":"0")},T=O=>{if(g)return;const G=Math.min(.032,Math.max(.001,(O-p)*.001));p=O;const Z=(r-n)*150;if(h=(h+Z*G)*Math.exp(-11*G),n+=h*G,Math.abs(r-n)<.05&&Math.abs(h)<.2){n=r,h=0,w(n),c=0;return}w(n),c=requestAnimationFrame(T)};B.push(()=>{c&&cancelAnimationFrame(c)});const N=(O,G)=>{const Z=a.unit?` ${K(a.unit)}`:"";return G?`${O}${Z}`:`?${Z}`},D=document.createElement("button");D.type="button",D.className="ws7-studio-lock-btn",D.dataset.action="balance-lock",D.disabled=!0,D.textContent="PICK 2 WEIGHTS";const U=()=>{if(d||x||g||F.length!==2||!W())return;x=!0,D.disabled=!0;const O=F.reduce((le,pe)=>le+a.weights[pe].value,0),G=Math.abs(O-a.targetSum)<.01||F.includes(a.validPair[0])&&F.includes(a.validPair[1]),Z=`${a.weights[F[0]].label} + ${a.weights[F[1]].label} (${O}${a.unit?` ${a.unit}`:""})`,J=`${a.weights[a.validPair[0]].label} + ${a.weights[a.validPair[1]].label} (${a.targetSum}${a.unit?` ${a.unit}`:""})`;i.onLockInStart?.(f);const te=new Set(a.validPair);E.forEach((le,pe)=>{le.disabled=!0;const he=le.querySelector(".ws7-weight-val-badge");he&&(he.innerHTML=N(a.weights[pe].value,!0)),G&&F.includes(pe)||!G&&te.has(pe)?le.classList.add("is-reveal-correct"):!G&&F.includes(pe)&&le.classList.add("is-reveal-wrong")}),G?(A.textContent=`✓ ${O}`,D.textContent=`✓ BALANCED (${O}${m})`):D.textContent=`✗ ${O}${m} (GOAL ${a.targetSum}${m})`,i.onRevealFlash?.(G),me(()=>{Fe({isCorrect:G,accuracyRatio:G?1:0,chipMultiplier:G?1:0,chosenSummary:Z,trueAnswerDisplay:J,triggeredKlaxon:!G&&!!e.isKlaxonMyth,fellForPoisonedFix:!1})},420,220)},q=()=>{const O=F.reduce((Z,J)=>Z+a.weights[J].value,0);A.textContent=`SUM ${O}`;const G=O-a.targetSum;if(r=Math.max(-14,Math.min(14,G/Math.max(1,a.targetSum)*26)),i.reducedMotion?(n=r,w(n)):c||(p=performance.now(),c=requestAnimationFrame(T)),E.forEach((Z,J)=>{const te=F.includes(J);Z.classList.toggle("is-on-pan",te),Z.disabled=x||d||b.has(J)||F.length>=2&&!te;const le=Z.querySelector(".ws7-weight-val-badge");le&&(le.innerHTML=N(a.weights[J].value,!0))}),F.length===2)D.disabled=x||d,D.textContent=`LOCK IN! (${O}${m})`;else{D.disabled=!0;const Z=2-F.length;D.textContent=Z===1?"PICK 1 MORE WEIGHT":"PICK 2 WEIGHTS"}};D.addEventListener("click",()=>{U()}),a.weights.forEach((O,G)=>{const Z=document.createElement("button");Z.type="button",Z.className="ws7-brass-weight",Z.dataset.weightIdx=String(G),Z.innerHTML=`
          <span class="ws7-weight-val-badge" style="font-family:var(--ws7-toy-caps);font-size:15px;font-weight:900;line-height:1.12;">${N(O.value,!0)}</span>
          <span style="font-size:14.5px;font-weight:700;line-height:1.15;margin-top:2px;overflow-wrap:break-word;">${K(O.label)}</span>
        `,Z.addEventListener("click",()=>{const J=F.indexOf(G),te=J>=0;d||x||g||b.has(G)||!te&&F.length>=2||!W()||(te?F.splice(J,1):F.push(G),i.onTactileSfx?.("TICK"),q())}),E.push(Z),H.appendChild(Z)}),R.append(S,H,D),u.appendChild(R),xe=()=>{if(d||x||g)return[];const O=new Set(a.validPair),G=[0,1,2,3,4].filter(Z=>!O.has(Z)&&!b.has(Z)).slice(0,2);for(const Z of G){b.add(Z);const J=F.indexOf(Z);J>=0&&F.splice(J,1);const te=E[Z];te&&(te.classList.add("is-fifty-cut"),te.disabled=!0,Re(te))}return q(),i.onTactileSfx?.("SHUTTER_CLACK"),G},de=()=>{if(d||x||g)return;const O=a.weights[a.validPair[0]];a.weights[a.validPair[1]],ae("poll",`<span style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">${Ie()} STUDIO POLL: CROWD FAVORS <strong style="color:#FFD166;">${K(O.label)} (${O.value})</strong> + PARTNER TO HIT ${a.targetSum}${K(m)}!</span>`),i.onTactileSfx?.("DETENT")};break}case"TOY_05_RELIEF_GLOBE_3D":{ve(u,"Tap the Globe OR rotate & tap LOCK PIN!");const a=$i(e),y=document.createElement("div");y.className="ws7-globe-cradle-frame";const m=document.createElement("div");m.style.cssText="width:100%;height:100%;border-radius:11px;overflow:hidden;",y.appendChild(m),u.appendChild(y);const F=document.createElement("div");F.className="ws7-globe-lock-bar";const b=document.createElement("span");b.className="ws7-globe-lock-hint",b.textContent="Drag to spin · Tap target or press Lock Pin";const S=document.createElement("button");S.type="button",S.className="ws7-globe-lock-btn",S.textContent="📍 LOCK PIN",F.append(b,S),u.appendChild(F);const R=Ci(m,{targetLat:a.lat,targetLng:a.lng,landmarkLabel:a.landmarkLabel,regionHint:a.regionHint,reducedMotion:i.reducedMotion,confirmLockMs:280,revealDwellMs:360,onPinPlanted:()=>{S.disabled=!0,S.textContent="LOCKING...",i.onLockInStart?.(f),i.onTactileSfx?.("PIN_PLANT")},onLock:H=>{S.disabled=!0;const M=H.accuracyRatio>0;i.onRevealFlash?.(M),Fe({isCorrect:M,accuracyRatio:H.accuracyRatio,chipMultiplier:H.chipMultiplier,chosenSummary:`${H.distanceKm} KM from ${a.landmarkLabel}`,trueAnswerDisplay:a.landmarkLabel,triggeredKlaxon:!M&&!!e.isKlaxonMyth,fellForPoisonedFix:!1})}});S.addEventListener("click",()=>{d||g||S.disabled||R.lockPinAtCenter()}),B.push(()=>R.dispose()),xe=()=>{if(d||g)return[];const H=a.lat>=0?"NORTHERN":"SOUTHERN",M=a.lng>=0?"EASTERN":"WESTERN";return ae("fifty",`<span class="ws7-stamp-fifty">HEMISPHERE LOCK</span><span>${H}-${M} · ${K(a.regionHint)}</span>`),i.onTactileSfx?.("SHUTTER_CLACK"),[0,1]},de=()=>{if(d||g)return;const H=Math.round(a.lat/5)*5,M=Math.round(a.lng/5)*5,I=`${Math.abs(H)}°${H>=0?"N":"S"}`,v=`${Math.abs(M)}°${M>=0?"E":"W"}`;ae("poll",`<span style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">${Ie()} STUDIO POLL: CROWD PINS CLUSTER NEAR <strong style="color:#FFD166;">${I}, ${v}</strong> (${K(a.regionHint)})</span>`),i.onTactileSfx?.("DETENT")};break}case"TOY_06_FUSE_WIRE_SNIPPER":{ve(u,"Cut wrong Studio Cables for 1.5× — or tap BANK CASH!");const a=new Set,y=["#FF6738","#0096A6","#1E56C5","#E63B7A"],m=document.createElement("div");m.className="ws7-fuse-layout";const F=document.createElement("div");F.className="ws7-fuse-wires-col";const b=document.createElement("button");b.type="button",b.className="ws7-bailout-latch",b.disabled=!0;const S=[],R=[],H=[],M=[],I=()=>{const v=a.size,C=v===1?.85:v===2?1.15:0;v>=1&&v<=2?(b.disabled=!1,b.classList.add("is-armed"),b.innerHTML=`
            <span style="font-size:14.5px;">BANK CASH!</span>
            <span style="font-size:20px;font-weight:900;">${C.toFixed(2)}×</span>
            <span style="font-size:14.5px;">SAFE LOCK</span>
          `):(b.disabled=!0,b.classList.remove("is-armed"),b.innerHTML=`
            <span style="font-size:14.5px;color:#FFD166;">BANK CASH</span>
            <span style="font-size:14.5px;">CUT 1 WRONG FIRST</span>
          `)};I(),e.choices.forEach((v,C)=>{const L=document.createElement("button");L.type="button",L.className="ws7-fuse-wire-btn ws7-cream-plaque",L.dataset.wireIdx=String(C),L.dataset.choiceIdx=String(C);const k=y[C%y.length],A=(c,p=!1)=>{const w=`
            <rect x="1" y="6" width="10" height="16" rx="2.5" fill="#5C301B" stroke="#D99B26" stroke-width="1"/>
            <circle cx="6" cy="14" r="4.8" fill="#F4A91F" stroke="#1E140E" stroke-width="1.2"/>
            <line x1="3.6" y1="11.6" x2="8.4" y2="16.4" stroke="#1E140E" stroke-width="1.3"/>
            <rect x="10.5" y="10" width="4" height="8" rx="1" fill="#FFE082" stroke="#5C301B" stroke-width="0.9"/>
          `,T=`
            <rect x="47.5" y="10" width="4" height="8" rx="1" fill="#FFE082" stroke="#5C301B" stroke-width="0.9"/>
            <rect x="51" y="6" width="10" height="16" rx="2.5" fill="#5C301B" stroke="#D99B26" stroke-width="1"/>
            <circle cx="56" cy="14" r="4.8" fill="#F4A91F" stroke="#1E140E" stroke-width="1.2"/>
            <line x1="53.6" y1="16.4" x2="58.4" y2="11.6" stroke="#1E140E" stroke-width="1.3"/>
          `;return c?`<svg width="62" height="28" viewBox="0 0 62 28" style="overflow:visible;" aria-hidden="true">
                ${w}
                <!-- Parted braided cloth jacket + splayed copper conductor strands -->
                <path d="M14,14 Q19,6 24,18" fill="none" stroke="#1E140E" stroke-width="7.2" stroke-linecap="round"/>
                <path d="M14,14 Q19,6 24,18" fill="none" stroke="${k}" stroke-width="5.2" stroke-linecap="round"/>
                <path d="M14,14 Q19,6 24,18" fill="none" stroke="#FFF6E3" stroke-opacity="0.58" stroke-width="1.6" stroke-dasharray="2.4 2.4" stroke-linecap="round"/>
                <line x1="24" y1="18" x2="27.5" y2="21.5" stroke="#FFB347" stroke-width="1.6" stroke-linecap="round"/>
                <line x1="24" y1="18" x2="28" y2="17" stroke="#FFD166" stroke-width="1.4" stroke-linecap="round"/>

                <path d="M48,14 Q43,22 38,10" fill="none" stroke="#1E140E" stroke-width="7.2" stroke-linecap="round"/>
                <path d="M48,14 Q43,22 38,10" fill="none" stroke="${k}" stroke-width="5.2" stroke-linecap="round"/>
                <path d="M48,14 Q43,22 38,10" fill="none" stroke="#FFF6E3" stroke-opacity="0.58" stroke-width="1.6" stroke-dasharray="2.4 2.4" stroke-linecap="round"/>
                <line x1="38" y1="10" x2="34.5" y2="6.5" stroke="#FFB347" stroke-width="1.6" stroke-linecap="round"/>
                <line x1="38" y1="10" x2="34" y2="11" stroke="#FFD166" stroke-width="1.4" stroke-linecap="round"/>
                <circle cx="31" cy="14" r="2.6" fill="#FFD166"/>
                ${p&&!i.reducedMotion?`<g class="ws7-wire-spark-burst">
                        <polyline points="26,18 29,11 33,17 36,10" fill="none" stroke="#00E5FF" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
                        <line x1="31" y1="2" x2="31" y2="8" stroke="#FFD166" stroke-width="2.2" stroke-linecap="round"/>
                        <line x1="31" y1="20" x2="31" y2="26" stroke="#FFD166" stroke-width="2.2" stroke-linecap="round"/>
                        <line x1="21" y1="6" x2="26" y2="10" stroke="#FF6B35" stroke-width="2" stroke-linecap="round"/>
                        <line x1="36" y1="18" x2="41" y2="22" stroke="#FF6B35" stroke-width="2" stroke-linecap="round"/>
                        <line x1="41" y1="6" x2="36" y2="10" stroke="#FFFDF7" stroke-width="2" stroke-linecap="round"/>
                        <line x1="26" y1="18" x2="21" y2="22" stroke="#FFFDF7" stroke-width="2" stroke-linecap="round"/>
                        <circle cx="31" cy="14" r="5.6" fill="#FFFDF7" fill-opacity="0.88"/>
                      </g>`:""}
                ${T}
              </svg>`:`<svg width="62" height="28" viewBox="0 0 62 28" aria-hidden="true">
            ${w}
            <!-- Intact braided cloth-insulated studio cable -->
            <line x1="14" y1="14" x2="48" y2="14" stroke="#1E140E" stroke-width="7.8" stroke-linecap="round"/>
            <line x1="14" y1="14" x2="48" y2="14" stroke="${k}" stroke-width="5.8" stroke-linecap="round"/>
            <line x1="15" y1="14" x2="47" y2="14" stroke="#FFF6E3" stroke-opacity="0.52" stroke-width="3.8" stroke-dasharray="2.2 3.2"/>
            <line x1="15" y1="12.1" x2="47" y2="12.1" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.2" stroke-linecap="round"/>
            ${T}
          </svg>`};L.innerHTML=`
          <div class="ws7-wire-svg-host" style="flex:0 0 62px;display:flex;align-items:center;">${A(!1)}</div>
          <div class="ws7-pad-body" style="flex:1 1 auto;min-width:0;">
            <div class="ws7-choice-copy">${K(v)}</div>
            ${Ne(e,C,i)}
            <div class="ws7-poll-slot"></div>
          </div>
          <span class="ws7-pad-tail"></span>
        `;const E=L.querySelector(".ws7-wire-svg-host"),r=L.querySelector(".ws7-pad-tail"),n=L.querySelector(".ws7-poll-slot"),h=(c,p=!1)=>{E.innerHTML=A(c,c&&!p),c&&L.classList.add("is-snipped"),p&&(L.classList.add("is-fifty-cut"),L.disabled=!0,Re(L),n.classList.remove("is-visible"),n.innerHTML="")};S.push(L),R.push(r),H.push(n),M.push(h),L.addEventListener("click",()=>{if(!(d||x||g||a.has(C)||!W())){if(h(!0),C===e.answerIdx){fe({containerEl:m,chosenEl:L,correctEl:S[e.answerIdx]??null,chosenTailSlot:r,correctTailSlot:R[e.answerIdx]??null,isCorrect:!1,sfx:"WIRE_SNIP",resolution:{isCorrect:!1,accuracyRatio:0,chipMultiplier:0,chosenSummary:`Cut true cable: ${v}`,trueAnswerDisplay:e.choices[e.answerIdx],triggeredKlaxon:!!e.isKlaxonMyth,fellForPoisonedFix:!1}});return}if(i.onTactileSfx?.("WIRE_SNIP"),a.add(C),a.size>=3){const c=S[e.answerIdx];fe({containerEl:m,chosenEl:c,correctEl:c,chosenTailSlot:R[e.answerIdx]??null,correctTailSlot:R[e.answerIdx]??null,isCorrect:!0,sfx:"THROW_SNAP",resolution:{isCorrect:!0,accuracyRatio:1,chipMultiplier:1.5,chosenSummary:`Isolated ${e.choices[e.answerIdx]} (1.50×)`,trueAnswerDisplay:e.choices[e.answerIdx],triggeredKlaxon:!1,fellForPoisonedFix:!1}})}else I()}}),F.appendChild(L)}),b.addEventListener("click",()=>{if(d||x||g||a.size===0||!W())return;const v=a.size===1?.85:1.15,C=S[e.answerIdx];fe({containerEl:m,chosenEl:C,correctEl:C,chosenTailSlot:R[e.answerIdx]??null,correctTailSlot:R[e.answerIdx]??null,isCorrect:!0,sfx:"THROW_SNAP",resolution:{isCorrect:!0,accuracyRatio:1,chipMultiplier:v,chosenSummary:`Banked Cash (${v.toFixed(2)}× after ${a.size} cut${a.size>1?"s":""})`,trueAnswerDisplay:e.choices[e.answerIdx],triggeredKlaxon:!1,fellForPoisonedFix:!1}})}),m.append(F,b),u.appendChild(m),xe=()=>{if(d||x||g)return[];const v=Math.max(0,2-a.size),C=We(e.answerIdx,e,a).slice(0,Math.max(1,v)),L=[];for(const k of C){if(a.size>=2)break;a.add(k),M[k]?.(!0,!0),L.push(k)}return I(),i.onTactileSfx?.("WIRE_SNIP"),L},de=v=>{if(d||x||g)return;const C=[0,1,2,3].filter(A=>!a.has(A)),L=Xe(v,C);let k=-1;L.forEach(A=>{A>k&&(k=A)}),[0,1,2,3].forEach(A=>{const E=H[A];if(a.has(A)){E.classList.remove("is-visible"),E.innerHTML="";return}const r=L.get(A)??0;E.innerHTML=je(r,r===k&&k>0),E.classList.add("is-visible")}),ae("poll",`<span style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">${Ie()} STUDIO POLL: HIGHEST % = <strong style="color:#FFD166;">TRUE CABLE (KEEP UNCUT!)</strong></span>`),i.onTactileSfx?.("DETENT")};break}case"TOY_07_MAIL_SORTER":{ye||ve(u,"Tap Left or Right Chute (or swipe card) to sort all 4!");const a=Hi(e),y=a.items.slice(0,4);let m=0,F=0;const b=[];let S=!1,R=!1;const H=document.createElement("div");H.className="ws7-sorter-layout";const M=document.createElement("button");M.type="button",M.className="ws7-chute-btn",M.dataset.chute="0";const I=document.createElement("div");I.className="ws7-cream-plaque ws7-sorter-deck",I.style.cssText="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px;text-align:center;position:relative;touch-action:pan-y;cursor:grab;transition:transform 0.14s ease, opacity 0.14s ease, box-shadow 0.14s ease;";const v=document.createElement("button");v.type="button",v.className="ws7-chute-btn",v.dataset.chute="1";const C=()=>{const r=y[m],n=r?r.chute===0?78:22:50,h=100-n;M.classList.toggle("is-lifeline-hint",!!(S&&r?.chute===0)),v.classList.toggle("is-lifeline-hint",!!(S&&r?.chute===1)),M.innerHTML=`
          <span style="color:#FFE89E;font-size:14.5px;">&larr; CHUTE A</span>
          <span style="font-size:15px;">${K(a.chuteALabel)}</span>
          ${R?`<span style="background:#5C301B;color:#FFD166;padding:2px 7px;border-radius:6px;font-size:14.5px;">${n}%</span>`:""}
        `,v.innerHTML=`
          <span style="color:#FFE89E;font-size:14.5px;">CHUTE B &rarr;</span>
          <span style="font-size:15px;">${K(a.chuteBLabel)}</span>
          ${R?`<span style="background:#5C301B;color:#FFD166;padding:2px 7px;border-radius:6px;font-size:14.5px;">${h}%</span>`:""}
        `},L=()=>{if(m>=y.length)return;const r=y[m],n=y.map((h,c)=>`<span style="width:10px;height:10px;border-radius:50%;display:inline-block;background:${c<b.length?b[c]==="hit"?"#16A34A":"#DC2626":c===m?"#1E56C5":"#C8B99B"};box-shadow:inset 0 1px 0 rgba(255,255,255,0.45);"></span>`).join("");I.classList.remove("is-sort-hit","is-sort-miss","is-card-deal-in"),I.style.transform="translateX(0) rotate(0deg)",I.style.opacity="1",I.innerHTML=`
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;" aria-hidden="true">${n}</div>
          <div style="font-family:var(--ws7-toy-caps);font-size:14.5px;font-weight:900;color:#1E56C5;margin-bottom:4px;">CARD ${m+1} OF ${y.length}</div>
          <div class="ws7-choice-copy" style="font-size:clamp(16px,2.2vw,18px);">${K(r.label)}</div>
        `,m>0&&!i.reducedMotion&&(I.offsetWidth,I.classList.add("is-card-deal-in")),C()};L();let k=!1;const A=r=>{if(d||g||k||m>=y.length||!W())return;k=!0;const n=y[m].chute===r;if(n&&(F+=1),b.push(n?"hit":"miss"),I.classList.add(n?"is-sort-hit":"is-sort-miss"),i.onTactileSfx?.("CHUTE_SWOOSH"),!i.reducedMotion){const h=r===0?M:v;h.classList.remove("is-chute-recoil"),h.offsetWidth,h.classList.add("is-chute-recoil"),I.style.transform=r===0?"translateX(-78px) rotate(-11deg) scale(0.92)":"translateX(78px) rotate(11deg) scale(0.92)",I.style.opacity="0.28"}if(m+=1,m>=y.length){x=!0;const h=F>=3,c=h?F/y.length:0,p=F===4?1.15:h?.85:0;i.onRevealFlash?.(h),me(()=>{Fe({isCorrect:h,accuracyRatio:c,chipMultiplier:p,chosenSummary:`Sorted ${F}/${y.length} cue cards`,trueAnswerDisplay:`${a.chuteALabel} vs ${a.chuteBLabel} (${F}/${y.length})`,triggeredKlaxon:!h&&!!e.isKlaxonMyth,fellForPoisonedFix:!1})},240,130)}else Oe(()=>{k=!1,L()},120)};M.addEventListener("click",()=>A(0)),v.addEventListener("click",()=>A(1));let E=null;z.push(()=>{E=null,k=!1}),I.addEventListener("pointerdown",r=>{W()&&(E=r.clientX)}),I.addEventListener("pointerup",r=>{if(E===null)return;const n=r.clientX-E;E=null,n<=-32?A(0):n>=32&&A(1)}),H.append(M,I,v),u.appendChild(H),xe=()=>d||x||g?[]:(S=!0,C(),ae("fifty",'<span class="ws7-stamp-fifty">50/50 CUT</span><span>GOLD HALO HIGHLIGHTS THE VERIFIED CHUTE!</span>'),i.onTactileSfx?.("SHUTTER_CLACK"),[0]),de=()=>{d||x||g||(R=!0,C(),i.onTactileSfx?.("DETENT"))};break}case"TOY_08_CHRONOLOGY_RAIL":{ye||ve(u,"Tap the plaques in order from EARLIEST to LATEST!");const a=_i(e),y=Math.min(4,Math.max(3,a.events.length)),m=a.events.slice(0,y).map((E,r)=>({...E,origIdx:r})).sort((E,r)=>E.year-r.year),F=[...m];let b=Math.abs(e.qid)*2654435761+1013904223>>>0;const S=()=>(b=Math.imul(1664525,b)+1013904223>>>0,b/4294967296);for(let E=F.length-1;E>0;E--){const r=Math.floor(S()*(E+1)),n=F[E];F[E]=F[r],F[r]=n}if(F.every((E,r)=>E===m[r])&&F.length>=2){const E=Math.abs(e.qid)%(F.length-1)+1,r=F[0];F[0]=F[E],F[E]=r}const R=Array.from({length:y},()=>{}),H=["1ST →","2ND →","3RD →","4TH"],M=document.createElement("div");M.className="ws7-chrono-layout";const I=document.createElement("div");I.className="ws7-sleepers-row",I.style.gridTemplateColumns=`repeat(${y}, minmax(0, 1fr))`;const v=document.createElement("div");v.className="ws7-plaques-grid";const C=[],L=[];let k=-1;const A=()=>{if(C.forEach((r,n)=>{const h=R[n],c=n===y-1?`${n+1}TH`:H[n];if(r.classList.remove("is-magnetic-snap"),h!==void 0){const p=F[h];r.classList.add("is-filled"),r.innerHTML=`<span style="font-size:14.5px;font-weight:900;color:#008B9A;">${c}</span><span style="font-size:14.5px;font-weight:700;">${K(p.label)}</span>`,n===k&&!i.reducedMotion&&(r.offsetWidth,r.classList.add("is-magnetic-snap"))}else r.classList.remove("is-filled"),r.innerHTML=`<span style="font-size:14.5px;">${c}</span><span style="font-size:14.5px;color:#FFF6E3;">${n===0?"EARLIEST":n===y-1?"LATEST":"NEXT"}</span>`}),k=-1,L.forEach((r,n)=>{r.classList.toggle("is-placed",R.includes(n))}),R.every(r=>r!==void 0)&&!x){x=!0;const r=R.map(N=>N),n=r.map(N=>m.indexOf(F[N]));let h=0;for(let N=0;N<n.length;N++)for(let D=N+1;D<n.length;D++)n[N]>n[D]&&(h+=1);const c=h===0?1:h===1?.5:0,p=h===0?1:h===1?.5:0,w=r.map(N=>F[N].label).join(" -> "),T=m.map(N=>`${N.label} (${N.displayYear})`).join(" -> ");C.forEach((N,D)=>{const U=r[D],q=F[U],O=n[D]===D;N.classList.add(O?"is-reveal-correct":"is-reveal-wrong"),N.innerHTML=`
              <span style="font-size:14.5px;font-weight:900;">${O?"✓":"✗"} ${K(q.label)}</span>
              <span class="ws7-chrono-year-pill">${K(q.displayYear)}</span>
            `}),i.onRevealFlash?.(c>0),me(()=>{Fe({isCorrect:c>0,accuracyRatio:c,chipMultiplier:p,chosenSummary:w,trueAnswerDisplay:T,triggeredKlaxon:c===0&&!!e.isKlaxonMyth,fellForPoisonedFix:!1})},440,220)}};for(let E=0;E<y;E++){const r=document.createElement("button");r.type="button",r.className="ws7-sleeper-slot",r.addEventListener("click",()=>{d||x||g||R.every(n=>n!==void 0)||!W()||R[E]!==void 0&&(R[E]=void 0,i.onTactileSfx?.("TICK"),A())}),C.push(r),I.appendChild(r)}F.forEach((E,r)=>{const n=document.createElement("button");n.type="button",n.className="ws7-plaque-btn ws7-cream-plaque",n.dataset.plaqueIdx=String(r),n.innerHTML=`<div class="ws7-choice-copy">${K(E.label)}</div>`,n.addEventListener("click",()=>{if(d||x||g||R.includes(r)||!W())return;const h=R.indexOf(void 0);h<0||(k=h,R[h]=r,i.onTactileSfx?.("THROW_SNAP"),A())}),L.push(n),v.appendChild(n)}),A(),M.append(I,v),u.appendChild(M),xe=()=>{if(d||x||g)return[];const E=m[0],r=F.indexOf(E),n=L[r];if(n&&!n.querySelector(".ws7-stamp-fifty")){const h=document.createElement("span");h.className="ws7-stamp-fifty",h.textContent=`1ST · ${E.displayYear}`,n.appendChild(h)}return ae("fifty",`<span class="ws7-stamp-fifty">50/50 CUT</span><span>EARLIEST ANCHOR: <strong style="color:#FFD166;">${K(E.label)} (${K(E.displayYear)})</strong></span>`),i.onTactileSfx?.("SHUTTER_CLACK"),[r]},de=()=>{if(d||x||g)return;const E=m[0],r=m[m.length-1];ae("poll",`<span style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">${Ie()} STUDIO POLL: <strong style="color:#FFD166;">${K(E.label)}</strong> FIRST → <strong style="color:#7EF2AD;">${K(r.label)}</strong> LAST</span>`),i.onTactileSfx?.("DETENT")};break}case"TOY_09_SWITCHBOARD_PATCHBAY":{ye||ve(u,"Match each Left Line to its Right Studio Jack!");const a=zi(e),y=[null,null,null],m=new Set;let F=0;const b=document.createElement("div");b.className="ws7-patchbay-stage";const S=document.createElement("div");S.className="ws7-patch-col";const R=document.createElement("div");R.style.cssText="width:48px;height:100%;";const H=document.createElement("div");H.className="ws7-patch-col";const M=document.createElementNS("http://www.w3.org/2000/svg","svg");M.setAttribute("style","position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3;");const I=[],v=[],C=[],L=["#FF6738","#F4A91F","#00C2D1"],k=h=>{const c=b.getBoundingClientRect();if(c.width<=0)return;const p=[];if(C.forEach((w,T)=>{const N=y.indexOf(T);N>=0?(w.style.background=L[N],w.style.boxShadow=`0 0 10px ${L[N]}`):(w.style.background="#3E2012",w.style.boxShadow="inset 0 0 0 3px #F4A91F")}),y.forEach((w,T)=>{if(w===null)return;const N=I[T].getBoundingClientRect(),D=v[w].getBoundingClientRect(),U=N.right-c.left-6,q=N.top+N.height*.5-c.top,O=D.left-c.left+6,G=D.top+D.height*.5-c.top,Z=Math.min(36,16+Math.abs(O-U)*.2),J=(U+O)*.5,te=Math.max(q,G)+Z;p.push(`<path d="M${U.toFixed(1)},${q.toFixed(1)} Q${J.toFixed(1)},${te.toFixed(1)} ${O.toFixed(1)},${G.toFixed(1)}" fill="none" stroke="${L[T]}" stroke-width="5.5" stroke-linecap="round"/>`,`<path d="M${U.toFixed(1)},${q.toFixed(1)} Q${J.toFixed(1)},${te.toFixed(1)} ${O.toFixed(1)},${G.toFixed(1)}" fill="none" stroke="#FFFDF7" stroke-width="1.4" stroke-dasharray="4 4" stroke-linecap="round"/>`)}),h){const w=I[F].getBoundingClientRect(),T=w.right-c.left-6,N=w.top+w.height*.5-c.top,D=h.x-c.left,U=h.y-c.top,q=(T+D)*.5,O=Math.max(N,U)+20;p.push(`<path d="M${T.toFixed(1)},${N.toFixed(1)} Q${q.toFixed(1)},${O.toFixed(1)} ${D.toFixed(1)},${U.toFixed(1)}" fill="none" stroke="${L[F]}" stroke-width="4.5" stroke-linecap="round"/>`)}M.innerHTML=p.join("")},A=()=>{I.forEach((h,c)=>{h.classList.toggle("is-armed",c===F&&!d&&!x)}),k()},E=(h,c)=>{if(d||x||g||m.has(c)||!W())return;for(let w=0;w<3;w++)y[w]===c&&(y[w]=null);y[h]=c,i.onTactileSfx?.("THROW_SNAP");const p=y.findIndex(w=>w===null);if(p>=0)F=p,A();else{x=!0,A();const w=y[0]===a.correctMapping[0]&&y[1]===a.correctMapping[1]&&y[2]===a.correctMapping[2],T=y.map((D,U)=>`${a.callers[U]} -> ${a.jacks[D??0]}`).join(", "),N=a.correctMapping.map((D,U)=>`${a.callers[U]} -> ${a.jacks[D]}`).join(", ");y.forEach((D,U)=>{if(D===null)return;const q=D===a.correctMapping[U];v[D]?.classList.add(q?"is-reveal-correct":"is-reveal-wrong"),I[U]?.classList.add(q?"is-reveal-correct":"is-reveal-wrong")}),i.onRevealFlash?.(w),me(()=>{Fe({isCorrect:w,accuracyRatio:w?1:0,chipMultiplier:w?1:0,chosenSummary:T,trueAnswerDisplay:N,triggeredKlaxon:!w&&!!e.isKlaxonMyth,fellForPoisonedFix:!1})},420,220)}};let r=null;const n=()=>{if(r){const h=r;r=null,h()}};B.push(n),z.push(()=>{n(),g||k()}),a.callers.forEach((h,c)=>{const p=document.createElement("button");p.type="button",p.className="ws7-caller-plug ws7-cream-plaque",p.dataset.callerIdx=String(c),p.innerHTML=`
          <span class="ws7-choice-copy" style="font-size:14.5px;">${K(h)}</span>
          <span style="width:16px;height:16px;border-radius:50%;background:${L[c]};box-shadow:inset 0 0 0 2px #1E140E;flex:0 0 16px;"></span>
        `,p.addEventListener("pointerdown",()=>{if(d||x||g||!W())return;n(),F=c,A();const w=D=>{if(g||d||x){n();return}k({x:D.clientX,y:D.clientY})},T=D=>{if(n(),g||d||x)return;const U=document.elementFromPoint(D.clientX,D.clientY)?.closest("[data-jack-idx]");U&&U.dataset.jackIdx!==void 0?E(c,Number(U.dataset.jackIdx)):k()},N=()=>{n(),g||k()};r=()=>{window.removeEventListener("pointermove",w),window.removeEventListener("pointerup",T),window.removeEventListener("pointercancel",N)},window.addEventListener("pointermove",w),window.addEventListener("pointerup",T),window.addEventListener("pointercancel",N)}),I.push(p),S.appendChild(p)}),a.jacks.forEach((h,c)=>{const p=document.createElement("button");p.type="button",p.className="ws7-jack-socket ws7-cream-plaque",p.dataset.jackIdx=String(c),p.innerHTML=`
          <span class="ws7-jack-lamp" style="width:16px;height:16px;border-radius:50%;background:#3E2012;box-shadow:inset 0 0 0 3px #F4A91F;flex:0 0 16px;transition:background 0.14s ease,box-shadow 0.14s ease;"></span>
          <div style="flex:1 1 auto;min-width:0;">
            <div class="ws7-choice-copy" style="font-size:14.5px;">${K(h)}</div>
            ${Ne(e,c,i)}
          </div>
        `,C.push(p.querySelector(".ws7-jack-lamp")),p.addEventListener("click",()=>E(F,c)),v.push(p),H.appendChild(p)}),b.append(S,R,H,M),u.appendChild(b),requestAnimationFrame(()=>A()),xe=()=>{if(d||x||g)return[];const h=new Set(a.correctMapping),c=[0,1,2,3].filter(p=>!h.has(p));for(const p of c){m.add(p);const w=v[p];w&&(w.classList.add("is-fifty-cut"),w.disabled=!0,Re(w))}return ae("fifty",`<span class="ws7-stamp-fifty">50/50 CUT</span><span>DECOY JACK ELIMINATED · ${K(a.callers[0])} → <strong style="color:#FFD166;">${K(a.jacks[a.correctMapping[0]])}</strong></span>`),i.onTactileSfx?.("SHUTTER_CLACK"),c},de=()=>{if(d||x||g)return;const h=a.correctMapping[F]??a.correctMapping[0];ae("poll",`<span style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">${Ie()} STUDIO POLL: <strong style="color:#FFD166;">${K(a.callers[F])}</strong> → <strong style="color:#7EF2AD;">${K(a.jacks[h])}</strong> (79%)</span>`),i.onTactileSfx?.("DETENT")};break}case"TOY_10_CLIFFHANGERS_THROTTLE":{ve(u,"Slide the Mountain Pointer & tap LOCK IN!");const a=Ht(e),y=Math.max(1e-6,a.max-a.min),m=Math.round(Math.max(0,Math.min(100,(a.target-a.min)/y*100)));let F=50;const b=X=>{const Q=a.min+X/100*y,oe=a.step>=1?Math.round(Q):Number(Q.toFixed(1));return ft(String(oe),a.unit??"")},S=X=>{const Q=Math.max(0,Math.min(1,X/100));return{x:24+Q*296,y:98-Q*74}},R=Math.max(0,m-15),H=Math.min(100,m+15),M=Math.max(0,m-8),I=Math.min(100,m+8),v=S(R),C=S(H),L=S(M),k=S(I),A=S(m),E=Math.max(54,Math.min(312,A.x)),r=document.createElement("div");r.className="ws7-cliff-layout";const n=document.createElement("div");n.style.cssText="width:100%;height:clamp(108px,23vh,144px);padding:2px 4px;position:relative;overflow:visible;";const h=[];for(let X=1;X<=15;X++){const Q=X/15,oe=24+Q*296,Ee=96-Q*72;h.push(`<line x1="${oe.toFixed(1)}" y1="${Ee.toFixed(1)}" x2="${oe.toFixed(1)}" y2="${(Ee+6).toFixed(1)}" stroke="#FFD166" stroke-width="${X%5===0?2.2:1.2}"/>`)}n.innerHTML=`
        <div style="display:flex;justify-content:space-between;align-items:center;font-family:var(--ws7-toy-caps);font-size:14.5px;font-weight:800;color:#FFF6E3;gap:8px;">
          <span class="ws7-cliff-readout" style="font-family:var(--ws7-toy-num);font-size:16px;color:#FFFDF7;"></span>
          <span style="color:#FFD166;">${K($t(a.min,a.max,a.unit??"","–"))}</span>
        </div>
        <svg viewBox="0 0 364 104" width="100%" height="80%" preserveAspectRatio="xMidYMid meet" style="overflow:visible;">
          <defs>
            <filter id="ws7CliffGoldGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="0" stdDeviation="2.8" flood-color="#FFD166" flood-opacity="0.95"/>
            </filter>
            <linearGradient id="ws12AlpineSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#FFE69A" stop-opacity="0.38"/>
              <stop offset="55%" stop-color="#22B9C7" stop-opacity="0.24"/>
              <stop offset="100%" stop-color="#005A63" stop-opacity="0.08"/>
            </linearGradient>
            <linearGradient id="ws12RidgeSlope" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#007E8A"/>
              <stop offset="65%" stop-color="#14A3B3"/>
              <stop offset="100%" stop-color="#25BFD0"/>
            </linearGradient>
          </defs>
          <!-- 1966 Price-Is-Right Sunlit Bavarian Alpine Backdrop, Snow Peaks & Chalet -->
          <rect x="4" y="4" width="356" height="94" rx="10" fill="url(#ws12AlpineSky)"/>
          <circle cx="82" cy="23" r="13" fill="#FFE27A" fill-opacity="0.48"/>
          <polygon points="8,98 106,30 206,98" fill="#00646E" opacity="0.78"/>
          <polygon points="87,42 106,30 125,42 115,44 106,39 97,45" fill="#FFF8E7" opacity="0.9"/>
          <polygon points="146,98 232,22 320,98" fill="#007580" opacity="0.74"/>
          <polygon points="212,36 232,22 252,36 242,39 232,33 222,39" fill="#FFF8E7" opacity="0.9"/>
          <!-- Valley Pine Trees -->
          <polygon points="44,98 50,82 56,98" fill="#136F46"/>
          <polygon points="60,98 67,79 74,98" fill="#198253"/>
          <polygon points="132,98 138,84 144,98" fill="#136F46"/>
          <!-- Main Painted Alpine Ridge (x=24,y=98 -> x=320,y=24) & Sheer Cliff Drop-Off -->
          <polygon points="24,98 320,24 320,98" fill="url(#ws12RidgeSlope)" stroke="#FFF6E3" stroke-width="2.5"/>
          <polygon points="320,24 331,34 328,98 320,98" fill="#4E2714" opacity="0.92"/>
          <rect x="331" y="92" width="24" height="6" rx="3" fill="#D9820B" stroke="#FFD166" stroke-width="0.9"/>
          <polygon points="236,45 320,24 320,54 268,57" fill="#FFF8E7" fill-opacity="0.94"/>
          <polygon points="274,35 320,24 320,40 294,42" fill="#D9F5FF" fill-opacity="0.75"/>
          <!-- Cozy Wooden Bavarian Chalet Near Summit + Red-and-Gold Cliff Flag -->
          <g transform="translate(286, 15)">
            <rect x="2" y="8" width="18" height="11" rx="1" fill="#8B4E2E" stroke="#3E1E0E" stroke-width="1"/>
            <polygon points="-1,9 11,1 23,9" fill="#D93829" stroke="#FFF8E7" stroke-width="1.2"/>
            <rect x="6" y="11" width="4" height="4" fill="#FFD166"/>
            <rect x="12" y="11" width="4" height="4" fill="#FFD166"/>
          </g>
          ${h.join("")}
          <line x1="320" y1="5" x2="320" y2="98" stroke="#FF6738" stroke-width="2.8" stroke-dasharray="5 3"/>
          <polygon points="320,5 348,12.5 320,20" fill="#FF6738" stroke="#FFFDF7" stroke-width="1"/>
          <circle cx="320" cy="5" r="2.5" fill="#FFD166"/>
          <!-- 50/50 Narrowed Ridge Bracket (hidden until lifeline triggered) -->
          <line class="ws7-cliff-fifty-band" x1="24" y1="98" x2="24" y2="98" stroke="#00E5FF" stroke-width="8" stroke-opacity="0" stroke-linecap="round"/>
          <!-- Price-Is-Right Range Game Reveal: Green Tolerance Band + Glowing Gold Exact Marker on Mountain Slope! -->
          <g class="ws7-cliff-reveal-group" opacity="0" style="transition:opacity 0.22s ease-out;">
            <line class="ws7-cliff-tol-band" x1="${v.x.toFixed(1)}" y1="${v.y.toFixed(1)}" x2="${C.x.toFixed(1)}" y2="${C.y.toFixed(1)}" stroke="#4ADE80" stroke-width="11" stroke-opacity="0.72" stroke-linecap="round"/>
            <line x1="${L.x.toFixed(1)}" y1="${L.y.toFixed(1)}" x2="${k.x.toFixed(1)}" y2="${k.y.toFixed(1)}" stroke="#16A34A" stroke-width="11" stroke-linecap="round"/>
            <g class="ws7-cliff-exact-marker" filter="url(#ws7CliffGoldGlow)">
              <line x1="${A.x.toFixed(1)}" y1="${A.y.toFixed(1)}" x2="${A.x.toFixed(1)}" y2="${Math.max(10,A.y-26).toFixed(1)}" stroke="#FFD166" stroke-width="3.2" stroke-linecap="round"/>
              <circle cx="${A.x.toFixed(1)}" cy="${A.y.toFixed(1)}" r="6.5" fill="#FFD166" stroke="#FFFFFF" stroke-width="2"/>
              <rect x="${(E-49).toFixed(1)}" y="${Math.max(2,A.y-46).toFixed(1)}" width="98" height="22" rx="6" fill="#5C301B" stroke="#FFD166" stroke-width="1.8"/>
              <text x="${E.toFixed(1)}" y="${(Math.max(2,A.y-46)+16).toFixed(1)}" text-anchor="middle" fill="#FFD166" font-family="Jost, sans-serif" font-size="14.5" font-weight="900">★ ${K(String(a.target))}</text>
            </g>
          </g>
          <!-- Die-Cut 1966 Tyrolean Yodeler Standee (Glides Live With Slider!) -->
          <g class="ws7-mountaineer" transform="translate(172,61)">
            <!-- White die-cut standee backing halo -->
            <ellipse cx="0" cy="-12" rx="11.5" ry="15" fill="#FFFDF7" fill-opacity="0.24"/>
            <!-- Hiking boots & calves -->
            <line x1="-3.5" y1="-6" x2="-5" y2="0" stroke="#FAF2DF" stroke-width="2.6" stroke-linecap="round"/>
            <line x1="3.5" y1="-6" x2="5" y2="0" stroke="#FAF2DF" stroke-width="2.6" stroke-linecap="round"/>
            <ellipse cx="-5.5" cy="0.5" rx="3.4" ry="1.8" fill="#4E2714"/>
            <ellipse cx="5.8" cy="0.5" rx="3.4" ry="1.8" fill="#4E2714"/>
            <!-- Cream shirt + Lederhosen + Gold suspenders -->
            <path d="M-7.5,-6 L-6,-17 L6,-17 L7.5,-6 Z" fill="#FFF8E7" stroke="#231207" stroke-width="1.2"/>
            <rect x="-6.5" y="-11.5" width="13" height="6" rx="1.6" fill="#6E3B23" stroke="#231207" stroke-width="1"/>
            <line x1="-3.5" y1="-17" x2="-3.5" y2="-11" stroke="#F2A922" stroke-width="1.6"/>
            <line x1="3.5" y1="-17" x2="3.5" y2="-11" stroke="#F2A922" stroke-width="1.6"/>
            <!-- Rosy head + Alpine green Tyrolean hat + red feather -->
            <circle cx="0" cy="-22" r="5.6" fill="#F6C9A0" stroke="#231207" stroke-width="1.3"/>
            <polygon points="-8,-25.5 8,-25.5 4.2,-33 -3.5,-32" fill="#198253" stroke="#FFFDF7" stroke-width="1.1"/>
            <line x1="-8.5" y1="-25.5" x2="8.5" y2="-25.5" stroke="#FFD166" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M4.5,-30 Q9.5,-35 11,-29" fill="none" stroke="#FF4D3D" stroke-width="2.2" stroke-linecap="round"/>
            <!-- Brass-tipped Alpenstock -->
            <line x1="7.5" y1="-22" x2="12.5" y2="1" stroke="#D9A441" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="7.5" cy="-22" r="1.8" fill="#FFFDF7"/>
          </g>
        </svg>
      `;const c=document.createElement("div");c.className="ws7-cliff-controls-row";const p=document.createElement("div");p.className="ws7-throttle-track",p.innerHTML=`
        <div style="position:relative;width:100%;height:16px;border-radius:8px;background:rgba(255,246,227,0.22);box-shadow:inset 0 2px 4px rgba(0,0,0,0.45);">
          <div class="ws7-throttle-fill" style="width:50%;height:100%;border-radius:8px;background:linear-gradient(90deg,#00C2D6 0%,#FFD166 70%,#FF6738 100%);"></div>
          <!-- Green Tolerance Band + Glowing Gold Exact Marker right on the Slider Track! -->
          <div class="ws7-track-tol-band" style="display:none;position:absolute;top:-3px;bottom:-3px;left:${R}%;width:${Math.max(4,H-R)}%;border-radius:999px;background:rgba(34,197,94,0.68);border:2px solid #86EFAC;box-shadow:0 0 12px rgba(34,197,94,0.85);pointer-events:none;z-index:2;"></div>
          <div class="ws7-track-exact-pin" style="display:none;position:absolute;top:50%;left:${m}%;transform:translate(-50%,-50%) rotate(45deg);width:18px;height:18px;border-radius:4px;background:#FFD166;border:2.5px solid #FFFFFF;box-shadow:0 0 16px #FFD166;pointer-events:none;z-index:4;"></div>
          <div class="ws7-throttle-knob" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:48px;height:48px;border-radius:13px;background:linear-gradient(180deg,#FFFDF7 0%,#FFD166 72%,#F4A91F 100%);box-shadow:inset 0 2px 0 #FFFFFF,0 3px 0 #9E6300,0 4px 10px rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;gap:4px;z-index:3;">
            <span style="width:3px;height:16px;border-radius:2px;background:#9E6300;opacity:0.7;"></span>
            <span style="width:4px;height:22px;border-radius:2px;background:#7A4B00;"></span>
            <span style="width:3px;height:16px;border-radius:2px;background:#9E6300;opacity:0.7;"></span>
          </div>
        </div>
      `;const w=document.createElement("button");w.type="button",w.className="ws7-studio-lock-btn",w.textContent="LOCK IN!",c.append(p,w);const T=n.querySelector(".ws7-cliff-readout"),N=n.querySelector(".ws7-mountaineer"),D=n.querySelector(".ws7-cliff-reveal-group"),U=n.querySelector(".ws7-cliff-fifty-band"),q=p.querySelector(".ws7-throttle-fill"),O=p.querySelector(".ws7-throttle-knob"),G=p.querySelector(".ws7-track-tol-band"),Z=p.querySelector(".ws7-track-exact-pin");let J=50,te=0,le=0,pe=0;const he=X=>{if(q.style.width=`${X.toFixed(2)}%`,O.style.left=`${X.toFixed(2)}%`,!x&&!d){const Q=S(X),oe=i.reducedMotion?0:Math.sin(X*.45)*3.2-5;N.setAttribute("transform",`translate(${Q.x.toFixed(2)},${(Q.y-1.5).toFixed(2)}) rotate(${oe.toFixed(1)})`)}},Te=X=>{if(g)return;const Q=Math.min(.032,Math.max(.001,(X-pe)*.001));pe=X;const oe=(F-J)*320;if(te=(te+oe*Q)*Math.exp(-24*Q),J+=te*Q,Math.abs(F-J)<.06&&Math.abs(te)<.25){J=F,te=0,he(J),le=0;return}he(J),le=requestAnimationFrame(Te)};B.push(()=>{le&&cancelAnimationFrame(le)});const Se=(X=!1)=>{if(T.textContent=b(F),!X&&!i.reducedMotion&&(T.classList.remove("is-detent-pop"),T.offsetWidth,T.classList.add("is-detent-pop")),X||i.reducedMotion){J=F,he(J);return}le||(pe=performance.now(),le=requestAnimationFrame(Te))};Se(!0);let De=!1;const $e=X=>{const Q=p.getBoundingClientRect(),oe=24,Ee=Math.max(40,Q.width-oe*2),Ce=Math.round(Math.max(0,Math.min(100,(X-(Q.left+oe))/Ee*100)));Ce!==F&&(F=Ce,i.onTactileSfx?.("DETENT"),Se(!1))},Qe=()=>{if(d||x||g||!W())return;x=!0,i.onLockInStart?.(f),i.onTactileSfx?.("THROW_SNAP");const X=Math.abs(F-m),Q=X<=15;if(w.disabled=!0,w.textContent=Q?"✓ SAFE!":"✗ OVER EDGE!",w.style.background=Q?"linear-gradient(180deg, #16A34A 0%, #117A37 100%)":"linear-gradient(180deg, #DC2626 0%, #991B1B 100%)",D.setAttribute("opacity","1"),G.style.display="block",Z.style.display="block",N.style.transition=i.reducedMotion?"none":"transform 0.36s cubic-bezier(0.22, 1.18, 0.36, 1)",Q){const Ce=S(F);N.setAttribute("transform",`translate(${Ce.x.toFixed(1)},${(Ce.y-1.5).toFixed(1)}) rotate(0)`)}else N.setAttribute("transform","translate(343,91) rotate(68)");const oe=X<=8?1:Q?.75:0,Ee=X<=8?1:Q?.85:0;i.onRevealFlash?.(Q),me(()=>{Fe({isCorrect:Q,accuracyRatio:oe,chipMultiplier:Ee,chosenSummary:`${b(F)} (${X} steps off)`,trueAnswerDisplay:ft(String(a.target),a.unit??""),triggeredKlaxon:!Q&&!!e.isKlaxonMyth,fellForPoisonedFix:!1})},420,240)};w.addEventListener("click",Qe),p.addEventListener("pointerdown",X=>{if(!(d||x||g||!W())){De=!0;try{p.setPointerCapture(X.pointerId)}catch{}$e(X.clientX)}}),p.addEventListener("pointermove",X=>{!De||d||x||g||$e(X.clientX)});const Me=X=>{if(De){De=!1;try{p.hasPointerCapture(X.pointerId)&&p.releasePointerCapture(X.pointerId)}catch{}}};p.addEventListener("pointerup",Me),p.addEventListener("pointercancel",Me),z.push(()=>{De=!1}),r.append(n,c),u.appendChild(r),xe=()=>{if(d||x||g)return[];const X=(Math.abs(e.qid)%5-2)*3,Q=Math.max(0,m-14+X),oe=Math.min(100,m+14+X),Ee=S(Q),Ce=S(oe);return U.setAttribute("x1",Ee.x.toFixed(1)),U.setAttribute("y1",Ee.y.toFixed(1)),U.setAttribute("x2",Ce.x.toFixed(1)),U.setAttribute("y2",Ce.y.toFixed(1)),U.setAttribute("stroke-opacity","0.9"),ae("fifty",`<span class="ws7-stamp-fifty">50/50 CUT</span><span>SAFE ZONE: ${K(b(Q))} – ${K(b(oe))}</span>`),i.onTactileSfx?.("SHUTTER_CLACK"),[0,1]},de=X=>{if(d||x||g)return;const Q=e.qid%2===0?4:-4,oe=Math.max(0,Math.min(100,m+Q)),Ee=Math.max(60,Math.min(89,Math.round(Math.max(...X,71))));ae("poll",`<span style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">${Ie()} STUDIO POLL (${Ee}%): SLIDE NEAR <strong style="color:#FFD166;">${K(b(oe))}</strong></span>`),i.onTactileSfx?.("DETENT")};break}case"TOY_11_MISSING_VOWELS_WHEEL":{ye||ve(u,"Tap the Vowel Strip that solves the Puzzle Board!");const a=Gi(e),y=new Set,m=document.createElement("div");m.className="ws7-vowels-layout";const F=document.createElement("div");F.className="ws7-solari-rack";const b=Array.from(a.maskedDisplay),S=E=>{const r=E??a.maskedDisplay,n=r.split(/\s+/).filter(Boolean);let h=0,c=0;F.innerHTML=n.map(p=>{for(;h<r.length&&r[h]===" ";)h++;return`<span class="ws7-solari-word">${Array.from(p).map(T=>{const N=h++,D=T==="_",U=E!==null&&b[N]==="_",q=U&&!i.reducedMotion?` style="animation-delay:${c++*36}ms;"`:"";return`<span class="ws7-flap-tile${D?" is-blank":""}${U?" is-revealed":""}"${q}>${K(D?"?":T)}</span>`}).join("")}</span>`}).join("")};S(null);const R=document.createElement("div");R.className="ws7-drums-grid";const H=e.waiverPruneIdx!==a.correctChoiceIdx?e.waiverPruneIdx:(a.correctChoiceIdx+1)%4,M=e.poisonedFixIdx!==a.correctChoiceIdx?e.poisonedFixIdx:(a.correctChoiceIdx+2)%4,I=typeof i.canaryTickIdx=="number"?i.canaryTickIdx===e.answerIdx?a.correctChoiceIdx:M:null,v={...e,answerIdx:a.correctChoiceIdx,waiverPruneIdx:H,poisonedFixIdx:M},C={...i,canaryTickIdx:I},L=[],k=[],A=[];a.vowelChoices.forEach((E,r)=>{const n=E.split("-").map(T=>T.trim()).filter(Boolean),h=n.length>0?n.map(T=>`<span class="ws7-vowel-tile">${K(T)}</span>`).join(" "):K(E),c=document.createElement("button");c.type="button",c.className="ws7-vowel-drum",c.dataset.drumIdx=String(r),c.dataset.choiceIdx=String(r),c.innerHTML=`
          <div style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%;">
            <span class="ws7-choice-copy" style="display:inline;text-align:center;line-height:1.5;font-family:var(--ws7-toy-num);font-size:16px;font-weight:800;">${h}</span>
            <span class="ws7-pad-tail"></span>
          </div>
          ${Ne(v,r,C)}
          <div class="ws7-poll-slot"></div>
        `;const p=c.querySelector(".ws7-pad-tail"),w=c.querySelector(".ws7-poll-slot");L.push(c),k.push(p),A.push(w),c.addEventListener("click",()=>{if(d||x||g||y.has(r)||!W())return;const T=r===a.correctChoiceIdx;fe({containerEl:R,chosenEl:c,correctEl:L[a.correctChoiceIdx]??null,chosenTailSlot:p,correctTailSlot:k[a.correctChoiceIdx]??null,isCorrect:T,sfx:"SHUTTER_CLACK",onBeat2Extra:()=>{S(a.fullAnswer)},resolution:{isCorrect:T,accuracyRatio:T?1:0,chipMultiplier:1,chosenSummary:`${E} -> ${T?a.fullAnswer:a.maskedDisplay}`,trueAnswerDisplay:a.fullAnswer,triggeredKlaxon:!T&&!!e.isKlaxonMyth,fellForPoisonedFix:!T&&r===M}})}),R.appendChild(c)}),m.append(F,R),u.appendChild(m),xe=()=>{if(d||x||g)return[];const E=We(a.correctChoiceIdx,v,y);for(const r of E){y.add(r);const n=L[r];n&&(n.classList.add("is-fifty-cut"),n.disabled=!0,Re(n),A[r].classList.remove("is-visible"),A[r].innerHTML="")}return i.onTactileSfx?.("SHUTTER_CLACK"),E},de=E=>{if(d||x||g)return;const r=[...E];if(r.length>=4&&e.answerIdx!==a.correctChoiceIdx){const p=r[e.answerIdx];r[e.answerIdx]=r[a.correctChoiceIdx],r[a.correctChoiceIdx]=p}const n=[0,1,2,3].filter(p=>!y.has(p)),h=Xe(r,n);let c=-1;h.forEach(p=>{p>c&&(c=p)}),[0,1,2,3].forEach(p=>{const w=A[p];if(y.has(p)){w.classList.remove("is-visible"),w.innerHTML="";return}const T=h.get(p)??0;w.innerHTML=je(T,T===c&&c>0),w.classList.add("is-visible")}),i.onTactileSfx?.("DETENT")};break}case"TOY_12_CONSPIRACY_LASSO":{const a=Yi(e),y=!ye&&e.lasso?`${a.connectionPrompt} · Pin 3 Cards with Red Yarn!`:"Pin Red Yarn Across All 3 Connected Studio Cards!",m=ve(u,y),F=document.createElement("span");F.style.cssText="padding:1px 8px;border-radius:999px;background:#5C301B;color:#FFD166;box-shadow:inset 0 0 0 1.5px #FFD166;font-size:14.5px;font-weight:900;",F.textContent="0 / 3",m.appendChild(F);const b=[],S=new Set,R=document.createElement("div");R.className="ws7-corkboard";const H=document.createElementNS("http://www.w3.org/2000/svg","svg");H.setAttribute("style","position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3;");const M=[],I=k=>{F.textContent=`${b.length} / 3`,M.forEach((w,T)=>w.classList.toggle("is-lassoed",b.includes(T)));const A=R.getBoundingClientRect();if(A.width<=0||b.length<2){H.innerHTML="";return}const E=b.map(w=>{const T=M[w].getBoundingClientRect();return{x:T.left+T.width*.5-A.left,y:T.top+8-A.top}}),n=(b.length===3?[...E,E[0]]:E).map(w=>`${w.x.toFixed(1)},${w.y.toFixed(1)}`).join(" "),h=k==="correct"?"#22C55E":k==="wrong"?"#EF4444":"#FF6738",c=k==="correct"?"rgba(34,197,94,0.22)":k==="wrong"?"rgba(239,68,68,0.22)":b.length===3?"rgba(255,103,56,0.18)":"none",p=i.reducedMotion?"":' class="ws7-twine-animated"';H.innerHTML=`
          <polyline${p} pathLength="100" points="${n}" fill="${c}" stroke="${h}" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
          <polyline points="${n}" fill="none" stroke="#FFD166" stroke-width="1.8" stroke-dasharray="5 3"/>
        `},v=()=>{if(b.length<3||d||x||g)return;x=!0,i.onTactileSfx?.("TWINE_TAUT");const k=new Set(a.triadIndices),A=b.every(n=>k.has(n)),E=b.map(n=>a.cards[n]).join(" + "),r=a.triadIndices.map(n=>a.cards[n]).join(" + ");I(A?"correct":"wrong"),M.forEach((n,h)=>{n.disabled=!0,k.has(h)?n.classList.add("is-reveal-correct"):b.includes(h)&&n.classList.add("is-reveal-wrong")}),i.onRevealFlash?.(A),me(()=>{Fe({isCorrect:A,accuracyRatio:A?1:0,chipMultiplier:A?1.15:0,chosenSummary:E,trueAnswerDisplay:r,triggeredKlaxon:!A&&!!e.isKlaxonMyth,fellForPoisonedFix:!1})},420,220)};let C=!1;z.push(()=>{C=!1}),a.cards.slice(0,9).forEach((k,A)=>{const E=document.createElement("button");E.type="button",E.className="ws7-pin-card ws7-cream-plaque",E.dataset.cardIdx=String(A),E.innerHTML=`<span class="ws7-brass-tack" aria-hidden="true"></span><span>${K(k)}</span>`,E.addEventListener("pointerdown",()=>{if(d||x||g||S.has(A)||b.length>=3||!W())return;C=!0;const r=b.indexOf(A);r>=0?b.splice(r,1):(b.push(A),i.onTactileSfx?.("TICK")),I(),v()}),M.push(E),R.appendChild(E)}),R.addEventListener("pointermove",k=>{if(!C||d||x||g||b.length>=3)return;const A=document.elementFromPoint(k.clientX,k.clientY)?.closest("[data-card-idx]");if(!A||A.dataset.cardIdx===void 0)return;const E=Number(A.dataset.cardIdx);!S.has(E)&&!b.includes(E)&&(b.push(E),i.onTactileSfx?.("TICK"),I(),v())});const L=()=>{C=!1};window.addEventListener("pointerup",L),B.push(()=>window.removeEventListener("pointerup",L)),R.appendChild(H),u.appendChild(R),xe=()=>{if(d||x||g)return[];const k=new Set(a.triadIndices),A=M.map((E,r)=>r).filter(E=>!k.has(E)&&!S.has(E)).slice(0,3);for(const E of A){S.add(E);const r=b.indexOf(E);r>=0&&b.splice(r,1);const n=M[E];n&&(n.classList.add("is-fifty-cut"),n.disabled=!0,Re(n))}return I(),i.onTactileSfx?.("SHUTTER_CLACK"),A},de=()=>{if(d||x||g)return;const k=a.cards[a.triadIndices[0]]??"";ae("poll",`<span style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">${Ie()} STUDIO POLL: 81% OF THE AUDIENCE LINKED <strong style="color:#FFD166;">${K(k)}</strong> INTO THE TRIAD!</span>`),i.onTactileSfx?.("DETENT")};break}case"TOY_13_CYANOTYPE_LOUPE":{const a=Ui(e);ve(u,"Inspect Studio Clue Blueprint — tap Zone A–D or its Answer Pad!");const y=document.createElement("div");y.className="ws7-cyano-outer",y.dataset.hasLegend="true",u.appendChild(y);const m=document.createElement("div");m.className="ws7-cyanotype-wrap",y.appendChild(m);const F=[(a.targetZoneIdx+2)%8,(a.targetZoneIdx+5)%8,(a.targetZoneIdx+7)%8],b=[];let S=0;for(let c=0;c<4;c++)c===e.answerIdx?b.push(a.targetZoneIdx):b.push(F[S++]);const R=new Map;b.forEach((c,p)=>R.set(c,p));const H=new Set,M=new Set,I=[],v=[],C=!!i.hasPatentCyanotypeTube||!!i.equippedRelicIds?.includes("relic_patent_cyanotype_tube"),L=i.dayJob==="PATENT_CLERK"||C?a.targetZoneIdx:null,k=i.pruneActive?b[e.waiverPruneIdx]:null,A=b[e.poisonedFixIdx],E=typeof i.canaryTickIdx=="number"?b[i.canaryTickIdx]??a.targetZoneIdx:null,r=c=>{if(d||x||g||M.has(c)||!W())return;x=!0,i.onLockInStart?.(f),i.onTactileSfx?.("IRIS_FLASH"),n(c);const p=c===a.targetZoneIdx,w=R.get(c),T=w!==void 0?e.choices[w]:p?a.targetZoneName:`Zone #${c+1}`;I.forEach((N,D)=>{N.disabled=!0,D===e.answerIdx?N.classList.add("is-reveal-correct"):!p&&D===w&&N.classList.add("is-reveal-wrong")}),i.onRevealFlash?.(p),me(()=>{Fe({isCorrect:p,accuracyRatio:p?1:0,chipMultiplier:1.15,chosenSummary:T,trueAnswerDisplay:a.targetZoneName,triggeredKlaxon:!p&&!!e.isKlaxonMyth,fellForPoisonedFix:!p&&c===A})},400,200)},n=c=>{m.innerHTML=ui(a.plateId,{activeZoneIdx:c,revealedTargetIdx:c!==null?a.targetZoneIdx:null,patentClerkHintIdx:L,pruneZoneIdx:k,canaryZoneIdx:E,poisonedZoneIdx:A,uvLoupeActive:i.uvLoupeActive}),m.querySelectorAll("[data-zone-idx]").forEach(w=>{const T=Number(w.dataset.zoneIdx??0);if(M.has(T)){w.style.opacity="0.2",w.style.pointerEvents="none";return}const N=R.get(T);if(N!==void 0){const D=Number(w.dataset.x0??24),U=Number(w.dataset.y0??30),q=document.createElementNS("http://www.w3.org/2000/svg","rect");q.setAttribute("x",String(D+6)),q.setAttribute("y",String(U+6)),q.setAttribute("width","26"),q.setAttribute("height","23"),q.setAttribute("rx","6"),q.setAttribute("fill","#FFD166"),w.appendChild(q);const O=document.createElementNS("http://www.w3.org/2000/svg","text");O.setAttribute("x",String(D+19)),O.setAttribute("y",String(U+23)),O.setAttribute("text-anchor","middle"),O.setAttribute("fill","#141B29"),O.setAttribute("font-family","Jost, sans-serif"),O.setAttribute("font-size","16"),O.setAttribute("font-weight","900"),O.textContent=gt[N],w.appendChild(O)}else w.style.opacity="0.26",w.style.pointerEvents="none";if(c!==null){if(T===c){const D=Number(w.dataset.x0??24),U=Number(w.dataset.y0??30),q=Number(w.dataset.cx??D+55),O=Number(w.dataset.cy??U+56),G=document.createElementNS("http://www.w3.org/2000/svg","g");G.setAttribute("class",i.reducedMotion?"":"ws7-loupe-reticle");const Z=T===a.targetZoneIdx?"#22C55E":"#FFD166";G.innerHTML=`
                <circle cx="${q}" cy="${O}" r="26" fill="none" stroke="${Z}" stroke-width="3" stroke-dasharray="7 4"/>
                <line x1="${q-34}" y1="${O}" x2="${q-18}" y2="${O}" stroke="#FFFDF7" stroke-width="2.2"/>
                <line x1="${q+18}" y1="${O}" x2="${q+34}" y2="${O}" stroke="#FFFDF7" stroke-width="2.2"/>
                <line x1="${q}" y1="${O-34}" x2="${q}" y2="${O-18}" stroke="#FFFDF7" stroke-width="2.2"/>
                <line x1="${q}" y1="${O+18}" x2="${q}" y2="${O+34}" stroke="#FFFDF7" stroke-width="2.2"/>
              `,w.appendChild(G)}return}w.addEventListener("click",()=>r(T)),w.addEventListener("keydown",D=>{(D.key==="Enter"||D.key===" ")&&(D.preventDefault(),r(T))})})};n(null);const h=document.createElement("div");h.className="ws7-cyano-legend-grid",e.choices.forEach((c,p)=>{const w=b[p],T=document.createElement("button");T.type="button",T.className="ws7-cyano-legend-btn ws7-cream-plaque",T.dataset.choiceIdx=String(p),T.innerHTML=`
          <span class="ws7-choice-copy" style="font-size:14.5px;"><strong style="color:#008B9A;font-family:var(--ws7-toy-caps);">${gt[p]}.</strong> ${K(c)}</span>
          ${Ne(e,p,i)}
          <div class="ws7-poll-slot"></div>
        `,T.addEventListener("click",()=>r(w)),I.push(T),v.push(T.querySelector(".ws7-poll-slot")),h.appendChild(T)}),y.appendChild(h),xe=()=>{if(d||x||g)return[];const c=We(e.answerIdx,e,H);for(const p of c){H.add(p),M.add(b[p]);const w=I[p];w&&(w.classList.add("is-fifty-cut"),w.disabled=!0,Re(w),v[p].classList.remove("is-visible"),v[p].innerHTML="")}return n(null),i.onTactileSfx?.("SHUTTER_CLACK"),c},de=c=>{if(d||x||g)return;const p=[0,1,2,3].filter(N=>!H.has(N)),w=Xe(c,p);let T=-1;w.forEach(N=>{N>T&&(T=N)}),[0,1,2,3].forEach(N=>{const D=v[N];if(H.has(N)){D.classList.remove("is-visible"),D.innerHTML="";return}const U=w.get(N)??0;D.innerHTML=je(U,U===T&&T>0),D.classList.add("is-visible")}),i.onTactileSfx?.("DETENT")};break}}return queueMicrotask(()=>{g||qe(s)}),{toyId:t,cardStyle:l,applyFiftyFiftyPrune(){return Ae!==null||(Ae=xe(),queueMicrotask(()=>{g||qe(s)})),Ae},showAudiencePollOverlay(a){de(a),queueMicrotask(()=>{g||qe(s)})},rearmInputWindow(a=320){if(g)return;const y=Math.max(0,Number.isFinite(a)?a:320);_=!1,$=P()+y;for(const m of z)m();!d&&!x&&u.querySelectorAll(".is-thrown, .is-amber-lock").forEach(m=>{m.classList.remove("is-thrown","is-amber-lock")})},dispose(){if(!g){g=!0;for(const a of j)window.clearTimeout(a);for(const a of B)a();u.parentElement===s&&s.removeChild(u)}}}}const Ki=["A","B","C","D"],st=[{tone:"cream",doorName:"SHUTTER 1",lipHex:"#008B94"},{tone:"teal",doorName:"SHUTTER 2",lipHex:"#008B94"},{tone:"gold",doorName:"SHUTTER 3",lipHex:"#F2A922"},{tone:"cerise",doorName:"SHUTTER 4",lipHex:"#E6397A"}],yt="ws8-four-shutter-deluxe-styles";let nt=0;function qi(){if(nt+=1,typeof document>"u")return;let s=document.getElementById(yt);s||(s=document.createElement("style"),s.id=yt,document.head.appendChild(s)),s.dataset.version!=="v12.0-sunlit-shutter-wall"&&(s.dataset.version="v12.0-sunlit-shutter-wall",s.textContent=`
    @keyframes ws8LouverSlideUp {
      0% {
        opacity: 1;
        transform: perspective(560px) rotateX(0deg) translateY(0%);
      }
      55% {
        opacity: 0.92;
        transform: perspective(560px) rotateX(62deg) translateY(-58%);
      }
      100% {
        opacity: 0;
        transform: perspective(560px) rotateX(84deg) translateY(-102%);
      }
    }

    @keyframes ws8CreamBloomIn {
      0% {
        background-color: #FFE7A8;
        box-shadow:
          inset 0 0 0 2px #FFD166,
          0 0 18px rgba(255, 209, 102, 0.65);
      }
      100% {
        background-color: #FFF6E3;
      }
    }

    @keyframes ws8ActiveTubePulse {
      from {
        box-shadow:
          inset 0 1.5px 0 #FFFDF7,
          0 2px 0 #A84D10,
          0 0 0 1.5px #FF6B35,
          0 0 10px rgba(242, 169, 34, 0.52);
      }
      to {
        box-shadow:
          inset 0 1.5px 0 #FFFFFF,
          0 2px 0 #A84D10,
          0 0 0 2px #F2A922,
          0 0 18px rgba(255, 107, 53, 0.78);
      }
    }

    @keyframes ws8ClutchPulse {
      from {
        transform: translateY(2px) scale(1);
        box-shadow:
          inset 0 2px 0 #FFFFFF,
          0 1px 0 #9E6300,
          0 0 0 3px #FFD166,
          0 0 16px rgba(255, 209, 102, 0.75);
      }
      to {
        transform: translateY(1px) scale(1.012);
        box-shadow:
          inset 0 2px 0 #FFFFFF,
          0 1px 0 #9E6300,
          0 0 0 4px #FFF3B0,
          0 0 30px rgba(255, 190, 46, 0.98);
      }
    }

    @keyframes ws8BadgePop {
      0% {
        opacity: 0;
        transform: scale(0.84);
      }
      70% {
        opacity: 1;
        transform: scale(1.06);
      }
      100% {
        opacity: 1;
        transform: scale(1);
      }
    }

    @keyframes ws8PollBarGrow {
      from { transform: scaleX(0); }
      to { transform: scaleX(1); }
    }

    /* Safe-centering inside Question Chassis Toy Bay */
    .ws7-toy-bay:has(> .ws8-shutter-deluxe-root) {
      justify-content: flex-start !important;
      min-height: 0;
    }

    .ws8-shutter-deluxe-root {
      --ws8-sans: 'Plus Jakarta Sans', 'Jost', system-ui, -apple-system, 'Segoe UI', sans-serif;
      --ws8-caps: 'Jost', 'League Spartan', 'Plus Jakarta Sans', system-ui, sans-serif;
      --ws8-num: 'Michroma', 'Chakra Petch', 'Jost', sans-serif;
      container-type: inline-size;
      container-name: ws8shutter;
      position: relative;
      width: 100%;
      min-width: 0;
      margin: auto 0;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 7px;
      font-family: var(--ws8-sans);
      font-variant-numeric: tabular-nums;
      user-select: none;
      -webkit-user-select: none;
      touch-action: manipulation;
      color: #141B29;
    }

    .ws8-shutter-deluxe-root *,
    .ws8-shutter-deluxe-root *::before,
    .ws8-shutter-deluxe-root *::after {
      box-sizing: border-box;
    }

    /* ========================================================================
       1. SUNLIT 1966 BRUSHED CHAMPAGNE-ALUMINUM & WARM IVORY STEP TRACK
       ======================================================================== */
    .ws8-shutter-marquee {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 5px 7px;
      border-radius: 12px;
      background:
        radial-gradient(circle at 14% 0%, rgba(255, 253, 247, 0.94) 0%, transparent 58%),
        radial-gradient(circle at 86% 0%, rgba(242, 169, 34, 0.24) 0%, transparent 58%),
        linear-gradient(180deg, #FFFDF7 0%, #EFE4CA 56%, #E2D2AE 100%);
      box-shadow:
        inset 0 1.5px 0 #FFFFFF,
        inset 0 0 0 1.6px #C89E4C,
        0 3px 10px rgba(74, 42, 18, 0.18);
    }

    .ws8-shutter-ladder-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr) auto minmax(0, 1fr) auto minmax(0, 1fr);
      align-items: center;
      gap: 3px;
      width: 100%;
    }

    .ws8-ladder-arrow {
      font-family: var(--ws8-caps);
      font-size: 13px;
      font-weight: 900;
      color: #8A5A19;
      opacity: 0.92;
      line-height: 1;
      padding: 0 1px;
    }

    .ws8-ladder-tube {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 34px;
      padding: 3px 4px;
      border-radius: 8px;
      background: linear-gradient(180deg, #FFFDF7 0%, #F5ECD8 68%, #EADBC0 100%);
      box-shadow:
        inset 0 1px 0 #FFFFFF,
        inset 0 0 0 1.3px #C9A458,
        0 1.5px 0 #B58F46;
      color: #5A4632;
      text-align: center;
      transition: transform 0.16s ease, background 0.18s ease, opacity 0.18s ease, box-shadow 0.18s ease;
    }

    .ws8-ladder-tube-mult {
      font-family: var(--ws8-caps);
      font-size: 14px;
      font-weight: 900;
      letter-spacing: 0.03em;
      line-height: 1.05;
      white-space: nowrap;
    }

    .ws8-ladder-tube-sub {
      font-family: var(--ws8-caps);
      font-size: 13px;
      font-weight: 800;
      letter-spacing: 0.03em;
      line-height: 1.05;
      opacity: 0.92;
      white-space: nowrap;
    }

    .ws8-ladder-tube[data-state="active"] {
      background: linear-gradient(135deg, #FFF2B2 0%, #F2A922 52%, #FF7838 100%);
      color: #141B29;
      transform: translateY(-1px);
      box-shadow:
        inset 0 1.5px 0 #FFFDF7,
        0 2px 0 #A84D10,
        0 0 0 1.8px #FF6B35,
        0 0 14px rgba(242, 169, 34, 0.68);
    }

    .ws8-shutter-deluxe-root[data-reduced-motion="false"] .ws8-ladder-tube[data-state="active"] {
      animation: ws8ActiveTubePulse 1.35s ease-in-out infinite alternate;
    }

    .ws8-ladder-tube[data-state="spent"] {
      opacity: 0.68;
      background: linear-gradient(180deg, #F0E7D4 0%, #E3D6BC 100%);
      color: #85725B;
      box-shadow: inset 0 0 0 1px rgba(162, 128, 68, 0.44);
    }

    .ws8-ladder-tube[data-state="spent"] .ws8-ladder-tube-mult {
      text-decoration: line-through;
      text-decoration-thickness: 1.5px;
    }

    .ws8-writer-perk-banner {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 2px 8px;
      border-radius: 7px;
      background: linear-gradient(90deg, #006E78 0%, #008B94 50%, #006E78 100%);
      box-shadow: inset 0 0 0 1.5px #FFD166;
      color: #FFFDF7;
      font-family: var(--ws8-caps);
      font-size: 13.5px;
      font-weight: 900;
      letter-spacing: 0.04em;
      line-height: 1.15;
      text-align: center;
    }

    /* ========================================================================
       2. MAIN BODY (STACKED IN PORTRAIT, 2-COLUMN SPLIT IN LANDSCAPE / WIDE)
       ======================================================================== */
    .ws8-shutter-deluxe-body {
      display: flex;
      flex-direction: column;
      gap: 7px;
      width: 100%;
      min-width: 0;
    }

    .ws8-shutter-left-col {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
    }

    /* Sunlit 1966 American Walnut & Spun-Brass Motorized Shutter Frame */
    .ws8-walnut-cabinet {
      position: relative;
      padding: 6px;
      border-radius: 13px;
      background:
        radial-gradient(circle at 6px 6px, #FFE484 1.6px, #4A2410 2.5px, transparent 3px),
        radial-gradient(circle at calc(100% - 6px) 6px, #FFE484 1.6px, #4A2410 2.5px, transparent 3px),
        radial-gradient(circle at 6px calc(100% - 6px), #FFE484 1.6px, #4A2410 2.5px, transparent 3px),
        radial-gradient(circle at calc(100% - 6px) calc(100% - 6px), #FFE484 1.6px, #4A2410 2.5px, transparent 3px),
        repeating-linear-gradient(
          94deg,
          rgba(255, 226, 182, 0.06) 0px,
          rgba(255, 226, 182, 0.06) 3px,
          rgba(42, 18, 6, 0.08) 3px,
          rgba(42, 18, 6, 0.08) 9px
        ),
        linear-gradient(180deg, #7E4529 0%, #6E3B23 55%, #552B17 100%);
      box-shadow:
        inset 0 1.5px 0 rgba(255, 232, 192, 0.42),
        inset 0 0 0 1.8px #D9AE62,
        0 5px 14px rgba(5, 14, 26, 0.38);
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }

    .ws8-shutter-bay {
      position: relative;
      min-height: 56px;
      border-radius: 10px;
      overflow: hidden;
      background: #552B17;
      display: flex;
      align-items: stretch;
      justify-content: stretch;
    }

    /* Warm Broadcast Cream (#FFF6E3) Backlit Acrylite Clue Plaque */
    .ws8-shutter-plaque {
      position: relative;
      width: 100%;
      min-height: 56px;
      padding: 8px 9px 7px 9px;
      border-radius: 10px;
      background:
        repeating-linear-gradient(
          0deg,
          rgba(148, 112, 54, 0.025) 0px,
          rgba(148, 112, 54, 0.025) 1px,
          transparent 1px,
          transparent 4px
        ),
        linear-gradient(180deg, #FFFDF8 0%, #FFF6E3 72%, #F1DFBE 100%);
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        inset 0 -1.5px 0 rgba(186, 154, 98, 0.55);
      color: #141B29;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 2px;
    }

    .ws8-shutter-plaque.is-fresh-bloom {
      animation: ws8CreamBloomIn 0.36s ease-out both;
    }

    /* Retracted Painted Louver Lip tucked at top of open window */
    .ws8-retracted-lip {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: var(--shutter-lip-hex, #008B94);
      box-shadow: 0 1px 2px rgba(20, 27, 41, 0.25);
      pointer-events: none;
    }

    .ws8-shutter-clue-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
    }

    .ws8-shutter-clue-tag {
      display: inline-flex;
      align-items: center;
      padding: 1px 6px;
      border-radius: 4px;
      background: linear-gradient(180deg, #008B94 0%, #006E78 100%);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32);
      color: #FFFDF7;
      font-family: var(--ws8-caps);
      font-size: 13px;
      font-weight: 900;
      letter-spacing: 0.04em;
      line-height: 1.1;
    }

    .ws8-shutter-inline-idx {
      display: none;
      font-family: var(--ws8-caps);
      font-size: 13px;
      font-weight: 900;
      color: #006E78;
      margin-right: 4px;
    }

    @media (max-height: 700px) and (orientation: portrait),
           (max-height: 500px) and (orientation: landscape) {
      .ws8-shutter-inline-idx {
        display: inline;
      }
    }

    .ws8-shutter-clue-copy {
      font-family: var(--ws8-sans);
      font-size: 15px;
      font-weight: 700;
      line-height: 1.22;
      color: #141B29;
      white-space: normal;
      overflow-wrap: break-word;
      word-break: normal;
      hyphens: none;
    }

    /* Colorful 1966 Laugh-In Painted Motorized Louver Door Button */
    .ws8-louver-door {
      position: relative;
      z-index: 2;
      width: 100%;
      min-height: 56px;
      padding: 6px 8px 11px 8px;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      text-align: center;
      transform-origin: top center;
      transition: filter 0.12s ease, transform 0.12s ease;
    }

    /* Horizontal Motorized Louver Slat Grooves */
    .ws8-louver-door::before {
      content: '';
      position: absolute;
      inset: 4px 7px 11px 7px;
      border-radius: 6px;
      background: repeating-linear-gradient(
        180deg,
        rgba(255, 255, 255, 0.16) 0px,
        rgba(255, 255, 255, 0.16) 2px,
        transparent 2px,
        transparent 6px,
        rgba(8, 18, 32, 0.16) 6px,
        rgba(8, 18, 32, 0.16) 8px
      );
      pointer-events: none;
    }

    /* Left Brass Barrel Hinge Pins on Unopened Studio Doors */
    .ws8-louver-hinges {
      position: absolute;
      left: 3px;
      top: 8px;
      bottom: 10px;
      width: 4px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      pointer-events: none;
      z-index: 2;
    }

    .ws8-louver-hinges::before,
    .ws8-louver-hinges::after {
      content: '';
      display: block;
      width: 4px;
      height: 10px;
      border-radius: 2px;
      background: linear-gradient(90deg, #FFF3B0 0%, #D99B1E 60%, #7D5200 100%);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.45);
    }

    /* 3D Sculpted Spun-Brass Pull Handle at Bottom Center */
    .ws8-louver-door::after {
      content: '';
      position: absolute;
      bottom: 4px;
      left: 50%;
      transform: translateX(-50%);
      width: 34px;
      height: 6px;
      border-radius: 999px;
      background: linear-gradient(180deg, #FFF6C4 0%, #F2A922 55%, #9E6200 100%);
      box-shadow:
        0 0 0 1.2px rgba(20, 27, 41, 0.58),
        0 2px 3px rgba(0, 0, 0, 0.48);
      pointer-events: none;
    }

    .ws8-louver-door[data-tone="teal"] {
      background: linear-gradient(180deg, #00B4C0 0%, #008B94 65%, #00666E 100%);
      color: #FFFDF7;
      box-shadow:
        inset 0 2px 0 rgba(255, 255, 255, 0.42),
        inset 0 0 0 1.5px rgba(255, 228, 132, 0.55),
        0 3px 0 #004A50;
    }

    .ws8-louver-door[data-tone="gold"] {
      background: linear-gradient(180deg, #FFD25A 0%, #F2A922 65%, #C98208 100%);
      color: #141B29;
      box-shadow:
        inset 0 2px 0 rgba(255, 255, 255, 0.62),
        inset 0 0 0 1.5px rgba(20, 27, 41, 0.28),
        0 3px 0 #8F5900;
    }

    .ws8-louver-door[data-tone="cerise"] {
      background: linear-gradient(180deg, #F55391 0%, #E6397A 65%, #B31E57 100%);
      color: #FFFDF7;
      box-shadow:
        inset 0 2px 0 rgba(255, 255, 255, 0.42),
        inset 0 0 0 1.5px rgba(255, 228, 132, 0.52),
        0 3px 0 #7D113B;
    }

    .ws8-louver-door[data-next="true"] {
      box-shadow:
        inset 0 2px 0 rgba(255, 255, 255, 0.68),
        0 0 0 2px #FFD166,
        0 3px 10px rgba(255, 209, 102, 0.48);
    }

    .ws8-louver-door:hover:not(:disabled) {
      filter: brightness(1.06);
      transform: translateY(-1px);
    }

    .ws8-louver-door:active:not(:disabled) {
      transform: translateY(1px);
    }

    .ws8-louver-door.is-retracting {
      position: absolute;
      inset: 0;
      pointer-events: none;
      animation: ws8LouverSlideUp 0.26s cubic-bezier(0.22, 1.12, 0.36, 1) forwards;
    }

    .ws8-louver-title {
      position: relative;
      z-index: 1;
      font-family: var(--ws8-caps);
      font-size: 14.5px;
      font-weight: 900;
      letter-spacing: 0.05em;
      line-height: 1.1;
    }

    .ws8-louver-sub {
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      padding: 1px 7px;
      border-radius: 999px;
      background: linear-gradient(180deg, #FFFDF7 0%, #F5ECD8 100%);
      box-shadow:
        inset 0 1px 0 #FFFFFF,
        0 0 0 1.2px rgba(142, 92, 14, 0.65),
        0 1px 3px rgba(32, 16, 6, 0.25);
      color: #141B29;
      font-family: var(--ws8-caps);
      font-size: 13px;
      font-weight: 900;
      letter-spacing: 0.03em;
      line-height: 1.15;
    }

    .ws8-peek-shutter-icon {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 19px;
      height: 19px;
    }

    /* Dedicated Peek Next Shutter Studio Lever Bar (>= 48x48px guaranteed at all DPIs) */
    .ws8-peek-shutter-btn {
      width: 100%;
      min-height: 50px;
      padding: 6px 12px;
      border: none;
      border-radius: 12px;
      background: linear-gradient(180deg, #FF8354 0%, #FF6B35 58%, #D94B1A 100%);
      box-shadow:
        inset 0 2px 0 rgba(255, 255, 255, 0.5),
        inset 0 0 0 1.5px rgba(255, 209, 102, 0.62),
        0 3.5px 0 #962E0A,
        0 6px 14px rgba(6, 16, 30, 0.34);
      color: #FFFDF7;
      font-family: var(--ws8-caps);
      font-size: 14.5px;
      font-weight: 900;
      letter-spacing: 0.04em;
      line-height: 1.15;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      text-align: center;
      transition: transform 0.1s ease, filter 0.12s ease, opacity 0.14s ease;
    }

    .ws8-peek-shutter-btn:hover:not(:disabled) {
      filter: brightness(1.06);
      transform: translateY(-1px);
    }

    .ws8-peek-shutter-btn:active:not(:disabled) {
      transform: translateY(2px);
    }

    .ws8-peek-shutter-btn[data-all-open="true"] {
      display: none;
    }

    /* ========================================================================
       3. 4 CRISP PUSH-BUTTON CHOICE PADS (A / B / C / D) + 2-BEAT LOCK-IN
       ======================================================================== */
    .ws8-shutter-choices-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 7px;
      width: 100%;
      min-width: 0;
      align-content: stretch;
    }

    .ws8-choice-pad {
      --ws8-pad-accent: #008B94;
      position: relative;
      overflow: hidden;
      min-height: 52px;
      padding: 6px 9px 6px 8px;
      border: none;
      border-radius: 12px;
      background:
        linear-gradient(128deg, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0) 46%),
        radial-gradient(ellipse 84% 92% at 52% 42%, #FFFFFF 0%, #FFF7E2 60%, #EAD3A8 100%);
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        inset 5.5px 0 0 var(--ws8-pad-accent),
        0 0 0 1.4px rgba(217, 164, 65, 0.7),
        0 3.5px 0 #8F5B1E,
        0 6px 14px rgba(28, 16, 8, 0.34);
      color: #141B29;
      cursor: pointer;
      text-align: left;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 7px;
      min-width: 0;
      transition: transform 0.1s ease, box-shadow 0.12s ease, background 0.12s ease, opacity 0.14s ease;
    }

    .ws8-choice-pad[data-pad-tone="0"] { --ws8-pad-accent: #008B94; }
    .ws8-choice-pad[data-pad-tone="1"] { --ws8-pad-accent: #F2A922; }
    .ws8-choice-pad[data-pad-tone="2"] { --ws8-pad-accent: #1746A2; }
    .ws8-choice-pad[data-pad-tone="3"] { --ws8-pad-accent: #E6397A; }

    .ws8-choice-pad:hover:not(:disabled) {
      transform: translateY(-1px);
    }

    .ws8-choice-pad:active:not(:disabled) {
      transform: translateY(2px);
    }

    .ws8-pad-medallion {
      flex: 0 0 30px;
      width: 30px;
      height: 30px;
      border-radius: 8px;
      background:
        radial-gradient(circle at 30% 26%, rgba(255, 255, 255, 0.45) 0%, transparent 48%),
        var(--ws8-pad-accent);
      color: #FFFDF7;
      border: 1.5px solid #F6D379;
      font-family: var(--ws8-caps);
      font-size: 15px;
      font-weight: 900;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-shadow:
        inset 0 1.5px 0 rgba(255, 255, 255, 0.55),
        0 0 0 1px #8A540C,
        0 2px 4px rgba(28, 16, 8, 0.32);
    }

    .ws8-choice-pad[data-pad-tone="1"] .ws8-pad-medallion {
      color: #141B29;
    }

    .ws8-pad-body {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .ws8-pad-inline-letter {
      display: none;
      font-family: var(--ws8-caps);
      font-weight: 900;
      color: var(--ws8-pad-accent);
      margin-right: 4px;
    }

    .ws8-choice-pad[data-pad-tone="1"] .ws8-pad-inline-letter {
      color: #B87400;
    }

    .ws8-pad-label {
      font-family: var(--ws8-sans);
      font-size: 15px;
      font-weight: 700;
      line-height: 1.2;
      color: #141B29;
      white-space: normal;
      overflow-wrap: normal;
      word-break: normal;
      hyphens: none;
    }

    .ws8-choice-pad[data-long-token="true"] .ws8-pad-label {
      overflow-wrap: break-word;
      letter-spacing: -0.02em;
    }

    .ws8-pad-tail {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    /* High-Contrast Badge Boost */
    .ws8-shutter-deluxe-root[data-high-contrast="true"] .ws8-choice-pad,
    .ws8-shutter-deluxe-root[data-high-contrast="true"] .ws8-shutter-plaque {
      outline: 2px solid #141B29;
      outline-offset: -2px;
    }

    /* Diegetic Stamps & 50/50 Cut + Solari Poll Bars */
    .ws8-meta-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px;
    }

    .ws8-meta-row:empty {
      display: none;
    }

    .ws8-stamp-void {
      display: inline-flex;
      align-items: center;
      padding: 1px 6px;
      border-radius: 4px;
      background: #FDE8E8;
      color: #B51722;
      font-family: var(--ws8-caps);
      font-size: 13px;
      font-weight: 900;
      letter-spacing: 0.04em;
      line-height: 1.1;
      white-space: nowrap;
      box-shadow: inset 0 0 0 1.6px #B51722;
    }

    .ws8-stamp-fifty {
      display: inline-flex;
      align-items: center;
      padding: 1px 6px;
      border-radius: 4px;
      background: linear-gradient(180deg, #6E3B23 0%, #4E2714 100%);
      color: #FFE484;
      font-family: var(--ws8-caps);
      font-size: 13px;
      font-weight: 900;
      letter-spacing: 0.04em;
      line-height: 1.1;
      white-space: nowrap;
      box-shadow: inset 0 0 0 1.5px #FFD166;
      animation: ws8BadgePop 0.2s ease-out both;
    }

    .ws8-canary-tick {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 1px 6px;
      border-radius: 4px;
      background: #E0F4FF;
      color: #005A9C;
      font-family: var(--ws8-caps);
      font-size: 13px;
      font-weight: 800;
      line-height: 1.1;
      white-space: nowrap;
      box-shadow: inset 0 0 0 1.5px #0077B6;
    }

    .ws8-uv-poison {
      display: inline-flex;
      align-items: center;
      padding: 1px 6px;
      border-radius: 4px;
      background: #F1E6FF;
      color: #5B189A;
      font-family: var(--ws8-caps);
      font-size: 13px;
      font-weight: 800;
      line-height: 1.1;
      white-space: nowrap;
      box-shadow: inset 0 0 0 1.5px #7B2CBF;
    }

    .ws8-choice-pad.is-fifty-cut {
      opacity: 0.42 !important;
      filter: saturate(0.24);
      pointer-events: none !important;
      cursor: not-allowed !important;
    }

    .ws8-choice-pad.is-fifty-cut .ws8-pad-label {
      text-decoration: line-through;
      text-decoration-thickness: 2px;
      text-decoration-color: #B51722;
    }

    .ws8-poll-slot {
      display: none;
      margin-top: 2px;
      width: 100%;
    }

    .ws8-poll-slot.is-visible {
      display: block;
    }

    .ws8-poll-badge {
      display: flex;
      align-items: center;
      gap: 5px;
      width: 100%;
      padding: 2px 5px;
      border-radius: 6px;
      background: linear-gradient(180deg, #FFFDF7 0%, #F3E6CA 100%);
      box-shadow: inset 0 0 0 1.3px #C8A252;
    }

    .ws8-poll-badge[data-leader="true"] {
      box-shadow: inset 0 0 0 1.6px #D9860B, 0 0 8px rgba(242, 169, 34, 0.35);
    }

    .ws8-poll-track {
      flex: 1 1 auto;
      min-width: 22px;
      height: 7px;
      border-radius: 999px;
      background: #E2D3B3;
      overflow: hidden;
    }

    .ws8-poll-fill {
      display: block;
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #008B94 0%, #00B4C0 100%);
      transform-origin: left center;
      animation: ws8PollBarGrow 0.3s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .ws8-poll-badge[data-leader="true"] .ws8-poll-fill {
      background: linear-gradient(90deg, #D9860B 0%, #F2A922 100%);
    }

    .ws8-poll-pct {
      flex: 0 0 auto;
      font-family: var(--ws8-caps);
      font-size: 13px;
      font-weight: 900;
      color: #141B29;
      line-height: 1;
      white-space: nowrap;
    }

    .ws8-poll-badge[data-leader="true"] .ws8-poll-pct {
      color: #8A4E00;
    }

    /* 2-Beat Studio Lock-In & True-Answer Tally States */
    .ws8-shutter-deluxe-root.is-console-locked button {
      pointer-events: none;
    }

    .ws8-shutter-deluxe-root.is-console-locked .ws8-choice-pad:not(.is-amber-lock):not(.is-reveal-correct):not(.is-reveal-wrong) {
      opacity: 0.6;
    }

    .ws8-choice-pad.is-amber-lock {
      transform: translateY(2px);
      background: radial-gradient(circle at 50% 45%, #FFFDF7 0%, #FFF0A8 56%, #F7B728 100%) !important;
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        0 1px 0 #A86B00,
        0 0 0 3px #FFD166,
        0 0 24px rgba(255, 209, 102, 0.9) !important;
    }

    .ws8-choice-pad.is-clutch-lock {
      animation: ws8ClutchPulse 0.28s ease-in-out infinite alternate !important;
    }

    .ws8-choice-pad.is-reveal-correct {
      opacity: 1 !important;
      filter: none !important;
      transform: translateY(-1px);
      background: linear-gradient(180deg, #E8FFF1 0%, #B8F7D2 62%, #7CEBA8 100%) !important;
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        inset 6px 0 0 #0F9D58,
        0 3px 0 #0B7A42,
        0 0 0 3px #22C55E,
        0 0 26px rgba(34, 197, 94, 0.88) !important;
    }

    .ws8-choice-pad.is-reveal-wrong {
      opacity: 1 !important;
      transform: translateY(2px);
      background: linear-gradient(180deg, #FFF0F0 0%, #FFD0CE 62%, #FCA5A5 100%) !important;
      box-shadow:
        inset 0 2px 0 #FFFFFF,
        inset 6px 0 0 #C81E1E,
        0 2px 0 #991B1B,
        0 0 0 3px #EF4444,
        0 0 22px rgba(239, 68, 68, 0.8) !important;
    }

    .ws8-lock-badge {
      position: absolute;
      top: 4px;
      right: 6px;
      z-index: 3;
      padding: 2px 7px;
      border-radius: 999px;
      background: linear-gradient(180deg, #7A3E18 0%, #52260C 100%);
      color: #FFF3B0;
      box-shadow: 0 0 0 1.8px #FFD166, 0 2px 8px rgba(48, 22, 6, 0.38);
      font-family: var(--ws8-caps);
      font-size: 13px;
      font-weight: 900;
      letter-spacing: 0.04em;
      line-height: 1.05;
      white-space: nowrap;
      animation: ws8BadgePop 0.16s ease-out both;
    }

    .ws8-tally-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 26px;
      height: 26px;
      padding: 0 6px;
      border-radius: 999px;
      font-family: var(--ws8-caps);
      font-size: 14.5px;
      font-weight: 900;
      line-height: 1;
      color: #FFFFFF;
      animation: ws8BadgePop 0.16s ease-out both;
    }

    .ws8-tally-badge.is-correct {
      background: #0F8A49;
      box-shadow: 0 0 0 2px #FFFFFF, 0 0 12px rgba(34, 197, 94, 0.8);
    }

    .ws8-tally-badge.is-wrong {
      background: #C81E1E;
      box-shadow: 0 0 0 2px #FFFFFF, 0 0 12px rgba(239, 68, 68, 0.78);
    }

    /* ========================================================================
       4. WIDE CONTAINER & LANDSCAPE 2-COLUMN SPLIT:
          Left Column = 4 Motorized Shutters + Peek Lever
          Right Column = 2x2 Choice Pads (A / B / C / D)
       ======================================================================== */
    @container ws8shutter (min-width: 560px) {
      .ws8-shutter-deluxe-body {
        display: grid;
        grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
        gap: 10px;
        align-items: stretch;
      }

      .ws8-shutter-choices-grid {
        align-content: center;
      }
    }

    /* Compact Mobile Portrait (390x660 / <= 700px height): Zero Scroll, >= 48px Targets! */
    @media (max-height: 700px) and (orientation: portrait) {
      .ws7-question-chassis:has(.ws8-shutter-deluxe-root) .ws7-clue-body {
        padding: 6px 12px 5px 12px;
      }
      .ws7-question-chassis:has(.ws8-shutter-deluxe-root) .ws7-toy-bay {
        padding: 5px 9px 7px 9px;
      }
      .ws8-shutter-deluxe-root {
        gap: 4px;
      }
      .ws8-shutter-marquee {
        padding: 3px 6px;
        gap: 2px;
      }
      .ws8-ladder-tube {
        min-height: 28px;
        padding: 2px 3px;
      }
      .ws8-shutter-deluxe-body {
        gap: 4px;
      }
      .ws8-shutter-left-col {
        gap: 4px;
      }
      .ws8-walnut-cabinet {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        padding: 4px;
        gap: 4px;
      }
      .ws8-shutter-bay,
      .ws8-shutter-plaque {
        min-height: 48px;
      }
      .ws8-louver-door {
        min-height: 48px;
      }
      .ws8-shutter-plaque {
        padding: 5px 7px 4px 7px;
      }
      .ws8-shutter-clue-head {
        display: none;
      }
      .ws8-shutter-clue-copy {
        font-size: 15px;
        line-height: 1.15;
      }
      .ws8-peek-shutter-btn {
        min-height: 50px;
        padding: 5px 10px;
      }
      .ws8-shutter-choices-grid {
        gap: 5px;
      }
      .ws8-choice-pad {
        min-height: 50px;
        padding: 5px 7px;
        gap: 6px;
      }
      .ws8-pad-medallion {
        flex: 0 0 25px;
        width: 25px;
        height: 25px;
        font-size: 14px;
      }
      .ws8-pad-label {
        font-size: 15px;
        line-height: 1.15;
      }
    }

    /* Compact Mobile Landscape (844x390 / <= 500px height):
       Enforces 2-Column Split (4 Shutters Left | 2x2 Choice Pads Right), 0px Overflow, >= 48px Targets! */
    @media (max-height: 500px) and (orientation: landscape) {
      .ws7-question-chassis:has(.ws8-shutter-deluxe-root) {
        grid-template-columns: minmax(0, 32%) minmax(0, 68%);
      }
      .ws7-question-chassis:has(.ws8-shutter-deluxe-root) .ws7-toy-bay {
        padding: 5px 8px;
      }
      .ws8-shutter-deluxe-root {
        gap: 4px;
      }
      .ws8-shutter-marquee {
        padding: 3px 6px;
        gap: 2px;
      }
      .ws8-ladder-tube {
        min-height: 27px;
        padding: 2px 3px;
      }
      .ws8-ladder-tube-mult {
        font-size: 13.5px;
      }
      .ws8-ladder-tube-sub {
        font-size: 13px;
      }
      .ws8-shutter-deluxe-body {
        display: grid;
        grid-template-columns: minmax(0, 1.04fr) minmax(0, 1fr);
        gap: 7px;
        align-items: center;
      }
      .ws8-shutter-left-col {
        gap: 4px;
      }
      .ws8-walnut-cabinet {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        padding: 4px;
        gap: 4px;
      }
      .ws8-shutter-bay,
      .ws8-shutter-plaque {
        min-height: 48px;
      }
      .ws8-louver-door {
        min-height: 48px;
      }
      .ws8-shutter-plaque {
        padding: 5px 6px 4px 6px;
      }
      .ws8-shutter-clue-head {
        display: none;
      }
      .ws8-shutter-clue-copy {
        font-size: 15px;
        line-height: 1.13;
      }
      .ws8-peek-shutter-btn {
        min-height: 50px;
        padding: 4px 8px;
        font-size: 13.5px;
      }
      .ws8-shutter-choices-grid {
        gap: 5px;
      }
      .ws8-choice-pad {
        min-height: 50px;
        padding: 4px 7px 4px 8px;
        gap: 4px;
      }
      .ws8-pad-medallion {
        display: none;
      }
      .ws8-pad-inline-letter {
        display: inline;
      }
      .ws8-pad-label {
        font-size: 14.5px;
        line-height: 1.15;
      }
    }
  `)}function ji(){nt=Math.max(0,nt-1),nt===0&&typeof document<"u"&&document.getElementById(yt)?.remove()}function _t(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const Wi='<span class="ws8-peek-shutter-icon" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="1.5" y="2.5" width="11" height="17" rx="2.2" fill="#FFF6E3" stroke="#6E3B23" stroke-width="1.5"/><line x1="3.5" y1="6.5" x2="10.5" y2="6.5" stroke="#B87400" stroke-width="1.6" stroke-linecap="round"/><line x1="3.5" y1="10.5" x2="10.5" y2="10.5" stroke="#008B94" stroke-width="1.6" stroke-linecap="round"/><line x1="3.5" y1="14.5" x2="10.5" y2="14.5" stroke="#E6397A" stroke-width="1.6" stroke-linecap="round"/><circle cx="16.5" cy="7.5" r="3.4" fill="#FFE694" stroke="#6E3B23" stroke-width="1.5"/><circle cx="16.5" cy="7.5" r="1.15" fill="#6E3B23"/><path d="M16.5 10.9V18.5M16.5 15.2H19.4M16.5 17.8H18.8" stroke="#FFE694" stroke-width="2" stroke-linecap="round"/><path d="M16.5 10.9V18.5M16.5 15.2H19.4M16.5 17.8H18.8" stroke="#6E3B23" stroke-width="1.1" stroke-linecap="round"/></svg></span>';function Xi(s){if(!Array.isArray(s))return null;const e=s.filter(t=>typeof t=="string").map(t=>t.trim()).filter(t=>t.length>0);return e.length>0?e:null}function Ve(s){return typeof s=="object"&&s!==null&&!Array.isArray(s)}function Vi(s,e){const t=s,i=Ve(t.shutters)?t.shutters:null,o=Ve(t.shutterReel)?t.shutterReel:null,l=Array.isArray(e),f=Ve(e)?e:null,u=Ve(f?.shutters)?f.shutters:null,d=Ve(f?.shutterReel)?f.shutterReel:null,x=[s.shutters?.shutters,i?.shutters,t.shutters,o?.clues,o?.shutters,t.shutterReel,t.shutterClues,t.progressiveClues,t.clues,l?e:void 0,u?.shutters,f?.shutters,d?.clues,d?.shutters,f?.clues,f?.shutterClues];for(const P of x){const $=Xi(P);if($){if($.length>=4)return{shutters:[$[0],$[1],$[2],$[3]]};const _=[...$];for(;_.length<3;)_.push(s.ahaFactoid?.trim()||s.stem);return _.push(s.stem),{shutters:[_[0],_[1],_[2],_[3]]}}}const g=s.category.replace(/_/g," ");return{shutters:[`Opening Lead (${g}): ${s.stem}`,`Second Look: Narrow the four ${g.toLowerCase()} contenders on the studio desk.`,s.ahaFactoid?.trim()||`Third Lead: Spot the clincher hidden in "${s.stem}"`,s.stem]}}function at(s){const e=Math.max(0,Math.min(Ze.length-1,s));return Ze[e]}function Zi(s){const e=`${s.activeMult.toFixed(1)}×`;return s.isCorrect?s.openCount===1?`${e} SHUTTER-1 GENIUS SOLVE!`:s.openCount===2&&s.hasWriterPerk&&s.activeMult>=1.95?`${e} WRITER-PERK SHUTTER-2 GENIUS SOLVE!`:s.openCount===2?`${e} SHUTTER-2 SHARP SOLVE!`:s.openCount===3?`${e} SHUTTER-3 CLUTCH SOLVE!`:`${e} ALL-4 SHUTTER SOLVE!`:`0.0× SHUTTER-${s.openCount} MISS`}function Qi(s,e,t){const i=[],o=[e.waiverPruneIdx,e.anchorIdx,(s+1)%4,(s+2)%4,(s+3)%4,e.poisonedFixIdx];for(const l of o)if(l>=0&&l<4&&l!==s&&!t.has(l)&&!i.includes(l)&&(i.push(l),i.length===2))break;return i}function Ji(s,e){const t=new Map;if(e.length===0)return t;const i=e.map((d,x)=>{const g=s.length===e.length&&e.length<4?s[x]:s[d];return typeof g=="number"&&Number.isFinite(g)?Math.max(0,g):0}),o=i.reduce((d,x)=>d+x,0);if(o<=0){const d=Math.floor(100/e.length);let x=100-d*e.length;return e.forEach(g=>{t.set(g,d+(x>0?1:0)),x>0&&(x-=1)}),t}let l=0,f=0;const u=i.map((d,x)=>{const g=Math.round(d/o*100);return l+=g,d>i[f]&&(f=x),g});return l!==100&&(u[f]=Math.max(0,u[f]+(100-l))),e.forEach((d,x)=>{t.set(d,u[x])}),t}function es(s,e,t){const i=[];if(t.pruneActive&&e===s.waiverPruneIdx){const o=!!s.isKlaxonMyth||t.cardStyle==="SPOT_THE_MYTH"||s.cardStyle==="SPOT_THE_MYTH";i.push(`<span class="ws8-stamp-void">${o?"ELIMINATED":"VOID"}</span>`)}return typeof t.canaryTickIdx=="number"&&e===t.canaryTickIdx&&i.push('<span class="ws8-canary-tick"><svg width="12" height="11" viewBox="0 0 14 12" fill="none" aria-hidden="true"><path d="M1.5 6.5L5.2 10L12.5 1.8" stroke="#005A9C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>CANARY TIP</span>'),t.uvLoupeActive&&e===s.poisonedFixIdx&&i.push('<span class="ws8-uv-poison">RIGGED TRAP</span>'),`<div class="ws8-meta-row">${i.join("")}</div>`}function os(s,e,t,i){const o=i&&!Array.isArray(i)?i:{};qi(),s.innerHTML="";const l=o.cardStyle??e.cardStyle??"CLASSIC_CUE",f=!!o.isClutchMoment,u=!!o.reducedMotion,d=o.dayJob==="MONOLOGUE_WRITER",x=Vi(e,i);let g=d?2:1,P=0,$=!1,_=!1,j=!1,B=null,z=null;const V=[],ne=[],we=typeof performance<"u"?performance.now():0;let Pe=!1;const W=document.createElement("div");W.className="ws8-shutter-deluxe-root",W.dataset.toyId="TOY_14_FOUR_SHUTTER_REEL",W.dataset.cardStyle=l,W.dataset.reducedMotion=u?"true":"false",W.dataset.highContrast=o.highContrastBadges?"true":"false",s.appendChild(W);const Oe=r=>{if((typeof performance<"u"?performance.now()-we:999)<180){r.preventDefault(),r.stopPropagation(),r.stopImmediatePropagation();return}Pe=!0},me=r=>{const n=typeof performance<"u"?performance.now()-we:999;r.detail>0&&(n<180||!Pe)&&(r.preventDefault(),r.stopPropagation(),r.stopImmediatePropagation())};W.addEventListener("pointerdown",Oe,!0),W.addEventListener("click",me,!0),ne.push(()=>{W.removeEventListener("pointerdown",Oe,!0),W.removeEventListener("click",me,!0)});const Fe=(r,n,h=120)=>{const c=u?Math.min(n,h):n,p=window.setTimeout(()=>{j||r()},c);V.push(p)},fe=document.createElement("div");fe.className="ws8-shutter-marquee",fe.setAttribute("role","status"),fe.setAttribute("aria-live","polite");const Ae=document.createElement("div");Ae.className="ws8-shutter-ladder-row";const xe=["CLUE 1","CLUE 2","CLUE 3","ALL 4"],de=[];Ze.forEach((r,n)=>{if(n>0){const c=document.createElement("span");c.className="ws8-ladder-arrow",c.setAttribute("aria-hidden","true"),c.textContent="→",Ae.appendChild(c)}const h=document.createElement("div");h.className="ws8-ladder-tube",h.dataset.stepIdx=String(n),h.innerHTML=`
      <span class="ws8-ladder-tube-mult">${r.toFixed(1)}×</span>
      <span class="ws8-ladder-tube-sub">${xe[n]}</span>
    `,de.push(h),Ae.appendChild(h)}),fe.appendChild(Ae);let ae=null;d&&(ae=document.createElement("div"),ae.className="ws8-writer-perk-banner",ae.textContent="★ WRITER PERK: 2 CLUES OPEN AT 2.0×!",fe.appendChild(ae)),W.appendChild(fe);const ye=document.createElement("div");ye.className="ws8-shutter-deluxe-body",W.appendChild(ye);const a=document.createElement("div");a.className="ws8-shutter-left-col",ye.appendChild(a);const y=document.createElement("div");y.className="ws8-walnut-cabinet",a.appendChild(y);const m=document.createElement("button");m.type="button",m.className="ws8-peek-shutter-btn",a.appendChild(m);const F=[],b=()=>{const r=Math.min(Ze.length-1,P),n=at(P);if(de.forEach((h,c)=>{const p=Ze[c],w=h.querySelector(".ws8-ladder-tube-mult");c===r?(h.dataset.state="active",w.textContent=`★ ${p.toFixed(1)}×`):c<r?(h.dataset.state="spent",w.textContent=`${p.toFixed(1)}×`):(h.dataset.state="upcoming",w.textContent=`${p.toFixed(1)}×`)}),ae&&(ae.textContent=P===0?"★ WRITER PERK: 2 CLUES OPEN AT 2.0×!":`★ WRITER PERK ACTIVE · ${g} CLUES OPEN AT ${n.toFixed(1)}×!`),g>=4)m.disabled=!0,m.dataset.allOpen="true",m.style.display="none",m.setAttribute("aria-hidden","true"),m.textContent=`ALL 4 SHUTTERS OPEN (${n.toFixed(1)}×)`;else{const h=at(P+1);m.disabled=!1,m.dataset.allOpen="false",m.style.display="",m.removeAttribute("aria-hidden"),m.innerHTML=`${Wi}<span>PEEK NEXT SHUTTER (DROPS TO ${h.toFixed(1)}×)</span>`,m.setAttribute("aria-label",`Peek Shutter ${g+1}. Multiplier drops from ${n.toFixed(1)}x to ${h.toFixed(1)}x`)}},S=(r,n)=>{const h=F[r];if(!h)return;const c=st[r]??st[1];if(h.querySelector(".ws8-shutter-plaque"))return;const w=document.createElement("div");w.className=`ws8-shutter-plaque${n&&!u?" is-fresh-bloom":""}`,w.style.setProperty("--shutter-lip-hex",c.lipHex),w.innerHTML=`
      <span class="ws8-retracted-lip" aria-hidden="true"></span>
      <div class="ws8-shutter-clue-head">
        <span class="ws8-shutter-clue-tag">CLUE ${r+1}</span>
      </div>
      <div class="ws8-shutter-clue-copy"><span class="ws8-shutter-inline-idx">#${r+1}</span>${_t(x.shutters[r]??"")}</div>
    `,h.prepend(w)},R=()=>{F.forEach((r,n)=>{const h=r.querySelector(".ws8-louver-door:not(.is-retracting)");if(!h)return;const c=n===g;h.dataset.next=c?"true":"false";const p=h.querySelector(".ws8-louver-sub");if(p){const w=n-g+1,T=at(P+w);p.textContent=c?`NEXT · ${T.toFixed(1)}×`:`TIER · ${T.toFixed(1)}×`}})},H=()=>{if($||_||j||g>=4)return;const r=g;g=Math.min(4,g+1),P+=1,o.onTactileSfx?.("SHUTTER_CLACK"),S(r,!0);const h=F[r]?.querySelector(".ws8-louver-door");if(h)if(u)h.remove();else{h.classList.add("is-retracting");const c=window.setTimeout(()=>{j||h.remove()},280);V.push(c)}R(),b()};for(let r=0;r<4;r++){const n=document.createElement("div");if(n.className="ws8-shutter-bay",n.dataset.shutterIdx=String(r),F.push(n),y.appendChild(n),r<g)S(r,!1);else{const h=st[r]??st[1],c=document.createElement("div");c.className="ws8-louver-door",c.style.cursor="default",c.style.pointerEvents="none",c.dataset.tone=h.tone,c.dataset.shutterDoorIdx=String(r),c.setAttribute("aria-hidden","true"),c.innerHTML=`
        <span class="ws8-louver-hinges" aria-hidden="true"></span>
        <span class="ws8-louver-title">${h.doorName}</span>
        <span class="ws8-louver-sub">SEALED</span>
      `,n.appendChild(c)}}m.addEventListener("click",()=>{H()}),R(),b();const M=document.createElement("div");M.className="ws8-shutter-choices-grid",ye.appendChild(M);const I=new Set,v=[],C=[],L=[],k=r=>{$||j||($=!0,t(r))},A=r=>{if($||_||j||I.has(r))return;_=!0,W.classList.add("is-console-locked"),W.querySelectorAll("button").forEach(J=>{J.disabled=!0});const n=at(P),h=r===e.answerIdx,c=Zi({isCorrect:h,activeMult:n,openCount:g,hasWriterPerk:d}),p=e.choices[r]??"",w={isCorrect:h,accuracyRatio:h?1:0,chipMultiplier:h?n:0,chosenSummary:h?`${p} · ${c}`:p,trueAnswerDisplay:e.choices[e.answerIdx],triggeredKlaxon:!h&&!!e.isKlaxonMyth,fellForPoisonedFix:!h&&r===e.poisonedFixIdx,summaryText:c,shutterSolvedAtCount:g,chosenChoiceIdx:r},T=v[r],N=v[e.answerIdx]??null,D=C[r]??null,U=C[e.answerIdx]??null;T.classList.add("is-amber-lock"),f&&!u&&T.classList.add("is-clutch-lock");const q=document.createElement("span");q.className="ws8-lock-badge",q.textContent="LOCKED IN...",T.appendChild(q),o.onLockInStart?.(f),o.onTactileSfx?.("THROW_SNAP");const O=f&&!o.turboMode&&!u,G=O?950:f?160:170,Z=O?280:f?240:290;Fe(()=>{if(j||$)return;T.classList.remove("is-amber-lock","is-clutch-lock"),q.remove();const J=(te,le,pe)=>{if(!te)return;te.innerHTML="";const he=document.createElement("span");he.className=`ws8-tally-badge ${le==="correct"?"is-correct":"is-wrong"}`,he.textContent=pe,te.appendChild(he)};h?(T.classList.add("is-reveal-correct"),J(D,"correct","✓")):(T.classList.add("is-reveal-wrong"),J(D,"wrong","✗"),N&&N!==T&&(N.classList.add("is-reveal-correct"),J(U,"correct","✓"))),o.onRevealFlash?.(h),Fe(()=>{k(w)},Z,150)},G,f?220:100)};e.choices.forEach((r,n)=>{const h=n,c=Ki[h],p=document.createElement("button");p.type="button",p.className="ws8-choice-pad",p.dataset.choiceIdx=String(h),p.dataset.padTone=String(h%4),/\S{15,}/.test(r)&&(p.dataset.longToken="true"),p.setAttribute("aria-label",`Option ${c}: ${r}`),p.innerHTML=`
      <span class="ws8-pad-medallion" aria-hidden="true">${c}</span>
      <span class="ws8-pad-body">
        <span class="ws8-pad-label"><span class="ws8-pad-inline-letter" aria-hidden="true">${c}.</span>${_t(r)}</span>
        ${es(e,h,o)}
        <div class="ws8-poll-slot"></div>
      </span>
      <span class="ws8-pad-tail"></span>
    `;const w=p.querySelector(".ws8-pad-tail"),T=p.querySelector(".ws8-poll-slot");v.push(p),C.push(w),L.push(T),p.addEventListener("pointerenter",N=>{N.pointerType==="mouse"&&!$&&!_&&!j&&o.onTactileSfx?.("TICK")}),p.addEventListener("click",()=>{A(h)}),M.appendChild(p)});const E=r=>{const n=[0,1,2,3].filter(p=>!I.has(p)),h=Ji(r,n);let c=-1;h.forEach(p=>{p>c&&(c=p)}),[0,1,2,3].forEach(p=>{const w=L[p];if(!w)return;if(I.has(p)){w.classList.remove("is-visible"),w.innerHTML="";return}const T=h.get(p)??0,N=T===c&&c>0;w.innerHTML=`
        <div class="ws8-poll-badge" data-leader="${N?"true":"false"}">
          <span class="ws8-poll-track"><span class="ws8-poll-fill" style="width:${T}%"></span></span>
          <span class="ws8-poll-pct">${N?"★ ":""}${T}%</span>
        </div>
      `,w.classList.add("is-visible")})};return{toyId:"TOY_14_FOUR_SHUTTER_REEL",cardStyle:l,applyFiftyFiftyPrune(){if(B!==null)return B;if($||_||j)return[];const r=Qi(e.answerIdx,e,I);for(const n of r){I.add(n);const h=v[n];if(h){h.classList.add("is-fifty-cut"),h.disabled=!0,h.setAttribute("aria-disabled","true");let p=h.querySelector(".ws8-meta-row");if(p||(p=document.createElement("div"),p.className="ws8-meta-row",(h.querySelector(".ws8-pad-body")??h).appendChild(p)),p.querySelector(".ws8-stamp-void")?.remove(),!p.querySelector(".ws8-stamp-fifty")){const w=document.createElement("span");w.className="ws8-stamp-fifty",w.textContent="50/50 CUT",p.appendChild(w)}}const c=L[n];c&&(c.classList.remove("is-visible"),c.innerHTML="")}return z!==null&&E(z),B=r,o.onTactileSfx?.("SHUTTER_CLACK"),B},showAudiencePollOverlay(r){$||_||j||(z=r,E(r),o.onTactileSfx?.("DETENT"))},dispose(){if(!j){j=!0;for(const r of V)window.clearTimeout(r);V.length=0;for(const r of ne)r();ne.length=0,W.parentElement===s&&s.removeChild(W),ji()}}}}export{ss as A,as as T,os as a,rs as m};
