// anim-CS.test.js — 🎬 CS 尺規作圖：從圖上的弧和點量回圓規張開多少、交點一樣遠、角的兩半；練習和錯的選項重算（node 測試/anim-CS.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CS.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CS:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = (i, now) => S.draw(now == null ? A.stateAt(S, i - 1) : { p: i - 1 + now }, A.h), has = (s, ...x) => x.every(y => s.includes(y)), near = (a, b, e = 0.4) => Math.abs(a - b) <= e;   // draw(i)＝第 i 步停下來；draw(i, 0.5)＝演到一半
const D = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), same = (p, q) => D(p, q) < 0.4, ang = (v, p, q) => { const a = [p[0] - v[0], p[1] - v[1]], b = [q[0] - v[0], q[1] - v[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; };
const lines = (i, now) => [...draw(i, now).matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)].map(m => ({ p: [+m[1], +m[2]], q: [+m[3], +m[4]], c: m[5], w: +m[6] })), seg = (i, p, q) => lines(i).some(l => (same(l.p, p) && same(l.q, q)) || (same(l.p, q) && same(l.q, p)));
const polys = i => [...draw(i).matchAll(/<path d="M([\d. L-]+)Z" fill="([^"]*)"/g)].map(m => ({ ps: m[1].split('L').map(x => x.split(' ').map(Number)), c: m[2] })), dots = i => [...draw(i).matchAll(/translate\(([\d.-]+) ([\d.-]+)\) scale\([\d.]+\)"><circle cx="0" cy="0"/g)].map(m => [+m[1], +m[2]]), dot = (i, p) => dots(i).some(q => same(p, q)), word = (i, s) => (draw(i).match(new RegExp('>' + s + '</text>', 'g')) || []).length;
const arcs = (i, now) => [...draw(i, now).matchAll(/<path d="M([\d.-]+) ([\d.-]+)A([\d.]+) [\d.]+ 0 0 1 ([\d.-]+) ([\d.-]+)"/g)].map(m => ({ p: [+m[1], +m[2]], r: +m[3], q: [+m[4], +m[5]] })), u = k.u;
// 兩個圓的交點個數：沿著從 A 出發、半徑 r 的圓一度一度走，看到 B 的距離跨過 r 幾次（剛好碰到＝最近那點等於 r）
const meets = (ab, r) => { let n = 0; const d = i => Math.round((ab * ab - 2 * ab * r * Math.cos(i * Math.PI / 1800)) * 1e6); for (let i = -1800; i < 1800; i++) if ((d(i) > 0) !== (d(i + 1) > 0)) n++; return d(0) === 0 ? 1 : n; };
ok(k.ab === 8 && k.open === 5 && meets(8, 5) === 2 && meets(8, 3) === 0 && meets(8, 4) === 1 && k.short.join() === '3,4', '張開 5 交兩點、3 碰不到、4 只碰一點');
ok(D(k.A, k.B) === 8 * u && [k.C, k.D].every(p => [k.A, k.B].every(q => near(D(p, q), 5 * u, 0.01))) && D(k.C, k.D) === 6 * u, 'C、D 到 A、B 都是 5');
ok(near(ang([(k.A[0] + k.B[0]) / 2, 200], k.A, k.C), 90, 0.001) && word(5, '4') === 2 && word(5, '5') === 4 && word(4, 'AB＝8') === 1 && seg(5, k.C, k.D), '第 5 步：CD 垂直 AB、4 和 4、四段 5');
{ const a3 = arcs(3), a4 = arcs(4), on = (a, z) => near(D(a.p, z), 5 * u, 0.2) && near(D(a.q, z), 5 * u, 0.2) && a.r === 5 * u, through = (a, c, z) => ang(z, a.p, c) + ang(z, c, a.q) - ang(z, a.p, a.q) < 0.1;
  ok(a3.length === 2 && a3.every(a => on(a, k.A)), '第 3 步：A 的兩條弧'); ok(a4.length === 4 && [k.A, k.B].every(z => [k.C, k.D].every(c => a4.some(a => on(a, z) && through(a, c, z)))) && dot(4, k.C) && dot(4, k.D), '第 4 步：四條弧真的通過 C、D');
  // 圓規：兩隻腳各是一條粗黑線（線寬 15），從鉸鏈到腳尖；掃到哪裡，兩腳尖的距離和腳長都不變
  const tool = (i, now) => lines(i, now).filter(l => l.w === 15); [[3, k.A], [4, k.B]].forEach(([i, z]) => [0.1, 0.3, 0.5, 0.7, 0.85].forEach(e => { const [a, b] = tool(i, e); ok(same(a.q, z) && near(D(a.q, b.q), 5 * u, 0.3) && near(D(a.p, a.q), D(b.p, b.q), 0.3), `第 ${i} 步演到 ${e}：圓規兩腳的距離沒有變`); }));
  [[3, k.A], [4, k.B]].forEach(([i, z]) => [0.2, 0.5, 0.75].forEach(e => { const l = lines(i, e).filter(x => x.w === 5 && x.c === C.pri), b = tool(i, e)[1]; ok(l.length === 1 && same(l[0].p, z) && same(l[0].q, b.q) && near(D(l[0].p, l[0].q), 5 * u, 0.3), `第 ${i} 步演到 ${e}：虛線從針尖到筆尖，剛好 5`); }));
  ok(!draw(4, 0.86).includes('>C</text>') && !lines(4, 0.9).some(l => l.w === 15), '第 4 步：圓規退場了才標 C');
  [3, 4].forEach(i => { const b = tool(i, 0.75)[1]; ok(arcs(i, 0.75).some(a => same(a.p, b.q) || same(a.q, b.q)), `第 ${i} 步：弧畫到筆尖`); });
  [0.1, 0.3, 0.6].forEach(e => { const [a, b] = tool(2, e); ok(near(D(a.q, b.q), 240, 0.3), `第 2 步演到 ${e}：搬的時候寬度沒變`); }); [0.1, 0.65, 0.9].forEach(e => { const [a, b] = tool(1, e); ok(near(D(a.q, b.q), 150, 0.3), `第 1 步演到 ${e}：寬度沒變`); }); }
{ const r = arcs(6).map(a => a.r); ok(r.join() === '120,120,160,160' && word(6, '3') === 2 && word(6, '4') === 2 && word(6, '碰不到') === 1 && word(6, '只碰一點') === 1 && has(t[5], '張開 3', '張開 4'), '第 6 步：3、3、4、4'); const y = x => arcs(6).filter(a => a.r === x).map(a => (a.p[1] + a.q[1]) / 2); ok(y(120).every(v => v === y(120)[0]), '第 6 步：兩排'); }
{ const s = dots(2), a = arcs(2)[0]; ok(D([70, 130], [310, 130]) === a.r && seg(2, [250, 330], [490, 330]) && near(D(a.p, [250, 330]), a.r) && near(D(a.q, [250, 330]), a.r) && same(s[0], [70, 130]) && same(s[1], [310, 130]), '第 2 步：搬過去一樣長'); }
ok(near(D(k.O, k.P), D(k.O, k.Q), 1e-6) && near(D(k.P, k.R), D(k.Q, k.R), 1e-6) && near(ang(k.O, k.P, k.R), 30, 1e-6) && near(ang(k.O, k.R, k.Q), 30, 1e-6) && k.ang === 60 && word(8, '30°') === 2, '一樣的半徑：30 和 30');
ok(!near(D(k.P, k.X), D(k.Q, k.X), 5) && Math.round(ang(k.O, k.P, k.X)) === 20 && Math.round(ang(k.O, k.X, k.Q)) === 40 && word(9, '20°') === 1 && word(9, '40°') === 1, '不一樣的半徑：20 和 40');
{ const [p, q] = arcs(8).filter(a => a.r === k.rp); ok(p && q && near(D(p.p, k.P), k.rp) && near(D(q.p, k.Q), k.rp) && dot(8, k.R) && dot(9, k.X) && !dot(9, k.R), '第 8、9 步的交點'); }
// 每一步停下來：圖上所有的字照畫的順序接起來，要跟這一步該有的一模一樣
{ const want = [
    '只畫直線 寬度不變',
    'A B 寬度不變 一樣長',
    'A B AB＝8 張開 5 5',
    'A B D C AB＝8 還是 5',
    '5 5 5 5 中垂線 4 4 A B D C AB＝8',
    'A B 3 3 張開 3 碰不到 A B 4 4 張開 4 只碰一點',
    '60° 用 O 畫弧 OP＝OQ O P Q',
    '30° 30° R 半徑一樣 分成兩半 O P Q',
    '20° 40° R 半徑不一樣 ✗ R 歪一邊 O P Q',
    'A B C D C、D 到 A、B 一樣遠 O P Q R R 到 P、Q 一樣遠'
  ];
  ok(want.length === S.steps.length, '每一步都有對');
  want.forEach((w, i) => { const g = [...draw(i + 1).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' '); ok(g === w, `第 ${i + 1} 步圖上的字：${g}`); }); }
// 第 10 步：箭頭都從 C、D、R 拉到 A、B、P、Q，同一點拉出去的一樣長
{ const l = lines(10).filter(x => x.w === 7), len = l.map(x => D(x.p, x.q)); ok(l.length === 6 && near(len[0], len[1]) && near(len[2], len[3]) && near(len[4], len[5]) && same(l[0].p, l[1].p) && same(l[2].p, l[3].p) && same(l[4].p, l[5].p), '第 10 步：一樣遠'); }

const [P, Q, W] = S.prac, v = o => +/\d+/.exec(o)[0];
ok(P.q.includes('10 公分') && P.opts.every((o, i) => (meets(P.calc.ab, v(o)) === 2) === (i === P.ans)) && P.opts[P.ans] === '7 公分' && meets(10, 5) === 1, '題 1');
{ let y = 0; while (y * y + (Q.calc.ab / 2) ** 2 < Q.calc.r ** 2) y++; ok(y * y + 25 === 169 && Q.ans[0] === 2 * y && Q.ans[0] === 24 && has(Q.why, '寫 12', '寫 26', '＝144') && 2 * Q.calc.r === 26 && has(Q.q, 'AB 長 10 公分', '半徑都是 13 公分'), '題 2');
  const hf = Q.calc.ab / 2; ok(Q.calc.r + hf === 18 && Q.calc.r - hf === 8 && ![18, 8].includes(Q.ans[0]), '題 2：半徑＋一半、半徑－一半都不會剛好對'); }
ok(W.ans === 1 && W.opts[1].includes('P、Q 一樣遠') && !near(D(k.O, k.R), D(k.P, k.R), 5), '題 3：R 到頂點和到 P 本來就不一樣遠');
ok(new Set([P.ans, W.ans]).size === 2, '正解位置不一樣');
console.log(`anim-CS: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
