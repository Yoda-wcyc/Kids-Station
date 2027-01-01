// 編號同 labs/catalog.json。首頁只載名稱、檔名與單元對照。
(function (root) {
  const items = [null,
    ["globe","轉轉地球儀"],
    ["multiply","乘法練功"],
    ["magnet","磁鐵與地磁"],
    ["moon","月亮變臉記"],
    ["circuit","立體電路工作臺"],
    ["sound","聲音與波動"],
    ["optics","光學"],
    ["sun","太陽今天走哪裡？"],
    ["zodiac","黃道十二宮"],
    ["particles","受熱變化的粒子模型"],
    ["transfer","熱的傳播與應用"],
    ["terrain","3D 大地的變動"],
    ["forces","基礎力學"],
    ["water","3D 水循環"],
    ["weather","地面天氣圖"],
    ["taiwan","臺灣天氣型態"],
    ["solution","水溶液偵探"],
    ["muscle","骨骼肌肉運動"],
    ["coil","電流磁效應與電磁鐵"],
    ["motor","電與磁應用"],
    ["spectrum","電磁波應用"],
    ["lever","槓桿平衡挑戰"],
    ["wheel","輪軸"],
    ["blood","循環系統"],
    ["elements","物質組成與週期表"],
    ["heat","溫度與熱"],
    ["energy","力、運動、功與能"],
    ["seats","座位表"],
    ["tags","名牌"],
    ["schedule","課表與行程表"]
  ];
  const units = {
    'geo:m3': [1], 'geo:t1': [1], 'mm:social:u1': [1], 's7:g7ag1': [1],
    'mm:science:n1': [7,8], 'mm:science:n3': [17], 'mm:science:n4': [13],
    'mm:science:n5': [4], 'mm:science:n8': [18], 'mm:science:n9': [10,11],
    'mm:science:n10': [14,15,16], 'mm:science:n11': [12],
    'mm:science:n12': [5,19,20,21], 'mm:science:n13': [22,23],
    'mm:science:n14': [6], 'mm:science:g7a13': [24]
  };
  const extra = {
    math: { G5: [2] },
    science: { G5: [3,9], J1: [18], J2: [6,7,10,11,13,17,25,26],
      J3: [3,4,5,8,9,12,14,15,16,19,20,21,22,23,27] }
  };
  function band(lock) { return lock ? (lock.own.startsWith('J') ? 'J' : 'G') : ''; }
  function allowed(no, b) { return b === 'G' ? no < 24 || no > 27 : b !== 'J' || no !== 2; }
  function links(numbers, subject, track, b) {
    const junior = track.startsWith('J');
    return numbers.filter(n => allowed(n,b)).map(n => ({
      i: '🧪', t: '動手玩・' + items[n][1],
      href: 'labs/' + items[n][0] + '.html?from=' + subject + (junior ? '#junior' : '')
    }));
  }
  function attach(sections, subject, track, lock) {
    const b = band(lock);
    for (const section of sections) for (const u of section.units || []) {
      const ns = units[u.dk];
      if (ns) u.T.learn = (u.T.learn || []).concat(links(ns, subject, track, b));
    }
    const more = (extra[subject] || {})[track] || [];
    const acts = links(more, subject, track, b);
    if (acts.length) sections.push({ t: subject === 'math' ? '小二～四・乘法' :
      ({G5:'國小・磁力與星空',J1:'七年級',J2:'八年級',J3:'九年級'})[track] + '・互動教具', acts: { learn: acts } });
    return sections;
  }
  root.KidsLabs = { items, units, extra, band, allowed, links, attach };
})(typeof window === 'undefined' ? globalThis : window);
