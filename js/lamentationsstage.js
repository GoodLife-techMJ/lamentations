// 耶利米哀歌的舞臺：一章疊兩排的字母牆、燒過的錫安、陷下去的城門、守夜的火把、眼淚流成的河、射向靶子的箭、慢慢失光的東西
import { COURSES, LETTER_ORDER, stoneSpot } from './lamentationsthings.js';
import { Actor, G, R, bg, glint, glow, later, lerp, onUpdate, play, tween } from './kit.js';
import { CENTRE, at, fit, heart, sparks, thing } from './proverbstage.js';
import { risingGate } from './psalmthings.js';
import { S } from './story.js';
import { groundAt } from './world.js';
import { way } from './psalmland.js';

const place = spot => Array.isArray(spot) ? at(...spot) : CENTRE + spot, smooth = t => t * t * (3 - 2 * t);

// ── 字母牆：這卷書的詩照著二十二個字母排。每走完一章，散在地上的石頭自己飛起來，疊成兩排。
// 第三章是金色的；第五章的石頭不照順序、歪歪的，等到 .straighten() 才排整齊，整面牆一起亮 ──
export function letterWall(chapter = S.ch?.num || 1, { spot = [2.4, 4.8], z = -2.4, scale = fit(0.42, 0.58), every = 0.13, y } = {}) {
  const x = place(spot), base = y ?? groundAt(x, z), unit = scale / 16, left = x - COURSES.wide / 2 * unit, order = LETTER_ORDER[chapter - 1], last = chapter === LETTER_ORDER.length;
  const wall = chapter > 1 ? new Actor(`lettercourses:${chapter - 1}`, x, z, { y: base, scale, sink: 0, shadow: false, birth: 0.001 }) : null; if (wall) { wall.u.uLit.value = 0.1; bg(wall.birth(1)); } play('rise');
  const stones = order.map((letter, number) => {
    const { column, row } = stoneSpot(chapter, number), home = { x: left + (COURSES.wide - (column + 0.5) * COURSES.step) * unit, y: base + row * COURSES.step * unit }, stone = new Actor(`letterstone:${letter}:${chapter === 3 ? 1 : 0}`, home.x, z + 0.03, { y: home.y, scale, sink: 0, shadow: false, birth: 0.001 });
    const from = { x: x + (R() - 0.5) * COURSES.wide * unit * 1.3, turn: (R() - 0.5) * 5 }, lean = last ? (R() - 0.5) * 0.7 : 0, slip = last ? (R() - 0.5) * 0.5 * scale : 0; stone.home = home; stone.u.uLit.value = 0.12; stone.mesh.renderOrder = 1;
    later(0.5 + number * every, () => { stone.u.uBirth.value = 1; if (number % 2 === 0) play('step'); bg(tween(0.62, t => { const k = smooth(t); stone.p.set(lerp(from.x, home.x + slip, k), lerp(base, home.y + Math.abs(slip) * 0.4, k) + Math.sin(t * Math.PI) * 0.8, z + 0.03 + Math.sin(t * Math.PI) * 0.5); stone.mesh.rotation.z = lerp(from.turn, lean, k); }).then(() => glint(stone.p.x, stone.p.y + scale * 0.5, z + 0.2, chapter === 3 ? '#ffe48c' : '#d8ecff', 5))); }); return stone;
  });
  const shine = (power, seconds, colour) => { bg(tween(seconds, t => { const k = Math.sin(t * Math.PI) * power; [wall, ...stones].forEach(piece => { if (piece) piece.u.uLit.value = 0.1 + k; }); })); glint(x, base + (chapter * 2 + 1) * COURSES.step * unit * 0.6, z + 0.3, colour, last ? 90 : 34); };
  later(0.5 + order.length * every + 0.8, () => { play(last ? 'low' : 'chime'); if (!last) shine(0.22, 1.6, chapter === 3 ? '#ffd868' : '#cfe8ff'); });
  return { x, top: base + chapter * 2 * COURSES.step * unit, stones, straighten(seconds = 2.2) { play('rise'); stones.forEach((stone, number) => { const { x: fromX, y: fromY } = stone.p, turn = stone.mesh.rotation.z; later(number * 0.05, () => bg(tween(seconds * 0.5, t => { const k = smooth(t); stone.p.x = lerp(fromX, stone.home.x, k); stone.p.y = lerp(fromY, stone.home.y, k); stone.mesh.rotation.z = lerp(turn, 0, k); }))); }); later(seconds, () => { play('light'); play('chime'); shine(0.42, 4, '#ffe48c'); }); } };
}

// ── 遠遠的錫安，燒過了，只剩空殼。.dawn(秒) 天亮時石頭被照暖；.smoke 還在冒的煙 ──
export function burntZion(spot = [1.4, 2.6], z = -8.4, { scale = fit(0.62, 0.86), y, smoke = 2, tint = '#ffffff' } = {}) {
  const x = place(spot), base = y ?? groundAt(x, z) - 0.2, city = new Actor('burntzion', x, z, { y: base, scale, sink: 0, shadow: false }), plumes = [-3.6, 2.8, 0.4, 5].slice(0, smoke).map(offset => ({ x: x + offset * scale, y: base + (4.4 - Math.abs(offset) * 0.4) * scale })), state = { k: 1 }; city.mat.color.set(tint); city.u.uLit.value = 0.14;
  onUpdate(dt => plumes.forEach(plume => { if (R() < dt * 5 * state.k) sparks().emit({ x: plume.x + (R() - 0.5) * 0.4, y: plume.y, z: z + 0.2, vx: 0.24 + R() * 0.2, vy: 0.5 + R() * 0.3, life: 4 + R() * 2, size: 0.18 + R() * 0.14, color: ['#4c4854', '#3c3844', '#5c5660'][R() * 3 | 0], bright: 0.6, solid: 0.5 }); }));
  // 想起從前：窗戶裡一盞一盞的燈亮起來，過一會兒又滅了
  const memory = { k: 0 }; onUpdate(dt => { for (let n = 70 * memory.k * dt; n > 0; n--) if (R() < n) { const off = (R() - 0.5) * 13; sparks().emit({ x: x + off * scale, y: base + (1.1 + R() * 1.5 + Math.exp(-((off / 4.6) ** 2)) * 1.9) * scale, z: z + 0.24, vx: 0, vy: 0, life: 1.1 + R() * 0.6, size: 0.1 * scale / 0.8, color: R() < 0.7 ? '#ffc860' : '#fff0b0', bright: 1.9 }); } });
  return Object.assign(city, { smoke: state, remember(seconds = 2) { play('chime'); return bg(tween(seconds, t => { memory.k = t; })); }, forget(seconds = 1.6) { const from = memory.k; play('breath'); return bg(tween(seconds, t => { memory.k = from * (1 - t); })); }, dawn(seconds = 4, colour = '#fff0d0') { const from = city.mat.color.clone(), to = from.clone().set(colour); return bg(tween(seconds, t => { city.mat.color.copy(from).lerp(to, t); city.u.uLit.value = 0.14 + t * 0.16; state.k = 1 - t * 0.8; })); } });
}

// ── 陷進地裡的城門（2:9）：.sink(幾成, 秒) 整座門往下沉 ──
export function sinkingGate(spot = [1.6, 2.4], { z = -4, scale = fit(0.5, 0.62) } = {}) {
  const x = place(spot), { gate, leaves } = risingGate(x, { z, scale }), home = gate.p.y; let depth = 0;
  return { gate, sink(share = 0.6, seconds = 4) { const from = depth, to = share * 134 / 16 * scale; play('rumble'); return bg(tween(seconds, t => { depth = lerp(from, to, t); const shake = Math.sin(t * 60) * 0.03 * (1 - t); [gate, leaves].forEach(part => { part.p.y = home - depth; part.mesh.rotation.z = -0.07 * depth / (4 * scale) + shake; }); if (R() < 0.7) sparks().emit({ x: x + (R() - 0.5) * 6 * scale, y: groundAt(x, z) + 0.1, z: z + 0.4, vx: (R() - 0.5) * 1.4, vy: 0.8 + R(), life: 1.4, size: 0.16, color: '#a89880', bright: 0.7, solid: 0.7 }); }, t => t)); } };
}

// ── 守夜的火把（2:19）：城牆上一支一支亮起來。.change() 換班，火把往前走一段 ──
export function nightWatches(spots, { z = -4.6, y = 4.2, scale = 0.6 } = {}) {
  const torches = spots.map(([phone, wide]) => { const x = at(phone, wide), torch = { x, k: 0 }; onUpdate(dt => { if (R() < dt * 30 * torch.k) sparks().emit({ x: torch.x + (R() - 0.5) * 0.16, y, z, vx: (R() - 0.5) * 0.3, vy: 0.8 + R() * 0.6, life: 0.5 + R() * 0.3, size: 0.14 * scale / 0.6, color: ['#ffd878', '#ff9838', '#ff6a24'][R() * 3 | 0], bright: 1.7 }); }); glow(x, y, z + 0.6, () => torch.k * (0.9 + Math.sin(G.time * 9 + x) * 0.1), { c: '#ff9c4c', dist: 7, k: 9 }); return torch; });
  torches.light = index => { play('fire'); bg(tween(0.8, t => { torches[index].k = t; })); }; torches.change = (distance = 1.4, seconds = 2.4) => { play('step'); torches.forEach(torch => { const from = torch.x; bg(tween(seconds, t => { torch.x = lerp(from, from + distance, t); })); }); }; return torches;
}

// ── 眼淚流成的河（2:18、3:48）：從人的腳邊開始，慢慢流過去。.flow(秒) ──
export function tearRiver(person, { reach = fit(6, 13), depth = 1.5, wide = fit(0.7, 1), colour = '#5c9cd0' } = {}) {
  const from = [person.p.x + 0.2, person.p.z + 0.5], stream = way(t => [from[0] - t * reach, from[1] + 0.3 + Math.sin(t * 5) * 0.34 + t * depth * 0.4], { wide, colour, gold: '#d8f4ff', shown: 0 }); let k = 0;
  onUpdate(dt => { if (R() > dt * 26 * k) return; const t = R(); sparks().emit({ x: from[0] - t * reach, y: 0.86, z: from[1] + 0.4 + Math.sin(t * 5) * 0.34 + t * depth * 0.4, vx: -0.9, vy: 0.1, life: 0.9, size: 0.05, color: '#dcf4ff', bright: 1.5 }); });
  stream.flow = (seconds = 4) => { play('splash'); bg(tween(seconds, t => { k = t; })); bg(stream.unroll(1, seconds)); return bg(stream.lit(0.5, seconds)); }; return stream;
}

// ── 射出去的箭：都射在同一個地方，留在上面（3:12） ──
export function arrowsInto(target, count = 5, { from = [-6, -12], high = 2.3, z = -0.6, gap = 0.5 } = {}) {
  const start = place(from); for (let i = 0; i < count; i++) later(i * gap, () => { const end = { x: target.p.x - 0.5 + (R() - 0.5) * 0.3, y: target.p.y + high + (R() - 0.5) * 1.1 }, arrow = new Actor('arrow', start, z, { y: end.y + 1, scale: 0.44, sink: 0, shadow: false }); play('wind'); bg(tween(0.5, t => { arrow.p.set(lerp(start, end.x, t), lerp(end.y + 0.8, end.y, t) + Math.sin(t * Math.PI) * 0.8, z); arrow.mesh.rotation.z = Math.cos(t * Math.PI) * 0.2; }, t => t).then(() => { play('thud'); glint(end.x, end.y, z + 0.2, '#ffe0c0', 8); if (target.tip) { bg(target.tip(0.05, 0.08)); later(0.1, () => bg(target.tip(0, 0.2))); } })); });
}

// ── 心痛：胸口亮一下、跳幾下，過一會兒暗下去 ──
export function ache(person, { power = 1.1, seconds = 3 } = {}) { const pain = heart(person, { power }); pain.beat(); later(1.1, () => pain.beat()); later(seconds, () => pain.to(0, 1)); return pain; }

// ── 慢慢失光的金子（4:1）：.fade() 一級一級暗下去 ──
export function fadingGold(spot, z = -0.8, { scale = 0.8 } = {}) {
  const gold = thing('goldbars:0', spot, z, { scale, glow: 0.24 }); gold.fade = (each = 0.7) => { for (let dull = 1; dull <= 3; dull++) later((dull - 1) * each, () => { gold.setArt('goldbars:' + dull); gold.u.uLit.value = 0.24 - dull * 0.08; play(dull === 3 ? 'low' : 'breath'); }); }; gold.polish = () => { gold.setArt('goldbars:0'); gold.u.uLit.value = 0.3; play('chime'); glint(gold.p.x, 1.4, z + 0.3, '#ffe48c', 50); }; return gold;
}

// ── 水從倒過來的壺裡流出來，流到地上（2:19「傾心如水」） ──
export function gushDown(jar, seconds = 3) { let left = seconds; onUpdate(dt => { left -= dt; if (left < 0) return; for (let n = 60 * dt; n > 0; n--) if (R() < n) sparks().emit({ x: jar.p.x - 0.55 + (R() - 0.5) * 0.2, y: jar.p.y + 0.25, z: jar.p.z + 0.2, vx: -0.4 - R() * 0.4, vy: 0.1, g: 5, life: 0.8, size: 0.07 + R() * 0.04, color: ['#b8ecff', '#7cd0f0', '#ffffff'][R() * 3 | 0], bright: 1.3 }); }); }
