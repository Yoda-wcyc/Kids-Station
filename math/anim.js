/* anim.js — 🎬 動畫教學（2026-11-06）：按「下一步」一步一步播的數學動畫（SVG＋JS，無語音、不自動播）。
   每段一支 math/anim/<段>.js，登記到 ANIM.segs[段]：
     {id, title, icon, H:SVG 高, v0:{變數初值}, steps:[{t:說明文字, v:{這一步要變到的值}, ms?:毫秒, lin?:[線性變化的變數]}], draw(v, h) → SVG 內容字串, prac:[練習題 2～3 題]}
   畫面＝某一步的變數值（前面每一步的 v 疊上去），切換步時數字變數用補間動畫過渡（移動、伸長、旋轉、淡入都是變數），字串直接換。
   練習題 {q, calc, ans, why, row?, fields:[{lab?, suf?, neg?, t:'num'|'dec'|'frac'}] 或 opts:[選項]}；calc 給 test/anim.test.js 用暴力法重算。文字裡 [[n/d]]＝上下排的分數，次方、根號等見 parse。
   2026-12-22 國中：段名、單元、標題搬到登記表 math/anim/reg-g5／g7／g8／g9.js（subjects.js 也讀它）；這頁一次只載一段；清單一次只列一座島（?g=7）。
   「看完了」＝練習答對，記在本機 kids_anim（2026-11-19 起 seen 跟著同步：sync.js／syncmerge.js pg；rot 只在這台）：{seen:{段:時間}, rot:{段:輪到第幾題}}。 */
(function (G) {
  'use strict';
  const A = G.ANIM = G.ANIM || {};
  if (typeof module !== 'undefined' && module.exports) ['g5', 'g7', 'g8', 'g9'].forEach(x => require('./anim/reg-' + x + '.js'));   // 瀏覽器由 anim.html／index.html 先載
  // 登記表（math/anim/reg-<島>.js）：段名、單元、標題都在那裡。段名＝同步的格子（syncmerge.js animSlot：A＝0、AA＝26…），登記了就不能改名；中間可以空號，清單照表裡的順序排
  const REG = G.ANIM_REG || [], META = {}, UN = {};
  REG.forEach(R => { Object.assign(UN, R.units); (R.segs || []).forEach(([id, un, t, icon, wip]) => { META[id] = { id, g: R.g, units: un.split(','), t, icon, wip: !!wip }; }); });
  A.META = META; A.UNITS = UN;
  A.ORDER = Object.keys(META);
  const book = u => '〇一二三四五六七八九'[u[1]] + (u[2] === 'a' ? '上' : '下');   // g7a1 → 七上
  // 一座島（5＝五六年級、7、8、9）有哪幾冊、每冊哪幾段（wip 的不列）→ [{ n: '五上', ks: ['A', …] }]
  A.vols = g => { const o = []; A.ORDER.forEach(k => { const m = META[k], n = book(m.units[0]); if (m.g !== (g || 5) || m.wip) return; let v = o.find(x => x.n === n); if (!v) o.push(v = { n, ks: [] }); v.ks.push(k); }); return o; };
  A.segs = A.segs || {};

  // ================= SVG 小工具（各段 draw 用）=================
  const r1 = n => Math.round(n * 10) / 10;
  const vis = op => op == null || op > 0.01;
  const opa = op => op == null || op >= 0.99 ? '' : ` opacity="${r1(Math.max(0, op) * 100) / 100}"`;
  const HALO = ';paint-order:stroke;stroke:var(--an-paper,#fff);stroke-width:5px;stroke-linejoin:round';   // halo: 1＝字外面描一圈底色，壓在格線上也看得清楚
  const h = {
    // 顏色走變數：預設值＝淺色風格的原色；星空夜讀在 anim.html 換掉（不然深色字疊深色底）
    C: { ink: 'var(--an-ink,#263445)', mute: 'var(--an-mute,#9aa5b1)', pri: 'var(--an-pri,#ff8a3d)', priL: 'var(--an-priL,#ffe3cc)', ok: 'var(--an-ok,#2fb36d)', okL: 'var(--an-okL,#d7f3e3)', no: 'var(--an-no,#e5484d)', noL: 'var(--an-noL,#fde0e0)', blue: 'var(--an-blue,#3f74d6)', blueL: 'var(--an-blueL,#dbe7fb)', pur: 'var(--an-pur,#8a5cd6)', purL: 'var(--an-purL,#ece3fa)', paper: 'var(--an-paper,#fff)' },
    // 字的顏色另外一組、比圖形深（淺色風格橘、綠、灰的字才看得清楚）。h.text、h.frac 收到圖形色會自動換成這組；自己寫 <text> 才要直接用 h.T
    T: { pri: 'var(--an-t-pri,#a63c00)', ok: 'var(--an-t-ok,#0f6b3c)', mute: 'var(--an-t-mute,#56616d)', no: 'var(--an-t-no,#b4232a)', blue: 'var(--an-t-blue,#2a57b0)', pur: 'var(--an-t-pur,#6a3bbb)', on: 'var(--an-t-on,#10151c)' },   // on＝疊在橘、綠、紅實色塊上的字
    line: (x1, y1, x2, y2, o = {}) => vis(o.op) ? `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${o.c || h.C.ink}" stroke-width="${o.w || 2}" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${opa(o.op)}/>` : '',
    rect: (x, y, w, ht, o = {}) => vis(o.op) && w > 0 && ht > 0 ? `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(ht)}" rx="${o.rx || 0}" fill="${o.fill || 'none'}" stroke="${o.c || 'none'}" stroke-width="${o.w || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${opa(o.op)}/>` : '',
    circ: (cx, cy, r, o = {}) => vis(o.op) ? `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}" fill="${o.fill || h.C.ink}" stroke="${o.c || 'none'}" stroke-width="${o.w || 2}"${opa(o.op)}/>` : '',
    path: (d, o = {}) => vis(o.op) ? `<path d="${d}" fill="${o.fill || 'none'}" stroke="${o.c || 'none'}" stroke-width="${o.w || 2}" stroke-linejoin="round" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${opa(o.op)}/>` : '',
    poly: (pts, o = {}) => h.path('M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z', o),
    text: (x, y, s, o = {}) => vis(o.op) ? `<text x="${r1(x)}" y="${r1(y)}" font-size="${o.size || 18}" font-weight="${o.weight || 700}" fill="${inkOf(o.fill)}" text-anchor="${o.anchor || 'middle'}" style="--s:${o.size || 18}px${o.halo ? HALO : ''}"${opa(o.op)}>${esc(s)}</text>` : '',
    // 上下排的分數（SVG 裡）
    frac: (x, y, n, d, o = {}) => { const s = o.size || 18; return vis(o.op) ? `<g${opa(o.op)}>${h.text(x, y - s * 0.25, n, { size: s, fill: o.fill })}${h.line(x - s * 0.55, y, x + s * 0.55, y, { c: inkOf(o.fill), w: 2 })}${h.text(x, y + s * 0.95, d, { size: s, fill: o.fill })}</g>` : ''; },
    g: (op, inner, tf) => vis(op) && inner ? `<g${tf ? ` transform="${tf}"` : ''}${opa(op)}>${inner}</g>` : '',
    // 扇形角（圓心 cx,cy、從 a0 度轉 sw 度，SVG 座標：0°＝右、90°＝下）
    wedge: (cx, cy, rad, a0, sw, o = {}) => {
      if (!vis(o.op)) return '';
      const p = a => [cx + rad * Math.cos(a * Math.PI / 180), cy + rad * Math.sin(a * Math.PI / 180)], s = p(a0), e = p(a0 + sw);
      return h.path(`M${r1(cx)} ${r1(cy)}L${r1(s[0])} ${r1(s[1])}A${rad} ${rad} 0 ${sw > 180 ? 1 : 0} 1 ${r1(e[0])} ${r1(e[1])}Z`, o);
    },
    // 線段圖：一條切成 n 等份，前 on 份塗色（on 可以是小數，補間用）
    bar: (x, y, w, ht, n, on, o = {}) => {
      let s = h.rect(x, y, w, ht, { fill: o.bg || h.C.paper }) + h.rect(x, y, w * h.clamp01(on / n), ht, { fill: o.fill || h.C.priL });
      for (let i = 1; i < n; i++) s += h.line(x + w * i / n, y, x + w * i / n, y + ht, { c: o.c, w: 1.5 });
      return h.g(o.op, s + h.rect(x, y, w, ht, { c: o.c || h.C.ink, w: 2.5 }));
    },
    // 橫的大括線＋字：標「這一段是多少」；down＝放在圖的下面
    span: (x1, x2, y, s, o = {}) => { const d = o.down ? -8 : 8; return h.g(o.op, h.path(`M${r1(x1)} ${y + d}V${y}H${r1(x2)}V${y + d}`, { c: o.c || h.C.ink, w: 2.5 }) + h.text((x1 + x2) / 2, o.down ? y + (o.size || 22) + 2 : y - 8, s, { size: o.size || 22, fill: o.c })); },
    // ---------- 國中用（2026-12-22；用法見 作者規格.md 第 4 節）。點都寫成 [x, y] ----------
    // 數字 → 字串，負號用 −（U+2212）；d＝最多幾位小數
    n: (v, d) => { const p = Math.pow(10, d == null ? 2 : d), x = Math.round(v * p) / p; return (x < 0 ? '−' : '') + Math.abs(x); },
    mix: (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t],
    rot: (p, c, deg) => { const a = deg * Math.PI / 180, x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]; },   // 順時針轉 deg 度（螢幕上看）
    refl: (p, a, b, t) => { const dx = b[0] - a[0], dy = b[1] - a[1], k = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy); return h.mix(p, [a[0] + k * dx, a[1] + k * dy], 2 * (t == null ? 1 : t)); },   // 對直線 ab 翻過去；t 0→1＝摺的途中（0.5 在線上＝垂足）
    dist: (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]),
    seg: (p, q, o) => h.line(p[0], p[1], q[0], q[1], o),
    // 點＋名字；dx, dy＝名字離點多遠（字的中心）
    pt: (p, s, o = {}) => h.g(o.op, h.circ(p[0], p[1], o.r || 5, { fill: o.c }) + (s ? h.text(p[0] + (o.dx || 0), p[1] + (o.dy == null ? -20 : o.dy) + (o.size || 24) * 0.36, s, { size: o.size || 24, fill: o.c }) : '')),
    // 角 v（p→v→q 的那個小於 180 度的角）：弧＋字；n＝幾條弧（一樣大的角畫一樣多條）；fill＝淡底
    ang: (v, p, q, s, o = {}) => {
      if (!vis(o.op)) return '';
      const a0 = Math.atan2(p[1] - v[1], p[0] - v[0]); let d = Math.atan2(q[1] - v[1], q[0] - v[0]) - a0; d = Math.atan2(Math.sin(d), Math.cos(d));
      const r = o.r || 34, at = (R, a) => [v[0] + R * Math.cos(a), v[1] + R * Math.sin(a)], arc = R => { const a = at(R, a0), b = at(R, a0 + d); return `M${r1(a[0])} ${r1(a[1])}A${r1(R)} ${r1(R)} 0 0 ${d > 0 ? 1 : 0} ${r1(b[0])} ${r1(b[1])}`; };
      let g = o.fill ? h.path(arc(r) + `L${r1(v[0])} ${r1(v[1])}Z`, { fill: o.fill }) : '';
      for (let i = 0; i < (o.n || 1); i++) g += h.path(arc(r - i * 6), { c: o.c || h.C.ink, w: o.w || 3 });
      const m = at(o.lr || r + 24, a0 + d / 2), z = o.size || 24;
      return h.g(o.op, g + (s ? h.math(m[0], m[1] + z * 0.36, s, { size: z, fill: o.c }) : ''));
    },
    // 直角記號：頂點 v，兩邊往 p、q
    right: (v, p, q, o = {}) => { const s = o.s || 16, k = x => h.mix(v, x, s / h.dist(v, x)), a = k(p), b = k(q); return h.path(`M${r1(a[0])} ${r1(a[1])}L${r1(a[0] + b[0] - v[0])} ${r1(a[1] + b[1] - v[1])}L${r1(b[0])} ${r1(b[1])}`, { c: o.c || h.C.ink, w: o.w || 2.5, op: o.op }); },
    // 等長記號：線段 pq 中間畫 n 撇；arrow: 1＝改畫平行記號 ＞
    tick: (p, q, n, o = {}) => { const L = h.dist(p, q), ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L, m = h.mix(p, q, o.at == null ? 0.5 : o.at), s = o.s || 9; let g = ''; for (let i = 0; i < n; i++) { const k = (i - (n - 1) / 2) * 7, x = m[0] + ux * k, y = m[1] + uy * k; g += o.arrow ? h.path(`M${r1(x - ux * s - uy * s)} ${r1(y - uy * s + ux * s)}L${r1(x)} ${r1(y)}L${r1(x - ux * s + uy * s)} ${r1(y - uy * s - ux * s)}`, { c: o.c || h.C.ink, w: 3 }) : h.line(x - uy * s, y + ux * s, x + uy * s, y - ux * s, { c: o.c, w: 3 }); } return h.g(o.op, g); },
    // 箭頭線 p→q
    arrow: (p, q, o = {}) => { const L = h.dist(p, q); if (L < 1) return ''; const s = Math.min(o.s || 12, L), ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L, bx = q[0] - ux * s, by = q[1] - uy * s, c = o.c || h.C.ink; return h.g(o.op, h.line(p[0], p[1], bx, by, { c, w: o.w || 4, dash: o.dash }) + h.poly([q, [bx - uy * s * 0.6, by + ux * s * 0.6], [bx + uy * s * 0.6, by - ux * s * 0.6]], { fill: c })); },
    // 數線：const L = h.axis(x0, x1, y, 最小, 最大) → L.x(值)；L.draw()；L.dot()；L.hop()；L.ray()
    axis: (x0, x1, y, lo, hi) => {
      const X = v => x0 + (v - lo) / (hi - lo) * (x1 - x0);
      return { x: X, y,
        // step＝刻度、lab＝每幾格寫數字（0＝不寫）、size
        draw: (o = {}) => { const st = o.step || 1, z = o.size || 22; let g = h.arrow([x0 - 18, y], [x1 + 22, y], { w: 3, c: o.c }); for (let i = Math.ceil(lo / st - 1e-9); i * st <= hi + 1e-9; i++) { const v = i * st; g += h.line(X(v), y - 8, X(v), y + 8, { c: o.c, w: v === 0 ? 4 : 2 }) + ((o.lab == null ? 1 : o.lab) && i % (o.lab || 1) === 0 ? h.text(X(v), y + 14 + z, h.n(v), { size: z }) : ''); } return h.g(o.op, g); },
        dot: (v, s, o = {}) => h.g(o.op, h.circ(X(v), y, o.r || 9, { fill: o.open ? h.C.paper : o.c || h.C.pri, c: o.c || h.C.pri, w: 4 }) + (s ? h.math(X(v), y + (o.dy == null ? -20 : o.dy), s, { size: o.size || 24, fill: o.c || h.C.pri }) : '')),
        // 從 a 走到 b 的弧形箭頭，ht＝弧多高（負的畫在下面）、s＝寫在弧頂
        hop: (a, b, s, o = {}) => { const A1 = X(a), B1 = X(b), ht = o.ht == null ? 40 : o.ht, y0 = y - (ht < 0 ? -12 : 12), c = o.c || h.C.blue, d = B1 >= A1 ? 1 : -1; if (Math.abs(B1 - A1) < 2) return ''; return h.g(o.op, h.path(`M${r1(A1)} ${y0}Q${r1((A1 + B1) / 2)} ${r1(y0 - ht * 2)} ${r1(B1)} ${y0}`, { c, w: 4 }) + h.poly([[B1, y0], [B1 - d * 13, y0 - (ht < 0 ? -4 : 4) * 1], [B1 - d * 4, y0 - (ht < 0 ? -14 : 14)]], { fill: c }) + (s ? h.math((A1 + B1) / 2, y0 - ht - (ht < 0 ? -28 : 10), s, { size: o.size || 24, fill: c }) : '')); },
        // 不等式的解：從 v 往 d（1 右、-1 左）的粗線；open＝空心；k 0～1＝畫到多遠
        ray: (v, d, o = {}) => { const c = o.c || h.C.pri, e = d > 0 ? x1 + 14 : x0 - 14, k = o.k == null ? 1 : o.k; return h.g(o.op, h.arrow([X(v), y], [X(v) + (e - X(v)) * k, y], { c, w: 8, s: 18 }) + h.circ(X(v), y, 10, { fill: o.open ? h.C.paper : c, c, w: 4 })); }
      };
    },
    // 直角坐標：const P = h.plane(原點 x, 原點 y, 一格幾點, [x 最小, x 最大], [y 最小, y 最大]) → P.at(x, y) 換成圖上的點
    plane: (ox, oy, u, xr, yr, uy) => {
      const v = uy || u, at = (x, y) => [ox + x * u, oy - y * v];
      return { at, u, uy: v,
        // lab＝每幾格寫數字（0＝不寫）；name: 0＝不寫 x、y、O
        draw: (o = {}) => { let g = ''; for (let x = Math.ceil(xr[0]); x <= xr[1]; x++) g += h.line(ox + x * u, oy - yr[0] * v, ox + x * u, oy - yr[1] * v, { c: h.C.mute, w: 1, op: 0.55 }); for (let y = Math.ceil(yr[0]); y <= yr[1]; y++) g += h.line(ox + xr[0] * u, oy - y * v, ox + xr[1] * u, oy - y * v, { c: h.C.mute, w: 1, op: 0.55 });
          g += h.arrow([ox + xr[0] * u - 6, oy], [ox + xr[1] * u + 18, oy], { w: 3 }) + h.arrow([ox, oy - yr[0] * v + 6], [ox, oy - yr[1] * v - 18], { w: 3 });
          const k = o.lab == null ? 1 : o.lab, z = o.size || 22; if (k) { for (let x = Math.ceil(xr[0] / k) * k; x <= xr[1]; x += k) if (x) g += h.text(ox + x * u, oy + z + 2, h.n(x), { size: z, halo: 1 }); for (let y = Math.ceil(yr[0] / k) * k; y <= yr[1]; y += k) if (y) g += h.text(ox - 8, oy - y * v + z * 0.36, h.n(y), { size: z, halo: 1, anchor: 'end' }); }
          if (o.name !== 0) g += h.text(ox + xr[1] * u + 30, oy + 8, 'x', { size: 24 }) + h.text(ox + 18, oy - yr[1] * v - 8, 'y', { size: 24 }) + h.text(ox - 14, oy + z + 2, 'O', { size: z, halo: 1 });
          return h.g(o.op, g); },
        // 點 (x, y)；s＝名字或坐標，dx、dy 放遠一點避開別的字；guide: 1＝畫虛線到兩軸
        dot: (x, y, s, o = {}) => { const p = at(x, y), c = o.c || h.C.pri; return h.g(o.op, (o.guide ? h.line(p[0], p[1], p[0], oy, { c, w: 2.5, dash: '6 5' }) + h.line(p[0], p[1], ox, p[1], { c, w: 2.5, dash: '6 5' }) : '') + h.circ(p[0], p[1], o.r || 7, { fill: o.open ? h.C.paper : c, c, w: 3 }) + (s ? h.math(p[0] + (o.dx || 0), p[1] + (o.dy == null ? -20 : o.dy) + (o.size || 24) * 0.36, s, { size: o.size || 24, fill: c, anchor: o.anchor, halo: 1 }) : '')); },
        seg: (x1, y1, x2, y2, o) => h.seg(at(x1, y1), at(x2, y2), o),
        // y＝f(x) 的圖形：超出格子的部分自動切掉；k 0～1＝從左畫到哪裡
        fn: (f, o = {}) => { const a = o.from == null ? xr[0] : o.from, b0 = o.to == null ? xr[1] : o.to, b = a + (b0 - a) * (o.k == null ? 1 : o.k), N = o.n || 160, inn = y => y >= yr[0] - 1e-9 && y <= yr[1] + 1e-9; let d = '', on = 0, px, py; if (b <= a) return '';
          for (let i = 0; i <= N; i++) { const x = a + (b - a) * i / N, y = f(x), ok = isFinite(y) && inn(y); if (i && ok !== !!on && isFinite(y) && isFinite(py)) { const e = (ok ? py : y) > yr[1] ? yr[1] : yr[0], t = (e - py) / (y - py), c = at(px + (x - px) * t, e); d += (ok ? 'M' : 'L') + r1(c[0]) + ' ' + r1(c[1]); on = ok ? 1 : 0; } if (ok) { const c = at(x, y); d += (on ? 'L' : 'M') + r1(c[0]) + ' ' + r1(c[1]); on = 1; } else on = 0; px = x; py = y; }
          return d ? h.path(d, { c: o.c || h.C.pri, w: o.w || 5, dash: o.dash, op: o.op }) : ''; }
      };
    },
    // 代數磚：k＝'1'（u×u）、'x'（長的橫放）、'xv'（直放）、'xx'（大正方形）；neg: 1＝負的（紅色）；u＝1 的邊長（預設 30）、xl＝x 的長（預設 u 的 2.6 倍，故意不是整數倍）；lab: ''＝不寫字
    tile: (x, y, k, o = {}) => { const u = o.u || 30, xl = o.xl || u * 2.6, w = k === '1' || k === 'xv' ? u : xl, ht = k === '1' || k === 'x' ? u : xl, C = h.C, [f, c] = o.neg ? [C.noL, C.no] : k === '1' ? [C.priL, C.pri] : k === 'xx' ? [C.purL, C.pur] : [C.blueL, C.blue], s = o.lab == null ? (o.neg ? '−' : '') + (k === '1' ? '1' : k === 'xx' ? 'x^{2}' : 'x') : o.lab, z = Math.max(22, Math.min(28, u * 0.8)); return h.g(o.op, h.rect(x + 1, y + 1, w - 2, ht - 2, { fill: f, c, w: 2.5, rx: 4 }) + (s ? h.math(x + w / 2, y + ht / 2 + z * 0.36, s, { size: z, fill: c }) : '')); },
    // n 欄 m 列的格子（兩顆骰子、放回不放回）。fill(欄, 列)＝底色、text(欄, 列)＝字（都從 0 起算，可不給）；s＝一格多大
    grid: (x, y, n, m, s, o = {}) => { let g = ''; for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) { const t = o.text && o.text(c, r); g += h.rect(x + c * s, y + r * s, s, s, { fill: (o.fill && o.fill(c, r)) || h.C.paper, c: o.c || h.C.ink, w: o.w || 1.5 }) + (t != null && t !== '' && t !== false ? h.math(x + (c + 0.5) * s, y + (r + 0.5) * s + (o.size || 22) * 0.36, t, { size: o.size || 22 }) : ''); } return h.g(o.op, g); },
    // 圖裡的數學式（寫法同旁白）：y＝字的底線。每一塊字的寬度用估的再撐到剛好，六種風格的字型都對得齊。h.mathW＝整條多寬
    math: (x, y, s, o = {}) => { if (!vis(o.op)) return ''; const z = o.size || 26, b = lay(parse(s), z), a = o.anchor || 'middle', c = inkOf(o.fill); const g = b.d(a === 'middle' ? x - b.w / 2 : a === 'end' ? x - b.w : x, y, c); return h.g(o.op == null ? 1 : o.op, o.halo ? `<g style="${HALO}">${g}</g>` : g); },
    mathW: (s, size) => lay(parse(s), size || 26).w,
    lerp: (a, b, t) => a + (b - a) * t,
    // ---------- 新版面（look: 2，2026-12-28）用 ----------
    back: t => t <= 0 ? 0 : t >= 1 ? 1 : 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2),   // 彈一下再停
    pop: (x, y, p, inner) => p > 0 ? h.g(1, inner, `translate(${r1(x)} ${r1(y)}) scale(${h.back(p).toFixed(3)})`) : '',   // inner 以 (0, 0) 為中心畫，p 0→1 彈出來
    man: (x, y, z, c, op) => h.g(op, h.circ(0, -9, 8, { fill: c }) + h.path('M-12 14Q-12 1 0 1Q12 1 12 14Z', { fill: c }), `translate(${r1(x)} ${r1(y)}) scale(${z})`),   // 小人；z＝1 時高約 31
    band: (y, c, op) => h.rect(-900, y, 2440, 500, { fill: c, op }),   // 地面、桌面、水面：左右多畫一大塊，寬螢幕才滿版
    clamp01: t => Math.max(0, Math.min(1, t))
  };
  A.h = h;
  const TX = {}; Object.keys(h.T).forEach(k => { if (h.C[k]) TX[h.C[k]] = h.T[k]; });
  const inkOf = c => TX[c] || c || h.C.ink;   // 圖形色 → 字色
  // h.math 的排版：每一塊回 { w 寬, u 底線上多高, n 底線下多深, d(x, y, 色) → svg }。次方、下標最小 22（手機上才有 11px）
  const cw = c => /[0-9a-zA-Z]/.test(c) ? (/[mwMW]/.test(c) ? 0.88 : /[iljtfrI1]/.test(c) ? (c === '1' ? 0.58 : 0.42) : 0.6) : /[−+=]/.test(c) ? 0.66 : /[ .,:;|'()]/.test(c) ? 0.36 : 1;
  const run = (s, z) => { const w = [...s].reduce((n, c) => n + cw(c), 0) * z; return { w, u: z * 0.8, n: z * 0.2, d: (x, y, c) => s.trim() ? `<text x="${r1(x)}" y="${r1(y)}" font-size="${z}" font-weight="700" fill="${c}" text-anchor="start" textLength="${r1(w)}" lengthAdjust="spacingAndGlyphs" style="--s:${z}px">${esc(s)}</text>` : '' }; };
  const row = (bs) => ({ w: bs.reduce((n, b) => n + b.w, 0), u: Math.max(0, ...bs.map(b => b.u)), n: Math.max(0, ...bs.map(b => b.n)), d: (x, y, c) => bs.map(b => { const s = b.d(x, y, c); x += b.w; return s; }).join('') });
  const lay = (a, z) => row(a.map(t => {
    if (typeof t === 'string') return run(t, z);
    const sm = Math.max(22, Math.round(z * 0.7)), P = (i, q) => lay(t.p[i], q || z), ln = (x1, y1, x2, c) => h.line(x1, y1, x2, y1, { c, w: 2.5 });
    if (t.k === '^') { const b = P(0, sm), up = z * 0.42; return { w: b.w + 2, u: up + b.u, n: 0, d: (x, y, c) => b.d(x + 1, y - up, c) }; }
    if (t.k === '_') { const b = P(0, sm), dn = z * 0.26; return { w: b.w + 2, u: 0, n: dn + b.n, d: (x, y, c) => b.d(x + 1, y + dn, c) }; }
    if (t.k === '~') { const b = P(0); return { w: b.w, u: b.u + 7, n: b.n, d: (x, y, c) => b.d(x, y, c) + ln(x + 2, y - b.u - 4, x + b.w - 2, c) }; }
    if (t.k === '√') { const b = P(0), k = z * 0.55; return { w: b.w + k + 5, u: b.u + 8, n: b.n, d: (x, y, c) => h.path(`M${r1(x + 2)} ${r1(y - z * 0.3)}L${r1(x + k * 0.3)} ${r1(y - z * 0.36)}L${r1(x + k * 0.58)} ${r1(y + b.n)}L${r1(x + k)} ${r1(y - b.u - 5)}H${r1(x + k + b.w + 3)}`, { c, w: 2.5 }) + b.d(x + k + 1, y, c) }; }
    if (t.k === 'f') { const A1 = P(0), B1 = lay(t.p[1], z), w = Math.max(A1.w, B1.w) + 8, m = z * 0.32; return { w: w + 6, u: m + 5 + A1.n + A1.u, n: B1.u + B1.n + 5 - m, d: (x, y, c) => A1.d(x + 3 + (w - A1.w) / 2, y - m - 5 - A1.n, c) + ln(x + 3, y - m, x + 3 + w, c) + B1.d(x + 3 + (w - B1.w) / 2, y - m + 5 + B1.u, c) }; }
    const R = t.p.map((_, i) => P(i)), H = R.reduce((n, b) => n + b.u + b.n + 6, 0), k = 18, m = z * 0.32;   // 聯立：左邊大括號
    return { w: k + 6 + Math.max(...R.map(b => b.w)), u: H / 2 + m, n: H / 2 - m, d: (x, y, c) => { const t0 = y - m - H / 2, y1 = y - m, y2 = t0 + H; let g = h.path(`M${r1(x + k)} ${r1(t0 + 2)}Q${r1(x + k / 2)} ${r1(t0 + 2)} ${r1(x + k / 2)} ${r1(t0 + 14)}V${r1(y1 - 9)}Q${r1(x + k / 2)} ${r1(y1)} ${r1(x + 2)} ${r1(y1)}Q${r1(x + k / 2)} ${r1(y1)} ${r1(x + k / 2)} ${r1(y1 + 9)}V${r1(y2 - 14)}Q${r1(x + k / 2)} ${r1(y2 - 2)} ${r1(x + k)} ${r1(y2 - 2)}`, { c, w: 2.5 }), yy = t0; R.forEach(b => { g += b.d(x + k + 6, yy + 3 + b.u, c); yy += b.u + b.n + 6; }); return g; } };
  }));

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
  // ================= 數學式的寫法（旁白、題目、選項用 fmt；圖裡用 h.math）=================
  // [[3/4]] 分數、x^{2} 次方、a_{10} 下標、√{12} 根號、~{AB} 線段（上面一條線）、{{x＋y＝5;x－y＝1}} 聯立。可以互相包：[[√{3}/2]]
  // parse → 陣列：字串，或 { k: 種類, p: [每一格的陣列] }
  function parse(s) {
    s = String(s == null ? '' : s); const out = []; let buf = '';
    const grab = (i, op, cl) => { let d = 1, j = i; for (; j < s.length && d; j++) { if (s.startsWith(op, j)) { d++; j += op.length - 1; } else if (s.startsWith(cl, j)) { d--; j += cl.length - 1; } } return d ? -1 : j; };   // 對應的結尾（之後的位置）
    const split = (t, c) => { const a = ['']; let d = 0; for (const x of t) { if ('{[('.includes(x)) d++; if ('}])'.includes(x)) d--; if (x === c && !d) a.push(''); else a[a.length - 1] += x; } return a; };
    for (let i = 0; i < s.length;) {
      const two = s.substr(i, 2), pair = two === '[[' ? ['[[', ']]', '/', 'f'] : two === '{{' ? ['{{', '}}', ';', 's'] : null, one = /^[\^_√~]\{/.test(two) ? s[i] : '';
      let j = pair ? grab(i + 2, pair[0], pair[1]) : one ? grab(i + 2, '{', '}') : -1, p = null;
      if (j > 0) { p = pair ? split(s.slice(i + 2, j - 2), pair[2]) : [s.slice(i + 2, j - 1)]; if (pair && p.length < 2) p = null; }
      if (!p) { buf += s[i++]; continue; }
      if (buf) { out.push(buf); buf = ''; }
      out.push({ k: pair ? pair[3] : one, p: p.map(parse) }); i = j;
    }
    if (buf) out.push(buf);
    return out;
  }
  const HT = { f: p => `<span class="frc"><span>${p[0]}</span><span>${p.slice(1).join('/')}</span></span>`, s: p => `<span class="sys">${p.map(x => `<span>${x}</span>`).join('')}</span>`, '^': p => `<sup>${p}</sup>`, _: p => `<sub>${p}</sub>`, '√': p => `<span class="rt"><span class="rr"><i role="img" aria-label="根號">√</i><span>${p}</span></span></span>`, n: p => `<span class="nw">${p}</span>`, '~': p => `<span class="ov">${p}</span>` };
  const PT = { f: p => p.join('/'), s: p => p.join('、'), '^': p => p[0], _: p => p[0], '√': p => '√' + p, '~': p => p[0] };
  const walk = (a, leaf, M) => a.map(x => typeof x === 'string' ? leaf(x) : M[x.k](x.p.map(q => walk(q, leaf, M)))).join('');
  // 分數、根號前面的 −、± 跟後面包在一起，不留在上一行
  const tie = a => a.reduce((o, x) => { const l = o[o.length - 1]; if (typeof x !== 'string') { x = { k: x.k, p: x.p.map(tie) }; if ('f√'.includes(x.k) && typeof l === 'string' && /[−±]$/.test(l)) { o[o.length - 1] = l.slice(0, -1); x = { k: 'n', p: [[l.slice(-1), x]] }; } } o.push(x); return o; }, []);
  // 短的坐標 (3, 0)、比 8：12：15 包成 .nw，國中段不從中間換行；超過 12 字、標籤沒成對的照舊
  const NW = /[A-Z]?\((?:<[^>]*>|[^()<>一-鿿])*,(?:<[^>]*>|[^()<>一-鿿])*\)|(?:<[^>]*>|[0-9A-Za-z.−√])+(?:：(?:<[^>]*>|[0-9A-Za-z.−√])+)+/g;
  const paired = t => { let d = 0; for (const x of t.match(/<[^>]*>/g) || []) { d += x[1] === '/' ? -1 : 1; if (d < 0) return false; } return !d; };
  // 國中標題：折行先折在「：」後面，再來是「、，」後面，一段自己比一行寬才拆字（每段一個 inline-block）；2：3 這種比不算
  const cuts = (s, re) => s.replace(re, '$1\n').split('\n').filter(x => x), tp = x => `<span class="tp">${x}</span>`;
  const titleHtml = s => cuts(s, /([^0-9A-Za-z]：)/g).map(p => tp(cuts(p, /([、，])/g).map(x => tp(esc(x))).join(''))).join('');
  A.titleHtml = titleHtml;
  function heading(id, M) { const s = `🎬 ${id}　${M.t}`, e = document.getElementById('title'); if (M.g > 5) e.innerHTML = titleHtml(s); else e.textContent = s; }
  function fmt(s) {
    return walk(tie(parse(s)), esc, HT).replace(NW, t => {
      const [, a, m, b] = /^((?:<\/[^>]*>)*)(.*?)((?:<\/[^>]*>)*)$/.exec(t); let x = m, r = b; while (r && !paired(x)) { const k = r.indexOf('>') + 1; x += r.slice(0, k); r = r.slice(k); }   // 前後多吃到的結尾標籤還回去
      return paired(x) && x.replace(/<[^>]*>/g, '').length <= 12 ? `${a}<span class="nw">${x}</span>${r}` : t;
    });
  }
  function plain(s) { return walk(parse(s), String, PT); }
  A.parse = parse; A.fmt = fmt; A.plain = plain; A.esc = esc;

  // 第 i 步的畫面變數：v0 疊上第 0～i 步的 v（i＝-1 是開場前）
  function stateAt(S, i) { const v = Object.assign({}, S.v0); for (let k = 0; k <= i && k < S.steps.length; k++) Object.assign(v, S.steps[k].v); return v; }
  A.stateAt = stateAt;

  // 判分：fields 每格都要對；opts＝選一個。t：num 整數、dec 照字串（位數要寫到）、frac 分數（答案寫 '−7/5'；一樣大就算對，沒約分只提醒）。負號打 -、－、− 都可以
  const norm = s => String(s == null ? '' : s).trim().replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 65248)).replace(/[-－﹣–]/g, '−').replace(/[．]/g, '.').replace(/[／]/g, '/').replace(/^[+＋]/, '');
  function intOf(s) { s = norm(s); return /^−?\d+$/.test(s) ? +s.replace('−', '-') : null; }
  function fracOf(s) { const m = /^(−?)(\d+)(?:\/(−?)(\d+))?$/.exec(norm(s)); if (!m || (m[4] && !+m[4])) return null; return [(m[1] ? -1 : 1) * (m[3] ? -1 : 1) * m[2], +(m[4] || 1)]; }
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  function check(P, val) {
    if (P.opts) return val == null || val === '' ? { soft: true, msg: '先選一個。' } : { ok: +val === P.ans };
    const vs = val || []; let lazy = false;
    for (let i = 0; i < P.fields.length; i++) {
      const f = P.fields[i], s = norm(vs[i]);
      if (!s || s === '−' || (f.t === 'frac' && /^−?\//.test(s))) return { soft: true, msg: '每一格都要填。' };
      if (f.t === 'dec') { const a = norm(P.ans[i]); if (s !== a) return { ok: false, near: /^−?\d+(\.\d+)?$/.test(s) && +s.replace('−', '-') === +a.replace('−', '-') }; }
      else if (f.t === 'frac') { const a = fracOf(s), b = fracOf(P.ans[i]); if (!a || a[0] * b[1] !== b[0] * a[1]) return { ok: false }; if (gcd(a[0], a[1]) > 1) lazy = true; }
      else if (intOf(s) !== P.ans[i]) return { ok: false };
    }
    return lazy ? { soft: true, msg: '一樣大了，但還可以再約分。' } : { ok: true };
  }
  A.check = check;

  // 本機紀錄（seen 跟著同步，見檔頭）
  const KEY = 'kids_anim';
  function load() { try { const o = JSON.parse(localStorage.getItem(KEY)) || {}; return { seen: o.seen || {}, rot: o.rot || {} }; } catch (e) { return { seen: {}, rot: {} }; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* 私密模式 */ } }
  A.KEY = KEY; A.load = load;
  // 看完一段時彈出來的「學」標誌（1 秒；減少動態就直接停在最後一格）
  const LOGO = '<svg class="xue" viewBox="-14 -14 92 92" aria-hidden="true"><g class="xb"><circle cx="-6" cy="8" r="3" fill="#7EE2A8"/><circle cx="70" cy="6" r="3" fill="#8AD3FF"/><circle cx="72" cy="54" r="3" fill="#FF8A3D"/><circle cx="-8" cy="52" r="3" fill="#8a5cd6"/></g><g class="xm"><rect y="3.5" width="64" height="64" rx="14" fill="#e0a92e"/><rect width="64" height="64" rx="14" fill="#ffd166"/><path fill="#263445" d="M11.48 40.73H52.52V44.5H11.48ZM20.18 32.87H40.75V36.21H20.18ZM30.2 39.18H34.77V48.55Q34.77 50.17 34.32 51.05Q33.87 51.94 32.58 52.42Q31.32 52.86 29.46 52.93Q27.6 53 24.94 53Q24.78 52.09 24.34 51Q23.91 49.91 23.44 49.08Q24.68 49.13 25.88 49.15Q27.08 49.17 28.01 49.17Q28.93 49.16 29.27 49.16Q29.81 49.14 30.01 48.99Q30.2 48.83 30.2 48.41ZM39.58 32.87H40.7L41.67 32.63L44.33 35.02Q42.69 36.25 40.69 37.44Q38.69 38.63 36.56 39.69Q34.42 40.75 32.34 41.59Q31.99 41.02 31.32 40.31Q30.66 39.61 30.2 39.18Q31.89 38.51 33.69 37.55Q35.48 36.6 37.04 35.57Q38.61 34.54 39.58 33.67ZM12.35 27.04H51.83V36H47.22V30.47H16.76V36H12.35ZM44.96 12.28H49.38Q49.24 15 49.06 18.02Q48.88 21.04 48.65 23.87Q48.42 26.7 48.17 28.8H43.69Q43.99 26.63 44.25 23.79Q44.5 20.95 44.68 17.93Q44.87 14.91 44.96 12.28ZM38.23 12.28H46.77V15.28H38.23ZM24.09 11 26.05 13.73Q23.97 14.54 21.34 15.1Q18.71 15.66 16.64 15.99L15 13.41Q16.36 13.16 18.02 12.74Q19.67 12.33 21.29 11.86Q22.9 11.39 24.09 11ZM17.31 17.21H25.73V20.18H17.31ZM17.46 22.11H25.88V25.08H17.46ZM38.5 17.21H46.37V20.18H38.5ZM38.26 22.11H46.06V25.08H38.26ZM33.93 11.03 37 11.92Q35.48 14.01 33.12 15.88Q30.77 17.76 28.46 18.99Q28.07 18.55 27.3 17.88Q26.53 17.22 25.96 16.85Q28.31 15.78 30.47 14.26Q32.63 12.74 33.93 11.03ZM26.89 13.33 29.05 11.46Q30.5 12.11 32.07 12.99Q33.63 13.88 35.03 14.79Q36.42 15.71 37.32 16.52L35.04 18.59Q34.2 17.78 32.84 16.83Q31.47 15.88 29.92 14.96Q28.36 14.04 26.89 13.33ZM34 18.7 37.09 19.65Q35.46 21.88 32.98 23.87Q30.5 25.85 28.01 27.17Q27.64 26.7 26.89 25.97Q26.14 25.23 25.62 24.82Q28.03 23.73 30.34 22.13Q32.64 20.53 34 18.7ZM26.68 21.04 28.89 19.18Q30.39 19.91 32.03 20.86Q33.68 21.81 35.15 22.82Q36.62 23.83 37.55 24.72L35.2 26.82Q34.34 25.93 32.91 24.89Q31.48 23.86 29.85 22.84Q28.22 21.81 26.68 21.04ZM15 13.41 19.43 14.55 20.27 28.63H15.93Z"/></g></svg>';

  if (typeof module !== 'undefined' && module.exports) { module.exports = A; return; }

  // ================= 頁面（math/anim.html）=================
  A.page = function () {
    const $ = id => document.getElementById(id), id = (/[?&]id=([A-Z]{1,2})(?:&|$)/.exec(location.search) || [])[1], M = id && META[id], S = id && A.segs[id];
    const reduce = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
    const list = g => 'anim.html' + (g > 5 ? '?g=' + g : ''), NM = { 5: '', 7: '國一', 8: '國二', 9: '國三' };
    const kg = () => { try { const G = window.KidsGrades || window.top.KidsGrades; return G && G.allowed ? G : null; } catch (e) { return null; } };   // 帳號鎖定年級（清單只列看得到的冊）
    if (!M) {   // 清單：只列一座島（?g=7／8／9；沒寫＝五六年級），不載任何一段的檔
      const g = +(/[?&]g=([789])(?:&|$)/.exec(location.search) || [0, 5])[1], seen = load().seen, KG = kg(), V = A.vols(g).filter(v => !KG || KG.allowed('math', v.n)), left = v => v.ks.some(k => !seen[k]), last = Object.keys(seen).filter(k => META[k] && META[k].g === g).sort((a, b) => seen[b] - seen[a])[0];
      const on = V.find(v => v.ks.includes(last) && left(v)) || V.find(left) || V[0];   // 先打開最近在看的那一冊；看完了或沒看過＝第一個還沒看完的
      if (NM[g]) $('title').textContent = document.title = '🎬 ' + NM[g] + '數學動畫';
      $('lede').textContent = V.length ? '按「下一步」一步一步看，最後有 1 題練習，答對就打 ✓。' : '還沒有動畫。';
      $('list').hidden = false;
      const un = k => { const u = META[k].units[0], x = (UN[u.slice(0, 3)] || [])[u.slice(3) - 1]; return x ? `<small>${x[0]}　${esc(x[1])}</small>` : ''; };   // 國中：單元名
      $('list').innerHTML = V.map(v => `<details class="book"${v === on ? ' open' : ''}><summary class="tiles-h">📗 ${v.n}<span class="bk-n">看完 ${v.ks.filter(k => seen[k]).length}／${v.ks.length} 段</span></summary><div class="segs">` + v.ks.map(k => `<a class="card seg${seen[k] ? ' seen' : ''}" href="anim.html?id=${k}" data-seg="${k}"><span class="seg-i">${META[k].icon}</span><b>${k}　${esc(META[k].t)}</b>${un(k)}<small>${seen[k] ? '✓ 看完了' : '1 題練習'}</small></a>`).join('') + '</div></details>').join('');
      return;
    }
    if (!S && !A.tried) {   // 只載這一段的檔，載好再畫一次（直接點兩下開檔案也可以）
      A.tried = 1; heading(id, M);
      const el = document.createElement('script'); el.src = 'anim/' + id + '.js'; el.onload = el.onerror = () => A.page(); document.body.appendChild(el);
      return;
    }
    if (!S) { document.title = M.t; $('lede').innerHTML = `這一段現在打不開。請先看別段，或等一下再試。 <a class="btn" href="${list(M.g)}">🎬 動畫清單</a>`; return; }
    document.querySelector('.mu').classList.toggle('jh', M.g > 5);   // 國中：分數、根號多的行距放寬（A～AO 不動）
    document.querySelector('.mu').classList.toggle('v2', S.look === 2);   // 新版面：只有寫了 look: 2 的那幾段
    document.title = S.title;
    heading(id, M);
    $('play').hidden = false;
    const svg = $('svg');
    svg.setAttribute('viewBox', `0 0 640 ${S.H || 300}`);
    svg.setAttribute('aria-label', S.title + ' 動畫'); svg.style.setProperty('--ar', (S.H || 300) / 640);
    let i = 0, cur = stateAt(S, -1), raf = 0, pr = null, busy = false;
    const draw = v => { svg.innerHTML = S.draw(v, h); };
    function animate(to, ms, lin) {
      cancelAnimationFrame(raf); busy = true;
      const from = cur, dur = reduce() ? 0 : (ms || 900), t0 = performance.now();
      const frame = now => {
        const p = dur ? Math.min(1, Math.max(0, now - t0) / dur) : 1, e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2, v = {};
        Object.keys(to).forEach(k => { const a = from[k], b = to[k]; v[k] = typeof a === 'number' && typeof b === 'number' ? a + (b - a) * (lin && lin.indexOf(k) >= 0 ? p : e) : b; });
        cur = v; draw(v);
        if (p < 1) raf = requestAnimationFrame(frame); else busy = false;
      };
      if (dur) raf = requestAnimationFrame(frame); else frame(t0);
    }
    function show(n, back) {
      if (S.look === 2 && busy) cur = stateAt(S, i);   // 動到一半就按：這一步先直接到位，不然船和人會疊在一起
      i = n; const st = S.steps[i];
      $('cap').innerHTML = fmt(st.t);
      $('stepno').textContent = `第 ${i + 1} / ${S.steps.length} 步`;
      $('prev').disabled = i === 0;
      $('next').textContent = i === S.steps.length - 1 ? '練習一題 ▶' : '下一步 ▶';
      $('next').hidden = false; $('prac').hidden = true;
      animate(stateAt(S, i), back ? 700 : st.ms, back ? null : st.lin);
    }
    $('prev').onclick = () => { if (!$('prac').hidden) { show(i); return; } if (i > 0) show(i - 1, true); };
    $('next').onclick = () => { if (i < S.steps.length - 1) show(i + 1); else practice(); };
    $('again').onclick = () => { if (!$('prac').hidden) $('prac').hidden = true; busy = false; cur = stateAt(S, i - 1); show(i); };

    // 練習：2～3 題輪流
    function practice() {
      const rec = load(), n = rec.rot[id] || 0;
      pr = S.prac[n % S.prac.length]; rec.rot[id] = n + 1; save(rec);
      $('next').hidden = true; $('prac').hidden = false;
      $('stepno').textContent = '練習';
      const body = pr.opts ? `<div class="row">${pr.opts.map((o, j) => `<button type="button" class="btn opt" data-v="${j}" aria-pressed="false"><span>${fmt(o)}</span></button>`).join('')}</div>`
        : (x => pr.row ? `<div class="row one">${x.join('')}</div>` : x.map(y => `<div class="row">${y}</div>`).join(''))(pr.fields.map((f, j) => {
          const lab = f.lab || '答案', inp = (nm, w) => `<input class="num-in${w}" type="text" inputmode="${f.t === 'dec' ? 'decimal' : 'numeric'}" autocomplete="off" maxlength="10" aria-label="${esc(plain(lab) + nm)}">`;
          return `${f.lab ? `<b>${fmt(f.lab)}</b>` : ''}<span class="fld" data-f="${j}">${f.neg ? '<button type="button" class="btn pm" aria-label="換正負號">±</button>' : ''}${f.t === 'frac' ? `<span class="fr-in">${inp('分子', '')}${inp('分母', '')}</span>` : inp('', f.t === 'dec' ? ' wide' : '')}</span>${f.suf ? `<span class="suf">${fmt(f.suf)}</span>` : ''}`;
        }));   // neg: 1＝有 ± 鈕（iPad 的數字鍵盤沒有負號）；row: 1＝所有格子排同一行（坐標）
      $('prac').innerHTML = `<h2>✏️ 練習一題</h2><p class="q-text">${fmt(pr.q)}</p>${body}<p class="msg" id="pmsg" role="status" aria-live="polite"></p><div class="row"><button type="button" class="btn primary big" id="psub">確定</button></div><div id="pfb"></div>`;
      $('prac').querySelectorAll('.opt').forEach(b => { b.onclick = () => { $('prac').querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); }; });
      $('prac').querySelectorAll('.pm').forEach(b => { b.onclick = () => { const x = b.parentNode.querySelector('input'), v = norm(x.value); x.value = v[0] === '−' ? v.slice(1) : '−' + v; x.focus(); }; });
      $('psub').onclick = submit;
      $('prac').scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' });
    }
    function submit() {
      const val = pr.opts ? ($('prac').querySelector('.opt[aria-pressed="true"]') || { dataset: {} }).dataset.v : Array.prototype.map.call($('prac').querySelectorAll('[data-f]'), x => { const v = [...x.querySelectorAll('input')].map(y => y.value.trim()); return v[1] ? v.join('/') : v[0]; });   // 分母空著＝整數
      const r = check(pr, val), m = $('pmsg');
      if (r.soft) { m.textContent = r.msg; m.className = 'msg bad'; return; }
      m.textContent = ''; m.className = 'msg';
      if (r.ok) {
        const rec = load(); rec.seen[id] = Date.now(); save(rec);
        $('prac').querySelectorAll('input,.opt,.pm').forEach(x => { x.disabled = true; });
        $('psub').hidden = true;
        const ks = (A.vols(M.g).find(v => v.ks.includes(id)) || { ks: [] }).ks, nx = ks[ks.indexOf(id) + 1];   // 空號、還沒做好的自動跳過；不跨冊
        $('pfb').innerHTML = `<div class="fb ok" id="pdone">${S.look === 2 ? LOGO : ''}<div class="fbh">看完了 ✓</div><p>${fmt(pr.why)}</p></div><div class="acts"><a class="btn" href="${list(M.g)}">🎬 動畫清單</a>${nx ? `<a class="btn primary" href="anim.html?id=${nx}">下一段：${esc(META[nx].t)} ▶</a>` : ''}</div>`;
      } else {
        $('pfb').innerHTML = `<div class="fb no" id="pwrong"><div class="fbh">再想想 👀</div>${r.near ? '<p>數值一樣，但要寫到題目要的位數。</p>' : ''}<p>${fmt(pr.why)}</p><p class="muted">改好答案再按一次「確定」。</p></div>`;
      }
    }
    show(0);
    A._test = { step: () => i, prac: () => pr, cur: () => cur };   // 測試用
  };
})(typeof window !== 'undefined' ? window : globalThis);
