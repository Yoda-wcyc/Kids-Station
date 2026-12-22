// anim-U.test.js — 🎬 U 短除法：最大公因數、最小公倍數用列舉重算（一個一個試，不用短除法）、圖上每一步的積木和數字、練習和錯的選項重算（node test/anim-U.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'U.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-U:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h);
// 列舉：從 1 開始一個一個試
const big = (a, b) => { let g = 1; for (let i = 1; i <= a && i <= b; i++) if (a % i === 0 && b % i === 0) g = i; return g; };
const small = (a, b) => { let m = 1; while (m % a || m % b) m++; return m; };
const mul = a => a.reduce((x, y) => x * y, 1), prime = n => { let c = 0; for (let i = 1; i <= n; i++) if (n % i === 0) c++; return c === 2; };
const g = big(24, 36), l = small(24, 36);
ok(g === 12 && l === 72 && k.a === 24 && k.b === 36 && k.gcd === g && k.lcm === l && k.mul === 864 && 864 / l === g, `gcd ${g} lcm ${l}`);
ok(mul(k.fa) === 24 && mul(k.fb) === 36 && k.fa.concat(k.fb).every(prime) && big(k.rest[0], k.rest[1]) === 1, 'prime factors, rest is coprime');
ok(JSON.stringify(k.rows) === JSON.stringify([[24, 36], [12, 18], [6, 9], [2, 3]]) && k.ps.join() === '2,2,3', 'short division rows');

// 圖：積木（44×44）依顏色數，短除法的數字
const tiles = (i, y0, y1) => [...draw(i).matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="44" height="44" rx="7" fill="([^"]*)"[^>]*\/><text[^>]*>(\d+)</g)].map(m => ({ x: +m[1], y: +m[2], f: m[3], n: +m[4] })).filter(q => q.y >= y0 && q.y <= y1);
ok(mul(tiles(0, 22, 22).filter(q => q.x < 340).map(q => q.n)) === 24 && mul(tiles(0, 84, 84).filter(q => q.x < 340).map(q => q.n)) === 36, 'step 1: rows multiply to 24 and 36');
[1, 2, 3].forEach(i => ok(tiles(i, 0, 300).filter(q => q.x === 368 && q.f === C.priL).length >= i && new Set(tiles(i, 0, 300).filter(q => q.x === 368).map(q => q.y)).size === i, `step ${i + 1}: ${i} divisors on the left`));
[[1, '12', '18'], [2, '6', '9']].forEach(([i, a, b]) => ok(draw(i).includes(`>${a}</text>`) && draw(i).includes(`>${b}</text>`), `step ${i + 1}: ${a} ${b}`));
const bottom = tiles(3, 200, 250).filter(q => q.x > 440); ok(bottom.length === 2 && bottom.map(q => q.n).sort().join() === '2,3', 'step 4: 2 and 3 left at the bottom');
const band = i => tiles(i, 322, 322).sort((a, b) => a.x - b.x).map(q => q.n);
ok(mul(band(4)) === g && mul(band(5)) === l && mul(band(6).slice(0, 4)) === 24 && mul(band(6).slice(1)) === 36 && mul(band(6).slice(1, 4)) === g, 'bottom row: 12 → 72, first four 24, last four 36');
const w = tiles(7, 322, 322); ok(mul(w.map(q => q.n)) === 864 && mul(w.filter(q => q.f === C.noL).map(q => q.n)) === g && w.length === 8, 'step 8: 8 tiles = 864, the red ones = 12');

// 說明文字
ok(t[0].includes('24＝2×2×2×3') && t[0].includes('36＝2×2×3×3') && t[1].includes('變成 12 和 18') && t[2].includes('變成 6 和 9') && t[3].includes('剩下 2 和 3') && t[4].includes(`是 ${g}`) && t[5].includes(`是 ${l}`) && t[7].includes('24×36＝864') && t[7].includes(`多乘了 ${g}`) && t[8].includes(`${g} 才對`) && t[8].includes(`${l} 才對`), 'step text');

// 練習
const [a, b, c] = S.prac;
ok(a.q.includes('30 和 42') && a.ans[0] === big(30, 42) && a.ans[1] === small(30, 42) && a.ans.join() === '6,210' && a.why.includes(`寫 ${30 * 42} `), 'prac 1: ' + a.ans);
ok(b.q.includes('18 和 30') && +b.opts[b.ans] === small(18, 30) && b.opts.filter(o => +o % 18 === 0 && +o % 30 === 0).map(Number).sort((x, y) => x - y)[0] === 90 && b.opts.includes(String(18 * 30)) && b.opts.includes(String(big(18, 30))) && b.opts.includes(String(18 / 6 * 30 / 6)), 'prac 2: 90');
ok(c.q.includes('24 和 30') && mul(c.calc.ps) * c.calc.rest[0] === 24 && mul(c.calc.ps) * c.calc.rest[1] === 30 && +c.opts[c.ans] === big(24, 30) && c.opts.includes(String(small(24, 30))) && c.opts.includes(String(mul(c.calc.rest))), 'prac 3: 6');
[b, c].forEach((P, i) => ok(P.opts.every(o => new RegExp(`(^|[^\\d])${o}([^\\d]|$)`).test(P.why)), `prac ${i + 2} why explains every option`));
console.log(`anim-U: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
