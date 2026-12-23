// test/mg-check.js — 國二、國三數學：一個指令檢查一個單元（作者交件前自己跑；規格見 作者規格.md）
//   node test/mg-check.js g8a5          全部檢查（含 Chrome 375 寬逐題作答，約 10 秒，多人同時跑會排隊）
//   node test/mg-check.js g8a5 --快     不開瀏覽器
//   node test/mg-check.js g8a5 --看     把每一題印出來給人讀；--圖=檔名.html 把所有的圖排成一頁
// 有 ✘ 就 exit 1；△ 是提醒，自己看過沒問題就好。test/j23-math.test.js 對每個做好的單元跑同一套（不開瀏覽器）。
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), DIR = path.join(ROOT, 'math', 'grade');
// 題數表 [程式題, 應用題（w 開頭）, 素養題組]；一般單元 [48, 8, 1]，應用單元倒過來（同國一 g7a11、g7b3）
const PLAN = { g8a11: [10, 40, 2] }, planOf = u => PLAN[u] || [48, 8, 1];
// 站上的用語：左邊不能出現（右邊是建議）；數學詞用課本的說法
const WORDS = [['姐姐', '姊姊'], ['視頻', '影片'], ['信息', '資訊'], ['質量', '品質／重量'], ['屏幕', '螢幕'], ['默認', '預設'], ['數據', '資料'], ['勾股定理', '畢氏定理'], ['分解因式', '因式分解'], ['韋達', '（國中不教）'], ['概率', '機率'], ['眾數為', '眾數是'], ['箱線圖', '盒狀圖'], ['箱形圖', '盒狀圖'], ['f(x)', 'y＝…（國中不用 f(x)）'], ['小學', '國小'], ['土豆', '馬鈴薯'], ['公交', '公車'], ['打印', '列印']];

// ---------- 另一個算式計算機（驗算用，跟引擎的 exParse 沒有關係）：字串 → 數字；看不懂回 NaN ----------
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', ENV = [{ x: 1.3719, y: -0.8271, a: 2.177, b: -1.449, n: 3.313, k: 0.731, m: 1.913, r: 2.719, t: 0.577 }, { x: -2.6113, y: 1.9371, a: -0.713, b: 3.191, n: 5.177, k: -1.373, m: 0.617, r: 1.231, t: 2.113 }];
function num(src, env) {
  if (typeof src === 'number') return src; if (Array.isArray(src)) return src[0] / src[1]; if (typeof src === 'function') return src(env || ENV[0]);
  let s = String(src).replace(/<[^>]+>/g, '').replace(/\[\[/g, '((').replace(/\]\]/g, '))').replace(/[{［]/g, '(').replace(/[}］]/g, ')').replace(/＋/g, '+').replace(/[−－]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/\s/g, ''), i = 0;
  // [[a＋b/c]] 的分子、分母各自是一整塊
  s = s.replace(/\(\(([^()]*(?:\([^()]*\)[^()]*)*)\/([^()/]*(?:\([^()]*\)[^()]*)*)\)\)/g, '(($1)/($2))');
  const sum = () => { let v = term(); while (s[i] === '+' || s[i] === '-') { const o = s[i++], w = term(); v = o === '+' ? v + w : v - w; } return v; };
  const term = () => { let v = una(); for (;;) { if (s[i] === '*') { i++; v *= una(); } else if (s[i] === '/') { i++; v /= una(); } else if (i < s.length && /[\d(√πa-z|]/i.test(s[i]) && !(s[i] === '|' && bar)) v *= pow(); else return v; } };
  const una = () => { if (s[i] === '-') { i++; return -una(); } if (s[i] === '+') { i++; return una(); } return pow(); };
  const pow = () => { let v = atom(), e = ''; while (i < s.length && SUP.includes(s[i])) e += SUP.indexOf(s[i++]); return e ? Math.pow(v, +e) : v; };
  let bar = 0;
  const atom = () => {
    const c = s[i]; if (c === '(') { i++; const v = sum(); if (s[i++] !== ')') return NaN; return v; }
    if (c === '|') { i++; bar++; const v = sum(); bar--; if (s[i++] !== '|') return NaN; return Math.abs(v); }
    if (c === '√') { i++; const m = /^\d+(\.\d+)?/.exec(s.slice(i)); if (m) { i += m[0].length; return Math.sqrt(+m[0]); } return Math.sqrt(atom()); }
    if (c === 'π') { i++; return Math.PI; }
    const m = /^\d+(\.\d+)?/.exec(s.slice(i)); if (m) { i += m[0].length; return +m[0]; }
    if (/[a-z]/i.test(c || '')) { i++; const e = env || ENV[0]; return c.toLowerCase() in e ? e[c.toLowerCase()] : NaN; }
    i++; return NaN;
  };
  const v = sum(); return i >= s.length ? v : NaN;
}
const near = (a, b) => isFinite(a) && isFinite(b) && Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
const sameVal = (a, b) => ENV.every(e => near(num(a, e), num(b, e)));   // 多項式用兩組亂數代進去比
const optVal = (a, b) => typeof a === 'string' && typeof b === 'string' && a === b || (typeof a === 'object' && !Array.isArray(a) && JSON.stringify(a) === JSON.stringify(b)) || (!/[^\x00-\xff√π²³⁴＋−×÷０-９]/.test(String(a) + String(b)) && !/,/.test(typeof a === 'string' ? a : '') && sameVal(a, b));

// ---------- 列式（setupOpts）：錯的列式代回去不可以也成立 ----------
function setupBad(q, MG) {
  const T = q.setupOpts.map(o => String(Array.isArray(o) ? o[0] : o).replace(/^[一-鿿]+[＝=]/, '')), ans = q.t === 'num' ? [num(q.a)] : q.a.map(x => num(x));
  const rel = s => { const m = /^(.*?)(≤|≥|＜|＞|<|>|＝|=|：)(.*)$/.exec(s); if (!m) return { op: '', f: e => num(s, e) }; if (/：/.test(s)) { const p = s.split(/[：＝=]/); if (p.length !== 4) return null; return { op: '=', f: e => num(p[0], e) * num(p[3], e) - num(p[1], e) * num(p[2], e) }; } return { op: /[＝=]/.test(m[2]) ? '=' : m[2], f: e => num(m[1], e) - num(m[3], e) }; };
  const sys = s => s.split('，').map(rel), E = T.map(sys); if (E.some(x => x.some(y => !y || !isFinite(y.f(ENV[0]))))) return '看不懂的列式：' + T.filter((s, i) => E[i].some(y => !y || !isFinite(y.f(ENV[0])))).join('｜');
  const c = E[0], kind = x => x.map(y => y.op ? 'r' : 'v').join(); if (E.some(x => kind(x)[0] !== kind(c)[0])) return '列式有的是方程式、有的是算式';
  if (!c[0].op) { const v = c[0].f({}); if (q.t !== 'mc' && ans.length === 1 && !near(v, ans[0])) return '正確的列式算出來是 ' + v + '，不是答案 ' + ans[0]; return E.slice(1).some(x => near(x[0].f({}), v)) ? '有錯的列式算出來也一樣（' + v + '）' : ''; }
  // 方程式：找正確式的解（二次以內），取跟答案有關的那個解；代進錯式不能也成立
  let env = [];
  if (c.length === 2) { const g = c.map(y => { const k = y.f({ x: 0, y: 0 }); return [y.f({ x: 1, y: 0 }) - k, y.f({ x: 0, y: 1 }) - k, -k]; }), D = g[0][0] * g[1][1] - g[0][1] * g[1][0]; if (near(D, 0)) return '正確的聯立沒有唯一解'; env = [{ x: (g[0][2] * g[1][1] - g[0][1] * g[1][2]) / D, y: (g[0][0] * g[1][2] - g[0][2] * g[1][0]) / D }]; }
  else { const f = x => c[0].f({ x }), C = f(0), A = (f(1) + f(-1)) / 2 - C, B = (f(1) - f(-1)) / 2; if (!near(f(3), 9 * A + 3 * B + C)) return '正確的列式不是 x 的一次或二次方程式'; const D = B * B - 4 * A * C; if (D < 0) return '正確的列式沒有解'; env = (near(A, 0) ? [-C / B] : [(-B + Math.sqrt(D)) / 2 / A, (-B - Math.sqrt(D)) / 2 / A]).map(x => ({ x })); const hit = env.filter(e => ans.some(a => near(a, e.x))); if (hit.length) env = hit; else env = env.filter(e => e.x > 0); }
  if (!c.every(y => env.every(e => near(y.f(e), 0)))) return '解代回正確的列式不成立';
  return E.slice(1).some(x => env.some(e => x.every(y => y.op === '=' && near(y.f(e), 0)))) ? '有錯的列式代 ' + JSON.stringify(env[0]) + ' 也成立' : '';
}

// ---------- 檢查一個單元（不開瀏覽器）：回 {bad:[…], warn:[…], n, info} ----------
function checkUnit(MG, uid, opt = {}) {
  const H = MG.H, ERR = require(path.join(DIR, 'g7-err.js')), bad = [], warn = [], no = (c, m) => { if (!c) bad.push(m); }, hm = (c, m) => { if (!c) warn.push(m); };
  const U = MG.UNITS[uid]; if (!U) return { bad: [uid + '：沒有這個單元檔（MG.unit 沒跑到）'], warn, n: 0 };
  let bank; try { bank = MG.bank(uid); } catch (e) { return { bad: ['出題失敗：' + e.message], warn, n: 0 }; }
  const vf = path.join(__dirname, 'mg-verify', uid + '.js'); if (!fs.existsSync(vf)) return { bad: ['沒有驗算檔 test/mg-verify/' + uid + '.js'], warn, n: 0 };
  const V = require(vf), lits = MG.lits(uid), all = bank.concat(lits.flatMap(L => L.qs)), P = MG.plain;
  // 題數、難度、混排
  const w = bank.filter(q => /^w/.test(q.k)).length, prog = bank.length - w, p = planOf(uid), d = [1, 2, 3].map(k => bank.filter(q => q.d === k).length), lo = x => Math.floor(x * 0.85), hi = x => Math.ceil(x * 1.15);
  no(prog >= lo(p[0]) && prog <= hi(p[0]), `程式題 ${prog} 題，要 ${lo(p[0])}～${hi(p[0])} 題`); no(w >= lo(p[1]) && w <= hi(p[1]), `應用題（k 以 w 開頭）${w} 題，要 ${lo(p[1])}～${hi(p[1])} 題`); no(lits.length === p[2], `素養題組 ${lits.length} 組，要 ${p[2]} 組`);
  no(d[0] / bank.length >= 0.3 && d[1] > 0 && d[2] / bank.length >= 0.1 && d[2] / bank.length <= 0.35, `難度 d1／d2／d3＝${d}，要約 4:4:2（d1 ≥30%、d3 10～35%）`);
  [1, 2, 3].forEach(k => { const t = new Set(bank.filter(q => q.d === k).map(q => q.t)); no(['num', 'nums', 'ex'].some(x => t.has(x)) && (t.has('mc') || t.has('set')), `d${k} 要同時有填答和選擇（現在只有 ${[...t]}）`); });
  no(new Set(all.map(q => q.id)).size === all.length, '題目 id 重複');
  // 重點卡、學頁、題組
  no(U.cards.length >= 4 && U.cards.length <= 6 && U.cards.every(c => c.t && c.ex && c.why), '重點卡 4～6 張，每張都要有 t（重點）、ex（例題）、why（為什麼）'); no(U.pending === '待課本核對', "要有 pending:'待課本核對'"); no(ERR[U.e0 || 'calc'], 'e0 不在錯誤類型表：' + U.e0);
  no((U.learn || []).length >= 1, '學頁 learn 至少 1 個步驟動畫'); (U.learn || []).forEach((s, i) => { if (s.steps && s.frames) no(s.title && s.frames.length >= 3 && s.frames.every(f => f.t && (f.m || f.svg || f.t)) && (s.k || []).every(k => U.gens.some(g => g.k === k)), `learn 第 ${i + 1} 個：要有 title、3 格以上、每格有說明 t，k 要是這個單元的題型`); });
  lits.forEach(L => no(L.qs.length === 3 && L.qs.some(q => q.d === 3) && L.ctx && L.ctx.text && L.ctx.src, L.id + '：素養題組 3 題、至少 1 題 d3、ctx 要有 text 和 src'));
  // 逐題
  const txts = {}, words = (id, s) => { s = String(s || ''); WORDS.forEach(x => no(s.indexOf(x[0]) < 0, `${id} 用語：「${x[0]}」→「${x[1]}」`)); no(!/undefined|NaN|Infinity|\[object/.test(s), id + ' 文字裡有 undefined／NaN'); no(!/\[\[|\]\]/.test(MG.html(s)), id + ' 分數記號 [[ ]] 沒畫出來：' + s.slice(0, 60)); no(!/√\{/.test(MG.html(s)), id + ' 根號記號 √{ } 沒畫出來：' + s.slice(0, 60)); no(!/＋ ?[−-]|--|−−/.test(P(s).replace(/\([−-]/g, '')), id + ' 有「＋−」或兩個負號連在一起：' + P(s).slice(0, 60)); no(!/(^|[^\d.])1x|(^|[^\d.])0x|[＋−] 0(?![\d.])/.test(P(s)), id + ' 有 1x、0x 或 ＋ 0：' + P(s).slice(0, 60)); };
  U.cards.forEach((c, i) => words('重點卡' + (i + 1), c.t + c.ex + c.why)); (U.learn || []).forEach((s, i) => (s.frames || []).forEach((f, j) => words('學頁' + (i + 1) + '-' + (j + 1), f.t + (f.m || '')))); lits.forEach(L => words(L.id, (L.ctx.cap || '') + L.ctx.text + (L.ctx.table || []).flat().join(' ')));
  const verify = (q, id) => {   // 用驗算檔重算
    const f = V[q.k] || V[uid + '-' + q.k] || V[q.id]; if (typeof f !== 'function') return no(false, id + ' 沒有驗算（驗算檔要有 ' + (q.lit ? q.id : q.k) + '）');
    let e; try { e = f(q.v || {}, q); } catch (x) { return no(false, id + ' 驗算檔出錯：' + x.message); }
    const say = () => id + ' 答案 ' + P(MG.ansText(q)) + ' 和驗算不合：' + (typeof e === 'function' ? '函式' : JSON.stringify(e)) + '　題目：' + P(q.q).slice(0, 80);
    if (q.t === 'num') return no(near(num(e), num(q.a)), say());
    if (q.t === 'nums') return no(Array.isArray(e) && e.length === q.a.length && e.every((x, i) => near(num(x), num(q.a[i]))), say());
    if (q.t === 'grid') return no(JSON.stringify(e.map(String).sort()) === JSON.stringify(q.a.map(String).sort()), say());
    if (q.t === 'ex') {
      const es = Array.isArray(e) ? e : [e];
      if (q.form === 'ratio') return no(es.length === q.a.length && es.every((x, i) => near(num(x) * num(q.a[0]), num(es[0]) * num(q.a[i]))), say());
      if (q.sol || q.any) { const a = q.a.slice(), u = q.sol ? es.filter((x, i) => !es.slice(0, i).some(y => sameVal(x, y))) : es; return no(u.length === a.length && u.every(x => { const i = a.findIndex(y => sameVal(x, y)); if (i >= 0) a.splice(i, 1); return i >= 0; }), say()); }
      return no(es.length === q.a.length && es.every((x, i) => sameVal(x, q.a[i])), say());
    }
    const want = q.t === 'set' || Array.isArray(e) && !(e.length === 2 && e.every(Number.isInteger) && q.ov.every(Array.isArray)) ? [].concat(e) : [e], hit = q.ov.map((x, i) => want.some(y => optVal(x, y)) ? i : -1).filter(i => i >= 0);
    no(JSON.stringify(hit) === JSON.stringify([].concat(q.a).sort((a, b) => a - b)), id + ' 驗算說正解是第 ' + hit.map(i => i + 1).join('、') + ' 個選項，題目寫第 ' + [].concat(q.a).map(i => i + 1) + ' 個　' + P(q.q).slice(0, 80) + '　' + q.opts.map(P).join('／') + '　驗算：' + JSON.stringify(e));
  };
  const typed = x => typeof x === 'number' || H.isR(x) ? (H.toDec(x) || H.R(x)[0] + '/' + H.R(x)[1]) : String(x), wrap = (q, a) => q.t === 'num' ? (q.form === 'f' ? (r => { r = H.R(r); return r[1] === 1 ? { w: '' + r[0], n: '', d: '' } : { w: '', n: '' + r[0], d: '' + r[1] }; })(a) : typed(a)) : q.t === 'nums' ? (Array.isArray(a) && Array.isArray(a[0]) ? a : q.a.map(() => a)).map(typed) : [].concat(a);
  const right = q => q.t === 'num' ? (q.mixed ? (r => ({ w: '' + Math.floor(r[0] / r[1]), n: '' + r[0] % r[1], d: '' + r[1] }))(q.a) : wrap(q, q.a)) : q.t === 'nums' ? q.a.map(typed) : q.t === 'ex' ? (q.sol && !q.a.length ? ['無解'] : q.sol && q.a.length === 1 ? [q.a[0], '重根'] : q.a) : q.a;
  all.forEach(q => {
    const id = q.id, t = P(q.q); words(id, q.q + q.why + (q.opts || []).join('') + (q.err || []).map(e => e[1]).join(''));
    no(q.q && q.why, id + ' 少了題目或解說'); hm(t.length <= 130, id + ' 題目 ' + t.length + ' 個字，太長了'); hm(P(q.why).length <= 170, id + ' 解說 ' + P(q.why).length + ' 個字，太長了');
    const key = t + (q.opts || []).map(P).sort().join('｜') + (q.svg && !/\d/.test(t) ? q.svg : ''); no(!txts[key], id + ' 和 ' + txts[key] + ' 題目一樣：' + t.slice(0, 60)); txts[key] = id;
    if (/圓周率/.test(t)) no(/3\.14|π/.test(t), id + ' 用到圓周率要寫明「用 3.14 算」或「用 π 表示」');
    if (q.t === 'num' || q.t === 'nums') [].concat(q.t === 'num' ? [q.a] : q.a).forEach((x, i) => no(H.nice(x, Array.isArray(q.nice) ? q.nice[i] : q.nice), id + ' 答案不漂亮：' + H.fmt(x)));
    if ((q.t === 'num' || q.t === 'nums') && !q.neg && !q.form) no([].concat(q.t === 'num' ? [q.a] : q.a).every(x => H.cmp(x, 0) >= 0), id + ' 答案有負數，要加 neg:true 才有 ± 鈕');
    if (/^(人|個|本|張|隻|輛|臺|台|次|題|歲|年|天|顆|盒|包|瓶|支|枝|件|位|名|組|頁|元)$/.test(q.suf || '') && q.t === 'num' && !/平均/.test(t)) no(q.a[1] === 1, id + ' 個數的答案不是整數：' + H.fmt(q.a) + q.suf);
    // 錯法
    if (q.t === 'num' || q.t === 'nums' || q.t === 'ex') {
      no((q.err || []).length >= 1, id + ' 至少要 1 個常見錯法 err'); (q.err || []).forEach(e => { no(e.length === 3 && e[1] && ERR[e[2]], id + ' err 要寫成 [錯答, 說明, 錯誤類型]，類型在 g7-err.js：' + JSON.stringify(e)); });
      no(!MG.errHit(q), id + ' 用錯的方法剛好算出正確答案：' + JSON.stringify(q.err)); (q.err || []).forEach((e, i) => hm(!(q.err.slice(0, i).some(y => JSON.stringify(y[0]) === JSON.stringify(e[0]))), id + ' 兩個錯法算出一樣的數 ' + JSON.stringify(e[0]) + '（只會顯示前面那句）'));
      (q.err || []).forEach(e => { let r; try { r = MG.check(q, wrap(q, e[0])); } catch (x) { return no(false, id + ' 判分丟錯 ' + JSON.stringify(e[0]) + ' ' + x.message); } no(!r.ok && !r.soft, id + ' 錯答 ' + JSON.stringify(e[0]) + ' 沒有被判錯：' + (r.msg || '判對了')); });
    } else if (q.t !== 'grid') {
      const n = q.opts.map(P); no(q.opts.length >= 3 && new Set(n).size === n.length && q.ov && q.ov.length === q.opts.length, id + ' 選項要 3 個以上、不重複，還要有 ov（選項的值）：' + n.join('／'));
      if (!q.eqv && q.ov) q.ov.forEach((x, i) => q.ov.slice(0, i).forEach((y, j) => no(!optVal(x, y), id + ' 第 ' + (j + 1) + '、' + (i + 1) + ' 個選項一樣大：' + n[j] + '／' + n[i])));
      if (q.t === 'mc') { no(Array.isArray(q.oe) && q.oe.every((e, i) => i === q.a ? !e : ERR[e]), id + ' 每個錯的選項都要有錯誤類型 oe（用 H.mce 就會有）'); no(n.some((x, i) => i !== q.a && x.length >= n[q.a].length), id + ' 正解是唯一最長的選項：' + n.join('／')); no(n[q.a].length < 3 || /^[\d\s.°度−＋＜＞＝/√π]+$/.test(n[q.a]) || t.indexOf(n[q.a]) < 0, id + ' 題目裡就寫了正解：' + n[q.a]); }
      else no(q.a.length >= 1 && q.a.length < q.opts.length, id + ' 複選不能全選或全不選');
    }
    if (q.setupOpts) { no(typeof q.setupOpts[0] === 'string' && q.setupOpts.length >= 3 && q.setupOpts.slice(1).every(o => Array.isArray(o) && ERR[o[1]]), id + ' setupOpts 要寫成 [正確式, [錯式, 類型], [錯式, 類型]…]'); const m = q.soSkip ? '' : setupBad(q, MG); no(!m, id + ' 列式：' + m); }
    let r; try { r = MG.check(q, right(q)); } catch (x) { r = { msg: x.message }; } no(r.ok, id + ' 照正解作答沒有判對：' + JSON.stringify(right(q)) + ' ' + r.msg);
    no(MG.fromMistake(MG.mkEntry(q).p) === q, id + ' 錯題找不回原題'); verify(q, id);
    if (q.svg) svgBad(H, q.svg).forEach(m => no(false, id + ' 圖：' + m)); hm(!(q.ctx && q.ctx.svg && svgBad(H, q.ctx.svg).length), id + ' 題組的圖有字超出');
  });
  U.cards.forEach((c, i) => c.svg && svgBad(H, c.svg).forEach(m => no(false, '重點卡' + (i + 1) + ' 圖：' + m)));
  U.gens.forEach(g => { const q = bank.filter(x => x.k === g.k), a = new Set(q.map(x => P(MG.ansText(x)))); hm(q.length < 3 || a.size > 1, g.k + ' 的 ' + q.length + ' 題答案都是「' + [...a][0] + '」'); });
  // 每個題型再抽 40 組亂數：題庫沒抽到的數字也要對（之後改題數不會踩到）
  let more = 0; U.gens.forEach(g => { for (let i = 0; i < 40; i++) { let q; try { q = g.f(MG.rng('chk|' + uid + g.k + i), H, i % g.n); } catch (e) { if (e.redo) continue; no(false, g.k + ' 亂數 ' + i + ' 出題丟錯：' + e.message); return; } if (!q || MG.errHit(q) || q.t === 'mc' && q.ov.some((x, j) => j !== q.a && optVal(x, q.ov[q.a]))) continue; more++; const b0 = bad.length; q.k = g.k; q.u = uid; q.id = uid + '-' + g.k + '（亂數' + i + '）'; verify(q, q.id); if (q.svg) svgBad(H, q.svg).forEach(m => no(false, q.id + ' 圖：' + m)); if (bad.length > b0) return; } });
  const R = MG.rng(7), rd = MG.round(uid, {}, {}, R), ex = MG.unitExam(uid, R); no(rd.length === 15 && ex.length === 20 && new Set(ex.map(q => q.id)).size === 20, '練習 15 題、測驗 20 題抽不滿');
  return { bad, warn, n: all.length, more, info: { 程式題: prog, 應用題: w, 題組: lits.length, 難度: d.join('/'), 題型: Object.entries(bank.reduce((o, q) => (o[q.t] = (o[q.t] || 0) + 1, o), {})).map(x => x.join(' ')).join('、'), 有圖: all.filter(q => q.svg).length } };
}
// 圖：字在框裡、手機上看得到（≥11px）、字和字不疊
function svgBad(H, svg) {
  const vb = /viewBox="([-\d. ]+)"/.exec(svg)[1].split(' ').map(Number), out = [], box = [], E = { '&lt;': '<', '&gt;': '>', '&amp;': '&' }, k = Math.min(1, 303 / vb[2]), g = /<g transform="translate\(([-\d.]+) ([-\d.]+)\)"/.exec(svg), dx = g ? +g[1] : 0, dy = g ? +g[2] : 0;
  svg.replace(/<text([^>]*)>([\s\S]*?)<\/text>/g, (_, at, s) => {
    const A = (n, d) => { const m = new RegExp('\\b' + n + '="([^"]*)"').exec(at); return m ? m[1] : d; }; s = s.replace(/<[^>]+>/g, '').replace(/&(lt|gt|amp);/g, c => E[c]); if (!s.trim()) return;
    const f = +A('font-size', 16), w = H.tw(s, f), an = A('text-anchor', 'start'), x = +A('x', 0) + dx - (an === 'middle' ? w / 2 : an === 'end' ? w : 0), y = +A('y', 0) + dy;
    if (x < -2 || x + w > vb[2] + 2 || y - f * 0.75 < -2 || y > vb[3] + 2) out.push('「' + s + '」超出圖框'); if (f * k < 11 && !/--s:/.test(at)) out.push('「' + s + '」手機上只有 ' + (f * k).toFixed(1) + 'px');
    const b = [x + 1, y - f * 0.72, w - 2, f * 0.72]; box.forEach(c => { if (b[0] < c[0] + c[2] && c[0] < b[0] + b[2] && b[1] < c[1] + c[3] && c[1] < b[1] + b[3]) out.push('「' + s + '」和「' + c[4] + '」疊在一起'); }); box.push(b.concat(s)); });
  return out;
}

// ---------- 瀏覽器：375 寬，每一題真的看、真的作答 ----------
const PAGE = `
  const wait = ms => new Promise(r => setTimeout(r, ms)), out = [], all = MG.bank(UID).concat(MG.lits(UID).flatMap(L => L.qs)), $ = s => document.querySelector(s), typed = x => { x = MG.H.R(x); return (MG.H.toDec(x) || x[0] + '/' + x[1]).replace('-', '−'); };
  const layout = (box, id) => {
    if (document.documentElement.scrollWidth > innerWidth + 1) out.push(id + ' 整頁可以左右捲（' + document.documentElement.scrollWidth + 'px）');
    box.querySelectorAll('.q-text,.q-text *,.opts .btn,.ans *,.fb,.fb *,svg,.ex,.why,.lit-ctx,table').forEach(e => { if (e.closest('.tw') || e.closest('svg') && e.tagName !== 'svg') return; const r = e.getBoundingClientRect(); if (r.width && (r.right > innerWidth + 1 || r.left < -1)) out.push(id + ' 超出畫面：' + (e.textContent || e.tagName).trim().slice(0, 30)); });
    box.querySelectorAll('button:not([hidden])').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && (r.height < 43.5 || r.width < 43.5)) out.push(id + ' 按鈕太小：' + e.textContent.trim().slice(0, 12) + ' ' + Math.round(r.width) + '×' + Math.round(r.height)); });
    box.querySelectorAll('svg.mg-svg').forEach(s => { const S = s.getBoundingClientRect(), k = S.width / s.viewBox.baseVal.width, bs = []; s.querySelectorAll('text').forEach(t => { if (!t.textContent.trim()) return; const b = t.getBoundingClientRect(), f = parseFloat(getComputedStyle(t).fontSize) * k; if (f < 10.9) out.push(id + ' 圖上的字太小：' + t.textContent + ' ' + f.toFixed(1) + 'px'); if (b.left < S.left - 2 || b.right > S.right + 2 || b.top < S.top - 5 || b.bottom > S.bottom + 5) out.push(id + ' 圖上的字超出圖框：' + t.textContent); bs.forEach(c => { const x = Math.min(b.right, c[0].right) - Math.max(b.left, c[0].left), y = Math.min(b.bottom, c[0].bottom) - Math.max(b.top, c[0].top); if (x > 3 && y > f * 0.45) out.push(id + ' 圖上的字疊在一起：' + t.textContent + '／' + c[1]); }); bs.push([b, t.textContent]); }); });
  };
  // 照手機的樣子把答案打進格子：數字、小數點、斜線用鍵盤，其他符號一定要有按鍵可以按
  const type = (inp, s, box) => { inp.focus(); inp.value = ''; for (const c of s) { if (/[\\d./]/.test(c)) { const p = inp.selectionStart; inp.setRangeText(c, p, p, 'end'); inp.dispatchEvent(new Event('input', { bubbles: true })); } else { const b = [...box.querySelectorAll('[data-ek]')].find(x => x.dataset.ek === c); if (!b) return c; b.click(); } } return inp.value.replace(/\\s/g, '') === s.replace(/\\s/g, '') ? '' : '打成 ' + inp.value; };
  const answer = (Q, box) => {
    const inp = f => box.querySelector('[data-f="' + f + '"]'), put = (f, s) => { const e = inp(f); e.value = s; e.dispatchEvent(new Event('input', { bubbles: true })); if (/^−/.test(s) && !box.querySelector('[data-pm="' + f + '"]')) out.push(Q.id + ' 答案是負數，可是沒有 ± 鈕'); };
    if (Q.t === 'mc' || Q.t === 'set') return [].concat(Q.a).forEach(i => box.querySelector('[data-o="' + i + '"]').click());
    if (Q.t === 'num' && Q.form === 'f') { const w = Q.mixed ? Math.floor(Q.a[0] / Q.a[1]) : 0; if (Q.a[1] === 1) put('w', '' + Q.a[0]); else { if (w) put('w', '' + w); put('n', '' + (Q.a[0] - w * Q.a[1])); put('d', '' + Q.a[1]); } return; }
    if (Q.t === 'num') return put('v', typed(Q.a)); if (Q.t === 'nums') return Q.a.forEach((x, i) => put('v' + i, typed(x)));
    if (Q.t === 'grid') { const s = box.querySelector('.g7grid'); s.setAttribute('data-sel', Q.a.map(String).join(';')); return; }
    if (Q.sol && !Q.a.length) return [...box.querySelectorAll('[data-ek]')].find(x => x.dataset.ek === '無解').click();
    Q.a.forEach((s, i) => { const m = type(inp('v' + i), MG.exShow(s).replace(/<[^>]+>/g, '') && s, box); if (m) out.push(Q.id + ' 答案 ' + s + ' 打不進去：' + (m.length === 1 ? '沒有「' + m + '」鍵' : m)); });
    if (Q.sol && Q.a.length === 1) [...box.querySelectorAll('[data-ek]')].find(x => x.dataset.ek === '重根').click();
  };`;
// 排隊：很多作者同時跑，全機最多 3 個 Chrome。占用本機埠當鎖：程式結束或當掉，系統自動放掉；卡住超過 5 分鐘也放掉
const SLOTS = [38471, 38472, 38473], HOLD = 5 * 60e3, STUCK = 2 * 60e3;   // 平常一個單元 10 秒內
async function slot(say = console.log) {
  for (let told = 0; ; told = 1) {
    for (const p of SLOTS) { const s = require('net').createServer(); if (await new Promise((ok, no) => { s.once('error', e => e.code === 'EADDRINUSE' ? ok(false) : no(e)); s.listen(p, '127.0.0.1', () => ok(true)); })) { const t = setTimeout(() => s.close(), HOLD); return () => { clearTimeout(t); s.close(); }; } }
    if (!told) say('瀏覽器檢查排隊中（同時最多 ' + SLOTS.length + ' 個），等前面的人跑完會自動開始…'); await new Promise(r => setTimeout(r, 1000 + Math.random() * 1000));
  }
}
async function browse(uid) {
  const free = await slot();
  try {
    for (let n = 1; ; n++) {   // 2 分鐘還沒跑完＝Chrome 沒反應：關掉重開一次，再不行就報錯
      const box = {}; let t; const late = new Promise(r => { t = setTimeout(r, STUCK, 'late'); }), run = look(uid, box); run.catch(() => { });
      const r = await Promise.race([run, late]).finally(() => clearTimeout(t)); if (r !== 'late') return r;
      if (box.B) await Promise.race([box.B.close(), new Promise(r => setTimeout(r, 15e3))]); if (n === 2) return ['瀏覽器檢查 2 次都超過 ' + STUCK / 60e3 + ' 分鐘沒跑完，等一下再跑'];
      console.log('瀏覽器 ' + STUCK / 60e3 + ' 分鐘沒反應，關掉重開一次');
    }
  } finally { free(); }
}
async function look(uid, box) {
  const B = box.B = await require('./mg-browser.js').open(ROOT, { w: 375, h: 740, unit: uid }), bad = [];
  const run = s => B.ev(`const UID = ${JSON.stringify(uid)};${PAGE}\n${s}\nreturn out;`);
  try {
    const url = '/math/grade.html?u=' + uid; await B.go(url); await B.login();
    bad.push(...await run(`layout(document.getElementById('learn'), '學頁'); if (/製作中|打不開/.test(document.getElementById('learn').textContent)) out.push('學頁有元件沒畫出來'); for (const el of document.querySelectorAll('.g7l')) { let n = 0, b; while ((b = el.querySelector('[data-a="next"]')) && !b.disabled && n++ < 30) { b.click(); await wait(30); layout(el, '學頁動畫第 ' + (n + 1) + ' 步'); } }`));
    bad.push(...await run(`MG.round = () => all; document.getElementById('tab-prac').click(); $('#p-go').click();
      for (let i = 0; i < all.length; i++) { const Q = all[i], card = $('#p-card'); if (!card) { out.push('第 ' + (i + 1) + ' 題沒有畫出來'); break; } layout(card, Q.id);
        if (Q.setupOpts) { $('[data-so="0"]').click(); $('#p-ok').click(); layout(card, Q.id + ' 第 2 步'); }
        answer(Q, card); layout(card, Q.id + ' 作答後'); $('#p-ok').click(); const fb = $('#p-fb'); if (!fb || !fb.classList.contains('ok')) { out.push(Q.id + ' 照正解作答沒有判對：' + ((fb || $('#p-msg') || {}).textContent || '').slice(0, 80)); if (!fb) { MGPage.P().idx = i; break; } } else layout($('#prac'), Q.id + ' 解說'); $('#p-next').click(); }`));
    await B.go(url); await B.login();
    bad.push(...await run(`document.getElementById('tab-exam').click(); $('#e-go').click(); layout($('#exam'), '測驗卷'); const E = MGPage.E(); document.querySelectorAll('.ex-item').forEach(el => answer(E.qs[+el.dataset.i], el)); $('#e-submit').click(); await wait(50); layout($('#exam'), '測驗結果'); if (!/^100 分/.test(($('#e-score') || {}).textContent || '')) out.push('測驗全部寫正解沒有 100 分：' + (($('#e-score') || $('#e-msg') || {}).textContent));`));
    B.errors.forEach(e => bad.push('頁面 JS 錯誤：' + String(e).slice(0, 200)));
  } finally { await B.close(); }
  return [...new Set(bad)];
}
module.exports = { checkUnit, browse, slot, SLOTS, num, sameVal, setupBad, svgBad, planOf };

if (require.main === module) (async () => {
  const uid = process.argv[2], arg = k => process.argv.find(x => x.indexOf('--' + k) === 0), f = path.join(DIR, uid + '.js');
  if (!/^g[89][ab]\d+$/.test(uid || '') || !fs.existsSync(f)) { console.log('用法：node test/mg-check.js g8a5 [--快] [--看] [--圖=檔名.html]' + (uid ? '\n找不到 ' + f : '')); process.exit(2); }
  const MG = require(path.join(DIR, '..', 'grade.js')); require(f);
  const src = fs.readFileSync(f), txt = src.toString('utf8'), r = checkUnit(MG, uid);
  if (src[0] === 0xef) r.bad.push('單元檔有 BOM，存成 UTF-8 無 BOM'); if (/\r/.test(txt)) r.bad.push('單元檔是 CRLF，要用 LF');
  if (arg('看')) MG.bank(uid).concat(MG.lits(uid).flatMap(L => L.qs)).forEach(q => console.log(`[${q.id} d${q.d} ${q.t}] ${MG.plain(q.q)}\n   答：${MG.plain(MG.ansText(q))}${q.opts ? '　選項：' + q.opts.map(MG.plain).join('／') : ''}\n   解：${MG.plain(q.why)}\n${(q.err || []).map(e => '   錯：' + MG.plain(e[0] && H(MG, e[0])) + '（' + e[2] + '）' + MG.plain(e[1])).join('\n')}`));
  if (arg('圖')) { const U = MG.UNITS[uid], it = U.cards.map((c, i) => ['重點卡' + (i + 1), c.svg]).concat((U.learn || []).flatMap(s => (s.frames || []).map((x, i) => [s.title + ' ' + (i + 1), x.svg])), MG.bank(uid).concat(MG.lits(uid).flatMap(L => [{ id: L.id + ' 題組', q: L.ctx.cap || '', svg: L.ctx.svg }, ...L.qs])).flatMap(q => [[q.id + ' ' + MG.plain(q.q), q.svg]].concat((q.opts || []).map((x, i) => [q.id + ' 選項 ' + (i + 1) + ([].concat(q.a).includes(i) ? '（正解）' : '') + (/<svg/.test(MG.html(x)) ? '' : ' ' + MG.plain(x)), (/<svg[\s\S]*<\/svg>/.exec(MG.html(x)) || [])[0]])))).filter(x => x[1]); fs.writeFileSync(arg('圖').split('=')[1], '<!DOCTYPE html><meta charset="utf-8"><style>body{font:13px sans-serif;display:flex;flex-wrap:wrap}div{width:303px;margin:5px;border:1px solid #ccc}svg{max-width:100%;height:auto;display:block}</style>' + it.map(x => '<div>' + x[1] + x[0] + '</div>').join('')); }
  const fast = arg('快') || arg('看') || arg('圖');   // 看題目、看圖不用排隊等瀏覽器
  if (!fast && !r.bad.some(x => /^出題失敗/.test(x))) { r.bad.push(...await browse(uid)); }
  console.log(`\n${MG.label(uid)} ${MG.bookOf(uid).title}（${uid}）：${r.n} 題，另抽 ${r.more || 0} 組亂數驗算`); if (r.info) console.log(Object.entries(r.info).map(x => x.join(' ')).join('｜'));
  r.warn.forEach(x => console.log('△ ' + x)); r.bad.slice(0, 60).forEach(x => console.log('✘ ' + x)); if (r.bad.length > 60) console.log('…還有 ' + (r.bad.length - 60) + ' 個'); console.log(r.bad.length ? r.bad.length + ' 個問題要修' : '✔ 全部通過' + (fast ? '（沒開瀏覽器；交件前要跑一次不加參數的）' : '')); process.exitCode = r.bad.length ? 1 : 0;
  function H(M, e) { return Array.isArray(e) && !M.H.isR(e) ? e.map(x => H(M, x)).join('、') : typeof e === 'string' ? M.exShow(e) : M.H.fmt(e); }
})();
