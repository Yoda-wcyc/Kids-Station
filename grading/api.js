/* grading/api.js — 📸 拍照批改的「後端介面層」。畫面（app.js）只透過這一層講話，換真後端只改這個檔。
   action 名稱與輸入輸出照規格 §4-5（kids GAS，POST text/plain JSON；失敗 {ok:false, error}）：
     photoConsent {}                                          → {ok, consent_at}
     photoQuota   {}                                          → {ok, paid, open, consent, monthly_left, pack_left, total_left, cost:{simple, visual}}（點，可為 .5）
     photoSubmit  {client_page_id, page_b64, answer_b64?, subject_hint?} → {ok, job_id, held, total_left, status}
     photoStatus  {job_ids:[…≤20]}                            → {ok, jobs:[{job_id, status, phase, created, settled, zoom_cells?, result?, resend?, error?}]}
     photoZoom    {job_id, crops:[{qid, b64}] ≤8}             → {ok}
     photoAck     {job_id}                                    → {ok}
   狀態照 §17-3：queued／processing／zoom_wait／resend_wait（resend:true，照片已不在後端，用同一個 client_page_id 再送一次、不重扣點）／done／failed（error）。
   token 由這層自己帶（真後端：KidsAuth.token()），畫面不碰。
   模式（init() 進頁決定一次，之後不換）：REAL=false（預設）一律模擬後端，不連網、沒有金鑰，狀態只存在本機 kids_pg_mock（不含照片）。
   REAL=true 時：有設會員後端、已登入、photoQuota 回 enabled:true 才走真後端；後端關著（enabled:false）、沒登入或連不上 → 照樣用模擬，不會真的送照片。
   加購（buyPack）真的要整頁 form POST 到 KidsAuth.payUrl + /api/ecpay-create（§17-6），不是 GAS action。 */
(function (root) {
  'use strict';
  const REAL = false;   // 手動開關：後端 PHOTO_ENABLED 開了、要真的送照片那天才改 true
  let mode = 'mock';
  const C = root.PGCore || (typeof require === 'function' ? require('./core.js') : null);
  const ACTIONS = ['photoConsent', 'photoQuota', 'photoSubmit', 'photoStatus', 'photoZoom', 'photoAck'];
  const fail = code => { const e = new Error(code); e.code = code; return e; };

  function realCall(action, data) {
    const A = root.KidsAuth; if (!A) return Promise.reject(fail('not_configured'));
    return A.api(action, Object.assign({ token: A.token() }, data || {}));
  }

  // ================= 模擬後端（照 §3、§4-3、§6-4、§6-5 的狀態機；時間以建立時間現算，重開頁面也接得上） =================
  const MKEY = 'kids_pg_mock', MONTH_HP = 120, PACKS = { 50: 99, 120: 249 };
  const DELAY = { first: 6000, zoom: 4000 }, WAIT_MS = 3 * 86400000;
  let mem = null;   // 沒有 localStorage（Node 測試、私密瀏覽）時用記憶體
  const store = () => { try { return root.localStorage; } catch (e) { return null; } };
  const monthKey = d => new Date(d.getTime() + 8 * 3600 * 1000).toISOString().slice(0, 7);   // 台北時間的日曆月（§4-2）
  function load() {
    let s = mem; try { const ls = store(); if (ls) s = JSON.parse(ls.getItem(MKEY) || 'null'); } catch (e) { }
    s = s || { consent_at: '', month: '', monthHp: MONTH_HP, packHp: 0, scenario: 'normal', jobs: {}, seq: 0 };
    const mk = monthKey(new Date(mock.now())); if (s.month !== mk) { s.month = mk; s.monthHp = MONTH_HP; }   // 每月重置、不累積
    return s;
  }
  function save(s) { mem = s; try { const ls = store(); if (ls) ls.setItem(MKEY, JSON.stringify(s)); } catch (e) { } }
  const unb64 = b => { const t = b.slice(0, b.length - b.length % 4); if (typeof atob === 'function') { const s = atob(t), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; } return new Uint8Array(Buffer.from(t, 'base64')); };
  const rid = () => { let t = ''; for (let i = 0; i < 16; i++) t += 'abcdefghijkmnpqrstuvwxyz23456789'[Math.floor(Math.random() * 32)]; return t; };   // job_id 隨機 16 碼（§10）

  // 假的批改結果（照 §6-3 schema；畫面跟真結果走同一條驗證）
  function fakeResult(job, zoomed) {
    const W = job.w || 2000, H = job.h || 1500, bx = (i, n) => ({ x: Math.round(W * 0.08), y: Math.round(H * (0.1 + 0.8 * i / n)), w: Math.round(W * 0.84), h: Math.round(H * 0.8 / n) - 4 });
    const it = (qid, i, n, o) => Object.assign({ qid, status: 'correct', question: '', student_answer: '', correct_answer: '', kid_message: '', error_type: 'none', confidence: 'high', box: bx(i, n), unclear_reason: 'none' }, o);
    const visual = job.scenario === 'visual', unclear = job.scenario === 'unclear';
    const calc = [['38×7', '266'], ['56×9', '504'], ['126÷6', '21'], ['3/4＋1/8', '7/8'], ['0.6×5', '3'], ['72÷8', '9']].map(([q, a], i) => it('一-' + (i + 1), i, 16, { question: q + '＝?', student_answer: a, correct_answer: a }));
    calc[1] = Object.assign(calc[1], { status: 'wrong', student_answer: '484', error_type: 'calc', kid_message: '個位 6×9＝54 寫對了，十位記得把進上來的 5 加進去喔' });
    const fill = ['2 公尺＝( )公分', '1 小時＝( )分', '5 的倍數個位是 0 或( )', '最大的二位數是( )', '1/2＝( )/10', '360 的一半是( )'].map((q, i) =>
      it('二-' + (i + 1), 6 + i, 16, { question: q, student_answer: ['200', '60', '5', '99', '5', '180'][i], correct_answer: ['200', '60', '5', '99', '5', '180'][i] }));
    const word = [
      it('三-1', 12, 16, { question: '一盒 24 枝筆，5 盒共幾枝？', student_answer: '120 枝', correct_answer: '120 枝' }),
      it('三-2', 13, 16, { question: '繩子長 3.5 m，剪掉 1.2 m，剩幾 m？', student_answer: '2.3 cm', correct_answer: '2.3 m' }),
      it('三-3', 14, 16, unclear && !zoomed ? { question: '一瓶 1.25 公升，4 瓶共幾公升？', student_answer: '', correct_answer: '5 公升', status: 'unclear', confidence: 'low', error_type: 'other', unclear_reason: 'blurry' }
        : { question: '一瓶 1.25 公升，4 瓶共幾公升？', student_answer: '5 公升', correct_answer: '5 公升' }),
      it('三-4', 15, 16, unclear ? { question: '小明有 120 元，買了…', student_answer: '', correct_answer: '', status: 'unclear', confidence: 'low', error_type: 'other', unclear_reason: 'cut_off' }
        : { question: '一本書 240 頁，每天看 30 頁，幾天看完？', student_answer: '6 天', correct_answer: '8 天', status: 'wrong', error_type: 'calc', kid_message: '算式 240÷30 列對了，再除一次看看，答案會比 6 大' })
    ];
    if (visual) word[1] = it('三-2', 13, 16, { question: '畫出長方形的對角線並量長度', student_answer: '5 cm', correct_answer: '5 cm' });
    return {
      page: { subject: 'math', page_type: visual ? 'visual' : 'simple', page_type_reason: visual ? '有作圖題，要看圖才能判' : '計算、填空、應用題，看文字就能判', image_w: W, image_h: H, readable: true, answer_source: job.has_answer ? 'answer_page' : 'ai_solved' },
      sections: [{ sid: '一', label: '一、計算題', items: calc }, { sid: '二', label: '二、填空題', items: fill }, { sid: '三', label: '三、應用題', items: word }],
      patterns: ['乘法進位後，十位忘了加進位的數'],
      reminders: visual ? ['作圖題的直尺要對齊 0 刻度'] : ['三-2 數字對了，但單位寫成 cm，題目問的是 m'],
      injection_suspected: job.scenario === 'injection'
    };
  }
  // 依時間推進一份工作；完成時結算點數（§4-3）
  function advance(s, j) {
    const now = mock.now();
    if (j.status === 'resend_wait' && now - j.waited > WAIT_MS) { s.monthHp += j.hold.m; s.packHp += j.hold.p; j.status = 'failed'; j.error = 'resend_timeout'; return; }   // 3 天沒重送 → 全退
    if (j.status === 'queued' && now >= j.created_real + 800) j.status = 'processing';
    if (j.status !== 'processing' || now < j.ready_at) return;
    if (j.scenario === 'fail') { s.monthHp += j.hold.m; s.packHp += j.hold.p; j.status = 'failed'; j.error = 'errored'; return; }   // 失敗全退
    if (j.scenario === 'resend' && j.phase === 'first') { j.status = 'resend_wait'; j.error = 'max_tokens'; j.waited = now; return; }   // §17-3：照片已不在後端，等 iPad 重送
    if (j.scenario === 'unclear' && j.phase === 'first') { j.status = 'zoom_wait'; j.zoom_cells = [{ qid: '三-3', box: fakeResult(j).sections[2].items[2].box }]; return; }   // cut_off 不放大（§6-4）
    const r = fakeResult(j, j.phase === 'zoom' && j.zoom_got > 0), st = C.settle(j.hold, r.page.page_type);
    s.monthHp += st.refund.m; s.packHp += st.refund.p;
    Object.assign(j, { status: 'done', result: r, settled_hp: st.settled, zoom_cells: undefined });
  }
  const quota = s => ({ ok: true, enabled: true, paid: true, open: true, consent: !!s.consent_at, monthly_left: s.monthHp / 2, pack_left: s.packHp / 2, total_left: (s.monthHp + s.packHp) / 2, cost: { simple: C.HP.simple / 2, visual: C.HP.visual / 2 }, packs: PACKS, shop_open: s.shop !== false });
  const H = {
    photoConsent(s) { s.consent_at = s.consent_at || new Date(mock.now()).toISOString(); return { ok: true, consent_at: s.consent_at }; },
    photoQuota(s) { return quota(s); },
    photoSubmit(s, d) {
      if (!s.consent_at) throw fail('photo_consent_required');
      if (!d || typeof d.client_page_id !== 'string' || typeof d.page_b64 !== 'string') throw fail('bad_request');
      const dup = Object.values(s.jobs).find(j => j.client_page_id === d.client_page_id);   // 以 client_page_id 去重，不重複扣點（§2）
      const dims = [d.page_b64, d.answer_b64].map(b => {
        if (b == null) return null; if (b.length > C.IMG.maxB64) throw fail('photo_too_large');
        const z = C.jpegSize(unb64(b.slice(0, 65536))); if (!z || !C.imageOk(z.w, z.h, b.length)) throw fail('photo_bad_image');   // JPEG FF D8＋SOF 寬高（§10）
        return z;
      });
      if (dup) {
        if (dup.status === 'resend_wait')   // §17-3 重送：已預扣，不再扣；重送那輪照常完成
          Object.assign(dup, { status: 'queued', phase: 'retry', scenario: 'normal', error: undefined, created_real: mock.now(), ready_at: mock.now() + DELAY.first, w: dims[0].w, h: dims[0].h });
        return { ok: true, job_id: dup.job_id, held: (dup.hold.m + dup.hold.p) / 2, total_left: (s.monthHp + s.packHp) / 2, status: dup.status };
      }
      const h = C.hold({ month: s.monthHp, pack: s.packHp }); if (!h) throw fail('photo_no_points');
      s.monthHp -= h.m; s.packHp -= h.p;
      const now = mock.now(), slow = s.scenario === 'slow', job_id = rid();
      s.jobs[job_id] = { job_id, client_page_id: d.client_page_id, created: slow ? now - C.LONG_MS - 60000 : now, created_real: now, ready_at: now + (slow ? 20000 : DELAY.first),
        status: 'queued', phase: 'first', scenario: s.scenario, hold: h, has_answer: !!d.answer_b64, subject_hint: d.subject_hint || '', w: dims[0].w, h: dims[0].h };
      return { ok: true, job_id, held: (h.m + h.p) / 2, total_left: (s.monthHp + s.packHp) / 2, status: 'queued' };
    },
    photoStatus(s, d) {
      const ids = (d && d.job_ids || []).slice(0, 20);
      return { ok: true, jobs: ids.map(id => s.jobs[id]).filter(Boolean).map(j => { advance(s, j); return { job_id: j.job_id, status: j.status, phase: j.phase, created: j.created, zoom_cells: j.zoom_cells, result: j.result, settled: j.status === 'done' ? j.settled_hp / 2 : 0,
        resend: j.status === 'resend_wait' || undefined, error: j.status === 'failed' ? j.error : undefined }; }) };
    },
    photoZoom(s, d) {
      const j = s.jobs[d && d.job_id]; if (!j || j.status !== 'zoom_wait') throw fail('bad_request');
      const crops = (d.crops || []).slice(0, 8); if (crops.some(c => typeof c.b64 !== 'string' || c.b64.length > C.IMG.maxB64)) throw fail('photo_too_large');
      Object.assign(j, { status: 'processing', phase: 'zoom', zoom_got: crops.length, zoom_cells: undefined, ready_at: mock.now() + DELAY.zoom });   // 沒有裁切圖＝跳過放大，那幾格維持標黃
      return { ok: true };
    },
    photoAck(s, d) { const j = s.jobs[d && d.job_id]; if (j) delete s.jobs[j.job_id]; return { ok: true }; }   // 真後端只清 result_json；模擬就整筆丟
  };
  const mock = {
    now: () => Date.now(),
    call(action, data) {
      return new Promise((res, rej) => setTimeout(() => {
        try {
          const s = load(); if (!H[action]) throw fail('bad_request');
          if (s.force && (action === 'photoSubmit' || action === 'photoConsent')) throw fail(s.force);   // 預覽控制：模擬後端回某個錯誤碼
          const r = H[action](s, data); save(s); res(JSON.parse(JSON.stringify(r)));
        } catch (e) { rej(e.code ? e : fail('server_error')); }
      }, mock.latency));
    },
    latency: 250,
    // 預覽控制（只有模擬後端有）：情境 normal／visual／unclear／resend／fail／slow／injection、force（送出／同意回這個錯誤碼）、shop（false＝加購還沒開）、直接設點數（hp）、全部重來
    get: () => load(),
    set(o) { const s = load(); Object.assign(s, o); save(s); },
    reset() { mem = null; try { const ls = store(); if (ls) ls.removeItem(MKEY); } catch (e) { } },
    buyPack(pts) { const s = load(); if (!PACKS[pts]) throw fail('bad_request'); s.packHp += pts * 2; save(s); return quota(s); }
  };

  const call = (action, data) => ACTIONS.includes(action) ? (mode === 'mock' ? mock.call(action, data) : realCall(action, data)) : Promise.reject(fail('bad_request'));
  // 進頁決定一次模式。真後端只問 photoQuota（後端關著也照常回、不會報錯）
  function init() {
    const A = root.KidsAuth;
    if (!REAL || !A || !A.configured() || !A.isLoggedIn()) return Promise.resolve(mode = 'mock');
    return realCall('photoQuota').then(q => (mode = q && q.enabled === true ? 'real' : 'mock'), () => (mode = 'mock'));
  }
  const API = {
    REAL, ACTIONS, call, mock, init, mode: () => mode,
    consent: () => call('photoConsent'),
    quota: () => call('photoQuota'),
    submit: d => call('photoSubmit', d),
    status: ids => call('photoStatus', { job_ids: ids }),
    zoom: (job_id, crops) => call('photoZoom', { job_id, crops }),
    ack: job_id => call('photoAck', { job_id }),
    // 加購（§17-6）：模擬只入點；真的要整頁 form POST {token, pack} 到 kids-member Vercel /api/ecpay-create（回的是自動送綠界的表單頁，不能用 fetch）
    buyPack(pts) {
      if (mode === 'mock') return new Promise(r => r(mock.buyPack(pts)));
      const A = root.KidsAuth, d = root.document;
      if (!A || !A.payUrl || !d) return Promise.reject(fail('not_configured'));
      const f = d.createElement('form'); f.method = 'POST'; f.action = A.payUrl + '/api/ecpay-create'; f.target = '_self';
      [['token', A.token()], ['pack', String(pts)]].forEach(([k, v]) => { const i = d.createElement('input'); i.type = 'hidden'; i.name = k; i.value = v; f.appendChild(i); });
      d.body.appendChild(f); f.submit();
      return new Promise(() => { });   // 整頁換到綠界付款頁，不會回來
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.GradingAPI = API;
})(typeof window !== 'undefined' ? window : globalThis);
