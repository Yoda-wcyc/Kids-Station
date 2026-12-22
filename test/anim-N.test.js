// anim-N.test.js — 🎬 N 容積：盒子有厚度：把盒子切成 1 立方公分的小格一格一格數（板子／空的），再對說明文字、圖上的尺寸、練習答案（node test/anim-N.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'N.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-N:', m); } }, C = n => n.toLocaleString('en-US');
// 一格一格數：離左、右、前、後、底（有蓋子再加上面）不到 D 的是板子，其他是空的；side＝1 是「只扣一邊」的錯
const count = (L, W, T, D, lid, side = 2) => { const X = new Set(), Y = new Set(), Z = new Set(); let n = 0;
  for (let x = 0; x < L; x++) for (let y = 0; y < W; y++) for (let z = 0; z < T; z++) if (!(x < D || (side > 1 && x >= L - D) || y < D || (side > 1 && y >= W - D) || z < D || (lid && z >= T - D))) { n++; X.add(x); Y.add(y); Z.add(z); }
  return { n, l: X.size, w: Y.size, t: Z.size }; };
const k = S.key, c = count(k.L, k.W, k.T, k.D, 0), cl = count(k.L, k.W, k.T, k.D, 1), txt = S.steps.map(s => s.t);
ok(c.n === 300 && c.n === k.V && c.l === 10 && c.w === 6 && c.t === 5 && c.l === k.l && c.w === k.w && c.t === k.t && cl.t === 4 && cl.t === k.lidT, 'count ' + JSON.stringify([c, cl]));
ok(txt[0].includes(`長 ${k.L} 公分、寬 ${k.W} 公分、高 ${k.T} 公分`) && txt[1].includes(`厚 ${k.D} 公分`) && txt[2].includes(`12－1－1＝${c.l} 公分`) && txt[3].includes(`8－1－1＝${c.w} 公分`) && txt[4].includes(`6－1＝${c.t} 公分`) && txt[5].includes(`6－1－1＝${cl.t} 公分`) && txt[6].includes(`高是 ${c.t} 公分`) && txt[7].includes(`長 ${c.l}、寬 ${c.w}、高 ${c.t}`) && txt[7].includes(`10×6×5＝${c.n} 立方公分`), 'step text');
// 說明和圖上每一條算式都重算
const eqs = s => [...s.replace(/,/g, '').matchAll(/(\d+(?:[×－＋]\d+)+)＝(\d+)/g)].forEach(m => ok(eval(m[1].replace(/×/g, '*').replace(/－/g, '-').replace(/＋/g, '+')) === +m[2], 'equation ' + m[0]));
const at = i => S.draw(A.stateAt(S, i), A.h);
S.steps.forEach((s, i) => { eqs(s.t); eqs(at(i)); });
// 圖上的尺寸：從 path 量多邊形，比例要跟公分數一樣
const polys = d => [...d.matchAll(/<path d="M([^"]+)Z"/g)].map(m => m[1].split('L').map(p => p.split(' ').map(Number))), box = p => { const x = p.map(q => q[0]), y = p.map(q => q[1]); return [Math.max(...x) - Math.min(...x), Math.max(...y) - Math.min(...y)]; };
const has = (i, w, h) => { const u = A.stateAt(S, i).u; return polys(at(i)).some(p => { const b = box(p); return Math.abs(b[0] - w * u) < 0.3 && Math.abs(b[1] - h * u) < 0.3; }); };
ok(has(2, 1, 8) && has(2, 10, 1) && has(2, 12, 8), 'top view: walls 1×8 and 10×1');
ok(has(4, 12, 1) && has(4, 1, 5) && has(4, 10, 5) && !has(4, 10, 1), 'front view, no lid: bottom 12×1, sides 1×5, no lid piece');
ok(has(5, 10, 1), 'front view with lid: lid 10×1');
ok(at(2).includes('外面 12 公分') && at(2).includes('裡面 10 公分') && at(3).includes('裡面 6 公分') && at(4).includes('裡面 5 公分') && at(5).includes('剩 4 公分') && at(7).includes('300 立方公分'), 'labels');
// 兩邊的板子都亮起來；沒有蓋子時只有底亮
const s2 = A.stateAt(S, 2), s3 = A.stateAt(S, 3), s4 = A.stateAt(S, 4), s6 = A.stateAt(S, 6);
ok(s2.a && s2.b && !s2.c && !s2.d && s3.c && s3.d && !s3.a && !s3.b && s4.e && !s4.lid && s6.fill === c.t && !s6.lid, 'lit walls');

S.prac.forEach((P, i) => {
  const q = P.calc, r = count(q.L, q.W, q.T, q.D, q.lid), tag = `prac ${i + 1}`;
  eqs(P.why);
  ok(P.q.includes(`長 ${q.L} 公分、寬 ${q.W} 公分、高 ${q.T} 公分`) && P.q.includes(`厚 ${q.D} 公分`) && P.q.includes(q.lid ? '有蓋子' : '沒有蓋子') && (!q.lid || !P.q.includes('沒有蓋子')), tag + ' text matches calc');
  // 常見的錯：只扣一邊、高扣錯次數、沒扣
  const one = count(q.L, q.W, q.T, q.D, q.lid, 1), hgt = count(q.L, q.W, q.T, q.D, !q.lid), raw = q.L * q.W * q.T;
  if (q.f === 'dims') ok(P.ans.join() === [r.l, r.w, r.t].join() && P.why.includes(`長寫 ${one.l}、寬寫 ${one.w}`) && P.why.includes(`高寫 ${hgt.t}`), tag + ': ' + P.ans);
  else if (P.opts) { const v = P.opts.map(o => parseInt(o.replace(/,/g, ''), 10)); ok(v[P.ans] === r.n && v.filter(x => x === r.n).length === 1 && v.slice().sort().join() === [r.n, one.n, hgt.n, raw].sort().join() && [one.n, hgt.n, raw].every(x => P.why.includes(C(x))), `${tag}: ${v} vs ${r.n}`); }
  else ok(P.ans[0] === r.n && P.why.includes(`算出 ${hgt.n}，是高只扣了一次`) && P.why.includes(`算出 ${raw}，是忘了扣厚度`), `${tag}: ${P.ans[0]} vs ${r.n}`);
});
console.log(`anim-N: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
