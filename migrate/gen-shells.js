// migrate/gen-shells.js — 轉址殼產生器（60 天後才用；CUTOVER.md 第 7 步）。把舊網址每個 .html 換成 migrate/redirect-shell.html 的殼，寫到輸出夾。
// 用法：node migrate/gen-shells.js [部署夾] [輸出夾]
//   部署夾預設 ..\_deploy\Kids-Station：只讀 `git ls-files` 裡的 .html（已 commit 的才算；考卷、別人沒 commit 的不會進來）。
//   輸出夾預設 <部署夾>-shells：路徑照原樣，只有 .html；migrate/out.html 不出（舊網址的搬家頁要留著）。不寫部署夾（輸出夾在部署夾裡面會直接拒絕）。
// 每頁做的事：src 相對路徑（nocopy.js、migrate.js）照層數改；範本裡的新網址根目錄換成這一頁在新網址的位置（meta refresh、連結）；mapUrl 原樣。
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const NEW = 'https://kids.yodaresearch.com/', SKIP = ['migrate/out.html'];

// tpl＝範本內容（放在 migrate/），rel＝殼要放的位置（例如 'math/balance.html'）
function shell(tpl, rel) {
  const dir = path.posix.dirname(rel);
  return tpl.replace(/(<script src=")([^":]+)(")/g, (m, a, src, b) => a + path.posix.relative(dir, path.posix.join('migrate', src)) + b)
    .split(NEW + '"').join(NEW + encodeURI(rel) + '"');
}

function list(dep) {
  return execFileSync('git', ['-C', dep, 'ls-files', '-z'], { encoding: 'utf8', maxBuffer: 64 << 20 })
    .split('\0').filter(f => /\.html$/i.test(f) && !SKIP.includes(f));
}

function main(argv) {
  const dep = path.resolve(argv[0] || path.join(__dirname, '..', '..', '_deploy', 'Kids-Station'));
  const out = path.resolve(argv[1] || dep + '-shells');
  if (out === dep || out.startsWith(dep + path.sep)) throw new Error('輸出夾不能是部署夾或在部署夾裡面: ' + out);
  const tpl = fs.readFileSync(path.join(__dirname, 'redirect-shell.html'), 'utf8'), files = list(dep);
  if (!files.length) throw new Error('部署夾沒有 git 追蹤的 .html: ' + dep);
  files.forEach(rel => { const f = path.join(out, ...rel.split('/')); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, shell(tpl, rel)); });
  console.log('wrote', files.length, 'shells to', out, '(skipped', SKIP.join(', ') + ')');
  return { out, files };
}

module.exports = { NEW, SKIP, shell, list, main };
if (require.main === module) { try { main(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exit(1); } }
