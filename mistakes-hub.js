/* mistakes-hub.js — 📕 我的錯題本（全科合一頁 mistakes.html，2026-12-02）的「讀取轉接層」。只讀、不寫、不搬資料、不加同步欄位。
   讀兩份既有存檔：
   - kids_mistakes（kids-mistakes.js）：chinese（國語閱讀・成語・五年級語文能力；jc: 開頭＝國中國文，照單元年級另成「國文・國一／國二」組 → chinese/jh/jh.html?mistakes=1&t=<年級>）、math（含紙本 p.type 'paper'）、social（s7: 開頭＝國一社會 → social7/unit.html?mistakes=1&t=<年級>）、science（g7a3|… 開頭＝國一自然 → mindmap/science7.html?mistakes=1&t=<年級>）、ai、geo、gept（p.u＝e|i|u|a 英檢；p.u＝'r' 英文閱讀）、finance（探索分頁；重練 finance/unit.html?mistakes=1）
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
    if (k === 'math') return p.type === 'paper' ? (p.src || '紙本') : p.type === 'grade' ? KM.gradeB(p, KGN) : MATH_LAB[p.type] || '天平';
    if (k === 'geo') return GEO_LAB[p.ty] || '地理';
    if (k === 'chinese') return p.t || '閱讀';
    if (k === 'ai') return 'AI 小課堂';
    if (k === 'finance') { var fm = /^f(\d)u(\d)$/.exec(p.u || ''); return fm ? '第 ' + fm[1] + ' 級・單元 ' + fm[2] : '財商'; }
    if (k === 'gept') return p.pt || '英檢';
    return KLABEL[p.k] || '題目';
  }
  // 12-08c 財商錯題同步只帶 id（syncmerge.js MK_BARE）：p 沒有 u／s 就照 id 補——u＝id 開頭、s＝題庫原題前 60 字（同 finance.js mkP）；
  //   題庫在 finance/data/<單元>.js（mistakes.html 照 finUnits 載），還沒載到就先空著
  var FIN_RE = /^(f[1-4]u[1-6])-[pt]\d+$/;
  function finP(id, p) {
    if (p.u && p.s) return p;
    var u = (FIN_RE.exec(id) || [])[1] || '', D = (G.FIN_DATA || {})[u], q = D ? (D.prac || []).concat(D.exam || []).filter(function (x) { return x.id === id; })[0] : null;
    return { u: p.u || u, s: p.s || (q ? String(q.q || '').slice(0, 60) : '') };
  }
  // 還沒畢業、沒帶題目字、題庫也還沒載的財商單元（mistakes.html 要載的 finance/data/<單元>.js）
  function finUnits(kids) {
    var b = obj(obj(kids).finance), o = {};
    Object.keys(b).forEach(function (id) { var e = obj(b[id]), u = (FIN_RE.exec(id) || [])[1]; if (u && !e.d && !obj(e.p).s && !(G.FIN_DATA || {})[u]) o[u] = 1; });
    return Object.keys(o).sort();
  }
  var KGN = null;   // 這一輪 build 的 KidsGrades（國一社會錯題沒有題目文字，用登記檔的課名）
  function item(k, e) { var s7 = e.p.ty === 's7', p = k === 'finance' ? finP(e.id, e.p) : e.p; return { id: e.id, badge: s7 ? KM.s7Badge(p) : badgeOf(k, p), text: s7 ? KM.s7Text(e.id, KGN) : textOf(k, p), c: e.c || 0, w: e.w || 1, t: e.t || 0 }; }
  // 一組：live＝未畢業（新的在前）；go＝重練網址；gate＝要先過登入＋練習額度（kind＝額度種類，同 kids-mistakes page()）；all＝看全部的清單頁
  function grp(key, label, k, live, go, gate, all, extra) {
    var g = { key: key, label: label, n: live.length, round: Math.min(live.length, ROUND), items: live.slice(0, RECENT).map(function (e) { return item(k, e); }), go: go, gate: gate || '', all: all || '' };
    if (extra) Object.keys(extra).forEach(function (x) { g[x] = extra[x]; });
    return g;
  }

  /* build({kids, ke}, {now, en:{byId, types, canSpeak}, grades, track, view}) → { due, dueBy:[{k,n,href}], tabs:[{k, n, i, total, due, groups:[…]}], grades }
     kids＝JSON.parse(kids_mistakes)、ke＝JSON.parse(ke_mistakes)（壞掉、null 都當空的）
     🏝️ 三座島（12-04 DECISIONS，推翻 12-03 不隱藏）：grades＝window.KidsGrades（沒給＝跟以前一樣不分年級）。
       只列目前這座島＋不分年級的錯題（KidsMistakes._core.inIsl → KG.only；12-04 再追加：國二島數學不借國一、島上還沒做的科沒有分頁、國中島沒有 🧩 探索分頁）；數學、英文課本的國中題照舊另成一組（重練接 &t=J1＝只出該年級）。
       island＝島 id（沒給＝grades.island()）；本島的組排前面；回傳 grades＝{cur, show, list:[{t:島 id, n, c}]}（篩選列只列開了的島，沒有「全部」）。家長要看全部：island:'*' */
  var TSUBJ = { gept: 'english' };   // 英檢、英文閱讀＝英文的不分年級（trackOf 回 ''）
  function build(raw, opt) {
    raw = obj(raw); opt = obj(opt);
    var now = +opt.now || Date.now(), en = obj(opt.en), byId = obj(en.byId), types = obj(en.types);
    var KG = opt.grades && opt.grades.trackOf ? opt.grades : null, seen = {};
    var ISL = KG && KG.ISLANDS ? KG.ISLANDS.filter(function (x) { return KG.TRACKS.indexOf(x.track) >= 0; }) : [];   // 開了的島（國二線沒開就沒有國二島）
    var I = opt.island === '*' ? '*' : ISL.some(function (x) { return x.id === opt.island; }) ? opt.island : KG && KG.island ? KG.island() : '';
    KGN = KG;
    var tk = function (t) { return KG ? { track: t } : null; };
    var trOf = function (k, id) { try { return KG ? KG.trackOf(TSUBJ[k] || k, id) || '' : ''; } catch (e) { return ''; } };
    var inI = function (k, id, isl) { return isl === '*' ? !KG || !KG.allowed || KG.allowed(TSUBJ[k] || k, id) : KM.inIsl(KG, TSUBJ[k] || k, id, isl); };
    // cnt：這份清單要不要算進篩選列的各島題數（不分年級的每座島都算：跟換到那座島看到的總題數一樣）
    var keep = function (k, cnt) { return function (e) { if (cnt) ISL.forEach(function (x) { if (inI(k, e.id, x.id)) seen[x.id] = (seen[x.id] || 0) + 1; }); return inI(k, e.id, I); }; };
    var kids = {}; try { kids = KM.normAll(raw.kids); } catch (e) { kids = {}; }
    var live = function (k) { return KM.liveList(kids[k]).filter(keep(k, 1)); };
    var hub = 'index.html#s/';
    // 英文（ke_mistakes）
    var ke = obj(raw.ke), enLive = Object.keys(ke).filter(function (id) {
      var m = obj(ke[id]), q = byId[id];
      return !m.d && q && (en.canSpeak || q.type !== 'speak') && keep('english', 1)({ id: id });
    }).sort(function (a, b) { return ((+obj(ke[b]).t || 0) - (+obj(ke[a]).t || 0)) || (a < b ? -1 : 1); }).map(function (id) {
      var m = obj(ke[id]), q = byId[id]; return { id: id, badge: types[q.type] || '英文', text: String(q.title || id), c: Math.min(+m.c || 0, 2), w: +m.w || 1, t: +m.t || 0 };
    });
    var gept = live('gept'), math = live('math');
    // 國小以外的年級（國一…）：數學（math/grade.html 錯題頁）、英文課本（app.js #mistakes）各自一組；冊別名從登記檔讀
    var up = (KG ? KG.TRACKS : []).filter(function (t) { return t !== 'G5'; }), lo = function (k) { return function (e) { return up.indexOf(trOf(k, e.id)) < 0; }; };
    // 🔁 今天要複習＝五六年級心智圖的排程（國一社會、自然的錯題在各自的國中頁練，不算）
    var soc = KM.dueList(kids.social, now).filter(keep('social')).filter(lo('social')), sci = KM.dueList(kids.science, now).filter(keep('science')).filter(lo('science'));
    // 國一社會（s7:，G7_SOCIAL_SPEC §1-2 → social7/unit.html）、國一自然（g7a3|X|…，G7_SCIENCE_SPEC §1-3 → 登記檔 page，mindmap/science7.html）：照年級另成一組（同國文）
    var pageOf = function (k, t) { var p = ''; try { KG.entries(k, t).forEach(function (e) { p = p || e.page || ''; }); } catch (e) { } return p; };
    var JHGO = { social: function (t) { return 'social7/unit.html?mistakes=1&t=' + t; }, science: function (t) { return (pageOf('science', t) || 'mindmap/science7.html') + '?mistakes=1&t=' + t; } };
    var mmG = function (k, n, due) {
      var all = live(k);
      return [grp(k, n, k, all.filter(lo(k)), hub + k + '/mistakes-go', k, hub + k + '/mistakes', Object.assign({ due: due.length, review: hub + k + '/review' }, tk('G5')))]
        .concat(up.map(function (t) { return grp(k + '-' + t, n + '・' + KG.NAMES[t], k, all.filter(function (e) { return trOf(k, e.id) === t; }), JHGO[k](t), k, hub + k + '/mistakes', tk(t)); }).filter(function (g) { return g.n; }));
    };
    var books = function (t) { var b = []; try { KG.entries('math', t).forEach(function (e) { (e.books || []).forEach(function (x) { b.push(x.name); }); }); } catch (e) { } return b.length ? '（' + b.join('・') + '）' : ''; };
    var mathUp = up.map(function (t) {
      return grp('math-' + t, '數學・' + KG.NAMES[t] + books(t), 'math', math.filter(function (e) { return e.p.type !== 'paper' && trOf('math', e.id) === t; }), 'math/grade.html?mistakes=1&t=' + t, 'math', hub + 'math/mistakes', tk(t));
    }).filter(function (g) { return g.n; });
    var enG = function (key, label, xs, go, t) { var g = { key: key, label: label, n: xs.length, round: Math.min(xs.length, ROUND), items: xs.slice(0, RECENT), go: go, gate: '', all: 'index.html#mistakes' }; if (KG) g.track = t; return g; };
    // 國中英文：課本、文法（g:）、字根（r:）各一組（12-04 正式站實測：文法、字根原本混在「英文課本」）；文法、字根的重練帶 &k=g／&k=r（app.js #mistakes/go 要認 &k 才只出那一種）
    var EK = [['', '英文課本', function (id) { return !/^[gr]:/.test(id); }], ['g', '英文文法', function (id) { return /^g:/.test(id); }], ['r', '字根字首', function (id) { return /^r:/.test(id); }]];
    var enUp = [].concat.apply([], up.map(function (t) { return EK.map(function (k) { return enG('english-' + (k[0] ? k[0] + '-' : '') + t, KG.NAMES[t] + k[1], enLive.filter(function (x) { return trOf('english', x.id) === t && k[2](x.id); }), 'index.html#mistakes/go&t=' + t + (k[0] ? '&k=' + k[0] : ''), t); }); })).filter(function (g) { return g.n; });
    var enRest = enLive.filter(function (x) { return up.indexOf(trOf('english', x.id)) < 0; });
    // 📙 國中國文（jc:<單元>:<碼>，JH_CHINESE_SPEC §6）：照單元的年級各一組（看 id 裡的 -g7a- 等，不看年級線開了沒）→ chinese/jh/jh.html?mistakes=1&t=<年級>
    // 還沒開放的冊（登記檔 bookReady 為 false）的錯題不列；沒給登記檔（KG）就不濾
    var jcOn = KG && KG.bookReady ? KG.entries('chinese').reduce(function (a, e) { (e.books || []).forEach(function (b) { if (KG.bookReady(e, b)) a.push(b.pub + '-' + b.id + '-'); }); return a; }, []) : null;
    var zhAll = live('chinese').filter(function (e) { return !jcOn || !/^jc:/.test(e.id) || jcOn.some(function (p) { return e.id.indexOf('jc:' + p) === 0; }); }), isJc = function (e) { return /^jc:/.test(e.id); }, JN = { 7: ['J1', '國一'], 8: ['J2', '國二'], 9: ['J3', '國三'] };
    var jcG = [7, 8, 9].map(function (g) {
      var t = JN[g][0], xs = zhAll.filter(function (e) { return isJc(e) && e.id.indexOf('-g' + g) > 0; });
      return grp('jc-' + t, '國文・' + JN[g][1], 'chinese', xs, 'chinese/jh/jh.html?mistakes=1&t=' + t, 'chinese', hub + 'chinese/mistakes', tk(t));
    }).filter(function (g) { return g.n; });
    var G_ = {
      chinese: [grp('chinese', '國語（閱讀・成語・語文能力）', 'chinese', zhAll.filter(function (e) { return !isJc(e); }), hub + 'chinese/mistakes-go', 'chinese', hub + 'chinese/mistakes', tk('G5'))].concat(jcG),
      math: [grp('math', mathUp.length ? '數學・' + (KG.g5Name ? KG.g5Name() : '五六年級') : '數學', 'math', math.filter(function (e) { return e.p.type !== 'paper' && up.indexOf(trOf('math', e.id)) < 0; }), hub + 'math/mistakes-go', 'math', hub + 'math/mistakes', tk('G5'))]
        .concat(mathUp, [grp('paper', '📝 紙本錯題', 'math', math.filter(function (e) { return e.p.type === 'paper'; }), hub + 'math/paper-mk', 'math', hub + 'math/mistakes', tk('G5'))]),
      // #mistakes/go：一鍵直接開始（2026-12-02，app.js）；國中島的課本題另成一組時，主組只剩不分年級的 → &t=any，按下去出的題＝主組題數
      english: [enG('english', '英文（單字・片語・文法・句型・課本）', enRest, 'index.html#mistakes/go' + (enRest.length < enLive.length ? '&t=any' : ''), '')]
        .concat(enUp, GEPT_LV.map(function (l) { return grp('gept-' + l[0], l[1], 'gept', gept.filter(function (e) { return e.p.u === l[0]; }), 'gept/practice.html?mistakes=1&lv=' + l[0], '', 'gept/index.html?lv=' + l[0]); }))
        .concat([grp('reading', '英文閱讀', 'gept', gept.filter(function (e) { return e.p.u === 'r'; }), 'english-reading/index.html?mistakes=1', '', 'english-reading/index.html')]),
      social: mmG('social', '社會', soc),
      science: mmG('science', '自然', sci),
      explore: [grp('geo', '🌐 世界地理', 'geo', live('geo'), hub + 'geo/mistakes-go', 'social', hub + 'geo/mistakes'),   // 地理的練習額度算社會（同 kids-mistakes page()）
        grp('ai', '🤖 AI 小課堂', 'ai', live('ai'), hub + 'ai/mistakes-go', 'ai', hub + 'ai/mistakes'),
        grp('finance', '💰 小小巴菲特', 'finance', live('finance'), 'finance/unit.html?mistakes=1', '', '')]   // 財商（2026-12-02）：單元頁自己的錯題重練，不擋額度（單元頁本來就不擋）
    };
    var tabs = TABS.map(function (t) {
      var gs = G_[t[0]].filter(function (g) { return g.n || ((g.key === t[0] || (t[0] === 'explore' && g.key === 'geo')) && (!g.track || inI(t[0], g.track, I))); });   // 主組（沒題也顯示「沒有錯題」；別座島的主組不顯示），其他組有題才列
      if (!gs.length) gs = G_[t[0]].slice(0, 1);   // 整科都沒有：留主組顯示「沒有錯題」
      if (KG) { var by = function (f) { return gs.filter(function (g) { return f(!!g.track); }); };   // 篩過只剩本島＋不分年級：本島的組 → 不分年級的（各自照原順序）
        gs = by(function (t) { return t; }).concat(by(function (t) { return !t; })); }
      var xI = ISL.filter(function (y) { return y.id === I; })[0];   // todo7 追加：國中島的國語分頁叫國文（同卡片「國文・國二」）；五六年級島、家長全部照舊
      return { k: t[0], n: t[0] === 'chinese' && xI && xI.track !== 'G5' ? '國文' : t[1], i: t[2], total: gs.reduce(function (s, g) { return s + g.n; }, 0), due: gs.reduce(function (s, g) { return s + (g.due || 0); }, 0), groups: gs };
    }).filter(function (t) { return t.k !== 'explore' || ['geo', 'ai', 'finance'].some(function (k) { return inI(k, '-', I); }); })   // 12-04 再追加：地理、AI、財商只在五六年級島 → 國中島沒有 🧩 探索分頁
      .filter(function (t) { var x = t.k !== 'explore' && ISL.filter(function (y) { return y.id === I; })[0]; return !x || x.track === 'G5' || !KG.ready || KG.ready(t.k, x.track); });   // 12-04 再追加：這座島還沒做的科（國二數學、社會、自然）沒有分頁，不借國一
    var dueBy = [['social', '社會', soc.length], ['science', '自然', sci.length]].filter(function (x) { return x[2]; }).map(function (x) { return { k: x[0], n: x[1], due: x[2], href: hub + x[0] + '/review' }; });
    var out = { due: soc.length + sci.length, dueBy: dueBy, tabs: tabs };
    if (KG) out.grades = { cur: I, show: ISL.length > 1, list: ISL.map(function (x) { return { t: x.id, n: x.name, c: seen[x.id] || 0 }; }) };
    return out;
  }

  // 瀏覽器：讀 localStorage（壞掉的 JSON 當空的）
  function read(k) { try { return JSON.parse(G.localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  // 換島列（mistakes.html 的分頁上面；五六年級島｜國一島｜國二島，沒有「全部」）：按了＝KG.setIsland 換島（整站跟著換），mistakes.html 聽 kids:island 重畫
  function bar(g, KG) {
    var D = G.document, tabs = D && D.getElementById && D.getElementById('mh-tabs'); if (!tabs || !g) return;
    var el = D.getElementById('mh-grade'), esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
    if (!el) { el = D.createElement('nav'); el.id = 'mh-grade'; el.className = 'seg'; el.setAttribute('aria-label', '換島'); tabs.parentNode.insertBefore(el, tabs); }
    el.hidden = !g.show;
    el.innerHTML = g.list.map(function (x) {
      var on = x.t === g.cur;
      return '<button type="button" class="btn sm' + (on ? ' primary' : '') + '" data-island="' + esc(x.t) + '" aria-pressed="' + on + '">' + esc(x.n) + '（' + x.c + '）</button>';
    }).join('');
    el.onclick = function (e) { var b = e.target.closest && e.target.closest('[data-island]'); if (b && KG && KG.setIsland) KG.setIsland(b.getAttribute('data-island')); };
  }
  function load(opt) {
    opt = obj(opt);
    var d = build({ kids: read('kids_mistakes'), ke: read('ke_mistakes') }, opt);
    if (opt.island !== '*') try { bar(d.grades, opt.grades); } catch (e) { }   // 家長看全部（mistakes.html?all=1）：不畫換島列（按了會換孩子的島）
    return d;
  }

  var API = { TABS: TABS, RECENT: RECENT, ROUND: ROUND, build: build, load: load, textOf: textOf, badgeOf: badgeOf, finUnits: finUnits, read: read };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  G.KidsMistakesHub = API;
})(typeof window !== 'undefined' ? window : globalThis);
