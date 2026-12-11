/* FROZEN FIXTURE: kids-mistakes.js as of 2026-12-10f (before 12-11a mistake b), used by test/sync-du.test.js. All non-ASCII text (comments and display strings) replaced by "x"; merge/mark code unchanged. Do not edit. */
/* kids-mistakes.js x xxxxxxxxxxxxxxxAIxxxxx app.js x ke_mistakesxxxx
   xxxxxxx app.js record()xx
   - xx x xxxxxxc xxxwx1xtxxxxxxxxxxx x xxxxxw xxxxxx
   - xxxxxxxxxxxx 3 xxGRADxxxxxxxxxx {d:1}xxxxxxxxxxxxxx
   - xxxxxxxxxxxxxxxxxxxxxxxxxxx 30 xxxxxxxx practice_round '<x>:mistakes'x
   localStorage kids_mistakes = { social:{id:entry}, science:{x}, math:{x}, ai:{x} }
     entryx{c, w, t, u, p}xxxx{d:1, w, t, u}
     cxxxxxxxxxxxxxwxxxxxxxxtxxxxxxxxuxxxxxxpxxxxxxxxxxxxxxxxxxx
     xxxxx idx'<xx>|w|<xxpid>|<x>'xxxxxxx'<xx>|a|<xxid>'xxxxxx'<xx>|q|<xxxx>'xxxxxx'<xx>|L|<xxid>:<xid>'xxxxxx2026-11-01x
       px{u:xx, k:'w'|'a'|'q'|'L', s:xxxxxxxxxxxx, a:xxxx, pid?, ci?}
     xx idx'eq:<xxx>'xpx{q:xxx}xxxxx'gcd:<xx>[:gcd|lcm]'xpx{type:'gcd', nums:[xx], mode:'both'|'gcd'|'lcm', q:xxxx}xxxxxx
       'gcdword:<xx>:<xx>'xpx{type:'gcdword', t:xx id, v:[xx], q:xxxx}xxxxxxxxmath/gcd-word.js x txv xxxxxx
       'mul:<xx>:<xx>'xpx{type:'multiples', k:xx, v:[xx], q:xxxx}xxxxxxxxmath/multiples.js x kxv xxxxx2026-10-21xx
       'mx:<a>x<b>'xpx{type:'multiply', a, b, lv, q:'axb'}xxxxxx2026-10-21xx
       'frc:<xx>:<xx>'xpx{type:'fraction', k:xx, v:[aw,an,ad,bw,bn,bd], q:xxxx}xxxxxxxxmath/fraction.js x kxv xxxxxxxx v xxxxxxxx2026-10-27x
       'mg:<xxid>'xpx{type:'grade', qid, b:'xx xxx', q:xxxxx}xxxxxx math/grade.js x qid xxxxx2026-11-06xxxxxxxxx 'mg:g5a7-x' 2026-11-24 xxxxxx 'mg:g5a7-pp1'x'pp2' x paper.js MG_ROWS xxxxx
       'fa:<x>x<x>[x<x>]'xxx[xx.]xx_xxxx 'fa:1_3+3_4'x'fa:2.1_3-1_4'xxxx 'fa:2.1_2+1.4_5-3.2_3'xxpx{type:'fracadd', v:[aw,an,ad,bw,bn,bd(,cw,cn,cd)], op:'+'|'-'|xxx, q:xxxx}xxxxxxxxx
         math/fracadd.js FA.fromId x id xxxxxxxxxxxxxxxxxxxxx x xxxxxx MAX_FAx50 xxxxxxxxxxxxxxxx2026-11-09xxxxxxxxxxxxxxxx math/paper.js FA_ROWSxseedPaper xxxx2026-11-19xx
       'pp:<x>'xxxxx math/paper.jsxxxxxxxxxx'pv:<x>'xxxxxxx'pf:<x>'xxxxx 15 xxxx2026-11-05xx'pm:'x'pe:'xxxxxxxxxxxx'ps:'xxxxxxxx2026-11-06xx'pc:'xxxx 15x17 xxx 5 xx2026-11-06xxpx{type:'paper', set:'p'|'v'|'f'|'m'|'e'|'s'|'c', pid, src:xx, tag:'x'|'r'|'', q:xxxx}x2026-11-03x
     AI idx'<x>|<xxx>'xpx{pg, tag, q:xx, opts:[xx], c:xxxx, why:xx}xxxxxxxxxxxxxxx
     xxxx gept idxgept/data xxx idx'e-L1-01-03'x'i-M-01-R3-12'xxxxid xxxxxxpx{u:x e|i|a, pt:xx L1xR3, s:xxxxxx 60 xx}xgept/gept.jsxgept/practice.html?mistakes=1&lv=<x> x id xxxxxxx
       xx 3 xxxxxxxxxxx x xxxxxx MAX_GEPTx100 xxxxxxxxxxxxxxxxxxxxx2026-11-15x
     x xx finance idxfinance/data xxx idxxxxxxx'f1u1-p03' xxx'f1u1-t5' xxxxxxxxxxxxxxxxxxxxxxxpx{u:xx, s:xxxx 60 xx}
       xfinance/finance.jsxfinance/unit.html?mistakes=1[&u=<xx>] x id xxxxxxxxx 3 xxxxxxxxxx MAX_FINx60 xxxxxxxxxxxxxxxxxxxxxx2026-12-02x
     xx idxgeo/data xxx idx't1-p04'x'w3-t02'xxxx id xxxpx{ty:xx tap|drag|mc|puzzle, s:xxxx}xxxxxxxxxxxgeo/unit.html?mistakes=1 x id xxxxxxxxxxxxx 3 xxxx2026-11-09x
   x xxxxxxxxxx2026-11-01xxxxxxxxxxSPACEDxxxxxxxAI xxxxx 3 xxxx
     xx x cx0xduexxxxxxxxxxxxxx x duexxx x cx1xduexxxx[1,3,7][c]x1 x x 3 x x 7 xxx7 xxxxxxxc xxx 2xx xxxxxx
     xxxxxxxxxxxxxxxxxxxx due x xxxxxxxc xx 0x2xxxxxxxxxxxxxx xxx xxxx
     xxxxxxxxxx2026-11-02xxidx'<xx>|I|<xid>'xpx{u, k:'I', s:xx, a:xxxx}xmindmap/data/<x>/interactive.jsxxxxxxx init xxxx
     xxxxxxxxxxxxxidx'<xx>|F|<xid>'xpx{u, k:'F', s:xxxx, a:xxxx}xmindmap/data/<x>/cards.jsxx
   xxxsyncmerge v4 x mk xxxxxxxxx id xxxxxx u xxxxxxxxxxxxxx xx x x due x x duexxxxxx w xxxxxxxxxxx 300 xxxxxxx
   _core xxxxxxx DOMxxNode xxxx require xxxxxxxxxxxAI xxxxxx subjects.js xx page()xaiPlay()x */
(function (G) {
  'use strict';

  // ================= _corexxxx =================
  var SUBJ = ['chinese', 'social', 'science', 'math', 'ai', 'geo', 'gept', 'finance'];   // financex2026-12-02xxxxxxgeox2026-11-09xxxxxxchinesex2026-11-01xxidx'<xid>:<xid>'xpx{a:xid, q:xid, t:xx, s:xx, ans:xxxx}xchinese/reading.jsx
  var GRAD = 3, MAX_DEL = 300, MAX_ID = 200, MAX_P = 4000, ROUND = 30, MAX_FA = 50, MAX_GEPT = 100, MAX_FIN = 60;
  var SPACED = ['social', 'science'], IV = [1, 3, 7], DAY = 864e5, TPE = 8 * 3600e3;
  function dayIdx(t) { return Math.floor((+t + TPE) / DAY); }   // xxxxxxxx
  function isDue(e, now) { return !!e && !e.d && !(e.due > dayIdx(now)); }
  function obj(x) { return x && typeof x === 'object' && !Array.isArray(x) ? x : null; }
  function nat(x) { x = +x; return isFinite(x) && x > 0 ? Math.floor(x) : 0; }
  function canon(x) {
    if (Array.isArray(x)) return '[' + x.map(canon).join(',') + ']';
    if (x && typeof x === 'object') return '{' + Object.keys(x).sort().filter(function (k) { return x[k] !== undefined; }).map(function (k) { return JSON.stringify(k) + ':' + canon(x[k]); }).join(',') + '}';
    return JSON.stringify(x === undefined ? null : x);
  }
  // pxxxx JSONxxxxxxxxxxxxxxxxx
  function normP(p) {
    if (!obj(p)) return {};
    try { var s = JSON.stringify(p); return s.length <= MAX_P ? JSON.parse(s) : {}; } catch (e) { return {}; }
  }
  function normEntry(e) {
    if (!obj(e)) return null;
    var t = nat(e.t), u = Math.max(nat(e.u), t);
    if (e.d) return { d: 1, w: nat(e.w), t: t, u: u };
    var o = { c: Math.min(nat(e.c), GRAD - 1), w: Math.max(1, nat(e.w)), t: t, u: u, p: normP(e.p) };
    if (nat(e.due)) o.due = nat(e.due);
    return o;
  }
  function okId(k) { return typeof k === 'string' && k.length > 0 && k.length <= MAX_ID && k.charAt(0) !== '_'; }
  // xxxxxxxxxxxxxxxxxxx MAX_DEL x
  function normBook(b) {
    var o = {}, x = obj(b) || {}, dead = [];
    Object.keys(x).sort().forEach(function (k) { if (!okId(k)) return; var e = normEntry(x[k]); if (!e) return; o[k] = e; if (e.d) dead.push(k); });
    if (dead.length > MAX_DEL) {
      dead.sort(function (a, c) { return (o[c].u - o[a].u) || (a < c ? -1 : 1); }).slice(MAX_DEL).forEach(function (k) { delete o[k]; });
    }
    return o;
  }
  function normAll(x) {
    var o = {}, d = obj(x) || {};
    SUBJ.forEach(function (s) { var b = normBook(d[s]); if (Object.keys(b).length) o[s] = b; });
    return o;
  }
  // xxxxxxxu xxxxxxxxxxxxx wxxxxx w xxxxxxxxxxw xxxxx
  function noW(e) { var o = {}; Object.keys(e).forEach(function (k) { if (k !== 'w') o[k] = e[k]; }); return canon(o); }
  // xxxxxxx x x due x x duexxxxxxxxxxxxxxxx due xxxxxxxx due xxxxxxxxxxxxxxxxxxxxxx
  function rk(e) { return e.d ? 2 : e.due ? 1 : 0; }
  function pn(e) { return e.d ? 0 : Object.keys(obj(e.p) || {}).length; }   // 12-08cxxxxx p xxxxxxx syncmerge.js pnMkxxxxxxxxxxx
  function pick(a, b) {
    if (!a) return b; if (!b) return a;
    var x = a.u !== b.u ? (a.u > b.u ? a : b) : rk(a) !== rk(b) ? (rk(a) > rk(b) ? a : b) : pn(a) !== pn(b) ? (pn(a) > pn(b) ? a : b) : (noW(a) >= noW(b) ? a : b), w = Math.max(a.w, b.w);
    if (x.w === w) return x;
    var o = {}; Object.keys(x).forEach(function (k) { o[k] = x[k]; }); o.w = w; return o;
  }
  function mergeBook(a, b) {
    a = normBook(a); b = normBook(b);
    var o = {}; Object.keys(a).concat(Object.keys(b)).sort().forEach(function (k) { if (!(k in o)) o[k] = pick(a[k], b[k]); });
    return normBook(o);
  }
  function mergeAll(a, b) {
    a = normAll(a); b = normAll(b);
    var o = {}; SUBJ.forEach(function (s) { if (a[s] || b[s]) { var m = mergeBook(a[s] || {}, b[s] || {}); if (Object.keys(m).length) o[s] = m; } });
    return o;
  }
  // xxxxxxx bookxxx 'added'x'counted'x'graduated'xnullxxxxxxxxxxxspaced xxxxxxx nullx
  // spacedxxxxxxxxxxxxxx duexxxxxxxxx cx1xxxxxxxxx 3 xx7 xxxxxxxx
  function mark(book, id, ok, p, now, spaced) {
    var cur = book[id], live = cur && !cur.d ? cur : null, t = Math.max(nat(now), cur ? cur.u + 1 : 0);
    if (!ok) { book[id] = { c: 0, w: ((cur && cur.w) || 0) + 1, t: t, u: t, p: obj(p) ? normP(p) : ((live && live.p) || {}) }; if (spaced) book[id].due = dayIdx(now) + IV[0]; return 'added'; }
    if (!live) return null;
    if (spaced && !isDue(live, now)) return null;
    live.c++; live.u = t; if (obj(p)) live.p = normP(p);
    if (live.c >= GRAD) { book[id] = { d: 1, w: live.w, t: live.t, u: t }; return 'graduated'; }
    if (spaced) live.due = dayIdx(now) + IV[live.c];
    return 'counted';
  }
  // xxxxxid xx prexxxxxxxxxxx max xxxxxxxxt xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
  function cap(book, pre, max, now) {
    var ids = Object.keys(book).filter(function (k) { return k.indexOf(pre) === 0 && !book[k].d; })
      .sort(function (x, y) { return (book[y].t - book[x].t) || (x < y ? -1 : 1); }).slice(max);
    ids.forEach(function (k) { var e = book[k]; book[k] = { d: 1, w: e.w, t: e.t, u: Math.max(nat(now), e.u + 1) }; });
    return ids.length;
  }
  // xxxxxxxxxxxxxxx due xxxxxxxxxx
  function dueList(book, now, unit) { var b = obj(book) || {}; return liveList(b, unit).filter(function (e) { return isDue(b[e.id], now); }); }
  // xxxxxxxxxxxxxxxxxxunitxxxxxxxp.ux
  function liveList(book, unit) {
    var b = obj(book) || {};
    return Object.keys(b).filter(function (k) { var e = b[k]; return e && !e.d && (!unit || (e.p && e.p.u === unit)); })
      .sort(function (x, y) { return (b[y].t - b[x].t) || (x < y ? -1 : 1); })
      .map(function (k) { var e = b[k]; return { id: k, c: e.c, w: e.w, t: e.t, u: e.u, due: e.due, p: e.p || {} }; });
  }
  // xxxxxxxxx idxxxxxxxx
  function hash(s) { var h = 5381; s = String(s == null ? '' : s); for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
  function plain(s) { return String(s == null ? '' : s).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim(); }

  /* xxxxxxxxx x xxxxxx2026-11-06xxxxx idxp xxxxxxxxxxxxxp.uxxxxxx g5a1xxxxxxx 115 xxxxxxxxxg5b1xxg6a1xxg6b1xxmath/grade.jsxx
     gradexid 'mg:<xx>-x'xxxxpaper.js x PAPER.unitOfMistakexxxxx math/paper.jsxxxxxx modexxxxxxxxLCM_Txmath/gcd-word.js kind 'lcm' xxtest xxxx
     xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx x ''xxxxxxxxx */
  var LCM_T = ['bus', 'brick', 'light', 'run', 'gear', 'stack', 'duty', 'zongzi', 'rem', 'meet3', 'pack3'];
  function unitOf(k, id, p) {
    p = p || {};
    if (k === 'geo') return (/^([mtw]\d)-[pt]\d\d$/.exec(id) || [])[1] || '';   // xxxxx id xxxxxx
    if (k !== 'math') return p.u || '';
    switch (p.type) {
      case 'grade': return (/^mg:(g[5-9][ab]\d+)-/.exec(id) || [])[1] || '';   // xx 'mg:g7a3-x' xxxxxGRADE_SWITCH_SPEC x1-6x
      case 'paper': try { return G.PAPER && G.PAPER.unitOfMistake ? G.PAPER.unitOfMistake(p) : ''; } catch (e) { return ''; }
      case 'gcd': return p.mode === 'lcm' ? 'g5a3' : 'g5a2';
      case 'gcdword': return LCM_T.indexOf(p.t) >= 0 ? 'g5a3' : 'g5a2';
      case 'multiples': return 'g5a3';
      case 'fraction': return 'g5a4';
      case 'fracadd': return 'g5a6';
    }
    return '';
  }

  /* x xxxxxxxxxx2026-11-19xxxx math/paper.js FA_ROWSxxseed(xxxxx, [{id, t, p}], now) xxxxxx
     - xxxxxxxxxxxxxxxxx pp: xxxxxxxxxxxxx xxxxxxxxxxxxxxxxxxxxxxxx
     - xxxxxxxxxxxxxxxxxxxxx x xxxxxxxxxxxxxx
     - xxxx txuxxxxxxxxxxxxxxxxxx xxxxxxxxxxxxxxxxxxxxxx
     - xxxx SEED_DAYS xxxxxxxxxxxxx 300 xxxxxxxxxxxxxxxxxxxxxxxxxxx
     - x idx2026-11-21xxxxxxxxxxxxr.wasxxxxxxx idxx id xxxxxxxx x id xxxxxxxx
       x id xxx x xx idxxxxx cxwxtxuxxxxxxx id xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx xxxxxx
     xxxxxxxxxxxxxxx idxx */
  var SEED_DAYS = 14;
  function hasPaper(b) { return Object.keys(obj(b) || {}).some(function (id) { return id.indexOf('pp:') === 0; }); }
  function seed(book, rows, now) {
    if (!hasPaper(book)) return 0;
    var n = 0;
    (rows || []).forEach(function (r) {
      var t = r && nat(r.t), o = r && okId(r.was) && r.was !== r.id ? book[r.was] : null;
      if (t && okId(r.id) && !book[r.id] && !(o && o.d) && now - t <= SEED_DAYS * DAY) { book[r.id] = { c: o ? o.c : 0, w: o ? o.w : 1, t: t, u: t, p: normP(r.p) }; n++; }
      if (o && !o.d && book[r.id]) { book[r.was] = { d: 1, w: o.w, t: o.t, u: Math.max(nat(now), o.u + 1) }; n++; }
    });
    return n;
  }

  /* xx xxxx12-04 DECISIONSxxxxxxxxxxxxxxxxxxxxx KG.onlyx12-04 xxxxxxxxxxxxxxxislxx idxxxxxxxxxxxxxx KG.onlyxxxxxxxx */
  function inIsl(KG, subj, id, isl) { return !KG || !KG.only || KG.only([id], null, { subject: subj, island: isl }).length > 0; }

  /* x xxxxxxxxxxxxxxxxxGRADE_SWITCH_SPEC x1-6xxulistxsubjects.js MATH_UNITSxxxxxxxxxxxxxxxxx readyxxxxxxxxxxxx
     12-04 xxxxxxxxxxxxKG.onlyx12-04 xxxxxxxxxxxxxKGxwindow.KidsGradesxxxxxxxvxx idxxxxxxxxxxxxxxx */
  var CN = ['x', 'x', 'x', 'x', 'x', 'x', 'x', 'x', 'x', 'x', 'xx', 'xx', 'xx', 'xx', 'xx', 'xx', 'xx', 'xx', 'xx', 'xx'];
  function gradeUlist(ulist, KG, v) {
    var out = (ulist || []).slice(), have = {};
    if (!KG || !KG.entries) return out;
    out.forEach(function (x) { have[x[0]] = 1; });
    KG.entries('math').forEach(function (e) { (e.books || []).forEach(function (b) { (b.units || []).forEach(function (u, i) { if (!have[u[0]]) out.push([u[0], u[1], b.name + ' xx' + CN[i]]); }); }); });
    return KG.only ? KG.only(out, function (x) { return KG.bookTrack((x[2] || 'xx').split(' ')[0]); }, { subject: 'math', island: v }) : out;
  }

  /* x xxxxxxxid 's7:<xxid>'xp xx {ty:'s7', b, k}xxxxxxxxG7_SOCIAL_SPEC x1xxxxxxxxxxxxxxxxxKGxwindow.KidsGradesxxxxxxxxxx */
  var S7K = { g: 'xx', h: 'xx', c: 'xx', m: 'xxxx' };
  function s7Badge(p) { return (p.b || 'xx') + ' ' + (S7K[p.k] || 'xx'); }
  function s7Text(id, KG) {
    var m = /^s7:(g[7-9][ab][ghc]\d)-([ptx])(\d\d)$/.exec(id || ''), mm = /^s7:g[7-9][ab]m([1-3])-s/.exec(id || ''), nm = '';
    if (mm) return 'x ' + mm[1] + ' xxxxxxxxx';
    if (!m) return '';
    try { KG.entries('social').forEach(function (e) { (e.books || []).forEach(function (b) { (b.units || []).forEach(function (u) { if (u[0] === m[1]) nm = u[1]; }); }); }); } catch (e) { }
    return (nm ? nm + 'x' : '') + { p: 'xx', t: 'xxxx', x: 'xxx' }[m[2]] + 'x ' + (+m[3]) + ' x';
  }

  var core = { inIsl: inIsl, s7Badge: s7Badge, s7Text: s7Text, gradeUlist: gradeUlist, SUBJ: SUBJ, GRAD: GRAD, MAX_DEL: MAX_DEL, MAX_FA: MAX_FA, MAX_GEPT: MAX_GEPT, MAX_FIN: MAX_FIN, ROUND: ROUND, SPACED: SPACED, IV: IV, SEED_DAYS: SEED_DAYS, canon: canon, normBook: normBook, normAll: normAll, mergeBook: mergeBook, mergeAll: mergeAll, mark: mark, cap: cap, liveList: liveList, dueList: dueList, isDue: isDue, dayIdx: dayIdx, hash: hash, plain: plain, unitOf: unitOf, LCM_T: LCM_T, hasPaper: hasPaper, seed: seed };
  if (typeof module !== 'undefined' && module.exports) { module.exports = { _core: core }; return; }

  // ================= xxxxxx =================
  var KEY = 'kids_mistakes';
  function loadAll() { try { return normAll(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch (e) { return {}; } }
  function topWin() { try { var t = window.top; return t !== window && t.location.origin === location.origin ? t : null; } catch (e) { return null; } }
  function syncTouch() { try { var K = window.KESync || ((topWin() || {}).KESync); if (K) K.touch(); } catch (e) { } }
  function saveAll(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) { /* xxxxxxxxx */ } syncTouch(); }
  // xxxxxxxxxx window.__KIDS_TEST_DAYSxxxxxxxxxxxxxxxxxxxxxx __KIDS_TEST_GAS_URLxxxxxxxx
  function now() { var d = 0; try { d = +(G.__KIDS_TEST_DAYS || (topWin() || {}).__KIDS_TEST_DAYS) || 0; } catch (e) { } return Date.now() + d * DAY; }
  function spaced(subj) { return SPACED.indexOf(subj) >= 0; }
  function record(subj, id, ok, p) {
    if (SUBJ.indexOf(subj) < 0 || !okId(String(id || ''))) return null;
    var a = loadAll(), b = a[subj] || (a[subj] = {}), r = mark(b, String(id), !!ok, p, now(), spaced(subj));
    if (r === 'added' && subj === 'math' && String(id).indexOf('fa:') === 0) cap(b, 'fa:', MAX_FA, now());   // xxxxxxxxxxxx 50 x
    if (r === 'added' && subj === 'gept') cap(b, '', MAX_GEPT, now());   // xxxxxxxxxx 100 x
    if (r === 'added' && subj === 'finance') cap(b, '', MAX_FIN, now());   // xxxxxxxx 60 x
    if (r) saveAll(a);
    return r;
  }
  // xxxxxxxxxmath/paper.js FA_ROWS x fracadd xxxxxx _core seedxxx PAPERxFA xxxxxxxpaper.htmlxxpaper.js xxxxxxxxxxxxxxxx
  // xxxxxxxxx2026-11-24xpaper.js MG_ROWS x grade xx 'mg:g5a7-pp<n>'xxxxxxxxp xxxxxxxxxxx grade.jsx
  function seedPaper() {
    try {
      var P = G.PAPER, F = G.FA; if (!P || !P.FA_ROWS || !F) return 0;
      var day = function (r) { return Date.parse(r.d + 'T00:00:00+08:00'); };
      var rows = P.FA_ROWS.map(function (r) { var q = F.fromId(r.id), e = q && F.mkEntry(q); return e ? { id: e.id, t: day(r), p: e.p, was: r.was } : null; })
        .concat((P.MG_ROWS || []).map(function (r) { return { id: r.id, t: day(r), p: r.p, was: r.was }; }));
      var a = loadAll(), b = a.math || {}, n = seed(b, rows, now());
      if (n) { a.math = b; cap(b, 'fa:', MAX_FA, now()); saveAll(a); }
      return n;
    } catch (e) { return 0; }
  }
  // xx herextruexxxxxxxxxxxxxxxinIslxiframe xxxx grades.js xxxxx KidsGradesxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
  function here_(subj, l, here) { var KG = G.KidsGrades || (topWin() || {}).KidsGrades; return here ? l.filter(function (e) { return inIsl(KG, subj, e.id); }) : l; }
  function list(subj, unit, here) { return here_(subj, liveList(loadAll()[subj], unit), here); }
  function count(subj, unit, here) { return list(subj, unit, here).length; }
  function due(subj, unit, here) { return spaced(subj) ? here_(subj, dueList(loadAll()[subj], now(), unit), here) : []; }   // x xxxxxxxxxxxx

  // ================= xxxxxxxxx #s/<x>/mistakesx =================
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var KLABEL = { w: 'xxxx', a: 'xxx', q: 'xxx', L: 'xxxx', X: 'xxxx', F: 'xx', I: 'xxx' };
  var GEO_LAB = { tap: 'x xxx', drag: 'xx xxx', mc: 'xx xxxx', puzzle: 'x xxxx' };   // x geo.js LAB
  function badgeOf(subj, p) { if (p.ty === 's7') return s7Badge(p); if (subj === 'geo') return GEO_LAB[p.ty] || 'xx'; if (subj === 'chinese') return p.t || 'xx'; if (subj === 'math') return p.type === 'paper' ? (p.src || 'xx') : p.type === 'gcd' ? 'xxx' : p.type === 'gcdword' ? 'xxx' : p.type === 'multiples' ? 'xx' : p.type === 'multiply' ? 'xx' : p.type === 'fraction' ? 'xx' : p.type === 'fracadd' ? 'xxxxx' : p.type === 'grade' ? (p.b || 'xx') : 'xxx'; if (subj === 'ai') return p.tag ? plain(p.tag).split('x')[0].trim() || 'AI xx' : 'AI xx'; return KLABEL[p.k] || 'xx'; }
  function textOf(subj, p, id) {
    if (p.ty === 's7') return s7Text(id, G.KidsGrades);
    if (subj === 'math') return p.q || '';
    if (subj === 'ai') return (p.q || '') + (p.opts && p.opts[p.c] != null ? 'xx ' + p.opts[p.c] : '');
    if (subj === 'chinese') return (p.s || '') + (p.ans ? 'xx ' + p.ans : '');
    if (p.k === 'w') return p.s && p.a ? p.s.split(p.a).join('xx') + 'x' + p.a + 'x' : (p.s || p.a || '');
    if (p.k === 'a') return (p.s || '') + (p.a ? 'x' + p.a + 'x' : '');
    return (p.s || '') + (p.a ? 'xx ' + p.a : '');
  }
  // xxxxtype 'fraction'x'fracadd' x opxxv x 6 xxx x xxxxxxxxxxxxxxxxxxxxxv xxxxxxxx
  // xxxxxxfracaddx2026-11-21xxop xxxx'+-'xxv 9 xx
  function frItem(v, op) {
    var n3 = !!op && op.length === 2;
    if (!Array.isArray(v) || v.length !== (n3 ? 9 : 6) || !v.every(function (x) { return typeof x === 'number' && isFinite(x) && x >= 0 && Math.floor(x) === x; })) return '';
    var f = function (w, n, d) { return (w ? '<b>' + w + '</b>' : '') + (w && !n ? '' : '<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.1;margin:0 .15em;font-weight:700"><span style="border-bottom:2px solid currentColor;padding:0 .2em">' + n + '</span><span style="padding:0 .2em">' + d + '</span></span>'); };   // xxxfracadd 'fa:1-x'xn 0xxxxx
    var s = function (o) { return o === '-' ? ' x ' : ' x '; };
    if (op) return f(v[0], v[1], v[2]) + s(op.charAt(0)) + f(v[3], v[4], v[5]) + (n3 ? s(op.charAt(1)) + f(v[6], v[7], v[8]) : '') + ' x x';
    return f(v[0], v[1], v[2]) + ' x ' + f(v[3], v[4], v[5]) + 'xxxx';
  }
  function dots(c) { var s = ''; for (var i = 0; i < GRAD; i++) s += i < c ? 'x' : 'x'; return s; }
  function authOK(why) { try { return !window.KidsAuth || KidsAuth.requireLogin(why); } catch (e) { return true; } }
  function quotaOK(kind, retry) { try { return !window.KidsAuth || !KidsAuth.startActivity || KidsAuth.startActivity(kind, retry); } catch (e) { return true; } }

  /* x xxxxxx2026-11-03xxxxxxxxxxxxxxxxxxx pp: xxxxxxxxxxxxxxxxxxxxxxxxxxx */
  function paperOf(k) {
    if (k !== 'math') return null;
    if (!hasPaper(loadAll().math) || !inIsl(G.KidsGrades, 'math', 'pp:')) return null;   // xxxxxxxxxxxxxxxxxx
    return list('math').filter(function (e) { return e.p.type === 'paper'; });
  }
  function paperBox(items, ulist) {
    if (!items) return '';
    var TAG = { x: 'xx', r: 'xxxx' };
    var li = function (e) {
      var an = ''; try { an = G.PAPER && G.PAPER.animOfMistake ? G.PAPER.animOfMistake(e.p) : ''; } catch (x) { }   // x xxxxmath/anim.htmlx2026-11-06xxxxx paper.js ANIM_Fx
      return '<li data-id="' + esc(e.id) + '"><span class="badge">' + esc(badgeOf('math', e.p)) + '</span>' + (TAG[e.p.tag] ? ' <small class="muted">' + TAG[e.p.tag] + '</small>' : '') + ' <span>' + esc(e.p.q) + '</span> <span class="dots">' + dots(e.c) + '</span>' +
        (an ? ' <a class="btn sm mk-anim" data-anim="' + an + '" href="#s/math/anim-' + an.toLowerCase() + '">x xxx</a>' : '') + '</li>';
    };
    return '<div class="card" id="mk-paper"><h2 style="margin:0 0 6px">x xxxxx' + items.length + ' xx</h2><p>xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx<b>xxxx 3 x</b>xxxx x</p>' +
      '<p style="display:flex;flex-wrap:wrap;gap:10px"><button class="btn primary" id="mk-paper-go" type="button"' + (items.length ? '' : ' disabled') + '>xxxxxx' + Math.min(items.length, ROUND) + ' xx</button>' +
      '<button class="btn primary" id="mk-paper-30" type="button">x xx 30 x</button>' +
      '<button class="btn primary" id="mk-paper-15" type="button">x xxxx 15 x</button>' +
      '<button class="btn primary" id="mk-paper-20" type="button">x xxxx 20 x</button>' +
      '<button class="btn primary" id="mk-paper-1517" type="button">x x15x17xxx 5 x</button></p>' +
      (items.length ? '<div id="mk-paper-list">' + groups('math', items, ulist, li, '') + '</div>' : '<p class="muted">xxxxxxxx x</p>') + '</div>';
  }
  /* xxxxxxx<details class="book">xxxxxxxxxxxxxxxxxx xxxxxxxxxxxxxxxxxxxxxxxxx
     ulistx[[xxx, xxx, 'xx xxx'?], x]xx 3 xxxxxxxxxxxxxxxxxxxulClsxxxxxxx <ul> xxx class */
  function groups(k, items, ulist, li, ulCls) {
    var nums = ['x', 'x', 'x', 'x', 'x', 'x', 'x', 'x', 'x', 'x'], meta = {}, by = {};
    (ulist || []).forEach(function (x, i) { var lab = (x[2] || 'xx xx' + nums[i]).split(' '); meta[x[0]] = { i: i, bk: lab[0], lab: lab[1] + 'x' + x[1] }; });
    items.forEach(function (e) { var u = unitOf(k, e.id, e.p); u = meta[u] ? u : ''; (by[u] = by[u] || []).push(e); });
    var books = [];
    Object.keys(by).sort(function (a, b) { return (a ? meta[a].i : 1e9) - (b ? meta[b].i : 1e9); }).forEach(function (u) {
      var bk = u ? meta[u].bk : 'xx', last = books[books.length - 1];
      if (!last || last.bk !== bk) books.push(last = { bk: bk, us: [], n: 0 });
      last.us.push(u); last.n += by[u].length;
    });
    return books.map(function (b) {
      return '<details class="book mk-book" open><summary class="tiles-h">' + (b.bk === 'xx' ? 'x ' : 'x ') + esc(b.bk) + 'x' + b.n + ' xx</summary>' + b.us.map(function (u) {
        return (u ? '<h3 class="mk-uh">' + esc(meta[u].lab) + 'x' + by[u].length + 'x</h3>' : '') + '<ul class="list ' + ulCls + '" data-u="' + esc(u || 'other') + '">' + by[u].map(li).join('') + '</ul>';
      }).join('') + '</details>';
    }).join('');
  }

  /* page(box, {k, n, i, units:[[id,xx]], unit, ulist, back}) x xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx location.hashx'#s/<k>/mistakes-go[-<xx>]'
     unitsxxxxxxxxxxxxxxxxxxxxxx x xxxxxxulistxxxxx unitsxxxx subjects.js x MATH_UNITSx
     xx 12-04xxxxxxxxxxxxxxxxxinIslx */
  function page(box, o) {
    if (o.k === 'math') seedPaper();   // xxxx pp: xxxxxxxxxxxxx
    var k = o.k, unit = o.unit || '', paper = paperOf(k), all = list(k).filter(function (e) { return e.p.type !== 'paper' && inIsl(G.KidsGrades, k, e.id); }), items = unit ? all.filter(function (e) { return e.p.u === unit; }) : all;
    var nums = ['x', 'x', 'x', 'x', 'x', 'x', 'x', 'x', 'x', 'x'], ulab = {};
    (o.units || []).forEach(function (x, i) { ulab[x[0]] = x[2] || 'xx' + nums[i]; });   // x[2]xxxx labelxxxxxx xxxxxxxxxx xxxxx
    var filt = (o.units && o.units.length) ? '<div class="seg mk-units" role="group" aria-label="xxxxx">' +
      ['<a class="btn sm' + (unit ? '' : ' primary') + '" href="#s/' + k + '/mistakes">xxx' + all.length + 'x</a>'].concat(o.units.map(function (x, i) {
        var n = all.filter(function (e) { return e.p.u === x[0]; }).length, bk = x[2] ? x[2].split(' ')[0] : 'xx', prev = o.units[i - 1];
        // xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
        var head = !prev || (prev[2] ? prev[2].split(' ')[0] : 'xx') !== bk ? '<b class="mk-bk">x ' + bk + '</b>' : '';
        return head + '<a class="btn sm' + (unit === x[0] ? ' primary' : '') + '" href="#s/' + k + '/mistakes-' + x[0] + '" title="' + esc(x[1]) + '">' + ulab[x[0]] + 'x' + n + 'x</a>';
      })).join('') + '</div>' : '';
    // x xxxxxjc:xJH_CHINESE_SPEC x6xxxxxxxxxxxxxxxxxxxxxreading.html xxxxxxxxx x #s/chinese/mistakes-go-jcxchinese/jh/jh.html?mistakes=1x
    //   xxxxxs7:xx #s/social/mistakes-go-s7xsocial7/unit.html?mistakes=1xxxxxxxg7a3|X|xxx #s/science/mistakes-go-g7xmindmap/science7.html?mistakes=1xxxx
    var JH = { chinese: [/^jc:/, 'x xxxxx', 'jc'], social: [/^s7:/, 'x xxxxxxx', 's7'], science: [/^g[7-9][ab]\d+\|/, 'x xxxxxxx', 'g7'] }[k];
    var isJc = function (e) { return !!JH && JH[0].test(e.id); }, jcN = items.filter(isJc).length, goN = items.length - jcN;
    var sp = spaced(k), today = dayIdx(now());
    function dueText(e) { var d = (e.due || today) - today; return d <= 0 ? 'x xxxx' : d === 1 ? 'xxxx' : d + ' xxxx'; }
    var li = function (e) {
      var u = e.p.u && ulab[e.p.u] ? '<small class="muted">' + ulab[e.p.u] + '</small> ' : '';
      return '<li data-id="' + esc(e.id) + '"><span class="badge">' + esc(badgeOf(k, e.p)) + '</span> ' + u + '<span>' + ((k === 'math' && e.p.type === 'fraction' && frItem(e.p.v)) || (k === 'math' && e.p.type === 'fracadd' && frItem(e.p.v, /^[+-]{1,2}$/.test(e.p.op) ? e.p.op : '+')) || esc(textOf(k, e.p, e.id))) + '</span> <span class="dots">' + dots(e.c) + '</span> <small class="muted">x ' + e.w + ' x' + (sp ? 'x' + dueText(e) : '') + '</small></li>';
    }, ulist = k === 'math' ? gradeUlist(o.ulist || o.units, G.KidsGrades) : o.ulist || o.units;
    box.innerHTML = '<header class="top"><a class="btn" href="#s/' + k + '">x x' + esc(o.n) + '</a><h1>x ' + esc(o.n) + 'xxx</h1></header>' +
      '<div class="card"><p>' + (sp ? 'xxxxxxxxxxxxxxxxxxxxxxxx <b>1 xx3 xx7 x</b>xxxxxxxxxxxxxxxx x' : 'xxxxxxxxxxxxx<b>xxxx 3 x</b>xxxxxx x') + '</p>' + filt +
      '<button class="btn primary big" id="mk-go" type="button"' + (goN ? '' : ' disabled') + '>xxxxx' + Math.min(goN, ROUND) + ' xx</button>' +
      (jcN ? ' <button class="btn primary big" id="mk-go-' + JH[2] + '" type="button">' + JH[1] + 'x' + Math.min(jcN, ROUND) + ' xx</button>' : '') +
      (items.length > ROUND ? '<p class="muted">xxxx ' + ROUND + ' xxxxxxxxxx</p>' : '') + '</div>' +
      paperBox(paper, ulist) + (items.length ? '<div id="mk-list">' + groups(k, items, ulist, li, 'card') + '</div>' : '<p class="center muted" id="mk-empty">xxxxxx x</p>');
    var go = box.querySelector('#mk-go');
    if (go) go.onclick = function start() {
      if (!authOK('xxx')) return;
      if (!quotaOK(k === 'geo' ? 'social' : k, start)) return;   // xxxxxxxxxxxxxxxxx geo.jsx
      location.hash = '#s/' + k + '/mistakes-go' + (unit ? '-' + unit : '');
    };
    var goJc = JH && box.querySelector('#mk-go-' + JH[2]);
    if (goJc) goJc.onclick = function start() { if (!authOK('xxx')) return; if (!quotaOK(k, start)) return; location.hash = '#s/' + k + '/mistakes-go-' + JH[2]; };
    [['mk-paper-go', 'paper-mk'], ['mk-paper-30', 'paper-30'], ['mk-paper-15', 'paper-15'], ['mk-paper-20', 'paper-20'], ['mk-paper-1517', 'paper-1517']].forEach(function (b) {
      var el = box.querySelector('#' + b[0]); if (!el) return;
      el.onclick = function start() { if (!authOK('xxxxx')) return; if (!quotaOK(k, start)) return; location.hash = '#s/math/' + b[1]; };
    });
  }

  /* xxxxxxx2026-10-21xxtype x xxxxxxmathMore(types)xxxxxxxxxxxxmath/ xxxxxxxhref xxx math/xxeqxxxxxxxx type xx */
  var MATH_MK = [['eq', 'xx', 'balance.html?mistakes=1'], ['gcd', 'xxx', 'short-division.html?mistakes=1'], ['gcdword', 'xxx', 'short-division.html?mistakes=word'],
    ['multiples', 'xx', 'multiples.html?mistakes=1'], ['multiply', 'xx', 'multiply.html?mistakes=1'], ['fraction', 'xx', 'fraction.html?mistakes=1'], ['fracadd', 'xxxxx', 'fracadd.html?mistakes=1'], ['grade', 'xxxxx', 'grade.html?mistakes=1']];
  function mathType(p) { var t = p && p.type; return t === 'paper' || t === 'gcd' || t === 'gcdword' || t === 'multiples' || t === 'multiply' || t === 'fraction' || t === 'fracadd' || t === 'grade' ? t : 'eq'; }
  function mathCount(type) { return list('math', '', true).filter(function (e) { return mathType(e.p) === type; }).length; }
  // gradexxxxxxxmath/grade.htmlx2026-11-06xxfracaddxxxxxxx2026-11-09xxxxxxxxxxxxxxselfxxxxxx type xxxgrade xx truex'grade'x
  function mathMore(types, self) {
    var me = self === true ? 'grade' : self;
    ['fracadd', 'grade'].forEach(function (t) { if (t !== me && types.indexOf(t) < 0) types = types.concat([t]); });
    return MATH_MK.filter(function (m) { return types.indexOf(m[0]) >= 0; }).map(function (m) {
      var n = mathCount(m[0]); return n ? '<a class="btn" data-mk-more="' + m[0] + '" href="' + m[2] + '">xxx' + m[1] + 'xxx' + n + ' xxx</a>' : '';
    }).join('');
  }

  /* aiPlay(box, {back}) x AI xxxxxxxxxxxxxxxxxx pxxxxx */
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function aiPlay(box) {
    if (!authOK('xxx')) { location.replace('#s/ai/mistakes'); return; }
    var items = list('ai').slice(0, ROUND).filter(function (e) { return e.p && Array.isArray(e.p.opts) && e.p.opts.length && e.p.opts[e.p.c] != null; });
    var R = { i: 0, ok: 0, grad: 0, items: shuffle(items), done: false, picked: null, reported: false };
    G.KidsMistakes._ai = R;   // xxx
    function head() { return '<header class="top"><a class="btn" href="#s/ai/mistakes">x xxxx</a><h1>x AI xxxx</h1></header>'; }
    function draw() {
      if (!R.items.length) { box.innerHTML = head() + '<p class="center muted">xxxxxx x</p>'; return; }
      if (R.i >= R.items.length) {
        var n = R.items.length;
        if (!R.reported) { R.reported = true; try { if (window.KidsCoins) KidsCoins.report({ type: 'practice_round', item: 'ai:mistakes', correct: R.ok, total: n }); } catch (e) { } }
        box.innerHTML = head() + '<div class="card center result" id="mk-result"><div class="party">' + (R.ok === n ? 'x' : 'x') + '</div><div class="score">' + R.ok + ' / ' + n + '</div>' +
          (R.grad ? '<p>x x ' + R.grad + ' xxxxxxx</p>' : '<p>xxxxxxx 3 xxxxxxx</p>') +
          '<a class="btn primary" href="#s/ai/mistakes">x xxxx</a></div>';
        return;
      }
      var e = R.items[R.i], p = e.p, ans = R.picked != null;
      var opts = p.opts.map(function (o, j) {
        var cls = ans ? (j === p.c ? ' right' : j === R.picked ? ' wrong' : '') : '';
        return '<button type="button" class="opt' + cls + '" data-i="' + j + '"' + (ans ? ' disabled' : '') + ' style="display:block;width:100%;margin:8px 0;text-align:left;font-size:1.1rem">' + (ans && j === p.c ? 'x ' : ans && j === R.picked ? 'x ' : '') + esc(o) + '</button>';
      }).join('');
      var ok = ans && R.picked === p.c;
      box.innerHTML = head() + '<div class="card"><p class="muted">x ' + (R.i + 1) + ' / ' + R.items.length + ' xxxx ' + R.ok + (p.tag ? 'xx' + esc(p.tag) : '') + '</p>' +
        '<p style="font-size:1.15rem;font-weight:700;line-height:1.6">' + esc(p.q) + '</p>' + opts +
        (ans ? '<div class="fb ' + (ok ? 'ok' : 'no') + '" id="mk-fb"><div class="fbh"><b>' + (ok ? 'xxxxx' : 'xxxx x') + '</b></div><div>' + esc(p.why || ('xxxxx' + p.opts[p.c])) + '</div></div>' +
          '<button type="button" class="btn primary big wide" id="mk-next">' + (R.i + 1 < R.items.length ? 'xxx x' : 'xxx x') + '</button>' : '') + '</div>';
      Array.prototype.forEach.call(box.querySelectorAll('.opt[data-i]'), function (b) {
        b.onclick = function () {
          if (R.picked != null) return;
          R.picked = +b.getAttribute('data-i'); var right = R.picked === p.c; if (right) R.ok++;
          try { if (window.KidsCoins) KidsCoins.answer(right, 'ai'); } catch (x) { }
          if (window.KidsDaily) KidsDaily.rec('ai', right);
          if (record('ai', e.id, right) === 'graduated') R.grad++;
          draw();
        };
      });
      var nx = box.querySelector('#mk-next'); if (nx) nx.onclick = function () { R.i++; R.picked = null; draw(); window.scrollTo(0, 0); };
    }
    draw();
  }

  G.KidsMistakes = { _core: core, KEY: KEY, SUBJ: SUBJ, GRAD: GRAD, ROUND: ROUND, SPACED: SPACED, now: now, record: record, seedPaper: seedPaper, list: list, count: count, due: due, loadAll: loadAll, page: page, aiPlay: aiPlay, hash: hash, plain: plain, mathType: mathType, mathCount: mathCount, mathMore: mathMore };
})(typeof window !== 'undefined' ? window : globalThis);
