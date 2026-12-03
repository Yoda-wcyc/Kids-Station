/* g7a12 程式題重算。transp：gens 先選兩組失水量再倒推剩下的水；這裡反過來，從表上的四個數「先比開始、再比結束」：
   (開始差) − (結束差) ＝ (甲失水) − (乙失水)。 */
'use strict';
module.exports = { g7a12: {
  transp: v => (v.s1 - v.s2) - (v.e1 - v.e2)
} };
