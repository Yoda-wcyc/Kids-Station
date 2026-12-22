// anim-O.test.js — 🎬 O 水位上升就是體積：石頭用切薄片的方式重量體積、水位用「水＋沉下去的石頭」重算，再對說明文字、圖上的尺寸、練習答案（node test/anim-O.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'O.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-O:', m); } }, C = n => n.toLocaleString('en-US'), near = (a, b, e) => Math.abs(a - b) <= e;
const k = S.key, txt = S.steps.map(s => s.t);
// 石頭的體積：由下往上切成薄片，每片用切到的線段算面積（跟 O.js 的四面體算法不同）
const area = z => { let s = 0; k.rock.forEach(f => { const p = []; f.forEach((a, i) => { const b = f[(i + 1) % 3]; if ((a[2] - z) * (b[2] - z) < 0) { const t = (z - a[2]) / (b[2] - a[2]); p.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, b[2] > a[2]]); } }); if (p.length === 2) { const [u, v] = p[0][2] ? [p[1], p[0]] : p; s += (u[0] * v[1] - v[0] * u[1]) / 2; } }); return Math.abs(s); };
const vol = to => { const n = 4000, d = to / n; let s = 0; for (let i = 0; i < n; i++) s += area((i + 0.5) * d) * d; return s; };
const all = k.rock.flat(), top = Math.max(...all.map(q => q[2])), full = vol(top);
ok(near(full, 600, 0.5) && k.V === 600, 'rock volume by slices ' + full);
ok(Math.min(...all.map(q => q[2])) === 0 && top < k.b && all.every(q => Math.abs(q[0]) < k.L / 2 && Math.abs(q[1]) < k.W / 2), 'rock fits in the tank and is fully under 8 cm: top ' + top);
// 水位：水＋沉下去的石頭＝底面積×水深
ok(near(k.level(0), k.b, 1e-6) && k.b === 8 && near((k.L * k.W * k.a + full) / (k.L * k.W), 8, 0.01) && k.b < k.T, 'level 8, no overflow');
ok(near(k.level(11), k.a, 1e-6) && near(k.level(A.stateAt(S, 1).rz), k.a, 1e-6), 'still 5 before it touches water');
const rz9 = A.stateAt(S, 8).rz, l9 = k.level(rz9); ok(l9 > 5 && l9 < 8 && rz9 + top > l9 && near(k.L * k.W * l9, k.L * k.W * k.a + vol(l9 - rz9), 1), `half-sunk level ${l9.toFixed(2)} < 8`);
let prev = 0; for (let z = 5; z >= 0; z -= 0.25) { const l = k.level(z); ok(l >= prev - 1e-6, 'level only goes up'); prev = l; }
// 每一條算式重算
const eqs = s => [...s.replace(/,/g, '').matchAll(/(\d+(?:[×－＋]\d+)+)＝(\d+)/g)].forEach(m => ok(eval(m[1].replace(/×/g, '*').replace(/－/g, '-').replace(/＋/g, '+')) === +m[2], 'equation ' + m[0]));
const at = i => S.draw(A.stateAt(S, i), A.h); S.steps.forEach((s, i) => { eqs(s.t); eqs(at(i)); });
ok(txt[1].includes(`內部長 ${k.L} 公分、寬 ${k.W} 公分，水深 ${k.a} 公分`) && txt[2].includes('完全沉到水裡') && txt[2].includes('沒有溢出來') && txt[2].includes(`${k.b} 公分`) && txt[4].includes(`8－5＝${k.up} 公分`) && txt[5].includes('長 20、寬 10、高 3') && txt[6].includes('600 立方公分') && txt[7].includes('1,600') && 20 * 10 * 8 === 1600 && txt[9].includes('完全沉到水裡') && txt[9].includes('沒有溢出來'), 'step text');
// 圖上：左邊的刻度 5 和 8 跟缸底的距離要是 5：8；搬出來的那一層高度要是缸高的 3/10
const ty = (d, t) => +new RegExp(`y="([\\d.]+)"[^>]*>${t}<`).exec(d)[1], d3 = at(2), lines = [...d3.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)].map(m => m.slice(1).map(Number));
const left = lines.filter(l => l[0] === l[2]).sort((a, b) => a[0] - b[0])[0], bot = Math.max(left[1], left[3]), hgt = Math.abs(left[1] - left[3]);
ok(near((bot - (ty(d3, '5 公分') - 8)) / hgt, 5 / k.T, 0.005) && near((bot - (ty(d3, '8 公分') - 8)) / hgt, 8 / k.T, 0.005), 'ticks 5 and 8 to scale');
const layer = [...at(5).split(`stroke="${A.h.C.pri}"`).join('stroke="PRI"').matchAll(/<path d="M([^"]+)Z" fill="none" stroke="PRI"/g)].map(m => m[1].split('L').map(p => p.split(' ').map(Number)));
ok(layer.length === 3 && near(Math.abs(layer[1][0][1] - layer[1][3][1]) / hgt, k.up / k.T, 0.005), 'lifted layer is 3 cm high to scale');

// 練習：上升的水一格一格數（只數原來水面以上的）
const rise = q => { let n = 0; for (let x = 0; x < q.l; x++) for (let y = 0; y < q.w; y++) for (let z = 0; z < q.b; z++) if (z >= q.a) n++; return n; };
S.prac.forEach((P, i) => {
  const q = P.calc, tag = `prac ${i + 1}`; eqs(P.why);
  if (q.f === 'cond') { const hit = P.opts.map((o, j) => o.includes('完全沉到水裡') && o.includes('沒有溢出來') ? j : -1).filter(j => j >= 0); ok(hit.length === 1 && hit[0] === P.ans && P.why.includes('露出水面') && P.why.includes('溢出來'), tag); return; }
  const r = rise(q), late = q.l * q.w * q.b, old = q.l * q.w * q.a;
  ok(P.q.includes(`長 ${q.l} 公分、寬 ${q.w} 公分，水深 ${q.a} 公分`) && P.q.includes(`變成 ${q.b} 公分`) && P.q.includes('完全沉到水裡') && P.q.includes('沒有溢出來'), tag + ' text matches calc');
  if (P.opts) { const v = P.opts.map(o => parseInt(o.replace(/,/g, ''), 10)); ok(v[P.ans] === r && v.slice().sort().join() === [r, late, old].sort().join() && new Set(v).size === 3 && P.why.includes(`${late} 是`) && P.why.includes(`${old} 是`), `${tag}: ${v} vs ${r}`); }
  else ok(P.ans[0] === r && P.why.includes(`算出 ${late}，`) && P.why.includes(`算出 ${old}，`), `${tag}: ${P.ans[0]} vs ${r}`);
});
console.log(`anim-O: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
