// anim-CR.test.js — 🎬 CR 外角：每個角從圖上的頂點坐標量；搬過去的色塊剛好放滿外角、錯法放不下；多邊形的內角一個一個量再加起來（node 測試/anim-CR.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CR.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CR:', m); } };
const { T1, T2, O5, P5, ROW, REG } = S.key, C = A.h.C, t = S.steps.map(s => s.t), at = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
const ang = (p, q, r) => { const a = [p[0] - q[0], p[1] - q[1]], b = [r[0] - q[0], r[1] - q[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; };
const inner = P => P.map((p, i) => ang(P[(i + P.length - 1) % P.length], p, P[(i + 1) % P.length])), add = r => r.reduce((x, y) => x + y, 0);
const pts = s => [...s.matchAll(/<path d="M([\d. L-]+)Z" fill="([^"]*)"/g)].map(m => ({ p: m[1].split('L').map(x => x.trim().split(' ').map(Number)), f: m[2] }));
// 色塊：頂點、起點方向、張開幾度（順時針）
const wedges = s => [...s.matchAll(/<path d="M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)A[\d.]+ [\d.]+ 0 [01] 1 ([\d.-]+) ([\d.-]+)Z" fill="([^"]*)"/g)].map(m => { const o = [+m[1], +m[2]], d = (x, y) => Math.atan2(y - o[1], x - o[0]) * 180 / Math.PI, a = d(+m[3], +m[4]), b = d(+m[5], +m[6]); return { o, a, r: Math.hypot(+m[3] - o[0], +m[4] - o[1]), sw: (b - a + 720) % 360, f: m[7] }; });

// 兩個三角形
const tri = (T, a, b, c, x) => { const far = [T.C[0] + 100, T.C[1]]; ok(near(ang(T.B, T.A, T.C), a) && near(ang(T.A, T.B, T.C), b) && near(ang(T.A, T.C, T.B), c) && near(ang(T.A, T.C, far), x) && near(x, a + b) && near(x + c, 180), `三角形 ${a} ${b} ${c}，外角 ${x}`); };
tri(T1, 45, 65, 70, 110); tri(T2, 70, 50, 60, 120);
ok(70 + 65 === 135 && 135 !== 110 && has(t[0], '65、45、70') && has(t[1], '180−70＝110') && has(t[3], '65＋45＝110', '推出來') && has(t[4], '70＋65＝135') && has(t[5], '120 度', '50 度', '120−50＝70'), '旁白 1～6');
// 第 4 步：65 和 45 的色塊在 C 接起來，從底邊延長線剛好到 CA；第 5 步：65 和 70 超過 CA
const atC = (i, f) => wedges(at(i)).filter(w => near(w.o[0], T1.C[0], 0.2) && near(w.o[1], T1.C[1], 0.2) && w.f === f)[0], CA = Math.atan2(T1.A[1] - T1.C[1], T1.A[0] - T1.C[0]) * 180 / Math.PI;
{ const b = atC(3, C.blue), g = atC(3, C.ok); ok(near(b.a + b.sw, 0, 0.3) && near(b.sw, 65, 0.3) && near(g.a + g.sw, b.a, 0.3) && near(g.sw, 45, 0.3) && near(g.a, CA, 0.3), '65＋45 剛好放滿外角'); }
{ const b = atC(4, C.blue), r = atC(4, C.no), x = atC(4, C.paper); ok(near(r.a + r.sw, b.a, 0.3) && near(r.sw, 70, 0.3) && near(CA - r.a, 135 - 110, 0.3) && near(x.a, r.a, 0.3) && near(x.a + x.sw, CA, 0.3), '65＋70 超過 25 度，紅框標的就是超過的那塊') ; ok(near(r.r, 90, 0.1) && near(x.r, 90, 0.1) && at(4).includes(`fill="${C.paper}" stroke="${C.no}" stroke-width="8"`), '第 5 步的扇形夠大、紅粗框'); }
{ const w = wedges(at(5)).filter(x => near(x.o[0], T2.A[0], 0.2)); ok(w.length === 1 && near(w[0].sw, 70, 0.3) && near(w[0].a, 60, 0.3), '第 6 步剩下的 70 剛好是上面那個角'); }
// 兩條 180 度的長條：原來一樣長；拿掉 70 以後還是一樣長（長條 1 度畫 1.8 點，彈出來的色塊以 (0, 0) 為中心）
{ const bars = i => [...at(i).matchAll(/translate\(([\d.]+) ([\d.]+)\) scale\([\d.]+\)"><rect x="([\d.-]+)" y="-24" width="([\d.]+)" height="48" rx="0" fill="([^"]*)"/g)].map(m => ({ x: +m[1] + +m[3], y: +m[2], w: +m[4] / 1.8, f: m[5] })), hole = i => [...at(i).matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="48" rx="0" fill="none"/g)].map(m => +m[3] / 1.8);
  [2, 3].forEach(i => { const w = bars(i), L = c => w.filter(q => c.includes(q.f)), sum = r => add(r.map(q => q.w)); ok(near(sum(L([C.blue, C.ok])), 110, 0.1) && near(sum(L([C.pur])), 110, 0.1) && near(L([C.blue])[0].w, 65, 0.1) && w.length === 3 && near(L([C.blue])[0].x, L([C.pur])[0].x, 0.2) && hole(i).length === 2 && hole(i).every(q => near(q, 70, 0.1)), `第 ${i + 1} 步：剩下的一樣長 ` + JSON.stringify(w)); }); }

// 多邊形：量每個內角再加
const convex = P => P.every((p, i) => { const a = P[(i + 1) % P.length], b = P[(i + 2) % P.length]; return (a[0] - p[0]) * (b[1] - a[1]) - (a[1] - p[1]) * (b[0] - a[0]) > 0; });
ok(convex(P5) && near(add(inner(P5)), 540) && add(P5.map((p, i) => ang(p, O5, P5[(i + 1) % 5]))).toFixed(6) === '360.000000' && 5 * 180 - 360 === 540, '五邊形 540；中間一圈 360');
ok(pts(at(6)).filter(x => x.p.length === 3).length === 3 && pts(at(7)).filter(x => x.p.length === 3).length === 5 && has(t[6], '3 個三角形', '180×3＝540') && has(t[7], '5 個三角形', '900', '360', '540'), '切成 3 塊、5 塊');
ok(ROW.every((P, i) => P.length === i + 4 && near(add(inner(P)), 180 * (P.length - 2), 1e-4)) && pts(at(8)).filter(x => x.p.length === 3).length === 2 + 3 + 4 + 5, '四～七邊形，切成 2、3、4、5 個');
{ const w = wedges(at(9)).map(x => Math.round(x.sw)); ok(inner(REG[0]).every(x => near(x, 108, 1e-4)) && inner(REG[1]).every(x => near(x, 120, 1e-4)) && w.filter(x => x === 108).length === 5 && w.filter(x => x === 120).length === 6 && has(t[9], '540÷5＝108', '720÷6＝120'), '正五邊形 108、正六邊形 120'); }
{ const P = REG[0], w = wedges(at(9)).slice(0, 5); ok(w.every((x, i) => { const q = P[(i + 1) % 5], r = P[(i + 4) % 5], d = z => Math.atan2(z[1] - P[i][1], z[0] - P[i][0]) * 180 / Math.PI, m = (a, b) => near(((a - b) % 360 + 540) % 360 - 180, 0, 1); return m(x.a, d(q)) && m(x.a + x.sw, d(r)); }), '色塊在五邊形裡面'); }

// 每一步停下來：圖上所有的字照畫的順序接起來，要跟這一步該有的一模一樣
{ const want = [
    '65° 45° 70° 外角',
    '65° 45° 70° 110° 180° 180°−70°＝110°',
    '65° 45° 70° 三個內角：180° 外角和 70°：180° 65° 45° 外角 都拿掉 70°，剩下的一樣長',
    '65° 45° 70° 65° 45° 65° 45° 外角 外角＝65°＋45°＝110°',
    '65° 45° 70° 65° 70° 外角＝70°＋65° ✗ 135°，多出一塊 外角＋旁邊的 70°＝180°',
    '120° 50° 50° 70° 120°−50°＝70°',
    '180° 180° 180° 3 個三角形 180°×3＝540°',
    '180° 180° 180° 180° 180° 360° 中間一圈 不是內角 要扣掉 360° 900°−360°＝540°',
    '四邊形 4−2＝2 五邊形 5−2＝3 六邊形 6−2＝4 七邊形 7−2＝5 n−2 個三角形 內角和＝(n−2)×180°',
    '108° 正五邊形 540÷5＝108° 120° 正六邊形 720÷6＝120°'
  ];
  ok(want.length === S.steps.length, '每一步都有對');
  want.forEach((w, i) => { const g = [...at(i).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' '); ok(g === w, `第 ${i + 1} 步圖上的字：${g}`); }); }
// 第 6 步：搬回去之前上面那個角是？，圖上還沒寫 70；搬到了？才換成 70
{ const w = p => [...S.draw({ p }, A.h).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]); ok(w(5.5).includes('？') && !w(5.5).includes('70°') && w(5.75).filter(x => x === '？').length === 1 && !w(5.95).includes('？'), '第 6 步中途：？'); }
// 第 4 步：搬角的途中，色塊不碰到長條
{ let hit = 0; for (let e = 0.02; e < 1; e += 0.02) { const s = S.draw({ p: 3 + e }, A.h), low = Math.max(...[...s.matchAll(/translate\([\d.]+ ([\d.]+)\) scale\([\d.]+\)"><rect/g)].map(m => +m[1] + 26));
  wedges(s).filter(q => q.f === C.ok && Math.hypot(q.o[0] - T1.A[0], q.o[1] - T1.A[1]) > 1).forEach(q => { for (let d = 0; d <= q.sw; d += 3) { const x = q.o[0] + q.r * Math.cos((q.a + d) * Math.PI / 180), y = q.o[1] + q.r * Math.sin((q.a + d) * Math.PI / 180); if (x > 294 && y < low) hit++; } }); } ok(hit === 0, '第 4 步：綠色塊沒有穿過長條 ' + hit); }
// 中途的錯法要打 ✗
{ const s = S.draw({ p: 7.6 }, A.h); ok(has(s, '內角和＝180°×5＝900° ✗') && !s.includes('540°'), '第 8 步中途：900 打 ✗，540 還沒出來'); }

// 練習：畫出來量
const [P, Q, R] = S.prac, v = o => parseInt(o, 10), rg = n => Array.from({ length: n }, (_, i) => [Math.cos(2 * Math.PI * i / n), Math.sin(2 * Math.PI * i / n)]);
const pick = (p, x, wrong) => { ok(v(p.opts[p.ans]) === x && p.opts.filter(o => v(o) === x).length === 1, '答案 ' + x); ok(wrong.length === 3 && wrong.every(w => w !== x && p.opts.includes(w + ' 度') && p.why.includes(w + ' 度是')), '錯選項 ' + wrong); };
{ const { a, b } = P.calc; let c = 0; while (a + b + c < 180) c++; ok(has(P.q, `${a} 度`, `${b} 度`)); pick(P, 180 - c, [c, 180 - a, 180 - b]); }
{ const n = Q.calc.n, sum = Math.round(add(inner(rg(n)))); let diag = 0; for (let i = 2; i < n - 1; i++) diag++; ok(Q.q.startsWith('七邊形') && diag === 4); pick(Q, sum, [n * 180, sum + 180, diag * 180]); }
{ const n = R.calc.n, x = Math.round(inner(rg(n))[0]); ok(R.q.startsWith('正八邊形') && R.ans[0] === x && [n * 180 / n, 360 / n].every(w => w !== x && R.why.includes(`寫 ${w} 是`)), '第 3 題 ' + x); }
ok(P.ans !== Q.ans, '正解位置不一樣');
console.log(`anim-CR: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
