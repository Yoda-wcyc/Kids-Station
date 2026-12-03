/* sgen.js — 國一自然（mindmap/science7.html）程式題小工具＋錯誤類型表（G7_SCIENCE_SPEC §4-2 S2、S4、§4-4、§4-5）。純函式：瀏覽器 window.SGen、Node require 共用。
   資料檔：(S.gens = S.gens || {}).g7a2 = [{ k:'mag', d:1, n:5, sk:'calc', f: function (r, H, i) { … return H.Q(題目, 解說, H.mc(正解, [[錯值, 'e'], …], 顯示), {fig:…}); } }]
     k＝英文小寫 2 個字以上（上線後不改名；n 只往後加）；r＝固定種子亂數（'<單元>|<k>|<i>'，i 從 0 起）；回 null＝這組數字湊不出 → 換種子重抽（最多 30 次）。
     產出的題目＝一般 mc 題：{type:'mc', q, opts, a:0, oe, why, d, sk, fig?}＋id '<單元>-<k><i+1>'、gid '<k><i+1>'（錯題庫 '<單元>|G|<gid>'，重做時同種子重建）。選項順序由畫面打散，資料一律 a:0。
   H（給 f 用）：ri(r,a,b) 整數、pick(r,陣列)、shuffle(陣列,r)、mc(正解, [[錯值,e],…], show?)、Q(題目, 解說, mc結果, 其他欄)、nice(x, 小數位)、fmt(x, 小數位)。
   E：錯誤類型代碼 → { t:回饋一句, u:回看哪一節（看重點）, ia:1＝開那一節的互動元件 }；代碼上線後不改、只往後加（§4-4）。 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SGen = factory();
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = (typeof seed === 'number' ? seed : hash(seed)) >>> 0 || 1; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function ri(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function pick(r, xs) { return xs[Math.floor(r() * xs.length)]; }
  function shuffle(a, r) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // 數字顯示：最多 dp 位小數（去掉尾巴的 0）、負號用 U+2212；不是數字照原樣
  function fmt(x, dp) { if (typeof x !== 'number') return String(x); var p = Math.pow(10, dp == null ? 2 : dp), v = Math.round(x * p) / p; return (v < 0 ? '−' : '') + String(Math.abs(v)); }
  // 好看的數：有限、四捨五入到 dp 位跟原值一樣（不出循環小數；§4-5 第 4 條）
  function nice(x, dp) { if (typeof x !== 'number' || !isFinite(x)) return false; var p = Math.pow(10, dp == null ? 2 : dp); return Math.abs(Math.round(x * p) / p - x) < 1e-9; }
  function isSvg(o) { return typeof o === 'string' && /^\s*<svg[\s>]/i.test(o); }
  // 選項的文字（SVG 選項取 aria-label；錯題清單、洩答檢查用）
  function optText(o) { if (!isSvg(o)) return o == null ? '' : String(o); var m = /aria-label="([^"]*)"/.exec(o); return m ? m[1] : ''; }
  /* 選擇題：ans＝正解值；wrong＝[[錯值, e代碼], …]（照優先順序，畫出來一樣的、跟正解一樣的跳過）；show＝值 → 顯示字（預設 fmt）。
     湊不到 3 個錯選項、或正解是唯一最長的選項（一眼看出來）→ null。回 {opts:[正解, 錯1, 錯2, 錯3], a:0, oe:[null, e1, e2, e3]} */
  function mc(ans, wrong, show) {
    show = show || function (x) { return fmt(x); };
    var a = show(ans), seen = {}, opts = [a], oe = [null]; seen[a] = 1;
    (wrong || []).forEach(function (w) { var s = show(w[0]); if (opts.length < 4 && !seen[s]) { seen[s] = 1; opts.push(s); oe.push(w[1] || null); } });
    if (opts.length < 4) return null;
    var len = function (s) { return optText(s).length; };
    if (opts.slice(1).every(function (s) { return len(s) < len(a); })) return null;
    return { opts: opts, a: 0, oe: oe };
  }
  function Q(q, why, m, extra) { if (!m) return null; var o = { type: 'mc', q: q, opts: m.opts, a: m.a, oe: m.oe, why: why }; if (extra) Object.keys(extra).forEach(function (k) { o[k] = extra[k]; }); return o; }
  var H = { ri: ri, pick: pick, shuffle: shuffle, mc: mc, Q: Q, nice: nice, fmt: fmt };
  var K_RE = /^[a-z]{2,}$/;
  // 一節的程式題：照 gens 順序展開（同一節題目＋選項重複、或 f 回 null 就換種子重抽，最多 30 次；還是不行就丟錯，測驗會擋）
  function build(uid, gens) {
    var out = [], seen = {}, ks = {};
    (gens || []).forEach(function (g) {
      if (!K_RE.test(g.k)) throw new Error(uid + ': gens 的 k 要英文小寫 2 個字以上：' + g.k);
      if (ks[g.k]) throw new Error(uid + ': gens 的 k 重複 ' + g.k); ks[g.k] = 1;
      for (var i = 0; i < (g.n || 0); i++) {
        var q = null;
        for (var t = 0; t < 30 && !q; t++) {
          var x = g.f(rng(uid + '|' + g.k + '|' + i + (t ? '|' + t : '')), H, i), key = x && x.q + '|' + (x.opts || []).join('|');
          if (x && !seen[key]) { seen[key] = 1; q = x; }
        }
        if (!q) throw new Error(uid + ': 程式題 ' + g.k + ' 第 ' + (i + 1) + ' 題湊不出來');
        q.type = q.type || 'mc'; q.d = q.d || g.d || 1; q.sk = q.sk || g.sk || 'calc';
        q.gid = g.k + (i + 1); q.id = uid + '-' + q.gid; q.gen = 1;
        out.push(q);
      }
    });
    return out;
  }
  // 錯誤類型（§4-4）：u＝回看哪一節的心智圖；ia:1＝開那一節的互動元件（🔬 scope、🧫 figtap、💧 osmo、📏 scale、🧪 enz、🔗 link、🟩 punnett、🗂️ key、🐟 capture）
  var E = {
    'var': { t: '你「故意改的」是操縱變因，「跟著變、拿來量的」是應變變因，其他都要一樣。', u: 'g7a1' },
    ctl: { t: '少了對照組，就不知道變化是不是你改的那個條件造成的。', u: 'g7a1' },
    concl: { t: '結論只能說數據看得到的範圍。', u: 'g7a1' },
    safe: { t: '加熱酒精要隔水加熱；試管口不能對著人。', u: 'g7a1' },
    mag: { t: '總倍率＝目鏡倍率 × 物鏡倍率。', u: 'g7a2', ia: 1 },
    fov: { t: '倍率變高：看到的範圍變小、細胞變少、視野變暗。', u: 'g7a2', ia: 1 },
    move: { t: '顯微鏡下的像上下左右都顛倒：像在左上，玻片也往左上推。', u: 'g7a2', ia: 1 },
    unit: { t: '1 毫米＝1000 微米，1 微米＝1000 奈米。', u: 'g7a6', ia: 1 },
    sci: { t: '數一數小數點移了幾位。', u: 'g7a6', ia: 1 },
    cellwall: { t: '動物細胞沒有細胞壁；細胞膜控制物質進出。', u: 'g7a3', ia: 1 },
    chlor: { t: '根、表皮等照不到光的細胞通常沒有葉綠體。', u: 'g7a3' },
    diff: { t: '物質會從濃度高的地方往濃度低的地方擴散。', u: 'g7a4', ia: 1 },
    osmo: { t: '水會往溶質濃度比較高的那一邊移動。', u: 'g7a4', ia: 1 },
    level: { t: '細胞 → 組織 → 器官 → 器官系統 → 個體；血液是組織。', u: 'g7a5' },
    test: { t: '碘液測澱粉（藍黑色）；本氏液要加熱才能測葡萄糖等醣類。', u: 'g7a7' },
    enz: { t: '酵素反應前後不變、可重複用；溫度太高會讓酵素失去活性。', u: 'g7a8', ia: 1 },
    photo: { t: '原料是二氧化碳和水，需要光，在葉綠體進行，產生葡萄糖和氧。', u: 'g7a9' },
    resp: { t: '植物白天晚上都在呼吸；有光時同時行光合作用。', u: 'g7a19' },
    digest: { t: '消化是把大分子分解成小分子；主要在小腸吸收。', u: 'g7a10', ia: 1 },
    xyl: { t: '木質部運水往上；韌皮部運養分、可上可下。', u: 'g7a11', ia: 1 },
    transp: { t: '葉子蒸散把水「拉」上來。', u: 'g7a12' },
    vessel: { t: '動脈是「離開心臟」的血管；肺動脈裡是缺氧血。', u: 'g7a13', ia: 1 },
    circ: { t: '右心室 → 肺動脈 → 肺 → 肺靜脈 → 左心房；左心室 → 主動脈 → 全身。', u: 'g7a13', ia: 1 },
    immune: { t: '皮膚、吞噬、發炎不挑對象；專一性防禦認得特定病原體。', u: 'g7a14' },
    nerve: { t: '受器 → 感覺神經 → 中樞 → 運動神經 → 動器。', u: 'g7a15', ia: 1 },
    reflex: { t: '膝跳等反射由脊髓等中樞直接處理，很快、不用想。', u: 'g7a15' },
    horm: { t: '激素隨血液送到全身、作用慢而持久；神經快而短。', u: 'g7a16' },
    tropism: { t: '向性跟刺激方向有關、靠生長；觸發運動快、跟方向無關。', u: 'g7a17' },
    homeo: { t: '血糖高 → 胰島素讓它降；血糖低 → 升糖素讓它升。', u: 'g7a20' },
    breath: { t: '呼吸運動是吸氣吐氣；呼吸作用是細胞分解養分得到能量。', u: 'g7a19' },
    chrom: { t: '細胞分裂：數目不變；減數分裂：變一半。', u: 'g7b1' },
    asex: { t: '有沒有精卵結合（受精）才是分辨重點。', u: 'g7b2' },
    flower: { t: '雄蕊的花藥產生花粉；雌蕊的子房發育成果實。', u: 'g7b3', ia: 1 },
    dom: { t: '顯性只是「有一個就表現出來」，跟多不多、好不好無關。', u: 'g7b4' },
    prob: { t: '每一胎都是獨立的，機率每次都一樣。', u: 'g7b4', ia: 1 },
    geno: { t: '先列配子、畫棋盤方格，再數每一格。', u: 'g7b4', ia: 1 },
    abo: { t: 'A 型可能是 AA 或 AO；O 型一定是 OO。', u: 'g7b5', ia: 1 },
    mut: { t: '突變有害、無害、有利都有；生殖細胞的突變才會傳給子代。', u: 'g7b6' },
    evo: { t: '是族群裡原本就有的差異，被環境篩選留下來。', u: 'g7b8' },
    taxon: { t: '看構造特徵：哺乳類有毛、胎生哺乳；真菌沒有葉綠體。', u: 'g7b9', ia: 1 },
    key: { t: '每一步只看一個特徵，照「是／否」一路往下。', u: 'g7b9', ia: 1 },
    chain: { t: '箭頭指向「吃的那一方」＝能量流向；能量單向流動、物質才循環。', u: 'g7b15', ia: 1 },
    pyr: { t: '往上一層大約只剩一成。', u: 'g7b15' },
    pop: { t: '族群數 ≈ 第一次標記數 × 第二次捕捉數 ÷ 第二次中有標記的數。', u: 'g7b14', ia: 1 },
    rel: { t: '看雙方是得利、受害還是沒影響。', u: 'g7b16' },
    biodiv: { t: '遺傳多樣性、物種多樣性、生態系多樣性。', u: 'g7b18' },
    read: { t: '先看座標軸一格代表多少、單位是什麼。' },
    calc: { t: '觀念對了，再算一次。' },
    term: { t: '回到心智圖看這個名詞在哪一支。' },
    blank: { t: '' }
  };
  var SK = ['concept', 'read', 'var', 'ctl', 'concl', 'pred', 'calc', 'safe'];   // 技能標記（S5）
  return { hash: hash, rng: rng, ri: ri, pick: pick, shuffle: shuffle, fmt: fmt, nice: nice, mc: mc, Q: Q, H: H, build: build, isSvg: isSvg, optText: optText, E: E, SK: SK, K_RE: K_RE };
});
