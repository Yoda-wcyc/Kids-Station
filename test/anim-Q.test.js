// anim-Q.test.js — 🎬 Q 表面積：黏起來、切開、挖一塊：積木一個一個擺，露出來的小面一格一格數（黏、切、挖角、挖中間）、圖上露出來的新面數、練習答案重算（node test/anim-Q.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'Q.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-Q:', m); } };
const DIR = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
// 積木堆＝一堆格子座標；露出來的小面＝隔壁沒有積木的那一面
const block = (x0, l, w, h) => { const s = new Set(); for (let x = 0; x < l; x++) for (let y = 0; y < w; y++) for (let z = 0; z < h; z++) s.add([x0 + x, y, z].join()); return s; };
const faces = s => { const o = new Set(); s.forEach(c => { const p = c.split(',').map(Number); DIR.forEach((d, i) => { if (!s.has(p.map((v, j) => v + d[j]).join())) o.add(c + '|' + i); }); }); return o; };
const sa = s => faces(s).size, join = (...a) => new Set(a.flatMap(s => [...s]));
const dig = (s, at, t) => { const o = new Set(s); for (let x = 0; x < t; x++) for (let y = 0; y < t; y++) for (let z = 0; z < t; z++) { const c = [at[0] + x, at[1] + y, at[2] + z].join(); if (!o.delete(c)) throw new Error('nothing to dig at ' + c); } return o; };
const diff = (a, b) => { const x = faces(a), y = faces(b); return { less: [...x].filter(f => !y.has(f)).length, more: [...y].filter(f => !x.has(f)).length }; };

const k = S.key, E = k.e, txt = S.steps.map(s => s.t), one = block(0, E, E, E);
const apart = join(one, block(E + 2, E, E, E)), glued = join(one, block(E, E, E, E)), cut = join(block(0, 2, E, E), block(4, 4, E, E));
ok(sa(one) === 54 && k.one === 54 && sa(apart) === 108 && k.two === 108 && sa(glued) === 90 && k.glued === 90 && sa(cut) === 108, `glue/cut ${sa(one)} ${sa(apart)} ${sa(glued)} ${sa(cut)}`);
const co = dig(one, k.corner, 1), ce = dig(one, k.center, 1), d1 = diff(one, co), d2 = diff(one, ce);
ok(sa(co) === 54 && k.cornerSA === 54 && d1.less === 3 && d1.more === 3, 'corner ' + sa(co) + JSON.stringify(d1));
ok(sa(ce) === 58 && k.centerSA === 58 && d2.less === 1 && d2.more === 5, 'centre ' + sa(ce) + JSON.stringify(d2));
ok(k.corner.every(v => v === 0 || v === E - 1) && k.center[0] === (E - 1) / 2 && k.center[1] === (E - 1) / 2 && k.center[2] === E - 1, 'really the corner／really the centre of the top');

// 圖：露出來的新面塗綠、少掉的面塗紅，一面一面數
const draw = i => S.draw(A.stateAt(S, i), A.h), polys = (d, col) => [...d.matchAll(/<path d="([^"]+)" fill="([^"]+)"/g)].filter(m => m[2].includes(col)).map(m => m[1]);
const area = d => { const p = d.slice(1, -1).split('L').map(q => q.split(' ').map(Number)); return Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - a[1] * b[0]; }, 0)) / 2; };
const unit = u => u * u * Math.sqrt(3) / 2;   // 等角圖上 1 平方公分的面，三個方向畫出來都一樣大
const cells = (i, col, u) => polys(draw(i), col).map(d => Math.round(area(d) / unit(u) * 10) / 10);
ok(cells(1, 'noL', 34).join() === '9,9' && cells(2, 'noL', 34).join() === '9', 'red faces to glue ' + cells(1, 'noL', 34) + '｜' + cells(2, 'noL', 34));
ok(cells(3, 'okL', 34).join() === '9,9' && cells(3, 'noL', 34).length === 0, 'green cut faces ' + cells(3, 'okL', 34));
ok(cells(4, 'noL', 44).join() === '1,1,1' && cells(4, 'okL', 44).length === 0, 'corner: 3 red ' + cells(4, 'noL', 44)); ok(cells(5, 'okL', 44).join() === '1,1,1', 'corner: 3 green ' + cells(5, 'okL', 44));
ok(cells(6, 'noL', 44).join() === '1', 'centre: 1 red ' + cells(6, 'noL', 44)); ok(cells(7, 'okL', 44).join() === '1,1,1,1,1', 'centre: 5 green ' + cells(7, 'okL', 44));
// 藍色的大塊：看得到的面積要跟邊長一致（單獨正方體 27 格、切開後 2 和 4 公分長）
ok(cells(0, 'blueL', 34).join() === '9,9,9,9,9,9', 'two 3 cm cubes ' + cells(0, 'blueL', 34)); ok(cells(3, 'blueL', 34).join() === '6,6,9,12,12,9', 'cut at 2｜4 ' + cells(3, 'blueL', 34));
ok(cells(4, 'blueL', 44).length === 27 && cells(4, 'blueL', 44).every(x => x === 1), 'corner block still shows 27 unit faces');

const has = (i, ...ts) => ts.every(t => draw(i).includes(`>${t}<`));
ok(has(3, '一個 3×3×6＝54', '兩個 54×2＝108', '108－18＝90', '90＋18＝108') && has(5, '少 3 個小面', '多 3 個小面', '54－3＋3＝54', '不變！') && has(7, '少 1 個小面', '多 5 個小面', '54－1＋5＝58', '變多！'), 'right column');
ok(has(8, '少 2 個面', '多 2 個面', '挖在角上', '少 3、多 3', '不變', '挖在面中間', '少 1、多 5', '變多'), 'summary cards');
ok(S.steps.length >= 6 && S.steps.length <= 10 && txt[2].includes('＝90') && txt[3].includes('＝108') && txt[5].includes('不變，還是 54') && txt[6].includes('不要挖穿') && txt[7].includes('＝58') && txt[8].includes('不一定都不變'), 'step text');

// 文字裡的每一條算式都重算
const calcAll = (t, tag) => (t.match(/\d[\d×＋－]*＝\d+/g) || []).forEach(e => { const [l, r] = e.split('＝'); ok(Function('return ' + l.replace(/×/g, '*').replace(/＋/g, '+').replace(/－/g, '-'))() === +r, `${tag}: ${e}`); });
txt.forEach((t, i) => calcAll(t, 'step ' + (i + 1)));
S.prac.forEach((P, i) => {
  const q = P.calc, tag = `prac ${i + 1}`; calcAll(P.why, tag);
  if (q.f === 'glue') {
    const all = block(0, q.n * q.s, q.s, q.s), sep = sa(block(0, q.s, q.s, q.s)) * q.n;
    ok(P.q.startsWith(`${q.n} 個邊長 ${q.s} 公分`) && P.ans.length === 1 && P.ans[0] === sa(all) && P.why.includes(`寫 ${sep - 2 * q.s * q.s} 是`) && P.why.includes(`寫 ${sep} 是`), `${tag}: ${P.ans} vs ${sa(all)}`);
  } else {
    const b = block(0, q.s, q.s, q.s), m = (q.s - q.t) / 2, c = q.f === 'corner', at = c ? [q.s - q.t, q.s - q.t, q.s - q.t] : [m, m, q.s - q.t], a = sa(dig(b, at, q.t)), v = P.opts.map(o => parseInt(o, 10)), f = q.t * q.t, B = sa(b);
    ok(Number.isInteger(m) && q.t < q.s && P.q.includes(`邊長 ${q.s} 公分的正方體木塊`) && P.q.includes(`邊長 ${q.t} 公分的小正方體`) && (c ? P.q.includes('從一個角') : P.q.includes('正中間') && P.q.includes('沒有挖穿')), tag + ' question');
    ok(v[P.ans] === a && v.filter(x => x === a).length === 1 && new Set(v).size === v.length, `${tag}: ${v} vs ${a}`);
    ok((c ? [B - 3 * f, B - 6 * f] : [B, B - f, B + 5 * f]).every(x => v.includes(x)), tag + ' wrong options are real mistakes'); v.forEach(x => ok(P.why.includes(String(x)), `${tag} explains ${x}`));
  }
});
ok(!/#[0-9a-f]{3,6}\b/i.test(require('fs').readFileSync(path.join(__dirname, '..', 'math', 'anim', 'Q.js'), 'utf8')), 'no hard-coded colours');
console.log(`anim-Q: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
