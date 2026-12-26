// 耶利米書的舞臺：每章多一行字的書卷、從北方來的馬隊、窯匠的家、護衛兵的院子、有淤泥的牢獄、過冬的房屋
import { SCROLL, lineSpot } from './jeremiahthings.js';
import { Actor, Beast, G, R, bg, fire, glint, glow, later, lerp, onUpdate, people, play, tween } from './kit.js';
import { CENTRE, at, fit, land, sparks, thing } from './proverbstage.js';
import { S } from './story.js';
import { groundAt } from './world.js';
import { home } from './town.js';
import { insideTheCave } from './wild.js';
import { cedarHall } from './citadel.js';

const place = spot => Array.isArray(spot) ? at(...spot) : CENTRE + spot;

// ── 巴錄的書卷（36:4）：每章最後，筆在上面多寫一行。五十二章，四欄都寫滿，整卷亮起來 ──
export function scrollLine(chapter = S.ch?.num || 1, { spot = [-2.6, -7], z = -2.4, scale = fit(0.6, 0.72), y } = {}) {
  const x = place(spot), base = y ?? groundAt(x, z), scroll = new Actor(`baruchscroll:${chapter - 1}:none`, x, z, { y: base, scale, sink: 0, shadow: false, birth: 0.001 }), line = lineSpot(chapter), top = base + line.up * scale, last = chapter === SCROLL.total;
  scroll.u.uLit.value = 0.16; play('rise'); bg(scroll.birth(1.2));
  later(1.1, () => {
    const pen = new Actor('reedpen', x + line.from * scale, z + 0.14, { y: top, scale: 0.5, sink: 0, shadow: false }); play('scribble');
    bg(tween(1.8, t => { const nib = x + lerp(line.from, line.to, t) * scale; pen.p.set(nib + 0.44, top - 0.02 + Math.abs(Math.sin(t * 26)) * 0.06, z + 0.14); if (R() < 0.5) sparks().emit({ x: nib, y: top, z: z + 0.16, vx: (R() - 0.5) * 0.2, vy: 0.2 + R() * 0.3, life: 0.6, size: 0.05, color: '#ffc860', bright: 1.8 }); }, t => t).then(() => {
      pen.remove(); scroll.setArt(`baruchscroll:${chapter}${last ? ':all' : ''}`); play('chime'); glint(x + (line.from + line.to) / 2 * scale, top, z + 0.2, '#ffe48c', last ? 90 : 30); bg(tween(1.2, t => { scroll.u.uLit.value = 0.16 + Math.sin(t * Math.PI) * (last ? 0.5 : 0.26); }));
    }));
  }); return scroll;
}

// ── 從北方來的馬隊（1:14、4:13、6:22）：很遠的山坡上，一排騎馬的黑影。.ride(往前多遠, 秒)、.near(秒) 越來越近 ──
export function northRiders(count = fit(4, 8), { spot = [4.6, 11], z = -7.4, gap = fit(1.5, 1.9), colour = '#241c34', scale = fit(0.6, 0.72) } = {}) {
  const riders = Array.from({ length: count }, (_, index) => { const x = place(spot) + index * gap, depth = z - index % 2 * 0.7, horse = new Beast('horse', x, depth, { flip: true, s: scale }), man = new Actor('human:soldier:side:iron', x, depth, { shadow: false, scale: 0.84 * scale, sink: 0 }), spear = new Actor('spear', x, depth, { shadow: false, scale: 0.8 * scale, sink: 0 }); [horse.a, man, spear].forEach(part => part.mat.color.set(colour)); man.flip = true; onUpdate(() => { man.p.set(horse.p.x + 0.05, horse.p.y + 0.86 * scale, horse.p.z - 0.04); spear.p.set(horse.p.x - 0.3 * scale, horse.p.y + 1 * scale, horse.p.z + 0.04); man.flip = horse.a.flip; man.frame(0); }); return horse; });
  riders.ride = (distance = fit(5, 9), seconds = 4) => { play('rumble'); riders.forEach(horse => { horse.sp = distance / seconds; horse.rest = true; bg(horse.go(horse.p.x - distance, horse.p.z)); }); };
  riders.dust = (seconds = 4) => { for (let i = 0; i < seconds * 16; i++) later(i / 16, () => { const horse = riders[Math.floor(R() * riders.length)]; sparks().emit({ x: horse.p.x + 0.6 + R(), y: horse.p.y + 0.2, z: horse.p.z, vx: 0.6 + R(), vy: 0.4 + R() * 0.6, life: 1.4 + R(), size: 0.16, color: '#c8a880', bright: 0.7, solid: 0.7 }); }); }; return riders;
}

// ── 窯匠的家（18:2）：轉輪、架子上的瓶子、火光從窯裡照出來。.wheel 是轉輪上的泥，.shape(樣子) 換一個，.spin() 一直轉 ──
export function pottersHouse({ mood = 'still', clay = 0, wheel = [1.4, 2] } = {}) {
  home({ hemiI: 0.94, keyI: 0.84 }, { centre: CENTRE, table: false, family: false, mood, door: 24, lamps: [at(-3.2, -6.6), at(4, 8)] });
  [[-3.4, -7.4, -2.6, 2.9], [4.2, 7.4, -2.7, 2.9]].forEach(([phone, wide, z, y]) => { new Actor('storeshelf', at(phone, wide), z, { scale: fit(0.6, 0.72), y, sink: 0, shadow: false }); new Actor('jarrow', at(phone, wide), z + 0.1, { scale: fit(0.5, 0.6), y: y + 0.2, sink: 0, shadow: false }); });
  new Actor('jarrow', at(3.8, 6.4), -1.8, { scale: fit(0.62, 0.8) }); const lump = thing('wheelclay:' + clay, wheel, -0.8, { scale: fit(0.9, 1.06) }), turning = { k: 0 };
  onUpdate(dt => { if (turning.k > 0 && R() < dt * 10 * turning.k) sparks().emit({ x: lump.p.x + (R() - 0.5) * 1.4, y: lump.p.y + 1.1 + R(), z: lump.p.z + 0.4, vx: (R() - 0.5) * 1.6, vy: 0.4 + R(), life: 0.7, size: 0.05, color: '#d8c4b0', bright: 0.9 }); lump.mesh.scale.x = lump.mesh.scale.y * (1 + Math.sin(G.time * 14) * 0.03 * turning.k); });
  return { lump, spin: (power = 1) => { turning.k = power; if (power) play('rumble'); }, shape: (state, sound = 'pop') => { play(sound); lump.setArt('wheelclay:' + state); glint(lump.p.x, lump.p.y + 2, lump.p.z + 0.3, '#ffe2a0', 24); } };
}

// ── 護衛兵的院子（32:2）：四面是牆，一道關著的門，院子裡一棵樹 ──
export function guardCourt(sky = 'dusk', { mood = 'still', guards = true, tree = true } = {}) {
  land(sky, 'salem', mood, { hill: 0.2, grass: 60, flowers: 0, trees: ['stump', 'stump'] }); for (let i = -2; i < 3; i++) new Actor('courtwall', at(0) + i * 11.94, -5.2 - Math.abs(i) * 0.02, { y: 0.7, sink: 0, shadow: false });
  const door = new Actor('shutdoor', at(3.6, 7.4), -5, { scale: fit(0.8, 0.94), shadow: false }); if (tree) new Actor('tree:olive:2', at(-3.6, -8.8), -3.8, { scale: fit(0.7, 0.9), sway: 0.014 });
  const watch = guards ? people([['soldier', at(2.9, 6), -4.2, 'iron'], ['soldier', at(4.5, 9), -4.2, 'iron']]) : []; watch.forEach(person => person.face('down')); return { door, watch };
}

// ── 牢獄（38:6）：很深的池子底下，只有淤泥，光從上面的口照下來。.mud(人) 讓他陷在泥裡 ──
export function muddyPit({ mood = 'grief', light = 1 } = {}) {
  insideTheCave({ mouth: at(0.6, 1), mood, light: 0.8 }); [[0.6, 1, 0.5, -0.1], [-2.6, -5.4, 0.42, -1.4], [3.8, 7, 0.44, -1.5], [2.4, 4, 0.36, 0.2]].forEach(([phone, wide, size, z]) => new Actor('mire', at(phone, wide), z, { scale: size * fit(0.8, 1), shadow: false })); const shaft = { k: light }; glow(at(0.6, 1), 5, -0.6, () => shaft.k, { c: '#dce8ff', dist: 13, k: 24 });
  onUpdate(dt => { if (R() < dt * 9 * shaft.k) sparks().emit({ x: at(0.6, 1) + (R() - 0.5) * 1.6, y: 5 + R() * 3, z: -0.9, vx: (R() - 0.5) * 0.1, vy: -0.3, life: 4, size: 0.04, color: '#e8f0ff', bright: 1.2 }); });
  shaft.sink = (person, depth = 0.42) => { onUpdate(() => { if (!person.freed) person.p.y = groundAt(person.p.x, person.p.z) - depth; }); return person; }; return shaft;
}

// ── 過冬的房屋（36:22）：王坐著，前面有火盆 ──
export function winterHouse({ mood = 'hold', lit = 1, spot = [1.2, 1.6] } = {}) {
  cedarHall({ dim: true, mood, throne: at(3.2, 5.4) }); const pan = thing('brazier:' + lit, spot, -0.7, { scale: 0.86 }), flame = fire(pan.p.x, -0.6, pan.p.y + 1.7, 0.5, lit); glow(pan.p.x, 2.6, 0.2, () => 0.4 + flame.k * 0.6, { c: '#ff9c48', dist: 11, k: 12 }); return { pan, flame };
}

// ── 走過來的野獸，只看得見黑影（2:15、4:7、5:6）：從 from 走到 to ──
export function prowler(kind, from, to, { z = -2.4, s = 0.9, seconds = 3, colour = '#1c1830', sound = 'roar' } = {}) { const start = place(from), end = place(to), beast = new Beast(kind, start, z, { s, flip: end < start }); beast.a.mat.color.set(colour); beast.sp = Math.abs(end - start) / seconds; beast.rest = end < start; if (sound) play(sound); bg(beast.go(end, z)); return beast; }

// ── 大鷹從天上飛下來（48:40、49:22）：from、to 是 [手機, 電腦] ──
export function greatEagle(from, to, { seconds = 4, high = fit(9, 7), low = fit(4.4, 3.6), z = -3, scale = fit(0.6, 0.76) } = {}) {
  const start = place(from), end = place(to), eagle = new Actor('greateagle:mid', start, z, { y: high, scale, sink: 0, shadow: false }), wings = ['up', 'mid', 'down', 'mid']; play('wind');
  return bg(tween(seconds, t => { eagle.p.set(lerp(start, end, t), lerp(high, low, Math.sin(t * Math.PI)), z); eagle.setArt('greateagle:' + wings[Math.floor(t * seconds * 5) % 4]); })).then?.(() => eagle.remove()) || eagle;
}
