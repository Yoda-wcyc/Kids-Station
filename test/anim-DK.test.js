// anim-DK.test.js — 🎬 DK 證明：質數一個一個除、燈泡和 11×11 的點從圖上數；中點四邊形用畫出來的線段座標量（node 測試/anim-DK.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DK.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DK:', m); } };
const C = A.h.C, t = S.steps.map(s => A.plain(s.t)), at = (i, t) => S.draw({ p: i + (t == null ? 1 : t) }, A.h);   // at(0)＝第 1 步停下來；at(4, 0.3)＝第 5 步演到 0.3
const near = (a, b, e = 0.25) => Math.abs(a - b) < e, has = (s, x) => s.includes('>' + x + '<');
const divs = n => { const d = []; for (let i = 1; i <= n; i++) if (n % i === 0) d.push(i); return d; };
// 數字：後一個比前一個多 2n（不套公式），一個一個找因數
const seq = [11]; for (let n = 1; n <= 10; n++) seq.push(seq[n - 1] + n + n);
ok(seq.slice(0, 10).every(x => divs(x).length === 2) && divs(seq[10]).join() === '1,11,121', 'primes 0–9, 121 is not: ' + seq);
ok(t[0].includes(seq.slice(0, 3).join('、')) && t[1].includes(seq.slice(3, 10).join('、')) && t[2].includes('121＝11×11') && seq[10] === 121, 'text numbers');
const texts = s => [...s.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m => m[1]), shown = i => texts(at(i)).filter(x => /^\d+$/.test(x) && seq.includes(+x)).map(Number);
ok(shown(0).join() === seq.slice(0, 3).join() && shown(1).join() === seq.slice(0, 10).join() && shown(2).join() === '121' && at(2).split(`r="13" fill="${C.okL}"`).length === 11, '亮 3 顆、10 顆；第 3 步 10 顆綠燈縮小、第 11 顆是 121');
{ const seen = new Set(); for (let k = 1; k <= 100; k++) { const x = texts(at(1, k / 100)), n = x.filter(y => /^\d+$/.test(y) && seq.includes(+y)).length, m = +/試了 (\d+) 個，都是質數/.exec(x.join(' '))[1]; seen.add(m); ok(Math.abs(m - n) <= 1, `亮 ${n} 顆寫試了 ${m} 個`); } ok([...seen].join() === '3,4,5,6,7,8,9,10', 'live counter ' + [...seen]); }
ok([0.3, 0.7, 1].every(k => !texts(at(1, k)).includes('121')) && !at(1).includes(C.no), '第 2 步還沒露出 121');
{ const r = [...at(2).matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="8.5"/g)]; ok(r.length === seq[10] && new Set(r.map(m => m[1])).size === 11 && new Set(r.map(m => m[2])).size === 11, '121 dots in 11 rows of 11'); }
// 圖形：外框四個頂點；裡面四條邊（粗 5）兩組對邊平行又等長，拉動的每一刻都是
const line = r => { const q = a => (new RegExp(` ${a}="([^"]*)"`).exec(r) || [])[1]; return { p: [+q('x1'), +q('y1')], q: [+q('x2'), +q('y2')], c: q('stroke'), w: +q('stroke-width') }; };
const lines = s => (s.match(/<line [^>]*>/g) || []).map(line), vec = l => [l.q[0] - l.p[0], l.q[1] - l.p[1]], len = l => Math.hypot(...vec(l));
const frame = s => { const V = [...s.matchAll(new RegExp(`<circle cx="([\\d.]+)" cy="([\\d.]+)" r="8" fill="${C.ink.replace(/[()]/g, '\\$&')}"`, 'g'))].map(m => [+m[1], +m[2]]); ok(V.length === 4 && V.every((p, i) => lines(s).some(l => l.w === 6 && same(l.p, p) && same(l.q, V[(i + 1) % 4]))), '四個頂點、四條邊接起來'); return V; };
const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], same = (p, q) => near(p[0], q[0]) && near(p[1], q[1]);
// 中點連成的四條邊：HG、GF、FE、EH（從中點的位置去找，找不到就失敗）
const inner = s => { const V = frame(s), [E, F, Q, H] = V.map((p, i) => mid(p, V[(i + 1) % 4])); return [[H, Q, C.pri], [Q, F, C.ok], [F, E, C.blue], [E, H, C.ok]].map(([p, q, c]) => lines(s).find(l => same(l.p, p) && same(l.q, q) && l.c === c) || { p: [0, 0], q: [9, 0], c: '', w: 0 }); };
const shapes = new Set();
for (let k = 0; k <= 20; k++) { const s = at(4, k / 20), V = frame(s), [hg, gf, fe, eh] = inner(s); shapes.add(V.join('|'));
  ok(same(hg.p, mid(V[3], V[0])) && same(hg.q, mid(V[2], V[3])) && same(fe.p, mid(V[1], V[2])) && same(fe.q, mid(V[0], V[1])), 'midpoints ' + k);
  ok(near(vec(hg)[0], -vec(fe)[0]) && near(vec(hg)[1], -vec(fe)[1]) && near(vec(gf)[0], -vec(eh)[0]) && near(vec(gf)[1], -vec(eh)[1]), 'parallelogram ' + k); }
ok(shapes.size > 8, 'the vertices really move');
{ const w = k => [...at(4, k).matchAll(/<rect x="446" [^>]*? width="([\d.]+)"/g)].map(m => +m[1]); ok([0.03, 0.05].every(k => w(k).length === 2 && near(w(k)[0], w(k)[1])), '兩條尺同時長出來'); [0.2, 0.3, 0.6, 1].forEach(k => ok(w(k).length === 2 && near(w(k)[0], w(k)[1]) && near(w(k)[0], len(inner(at(4, k))[0]) * 0.68, 0.3), '兩條尺跟著圖一起變、一樣長')); }
{ const V = frame(at(3)), side = V.map((p, i) => Math.hypot(p[0] - V[(i + 1) % 4][0], p[1] - V[(i + 1) % 4][1])), cr = V.map((p, i) => { const q = V[(i + 1) % 4], r = V[(i + 2) % 4]; return Math.abs((q[0] - p[0]) * (r[0] - q[0]) + (q[1] - p[1]) * (r[1] - q[1])); }); ok(new Set(side.map(Math.round)).size === 4 && cr.every(x => x > 3000), 'a general quadrilateral: no equal sides, no right angle'); }
// 理由：AC 是中點連線的 2 倍、方向一樣；搬到 AC 上的兩段接起來剛好是 AC 的長
[[6, C.pri, 0], [7, C.blue, 2]].forEach(([i, c, n]) => { const s = at(i), ac = lines(s).find(l => l.c === C.pur), m = inner(s)[n], cs = lines(s).filter(l => l.w === 8 && l.c === c && Math.abs(len(l) - len(m) + 14) < 0.4); const cross = vec(ac)[0] * vec(m)[1] - vec(ac)[1] * vec(m)[0];
  ok(near(len(ac), 2 * len(m)) && Math.abs(cross) / len(ac) < 0.25, `step ${i + 1}: parallel and half`); ok(cs.length === 2 && near(len(cs[0]) + len(cs[1]) + 28, len(ac), 0.6) && near(Math.hypot(cs[1].p[0] - cs[0].q[0], cs[1].p[1] - cs[0].q[1]), 14, 0.4) && near(Math.hypot(cs[0].p[0] - ac.p[0], cs[0].p[1] - ac.p[1]), Math.hypot(13, 7), 0.4) && near(Math.hypot(cs[1].q[0] - ac.q[0], cs[1].q[1] - ac.q[1]), Math.hypot(13, 7), 0.4), `step ${i + 1}: two copies fill AC`); });
{ const s = at(8, 0.33), hg = inner(s)[0], mv = lines(s).filter(l => l.c === C.blue && l.w === 11); ok(mv.length === 1 && same(mv[0].p, hg.p) && same(mv[0].q, hg.q), '第 9 步：EF 平移過去，跟 HG 完全重疊'); }
ok(![3, 4, 5, 6, 7].some(i => /平行 四邊形|平行四邊形/.test(texts(at(i)).join(' '))), '第 9 步才說是平行四邊形');
ok(t[6].includes('一半') && t[7].includes('一半') && t[8].includes('一定是平行四邊形') && t[4].includes('看起來') && t[4].includes('不是證明'), 'seeing and proving are kept apart');

// 每一步停下來：圖上所有的字照畫的順序接起來，要跟這一步該有的一模一樣
{ const want = [
    'n 2 ＋n＋11 11 n＝0 13 n＝1 17 n＝2 n＝3 n＝4 n＝5 n＝6 n＝7 n＝8 n＝9 2 2 ＋2＋11＝17 3 個都對',
    'n 2 ＋n＋11 11 n＝0 13 n＝1 17 n＝2 23 n＝3 31 n＝4 41 n＝5 53 n＝6 67 n＝7 83 n＝8 101 n＝9 ? n＝10 試了 10 個，都是質數 一定嗎？',
    '121 n＝10 10 次都對 121＝11×11 不是質數 1 個反例 就推翻了',
    'A B C D 隨便畫 四邊的中點 是什麼形？',
    'A B C D 量起來像 不是證明',
    'A B C D 對角線 AC 上面三角形 下面三角形',
    'A B C D H G HG 平行 AC 2 段接滿 HG 是 AC 的一半',
    'A B C D H G E F EF 平行 AC 2 段接滿 EF 是 AC 的一半',
    'A B C D H G E F 平行又等長 所以一定是 平行 四邊形'
  ], words = s => [...s.matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' ');
  ok(want.length === S.steps.length, '每一步都有對'); [[5, 0.5, 'A B C D 量起來像']].forEach(([n, k, w]) => ok(words(at(n - 1, k)) === w, `第 ${n} 步演到 ${k} 的字：${words(at(n - 1, k))}`)); want.forEach((w, i) => ok(words(at(i)) === w, `第 ${i + 1} 步圖上的字：${words(at(i))}`)); }

// 練習
const [a, b, c] = S.prac;
{ const bad = []; for (let m = -9; m < 10; m++) for (let n = -9; n < 10; n++) if ((2 * m + 1) + (2 * n + 1) !== 2 * (m + n + 1)) bad.push([m, n]); ok(!bad.length && a.opts[a.ans].includes('2(m＋n＋1)') && a.opts.filter(o => o.includes('m')).length === 1 && a.why.includes('3＋5＝8') && a.why.includes('一萬組'), 'prac 1'); }
{ const good = b.opts.map(Number).filter(x => divs(x).includes(3) && !divs(x).includes(6)); ok(good.length === 1 && +b.opts[b.ans] === good[0] && good[0] === 15 && good[0] !== b.calc.a + b.calc.b && b.why.includes('15 是') && b.why.includes('12 ') && b.why.includes('10 '), 'prac 2'); }
{ // 對角線長 10、14 的四邊形，隨便兩種擺法，量四個中點
  const per = th => { const Q = [[-3, 0], [2 - 6 * Math.cos(th), -6 * Math.sin(th)], [7, 0], [2 + 8 * Math.cos(th), 8 * Math.sin(th)]], M = Q.map((p, i) => mid(p, Q[(i + 1) % 4])); return M.reduce((s, p, i) => s + Math.hypot(p[0] - M[(i + 1) % 4][0], p[1] - M[(i + 1) % 4][1]), 0); };
  ok(near(per(1), c.ans[0], 1e-6) && near(per(1.4), c.ans[0], 1e-6) && c.ans[0] === 24 && c.q.includes('10 和 14') && c.why.includes('寫 12 ') && c.why.includes('寫 48 '), 'prac 3: ' + per(1)); }
ok(a.ans !== b.ans, 'answers in different places');
console.log(`anim-DK: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
