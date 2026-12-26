// 以賽亞書的地方：埃及的王宮和尼羅河、列王坐著的陰間、天亮以前的荒城
import './isaiahthings.js';
import { Actor, G, bg, glow, hall, lerp, later, onUpdate, people, play, setMood, tween } from './kit.js';
import { CENTRE, at, fit, land, role } from './proverbstage.js';
import { insideTheCave } from './wild.js';
import { shades } from './psalmthings.js';
import { cedarHall, riverside } from './citadel.js';
import { SKY } from './skies.js';

// 埃及的王宮：柱子、寶座，法老坐在右邊
export function pharaohsHall(sky = {}, { mood = 'city', throne = [3, 5] } = {}) {
  hall({ hemi: '#ffe8c0', key: '#fff0d0', hemiI: 1.02, keyI: 0.9, ...sky }, { x1: 36, at: at(...throne), cols: [CENTRE - 14.4, CENTRE - 7.2, CENTRE + fit(6.6, 9.4), CENTRE + 18] }); setMood(mood); const seat = new Actor('throne', at(...throne), -2.8, { scale: fit(0.8, 0.96) }), king = people([['pharaoh', at(...throne), -1.7, 'royal', 1]], { sp: 2 })[0]; king.face('down'); return { seat, king };
}
// 尼羅河：對岸有金字塔和方尖碑。.dry(秒) 水退下去，露出河床
export function nileRiver(sky = SKY.gold, { mood = 'land', near = 1, wide = 9, reeds = 14 } = {}) {
  const river = riverside({ ...sky, place: 'nile' }, { mood, wide, near, place: 'nile', reeds, grass: 300 }), stones = [[-4.4, -10, 0.5], [3.4, 8.6, 0.66]].map(([phone, side, scale]) => new Actor('pyramid', at(phone, side), -20, { y: 0.4, scale, sink: 0, shadow: false })), pillar = new Actor('obelisk', at(4.4, 11.6), -11.4, { y: 0.7, scale: 0.7, sink: 0, shadow: false }); river.stones = stones; river.pillar = pillar; return river;
}
// 陰間（14:9–11）：很深很暗的石洞，從前作王的坐成一排，只看得見影子。.rise() 都站起來
export function sheolOfKings({ count = fit(5, 8) } = {}) {
  insideTheCave({ mouth: -90, mood: 'grief', light: 1.4 }); const kings = shades(Array.from({ length: count }, (_, index) => ['prince', CENTRE + (index - (count - 1) / 2) * fit(1.1, 2) + fit(0.6, 1), -2.2 - index % 2 * 0.5, 'dim', 1]), { colour: '#8890b4' }); kings.forEach(person => person.face('sit')); kings.rise = () => { play('rumble'); kings.forEach((person, index) => later(index * 0.22, () => person.face('down'))); }; return kings;
}
// 荒涼的城：斷牆、倒下的柱子、野草；野獸自己走來走去
export function desolateCity(sky = 'dusk', place = 'urland', { mood = 'grief', grass = 260, seed = 3 } = {}) {
  land(sky, place, mood, { hill: 0.5, grass, flowers: 0, trees: ['stump', 'stump'] }); const ruins = [[-3.6, -9.4, -4.6], [-0.6, -4, -5.4], [2.6, 2.6, -4.8], [5, 8.6, -5.2]].map(([phone, side, z], index) => new Actor('ruin:' + (1 + (index + seed) % 4), at(phone, side), z, { scale: fit(0.7, 0.94) })), pillar = new Actor('brokenpillar', at(1.4, 5.4), -2.6, { scale: 0.7 }); return { ruins, pillar };
}
// 一群野獸或鳥在一個範圍裡慢慢走動
export function wander(actors, { reach = 1.4, speed = 0.5 } = {}) { actors.forEach((actor, index) => { const home = actor.p.x; let clock = index * 1.7; onUpdate(dt => { clock += dt * speed; const before = actor.p.x; actor.p.x = home + Math.sin(clock) * reach; const left = actor.p.x < before; if (actor.a) actor.a.flip = left; else actor.flip = left; }); }); return actors; }
// 天空裡最亮的一顆星掉下來（14:12）
export function fallingStar(star, to, seconds = 2.6) { const from = { x: star.p.x, y: star.p.y }; play('rumble'); return bg(tween(seconds, t => { const k = t * t; star.p.x = lerp(from.x, to[0], k); star.p.y = lerp(from.y, to[1], k); star.mesh.rotation.z = -k * 5; }, t => t)); }
// 巴比倫的河邊：河的對岸有高高的塔廟，被帶來的人坐在柳樹下（40:1、詩篇 137）
export function babylonCanal(sky = SKY.dusk, { mood = 'grief', near = 2.2, wide = 5, trees = true } = {}) {
  const river = riverside({ ...sky }, { mood, wide, near, place: 'urland', reeds: 8, grass: 260 }); new Actor('ziggurat', at(3.6, 8.4), -15, { y: 0.6, scale: fit(0.8, 1), sink: 0, shadow: false }); new Actor('ziggurat', at(-4.6, -12), -18, { y: 0.6, scale: fit(0.5, 0.66), sink: 0, shadow: false }); if (trees) [[-3.6, -8.6], [4.4, 11]].forEach(([phone, side], index) => new Actor('veg:willow', at(phone, side), -4.6 - index * 0.4, { scale: fit(0.84, 1), sway: 0.02 })); return river;
}
// 被帶走的人，衣服都是灰的；.comfort() 把顏色還給他們
export function exiles(spots, { z = -0.6 } = {}) {
  const kinds = [['elder', 'wool'], ['mother', 'teal'], ['boy', 'sky', 0.72], ['father', 'ochre'], ['widow', 'plum'], ['maid', 'rose'], ['youth', 'moss'], ['girl', 'sun', 0.7]], group = people(spots.map(([phone, side], index) => { const [kind, , size = 1] = kinds[index % kinds.length]; return [kind, at(phone, side), z - index % 2 * 0.2, 'dim', size]; })); group.forEach(person => person.face('glum'));
  group.comfort = (pose = 'up', gap = 0.3) => group.forEach((person, index) => later(index * gap, () => { person.garb = kinds[index % kinds.length][1]; person.face(pose); })); return group;
}
// 上池的水溝旁（36:2）：水溝後面是城牆，百姓坐在城上往下看。傳回城上的人
export function upperPool(sky = SKY.dust, { mood = 'war' } = {}) {
  riverside({ ...sky }, { mood, wide: 3, near: 4.4, place: 'salem', reeds: 0, grass: 160 }); for (let i = -1; i < 3; i++) new Actor('courtwall', i * 11.94 + 2, -9.4, { y: 0.72, sink: 0, shadow: false });
  const count = fit(5, 10), watchers = people(Array.from({ length: count }, (_, index) => [['father', 'judge', 'mother', 'youth', 'man'][index % 5], CENTRE + (index - (count - 1) / 2) * fit(2, 1.9), -9.2, ['clay', 'wool', 'teal', 'moss', 'ochre'][index % 5], 0.82])); watchers.forEach(person => { onUpdate(() => { person.p.y = 4.2; }); person.face('down'); }); return watchers;
}
// 希西家的內室：王躺在床上，臉朝著牆（38:2）
export function sickRoom({ mood = 'grief', garb } = {}) {
  cedarHall({ dim: true, mood, throne: null }); new Actor('bed', at(2, 3), -2.3); new Actor('lampstool', at(4.2, 6), -2.4, { scale: 0.8 }); glow(at(4.2, 6), 2.7, -1, () => 1, { c: '#ffbe70', dist: 11, k: 14 });
  const king = role('希西家', [2, 3], { pose: 'glum', z: -1.9, ...(garb ? { garb } : {}) }); onUpdate(() => { if (king.lying !== false) king.p.y = 1.5; }); return king;
}
void G;
