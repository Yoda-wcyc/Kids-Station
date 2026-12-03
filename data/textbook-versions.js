/* data/textbook-versions.js — 📚 國中教科書版本（康軒／翰林／南一）對照＋家長設定（2026-12-03）。window.KidsVersions
   單元順序一律照 108 課綱（本站順序），這裡只給「這個單元在某一版是第幾課」的標籤；不重排、不碰段考範圍（各校不同）。
   資料來源：kids-member/docs/G7_MATH_SPEC.md §3、G7_ENGLISH_SPEC.md §4（三家都是學校 115／114 學年度公開課程計畫，不是出版社目次，待課本目錄核對）；
             康軒另以 5 校數學、3 校英語課程計畫交叉確認（數學 25 節一對一；英語順序差 0，七上 L3＝u3＋u4、七下 L1＝b-u1＋b-u2）。
   設定存哪：ke_settings.tbv（這台；ke_settings 不同步、不新增 key）。5 個字元依序＝國文、英語、數學、自然、社會；'0'＝不指定、k 康軒、h 翰林、n 南一。
             全部不指定＝不存（預設）。例：只有數學選康軒 → "00k00"。
   介面：get(科)＝那一科的對照表 {單元id: {k,h,n}}　label(科, 單元id[, 版])＝'康軒 1-2'｜'康軒沒列（延伸）'｜''（不指定、不是國一單元）
         chosen(科)＝'k'|'h'|'n'|''　choose(科, 版)　parentHtml()　bindParent(root, rerender)　事件 'kids-versions-changed' */
(function (root) {
  'use strict';
  var SUBJ = ['chinese', 'english', 'math', 'science', 'social'];
  var NAMES = { chinese: '國文', english: '英語', math: '數學', science: '自然', social: '社會' };
  var PUB = { k: '康軒', h: '翰林', n: '南一' };
  // 對照值：字串＝那一版的課次；''＝那一版沒列（延伸）
  var V = function (k, h, n) { return { k: k, h: h == null ? k : h, n: n == null ? k : n }; };
  var DATA = {
    math: {   // G7_MATH_SPEC §3（翰林第 5、6 章不分節）
      g7a1: V('1-1'), g7a2: V('1-2'), g7a3: V('1-3'), g7a4: V('1-4'),
      g7a5: V('2-1'), g7a6: V('2-2'), g7a7: V('2-3'), g7a8: V('2-4'),
      g7a9: V('3-1'), g7a10: V('3-2'), g7a11: V('3-3'),
      g7b1: V('1-1'), g7b2: V('1-2'), g7b3: V('1-3'), g7b4: V('2-1'), g7b5: V('2-2'), g7b6: V('3-1'), g7b7: V('3-2'),
      g7b8: V('4-1'), g7b9: V('4-2'), g7b10: V('5-1', '第5章'), g7b11: V('5-1', '第5章'),
      g7b12: V('6-1', '第6章'), g7b13: V('6-1', '第6章'), g7b14: V('6-1', '第6章')
    },
    english: {   // G7_ENGLISH_SPEC §4（康軒 L＝Lesson、翰林 U＝Unit、南一 L＝Lesson）
      'en-g7a-u0': V('Get Ready', 'Starter Unit', 'Starter'),
      'en-g7a-u1': V('L1', 'U1', 'L2'),
      'en-g7a-u2': V('L2', 'U2（前半）', 'L1'),
      'en-g7a-u3': V('L3（前半）', 'U2（後半）', 'L4（前半）'),
      'en-g7a-u4': V('L3（後半）', 'U3', 'L3'),
      'en-g7a-u5': V('L4', 'U3（只有 Can…? 徵詢）', 'L6'),
      'en-g7a-u6': V('L5', 'U4', 'L5'),
      'en-g7a-u7': V('L6', 'U6', 'L4（後半）'),
      'en-g7b-u1': V('L1', 'U1', 'L1'),
      'en-g7b-u2': V('L1（三單）', 'U1（三單）', 'L2'),
      'en-g7b-u3': V('L2', 'U2', 'L5、L6'),
      'en-g7b-u4': V('L3', '七上 U5＋Review 3', 'L3'),
      'en-g7b-u5': V('L4', 'U3、U4', 'L4'),
      'en-g7b-u6': V('L5', 'U5', '八上才教，可先修'),
      'en-g7b-u7': V('L6', 'U6', '八上才教，可先修')
    },
    chinese: {}, science: {}, social: {}   // 國一內容還沒做：先留空
  };
  // 單元裡有一部分那一版沒列（康軒 3 校計畫都沒寫；待課本核對）→ 標籤後面補一句
  var EXT = { english: { 'en-g7a-u4': { k: "Let's、受格代名詞" }, 'en-g7b-u2': { k: '天氣' }, 'en-g7b-u3': { k: '交通、問路' } } };

  var LS = function () { try { return root.localStorage || null; } catch (e) { return null; } };
  function ld() { try { var v = JSON.parse(LS().getItem('ke_settings')); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }
  function chosen(subj) { var i = SUBJ.indexOf(subj), c = String(ld().tbv || '').charAt(i); return i >= 0 && PUB[c] ? c : ''; }
  function choose(subj, code) {
    var i = SUBJ.indexOf(subj); if (i < 0) return false;
    var s = ld(), a = SUBJ.map(function (x) { return chosen(x) || '0'; });
    a[i] = PUB[code] ? code : '0';
    if (/^0+$/.test(a.join(''))) delete s.tbv; else s.tbv = a.join('');
    try { LS().setItem('ke_settings', JSON.stringify(s)); } catch (e) { /* 私密模式 */ }
    try { root.dispatchEvent(new Event('kids-versions-changed')); } catch (e) { }
    return true;
  }
  function get(subj) { return DATA[subj] || {}; }
  function label(subj, uid, code) {
    code = code || chosen(subj);
    var d = get(subj)[uid]; if (!code || !d || !PUB[code]) return '';
    var v = d[code], x = (EXT[subj] && EXT[subj][uid] || {})[code];
    if (!v) return PUB[code] + '沒列（延伸）';
    return PUB[code] + ' ' + v + (x ? '｜' + x + '：' + PUB[code] + '沒列（延伸）' : '');
  }

  // ---------- 家長區卡（放在「🔧 範圍與上鎖」的 🎓 年級卡下面） ----------
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function parentHtml() {
    return '<section class="card" id="pg-tbv"><h2>📚 國中教科書版本</h2><p class="muted">選了版本，國一單元旁邊會標出「那一版的第幾課」；單元順序照 108 課綱、內容不變。段考範圍各校不同，請照學校公告。設定只記在這台。</p>'
      + SUBJ.map(function (k) {
        var c = chosen(k), wip = !Object.keys(DATA[k]).length;
        return '<div class="row wrap tbv-row" role="group" aria-label="' + NAMES[k] + '版本"><b class="tbv-n">' + NAMES[k] + '</b>'
          + ['', 'k', 'h', 'n'].map(function (v) { var on = v === c; return '<button type="button" class="btn' + (on ? ' primary' : '') + '" data-tbv="' + k + ':' + v + '" aria-pressed="' + on + '">' + (on ? '✓ ' : '') + (v ? PUB[v] : '不指定') + '</button>'; }).join('')
          + (wip ? '<small class="muted">（國一內容製作中）</small>' : '') + '</div>';
      }).join('')
      + '<p class="muted"><small>「不指定」＝照 108 課綱，不標版本。版本對照來自各校公開的課程計畫，還沒跟課本目錄逐課核對。</small></p></section>';
  }
  function bindParent(rootEl, rerender) {
    if (!rootEl || !rootEl.querySelectorAll) return;
    Array.prototype.forEach.call(rootEl.querySelectorAll('[data-tbv]'), function (b) {
      b.onclick = function () { var p = b.getAttribute('data-tbv').split(':'); choose(p[0], p[1]); if (rerender) rerender(); };
    });
  }

  var KV = { SUBJ: SUBJ, NAMES: NAMES, PUB: PUB, DATA: DATA, EXT: EXT, get: get, label: label, chosen: chosen, choose: choose, parentHtml: parentHtml, bindParent: bindParent };
  root.KidsVersions = KV;
  if (typeof module === 'object' && module.exports) module.exports = KV;
})(typeof window !== 'undefined' ? window : globalThis);
