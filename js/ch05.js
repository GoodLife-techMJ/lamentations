// 耶利米哀歌第五章：自己的水；冒險的糧食；停了的跳舞；冠冕落下；求你復新
import { Actor, Beast, bg, glint, later, play, setMood, wind } from './kit.js';
import { ache, letterWall } from './lamentationsstage.js';
import { CENTRE, at, fit, folk, heart, land, pay, role, thing } from './proverbstage.js';
import { stirDust, sunrise } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { onHead } from './land.js';
import { davidsGate } from './citadel.js';
import { quake } from './battle.js';

async function wePayForOurOwnWater() {
  // 這口井本來就是他們家的，現在外邦人站在旁邊，要拿錢才可以喝水。連自己山上撿的木頭，也要用買的。孩子沒有爸爸了，媽媽好像寡婦
  village({ ...SKY.noon, place: 'judea' }, { start: CENTRE - 14, well: at(1.8, 3), mood: 'grief', spacing: 5.8 }); const guard = folk(['soldier', [2.9, 4.8], -0.8, 'iron'])[0], family = folk(['widow', [0.2, 0], -0.6, 'plum'], ['orphan', [-0.5, -1.2], -0.5, 'dim', 0.74], ['girl', [0.9, 1.1], -0.8, 'dim', 0.7]); guard.face('side', true); family.forEach(person => person.face('side')); await arrive(CENTRE, '走到井旁邊');
  await tell(1, 3, { '求你記念我們': () => { family[0].face('pray'); play('breath'); }, '歸與外邦人': () => { play('step'); const owner = shades([['man', at(-2.8, -6.4), -2.6]]); void owner; }, '無父的孤兒': () => { family[1].face('glum'); play('flute'); }, '好像寡婦': () => { family[0].face('glum'); weep(family[0], 6); } });
  await tell(4, 6, { '出錢才得水喝': () => { family[0].face('side'); pay(family[0], guard, 4); later(1, () => { const jar = thing('waterjug', [1.9, 3.2], -0.3, { scale: 0.44, y: 1.4 }); jar.to(at(0.6, 0.6), 1.2, 1.2); play('splash'); }); }, '我們的柴': () => { const wood = thing('sticks', [2.3, 4], -0.3, { scale: 0.6, hidden: true }); wood.show(0.5, 'pop'); pay(family[0], guard, 3); }, '我們的頸項上': () => { play('drum'); family.forEach(person => person.face('glum')); }, '不得歇息': () => { family.forEach(person => person.face('sit')); play('low'); }, '得糧吃飽': 'breath' }, { endHold: 3 }); await close();
}

async function weRiskedOurLivesForBread() {
  // 太陽好大，曠野裡躲著拿刀的人。他們彎著腰，很快很快地撿一點點麥子，隨時都可能要跑。風好熱，好像站在爐子前面
  land('dust', 'paran', 'war', { hill: 1, grass: 160, flowers: 0, trees: ['stump', 'acacia'] }); const grain = [[1, 1.2], [2, 3], [2.9, 4.8]].map(([phone, wide], index) => new Actor('stubble', at(phone, wide), -1.2 - index * 0.5, { scale: 0.62 })), gleaners = folk(['youth', [0.6, 0.6], -0.6, 'moss'], ['woman', [1.6, 2.4], -0.7, 'dim'], ['father', [-0.4, -1], -0.8, 'clay']); void grain; gleaners.forEach(person => person.face('dig')); await arrive(CENTRE, '走進很熱的田裡');
  await tell(7, 8, { '列祖犯罪': () => { shades([['elder', at(-2.6, -6), -3], ['elder', at(-3.4, -7.6), -3.2]], { colour: '#8c8494' }).forEach(person => later(2.4, () => person.leave(2))); play('low'); }, '擔當他們的罪孽': () => { gleaners.forEach(person => person.face('glum')); play('breath'); }, '脫離他們的手': 'wind' });
  await tell(9, 10, { '曠野的刀劍': () => { shades([['soldier', at(4, 7.4), -2.2], ['soldier', at(4.8, 9), -2.4]]); play('clang'); quake(0.1); }, '才得糧食': () => { const sheaf = thing('sheaf', [0.8, 1], -0.2, { scale: 0.4, hidden: true }); sheaf.show(0.4, 'pop'); gleaners.forEach((person, index) => { person.sp = 3; later(0.5 + index * 0.2, () => bg(walkTo(person, at(-6 + index * 0.6, -11 + index), person.p.z, true))); }); later(1, () => sheaf.hide(0.6)); play('step'); }, '黑如爐': () => { const oven = thing('oven', [1.4, 2], -0.7, { scale: 0.7, hidden: true }); oven.show(0.8, 'fire'); wind(60, 18); setMood('grief'); play('flute'); } }, { endHold: 3 }); await close();
}

async function ourDancingHasTurned() {
  // 城裡的廣場，從前有人彈琴，有人跳舞。現在門都關著，老人家不坐在城門口了。小男孩背著好重的木柴，哥哥扛著大石磨，一起跌倒了
  davidsGate({ ...SKY.bronze }, { mood: 'grief', centre: at(3.4, 6.4) }); const youth = folk(['youth', [-2.6, -6], -0.6, 'dim'])[0], boy = folk(['boy', [-3.4, -7.4], -0.4, 'dim', 0.76])[0], bench = thing('elderbench', [1.4, 2], -2, { scale: 0.7 }), mill = onHead(youth, 'millstone', { scale: 0.42 }), wood = onHead(boy, 'sticks', { scale: 0.46, dy: 1.4 }); void bench; void mill; void wood; await arrive(CENTRE, '走到城門裡的廣場');
  await tell(11, 13, { '玷污婦人': () => { setMood('silent'); play('creak'); later(0.7, () => play('thud')); skyTo('ash', 3); }, '首領的手': 'low', '老人的面': () => { const old = folk(['elder', [1.3, 1.9], -1.5, 'dim'])[0]; old.appear(0.8); old.face('bow'); play('breath'); }, '少年人扛磨石': () => { setMood('grief'); [youth, boy].forEach((person, index) => { person.sp = 1.3; bg(walkTo(person, at(0.6 - index, 0.6 - index * 1.4), person.p.z)); }); play('step'); }, '都絆跌了': () => { later(0.6, () => { [youth, boy].forEach(person => person.face('bow')); play('thud'); stirDust(youth.p.x, 26, 2); }); } });
  await tell(14, 15, { '在城門口斷絕': 'wind', '不再作樂': () => { const harp = thing('lyre', [2.4, 4], -0.5, { scale: 0.6 }); harp.tip(-0.5, 0.8); play('harp'); later(1.2, () => play('thud')); }, '變為悲哀': () => { const dancers = folk(['dancer', [1.6, 2.6], -0.6, 'rose'], ['maid', [3.2, 5.4], -0.7, 'sun']); dancers.forEach(person => { person.appear(0.6); person.face('pray'); later(1.8, () => { person.garb = 'sack'; person.face('glum'); }); }); play('flute'); setMood('silent'); } }, { endHold: 3.2 }); await close();
}

async function theCrownHasFallen() {
  // 一頂金色的冠冕，從頭上掉下來，滾到草裡面。錫安山上靜悄悄的，一個人也沒有，只有狐狸在石頭中間走來走去
  land('ember', 'moriah', 'grief', { hill: 1.6, grass: 520, flowers: 0, trees: ['stump', 'olive'] }); const ruins = [[2.8, 5, -3, 0.5], [-2.4, -5.6, -3.4, 0.44]].map(([phone, wide, z, size]) => thing('leaningwall', [phone, wide], z, { scale: size * fit(0.86, 1) })), crown = thing('crown', [0.9, 1.2], -0.3, { scale: 0.66, y: 6 }), mourner = role('哀歌的婦人', [-0.2, -0.4], { pose: 'side', label: '錫安' }); void ruins; await arrive(CENTRE, '走上錫安山');
  await tell(16, 17, { '冠冕': () => { crown.to(crown.p.x, 0.85, 0.9); crown.tip(-1.1, 1); later(0.9, () => { play('clang'); glint(crown.p.x, 1.1, 0, '#ffe48c', 24); }); }, '我們有禍了': () => { mourner.face('bow'); play('low'); }, '心裡發昏': () => { ache(mourner); }, '眼睛昏花': () => { weep(mourner, 7); play('flute'); } });
  await tell(18, 18, { '錫安山荒涼': () => { setMood('silent'); play('wind'); wind(40, 18); }, '行在其上': () => { const foxes = [[7, 13, -1.6, 1.8, 2.8], [-7, -14, -2.6, -2.2, -5]].map(([phone, wide, z, p2, w2], index) => { const fox = new Beast('fox', at(phone, wide), z, { s: 0.7, flip: !index }); fox.sp = 1.5; fox.rest = true; bg(fox.go(at(p2, w2), z)); return fox; }); void foxes; skyTo('dusk', 4); play('breath'); } }, { endHold: 3.4 }); await close();
}

async function renewOurDays() {
  // 天還沒有亮。大家跪在那面還沒有砌好的牆前面，說：上帝啊，祢的寶座一直都在。求祢叫我們回來，我們就回來。歪歪的石頭，一塊一塊排整齊了。他們問了最後一個問題，然後抬起頭，等天亮
  land('night', 'salem', 'silent', { hill: 0.5, grass: 420, flowers: 0.3, trees: ['olive', 'olive'], stars: 1.8 }); const crowd = folk(['widow', [-0.9, -0.9], -0.6, 'plum'], ['father', [-1.7, -2.1], -0.9, 'ochre'], ['orphan', [-0.3, 0], -0.5, 'sky', 0.74], ['elder', [-2.4, -3.2], -1.2, 'wool'], ['maid', [-1.3, -1.5], -1.4, 'rose']), poet = role('耶利米', [0.2, 0.9], { pose: 'side', z: -0.9 }); crowd.forEach(person => person.face('side')); let wall; await arrive(CENTRE, '走到大家中間');
  await tell(19, 20, { '你存到永遠': () => { poet.face('up'); glint(CENTRE, fit(9, 6.4), -8, '#fff4d0', 90); play('star'); }, '你的寶座': () => { crowd.forEach(person => person.face('up')); heaven(at(2.4, 4.8), { rest: 0.4, width: 1.1, z: -6 }).pulse(2); play('light'); }, '永遠忘記我們': () => { wall = letterWall(5); }, '許久離棄我們': () => { crowd.forEach(person => person.face('glum')); play('flute'); } }, { hold: 1.6 });
  await tell(21, 21, { '向你回轉': () => { crowd.forEach((person, index) => later(index * 0.15, () => person.face('pray'))); poet.face('pray'); setMood('strings'); play('breath'); }, '便得回轉': 'harp', '求你復新': () => { wall?.straighten(2.4); skyTo('dawn', 9); }, '像古時一樣': () => { crowd.forEach(person => heart(person, { power: 0.7 })); play('heart'); } }, { hold: 1.8 });
  await tell(22, 22, { '全然棄絕': () => { setMood('silent'); crowd.forEach(person => person.face('glum')); play('low'); }, '大發烈怒': () => { later(1.6, () => { [poet, ...crowd].forEach((person, index) => later(index * 0.2, () => person.face('up'))); setMood('strings'); sunrise(8); play('light'); }); } }, { endHold: 9 }); await close(2.4);
}

export const SCENES = [wePayForOurOwnWater, weRiskedOurLivesForBread, ourDancingHasTurned, theCrownHasFallen, renewOurDays];
