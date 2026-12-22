// anim.test.js — 🎬 動畫教學 math/anim.js＋math/anim/<段>.js 的共用檢查（2026-11-06）
// 用法：node test/anim.test.js（smoke.js 也會跑；每一段的檔都要在）；node test/anim.test.js U AA＝只查這幾段（別段還沒做好也能跑）。每段自己的數字驗算在 test/anim-<段>.test.js，這支會一個一個跑（也可單獨跑）
// - 每段：6～10 步（A～G 4～7 步）、每步一兩句、練習 2～3 題、答案自己判得對、每一步和補間中途畫得出來（沒有 NaN／undefined）
// - 段名、單元、標題的登記表 math/anim/reg-g5／g7／g8／g9.js：段名在那個年級的範圍裡、單元真的有、標題跟段檔一樣；中間可以空號；wip（還沒做好）的不查段檔，指定段名時照查
// - 科目頁（subjects.js）把每段掛在登記的單元；錯題庫對應（paper.js ANIM_F）
'use strict';
const path = require('path'), fs = require('fs'), root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim:', m); } };
const A = require(path.join(root, 'math', 'anim.js'));
const M = A.META, only = process.argv.slice(2).map(s => s.toUpperCase()), slot = k => k.length === 1 ? k.charCodeAt(0) - 65 : (k.charCodeAt(0) - 64) * 26 + k.charCodeAt(1) - 65;
const RUN = only.length ? only : A.ORDER.filter(k => !M[k].wip);
ok(RUN.every(k => M[k]), 'known segment ids: ' + RUN);
RUN.forEach(k => require(path.join(root, 'math', 'anim', k + '.js')));

// 登記表
const RANGE = { 5: ['A', 'AO'], 7: ['AP', 'BZ'], 8: ['CA', 'CZ'], 9: ['DA', 'DZ'] }, G5N = { g5a: 8, g5b: 10, g6a: 9, g6b: 6 }, regs = (globalThis.ANIM_REG || []);   // G5N＝五六年級每冊幾個單元
ok(regs.map(R => R.g).join() === '5,7,8,9' && regs.reduce((n, R) => n + R.segs.length, 0) === A.ORDER.length, '四座島各一個登記表，段名沒有重複');
A.ORDER.forEach(k => { const m = M[k], [a, b] = RANGE[m.g];
  ok(/^[A-Z]{1,2}$/.test(k) && slot(k) >= slot(a) && slot(k) <= slot(b), `${k} 在 ${a}～${b} 裡`);
  ok(m.units.every(u => { const b2 = u.slice(0, 3), n = +u.slice(3); return n >= 1 && n <= (G5N[b2] || (A.UNITS[b2] || []).length) && (m.g === 5 ? !!G5N[b2] : b2[1] === String(m.g)); }), `${k} 的單元存在、是這個年級的: ${m.units}`);
  ok(m.t && m.icon && A.plain(m.t).length <= 18, `${k} 有標題（18 字內）和圖示: ${m.t}`);
  if (m.wip) ok(true); else ok(fs.existsSync(path.join(root, 'math', 'anim', k + '.js')), `${k} 沒寫 wip，段檔要在`); });
RUN.filter(k => M[k]).forEach(k => ok(A.segs[k] && A.segs[k].title === M[k].t && A.segs[k].id === k && A.segs[k].icon === M[k].icon, '段檔的 id、標題、圖示跟登記表一樣: ' + k));
ok(JSON.stringify(A.vols().map(v => [v.n, v.ks[0], v.ks.length])) === JSON.stringify([['五上', 'A', 11], ['五下', 'L', 9], ['六上', 'U', 12], ['六下', 'AG', 9]]), '五六年級清單 ' + JSON.stringify(A.vols()));
ok([7, 8, 9].every(g => A.vols(g).every(v => '七八九'[g - 7] === v.n[0] && v.ks.every(k => M[k].g === g && !M[k].wip))), '國中清單只有那個年級、沒有 wip');
// 空號、沒做好的：清單和下一段都跳過
{ const keep = JSON.stringify(M); ['B', 'C', 'V'].forEach(k => { M[k].wip = true; }); const V = A.vols(); ok(V[0].ks.join() === 'A,D,E,F,G,H,I,J,K' && V[2].ks[1] === 'W', 'vols() 跳過 wip'); Object.assign(M, JSON.parse(keep)); }

const html = fs.readFileSync(path.join(root, 'math', 'anim.html'), 'utf8').replace(/\?v=[0-9a-f]+"/g, '"'), sj = fs.readFileSync(path.join(root, 'subjects.js'), 'utf8');   // 部署版有 ?v=雜湊
{ const at = x => html.indexOf(`src="${x}"`); ok(['g5', 'g7', 'g8', 'g9'].every(g => at(`anim/reg-${g}.js`) > 0 && at(`anim/reg-${g}.js`) < at('anim.js')) && !/src="anim\/[A-Z]/.test(html), 'anim.html 先載登記表再載 anim.js，段檔不預先載'); }
ok(sj.includes("src: `math/anim.html?id=${c}`") && sj.includes("src: 'math/anim.html'") && sj.includes("src: `math/anim.html?g=${g}`"), 'subjects.js: 🎬 卡和 anim-<段> 的網址');
ok(/null, \[\{ learn: \[an\('H'\), an\('I'\), an\('J'\), an\('K'\)\] \}\]\];/.test(sj), 'subjects.js: H～K 在五上單元八');
// 圖的顏色都走 h.C（--an-* 變數），星空夜讀才看得到；L、M 積木的固定中間色例外
RUN.filter(k => slot(k) >= slot('N')).forEach(k => ok(!/#[0-9a-fA-F]{3,8}\b|rgba?\(/.test(fs.readFileSync(path.join(root, 'math', 'anim', k + '.js'), 'utf8')), 'seg ' + k + ' no hard-coded colour'));

// 國中段：負號用 −、次方用 ^{}、沒有沒關好的括號
RUN.filter(k => M[k] && M[k].g > 5).forEach(k => { const S = A.segs[k]; S.steps.map(x => x.t).concat(...S.prac.map(p => [p.q, p.why, ...(p.opts || []), ...(p.fields || []).flatMap(f => [f.lab || '', f.suf || ''])])).forEach(t => { ok(!/-/.test(t), `${k} 負號用 −（不是 -）: ${t}`); ok(!/[²³⁰¹⁴-⁹₀-₉]/.test(t), `${k} 次方寫 ^{2}: ${t}`); ok(!/[{}[\]]|[\^√~]$/.test(A.plain(t)) && !/\^(?!\{)/.test(t), `${k} 數學式沒寫好: ${t}`); }); });

// 短坐標、比包成 .nw（國中段不從中間換行；anim.html 的 .jh .nw）；太長的、標籤沒成對的照舊
{ const nw = s => (A.fmt(s).match(/<span class="nw">/g) || []).length, txt = s => A.fmt(s).replace(/<[^>]*>/g, '');
  [['頂點在 (3, 0)。', 1], ['點 A(−3, 5) 和 B(2, −7)', 2], ['8：12：15 和 2x：3y', 2], ['([[1/2]], 3)', 1], ['~{AB}：~{CD}＝2：3', 2], ['([[−b/2a]], [[4ac−b^{2}/4a]])', 0], ['(1, 2, 3, 4, 5, 6)', 0], ['答案：3', 0], ['(x＋3)^{2}', 0], ['[[2：3/4]]', 1], ['(甲, 乙)', 0], ['＝−[[1/2]]', 1], ['2±√{5}', 1], ['5−3', 0]]
    .forEach(([s, n]) => ok(nw(s) === n && txt(s) === A.fmt(s).replace(/<span class="nw">/g, '').replace(/<[^>]*>/g, ''), `不換行：${s} → ${A.fmt(s)}`)); }

{ const br = s => A.titleHtml(s).replace(/<span class="tp">/g, '').replace(/<\/span>/g, '|').replace(/\|+$/, '').replace(/\|+/g, '|');   // 標題能換行的地方
  [['次方和負號：括號有沒有包進去', '次方和負號：|括號有沒有包進去'], ['聯立應用：一條管張數、一條管錢', '聯立應用：|一條管張數、|一條管錢'], ['重心：為什麼是 2：1', '重心：|為什麼是 2：1'], ['差的平方不是平方差', '差的平方不是平方差']].forEach(([a, b]) => ok(br(a) === b, '標題斷點：' + br(a))); }

const BAN = /座號|國小|班級|[一二三四五六]年[一二三四五六七八九十\d]+班/;
RUN.forEach(k => {
  const S = A.segs[k], tag = 'seg ' + k;
  ok(S.steps.length >= 4 && S.steps.length <= (slot(k) < 7 ? 7 : 10) && (slot(k) < 7 || S.steps.length >= 6), tag + ' steps (A～G 4～7、H～ 6～10): ' + S.steps.length);
  ok(S.prac.length >= 2 && S.prac.length <= 3, tag + ' 2～3 practice: ' + S.prac.length);
  ok(typeof S.H === 'number' && S.H >= 160 && S.H <= 420, tag + ' H');
  S.steps.forEach((st, i) => {
    const sent = A.plain(st.t).split(/[。！？]/).filter(x => x.trim()).length;
    ok(st.t && sent <= 2 && A.plain(st.t).length <= 64, `${tag} step ${i + 1} short (1～2 句、≤64 字): ${st.t}`);
    ok(!BAN.test(st.t), `${tag} step ${i + 1} no school/class info`);
    Object.keys(st.v || {}).forEach(v => ok(v in S.v0, `${tag} step ${i + 1} var ${v} declared in v0`));
  });
  // 每一步、以及每一步補間的中途都畫得出來
  for (let i = -1; i < S.steps.length; i++) {
    const a = A.stateAt(S, i - 1), b = A.stateAt(S, i);
    [0, 0.37, 0.5, 0.81, 1].forEach(t => {
      const v = {}; Object.keys(b).forEach(x => { v[x] = typeof a[x] === 'number' && typeof b[x] === 'number' ? a[x] + (b[x] - a[x]) * t : b[x]; });
      let s = ''; try { s = S.draw(v, A.h); } catch (e) { s = 'ERR ' + e.message; }
      ok(typeof s === 'string' && !/NaN|undefined|ERR /.test(s) && (i < 0 || t < 1 || s.length > 50), `${tag} draw step ${i + 1} t=${t}`);
    });
  }
  S.prac.forEach((P, j) => {
    const t2 = `${tag} prac ${j + 1}`;
    ok(P.q && P.why && P.calc && P.calc.f, t2 + ' has q/why/calc');
    if (P.fields) P.fields.forEach((f, i) => { ok([undefined, 'num', 'dec', 'frac'].includes(f.t), t2 + ' 欄位種類 ' + f.t); ok(!/^[−-]/.test(String(P.ans[i])) || f.neg, t2 + ' 答案是負的要給 neg: 1'); ok(f.t !== 'frac' || typeof P.ans[i] === 'string', t2 + ' frac 的答案寫字串'); });
    ok(!BAN.test(P.q), t2 + ' no school/class info');
    if (P.opts) { ok(P.opts.length >= 2 && new Set(P.opts).size === P.opts.length && P.ans >= 0 && P.ans < P.opts.length, t2 + ' opts'); ok(A.check(P, String(P.ans)).ok && !A.check(P, String((P.ans + 1) % P.opts.length)).ok && A.check(P, null).soft, t2 + ' check'); }
    else {
      ok(Array.isArray(P.fields) && P.fields.length === P.ans.length, t2 + ' fields = ans');
      ok(A.check(P, P.ans.map(String)).ok && A.check(P, P.ans.map(() => '')).soft, t2 + ' check right / empty');
      ok(!A.check(P, P.ans.map((x, i) => P.fields[i].t === 'dec' ? x + '1' : P.fields[i].t === 'frac' ? '99/97' : String(+x + 1))).ok, t2 + ' check wrong');
    }
  });
  ok(new Set(S.prac.map(P => P.q)).size === S.prac.length, tag + ' practice distinct');
});

// 錯題庫「🎬 看動畫」：期中錯題的對應（任務指定的）
const P = require(path.join(root, 'math', 'paper.js'));
const want = { mt10: 'A', mt8: 'A', mt3: 'B', mt2: 'D', mt6: 'D', mt4: 'F', mt9: 'F', mt7: 'G', mt1: '', mt5: '' };
Object.keys(want).forEach(id => ok(P.animOf(P.MIDTERM.find(q => q.id === id)) === want[id], 'paper animOf ' + id + ' → ' + (want[id] || '（不放）')));
ok(P.SECTOR.every(q => P.animOf(q) === '') && P.FRACTIONS.every(q => P.animOf(q) === ''), '扇形、約分通分不放動畫');
ok(P.animOfMistake(P.mkEntry(P.MIDTERM[9], 'm').p) === 'A', 'animOfMistake via mistake entry');
const km = fs.readFileSync(path.join(root, 'kids-mistakes.js'), 'utf8');
ok(km.includes('animOfMistake(e.p)') && km.includes("href=\"#s/math/anim-'"), 'kids-mistakes paperBox: 🎬 看動畫 button');

// 瀏覽器給的時間會早於按下去那一刻：進度不能是負的（DH 第 1 步畫過 NaN）
ok(/Math\.max\(0, now - t0\) \/ dur/.test(fs.readFileSync(path.join(root, 'math', 'anim.js'), 'utf8')), 'animate：進度最低 0');

// 每段自己的驗算
fs.readdirSync(__dirname).filter(f => RUN.includes((/^anim-([A-Z]{1,2})\.test\.js$/.exec(f) || [])[1]) || (!only.length && f === 'anim-sync.test.js')).sort().forEach(f => {
  const r = require('child_process').spawnSync(process.execPath, [path.join(__dirname, f)], { encoding: 'utf8' });
  ok(r.status === 0, f + ' passes: ' + (r.stdout || '').trim().slice(-200) + (r.stderr || '').slice(-1500));
});
RUN.forEach(k => ok(fs.existsSync(path.join(__dirname, `anim-${k}.test.js`)), `test/anim-${k}.test.js exists`));

console.log(`anim: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
