// 耶利米哀歌的東西：刻著字母的石頭、一排一排疊起來的牆、燒過的錫安、箭靶子、失光的金條、陷下去的門、淚珠
import { C, E, P, PLUG, art, newCanvas, paint, rng } from './art.js';
import { LETTERS } from './psalmroads.js';

const flat = { noInk: 1 };
const LIMESTONE = ['#5c5048', '#8c7c6c', '#b8a890', '#e0d4b8'], GOLDSTONE = ['#8c5414', '#cc8c24', '#f4c44c', '#fff0a8'], CARVED = ['#3c302c', '#4c3c34'], CARVEDGOLD = ['#6c380c', '#84480c'];
const WOOD = ['#2c1c18', '#4c3428', '#74503a', '#a07850'], CHAR = ['#0c0a10', '#1c1820', '#342c34', '#54484c'], DARK = ['#08080c', '#14121a'], IRON = ['#1c2028', '#383e4a', '#5c6474', '#949cac'], STRAW = ['#6c4c1c', '#a07830', '#d0a850', '#f4dc90'], CLOTH = ['#a8a090', '#d8d0bc', '#f8f0dc'], RED = ['#7c1c18', '#b43428', '#dc5c40'];
const WALLSTONE = ['#5c505c', '#8c7c84', '#b4a09c', '#dcccb8'], HILL = ['#40382c', '#5c5038', '#786a48', '#948458'];
const SHINE = [['#7c4c10', '#b87c1c', '#f0c040', '#fff4a8'], ['#64481c', '#987030', '#c49c4c', '#e4c884'], ['#4c4030', '#746448', '#988868', '#b8ac90'], ['#38342e', '#58524a', '#787068', '#948c84']]; // 金子：從最亮到完全失光
const TEAR = ['#3c78a8', '#6cb4dc', '#b0e4f8', '#ffffff'], DEW = ['#c07818', '#f0b03c', '#ffe48c', '#ffffff'];

// ── 刻著希伯來字母的石頭。哀歌的詩一節從一個字母開始，二十二個字母，一章兩排 ──
const SIDE = 16, PER_ROW = 11, GAP = 1;
export const COURSES = { side: SIDE, perRow: PER_ROW, step: SIDE + GAP, wide: PER_ROW * (SIDE + GAP), high: 10 * (SIDE + GAP) };
const inOrder = Array.from({ length: 22 }, (_, index) => index), peFirst = inOrder.map(index => index === 15 ? 16 : index === 16 ? 15 : index); // 第二、三、四章，פ 排在 ע 的前面
// 第五章不照字母排，這是每一節真正的第一個字母
export const LETTER_ORDER = [inOrder, peFirst, peFirst, peFirst, [6, 13, 9, 12, 15, 12, 0, 15, 1, 15, 13, 20, 1, 6, 20, 13, 15, 15, 0, 11, 4, 10]];
export const stoneSpot = (chapter, number) => ({ column: number % PER_ROW, row: (chapter - 1) * 2 + Math.floor(number / PER_ROW) }); // 希伯來文從右邊開始寫；row 從最底下數上來
function letterStone(letter, gold) {
  const rows = LETTERS[letter].split('/'), left = Math.round((SIDE - rows[0].length) / 2), random = rng(letter * 7 + 5), parts = [P([[1, 0], [15, 0], [16, 1], [16, 15], [15, 16], [1, 16], [0, 15], [0, 1]], gold ? GOLDSTONE : LIMESTONE)];
  for (let i = 0; i < 3; i++) parts.push(E(2 + random() * 12, 2 + random() * 12, 1.2, 0.6, gold ? GOLDSTONE.slice(1, 3) : LIMESTONE.slice(1, 3), flat));
  rows.forEach((row, y) => { for (const run of row.matchAll(/#+/g)) { const x = left + run.index, end = x + run[0].length; parts.push(P([[x, y + 1], [end, y + 1], [end, y + 2], [x, y + 2]], gold ? CARVEDGOLD : CARVED, flat)); } }); return paint(SIDE, SIDE, parts);
}
// 前面幾章已經疊好的牆
function finishedCourses(chapters) {
  const canvas = newCanvas(COURSES.wide, COURSES.high), pen = canvas.getContext('2d');
  for (let chapter = 1; chapter <= chapters; chapter++) LETTER_ORDER[chapter - 1].forEach((letter, number) => { const { column, row } = stoneSpot(chapter, number); pen.drawImage(art(`letterstone:${letter}:${chapter === 3 ? 1 : 0}`), COURSES.wide - (column + 1) * COURSES.step, COURSES.high - (row + 1) * COURSES.step); }); return canvas;
}

// ── 燒過的錫安：山上斷掉的城牆、只剩外殼的房子、倒了一半的城樓，聖殿的地方只有兩根斷柱 ──
function burntZion() {
  const random = rng(586), parts = [], wide = 260, high = 104, slope = x => 86 - Math.exp(-(((x - 134) / 74) ** 2)) * 34;
  const outline = []; for (let x = 0; x <= wide; x += 10) outline.push([x, slope(x) + 1 + random() * 1.6]); parts.push(P([...outline, [wide, high], [0, high]], HILL));
  // 聖殿的臺子和斷柱
  parts.push(P([[108, 54], [160, 54], [163, 60], [105, 60]], WALLSTONE), P([[112, 40], [118, 39], [118.6, 54], [111.4, 54]], WALLSTONE), P([[148, 30], [151, 33], [154, 29], [154.6, 54], [147.4, 54]], WALLSTONE), P([[122, 54], [122, 45], [127, 42], [130, 48], [134, 44], [138, 50], [142, 47], [142, 54]], CHAR), C(120, 53, 134, 47, 1.4, 1.2, CHAR));
  // 只剩外殼的房子
  for (let i = 0; i < 17; i++) { const x = 34 + i * 11.6 + random() * 5, base = slope(x) + 3 + random() * 9, w = 9 + random() * 6, h = 9 + random() * 8; if (x > 102 && x < 160 && base < 62) continue; const cut = 2 + random() * 5; parts.push(P([[x - w / 2, base], [x - w / 2, base - h + cut], [x - w / 5, base - h], [x + w / 6, base - h + cut * 0.9], [x + w / 2, base - h + random() * 4], [x + w / 2, base]], random() < 0.35 ? CHAR : WALLSTONE), P([[x - 1.6, base - h * 0.62], [x + 1.4, base - h * 0.66], [x + 1.4, base - h * 0.3], [x - 1.6, base - h * 0.3]], DARK, flat)); }
  // 山腳的城牆：一段有、一段沒有
  for (const [from, to, tall] of [[14, 52, 15], [64, 92, 11], [108, 122, 6], [146, 158, 7], [172, 214, 13], [228, 248, 9]]) { const top = []; for (let x = from; x <= to; x += 4) top.push([x, 97 - tall + (x === from || x + 4 > to ? tall * 0.6 : 0) + (Math.round(x / 4) % 2 ? 2.4 : 0) + random() * 2.6]); parts.push(P([...top, [to + 1, 100], [from - 1, 100]], WALLSTONE)); for (let y = 100 - tall * 0.6; y < 98; y += 4) parts.push(C(from + 2, y, to - 2, y + 0.4, 0.4, 0.4, WALLSTONE.slice(0, 2), flat)); }
  // 倒了一半的城樓、歪掉的城門
  parts.push(P([[52, 100], [52, 68], [55, 71], [58, 65], [61, 73], [65, 78], [66, 100]], WALLSTONE), P([[56, 82], [60, 82], [60, 89], [56, 89]], DARK, flat), P([[214, 100], [214, 74], [218, 70], [222, 77], [225, 72], [228, 80], [228, 100]], WALLSTONE), P([[218, 84], [223, 84], [223, 91], [218, 91]], DARK, flat), P([[126, 100], [126, 88], [130, 84], [138, 84], [142, 88], [142, 100]], WALLSTONE), P([[129, 100], [129, 90], [132, 87.4], [136, 87.4], [139, 90], [139, 100]], DARK, flat), P([[130, 100], [133, 91], [135.6, 92], [134, 100]], WOOD));
  for (let i = 0; i < 26; i++) { const x = 8 + random() * 244; parts.push(E(x, 99 + random() * 3, 1.6 + random() * 2.6, 1.2 + random() * 1.4, random() < 0.3 ? CHAR : WALLSTONE)); } return paint(wide, high, parts);
}

// ── 門：陷在地裡的兩扇大門，門閂斷成兩截（2:9） ──
const fallenDoors = () => paint(84, 62, [P([[6, 60], [4, 20], [34, 8], [38, 60]], WOOD), P([[44, 60], [50, 14], [78, 26], [76, 60]], WOOD), ...[[10, 22, 32, 13], [9, 38, 35, 33], [9, 52, 36, 50]].map(([x1, y1, x2, y2]) => C(x1, y1, x2, y2, 1.8, 1.8, IRON)), ...[[52, 21, 75, 31], [50, 38, 75, 43], [48, 52, 75, 54]].map(([x1, y1, x2, y2]) => C(x1, y1, x2, y2, 1.8, 1.8, IRON)), C(20, 14, 22, 59, 0.5, 0.5, WOOD.slice(0, 1), flat), C(64, 20, 61, 59, 0.5, 0.5, WOOD.slice(0, 1), flat), C(14, 47, 36, 42, 2.6, 2.4, STRAW.slice(0, 3)), C(44, 45, 68, 49, 2.4, 2.6, STRAW.slice(0, 3)), P([[36, 40], [40, 39], [38, 42], [41, 44], [36, 45]], STRAW.slice(2)), E(24, 60, 20, 3, HILL), E(60, 60, 22, 3, HILL)]);

// ── 箭靶子：草紮的，一圈一圈（3:12） ──
const archeryTarget = () => paint(46, 58, [C(12, 56, 18, 22, 1.6, 1.6, WOOD), C(34, 56, 28, 22, 1.6, 1.6, WOOD), E(23, 23, 21, 21, STRAW), E(23, 23, 16, 16, CLOTH, flat), E(23, 23, 11, 11, RED, flat), E(23, 23, 6.4, 6.4, CLOTH, flat), E(23, 23, 2.8, 2.8, RED, flat), ...[20, 100, 170, 250, 320].map(angle => { const a = angle * Math.PI / 180; return C(23 + Math.cos(a) * 18, 23 + Math.sin(a) * 18, 23 + Math.cos(a) * 21, 23 + Math.sin(a) * 21, 0.7, 0.7, STRAW.slice(0, 1), flat); })]);

// ── 金條：0 很亮，3 完全失光（4:1） ──
function goldBars(dull) {
  const shade = SHINE[dull], bar = (x, y) => [P([[x + 3, y], [x + 21, y], [x + 24, y + 7], [x, y + 7]], shade), P([[x + 5, y + 1], [x + 19, y + 1], [x + 18, y + 2.6], [x + 6, y + 2.6]], [shade[3]], flat)];
  return paint(76, 32, [...bar(2, 23), ...bar(26, 23), ...bar(50, 23), ...bar(14, 14), ...bar(38, 14), ...bar(26, 5), ...(dull ? [] : [[18, 6], [60, 12], [40, 2]].flatMap(([x, y]) => [C(x - 3, y, x + 3, y, 0.5, 0.5, ['#ffffff'], flat), C(x, y - 3, x, y + 3, 0.5, 0.5, ['#ffffff'], flat)]))]);
}

// ── 冷掉的爐子和倒過來的鍋子：很久沒有東西可以煮了（4:4、4:10） ──
const coldHearth = () => paint(66, 34, [E(24, 30, 22, 4, CHAR), ...[[6, 27], [14, 30], [26, 31.4], [36, 29.6], [43, 26]].map(([x, y]) => E(x, y, 4.6, 3.4, WALLSTONE)), C(14, 26, 32, 22, 1.5, 1.2, CHAR), C(18, 22, 30, 27, 1.4, 1.1, CHAR), E(24, 25, 9, 2.4, ['#6c6868', '#94908c'], flat), P([[46, 31], [45, 22], [49, 15], [59, 15], [63, 22], [62, 31]], ['#4c2c20', '#74442c', '#a0643c']), E(54, 31, 8.6, 2, DARK), C(50, 15, 58, 15, 1, 1, ['#5c3424', '#8c5434'])]);

// ── 書名用的淚珠（0）和早晨的露水（1），圖示用的淚珠 ──
const drop = (size, dew) => { const colours = dew ? DEW : TEAR, m = size / 2; return paint(size, size, [P([[m, 0.6], [m + size * 0.2, size * 0.36], [m + size * 0.34, size * 0.6], [m + size * 0.24, size * 0.86], [m, size * 0.97], [m - size * 0.24, size * 0.86], [m - size * 0.34, size * 0.6], [m - size * 0.2, size * 0.36]], colours), E(m - size * 0.1, size * 0.62, size * 0.09, size * 0.13, ['#ffffff'], flat)]); };
const tearIcon = () => paint(48, 48, [P([[24, 1], [31, 14], [38, 25], [39, 34], [33, 43], [24, 47], [15, 43], [9, 34], [10, 25], [17, 14]], ['#2c5c94', '#4c90c4', '#8cccec', '#dcf6ff']), E(24, 34, 9, 8.4, ['#f09028', '#ffc850', '#fff0a8'], flat), P([[11, 35], [37, 35], [33, 43], [24, 46.4], [15, 43]], ['#24508c', '#34689c'], flat), ...[-60, -30, 0, 30, 60].map(angle => { const a = angle * Math.PI / 180; return C(24 + Math.sin(a) * 11, 34 - Math.cos(a) * 11, 24 + Math.sin(a) * 13.6, 34 - Math.cos(a) * 13.6, 0.9, 0.7, ['#ffd868', '#fff4b8'], flat); }), E(18, 21, 1.6, 4, ['#ffffff'], flat)]);

Object.assign(PLUG, {
  letterstone: (letter, gold) => letterStone(+letter || 0, gold === '1'), lettercourses: chapters => finishedCourses(+chapters || 0), burntzion: () => burntZion(), fallendoors: () => fallenDoors(),
  archerytarget: () => archeryTarget(), goldbars: dull => goldBars(+dull || 0), coldhearth: () => coldHearth(), titletear: dew => drop(18, dew === '1'), tearicon: () => tearIcon(),
});
