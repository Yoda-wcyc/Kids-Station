/* sci-verify g7a19 breath：出題端先選每分鐘次數、再倒推數到的次數；這裡正著算「數到的次數 ÷ 秒數 × 60」。 */
'use strict';
module.exports = { g7a19: {
  breath: v => v.ask === 'diff' ? (v.c2 - v.c1) / v.w * 60 : v.c2 / v.w * 60
} };
