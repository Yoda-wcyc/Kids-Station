/* 🌏 國一社會・七上地理 第1章〈認識位置與地圖〉（g7ag1）── S0 樣本單元，內容作者照抄這個檔的結構（2026-12-03）。
   格式說明在 social7/s7-core.js 檔頭；規格 docs/G7_SOCIAL_SPEC.md §4、§5、§10、§11。寫完跑：node test/j1-social.test.js g7ag1（0 failed 才算交件）。
   內容：相對／絕對位置、八方位與指北針、網格座標、經緯線（赤道、本初經線）、地圖要素、比例尺大小與換算、電子地圖。
   查核：每個年份、「數字＋單位」都要對得到 facts 一條（測試會擋）；虛構的材料與計算題 facts 寫「虛構情境」。地點經緯度見 geo/places.js。
   checked 還沒填＝準備中（F 包校對後填 { by, at }）。

   其他科會用到、這個單元沒示範的寫法（照抄改內容）：
     { id: 'g7ah4-p14', type: 'order', tl: true, q: '把下面的事件照發生先後拖到時間軸上。',
       items: [{ t: '事件甲', y: '1684' }, { t: '事件乙', y: '1874' }, { t: '事件丙', y: '1885' }], why: '…一句因果…' }   // items 照正確先後寫；年份要在 facts 裡
     { set: 's1', mat: [{ src: '改寫後的史料文字', from: '依《○○》改寫｜出處網址', orig: false }, '補充說明一段'],
       qs: [{ id: 'g7ah4-p28', type: 'mc', … }, { id: 'g7ah4-p29', type: 'tf', … }, { id: 'g7ah4-p30', type: 'match', … }] }
     { id: 'g7ag5-p12', type: 'mc', q: '…', fig: { chart: { type: 'climate', st: '臺北', y: '1991–2020 平年值', from: '交通部中央氣象署 https://www.cwa.gov.tw/', t: [12 個月氣溫], r: [12 個月雨量] } }, opts: […], a: 0, why: '…' }
     { chart: { type: 'pyramid', y: '2024 年底', from: '…', unit: '%', lv: ['0–4', '5–9', …], m: […], f: […] } }   // 男左女右、級距一樣
*/
(function () {
  'use strict';
  var TW = { map: 'tw' };
  // 題目出處（src）：一手來源＋網址＋年份；定義、換算題沒有外部數據，寫明本站自編（見 chk）
  var CG = '十二年國教社會領域課綱 地Aa-IV-1 全球經緯度座標系統、地Aa-IV-3 臺灣地理位置（教育部，2018）https://www.naer.edu.tw/upload/1/16/doc/819/十二年國民基本教育課程綱要國民中小學暨普通型高級中等校-社會領域.pdf',
    MAP = '內政部《政府機關（構）編印地圖作業規則》第 3 條（2008）https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0060099',
    NLSC = '內政部國土測繪中心「國土測繪圖資服務雲」https://maps.nlsc.gov.tw/（2026 查閱）',
    TROP = '農業部〈夏至〉https://www.moa.gov.tw/ws.php?id=2507782（2026 查閱）',
    DEF = '本站自編定義題（方位、比例尺與換算，無外部數據；課綱 地Aa-IV-1）', FAKE = '本站自繪示意圖（虛構情境）';
  function L(id, n, lon, lat, area) { return { id: id, n: n, lon: lon, lat: lat, area: area ? 1 : 0 }; }
  var WL = [{ lat: 0, t: '赤道', c: '#c2410c' }, { lon: 0, t: '本初經線', c: '#8350d6' }];
  var WORLD = { map: 'world', grid: 30, lines: WL };
  var C = { au: L('au', '澳洲', 135, -25, 1), br: L('br', '巴西', -50, -10, 1), ca: L('ca', '加拿大', -100, 55, 1), jp: L('jp', '日本', 138, 36, 1) };

  // 網格示意圖（geo 示意圖 fig：自己畫 svg 片段＋marks 標甲乙）：A～D 欄、1～4 列，一格 100×80
  function lines(cols, rows, x0, y0, cw, rh) {
    var s = '', i, ln = function (a, b, c, d) { return '<line x1="' + a + '" y1="' + b + '" x2="' + c + '" y2="' + d + '" stroke="#8a7d63" stroke-width="2"/>'; };
    var tx = function (x, y, t) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="22" font-weight="700" fill="#263445">' + t + '</text>'; };
    for (i = 0; i <= cols; i++) s += ln(x0 + i * cw, y0, x0 + i * cw, y0 + rows * rh);
    for (i = 0; i <= rows; i++) s += ln(x0, y0 + i * rh, x0 + cols * cw, y0 + i * rh);
    for (i = 0; i < cols; i++) s += tx(x0 + i * cw + cw / 2, y0 - 14, 'ABCD'.charAt(i));
    for (i = 0; i < rows; i++) s += tx(x0 - 24, y0 + i * rh + rh / 2 + 8, i + 1);
    return s;
  }
  function GRID(cellName, t) {
    var x = 60 + 'ABCD'.indexOf(cellName.charAt(0)) * 100 + 50, y = 50 + (+cellName.charAt(1) - 1) * 80 + 40;
    return { svg: '<rect x="60" y="50" width="400" height="320" fill="#fffaf0"/>' + lines(4, 4, 60, 50, 100, 80), w: 500, h: 400, compass: false,
      alt: '網格圖：上方是欄 A 到 D，左邊是列 1 到 4，圖上標了' + t, marks: [{ p: { id: 'm', x: x, y: y }, t: t }] };
  }
  // 題組材料用的完整 SVG（國語閱讀 body 區塊 {svg, cap, alt}）：虛構的海風鎮，A～D 欄、1～3 列
  var TOWN = (function () {
    var ic = function (c, r, e, n) { var x = 60 + 'ABCD'.indexOf(c) * 100 + 50, y = 50 + (r - 1) * 80 + 34; return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="28">' + e + '</text><text x="' + x + '" y="' + (y + 28) + '" text-anchor="middle" font-size="17" font-weight="700" fill="#263445">' + n + '</text>'; };
    return '<svg viewBox="0 0 500 320" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="50" width="400" height="240" fill="#eef7e8"/>' + lines(4, 3, 60, 50, 100, 80) +
      ic('A', 2, '🏫', '學校') + ic('D', 2, '🚉', '車站') + ic('C', 1, '🌳', '公園') + ic('B', 3, '📚', '圖書館') +
      '<text x="478" y="30" text-anchor="middle" font-size="18" font-weight="700" fill="#c2410c">北↑</text></svg>';
  })();
  // 虛構經緯度圖（測驗題組）：東經 10、20、30 度，北緯 10、20、30 度
  var GRAT = (function () {
    var X = function (lon) { return 60 + (lon - 5) / 30 * 400; }, Y = function (lat) { return 40 + (35 - lat) / 30 * 260; }, s = '';
    [10, 20, 30].forEach(function (v) {
      s += '<line x1="' + X(v) + '" y1="30" x2="' + X(v) + '" y2="310" stroke="#8350d6" stroke-width="2"/><text x="' + X(v) + '" y="332" text-anchor="middle" font-size="16" fill="#8350d6">東經' + v + '°</text>';
      s += '<line x1="50" y1="' + Y(v) + '" x2="470" y2="' + Y(v) + '" stroke="#c2410c" stroke-width="2"/><text x="30" y="' + (Y(v) + 6) + '" text-anchor="middle" font-size="16" fill="#c2410c">北緯' + v + '°</text>';
    });
    [['甲', 20, 20], ['乙', 30, 10], ['丙', 10, 30]].forEach(function (p) { s += '<circle cx="' + X(p[1]) + '" cy="' + Y(p[2]) + '" r="10" fill="#2b8fd6"/><text x="' + (X(p[1]) + 16) + '" y="' + (Y(p[2]) - 10) + '" font-size="22" font-weight="800" fill="#263445">' + p[0] + '</text>'; });
    return '<svg viewBox="0 0 500 345" xmlns="http://www.w3.org/2000/svg"><rect x="50" y="30" width="420" height="280" fill="#e8f4ff"/>' + s + '</svg>';
  })();
  var SCALE3 = { chart: { type: 'bar', y: '虛構情境', from: '本站自編（虛構情境）', unit: '公里', x: ['甲圖', '乙圖', '丙圖'], s: [{ n: '圖上 1 公分代表的實際距離', v: [0.5, 5, 50] }] } };
  var SCALE_USE = { chart: { type: 'bar', y: '虛構情境', from: '本站自編（虛構情境）', unit: '公里', x: ['學校平面圖', '市區地圖', '全島地圖'], s: [{ n: '圖上 1 公分代表的實際距離', v: [0.1, 1, 10] }] } };

  S7.add({
    id: 'g7ag1',
    title: '認識位置與地圖',
    chk: [],
    learn: [
      { t: '相對位置與絕對位置', p: '說「學校在車站的東邊」，是拿別的地方當參考點來描述，叫相對位置，參考點換了，說法就跟著變。用經緯度說出的位置，全世界只有一個答案，不會因為參考點不同而改變，叫絕對位置。' },
      { t: '方位與指北針', p: '常用的方位有東、西、南、北，再加上東北、東南、西北、西南，合稱八方位。地圖上有指北針時，箭頭指的就是北方。沒有指北針時，通常把地圖的上方當作北方；有指北針時以指北針為準。', fig: { map: 'tw', names: ['taipei', 'hualien', 'kaohsiung'] } },
      { t: '網格座標與經緯線', p: '把地圖畫成棋盤般的格子，用「欄的字母＋列的數字」說出位置，叫網格座標。地球上的經線連接南北極，緯線和赤道平行；緯度從赤道 0 度往南北各到 90 度，經度從本初經線 0 度往東西各到 180 度。', fig: WORLD },
      { t: '地圖要素與比例尺', p: '一張地圖通常有圖名、方位、比例尺、圖例。比例尺說明圖上距離和實際距離的比例：圖上 1 公分代表的實際距離越短，比例尺越大，畫的範圍越小、內容越詳細。', fig: SCALE3 },
      { t: '電子地圖', p: '手機和電腦上的電子地圖可以放大縮小、搜尋地點、規畫路線，還能配合衛星定位顯示自己在哪裡。放大時比例尺變大、看到的範圍變小；縮小時正好相反。' },
      { t: '這章怎麼考', p: '常見題型：看地圖說方位、用網格或經緯度找位置、比較比例尺大小、換算實際距離。讀圖時先找指北針，再看比例尺和圖例。試試看下面這一題（不計分）：',
        demo: { type: 'mc', q: '地圖上指北針的箭頭，指的是哪一個方位？', opts: ['北方', '南方', '東方', '西方'], a: 0, why: '指北針的箭頭指向北方；先找出北方，其他方位就能跟著判斷。' } }
    ],
    practice: [
      // ---- 第 1 組 p01～p10：基本概念 ----
      { id: 'g7ag1-p01', type: 'mc', q: '用「學校在車站的東邊」來描述學校，是哪一種位置？', opts: ['相對位置', '絕對位置', '網格座標'], a: 0, why: '拿另一個地方（車站）當參考點來說明，是相對位置。', src: CG },
      { id: 'g7ag1-p02', type: 'tf', q: '絕對位置會因為選的參考點不同而改變。', a: false, why: '會隨參考點改變的是相對位置；用經緯度表示的絕對位置只有一個答案。', src: CG },
      { id: 'g7ag1-p03', type: 'mc', q: '八方位裡，介於北方和東方中間的是哪一個方位？', opts: ['東北', '西北', '東南', '西南'], a: 0, why: '北和東的中間叫東北；說的時候先說東西、再說南北。', src: DEF },
      { id: 'g7ag1-p04', type: 'tf', q: '依內政部規定，政府機關編印的地圖要標示方位。', a: true, why: '內政部規定政府機關編印的地圖要有圖名、比例尺、方位指示、圖例等；讀圖時先找指北針判斷方位。', src: MAP },
      { id: 'g7ag1-p05', type: 'tap', q: '圖上寫出了臺北。點出在臺北「正南方」的圓圈。', fig: { map: 'tw', names: ['taipei'] }, pins: ['hualien', 'kaohsiung', 'taichung'], a: 'hualien', why: '這個圓圈和臺北差不多在同一條南北線上，是臺北正南方的花蓮；另外兩個在西南方。', src: NLSC },
      { id: 'g7ag1-p06', type: 'tap', q: '點出在臺灣本島「西方」海上的群島。', fig: TW, pins: ['penghu', 'ludao', 'guishan'], a: 'penghu', why: '澎湖群島在本島西邊的臺灣海峽上；綠島在東南方，龜山島在東北方。', src: NLSC },
      { id: 'g7ag1-p07', type: 'match', q: '把地圖要素和它的功用配起來。', pairs: [['圖名', '說明這張地圖畫的是什麼'], ['指北針', '指出地圖上的北方'], ['比例尺', '換算圖上和實際的距離'], ['圖例', '說明地圖符號代表的意思']], why: '圖名、方位、比例尺、圖例是地圖的基本要素，讀圖前先看這四樣。', src: MAP },
      { id: 'g7ag1-p08', type: 'mc', q: '在地圖上看到一個不認識的符號，要去哪裡查它的意思？', opts: ['圖例', '圖名', '比例尺', '指北針'], a: 0, why: '圖例列出每個符號代表的東西，看不懂符號就查圖例。', src: MAP },
      { id: 'g7ag1-p09', type: 'drag', q: '把「基隆」「高雄」「花蓮」拖到地圖上對的位置。', fig: TW, pins: ['keelung', 'kaohsiung', 'hualien'],
        items: [{ t: '基隆', to: 'keelung' }, { t: '高雄', to: 'kaohsiung' }, { t: '花蓮', to: 'hualien' }], why: '基隆在本島北端、高雄在西南部、花蓮在東部；先想它在臺灣的哪一方。', src: NLSC },
      { id: 'g7ag1-p10', type: 'mc', q: '經線和緯線的方向，哪一個說法正確？', opts: ['經線南北向、緯線東西向', '經線東西向、緯線南北向', '兩種線都是南北向', '兩種線都是東西向'], a: 0, why: '經線連接南北極，是南北向；緯線和赤道平行，是東西向。', src: CG },
      // ---- 第 2 組 p11～p20：判讀（地圖、圖表） ----
      { id: 'g7ag1-p11', type: 'mc', q: '地圖上的甲位在臺灣本島的哪一方？', fig: { map: 'tw', marks: [{ p: 'lanyu', t: '甲' }] }, opts: ['東南方', '西南方', '東北方', '西北方'], a: 0, why: '甲是蘭嶼，在本島南端東邊的海上，所以在本島的東南方。', src: NLSC },
      { id: 'g7ag1-p12', type: 'mc', q: '這張網格圖上的甲在哪一格？', fig: GRID('C2', '甲'), opts: ['C2', 'B3', 'A2', 'C4'], a: 0, why: '先看上方的字母（欄），再看左邊的數字（列）：甲在 C 欄第 2 列，是 C2。', src: FAKE },
      { id: 'g7ag1-p13', type: 'tap', q: '點出在「南半球」的圓圈。', fig: WORLD, pins: [C.au, C.jp, C.ca], a: 'au', why: '赤道以南是南半球；這個圓圈在澳洲，位在赤道南邊。', src: CG },
      { id: 'g7ag1-p14', type: 'tap', q: '點出在「西半球」、也在「北半球」的圓圈。', fig: WORLD, pins: [C.au, C.br, C.ca, C.jp], a: 'ca', why: '本初經線以西是西半球、赤道以北是北半球；加拿大兩個條件都符合，巴西在南半球。', src: CG },
      { id: 'g7ag1-p15', type: 'mc', q: '圖表是三張地圖上 1 公分代表的實際距離。哪一張地圖的比例尺最大？', fig: SCALE3, opts: ['甲圖', '乙圖', '丙圖'], a: 0, why: '圖上 1 公分代表的實際距離越短，比例尺越大；甲圖最短，所以比例尺最大。', src: FAKE },
      { id: 'g7ag1-p16', type: 'mc', q: '同一張圖表裡，哪一張地圖最適合用來看整個臺灣的輪廓？', fig: SCALE3, opts: ['丙圖', '乙圖', '甲圖'], a: 0, why: '看大範圍要用小比例尺；丙圖 1 公分代表的距離最長，比例尺最小、範圍最大。', src: FAKE },
      { id: 'g7ag1-p17', type: 'puzzle', q: '把澎湖、金門、綠島拼回地圖上原來的位置。', fig: TW,
        pieces: [{ id: 'penghu', t: '澎湖', shape: { tw: 'penghu' } }, { id: 'kinmen', t: '金門', shape: { tw: 'kinmen' } }, { id: 'ludao', t: '綠島', shape: { tw: 'ludao' } }], why: '金門最西、靠近中國大陸；澎湖在臺灣海峽；綠島在本島東南方的太平洋上。', src: NLSC },
      { id: 'g7ag1-p18', type: 'drag', q: '北回歸線（約北緯 23.5 度）通過嘉義縣和花蓮縣。把「嘉義」「花蓮」拖到地圖上的圓圈。', fig: { map: 'tw', lines: [{ lat: 23.44, t: '北回歸線', c: '#e5484d' }] },
        pins: ['chiayi', 'hualien', 'taipei', 'kaohsiung'], items: [{ t: '嘉義', to: 'chiayi' }, { t: '花蓮', to: 'hualien' }], why: '紅線是北回歸線：嘉義在西部、靠近紅線；花蓮在東部。另外兩個是臺北、高雄。', src: TROP },
      { id: 'g7ag1-p19', type: 'mc', q: '下面哪一種情況，最適合用「絕對位置」來描述？', opts: ['回報海上漁船的位置', '約同學在校門口旁見面', '告訴朋友超商在家隔壁'], a: 0, why: '海上沒有明顯的參考物，用經緯度說出的絕對位置最準確。', src: CG },
      { id: 'g7ag1-p20', type: 'mc', q: '電子地圖放大時，畫面會怎麼改變？', opts: ['範圍變小、內容變詳細', '範圍變大、內容變詳細', '範圍變小、內容變簡略', '範圍變大、內容變簡略'], a: 0, why: '放大就是比例尺變大：看到的範圍變小，但細節變多。', src: DEF },
      // ---- 第 3 組 p21～p30：綜合（含 1 組題組） ----
      { id: 'g7ag1-p21', type: 'order', q: '把下面的地圖依「比例尺」由大到小排列。', items: ['學校平面圖', '鄉鎮地圖', '臺灣全圖', '世界地圖'], why: '範圍越小的地圖比例尺越大：學校最小、世界最大。', src: DEF },
      { id: 'g7ag1-p22', type: 'mc', q: '一張地圖的比例尺是 1：50,000，圖上 2 公分代表實際多遠？', opts: ['1 公里', '10 公里', '100 公尺', '500 公尺'], a: 0, why: '2 公分 × 50,000 ＝ 100,000 公分，也就是 1 公里。', src: DEF },
      { id: 'g7ag1-p23', type: 'tap', q: '點出經度是 0 度、緯度也是 0 度的地方。', fig: WORLD, pins: [L('o', '甲', 0, 0), L('e90', '乙', 90, 0), L('n60', '丙', 0, 60)], a: 'o', why: '赤道和本初經線交會的地方，經度、緯度都是 0 度。', src: CG },
      { id: 'g7ag1-p24', type: 'mc', q: '小華說：「我家在學校的西北方。」那麼學校在小華家的哪一方？', opts: ['東南方', '西北方', '東北方', '西南方'], a: 0, why: '方位是相對的：甲在乙的西北方，乙就在甲的東南方。', src: DEF },
      { id: 'g7ag1-p25', type: 'match', q: '把位置的說法和它屬於的類型配起來。', pairs: [['北緯 25 度、東經 121.5 度', '絕對位置'], ['在臺灣海峽的東邊', '相對位置'], ['地圖網格的 B3 格', '網格座標']], why: '經緯度是絕對位置；拿別的地方當參考是相對位置；字母加數字是網格座標。', src: CG },
      { id: 'g7ag1-p26', type: 'mc', q: '下面哪一個是電子地圖比紙本地圖方便的地方？', opts: ['可以搜尋地點和路線', '完全不需要用到電', '比例尺固定不能改', '不必看圖例就懂符號'], a: 0, why: '電子地圖能搜尋、縮放、規畫路線；但要有電，符號也一樣要看圖例。', src: NLSC },
      { id: 'g7ag1-p27', type: 'tf', q: '比例尺越大的地圖，畫出的範圍越大。', a: false, why: '比例尺越大，範圍越小、內容越詳細。', src: DEF },
      { set: 's1', mat: [
          { svg: TOWN, cap: '（虛構）海風鎮地圖', alt: '網格地圖，欄是 A 到 D、列是 1 到 3：學校在 A2、車站在 D2、公園在 C1、圖書館在 B3，右上角標北方。' },
          { title: '（虛構）圖例與說明', box: ['比例尺：一格的邊長代表實際 200 公尺。', '圖的上方是北方。'] }],
        qs: [
          { id: 'g7ag1-p28', type: 'mc', q: '車站在學校的哪一方？', opts: ['東方', '西方', '南方', '北方'], a: 0, why: '學校在 A2、車站在 D2，同一列往右（東）走，所以車站在學校的東方。', src: FAKE },
          { id: 'g7ag1-p29', type: 'tf', q: '公園位在 C1 格。', a: true, why: '公園在 C 欄、第 1 列，所以是 C1。', src: FAKE },
          { id: 'g7ag1-p30', type: 'mc', q: '從學校沿格線往東走到車站（3 格），實際大約多遠？', opts: ['600 公尺', '300 公尺', '900 公尺', '200 公尺'], a: 0, why: '一格代表 200 公尺，走 3 格就是 600 公尺。', src: FAKE }] }
    ],
    test: [
      { id: 'g7ag1-t01', type: 'mc', q: '用經緯度說出的位置，是哪一種位置？', opts: ['絕對位置', '相對位置', '交通位置'], a: 0, why: '經緯度只有一個答案，不受參考點影響，是絕對位置。', src: CG },
      { id: 'g7ag1-t02', type: 'tf', q: '緯線和赤道平行，是東西方向的線。', a: true, why: '緯線都和赤道平行，繞地球東西一圈。', src: CG },
      { id: 'g7ag1-t03', type: 'tap', q: '圖上寫出了花蓮。點出在花蓮「正北方」的圓圈。', fig: { map: 'tw', names: ['hualien'] }, pins: ['taipei', 'taichung', 'kaohsiung'], a: 'taipei', why: '臺北和花蓮差不多在同一條南北線上，臺北在花蓮的正北方。', src: NLSC },
      { id: 'g7ag1-t04', type: 'mc', q: '比例尺 1：25,000 的地圖上量到兩地相距 4 公分，實際距離是多少？', opts: ['1 公里', '4 公里', '250 公尺', '10 公里'], a: 0, why: '4 公分 × 25,000 ＝ 100,000 公分，就是 1 公里。', src: DEF },
      { id: 'g7ag1-t05', type: 'match', q: '把工具和它的功用配起來。', pairs: [['圖名', '知道地圖畫的是什麼'], ['指北針', '判斷方位'], ['比例尺', '換算距離'], ['圖例', '查符號的意思']], why: '圖名、方位、比例尺、圖例是地圖的基本要素：先看圖名，再用指北針、比例尺和圖例讀圖。', src: MAP },
      { id: 'g7ag1-t06', type: 'drag', q: '把「澎湖」「蘭嶼」「龜山島」拖到地圖上對的位置。', fig: TW, pins: ['penghu', 'lanyu', 'guishan', 'kinmen'],
        items: [{ t: '澎湖', to: 'penghu' }, { t: '蘭嶼', to: 'lanyu' }, { t: '龜山島', to: 'guishan' }], why: '澎湖在西方的臺灣海峽、蘭嶼在東南方、龜山島在東北方的宜蘭外海；最西邊的是金門。', src: NLSC },
      { id: 'g7ag1-t07', type: 'mc', q: '地圖上的甲位在臺灣本島的哪一方？', fig: { map: 'tw', marks: [{ p: 'matsu', t: '甲' }] }, opts: ['西北方', '東北方', '西南方', '東南方'], a: 0, why: '甲是馬祖，在本島北部的西北方海上、靠近中國大陸。', src: NLSC },
      { id: 'g7ag1-t08', type: 'tap', q: '點出在「東半球」、也在「南半球」的圓圈。', fig: WORLD, pins: [C.au, C.br, C.ca, C.jp], a: 'au', why: '本初經線以東、赤道以南：澳洲兩個條件都符合；巴西在西半球。', src: CG },
      { id: 'g7ag1-t09', type: 'mc', q: '依圖表，哪一張地圖最適合用來找校園裡的教室？', fig: SCALE_USE, opts: ['學校平面圖', '市區地圖', '全島地圖'], a: 0, why: '找教室要看得很細，要用比例尺最大（1 公分代表的距離最短）的學校平面圖。', src: FAKE },
      { id: 'g7ag1-t10', type: 'mc', q: '網格圖上的乙在哪一格？', fig: GRID('B3', '乙'), opts: ['B3', 'C3', 'B2', 'A3'], a: 0, why: '乙在 B 欄（上方字母）、第 3 列（左邊數字），是 B3。', src: FAKE },
      { id: 'g7ag1-t11', type: 'tf', q: '地圖上 1 公分代表的實際距離越長，比例尺越大。', a: false, why: '代表的距離越長，比例尺越小、範圍越大。', src: DEF },
      { id: 'g7ag1-t12', type: 'mc', q: '下列哪一個是「相對位置」的說法？', opts: ['臺灣在中國大陸東南方', '北緯 25 度、東經 121.5 度', '地圖網格的 C2 格'], a: 0, why: '拿中國大陸當參考點來說明，是相對位置；經緯度是絕對位置。', src: CG },
      { set: 's1', mat: [
          { svg: GRAT, cap: '（虛構）海星群島位置圖', alt: '經緯線圖：甲在北緯 20 度、東經 20 度；乙在北緯 10 度、東經 30 度；丙在北緯 30 度、東經 10 度。' },
          '這是為了練習而畫的虛構島嶼，經線、緯線的度數標在圖的下方和左邊。'],
        qs: [
          { id: 'g7ag1-t13', type: 'mc', q: '甲的位置是哪一個？', opts: ['北緯 20 度、東經 20 度', '北緯 10 度、東經 30 度', '北緯 30 度、東經 10 度', '南緯 20 度、西經 20 度'], a: 0, why: '甲在北緯 20 度的緯線和東經 20 度的經線交會處。', src: FAKE },
          { id: 'g7ag1-t14', type: 'tf', q: '乙在甲的東南方。', a: true, why: '乙的經度比甲大（偏東）、緯度比甲小（偏南），所以在東南方。', src: FAKE },
          { id: 'g7ag1-t15', type: 'mc', q: '三個地點裡，哪一個最靠近赤道？', opts: ['乙', '甲', '丙'], a: 0, why: '北緯的度數越小越靠近赤道；乙在北緯 10 度，最小。', src: FAKE }] }
    ],
    facts: [
      '緯度以赤道為 0 度，往北、往南各到 90 度（兩極）｜NOAA 美國國家海洋暨大氣總署海洋局〈What is latitude?〉https://oceanservice.noaa.gov/facts/latitude.html ｜2026 年查閱',
      '本初經線通過英國格林威治，經度 0 度；經度往東、往西各到 180 度｜NOAA 美國國家海洋暨大氣總署海洋局〈What is longitude?〉https://oceanservice.noaa.gov/facts/longitude.html ｜2026 年查閱',
      '北回歸線約在北緯 23.5 度，通過嘉義縣水上鄉與花蓮縣瑞穗鄉，兩地都設有北回歸線標誌｜農業部〈夏至〉https://www.moa.gov.tw/ws.php?id=2507782 ｜2026 年查閱',
      '題目裡「北緯 25 度、東經 121.5 度」只當作經緯度寫法的示範，題目沒有說它是哪個地方｜虛構情境（示範寫法）｜—',
      '（計算練習）比例尺 1：50,000 圖上 2 公分＝實際 1 公里；1：25,000 圖上 4 公分＝1 公里｜虛構情境（本站自編計算題）｜—',
      '（虛構）海風鎮地圖：一格邊長 200 公尺，學校到車站 3 格約 600 公尺｜虛構情境｜—',
      '（虛構）海星群島位置圖：甲在北緯 20 度、東經 20 度，乙在北緯 10 度、東經 30 度，丙在北緯 30 度、東經 10 度｜虛構情境｜—'
    ]
  });
})();
