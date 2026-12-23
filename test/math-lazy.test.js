// node test/math-lazy.test.js — math/grade.html 只載那一頁要用的單元檔（2026-12-23）：真的跑 grade.html 裡那段挑檔程式，再照它挑的順序載檔
//   每個單元只載自己的檔，題庫（題目、題號、答案）跟全部載一樣；冊、段考模擬、每日、錯題本要的單元都載齊；少一支檔就整頁不開
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, 'math', f), 'utf8');
let n = 0, fails = 0; const ok = (c, m) => { n++; if (!c) { fails++; console.log('FAIL ' + m); } };
const html = read('grade.html'), tpl = /<template id="unit-files">([\s\S]*?)<\/template>\s*<script>([\s\S]*?)<\/script>/.exec(html);
const srcs = h => [...h.matchAll(/<script src="([^"?]+)(?:\?v=\w+)?"><\/script>/g)].map(m => m[1]), LIST = srcs(tpl[1]), CODE = {};
const outside = srcs(html.replace(tpl[0], ''));
ok(!outside.some(s => /^grade\/g(\d[ab]\d|7w|7-ui)/.test(s)), '單元檔都要放在 <template> 裡，放外面就變成每次都載：' + outside);
ok(LIST.length === new Set(LIST).size && LIST.length > 70, '清單沒有重複 ' + LIST.length);
ok(!/\son\w+=/.test(tpl[1]), '清單每行只有 src（exam.js、發版工具都照這個格式讀）');
// 開一頁：回挑了哪些檔、載完的 MG。miss＝載不到的檔；mistakes＝錯題本裡的題目 id
function open(search, o = {}) {
  const wrote = [], w = { URLSearchParams }, el = {}; let miss = '';
  const load = f => (CODE[f] || (CODE[f] = new Function('window', read(f))))(w);
  load('grade.js'); load('grade/g7-err.js'); load('grade/g8-ui.js');
  w.KidsMistakes = { list: () => (o.mistakes || []).map(qid => ({ p: { type: 'grade', qid } })).concat([{ p: { type: 'eq' } }, {}]) };
  const doc = {
    getElementById: id => id === 'unit-files' ? { content: { querySelectorAll: () => LIST.map(s => ({ s, getAttribute: () => s + '?v=0123456789', setAttribute(k, v) { this[k] = v; }, get outerHTML() { return { s, onerror: this.onerror }; } })) } } : (el[id] = el[id] || {}),
    write: x => { wrote.push(x.s); if (x.s === o.miss) miss = x.onerror; }
  };
  const L = new Function('window', 'document', 'location', 'setTimeout', 'MG', tpl[2] + '\nreturn MGL;')(w, doc, { search }, () => { }, w.MG);
  wrote.filter(f => f !== o.miss).forEach(load); if (miss) new Function('MGL', miss)(L);
  return { wrote, MG: w.MG, ok: L.ok(), fail: () => { L.fail(); return el; }, has: L.has };
}
const js = x => JSON.stringify(x, (k, v) => typeof v === 'function' ? undefined : v), sig = (M, u) => js([M.bank(u), M.lits(u), M.checks(u), M.UNITS[u].fixed || []]);
const ALL = open(''), units = Object.keys(ALL.MG.UNITS), files = LIST.filter(s => /^grade\/g\d[ab]\d+\.js$/.test(s)).map(s => s.slice(6, -3));
ok(ALL.ok && ALL.wrote.length === LIST.length - 1 && js(units.slice().sort()) === js(files.slice().sort()), '不帶參數＝全部單元 ' + units.length);
let max = 0;
units.forEach(u => {
  const p = open('?u=' + u + '&tab=prac'), mine = p.wrote.filter(s => /^grade\/g\d[ab]/.test(s)); max = Math.max(max, p.wrote.length);
  ok(p.ok && js(mine) === js(['grade/' + u + '.js']) && p.wrote.includes('grade/g7-ui.js') === /^g[7-9]/.test(u), u + '：只載自己 ' + p.wrote);
  ok(sig(p.MG, u) === sig(ALL.MG, u), u + '：只載自己的檔，題庫跟全部載不一樣（這個單元還要別的檔 → grade.html 的 want()）');
});
const has = (p, us) => p.ok && us.every(u => p.MG.UNITS[u]) && Object.keys(p.MG.UNITS).length === us.length;
ALL.MG.BOOKS.forEach(b => {
  const us = ALL.MG.bookUnits(b.id), p = open('?r=' + b.id); ok(has(p, us), b.name + ' 總複習：整冊載齊');
  if (b.ch) { const q = open('?mock=' + b.id); ok(has(q, us), b.name + ' 段考模擬：整冊載齊'); }
});
ok(has(open('?mock=g7a,g7b'), units.filter(u => /^g7/.test(u))), '段考模擬兩冊');
ok(has(open('?daily=ops'), ['g5a8']), '每日四則運算');
{ const ids = ['g5a7-pp1', 'g7a6-flag0', 'g8b3-L1q2', 'g9a1-x1', 'g4a1-a0', 'zzz'], p = open('?mistakes=1', { mistakes: ids }); ok(has(p, ['g5a7', 'g7a6', 'g8b3', 'g9a1']) && p.MG.byId('g7a6-flag0') && p.MG.byId('g5a7-pp1'), '錯題庫：錯題本裡的單元都載、認不得的不管 ' + p.wrote); ok(open('?mistakes=1').wrote.length === 0, '沒有錯題＝不載單元'); }
{ const p = open('?u=g8zz'); ok(p.ok && !p.wrote.length && !p.has('g8zz') && !p.has('constructor') && p.has('g8a5'), '沒有這個單元＝照舊顯示找不到，不是下載失敗'); }
// 載不到：單元檔、應用題檔、借用的短除法檔、引擎，少哪一支都不開
[['?u=g8a5', 'grade/g8a5.js'], ['?u=g7a1', 'grade/g7w-a1.js'], ['?u=g7a6', 'gcd-word.js'], ['?u=g7a1', 'grade/g7-ui.js'], ['?r=g5a', 'grade/g5a4.js'], ['?mock=g8a', 'grade/g8a12.js'], ['?daily=ops', 'grade/g5a8.js']].forEach(([s, miss]) => {
  const p = open(s, { miss }); ok(p.wrote.includes(miss) && !p.ok, s + ' 少了 ' + miss + ' 還照開');
});
{ const p = open('?mistakes=1', { mistakes: ['g8a5-dis0', 'g5a1-x'], miss: 'grade/g5a1.js' }); ok(!p.ok, '錯題庫少一支單元檔還照開'); const el = p.fail(); ok(/沒有下載完/.test(el.title.textContent) && /再試一次/.test(el.lede.innerHTML), '下載失敗：說明＋再試一次'); }
ok(html.indexOf('if (!MGL.ok()) return MGL.fail();') < html.indexOf('var M = window.MG, H = M.H'), '主程式一開始就先檢查有沒有載齊');
console.log(fails ? fails + ' / ' + n + ' FAILED' : 'math-lazy: OK ' + n + ' checks（' + units.length + ' 單元，單元頁最多載 ' + max + ' 支）'); process.exitCode = fails ? 1 : 0;
