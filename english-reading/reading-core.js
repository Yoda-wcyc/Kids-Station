/* english-reading/reading-core.js — 英文閱讀測驗的規則（純函式：不碰 DOM／localStorage；瀏覽器 window.EnReading 與 Node 共用）。
   規格 english-reading/SPEC.md、寫題契約 english-reading/CONTRACT.md、檢查工具 english-reading/check.js。
   - LV：三級（易 e／中 m／難 h）＋國中 j 級（2026-12-03）的字數、題數、句長；JT：j 級七上／七下／八上／八下；KINDS：題型；GENRES：文體。
   - units(art)：把 body 攤平成「句子／標題／表格列」（朗讀、答案依據 ev 都用這個編號）。
   - order(arts)：出題順序＝級別 → 字數 → id（易到難自動排，畫面上沒有等級選單）。next(arts, st)：第一篇還沒完成的。
   - grade(items)：答對 ≥ 60%＝完成這篇。finish(st, art, g, now)：記一輪（純函式，回傳新的 st 與 fresh＝第一次完成）。
   - bumpOk(st, key)：這題答對過幾次（封頂 2，學過 2 次不算每日清單）；mkId／mkP：錯題庫（kids-mistakes 'gept' 那一本、p.u＝'r'）。
   本機紀錄 kids_en_reading＝{a:{篇id:{t:做了幾輪, n:完成幾次, best:最佳 %, at:最近一次, done:第一次完成}}, ok:{'篇id:題id':0～2}, p:照順序完成到第幾篇}
   （只有 p 跟著同步：syncmerge.js pg 的 v 群組 'R'；a、ok 只在這台，見 SPEC §6）。 */
(function (root) {
  'use strict';
  var LV = {
    1: { key: 'e', name: '易', cefr: 'A1', min: 40, max: 70, q: [3, 3], sl: 12, n: 80 },
    2: { key: 'm', name: '中', cefr: 'A1+', min: 60, max: 100, q: [3, 4], sl: 15, n: 70 },
    3: { key: 'h', name: '難', cefr: 'A2', min: 90, max: 140, q: [4, 4], sl: 20, n: 50 },
    // 國中 j 級（2026-12-03，G7_ENGLISH_SPEC §8-2、G8_ENGLISH_SPEC §8）：會考題組風格；字數依學期分（JT），min／max 是四學期合起來的範圍；
    // q／sl／gl 是國一的，國二在 JT 那一筆另外寫（check.js 先看 JT 再看這裡）
    4: { key: 'j', name: '國中', cefr: 'A2', min: 100, max: 280, q: [4, 5], sl: 22, n: 120, gl: 4 }
  };
  // j 級學期：七上 j000～j030（無過去式）、七下 j031～j060（j046 起才可以用過去式，見 check.js）；
  // 八上 j061～j090（不准附加問句、比較級最高級）、八下 j091～j120；g＝哪個年級的書架（reading.js 照目前檢視的年級排前面）
  var JT = [{ to: 30, name: '七上', g: 'J1', min: 100, max: 160 }, { to: 60, name: '七下', g: 'J1', min: 140, max: 220 },
    { to: 90, name: '八上', g: 'J2', min: 160, max: 240, q: [5, 5], sl: 25, gl: 5 }, { to: 120, name: '八下', g: 'J2', min: 180, max: 280, q: [5, 5], sl: 25, gl: 5 }];
  var KINDS = { main: '主旨', detail: '細節', infer: '推論', vocab: '字義', ref: '指代' };
  var GENRES = { story: '故事', diary: '日記', letter: '信件', notice: '告示', dialogue: '對話', schedule: '時刻表', info: '說明', howto: '步驟', table: '表格', ad: '廣告' };   // table、ad 只有 j 級用
  var PASS = 60, LOCK = 2, LEARN_MAX = 2, KEY = 'kids_en_reading', MK_SUBJ = 'gept', MK_U = 'r', DAY = 864e5, TPE = 8 * 3600e3;
  var ID_RE = /^([emhj])(\d{3})$/;

  function obj(x) { return x && typeof x === 'object' && !Array.isArray(x) ? x : {}; }
  function lvOf(id) { var m = ID_RE.exec(id || ''); return m ? 'emhj'.indexOf(m[1]) + 1 : 0; }
  function isJ(a) { return !!a && a.lv === 4; }
  function jTerm(id) { var m = ID_RE.exec(id || ''); if (!m || m[1] !== 'j') return null; for (var i = 0; i < JT.length; i++) if (+m[2] <= JT[i].to) return JT[i]; return JT[JT.length - 1]; }
  // body 區塊：['句子', …]＝一段；{who:'Amy', s:[…]}＝對話一句（可多句）；{h:'標題'}；{table:[[表頭…], [列…], …]}
  function units(art) {
    var out = [];
    (art && art.body || []).forEach(function (b, bi) {
      if (Array.isArray(b)) b.forEach(function (s, si) { out.push({ t: String(s), b: bi, i: si, k: 's' }); });
      else if (b && b.who) (b.s || []).forEach(function (s, si) { out.push({ t: String(s), b: bi, i: si, k: 's', who: b.who }); });
      else if (b && b.h) out.push({ t: String(b.h), b: bi, i: 0, k: 'h' });
      else if (b && b.table) b.table.forEach(function (r, ri) { out.push({ t: r.join(' | '), b: bi, i: ri, k: ri ? 'row' : 'head', cells: r }); });
    });
    return out;
  }
  function wordsOf(s) { return (String(s == null ? '' : s).match(/[A-Za-z0-9]+(?:['’.,:-][A-Za-z0-9]+)*/g) || []).length; }   // 同 gept-core words()
  function wordCount(art) { return units(art).reduce(function (n, u) { return n + wordsOf(u.t); }, 0); }
  // 答案依據：ev 每一段文字落在哪一個 unit（找不到或不只一個＝-1，check.js 會擋）
  function evUnits(art, q) {
    var us = units(art);
    return (q && q.ev || []).map(function (e) { var hit = us.map(function (u, i) { return u.t.indexOf(e) >= 0 ? i : -1; }).filter(function (i) { return i >= 0; }); return hit.length === 1 ? hit[0] : -1; });
  }

  // ---------- 順序與進度 ----------
  // e／m／h：級別 → 字數 → id；j 級排在最後、照 id（學期順序，七上的文法在前）
  function order(arts) {
    return (arts || []).slice().sort(function (a, b) { return (a.lv - b.lv) || (a.lv === 4 ? 0 : wordCount(a) - wordCount(b)) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0); });
  }
  // 照順序、不准跳、p 同步的只有 e／m／h；j 級不鎖順序、不進 p（進度只在本機，G7_ENGLISH_SPEC §8-2）
  function seq(arts) { return (arts || []).filter(function (a) { return !isJ(a); }); }
  function jArts(arts) { return order((arts || []).filter(isJ)); }
  // g（'J1'／'J2'，可省）：只看那個年級的學期
  function jNext(arts, st, g) { var o = jArts(arts).filter(function (a) { return !g || jTerm(a.id).g === g; }); for (var i = 0; i < o.length; i++) if (!isDone(st, o[i].id)) return o[i]; return null; }
  function rec(st, id) { return obj(obj(obj(st).a)[id]); }
  function isDone(st, id) { return !!rec(st, id).done; }
  function passes(st, id) { return +rec(st, id).n || 0; }
  function locked(st, id) { return passes(st, id) >= LOCK; }
  function next(arts, st) { var o = order(seq(arts)); for (var i = 0; i < o.length; i++) if (!isDone(st, o[i].id)) return o[i]; return null; }
  // 能不能打開這篇：做完 2 次＝locked；比「下一篇」還後面、也還沒完成＝ahead（照順序來）；其他 ok
  function canOpen(arts, st, id) {
    if (locked(st, id)) return 'locked';
    if (isDone(st, id)) return 'ok';
    if (lvOf(id) === 4) return find(arts, id) ? 'ok' : 'missing';
    var o = order(seq(arts)), nx = next(arts, st), i = o.map(function (a) { return a.id; }).indexOf(id);
    if (i < 0) return 'missing';
    return nx && o.indexOf(nx) < i ? 'ahead' : 'ok';
  }
  function dayOf(t) { return Math.floor((+t + TPE) / DAY); }
  function todayCount(st, now) { var a = obj(obj(st).a), d = dayOf(now); return Object.keys(a).filter(function (k) { return a[k] && a[k].done && dayOf(a[k].done) === d; }).length; }
  function doneCount(st, arts) { var ids = arts ? arts.map(function (a) { return a.id; }) : Object.keys(obj(obj(st).a)); return ids.filter(function (id) { return isDone(st, id); }).length; }

  // ---------- 判分與紀錄 ----------
  // items：[{done, right}]
  function grade(items) {
    var n = items.length, ok = items.filter(function (x) { return x.done && x.right; }).length, pct = n ? Math.round(ok / n * 100) : 0;
    return { ok: ok, n: n, pct: pct, all: items.every(function (x) { return x.done; }), pass: n > 0 && items.every(function (x) { return x.done; }) && pct >= PASS };
  }
  function clone(st) { var s = obj(st), o = { a: Object.assign({}, obj(s.a)), ok: Object.assign({}, obj(s.ok)) }; if (+s.p > 0) o.p = Math.floor(+s.p); return o; }

  // ---------- 跨裝置進度（2026-11-24）----------
  // 不准跳篇 → 完成的篇一定是 order 的前幾篇，所以只同步一個整數 p＝照順序完成到第幾篇（syncmerge.js pg 的 v 群組 'R'，合併取大，約 5 B）。
  // shortcut: 每篇 ✓1／✓2 次數和 🔒 只在本機（別台來的篇只補成「完成 1 次」、done＝1 不算今天）；要跨裝置鎖，等同步有空間再把每篇次數放進 pg
  // shortcut: 以後改文章字數會讓 order 換位，p 照新順序補前 p 篇；上線後改字數前先確認不會跨篇換位
  function upTo(arts, st) { var o = order(seq(arts)), i = 0; while (i < o.length && isDone(st, o[i].id)) i++; return i; }
  // 本機紀錄進來時：別台同步來的 p 比本機多 → 補上前 p 篇；本機比 p 多 → p 跟上。回傳新的 st（沒變＝null）
  function syncIn(arts, st) {
    var o = order(seq(arts)), p = Math.min(Math.floor(+obj(st).p || 0), o.length), s = null;
    for (var i = 0; i < p; i++) if (!isDone(st, o[i].id)) { s = s || clone(st); var r = Object.assign({}, rec(s, o[i].id)); r.done = 1; r.n = Math.max(+r.n || 0, 1); s.a[o[i].id] = r; }
    var u = upTo(arts, s || st); if (u > Math.max(0, +obj(st).p || 0)) { s = s || clone(st); s.p = u; }
    return s;
  }
  // 一輪做完：fresh＝這次是第一次完成（每日清單「閱讀 1 篇」只算這種；做過、答對的篇不重複計算）
  function finish(st, art, g, now) {
    var s = clone(st), p = Object.assign({}, rec(s, art.id)), was = !!p.done;
    p.t = (+p.t || 0) + 1; p.best = Math.max(+p.best || 0, g.pct); p.at = now;
    if (g.pass) { p.n = (+p.n || 0) + 1; if (!p.done) p.done = now; }
    s.a[art.id] = p;
    return { st: s, fresh: !!g.pass && !was, pass: !!g.pass };
  }
  function qKey(art, q) { return art.id + ':' + q.id; }
  // 回傳這次之前答對過幾次（給 KidsDaily.rec 的 prev）；答對 +1、封頂 LEARN_MAX
  function bumpOk(st, key, ok) { var prev = +obj(obj(st).ok)[key] || 0; if (ok && prev < LEARN_MAX) { st.ok = obj(st.ok); st.ok[key] = prev + 1; } return prev; }
  // 錯題庫：放在 kids-mistakes 的 'gept' 本子（已在同步範圍、未畢業最多 100 題的上限也共用 → 同步文件最壞情況不變），p.u＝'r' 讓英檢頁（list('gept', e|i|a|u)）看不到
  function mkId(art, q) { return 'er:' + art.id + ':' + q.id; }
  function parseMk(id) { var m = /^er:([emhj]\d{3}):(q\d)$/.exec(id || ''); return m ? { a: m[1], q: m[2] } : null; }
  function plain(s, n) { s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function mkP(art, q) { return { u: MK_U, s: plain(q.q, 60) }; }
  function find(arts, id) { for (var i = 0; i < (arts || []).length; i++) if (arts[i].id === id) return arts[i]; return null; }
  function qOf(art, qid) { return (art && art.qs || []).filter(function (q) { return q.id === qid; })[0] || null; }

  // ---------- 📖 每日一篇（12-06c 每日清單「📖 英文閱讀」；?daily=1）----------
  // 目前這一冊：books＝english-reading/books.js 的 ER_BOOKS；tr(冊名)→年級（KidsGrades.bookTrack）；learned＝答對過題目的課本單元 id。
  //   這座島最後一冊有學過單元的＝目前這一冊；一課都沒學過＝照月份（8～1 月上學期、2～7 月下學期）這座島第一個「上／下」冊；這座島沒有冊＝null（退回照等級挑）
  function bookOf(books, track, tr, learned, now) {
    var bs = (books || []).filter(function (b) { return tr(b.book) === track; }), k = -1;
    bs.forEach(function (b, i) { if (b.units.some(function (u) { return learned.indexOf(u) >= 0; })) k = i; });
    if (k >= 0) return bs[k];
    var mo = new Date(+now + TPE).getUTCMonth() + 1, half = mo >= 8 || mo === 1 ? '上' : '下';
    return bs.filter(function (b) { return b.book.slice(-1) === half; })[0] || bs[0] || null;
  }
  function rng(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h = (h + 0x6D2B79F5) | 0; var t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  // 一篇用到幾個這一冊的字：兩邊都用 stems 還原（going→go），同一個字只算一次；rate＝文章裡命中的字數／全部字數
  function bookHits(art, set, stems) {
    var seen = {}, hit = 0, all = 0;
    units(art).forEach(function (u) { (String(u.t).toLowerCase().replace(/[’‘]/g, "'").match(/[a-z]+(?:'[a-z]+)?/g) || []).forEach(function (w) {
      all++; var m = stems(w).filter(function (s) { return set[s]; }); if (!m.length) return;
      hit++; seen[m.sort(function (a, b) { return a.length - b.length; })[0]] = 1;
    }); });
    return { n: Object.keys(seen).length, rate: all ? hit / all : 0 };
  }
  // arts＝這座島的文章（呼叫端 KidsGrades.only 篩好）；o＝{seed（日期｜島）, now, book（bookOf，可 null）, stems（GeptCore.stems）}
  //   同一難度：五六年級（e／m／h）＝照順序第一篇還沒讀完的那一級；國中 j＝這一冊的學期（七上…）。
  //   候選：先挑還沒讀完過的（每日清單只算第一次讀完）→ 沒有就挑 30 天內沒做過的 → 都做過＝整級重新輪。今天才做的不算（同一天同一篇）。
  //   排序：命中這一冊幾個不同的字 → 命中率 → 原本順序；從前 20%（至少 10 篇）用種子挑一篇。沒有這一冊的字表＝照原本順序（等級）。
  function daily(arts, st, o) {
    o = o || {}; var a = obj(obj(st).a), now = +o.now || 0, today = dayOf(now);
    var before = function (t) { return t && dayOf(t) < today; }, done = function (id) { return before(obj(a[id]).done); };
    var recent = function (id) { var t = obj(a[id]).at; return before(t) && today - dayOf(t) <= 30; };
    var all = order(arts), jj = all.filter(isJ), ee = all.filter(function (x) { return !isJ(x); }), pool;
    if (ee.length) { var nx = ee.filter(function (x) { return !done(x.id); })[0]; pool = nx ? ee.filter(function (x) { return x.lv === nx.lv; }) : ee; }
    else { pool = o.book ? jj.filter(function (x) { return jTerm(x.id).name === o.book.book; }) : []; if (!pool.length) pool = jj; }
    var cand = pool.filter(function (x) { return !done(x.id) && !recent(x.id); });
    if (!cand.length) cand = pool.filter(function (x) { return !recent(x.id) && passes(st, x.id) < LOCK; });   // 做滿 2 次（🔒）的打不開，不挑
    if (!cand.length) cand = pool;
    if (!cand.length) return null;
    var set = null;
    if (o.book && o.stems) { set = {}; o.book.words.split(' ').forEach(function (w) { o.stems(w).forEach(function (s) { set[s] = 1; }); }); }
    var list = cand.map(function (x, i) { var h = set ? bookHits(x, set, o.stems) : { n: 0, rate: 0 }; return { art: x, n: h.n, rate: h.rate, i: i }; });
    if (set) list.sort(function (p, q) { return (q.n - p.n) || (q.rate - p.rate) || (p.i - q.i); });
    var k = Math.min(list.length, Math.max(10, Math.ceil(list.length * 0.2))), r = rng(String(o.seed || ''));
    return { art: list[Math.floor(r() * k)].art, top: list.slice(0, k), list: list, pool: pool.length, byBook: !!set };
  }

  var ER = { LV: LV, JT: JT, daily: daily, bookOf: bookOf, bookHits: bookHits, KINDS: KINDS, GENRES: GENRES, PASS: PASS, LOCK: LOCK, LEARN_MAX: LEARN_MAX, KEY: KEY, MK_SUBJ: MK_SUBJ, MK_U: MK_U, ID_RE: ID_RE,
    lvOf: lvOf, isJ: isJ, jTerm: jTerm, seq: seq, jArts: jArts, jNext: jNext, units: units, wordsOf: wordsOf, wordCount: wordCount, evUnits: evUnits, order: order, next: next, isDone: isDone, passes: passes, locked: locked, canOpen: canOpen,
    dayOf: dayOf, todayCount: todayCount, doneCount: doneCount, grade: grade, finish: finish, upTo: upTo, syncIn: syncIn, qKey: qKey, bumpOk: bumpOk, mkId: mkId, parseMk: parseMk, mkP: mkP, find: find, qOf: qOf, plain: plain };
  if (typeof module !== 'undefined' && module.exports) module.exports = ER;
  root.EnReading = ER;
})(typeof window !== 'undefined' ? window : globalThis);
