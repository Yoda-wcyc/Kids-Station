// 📢 條款 12/14 生效＋首頁公告橫幅（12-07a，terms.html、migrate/banner.js 的 NOTICE）：node test/terms-notice.test.js（靜態檢查；瀏覽器實測在 test/notice-browser.js）
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL terms-notice:', m); } };
const rd = f => fs.readFileSync(path.join(root, f), 'utf8');

// ---------- 條款 ----------
const t = rd('terms.html'), NOTE = '2026-12-07 修訂；第三節（管理者可查看學習紀錄）自 2026-12-14 生效';
ok(t.includes('<b>（2026-12-14 生效）</b>管理者為了客服與改善內容，可以查看孩子的學習紀錄') && !t.includes('2026-12-13'), '第三節：管理者可查看學習紀錄改成 2026-12-14 生效，12-13 不留');
ok(t.includes('<p class="muted">生效日：2026-12-02<br><small>' + NOTE + '</small></p>'), '頁首：生效日 2026-12-02 旁加註修訂與第三節生效日');
ok(t.includes('<tr><th>生效日</th><td>2026-12-02<br><small>' + NOTE + '</small></td></tr>'), '第十四節：生效日旁加註修訂與第三節生效日');
ok(/<h2>三、我們蒐集哪些資料、做什麼用<\/h2>[\s\S]*管理者為了客服[\s\S]*<h2>四、/.test(t), '條號照實際：管理者可查看學習紀錄在第三節');

// ---------- 公告橫幅（沿用 migrate/banner.js 的 .kmv 橫幅，不另做一套） ----------
const b = rd('migrate/banner.js');
ok(b.includes("html: '📢 12/14 起條款小幅修改：為了客服與改善內容，管理者可以查看孩子的學習紀錄（每天練習時間、題數、答對數、科目）。沒有多收集任何資料。詳見<a class=\"kmv-l\" href=\"terms.html\">服務條款</a>'"), '公告文字照 Yoda 給的、服務條款連 terms.html');
ok(b.includes("until: Date.parse('2026-12-15T00:00:00+08:00')") && b.includes('Date.now() < NOTICE.until'), '2026-12-15（台北）起不再出現');
ok(b.includes("key: 'kids_notice_1214'") && b.includes("mk('kids-notice', '公告'") && b.includes('id="kno-x" aria-label="關閉公告">✕</button>'), '✕ 關閉、記在 kids_notice_1214；同一個 .kmv 元件（mk）');
ok(['sync.js', 'syncmerge.js', 'syncauto.js', 'migrate/migrate.js'].every(f => !rd(f).includes('kids_notice')), '關閉紀錄不進同步（sync.js／syncmerge.js 沒這個 key）、也不進搬家包');
ok(/^  const ON = false;$/m.test(b) && b.indexOf('(function move()') < b.indexOf('(function notice()') && b.includes("document.body.insertBefore(bar, document.body.firstChild)"), '搬家橫幅照舊（ON＝false）；公告放 body 最上面');
const h = rd('index.html');
ok(/<script src="migrate\/banner\.js(\?v=\w+)?"><\/script>\s*<\/body>/.test(h), '首頁 index.html（孩子首頁＋家長區）有載 banner.js');

console.log(`terms-notice.test: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
