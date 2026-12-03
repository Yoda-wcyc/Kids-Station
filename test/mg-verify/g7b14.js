// 七下 6-3 三視圖：驗算（跟出題不同的算法）
// 視圖：把每一塊小方塊（體素）逐塊投影到平面上記下格子，再切掉空白邊；出題那邊用「每一直排的最高層數」。
// 由前視圖＋上視圖推塊數：暴力列舉上視圖每一格 1～3 層，留下前視圖、上視圖都對得上的，取最多／最少；出題那邊用公式。
const { R } = require('../../math/grade.js').H;
const voxels = h => { const v = []; h.forEach((row, r) => row.forEach((n, c) => { for (let z = 0; z < n; z++) v.push({ r, c, z }); })); return v; };
// 投影：回傳 '■□／■■'（列由上到下）
function project(h, dir) {
  const on = new Set();
  voxels(h).forEach(({ r, c, z }) => {
    if (dir === 'top') on.add(r + ',' + c);                    // 上視圖：列＝後 → 前，行＝左 → 右
    else if (dir === 'front') on.add((2 - z) + ',' + c);      // 前視圖：列＝高 → 低，行＝左 → 右
    else if (dir === 'left') on.add((2 - z) + ',' + r);       // 站在左邊看：圖的左邊是後面
    else on.add((2 - z) + ',' + (2 - r));                     // 站在右邊看：圖的左邊是前面
  });
  const rows = [0, 1, 2].filter(i => [0, 1, 2].some(j => on.has(i + ',' + j)));
  const cols = [0, 1, 2].filter(j => [0, 1, 2].some(i => on.has(i + ',' + j)));
  return rows.map(i => cols.map(j => (on.has(i + ',' + j) ? '■' : '□')).join('')).join('／');
}
const NAME = { front: '前視圖', top: '上視圖', left: '左視圖', right: '右視圖' };
// 前視圖每直排高度 F、上視圖 T → 所有可能的塊數
function possible(v) {
  const cells = []; v.T.forEach((row, r) => row.forEach((x, c) => { if (x) cells.push([r, c]); }));
  const out = new Set(), hs = new Array(cells.length).fill(1);
  for (;;) {
    const F = [0, 0, 0]; cells.forEach(([r, c], i) => { F[c] = Math.max(F[c], hs[i]); });
    if (F.every((x, c) => x === v.F[c])) out.add(hs.reduce((a, b) => a + b, 0));
    let i = 0; while (i < hs.length && hs[i] === 3) hs[i++] = 1;
    if (i === hs.length) break; hs[i]++;
  }
  return [...out];
}
module.exports = {
  front: v => project(v.h, 'front'),
  top: v => project(v.h, 'top'),
  side: v => project(v.h, v.dir),
  small: v => R(voxels(v.h).length),
  count: v => R(voxels(v.h).length),
  dir: v => { const hit = Object.keys(NAME).filter(d => project(v.h, d) === v.shown); return hit.length === 1 ? NAME[hit[0]] : null; },
  sq: v => R((project(v.h, v.dir).match(/■/g) || []).length),
  most: v => R(Math.max(...possible(v))),
  least: v => R(Math.min(...possible(v))),
  can: (v, q) => { const ok = possible(v), hit = q.ov.filter(x => ok.includes(x)); return hit.length === 1 ? hit[0] : null; }
};
