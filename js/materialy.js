// PBR materiály z Poly Haven + napojení na předpočítané globální osvětlení (mřížka sond).
import * as THREE from 'three';
import { materialyZahrady } from './zahrada.js';
import { VNITRKY } from './vesnice.js';

export const gi = {
  gDenR: { value: null }, gDenG: { value: null }, gDenB: { value: null }, gLamR: { value: null }, gLamG: { value: null }, gLamB: { value: null },
  gMin: { value: new THREE.Vector3() }, gSize: { value: new THREE.Vector3(1, 1, 1) }, gDen: { value: new THREE.Vector3(1, 1, 1) }, gLampa: { value: 0 },
  gBox2: { value: new THREE.Vector4(-999, 1, 0, 1) }, gEnv: { value: 0 }, gRef: { value: 1 }, uCas: { value: 0 }, uVitr: { value: 1 }, uKam: { value: new THREE.Vector3() }, uSlunce: { value: new THREE.Vector3(0, 1, 0) }, uSlBarva: { value: new THREE.Color(0, 0, 0) },
  uRoc: { value: new THREE.Vector4(0, 0, 0, 0) }, // jaro, podzim, sníh, mokro
  uVes: { value: 1.5 }, uPoleM: { value: (() => { const t = new THREE.DataTexture(new Uint8Array(4), 1, 1); t.needsUpdate = true; return t; })() }, uPoleZ: { value: new THREE.Vector4(0, 0, 0, 0) }, // zapnuto, vzrůst, zralost
};
export const POLE_R = { x: 37, z: -14, s: 24 }; // kus pole, na kterém se hospodaří
const HLAV = /* glsl */`
precision highp sampler3D;
uniform sampler3D gDenR,gDenG,gDenB,gLamR,gLamG,gLamB; uniform vec3 gMin,gSize,gDen; uniform float gLampa,gEnv,gRef; uniform vec4 gBox2; varying vec3 vWP; uniform vec4 uRoc; uniform float uVes;
vec3 vnMin,vnMax; float vnitrek(vec3 p){ if(p.x>-146.||p.y>11.6) return 0.; ${VNITRKY.map(b => `if(p.x>${b[0].toFixed(2)}&&p.x<${b[1].toFixed(2)}&&p.z>${b[2].toFixed(2)}&&p.z<${b[3].toFixed(2)}&&p.y<${b[4].toFixed(2)}){ vnMin=vec3(${b[0].toFixed(2)},1.72,${b[2].toFixed(2)}); vnMax=vec3(${b[1].toFixed(2)},${b[4].toFixed(2)},${b[3].toFixed(2)}); return 1.; }`).join(' ')} return 0.; }
float venku(vec3 p){ // 0 pod střechou
  if(p.x<-146.) return 1.-vnitrek(p);
  if(p.x>-3.5&&p.x<0.&&p.z>1.9&&p.z<9.8&&p.y<2.5) return 0.; if(p.x>-.3&&p.x<7.6&&p.z>-.4&&p.z<8.8&&p.y<3.7+max(0.,3.9-abs(p.z-4.19))*.9-.3) return 0.;
  if(p.x>-4.2&&p.x<-.1&&p.z>-17.6&&p.z<-12.6&&p.y<2.92-abs(p.z+15.1)*.343) return 0.; if(p.x>-18.95&&p.x<-16.&&p.z>-24.1&&p.z<-19.5&&p.y<2.1) return 0.; if(p.x>19.8&&p.x<23.2&&p.z>30.&&p.z<31.5&&p.y<2.2) return 0.; return 1.; }
vec4 giE(vec3 p, vec3 n, vec3 env){
  p+=n*.17; if(p.x>-3.86&&p.x<-.54&&p.z>-17.16&&p.z<-13.04&&p.y>.1&&p.y<2.96-abs(p.z+15.1)*.343){ p.y=clamp(p.y,.32,2.93-.30-abs(clamp(p.z,-16.88,-13.32)+15.1)*.343); p.x=clamp(p.x,-3.58,-.82); p.z=clamp(p.z,-16.88,-13.32); } vec3 sz=gSize, q=p-gMin; float zp=0.; if(p.z<gMin.z-1.){ q.z=p.z-gBox2.x; sz.z=gBox2.y; zp=gBox2.z; } vec3 e=min(q,sz-q); q/=sz; q.z=zp+q.z*sz.z*gBox2.w; float w=smoothstep(.1,.9,min(e.x,min(e.y+.6,e.z)));
  if(w<=0.){ if(vnitrek(p)>.5){ float k=.5+.5*n.y; vec3 d3=smoothstep(vec3(-.25),vec3(1.1),min(p-vnMin,vnMax-p)), a3=mix(vec3(1.),.45+.55*d3,1.-abs(n)); float ao=a3.x*a3.y*a3.z; return vec4((env*.5+mix(vec3(.62,.46,.31),vec3(.95,.76,.55),k)*uVes)*ao,1.); } return vec4(env,1.); }
  vec4 h=vec4(1.,n);
  vec3 d=max(vec3(dot(texture(gDenR,q),h),dot(texture(gDenG,q),h),dot(texture(gDenB,q),h)),0.)*gDen;
  d=mix(vec3(dot(d,vec3(.2126,.7152,.0722))),d,.6)+env*gEnv;
  vec3 l=gLampa>0.?max(vec3(dot(texture(gLamR,q),h),dot(texture(gLamG,q),h),dot(texture(gLamB,q),h)),0.)*gLampa:vec3(0.);
  return vec4(mix(env,d+l,w),w);
}
`;
export function giPatch(mat, o = {}) {
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, gi);
    sh.vertexShader = 'varying vec3 vWP;\n' + (o.vHlava || '') + '\n' + sh.vertexShader.replace('#include <project_vertex>', (o.vert || '') + `
      vec4 wp_=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      wp_=instanceMatrix*wp_;
      #endif
      vWP=(modelMatrix*wp_).xyz;
      #include <project_vertex>`);
    if (o.normVert) sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', o.normVert);
    let m = THREE.ShaderChunk.lights_fragment_maps;
    m = m.replace('iblIrradiance += getIBLIrradiance( geometryNormal );', `
      vec3 wN=inverseTransformDirection(geometryNormal,viewMatrix); vec3 eE=getIBLIrradiance(geometryNormal); vec4 eG=giE(vWP,wN,eE);
      iblIrradiance+=eG.rgb; const vec3 LU=vec3(.2126,.7152,.0722);`);
    m = m.replace('radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );', o.uvnitr
      ? `radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness )*clamp(dot(eG.rgb,LU)/gRef,.05,1.3);`
      : `radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness )*mix(1.,clamp(dot(eG.rgb,LU)/(dot(eE,LU)+1e-4)*1.15,0.,1.),eG.a);`);
    sh.fragmentShader = HLAV + (o.fHlava || '') + '\n' + sh.fragmentShader.replace('#include <lights_fragment_maps>', m).replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('getPointLightInfo( pointLight, geometryPosition, directLight );', 'getPointLightInfo( pointLight, geometryPosition, directLight ); if(pointLight.distance<7.2) directLight.color*=step(-4.,vWP.x)*step(vWP.x,-.4)*step(-17.3,vWP.z)*step(vWP.z,-12.95); else directLight.color*=venku(vWP);'));
    if (o.barva) sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', o.barva);
    if (o.snih) sh.fragmentShader = sh.fragmentShader.replace('#include <alphatest_fragment>', `#include <alphatest_fragment>
      float snK=0.; if(uRoc.z>.01){ vec3 sn=inverseTransformDirection(normalize(vNormal),viewMatrix); if(!gl_FrontFacing) sn=-sn; snK=smoothstep(.45,.75,sn.y)*uRoc.z*venku(vWP); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.88,.95),snK); }`).replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n metalnessFactor*=1.-snK;');
    if (o.emis) sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + o.emis);
    if (o.oboustr) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;');
  };
  mat.customProgramCacheKey = () => (o.klic || '') + (o.uvnitr ? 'u' : 'v') + (o.snih ? 's' : '');
  return mat;
}

export function vytvorMaterialy(load, aniso) {
  const T = (n, srgb) => { const t = load(`assets/tex/${n}.webp`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const cache = {}, sada = n => cache[n] ||= { map: T(n + '_diff', true), normalMap: T(n + '_nor'), arm: T(n + '_arm') };
  // tex, velikost textury v metrech, další vlastnosti
  const M = (tex, m, o = {}) => {
    const { u, nor = 1, bezMapy, rm, ...p } = o; const par = { roughness: 1, metalness: 0, ...p };
    if (tex) { const s = sada(tex); if (!bezMapy) par.map = s.map; par.normalMap = s.normalMap; par.normalScale = new THREE.Vector2(nor, nor); if (rm !== 0) par.roughnessMap = s.arm; }
    const mt = giPatch(new THREE.MeshStandardMaterial(par), { uvnitr: u, snih: !u && !p.transparent }); mt.userData.m = m; mt.userData.uvnitr = !!u; return mt;
  };
  const U = { u: 1 };
  const X = {
    omitka: M('omitka', 1.6, { nor: 1.6 }), malba: M('omitka', 1.1, { ...U, nor: .22, bezMapy: 1, color: '#f3f2ee' }), bila: M(null, 1, { ...U, color: '#eeece6', roughness: .42 }),
    omZlu: M('omitka', 1.6, { nor: 1.6, color: '#ecd79c' }), omRuz: M('omitka', 1.6, { nor: 1.6, color: '#e3b8a4' }), omZel: M('omitka', 1.6, { nor: 1.6, color: '#c3d3b2' }), omModra: M('omitka', 1.6, { nor: 1.6, color: '#a9bccb' }), taskaC: M('beton', 1.1, { bezMapy: 1, color: '#97492f', roughness: .75, nor: .9, rm: 0 }), piskovec: M('beton', 1.4, { color: '#d8ccb0', nor: .8 }), asfalt: M('sterk', 1.1, { color: '#6f7072', nor: .7 }), zelenTab: M(null, 1, { color: '#1d3b2c', roughness: .7 }), sklenZ: M(null, 1, { color: '#2f5a35', roughness: .1 }), vitr1: M(null, 1, { color: '#b03a2e', roughness: .15 }), vitr2: M(null, 1, { color: '#2e5fa8', roughness: .15 }), vitr3: M(null, 1, { color: '#d9a62e', roughness: .15 }), vitr4: M(null, 1, { color: '#3b8f58', roughness: .15 }),
    cihla: M('cihla', 1.55, { nor: 1.5 }), beton: M('beton', 2), podlaha: M('podlaha', 1.9, { ...U, roughness: .8, nor: .8 }), schod: M('drevo', 1.1, { ...U, color: '#f6dcbc', roughness: .75 }),
    drevo: M('drevo', 1), okno: M('drevo', .9, { color: '#b57a50', roughness: .8 }), dvereV: M('drevo', .9, { color: '#c98d5e', roughness: .75 }), dvere: M('drevo', 1.2, { ...U, color: new THREE.Color(1.55, 1.45, 1.25), roughness: .7 }), dub: M('drevo', 1.1, { ...U, color: new THREE.Color(1.5, 1.4, 1.2), roughness: .7 }),
    dlazba: M('dlazba', 2.4, { nor: 1.2 }), obklad: M('obklad', 2.4, { ...U, nor: .5, color: '#c4c6c8', roughness: .7 }), obkladB: M('obkladB', 1.7, { ...U, nor: .8, roughness: .6 }),
    kobRuz: M('frote', .45, { ...U, color: '#dba4b4', nor: 1.8 }), kobMod: M('frote', .45, { ...U, color: '#8fbccd', nor: 1.8 }), koberec: M('frote', .5, { ...U, color: '#cfc8ba', nor: 2 }), koberecT: M('frote', .4, { ...U, color: '#59636b', nor: 2 }), hnedyKob: M('frote', .4, { color: '#4a3a2c', nor: 2 }),
    latkaB: M('latka', .55, { ...U, color: '#f0ece4', nor: 1.4 }), modra: M('latka', .55, { ...U, color: '#2465b8', nor: 1.4 }), cernaLatka: M('latka', .3, { ...U, color: '#26282b', nor: 1.5 }),
    kamen: M('beton', 1.4, { ...U, color: '#8c8b88', roughness: .5, nor: .3, rm: 0 }), celoK: M(null, 1, { ...U, color: '#e9e6df', roughness: .32 }), celoH: M(null, 1, { ...U, color: '#ece9e2', roughness: .38 }),
    spara: M(null, 1, { ...U, color: '#4d4a46' }), kov: M(null, 1, { ...U, color: '#b9bbbd', metalness: 1, roughness: .32 }), chrom: M(null, 1, { ...U, color: '#e4e6e8', metalness: 1, roughness: .08 }), nerez: M('beton', .8, { ...U, bezMapy: 1, color: '#b4b7ba', metalness: 1, roughness: .36, nor: .12, rm: 0 }),
    zrcadlo: M(null, 1, { ...U, color: '#f2f5f6', metalness: 1, roughness: .015 }), cerna: M(null, 1, { ...U, color: '#17181a', roughness: .5 }), tv: M(null, 1, { ...U, color: '#060708', roughness: .1 }), cerneSklo: M(null, 1, { ...U, color: '#08090a', roughness: .06 }),
    keram: M(null, 1, { ...U, color: '#f3f3f1', roughness: .14 }), keram2: M(null, 1, { ...U, color: '#f3f3f1', roughness: .14, side: THREE.DoubleSide }), zavar: M(null, 1, { ...U, color: '#a63a2b', roughness: .35 }), zavar2: M(null, 1, { ...U, color: '#c78f35', roughness: .35 }),
    sedy: M('beton', 1, { color: '#8f9396', roughness: .6, nor: .3, rm: 0 }), sedySvetly: M('beton', 1, { color: '#c3c6c8', roughness: .65, nor: .3, rm: 0 }), oplech: M(null, 1, { color: '#4a4d50', metalness: .6, roughness: .45 }), okap: M(null, 1, { color: '#a2a7ab', metalness: .75, roughness: .4, side: THREE.DoubleSide }),
    taska: M('beton', 1.1, { bezMapy: 1, color: '#36383c', roughness: .62, nor: .9, rm: 0 }), truhlik: M('prkna', .8, { color: '#a8683c' }), kvetinac: M('beton', .8, { ...U, color: '#dcdad4', rm: 0, roughness: .6 }), hlina: M('sterk', .3, { color: '#4a3526' }), sterk: M('sterk', 1.6, { color: '#b3a48c' }),
  };
  // dřevodomek: dřevo přímo z fotek chaty (6 prken = 0,828 m)
  const ph = load('assets/tex/srub_diff.webp'), pn = load('assets/tex/srub_nor.webp'); for (const t of [ph, pn]) { t.wrapS = THREE.MirroredRepeatWrapping; t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; t.repeat.set(.828 / 2.4, 1); } ph.colorSpace = THREE.SRGBColorSpace;
  const W = (c, u, o = {}) => { const m = giPatch(new THREE.MeshStandardMaterial({ map: ph, normalMap: pn, normalScale: new THREE.Vector2(.5, .5), color: c, roughness: .55, ...o }), { uvnitr: u, snih: !u }); m.userData = { m: .828, uvnitr: !!u }; return m; };
  X.srubVen = W(new THREE.Color(1.35, .92, .5)); X.srubIn = W(new THREE.Color(1.3, 1.32, 1.15), 1); X.srubStrop = W(new THREE.Color(1.2, 1.12, .92), 1); X.srubLem = W(new THREE.Color(1.6, 1.15, .62)); X.borovice = W(new THREE.Color(1.75, 1.95, 2.3), 1); X.srubTma = W(new THREE.Color(.35, .22, .12));
  X.lino = M('obklad', 1.9, { ...U, nor: .35, color: '#8b93a2', roughness: .75 }); X.sediDub = M('drevo', 1.1, { ...U, color: '#b9b4ae', roughness: .6 }); X.klink = M('beton', .9, { color: '#e2e0d9', nor: .7 }); X.klink2 = M('beton', .9, { color: '#c2c1ba', nor: .7 }); X.klink3 = M('beton', .9, { color: new THREE.Color(1.35, 1.35, 1.33), nor: .7 }); X.obrubnik = M('beton', 1, { color: '#d5d2ca', nor: .6 }); X.pisek = M('sterk', .7, { color: '#b9ad97' });
  X.okapC = M(null, 1, { color: '#1a1b1d', roughness: .45, side: THREE.DoubleSide }); X.vinova = M('latka', .35, { ...U, color: '#8a2f3c', nor: 1.4 });
  { const c = document.createElement('canvas'); c.width = 256; c.height = 326; const k = c.getContext('2d'); k.fillStyle = '#e9e4d2'; k.fillRect(0, 0, 256, 326); k.fillStyle = '#1f6f86'; k.fillRect(0, 226, 256, 100); k.textAlign = 'center'; k.fillStyle = '#20343a'; k.font = '700 44px Georgia,serif'; k.fillText('ČERSTVÁ', 128, 62); k.fillStyle = '#fff'; k.fillText('VEJCE', 128, 292); for (const [x, y, r, f] of [[92, 172, -.25, '#d9a066'], [160, 176, .3, '#f2dfc2'], [126, 160, 0, '#c98a50']]) { k.save(); k.translate(x, y); k.rotate(r); k.beginPath(); k.ellipse(0, 0, 30, 41, 0, 0, 7); k.fillStyle = f; k.fill(); k.restore(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.offset.set(-.05 / .18, -(.138 + 1.1) / .23); t.repeat.set(1 / .18, 1 / .23); X.cedule = giPatch(new THREE.MeshStandardMaterial({ map: t, roughness: .5, metalness: .2 })); X.cedule.userData = { m: 1 }; }
  X.plast = M(null, 1, { color: '#e9ebea', roughness: .4 }); X.ibc = M(null, 1, { color: '#ddd6c0', roughness: .35 }); X.sindel = M('beton', .7, { color: '#2f3133', nor: 1.2, rm: 0, roughness: .85 }); X.cernyPlast = M(null, 1, { color: '#1a1b1d', roughness: .45 }); X.deka = M('frote', .5, { ...U, color: '#8d8460', nor: 2 }); X.solar = M(null, 1, { color: '#141c30', roughness: .12 }); X.vzor = M('latka', .4, { ...U, color: '#a88462', nor: 1.2 });
  Object.assign(X, materialyZahrady(load, M, W)); X.srubLem2 = W(new THREE.Color(1.6, 1.15, .62), 0, { side: THREE.DoubleSide }); X.litina = M(null, 1, { color: '#1c1d1f', roughness: .55, metalness: .4 });
  // sklo: jen odrazy + jemné zabarvení
  X.sklo = giPatch(new THREE.MeshStandardMaterial({ color: '#000000', roughness: .02, metalness: 0, transparent: true, opacity: .1, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor }), { klic: 'sklo' }); X.sklo.userData.m = 1; X.sklo.envMapIntensity = .7;
  X.svetlo = new THREE.MeshStandardMaterial({ color: '#f5f2ea', emissive: '#ffd9a0', emissiveIntensity: 0, roughness: .5 }); X.svetlo.userData = { m: 1, uvnitr: true, nestin: 1 }; giPatch(X.svetlo, { uvnitr: 1 });
  Object.assign(X, { mozaika: M('kostky', 1.5, { nor: 1.2 }), taskaC: M('taskyC', 2.5, { nor: 1.3 }), taskaS: M('taskyS', 2.6, { nor: 1.2 }), bronz: M('beton', .8, { bezMapy: 1, color: '#7a5a36', metalness: .75, roughness: .42, nor: .5, rm: 0 }), skluzZ: M(null, 1, { color: '#6fa84a', roughness: .8 }), dyneM2: M(null, 1, { color: '#3a2a1c', roughness: .25 }), panel: M(null, 1, { color: '#dfe4e2', roughness: .6 }), dlazSv: M('obklad', 2.4, { ...U, color: new THREE.Color(2.6, 2.6, 2.55), roughness: .55, nor: .4 }), asfalt: M('asfalt', 3.2, { nor: .8 }), piskovec: M('kvadry', 2.3, { nor: 1 }), lomak: M('lomak', 2, { nor: 1.2 }), sametC: M('samet', .8, { color: '#c9a0a0', nor: .8 }), parkety: M('parkety', 1.7, { ...U, roughness: .75, nor: .7 }) });
  for (const k in X) X[k].name = k; return X;
}
