/* paper/print.js — 📝 我要出考卷：列印考卷／答案卷（12-16）。print.html#p=<KidsPaper.encode>；加 &answer=1＝答案卷。
   流程：decode → KidsExam.loadFor（英文題庫 print.html 自己載，同 exam.html）→ resolve → 畫 A4 直式。版面照 考卷\期末模擬考第二回_英文五上_20261214（考卷兩欄、答案卷一張表）。
   考卷：選擇題 (A)(B)(C)＋括號、是非題只留括號、填充留橫線、計算題留算式格、配合題左右兩欄、排序題留格子；題組材料同一組只印一次、和小題包在一起（不切開）。
     聽力大題只印題目和選項（念稿 say 不印），標「請播放聽力」；英文題目說明裡的「（用鍵盤）打出」改成「寫出」。
   答案卷：紅字＝答案（resolve 的 ans；選擇題前面加代號），右欄＝說明（why）；聽力大題附念稿（KidsPaper.listenScript）。
   上面一條「🖨 列印／看答案卷」只在螢幕上（@media print 藏起來）。連結壞了、題庫載不到＝寫清楚，不留白頁。
   答案卷要先過家長密碼（KSParentPin.verify，同 make.js）；沒設過＝請先到家長區設定。解鎖只在這一頁的記憶體，切回考卷就重新上鎖。
   KidsPrint._ui：給測試看（ready／err／paper／R／answer／unlocked／gate）。 */
(function (W) {
  'use strict';
  var D = W.document, KP = W.KidsPaper, EX = W.KidsExam;
  var $ = function (id) { return D.getElementById(id); }, app = $('pr-app'), own = D.querySelector('[data-yoda-own]');
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var L = function (i) { return String.fromCharCode(65 + i); };
  var ISL = { g5: '國小五、六年級', g7: '國中一年級', g8: '國中二年級', g9: '國中三年級' };
  if (W.KidsGrades && W.KidsGrades.g5Name() !== '五六年級') ISL.g5 = '國小' + W.KidsGrades.g5Name();   // 帳號鎖定年級才有 KidsGrades（data-gate）
  var SUBJ = { english: '英文', math: '數學', science: '自然', social: '社會' };
  var NOTE = { listen: '🔊 請播放聽力（用「聽力播放」頁），每題念兩次。', tf: '對的畫「○」，錯的畫「✕」。', multi: '複選題要全部選對才給分；多格題每一格都要對。', match: '把代號寫在括號裡。', calc: '把算式寫在框裡，答案寫在橫線上。' };
  var TF = '⭕ 對,❌ 錯', PAREN = '<span class="paren">(　　)</span>';
  var ui = { ready: false, err: '', paper: null, R: null, answer: false, unlocked: false, gate: '' };

  function fail(h, body, retry) {
    ui.err = h; $('pr-go').disabled = true; $('pr-sw').hidden = true;
    app.innerHTML = '<div class="sheet"><div class="pr-msg" id="pr-err" role="alert"><h2>' + esc(h) + '</h2><p>' + body + '</p>' + (retry ? '<button type="button" id="pr-retry">🔄 再試一次</button>' : '<a href="../review/index.html">← 回複習區</a>') + '</div></div>';
    if (retry) $('pr-retry').onclick = function () { W.location.reload(); };
  }
  function subjName(p) { return p.subj === 'chinese' ? (p.isl === 'g5' ? '國語' : '國文') : SUBJ[p.subj] || ''; }
  function ptsText(s) { return '（每題 ' + s.pts + ' 分' + (s.extra ? '，最後 ' + s.extra + ' 題每題 ' + (s.pts + 1) + ' 分' : '') + '，共 ' + s.max + ' 分）'; }
  var isTf = function (q) { return q.type === 'mc' && q.opts.join() === TF; };
  // 題目說明裡線上作答的字眼（用鍵盤打出、打出）→ 寫出；只改 ex-sub 那一行，題目本身不動
  var paperStem = function (s) { return String(s).replace(/<div class="ex-sub">([^<]*)<\/div>/g, function (m, t) { return '<div class="ex-sub">' + t.replace(/用鍵盤打出|打出/g, '寫出') + '</div>'; }); };
  var plain = function (h) { return String(h).replace(/<[^>]+>/g, '').replace(/&\w+;/g, ' '); };

  // ---------- 考卷 ----------
  // 選項排法（一欄約 21 個中文字寬）：短的排一行、中等的兩欄對齊、長的或有圖的一個一行
  var wid = function (h) { var t = plain(h); return t.replace(/[\x00-\xff]/g, '').length + t.replace(/[^\x00-\xff]/g, '').length * .55; };
  function optsHtml(q) {
    var w = q.opts.map(wid), lay = q.opts.some(function (o) { return /<svg/.test(o); }) ? ' list' : w.reduce(function (a, x) { return a + x + 2; }, 0) <= 20 ? '' : Math.max.apply(null, w) <= 9 ? ' g2' : ' list';
    return '<div class="opts' + lay + '">' + q.opts.map(function (o, i) { return '<span class="o" data-o="' + i + '"><b>(' + L(i) + ')</b> ' + o + '</span>'; }).join('') + '</div>';
  }
  var line = function (n) { return new Array(n + 1).join('<div class="line"></div>'); };
  var blank = function (cls) { return '<span class="bk' + (cls ? ' ' + cls : '') + '"></span>'; };
  function qHtml(q) {
    var r = q.raw || {}, pre = '', body = '';
    if (q.type === 'mc' || q.type === 'set') { pre = q.type === 'set' ? '<span class="paren w">(　　　)</span>' : PAREN; if (!isTf(q)) body = optsHtml(q); }
    else if (q.type === 'nums') body = '<div class="ansl">答：' + r.a.map(function (_, i) { return '<span class="nb">' + (r.pre && r.pre[i] ? '<span class="lb">' + esc(r.pre[i]) + '</span>' : '') + blank('sm') + '<span class="lb">' + esc((r.labels || [])[i] || '') + '</span></span>'; }).join('') + '</div>';
    else if (q.type === 'ex') { var nc = r.sol ? 2 : r.a.length, sp = r.join || (r.form === 'ratio' ? '：' : r.sol || r.any ? '或' : '');   // 算式格：一格一條線，前面的字（x＝）照題目
      body = (q.cat === 'calc' ? '<div class="work">算式：</div>' : '') + '<div class="ansl">答：' + new Array(nc + 1).join('|').split('').map(function (_, i) { return '<span class="nb"><span class="lb">' + esc([].concat(r.pre || [])[i] || '') + '</span>' + blank(nc > 1 ? '' : 'long') + '<span class="lb">' + esc((r.labels || [])[i] || '') + (i + 1 < nc ? sp : '') + '</span></span>'; }).join('') + (q.suf ? ' <span class="lb">' + q.suf + '</span>' : '') + '</div>'; }
    else if (q.type === 'num' || q.type === 'frac') body = (q.cat === 'calc' ? '<div class="work">算式：</div>' : '') + '<div class="ansl">答：' + blank('long') + (q.suf ? ' <span class="lb">' + q.suf + '</span>' : '') + '</div>';
    else if (q.type === 'match') body = '<div class="mt"><ol class="mt-l">' + q.left.map(function (x, i) { return '<li><span class="n2">' + (i + 1) + '.</span>' + PAREN + '<span>' + x + '</span></li>'; }).join('') + '</ol><ul class="mt-r">' + q.opts.map(function (o, i) { return '<li><b>(' + L(i) + ')</b> ' + o + '</li>'; }).join('') + '</ul></div>';
    else if (q.type === 'order') body = '<ul class="od">' + q.opts.map(function (o, i) { return '<li><b>(' + L(i) + ')</b> ' + o + '</li>'; }).join('') + '</ul><div class="ansl od-a">答：' + q.opts.map(function () { return '<span class="box"></span>'; }).join('<span class="ar">→</span>') + '</div>';
    else if (q.type === 'text') body = (r.type === 'reorder' ? '<div class="words">' + q.opts.map(function (o) { return '<span>' + o + '</span>'; }).join('') + '</div>' : '') + line(/兩句/.test(q.stem) ? 2 : 1);
    return '<div class="q" data-no="' + q.no + '" data-pts="' + q.pts + '">' + (q.ctx && !q.grp ? '<div class="ctx">' + q.ctx + '</div>' : '')
      + '<div class="stem">' + pre + '<span class="n">' + q.no + '.</span><div class="st">' + paperStem(q.stem) + '</div></div>' + body + '</div>';
  }
  // 同一個 grp 連續好幾題＝一組：材料（ctx）只印第一份，整組包在一起
  function itemsHtml(items) {
    var out = '', i = 0;
    while (i < items.length) {
      var q = items[i], j = i + 1;
      if (!q.grp) { out += qHtml(q); i++; continue; }
      while (j < items.length && items[j].grp === q.grp) j++;
      var g = items.slice(i, j);
      out += '<div class="grp" data-grp="' + esc(q.grp) + '">' + (q.ctx ? '<div class="ctx"><div class="ctx-h">閱讀下面的材料，回答第 ' + q.no + (g.length > 1 ? '～' + g[g.length - 1].no : '') + ' 題。</div>' + q.ctx + '</div>' : '') + g.map(qHtml).join('') + '</div>';
      i = j;
    }
    return out;
  }
  function examHtml(p, R) {
    var n = R.sections.reduce(function (a, s) { return a + s.items.length; }, 0);
    return '<div class="sheet exam s-' + esc(p.subj) + '"><div class="head"><div class="head-main"><div class="title">' + esc(p.title) + '</div>'
      + '<div class="info">' + (p.range ? '範圍：' + esc(p.range) : '科目：' + esc(subjName(p)) + '　　年級：' + esc(ISL[p.isl] || '')) + '　　共 ' + n + ' 題　　滿分 100 分　　作答時間：40 分鐘</div>'
      + '<div class="who"><span class="blank"></span> 年 <span class="blank"></span> 班 <span class="blank"></span> 號　姓名：<span class="blank name"></span></div></div>'
      + '<div class="score"><div class="lab">得分</div><div class="val"></div></div></div><div class="cols">'
      + R.sections.map(function (s) {
        return '<div class="sec" data-cat="' + s.cat + '" data-max="' + s.max + '"><div class="sec-h"><b>' + esc(s.title) + '</b><span class="pts">' + ptsText(s) + '</span>' + (NOTE[s.cat] ? '<div class="note">' + NOTE[s.cat] + '</div>' : '') + '</div>' + itemsHtml(s.items) + '</div>';
      }).join('') + '</div></div>';
  }

  // 估頁數：照列印的寬高（A4 兩欄、每欄約 272mm 高，第一頁扣卷頭）在畫面外排一次，回最後用到第幾欄
  function cols(cls) {
    var h = app.querySelector('.head'), src = app.querySelector('.cols'), mm = 96 / 25.4, H = 271 * mm, box = D.createElement('div');
    box.className = 'sheet exam ' + (app.querySelector('.exam').className.match(/s-\w+/) || [''])[0] + ' ' + cls;
    box.style.cssText = 'position:absolute;left:-99999px;top:0;width:188mm;min-height:0;margin:0;padding:0;box-shadow:none';
    var c = src.cloneNode(true), g = 7 * mm, w = (188 * mm - g) / 2, hd = D.createElement('div');
    hd.style.cssText = 'height:' + (h.getBoundingClientRect().height + 8 * mm) + 'px;break-inside:avoid'; c.style.cssText = 'columns:auto;column-width:' + w + 'px;column-gap:' + g + 'px;column-fill:auto;height:' + H + 'px;border:0;padding:0;width:' + 188 * mm + 'px';
    var hd2 = hd.cloneNode(); c.insertBefore(hd, c.firstChild); box.appendChild(c); D.body.appendChild(box);
    // 第一頁兩欄都要讓出卷頭的高度：第二欄用第二個空塊估（插在排到第二欄的第一題前面）
    var left = c.getBoundingClientRect().left, at = function (e) { return Math.round((e.getBoundingClientRect().left - left) / (w + g)); }, qs = [].slice.call(c.querySelectorAll('.q')), f = qs.filter(function (q) { return at(q) >= 1; })[0];
    if (f) { var t = f.closest('.grp') || f; t.parentNode.insertBefore(hd2, t); }
    var n = Math.max.apply(null, qs.map(at)) + 1, pg = Math.ceil(n / 2), tail = qs.filter(function (q) { return at(q) >= (pg - 1) * 2; }).length;
    box.remove(); return { pages: pg, tail: tail, total: qs.length };
  }
  // 最後一頁少於 5 題 → 收緊一級一級試，少一頁就用
  function fit() {
    var ex = app.querySelector('.exam'), a = ex && cols(''); if (!ex || a.pages < 2 || a.tail > 5) return;
    ['t1', 't2', 't3'].some(function (t) { if (cols(t).pages < a.pages) { ex.classList.add(t); return true; } return false; });
  }

  // ---------- 答案卷 ----------
  function keyCell(q) {
    var a = '';
    if (isTf(q)) a = q.right === 0 ? '○' : '✕';
    else if (q.type === 'mc') a = '(' + L(q.right) + ')';
    else if (q.type === 'set') a = q.right.map(function (k) { return '(' + L(k) + ')'; }).join('');
    // 是非題的 ans 是「⭕ 對」：代號已是 ○／✕，這裡只留「對／錯」，不印 emoji
    var v = isTf(q) ? (q.right === 0 ? '對' : '錯') : q.ans;
    return (a ? '<span class="a ak">' + a + '</span> ' : '') + '<span class="a av">' + v + '</span>';
  }
  function scriptHtml(R) {
    var it = KP.listenScript(R)[0].items;
    return '<div class="script"><div class="sh">聽力念稿（每題念兩次）</div><table>' + it.map(function (x) { return '<tr data-script="' + x.n + '"><td class="n">' + esc(x.label) + '</td><td>' + x.parts.map(function (t) { return (t.who ? '<b>' + t.who + '：</b>' : '') + esc(t.say); }).join(x.parts[0].who ? '<br>' : ' ') + '</td></tr>'; }).join('') + '</table></div>';
  }
  function keyHtml(p, R) {
    return '<div class="sheet key"><h1>' + esc(p.title) + '　答案卷</h1><div class="sub">' + (p.range ? '範圍：' + esc(p.range) : '科目：' + esc(subjName(p)) + '　年級：' + esc(ISL[p.isl] || '')) + '　紅字＝答案；右欄是給家長看的說明。'
      + '<table class="pts-t"><tr><th>大題</th>' + R.sections.map(function (s) { return '<td>' + esc(s.title) + '</td>'; }).join('') + '<td>合計</td></tr>'
      + '<tr><th>題數</th>' + R.sections.map(function (s) { return '<td>' + s.items.length + '</td>'; }).join('') + '<td>' + R.sections.reduce(function (a, s) { return a + s.items.length; }, 0) + '</td></tr>'
      + '<tr><th>配分</th>' + R.sections.map(function (s) { return '<td>' + s.max + '</td>'; }).join('') + '<td>' + R.sections.reduce(function (a, s) { return a + s.max; }, 0) + '</td></tr></table></div>'
      + R.sections.map(function (s) {
        return '<div class="sec" data-cat="' + s.cat + '" data-max="' + s.max + '"><div class="sec-h">' + esc(s.title) + '<span class="pts">' + ptsText(s) + '</span></div>' + (s.cat === 'listen' ? scriptHtml(R) : '')
          + '<table class="kt"><tr><th>題</th><th>答案</th><th>說明</th><th>分</th></tr>' + s.items.map(function (q) { return '<tr data-no="' + q.no + '" data-pts="' + q.pts + '"><td class="n">' + q.no + '</td><td class="c1">' + keyCell(q) + '</td><td class="chk">' + (q.why || '') + '</td><td class="p">' + q.pts + '</td></tr>'; }).join('') + '</table></div>';
      }).join('') + '</div>';
  }

  // ---------- 答案卷門禁（同 make.js gate：KSParentPin.verify；解鎖只在這一頁的記憶體） ----------
  function gate() {
    var P = W.KSParentPin;
    ui.ready = false; $('pr-go').disabled = true; D.title = '答案卷 · 小朋友學習站';
    if (!P || !P.isSet()) {
      ui.gate = 'nopin';
      app.innerHTML = '<div class="sheet"><div class="pr-msg" id="pr-gate"><h2>🔒 請先到家長區設定家長密碼</h2><p>答案卷是家長看的，要有家長密碼才能打開。請先到家長區設定家長密碼，再回來打開答案卷。</p><a href="../index.html#parent">到家長區設定 ›</a></div></div>';
      return;
    }
    ui.gate = 'pin';
    app.innerHTML = '<div class="sheet"><div class="pr-msg" id="pr-gate"><h2>🔒 請輸入家長密碼</h2><p>答案卷是家長看的，先輸入家長密碼。</p>'
      + '<p class="pr-pin"><input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" id="pr-pin" placeholder="家長密碼" aria-label="家長密碼"><button type="button" id="pr-pin-go">打開答案卷</button></p>'
      + '<p id="pr-pin-msg" role="status" aria-live="polite"></p><p>忘記家長密碼？到 <a class="lk" href="../index.html#parent">家長區</a> 用帳號密碼重設。</p></div></div>';
    $('pr-pin-go').onclick = function () {
      var v = $('pr-pin');
      if (P.verify(v.value.trim())) { ui.unlocked = true; ui.gate = ''; main(); return; }
      $('pr-pin-msg').textContent = P.lockLeft() ? '家長密碼錯太多次，15 分鐘後再試' : '密碼不對，再試一次'; v.value = '';
    };
    $('pr-pin').onkeydown = function (e) { if (e.key === 'Enter') $('pr-pin-go').click(); };
  }

  // ---------- 開頁 ----------
  function main() {
    var h = W.location.hash, p = KP && KP.decode(h), raw = (/^#p=([^&]*)/.exec(h) || [])[1] || '';
    app.after(own);
    ui.ready = false; ui.err = ''; ui.gate = ''; ui.answer = /[#&]answer=1(&|$)/.test(h);
    if (!p) return fail('這個考卷連結打不開', '連結可能不完整（複製時少了一段），或不是考卷連結。請回「複習區」，從「最近的考卷」重新打開，或重新出一份。');
    if (!KP.mine(p)) { app.innerHTML = W.KidsGrades.blockHtml('../index.html#home'); return; }
    ui.paper = p;
    var sw = $('pr-sw');
    if (!ui.answer) ui.unlocked = false;   // 回到考卷就重新上鎖：孩子拿到裝置按「看答案卷」要再輸入
    else if (!ui.unlocked) { sw.hidden = false; sw.href = '#p=' + raw; sw.textContent = '看考卷'; return gate(); }
    var keys = []; p.sections.forEach(function (s) { s.qs.forEach(function (x) { if (keys.indexOf(x[0]) < 0) keys.push(x[0]); }); });
    EX.loadFor(keys.map(KP.unitOf).filter(Boolean), '../').then(function () {
      var R = KP.resolve(W, p), n = R.sections.reduce(function (a, s) { return a + s.items.length; }, 0);
      if (!n) return fail('題庫載不到', EX.loadBad() ? '題庫沒有載進來，可能是網路斷了。請確認網路後再試一次。' : '這份卷子的題目在題庫裡都找不到（題庫可能更新過）。請回「複習區」重新出一份。', EX.loadBad());
      if (R.missing && EX.loadBad()) return fail('題庫沒有全部載到', '有 ' + R.missing + ' 題載不出來，可能是網路斷了。請確認網路後再試一次。', true);
      ui.R = R;
      app.innerHTML = (R.missing ? '<p class="pr-warn">⚠️ 有 ' + R.missing + ' 題在題庫裡找不到（題庫可能更新過），這份少了 ' + R.missing + ' 題，總分不到 100。建議重新出一份。</p>' : '') + (ui.answer ? keyHtml(p, R) : examHtml(p, R));
      app.querySelector('.head,.sub').after(own);   // 版權標註放卷頭下面（高度見 print.css）
      [].forEach.call(app.querySelectorAll('details'), function (d) { d.open = true; });
      if (!ui.answer) try { fit(); } catch (e) { if (W.console) W.console.error(e); }
      D.title = p.title + (ui.answer ? ' 答案卷' : '') + ' · 小朋友學習站';
      sw.hidden = false; sw.href = '#p=' + raw + (ui.answer ? '' : '&answer=1'); sw.textContent = ui.answer ? '看考卷' : '看答案卷';
      $('pr-go').disabled = false; ui.ready = true;
    }).catch(function (e) { if (W.console) W.console.error(e); fail('考卷畫不出來', '這份卷子出了問題。請重新整理再試一次；還是不行，就回「複習區」重新出一份。', true); });
  }
  $('pr-go').onclick = function () { W.print(); };
  W.addEventListener('hashchange', function () { W.scrollTo(0, 0); main(); });
  if (!KP || !EX) fail('頁面沒有載好', '請重新整理再試一次。', true); else main();
  W.KidsPrint = { _ui: ui };
})(window);
