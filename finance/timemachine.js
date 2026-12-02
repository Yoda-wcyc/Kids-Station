/* finance/timemachine.js — ⏳ 物價時光機（2026-12-02 第一批）。
   資料：data/cpi-tw.json（主計總處 消費者物價基本分類指數 年資料，民國110年=100）。不放任何「某年某物的實際售價」，只用指數換算。
   上半部純函式（Node 測試 test/timemachine.test.js 共用）。 */
(function (root) {
  'use strict';
  // 每樣東西用哪一個 CPI 基本分類換算（s＝cpi-tw.json series 的鍵）
  const ITEMS = [
    { k: 'noodle', e: '🍜', n: '一碗陽春麵', w: '陽春麵', s: '17.外食費', sn: '外食費' },
    { k: 'egg', e: '🥚', n: '一盒雞蛋', w: '雞蛋', s: '4.蛋類', sn: '蛋類' },
    { k: 'milk', e: '🥛', n: '一瓶牛奶', w: '牛奶', s: '11.乳類', sn: '乳類' },
    { k: 'bus', e: '🚌', n: '一張公車票', w: '公車票', s: '(1)運輸費', sn: '運輸費（車資）' },
    { k: 'book', e: '📚', n: '一本故事書', w: '故事書', s: '(1)書報期刊', sn: '書報期刊' },
    { k: 'hair', e: '💇', n: '剪一次頭髮', w: '剪頭髮', s: '5.理容服務費', sn: '理容服務費' }
  ];
  const idx = (D, s, y) => D.series[s][D.years.indexOf(y)];
  // 「from 年 100 元能買的，to 年要多少元」（四捨五入到整數元）
  const eq = (D, s, from, to) => Math.round(100 * idx(D, s, to) / idx(D, s, from));
  // 爸爸 y 年的 100 元，現在（最新一年）能買幾碗；你現在的 100 元能買幾碗。price＝現在一碗幾元
  function bowls(D, y, price) {
    const now = D.years[D.years.length - 1], v = eq(D, '17.外食費', y, now);
    return { v, dad: Math.floor(v / price), me: Math.floor(100 / price) };
  }
  // 3 題小測驗（數字從資料算，不寫死）
  function quiz(D) {
    const y0 = D.years[0], y1 = D.years[D.years.length - 1], v = eq(D, '17.外食費', y0, y1), rev = eq(D, '17.外食費', y1, y0);
    const three = ITEMS.filter(it => ['egg', 'bus', 'book'].includes(it.k)), vs = three.map(it => eq(D, it.s, y0, y1));
    return [
      { id: 'tm-1', d: 1, type: 'mc', q: '東西越來越貴的時候，同樣的 100 元能買到的東西會怎樣？', opts: ['越來越多', '越來越少', '一樣多'], a: 1, why: '東西變貴了，100 元能換到的東西就變少。這就叫「通貨膨脹」。' },
      { id: 'tm-2', d: 2, type: 'mc', q: '用物價指數換算：' + y0 + ' 年 100 元能買的陽春麵，' + y1 + ' 年大約要多少元？', opts: ['大約 ' + v + ' 元', '大約 100 元', '大約 ' + rev + ' 元', '大約 ' + (v + 100) + ' 元'], a: 0, why: '外食費指數從 ' + idx(D, '17.外食費', y0) + ' 變成 ' + idx(D, '17.外食費', y1) + '，以前 100 元能買的，現在要 ' + v + ' 元。' },
      { id: 'tm-3', d: 3, type: 'mc', q: '從 ' + y0 + ' 年到 ' + y1 + ' 年，下面哪一樣「以前 100 元能買的，現在要」最多錢？', opts: three.map(it => it.e + ' ' + it.w), a: vs.indexOf(Math.max(...vs)), why: three.map((it, i) => it.w + '要 ' + vs[i] + ' 元').join('，') + '。每樣東西漲得不一樣多。' }
    ];
  }
  const core = { ITEMS, idx, eq, bowls, quiz };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof document === 'undefined') return;

  // ---------- 瀏覽器 ----------
  const $ = id => document.getElementById(id), esc = root.QuizKit.esc;
  function start(D) {
    root.QuizKit.css();
    const Y0 = D.years[0], Y1 = D.years[D.years.length - 1];
    let it = ITEMS[0], y = Y0, price = 50;
    $('tm-items').innerHTML = ITEMS.map((x, i) => '<button type="button" class="tm-it" data-i="' + i + '" aria-pressed="' + (i === 0) + '"><span>' + x.e + '</span>' + x.n + '</button>').join('');
    $('tm-items').onclick = ev => { const b = ev.target.closest('[data-i]'); if (!b) return; it = ITEMS[+b.dataset.i]; $('tm-items').querySelectorAll('[data-i]').forEach(c => c.setAttribute('aria-pressed', String(c === b))); draw(); };
    const yr = $('tm-year'); yr.min = Y0; yr.max = Y1; yr.value = y;
    yr.oninput = () => { y = +yr.value; draw(); };
    const step = d => { y = Math.min(Y1, Math.max(Y0, y + d)); yr.value = y; draw(); };
    $('tm-prev').onclick = () => step(-1); $('tm-next').onclick = () => step(1);
    $('tm-pm').onclick = () => { price = Math.max(10, price - 5); drawBowl(shown); };
    $('tm-pp').onclick = () => { price = Math.min(200, price + 5); drawBowl(shown); };
    $('tm-show').onclick = () => drawBowl(true);
    let shown = false;
    function draw() {
      const v = eq(D, it.s, y, Y1);
      $('tm-y').textContent = y + ' 年（民國 ' + (y - 1911) + ' 年）';
      $('tm-say').innerHTML = esc(y) + ' 年 100 元能買的' + esc(it.w) + '，' + Y1 + ' 年要 <b class="tm-big">' + v + '</b> 元';
      const mx = Math.max(100, v);
      $('tm-bar0').style.width = (100 / mx * 100) + '%'; $('tm-bar1').style.width = (v / mx * 100) + '%';
      $('tm-l0').textContent = y + ' 年：100 元'; $('tm-l1').textContent = Y1 + ' 年：' + v + ' 元';
      $('tm-idx').textContent = '用物價指數換算：' + it.sn + '指數 ' + y + ' 年是 ' + idx(D, it.s, y) + '，' + Y1 + ' 年是 ' + idx(D, it.s, Y1) + '（' + D.base + '）。';
      $('tm-dad-y').textContent = y;
      drawBowl(shown);
    }
    function drawBowl(show) {
      shown = show;
      $('tm-price').textContent = price;
      const r = bowls(D, y, price), bowl = n => n > 30 ? '🍜 × ' + n : '🍜'.repeat(n) || '（一碗都買不到）';
      $('tm-ans').hidden = !show;
      if (show) $('tm-ans').innerHTML = '<p>👨 爸爸 ' + y + ' 年的 100 元，等於現在的 <b>' + r.v + '</b> 元 → 現在能買 <b>' + r.dad + '</b> 碗<br><span class="tm-bowls">' + bowl(r.dad) + '</span></p>' +
        '<p>🧒 你現在手上的 100 元 → 只能買 <b>' + r.me + '</b> 碗<br><span class="tm-bowls">' + bowl(r.me) + '</span></p>' +
        '<p class="muted">一碗 ' + price + ' 元是先假設的，可以問問爸媽附近的麵店，用 ＋／－ 改成真的價錢。' + r.v + ' 元是用外食費指數換算的。</p>';
    }
    draw();

    // 小測驗：一題一題作答，答完馬上看解析
    const qs = quiz(D).map(q => root.QuizKit.prep(q));
    function drawQuiz() {
      $('tm-quiz').innerHTML = qs.map((st, i) => '<div class="tm-q" data-q="' + i + '"><p class="q-text">' + (i + 1) + '. ' + esc(st.q.q) + ' <span class="tm-d">' + '★'.repeat(st.q.d) + '☆'.repeat(3 - st.q.d) + '</span></p>' + root.QuizKit.body(st) +
        (st.done ? '<div class="fb ' + (st.right ? 'ok' : 'no') + '"><b>' + (st.right ? '✓ 答對了！' : '✗ 答案是「' + esc(root.QuizKit.answerText(st.q)) + '」') + '</b><br>' + esc(st.q.why) + '</div>' : '') + '</div>').join('') +
        (qs.every(s => s.done) ? '<p class="tm-score">答對 ' + qs.filter(s => s.right).length + ' / 3 題 ' + (qs.every(s => s.right) ? '🏅' : '') + '</p>' : '');
    }
    $('tm-quiz').onclick = ev => { const b = ev.target.closest('[data-qk]'), w = b && b.closest('[data-q]'); if (!w) return; const r = root.QuizKit.act(qs[+w.dataset.q], b.dataset.qk, b.dataset.v); if (r.result != null || r.render) drawQuiz(); };
    drawQuiz();

    $('tm-src').innerHTML = '資料來源：' + esc(D.publisher) + '〈' + esc(D.title) + '〉，' + Y0 + '–' + Y1 + ' 年（民國 ' + (Y0 - 1911) + '–' + (Y1 - 1911) + ' 年），指數基期 ' + esc(D.base) + '，' + esc(D.fetched) + ' 抓取。<br><a href="' + esc(D.source_url) + '" target="_blank" rel="noopener">' + esc(D.database) + '（' + esc(D.source_url) + '）</a><br>' +
      '頁面上的錢數都是「用物價指數換算」的，不是當年真的標價；每樣東西用最接近的分類指數：' + ITEMS.map(x => x.w + '→' + x.sn).join('、') + '。';
  }
  root.TimeMachine = Object.assign({
    load() {
      fetch('data/cpi-tw.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(start)
        .catch(() => { $('tm-main').innerHTML = '<div class="card"><p>物價資料讀不到，請重新整理再試一次。</p></div>'; });
    }
  }, core);
})(typeof window !== 'undefined' ? window : globalThis);
