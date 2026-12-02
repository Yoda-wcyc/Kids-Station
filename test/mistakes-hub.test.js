// mistakes-hub.test.js — 📕 我的錯題本（mistakes.html）的讀取轉接層：每科讀對、空資料不報錯、畢業的題不列、今天要複習只算社會自然
// 用法：node test/mistakes-hub.test.js
'use strict';
const path = require('path'), fs = require('fs');
const root = path.join(__dirname, '..');
const H = require(path.join(root, 'mistakes-hub.js')), K = require(path.join(root, 'kids-mistakes.js'))._core;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL mistakes-hub:', m); } };
const TW = s => Date.parse(s + '+08:00'), NOW = TW('2026-12-02T20:00:00'), today = K.dayIdx(NOW);
const tab = (d, k) => d.tabs.find(t => t.k === k), grp = (d, k, g) => tab(d, k).groups.find(x => x.key === g);
const live = (t, p, extra) => Object.assign({ c: 0, w: 1, t, u: t, p }, extra || {});
const dead = t => ({ d: 1, w: 2, t, u: t + 1 });

// ---- 空資料：null、壞掉的、陣列，都不報錯、全部 0 ----
[[null, null], [undefined, undefined], ['x', 3], [[], []], [{ math: 'bad', social: [] }, { a: 'b' }]].forEach(([kids, ke], i) => {
  let d = null; try { d = H.build({ kids, ke }, { now: NOW }); } catch (e) { ok(false, 'empty #' + i + ' threw ' + e.message); return; }
  ok(d.due === 0 && d.dueBy.length === 0, 'empty #' + i + ': due 0');
  ok(d.tabs.map(t => t.k).join() === 'chinese,math,english,social,science,explore', 'empty #' + i + ': 6 tabs in order');
  ok(d.tabs.every(t => t.total === 0 && t.groups.length >= 1 && t.groups.every(g => g.n === 0 && g.items.length === 0)), 'empty #' + i + ': all zero, main group still shown');
});
ok(H.build().tabs.length === 6, 'build() with no args');

// ---- 假資料 ----
const kids = {
  chinese: { 'r01:q1': live(100, { a: 'r01', q: 'q1', t: '小鎮的燈', s: '作者為什麼點燈？', ans: '想念家人' }), 'r02:q2': dead(90) },
  math: {
    'fa:1_3+3_4': live(300, { type: 'fracadd', v: [0, 1, 3, 0, 3, 4], op: '+', q: '1/3 + 3/4' }),
    'mul:lcm:12,18': live(200, { type: 'multiples', k: 'lcm', v: [12, 18], q: '12 和 18 的最小公倍數' }),
    'eq:2x+3=7': dead(250),
    'pp:15': live(150, { type: 'paper', set: 'p', pid: '15', src: '期中考', tag: 'x', q: '第 15 題：長方形周長' })
  },
  social: {
    'u3|F|c1': live(500, { u: 'u3', k: 'F', s: '清朝的政策', a: '開山撫番' }, { due: today }),          // 今天到期
    'u3|w|p1|圳': live(400, { u: 'u4', k: 'w', s: '興建嘉南大圳', a: '嘉南大圳' }, { due: today + 2 }), // 還沒到期
    'u3|q|old': live(10, { u: 'u3', k: 'q', s: '舊錯題沒有 due', a: '當作今天到期' }),                     // 沒 due＝今天到期
    'u3|q|grad': dead(450)
  },
  science: { 'u1|q|x': live(50, { u: 'u1', k: 'q', s: '石蕊試紙遇到醋', a: '變紅' }, { due: today + 1 }) },
  geo: { 't1-p04': live(60, { ty: 'tap', s: '臺北在哪裡？' }), 'w3-t02': dead(70) },
  ai: { 'hallu|2': live(80, { pg: 'hallu', q: 'AI 會不會唬爛？', opts: ['會', '不會'], c: 0 }) },
  finance: { 'f2u3-p04': live(85, { u: 'f2u3', s: '小明存了 30 元，<b>再存</b> 20 元' }), 'f1u1-t5': dead(84) },
  gept: {
    'e-L1-01-03': live(40, { u: 'e', pt: 'L1', s: 'Look at the picture.' }),
    'i-M-01-R3-12': live(41, { u: 'i', pt: 'R3', s: 'What is the main idea?' }),
    'er:e001:q1': live(42, { u: 'r', s: 'Who is Lily?' }),
    'e-L1-01-04': dead(43)
  }
};
const ke = {
  'w:cat:spell': { c: 1, w: 2, t: 900, u: 900 },
  'w:dog:zh2en': { c: 0, w: 1, t: 800, u: 800 },
  'w:bird:speak': { c: 0, w: 1, t: 950, u: 950 },  // 🎤 題：不能錄音的裝置不算
  'w:fish:en2zh': { d: 1, w: 3, t: 700, u: 701 },  // 畢業
  'w:gone:spell': { c: 0, w: 1, t: 999, u: 999 }   // 題庫裡沒有了
};
const byId = { 'w:cat:spell': { type: 'spell', title: 'cat　貓' }, 'w:dog:zh2en': { type: 'zh2en', title: 'dog　狗' }, 'w:bird:speak': { type: 'speak', title: 'bird　鳥' }, 'w:fish:en2zh': { type: 'en2zh', title: 'fish　魚' } };
const types = { spell: '聽寫拼字', zh2en: '看中文選英文', speak: '🎤 說說看', en2zh: '看英文選中文' };
const d = H.build({ kids: JSON.parse(JSON.stringify(kids)), ke }, { now: NOW, en: { byId, types, canSpeak: false } });

// 國語
const zh = grp(d, 'chinese', 'chinese');
ok(zh.n === 1 && zh.items[0].text === '作者為什麼點燈？' && zh.items[0].badge === '小鎮的燈', 'chinese: 1 live, text from p.s, badge from p.t');
ok(zh.go === 'index.html#s/chinese/mistakes-go' && zh.gate === 'chinese', 'chinese → existing mistakes-go, gated');
// 數學（紙本分開）
const m = grp(d, 'math', 'math'), pp = grp(d, 'math', 'paper');
ok(m.n === 2 && m.items.map(x => x.id).join() === 'fa:1_3+3_4,mul:lcm:12,18', 'math: 2 live non-paper, newest first, graduated eq: not listed');
ok(m.items[0].badge === '異分母加減' && m.items[0].text === '1/3 + 3/4', 'math: fracadd badge + text');
ok(m.go === 'index.html#s/math/mistakes-go' && m.gate === 'math', 'math → mistakes-go (subjects.js mathMkSrc picks balance/fracadd/…)');
ok(pp && pp.n === 1 && pp.go === 'index.html#s/math/paper-mk' && pp.items[0].badge === '期中考', 'math paper group → #s/math/paper-mk');
ok(tab(d, 'math').total === 3, 'math tab total 3');
// 英文：ke_mistakes＋英檢（依級）＋英文閱讀
const E = grp(d, 'english', 'english');
ok(E.n === 2 && E.items.map(x => x.id).join() === 'w:cat:spell,w:dog:zh2en', 'english: graduated, missing-from-bank and (no mic) speak not listed; newest first');
ok(E.items[0].text === 'cat　貓' && E.items[0].badge === '聽寫拼字' && E.items[0].c === 1, 'english: title/type from engine byId');
ok(E.go === 'index.html#mistakes/go' && E.all === 'index.html#mistakes' && !E.gate && !E.twoStep, 'english → app.js #mistakes/go (one step)');
const d2 = H.build({ kids, ke }, { now: NOW, en: { byId, types, canSpeak: true } });
ok(grp(d2, 'english', 'english').n === 3, 'english: speak counted when the device can record');
ok(grp(d, 'english', 'gept-e').n === 1 && grp(d, 'english', 'gept-e').go === 'gept/practice.html?mistakes=1&lv=e', 'gept 初級: 1 live (graduated not listed) → practice.html?mistakes=1&lv=e');
ok(grp(d, 'english', 'gept-i').n === 1 && !grp(d, 'english', 'gept-u') && !grp(d, 'english', 'gept-a'), 'gept 中級 listed; empty levels hidden');
ok(grp(d, 'english', 'reading').n === 1 && grp(d, 'english', 'reading').go === 'english-reading/index.html?mistakes=1' && grp(d, 'english', 'reading').items[0].text === 'Who is Lily?', 'english reading (gept p.u r) → english-reading ?mistakes=1');
ok(tab(d, 'english').total === 5, 'english tab total 2+1+1+1');
// 社會、自然：今天要複習
const so = grp(d, 'social', 'social'), sc = grp(d, 'science', 'science');
ok(so.n === 3 && so.due === 2 && so.review === 'index.html#s/social/review', 'social: 3 live, 2 due (due today + no due), review link');
ok(so.items[0].text === '清朝的政策' && so.items[0].badge === '閃卡', 'social: flashcard text/badge');
ok(so.items[1].text === '興建＿＿' && so.items[1].badge === '考考自己', 'social: 考考自己 blanked');
ok(sc.n === 1 && sc.due === 0, 'science: due tomorrow → not today');
ok(d.due === 2 && d.dueBy.length === 1 && d.dueBy[0].k === 'social' && d.dueBy[0].due === 2, 'today due: social 2, science 0, others never counted');
ok(H.build({ kids }, { now: NOW + 864e5 }).due === 3, 'next day: science due too');
// 探索：地理＋AI
const geo = grp(d, 'explore', 'geo'), ai = grp(d, 'explore', 'ai');
ok(geo.n === 1 && geo.items[0].badge === '📍 點地圖' && geo.go === 'index.html#s/geo/mistakes-go' && geo.gate === 'social', 'geo → mistakes-go, quota kind social');
ok(ai.n === 1 && ai.go === 'index.html#s/ai/mistakes-go' && ai.items[0].text === 'AI 會不會唬爛？', 'ai → mistakes-go (aiPlay)');
const fin = grp(d, 'explore', 'finance');
ok(fin && fin.n === 1 && fin.go === 'finance/unit.html?mistakes=1' && !fin.gate && !fin.all && fin.items[0].badge === '第 2 級・單元 3' && fin.items[0].text === '小明存了 30 元，再存 20 元', 'finance (explore) → finance/unit.html?mistakes=1, badge from p.u, graduated not listed');
ok(!grp(H.build({ kids: { ai: kids.ai } }, { now: NOW }), 'explore', 'finance'), 'finance group hidden when empty');
ok(tab(d, 'explore').total === 3 && tab(d, 'explore').due === 0, 'explore total 3, no schedule');
// 唯讀：build 不改輸入
ok(JSON.stringify(H.build({ kids, ke }, { now: NOW }) && kids) === JSON.stringify(kids), 'build does not mutate kids');
// 每組最多 5 題、round 最多 30
const many = {}; for (let i = 0; i < 40; i++) many['r' + i + ':q1'] = live(1000 + i, { t: 'x', s: 'Q' + i });
const dm = grp(H.build({ kids: { chinese: many } }, { now: NOW }), 'chinese', 'chinese');
ok(dm.n === 40 && dm.items.length === 5 && dm.round === 30 && dm.items[0].text === 'Q39', 'recent 5 shown, round capped at 30');
// 頁面有載 nocopy.js、sync.js、mistakes-hub.js
const html = fs.readFileSync(path.join(root, 'mistakes.html'), 'utf8');
ok(['nocopy.js', 'syncmerge.js', 'syncauto.js', 'sync.js', 'kids-auth.js', 'kids-mistakes.js', 'engine.js', 'mistakes-hub.js'].every(s => html.includes('src="' + s + '"')), 'mistakes.html loads nocopy, sync stack, hub');
// 接的流程都存在：subjects.js 的錯題科目、paper-mk、review；gept／閱讀的 ?mistakes=1
const subj = fs.readFileSync(path.join(root, 'subjects.js'), 'utf8');
ok(/MK_SUBJ = \['chinese', 'social', 'science', 'math', 'ai', 'geo'\]/.test(subj) && subj.includes("id: 'paper-mk'") && subj.includes("id: 'review'"), 'subjects.js still routes mistakes-go / paper-mk / review');
ok(fs.readFileSync(path.join(root, 'gept', 'gept.js'), 'utf8').includes("arg('mistakes') === '1'") && fs.readFileSync(path.join(root, 'english-reading', 'reading.js'), 'utf8').includes("P.get('mistakes') === '1'"), 'gept / english-reading still accept ?mistakes=1');

console.log('mistakes-hub: ' + pass + ' passed, ' + fail + ' failed');
if (fail) process.exit(1);
