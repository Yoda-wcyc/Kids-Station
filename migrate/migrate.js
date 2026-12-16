/* migrate/migrate.js — 網站搬家（GitHub Pages → kids.yodaresearch.com）的搬家包：收集、壓縮、分段、解包、合併。
   瀏覽器（window.KidsMigrate）與 Node（module.exports）共用；不碰 DOM、不連網（後端在 migrate/api.js）。
   key 清單與分類見 migrate/KEYS.md（改 key 先改那份，再改這裡；test/migrate.test.js 檢查兩邊一致）。
   - 只搬 B（只在本機）＋AB（進度有同步、內容只在本機：作文、開放題…）；A 由帳號同步自己拉回，C 一律不搬（解包時也擋，後端回什麼都不寫）。
   - 新網址已經有同名 key：整份一樣＝不動；進行中的遊戲局（WHOLE）＝留新網址的；其他＝新網址的為準、舊的只補缺（物件補沒有的欄位、陣列依 id 聯集），
     AB 的進度部分再用 syncmerge.js 的 pgFromLocal／pgApply 合併（取大、聯集，跟裝置同步同一套規則）。
   - 大小：每個 key 各自 gzip＋base64；整包 ≤ TOTAL_MAX、每段 ≤ PART_MAX（GAS CacheService 單值 100 KB）。放不下的：小孩寫的字最後才丟，其他從最大的開始列為「搬不了」。
   - IndexedDB 的遊戲世界（方塊世界、小朋友鎮）用 'idb:<資料庫名>' 當 key 一起打包；整份搬。新網址的世界幾乎是空的（EMPTY）→ 先把它備份進這台的 IndexedDB（bakPut，留 30 天）、成功才用舊的蓋掉；玩過 → 保留，畫面讓家長確認才蓋。 */
(function (root) {
  'use strict';
  // B：只在本機（KEYS.md「B 類白名單」）；* 結尾＝前綴
  const B = ['ke_settings', 'kids_mm_ui', 'kids_mm_ia', 'kids_coin_seen', 'kids_daily_party', 'kids_daily_range', 'kids_lock_jc', 'kids_mx_ok', 'kids_mx_ui', 'kids_fa_word', 'kids_fin_step', 'stocktown_cur', 'fin_boss_v1:*', 'kids_island_ui', 'kids_assist_ui', 'kids_comic_cat', 'kids_gept_ui', 'kids_lab_ws', 'kids_lab_ok', 'kids_lab_speed', 'kids_bot_lib', 'kids_bot_lang', 'kids_bot_demo', 'hi_*', 'hw_dim', 'hw_gfx', 'hw_btn', 'hw_lefty', 'hw_invert', 'hw_rd', 'hw_minimap', 'hw_weather', 'hw_daily_goal', 'hw_coin_source', 'hw_portal_rewards', 'kt_zh', 'kids_social_progress', 'kids_social_blanks', 'kids_social_ui'];
  // AB：進度有同步、有一塊只在本機（KEYS.md「A＋B」）
  const AB = ['kids_writing', 'kids_zh_reading', 'kids_zh_idioms', 'kids_mm_lit', 'kids_mm_exam', 'kids_gept', 'kids_en_reading', 'kids_lab', 'kids_mg', 'ke_agg'];
  // A：整個有同步（不搬，只拿來做互斥檢查）
  const A = ['ke_log', 'ke_learned', 'ke_mistakes', 'ke_progress', 'ke_correct', 'kids_mm_progress', 'kids_mm_blanks', 'tianping-eq-list-v2', 'kids_scratch_done', 'kids_mistakes', 'kids_done', 'kids_daily', 'kids_daily_goal', 'kids_comic', 'kids_anim', 'kids_mm_cards', 'kids_word_lv', 'kids_geo_q', 'kids_jh_zh', 'kids_jh_so', 'kids_jh_sc'];
  // C：不能搬
  const C = ['kids_jwt', 'kids_member', 'kids_quota', 'kids_vchk', 'kids_vid', 'kids_hit', 'ke_sync', 'ke_sync_ctr', 'ke_sync_eq', 'ks_parent_pin', 'kids_pg_jobs', 'kids_pg_results', 'kids_pg_mock', 'kids_coin_queue', 'kids_coin_balance', 'kids_coin_capnote', 'kids_coin_min', 'kids_gt_status', 'kids_gt_queue', 'kids_gt_bonus', 'kids_daily_left', 'hw_mode', 'ke_sync_jh', 'kids_jh_sc_loc', 'kids_papers', 'kids_exam_pick'];
  // 進行中的遊戲局：兩份混在一起會壞 → 新網址已經有就整份留新網址的
  const WHOLE = ['hi_*', 'stocktown_cur', 'fin_boss_v1:*'];
  // 合併深度：2＝補到第二層（作文 t.<題>、開放題、程式庫 progs）；其他 1＝只補第一層沒有的
  const DEEP = AB.concat(['kids_bot_lib']);
  // 含小孩寫的文字（上傳前要提醒家長）
  const PII = ['kids_writing', 'kids_zh_reading', 'kids_zh_idioms', 'kids_mm_lit', 'kids_bot_lib'];
  // AB 裡在 syncmerge pg 的（本機 key → pg 名稱；同 sync.js PG_KEYS）
  const PG = { kids_writing: 'writing', kids_gept: 'gept', kids_mm_exam: 'exam', kids_mm_lit: 'lit', kids_zh_reading: 'zhRead', kids_zh_idioms: 'zhIdiom', kids_mg: 'mg', kids_en_reading: 'er', kids_lab: 'lab' };
  const LABEL = {
    ke_settings: '英文設定（語速、口音、科目）', kids_mm_ui: '心智圖畫面設定', kids_mm_ia: '心智圖互動題次數', kids_coin_seen: '小助理的練習時間紀錄', kids_daily_party: '今日慶祝', kids_daily_range: '各科練習範圍（每天練了哪幾章）', kids_lock_jc: '國文單元的家長解鎖',
    kids_mx_ok: '乘法快算答對紀錄', kids_mx_ui: '乘法快算設定', kids_fa_word: '異分母應用題紀錄', kids_fin_step: '財商單元進度', stocktown_cur: '股票小鎮進行中的一局', 'fin_boss_v1:*': '小小老闆進行中的一局',
    kids_island_ui: '學習島設定', kids_assist_ui: '小助理設定', kids_comic_cat: '漫畫目錄展開狀態', kids_gept_ui: '英檢頁級別', kids_lab_ws: '機器人實驗室草稿', kids_lab_ok: '機器人實驗室過關次數',
    kids_lab_speed: '機器人速度', kids_bot_lib: '機器人程式庫', kids_bot_lang: '積木語言', kids_bot_demo: '機器人示範', 'hi_*': '勇者島遊戲存檔', hw_portal_rewards: '方塊世界傳送門獎勵', kt_zh: '小朋友鎮字幕',
    kids_social_progress: '舊版社會心智圖進度', kids_social_blanks: '舊版社會挖空紀錄', kids_social_ui: '舊版社會心智圖設定',
    kids_writing: '作文寫的內容', kids_zh_reading: '國語閱讀開放題寫的字', kids_zh_idioms: '成語故事開放題寫的字', kids_mm_lit: '素養題組開放題寫的字', kids_mm_exam: '單元測驗出題紀錄',
    kids_gept: '英檢每題答對紀錄', kids_en_reading: '英文閱讀每篇紀錄', kids_lab: '機器人實驗室最佳紀錄', kids_mg: '數學五下起答對紀錄', ke_agg: '英文舊作答細節'
  };
  // IndexedDB 的遊戲世界（KEYS.md 文末）：搬家包裡的 key＝'idb:<資料庫名>'，值＝JSON.stringify({鍵: 值})。
  // 格式照 game/hero-world/src/save.js、town/main.js：store 'kv'、鍵是字串、值是 JSON 能表示的（遊戲自己的「匯出世界」也是 JSON.stringify）
  const IDB = { hw_world: '方塊世界的世界', hw_creative: '方塊世界（創造模式）的世界', kids_town: '小朋友鎮的世界' };
  const PART_MAX = 90000, TOTAL_MAX = 1000000, TTL_MIN = 30, V = 1;
  // 「幾乎是空的」世界（KEYS.md IndexedDB 段）：新網址打開過一次就自動建的 → 用舊世界蓋掉（蓋之前先下載備份）；超過任一門檻＝玩過，保留新網址的
  // 存檔沒有「累計遊戲時間」（hw_meta.time 是一天裡的時刻 0～1），所以用改過的方塊數＋活動次數當代理
  const EMPTY = { blocks: 30, answers: 5, earned: 10, town: 3 };

  const has = (list, k) => list.some(p => (p.endsWith('*') ? k.startsWith(p.slice(0, -1)) : p === k));
  const isIdb = k => typeof k === 'string' && k.startsWith('idb:') && Object.prototype.hasOwnProperty.call(IDB, k.slice(4));
  const rule = k => B.concat(AB).find(p => (p.endsWith('*') ? k.startsWith(p.slice(0, -1)) : p === k)) || null;
  const label = k => { if (isIdb(k)) return IDB[k.slice(4)]; const r = rule(k); return (r && LABEL[r]) || (r && /^hw_/.test(k) ? '方塊世界設定' : '其他資料'); };   // 不認得的不回原始 key（可能含 email）
  const movable = k => isIdb(k) || (typeof k === 'string' && !has(C, k) && !has(A, k) && (has(B, k) || has(AB, k)));
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const pii = k => has(PII, k);

  // 收集要搬的 key。ls＝{key: 字串}（瀏覽器傳 snapshot(localStorage)）；owners＝這個帳號的 pub_id、email（小小老闆的 key 帶帳號，只搬自己的）
  function collect(ls, owners) {
    const out = {}, own = (owners || []).filter(Boolean).map(String);
    Object.keys(ls || {}).forEach(k => {
      const v = ls[k];
      if (typeof v !== 'string' || !movable(k)) return;
      if (k.startsWith('fin_boss_v1:') && own.indexOf(k.slice(12)) < 0) return;
      out[k] = v;
    });
    return out;
  }
  function snapshot(st) { const o = {}; try { for (let i = 0; i < st.length; i++) { const k = st.key(i); o[k] = st.getItem(k); } } catch (e) { } return o; }

  // ---- 壓縮：gzip（CompressionStream；iPad Safari 16.4+、Node 18+）＋base64；沒有就不壓、只 base64（'b:'）——一律純 ASCII，分段才不會切壞字、段長＝bytes ----
  const b64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
  const unb64 = s => { const bin = atob(s), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); return u8; };
  async function gz(s) {
    if (typeof CompressionStream !== 'function') return 'b:' + b64(new TextEncoder().encode(s));
    const buf = await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();
    return 'g:' + b64(new Uint8Array(buf));
  }
  async function ungz(z) {
    if (typeof z !== 'string') throw new Error('bad_item');
    if (z.startsWith('b:')) return new TextDecoder().decode(unb64(z.slice(2)));
    if (!z.startsWith('g:') || typeof DecompressionStream !== 'function') throw new Error('bad_item');
    return new Response(new Blob([unb64(z.slice(2))]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  }

  // 打包：items＝collect()（＋idbCollect()）的結果 → {parts:[≤PART_MAX 的字串], packed:[key], skipped:[{key,size}], size}
  // 放不下 TOTAL_MAX 時：小孩寫的字（PII）最先放、最後才丟；其他從最大的開始丟（遊戲世界通常最大）。丟掉的畫面列出來、可改用下載檔
  async function pack(items, meta, lim) {
    lim = Object.assign({ total: TOTAL_MAX, part: PART_MAX }, lim);
    const z = {}; for (const k of Object.keys(items)) z[k] = await gz(items[k]);
    const head = JSON.stringify(Object.assign({ v: V, at: Date.now() }, meta || {}, { items: {} })).length;
    let size = head; const keep = {}, skipped = [];
    Object.keys(z).sort((a, b) => pii(b) - pii(a) || z[a].length - z[b].length || (a < b ? -1 : 1)).forEach(k => {
      const n = JSON.stringify(k).length + JSON.stringify(z[k]).length + 2;
      if (size + n <= lim.total) { keep[k] = z[k]; size += n; } else skipped.push({ key: k, size: z[k].length });
    });
    const doc = JSON.stringify(Object.assign({ v: V, at: Date.now() }, meta || {}, { items: keep }));
    return { parts: split(doc, lim.part), packed: Object.keys(keep), skipped, size: doc.length };
  }
  function split(s, n) { const out = []; for (let i = 0; i < s.length; i += n) out.push(s.slice(i, i + n)); return out.length ? out : ['']; }

  // 解包：parts → {v, at, mid, items:{key: 原字串}, bad:[key]}。只收 movable 的 key（後端或檔案裡混進 kids_jwt 之類一律丟掉）
  async function unpack(parts) {
    if (!Array.isArray(parts) || !parts.every(p => typeof p === 'string')) throw Object.assign(new Error('bad_bundle'), { code: 'bad_bundle' });
    let d; try { d = JSON.parse(parts.join('')); } catch (e) { throw Object.assign(new Error('bad_bundle'), { code: 'bad_bundle' }); }
    if (!isObj(d) || d.v !== V || !isObj(d.items)) throw Object.assign(new Error('bad_bundle'), { code: 'bad_bundle' });
    const items = {}, bad = [];
    for (const k of Object.keys(d.items)) {
      if (!movable(k)) { bad.push(k); continue; }
      try { items[k] = await ungz(d.items[k]); } catch (e) { bad.push(k); }
    }
    return { v: d.v, at: d.at, mid: d.mid, from: d.from, items, bad };
  }

  // 新網址為準、舊的補缺。d＝還能往下補幾層：物件補沒有的欄位、陣列依 id（沒有 id 用整筆）聯集
  function fill(n, o, d) {
    if (d <= 0) return n;
    if (isObj(n) && isObj(o)) { const r = Object.assign({}, n); Object.keys(o).forEach(k => { r[k] = k in n ? fill(n[k], o[k], d - 1) : o[k]; }); return r; }
    if (Array.isArray(n) && Array.isArray(o)) { const id = x => (isObj(x) && x.id != null ? 'i' + x.id : 'j' + JSON.stringify(x)), seen = new Set(n.map(id)); return n.concat(o.filter(x => !seen.has(id(x)))); }
    return n;
  }
  // 世界 o（idbDump 的 {鍵: 值}）是不是「幾乎是空的」。name＝資料庫名。看不懂的一律當玩過（不蓋）
  const edited = o => Object.keys(o).filter(k => /^(hw_chunk(_s)?|kt_chunk):/.test(k)).reduce((n, k) => n + (Array.isArray(o[k]) ? o[k].length >> 1 : 0), 0);
  const total = o => (isObj(o) ? Object.keys(o).reduce((n, k) => n + (Number(o[k]) || 0), 0) : 0);
  function nearlyEmpty(name, o) {
    if (!isObj(o) || edited(o) > EMPTY.blocks) return false;
    if (name === 'kids_town') {
      const h = o.kt_home || {}, j = o.kt_jobs || {}, l = o.kt_life || {}, p = o.kt_pets || {};
      const bought = (Array.isArray(o.kt_owned) ? o.kt_owned : []).filter(x => !/^note:/.test(x));   // 讀過的紙條不算
      return !h.id && !bought.length && !Object.keys(j.lic || {}).length && !Object.keys(p.names || {}).length && total(j.done) + total(l.stats) <= EMPTY.town;
    }
    const st = (o.hw_ach && o.hw_ach.stats) || {}, w = o.hw_coins || {};
    return (Number(st.placed) || 0) + (Number(st.mined) || 0) <= EMPTY.blocks && (Number(st.answers) || 0) <= EMPTY.answers && (Number(w.earned) || 0) <= EMPTY.earned;
  }

  // 合併寫回：cur＝新網址現在的 {key: 字串}；items＝搬來的 → {write:{key:字串}, added, merged, kept, same, replaced, backup:{key: 新網址原本的字串}}
  // replaced＝新網址的世界幾乎是空的、用舊的蓋掉（寫的時候要先清掉整個 kv，見 idbWrite 的 replace）；backup 要在寫之前 bakPut 存進這台（存不進去就不蓋）
  function merge(cur, items, SM) {
    const r = { write: {}, added: [], merged: [], kept: [], same: [], replaced: [], backup: {} };
    Object.keys(items).forEach(k => {
      const old = items[k], now = cur[k];
      if (!movable(k)) return;
      if (now == null) { r.write[k] = old; r.added.push(k); return; }
      if (now === old) { r.same.push(k); return; }
      if (isIdb(k)) {   // 遊戲世界整份：新網址的幾乎是空的 → 舊的蓋掉（先備份）；玩過 → 保留
        let nv = null; try { nv = JSON.parse(now); } catch (e) { }
        if (nearlyEmpty(k.slice(4), nv)) { r.write[k] = old; r.replaced.push(k); r.backup[k] = now; } else r.kept.push(k);
        return;
      }
      if (has(WHOLE, k)) { r.kept.push(k); return; }
      let nv, ov; try { nv = JSON.parse(now); ov = JSON.parse(old); } catch (e) { r.kept.push(k); return; }
      let m = fill(nv, ov, has(DEEP, k) ? 2 : 1);
      if (PG[k] && SM && SM.pgApply && SM.pgFromLocal) { const pp = SM.pgApply(SM.pgFromLocal({ [PG[k]]: ov }), { [PG[k]]: m }); if (pp[PG[k]]) m = pp[PG[k]]; }
      const s = JSON.stringify(m);
      if (s === now) r.kept.push(k); else { r.write[k] = s; r.merged.push(k); }
    });
    return r;
  }

  // ---- IndexedDB 世界：讀（舊網址）、寫（新網址）。idb＝indexedDB（測試傳假的） ----
  // 讀一個資料庫的 kv 全部 → Promise<{鍵: 值} | null>（沒有這個庫、沒有 kv、是空的、讀不到 → null）
  function idbDump(name, idb) {
    idb = idb || root.indexedDB;
    return new Promise(res => {
      let r; try { r = idb.open(name); } catch (e) { return res(null); }
      r.onupgradeneeded = () => { try { r.transaction.abort(); } catch (e) { } };   // 這台沒有這個庫：不要建空的（遊戲之後 open(name, 1) 會拿到沒有 kv 的庫）
      r.onerror = e => { try { e.preventDefault(); } catch (x) { } res(null); };
      r.onsuccess = () => {
        const db = r.result, out = {};
        if (!db.objectStoreNames.contains('kv')) { db.close(); return res(null); }
        const t = db.transaction('kv', 'readonly'), c = t.objectStore('kv').openCursor();
        c.onsuccess = () => { const x = c.result; if (x) { out[x.key] = x.value; x.continue(); } };
        t.oncomplete = () => { db.close(); res(Object.keys(out).length ? out : null); };
        t.onerror = t.onabort = () => { db.close(); res(null); };
      };
    });
  }
  // 舊網址：把三個世界讀成搬家包的 items → Promise<{'idb:<名>': JSON 字串}>
  async function idbCollect(idb) {
    const out = {};
    for (const n of Object.keys(IDB)) { const d = await idbDump(n, idb); if (d) out['idb:' + n] = JSON.stringify(d); }
    return out;
  }
  // 新網址：整份寫進去（跟遊戲一樣 open(name, 1)、沒有 kv 就建）→ Promise（失敗 reject，呼叫端不 ack）
  // replace＝先清掉 kv 再寫（蓋掉新網址的世界，不然新世界的區塊會混進來）；同一個 transaction，失敗就整個沒寫
  function idbWrite(name, obj, idb, replace) {
    idb = idb || root.indexedDB;
    return new Promise((res, rej) => {
      const r = idb.open(name, 1);
      r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains('kv')) r.result.createObjectStore('kv'); };
      r.onerror = () => rej(r.error || new Error('idb_open'));
      r.onsuccess = () => {
        const db = r.result;
        try { const t = db.transaction('kv', 'readwrite'), s = t.objectStore('kv'); if (replace) s.clear(); for (const k of Object.keys(obj)) s.put(obj[k], k); t.oncomplete = () => { db.close(); res(); }; t.onerror = t.onabort = () => { db.close(); rej(t.error || new Error('idb_write')); }; }
        catch (e) { db.close(); rej(e); }
      };
    });
  }

  // ---- 蓋掉前的備份：存在這台的 IndexedDB 'kids_migrate_backup'（store 'bak'，鍵＝'idb:<名>'，值＝{v: 世界字串, at: 時間}），留 BAK_DAYS 天 ----
  // 一個世界只留最新一份。寫不進去（私密瀏覽、空間不夠）→ reject，呼叫端就不自動蓋
  const BAK_DB = 'kids_migrate_backup', BAK_DAYS = 30, DAY = 864e5;
  function bakOpen(idb) {
    idb = idb || root.indexedDB;
    return new Promise((res, rej) => {
      let r; try { r = idb.open(BAK_DB, 1); } catch (e) { return rej(e); }
      r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains('bak')) r.result.createObjectStore('bak'); };
      r.onerror = e => { try { e.preventDefault(); } catch (x) { } rej(r.error || new Error('bak_open')); };
      r.onsuccess = () => res(r.result);
    });
  }
  function bakPut(b, idb, now) {
    return bakOpen(idb).then(db => new Promise((res, rej) => {
      try { const t = db.transaction('bak', 'readwrite'), s = t.objectStore('bak'), at = now || Date.now(); Object.keys(b).forEach(k => s.put({ v: b[k], at }, k)); t.oncomplete = () => { db.close(); res(); }; t.onerror = t.onabort = () => { db.close(); rej(t.error || new Error('bak_write')); }; }
      catch (e) { db.close(); rej(e); }
    }));
  }
  // 讀還沒過期的備份，順便刪掉過期（> BAK_DAYS 天）和看不懂的 → Promise<{'idb:<名>': {v, at}}>；開不了 → {}
  function bakList(idb, now) {
    now = now || Date.now();
    return bakOpen(idb).then(db => new Promise(res => {
      const out = {};
      try {
        const t = db.transaction('bak', 'readwrite'), c = t.objectStore('bak').openCursor();
        c.onsuccess = () => { const x = c.result; if (!x) return; const v = x.value; if (isIdb(x.key) && isObj(v) && typeof v.v === 'string' && now - v.at <= BAK_DAYS * DAY) out[x.key] = v; else x.delete(); x.continue(); };
        t.oncomplete = () => { db.close(); res(out); }; t.onerror = t.onabort = () => { db.close(); res(out); };
      } catch (e) { db.close(); res(out); }
    })).catch(() => ({}));
  }

  const KM = { B, AB, A, C, WHOLE, PII, PG, LABEL, IDB, EMPTY, BAK_DB, BAK_DAYS, bakPut, bakList, PART_MAX, TOTAL_MAX, TTL_MIN, V, has, isIdb, movable, label, pii, collect, snapshot, gz, ungz, pack, split, unpack, fill, nearlyEmpty, merge, idbDump, idbCollect, idbWrite };
  if (typeof module !== 'undefined' && module.exports) module.exports = KM;
  root.KidsMigrate = KM;
})(typeof window !== 'undefined' ? window : globalThis);
