/* island.js — 首頁學習島（2026-11-16）：inline SVG 群島，一座小島＝一科，中央廣場＝課程地圖、家長屋；點島拉近 → 說明卡列該科活動（subjects.js KidsActs）→ 走原本的路由。
   - 任務旗＝KidsDaily.today()（主年級；先修 y 列不插旗），🦉 停在下一個任務旁；成長 0～4 階每次從同步紀錄現算，不新增同步狀態；本機只寫 kids_island_ui。
   - iPad：動畫全用 CSS（隱藏暫停、減少動態關掉），不跑 rAF、不攔捲動、觸控 ≥44px。3D 版＝island3d.js（讀 G.KidsIsland），SVG 一直照畫、3D 失敗就露出來。
   - 全站分享罐（sharePool）集滿 → 煙火＋橫幅。
   - 2026-12-04 三座年級島（DECISIONS.md）：isles()／actsOf() 用 KidsGrades.only() 篩這座島（12-04 再追加：三座島各自獨立、沒有共用港口，港口那幾區只在五六年級島；國二數學不借用）；布景（配色、樹、地標、裝飾）＝island-themes.js；進度分島算。12-22 加國三島（目前只有數學動畫）。 */
(function (G) {
  'use strict';
  const obj = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
  // ---------- 純函式（test/island.test.js） ----------
  const KS = ['chinese', 'math', 'social', 'history', 'geo', 'science', 'english', 'ai', 'game'];
  // 時段（裝置時鐘）：清晨 5–8、白天 8–17、黃昏 17–19、夜晚
  const TIMES = [['dawn', '🌅', '清晨'], ['day', '☀️', '白天'], ['dusk', '🌇', '黃昏'], ['night', '🌙', '夜晚']];
  const phase = h => (h >= 5 && h < 8 ? 'dawn' : h >= 8 && h < 17 ? 'day' : h >= 17 && h < 19 ? 'dusk' : 'night');
  // kids_daily（dd）的科目代碼 → 島（代碼見 kids-daily.js）
  const CODE = { e: 'english', d: 'english', b: 'english', j: 'english', p: 'english', m: 'math', u: 'math', f: 'math', x: 'math', c: 'chinese', o: 'chinese', s: 'social', n: 'science', h: 'history', v: 'history', g: 'geo', w: 'geo', a: 'ai' };
  const shift = (d, n) => new Date(Date.UTC(2000 + +d.slice(0, 2), +d.slice(2, 4) - 1, +d.slice(4, 6)) + n * 864e5).toISOString().slice(2, 10).replace(/-/g, '');
  // sum＝KESyncMerge.ddSum(kids_daily)：{YYMMDD:{代碼:[題數,答對]}} → 各島練習天數、連續天數（今天還沒練就從昨天往回數）
  function ddStats(sum, today) {
    const per = {}, any = new Set(), s = obj(sum);
    Object.keys(s).forEach(d => {
      if (!/^\d{6}$/.test(d) || d > today) return;
      Object.keys(obj(s[d])).forEach(c => { const k = CODE[c], v = s[d][c]; if (k && Array.isArray(v) && +v[0] > 0) { (per[k] = per[k] || new Set()).add(d); any.add(d); } });
    });
    let streak = 0;
    if (/^\d{6}$/.test(today)) for (let d = any.has(today) ? today : shift(today, -1); any.has(d); d = shift(d, -1)) streak++;
    const days = {}; Object.keys(per).forEach(k => { days[k] = per[k].size; });
    return { days, streak };
  }
  // KidsCompletion.build(...).subjects → 各島平均完成度（%）；國語閱讀＋成語都算書院、Scratch 塔防算遊樂園
  const CAT = { chinese: 'chinese', idioms: 'chinese', jc: 'chinese', english: 'english', social: 'social', science: 'science', math: 'math', geo: 'geo', ai: 'ai', scratch: 'game' };
  // 分島算（12-04；KG＝window.KidsGrades，v＝島 id 'g5'|'g7'|'g8'）：只算這座島＋共用的；沒給＝全部
  function pctOf(subjects, KG, v) {
    const acc = {}, out = {};
    (Array.isArray(subjects) ? subjects : []).forEach(s => { const k = CAT[obj(s).k]; if (!k) return; (s.units || []).forEach(u => { if (!inIsl(KG, v, k, obj(u).key)) return; const a = acc[k] = acc[k] || [0, 0]; a[0] += obj(u).status === 'done' ? 100 : Math.max(0, Math.min(100, +obj(u).pct || 0)); a[1]++; }); });
    Object.keys(acc).forEach(k => { out[k] = Math.round(acc[k][0] / acc[k][1]); });
    return out;
  }
  const learnedN = (L, KG, v) => Object.keys(obj(L)).filter(id => { const x = L[id]; return x && x.at && !x.removedAt && inIsl(KG, v, 'english', id); }).length;
  // ---------- 三座年級島（2026-12-04 DECISIONS；KG.island()/only()/islandOfKey()/ISLANDS＝grades.js 合約） ----------
  const GRADED = ['chinese', 'math', 'social', 'science', 'english'], PORT = ['history', 'geo', 'ai', 'game', 'finance'];   // PORT＝港口那幾區（12-04 再追加：只在五六年級島，grades.js G5_ONLY）
  const THEME = G.KidsIslandThemes || { g5: { pal: {}, sea: '#74cbe0', shal: '#b5ebee', grass: '#8fd16a', forest: '#79c25e' } }, ART = G.KidsIslandArt || { tree: {}, mark: {} }, no = () => '';   // 外觀表＋畫法（island-themes.js，要先載入；沒載到＝素色島，不壞）
  // 這科開放的冊：國小（一律開）＋登記檔 ready 的冊＋只有動畫的冊（e.anim：國二、國三數學）；冊碼交給 only() 認島
  const openBooks = (k, KG) => ['g5a', 'g6a'].concat(...KG.entries(k).map(e => (e.books || []).filter(b => KG.bookReady(e, b) || e.anim).map(b => b.id)));
  // 島有哪些年級的內容（只算已開放的冊）：null＝不分年級（共用港口）
  const islTracks = (k, KG) => (!KG || KG.SHARED.indexOf(k) >= 0 ? null : openBooks(k, KG).map(KG.bookTrack).filter((t, i, a) => a.indexOf(t) === i));
  // 這座島畫哪些小島：[{k}]；這座島沒有開放內容的科不畫（12-04 再追加：三座島各自獨立，港口那幾區只在五六年級島、國二數學不借用國一）
  function isles(KG, isl) {
    const all = GRADED.concat(PORT).map(k => ({ k }));
    return !KG || !isl ? all : all.filter(x => KG.only(PORT.indexOf(x.k) < 0 ? openBooks(x.k, KG) : ['-'], null, { subject: x.k, island: isl }).length);
  }
  // 單元／學會項目算不算這座島
  const inIsl = (KG, isl, k, key) => !KG || !isl || KG.only([key], x => x, { subject: k, island: isl }).length > 0;
  // 成長：分數＝完成度 % ＋ 練習天數×3（最多 10 天）＋ 英文學會數×0.3（最多 30）；0 / <15 / <40 / <70 / ≥70 → 0～4 階
  const STAGE = [15, 40, 70];
  const score = x => Math.max(0, +obj(x).pct || 0) + 3 * Math.min(10, Math.max(0, +obj(x).days || 0)) + Math.min(30, Math.max(0, +obj(x).learned || 0) * 0.3);
  const stage = x => { const s = score(x); return s <= 0 ? 0 : 1 + STAGE.filter(t => s >= t).length; };
  // 全島（船、路燈、走動的小人）看連續天數：1 / 3 / 7 / 14 天
  const townStage = n => [1, 3, 7, 14].filter(t => +n >= t).length;
  function growth(o) {
    o = obj(o); const isl = {};
    const off = Array.isArray(o.off) ? o.off : [];   // 這座島沒畫的小島 → 0
    KS.forEach(k => { isl[k] = off.indexOf(k) >= 0 ? 0 : stage({ pct: obj(o.pct)[k], days: obj(o.days)[k], learned: k === 'english' ? o.learned : 0 }); });
    return { isl, town: townStage(o.streak) };
  }
  // 今日清單（KidsDaily.today()）→ 各島任務旗、🦉 要停的島、是否全部完成
  function quests(T) {
    const q = {}, rows = T && Array.isArray(T.rows) ? T.rows : [];
    rows.forEach(r => { if (r && r.key !== 'y' && KS.indexOf(r.k) >= 0) q[r.k] = q[r.k] === 'todo' || !r.done ? 'todo' : 'done'; });   // 同一座島兩列（英文＋英文閱讀）：都完成才插 ✓
    return { q, next: T && T.next && KS.indexOf(T.next.k) >= 0 ? T.next.k : null, all: !!(T && T.allDone && rows.length) };
  }
  // sharePool 的回應{ok, pool:{done, goal}} → 集滿了沒；格式不對、goal ≤ 0＝沒滿
  function poolFull(r) { const p = obj(obj(r).pool || r), d = +(p.done != null ? p.done : p.total), g = +p.goal; return g > 0 && d >= g; }
  const core = { KS, TIMES, phase, CODE, shift, ddStats, pctOf, learnedN, GRADED, PORT, THEME, openBooks, islTracks, isles, inIsl, score, stage, townStage, growth, quests, poolFull };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof document === 'undefined') return;
  const sec = document.getElementById('island');
  if (!sec || !G.KidsSubjects) return;

  // ---------- 島的長相 ----------
  // [科, 中心 x, y, 半徑 rx, ry, 形狀種子, 建築名, 一句話]（viewBox 1000×640；斜俯視：島身往下 14 是崖壁）
  const ISL = [['chinese', 165, 150, 100, 58, 1, '書院', '讀文章、聽成語故事、練寫作文的地方。'], ['math', 405, 120, 92, 54, 2, '數字塔', '一層一層往上爬：計算、應用題、單元練習。'],
    ['social', 640, 130, 100, 58, 3, '市集廣場', '每個攤位是一個單元，認識臺灣和社會生活。'], ['history', 862, 205, 96, 56, 4, '時光碼頭', '坐上時光搖搖車，從古文明一路看到今天。'],
    ['geo', 868, 425, 92, 54, 5, '燈塔・地圖站', '看懂方位和地圖，認識臺灣和全世界。'], ['science', 680, 530, 104, 58, 6, '森林', '太陽、植物、天氣、星空…在森林裡找答案。'],
    ['english', 430, 545, 112, 58, 7, '港口', '單字、句型、課本，還有全民英檢考場。'], ['ai', 190, 500, 96, 56, 8, '機器人實驗室', '學會和 AI 好好相處：不被唬、問得好、守住秘密。'],
    ['game', 120, 325, 96, 56, 9, '遊樂園', '做自己的遊戲，或穿過傳送門去其他遊戲島。'],
    // 2026-12-02：💰 小小巴菲特（subjects.js KidsIslandsExtra）：不算成長、任務（KS 不含它）
    ['finance', 750, 318, 62, 40, 10, '小銀行', '跟 Yoda 老師學管錢：需要和想要、存錢、分享。']];
  const BY = {}; ISL.forEach(a => { BY[a[0]] = { k: a[0], x: a[1], y: a[2], rx: a[3], ry: a[4], seed: a[5], b: a[6], line: a[7] }; });
  const PZ = { x: 500, y: 330, rx: 118, ry: 66 };
  const EXTRA = G.KidsIslandsExtra || [], SUBJ = {}; G.KidsSubjects.concat(EXTRA).forEach(s => { SUBJ[s.k] = s; }); const S0 = Object.assign({}, SUBJ);
  const PORTALS = [['hero-island', '勇者島', '#e0614f'], ['hero-world', '方塊世界', '#4f8a4a'], ['kids-town', '小朋友鎮', '#d9a63a']];
  const f1 = n => +(+n).toFixed(1);
  const pts = a => a.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ');
  const poly = (a, c, x) => `<polygon points="${pts(a)}" fill="${c}"${x || ''}/>`;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // 圓潤的有機形狀：橢圓加兩層正弦起伏，12 點用二次曲線接起來
  function blob(cx, cy, rx, ry, seed, k) {
    const n = 12, P = [], mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, w = 1 + 0.09 * Math.sin(3 * a + seed) + 0.05 * Math.sin(5 * a + seed * 2); P.push([cx + Math.cos(a) * rx * k * w, cy + Math.sin(a) * ry * k * w]); }
    let d = 'M' + pts([mid(P[n - 1], P[0])]).replace(',', ' ');
    for (let i = 0; i < n; i++) { const q = mid(P[i], P[(i + 1) % n]); d += `Q${f1(P[i][0])} ${f1(P[i][1])} ${f1(q[0])} ${f1(q[1])}`; }
    return d + 'Z';
  }
  // 斜俯視的盒子：正面＋右側面＋頂面；lights 收集窗戶
  let LIGHTS = [];
  function box(x, y, w, h, c, dk, tp) {
    const dx = w * 0.32, dy = w * 0.2;
    return poly([[x, y], [x + w, y], [x + w, y - h], [x, y - h]], c) + poly([[x + w, y], [x + w + dx, y - dy], [x + w + dx, y - dy - h], [x + w, y - h]], dk)
      + poly([[x, y - h], [x + w, y - h], [x + w + dx, y - h - dy], [x + dx, y - h - dy]], tp || dk);
  }
  const roof = (x, y, w, h, c, dk) => { const dx = w * 0.32, dy = w * 0.2; return poly([[x - 4, y], [x + w / 2, y - h], [x + w + 4, y]], c) + poly([[x + w + 4, y], [x + w / 2, y - h], [x + w / 2 + dx, y - h - dy], [x + w + dx + 4, y - dy]], dk); };
  const win = (x, y, w, h) => { LIGHTS.push([x, y, w, h]); return `<rect x="${f1(x)}" y="${f1(y)}" width="${w}" height="${h}" rx="1.5" fill="#5d7f99"/>`; };
  const tree = (x, y, s) => (ART.tree[theme().tree] || no)(x, y, s);
  const txt = (x, y, t, sz, c, x2) => `<text x="${f1(x)}" y="${f1(y)}" font-size="${sz}" text-anchor="middle" fill="${c}"${x2 || ''}>${t}</text>`;
  // 各島的代表建築（s＝成長階段 0～4：房子變高、攤位變多…）
  const BUILD = {
    chinese: (x, y, s) => box(x - 34, y, 56, 26 + (s >= 3 ? 10 : 0), '#f4e2c3', '#d7bd95') + roof(x - 34, y - 26 - (s >= 3 ? 10 : 0), 56, 22, '#c8553d', '#9e3f2c')
      + `<rect x="${x - 12}" y="${y - 15}" width="12" height="15" fill="#7a4a2a"/>` + win(x - 28, y - 20, 9, 8) + win(x + 6, y - 20, 9, 8)
      + (s >= 2 ? box(x + 34, y + 6, 22, 16, '#f4e2c3', '#d7bd95') + roof(x + 34, y - 10, 22, 12, '#c8553d', '#9e3f2c') : '') + (s >= 4 ? txt(x - 6, y - 56, '📜', 18, '#000') : ''),
    math: (x, y, s) => { let o = '', n = 2 + s, h = 15; for (let i = 0; i < n; i++) { o += box(x - 18, y - i * h, 36, h, i % 2 ? '#7cc4f2' : '#ffd36b', i % 2 ? '#4f9fd3' : '#e8b53f', '#fff2c4') + txt(x, y - i * h - 3.5, String(i + 1), 11, '#1f2a37', ' font-weight="700"'); } return o + poly([[x - 20, y - n * h], [x + 6, y - n * h - 22], [x + 30, y - n * h - 7]], '#e0614f') + win(x + 22, y - n * h + 6, 5, 6); },
    social: (x, y, s) => { let o = ''; const n = 2 + (s >= 2) + (s >= 4), C = ['#e0614f', '#4f9fd3', '#5cb85f', '#d9a63a']; for (let i = 0; i < n; i++) { const sx = x - 52 + i * 30, sy = y + (i % 2) * 8; o += box(sx, sy, 24, 14, '#f8ecd6', '#d9c3a0') + poly([[sx - 3, sy - 14], [sx + 27, sy - 14], [sx + 32, sy - 24], [sx + 2, sy - 24]], C[i]) + `<rect x="${sx + 4}" y="${sy - 9}" width="16" height="4" fill="#fff" opacity=".7"/>`; } return o + (s >= 3 ? tree(x + 50, y - 20, 0.8) : ''); },
    history: (x, y, s) => { const h = 38 + s * 6; let o = ''; for (let i = 0; i < 5; i++) o += `<rect x="${x + 44 + i * 13}" y="${y + 18 + i * 3}" width="12" height="7" fill="#b98a5a" stroke="#8a6236" stroke-width="1"/>`;
      return o + box(x - 14, y, 26, h, '#e9d2ad', '#c9ab7f') + roof(x - 14, y - h, 26, 16, '#6c5aa8', '#4e3f82') + `<circle cx="${x - 1}" cy="${y - h + 12}" r="8" fill="#fff" stroke="#4e3f82" stroke-width="2"/><path d="M${x - 1} ${y - h + 12}v-5M${x - 1} ${y - h + 12}h4" stroke="#1f2a37" stroke-width="1.6"/>` + win(x - 8, y - 14, 7, 8)
        + (s >= 3 ? `<path d="M${x + 92} ${y + 36}h34l-6 9h-24z" fill="#d6634a"/><path d="M${x + 108} ${y + 34}v-22l14 18z" fill="#fff"/>` : ''); },
    geo: (x, y, s) => { const h = 66 + s * 4, b = 13, t = 8; let o = poly([[x - b, y], [x + b, y], [x + t, y - h], [x - t, y - h]], '#fff');
      for (let i = 1; i < 4; i += 2) { const y1 = y - h * i / 4, y2 = y - h * (i + 1) / 4, w1 = b - (b - t) * i / 4, w2 = b - (b - t) * (i + 1) / 4; o += poly([[x - w1, y1], [x + w1, y1], [x + w2, y2], [x - w2, y2]], '#e0614f'); }
      LIGHTS.push(['lamp', x, y - h - 8]);
      return o + `<rect x="${x - 10}" y="${y - h - 16}" width="20" height="14" rx="3" fill="#ffe28a" stroke="#1f2a37" stroke-width="2"/>` + poly([[x - 13, y - h - 16], [x, y - h - 28], [x + 13, y - h - 16]], '#1f2a37')
        + `<rect x="${x - 62}" y="${y - 30}" width="40" height="26" rx="3" fill="#fdf6e3" stroke="#8a6236" stroke-width="3"/><path d="M${x - 56} ${y - 12}q8-12 14-4t14-6" stroke="#3f9a4f" stroke-width="3" fill="none"/><rect x="${x - 45}" y="${y - 4}" width="4" height="10" fill="#8a6236"/>`; },
    science: (x, y, s) => { let o = ''; const T = [[-50, -4], [-30, 12], [32, 10], [52, -6], [-8, 20], [12, -26], [-36, -24], [44, 22], [-60, 14], [64, 6], [24, -32], [-18, -34]]; T.slice(0, 4 + s * 2).forEach((p, i) => { o += tree(x + p[0], y + p[1], 1 + (i % 3) * 0.2); });
      return (s >= 2 ? `<path d="M${x - 18} ${y + 2}a18 16 0 0 1 36 0z" fill="#bfe8f2" stroke="#4f9fd3" stroke-width="2"/><path d="M${x} ${y - 14}v16M${x - 12} ${y - 6}h24" stroke="#4f9fd3" stroke-width="1.5"/>` : '') + o; },
    english: (x, y, s) => { let o = ''; for (let i = 0; i < 6; i++) o += `<rect x="${x - 30 + i * 13}" y="${y + 34 + (i % 2)}" width="12" height="8" fill="#b98a5a" stroke="#8a6236" stroke-width="1"/>`;
      return o + box(x - 50, y + 4, 54, 26, '#9cc7e8', '#6aa3cf', '#cfe5f6') + txt(x - 23, y - 6, 'ABC', 13, '#1f2a37', ' font-weight="800"') + win(x - 44, y - 2, 8, 7) + win(x - 8, y - 2, 8, 7)
        + box(x + 22, y - 2, 34, 22 + (s >= 3 ? 8 : 0), '#fdf0d0', '#e3c98f') + roof(x + 22, y - 24 - (s >= 3 ? 8 : 0), 34, 14, '#3d6fb4', '#2b5390') + txt(x + 39, y - 7, '考場', 10, '#1f2a37', ' font-weight="700"')
        + `<path d="M${x + 39} ${y - 38 - (s >= 3 ? 8 : 0)}v-16" stroke="#1f2a37" stroke-width="2"/><path d="M${x + 39} ${y - 54 - (s >= 3 ? 8 : 0)}l13 4-13 4z" fill="#ffb400"/>`; },
    ai: (x, y, s) => { LIGHTS.push(['lamp', x - 6, y - 58]);
      return box(x - 30, y, 50, 22, '#e6ecf3', '#bcc8d6') + `<path d="M${x - 30} ${y - 22}a25 24 0 0 1 50 0z" fill="#c9d7e6" stroke="#8ea3ba" stroke-width="2"/><path d="M${x - 6} ${y - 46}v-12" stroke="#5d7f99" stroke-width="2"/>`
        + win(x - 24, y - 14, 9, 7) + win(x + 6, y - 14, 9, 7) + `<rect x="${x + 30}" y="${y - 24}" width="18" height="16" rx="4" fill="#7cc4f2" stroke="#1f2a37" stroke-width="2"/><circle cx="${x + 35}" cy="${y - 16}" r="2.4" fill="#1f2a37"/><circle cx="${x + 43}" cy="${y - 16}" r="2.4" fill="#1f2a37"/><rect x="${x + 32}" y="${y - 8}" width="14" height="10" rx="2" fill="#5d7f99"/>`
        + (s >= 3 ? `<path d="M${x - 58} ${y - 4}a12 12 0 0 1 20 -14z" fill="#fff" stroke="#8ea3ba" stroke-width="2"/><path d="M${x - 48} ${y - 10}v12" stroke="#8ea3ba" stroke-width="2"/>` : ''); },
    // 小銀行：三角山牆＋柱子＋金幣招牌（成長階段不變大：財商不算成長）
    finance: (x, y) => box(x - 30, y, 52, 24, '#fdf3dc', '#e3cfa2') + poly([[x - 35, y - 24], [x - 4, y - 42], [x + 27, y - 24]], '#d9a63a') + poly([[x + 27, y - 24], [x - 4, y - 42], [x + 13, y - 52], [x + 44, y - 34]], '#b8862a')
      + [0, 1, 2, 3].map(i => `<rect x="${x - 26 + i * 13}" y="${y - 22}" width="4" height="20" fill="#e3cfa2"/>`).join('') + `<circle cx="${x - 4}" cy="${y - 31}" r="6" fill="#ffd36b" stroke="#b8862a" stroke-width="1.5"/>`
      + `<g transform="translate(${x + 44} ${y - 6})"><path d="M-10 0a10 9 0 0 1 20 0v8h-20z" fill="#9cc7e8" stroke="#4f9fd3" stroke-width="1.5"/><circle cy="-4" r="3" fill="#ffd36b"/></g>`,
    game: (x, y, s) => { let sp = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; sp += `<path d="M0 0L${f1(Math.cos(a) * 26)} ${f1(Math.sin(a) * 26)}" stroke="#8a6236" stroke-width="2"/><circle cx="${f1(Math.cos(a) * 26)}" cy="${f1(Math.sin(a) * 26)}" r="4.5" fill="${['#e0614f', '#ffd36b', '#4f9fd3', '#5cb85f'][i % 4]}"/>`; }
      let o = `<path d="M${x - 46} ${y + 2}l12 -40l12 40" stroke="#8a6236" stroke-width="3" fill="none"/><g transform="translate(${x - 34} ${y - 40})"><g class="isl-wheel"><circle r="26" fill="none" stroke="#e0614f" stroke-width="3"/>${sp}</g></g>`;
      PORTALS.forEach((p, i) => { const px = x + 4 + i * 26, py = y + 10 - i * 6; o += `<path d="M${px} ${py}v-20a10 10 0 0 1 20 0v20z" fill="${p[2]}"/><path d="M${px + 4} ${py}v-17a6 6 0 0 1 12 0v17z" fill="#b8f0ff"/>`; LIGHTS.push(['lamp', px + 10, py - 12]); });
      return o + (s >= 3 ? `<circle cx="${x + 64}" cy="${y - 26}" r="9" fill="#ff8fb3"/><path d="M${x + 64} ${y - 17}v14" stroke="#1f2a37"/>` : ''); }
  };
  // 島身（淺水圈、崖壁、沙灘、草地）＋小樹（越熱鬧越多）＋建築
  const DECO = [[-0.62, 0.05], [0.6, 0.18], [-0.35, 0.42], [0.36, -0.42], [-0.7, -0.28], [0.68, -0.22], [0.15, 0.5]];
  function island(I, s) {
    const { k, x, y, rx, ry, seed } = I, n = [1, 2, 3, 5, 7][s] || 1;
    const th = theme();
    let o = `<path d="${blob(x, y + 6, rx, ry, seed, 1.2)}" class="isl-shal"/><path d="${blob(x, y + 14, rx, ry, seed, 1)}" fill="#b5835a"/><path d="${blob(x, y, rx, ry, seed, 1)}" fill="#f3e2b0"/><path d="${blob(x, y - 2, rx, ry, seed + 0.4, 0.84)}" fill="${k === 'science' ? th.forest : th.grass}"/>`;
    if (k !== 'science') DECO.slice(0, n).forEach(p => { o += tree(x + p[0] * rx, y + p[1] * ry, 0.75); });
    return pal(o + BUILD[k](x, y - 4, s));
  }
  const pal = s => s.replace(/#[0-9a-f]{6}/g, c => theme().pal[c] || c);   // 換成這座島的配色（island-themes.js pal）
  // 中央廣場：地標（ART.mark）、課程地圖看板、家長屋（連結在上層）
  function plaza(town) {
    const { x, y, rx, ry } = PZ;
    let o = `<path d="${blob(x, y + 12, rx, ry, 11, 1)}" fill="#b5835a"/><path d="${blob(x, y, rx, ry, 11, 1)}" fill="#efe3cf"/>` + (ART.mark[theme().mark] || no)(x, y, { box, roof })
      + `<rect x="${x - 92}" y="${y - 40}" width="52" height="34" rx="4" fill="#fdf6e3" stroke="#8a6236" stroke-width="3"/><path d="M${x - 86} ${y - 18}q10-14 18-6t20-8" stroke="#3f9a4f" stroke-width="3" fill="none"/><circle cx="${x - 52}" cy="${y - 30}" r="4" fill="#e0614f"/><rect x="${x - 68}" y="${y - 6}" width="4" height="14" fill="#8a6236"/>`
      + box(x + 42, y - 2, 38, 26, '#ffe7c2', '#e8c48f') + roof(x + 42, y - 28, 38, 20, '#e0614f', '#b8493a') + `<rect x="${x + 55}" y="${y - 16}" width="11" height="14" fill="#7a4a2a"/>` + win(x + 46, y - 22, 7, 7);
    for (let i = 0; i < town * 2; i++) { const a = Math.PI * (0.15 + i * 0.27), lx = x + Math.cos(a) * rx * 0.86, ly = y + Math.sin(a) * ry * 0.8; o += `<rect x="${f1(lx - 1.5)}" y="${f1(ly - 22)}" width="3" height="22" fill="#5d6b7a"/>`; LIGHTS.push(['lamp', lx, ly - 24]); }
    return pal(o);
  }
  // 橋（廣場 → 每座島）；走動的小人沿著橋來回（CSS 動畫，--dx/--dy＝橋的方向）
  const edge = (I, tx, ty, k) => { const a = Math.atan2(ty - I.y, tx - I.x); return [I.x + Math.cos(a) * I.rx * k, I.y + Math.sin(a) * I.ry * k]; };
  function bridges(town) {
    let o = '', ppl = '';
    drawn().forEach((a, i) => {
      const I = BY[a[0]], p = edge(PZ, I.x, I.y, 0.9), q = edge(I, PZ.x, PZ.y, 0.9);
      o += `<path d="M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}" stroke="#a8794c" stroke-width="12" stroke-linecap="round"/><path d="M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}" stroke="#e2c08f" stroke-width="8" stroke-dasharray="5 3"/>`;
      // 外層 g 放位置、內層 g 跑 CSS 動畫
      if (i < town + 2) ppl += `<g transform="translate(${f1(p[0])} ${f1(p[1] - 6)})"><g class="isl-p" style="--dx:${f1(q[0] - p[0])}px;--dy:${f1(q[1] - p[1])}px;animation-duration:${9 + (i * 7) % 8}s;animation-delay:-${i * 1.7}s"><circle r="3.4" cy="-9" fill="#f2c9a0"/><rect x="-3.5" y="-6" width="7" height="9" rx="3" fill="${['#e0614f', '#4f9fd3', '#5cb85f', '#d9a63a', '#8e6cc8'][i % 5]}"/></g></g>`;
    });
    return o + ppl;
  }
  const i3 = (m, a) => { try { const T = G.KidsIsland3D; if (T && T[m]) T[m](a); } catch (e) { } };   // 3D 版還在才同步（退回平面版時是 null）
  const BOATS = [[540, 612], [300, 600], [960, 560], [40, 470], [560, 30], [960, 60]];
  const boats = town => BOATS.slice(0, 1 + town).map((b, i) => `<g transform="translate(${b[0]} ${b[1]})"><g class="isl-boat" style="animation-delay:-${i * 0.9}s"><path d="M-16 0h32l-6 8h-20z" fill="${['#d6634a', '#3d6fb4', '#f2f2f2'][i % 3]}"/><path d="M0 -2v-20l13 17z" fill="#fff"/></g></g>`).join('');
  const WAVES = [[60, 60], [290, 40], [770, 40], [960, 310], [520, 450], [330, 380], [60, 600], [800, 620], [600, 250]];

  // ---------- 狀態 ----------
  const UIK = 'kids_island_ui';
  const ldUI = () => { try { return obj(JSON.parse(localStorage.getItem(UIK))); } catch (e) { return {}; } };
  const saveUI = p => { try { localStorage.setItem(UIK, JSON.stringify(Object.assign(ldUI(), p))); } catch (e) { } };
  const ld = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const loggedIn = () => { try { const A = G.KidsAuth; return !!(A && A.configured() && A.isLoggedIn()); } catch (e) { return false; } };
  const reduced = () => { try { return G.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const narrow = () => { try { return G.matchMedia('(max-width: 600px)').matches; } catch (e) { return false; } };
  let NW = false;   // 上次畫的時候是不是手機寬（名牌只寫科名）；跨過 600px 才重畫
  const hrefOf = (k, a) => a.href || `#s/${k}/${a.id}`;
  // 只留這座島的活動（跟科目頁同一套：國文卡 key g7a／g8a、國語＝五六年級）
  const actsOf = (k, f) => { const xs = (G.KidsActs && G.KidsActs[k] || []).filter(f || (a => !a.hidden)), kg = KG(); return kg && kg.only ? kg.only(xs, a => a.key || a.id, { subject: k }) : xs; };
  const segsOf = k => actsOf(k, a => a.find);   // 單段動畫（subjects.js）：打字搜尋才出現
  const strip = h => String(h || '').replace(/^index\.html(?=#)/, '');
  const KG = () => G.KidsGrades || null;
  // 目前在哪座島、主年級的島（grades.js）；沒載 grades.js＝''
  const islNow = () => { try { return KG() ? KG().island() : ''; } catch (e) { return ''; } };
  const mainIsl = () => { try { return KG() ? KG().mainIsland() : ''; } catch (e) { return ''; } };
  // 版面：這座島畫哪些小島（isles）；on＝畫的科
  function layout() { const isl = islNow(), list = isles(KG(), isl); return { isl, main: mainIsl(), list, on: list.map(x => x.k), full: !KG() || KG().full(KG().view()) }; }   // full＝false：國三島只有動畫，段考複習、課程地圖不放
  let D = { logged: false, g: null, Q: { q: {}, next: null, all: false }, T: null, L: layout() }, cur = null, timeMode = ldUI().time || 'auto';
  const drawn = () => ISL.filter(a => D.L.on.indexOf(a[0]) >= 0);
  const theme = () => THEME[D.L.isl] || THEME.g5;

  // 遊樂園牌子後面接遊戲時間（gametime.js）；沒登入、家長關掉＝不接
  function gtTag() { try { const t = G.KidsGameTime ? G.KidsGameTime.entryText() : ''; return t ? '・' + t.replace(/^🎮\s*/u, '') : ''; } catch (e) { return ''; } }
  function gather() {
    const kg = KG(), L = layout(), o = { logged: loggedIn(), g: null, Q: { q: {}, next: null, all: false }, T: null, L };   // 畫哪些小島：沒登入也照目前的島
    if (!o.logged) return o;
    const home = L.isl === L.main;   // 主年級的島才有每日清單（任務旗、🦉、練習天數）
    try { o.T = G.KidsDaily.today(); if (home) o.Q = quests(o.T); } catch (e) { }
    try { if (G.KidsGameTime) G.KidsGameTime.peek(); } catch (e) { }   // 遊樂園牌子的「剩幾分」：背景問一次，回來發 kids-gametime 再重畫
    // 進度分島算：完成度、學會數只算這座島＋共用的；沒畫的小島 0
    const in_ = { off: KS.filter(k => L.on.indexOf(k) < 0) };
    try { in_.pct = pctOf(G.KidsCompletion.build(G.KidsDone.data(), G.KidsDone.ctx()).subjects, kg, L.isl); } catch (e) { }
    // shortcut: dd 每日紀錄不分年級→ 只算在主年級的島、別的島 0；要細分得等 dd 帶年級
    try { const SM = G.KESyncMerge, st = ddStats(SM.ddSum(ld('kids_daily', {})), SM.ddDay(Date.now())); in_.days = home ? st.days : {}; in_.streak = st.streak; } catch (e) { }
    in_.learned = learnedN(ld('ke_learned', {}), kg, L.isl);
    o.g = growth(in_);
    return o;
  }

  // ---------- 畫面 ----------
  sec.className = 'isl';
  sec.setAttribute('aria-label', '小朋友學習島');
  sec.innerHTML = `<header class="isl-top"><h1 id="isl-h1">🏝️ 小朋友學習島</h1><a class="isl-b" id="isl-exam" href="exam.html">📝 段考複習</a><a class="isl-b isl-coin" id="isl-coin" href="account.html" hidden></a>`
    + `<button type="button" class="isl-b" id="isl-time" aria-label="切換時段"></button><button type="button" class="isl-b" id="isl-help" aria-label="看導覽">？</button>`
    + `<button type="button" class="isl-b" id="isl-listbtn" aria-expanded="false" aria-controls="isl-list">☰ 清單</button></header>`
    + `<p class="isl-pool" id="isl-pool" role="status" hidden></p>`
    + `<div class="isl-body"><div class="isl-stage"><div class="isl-map" id="isl-map"><svg id="isl-svg" viewBox="0 0 1000 640" role="group" aria-label="學習島地圖：點一座島看看有什麼"></svg>`
    + `<div class="isl-tour" id="isl-tour" hidden></div></div><div class="isl-card" id="isl-card" hidden></div></div>`
    + `<aside class="isl-list" id="isl-list" aria-label="全部活動清單"><div class="isl-lh"><b>全部活動</b><button type="button" class="isl-b isl-x" id="isl-listx" aria-label="關閉清單">✕</button></div>`
    + `<input type="search" class="isl-q" id="isl-q" placeholder="🔍 找活動，例如：分數、成語" aria-label="搜尋活動" autocomplete="off"><div id="isl-items"></div></aside></div>`;
  const $ = id => document.getElementById(id), svg = $('isl-svg'), card = $('isl-card'), map = $('isl-map');

  // 頁首：島名（換島＝最上面的頂列，grades.js）；科名照島（island-themes.js sn：國中島「國文」）；#all-row 直達列只留這座島有的科
  function head() {
    const kg = KG(), I = D.L, x = kg && kg.ISLANDS ? kg.ISLANDS.find(i => i.id === I.isl) : null;
    for (const k in S0) SUBJ[k] = Object.assign({}, S0[k], (theme().sn || {})[k]);
    ISL.forEach(a => { const o = (theme().bn || {})[a[0]] || a.slice(6); BY[a[0]].b = o[0]; BY[a[0]].line = o[1]; });   // 建築名＋一句話照島（國一社會、自然≠五六年級）
    $('isl-h1').textContent = x ? (x.icon || '🏝️') + ' ' + x.name + (kg.tag(x.track) ? '・' + kg.tag(x.track) : '') : '🏝️ 小朋友學習島';
    $('isl-exam').hidden = !I.full;
    const row = document.getElementById('all-row');
    if (row) row.querySelectorAll('a[href^="#s/"]').forEach(a => { a.hidden = I.on.indexOf(a.getAttribute('href').split('/')[1]) < 0; });
    const ex = row && row.querySelector('details'); if (ex) ex.hidden = !ex.querySelector('a:not([hidden])');   // 🧩 探索裡全藏（國中島沒有地理、歷史漫畫）＝整個下拉不出現
  }
  function draw() {
    LIGHTS = [];
    head();
    const g = D.g || { isl: {}, town: 1 }, st = k => (D.g ? g.isl[k] : 1), town = D.g ? g.town : 1;   // 未登入：預設第 1 階
    let world = `<rect class="isl-sea" width="1000" height="640"/>` + WAVES.map(w => `<path d="M${w[0]} ${w[1]}q8-6 16 0t16 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".55"/>`).join('');
    const dc = theme().deco || no;   // 布景：0＝海面、1＝陸上
    world += dc(0, PZ, BY) + bridges(town) + plaza(town);
    drawn().forEach(a => { world += `<g class="isl-i" data-k="${a[0]}">${island(BY[a[0]], st(a[0]))}</g>`; });
    world += dc(1, PZ, BY) + boats(town);
    // 夜晚的光：窗戶、路燈、燈塔（全部完成時燈塔亮起）
    const all = D.Q.all;
    let lights = LIGHTS.map(l => (l[0] === 'lamp' ? `<circle cx="${f1(l[1])}" cy="${f1(l[2])}" r="7" fill="#ffe27a" opacity=".9"/>` : `<rect x="${f1(l[0])}" y="${f1(l[1])}" width="${l[2]}" height="${l[3]}" rx="1.5" fill="#ffd65a"/>`)).join('');
    const L = BY.geo, ly = L.y - 4 - (66 + st('geo') * 4) - 9;   // 燈塔燈室（BUILD.geo：高 66＋階段×4）
    const beam = D.L.on.indexOf('geo') < 0 ? '' : `<g class="isl-beam${all || theme().beam ? ' on' : ''}"><path d="M${L.x} ${ly}L${L.x - 170} ${ly - 60}L${L.x - 170} ${ly + 40}z" fill="#ffe27a" opacity=".45"/><circle cx="${L.x}" cy="${ly}" r="14" fill="#fff6c2"/></g>`;
    // 上層（不被夜色蓋住）：島名、任務旗、廣場連結、🦉、說明圖釘、傳送門
    let top = '';
    NW = narrow();
    drawn().forEach(a => {
      const I = BY[a[0]], S = SUBJ[a[0]] || { i: '', n: a[0] }, q = D.Q.q[a[0]], lt = S.i + ' ' + (NW ? S.n.split(' ')[0] : S.n) + (S.n.indexOf(I.b) >= 0 || NW ? '' : '・' + I.b) + (a[0] === 'game' && !NW ? gtTag() : ''), F = NW ? 34 : 18;   // 名字已經含建築名（AI 機器人實驗室）就不再接；手機寬只寫短科名（AI）、字放大到 34（375 寬縮放後約 12px）
      const lw = 24 + F * [...lt].reduce((n, c) => n + (/[\x20-\x7e️]/.test(c) ? (c === '️' ? 0 : 0.6) : 1), 0);   // 字寬估計：中文、emoji 1 字、英數半字
      top += `<g class="isl-lb" data-k="${a[0]}" role="button" tabindex="0" aria-label="${esc(S.n + '島：' + I.b + (a[0] === 'game' ? gtTag() : '') + (q ? (q === 'done' ? '（今天的任務完成了）' : '（今天有任務）') : ''))}">`
        + `<rect x="${f1(I.x - lw / 2)}" y="${I.y + I.ry * 0.45 - 6}" width="${f1(lw)}" height="${F + 16}" rx="${F / 2 + 8}" fill="#fff" stroke="#1f2a37" stroke-opacity=".18" stroke-width="2"/>`
        + txt(I.x, I.y + I.ry * 0.45 + (NW ? 30 : 17), esc(lt), F, '#1f2a37', ' font-weight="700"')
        + (q ? `<g transform="translate(${f1(I.x + I.rx * 0.88)} ${f1(I.y + I.ry * 0.3)})"><g class="isl-flag ${q}"><path d="M0 0v-46" stroke="#1f2a37" stroke-width="3"/><path d="M1 -46h30l-7 11 7 11h-30z" fill="${q === 'done' ? '#2fb36d' : '#ff8a3d'}"/>${txt(14, -29, q === 'done' ? '✓' : '！', 15, '#fff', ' font-weight="900"')}</g></g>` : '')
        + '</g>';
    });
    if (D.L.full) top += `<a class="isl-pl" href="map.html" aria-label="課程地圖：哪些單元學完了"><rect x="${PZ.x - 136}" y="${PZ.y - 2}" width="132" height="56" fill="transparent"/><rect x="${PZ.x - 132}" y="${PZ.y + 10}" width="124" height="34" rx="17" fill="#fff" stroke="#3f9a4f" stroke-width="2.5"/>${txt(PZ.x - 70, PZ.y + 33, '🗺️ 課程地圖', 17, '#1f2a37', ' font-weight="700"')}</a>`;
    top += `<a class="isl-pl" href="#parent" aria-label="家長屋（家長專區）"><rect x="${PZ.x + 4}" y="${PZ.y - 2}" width="128" height="56" fill="transparent"/><rect x="${PZ.x + 10}" y="${PZ.y + 10}" width="114" height="34" rx="17" fill="#fff" stroke="#e0614f" stroke-width="2.5"/>${txt(PZ.x + 67, PZ.y + 33, '🏠 家長屋', 17, '#1f2a37', ' font-weight="700"')}</a>`;
    // 遊樂園三個傳送門（拉近遊樂園時才點得到，整頁開原本網址）
    const Gm = BY.game;
    top += `<g class="isl-portals">` + PORTALS.map((p, i) => { const a = (G.KidsActs.game || []).find(x => x.id === p[0]), px = Gm.x + 4 + i * 26 + 10, py = Gm.y + 6 - i * 6; const lx = px + (i - 1) * 16;   // 牌子左右錯開，不互相蓋住
      return a ? `<a href="${esc(a.href)}" aria-label="傳送門：${esc(p[1])}"><rect x="${px - 13}" y="${py - 26}" width="26" height="34" fill="transparent"/><rect x="${lx - 20}" y="${py - 46}" width="40" height="14" rx="7" fill="#fff" stroke="${p[2]}" stroke-width="1.5"/>${txt(lx, py - 35.5, p[1], 8, '#1f2a37', ' font-weight="700"')}</a>` : ''; }).join('') + '</g>';
    // 🦉：停在下一個任務的島旁邊；全部完成就到燈塔慶祝
    const ok = D.Q.next || (all ? (D.L.on.indexOf('geo') < 0 ? D.L.on[0] : 'geo') : null);
    if (ok && D.L.on.indexOf(ok) >= 0) {
      const I = BY[ok], ox = I.x - I.rx * 0.3, oy = I.y - I.ry * 0.35;   // 站在自己那座島上，不要疊到隔壁島
      top += `<a class="isl-owl" id="isl-owl" href="${esc(owlHref())}" aria-label="${all ? '🦉 今天的清單全部完成了！' : '🦉 接著做：' + esc((D.T && D.T.next && D.T.next.name) || '')}"><g transform="translate(${f1(ox)} ${f1(oy)})"><g class="isl-bob"><circle r="27" fill="#fff" stroke="#8a6236" stroke-width="3"/>${txt(0, 10, '🦉', 30, '#000')}`
        + `<rect x="20" y="-44" width="${all ? 98 : 76}" height="26" rx="13" fill="#1f2a37"/>${txt(all ? 69 : 58, -26, all ? '全部完成！' : '接著做！', 14, '#fff', ' font-weight="700"')}</g></g></a>`;
    }
    svg.innerHTML = `<g class="isl-world">${world}</g><rect class="isl-tint" width="1000" height="640"/><g class="isl-lights">${lights}</g>${beam}${top}<g class="isl-pins" id="isl-pins"></g><g id="isl-fw"></g>`;
    svg.setAttribute('data-z', cur || '');
    if (cur) pins(cur);
    i3('sync');
  }
  // 🦉 的連結＝小助理的「接著做」（#td-next），沒有就用今日清單那一列
  function owlHref() {
    const t = document.getElementById('td-next');
    if (t && t.getAttribute('href')) return t.getAttribute('href');
    const n = D.T && D.T.next, s = n && (n.subs || []).find(x => !x.done);
    return n ? strip(s ? s.href : n.href) : '#home';
  }

  // ---------- 拉近／說明卡／圖釘 ----------
  const wide = () => { try { return G.matchMedia('(min-width: 1000px)').matches; } catch (e) { return false; } };
  function zoom(k) {
    cur = k && BY[k] && D.L.on.indexOf(k) >= 0 ? k : null;
    sec.classList.toggle('isl-zoomed', !!cur); svg.setAttribute('data-z', cur || '');
    i3('focus', cur);
    if (!cur) { svg.style.transform = ''; card.hidden = true; $('isl-pins').innerHTML = ''; return; }
    place(); pins(cur); cardHtml(cur);
    card.hidden = false;   // 直式：卡片接在地圖下面，不自動捲動（拉近的鏡頭要看得到）
  }
  function place() {
    if (!cur) return;
    const I = BY[cur], W = map.clientWidth, H = map.clientHeight, s = 2.3, px = I.x / 1000 * W, py = I.y / 640 * H;
    svg.style.transform = `translate(${f1((wide() ? W * 0.32 : W * 0.5) - px * s)}px,${f1(H * 0.5 - py * s)}px) scale(${s})`;
  }
  // 說明卡上前 6 個活動在島上冒編號圖釘（左 → 後 → 右繞上半圈；前面留給島名）
  function pins(k) {
    const I = BY[k], xs = actsOf(k).slice(0, 6), n = xs.length;
    $('isl-pins').innerHTML = xs.map((a, i) => {
      if (PORTALS.some(p => p[0] === a.id)) return '';   // 遊樂園：傳送門本身就是入口，不再冒圖釘
      const t = Math.PI / 180 * (n > 1 ? 200 + 140 * i / (n - 1) : 270), x = I.x + Math.cos(t) * I.rx * 0.82, y = I.y + Math.sin(t) * I.ry * 0.78 + 2;
      // 拉近 2.3 倍後半徑 14 ≈ 直徑 50px（iPad 直式），觸控 ≥44px
      return `<a href="${esc(hrefOf(k, a))}" aria-label="${i + 1}. ${esc(a.title)}"><circle cx="${f1(x)}" cy="${f1(y)}" r="14" fill="transparent"/><circle cx="${f1(x)}" cy="${f1(y)}" r="11.5" fill="#ff8a3d" stroke="#fff" stroke-width="2.5"/>${txt(x, y + 4.5, String(i + 1), 12, '#fff', ' font-weight="800"')}</a>`; }).join('');
  }
  // 做過幾次（kids-lock.js）：有單元 id（dk）的活動標 ✓1／✓2 🔒，鎖住的變灰（說明卡、清單共用）
  const lock = a => { try { const KL = G.KidsLock; return a.dk && KL ? { tag: KL.badge(a.dk), off: KL.isLocked(a.dk) } : { tag: '', off: false }; } catch (e) { return { tag: '', off: false }; } };
  // 完成標示：判定全在 completion.js（練習、測驗都過才算完成）；沒有 dk 的（動畫、隨機練習）不標
  const doneOf = a => { try { return a.dk ? G.KidsDone.result(a.dk) : null; } catch (e) { return null; } };
  const ST_T = { done: '✓ 完成', doing: '做到一半', todo: '還沒做' };
  function cardHtml(k) {
    // 12-07b：這座島今天的每一項都列（英文港口＝英文、🎧 英文聽力、📖 英文閱讀）；以前只列第一項，聽力做完了卡片還寫「！今天的任務：英文」
    const S = SUBJ[k] || { i: '', n: k }, I = BY[k], xs = actsOf(k), rs = D.T && D.T.rows && D.L.isl === D.L.main ? D.T.rows.filter(x => x.k === k) : [];
    const icon = a => (/^</.test(a.icon || '') ? `<span class="isl-ai isl-svgi">${a.icon}</span>` : `<span class="isl-ai">${a.icon || '•'}</span>`);
    const desc = a => { try { return typeof a.desc === 'function' ? a.desc() : a.desc || ''; } catch (e) { return ''; } };
    const nd = r => { try { return G.KidsDaily.need(r); } catch (e) { return ''; } };   // 總題數到了、「其中」沒到：寫出還差哪幾項（kids-daily.js need）
    const quest = rs.map(r => `<a class="isl-quest ${r.done ? 'done' : ''}" href="${esc(strip(((r.subs || []).find(x => !x.done) || r).href))}">${r.full ? '🎉 這裡全部學會了' : r.done ? '✓ 今天的任務完成了' : '！ 今天的任務'}：${esc(r.name)} ${r.full ? '（沒有新的可以學，今天算完成）' : r.n + ' / ' + r.goal + ' ' + esc(r.unit)}${nd(r) ? '（還要：' + esc(nd(r)) + '）' : ''}${r.done ? '' : ' ▶'}</a>`).join('');
    // 遊樂園沒有科目頁（傳送門就在這張卡上）：不放「打開…頁」，改寫還能玩幾分鐘、怎麼再換
    const gt = k === 'game' && G.KidsGameTime && G.KidsGameTime.cardText ? G.KidsGameTime.cardText() : '';
    // 數學單元很多：上面先選冊（記得上次那一冊），清單只留那一冊
    const bks = k === 'math' ? [...new Set(xs.map(a => a.grp).filter(Boolean))] : [], MB = G.KidsMathBook, bk = bks.length > 1 && MB && bks.indexOf(MB.get()) >= 0 ? MB.get() : '';
    const jump = bks.length > 1 && MB ? `<div class="isl-bk" role="group" aria-label="選哪一冊">${bks.map(g => `<button type="button" class="isl-b${g === bk ? ' on' : ''}" data-bk="${esc(g)}" aria-pressed="${g === bk}">${esc(g)}</button>`).join('')}</div>` : '';
    const shown = xs.filter(a => !(bk && a.grp && a.grp !== bk)).map(doneOf).filter(Boolean), cnt = st => shown.filter(r => r.status === st).length;
    const sum = shown.length ? `<p class="isl-sum">${['done', 'doing', 'todo'].map(st => `<span class="st-${st}">${ST_T[st]} ${cnt(st)}</span>`).join('')}</p>` : '';
    card.innerHTML = `<div class="isl-ch"><span class="isl-ci" aria-hidden="true">${S.i}</span><div><h2>${esc(S.n)}・${esc(I.b)}</h2><p>${esc(I.line)}</p></div></div>${gt ? `<p id="isl-gt">🎮 ${esc(gt)}</p>` : ''}${quest}`
      + jump + sum + `<ol class="isl-acts">${xs.map((a, i) => { if (bk && a.grp && a.grp !== bk) return ''; const d = desc(a), pin = i < 6 && !PORTALS.some(p => p[0] === a.id), lk = lock(a), r = doneOf(a); return `<li><a href="${esc(hrefOf(k, a))}" class="${r ? 'st-' + r.status : ''}${lk.off ? ' kl-off' : ''}"${r ? ` style="--p:${r.pct}%"` : ''}><span class="isl-n${pin ? '' : ' off'}">${pin ? i + 1 : ''}</span>${icon(a)}<span class="isl-at"><b>${esc(a.title)}${lk.tag}</b>${d ? `<small>${esc(d)}</small>` : ''}</span>${r ? `<span class="isl-st">${r.status === 'doing' ? r.pct + '%' : ST_T[r.status]}</span>` : ''}</a></li>`; }).join('')}</ol>`
      + `<div class="isl-cf">${k === 'game' ? '' : `<a class="isl-b" href="${S.home ? esc(S.home) : '#s/' + k}">${S.i} 打開${esc(S.n)}頁</a>`}<button type="button" class="isl-b" id="isl-back">← 回到全島</button></div>`;
    card.setAttribute('aria-label', S.n + '島說明');
    card.querySelectorAll('[data-bk]').forEach(b => { b.onclick = () => { MB.set(b.dataset.bk); cardHtml(k); }; });
  }

  // ---------- 清單＋搜尋 ----------
  let listDone = false;
  function listHtml() {
    listDone = true;
    $('isl-items').innerHTML = G.KidsSubjects.concat(EXTRA).map(s => { const xs = D.L.on.indexOf(s.k) >= 0 ? actsOf(s.k) : [], n = s.k === 'chinese' ? SUBJ[s.k].n : s.n; return xs.length ? `<section class="isl-lg" data-k="${s.k}"><h3>${s.i} ${esc(n)}</h3><ul>${xs.map(a => { const lk = lock(a); return `<li data-q="${esc((s.n + ' ' + n + ' ' + a.title + ' ' + (typeof a.desc === 'string' ? a.desc : '')).toLowerCase())}"><a href="${esc(hrefOf(s.k, a))}"${lk.off ? ' class="kl-off"' : ''}>${/^</.test(a.icon || '') ? '🎮' : a.icon || '•'} ${esc(a.title)}${lk.tag}</a></li>`; }).join('')}${segsOf(s.k).map(a => `<li hidden data-seg data-q="${esc((a.title + ' ' + a.find()).toLowerCase())}"><a href="${esc(hrefOf(s.k, a))}/learn">${a.icon} ${esc(a.title)}</a></li>`).join('')}</ul></section>` : ''; }).join('') + '<p class="isl-none" id="isl-none" hidden>找不到，換個字試試看 🔍</p>';
    filter();
  }
  function filter() {
    const q = $('isl-q').value.trim().toLowerCase(); let n = 0;
    $('isl-items').querySelectorAll('.isl-lg').forEach(g => { let m = 0; g.querySelectorAll('li').forEach(li => { const on = q ? li.dataset.q.indexOf(q) >= 0 : li.dataset.seg == null; li.hidden = !on; if (on) m++; }); g.hidden = !m; n += m; });
    $('isl-none').hidden = n > 0;
  }
  function setList(open) {
    sec.classList.toggle('isl-list-open', open);
    $('isl-listbtn').setAttribute('aria-expanded', String(open));
    if (open && !listDone) listHtml();
    if (open && !wide()) try { $('isl-q').focus({ preventScroll: true }); } catch (e) { }
    if (cur) setTimeout(place, 0);
  }

  // ---------- 時段 ----------
  function applyTime() {
    const th = theme(), t = timeMode === 'auto' ? th.time || phase(new Date().getHours()) : timeMode, T = TIMES.find(x => x[0] === t);   // 自動＝這座島的天色
    sec.setAttribute('data-time', t); sec.style.setProperty('--sea', th.sea); sec.style.setProperty('--shal', th.shal);
    $('isl-time').textContent = T[1] + ' ' + (timeMode === 'auto' ? '自動・' : '') + T[2];
    i3('sync');
  }

  // ---------- 導覽（3 步，看過記在本機；按 ？ 可以再看） ----------
  const TOUR = [['🏝️', '歡迎來到學習島！', '每一座小島是一個科目。點一座島，鏡頭會飛過去，旁邊出現這座島可以玩的活動。' + (isls => isls.length > 1 ? `最上面的「${isls.join('｜')}」可以換島。` : '')(KG() ? KG().ISLANDS.filter(x => KG().TRACKS.indexOf(x.track) >= 0).map(x => x.name) : ['五六年級島', '國一島', '國二島', '國三島'])],
    ['🚩', '今天的任務在哪裡？', '島上插著「！」旗的是今天要做的任務，做完會變成「✓」。🦉 貓頭鷹會停在下一個任務旁邊，點牠就出發。'],
    ['☰', '找不到活動？', '按上面的「☰ 清單」可以看全部活動、打字搜尋。學得越多，島會越來越熱鬧喔！按「？」可以再看一次導覽。']];
  function tour(i) {
    const el = $('isl-tour');
    if (i == null || i >= TOUR.length) { el.hidden = true; el.innerHTML = ''; saveUI({ tour: 1 }); return; }
    const t = TOUR[i];
    el.innerHTML = `<div class="isl-tc" role="dialog" aria-label="學習島導覽 ${i + 1}/3"><div class="isl-ti">${t[0]}</div><h2>${t[1]}</h2><p>${t[2]}</p><div class="isl-td">${TOUR.map((_, j) => `<i${j === i ? ' class="on"' : ''}></i>`).join('')}</div>`
      + `<div class="isl-cf"><button type="button" class="isl-b" data-tour="end">跳過</button><button type="button" class="isl-b isl-go" data-tour="${i + 1}">${i < TOUR.length - 1 ? '下一步 ▶' : '知道了！'}</button></div></div>`;
    el.hidden = false;
  }

  // ---------- 慶祝（全部完成那天，這台只放一次煙火） ----------
  function party() {
    if (!D.Q.all || !D.T || ldUI().party === D.T.day) return;
    saveUI({ party: D.T.day });
    fireworks();
  }
  // 煙火：3D 版用粒子（island3d.js），平面版用 SVG；減少動態效果時不放
  function fireworks() {
    if (reduced()) return;
    if (sec.getAttribute('data-i3') === 'loading') return void setTimeout(fireworks, 400);   // 3D 還在載入：等它決定要 3D 還是平面
    if (G.KidsIsland3D && G.KidsIsland3D.fireworks) return i3('fireworks');
    const L = BY.geo, at = [[L.x - 60, L.y - 150], [L.x - 140, L.y - 110], [PZ.x + 10, PZ.y - 120]];
    $('isl-fw').innerHTML = at.map((p, i) => `<g transform="translate(${p[0]} ${p[1]})"><g class="isl-fwb" style="animation-delay:${i * 0.45}s">${Array.from({ length: 10 }, (_, j) => { const a = j * Math.PI / 5; return `<path d="M${f1(Math.cos(a) * 8)} ${f1(Math.sin(a) * 8)}L${f1(Math.cos(a) * 26)} ${f1(Math.sin(a) * 26)}" stroke="${['#ffd65a', '#ff8fb3', '#8ad3ff'][i]}" stroke-width="3.5" stroke-linecap="round"/>`; }).join('')}</g></g>`).join('');
    setTimeout(() => { const f = $('isl-fw'); if (f) f.innerHTML = ''; }, 4500);
  }
  // 全站分享罐集滿：每次載入首頁問一次 sharePool（跟 finance/jars.js 同一支、不用登入）；失敗、離線、沒設定都安靜略過
  let poolAsked = false;
  function pool() {
    if (poolAsked || !onHome()) return;
    poolAsked = true;
    try {
      G.KidsAuth.api('sharePool', {}).then(r => {
        if (!poolFull(r)) return;
        const b = $('isl-pool'); b.hidden = false;
        b.textContent = '🎉 全站的分享罐集滿了！謝謝每一個願意分享的小朋友。';
        fireworks();
      }, () => { });
    } catch (e) { }
  }

  // ---------- 學習幣 ----------
  function coins() {
    const el = $('isl-coin'); let v = null;
    try { v = loggedIn() && G.KidsCoins ? G.KidsCoins.balance() : null; } catch (e) { }
    el.hidden = !loggedIn();
    el.textContent = '🪙 ' + (v == null ? '…' : v);
    el.setAttribute('aria-label', '我的學習幣：' + (v == null ? '讀取中' : v + ' 枚'));
  }

  // ---------- 事件 ----------
  svg.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (a) { if (a.id === 'isl-owl') { e.preventDefault(); const h = owlHref(); if (h !== '#home') location.assign(h); } return; }   // 連結照原本的路由走
    const g = e.target.closest('[data-k]');
    zoom(g ? g.dataset.k : null);   // 點海＝回到全島
  });
  svg.addEventListener('keydown', e => { const g = e.target.closest && e.target.closest('.isl-lb'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); zoom(g.dataset.k); } });
  card.addEventListener('click', e => { if (e.target.closest('#isl-back')) zoom(null); });
  $('isl-time').onclick = () => { const o = ['auto'].concat(TIMES.map(x => x[0])); timeMode = o[(o.indexOf(timeMode) + 1) % o.length]; saveUI({ time: timeMode }); applyTime(); };
  $('isl-help').onclick = () => tour(0);
  $('isl-tour').addEventListener('click', e => { const b = e.target.closest('[data-tour]'); if (b) tour(b.dataset.tour === 'end' ? null : +b.dataset.tour); });
  $('isl-listbtn').onclick = () => setList(!sec.classList.contains('isl-list-open'));
  $('isl-listx').onclick = () => setList(false);
  $('isl-q').addEventListener('input', filter);
  $('isl-list').addEventListener('click', e => { if (e.target.closest('a') && !wide()) setList(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('home-page')) { if (!$('isl-tour').hidden) tour(null); else if (sec.classList.contains('isl-list-open') && !wide()) setList(false); else if (cur) zoom(null); } });
  let rt = null;
  G.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (NW !== narrow()) draw(); place(); }, 120); });
  document.addEventListener('visibilitychange', () => { sec.classList.toggle('isl-pause', document.hidden); if (!document.hidden) { applyTime(); later(100); } });
  // 資料變了→ 閒下來重算重畫；不在首頁就不畫
  let tm = null;
  const onHome = () => document.body.classList.contains('home-page');
  function refresh() { if (!onHome()) return; D = gather(); if (cur && D.L.on.indexOf(cur) < 0) zoom(null); applyTime(); draw(); if (cur) cardHtml(cur); coins(); party(); pool(); if (listDone) listHtml(); }   // 清單上的 ✓1／✓2 🔒 也跟著重畫（搜尋字保留）
  function later(ms) { clearTimeout(tm); tm = setTimeout(() => { if (G.requestIdleCallback) G.requestIdleCallback(refresh, { timeout: 800 }); else refresh(); }, ms); }
  // 從活動按上一頁回來：還停在剛才那座島
  G.addEventListener('hashchange', () => { if (onHome()) { applyTime(); place(); later(40); } });
  ['kids-sync-updated', 'kids-done-changed'].forEach(ev => G.addEventListener(ev, () => later(300)));
  G.addEventListener('kids-gametime', () => later(100));
  G.addEventListener('kids-grade-changed', () => later(50));   // 頂列切年級（grades.js）→ 成長重算
  G.addEventListener('kids:island', () => later(0));   // 換島（KG.setIsland）→ 小島、外觀、進度全部重畫
  G.addEventListener('storage', e => { if (!e.key || /^(kids_jwt|kids_member|kids_daily|kids_daily_goal|kids_done|ke_learned|kids_mm_progress|kids_gt_status)$/.test(e.key)) later(300); });
  try { if (G.KidsCoins && G.KidsCoins.onChange) G.KidsCoins.onChange(coins); } catch (e) { }

  // 第一次：先畫預設樣子（不等紀錄），閒下來再算成長／任務
  applyTime(); draw(); coins(); setList(wide());
  if (onHome() && !ldUI().tour) tour(0);
  if (document.readyState === 'complete') later(60); else G.addEventListener('load', () => later(60));
  setInterval(() => { if (!document.hidden && timeMode === 'auto') applyTime(); }, 6e5);
  // BY…owlHref：給 island3d.js 讀版面、連結（3D 版不另寫一份科目）
  G.KidsIsland = { zoom, refresh, tour, _core: core, state: () => ({ cur, time: sec.getAttribute('data-time'), D }), BY, PZ, PORTALS, SUBJ, BOATS, owlHref, actsOf, hrefOf, gtTag, keys: () => D.L.on.slice(), island: () => D.L.isl, theme };
})(typeof window !== 'undefined' ? window : globalThis);
