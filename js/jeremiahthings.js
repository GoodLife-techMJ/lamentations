// 耶利米書的東西：巴錄的書卷、杏樹枝、裂開的池子、麻布腰帶、窯匠的泥、瓦瓶、兩筐無花果、軛、火盆、裝契約的瓦器
import { C, E, P, PLUG, paint, rng } from './art.js';

const flat = { noInk: 1 };
const PARCHMENT = ['#a08450', '#ccb07c', '#ecd8ac', '#fcf2d4'], WOOD = ['#33211f', '#573a2c', '#80573a', '#ac7e50'], INK = ['#4c3828', '#6c5038'], GOLD = ['#7c4c10', '#b87c1c', '#e8b83c', '#fff0a0'], EMBER = ['#8c1c0c', '#e04818', '#ff9838', '#fff0a0'];
const CLAY = ['#5c3020', '#8c4c30', '#b87048', '#dc9c6c', '#f4c89c'], WETCLAY = ['#4c3c38', '#74605a', '#9c8880', '#c4b4a8', '#e0d4c8'], DARK = ['#0c0808', '#1c1412'], STONE = ['#5c5048', '#887868', '#b4a48c', '#dccfb4'], LINEN = ['#8c8068', '#bcb090', '#e4dcc0', '#fffcec'], ROT = ['#2c2420', '#4c4030', '#6c5c40', '#8c7c54'];
const IRON = ['#1c2028', '#383e4a', '#5c6474', '#949cac'], BRONZE = ['#4c2c10', '#84541c', '#c08838', '#f0c878'], WATER = ['#1c4c74', '#3080ac', '#6cbcd8', '#c8f0f8'], WINE = ['#3c0c1c', '#6c1430', '#a02848'], LEAF = ['#1c3c28', '#346038', '#5c9044', '#98c464'], STRAW = ['#6c4c1c', '#a07830', '#d0a850', '#f4dc90'];

// ── 巴錄的書卷：四欄，每欄十三行，走完一章多寫一行（36:4、36:32）。字從右邊往左邊寫 ──
export const SCROLL = { wide: 128, high: 92, total: 52, rows: 13 };
const linePlace = number => { const column = Math.floor((number - 1) / SCROLL.rows), row = (number - 1) % SCROLL.rows; return { right: 114 - column * 26, y: 12 + row * 3.1 }; };
export const lineSpot = number => { const { right, y } = linePlace(number); return { from: (right - SCROLL.wide / 2) / 16, to: (right - 21 - SCROLL.wide / 2) / 16, up: (SCROLL.high - y) / 16 }; }; // 給舞臺用：這一行的右端、左端、高度（還沒乘大小）
function baruchScroll(written, glowing) {
  const random = rng(3604), parts = [C(26, 54, 14, 89, 1.8, 2.2, WOOD), C(102, 54, 114, 89, 1.8, 2.2, WOOD), C(19, 75, 109, 75, 1.4, 1.4, WOOD), P([[10, 7], [118, 7], [118, 54], [10, 54]], PARCHMENT)];
  for (const x of [38.4, 64.4, 90.4]) parts.push(C(x, 11, x, 51, 0.4, 0.4, ['#c4a870'], flat));
  for (let number = 1; number <= SCROLL.total; number++) {
    const { right, y } = linePlace(number); let x = right; const bright = glowing === 'all' || number === written && glowing !== 'none';
    while (x > right - 21) { const long = 1.4 + random() * 3.4, end = Math.max(right - 21, x - long); if (number <= written) parts.push(C(x, y, end, y, 0.62, 0.62, bright ? ['#c06c10', '#e89020'] : INK, flat)); x = end - 1.7; }
    if (number > written) parts.push(C(right, y + 0.6, right - 21, y + 0.6, 0.3, 0.3, ['#d8c090'], flat));
  }
  for (const x of [8, 120]) parts.push(C(x, 6, x, 55, 4.4, 4.4, PARCHMENT), C(x, 1, x, 3, 1.6, 1.6, WOOD), C(x, 58, x, 60, 1.6, 1.6, WOOD), E(x, 3.4, 4, 1.4, WOOD), E(x, 57.4, 4, 1.4, WOOD));
  return paint(SCROLL.wide, SCROLL.high, parts);
}

// ── 杏樹枝（1:11）：0 還是花苞，1 開滿花 ──
function almondTwig(open) {
  const random = rng(111), parts = [C(4, 58, 40, 40, 3.4, 2.6, WOOD), C(40, 40, 82, 16, 2.6, 1.2, WOOD), C(34, 43, 50, 20, 1.8, 0.8, WOOD), C(58, 30, 84, 36, 1.6, 0.7, WOOD), C(22, 49, 24, 30, 1.5, 0.7, WOOD)], buds = [[24, 30], [28, 42], [40, 34], [46, 26], [50, 19], [54, 34], [64, 27], [70, 34], [74, 20], [83, 15], [85, 36], [18, 50]];
  for (const [x, y] of buds) { if (open) { for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283 + random(); parts.push(E(x + Math.cos(a) * 3.2, y + Math.sin(a) * 3, 2.7, 2.6, ['#d890a8', '#f4c4d0', '#ffecf0', '#ffffff'], { g: 20 })); } parts.push(E(x, y, 1.5, 1.5, ['#c03c60', '#f0b040'], { ...flat, g: 21 })); } else parts.push(E(x, y, 2.6, 3.2, ['#8c4858', '#c87c8c', '#f0b8c0'], { g: 20 })); }
  return paint(92, 64, parts);
}

// ── 池子（2:13）：0 滿的，1 裂開正在漏，2 乾了 ──
function crackedCistern(state) {
  const parts = [E(46, 34, 42, 17, STONE), E(46, 31, 35, 12.6, ['#3c342c', '#544a3e']), E(46, 34, 33, 10.4, state < 2 ? WATER : ['#5c4430', '#7c6040', '#9c7c54'], flat)]; const random = rng(213);
  if (state === 1) parts.push(E(46, 36, 20, 6, WATER, flat)); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; parts.push(E(46 + Math.cos(a) * 38.6, 32.6 + Math.sin(a) * 14.6, 8, 5, STONE, { bias: random() * 0.12, g: Math.sin(a) > 0 ? 6 : 1 })); }
  if (state) { for (const line of [[[28, 47], [32, 41], [29, 36], [34, 31]], [[62, 48], [59, 42], [63, 38], [58, 32]], [[45, 50], [47, 45], [44, 41]]]) for (let i = 0; i + 1 < line.length; i++) parts.push(C(...line[i], ...line[i + 1], 1.3, 0.8, DARK, { ...flat, g: 9 })); }
  return paint(92, 54, parts);
}

// ── 麻布腰帶（13 章）：0 新的，1 變壞了 ──
const linenBelt = old => { const ramp = old ? ROT : LINEN, parts = [P([[4, 12], [58, 8], [58, 17], [4, 21]], ramp), P([[40, 14], [49, 13], [46, 33], [38, 34]], ramp, { g: 2 }), P([[48, 13], [56, 13], [58, 30], [51, 31]], ramp, { g: 2 }), E(48, 13, 4.6, 4.4, ramp, { g: 3 })]; for (const x of [40, 43, 46, 53, 56]) parts.push(C(x, 32, x - 0.6, 37 - (old ? x % 3 : 0), 0.6, 0.5, ramp, flat)); if (old) for (const [x, y, r] of [[14, 15, 3], [26, 13, 2.2], [33, 15, 1.6], [44, 24, 2], [54, 22, 1.7], [8, 18, 1.6]]) parts.push(E(x, y, r, r * 0.8, DARK, { ...flat, g: 5 })); return paint(64, 40, parts); };

// ── 窯匠轉輪上的泥（18:3–4）：0 一團泥，1 做成了，2 做壞了，3 另外做成更好的 ──
function wheelClay(state) {
  const parts = [E(32, 58, 22, 6, STONE), C(32, 56, 32, 44, 3, 3, WOOD), E(32, 43, 17, 5, STONE)];
  if (state === 0) parts.push(E(32, 34, 12, 9, WETCLAY), E(31, 28, 6, 4, WETCLAY));
  if (state === 1) parts.push(P([[25, 42], [19, 30], [24, 18], [40, 18], [45, 30], [39, 42]], WETCLAY), E(32, 18, 8, 2.6, DARK, flat));
  if (state === 2) parts.push(P([[22, 42], [16, 34], [21, 27], [30, 30], [36, 20], [50, 24], [47, 35], [41, 42]], WETCLAY), E(43, 23, 7, 2.6, DARK, { ...flat, rot: 0.3 }), C(26, 40, 24, 32, 1, 0.8, DARK, flat), C(24, 32, 28, 29, 0.8, 0.6, DARK, flat));
  if (state === 3) parts.push(P([[26, 42], [17, 30], [18, 22], [26, 15], [26, 9], [38, 9], [38, 15], [46, 22], [47, 30], [38, 42]], CLAY), E(32, 9, 6.6, 2.2, DARK, flat), C(18.6, 26, 45.4, 26, 1.1, 1.1, ['#f4dcb4', '#fff4d8'], flat), C(20, 31, 44, 31, 0.7, 0.7, ['#f4dcb4'], flat), C(26, 12, 17, 20, 1.7, 1.4, CLAY), C(38, 12, 47, 20, 1.7, 1.4, CLAY));
  return paint(64, 66, parts);
}

// ── 瓦瓶（19 章）：0 完整，1 碎片 ──
const clayFlask = broken => broken ? paint(60, 24, [P([[4, 20], [9, 9], [20, 7], [23, 17], [14, 22]], CLAY), P([[24, 21], [28, 11], [38, 13], [40, 21]], CLAY, { bias: 0.1 }), P([[42, 20], [44, 8], [55, 12], [57, 20]], CLAY), P([[15, 5], [20, 2], [24, 5], [19, 8]], CLAY), P([[34, 8], [40, 5], [42, 9], [37, 11]], CLAY, { bias: 0.12 })]) : paint(36, 50, [P([[14, 16], [14, 5], [22, 5], [22, 16]], CLAY), E(18, 5, 6, 2.4, CLAY), E(18, 4.6, 3.6, 1.3, DARK, flat), E(18, 32, 14, 15.6, CLAY), C(5, 29, 31, 29, 0.9, 0.9, ['#5c3020'], flat), C(5, 33, 31, 33, 0.9, 0.9, ['#5c3020'], flat), C(24, 9, 30, 20, 1.6, 1.6, CLAY)]);

// ── 兩筐無花果（24 章）：0 好的，1 壞的 ──
const figBasket = bad => {
  const FIG = bad ? ['#241c1c', '#40302c', '#5c4a3c', '#70604c'] : ['#2c1440', '#542c68', '#844890', '#c08cc0'], parts = [P([[6, 28], [54, 28], [48, 48], [12, 48]], STRAW)];
  for (let row = 0; row < 3; row++) { const half = 23 - row * 2; for (let x = 30 - half + row % 2 * 4; x < 26 + half; x += 8) parts.push(C(x, 32 + row * 6, x + 4, 32 + row * 6, 1.3, 1.3, ['#8c6424', '#c49840'], flat)); }
  for (const [x, y] of [[14, 25], [23, 23], [32, 24], [41, 23], [48, 26], [19, 18], [28, 16], [37, 17], [32, 11]]) parts.push(E(x, y, 5, 5.6, FIG, { g: 3 }), C(x, y - 5, x + 0.6, y - 8, 1.6, 0.7, bad ? ROT : ['#542c68', '#6c7c40', '#98b464'], { ...flat, g: 4 }));
  if (bad) parts.push(E(24, 20, 1.4, 1.1, ['#a8a088'], { ...flat, g: 5 }), E(40, 21, 1.4, 1.1, ['#a8a088'], { ...flat, g: 5 })); else parts.push(E(8, 22, 6, 3, LEAF, { rot: 0.4, g: 5 }), E(53, 21, 6, 3, LEAF, { rot: -0.4, g: 5 }));
  return paint(62, 52, parts);
};

// ── 木軛（27、28 章）：0 完整，1 折斷 ──
const woodYoke = broken => broken ? paint(76, 34, [C(4, 24, 32, 12, 3.4, 3, WOOD), C(44, 16, 72, 27, 3, 3.4, WOOD), P([[31, 8], [37, 11], [33, 13], [38, 17], [30, 16]], ['#ac7e50', '#dcb884'], flat), P([[45, 12], [39, 14], [43, 17], [40, 21], [47, 20]], ['#ac7e50', '#dcb884'], flat), C(14, 21, 12, 32, 1.4, 1.2, WOOD), C(60, 23, 62, 33, 1.4, 1.2, WOOD)]) : paint(76, 34, [C(4, 10, 38, 7, 3.4, 3.8, WOOD), C(38, 7, 72, 10, 3.8, 3.4, WOOD), ...[14, 30, 46, 62].map(x => C(x, 9, x + (x < 38 ? -1 : 1), 28, 1.5, 1.3, WOOD)), C(13, 28, 29, 28, 1, 1, STRAW), C(47, 28, 63, 28, 1, 1, STRAW)]);

// ── 裝契約的瓦器（32:14）：0 開著，看得見書卷；1 封起來 ──
const deedJar = sealed => paint(44, 62, [P([[13, 24], [6, 36], [10, 54], [16, 59], [28, 59], [34, 54], [38, 36], [31, 24]], CLAY), P([[13, 24], [13, 18], [31, 18], [31, 24]], CLAY, { bias: 0.1 }), ...(sealed ? [E(22, 17, 11, 4, CLAY, { bias: 0.12, g: 3 }), E(22, 13, 4, 2.6, CLAY, { g: 4 }), C(9, 30, 35, 30, 1.2, 1.2, LINEN, { ...flat, g: 4 })] : [E(22, 18, 8.4, 2.8, DARK, flat), C(18, 20, 16, 5, 3, 3, PARCHMENT, { g: 0 }), C(26, 20, 28, 3, 3, 3, PARCHMENT, { g: 0 }), E(16, 4.6, 2.6, 1.4, ['#a08450', '#ccb07c'], flat), E(28, 2.8, 2.6, 1.4, ['#a08450', '#ccb07c'], flat), C(14.6, 11, 19.8, 10.4, 0.9, 0.9, ['#a82834'], flat), P([[13, 24], [13, 18.6], [31, 18.6], [31, 24]], CLAY, { bias: 0.1, g: 3 })])]);

// ── 冬天房裡的火盆（36:22）──
const brazier = lit => paint(54, 40, [C(12, 20, 8, 38, 1.6, 1.8, BRONZE), C(42, 20, 46, 38, 1.6, 1.8, BRONZE), C(27, 24, 27, 38, 1.6, 1.8, BRONZE), P([[4, 12], [50, 12], [43, 25], [11, 25]], BRONZE), E(27, 12, 23, 5, BRONZE), E(27, 12, 19.6, 3.6, DARK, flat), ...[[14, 11], [21, 10], [28, 11], [35, 10], [41, 11], [25, 13], [32, 13]].map(([x, y]) => E(x, y, 3.6, 2.4, lit ? EMBER : ['#28201e', '#40342f', '#5c4c44'], { g: 4 }))]);
const scrollStrip = () => { const random = rng(3623), parts = [P([[3, 3], [21, 2], [23, 34], [5, 35]], PARCHMENT)]; for (let row = 0; row < 8; row++) parts.push(C(7 + random() * 2, 7 + row * 3.4, 17 + random() * 3, 7 + row * 3.4, 0.6, 0.6, INK, flat)); return paint(26, 38, parts); };

// ── 籠裡滿了雀鳥（5:27）、風箱（6:29）、給天后的餅（7:18）、一包舊布（38:11）──
const birdCage = () => { const parts = [E(26, 44, 21, 5, WOOD), E(26, 42, 19, 4, STRAW, flat)]; for (const [x, y, c] of [[15, 38, 0], [25, 39, 1], [35, 37, 0], [20, 29, 1], [31, 28, 0], [26, 19, 1]]) { const ramp = c ? ['#5c4030', '#8c6848', '#c49c70'] : ['#4c5058', '#747c88', '#acb4bc']; parts.push(E(x, y, 5, 3.8, ramp, { g: 2 }), E(x + 4, y - 3, 2.4, 2.3, ramp, { g: 2 }), C(x - 4, y, x - 8, y + 1.6, 1.4, 0.7, ramp, { g: 2 }), C(x + 6, y - 3, x + 8, y - 2.4, 0.6, 0.4, ['#e8a838'], { ...flat, g: 3 })); } for (let i = 0; i < 9; i++) { const x = 6 + i * 5; parts.push(C(x, 43, 26 + (x - 26) * 0.92, 18, 0.7, 0.7, WOOD, { g: 6 }), C(26 + (x - 26) * 0.92, 18, 26, 5, 0.7, 0.7, WOOD, { g: 6 })); } parts.push(C(6, 30, 46, 30, 0.8, 0.8, WOOD, { g: 6 }), E(26, 4, 3, 2, WOOD, { g: 7 })); return paint(52, 52, parts); };
const bellows = squeezed => paint(64, 34, [P([[14, 17], [42, squeezed ? 11 : 3], [46, 17], [42, squeezed ? 23 : 31]], ['#4c2c1c', '#7c4c30', '#ac7850']), ...[22, 29, 36].map(x => C(x, 17 - (x - 14) * (squeezed ? 0.18 : 0.44), x, 17 + (x - 14) * (squeezed ? 0.18 : 0.44), 0.8, 0.8, ['#33201a'], flat)), C(42, squeezed ? 11 : 3, 60, squeezed ? 9 : 2, 1.7, 1.7, WOOD), C(42, squeezed ? 23 : 31, 60, squeezed ? 25 : 32, 1.7, 1.7, WOOD), C(14, 17, 2, 17, 2.4, 1.8, IRON)]);
const starCakes = () => { const parts = [E(32, 20, 29, 9, WOOD), E(32, 18, 26, 7, ['#80573a', '#ac7e50', '#d0a470'], flat)]; for (const [x, y] of [[17, 16], [32, 13], [47, 16], [25, 21], [40, 21]]) { const points = []; for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 - 1.57, r = k % 2 ? 2.8 : 6; points.push([x + Math.cos(a) * r, y - 2 + Math.sin(a) * r * 0.72]); } parts.push(P(points, ['#8c5820', '#c88c3c', '#ecc074', '#fce4a8'], { g: 5 })); } return paint(64, 32, parts); };
const ragBundle = () => paint(44, 30, [E(22, 20, 19, 9, ['#4c4438', '#74684c', '#a09270', '#c4b898']), E(13, 14, 8, 6, ['#54442c', '#7c6844', '#ac9468']), E(28, 12, 9, 6.4, ['#3c4854', '#5c6c7c', '#8c9cac']), P([[30, 18], [42, 22], [38, 28], [28, 26]], ['#6c3c34', '#94584c', '#bc8474']), C(6, 22, 38, 19, 1.4, 1.4, STRAW)]);

// ── 列國要喝的杯（25:15）、巴比倫的金杯（51:7）；.1 傾斜，酒流出來 ──
const wrathCup = () => paint(44, 46, [P([[5, 8], [39, 8], [32, 24], [12, 24]], GOLD), E(22, 8, 17, 4.6, GOLD), E(22, 8, 14, 3.4, WINE, flat), E(15, 7, 3, 1.6, ['#e8a0b0', '#fff0f4'], flat), E(24, 9, 2.4, 1.2, ['#e8a0b0', '#fff0f4'], flat), E(30, 7, 2.6, 1.4, ['#e8a0b0', '#fff0f4'], flat), C(22, 24, 22, 36, 3, 2.4, GOLD), E(22, 30, 5, 2.4, GOLD), E(22, 41, 13, 3.6, GOLD), E(13, 16, 1.8, 1.8, ['#a82834', '#ff8070'], flat), E(22, 17.4, 1.8, 1.8, ['#2050a0', '#80b8ff'], flat), E(31, 16, 1.8, 1.8, ['#a82834', '#ff8070'], flat)]);

// ── 像大鎚打碎磐石（23:29）：0 完整的石頭，1 碎開 ──
const hammeredRock = broken => broken ? paint(84, 44, [P([[4, 40], [8, 22], [22, 18], [28, 40]], STONE), P([[30, 40], [27, 14], [40, 8], [46, 40]], STONE, { bias: 0.08 }), P([[50, 40], [48, 20], [62, 14], [68, 40]], STONE), P([[70, 40], [70, 28], [80, 30], [81, 40]], STONE), P([[24, 8], [30, 3], [34, 8], [28, 12]], STONE), P([[52, 7], [58, 3], [60, 9]], STONE, { bias: 0.1 })]) : paint(84, 44, [P([[6, 40], [10, 18], [28, 5], [56, 6], [74, 18], [80, 40]], STONE), P([[28, 5], [56, 6], [48, 16], [30, 15]], STONE, { ...flat, bias: 0.18 })]);

// ── 攻城的土壘（6:6、32:24）、鋪砌的磚場（43:9）、拴著石頭的書卷（51:63）、蘆筆 ──
const siegeRamp = () => { const random = rng(3224), parts = [P([[4, 84], [150, 84], [150, 14], [132, 14]], ['#4c3828', '#6c5038', '#907050', '#b49470'])]; for (let i = 0; i < 46; i++) { const x = 16 + random() * 130, top = 84 - (x - 4) / 128 * 70; const y = Math.min(80, top + 5 + random() * (80 - top)); parts.push(E(x, y, 2 + random() * 3, 1.6 + random() * 1.6, random() < 0.5 ? STONE : ['#5c4430', '#7c6040', '#9c7c54'], { bias: random() * 0.1, g: 2 })); } for (let i = 0; i < 9; i++) { const x = 14 + i * 14; parts.push(C(x, 84 - (x - 4) / 128 * 70, x + 12, 84 - (x + 8) / 128 * 70, 1.8, 1.8, WOOD, { g: 4 })); } return paint(154, 88, parts); };
const pavedYard = opened => { const parts = [P([[4, 28], [18, 8], [98, 8], [112, 28]], ['#7c4c34', '#a46c48', '#cc9468', '#e8bc90'])]; for (let row = 0; row < 4; row++) for (let i = 0; i < 9; i++) { const y = 10.5 + row * 4.8, half = 40 + row * 4.4, x = 58 - half + (i + (row % 2 ? 0.5 : 0)) * half * 2 / 9; parts.push(C(x, y, x + 6.4, y, 1.5, 1.5, ['#8c5838', '#b87c50', '#dca474'], { ...flat, bias: (i * 7 + row) % 3 * 0.08 })); } if (opened) parts.push(E(58, 19, 20, 6.4, DARK, { ...flat, g: 5 }), ...[[47, 19], [57, 21], [67, 18], [60, 16]].map(([x, y]) => E(x, y, 6, 4, STONE, { g: 6 }))); return paint(116, 32, parts); };
// ── 全地的大錘（50:23）：:0 完整，:1 柄斷了、錘頭裂開 ──
const greatHammer = broken => paint(86, 78, broken ? [C(42, 40, 36, 74, 3.4, 3.6, WOOD), P([[37, 38], [47, 37], [44, 45], [41, 40], [39, 46]], ['#ac7e50', '#dcb884'], flat), P([[6, 20], [36, 14], [40, 24], [34, 32], [39, 40], [8, 44]], IRON), P([[48, 12], [80, 18], [80, 42], [46, 38], [51, 30], [45, 22]], IRON), C(11, 24, 33, 20, 0.8, 0.8, ['#c8d0dc'], flat), C(54, 18, 76, 22, 0.8, 0.8, ['#c8d0dc'], flat)] : [C(43, 36, 43, 75, 3.6, 3.8, WOOD), P([[6, 10], [80, 10], [80, 36], [6, 36]], IRON), P([[2, 7], [12, 7], [12, 39], [2, 39]], IRON), P([[74, 7], [84, 7], [84, 39], [74, 39]], IRON), C(16, 15, 70, 15, 1, 1, ['#c8d0dc'], flat), P([[38, 8], [48, 8], [48, 38], [38, 38]], BRONZE), C(40, 72, 46, 72, 2, 2, BRONZE)]);
// ── 刀劍（47:6）：:0 拔出來，:1 收進鞘裡 ──
const sheathSword = resting => paint(36, 92, [C(18, 6, 18, 18, 2.4, 2.4, WOOD), E(18, 5, 3.6, 3.2, GOLD), C(8, 20, 28, 20, 2.4, 2.4, GOLD), ...(resting ? [P([[11, 22], [25, 22], [23, 84], [18, 90], [13, 84]], ['#3c1c1c', '#6c3430', '#9c5848', '#c88868']), C(12, 32, 24, 32, 1.4, 1.4, GOLD), C(13, 70, 23, 70, 1.4, 1.4, GOLD), E(18, 87, 3.4, 3.2, GOLD)] : [P([[13, 22], [23, 22], [22, 78], [18, 90], [14, 78]], ['#5c6880', '#98a8c0', '#d8e4f4', '#ffffff']), C(18, 24, 18, 80, 0.7, 0.7, ['#7c8ca8'], flat)])]);
// ── 以攔人的弓（49:35）：:0 完整，:1 折斷 ──
const elamBow = broken => paint(72, 92, broken ? [C(24, 6, 46, 26, 1.6, 2.4, WOOD), C(46, 26, 50, 40, 2.4, 2.6, WOOD), P([[47, 39], [54, 41], [50, 47]], ['#ac7e50', '#dcb884'], flat), C(38, 56, 34, 72, 2.6, 2.2, WOOD), C(34, 72, 14, 86, 2.2, 1.4, WOOD), P([[34, 57], [42, 54], [39, 49]], ['#ac7e50', '#dcb884'], flat), C(24, 6, 18, 40, 0.5, 0.5, ['#e8e0c8'], flat), C(14, 86, 26, 60, 0.5, 0.5, ['#e8e0c8'], flat)] : [C(20, 4, 46, 22, 1.4, 2.4, WOOD), C(46, 22, 52, 46, 2.4, 3, WOOD), C(52, 46, 46, 70, 3, 2.4, WOOD), C(46, 70, 20, 88, 2.4, 1.4, WOOD), C(52, 40, 52, 52, 3.4, 3.4, GOLD), C(20, 4, 20, 88, 0.6, 0.6, ['#e8e0c8'], flat), E(20, 4, 2.4, 2, GOLD), E(20, 88, 2.4, 2, GOLD)]);
// ── 開場書名的一個點：:0 還濕的灰泥，:1 在窯裡燒過的陶 ──
const titleClay = fired => paint(18, 18, fired ? [P([[2, 3], [5, 1], [13, 1], [16, 4], [17, 12], [14, 16], [5, 17], [1, 13]], ['#7c2c14', '#c0582c', '#ec9858', '#ffd8a0']), C(5, 5, 10, 4, 0.9, 0.9, ['#fff0cc'], flat), E(12, 12, 1.4, 1, ['#a84420'], flat)] : [P([[2, 4], [6, 1], [12, 2], [16, 4], [16, 12], [13, 17], [5, 16], [1, 12]], ['#544440', '#887670', '#b4a49c', '#dcd0c8']), C(6, 5, 10, 5, 0.8, 0.8, ['#f0e8e4'], flat), C(9, 9, 12, 14, 0.6, 0.5, ['#4c3c38'], flat)]);
const stoneScroll = () => paint(46, 34, [C(6, 10, 40, 10, 5, 5, PARCHMENT), E(41, 10, 2.4, 4.6, ['#a08450', '#ccb07c']), E(24, 24, 12, 8.4, STONE), C(18, 4, 14, 30, 1.1, 1.1, STRAW, { g: 4 }), C(29, 4, 33, 30, 1.1, 1.1, STRAW, { g: 4 })]);
const reedPen = () => paint(30, 30, [C(3, 27, 24, 5, 1.2, 1.9, ['#7c5c24', '#b48c3c', '#e4c070']), C(1.6, 28.4, 4, 26, 0.6, 1, DARK, flat), E(24.6, 4.4, 2, 1.8, ['#5c4418', '#8c6c2c'], flat)]);
// ── 書卷的小圖示 ──
const scrollIcon = () => paint(64, 64, [P([[14, 14], [50, 14], [50, 50], [14, 50]], PARCHMENT), ...[20, 26, 32, 38, 44].map((y, i) => C(45, y, 19 + i % 2 * 5, y, 1, 1, i === 3 ? ['#c06c10', '#e89020'] : INK, flat)), C(11, 9, 11, 55, 5, 5, PARCHMENT), C(53, 9, 53, 55, 5, 5, PARCHMENT), E(11, 7, 4.6, 2, WOOD), E(53, 7, 4.6, 2, WOOD), E(11, 57, 4.6, 2, WOOD), E(53, 57, 4.6, 2, WOOD), C(11, 2, 11, 5, 1.8, 1.8, WOOD), C(53, 2, 53, 5, 1.8, 1.8, WOOD), C(11, 59, 11, 62, 1.8, 1.8, WOOD), C(53, 59, 53, 62, 1.8, 1.8, WOOD)]);

Object.assign(PLUG, {
  baruchscroll: (written, glowing) => baruchScroll(+written || 0, glowing),
  almondtwig: open => almondTwig(+open || 0),
  crackedcistern: state => crackedCistern(+state || 0),
  linenbelt: old => linenBelt(+old || 0),
  wheelclay: state => wheelClay(+state || 0),
  clayflask: broken => clayFlask(+broken || 0),
  figbasket: bad => figBasket(+bad || 0),
  woodyoke: broken => woodYoke(+broken || 0),
  deedjar: sealed => deedJar(+sealed || 0),
  brazier: lit => brazier(+lit || 0),
  scrollstrip: () => scrollStrip(),
  birdcage: () => birdCage(),
  bellows: squeezed => bellows(+squeezed || 0),
  starcakes: () => starCakes(),
  ragbundle: () => ragBundle(),
  wrathcup: () => wrathCup(),
  hammeredrock: broken => hammeredRock(+broken || 0),
  siegeramp: () => siegeRamp(),
  pavedyard: opened => pavedYard(+opened || 0),
  stonescroll: () => stoneScroll(),
  greathammer: broken => greatHammer(+broken || 0),
  sheathsword: resting => sheathSword(+resting || 0),
  elambow: broken => elamBow(+broken || 0),
  reedpen: () => reedPen(),
  titleclay: fired => titleClay(+fired || 0),
  scrollicon: () => scrollIcon(),
});
