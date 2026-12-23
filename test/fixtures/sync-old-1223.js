/* FROZEN FIXTURE: sync.js as of 2026-12-23 (live site), used by test/sync-jma.test.js. Comment text replaced by "x" placeholders; code unchanged. Do not edit. */
/* sync.js x xxxxxiPad x xxxxxxxx + xxxxxxxxxx syncmerge.jsxxxxxx syncauto.jsx
   xxxxxxxxx backend x create/get/put xxxxx
   xxxxxxx2026-10-09xxxxxxxxxxxxxxxxxxxxx getSyncCodexsetSyncCodexxxxxxxxx
   - xxxx Axxxxx x xx Axxxxxxx B x xx B xxxxxxxxxxx Axxxx Axxxxxxxxx Ax
   - xxxxxxxxx B x setSyncCode(B)xxxxx x x kids-sync xxxxxxxxxxxxxx setSyncCodex
     xsetSyncCode xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   - xxxxx syncmerge.jsxxxxxxxxxxxxxxxxxxxxxxxxxxxx kids-auth.js xx ke_syncx
   xxxxx2026-10-09 xxxxx v3xxxx ke_logxke_aggxke_learnedxke_mistakesxke_progressxxxxxxxx
   xxxxx kids_mm_progressxkids_mm_blanksxxxxx tianping-eq-list-v2xScratch kids_scratch_donex
   2026-10-11xxx v4xxxxxxxx kids_mistakesxxxxxxxxxxAIxkids-mistakes.jsxx
   2026-10-20xxx v5xxxxxxxxxxxxx kids_donexxxxxxxxxxxxxxxxxxxxxxxxxxxxxAIxcompletion.js xxxx
   2026-11-02xxx v9xxxxxxxxx kids_dailyxkids-daily.jsxxxxxxxxxxxxxxxxxx
   xxxxxxxkids_jwtxkids_memberxkids_quotaxkids_vchkxxxxxxkids_coin_*xxxxxke_settingsxxx xx xxxxx tbvxtbn x pg xxxxkids_mm_uixks_parent_pinxx
   xxxkids_vidxkids_hitxxxxxxxhi_*xhw_*xxxxxxx ke_correctxx logxagg xxxx
   xxxxxxx iframe xxxxxxxxxxxxxxxxxxx KESyncxxxxxxxxxxxxxx
   xxxxxxx2026-10-19xx
   - xxxxxxxxxxtouchxxxxxxxxxxxxxxx localStorage xxxx 1.5 xxxxxxxxxxxx 3 xxxxx
     xxxxxxxxxxxxxxxxxxxxxx PUTxIf-Matchxxxxxxxxx412xx GETxxxx PUTxxxxx 3 xx
     xxxxxxxxxvisibilitychange hiddenxpagehidexxxxxxxPUT x fetch keepalivexiOS Safari xx App xxxxxx64KB xxxx
   - xxxxxxxxxxxxxxx 20 xxxxxGET ?since=<ETag>xxxxxxx 204xxxxxxxxxxxfocusxxxxxxxxxxx
     xxxxxxxxxxxx 40 xx80 xxxx 2 xxxxx
   - xxxxxxxxxxxxxxKEApp.reloadDatax'kesync-data' xxxxxxxxx 'kids-sync-updated' xxxxxxxxxxxx
     xxxxxxxKESync.holdxreleasexxxxxxx app.js xxxxxxxxxxx
   - xxxxxxxxxxxxxxxx xxxxxxxx xxxxx xxxxxx xxxxxxxxxxxxxxxxxxxxxxx
   2026-11-19 xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx iPad xxxxx Appxx
   - xxxxx pgxsyncmerge.jsxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
     xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx key xxxxxxxxxx pgxxxxxx pgxxxxxxxxxxxxx
   - xxxxvisibilitychangexxfocusxpageshowxbfcache xxxxonline xxxxxxxGETxxxxxxx PUTxxxxxxxxxxxxxxxx
     xxxxxxxxxxxxxxxxxxxxxxxxxx x xxxx 'kids-sync-updated'xxxxxxxxxxxxxxrawSnap xxxxxxxxxxxxxxxx
   - xxxxxxxxxxxxxxxxkeepalivexxxxxxxxxxxxxx 300ms xxxxxxxx keepalivexxx keepalive xxxxxxxxxx
     xxxxxxxxxxxxxxxxxxxxxxx
   - xxxxx xx xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx AppxSafarixxxxxxxxx
   - xxxxxxxxxxxxxx40 xxxxxxx 10 xxxxxxx GASxxxxxxxxxxxxx
   - xx kids-auth.js xxxxxxxxx kids-daily.js xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   2026-12-03 xxxxxkids-member/docs/JH_CHINESE_SPEC.md x4-7xxxxx syncmerge.js JH_PARTSxsyncPartxxx kids-sync ?part=xx
   - xxxxxxxxxx SM.jhOn()xjzhxxx kids_jh_zhxjcx xxxjenxxxxxxxx done.tbxxxxxx kexke_aggxke_learned x tb:en-g8*xx
     jsoxxx kids_jh_soxs7: xxxjscxxx kids_jh_scxg7a3|x xxxxxxxxx kids-sync/v1/<x>.<part>.jsonxxxxxxxxxxxxxxxxxxxxxxx
     kids_jh_<xx>_<xx>xkids_jh_zh_textxkids_jh_sc_locxxxxxxxx C xxxxxxxxxx WATCHx
   - xxxxxxxxxxxx etagxxxxxxxxxxxx readyxxxxxxxxxxxxxxxxGET ?part= xxxxxx xxxxx1 xxxxxx
   - xxx PUTxxxxxxxxxxxxxxxxxxke_sync_jh[P].okxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   - ke_sync_jhx{ <part>: { c:xxx, etag, ok, r:xxxxxx, off } }xC xxxxxxxxxxxxxxxxxr x JH_PARTS[P].rev xx ok xxxx
   - xxxxxx window.KidsJHxput('en','tb',id,%)xput('zh','u'|'m',id,xxx)xput('so','done'|'q',id,x)xput('sc','u',xx,xxx)xget(x,x)xadopt(xxx key)xstatus()xxxxxx
   2026-12-06 xxxxxxxxxxxScratch xx key '<xx>|<x>' xxxxxxxxxxxxxxxxxxxxxscrIdsxscrStripxxxx key x opts.fix xxxxxx PUT xxxxxxx */
(function () {
  'use strict';
  // xxxxxxxxxxxxxxxxxxxx KESync xxxxxxxxxxxx
  try { const t = window.top; if (t !== window && t.location.origin === location.origin && t.KESync) { window.KESync = t.KESync; window.KidsJH = t.KidsJH; return; } } catch (e) { }
  const SM = window.KESyncMerge, SA = window.KESyncAuto;
  // xxxxxxxxxxxlocalhostx127.0.0.1xxxxxxxxxxxxxxxx window.__KIDS_TEST_SYNC_URLxxxxxxxx
  const API = (function () {
    try {
      const h = location.hostname, t = window.__KIDS_TEST_SYNC_URL;
      if ((h === 'localhost' || h === '127.0.0.1') && typeof t === 'string' && /^http:\/\/(127\.0\.0\.1|localhost):\d+\//.test(t)) return t;
    } catch (e) { }
    return 'https://kids-sync.vercel.app/api/sync';
  })();
  const httpErr = r => Object.assign(new Error('HTTP ' + r.status), { status: r.status });
  const tagOf = r => r.headers.get('X-Sync-Etag') || r.headers.get('ETag');
  const byteLen = s => { try { return new TextEncoder().encode(s).length; } catch (e) { return s.length * 3; } };
  const KEEPALIVE_MAX = 60000;   // fetch keepalive xxxxxx 64KBxxxxxxxxxxxxx

  // ---------- xxxxxkids-syncxVercel xxxxx Blob storex----------
  const backend = {
    async create() { const r = await fetch(API, { method: 'POST' }); if (!r.ok) throw httpErr(r); return (await r.json()).code; },
    // sincexxxxxx ETagxxxxxxx 204xxxx 304 xxxx {notModified}xxxxxxxxxxxxxxxxx
    // partxxxxxxx 'jen'xxxxxxxxxxxxxxxxxxxxxxxxxxxx
    async get(code, since, part) {
      const r = await fetch(API + '?code=' + encodeURIComponent(code) + (part ? '&part=' + part : '') + (since ? '&since=' + encodeURIComponent(since) : ''), { cache: 'no-store' });
      if (r.status === 404) return null;
      if (since && (r.status === 204 || r.status === 304)) return { notModified: true, etag: tagOf(r) || since };
      if (!r.ok) throw httpErr(r);
      // xxxxxx ETag xxxxxxxxx ETagxW/xxxxxxxxx X-Sync-Etag
      return { doc: await r.json(), etag: tagOf(r) };
    },
    async put(code, doc, etag, keepalive, part) {
      const h = { 'Content-Type': 'application/json' }; if (etag) h['If-Match'] = etag;
      const body = JSON.stringify(doc), o = { method: 'PUT', headers: h, body };
      if (byteLen(body) > (SM.SERVER_MAX || 1048576)) throw Object.assign(new Error('too large'), { status: 413 });   // 12-08cxxxxxx 1,048,576 Bxxxxxxxxxxxxxxxxxx
      if (keepalive && byteLen(body) < KEEPALIVE_MAX) o.keepalive = true;
      const r = await fetch(API + '?code=' + encodeURIComponent(code) + (part ? '&part=' + part : ''), o);
      if (r.status === 412 || (part && r.status === 409)) return { conflict: true }; if (!r.ok) throw httpErr(r);   // xx 409xxxxxxxxxxxxxxxx 3 xx
      return { etag: tagOf(r) };
    }
  };

  // ---------- xxxxxxxxxxxxxxxxxxxxxxxxxxxx----------
  const ld = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* xxxx */ } };
  const has = k => { try { return localStorage.getItem(k) != null; } catch (e) { return false; } };
  // xxxxxxxxxxxxxxxxxxxxxxx storage xxx
  const svIf = (k, v) => { try { const s = JSON.stringify(v); if (localStorage.getItem(k) !== s) localStorage.setItem(k, s); } catch (e) { } };
  const K_MM = 'kids_mm_progress', K_MMB = 'kids_mm_blanks', K_EQ = 'tianping-eq-list-v2', K_EQS = 'ke_sync_eq', K_SCR = 'kids_scratch_done', K_PROG = 'ke_progress', K_CTR = 'ke_sync_ctr', K_MK = 'kids_mistakes', K_DONE = 'kids_done', K_DD = 'kids_daily', K_DG = 'kids_daily_goal', K_RG = 'kids_daily_range';
  // xxxxxx localStoragexxxxxxxxxScratch xxxxxxxxxxxxx x xxxxxxxxxx
  // pgx2026-11-19xxxxxxxxxx key x syncmerge.js pgFromLocalxpgApply xxx
  const PG_KEYS = { comic: 'kids_comic', anim: 'kids_anim', writing: 'kids_writing', gept: 'kids_gept', exam: 'kids_mm_exam', lit: 'kids_mm_lit', cards: 'kids_mm_cards', wordLv: 'kids_word_lv', zhRead: 'kids_zh_reading', zhIdiom: 'kids_zh_idioms', geoQ: 'kids_geo_q', mg: 'kids_mg', er: 'kids_en_reading', lab: 'kids_lab', labOk: 'kids_lab_ok', fin: 'kids_fin_step', tbv: 'ke_settings' };   // tbvxxx xxxxxx2026-12-04xxxx ke_settings.tbvxtbnxxx WATCHxtextbook-versions.js choose() xx touchx   // finxx xxxxxxxxx2026-12-03xxxx okxcxp xxxxxxxxxx   // labOkxx AI xxxxxxxxxx2026-12-03xxxx '<x>|<x>'xxxxxxxxxxxxx   // labxxx xxxxxxxxxxx2026-12-02xxxx sx   // erxxxxxxxx pxxxxxxxxxxx2026-11-24xxgeoQxxxxxxxxxx2026-11-21xxmgxxxxxxxxxxxxxx2026-11-24 xxxxxx g5a7x
  // xxxxxxxxx keyxkids_jh_<xx>xxx on xxxxxx JH_PARTS xxxxxxkids_jh_zh_text xxxxxxx C x key xxxxxxxxxxx
  const JH_ON = SM.jhOn ? SM.jhOn() : [];   // xxxxxxxxxxxxxxxxxxxxx syncmerge.js xxxxxxxxxxxxxx
  const WATCH = ['ke_log', 'ke_agg', 'ke_learned', 'ke_mistakes', K_PROG, K_MM, K_MMB, K_EQ, K_SCR, K_MK, K_DD, K_DG, K_DONE].concat(Object.values(PG_KEYS).filter(k => k !== PG_KEYS.tbv), JH_ON.map(P => SM.JH_PARTS[P].key).filter(Boolean));
  const readPg = () => { const o = {}; Object.keys(PG_KEYS).forEach(n => { o[n] = ld(PG_KEYS[n], {}); }); return o; };
  // xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
  const rawSnap = () => { try { return WATCH.map(k => localStorage.getItem(k) || '').join('\u0001'); } catch (e) { return ''; } };
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  // xxxxxxxxxxxxxx idxke_sync_ctrx{dev, ctr:xxxxxxxxxxxx}xxxxxxxxxxxxxxx
  function ctrMeta() { let m = ld(K_CTR, null); if (!isObj(m) || typeof m.dev !== 'string' || !m.dev) { m = { dev: 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), ctr: {} }; sv(K_CTR, m); } if (!isObj(m.ctr)) m.ctr = {}; return m; }
  function localCtr() {
    const m = ctrMeta(), P = ld(K_PROG, {}) || {}, o = {};
    Object.keys(m.ctr).forEach(d => { if (d !== m.dev) o[d] = m.ctr[d]; });
    const s = SM.ctrSum(o); o[m.dev] = { stars: Math.max(0, (+P.stars || 0) - s.stars), quizzes: Math.max(0, (+P.quizzes || 0) - s.quizzes) };
    return o;
  }
  // xxxxxxxxxxxxke_sync_eqxxxxxxxxxx eqxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
  function localEq() {
    const v = ld(K_EQ, null), prev = ld(K_EQS, null), e = SM.eqFromLocal(v && Array.isArray(v.items) ? v.items : null, prev, Date.now());
    if (SM.canon(e) !== SM.canon(SM.normEq(prev))) sv(K_EQS, e);
    return e;
  }
  const readLocal = () => {
    const a = ld('ke_agg', {}) || {};
    return { log: ld('ke_log', []), cut: a.cut || 0, agg: a.agg || {}, learned: ld('ke_learned', {}), mistakes: ld('ke_mistakes', {}),
      mm: ld(K_MM, {}), mmBlanks: ld(K_MMB, {}), eq: localEq(), scratch: scrStrip(ld(K_SCR, {})), ctr: localCtr(), mk: ld(K_MK, {}), done: ld(K_DONE, {}), dd: ld(K_DD, {}), dg: ld(K_DG, {}), pg: SM.pgFromLocal(readPg()), du: (ld(K_RG, {}) || {}).s || {} };
  };
  function writeLocal(d) {
    sv('ke_log', d.log); sv('ke_agg', { cut: d.cut, agg: d.agg }); sv('ke_learned', d.learned); sv('ke_mistakes', d.mistakes);
    const c = new Set(ld('ke_correct', [])); SM.correctIds(d).forEach(id => c.add(id)); sv('ke_correct', [...c]);
    // xxxxxxxxxxxxxxxxxxxxx'_' xxxxxxxxxxx
    if (Object.keys(d.mm || {}).length) { const p = ld(K_MM, {}); svIf(K_MM, Object.assign(isObj(p) ? p : {}, d.mm)); }
    if (Object.keys(d.mmBlanks || {}).length) { const b = ld(K_MMB, {}); const bo = isObj(b) ? b : {}; svIf(K_MMB, Object.assign(bo, SM.expandBl(d.mmBlanks, bo))); }   // v7xv8 xxxxxxxxxv8 xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
    // xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
    const eq = d.eq || SM.normEq(null);
    sv(K_EQS, eq);
    if (eq.items.length || has(K_EQ)) {
      const want = eq.items.map(it => ({ q: it.q, own: !!it.own })), cur = ld(K_EQ, null);
      if (!(cur && Array.isArray(cur.items) && JSON.stringify(cur.items.map(it => ({ q: it && it.q, own: !!(it && it.own) }))) === JSON.stringify(want))) svIf(K_EQ, { v: 2, items: want });
    }
    const scr = SM.scrIn(d.scratch, scrIds().cur);   // xxxx '<x>'xxxxxxxxxxxxxxxxx keyxxxxxxxx
    if (Object.keys(scr).length) { const s = ld(K_SCR, {}); svIf(K_SCR, Object.assign(isObj(s) ? s : {}, scr)); }
    // xxxxxxxxxxxxxAIxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
    if (Object.keys(d.mk || {}).length || has(K_MK)) svIf(K_MK, d.mk || {});
    // xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
    // xxxxxxxxzhL-26x75xxxxxxxxxxcy101x300xcyrxcyu 11x30xxxxxxxxxxxxsyncmerge.js docDonexxxxxxxxxxxx pg xx % x 70 xxxxzhDoneBackx
    const pgB = SM.pgApply(d.pg, readPg());
    const dn = SM.zhDoneBack(d.done || {}, ld(K_DONE, {}), Object.assign({}, ld(PG_KEYS.zhRead, {}), pgB.zhRead), Object.assign({}, ld(PG_KEYS.zhIdiom, {}), pgB.zhIdiom));
    if (Object.keys(dn).some(k => dn[k] && Object.keys(dn[k]).length) || has(K_DONE)) svIf(K_DONE, dn);
    // xxxxxxxxxxxxxxxxxxxxxxxxxxxx
    if (Object.keys(d.dd || {}).length || has(K_DD)) svIf(K_DD, d.dd || {});
    if (Object.keys(d.dg || {}).length || has(K_DG)) svIf(K_DG, d.dg || {});
    // 12-11a xx 14 xxxxxxxxxxduxxxxxxxx kids_daily_range x sxxxx keyxxxxxxxdxuxcxxx
    if (Object.keys(d.du || {}).length) { const R0 = ld(K_RG, {}), R = isObj(R0) ? R0 : {}; R.s = SM.mergeDu(R.s, d.du); svIf(K_RG, R); }
    // xxxxxxxxpgxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
    const pp = SM.pgApply(d.pg, readPg()); Object.keys(pp).forEach(n => svIf(PG_KEYS[n], pp[n]));
    // xxxxxxxxxxxxxxxxx
    const m = ctrMeta(); m.ctr = d.ctr || {}; sv(K_CTR, m);
    const tot = SM.ctrSum(m.ctr), P0 = ld(K_PROG, null), P = isObj(P0) ? P0 : {};
    if (P0 || tot.stars || tot.quizzes) { P.stars = tot.stars; P.quizzes = tot.quizzes; svIf(K_PROG, P); }
  }
  // xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
  function counts() {
    const L = ld('ke_learned', {}) || {}, M = ld('ke_mistakes', {}) || {}, log = ld('ke_log', []), a = (ld('ke_agg', {}) || {}).agg || {}, P = ld(K_MM, {}) || {};
    let answered = Array.isArray(log) ? log.length : 0; Object.keys(a).forEach(q => { answered += +(a[q] && a[q].n) || 0; });
    const passed = s => Object.keys(P).filter(k => k.indexOf(s + ':') === 0).reduce((n, k) => n + Object.keys((P[k] && P[k].passedAt) || {}).length, 0);
    return { learned: Object.keys(L).filter(k => L[k] && L[k].at).length, answered, mistakes: Object.keys(M).filter(k => M[k] && !M[k].d).length,
      social: passed('social'), science: passed('science') };
  }

  // ---------- xxxkids-auth.jsx----------
  const KA = () => window.KidsAuth;
  function tokenSub(t) { try { let p = String(t || '').split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); while (p.length % 4) p += '='; return String(JSON.parse(atob(p)).sub || ''); } catch (e) { return ''; } }
  // xxxxxxxxxx subxxxxxxxxxxxxxx''
  function acctId() {
    const a = KA();
    if (a) { try { return a.configured() && a.isLoggedIn() ? tokenSub(a.token()) || 'me' : ''; } catch (e) { return ''; } }
    // xx kids-auth.js xxxxxxxxx kids-daily.js loggedIn() xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
    try {
      const t = localStorage.getItem('kids_jwt'); if (!t) return '';
      let e = +((ld('kids_member', null) || {}).exp) || 0;
      if (!e) { try { let p = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); while (p.length % 4) p += '='; e = +JSON.parse(atob(p)).exp || 0; } catch (x) { e = 0; } }
      return !e || e > Date.now() / 1000 ? tokenSub(t) || 'me' : '';
    } catch (e) { return ''; }
  }
  // Scratch xxxxxxxxxx2026-12-06xsyncmerge.js scrOutxscrInxxcurxxxxxxxxxxx kids-coins.js curMidxxidsxxxxxxxxxxxxxx
  function scrIds() {
    if (!acctId()) return { cur: '', ids: [] };
    let t = '', m = null; const a = KA();
    try { if (a) { t = a.token(); m = a.member(); } else { t = localStorage.getItem('kids_jwt') || ''; m = ld('kids_member', null); } } catch (e) { }
    const s = tokenSub(t), mm = isObj(m) ? m : {};
    return { cur: s || String(mm.member_id || mm.pub_id || mm.email || ''), ids: [s, mm.member_id, mm.pub_id, mm.email] };
  }
  let scrDropLogged = false;   // xxxxxxxreadLocal xxxxxxxxxxxxx key xxxxxx emailx
  function scrStrip(x) {
    const r = SM.scrOut(x, scrIds().ids);
    if (r.drop && !scrDropLogged) { scrDropLogged = true; try { console.info('[sync] Scratch 完成紀錄有 ' + r.drop + ' 筆不屬於目前帳號，不套用、也不上傳'); } catch (e) { } }
    return r.scratch;
  }
  const scrFix = d => Object.assign({}, d, { scratch: scrStrip(d.scratch) });

  // ---------- xx ----------
  let st = ld('ke_sync', {}) || {}, running = false, status = '', chain = Promise.resolve(), binding = null;
  let cache = null;          // {code, etag, doc}xxxxxxxxxxxxxxxxxxxxxx sincexxxx If-Match xxxx
  let want = null;           // xxxxxxxxxxxxxxxxxxxxxxx
  let touchGen = 0;          // xxxxxxxxxxxxxxxxxxxxxxx
  let fails = 0, netDown = false, lastOk = 0, lastCheck = 0, pollT = null, nowT = null, keepNext = false;
  let lastErr = '';          // xxxxxxxxx xxxxxxxxxxxxxxx
  let lastRaw = null;        // xxxxxxxxxxxxxxxxxxxdirty xx
  let seenRaw = rawSnap();   // xxxxxxxxxxxxxxxxxxxxxxxxxx x xxxx
  const BIND_MAX = 10 * 60 * 1000;   // xxxxxxxxxxxx 10 xxxGAS xxxxxxxxxx
  const dirty = () => !!st.pending || pusher.pending() || (lastRaw != null && rawSnap() !== lastRaw);
  const RANK = { poll: 1, push: 2, full: 3 };
  const fmt = iso => {
    if (window.KE && KE.fmtTaipei) return KE.fmtTaipei(iso);
    try { return new Date(iso).toLocaleString('zh-TW', { timeZone: 'Asia/Taipei', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }); } catch (e) { return iso; }
  };
  const lastMs = () => Math.max(lastOk, Date.parse(st.lastAt) || 0);
  const lastIso = () => (lastMs() ? new Date(lastMs()).toISOString() : null);
  function setStatus(s) {
    status = s; document.querySelectorAll('.sync-status').forEach(e => { e.textContent = s; });
    try { window.dispatchEvent(new CustomEvent('kesync', { detail: { status: s } })); } catch (e) { }
    paintCloud();
  }
  function statusText() { if (!st.code) return binding ? '同步中…' : lastErr ? '沒同步：' + lastErr : '尚未開啟同步'; if (status) return status; return lastMs() ? '已同步 ' + fmt(lastIso()) : '尚未同步'; }
  const saveSt = () => sv('ke_sync', st);
  const app = () => window.KEApp || {};
  const bound = () => { const m = acctId(); return !!(m && st.code && st.acct === m); };
  const visible = () => document.visibilityState !== 'hidden';
  // xxxxxxxxxxxxxxxxxxxxxxxxxxx
  function exclusive(fn) { const p = chain.then(fn, fn); chain = p.catch(() => { }); return p; }

  // ---------- xxxxxxxxxxxxxxxxxxxx----------
  function announce() {
    const fire = w => { try { w.dispatchEvent(new w.CustomEvent('kids-sync-updated', { detail: { at: Date.now() } })); } catch (e) { } };
    fire(window);
    try { for (let i = 0; i < window.frames.length; i++) { try { const f = window.frames[i]; if (f.location.origin === location.origin) fire(f); } catch (e) { } } } catch (e) { }
  }
  const gate = SA.gate({ deliver: () => setTimeout(announce, 0) });
  function dataChanged() {
    seenRaw = rawSnap();
    try { const A = app(); if (A.reloadData) A.reloadData(); else if (A.reload) A.reload(); } catch (e) { }   // xxxxxxxxxxxxxxxxxxxxxxxx
    try { window.dispatchEvent(new CustomEvent('kesync-data')); } catch (e) { }
    gate.offer();
  }

  // x code xxxxxx x xx x xxx x xxxcode xxxxxxxxxxxx
  // modexfullxGETxsince xxxxxxxxxxxxx PUTxpushxxxxxxxxxxxx PUTx412 x GETxxpollxxxxxxxxx
  async function syncCore(code, mode, gen) {
    const io = {
      get: async c => {
        const k = cache && cache.code === c && cache.etag ? cache : null;
        let r = await backend.get(c, k && k.etag);
        if (r && r.notModified) { if (c === st.code) st.lastDown = new Date().toISOString(); if (k) return { doc: k.doc, etag: k.etag, notModified: true }; r = await backend.get(c); }
        if (!r) { if (cache && cache.code === c) cache = null; return null; }
        if (c === st.code) st.lastDown = new Date().toISOString();
        cache = r.etag ? { code: c, etag: r.etag, doc: r.doc } : null;
        return r;
      },
      // xxxxxxxx keepalivexiOS xx Appxxxxxxxxxxxxxxx
      put: async (c, d, et) => {
        const r = await backend.put(c, d, et, keepNext || !visible());
        if (r && !r.conflict) { cache = r.etag ? { code: c, etag: r.etag, doc: d } : null; if (c === st.code) st.lastUp = new Date().toISOString(); }
        return r;
      },
      readLocal, writeLocal
    };
    const k = cache && cache.code === code && cache.etag ? cache : null;
    const opts = mode === 'push' && k ? { cached: { doc: k.doc, etag: k.etag } } : mode === 'poll' ? { lazy: true } : {};
    opts.fix = scrFix;   // xxxxxxx '<xx>|<x>'xxxxxxxxxxxxxxx PUT xxx '<x>'xxxxxx
    const okParts = jhOkParts(code); if (okParts.length) opts.strip = d => SM.stripJH(d, okParts);   // xxxxxxxxxxxxxxxxx
    const r = await SM.syncOnce(io, code, opts);
    if (r.bytes != null && code === st.code) { st.bytes = r.bytes; st.held = r.held || 0; }   // 12-08c xxxxxxxxxxxxxxxxxxxxxxxxxxx ke_syncxxxxxxxx
    if (r.ok) { try { if (await syncParts(code)) r.changedLocal = true; } catch (e) { /* xxxxxxxxxxxxxxxxxxxxx */ } }
    if (r.changedLocal) dataChanged();
    if (code === st.code) {
      if (r.notFound) { cache = null; lastErr = '找不到這台的同步碼，要重新登入或配對'; setStatus('找不到這個同步碼，請重新配對'); }
      else if (r.tooBig) { st.pending = true; saveSt(); lastErr = '紀錄太大，雲端不收（超過 1 MB）'; setStatus('紀錄太大，沒同步'); }
      else if (!r.ok) { st.pending = true; saveSt(); lastErr = '一直跟別台的上傳撞在一起，稍後會再試'; setStatus('同步衝突，稍後再試'); }
      else {
        lastOk = Date.now(); lastErr = '';
        const clear = gen == null || gen === touchGen;   // xxxxxxxxxxxxxxxxx
        if (clear) lastRaw = rawSnap();
        if (!r.notModified || (clear && st.pending) || !st.lastAt) { st.lastAt = new Date().toISOString(); if (clear) st.pending = false; }
        saveSt();   // lastUpxlastDown xxxxxxxxxx
        setStatus('已同步 ' + fmt(lastIso()));
      }
    }
    return r;
  }
  // ---------- xxxxxJH_CHINESE_SPEC x4-7x----------
  const K_JH = 'ke_sync_jh', jhCache = {};
  // xx P xxxxxxxxxxxxxxx id xxxxxxxx kids_jh_<xx> x codec xx dxxx JH_PARTS xxx keyx
  //   jenxkexxxxxx keyxxxxxxxxxxxxxxxxg:xgrammar:xr:xroot:g7a-xg8b-xrev 2xx ke x ke_aggxke_learned xxnormPart xx
  const keLocal = () => ({ agg: (ld('ke_agg', {}) || {}).agg || {}, learned: ld('ke_learned', {}) || {} });
  const readJH = P => { const s = SM.JH_PARTS[P] || {}, o = { mk: ld(K_MK, {}), done: ld(K_DONE, {}) }; if (s.key && s.codec) o.d = s.codec.pack(ld(s.key, null)); return s.ke ? Object.assign(o, keLocal()) : o; };
  function jhEntry(code, P) { const s = ld(K_JH, {}), e = isObj(s) && s[P]; return isObj(e) && e.c === code ? e : {}; }   // xxxxxxxxxx
  function jhSave(code, P, e) { const s = ld(K_JH, {}); const o = isObj(s) ? s : {}; o[P] = Object.assign({ c: code }, e); sv(K_JH, o); }
  // ok xxxxxxxxxxxxxxr x JH_PARTS[P].revxjen xxx ke xxxx ok xxxxxxxxxx
  const jhOkParts = code => JH_ON.filter(P => { const e = jhEntry(code, P); return e.ok && (e.r || 0) >= (SM.JH_PARTS[P].rev || 0); });
  function jhWant(code, P) {
    const e = jhEntry(code, P);
    if (e.off && Date.now() - e.off < 36e5) return false;   // xxxxxx1 xxxxx
    if (e.etag) return true;
    const G = window.KidsGrades, sub = SM.JH_PARTS[P].subj;
    try { if (G && sub && G.TRACKS.some(t => t !== 'G5' && G.ready(sub, t))) return true; } catch (x) { }
    const p = SM.normPart(readJH(P), P); return !!(p.mk || p.done || p.d);
  }
  // xxxxxxxxxxxxx kids_mistakesxkids_donexkids_jh_<xx>xxjenxke_aggxke_learnedxxxxxxxxxxxxx true
  function writeJH(p, P) {
    let ch = false; const s = SM.JH_PARTS[P] || {};
    if (p.d && s.key && s.codec) { const c = ld(s.key, null), c0 = isObj(c) ? c : {}, nx = s.codec.unpack(p.d, c0); if (SM.canon(nx) !== SM.canon(s.codec.unpack(null, c0))) { sv(s.key, nx); ch = true; } }
    if (p.d && s.ke) { const b = keLocal(), nx = s.codec.unpack(p.d, b);
      if (SM.canon(nx.agg) !== SM.canon(b.agg)) { sv('ke_agg', Object.assign({}, ld('ke_agg', {}) || {}, { agg: nx.agg })); ch = true; }
      if (SM.canon(nx.learned) !== SM.canon(b.learned)) { sv('ke_learned', nx.learned); ch = true; } }
    if (p.mk) { const cur = ld(K_MK, {}), m = SM.mergeMk(cur, p.mk); if (SM.canon(m) !== SM.canon(SM.normMk(cur))) { sv(K_MK, m); ch = true; } }
    if (p.done) { const cur = ld(K_DONE, {}), m = SM.mergeDone(cur, p.done); if (SM.canon(m) !== SM.canon(SM.normDone(cur))) { sv(K_DONE, m); ch = true; } }
    return ch;
  }
  async function syncParts(code) {
    let changed = false;
    for (const P of JH_ON) {
      if (!jhWant(code, P)) continue;
      const e = jhEntry(code, P), ck = code + '.' + P;
      const io = {
        get: async (c, p) => {
          const k = jhCache[ck]; let r = await backend.get(c, k && k.etag, p);
          if (r && r.notModified) { if (k) return { doc: k.doc, etag: k.etag }; r = await backend.get(c, null, p); }
          jhCache[ck] = r && r.etag ? { etag: r.etag, doc: r.doc } : null; return r;
        },
        put: async (c, p, d, et) => { const r = await backend.put(c, d, et, keepNext || !visible(), p); if (r && !r.conflict) jhCache[ck] = r.etag ? { etag: r.etag, doc: d } : null; return r; },
        readLocal: () => readJH(P),
        writeLocal: d => { if (writeJH(d, P)) changed = true; }
      };
      try {
        const r = await SM.syncPart(io, code, P), et = (jhCache[ck] && jhCache[ck].etag) || e.etag;
        if (r.off) jhSave(code, P, Object.assign({}, e, { off: Date.now() }));
        else if (r.ok && (r.puts || r.same)) jhSave(code, P, { etag: et, ok: Date.now(), r: SM.JH_PARTS[P].rev || 0 });   // xxxxxxxxxxx x xxxxxxxx
        else if (r.ok) jhSave(code, P, Object.assign({}, e, { etag: et, off: 0 }));
      } catch (x) { /* xxxxxxxxxxxxxxxxxxxxxxx */ }
    }
    return changed;
  }

  const isNet = e => navigator.onLine === false || !e || !e.status;
  const failText = e => (isNet(e) ? '離線，稍後再同步' : '同步失敗，稍後再試');
  // xx xx xxxxxxxxxxxxx xxx
  const errWhy = e => (isNet(e) ? '' : e.status === 413 ? '紀錄太大，雲端不收（413）' : e.status === 404 ? '找不到這台的同步碼（404）' : '雲端伺服器出錯（' + e.status + '），會自動再試');

  async function syncNow(mode) {
    mode = RANK[mode] ? mode : 'full';
    // xxxxxxxxxxxx kids-auth.js xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
    if (acctId() && (st.acct !== acctId() || !st.code)) return KA() ? bindAccount() : undefined;
    if (!st.code) return;
    if (running) { if (!want || RANK[mode] > RANK[want]) want = mode; return; }
    running = true; pusher.cancel(); clearTimeout(pollT); pollT = null; lastCheck = Date.now();
    const code = st.code, gen = touchGen;
    if (mode !== 'poll') setStatus('同步中…'); else paintCloud();
    try {
      const r = await exclusive(() => syncCore(code, mode, gen));
      if (r && !r.ok && !r.notFound) fails++; else { fails = 0; netDown = false; }
    } catch (e) {
      fails++; netDown = isNet(e); lastErr = errWhy(e);
      if (mode !== 'poll' || st.pending) { st.pending = true; saveSt(); }
      setStatus(failText(e));
    } finally {
      running = false;
      // xxxxxxxxxxxxxxxxxxxxxiOS xxxxxxxxkeepNext xxxxx keepalivexxxxxxx 300ms
      if (want) { const m = want; want = null; if (keepNext || !visible()) syncNow(m); else setTimeout(() => syncNow(m), 300); } else schedule();
      paintCloud();
    }
  }
  // xxxxxxxxxxxxxxxxxxxxxx40 xx80 xxxx 2 xxx
  // xxxxxxxxxxxxxxxxxxxxxxxxxxxx40 xxxxxxx 10 xx
  function schedule() {
    clearTimeout(pollT); pollT = null;
    if (!visible()) return;
    if (!st.code) { if (acctId() && KA() && !binding) pollT = setTimeout(() => { pollT = null; syncNow('full'); }, SA.backoff(Math.max(1, fails), SA.POLL_MS, BIND_MAX)); return; }
    pollT = setTimeout(() => { pollT = null; check('poll'); }, fails ? SA.backoff(fails, SA.POLL_MS, SA.BACKOFF_MAX) : SA.POLL_MS);
  }
  // xxxxxfocusxpageshowxxxxxxxxxxxxxxxGETxxxxxxxxxx PUTxxxxxxxxxxxxxxxxxxxxxxx
  // xxxxxxxxxxxxxxxxxx204 xxxxxxxxxxxxxxxxxxxxxxxx
  function check(why) {
    if (!st.code) { if (acctId() && why !== 'poll') syncNow('full'); return; }
    // visibilitychangexfocusxpageshow xxxxonline xxxxxxxxxx1.5 xxxxx 40 xxxxxxxxxxxxxxxxxxx syncNow x want xxxx
    if (why !== 'poll' && why !== 'online' && Date.now() - lastCheck < 1500) return;
    if (navigator.onLine === false) { netDown = true; paintCloud(); schedule(); return; }
    return syncNow(why === 'poll' && !dirty() ? 'poll' : 'full');
  }
  // xxxxxxxxxbfcache xxxxxxxxxxxx x xxxxxxxxxxxx
  function onShow(why) {
    keepNext = false;
    if (rawSnap() !== seenRaw) dataChanged();
    check(why); if (!pollT && !running) schedule();
  }
  // xxxx1.5 xxxxxxxxxxxxx 3 xxxxxxxxxxxxxxxx
  const pusher = SA.debouncer(() => syncNow('push'), { wait: SA.PUSH_WAIT, maxWait: SA.PUSH_MAX });
  function touch() { seenRaw = rawSnap(); if (!st.code) return; touchGen++; if (!st.pending) { st.pending = true; saveSt(); } pusher.trigger(); paintCloud(); }
  function now() { if (!st.code && !acctId()) return; pusher.cancel(); clearTimeout(nowT); nowT = setTimeout(() => syncNow('push'), 200); }
  // xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxPUT x keepalivex
  function flush() {
    if (!st.code) return;
    const had = pusher.pending(); pusher.cancel();
    if (!had && !dirty()) return;
    if (!st.pending) { st.pending = true; saveSt(); }
    keepNext = true; syncNow('push');
  }

  // ---------- xxxxxx ----------
  async function bindCore(mid) {
    const a = KA(), tok = a.token(), still = () => a.token() === tok && acctId() === mid;
    const g = await a.api('getSyncCode', { token: tok });   // xxxxkids-auth xxxxxxxx
    if (!still()) return { ok: false, changed: true };
    let acct = SM.normCode(g.sync_code);
    const dev = st.code || null, done = new Set();
    if (!acct) {
      let code = dev;
      if (!code) code = await backend.create();               // xxxxxxxxxx
      let r = await syncCore(code);                           // xxxxxxx
      if (r.notFound) { code = await backend.create(); r = await syncCore(code); }   // xxxxxxxxxxxxxxxx
      if (!r.ok) throw Object.assign(new Error('sync'), { status: 409 });
      done.add(code);
      if (!still()) return { ok: false, changed: true };
      const s = await a.api('setSyncCode', { token: tok, sync_code: code });
      acct = SM.normCode(s.sync_code) || code;                // xxxxxxxxxxxxxxxx
    }
    if (dev && dev !== acct && !done.has(dev)) await syncCore(dev);   // xxxxxxxxx B xxx
    if (!still()) return { ok: false, changed: true };
    // xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
    st = Object.assign(st.code === acct ? st : { pending: st.pending }, { code: acct, acct: mid }); saveSt();
    const r = await syncCore(acct);                           // xxxxxxxxxxxxx
    return { ok: !!r.ok, notFound: !!r.notFound };
  }
  function bindAccount() {
    const mid = acctId(); if (!mid) return Promise.resolve(null);
    if (binding) return binding;
    pusher.cancel(); setStatus('同步中…');
    binding = exclusive(() => bindCore(mid)).catch(e => {
      fails++; netDown = !!(e && e.code === 'network') || (!(e && e.code) && isNet(e));
      if (e && e.code) { lastErr = e.code === 'network' ? '' : '帳號綁定失敗（會員系統忙：' + e.code + '），會自動再試'; setStatus(e.code === 'network' ? '離線，稍後再同步' : '同步失敗，稍後再試'); }   // xxxxxxxxkids-auth apix
      else { lastErr = e && e.status === 409 ? '帳號綁定時一直跟別台撞在一起，會自動再試' : errWhy(e); setStatus(failText(e)); }
      return { ok: false, error: (e && (e.code || e.message)) || 'error' };
    }).then(r => { binding = null; if (r && r.ok) { fails = 0; netDown = false; } schedule(); paintCloud(); return r; });
    paintCloud();
    return binding;
  }
  // xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
  function uploadNow() { return acctId() ? bindAccount() : syncNow('full'); }

  // ---------- xxxxxxxxxxxxxxx----------
  // xxxxxxxxxxxxxsync.js xxxxxxxxx ../sync.js xxxxxxxx /Kids-Station/xxx /
  const SITE = (() => { try { return new URL('.', document.currentScript.src).href; } catch (e) { try { return new URL('.', location.href).href; } catch (e2) { return ''; } } })();
  const link = code => SITE + '#sync=' + code;
  async function generate() { const code = await backend.create(); st = { code }; saveSt(); await syncNow('full'); return code; }
  async function check1(code) {
    const c = SM.normCode(code); if (!c) throw new Error('同步碼格式不對：要 8 個英文字母或數字（像 ABCD-EFGH）');
    const r = await backend.get(c); if (!r) throw new Error('找不到這個同步碼，請再確認一次');
    return c;
  }
  async function pair(code) { const c = await check1(code); st = { code: c }; saveSt(); await syncNow('full'); return c; }
  function unpair() { pusher.cancel(); clearTimeout(pollT); pollT = null; cache = null; st = {}; saveSt(); setStatus(''); }
  // xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
  function localOnly() {
    const out = [], ks = [];
    try { for (let i = 0; i < localStorage.length; i++) ks.push(localStorage.key(i)); } catch (e) { }
    const any = re => ks.some(k => re.test(k || ''));
    if (any(/^hi_(?!timer$|parent$|cfg$)/)) out.push('勇者島遊戲存檔');
    if (any(/^hw_/)) out.push('方塊世界遊戲存檔');
    if (any(/^kids_town/)) out.push('小朋友鎮遊戲存檔');
    if (any(/^kids_writing$/)) out.push('作文寫的內容（完成幾題有同步）');
    if (any(/^kids_zh_(reading|idioms)$|^kids_mm_lit$/)) out.push('閱讀、成語、素養題組的開放題寫的字（分數有同步）');
    if (any(/^ke_settings$/)) out.push('這台的設定（聲音、字體、科目）');
    if (any(/^kids_bot_lib$|^kids_lab_ws$/)) out.push('機器人實驗室的程式庫和草稿（星星有同步）');
    return out;
  }
  const standalone = () => { try { return navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches); } catch (e) { return false; } };
  function info() {
    return { on: !!st.code, bound: bound(), lastAt: lastIso(), pending: !!st.pending, busy: running || !!binding, offline: netDown, fails, polling: !!pollT,
      err: lastErr, dirty: dirty(), lastUp: st.lastUp || null, lastDown: st.lastDown || null, tail: st.code ? String(st.code).slice(-2) : '', bytes: +st.bytes || 0, held: +st.held || 0, app: standalone() ? 'home' : 'browser', localOnly: localOnly() };
  }

  // ---------- xxxxxxxxxxxxxxxx xxxxxxxx xxxxxx xxxxxxxxxxxxx ----------
  let cloud = null, bubble = null, bubbleT = null, cssDone = false;
  function cloudCss() {
    if (cssDone) return; cssDone = true;
    const s = document.createElement('style');
    s.textContent = '.ks-cloud{display:inline-flex;align-items:center;gap:4px;min-height:44px;padding:4px 12px;margin-left:6px;border-radius:999px;border:2px solid var(--line,#f0e2c8);background:var(--card,#fff);color:var(--ink,#263445);font:600 .9rem/1.2 var(--font,-apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif);white-space:nowrap;cursor:pointer;box-shadow:0 2px 0 var(--line,#f0e2c8);touch-action:manipulation;-webkit-tap-highlight-color:transparent}'
      + '.ks-cloud .ks-t{font-size:.8rem;font-weight:600;color:var(--muted,#6b7785)}.ks-cloud.ks-busy .ks-t{color:var(--pri-text,#d96a22)}.ks-cloud.ks-off{background:var(--card-2,#f3f4f6)}.ks-cloud.ks-err{border-color:var(--pri,#e8a33c);background:var(--pri-soft,#fff6e0)}.ks-cloud.ks-err .ks-t{color:var(--pri-soft-ink,#8a4b00)}'
      + '.ks-cloud.ks-float{position:fixed;top:calc(8px + env(safe-area-inset-top));z-index:2147482000;margin:0}'
      + '#subjects .ks-cloud{order:1;flex:0 0 auto}'
      + '.ks-bub{position:fixed;z-index:2147482001;max-width:min(280px,calc(100vw - 16px));padding:8px 12px;border-radius:12px;background:#263445;color:#fff;font:500 .9rem/1.45 var(--font,-apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif);box-shadow:0 6px 18px rgba(38,52,69,.25)}'
      + '@media (max-width:600px){.ks-cloud .ks-t{display:none}.ks-cloud{padding:4px 10px}}';
    (document.head || document.documentElement).appendChild(s);
  }
  function cloudState() {
    if (netDown || navigator.onLine === false) return { i: '📴', t: '離線', cls: 'ks-off', long: '離線中' + (st.pending ? '：有紀錄還沒上傳，網路恢復後會自動補傳' : '：網路恢復後會自動同步') };
    if (binding || (running && status === '同步中…')) return { i: '⏳', t: '上傳中', cls: 'ks-busy', long: '正在上傳學習紀錄…' };
    if (lastErr) return { i: '⚠️', t: '沒同步', cls: 'ks-err', long: '沒同步：' + lastErr + (st.pending ? '。這台有紀錄還沒送出，不會不見' : '') };
    if (st.pending || pusher.pending()) return { i: '⏳', t: '上傳中', cls: 'ks-busy', long: '正在上傳學習紀錄…' };
    const ms = lastMs();
    return { i: '☁️', t: ms ? SA.ago(ms) : '同步', cls: '', long: ms ? '已同步・' + SA.ago(ms) : '還沒有同步過' };
  }
  function paintCloud() {
    if (!document.body) return;
    const chip = document.querySelector('.ka-chip');
    if (!(st.code || (lastErr && acctId())) || !chip) { if (cloud) { cloud.remove(); cloud = null; } hideBubble(); return; }   // xxxxxxxxxxxxxxxxxxxx xxxxxxxxxxxxxxxxx
    cloudCss();
    if (!cloud) { cloud = document.createElement('button'); cloud.type = 'button'; cloud.className = 'ks-cloud'; cloud.addEventListener('click', toggleBubble); }
    if (chip.classList.contains('ka-float')) {
      if (cloud.parentNode !== document.body) document.body.appendChild(cloud);
      cloud.classList.add('ks-float'); cloud.style.right = `calc(${chip.offsetWidth + 16}px + env(safe-area-inset-right))`;
    } else {
      if (cloud.previousElementSibling !== chip) chip.insertAdjacentElement('afterend', cloud);
      cloud.classList.remove('ks-float'); cloud.style.right = '';
    }
    const s = cloudState();
    cloud.className = 'ks-cloud' + (cloud.classList.contains('ks-float') ? ' ks-float' : '') + (s.cls ? ' ' + s.cls : '');
    const html = `${s.i}<span class="ks-t">${s.t}</span>`;
    if (cloud.innerHTML !== html) cloud.innerHTML = html;
    cloud.setAttribute('aria-label', '學習紀錄同步：' + s.long); cloud.title = s.long;
    if (bubble) fillBubble();
  }
  function fillBubble() {
    const s = cloudState(), last = lastIso();
    bubble.textContent = s.long + '\n最後同步：' + (last ? fmt(last) : '還沒有');
    bubble.style.whiteSpace = 'pre-line';
  }
  function hideBubble() { clearTimeout(bubbleT); if (bubble) { bubble.remove(); bubble = null; } }
  function toggleBubble(e) {
    if (e) e.preventDefault();
    if (bubble) { hideBubble(); return; }
    bubble = document.createElement('div'); bubble.className = 'ks-bub'; bubble.setAttribute('role', 'status'); fillBubble();
    document.body.appendChild(bubble);
    const r = cloud.getBoundingClientRect(), w = bubble.offsetWidth;
    bubble.style.top = Math.round(r.bottom + 6) + 'px';
    bubble.style.left = Math.round(Math.max(8, Math.min(window.innerWidth - w - 8, r.right - w))) + 'px';
    bubble.addEventListener('click', hideBubble);
    bubbleT = setTimeout(hideBubble, 4000);
  }

  window.KESync = { code: () => st.code || null, link, statusText, generate, check: check1, pair, unpair, touch, now, syncNow, backend,
    bindAccount, uploadNow, accountBound: bound, info, counts,
    hold: tag => gate.hold(tag), release: tag => gate.release(tag), held: () => gate.held(), _check: check };

  // xxxxxxxxxxxxEN0 x app.js j1DoneRecord xxxxxxx
  //   KidsJH.put('en', 'tb', 'en-g7a-u1', 85) x xx kids_done.tbxx KidsDone xx KidsDone.recordxxxxxxxxxxxxxxxxxxxid xxxxxxxx hanlin-5-u1xx false xx
  //   KidsJH.put('zh', 'u'|'m', 'hl-g7a-u4', xxx) x xx kids_jh_zhxxxx chinese/jh/jh.js saveZhxjzh xxxxx codec xxxxxxxxxxx id xxx false xx
  //   KidsJH.put('so', 'done'|'q', id, x) x kids_jh_so xxxsocial7/s7.jsxxKidsJH.put('sc', 'u', 'g7a3', xxx) x kids_jh_sc xxxmindmap.js jPutxx true xxxxxxxxxxxxxxxxxxx x01 xxx false
  //   KidsJH.get('en', 'tb') x { 'en-g7a-u1': {best,last,at}, x }xxxxxxx idxxget('so', 'q')xget('zh', 'u') x xx key xxxx
  //   KidsJH.adopt('kids_done_j1') x xxxxxxxxxxxxxkeyxxxxkids_done xxxxx kids_donexxx jen x idxx key xxxxxxxxx
  //   KidsJH.status() x ke_sync_jhxxxx etagxokxoffx
  const jhPart = sub => { const P = 'j' + sub; return (SM.JH_PARTS || {})[P] ? P : null; };
  const jhSec = (sub, sec) => { const P = jhPart(sub), s = P && SM.JH_PARTS[P].done; return s && s[sec] ? s[sec] : null; };
  const jhOwn = sub => { const P = jhPart(sub), s = P && SM.JH_PARTS[P]; return s && s.on && s.key && s.codec && s.codec.add ? s : null; };   // xxxxxxx codec xxxxxx keyxx zh x kids_jh_zhxxxxxx add xx syncmerge x xxxxxxxxx
  window.KidsJH = {
    put(sub, sec, id, val) {
      // xxxxxxxxkids_jh_<xx>xxxx codec.secsxzh 'u'x'm'xso 'done'x'q'xsc 'u'xxxxx codec.addxzh xxxxxsoxsc xxxxcodec xxxxx idxxx falsexxxxxxxxx
      const o = jhOwn(sub);
      if (o) {
        const c = ld(o.key, null), nx = o.codec.add(isObj(c) ? c : {}, sec, String(id || ''), val);
        if (!nx) return false; sv(o.key, nx); touch(); return true;
      }
      const f = jhSec(sub, sec); if (!f || !f(String(id || ''))) return false;
      if (window.KidsDone) { window.KidsDone.record(sec, id, val); return true; }
      const KC = window.KidsCompletion; if (!KC) return false;
      sv(K_DONE, KC.record(ld(K_DONE, {}), sec, id, val, Date.now())); touch(); return true;
    },
    get(sub, sec) {
      const w = jhOwn(sub); if (w && w.codec.secs.indexOf(sec) >= 0) { const c = ld(w.key, null), x = isObj(c) && c[sec]; return isObj(x) ? Object.assign({}, x) : {}; }   // x get('so', 'q') x kids_jh_so.q
      const f = jhSec(sub, sec), d = SM.normDone(ld(K_DONE, {}))[sec] || {}, o = {}; if (f) Object.keys(d).forEach(k => { if (f(k)) o[k] = d[k]; }); return o;
    },
    adopt(key) {
      const old = ld(key, null); if (!isObj(old)) return 0;
      const cur = ld(K_DONE, {}), add = {}; let n = 0;
      Object.keys(old).forEach(sec => { const f = jhSec('en', sec); if (!f || !isObj(old[sec])) return; add[sec] = {}; Object.keys(old[sec]).forEach(k => { if (f(k)) { add[sec][k] = old[sec][k]; n++; } }); });
      if (!n) return 0;
      const m = SM.mergeDone(cur, add); if (SM.canon(m) !== SM.canon(SM.normDone(cur))) { sv(K_DONE, m); touch(); }
      return n;
    },
    status: () => ld(K_JH, {})
  };

  // xxxxxx x xxxxxxxx x xxxxxxxxxxx
  document.addEventListener('visibilitychange', () => { if (visible()) onShow('visible'); else { clearTimeout(pollT); pollT = null; flush(); } });
  window.addEventListener('pagehide', flush);
  // xxxxxxxxxxxxxxxxxxiOS x bfcache xxxxxxxxxxxxxxxxxxx storage xx
  window.addEventListener('pageshow', e => { if (e && e.persisted) { lastCheck = 0; onShow('pageshow'); } });
  window.addEventListener('focus', () => check('focus'));
  window.addEventListener('online', () => { netDown = false; fails = 0; paintCloud(); check('online'); });
  window.addEventListener('offline', () => { netDown = true; paintCloud(); });
  // xxxxxxxxxxxxxxxxxxxxxxxxxScratch xxxxxxxxxxxxxxxx x xxxxx
  window.addEventListener('storage', e => {
    if (e.key === 'ke_sync' || e.key === null) { const o = st.code; st = ld('ke_sync', {}) || {}; if (st.code !== o) cache = null; setStatus(''); if (!st.code) { clearTimeout(pollT); pollT = null; } else if (!pollT && !running) schedule(); }
    if (e.key === 'kids_jwt' || e.key === null) { if (!acctId() && st.acct) unpair(); else if (acctId()) now(); }
    if (e.key && WATCH.indexOf(e.key) >= 0 && e.newValue !== e.oldValue) touch();
  });
  // xxxxxxxxxxxxxxxxxx xxxxxxxxxhold xxxxxxxx
  const tick = () => { paintCloud(); gate.tick(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick); else setTimeout(tick, 0);
  window.addEventListener('load', tick);
  setInterval(() => { if (visible()) tick(); }, 15000);
  // xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
  if (st.acct && !acctId()) unpair();
  // xxxxx#sync=ABCD-EFGH
  const m = (location.hash || '').match(/^#sync=([A-Za-z0-9-]+)/);
  if (m) {
    const go = h => { location.replace(h); if (app().render) app().render(); };
    const c = SM.normCode(decodeURIComponent(m[1]));
    if (!c) { alert('這個同步連結的同步碼不正確'); go('#home'); }
    else if (acctId()) { alert('已改用帳號自動同步：同一個帳號登入的 iPad、電腦，紀錄會自動合併，不需要同步連結。'); go('#parent/account'); setTimeout(() => syncNow('full'), 200); }
    else if (st.code === c) { go('#parent/account'); setTimeout(() => syncNow('full'), 200); }
    else if (confirm(`要把這台裝置跟同步碼 ${c} 連在一起嗎？\n兩台的作答紀錄、學會紀錄和錯題會合併在一起（不會刪掉這台的紀錄）。`)) {
      go('#parent/account');
      pair(c).then(() => app().render && app().render(), e => { alert(e.message || '連線失敗，請稍後再試'); });
    } else go('#home');
  } else if (st.code || acctId()) setTimeout(() => syncNow('full'), 200);   // xxxxxxxxxxxxxx 20 xxx
})();
