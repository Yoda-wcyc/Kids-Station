// interactive7.test.js — 國一自然互動元件（mindmap/interactive7.js，S-U 包，docs/G7_SCIENCE_SPEC.md §4-6、§9-4）
// 用法：node test/interactive7.test.js
// 1. 九個元件的 chk 純函式：顯微鏡倍率與方向、滲透方向、尺度區間、酵素曲線、連線邊集合、棋盤方格、檢索表、捉放法、構造點選
// 2. 點選操作（拖拉的替代）一路做到正解 → chk 對；畫面 html 有 aria-label、能拖的東西都有點選目的地
// 3. 接線：有 register 就註冊；沒有就把 mount／check／ansText／label 轉給元件，舊 sim 不受影響
'use strict';
const path = require('path');
const I7 = require(path.join(__dirname, '..', 'mindmap', 'interactive7.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL interactive7:', m); } };
const SIMS = ['scope', 'figtap', 'osmo', 'scale', 'enz', 'link', 'punnett', 'key', 'capture'];
const fresh = (q) => Object.assign({}, I7.IMPL[q.sim].init(q));
const run = (q, acts, st) => { st = st || fresh(q); acts.forEach(([k, v]) => I7.IMPL[q.sim].act(q, st, k, v)); return st; };
const chk = (q, st) => I7.IMPL[q.sim].chk(q, st);

ok(SIMS.every(k => I7.IMPL[k] && ['init', 'chk', 'ans', 'ready', 'html', 'act', 'mount', 'label'].every(f => I7.IMPL[k][f] != null)), 'nine impls with init/chk/ans/ready/html/act/mount/label');
ok(Object.keys(I7.IMPL).length === 9, 'exactly nine sims');

// ---- 🔬 scope：總倍率＝相乘、視野／亮度隨倍率、像上下左右顛倒 ----
{ const S = I7.scope;
  S.EYE.forEach(e => S.OBJ.forEach(o => ok(S.mag(e, o) === e * o && S.mag(e, o) !== e + o, `mag ${e}×${o}`)));
  ok(S.mag(10, 40) === 400 && S.mag(15, 10) === 150 && S.mag(5, 4) === 20, 'mag examples');
  ok(S.fov(40) === 4500 && S.fov(400) === 450 && S.fov(400) * 10 === S.fov(40), 'fov ∝ 1/mag');
  ok(S.cellsRow(8, 40, 160) === 2 && S.cellsAll(64, 40, 160) === 4 && S.cellsAll(16, 100, 400) === 1, 'cells in a row ∝ 1/mag, whole field ∝ 1/mag²');
  [0, 1, 2].forEach(ap => { let prev = 101; [20, 40, 50, 100, 150, 200, 400, 600].forEach(m => { const b = S.bri(m, ap); ok(b <= prev && b >= 0 && b <= 100, `bri falls as mag grows ap=${ap} m=${m}`); prev = b; }); });
  ok(S.bri(400, 2) > S.bri(400, 0), 'bigger aperture is brighter');
  // 方向：像在左上（x<0, y<0）→ 玻片往左上推 → 像回中央
  for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) {
    const st = { e: 10, o: 4, x, y, ap: 1 }, d = S.slideFor(x, y);
    ok(d[0] === Math.sign(x) && d[1] === Math.sign(y), `slideFor same direction as image ${x},${y}`);
    for (let i = 0; i < 3; i++) S.push(st, Math.sign(st.x), Math.sign(st.y));
    ok(st.x === 0 && st.y === 0, `pushing slide toward the image centers it ${x},${y}`);
  }
  { const st = { e: 10, o: 4, x: 0, y: 0, ap: 1 }; S.push(st, 1, 0); ok(st.x === -1 && st.y === 0, 'push slide right → image moves left (inverted)'); S.push(st, 0, -1); ok(st.y === 1, 'push slide up → image moves down'); }
  const q = { id: 't-sc1', sim: 'scope', kind: 'sim', mode: 'set', init: { e: 10, o: 4, x: -2, y: -1 }, goal: { mag: 400, ctr: 1 }, ans: '先把像移到中央，再換 40× 物鏡' };
  let st = fresh(q); ok(!chk(q, st), 'scope set: start state not correct');
  ok(!chk(q, run(q, [['so', '40']])), 'scope set: 400× but not centered is wrong');
  st = run(q, [['sp', '-1,-1'], ['sp', '-1,0'], ['so', '40']]); ok(chk(q, st) && st.x === 0 && st.y === 0, 'scope set: push toward upper-left then 40× → right');
  ok(!chk(q, run(q, [['sp', '1,1'], ['sp', '1,0'], ['so', '40']])), 'scope set: pushing the wrong way (opposite of image) is wrong');
  ok(!chk(q, run(q, [['sp', '-1,-1'], ['sp', '-1,0'], ['se', '15'], ['so', '10']])) , 'scope set: 150× ≠ 400×');
  ok(I7.scope.vals(q, run(q, [['so', '40']])).see === 0 && I7.scope.vals(q, run(q, [['sp', '-1,-1'], ['sp', '-1,0'], ['so', '40']])).see === 1, 'high power hides off-centre target until centred');
  const mc = { id: 't-sc2', sim: 'scope', mode: 'mc', opts: ['400 倍', '50 倍', '40 倍'], a: 0, hide: ['mag'] };
  ok(chk(mc, { pick: 0 }) && !chk(mc, { pick: 1 }), 'scope mc: pick === a');
  ok(!/總倍率/.test(I7.scope.html(mc, fresh(mc), false)), 'scope hide mag readout');
}

// ---- 🧫 figtap：點對 pin ----
{ const q = { id: 't-ft1', sim: 'figtap', mode: 'tap', vb: [400, 300], svg: '<rect width="400" height="300" fill="#fff"/>', pins: [{ id: 'wall', x: 60, y: 60, n: '細胞壁' }, { id: 'nuc', x: 200, y: 150, n: '細胞核' }, { id: 'chl', x: 320, y: 220, n: '葉綠體' }], a: 'nuc' };
  const F = I7.figtap;
  ok(!F.ready(q, fresh(q)) && !chk(q, fresh(q)), 'figtap: nothing picked → not ready, not right');
  ok(chk(q, run(q, [['pin', 'nuc']])) && !chk(q, run(q, [['pin', 'wall']])), 'figtap: right pin / wrong pin');
  ok(F.ans(q) === '細胞核', 'figtap ans = pin name');
  ok(q.pins.every(p => 2 * (p.r || F.R) >= 44), 'figtap pins ≥ 44 units');
  ok(2 * (F.R + F.SLOP) * 0.71 >= 44, 'figtap hit circle ≥ 44px when the figure is shrunk to 0.71 on a phone');
  const h = F.html(q, fresh(q), false); ok(q.pins.every((p, i) => h.includes(`aria-label="${i + 1} 號圓圈"`)), 'figtap: every pin has aria-label and number button');
}

// ---- 💧 osmo：擴散（溶質高→低）、滲透（水往濃的那邊）、細胞脹大／皺縮 ----
{ const O = I7.osmo;
  for (let L = 0; L <= O.MAX; L++) for (let R = 0; R <= O.MAX; R++) {
    ok(O.diffDir(L, R) === (L > R ? 'toR' : L < R ? 'toL' : 'none'), `diffusion high→low ${L},${R}`);
    ok(O.osmoDir(L, R) === (L > R ? 'toL' : L < R ? 'toR' : 'none'), `water moves toward higher solute ${L},${R}`);
    if (L !== R) ok(O.diffDir(L, R) !== O.osmoDir(L, R), `solute and water move opposite ways ${L},${R}`);
    ok(O.cellFate(L, R) === (R < L ? 'swell' : R > L ? 'shrink' : 'same'), `cell fate in=${L} out=${R}`);
  }
  ok(O.cellFate(2, 0) === 'swell' && O.cellFate(2, 5) === 'shrink', 'cell in fresh water swells; in salty water shrinks (醃菜)');
  const q = { id: 't-os1', sim: 'osmo', mode: 'set', init: { L: 2, R: 2, mem: 'cell' }, goal: { mem: 'cell', cell: 'shrink' }, lock: 1 };
  ok(!chk(q, fresh(q)), 'osmo set: start not shrinking');
  ok(chk(q, run(q, [['oc', 'R,1']])) && !chk(q, run(q, [['oc', 'R,-1']])), 'osmo set: saltier outside → shrink; fresher → not');
  const q2 = { id: 't-os2', sim: 'osmo', mode: 'set', init: { L: 1, R: 1, mem: 'osmo' }, goal: { water: 'toL' } };
  ok(chk(q2, run(q2, [['oc', 'L,2']])) && !chk(q2, run(q2, [['oc', 'R,2']])), 'osmo set: water toward left needs left more concentrated');
  ok(run(q2, [['or']]).run === 1 && run(q2, [['or'], ['oc', 'L,1']]).run === 0, 'osmo: changing concentration resets the run');
  ok(!/膜<\/span>/.test(O.html(q, fresh(q), false)) && /膜<\/span>/.test(O.html(q2, fresh(q2), false)), 'osmo lock hides membrane switch');
}

// ---- 📏 scale：放進自己的次方區間 ----
{ const S = I7.scale;
  ok(S.expOf(1e-10) === -10 && S.expOf(1e-7) === -7 && S.expOf(5e-5) === -5 && S.expOf(1.6) === 0 && S.expOf(1.28e7) === 7 && S.expOf(0.001) === -3, 'expOf: atom, virus, cell, person, earth, 1 mm');
  ok(S.axisOf({}).length === 18 && S.axisOf({})[0] === -10 && S.axisOf({ axis: [-9, 3] }).length === 13, 'default axis 10^-10..10^7');
  const items = [{ t: '原子', lo: -10, hi: -10 }, { t: '病毒', lo: -8, hi: -7 }, { t: '細胞', lo: -6, hi: -4 }, { t: '螞蟻', lo: -3, hi: -3 }, { t: '人', lo: 0, hi: 0 }, { t: '山', lo: 3, hi: 3 }, { t: '地球', lo: 7, hi: 7 }];
  const q = { id: 't-sc-1', sim: 'scale', mode: 'set', items };
  const sizes = [1e-10, 1e-7, 5e-5, 0.004, 1.6, 3000, 1.28e7];   // 公尺（示意）
  ok(items.every((it, i) => S.expOf(sizes[i]) >= it.lo && S.expOf(sizes[i]) <= it.hi), 'fixture intervals contain the sizes');
  const right = items.flatMap((it, i) => [['pick', String(i)], ['put', String(it.lo)]]);
  ok(chk(q, run(q, right)), 'scale: tap card then tap slot for every card → right');
  ok(!S.ready(q, fresh(q)) && S.ready(q, run(q, right)), 'scale ready only when all placed');
  const st = run(q, right.concat([['pick', '1'], ['put', '-6']])); ok(!chk(q, st), 'scale: virus moved to 10^-6 → wrong');
  ok(chk(q, run(q, [['pick', '1'], ['put', '-7']], run(q, right))), 'scale: hi end of interval is accepted');
  const b = run(q, right.concat([['pick', '0'], ['back']])); ok(b.at[0] === null && !chk(q, b), 'scale: put card back to pool');
  const h = S.html(q, fresh(q), false); ok(h.includes('data-dr') && h.includes('data-dt') && h.includes('aria-label="原子"') && h.includes('aria-label="10⁻⁸ 公尺"'), 'scale: draggable cards + tappable slots with aria-label');
}

// ---- 🧪 enz：酵素曲線 ----
{ const E = I7.enz;
  ['amy', 'pep'].forEach(k => { const o = E.ENZ[k];
    ok(E.rate(k, o.T, o.pH, 0) === 100, k + ' peak 100 at optimum');
    for (let T = 1; T <= o.T; T++) ok(E.rate(k, T, o.pH, 0) >= E.rate(k, T - 1, o.pH, 0), `${k} rate rises up to optimum T=${T}`);
    for (let T = o.T + 1; T <= 80; T++) ok(E.rate(k, T, o.pH, 0) <= E.rate(k, T - 1, o.pH, 0), `${k} rate falls after optimum T=${T}`);
    ok(E.rate(k, o.T - 15, o.pH, 0) > E.rate(k, o.T + 15, o.pH, 0), k + ' drops faster above optimum than below');
    for (let T = E.DEN; T <= 80; T++) ok(E.rate(k, T, o.pH, 0) === 0, `${k} denatured at ${T}°C`);
    for (let p = 1; p <= 13; p++) ok(E.rate(k, o.T, p, 0) <= 100 && (p === o.pH) === (E.rate(k, o.T, p, 0) === 100), `${k} pH optimum only at ${o.pH} (p=${p})`);
    ok(E.rate(k, o.T, o.pH, 1) === 0, k + ' dead stays 0 even at optimum');
  });
  ok(E.rate('amy', 37, 7, 0) > E.rate('amy', 37, 2, 0) && E.rate('pep', 37, 2, 0) > E.rate('pep', 37, 7, 0), 'amylase likes neutral, pepsin likes acid');
  const q = { id: 't-en1', sim: 'enz', mode: 'set', enz: 'amy', init: { T: 20 }, goal: { T: [32, 42], rate: [90, 100] } };
  ok(!chk(q, fresh(q)), 'enz set: 20°C not at optimum');
  ok(chk(q, run(q, [['et', '5'], ['et', '5'], ['et', '5'], ['et', '1'], ['et', '1']])), 'enz set: warm to 37°C → right');
  const rep = (k, v, n) => Array.from({ length: n }, () => [k, v]);
  const hot = run(q, [].concat(rep('et', '5', 8), rep('et', '-5', 4), rep('et', '-1', 3)));   // 20 → 60 → 37
  ok(hot.T === 37 && hot.dead === 1 && !chk(q, hot), 'enz: heated to 60 then cooled back to 37 → still denatured (enz misconception)');
  ok(chk(q, run(q, [['en']], hot)), 'enz: new tube at 37°C works again');
  ok(Object.keys(hot.rec).length > 5, 'enz records tried temperatures for the curve');
}

// ---- 🔗 link：有向邊集合 ----
{ const L = I7.link;
  ok(L.sameEdges([['a', 'b'], ['b', 'c']], [['b', 'c'], ['a', 'b']]), 'edge set ignores order');
  ok(!L.sameEdges([['a', 'b']], [['b', 'a']]), 'edge direction matters');
  ok(!L.sameEdges([['a', 'b']], [['a', 'b'], ['b', 'c']]) && !L.sameEdges([['a', 'b'], ['b', 'c']], [['a', 'b']]), 'missing / extra edge is wrong');
  ok(L.sameEdges([['a', 'b'], ['a', 'b']], [['a', 'b']]), 'duplicate edge counted once');
  const web = [['grass', 'rabbit'], ['grass', 'mouse'], ['rabbit', 'snake'], ['mouse', 'snake'], ['mouse', 'owl'], ['snake', 'owl']];
  const af = L.affected(web, 'snake'); ok(af.down.join() === 'owl' && af.up.sort().join() === 'mouse,rabbit', 'remove snake: owl loses food; rabbit & mouse lose a predator');
  ok(L.affected(web, 'grass').up.length === 0 && L.affected(web, 'grass').down.length === 2, 'remove producer');
  const nodes = [{ id: 'grass', t: '草', x: 120, y: 380 }, { id: 'rabbit', t: '兔', x: 300, y: 260 }, { id: 'snake', t: '蛇', x: 500, y: 150 }];
  const q = { id: 't-lk1', sim: 'link', mode: 'set', nodes, edges: [['grass', 'rabbit'], ['rabbit', 'snake']] };
  ok(!L.ready(q, fresh(q)) && !chk(q, fresh(q)), 'link: no edges yet');
  ok(chk(q, run(q, [['nd', 'grass'], ['nd', 'rabbit'], ['nd', 'rabbit'], ['nd', 'snake']])), 'link: tap A then B twice → right');
  ok(!chk(q, run(q, [['nd', 'rabbit'], ['nd', 'grass'], ['nd', 'rabbit'], ['nd', 'snake']])), 'link: reversed arrow (who eats whom) is wrong');
  const tog = run(q, [['nd', 'grass'], ['nd', 'rabbit'], ['nd', 'grass'], ['nd', 'rabbit']]); ok(tog.E.length === 0, 'link: same arrow again removes it');
  ok(run(q, [['nd', 'grass'], ['nd', 'grass']]).sel === null, 'link: tap same node again deselects');
  const del = run(q, [['nd', 'grass'], ['nd', 'rabbit'], ['nd', 'rabbit'], ['nd', 'snake'], ['nd', 'snake'], ['nd', 'grass'], ['del', '2']]); ok(chk(q, del), 'link: delete extra edge from list');
  // 拖拉＝unsel → 起點 → 終點（mount 的拖拉就是送這三個動作）
  ok(chk(q, run(q, [['nd', 'snake'], ['unsel'], ['nd', 'grass'], ['nd', 'rabbit'], ['unsel'], ['nd', 'rabbit'], ['nd', 'snake']])), 'link: drag replay ignores earlier selection');
  ok(L.ans(q) === '草 → 兔；兔 → 蛇', 'link ans text');
  const h = L.html(q, fresh(q), false); ok(nodes.every(n => h.includes(`aria-label="${n.t}"`)) && h.includes('data-dr="1" data-dt="1"'), 'link nodes: aria-label, drag source + drop target');
  // 手機版面：400 寬、框高 ≥ 62（0.71 倍 ≥ 44px）、框不重疊、不出界；同一列放不下的往下推；長名字折兩行
  { const wide = [{ id: 'a', t: '膝蓋下方的受器', x: 150, y: 110 }, { id: 'b', t: '感覺神經', x: 420, y: 110 }, { id: 'c', t: '斯文豪氏攀蜥', x: 330, y: 190 }, { id: 'd', t: '澤蛙', x: 100, y: 190 }, { id: 'e', t: '紅尾伯勞', x: 720, y: 200 }, { id: 'f', t: '全身各處', x: 400, y: 415 }];
    const Lw = L.layout({ nodes: wide }, false), Ln = L.layout({ nodes: wide }, true);
    ok(Lw.vb.join() === '800,460' && Lw.N.every((n, i) => n.x === wide[i].x && n.y === wide[i].y && n.h === 56 && n.L.length === 1), 'link wide layout unchanged');
    ok(Ln.vb[0] === 400 && Ln.N.every(n => n.h >= 62 && n.w >= 62 && n.x - n.w / 2 >= 0 && n.x + n.w / 2 <= 400 && n.y - n.h / 2 >= 0 && n.y + n.h / 2 <= Ln.vb[1]), 'link narrow: 400 wide, boxes ≥ 62 units, inside viewBox');
    ok(Ln.N.every((a, i) => Ln.N.every((b, j) => j <= i || Math.abs(a.x - b.x) >= (a.w + b.w) / 2 || Math.abs(a.y - b.y) >= (a.h + b.h) / 2)), 'link narrow: no boxes overlap');
    ok(Ln.N[0].L.length === 2 && Ln.N[0].L.join('') === '膝蓋下方的受器' && Ln.N[3].L.length === 1, 'link narrow: long name on two lines'); }
  const qm = { id: 't-lk2', sim: 'link', mode: 'mc', rm: true, nodes, show: q.edges, opts: ['兔', '草'], a: 1 };
  const sr = run(qm, [['nd', 'rabbit']]); ok(sr.rm === 'rabbit' && sr.E.length === 0 && /拿掉「兔」/.test(L.html(qm, sr, false)), 'link rm: tap removes species and shows who is affected');
  ok(chk(qm, { pick: 1 }) && !chk(qm, { pick: 0 }), 'link mc');
}

// ---- 🟩 punnett：配子 → 表頭 → 格子 → 比例 ----
{ const P = I7.punnett;
  ok(P.norm('aA') === 'Aa' && P.norm('OA') === 'AO' && P.norm('BA') === 'AB' && P.norm('aa') === 'aa', 'genotype normalised');
  ok(P.cells(['A', 'a'], ['A', 'a']).join() === 'AA,Aa,Aa,aa', 'Aa×Aa cells');
  ok(JSON.stringify(P.want({ p1: 'Aa', p2: 'Aa' })) === JSON.stringify({ AA: 1, Aa: 2, aa: 1 }), 'Aa×Aa = 1:2:1');
  ok(JSON.stringify(P.want({ p1: 'Aa', p2: 'aa' })) === JSON.stringify({ Aa: 2, aa: 2 }), 'Aa×aa = 1:1');
  const ph = { AA: '黃色', Aa: '黃色', aa: '綠色' };
  ok(JSON.stringify(P.want({ p1: 'Aa', p2: 'Aa', ph, ask: 'pheno' })) === JSON.stringify({ 黃色: 3, 綠色: 1 }), 'Aa×Aa phenotype 3:1');
  ok(P.cells(['A', 'O'], ['B', 'O']).sort().join() === 'AB,AO,BO,OO', 'ABO: AO×BO gives AB, AO, BO, OO');
  ok(P.genos({ p1: 'AO', p2: 'BO' }).join() === 'AA,AB,AO,BB,BO,OO' && P.genos({ p1: 'Aa', p2: 'Aa' }).join() === 'AA,Aa,aa', 'genotype buttons');
  // 用配子窮舉重算一次（跟元件不同算法）
  const enumCount = (p1, p2) => { const c = {}; for (const x of p1) for (const y of p2) { const g = [x, y].sort((m, n) => (m.toUpperCase() === m ? 0 : 1) - (n.toUpperCase() === n ? 0 : 1) || m.toUpperCase().localeCompare(n.toUpperCase())).join(''); c[g] = (c[g] || 0) + 1; } return c; };
  [['Aa', 'Aa'], ['Aa', 'aa'], ['AA', 'aa'], ['AO', 'BO'], ['AB', 'OO'], ['AA', 'BO']].forEach(([a, b]) => { const w = P.want({ p1: a, p2: b }), e = enumCount(a, b); ok(Object.keys(e).every(k => w[k] === e[k]) && Object.keys(w).length === Object.keys(e).length, `want = enumeration ${a}×${b}`); });
  const q = { id: 't-pn1', sim: 'punnett', mode: 'set', p1: 'Aa', p2: 'Aa', ph, ask: 'pheno' };
  const fill = [['al', 'A'], ['hd', '0'], ['al', 'a'], ['hd', '1'], ['al', 'A'], ['hd', '2'], ['al', 'a'], ['hd', '3'], ['gt', 'AA'], ['cl', '0'], ['gt', 'Aa'], ['cl', '1'], ['gt', 'Aa'], ['cl', '2'], ['gt', 'aa'], ['cl', '3']];
  const cnt = [['cn', '黃色|1'], ['cn', '黃色|1'], ['cn', '黃色|1'], ['cn', '綠色|1']];
  ok(!chk(q, run(q, fill)), 'punnett: cells filled but ratio not counted → wrong');
  ok(chk(q, run(q, fill.concat(cnt))), 'punnett: headers + cells + 3:1 → right');
  ok(!chk(q, run(q, fill.concat(cnt, [['cn', '綠色|1']]))), 'punnett: wrong count → wrong');
  const wrongCell = fill.slice(); wrongCell[11] = ['cl', '3']; wrongCell[15] = ['cl', '1'];
  ok(!chk(q, run(q, wrongCell.concat(cnt))), 'punnett: swapped cells → wrong');
  const q2 = { id: 't-pn2', sim: 'punnett', mode: 'set', p1: 'AO', p2: 'BB' };
  const sw = [['al', 'B'], ['hd', '0'], ['al', 'B'], ['hd', '1'], ['al', 'O'], ['hd', '2'], ['al', 'A'], ['hd', '3'], ['gt', 'BO'], ['cl', '0'], ['gt', 'BO'], ['cl', '1'], ['gt', 'AB'], ['cl', '2'], ['gt', 'AB'], ['cl', '3'], ['cn', 'AB|1'], ['cn', 'AB|1'], ['cn', 'BO|1'], ['cn', 'BO|1']];
  ok(chk(q2, run(q2, sw)), 'punnett: parent 2 on top, parent 1 on left also right (ABO)');
  const bad = sw.slice(); bad[5] = ['al', 'O']; ok(!chk(q2, run(q2, bad)), 'punnett: headers not the parents’ gametes → wrong');
  ok(run(q, [['al', 'A'], ['hd', '0'], ['hd', '0']]).hd[0] === null, 'punnett: tap filled header with nothing selected clears it');
  ok(P.ans(q2) === '格子：BO、BO、AB、AB；AB：BO＝2：2' || /AB：BO/.test(P.ans(q2)), 'punnett ans text: ' + P.ans(q2));
  const h = P.html(q, fresh(q), false); ok(h.includes('aria-label="親代甲的配子 A"') && h.includes('aria-label="第 1 列第 1 格：空的"') && (h.match(/data-dt/g) || []).length === 8, 'punnett: aria-labels, 4 headers + 4 cells are drop/tap targets');
}

// ---- 🗂️ key：一路是／否走到終點 ----
{ const K = I7.key;
  const key = { k1: { q: '有脊椎骨嗎？', y: 'k2', n: '無脊椎動物' }, k2: { q: '身上有毛嗎？', y: '哺乳類', n: 'k3' }, k3: { q: '身上有羽毛嗎？', y: '鳥類', n: '魚類' } };
  ok(K.leaves(key, 'k1').sort().join() === ['無脊椎動物', '哺乳類', '鳥類', '魚類'].sort().join(), 'leaves');
  ok(K.walk(key, 'k1', ['y', 'y']) === '哺乳類' && K.walk(key, 'k1', ['y', 'n', 'n']) === '魚類' && K.walk(key, 'k1', ['n']) === '無脊椎動物', 'walk');
  ok(K.walk(key, 'k1', ['n', 'y']) === null, 'walk past a leaf → null');
  K.leaves(key, 'k1').forEach(l => ok(K.walk(key, 'k1', K.pathTo(key, 'k1', l)) === l, 'pathTo/walk round trip ' + l));
  const q = { id: 't-ky1', sim: 'key', mode: 'set', key, card: { t: '蝙蝠', f: ['有脊椎骨', '身上有毛', '會飛'] }, a: '哺乳類' };
  ok(!K.ready(q, fresh(q)) && !chk(q, fresh(q)), 'key: not at a leaf yet');
  ok(chk(q, run(q, [['ky', 'y'], ['ky', 'y']])), 'key: bat → 哺乳類 (not 鳥類)');
  ok(!chk(q, run(q, [['ky', 'y'], ['ky', 'n'], ['ky', 'y']])), 'key: wrong branch → 鳥類 is wrong (taxon misconception)');
  ok(run(q, [['ky', 'y'], ['ky', 'y'], ['ky', 'y']]).path.length === 2, 'key: cannot step past a leaf');
  ok(chk(q, run(q, [['ky', 'n'], ['kb'], ['ky', 'y'], ['ky', 'y']])) && run(q, [['ky', 'y'], ['k0']]).path.length === 0, 'key: back / restart');
  const qb = { id: 't-ky2', sim: 'key', mode: 'mc', key, blank: 'k3', opts: ['身上有羽毛嗎？', '會飛嗎？'], a: 0 };
  const h = K.html(qb, fresh(qb), false); ok(h.includes('（？）') && !h.includes('身上有羽毛嗎？') && chk(qb, { pick: 0 }), 'key blank (補完分支) hides the node question');
}

// ---- 🐟 capture：M×C÷R 四捨五入 ----
{ const C = I7.capture;
  ok(C.est(20, 30, 6) === 100 && C.est(40, 50, 8) === 250 && C.est(30, 25, 7) === 107 && C.est(10, 10, 0) === null, 'estimate = round(M×C÷R)');
  ok(C.est(30, 25, 7) !== Math.round(30 + 25 - 7) && C.est(30, 25, 7) !== Math.round(30 * 7 / 25), 'not the wrong formulas');
  const q = { id: 't-cp1', sim: 'capture', mode: 'set', N: 200, M: 40, C: 50 };
  for (let k = 0; k < 20; k++) { const R = C.trial(q, k); ok(R >= 1 && R <= Math.min(q.M, q.C) && R === C.trial(q, k), 'trial in range and reproducible ' + k); }
  for (let s = 0; s < 30; s++) { const R = C.draw(100, 20, 30, s); ok(R >= 0 && R <= 20, 'draw range seed ' + s); }
  ok(C.draw(50, 50, 10, 1) === 10 && C.draw(50, 0, 10, 1) === 0, 'all marked / none marked');
  { let sum = 0; for (let s = 0; s < 400; s++) sum += C.draw(200, 40, 50, s * 7919); const mean = sum / 400; ok(Math.abs(mean - 10) < 1, 'average recaptured marked ≈ M×C÷N = 10, got ' + mean); }
  let st = run(q, [['c1'], ['c2']]); const R = st.rs[0];
  ok(!C.ready(q, st), 'capture: no answer yet');
  ok(chk(q, run(q, [['num', String(C.est(q.M, q.C, R))]], st)), 'capture: right estimate');
  ok(!chk(q, run(q, [['num', String(C.est(q.M, q.C, R) + 1)]], run(q, [['c1'], ['c2']]))), 'capture: off by one is wrong');
  const st2 = run(q, [['c1'], ['c2'], ['num', String(C.est(q.M, q.C, R))], ['c2']]);
  ok(st2.rs.length === 2 && st2.ans === null, 'capture: catching again needs a new answer');
  ok(chk(q, run(q, [['num', String(C.est(q.M, q.C, st2.rs[1]))]], st2)), 'capture: answer uses the latest catch');
  ok(!chk(q, run(q, [['c2']])), 'capture: cannot do the 2nd catch before marking');
  ok(C.ans(q).includes('≈ ' + C.est(q.M, q.C, C.trial(q, 0))), 'capture ans text');
}

// ---- 畫面：每個元件都畫得出來（作答中／作答後），按鈕都有字或 aria-label ----
const FIX = {
  scope: { id: 'h-sc', sim: 'scope', mode: 'set', goal: { mag: 100 } },
  figtap: { id: 'h-ft', sim: 'figtap', mode: 'tap', svg: '', pins: [{ id: 'p', x: 50, y: 50 }], a: 'p' },
  osmo: { id: 'h-os', sim: 'osmo', mode: 'set', goal: { water: 'toL' } },
  scale: { id: 'h-sl', sim: 'scale', mode: 'set', items: [{ t: '人', lo: 0, hi: 0 }] },
  enz: { id: 'h-en', sim: 'enz', mode: 'set', enz: 'pep', goal: { pH: [1, 3] } },
  link: { id: 'h-lk', sim: 'link', mode: 'set', nodes: [{ id: 'a', t: '口', x: 100, y: 100 }, { id: 'b', t: '食道', x: 300, y: 100 }], edges: [['a', 'b']] },
  punnett: { id: 'h-pn', sim: 'punnett', mode: 'set', p1: 'Aa', p2: 'aa' },
  key: { id: 'h-ky', sim: 'key', mode: 'set', key: { k: { q: '有毛嗎？', y: '貓', n: '魚' } }, card: { t: '貓' }, a: '貓' },
  capture: { id: 'h-cp', sim: 'capture', mode: 'set', N: 120, M: 30, C: 40 }
};
SIMS.forEach(k => { const q = FIX[k], C = I7.IMPL[k]; let st = fresh(q);
  if (k === 'capture') st = run(q, [['c1'], ['c2']], st);
  [false, true].forEach(done => { let h = ''; try { h = I7.page(C, q, st, done); } catch (e) { ok(false, k + ' html throws: ' + e.message); return; }
    ok(h.length > 100, `${k} renders (done=${done})`);
    const btns = h.match(/<button[^>]*>[^<]*<\/button>/g) || []; ok(btns.every(b => /aria-label="[^"]+"/.test(b) || />[^<\s][^<]*<\/button>/.test(b)), `${k} every button has text or aria-label (done=${done})`);
    ok(!/data-dr/.test(h) || /data-dt/.test(h), `${k}: anything draggable has tap targets (done=${done})`);
    if (done) ok(!/data-dr/.test(h) && !/data-ia="ok"/.test(h), `${k}: nothing to drag or submit after answering`);
    ok(!/role="img"[^>]*>(?:(?!<\/svg>).)*role="button"/.test(h), `${k}: no buttons hidden inside role=img`);
  });
  ok(C.chk(Object.assign({}, q, { mode: 'mc', opts: ['x', 'y'], a: 1 }), { pick: 1 }), k + ' mc mode uses pick');
  ok(typeof C.label === 'string' && C.label.length > 2, k + ' label');
});

// ---- 接線：register／暫時包一層 ----
{ const reg = {}, calls = [], M = { register: (k, impl) => { reg[k] = impl; }, mount: () => calls.push('old') }; I7.install(M);
  ok(SIMS.every(k => reg[k] === I7.IMPL[k]), 'install: uses register when present');
  M.mount(null, { kind: 'sim', sim: 'shadow' }, {}, {}); ok(calls.join() === 'old', 'install: old sims keep the old mount'); }
// interactive.js register 的契約（S-E）：init(q, st) 改 st、check、ansText、html(q, st, done, o)、act → true
SIMS.forEach(k => { const C = I7.IMPL[k], q = FIX[k], st = { _pre: 1 };
  ok(C.init(q, st) === st && st._pre === 1 && Object.keys(st).length > 1, k + ': init(q, st) fills st in place');
  ok(C.check === C.chk && typeof C.ansText === 'function' && C.act(q, st, 'nothing') === true, k + ': check / ansText / act→true'); });
{ const IA = require(path.join(__dirname, '..', 'mindmap', 'interactive.js'));
  if (typeof IA.register === 'function') {   // S-E 的 register 已接上：用真的 interactive.js 判分、初始化
    I7.install(IA);
    const qk = Object.assign({ kind: 'sim' }, FIX.key), qc = Object.assign({ kind: 'sim' }, FIX.capture);
    ok(IA.check(qk, { path: ['y'] }) === true && IA.check(qk, { path: ['n'] }) === false && IA.ansText(qk) === '貓' && IA.label(qk) === '🗂️ 檢索表', 'real interactive.js: register routes check / ansText / label');
    const s0 = IA.initState(qc); ok(Array.isArray(s0.rs) && s0.step === 0, 'real interactive.js: initState runs impl.init');
    ok(IA.label({ kind: 'sim', sim: 'shadow' }) === '🧪 實驗模擬', 'real interactive.js: old sim label unchanged');
    SIMS.forEach(k => { const qq = Object.assign({ kind: 'sim' }, FIX[k]); let h = ''; try { h = IA.html(qq, IA.initState(qq), {}); } catch (e) { h = 'ERR ' + e.message; }
      ok(h.includes(I7.IMPL[k].html(qq, I7.IMPL[k].init(qq), false).slice(0, 40)), k + ': interactive.js html() draws the impl (tap-only path) ' + h.slice(0, 60)); });
  } else console.log('interactive7: interactive.js 還沒有 register，只測備援');
}
{ const q = FIX.capture, st = run(q, [['c1'], ['c2'], ['num', '-10']]); ok(st.ans === 0, 'capture: number never below 0'); ok(run(q, [['num', '100'], ['num', '-1'], ['num', '10']], st).ans === 109, 'capture: ± buttons add up'); ok(run(q, [['num0']], st).ans === null, 'capture: clear'); }
{ const calls = [], M = { mount: () => calls.push('old-mount'), check: () => 'old-check', ansText: () => 'old-ans', label: () => 'old-label' };
  I7.install(M);
  const q7 = Object.assign({ kind: 'sim' }, FIX.key), q5 ={ kind: 'sim', sim: 'shadow', mode: 'mc' };
  ok(M.check(q5, {}) === 'old-check' && M.ansText(q5) === 'old-ans' && M.label(q5) === 'old-label', 'shim: old sims unchanged');
  ok(M.check(q7, { path: ['y'] }) === true && M.ansText(q7) === '貓' && M.label(q7) === '🗂️ 檢索表', 'shim: g7 sims routed to impl');
  M.mount(null, q5, {}, {}); ok(calls[0] === 'old-mount', 'shim: old mount still used for old sims');
}
ok(I7.IMPL.scope.ans({ mode: 'set', ans: '寫好的答案' }) === '寫好的答案', 'ans prefers q.ans');

console.log(`interactive7: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
