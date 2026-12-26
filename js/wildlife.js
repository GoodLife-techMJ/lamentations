// 約伯記第三十九到四十一章的活物：野山羊、野牛、鴕鳥、少壯獅子、河馬、鱷魚，還有鱷魚的一整面鱗甲
import { BEAST, C, E, P, PLUG, X, paint, rng } from './art.js';

const flat = { noInk: 1 }, HIDE = { goat: ['#4c3424', '#74543a', '#a07c58', '#ccac84'], aurochs: ['#1c1418', '#34262a', '#50403e', '#7c6a62'], lion: ['#7c5020', '#b07c34', '#d8a850', '#f4d48c'], hippo: ['#3c3440', '#5c5060', '#82727c', '#ac9c9c'], belly: ['#6c5458', '#94787a', '#bc9c98', '#dcc4b8'], croc: ['#142c24', '#24483a', '#3c6c50', '#6c9c70'], plate: ['#0c1c1c', '#183430', '#2c5448', '#548868'], horn: ['#3c2c1c', '#6c5434', '#a08454', '#d4bc88'], plume: ['#14141c', '#28283a', '#44445c', '#6c6c88'], white: ['#9c9c94', '#c8c8bc', '#ecece0', '#ffffff'], leg: ['#8c6450', '#b88870', '#dcb098', '#f4d4bc'], dark: ['#140e10', '#241a1c', '#382a2c', '#544244'] };
const dot = (x, y, colour = '#17121c') => X([[x, y]], colour), walk = (ph, order) => ph + (order % 2 ? Math.PI : 0) + (order > 1 ? 0.8 : 0);
const legs = (xs, y0, y1, thick, ramp, ph, swing = 2.2) => xs.map((x, i) => { const at = walk(ph, i), fx = x + Math.sin(at) * swing, fy = y1 - Math.max(0, Math.cos(at)) * 1.3; return C(x, y0, fx, fy, thick, thick * 0.76, ramp, { bias: i % 2 ? -0.22 : 0 }); });
Object.assign(BEAST, {
  bigostrich: ph => { const lift = Math.sin(ph) * 3; return paint(54, 66, [C(22, 40, 20 + Math.sin(ph) * 6, 52, 2, 1.4, HIDE.leg), C(20 + Math.sin(ph) * 6, 52, 18 + Math.sin(ph) * 9, 63, 1.3, 1, HIDE.leg), C(27, 40, 28 - Math.sin(ph) * 6, 52, 2, 1.4, HIDE.leg, { bias: -0.2 }), C(28 - Math.sin(ph) * 6, 52, 29 - Math.sin(ph) * 9, 63, 1.3, 1, HIDE.leg, { bias: -0.2 }), E(23, 34, 15, 9.6, HIDE.plume), P([[14, 30], [2, 16 - lift], [8, 14 - lift], [20, 24]], HIDE.plume), P([[18, 28], [8, 10 - lift], [15, 9 - lift], [26, 25]], HIDE.plume, { bias: 0.1 }), ...[[2, 17], [6, 14], [9, 11], [14, 9]].map(([x, y]) => E(x, y - lift, 3, 3.4, HIDE.white)), E(8, 33, 5, 4, HIDE.white), C(35, 30, 41, 14, 2, 1.4, HIDE.leg), E(43, 11, 4, 3, HIDE.leg), P([[46, 10], [52, 12.4], [46, 13]], HIDE.horn), dot(44, 10)]); },
});
Object.assign(PLUG, {
});
