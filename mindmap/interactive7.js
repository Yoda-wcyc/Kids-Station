/* interactive7.js — 國一自然互動元件（S-U 包，docs/G7_SCIENCE_SPEC.md §4-6；2026-12-03）
 * 九個 sim（題目 kind:'sim'，沿用 ia 題目格式 FORMAT.md §8：{id, d, kind:'sim', sim, mode:'mc'|'set'|'tap', q, why, init?, opts?, a?, goal?, ans?, …}）：
 *   scope 顯微鏡  init {e:目鏡 5|10|15, o:物鏡 4|10|40, x, y:像離中央幾格（-3～3，右、下為正）, ap:光圈 0|1|2}；cell 細胞大小（微米，預設 100）；hide:['mag','fov','bri'] 藏讀數
 *                 set：goal 鍵＝e o mag ap x y ctr(1＝在中央) fov bri see；mc：問倍率、視野、方向
 *   figtap 構造點選  svg（SVG 內容字串）、vb:[寬,高]、pins:[{id, x, y, r?, n:名稱}]、a:pin id；mode 'tap'
 *   osmo 擴散與滲透  init {L, R:0～5 兩側溶質濃度, mem:'diff'|'osmo'|'cell'（cell：L＝細胞裡、R＝外面的水）}；lock 不給換膜；goal 鍵＝L R mem run sol water cell
 *   scale 尺度軸  items:[{t, lo, hi}]（10 的次方區間，公尺）、axis:[最小, 最大]（預設 [-10, 7]）；chk：每張卡放進自己的區間
 *   enz 酵素反應  enz:'amy'|'pep'、init {T, pH}；curve:true 直接畫整條曲線（不然畫試過的點）；goal 鍵＝T pH rate dead
 *   link 拖拉連線  nodes:[{id, t, x, y}]、vb:[寬,高]（預設 [800,460]）、edges:[[從,到]…]（set 的正解）、show:[[從,到]…]（mc 顯示用）、rm:true（點一個物種＝拿掉，看誰受影響）
 *   punnett 棋盤方格  p1、p2 親代基因型（'Aa'、'AO'）、ph:{基因型:表現型}、ask:'geno'|'pheno'（數哪一種比例，預設 geno）
 *   key 二分檢索表  key:{節點id:{q, y, n}}（y／n 指到下一個節點 id 或終點名稱）、start、card:{t, f:[特徵…]}、a:終點名稱；mc 可加 blank:節點id（補完分支）
 *   capture 捉放法  N 真正的族群數（畫面不顯示）、M 第一次撈到並做記號、C 第二次撈到；chk：輸入值＝round(M×C÷R)
 * 每個元件 impl＝{sim, label, init(q), chk(q, st), ans(q), ready(q, st), html(q, st, done), act(q, st, k, v), mount(box, q, st, o)}；chk 是純函式，node 可測（test/interactive7.test.js）。
 * 接線：MMInteractive 有 register（S-E 包 §4-2 S6）→ register(sim, impl)；還沒有 → 暫時把 MMInteractive 的 mount／check／ansText／label 包一層轉給 impl（不改 interactive.js 檔）。
 * 拖拉＝對「起點」「終點」各送一次點選動作（data-dr 起點、data-dt 終點），所以每個拖拉都有「點一下再點目的地」的替代；判分只看狀態。
 * 元件不存自己的紀錄（spec §4-6）：作答照心智圖互動題現行規則，由宿主 onAnswer 記。 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./interactive.js'));
  else { root.MMInteractive7 = factory(root.MMInteractive); root.MMInteractive7.install(root.MMInteractive); }
})(this, function (IA) {
  'use strict';
  var perm = IA.perm, meets = IA.meets, hash = IA.hash;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function bt(attr, txt, cls, dis) { return '<button type="button" class="ia-b' + (cls ? ' ' + cls : '') + '" ' + attr + (dis ? ' disabled' : '') + '>' + txt + '</button>'; }
  function sup(n) { return String(n).replace(/-/g, '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; }); }
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function ctl(lab, inner) { return '<div class="ia-ctl"><span class="lab">' + lab + '</span>' + inner + '</div>'; }
  function svgBtn(k, v, lab, done, inner, drag) { return '<g data-ia="' + k + '" data-v="' + esc(v) + '"' + (drag && !done ? ' data-dr="1" data-dt="1"' : '') + ' role="button"' + (done ? '' : ' tabindex="0"') + ' aria-label="' + esc(lab) + '">' + inner + '</g>'; }

  /* ---------- 🔬 scope 顯微鏡（g7a2、g7a3；e：mag fov move） ---------- */
  var EYE = [5, 10, 15], OBJ = [4, 10, 40], AP = ['小', '中', '大'], SC_MAX = 3, SC_STEP = 34;
  var DIRS = [[-1, -1, '↖', '左上'], [0, -1, '↑', '上'], [1, -1, '↗', '右上'], [-1, 0, '←', '左'], null, [1, 0, '→', '右'], [-1, 1, '↙', '左下'], [0, 1, '↓', '下'], [1, 1, '↘', '右下']];
  function mag(e, o) { return e * o; }                                  // 總倍率＝目鏡 × 物鏡（不是相加）
  function fov(m) { return Math.round(180000 / m); }                    // 視野直徑（微米）：倍率變幾倍，直徑變幾分之一
  function cellsRow(n0, m0, m1) { return n0 * m0 / m1; }                // 一排細胞數 ∝ 1／倍率
  function cellsAll(n0, m0, m1) { return n0 * (m0 / m1) * (m0 / m1); }  // 整個視野 ∝ 1／倍率²
  function bri(m, ap) { return Math.min(100, Math.round(100 * (ap + 1) / 3 * Math.sqrt(40 / m))); }   // 倍率高變暗、光圈大變亮（示意）
  function push(st, dx, dy) { st.x = clamp(st.x - dx, -SC_MAX, SC_MAX); st.y = clamp(st.y - dy, -SC_MAX, SC_MAX); }   // 像上下左右顛倒：玻片往哪推，像往反方向走
  function slideFor(x, y) { return [Math.sign(x) || 0, Math.sign(y) || 0]; }   // 像在哪邊，玻片就往哪邊推，像才會回中央
  function seen(st) { return mag(st.e, st.o) < 400 || (st.x === 0 && st.y === 0) ? 1 : 0; }   // 高倍（≥400×）視野小：沒先移到中央就看不到
  function scVals(q, st) { var m = mag(st.e, st.o); return { e: st.e, o: st.o, mag: m, ap: st.ap, x: st.x, y: st.y, ctr: st.x === 0 && st.y === 0 ? 1 : 0, fov: fov(m), bri: bri(m, st.ap), see: seen(st) }; }
  var scope = {
    label: '🔬 顯微鏡', mag: mag, fov: fov, cellsRow: cellsRow, cellsAll: cellsAll, bri: bri, push: push, slideFor: slideFor, vals: scVals, EYE: EYE, OBJ: OBJ,
    init: function (q) { return Object.assign({ e: 10, o: 4, x: 0, y: 0, ap: 1 }, q.init); },
    chk: function (q, st) { return meets(q.goal, scVals(q, st)); },
    html: function (q, st, d) {
      var v = scVals(q, st), s = 260 * (q.cell || 100) / v.fov, hide = q.hide || [], px = 150 + st.x * SC_STEP, py = 150 + st.y * SC_STEP, ts = Math.max(s, 18);
      var svg = '<svg class="ia-svg" viewBox="0 0 300 300" role="img" aria-label="顯微鏡視野"><defs><clipPath id="sc7c"><circle cx="150" cy="150" r="130"/></clipPath>' +
        (s >= 4 ? '<pattern id="sc7p" width="' + s + '" height="' + s * 0.7 + '" patternUnits="userSpaceOnUse" x="' + (px - s / 2) + '" y="' + (py - s * 0.35) + '"><rect x="1" y="1" width="' + (s - 2) + '" height="' + (s * 0.7 - 2) + '" rx="' + s * 0.15 + '" fill="#f4fbe9" stroke="#7aa85a" stroke-width="' + Math.max(1, s / 30) + '"/>' + (s >= 20 ? '<circle cx="' + s / 2 + '" cy="' + s * 0.35 + '" r="' + s * 0.08 + '" fill="#7aa85a"/>' : '') + '</pattern>' : '') + '</defs>' +
        '<g clip-path="url(#sc7c)"><rect width="300" height="300" fill="' + (s >= 4 ? 'url(#sc7p)' : '#e3efd6') + '"/>' +
        (v.see ? '<rect x="' + (px - ts / 2) + '" y="' + (py - ts * 0.35) + '" width="' + ts + '" height="' + ts * 0.7 + '" rx="' + ts * 0.15 + '" fill="#ffd9d4" stroke="#e5484d" stroke-width="3"/>' : '') +
        '<rect width="300" height="300" fill="#000" opacity="' + ((100 - v.bri) / 130).toFixed(2) + '"/></g><circle cx="150" cy="150" r="130" fill="none" stroke="#333" stroke-width="6"/><path d="M150 138v24M138 150h24" stroke="#c2410c" stroke-width="2"/></svg>';
      var pad = '<div class="ia7-pad" role="group" aria-label="推玻片">' + DIRS.map(function (x) { return x ? bt('data-ia="sp" data-v="' + x[0] + ',' + x[1] + '" aria-label="玻片往' + x[3] + '推"', x[2], '', d) : '<span>玻片</span>'; }).join('') + '</div>';
      var rd = [hide.indexOf('mag') < 0 ? '總倍率 <b>' + v.mag + '×</b>' : '', hide.indexOf('fov') < 0 ? '視野直徑約 <b>' + v.fov + '</b> 微米（µm）' : '', hide.indexOf('bri') < 0 ? '亮度 <b>' + v.bri + '</b>' : ''].filter(Boolean).join('・');
      return '<div class="ia-fig">' + svg + '</div><p class="ia-read">' + rd + (v.see ? '' : '<br>⚠️ 紅色那顆細胞不在視野裡：先換回低倍，把它移到中央') + '</p>' +
        ctl('目鏡', EYE.map(function (e) { return bt('data-ia="se" data-v="' + e + '" aria-label="目鏡 ' + e + ' 倍"', e + '×', st.e === e ? 'on' : '', d); }).join('')) +
        ctl('物鏡', OBJ.map(function (o) { return bt('data-ia="so" data-v="' + o + '" aria-label="物鏡 ' + o + ' 倍"', o + '×', st.o === o ? 'on' : '', d); }).join('')) +
        ctl('光圈', AP.map(function (t, i) { return bt('data-ia="sa" data-v="' + i + '" aria-label="光圈' + t + '"', t, st.ap === i ? 'on' : '', d); }).join('')) + pad;
    },
    act: function (q, st, k, v) { if (k === 'se') st.e = +v; else if (k === 'so') st.o = +v; else if (k === 'sa') st.ap = +v; else if (k === 'sp') { var a = v.split(','); push(st, +a[0], +a[1]); } }
  };

  /* ---------- 🧫 figtap 構造點選（g7a3 g7a9 g7a11 g7a13 g7a15 g7b3 g7b12） ---------- */
  var FT_R = 22, FT_SLOP = 11;   // 透明點擊圈半徑 33：手機上圖約縮成 0.71 倍，66×0.71 ≈ 47px ≥ 44；看得到的圈仍是 22
  var figtap = {
    label: '🧫 構造點選', R: FT_R, SLOP: FT_SLOP,
    init: function () { return { pick: null }; },
    chk: function (q, st) { return st.pick === q.a; },
    ready: function (q, st) { return st.pick != null; },
    ans0: function (q) { var p = (q.pins || []).filter(function (x) { return x.id === q.a; })[0]; return p ? p.n || p.id : q.a; },
    html: function (q, st, d) {
      var vb = q.vb || [400, 300];
      var pins = q.pins.map(function (p, i) {
        var r = p.r || FT_R, col = d ? (p.id === q.a ? '#22a565' : p.id === st.pick ? '#e5484d' : '#2b8fd6') : p.id === st.pick ? '#ff8a3d' : '#2b8fd6';
        return svgBtn('pin', p.id, (i + 1) + ' 號圓圈', d, '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + (r + FT_SLOP) + '" fill="transparent"/><circle cx="' + p.x + '" cy="' + p.y + '" r="' + r + '" fill="' + col + '" fill-opacity=".22" stroke="' + col + '" stroke-width="' + (p.id === st.pick ? 5 : 3) + '"/><text x="' + p.x + '" y="' + (p.y + 6) + '" text-anchor="middle" font-size="17" font-weight="800" fill="' + col + '">' + (i + 1) + '</text>');
      }).join('');
      return '<div class="ia-fig"><svg class="ia-svg" viewBox="0 0 ' + vb[0] + ' ' + vb[1] + '" role="group" aria-label="' + esc(q.alt || '構造示意圖') + '">' + q.svg + pins + '</svg></div>' +
        ctl('也可以按號碼：', q.pins.map(function (p, i) { var c = d ? (p.id === q.a ? 'r-ok' : p.id === st.pick ? 'r-no' : '') : st.pick === p.id ? 'on' : ''; return bt('data-ia="pin" data-v="' + esc(p.id) + '" aria-label="' + (i + 1) + ' 號圓圈"', (i + 1) + ' 號', c, d); }).join('')) +
        (q.mode === 'tap' && !d ? '<div class="ia-ctl">' + bt('data-ia="ok"', '✅ 確定', 'go', st.pick == null) + '</div>' : '');   // tap 的確定鈕自己畫（同社會地圖題）
    },
    act: function (q, st, k, v) { if (k === 'pin') st.pick = v; }
  };

  /* ---------- 💧 osmo 擴散與滲透（g7a4；e：diff osmo） ---------- */
  var OS_MAX = 5, MEM = { diff: '溶質能通過的膜（擴散）', osmo: '半透膜：只讓水通過（滲透）', cell: '把細胞放進水裡' };
  function diffDir(L, R) { return L > R ? 'toR' : L < R ? 'toL' : 'none'; }   // 溶質：濃度高 → 濃度低
  function osmoDir(L, R) { return L > R ? 'toL' : L < R ? 'toR' : 'none'; }   // 水：往溶質濃度高的那一邊
  function cellFate(inC, outC) { return outC < inC ? 'swell' : outC > inC ? 'shrink' : 'same'; }   // 外面比較淡 → 水進細胞 → 脹大
  function osVals(q, st) { return { L: st.L, R: st.R, mem: st.mem, run: st.run, sol: diffDir(st.L, st.R), water: osmoDir(st.L, st.R), cell: cellFate(st.L, st.R) }; }
  function dots(n, x0, y0, col) { var o = ''; for (var i = 0; i < n; i++) o += '<circle cx="' + (x0 + (i % 5) * 26 + ((i / 5 | 0) % 2) * 13) + '" cy="' + (y0 + (i / 5 | 0) * 24) + '" r="7" fill="' + col + '"/>'; return o; }
  var DIRT = { toL: '往左邊', toR: '往右邊', none: '兩邊一樣多，看起來不動' }, FATE = { swell: '脹大', shrink: '皺縮變小', same: '大小不變' };
  var osmo = {
    label: '💧 擴散與滲透', diffDir: diffDir, osmoDir: osmoDir, cellFate: cellFate, vals: osVals, MAX: OS_MAX,
    init: function (q) { return Object.assign({ L: 3, R: 1, mem: 'osmo', run: 0 }, q.init); },
    chk: function (q, st) { return meets(q.goal, osVals(q, st)); },
    html: function (q, st, d) {
      var v = osVals(q, st), cell = st.mem === 'cell', o = '<rect width="400" height="240" fill="#fbfaf6"/>', msg = '';
      if (cell) {
        var r = st.run ? { swell: 74, shrink: 44, same: 60 }[v.cell] : 60;
        o += '<rect x="20" y="20" width="360" height="200" rx="18" fill="#dff1ff" stroke="#3b8fd9" stroke-width="3"/>' + dots(st.R * 3, 34, 40, '#3b8fd9') +
          '<circle cx="250" cy="120" r="' + r + '" fill="#fff4d6" stroke="#c99a2e" stroke-width="4"' + (st.run && v.cell === 'shrink' ? ' stroke-dasharray="6 4"' : '') + '/>' + dots(st.L * 2, 226, 104, '#c2410c');
        if (st.run) msg = '細胞' + FATE[v.cell] + (v.cell === 'same' ? '' : '：水' + (v.cell === 'swell' ? '進到細胞裡' : '從細胞裡跑出來'));
      } else {
        var shift = st.run && st.mem === 'osmo' ? { toL: 24, toR: -24, none: 0 }[v.water] : 0, avg = (st.L + st.R) / 2, nl = st.run && st.mem === 'diff' ? Math.round(avg * 4) : st.L * 4, nr = st.run && st.mem === 'diff' ? Math.round(avg * 4) : st.R * 4;
        o += '<rect x="30" y="' + (70 - shift) + '" width="170" height="' + (150 + shift) + '" fill="#dff1ff"/><rect x="200" y="' + (70 + shift) + '" width="170" height="' + (150 - shift) + '" fill="#dff1ff"/>' +
          '<path d="M30 30V220H370V30" fill="none" stroke="#5b6b7b" stroke-width="4"/><path d="M200 30V220" stroke="#8350d6" stroke-width="4" stroke-dasharray="8 6"/>' +
          dots(nl, 50, 110, '#c2410c') + dots(nr, 220, 110, '#c2410c') + '<text x="115" y="24" text-anchor="middle" font-size="15" font-weight="800">左</text><text x="285" y="24" text-anchor="middle" font-size="15" font-weight="800">右</text>';
        if (st.run) msg = st.mem === 'diff' ? '溶質' + DIRT[v.sol] + '擴散' : '水' + DIRT[v.water] + '移動';
      }
      var nm = cell ? ['細胞裡', '外面的水'] : ['左邊', '右邊'];
      return '<div class="ia-fig"><svg class="ia-svg" viewBox="0 0 400 240" role="img" aria-label="' + esc(MEM[st.mem]) + '">' + o + '</svg></div><p class="ia-read">' + (msg ? '<b>' + msg + '</b>' : '按「放一段時間」看看會怎樣') + '</p>' +
        (q.lock ? '' : ctl('膜', Object.keys(MEM).map(function (k) { return bt('data-ia="om" data-v="' + k + '"', MEM[k], st.mem === k ? 'on' : '', d); }).join(''))) +
        ['L', 'R'].map(function (s, i) { return ctl(nm[i] + '溶質濃度', bt('data-ia="oc" data-v="' + s + ',-1" aria-label="' + nm[i] + '濃度減少"', '➖', '', d || st[s] <= 0) + '<b>' + st[s] + '</b>' + bt('data-ia="oc" data-v="' + s + ',1" aria-label="' + nm[i] + '濃度增加"', '➕', '', d || st[s] >= OS_MAX)); }).join('') +
        '<div class="ia-ctl">' + bt('data-ia="or"', st.run ? '↩ 回到一開始' : '▶ 放一段時間', '', d) + '</div>';
    },
    act: function (q, st, k, v) {
      if (k === 'om') { st.mem = v; st.run = 0; }
      else if (k === 'oc') { var a = v.split(','); st[a[0]] = clamp(st[a[0]] + (+a[1]), 0, OS_MAX); st.run = 0; }
      else if (k === 'or') st.run = st.run ? 0 : 1;
    }
  };

  /* ---------- 📏 scale 尺度軸（g7a6；e：unit sci） ---------- */
  var UNIT = { '-9': '1 奈米', '-6': '1 微米', '-3': '1 毫米', '0': '1 公尺', '3': '1 公里' };
  function expOf(m) { return Math.floor(Math.log10(m) + 1e-9); }   // 長度（公尺）落在 10 的幾次方那一格
  function axisOf(q) { var a = q.axis || [-10, 7], out = []; for (var e = a[0]; e <= a[1]; e++) out.push(e); return out; }
  var scale = {
    label: '📏 尺度軸', expOf: expOf, axisOf: axisOf,
    init: function (q) { return { at: q.items.map(function () { return null; }), sel: null }; },
    chk: function (q, st) { return q.items.every(function (it, i) { var e = st.at[i]; return e != null && e >= it.lo && e <= it.hi; }); },
    ready: function (q, st) { return st.at.every(function (e) { return e != null; }); },
    ans0: function (q) { return q.items.map(function (it) { return it.t + '：10' + sup(it.lo) + (it.hi !== it.lo ? '～10' + sup(it.hi) : '') + ' 公尺'; }).join('；'); },
    html: function (q, st, d) {
      function card(i) { var it = q.items[i], e = st.at[i], c = d ? (e >= it.lo && e <= it.hi ? ' r-ok' : ' r-no') : st.sel === i ? ' sel' : ''; return '<button type="button" class="ia-card' + c + '" data-ia="pick" data-v="' + i + '"' + (d ? ' disabled' : ' data-dr="1"') + ' aria-label="' + esc(it.t) + '">' + esc(it.t) + '</button>'; }
      var pool = perm('sc:' + q.id, q.items.length).filter(function (i) { return st.at[i] == null; });
      return '<div class="ia7-slots">' + axisOf(q).map(function (e) {
        var lab = '10' + sup(e) + ' 公尺' + (UNIT[e] ? '（' + UNIT[e] + '）' : '');
        return '<div class="ia7-slot" data-ia="put" data-v="' + e + '"' + (d ? '' : ' data-dt="1" role="button" tabindex="0"') + ' aria-label="' + esc(lab) + '"><small>' + lab + '</small>' + q.items.map(function (x, i) { return st.at[i] === e ? card(i) : ''; }).join('') + '</div>';
      }).join('') + '</div>' +
        (d ? '' : '<div class="ia-pool" data-ia="back" data-dt="1" role="button" tabindex="0" aria-label="放回卡片區">' + (pool.map(card).join('') || '<span class="ia-hint">卡片都放好了，按「就是這樣」</span>') + '</div><p class="ia-hint">把卡片拖到尺度軸上；或先點一張卡片，再點要放的格子。</p>');
    },
    act: function (q, st, k, v) {
      if (k === 'pick') st.sel = st.sel === +v ? null : +v;
      else if (k === 'put' && st.sel != null) { st.at[st.sel] = +v; st.sel = null; }
      else if (k === 'back' && st.sel != null) { st.at[st.sel] = null; st.sel = null; }
      else if (k === 'unsel') st.sel = null;
    }
  };

  /* ---------- 🧪 enz 酵素反應（g7a8；e：enz var） ---------- */
  var ENZ = { amy: { n: '唾液澱粉酶', s: '澱粉', T: 37, pH: 7 }, pep: { n: '胃蛋白酶', s: '蛋白質', T: 37, pH: 2 } }, DEN = 60, T_MAX = 80;
  // 相對反應速率 0～100（示意）：最適溫度最快；低溫慢慢變慢，高溫掉得快；到 DEN 以上失去活性（dead），降溫也回不來
  function enzRate(k, T, pH, dead) { var E = ENZ[k] || ENZ.amy; if (dead || T >= DEN) return 0; var a = (T - E.T) / (T <= E.T ? 18 : 9), b = (pH - E.pH) / 2; return Math.round(100 * Math.exp(-a * a - b * b)); }
  function enVals(q, st) { return { T: st.T, pH: st.pH, dead: st.dead, rate: enzRate(q.enz, st.T, st.pH, st.dead) }; }
  function enRec(q, st) { st.rec[st.T] = enzRate(q.enz, st.T, st.pH, st.dead); }
  var enz = {
    label: '🧪 酵素反應', ENZ: ENZ, DEN: DEN, rate: enzRate, vals: enVals,
    init: function (q) { var st = Object.assign({ T: 20, pH: (ENZ[q.enz] || ENZ.amy).pH, dead: 0 }, q.init); st.rec = {}; if (st.T >= DEN) st.dead = 1; enRec(q, st); return st; },
    chk: function (q, st) { return meets(q.goal, enVals(q, st)); },
    html: function (q, st, d) {
      var E = ENZ[q.enz] || ENZ.amy, v = enVals(q, st), X = function (T) { return 40 + T * 340 / T_MAX; }, Y = function (r) { return 190 - r * 1.6; }, o = '', T;
      o += '<rect width="400" height="230" fill="#fbfaf6"/><path d="M40 20V190H385" fill="none" stroke="#5b6b7b" stroke-width="2"/>';
      for (T = 0; T <= T_MAX; T += 10) o += '<text x="' + X(T) + '" y="208" text-anchor="middle" font-size="12">' + T + '</text>';
      o += '<text x="385" y="225" text-anchor="end" font-size="12" font-weight="800">溫度（°C）</text><text x="44" y="16" font-size="12" font-weight="800">反應速率（相對值）</text>';
      var pts = [];
      if (q.curve) for (T = 0; T <= T_MAX; T += 2) pts.push([T, enzRate(q.enz, T, st.pH, 0)]);
      else pts = Object.keys(st.rec).map(Number).sort(function (a, b) { return a - b; }).map(function (t) { return [t, st.rec[t]]; });
      o += '<polyline points="' + pts.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' ') + '" fill="none" stroke="#2b8fd6" stroke-width="3"/>' + (q.curve ? '' : pts.map(function (p) { return '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="4" fill="#2b8fd6"/>'; }).join(''));
      o += '<circle cx="' + X(st.T) + '" cy="' + Y(v.rate) + '" r="8" fill="' + (st.dead ? '#e5484d' : '#ff8a3d') + '" stroke="#fff" stroke-width="2"/>';
      var tm = v.rate >= 5 ? E.s + '約 ' + Math.round(200 / v.rate) + ' 分鐘分解完' : E.s + '很久都不會分解完';
      return '<div class="ia-fig"><svg class="ia-svg" viewBox="0 0 400 230" role="img" aria-label="' + esc(E.n) + '的反應速率和溫度的關係">' + o + '</svg></div>' +
        '<p class="ia-read">' + esc(E.n) + '・溫度 <b>' + st.T + '°C</b>・pH <b>' + st.pH + '</b>・反應速率 <b>' + v.rate + '</b>（' + tm + '）' + (st.dead ? '<br>⚠️ 這支試管加熱到 ' + DEN + '°C 以上，酵素已失去活性；降溫也回不來' : '') + '</p>' +
        ctl('溫度', [-5, -1, 1, 5].map(function (x) { return bt('data-ia="et" data-v="' + x + '" aria-label="溫度' + (x > 0 ? '升高 ' : '降低 ') + Math.abs(x) + ' 度"', (x > 0 ? '+' : '−') + Math.abs(x) + '°', '', d || (x < 0 ? st.T <= 0 : st.T >= T_MAX)); }).join('')) +
        ctl('酸鹼（pH）', bt('data-ia="ep" data-v="-1" aria-label="pH 減少 1（變酸）"', '➖ 酸', '', d || st.pH <= 1) + bt('data-ia="ep" data-v="1" aria-label="pH 增加 1（變鹼）"', '鹼 ➕', '', d || st.pH >= 13)) +
        '<div class="ia-ctl">' + bt('data-ia="en"', '🧪 換一支新試管', '', d || !st.dead) + '</div>';
    },
    act: function (q, st, k, v) {
      if (k === 'et') { st.T = clamp(st.T + (+v), 0, T_MAX); if (st.T >= DEN) st.dead = 1; enRec(q, st); }
      else if (k === 'ep') { st.pH = clamp(st.pH + (+v), 1, 13); st.rec = {}; enRec(q, st); }   // 換酸鹼＝另一條曲線，重新記
      else if (k === 'en') { st.dead = st.T >= DEN ? 1 : 0; enRec(q, st); }
    }
  };

  /* ---------- 🔗 link 拖拉連線（g7a5 g7a10 g7a13 g7a15 g7b15；e：digest vessel circ nerve chain） ---------- */
  function ek(e) { return e[0] + '→' + e[1]; }
  function sameEdges(a, b) { var A = {}, B = {}; a.forEach(function (e) { A[ek(e)] = 1; }); b.forEach(function (e) { B[ek(e)] = 1; }); var ka = Object.keys(A).sort().join('|'), kb = Object.keys(B).sort().join('|'); return ka === kb; }
  // 食物網（箭頭＝能量流向，被吃的 → 吃的）：拿掉 x 之後，吃 x 的食物變少（down）、x 吃的少了天敵（up）
  function affected(E, x) { return { down: E.filter(function (e) { return e[0] === x; }).map(function (e) { return e[1]; }), up: E.filter(function (e) { return e[1] === x; }).map(function (e) { return e[0]; }) }; }
  // 手機（視窗 < 600）：原本 800 寬的圖縮到 0.36 倍，字只剩 7px。改畫 400 寬：左右照比例壓、上下拉開到框不重疊；長名字折兩行；框高 68
  // （圖約 284px 寬 → 0.71 倍：字 20 → 14px、框高 → 48px）
  var LK_W = 400, LK_H = 68, LK_G = 8, LK_M = 6;
  function narrow() { return typeof innerWidth === 'number' && innerWidth < 600; }   // shortcut: 只在重畫時看視窗寬，轉向後要點一下才換版面；要即時換再加 resize
  function lkLayout(q, nar) {
    var N = q.nodes.map(function (n) { var t = String(n.t), L = nar && t.length > 4 ? [t.slice(0, Math.ceil(t.length / 2)), t.slice(Math.ceil(t.length / 2))] : [t];
      return Object.assign({ w: nar ? Math.max(64, Math.max.apply(null, L.map(function (s) { return s.length; })) * 21 + 20) : Math.max(88, t.length * 22 + 28), h: nar ? LK_H : 56, L: L }, n); });
    if (!nar) return { N: N, vb: q.vb || [800, 460] };
    var N0 = N, xs = N.map(function (n) { return n.x; }), cx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, y0 = Math.min.apply(null, N.map(function (n) { return n.y; })), sx = 1, sy, i, j;
    N.forEach(function (n) { if (n.x !== cx) sx = Math.min(sx, (LK_W / 2 - LK_M - n.w / 2) / Math.abs(n.x - cx)); });
    var C = {}; (q.edges || []).concat(q.show || []).forEach(function (e) { C[e[0] + '|' + e[1]] = C[e[1] + '|' + e[0]] = 1; });
    function need(a, b) { return C[a.id + '|' + b.id] ? 36 : LK_G; }   // 兩框之間（沿中心連線）的空隙：有箭頭的要 36，箭頭頭才露得出來
    function place(s) { return N0.map(function (n) { return Object.assign({}, n, { x: Math.round(LK_W / 2 + (n.x - cx) * sx), y: Math.round(LK_M + LK_H / 2 + (n.y - y0) * s) }); }); }
    function bad(M) { for (var a = 0; a < M.length; a++) for (var b = a + 1; b < M.length; b++) if (N0[a].y !== N0[b].y && lkClear(M[a], M[b]) < need(M[a], M[b])) return true; return false; }
    for (sy = sx; sy < 2.5 * sx && bad(N = place(sy)); sy *= 1.06);   // 上下照比例慢慢拉開（最多 2.5 倍）
    // 同一列放不下、或拉到上限還太擠：後面那個往下推
    var S = N.slice().sort(function (a, b) { return a.y - b.y || a.x - b.x; });
    for (j = 1; j < S.length; j++) for (var moved = true; moved;) { moved = false; for (i = 0; i < j; i++) if (lkClear(S[i], S[j]) < need(S[i], S[j]) && S[j].y < S[i].y + LK_H + need(S[i], S[j])) { S[j].y = S[i].y + LK_H + need(S[i], S[j]); moved = true; } }
    return { N: N, vb: [LK_W, Math.max.apply(null, N.map(function (n) { return n.y; })) + LK_H / 2 + LK_M] };
  }
  function lkEdges(q, st) { return q.mode === 'mc' ? q.show || q.edges || [] : st.E; }
  function bnd(N, ux, uy) { return Math.min(N.w / 2 / (Math.abs(ux) || 1e-9), N.h / 2 / (Math.abs(uy) || 1e-9)); }   // 框中心沿 (ux, uy) 走到框邊的距離
  function lkClear(A, B) { var dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1e-9; return L - bnd(A, dx / L, dy / L) - bnd(B, dx / L, dy / L); }
  function seg(A, B, two) {
    var dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    var fa = bnd(A, ux, uy) + 4, fb = bnd(B, ux, uy) + 10, ox = two ? -uy * 9 : 0, oy = two ? ux * 9 : 0;
    return [A.x + ux * fa + ox, A.y + uy * fa + oy, B.x - ux * fb + ox, B.y - uy * fb + oy].map(function (n) { return Math.round(n); });
  }
  // 箭頭（A → B）：直線會穿過別的框（手機版壓窄後才會發生）就改畫彎的，往旁邊繞
  function edgeD(A, B, two, N) {
    var mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1;
    function cut(c) { for (var t = 0.05; t < 0.96; t += 0.05) { var u = 1 - t, x = u * u * A.x + 2 * u * t * c[0] + t * t * B.x, y = u * u * A.y + 2 * u * t * c[1] + t * t * B.y; if (N.some(function (n) { return n !== A && n !== B && Math.abs(x - n.x) < n.w / 2 + 2 && Math.abs(y - n.y) < n.h / 2 + 2; })) return true; } return false; }
    if (cut([mx, my])) for (var k = 1; k <= 6; k++) {
      var off = 40 * Math.ceil(k / 2) * (k % 2 ? 1 : -1), c = [Math.round(mx - dy / L * off), Math.round(my + dx / L * off)];   // 往兩側輪流試：±40、±80、±120
      if (!cut(c)) { var P = { x: c[0], y: c[1], w: 0, h: 0 }, a = seg(A, P), b = seg(P, B); return 'M' + a[0] + ' ' + a[1] + 'Q' + c[0] + ' ' + c[1] + ' ' + b[2] + ' ' + b[3]; }
    }
    var p = seg(A, B, two); return 'M' + p[0] + ' ' + p[1] + 'L' + p[2] + ' ' + p[3];
  }
  var link = {
    label: '🔗 拖拉連線', sameEdges: sameEdges, affected: affected, layout: lkLayout,
    init: function (q) { return { E: ((q.init && q.init.E) || []).map(function (e) { return e.slice(); }), sel: null, rm: null }; },
    chk: function (q, st) { return sameEdges(st.E, q.edges); },
    ready: function (q, st) { return st.E.length > 0; },
    ans0: function (q) { var nm = {}; q.nodes.forEach(function (n) { nm[n.id] = n.t; }); return q.edges.map(function (e) { return nm[e[0]] + ' → ' + nm[e[1]]; }).join('；'); },
    html: function (q, st, d) {
      var lay = lkLayout(q, narrow()), vb = lay.vb, N = lay.N, by = {}, E = lkEdges(q, st), key = {}, aff = st.rm ? affected(E, st.rm) : null, nm = {};
      N.forEach(function (n) { by[n.id] = n; nm[n.id] = n.t; }); E.forEach(function (e) { key[ek(e)] = 1; });
      var good = {}; if (d && q.mode !== 'mc') q.edges.forEach(function (e) { good[ek(e)] = 1; });
      var o = '<defs><marker id="lk7a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#5b6b7b"/></marker></defs>';
      E.forEach(function (e) { var A = by[e[0]], B = by[e[1]]; if (!A || !B) return; var col = d && q.mode !== 'mc' ? (good[ek(e)] ? '#22a565' : '#e5484d') : st.rm && (e[0] === st.rm || e[1] === st.rm) ? '#c7c7c7' : '#5b6b7b';
        o += '<path d="' + edgeD(A, B, key[e[1] + '→' + e[0]], N) + '" fill="none" stroke="' + col + '" stroke-width="4" marker-end="url(#lk7a)"/>'; });
      N.forEach(function (n) {
        var fill = '#eef5ff', stroke = '#8ab4e8';
        if (st.sel === n.id) { fill = '#fff1e3'; stroke = '#ff8a3d'; }
        if (st.rm === n.id) { fill = '#eee'; stroke = '#999'; } else if (aff && aff.down.indexOf(n.id) >= 0) { fill = '#fde8e8'; stroke = '#e5484d'; } else if (aff && aff.up.indexOf(n.id) >= 0) { fill = '#e3f7ea'; stroke = '#22a565'; }
        var lab = n.t + (st.sel === n.id ? '（已選，再點另一個拉箭頭）' : '');
        o += svgBtn('nd', n.id, lab, d, '<rect x="' + (n.x - n.w / 2) + '" y="' + (n.y - n.h / 2) + '" width="' + n.w + '" height="' + n.h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/><text x="' + n.x + '" y="' + (n.y + 7 - (n.L.length - 1) * 11) + '" text-anchor="middle" font-size="20" font-weight="800" fill="#33415c"' + (st.rm === n.id ? ' text-decoration="line-through"' : '') + '>' + n.L.map(function (s, i) { return i ? '<tspan x="' + n.x + '" dy="22">' + esc(s) + '</tspan>' : esc(s); }).join('') + '</text>', q.mode !== 'mc');
      });
      var h = '<div class="ia-fig"><svg class="ia-svg' + (q.mode !== 'mc' && !d ? ' ia7-drag' : '') + '" viewBox="0 0 ' + vb[0] + ' ' + vb[1] + '" role="group" aria-label="' + esc(q.alt || '連線圖') + '">' + o + '</svg></div>';
      if (q.rm) h += '<p class="ia-read">' + (aff ? '拿掉「' + esc(nm[st.rm]) + '」：' + (aff.down.length ? '吃牠的 <b>' + aff.down.map(function (x) { return esc(nm[x]); }).join('、') + '</b> 食物變少' : '沒有誰吃牠') + '；' + (aff.up.length ? '牠吃的 <b>' + aff.up.map(function (x) { return esc(nm[x]); }).join('、') + '</b> 少了天敵' : '牠不吃別的生物') : '點一個物種，看看拿掉牠會影響誰（再點一次放回來）') + '</p>';
      if (q.mode !== 'mc') h += '<div class="ia-ctl">' + (E.length ? E.map(function (e, i) { return bt('data-ia="del" data-v="' + i + '" aria-label="拿掉箭頭：' + esc(nm[e[0]] + ' 到 ' + nm[e[1]]) + '"', esc(nm[e[0]]) + ' → ' + esc(nm[e[1]]) + ' ✕', d ? (good[ek(e)] ? 'r-ok' : 'r-no') : '', d); }).join('') : '<span class="ia-hint">還沒有箭頭</span>') + '</div>' +
        (d ? '' : '<p class="ia-hint">從一個框拖到另一個框，就會拉出箭頭；或先點起點、再點終點。同一條再拉一次會拿掉。</p><div class="ia-ctl">' + bt('data-ia="clr"', '↩ 全部擦掉', '', !E.length) + '</div>');
      return h;
    },
    act: function (q, st, k, v) {
      if (k === 'nd') {
        if (q.rm) { st.rm = st.rm === v ? null : v; return; }
        if (q.mode === 'mc') return;
        if (st.sel == null) st.sel = v;
        else if (st.sel === v) st.sel = null;
        else { var a = st.sel, i = st.E.map(ek).indexOf(a + '→' + v); if (i >= 0) st.E.splice(i, 1); else st.E.push([a, v]); st.sel = null; }
      } else if (k === 'del') st.E.splice(+v, 1);
      else if (k === 'clr') { st.E = []; st.sel = null; }
      else if (k === 'unsel') st.sel = null;
    }
  };

  /* ---------- 🟩 punnett 棋盤方格（g7b4 g7b5；e：geno abo prob） ---------- */
  function gam(p) { return String(p).split(''); }
  // 基因型寫法統一：大寫在前（AA、Aa、aa）；ABO 全大寫照字母（AB、AO、BO、OO）
  function rk(s) { return gam(s).map(function (c) { return (c === c.toUpperCase() ? '0' : '1') + c.toUpperCase(); }).join(''); }
  function byRk(a, b) { return rk(a) < rk(b) ? -1 : rk(a) > rk(b) ? 1 : 0; }
  function norm(g) { return gam(g).sort(byRk).join(''); }
  function cells(top, left) { return [0, 1, 2, 3].map(function (i) { return norm(left[i >> 1] + top[i & 1]); }); }   // 格子 i：第 i>>1 列（左邊表頭）× 第 i&1 行（上面表頭）
  function genos(q) { var al = gam(q.p1 + q.p2), out = []; al.forEach(function (a) { al.forEach(function (b) { var g = norm(a + b); if (out.indexOf(g) < 0) out.push(g); }); }); return out.sort(byRk); }
  function phOf(q, g) { return q.ph ? q.ph[g] : g; }
  function cats(q) { if (q.ask !== 'pheno') return genos(q); var out = []; genos(q).forEach(function (g) { var p = phOf(q, g); if (out.indexOf(p) < 0) out.push(p); }); return out; }
  function want(q) { var w = {}; cells(gam(q.p1), gam(q.p2)).forEach(function (g) { var c = q.ask === 'pheno' ? phOf(q, g) : g; w[c] = (w[c] || 0) + 1; }); return w; }
  function hdOk(q, hd) {   // 一邊是親代甲的配子、另一邊是親代乙的（哪邊在上都可以）
    if (hd.some(function (x) { return x == null; })) return false;
    var g1 = norm(q.p1), g2 = norm(q.p2), t = norm(hd[0] + hd[1]), l = norm(hd[2] + hd[3]);
    return (t === g1 && l === g2) || (t === g2 && l === g1);
  }
  function pnChk(q, st) {
    if (!hdOk(q, st.hd)) return false;
    var c = cells([st.hd[0], st.hd[1]], [st.hd[2], st.hd[3]]); if (!c.every(function (g, i) { return st.cells[i] === g; })) return false;
    var w = want(q); return cats(q).every(function (k) { return (st.cnt[k] || 0) === (w[k] || 0); });
  }
  var punnett = {
    label: '🟩 棋盤方格', gam: gam, norm: norm, cells: cells, genos: genos, cats: cats, want: want,
    init: function (q) { var st = { hd: [null, null, null, null], cells: [null, null, null, null], cnt: {}, sel: null }; cats(q).forEach(function (k) { st.cnt[k] = 0; }); return st; },
    chk: pnChk,
    ready: function (q, st) { return st.hd.concat(st.cells).every(function (x) { return x != null; }); },
    ans0: function (q) { var w = want(q), c = cats(q).filter(function (k) { return w[k]; }); return '格子：' + cells(gam(q.p1), gam(q.p2)).join('、') + '；' + c.join('：') + '＝' + c.map(function (k) { return w[k]; }).join('：'); },
    html: function (q, st, d) {
      var hOk = d && hdOk(q, st.hd), ok = hOk ? cells([st.hd[0], st.hd[1]], [st.hd[2], st.hd[3]]) : null;
      function chip(a, who) { return bt('data-ia="al" data-v="' + esc(a) + '"' + (d ? '' : ' data-dr="1"') + ' aria-label="' + who + '的配子 ' + esc(a) + '"', esc(a), st.sel === 'al:' + a ? 'on' : '', d); }
      function slot(k, i, val, good, lab) { return '<button type="button" class="ia7-x' + (d ? (good ? ' ok' : ' no') : '') + '" data-ia="' + k + '" data-v="' + i + '"' + (d ? ' disabled' : ' data-dt="1"') + ' aria-label="' + lab + (val ? '：' + esc(val) : '：空的') + '">' + (val ? esc(val) : '') + '</button>'; }
      var tb = '<table class="ia7-pn"><tr><th><small>配子</small></th><td>' + slot('hd', 0, st.hd[0], hOk, '上面第 1 格表頭') + '</td><td>' + slot('hd', 1, st.hd[1], hOk, '上面第 2 格表頭') + '</td></tr>' +
        [0, 1].map(function (r) { return '<tr><td>' + slot('hd', 2 + r, st.hd[2 + r], hOk, '左邊第 ' + (r + 1) + ' 格表頭') + '</td>' + [0, 1].map(function (c) { var i = r * 2 + c; return '<td>' + slot('cl', i, st.cells[i], ok && st.cells[i] === ok[i], '第 ' + (r + 1) + ' 列第 ' + (c + 1) + ' 格') + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
      var w = want(q);
      return ctl('親代甲 ' + esc(q.p1), gam(q.p1).map(function (a) { return chip(a, '親代甲'); }).join('')) + ctl('親代乙 ' + esc(q.p2), gam(q.p2).map(function (a) { return chip(a, '親代乙'); }).join('')) +
        '<div class="ia-fig">' + tb + '</div>' +
        ctl('填格子', genos(q).map(function (g) { return bt('data-ia="gt" data-v="' + esc(g) + '"' + (d ? '' : ' data-dr="1"') + ' aria-label="基因型 ' + esc(g) + '"', esc(g), st.sel === 'gt:' + g ? 'on' : '', d); }).join('')) +
        '<p class="ia-hint">先點配子再點表頭、先點基因型再點格子（也可以直接拖過去）；點已填的格子（沒選東西時）會清掉。</p>' +
        ctl('數一數' + (q.ask === 'pheno' ? '（表現型）' : '（基因型）'), cats(q).map(function (k) { var n = st.cnt[k] || 0; return '<span class="ia7-cnt' + (d ? (n === (w[k] || 0) ? ' ok' : ' no') : '') + '">' + esc(k) + ' ' + bt('data-ia="cn" data-v="' + esc(k) + '|-1" aria-label="' + esc(k) + ' 減 1"', '➖', '', d || n <= 0) + '<b>' + n + '</b>' + bt('data-ia="cn" data-v="' + esc(k) + '|1" aria-label="' + esc(k) + ' 加 1"', '➕', '', d || n >= 4) + '</span>'; }).join(''));
    },
    act: function (q, st, k, v) {
      if (k === 'al' || k === 'gt') st.sel = st.sel === k + ':' + v ? null : k + ':' + v;
      else if (k === 'hd') { if (st.sel && st.sel.indexOf('al:') === 0) { st.hd[+v] = st.sel.slice(3); st.sel = null; } else if (!st.sel) st.hd[+v] = null; }
      else if (k === 'cl') { if (st.sel && st.sel.indexOf('gt:') === 0) { st.cells[+v] = st.sel.slice(3); st.sel = null; } else if (!st.sel) st.cells[+v] = null; }
      else if (k === 'cn') { var a = v.split('|'); st.cnt[a[0]] = clamp((st.cnt[a[0]] || 0) + (+a[1]), 0, 4); }
      else if (k === 'unsel') st.sel = null;
    }
  };

  /* ---------- 🗂️ key 二分檢索表（g7b9 g7b12 g7b13；e：key taxon） ---------- */
  function kStart(q) { return q.start || Object.keys(q.key)[0]; }
  function walk(key, start, path) { var cur = start; for (var i = 0; i < path.length; i++) { var n = key[cur]; if (!n) return null; cur = path[i] === 'y' ? n.y : n.n; } return cur; }   // 走過頭（終點後還有步）→ null
  function leaves(key, start) { var out = []; (function w(x) { if (!key[x]) out.push(x); else { w(key[x].y); w(key[x].n); } })(start); return out; }
  function pathTo(key, start, leaf) { var hit = null; (function w(x, p) { if (hit) return; if (!key[x]) { if (x === leaf) hit = p; return; } w(key[x].y, p.concat('y')); w(key[x].n, p.concat('n')); })(start, []); return hit; }
  function keyList(q) {
    var order = [], num = {}; (function w(x) { if (!q.key[x] || num[x]) return; num[x] = order.push(x); w(q.key[x].y); w(q.key[x].n); })(kStart(q));
    function to(x) { return q.key[x] ? '到 ' + num[x] : '<b>' + esc(x) + '</b>'; }
    return '<ol class="ia7-key">' + order.map(function (x) { var n = q.key[x]; return '<li>' + (q.blank === x ? '（？）' : esc(n.q)) + '　是 → ' + to(n.y) + '；否 → ' + to(n.n) + '</li>'; }).join('') + '</ol>';
  }
  var key = {
    label: '🗂️ 檢索表', walk: walk, leaves: leaves, pathTo: pathTo,
    init: function () { return { path: [] }; },
    chk: function (q, st) { return walk(q.key, kStart(q), st.path) === q.a; },
    ready: function (q, st) { var e = walk(q.key, kStart(q), st.path); return e != null && !q.key[e]; },
    ans0: function (q) { return q.a; },
    html: function (q, st, d) {
      var h = '', cur = walk(q.key, kStart(q), st.path), node = q.key[cur];
      if (q.card) {
        h += '<div class="ia7-card"><b>🃏 ' + esc(q.card.t) + '</b>' + (q.card.f ? '：' + q.card.f.map(esc).join('、') : '') + '</div>';
        var trail = [], c = kStart(q); st.path.forEach(function (s) { trail.push(esc(q.key[c].q) + ' <b>' + (s === 'y' ? '是' : '否') + '</b>'); c = s === 'y' ? q.key[c].y : q.key[c].n; });
        if (trail.length) h += '<p class="ia-hint">' + trail.join(' → ') + '</p>';
        h += node ? '<p class="ia-read">' + (st.path.length + 1) + '. ' + esc(node.q) + '</p><div class="ia-ctl">' + bt('data-ia="ky" data-v="y"', '是', 'go', d) + bt('data-ia="ky" data-v="n"', '否', '', d) + '</div>'
          : '<p class="ia-read">走到了：<b>' + esc(cur) + '</b></p>';
        h += '<div class="ia-ctl">' + bt('data-ia="kb"', '↩ 上一步', '', d || !st.path.length) + bt('data-ia="k0"', '從頭再走', '', d || !st.path.length) + '</div>';
      }
      return h + (q.card ? '<details class="ia7-card"><summary>📋 看整張檢索表</summary>' + keyList(q) + '</details>' : '<div class="ia7-card">' + keyList(q) + '</div>');
    },
    act: function (q, st, k, v) {
      var cur = walk(q.key, kStart(q), st.path);
      if (k === 'ky' && q.key[cur]) st.path.push(v === 'y' ? 'y' : 'n');
      else if (k === 'kb') st.path.pop();
      else if (k === 'k0') st.path = [];
    }
  };

  /* ---------- 🐟 capture 捉放法（g7b14；e：pop） ---------- */
  var CAP_STEP = [-100, -10, -1, 1, 10, 100];   // 用按鈕調數字（不用輸入框：iPad 不跳鍵盤、宿主也不必接 input 事件）
  function est(M, C, R) { return R > 0 ? Math.round(M * C / R) : null; }   // 族群數 ≈ 第一次標記數 × 第二次捕捉數 ÷ 第二次中有標記的數
  function draw(N, M, C, seed) { var r = rng(seed), a = [], i, R = 0; for (i = 0; i < N; i++) a.push(i < M); for (i = 0; i < C; i++) { var j = i + Math.floor(r() * (N - i)), t = a[i]; a[i] = a[j]; a[j] = t; if (a[i]) R++; } return R; }   // 不放回抽 C 隻，數有記號的
  function trial(q, k) { for (var s = 0; s < 50; s++) { var R = draw(q.N, q.M, q.C, hash(q.id + ':' + k + ':' + s)); if (R > 0) return R; } return 1; }   // 撈到 0 隻有記號就算不出來 → 換種子重撈；同一題同一次永遠一樣
  var capture = {
    label: '🐟 捉放法', est: est, draw: draw, trial: trial,
    init: function () { return { step: 0, rs: [], ans: null }; },
    chk: function (q, st) { var R = st.rs[st.rs.length - 1]; return !!R && st.ans === est(q.M, q.C, R); },
    ready: function (q, st) { return st.rs.length > 0 && st.ans != null; },
    ans0: function (q) { var R = trial(q, 0); return q.M + ' × ' + q.C + ' ÷ ' + R + ' ≈ ' + est(q.M, q.C, R) + ' 隻'; },
    html: function (q, st, d) {
      var r = rng(hash('pond:' + q.id)), show = Math.min(q.N, 120), mk = Math.round(show * q.M / q.N), o = '<rect width="400" height="220" fill="#fbfaf6"/><ellipse cx="160" cy="112" rx="150" ry="96" fill="#cfe8fb" stroke="#3b8fd9" stroke-width="3"/>', R = st.rs[st.rs.length - 1], i;
      for (i = 0; i < show; i++) { var a = r() * Math.PI * 2, rr = Math.sqrt(r()) * 0.85; o += '<ellipse cx="' + (160 + Math.cos(a) * rr * 150).toFixed(1) + '" cy="' + (112 + Math.sin(a) * rr * 96).toFixed(1) + '" rx="6" ry="3.5" fill="' + (st.step >= 1 && i < mk ? '#ff8a3d' : '#5b6b7b') + '"/>'; }
      if (st.step >= 2) { o += '<circle cx="350" cy="112" r="46" fill="#fff" stroke="#8b5a2b" stroke-width="3" stroke-dasharray="5 4"/>'; var cn = Math.min(q.C, 40), rn = Math.round(cn * R / q.C); for (i = 0; i < cn; i++) o += '<ellipse cx="' + (322 + (i % 7) * 9.5) + '" cy="' + (86 + (i / 7 | 0) * 10) + '" rx="4" ry="2.5" fill="' + (i < rn ? '#ff8a3d' : '#5b6b7b') + '"/>'; o += '<text x="350" y="178" text-anchor="middle" font-size="18" font-weight="800">第二次撈到</text>'; }   // 18：手機上圖縮 0.71 倍仍 ≥ 12px
      var h = '<div class="ia-fig"><svg class="ia-svg" viewBox="0 0 400 220" role="img" aria-label="池塘裡的魚，橘色是做過記號的">' + o + '</svg></div>';
      if (st.step === 0) h += '<p class="ia-read">池塘裡有一群魚，不知道有幾隻。</p><div class="ia-ctl">' + bt('data-ia="c1"', '🎣 第一次撈：撈到 ' + q.M + ' 隻，做記號後放回', 'go', d) + '</div>';
      else if (st.step === 1) h += '<p class="ia-read">' + q.M + ' 隻做了記號（橘色），放回池塘，等牠們游散。</p><div class="ia-ctl">' + bt('data-ia="c2"', '🎣 第二次撈', 'go', d) + '</div>';
      else {
        h += '<p class="ia-read">第一次做記號 <b>' + q.M + '</b> 隻；第二次撈到 <b>' + q.C + '</b> 隻，其中有記號的 <b>' + R + '</b> 隻。</p>' +
          '<p class="ia-read" aria-live="polite">估計池塘裡約有 <b>' + (st.ans == null ? '？' : st.ans) + '</b> 隻（四捨五入到整數）</p>' +
          (d ? '' : ctl('調數字', CAP_STEP.map(function (n) { return bt('data-ia="num" data-v="' + n + '" aria-label="估計值' + (n > 0 ? '加 ' : '減 ') + Math.abs(n) + '"', (n > 0 ? '+' : '−') + Math.abs(n), '', n < 0 && !st.ans); }).join('') + bt('data-ia="num0"', '清除', '', st.ans == null)));
        if (st.rs.length > 1 || d) h += '<table class="ia-tbl"><thead><tr><th>第幾次</th><th>撈到</th><th>有記號</th><th>估計</th></tr></thead><tbody>' + st.rs.map(function (x, k) { return '<tr><td>' + (k + 1) + '</td><td>' + q.C + '</td><td>' + x + '</td><td>' + (d || k < st.rs.length - 1 ? est(q.M, q.C, x) + ' 隻' : '？') + '</td></tr>'; }).join('') + '</tbody></table>';
        if (d) h += '<p class="ia-read">池塘裡其實有 <b>' + q.N + '</b> 隻（數據為示意）。估計值會有誤差，多做幾次比較準。</p>';
        else h += '<div class="ia-ctl">' + bt('data-ia="c2"', '🔁 再撈一次（看誤差）', '', d) + '</div>';
      }
      return h;
    },
    act: function (q, st, k, v) {
      if (k === 'c1' && st.step === 0) st.step = 1;
      else if (k === 'c2' && st.step >= 1) { st.rs.push(trial(q, st.rs.length)); st.step = 2; st.ans = null; }
      else if (k === 'num') st.ans = Math.max(0, (st.ans || 0) + (+v));
      else if (k === 'num0') st.ans = null;
    }
  };

  /* ---------- 共用：畫面＋互動 ---------- */
  var IMPL = { scope: scope, figtap: figtap, osmo: osmo, scale: scale, enz: enz, link: link, punnett: punnett, key: key, capture: capture };
  var CSS7 = '.ia7-pad{display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center;align-items:center}.ia7-pad>span{text-align:center;font-weight:800;color:var(--muted,#6b6b6b)}' +
    '.ia7-slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}' +
    '.ia7-slot{min-height:76px;border:3px dashed #8ab4e8;border-radius:14px;background:var(--card,#fff);padding:4px;display:flex;flex-direction:column;gap:4px;cursor:pointer}.ia7-slot>small{font-weight:800;color:var(--link,#2b6cb0);text-align:center}.ia7-slot.hot,.ia7-x.hot,.ia-pool.hot{border-color:var(--pri,#ff8a3d);background:var(--pri-soft,#fff1e3)}' +
    '.ia7-slot .ia-card{min-width:0;max-width:none}.ia-card.r-ok{background:var(--ok-bg,#e3f7ea);border-color:var(--ok,#22a565)}.ia-card.r-no{background:var(--no-bg,#fde8e8);border-color:var(--no,#e5484d)}' +
    '.ia7-pn{border-collapse:separate;border-spacing:6px;margin:0 auto}.ia7-pn td,.ia7-pn th{width:76px;height:64px;padding:0}' +
    '.ia7-x{width:100%;height:100%;min-height:60px;border:3px dashed #f0b479;border-radius:12px;background:var(--card,#fff);font:inherit;font-size:1.3rem;font-weight:800;color:inherit;cursor:pointer;touch-action:manipulation}.ia7-x.ok{border-style:solid;border-color:var(--ok,#22a565);background:var(--ok-bg,#e3f7ea)}.ia7-x.no{border-style:solid;border-color:var(--no,#e5484d);background:var(--no-bg,#fde8e8)}' +
    '.ia7-cnt{display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:2px 8px;border-radius:12px}.ia7-cnt.ok{background:var(--ok-bg,#e3f7ea)}.ia7-cnt.no{background:var(--no-bg,#fde8e8)}' +
    '.ia7-card{border:2px solid var(--line,#e6dccb);border-radius:14px;padding:8px 14px;background:var(--card-2,#fffdf7);text-align:left}.ia7-card summary{min-height:44px;line-height:44px;font-weight:800;cursor:pointer}.ia7-key{margin:0;padding-left:1.6em;line-height:1.9}' +
    '.ia svg [role=button]{cursor:pointer;touch-action:none}.ia svg [role=button]:focus{outline:none}.ia svg [role=button]:focus-visible>rect,.ia svg [role=button]:focus-visible>circle:last-of-type{stroke:#ff8a3d;stroke-width:6}.ia svg [role=button].hot>rect{stroke:#ff8a3d;stroke-width:6}' +
    '.ia [data-dr],.ia svg.ia7-drag{touch-action:none}';
  function css() { if (IA.css) IA.css(); if (typeof document === 'undefined' || document.getElementById('ia7-css')) return; var s = document.createElement('style'); s.id = 'ia7-css'; s.textContent = CSS7; document.head.appendChild(s); }
  function optsPart(q, st, done) {
    return '<div class="ia-opts">' + perm('opt:' + q.id, q.opts.length).map(function (i) { var c = done ? (i === q.a ? ' right' : i === st.pick ? ' wrong' : '') : ''; return '<button type="button" class="ia-opt' + c + '" data-ia="opt" data-v="' + i + '"' + (done ? ' disabled' : '') + '>' + esc(q.opts[i]) + '</button>'; }).join('') + '</div>';
  }
  function page(C, q, st, done) {
    var act = q.mode === 'mc' ? optsPart(q, st, done) : q.mode === 'set' && !done ? '<div class="ia-ctl">' + bt('data-ia="ok"', '✅ 就是這樣', 'go', !C.ready(q, st)) + '</div>' : '';
    return '<div class="ia ia7"><div class="ia">' + C.html(q, st, done) + '</div><div class="ia">' + act + '</div></div>';
  }
  function mount(C, box, q, st, o) {
    o = o || {}; css();
    if (!st._init) { C.init(q, st); st._init = 1; }
    var drag = null, skip = false;
    function paint() { box.innerHTML = page(C, q, st, !!o.done); }
    function answer() { if (o.done || st._ans) return; st._ans = 1; if (o.onAnswer) o.onAnswer(C.chk(q, st)); }
    function act(k, v) {
      if (o.done || st._ans) return;
      if (k === 'opt') { st.pick = +v; answer(); return; }
      if (k === 'ok') { if (!C.ready || C.ready(q, st)) answer(); return; }
      C.act(q, st, k, v); paint();
    }
    box.onclick = function (e) {
      if (skip) { skip = false; return; }   // 拖完放開時會補一個 click，不要再當成點一下
      var el = e.target.closest('[data-ia]'); if (!el || el.disabled || el.tagName === 'INPUT' || !box.contains(el)) return;
      act(el.getAttribute('data-ia'), el.getAttribute('data-v'));
    };
    box.onkeydown = function (e) { var el = e.target; if ((e.key === 'Enter' || e.key === ' ') && el.getAttribute && el.getAttribute('data-ia') && el.tagName !== 'BUTTON' && el.tagName !== 'INPUT') { e.preventDefault(); act(el.getAttribute('data-ia'), el.getAttribute('data-v')); } };
    // 拖拉（觸控、滑鼠都走 pointer events）：移動超過 8px 才算拖；放開時＝依序送「點起點」「點終點」
    function dropAt(x, y) { var el = document.elementFromPoint(x, y), t = el && el.closest && el.closest('[data-dt]'); return t && box.contains(t) ? t : null; }
    box.onpointerdown = function (e) {
      var el = e.target.closest && e.target.closest('[data-dr]'); if (!el || o.done || !box.contains(el)) return;
      drag = { k: el.getAttribute('data-ia'), v: el.getAttribute('data-v'), x: e.clientX, y: e.clientY, id: e.pointerId, el: el, g: null, lab: el.getAttribute('aria-label') || el.textContent };
    };
    box.onpointermove = function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.g) { if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return; drag.g = document.createElement('div'); drag.g.className = 'ia-card ghost'; drag.g.textContent = String(drag.lab).replace(/（.*）$/, ''); document.body.appendChild(drag.g); }
      e.preventDefault();
      drag.g.style.left = (e.clientX + 8) + 'px'; drag.g.style.top = (e.clientY + 8) + 'px'; drag.cx = e.clientX; drag.cy = e.clientY;
      hot();
      if (!drag.raf) drag.raf = requestAnimationFrame(edge);
    };
    function hot() { var t = dropAt(drag.cx, drag.cy); box.querySelectorAll('[data-dt]').forEach(function (x) { x.classList.toggle('hot', x === t && x !== drag.el); }); }
    // 拖到畫面上下緣 60px 內就自動捲（手機上尺度軸 18 格排成好幾列，遠的格子不捲拖不到）；手指停著也會一直捲
    function scroller() { for (var p = box.parentElement; p && p !== document.body; p = p.parentElement) { var oy = getComputedStyle(p).overflowY; if ((oy === 'auto' || oy === 'scroll') && p.scrollHeight > p.clientHeight) return p; } return document.scrollingElement; }
    function edge() {
      if (!drag || !drag.g) return;
      var sc = drag.sc || (drag.sc = scroller()), r = sc === document.scrollingElement ? { top: 0, bottom: innerHeight } : sc.getBoundingClientRect(), top = Math.max(r.top, 0), bot = Math.min(r.bottom, innerHeight), E = 60;
      var v = drag.cy < top + E ? drag.cy - top - E : drag.cy > bot - E ? drag.cy - bot + E : 0;
      if (v) { var s0 = sc.scrollTop; sc.scrollTop += clamp(v / 3, -18, 18); if (sc.scrollTop !== s0) hot(); }
      drag.raf = requestAnimationFrame(edge);
    }
    function endDrag(e, cancel) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag; drag = null; if (d.raf) cancelAnimationFrame(d.raf); if (!d.g) return;   // 沒拖＝點一下（交給 click）
      d.g.remove(); if (e.pointerType === 'mouse') { skip = true; setTimeout(function () { skip = false; }); }   // 滑鼠放開時同一輪會補一個 click；下一輪就清掉，不吃掉之後真的點選（觸控拖完不會補 click）
      var t = cancel ? null : dropAt(e.clientX, e.clientY);
      if (t && t !== d.el && !st._ans) { C.act(q, st, 'unsel'); C.act(q, st, d.k, d.v); C.act(q, st, t.getAttribute('data-ia'), t.getAttribute('data-v')); }
      paint();
    }
    box.onpointerup = function (e) { endDrag(e, false); };
    box.onpointercancel = function (e) { endDrag(e, true); };
    paint();
    return { state: function () { return st; }, act: act };
  }
  // 統一成 interactive.js register 的契約：init(q, st) 直接改 st、check(q, st)、ansText(q)、html(q, st, done, o)、act(q, st, k, v) → true＝處理了
  Object.keys(IMPL).forEach(function (k) {
    var C = IMPL[k], chk0 = C.chk, init0 = C.init, act0 = C.act;
    C.sim = k;
    C.init = function (q, st) { return Object.assign(st || {}, init0(q)); };
    C.chk = C.check = function (q, st) { return q.mode === 'mc' ? st.pick === q.a : chk0(q, st); };
    if (!C.ready) C.ready = function () { return true; };
    var r0 = C.ready; C.ready = function (q, st) { return q.mode === 'mc' ? st.pick != null : r0(q, st); };
    C.ans = C.ansText = function (q) { return q.mode === 'mc' ? q.opts[q.a] : q.ans || (C.ans0 ? C.ans0(q) : ''); };
    C.act = function (q, st, k2, v) { act0(q, st, k2, v); return true; };
    C.mount = function (box, q, st, o) { return mount(C, box, q, st, o); };
  });

  function install(M) {
    if (!M) return;
    var own = function (q) { return q && q.kind === 'sim' && IMPL[q.sim]; };
    // 畫面走本檔的 mount：interactive.js 的 mount 開頭遇到註冊元件（impl.mount）就轉過來（S-E 12-03 接上）
    if (typeof M.register === 'function') { Object.keys(IMPL).forEach(function (k) { M.register(k, IMPL[k]); }); return; }
    // shortcut: interactive.js 還沒有 register（S-E 包 §4-2 S6）時的備援：判分、答案文字、標題轉給 impl
    var c0 = M.check, a0 = M.ansText, l0 = M.label;
    M.check = function (q, st) { var C = own(q); return C ? C.chk(q, st) : c0(q, st); };
    M.ansText = function (q, map) { var C = own(q); return C ? C.ans(q) : a0(q, map); };
    M.label = function (q) { var C = own(q); return C ? C.label : l0(q); };
  }

  return { IMPL: IMPL, install: install, page: page, scope: scope, figtap: figtap, osmo: osmo, scale: scale, enz: enz, link: link, punnett: punnett, key: key, capture: capture };
});
