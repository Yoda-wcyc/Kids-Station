/* mistakes-hub.js — 📕 我的錯題本（全科合一頁 mistakes.html，2026-12-02）的「讀取轉接層」。只讀、不寫、不搬資料、不加同步欄位。
   讀兩份既有存檔：
   - kids_mistakes（kids-mistakes.js）：chinese、math（含紙本 p.type 'paper'）、social、science、ai、geo、gept（p.u＝e|i|u|a 英檢；p.u＝'r' 英文閱讀）、finance（探索分頁；重練 finance/unit.html?mistakes=1）
   - ke_mistakes（app.js 英文）：{id:{c,w,t,u}}，墓碑 {d:1}；題目文字在 engine.js 的 byId[id].title（沒在題庫的、裝置不能錄音時的 🎤 題不算，同 app.js mistakeIds）
   畢業＝墓碑，一律不列（kids-mistakes liveList 已排除）；畢業規則各科照舊（連對 3 次／社會自然 1→3→7 天）。
   今天要複習＝只有社會、自然有排程（kids-mistakes SPACED、dueList）；其他科沒有排程不算。
   「開始重練」一律接各科現有流程（首頁 #s/<科>/mistakes-go、#s/math/paper-mk、英文 #mistakes、gept/practice.html、english-reading），重練邏輯不在這裡。
   build() 是純函式（Node 可以直接測：test/mistakes-hub.test.js）；畫面在 mistakes.html。 */
(function (G) {
  'use strict';
  var KM = (G.KidsMistakes && G.KidsMistakes._core) || (typeof require === 'function' ? require('./kids-mistakes.js')._core : null);
  var RECENT = 5, ROUND = 30;
  var TABS = [['chinese', '國語', '📝'], ['math', '數學', '🔢'], ['english', '英文', '🔤'], ['social', '社會', '🌏'], ['science', '自然', '🔬'], ['explore', '探索', '🧩']];
  var GEPT_LV = [['e', '全民英檢・初級'], ['i', '全民英檢・中級'], ['u', '全民英檢・中高級'], ['a', '全民英檢・高級']];
  var KLABEL = { w: '考考自己', a: '背架構', q: '練習題', L: '素養題組', X: '單元測驗', F: '閃卡', I: '互動題' };   // 同 kids-mistakes.js
  var GEO_LAB = { tap: '📍 點地圖', drag: '🏷️ 拖地名', mc: '🗺️ 看圖選答', puzzle: '🧩 地圖拼圖' };
  var MATH_LAB = { paper: '紙本', gcd: '短除法', gcdword: '應用題', multiples: '倍數', multiply: '乘法', fraction: '分數', fracadd: '異分母加減', grade: '數學' };

  function obj(x) { return x && typeof x === 'object' && !Array.isArray(x) ? x : {}; }
  // 題目一行字（純文字；畫面再跳脫）：規則同 kids-mistakes.js textOf／badgeOf 的精簡版
  function textOf(k, p) {
    var pl = KM.plain;
    if (k === 'math' || k === 'ai') return pl(p.q);
    if (k === 'chinese' || k === 'gept' || k === 'geo' || k === 'finance') return pl(p.s);
    if (p.k === 'w' && p.s && p.a) return pl(String(p.s).split(p.a).join('＿＿'));
    return pl(p.s || p.a);
  }
  function badgeOf(k, p) {
    if (k === 'math') return p.type === 'paper' ? (p.src || '紙本') : p.type === 'grade' ? (p.b || '數學') : MATH_LAB[p.type] || '天平';
    if (k === 'geo') return GEO_LAB[p.ty] || '地理';
    if (k === 'chinese') return p.t || '閱讀';
    if (k === 'ai') return 'AI 小課堂';
    if (k === 'finance') { var fm = /^f(\d)u(\d)$/.exec(p.u || ''); return fm ? '第 ' + fm[1] + ' 級・單元 ' + fm[2] : '財商'; }
    if (k === 'gept') return p.pt || '英檢';
    return KLABEL[p.k] || '題目';
  }
  function item(k, e) { return { id: e.id, badge: badgeOf(k, e.p), text: textOf(k, e.p), c: e.c || 0, w: e.w || 1, t: e.t || 0 }; }
  // 一組：live＝未畢業（新的在前）；go＝重練網址；gate＝要先過登入＋練習額度（kind＝額度種類，同 kids-mistakes page()）；all＝看全部的清單頁
  function grp(key, label, k, live, go, gate, all, extra) {
    var g = { key: key, label: label, n: live.length, round: Math.min(live.length, ROUND), items: live.slice(0, RECENT).map(function (e) { return item(k, e); }), go: go, gate: gate || '', all: all || '' };
    if (extra) Object.keys(extra).forEach(function (x) { g[x] = extra[x]; });
    return g;
  }

  /* build({kids, ke}, {now, en:{byId, types, canSpeak}}) → { due, dueBy:[{k,n,href}], tabs:[{k, n, i, total, due, groups:[…]}] }
     kids＝JSON.parse(kids_mistakes)、ke＝JSON.parse(ke_mistakes)（壞掉、null 都當空的） */
  function build(raw, opt) {
    raw = obj(raw); opt = obj(opt);
    var now = +opt.now || Date.now(), en = obj(opt.en), byId = obj(en.byId), types = obj(en.types);
    var kids = {}; try { kids = KM.normAll(raw.kids); } catch (e) { kids = {}; }
    var live = function (k) { return KM.liveList(kids[k]); };
    var hub = 'index.html#s/';
    // 英文（ke_mistakes）
    var ke = obj(raw.ke), enLive = Object.keys(ke).filter(function (id) {
      var m = obj(ke[id]), q = byId[id];
      return !m.d && q && (en.canSpeak || q.type !== 'speak');
    }).sort(function (a, b) { return ((+obj(ke[b]).t || 0) - (+obj(ke[a]).t || 0)) || (a < b ? -1 : 1); }).map(function (id) {
      var m = obj(ke[id]), q = byId[id]; return { id: id, badge: types[q.type] || '英文', text: String(q.title || id), c: Math.min(+m.c || 0, 2), w: +m.w || 1, t: +m.t || 0 };
    });
    var gept = live('gept'), math = live('math');
    var soc = KM.dueList(kids.social, now), sci = KM.dueList(kids.science, now);
    var G_ = {
      chinese: [grp('chinese', '國語（閱讀・成語）', 'chinese', live('chinese'), hub + 'chinese/mistakes-go', 'chinese', hub + 'chinese/mistakes')],
      math: [grp('math', '數學', 'math', math.filter(function (e) { return e.p.type !== 'paper'; }), hub + 'math/mistakes-go', 'math', hub + 'math/mistakes'),
        grp('paper', '📝 紙本錯題', 'math', math.filter(function (e) { return e.p.type === 'paper'; }), hub + 'math/paper-mk', 'math', hub + 'math/mistakes')],
      english: [{ key: 'english', label: '英文（單字・片語・文法・句型・課本）', n: enLive.length, round: Math.min(enLive.length, ROUND), items: enLive.slice(0, RECENT), go: 'index.html#mistakes/go', gate: '', all: 'index.html#mistakes' }]   // #mistakes/go：一鍵直接開始（2026-12-02，app.js）
        .concat(GEPT_LV.map(function (l) { return grp('gept-' + l[0], l[1], 'gept', gept.filter(function (e) { return e.p.u === l[0]; }), 'gept/practice.html?mistakes=1&lv=' + l[0], '', 'gept/index.html?lv=' + l[0]); }))
        .concat([grp('reading', '英文閱讀', 'gept', gept.filter(function (e) { return e.p.u === 'r'; }), 'english-reading/index.html?mistakes=1', '', 'english-reading/index.html')]),
      social: [grp('social', '社會', 'social', live('social'), hub + 'social/mistakes-go', 'social', hub + 'social/mistakes', { due: soc.length, review: hub + 'social/review' })],
      science: [grp('science', '自然', 'science', live('science'), hub + 'science/mistakes-go', 'science', hub + 'science/mistakes', { due: sci.length, review: hub + 'science/review' })],
      explore: [grp('geo', '🌐 世界地理', 'geo', live('geo'), hub + 'geo/mistakes-go', 'social', hub + 'geo/mistakes'),   // 地理的練習額度算社會（同 kids-mistakes page()）
        grp('ai', '🤖 AI 小課堂', 'ai', live('ai'), hub + 'ai/mistakes-go', 'ai', hub + 'ai/mistakes'),
        grp('finance', '💰 小小巴菲特', 'finance', live('finance'), 'finance/unit.html?mistakes=1', '', '')]   // 財商（2026-12-02）：單元頁自己的錯題重練，不擋額度（單元頁本來就不擋）
    };
    var tabs = TABS.map(function (t) {
      var gs = G_[t[0]].filter(function (g) { return g.n || g.key === t[0] || (t[0] === 'explore' && g.key === 'geo'); });   // 主組（沒題也顯示「沒有錯題」），其他組有題才列
      return { k: t[0], n: t[1], i: t[2], total: gs.reduce(function (s, g) { return s + g.n; }, 0), due: gs.reduce(function (s, g) { return s + (g.due || 0); }, 0), groups: gs };
    });
    var dueBy = [['social', '社會', soc.length], ['science', '自然', sci.length]].filter(function (x) { return x[2]; }).map(function (x) { return { k: x[0], n: x[1], due: x[2], href: hub + x[0] + '/review' }; });
    return { due: soc.length + sci.length, dueBy: dueBy, tabs: tabs };
  }

  // 瀏覽器：讀 localStorage（壞掉的 JSON 當空的）
  function read(k) { try { return JSON.parse(G.localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function load(opt) { return build({ kids: read('kids_mistakes'), ke: read('ke_mistakes') }, opt); }

  var API = { TABS: TABS, RECENT: RECENT, ROUND: ROUND, build: build, load: load, textOf: textOf, badgeOf: badgeOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  G.KidsMistakesHub = API;
})(typeof window !== 'undefined' ? window : globalThis);
