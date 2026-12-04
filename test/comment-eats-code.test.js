// node test/comment-eats-code.test.js — `//` 註解後面還接著程式（12-04 island3d.js:279-280：GLOW.opacity…／beam.children[0]…被併進註解，燈塔光、夜晚窗戶都不亮）
// 抓法：每行第一個 `//`（前面是 : 的網址 http:// 不算）後面的註解文字裡，出現「a.b = …;」或「a[0].b = …;」這種成員指定、而且分號後面接識別字、另一個 // 或行尾
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const FILES = ['island3d.js', 'island.js', 'app.js', 'engine.js', 'mindmap/mindmap.js', 'install-app.js', 'assistant-core.js', 'assistant-ui.js', 'kids-daily.js', 'subjects.js', 'mistakes-hub.js', 'mistakes.html'];
const CMT = /(^|[^:\\/'"`])\/\/(?!\/)(.*)$/;
const CODE = /(^|[^\w$.])[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*|\[[^\]\s]+\])+\s*[-+*/|&]?=(?![=>])[^;]{0,200};(?=\s*(?:[A-Za-z_$]|\/\/|$))/;
const eaten = line => { const m = CMT.exec(line); return !!m && CODE.test(m[2]); };

let fail = 0;
const ok = (c, msg) => { if (c) console.log('ok', msg); else { fail++; console.log('FAIL', msg); } };

// 修好前的原文：兩行都要抓得到
const BEFORE = [
  "      scene.background = col(th.sky ? th.sky[1] : t[0]); sun.color.setHex(th.light ? th.light[1] : t[5]);   // light＝這座島自己的光色（國二：紫粉色的暮光，不用橘色夕陽把紫色染髒） GLOW.opacity = t[6]; glowMesh.visible = t[6] > 0;",
  "      beam.userData.on = KEYS().indexOf('geo') >= 0 && (!!(D.Q && D.Q.all) || !!th.beam);   // 燈塔在地理島上：國中島沒有地理 → 不亮 beam.children[0].material.opacity = beam.userData.on ? 0.35 : 0;   // 國一島燈塔光一直亮",
];
BEFORE.forEach((l, i) => ok(eaten(l), '抓得到修好前的 island3d.js:' + (279 + i)));
// 不誤殺：網址、正常的程式＋註解、註解裡講到比較（==）或箭頭（=>）
['  const u = \'https://example.com/a\'; x.y = 1;', '  a.b = 1;   // 說明：c.d 會跟著變', '  // a.b == c.d; 只是比較', '  // m => m.a = 1 這種寫法別用', '  f();   // http://x.y/z = 3; ok'].forEach(l => ok(!eaten(l), '不誤殺：' + l.trim()));

FILES.forEach(f => {
  const bad = fs.readFileSync(path.join(ROOT, f), 'utf8').split('\n').map((l, i) => eaten(l) ? f + ':' + (i + 1) + ' ' + l.trim().slice(0, 120) : '').filter(Boolean);
  ok(!bad.length, f + '：沒有被 // 註解吃掉的程式' + (bad.length ? '\n  ' + bad.join('\n  ') : ''));
});
if (fail) { console.log(fail + ' failed'); process.exit(1); }
console.log('PASS comment-eats-code');
