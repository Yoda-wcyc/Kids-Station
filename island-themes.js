/* island-themes.js — 四座年級島的布景（2026-12-04 Yoda：色系和布景要明顯不一樣，不能只換草地和一個地標）。island.js（平面 SVG）、island3d.js（3D）共用，要在兩支前面載入。
   - 🟢 g5 熱帶小島（白天晴空、椰子樹、花圃、彩色積木屋、暖黃沙灘）／🔵 g7 海港學院（清晨、松樹、鐘樓、深藍石板屋頂、深藍海、礁石浮標）／🟣 g8 山丘天文台（傍晚到初夜、星空、櫻花紫藤、紫屋頂）／🟠 g9 楓紅山城（秋天午後、楓樹、紅瓦、石山登頂旗、熱氣球；12-22）。
   - pal＝把建築、島身原本的色碼換成這座島的；island.js 和 island3d.js 的建築用同一組色碼，所以一張表兩邊通用（沒列到的顏色照舊）。
   - sn＝這座島的科名（國中島「國文」，跟科目頁一致）；bn＝這座島的建築名＋一句話（國一社會、自然跟五六年級分開）；beam＝燈塔光一直亮；glow3d＝3D 發光布景。
   - time＝「自動」時段時這座島的天色；sky＝3D 背景 [頂, 地平線]；stars＝3D 海面星點；light＝3D 光色 [天光, 陽光]（沒給＝照時段）。
   - 畫法：ART.tree／mark 回平面 SVG 字串，ART.tree3d、deco3d 用 island3d.js 的 kit（K.box/cyl/cone/ball）疊進既有的 mesh，不另開物件（換島物件數不變）。 */
(function (G) {
  'use strict';
  const f1 = n => +(+n).toFixed(1), R = Math.PI / 180;
  const THEMES = {
    g5: { time: 'day', tree: 'palm', mark: 'fountain', sea: '#3fc4c0', shal: '#a8f0dc', grass: '#8fd16a', forest: '#5fb84a', sky: ['#5fc2ff', '#eafcff'], stars: 0,
      pal: { '#b5835a': '#d79a55', '#f3e2b0': '#ffe08a', '#b5ebee': '#a8f0dc', '#efe3cf': '#fff1c4', '#c8553d': '#ff6f59', '#9e3f2c': '#e0503a', '#6c5aa8': '#ffb703', '#4e3f82': '#e39a00',
        '#3d6fb4': '#20b8aa', '#2b5390': '#178f85', '#f4e2c3': '#fff3a0', '#d7bd95': '#f2d566', '#e9d2ad': '#ffcfe2', '#c9ab7f': '#f2a6c6', '#ffe7c2': '#c4f0ff', '#e8c48f': '#93d6ee', '#9cc7e8': '#b8f0a0', '#6aa3cf': '#86d06a' } },
    g7: { sn: { chinese: { n: '國文' }, social: { n: '史地公' }, science: { n: '生物' } }, time: 'dawn',
      bn: { social: ['時代學堂', '國一社會：歷史、地理、公民，照課本七上、七下一課一課練。'], science: ['生物實驗室', '國一自然（生物）：細胞、養分、遺傳、生態系，七上、七下。'] }, tree: 'pine', mark: 'clock', sea: '#2a68ad', shal: '#5f9bd2', grass: '#7cbf9c', forest: '#3f8f74', sky: ['#4a8ee0', '#ffe2cc'], stars: 0,
      pal: { '#b5835a': '#7a8593', '#f3e2b0': '#e4ded0', '#b5ebee': '#5f9bd2', '#efe3cf': '#dde2e8', '#c8553d': '#2c4f88', '#9e3f2c': '#1f3a68', '#e0614f': '#3b6db3', '#b8493a': '#294f8a',
        '#6c5aa8': '#56606f', '#4e3f82': '#424a57', '#d6634a': '#56606f', '#f4e2c3': '#eef1f5', '#d7bd95': '#c6cfdb', '#e9d2ad': '#dce2ea', '#c9ab7f': '#b4bfcd', '#ffe7c2': '#e2ebf5',
        '#e8c48f': '#b5c6d9', '#fdf0d0': '#eef3f8', '#e3c98f': '#c0cddb', '#ffd36b': '#cfe0f2', '#e8b53f': '#9fb8d4' } },
    g8: { sn: { chinese: { n: '國文' } }, bn: { math: ['數字塔', '國二數學：八上、八下，每個單元都有動畫；做好的單元有重點、練習和測驗。'] }, time: 'dusk', tree: 'blossom', mark: 'dome', sea: '#3a3178', shal: '#6656a6', grass: '#a796d8', forest: '#8a74c6', sky: ['#191340', '#ee96b0'], stars: 1, light: [0xe2d6ff, 0xffc2e0],
      pal: { '#b5835a': '#6a5784', '#f3e2b0': '#e8d6ee', '#b5ebee': '#6656a6', '#efe3cf': '#ece0f3', '#c8553d': '#7d4fbf', '#9e3f2c': '#5c3896', '#e0614f': '#a660d6', '#b8493a': '#7a3fae',
        '#3d6fb4': '#6b4cc0', '#2b5390': '#4d3595', '#d6634a': '#9c5bd0', '#f4e2c3': '#f6ecfa', '#d7bd95': '#d8c4e6', '#ffe7c2': '#f1e2fa', '#e8c48f': '#cbb2e2', '#e9d2ad': '#ead8f3',
        '#c9ab7f': '#c2acda', '#ffd36b': '#f3c4e4', '#e8b53f': '#d29ac4' } },
    g9: { sn: { chinese: { n: '國文' } }, bn: { math: ['數字塔', '國三數學：九上、九下，每個單元都有動畫；做好的單元有重點、練習和測驗。'] }, time: 'day', tree: 'maple', mark: 'peak', sea: '#2f8f8c', shal: '#86cdbb', grass: '#e6bd5c', forest: '#cf7f3c', sky: ['#7fb9d9', '#ffe6b8'], stars: 0, light: [0xfff1dc, 0xffd49a],
      pal: { '#b5835a': '#8f5f3f', '#f3e2b0': '#f6dca0', '#b5ebee': '#86cdbb', '#efe3cf': '#f0dcbc', '#c8553d': '#b5402b', '#9e3f2c': '#8a2f20', '#6c5aa8': '#c97b2e', '#4e3f82': '#9d5c1f',
        '#3d6fb4': '#a8552f', '#2b5390': '#7f3d20', '#f4e2c3': '#fbe8cd', '#d7bd95': '#dcb98a', '#e9d2ad': '#f3d3a6', '#c9ab7f': '#cf9f66', '#ffe7c2': '#ffeccb', '#e8c48f': '#e3b06c', '#7cc4f2': '#f0a35a', '#4f9fd3': '#cb7a35' } }
  };
  // 平面樹：x,y＝樹根、s＝大小
  const trunk = (x, y, s, h, c) => `<rect x="${f1(x - 2 * s)}" y="${f1(y - h * s)}" width="${f1(4 * s)}" height="${f1(h * s)}" fill="${c}"/>`;
  const circ = (x, y, r, c) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}"/>`;
  const ART = {
    tree: {
      round: (x, y, s) => trunk(x, y, s, 8, '#8a5a36') + circ(x, y - 13 * s, 9 * s, '#3f9a4f') + circ(x - 3 * s, y - 16 * s, 5 * s, '#5cb85f'),
      palm: (x, y, s) => { const tx = x - s, ty = y - 22 * s;
        return `<path d="M${f1(x)} ${f1(y)}q${f1(3 * s)} ${f1(-10 * s)} ${f1(-s)} ${f1(-22 * s)}" stroke="#9a6b3f" stroke-width="${f1(3 * s)}" fill="none"/>`
          + [-165, -120, -60, -15, 30, 150].map((a, i) => `<ellipse cx="${f1(tx + 7 * s)}" cy="${f1(ty)}" rx="${f1(7.5 * s)}" ry="${f1(2.4 * s)}" fill="${i % 2 ? '#46c25f' : '#2a9e4a'}" transform="rotate(${a} ${f1(tx)} ${f1(ty)})"/>`).join('') + circ(tx, ty + 1.5 * s, 1.8 * s, '#8a5a36'); },
      pine: (x, y, s) => trunk(x, y, s, 7, '#6b4a32') + `<polygon points="${f1(x - 9 * s)},${f1(y - 5 * s)} ${f1(x + 9 * s)},${f1(y - 5 * s)} ${f1(x)},${f1(y - 19 * s)}" fill="#2c6e58"/><polygon points="${f1(x - 7 * s)},${f1(y - 13 * s)} ${f1(x + 7 * s)},${f1(y - 13 * s)} ${f1(x)},${f1(y - 27 * s)}" fill="#3c8a70"/>`,
      blossom: (x, y, s) => trunk(x, y, s, 8, '#6e4d62') + circ(x, y - 13 * s, 9 * s, '#f19cc4') + circ(x - 3 * s, y - 16 * s, 5 * s, '#fcd2e4') + circ(x + 5 * s, y - 9 * s, 3.6 * s, '#b48ae0'),
      maple: (x, y, s) => trunk(x, y, s, 9, '#7a4a2e') + circ(x - 5 * s, y - 12 * s, 6.5 * s, '#c8442c') + circ(x + 5 * s, y - 12 * s, 6 * s, '#ef8a2f') + circ(x, y - 18 * s, 7 * s, '#e0602c')
    },
    // 廣場地標（h＝island.js 的 box/roof）：噴水池、鐘樓（國一）、天文台（國二）、石山（國三）；都在廣場正中、課程地圖牌和家長屋牌的上方
    mark: {
      fountain: (x, y) => `<ellipse cx="${x}" cy="${y + 4}" rx="30" ry="17" fill="#bcdff0" stroke="#d9c3a0" stroke-width="5"/><circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`,
      clock: (x, y, h) => h.box(x - 11, y + 4, 22, 46, '#f4e2c3', '#d7bd95') + h.roof(x - 11, y - 42, 22, 18, '#3d6fb4', '#2b5390') + `<circle cx="${x}" cy="${y - 26}" r="7" fill="#fff" stroke="#2b5390" stroke-width="2"/><path d="M${x} ${y - 26}v-5M${x} ${y - 26}h4" stroke="#1f2a37" stroke-width="1.6"/>`,
      dome: (x, y, h) => h.box(x - 18, y + 4, 36, 18, '#e6ecf3', '#bcc8d6') + `<path d="M${x - 18} ${y - 14}a18 17 0 0 1 36 0z" fill="#8e6cc8" stroke="#5d4596" stroke-width="2"/><path d="M${x + 2} ${y - 22}l16 -12" stroke="#1f2a37" stroke-width="4" stroke-linecap="round"/>`,
      peak: (x, y) => `<path d="M${x + 2} ${y + 6}l16 -26 16 26z" fill="#a7a9ad"/><path d="M${x - 30} ${y + 6}l27 -52 27 52z" fill="#8d8f94"/><path d="M${x - 3} ${y - 46}l-9 17 5 -3 4 5 4 -6 5 4z" fill="#fff"/><path d="M${x - 3} ${y - 46}v-20" stroke="#6b4a32" stroke-width="2.4"/><path d="M${x - 2} ${y - 66}h17l-4 5 4 5h-17z" fill="#d8432f"/>`
    },
    // 3D 樹（K＝island3d.js kit；H＝島面高度）
    tree3d: {
      round: (K, x, z, s, H) => { K.cyl(x, H - 0.1, z, 0.18 * s, 0.24 * s, 0.9 * s, 5, '#8a5a36'); K.ball(x, H + 1.3 * s, z, 0.85 * s, '#3f9a4f', 1.1); K.ball(x - 0.3 * s, H + 1.75 * s, z + 0.2 * s, 0.5 * s, '#5cb85f'); },
      palm: (K, x, z, s, H) => { K.cyl(x, H - 0.1, z, 0.12 * s, 0.2 * s, 2.2 * s, 5, '#9a6b3f'); K.ball(x, H + 2.2 * s, z, 1.3 * s, '#2a9e4a', 0.28); K.ball(x + 0.2 * s, H + 2.4 * s, z, 0.85 * s, '#46c25f', 0.32); K.ball(x, H + 2 * s, z + 0.25 * s, 0.22 * s, '#8a5a36'); },
      pine: (K, x, z, s, H) => { K.cyl(x, H - 0.1, z, 0.14 * s, 0.2 * s, 0.7 * s, 5, '#6b4a32'); K.cone(x, H + 0.4 * s, z, 0.95 * s, 1.5 * s, 6, '#2c6e58'); K.cone(x, H + 1.3 * s, z, 0.7 * s, 1.3 * s, 6, '#3c8a70'); },
      blossom: (K, x, z, s, H) => { K.cyl(x, H - 0.1, z, 0.16 * s, 0.22 * s, 0.9 * s, 5, '#6e4d62'); K.ball(x, H + 1.3 * s, z, 0.85 * s, '#f19cc4', 1); K.ball(x - 0.3 * s, H + 1.75 * s, z + 0.2 * s, 0.5 * s, '#fcd2e4'); K.ball(x + 0.45 * s, H + 0.95 * s, z + 0.3 * s, 0.35 * s, '#b48ae0', 1.4); },
      maple: (K, x, z, s, H) => { K.cyl(x, H - 0.1, z, 0.15 * s, 0.22 * s, 1 * s, 5, '#7a4a2e'); K.ball(x - 0.4 * s, H + 1.2 * s, z, 0.62 * s, '#c8442c', 1); K.ball(x + 0.4 * s, H + 1.25 * s, z + 0.1 * s, 0.58 * s, '#ef8a2f', 1); K.ball(x, H + 1.8 * s, z, 0.65 * s, '#e0602c', 1); }
    }
  };
  // 海上的點（SVG 座標）：避開小島、橋、船
  const SEA = [[28, 245], [975, 318], [268, 26], [604, 626], [985, 470], [330, 618], [722, 28], [24, 575]];
  // 平面布景：deco(layer, PZ, BY)；layer 0＝海面（在橋、島底下），1＝空中／陸上（島上面、上層字牌底下）
  const bob = (x, y, i, svg) => `<g transform="translate(${f1(x)} ${f1(y)})"><g class="isl-bob" style="animation-delay:-${f1(i * 0.37)}s">${svg}</g></g>`;   // 輕輕上下飄（island.css 的 .isl-bob；減少動態效果時不動）
  const SAIL = [[602, 250], [720, 420], [300, 385]], GULL = [[290, 200], [306, 192], [722, 250], [737, 243], [580, 455]];
  // 🟢 五六年級：海面閃光、划槳小船；空中海鷗；廣場花圃
  THEMES.g5.deco = (L, PZ) => L ? [[-28, -46], [26, -48]].map(d => `<ellipse cx="${PZ.x + d[0]}" cy="${PZ.y + d[1]}" rx="14" ry="7" fill="#7a5a36"/>` + ['#ff6f91', '#ffd166', '#ffffff', '#ff8fb3'].map((c, i) => circ(PZ.x + d[0] - 8 + i * 5.5, PZ.y + d[1] - 1 - (i % 2) * 2, 2.6, c)).join('')).join('')
      + GULL.map((p, i) => bob(p[0], p[1], i, '<path d="M-8 0q4-5 8 0q4-5 8 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-8 0q4-5 8 0q4-5 8 0" stroke="#3c4a5a" stroke-width=".8" fill="none"/>')).join('')
    : SEA.map((p, i) => i % 3 === 1 ? `<g transform="translate(${p[0]} ${p[1]})"><path d="M-12 0h24l-4 6h-16z" fill="#c9773f"/><path d="M-6 -1l-9 -7M6 -1l9 -7" stroke="#8a5a36" stroke-width="2"/><circle cy="-4" r="3" fill="#ffcf99"/></g>`
      : `<path d="M${p[0]} ${p[1] - 6}l1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6 4.4-1.6z" fill="#fff" opacity=".8"/>`).join('');
  // 🔵 國一：礁石、紅浮標、帆船、碼頭木樁（燈塔光束由 beam 打開，用 island.js 原本那道光）
  THEMES.g7.deco = L => L ? '' : SEA.map((p, i) => i % 3 === 2 ? `<path d="M${p[0] - 5} ${p[1] + 4}h10l-2-12h-6z" fill="#d64545"/><rect x="${p[0] - 4}" y="${p[1] - 3}" width="8" height="3" fill="#fff"/>`
    : `<path d="M${p[0] - 16} ${p[1] + 6}q4-14 14-12q10-6 18 6z" fill="#7a8593"/><path d="M${p[0] - 6} ${p[1] - 5}q6-3 10 2" stroke="#b4bfcd" stroke-width="2" fill="none"/>`).join('')
    + SAIL.map(p => `<g transform="translate(${p[0]} ${p[1]})"><path d="M-14 0h28l-5 7h-18z" fill="#1f3a68"/><path d="M1 -2v-30l15 26z" fill="#fff"/><path d="M-1 -4v-22l-11 20z" fill="#dfe8f3"/></g>`).join('')
    + `<rect x="372" y="626" width="112" height="4" fill="#8a6236"/>` + [0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${374 + i * 17}" y="619" width="5" height="16" rx="2" fill="#6b4a32"/>`).join('');
  // 🟣 國二：星點、月亮、流星（海面那層）；螢火蟲光點（島上空，輕輕飄）
  const STARS = Array.from({ length: 46 }, (_, i) => [(i * 211 + 37) % 1000, (i * 137 + 23) % 640, 0.9 + (i % 3) * 0.6]);
  const METEOR = [[250, 34], [640, 22], [960, 236]];
  const fly = (x, y, i) => bob(x, y, i, '<circle r="5" fill="#fff6a0" opacity=".35"/><circle r="1.9" fill="#fffbd0"/>');
  THEMES.g8.deco = (L, PZ, BY) => L ? Object.keys(BY || {}).map((k, i) => { const I = BY[k]; return fly(I.x + I.rx * 0.55, I.y - I.ry * 0.7, i) + fly(I.x - I.rx * 0.45, I.y - I.ry * 0.95, i + 5); }).join('')
    : STARS.map((p, i) => circ(p[0], p[1], p[2], i % 4 ? '#fff' : '#ffe9a8')).join('') + circ(58, 46, 20, '#fff4c8') + circ(68, 40, 18, '#3a3178')
      + METEOR.map(p => `<path d="M${p[0]} ${p[1]}l-46 20" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>` + circ(p[0], p[1], 2.6, '#fffbe0')).join('');
  // 🟠 國三：海面漂著楓葉、小礁石、五座楓樹小島（放在港口那幾區的位置：國中島沒有那幾區，以後加科目也不會撞到）；空中熱氣球（輕輕飄）
  const ISLET = [[862, 205, 1.15], [868, 425, 1], [190, 500, 1.2], [120, 315, 0.9], [750, 318, 0.8]], GROVE = [[-20, 0, 0.9], [18, 3, 1.1], [0, 9, 0.8]];
  const LEAF = 'M0 -8l2 4 5 -2-2 5 4 2-6 2-3 5-3-5-6-2 4-2-2-5 5 2z', BALLOON = [[285, 235, '#d8432f', '#ffd98a'], [735, 415, '#2f8f8c', '#fff1cf'], [560, 215, '#ef8a2f', '#fff1cf']];
  THEMES.g9.deco = L => L ? BALLOON.map((p, i) => bob(p[0], p[1], i, `<circle r="17" fill="${p[2]}"/><ellipse rx="7" ry="17" fill="${p[3]}"/><path d="M-9 14l5 12M9 14l-5 12" stroke="#7a4a2e" stroke-width="1.4"/><rect x="-5" y="25" width="10" height="7" rx="1.5" fill="#8f5f3f"/>`)).join('')
    : SEA.map((p, i) => i % 3 === 2 ? `<path d="M${p[0] - 14} ${p[1] + 6}q4-13 13-11q10-5 16 11z" fill="#8f7a66"/>` : `<path d="${LEAF}" transform="translate(${p[0]} ${p[1]}) rotate(${i * 40})" fill="${i % 2 ? '#e0602c' : '#f0a63a'}"/>`).join('')
      + ISLET.map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="8" rx="62" ry="33" fill="#86cdbb"/><ellipse cy="8" rx="46" ry="23" fill="#8f5f3f"/><ellipse rx="46" ry="23" fill="#f6dca0"/><ellipse cy="-1" rx="38" ry="18" fill="#e6bd5c"/>${GROVE.map(t => ART.tree.maple(t[0], t[1], t[2])).join('')}</g>`).join('');
  // 3D 布景（併進 island3d.js 廣場那個 mesh、跟著光影）：K＝世界座標 kit（原點＝海面中心）、P＝SVG→3D、isl＝[{X,Z,rx,rz}]、pz＝廣場中心
  const rock = (K, p, c, c2) => { K.ball(p[0], 0, p[1], 1.6, c, 0.55); K.ball(p[0] + 1.1, 0, p[1] + 0.5, 0.9, c2, 0.6); };
  THEMES.g5.deco3d = (K, P, isl, pz, H) => {
    [[-3.5, -6.6], [2.6, -7], [9.8, 2.6]].forEach(d => { K.cyl(pz[0] + d[0], H - 0.1, pz[1] + d[1], 1, 1.1, 0.35, 8, '#7a5a36'); ['#ff6f91', '#ffd166', '#ffffff', '#ff8fb3'].forEach((c, i) => K.ball(pz[0] + d[0] + Math.cos(i * 1.6) * 0.55, H + 0.35, pz[1] + d[1] + Math.sin(i * 1.6) * 0.55, 0.32, c, 1)); });
    isl.slice(0, 5).forEach((c, i) => { const x = c.X + Math.cos(-40 * R) * c.rx * 0.93, z = c.Z + Math.sin(-40 * R) * c.rz * 0.93; K.cyl(x, H - 0.4, z, 0.06, 0.06, 2, 4, '#ffffff'); K.cone(x, H + 1.5, z, 1.2, 0.7, 8, ['#ff6f59', '#ffd166', '#20b8aa', '#ff8fb3'][i % 4]); });
    SEA.forEach((s, i) => { if (i % 3 !== 1) return; const p = P(s[0], s[1]); K.box(p[0], -0.1, p[1], 2, 0.5, 0.9, '#c9773f', i); K.ball(p[0], 0.7, p[1], 0.3, '#ffcf99', 1); });   // 划槳小船
    GULL.forEach((g, i) => { const p = P(g[0], g[1]), y = 6 + (i % 3) * 1.2; K.box(p[0] - 0.42, y, p[1], 0.95, 0.12, 0.28, '#ffffff', 0.5); K.box(p[0] + 0.42, y, p[1], 0.95, 0.12, 0.28, '#ffffff', -0.5); });   // 海鷗（V 字）
  };
  THEMES.g7.deco3d = (K, P) => {
    SEA.forEach((s, i) => { const p = P(s[0], s[1]); if (i % 3 === 2) { K.cyl(p[0], -0.2, p[1], 0.45, 0.6, 1.4, 8, '#d64545'); K.cyl(p[0], 0.5, p[1], 0.47, 0.47, 0.3, 8, '#ffffff'); K.ball(p[0], 1.4, p[1], 0.3, '#ffd65a', 1); } else rock(K, p, '#7a8593', '#9aa4b1'); });
    SAIL.forEach((s, i) => { const p = P(s[0], s[1]); K.box(p[0], -0.1, p[1], 2.6, 0.6, 1, '#1f3a68', i * 0.9); K.cyl(p[0], 0.5, p[1], 0.06, 0.06, 3, 4, '#6b4a32'); K.cone(p[0] + 0.5, 0.7, p[1], 0.75, 2.6, 3, '#ffffff', i * 0.9); });   // 帆船
    for (let i = 0; i < 7; i++) { const p = P(376 + i * 17, 630); K.cyl(p[0], -0.4, p[1], 0.22, 0.26, 1.5, 6, '#6b4a32'); }   // 碼頭木樁
  };
  THEMES.g7.beam = 1;   // 燈塔光束一直亮（平面、3D 都用原本那道光；其他島只有今天全部完成才亮）
  THEMES.g8.deco3d = (K, P) => SEA.forEach((s, i) => { const p = P(s[0], s[1]); rock(K, p, '#4b416e', '#5d5285'); K.cone(p[0] - 0.3, 0.4, p[1], 0.45, 1.8, 5, i % 2 ? '#c9a6ff' : '#f2b6dc'); K.cone(p[0] + 0.5, 0.3, p[1] + 0.3, 0.3, 1.1, 5, '#9f7ae0'); });
  THEMES.g9.deco3d = (K, P, isl, pz, H) => {
    SEA.forEach((s, i) => { const p = P(s[0], s[1]); if (i % 3 === 2) rock(K, p, '#8f7a66', '#a8937d'); else K.box(p[0], 0.05, p[1], 1, 0.08, 1, i % 2 ? '#e0602c' : '#f0a63a', i); });   // 楓葉
    ISLET.forEach(([x, y, s]) => { const p = P(x, y); K.cyl(p[0], 0, p[1], 4.6 * s, 4.6 * s, 0.05, 12, '#86cdbb'); K.cyl(p[0], -0.4, p[1], 3.4 * s, 3.6 * s, H + 0.3, 10, '#f6dca0'); K.cyl(p[0], H - 0.1, p[1], 2.9 * s, 3 * s, 0.15, 10, '#e6bd5c'); GROVE.forEach(t => ART.tree3d.maple(K, p[0] + t[0] * 0.075 * s, p[1] + t[1] * 0.13 * s, t[2] * s, H)); });
    BALLOON.forEach((g, i) => { const p = P(g[0], g[1]), y = 6 + i * 1.1; K.ball(p[0], y, p[1], 1.5, g[2], 1.1); K.cyl(p[0], y - 0.2, p[1], 1.54, 1.54, 0.4, 10, g[3]); K.box(p[0], y - 2.7, p[1], 0.7, 0.55, 0.7, '#8f5f3f', 0); K.cyl(p[0], y - 2.2, p[1], 0.05, 0.05, 1, 4, '#7a4a2e'); });   // 熱氣球
  };
  // 3D 發光布景（不受光影、一直在場景裡、只有這座島時才看得到）：月亮、流星、螢火蟲；b＝builder（b.tri 畫三角形）
  THEMES.g8.glow3d = (K, P, isl, pz, H, b) => {
    K.ball(-26, 6, -55, 3.6, '#fff4c8', 1); K.ball(-24.6, 6.6, -53.2, 3.2, '#3a3178', 1);   // 彎月（亮球前面疊一顆夜空色）
    [[14, 9, -56], [-6, 10, -60], [34, 7, -50]].forEach(m => { b.tri([m[0], m[1], m[2]], [m[0] - 7, m[1] - 2.2, m[2] + 0.3], [m[0] - 7, m[1] - 2.6, m[2] + 0.3], '#fffbe0'); b.tri([m[0], m[1] + 0.25, m[2]], [m[0], m[1] - 0.25, m[2]], [m[0] - 7, m[1] - 2.4, m[2] + 0.3], '#fffbe0'); });
    isl.forEach((c, i) => [[0.55, -0.7], [-0.45, -0.95], [0.1, 0.5]].forEach((d, j) => K.ball(c.X + d[0] * c.rx, H + 1.4 + ((i + j) % 3) * 0.8, c.Z + d[1] * c.rz, 0.17, '#f6ff9a', 1)));   // 螢火蟲
  };
  G.KidsIslandThemes = THEMES; G.KidsIslandArt = ART;
  if (typeof module !== 'undefined' && module.exports) module.exports = { THEMES, ART };
})(typeof window !== 'undefined' ? window : globalThis);
