// 耶利米哀歌第四章：失光的黃金；沒有人擘餅；認不出的臉；燒毀的根基；望著遠方；刑罰受足了
import { Actor, Beast, bg, fade, fire, glint, later, play, setMood, tween, wind } from './kit.js';
import { burntZion, fadingGold, letterWall } from './lamentationsstage.js';
import { greatEagle, northRiders } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, market, role, thing, words } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { pictureRow } from './visions.js';
import { heaven } from './actors.js';
import { home, village } from './town.js';
import { quake } from './battle.js';

async function theGoldHasLostItsShine() {
  // 金子本來亮晶晶的，現在一點光也沒有了，像石頭一樣灰灰的。聖殿的大石頭，滾得滿街都是。寫詩的人說的不只是金子，他說的是錫安的孩子
  village({ ...SKY.ash, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 5.9 }); const gold = fadingGold([1.2, 1.4], -0.7, { scale: fit(0.62, 0.8) }), stones = [[2.8, 4.8, -1.6, 0.4], [3.8, 6.8, -0.9, 0.34], [-1.2, -3.2, -1.8, 0.36]].map(([phone, wide, z, size]) => thing('hallstone', [phone, wide], z, { scale: size, hidden: true })), poet = role('耶利米', [-0.4, -0.8], { pose: 'side' }); await arrive(CENTRE, '走到街口');
  await tell(1, 1, { '黃金何其失光': () => { gold.fade(1.1); poet.face('down'); }, '純金何其變色': () => { poet.face('glum'); play('flute'); }, '倒在各市口上': () => { stones.forEach((stone, index) => later(index * 0.4, () => { stone.show(0.4, 'thud'); quake(0.1); })); } });
  await tell(2, 2, { '寶貴的眾子': () => { const children = folk(['boy', [2.1, 3], -1.1, 'sun', 0.76], ['girl', [2.8, 4.2], -1.2, 'rose', 0.74]); children.forEach(person => person.appear(0.8)); gold.polish(); later(3.4, () => { children.forEach(person => { person.garb = 'dim'; person.face('glum'); }); gold.setArt('goldbars:3'); }); play('chime'); }, '所做的瓦瓶': () => { const jars = [[0.4, 0.2], [-0.2, -0.4]].map((spot, index) => thing('clayjar:0', spot, -0.3 - index * 0.2, { scale: 0.5, hidden: true })); jars.forEach((jar, index) => later(index * 0.3, () => jar.show(0.6, 'pop'))); play('low'); } }, { endHold: 3 }); await close();
}

async function noOneBreaksBread() {
  // 荒野上，野狗媽媽還會餵牠的小狗。城裡的孩子卻肚子好餓，伸出手來要餅，沒有一個人可以掰給他。爐子冷了，鍋子空了
  land('mist', 'steppe', 'still', { hill: 0.6, grass: 420, flowers: 0, trees: ['acacia', 'stump'] }); const mother = new Beast('wolf', at(1.4, 2), -1.2, { s: 0.8, flip: true }), cubs = [[0.6, 0.6], [2.1, 3.2]].map(([phone, wide], index) => new Beast('wolf', at(phone, wide), -0.7, { s: 0.4, flip: index > 0 })), bird = new Beast('bigostrich', at(-3.6, -8), -4, { s: 0.7 }); void mother; void cubs; await arrive(CENTRE, '走到荒野上');
  await tell(3, 3, { '乳哺其子': () => { play('chime'); glint(at(1.4, 2), 1.2, -0.6, '#ffe2a0', 14); }, '倒成為殘忍': 'low', '鴕鳥一般': () => { bird.sp = 3; bg(bird.go(at(-9, -18), -4)); play('wind'); } }, { hold: 0.8 });
  const room = await changeScene(() => { home({ hemiI: 0.8, keyI: 0.66 }, { centre: CENTRE, table: false, family: false, mood: 'grief', door: 24, lamps: [] }); thing('coldhearth', [2.4, 4], -1.1, { scale: fit(0.8, 0.96) }); const children = folk(['boy', [0.4, 0.3], -0.6, 'dim', 0.74], ['girl', [1.2, 1.5], -0.7, 'dim', 0.7], ['orphan', [-0.5, -1.3], -0.8, 'dim', 0.74]); children.forEach(person => person.face('sit')); standBy(CENTRE); return { children }; });
  await tell(4, 5, { '貼住上膛': 'breath', '孩童求餅': () => { room.children[0].face('up'); room.children[1].face('pray'); play('flute'); }, '無人擘給他們': () => { setMood('silent'); room.children.forEach(person => person.face('glum')); weep(room.children[1], 6); }, '美好食物': () => { const memory = pictureRow(['roast', 'cluster', 'bread'], fit(CENTRE + 0.6, CENTRE + 1), fit(5, 4.6), { size: fit(0.9, 1.1) }); void memory; play('chime'); }, '躺臥糞堆': () => { setMood('grief'); play('low'); } }, { endHold: 3 }); await close();
}

async function facesNoOneKnew() {
  // 這幾個人從前穿得雪白雪白的，臉紅紅的，好漂亮。現在瘦得只剩骨頭，滿臉都是灰，走在街上，朋友也認不出來。旁邊的門都關著，燈也滅了
  market('gold', 'salem', 'city', { stalls: [0, 1], clear: 0 }); const nobles = folk(['prince', [0.6, 0.6], -0.6, 'linen'], ['princess', [1.5, 2], -0.8, 'linen'], ['youth', [-0.3, -0.9], -0.9, 'linen']); nobles.forEach(person => person.face('down')); await arrive(CENTRE, '走進從前的大街');
  await tell(6, 7, { '罪孽比所多瑪': () => { play('low'); quake(0.1); }, '比雪純淨': () => { nobles.forEach((person, index) => later(index * 0.3, () => glint(person.p.x, 1.5, 0, '#ffffff', 16))); play('chime'); }, '更紅': 'harp', '藍寶石一樣': () => { nobles.forEach(person => glint(person.p.x, 1.4, 0, '#8cc8ff', 14)); play('star'); } }, { hold: 0.6 });
  const street = await changeScene(() => { village({ ...SKY.dusk, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 5.5, sun: null }); const door = new Actor('shutdoor', at(3.2, 5.6), -2.6, { scale: fit(0.5, 0.6), shadow: false }), lamp = lampOn([2.1, 3.6], -1.7, { lit: true, main: false }), pale = folk(['prince', [0.6, 0.6], -0.6, 'dim'], ['princess', [1.5, 2], -0.8, 'dim'], ['youth', [-0.3, -0.9], -0.9, 'dim']); void door; pale.forEach(person => { person.face('glum'); person.a.mat.color.set('#a49ca4'); person.a.mesh.scale.x = 0.86; }); const friend = folk(['merchant', [6, 11], -0.5, 'ochre'])[0]; standBy(CENTRE); return { lamp, pale, friend }; });
  await tell(8, 9, { '比煤炭更黑': () => { play('low'); }, '無人認識': () => { street.friend.sp = 1.6; bg(walkTo(street.friend, at(-9, -17), -0.3)); play('step'); }, '枯乾如同槁木': () => { street.pale.forEach(person => person.face('sit')); play('breath'); }, '漸漸消滅': () => { street.pale[2].leave(3); play('flute'); } });
  await tell(10, 10, { '慈悲的婦人': () => { setMood('silent'); skyTo('night', 3, { stars: 0.6 }); play('low'); }, '親手煮': () => { street.lamp.out(); play('wind'); }, '作為食物': () => { bg(fade(0.72, 2)); later(4, () => bg(fade(0, 2))); } }, { endHold: 3.4 }); await close();
}

async function theFoundationsBurned() {
  // 夜裡，城的最底下也起火了。遠方的王都嚇了一跳：怎麼可能，這座城不是攻不破的嗎？祭司的衣服髒了，走到哪裡，人家都喊：躲開，躲開
  land('deepnight', 'burnt', 'war', { hill: 0.8, grass: 60, flowers: 0, trees: ['stump', 'stump'], stars: 0.6 }); const city = burntZion([1.6, 3], -7.4, { smoke: 4 }), flames = [[-0.6, -1.6], [1.2, 2.2], [3.2, 6.4]].map(([phone, wide]) => fire(at(phone, wide), -7, undefined, 1.3, 0)); void city; await arrive(CENTRE, '走到起火的城外');
  await tell(11, 12, { '火著起': () => { flames.forEach((flame, index) => later(index * 0.4, () => bg(tween(1.4, t => { flame.k = t; })))); play('fire'); play('roar'); }, '錫安的根基': () => { quake(0.2, 2); play('rumble'); }, '地上的君王': () => { const kings = shades([['king', at(-2.4, -6), -2.2], ['king', at(-1.6, -4.4), -2.4]]); kings.forEach(person => person.face('up')); play('low'); } });
  const road = await changeScene(() => { land('storm', 'philistia', 'hold', { hill: 0.5, grass: 300, flowers: 0, trees: ['stump', 'olive'] }); const priests = folk(['priestb', [-0.4, -1], -0.7, 'dim'], ['prophetb', [0.4, 0.2], -0.9, 'dim']), villagers = folk(['man', [2.8, 4.8], -0.8, 'ochre'], ['woman', [3.6, 6.2], -1, 'azure']); priests.forEach(person => person.face('glum')); villagers.forEach(person => person.face('side', true)); standBy(CENTRE); return { priests, villagers }; });
  await tell(13, 14, { '先知的罪惡': () => { play('low'); road.priests.forEach(person => person.face('bow')); }, '如瞎子亂走': () => { road.priests.forEach((person, index) => { person.sp = 0.8; bg(walkTo(person, person.p.x + (index ? 0.9 : -0.6), person.p.z + (index ? 0.1 : -0.3))); }); play('step'); }, '不能摸': 'breath' });
  await tell(15, 16, { '躲開': () => { words(road.villagers[0], road.priests[1], 'harsh', { count: 24 }); play('clang'); road.villagers.forEach((person, index) => { person.sp = 2; bg(walkTo(person, person.p.x + fit(0.7, 1.4), person.p.z)); void index; }); }, '逃走飄流': () => { road.priests.forEach(person => { person.sp = 1; bg(walkTo(person, at(-7, -13), person.p.z)); }); play('step'); }, '將他們分散': () => { setMood('grief'); wind(60, 18); play('wind'); }, '不厚待長老': 'flute' }, { endHold: 3 }); await close();
}

async function watchingForHelp() {
  // 守望的人站在高高的樓上，一直看、一直看遠方，眼睛都看花了，還是沒有人來幫忙。老鷹在天上飛，追的人在後面跑。他們說好要靠他的那個王，也掉進坑裡了
  land('harvest', 'negev', 'hold', { hill: 1.5, grass: 100, flowers: 0, trees: ['stump', 'acacia'] }); const tower = new Actor('gatetower', at(2.2, 4), -3, { scale: fit(0.6, 0.76), shadow: false }), watcher = folk(['gatekeeper', [0.7, 0.8], -0.7, 'moss'])[0], people3 = folk(['mother', [-0.3, -0.9], -0.8, 'plum'], ['elder', [1.6, 2.4], -0.6, 'wool']); void tower; watcher.face('side'); people3.forEach(person => person.face('side')); await arrive(CENTRE, '走到守望樓下面');
  await tell(17, 17, { '仰望人來幫助': () => { [watcher, ...people3].forEach(person => person.face('up')); play('horn'); }, '還是枉然': () => { play('wind'); wind(40, 18); }, '不能救人的國': () => { stirDust(at(5, 10), 18, 3); setMood('silent'); people3.forEach(person => person.face('glum')); play('breath'); } });
  await tell(18, 19, { '像打獵的': () => { setMood('war'); skyTo('dust', 3); play('drum'); }, '結局臨近': 'low', '空中的鷹': () => { greatEagle(at(8, 15), at(-8, -15), { seconds: 4.4 }); }, '在山上追逼': () => { northRiders(fit(3, 7), { spot: [5, 11], z: -7 }).ride(fit(4, 8), 4); }, '在曠野埋伏': () => { const hidden = shades([['soldier', at(3.8, 7), -2], ['soldier', at(-2.8, -7), -2.2]]); void hidden; play('low'); } });
  await tell(20, 20, { '受膏者': () => { const king = role('西底家王', [0.8, 1], { pose: 'glum', z: -0.2, hidden: true }); king.appear(0.6); later(1.6, () => { king.leave(1.4); quake(0.14); play('thud'); }); play('chime'); }, '在他蔭下': () => { const shade = new Actor('tree:olive:2', at(3.6, 7), -1.8, { scale: fit(0.7, 0.9), birth: 0.001 }); bg(shade.birth(1.4)); later(3, () => bg(tween(1.4, t => { shade.u.uBirth.value = Math.max(0.001, 1 - t); }))); setMood('grief'); play('flute'); } }, { endHold: 3.2 }); await close();
}

async function yourPunishmentIsAccomplished() {
  // 紅紅的以東山上，有人在笑錫安。一只杯子慢慢傳到他們那裡。鏡頭轉回錫安：夠了，刑罰已經受足了，上帝不會再讓你被擄走了。她抬起頭來
  land('ember', 'seir', 'hold', { hill: 1.8, grass: 120, flowers: 0, trees: ['stump', 'acacia'] }); const edom = shades([['man', at(1.4, 2), -0.8], ['woman', at(2.2, 3.4), -1], ['man', at(3, 4.8), -0.8]], { colour: '#6c4450' }), cup = thing('wrathcup', [-1.6, -4], -0.4, { scale: 0.5, y: 2.2, hidden: true }); edom.forEach(person => person.face('up')); await arrive(CENTRE, '走到紅色的山上');
  await tell(21, 21, { '只管歡喜快樂': () => { edom.forEach(person => person.face('pray')); play('cymbal'); }, '苦杯': () => { cup.show(0.8, 'low'); cup.to(at(0.8, 1), 2, 2.4); }, '必喝醉': () => { edom.forEach(person => person.face('glum')); cup.tip(0.6, 0.8); play('thunder'); } }, { hold: 0.8 });
  const zionhill = await changeScene(() => { land('dusk', 'moriah', 'still', { hill: 1.2, grass: 420, flowers: 0.2, trees: ['olive', 'olive'] }); const zion = role('哀歌的婦人', [-0.9, -0.8], { pose: 'sit', label: '錫安' }); standBy(CENTRE); return { zion }; });
  await tell(22, 22, { '受足了': () => { zionhill.zion.named(2.2); heaven(zionhill.zion.p.x, { rest: 0.6 }).pulse(2.6); zionhill.zion.face('up'); setMood('strings'); play('light'); }, '再被擄去': () => { heart(zionhill.zion, { power: 0.9 }).beat(); play('heart'); play('harp'); }, '顯露你的罪惡': () => { play('breath'); skyTo('gold', 5); letterWall(4); } }, { endHold: 7.4 }); await close(2);
}

export const SCENES = [theGoldHasLostItsShine, noOneBreaksBread, facesNoOneKnew, theFoundationsBurned, watchingForHelp, yourPunishmentIsAccomplished];
