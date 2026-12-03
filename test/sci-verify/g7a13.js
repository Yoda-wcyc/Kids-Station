/* g7a13 sci-verify（S-C3）。
   ① 程式題 pulse：gens 先選每分鐘脈搏再倒推「數幾秒、數到幾次」；這裡正著算：次數 × 60 ÷ 秒數（差值題＝兩次次數相減後再換算）。
   ② 循環路徑 link 題：正解邊集合在這裡獨立再寫一份——用「依序經過的地方」（中文名稱）寫，不用資料檔的 id 和 edges，
      換成邊後跟資料檔的 edges（mc 題比 show）比對。資料檔多一題、少一題、少一條邊、箭頭方向反了都算錯。
      掛在 module.exports.ia（_harness 的互動題掛勾）；單獨跑：node test/sci-verify/g7a13.js */
'use strict';
const HV = require('./_harness.js');

const PULM = ['右心室', '肺動脈', '肺', '肺靜脈', '左心房'];
const SYST = ['左心室', '主動脈', '全身各處', '大靜脈', '右心房'];
const WHOLE = ['右心房', '右心室', '肺動脈', '肺', '肺靜脈', '左心房', '左心室', '主動脈', '全身各處', '大靜脈', '右心房'];
const PATHS = { 'g7a13-s01': PULM, 'g7a13-s02': SYST, 'g7a13-s03': WHOLE, 'g7a13-s04': WHOLE };

// 一題的邊集合：照中文路徑換成 id 邊，跟資料（mc 題比 show）比
function linkCheck(q, path) {
  const id = {}; q.nodes.forEach(n => { id[n.t] = n.id; });
  const miss = path.filter(t => id[t] == null);
  if (miss.length) return '節點少了 ' + miss.join('、');
  const want = new Set(path.slice(1).map((t, i) => id[path[i]] + '>' + id[t]));
  const got = new Set((q.mode === 'mc' ? q.show : q.edges).map(e => e[0] + '>' + e[1]));
  return want.size === got.size && [...want].every(e => got.has(e)) || '邊集合不一致，應為 ' + [...want].join(' ') + '，資料是 ' + [...got].join(' ');
}

module.exports = {
  g7a13: { pulse: v => v.mode === 'rate' ? v.c * 60 / v.sec : (v.c2 - v.c1) * 60 / v.sec },
  ia: { g7a13: Object.fromEntries(Object.entries(PATHS).map(([k, path]) => [k, q => linkCheck(q, path)])) }
};

if (require.main === module) HV.run(['g7a13']);
