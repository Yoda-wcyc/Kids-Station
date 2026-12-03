// cutover.test.js — 切換日的兩樣東西：舊網址橫幅 migrate/banner.js（靜態檢查；瀏覽器實測在 test/cutover-browser.js）＋轉址殼產生器 migrate/gen-shells.js。
//   測：mapUrl 各種路徑；產生器每一頁（部署夾 git ls-files，沒有就用正本）的 nocopy／migrate.js 路徑、沒 JS 的 meta refresh＋連結＝mapUrl 的結果；
//       每一頁真的執行殼的程式（假 location／localStorage）：舊網址會轉到新網址同一頁（含 query、hash）、?stay=1／新網址不轉、這台有沒搬的資料先顯示一鍵搬家。
// 用法：node test/cutover.test.js
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), vm = require('vm'), root = path.join(__dirname, '..');
const KM = require(path.join(root, 'migrate', 'migrate.js')), G = require(path.join(root, 'migrate', 'gen-shells.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL cutover:', m); } };
const O = 'https://yoda-wcyc.github.io/Kids-Station/', N = 'https://kids.yodaresearch.com/';
const tpl = fs.readFileSync(path.join(root, 'migrate', 'redirect-shell.html'), 'utf8');

// ---------- 1. mapUrl ----------
const mapUrl = new Function((/function mapUrl\(oldHref\) \{[\s\S]*?\n\}/.exec(tpl) || [''])[0] + '; return mapUrl;')();
[[O, N], [O + 'index.html?x=1', N + 'index.html?x=1'], [O + '?a=1&stay=1#s/math', N + '?a=1&stay=1#s/math'],
  [O + 'gept/practice.html?mistakes=1&lv=i', N + 'gept/practice.html?mistakes=1&lv=i'], [O + 'geo/unit.html?u=g1#q3', N + 'geo/unit.html?u=g1#q3'],
  [O + 'game/scratch-td/web/lesson1.html', N + 'game/scratch-td/web/lesson1.html'], [O + 'mindmap/social.html?mistakes=1&u=5', N + 'mindmap/social.html?mistakes=1&u=5'],
  [O + 'grading/', N + 'grading/'], [O + 'grading/?paid=1', N + 'grading/?paid=1'], [O + 'migrate/in.html', N + 'migrate/in.html'],
  [O + '#sync=AB-CD', N + '#sync=AB-CD'], [O + 'index.html#', N + 'index.html'], ['https://yoda-wcyc.github.io/Kids-Station/a%20b.html', N + 'a%20b.html'],
  ['https://kids-station-eight.vercel.app/math/grade.html', N], ['https://yoda-wcyc.github.io/', N], ['', N]
].forEach(([a, b]) => { const g = mapUrl(a); ok(g === b, 'mapUrl ' + a + ' → ' + g + '（應為 ' + b + '）'); });

// ---------- 2. 產生器：每一頁 ----------
const dep = path.join(root, '..', '_deploy', 'Kids-Station');
let files = null; if (fs.existsSync(path.join(dep, '.git'))) try { files = G.list(dep); } catch (e) { }
if (!files || !files.length) {   // 沒有部署夾（別台機器）：用正本的 .html
  files = []; const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => { const f = path.join(d, e.name), rel = path.relative(root, f).split(path.sep).join('/');
    if (e.isDirectory()) { if (!/^(\.git|node_modules|考卷|scratchpad|test|_demo)$/.test(e.name)) walk(f); } else if (/\.html$/i.test(e.name) && !G.SKIP.includes(rel)) files.push(rel); });
  walk(root);
}
ok(files.length >= 80 && !files.includes('migrate/out.html') && files.includes('index.html') && files.includes('math/balance.html'), '產生器清單 ' + files.length + ' 頁、不含 migrate/out.html');
const script = (/<script>\s*(\/\/ 舊網址[\s\S]*?)<\/script>/.exec(tpl) || [])[1];
ok(script, '殼有內嵌程式');
function store(o) { const m = new Map(Object.entries(o || {})); return { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), get length() { return m.size; }, key: i => [...m.keys()][i] }; }
function runShell(href, ls) {
  const u = new URL(href), els = { go: { hidden: true }, left: { hidden: true } }; let to = null;
  vm.runInNewContext(script, { URL, KidsMigrate: KM, localStorage: store(ls), document: { getElementById: id => els[id] },
    location: { href, search: u.search, pathname: u.pathname, hostname: u.hostname, replace: x => { to = x; } } });
  return { to, els };
}
const bad = [];
files.forEach(rel => {
  const h = G.shell(tpl, rel), dir = path.posix.dirname(rel), want = N + encodeURI(rel), head = h.slice(0, h.indexOf('</head>'));
  const nc = /<script src="((?:\.\.\/)*)nocopy\.js(?:\?v=\w+)?"><\/script>/.exec(head), mj = /<script src="((?:\.\.\/)*)migrate\/migrate\.js(?:\?v=\w+)?"><\/script>|<script src="(migrate\.js)(?:\?v=\w+)?"><\/script>/.exec(h);
  const why = [];
  if (!nc || path.posix.join(dir, nc[1] + 'nocopy.js') !== 'nocopy.js') why.push('nocopy 路徑');
  if (!mj || path.posix.join(dir, mj[1] !== undefined ? mj[1] + 'migrate/migrate.js' : 'migrate.js') !== 'migrate/migrate.js') why.push('migrate.js 路徑');
  if (!head.includes(`<noscript><meta http-equiv="refresh" content="0; url=${want}"></noscript>`)) why.push('meta refresh');
  if (!/<noscript><p><a class="big" href="([^"]+)">/.test(h) || RegExp.$1 !== want) why.push('noscript 連結');
  if (mapUrl(O + encodeURI(rel)) !== want) why.push('mapUrl ≠ 沒 JS 的網址');
  const r = runShell(O + encodeURI(rel) + '?k=1#s/x', {});
  if (r.to !== want + '?k=1#s/x' || r.els.go.href !== r.to || r.els.go.hidden) why.push('轉址 ' + r.to);
  if (why.length) bad.push(rel + ': ' + why.join('、'));
});
ok(!bad.length, `每一頁殼（${files.length}）：nocopy／migrate.js 路徑對、meta refresh＋連結＝新網址同一頁、執行後 location.replace 到新網址同一頁（含 query、hash）` + (bad.length ? '\n  ' + bad.slice(0, 20).join('\n  ') : ''));

// ---------- 3. 不自動轉的情況 ----------
{
  let r = runShell(O + 'math/balance.html?stay=1', {}); ok(r.to === null && r.els.go.href === N + 'math/balance.html?stay=1' && !r.els.go.hidden, '?stay=1 不轉、連結照樣給');
  r = runShell(O + 'migrate/out.html', {}); ok(r.to === null, '殼萬一蓋到 migrate/out.html 也不轉');
  r = runShell('https://kids.yodaresearch.com/index.html', {}); ok(r.to === null, '新網址（殼被誤部署）不轉，不會無限迴圈');
  r = runShell('https://kids-station-eight.vercel.app/', {}); ok(r.to === null, 'vercel 網址不轉');
  r = runShell(O + 'index.html#s/math', { ke_settings: '{"rate":1}', kids_jwt: 'x' }); ok(r.to === null && !r.els.left.hidden && /直接去新網址/.test(r.els.go.textContent) && r.els.go.href === N + 'index.html#s/math', '這台有沒搬的資料：不轉、顯示先一鍵搬家＋不搬直接去');
  r = runShell(O + 'index.html', { ke_settings: '{}', kids_moved: '1' }); ok(r.to === N + 'index.html', '按過打包（kids_moved）→ 照常轉');
  r = runShell(O + 'index.html', { kids_jwt: 'x', ke_log: '[]', kids_member: '{}' }); ok(r.to === N + 'index.html', '只有同步／帳號的資料（A、C）不算沒搬 → 照常轉');
  ok(/<a class="big" href="https:\/\/yoda-wcyc\.github\.io\/Kids-Station\/migrate\/out\.html">📦 一鍵搬家<\/a>/.test(tpl), '殼的一鍵搬家連舊網址 out.html');
  const out = fs.readFileSync(path.join(root, 'migrate', 'out.html'), 'utf8');
  ok((out.match(/localStorage\.setItem\('kids_moved'/g) || []).length === 2, 'out.html 打包上傳、下載搬家檔成功都寫 kids_moved');
}

// ---------- 4. main()：寫輸出夾、不碰部署夾 ----------
if (fs.existsSync(path.join(dep, '.git'))) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'shells-'));
  try {
    const log = console.log; console.log = () => { }; let r; try { r = G.main([dep, tmp]); } finally { console.log = log; }
    const n = files.filter(f => fs.existsSync(path.join(tmp, ...f.split('/')))).length;
    ok(n === files.length && !fs.existsSync(path.join(tmp, 'migrate', 'out.html')), 'main 寫出 ' + n + ' 頁到輸出夾、沒有 out.html');
    let threw = false; try { G.main([dep, path.join(dep, 'shells-out')]); } catch (e) { threw = /不能/.test(e.message); }
    ok(threw && !fs.existsSync(path.join(dep, 'shells-out')), '輸出夾在部署夾裡 → 拒絕');
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}

// ---------- 5. 橫幅：預設關、各頁載入一行 ----------
{
  const b = fs.readFileSync(path.join(root, 'migrate', 'banner.js'), 'utf8');
  ok(/^  const ON = false;$/m.test(b), 'banner.js 預設關（const ON = false）');
  ok(/location\.hostname !== 'yoda-wcyc\.github\.io'/.test(b) && /window\.top !== window\.self/.test(b) && b.includes("new URL('out.html'") && /min-height:44px/.test(b), 'banner.js：只在舊網址、iframe 不出現、按鈕連 out.html、≥44px');
  const pages = ['index.html', 'account.html', 'mistakes.html', 'ailab/index.html', 'comics/index.html', 'english-reading/index.html', 'finance/index.html', 'gept/index.html', 'grading/index.html'];
  const miss = pages.filter(p => { const h = fs.readFileSync(path.join(root, p), 'utf8'), m = /<script src="((?:\.\.\/)*)migrate\/banner\.js(?:\?v=\w+)?"><\/script>\s*<\/body>/.exec(h); return !m || path.posix.join(path.posix.dirname(p), m[1] + 'migrate/banner.js') !== 'migrate/banner.js'; });
  ok(!miss.length, '主要頁 </body> 前載入 migrate/banner.js: 缺 ' + miss.join(', '));
  ok(!fs.readFileSync(path.join(root, 'app.js'), 'utf8').includes('banner.js'), 'app.js 沒動');
}

console.log(`cutover: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
