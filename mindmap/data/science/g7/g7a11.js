/* 國一自然 g7a11〈七上 3-1 植物的運輸構造〉— S-C3 包（2026-12-03）。
 * 內容用自己的話寫；表格、圖的數據都是虛構示意。選擇題資料一律把正解寫在第一個，R() 再照順序輪流移到不同位置。 */
window.DATA_SCIENCE = window.DATA_SCIENCE || { units: [], alts: {} };
(function (S) {
  // 正解位置輪流：第 k 題 mc 往右轉 k % 選項數 格（oe 跟著轉）
  function R(qs) { var k = 0; qs.forEach(function (q) { if (q.type !== 'mc') return; var n = q.opts.length, s = k++ % n; if (!s) return; q.opts = q.opts.slice(n - s).concat(q.opts.slice(0, n - s)); q.oe = q.oe.slice(n - s).concat(q.oe.slice(0, n - s)); q.a = (q.a + s) % n; }); return qs; }
  var SVG = '<svg xmlns="http://www.w3.org/2000/svg" ';
  // 兩種莖的橫切面：甲 維管束排成環狀、乙 散布
  var F_STEMS = SVG + 'viewBox="0 0 320 175" width="320" height="175" role="img" aria-label="兩種莖的橫切面示意圖：甲的維管束排成一圈，乙的維管束散布在莖裡"><g stroke="#5a8f3a" stroke-width="2" fill="#e8f5d8"><circle cx="80" cy="80" r="62"/><circle cx="240" cy="80" r="62"/></g><g fill="#4f7fbf"><circle cx="122" cy="80" r="7"/><circle cx="110" cy="110" r="7"/><circle cx="80" cy="122" r="7"/><circle cx="50" cy="110" r="7"/><circle cx="38" cy="80" r="7"/><circle cx="50" cy="50" r="7"/><circle cx="80" cy="38" r="7"/><circle cx="110" cy="50" r="7"/><circle cx="215" cy="55" r="5"/><circle cx="250" cy="45" r="5"/><circle cx="270" cy="75" r="5"/><circle cx="230" cy="85" r="5"/><circle cx="255" cy="105" r="5"/><circle cx="210" cy="100" r="5"/><circle cx="240" cy="120" r="5"/><circle cx="275" cy="100" r="5"/><circle cx="225" cy="65" r="5"/><circle cx="200" cy="75" r="5"/></g><g font-size="15" font-weight="700" fill="#263445" text-anchor="middle"><text x="80" y="165">甲</text><text x="240" y="165">乙</text></g></svg>';
  // 葉片橫切面：葉脈上半甲、下半乙
  var F_LEAF = SVG + 'viewBox="0 0 300 185" width="300" height="185" role="img" aria-label="葉片橫切面示意圖：葉脈分成靠近上表皮的甲和靠近下表皮的乙"><rect x="0" y="22" width="300" height="12" fill="#cfe8b0" stroke="#5a8f3a"/><rect x="0" y="34" width="300" height="114" fill="#e8f5d8"/><rect x="0" y="148" width="300" height="12" fill="#cfe8b0" stroke="#5a8f3a"/><path d="M105 91 A45 45 0 0 1 195 91 Z" fill="#7fb0e6" stroke="#263445"/><path d="M105 91 A45 45 0 0 0 195 91 Z" fill="#f2b36b" stroke="#263445"/><g font-size="12" fill="#263445"><text x="4" y="15">上表皮</text><text x="4" y="178">下表皮</text></g><g stroke="#263445"><line x1="172" y1="70" x2="222" y2="62"/><line x1="172" y1="112" x2="222" y2="122"/></g><g font-size="15" font-weight="700" fill="#263445"><text x="226" y="67">甲</text><text x="226" y="127">乙</text></g></svg>';
  // 木本莖橫切面：由外往內 甲 樹皮、乙 形成層、丙 木質部、丁 髓
  var F_WOOD = SVG + 'viewBox="0 0 300 200" width="300" height="200" role="img" aria-label="木本莖橫切面示意圖：由外往內是甲、乙、丙、丁四層"><circle cx="110" cy="100" r="90" fill="#8b5a2b"/><circle cx="110" cy="100" r="78" fill="#6fb24a"/><circle cx="110" cy="100" r="74" fill="#f3dfb8"/><g fill="none" stroke="#c9a46a" stroke-width="2"><circle cx="110" cy="100" r="60"/><circle cx="110" cy="100" r="45"/><circle cx="110" cy="100" r="30"/></g><circle cx="110" cy="100" r="16" fill="#fff7e0" stroke="#c9a46a"/><g stroke="#263445"><line x1="174" y1="46" x2="228" y2="36"/><line x1="183" y1="80" x2="228" y2="78"/><line x1="153" y1="112" x2="228" y2="122"/><line x1="118" y1="106" x2="228" y2="164"/></g><g font-size="15" font-weight="700" fill="#263445"><text x="232" y="41">甲</text><text x="232" y="83">乙</text><text x="232" y="127">丙</text><text x="232" y="169">丁</text></g></svg>';
  // 樹幹年輪：6 條深色秋材線，甲在第 4 圈（寬）、乙在第 5 圈（窄）
  var F_RINGS = SVG + 'viewBox="0 0 260 260" width="260" height="260" role="img" aria-label="樹幹橫切面示意圖：深色的線是秋材，最外面是樹皮，甲、乙各標出一圈年輪"><circle cx="130" cy="130" r="124" fill="#8b5a2b"/><circle cx="130" cy="130" r="116" fill="#f3dfb8"/><g fill="none" stroke="#9c6b3a" stroke-width="5"><circle cx="130" cy="130" r="18"/><circle cx="130" cy="130" r="40"/><circle cx="130" cy="130" r="58"/><circle cx="130" cy="130" r="82"/><circle cx="130" cy="130" r="92"/><circle cx="130" cy="130" r="113"/></g><line x1="192" y1="192" x2="214" y2="236" stroke="#263445"/><g font-size="15" font-weight="700" fill="#263445" text-anchor="middle"><text x="130" y="66">甲</text><text x="222" y="252">乙</text></g></svg>';

  S.units.push({ id: 'g7a11', no: 11, label: '七上 3-1', title: '植物的運輸構造', keys: ['運輸'], pending: '待課本核對',
    src: ['國家教育研究院《十二年國民基本教育課程綱要 自然科學領域》學習內容 Db-Ⅳ-6（植物體的運輸構造與功能）',
      '國家教育研究院「雙語詞彙、學術名詞暨辭書資訊網」植物學名詞（木質部 xylem、韌皮部 phloem、形成層 cambium、年輪 annual ring、維管束 vascular bundle）',
      '彰化縣芳苑國中、田中高中國中部、二水國中 115 學年度七年級自然科學領域課程計畫（康軒；章節名與學習目標）'],
    e0: 'xyl',
    lessons: [
      { id: 'g7a11-l1', s: 0, title: '維管束', keys: ['維管束'], children: [
        { id: 'g7a11-l1-c1', s: 1, title: '木質部', keys: ['木質部'], points: [
          { t: '木質部把根吸收的水分和礦物質，由下往上送到莖和葉。', cands: [{ w: '水分', core: true, s: 22 }, { w: '礦物質', core: true, s: 23 }] },
          { t: '木質部裡有中空的導管，水分在管子裡往上運送。', cands: [{ w: '導管', core: true, s: 24 }] }] },
        { id: 'g7a11-l1-c2', s: 2, title: '韌皮部', keys: ['韌皮部'], points: [
          { t: '韌皮部運送葉子製造的養分，方向可上可下。', cands: [{ w: '養分', core: true, s: 25 }, { w: '可上可下', core: true, s: 26 }] },
          { t: '韌皮部裡運送養分的管子叫篩管。', cands: [{ w: '篩管', core: true, s: 27 }] }] },
        { id: 'g7a11-l1-c3', s: 3, title: '形成層', keys: ['形成層'], points: [
          { t: '雙子葉植物的木質部和韌皮部之間有形成層，它的細胞會分裂。', cands: [{ w: '形成層', core: true, s: 28 }, { w: '分裂', core: true, s: 29 }] }] }] },
      { id: 'g7a11-l2', s: 4, title: '葉脈', keys: ['葉脈'], points: [
        { t: '葉脈就是葉子裡的維管束，把水分送進葉子、把養分運出去。', cands: [{ w: '維管束', core: true, s: 30 }] },
        { t: '葉脈中木質部靠近上表皮，韌皮部靠近下表皮。', cands: [{ w: '上表皮', core: true, s: 31 }, { w: '下表皮', core: true, s: 32 }] }] },
      { id: 'g7a11-l3', s: 5, title: '莖的維管束', keys: ['莖'], children: [
        { id: 'g7a11-l3-c1', s: 6, title: '雙子葉植物的莖', keys: ['雙子葉'], points: [
          { t: '雙子葉植物的莖，維管束排成一圈環狀。', cands: [{ w: '環狀', core: true, s: 33 }] },
          { t: '莖的維管束裡，韌皮部在外側、木質部在內側。', cands: [{ w: '外側', core: true, s: 34 }, { w: '內側', core: true, s: 35 }] }] },
        { id: 'g7a11-l3-c2', s: 7, title: '單子葉植物的莖', keys: ['單子葉'], points: [
          { t: '單子葉植物的莖，維管束散布在莖裡，不排成環狀。', cands: [{ w: '散布', core: true, s: 36, alts: ['散生'] }, { w: '環狀', s: 33 }] },
          { t: '單子葉植物的莖通常沒有形成層，不會逐年加粗。', cands: [{ w: '形成層', s: 28 }, { w: '加粗', core: true, s: 37 }] }] }] },
      { id: 'g7a11-l4', s: 8, title: '木本莖', keys: ['木本莖'], children: [
        { id: 'g7a11-l4-c1', s: 9, title: '草本莖與木本莖', keys: ['草本莖', '木本莖'], points: [
          { t: '木本莖質地堅硬，能逐年變粗；草本莖質地比較柔軟。', cands: [{ w: '堅硬', core: true, s: 38 }, { w: '柔軟', core: true, s: 39 }] }] },
        { id: 'g7a11-l4-c2', s: 10, title: '樹皮', keys: ['樹皮'], points: [
          { t: '樹皮在木本莖的最外面，裡面含有韌皮部。', cands: [{ w: '最外面', s: 41 }, { w: '韌皮部', core: true, s: 40 }] }] },
        { id: 'g7a11-l4-c3', s: 11, title: '木材', keys: ['木材'], points: [
          { t: '我們用的木材，大部分是一層層累積的木質部。', cands: [{ w: '木質部', core: true, s: 42 }] }] },
        { id: 'g7a11-l4-c4', s: 12, title: '莖加粗', keys: ['加粗'], points: [
          { t: '形成層向內產生新的木質部，向外產生新的韌皮部，莖就變粗了。', cands: [{ w: '向內', core: true, s: 43 }, { w: '向外', core: true, s: 44 }] }] },
        { id: 'g7a11-l4-c5', s: 13, title: '年輪', keys: ['年輪'], points: [
          { t: '春夏溫暖多雨，形成層產生的細胞大、顏色淺，叫春材。', cands: [{ w: '顏色淺', s: 46 }, { w: '春材', core: true, s: 45, alts: ['早材'] }] },
          { t: '秋冬天氣轉冷，產生的細胞小、顏色深，叫秋材。', cands: [{ w: '顏色深', s: 48 }, { w: '秋材', core: true, s: 47, alts: ['晚材'] }] },
          { t: '一圈春材加一圈秋材代表一年，數年輪可以推算樹的年齡。', cands: [{ w: '一年', core: true, s: 49 }, { w: '年齡', core: true, s: 50 }] },
          { t: '四季變化不明顯的地方，樹的年輪通常不明顯。', cands: [{ w: '四季', core: true, s: 51 }] },
          { t: '某一圈年輪特別窄，表示那一年長得比較慢。', cands: [{ w: '長得比較慢', core: true, s: 52 }] }] }] }
    ],
    quiz: R([
      { id: 'g7a11-q01', d: 1, sk: 'concept', n: 'g7a11-l1', type: 'mc', q: '植物的維管束主要由哪兩個部分組成？', opts: ['木質部和韌皮部', '表皮和葉肉', '根毛和氣孔', '細胞壁和細胞膜'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '維管束＝木質部＋韌皮部，是植物體內的運輸構造。' },
      { id: 'g7a11-q02', d: 1, sk: 'concept', n: 'g7a11-l1-c1', type: 'mc', q: '把根吸收的水分往上運到葉子的是哪一個構造？', opts: ['木質部', '韌皮部', '形成層', '表皮'], a: 0, oe: [null, 'xyl', 'term', 'term'],
        why: '木質部運送水分和礦物質，由下往上；韌皮部運送養分。' },
      { id: 'g7a11-q03', d: 1, sk: 'concept', n: 'g7a11-l1-c2', type: 'mc', q: '葉子製造的養分，主要靠哪一個構造運送到根和果實？', opts: ['韌皮部', '木質部', '導管', '氣孔'], a: 0, oe: [null, 'xyl', 'xyl', 'term'],
        why: '韌皮部運送葉子製造的養分；導管屬於木質部，運的是水。' },
      { id: 'g7a11-q04', d: 1, sk: 'concept', n: 'g7a11-l1-c1', type: 'mc', q: '木質部裡運送水分、中空的管子叫什麼？', opts: ['導管', '篩管', '微血管', '根毛'], a: 0, oe: [null, 'xyl', 'term', 'term'],
        why: '木質部的導管運水；韌皮部的篩管運養分。' },
      { id: 'g7a11-q05', d: 1, sk: 'concept', n: 'g7a11-l1-c2', type: 'mc', q: '韌皮部運送養分的方向是怎樣？', opts: ['往上、往下都可以', '只能由下往上', '只能由上往下', '只在葉子裡流動'], a: 0, oe: [null, 'xyl', 'term', 'term'],
        why: '養分要送到花、果實（往上），也要送到根（往下），所以韌皮部可上可下。' },
      { id: 'g7a11-q06', d: 2, sk: 'concept', n: 'g7a11-l1-c3', type: 'mc', q: '形成層位在哪裡？', opts: ['木質部和韌皮部之間', '葉片的上表皮外面', '根毛的最尖端', '樹皮的最外層'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '形成層夾在木質部和韌皮部中間。' },
      { id: 'g7a11-q07', d: 2, sk: 'concept', n: 'g7a11-l1-c3', type: 'mc', q: '形成層的細胞會不斷分裂，對莖有什麼影響？', opts: ['讓莖一年一年變粗', '讓葉子變成綠色', '讓根長出根毛', '讓莖運送空氣'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '形成層分裂產生新的木質部和韌皮部，莖就逐年變粗。' },
      { id: 'g7a11-q08', d: 1, sk: 'concept', n: 'g7a11-l2', type: 'mc', q: '葉脈是什麼構造？', opts: ['葉子裡的維管束', '葉子表面的氣孔', '葉子的表皮細胞', '儲存水分的液胞'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '葉脈就是葉子裡的維管束，負責運水和運養分。' },
      { id: 'g7a11-q09', d: 2, sk: 'concept', n: 'g7a11-l2', type: 'mc', q: '在葉脈中，木質部比較靠近哪一面？', opts: ['上表皮', '下表皮', '葉的邊緣', '葉柄的末端'], a: 0, oe: [null, 'xyl', 'term', 'term'],
        why: '葉脈中木質部靠上表皮，韌皮部靠下表皮。' },
      { id: 'g7a11-q10', d: 1, sk: 'concept', n: 'g7a11-l3-c1', type: 'mc', q: '雙子葉植物的莖，維管束怎麼排列？', opts: ['排成一圈環狀', '散布在整個莖裡', '集中在莖的中心', '只長在莖的表皮'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '雙子葉植物莖的維管束排成環狀；單子葉植物的才是散布。' },
      { id: 'g7a11-q11', d: 1, sk: 'concept', n: 'g7a11-l3-c2', type: 'mc', q: '玉米、稻子這類單子葉植物的莖，維管束怎麼排列？', opts: ['散布在莖裡', '排成一圈環狀', '只在莖的外圈', '只在莖的中心'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '單子葉植物莖的維管束散布在莖裡，不排成環狀。' },
      { id: 'g7a11-q12', d: 2, sk: 'concept', n: 'g7a11-l3-c1', type: 'mc', q: '雙子葉植物莖的一個維管束裡，韌皮部和木質部的位置是？', opts: ['韌皮部在外、木質部在內', '木質部在外、韌皮部在內', '兩者左右並排', '兩者混在一起'], a: 0, oe: [null, 'xyl', 'term', 'term'],
        why: '莖的維管束：韌皮部在外側、木質部在內側，形成層在兩者中間。' },
      { id: 'g7a11-q13', d: 2, sk: 'concept', n: 'g7a11-l3-c2', type: 'mc', q: '為什麼單子葉植物的莖通常不會一年一年加粗？', opts: ['莖裡沒有形成層', '莖裡沒有木質部', '莖裡沒有韌皮部', '莖不會運送水分'], a: 0, oe: [null, 'term', 'term', 'xyl'],
        why: '讓莖加粗的是形成層；單子葉植物的莖通常沒有形成層。' },
      { id: 'g7a11-q14', d: 2, sk: 'concept', n: 'g7a11-l4-c2', type: 'mc', q: '木本莖的樹皮裡含有哪一種運輸構造？', opts: ['韌皮部', '木質部', '導管', '年輪'], a: 0, oe: [null, 'xyl', 'xyl', 'term'],
        why: '樹皮裡含有韌皮部；木質部、導管、年輪都在樹皮裡面的木材部分。' },
      { id: 'g7a11-q15', d: 1, sk: 'concept', n: 'g7a11-l4-c3', type: 'mc', q: '平常拿來做桌子的木材，大部分是莖的哪一部分？', opts: ['木質部', '韌皮部', '形成層', '樹皮'], a: 0, oe: [null, 'xyl', 'term', 'term'],
        why: '木材大部分是形成層每年向內產生、一層層累積的木質部。' },
      { id: 'g7a11-q16', d: 2, sk: 'concept', n: 'g7a11-l4-c4', type: 'mc', q: '形成層向內、向外各會產生什麼？', opts: ['向內木質部，向外韌皮部', '向內韌皮部，向外木質部', '向內樹皮，向外髓', '向內表皮，向外葉肉'], a: 0, oe: [null, 'xyl', 'term', 'term'],
        why: '形成層向內產生木質部、向外產生韌皮部，所以木質部越積越厚。' },
      { id: 'g7a11-q17', d: 1, sk: 'concept', n: 'g7a11-l4-c5', type: 'mc', q: '一圈春材加一圈秋材合起來，大約代表樹長了多久？', opts: ['一年', '一個月', '一季', '十年'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '春夏長出春材、秋冬長出秋材，合起來是一年，不是一年兩圈。' },
      { id: 'g7a11-q18', d: 2, sk: 'concept', n: 'g7a11-l4-c5', type: 'mc', q: '和秋材比較，春材的細胞有什麼特色？', opts: ['比較大、顏色比較淺', '比較小、顏色比較深', '比較小、顏色比較淺', '比較大、顏色比較深'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '春夏生長快，細胞大、顏色淺；秋冬生長慢，細胞小、顏色深。' },
      { id: 'g7a11-q19', d: 2, sk: 'concept', n: 'g7a11-l4-c5', type: 'mc', q: '熱帶雨林裡的樹，年輪通常不明顯，最主要的原因是什麼？', opts: ['四季的變化不明顯', '樹木沒有形成層', '樹木沒有木質部', '樹木長得太慢了'], a: 0, oe: [null, 'term', 'term', 'concl'],
        why: '年輪是季節造成生長快慢不同；四季差不多的地方，深淺就不明顯。' },
      { id: 'g7a11-q20', d: 1, sk: 'concept', n: 'g7a11-l4-c1', type: 'mc', q: '下列哪一種莖質地堅硬，而且能逐年變粗？', opts: ['木本莖', '草本莖', '單子葉植物的莖', '剛發芽的嫩莖'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '木本莖堅硬、有形成層能逐年變粗；草本莖比較柔軟。' },
      { id: 'g7a11-q21', d: 1, sk: 'concept', n: 'g7a11-l1-c1', type: 'tf', q: '木質部運送的是水分和礦物質，方向主要是由下往上。', a: true, oe: [null, 'xyl'],
        why: '木質部把根吸收的水分和礦物質往上送到莖和葉。' },
      { id: 'g7a11-q22', d: 1, sk: 'concept', n: 'g7a11-l4-c5', type: 'tf', q: '一棵樹每年會長出兩圈年輪。', a: false, oe: ['term', null],
        why: '一圈春材加一圈秋材才是一年，算作一圈年輪。' },
      { id: 'g7a11-q23', d: 2, sk: 'concept', n: 'g7a11-l3-c2', type: 'tf', q: '單子葉植物的莖裡也有木質部和韌皮部。', a: true, oe: [null, 'term'],
        why: '單、雙子葉植物都有維管束（木質部＋韌皮部），只是排列方式不同。' },
      { id: 'g7a11-q24', d: 2, sk: 'concept', n: 'g7a11-l2', type: 'tf', q: '葉脈裡的韌皮部比較靠近葉片的上表皮。', a: false, oe: ['xyl', null],
        why: '葉脈中木質部靠上表皮，韌皮部靠下表皮。' },
      { id: 'g7a11-q25', d: 1, sk: 'read', exp: 1, n: 'g7a11-l3', type: 'mc', q: '圖中甲、乙是兩種植物莖的橫切面。哪一個比較可能是單子葉植物的莖？', fig: F_STEMS,
        opts: ['乙', '甲', '兩個都是', '兩個都不是'], a: 0, oe: [null, 'read', 'term', 'term'],
        why: '乙的維管束散布在莖裡，是單子葉植物的特徵；甲排成環狀，是雙子葉植物。' },
      { id: 'g7a11-q26', d: 2, sk: 'read', exp: 1, n: 'g7a11-l3-c1', type: 'mc', q: '圖中的甲莖，維管束排成一圈。下列哪一種說法和甲最相符？', fig: F_STEMS,
        opts: ['它通常有形成層，能逐年加粗', '它的維管束裡沒有木質部', '它一定是單子葉植物的莖', '它的維管束只有韌皮部'], a: 0, oe: [null, 'xyl', 'read', 'xyl'],
        why: '維管束排成環狀的是雙子葉植物的莖，通常有形成層；維管束都同時有木質部和韌皮部。' },
      { id: 'g7a11-q27', d: 1, sk: 'read', exp: 1, n: 'g7a11-l2', type: 'mc', q: '圖是葉片橫切面，葉脈分成甲、乙兩部分。運送水分的是哪一部分？', fig: F_LEAF,
        opts: ['甲', '乙', '兩部分都會', '兩部分都不會'], a: 0, oe: [null, 'xyl', 'xyl', 'read'],
        why: '靠近上表皮的甲是木質部，運送水分；靠近下表皮的乙是韌皮部。' },
      { id: 'g7a11-q28', d: 2, sk: 'read', exp: 1, n: 'g7a11-l2', type: 'mc', q: '同一張葉片橫切面圖中，乙部分主要運送什麼？', fig: F_LEAF,
        opts: ['葉子製造的養分', '根吸收的水分', '空氣中的氧氣', '土壤裡的礦物質'], a: 0, oe: [null, 'xyl', 'term', 'xyl'],
        why: '乙靠近下表皮，是韌皮部，運送葉子製造的養分。' },
      { id: 'g7a11-q29', d: 1, sk: 'read', exp: 1, n: 'g7a11-l4', type: 'mc', q: '圖是木本莖的橫切面，由外往內是甲、乙、丙、丁。會分裂讓莖變粗的是哪一層？', fig: F_WOOD,
        opts: ['乙', '甲', '丙', '丁'], a: 0, oe: [null, 'read', 'xyl', 'read'],
        why: '樹皮（甲）裡面那一薄層是形成層（乙），它分裂讓莖變粗。' },
      { id: 'g7a11-q30', d: 2, sk: 'read', exp: 1, n: 'g7a11-l4-c3', type: 'mc', q: '同一張木本莖圖中，平常做成木材、而且運送水分的是哪一層？', fig: F_WOOD,
        opts: ['丙', '甲', '乙', '丁'], a: 0, oe: [null, 'xyl', 'term', 'read'],
        why: '形成層內側、一圈圈很厚的丙是木質部，也就是木材。' },
      { id: 'g7a11-q31', d: 1, sk: 'read', exp: 1, n: 'g7a11-l4-c5', type: 'mc', q: '圖是一段樹幹的橫切面，深色的線是秋材。這棵樹大約長了幾年？', fig: F_RINGS,
        opts: ['6 年', '3 年', '12 年', '10 年'], a: 0, oe: [null, 'term', 'term', 'read'],
        why: '每一條深色秋材線代表一年的結束，共 6 條，大約 6 年。' },
      { id: 'g7a11-q32', d: 3, sk: 'read', exp: 1, n: 'g7a11-l4-c5', type: 'mc', q: '圖中甲、乙兩圈年輪，哪一個說法最合理？', fig: F_RINGS,
        opts: ['乙那年長得比甲那年慢', '乙那年長得比甲那年快', '甲、乙一定是同一年長的', '乙比甲更靠近樹的中心'], a: 0, oe: [null, 'read', 'term', 'read'],
        why: '乙那圈比較窄，表示那一年長得比較慢；乙在甲的外面，是比較晚長的。' },
      { id: 'g7a11-q33', d: 3, sk: 'concl', exp: 1, n: 'g7a11-l4-c5', type: 'mc', q: '小安量了一段樹幹每一圈年輪的寬度（從中心往外數）。根據表格，哪一個推論最合理？',
        fig: { cap: '樹幹年輪寬度（數據為示意）', head: ['第幾圈', '寬度（毫米）'], rows: [['1', '4.0'], ['2', '4.2'], ['3', '1.5'], ['4', '3.9'], ['5', '4.1']] },
        opts: ['第 3 圈那一年的生長情形最差', '第 3 圈那一年的雨水一定最多', '這棵樹大約已經 10 歲', '每一年的生長情形都一樣'], a: 0, oe: [null, 'concl', 'term', 'read'],
        why: '第 3 圈最窄，那年長得最慢；表格看不出原因，不能說「一定」是雨水；5 圈大約 5 歲。' },
      { id: 'g7a11-q34', d: 2, sk: 'pred', exp: 1, n: 'g7a11-l4-c5', type: 'mc', q: '同一種樹，一棵種在雨水充足的地方、一棵種在常常乾旱的地方，其他條件相同。最可能看到什麼？',
        opts: ['雨水充足那棵的年輪比較寬', '乾旱那棵的年輪比較寬', '兩棵年輪寬度一定一樣', '乾旱那棵完全沒有年輪'], a: 0, oe: [null, 'concl', 'concl', 'term'],
        why: '水分充足長得比較快，年輪比較寬；乾旱時長得慢，年輪比較窄。' },
      { id: 'g7a11-q35', d: 2, sk: 'var', exp: 1, n: 'g7a11-l4-c5', type: 'mc', q: '小華想研究「雨量多少會不會影響年輪寬度」。下列哪一項是這個研究的操縱變因？',
        opts: ['每年下雨的量', '年輪的寬度', '樹的種類', '樹的年齡'], a: 0, oe: [null, 'var', 'var', 'var'],
        why: '故意比較的是雨量（操縱變因）；年輪寬度是量的結果（應變變因）；樹種、年齡要相同（控制變因）。' },
      { id: 'g7a11-q36', d: 3, sk: 'ctl', exp: 1, n: 'g7a11-l4-c5', type: 'mc', q: '承上，小華要比較兩地的樹。為了讓比較公平，下列哪一項最需要保持一樣？',
        opts: ['樹的種類和年齡', '兩地的雨量多少', '年輪的寬度', '量年輪的時間'], a: 0, oe: [null, 'var', 'var', 'ctl'],
        why: '只讓雨量不同，樹種和年齡要一樣，年輪寬度的差別才能歸因於雨量。' },
      { id: 'g7a11-q37', d: 3, sk: 'concl', exp: 1, n: 'g7a11-l3-c1', type: 'mc', q: '把一段莖插進紅色色水，幾小時後橫切，看到變紅的小點排成一圈。根據這個結果，下列推論何者最合理？',
        opts: ['這是雙子葉植物的莖，紅點是木質部', '這是單子葉植物的莖，紅點是木質部', '這是雙子葉植物的莖，紅點是韌皮部', '這是單子葉植物的莖，紅點是韌皮部'], a: 0, oe: [null, 'term', 'xyl', 'xyl'],
        why: '色水隨水分走木質部；紅點排成一圈，表示維管束排成環狀，是雙子葉植物的莖。' },
      { id: 'g7a11-q38', d: 2, sk: 'pred', exp: 1, n: 'g7a11-l3-c2', type: 'mc', q: '把竹子和一棵榕樹苗都種三年。三年後，哪一個的莖比較可能明顯變粗？',
        opts: ['榕樹苗的莖', '竹子的莖', '兩者變粗的程度一樣', '兩者都完全不會變粗'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '竹子是單子葉植物，通常沒有形成層；榕樹是木本的雙子葉植物，形成層讓莖逐年變粗。' },
      { id: 'g7a11-q39', d: 3, sk: 'concl', exp: 1, n: 'g7a11-l4-c5', type: 'mc', q: '下表是兩棵同種樹的年輪資料。根據表格，哪一個推論最合理？',
        fig: { cap: '兩棵樹的年輪（數據為示意）', head: ['樹', '年輪數', '平均每圈寬度（毫米）'], rows: [['甲', '20', '2.0'], ['乙', '12', '4.5']] },
        opts: ['甲樹比乙樹年紀大', '乙樹比甲樹年紀大', '甲樹的樹幹一定比較粗', '乙樹每年都長得比甲樹慢'], a: 0, oe: [null, 'read', 'concl', 'read'],
        why: '年輪數代表年齡，甲 20 圈比乙 12 圈多；乙每圈比較寬，長得比較快，樹幹也不一定比較細。' },
      { id: 'g7a11-q40', d: 3, sk: 'ctl', exp: 1, n: 'g7a11-l1-c1', type: 'mc', q: '小芸把甲枝條插進紅色色水，乙枝條（同一種、一樣大）插進清水。幾小時後橫切，只有甲出現紅點。乙這一組可以幫忙排除哪一種可能？',
        opts: ['紅點本來就是莖原有的顏色', '紅色色水不會被枝條吸收', '莖裡沒有任何維管束', '葉子完全不會散失水分'], a: 0, oe: [null, 'concl', 'concl', 'concl'],
        why: '乙是對照組：插清水的莖沒有紅點，表示甲的紅點是吸了色水造成的，不是莖本來的顏色。' }
    ]) });

  (S.exam = S.exam || {}).g7a11 = {
    qs: R([
      { id: 'g7a11-x01', d: 1, sk: 'concept', n: 'g7a11-l1-c1', type: 'mc', q: '大樹把土壤中的礦物質送到樹梢，靠的是哪一種構造？', opts: ['木質部', '韌皮部', '形成層', '樹皮'], a: 0, oe: [null, 'xyl', 'term', 'term'],
        why: '礦物質溶在水裡，跟著水分經木質部往上送。' },
      { id: 'g7a11-x02', d: 1, sk: 'concept', n: 'g7a11-l1-c2', type: 'mc', q: '甘蔗莖裡甜甜的糖分，是葉子製造後經由哪一種構造送來的？', opts: ['韌皮部', '木質部', '導管', '根毛'], a: 0, oe: [null, 'xyl', 'xyl', 'term'],
        why: '葉子製造的養分（糖）經韌皮部運送到莖儲存。' },
      { id: 'g7a11-x03', d: 1, sk: 'concept', n: 'g7a11-l3-c1', type: 'mc', q: '下列哪一種描述屬於雙子葉植物的莖？', opts: ['維管束排成環狀，有形成層', '維管束散布，沒有形成層', '沒有維管束，只有表皮', '維管束只長在葉子裡'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '雙子葉植物莖的維管束排成環狀，木質部和韌皮部之間有形成層。' },
      { id: 'g7a11-x04', d: 2, sk: 'concept', n: 'g7a11-l4-c5', type: 'mc', q: '春材和秋材的顏色、細胞大小不同，最主要是因為什麼？', opts: ['不同季節的生長快慢不同', '春材是韌皮部、秋材是木質部', '秋材是樹皮變成的', '秋天的樹不運送水分'], a: 0, oe: [null, 'xyl', 'term', 'xyl'],
        why: '春材、秋材都是木質部；季節不同，生長快慢不同，細胞大小和顏色就不同。' },
      { id: 'g7a11-x05', d: 2, sk: 'read', exp: 1, n: 'g7a11-l4-c2', type: 'mc', q: '圖中哪一層含有運送養分的韌皮部？', fig: F_WOOD, opts: ['甲', '乙', '丙', '丁'], a: 0, oe: [null, 'read', 'xyl', 'read'],
        why: '最外面的甲是樹皮，裡面含有韌皮部。' },
      { id: 'g7a11-x06', d: 2, sk: 'concept', n: 'g7a11-l2', type: 'mc', q: '把一片葉子橫切，在葉脈中靠近下表皮的部分主要運送什麼？', opts: ['葉子製造的養分', '根吸收的水分', '氧氣和二氧化碳', '土壤裡的礦物質'], a: 0, oe: [null, 'xyl', 'term', 'xyl'],
        why: '葉脈中靠下表皮的是韌皮部，運送養分。' },
      { id: 'g7a11-x07', d: 3, sk: 'concl', exp: 1, n: 'g7a11-l4-c5', type: 'mc', q: '甲、乙兩段同種樹的樹幹，甲有 15 圈年輪、乙有 9 圈，但乙比較粗。哪一個推論最合理？',
        opts: ['乙平均每年長得比甲多', '甲一定比乙粗', '乙的年紀比甲大', '兩棵樹每年長得一樣多'], a: 0, oe: [null, 'read', 'read', 'concl'],
        why: '乙年輪少（比較年輕）卻比較粗，表示平均每年長得比較多。' },
      { id: 'g7a11-x08', d: 1, sk: 'concept', n: 'g7a11-l4-c3', type: 'tf', q: '木材大部分是一層層累積的韌皮部。', a: false, oe: ['xyl', null],
        why: '木材大部分是木質部；韌皮部在樹皮裡。' },
      { id: 'g7a11-x09', d: 2, sk: 'concept', n: 'g7a11-l3-c2', type: 'tf', q: '竹子長高以後，莖通常不會再明顯變粗。', a: true, oe: [null, 'term'],
        why: '竹子是單子葉植物，莖通常沒有形成層，不會逐年加粗。' },
      { id: 'g7a11-x10', d: 2, sk: 'concept', n: 'g7a11-l1', type: 'match', q: '把構造和它的功能配起來。',
        pairs: [['木質部', '運送水分和礦物質'], ['韌皮部', '運送葉子製造的養分'], ['形成層', '細胞分裂讓莖加粗']],
        why: '木質部運水、韌皮部運養分、形成層分裂讓莖變粗。' }
    ]),
    grp: { id: 'g7a11-xG', n: 'g7a11-l4-c5', title: '樹幹橫切面的祕密',
      body: ['校園裡一棵倒下的老樹被鋸開，同學把樹幹橫切面的年輪由中心往外編號，並量出每一圈的寬度。',
        { table: { cap: '表一　樹幹年輪寬度（數據為示意）', head: ['圈號', '寬度（毫米）'], rows: [['1', '5'], ['2', '6'], ['3', '5'], ['4', '2'], ['5', '2'], ['6', '5'], ['7', '6']] } }],
      qs: R([
        { id: 'g7a11-xG1', d: 1, sk: 'read', exp: 1, n: 'g7a11-l4-c5', type: 'mc', q: '這棵樹大約活了幾年？', opts: ['7 年', '14 年', '6 年', '5 年'], a: 0, oe: [null, 'term', 'read', 'read'],
          why: '一圈年輪代表一年，表中有 7 圈。' },
        { id: 'g7a11-xG2', d: 2, sk: 'read', exp: 1, n: 'g7a11-l4-c5', type: 'mc', q: '哪兩年的生長情形最差？', opts: ['第 4、5 年', '第 1、2 年', '第 6、7 年', '第 2、3 年'], a: 0, oe: [null, 'read', 'read', 'read'],
          why: '第 4、5 圈只有 2 毫米，最窄，表示那兩年長得最慢。' },
        { id: 'g7a11-xG3', d: 3, sk: 'concl', exp: 1, n: 'g7a11-l4-c5', type: 'mc', q: '有同學說：「第 4、5 年一定是因為颱風。」為什麼這個說法不恰當？',
          opts: ['只看得出長得慢，看不出原因', '年輪寬度和生長情形無關', '第 4、5 年其實長得最好', '年輪是春天才會形成的'], a: 0, oe: [null, 'term', 'read', 'term'],
          why: '窄年輪只表示那年長得慢；可能是乾旱、寒冷或其他原因，表格沒有資料，不能下這個結論。' }
      ]) }
  };

  (S.cards = S.cards || {}).g7a11 = [
    { id: 'g7a11-F01', f: '維管束', b: '由木質部和韌皮部組成的運輸構造。', ref: 'g7a11-l1' },
    { id: 'g7a11-F02', f: '木質部', b: '運送水分和礦物質，由根往上送到莖和葉。', ref: 'g7a11-l1-c1-p0' },
    { id: 'g7a11-F03', f: '導管', b: '木質部裡中空的管子，水分在裡面往上運送。', ref: 'g7a11-l1-c1-p1' },
    { id: 'g7a11-F04', f: '韌皮部', b: '運送葉子製造的養分，方向可上可下。', ref: 'g7a11-l1-c2-p0' },
    { id: 'g7a11-F05', f: '篩管', b: '韌皮部裡運送養分的管子。', ref: 'g7a11-l1-c2-p1' },
    { id: 'g7a11-F06', f: '形成層', b: '在木質部和韌皮部之間，細胞會分裂讓莖變粗。', ref: 'g7a11-l1-c3-p0' },
    { id: 'g7a11-F07', f: '葉脈', b: '葉子裡的維管束。', ref: 'g7a11-l2-p0' },
    { id: 'g7a11-F08', f: '上表皮', b: '葉脈裡的木質部靠近這一面；韌皮部靠近下表皮。', ref: 'g7a11-l2-p1' },
    { id: 'g7a11-F09', f: '環狀', b: '雙子葉植物莖的維管束排成一圈。', ref: 'g7a11-l3-c1-p0' },
    { id: 'g7a11-F10', f: '散布', b: '單子葉植物莖的維管束散在莖裡，不排成一圈。', ref: 'g7a11-l3-c2-p0' },
    { id: 'g7a11-F11', f: '外側', b: '莖的維管束中，韌皮部在外側、木質部在內側。', ref: 'g7a11-l3-c1-p1' },
    { id: 'g7a11-F12', f: '加粗', b: '單子葉植物通常沒有形成層，莖不會逐年加粗。', ref: 'g7a11-l3-c2-p1' },
    { id: 'g7a11-F13', f: '木本莖', b: '質地堅硬、能逐年變粗的莖，例如樹幹。', ref: 'g7a11-l4-c1-p0' },
    { id: 'g7a11-F14', f: '草本莖', b: '質地比較柔軟的莖。', ref: 'g7a11-l4-c1-p0' },
    { id: 'g7a11-F15', f: '樹皮', b: '木本莖最外面的部分，裡面含有韌皮部。', ref: 'g7a11-l4-c2-p0' },
    { id: 'g7a11-F16', f: '木材', b: '大部分是一層層累積的木質部。', ref: 'g7a11-l4-c3-p0' },
    { id: 'g7a11-F17', f: '向內', b: '形成層往內產生新的木質部，往外產生韌皮部。', ref: 'g7a11-l4-c4-p0' },
    { id: 'g7a11-F18', f: '春材', b: '春夏長出的木質部，細胞大、顏色淺。', ref: 'g7a11-l4-c5-p0' },
    { id: 'g7a11-F19', f: '秋材', b: '秋冬長出的木質部，細胞小、顏色深。', ref: 'g7a11-l4-c5-p1' },
    { id: 'g7a11-F20', f: '年輪', b: '一圈春材加一圈秋材代表一年，可推算樹齡。', ref: 'g7a11-l4-c5' }
  ];

  // 🧫 figtap：底圖畫在 svg（不含外層 <svg>，元件自己包 viewBox）；pins 間距 ≥ 50
  var T_WOOD = '<circle cx="200" cy="150" r="130" fill="#8b5a2b"/><circle cx="200" cy="150" r="112" fill="#6fb24a"/><circle cx="200" cy="150" r="106" fill="#f3dfb8"/><g fill="none" stroke="#c9a46a" stroke-width="3"><circle cx="200" cy="150" r="88"/><circle cx="200" cy="150" r="66"/><circle cx="200" cy="150" r="44"/></g><circle cx="200" cy="150" r="22" fill="#fff7e0" stroke="#c9a46a"/>';
  var T_LEAF = '<rect x="0" y="38" width="400" height="18" fill="#cfe8b0" stroke="#5a8f3a"/><rect x="0" y="56" width="400" height="188" fill="#e8f5d8"/><rect x="0" y="244" width="400" height="18" fill="#cfe8b0" stroke="#5a8f3a"/><path d="M130 150 A70 70 0 0 1 270 150 Z" fill="#7fb0e6" stroke="#263445"/><path d="M130 150 A70 70 0 0 0 270 150 Z" fill="#f2b36b" stroke="#263445"/>';
  var T_STEMS = '<circle cx="110" cy="150" r="90" fill="#e8f5d8" stroke="#5a8f3a" stroke-width="3"/><circle cx="290" cy="150" r="90" fill="#e8f5d8" stroke="#5a8f3a" stroke-width="3"/><g fill="#4f7fbf"><circle cx="170" cy="150" r="9"/><circle cx="152" cy="192" r="9"/><circle cx="110" cy="210" r="9"/><circle cx="68" cy="192" r="9"/><circle cx="50" cy="150" r="9"/><circle cx="68" cy="108" r="9"/><circle cx="110" cy="90" r="9"/><circle cx="152" cy="108" r="9"/><circle cx="255" cy="105" r="7"/><circle cx="310" cy="95" r="7"/><circle cx="340" cy="135" r="7"/><circle cx="335" cy="185" r="7"/><circle cx="300" cy="215" r="7"/><circle cx="250" cy="195" r="7"/><circle cx="240" cy="150" r="7"/><circle cx="275" cy="130" r="7"/><circle cx="315" cy="160" r="7"/><circle cx="270" cy="175" r="7"/></g>';
  var P_WOOD = [{ id: 'bark', x: 200, y: 29, n: '樹皮' }, { id: 'camb', x: 309, y: 150, n: '形成層' }, { id: 'xyl', x: 135, y: 190, n: '木質部' }, { id: 'pith', x: 200, y: 150, n: '髓' }];
  (S.ia = S.ia || {}).g7a11 = [
    { id: 'g7a11-s01', d: 1, kind: 'sim', sim: 'figtap', mode: 'tap', vb: [400, 300], alt: '木本莖橫切面示意圖', svg: T_WOOD, pins: P_WOOD, a: 'camb',
      q: '這是木本莖的橫切面。點出會分裂、讓樹幹一年一年變粗的那一層。', why: '樹皮裡面那一薄層是形成層，它向內產生木質部、向外產生韌皮部，莖就變粗。' },
    { id: 'g7a11-s02', d: 1, kind: 'sim', sim: 'figtap', mode: 'tap', vb: [400, 300], alt: '木本莖橫切面示意圖', svg: T_WOOD, pins: P_WOOD, a: 'xyl',
      q: '同一張圖：點出拿來做木材、也負責運送水分的部分。', why: '形成層裡面一圈圈很厚的部分是木質部，也就是木材，負責運水。' },
    { id: 'g7a11-s03', d: 2, kind: 'sim', sim: 'figtap', mode: 'tap', vb: [400, 300], alt: '葉片橫切面示意圖（上面是上表皮）', svg: T_LEAF,
      pins: [{ id: 'up', x: 70, y: 47, n: '上表皮' }, { id: 'xyl', x: 200, y: 110, n: '木質部' }, { id: 'phl', x: 200, y: 190, n: '韌皮部' }, { id: 'low', x: 330, y: 253, n: '下表皮' }], a: 'xyl',
      q: '這是葉片的橫切面（上面是上表皮）。點出葉脈中運送水分的部分。', why: '葉脈中靠近上表皮的是木質部，運水；靠近下表皮的是韌皮部，運養分。' },
    { id: 'g7a11-s04', d: 1, kind: 'sim', sim: 'figtap', mode: 'tap', vb: [400, 300], alt: '兩種莖的橫切面示意圖', svg: T_STEMS,
      pins: [{ id: 'di', x: 110, y: 150, n: '雙子葉植物的莖' }, { id: 'mono', x: 290, y: 150, n: '單子葉植物的莖' }], a: 'mono',
      q: '左右是兩種莖的橫切面。點出單子葉植物的莖。', why: '單子葉植物莖的維管束散布在莖裡；雙子葉植物的排成一圈。' }
  ];
})(window.DATA_SCIENCE);
