// 耶利米哀歌第一章：獨坐的城；淒涼的路；求你看我；過路的人；沒有人安慰
import { Actor, Beast, bg, glint, later, lerp, play, setMood } from './kit.js';
import { ache, burntZion, letterWall } from './lamentationsstage.js';
import { northRiders } from './jeremiahstage.js';
import { exiles } from './isaiahlands.js';
import { CENTRE, at, fit, folk, lampOn, land, role, thing } from './proverbstage.js';
import { way } from './psalmland.js';
import { shades, skyTo, tears } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { rainfall } from './kingdom.js';
import { ruinedCourt } from './prophets.js';
import { blaze, quake } from './battle.js';

async function sheSitsAlone() {
  // 太陽下山了。山上的城燒過了，靜悄悄的。從前每一扇窗戶都有燈，現在一盞也沒有。有一個婦人自己坐在路邊，衣服是粗麻布的。她就是錫安，她在哭
  land('dusk', 'salem', 'grief', { hill: 0.5, grass: 240, flowers: 0, trees: ['stump', 'olive'] }); const city = burntZion([1.6, 3], -8.6), zion = role('哀歌的婦人', [0.6, 0.6], { pose: 'side', label: '錫安' }), wall = thing('leaningwall', [3.4, 6.6], -2.6, { scale: fit(0.38, 0.46) }); void wall; await arrive(CENTRE, '走到路邊的婦人那裡');
  await tell(1, 1, { '先前滿有人民的城': () => { zion.named(2.4); city.remember(2); }, '何竟獨坐': () => { city.forget(1.2); zion.face('sit'); setMood('silent'); play('low'); }, '竟如寡婦': 'flute', '成為進貢的': 'breath' });
  await tell(2, 3, { '夜間痛哭': () => { skyTo('night', 4, { stars: 1.2 }); setMood('grief'); tears(zion, 14, 14); weep(zion, 12); play('flute'); }, '沒有一個安慰她的': 'wind', '遷到外邦': () => { const walkers = exiles([[2.6, 4.6], [3.3, 6], [4, 7.4]], { z: -3.4 }); walkers.forEach(person => { person.face('side'); person.sp = 0.7; bg(walkTo(person, person.p.x + fit(3, 5), person.p.z)); }); play('step'); }, '追逼她的': () => { northRiders(fit(3, 6), { spot: [5, 11], z: -6.6 }).ride(fit(3, 6), 5); } }, { endHold: 3 }); await close();
}

async function theRoadsMourn() {
  // 這條路從前好熱鬧，過節的時候，大家唱著歌走上來。現在沒有人走了，草長到路中間。城門關著，首領們像找不到草的鹿，走也走不動
  land('mist', 'judea', 'grief', { hill: 1.2, grass: 560, flowers: 0.1, trees: ['olive', 'stump'] }); const path = way(t => [lerp(at(-4.6, -11), at(4.6, 9), t), 0.6 - t * 5 + Math.sin(t * 5) * 0.5], { wide: 1.3, colour: '#a89878' }), gate = new Actor('shutdoor', at(3.4, 6.8), -4.6, { scale: fit(0.8, 0.94), shadow: false }), weeds = [[-1.8, -4], [0.6, 1.6], [2.2, 4]].map(([phone, wide], index) => new Actor('drybush', at(phone, wide), -1 - index, { scale: 0.56 })), priest = folk(['priest', [2.3, 4.6], -2.2, 'dim'])[0], maid = folk(['maid', [-0.5, -1.2], -0.7, 'dim'])[0]; void weeds; priest.face('side', true); maid.face('side'); await arrive(CENTRE, '走上長滿草的路');
  await tell(4, 5, { '無人來守聖節': 'wind', '城門淒涼': () => { glint(gate.p.x, 2.6, -4, '#8c94ac', 10); play('creak'); }, '祭司歎息': () => { priest.face('glum'); play('breath'); }, '處女受艱難': () => { maid.face('glum'); weep(maid, 5); }, '仇敵亨通': 'low', '被敵人擄去': () => { const children = folk(['boy', [1.2, 1.8], -1.6, 'dim', 0.72], ['girl', [1.8, 2.8], -1.7, 'dim', 0.7]); children.forEach(person => { person.sp = 1.2; person.appear(0.5); bg(walkTo(person, at(6, 11), -3)); }); play('step'); } });
  await tell(6, 6, { '威榮全都失去': 'low', '找不著草場的鹿': () => { const deer = [[4.8, 9], [5.6, 10.6]].map(([phone, wide], index) => { const beast = new Beast('deer', at(phone, wide), -1.8 - index * 0.6, { flip: true, s: 0.84 }); beast.sp = 0.9; bg(beast.go(at(1.4 + index * 1.2, 2.4 + index * 2), -1.5 - index * 0.5)); return beast; }); void deer; play('flute'); }, '無力行走': 'breath' });
  await tell(7, 7, { '一切的樂境': () => { skyTo('gold', 1.6); setMood('strings'); bg(path.lit(0.7, 1.4)); play('harp'); const feast = folk(['dancer', [-3, -7.4], -0.8, 'rose'], ['father', [-3.8, -9], -1, 'ochre'], ['girl', [-4.4, -10], -0.7, 'sun', 0.72], ['youth', [-5.2, -11.6], -1, 'azure']); feast.forEach(person => { person.sp = 2.2; bg(walkTo(person, person.p.x + fit(4.4, 9), person.p.z - 0.4)); }); later(3.2, () => { feast.forEach(person => person.leave(1)); skyTo('ash', 2); setMood('silent'); bg(path.lit(0, 1)); }); }, '荒涼嗤笑': () => { shades([['man', at(3.2, 6), -3], ['man', at(4, 7.4), -3.2]]); play('low'); } }, { endHold: 3 }); await close();
}

async function lookAtMyAffliction() {
  // 聖殿燒掉了，只剩柱子的根。外邦人穿著鞋走進從前不可以進去的地方，把金的碗拿走。人餓得受不了，把最寶貝的東西，拿去換一塊餅
  ruinedCourt({ ...SKY.ash }, { centre: at(3, 5), mood: 'grief' }); const zion = role('哀歌的婦人', [0.2, -0.4], { pose: 'side', label: '錫安' }); await arrive(CENTRE, '走進燒過的聖殿');
  await tell(8, 9, { '成為不潔之物': 'low', '歎息退後': () => { zion.face('side', true); bg(walkTo(zion, zion.p.x - 0.7, zion.p.z, true)); play('breath'); }, '不思想自己的結局': 'flute', '求你看我的苦難': () => { zion.face('pray'); heaven(zion.p.x, { rest: 0.3 }).pulse(2); play('light'); }, '仇敵誇大': 'drum' });
  await tell(10, 10, { '伸手': () => { const raiders = shades([['soldier', at(6, 11), -1.6], ['soldier', at(7, 12.6), -1.9]]), bowl = thing('goldvessel:0', [2.6, 4.4], -1.6, { scale: 0.6 }); raiders.forEach((person, index) => { person.sp = 2.4; bg(walkTo(person, at(2.8 + index * 0.9, 4.8 + index * 1.4), person.p.z)); }); later(2.2, () => bowl.hide(0.6)); play('step'); }, '進入她的聖所': () => { quake(0.12); play('thud'); }, '不可入你的會中': () => { play('low'); zion.face('glum'); } });
  await tell(11, 11, { '尋求食物': () => { const buyer = folk(['widow', [1.1, 1.4], -0.6, 'dim'])[0], jewels = thing('jewelbag', [1.6, 2.2], -0.2, { scale: 0.5, y: 1.2 }), bread = thing('bread', [2.7, 4], -0.3, { scale: 0.34, y: 1.3, hidden: true }); buyer.face('side'); later(1.6, () => { jewels.to(at(2.7, 4), 1.2, 1); later(1, () => { jewels.hide(0.4); bread.show(0.4, 'pop'); bread.to(at(1.5, 2), 1.3, 1); }); }); play('chime'); }, '求你觀看': () => { zion.face('up'); play('breath'); }, '甚是卑賤': () => { zion.face('bow'); play('flute'); } }, { endHold: 3 }); await close();
}

async function youWhoPassBy() {
  // 大路上陽光很亮，商人、駱駝、趕路的人，一個一個走過去，沒有人停下來。她問：你們都不在乎嗎？你們看一看，有誰像我這麼痛呢
  land('harvest', 'shephelah', 'still', { hill: 0.7, grass: 420, flowers: 0.3, trees: ['olive', 'fig'] }); const zion = role('哀歌的婦人', [0.6, 0.6], { pose: 'sit', label: '錫安' }), camel = new Beast('camel', at(-7, -14), -2.6, { s: 0.86 }), walkers = folk(['merchant', [-5.8, -11.6], -2.2, 'plum'], ['man', [6, 12], -1.8, 'moss'], ['woman', [7, 13.6], -2, 'azure']); await arrive(CENTRE, '走到大路旁邊');
  await tell(12, 12, { '一切過路的人': () => { zion.named(2.2); camel.sp = 1.5; camel.rest = true; bg(camel.go(at(8, 15), -2.6)); walkers.forEach((person, index) => { person.sp = 1.6; bg(walkTo(person, person.p.x + (index ? -1 : 1) * fit(13, 27), person.p.z)); }); play('step'); }, '你們不介意嗎': () => { zion.face('up'); setMood('grief'); play('flute'); }, '臨到我的痛苦': () => { ache(zion); } });
  await tell(13, 14, { '從高天使火': () => { skyTo('scorch', 2); const spark = blaze([[zion.p.x + 0.6, -1.2, undefined, 0.6]], { smoke: false }); spark.to?.(0.8, 1); later(4, () => spark.to?.(0, 1.4)); play('fire'); }, '鋪下網羅': () => { const net = thing('huntnet:0', [0.8, 0.9], -0.2, { scale: 0.56, hidden: true }); net.show(0.8, 'wind'); later(3.4, () => net.hide(1)); }, '淒涼發昏': () => { zion.face('bow'); play('breath'); }, '罪過的軛': () => { zion.face('down'); const yoke = thing('woodyoke:0', [0.6, 0.6], -0.72, { scale: 0.5, y: 3.6, hidden: true }); yoke.show(0.6, 'creak'); yoke.to(zion.p.x, 1.62, 1.4); later(1.4, () => { play('thud'); zion.face('glum'); }); later(8, () => yoke.hide(1)); } });
  await tell(15, 16, { '一切勇士': 'clang', '像在酒醡中': () => { const press = thing('winepress', [2.6, 4.4], -1.6, { scale: fit(0.6, 0.76), hidden: true }); press.show(1, 'low'); }, '我因這些事哭泣': () => { skyTo('dusk', 4); zion.face('sit'); tears(zion, 12, 16); weep(zion, 10); play('flute'); }, '離我甚遠': 'wind', '兒女孤苦': () => { const child = folk(['orphan', [-0.3, -0.8], -0.5, 'dim', 0.72])[0]; child.appear(0.8); child.face('sit'); play('breath'); } }, { endHold: 3 }); await close();
}

async function noOneToComfortHer() {
  // 夜裡，下著雨。她伸出兩隻手，沒有人來握住。鄰居的門一扇一扇關起來。她抬頭看天上說：上帝啊，求祢看一看。牆角有一些散掉的石頭，每一塊上面，刻著一個字母
  village({ ...SKY.storm, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 5.8 }); const rain = rainfall(), zion = role('哀歌的婦人', [-0.7, -0.6], { pose: 'side', label: '錫安' }), neighbours = folk(['neighbour', [2.6, 4.4], -2, 'dim'], ['woman', [3.5, 6], -2.1, 'dim']), lamp = lampOn([-1.9, -2.6], -1.6, { lit: true, main: false }); rain.fall(0.3, 1); neighbours.forEach(person => person.face('side', true)); await arrive(CENTRE, '走進下雨的街上');
  await tell(17, 18, { '錫安舉手': () => { zion.named(2.2); zion.face('up'); play('rain'); }, '無人安慰': () => { neighbours.forEach((person, index) => later(index * 0.4, () => { person.face('up'); person.leave(1); })); play('creak'); }, '四圍的人': 'low', '耶和華是公義的': () => { zion.face('bow'); heaven(zion.p.x, { rest: 0.36 }).pulse(2.2); play('light'); }, '都被擄去': 'step' });
  await tell(19, 20, { '他們卻愚弄我': 'breath', '祭司和長老': () => { const old = folk(['priest', [2, 3.4], -1.2, 'dim'], ['elder', [2.9, 5], -1, 'dim']); old.forEach(person => { person.appear(0.8); person.face('sit'); }); later(7, () => old.forEach(person => person.leave(1.6))); play('low'); }, '求你觀看': () => { zion.face('pray'); play('flute'); }, '心腸擾亂': () => { ache(zion); }, '猶如死亡': () => { lamp.out?.(); play('wind'); setMood('silent'); } });
  await tell(21, 22, { '安慰我的卻無人': () => { setMood('grief'); weep(zion, 8); play('flute'); }, '報告的日子來到': 'thunder', '呈在你面前': () => { zion.face('up'); play('breath'); }, '因我歎息甚多': () => { zion.face('side'); bg(rain.fall(0.1, 3)); setMood('silent'); letterWall(1); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [sheSitsAlone, theRoadsMourn, lookAtMyAffliction, youWhoPassBy, noOneToComfortHer];
