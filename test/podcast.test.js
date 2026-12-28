/* 🎧 聽重點：8 個單元都有聲音檔、單元名跟站上一致、入口和年級鎖定都接上。node test/podcast.test.js */
'use strict';
const fs = require('fs'), path = require('path'), assert = require('assert'), R = path.join(__dirname, '..');
const rd = f => fs.readFileSync(path.join(R, f), 'utf8'), pg = rd('mindmap/podcast.html'), sj = rd('subjects.js'), gr = rd('grades.js');
const us = [...pg.matchAll(/\b([un][1-4]): '([^']+)'/g)].map(m => [m[1], m[2]]);
assert.deepStrictEqual(us.map(x => x[0]), ['u1', 'u2', 'u3', 'u4', 'n1', 'n2', 'n3', 'n4']);
us.forEach(([u, n]) => {
  const b = fs.readFileSync(path.join(R, 'mindmap/podcast', u + '.m4a'));
  assert.ok(b.length > 3e5 && b.length < 2e6 && b.toString('latin1', 4, 8) === 'ftyp', u + ' 聲音檔');
  assert.ok(new RegExp(`\\['${u}', '${n}'`).test(sj), `${u} 單元名跟 subjects.js 一樣`);
});
assert.ok(pg.includes('data-gate') && pg.includes('AI 製作'), '年級鎖定、AI 標示');
assert.ok(sj.includes("podHref('u=' + x[0])") && sj.includes("podHref('k=' + k)"), '兩個入口');
assert.ok(gr.includes("f === 'mindmap/podcast'"), 'grades.js 擋別的年級');
console.log('podcast: 8 個單元通過');
