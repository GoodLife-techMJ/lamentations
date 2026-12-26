// 開場畫面：夜裡下著雨，燒過的耶路撒冷，一個婦人自己坐著，書名是一顆一顆掛著的眼淚。點一下，眼淚都掉到草地上，雨停了，天亮了，變成早晨的露水，再升上來，排成金色的書名（3:23）。章節清單出現時，書名移到旁邊
import { T, rig, camera, view, tween, tweenEnv, bg, onUpdate, lerp, flash, abortAll } from './engine.js';
import { shared, stage, texOf } from './world.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { art, newCanvas } from './art.js';
import { glint, glow, later } from './kit.js';
import { cast } from './actors.js';
import { letterDots } from './ashheap.js';
import { openGround, rainfall } from './kingdom.js';
import { SKY } from './skies.js';
import { CENTRE, sparks, thing } from './proverbstage.js';
import { birdFlight } from './psalmthings.js';
import { sunrise } from './psalmland.js';
import { burntZion } from './lamentationsstage.js';

const TITLE = BOOK.name, MIDDLE = CENTRE; // 畫面的中間
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: MIDDLE, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); } // 開場沒有字幕，不必替字幕留位置
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ═════════ 眼淚排成的書名 ═════════
const CELL = 20;
// 一個點一滴眼淚。.dawn(秒)：先落到草地上，再升上來排整齊；.gild(秒)：從左邊開始變成金色的露水。ground 是草地在書名座標裡的高度
function titleInTears(text) {
  const { dots, width, height } = letterDots([text]), sheet = newCanvas(CELL * 2, CELL), pen = sheet.getContext('2d'); [0, 1].forEach(dew => pen.drawImage(art('titletear:' + dew), dew * CELL + 1, 1));
  const uniforms = { fallen: { value: 0 }, golden: { value: 0 }, ground: { value: -20 }, uTime: shared.uTime }, shape = new T.PlaneGeometry(1.5, 1.5), about = new Float32Array(dots.length * 2);
  const material = new T.ShaderMaterial({ uniforms: { ...uniforms, sheet: { value: texOf(sheet, { mip: false }) } }, vertexShader: `attribute vec2 about;uniform float fallen,golden,ground,uTime;varying vec2 vAt;varying float vGold,vSeed;
    void main(){vSeed=about.y;vAt=uv;vec3 home=instanceMatrix[3].xyz;vGold=clamp((golden*1.6-about.x)*4.-.5+(vSeed-.5)*.8,0.,1.);
      float hang=1.-smoothstep(0.,.2,fallen),slip=fract(uTime*.16+vSeed*5.),weep=step(.9,vSeed)*hang;vec3 wet=home;wet.y-=(.5+.5*sin(uTime*1.1+vSeed*6.283))*.16*hang;
      vec3 land=vec3(home.x*1.24+(fract(vSeed*17.3)-.5)*9.,ground+(fract(vSeed*9.1)-.5)*2.2,.6);float drop=clamp(fallen*2.9-vSeed*.7,0.,1.),rise=smoothstep(0.,1.,clamp((fallen-.52-about.x*.14)*3.1,0.,1.));
      vec3 at=mix(wet,land,vec3(drop*drop*.7+drop*.3,drop*drop,drop));at=mix(at,home,rise);at.x+=sin(rise*3.14159)*(vSeed-.5)*5.;
      float resting=drop*(1.-rise),size=1.-.42*step(.98,drop)*(1.-rise);vec2 stretch=vec2(1.-.2*sin(drop*3.14159),1.+.5*sin(drop*3.14159));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(at+position*size*vec3(stretch,1.),1.);}`,
    fragmentShader: `uniform sampler2D sheet;uniform float uTime;varying vec2 vAt;varying float vGold,vSeed;
    void main(){vec4 tear=texture2D(sheet,vec2(vAt.x*.5,vAt.y)),dew=texture2D(sheet,vec2(vAt.x*.5+.5,vAt.y));if(max(tear.a,dew.a)<.5)discard;
      float beat=.92+.08*sin(uTime*1.8+vSeed*30.);vec3 c=mix(tear.rgb*1.12*beat,dew.rgb*beat*1.34,vGold)+vec3(1.,.8,.4)*sin(vGold*3.14159)*.5;gl_FragColor=vec4(c,1.);}` });
  const drops = new T.InstancedMesh(shape, material, dots.length), place = new T.Object3D(), group = new T.Group(); dots.forEach(([dx, dy], index) => { place.position.set(dx, dy, 0); place.updateMatrix(); drops.setMatrixAt(index, place.matrix); about.set([(dx + width / 2) / width, (index * 0.618) % 1], index * 2); }); shape.setAttribute('about', new T.InstancedBufferAttribute(about, 2)); drops.frustumCulled = false; drops.renderOrder = 3; group.add(drops); stage.add(group);
  // 書名後面留一小片還沒有散的夜色，天亮以後，金色的字才看得清楚
  const shade = new T.Mesh(new T.PlaneGeometry(width * 1.34, height * 3.2), new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vAt;void main(){vAt=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float golden;varying vec2 vAt;void main(){vec2 p=floor(vAt*vec2(60.,18.))/vec2(60.,18.);float a=(1.-smoothstep(.62,1.,abs(p.x)))*(1.-smoothstep(.2,1.,abs(p.y)));gl_FragColor=vec4(.055,.070,.20,a*.74*golden);}' })); shade.position.z = -0.4; shade.renderOrder = 2; group.add(shade);
  const run = key => seconds => bg(tween(seconds, t => { uniforms[key].value = t; }, t => t)); return { group, dots, width, height, uniforms, dawn: run('fallen'), gild: run('golden') };
}
// 天亮的顏色：最上面還是深深的藍，金色的書名才看得清楚；靠近山的地方已經亮了
const DAYBREAK = { top: '#0e1840', mid: '#2c3a78', bot: '#f0a47c', fog: '#a88494', stars: 0.4, hemiI: 1.02, keyI: 1.1 };
export function openingScene() {
  start(); const tall = view.portrait, low = view.h < 480, lift = tall ? (view.h < 680 ? 0.095 : 0) : low ? 0.17 : 0.04, FAR = -2; // 螢幕矮的手機，畫面往上移，經文才不會蓋到人
  openGround({ ...SKY.deepnight, place: 'salem', stars: 0.5 }, { mood: 'rain', hill: 0.4, grass: 520, flowers: 0.2, sun: null, trees: [[-3.4, -6, 'stump'], [25, -6.4, 'olive']] }); const size = tall ? 0.6 : 0.94, city = burntZion([0.2, 0.6], -8.4, { scale: size, smoke: 2, tint: '#a8a4c8' }), rain = rainfall(); rain.fall(0.36, 0.1);
  spawn(MIDDLE - (tall ? 2.3 : 4.4), 0.6, { bounds: [0, 22, -3, 4] }); face('side'); input.lock = true; cam({ half: tall ? 5.2 : 9.6, dist: 10, pitch: 8, up: tall ? 4.6 : 3, ly: -lift });
  const zion = cast('哀歌的婦人', MIDDLE + (tall ? 0.7 : 0.9), { z: -0.5, face: 'side' }); zion.face('sit'); const lone = glow(zion.p.x, 2.2, 0.8, () => lone.k, { c: '#a8c4ff', dist: 7, k: 8 }); lone.k = 0.8; let sad = true;
  const flowers = [[-1, -2.4], [1.9, 2.8], [2.9, 4.6], [-2.4, -5.2]].map((where, index) => thing('fieldflower:' + [1, 0, 1, 1][index], where, -0.4 - index % 2 * 0.7, { scale: 0.6, hidden: true }));
  // 書名多大、多高：上面留給瀏海，下面不要碰到廢墟
  const title = titleInTears(TITLE), top = (parseFloat(getComputedStyle($('cover')).paddingTop) || 20) + (tall ? 26 : 8), bottom = spot(city.p.y + 4.9 * size, -8.4).py - lift * view.h, room = bottom - top, u = spot(4, FAR).u, unit = Math.min(view.w * (tall ? 0.86 : 0.62) / title.width, room * (tall ? 0.6 : 0.8) / title.height) / u; let y = 4; for (let i = 0; i < 6; i++) y += (spot(y, FAR).py - lift * view.h - (top + room * (tall ? 0.52 : 0.48))) / u; title.group.position.set(MIDDLE, y, FAR); title.group.scale.setScalar(unit); const heights = title.dots.map(([, dy]) => dy); title.group.position.y = y - (Math.min(...heights) + Math.max(...heights)) / 2 * unit;
  title.uniforms.ground.value = (0.95 - title.group.position.y) / unit; const left = MIDDLE - title.width * unit / 2, halo = glow(MIDDLE, y, FAR + 2, () => halo.k, { c: '#ffd08c', dist: 18, k: 10 }); halo.k = 0; const dew = { k: 0 };
  onUpdate(dt => { for (let n = 26 * dew.k * dt; n > 0; n--) if (R() < n) sparks().emit({ x: MIDDLE + (R() - 0.5) * (tall ? 9 : 20), y: 0.9 + R() * 0.3, z: -2.4 + R() * 3.2, vx: 0, vy: 0.05, life: 1.1, size: 0.05 + R() * 0.04, color: ['#fff4c0', '#c8f0ff', '#ffffff'][R() * 3 | 0], bright: 2 }); if (sad && R() < dt * 2.6) sparks().emit({ x: zion.p.x + (R() - 0.5) * 0.4, y: 1.75, z: zion.p.z + 0.35, vy: -0.3, g: 1.6, life: 1, size: 0.06, color: '#a8d8ff', bright: 1.4 }); if (sad && R() < dt * 5) sparks().emit({ x: left + R() * title.width * unit, y: y - title.height * unit * 0.45, z: FAR + 0.2, vy: -0.2, g: 4, life: 1.3, size: 0.07, color: '#b8e4ff', bright: 1.5 }); });
  dawn(1.6); later(1, () => play('rain')); let woken = false;
  const reveal = () => { if (woken) return; woken = true; sad = false; title.dawn(4.6); play('splash'); later(0.5, () => play('bigsplash')); bg(rain.fall(0, 2));
    later(0.9, () => { bg(tweenEnv(DAYBREAK, 4)); city.dawn(4); sunrise(5, { across: tall ? 0.02 : 0.03, high: tall ? 0.006 : -0.03 }); bg(tween(2, t => { dew.k = t; lone.k = 0.8 * (1 - t); })); play('star'); }); later(1.8, () => { setMood('light'); play('rise'); zion.face('side'); });
    later(2.6, () => { title.gild(2.2); play('chime'); bg(tween(2.4, t => { halo.k = t; })); }); flowers.forEach((flower, index) => later(2.8 + index * 0.35, () => flower.show(0.9, 'pop'))); later(3.2, () => { [0, 1, 2].forEach(index => later(index * 0.4, () => birdFlight([MIDDLE - (tall ? 6 : 12), 4 + index * 0.6, -5], [MIDDLE + (tall ? 7 : 14), 7 + index * 0.5, -8], { seconds: 6, scale: 0.7 }))); play('bird'); });
    later(4.2, () => { zion.face('up'); play('harp'); glint(MIDDLE, y, FAR + 0.6, '#fff0b8', 60); }); };
  return { reveal, enter: () => { reveal(); if (low) bg(tween(0.6, t => { zion.a.u.uBirth.value = Math.max(0.001, 1 - t); zion.a.mesh.visible = t < 1; })); return dock({ y: y - title.height * unit * (tall ? 1.05 : 0), z: FAR, w: title.width * unit * 1.12, h: title.height * unit * (tall ? 3.7 : 1.3) }, 1.9); } };
}
