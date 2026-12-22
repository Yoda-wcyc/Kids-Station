// anim-P.test.js — 🎬 P 表面積：三組對面：露在外面的小面一格一格數、展開圖真的摺得回去（剪開的邊也接得上）、圖上的比例和格子、練習答案重算（node test/anim-P.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'P.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-P:', m); } };
// 一格一格數露出來的小面：每個 1 立方公分的積木看 6 個方向，隔壁沒有積木就是露在外面
const DIR = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const count = (l, w, h) => {
  const has = (x, y, z) => x >= 0 && y >= 0 && z >= 0 && x < l && y < w && z < h, by = [0, 0, 0, 0, 0, 0]; let vol = 0;
  for (let x = 0; x < l; x++) for (let y = 0; y < w; y++) for (let z = 0; z < h; z++) { vol++; DIR.forEach((d, i) => { if (!has(x + d[0], y + d[1], z + d[2])) by[i]++; }); }
  return { by, sa: by.reduce((a, b) => a + b), see: by[0] + by[2] + by[4], vol };
};
const k = S.key, c = count(k.l, k.w, k.h), txt = S.steps.map(s => s.t), near = (a, b) => Math.abs(a - b) < 1e-9;
ok(c.sa === 94 && c.sa === k.sa && c.see === k.half && c.vol === 60 && c.vol === k.vol, 'count 94／47／60 ' + JSON.stringify(c));
ok(c.by[0] === c.by[1] && c.by[2] === c.by[3] && c.by[4] === c.by[5] && c.by[4] === k.area.a && c.by[2] === k.area.b && c.by[0] === k.area.c, 'three equal pairs ' + c.by);

// f＝0：6 個面剛好是盒子的 6 個面
const box = k.faces(0), net = k.faces(1), rng = (q, i) => [Math.min(...q.p.map(p => p[i])), Math.max(...q.p.map(p => p[i]))], D = [k.l, k.w, k.h];
const WHERE = { 下: [2, 0], 上: [2, k.h], 後: [1, 0], 前: [1, k.w], 左: [0, 0], 右: [0, k.l] };
box.forEach(q => { const [ax, at] = WHERE[q.n]; [0, 1, 2].forEach(i => { const [a, b] = rng(q, i); ok(i === ax ? near(a, at) && near(b, at) : near(a, 0) && near(b, D[i]), `folded ${q.n} axis ${i}: ${a}～${b}`); }); });
ok(new Set(box.map(q => q.n)).size === 6, 'six different faces');
// f＝1：全部躺平、不重疊，一格一格數剛好 94 格
const cells = new Set(); let total = 0;
net.forEach(q => { ok(q.p.every(p => near(p[2], 0)), 'flat ' + q.n); const [x0, x1] = rng(q, 0).map(Math.round), [y0, y1] = rng(q, 1).map(Math.round); for (let x = x0; x < x1; x++) for (let y = y0; y < y1; y++) { cells.add(x + ',' + y); total++; } });
ok(total === 94 && cells.size === 94, `net cells ${total}, no overlap ${cells.size}`);
// 摺的過程：每個面的大小不變（紙不會變大變小），而且一直只在同樣 5 條邊相連（像一張紙）
const dist = (a, b) => Math.hypot(...a.map((x, i) => x - b[i])), same = (a, b) => dist(a, b) < 1e-6;
const joins = fs => { const o = []; fs.forEach((p, i) => fs.slice(i + 1).forEach(q => { for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { const P = [p.p[a], p.p[(a + 1) % 4]], Q = [q.p[b], q.p[(b + 1) % 4]]; if (same(P[0], Q[0]) && same(P[1], Q[1]) || same(P[0], Q[1]) && same(P[1], Q[0])) o.push(p.n + q.n); } })); return o.sort().join(); };
const HINGE = joins(net);
ok(HINGE.split(',').length === 5, 'net joined at 5 edges: ' + HINGE); ok(joins(box).split(',').length === 12, 'box closed at 12 edges: ' + joins(box));
for (let f = 0.1; f < 0.95; f += 0.1) { const fs = k.faces(f); ok(joins(fs) === HINGE, 'hinges at ' + f.toFixed(1)); fs.forEach(q => ok(near(dist(q.p[0], q.p[1]), q.a) && near(dist(q.p[1], q.p[2]), q.b) && near(dist(q.p[0], q.p[2]), Math.hypot(q.a, q.b)), 'rigid ' + q.n)); }

// 圖上：每個面的粗框（6 個），攤平那步的邊長比例要跟公分數一樣；格線 1 公分一條
const frames = i => [...S.draw(A.stateAt(S, i), A.h).matchAll(/<path d="M([^"]+)Z" fill="none" stroke="var\(--an-ink[^"]*" stroke-width="2\.5"/g)].map(m => m[1].split('L').map(p => p.split(' ').map(Number)));
const size = p => [Math.max(...p.map(q => q[0])) - Math.min(...p.map(q => q[0])), Math.max(...p.map(q => q[1])) - Math.min(...p.map(q => q[1]))];
const got = frames(3).map(size).map(([a, b]) => `${(a / 25).toFixed(1)}x${(b / 25).toFixed(1)}`).sort().join();
ok(got === ['5.0x3.0', '5.0x3.0', '5.0x4.0', '5.0x4.0', '4.0x3.0', '4.0x3.0'].sort().join(), 'net drawn to scale: ' + got);
// 盒子跟 L 畫在同一個位置：長往右下、寬往左下、高往上，一格 36
const U = 36, K = Math.sqrt(3) / 2, iso = ([x, y, z]) => [208 + (x - y) * K * U, 190 + (x + y) * U / 2 - z * U];
[0, 8].forEach(i => { const fr = frames(i); box.forEach(q => ok(fr.some(p => p.every((t, j) => Math.hypot(t[0] - iso(q.p[j])[0], t[1] - iso(q.p[j])[1]) < 0.2)), `step ${i + 1} ${q.n} same place as L`)); });
const last = S.draw(A.stateAt(S, 7), A.h); [['上', 15], ['下', 15], ['前', 20], ['後', 20], ['左', 12], ['右', 12]].forEach(([n, a]) => { const q = net.find(f => f.n === n), i = Object.keys(WHERE).indexOf(n); ok(q.a * q.b === a && last.includes(`>${n}</text>`) && last.split(`>${a}</text>`).length === 3 && i >= 0, `label ${n} ${a}`); });
ok(['上、下 5×3＝15', '前、後 5×4＝20', '左、右 3×4＝12', '15＋20＋12＝47', '47×2＝94', '94 平方公分'].every(t => last.includes(`>${t}<`)), 'right column');
ok(S.steps.length >= 6 && S.steps.length <= 10 && txt[4].includes(`5×3＝${c.by[4]}`) && txt[5].includes(`5×4＝${c.by[2]}`) && txt[6].includes(`3×4＝${c.by[0]}`) && txt[7].includes(`15＋20＋12＝${c.see}`) && txt[7].includes(`47×2＝${c.sa}`) && txt[8].includes('94 平方公分'), 'step text');
const end = S.draw(A.stateAt(S, 9), A.h); ok(end.includes('>94 平方公分<') && end.includes('>60 立方公分<') && end.split('fill="var(--an-purL,#ece3fa)" stroke="var(--an-pur').length - 1 >= c.see, 'surface vs volume');

// 文字裡的每一條算式都重算（1 立方公分的 ×、＋、－、(…)×2）
const calcAll = (t, tag) => (t.match(/[(\d][\d×＋－()]*＝\d+/g) || []).forEach(e => { const [l, r] = e.split('＝'); const open = l.split('(').length === l.split(')').length; ok(!open || Function('return ' + l.replace(/×/g, '*').replace(/＋/g, '+').replace(/－/g, '-'))() === +r, `${tag}: ${e}`); });
txt.forEach((t, i) => calcAll(t, 'step ' + (i + 1)));
S.prac.forEach((P, i) => {
  const q = P.calc, r = count(q.l, q.w, q.h), tag = `prac ${i + 1}`; calcAll(P.q, tag); calcAll(P.why, tag); (P.opts || []).forEach(o => calcAll(o, tag));
  ok([q.l, q.w, q.h].every(n => P.q.includes(` ${n} 公分`)) && P.why.includes(`×2＝${r.sa}（平方公分）`), tag + ' text');
  if (P.fields) ok(P.ans.length === 1 && P.ans[0] === r.sa && P.why.includes(`寫 ${r.see} 是`) && P.why.includes(`寫 ${r.vol} 是`), tag + ' answer ' + r.sa);
  else { const v = P.opts.map(o => +(/(\d+)\s*[（平]/.exec(o) || [])[1]);
    ok(v.filter(x => x === r.sa).length === 1 && v[P.ans] === r.sa && v.includes(r.see) && v.includes(r.vol) && new Set(v).size === v.length, `${tag} options ${v} vs ${r.sa}`);
    v.forEach(x => ok(P.why.includes(String(x)), `${tag} explains ${x}`)); }
});
// 顏色只走引擎的 C：沒有自己寫死的色碼
ok(!/#[0-9a-f]{3,6}\b/i.test(require('fs').readFileSync(path.join(__dirname, '..', 'math', 'anim', 'P.js'), 'utf8')), 'no hard-coded colours');
console.log(`anim-P: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
