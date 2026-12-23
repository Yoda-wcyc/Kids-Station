/* 國二 八下 3-3 三角形的全等性質：驗算。讀題目的字，把「AB＝7」「∠B＝50 度」「△ABC ≅ △DEF」一個一個拿去圖上的坐標量，都對了再量題目問的那一個（不用全等、內角和、外角） */
const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const A = (a, v, b) => { const u = [a[0] - v[0], a[1] - v[1]], w = [b[0] - v[0], b[1] - v[1]]; return Math.acos(Math.max(-1, Math.min(1, (u[0] * w[0] + u[1] * w[1]) / D(a, v) / D(b, v)))) * 180 / Math.PI; };
const near = (a, b, t) => Math.abs(a - b) <= (t || 1e-6) * Math.max(1, Math.abs(a));
const ev = (s, x) => { s = s.replace(/[()]/g, '').replace(/−/g, '-').replace(/＋/g, '+').replace(/ .*$/, '').replace(/(\d*)x/g, (_, k) => '+' + (k || 1) + '*' + x).replace(/^\+/, ''); return Function('return ' + s.replace(/-\+/g, '-').replace(/\+\+/g, '+'))(); };
// 量一個東西：'AB' → 長度、'∠ABC' → 角度、'∠B' → 用題目裡有 B 的那個三角形
function meas(P, t, tris) { let k = t.replace('∠', ''); if (t[0] !== '∠') return D(P[k[0]], P[k[1]]); if (k.length === 1) { const T = tris.find(z => z.includes(k)); k = [...T].filter(c => c !== k)[0] + k + [...T].filter(c => c !== k)[1]; } return A(P[k[0]], P[k[1]], P[k[2]]); }
// 題目裡的每一個條件都要跟坐標合；回傳長度的比例（圖上 1 單位＝幾公分），不合就回 null
function given(P, txt, x) {
  const tris = [...txt.matchAll(/△([A-Z]{3})/g)].map(m => m[1]); let k = null, ok = true;
  for (const m of txt.matchAll(/△([A-Z]{3}) ≅ △([A-Z]{3})/g)) for (const [i, j] of [[0, 1], [1, 2], [0, 2]]) if (!near(D(P[m[1][i]], P[m[1][j]]), D(P[m[2][i]], P[m[2][j]]))) ok = false;
  for (const m of txt.matchAll(/(∠?[A-Z]{1,3})((?:＝(?:∠?[A-Z]{1,3}|\([^)]*\)|\d+(?:\.\d+)?))+)( 度)?/g)) {
    const v = meas(P, m[1], tris); m[2].slice(1).split('＝').forEach(s => { if (/^∠?[A-Z]/.test(s)) { if (!near(v, meas(P, s, tris))) ok = false; } else { const n = ev(s, x); if (m[1][0] === '∠') { if (!near(v, n)) ok = false; } else if (k === null) { k = n / v; if (k <= 0) ok = false; } else if (!near(k, n / v)) ok = false; } });
  }
  return ok ? { k: k || 1, tris } : null;
}
const plain = s => s.replace(/<[^>]+>/g, '');
const geo = (v, q) => { const t = plain(q.q), g = given(v.p, t); if (!g) throw new Error('題目的條件和圖不合'); const m = [...t.matchAll(/(∠?[A-Z]{1,3}) 是幾(度|公分|公尺)/g)].pop(), x = meas(v.p, m[1], g.tris); return m[1][0] === '∠' ? x : x * g.k; };
// 三個條件 → 哪一個性質；配錯對或不夠就回 ''
function rule(txt, P, tris) {
  const [n, m] = tris, s = [], a = []; let right = '';
  for (const c of txt.split('、')) { const x = c.split('＝'); if (!near(meas(P, x[0], tris), meas(P, x[1], tris))) return ''; if (x[2]) right = x[0][1]; else if (x[0][0] === '∠') a.push(x[0][1]); else s.push(x[0]); }
  if (s.length === 3) return 'SSS';
  if (right) return s.length === 2 && s.filter(z => !z.includes(right)).length === 1 ? 'RHS' : s.length === 2 ? 'SAS' : a.length ? 'AA' : '';
  if (s.length === 2) return s.every(z => z.includes(a[0])) ? 'SAS' : '';
  if (s.length === 1) return a.every(c => s[0].includes(c)) ? 'ASA' : 'AAS';
  return '';
}
// SSA 真的有兩種：固定角和一邊，另一邊當半徑畫圓，跟底邊交兩點
const ssa = (txt, P) => { const c = txt.split('、').map(x => x.split('＝')[0]), ang = c.find(x => x[0] === '∠'), s = c.filter(x => x[0] !== '∠'); if (s.length !== 2) return true; const v = ang[1], adj = s.find(x => x.includes(v)), opp = s.find(x => !x.includes(v)), o = [...adj].find(z => z !== v), far = [...opp].find(z => z !== o), th = A(P[o], P[v], P[far]) * Math.PI / 180, b = D(P[v], P[o]), r = D(P[o], P[far]), h = b * Math.sin(th); return th < Math.PI / 2 && r > h * 1.0001 && r < b; };
module.exports = {
  map: (v, q) => q.ov.filter(s => { const n = v.n; if (s[0] === '△') { s = s.slice(1); return [[0, 1], [1, 2], [0, 2]].every(([i, j]) => near(D(v.p[n[i]], v.p[n[j]]), D(v.p[s[i]], v.p[s[j]]))); } const t = /。(∠?[A-Z]+) 的/.exec(q.q)[1]; if ([...s.replace('∠', '')].some(c => n.includes(c))) return false; return near(meas(v.p, t, [n, v.m]), meas(v.p, s, [n, v.m])); }),
  part: geo, ang: geo, share: geo, over: geo, rot: geo, wPond: geo, wBridge: geo, wFold: geo, wKite: geo, wBlock: geo,
  cond: (v, q) => { const t = plain(q.q); if (!given(v.p, t)) throw new Error('條件和圖不合'); return rule(/中，(.*?)。/.exec(t)[1], v.p, [v.n, v.m]) + '性質'; },
  bad: (v, q) => q.ov.filter(s => !rule(s, v.p, [v.n, v.m]) && (ssa(s, v.p) || (() => { throw new Error('這一組其實畫得出來只有一種'); })())),
  miss: (v, q) => { const t = plain(q.q), g = /已經知道 (.*?)。/.exec(t)[1]; if (!given(v.p, t)) throw new Error('條件和圖不合'); return q.ov.filter(s => { const k = rule(g + '、' + s, v.p, [v.n, v.m]); return v.w ? k === v.w : !k; }); },
  xx: (v, q) => { const t = plain(q.q), ok = []; for (let x = 1; x <= 60; x++) { const g = given(v.p, t, x); if (g) ok.push(/x 是多少/.test(t) ? x : (m => meas(v.p, m[1], g.tris) * g.k)(/([A-Z]{2}) 是幾/.exec(t))); } if (ok.length !== 1) throw new Error('x 有 ' + ok.length + ' 個'); return ok[0]; },
  prf: (v, q) => { const P = v.p; if (!given(P, plain(q.q).replace(/「.*」/, ''))) throw new Error('條件和圖不合'); if (v.i === 0) return near(A(P.A, P.E, P.D), 180, 1e-5) && near(A(P.B, P.E, P.C), 180, 1e-5) && Math.abs(A(P.A, P.E, P.B) - 90) > 5 ? '對頂角相等' : ''; if (v.i === 1) return near(A(P.B, P.A, P.C), A(P.D, P.A, P.C)) && near(A(P.B, P.C, P.A), A(P.D, P.C, P.A)) ? 'ASA性質' : ''; return q.ov.filter(s => /對應角/.test(s)); },
  'g8b7-L1q1': () => 'ASA',   // 直角在 B、對頂角在 C，已知的邊 BC 兩端就是 B 和 C
  'g8b7-L1q2': v => { let m = 0; for (let i = 0; i < v.n; i++) m += v.step; return m / 100; },
  // 把樹放在 (0, w)，照每一種走法算出 E，看 DE 是不是 w（換幾個河寬都要成立）
  'g8b7-L1q3': (v, q) => { const walk = (bc, cd, turn, w) => { const s = Math.tan((90 - turn) * Math.PI / 180); const X = bc + cd, y = t => -w / bc * (t - bc); let lo = 0, hi = 1e4; const f = d => { const x = X + d * Math.cos(turn * Math.PI / 180), Y = -d * Math.sin(turn * Math.PI / 180); return Y - y(x); }; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) * f(0) > 0) lo = m; else hi = m; } return lo; }; const same = (a, b, t) => [v.w, v.w + 8, v.w - 9].every(w => near(walk(a, b, t, w), w, 1e-4)); const b = v.bc; return q.ov.filter(o => ({ both: same(2 * b, 2 * b, 90), half: same(b, 2 * b, 90), turn: same(b, b, 70), stop: false })[o]); }
};
