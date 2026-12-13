/* engine.js — 題目引擎（不碰 DOM；瀏覽器與 Node 都能用） */
(function (root) {
  'use strict';
  const TAGS = { animal: '動物', food: '食物', color: '顏色', number: '數字', family: '家人', school: '學校', body: '身體', weather: '天氣', place: '地方', time: '時間', verb: '動作', adj: '形容詞',
    clothing: '衣物', transport: '交通', sport: '運動', job: '職業', house: '家裡', feeling: '心情', nature: '自然', function: '功能字', people: '人', thing: '東西', holiday: '節日' };
  const ROOT_T = { prefix: '字首', suffix: '字尾', root: '字根' };
  const MODULES = { words: '單字', phrases: '片語', roots: '字根字首', grammar: '文法', patterns: '句型' };
  const PHRASE_LV = { 1: '必會', 2: '基本', 3: '進階' };
  const TYPES = { 'listen-choose': '聽音選字', zh2en: '看中文選英文', en2zh: '看英文選中文', spell: '聽寫拼字', 'root-meaning': '字首字尾的意思', 'root-word': '用字根組單字', 'grammar-fill': '文法填空', 'grammar-fix': '挑出正確的句子', reorder: '句子重組', 'pattern-choose': '看中文選句子', 'phrase-fill': '片語填空', 'zh2en-type': '中翻英打字', 'root-type': '字根拼字（打字）', speak: '🎤 說說看', 'grammar-fill-type': '文法填空（打字）', 'grammar-fix-type': '改正錯句（打字）', 'word-gap': '填空拼字', 'phrase-fill-type': '例句填空（打字）', 'phrase-dictation': '聽寫片語',
    // 課本單元專屬題（2026-10-18，只在 📘 課本進度的練習／考試出）
    'tb-fill': '選出正確的字', 'tb-fill-type': '填空（打字）', 'tb-ask-type': '看提示造問句（打字）', 'tb-answer': '選出正確的回答', 'tb-answer-type': '打出回答', 'tb-listen': '聽力：選出意思', 'tb-write': '✍️ 完整句子書寫' };
  // 國一（G7_ENGLISH_SPEC §9-2）：會考聽力 辨識句意 pic、言談理解 talk；單元短文 rd；-ed 念法 ed
  // shortcut: 設成不可列舉，因為國一單元資料（EN2～EN7、EN-L）還沒進來前 smoke「每個 TYPES 都要有題」會擋；資料進來後改成上面一般欄位
  Object.entries({ 'tb-pic': '聽力：選出對的圖', 'tb-talk': '聽力：聽對話回答', 'tb-read': '閱讀：短文題組', 'tb-ed': '-ed 怎麼念' }).forEach(([k, v]) => Object.defineProperty(TYPES, k, { value: v, enumerable: false }));
  const TB_TYPES = ['tb-fill', 'tb-fill-type', 'tb-ask-type', 'tb-answer', 'tb-answer-type', 'tb-listen', 'tb-pic', 'tb-talk', 'tb-read', 'tb-ed', 'tb-write'];
  // 只放在「練習這組」的題型（一般練習回合不出，題型組成維持原樣）；課本專屬題也不進一般練習
  const SET_ONLY_TYPES = ['word-gap', 'grammar-fill-type', 'grammar-fix-type', 'phrase-fill-type', 'phrase-dictation'].concat(TB_TYPES);
  const MOD_TYPES = { words: ['listen-choose', 'zh2en', 'en2zh', 'spell', 'zh2en-type', 'speak'], phrases: ['listen-choose', 'zh2en', 'en2zh', 'phrase-fill', 'zh2en-type', 'phrase-fill-type', 'phrase-dictation', 'speak'], roots: ['root-meaning', 'root-word', 'root-type'], grammar: ['grammar-fill', 'grammar-fix', 'reorder', 'zh2en-type', 'grammar-fill-type', 'grammar-fix-type', 'speak'], patterns: ['reorder', 'pattern-choose', 'zh2en-type', 'speak'] };
  const TYPED = 'zh2en-type';
  // 鍵盤打字題（練習一組時排最後；共用同一個打字介面與判分）
  const TYPED_TYPES = ['spell', 'zh2en-type', 'root-type', 'grammar-fill-type', 'grammar-fix-type', 'word-gap', 'tb-fill-type', 'tb-ask-type', 'tb-answer-type', 'phrase-fill-type', 'phrase-dictation', 'tb-write'];
  // 排序等級：選擇類 0 → 🎤 說說看 1 → 填空拼字 2 → 其他打字 3（練習這組照這個順序；答錯重排也不越級）
  const typedRank = q => (q && q.type === 'speak' ? 1 : !isTyped(q) ? 0 : q.type === 'word-gap' ? 2 : 3);
  // 文法、句型的固定題組：10 題非打字＋5 題打字（打字題排最後）；總數不足 15 時照 2:1 的比例
  const SET_CHOICE = 10, SET_TYPED = 5;
  function composeSet(choiceIds, typedIds) {
    const n = choiceIds.length + typedIds.length;
    if (n >= SET_CHOICE + SET_TYPED && choiceIds.length >= SET_CHOICE && typedIds.length >= SET_TYPED) return choiceIds.slice(0, SET_CHOICE).concat(typedIds.slice(0, SET_TYPED));
    const total = Math.min(n, SET_CHOICE + SET_TYPED);
    let kt = Math.min(typedIds.length, Math.max(typedIds.length ? 1 : 0, Math.round(total / 3)));
    let kc = Math.min(choiceIds.length, total - kt);
    kt = Math.min(typedIds.length, total - kc);
    return choiceIds.slice(0, kc).concat(typedIds.slice(0, kt));
  }
  const isTyped = q => TYPED_TYPES.includes(q && q.type);
  // 每日清單的英文小分類（kids-daily.js，2026-11-09）：片語＝片語頁的題；句型＝句型頁的題＋課本句子題（重組、中翻英整句、看提示造句、🎤 唸句子；口語考試不算）；其他＝''
  // 2026-11-24 單字＝單字模組的各題型（單字卡練習、單字測驗、課本本課單字都是 w:）＋字根拆出來的字（字根本身的意思 root-meaning 不算）
  const dailyKind = q => !q ? '' : q.module === 'phrases' ? 'phrase'
    : q.module === 'words' || (q.module === 'roots' && q.type !== 'root-meaning') ? 'word'
    : q.module === 'patterns' || (q.module === 'textbook' && !q.oral && /^(reorder|zh2en-type|tb-ask-type|speak)$/.test(q.type)) ? 'sentence' : '';
  const SRC_LABEL = { moe: '教育部基本字彙', moe1200: '教育部 1200 字', moe800: '教育部 800 字（國中進階）', extra: '補充字', textbook: '課本補充字', geptkids: '小學英檢', gept1: '全民英檢初級', 'cefrj-a2': '國中補充（CEFR A2）' };
  const PATTERN_LV = { 1: '簡單', 2: '基本', 3: '進階' };
  const POS = { n: '名詞', v: '動詞', adj: '形容詞', adv: '副詞', num: '數字', pron: '代名詞', prep: '介系詞', conj: '連接詞', art: '冠詞', int: '感嘆詞', aux: '助動詞' };
  // 單字的題號：通常是 slug(w)；跟別的字撞名（May／may、Miss／miss）時用資料裡的 id
  const wordKey = w => w.id || slug(w.w);
  // 2026-11-23 單字路徑（家長定）：等級 1 下架（資料、學會紀錄、錯題都留著），孩子不選等級／來源，自動 lv2 → lv3 → lv4（含 words-8 新字）
  // 家長頁可以指定範圍 scope：''＝自動全部、'tb'＝課本單元的字、'lv:<2|3|4>'＝只背那一級（2026-11-24）、'src:<來源>'＝只背那個來源；都在路徑裡（不含等級 1）
  // 2026-12-04 年級島（DECISIONS「英文四區」）：z＝島 'g5'|'g7'|'g8'＝主區，加 r＝複習、x＝延伸；沒給 z＝照舊（不含等級 1）。常數在 data/en-grade-map.js
  // 主區：五六年級＝等級 1＋翰林五六年級課本字＋小學英檢／課本補充／補充字＋課文 lv2 25 字；國一＝en-g7 新字；國二＝en-g8 新字。國三那 392 字不在任何島（scope '*' 才看得到）
  const GMAP = () => root.EN_GRADE_MAP || {};
  const tbHas = (a, re) => (a || []).some(t => re.test(t));
  function wordZones(w) {
    const z = [], k = w.module === 'words' ? wordOfQ(w) : wordKey(w);   // 題目 meta 的 id 是 w:<字>:<題型>
    if (w.lv === 1 || tbHas(w.tb, /^hanlin-/) || /^(geptkids|textbook|extra)$/.test(w.src) || ((GMAP().words || {}).g5txt || []).includes(k)) z.push('g5');
    else if (w.src === 'gept1' && w.lv === 2) z.push('g5x');
    if (tbHas(w.tb, /^en-g7/)) z.push('g7'); if (tbHas(w.tb7r, /^en-g7/)) z.push('g7r');
    if (tbHas(w.tb, /^en-g8/)) z.push('g8'); if (tbHas(w.tb7r, /^en-g8/)) z.push('g8r');
    if (w.src === 'cefrj-a2' || (w.src === 'gept1' && w.lv === 3)) z.push('g8x');
    return z;
  }
  const wordInPath = (w, z) => !!w && (z ? wordZones(w).includes(z) : w.lv !== 1);
  // scope '*'＝不分年級（全部的字，不看島）；其他＝島 ∩ 家長範圍
  function wordScopeOk(scope, w, z) {
    if (scope === '*') return !!w;
    if (!wordInPath(w, z)) return false;
    if (!scope) return true;
    if (scope === 'tb') return !!(w.tb && w.tb.length);
    const l = /^lv:(\d)$/.exec(scope); if (l) return String(w.lv) === l[1];
    const m = /^src:(.+)$/.exec(scope); return !m || (w.src || 'moe') === m[1];
  }
  // 2026-11-24（家長定）lv2 : lv3 : lv4 = 3 : 2 : 1 依位置輪替（每 6 張 3 張 lv2、2 張 lv3、1 張 lv4）；某級出完就跳過它的位置＝權重分給剩下的；
  // 每級裡照傳進來的順序（卡片＝資料原順序，由易到難）；start＝從輪替的第幾格開始（出題時每個題型錯開，整回才湊得出 3:2:1）
  const LV_CYCLE = [2, 3, 2, 4, 2, 3];
  // 五六年級島（2026-12-04）：lv1 : lv2 = 2 : 1，lv3／lv4 的 21 字排最後；國一、國二沿用 3:2:1
  const zoneCycle = z => (/^g5/.test(z || '') ? [1, 1, 2, 1, 1, 2] : LV_CYCLE);
  function lvWeave(ws, start, cyc) {
    const C = cyc || LV_CYCLE, b = {}, rest = [], out = [];
    ws.forEach(w => (C.includes(w.lv) ? (b[w.lv] = b[w.lv] || []) : rest).push(w));
    for (let i = start || 0, n = ws.length - rest.length; out.length < n; i++) { const q = b[C[i % C.length]]; if (q && q.length) out.push(q.shift()); }
    return out.concat(rest);
  }
  // 片語分島：lv1→g5、lv2→g7、lv3→g8，課本往前拉的 23 個看 EN_GRADE_MAP.phrases.up；z 加 r＝那座島的「課本複習」。p 可以是片語資料或 {id, lv}
  const phraseGrade = p => ((GMAP().phrases || {}).up || {})[p.id] || ['', 'g5', 'g7', 'g8'][p.lv] || '';
  const phraseIn = (p, z) => (!z ? true : /r$/.test(z) ? ((((GMAP().phrases || {}).rev || {})[z.slice(0, -1)]) || []).includes(p.id) : phraseGrade(p) === z);
  // 目前在哪座島（介面合約 KidsGrades.island()）；沒載 grades.js 的頁、node＝''＝照舊不分島
  const island = () => { const G = root.KidsGrades; return G && G.island ? G.island() : ''; };
  // 文法、字根分島（data/en-grade-map-gr.js 的 EN_GRADE_MAP.grammar／.roots）：表上有的照表，沒列的新內容看冊別前綴（g7a-／g8b-…），其他＝五六年級
  function grIsland(kind, key) { const m = /^g([78])[ab]-/.exec(key); return ((GMAP()[kind] || {}).island || {})[key] || (m ? 'g' + m[1] : 'g5'); }
  // 單字題的字（w:<字>:<題型> → <字>）；不是單字題回傳 false。一回一個字只出一題用（buildQuiz、單字卡 🎯／🎤）
  const wordOfQ = m => !!m && m.module === 'words' && m.id.split(':')[1];

  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function norm(s) { return String(s == null ? '' : s).trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' '); }
  function tokens(s) { return norm(s).replace(/[^a-z0-9' ]/g, ' ').split(' ').filter(Boolean); }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function fillBlank(s, a) { return s.replace(/_{2,}/, a); }
  // 從分層候選裡挑 n 個不重複、也不等於答案的干擾選項
  function distract(answer, tiers, n) {
    const out = [], seen = new Set([answer]);
    for (const tier of tiers) {
      for (const v of shuffle(tier)) { if (out.length >= n) return out; if (v != null && v !== '' && !seen.has(v)) { seen.add(v); out.push(v); } }
    }
    return out;
  }
  function choice(answer, tiers) { return shuffle([answer].concat(distract(answer, tiers, 3))); }
  function chips(sentence) {
    const t = sentence.trim().split(/\s+/);
    if (t.length < 2) return t;
    let s, k = 0;
    do { s = shuffle(t); k++; } while (s.join(' ') === t.join(' ') && k < 20);
    return s;
  }

  // ---- 學會紀錄（純函式）----
  const TPE = {};
  function fmtTaipei(iso, full) {
    if (!iso) return '';
    const d = new Date(iso); if (isNaN(d)) return '';
    const f = TPE.f || (TPE.f = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }));
    const p = {}; f.formatToParts(d).forEach(x => { p[x.type] = x.value; });
    return full ? `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}:${p.second}` : `${p.month}/${p.day} ${p.hour}:${p.minute}`;
  }
  // 語速：0.5～1.3、一位小數；舊設定（0.7／1）或壞值都轉成合法值
  function clampRate(r) { const n = parseFloat(r); if (!isFinite(n)) return 1; return Math.round(Math.min(1.3, Math.max(0.5, n)) * 10) / 10; }
  // 學會紀錄 {itemId:{at}}：回傳新物件，不改原本的
  function setLearned(L, itemId, iso, score) { const o = Object.assign({}, L); o[itemId] = score ? { at: iso, score } : { at: iso }; return o; }
  // 中翻英打字的判分：不分大小寫、去頭尾空白、空白合併、句尾 .!? 不計、彎引號統一；可接受 alts
  // 2026-12-13：全形字（中文鍵盤的 ？，＇、全形空格、全形字母）換半形、「。」換 .、逗號後面補空格、P.E.＝PE。typeRaw＝還沒轉小寫的樣子（大小寫題用）
  function typeRaw(s) {
    return String(s == null ? '' : s).replace(/[\uFF01-\uFF5E]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/\u3000/g, ' ').replace(/。/g, '.').replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"').replace(/,(?=[^\s\d])/g, ', ')
      .replace(/\bP\.\s?E\b\.?/gi, m => m.replace(/[^a-z]/gi, '')).replace(/\s+/g, ' ').trim().replace(/\s*[.!?]+$/, '').trim();
  }
  const typeNorm = s => typeRaw(s).toLowerCase();
  // 句子中間的 , . ! ? 也不計（Sure follow me.；標點另外由「完整句子書寫」考）；3,952＝3952
  const noPunct = s => s.replace(/(\d),(?=\d{3})/g, '$1').replace(/[,.!?]+/g, ' ').replace(/\s+/g, ' ').trim();
  // 句尾不能縮寫（Yes, it's.）：前面有字、後面就結束的 it's／I'm／they're… 不當成 it is 收
  const CUT = /\S\s(i|you|we|they|he|she|it|that|there)'(m|re|s|ve|ll|d)(?=$|[,.!?])/;
  // 縮寫／展開互收（2026-10-18 舊資料同類修正）：I'm＝I am、don't＝do not、It's＝It is、can't＝cannot、I'll＝I will…
  // 判分前把答案和輸入都展開成同一種寫法再比，混著寫（I'm … do not）也收。's 只展開代名詞／疑問詞／there／here／that（Tom's、Let's 不動）；
  // 'd 只認 'd like／'d love（＝would）和 'd better（＝had better，2026-10-25）。先小寫、撇號統一成 '
  const CONTR = [
    [/\bwon't\b/g, 'will not'], [/\bcan't\b/g, 'cannot'], [/\bcan not\b/g, 'cannot'],
    [/\b(do|does|did|is|are|was|were|have|has|had|should|could|would|must|need)n't\b/g, '$1 not'],
    [/\bi'm\b/g, 'i am'], [/\b(you|we|they|what|who|where|there|here|how)'re\b/g, '$1 are'],
    [/\b(i|you|we|they|he|she|it|that|there)'ll\b/g, '$1 will'], [/\b(i|you|we|they)'ve\b/g, '$1 have'],
    [/\b(i|you|we|they|he|she)'d (like|love)\b/g, '$1 would $2'], [/\b(i|you|we|they|he|she)'d better\b/g, '$1 had better'],
    [/\b(he|she|it|that|what|where|who|how|there|here)'s\b/g, '$1 is'], [/\btoday's (?=(sun|mon|tues|wednes|thurs|fri|satur)day\b)/g, 'today is ']
  ];
  function expandContr(s) { return CONTR.reduce((t, [r, v]) => t.replace(r, v), String(s == null ? '' : s).toLowerCase().replace(/[’‘`´]/g, "'")); }
  // cs＝這題考的就是大小寫（錯的寫法跟正解只差大小寫）：大小寫也要一樣才算對
  function typeGrade(answer, alts, input, cs) {
    const as = [answer].concat(alts || []), t = typeNorm(input), key = s => noPunct(expandContr(s)), tc = key(t), hit = !!t && as.some(a => { const n = typeNorm(a); return n === t || (!CUT.test(t) && key(n) === tc); });
    const ok = hit && (!cs || as.some(a => noPunct(typeRaw(a)) === noPunct(typeRaw(input)))), f = hit ? typeRaw : typeNorm;
    let diffAt = -1;
    if (!ok) { const bare = s => f(s).split(' ').map(w => w.replace(/[,.!?]/g, '')), a = bare(answer), b = t ? bare(input) : []; diffAt = a.findIndex((w, i) => w !== b[i]); if (diffAt < 0) diffAt = a.length - 1; }
    return { ok, diffAt };
  }
  // 錯的寫法照平常的判分會過＝只差大小寫
  const caseOnly = (answer, alts, wrong) => typeGrade(answer, alts, wrong).ok, CASE_SUB = '，大小寫也要寫對';
  // 🎤 說說看的判分（瀏覽器語音辨識的 alternatives）：小寫、去標點（含撇號、連字號）、空白合併；
  // 0–20 與整十的阿拉伯數字轉成英文字（辨識常把 two 寫成 2）。
  // mode 'word'：任一個 alternative 等於目標，或含有目標（整個字／整組字）就對；'sentence'（片語、句子）：要整句一樣。
  const NUM_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  const TENS = { 30: 'thirty', 40: 'forty', 50: 'fifty', 60: 'sixty', 70: 'seventy', 80: 'eighty', 90: 'ninety', 100: 'one hundred' };
  function speakNorm(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/[’‘`´']/g, '').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\bp e\b/g, 'pe')   // P.E.＝PE
      .split(' ').map(t => (/^\d+$/.test(t) ? (NUM_WORDS[+t] || TENS[+t] || t) : t)).join(' ');
  }
  // 縮寫／展開互收：原樣比一次、兩邊都展開（expandContr）再比一次，任一個對就算（辨識結果寫 I'm、小朋友說 I am 也對）
  const speakForms = s => [...new Set([speakNorm(s), speakNorm(expandContr(s))])].filter(Boolean);
  // mode 'keys'（🎤 口語對話考試，2026-11-01）：keys 每一個都要說到（整個字／整組字，「A|B」任一個），其他字（開放欄 ___）不檢查
  const hasWords = (ns, s) => speakForms(s).some(t => ns.some(n => (' ' + n + ' ').includes(' ' + t + ' ')));
  function speakGrade(answer, alts, heard, mode, keys) {
    const targets = [...new Set([answer].concat(alts || []).flatMap(speakForms))];
    const list = (Array.isArray(heard) ? heard : [heard]).map(h => String(h == null ? '' : h));
    const at = list.findIndex(h => {
      const ns = speakForms(h);
      if (!ns.length) return false;
      if (mode === 'keys') return (keys || []).length > 0 && keys.every(k => String(k).split('|').some(s => hasWords(ns, s)));
      return ns.some(n => targets.some(t => n === t || (mode === 'word' && (' ' + n + ' ').includes(' ' + t + ' '))));
    });
    return { ok: at >= 0, at, heard: at >= 0 ? list[at] : (list[0] || '') };
  }
  // ---- ✍️ 完整句子書寫（2026-12-13）：嚴格批改大小寫、標點、漏字，錯誤分類講 ----
  // 先把答案和輸入都拆成「字」和「標點」，縮寫拆開（He's → He＋is，所以縮寫、展開都收），兩邊對齊後逐一說是哪一種錯。
  // 回傳 {ok, errs:[{g, msg}]}：g＝'w' 寫法（大小寫、標點、撇號、the）、's' 拼字、'x' 漏字／多字／用錯字。彎引號、多的空白、句尾 ! 代替 . 、數字 1～10 寫阿拉伯數字、中文鍵盤的全形字和標點都算對（有全形標點另外回 fw，畫面用灰字提醒）
  const W_APOS = { its: 'it is', isnt: 'is not', arent: 'are not', dont: 'do not', doesnt: 'does not', im: 'i am', hes: 'he is', shes: 'she is', theyre: 'they are', youre: 'you are', wheres: 'where is', whats: 'what is', theres: 'there is', thats: 'that is', dosent: 'dose not' };   // dosent＝does not 拼錯又漏撇號；句首的 Were＝We're 漏撇號（writeTokens）
  const W_KNOWN = new Set('a an the i you he she it we they am is are do does did has have in on at to of for and what when where who how yes no not there this that was were did would my your his her'.split(' '));
  const W_APOS6 = { wasnt: 'was not', werent: 'were not', didnt: 'did not', wouldnt: 'would not' }, W_CAPS = /^(PE|TV|MRT|UK|USA|US)$/, W_PLACE = /^(bookstore|library|bank|hospital|museum|post|supermarket|park|mall|movie|theater|restaurant|zoo)$/;
  function writeTokens(s, A) {   // A＝答案拆好的字：答案有「名詞 is」時，名詞's 也拆成 is（The bookstore's on…）；所有格不拆
    // 過去式、誰的、時間、價錢的規則都只在答案有那些字時才動，五上的題目不受影響
    const out = [], has = w => !A || A.some(t => t.low === w), dot = (m, _, i, all) => m.replace(/[^a-z]/gi, '') + (/\.$/.test(m) && !all.slice(i + m.length).trim() ? '.' : ''),
      num = x => (has('at') || has('dollars') ? x.replace(/(\d):00\b/g, '$1').replace(/(\d):30\b/g, '$1 30').replace(/([a-z])-(thirty)\b/gi, '$1 $2').replace(/(?:\bNT\s?)?\$\s?(\d+)(\s*dollars?\b)?/gi, '$1 dollars').replace(/\b([1-9])00\b/g, '$1 hundred') : x);   // 6:30、six-thirty、$100、100 都照唸法算
    (num(String(s == null ? '' : s).replace(/[’‘`´＇]/g, "'").normalize('NFKC').replace(/[。｡]/g, '.').replace(/、/g, ','))
      .replace(/\b(U\.\s?K|U\.\s?S\.\s?A|U\.\s?S|T\.\s?V|M\.\s?R\.\s?T)\b\.?/gi, dot).replace(/\bin the (spring|summer|fall|autumn|winter)\b/gi, 'in $1').replace(/\b(favo)u(rite)\b/gi, '$1$2').replace(/\bP\.\s?E\.?(?=\W|$)/gi, m => m.replace(/[^a-z]/gi, '')).match(has('t-shirt') ? /t\s?[-‐‑–—]?\s?shirts?(?![a-z'])|[a-z0-9']*[a-z0-9][a-z0-9']*|\S/gi : /[A-Za-z0-9']*[A-Za-z0-9][A-Za-z0-9']*|\S/g) || []).forEach(src => {
      if (!/[A-Za-z0-9]/.test(src)) { out.push({ p: src, src }); return; }
      const ts = /^(t)\s?([-‐‑–—]?)\s?(shirts?)$/i.exec(src); if (ts) { const t = ts[1] + '-' + ts[3]; out.push({ t, low: t.toLowerCase(), src, hy: !ts[2] }); return; }
      if (A && /^who'?s$/i.test(src) && has('whose')) { out.push({ t: src, low: "who's", src }); return; }
      if (A && /^your$/i.test(src) && !out.length && A[0].low === 'you' && A[1].low === 'are') { out.push({ t: src.slice(0, 3), low: 'you', src, yr: 1 }, { t: 'are', low: 'are', src, con: 1, cut: 1 }); return; }
      const bare = src.replace(/'/g, ''), up = W_APOS[bare.toLowerCase()] || (/^were$/i.test(src) && !out.length && A && A[0].low === 'we' ? 'we are' : A && W_APOS6[bare.toLowerCase()] && has(W_APOS6[bare.toLowerCase()].split(' ')[0]) ? W_APOS6[bare.toLowerCase()] : A && has('would') && /^id$/i.test(bare) && !/^i'd$/i.test(src) ? 'i would' : ''), n = !up || /n't$/i.test(src) ? /^([a-z]{2,})(n't)$/i.exec(src) : null, b = /^(i|you|we|they|he|she|it|that|there|what|where|who|how|today)'(m|re|s)$/i.exec(src) || (has('would') ? /^(i|you|we|they|he|she)'(d)$/i.exec(src) : null) || ((m => m && A && A.some((w, i) => w.low === m[1].toLowerCase() && A[i + 1] && A[i + 1].low === 'is') ? m : null)(/^([a-z]+)'(s)$/i.exec(src)));
      const add = (t, o) => out.push(Object.assign({ t, low: /^\d+$/.test(t) && (NUM_WORDS[+t] || { 30: 'thirty', 50: 'fifty' }[+t]) || t.toLowerCase(), src }, o || {}));
      if (n) { add(n[1]); add(n[2] === "n't" ? 'not' : 'NOT', { con: 1 }); }
      else if (b) { const v = { m: 'am', re: 'are', s: 'is', d: 'would' }[b[2].toLowerCase()]; add(b[1]); add(b[2] === b[2].toLowerCase() ? v : v.toUpperCase(), { con: 1, cut: 1 }); }
      else if (up) { const [x, y] = up.split(' '); add(bare.slice(0, x.length), { apos: 1 }); add(y, { con: 1, cut: y !== 'not' }); }
      else add(src);
    });
    return out;
  }
  function editDist(a, b) {
    let r = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(r[j] + 1, q[j - 1] + 1, r[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); r = q; }
    return r[b.length];
  }
  // 對齊（編輯距離）：回傳 {cost, ops:[[答案第幾個｜-1, 輸入第幾個｜-1]]}
  function writeAlign(A, B, near) {
    // 多一個字比漏一個字貴、也比用錯字貴：寫錯的字才不會被說成「多了」
    const gapA = t => (t.p ? 0.35 : 0.95), gapB = t => (t.p ? 0.35 : 1.15), same = (a, b) => (a.p ? (b.p ? (a.p === b.p || (a.p + b.p).replace(/[.!]/g, '') === '' ? 0 : 0.3) : 9) : b.p ? 9 : a.low === b.low ? (a.t === b.t ? 0 : 0.1) : near(a, b) ? 0.6 : 1.1);
    const n = A.length, m = B.length, C = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n; i >= 0; i--) for (let j = m; j >= 0; j--) {
      if (i === n && j === m) continue;
      C[i][j] = Math.min(i < n && j < m ? C[i + 1][j + 1] + same(A[i], B[j]) : 99, i < n ? C[i + 1][j] + gapA(A[i]) : 99, j < m ? C[i][j + 1] + gapB(B[j]) : 99);
    }
    const ops = []; let i = 0, j = 0; const eq = (x, y) => Math.abs(x - y) < 1e-9;
    while (i < n || j < m) {
      if (i < n && j < m && eq(C[i][j], C[i + 1][j + 1] + same(A[i], B[j]))) ops.push([i++, j++]);
      else if (i < n && eq(C[i][j], C[i + 1][j] + gapA(A[i]))) ops.push([i++, -1]);
      else ops.push([-1, j++]);
    }
    return { cost: C[0][0], ops };
  }
  function writeGrade(answer, alts, input, known, later) {   // later：五下以後的課，五上的訊息維持原樣
    const isWord = w => W_KNOWN.has(w) || /^(mine|yours|hers|your's|her's)$/.test(w) || !!(known && known.has(w));
    const abc = s => [...s].sort().join(''), plural = (a, b) => !W_KNOWN.has(a) && !W_KNOWN.has(b) && [a + 's', a + 'es'].includes(b);   // 單複數：b＝a 加 s
    // 字的變化（過去式、誰的、study → studies）：算同一個字寫錯形式，各講各的；五上的句子都沒有這些字
    const past = (a, b) => /^(play|clean|walk|listen|watch|visit)ed$/.test(a) && [b, b.replace(/s$/, ''), b.replace(/es$/, '')].some(x => a === x + 'ed' || a === x + 'd'), own = (a, b) => /'s$/.test(a) && [a.slice(0, -2), a.replace(/'/g, '')].includes(b.replace(/'/g, ''));
    const ing = (a, b) => a !== 'going' && (a === b + 'ing' || a === b + b.slice(-1) + 'ing');   // hurting、jogging
    const form = (a, b) => ing(a, b) || past(a, b) || own(a, b) || (/ies$/.test(a) && a.slice(0, -3) + 'y' === b) || (a === 'whose' && b === "who's");
    const near = (a, b) => plural(a.low, b.low) || plural(b.low, a.low) || form(a.low, b.low) || (!isWord(b.low) && (editDist(a.low, b.low) <= (a.low.length <= 4 ? 1 : 2) || abc(a.low) === abc(b.low)));   // 字母順序顛倒（dose＝does）也是拼錯
    let best = null; const ynIn = later && /^\s*(yes|no)\b/i.test(String(input == null ? '' : input)) && /^(Yes|No)\b/.test(answer);
    [answer].concat(alts || []).forEach(en => {
      if (best && !best.cost || ynIn && !/^(Yes|No)\b/.test(en)) return;   // 已經有一模一樣的說法；開頭寫了 Yes／No 就只跟有 Yes／No 的說法比
      const A = writeTokens(en), B = writeTokens(input, A), words = A.filter(t => !t.p), errs = [];
      // 該分開的連在一起（postoffice）、該連在一起的分開（book store）：先記下來再對齊
      for (let j = 0; j < B.length; j++) {
        const b = B[j], k = b.p ? -1 : words.findIndex((w, i) => words[i + 1] && !w.con && !words[i + 1].con && w.low + words[i + 1].low === b.low);
        if (k >= 0 && !words.some(w => w.low === b.low)) { errs.push({ g: 's', msg: `「${b.src}」要分開寫成兩個字` }); const c = words[k].low.length; B.splice(j, 1, { t: b.t.slice(0, c), low: b.low.slice(0, c), src: b.t.slice(0, c) }, { t: b.t.slice(c), low: b.low.slice(c), src: b.t.slice(c) }); j++; }
        else if (!b.p && B[j + 1] && !B[j + 1].p && words.some(w => w.low === b.low + B[j + 1].low)) { errs.push({ g: 's', msg: `「${b.src} ${B[j + 1].src}」要連在一起，是一個字` }); B.splice(j, 2, { t: b.t + B[j + 1].t, low: b.low + B[j + 1].low, src: b.t + B[j + 1].t }); }
      }
      const r = writeAlign(A, B, near); if (!best || r.cost + errs.length < best.cost) best = { cost: r.cost + errs.length, ops: r.ops, A, B, errs };
    });
    const { A, B, ops, errs } = best, w = [], s = errs.slice(), x = [], put = (list, msg) => { if (!list.some(e => e.msg === msg)) list.push({ g: list === w ? 'w' : list === s ? 's' : 'x', msg }); };
    const got = new Array(A.length).fill(-1); ops.forEach(([i, j]) => { if (i >= 0 && j >= 0) got[i] = j; });
    const sameW = i => got[i] >= 0 && !A[i].p && (A[i].low === B[got[i]].low || near(A[i], B[got[i]]));
    const sent = []; A.reduce((k, t, i) => { sent[i] = k; return t.p && t.p !== ',' ? k + 1 : k; }, 0);
    const first = i => !i || sent[i - 1] !== sent[i], lastS = sent[A.length - 1];
    const wordsOf = k => A.map((t, i) => i).filter(i => sent[i] === k && !A[i].p), endTxt = p => (p === '?' ? '問號' : '句點');
    const hit = A.filter((t, i) => sameW(i)).length, total = A.filter(t => !t.p).length, skip = new Set();
    // 幾乎都不對：不逐字挑，只說看清楚題目（Yes／No 只寫一個字的另外說）
    const yn = /^(yes|no)$/.test(A[0].low), want = (/^(Yes|No)\b/.exec(answer) || [])[0], other = want && B[0] && /^(yes|no)$/.test(B[0].low) && B[0].low !== want.toLowerCase(), polite = /^(Yes|No), (please|thank)/.test(answer), far = hit * 5 < total * 2 && !(yn && sameW(0)), z = B[B.length - 1], q = A[A.length - 1].p;
    if (other || far) {
      if (B[0] && /^[a-z]/.test(B[0].t || '')) put(w, '句首要大寫');
      if (z && !z.p) put(w, `句尾少了${endTxt(q)}「${q === '?' ? '?' : '.'}」`);
      put(x, other ? `看清楚提示：這題要用 ${want} 回答` : '跟題目要寫的句子差很多，看清楚題目再寫一次');
      return { ok: false, errs: w.concat(x) };
    }
    {
      // Yes／No 後面沒寫完整（只寫 No、少了 isn't）：一次講完，後面不再一個一個字挑
      if (yn && sameW(0)) {
        const short = wordsOf(0).filter(i => i > 0), no = A[0].low === 'no', miss = short.filter(i => got[i] < 0);
        if (short.length && (miss.length === short.length || (no && short.some(i => A[i].low === 'not' && got[i] < 0)))) {
          const it = wordsOf(1).some(i => got[i] >= 0);
          put(x, polite ? (!no ? '只寫 Yes 不夠：後面還要加一個有禮貌的字' : it ? 'No 後面要先寫有禮貌的回答，再寫下一句' : '只寫 No 不夠：後面要寫有禮貌的回答') : !no ? '只寫 Yes 不夠：Yes 後面要寫完整（主詞＋動詞）' : miss.length === 1 ? 'No 後面的回答要有 not（n\'t）' : it ? 'No 後面要先寫完整的回答（主詞＋有 n\'t 的字），再寫下一句' : '只寫 No 不夠：No 後面要寫完整（主詞＋有 n\'t 的字）');
          A.forEach((t, i) => { if (got[i] < 0 && (sent[i] === 0 || (sent[i] === 1 && it))) skip.add(i); });
        }
      }
      for (let k = 1; k <= lastS; k++) if (wordsOf(k).every(i => got[i] < 0)) { put(x, '還少一句：後面要再寫一句，說出正確的答案'); A.forEach((t, i) => { if (sent[i] === k) skip.add(i); }); }
      // 漏字：the、be 動詞講清楚，其他說在哪個字後面少了幾個字；同一個字又漏又多＝順序錯
      const extra = ops.filter(([i, j]) => i < 0).map(([, j]) => j), moved = new Set();
      for (let i = 0; i < A.length; i++) {
        if (A[i].p || got[i] >= 0 || skip.has(i)) continue;
        const e = extra.find(j => !moved.has(j) && B[j].low === A[i].low);
        if (e != null) { moved.add(e); put(x, `「${B[e].src}」的位置不對，字的順序再想想`); continue; }
        if (A[i].low === 'the') { put(w, W_PLACE.test(A[i + 1].low) ? '地點前面少了 the' : `「${A[i + 1].t}」前面少了 the`); continue; }
        if (/^(am|is|are)$/.test(A[i].low)) { put(x, '少了 be 動詞（am／is／are）'); continue; }
        if (/^(was|were)$/.test(A[i].low)) { put(x, '少了 be 動詞（was／were）'); continue; }
        let k = i, n = 0; while (k < A.length && !A[k].p && got[k] < 0 && !/^(the|am|is|are|was|were)$/.test(A[k].low)) { k++; n++; }
        let pv = i - 1; while (pv >= 0 && (A[pv].p || got[pv] < 0) && !A[pv].p) pv--;
        put(x, pv >= 0 && !A[pv].p ? `「${B[got[pv]].src}」後面少了 ${n} 個字` : `句子前面少了 ${n} 個字`); i = k - 1;
      }
      const poss = (i, j) => /^(my|your|his|her)$/.test(A[i].low) && /^(i|me|you|he|him|she)$/.test(B[j].low);   // 要寫「誰的」卻寫了「我、他」；寫成 he's 只講一次
      extra.filter(j => !moved.has(j) && !(B[j].cut && ops.some(([i, k]) => i >= 0 && k === j - 1 && poss(i, k)))).forEach(j => { if (!B[j].p) put(x, `多了「${B[j].src}」`); else if (!/[.,!?]/.test(B[j].p)) put(w, `多了「${B[j].src}」這個符號`); else put(w, B[j].p === ',' ? '多了逗號「,」' : '多了標點「' + B[j].src + '」'); });
      ops.forEach(([i, j]) => {
        if (i < 0 || j < 0 || A[i].p || A[i].low === B[j].low) return;
        const a = A[i].low, b = B[j].low;
        const now = /^(am|is|are|do|does)$/.test(b); let pre;
        if (plural(b, a)) put(x, `「${B[j].src}」後面要加 ${later && a === b + 'es' ? 'es' : 's'}`);
        else if (plural(a, b)) put(x, `「${B[j].src}」這裡不用加 ${later && /^(go|watch)$/.test(a) ? 'es' : 's'}`);
        else if (own(a, b)) { if (a.length === b.length + 2) put(x, `「${A[i].t.slice(0, -2)}」後面要加 's，才是「${A[i].t.slice(0, -2)} 的」`); else put(w, `「${B[j].src}」的撇號（'）漏了或位置不對`); }
        else if (a === 'whose' && b === "who's") put(x, `「${B[j].src}」是 who is；問「誰的」是另一個字`);
        else if (past(a, b)) put(x, a === b + 'ed' ? `講過去的事，「${B[j].src}」後面要加 ed` : `講過去的事，「${B[j].src}」要換成過去式`);
        else if (/^(was|were|did)$/.test(a) && now) put(x, `講過去的事，「${B[j].src}」要換成過去式`);
        else if (b === a + 'ed' && A.some(t => t.low === 'did')) put(x, `前面有 did，「${B[j].src}」要用原形，不用加 ed`);
        else if (ing(a, b)) put(x, `「${B[j].src}」要換成字尾有 ing 的樣子`);
        else if (form(a, b)) put(x, `「${B[j].src}」的字尾要變化：y 改成 i，再加 es`);
        else if (poss(i, j)) put(x, `「${B[j].src}」要換成表示「誰的」的字`);
        else if (later && a === 'do' && (pre = B.slice(0, j).find(t => /^(did|does)$/.test(t.low)))) put(x, `前面有 ${pre.low}，後面要用原形 do`);
        else if (near(A[i], B[j])) put(s, `「${B[j].src}」拼錯了`);
        else put(x, a === 'the' ? `${W_PLACE.test(A[i + 1].low) ? '地點' : `「${A[i + 1].t}」`}前面要用 the，不是「${B[j].src}」` : `「${B[j].src}」用錯字了`);
      });
    }
    // 大小寫
    const shout = B.filter(b => !b.p && /[A-Z]{2}/.test(b.src) && !W_CAPS.test(b.src)).length > 2;
    if (shout) put(w, '不要整句都大寫，只有句首、I 和名字（星期、街名…）的第一個字母要大寫');
    else A.forEach((a, i) => {
      if (a.p || !sameW(i)) return;
      const b = B[got[i]]; if (/^\d/.test(b.t)) return;
      const lower = /^[a-z]/.test(b.t);
      if (a.low === 'i') { if (lower) put(w, (first(i) ? '句首要大寫，而且' : '') + '「I」（我）不管在哪裡都要大寫'); return; }
      if (W_CAPS.test(a.t)) { if (b.t !== a.t && (a.t === 'PE' || a.low === b.low)) put(w, `${a.t} ${a.t.length === 2 ? '兩' : '三'}個字母都要大寫`); return; }
      const st = a.t === 'Street' ? i : A[i + 1] && A[i + 1].t === 'Street' ? i + 1 : 0;
      // 句子前面多寫了字（Both my eyes…）：看真正的第一個字有沒有大寫
      let h = got[i]; while (later && first(i) && h && !B[h - 1].p && !got.includes(h - 1)) h--;
      if (first(i) && /^[a-z]/.test(B[h].t)) put(w, sent[i] ? '第二句的開頭也要大寫' : '句首要大寫');
      else if (/^[A-Z]/.test(a.t) && lower && h === got[i]) put(w, st ? `${A[st - 1].t} Street 兩個字都要大寫` : `「${b.src}」第一個字母要大寫`);
      if (/[A-Z]/.test(/^[A-Z]/.test(a.t) ? b.t.slice(1) : b.t)) put(w, /^[A-Z]/.test(a.t) ? `「${b.src}」只要第一個字母大寫` : `「${b.src}」不用大寫`);
    });
    // 撇號、句尾縮寫
    B.forEach((b, j) => {
      if (b.hy) put(w, `「${b.src}」的 T 和 shirt 中間要有短線「-」`);
      if (b.yr) put(x, `「${b.src}」是「你的」；這裡要寫「你是」（you are）`);
      if (b.apos) put(w, `「${b.src}」的撇號（'）漏了或位置不對`);
      if (b.cut && (!B[j + 1] || B[j + 1].p)) put(w, `「${b.src}」在句尾不能縮寫，要分開寫成兩個字`);
    });
    // 標點
    A.forEach((a, i) => {
      if (!a.p || skip.has(i)) return;
      const b = got[i] >= 0 ? B[got[i]].p : '', end = !A.some((t, k) => k > i && !t.p && !skip.has(k));
      if (b === a.p || (a.p !== ',' && a.p !== '?' && /[.!]/.test(b))) return;
      if (a.p === ',' && got[i - 1] < 0) return;   // 前面那個字就沒寫：只說少了字
      if (a.p === ',') put(w, b ? `「${A[i - 1].t}」後面要用逗號「,」` : `「${A[i - 1].t}」後面少了逗號`);
      else if (!b) put(w, end ? `句尾少了${endTxt(a.p)}「${a.p === '?' ? '?' : '.'}」` : '兩句中間少了句點「.」');
      else put(w, a.p === '?' ? '這是問句，句尾要用問號「?」' : end ? '這不是問句，句尾要用句點「.」' : '兩句中間要用句點「.」');
    });
    const all = w.concat(s, x);
    return { ok: !all.length, errs: all, fw: /[\u3001\u3002\uff01-\uff0f\uff1a-\uff20\uff61]/.test(String(input)) };
  }
  // 練習一組時的排序：選擇類洗牌 → 說說看 → 填空拼字 → 其他打字題（打字類一律排最後，順序照題組）
  function drillOrder(qs) { return shuffle(qs.filter(q => typedRank(q) === 0)).concat([1, 2, 3].flatMap(r => qs.filter(q => typedRank(q) === r))); }
  // 答錯重排：插到「後面第一題等級比它高的」之前（選擇題在打字題前、填空拼字在完整打字題前）；最高等級的放最後
  function requeue(list, i, q) {
    const out = list.slice(), r = typedRank(q);
    let at = out.length;
    const k = out.findIndex((x, j) => j > i && typedRank(x) > r); if (k >= 0) at = k;
    out.splice(at, 0, q);
    return out;
  }
  // ---- 單字填空拼字（word-gap）：用單字當種子，同一個字每次抽到的位置都一樣 ----
  function hash32(s) { let h = 2166136261 >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }
  function seededRng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function seededPick(arr, k, seed) { const a = arr.slice(), r = seededRng(hash32(seed)); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, k).sort((x, y) => x - y); }
  // 回傳 {g1, g2}（要挖空的字元位置；只挖英文字母，空白、句點、連字號照樣顯示）；字母少於 2 個回傳 null（這種字不出填空）
  // 第 3 題 g1：約 1/3、至少 1 個、保留第一個字母；第 4 題 g2：約 1/2、至少 2 個、不全挖、跟 g1 不完全一樣
  // 3 個字母以下：g1 挖 1 個、g2 挖 2 個；只有 2 個字母時 g2 沒辦法挖 2 個又不全挖 → 改挖第一個字母（跟 g1 不同）
  function wordGaps(word) {
    const letters = []; String(word).split('').forEach((c, i) => { if (/[A-Za-z]/.test(c)) letters.push(i); });
    const n = letters.length; if (n < 2) return null;
    const first = letters[0], rest = letters.slice(1);
    const k1 = Math.min(rest.length, n <= 3 ? 1 : Math.max(1, Math.round(n / 3)));
    const g1 = seededPick(rest, k1, word + '|gap1');
    let g2;
    if (n === 2) g2 = [first];
    else {
      const k2 = Math.min(rest.length, n <= 3 ? 2 : Math.max(2, Math.round(n / 2)));
      g2 = seededPick(rest, k2, word + '|gap2');
      if (g2.join() === g1.join()) { const other = rest.find(p => !g1.includes(p)); g2 = other != null ? g2.slice(1).concat(other).sort((x, y) => x - y) : [first]; }
    }
    return { g1, g2 };
  }
  // 填空拼字判分：input＝填好的整個字（沒填的格子用 _）或格子字母陣列；每格不分大小寫，全部對才算對
  function gapGrade(answer, gaps, input) {
    const a = String(answer), letters = Array.isArray(input) ? input.map(String) : (String(input == null ? '' : input).length === a.length ? gaps.map(p => String(input)[p]) : []);
    const wrong = gaps.map((p, j) => ((letters[j] || '').toLowerCase() === a[p].toLowerCase() ? -1 : j)).filter(j => j >= 0);
    return { ok: gaps.length > 0 && letters.length === gaps.length && !wrong.length, wrong, diffAt: -1 };
  }
  // 答對過的題目（從作答紀錄算）
  function correctIds(log) { const s = new Set(); (log || []).forEach(l => { if (l && l.ok && l.id) s.add(l.id); }); return s; }
  // 「學會了」小測驗是否通過：答對數 ≥ 門檻（從 981d094 移植）
  const gatePassed = (gate, correct) => !!gate && correct >= gate.need;
  // 取消學會：留墓碑 {removedAt}（裝置同步時「最新的事件」勝，取消才會傳到別台、不會被救回）；沒給時間就直接刪
  function unsetLearned(L, itemId, iso) { const o = Object.assign({}, L); if (iso) o[itemId] = { removedAt: iso }; else delete o[itemId]; return o; }
  // 字根 key：舊 34 個＝slug(p)；國中新字根有 id（g7b-ous、g8b-ment…）就用 id，例字題號也帶同一個冊別前綴（r:g8b-basement:word），同步才分得進 jen（grammar-roots.md §3-2）
  const rootKey = r => r.id || slug(r.p), rwKey = (r, w) => (r.id ? (/^g\d[ab]-/.exec(r.id) || [''])[0] : '') + slug(w.w);
  // 「意思」選擇題的近義組：同組的字根不互當干擾（做…的人、不／相反、在下面、變名詞、變形容詞，意思太像會兩個都對）
  const ROOT_SYN = [['-er', '-or', '-ist', '-ian'], ['un-', 'dis-', 'im-/in-'], ['sub-', 'under-'], ['-ion', '-ation', '-ness', '-ment', '-ity', '-ence', '-ship'], ['-ful', '-ous', '-al', '-ive', '-y']];
  const rootSyn = (a, b) => ROOT_SYN.some(g => g.includes(a.p) && g.includes(b.p));
  const wordItemId = w => 'word:' + wordKey(w), patternItemId = p => 'pattern:' + p.id, grammarItemId = g => 'grammar:' + g.id, rootItemId = r => 'root:' + rootKey(r), phraseItemId = p => 'phrase:' + p.id;
  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // 片語在例句裡的位置（例句填空打字用）：照 form／p 找整個字（前後不能接字母），只出現一次才回傳 {answer＝例句裡的原樣, prompt＝挖空的例句}；
  // 出現 0 次或 2 次以上回傳 null（答案不唯一，不出這題）
  function phraseInEx(ph) {
    const re = new RegExp("(^|[^A-Za-z'])(" + escRe(ph.form || ph.p) + ")(?![A-Za-z'])", 'gi'), hits = [...String(ph.ex).matchAll(re)];
    if (hits.length !== 1) return null;
    const h = hits[0], at = h.index + h[1].length;
    return { answer: h[2], prompt: ph.ex.slice(0, at) + '___' + ph.ex.slice(at + h[2].length) };
  }
  // 單字在例句裡的位置（單字中翻英第 2 題用）：依序試 form、原形、常見變化（3 個字母以上才試 -s／-es／-ies／-ed／-d／-ing）；
  // 第一個找得到的寫法只出現一次才回傳 {answer＝例句裡的原樣, prompt＝挖空的例句}，否則 null（改用中文＋詞性提示）
  function wordInEx(w) {
    if (!w.ex || !w.exZh) return null;
    const b = w.w, more = b.length >= 3 ? [b + 's', b + 'es', b.replace(/y$/, 'ies'), b + 'ed', b + 'd', b.replace(/e$/, '') + 'ing'] : [];
    for (const f of [...new Set([w.form, b].concat(more).filter(Boolean))]) {
      const hits = [...w.ex.matchAll(new RegExp("(^|[^A-Za-z'])(" + escRe(f) + ")(?![A-Za-z'])", 'gi'))];
      if (!hits.length) continue;
      if (hits.length > 1) return null;
      const h = hits[0], at = h.index + h[1].length;
      return { answer: h[2], prompt: w.ex.slice(0, at) + '___' + w.ex.slice(at + h[2].length) };
    }
    return null;
  }
  // 片語例句超過 10 個字：只打含片語的那半句（先照句號切；切不開就從片語開頭打到句尾）。回傳 {answer, prompt＝另半句＋___}；不長回傳 null
  const wordCount = s => String(s).trim().split(/\s+/).length;
  function phraseHalf(ph) {
    if (wordCount(ph.ex) <= 10) return null;
    const at = ph.ex.toLowerCase().indexOf((ph.form || ph.p).toLowerCase());
    if (at < 0) return null;
    let off = 0, ans = '';
    for (const s of ph.ex.match(/[^.;!?]+[.;!?]*\s*/g) || []) { if (at >= off && at < off + s.length) { ans = s.trim(); break; } off += s.length; }
    if (!ans || ans === ph.ex.trim() || wordCount(ans) > 10) ans = ph.ex.slice(at).trim();
    return { answer: ans, prompt: ph.ex.replace(ans, '___') };
  }

  function Engine(data) {
    const D = this.D = { words: data.words || [], phrases: data.phrases || [], roots: data.roots || [], grammar: data.grammar || [], patterns: data.patterns || [], textbook: data.textbook || [] };
    this.meta = []; this.byId = {};
    const add = (m, make) => { m.tkey = m.module + ':' + m.topic; m.make = () => Object.assign({ id: m.id, module: m.module, topic: m.topic, tkey: m.tkey, type: m.type, title: m.title, why: '' }, make()); this.meta.push(m); this.byId[m.id] = m; };

    // ---- 單字 ----
    D.words.forEach(w => {
      const topic = (w.tags && w.tags[0]) || 'other', key = wordKey(w);
      // 干擾選項：同等級同主題 → 同詞性 → 同等級 → 全部；中文意思一樣的字、互為同義字（alts）的字不當干擾（看中文選英文才不會兩個都對）
      const syn = x => (w.alts || []).includes(x.w) || (x.alts || []).includes(w.w);
      const tiers = f => {
        const others = D.words.filter(x => x !== w && x.zh !== w.zh && !syn(x)), lv = others.filter(x => x.lv === w.lv);
        return [lv.filter(x => (x.tags || []).some(t => (w.tags || []).includes(t))).map(f), lv.filter(x => x.pos === w.pos).map(f), lv.map(f), others.map(f)];
      };
      const why = `${w.w} ${w.ipa || ''} ＝ ${w.zh}`;
      const base = { module: 'words', topic, lv: w.lv, src: w.src || 'moe', tb: w.tb, tb7r: w.tb7r, title: `${w.w}　${w.zh}` };
      add(Object.assign({ id: `w:${key}:listen`, type: 'listen-choose' }, base), () => ({ prompt: '聽聽看，是哪一個字？', options: choice(w.w, tiers(x => x.w)), answer: w.w, speakText: w.w, auto: true, play: true, why }));
      add(Object.assign({ id: `w:${key}:zh2en`, type: 'zh2en' }, base), () => ({ prompt: w.zh, options: choice(w.w, tiers(x => x.w)), answer: w.w, speakText: w.w, why }));
      add(Object.assign({ id: `w:${key}:en2zh`, type: 'en2zh' }, base), () => ({ prompt: w.w, en: true, play: true, options: choice(w.zh, tiers(x => x.zh)), answer: w.zh, speakText: w.w, why }));
      add(Object.assign({ id: `w:${key}:spell`, type: 'spell' }, base), () => ({ prompt: '聽寫：把聽到的字拼出來', sub: `提示：${w.zh}（${w.w.length} 個字母）`, input: 'type', options: null, answer: w.w, alts: [], speakText: w.w, auto: true, play: true, why }));
      // 看中文打字：同義字（w.alts，如 shop 也收 store）一起算對（2026-10-18）
      add(Object.assign({ id: `w:${key}:type`, type: 'zh2en-type' }, base), () => ({ prompt: w.zh, sub: `（${POS[w.pos] || w.pos}）打出這個英文字`, input: 'type', options: null, answer: w.w, alts: (w.alts || []).slice(), speakText: w.w, why }));
      // 填空拼字 2 題（只在「練習這組」出；第 3 題挖約 1/3、第 4 題挖約 1/2）
      const gp = wordGaps(w.w);
      if (gp) [['gap1', gp.g1, '把少掉的字母填進去'], ['gap2', gp.g2, '再難一點：把少掉的字母填進去']].forEach(([s, gaps, sub]) =>
        add(Object.assign({ id: `w:${key}:${s}`, type: 'word-gap', setOnly: true }, base), () => ({ prompt: w.zh, sub, input: 'gap', gaps: gaps.slice(), options: null, answer: w.w, alts: [], speakText: w.w, play: true, why })));
      add(Object.assign({ id: `w:${key}:speak`, type: 'speak' }, base), () => ({ prompt: w.w, en: true, sub: w.zh, input: 'mic', play: true, options: null, answer: w.w, alts: [], speakMode: 'word', speakText: w.w, why }));
      // 中翻英第 2 題（2026-10-25，只在「練習這組」出）：看中文例句，打出句中這個字（句子其餘英文照常顯示）；
      // 例句裡找不到（或出現 2 次以上）→ 改成「中文＋詞性＋第一個字母和字母數」
      const wx = wordInEx(w);
      add(Object.assign({ id: `w:${key}:extype`, type: 'zh2en-type', setOnly: true }, base), () => (wx
        ? { prompt: w.exZh, sub: `${wx.prompt}（打出空格裡的英文字：${w.zh}${wx.answer.toLowerCase() !== w.w.toLowerCase() ? '，要配合句子改形式' : ''}）`, input: 'type', options: null, answer: wx.answer, alts: wx.answer === w.w ? (w.alts || []).slice() : [], speakText: w.ex, why: `${why}：${w.ex}　${w.exZh}` }
        : { prompt: w.zh, sub: `（${POS[w.pos] || w.pos}）第一個字母是 ${w.w[0]}，共 ${w.w.length} 個字母：打出這個英文字`, input: 'type', options: null, answer: w.w, alts: (w.alts || []).slice(), speakText: w.w, why }));
    });

    // ---- 片語：聽音選、看中文選、看英文選、例句填空、中翻英打字 ----
    // 填空題的「不同類別」：時間／地點／介系詞片語算同一家（放進彼此的例句常常也通順，如 by car ↔ in summer），互相不當干擾（2026-10-25）
    // 動詞片語／日常用語也算同一家：日常用語很多是祈使句（be quiet、hold on、take care），放進 Can you ___? / Let's ___ 也通（2026-10-25 第 5 批校對）
    const phFam = t => (['時間', '地點', '介系詞片語'].includes(t) ? '副詞性' : ['動詞片語', '日常用語'].includes(t) ? '動詞性' : t);
    // 兩家都算（2026-10-25 舊片語校對）：a little／too much 也能當程度副詞放句尾（I drink milk ___.、Don't eat ___.）；
    // one more time 標時間，但也能單獨當一句話（___, Ms. Lin!、___! One, two, three!）。互不當干擾＝兩邊的家有交集就算同家
    // 2026-12-13：good idea／excuse me 放句首，換成時間、地點也通（Right now! Let's go.、At school, where is …?）；a few 也能放句尾（He left a few.）
    const PH_FAM2 = { 'a-little': '副詞性', 'too-much': '副詞性', 'one-more-time': '動詞性', 'good-idea': '副詞性', 'excuse-me': '副詞性', 'a-few': '副詞性' };
    const phFams = x => [phFam(x.tag)].concat(PH_FAM2[x.id] || []);
    D.phrases.forEach(ph => {
      const topic = ph.lv + '|' + ph.tag, ans = ph.form || ph.p, key = ph.id, why = `${ph.p} ＝ ${ph.zh}`;
      // ph.alts（2026-10-25）：片語本身的其他寫法（如 hide and seek 不打連字號），所有打字題都收；例句打字把句中的片語換成 alts 也收
      // ph.syn（2026-10-26）：真同義的別的片語（a lot of／lots of），跟單字 alts 一樣只在看中文打字收（聽寫不收）
      const pAlts = ph.alts || [], tAlts = pAlts.concat(ph.syn || [], ph.zhAlts || []), exAlts = s => tAlts.map(a => s.split(ph.p).join(a)).filter(x => x !== s);
      // 互收（fillAlts，任一方向）的片語意思相近，所有選擇題都不拿來當干擾
      const isAlt = x => [x.p, x.form].some(s => s && (ph.fillAlts || []).some(a => norm(a) === norm(s))) || (x.fillAlts || []).some(a => norm(a) === norm(ph.p) || norm(a) === norm(ans));
      // 選擇題：同等級同類別優先（比較難）；填空題：用「不同類別」的片語當干擾，避免干擾選項也剛好通順
      const tiers = (f, sameTag) => {
        const others = D.phrases.filter(x => x !== ph && !isAlt(x)), lv = others.filter(x => x.lv === ph.lv), myFams = phFams(ph), far = x => !phFams(x).some(f => myFams.includes(f));
        return sameTag ? [lv.filter(x => x.tag === ph.tag).map(f), lv.map(f), others.map(f)] : [lv.filter(far).map(f), others.filter(far).map(f)];
      };
      const base = { module: 'phrases', topic, lv: ph.lv, title: `${ph.p}　${ph.zh}` };
      add(Object.assign({ id: `ph:${key}:listen`, type: 'listen-choose' }, base), () => ({ prompt: '聽聽看，是哪一個片語？', options: choice(ph.p, tiers(x => x.p, true)), answer: ph.p, speakText: ph.p, auto: true, play: true, why }));
      add(Object.assign({ id: `ph:${key}:zh2en`, type: 'zh2en' }, base), () => ({ prompt: ph.zh, options: choice(ph.p, tiers(x => x.p, true)), answer: ph.p, speakText: ph.p, why }));
      add(Object.assign({ id: `ph:${key}:en2zh`, type: 'en2zh' }, base), () => ({ prompt: ph.p, en: true, play: true, options: choice(ph.zh, tiers(x => x.zh, true)), answer: ph.zh, speakText: ph.p, why }));
      add(Object.assign({ id: `ph:${key}:fill`, type: 'phrase-fill' }, base), () => ({
        prompt: ph.ex.replace(new RegExp(escRe(ans), 'i'), '___'), sub: '選出放進空格的片語', options: choice(ans, tiers(x => x.form || x.p, false)),
        answer: ans, speakText: ph.ex, why: `${ph.p}（${ph.zh}）：${ph.exZh}`
      }));
      add(Object.assign({ id: `ph:${key}:type`, type: 'zh2en-type' }, base), () => ({ prompt: ph.zh, sub: '打出這個英文片語', input: 'type', options: null, answer: ph.p, alts: (ph.form ? [ph.form] : []).concat(tAlts), speakText: ph.p, why }));
      add(Object.assign({ id: `ph:${key}:speak`, type: 'speak' }, base), () => ({ prompt: ph.p, en: true, sub: ph.zh, input: 'mic', play: true, options: null, answer: ph.p, alts: ph.form ? [ph.form] : [], speakMode: 'sentence', speakText: ph.p, why }));
      // 打字 2 題（2026-10-23，只在「練習這組」出）：
      // 例句填空打字：例句挖掉整個片語（照例句裡的寫法，如 ran away、is good at），給中文＋時態提示（fillHint）；fillAlts＝放進句子也對的片語
      const fm = phraseInEx(ph);
      if (fm) add(Object.assign({ id: `ph:${key}:filltype`, type: 'phrase-fill-type', setOnly: true }, base), () => ({
        prompt: fm.prompt, sub: `打出空格裡的片語（提示：${ph.zh}${ph.fillHint ? '，' + ph.fillHint : ''}）${ph.form ? '　要配合句子改形式' : ''}`, input: 'type', options: null,
        answer: fm.answer, alts: (ph.fillAlts || []).concat(exAlts(fm.answer)), speakText: ph.ex, why: `${ph.p}（${ph.zh}）：${ph.ex}　${ph.exZh}`
      }));
      // 聽寫片語：播放片語，打出來（提示中文意思和字數）
      add(Object.assign({ id: `ph:${key}:dict`, type: 'phrase-dictation', setOnly: true }, base), () => ({ prompt: '聽寫：把聽到的片語打出來', sub: `提示：${ph.zh}（${ph.p.trim().split(/\s+/).length} 個字）`, input: 'type', options: null, answer: ph.p, alts: pAlts.slice(), speakText: ph.p, auto: true, play: true, why }));
      // 中翻英第 2 題（2026-10-25，只在「練習這組」出）：看例句中文，打出整句英文；例句超過 10 個字只打含片語的那半句（另半句照常顯示）
      const hx = phraseHalf(ph);
      add(Object.assign({ id: `ph:${key}:extype`, type: 'zh2en-type', setOnly: true }, base), () => ({
        prompt: ph.exZh, sub: hx ? `例句比較長，只要打出含「${ph.p}」的那半句：${hx.prompt}` : `用鍵盤打出整句英文（要用到「${ph.p}」）`, input: 'type', options: null,
        answer: hx ? hx.answer : ph.ex, alts: exAlts(hx ? hx.answer : ph.ex).concat(ph.exAlts || []), speakText: ph.ex, why: `${ph.p}（${ph.zh}）：${ph.ex}　${ph.exZh}`
      }));
    });

    // ---- 字根字首 ----
    // 意思題干擾 3 個：同主題優先、再全部；跟正解、跟已挑的干擾都不能同一組近義（ROOT_SYN），同組最多一個（12-04 實測：-al 題同時出 -or／-er）
    const rootDistract = r => {
      const out = [], seen = new Set([r.m]);
      for (const tier of [D.roots.filter(x => x.t === r.t), D.roots]) for (const x of shuffle(tier)) {
        if (out.length < 3 && x !== r && !seen.has(x.m) && ![r].concat(out).some(y => rootSyn(x, y))) { seen.add(x.m); out.push(x); }
      }
      return out.map(x => x.m);
    };
    D.roots.forEach(r => {
      const ex = r.words[0];
      add({ id: `r:${rootKey(r)}:meaning`, module: 'roots', topic: r.t, type: 'root-meaning', title: `${r.p}　${r.m}` }, () => ({
        prompt: `${r.p} 是什麼意思？`, sub: r.words.map(x => x.w).join(', '), subEn: true,
        options: shuffle([r.m].concat(rootDistract(r))),
        answer: r.m, speakText: ex.w, why: `${r.p} ＝ ${r.m}。例：${ex.parts.join(' + ')} ＝ ${ex.w}（${ex.zh}）`
      }));
      r.words.forEach(w => {
        add({ id: `r:${rwKey(r, w)}:word`, module: 'roots', topic: r.t, type: 'root-word', title: `${w.w}　${w.zh}` }, () => ({
          prompt: `「${w.zh}」英文怎麼說？`, sub: `提示：${r.p}（${r.m}）`,
          options: choice(w.w, [r.words.filter(x => x !== w).map(x => x.w), D.roots.filter(x => x !== r && x.t === r.t).flatMap(x => x.words.map(y => y.w)), D.roots.flatMap(x => x.words.map(y => y.w))]),
          answer: w.w, speakText: w.w, why: `${w.parts.join(' + ')} ＝ ${w.w}（${r.p} ＝ ${r.m}）`
        }));
      });
      // 字根拼字（打字）：輪流藏起一個部分當提示，要打出整個字
      r.words.forEach((w, i) => {
        const hide = w.parts.length - 1 - (i % w.parts.length), hint = w.parts.map((x, k) => (k === hide ? '___' : x)).join(' + ');
        add({ id: `r:${rwKey(r, w)}:type`, module: 'roots', topic: r.t, type: 'root-type', title: `${w.w}　${w.zh}` }, () => ({
          prompt: `${w.zh} ＝ ${hint}`, sub: '打出整個英文字', input: 'type', options: null, answer: w.w, alts: [], speakText: w.w,
          why: `${w.parts.join(' + ')} ＝ ${w.w}（${r.p} ＝ ${r.m}）`
        }));
      });
      // 字根拼字（打字）補題（2026-10-23，只在「練習這組」出）：例字少於 3 個時，同一個例字換一種藏法再出一題（:type2），湊滿 3 題打字。
      // 優先挑「原本沒藏到字根本身」的例字，這次藏字根（over + ___ → ___ + eat）；都藏過了就藏下一個部分
      const core = r.p.replace(/-/g, '');
      r.words.map((w, i) => {
        const L = w.parts.length, hid = L - 1 - (i % L), ri = w.parts.indexOf(core);
        return { w, hide: ri >= 0 && ri !== hid ? ri : (hid + 1) % L, pri: ri >= 0 && ri !== hid ? 0 : 1, i };
      }).filter(x => x.w.parts.length >= 2).sort((a, b) => a.pri - b.pri || a.i - b.i).slice(0, Math.max(0, 3 - r.words.length)).forEach(({ w, hide }) => {
        const hint = w.parts.map((x, k) => (k === hide ? '___' : x)).join(' + ');
        add({ id: `r:${rwKey(r, w)}:type2`, module: 'roots', topic: r.t, type: 'root-type', title: `${w.w}　${w.zh}`, setOnly: true }, () => ({
          prompt: `${w.zh} ＝ ${hint}`, sub: '打出整個英文字', input: 'type', options: null, answer: w.w, alts: [], speakText: w.w,
          why: `${w.parts.join(' + ')} ＝ ${w.w}（${r.p} ＝ ${r.m}）`
        }));
      });
      // 中翻英打字 2 題（2026-10-25，只在「練習這組」出）：看中文意思，打出含這個字根的例字；同一字根裡中文一樣的例字也算對。
      // 例字不足 2 個：第 2 題用同一個例字，提示改成「幾個部分、幾個字母」
      [r.words[0], r.words[1]].forEach((w, i) => {
        const same = !w, x = w || r.words[0];
        add({ id: `r:${rootKey(r)}:zh${i + 1}`, module: 'roots', topic: r.t, type: 'zh2en-type', title: `${x.w}　${x.zh}`, setOnly: true }, () => ({
          prompt: x.zh, sub: same ? `打出含「${r.p}」的英文字（${x.parts.length} 個部分、${x.w.length} 個字母）` : `打出含「${r.p}」（${r.m}）的英文字`, input: 'type', options: null,
          answer: x.w, alts: r.words.filter(y => y !== x && y.zh === x.zh).map(y => y.w), speakText: x.w, why: `${x.parts.join(' + ')} ＝ ${x.w}（${r.p} ＝ ${r.m}）`
        }));
      });
    });

    // ---- 句子題：文法例句與句型例句共用 ----
    const sentenceQs = (module, topic, idBase, e, why) => {
      add({ id: `${idBase}:reorder`, module, topic, type: 'reorder', title: e.en }, () => ({ prompt: e.zh, sub: '把字卡排成正確的英文句子', input: 'chips', options: chips(e.en), answer: e.en, speakText: e.en, why }));
      add({ id: `${idBase}:speak`, module, topic, type: 'speak', title: e.en }, () => ({ prompt: e.en, en: true, sub: e.zh, input: 'mic', play: true, options: null, answer: e.en, alts: e.alts || [], speakMode: 'sentence', speakText: e.en, why })); // 例句有 alts（如 How many … are there / 無 there 版）才多收，其他句照舊整句比對
    };

    // ---- 文法 ----
    D.grammar.forEach(g => {
      g.q.forEach((q, i) => {
        const id = `g:${g.id}:${i}`;
        if (q.type === 'fill') {
          add({ id, module: 'grammar', topic: g.id, type: 'grammar-fill', title: fillBlank(q.s, q.a) }, () => ({ prompt: q.s, options: shuffle(q.opts), answer: q.a, speakText: fillBlank(q.s, q.a), why: q.why }));
          // 打字版：打出空格裡的字（題組最後 5 題用；id 另起，選擇版的進度不受影響）
          // 打字版沒有選項：q.hint（原形字或中文意思）顯示在提示裡讓答案唯一；q.alts＝其他也對的答案（如 Can／May）（2026-10-18）
          add({ id: id + ':type', module: 'grammar', topic: g.id, type: 'grammar-fill-type', title: fillBlank(q.s, q.a), setOnly: true }, () => ({ prompt: q.s, sub: q.hint ? `打出空格裡的字（提示：${q.hint}）` : '打出空格裡的字', input: 'type', options: null, answer: q.a, alts: (q.alts || []).slice(), speakText: fillBlank(q.s, q.a), why: q.why }));
          grammarSpeak(id, fillBlank(q.s, q.a), q.why, (q.alts || []).map(a => fillBlank(q.s, a)));
        } else {
          add({ id, module: 'grammar', topic: g.id, type: 'grammar-fix', title: q.right }, () => ({ prompt: '哪一句是對的？', options: shuffle([q.wrong, q.right]), answer: q.right, speakText: q.right, why: q.why }));
          // 打字版：顯示錯句，打出正確的句子（填空題不夠時才進題組）
          add({ id: id + ':type', module: 'grammar', topic: g.id, type: 'grammar-fix-type', title: q.right, setOnly: true }, () => { const cs = caseOnly(q.right, q.alts, q.wrong); return { prompt: q.wrong, sub: `這句有錯，打出正確的句子${q.hint ? `（提示：${q.hint}）` : ''}${cs ? CASE_SUB : ''}`, input: 'type', options: null, cs, answer: q.right, alts: (q.alts || []).slice(), speakText: q.right, why: q.why }; });
          grammarSpeak(id, q.right, q.why, q.alts || []);
        }
      });
      // 🎤 說說看（只在題組出）：說出正確的完整句子（填空題＝填好的句子、改錯題＝正確的句子），整句比對
      function grammarSpeak(id, sentence, why, alts) {
        add({ id: id + ':speak', module: 'grammar', topic: g.id, type: 'speak', title: sentence, setOnly: true }, () => ({ prompt: sentence, en: true, sub: '大聲說出這個完整的句子', input: 'mic', play: true, options: null, answer: sentence, alts: alts.slice(), speakMode: 'sentence', speakText: sentence, why }));
      }
      g.ex.forEach((e, j) => sentenceQs('grammar', g.id, `g:${g.id}:ex${j}`, e, `文法：${g.title}`));
      (g.typed || []).forEach((t, k) => typedQ('grammar', g.id, `g:${g.id}:t${k}`, t, `文法：${g.title}`));
    });

    // ---- 句型：例句（重組＋開口說＋看中文選句子）、加練重組、中翻英打字 ----
    D.patterns.forEach(p => {
      const why = `句型：${p.pattern}（${p.zh}）`;
      p.ex.forEach((e, j) => {
        sentenceQs('patterns', p.id, `p:${p.id}:${j}`, e, why);
        add({ id: `p:${p.id}:${j}:choose`, module: 'patterns', topic: p.id, type: 'pattern-choose', title: e.en }, () => ({ prompt: e.zh, sub: '選出意思對的英文句子', options: choice(e.en, [p.ex.filter(x => x !== e).map(x => x.en), (p.extra || []).map(x => x.en)]), answer: e.en, speakText: e.en, why }));
      });
      (p.extra || []).forEach((e, k) => {
        add({ id: `p:${p.id}:x${k}:reorder`, module: 'patterns', topic: p.id, type: 'reorder', title: e.en }, () => ({ prompt: e.zh, sub: '把字卡排成正確的英文句子', input: 'chips', options: chips(e.en), answer: e.en, speakText: e.en, why }));
        typedQ('patterns', p.id, `p:${p.id}:x${k}:type`, e, why, true); // 加練句的中翻英打字（只在題組最後 5 題用）
      });
      (p.typed || []).forEach((t, k) => typedQ('patterns', p.id, `p:${p.id}:t${k}`, t, why));
    });

    // ---- 課本單元專屬題（2026-10-18）：每個單元在 data/textbook.js 給「句子 sents」和「問答 replies」，題型都從這兩樣組出來；
    // module 'textbook'、setOnly（一般練習不出）。題號＝內容：tb:<單元>:<題型>:<句子 key>，錯題庫可以原題重做。
    // sents：{key, g(同組才互當聽力干擾), en, zh, alts, why, ask:{prompt, hint}, blanks:[{fam, w, opts, cue, hint, alts, why}]}
    //   → 每句：重組 ro、🎤 sp、中翻英 zh、聽力 li（選意思對的中文）、看提示造句 ask（有 ask 才出）、每個空格：選 <fam>／打 <fam>:type
    // replies：{key, card(同一輪不重複用), q, cue(⭕ 有／圖示提示), en, alts, wrong(3 個錯的), kind, why} → 選回答 ans、打回答 anst
    this.tbq = {}; this.tbBlank = {};
    D.textbook.forEach(u => {
      const F = this.tbq[u.id] = {}, BF = this.tbBlank[u.id] = [], base = `tb:${u.id}`, topic = u.id;
      const reg = (fam, id, type, title, card, make, extra) => { add(Object.assign({ id, module: 'textbook', topic, type, title, setOnly: true, card }, extra || {}), make); (F[fam] = F[fam] || []).push(id); };
      const sents = u.sents || [], byG = {};
      sents.forEach(x => { (byG[x.g || ''] = byG[x.g || ''] || []).push(x); });
      sents.forEach(x => {
        const why = x.why || u.why || '', alts = x.alts || [], k = x.key;
        (x.blanks || []).forEach(bl => {
          // 縮寫（What's 的 What）：整字找不到才放寬成後面可以接 '（只影響原本挖不出空格的句子）
          const re0 = new RegExp("(^|[^A-Za-z'])" + escRe(bl.w) + "(?![A-Za-z'])"), re = re0.test(x.en) ? re0 : new RegExp("(^|[^A-Za-z'])" + escRe(bl.w) + "(?![A-Za-z])"), prompt = x.en.replace(re, (m, pre) => pre + '___');
          const cue = bl.cue ? `（${bl.cue}）` : '', bw = bl.why || why;
          if (!BF.includes(bl.fam)) BF.push(bl.fam);
          reg(bl.fam, `${base}:${bl.fam}:${k}`, 'tb-fill', x.en, k, () => ({ prompt, sub: cue + '選出空格裡的字', options: shuffle(bl.opts), answer: bl.w, speakText: x.en, why: bw }));
          reg(bl.fam + 'T', `${base}:${bl.fam}:${k}:type`, 'tb-fill-type', x.en, k, () => { const cs = bl.opts.some(o => o !== bl.w && caseOnly(bl.w, bl.alts, o)); return { prompt, sub: cue + (bl.hint ? `打出空格裡的字（提示：${bl.hint}）` : '打出空格裡的字') + (cs ? CASE_SUB : ''), input: 'type', options: null, cs, answer: bl.w, alts: (bl.alts || []).slice(), speakText: x.en, why: bw }; });
        });
        // x.v（國一，規格 §9-2 選配）：有寫就只出列在裡面的 'sp'／'ask'（例：電話號碼句 v:[] 關掉 🎤）；G7.count 也要照這條算（EN1）
        const vOn = f => !x.v || x.v.includes(f);
        if (x.ask && vOn('ask')) reg('ask', `${base}:ask:${k}`, 'tb-ask-type', x.en, k, () => ({ prompt: x.ask.prompt, sub: `${x.ask.hint ? `提示：${x.ask.hint}　` : ''}用鍵盤打出${/\?$/.test(x.en) ? '問句' : '句子'}`, input: 'type', options: null, answer: x.en, alts: alts.slice(), speakText: x.en, why }));
        reg('ro', `${base}:ro:${k}`, 'reorder', x.en, k, () => ({ prompt: x.zh, sub: '把字卡排成正確的英文句子', input: 'chips', options: chips(x.en), answer: x.en, speakText: x.en, why }));
        if (vOn('sp')) reg('sp', `${base}:sp:${k}`, 'speak', x.en, k, () => ({ prompt: x.en, en: true, sub: x.zh, input: 'mic', play: true, options: null, answer: x.en, alts: alts.slice(), speakMode: 'sentence', speakText: x.en, why }));
        reg('zh', `${base}:zh:${k}`, 'zh2en-type', x.en, k, () => ({ prompt: x.zh, sub: `${x.zhHint ? `提示：${x.zhHint}　` : ''}用鍵盤打出整句英文`, input: 'type', options: null, answer: x.en, alts: alts.slice(), speakText: x.en, why }));
        // 聽力：聽英文，選意思對的中文（干擾＝同一組的其他句子，中文不一樣的才算）
        reg('li', `${base}:li:${k}`, 'tb-listen', x.en, k, () => {
          const pool = byG[x.g || ''].length > 3 ? byG[x.g || ''] : sents, zs = [];
          shuffle(pool).forEach(y => { if (zs.length < 3 && y.zh !== x.zh && !zs.includes(y.zh)) zs.push(y.zh); });
          return { prompt: '聽聽看，選出意思對的中文', options: shuffle([x.zh].concat(zs)), answer: x.zh, speakText: x.en, auto: true, play: true, why: `${x.en}＝${x.zh}` };
        });
      });
      // 回答問句（看 cue：⭕ 有／❌ 沒有、圖示）：選擇＋打字
      (u.replies || []).forEach(r => {
        const why = r.why || u.why || '', alts = r.alts || [], cs = (r.wrong || []).some(w => caseOnly(r.en, alts, w));
        reg('ans', `${base}:ans:${r.key}`, 'tb-answer', `${r.q} → ${r.en}`, r.card || r.key, () => ({ prompt: r.q, en: true, play: true, sub: `（${r.cue}）選出正確的回答`, options: shuffle([r.en].concat(r.wrong)), answer: r.en, speakText: r.q, why }), { kind: r.kind });
        // 五六年級：不是 Yes／No 的要寫整句、No 後面還要再寫一句，說明先講清楚（2026-12-13）
        const how = !/^hanlin-/.test(u.id) ? '打出回答' : /^No,.*\. \S/.test(r.en) ? '寫兩句：先回答，再寫出正確的答案' : /^(Yes|No)\b/.test(r.en) ? '打出回答' : '用完整的句子回答';
        reg('anst', `${base}:anst:${r.key}`, 'tb-answer-type', `${r.q} → ${r.en}`, r.card || r.key, () => ({ prompt: r.q, en: true, play: true, sub: `（${r.cue}）${how}${cs ? CASE_SUB : ''}`, input: 'type', options: null, cs, answer: r.en, alts: alts.slice(), speakText: r.q, why }), { kind: r.kind });
      });
      // ✍️ 完整句子書寫（2026-12-13，五上～六下；資料 u.write）：fix 改錯重寫、ans 看問題寫完整答句、zh 看中文寫整句；只在課本單元頁的書寫卡（tbWrite）和錯題庫出
      (u.write || []).forEach(x => reg('wr', `${base}:wr:${x.key}`, 'tb-write', x.en, null, () => {
        const n = x.t === 'fix' ? this.check({ type: 'tb-write', answer: x.en, alts: x.alts }, x.q).errs.length : 0;
        return { prompt: x.t === 'zh' ? x.zh : x.q, en: x.t !== 'zh', play: x.t === 'ans', input: 'type', options: null, answer: x.en, alts: (x.alts || []).slice(), speakText: x.t === 'ans' ? x.q : x.en, kind: x.t, why: '',
          sub: x.t === 'fix' ? `意思：${x.zh}　有 ${n} 個地方要改，把整句重新寫對` : x.t === 'ans' ? `（${x.cue}）${/^No,.*\. /.test(x.en) ? '寫兩句：先寫 No 的完整回答，再寫正確的答案' : '寫出完整的回答'}` : '寫出整句英文' };
      }));
      // 情境對話：每句重組／🎤／中翻英打字；情境選擇題
      ((u.dialog && u.dialog.lines) || []).forEach((l, i) => {
        const why = `情境對話：${l.en}（${l.zh}）`;
        reg('dlro', `${base}:dl:${i}:reorder`, 'reorder', l.en, null, () => ({ prompt: l.zh, sub: '把字卡排成正確的英文句子', input: 'chips', options: chips(l.en), answer: l.en, speakText: l.en, why }));
        reg('dlsp', `${base}:dl:${i}:speak`, 'speak', l.en, null, () => ({ prompt: l.en, en: true, sub: l.zh, input: 'mic', play: true, options: null, answer: l.en, alts: (l.alts || []).slice(), speakMode: 'sentence', speakText: l.en, why }));
        reg('dlty', `${base}:dl:${i}:type`, 'zh2en-type', l.en, null, () => ({ prompt: l.zh, sub: '用鍵盤打出整句英文', input: 'type', options: null, answer: l.en, alts: (l.alts || []).slice(), speakText: l.en, why }));
      });
      // 🎤 口語對話考試（data/oral.js 掛在 u.oral，兩課共用一份；每題只註冊在自己那課 o.tb）：考官的話 TTS 唸、畫面只給中文提示，
      // keys 都說到就對、開放欄 ___ 不判；setOnly，只在口語考試（tbOral）和錯題庫出
      ((u.oral && u.oral.qs) || []).filter(o => o.tb === u.id).forEach(o => reg('oral', `${base}:oral:${o.n}`, 'speak', `${o.q} → ${o.a[0]}`, null, () => ({
        prompt: o.zh || '聽考官說的英文，用英文回答', sub: o.zh ? '照提示，用英文回答考官' : '', input: 'mic', play: true, auto: true, options: null, oral: true,
        answer: o.a[0], alts: o.a.slice(1), speakMode: 'keys', keys: o.k.slice(), speakText: o.q, why: `要說到：${(o.kz || o.k).join('、')}（___ 可以自由說）` }), { lv: o.lv, n: o.n }));
      ((u.dialog && u.dialog.choose) || []).forEach(c => reg('dc', `${base}:dc:${c.id}`, 'tb-answer', `${c.prompt} → ${c.answer}`, null, () => ({ prompt: c.prompt, en: /[a-z]/i.test(c.prompt), play: /[a-z]/i.test(c.prompt), sub: c.sub, options: shuffle(c.options), answer: c.answer, speakText: /[a-z]/i.test(c.answer) ? c.answer : c.prompt, why: c.why || '' })));
      // 國一（G7_ENGLISH_SPEC §7、§8-1、§9-2；資料格式 data/TEXTBOOK_G7_FORMAT.md）：五年級單元沒有這些欄位就跳過。
      // parts＝要念的句子＋說話的人（M／F，app.js 交給 gept-tts.js 男女聲）；同一組／同一篇 card 相同（同一輪先不重複用同一段）
      const LS = u.listen || {};
      (LS.pic || []).forEach(p => {
        const pic = x => x.e + (x.t ? ' ' + x.t : '');
        reg('pic', `${base}:pic:${p.n}`, 'tb-pic', p.say, 'pic:' + p.n, () => ({ prompt: '聽聽看，選出對的圖', sub: '聽一句英文，選出跟它一樣的圖', options: shuffle(p.pics.map(pic)), answer: pic(p.pics[p.a]), speakText: p.say, parts: [{ t: p.say, spk: p.spk || 'N' }], script: [[p.spk || 'N', p.say]], auto: true, play: true, big: true, why: `聽到的是：${p.say}` }));
      });
      (LS.talk || []).forEach(t => {
        const lines = t.lines || [[t.spk || 'N', t.say]];
        (t.qs || []).forEach((x, k) => reg('talk', `${base}:talk:${t.n}q${k + 1}`, 'tb-talk', x.q, 'talk:' + t.n, () => ({ prompt: x.q, en: true, sub: '聽對話，選出正確的答案', options: shuffle(x.opts), answer: x.opts[x.a], speakText: x.q, parts: lines.map(l => ({ t: l[1], spk: l[0] })), script: lines, auto: true, play: true, why: x.why || '' })));
      });
      (u.read || []).forEach(r => (r.qs || []).forEach((x, k) => reg('rd', `${base}:rd:${r.n}q${k + 1}`, 'tb-read', x.q, 'rd:' + r.n, () => ({ prompt: x.q, en: true, sub: '讀短文，選出正確的答案', options: shuffle(x.opts), answer: x.opts[x.a], speakText: x.q, passage: { title: r.title || '', body: r.body, ev: x.ev }, why: x.why || '' }))));
      // -ed 念法分類（規格 §6-3 g7b-u6）：u.ed＝[{key, w:'played', a:'/d/', why}]；EN1 補模板＋把 ed 算進 G7.count
      (u.ed || []).forEach(x => reg('ed', `${base}:ed:${x.key}`, 'tb-ed', x.w, 'ed:' + x.key, () => ({ prompt: x.w, en: true, sub: '-ed 念哪一個音？', options: ['/t/', '/d/', '/ɪd/'], answer: x.a, speakText: x.w, play: true, auto: true, why: x.why || '' })));
    });

    // ---- 每個學習項目的固定題組（全部答對過才能按「學會了」）----
    // 題號只增不改：舊題的 id 意思不變，已答對的紀錄照算；文法／句型改成「10 題非打字＋5 題打字」時，
    // 換進來的打字題是新 id（要再答對一次），換出去的舊題仍在題庫裡、只是不算進這一組。
    this.sets = {};
    const keep = ids => ids.filter(id => this.byId[id]);
    // 單字（2026-10-09 起）：聽音選字 → 看中文選英文 → 填空拼字（約 1/3）→ 填空拼字（約 1/2）→ 看中文打字；順序固定不洗牌。
    // listen／zh2en／type 沿用舊 id（舊進度照算）；en2zh、spell 退出題組但留在題庫；只有 1 個字母的字（a、I）沒有填空，這組 3 題
    // 2026-10-25：打字最後加「例句中翻英」（:extype，新 id）；沒有填空的字（a、I）補聽寫拼字，打字湊滿 3 題
    const wTyped = k => (this.byId[`w:${k}:gap1`] ? [`w:${k}:gap1`, `w:${k}:gap2`] : [`w:${k}:spell`]).concat([`w:${k}:type`, `w:${k}:extype`]);
    D.words.forEach(w => { const k = wordKey(w); this.sets[wordItemId(w)] = keep([`w:${k}:listen`, `w:${k}:zh2en`].concat(wTyped(k))); });
    // 片語（2026-10-23 起）：選擇 4 題 → 打字 3 題（中翻英打字 → 例句填空打字 → 聽寫片語）；舊 5 題 id 不變，新加的 2 題要再答對一次
    D.phrases.forEach(ph => { this.sets[phraseItemId(ph)] = keep(['listen', 'zh2en', 'en2zh', 'fill', 'type', 'filltype', 'dict', 'extype'].map(t => `ph:${ph.id}:${t}`)); }); // 2026-10-25 加例句中翻英 extype
    // 字根（2026-10-23 起打字至少 3 題）：意思 → 組單字 → 字根拼字（打字）→ 補的換藏法打字（:type2，新 id 要再答對一次；舊進度、學會紀錄不動）
    D.roots.forEach(r => { this.sets[rootItemId(r)] = keep([`r:${rootKey(r)}:meaning`].concat(r.words.map(x => `r:${rwKey(r, x)}:word`), r.words.map(x => `r:${rwKey(r, x)}:type`), r.words.map(x => `r:${rwKey(r, x)}:type2`), [`r:${rootKey(r)}:zh1`, `r:${rootKey(r)}:zh2`])); }); // 2026-10-25 加中翻英 2 題
    // 文法：打字題＝原有的中翻英打字 → 不夠 5 題時把填空題換成「打出空格裡的字」（從最後一題填空往前換）→ 還不夠才換改錯句（打字）
    D.grammar.forEach(g => {
      const typed = (g.typed || []).map((t, k) => `g:${g.id}:t${k}`);
      const fills = g.q.map((q, i) => (q.type === 'fill' ? i : -1)).filter(i => i >= 0), fixes = g.q.map((q, i) => (q.type === 'fill' ? -1 : i)).filter(i => i >= 0);
      const conv = new Set(fills.slice().reverse().concat(fixes.slice().reverse()).slice(0, Math.max(0, SET_TYPED - typed.length)));
      const choiceIds = g.q.map((q, i) => i).filter(i => !conv.has(i)).map(i => `g:${g.id}:${i}`);
      const typedIds = typed.concat([...conv].sort((a, b) => a - b).map(i => `g:${g.id}:${i}:type`));
      this.sets[grammarItemId(g)] = composeSet(keep(choiceIds), keep(typedIds));
    });
    // 句型：非打字＝例句重組＋看中文選句子（不夠 10 題再用加練句重組）；打字＝原有的中翻英打字 → 加練句打字 → 例句打字
    D.patterns.forEach(p => {
      const choiceIds = p.ex.map((e, j) => `p:${p.id}:${j}:reorder`).concat(p.ex.map((e, j) => `p:${p.id}:${j}:choose`));
      const extraType = (p.extra || []).map((e, k) => `p:${p.id}:x${k}:type`);
      let typedIds = (p.typed || []).map((t, k) => `p:${p.id}:t${k}`).concat(extraType);
      if (typedIds.length < SET_TYPED) p.ex.forEach((e, j) => { const id = `p:${p.id}:${j}:type`; if (!this.byId[id]) typedQ('patterns', p.id, id, e, `句型：${p.pattern}（${p.zh}）`, true); typedIds.push(id); });
      const extraChoice = choiceIds.length < SET_CHOICE ? (p.extra || []).map((e, k) => `p:${p.id}:x${k}:reorder`) : [];
      this.sets[patternItemId(p)] = composeSet(keep(choiceIds.concat(extraChoice)), keep(typedIds));
    });

    // ---- 練習這組的題組（2026-10-09 起一律含口說；見 drillIds／itemSet）----
    // 單字：選 → 選 → 🎤 → 填空 → 填空 → 打字（6 題）；片語：選 4 → 🎤 → 打字 3（8 題）；
    // 文法、句型：前 10 題非打字裡，從後面換 2 題成 🎤（不同句子），後 5 題打字不變；字根不加
    this.speakSets = {};
    const swap2 = (set, toSpeak) => {
      const out = set.slice(); let n = 0;
      for (let k = out.length - 1; k >= 0 && n < 2; k--) {
        const m = this.byId[out[k]]; if (!m || isTyped(m)) continue;
        const sid = toSpeak(out[k]); if (sid && this.byId[sid] && !out.includes(sid)) { out[k] = sid; n++; }
      }
      return out;
    };
    D.words.forEach(w => { const k = wordKey(w); this.speakSets[wordItemId(w)] = keep([`w:${k}:listen`, `w:${k}:zh2en`, `w:${k}:speak`].concat(wTyped(k))); });
    D.phrases.forEach(ph => { this.speakSets[phraseItemId(ph)] = keep(['listen', 'zh2en', 'en2zh', 'fill', 'speak', 'type', 'filltype', 'dict', 'extype'].map(t => `ph:${ph.id}:${t}`)); });
    D.grammar.forEach(g => { this.speakSets[grammarItemId(g)] = swap2(this.sets[grammarItemId(g)], id => (/^g:[^:]+:\d+$/.test(id) ? id + ':speak' : null)); });
    D.patterns.forEach(p => { this.speakSets[patternItemId(p)] = swap2(this.sets[patternItemId(p)], id => { const m = /^(p:[^:]+:\d+):(choose|reorder)$/.exec(id); return m ? m[1] + ':speak' : null; }); });
    this.speakOn = false;          // app 依「裝置支援語音辨識」設定：支援 → 口說題算進解鎖條件
    this.speakWaive = new Set();   // 這次「先跳過」的口說題（不支援／裝置有狀況）：不算進解鎖、這回合不重出；重新整理就清掉
    this.old = new Set();          // 2026-11-21：已經答對過 2 次的題（app.js 從 ke_log＋agg 算）；抽題時排在新題後面，新題不夠才出

    function typedQ(module, topic, id, t, why, setOnly) {
      add({ id, module, topic, type: TYPED, title: t.en, setOnly: !!setOnly }, () => ({ prompt: t.zh, sub: `${t.hint ? `提示：${t.hint}　` : ''}用鍵盤打出整句英文`, input: 'type', options: null, answer: t.en, alts: t.alts || [], speakText: t.en, why }));
    }
  }

  Engine.prototype = {
    get(id) { const m = this.byId[id]; return m ? m.make() : null; },
    // 學過 2 次的題排到後面（各自順序不變）；xs＝題號或 meta 陣列
    newFirst(xs) { const old = this.old, isOld = x => !!(old && old.has(typeof x === 'string' ? x : x && x.id)); return xs.filter(x => !isOld(x)).concat(xs.filter(isOld)); },
    // this.old＝不算每日題數的舊題（2026-11-26 Yoda：已學會的都不計入）：答對過 2 次（okN＝KidsDaily okCounts 的 Map）∪ 按過「學會了」（learned＝ke_learned）的項目的每一題。app.js、遊戲共用
    markOld(okN, learned) {
      const L = learned || {}, it = this._itm || (this._itm = new Map());
      this.old = new Set([...(okN || [])].filter(x => x[1] >= 2).map(x => x[0]));
      if (Object.keys(L).some(k => L[k] && L[k].at)) this.meta.forEach(m => { if (!it.has(m.id)) it.set(m.id, this.itemOfQ(m.id)); const r = L[it.get(m.id)]; if (r && r.at) this.old.add(m.id); });
      return this.old;
    },
    // ---- 課本單元（2026-10-18）----
    tbUnit(unitId) { return this.D.textbook.find(u => u.id === unitId) || null; },
    // 本課的單字／片語／句型／文法：照各資料檔的 tb 標記（同一個字不重複新增，id 不變）
    tbItems(unitId) {
      const has = x => (x.tb || []).includes(unitId), D = this.D, ug = (this.tbUnit(unitId) || {}).grammar || [];
      // 文法另外認單元的 grammar 連結（國一、國二單元連到前面年級學過的主題＝複習；2026-12-04 年級島）
      return { words: D.words.filter(has), phrases: D.phrases.filter(has), patterns: D.patterns.filter(has), grammar: D.grammar.filter(g => has(g) || ug.includes(g.id)) };
    },
    // 從某幾類專屬題隨機挑 n 題（前一類不夠再用下一類）；同一輪裡同一個 card（同一句）不重複，重組和中翻英不會剛好是同一句、互相洩答案
    tbPick(unitId, fams, n, used, f, strictOnly) {
      // 句子少的單元（例如星期只有 15 句）同一句全用過了：第二輪只要求「同一題不重複」（strictOnly＝不要第二輪）
      const out = [], F = this.tbq[unitId] || {};
      for (const strict of strictOnly ? [true] : [true, false]) {
        for (const fam of [].concat(fams)) {
          for (const id of this.newFirst(shuffle(F[fam] || []))) {
            if (out.length >= n) return out;
            if ((f && !f(id)) || used.has('#' + id)) continue;
            const c = this.byId[id].card;
            if (strict && c != null && used.has(c)) continue;
            if (c != null) used.add(c);
            used.add('#' + id); out.push(id);
          }
        }
      }
      return out;
    },
    // 空格題：各種空格輪流挑（Do／Does、on、be 動詞…不會全是同一種）；typed＝打字版
    tbBlanks(unitId, n, used, typed) {
      const fams = shuffle(this.tbBlank[unitId] || []), out = [];
      // 2026-11-01：先輪流在每個家族找「這一輪還沒用過的句子」；某個家族的句子都用過了就換別的家族（以前會直接重複同一句），全部都沒有才放寬
      for (const strictOnly of [true, false]) for (let round = 0; out.length < n && round < n; round++) fams.forEach(fm => { if (out.length < n) out.push(...this.tbPick(unitId, fm + (typed ? 'T' : ''), 1, used, null, strictOnly)); });
      return out;
    },
    // ✍️ 完整句子書寫一輪 9 題：改錯 3 → 看問題回答 3 → 看中文寫 3（還沒寫對 2 次的先出）；沒有資料的單元回傳 []
    tbWrite(unitId) {
      const ids = this.newFirst(shuffle((this.tbq[unitId] || {}).wr || [])).map(id => this.get(id)), used = new Set(), key = q => writeTokens(q.answer).map(t => t.low || '').join(' ');
      // 同一輪不出答案一樣的題；不夠 3 題才放寬
      return ['fix', 'ans', 'zh'].flatMap(t => { const all = ids.filter(q => q.kind === t), pick = []; all.forEach(q => { const k = key(q); if (pick.length < 3 && !used.has(k)) { used.add(k); pick.push(q); } }); return pick.concat(all.filter(q => !pick.includes(q))).slice(0, 3); });
    },
    // ✏️ 專屬題一輪（練習）：聽力 1、選空格 2、選回答 1、重組 2、情境 1（沒有就再一題重組）、🎤 1（裝置支援才出）、打空格 1、打回答 1、造問句 1（沒有就選回答）、中翻英 2
    // （2026-10-25：原本「選回答 2＋造句或中翻英 2」改成這樣，打字 ≥ 3、中翻英 ≥ 2，總題數不變）
    // 順序：選擇類洗牌 → 🎤 → 打字（同「練習這組」）；回傳題目物件
    tbPractice(unitId, o) {
      const used = new Set(), P = (fams, n, f) => this.tbPick(unitId, fams, n, used, f), ed = P('ed', 1);   // 國一：聽力 1 換 pic 或 talk（隨機輪流，沒有就照舊句子聽力）；有 -ed 題的單元換掉 1 題選空格
      const ids = [].concat(P(shuffle(['pic', 'talk']).concat('li'), 1), ed, this.tbBlanks(unitId, 2 - ed.length, used), P('ans', 1), P('ro', 2), P(['dc', 'ro'], 1), o && o.speak ? P('sp', 1) : [], this.tbBlanks(unitId, 1, used, true), P('anst', 1), P(['ask', 'ans'], 1), P(['zh', 'dlty'], 2));
      return drillOrder(ids.map(id => this.get(id)).filter(Boolean));
    },
    // 📝 考試：20 題（每題 5 分），照段考順序分六大題，每次隨機組合；不出 🎤
    // 聽力 4（單字聽音選字 2＋句子聽力 2）、選擇 5（選空格 3、選回答 1、情境或選回答 1）、填空 3（打空格 2、單字填空拼字 1）、
    // 重組 3（句子 2、對話或句子 1）、中翻英 3（單字 1＋句子 2）、回答問句 2（打字，兩題的 kind 不同：⭕／❌…）
    tbExam(unitId) {
      const used = new Set(), P = (fams, n, f) => this.tbPick(unitId, fams, n, used, f);
      const wk = shuffle(this.tbItems(unitId).words.map(wordKey)), W = (t, n) => wk.splice(0, n).map(k => `w:${k}:${t}`);
      const a1 = P('anst', 1), k1 = a1.length ? this.byId[a1[0]].kind : null, a2 = P('anst', 1, id => this.byId[id].kind !== k1);
      const F = this.tbq[unitId] || {}, g7 = !!(F.pic || F.talk);   // 國一：聽力 4 裡 2 題改 pic／talk（規格 §9-3），而且考試每題播 2 次、不能重播
      const secs = [['一、聽力', g7 ? W('listen', 1).concat(P(['pic', 'li'], 1), P(['talk', 'li'], 1), P('li', 1)) : W('listen', 2).concat(P('li', 2))], ['二、選擇', this.tbBlanks(unitId, 3, used).concat(P('ans', 1), P(['dc', 'ans'], 1))],
        ['三、填空', this.tbBlanks(unitId, 2, used, true).concat(W('gap1', 1))], ['四、重組', P('ro', 2).concat(P(['dlro', 'ro'], 1))],
        ['五、中翻英', W('type', 1).concat(P('zh', 2))], ['六、回答問句', a1.concat(a2.length ? a2 : P('anst', 1))]];
      return this.tbPaper(secs, 5, g7);
    },
    // 組卷：每大題內洗牌；不給提示：聽力（第一大題）以外的題不放 🔊（填空拼字、打字題的發音等於提示）。
    // hear＝國一聽力模式（app.js：自動播 2 次、中間停 2 秒、不能重播）；基本問答 ans 題目文字藏起來只播音（同一個 id，不加題）
    tbPaper(secs, pts, hear) {
      const hide = { prompt: '🎧 聽問句，選出最適當的回應', en: false, sub: '題目只播聲音' };
      return secs.flatMap(([sec, ids], i) => shuffle(ids).map(id => this.get(id)).filter(Boolean).map(q => Object.assign(q, { sec, pts },
        i ? { play: false, auto: false } : hear ? Object.assign({ hear: true, play: true, auto: true }, /:ans:/.test(q.id) ? hide : {}) : {})));
    },
    // 🏁 會考風格小考 25 題（國一，規格 §9-3）：聽力 9（pic 2、ans 藏文字 4、talk 3）＋閱讀 16（空格選擇 8、單字題 3、rd 題組 5）；全選擇、每題 4 分；
    // 不夠的家族往後補（pic／talk → 句子聽力，單字 → 空格，rd → 情境選擇）；不記單元完成（app.js）
    // tbSeq：前一個家族先用完（同一組／同一篇可以出第 2 題）才換下一個家族（tbPick 的多家族會在第一輪就跳去下一家族）
    tbSeq(unitId, fams, n, used) { const out = []; [].concat(fams).forEach(f => { if (out.length < n) out.push(...this.tbPick(unitId, f, n - out.length, used)); }); return out; },
    tbKaokao(unitId) {
      const used = new Set(), P = (fams, n) => this.tbSeq(unitId, fams, n, used);
      const wd = shuffle(this.tbItems(unitId).words.map(k => `w:${wordKey(k)}:zh2en`)).filter(id => this.byId[id]).slice(0, 3);
      return this.tbPaper([['一、聽力', [].concat(P(['pic', 'li'], 2), P('ans', 4), P(['talk', 'li'], 3))],
        ['二、閱讀', [].concat(this.tbBlanks(unitId, 8 + 3 - wd.length, used), wd, P(['rd', 'dc'], 5))]], 4, true);
    },
    // 📝 段考模擬 30 題（國一，規格 §9-3；範圍＝data/textbook-g7.js 的 G7.MOCKS 一筆 {id, book, units}，'*'＝全冊）：
    // 題型比照會考小考（聽力 10、閱讀 18）＋打字中翻英 2；每題輪流從範圍單元抽（'*' 時列出的單元比重加倍）；同一份每次重抽
    tbMock(M) {
      if (!M || !M.units) return [];
      const book = this.D.textbook.filter(u => u.book === M.book).map(u => u.id);
      const us = shuffle(M.units.flatMap(x => (x === '*' ? book : [x])).filter(id => this.tbq[id]));
      if (!us.length) return [];
      const U = {}, usedOf = u => U[u] || (U[u] = new Set());
      let rr = 0;
      const take = (n, f) => { const out = []; for (let i = 0; i < n; i++) for (let j = 0; j < us.length; j++) { const u = us[rr++ % us.length], r = f(u, usedOf(u)); if (r.length) { out.push(...r); break; } } return out; };
      const P = fams => (u, used) => this.tbSeq(u, fams, 1, used);
      const word = (u, used) => { const id = shuffle(this.tbItems(u).words.map(w => `w:${wordKey(w)}:zh2en`)).find(x => this.byId[x] && !used.has('#' + x)); if (id) used.add('#' + id); return id ? [id] : []; };
      return this.tbPaper([['一、聽力', [].concat(take(2, P(['pic', 'li'])), take(4, P(['ans'])), take(4, P(['talk', 'li'])))],
        ['二、閱讀', [].concat(take(9, (u, used) => this.tbBlanks(u, 1, used)), take(3, (u, used) => { const w = word(u, used); return w.length ? w : this.tbBlanks(u, 1, used); }), take(6, P(['rd', 'dc'])))],
        ['三、中翻英', take(2, P(['zh', 'dlty']))]], 100 / 30, true);
    },
    // 🎤 口語對話考試：從整份題庫（兩課共用）照難度抽 pick（難度 1 八題、2 八題、3 四題），由易到難、同難度照題號；每題 5 分。
    // 純口語：不套打字保底（那條規則是書寫練習用的）
    tbOral(unitId) {
      const u = this.tbUnit(unitId), bank = u && u.oral; if (!bank) return [];
      const L = { 1: '難度 1・簡短問答', 2: '難度 2・照提示回答', 3: '難度 3・小對話' };
      const oid = o => `tb:${o.tb}:oral:${o.n}`, old = o => this.old && this.old.has(oid(o));
      return [1, 2, 3].flatMap(lv => shuffle(bank.qs.filter(o => o.lv === lv)).sort((a, b) => old(a) - old(b)).slice(0, bank.pick[lv]).sort((a, b) => a.n - b.n)
        .map(o => Object.assign(this.get(`tb:${o.tb}:oral:${o.n}`), { sec: L[lv], pts: 5 })));
    },
    // ---- 打字保底（2026-10-25）：題號 → 學習項目；項目 → 打字題（zh＝中翻英打字、typed＝其他打字）----
    itemOfQ(id) {
      const m = /^(w|ph|r|g|p|tb):([^:]+):/.exec(id || ''); if (!m) return null;
      if (m[1] === 'r') { const r = this.D.roots.find(x => rootKey(x) === m[2] || x.words.some(y => rwKey(x, y) === m[2])); return r ? rootItemId(r) : null; }
      return { w: 'word:', ph: 'phrase:', g: 'grammar:', p: 'pattern:', tb: 'tb:' }[m[1]] + m[2];
    },
    typedPool(itemId) {
      const [kind, key] = [itemId.slice(0, itemId.indexOf(':')), itemId.slice(itemId.indexOf(':') + 1)], D = this.D, has = a => a.filter(id => this.byId[id]);
      let zh = [], typed = [];
      if (kind === 'word') zh = [`w:${key}:type`, `w:${key}:extype`], typed = ['spell', 'gap1', 'gap2'].map(t => `w:${key}:${t}`);
      else if (kind === 'phrase') zh = [`ph:${key}:type`, `ph:${key}:extype`], typed = [`ph:${key}:filltype`, `ph:${key}:dict`];
      else if (kind === 'root') { const r = D.roots.find(x => rootKey(x) === key); if (r) zh = [`r:${key}:zh1`, `r:${key}:zh2`], typed = r.words.flatMap(x => [`r:${rwKey(r, x)}:type`, `r:${rwKey(r, x)}:type2`]); }
      else if (kind === 'grammar') { const g = D.grammar.find(x => x.id === key); if (g) zh = (g.typed || []).map((t, k) => `g:${key}:t${k}`), typed = g.q.map((q, i) => `g:${key}:${i}:type`); }
      else if (kind === 'pattern') { const p = D.patterns.find(x => x.id === key); if (p) zh = (p.typed || []).map((t, k) => `p:${key}:t${k}`).concat((p.extra || []).map((e, k) => `p:${key}:x${k}:type`), p.ex.map((e, j) => `p:${key}:${j}:type`)); }
      else if (kind === 'tb') { const F = this.tbq[key] || {}; zh = (F.zh || []).concat(F.dlty || []); typed = Object.keys(F).filter(f => /T$/.test(f) || f === 'anst' || f === 'ask').flatMap(f => F[f]); }
      return { zh: has(zh), typed: has(typed) };
    },
    // 一般練習回合的打字保底：至少 3 題打字、其中至少 2 題中翻英（一回不到 3 題就盡量全用打字／中翻英），打字排最後；
    // 不夠就從後面換掉選擇題（再不夠換掉非中翻英的打字題），換上「同一批題目的項目」的打字題，總題數不變；
    // keep(q) 為真的題（錯題、練答錯的題、說說看回合的口說題）不換，沒得換就追加在後面（總題數因此變多）
    withTyped(qs, keep) {
      const out = qs.slice(), has = new Set(out.map(q => q.id)), isZ = q => q.type === TYPED, free = q => !(keep && keep(q));
      const n = out.every(free) ? out.length : 3, needT = Math.min(3, n), needZ = Math.min(2, n); // 有保留題＝可以追加 → 一律補到 3／2
      const swap = wantZ => {
        let vi = -1;
        for (let i = out.length - 1; i >= 0 && vi < 0; i--) if (!isTyped(out[i]) && free(out[i])) vi = i;
        for (let i = out.length - 1; wantZ && i >= 0 && vi < 0; i--) if (!isZ(out[i]) && free(out[i])) vi = i;
        const items = [...new Set((vi < 0 ? [] : [out[vi]]).concat(out.slice().reverse()).map(q => this.itemOfQ(q.id)).filter(Boolean))], vm = vi < 0 ? null : this.byId[out[vi].id], vc = vm && vm.card;
        for (const it of items) {
          const pool = this.typedPool(it), cs = this.newFirst(shuffle(pool.zh)).concat(wantZ ? [] : this.newFirst(shuffle(pool.typed))).filter(x => !has.has(x)); // 中翻英優先；學過 2 次的排後面
          const id = (vc != null && cs.find(x => this.byId[x].card === vc)) || cs[0]; // 課本題：先挑同一句的打字題
          if (id) { has.add(id); if (vi < 0) out.push(this.get(id)); else out[vi] = this.get(id); return true; }
        }
        return false;
      };
      while (out.filter(isZ).length < needZ && swap(true));
      while (out.filter(isTyped).length < needT && swap(false));
      return [0, 1, 2, 3].flatMap(r => out.filter(q => typedRank(q) === r));
    },
    // 一般練習一回（練習設定、各頁 🎯、錯題庫、結果頁再練、說說看）：照舊抽題再做打字保底（2026-10-25）
    // 錯題庫的錯題、「練答錯的題目」的題、說說看回合的口說題不換掉，打字不足的部分追加到最後
    round(cfg) {
      cfg = cfg || {};
      let ids = cfg.ids && this.newFirst(shuffle(cfg.ids));
      // oneWord（單字卡 🎯／🎤）：跟 buildQuiz 一樣一回一個字最多一題（新題優先）；字不夠就少出幾題，不補重複的字
      if (ids && cfg.oneWord) { const seen = new Set(); ids = ids.filter(id => { const k = wordOfQ(this.byId[id]); if (k && seen.has(k)) return false; if (k) seen.add(k); return true; }); }
      const qs = ids ? shuffle(ids.slice(0, cfg.count || 30)).map(id => this.get(id)).filter(Boolean) : this.buildQuiz(cfg);
      const all = cfg.ids && (cfg.mode === 'mistakes' || cfg.mode === 'redo'), ms = new Set(cfg.mistakes || []);
      return this.withTyped(qs, q => all || ms.has(q.id) || (cfg.mode === 'speak' && q.type === 'speak'));
    },
    sources() { return [...new Set(this.D.words.map(w => w.src || 'moe'))]; },
    topics(module) {
      if (module === 'words') { const s = []; this.D.words.forEach(w => { const t = (w.tags && w.tags[0]) || 'other'; if (!s.includes(t)) s.push(t); }); return s.map(t => ({ key: 'words:' + t, label: TAGS[t] || t })); }
      if (module === 'phrases') { const seen = []; this.D.phrases.slice().sort((a, b) => a.lv - b.lv).forEach(p => { const t = p.lv + '|' + p.tag; if (!seen.includes(t)) seen.push(t); }); return seen.map(t => { const [lv, tag] = t.split('|'); return { key: 'phrases:' + t, label: tag, group: PHRASE_LV[lv] }; }); }
      if (module === 'roots') return Object.keys(ROOT_T).map(t => ({ key: 'roots:' + t, label: ROOT_T[t] }));
      if (module === 'grammar') return this.D.grammar.map(g => ({ key: 'grammar:' + g.id, label: g.title }));
      if (module === 'patterns') return this.D.patterns.slice().sort((a, b) => (a.lv || 2) - (b.lv || 2)).map(p => ({ key: 'patterns:' + p.id, label: p.pattern, group: PATTERN_LV[p.lv || 2] }));
      if (module === 'textbook') return this.D.textbook.map(u => ({ key: 'textbook:' + u.id, label: u.title }));
      return [];
    },
    // 學會紀錄的項目資訊：word:apple → {item:'apple', type:'單字'}
    itemInfo(itemId) {
      const w = this.D.words.find(x => wordItemId(x) === itemId); if (w) return { item: w.w, zh: w.zh, type: '單字' };
      const p = this.D.patterns.find(x => patternItemId(x) === itemId); if (p) return { item: p.pattern, zh: p.zh, type: '句型' };
      const g = this.D.grammar.find(x => grammarItemId(x) === itemId); if (g) return { item: g.title, zh: '', type: '文法' };
      const r = this.D.roots.find(x => rootItemId(x) === itemId); if (r) return { item: r.p, zh: r.m, type: '字根' };
      const ph = this.D.phrases.find(x => phraseItemId(x) === itemId); if (ph) return { item: ph.p, zh: ph.zh, type: '片語' };
      return { item: itemId, zh: '', type: '' };
    },
    // 家長頁用：學會紀錄表，預設新到舊；舊紀錄沒有分數顯示「—」
    learnedRows(L) { return Object.keys(L || {}).filter(id => L[id] && L[id].at).map(id => Object.assign({ itemId: id, at: L[id].at, score: L[id].score || '—' }, this.itemInfo(id))).sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0)); },
    // 「練習這組」出的題（qid 陣列）：一律含口說題（字根沒有口說）；這次先跳過的口說題（waive）不出
    drillIds(itemId, o) {
      const waive = (o && o.waive) || this.speakWaive;
      let s = this.speakSets[itemId] || this.sets[itemId] || [];
      if (waive && waive.size) s = s.filter(id => !waive.has(id));
      return s.slice();
    },
    // 解鎖「學會了」要答對過的題（qid 陣列）；找不到項目回傳 []
    // o = {speak, waive}；沒給就用 this.speakOn／this.speakWaive。speak＝裝置支援語音辨識：口說題是必要條件；
    // 不支援 → 只看練習這組裡其餘的題（口說題照樣出現，但可以先跳過、不算）
    itemSet(itemId, o) {
      const on = o && 'speak' in o ? !!o.speak : this.speakOn;
      return this.drillIds(itemId, o).filter(id => on || !this.byId[id] || this.byId[id].type !== 'speak');
    },
    // 進度：correct＝答對過的 qid Set；全部答對過 complete＝true 才能按「學會了」
    progress(itemId, correct, o) {
      const ids = this.itemSet(itemId, o), missing = ids.filter(id => !correct.has(id));
      return { total: ids.length, done: ids.length - missing.length, missing, complete: ids.length > 0 && !missing.length };
    },
    // 「學會了」的小測驗（不含開口說；從 981d094 移植）：回傳 {itemId, ids, qs, need, total}；找不到項目回傳 null
    // 題組還沒全部答對過（鎖住）時傳 correct 會回傳 null，不能開小測驗
    gate(itemId, correct, o) {
      if (correct && !this.progress(itemId, correct, o).complete) return null;
      const D = this.D, pick = (a, n) => shuffle(a).slice(0, n);
      let ids = null, need;
      const w = D.words.find(x => wordItemId(x) === itemId);
      const r = !w && D.roots.find(x => rootItemId(x) === itemId);
      const g = !w && !r && D.grammar.find(x => grammarItemId(x) === itemId);
      const p = !w && !r && !g && D.patterns.find(x => patternItemId(x) === itemId);
      const ph = !w && !r && !g && !p && D.phrases.find(x => phraseItemId(x) === itemId);
      // 2026-10-25 起：單字、片語、字根、句型 3 題全是打字（至少 2 題中翻英）、全對才過；文法 5 題（選擇 2＋打字 3，其中中翻英 2）、對 4 題才過
      const ok = a => a.filter(id => this.byId[id]);
      if (ph) ids = ok([`ph:${ph.id}:dict`, `ph:${ph.id}:type`, `ph:${ph.id}:extype`]), need = 3;
      if (w) { const k = wordKey(w); ids = ok([`w:${k}:spell`, `w:${k}:type`, `w:${k}:extype`]); need = 3; }
      else if (r) {
        const z = [`r:${rootKey(r)}:zh1`, `r:${rootKey(r)}:zh2`], used = z.map(id => this.byId[id].title);
        const rest = r.words.filter(x => !used.includes(`${x.w}　${x.zh}`)), one = pick(rest.length ? rest : r.words, 1)[0];
        ids = [`r:${slug(one.w)}:type`].concat(z); need = 3;
      }
      else if (g) {
        const fix = pick(g.q.map((q, i) => i), 1)[0];
        ids = pick(g.q.map((q, i) => i).filter(i => i !== fix), 2).map(i => `g:${g.id}:${i}`).concat(`g:${g.id}:${fix}:type`, pick(this.typedPool(itemId).zh, 2)); need = 4;
      }
      else if (p) { ids = pick(this.typedPool(itemId).zh, 3); need = 3; }
      if (!ids) return null;
      const qs = ids.map(id => this.get(id)).filter(Boolean);
      return { itemId, ids, qs, need, total: qs.length };
    },
    // 練習這組：只出還沒答對過的題（一律含口說題），打字題排最後
    // 單字這組順序固定（選 → 選 → 🎤 → 填空 → 填空 → 打字），不洗牌
    drill(itemId, correct, o) { const qs = this.drillIds(itemId, o).filter(id => !correct.has(id)).map(id => this.get(id)).filter(Boolean); return /^word:/.test(itemId) ? qs : drillOrder(qs); },
    topicLabel(tkey) { const m = tkey.split(':')[0]; const t = this.topics(m).find(x => x.key === tkey); return t ? (t.group && m === 'phrases' ? `${t.group}・${t.label}` : t.label) : tkey; },
    // f: {modules, topics(tkey 陣列), types, src, lv, allowSpeak, ids, withSetOnly, phz（片語只留這座島／課本複習，見 phraseIn）}
    // 只在題組出的題（setOnly：填空拼字、文法打字版、句型加練句打字）一般練習不出；給 ids 或 withSetOnly 才列
    list(f) {
      f = f || {};
      const src = f.src && f.src.length ? [].concat(f.src) : null;
      return this.meta.filter(m => (!f.ids || f.ids.includes(m.id)) && (!m.setOnly || f.withSetOnly || !!f.ids) && (!f.modules || f.modules.includes(m.module)) && (!f.topics || f.topics.includes(m.tkey)) &&
        (!f.types || f.types.includes(m.type)) && (f.allowSpeak || m.type !== 'speak') &&
        (m.module !== 'words' || ((!src || src.includes(m.src)) && (!f.lv || String(m.lv) === String(f.lv)))) &&
        (m.module !== 'phrases' || !f.phz || phraseIn({ id: m.id.split(':')[1], lv: m.lv }, f.phz)));
    },
    // cfg: list 的條件 + count, mistakeRatio(0~1；1 = 只練錯題), mistakes(錯題 id 陣列)
    buildQuiz(cfg) {
      cfg = cfg || {};
      const count = cfg.count || 10, ratio = cfg.mistakeRatio || 0, mset = new Set(cfg.mistakes || []);
      // 2026-11-23 單字自動路徑：等級 1 不出、家長範圍（cfg.scope）以外不出；2026-11-24 起 lv2:lv3:lv4 = 3:2:1 交錯（見下面的分組輪流）
      // 錯題一律可以練：錯題不看等級、來源、家長範圍（等級 1 的錯題照樣出），只看單元／主題／題型
      // 2026-12-04 cfg.zone＝島（'g5'|'g7'|'g8'，加 r／x＝複習／延伸）；沒給＝照舊
      const pathOk = m => m.module !== 'words' || wordScopeOk(cfg.scope, m, cfg.zone);
      const pool = this.list(cfg).filter(pathOk);
      let mpool = this.list(Object.assign({}, cfg, { lv: '', src: null })).filter(m => mset.has(m.id));
      if (ratio >= 1 && !mpool.length) mpool = [...mset].map(id => this.byId[id]).filter(m => m && (cfg.allowSpeak || m.type !== 'speak'));
      const nm = ratio >= 1 ? Math.min(count, mpool.length) : Math.min(Math.round(count * ratio), mpool.length);
      let chosen = this.newFirst(shuffle(mpool)).slice(0, nm);
      if (ratio < 1) {
        // 依「單元＋題型」分組輪流抽，避免單字題淹沒其他題型；2026-11-21：先只輪新題（學過不到 2 次），新題都抽完了才輪舊題
        // 單字：已按「學會了」的字也當舊題；每組照 lvWeave 交錯（反過來放，pop 先拿）；第 j 個單字題型從輪替第 j 格開始，整回加起來接近 3:2:1
        // 2026-11-24 新題每級裡照資料順序（由易到難）、不洗牌：從還沒學會的字依序往後取（答對 2 次／按了學會的都算舊題，跳過）；舊題複習仍洗牌，免得每次都複習同一批
        // 同一回一個字只出一題（照順序時各題型會挑到同一個字）；重複的先擱著，題數不夠才補回來
        const taken = new Set(chosen.map(m => m.id)), groups = {}, learnedW = m => m.module === 'words' && this.isLearned && this.isLearned(this.itemOfQ(m.id));
        const isOld = m => (this.old && this.old.has(m.id)) || learnedW(m), isW = g => g.length && g[0].module === 'words';
        pool.forEach(m => { if (!taken.has(m.id)) (groups[m.module + '|' + m.type] = groups[m.module + '|' + m.type] || []).push(m); });
        const gs0 = shuffle(Object.values(groups).map(g => (isW(g) ? g : shuffle(g))));
        let wj = 0; const off = gs0.map(g => (isW(g) ? wj++ : 0)), easyLast = (g, j) => (isW(g) ? lvWeave(g, off[j], zoneCycle(cfg.zone)).reverse() : g);
        const seenW = new Set(), later = [];
        const take = g => { while (g.length) { const m = g.pop(), k = wordOfQ(m); if (k && seenW.has(k)) { later.push(m); continue; } if (k) seenW.add(k); chosen.push(m); return; } };
        [gs0.map((g, j) => easyLast(g.filter(m => !isOld(m)), j)), gs0.map((g, j) => easyLast(isW(g) ? shuffle(g.filter(isOld)) : g.filter(isOld), j))].forEach(gs => {
          while (chosen.length < count && gs.some(g => g.length)) gs.forEach(g => { if (g.length && chosen.length < count) take(g); });
        });
        while (chosen.length < count && later.length) chosen.push(later.shift());
      }
      return shuffle(chosen).map(m => m.make());
    },
    check(q, input) {
      // 🎤 說說看：input 可以是辨識結果的 alternatives 陣列或一個字串；單字題含有目標字就算，片語／句子要整句一樣
      if (q.type === 'speak') return speakGrade(q.answer, q.alts, input, q.speakMode || (/\s/.test(q.answer) ? 'sentence' : 'word'), q.keys);
      if (q.type === 'word-gap') return gapGrade(q.answer, q.gaps, input);
      if (q.type === 'tb-write') return writeGrade(q.answer, q.alts, input, this.wordSet || (this.wordSet = new Set(this.D.words.flatMap(w => w.w.toLowerCase().split(' ')).concat(this.D.textbook.flatMap(u => (u.sents || []).flatMap(x => x.en.toLowerCase().match(/[a-z]+/g) || []))))), !/^tb:hanlin-5/.test(q.id));
      if (isTyped(q)) return typeGrade(q.answer, q.alts, input, q.cs);
      if (q.type === 'reorder') return { ok: norm(input) === norm(q.answer) };
      return { ok: input === q.answer };
    }
  };

  // 🔁 國一單字複習（G7_ENGLISH_SPEC §5-6）：學會（ke_learned['word:x'].at）後第 1、3、7、14、30 天到期（台北日期），到期日現算、不存；
  // 最近一個已到的到期日當天或之後，log 裡有這個字的題＝複習過了。回傳到期的 wordKey（越早到期越前面）
  const REVIEW_DAYS = [1, 3, 7, 14, 30];
  function reviewDue(keys, learned, log, now) {
    const day = t => Math.floor((t + 8 * 3600e3) / 864e5), last = {}, L = learned || {};
    (log || []).forEach(e => { const m = /^w:([^:]+):/.exec(e.id || ''); if (m && e.t > (last[m[1]] || 0)) last[m[1]] = e.t; });
    const today = day(now == null ? Date.now() : now), out = [];
    (keys || []).forEach(k => {
      const r = L['word:' + k], at = r && r.at && Date.parse(r.at); if (!at) return;
      const hit = REVIEW_DAYS.filter(d => day(at) + d <= today); if (!hit.length) return;
      const due = day(at) + hit[hit.length - 1]; if (!(last[k] && day(last[k]) >= due)) out.push([due, k]);
    });
    return out.sort((a, b) => a[0] - b[0]).map(x => x[1]);
  }

  const KE = { Engine, phraseInEx, REVIEW_DAYS, reviewDue, wordKey, wordInPath, wordScopeOk, wordZones, lvWeave, zoneCycle, phraseGrade, phraseIn, island, POS, PATTERN_LV, PHRASE_LV, phraseItemId, TAGS, ROOT_T, MODULES, TYPES, MOD_TYPES, SRC_LABEL, shuffle, norm, tokens, fillBlank, fmtTaipei, clampRate, gatePassed, typeNorm, typeGrade, writeGrade, speakNorm, speakGrade, wordGaps, gapGrade, seededPick, SET_ONLY_TYPES, typedRank, isTyped, dailyKind, TYPED_TYPES, SET_CHOICE, SET_TYPED, composeSet, TB_TYPES, expandContr, drillOrder, requeue, correctIds, setLearned, unsetLearned, wordItemId, patternItemId, grammarItemId, rootItemId, rootKey, grIsland, slug };
  if (typeof module !== 'undefined' && module.exports) module.exports = KE;
  root.KE = KE;
})(typeof window !== 'undefined' ? window : globalThis);
