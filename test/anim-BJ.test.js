// anim-BJ.test.js — 🎬 BJ 不等式的解：從圖上讀出每條線的起點、方向、空心實心，換回「哪些數是解」，再跟中文說法一個一個比（node 測試/anim-BJ.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BJ.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BJ:', m); } };
const C = A.h.C, k = S.key, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h), has = (s, ...x) => x.every(y => s.includes(y)), near = (a, b, e = 0.11) => Math.abs(a - b) < e;
// 圖上的解：粗 12 的線＋半徑 14 的端點 → { x, y, d 方向, open }
const rays = s => [...s.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="[\d.-]+" stroke="[^"]*" stroke-width="12"[^>]*\/>.*?<circle cx="([\d.-]+)" cy="([\d.-]+)" r="14" fill="([^"]*)"/g)].map(m => ({ x: +m[4], y: +m[5], len: Math.abs(m[3] - m[1]), d: Math.sign(m[3] - m[1]), open: m[6] === C.paper, same: near(+m[1], +m[4]) && near(+m[2], +m[5]) }));
const inRay = (r, n, at) => r.d > 0 ? (r.open ? n > at : n >= at) : (r.open ? n < at : n <= at);
// 中文說法的意思，用整數（10 倍）比，另外寫一次
const SAY = { 以上: (n, a) => !(n < a), 至少: (n, a) => !(n < a), 不超過: (n, a) => !(n > a), 超過: (n, a) => n > a, 未滿: (n, a) => n < a };
const SYM = { '≥': (n, a) => n > a || n === a, '≤': (n, a) => n < a || n === a, '＞': (n, a) => n > a, '＜': (n, a) => n < a };
const agree = (f, g, a) => { for (let n = a * 10 - 300; n <= a * 10 + 300; n++) if (f(n, a * 10) !== g(n, a * 10)) return false; return true; };

const X = n => k.ax[0] + (n - k.ax[3]) * (k.ax[1] - k.ax[0]) / (k.ax[4] - k.ax[3]);
{ const a = rays(draw(2)), b = rays(draw(3)), c = rays(draw(4)), at = r => near(r.x, X(110)) && r.same;
  ok(a.length === 1 && at(a[0]) && agree((n, m) => inRay(a[0], n, m), SAY.以上, 110) && has(t[1], 'h≥110', '實心點', '往右') && has(draw(2), '>h≥110<'), '第 2 步：實心往右＝110 以上');
  ok(b.length === 1 && at(b[0]) && agree((n, m) => inRay(b[0], n, m), SAY.未滿, 110) && has(t[2], 'h＜110', '空心點', '往左') && has(draw(3), '>h＜110<'), '第 3 步：空心往左＝未滿 110');
  ok(c.length === 2 && c.every(at) && near(c[0].y, c[1].y) && near(c[0].x - c[0].len, 50, 20) && c[1].x + c[1].len > 580, '第 4 步：兩條在同一條數線上，左右都到底');
  let bad = 0; for (let n = 950; n <= 1250; n++) if (c.filter(r => inRay(r, n, 1100)).length !== 1) bad++;
  ok(!bad && c[1].open === false, '每個身高剛好在一條上，實心疊在上面'); }
// 三個人的高：頭頂到腳照比例，誰碰得到 110 的線
{ const s = draw(1), top = [...s.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)].map(m => [+m[1], m[2] - m[3]]), line = +/y1="([\d.]+)" x2="590"[^>]*stroke-dasharray/.exec(s)[1];
  ok(top.length === 3 && top.every((q, i) => near(q[0], X(k.kid[i])) && near((340 - q[1]) / (340 - line), k.kid[i] / 110, 0.002)) && k.kid.map(n => n >= 110).join() === 'false,true,true' && (draw(2).match(/>✓</g) || []).length === 2, '身高照比例，2 個可以坐'); }
// 四種說法
{ const r = rays(draw(5)); ok(r.length === 4 && r.every(q => q.same && near(q.x, 464)), '四條，都從 5 開始');
  k.row.forEach(([say, sym], i) => { const [w, n] = say.split(' '); ok(+n === 5 && agree(SAY[w], SYM[sym[1]], 5) && agree(SAY[w], (a, b) => inRay(r[i], a, b), 5) && has(draw(5), `>${say}<`, `>${sym}<`) && has(t[4], w + '是 ' + sym[1]), say + ' ↔ ' + sym); }); }
// 錯法：x＜5 剛好漏掉 5 一個
{ const miss = []; for (let n = 0; n <= 80; n++) if (SAY.不超過(n, 50) !== SYM['＜'](n, 50)) miss.push(n / 10); ok(miss.join() === '5' && has(t[5], 'x＜5', '漏掉 5', 'x≤5'), '只差 5：' + miss);
  const s = draw(6), r = rays(s), ball = /<circle cx="([\d.]+)" cy="([\d.]+)" r="11"/.exec(s); ok(r.length === 2 && r[0].d < 0 && r[0].open && r[1].d < 0 && near(+ball[1], r[1].x) && near(+ball[2], r[1].y), '5 掉下來補滿下面那條'); }
// 放大
{ const s = draw(7), r = rays(s), dots = [...s.matchAll(/<circle cx="([\d.]+)" cy="300" r="8"/g)].map(m => Math.round((3 + (m[1] - 60) / 520 * 0.2) * 100) / 100); ok(dots.join() === '3.1,3.01' && dots.every(n => n > 3 && n < 4) && has(t[6], '3.1', '3.01', '從 4 開始') && r.length === 2 && r.every(q => q.open && q.d > 0) && (s.match(/y1="292"/g) || []).length === 21, '3.1、3.01 的位置：' + dots); }

// 每一步停下來時，圖上的算式和結論字要一字不差（同一行分色的算式先接起來；純數字另外驗）
const lines = s => [...s.replace(/<\/text><\/g><g><text [^>]*>/g, '').matchAll(/<text [^>]*>([^<]*)</g)].map(m => m[1]).filter(x => /[＜＞≤≥＝✓✗\u4e00-\u9fff]/.test(x)).join('｜');
const SAYS = [
  '身高 110 以上才能坐｜100 公分｜110 公分｜120 公分',
  'h≥110｜✗｜✓｜✓｜實心：包含 110',
  'h＜110｜要大人陪｜空心：不包含 110',
  'h＜110｜h≥110｜110 只算在一邊',
  '至少 5｜x≥5｜不超過 5｜x≤5｜超過 5｜x＞5｜未滿 5｜x＜5',
  'x＜5｜✗｜5 漏掉了｜✓ x≤5｜5 沒有超過 5，要算進去',
  'x＞3｜都是解 ✓｜從 4 開始 ✗'
], NUMS = ['', '', '', '', '', '', '3.1,3.01'];
SAYS.forEach((w, i) => { const s = draw(i + 1), m = [...s.matchAll(/font-size="38"[^>]*>(−?[\d.]*x?)</g)].map(x => x[1]).join(); ok(lines(s) === w && m === NUMS[i], `第 ${i + 1} 步圖上的字：${lines(s)}（${m}）`); });
ok(SAYS.length === S.steps.length, '每一步都有驗');
// 練習
[S.prac[0], S.prac[2]].forEach(P => { const { n, say } = P.calc, good = P.opts.filter(o => agree(SAY[say], SYM[o[1]], n)); ok(P.q.includes(say + ' ' + n) && good.length === 1 && good[0] === P.opts[P.ans] && P.opts.every(o => o === good[0] || P.why.includes(o)) && P.opts.every(o => o.endsWith(String(n))), '練習：' + good); });
{ const P = S.prac[1], n = P.calc.n, f = o => ({ d: o.includes('往右') ? 1 : -1, open: o.includes('空心') }), good = P.opts.filter(o => agree(SYM['≥'], (a, b) => inRay(f(o), a, b), n)); ok(good.length === 1 && good[0] === P.opts[P.ans] && P.q.includes('x≥−2') && P.opts.every(o => o.startsWith('−2')), '練習 2：' + good); }
ok(new Set(S.prac.map(P => P.ans)).size === 3, '正解位置不一樣');
console.log(`anim-BJ: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
