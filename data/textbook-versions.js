/* data/textbook-versions.js — 📚 國中教科書版本（康軒／翰林／南一）對照＋家長設定（2026-12-03）。window.KidsVersions
   單元順序一律照 108 課綱（本站順序），這裡只給「這個單元在某一版是第幾課」的標籤；不重排、不碰段考範圍（各校不同）。
   資料來源：kids-member/docs/G7_MATH_SPEC.md §3、G7_ENGLISH_SPEC.md §4（三家都是學校 115／114 學年度公開課程計畫，不是出版社目次，待課本目錄核對）；
             康軒另以 5 校數學、3 校英語課程計畫交叉確認（數學 25 節一對一；英語順序差 0，七上 L3＝u3＋u4、七下 L1＝b-u1＋b-u2）。
   設定存哪：ke_settings.tbv（不新增 key）。5 個字元依序＝國文、英語、數學、自然、社會；'0'＝不指定、k 康軒、h 翰林、n 南一。
             全部不指定＝不存（預設）。例：只有數學選康軒 → "00k00"。
             同步（2026-12-04）：ke_settings.tbn＝每科改過幾次 [5 個數字]；syncmerge.js 把 tbv＋tbn 放進主文件 pg v 群組 'Xb'（次數多的那台勝），跟著帳號走。ke_settings 其他欄位照舊不同步。
   介面：get(科)＝那一科的對照表 {單元id: {k,h,n}}　label(科, 單元id[, 版])＝'康軒 1-2'｜'康軒沒列（延伸）'｜''（不指定、不是國一單元）
         chosen(科)＝'k'|'h'|'n'|''　choose(科, 版)　parentHtml()　bindParent(root, rerender)　事件 'kids-versions-changed' */
(function (root) {
  'use strict';
  var SUBJ = ['chinese', 'english', 'math', 'science', 'social'];
  var NAMES = { chinese: '國文', english: '英語', math: '數學', science: '自然', social: '社會' };
  var PUB = { k: '康軒', h: '翰林', n: '南一' };
  // 對照值：字串＝那一版的課次；''＝那一版沒列（延伸）
  var V = function (k, h, n) { return { k: k, h: h == null ? k : h, n: n == null ? k : n }; };
  var W = function (h, k) { return V(k || h, h, '未查'); };   // 國二、國三數學（翰林, 康軒）
  var DATA = {
    math: {   // G7_MATH_SPEC §3（翰林第 5、6 章不分節）
      g7a1: V('1-1'), g7a2: V('1-2'), g7a3: V('1-3'), g7a4: V('1-4'),
      g7a5: V('2-1'), g7a6: V('2-2'), g7a7: V('2-3'), g7a8: V('2-4'),
      g7a9: V('3-1'), g7a10: V('3-2'), g7a11: V('3-3'),
      g7b1: V('1-1'), g7b2: V('1-2'), g7b3: V('1-3'), g7b4: V('2-1'), g7b5: V('2-2'), g7b6: V('3-1'), g7b7: V('3-2'),
      g7b8: V('4-1'), g7b9: V('4-2'), g7b10: V('5-1', '第5章'), g7b11: V('5-1', '第5章'),
      g7b12: V('6-1', '第6章'), g7b13: V('6-1', '第6章'), g7b14: V('6-1', '第6章'),
      // 國二、國三（2026-12-23，翰林、康軒 115 學年度公開課程計畫；南一還沒查）
      g8a1: W('1-1'), g8a2: W('1-2'), g8a3: W('1-3'), g8a4: W('2-1'), g8a5: W('2-2'), g8a6: W('2-3'),
      g8a7: W('3-1'), g8a8: W('3-2'), g8a9: W('4-1'), g8a10: W('4-2'), g8a11: W('4-3'), g8a12: W('第5章'),
      g8b1: W('1-1'), g8b2: W('1-2'), g8b3: W('1-3'), g8b4: W('第2章'), g8b5: W('3-1'), g8b6: W('3-2'),
      g8b7: W('3-3'), g8b8: W('3-4'), g8b9: W('3-5'), g8b10: W('4-1'), g8b11: W('4-2'), g8b12: W('4-3'),
      g9a1: W('1-1'), g9a2: W('1-2'), g9a3: W('1-3'), g9a4: W('1-4'), g9a5: W('2-1'), g9a6: W('2-2'),
      g9a7: W('3-1'), g9a8: W('3-2'),
      g9b1: W('1-1'), g9b2: W('1-2', '1-1'), g9b3: W('2-1'), g9b4: W('2-2'), g9b5: W('第3章', '3-1')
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
    // 國文（JH_CHINESE_SPEC §1-3「三版重疊」表；值＝那一版第幾冊第幾課，1上＝七上、1下＝七下、3上／4下照表上寫法；''＝那一版沒有這課）。
    //   國文的冊是版本專屬：單元屬於哪一版看 OWN（單元 id 開頭 hl／kh／ny）；共用課（五柳、小詩選）兩個單元同一列。括號裡的舊版、非官方清單加「待核對」
    chinese: {
      'hl-g7a-u1': V('1上 L1', '1上 L1', '1上 L1'),   // 夏夜
      'hl-g7a-u4': V('1上 L5', '1上 L4', '1上 L8'),   // 論語選（章句可能不同）
      'hl-g7a-u5': V('1下 L4', '1上 L5', '1下 L2'),   // 背影
      'hl-g7a-u7': V('1上 L7', '1上 L7', '1下 L8'),   // 兒時記趣
      'hl-g7b-u3': V('1上 L8', '1下 L3', '1上 L9'),   // 紙船印象
      'hl-g7b-u9': V('1下 L9', '1下 L9', '1下 L9'),   // 謝天
      'hl-g7b-u1': V('1下 L5', '1下 L1', '3上（待核對）'),   // 聲音鐘（南一＝非官方清單）
      'hl-g7a-u9': V('1下 L8', '1上 L9', ''),   // 音樂家與職籃巨星
      'hl-g7b-u5': V('1下 L2', '1下 L5', '1上 L5＋1下 L5'),   // 近體詩選（詩目可能不同）
      'hl-g7b-u4': V('3上 L1', '1下 L4', ''), 'kh-g8a-u1': V('3上 L1', '1下 L4', ''),   // 小詩選（共用）
      'hl-g7b-u7': V('3上 L4', '1下 L7', '3上 L2'), 'kh-g8a-u4': V('3上 L4', '1下 L7', '3上 L2'),   // 五柳先生傳（共用）
      'kh-g8a-u3': V('3上 L3', '', '1下 L3'),   // 土芭樂的生存之道
      'kh-g8a-u7': V('3上 L7', '3上 L4', '3上 L8'),   // 愛蓮說
      'kh-g8a-u8': V('3上 L8', '3上 L6', '八下 L3（113 學年，待核對）'),   // 鳥
      'kh-g8a-u5': V('3上 L5', '3上 L1', '八下 L4（113 學年，待核對）'),   // 田園之秋選
      'kh-g8b-u1': V('4下 L1', '3上 L9', ''),   // 一棵開花的樹
      'kh-g8b-u2': V('4下 L2', '4下 L2', '八下 L5（113 學年，待核對）'),   // 木蘭詩
      'kh-g8b-u4': V('4下 L4', '3上 L7', '3上 L5'),   // 張釋之執法
      'kh-g8b-u5': V('4下 L5', '4下 L4', '3上 L4'),   // 我所知道的康橋
      'kh-g8b-u7': V('4下 L7', '4下 L5', ''),   // 陋室銘
      'kh-g8b-z1': V('4下 自學一', '4下 L1', '八下 L7（113 學年，待核對）'),   // 運動家的風度
      'kh-g8b-z3': V('4下 自學三', '4下 L8', '')   // 空城計
    },
    // 自然（G7_SCIENCE_SPEC §3-3；本站照康軒切節）：括號＝推定、待核對；''＝那一版沒列
    science: {
      g7a1: V('緒論', '1-2、1-3', '進入實驗室、1-1'), g7a2: V('1-1', '1-1', '1-2'), g7a3: V('1-2', '2-1、2-2', '1-2、1-3'),
      g7a4: V('1-3', '2-3', '1-4'), g7a5: V('1-4', '2-4', '1-5'), g7a6: V('跨科', '跨科（尺度）', '跨科（尺度）'),
      g7a7: V('2-1', '3-1', '2-1'), g7a8: V('2-2', '3-2', '2-2'), g7a9: V('2-3', '3-3', '2-3'), g7a10: V('2-4', '3-4', '2-4'),
      g7a11: V('3-1', '4-1', '3-1'), g7a12: V('3-2', '4-2', '3-1（推定）'), g7a13: V('3-3', '4-3、4-4', '3-2'), g7a14: V('3-4', '4-4（推定）', '3-3'),
      g7a15: V('4-1', '5-1、5-2', '4-1'), g7a16: V('4-2', '5-3', '4-2'), g7a17: V('4-3', '5-4', '4-3（動物行為待核對）'),
      g7a18: V('5-1', '6-3', ''), g7a19: V('5-2', '6-1', '5-1'), g7a20: V('5-3', '6-3', '5-2'), g7a21: V('5-4', '6-2', '5-3'),
      g7b1: V('1-1'), g7b2: V('1-2'), g7b3: V('1-3'), g7b4: V('2-1', '2-1', '2-1、2-2'), g7b5: V('2-2', '2-2', '2-3'),
      g7b6: V('2-3', '2-3', '2-4'), g7b7: V('2-4', '2-4', '2-5'), g7b8: V('3-1'), g7b9: V('3-2'), g7b10: V('3-3'),
      g7b11: V('3-4', '3-3', '3-4'), g7b12: V('3-5', '3-4', '3-5'), g7b13: V('3-6', '3-5', '3-6'), g7b14: V('4-1'),
      g7b15: V('4-2', '4-3（推定）', '4-3、4-4'), g7b16: V('4-3', '4-2', '4-2'), g7b17: V('4-4', '4-4', '4-5'),
      g7b18: V('5-1', '5-1、5-2', '5-1、5-2'), g7b19: V('5-2', '5-3', '5-3'), g7b20: V('跨科', '', '')
    },
    // 社會（G7_SOCIAL_SPEC §3-2；本站照翰林切章，三版一對一）：康軒＝北斗國中 115 學年度計畫；南一只有七上地理（民和國中 111 學年度），其他跟翰林同一章、標待核對
    social: {
      g7ag1: V('第1課', '第1章', '第1章'), g7ag2: V('第2課', '第2章', '第2章'), g7ag3: V('第3課', '第3章', '第3章'),
      g7ag4: V('第4課', '第4章', '第4章'), g7ag5: V('第5課', '第5章', '第5章'), g7ag6: V('第6課', '第6章', '第6章'),
      g7ah0: V('導言（待核對）', '導言', '導言（待核對）'), g7ah1: V('第1課', '第1章', '第1章（待核對）'), g7ah2: V('第2課', '第2章', '第2章（待核對）'),
      g7ah3: V('第3課', '第3章', '第3章（待核對）'), g7ah4: V('第4課', '第4章', '第4章（待核對）'), g7ah5: V('第5課', '第5章', '第5章（待核對）'), g7ah6: V('第6課', '第6章', '第6章（待核對）'),
      g7ac1: V('第1課（待核對）', '第1章', '第1章（待核對）'), g7ac2: V('第2課（待核對）', '第2章', '第2章（待核對）'), g7ac3: V('第3課', '第3章', '第3章（待核對）'),
      g7ac4: V('第4課', '第4章', '第4章（待核對）'), g7ac5: V('第5課', '第5章', '第5章（待核對）'), g7ac6: V('第6課', '第6章', '第6章（待核對）'),
      g7bg1: V('第1課', '第1章', '第1章（待核對）'), g7bg2: V('第2課', '第2章', '第2章（待核對）'), g7bg3: V('第3課', '第3章', '第3章（待核對）'),
      g7bg4: V('第4課', '第4章', '第4章（待核對）'), g7bg5: V('第5課', '第5章', '第5章（待核對）'), g7bg6: V('第6課', '第6章', '第6章（待核對）'),
      g7bh1: V('第1課', '第1章', '第1章（待核對）'), g7bh2: V('第2課', '第2章', '第2章（待核對）'), g7bh3: V('第3課', '第3章', '第3章（待核對）'),
      g7bh4: V('第4課', '第4章', '第4章（待核對）'), g7bh5: V('第5課', '第5章', '第5章（待核對）'), g7bh6: V('第6課', '第6章', '第6章（待核對）'),
      g7bc1: V('第1課', '第1章', '第1章（待核對）'), g7bc2: V('第2課（待核對）', '第2章', '第2章（待核對）'), g7bc3: V('第3課（待核對）', '第3章', '第3章（待核對）'),
      g7bc4: V('第4課', '第4章', '第4章（待核對）'), g7bc5: V('第5課', '第5章', '第5章（待核對）'), g7bc6: V('第6課', '第6章', '第6章（待核對）')
    }
  };
  // 國文單元屬於哪一版（單元 id 開頭的出版社碼；§5-3 own）
  var OWN = { chinese: function (uid) { return { hl: 'h', kh: 'k', ny: 'n' }[String(uid).split('-')[0]] || ''; } };
  // 單元裡有一部分那一版沒列（康軒 3 校計畫都沒寫；待課本核對）→ 標籤後面補一句
  var EXT = { english: { 'en-g7a-u4': { k: "Let's、受格代名詞" }, 'en-g7b-u2': { k: '天氣' }, 'en-g7b-u3': { k: '交通、問路' } } };

  var LS = function () { try { return root.localStorage || null; } catch (e) { return null; } };
  function ld() { try { var v = JSON.parse(LS().getItem('ke_settings')); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }
  function chosen(subj) { var i = SUBJ.indexOf(subj), c = String(ld().tbv || '').charAt(i); return i >= 0 && PUB[c] ? c : ''; }
  function choose(subj, code) {
    var i = SUBJ.indexOf(subj); if (i < 0) return false;
    var s = ld(), a = SUBJ.map(function (x) { return chosen(x) || '0'; }), n = SUBJ.map(function (x, j) { return Math.floor(+(s.tbn || [])[j]) || 0; });
    a[i] = PUB[code] ? code : '0';
    n[i] = Math.min(322, n[i] + 1);   // shortcut: 一科改滿 322 次（同步格子上限）之後兩台同次數比版本碼；真有人改這麼多次再改成時間
    s.tbn = n;
    if (/^0+$/.test(a.join(''))) delete s.tbv; else s.tbv = a.join('');
    try { LS().setItem('ke_settings', JSON.stringify(s)); } catch (e) { /* 私密模式 */ }
    try { root.dispatchEvent(new Event('kids-versions-changed')); } catch (e) { }
    try { if (root.KESync) root.KESync.touch(); } catch (e) { }   // ke_settings 不在 sync.js WATCH 裡：改版本自己排一次上傳
    return true;
  }
  function get(subj) { return DATA[subj] || {}; }
  function label(subj, uid, code) {
    code = code || chosen(subj);
    var d = get(subj)[uid]; if (!code || !d || !PUB[code]) return '';
    if (OWN[subj]) {   // 國文：冊本來就是某一版的 → 選的就是這一版時列出「別版也有這課」；選別版時標那一版的課次（沒有就不標）
      var own = OWN[subj](uid);
      if (code !== own) return d[code] ? PUB[code] + ' ' + d[code] + ' 也有這課' : '';
      var o = ['k', 'h', 'n'].filter(function (c) { return c !== own && d[c]; });
      return o.length ? o.map(function (c) { return PUB[c] + ' ' + d[c]; }).join('、') + ' 也有這課' : '';
    }
    var v = d[code], x = (EXT[subj] && EXT[subj][uid] || {})[code];
    if (!v) return PUB[code] + '沒列（延伸）';
    return PUB[code] + ' ' + v + (x ? '｜' + x + '：' + PUB[code] + '沒列（延伸）' : '');
  }

  // ---------- 家長區卡（放在「🔧 年級與範圍」的 🎓 年級卡下面） ----------
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function parentHtml() {
    var KG = root.KidsGrades; if (KG && KG.lock && KG.lock() && !KG.TRACKS.some(function (t) { return t !== 'G5'; })) return '';   // 帳號鎖定五、六年級：看不到國中的課，不出這張卡
    // 主年級是五六年級、也沒選過版本：收起來（還用不到）
    var fold = !!root.KidsGrades && root.KidsGrades.main() === 'G5' && !SUBJ.some(chosen);
    return '<section class="card" id="pg-tbv"><details class="dg-how"' + (fold ? '' : ' open') + '><summary><b>📚 國中教科書版本</b>' + (fold ? '<small class="muted">（上國中再設就好）</small>' : '') + '</summary><p class="muted">選了版本，' + (KG && KG.allowed && !KG.allowed('', 'J1') ? '國中' : '國一') + '單元旁邊會標出「那一版的第幾課」；單元順序照 108 課綱、內容不變。國文會把選的那一版的冊排前面。段考範圍各校不同，請照學校公告。有登入同步就跟著帳號走，換裝置一樣。</p>'
      + SUBJ.map(function (k) {
        var c = chosen(k), wip = k === 'math' || k === 'english' ? !Object.keys(DATA[k]).length : !(root.KidsGrades && root.KidsGrades.ready(k));   // 國文、自然、社會：登記檔還沒 ready＝製作中
        return '<div class="row wrap tbv-row" role="group" aria-label="' + NAMES[k] + '版本"><b class="tbv-n">' + NAMES[k] + '</b>'
          + ['', 'k', 'h', 'n'].map(function (v) { var on = v === c; return '<button type="button" class="btn' + (on ? ' primary' : '') + '" data-tbv="' + k + ':' + v + '" aria-pressed="' + on + '">' + (on ? '✓ ' : '') + (v ? PUB[v] : '不指定') + '</button>'; }).join('')
          + (wip ? '<small class="muted">（國一內容製作中）</small>' : '') + '</div>';
      }).join('')
      + '<p class="muted"><small>「不指定」＝照 108 課綱，不標版本。版本對照來自各校公開的課程計畫，還沒跟課本目錄逐課核對。</small></p></details></section>';
  }
  function bindParent(rootEl, rerender) {
    if (!rootEl || !rootEl.querySelectorAll) return;
    Array.prototype.forEach.call(rootEl.querySelectorAll('[data-tbv]'), function (b) {
      b.onclick = function () { var p = b.getAttribute('data-tbv').split(':'); choose(p[0], p[1]); if (rerender) rerender(); };
    });
  }

  var KV = { SUBJ: SUBJ, NAMES: NAMES, PUB: PUB, DATA: DATA, EXT: EXT, OWN: OWN, get: get, label: label, chosen: chosen, choose: choose, parentHtml: parentHtml, bindParent: bindParent };
  root.KidsVersions = KV;
  if (typeof module === 'object' && module.exports) module.exports = KV;
})(typeof window !== 'undefined' ? window : globalThis);
