// 📢 條款 12/14 生效（12-07a，terms.html）＋首頁公告橫幅已刪（12-15 到期，12-16b 刪掉 migrate/banner.js 的 NOTICE 與 test/notice-browser.js）：node test/terms-notice.test.js（靜態檢查）
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL terms-notice:', m); } };
const rd = f => fs.readFileSync(path.join(root, f), 'utf8');

// ---------- 條款 ----------
const t = rd('terms.html'), NOTE = '2026-12-07 修訂；第三節（管理者可查看學習紀錄）自 2026-12-14 生效<br>2026-12-25 修訂：營運者名稱';
ok(t.includes('<b>（2026-12-14 生效）</b>管理者為了客服與改善內容，可以查看孩子的學習紀錄') && !t.includes('2026-12-13'), '第三節：管理者可查看學習紀錄改成 2026-12-14 生效，12-13 不留');
ok(t.includes('<p class="muted">生效日：2026-12-02<br><small>' + NOTE + '</small></p>'), '頁首：生效日 2026-12-02 旁加註修訂與第三節生效日');
ok(t.includes('<tr><th>生效日</th><td>2026-12-02<br><small>' + NOTE + '</small></td></tr>'), '第十四節：生效日旁加註修訂與第三節生效日');
ok(/<h2>三、我們蒐集哪些資料、做什麼用<\/h2>[\s\S]*管理者為了客服[\s\S]*<h2>四、/.test(t), '條號照實際：管理者可查看學習紀錄在第三節');

// ---------- 公告橫幅：12-15 到期，12-16b 刪掉（banner.js 只剩搬家橫幅） ----------
const b = rd('migrate/banner.js');
ok(!/NOTICE|kids_notice|kids-notice|kno-x|function notice/.test(b), '12/14 條款公告已刪：banner.js 沒有 NOTICE／kids_notice_1214／#kids-notice');
ok(['sync.js', 'syncmerge.js', 'syncauto.js', 'migrate/migrate.js'].every(f => !rd(f).includes('kids_notice')), '同步、搬家包都沒有 kids_notice');
ok(/^  const ON = false;$/m.test(b) && b.includes('(function move()') && b.includes("mk('kids-move-banner', '網站搬家'"), '搬家橫幅照舊（ON＝false）');
const h = rd('index.html');
ok(/<script src="migrate\/banner\.js(\?v=\w+)?"><\/script>\s*<\/body>/.test(h), '首頁 index.html（孩子首頁＋家長區）有載 banner.js');

console.log(`terms-notice.test: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
