/* grading/app.js — 📸 拍照批改畫面（規格 §2 流程、§7 結果、§9 家長同意）。後端只透過 GradingAPI（api.js）。
   本機資料：kids_pg_jobs（未完成工作，只有 id）、kids_pg_results（結果 JSON，30 份／300 KB），都不進同步；模擬後端時 key 多加 _mock，不跟真的混。
   相機原圖：送出成功後存 IndexedDB kids_pg_photos（§3 ①，只在這台），給「放大再看」裁切（§6-4）和 resend_wait 重送（§17-3）用；
   工作完成／失敗就刪，進頁時清掉超過 3 天的。不寫 localStorage。AI 回的字一律 textContent。 */
(function () {
  'use strict';
  const C = window.PGCore, A = window.GradingAPI, PIN = window.KSParentPin;
  let K_JOBS = 'kids_pg_jobs', K_RES = 'kids_pg_results';   // boot() 依模式定
  const K_BUY = 'kids_pg_buy', BUY_RETRY_MS = 5000;          // 加購付款前記下的加購點數（回來確認入點用，1 小時內有效）
  // 綠界付完加購會帶 ?paid=1 回這頁（kids-member ClientBackURL）：開頁就確認入點；參數拿掉，重新整理不會再觸發
  const PAID_BACK = new URLSearchParams(location.search).get('paid') === '1';
  if (PAID_BACK) { const u = new URL(location.href); u.searchParams.delete('paid'); history.replaceState(history.state, '', u.href); }
  const $ = id => document.getElementById(id);
  function h(tag, at, ...kids) {
    const e = document.createElement(tag);
    for (const k in at || {}) { const v = at[k]; if (v == null || v === false) continue; if (k === 'class') e.className = v; else if (k.startsWith('on')) e[k] = v; else e.setAttribute(k, v === true ? '' : v); }
    kids.flat(9).forEach(c => { if (c != null && c !== false) e.append(c.nodeType ? c : String(c)); });
    return e;
  }
  const LS = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  };
  const errText = e => C.errText(e && e.code);
  const say = (t, cls) => { const m = $('msg'); m.textContent = t || ''; m.className = 'msg ' + (cls || ''); };
  const when = t => { const d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  const SUBJ = { math: '數學', chinese: '國語', english: '英文', science: '自然', social: '社會', other: '其他' };
  const WHY = { blurry: '字跡模糊', cut_off: '照片切到了', handwriting: '字跡不好辨認', not_ai_gradable: 'AI 判不準（寫字、作文這類）', ambiguous_question: '題目可以有兩種解讀', no_answer_key: '沒辦法確定標準答案', none: '' };

  const S = { quota: null, pages: [], answer: null, subject: 'math', busy: false, status: {}, unlocked: false, view: null };
  // ---------- 相機原圖：IndexedDB kids_pg_photos，key＝client_page_id → {file, ans, w, h, at}（w/h＝送出的縮圖尺寸，裁切換算用） ----------
  // 打不開（私密瀏覽等）就當沒有：放大再看送空的（那幾格標黃）、resend_wait 等後端 3 天後全退
  const PH = (() => {
    const ST = 'p', TTL = 3 * 86400000; let dbp = null;
    const open = () => dbp || (dbp = new Promise((res, rej) => {
      const r = indexedDB.open('kids_pg_photos', 1);
      r.onupgradeneeded = () => r.result.createObjectStore(ST); r.onsuccess = () => res(r.result); r.onerror = () => { dbp = null; rej(r.error); };
    }));
    const tx = (rw, fn) => open().then(db => new Promise((res, rej) => {
      const t = db.transaction(ST, rw ? 'readwrite' : 'readonly'), q = fn(t.objectStore(ST));
      t.oncomplete = () => res(q && q.result); t.onerror = t.onabort = () => rej(t.error);
    }));
    return {
      TTL,
      put: (id, v) => tx(true, s => s.put(Object.assign({ at: Date.now() }, v), id)).catch(() => { }),
      get: id => tx(false, s => s.get(id)).then(v => v || null, () => null),
      del: id => tx(true, s => s.delete(id)).catch(() => { }),
      keys: () => tx(false, s => s.getAllKeys()).catch(() => []),
      sweep: now => tx(true, s => { const c = s.openCursor(); c.onsuccess = () => { const k = c.result; if (!k) return; if (!((now || Date.now()) - k.value.at < TTL)) k.delete(); k.continue(); }; }).catch(() => { })
    };
  })();

  // ---------- 縮圖（§3 ②：長邊約 2,000px JPEG） ----------
  function loadImg(blob) {
    return new Promise((res, rej) => { const u = URL.createObjectURL(blob), i = new Image(); i.onload = () => res({ img: i, url: u }); i.onerror = () => { URL.revokeObjectURL(u); rej(Object.assign(new Error('photo_bad_image'), { code: 'photo_bad_image' })); }; i.src = u; });
  }
  const toBlob = (cv, q) => new Promise(r => cv.toBlob(r, 'image/jpeg', q));
  async function shrink(file) {
    const { img, url } = await loadImg(file); URL.revokeObjectURL(url);
    const cv = document.createElement('canvas');
    const r = await C.compress(img.naturalWidth, img.naturalHeight, async (w, hh, q) => { cv.width = w; cv.height = hh; const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, hh); g.drawImage(img, 0, 0, w, hh); return toBlob(cv, q); });
    cv.width = cv.height = 0;
    return Object.assign(r, { srcW: img.naturalWidth, srcH: img.naturalHeight });
  }
  const b64 = blob => new Promise((res, rej) => { const f = new FileReader(); f.onload = () => res(String(f.result).split(',')[1] || ''); f.onerror = rej; f.readAsDataURL(blob); });
  const cpid = () => 'cp' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  async function addPhoto(file, kind) {
    if (!file) return;
    if (kind === 'page' && S.pages.length >= C.IMG.maxPages) return say('一次最多 10 頁，先送出這幾頁吧', 'no');
    say('照片處理中…');
    try {
      const r = await shrink(file), p = { id: cpid(), file, blob: r.blob, w: r.w, h: r.h, url: URL.createObjectURL(r.blob), err: '' };
      if (kind === 'answer') { if (S.answer) URL.revokeObjectURL(S.answer.url); S.answer = p; } else S.pages.push(p);
      say(''); renderHome();
    } catch (e) { say(errText(e), 'no'); }
  }

  // ---------- 畫面：家長同意（§9-1） ----------
  function showConsent() {
    show('v-consent');
    const ck = $('cs-ck'), go = $('cs-go');
    ck.onchange = () => { go.disabled = !ck.checked; };
    go.onclick = () => { go.disabled = true; A.consent().then(() => boot(), e => { go.disabled = false; if (!showStop(e)) say(errText(e), 'no'); }); };
  }
  function show(id) { ['v-consent', 'v-home', 'v-result', 'v-stop'].forEach(v => { $(v).hidden = v !== id; }); S.view = id; window.scrollTo(0, 0); }
  // 整個功能現在不能用（後端關著、沒設好、不是付費會員、還沒開放）→ 整張說明卡；回 true＝已處理
  function showStop(e) {
    const code = e && e.code || e; if (!C.STOP.includes(code)) return false;
    $('stop-tx').textContent = C.errText(code); $('v-stop').setAttribute('data-code', code); say(''); show('v-stop'); return true;
  }

  // ---------- 畫面：首頁（點數卡、拍照、確認、工作清單） ----------
  function renderQuota() {
    const q = S.quota, el = $('quota'); el.textContent = '';
    el.append(h('h2', null, '🎟️ 批改點數'));
    if (!q) return el.append(h('p', { class: 'muted' }, '讀取中…'));
    el.append(h('div', { class: 'pts' },
      h('div', null, '本月內含 剩', h('b', null, q.monthly_left, ' 點'), h('small', { class: 'muted' }, '每月 60 點，下個月重新給、不累積')),
      h('div', { class: 'pk' }, '加購 剩', h('b', null, q.pack_left, ' 點'), h('small', { class: 'muted' }, '不會過期'))));
    el.append(h('p', { class: 'muted' }, '簡單頁（是非、選擇、填空）', q.cost.simple, ' 點；看圖頁（作圖、幾何、圖表）', q.cost.visual, ' 點；答案頁不扣點。'));
    if (q.paid === false) return;   // 加購限付費會員（§17-6）
    if (q.shop_open === false) return el.append(h('p', { class: 'muted', id: 'shop-soon' }, '➕ 加購點數：即將開放'));
    const box = h('div', { class: 'row', hidden: true, id: 'shop' });
    Object.keys(q.packs || {}).forEach(pt => box.append(h('button', { type: 'button', class: 'btn', 'data-pack': pt, onclick: () => buy(pt) }, pt + ' 點 NT$' + q.packs[pt])));
    el.append(h('p', null, h('button', { type: 'button', class: 'btn', id: 'shop-open', onclick: () => { box.hidden = !box.hidden; } }, '➕ 加購點數')), box, h('p',{ class: 'muted' }, '付款後點數會自動加進「加購」，有時會晚幾秒；回到這頁會自動確認。'));
  }
  // 真的加購：記下買之前的加購點數，整頁換到綠界；回來後 checkBuy 重問 photoQuota 確認入點
  function buy(pt) {
    if (A.mode() === 'mock') return A.buyPack(pt).then(() => { say('預覽版：模擬加購 ' + pt + ' 點（沒有真的付款）', 'ok'); return refreshQuota(); }, e => say(errText(e), 'no'));
    LS.set(K_BUY, { before: S.quota ? S.quota.pack_left : 0, pack: pt, at: Date.now() });
    say('正在前往付款頁…');
    A.buyPack(pt).catch(e => { try { localStorage.removeItem(K_BUY); } catch (x) { } say(errText(e), 'no'); });
  }
  function checkBuy(q, n) {
    const b = LS.get(K_BUY, null); n = n || 0;
    if (!b || !q) return;
    const done = q.pack_left > b.before;
    if (done || n >= 6 || Date.now() - b.at > 3600000) { try { localStorage.removeItem(K_BUY); } catch (x) { } }
    if (done) return say('加購的點數已經入帳：加購 剩 ' + q.pack_left + ' 點', 'ok');
    if (Date.now() - b.at > 3600000) return;
    if (n >= 6) return say('還沒看到加購的點數：入帳有時會晚一點，請過幾分鐘再打開這頁；付了款一直沒入帳請聯絡我們。', 'no');
    say('正在確認加購的點數（付款完成後可能晚幾秒才入帳）…');
    setTimeout(() => refreshQuota().then(q2 => checkBuy(q2, n + 1), () => checkBuy(q, n + 1)), BUY_RETRY_MS);
  }
  function refreshQuota() { return A.quota().then(q => { S.quota = q; if (S.view === 'v-home') { renderQuota(); renderConfirm(); } return q; }); }

  function thumb(p, label, onDel) {
    return h('div', { class: 'th' + (p.err ? ' err' : '') }, h('img', { src: p.url, alt: label }), h('span', null, p.err ? '⚠️ ' + p.err : label),
      h('button', { type: 'button', class: 'x', 'aria-label': '刪掉' + label, onclick: onDel, disabled: S.busy }, '×'));
  }
  function renderThumbs() {
    const t = $('thumbs'); t.textContent = '';
    S.pages.forEach((p, i) => t.append(thumb(p, '第 ' + (i + 1) + ' 頁', () => { URL.revokeObjectURL(p.url); S.pages.splice(i, 1); renderHome(); })));
    if (S.answer) t.append(thumb(S.answer, '📄 答案頁', () => { URL.revokeObjectURL(S.answer.url); S.answer = null; renderHome(); }));
    $('shot-tx').textContent = S.pages.length ? '📷 再拍一張' : '📷 拍作業';
    $('shot').disabled = $('ans').disabled = S.busy;
  }
  function renderConfirm() {
    const el = $('confirm'), q = S.quota, n = S.pages.length; el.textContent = '';
    el.append(h('h2', null, '✅ 確認送出'));
    if (!n) return el.append(h('p', { class: 'muted' }, '先拍作業，這裡會顯示這次最多扣幾點、送出後剩幾點。'));
    if (!q) return;
    const plan = C.planHolds(Math.round(q.total_left * 2), n);
    el.append(h('div', { class: 'sure' },
      h('div', null, h('b', null, '這次 ' + n + ' 頁'), S.answer ? '（＋答案頁 1 張，不扣點）' : ''),
      h('div', null, '最多扣 ', h('b', null, C.pts(plan.maxHp) + ' 點'), '（簡單頁 1 點、看圖頁 2.5 點，AI 改完依實際頁型結算，多扣的會退回）'),
      h('div', null, '送出後剩 ', h('b', null, C.pts(plan.afterHp) + ' 點'), ' 以上'),
      plan.blocked ? h('div', { class: 'warn' }, plan.sendable ? '點數只夠送 ' + plan.sendable + ' 頁：請先加購點數，或刪掉 ' + plan.blocked + ' 頁' : '點數不夠了（每頁至少要 1 點）：請先加購點數') : null,
      h('div', { class: 'row', style: 'margin-top:6px' }, h('label', null, '科目：', h('select', { id: 'subj', onchange: e => { S.subject = e.target.value; } },
        Object.keys(SUBJ).map(k => h('option', { value: k, selected: k === S.subject }, SUBJ[k])))), h('span', { class: 'muted' }, '（AI 也會自己判斷）'))));
    const go = h('button', { type: 'button', class: 'btn primary big wide', disabled: S.busy || !!plan.blocked || !plan.sendable, onclick: submit }, S.busy ? '上傳中…' : '送出批改');
    el.append(go, h('div', { class: 'bar', hidden: !S.busy }, h('div', { id: 'bar' })), h('p', { class: 'muted', id: 'bar-tx' }));
  }
  function renderJobs() {
    const jobs = LS.get(K_JOBS, []), ul = $('jobs'); ul.textContent = '';
    if (!jobs.length) ul.append(h('li', { class: 'muted' }, '目前沒有批改中的作業。'));
    jobs.forEach(j => {
      const st = S.status[j.job_id] || {}, s = st.status || 'queued', long = Date.now() - Math.min(j.created, st.created || Infinity) > C.LONG_MS;
      const txt = s === 'failed' ? '⚠️ 失敗（點數已退）' + (st.error === 'resend_timeout' ? '：超過 3 天沒重新送出' : '')
        : s === 'resend_wait' ? (st.lost ? '⚠️ 要重新送出，但這台 iPad 已經沒有原圖：3 天後自動取消、點數全退' : '🔁 重新送出中（不會重扣點）')
        : s === 'zoom_wait' || (s === 'processing' && st.phase === 'zoom') ? '🔍 放大再看中' : long ? '⏳ 比平常久，完成會自動出現' : '⏳ 批改中';
      ul.append(h('li', { 'data-status': s }, h('span', null, SUBJ[j.subject] || '', ' 第 ' + j.n + ' 頁（' + when(j.created) + ' 送出）'), h('b', null, txt),
        s === 'failed' ? h('button', { type: 'button', class: 'btn sm', onclick: () => { dropJob(j.job_id); PH.del(j.client_page_id); renderJobs(); } }, '移除') : null));
    });
    const res = LS.get(K_RES, []), dl = $('done'); dl.textContent = '';
    if (!res.length) dl.append(h('li', { class: 'muted' }, '還沒有批改結果。'));
    res.slice().reverse().forEach(r => {
      const t = C.summarize(r.data, r.ov).total;
      dl.append(h('li', null, h('span', null, '✅ ', SUBJ[r.data.page.subject] || '', '作業 第 ' + r.n + ' 頁（' + when(r.at) + '）', '　' + t.correct + '／' + t.gradable, t.unclear ? '　🟨 ' + t.unclear : ''),
        h('button', { type: 'button', class: 'btn sm', onclick: () => showResult(r.job_id) }, '看結果')));
    });
  }
  function renderHome() { renderQuota(); renderThumbs(); renderConfirm(); renderJobs(); }
  const dropJob = id => LS.set(K_JOBS, LS.get(K_JOBS, []).filter(j => j.job_id !== id));

  // ---------- 送出（§2 ⑥：每頁一次 POST，以 client_page_id 去重） ----------
  async function submit() {
    if (S.busy || !S.pages.length) return;
    S.busy = true; renderThumbs(); renderConfirm(); say('');
    const ans = S.answer ? await b64(S.answer.blob) : undefined, list = S.pages.slice();
    let sent = 0, stop = null, last = null;
    for (let i = 0; i < list.length && !stop; i++) {
      const p = list[i]; p.err = '';
      $('bar').style.width = Math.round(i / list.length * 100) + '%'; $('bar-tx').textContent = '上傳第 ' + (i + 1) + '／' + list.length + ' 頁…';
      try {
        const r = await A.submit({ client_page_id: p.id, page_b64: await b64(p.blob), answer_b64: ans, subject_hint: S.subject });
        LS.set(K_JOBS, LS.get(K_JOBS, []).filter(j => j.job_id !== r.job_id).concat([{ job_id: r.job_id, client_page_id: p.id, created: Date.now(), n: i + 1, subject: S.subject }]));
        await PH.put(p.id, { file: p.file, ans: S.answer ? S.answer.file : null, w: p.w, h: p.h });
        S.pages.splice(S.pages.indexOf(p), 1); URL.revokeObjectURL(p.url); sent++;
      } catch (e) { p.err = errText(e); last = e; if (['photo_no_points', 'network', 'photo_consent_required', 'photo_busy', 'rate_limited'].concat(C.STOP).includes(e.code)) stop = e; }
    }
    if (!S.pages.length && S.answer) { URL.revokeObjectURL(S.answer.url); S.answer = null; }
    S.busy = false;
    if (showStop(stop)) return;
    if (stop && stop.code === 'photo_consent_required') { showConsent(); return say(errText(stop), 'no'); }   // 拍好的頁還留著，同意後回來再送
    say(sent ? '已送出 ' + sent + ' 頁，通常幾分鐘，最晚約 2 小時。關掉頁面也沒關係，下次打開會接著拿。' + (S.pages.length ? '（還有 ' + S.pages.length + ' 頁沒送出）' : '') : errText(stop || last), sent && !S.pages.length ? 'ok' : 'no');
    renderHome(); refreshQuota(); poll();
  }

  // ---------- 問進度（§2 ⑦） ----------
  let polling = false;
  async function poll() {
    const jobs = LS.get(K_JOBS, []).filter(j => (S.status[j.job_id] || {}).status !== 'failed');
    if (polling || !jobs.length) return;
    polling = true;
    try {
      const r = await A.status(jobs.map(j => j.job_id).slice(0, 20));
      let quotaChanged = false;
      for (const st of r.jobs) {
        S.status[st.job_id] = st;
        const j = jobs.find(x => x.job_id === st.job_id);
        if (st.status === 'done') {
          const v = C.validate(st.result);
          if (!v.data) { S.status[st.job_id] = { status: 'failed' }; continue; }
          LS.set(K_RES, C.keepResults(LS.get(K_RES, []), { job_id: st.job_id, at: Date.now(), n: j.n, settled: st.settled, data: v.data, ov: {} }));
          dropJob(st.job_id); PH.del(j.client_page_id); quotaChanged = true;
          A.ack(st.job_id).catch(() => { });
          say('有一頁批改好了！', 'ok');
        } else if (st.status === 'failed') { PH.del(j.client_page_id); quotaChanged = true; A.ack(st.job_id).catch(() => { }); }
        else if (st.status === 'zoom_wait') await sendZoom(st, j);
        else if (st.status === 'resend_wait') await resend(st, j);
      }
      if (quotaChanged) refreshQuota();
    } catch (e) { if (!showStop(e)) { /* 網路斷了：下一輪再問 */ } }
    polling = false;
    if (S.view === 'v-home') renderJobs();
  }
  // resend_wait（§17-3）：照片已不在後端 → 用 IndexedDB 原圖重縮、同一個 client_page_id 再送一次 photoSubmit（後端認得，不重扣點）
  // 失敗（網路、photo_busy…）就等下一輪再試；原圖不在這台就只能等後端 3 天後自動取消全退
  async function resend(st, j) {
    const ph = await PH.get(j.client_page_id);
    if (!ph) { st.lost = true; return; }
    try {
      const pg = await shrink(ph.file), an = ph.ans ? await shrink(ph.ans) : null;
      const r = await A.submit({ client_page_id: j.client_page_id, page_b64: await b64(pg.blob), answer_b64: an ? await b64(an.blob) : undefined, subject_hint: j.subject });
      S.status[st.job_id] = { status: r.status || 'queued', phase: 'retry', created: st.created };
    } catch (e) { if (showStop(e)) throw e; }
  }
  // 放大再看（§6-4）：從 IndexedDB 的原圖依 box 換算、四周多留 15%、長邊 ≤1,000px；原圖不在了就送空的（跳過放大，那幾格標黃）
  async function sendZoom(st, j) {
    const ph = await PH.get(j.client_page_id), crops = [];
    if (ph) {
      try {
        const { img, url } = await loadImg(ph.file), k = img.naturalWidth / ph.w;
        for (const c of (st.zoom_cells || []).slice(0, 8)) {
          const b = c.box, px = b.w * 0.15, py = b.h * 0.15;
          const x = Math.max(0, (b.x - px) * k), y = Math.max(0, (b.y - py) * k), w = Math.min(img.naturalWidth - x, (b.w + 2 * px) * k), hh = Math.min(img.naturalHeight - y, (b.h + 2 * py) * k);
          const s = Math.min(1, 1000 / Math.max(w, hh)), cv = document.createElement('canvas');
          cv.width = Math.max(1, Math.round(w * s)); cv.height = Math.max(1, Math.round(hh * s));
          cv.getContext('2d').drawImage(img, x, y, w, hh, 0, 0, cv.width, cv.height);
          crops.push({ qid: c.qid, b64: cv.toDataURL('image/jpeg', 0.85).split(',')[1] });
        }
        URL.revokeObjectURL(url);
      } catch (e) { crops.length = 0; }
    }
    await A.zoom(st.job_id, crops);
  }

  // ---------- 結果（§7）：孩子版在上、家長完整報告要家長密碼 ----------
  const ICON = { correct: '✅', wrong: '❌', blank: '⬜', unclear: '🟨' };
  function showResult(jobId) {
    const all = LS.get(K_RES, []), r = all.find(x => x.job_id === jobId); if (!r) return;
    S.unlocked = false; show('v-result'); renderResult(r);
  }
  function saveOv(r) { const all = LS.get(K_RES, []), x = all.find(y => y.job_id === r.job_id); if (x) { x.ov = r.ov; LS.set(K_RES, all); } }
  function renderResult(r) {
    const el = $('v-result'), d = r.data, sum = C.summarize(d, r.ov), T = sum.total; el.textContent = '';
    el.append(h('p', null, h('button', { type: 'button', class: 'btn', onclick: () => { show('v-home'); renderHome(); } }, '← 回拍照批改')));
    // 頁首＋總分樹狀圖
    const head = h('section', { class: 'card' },
      h('div', { class: 'rs-head' }, h('h2', { style: 'margin:0' }, '📄 ' + (SUBJ[d.page.subject] || '') + '作業 第 ' + r.n + ' 頁'), h('span', { class: 'ai-tag' }, 'AI 批改・請家長確認'),
        h('span', { class: 'score' }, T.correct + '／' + T.gradable + ' ✅'), T.unclear ? h('span', { class: 'yl', style: 'padding:2px 10px' }, '⚠️ ' + T.unclear + ' 格看不清楚') : null),
      d.injection_suspected ? h('p', { class: 'inj' }, '這頁上有像在下指令的文字，AI 已忽略，請家長留意結果') : null,
      h('ul', { class: 'tree' }, sum.sections.map(s => h('li', null, h('div', { class: 'sec' }, s.label, '　', s.correct + '／' + s.gradable, s.correct === s.items.length ? ' ✅' : ''),
        h('div', { class: 'chips' }, s.items.map(x => h('span', { class: 'chip ' + x.st, title: x.it.qid }, x.it.qid.replace(/^.*-/, ''), ' ', ICON[x.st], x.st === 'unclear' ? '看不清楚' : '')))))));
    // 孩子版：你寫＋提示，不給答案
    const fix = sum.sections.flatMap(s => s.items).filter(x => x.st !== 'correct');
    const kid = h('section', { class: 'card' }, h('h2', null, '✏️ 再看一次'),
      fix.length ? h('ul', { class: 'kid-list' }, fix.map(x => h('li', { class: x.st === 'unclear' ? 'yl' : '' }, h('b', null, x.it.qid, '　'),
        x.st === 'unclear' ? '🟨 這題請爸爸媽媽幫你看' : ['你寫：', x.it.student_answer || '（空白）', '　💡 ', x.it.kid_message || '再算一次看看']))) : h('p', null, '全部都對，太棒了！🎉'));
    el.append(head, kid, parentBox(r, sum));
  }
  function parentBox(r, sum) {
    const box = h('section', { class: 'card', id: 'parent' }, h('h2', null, '🔒 家長完整報告'));
    if (!S.unlocked) {
      if (PIN && PIN.isSet()) {
        const inp = h('input', { type: 'password', inputmode: 'numeric', pattern: '[0-9]*', maxlength: '6', autocomplete: 'off', class: 'pin-in', id: 'pg-pin', 'aria-label': '家長密碼' });
        const go = () => { if (PIN.verify(inp.value.trim())) { S.unlocked = true; renderResult(r); } else { inp.value = ''; say('家長密碼不對', 'no'); } };
        inp.onkeydown = e => { if (e.key === 'Enter') go(); };
        box.append(h('p', null, '錯題的正確答案、錯誤規律和看不清楚的格子在這裡，要輸入家長密碼。'), h('div', { class: 'row' }, inp, h('button', { type: 'button', class: 'btn primary', onclick: go }, '打開')));
      } else {
        box.append(h('p', null, '還沒設定家長密碼。先設定一組（4–6 位數字），全站共用。'));
        const wrap = h('div'); wrap.innerHTML = PIN ? PIN.cardHtml() : '';   // 站上自己的 HTML（parent-pin.js），不含 AI 文字
        box.append(wrap); setTimeout(() => PIN && PIN.bindCard(() => renderResult(r)));
      }
      return box;
    }
    const d = r.data, items = sum.sections.flatMap(s => s.items), wrong = items.filter(x => x.it.status === 'wrong' || x.it.status === 'blank'), unclear = items.filter(x => x.it.status === 'unclear');
    const canBank = d.page.subject === 'math', picked = new Set();
    box.append(h('p', { class: 'muted' }, '頁型：', d.page.page_type === 'visual' ? '看圖頁' : '簡單頁', '（', d.page.page_type_reason, '）；這頁扣 ', r.settled, ' 點。', d.page.answer_source === 'answer_page' ? '對照家長拍的答案頁。' : 'AI 自己解題。'));
    box.append(h('h3', null, '❌ 錯題表'), wrong.length ? h('table', { class: 'tb' },
      h('tr', null, ['題號', '題目', '他寫', '正確', '給孩子的說法', canBank ? '送錯題庫' : null].filter(Boolean).map(t => h('th', null, t))),
      wrong.map(x => h('tr', null, h('td', null, x.it.qid), h('td', null, x.it.question), h('td', null, x.it.student_answer || '（空白）'), h('td', null, x.it.correct_answer), h('td', null, x.it.kid_message),
        canBank && x.it.status === 'wrong' ? h('td', null, h('label', { class: 'ck' }, h('input', { type: 'checkbox', 'aria-label': '送進錯題庫 ' + x.it.qid, onchange: e => { e.target.checked ? picked.add(x.key) : picked.delete(x.key); } }))) : canBank ? h('td') : null)))
      : h('p', null, '沒有錯題。'));
    box.append(h('h3', null, '🔎 值得注意'), d.patterns.length ? h('ul', null, d.patterns.map(t => h('li', null, t))) : h('p', { class: 'muted' }, '沒有特別的錯誤規律。'));
    box.append(h('h3', null, '💡 小提醒（不扣分）'), d.reminders.length ? h('ul', null, d.reminders.map(t => h('li', null, t))) : h('p', { class: 'muted' }, '沒有。'));
    box.append(h('h3', null, '🟨 看不清楚（請家長確認）'), unclear.length ? h('div', null, unclear.map(x => {
      const set = v => { r.ov = Object.assign({}, r.ov); if (r.ov[x.key] === v) delete r.ov[x.key]; else r.ov[x.key] = v; saveOv(r); renderResult(r); };
      return h('div', { class: 'yl' }, h('b', null, x.it.qid), '　', x.it.question, '　', WHY[x.it.unclear_reason] ? '（' + WHY[x.it.unclear_reason] + '）' : '',
        h('div', { class: 'row', style: 'margin-top:6px' }, h('button', { type: 'button', class: 'btn sm' + (r.ov[x.key] === 'correct' ? ' on' : ''), onclick: () => set('correct') }, '家長：判對'),
          h('button', { type: 'button', class: 'btn sm' + (r.ov[x.key] === 'wrong' ? ' on' : ''), onclick: () => set('wrong') }, '判錯')));
    })) : h('p', { class: 'muted' }, '沒有。'));
    if (canBank && wrong.some(x => x.it.status === 'wrong')) {
      const out = h('div');
      box.append(h('h3', null, '📕 錯題庫'), h('p', { class: 'muted' }, '勾選上面的錯題，再按產生。預覽版只產生資料，還不會寫進錯題庫。'),
        h('button', { type: 'button', class: 'btn', onclick: () => {
          const list = C.mistakesFrom(r.job_id, d, [...picked]); window.__pgMistakes = list; out.textContent = '';
          out.append(h('p', { class: 'msg ok' }, list.length ? '已產生 ' + list.length + ' 筆錯題資料（預覽版不寫入）' : '還沒勾選錯題'), list.length ? h('pre', { class: 'mk' }, JSON.stringify(list, null, 1)) : null);
        } }, '產生錯題資料'), out);
    }
    return box;
  }

  // ---------- 預覽控制（只有模擬後端） ----------
  function sampleFile() {   // 假作業照片：4032×3024，畫格線＋紙張雜訊，讓壓縮有東西可壓
    const cv = document.createElement('canvas'); cv.width = 4032; cv.height = 3024; const g = cv.getContext('2d');
    g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, 4032, 3024);
    const im = g.getImageData(0, 0, 4032, 3024), px = im.data; for (let i = 0; i < px.length; i += 4) { const n = (Math.random() - 0.5) * 24; px[i] += n; px[i + 1] += n; px[i + 2] += n; }
    g.putImageData(im, 0, 0);
    g.fillStyle = '#263445'; g.font = 'bold 120px sans-serif'; g.fillText('數學作業（範例）', 300, 260);
    g.font = '90px sans-serif'; ['一、38×7＝266', '　　56×9＝484', '二、2 公尺＝200 公分', '三、繩子剩 2.3 cm'].forEach((t, i) => g.fillText(t, 300, 600 + i * 420));
    g.strokeStyle = '#c9b892'; g.lineWidth = 6; for (let y = 700; y < 3000; y += 210) { g.beginPath(); g.moveTo(240, y); g.lineTo(3800, y); g.stroke(); }
    return new Promise(r => cv.toBlob(b => r(new File([b], 'sample.jpg', { type: 'image/jpeg' })), 'image/jpeg', 0.95));
  }
  function bindDev() {
    $('dev').hidden = false;
    const sc = $('dv-sc'); sc.value = A.mock.get().scenario || 'normal'; sc.onchange = () => A.mock.set({ scenario: sc.value });
    $('dv-shop').onclick = () => { A.mock.set({ shop: A.mock.get().shop === false }); refreshQuota(); };
    const fe = $('dv-err'); fe.value = A.mock.get().force || ''; fe.onchange = () => { A.mock.set({ force: fe.value }); location.reload(); };
    $('dv-sample').onclick = () => sampleFile().then(f => addPhoto(f, 'page'));
    const setPts = (m, p) => () => { A.mock.set({ monthHp: m, packHp: p }); refreshQuota(); };
    $('dv-low').onclick = setPts(1, 0); $('dv-mid').onclick = setPts(6, 0); $('dv-full').onclick = setPts(120, 0);
    $('dv-reset').onclick = () => { A.mock.reset(); try { localStorage.removeItem(K_JOBS); localStorage.removeItem(K_RES); } catch (e) { } location.reload(); };
  }

  // ---------- 開始 ----------
  function boot() {
    A.quota().then(q => {
      S.quota = q;
      if (!q.paid) return showStop('photo_not_paid');
      if (!q.open) return showStop('photo_closed');
      if (!q.consent) return showConsent();
      show('v-home'); renderHome(); poll();
      // 付款前的記號不在（例如換了瀏覽器）就比不出有沒有入帳，直接講現在加購剩幾點
      if (PAID_BACK && !LS.get(K_BUY, null)) say('付款完成：加購的點數會自動入帳，有時會晚幾秒；目前加購 剩 ' + q.pack_left + ' 點。', 'ok');
      checkBuy(q);
    }, e => { if (!showStop(e)) say(errText(e), 'no'); });
  }
  window.addEventListener('pageshow', e => { if (e.persisted && S.quota) refreshQuota().then(checkBuy, () => { }); });   // 從綠界按「上一頁」回來（bfcache）
  $('shot').onchange = e => { const f = e.target.files[0]; e.target.value = ''; addPhoto(f, 'page'); };
  $('ans').onchange = e => { const f = e.target.files[0]; e.target.value = ''; addPhoto(f, 'answer'); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) poll(); });
  const started = A.init().then(m => {
    const mock = m === 'mock';
    if (mock) { K_JOBS += '_mock'; K_RES += '_mock'; bindDev(); } else $('pv').hidden = true;   // 預覽橫幅與預覽控制只在模擬時出現
    setInterval(() => { if (!document.hidden) poll(); }, mock ? 2000 : 30000);   // 真後端照 §2 每 30 秒問一次
    return PH.sweep().then(boot);
  });
  window.PGApp = { addPhoto, showResult, poll, shrink, PH, started, keys: () => ({ K_JOBS, K_RES }) };   // 測試用
})();
