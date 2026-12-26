// 耶利米哀歌第三章：黑暗裡的路；當作箭靶子；每早晨；靜默等候；至高者面前；舉手禱告；眼淚如河；不要懼怕；為我伸冤
import { Actor, R, bg, glint, later, lerp, onUpdate, petals, play, setMood, tween } from './kit.js';
import { ache, arrowsInto, burntZion, letterWall, tearRiver } from './lamentationsstage.js';
import { muddyPit, prowler } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, heart, land, pay, role, sparks, thing, words } from './proverbstage.js';
import { stirDust, sunrise, way } from './psalmland.js';
import { birdFlight, shades, skyTo, tears } from './psalmthings.js';
import { glide } from './psalmseasons.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { openGround, rainfall } from './kingdom.js';
import { cedarHall, ephraimForest } from './citadel.js';
import { quake } from './battle.js';

async function aRoadWithoutLight() {
  // 好黑、好黑的路，手伸出去都看不見。路彎來彎去，前面被大石頭擋住，旁邊是刺，腳上還有鍊子。他大聲喊，可是好像沒有人聽見
  openGround({ ...SKY.deepnight, place: 'mizpah', stars: 0, hemiI: 0.42, keyI: 0.34 }, { mood: 'grief', hill: 1.8, grass: 100, flowers: 0, sun: null, trees: [[-10, -6, 'stump'], [29, -6, 'stump']] }); const path = way(t => [lerp(at(-4.6, -11), at(4.4, 8.6), t), 0.5 - t * 4 + Math.sin(t * 11) * 0.8], { wide: 1, colour: '#5c5468' }), poet = role('耶利米', [-0.2, -1], { pose: 'side' }), hedges = [[1.8, 2.6, -0.9], [-1.8, -4.6, -1.8]].map(([phone, wide, z]) => thing('thornhedge', [phone, wide], z, { scale: fit(0.42, 0.56), hidden: true })), rocks = [[2.9, 5, -1.4], [3.9, 6.8, -1.8], [3.4, 5.9, -0.8]].map(([phone, wide, z]) => thing('boulder', [phone, wide], z, { scale: fit(0.44, 0.6), hidden: true })); void path; await arrive(CENTRE, '走進沒有光的路');
  await tell(1, 3, { '困苦的人': () => { play('low'); }, '行在黑暗中': () => { poet.sp = 0.8; bg(walkTo(poet, at(0.8, 1), -0.7)); play('step'); }, '不行在光明裡': () => { setMood('silent'); play('breath'); }, '反手攻擊我': () => { quake(0.14); play('thud'); poet.face('glum'); } });
  await tell(4, 6, { '皮肉枯乾': 'breath', '我的骨頭': 'crack', '苦楚': () => { setMood('grief'); play('flute'); }, '幽暗之處': () => { play('low'); poet.face('sit'); } });
  await tell(7, 9, { '用籬笆圍住我': () => { hedges.forEach((hedge, index) => later(index * 0.4, () => hedge.show(0.9, 'creak'))); }, '銅鍊沉重': () => { const chain = thing('fetters', [0.8, 1], -0.2, { scale: 0.5 }); void chain; play('clang'); }, '哀號求救': () => { poet.face('up'); words(poet, [poet.p.x, 5.4, -1], 'many', { count: 24 }); play('breath'); }, '擋住我的道': () => { rocks.forEach((rock, index) => later(index * 0.4, () => { rock.show(0.6, 'thud'); quake(0.1); })); }, '路彎曲': () => { poet.face('glum'); weep(poet, 6); play('flute'); } }, { endHold: 2.8 }); await close();
}

async function hisTarget() {
  // 樹林裡有兩隻亮亮的眼睛，是熊；草叢裡趴著一隻獅子。箭一支一支飛過來，都射在同一個地方。他說：我就是那個靶子。我一點力氣也沒有了
  ephraimForest({}, { mood: 'war' }); const poet = role('耶利米', [-0.2, -0.6], { pose: 'side' }), target = thing('archerytarget', [2.4, 4.2], -0.9, { scale: fit(0.8, 0.96) }); await arrive(CENTRE, '走進暗暗的樹林');
  await tell(10, 11, { '如熊埋伏': () => { prowler('bear', [7, 13], [4, 7], { z: -3, seconds: 3.4, s: 0.9 }); }, '如獅子': () => { prowler('lion', [-7, -14], [-3.6, -7.4], { z: -3.4, seconds: 3.4, s: 0.9 }); }, '轉離正路': () => { poet.face('side', true); play('step'); }, '使我淒涼': () => { poet.face('glum'); play('wind'); } });
  await tell(12, 13, { '張弓': 'creak', '箭靶子': () => { arrowsInto(target, 5, { from: [-6, -12], high: fit(1.8, 2.1), z: -0.7 }); }, '射入我的肺腑': () => { ache(poet); poet.face('bow'); } });
  await tell(14, 16, { '眾民的笑話': () => { shades([['man', at(3.6, 6.6), -2], ['man', at(4.4, 8), -2.2], ['woman', at(-2.6, -6), -2.4]]); play('low'); }, '飽用茵蔯': () => { const cup = thing('handbowl', [0.5, 0.4], -0.2, { scale: 0.4, y: 1.2, hidden: true }); cup.show(0.5, 'pop'); later(1, () => cup.tip(0.5, 0.6)); later(3, () => cup.hide(0.8)); }, '沙石': 'crack', '用灰塵': () => { stirDust(poet.p.x, 40, 3); play('wind'); } });
  await tell(17, 18, { '遠離平安': () => { setMood('silent'); play('breath'); }, '力量衰敗': () => { poet.face('sit'); play('low'); }, '毫無指望': () => { skyTo('deepnight', 4, { stars: 0 }); weep(poet, 8); setMood('grief'); play('flute'); } }, { endHold: 3.2 }); await close();
}

async function newEveryMorning() {
  // 天還沒有亮，他坐在山上，心裡又苦又悶。忽然，他想起一件事。東邊的天空慢慢變亮，草上的露水一顆一顆發光，連石頭縫裡也開了小花。每一天早上，都是新的
  land('deepnight', 'judea', 'silent', { hill: 0.8, grass: 620, flowers: 0.5, trees: ['olive', 'fig'], stars: 1.2 }); const city = burntZion([2.4, 4.8], -9, { smoke: 1, tint: '#8c88b0' }), poet = role('耶利米', [0.3, 0.2], { pose: 'sit' }), sprouts = [[1.2, 1.6], [2.2, 3.4], [-1, -2.6], [3.2, 5.2]].map((spot, index) => thing('fieldflower:' + [1, 1, 0, 1][index], spot, -0.4 - index % 2 * 0.6, { scale: 0.62, hidden: true })), dew = { k: 0 };
  onUpdate(dt => { for (let n = 34 * dew.k * dt; n > 0; n--) if (R() < n) sparks().emit({ x: CENTRE + (R() - 0.5) * fit(9, 20), y: 0.9 + R() * 0.3, z: -2.6 + R() * 3.4, vx: 0, vy: 0.05, life: 1.1, size: 0.05 + R() * 0.04, color: ['#fff4c0', '#c8f0ff', '#ffffff'][R() * 3 | 0], bright: 2 }); }); await arrive(CENTRE, '走到天亮以前的山上');
  await tell(19, 20, { '求你記念我': () => { poet.face('pray'); play('breath'); }, '苦膽': 'low', '裡面憂悶': () => { poet.face('glum'); play('flute'); } }, { hold: 1 });
  await tell(21, 23, { '我想起這事': () => { poet.face('side'); play('star'); }, '心裡就有指望': () => { heart(poet, { power: 1 }).beat(); play('heart'); skyTo('dawn', 7); setMood('strings'); }, '諸般的慈愛': () => { sunrise(9); city.dawn(6); play('light'); }, '不致斷絕': () => { bg(tween(3, t => { dew.k = t; })); play('chime'); }, '每早晨': () => { poet.face('up'); [0, 1, 2].forEach(index => later(index * 0.4, () => birdFlight([at(-6, -12), 5 + index * 0.6, -4], [at(7, 14), 8 + index * 0.5, -8], { seconds: 6, scale: 0.7 }))); play('bird'); }, '這都是新的': () => { sprouts.forEach((flower, index) => later(index * 0.35, () => flower.show(0.8, 'pop'))); skyTo('gold', 5); }, '極其廣大': () => { petals(24, CENTRE, 14, ['#fff8d8', '#ffe8a8', '#f8f0c8']); play('harp'); play('light'); } }, { hold: 1.4, endHold: 1.6 });
  await tell(24, 24, { '是我的分': () => { poet.face('down'); play('chime'); }, '我要仰望他': () => { poet.face('up'); heaven(poet.p.x, { rest: 0.5 }).pulse(2.2); play('light'); } }, { endHold: 4 }); await close();
}

async function waitInSilence() {
  // 早上的橄欖園好安靜。一個年輕人把木軛放在旁邊，自己坐著，不說話，只是等。等一等，風就停了；再等一等，光就照到他的臉上
  land('morning', 'carmel', 'still', { hill: 0.7, grass: 520, flowers: 0.3, trees: ['olive', 'olive', 'fig'] }); [[1.9, 3.6, -2.4], [-2.6, -6, -2.8], [3.9, 7.4, -3.2]].forEach(([phone, wide, z], index) => new Actor('tree:olive:' + (1 + index), at(phone, wide), z, { scale: fit(0.8, 1), sway: 0.012 })); const youth = folk(['youth', [0.7, 0.7], -0.6, 'moss'])[0], yoke = thing('woodyoke:0', [2.1, 3], -0.7, { scale: 0.5 }); youth.face('side'); await arrive(CENTRE, '走進安靜的橄欖園');
  await tell(25, 27, { '等候耶和華': () => { youth.face('pray'); play('harp'); }, '靜默等候': () => { setMood('rest'); play('breath'); }, '幼年負軛': () => { glint(yoke.p.x, 1.2, -0.4, '#ffe2a0', 16); youth.face('side'); play('step'); } });
  await tell(28, 30, { '獨坐無言': () => { youth.face('sit'); setMood('silent'); play('wind'); }, '口貼塵埃': () => { youth.face('bow'); play('low'); }, '或者有指望': () => { glint(youth.p.x, 0.9, 0, '#fff4c0', 16); play('star'); }, '滿受凌辱': 'breath' });
  await tell(31, 33, { '不永遠丟棄人': () => { setMood('strings'); heaven(youth.p.x, { rest: 0.55 }).pulse(2.4); youth.face('up'); play('light'); }, '發憐憫': () => { petals(26, CENTRE, 12, ['#fffbe8', '#f0f4d0', '#d8e8b0']); play('harp'); }, '並不甘心': () => { heart(youth, { power: 0.9 }).beat(); youth.face('down'); play('heart'); } }, { endHold: 3.2 }); await close();
}

async function beforeTheMostHigh() {
  // 審判的大廳裡，有錢的人偷偷把手壓在天平上。被鍊子綁著的人趴在地上，沒有人幫他說話。這些事，上帝都看見，也都不喜歡
  cedarHall({ dim: false, mood: 'hold', throne: false }); const scale = thing('silverscale', [1.6, 2.4], -1, { scale: fit(0.9, 1.1) }), judge = folk(['judge', [2.7, 4.4], -1.4, 'plum'])[0], rich = folk(['wealthy', [0.8, 1], -1.3, 'purple'])[0], prisoner = folk(['man', [-0.6, -1.4], -0.5, 'dim'])[0], chain = thing('fetters', [-0.4, -1], -0.2, { scale: 0.46 }); void chain; judge.face('down'); rich.face('side'); prisoner.face('bow'); await arrive(CENTRE, '走進審判的大廳');
  await tell(34, 36, { '被囚的': () => { play('clang'); prisoner.face('glum'); }, '在至高者面前': () => { glint(CENTRE, 6, -2, '#fff0c0', 20); play('star'); }, '顛倒是非': () => { scale.tip(0.2, 0.8); pay(rich, judge, 5); judge.face('up'); play('creak'); }, '主看不上的': () => { heaven(scale.p.x, { rest: 0.6 }).pulse(2.6); quake(0.14); play('thunder'); scale.tip(0, 0.4); rich.face('glum'); judge.face('glum'); } });
  await tell(37, 39, { '說成就成': () => { setMood('still'); play('light'); }, '至高者的口': 'chime', '為何發怨言呢': () => { prisoner.face('up'); play('breath'); } }, { endHold: 3 }); await close();
}

async function weLiftUpOurHands() {
  // 黃昏的山坡上，大家一個一個跪下來，先看看自己哪裡做錯了，再把手舉高。天上的雲好厚，禱告好像飛不過去
  land('dusk', 'shechem', 'still', { hill: 1.3, grass: 420, flowers: 0.1, trees: ['oak', 'olive', 'oak'] }); const crowd = folk(['father', [0.4, 0.2], -0.6, 'ochre'], ['mother', [1.3, 1.6], -0.8, 'teal'], ['elder', [2.2, 3.1], -0.6, 'wool'], ['youth', [-0.5, -1.4], -0.9, 'moss'], ['widow', [3.1, 4.7], -0.9, 'plum'], ['girl', [1.8, 2.4], -0.3, 'sun', 0.7]); crowd.forEach(person => person.face('side')); const clouds = [[-1.2, -3, 7.4], [2.6, 4.6, 7.8], [0.8, 1, 8.3]].map(([phone, wide, high], index) => thing('stormcloud', [phone, wide], -5 + index * 0.2, { scale: fit(0.62, 0.86), y: high + fit(0.6, -0.6), hidden: true })); await arrive(CENTRE, '走到大家跪著的山坡');
  await tell(40, 41, { '考察自己的行為': () => { crowd.forEach((person, index) => later(index * 0.2, () => person.face('glum'))); play('breath'); }, '再歸向耶和華': () => { crowd.forEach((person, index) => later(index * 0.2, () => person.face('up'))); play('harp'); }, '舉手禱告': () => { crowd.forEach((person, index) => later(index * 0.16, () => { person.face('pray'); words(person, [person.p.x, 6, -1.6], 'good', { count: 10 }); })); play('light'); } });
  await tell(42, 44, { '你並不赦免': 'low', '追趕我們': 'rumble', '以黑雲遮蔽自己': () => { clouds.forEach((cloud, index) => later(index * 0.4, () => cloud.show(1.4, 'low'))); skyTo('storm', 4); play('thunder'); }, '不得透入': () => { crowd.slice(0, 4).forEach(person => words(person, [person.p.x, 5.4, -2], 'many', { count: 8 })); later(1.4, () => crowd.forEach(person => person.face('glum'))); } });
  await tell(45, 47, { '污穢和渣滓': 'breath', '大大張口': () => { shades([['soldier', at(4.4, 8), -2.4], ['soldier', at(-2.8, -7), -2.4]]); play('roar'); }, '恐懼和陷坑': () => { quake(0.18); play('drum'); }, '都臨近我們': () => { setMood('grief'); crowd.forEach(person => person.face('bow')); play('flute'); } }, { endHold: 3 }); await close();
}

async function riversOfTears() {
  // 下雨了。他的眼淚流個不停，好像變成一條河，流過整個山谷。他說：我要一直哭、一直等，等到上帝從天上看下來
  land('storm', 'jordan', 'rain', { hill: 1.4, grass: 420, flowers: 0, trees: ['willow', 'willow'] }); const rain = rainfall(), poet = role('耶利米', [1.4, 2.4], { pose: 'glum' }), river = tearRiver(poet, { reach: fit(7, 15), wide: fit(1, 1.5), depth: 2.2 }); rain.fall(0.34, 1); await arrive(CENTRE, '走進下雨的山谷');
  await tell(48, 49, { '下流如河': () => { weep(poet, 20); tears(poet, 22, 18); river.flow(5); }, '總不止息': () => { poet.face('sit'); play('flute'); } });
  await tell(50, 51, { '直等耶和華垂顧': () => { poet.face('up'); setMood('strings'); bg(rain.fall(0.08, 5)); play('breath'); }, '從天觀看': () => { skyTo('mist', 5); heaven(poet.p.x + 0.4, { rest: 0.7, width: 0.7 }).pulse(2.6); bg(river.lit(1, 4)); play('light'); }, '傷痛': () => { ache(poet); } }, { endHold: 3.4 }); await close();
}

async function doNotFear() {
  // 他被丟進一個很深的坑，上面蓋了一塊大石頭，水慢慢淹上來。他在最底下喊上帝的名字。上帝靠過來，只說了四個字：不要懼怕
  const shaft = muddyPit({ mood: 'grief', light: 1 }), poet = role('耶利米', [0.6, 1], { pose: 'glum', z: -0.4 }), level = { y: fit(1.2, 1.4) }, stone = thing('boulder', [0.6, 1], -1.2, { scale: fit(0.5, 0.62), y: 11 }), water = { k: 0 };
  onUpdate(dt => { poet.p.y = level.y; for (let n = 40 * water.k * dt; n > 0; n--) if (R() < n) sparks().emit({ x: poet.p.x + (R() - 0.5) * fit(4, 6), y: 0.9 + water.k * 0.7, z: 0.1 + R() * 0.5, vx: (R() - 0.5) * 0.5, vy: 0.2, life: 0.9, size: 0.07, color: ['#5c98c8', '#9cd4f0', '#e0f6ff'][R() * 3 | 0], bright: 1.1 }); }); await arrive(CENTRE, '走到深坑的底下');
  await tell(52, 54, { '像追雀鳥': () => { glide('sparrow', [at(-3, -6), 6, -2.2], [at(3.6, 7), 3.2, -2.2], { seconds: 2.6, scale: 0.6 }); play('bird'); }, '一塊石頭': () => { stone.to(stone.p.x, fit(6.4, 5.6), 1); later(1, () => { quake(0.24); play('crash'); bg(tween(1.4, t => { shaft.k = 1 - t * 0.86; })); setMood('silent'); }); }, '流過我頭': () => { bg(tween(3, t => { water.k = t; })); play('splash'); play('bigsplash'); }, '我命斷絕了': () => { poet.face('bow'); play('low'); } });
  await tell(55, 57, { '求告你的名': () => { poet.face('pray'); words(poet, [poet.p.x, 6, -0.6], 'good', { count: 30 }); play('breath'); }, '聽見我的聲音': () => { bg(tween(2, t => { shaft.k = 0.14 + t * 0.4; })); play('star'); }, '你臨近我': () => { setMood('strings'); heaven(poet.p.x, { rest: 0.8, width: 0.6 }).pulse(2.8); bg(tween(2, t => { shaft.k = 0.54 + t * 0.9; water.k = 1 - t; })); play('light'); }, '不要懼怕': () => { poet.face('up'); stone.hide(1.6); heart(poet, { power: 1 }).beat(); play('harp'); play('heart'); } }, { endHold: 4 }); await close();
}

async function youRedeemedMyLife() {
  // 他從坑裡出來了，站在早晨的山上。嘲笑他的人還坐在那裡唱歌。他沒有自己去報仇，他把這些事，全部交給上帝。牆上多了兩排石頭，是金色的
  land('dawn', 'highland', 'psalm', { hill: 1, grass: 520, flowers: 0.4, trees: ['cedar', 'pine'] }); const poet = role('耶利米', [-0.9, -0.8], { pose: 'side' }), mockers = shades([['man', at(2.6, 4.2), -1.4], ['man', at(3.4, 5.6), -1.6], ['man', at(4.2, 7), -1.4]]); mockers.forEach(person => person.face('sit')); await arrive(CENTRE, '走到早晨的山上');
  await tell(58, 60, { '伸明了我的冤': () => { poet.face('up'); heaven(poet.p.x, { rest: 0.5 }).pulse(2.4); play('light'); }, '救贖了我的命': () => { heart(poet, { power: 1 }).beat(); play('heart'); play('harp'); }, '受的委屈': 'breath', '你都看見了': 'chime' });
  await tell(61, 63, { '辱罵我的話': () => { words(mockers[0], poet, 'harsh', { count: 16 }); play('low'); }, '所設的計謀': () => { words(mockers[1], poet, 'harsh', { count: 12 }); }, '他們坐下': () => { mockers.forEach(person => person.face('down')); play('step'); }, '以我為歌曲': 'cymbal' });
  await tell(64, 66, { '施行報應': () => { poet.face('pray'); play('breath'); }, '你的咒詛': 'thunder', '除滅他們': () => { mockers.forEach((person, index) => later(index * 0.3, () => person.leave(1.6))); skyTo('gold', 5); play('wind'); setMood('strings'); later(1.6, () => letterWall(3)); } }, { endHold: 8.6 }); await close(2);
}

export const SCENES = [aRoadWithoutLight, hisTarget, newEveryMorning, waitInSilence, beforeTheMostHigh, weLiftUpOurHands, riversOfTears, doNotFear, youRedeemedMyLife];
