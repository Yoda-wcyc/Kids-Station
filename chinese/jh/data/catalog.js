/* chinese/jh/data/catalog.js — 國中國文單元目錄（JH_CHINESE_SPEC §1-2、§2-2；2026-12-03 JC-0）。只放資料；JC-0 擁有，內容包要加單元請找 JC-0。
   units 每筆：[單元 id, 'u'正課|'y'語文常識|'z'自學, 篇碼（data/t/<篇碼>.js）, 配置 A|B|C|S|Z1|Z2, 課名, 待核對（1＝公版與否還沒確認 → 資料檔一定要 pd:false）]
   共用課兩個單元指向同一個篇碼（wuliu、xiaoshi），題目 id 照單元 id 分開。
   ready：整冊上線才改 true（冊列表、單元頁、段考模擬、錯題都只認 ready 的冊；?preview=1 只在本機 localhost 全開，給測試與校對）。grades/j1-chinese.js、j2-chinese.js 要跟這裡一致（test/jh-chinese.test.js 會對）。
   〈背影〉hl-g7a-u5（朱自清 1948 卒，本來是公版 B）：2026-12-03 主對話定「公版但暫列家長貼上」——撰寫工具無法輸出長篇現代文原文，
     先用配置 C＋待核對旗標（資料檔要 pd:false、不放全文）；之後要放回全文時改回 'B'、拿掉旗標，由主對話決定。
   〈夏夜〉hl-g7a-u1（楊喚 1954 卒）、〈母親的教誨〉hl-g7a-u3（胡適 1962 卒）：2026-12-03 JC-A1 同上處理，公版但暫列家長貼上（C＋待核對旗標）。
   〈我所知道的康橋〉kh-g8b-u5（徐志摩 1931 卒）、〈運動家的風度〉kh-g8b-z1（羅家倫 1969 卒）：2026-12-03 同上，公版但暫列家長貼上（康橋 B→C＋旗標；風度 Z1 加旗標）。
   mocks：段考模擬範圍（照康軒計畫寫法；翰林是否同樣分段待核對 §9 #9，不同就只改這裡）。 */
(function (root) {
  var C = {
    books: [
      { key: 'hl7a', pub: 'hl', book: 'g7a', name: '七上', ready: true,   // 2026-12-04 Yoda 核可開七上；同日再開七下、八上、八下（四冊全開）
        units: [['hl-g7a-u1', 'u', 'xiaye', 'C', '夏夜', 1], ['hl-g7a-u2', 'u', 'wuxin', 'C', '無心的錯誤'], ['hl-g7a-u3', 'u', 'muqin', 'C', '母親的教誨', 1],
          ['hl-g7a-y1', 'y', 'yw-punct', 'S', '標點符號使用法'], ['hl-g7a-u4', 'u', 'lunyu7', 'A', '論語選'], ['hl-g7a-u5', 'u', 'beiying', 'C', '背影', 1],
          ['hl-g7a-u6', 'u', 'xinqiu', 'C', '心囚'], ['hl-g7a-y2', 'y', 'yw-search', 'S', '策略運用與資訊檢索'], ['hl-g7a-u7', 'u', 'ershi', 'A', '兒時記趣'],
          ['hl-g7a-u8', 'u', 'pengyou', 'C', '朋友相交'], ['hl-g7a-u9', 'u', 'yinyuejia', 'C', '音樂家與職籃巨星'], ['hl-g7a-u10', 'u', 'meiguilei', 'C', '玫瑰淚'],
          ['hl-g7a-z1', 'z', 'shenhua', 'Z1', '古代神話與寓言選'], ['hl-g7a-z2', 'z', 'changjinglu', 'Z2', '貪睡的長頸鹿'], ['hl-g7a-z3', 'z', 'shuidi', 'Z2', '行動的水滴才能匯流大河']],
        mocks: [['hl-g7a-m1', ['hl-g7a-u1', 'hl-g7a-u2', 'hl-g7a-u3', 'hl-g7a-y1']], ['hl-g7a-m2', ['hl-g7a-u4', 'hl-g7a-u5', 'hl-g7a-u6', 'hl-g7a-y2']], ['hl-g7a-m3', ['hl-g7a-u7', 'hl-g7a-u8', 'hl-g7a-u9', 'hl-g7a-u10']]] },
      { key: 'hl7b', pub: 'hl', book: 'g7b', name: '七下', ready: true,
        units: [['hl-g7b-u1', 'u', 'shengyin', 'C', '聲音鐘'], ['hl-g7b-u2', 'u', 'zhongta', 'C', '孩子的鐘塔'], ['hl-g7b-u3', 'u', 'zhichuan', 'C', '紙船印象'],
          ['hl-g7b-y1', 'y', 'yw-struct', 'S', '漢字的結構'], ['hl-g7b-u4', 'u', 'xiaoshi', 'C', '小詩選'], ['hl-g7b-u5', 'u', 'jinti7', 'A', '近體詩選'],
          ['hl-g7b-u6', 'u', 'shihu', 'C', '石虎是我們的龍貓'], ['hl-g7b-y2', 'y', 'yw-shufa', 'S', '漢字的流變與書法欣賞'], ['hl-g7b-u7', 'u', 'wuliu', 'A', '五柳先生傳'],
          ['hl-g7b-u8', 'u', 'fenglisu', 'C', '摩登土產鳳梨酥'], ['hl-g7b-u9', 'u', 'xietian', 'C', '謝天'], ['hl-g7b-u10', 'u', 'maotiantang', 'C', '貓的天堂'],
          ['hl-g7b-z1', 'z', 'zhiguai', 'Z1', '六朝志怪小說選'], ['hl-g7b-z2', 'z', 'tiandeng', 'Z2', '放天燈'], ['hl-g7b-z3', 'z', 'annie', 'Z2', '越南安妮']],
        mocks: [['hl-g7b-m1', ['hl-g7b-u1', 'hl-g7b-u2', 'hl-g7b-u3', 'hl-g7b-y1']], ['hl-g7b-m2', ['hl-g7b-u4', 'hl-g7b-u5', 'hl-g7b-u6', 'hl-g7b-y2']], ['hl-g7b-m3', ['hl-g7b-u7', 'hl-g7b-u8', 'hl-g7b-u9', 'hl-g7b-u10']]] },
      { key: 'kh8a', pub: 'kh', book: 'g8a', name: '八上', ready: true,
        units: [['kh-g8a-u1', 'u', 'xiaoshi', 'C', '小詩選'], ['kh-g8a-u2', 'u', 'guti8', 'A', '古體詩選'], ['kh-g8a-u3', 'u', 'tubala', 'C', '土芭樂的生存之道'],
          ['kh-g8a-y1', 'y', 'yw-cilei', 'S', '語法（上）─詞類介紹'], ['kh-g8a-u4', 'u', 'wuliu', 'A', '五柳先生傳'], ['kh-g8a-u5', 'u', 'tianyuan', 'C', '田園之秋選'],
          ['kh-g8a-u6', 'u', 'mengxiang', 'C', '不要放棄你的夢想'], ['kh-g8a-y2', 'y', 'yw-juxing', 'S', '語法（下）─句型介紹'], ['kh-g8a-u7', 'u', 'ailian', 'A', '愛蓮說'],
          ['kh-g8a-u8', 'u', 'niao', 'C', '鳥'], ['kh-g8a-u9', 'u', 'tushuguan', 'C', '我在圖書館的一天'], ['kh-g8a-u10', 'u', 'chaiqiang', 'C', '拆牆'],
          ['kh-g8a-z1', 'z', 'shishuo', 'Z1', '世說新語選'], ['kh-g8a-z2', 'z', 'dingbo', 'Z1', '定伯賣鬼'], ['kh-g8a-z3', 'z', 'chunlian', 'Z2', '買春聯']],
        mocks: [['kh-g8a-m1', ['kh-g8a-u1', 'kh-g8a-u2', 'kh-g8a-u3', 'kh-g8a-y1']], ['kh-g8a-m2', ['kh-g8a-u4', 'kh-g8a-u5', 'kh-g8a-u6', 'kh-g8a-y2']], ['kh-g8a-m3', ['kh-g8a-u7', 'kh-g8a-u8', 'kh-g8a-u9', 'kh-g8a-u10']]] },
      { key: 'kh8b', pub: 'kh', book: 'g8b', name: '八下', ready: true,
        units: [['kh-g8b-u1', 'u', 'kaihua', 'C', '一棵開花的樹'], ['kh-g8b-u2', 'u', 'mulan', 'A', '樂府詩選─木蘭詩'], ['kh-g8b-u3', 'u', 'qingxu', 'C', '情緒是生命的指引'],
          ['kh-g8b-y1', 'y', 'yw-shuxin', 'S', '書信、便條'], ['kh-g8b-u4', 'u', 'zhangshizhi', 'A', '張釋之執法'], ['kh-g8b-u5', 'u', 'kangqiao', 'C', '我所知道的康橋', 1],
          ['kh-g8b-u6', 'u', 'haitun', 'C', '迷途羔羊─弗氏海豚'], ['kh-g8b-y2', 'y', 'yw-tici', 'S', '題辭、柬帖'], ['kh-g8b-u7', 'u', 'loushi', 'A', '陋室銘'],
          ['kh-g8b-u8', 'u', 'chenggong', 'C', '成功是失敗之母'], ['kh-g8b-u9', 'u', 'guantou', 'C', '罐頭由來'], ['kh-g8b-u10', 'u', 'xianglian', 'C', '項鍊'],
          ['kh-g8b-z1', 'z', 'fengdu', 'Z1', '運動家的風度', 1], ['kh-g8b-z2', 'z', 'paitan', 'Z2', '拍痰'], ['kh-g8b-z3', 'z', 'kongcheng', 'Z1', '空城計']],
        mocks: [['kh-g8b-m1', ['kh-g8b-u1', 'kh-g8b-u2', 'kh-g8b-u3', 'kh-g8b-y1']], ['kh-g8b-m2', ['kh-g8b-u4', 'kh-g8b-u5', 'kh-g8b-u6', 'kh-g8b-y2']], ['kh-g8b-m3', ['kh-g8b-u7', 'kh-g8b-u8', 'kh-g8b-u9', 'kh-g8b-u10']]] }
    ]
  };
  if (typeof module === 'object' && module.exports) module.exports = C;
  root.JC_CATALOG = C;
})(typeof window !== 'undefined' ? window : globalThis);
