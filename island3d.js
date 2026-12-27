/* island3d.js — 首頁學習島 3D 版（2026-12-02）：把 island.js 的平面 SVG 群島換成可旋轉、縮放的 3D 島（three.js，低多邊形＋toon 著色）。
   - 只換「畫面」：標題列、說明卡、清單＋搜尋、導覽、時段、學習幣、煙火都還是 island.js 的；島的位置、名字、任務旗、🦉、成長階段都從 G.KidsIsland（island.js）讀，不另寫一份科目。
   - 操作：單指／滑鼠拖曳＝繞島群旋轉；雙指捏合／滾輪＝放大縮小（距離、仰角有上下限，不會鑽到海底）；輕觸島＝鏡頭飛過去＋開說明卡（拖曳超過 8px 不算點）。
   - 效能：pixelRatio ≤ 2、不開陰影、每座島合併成一個 mesh；頁面隱藏、不在首頁時不畫；減少動態效果時不自動轉、不飛（瞬間切換）、船和摩天輪不動。
   - 保險：不支援 WebGL、three 載不到、初始化出錯、WebGL context 掉了、前 3 秒平均 < 20fps → 退回原本的平面 SVG 島（island.js 一直照常畫 SVG，只是藏起來）。
   - 2026-12-04 三座年級島：小島名單、外觀（草地色、廣場地標）讀 island.js 的 IS.keys()/IS.theme()；換島 → sync() 把舊 mesh 全部 dispose 重建（不重綁事件）。
     布景（island-themes.js）：pal 換建築／島身顏色、樹種、海色、背景、光色、布景物件（併進廣場 mesh）、國二海面星點（常駐、用透明度開關）→ 換島物件數不變。
   - three.js 子集＝vendor/three-island.js（vendor/build-three.mjs 用方塊世界的 three 0.186.1 打包）。sec[data-i3]＝狀態（on／off:原因），sec[data-i3fps]＝前 3 秒平均 fps。 */
(function (G) {
  'use strict';
  const sec = document.getElementById('island'), IS = G.KidsIsland, map = document.getElementById('isl-map');
  if (!sec || !map || !IS || !IS.BY) return;
  const mark = s => sec.setAttribute('data-i3', s);
  const reduced = () => { try { return G.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  function glOK() {
    try { const c = document.createElement('canvas'), gl = G.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')); if (!gl) return false; const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return true; } catch (e) { return false; }
  }
  let stop = null;
  function off(why, err) {
    mark('off:' + why);
    if (err) try { console.warn('[island3d] 退回平面島：' + why, err); } catch (e) { }
    G.KidsIsland3D = null;
    sec.classList.remove('isl-3d');
    if (stop) { try { stop(); } catch (e) { } stop = null; }
  }
  if (!glOK()) return mark('off:nowebgl');
  mark('loading');
  const sc = document.createElement('script');
  sc.src = 'vendor/three-island.js?v=0.186.1';   // three 升版時這裡跟著改
  sc.onload = () => { if (!G.THREE) return off('load'); try { start(G.THREE); } catch (e) { off('init', e); } };
  sc.onerror = () => off('load');
  document.head.appendChild(sc);

  function start(T) {
    // ---------- 座標：SVG 1000×640 斜俯視 → 3D 平面（y 方向在 SVG 裡被壓扁，3D 拉回 1.5 倍） ----------
    const SX = 0.1, SZ = 0.15, P = (x, y) => [(x - 500) * SX, (y - 330) * SZ];
    const BY = IS.BY, PZ = IS.PZ, PORTALS = IS.PORTALS || [], SUBJ = IS.SUBJ || {}, KEYS = () => (IS.keys ? IS.keys() : Object.keys(BY));   // 這座島畫哪些小島（island.js 每次 draw 現算，換島會變）
    const TH = () => (IS.theme && IS.theme()) || { grass: '#8fd16a', forest: '#79c25e', mark: 'fountain', pal: {} };   // 外觀表（island-themes.js：配色 pal、草地、樹、地標、天空、布景）
    const ART = G.KidsIslandArt || { tree3d: {} };
    let pal = {};   // 這座島的換色表：sync() 開頭換，builder 上色時查（建築原色碼 → 這座島的顏色）
    const H = 0.9;   // 島面高度
    const dpr = Math.min(2, G.devicePixelRatio || 1);
    const renderer = new T.WebGLRenderer({ antialias: dpr < 1.5, powerPreference: 'default' });
    renderer.setPixelRatio(dpr);
    const cv = renderer.domElement;
    cv.className = 'i3-cv'; cv.setAttribute('aria-hidden', 'true');
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1.56, 0.5, 900);
    const hemi = new T.HemisphereLight(0xffffff, 0xb5835a, 2), sun = new T.DirectionalLight(0xffffff, 2.2);
    sun.position.set(30, 80, 45); scene.add(hemi, sun);
    // toon：3 階明暗
    const grad = new T.DataTexture(new Uint8Array([150, 210, 255]), 3, 1, T.RedFormat);
    grad.minFilter = grad.magFilter = T.NearestFilter; grad.needsUpdate = true;
    const MAT = new T.MeshToonMaterial({ vertexColors: true, gradientMap: grad, side: T.DoubleSide });
    const GLOW = new T.MeshBasicMaterial({ color: 0xffd65a, transparent: true, opacity: 0, depthWrite: false });
    const seaMat = new T.MeshBasicMaterial({ color: 0x74cbe0 });
    const sea = new T.Mesh(new T.CircleGeometry(420, 48), seaMat); sea.rotation.x = -Math.PI / 2; scene.add(sea);
    scene.fog = null;
    // 星點（stars 的島＝國二夜空倒映在海面；鏡頭往下看、天空本身拍不到）：一直在場景裡、用透明度開關 → 換島物件數不變
    const rnd = i => { const v = Math.sin(i * 12.9898) * 43758.5453; return v - Math.floor(v); };   // 固定的偽亂數：每次位置一樣
    const sp = []; for (let i = 0; i < 140; i++) sp.push((rnd(i) - 0.5) * 230, 0.06, (rnd(i + 500) - 0.5) * 150);
    const starMat = new T.PointsMaterial({ color: 0xfff3c4, size: 2.6, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false });
    const starG = new T.BufferGeometry(); starG.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
    const stars = new T.Points(starG, starMat); stars.frustumCulled = false; scene.add(stars);
    const NIGHT = new T.Color('#0b1733');

    // ---------- 合併幾何：每座島＝一個 mesh（頂點顏色＋平面法線＝低多邊形） ----------
    const CC = {}, col = h => CC[h] || (CC[h] = new T.Color(h));
    function builder() {
      const Pa = [], Ca = [];
      const push = (a, c) => { const k = col(pal[c] || c); for (let i = 0; i < a.length; i += 3) { Pa.push(a[i], a[i + 1], a[i + 2]); Ca.push(k.r, k.g, k.b); } };
      return {
        geo(g, c) { const n = g.index ? g.toNonIndexed() : g; push(n.attributes.position.array, c); g.dispose(); if (n !== g) n.dispose(); },
        tri(a, b, d, c) { push([...a, ...b, ...d], c); },
        mesh(mat) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(Pa, 3)); g.setAttribute('color', new T.Float32BufferAttribute(Ca, 3)); g.computeVertexNormals(); return new T.Mesh(g, mat || MAT); }
      };
    }
    let LIT = [];   // 夜晚會亮的窗戶、路燈（另一個 mesh，透明度跟時段）
    function kit(b, ox, oz) {
      const at = (g, x, y, z, ry) => { if (ry) g.rotateY(ry); g.translate(ox + x, y, oz + z); return g; };
      const K = {
        box: (x, y, z, w, h, d, c, ry) => b.geo(at(new T.BoxGeometry(w, h, d), x, y + h / 2, z, ry), c),
        cyl: (x, y, z, r1, r2, h, n, c) => b.geo(at(new T.CylinderGeometry(r1, r2, h, n || 8), x, y + h / 2, z), c),
        cone: (x, y, z, r, h, n, c, ry) => b.geo(at(new T.ConeGeometry(r, h, n || 8), x, y + h / 2, z, ry), c),
        ball: (x, y, z, r, c, sy) => { const g = new T.SphereGeometry(r, 7, 5); if (sy) g.scale(1, sy, 1); b.geo(at(g, x, y, z), c); },
        // 三角屋頂：寬 w（跨過的那一邊）、高 h、長 len；ry＝π/2 時屋脊沿 x
        roof: (x, y, z, w, h, len, c, ry) => { const g = new T.CylinderGeometry(1, 1, 1, 3); g.rotateX(-Math.PI / 2); g.scale(w / 1.732, h / 1.5, len); g.translate(0, h / 3, 0); b.geo(at(g, x, y, z, ry), c); },
        win: (x, y, z, w, h) => { K.box(x, y, z, w, h, 0.12, '#5d7f99'); LIT.push(['w', ox + x, y + h / 2, oz + z + 0.05, w, h]); },
        lamp: (x, y, z) => LIT.push(['l', ox + x, y, oz + z]),
        tree: (x, z, s) => { s = s || 1; const f = ART.tree3d[TH().tree]; if (f) return f(K, x, z, s, H); K.cyl(x, H - 0.1, z, 0.18 * s, 0.24 * s, 0.9 * s, 5, '#8a5a36'); K.ball(x, H + 1.3 * s, z, 0.85 * s, '#3f9a4f', 1.1); K.ball(x - 0.3 * s, H + 1.75 * s, z + 0.2 * s, 0.5 * s, '#5cb85f'); }   // 樹種跟島（椰子／松／櫻花紫藤）
      };
      return K;
    }
    // 島身：有機形狀（跟 SVG 同一個起伏公式）＝淺水圈、崖壁、沙灘、草地
    const wob = (a, seed) => 1 + 0.09 * Math.sin(3 * a + seed) + 0.05 * Math.sin(5 * a + seed * 2);
    function body(b, X, Z, rx, rz, seed, top, grass) {
      const n = 16, ring = (k, y, sd) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI, w = wob(a, sd == null ? seed : sd); return [X + Math.cos(a) * rx * k * w, y, Z + Math.sin(a) * rz * k * w]; });
      const strip = (A, B2, c) => { for (let i = 0; i < n; i++) { const j = (i + 1) % n; b.tri(A[i], A[j], B2[j], c); b.tri(A[i], B2[j], B2[i], c); } };
      const fan = (A, y, c) => { for (let i = 0; i < n; i++) b.tri([X, y, Z], A[i], A[(i + 1) % n], c); };
      const sh = ring(1.3, 0.04), bt = ring(1.04, -0.6), tp = ring(1, 0.5), sd = ring(0.88, 0.72), gr = ring(0.84, 0.82, seed + 0.4);
      fan(sh, 0.04, '#b5ebee'); strip(bt, tp, '#b5835a'); strip(tp, sd, '#f3e2b0'); strip(sd, gr, top); fan(gr, H + 0.1, grass || top);
    }
    const DECO = [[-0.62, 0.05], [0.6, 0.18], [-0.35, 0.42], [0.36, -0.42], [-0.7, -0.28], [0.68, -0.22], [0.15, 0.5]];
    // 各科的代表物件（s＝成長 0～4）；不認得的科目給一間小房子
    const BUILD = {
      chinese: (K, s) => { const h = 2.6 + (s >= 3 ? 1 : 0); K.box(-0.8, H, -1, 5.6, h, 3.6, '#f4e2c3'); K.roof(-0.8, H + h, -1, 4.4, 2.2, 6.4, '#c8553d', Math.PI / 2); K.box(-0.8, H, 0.85, 1.2, 1.6, 0.12, '#7a4a2a'); K.win(-2.6, H + 1, 0.82, 0.9, 0.8); K.win(1, H + 1, 0.82, 0.9, 0.8);
        if (s >= 2) { K.box(4, H, 0, 2.2, 1.6, 2.2, '#f4e2c3'); K.roof(4, H + 1.6, 0, 2.6, 1.2, 2.6, '#c8553d', Math.PI / 2); }
        if (s >= 4) { K.cyl(-4.6, H, 1, 0.08, 0.08, 3.4, 5, '#1f2a37'); K.box(-4.1, H + 2.4, 1, 1, 1.2, 0.08, '#e0614f'); } },
      math: (K, s) => { const n = 2 + s; for (let i = 0; i < n; i++) K.box(0, H + i * 1.5, -0.6, 3.6 - i * 0.12, 1.5, 3.6 - i * 0.12, i % 2 ? '#7cc4f2' : '#ffd36b'); K.cone(0, H + n * 1.5, -0.6, 2.4, 2.4, 4, '#e0614f', Math.PI / 4); K.win(0, H + n * 1.5 - 1.1, 1.18 - n * 0.06, 0.6, 0.6); },
      social: (K, s) => { const n = 2 + (s >= 2) + (s >= 4), C = ['#e0614f', '#4f9fd3', '#5cb85f', '#d9a63a']; for (let i = 0; i < n; i++) { const x = -4.5 + i * 3, z = (i % 2) * 1.2 - 0.6; K.box(x, H, z, 2.4, 1.4, 2, '#f8ecd6'); K.box(x, H + 2.1, z + 0.2, 2.9, 0.18, 2.6, C[i]); [-1.2, 1.2].forEach(dx => K.cyl(x + dx, H, z + 1.2, 0.08, 0.08, 2.1, 4, '#8a6236')); }
        if (s >= 3) K.tree(5, -1); },
      history: (K, s) => { const h = 3.8 + s * 0.6; K.box(-1, H, -1, 2.6, h, 2.6, '#e9d2ad'); K.cone(-1, H + h, -1, 2.2, 1.8, 4, '#6c5aa8', Math.PI / 4); K.box(-1, H + h - 1.4, 0.32, 0.1, 0.7, 0.1, '#1f2a37'); K.win(-1, H + 0.8, 0.32, 0.7, 0.8);
        K.ball(-1, H + h - 1.1, 0.34, 0.75, '#ffffff', 1); for (let i = 0; i < 6; i++) K.box(5.2 + i * 1.2, H - 0.45, 2 + i * 0.35, 1.1, 0.25, 1.6, i % 2 ? '#b98a5a' : '#a8794c');
        if (s >= 3) { K.box(11, 0, 4.6, 3, 0.7, 1.3, '#d6634a'); K.roof(11, 0.7, 4.6, 0.25, 2.4, 1.6, '#ffffff'); } },
      geo: (K, s) => { const h = 6.6 + s * 0.4; K.cyl(1, H, -0.6, 0.85, 1.35, h, 10, '#ffffff'); [0.3, 0.7].forEach(f => K.cyl(1, H + h * f, -0.6, 1.35 - 0.5 * f - 0.02, 1.38 - 0.5 * (f - 0.12), h * 0.14, 10, '#e0614f'));
        K.cyl(1, H + h, -0.6, 1.1, 1.1, 0.25, 10, '#1f2a37'); K.cyl(1, H + h + 0.25, -0.6, 0.8, 0.8, 1.2, 8, '#ffe28a'); K.cone(1, H + h + 1.45, -0.6, 1.1, 1.1, 8, '#1f2a37'); K.lamp(1, H + h + 0.85, -0.6);
        K.box(-4.4, H + 1, 0.6, 3.6, 2.4, 0.2, '#fdf6e3'); K.box(-4.4, H + 1.9, 0.72, 2.6, 0.25, 0.1, '#3f9a4f'); K.box(-4.4, H, 0.6, 0.3, 1, 0.3, '#8a6236'); },
      science: (K, s) => { const TR = [[-5, -0.4], [-3, 1.2], [3.2, 1], [5.2, -0.6], [-0.8, 2], [1.2, -2.6], [-3.6, -2.4], [4.4, 2.2], [-6, 1.4], [6.4, 0.6], [2.4, -3.2], [-1.8, -3.4]];
        TR.slice(0, 4 + s * 2).forEach((p, i) => K.tree(p[0], p[1], 1 + (i % 3) * 0.2)); if (s >= 2) { K.ball(0, H, 0, 1.9, '#bfe8f2', 0.85); } },
      english: (K, s) => { const h2 = 2.2 + (s >= 3 ? 0.8 : 0); K.box(-3, H, -0.6, 5.4, 2.6, 3, '#9cc7e8'); K.box(-3, H + 2.6, -0.6, 5.6, 0.2, 3.2, '#cfe5f6'); K.win(-4.4, H + 1.2, 0.92, 0.8, 0.7); K.win(-1.6, H + 1.2, 0.92, 0.8, 0.7);
        K.box(2.8, H, -0.8, 3.4, h2, 3, '#fdf0d0'); K.roof(2.8, H + h2, -0.8, 3.4, 1.4, 3.8, '#3d6fb4', 0); K.cyl(2.8, H + h2 + 1.2, -0.8, 0.06, 0.06, 1.8, 4, '#1f2a37'); K.box(3.4, H + h2 + 2.4, -0.8, 1.1, 0.6, 0.06, '#ffb400');
        for (let i = 0; i < 6; i++) K.box(-3 + i * 1.3, H - 0.45, 6.4 + (i % 2) * 0.1, 1.2, 0.25, 1.8, i % 2 ? '#b98a5a' : '#a8794c'); },
      ai: (K, s) => { K.box(-1, H, -0.6, 5, 2.2, 3.5, '#e6ecf3'); K.ball(-1, H + 2.2, -0.6, 2.1, '#c9d7e6', 0.9); K.cyl(-1, H + 4, -0.6, 0.06, 0.06, 1.4, 4, '#5d7f99'); K.lamp(-1, H + 5.5, -0.6); K.win(-2.6, H + 1, 1.18, 0.9, 0.7); K.win(0.6, H + 1, 1.18, 0.9, 0.7);
        K.box(3.6, H, 0.6, 1.6, 1.5, 1.4, '#7cc4f2'); K.box(3.6, H + 1.5, 0.6, 1.2, 1, 1, '#7cc4f2'); K.box(3.3, H + 1.9, 1.12, 0.22, 0.22, 0.05, '#1f2a37'); K.box(3.9, H + 1.9, 1.12, 0.22, 0.22, 0.05, '#1f2a37');
        if (s >= 3) { K.cyl(-5.2, H, 0, 0.12, 0.12, 1.2, 5, '#8ea3ba'); K.cone(-5.2, H + 1.2, 0, 1, 0.7, 8, '#ffffff'); } },
      finance: (K) => { K.box(-0.4, H, -0.4, 5.2, 2.4, 3.4, '#fdf3dc'); for (let i = 0; i < 4; i++) K.cyl(-2.4 + i * 1.33, H, 1.55, 0.22, 0.22, 2.4, 6, '#e3cfa2'); K.box(-0.4, H + 2.4, 0.2, 5.6, 0.3, 4.4, '#e3cfa2');
        K.roof(-0.4, H + 2.7, 0.2, 4.4, 1.5, 5.6, '#d9a63a', Math.PI / 2); K.ball(-0.4, H + 3.3, 2.45, 0.5, '#ffd36b', 1); K.ball(3.6, H + 0.8, 1.4, 0.8, '#9cc7e8', 0.85); K.box(-0.4, H, 1.7, 1, 1.4, 0.12, '#7a4a2a'); },
      game: (K, s) => { K.box(-3.6, H, -1, 0.3, 4.4, 0.3, '#8a6236', 0.35); K.box(-2.4, H, -1, 0.3, 4.4, 0.3, '#8a6236', -0.35);
        PORTALS.forEach((p, i) => { const x = 0.6 + i * 2.3, z = 1 - i * 0.5; K.box(x - 0.8, H, z, 0.35, 2.4, 0.35, p[2]); K.box(x + 0.8, H, z, 0.35, 2.4, 0.35, p[2]); K.box(x, H + 2.4, z, 1.95, 0.4, 0.4, p[2]); K.box(x, H, z, 1.25, 2.3, 0.08, '#b8f0ff'); K.lamp(x, H + 2.9, z); });
        if (s >= 3) { K.ball(6, H + 3, -1, 0.8, '#ff8fb3', 1.15); K.cyl(6, H, -1, 0.03, 0.03, 2.2, 3, '#1f2a37'); } }
    };
    const generic = (K) => { K.box(0, H, -0.5, 3.6, 2.2, 3, '#fdf0d0'); K.roof(0, H + 2.2, -0.5, 3.4, 1.5, 4, '#e0614f', Math.PI / 2); };

    // ---------- 場景物件 ----------
    const world = new T.Group(); scene.add(world);
    const isl = {}, built = {};   // k → mesh；k → 已畫的成長階段
    let wheel = null, plazaMesh = null, glowMesh = null, beam = null, boats = [], ppl = [], flags = new T.Group(); world.add(flags);
    const C3 = k => { const I = BY[k], p = P(I.x, I.y); return { X: p[0], Z: p[1], rx: I.rx * SX, rz: I.ry * SZ }; };
    function buildIsland(k, s) {
      const I = BY[k], c = C3(k), b = builder(), K = kit(b, c.X, c.Z), n = [1, 2, 3, 5, 7][s] || 1;
      LIT = LIT.filter(l => l.k !== k);
      const before = LIT.length;
      body(b, c.X, c.Z, c.rx, c.rz, I.seed, k === 'science' ? TH().forest : TH().grass);
      if (k !== 'science') DECO.slice(0, n).forEach(p => K.tree(p[0] * c.rx, p[1] * c.rz, 0.75));
      (BUILD[k] || generic)(K, s);
      for (let i = before; i < LIT.length; i++) LIT[i].k = k;
      const m = b.mesh(); m.userData.k = k;
      if (isl[k]) { world.remove(isl[k]); isl[k].geometry.dispose(); }
      world.add(isl[k] = m); built[k] = s;
      if (k === 'game') {   // 摩天輪單獨一個 mesh（會轉）
        if (wheel) { world.remove(wheel); wheel.geometry.dispose(); }
        const wb = builder(), W = kit(wb, 0, 0);
        for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; W.box(Math.cos(a) * 2.6, Math.sin(a) * 2.6 - 0.15, 0, 1.05, 0.3, 0.3, '#e0614f', 0); }
        wb.geo(new T.BoxGeometry(0.4, 0.4, 0.5), '#8a6236');
        for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, g = new T.BoxGeometry(0.1, 2.6, 0.1); g.translate(0, 1.3, 0); g.rotateZ(a); wb.geo(g, '#8a6236'); const cb = new T.BoxGeometry(0.6, 0.6, 0.6); cb.translate(Math.sin(-a) * 2.6, Math.cos(a) * 2.6, 0); wb.geo(cb, ['#e0614f', '#ffd36b', '#4f9fd3', '#5cb85f'][i % 4]); }
        wheel = wb.mesh(); wheel.position.set(c.X - 3, H + 4.4, c.Z - 1); wheel.userData.k = 'game'; world.add(wheel);
      }
    }
    // 中央廣場：噴水池、課程地圖看板、家長屋、路燈（連續天數越多越多）；橋；船；走動的小人
    function buildTown(town) {
      [plazaMesh].concat(boats, ppl).forEach(m => { if (m) { world.remove(m); m.geometry.dispose(); } });
      LIT = LIT.filter(l => l.k !== '_');
      const before = LIT.length, b = builder(), p = P(PZ.x, PZ.y), K = kit(b, p[0], p[1]);
      body(b, p[0], p[1], PZ.rx * SX, PZ.ry * SZ, 11, '#efe3cf');
      const mk = TH().mark;   // 廣場地標：噴水池／鐘樓（國一）／天文台（國二）／石山（國三）
      if (mk === 'clock') { K.box(0, H, 0.6, 2.2, 6, 2.2, '#f4e2c3'); K.cone(0, H + 6, 0.6, 1.9, 2, 4, '#3d6fb4', Math.PI / 4); K.ball(0, H + 4.6, 1.72, 0.7, '#ffffff', 1); }
      else if (mk === 'dome') { K.cyl(0, H, 0.6, 2.4, 2.4, 1.6, 12, '#e6ecf3'); K.ball(0, H + 1.6, 0.6, 2.3, '#8e6cc8', 0.8); K.box(1.2, H + 2.6, 0.6, 0.5, 0.5, 2.6, '#1f2a37', 0.6); }
      else if (mk === 'peak') { K.cone(0, H, 0.6, 2.7, 5, 6, '#8d8f94'); K.cone(0, H + 3.4, 0.6, 0.95, 1.7, 6, '#ffffff'); K.cone(1.9, H, 1.2, 1.5, 2.6, 5, '#a7a9ad'); K.cyl(0, H + 4.8, 0.6, 0.06, 0.06, 1.8, 4, '#6b4a32'); K.box(0.6, H + 5.9, 0.6, 1.1, 0.65, 0.1, '#d8432f'); }
      else { K.cyl(0, H, 0.6, 3, 3.1, 0.5, 14, '#d9c3a0'); K.cyl(0, H + 0.05, 0.6, 2.5, 2.5, 0.5, 14, '#bcdff0'); K.cyl(0, H + 0.5, 0.6, 0.25, 0.35, 1.2, 6, '#ffffff'); K.ball(0, H + 1.9, 0.6, 0.45, '#bcdff0', 1); }
      K.box(-7.2, H, -2.4, 0.35, 1.6, 0.35, '#8a6236'); K.box(-7.2, H + 1.6, -2.4, 5.2, 3.4, 0.3, '#fdf6e3'); K.box(-7.2, H + 2.8, -2.2, 3.8, 0.3, 0.12, '#3f9a4f'); K.ball(-6, H + 4.2, -2.22, 0.35, '#e0614f', 0.4);
      K.box(6.1, H, -1.5, 3.8, 2.6, 3.2, '#ffe7c2'); K.roof(6.1, H + 2.6, -1.5, 3.8, 2, 4.4, '#e0614f', Math.PI / 2); K.box(6.1, H, 0.12, 1.1, 1.4, 0.12, '#7a4a2a'); K.win(4.8, H + 1.2, 0.12, 0.7, 0.7);
      for (let i = 0; i < town * 2; i++) { const a = Math.PI * (0.15 + i * 0.27), lx = Math.cos(a) * PZ.rx * SX * 0.86, lz = Math.sin(a) * PZ.ry * SZ * 0.8; K.cyl(lx, H, lz, 0.1, 0.12, 2.2, 5, '#5d6b7a'); K.ball(lx, H + 2.35, lz, 0.3, '#fff6c2', 1); K.lamp(lx, H + 2.35, lz); }
      // 橋：廣場邊 → 每座島的邊
      const edge = (cx, cy, rx, ry, tx, ty, k) => { const a = Math.atan2(ty - cy, tx - cx); return P(cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k); };
      const BR = [];
      KEYS().forEach(k => { const I = BY[k], a = edge(PZ.x, PZ.y, PZ.rx, PZ.ry, I.x, I.y, 0.9), q = edge(I.x, I.y, I.rx, I.ry, PZ.x, PZ.y, 0.9), dx = q[0] - a[0], dz = q[1] - a[1], L = Math.hypot(dx, dz), ry = Math.atan2(-dz, dx);
        const g = new T.BoxGeometry(L, 0.25, 1.1); g.rotateY(ry); g.translate((a[0] + q[0]) / 2, 0.55, (a[1] + q[1]) / 2); b.geo(g, '#e2c08f');
        [-0.6, 0.6].forEach(o => { const r = new T.BoxGeometry(L, 0.35, 0.14); r.translate(0, 0, o); r.rotateY(ry); r.translate((a[0] + q[0]) / 2, 0.75, (a[1] + q[1]) / 2); b.geo(r, '#a8794c'); });
        BR.push([a, q]); });
      const D3 = TH().deco3d; if (D3) D3(kit(b, 0, 0), P, KEYS().map(C3), p, H);   // 這座島的布景（花圃／礁石浮標／紫水晶）併進廣場這個 mesh，不多開物件
      for (let i = before; i < LIT.length; i++) LIT[i].k = '_';
      plazaMesh = b.mesh(); world.add(plazaMesh);
      boats = (IS.BOATS || [[540, 612], [300, 600], [960, 560], [40, 470], [560, 30], [960, 60]]).slice(0, 1 + town).map((bp, i) => { const bb = builder(), q = P(bp[0], bp[1]), B = kit(bb, 0, 0);
        B.box(0, 0, 0, 2.8, 0.7, 1.2, ['#d6634a', '#3d6fb4', '#f2f2f2'][i % 3]); B.cyl(0, 0.7, 0, 0.06, 0.06, 2.4, 4, '#8a6236'); B.roof(0.7, 0.9, 0, 1.3, 1.9, 0.08, '#ffffff', Math.PI / 2);
        const m = bb.mesh(); m.position.set(q[0], 0.15, q[1]); m.rotation.y = i * 1.3; m.userData.ph = i * 0.9; world.add(m); return m; });
      ppl = BR.slice(0, town + 2).map((br, i) => { const pb = builder(), Q = kit(pb, 0, 0); Q.cyl(0, 0, 0, 0.22, 0.3, 0.8, 6, ['#e0614f', '#4f9fd3', '#5cb85f', '#d9a63a', '#8e6cc8'][i % 5]); Q.ball(0, 1.05, 0, 0.3, '#f2c9a0', 1);
        const m = pb.mesh(); m.userData.br = br; m.userData.sp = 1 / (9 + (i * 7) % 8); m.userData.ph = i * 1.7; m.position.set(br[0][0], 0.68, br[0][1]); world.add(m); return m; });
    }
    function buildGlow() {
      if (glowMesh) { world.remove(glowMesh); glowMesh.geometry.dispose(); }
      const b = builder();
      LIT.forEach(l => { const g = l[0] === 'w' ? new T.BoxGeometry(l[4] * 1.05, l[5] * 1.05, 0.06) : new T.SphereGeometry(0.42, 6, 4); g.translate(l[1], l[2], l[3]); b.geo(g, '#ffd65a'); });
      glowMesh = b.mesh(GLOW); glowMesh.renderOrder = 2; world.add(glowMesh);
    }
    // 燈塔的光（今天全部完成才亮）
    {
      const c = C3('geo'), g = new T.ConeGeometry(2.4, 16, 10, 1, true); g.translate(0, -8, 0); g.rotateZ(Math.PI / 2);
      beam = new T.Group(); const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.35, depthWrite: false, side: T.DoubleSide }));
      beam.add(m); beam.position.set(c.X + 1, H + 6.6 + 1.6, c.Z - 0.6); beam.userData.on = false; m.material.opacity = 0; world.add(beam);   // 一直在場景裡、用透明度開關（換島時 GPU 幾何數不變）
    }
    // 發光布景（island-themes.js glow3d：國二的月亮、流星、螢火蟲）：開場每座島各建一次、一直在場景裡，sync() 只換透明度 → 換島物件數不變
    const GLOWS = [], THS = G.KidsIslandThemes || {};
    Object.keys(THS).forEach(id => { const f = THS[id].glow3d; if (!f) return; const b = builder(), pz = P(PZ.x, PZ.y);
      f(kit(b, 0, 0), P, Object.keys(BY).map(C3), pz, H, b);
      const m = b.mesh(new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, depthWrite: false })); m.frustumCulled = false; m.userData.th = THS[id]; scene.add(m); GLOWS.push(m); });

    // 煙火（今天清單全部完成、全站分享罐集滿）：3 團 × 70 顆粒子，CPU 每張更新位置；顏色漸暗＋加法混色＝淡出；每團放 2 次
    let fw = null;
    const FWC = ['#ffd65a', '#ff8fb3', '#8ad3ff'], FWN = 70;
    function fireworks() {
      const g0 = C3('geo'), p = P(PZ.x, PZ.y), at = [[g0.X - 6, 21, g0.Z - 8], [g0.X - 15, 18, g0.Z - 3], [p[0] + 1, 20, p[1] - 6]];
      if (!fw) {
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(3 * FWN * 3), 3)); g.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(3 * FWN * 3), 3));
        fw = new T.Points(g, new T.PointsMaterial({ size: 0.9, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); fw.frustumCulled = false; world.add(fw);
      }
      const vel = [];
      for (let i = 0; i < 3 * FWN; i++) { const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u), sp = 6 + Math.random() * 3; vel.push([Math.cos(a) * s * sp, u * sp, Math.sin(a) * s * sp]); }
      fw.userData = { t: 0, vel, at }; fw.visible = true; dirty = true;
    }
    function fwStep(dt) {
      const U = fw.userData, pos = fw.geometry.attributes.position, colA = fw.geometry.attributes.color; U.t += dt;
      for (let b = 0; b < 3; b++) {
        const l = U.t - b * 0.45, c = col(FWC[b]), on = l >= 0 && l < 3, k = on ? l % 1.5 : 0, fade = on ? Math.max(0, 1 - k / 1.5) : 0;
        for (let j = 0; j < FWN; j++) { const i = b * FWN + j, v = U.vel[i], e = k * (1 - k * 0.25);
          pos.setXYZ(i, U.at[b][0] + v[0] * e, U.at[b][1] + v[1] * e - 2 * k * k, U.at[b][2] + v[2] * e); colA.setXYZ(i, c.r * fade, c.g * fade, c.b * fade); }
      }
      pos.needsUpdate = colA.needsUpdate = true;
      if (U.t > 0.9 + 3) fw.visible = false;
      dirty = true;
    }

    // ---------- 疊在畫面上的 HTML：島名、任務旗、🦉、廣場連結、傳送門、編號圖釘、煙火 ----------
    const ov = document.createElement('div'); ov.className = 'i3-ov';
    const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    let tags = [];   // {el, v: Vector3, ax: 錨點對齊}
    const tag = (html, x, y, z, ax) => { const t = document.createElement('div'); t.innerHTML = html; const el = t.firstElementChild; ov.appendChild(el); tags.push({ el, v: new T.Vector3(x, y, z), ax: ax || 'b' }); return el; };
    let cur = null, lastSync = '';
    function overlay() {
      const st = IS.state(), D = st.D || {}, Q = D.Q || { q: {} };
      ov.innerHTML = ''; tags = [];
      KEYS().forEach(k => { const I = BY[k], S = SUBJ[k] || { i: '', n: k }, q = Q.q && Q.q[k], c = C3(k), gt = k === 'game' && IS.gtTag ? IS.gtTag() : '';   // 遊樂園接遊戲時間（island.js gtTag）
        tag(`<button type="button" class="i3-lb${cur && cur !== k ? ' dim' : ''}" data-k="${k}" aria-label="${esc(S.n + '島：' + I.b + gt + (q ? (q === 'done' ? '（今天的任務完成了）' : '（今天有任務）') : ''))}">${esc(S.i + ' ' + S.n)}${S.n.indexOf(I.b) < 0 ? `<span class="i3-b">・${esc(I.b)}</span>` : ''}${gt ? `<span class="i3-b">${esc(gt)}</span>` : ''}</button>`, c.X, H, c.Z + c.rz * 0.7, 't');
        if (q) tag(`<span class="i3-flag ${q}" aria-hidden="true">${q === 'done' ? '✓' : '！'}</span>`, c.X + c.rx * 0.88, H + 3.4, c.Z + c.rz * 0.3, 'l'); });
      const p = P(PZ.x, PZ.y);
      if (D.L.full) tag('<a class="i3-pl" href="map.html" aria-label="課程地圖：哪些單元學完了">🗺️ 課程地圖</a>', p[0] - 9.5, H, p[1] + 3.5, 't');   // 廣場左前、正前，錯開不疊（右邊是小銀行的名牌）
      tag('<a class="i3-pl i3-pr" href="#parent" aria-label="家長屋（家長專區）">🏠 家長屋</a>', p[0] + 2.5, H, p[1] + 9, 't');
      if (cur === 'game') { const c = C3('game'); PORTALS.forEach((pt, i) => { const a = (G.KidsActs && G.KidsActs.game || []).find(x => x.id === pt[0]); if (a) tag(`<a class="i3-pt" href="${esc(a.href)}" aria-label="傳送門：${esc(pt[1])}" style="border-color:${pt[2]}">${esc(pt[1])}</a>`, c.X + 0.6 + i * 2.3, H + 3.2 + (i % 2) * 1.1, c.Z + 1 - i * 0.5); }); }
      if (cur && BY[cur]) { const c = C3(cur), xs = IS.actsOf(cur).slice(0, 6), n = xs.length;
        xs.forEach((a, i) => { if (PORTALS.some(pt => pt[0] === a.id)) return; const t = Math.PI / 180 * (n > 1 ? 200 + 140 * i / (n - 1) : 270);
          tag(`<a class="i3-pin" href="${esc(IS.hrefOf(cur, a))}" aria-label="${i + 1}. ${esc(a.title)}">${i + 1}</a>`, c.X + Math.cos(t) * c.rx * 0.82, H + 0.4, c.Z + Math.sin(t) * c.rz * 0.78); }); }
      const ok = Q.next || (Q.all ? (KEYS().indexOf('geo') < 0 ? KEYS()[0] : 'geo') : null);
      if (ok && KEYS().indexOf(ok) >= 0) { const c = C3(ok), all = Q.all;
        tag(`<a class="i3-owl" href="${esc(IS.owlHref())}" aria-label="${all ? '🦉 今天的清單全部完成了！' : '🦉 接著做：' + esc((D.T && D.T.next && D.T.next.name) || '')}"><span class="i3-o">🦉</span><b>${all ? '全部完成！' : '接著做！'}</b></a>`, c.X, H + 1.2, c.Z); }   // 站在自己那座島的正中間：站在左後方會疊到隔壁島（英文的貓頭鷹看起來停在 AI 島）
      dirty = true;
    }
    ov.addEventListener('click', e => {
      if (performance.now() < noClick) { e.preventDefault(); e.stopPropagation(); return; }   // 剛剛是拖曳／捏合，不算點
      const lb = e.target.closest('.i3-lb'); if (lb) { IS.zoom(lb.dataset.k); return; }
      const o = e.target.closest('.i3-owl'); if (o) { e.preventDefault(); const h = IS.owlHref(); if (h !== '#home') location.assign(h); }
    }, true);

    // ---------- 時段、成長、任務：island.js 每次重畫都會呼叫 sync() ----------
    const TIME = { day: ['#fdf3dc', '#74cbe0', 2.1, 0xffffff, 2.3, 0xfff4dc, 0], dawn: ['#ffdcc4', '#80c4d8', 1.8, 0xffe2cc, 1.9, 0xffc39a, 0.3],
      dusk: ['#f6b48c', '#5aa5c2', 1.5, 0xffd2b4, 1.6, 0xff9c6c, 0.8], night: ['#132a4c', '#2c6a90', 0.9, 0x8fa8d8, 0.55, 0xa8bce6, 1] };
    function sync() {
      const st = IS.state(), D = st.D || {}, g = D.g, town = g ? g.town : 1, t = TIME[sec.getAttribute('data-time')] || TIME.day;
      let rebuilt = false;
      const th = TH(); pal = th.pal || {};
      // 換島（島 id 或小島名單變了）：舊的小島 mesh、摩天輪、廣場、橋、燈全部移掉 dispose 再重建（事件監聽只在 start() 綁一次，換島不重綁）
      const sig = (IS.island ? IS.island() : '') + '|' + KEYS().join();
      if (built._sig !== sig) {
        Object.keys(isl).forEach(k => { world.remove(isl[k]); isl[k].geometry.dispose(); delete isl[k]; });
        if (wheel) { world.remove(wheel); wheel.geometry.dispose(); wheel = null; }
        LIT = []; Object.keys(built).forEach(k => delete built[k]); built._sig = sig;
      }
      KEYS().forEach(k => { const s = g ? (g.isl[k] || 0) : 1; if (built[k] !== s) { buildIsland(k, s); rebuilt = true; } });
      if (built._town !== town) { buildTown(town); built._town = town; rebuilt = true; }
      if (rebuilt) buildGlow();
      // 海、背景＝這座島的顏色；手動切到比這座島預設更暗的時段才再壓暗
      const dk = th.sea ? Math.max(0, t[6] - (TIME[th.time] || TIME.day)[6]) * 0.5 : 0;
      scene.background = col(th.sky ? th.sky[1] : t[0]); seaMat.color.copy(col(th.sea || t[1])).lerp(NIGHT, dk); starMat.opacity = th.stars ? 0.95 : 0; hemi.intensity = t[2]; hemi.color.setHex(th.light ? th.light[0] : t[3]); sun.intensity = t[4]; sun.color.setHex(th.light ? th.light[1] : t[5]); GLOW.opacity = t[6]; if (glowMesh) glowMesh.visible = t[6] > 0;   // light＝這座島自己的光色（國二：紫粉色的暮光，不用橘色夕陽把紫色染髒）
      beam.userData.on = KEYS().indexOf('geo') >= 0 && (!!(D.Q && D.Q.all) || !!th.beam); beam.children[0].material.opacity = beam.userData.on ? 0.35 : 0;   // 燈塔在地理島上：國中島沒有地理 → 不亮；國一島燈塔光一直亮
      GLOWS.forEach(m => { m.material.opacity = m.userData.th === th ? 1 : 0; });
      // 任務旗（3D 旗桿＋布；上面的 ！／✓ 在 HTML 那層）
      flags.children.slice().forEach(m => { flags.remove(m); m.geometry.dispose(); });
      const Q = (D.Q && D.Q.q) || {};
      Object.keys(Q).forEach(k => { if (KEYS().indexOf(k) < 0) return; const c = C3(k), b = builder(), K = kit(b, c.X + c.rx * 0.88, c.Z + c.rz * 0.3); K.cyl(0, H - 0.2, 0, 0.08, 0.08, 4, 5, '#1f2a37'); K.box(0.85, H + 2.7, 0, 1.6, 1, 0.08, Q[k] === 'done' ? '#2fb36d' : '#ff8a3d'); const m = b.mesh(); m.userData.k = k; flags.add(m); });
      const key = JSON.stringify([Q, D.Q && D.Q.next, D.Q && D.Q.all, cur, D.T && D.T.next && D.T.next.name, IS.gtTag ? IS.gtTag() : '', D.off]);
      if (key !== lastSync || rebuilt) { lastSync = key; overlay(); }
      dirty = true;
    }

    // ---------- 鏡頭：繞 target 轉（theta 水平、phi 離天頂的角度、r 距離） ----------
    const HOME = { x: 0, y: 0, z: 5, r: 112, phi: 0.78, off: 0 }, LIM = { r: [16, 150], phi: [0.32, 1.18] };
    const V = { x: HOME.x, y: HOME.y, z: HOME.z, r: HOME.r, phi: HOME.phi, theta: 0, off: 0 };
    let tw = null, dirty = true, idle = 0, noClick = 0;
    const clamp = (v, a) => Math.max(a[0], Math.min(a[1], v));
    const wide = () => { try { return G.matchMedia('(min-width: 1000px)').matches; } catch (e) { return false; } };
    function fly(to) {
      if (reduced()) { Object.assign(V, to); tw = null; dirty = true; return; }
      tw = { a: Object.assign({}, V), b: to, t0: performance.now(), d: 800 };
    }
    function focus(k) {
      cur = k && BY[k] ? k : null;
      if (cur) { const c = C3(cur); fly({ x: c.X, y: H, z: c.Z, r: 30, phi: 0.86, off: wide() ? 0.18 : 0 }); }
      else fly(Object.assign({}, HOME));
      lastSync = ''; sync();
    }
    function applyCam() {
      const sp = Math.sin(V.phi);
      cam.position.set(V.x + V.r * sp * Math.sin(V.theta), V.y + V.r * Math.cos(V.phi), V.z + V.r * sp * Math.cos(V.theta));
      cam.lookAt(V.x, V.y, V.z);
      const w = cv.clientWidth || 1, h = cv.clientHeight || 1;
      if (V.off > 0.001) cam.setViewOffset(w, h, w * V.off, 0, w, h); else cam.clearViewOffset();
    }

    // ---------- 觸控／滑鼠 ----------
    const ptr = new Map(); let down = null, pinch = 0, multi = false;
    const dist = () => { const a = [...ptr.values()]; return a.length < 2 ? 0 : Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y); };
    function onDown(e) {
      if (e.button > 0 || !e.isPrimary && ptr.size === 0) return;
      ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (ptr.size === 1) { down = { x: e.clientX, y: e.clientY, t: performance.now(), on: e.target === cv }; multi = false; }
      else { multi = true; pinch = dist(); }
      idle = 0; tw = null;
    }
    function onMove(e) {
      const p = ptr.get(e.pointerId); if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      if (ptr.size >= 2) { const d = dist(); if (pinch > 0 && d > 0) V.r = clamp(V.r * pinch / d, LIM.r); pinch = d; dirty = true; return; }
      if (!down || multi) return;
      if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) down.drag = true;
      if (down.drag) { V.theta -= dx * 0.0065; V.phi = clamp(V.phi - dy * 0.005, LIM.phi); dirty = true; }
      idle = 0;
    }
    function onUp(e) {
      if (!ptr.has(e.pointerId)) return;
      ptr.delete(e.pointerId);
      if (ptr.size === 1) { pinch = 0; return; }
      if (ptr.size) return;
      const d = down; down = null;
      if (!d) return;
      if (d.drag || multi) { noClick = performance.now() + 400; return; }
      if (e.type === 'pointerup' && d.on && performance.now() - d.t < 700) tap(e.clientX, e.clientY);
    }
    const ray = new T.Raycaster(), ndc = new T.Vector2();
    function pick(x, y) {
      const r = cv.getBoundingClientRect(); ndc.set((x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1);
      ray.setFromCamera(ndc, cam);
      const hit = ray.intersectObjects(KEYS().map(k => isl[k]).filter(Boolean).concat(wheel ? [wheel] : [], flags.children), false)[0];
      return hit ? hit.object.userData.k : null;
    }
    const tap = (x, y) => IS.zoom(pick(x, y));   // 點海、廣場＝回到全島
    map.addEventListener('pointerdown', onDown);
    G.addEventListener('pointermove', onMove);
    G.addEventListener('pointerup', onUp); G.addEventListener('pointercancel', onUp);
    const onWheel = e => { e.preventDefault(); V.r = clamp(V.r * Math.exp(e.deltaY * 0.0012), LIM.r); tw = null; idle = 0; dirty = true; };
    map.addEventListener('wheel', onWheel, { passive: false });

    // ---------- 尺寸、畫圖迴圈、fps 保險 ----------
    let W = 0, Hh = 0;
    function size() { const w = map.clientWidth, h = map.clientHeight; if (!w || !h || (w === W && h === Hh)) return; W = w; Hh = h; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); dirty = true; }
    const ro = G.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(map); else G.addEventListener('resize', size);
    const onHome = () => document.body.classList.contains('home-page');
    const tmp = new T.Vector3();
    function project() {
      const sp = [];   // 島名＋廣場牌＋貓頭鷹：投影後互相推開（手機寬的地圖很擠，不推會疊在一起）
      tags.forEach(t => { tmp.copy(t.v).project(cam); const vis = tmp.z < 1 && tmp.x > -1.3 && tmp.x < 1.3 && tmp.y > -1.3 && tmp.y < 1.3;
        if (!vis) { t.el.style.visibility = 'hidden'; return; }
        const x = (tmp.x + 1) / 2 * W, y = (1 - tmp.y) / 2 * Hh;
        t.el.style.visibility = '';
        if (/\bi3-(lb|pl|owl)\b/.test(t.el.className)) { if (t.W !== W) { t.W = W; t.w = t.el.offsetWidth; t.h = t.el.offsetHeight; }   // 字級跟著寬度變，寬度變了才重量
          t.x = x - t.w / 2; t.y = t.ax === 't' ? y : y - t.h; t.in = x >= 0 && x <= W && y >= 0 && y <= Hh; sp.push(t); return; }
        t.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) ${t.ax === 't' ? 'translate(-50%,0)' : t.ax === 'l' ? 'translate(0,-50%)' : 'translate(-50%,-100%)'}`; });
      // 兩兩重疊就沿著疊得少的方向各退一半（留 2px 縫）；錨點在畫面內的不准推出地圖邊
      for (let n = 0; n < 30; n++) { let moved = false;
        for (let i = 0; i < sp.length; i++) for (let j = i + 1; j < sp.length; j++) { const a = sp[i], b = sp[j];
          const dx = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) + 2, dy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) + 2;
          if (dx <= 0 || dy <= 0) continue; moved = true;
          if (dy <= dx) { const s = a.y < b.y ? dy / 2 : -dy / 2; a.y -= s; b.y += s; } else { const s = a.x + a.w / 2 < b.x + b.w / 2 ? dx / 2 : -dx / 2; a.x -= s; b.x += s; } }
        sp.forEach(t => { if (t.in) { t.x = Math.max(0, Math.min(W - t.w, t.x)); t.y = Math.max(0, Math.min(Hh - t.h, t.y)); } });
        if (!moved) break; }
      sp.forEach(t => { t.el.style.transform = `translate(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px)`; });
    }
    let raf = 0, last = 0, fps = { n: 0, t0: 0, done: false }, clock = 0;
    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (document.hidden || !onHome() || !W) { last = 0; fps.n = 0; fps.t0 = 0; return; }   // 看不見就不畫（fps 量測也重來）
      size();
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now; clock += dt; idle += dt;
      const still = reduced();
      if (tw) { const k = Math.min(1, (now - tw.t0) / tw.d), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; ['x', 'y', 'z', 'r', 'phi', 'off'].forEach(p => { V[p] = tw.a[p] + (tw.b[p] - tw.a[p]) * e; }); if (k >= 1) tw = null; dirty = true; }
      if (!still) {
        if (!cur && !tw && !ptr.size && idle > 5) { V.theta += dt * 0.05; dirty = true; }
        if (wheel) wheel.rotation.z -= dt * 0.26;
        boats.forEach(m => { m.position.y = 0.15 + Math.sin(clock * 1.9 + m.userData.ph) * 0.12; });
        ppl.forEach(m => { const br = m.userData.br, u = (Math.sin(clock * m.userData.sp * Math.PI * 2 + m.userData.ph) + 1) / 2; m.position.x = br[0][0] + (br[1][0] - br[0][0]) * u; m.position.z = br[0][1] + (br[1][1] - br[0][1]) * u; });
        if (beam.userData.on) beam.rotation.y += dt * 0.8;
        dirty = true;
      }
      if (fw && fw.visible) fwStep(dt);
      const measuring = !fps.done;
      if (!dirty && !measuring) return;
      dirty = false;
      applyCam(); renderer.render(scene, cam); project();
      if (measuring) {   // 前 3 秒（從第 2 張開始算，跳過編譯 shader 那一張）平均 < 20fps → 退回平面島
        if (!fps.t0) { fps.t0 = now; fps.n = 0; return; }
        fps.n++;
        if (now - fps.t0 >= 3000) { fps.done = true; const f = fps.n * 1000 / (now - fps.t0); sec.setAttribute('data-i3fps', f.toFixed(1)); if (f < 20) off('slow'); }
      }
    }
    const onVis = () => { if (!document.hidden) dirty = true; };
    document.addEventListener('visibilitychange', onVis);
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); off('lost'); });

    stop = () => {
      cancelAnimationFrame(raf);
      map.removeEventListener('pointerdown', onDown); G.removeEventListener('pointermove', onMove); G.removeEventListener('pointerup', onUp); G.removeEventListener('pointercancel', onUp);
      map.removeEventListener('wheel', onWheel); document.removeEventListener('visibilitychange', onVis); if (ro) ro.disconnect();
      cv.remove(); ov.remove();
      try { renderer.dispose(); } catch (e) { }
    };

    // 掛上去：canvas＋HTML 層放在 SVG 後面（導覽卡在最上面）
    map.insertBefore(ov, map.querySelector('.isl-tour')); map.insertBefore(cv, ov);
    sec.classList.add('isl-3d');
    cur = (IS.state() || {}).cur || null;
    sync();
    if (cur) { const c = C3(cur); Object.assign(V, { x: c.X, y: H, z: c.Z, r: 30, phi: 0.86, off: wide() ? 0.18 : 0 }); }
    size();
    G.KidsIsland3D = { focus, sync, fireworks, state: () => ({ cur, theta: V.theta, phi: V.phi, r: V.r, fps: sec.getAttribute('data-i3fps'), fw: !!(fw && fw.visible) }),
      // 測試用：場景物件數、GPU 幾何數、夜燈數、HTML 標籤數（換島來回不該一直變多）
      counts: () => ({ world: world.children.length, geo: renderer.info.memory.geometries, lit: LIT.length, isl: Object.keys(isl).sort().join(), tags: tags.length }),
      // 測試用：某座島在畫面上的位置（client 座標）
      screenOf: k => { const c = C3(k); tmp.set(c.X, H + 1, c.Z).project(cam); const r = cv.getBoundingClientRect(); return { x: r.left + (tmp.x + 1) / 2 * r.width, y: r.top + (1 - tmp.y) / 2 * r.height }; } };
    mark('on');
    raf = requestAnimationFrame(frame);
  }
})(window);
