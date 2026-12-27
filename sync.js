/* sync.js — 裝置同步（iPad ↔ 電腦）：後端轉接 + 何時同步。合併規則在 syncmerge.js，計時零件在 syncauto.js。
   後端要換，只改下面 backend 的 create/get/put 三個函式。
   帳號自動同步（2026-10-09）：登入狀態下，同步碼跟著帳號走（會員後端 getSyncCode／setSyncCode，碼本身不顯示）。
   - 帳號有碼 A：裝置沒碼 → 改用 A；裝置是別的碼 B → 先把 B 的資料拉進本機，再改用 A。之後拉 A、跟本機合併、推回 A。
   - 帳號沒碼：裝置有碼 B → setSyncCode(B)；裝置沒碼 → 向 kids-sync 產生新碼、推本機全部紀錄，再 setSyncCode。
     （setSyncCode 帳號優先：別台先綁好了就回那一組，這台照上面「帳號有碼」改用它）
   - 合併一律用 syncmerge.js（聯集、不互蓋）；不碰學習幣（上傳舊紀錄不補發）。登出時 kids-auth.js 清掉 ke_sync。
   同步範圍（2026-10-09 擴充，文件 v3）：英文 ke_log／ke_agg／ke_learned／ke_mistakes／ke_progress（星星、回數）、
   社會／自然 kids_mm_progress／kids_mm_blanks、數學天平 tianping-eq-list-v2、Scratch kids_scratch_done。
   2026-10-11（文件 v4）：加各科錯題庫 kids_mistakes（社會、自然、數學、AI；kids-mistakes.js）。
   2026-10-20（文件 v5）：加單元完成用的補存紀錄 kids_done（課本考試、心智圖考考自己／練習題、天平、短除法、應用題、AI；completion.js 判定）。
   2026-11-02（文件 v9）：加每日學習統計 kids_daily（kids-daily.js，家長頁；每台裝置各記自己的計數）。
   不同步：登入（kids_jwt、kids_member、kids_quota、kids_vchk）、學習幣（kids_coin_*）、設定（ke_settings〔只有 📚 教科書版本 tbv／tbn 經 pg 同步〕、kids_mm_ui、ks_parent_pin）、
   流量（kids_vid、kids_hit）、遊戲存檔（hi_*、hw_*）、推算出來的 ke_correct（從 log＋agg 重算）。
   心智圖／天平是 iframe 開在首頁裡：同網域的子框直接借用首頁的 KESync（同一個分頁只跑一份同步）。
   自動即時同步（2026-10-19）：
   - 上傳：任何紀錄變動（touch；別的分頁／子框寫進同步範圍的 localStorage 也算）→ 1.5 秒內沒有新變動就送、最晚 3 秒一定送。
     上傳先用「上次跟伺服器對到的版本」合併後直接 PUT（If-Match）；被別台先改過（412）才 GET、合併再 PUT，最多重試 3 次。
     頁面藏起來／關掉（visibilitychange hidden、pagehide）立刻送一次；PUT 用 fetch keepalive（iOS Safari 切走 App 也送得出去，64KB 以內）。
   - 下載：有同步碼、頁面看得到時每 20 秒問一次（GET ?since=<ETag>，伺服器沒變回 204、不合併）；回到前景、focus、重新連上網路立刻問。
     頁面藏起來就停；連續失敗 40 秒、80 秒、最多 2 分鐘再試。
   - 合併到新資料：馬上重讀資料（KEApp.reloadData、'kesync-data' 事件），畫面重畫的 'kids-sync-updated' 事件（首頁＋同網域子框）
     作答中先不發（KESync.hold／release；英文作答頁由 app.js 掛），這一輪結束才發。
   - 頁角（登入小元件旁）小雲朵：☁️ 已存好（點一下看幾分鐘前存的）、⏳ 上傳中、📴 離線（恢復後自動補傳）；點一下看最後同步時間。
   2026-11-19 跨裝置進度對不上（家長：三台都按「立刻上傳並同步」還是不一樣；兩台 iPad 都是主畫面 App）：
   - 同步範圍加 pg（syncmerge.js：漫畫看過的話、動畫教學、作文完成、英檢成績／模擬考／寫作口說、社會自然單元測驗與段考模擬、
     素養題組、閃卡、應用題分級、國語閱讀／成語的最佳％與次數），本機 key 照舊、只是讀寫時轉成 pg；舊版會丟掉 pg，新版下次同步從本機補回。
   - 回前景（visibilitychange）、focus、pageshow（bfcache 還原）、online 一律完整同步（GET＋合併＋需要才 PUT），不再只問「伺服器有沒有變」；
     別頁（整頁開的漫畫、帳號頁）趁這頁凍結時改了本機紀錄 → 回來時發 'kids-sync-updated'，畫面重畫。輪詢時本機有變（rawSnap 跟上次同步後不同）也改完整同步。
   - 藏起來／關掉：本機有變就立刻送（keepalive）；剛好有一次在送，送完不等 300ms 馬上接著送、也帶 keepalive。超過 keepalive 上限的大文件照常送，
     沒送到就留「待上傳」，回到前景完整同步時補送。
   - 雲朵多一種 ⚠️ 沒同步（附原因：伺服器錯誤、紀錄太大、找不到同步碼、一直跟別台衝突、帳號綁定失敗）；帳號頁列上次上傳／下載成功時間、待送、同步碼後兩碼、主畫面 App／Safari、只在這台的資料。
   - 帳號綁定失敗：輪詢也會重試（40 秒起倍增、最多 10 分鐘，不一直打 GAS）；綁定時保留「待上傳」。
   - 沒載 kids-auth.js 的頁面（漫畫）：照 kids-daily.js 的規則讀本機的票確認還是同一個帳號，只跟已綁定的碼同步、不綁定也不解除綁定。
   2026-12-03 國中分區（kids-member/docs/JH_CHINESE_SPEC.md §4-7；合併規則 syncmerge.js JH_PARTS／syncPart，後端 kids-sync ?part=）：
   - 照 SM.jhOn()（jzh＝國文 kids_jh_zh＋jc: 錯題、jen＝國一、國二英文 done.tb＋國二題目的 ke（ke_agg／ke_learned 裡 tb:en-g8*）、
     jso＝社會 kids_jh_so＋s7: 錯題、jsc＝自然 kids_jh_sc＋g7a3|… 錯題、jma＝國二、國三數學）同步 kids-sync/v1/<碼>.<part>.json。
     kids_jh_<科碼>_<用途>（kids_jh_zh_text、kids_jh_sc_loc…）是只在本機的 C 類，永遠不讀、不加進 WATCH。
   2026-12-23 五份分區同一套規則（jma 先用，之後 jzh／jen／jso／jsc 也改成這樣）：
   - 分區先（五份同時）、主文件後；主文件只拿掉「這次讀回或寫成功的分區裡真的有、而且一樣新」的項目，放不下的錯題留在主文件。本機永遠全部留著。
   - 一份最多等 4 秒，還沒回來就讓主文件和其他科先走，那份在背景繼續。失敗、逾時、讀到不認得的內容：主文件照手上那版分區拿掉、但雲端主文件已經有的不動（沒有就整科帶著）、標待上傳、雲朵 ⚠️ 寫哪一科；輪詢隔 20 秒、40 秒…最多 2 分鐘再試。
   - 關頁那次不等（正在等分區時才關頁也一樣）：主文件照手上那版先送，有變的分區同一刻一起送（keepalive 加起來不超過 64KB）。kids_jh_<科碼> 自己的進度、英文做過幾次只有分區帶得動，那一份沒送到就等下次開。
   - 換同步碼（綁定帳號）：舊碼有分區沒讀到就先不換，等下次重試。
   - 只差「國中項目該不該在主文件」不重寫：輪詢一律不為這個寫，其他時候每台為搬家寫一次（cut）。
   - 要跑哪幾份：讀到過（有 etag）、本機有它的項目、上次失敗；都沒有的，該科國中年級登記檔有 ready 才在完整同步時問，輪詢每 3 分鐘全部問一次（頁面一直開著也看得到別台第一次做的），上傳不問；換帳號全部問。
   - ke_sync_jh＝{ <part>: { c:同步碼, etag, ok, r:分區內容版次, cut } }（C 類，不同步）。ok、r 這版只寫不看：退回舊版時它靠這兩個決定主文件要不要拿掉。
   - 給各頁的介面 window.KidsJH：put('en','tb',id,%)／put('zh','u'|'m',id,那一筆)／put('so','done'|'q',id,值)／put('sc','u',單元,那一筆)／get(科,節)／adopt(舊本機 key)／status()（見檔尾）。
   2026-12-06 同步文件不帶會員識別：Scratch 本機 key '<帳號>|<堂>' 上傳前拿掉前綴、寫回本機再加上目前帳號的（scrIds／scrStrip；雲端舊 key 經 opts.fix 併進來、下次 PUT 寫成新格式）。 */
(function () {
  'use strict';
  // 子框（首頁裡的心智圖、天平）：首頁已經有 KESync 就借用它，不再自己跑一份
  try { const t = window.top; if (t !== window && t.location.origin === location.origin && t.KESync) { window.KESync = t.KESync; window.KidsJH = t.KidsJH; return; } } catch (e) { }
  const SM = window.KESyncMerge, SA = window.KESyncAuto;
  // 測試專用：只有在本機（localhost／127.0.0.1）開網頁時，才接受測試程式注入的 window.__KIDS_TEST_SYNC_URL；正式站一律忽略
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
  const KEEPALIVE_MAX = 60000; let kaUse = 0;   // fetch keepalive 的內文上限是 64KB（同時送出中的全部加起來：關頁時主文件和分區一起送）

  // ---------- 後端轉接（kids-sync：Vercel 函式＋專用 Blob store）----------
  const backend = {
    async create() { const r = await fetch(API, { method: 'POST' }); if (!r.ok) throw httpErr(r); return (await r.json()).code; },
    // since＝手上那份的 ETag：伺服器沒變回 204（舊版回 304 也認）→ {notModified}；不是自訂標頭，瀏覽器不用先送預檢
    // part（國中分區，例 'jen'）：同一個同步碼的另一份文件；沒帶＝主文件（跟以前一樣）
    async get(code, since, part) {
      const r = await fetch(API + '?code=' + encodeURIComponent(code) + (part ? '&part=' + part : '') + (since ? '&since=' + encodeURIComponent(since) : ''), { cache: 'no-store' });
      if (r.status === 404) return null;
      if (since && (r.status === 204 || r.status === 304)) return { notModified: true, etag: tagOf(r) || since };
      if (!r.ok) throw httpErr(r);
      // 瀏覽器拿到的 ETag 會被邊緣壓縮改成弱 ETag（W/…），優先用原樣的 X-Sync-Etag
      return { doc: await r.json(), etag: tagOf(r) };
    },
    async put(code, doc, etag, keepalive, part) {
      const h = { 'Content-Type': 'application/json' }; if (etag) h['If-Match'] = etag;
      const body = JSON.stringify(doc), o = { method: 'PUT', headers: h, body }, n = byteLen(body);
      if (n > (SM.SERVER_MAX || 1048576)) throw Object.assign(new Error('too large'), { status: 413 });   // 12-08c：伺服器上限 1,048,576 B，超過的一律不送（主文件、分區都是）
      if (keepalive && kaUse + n < KEEPALIVE_MAX) { o.keepalive = true; kaUse += n; }
      let r; try { r = await fetch(API + '?code=' + encodeURIComponent(code) + (part ? '&part=' + part : ''), o); } finally { if (o.keepalive) kaUse -= n; }
      if (r.status === 412 || (part && r.status === 409)) return { conflict: true }; if (!r.ok) throw httpErr(r);   // 分區 409＝主文件還沒有：當衝突重試（最多 3 次）
      return { etag: tagOf(r) };
    }
  };

  // ---------- 本機資料（同步：各科練習紀錄；設定、登入、學習幣不同步）----------
  const ld = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 空間不足 */ } };
  const has = k => { try { return localStorage.getItem(k) != null; } catch (e) { return false; } };
  // 內容一樣就不寫（避免別的分頁／子框收到沒意義的 storage 事件）
  const svIf = (k, v) => { try { const s = JSON.stringify(v); if (localStorage.getItem(k) !== s) localStorage.setItem(k, s); } catch (e) { } };
  const K_MM = 'kids_mm_progress', K_MMB = 'kids_mm_blanks', K_EQ = 'tianping-eq-list-v2', K_EQS = 'ke_sync_eq', K_SCR = 'kids_scratch_done', K_PROG = 'ke_progress', K_CTR = 'ke_sync_ctr', K_MK = 'kids_mistakes', K_DONE = 'kids_done', K_DD = 'kids_daily', K_DG = 'kids_daily_goal', K_RG = 'kids_daily_range';
  // 同步範圍裡的 localStorage：別的分頁／子框（Scratch 講義、心智圖、天平）寫進來 → 也算變動，排一次上傳
  // pg（2026-11-19）：各頁自己存的進度 key → syncmerge.js pgFromLocal／pgApply 的名字
  const PG_KEYS = { comic: 'kids_comic', anim: 'kids_anim', writing: 'kids_writing', gept: 'kids_gept', exam: 'kids_mm_exam', lit: 'kids_mm_lit', cards: 'kids_mm_cards', wordLv: 'kids_word_lv', zhRead: 'kids_zh_reading', zhIdiom: 'kids_zh_idioms', geoQ: 'kids_geo_q', mg: 'kids_mg', er: 'kids_en_reading', lab: 'kids_lab', labOk: 'kids_lab_ok', fin: 'kids_fin_step', tbv: 'ke_settings' };   // tbv：📚 教科書版本（2026-12-04，只同步 ke_settings.tbv／tbn；不進 WATCH，textbook-versions.js choose() 自己 touch）   // fin：⭐ 財商每題答對幾次（2026-12-03，只同步 ok；c／p 半完成狀態只留本機）   // labOk：⭐ AI 小課堂每題答對幾次（2026-12-03，只同步 '<課>|<題>'；實驗室關卡次數只留本機）   // lab：🤖 機器人實驗室每關星星（2026-12-02，只同步 s）   // er：英文閱讀只同步 p（照順序完成到第幾篇，2026-11-24）；geoQ：地理每題答對幾次（2026-11-21）；mg：數學年級單元每題答對幾次（2026-11-24 只同步線對稱 g5a7）
  // 國中分區各科自己的 key（kids_jh_<科碼>）只加 on 的、而且只加 JH_PARTS 寫明的名字；kids_jh_zh_text 這類只在本機的 C 類 key 永遠不加（不用前綴掃）
  const JH_ON = SM.jhOn ? SM.jhOn() : [];   // 國中分區：這版同步的分區（配到沒有分區的舊 syncmerge.js 時＝沒有，照舊只同步主文件）
  const WATCH = ['ke_log', 'ke_agg', 'ke_learned', 'ke_mistakes', K_PROG, K_MM, K_MMB, K_EQ, K_SCR, K_MK, K_DD, K_DG, K_DONE].concat(Object.values(PG_KEYS).filter(k => k !== PG_KEYS.tbv), JH_ON.map(P => SM.JH_PARTS[P].key).filter(Boolean));
  const readPg = () => { const o = {}; Object.keys(PG_KEYS).forEach(n => { o[n] = ld(PG_KEYS[n], {}); }); return o; };
  // 同步範圍的原始字串：跟上次同步後不同＝這台有還沒送出的變動（別頁趁這頁凍結時寫的也抓得到）
  const rawSnap = () => { try { return WATCH.map(k => localStorage.getItem(k) || '').join('\u0001'); } catch (e) { return ''; } };
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  // 英文星星／回數：每台裝置一個 id，ke_sync_ctr＝{dev, ctr:上次同步後全部裝置的數字}；這台自己的＝本機總數－別台的
  function ctrMeta() { let m = ld(K_CTR, null); if (!isObj(m) || typeof m.dev !== 'string' || !m.dev) { m = { dev: 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), ctr: {} }; sv(K_CTR, m); } if (!isObj(m.ctr)) m.ctr = {}; return m; }
  function localCtr() {
    const m = ctrMeta(), P = ld(K_PROG, {}) || {}, o = {};
    Object.keys(m.ctr).forEach(d => { if (d !== m.dev) o[d] = m.ctr[d]; });
    const s = SM.ctrSum(o); o[m.dev] = { stars: Math.max(0, (+P.stars || 0) - s.stars), quizzes: Math.max(0, (+P.quizzes || 0) - s.quizzes) };
    return o;
  }
  // 天平題目清單：本機清單＋ke_sync_eq（上次的清單狀態）→ eq；有變（新增／刪除／換順序）就先記下來，同一次同步裡讀幾次都一樣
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
    // 社會／自然：同步到的單元整個換成合併結果；'_' 開頭的（示範時鐘）留著
    if (Object.keys(d.mm || {}).length) { const p = ld(K_MM, {}); svIf(K_MM, Object.assign(isObj(p) ? p : {}, d.mm)); }
    if (Object.keys(d.mmBlanks || {}).length) { const b = ld(K_MMB, {}); const bo = isObj(b) ? b : {}; svIf(K_MMB, Object.assign(bo, SM.expandBl(d.mmBlanks, bo))); }   // v7／v8 文件裡是壓縮字串（v8 計數封頂、熟練只留旗標），本機照舊存完整物件：本機那筆沒輸就留本機的
    // 天平：清單＝合併後還活著的題（照合併後的順序）；本機本來沒有清單、合併後也是空的就不建
    const eq = d.eq || SM.normEq(null);
    sv(K_EQS, eq);
    if (eq.items.length || has(K_EQ)) {
      const want = eq.items.map(it => ({ q: it.q, own: !!it.own })), cur = ld(K_EQ, null);
      if (!(cur && Array.isArray(cur.items) && JSON.stringify(cur.items.map(it => ({ q: it && it.q, own: !!(it && it.own) }))) === JSON.stringify(want))) svIf(K_EQ, { v: 2, items: want });
    }
    const scr = SM.scrIn(d.scratch, scrIds().cur);   // 文件裡是 '<堂>'：加上目前帳號的前綴才是講義認得的 key（沒登入就不寫）
    if (Object.keys(scr).length) { const s = ld(K_SCR, {}); svIf(K_SCR, Object.assign(isObj(s) ? s : {}, scr)); }
    // 錯題庫（社會／自然／數學／AI）：合併結果已含本機全部（聯集＋墓碑），整份換掉；本機沒有、合併後也是空的就不建
    if (Object.keys(d.mk || {}).length || has(K_MK)) svIf(K_MK, d.mk || {});
    // 單元完成紀錄：合併結果已含本機全部（取大／聯集），整份換掉；本機沒有、合併後也是空的就不建
    // 國語閱讀第二批（zhL-26～75）、成語故事第二批（cy101～300、cyr／cyu 11～30）的完成時間不在文件裡（syncmerge.js docDone）：本機原本的照留，別台 pg 最佳 % ≥ 70 的補上（zhDoneBack）
    const pgB = SM.pgApply(d.pg, readPg());
    const dn = SM.zhDoneBack(d.done || {}, ld(K_DONE, {}), Object.assign({}, ld(PG_KEYS.zhRead, {}), pgB.zhRead), Object.assign({}, ld(PG_KEYS.zhIdiom, {}), pgB.zhIdiom));
    if (Object.keys(dn).some(k => dn[k] && Object.keys(dn[k]).length) || has(K_DONE)) svIf(K_DONE, dn);
    // 每日學習統計：合併結果已含本機全部（各欄取大），整份換掉
    if (Object.keys(d.dd || {}).length || has(K_DD)) svIf(K_DD, d.dd || {});
    if (Object.keys(d.dg || {}).length || has(K_DG)) svIf(K_DG, d.dg || {});
    // 12-11a 最近 14 天練了哪些單元／組（du）：存在練習範圍 kids_daily_range 的 s（不開新 key）；其他欄位（d、u、c）不動
    if (Object.keys(d.du || {}).length) { const R0 = ld(K_RG, {}), R = isObj(R0) ? R0 : {}; R.s = SM.mergeDu(R.s, d.du); svIf(K_RG, R); }
    // 各頁自己的進度（pg）：只補上、變大，本機的細節（作文內容、開放題、時間）都留著
    const pp = SM.pgApply(d.pg, readPg()); Object.keys(pp).forEach(n => svIf(PG_KEYS[n], pp[n]));
    // 星星／回數：本機總數＝全部裝置加總
    const m = ctrMeta(); m.ctr = d.ctr || {}; sv(K_CTR, m);
    const tot = SM.ctrSum(m.ctr), P0 = ld(K_PROG, null), P = isObj(P0) ? P0 : {};
    if (P0 || tot.stars || tot.quizzes) { P.stars = tot.stars; P.quizzes = tot.quizzes; svIf(K_PROG, P); }
  }
  // 本機紀錄數量（帳號頁顯示）：學會了幾項、作答幾筆（含壓縮過的舊紀錄）、錯題幾題、社會／自然背架構過了幾關
  function counts() {
    const L = ld('ke_learned', {}) || {}, M = ld('ke_mistakes', {}) || {}, log = ld('ke_log', []), a = (ld('ke_agg', {}) || {}).agg || {}, P = ld(K_MM, {}) || {};
    let answered = Array.isArray(log) ? log.length : 0; Object.keys(a).forEach(q => { answered += +(a[q] && a[q].n) || 0; });
    const passed = s => Object.keys(P).filter(k => k.indexOf(s + ':') === 0).reduce((n, k) => n + Object.keys((P[k] && P[k].passedAt) || {}).length, 0);
    return { learned: Object.keys(L).filter(k => L[k] && L[k].at).length, answered, mistakes: Object.keys(M).filter(k => M[k] && !M[k].d).length,
      social: passed('social'), science: passed('science') };
  }

  // ---------- 帳號（kids-auth.js）----------
  const KA = () => window.KidsAuth;
  function tokenSub(t) { try { let p = String(t || '').split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); while (p.length % 4) p += '='; return String(JSON.parse(atob(p)).sub || ''); } catch (e) { return ''; } }
  // 現在登入的帳號（票的 sub）；沒登入或會員後端沒上線＝''
  function acctId() {
    const a = KA();
    if (a) { try { return a.configured() && a.isLoggedIn() ? tokenSub(a.token()) || 'me' : ''; } catch (e) { return ''; } }
    // 沒載 kids-auth.js 的頁面（漫畫）：照 kids-daily.js loggedIn() 的規則看本機的票有沒有過期（只讀不驗簽）；只拿來確認還是同一個帳號
    try {
      const t = localStorage.getItem('kids_jwt'); if (!t) return '';
      let e = +((ld('kids_member', null) || {}).exp) || 0;
      if (!e) { try { let p = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); while (p.length % 4) p += '='; e = +JSON.parse(atob(p)).exp || 0; } catch (x) { e = 0; } }
      return !e || e > Date.now() / 1000 ? tokenSub(t) || 'me' : '';
    } catch (e) { return ''; }
  }
  // Scratch 完成紀錄的帳號前綴（2026-12-06，syncmerge.js scrOut／scrIn）：cur＝講義現在寫的前綴（同 kids-coins.js curMid），ids＝這個帳號以前可能用過的前綴
  function scrIds() {
    if (!acctId()) return { cur: '', ids: [] };
    let t = '', m = null; const a = KA();
    try { if (a) { t = a.token(); m = a.member(); } else { t = localStorage.getItem('kids_jwt') || ''; m = ld('kids_member', null); } } catch (e) { }
    const s = tokenSub(t), mm = isObj(m) ? m : {};
    return { cur: s || String(mm.member_id || mm.pub_id || mm.email || ''), ids: [s, mm.member_id, mm.pub_id, mm.email] };
  }
  let scrDropLogged = false;   // 一頁只記一次（readLocal 一次同步會叫好幾次）；不印 key 本身（可能含 email）
  function scrStrip(x) {
    const r = SM.scrOut(x, scrIds().ids);
    if (r.drop && !scrDropLogged) { scrDropLogged = true; try { console.info('[sync] Scratch 完成紀錄有 ' + r.drop + ' 筆不屬於目前帳號，不套用、也不上傳'); } catch (e) { } }
    return r.scratch;
  }
  const scrFix = d => Object.assign({}, d, { scratch: scrStrip(d.scratch) });

  // ---------- 狀態 ----------
  let st = ld('ke_sync', {}) || {}, running = false, status = '', chain = Promise.resolve(), binding = null;
  let cache = null;          // {code, etag, doc}：上次跟伺服器對到的版本（只放記憶體；輪詢的 since、上傳的 If-Match 都靠它）
  let want = null;           // 同步進行中又被叫：做完再跑一次（取最強的那種）
  let touchGen = 0;          // 變動計數：同步途中又有新變動，就不清「待上傳」
  let fails = 0, netDown = false, lastOk = 0, lastCheck = 0, pollT = null, nowT = null, keepNext = false, hurry = null;   // hurry：還在等分區時頁面藏起來了 → 不等了
  let lastErr = '';          // 沒同步的原因（雲朵 ⚠️、帳號頁）；成功一次就清掉
  let lastRaw = null;        // 上次同步成功後本機同步範圍的原始字串（dirty 用）
  let seenRaw = rawSnap();   // 這一頁上次畫畫面時的本機字串：回到前景發現被別頁改過 → 通知重畫
  const BIND_MAX = 10 * 60 * 1000;   // 帳號綁定失敗後重試最久隔 10 分鐘（GAS 有配額，不要一直打）
  let owe = false;           // 「待上傳」只是因為某份分區沒同步好（主文件已經帶著它的錯題、完成紀錄）：輪詢照平常問，不用每次整份重來
  const dirty = () => (!!st.pending && !owe) || pusher.pending() || (lastRaw != null && rawSnap() !== lastRaw);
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
  // 同一時間只跑一件同步工作（一般同步、帳號綁定排隊進行）
  function exclusive(fn) { const p = chain.then(fn, fn); chain = p.catch(() => { }); return p; }

  // ---------- 畫面更新（作答中先不發，這一輪結束才發）----------
  function announce() {
    const fire = w => { try { w.dispatchEvent(new w.CustomEvent('kids-sync-updated', { detail: { at: Date.now() } })); } catch (e) { } };
    fire(window);
    try { for (let i = 0; i < window.frames.length; i++) { try { const f = window.frames[i]; if (f.location.origin === location.origin) fire(f); } catch (e) { } } } catch (e) { }
  }
  const gate = SA.gate({ deliver: () => setTimeout(announce, 0) });
  function dataChanged() {
    seenRaw = rawSnap();
    try { const A = app(); if (A.reloadData) A.reloadData(); else if (A.reload) A.reload(); } catch (e) { }   // 資料層馬上重讀（作答中寫回本機才不會蓋掉別台的）
    try { window.dispatchEvent(new CustomEvent('kesync-data')); } catch (e) { }
    gate.offer();
  }

  // 跟 code 同步一次（拉 → 合併 → 寫本機 → 推）；code 是目前這台的碼才更新狀態
  // mode：full＝GET（since 手上的版本）＋合併＋需要才 PUT；push＝先拿手上的版本合併直接 PUT（412 再 GET）；poll＝伺服器沒變就結束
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
      // 藏起來時送的一律 keepalive（iOS 切走 App／鎖螢幕：頁面凍結前送得出去）
      put: async (c, d, et) => {
        const r = await backend.put(c, d, et, keepNext || !visible());
        if (r && !r.conflict) { cache = r.etag ? { code: c, etag: r.etag, doc: d } : null; if (c === st.code) st.lastUp = new Date().toISOString(); }
        return r;
      },
      readLocal, writeLocal
    };
    // 分區先、主文件後：主文件只拿掉這次讀回或寫成功的分區裡真的有的。關頁時（flush）頁面馬上凍結：主文件照手上那版分區拿掉、先送，分區接著同時送；正在等分區時才關頁也一樣，不等了
    const quick = keepNext || !visible(), ps = quick ? null : syncParts(code, JH_ON, mode), docs = {}; let hid = false, got = null;
    if (ps) { got = await Promise.race([ps, new Promise(r => { hurry = () => { hid = true; r(null); }; })]); hurry = null; }
    const k = cache && cache.code === code && cache.etag ? cache : null;
    const opts = (mode === 'push' || hid) && k ? { cached: { doc: k.doc, etag: k.etag } } : mode === 'poll' ? { lazy: true } : {};
    opts.fix = scrFix;   // 雲端文件裡舊的 '<帳號>|<堂>'：對到這個帳號的併進來，下一次 PUT 改寫成 '<堂>'；別人的丟掉
    JH_ON.forEach(P => { const c = jhCache[code + '.' + P]; if (c && c.doc) docs[P] = c.doc; });
    const have = Object.keys(docs), laxP = have.filter(P => jhEntry(code, P).cut); const sure = have.filter(P => got && !got.bad.includes(P)), held = have.filter(P => !sure.includes(P));   // sure＝這次確認過的；held＝只有手上的舊版
    if (have.length) opts.strip = (d, now) => SM.stripJH(SM.stripJH(d, sure, docs), held, docs, now);
    // 只差國中項目「該不該在主文件」不重寫：輪詢一律不為這個寫（舊版裝置會整科拿掉、連不到分區的會整科放回來，不然兩台開著就一直互相改寫），其他時候每台為搬家寫一次（cut）
    if (JH_ON.length && mode === 'poll') opts.lax = d => SM.stripJH(d, JH_ON, 'all'); else if (laxP.length) opts.lax = d => SM.stripJH(d, laxP, docs);
    const main = SM.syncOnce(io, code, opts), parts = ps || syncParts(code, JH_ON, mode);
    let r; try { r = await main; } catch (e) { if ((await parts).changed) dataChanged(); throw e; }
    const pr = await parts;
    // 這台很久沒開、手上還是「沒畢業」的舊版：分區先寫，畢業記號卻只在主文件（分區只留 150 個）→ 主文件讀回來後馬上再對一次分區（沒變就不連線）
    const again = !quick && r.ok && r.changedLocal ? have.filter(P => !pr.bad.includes(P)) : [];
    if (again.length) { const x = await syncParts(code, again, 'push'); pr.changed = pr.changed || x.changed; pr.bad.push(...x.bad); }
    if (pr.changed) r.changedLocal = true;
    if (r.ok && !r.notModified) have.forEach(P => { const e = jhEntry(code, P); if (!e.cut) jhSave(code, P, Object.assign({}, e, { cut: 1 })); });
    if (r.bytes != null && code === st.code) { st.bytes = r.bytes; st.held = r.held || 0; }   // 12-08c 家長頁「同步大小」、「部分舊錯題只存在這台」（只存本機 ke_sync，不是同步欄位）
    r.unread = pr.unread;
    if (r.changedLocal) dataChanged();
    if (code === st.code) {
      if (r.notFound) { cache = null; lastErr = '找不到這台的同步碼，要重新登入或配對'; setStatus('找不到這個同步碼，請重新配對'); }
      else if (r.tooBig) { st.pending = true; saveSt(); lastErr = '紀錄太大，雲端不收（超過 1 MB）'; setStatus('紀錄太大，沒同步'); }
      else if (!r.ok) { st.pending = true; saveSt(); lastErr = '一直跟別台的上傳撞在一起，稍後會再試'; setStatus('同步衝突，稍後再試'); }
      else {
        const clear = gen == null || gen === touchGen, bad = JH_ON.filter(P => pr.bad.includes(P)).map(P => JH_NAME[P] || P).join('、');   // clear＝同步途中沒有新變動；有的話還是「待上傳」
        if (clear) lastRaw = rawSnap();
        owe = !!bad && clear;
        if (bad) { st.pending = true; lastErr = bad + '的紀錄還沒同步好，會自動再試'; saveSt(); setStatus(bad + '還沒同步，稍後再試'); }
        else {
          lastOk = Date.now(); lastErr = '';
          if (!r.notModified || (clear && st.pending) || !st.lastAt) { st.lastAt = new Date().toISOString(); if (clear) st.pending = false; }
          saveSt();   // lastUp／lastDown 也存起來（帳號頁看）
          setStatus('已同步 ' + fmt(lastIso()));
        }
      }
    }
    return r;
  }
  // ---------- 國中分區（JH_CHINESE_SPEC §4-7）----------
  const K_JH = 'ke_sync_jh', JH_NAME = { jzh: '國中國文', jen: '國中英文', jso: '國中社會', jsc: '國中自然', jma: '國二、國三數學' }, JH_WAIT = 4000, JH_DEAD = 30000, JH_ASK = 180000;
  let jhAsked = 0;   // 上次問「還沒讀到過的分區」的時間
  const jhCache = {}, jhRun = {}, jhBad = {};   // 都用「同步碼.分區」當 key：jhCache＝跟伺服器對到的那版；jhRun＝還沒回來的那次；jhBad＝連續失敗 {n, next}（只擋輪詢：第一次失敗下次輪詢就再試，之後隔 40 秒起倍增、最多 2 分鐘；上傳、回到這一頁一律馬上試）
  // 分區 P 的本機資料：錯題、課本考試（照 id 切）＋該科自己的 kids_jh_<科碼> 經 codec 壓成 d（只讀 JH_PARTS 寫明的 key）
  //   jen（ke）沒有自己的 key：國二題＋國一、國二新文法字根（g:／grammar:／r:／root:g7a-…g8b-，rev 2）的 ke 從 ke_agg／ke_learned 切（normPart 做）
  const keLocal = () => ({ agg: (ld('ke_agg', {}) || {}).agg || {}, learned: ld('ke_learned', {}) || {} });
  const readJH = P => { const s = SM.JH_PARTS[P] || {}, o = { mk: ld(K_MK, {}), done: ld(K_DONE, {}) }; if (s.key && s.codec) o.d = s.codec.pack(ld(s.key, null)); return s.ke ? Object.assign(o, keLocal()) : o; };
  function jhEntry(code, P) { const s = ld(K_JH, {}), e = isObj(s) && s[P]; return isObj(e) && e.c === code ? e : {}; }   // 換了同步碼＝當沒寫過
  function jhSave(code, P, e) { const s = ld(K_JH, {}); const o = isObj(s) ? s : {}; o[P] = Object.assign({ c: code }, e); sv(K_JH, o); }
  // 讀過、有本機紀錄、上次失敗 → 一定同步；沒有那一科紀錄的孩子：完整同步才問一次，上傳不問，輪詢每 JH_ASK 一次（mode＝ask）和換帳號（mode 沒給）全部問
  function jhWant(code, P, mode) {
    if (!mode || mode === 'ask' || jhEntry(code, P).etag || jhBad[code + '.' + P]) return true;
    const G = window.KidsGrades, sub = SM.JH_PARTS[P].subj;
    try { if (mode === 'full' && G && G.TRACKS.some(t => t !== 'G5' && G.ready(sub, t))) return true; } catch (x) { }
    const p = SM.normPart(readJH(P), P); return !!(p.mk || p.done || p.d);
  }
  // 分區合併結果聯集補回本機的 kids_mistakes／kids_done／kids_jh_<科碼>／（jen）ke_agg、ke_learned（本機有的不會少）；有變回 true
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
  // 同步一份分區 → { ok, read：讀到了, changed：本機有變 }，不會丟錯
  async function runPart(code, P, mode) {
    const ck = code + '.' + P, at = st.code, x = { ok: false, read: false, changed: false }; let held = mode === 'push';   // 上傳：先拿手上的版本直接 PUT，412 再 GET（同主文件）
    const io = {
      get: async (c, p) => {
        const k = jhCache[ck]; if (held && k) { held = false; return k; } let r = await backend.get(c, k && k.etag, p);
        if (r && r.notModified) { if (k) return { doc: k.doc, etag: k.etag }; r = await backend.get(c, null, p); }
        jhCache[ck] = r && r.etag ? { etag: r.etag, doc: r.doc } : null; return r;
      },
      put: async (c, p, d, et) => { const r = await backend.put(c, d, et, keepNext || !visible(), p); if (r && !r.conflict) jhCache[ck] = r.etag ? { etag: r.etag, doc: d } : null; return r; },
      readLocal: () => readJH(P),
      writeLocal: d => { if (st.code !== at) throw new Error('code changed'); x.read = true; if (writeJH(d, P)) x.changed = true; }   // 卡住的分區很久才回來、這台已經換了同步碼：不寫進本機
    };
    try {
      const r = await SM.syncPart(io, code, P), e = jhEntry(code, P), et = (jhCache[ck] && jhCache[ck].etag) || e.etag;
      if (r.off) jhCache[ck] = null;   // 讀到不認得的內容：不能拿它當「分區裡有」
      // ok、r 這版不看了，照寫：退回舊版時它靠這兩個決定主文件要不要拿掉
      if (r.ok) { x.ok = true; jhSave(code, P, r.puts || r.same ? { etag: et, ok: Date.now(), r: SM.JH_PARTS[P].rev || 0, cut: e.cut } : Object.assign({}, e, { etag: et, off: 0 })); }
    } catch (err) { /* 這份失敗：不影響其他份；主文件照舊帶著它的項目 */ }
    return x;
  }
  // 幾份同時跑，最多等 4 秒就讓主文件先走（換帳號失敗過就等久一點）；還沒回來的在背景繼續。回傳 { changed, bad：沒同步好的分區, unread：有分區沒讀到 }
  async function syncParts(code, list, mode) {
    const o = { changed: false, bad: [], unread: false }, fail = ck => { const n = ((jhBad[ck] || {}).n || 0) + 1; jhBad[ck] = { n, next: n > 1 ? Date.now() + SA.backoff(n - 1, SA.POLL_MS, SA.BACKOFF_MAX) : 0 }; };
    const ask = mode === 'poll' && visible() && Date.now() - jhAsked >= JH_ASK ? 'ask' : mode;
    if (!ask || ask === 'ask' || (ask === 'full' && window.KidsGrades)) jhAsked = Date.now();   // 沒載年級登記檔的頁，完整同步沒問，不算
    await Promise.all(list.map(async P => {
      if (!jhWant(code, P, ask)) return;
      const ck = code + '.' + P, b = jhBad[ck], old = jhRun[ck]; let x = null;
      if (!(old && Date.now() - old.at < JH_DEAD) && !(mode === 'poll' && b && Date.now() < b.next)) {
        const run = jhRun[ck] = { at: Date.now() }; let t;
        const p = runPart(code, P, mode).then(y => { clearTimeout(t); if (jhRun[ck] === run) delete jhRun[ck]; if (y.ok) delete jhBad[ck]; else if (!run.late) fail(ck); if (run.late && y.changed) dataChanged(); return y; });
        x = await Promise.race([p, new Promise(r => { t = setTimeout(() => { run.late = true; fail(ck); r(null); }, JH_WAIT * (mode ? 1 : Math.min(4, 1 + fails))); })]);
      }
      if (!x || !x.ok) o.bad.push(P); if (!x || !x.read) o.unread = true; if (x && x.changed) o.changed = true;
    }));
    return o;
  }

  const isNet = e => navigator.onLine === false || !e || !e.status;
  const failText = e => (isNet(e) ? '離線，稍後再同步' : '同步失敗，稍後再試');
  // 雲朵 ⚠️ 的原因（網路斷了不算：那是 📴）
  const errWhy = e => (isNet(e) ? '' : e.status === 413 ? '紀錄太大，雲端不收（413）' : e.status === 404 ? '找不到這台的同步碼（404）' : '雲端伺服器出錯（' + e.status + '），會自動再試');

  async function syncNow(mode) {
    mode = RANK[mode] ? mode : 'full';
    // 帳號跟這台的碼對不上：有 kids-auth.js 才綁定；沒有（漫畫頁）就先不同步，回到有登入元件的頁面再綁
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
      fails++; owe = false; netDown = isNet(e); lastErr = errWhy(e);
      if (mode !== 'poll' || st.pending) { st.pending = true; saveSt(); }
      setStatus(failText(e));
    } finally {
      running = false;
      // 同步途中又被叫：頁面藏起來了就馬上接著送（iOS 凍結前送得出去，keepNext 留著＝也帶 keepalive）；看得到才等 300ms
      if (want) { const m = want; want = null; if (keepNext || !visible()) syncNow(m); else setTimeout(() => syncNow(m), 300); } else schedule();
      paintCloud();
    }
  }
  // 下一次輪詢：頁面看得到才排；連續失敗就退避（40 秒、80 秒、最多 2 分鐘）
  // 登入了卻還沒綁到碼（開頁時會員後端忙）：照樣排重試綁定，40 秒起倍增、最多 10 分鐘
  function schedule() {
    clearTimeout(pollT); pollT = null;
    if (!visible()) return;
    if (!st.code) { if (acctId() && KA() && !binding) pollT = setTimeout(() => { pollT = null; syncNow('full'); }, SA.backoff(Math.max(1, fails), SA.POLL_MS, BIND_MAX)); return; }
    pollT = setTimeout(() => { pollT = null; check('poll'); }, fails ? SA.backoff(fails, SA.POLL_MS, SA.BACKOFF_MAX) : SA.POLL_MS);
  }
  // 回到前景／focus／pageshow／重新連上網路：一律完整同步（GET＋跟本機合併＋需要才 PUT）——別頁趁這頁凍結時改的本機紀錄才推得上去。
  // 輪詢：本機沒變就只問伺服器有沒有變（204 就結束）；本機有變（待上傳或別頁寫的）就完整同步
  function check(why) {
    if (!st.code) { if (acctId() && why !== 'poll') syncNow('full'); return; }
    // visibilitychange＋focus＋pageshow 會連發；online 不擋：剛失敗的上傳（1.5 秒內）會排 40 秒退避，擋掉就要等退避才補傳（同步中則 syncNow 排 want 接著跑）
    if (why !== 'poll' && why !== 'online' && Date.now() - lastCheck < 1500) return;
    if (navigator.onLine === false) { netDown = true; paintCloud(); schedule(); return; }
    return syncNow(why === 'poll' && !dirty() ? 'poll' : 'full');
  }
  // 回到這一頁（前景、bfcache 還原）：別頁改過本機紀錄 → 先讓畫面重畫，再完整同步
  function onShow(why) {
    keepNext = false;
    if (rawSnap() !== seenRaw) dataChanged();
    check(why); if (!pollT && !running) schedule();
  }
  // 有變動：1.5 秒內沒有新變動就上傳，最晚 3 秒；結束一回合／學會了：馬上上傳
  const pusher = SA.debouncer(() => syncNow('push'), { wait: SA.PUSH_WAIT, maxWait: SA.PUSH_MAX });
  function touch() { seenRaw = rawSnap(); if (!st.code) return; touchGen++; owe = false; if (!st.pending) { st.pending = true; saveSt(); } pusher.trigger(); paintCloud(); }
  function now() { if (!st.code && !acctId()) return; pusher.cancel(); clearTimeout(nowT); nowT = setTimeout(() => syncNow('push'), 200); }
  // 頁面藏起來／關掉：本機有沒送出的（待上傳、排著的、別頁寫的）就立刻送（PUT 用 keepalive）
  function flush() {
    if (!st.code) return;
    const had = pusher.pending(); pusher.cancel();
    if (!had && !dirty() && !owe) return;
    if (!st.pending) { st.pending = true; saveSt(); }
    keepNext = true; if (hurry) hurry(); syncNow('push');
  }

  // ---------- 帳號自動同步 ----------
  async function bindCore(mid) {
    const a = KA(), tok = a.token(), still = () => a.token() === tok && acctId() === mid;
    const g = await a.api('getSyncCode', { token: tok });   // 票失效：kids-auth 會自動登出並提示
    if (!still()) return { ok: false, changed: true };
    let acct = SM.normCode(g.sync_code);
    const dev = st.code || null, done = new Set();
    if (!acct) {
      let code = dev;
      if (!code) code = await backend.create();               // 這台沒有碼：產生新碼
      let r = await syncCore(code);                           // 推本機全部紀錄
      if (r.notFound) { code = await backend.create(); r = await syncCore(code); }   // 舊碼在伺服器上不見了：換一組新的
      if (!r.ok) throw Object.assign(new Error('sync'), { status: 409 });
      if (!r.unread) done.add(code);                        // 有分區沒讀到的不算：帳號若改用別的碼，下面會再同步一次舊碼，還是失敗就等下次重試
      if (!still()) return { ok: false, changed: true };
      const s = await a.api('setSyncCode', { token: tok, sync_code: code });
      acct = SM.normCode(s.sync_code) || code;                // 帳號優先：別台先綁好了就用那一組
    }
    if (dev && dev !== acct && !done.has(dev)) {   // 先確保本機已含舊碼 B 的資料；B 有分區沒讀到就先不換，等下次重試（寫不進去沒關係：本機已經有了）
      const r = await syncCore(dev); if (r.ok && r.unread) throw Object.assign(new Error('part'), { status: 500 });
    }
    if (!still()) return { ok: false, changed: true };
    // 「待上傳」留著（以前這裡整個換掉：綁定後的同步一失敗，本機沒送出的就要等下一次變動才會再送）；換了碼就不沿用舊碼的時間
    st = Object.assign(st.code === acct ? st : { pending: st.pending }, { code: acct, acct: mid }); saveSt();
    const r = await syncCore(acct);                           // 拉帳號的碼、合併本機、推回
    return { ok: !!r.ok, notFound: !!r.notFound };
  }
  function bindAccount() {
    const mid = acctId(); if (!mid) return Promise.resolve(null);
    if (binding) return binding;
    pusher.cancel(); setStatus('同步中…');
    binding = exclusive(() => bindCore(mid)).catch(e => {
      fails++; netDown = !!(e && e.code === 'network') || (!(e && e.code) && isNet(e));
      if (e && e.code) { lastErr = e.code === 'network' ? '' : '帳號綁定失敗（會員系統忙：' + e.code + '），會自動再試'; setStatus(e.code === 'network' ? '離線，稍後再同步' : '同步失敗，稍後再試'); }   // 會員後端的錯誤（kids-auth api）
      else { lastErr = e && e.status === 409 ? '帳號綁定時一直跟別台撞在一起，會自動再試' : errWhy(e); setStatus(failText(e)); }
      return { ok: false, error: (e && (e.code || e.message)) || 'error' };
    }).then(r => { binding = null; if (r && r.ok) { fails = 0; netDown = false; } schedule(); paintCloud(); return r; });
    paintCloud();
    return binding;
  }
  // 帳號頁「立刻上傳並同步」（備用）：重新走一次完整的帳號綁定（冪等），沒登入就照一般同步
  function uploadNow() { return acctId() ? bindAccount() : syncNow('full'); }

  // ---------- 配對（手動同步碼；沒登入時用）----------
  // 同步連結＝目前網站根目錄（sync.js 放在根目錄；子頁用 ../sync.js 載入也對）：舊站 /Kids-Station/、新站 /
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
  // 只存在這台、不同步的資料（帳號頁列給家長看；遊戲存檔不同步）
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
      err: lastErr, dirty: dirty() || owe, lastUp: st.lastUp || null, lastDown: st.lastDown || null, tail: st.code ? String(st.code).slice(-2) : '', bytes: +st.bytes || 0, held: +st.held || 0, app: standalone() ? 'home' : 'browser', localOnly: localOnly() };
  }

  // ---------- 頁角小雲朵（登入小元件旁）：☁️ 已存好／⏳ 上傳中／📴 離線；點一下看最後同步時間 ----------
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
    return { i: '☁️', t: ms ? '已存好' : '還沒存', cls: '', long: ms ? '學習紀錄已經存好・' + SA.ago(ms) : '還沒有同步過' };
  }
  function paintCloud() {
    if (!document.body) return;
    const chip = document.querySelector('.ka-chip');
    if (!(st.code || (lastErr && acctId())) || !chip) { if (cloud) { cloud.remove(); cloud = null; } hideBubble(); return; }   // 沒開同步（登入了但綁定失敗例外：要看得到 ⚠️）、或這頁沒有登入小元件：不放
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

  // 國中分區的介面（給各頁；EN0 的 app.js j1DoneRecord 改呼叫這裡）：
  //   KidsJH.put('en', 'tb', 'en-g7a-u1', 85) → 寫進 kids_done.tb（有 KidsDone 就走 KidsDone.record：做過幾次、橫幅重畫、排同步都照舊）；id 不屬於該分區（例 hanlin-5-u1）回 false 不寫
  //   KidsJH.put('zh', 'u'|'m', 'hl-g7a-u4', 那一筆) → 寫進 kids_jh_zh（國文頁 chinese/jh/jh.js saveZh；jzh 分區經國文 codec 同步）；單元／段考模擬 id 不對回 false 不寫
  //   KidsJH.put('so', 'done'|'q', id, 值) → kids_jh_so 取大（social7/s7.js）；KidsJH.put('sc', 'u', 'g7a3', 那一筆) → kids_jh_sc 取大（mindmap.js jPut；回 true 頁面就不自己寫）；壓不進分區的（補充包 x01 等）回 false
  //   KidsJH.get('en', 'tb') → { 'en-g7a-u1': {best,last,at}, … }（只回該分區的 id）；get('so', 'q')／get('zh', 'u') → 那個 key 的那一節
  //   KidsJH.adopt('kids_done_j1') → 把國一英文舊的「只在本機」key（格式＝kids_done 的節）併進 kids_done（只收 jen 的 id；舊 key 不刪），回併進幾筆
  //   KidsJH.status() → ke_sync_jh（各分區 etag／ok／off）
  const jhPart = sub => { const P = 'j' + sub; return (SM.JH_PARTS || {})[P] ? P : null; };
  const jhSec = (sub, sec) => { const P = jhPart(sub), s = P && SM.JH_PARTS[P].done; return s && s[sec] ? s[sec] : null; };
  const jhOwn = sub => { const P = jhPart(sub), s = P && SM.JH_PARTS[P]; return s && s.on && s.key && s.codec && s.codec.add ? s : null; };   // 這版有同步、有 codec 的科目自己的 key（例 zh → kids_jh_zh）；配到沒有 add 的舊 syncmerge → 不收（頁面自己存）
  window.KidsJH = {
    put(sub, sec, id, val) {
      // 科目自己的進度（kids_jh_<科碼>）：節照 codec.secs（zh 'u'｜'m'、so 'done'｜'q'、sc 'u'），寫法照 codec.add（zh 整筆蓋上、so／sc 取大）；codec 壓不進去的 id／值回 false（頁面自己存本機）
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
      const w = jhOwn(sub); if (w && w.codec.secs.indexOf(sec) >= 0) { const c = ld(w.key, null), x = isObj(c) && c[sec]; return isObj(x) ? Object.assign({}, x) : {}; }   // 例 get('so', 'q') → kids_jh_so.q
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

  // 回到這個分頁 → 完整同步；藏起來 → 停輪詢、沒送出的立刻送
  document.addEventListener('visibilitychange', () => { if (visible()) onShow('visible'); else { clearTimeout(pollT); pollT = null; flush(); } });
  window.addEventListener('pagehide', flush);
  // 從整頁（漫畫、帳號頁）按上一頁回來：iOS 從 bfcache 還原，不會重新載入、也收不到那段期間的 storage 事件
  window.addEventListener('pageshow', e => { if (e && e.persisted) { lastCheck = 0; onShow('pageshow'); } });
  window.addEventListener('focus', () => check('focus'));
  window.addEventListener('online', () => { netDown = false; fails = 0; paintCloud(); check('online'); });
  window.addEventListener('offline', () => { netDown = true; paintCloud(); });
  // 別的分頁登入／登出／改了同步設定；別的分頁或子框（Scratch 講義、心智圖、天平）改了學習紀錄 → 排一次上傳
  window.addEventListener('storage', e => {
    if (e.key === 'ke_sync' || e.key === null) { const o = st.code; st = ld('ke_sync', {}) || {}; if (st.code !== o) cache = null; setStatus(''); if (!st.code) { clearTimeout(pollT); pollT = null; } else if (!pollT && !running) schedule(); }
    if (e.key === 'kids_jwt' || e.key === null) { if (!acctId() && st.acct) unpair(); else if (acctId()) now(); }
    if (e.key && WATCH.indexOf(e.key) >= 0 && e.newValue !== e.oldValue) touch();
  });
  // 雲朵：登入小元件晚一點才畫出來、「x 分鐘前」要跟著走；hold 過期也在這裡補發
  const tick = () => { paintCloud(); gate.tick(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick); else setTimeout(tick, 0);
  window.addEventListener('load', tick);
  setInterval(() => { if (visible()) tick(); }, 15000);
  // 帳號綁定的碼，卻已經沒登入（例如票過期被別處登出）：清掉，不跟別人的帳號合併
  if (st.acct && !acctId()) unpair();
  // 同步連結：#sync=ABCD-EFGH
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
  } else if (st.code || acctId()) setTimeout(() => syncNow('full'), 200);   // 開網站：完整同步一次，之後每 20 秒輪詢
})();
