/* 國三 九下 2-2 機率：驗算。不套公式，讀題目的字，把每一種結果真的列出來數；意思題用模擬和事實判斷 */
const N = n => Array.from({ length: n }, (_, i) => i + 1), D6 = N(6);
const mul = (...L) => L.reduce((a, s) => a.flatMap(x => s.map(y => [...x, y])), [[]]);   // 全部的結果
const P = (S, f) => { if (!S.length) throw new Error('沒有結果'); return [S.filter(f).length, S.length]; };
const draw2 = (B, back) => mul(B.map((x, i) => i), B.map((x, i) => i)).filter(([i, j]) => back || i !== j).map(([i, j]) => [B[i], B[j]]);
const txt = q => q.q.replace(/<[^>]+>/g, ''), nums = s => (s.match(/\d+/g) || []).map(Number);
const need = (c, m) => { if (!c) throw new Error('條件不符：' + m); };
const divs = n => { let c = 0; for (let i = 1; i <= n; i++) if (n % i === 0) c++; return c; }, sq = n => N(n).some(x => x * x === n);
const RULE = [   // 一個數的說法
  [/^大於 (\d+)( 點)?$/, (x, a) => x > a], [/^小於 (\d+)$/, (x, a) => x < a], [/^不超過 (\d+)$/, (x, a) => x <= a], [/^至少是 (\d+)$/, (x, a) => x >= a], [/^(\d+) 的倍數$/, (x, a) => x % a === 0],
  [/^(\d+) 的因數$/, (x, a) => a % x === 0], [/^質數$/, x => divs(x) === 2], [/^平方數$/, x => sq(x)], [/^偶數$/, x => x % 2 === 0]];
const one = s => { for (const [re, f] of RULE) { const m = re.exec(s); if (m) return x => f(x, +m[1]); } throw new Error('看不懂：' + s); };
const TWO = [   // 兩個數的說法
  [/和是 (\d+)$/, (a, b, k) => a + b === k], [/和不是 (\d+)$/, (a, b, k) => a + b !== k], [/和大於 (\d+)$/, (a, b, k) => a + b > k], [/和小於 (\d+)$/, (a, b, k) => a + b < k], [/和至少是 (\d+)$/, (a, b, k) => a + b >= k], [/和不超過 (\d+)$/, (a, b, k) => a + b <= k],
  [/相差 (\d+)$/, (a, b, k) => a - b === k || b - a === k], [/乘積是 (\d+)$/, (a, b, k) => a * b === k], [/乘積是奇數$/, (a, b) => a * b % 2 === 1], [/乘積是偶數$/, (a, b) => a * b % 2 === 0],
  [/點數不一樣$|號碼不一樣$/, (a, b) => a !== b], [/點數一樣$/, (a, b) => a === b], [/(第一次的點數比第二次|甲的數比乙)大$/, (a, b) => a > b]];
const two = s => { for (const [re, f] of TWO) { const m = re.exec(s); if (m) return ([a, b]) => f(a, b, +m[1]); } throw new Error('看不懂：' + s); };
const ask = q => /([^，。]*)的機率是多少？$/.exec(txt(q))[1].replace(/（.*?）/g, '').trim();
const bag = s => { const B = []; for (const m of s.matchAll(/(\d+) 顆(紅|白|藍|黃|綠)球|(紅|白|藍|黃|綠)球 (\d+) 顆/g)) N(+(m[1] || m[4])).forEach(() => B.push(m[2] || m[3])); return B; };
// 園遊會、分法的說法 → 把結果分成幾堆，看每一堆有幾種
const COIN2 = mul(['正', '反'], ['正', '反']), DD = mul(D6, D6), heads = x => x.filter(y => y === '正').length;
const split = s => { const T = [[/一顆骰子.*奇數還是偶數/, D6, x => x % 2], [/一枚硬幣/, ['正', '反'], x => x], [/是不是質數/, D6, x => divs(x) === 2], [/是不是大於 (\d)/, D6, (x, k) => x > k], [/是不是小於 (\d)/, D6, (x, k) => x < k], [/兩枚硬幣.*幾枚是正面/, COIN2, heads], [/點數和是多少/, DD, x => x[0] + x[1]], [/點數是不是一樣/, DD, x => x[0] === x[1]]];
  const t = T.find(x => x[0].test(s)); need(t, s); const k = +(t[0].exec(s)[1] || 0), C = {}; t[1].forEach(x => { const g = t[2](x, k); C[g] = (C[g] || 0) + 1; }); return new Set(Object.values(C)).size === 1; };
const WIN = [[/3 的倍數/, D6, x => x % 3 === 0], [/兩枚都是正面/, COIN2, x => heads(x) === 2], [/點數剛好一樣/, DD, x => x[0] === x[1]], [/點數和是偶數/, DD, x => (x[0] + x[1]) % 2 === 0], [/不到 5 點/, D6, x => x < 5], [/至少一枚正面/, COIN2, x => heads(x) > 0], [/和大於 9/, DD, x => x[0] + x[1] > 9], [/丟出的是質數/, D6, x => divs(x) === 2]];
const val = ([a, b]) => a / b, best = (ov, f) => { const v = ov.map(f), m = Math.max(...v); return ov.filter((x, i) => Math.abs(v[i] - m) < 1e-9); };
module.exports = {
  one: (v, q) => { const m = /「(.*?)」/.exec(txt(q)); if (/骰子/.test(q.q)) return P(D6, one(m[1])); const n = nums(txt(q)); return P(N(n[1]), one(m ? m[1] : /號碼是 (.*?)的機率/.exec(txt(q))[1])); },
  bag: (v, q) => { const s = txt(q); if (v.p) { for (let a = 0; a <= v.N; a++) if (a * v.p[1] === v.p[0] * v.N) return a; } return P(bag(s), x => x === /抽到(.)球的/.exec(s)[1]); },
  cnt: (v, q) => { const s = txt(q), n = nums(s); if (/硬幣/.test(s)) return mul(['正', '反'], N(n[1])).length; if (/兩位數/.test(s)) return new Set(mul(N(n[1]), N(n[1])).filter(([a, b]) => a !== b).map(x => x.join(''))).size; return /放回去/.test(s) ? mul(N(n[1]), N(n[1])).length : mul(N(n[0]), N(n[1])).length; },
  fair: (v, q) => {
    if ('fair' in v) return q.ov.filter(x => split(x) === !!v.fair);
    const B = bag(txt(q)); return q.ov.filter(x => { const g = B.map((c, i) => /每顆球都/.test(x) ? i : /只把(.)球/.test(x) ? (/只把(.)球/.exec(x)[1] === c ? i : c) : c), C = {}; g.forEach(k => { C[k] = (C[k] || 0) + 1; }); need(Object.keys(C).length === nums(x)[0], '種數 ' + x); return new Set(Object.values(C)).size === 1; });
  },
  two: (v, q) => {
    const s = txt(q), n = nums(s); if (v.t === 'coin') return P(COIN2, x => x.includes(/是(.)面的/.exec(s)[1]));
    if (v.t === 'and') return P(mul(['正', '反'], N(n[1])), x => x[0] === '正' && x[1] > n[2]);
    return P(mul(N(n[0]), N(n[3])), two(ask(q)));
  },
  dice: (v, q) => P(DD, two(ask(q))),
  not: (v, q) => {
    const s = txt(q), n = nums(s), a = ask(q); if (v.p) return P(N(v.p[1]), x => x > v.p[0]);
    if (/至少有一顆是(.*)$/.test(a)) { const f = one(/至少有一顆是(.*)$/.exec(a)[1]); return P(DD, x => f(x[0]) || f(x[1])); }
    if (/骰子/.test(s)) return P(DD, two(a)); if (/卡片/.test(s)) return P(N(n[1]), x => x % n[2] !== 0);
    return P(mul(N(n[1]), N(n[3])), two(a));
  },
  mean: (v, q) => {
    if (v.L) { need(v.L[1][1] > 10 * v.L[0][1], '次數差很多'); return q.ov.filter(x => Math.abs(nums(x)[1] / 100 - v.L[1][0] / v.L[1][1]) < 1e-9 && /次數多/.test(x)); }
    if (v.k) return q.ov.filter(x => nums(x)[0] * v.k === v.W && /大約/.test(x));
    return q.ov.filter(x => /^丟非常多次，其中大約/.test(x) || /^還是/.test(x));   // 其他的說法都帶「一定／就會／不多不少」或說機率會變
  },
  nor: (v, q) => { const s = txt(q), B = bag(s); if (B.length) return P(draw2(B, false), x => /一紅一白/.test(s) ? x[0] !== x[1] : x[0] === '紅' && x[1] === '紅'); const n = nums(s); return P(draw2(N(n[1]), false), /連續/.test(s) ? x => Math.abs(x[0] - x[1]) === 1 : two(ask(q))); },
  rep: (v, q) => { const s = txt(q), B = bag(s); if (B.length) return P(draw2(B, true), x => /顏色一樣/.test(s) ? x[0] === x[1] : x.includes('紅')); return P(draw2(N(nums(s)[1]), true), two(ask(q))); },
  cmp: (v, q) => {
    if (/袋子/.test(q.q)) return best(q.ov, x => val(P(bag(x), c => c === '紅')));
    if (/攤位/.test(q.q)) return best(q.ov, x => { const t = WIN.find(w => w[0].test(x)); need(t, x); return val(P(t[1], t[2])); });
    const T = [[/^點數和是 (\d+) 以上/, (a, b, k) => a + b >= k], [/^點數和是偶數/, (a, b) => (a + b) % 2 === 0], [/^乘積是奇數/, (a, b) => a * b % 2 === 1], [/^點數相差 (\d+) 以下/, (a, b, k) => Math.abs(a - b) <= k], [/^有丟出 6 點/, (a, b) => a === 6 || b === 6]], s = txt(q).split('骰子。')[1], t = T.find(x => x[0].test(s));
    const n = P(DD, ([a, b]) => t[1](a, b, +t[0].exec(s)[1]))[0]; return q.ov.filter(x => x === (n > 18 ? '甲比較容易贏' : n < 18 ? '乙比較容易贏' : '兩個人一樣容易'));
  },
  wDraw: v => { if (v.k) { let n = 0; while (n * v.k !== v.N) n++; return n; } return P(N(v.N), x => x <= v.a + v.b); },
  wRps: (v, q) => { const s = txt(q), can = w => { const m = new RegExp(w + '不出(剪刀|石頭|布)').exec(s); return ['剪刀', '石頭', '布'].filter(x => !m || x !== m[1]); }, k = /至少有一個人出(剪刀|石頭|布)/.exec(s); return P(mul(can('小安'), can('小宇')), x => k ? x.includes(k[1]) : x[0] === x[1]); },
  wWear: (v, q) => { const n = nums(txt(q)), mk = (w, b) => [...N(w).map(() => '白'), ...N(b).map(() => '藍')]; return P(mul(mk(n[1], n[2]), mk(n[4], n[5])), x => v.s ? x[0] === x[1] : x[0] === '藍' && x[1] === '白'); },
  // 選 2 個人：這裡不管先後，用「一對一對」來數，跟題目解說的算法不同
  wTeam: v => { const G = v.n ? N(v.n) : [...N(v.a).map(() => '男'), ...N(v.b).map(() => '女')], S = []; G.forEach((x, i) => G.forEach((y, j) => { if (i < j) S.push([x, y]); })); return P(S, x => v.n ? x[0] === 1 && x[1] === 2 : x[0] !== x[1]); },
  'g9b4-L1q1': v => P(N(v.n), x => x <= v.k),
  'g9b4-L1q2': (v, q) => P(draw2(bag(q.ctx.text), false), x => x[0] === '白' && x[1] === '白'),
  'g9b4-L1q3': (v, q) => { const n = nums(txt(q)), p = P(draw2(bag(q.ctx.text), false), x => x[0] === '白' && x[1] === '白'); return n[0] * n[2] - n[1] * n[2] * p[0] / p[1]; }
};
