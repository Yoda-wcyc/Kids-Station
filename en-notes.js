/* en-notes.js — 英文文章行內注釋：找出要標的字詞（12-04i）。畫面用 note-tip.js 的 NoteTip.wrap(文字, EnNotes.marks(文字, …))。
   標哪些：站上單字表（DATA_WORDS）、片語表（DATA_PHRASES）有中文意思的字詞；等級 1（lv 1，五六年級基礎字／必會片語）不標。
   規則：片語（含多字單字）長的優先、不重疊；單字先找原形，找不到用 gept/gept-core.js 的 GeptCore.stems()（規則變化＋不規則表 IRR）對回原字，沒載 gept-core 就只認原形。
   專有名詞不標：gept/vocab/names.js 的人名地名（GEPT_VOCAB.names）＋opt.names、句中大寫開頭而字表沒有大寫寫法的字。opt.gloss＝文章自己的生字（{英文: 中文}，優先、不管等級）；
   opt.skip＝不標的字（字義題考的字，避免小卡直接給答案）；opt.seen＝同一段共用的 Set（同段同詞只標第一次）。回傳 [{s, e, n:{w, zy, d}}]（照位置排）。 */
(function (root) {
  'use strict';
  var POS = { n: '名詞', v: '動詞', adj: '形容詞', adv: '副詞', num: '數字', pron: '代名詞', prep: '介系詞', conj: '連接詞', art: '冠詞', int: '感嘆詞', aux: '助動詞' };   // 同 engine.js POS
  var IX = null, IXW = null, IXP = null;
  var escRe = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
  function uniq(a) { return a.filter(function (x, i) { return x && a.indexOf(x) === i; }); }
  // 一個寫法對到好幾筆（watch 看／手錶）：詞性、中文都列出來；其中有一筆是等級 1 就整個不標
  function note(w, list) { return { w: w, zy: uniq(list.map(function (x) { return x.zy; })).join('／'), d: uniq(list.map(function (x) { return x.d; })).join('；'), basic: list.some(function (x) { return x.lv === 1; }) }; }
  function build(words, phrases) {
    var one = {}, multi = {}, add = function (map, k, w, e) { (map[k] = map[k] || { w: w, list: [], caps: false }).list.push(e); if (/^[A-Z]/.test(w)) map[k].caps = true; };
    (words || []).forEach(function (x) {
      if (!x || !x.w || !x.zh) return;
      var e = { zy: POS[x.pos] || '', d: x.zh, lv: x.lv }, k = x.w.toLowerCase();
      add(/^[a-z]+$/.test(k) ? one : multi, k, x.w, e);
    });
    (phrases || []).forEach(function (x) {
      if (!x || !x.p || !x.zh) return;
      var e = { zy: x.tag || '', d: x.zh, lv: x.lv };
      uniq([x.p, x.form]).forEach(function (s) { var k = s.toLowerCase(); add(/^[a-z]+$/.test(k) ? one : multi, k, x.p, e); });
    });
    var M = Object.keys(multi).sort(function (a, b) { return b.length - a.length; }).map(function (k) { return { k: k, n: note(multi[k].w, multi[k].list), re: new RegExp("(^|[^a-z'])(" + escRe(k) + ")(?![a-z'])", 'g') }; });
    Object.keys(one).forEach(function (k) { one[k] = { n: note(one[k].w, one[k].list), caps: one[k].caps }; });
    return { one: one, multi: M };
  }
  function index() {
    var W = root.DATA_WORDS || [], P = root.DATA_PHRASES || [];
    if (!IX || IXW !== W || IXP !== P) { IX = build(W, P); IXW = W; IXP = P; }
    return IX;
  }
  // shortcut: stems() 會多猜原形（corner→corn 只在 corner 不在字表時才會發生）；字表本身先比原形，實際很少誤標，要更準再換正式詞形表
  function lemmas(k) { var G = root.GeptCore; return G && G.stems ? G.stems(k).slice(1) : []; }
  function marks(text, opt) {
    text = String(text == null ? '' : text); opt = opt || {};
    var X = index(), low = text.toLowerCase(), out = [], used = [], seen = opt.seen || {}, has = function (k) { return seen["#" + k]; }, put = function (k) { seen["#" + k] = 1; };
    var skip = {}; (opt.skip || []).forEach(function (s) { s = String(s).toLowerCase(); skip[s] = 1; lemmas(s).forEach(function (x) { skip[x] = 1; }); });
    var gl = {}; Object.keys(opt.gloss || {}).forEach(function (k) { gl[k.toLowerCase()] = { w: k, zy: '', d: opt.gloss[k] }; });
    var nm = {}; (((root.GEPT_VOCAB || {}).names) || []).concat(opt.names || []).forEach(function (x) { nm[x] = 1; });
    var free = function (s, e) { return !used.some(function (u) { return s < u[1] && e > u[0]; }); };
    var take = function (s, e, key, n, mark) { used.push([s, e]); if (!mark || has(key) || skip[key]) return; put(key); out.push({ s: s, e: e, n: { w: n.w, zy: n.zy, d: n.d } }); };
    // ① 多字片語（長的先）：等級 1 的片語也佔位（裡面的字一樣是基礎字，不再拆開標）
    X.multi.forEach(function (m) {
      var re = m.re, h; re.lastIndex = 0;
      while ((h = re.exec(low))) { var s = h.index + h[1].length, e = s + m.k.length; if (free(s, e)) take(s, e, m.k, m.n, !m.n.basic); re.lastIndex = s + 1; }
    });
    // ② 單字：文章生字優先，再查字表（原形 → 變化形對回原字）
    var re = /[A-Za-z]+(?:['’][A-Za-z]+)*/g, t;
    while ((t = re.exec(text))) {
      var w = t[0].replace(/['’]s$/i, ''); if (/['’]/.test(w)) continue;   // 縮寫（don't、I'm）不標；Tom's → Tom
      var s = t.index, e = s + w.length, k = w.toLowerCase(); if (!free(s, e)) continue;
      var c = [k].concat(lemmas(k)), g = null, hit = null, i;
      for (i = 0; i < c.length && !g; i++) if (gl[c[i]]) g = c[i];
      if (g) { take(s, e, 'gl:' + g, gl[g], true); continue; }
      for (i = 0; i < c.length && !hit; i++) if (X.one[c[i]]) hit = c[i];
      if (!hit) continue;
      var pre = text.slice(0, s).replace(/[\s"“'‘(]+$/, '');
      if (/^[A-Z]/.test(w) && (nm[w] || (pre && !/[.!?:]$/.test(pre) && !X.one[hit].caps))) continue;   // 人名地名表裡的、句中大寫＝專有名詞
      take(s, e, hit, X.one[hit].n, !X.one[hit].n.basic);
    }
    return out.sort(function (a, b) { return a.s - b.s; });
  }
  var api = { marks: marks, build: build, POS: POS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.EnNotes = api;
})(typeof window !== 'undefined' ? window : globalThis);
