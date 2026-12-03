/* 國一自然 g7a13〈七上 3-3 人體內物質的運輸〉— S-C3 包（2026-12-03）。
 * 內容用自己的話寫；脈搏等數據都是虛構示意，不寫人體正常範圍數字、不給醫療建議。小魚尾鰭實驗以模擬為主，題目帶「善待實驗動物」。
 * 選擇題資料一律把正解寫在第一個，R() 再照順序輪流移到不同位置。
 * 循環路徑 link 題（s01～s04）的正解邊集合，test/sci-verify/g7a13.js 另外用「依序經過的地方」獨立寫一份比對。 */
window.DATA_SCIENCE = window.DATA_SCIENCE || { units: [], alts: {} };
(function (S) {
  // 正解位置輪流：第 k 題 mc 往右轉 k % 選項數 格（oe 跟著轉）
  function R(qs) { var k = 0; qs.forEach(function (q) { if (q.type !== 'mc') return; var n = q.opts.length, s = k++ % n; if (!s) return; q.opts = q.opts.slice(n - s).concat(q.opts.slice(0, n - s)); q.oe = q.oe.slice(n - s).concat(q.oe.slice(0, n - s)); q.a = (q.a + s) % n; }); return qs; }
  var SVG = '<svg xmlns="http://www.w3.org/2000/svg" ';
  // 心臟（面對我們的人）：左上甲＝右心房、右上乙＝左心房、左下丙＝右心室、右下丁＝左心室
  var F_HEART = SVG + 'viewBox="0 0 260 230" width="260" height="230" role="img" aria-label="心臟示意圖（面對我們的人）：左上甲、右上乙、左下丙、右下丁；圖的左邊是人體右側"><path d="M130 40 C90 10 30 30 40 90 C48 140 100 180 130 205 C160 180 212 140 220 90 C230 30 170 10 130 40 Z" fill="#f4b6b0" stroke="#b03a3a" stroke-width="3"/><g stroke="#b03a3a" stroke-width="2"><line x1="130" y1="40" x2="130" y2="205"/><line x1="42" y1="98" x2="218" y2="98"/></g><g font-size="16" font-weight="700" fill="#263445" text-anchor="middle"><text x="88" y="78">甲</text><text x="172" y="78">乙</text><text x="96" y="140">丙</text><text x="164" y="140">丁</text></g><g font-size="12" fill="#263445"><text x="4" y="224">人體右側</text><text x="206" y="224">人體左側</text></g></svg>';
  // 小魚尾鰭血管：甲（粗）→ 分成三條細的乙 → 匯成丙（粗）；箭頭是血流方向
  var F_FISH = SVG + 'viewBox="0 0 300 140" width="300" height="140" role="img" aria-label="小魚尾鰭血管示意圖：箭頭是血流方向，血液由甲流進三條細的乙，再匯流到丙"><g fill="none" stroke-linecap="round"><path d="M10 70 H90" stroke="#d64545" stroke-width="10"/><path d="M90 70 L150 30 L210 70 M90 70 H210 M90 70 L150 110 L210 70" stroke="#e57373" stroke-width="3"/><path d="M210 70 H290" stroke="#9c2f2f" stroke-width="10"/></g><g fill="#263445"><path d="M52 62 L64 70 L52 78 Z"/><path d="M248 62 L260 70 L248 78 Z"/></g><g font-size="15" font-weight="700" fill="#263445" text-anchor="middle"><text x="45" y="52">甲</text><text x="150" y="64">乙</text><text x="255" y="52">丙</text></g></svg>';
  var T_PULSE = { cap: '小華的脈搏紀錄（數據為示意）', head: ['時間', '脈搏次數（每 15 秒）'], rows: [['運動前', '18'], ['跑步後立刻', '30'], ['休息 5 分鐘後', '21']] };

  S.units.push({ id: 'g7a13', no: 13, label: '七上 3-3', title: '人體內物質的運輸', keys: ['運輸'], pending: '待課本核對',
    src: ['國家教育研究院《十二年國民基本教育課程綱要 自然科學領域》學習內容 Db-Ⅳ-2（人體循環系統的構造與功能）',
      '國家教育研究院「雙語詞彙、學術名詞暨辭書資訊網」生物學、解剖學名詞（心房 atrium、心室 ventricle、瓣膜 valve、肺循環 pulmonary circulation、體循環 systemic circulation、組織液 tissue fluid、淋巴 lymph）',
      '彰化縣芳苑國中、田中高中國中部、二水國中 115 學年度七年級自然科學領域課程計畫（康軒；章節名、實驗 3-3-1 心音與脈搏、3-3-2 觀察小魚尾鰭的血液流動）'],
    e0: 'circ',
    lessons: [
      { id: 'g7a13-l1', s: 0, title: '循環系統', keys: ['循環系統'], children: [
        { id: 'g7a13-l1-c1', s: 1, title: '心血管系統', keys: ['心血管'], points: [
          { t: '心血管系統由心臟、血管和血液組成。', cands: [{ w: '心臟', core: true, s: 22 }, { w: '血液', core: true, s: 23 }] }] },
        { id: 'g7a13-l1-c2', s: 2, title: '淋巴系統', keys: ['淋巴'], points: [
          { t: '淋巴系統由淋巴管、淋巴結和淋巴組成。', cands: [{ w: '淋巴管', core: true, s: 24 }, { w: '淋巴結', core: true, s: 25 }] }] }] },
      { id: 'g7a13-l2', s: 3, title: '心臟', keys: ['心臟'], children: [
        { id: 'g7a13-l2-c1', s: 4, title: '位置與構造', keys: ['構造'], points: [
          { t: '心臟位在胸腔中央偏左，主要由心肌構成。', cands: [{ w: '胸腔', s: 26 }, { w: '心肌', core: true, s: 27 }] },
          { t: '心臟有四個腔室：左心房、左心室、右心房、右心室。', cands: [{ w: '左心室', core: true, s: 28 }, { w: '右心房', core: true, s: 29 }] }] },
        { id: 'g7a13-l2-c2', s: 5, title: '心房與心室', keys: ['心房', '心室'], points: [
          { t: '心房接收流回心臟的血液，心室把血液送出心臟。', cands: [{ w: '流回', core: true, s: 30 }, { w: '送出', core: true, s: 31 }] },
          { t: '心室壁比心房壁厚，其中左心室的壁最厚，要把血液送到全身。', cands: [{ w: '左心室', s: 28 }, { w: '全身', core: true, s: 32 }] }] },
        { id: 'g7a13-l2-c3', s: 6, title: '瓣膜', keys: ['瓣膜'], points: [
          { t: '心房與心室之間、心室與動脈之間都有瓣膜，可以防止血液倒流。', cands: [{ w: '倒流', core: true, s: 33, alts: ['逆流'] }] }] },
        { id: 'g7a13-l2-c4', s: 7, title: '心跳與脈搏', keys: ['心跳', '脈搏'], points: [
          { t: '心臟規律的收縮和舒張叫心跳。', cands: [{ w: '收縮', core: true, s: 34 }, { w: '舒張', core: true, s: 35 }] },
          { t: '動脈隨著心跳一脹一縮叫脈搏，脈搏次數和心跳次數相同。', cands: [{ w: '動脈', s: 36 }, { w: '相同', core: true, s: 37 }] },
          { t: '在手腕靠拇指那一側可以摸到脈搏；用聽診器可以聽到心音。', cands: [{ w: '手腕', s: 38 }, { w: '聽診器', core: true, s: 39 }] }] }] },
      { id: 'g7a13-l3', s: 8, title: '血管', keys: ['血管'], children: [
        { id: 'g7a13-l3-c1', s: 9, title: '動脈', keys: ['動脈'], points: [
          { t: '動脈把血液帶離心臟，管壁厚、有彈性。', cands: [{ w: '帶離', core: true, s: 40 }, { w: '彈性', core: true, s: 41 }] },
          { t: '動脈不一定含充氧血，例如肺動脈裡流的是缺氧血。', cands: [{ w: '肺動脈', core: true, s: 42 }, { w: '缺氧血', core: true, s: 43 }] }] },
        { id: 'g7a13-l3-c2', s: 10, title: '靜脈', keys: ['靜脈'], points: [
          { t: '靜脈把血液送回心臟，管壁比動脈薄。', cands: [{ w: '送回', core: true, s: 44 }] },
          { t: '四肢的靜脈裡有瓣膜，可以防止血液倒流。', cands: [{ w: '四肢', s: 45 }, { w: '瓣膜', core: true, s: 46 }, { w: '倒流', s: 33 }] }] },
        { id: 'g7a13-l3-c3', s: 11, title: '微血管', keys: ['微血管'], points: [
          { t: '微血管是最細的血管，管壁只有一層細胞。', cands: [{ w: '一層細胞', core: true, s: 47 }] },
          { t: '血液和組織細胞在微血管交換養分、氧氣和廢物。', cands: [{ w: '交換', core: true, s: 48 }] },
          { t: '血液流動的方向：動脈 → 微血管 → 靜脈。', cands: [{ w: '動脈', s: 36 }, { w: '靜脈', core: true, s: 49 }] }] }] },
      { id: 'g7a13-l4', s: 12, title: '血液', keys: ['血液'], children: [
        { id: 'g7a13-l4-c1', s: 13, title: '血漿', keys: ['血漿'], points: [
          { t: '血漿是血液中的液體，大部分是水，可以運送養分、廢物和激素。', cands: [{ w: '廢物', core: true, s: 51 }, { w: '激素', s: 50 }] }] },
        { id: 'g7a13-l4-c2', s: 14, title: '紅血球', keys: ['紅血球'], points: [
          { t: '紅血球含有血紅素，負責運送氧氣；人類成熟的紅血球沒有細胞核。', cands: [{ w: '血紅素', core: true, s: 52 }, { w: '細胞核', core: true, s: 53 }] }] },
        { id: 'g7a13-l4-c3', s: 15, title: '白血球', keys: ['白血球'], points: [
          { t: '白血球有細胞核，能對抗入侵的病原體。', cands: [{ w: '細胞核', s: 53 }, { w: '病原體', core: true, s: 54 }] }] },
        { id: 'g7a13-l4-c4', s: 16, title: '血小板', keys: ['血小板'], points: [
          { t: '血小板是細胞的碎片，受傷時幫助血液凝固止血。', cands: [{ w: '碎片', s: 55 }, { w: '凝固', core: true, s: 56 }] }] }] },
      { id: 'g7a13-l5', s: 17, title: '血液循環', keys: ['循環'], children: [
        { id: 'g7a13-l5-c1', s: 18, title: '肺循環', keys: ['肺循環'], points: [
          { t: '肺循環：右心室 → 肺動脈 → 肺部微血管 → 肺靜脈 → 左心房。', cands: [{ w: '右心室', core: true, s: 57 }, { w: '左心房', core: true, s: 58 }] },
          { t: '血液流經肺部時放出二氧化碳、得到氧氣，由缺氧血變成充氧血。', cands: [{ w: '二氧化碳', s: 59 }, { w: '充氧血', core: true, s: 60 }] }] },
        { id: 'g7a13-l5-c2', s: 19, title: '體循環', keys: ['體循環'], points: [
          { t: '體循環：左心室 → 主動脈 → 全身微血管 → 大靜脈 → 右心房。', cands: [{ w: '主動脈', core: true, s: 61 }, { w: '大靜脈', core: true, s: 62 }] },
          { t: '血液流經全身組織時，把氧氣和養分交給細胞，帶走二氧化碳和廢物。', cands: [{ w: '二氧化碳', s: 59 }, { w: '廢物', s: 51 }] }] }] },
      { id: 'g7a13-l6', s: 20, title: '組織液與淋巴', keys: ['組織液', '淋巴'], points: [
        { t: '血漿從微血管滲出到細胞之間，成為組織液。', cands: [{ w: '滲出', s: 65 }, { w: '組織液', core: true, s: 64 }] },
        { t: '組織液進入淋巴管就成為淋巴，淋巴最後流回靜脈。', cands: [{ w: '淋巴管', s: 24 }, { w: '靜脈', s: 49 }] },
        { t: '淋巴結裡有很多白血球，能過濾病原體。', cands: [{ w: '淋巴結', s: 25 }, { w: '過濾', core: true, s: 66 }] },
        { t: '組織液和淋巴裡通常沒有紅血球。', cands: [{ w: '紅血球', core: true, s: 67 }] }] }
    ],
    quiz: R([
      { id: 'g7a13-q01', d: 1, sk: 'concept', n: 'g7a13-l1', type: 'mc', q: '人體的循環系統包含哪兩大部分？', opts: ['心血管系統和淋巴系統', '消化系統和呼吸系統', '神經系統和內分泌系統', '骨骼系統和肌肉系統'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '循環系統＝心血管系統（心臟、血管、血液）＋淋巴系統。' },
      { id: 'g7a13-q02', d: 1, sk: 'concept', n: 'g7a13-l2-c1', type: 'mc', q: '心臟主要由哪一種組織構成，能不停地收縮？', opts: ['心肌', '骨骼', '軟骨', '脂肪'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '心臟主要由心肌構成，能規律地收縮、舒張。' },
      { id: 'g7a13-q03', d: 1, sk: 'concept', n: 'g7a13-l2-c2', type: 'mc', q: '心臟的四個腔室中，負責把血液送出心臟的是哪一種？', opts: ['心室', '心房', '瓣膜', '微血管'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '心房接收流回來的血液，心室把血液送出去。' },
      { id: 'g7a13-q04', d: 2, sk: 'concept', n: 'g7a13-l2-c2', type: 'mc', q: '心臟四個腔室中，哪一個的壁最厚？', opts: ['左心室', '右心室', '左心房', '右心房'], a: 0, oe: [null, 'circ', 'term', 'term'],
        why: '左心室要把血液送到全身，路最遠，所以壁最厚。' },
      { id: 'g7a13-q05', d: 2, sk: 'concept', n: 'g7a13-l2-c3', type: 'mc', q: '心臟裡瓣膜的功能是什麼？', opts: ['防止血液倒流', '製造新的血球', '讓心臟跳得更快', '過濾血液裡的廢物'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '瓣膜像單向門，讓血液只往一個方向流。' },
      { id: 'g7a13-q06', d: 1, sk: 'concept', n: 'g7a13-l2-c4', type: 'mc', q: '在手腕摸到的「脈搏」，是哪一種血管隨著心跳搏動？', opts: ['動脈', '靜脈', '微血管', '淋巴管'], a: 0, oe: [null, 'vessel', 'term', 'term'],
        why: '心臟每收縮一次，動脈就跟著一脹一縮，這就是脈搏。' },
      { id: 'g7a13-q07', d: 2, sk: 'concept', n: 'g7a13-l2-c4', type: 'mc', q: '一個健康的人安靜時，脈搏次數和心跳次數的關係是？', opts: ['兩者相同', '脈搏比較多', '心跳比較多', '兩者沒有關係'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '脈搏是心跳推動血液造成的，所以次數和心跳相同。' },
      { id: 'g7a13-q08', d: 1, sk: 'concept', n: 'g7a13-l3-c1', type: 'mc', q: '動脈指的是哪一種血管？', opts: ['把血液帶離心臟的血管', '把血液送回心臟的血管', '管壁只有一層細胞的血管', '裡面一定流充氧血的血管'], a: 0, oe: [null, 'vessel', 'term', 'vessel'],
        why: '動脈是依「離開心臟」來分的，不是看裡面的血有沒有氧。' },
      { id: 'g7a13-q09', d: 2, sk: 'concept', n: 'g7a13-l3-c1', type: 'mc', q: '肺動脈裡流的是哪一種血？', opts: ['缺氧血', '充氧血', '淋巴', '組織液'], a: 0, oe: [null, 'vessel', 'term', 'term'],
        why: '肺動脈把右心室的缺氧血送到肺；它是動脈，裡面卻是缺氧血。' },
      { id: 'g7a13-q10', d: 2, sk: 'concept', n: 'g7a13-l3-c2', type: 'mc', q: '四肢的靜脈裡有瓣膜，主要的好處是什麼？', opts: ['防止血液倒流', '讓血液流得更快', '把氧氣交給細胞', '製造新的白血球'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '靜脈的血壓比較低，瓣膜防止血液倒流，幫助血液流回心臟。' },
      { id: 'g7a13-q11', d: 1, sk: 'concept', n: 'g7a13-l3-c3', type: 'mc', q: '哪一種血管的管壁只有一層細胞，方便交換物質？', opts: ['微血管', '動脈', '靜脈', '淋巴管'], a: 0, oe: [null, 'vessel', 'vessel', 'term'],
        why: '微血管最細、管壁只有一層細胞，物質容易進出。' },
      { id: 'g7a13-q12', d: 1, sk: 'concept', n: 'g7a13-l4-c2', type: 'mc', q: '血液中負責運送氧氣的是什麼？', opts: ['紅血球', '白血球', '血小板', '血漿'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '紅血球含有血紅素，能運送氧氣。' },
      { id: 'g7a13-q13', d: 1, sk: 'concept', n: 'g7a13-l4-c4', type: 'mc', q: '受傷流血時，幫助血液凝固的是什麼？', opts: ['血小板', '紅血球', '白血球', '血漿'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '血小板是細胞碎片，能幫助血液凝固止血。' },
      { id: 'g7a13-q14', d: 1, sk: 'concept', n: 'g7a13-l4-c3', type: 'mc', q: '血液中能對抗病原體的是什麼？', opts: ['白血球', '紅血球', '血小板', '血紅素'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '白血球能對抗入侵的病原體。' },
      { id: 'g7a13-q15', d: 2, sk: 'concept', n: 'g7a13-l4-c1', type: 'mc', q: '血液中運送養分、廢物和激素的液體部分叫什麼？', opts: ['血漿', '組織液', '淋巴', '血紅素'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '血漿是血液中的液體，大部分是水，運送養分、廢物和激素。' },
      { id: 'g7a13-q16', d: 2, sk: 'concept', n: 'g7a13-l5-c1', type: 'mc', q: '肺循環中，血液從右心室出發，最後回到哪裡？', opts: ['左心房', '右心房', '左心室', '主動脈'], a: 0, oe: [null, 'circ', 'circ', 'circ'],
        why: '右心室 → 肺動脈 → 肺 → 肺靜脈 → 左心房。' },
      { id: 'g7a13-q17', d: 2, sk: 'concept', n: 'g7a13-l5-c2', type: 'mc', q: '體循環中，左心室收縮後，血液先進入哪一條血管？', opts: ['主動脈', '肺動脈', '大靜脈', '肺靜脈'], a: 0, oe: [null, 'circ', 'circ', 'circ'],
        why: '左心室 → 主動脈 → 全身；肺動脈接的是右心室。' },
      { id: 'g7a13-q18', d: 3, sk: 'concept', n: 'g7a13-l5-c1', type: 'mc', q: '血液流經肺部微血管後，會發生什麼改變？', opts: ['由缺氧血變成充氧血', '由充氧血變成缺氧血', '紅血球全部變成白血球', '血液全部變成組織液'], a: 0, oe: [null, 'vessel', 'term', 'term'],
        why: '在肺部放出二氧化碳、得到氧氣，缺氧血變成充氧血。' },
      { id: 'g7a13-q19', d: 2, sk: 'concept', n: 'g7a13-l6', type: 'mc', q: '血漿滲出微血管到細胞之間成為組織液；組織液再流進另一種管子後，叫做什麼？', opts: ['淋巴', '血漿', '血液', '尿液'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '組織液進入淋巴管就叫淋巴。' },
      { id: 'g7a13-q20', d: 2, sk: 'concept', n: 'g7a13-l6', type: 'mc', q: '淋巴最後會流回哪裡？', opts: ['靜脈', '動脈', '心室', '肺泡'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '淋巴管最後匯入靜脈，淋巴又回到血液。' },
      { id: 'g7a13-q21', d: 3, sk: 'concept', n: 'g7a13-l6', type: 'mc', q: '一般情形下，比較組織液、淋巴和血液，哪一個說法正確？', opts: ['只有血液含有紅血球', '三者都含有紅血球', '只有淋巴含有紅血球', '只有組織液含有紅血球'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '紅血球太大，通常不會滲出微血管，所以組織液和淋巴裡通常沒有紅血球。' },
      { id: 'g7a13-q22', d: 1, sk: 'concept', n: 'g7a13-l3-c1', type: 'tf', q: '動脈裡流的一定都是充氧血。', a: false, oe: ['vessel', null],
        why: '肺動脈裡流的是缺氧血；動脈是依「離開心臟」來分的。' },
      { id: 'g7a13-q23', d: 1, sk: 'concept', n: 'g7a13-l4-c2', type: 'tf', q: '人類成熟的紅血球沒有細胞核。', a: true, oe: [null, 'term'],
        why: '人類成熟的紅血球沒有細胞核；白血球有細胞核。' },
      { id: 'g7a13-q24', d: 2, sk: 'concept', n: 'g7a13-l5-c2', type: 'tf', q: '體循環的血液從左心室出發，最後回到右心房。', a: true, oe: [null, 'circ'],
        why: '左心室 → 主動脈 → 全身 → 大靜脈 → 右心房。' },
      { id: 'g7a13-q25', d: 2, sk: 'concept', n: 'g7a13-l2-c2', type: 'tf', q: '心房的壁比心室的壁厚。', a: false, oe: ['term', null],
        why: '心室要把血液送出去，壁比心房厚。' },
      { id: 'g7a13-q26', d: 1, sk: 'read', exp: 1, n: 'g7a13-l2-c2', type: 'mc', q: '圖是面對我們的人的心臟示意圖。把血液送往全身的腔室是哪一個？', fig: F_HEART,
        opts: ['丁', '甲', '乙', '丙'], a: 0, oe: [null, 'read', 'read', 'circ'],
        why: '面對我們的人，心臟的左邊在圖的右邊；右下的丁是左心室，把血液送往全身。' },
      { id: 'g7a13-q27', d: 2, sk: 'read', exp: 1, n: 'g7a13-l5-c1', type: 'mc', q: '同一張心臟圖中，從肺靜脈流回來的血液，最先進入哪一個腔室？', fig: F_HEART,
        opts: ['乙', '甲', '丙', '丁'], a: 0, oe: [null, 'read', 'circ', 'circ'],
        why: '肺靜脈接左心房；圖的右上（人體左側）乙是左心房。' },
      { id: 'g7a13-q28', d: 1, sk: 'read', exp: 1, n: 'g7a13-l3-c3', type: 'mc', q: '用顯微鏡觀察小魚尾鰭，血管示意如圖，箭頭是血流方向。哪一段是微血管？', fig: F_FISH,
        opts: ['乙', '甲', '丙', '三段都是'], a: 0, oe: [null, 'vessel', 'vessel', 'read'],
        why: '乙最細，是連接動脈和靜脈的微血管。觀察完要把小魚放回水中，善待實驗動物。' },
      { id: 'g7a13-q29', d: 3, sk: 'read', exp: 1, n: 'g7a13-l3-c1', type: 'mc', q: '同一張小魚尾鰭圖中，甲最可能是哪一種血管？', fig: F_FISH,
        opts: ['動脈', '靜脈', '微血管', '淋巴管'], a: 0, oe: [null, 'vessel', 'vessel', 'term'],
        why: '血液由甲流出、分成許多細的微血管，是從粗分到細的動脈；由細匯成粗的丙是靜脈。' },
      { id: 'g7a13-q30', d: 1, sk: 'safe', exp: 1, n: 'g7a13-l3-c3', type: 'mc', q: '觀察小魚尾鰭的血液流動時，哪一個做法最恰當？',
        opts: ['用溼棉花包住魚身，觀察完盡快放回水中', '把小魚放在乾燥的玻片上晾乾再看', '用手用力壓住小魚不讓牠動', '觀察完把小魚丟在桌上'], a: 0, oe: [null, 'safe', 'safe', 'safe'],
        why: '魚離開水會缺氧：用溼棉花保持溼潤、盡快觀察完放回水中，要善待實驗動物。' },
      { id: 'g7a13-q31', d: 2, sk: 'read', exp: 1, n: 'g7a13-l2-c4', type: 'mc', q: '根據表格，小華跑步後立刻量，每分鐘脈搏大約幾次？', fig: T_PULSE,
        opts: ['120 次', '30 次', '60 次', '90 次'], a: 0, oe: [null, 'calc', 'calc', 'calc'],
        why: '表上是每 15 秒的次數，1 分鐘是 15 秒的 4 倍：30 × 4＝120 次。' },
      { id: 'g7a13-q32', d: 2, sk: 'concl', exp: 1, n: 'g7a13-l2-c4', type: 'mc', q: '根據同一個脈搏紀錄表，哪一個說法最恰當？', fig: T_PULSE,
        opts: ['休息後的脈搏仍比運動前快', '跑步後脈搏變慢了', '休息後脈搏比運動前還慢', '運動和脈搏快慢沒有關係'], a: 0, oe: [null, 'read', 'read', 'concl'],
        why: '休息 5 分鐘後是 21 次，還比運動前的 18 次多，還沒完全回到運動前。' },
      { id: 'g7a13-q33', d: 2, sk: 'var', exp: 1, n: 'g7a13-l2-c4', type: 'mc', q: '小華想知道「跑步的時間長短會不會影響脈搏」。這個實驗的操縱變因是哪一個？',
        opts: ['每次跑幾分鐘', '跑完後的脈搏次數', '量脈搏的人', '跑步的場地'], a: 0, oe: [null, 'var', 'ctl', 'var'],
        why: '故意改的是跑幾分鐘（操縱變因）；脈搏次數是量的結果（應變變因）。' },
      { id: 'g7a13-q34', d: 2, sk: 'ctl', exp: 1, n: 'g7a13-l2-c4', type: 'mc', q: '承上，為了公平比較，下列哪一項最需要保持一樣？',
        opts: ['跑步的速度', '跑步的時間', '跑完後的脈搏', '實驗的結論'], a: 0, oe: [null, 'var', 'var', 'concl'],
        why: '只改跑步時間，其他會影響脈搏的條件（例如跑的速度）都要一樣。' },
      { id: 'g7a13-q35', d: 2, sk: 'var', exp: 1, n: 'g7a13-l2-c4', type: 'mc', q: '實驗「運動前後的脈搏變化」中，應變變因是哪一個？',
        opts: ['每分鐘的脈搏次數', '有沒有運動', '受測同學的年齡', '量脈搏的位置'], a: 0, oe: [null, 'var', 'var', 'var'],
        why: '跟著改變、拿來量的是脈搏次數；有沒有運動是操縱變因。' },
      { id: 'g7a13-q36', d: 3, sk: 'ctl', exp: 1, n: 'g7a13-l2-c4', type: 'mc', q: '小明只量自己一個人、量一次，就說「運動後脈搏一定變快」。怎麼改進最好？',
        opts: ['多找幾位同學、重複量幾次', '只量運動後，不必量運動前', '改量自己的身高', '換成量呼吸的次數'], a: 0, oe: [null, 'ctl', 'var', 'var'],
        why: '一個人一次可能是巧合；要有運動前的數據比較，並多人、多次重複，結論才可靠。' },
      { id: 'g7a13-q37', d: 2, sk: 'read', exp: 1, n: 'g7a13-l6', type: 'mc', q: '表中的乙最可能是哪一種液體？',
        fig: { cap: '三種液體的比較（依課本內容整理）', head: ['液體', '有沒有紅血球', '在哪裡'], rows: [['甲', '有', '血管裡'], ['乙', '沒有', '細胞之間'], ['丙', '沒有', '淋巴管裡']] },
        opts: ['組織液', '血液', '淋巴', '血漿'], a: 0, oe: [null, 'read', 'read', 'term'],
        why: '在細胞之間、沒有紅血球的是組織液。' },
      { id: 'g7a13-q38', d: 3, sk: 'read', exp: 1, n: 'g7a13-l3', type: 'mc', q: '根據表格，甲、乙、丙依序最可能是哪三種血管？',
        fig: { cap: '三種血管的比較（示意）', head: ['血管', '管壁厚度', '血流速度'], rows: [['甲', '最厚', '最快'], ['乙', '最薄（一層細胞）', '最慢'], ['丙', '比甲薄', '比甲慢']] },
        opts: ['動脈、微血管、靜脈', '靜脈、微血管、動脈', '動脈、靜脈、微血管', '微血管、動脈、靜脈'], a: 0, oe: [null, 'vessel', 'read', 'read'],
        why: '動脈管壁最厚、血流最快；微血管只有一層細胞、血流最慢；靜脈介於中間。' },
      { id: 'g7a13-q39', d: 3, sk: 'pred', exp: 1, n: 'g7a13-l5', type: 'mc', q: '如果左心室收縮的力量變弱，最先受影響的是哪一條路線？',
        opts: ['送到全身的體循環', '送到肺部的肺循環', '淋巴流回靜脈', '組織液的形成'], a: 0, oe: [null, 'circ', 'term', 'term'],
        why: '左心室是體循環的起點，把血液經主動脈送到全身。' },
      { id: 'g7a13-q40', d: 1, sk: 'read', exp: 1, n: 'g7a13-l2-c4', type: 'mc', q: '下表是四位同學安靜時 1 分鐘的脈搏。誰的脈搏最慢？',
        fig: { cap: '安靜時 1 分鐘的脈搏（數據為示意）', head: ['同學', '脈搏（次）'], rows: [['甲', '72'], ['乙', '64'], ['丙', '80'], ['丁', '76']] },
        opts: ['乙', '甲', '丙', '丁'], a: 0, oe: [null, 'read', 'read', 'read'],
        why: '乙 1 分鐘 64 次，最少，脈搏最慢。' }
    ]) });

  (S.exam = S.exam || {}).g7a13 = {
    qs: R([
      { id: 'g7a13-x01', d: 1, sk: 'concept', n: 'g7a13-l3-c2', type: 'mc', q: '從全身流回心臟的血，是經由哪一種血管運送？', opts: ['靜脈', '動脈', '微血管', '淋巴管'], a: 0, oe: [null, 'vessel', 'term', 'term'],
        why: '靜脈把血液送回心臟。' },
      { id: 'g7a13-x02', d: 1, sk: 'concept', n: 'g7a13-l4-c2', type: 'mc', q: '紅血球裡能和氧結合的物質叫什麼？', opts: ['血紅素', '血小板', '血漿', '激素'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '紅血球含有血紅素，能和氧結合，運送氧氣。' },
      { id: 'g7a13-x03', d: 1, sk: 'concept', n: 'g7a13-l2-c4', type: 'mc', q: '在手腕上數脈搏的次數，可以推知什麼？', opts: ['心跳的次數', '呼吸的次數', '血液的多少', '體溫的高低'], a: 0, oe: [null, 'breath', 'term', 'term'],
        why: '脈搏次數和心跳次數相同。' },
      { id: 'g7a13-x04', d: 2, sk: 'concept', n: 'g7a13-l5-c1', type: 'mc', q: '下列哪一條是肺循環正確的順序？',
        opts: ['右心室→肺動脈→肺→肺靜脈→左心房', '左心室→主動脈→肺→肺靜脈→右心房', '右心房→肺靜脈→肺→肺動脈→左心室', '右心室→肺靜脈→肺→肺動脈→左心房'], a: 0, oe: [null, 'circ', 'circ', 'circ'],
        why: '肺循環由右心室出發，經肺動脈到肺，再由肺靜脈回到左心房。' },
      { id: 'g7a13-x05', d: 2, sk: 'concept', n: 'g7a13-l6', type: 'mc', q: '淋巴結裡有很多白血球，主要的功能是什麼？', opts: ['過濾病原體', '製造紅血球', '運送氧氣', '讓血液凝固'], a: 0, oe: [null, 'term', 'term', 'term'],
        why: '淋巴結裡的白血球能過濾、對抗病原體。' },
      { id: 'g7a13-x06', d: 2, sk: 'calc', n: 'g7a13-l2-c4', type: 'mc', q: '小美量 30 秒的脈搏是 38 次（數據為示意），她每分鐘的脈搏約幾次？', opts: ['76 次', '38 次', '19 次', '152 次'], a: 0, oe: [null, 'calc', 'calc', 'calc'],
        why: '1 分鐘是 30 秒的 2 倍：38 × 2＝76 次。' },
      { id: 'g7a13-x07', d: 3, sk: 'concl', exp: 1, n: 'g7a13-l3-c3', type: 'mc', q: '觀察小魚尾鰭時，看到某條血管裡的血球一個接一個排成一列通過。根據這個現象，最合理的推論是？',
        opts: ['這是微血管，管子非常細', '這是動脈，血流最快', '這是靜脈，管壁最厚', '這是淋巴管，沒有血球'], a: 0, oe: [null, 'vessel', 'vessel', 'term'],
        why: '微血管很細，血球只能排成一列通過。' },
      { id: 'g7a13-x08', d: 1, sk: 'concept', n: 'g7a13-l4-c3', type: 'tf', q: '白血球是血液中數量最多的血球。', a: false, oe: ['term', null],
        why: '數量最多的是紅血球；白血球比紅血球少很多。' },
      { id: 'g7a13-x09', d: 2, sk: 'concept', n: 'g7a13-l3-c2', type: 'tf', q: '肺靜脈裡流的是充氧血。', a: true, oe: [null, 'vessel'],
        why: '血液在肺部得到氧氣，經肺靜脈回到左心房，所以肺靜脈是充氧血。' },
      { id: 'g7a13-x10', d: 2, sk: 'concept', n: 'g7a13-l5-c2', type: 'order', q: '把體循環的路線排好（從左心室出發）。',
        items: ['左心室', '主動脈', '全身各處的微血管', '大靜脈', '右心房'], why: '左心室 → 主動脈 → 全身微血管 → 大靜脈 → 右心房。' }
    ]),
    grp: { id: 'g7a13-xG', n: 'g7a13-l2-c4', title: '跑步前後的脈搏',
      body: ['小組 4 位同學先安靜坐 5 分鐘量脈搏，再原地跑步 2 分鐘後立刻量，每次都數 15 秒。',
        { table: { cap: '表一　每 15 秒的脈搏次數（數據為示意）', head: ['同學', '運動前', '運動後'], rows: [['甲', '18', '28'], ['乙', '17', '30'], ['丙', '19', '27'], ['丁', '20', '31']] } }],
      qs: R([
        { id: 'g7a13-xG1', d: 1, sk: 'read', exp: 1, n: 'g7a13-l2-c4', type: 'mc', q: '跑步後，哪一位同學 15 秒的脈搏次數最多？', opts: ['丁', '甲', '乙', '丙'], a: 0, oe: [null, 'read', 'read', 'read'],
          why: '運動後那一欄，丁 31 次最多。' },
        { id: 'g7a13-xG2', d: 2, sk: 'calc', exp: 1, n: 'g7a13-l2-c4', type: 'mc', q: '甲同學運動後，每分鐘的脈搏約幾次？', opts: ['112 次', '28 次', '56 次', '72 次'], a: 0, oe: [null, 'calc', 'calc', 'read'],
          why: '15 秒 28 次，1 分鐘是 15 秒的 4 倍：28 × 4＝112 次。' },
        { id: 'g7a13-xG3', d: 3, sk: 'concl', exp: 1, n: 'g7a13-l2-c4', type: 'mc', q: '根據表一，哪一個結論最恰當？',
          opts: ['這 4 位同學跑步後脈搏都變快', '所有人跑步後脈搏都會加倍', '跑得越久，脈搏一定越快', '脈搏變快是因為心跳變慢'], a: 0, oe: [null, 'concl', 'concl', 'term'],
          why: '只能說這 4 位同學都變快；沒有人加倍，也沒有比較跑步時間長短。' }
      ]) }
  };

  (S.cards = S.cards || {}).g7a13 = [
    { id: 'g7a13-F01', f: '心血管系統', b: '由心臟、血管和血液組成。', ref: 'g7a13-l1-c1-p0' },
    { id: 'g7a13-F02', f: '淋巴系統', b: '由淋巴管、淋巴結和淋巴組成。', ref: 'g7a13-l1-c2-p0' },
    { id: 'g7a13-F03', f: '心肌', b: '構成心臟的肌肉，能規律地收縮。', ref: 'g7a13-l2-c1-p0' },
    { id: 'g7a13-F04', f: '心房', b: '接收流回心臟的血液。', ref: 'g7a13-l2-c2-p0' },
    { id: 'g7a13-F05', f: '心室', b: '把血液送出心臟；左心室的壁最厚。', ref: 'g7a13-l2-c2-p0' },
    { id: 'g7a13-F06', f: '瓣膜', b: '防止血液倒流的構造。', ref: 'g7a13-l2-c3-p0' },
    { id: 'g7a13-F07', f: '心跳', b: '心臟規律的收縮和舒張。', ref: 'g7a13-l2-c4-p0' },
    { id: 'g7a13-F08', f: '脈搏', b: '動脈隨心跳一脹一縮，次數和心跳相同。', ref: 'g7a13-l2-c4-p1' },
    { id: 'g7a13-F09', f: '動脈', b: '把血液帶離心臟的血管，管壁厚、有彈性。', ref: 'g7a13-l3-c1-p0' },
    { id: 'g7a13-F10', f: '肺動脈', b: '從右心室通往肺的動脈，裡面是缺氧血。', ref: 'g7a13-l3-c1-p1' },
    { id: 'g7a13-F11', f: '靜脈', b: '把血液送回心臟的血管，管壁比動脈薄。', ref: 'g7a13-l3-c2-p0' },
    { id: 'g7a13-F12', f: '微血管', b: '最細的血管，管壁只有一層細胞。', ref: 'g7a13-l3-c3-p0' },
    { id: 'g7a13-F13', f: '血漿', b: '血液中的液體，運送養分、廢物和激素。', ref: 'g7a13-l4-c1-p0' },
    { id: 'g7a13-F14', f: '紅血球', b: '含血紅素、運送氧氣；成熟時沒有細胞核。', ref: 'g7a13-l4-c2-p0' },
    { id: 'g7a13-F15', f: '白血球', b: '有細胞核，能對抗入侵的病原體。', ref: 'g7a13-l4-c3-p0' },
    { id: 'g7a13-F16', f: '血小板', b: '細胞的碎片，幫助血液凝固止血。', ref: 'g7a13-l4-c4-p0' },
    { id: 'g7a13-F17', f: '肺循環', b: '右心室→肺動脈→肺→肺靜脈→左心房。', ref: 'g7a13-l5-c1-p0' },
    { id: 'g7a13-F18', f: '體循環', b: '左心室→主動脈→全身→大靜脈→右心房。', ref: 'g7a13-l5-c2-p0' },
    { id: 'g7a13-F19', f: '組織液', b: '血漿滲出微血管、在細胞之間的液體。', ref: 'g7a13-l6-p0' },
    { id: 'g7a13-F20', f: '淋巴結', b: '裡面有很多白血球，能過濾病原體。', ref: 'g7a13-l6-p2' }
  ];

  // 🔗 link 循環路徑（圖的左邊＝人體右側，跟課本心臟圖一樣）；🧫 figtap 心臟
  var N = { lung: { id: 'lung', t: '肺', x: 400, y: 45 }, pa: { id: 'pa', t: '肺動脈', x: 150, y: 120 }, pv: { id: 'pv', t: '肺靜脈', x: 650, y: 120 },
    ra: { id: 'ra', t: '右心房', x: 300, y: 200 }, la: { id: 'la', t: '左心房', x: 500, y: 200 }, rv: { id: 'rv', t: '右心室', x: 300, y: 290 }, lv: { id: 'lv', t: '左心室', x: 500, y: 290 },
    vc: { id: 'vc', t: '大靜脈', x: 130, y: 340 }, ao: { id: 'ao', t: '主動脈', x: 670, y: 340 }, body: { id: 'body', t: '全身各處', x: 400, y: 415 } };
  var nodes = function (ks) { return ks.map(function (k) { return N[k]; }); };
  var LOOP = [['ra', 'rv'], ['rv', 'pa'], ['pa', 'lung'], ['lung', 'pv'], ['pv', 'la'], ['la', 'lv'], ['lv', 'ao'], ['ao', 'body'], ['body', 'vc'], ['vc', 'ra']];
  var T_HEART = '<path d="M200 70 C150 25 60 45 75 125 C85 185 160 240 200 280 C240 240 315 185 325 125 C340 45 250 25 200 70 Z" fill="#f4b6b0" stroke="#b03a3a" stroke-width="4"/><g stroke="#b03a3a" stroke-width="3"><line x1="200" y1="70" x2="200" y2="280"/><line x1="78" y1="155" x2="322" y2="155"/></g><g font-size="14" fill="#263445"><text x="6" y="292">人體右側</text><text x="338" y="292">人體左側</text></g>';
  var P_HEART = [{ id: 'ra', x: 140, y: 110, n: '右心房' }, { id: 'la', x: 260, y: 110, n: '左心房' }, { id: 'rv', x: 160, y: 200, n: '右心室' }, { id: 'lv', x: 240, y: 200, n: '左心室' }];
  (S.ia = S.ia || {}).g7a13 = [
    { id: 'g7a13-s01', d: 1, kind: 'sim', sim: 'link', mode: 'set', alt: '肺循環連線圖', nodes: nodes(['lung', 'pa', 'pv', 'la', 'rv', 'ao']),
      edges: [['rv', 'pa'], ['pa', 'lung'], ['lung', 'pv'], ['pv', 'la']],
      q: '用箭頭連出「肺循環」：血液從右心室出發，最後回到心臟。（有一個框用不到）', why: '肺循環：右心室 → 肺動脈 → 肺 → 肺靜脈 → 左心房。主動脈屬於體循環。' },
    { id: 'g7a13-s02', d: 1, kind: 'sim', sim: 'link', mode: 'set', alt: '體循環連線圖', nodes: nodes(['lv', 'ao', 'body', 'vc', 'ra', 'pa']),
      edges: [['lv', 'ao'], ['ao', 'body'], ['body', 'vc'], ['vc', 'ra']],
      q: '用箭頭連出「體循環」：血液從左心室出發，最後回到心臟。（有一個框用不到）', why: '體循環：左心室 → 主動脈 → 全身各處 → 大靜脈 → 右心房。肺動脈屬於肺循環。' },
    { id: 'g7a13-s03', d: 2, kind: 'sim', sim: 'link', mode: 'set', alt: '血液循環一整圈連線圖', nodes: nodes(['lung', 'pa', 'pv', 'ra', 'la', 'rv', 'lv', 'vc', 'ao', 'body']), edges: LOOP,
      q: '把血液在全身跑一整圈的路線連起來（包含心房流到心室）。', why: '右心房 → 右心室 → 肺動脈 → 肺 → 肺靜脈 → 左心房 → 左心室 → 主動脈 → 全身 → 大靜脈 → 右心房。' },
    { id: 'g7a13-s04', d: 2, kind: 'sim', sim: 'link', mode: 'mc', alt: '血液循環路線圖', nodes: nodes(['lung', 'pa', 'pv', 'ra', 'la', 'rv', 'lv', 'vc', 'ao', 'body']), show: LOOP,
      q: '看圖中的循環路線。下列哪一條血管裡流的是缺氧血？', opts: ['肺動脈', '肺靜脈', '主動脈'], a: 0,
      why: '肺動脈把右心室的血送到肺，還沒拿到氧，是缺氧血；肺靜脈、主動脈都是充氧血。' },
    { id: 'g7a13-s05', d: 1, kind: 'sim', sim: 'figtap', mode: 'tap', vb: [400, 300], alt: '心臟示意圖（面對我們的人）', svg: T_HEART, pins: P_HEART, a: 'lv',
      q: '這是面對我們的人的心臟（圖的左邊是人體右側）。點出把血液送到全身的腔室。', why: '左心室把血液送進主動脈、到全身；它在人體左側，也就是圖的右下。' },
    { id: 'g7a13-s06', d: 2, kind: 'sim', sim: 'figtap', mode: 'tap', vb: [400, 300], alt: '心臟示意圖（面對我們的人）', svg: T_HEART, pins: P_HEART, a: 'la',
      q: '同一張心臟圖：點出從肺回來的血液最先流進的腔室。', why: '肺靜脈把充氧血送回左心房（圖的右上）。' },
    { id: 'g7a13-s07', d: 2, kind: 'sim', sim: 'figtap', mode: 'tap', vb: [400, 300], alt: '心臟示意圖（面對我們的人）', svg: T_HEART, pins: P_HEART, a: 'ra',
      q: '同一張心臟圖：點出接收全身流回來的血液的腔室。', why: '大靜脈把全身流回來的缺氧血送進右心房（圖的左上）。' }
  ];

  // 🧮 程式題 pulse：先選每分鐘脈搏，再倒推數幾秒、數到幾次；單數題問運動前後每分鐘差幾次
  (S.gens = S.gens || {}).g7a13 = [
    { k: 'pulse', d: 2, n: 5, sk: 'calc', f: function (r, H, i) {
      var sec = H.pick(r, [10, 15, 20, 30]), per = 60 / sec, cnt = function (x) { return H.fmt(x) + ' 次'; };
      if (i % 2 === 0) {
        var bpm = H.ri(r, Math.ceil(60 / per), Math.floor(100 / per)) * per, c = bpm / per;
        return H.Q('小安安靜坐好，在手腕上數脈搏 ' + sec + ' 秒，數到 ' + c + ' 次（數據為示意）。他每分鐘的脈搏大約幾次？',
          '1 分鐘＝60 秒，是 ' + sec + ' 秒的 ' + per + ' 倍：' + c + ' × ' + per + '＝' + bpm + '（次）。',
          H.mc(bpm, [[c, 'calc'], [c * sec, 'calc'], [c * (per === 2 ? 4 : 2), 'calc'], [c + 60, 'calc'], [c * 10, 'calc']], cnt),
          { v: { mode: 'rate', sec: sec, c: c }, n: 'g7a13-l2-c4' });
      }
      var b1 = H.ri(r, Math.ceil(60 / per), Math.floor(90 / per)) * per, b2 = b1 + H.ri(r, Math.ceil(20 / per), Math.floor(60 / per)) * per, c1 = b1 / per, c2 = b2 / per;
      return H.Q('小安運動前數脈搏 ' + sec + ' 秒是 ' + c1 + ' 次，跑步後立刻再數 ' + sec + ' 秒是 ' + c2 + ' 次（數據為示意）。跑步後每分鐘的脈搏比運動前多了幾次？',
        '運動前每分鐘 ' + c1 + ' × ' + per + '＝' + b1 + ' 次，運動後 ' + c2 + ' × ' + per + '＝' + b2 + ' 次，多了 ' + b2 + '－' + b1 + '＝' + (b2 - b1) + ' 次。',
        H.mc(b2 - b1, [[c2 - c1, 'calc'], [b2, 'read'], [b1, 'read'], [(c2 - c1) * (per === 2 ? 4 : 2), 'calc'], [c1 + c2, 'calc']], cnt),
        { v: { mode: 'diff', sec: sec, c1: c1, c2: c2 }, n: 'g7a13-l2-c4' });
    } }
  ];
})(window.DATA_SCIENCE);
