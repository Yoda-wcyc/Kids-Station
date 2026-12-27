/* listen.js — 🎧 英文聽力：每天 20 題（12-06c；題型照五上 U3 考卷聽力第一、二大題）。只有出題的純函式，畫面在 app.js（#listen，沿用作答頁 pQuiz／answer）。
   三種題（都用題庫裡「已經有的題號」，不新增題號 → 同步文件、學會紀錄、錯題本的格式都不變）：
     w 聽單字 8 題：w:<字>:en2zh（念英文字，選中文；錯的選項＝同一組／同一類的字，中文不能重疊）
     s 聽句子 6 題：tb:<單元>:li:<句子>（念一句，選意思對的中文；錯的選項＝同一組的句子）
     q 聽問句 6 題：tb:<單元>:ans:<問答>（念問句，從 3 句英文選回答；錯的選項＝資料裡寫好的錯答，cue 提示照樣給）
   每題 3 個選項（同考卷 A／B／C）。同一天同一座島＝同一組題：亂數種子＝日期（台北 YYMMDD）＋島。
   取材（呼叫端 app.js 先篩好）：units＝這座島的課本單元（KidsGrades.only）、learned＝已經學到的單元（有答對過那一課的題）、words＝這座島主區的字（KE.wordZones／家長的單字範圍）。
     課本單元先出已經學到的：照課本順序，到「最後一個學過的單元」為止；一課都沒學過＝第一課；不夠才往後面的單元補。
   12-23 五六年級島改成考卷題型（題庫 data/listen/<單元>.js → window.LISTEN_EXAM，出題 pickExam → examSet；檔案進聽力頁才載，app.js lnLoad）；上面三種題國一、國二島照舊，五六年級島題庫載不到時才用。
   作答紀錄：ke_log 那一筆的 y＝'hear'（既有欄位）；今天做了幾題＝今天 y＝'hear' 的不同題號（kids-daily.js 每日清單「🎧 英文聽力」同一條規則）。 */
(function (root) {
  'use strict';
  const N = { w: 8, s: 6, q: 6 }, TOTAL = 20, Y = 'hear', UNIT_W = 5;   // UNIT_W＝聽單字裡課本單元的字最多幾題，其他用這座島主區的字
  // 12-07a 家長選每天 10／20／30 題（kids-daily dg 第 14 欄）：三種題照 8:6:6 等比（10＝4:3:3、30＝12:9:9），課本單元的字也照比例；其他數字＝20
  const counts = total => { const t = [10, 20, 30].indexOf(+total) >= 0 ? +total : TOTAL; return { w: N.w * t / TOTAL, s: N.s * t / TOTAL, q: N.q * t / TOTAL }; };
  function seeded(str) {   // 字串 → 0～1 的亂數（mulberry32）
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    return () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function mix(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const norm = s => String(s == null ? '' : s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9'一-鿿]+/g, ' ').trim();
  // 中文意思會不會「兩個都對」：拆成幾個意思（；、，／），任一個一樣或互相包含就算撞（例：大的／巨大的、媽媽／媽媽）
  const senses = z => String(z || '').replace(/（[^）]*）|\([^)]*\)/g, '').split(/[；;、，,／/]/).map(s => s.trim()).filter(Boolean);
  const clash = (a, b) => { const A = senses(a), B = senses(b); return !A.length || !B.length || A.some(x => B.some(y => x === y || x.includes(y) || y.includes(x))); };
  // 念起來一樣的字（聽到 /sʌn/ 選太陽、兒子都對）不能同一題：常見同音字組
  const HOMO = ['two too to', 'four for', 'eight ate', 'sun son', 'meet meat', 'week weak', 'right write', 'hear here', 'see sea', 'know no', 'new knew', 'hour our', 'buy by bye', 'flower flour', 'tail tale', 'pair pear', 'sail sale', 'dear deer', 'road rode', 'blue blew', 'one won', 'red read', 'whole hole', 'wear where', 'their there', 'peace piece', 'plane plain', 'mail male', 'hair hare', 'night knight', 'bear bare', 'wait weight', 'fair fare', 'steal steel', 'sell cell', 'cent sent scent', 'son sun', 'I eye', 'be bee', 'aunt ant'].map(s => s.toLowerCase().split(' '));
  const homo = (a, b) => !!a && !!b && HOMO.some(g => g.indexOf(String(a).toLowerCase()) >= 0 && g.indexOf(String(b).toLowerCase()) >= 0);
  // 從 cands（[{t, k}]）挑 2 個錯的：跟答案、彼此都不撞（same＝撞不撞的判斷）
  function two(ans, cands, r, same) {
    const out = [];
    for (const c of mix(cands, r)) { if (out.length === 2) break; if (!same(ans, c) && out.every(o => !same(o, c))) out.push(c); }
    return out.length === 2 ? out : null;
  }
  // 課本單元：學過的在前（照課本順序到最後一個學過的；沒學過＝第一課），其他接後面
  function order(units, learned) {
    let last = -1; units.forEach((u, i) => { if (learned(u.id)) last = i; });
    const k = Math.max(1, last + 1); return [units.slice(0, k), units.slice(k)];
  }

  // o：{ seed, units, learned(id), words, byKey(字 key → 字), wordKey(字), has(題號), total（10／20／30，不給＝20） }；回傳 [{id, k, say, opts, ans, cue, rev}]（最多 total 題：w、s、q 照順序）
  function build(o) {
    const N = counts(o.total), UW = Math.round(UNIT_W * N.w / counts().w);   // 蓋掉外面的 N：這次的題數
    const r = seeded(String(o.seed || '')), has = o.has || (() => true), [P, rest] = order(o.units || [], o.learned || (() => false));
    const out = { w: [], s: [], q: [] }, used = new Set(), said = new Set();   // said＝念過的內容：聽句子念過「Is it Friday today?」，聽問句就不再念同一句
    const take = (k, list, n, make) => { for (const c of list) { if (out[k].length >= n) break; if (used.has(c.id)) continue; const x = make(c); if (x && !said.has(norm(x.say))) { out[k].push(x); used.add(c.id); said.add(norm(x.say)); } } };
    const seq = f => rest.flatMap(u => mix(f([u]), r));   // 還沒學到的單元：照課本順序一課一課補（下一課先）
    const zhSame = (a, b) => clash(a.t, b.t) || a.k === b.k || homo(a.e, b.e) || (a.s || []).includes(b.e) || (b.s || []).includes(a.e);   // 中文撞、同一個字、同音、互為同義字（alts）都不能同一題
    // ---- w 聽單字：課本單元的字（同一組當錯的選項，組裡要 ≥ 3 個字）先，再用主區的字（同一類 tags[0]，沒有就同詞性）----
    const unitW = us => us.flatMap(u => (u.groups || []).filter(g => (g.words || []).length >= 3).flatMap(g => {
      const ws = g.words.map(k => o.byKey(k)).filter(Boolean), zh = w => ((u.tz || {})[o.wordKey(w)] || w.zh);
      return ws.map(w => ({ id: `w:${o.wordKey(w)}:en2zh`, say: w.w, a: { t: zh(w), k: o.wordKey(w), e: w.w, s: w.alts }, pool: ws.filter(x => x !== w).map(x => ({ t: zh(x), k: o.wordKey(x), e: x.w, s: x.alts })) }));
    })).filter(c => has(c.id));
    const ws = (o.words || []).filter(w => has(`w:${o.wordKey(w)}:en2zh`)), cat = w => (w.tags && w.tags[0]) || 'pos:' + w.pos, byCat = {};
    ws.forEach(w => { (byCat[cat(w)] = byCat[cat(w)] || []).push(w); });
    const mainW = ws.map(w => ({ id: `w:${o.wordKey(w)}:en2zh`, say: w.w, a: { t: w.zh, k: o.wordKey(w), e: w.w, s: w.alts }, pool: byCat[cat(w)].filter(x => x !== w).map(x => ({ t: x.zh, k: o.wordKey(x), e: x.w, s: x.alts })) }));
    const mkW = c => { const d = two(c.a, c.pool, r, zhSame); return d && { id: c.id, k: 'w', say: c.say, opts: mix([c.a.t, d[0].t, d[1].t], r), ans: c.a.t, rev: `${c.say}＝${c.a.t}` }; };
    const uw = mix(unitW(P), r), mw = mix(mainW, r);
    take('w', uw, UW, mkW); take('w', mw, N.w, mkW); take('w', uw, N.w, mkW); take('w', seq(unitW), N.w, mkW);
    // ---- s 聽句子：同一組（g）裡中文、英文都不一樣的句子當錯的選項 ----
    const zhOf = (u, en) => { const x = (u.sents || []).find(s => norm(s.en) === norm(en)) || (u.qa || []).find(s => norm(s.q) === norm(en)); return x ? x.zh || x.qz || '' : ''; };
    const sents = us => us.flatMap(u => (u.sents || []).map(x => ({ id: `tb:${u.id}:li:${x.key}`, x, pool: (u.sents || []).filter(y => y !== x && (y.g || '') === (x.g || '')).map(y => ({ t: y.zh, k: norm(y.en) })) }))).filter(c => has(c.id));
    const sSame = (a, b) => norm(a.t) === norm(b.t) || a.k === b.k;
    const mkS = c => { const a = { t: c.x.zh, k: norm(c.x.en) }, d = two(a, c.pool, r, sSame); return d && { id: c.id, k: 's', say: c.x.en, opts: mix([a.t, d[0].t, d[1].t], r), ans: a.t, rev: `${c.x.en}（${c.x.zh}）` }; };
    take('s', mix(sents(P), r), N.s, mkS); take('s', seq(sents), N.s, mkS);
    // ---- q 聽問句選回答：錯的選項從資料的 wrong 挑 2 個（不能等於正解或它的其他寫法）；同一個問句先不重複 ----
    const reps = us => us.flatMap(u => (u.replies || []).map(x => ({ id: `tb:${u.id}:ans:${x.key}`, u, x, qk: norm(x.q) }))).filter(c => has(c.id));
    const mkQ = c => {
      const ok = [c.x.en].concat(c.x.alts || []).map(norm), d = two({ t: c.x.en }, (c.x.wrong || []).filter(w => ok.indexOf(norm(w)) < 0).map(t => ({ t })), r, (a, b) => norm(a.t) === norm(b.t));
      const qz = zhOf(c.u, c.x.q), az = zhOf(c.u, c.x.en);
      return d && { id: c.id, k: 'q', say: c.x.q, opts: mix([c.x.en, d[0].t, d[1].t], r), ans: c.x.en, cue: c.x.cue || '', rev: `${c.x.q}${qz ? '（' + qz + '）' : ''}　→　${c.x.en}${az ? '（' + az + '）' : ''}` };
    };
    // 不同的問句先：學到的單元 → 後面的單元（照順序）→ 才讓同一句問句換提示再出
    const qs = mix(reps(P), r), qr = seq(reps), seenQ = new Set(), first = l => l.filter(c => !seenQ.has(c.qk) && seenQ.add(c.qk));
    take('q', first(qs), N.q, mkQ); take('q', first(qr), N.q, mkQ); take('q', qs, N.q, mkQ); take('q', qr, N.q, mkQ);
    return out.w.concat(out.s, out.q);
  }
  // ---------- 12-23 考卷題型（五六年級島）：d 聽對話選圖、t 聽短文判斷對錯（一篇 3 題連著出）、i 聽對話選資料；題數沿用 counts 的 w、s、q ----------
  // 說話的人 → 男聲／女聲；老師＝跟對方不同聲（自己說＝女聲）
  const MEN = ['Ben', 'Tim', 'Dad', 'Man', 'Grandpa'], sex = w => (MEN.indexOf(w) >= 0 ? 'M' : 'F');
  const voices = s => { const o = s.map(l => l[0]).find(w => w !== 'Teacher'); return s.map(l => (l[0] !== 'Teacher' ? sex(l[0]) : o && sex(o) === 'F' ? 'M' : 'F')); };
  const TF = ['⭕ 對', '❌ 錯'];
  // 一個單元的題庫 → { d:[[題]], t:[[3 題]], i:[[題]] }（一組＝一起出的題）
  function examOf(id, b) {
    const no = n => String(n).padStart(2, '0'), one = (k, x, opts) => [{ id: `tb:${id}:h${k}:${no(x.n)}`, u: id, k, q: x.q, opts, ans: opts[x.a], s: x.s, why: x.y }];
    return { d: b.d.map(x => one('d', x, x.o)), i: b.i.map(x => one('i', x, x.o || b.io)),
      t: b.t.map(x => x.k.map((y, j) => ({ id: `tb:${id}:ht:${no(x.n)}${'abc'[j]}`, u: id, k: 't', q: y[0], opts: TF, ans: TF[y[2] ? 0 : 1], s: x.s.map(l => [x.by, l[0], l[1]]), title: x.t, no: j + 1, of: x.k.length, why: `這句的意思：「${y[1]}」${y[3]}` }))) };
  }
  // 先挑「哪個單元第幾題」（pickExam，不用載題庫），再載那幾個單元的檔、拿出題目（examSet）→ 有沒有載到檔不影響挑到哪幾題
  // o：{ seed（YYMMDD|島）, units, learned(id), have（有題庫檔的單元，照 index.html #lnBank）, total }；回傳 [[單元, d／t／i, 第幾題或第幾篇], …]，沒有題庫＝null（呼叫端改用 build）
  // 學過的單元全部混在一起、每天往後拿一段（一輪拿完才重複）；學過的單元沒有題庫 → 照課本順序往後面有題庫的單元補
  const SIZE = { d: 40, t: 10, i: 30 };   // 每個單元固定這麼多題（test/listen-exam-check.js 會擋）
  function pickExam(o) {
    const c = counts(o.total), [ymd, isl] = String(o.seed).split('|'), day = Date.UTC(2000 + +ymd.slice(0, 2), +ymd.slice(2, 4) - 1, +ymd.slice(4)) / 864e5;
    const [P, rest] = order(o.units || [], o.learned || (() => false)).map(us => us.map(u => u.id).filter(id => (o.have || []).indexOf(id) >= 0));
    const us = P.length ? P : rest.slice(0, 1); if (!us.length) return null;
    return [['d', c.w], ['t', c.s / 3], ['i', c.q]].flatMap(([k, n]) => {
      const pool = mix(us.flatMap(u => Array.from({ length: SIZE[k] }, (_, j) => [u, k, j])), seeded(isl + k));   // 固定的洗牌：換天只是往後拿，幾天內不會重複
      return Array.from({ length: n }, (_, j) => pool[(day * n + j) % pool.length]);
    });
  }
  // 題庫檔少一題都算沒載好＝null
  function examSet(picks, bank) {
    const B = {}, out = picks.map(([u, k, j]) => ((B[u] = B[u] || (bank && bank[u] ? examOf(u, bank[u]) : {}))[k] || [])[j]);
    return out.every(Boolean) ? out.flat() : null;
  }
  // 還沒做的題；做到一半換版（今天已經做過別套的題）：只補到今天的題數，不從頭再 20 題
  const todo = (set, done, total) => { const l = set.filter(x => !done.has(x.id)); return done.size < total ? l.slice(-(total - done.size)) : l; };

  // 今天做過的聽力題號（ke_log 裡 y＝'hear'、台北日期＝day）
  const heard = (log, day, dayOf) => new Set((Array.isArray(log) ? log : []).filter(e => e && e.y === Y && dayOf(+e.t) === day).map(e => e.id));

  // 選圖題：每個選項都是「圖示 短字」（兩人一組的長選項不是）；回傳那一格圖的 HTML。📅 和同一隻動物光看圖分不出來 → 星期畫成日曆卡、N 隻就畫 N 隻（只用選項本來就有的字）
  const isPic = opts => opts.every(o => /^\S+ \S+$/.test(o));
  const picHtml = o => {
    const [i, t] = o.split(' '), d = i === '📅' && /星期([一二三四五六日])$/.exec(t), n = /^([1-9])隻$/.exec(t);
    return d ? `<span class="lx-cal"><small>星期</small><b>${d[1]}</b></span>` : n ? `<span class="lx-n">${i.repeat(+n[1])}</span>` : i;
  };
  const core = { isPic, picHtml, N, TOTAL, Y, build, heard, clash, seeded, counts, SIZE, pickExam, examSet, examOf, voices, todo, TF };
  if (typeof module !== 'undefined' && module.exports) { module.exports = core; return; }
  if (root.KE && root.KE.TYPES && !root.KE.TYPES[Y]) Object.defineProperty(root.KE.TYPES, Y, { value: '🎧 聽力' });   // 作答頁上方的題型小字（不列舉，跟國一 tb-pic 同一招）
  root.KidsListen = core;
})(typeof window !== 'undefined' ? window : globalThis);
