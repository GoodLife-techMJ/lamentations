// 耶利米哀歌第二章：黑雲遮蔽；陷下去的門；大如海；拍掌的人；交更的時候；空了的搖籃
import { Actor, G, R, bg, fire, glint, later, onUpdate, play, setMood, tween, wind } from './kit.js';
import { ache, burntZion, gushDown, letterWall, nightWatches, sinkingGate, tearRiver } from './lamentationsstage.js';
import { CENTRE, at, fit, folk, land, role, sparks, thing, words } from './proverbstage.js';
import { moonByNight, stirDust } from './psalmland.js';
import { nightRoom, shades, skyTo, tears } from './psalmthings.js';
import { weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';

async function aCloudOverZion() {
  // 站在對面的山上看過去，黑黑的雲一層一層壓下來，把整座城都蓋住了。一顆好亮好亮的星，從天上掉下來。雷聲很大，城裡又起了火
  land('storm', 'mizpah', 'war', { hill: 1.2, grass: 260, flowers: 0, trees: ['oak', 'pine'] }); const city = burntZion([1.8, 3.4], -9, { smoke: 3 }), poet = role('耶利米', [-0.2, -0.8], { pose: 'side' }), clouds = [[0.4, 0.6, 9.4], [3, 6.4, 10.2], [-2.6, -5, 10]].map(([phone, wide, high], index) => thing('stormcloud', [phone, wide], -8 + index * 0.2, { scale: fit(0.8, 1.16), y: high + fit(3, 0.6), hidden: true })), fires = [[0.6, 1], [3, 6]].map(([phone, wide]) => fire(at(phone, wide), -8.6, undefined, 1.1, 0)); await arrive(CENTRE, '走到對面的山上');
  await tell(1, 1, { '黑雲遮蔽': () => { clouds.forEach((cloud, index) => later(index * 0.5, () => { cloud.show(1.2, 'low'); cloud.to(cloud.p.x, cloud.p.y - 5, 4); })); play('thunder'); poet.face('up'); const from = city.mat.color.clone(), to = from.clone().set('#7c7890'); bg(tween(5, t => city.mat.color.copy(from).lerp(to, t))); }, '從天扔在地上': () => { const star = { t: 0 }; play('star'); bg(tween(1.6, t => { star.t = t; sparks().emit({ x: at(-2, -5) + t * fit(4, 8.6), y: 9.4 - t * 7.4, z: -7.6, vx: 0, vy: 0.2, life: 1, size: 0.24, color: t < 0.7 ? '#fff4c0' : '#ffb860', bright: 2 }); }, t => t * t).then(() => { play('bigsplash'); play('crash'); quake(0.2); glint(at(2, 3.6), 2, -7.4, '#ffe0a0', 60); })); }, '自己的腳凳': 'low' });
  await tell(2, 3, { '並不顧惜': 'rumble', '坍倒在地': () => { quake(0.26, 1.6); play('crash'); stirDust(at(2, 3.6), 40, 8); }, '全然砍斷': () => { const horn = thing('shofar', [0.9, 1], -0.5, { scale: 0.6, y: 2 }); play('crack'); horn.tip(1.4, 0.6); horn.to(horn.p.x, 0.7, 0.8); }, '四圍吞滅': () => { fires.forEach(flame => bg(tween(1.6, t => { flame.k = t; }))); play('fire'); } });
  await tell(4, 5, { '張弓好像仇敵': () => { play('creak'); poet.face('glum'); }, '像火一樣': () => { play('roar'); quake(0.18); skyTo('ember', 3); }, '主如仇敵': 'thunder', '悲傷哭號': () => { setMood('grief'); weep(poet, 7); poet.face('bow'); play('flute'); city.forget(0.1); } }, { endHold: 3 }); await close();
}

async function theGatesSank() {
  // 一條量東西的線，從上面垂下來。這條線本來是蓋房子用的，現在卻用來拆。大大的城門慢慢往下沉，沉到土裡去了，門閂也斷成兩截
  land('ash', 'ridge', 'grief', { hill: 0.8, grass: 120, flowers: 0, trees: ['stump', 'stump'] }); const hut = thing('fieldhut', [-1.4, -3.6], -2.8, { scale: fit(0.5, 0.62) }), gate = sinkingGate([2.2, 3.8]), walls = [[-0.1, -0.4], [4.6, 8]].map(([phone, wide]) => new Actor('courtwall', at(phone, wide), -4.6, { scale: fit(0.36, 0.5), shadow: false })), altar = thing('bronzealtar', [0.4, 0.4], -1.4, { scale: fit(0.4, 0.5) }); void walls; await arrive(CENTRE, '走到大城門前面');
  await tell(6, 7, { '園中的窩棚': () => { wind(60, 16); play('wind'); hut.tip(0.5, 1.2); later(1.1, () => { play('crash'); hut.hide(1); stirDust(hut.p.x, 24, 3); }); }, '都被忘記': () => { setMood('silent'); play('breath'); }, '自己的祭壇': () => { altar.tip(0.22, 0.8); altar.mat.color.set('#8c8488'); play('thud'); }, '殿中喧嚷': () => { play('drum'); play('horn'); } });
  await tell(8, 8, { '拉了準繩': () => { setMood('grief'); const line = thing('plumbline', [1, 1.6], -2.6, { scale: fit(0.6, 0.76), y: 9 }); line.to(line.p.x, 1.6, 2); play('creak'); }, '都悲哀': () => { walls.forEach(wall => bg(tween(1.6, t => { wall.mesh.rotation.z = t * 0.07; }))); quake(0.2, 2); play('rumble'); } });
  await tell(9, 9, { '陷入地內': () => { gate.sink(0.56, 4.4); quake(0.2, 4); }, '門閂毀壞': () => { const doors = thing('fallendoors', [2.2, 3.8], -2.4, { scale: fit(0.5, 0.66), hidden: true }); doors.show(0.4, 'crack'); play('crash'); }, '沒有律法': 'step', '不得見耶和華的異象': () => { const seer = folk(['prophetb', [0.6, 1.2], -0.5, 'dim'])[0]; seer.appear(0.8); seer.face('up'); later(1.6, () => seer.face('glum')); setMood('silent'); play('flute'); } }, { endHold: 3 }); await close();
}

async function yourWoundIsGreatAsTheSea() {
  // 老人家坐在地上，一句話也不說，把灰塵撒在頭上。寫詩的人哭到眼睛都看不清楚了。他找不到話來安慰她，因為她的傷口，好像大海那麼大
  village({ ...SKY.dust, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'silent', spacing: 5.7 }); const elders = folk(['elder', [0.8, 0.9], -0.7, 'sack'], ['father', [1.7, 2.6], -0.9, 'sack'], ['elder', [2.6, 4.3], -0.7, 'sack']), maids = folk(['maid', [-0.6, -1.6], -1.4, 'sack'], ['maid', [3.6, 6.2], -1.4, 'sack']); elders.forEach(person => person.face('sit')); await arrive(CENTRE, '走到坐在地上的老人那裡');
  await tell(10, 10, { '默默無聲': 'breath', '落在頭上': () => { elders.forEach((person, index) => later(index * 0.4, () => { for (let i = 0; i < 24; i++) later(i * 0.05, () => sparks().emit({ x: person.p.x + (R() - 0.5) * 0.5, y: 2.3, z: 0, vx: (R() - 0.5) * 0.3, vy: -0.2, g: 1.2, life: 1.4, size: 0.07, color: '#b8a88c', bright: 0.8, solid: 0.9 })); })); play('breath'); }, '垂頭至地': () => { maids.forEach(person => person.face('bow')); play('low'); } });
  await tell(11, 12, { '我眼中流淚': () => { setMood('grief'); const poet = role('耶利米', [0.1, -0.4], { pose: 'glum', hidden: true, z: -0.3 }); poet.appear(0.6); later(0.6, () => { weep(poet, 14); tears(poet, 14, 12); }); play('flute'); }, '肝膽塗地': 'heart', '在城內街上發昏': 'low', '在母親的懷裡': () => { const mother = folk(['mother', [3.4, 5.6], -0.5, 'dim'])[0]; mother.appear(0.8); mother.face('sit'); play('breath'); }, '在哪裡呢': () => { const jar = thing('emptyjar', [3, 4.8], -0.2, { scale: 0.42 }); jar.tip(1.3, 0.8); play('thud'); setMood('silent'); } });
  const shore = await changeScene(() => { greatSea({ ...SKY.storm }, { centre: CENTRE, mood: 'sea', near: 1.4 }); const poet = role('耶利米', [0.4, 0.2], { pose: 'up', z: -0.4 }); standBy(CENTRE); return { poet }; });
  await tell(13, 13, { '向你證明呢': 'wind', '好安慰你呢': () => { shore.poet.face('glum'); play('breath'); }, '大如海': () => { quake(0.16, 3); play('bigsplash'); play('thunder'); later(0.8, () => play('splash')); }, '誰能醫治你呢': () => { shore.poet.face('pray'); heaven(at(2.6, 5), { rest: 0.4 }).pulse(2); play('light'); } }, { endHold: 3.4 }); await close();
}

async function theyClapTheirHands() {
  // 從前的先知都說好聽的話，沒有告訴她哪裡做錯了。現在走過去的人拍著手笑：這就是大家說最漂亮的那一座城嗎
  land('bronze', 'upland', 'hold', { hill: 0.9, grass: 260, flowers: 0, trees: ['olive', 'stump', 'pine'] }); burntZion([2.2, 4.2], -8, { scale: fit(0.54, 0.74), smoke: 1 }); const zion = role('哀歌的婦人', [0.2, -0.2], { pose: 'glum', label: '錫安' }), prophet = folk(['prophetc', [1.6, 2.4], -1, 'saffron'])[0]; prophet.face('side', true); await arrive(CENTRE, '走到看得見廢墟的路上');
  await tell(14, 14, { '虛假和愚昧': () => { words(prophet, zion, 'false', { count: 26 }); play('flute'); }, '並沒有顯露': 'breath', '虛假的默示': () => { words(prophet, zion, 'false', { count: 16 }); later(1.4, () => prophet.leave(1.4)); play('low'); } });
  await tell(15, 15, { '向你拍掌': () => { const crowd = folk(['merchant', [2, 3.2], -0.8, 'plum'], ['man', [2.9, 4.9], -0.9, 'moss'], ['woman', [3.7, 6.4], -0.7, 'azure']); crowd.forEach((person, index) => { person.appear(0.6); person.face('side', true); later(index * 0.2, () => onUpdate(() => { if (person.a?.mesh) person.a.mesh.position.y += Math.abs(Math.sin(G.time * 7 + index)) * 0.05; })); }); [0, 1, 2, 3, 4, 5].forEach(index => later(index * 0.32, () => play('pop'))); }, '嗤笑': 'low', '搖頭': 'breath', '稱為全美的': () => { zion.face('bow'); play('chime'); } });
  await tell(16, 17, { '大大張口': () => { shades([['soldier', at(-2.6, -6.4), -2.6], ['soldier', at(4.4, 8.4), -2.6], ['soldier', at(-3.4, -8), -2.4]]); play('roar'); quake(0.12); }, '所盼望的日子': 'drum', '成就了他所定的': () => { skyTo('storm', 3); play('thunder'); }, '也被高舉': () => { zion.face('glum'); weep(zion, 7); setMood('grief'); play('horn'); } }, { endHold: 3 }); await close();
}

async function atTheChangeOfTheWatch() {
  // 夜裡，城牆上的火把換了一班又一班。別人都睡了，她起來，把心裡的話，像一壺水那樣，全部倒在上帝面前。眼淚流成了一條小河
  land('deepnight', 'salem', 'grief', { hill: 0.3, grass: 160, flowers: 0, trees: ['stump', 'olive'], stars: 2 }); moonByNight(-0.16, 0.26); const walls = [-1, 0, 1].map(index => new Actor('courtwall', at(1) + index * 11.9 * fit(0.56, 0.76), -5, { scale: fit(0.56, 0.76), sink: 0, shadow: false })); const zion = role('哀歌的婦人', [1, 1.6], { pose: 'glum', label: '錫安' }), torches = nightWatches([[-2.6, -7], [0.2, -1], [3, 5.4]], { y: walls[1].p.y + walls[1].h + 0.12 }), river = tearRiver(zion); await arrive(CENTRE, '走到夜裡的城牆下');
  await tell(18, 18, { '哀求主': () => { zion.named(2.2); zion.face('pray'); play('breath'); }, '流淚如河': () => { tears(zion, 20, 16); weep(zion, 18); river.flow(5); }, '晝夜不息': () => { torches.light(0); play('flute'); } });
  await tell(19, 19, { '交更的時候': () => { torches.light(1); later(0.8, () => torches.light(2)); later(1.8, () => torches.change(fit(0.8, 1.6), 3)); play('horn'); }, '傾心如水': () => { const jar = thing('waterjug', [1.7, 2.6], -0.3, { scale: 0.6, y: 1.5 }); jar.tip(1.9, 1); gushDown(jar, 3.4); later(4.4, () => jar.hide(1)); play('splash'); ache(zion); }, '受餓發昏': 'low', '向主舉手禱告': () => { zion.face('up'); heaven(zion.p.x, { rest: 0.6 }).pulse(2.4); play('light'); } }, { endHold: 3.4 }); await close();
}

async function theEmptyCradle() {
  // 小小的房間，一盞小小的燈，搖籃裡面是空的。燈慢慢暗下去。外面很安靜。她只說了一句：上帝啊，求祢看一看
  const room = nightRoom(CENTRE, { mood: 'silent', bed: 40, lamp: at(3, 5) - CENTRE, dim: 0.9, extras: false }), cradle = thing('cradle', [1.7, 2.6], -1, { scale: 0.6 }), zion = role('哀歌的婦人', [0.4, 0.4], { pose: 'side', label: '錫安' }); await arrive(CENTRE, '輕輕走進房間');
  await tell(20, 21, { '求你觀看': () => { zion.face('pray'); play('breath'); }, '搖弄的嬰孩': () => { zion.face('side'); onUpdate(() => { cradle.mesh.rotation.z = Math.sin(G.time * 1.6) * 0.05; }); play('creak'); }, '被殺戮嗎': 'low', '街上躺臥': () => { room.flame.to(0.4, 3); play('wind'); }, '並不顧惜': () => { zion.face('glum'); weep(zion, 7); play('flute'); } }, { hold: 1 });
  const hill = await changeScene(() => { land('night', 'burnt', 'silent', { hill: 0.6, grass: 60, flowers: 0, trees: ['stump', 'stump'], stars: 1.4 }); const woman = role('哀歌的婦人', [-0.8, -0.8], { pose: 'glum' }); standBy(CENTRE); return { woman }; });
  await tell(22, 22, { '驚嚇我的': 'low', '無人存留': () => { play('wind'); wind(30, 14); }, '我所搖弄所養育的': () => { weep(hill.woman, 9); setMood('grief'); play('flute'); letterWall(2); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [aCloudOverZion, theGatesSank, yourWoundIsGreatAsTheSea, theyClapTheirHands, atTheChangeOfTheWatch, theEmptyCradle];
