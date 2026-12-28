/* kids-lock.js — 單元「做過幾次」＋做滿 2 次就鎖（2026-11-16 家長指令；2026-12-03 Yoda 改規則：「練習超過兩次」就鎖、整冊練滿一起解鎖）。
   上半部是純函式（Node 測試 test/kids-lock.test.js 共用）；下半部是瀏覽器：標示、鎖住的卡、家長頁解鎖／這冊重來。

   做 1 次＝做完一輪「練習」，不看分數（12-03 起；以前要 ≥80% 才算，一直沒過的可以無限重做同一單元）。只打開、做到一半離開都不算：
   - 英文課本＝課本專屬題練習一輪做完（app.js bump）；社會自然＝練習題一輪；天平＝做到第 8 題內建題；短除法＝「三個數」一輪；應用題＝「進階」一輪；
     倍數、分數＝最後一種題型練一輪（mp 'lit'／fr 'mix'）；五下起（含國一）＝練習一輪；地理＝第 3 組練習一輪；AI＝玩完一次；國語一篇／一個成語＝讀完那一篇；
     漫畫一話＝看完做完測驗；英檢一組＝做完一組；乘法快算各題型＝挑戰一輪；句型「隨機練 10 題」各等級＝做完一回（片語 12-04 起不鎖：英文四區不上章節鎖）；📙 國文＝練習一輪（kids_jh_zh.u[單元].n）；🔬 國一自然＝練習題一輪（kids_jh_sc.u[單元].n）；🌏 國一社會＝練習一組做完（kids_jh_so.done['<單元>n']）。
   - 永遠不算、不鎖（Yoda 12-03）：錯題重練、單元測驗、段考模擬（英文課本考試、五下起單元測驗／總複習、社會自然單元測驗、成語單元測驗／總測驗、英檢模擬考）。
   - 舊紀錄：數不出次數，已完成的一律算 1 次（地板，只在第 0 輪），不會第一天就鎖住任何東西。
   鎖：同一冊（PATHS：課程地圖一冊一條；篇目、難度階一條）裡 ≥2 次就鎖；等同一冊「每一個」都 ≥2 次才整冊一起解鎖、開始新的一輪（下一筆紀錄時整冊的格子跳到下一輪的 0）。
   鎖住時帶去同一冊還沒滿 2 次的，照路徑順序最前面的先。每日清單指定的那一階（EXEMPT）、🔁 今天要複習不鎖（不然每日清單會壞）；單字卡、閃卡照單元鎖（在單元頁裡就跟著擋）。
   存法：kids_done.n（跟著同步；格式、合併在 syncmerge.js normN／mergeN）。一格一個字 v＝3×輪數＋這一輪次數(0～2)，只會變大（同步取大）；
   家長解鎖一個單元＝跳到下一輪的 0（再 2 次）；這冊重來＝整冊跳到下一輪的 0。國文、國一自然、國一社會（2026-12-04）：解鎖時的 n 記在那一科紀錄的 b
   （kids_jh_zh／kids_jh_sc 的 u[單元].b、kids_jh_so.done['<單元>b']，跟著 jzh／jsc／jso 同步、取大），這一輪次數＝n − b；12-03 那版記在本機 kids_lock_jc 的，進頁時搬過去再刪。 */
(function (root) {
  'use strict';
  const SMx = () => root.KESyncMerge || (typeof require === 'function' ? require('./syncmerge.js') : null);
  const KCx = () => root.KidsCompletion || (typeof require === 'function' ? (() => { try { return require('./completion.js'); } catch (e) { return null; } })() : null);
  const MAX = 2, PASS = 80, VMAX = 61;
  const obj = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
  const pad = (n, w) => String(n).padStart(w, '0');
  // 每日清單指定的那一階、本身就是每日清單的單元：永遠不鎖
  const EXEMPT = { 'math:mx': 1 };
  // 12/01 起才會鎖的乘法題型（二位×整十、二位×二位以前是每日清單的題，三位×一位以前是路徑最後一個；次數照記但不鎖）：
  // 12/01 以前記的（第 0 輪）一律算 1 次，不會一上線就鎖；這之後再記一次就搬到第 1 輪照常數（2026-12-01 家長定）
  const RELOCK = { 'mx:d22t': 1, 'mx:d22': 1, 'mx:d31': 1 };
  const MATH = ['balance', 'sd', 'gw', 'mul', 'mx', 'frc'], AIS = ['hallucinate', 'ask-well', 'secrets'];
  // 乘法快算題型（要跟 math/multiply.js 的 LV、LV_NAME 一樣，test 會對）；由易到難
  // 例外：d32 三位×二位（2026-12-01 每日清單「乘法」、最難）不放進 MXL＝沒有格子、不記次數（done.n 不多一格，同步不變大）；放在路徑最後一個＝安全閥，永遠不鎖
  const MXL =['nn', 'd21', 'd22t', 'd22', 'd31'], MX_NAME = { nn: '九九乘法', d21: '二位數×一位數', d22t: '二位數×整十', d22: '二位數×二位數', d31: '三位數×一位數' };
  const PAT_LV = ['簡單', '基本', '進階'], PH_LV = ['必會', '基本', '進階'];   // app.js 句型／片語頁的等級（1～3）；「全部等級」混合出題（lk 空）刻意不算、不鎖（12-03 定）

  // ---------- 單元 id ↔ 存放位置（組, 第幾格）----------
  function alias(key) { const m = /^cy:U(\d+)$/.exec(key || ''); return m ? 'cyu' + pad(m[1], 2) : key; }   // 課程地圖的成語單元＝那一份單元測驗
  function slot(key) {
    key = alias(String(key || '')); let m;
    if ((m = /^tb:hanlin-(\d)-u(\d{1,2})$/.exec(key))) return ['t' + m[1], +m[2] - 1];
    // 國一、國二英文課本（tb:en-g7a-u0…，一冊一組 en7a／en7b／en8a／en8b）：格子只在本機＋國中分區 jen（syncmerge N_DOC 不進主文件、JH_PARTS.jen.done.n 帶到 jen），主文件 +0 B
    if ((m = /^tb:en-g([78])([ab])-u(\d{1,2})$/.exec(key))) return ['en' + m[1] + m[2], +m[3]];
    if ((m = /^mm:social:u(\d{1,2})$/.exec(key))) return ['ms', +m[1] - 1];
    if ((m = /^mm:science:n(\d{1,2})$/.exec(key))) return ['mn', +m[1] - 1];
    if ((m = /^math:([a-z]+)$/.exec(key)) && MATH.indexOf(m[1]) >= 0) return ['m', MATH.indexOf(m[1])];
    if ((m = /^mg:(g[5-9][ab])(\d{1,2}|R)$/.exec(key))) return [m[1], m[2] === 'R' ? 0 : +m[2]];   // 一冊一組（國一 g7a／g7b 起同一套，GRADE_SWITCH_SPEC §1-9；冊別清單＝completion.js 從登記檔讀的課程地圖）
    if ((m = /^geo:([mtw])(\d)$/.exec(key))) return ['g' + m[1], +m[2] - 1];
    if ((m = /^ai:([a-z-]+)$/.exec(key)) && AIS.indexOf(m[1]) >= 0) return ['ai', AIS.indexOf(m[1])];
    if ((m = /^zh([1-4])-(\d\d)$/.exec(key))) return ['z' + m[1], +m[2] - 1];
    if (key === 'cyall') return ['cy', 0];
    if ((m = /^cy(\d{3})$/.exec(key))) return +m[1] < 128 ? ['cy', +m[1]] : ['cy' + (+m[1] >> 7), +m[1] % 128];   // 一組最多 128 字（N_STR）：cy128～255→'cy1'、cy256～→'cy2'（2026-12-03 成語第二批，'cy' 格式不動）
    if ((m = /^cyr(\d\d)$/.exec(key))) return ['cr', +m[1] - 1];
    if ((m = /^cyu(\d\d)$/.exec(key))) return ['cu', +m[1] - 1];
    if ((m = /^v(\d)e(\d)$/.exec(key))) return ['v' + m[1], +m[2] - 1];
    if ((m = /^([eia])-([LRSW]\d|M)-(\d\d)$/.exec(key))) return [m[1] + m[2], +m[3] - 1];
    if ((m = /^mx:([a-z0-9]+)$/.exec(key)) && MXL.indexOf(m[1]) >= 0) return ['mx', MXL.indexOf(m[1])];
    if ((m = /^pat:([1-3])$/.exec(key))) return ['pt', +m[1] - 1];
    if ((m = /^ph:([1-3])$/.exec(key))) return ['ph', +m[1] - 1];
    return null;
  }
  function keyOf(g, i) {
    let m;
    if ((m = /^t(\d)$/.exec(g))) return 'tb:hanlin-' + m[1] + '-u' + (i + 1);
    if ((m = /^en([78])([ab])$/.exec(g))) return 'tb:en-g' + m[1] + m[2] + '-u' + i;
    if (g === 'ms') return 'mm:social:u' + (i + 1);
    if (g === 'mn') return 'mm:science:n' + (i + 1);
    if (g === 'm') return MATH[i] ? 'math:' + MATH[i] : null;
    if (/^g[5-9][ab]$/.test(g)) return 'mg:' + g + (i ? i : 'R');
    if ((m = /^g([mtw])$/.exec(g))) return 'geo:' + m[1] + (i + 1);
    if (g === 'ai') return AIS[i] ? 'ai:' + AIS[i] : null;
    if ((m = /^z([1-4])$/.exec(g))) return 'zh' + m[1] + '-' + pad(i + 1, 2);
    if (g === 'cy') return i ? 'cy' + pad(i, 3) : 'cyall';
    if ((m = /^cy([12])$/.exec(g))) return 'cy' + pad(m[1] * 128 + i, 3);
    if (g === 'cr') return 'cyr' + pad(i + 1, 2);
    if (g === 'cu') return 'cyu' + pad(i + 1, 2);
    if (/^v\d$/.test(g)) return g + 'e' + (i + 1);
    if ((m = /^([eia])([LRSW]\d|M)$/.exec(g))) return m[1] + '-' + m[2] + '-' + pad(i + 1, 2);
    if (g === 'mx') return MXL[i] ? 'mx:' + MXL[i] : null;
    if (g === 'pt') return 'pat:' + (i + 1);
    if (g === 'ph') return 'ph:' + (i + 1);
    return null;
  }

  // ---------- 讀寫一格 ----------
  function getV(done, key) {
    const s = slot(key); if (!s) return 0;
    const str = obj(SMx().normDone(done).n)[s[0]] || '';
    return Math.max(0, SMx().N_ABC.indexOf(str[s[1]] || '0'));
  }
  function setV(done, key, v) {
    const s = slot(key), SM = SMx(), d = SM.normDone(done); if (!s || s[1] > 127) return d;
    const n = Object.assign({}, d.n); let str = n[s[0]] || '';
    while (str.length <= s[1]) str += '0';
    n[s[0]] = str.slice(0, s[1]) + SM.N_ABC[Math.max(0, Math.min(VMAX, v))] + str.slice(s[1] + 1);
    d.n = n; return SM.normDone(d);
  }
  // 這一輪做過幾次（0～2）；floor＝completion 判定已完成（舊紀錄回推＝至少 1 次）
  // 地板只給第 0 輪（舊紀錄回推）；解鎖、整冊重來之後（v ≥ 3）照格子算
  const times = (done, key, floor) => { const v = getV(done, key); return Math.max(RELOCK[key] && v < 3 ? Math.min(v, 1) : v % 3, floor && v < 3 ? 1 : 0); };
  // 📙 國中國文（jc:<單元>，JH_CHINESE_SPEC §6）：做過幾輪＝kids_jh_zh.u[單元].n（jh.js 每練完一輪 +1，jzh 分區同步取大）；一冊一條路徑；不在 kids_done.n 開群組（那在主文件）
  //   n 只會變大，所以家長解鎖／這冊重來記在本機 kids_lock_jc {單元: 那時的 n}（jcb）：這一輪次數＝n − jcb（不同步，見 KEYS.md）
  const JC_RE = /^jc:((?:hl|kh|ny)-g[7-9][ab]-[uyz]\d{1,2})$/;
  const isJc = key => JC_RE.test(String(key || ''));
  // 🔬 國一自然（mm:science:g7a3，G7_SCIENCE_SPEC）同一套：做過幾輪＝kids_jh_sc.u[單元].n（mindmap.js jDoneRec 每練完一輪練習題 +1，jsc 分區同步取大）；解鎖基準一樣記在 kids_lock_jc
  const SC_RE = /^mm:science:(g[7-9][ab]\d{1,2})$/;
  const isSc = key => SC_RE.test(String(key || ''));
  // 🌏 國一社會（s7:g7ag1，2026-12-04）同一套：做過幾輪＝kids_jh_so.done['g7ag1n']（s7.js 練習一組做完 +1，jso 同步取大）；解鎖基準 done['g7ag1b']
  const SO_RE = /^s7:(g7[ab][ghc]\d)$/;
  const isSo = key => SO_RE.test(String(key || ''));
  const isJh = key => isJc(key) || isSc(key) || isSo(key);
  // jh＝那一科的紀錄（kids_jh_zh／kids_jh_sc／kids_jh_so），或幾科一起 {jhzh, jhsc, jhso}（照單元挑）
  const jhOf = (jh, key) => (jh && (jh.jhzh || jh.jhsc || jh.jhso) ? (isJc(key) ? jh.jhzh : isSo(key) ? jh.jhso : jh.jhsc) : jh);
  // 一個單元的欄位 f（n＝做過幾輪、b＝家長解鎖／這冊重來那時的 n）：國文、自然在 u[單元][f]，社會在 done[單元 + f]
  const jhF = (jh, key, f) => { const k = String(key || ''), s = obj(jhOf(jh, k)); let m; const v = (m = JC_RE.exec(k) || SC_RE.exec(k)) ? obj(obj(s.u)[m[1]])[f] : (m = SO_RE.exec(k)) ? obj(s.done)[m[1] + f] : 0; return Math.max(0, Math.floor(+v || 0)); };
  const jcN = (jh, key) => jhF(jh, key, 'n');
  // 解鎖基準（2026-12-04 起跟著分區同步，取大）：紀錄裡的 b；jcb＝舊的本機 kids_lock_jc（搬過去之前也算）
  const jcB = (jh, key, jcb) => Math.max(jhF(jh, key, 'b'), Math.floor(+obj(jcb)[key]) || 0);
  const jcTimes = (zh, key, jcb) => Math.min(MAX, Math.max(0, jcN(zh, key) - jcB(zh, key, jcb)));
  // 單元測驗、段考模擬（Yoda 12-03）：不算次數、永遠不鎖（五下起總複習、成語單元測驗／總測驗、英檢模擬考）
  const isTest = key => /^mg:g[5-9][ab]R$/.test(key) || /^cy(u\d\d|all)$/.test(key) || /^[eia]-M-\d\d$/.test(key);
  const counted = key => (slot(key) != null || isJh(key)) && !isTest(alias(key));
  // 封頂的格子（kids_done.n 第 20 輪起 v ≥ 60：這一輪到不了 2 次、也解不開；國文／國一自然 n 封頂 99）：當作不鎖、不算進「這冊解鎖進度」，
  //   同一冊其他章照樣能整冊練滿換輪；值不往下改（同步取大）
  const JNMAX = 99, VSAT = 3 * Math.floor(VMAX / 3);
  const sat = (ctx, key) => (isJh(key) ? jcN(ctx, key) >= JNMAX : !!slot(key) && getV(obj(ctx).done, key) >= VSAT);

  // ---------- 一筆完成紀錄（KidsDone.record 的 sec/key/val）→ 哪個單元、是不是收尾 ----------
  // 回 null＝不算次數（沒達標、不是單元的一部分）；fin＝收尾（已完成後再做到就 +1）；self＝這件事本身就是完成（不看 completion）
  // 12-03 起：fin＝做完一輪練習（不看分數）；單元測驗、段考模擬回 null（不算）；fin 0＝只用來補地板（舊紀錄、第一次完成）
  function evOf(sec, key, val) {
    let m;
    key = String(key || '');
    if (sec === 'tb') return null;   // 英文課本考試＝單元測驗：不算（練習一輪由 app.js bump('tb:…')）
    if (sec === 'czFirst' || sec === 'qz') return { unit: 'mm:' + key, fin: sec === 'qz' ? 1 : 0 };
    if (sec === 'bal') return /^b[1-8]$/.test(key) ? { unit: 'math:balance', fin: key === 'b8' ? 1 : 0 } : null;
    if (sec === 'sd') return { unit: 'math:sd', fin: key === 'tri' ? 1 : 0 };
    if (sec === 'gw') return { unit: 'math:gw', fin: key === 'adv' ? 1 : 0 };
    if (sec === 'mp') return /^(test|p1|p2)$/.test(key) ? null : { unit: 'math:mul', fin: key === 'lit' ? 1 : 0 };
    if (sec === 'fr') return key === 'test' ? null : { unit: 'math:frc', fin: key === 'mix' ? 1 : 0 };
    if (sec === 'mg') { if ((m = /^(g[5-9][ab]\d{1,2})q$/.exec(key))) return { unit: 'mg:' + m[1], fin: 1 }; return null; }   // t＝單元測驗、R＝總複習：不算
    if (sec === 'geo') { if ((m = /^([mtw]\d)(p[1-3])$/.exec(key))) return { unit: 'geo:' + m[1], fin: m[2] === 'p3' ? 1 : 0 }; return null; }
    if (sec === 'mx') return MXL.indexOf(key) >= 0 ? { unit: 'mx:' + key, fin: 1 } : null;
    if (sec === 'ai') return { unit: 'ai:' + key, fin: 1 };
    if (sec === 'zh' || sec === 'cy') return isTest(alias(key)) ? null : { unit: key, fin: 1 };   // reading.js／idioms.js 只在讀完時記；成語單元測驗不算
    if (sec === 'n') return val && !isTest(alias(key)) ? { unit: key, fin: 1, self: 1 } : null;   // 漫畫、英檢、句型／片語隨機 10 題、英文課本練習（呼叫的地方已經判過「做完」）
    return null;
  }
  // 記一次：wasDone／isDone＝這筆紀錄之前／之後 completion 判定完成了沒（地板，只在第 0 輪）
  function step(done, ev, wasDone, isDone) {
    const v = getV(done, ev.unit), re = RELOCK[ev.unit] && v < 3, k = re ? 1 : Math.floor(v / 3); let e = Math.max(re ? Math.min(v, 1) : v % 3, wasDone && v < 3 ? 1 : 0);   // re：12/01 以前的舊次數最多算 1，寫到第 1 輪
    if (ev.fin) e = Math.min(MAX, e + 1);
    else if (e === 0 && isDone && v < 3) e = 1;
    const nv = 3 * k + e;
    return nv === v ? done : setV(done, ev.unit, nv);
  }
  // 跳到下一輪的 0（家長解鎖一個＝再 2 次；這冊重來／整冊練滿＝每一個都這樣）；一格最多 20 輪，再多就回 null
  const nextRound = v => 3 * (Math.floor(v / 3) + 1);
  function unlock(done, key) {
    const nv = nextRound(getV(done, key));
    return nv > VMAX ? null : setV(done, key, nv);
  }
  // 整冊跳到下一輪（keys＝路徑上的單元；國文、沒有格子的跳過）；tOf＝這一輪次數（含地板），0 的不用動（不多寫格子，同步不變大）
  function restart(done, keys, tOf) {
    let d = SMx().normDone(done); tOf = tOf || (k => times(done, k, false));
    (keys || []).forEach(k => { if (!slot(k) || !counted(k) || !tOf(k)) return; const nv = nextRound(getV(d, k)); if (nv <= VMAX) d = setV(d, k, nv); });
    return d;
  }

  // ---------- 完成了沒（地板）：completion.js 判定；國語篇目／成語、乘法題型、漫畫、英檢各自看紀錄 ----------
  function floorOf(key, data, ctx) {
    key = alias(key); ctx = ctx || {};
    const d = SMx().normDone(ctx.done); let m;
    if (/^zh\d-\d\d$/.test(key)) return !!d.zh[key];
    if (/^cy(\d{3}|r\d\d|u\d\d|all)$/.test(key)) return !!d.cy[key];
    if ((m = /^mx:(\w+)$/.exec(key))) return !!(d.mx[m[1]] && d.mx[m[1]].ok);
    if (/^v\de\d$/.test(key)) return !!obj(obj(ctx.comic).seen)[key];
    if (/^[eia]-/.test(key)) {
      const g = obj(ctx.gept);
      if (/-M-/.test(key)) return (Array.isArray(g.mock) ? g.mock : []).some(r => r && r.id === key);
      if (/-[SW]\d-/.test(key)) return !!obj(g.task)[key];
      return +obj(obj(g.best)[key]).p >= PASS;
    }
    if (/^(pat|ph):/.test(key)) return false;
    const KC = KCx(); if (!KC) return false;
    try { const r = KC.evaluate(key, data || {}, ctx); return !!(r && r.status === 'done'); } catch (e) { return false; }
  }
  // KidsDone.record 用：cur＝記之前、next＝completion.record 之後；回記好次數的 next
  function onRecord(cur, next, sec, key, val, data, ctx) {
    const ev = evOf(sec, key, val); if (!ev) return next;
    const c0 = Object.assign({}, ctx, { done: cur });
    if (ev.fin) try {   // 整冊都練滿 2 次：這一輪開始前整冊跳到下一輪（一起解鎖）
      const L = lookup(data, c0), p = L.byKey[alias(ev.unit)];
      if (p && prog(p, L.timesOf, L.satOf).full) next = restart(next, p.items.map(u => u.key), L.timesOf);
    } catch (e) { }
    const c1 = Object.assign({}, ctx, { done: next });
    return step(next, ev, getV(next, ev.unit) < 3 && floorOf(ev.unit, data, c0), ev.self || floorOf(ev.unit, data, c1));
  }

  // ---------- 學習路徑（找「下一個更難的」）----------
  const BACK = { english: ['index.html#tb', '← 回課本進度'], social: ['index.html#s/social', '← 回社會'], science: ['index.html#s/science', '← 回自然'], math: ['index.html#s/math', '← 回數學'], geo: ['index.html#s/geo', '← 回地理'], ai: ['index.html#s/ai', '← 回 AI'] };
  const back = (href, label) => ({ href, label });
  function paths(data) {
    data = data || {}; const out = [], KC = KCx();
    // 📙 國文：一冊一條（課程地圖 k 'jc' 的 group＝冊）
    if (KC) KC.catalog(data).filter(s => s.k === 'jc').forEach(s => [...new Set(s.units.map(u => u.group))].forEach(g => out.push({ id: 'jc:' + g, name: '國文 ' + g, back: back('index.html#s/chinese', '← 回國文'), items: s.units.filter(u => u.group === g).map(u => ({ key: u.key, title: g + ' ' + u.title, href: u.href })) })));
    // 一冊一條（12-03 整冊練滿才一起解鎖）：課程地圖的 group＝冊（英文課本、數學、社會自然）或部分（地理）；沒有 group 的科整科一條
    if (KC) KC.catalog(data).forEach(s => { const b = BACK[s.k]; if (b && s.units.length) [...new Set(s.units.map(u => u.group || ''))].forEach(g => out.push({ id: s.k + (g ? ':' + g : ''), name: s.name + (g ? ' ' + g : ''), back: back(b[0], b[1]), items: s.units.filter(u => (u.group || '') === g).map(u => ({ key: u.key, title: (/^[五六七八九][上下]$/.test(u.group || '') && u.title.indexOf(u.group) !== 0 ? u.group + ' ' : '') + u.title, href: u.href })) })); });   // 「五下 單元二」：冊別也寫出來，小孩才知道是哪一個
    // 國語閱讀路徑＝上線篇的目錄（chinese/data/catalog.js 有標題；2026-12-03 起內文按需載入，window.DATA_ZH 只有一部分，不能拿來排路徑）
    const zh = (data.zhCatalog || []).slice().sort((a, b) => (a.id < b.id ? -1 : 1));
    const zb = back('index.html#s/chinese', '← 回國語');
    // 一級一冊（12-03：整冊練滿才一起解鎖，300 篇一條太長）
    if (zh.length) [...new Set(zh.map(a => a.lv))].forEach(lv => out.push({ id: 'zh:L' + lv, name: '國語閱讀 L' + lv, back: zb, items: zh.filter(a => a.lv === lv).map(a => ({ key: a.id, title: 'L' + a.lv + '・' + (a.title || a.topic || a.id), href: 'chinese/reading.html?a=' + a.id })) }));
    const cy = data.cyCatalog, ci = 'chinese/idioms/idioms.html?';
    if (cy && cy.idioms) {
      // 只排已上線的（catalog ready；2026-12-03 第二批還沒寫完的不算）；單元＝已上線的素養閱讀那幾個單元
      const rd = x => x.ready !== false, cr = (cy.readings || []).filter(rd);
      const ci0 = cy.idioms.filter(rd);   // 成語一個單元一冊（那個單元的成語＋素養閱讀）；單元測驗、總測驗＝測驗，不算不鎖
      [...new Set(ci0.map(c => c.unit))].forEach(k => out.push({ id: 'cy:U' + k, name: '成語第 ' + k + ' 單元', back: zb, items: ci0.filter(c => c.unit === k).map(c => ({ key: c.id, title: c.n + '．' + c.word, href: ci + 'i=' + c.id })).concat(cr.filter(r => r.unit === k).map(r => ({ key: r.id, title: '第 ' + r.unit + ' 單元素養閱讀', href: ci + 'r=' + r.id }))) }));
      out.push({ id: 'cyu', name: '成語單元測驗', back: zb, items: cr.map(r => r.unit).map(k => ({ key: 'cyu' + pad(k, 2), title: '成語第 ' + k + ' 單元測驗', href: ci + 'u=' + k })) });
      out.push({ id: 'cyall', name: '成語總測驗', back: zb, items: [{ key: 'cyall', title: '成語總測驗', href: ci + 'u=all' }] });
    }
    const cm = data.comics;
    if (cm && cm.vols) cm.vols.forEach(v => { const es = v.eps.filter(e => e.ready); if (es.length) out.push({ id: 'comic:' + v.no, name: '世界史漫畫第 ' + v.no + ' 冊', back: back('comics/index.html', '📚 回漫畫目錄'), items: es.map(e => ({ key: e.id, title: '第 ' + v.no + ' 冊第 ' + e.id.split('e')[1] + ' 話〈' + e.t + '〉', href: 'comics/' + e.id + '.html' })) }); });
    const gp = data.gept;
    // shortcut: 中高級 u（2026-11-21）不進做過幾次／鎖：done.n 會同步，u 最壞約多 120 B，同步預算只剩 799 B（要留 700 B）；有空間時 slot()／keyOf() 的 [eia] 加 u、拿掉這個 filter
    if (gp) Object.keys(gp).filter(lv => lv !== 'u').forEach(lv => Object.keys(obj(gp[lv])).forEach(pt => {
      const pg = pt === 'M' ? 'mock' : /^[SW]/.test(pt) ? 'task' : 'practice';
      out.push({ id: 'gp:' + lv + pt, name: '全民英檢 ' + lv + pt, back: back('gept/index.html?lv=' + lv, '← 回英檢準備區'), items: gp[lv][pt].map(s => ({ key: s.id, title: s.t || s.id, href: 'gept/' + pg + '.html?set=' + s.id })) });
    }));
    // 乘法快算的路徑（2026-12-01）：九九 → 二位×一位 → 二位×整十 → 二位×二位 → 三位×一位 → 三位×二位（每日清單、最後一個＝永遠不鎖）
    out.push({ id: 'mx', name: '乘法快算', back: back('index.html#s/math', '← 回數學'), items: MXL.concat('d32').map(k => ({ key: 'mx:' + k, title: '乘法快算：' + (MX_NAME[k] || '三位數×二位數'), href: 'index.html#s/math/multiply' })) });
    out.push({ id: 'pat', name: '句型隨機 10 題', back: back('index.html#learn/patterns', '← 回句型'), items: PAT_LV.map((t, i) => ({ key: 'pat:' + (i + 1), title: '句型隨機 10 題：' + t, href: 'index.html#learn/patterns' })) });
    // 片語隨機 10 題（ph:1～3）12-04 起不鎖（英文四區不上章節鎖）：不列路徑＝舊的 ✓2 也不會顯示上鎖；slot／keyOf 留著，同步格式不變
    return out;
  }
  // 一冊的進度：幾個單元這一輪已滿 2 次／一共幾個會鎖的；todo＝還沒滿的（照路徑順序）；full＝全部滿了（整冊一起解鎖）
  const lockable = k => counted(k) && !EXEMPT[k];
  function prog(path, timesOf, satOf) {
    const xs = (path ? path.items : []).filter(u => lockable(u.key) && !(satOf && satOf(u.key))), todo = xs.filter(u => timesOf(u.key) < MAX);
    return { done: xs.length - todo.length, total: xs.length, full: xs.length > 0 && !todo.length, todo };
  }
  // 一個單元在冊裡的狀態：n＝這一輪做過幾次、locked、todo＝同一冊還沒滿 2 次的（最多 5 個，照順序）、book＝{id, name, done, total}
  function view(path, key, timesOf, satOf) {
    key = alias(key);
    const items = path ? path.items : [], i = items.findIndex(u => u.key === key), n = timesOf(key), pg = prog(path, timesOf, satOf);
    const locked = i >= 0 && lockable(key) && n >= MAX && !pg.full && !(satOf && satOf(key)), todo = locked ? pg.todo.slice(0, 5) : [];
    return { key, n, locked, next: todo[0] || null, todo, book: { id: path ? path.id : '', name: (path && path.name) || '', done: pg.done, total: pg.total }, title: i >= 0 ? items[i].title : key, back: path ? path.back : null };
  }
  // 一份紀錄的查表：key → view(…)（不在任何路徑上回 null）。瀏覽器 snap() 和小助理（assistant-core.js）共用
  function lookup(data, ctx) {
    ctx = ctx || {}; const ps = paths(data), byKey = {}, memo = {};
    ps.forEach(p => p.items.forEach(u => { if (!byKey[u.key]) byKey[u.key] = p; }));
    const timesOf = k => (k in memo ? memo[k] : (memo[k] = isJh(k) ? jcTimes(ctx, k, ctx.jcb) : times(ctx.done, k, floorOf(k, data, ctx))));
    const satOf = k => sat(ctx, alias(k));
    const state = (key, path) => { key = alias(key); return view(path || byKey[key] || null, key, timesOf, satOf); };
    return { ps, byKey, timesOf, satOf, state, of: key => { key = alias(key); return counted(key) && byKey[key] ? state(key) : null; } };
  }
  // 標示文字：沒做＝空、做 1 次 ✓1、做 2 次 ✓2（鎖住的 ✓2 🔒）
  const badgeText = st => (!st || !st.n ? '' : st.locked ? '✓' + st.n + ' 🔒' : '✓' + st.n);
  // 單元頁網址 → 單元 id（直接打網址、深層連結也擋；錯題、複習、段考模擬、預覽不擋）
  //   只放過那一頁真的有做的模式、真的值（亂加 ?mistakes=x、?review=1 不能繞過）；preview＝作者預覽只在本機（localhost）放過（它在國語、成語也會跳過等級鎖）
  const MK_PG = /^(math\/(balance|short-division|multiples|fraction|grade)|mindmap\/(social|science|science7)|geo\/unit|chinese\/reading|gept\/practice|chinese\/jh\/jh|social7\/unit)\.html$/;
  function keyFromUrl(rel, search, host) {
    const q = new URLSearchParams(search || ''), g = k => q.get(k) || '';
    rel = String(rel || '').replace(/^\/+/, ''); let m;
    const mm = /^mindmap\//.test(rel);
    if ((g('mistakes') === '1' && MK_PG.test(rel)) || (g('mistakes') === 'word' && rel === 'math/short-division.html')
      || (mm && g('review') === '1') || (mm && /^(1|sel)$/.test(g('mock'))) || (g('mock') && /^(math\/grade|chinese\/jh\/jh|social7\/unit)\.html$/.test(rel))
      || (g('preview') === '1' && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(host || ''))) return null;
    if (rel === 'math/balance.html') return 'math:balance';
    if (rel === 'math/short-division.html') return g('tab') === 'word' ? 'math:gw' : 'math:sd';
    if (rel === 'math/multiples.html') return 'math:mul';
    if (rel === 'math/fraction.html') return 'math:frc';
    if (rel === 'math/grade.html') return /^g[5-9][ab]\d{1,2}$/.test(g('u')) ? 'mg:' + g('u') : /^g[5-9][ab]$/.test(g('r')) ? 'mg:' + g('r') + 'R' : null;
    if ((m = /^mindmap\/(social|science)\.html$/.exec(rel))) return /^[un]\d{1,2}$/.test(g('u')) ? 'mm:' + m[1] + ':' + g('u') : null;
    if (rel === 'mindmap/science7.html') return isSc('mm:science:' + g('u')) ? 'mm:science:' + g('u') : null;
    if (rel === 'geo/unit.html') return /^[mtw]\d$/.test(g('u')) ? 'geo:' + g('u') : null;
    if ((m = /^ai\/([a-z-]+)\.html$/.exec(rel)) && AIS.indexOf(m[1]) >= 0) return 'ai:' + m[1];
    if (rel === 'chinese/reading.html') return /^zh\d-\d\d$/.test(g('a')) ? g('a') : null;
    if (rel === 'chinese/idioms/idioms.html') { if (/^cy\d{3}$/.test(g('i'))) return g('i'); if (/^cyr\d\d$/.test(g('r'))) return g('r'); if (/^\d{1,2}$/.test(g('u'))) return 'cyu' + pad(g('u'), 2); if (g('u') === 'all') return 'cyall'; return null; }
    if ((m = /^comics\/(v\de\d)\.html$/.exec(rel))) return m[1];
    if (/^gept\/(practice|mock|task)\.html$/.test(rel)) return /^[eia]-([LRSW]\d|M)-\d\d$/.test(g('set')) ? g('set') : null;
    if (rel === 'chinese/jh/jh.html') return isJc('jc:' + g('u')) ? 'jc:' + g('u') : null;
    if (rel === 'social7/unit.html') return isSo('s7:' + g('u')) ? 's7:' + g('u') : null;
    return null;
  }
  // 名字（家長頁；這一頁沒載入目錄時用）
  function nameOf(key, data) {
    key = alias(key); let m;
    for (const p of paths(data)) { const u = p.items.find(x => x.key === key); if (u) return u.title; }
    if ((m = /^zh(\d)-(\d\d)$/.exec(key))) return '國語閱讀 L' + m[1] + ' 第 ' + (+m[2]) + ' 篇';
    if ((m = /^cy(\d{3})$/.exec(key))) return '成語 第 ' + (+m[1]) + ' 個';
    if ((m = /^cyr(\d\d)$/.exec(key))) return '成語 第 ' + (+m[1]) + ' 單元素養閱讀';
    if ((m = /^cyu(\d\d)$/.exec(key))) return '成語 第 ' + (+m[1]) + ' 單元測驗';
    if (key === 'cyall') return '成語總測驗';
    if ((m = /^v(\d)e(\d)$/.exec(key))) return '世界史漫畫 第 ' + m[1] + ' 冊第 ' + m[2] + ' 話';
    if ((m = /^([eia])-([LRSW]\d|M)-(\d\d)$/.exec(key))) return '全民英檢' + ({ e: '初級', i: '中級', a: '高級' })[m[1]] + ' ' + (m[2] === 'M' ? '模擬考' : m[2]) + ' 第 ' + (+m[3]) + ' 組';
    return key;
  }

  // 國文、自然、社會的解鎖、這冊重來：回 {單元: 那時的 n}（瀏覽器用 withB 寫進各科紀錄的 b，跟著分區同步）
  function jcUnlock(jcb, zh, key) { const o = Object.assign({}, obj(jcb)); if (isJh(key)) o[key] = jcN(zh, key); return o; }
  function jcRestart(jcb, zh, keys) { let o = obj(jcb); (keys || []).forEach(k => { if (isJh(k) && jcTimes(zh, k, o)) o = jcUnlock(o, zh, k); }); return o; }
  // 把 {單元: b} 寫進那一科的紀錄（取大，不會變小）：回 { zh?, sc?, so? } 只有變了的科（新物件）；put＝[科, 節, id, 值]（給 KidsJH.put）
  function withB(jh, map) {
    const out = {}, cur = { zh: obj(obj(jh).jhzh), sc: obj(obj(jh).jhsc), so: obj(obj(jh).jhso) };
    Object.keys(obj(map)).forEach(key => {
      const v = Math.min(99, Math.floor(+map[key]) || 0), sub = isJc(key) ? 'zh' : isSc(key) ? 'sc' : isSo(key) ? 'so' : '';
      if (!sub || v <= 0 || jhF(cur[sub], key, 'b') >= v) return;
      const s = out[sub] = out[sub] || { s: JSON.parse(JSON.stringify(cur[sub])), put: [] }, id = (JC_RE.exec(key) || SC_RE.exec(key) || SO_RE.exec(key))[1];
      if (sub === 'so') { s.s.done = obj(s.s.done); s.s.done[id + 'b'] = v; s.put.push(['so', 'done', id + 'b', v]); }
      else { s.s.u = obj(s.s.u); s.s.u[id] = Object.assign({}, obj(s.s.u[id]), { b: v }); s.put.push([sub, 'u', id, s.s.u[id]]); }
      cur[sub] = s.s;
    });
    return out;
  }
  // 這一輪的記號：✓✓／✓·／··
  const marks = n => (n >= MAX ? '✓✓' : n === 1 ? '✓·' : '··');

  const KL = { MAX, PASS, EXEMPT, RELOCK, MXL, MX_NAME, PAT_LV, PH_LV, alias, slot, keyOf, getV, setV, times, isJc, isSc, isSo, isJh, isTest, counted, lockable, jcN, jcB, jcTimes, jcUnlock, jcRestart, withB, evOf, step, unlock, restart, nextRound, floorOf, onRecord, paths, prog, view, lookup, badgeText, marks, keyFromUrl, nameOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = KL;
  root.KidsLock = KL;
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  // =====================================================================
  // 瀏覽器
  // =====================================================================
  const cs = document.currentScript, BASE = cs && cs.src ? cs.src.replace(/kids-lock\.js(\?.*)?$/, '') : new URL('.', location.href).href;
  const abs = h => { try { return new URL(h, BASE).href; } catch (e) { return h; } };
  const K_JCB = 'kids_lock_jc';
  const ld = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // 同一個畫面一次畫很多格：資料只讀一次（下一輪事件迴圈就重讀）
  let snapC = null;
  const rawDone = () => { try { return localStorage.getItem('kids_done') || ''; } catch (e) { return ''; } };
  function snap() {
    if (snapC && snapC.raw === rawDone()) return snapC;   // 同一輪裡 kids_done 變了（剛記一筆）就重讀
    const W = window, KD = W.KidsDone, base = KD ? KD.data() : {};
    const data = Object.assign({}, base, { zhCatalog: base.zhCatalog && base.zhCatalog.length ? base.zhCatalog : (W.DATA_ZH_CATALOG || []), cyCatalog: base.cyCatalog || W.DATA_CY_CATALOG || null, comics: W.COMIC_CATALOG || null, gept: W.GEPT_CATALOG || null });
    const ctx = Object.assign(KD ? KD.ctx() : { done: ld('kids_done', {}) }, { comic: ld('kids_comic', {}), gept: ld('kids_gept', {}), jhzh: ld('kids_jh_zh', {}), jhsc: ld('kids_jh_sc', {}), jhso: ld('kids_jh_so', {}), jcb: ld(K_JCB, {}) });
    snapC = Object.assign(lookup(data, ctx), { data, ctx, raw: rawDone() });
    setTimeout(() => { snapC = null; }, 0);
    return snapC;
  }
  const fresh = () => { snapC = null; };
  // 單元狀態；path 可以自己給（同一頁有更完整的清單時）。壞資料、沒資料＝不鎖（不會讓頁面打不開）
  function state(key, path) { try { return snap().state(key, path); } catch (e) { return { key, n: 0, locked: false, next: null, todo: [], book: { id: '', name: '', done: 0, total: 0 }, title: key, back: null }; } }
  // 清單上的標示：<span class="kl-b">✓1</span>／✓2 🔒（灰）；沒做回空字串
  function badge(key, path) { try { if (!counted(alias(key))) return ''; css(); const st = state(key, path), t = badgeText(st); return t ? `<span class="kl-b${st.locked ? ' kl-lk' : ''}" title="${st.locked ? '這一輪練過 ' + st.n + ' 次，鎖住了：同一冊都練滿就一起解鎖' : '這一輪練過 ' + st.n + ' 次'}">${esc(t)}</span>` : ''; } catch (e) { return ''; } }
  const isLocked = (key, path) => { try { return state(key, path).locked; } catch (e) { return false; } };
  const offCls = (key, path) => (isLocked(key, path) ? ' kl-off' : '');

  let cssDone = false;
  function css() {
    if (cssDone || !document.head) return; cssDone = true;
    const s = document.createElement('style');
    s.textContent = '.kl-b{display:inline-block;margin-left:6px;padding:0 .55em;border-radius:999px;background:var(--ok-bg,#d3f2e1);color:var(--ok-ink,#145c38);font-weight:800;font-size:.85em;line-height:1.7;white-space:nowrap;vertical-align:middle}'
      + '.kl-b.kl-lk{background:var(--track,#e3e6ea);color:var(--muted,#4a5563)}'
      + '.kl-off{filter:grayscale(1);opacity:.6}.kl-off .kl-b{opacity:1}'
      + '.kl-gate{position:fixed;inset:0;z-index:2147483000;background:var(--bg,rgba(240,242,245,.98));display:flex;align-items:flex-start;justify-content:center;padding:16px;box-sizing:border-box;overflow:auto}'
      + '.kl-card{box-sizing:border-box;width:100%;max-width:540px;margin:auto;background:var(--card,#fff);border:3px solid var(--line,#c3c9d2);border-radius:22px;padding:22px 20px;text-align:center;color:var(--ink,#263445);font-size:1.1rem;line-height:1.55;box-shadow:0 8px 30px rgba(0,0,0,.12)}'
      + '.kl-ic{font-size:3rem;line-height:1.2}.kl-card h2{margin:.2em 0 .35em;font-size:1.5rem;color:var(--ink,#263445)}.kl-card p{margin:.45em 0}'
      + '.kl-what b{font-size:1.15rem}.kl-card .kl-go{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:52px;padding:8px 16px;margin:8px 0;font-size:1.08rem;font-weight:800;border-radius:16px;text-decoration:none;cursor:pointer;text-align:left}'
      + '.kl-todo{list-style:none;margin:6px 0;padding:0}.kl-todo li{margin:0}'
      + '.kl-card .kl-back,.kl-card .kl-alt{display:inline-flex;align-items:center;min-height:44px;padding:6px 14px;margin:6px 4px 0;text-decoration:none}'
      + '.kl-sm{font-size:.92rem;color:var(--muted,#56616f)}.kl-inline{margin:16px auto}'
      + '.kl-bar{display:flex;gap:3px;margin:6px 0 2px;padding:4px;border:2px solid var(--line,#c3c9d2);border-radius:12px;background:var(--card,#fff)}.kl-bar i{flex:1;height:18px;border-radius:5px;background:var(--track,#e3e6ea);min-width:4px}.kl-bar i.on{background:#2fb36d}'
      + '.kl-bl{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:.95rem;font-weight:800;text-align:left}.kl-bl small{font-weight:400;color:var(--muted,#56616f)}'
      + '.kl-pin{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;margin:8px 0}.kl-pin input{font-size:1.1rem;padding:6px 10px;width:9em;border:2px solid var(--line,#c3c9d2);border-radius:10px}.kl-pmsg{flex-basis:100%;font-size:.92rem;color:var(--no-ink,#b4232a);min-height:1.2em}'
      + '.kl-mk{font-family:ui-monospace,Menlo,Consolas,monospace;letter-spacing:.05em;color:var(--ok-ink,#145c38);font-weight:800}';
    (document.head || document.documentElement).appendChild(s);
  }
  // 「這冊解鎖進度」：▕████░░▏ 2/6 章練滿（家長頁、小孩的鎖卡共用；數字＝view() 的 book）
  function barHtml(b) {
    b = obj(b); const t = Math.max(0, +b.total || 0), d = Math.min(t, Math.max(0, +b.done || 0)); if (!t) return '';
    const cells = t <= 40 ? Array.from({ length: t }, (_, i) => `<i${i < d ? ' class="on"' : ''}></i>`).join('') : `<i class="on" style="flex:${d}"></i><i style="flex:${t - d}"></i>`;
    return `<div class="kl-bw"><div class="kl-bl"><span>這冊解鎖進度${b.name ? ` <small>${esc(b.name)}</small>` : ''}</span><span>${d}/${t} 章練滿</span></div>`
      + `<div class="kl-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${t}" aria-valuenow="${d}" aria-label="這冊解鎖進度：${t} 章裡有 ${d} 章這一輪練滿 2 次">${cells}</div>`
      + `<p class="kl-sm">全部練滿，整冊一起解鎖${d < t ? `：再練 ${t - d} 章，這冊就全部解鎖` : ''}</p></div>`;
  }
  // 家長頁「這冊重來」：先講按了會怎樣，鈕收在裡面，滑畫面時不會誤按。restartPath 只把這一輪的次數歸 0（kids_done.n、國中的 b），題數、對錯、錯題都在別的紀錄
  const redoHtml = btns => `<details class="kl-redo"><summary>想整冊重新練一輪？</summary><p class="muted">按「這冊重來」，這一冊每一章的「練了幾次」會歸零，鎖住的也一起打開。做過的題數、答對率、錯題本都不會不見。按了要再輸入家長密碼才算數。</p>${btns}</details>`;
  // 鎖住的卡（12-03）：「這章已經練 2 次了，先去練這幾章：」＋這冊解鎖進度＋還沒滿的章（照順序，最多 5 個）＋請家長解鎖
  //   opts.alt＝[{label, fn}]（同一頁還能做的：單元測驗、錯題）；opts.go(u)＝同一頁換過去（不換網址）；opts.retry()＝家長解鎖後接著做
  function cardHtml(st, opts) {
    opts = opts || {}; const b = opts.back || st.back, todo = st.todo || (st.next ? [st.next] : []);
    const link = u => opts.go ? `<button type="button" class="btn primary kl-go" data-kl-go="${esc(u.key)}"><span>${esc(u.title)}</span><span class="kl-mk">${marks(state(u.key).n)}</span></button>`
      : `<a class="btn primary kl-go" href="${esc(opts.local ? u.href.replace(/^index\.html(?=#)/, '') : abs(u.href))}" target="_top" data-kl-go="${esc(u.key)}"><span>${esc(u.title)}</span><span class="kl-mk">${marks(state(u.key).n)}</span></a>`;
    return `<div class="kl-card" role="alertdialog" aria-labelledby="kl-h" data-kl="${esc(st.key)}"><div class="kl-ic" aria-hidden="true">🔒</div><h2 id="kl-h">這章這一輪已經練 ${st.n} 次了</h2>`
      + `<p class="kl-what"><b>${esc(st.title)}</b> <span class="kl-b kl-lk">✓${st.n} 🔒</span></p>`
      + barHtml(st.book)
      + (todo.length ? `<p>先去練這幾章：</p><ul class="kl-todo">${todo.map(u => `<li>${link(u)}</li>`).join('')}</ul>` : '')
      + (opts.alt || []).map((a, i) => `<button type="button" class="btn kl-alt" data-kl-alt="${i}">${esc(a.label)}</button>`).join('')
      + `<p class="kl-sm">段考前想再練這一章？請爸爸媽媽輸入家長密碼解鎖。</p><button type="button" class="btn kl-alt" data-kl-ask>🔑 請家長解鎖</button><div class="kl-pinbox"></div>`
      + (b && !opts.noBack ? `<p><a class="btn kl-back" href="${esc(opts.local ? b.href.replace(/^index\.html(?=#)/, '') : abs(b.href))}" target="_top">${esc(b.label)}</a></p>` : '') + '</div>';
  }
  // 家長密碼（parent-pin.js；這一頁沒載就從 BASE 補載）
  function pin() { let P = window.KSParentPin; try { if (!P && window.top !== window) P = window.top.KSParentPin; } catch (e) { } return P || null; }
  let pinLoading = false;
  function loadPin() { if (pin() || pinLoading || !document.head) return; pinLoading = true; const s = document.createElement('script'); s.src = BASE + 'parent-pin.js'; document.head.appendChild(s); }
  // 在 host 裡放一個密碼框；對了才 onOk()
  function askPin(host, onOk) {
    if (!host) return; loadPin();
    host.innerHTML = '<div class="kl-pin"><label>家長密碼 <input type="password" inputmode="numeric" autocomplete="off" class="kl-pw"></label><button type="button" class="btn primary kl-pok">確定</button><span class="kl-pmsg" role="status" aria-live="polite"></span></div>';
    const inp = host.querySelector('.kl-pw'), msg = host.querySelector('.kl-pmsg'), go = () => {
      const P = pin();
      if (!P) { msg.textContent = '家長密碼還在載入，請再按一次確定。'; loadPin(); return; }
      try { if (P.isSet && !P.isSet()) { msg.textContent = '還沒設定家長密碼：請到「家長」頁先設定。'; return; } } catch (e) { }
      if (!P.verify(String(inp.value || '').trim())) { msg.textContent = P.lockLeft && P.lockLeft() ? '家長密碼錯太多次，15 分鐘後再試。' : '家長密碼不對，再試一次。'; inp.value = ''; return; }
      host.innerHTML = ''; onOk();
    };
    host.querySelector('.kl-pok').onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); };
    try { inp.focus(); } catch (e) { }
  }
  function bindGo(el, st, opts) {
    opts = opts || {};
    el.querySelectorAll('[data-kl-go]').forEach(g => { if (opts.go) g.onclick = () => { const u = (st.todo || []).find(x => x.key === g.getAttribute('data-kl-go')) || st.next; close(); opts.go(u); }; });
    el.querySelectorAll('[data-kl-alt]').forEach(a => { a.onclick = () => { const x = (opts.alt || [])[+a.getAttribute('data-kl-alt')]; close(); if (x && x.fn) x.fn(); }; });
    const ask = el.querySelector('[data-kl-ask]');
    if (ask) ask.onclick = () => askPin(el.querySelector('.kl-pinbox'), () => { unlockKey(st.key); close(); if (opts.retry) opts.retry(); else if (opts.inline && opts.rerender) opts.rerender(); });
  }
  // 進頁／開始一輪前檢查：鎖住就蓋一張全畫面的卡（下面的練習點不到）；回 true＝鎖住了。國文整冊練滿：在這裡一起跳到下一輪（本機）
  let gateKey = null, gateOpts = null, inerted = [];
  // 卡開著：其他 body 子元素 inert（鍵盤 Tab 不會跑到下面的練習）；關卡時只還原自己設的
  function close() { const g = document.getElementById('kl-gate'); if (g) g.remove(); gateKey = null; inerted.forEach(e => { e.inert = false; }); inerted = []; if (document.body) document.body.style.overflow = ''; }
  function gate(key, opts) {
    let st; try { fresh(); st = state(key, opts && opts.path); } catch (e) { return false; }
    try { if (isJh(alias(key)) && !st.locked && st.book.total && st.book.done === st.book.total) { restartPath((opts && opts.path) || st.book.id); fresh(); st = state(key, opts && opts.path); } } catch (e) { }
    if (!st.locked) { if (gateKey) close(); return false; }
    css(); close(); loadPin();
    const g = document.createElement('div'); g.className = 'kl-gate'; g.id = 'kl-gate'; g.innerHTML = cardHtml(st, opts);
    (document.body || document.documentElement).appendChild(g); if (document.body) { document.body.style.overflow = 'hidden'; inerted = [...document.body.children].filter(e => e !== g && !e.inert && e.tagName !== 'SCRIPT'); inerted.forEach(e => { e.inert = true; }); }
    bindGo(g, st, opts); gateKey = key; gateOpts = opts || null;
    try { const a = g.querySelector('.kl-go'); if (a) a.focus(); } catch (e) { }
    return true;
  }
  // 別台的家長解鎖同步進來：卡片自己拿掉（只拿掉，不會在做到一半時突然蓋上來）
  function recheck() { if (!gateKey) return; fresh(); if (!state(gateKey, gateOpts && gateOpts.path).locked) close(); }
  window.addEventListener('kids-sync-updated', () => setTimeout(recheck, 50));
  window.addEventListener('kesync-data', () => setTimeout(recheck, 50));
  window.addEventListener('storage', e => { if (e.key === null || e.key === 'kids_done' || e.key === 'kids_jh_zh' || e.key === 'kids_jh_sc' || e.key === 'kids_jh_so' || e.key === K_JCB) setTimeout(recheck, 50); });

  function touch() { try { const S = window.KESync; if (S && S.touch) S.touch(); } catch (e) { } }
  function write(next, cur) { const SM = SMx(); if (SM.canon(next) === SM.canon(SM.normDone(cur))) return false; try { localStorage.setItem('kids_done', JSON.stringify(next)); } catch (e) { return false; } fresh(); touch(); try { window.dispatchEvent(new CustomEvent('kids-done-changed')); } catch (e) { } return true; }
  const jhNow = () => ({ jhzh: ld('kids_jh_zh', {}), jhsc: ld('kids_jh_sc', {}), jhso: ld('kids_jh_so', {}) });
  const JH_KEY = { zh: 'kids_jh_zh', sc: 'kids_jh_sc', so: 'kids_jh_so' };
  // {單元: b} 寫進各科紀錄（KidsJH.put → 國中分區同步；沒有 KidsJH 或不收就寫本機，下次同步補傳）；回 false＝有一科沒寫成
  function writeB(map) {
    let okAll = true; const W = withB(jhNow(), map);
    let J = window.KidsJH; try { if (!J && window.top !== window) J = window.top.KidsJH; } catch (e) { }
    Object.keys(W).forEach(sub => {
      let viaJ = false; try { viaJ = !!(J && J.put) && W[sub].put.every(a => J.put(a[0], a[1], a[2], a[3])); } catch (e) { }
      if (!viaJ) try { localStorage.setItem(JH_KEY[sub], JSON.stringify(W[sub].s)); touch(); } catch (e) { okAll = false; }
    });
    fresh(); return okAll;
  }
  // 12-03 那版記在本機 kids_lock_jc 的解鎖：搬進各科紀錄（跟著同步）後才刪
  function migrateJcb() { const o = ld(K_JCB, null); if (o && typeof o === 'object' && writeB(o)) try { localStorage.removeItem(K_JCB); } catch (e) { } }
  // 沒有 kids-done.js 的頁面（漫畫、英檢、英文課本練習）記一次：呼叫的地方在寫自己的本機紀錄「之前」叫（才分得出第一次）
  function bump(key) { try { const S = snap(), cur = ld('kids_done', {}); return write(onRecord(cur, SMx().normDone(cur), 'n', key, 1, S.data, S.ctx), cur); } catch (e) { return false; } }
  // 解鎖一個（再 2 次）；回 false＝解不開（一格解鎖太多次）
  function unlockKey(key) {
    try {
      key = alias(key);
      if (isJh(key)) return writeB(jcUnlock({}, jhNow(), key));
      const cur = ld('kids_done', {}), next = unlock(cur, key); if (!next) return false;
      write(next, cur); try { const S = window.KESync; if (S && S.now) S.now(); } catch (e) { }
      return true;
    } catch (e) { return false; }
  }
  // 這冊重來：整冊跳到下一輪的 0（path＝路徑物件或 id）
  function restartPath(path) {
    const S = snap(), p = typeof path === 'string' ? S.ps.find(x => x.id === path) : path; if (!p) return false;
    const keys = p.items.map(u => u.key), cur = ld('kids_done', {});
    if (keys.some(isJh)) writeB(jcRestart({}, jhNow(), keys));
    write(restart(cur, keys, S.timesOf), cur); try { const K = window.KESync; if (K && K.now) K.now(); } catch (e) { }
    return true;
  }

  // ---------- 家長頁：已上鎖單元逐一解鎖、這冊重來（都要家長密碼）----------
  function lockedList() {
    const S = snap(), out = [], seen = {}, KG = window.KidsGrades, see = k => !KG || !KG.allowed || KG.allowed('', k);   // 帳號鎖定年級：別的年級的不列
    S.ps.forEach(p => p.items.forEach(u => { if (seen[u.key] || !see(u.key)) return; seen[u.key] = 1; const st = state(u.key); if (st.locked) out.push({ key: u.key, title: st.title, n: st.n, book: st.book }); }));
    return out;
  }
  function parentHtml() {
    let L = []; try { L = lockedList(); } catch (e) { }
    const books = {}; L.forEach(x => { if (x.book.id && !books[x.book.id]) books[x.book.id] = x.book; });
    return `<section class="card" id="kl-parent"><h2>🔒 練滿 2 次、自動上鎖的單元（${L.length}）</h2><p>這是系統自動鎖的，不是家長手動鎖。</p><p class="muted">同一個單元練完 2 次就先鎖住，讓孩子去練別章；整冊每一章都練滿 2 次，就全部打開。鎖住時，錯題、單元測驗、段考模擬照樣能做。還沒學會、或段考前想再練，按「解鎖」就能再練 2 次（要家長密碼）。</p>`
      + (L.length ? `<ul class="list">${L.map(x => `<li><span>${esc(x.title)}</span> <span class="kl-b kl-lk">✓${x.n} 🔒</span> <button type="button" class="btn" data-kl-unlock="${esc(x.key)}">🔓 解鎖</button></li>`).join('')}</ul>`
        + redoHtml(`<div class="row wrap">${Object.values(books).map(b => `<button type="button" class="btn" data-kl-restart="${esc(b.id)}">🔄 這冊重來：${esc(b.name || b.id)}（${b.done}/${b.total}）</button>`).join('')}</div>`) : '<p class="muted" id="kl-none">目前沒有上鎖的單元。</p>')
      + '<div class="kl-pinbox" id="kl-ppin"></div></section>';
  }
  // 家長頁按鈕（kids-daily 的熱度圖、上面的清單共用）：data-kl-unlock="<單元>"、data-kl-restart="<冊 id>"；按了先問家長密碼
  function bindParent(el, rerender) {
    css(); el = el || document;
    const host = b => { let h = b.parentNode.querySelector(':scope > .kl-pinbox'); if (!h) { h = document.createElement('div'); h.className = 'kl-pinbox'; b.insertAdjacentElement('afterend', h); } return h; };
    el.querySelectorAll('[data-kl-unlock]').forEach(b => { b.onclick = () => askPin(host(b), () => { if (!unlockKey(b.getAttribute('data-kl-unlock'))) alert('這個單元解鎖太多次了，沒辦法再解鎖。'); if (rerender) rerender(); }); });
    el.querySelectorAll('[data-kl-restart]').forEach(b => { b.onclick = () => askPin(host(b), () => { restartPath(b.getAttribute('data-kl-restart')); if (rerender) rerender(); }); });
  }

  // 進頁就檢查（單元頁網址）；index.html 的課本單元、句型片語等級由 app.js 自己問；MANUAL 的頁在「開始練習一輪」時自己問（單元測驗、錯題照樣能做）
  //   倍數、分數、地理單元頁同一頁有單元測驗：也在「開始練習一輪」時才問（pStart／start），測驗照樣能做
  const MANUAL = /^(math\/(grade|multiples|fraction)|geo\/unit|mindmap\/(social|science|science7)|chinese\/jh\/jh|social7\/unit)\.html$/;
  function auto() {
    try { migrateJcb(); } catch (e) { }
    try {
      const bp = decodeURIComponent(new URL(BASE).pathname), p = decodeURIComponent(location.pathname), rel = p.indexOf(bp) === 0 ? p.slice(bp.length) : '';
      const key = rel && !MANUAL.test(rel) ? keyFromUrl(rel, location.search, location.hostname) : null;
      if (key) gate(key);
    } catch (e) { }
  }
  Object.assign(KL, { state, badge, isLocked, offCls, cardHtml, barHtml, redoHtml, bindGo, gate, close, bump, unlockKey, restartPath, askPin, parentHtml, bindParent, lockedList, auto, css, abs, _snap: snap });
  if (document.body) auto(); else document.addEventListener('DOMContentLoaded', auto);
})(typeof window !== 'undefined' ? window : globalThis);
