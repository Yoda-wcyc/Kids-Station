/* grading/api.js — 📸 拍照批改的「後端介面層」。畫面（app.js）只透過這一層講話，換真後端只改這個檔。
   action 名稱與輸入輸出照規格 §4-5（kids GAS，POST text/plain JSON；失敗 {ok:false, error}）：
     photoConsent {}                                          → {ok, consent_at}
     photoQuota   {}                                          → {ok, paid, open, consent, monthly_left, pack_left, total_left, cost:{simple, visual}}（點，可為 .5）
     photoSubmit  {client_page_id, page_b64, answer_b64?, subject_hint?} → {ok, job_id, held, total_left}
     photoStatus  {job_ids:[…≤20]}                            → {ok, jobs:[{job_id, status, phase, zoom_cells?, result?, settled}]}
     photoZoom    {job_id, crops:[{qid, b64}] ≤8}             → {ok}
     photoAck     {job_id}                                    → {ok}
   token 由這層自己帶（真後端：KidsAuth.token()），畫面不碰。
   ⚠ 現在是「模擬後端」（MOCK=true）：不連網、不呼叫任何真的 API、沒有金鑰；狀態只存在本機 kids_pg_mock（幾百位元組，不含照片）。
   換真後端：MOCK 改 false、頁面多載 ../kids-auth.js；call() 就會走 KidsAuth.api。加購（buyPack）真的要走 Vercel /api/ecpay-create 表單（§5），不是 GAS action。 */
(function (root) {
  'use strict';
  const MOCK = true;
  const C = root.PGCore || (typeof require === 'function' ? require('./core.js') : null);
  const ACTIONS = ['photoConsent', 'photoQuota', 'photoSubmit', 'photoStatus', 'photoZoom', 'photoAck'];
  const fail = code => { const e = new Error(code); e.code = code; return e; };

  function realCall(action, data) {
    const A = root.KidsAuth; if (!A) return Promise.reject(fail('not_configured'));
    return A.api(action, Object.assign({ token: A.token() }, data || {}));
  }

  // ================= 模擬後端（照 §3、§4-3、§6-4、§6-5 的狀態機；時間以建立時間現算，重開頁面也接得上） =================
  const MKEY = 'kids_pg_mock', MONTH_HP = 120, PACKS = { 50: 99, 120: 249 };
  const DELAY = { first: 6000, zoom: 4000 };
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
    if (j.status === 'queued' && now >= j.created_real + 800) j.status = 'processing';
    if (j.status !== 'processing' || now < j.ready_at) return;
    if (j.scenario === 'fail') { s.monthHp += j.hold.m; s.packHp += j.hold.p; j.status = 'failed'; j.settled = 0; return; }   // 失敗全退
    if (j.scenario === 'unclear' && j.phase === 'first') { j.status = 'zoom_wait'; j.zoom_cells = [{ qid: '三-3', box: fakeResult(j).sections[2].items[2].box }]; return; }   // cut_off 不放大（§6-4）
    const r = fakeResult(j, j.phase === 'zoom' && j.zoom_got > 0), st = C.settle(j.hold, r.page.page_type);
    s.monthHp += st.refund.m; s.packHp += st.refund.p;
    Object.assign(j, { status: 'done', result: r, settled_hp: st.settled, zoom_cells: undefined });
  }
  const quota = s => ({ ok: true, paid: true, open: false, consent: !!s.consent_at, monthly_left: s.monthHp / 2, pack_left: s.packHp / 2, total_left: (s.monthHp + s.packHp) / 2, cost: { simple: C.HP.simple / 2, visual: C.HP.visual / 2 }, packs: PACKS });
  const H = {
    photoConsent(s) { s.consent_at = s.consent_at || new Date(mock.now()).toISOString(); return { ok: true, consent_at: s.consent_at }; },
    photoQuota(s) { return quota(s); },
    photoSubmit(s, d) {
      if (!s.consent_at) throw fail('photo_consent_required');
      if (!d || typeof d.client_page_id !== 'string' || typeof d.page_b64 !== 'string') throw fail('bad_request');
      const dup = Object.values(s.jobs).find(j => j.client_page_id === d.client_page_id);   // 以 client_page_id 去重，不重複扣點（§2）
      if (dup) return { ok: true, job_id: dup.job_id, held: (dup.hold.m + dup.hold.p) / 2, total_left: (s.monthHp + s.packHp) / 2 };
      const dims = [d.page_b64, d.answer_b64].map(b => {
        if (b == null) return null; if (b.length > C.IMG.maxB64) throw fail('photo_too_large');
        const z = C.jpegSize(unb64(b.slice(0, 65536))); if (!z || !C.imageOk(z.w, z.h, b.length)) throw fail('photo_bad_image');   // JPEG FF D8＋SOF 寬高（§10）
        return z;
      });
      const h = C.hold({ month: s.monthHp, pack: s.packHp }); if (!h) throw fail('photo_no_points');
      s.monthHp -= h.m; s.packHp -= h.p;
      const now = mock.now(), slow = s.scenario === 'slow', job_id = rid();
      s.jobs[job_id] = { job_id, client_page_id: d.client_page_id, created: slow ? now - C.LONG_MS - 60000 : now, created_real: now, ready_at: now + (slow ? 20000 : DELAY.first),
        status: 'queued', phase: 'first', scenario: s.scenario, hold: h, has_answer: !!d.answer_b64, subject_hint: d.subject_hint || '', w: dims[0].w, h: dims[0].h };
      return { ok: true, job_id, held: (h.m + h.p) / 2, total_left: (s.monthHp + s.packHp) / 2 };
    },
    photoStatus(s, d) {
      const ids = (d && d.job_ids || []).slice(0, 20);
      return { ok: true, jobs: ids.map(id => s.jobs[id]).filter(Boolean).map(j => { advance(s, j); return { job_id: j.job_id, status: j.status, phase: j.phase, created: j.created, zoom_cells: j.zoom_cells, result: j.result, settled: j.status === 'done' ? j.settled_hp / 2 : 0 }; }) };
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
        try { const s = load(); if (!H[action]) throw fail('bad_request'); const r = H[action](s, data); save(s); res(JSON.parse(JSON.stringify(r))); } catch (e) { rej(e.code ? e : fail('server_error')); }
      }, mock.latency));
    },
    latency: 250,
    // 預覽控制（只有模擬後端有）：情境 normal／visual／unclear／fail／slow／injection、直接設點數（hp）、全部重來
    get: () => load(),
    set(o) { const s = load(); Object.assign(s, o); save(s); },
    reset() { mem = null; try { const ls = store(); if (ls) ls.removeItem(MKEY); } catch (e) { } },
    buyPack(pts) { const s = load(); if (!PACKS[pts]) throw fail('bad_request'); s.packHp += pts * 2; save(s); return quota(s); }
  };

  const call = (action, data) => ACTIONS.includes(action) ? (MOCK ? mock.call(action, data) : realCall(action, data)) : Promise.reject(fail('bad_request'));
  const API = {
    MOCK, ACTIONS, call, mock: MOCK ? mock : null,
    consent: () => call('photoConsent'),
    quota: () => call('photoQuota'),
    submit: d => call('photoSubmit', d),
    status: ids => call('photoStatus', { job_ids: ids }),
    zoom: (job_id, crops) => call('photoZoom', { job_id, crops }),
    ack: job_id => call('photoAck', { job_id }),
    buyPack: pts => MOCK ? new Promise(r => r(mock.buyPack(pts))) : Promise.reject(fail('not_implemented'))   // 真的：form POST {token, pack} 到 kids-member Vercel /api/ecpay-create（§5）
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.GradingAPI = API;
})(typeof window !== 'undefined' ? window : globalThis);
