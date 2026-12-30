/* paper-core.js — 📝 我要出考卷（12-16）的出卷核心：純函式，Node（require）和瀏覽器（root.KidsPaper）都能用；題目一律借 exam.js（KidsExam）的題庫與判分。
   瀏覽器：先載 exam.js 再載本檔；出卷前用 KidsExam.loadFor(units.map(KidsPaper.unitOf), '../') 把那些單元的題庫載進來（make／resolve／score 都是同步的）。
   規則（BRIEF 12-16）：一份卷只考一科（地理算社會的一冊）；家長勾題型（cat），題數自動配：英文 40（有聽力時聽力 10）、數學 25、國語／國文、自然、社會 30，題庫不夠就減題並寫進 warn。
   配分整數、加起來剛好 100：每大題每題 pts 分，除不盡的先從後面的大題一題 +1，最後還剩的補在最後一大題的最後幾題（extra）。
   同一個 seed＝同一份卷（題目、順序、選項順序）。卷子只存參照 [單元key, 題目id, 選項順序]，題目由 resolve 從題庫重組。
   弱點卷：一半出錯題本裡還沒畢業的原題（kids_mistakes 各科＋英文 ke_mistakes 的 id ∩ 題庫），一半出同單元的新題；錯題不夠＝全部用新題補。
   本機：最近 10 份存 localStorage kids_papers（只在這台、不同步；存 encode 後的字串）。換裝置用連結 #p=<encode>。 */
(function (root) {
  'use strict';
  var CATS = ['listen', 'mc', 'tf', 'fill', 'calc', 'multi', 'write', 'group', 'match'];
  var CAT_NAME = { listen: '聽力', mc: '選擇題', tf: '是非題', fill: '填充題', calc: '計算與應用題', multi: '多格與複選', write: '句子書寫', group: '閱讀題組', match: '配合與排序' };
  var OFFLINE = { multi: 1, match: 1 };   // 只能印、不能線上作答的大題（write 裡的 tb-write 另外標 q.off）
  var N_DEF = { english: 40, math: 25, chinese: 30, science: 30, social: 30 }, LISTEN_N = 10;
  var SUBJ_NAME = { english: '英文', math: '數學', science: '自然', social: '社會' };
  var CN = '一二三四五六七八九十', KEY = 'kids_papers', MAX = 10, MAX_QS = 200, MAX_UNITS = 80;
  var ex = function (W) { return (W && W.KidsExam) || root.KidsExam || (typeof require === 'function' ? require('./exam.js') : null); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  // ---------- 單元 ----------
  // 單元 key → {key, kind, uid, subj}（給 KidsExam.loadFor／pool）；subj：geo 算 social、c5／jc 算 chinese；認不得＝null
  function unitOf(key) {
    key = String(key || '');
    if (/^c5[a-z]+$/.test(key)) return { key: key, kind: 'c5', uid: key, subj: 'chinese' };
    var x = ex().unitOf(key); if (!x) return null;
    return { key: key, kind: x.kind, uid: x.uid, subj: x.subj === 'geo' ? 'social' : x.subj };
  }
  // EX.ranges 的結果 → 這一科可以選的單元（照冊）；鎖住的照列、標 locked、預設不勾（on:false）
  function scope(R, subj) {
    var out = [];
    (R && R.subjects || []).forEach(function (s) {
      s.books.forEach(function (b) {
        var us = b.units.filter(function (u) { var x = unitOf(u.key); return x && x.subj === subj; });
        if (us.length) out.push({ name: b.name || s.name, units: us.map(function (u) { return Object.assign({}, u, { on: !u.locked }); }) });
      });
    });
    return out;
  }

  // ---------- 題庫 ----------
  // 各單元的出卷題（只留勾的題型；延伸題要 ext 才留）→ {cat: {單元key: [題]}}
  function pools(W, units, o, rand) {
    var EX = ex(W), by = {};
    units.forEach(function (u) {
      var have = {};
      EX.pool(W, u, { forPaper: true, rand: rand }).forEach(function (q) {
        if (!q.cat || (q.ext && !o.ext) || (o.cats && o.cats.indexOf(q.cat) < 0) || (o.online && (OFFLINE[q.cat] || q.off))) return;
        if (!q.same && q.kind === 'math') q = Object.assign({}, q, { same: 'st:' + likeOf(q.stem) });   // 題目文字一樣、只換了圖或選項的題，一份卷先只出一題
        have[q.id] = 1;
        var c = by[q.cat] || (by[q.cat] = {}); (c[u.key] = c[u.key] || []).push(q);
      });
      if (o.mk && EX.mkPool) EX.mkPool(W, u, have, rand).forEach(function (q) { if (!o.cats || o.cats.indexOf(q.cat) >= 0) { var c = by[q.cat] || (by[q.cat] = {}); (c[u.key] = c[u.key] || []).push(q); } });   // 題庫以外的錯題
    });
    return by;
  }
  // 題目去掉圖和標籤後的文字（分數的分子、分母留著）
  function likeOf(stem) { return String(stem || '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '|').replace(/\s+/g, ''); }
  var size = function (m) { return Object.keys(m || {}).reduce(function (n, k) { return n + m[k].length; }, 0); };
  // 這些單元每種題型有幾題（給出卷設定畫面）：{cat: n}
  function avail(W, keys, o) {
    var by = pools(W, keys.map(unitOf).filter(Boolean), { ext: !!(o && o.ext), mk: !!(o && o.mk) }), out = {};
    CATS.forEach(function (c) { out[c] = size(by[c]); });
    return out;
  }
  // 錯題本裡還沒畢業的 id（各科 kids_mistakes＋英文 ke_mistakes；墓碑 d:1＝畢業了）
  function liveIds(W) {
    var s = {}, K = W.KidsMistakes, all = {};
    try { all = K && K.loadAll ? K.loadAll() : {}; } catch (e) { }
    Object.keys(all || {}).forEach(function (k) { var b = all[k] || {}; Object.keys(b).forEach(function (id) { if (b[id] && !b[id].d) s[id] = 1; }); });
    try { var m = JSON.parse(W.localStorage.getItem('ke_mistakes') || '{}') || {}; Object.keys(m).forEach(function (id) { if (m[id] && !m[id].d) s[id] = 1; }); } catch (e) { }
    return s;
  }

  // ---------- 配分 ----------
  // counts＝各大題題數 → {pts:[每題幾分], extra:最後一大題最後幾題各 +1}；加起來剛好 100
  function points(counts) {
    var N = counts.reduce(function (a, b) { return a + b; }, 0); if (!N) return { pts: counts.map(function () { return 0; }), extra: 0 };
    var base = Math.floor(100 / N), r = 100 - base * N, pts = counts.map(function () { return base; }), moved = true;
    while (r > 0 && moved) { moved = false; for (var i = counts.length - 1; i >= 0; i--) if (counts[i] && r >= counts[i]) { pts[i]++; r -= counts[i]; moved = true; } }
    return { pts: pts, extra: r };
  }
  function secOf(cat, i, pts, extra, qs) {
    return { cat: cat, title: (CN[i] || String(i + 1)) + '、' + CAT_NAME[cat], pts: pts, count: qs.length, max: pts * qs.length + (extra || 0), extra: extra || 0, qs: qs };
  }
  function ptsAt(sec, i) { return sec.pts + (sec.extra && i >= sec.count - sec.extra ? 1 : 0); }

  // ---------- 出卷 ----------
  /* o＝{isl, subj, units:[key], cats:[cat], ext, weak:null|{on:true}, seed, title?, created?, n?（題數，不給＝N_DEF）, online?（只出線上能寫的題）, range?（卷頭印的單元範圍）} → Paper（見 BRIEF「共用介面」）
     題庫要先載好（瀏覽器：KidsExam.loadFor）；沒有題目的大題不出，寫進 warn */
  function make(W, o) {
    o = o || {};
    var EX = ex(W), seed = String(o.seed == null ? '' : o.seed), rand = EX.seeded('paper|' + seed), subj = o.subj, warn = [];
    var units = [], cats = CATS.filter(function (c) { return (o.cats || []).indexOf(c) >= 0; }), weak = !!(o.weak && o.weak.on);
    (o.units || []).forEach(function (k) { var u = unitOf(k); if (!u || u.subj !== subj) warn.push('「' + k + '」不是這一科的單元，沒有出'); else if (!units.some(function (x) { return x.key === u.key; })) units.push(u); });
    if (!units.length) warn.push('沒有選單元。');
    if (!cats.length) warn.push('沒有勾題型。');
    var by = pools(W, units, { ext: !!o.ext, cats: cats, online: !!o.online, mk: weak }, rand), N = o.n > 0 ? Math.min(100, Math.floor(o.n)) : N_DEF[subj] || 30, LN = Math.min(LISTEN_N, Math.max(1, Math.round(N / 4))), alloc = {};
    cats.forEach(function (c) { if (!size(by[c])) warn.push('「' + CAT_NAME[c] + '」這個範圍沒有題目，不出。'); });
    // 題數分給各大題：英文聽力固定 10 題，其他平均（題庫不夠的少出、差額給別的大題，同 EX.plan）
    var rest = N, sizes = {};
    if (cats.indexOf('listen') >= 0 && size(by.listen)) { alloc.listen = Math.min(LN, size(by.listen)); rest -= alloc.listen; }
    cats.forEach(function (c) { if (c !== 'listen' && size(by[c])) sizes[c] = size(by[c]); });
    var p = EX.plan(sizes, rest, rand); Object.keys(p).forEach(function (c) { alloc[c] = p[c]; });
    // 弱點卷：錯題原題配額（總題數一半，各大題輪流分）
    var live = weak ? liveIds(W) : {}, orig = {}, take = {}, mkUnits = {};
    if (weak) {
      cats.forEach(function (c) { orig[c] = []; Object.keys(by[c] || {}).forEach(function (k) { by[c][k].forEach(function (q) { if (live[q.id]) { orig[c].push(q); mkUnits[k] = 1; } }); }); take[c] = 0; });
      var T = Math.floor(CATS.reduce(function (n, c) { return n + (alloc[c] || 0); }, 0) / 2), more = true;
      while (T > 0 && more) { more = false; cats.forEach(function (c) { if (T > 0 && take[c] < Math.min(alloc[c] || 0, orig[c].length)) { take[c]++; T--; more = true; } }); }
      // 錯題集中在某一大題、那一大題分到的題數不夠：從別的大題挪過來（錯題一定要放得進去，Yoda 2026-12-31）
      more = true;
      while (T > 0 && more) {
        more = false;
        cats.forEach(function (c) {
          if (T <= 0 || take[c] >= orig[c].length) return;
          var g = cats.filter(function (x) { return x !== c && (alloc[x] || 0) > take[x] && take[x] >= Math.min(alloc[x] || 0, orig[x].length); }).sort(function (a, b) { return (alloc[b] - take[b]) - (alloc[a] - take[a]); })[0];
          if (!g) return;
          alloc[g]--; alloc[c] = (alloc[c] || 0) + 1; take[c]++; T--; more = true;
        });
      }
      if (!Object.keys(mkUnits).length) warn.push('錯題本裡這個範圍沒有還沒畢業的錯題，全部出新題。');
      else if (T > 0) warn.push('錯題不夠一半，其他用新題補。');
    }
    // 各大題抽題；同一句英文（same）出過了，別的大題先不出（題庫夠的話）——不然選擇題的句子就是填充題的答案
    var used = {}, secs = [], fromMk = 0;
    CATS.forEach(function (c) {
      var n = alloc[c] || 0; if (!n) return;
      var src = by[c], pick, chosen = {};
      var fresh = function (m, ok) { var o2 = {}; Object.keys(m).forEach(function (k) { var a = m[k].filter(function (q) { return !chosen[q.id] && ok(q); }); if (a.length) o2[k] = a; }); return o2; };
      var notUsed = fresh(src, function (q) { return !q.same || !used[q.same]; });
      if (size(notUsed) >= n) src = notUsed;
      if (weak) {
        var og = EX.shuffle(orig[c].filter(function (q) { return src[q.key] && src[q.key].indexOf(q) >= 0; }), rand).slice(0, take[c]);
        if (og.length < take[c]) og = EX.shuffle(orig[c], rand).slice(0, take[c]);
        og.forEach(function (q) { chosen[q.id] = 1; });
        var fr = [], groups = {};   // 新題先從有錯題的單元出，不夠再從別的單元，再不夠才用別的錯題
        [function (q) { return mkUnits[q.key] && !live[q.id]; }, function (q) { return !live[q.id]; }, function () { return true; }].forEach(function (f) {
          var need = n - og.length - fr.length; if (need > 0) EX.build(fresh(src, f), need, rand).forEach(function (q) { chosen[q.id] = 1; fr.push(q); });
        });
        og.concat(fr).forEach(function (q) { (groups[q.key] = groups[q.key] || []).push(q); });
        pick = EX.arrange(groups, rand);
      } else pick = EX.build(src, n, rand);
      pick.forEach(function (q) { if (q.same) used[q.same] = 1; if (live[q.id]) fromMk++; });
      secs.push({ cat: c, items: pick });
    });
    var total = secs.reduce(function (n, s) { return n + s.items.length; }, 0), P = points(secs.map(function (s) { return s.items.length; }));
    if (total && total < N) warn.push('題庫不夠：預設 ' + N + ' 題，這份出 ' + total + ' 題。');
    if (!total) warn.push('這個範圍出不了題，換個範圍或題型再試。');
    var paper = {
      v: 1, id: 'p' + Math.floor(EX.seeded(JSON.stringify([seed, o.isl, subj, units.map(function (u) { return u.key; }), cats, !!o.ext, weak]))() * 2176782336).toString(36),
      seed: seed, isl: o.isl, subj: subj, title: o.title || defTitle(o.isl, subj, weak), created: o.created || Date.now(), total: 100, ext: !!o.ext,
      sections: secs.map(function (s, i) { return secOf(s.cat, i, P.pts[i], i === secs.length - 1 ? P.extra : 0, s.items.map(function (q) { return q.x ? [q.key, q.id, q.ord || 0, q.x] : [q.key, q.id, q.ord || 0]; })); }),
      listen: secs.some(function (s) { return s.cat === 'listen'; }),
      onlineSkip: secs.filter(function (s) { return OFFLINE[s.cat] || s.items.every(function (q) { return q.off; }); }).map(function (s) { return s.cat; }),
      warn: warn
    };
    if (o.range) paper.range = String(o.range).slice(0, 80);
    if (weak) paper.weakInfo = { fromMistakes: fromMk, fresh: total - fromMk };
    return paper;
  }
  function defTitle(isl, subj, weak) { return (subj === 'chinese' ? (isl === 'g5' ? '國語' : '國文') : SUBJ_NAME[subj] || '') + (weak ? ' 弱點卷' : ' 考卷'); }

  // ---------- 重組題目 ----------
  // paper → {title, sections:[{...sec, items:[題]}], missing}；題＝EX 題目＋cat＋no（題號）＋pts＋qi（在 sec.qs 第幾個）＋right（正解在畫面第幾個；配合＝每個左邊配畫面第幾個；排序＝依序畫面第幾個）＋ans（正解 HTML）＋why
  function resolve(W, paper) {
    var EX = ex(W), cache = {}, missing = 0, no = 0;
    var find = function (key, id) {
      if (!cache[key]) { var u = unitOf(key), m = {}; (u ? EX.pool(W, u, { forPaper: true }) : []).forEach(function (q) { m[q.id] = q; }); cache[key] = m; }
      return cache[key][id];
    };
    var sections = (paper.sections || []).map(function (sec) {
      var items = [];
      sec.qs.forEach(function (x, qi) {
        var q = x[3] ? EX.mkItem(x[0], x[1], x[3]) : find(x[0], x[1]), o = x[2];
        // 選項順序對不上現在的題庫（題庫改過）＝當作找不到：不能退回亂數，不然作答時和批改時的順序會不一樣
        if (!q || (Array.isArray(q.ord) ? !(Array.isArray(o) && o.length === q.ord.length && o.slice().sort().join() === q.ord.slice().sort().join()) : Array.isArray(o))) { missing++; return; }
        q = Array.isArray(o) ? Object.assign({}, q, { ord: o, opts: o.map(function (k) { return q.opts[q.ord.indexOf(k)]; }) }) : Object.assign({}, q);   // 選項照卷子的順序
        q.no = ++no; q.qi = qi; q.pts = ptsAt(sec, qi); q.cat = sec.cat;
        answer(W, EX, q);
        items.push(q);
      });
      return Object.assign({}, sec, { items: items });
    });
    return { title: paper.title, sections: sections, missing: missing };
  }
  var L = function (i) { return String.fromCharCode(65 + i); };
  function answer(W, EX, q) {
    var r = q.raw || {};
    if (q.type === 'match') { q.right = r.pairs.map(function (_, i) { return q.ord.indexOf(i); }); q.ans = q.right.map(function (k, i) { return (i + 1) + '－' + L(k); }).join('　'); q.why = esc(r.why || ''); return; }
    if (q.type === 'order') { q.right = r.items.map(function (_, i) { return q.ord.indexOf(i); }); q.ans = q.right.map(L).join(' → '); q.why = esc(r.why || ''); return; }
    var j = { ans: '', why: '' }; try { j = EX.judge(W, q, null); } catch (e) { }
    q.ans = j.ans; q.why = j.why;
    if (q.type === 'mc') q.right = q.ord.indexOf(q.kind === 'math' ? r.a : q.kind === 'english' ? r.options.indexOf(r.answer) : q.a);
    if (q.type === 'set') q.right = r.a.map(function (i) { return q.ord.indexOf(i); }).sort(function (a, b) { return a - b; });
  }

  // ---------- 線上批改 ----------
  // answers[第幾大題][sec.qs 第幾題]＝作答（同 EX.judge：mc＝畫面第幾個、num／text＝字串、frac＝{w,n,d}、沒作答＝null）
  // → {got, total:100, max（線上能批的總分）, bySec:[{got, max, skip?}], res:[{q, v, ok, ans, why, pts, got, skip?}]}；只能印的題（onlineSkip、q.off）skip、不算分
  function score(W, paper, answers) {
    var EX = ex(W), R = resolve(W, paper), skip = paper.onlineSkip || [], res = [], got = 0, max = 0;
    var bySec = R.sections.map(function (sec, si) {
      var g = 0, m = 0, off = skip.indexOf(sec.cat) >= 0;
      sec.items.forEach(function (q) {
        if (off || q.off) return res.push({ q: q, v: null, ok: null, ans: q.ans, why: q.why, pts: q.pts, got: 0, skip: true });
        var v = ((answers || [])[si] || [])[q.qi], j = EX.judge(W, q, v == null ? null : v);
        m += q.pts; if (j.ok) g += q.pts;
        res.push({ q: q, v: v == null ? null : v, ok: !!j.ok, ans: j.ans, why: j.why, pts: q.pts, got: j.ok ? q.pts : 0, e: j.e, msg: j.msg });
      });
      got += g; max += m;
      return off ? { got: 0, max: 0, skip: true } : { got: g, max: m };
    });
    return { got: got, total: 100, max: max, bySec: bySec, res: res, missing: R.missing };
  }

  // ---------- 聽力念稿 ----------
  // resolved（resolve 的結果）→ ROUNDS（同參考考卷聽力播放頁）：[{title, items:[{n, label, count, text, parts:[{who, say}]}]}]；同一段對話的題合成一項
  function listenScript(R) {
    var items = [];
    (R.sections || []).filter(function (s) { return s.cat === 'listen'; }).forEach(function (s) {
      s.items.forEach(function (q, i) {
        var prev = items[items.length - 1];
        if (q.grp && i && s.items[i - 1].grp === q.grp && prev) { prev.count++; prev.label = prev.n + '～' + (prev.n + prev.count - 1); return; }
        var parts = (q.parts || [{ t: q.say }]).map(function (p) { return { who: /^[MF]$/.test(p.spk || '') ? p.spk : '', say: p.t }; });
        items.push({ n: q.no, label: String(q.no), count: 1, text: parts[0].who ? parts.map(function (p) { return p.who + ': ' + p.say; }).join('／') : parts.map(function (p) { return p.say; }).join(' '), parts: parts });
      });
    });
    return [{ title: R.title || '', items: items }];
  }

  // ---------- 編碼（網址 #p=）：base64url(JSON)；題目 id 去掉單元 key／uid 的開頭、選項順序寫成一串 36 進位字 ----------
  var B = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  function b64(s) {
    var b = unescape(encodeURIComponent(s)), o = '';
    for (var i = 0; i < b.length; i += 3) {
      var n = (b.charCodeAt(i) << 16) | ((b.charCodeAt(i + 1) || 0) << 8) | (b.charCodeAt(i + 2) || 0);
      o += B[n >> 18 & 63] + B[n >> 12 & 63] + (i + 1 < b.length ? B[n >> 6 & 63] : '') + (i + 2 < b.length ? B[n & 63] : '');
    }
    return o;
  }
  function unb64(s) {
    if (!/^[A-Za-z0-9_-]*$/.test(s) || s.length % 4 === 1) return null;
    var b = '';
    for (var i = 0; i < s.length; i += 4) {
      var n = 0, k; for (k = 0; k < 4; k++) n = n << 6 | (i + k < s.length ? B.indexOf(s[i + k]) : 0);
      b += String.fromCharCode(n >> 16 & 255) + (i + 2 < s.length ? String.fromCharCode(n >> 8 & 255) : '') + (i + 3 < s.length ? String.fromCharCode(n & 255) : '');
    }
    return decodeURIComponent(escape(b));
  }
  function shortId(key, id) { var u = unitOf(key); return id.indexOf(key) === 0 ? '^' + id.slice(key.length) : u && id.indexOf(u.uid) === 0 ? '*' + id.slice(u.uid.length) : '=' + id; }
  function longId(key, s) { var u = unitOf(key); return s[0] === '^' ? key + s.slice(1) : s[0] === '*' && u ? u.uid + s.slice(1) : s[0] === '=' ? s.slice(1) : null; }
  // 一題＝'<單元第幾個>.<選項順序>' + '^…'（id＝單元key＋…）／'*…'（uid＋…）／'=…'（整個 id）；選項超過 36 個（不會有）才用陣列 [單元, id, 順序]
  // 單元 key 清單：第 2 個起寫成「跟上一個相同的開頭幾個字（36 進位一個字）＋其餘」
  function encode(p) {
    var us = [], ui = function (k) { var i = us.indexOf(k); if (i < 0) { us.push(k); i = us.length - 1; } return i; };
    var x = p.sections.map(function (s) {
      return [s.cat, s.pts, s.extra || 0, s.qs.map(function (q) {
        var o = q[2], i = ui(q[0]); if (q[3]) return [i, q[1], o || 0, q[3]]; if (Array.isArray(o) && o.some(function (k) { return k > 35; })) return [i, q[1], o];
        return i.toString(36) + '.' + (Array.isArray(o) ? o.map(function (k) { return k.toString(36); }).join('') : '') + shortId(q[0], q[1]);
      })];
    });
    var u = us.map(function (k, i) { if (!i) return k; var a = us[i - 1], n = 0; while (n < 35 && n < a.length && a[n] === k[n]) n++; return n.toString(36) + k.slice(n); });
    var c = { v: 1, i: p.id, s: p.seed, l: p.isl, j: p.subj, t: p.title, c: p.created, e: p.ext ? 1 : 0, u: u, x: x, o: p.onlineSkip };
    if (p.range) c.r = p.range;
    if (p.weakInfo) c.w = [p.weakInfo.fromMistakes, p.weakInfo.fresh];
    return b64(JSON.stringify(c));
  }
  // 壞字串、格式不對一律回 null（不丟錯）
  function decode(s) {
    try {
      var j = unb64(String(s == null ? '' : s).replace(/^#?p=/, '').split('&')[0]), c = j && JSON.parse(j), str = function (v) { return typeof v === 'string'; };
      if (!c || typeof c !== 'object' || c.v !== 1 || !str(c.i) || !str(c.s) || !str(c.l) || !N_DEF[c.j] || !str(c.t) || typeof c.c !== 'number' || !Array.isArray(c.u) || !c.u.every(str) || !Array.isArray(c.x)) return null;
      var us = [], bad = false;
      c.u.forEach(function (k, i) { if (!i) return us.push(k); var n = parseInt(k[0], 36); if (!(n <= (us[i - 1] || '').length)) bad = true; us.push((us[i - 1] || '').slice(0, n) + k.slice(1)); });
      if (bad || !us.every(function (k) { return unitOf(k); })) return null;
      var secs = c.x.map(function (x, i) {
        if (!Array.isArray(x) || CATS.indexOf(x[0]) < 0 || !(x[1] >= 0 && x[1] === Math.floor(x[1])) || !(x[2] >= 0 && x[2] === Math.floor(x[2])) || !Array.isArray(x[3])) { bad = true; return null; }
        var qs = x[3].map(function (q) {
          var m = str(q) && /^([0-9a-z]+)\.([0-9a-z]*)([\^*=][\s\S]*)$/.exec(q), key, id, o;
          if (m) { key = us[parseInt(m[1], 36)]; id = key && longId(key, m[3]); o = m[2] ? m[2].split('').map(function (k) { return parseInt(k, 36); }) : 0; }
          else if (Array.isArray(q) && q.length === 4 && str(q[1]) && q[1].length <= 200 && (q[2] === 0 || (Array.isArray(q[2]) && q[2].every(function (k) { return k === Math.floor(k) && k >= 0; }))) && ex(root).mkOk(q[3])) { key = us[q[0]]; if (key) return [key, q[1], q[2], q[3]]; }
          else if (Array.isArray(q) && str(q[1]) && Array.isArray(q[2]) && q[2].every(function (k) { return k === Math.floor(k) && k >= 0; })) { key = us[q[0]]; id = key && q[1]; o = q[2]; }
          if (!id) { bad = true; return null; }
          return [key, id, o];
        });
        return secOf(x[0], i, x[1], x[2], qs);
      });
      if (bad) return null;
      // 內容檢查：大題不重複、extra ≤ 題數、每題 1～100 分、總分剛好 100、≤ 200 題、≤ 80 個單元（空卷也不收）
      var cs = secs.map(function (s) { return s.cat; }), nq = secs.reduce(function (n, s) { return n + s.count; }, 0);
      if (us.length > MAX_UNITS || nq > MAX_QS || cs.some(function (c, i) { return cs.indexOf(c) !== i; }) || secs.some(function (s) { return s.extra > s.count || s.pts < 1 || s.pts + (s.extra ? 1 : 0) > 100; })
        || secs.reduce(function (n, s) { return n + s.max; }, 0) !== 100) return null;
      var p = { v: 1, id: c.i, seed: c.s, isl: c.l, subj: c.j, title: c.t, created: c.c, total: 100, ext: !!c.e, sections: secs, listen: secs.some(function (s) { return s.cat === 'listen'; }),
        onlineSkip: Array.isArray(c.o) ? c.o.filter(function (k) { return CATS.indexOf(k) >= 0; }) : secs.filter(function (s) { return OFFLINE[s.cat]; }).map(function (s) { return s.cat; }), warn: [] };
      if (str(c.r)) p.range = c.r.slice(0, 80);
      if (Array.isArray(c.w) && c.w.length === 2) p.weakInfo = { fromMistakes: +c.w[0] || 0, fresh: +c.w[1] || 0 };
      return p;
    } catch (e) { return null; }
  }

  // ---------- 最近 10 份（localStorage kids_papers，只在這台；新的在前）----------
  var store = {
    KEY: KEY, MAX: MAX,
    raw: function () { try { var a = JSON.parse(root.localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a.filter(function (s) { return typeof s === 'string'; }) : []; } catch (e) { return []; } },
    put: function (a) { try { root.localStorage.setItem(KEY, JSON.stringify(a.slice(0, MAX))); return true; } catch (e) { return false; } },
    list: function () { return store.raw().map(decode).filter(Boolean); },
    save: function (p) { var s = encode(p); return store.put([s].concat(store.raw().filter(function (x) { var d = decode(x); return d && d.id !== p.id; }))); },
    get: function (id) { return store.list().filter(function (p) { return p.id === id; })[0] || null; },
    remove: function (id) { return store.put(store.raw().filter(function (x) { var d = decode(x); return d && d.id !== id; })); }
  };

  // 帳號鎖定年級：這份卷子有別的年級的單元＝不列、不能寫（沒鎖定、沒載 grades.js＝都可以）
  function mine(p) { var KG = root.KidsGrades; return !KG || !KG.lock || !KG.lock() || p.sections.every(function (s) { return s.qs.every(function (q) { return KG.allowed('', q[0]); }); }); }

  // 單元名稱（課程地圖＋五年級國語語文能力）：{key: {t 單元名, g 冊名}}
  function names(W) {
    var o = {}, KC = W.KidsCompletion, KD = W.KidsDone, K = W.KidsMistakes;
    try { KC.catalog(KD ? KD.data() : { textbook: W.DATA_TEXTBOOK || [] }).forEach(function (s) { s.units.forEach(function (u) { o[u.key] = { t: u.title, g: u.group || '' }; }); }); } catch (e) { }
    ((K && K._core && K._core.C5) || []).forEach(function (x) { o[x[0]] = { t: x[1], g: '語文能力' }; });
    return o;
  }

  var KP = { names: names, CATS: CATS, CAT_NAME: CAT_NAME, OFFLINE: OFFLINE, N_DEF: N_DEF, LISTEN_N: LISTEN_N, unitOf: unitOf, scope: scope, avail: avail, liveIds: liveIds, points: points,
    make: make, resolve: resolve, score: score, listenScript: listenScript, encode: encode, decode: decode, store: store, mine: mine };
  root.KidsPaper = KP;
  if (typeof module !== 'undefined' && module.exports) module.exports = KP;
})(typeof window !== 'undefined' ? window : globalThis);
