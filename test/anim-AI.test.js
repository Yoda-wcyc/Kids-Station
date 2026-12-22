// anim-AI.test.js — 🎬 AI 柱體體積：一層一層加出來（全部用 0.01 當單位的整數）；圖上量柱體的寬和高、數疊了幾層、虛線是不是在後面（node test/anim-AI.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AI.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AI:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h);
const plus = (x, n) => { let s = 0; for (let i = 0; i < n; i++) s += x; return s; }, dec = c => { const s = String(c).padStart(3, '0'); return (s.slice(0, -2) + '.' + s.slice(-2)).replace(/\.?0+$/, ''); };   // c＝幾個 0.01
const shoe = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
const disc = r => plus(314, r * r), around = r => plus(314, r + r);   // 圓面積、圓周長（0.01）
// 三角柱：底面用座標算面積，一層一層加；兩個三角柱拼成長方體，用小方塊數
const tri = shoe([[0, 0], [4, 0], [0, -3]]); let cubes = 0; for (let x = 0; x < 3; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 8; z++) cubes++;
ok(tri === 6 && plus(tri, 8) === 48 && cubes === 96 && plus(tri, 8) * 2 === cubes && k.area === 6 && k.vol === 48 && k.box === 96, 'prism 48 is half of 96');
ok(dec(disc(3)) === '28.26' && dec(plus(disc(3), 10)) === '282.6' && dec(plus(disc(5), 10)) === '785' && dec(plus(disc(5) - disc(3), 10)) === '502.4' && dec(around(3)) === '18.84' && dec(disc(5)) === '78.5', 'cylinders 28.26 / 282.6 / 785 / 502.4');
ok(k.circle * 100 === disc(3) && Math.round(k.cyl * 100) === plus(disc(3), 10) && Math.round(k.big * 100) === plus(disc(5), 10) && Math.round(k.left * 100) === plus(disc(5), 10) - plus(disc(3), 10) && Math.round(k.round * 100) === around(3), 'key');
ok(disc(2) === around(2) && disc(3) !== around(3), 'why the radius is 3, not 2: with 2 the area and the circumference are the same number');

// 圖上的線：{ d 的點, 顏色, 粗細, 虛線 }
const paths = s => (s.match(/<path [^>]*>/g) || []).map(r => { const q = a => (new RegExp(` ${a}="([^"]*)"`).exec(r) || [])[1]; return { p: (q('d').match(/-?[\d.]+ -?[\d.]+/g) || []).map(x => x.split(' ').map(Number)), z: /Z$/.test(q('d')), fill: q('fill'), c: q('stroke'), w: +q('stroke-width'), dash: q('stroke-dasharray') }; });
const span = (p, i) => Math.max(...p.map(q => q[i])) - Math.min(...p.map(q => q[i]));
const near = (a, b, e = 0.6) => Math.abs(a - b) < e;
// 柱體：上面那一圈（粗邊、沒有填色、封起來）和下面看得到的那一段，差的高度＝高；圓柱的寬＝直徑
const cap = i => paths(draw(i)).filter(q => q.z && q.fill === 'none' && q.c === C.ink && q.w === 2.5 && !q.dash);
{ const s = draw(5), top = cap(5)[0], low = paths(s).find(q => !q.z && q.c === C.ink && q.w === 2.5 && q.p.length > 20); const H = Math.max(...low.p.map(q => q[1])) - Math.max(...top.p.map(q => q[1])); ok(near(span(top.p, 0), 6 * 24) && near(H, 10 * 24), `cylinder drawn to scale: ${span(top.p, 0)} × ${H}`); }
{ const top = cap(8)[0]; ok(near(span(top.p, 0), 10 * 24), 'big cylinder is 10 wide on the same scale'); }
// 看不到的邊＝虛線：都在底面中心的後面（畫面上比較高）
{ const hid = paths(draw(5)).filter(q => q.dash && q.c === C.ink); ok(hid.length === 1 && hid[0].p.every(q => q[1] <= 330.1) && near(span(hid[0].p, 0), 144), 'cylinder: the back half of the base is dashed'); }
{ const hid = paths(draw(0)).filter(q => q.dash && q.c === C.ink); ok(hid.length === 1 && hid[0].p.length === 2 && hid[0].p.every(q => q[1] < 346 - 15), 'prism: only the back edge of the base is dashed'); }
{ const d = draw(9), hid = paths(d).filter(q => q.dash && q.z && near(span(q.p, 0), 6 * 24)); ok(hid.length === 1 && (d.match(/<line [^>]*stroke-dasharray/g) || []).length === 2, 'hole: hidden rim and 2 walls are dashed'); ok(paths(d).some(q => q.z && q.fill === C.paper && near(span(q.p, 0), 6 * 24)), 'hole opening is 6 wide'); }
// 疊了幾層：最上面一層橘色＋下面藍色裡的分隔線
const layers = i => { const q = paths(draw(i)); return (q.some(x => x.z && x.fill === C.priL && x.c === 'none') ? 1 : 0) + (q.some(x => x.c === C.blue && x.w === 1.6) ? q.filter(x => x.c === C.blue && x.w === 1.6).length + 1 : 0); };
ok(layers(1) === 1 && layers(2) === 8 && layers(6) === 10, `layers 1 / 8 / 10: ${layers(1)} ${layers(2)} ${layers(6)}`);
// 途中也數得出來：疊到 n 層就畫 n 層
[3, 5, 7].forEach(n => { const v = Object.assign({}, A.stateAt(S, 2), { n }); ok(S.draw(v, A.h).includes(`疊了 ${n} 層`), 'layer counter ' + n); });
// 分開以後，兩個三角柱一模一樣（只差左右移動）
{ const c = cap(4), a = c[0].p, b = c[1].p, key = p => p.map(q => `${Math.round(q[0] - Math.min(...p.map(z => z[0])))},${Math.round(q[1] - Math.min(...p.map(z => z[1])))}`).sort().join(' '); ok(c.length === 2 && key(a) === key(b), 'the two halves are the same prism: ' + key(a) + ' | ' + key(b)); }

// 說明文字
ok(t[1].includes('3×4÷2＝6') && t[2].includes(`6×8＝${plus(tri, 8)}`) && t[3].includes(`3×4×8＝${cubes}`) && t[4].includes('96 的一半') && t[5].includes('3×3×3.14＝' + dec(disc(3))) && t[6].includes('28.26×10＝' + dec(plus(disc(3), 10))) && t[7].includes('6×3.14＝' + dec(around(3))) && t[8].includes('5×5×3.14×10＝785') && t[9].includes('785－282.6＝502.4'), 'step text');

// 練習
const [a, b, c] = S.prac, val = o => o.match(/[\d.]+/)[0], one = (P, x) => P.opts[P.ans] === `${x} 立方公分` && P.opts.filter(o => +val(o) === +x).length === 1, all = P => P.opts.filter((_, i) => i !== P.ans).every(o => P.why.includes(val(o)));
ok(one(a, dec(plus(disc(4), 5))) && val(a.opts[a.ans]) === '251.2' && a.q.includes('半徑 4 公分、高 5 公分') && all(a) && [plus(around(4), 5), plus(disc(8), 5), plus(4 * 314, 5)].every(x => a.opts.includes(dec(x) + ' 立方公分')), 'prac 1: ' + a.opts[a.ans]);
const t2 = shoe([[0, 0], [6, 0], [2, 5]]); ok(b.ans[0] === plus(t2, 10) && b.ans[0] === 150 && b.q.includes('底 6 公分、高 5 公分') && b.q.includes('10 公分') && b.why.includes(`寫 ${6 * 5 * 10} `) && b.why.includes(`寫 ${t2} `), 'prac 2: ' + b.ans);
ok(one(c, dec(plus(disc(4) - disc(2), 10))) && val(c.opts[c.ans]) === '376.8' && c.q.includes('半徑 4 公分、高 10 公分') && c.q.includes('半徑 2 公分') && all(c) && [plus(disc(4 - 2), 10), plus(disc(4), 10), plus(disc(4) + disc(2), 10)].every(x => c.opts.includes(dec(x) + ' 立方公分')), 'prac 3: ' + c.opts[c.ans]);
console.log(`anim-AI: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
