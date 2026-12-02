/* grading/core.js — 📸 拍照批改的純函式（規格 kids-member/docs/PHOTO_GRADING_SPEC.md）。瀏覽器與 Node（test/grading.test.js）共用。
   - 點數一律用半點整數 hp（1 點＝2 hp，§4-1）：簡單頁 2、看圖頁 5；顯示時才除以 2。
   - 縮圖：長邊約 2,000px JPEG；單張 base64 ≤3.5 MB、長邊 ≤2,576、短邊 ≥600（§3、§10）。
   - 結果 JSON 照 §6-3 schema 再驗一次：不合格的欄位清空、該題改 unclear（§6-3 末段）。 */
(function (root) {
  'use strict';
  const HP = { simple: 2, visual: 5 };            // 真後端以 photoQuota.cost 為準（Script Properties），這裡只給模擬後端與預估用
  const IMG = { target: 2000, longMax: 2576, shortMin: 600, maxB64: 3.5 * 1024 * 1024, maxPages: 10 };
  const LONG_MS = 2 * 3600 * 1000;                 // 超過 2 小時顯示「比平常久」（§6-5、D8）
  const KEEP = { results: 30, bytes: 300 * 1024 }; // kids_pg_results：最多 30 份、≤300 KB，超過刪最舊（§7）

  const pts = hp => { const n = Math.max(0, hp | 0); return (n >> 1) + (n & 1 ? '.5' : ''); };   // 5 → "2.5"
  const b64Len = bytes => 4 * Math.ceil(bytes / 3);

  // ---- 縮圖 ----
  function fitSize(w, h) {
    const long = Math.max(w, h), s = long > IMG.target ? IMG.target / long : 1;
    return { w: Math.round(w * s), h: Math.round(h * s) };
  }
  // encode(w, h, q) → Promise<Blob 或 {size}>；先降畫質、再每次縮 15%，直到 base64 ≤3.5 MB；短邊 <600 → photo_bad_image
  async function compress(srcW, srcH, encode) {
    let { w, h } = fitSize(srcW, srcH);
    while (Math.min(w, h) >= IMG.shortMin) {
      for (const q of [0.85, 0.75, 0.65, 0.55]) {
        const blob = await encode(w, h, q);
        if (b64Len(blob.size) <= IMG.maxB64) return { blob, w, h, q };
      }
      w = Math.round(w * 0.85); h = Math.round(h * 0.85);
    }
    const e = new Error('photo_bad_image'); e.code = 'photo_bad_image'; throw e;
  }
  // 從 JPEG 的 SOF 區段讀寬高（§10 格式檢查；真後端 GAS 也要做同一件事）。不是 JPEG 回 null
  function jpegSize(u8) {
    if (u8[0] !== 0xFF || u8[1] !== 0xD8) return null;
    for (let i = 2; i + 9 < u8.length;) {
      if (u8[i] !== 0xFF) return null;
      const m = u8[i + 1], len = (u8[i + 2] << 8) | u8[i + 3];
      if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return { h: (u8[i + 5] << 8) | u8[i + 6], w: (u8[i + 7] << 8) | u8[i + 8] };
      i += 2 + len;
    }
    return null;
  }
  const imageOk = (w, h, b64len) => Math.max(w, h) <= IMG.longMax && Math.min(w, h) >= IMG.shortMin && b64len <= IMG.maxB64;

  // ---- 點數（§4-3）----
  // 上傳前預估：每頁預扣 min(5, 剩餘)；剩不到 2 hp（1 點）那頁就送不出去
  function planHolds(leftHp, n) {
    const holds = []; let left = leftHp;
    for (let i = 0; i < n && left >= HP.simple; i++) { const h = Math.min(HP.visual, left); holds.push(h); left -= h; }
    return { holds, maxHp: leftHp - left, afterHp: left, sendable: holds.length, blocked: n - holds.length };
  }
  // 預扣：先扣本月內含、再扣加購；回 {m, p}（各扣了幾 hp）或 null（點數不足）
  function hold(acct) {
    const total = acct.month + acct.pack; if (total < HP.simple) return null;
    const h = Math.min(HP.visual, total), m = Math.min(h, acct.month);
    return { m, p: h - m };
  }
  // 結算：依 AI 判的頁型收 2 或 5 hp；預扣不夠的部分站方吸收（D15）；多扣的先退回加購（讓內含先用掉）
  function settle(held, pageType) {
    const tot = held.m + held.p, cost = Math.min(HP[pageType] || HP.visual, tot), back = tot - cost, rp = Math.min(back, held.p);
    return { settled: cost, refund: { m: back - rp, p: rp } };
  }

  // ---- §6-3 schema 驗證 ----
  const E = {
    subject: ['math', 'chinese', 'english', 'science', 'social', 'other'], page_type: ['simple', 'visual'], answer_source: ['ai_solved', 'answer_page', 'mixed'],
    status: ['correct', 'wrong', 'blank', 'unclear'], error_type: ['none', 'calc', 'copy', 'unit', 'step_missing', 'concept', 'misread', 'blank', 'other'],
    confidence: ['high', 'medium', 'low'], unclear_reason: ['none', 'blurry', 'cut_off', 'handwriting', 'not_ai_gradable', 'ambiguous_question', 'no_answer_key']
  };
  const LEN = { page_type_reason: 80, sid: 8, label: 30, qid: 12, question: 60, student_answer: 40, correct_answer: 40, kid_message: 60 };
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const isInt = v => Number.isInteger(v);
  // 回 {ok, errors, data}：ok＝原樣完全合格；data＝清理後可顯示的版本（結構壞到不能用時為 null）
  function validate(r) {
    const errors = [], bad = m => errors.push(m);
    if (!isObj(r) || !isObj(r.page) || !Array.isArray(r.sections)) return { ok: false, errors: ['structure'], data: null };
    const str = (v, k, where) => { if (typeof v !== 'string') { bad(where + '.' + k + ' type'); return ''; } if (v.length > LEN[k]) { bad(where + '.' + k + ' too long'); return v.slice(0, LEN[k]); } return v; };
    const en = (v, k, where) => { if (E[k].includes(v)) return v; bad(where + '.' + k + ' enum'); return null; };
    const P = r.page, page = {
      subject: en(P.subject, 'subject', 'page') || 'other', page_type: en(P.page_type, 'page_type', 'page') || 'visual',   // 頁型不明 → 照看圖頁算（預扣的就是這個）
      page_type_reason: str(P.page_type_reason, 'page_type_reason', 'page'),
      image_w: isInt(P.image_w) && P.image_w > 0 ? P.image_w : (bad('page.image_w'), 0), image_h: isInt(P.image_h) && P.image_h > 0 ? P.image_h : (bad('page.image_h'), 0),
      readable: P.readable === true || P.readable === false ? P.readable : (bad('page.readable'), false), answer_source: en(P.answer_source, 'answer_source', 'page') || 'ai_solved'
    };
    if (r.sections.length > 12) bad('sections > 12');
    const sections = r.sections.slice(0, 12).filter(s => isObj(s) && Array.isArray(s.items) || (bad('section shape'), false)).map((s, si) => {
      const w = 's' + si; if (s.items.length > 40) bad(w + ' items > 40');
      return {
        sid: str(s.sid, 'sid', w), label: str(s.label, 'label', w),
        items: s.items.slice(0, 40).filter(it => isObj(it) || (bad(w + ' item shape'), false)).map((it, ii) => {
          const q = w + 'q' + ii, n0 = errors.length;
          const x = {
            qid: str(it.qid, 'qid', q), status: en(it.status, 'status', q), question: str(it.question, 'question', q), student_answer: str(it.student_answer, 'student_answer', q),
            correct_answer: str(it.correct_answer, 'correct_answer', q), kid_message: str(it.kid_message, 'kid_message', q),
            error_type: en(it.error_type, 'error_type', q) || 'other', confidence: en(it.confidence, 'confidence', q) || 'low', unclear_reason: en(it.unclear_reason, 'unclear_reason', q) || 'none'
          };
          const b = it.box, boxOk = isObj(b) && ['x', 'y', 'w', 'h'].every(k => isInt(b[k])) && b.x >= 0 && b.y >= 0 && b.w > 0 && b.h > 0 &&
            (!page.image_w || b.x + b.w <= page.image_w) && (!page.image_h || b.y + b.h <= page.image_h);
          if (!boxOk) bad(q + ' box');
          x.box = boxOk ? { x: b.x, y: b.y, w: b.w, h: b.h } : { x: 0, y: 0, w: 0, h: 0 };
          // 題目欄位有問題（不含只是太長被截斷）→ 改成看不清楚交給家長；unclear 一定要有框與原因（§6-2 步驟 4）
          const broken = errors.slice(n0).some(m => !/too long$/.test(m)) || (x.status === 'unclear' && (!boxOk || x.unclear_reason === 'none'));
          if (broken) { x.status = 'unclear'; if (x.unclear_reason === 'none') x.unclear_reason = 'not_ai_gradable'; if (!errors.slice(n0).length) bad(q + ' unclear needs box+reason'); }
          return x;
        })
      };
    });
    const strs = (a, max, n, k) => Array.isArray(a) ? (a.length > max && bad(k + ' > ' + max), a.slice(0, max).filter(s => typeof s === 'string' || (bad(k + ' type'), false)).map(s => s.length > n ? (bad(k + ' too long'), s.slice(0, n)) : s)) : (bad(k), []);
    const data = { page, sections, patterns: strs(r.patterns, 5, 80, 'patterns'), reminders: strs(r.reminders, 8, 80, 'reminders'), injection_suspected: r.injection_suspected === true };
    if (typeof r.injection_suspected !== 'boolean') bad('injection_suspected');
    return { ok: !errors.length, errors, data };
  }

  // ---- 結果畫面用 ----
  const key = (s, it) => s.sid + '/' + it.qid;
  const statusOf = (s, it, ov) => it.status === 'unclear' && ov && ov[key(s, it)] ? ov[key(s, it)] : it.status;   // 家長按了判對／判錯（只改本機，§7）
  // 總分＝答對題數／可判題數；看不清楚的不算進分母，家長按了才算
  function summarize(data, ov) {
    const T = { correct: 0, gradable: 0, wrong: 0, blank: 0, unclear: 0, total: 0 };
    const sections = data.sections.map(s => {
      const S = { sid: s.sid, label: s.label, correct: 0, gradable: 0, items: s.items.map(it => ({ it, st: statusOf(s, it, ov), key: key(s, it) })) };
      S.items.forEach(({ st }) => { T.total++; if (st === 'unclear') T.unclear++; else { S.gradable++; T.gradable++; if (st === 'correct') S.correct++; T[st]++; } });
      return S;
    });
    return { sections, total: T };
  }
  // 錯題 → 錯題庫資料（§8）：第一版只開數學；只拿 AI 判 wrong 的題；id＝ph:<job 短碼 6 碼>:<qid>
  function mistakesFrom(jobId, data, picked, date) {
    if (!data || data.page.subject !== 'math') return [];
    const d = date || new Date(), md = String(d.getMonth() + 1).padStart(2, '0') + '/' + String(d.getDate()).padStart(2, '0'), short = String(jobId).replace(/[^0-9a-z]/gi, '').slice(0, 6);
    const out = [];
    data.sections.forEach(s => s.items.forEach(it => {
      if (it.status !== 'wrong' || (picked && !picked.includes(key(s, it)))) return;
      out.push({ subj: 'math', id: 'ph:' + short + ':' + it.qid, p: { type: 'photo', q: it.question.slice(0, 60), s: it.student_answer.slice(0, 40), a: it.correct_answer.slice(0, 40), b: '拍照批改 ' + md } });
    }));
    return out;
  }
  // 本機結果清單：同 job 取代、超過 30 份或 300 KB 從最舊刪
  const bytes = s => (typeof TextEncoder !== 'undefined' ? new TextEncoder().encode(s).length : unescape(encodeURIComponent(s)).length);
  function keepResults(list, entry) {
    const out = (list || []).filter(x => x && x.job_id !== entry.job_id).concat([entry]);
    while (out.length > 1 && (out.length > KEEP.results || bytes(JSON.stringify(out)) > KEEP.bytes)) out.shift();
    return out;
  }

  // ---- 錯誤碼 → 給家長看的白話（§17-4）。STOP＝整個功能現在不能用：換成整張說明卡，不只一行字 ----
  const ERR = {
    photo_disabled: '拍照批改還在準備中，還沒開放使用。開放後這一頁就能用了。',
    photo_not_configured: '批改服務還在設定中，暫時不能送出照片；這次沒有扣點，請過一陣子再試。',
    photo_not_paid: '拍照批改是付費會員的功能。開通或續訂會員之後就能使用。',
    photo_closed: '拍照批改目前只開放給試用的家庭，正式開放後就能使用。',
    photo_consent_required: '送照片之前，要先請家長看過說明並按「同意」。',
    photo_no_points: '點數不夠了（每頁至少要 1 點）：請先加購點數，或等下個月點數重新給。',
    photo_too_large: '這張照片太大了，請重拍一次（拍整頁就好，不用拉近）。',
    photo_bad_image: '這張照片讀不出來：請用相機拍整頁作業，別太小、別太模糊，再試一次。',
    photo_busy: '現在批改的人太多，這頁沒有扣點；請過幾分鐘再按一次送出。',
    rate_limited: '送太快了，請等一下再送。', network: '網路斷了，連上後再按一次送出（已送出的頁不會重複扣點）。',
    expired: '登入過期了，請重新登入。', revoked: '這次登入已經失效，請重新登入。', bad_credentials: '登入資料不對，請重新登入。',
    bad_request: '資料有問題，請重拍一次。', not_implemented: '加購點數還在準備中。', server_error: '伺服器出了點問題，請稍後再試。'
  };
  const STOP = ['photo_disabled', 'photo_not_configured', 'photo_not_paid', 'photo_closed'];
  const errText = code => ERR[code] || ERR.server_error;

  const API = { ERR, STOP, errText, HP, IMG, LONG_MS, KEEP, E, LEN, pts, b64Len, fitSize, compress, jpegSize, imageOk, planHolds, hold, settle, validate, summarize, mistakesFrom, keepResults, bytes };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.PGCore = API;
})(typeof window !== 'undefined' ? window : globalThis);
