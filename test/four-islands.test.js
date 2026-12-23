// 🏝️ 四座年級島（12-22 加國三島 g9＝J3，目前只有數學）：node test/four-islands.test.js
//   1. 四座島不混：動畫卡、單段動畫、科目頁、島上畫哪幾科；沒內容的科不出現；別科、別年級的網址有地方去
//   2. 年級設定相容：國三舊使用者主年級照舊是國二、換到國三島不送後端、沒載 j3-math.js 的頁和舊版裝置自動回主年級
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('✗ ' + m); } };
const srcs = [...read('index.html').matchAll(/<script src="([^"?]+)/g)].map(m => m[1]);

// 假瀏覽器：照 index.html 的順序載；mem＝localStorage。登記表的「還沒做好」（1）先拿掉，版面才看得到全部
function page(mem, skip) {
  const els = {}, calls = [], et = new EventTarget();
  const el = id => els[id] || (els[id] = { id, innerHTML: '', textContent: '', hidden: false, offsetHeight: 50, isConnected: true, style: { setProperty() { } }, dataset: {},
    classList: { add() { }, remove() { }, toggle() { }, contains: () => false }, setAttribute(k, v) { this[k] = v; }, getAttribute: () => null, addEventListener() { },
    insertAdjacentHTML(p, h) { this.innerHTML += h; }, querySelector: () => null, querySelectorAll: () => [], appendChild() { }, remove() { } });
  const c = { console, Event, CustomEvent, EventTarget, URLSearchParams, setTimeout, clearTimeout, els, calls, el, mem,
    localStorage: { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } },
    location: { hash: '', search: '', pathname: '/index.html', href: '', replace(h) { this.hash = h; } },
    addEventListener: et.addEventListener.bind(et), removeEventListener: et.removeEventListener.bind(et), dispatchEvent: et.dispatchEvent.bind(et), scrollTo() { },
    document: { readyState: 'complete', getElementById: id => (id === 'g-css' || id === 'g-pick' ? null : el(id)), createElement: () => el('_tmp'), body: el('_body'), head: el('_head'), documentElement: el('_html'), addEventListener() { }, querySelectorAll: () => [] } };
  if (mem.kids_member) c.KidsAuth = { configured: () => true, isLoggedIn: () => true, member: () => JSON.parse(mem.kids_member), token: () => 't', api: (a, p) => { calls.push([a, p.tracks]); return { then() { } }; } };
  c.window = c.globalThis = c.self = c; vm.createContext(c);
  srcs.filter(f => /^(grades\.js|grades\/|data\/(words|textbook)|social7\/catalog\.js|math\/anim\/reg-|subjects\.js)/.test(f) && !(skip && skip.test(f))).forEach(f => vm.runInContext(/\/reg-/.test(f) ? read(f).replace(/', 1\]/g, "']") : read(f), c, { filename: f }));
  c.go = h => { for (let i = 0; i < 6; i++) { c.location.hash = h; c.dispatchEvent(new Event('hashchange')); if (c.location.hash === h) return h; h = c.location.hash; } return '（一直轉址）' + h; };
  return c;
}
const json = x => JSON.stringify(x), TR = { g5: 'G5', g7: 'J1', g8: 'J2', g9: 'J3' }, YEAR = { g5: 5, g7: 7, g8: 8, g9: 9 };

// ---------- 1. 四座島不混 ----------
{
  const c = page({ ke_settings: json({ gtrack: 'G5' }) }), KG = c.KidsGrades, I = require(path.join(root, 'island.js'));
  ok(KG.TRACKS.join() === 'G5,J1,J2,J3' && KG.ISLANDS.map(x => x.id).join() === 'g5,g7,g8,g9' && (KG.barHtml().match(/data-grade=/g) || []).length === 4, '首頁載完有四座島、頂列四顆鈕');
  const want = { g5: 'chinese,math,social,science,english,history,geo,ai,game,finance', g7: 'chinese,math,social,science,english', g8: 'chinese,math,english', g9: 'math' };
  const segs = g => c.ANIM_REG.find(R => R.g === g).segs, seen = {};
  Object.keys(TR).forEach(i => {
    ok(I.isles(KG, i).map(x => x.k).join() === want[i], i + ' 島上的科：' + I.isles(KG, i).map(x => x.k));
    ok(c.go('#island/' + i) === '#island/' + i && KG.island() === i, i + '：直接打網址進得去');
    const row = [...c.el('all-row').innerHTML.matchAll(/#s\/([a-z]+)\/(\w+)/g)].map(m => m[1] + '/' + m[2]).join();
    ok(row === { g5: 'chinese/practice,math/practice,english/practice,social/practice,science/practice', g7: 'chinese/practice,math/practice,english/practice,social/practice,science/practice', g8: 'chinese/practice,math/practice,english/practice', g9: 'math/practice' }[i], i + ' 直達列：' + row);
    const cards = KG.only(c.KidsActs.math.filter(a => !a.hidden), a => a.key || a.id, { subject: 'math' }).filter(a => /動畫/.test(a.title));
    ok(cards.length === 1 && (i === 'g5' ? cards[0].id === 'anim' : cards[0].id === 'anim-' + i), i + ' 島只有自己的動畫卡 ' + cards.map(a => a.id));
    ok(c.go('#s/math/learn') === '#s/math/learn' && KG.island() === i, i + '：數學「學」開得起來');
    const h = c.el('tab-body').innerHTML, on = [...new Set([...h.matchAll(/#s\/math\/anim-([a-z]+)\/learn/g)].map(m => m[1]))].sort();
    ok(on.join() === segs(YEAR[i]).map(x => x[0].toLowerCase()).sort().join(), i + ' 數學頁只列自己年級的動畫、一段不少：' + on.length);
    on.forEach(x => { ok(!seen[x], x + ' 同時在 ' + seen[x] + ' 和 ' + i); seen[x] = i; });
    ok(!/製作中|0\s*\/\s*0|undefined|NaN/.test(h), i + ' 數學頁沒有製作中、0/0');
    // 島上的清單：標題不再自帶圖示（圖示另外畫，不然會出現兩次）；搜尋用的單段動畫只有自己年級的、段標題和單元名都找得到、平常不列（hidden）
    Object.keys(c.KidsActs).forEach(k => c.KidsActs[k].forEach(a => ok(!a.icon || !a.title.startsWith(a.icon), k + ' ' + a.id + ' 標題前面又放一次圖示：' + a.title)));
    const S = KG.only(c.KidsActs.math.filter(a => a.find), a => a.key || a.id, { subject: 'math' }), hit = q => S.filter(a => (a.title + ' ' + a.find()).includes(q)).map(a => a.id.slice(5).toUpperCase()).join();
    ok(S.map(a => a.id.slice(5).toUpperCase()).sort().join() === segs(YEAR[i]).map(x => x[0]).sort().join() && S.every(a => a.hidden && a.icon === '🎬' && a.src === 'math/anim.html?id=' + a.id.slice(5).toUpperCase()), i + ' 搜尋只有自己年級的單段動畫：' + S.length);
    ok(S.every((a, n) => a.find().split(' ').length === segs(YEAR[i])[n][1].split(',').length && !/undefined|(^| )( |$)/.test(a.find())), i + ' 每一段都有單元名');
    ok(hit('畢氏定理') === (i === 'g8' ? 'CF,CG' : ''), i + ' 搜「畢氏定理」：' + hit('畢氏定理'));
  });
  ok(/n = s\.k === 'chinese' \? SUBJ\[s\.k\]\.n : s\.n/.test(read('island.js')) && /esc\(\(s\.n \+ ' ' \+ n \+ /.test(read('island.js')) && (read('island-themes.js').match(/sn: \{ chinese: \{ n: '國文' \}/g) || []).length === 3, '清單科目標題：國中三座島「國文」，搜「國語」「國文」都對得上');
  ok(!/姐/.test(read('math/grade/g6b4.js') + read('chinese/data/set11.js')), '表姊、學長姊');
  // 國二、國三數學（12-23 一個單元一個單元開）：四分頁；「學」列全部單元（沒做好的只有動畫），「練、考」只列做好的；整冊沒做完＝沒有總複習、段考模擬
  [['g8', '國二', '八上,八下'], ['g9', '國三', '九上,九下']].forEach(([i, nm, bk]) => {
    const books = KG.mathBooks().filter(b => KG.bookTrack(b.id) === TR[i]), wip = books.flatMap(b => b.wip.map((w, n) => [b.id + (n + 1), w])), on = wip.filter(x => !x[1]).map(x => x[0]), off = wip.filter(x => x[1]).map(x => x[0]), full = books.filter(b => b.done);
    const pg = t => { c.go('#island/' + i); const r = c.go('#s/math/' + t); ok(r === '#s/math/' + t && KG.island() === i, `${i} #s/math/${t} 開得起來（${r}、${KG.island()}）`); return c.el('tab-body').innerHTML; };
    const L = pg('learn'); ok([...L.matchAll(/<summary class="tiles-h">📗 ([^<]*)/g)].map(m => m[1].trim()).join() === bk && (L.match(/<details[^>]* open>/g) || []).length === 1, i + '：' + bk + ' 收合、先打開第一冊 ' + [...L.matchAll(/<summary class="tiles-h">([^<]*)/g)].map(m => m[1]));
    ok(/tabs4/.test(c.el('subject').innerHTML) && !/現在只有動畫/.test(c.el('subject').innerHTML), i + '：有四分頁');
    ok(on.length > 0 && on.every(u => L.includes(`#s/math/${u}/learn`)) && !off.some(u => L.includes(`#s/math/${u}/`)), i + '「學」：做好的單元有看重點，沒做好的沒有');
    ['practice', 'test'].forEach(t => { const h = pg(t), got = [...new Set([...h.matchAll(/#s\/math\/(g\d[ab]\d+)\//g)].map(m => m[1]))]; ok(got.join() === on.join(), `${i}「${t}」只列做好的單元 ${got}`); if (t === 'test') ok(books.every(b => h.includes(`#s/math/${b.id}r/`) === b.done) && /段考模擬/.test(h) === full.length > 0, i + '：整冊做完才有總複習、段考模擬'); });
    pg('mistakes');
    c.go('#island/' + i); const one = segs(YEAR[i])[0][0].toLowerCase();
    ok(c.go(`#s/math/anim-${one}/learn`) === `#s/math/anim-${one}/learn` && KG.island() === i && /href="#s\/math\/learn"/.test(c.el('subject').innerHTML), i + '：單段動畫開得起來、返回到「學」');
  });
  c.go('#island/g8'); ok(c.go('#s/math/g8a5/practice') === '#s/math/g8a5/practice' && KG.island() === 'g8', '國二島開做好的單元');
  // 國三島沒有的科、別的頁：換回主年級照原本的內容開，不留在空的國三島
  ['#s/english/learn', '#s/chinese/practice', '#s/social/learn', '#practice', '#parent', '#home', '#s/math/g5a1/practice'].forEach(h => { c.go('#island/g9'); const r = c.go(h); ok(r === h && KG.island() === 'g5', `國三島開 ${h} → 主年級的內容（${r}、${KG.island()}）`); });
  // 看完會記到自己那一冊
  c.mem.kids_anim = json({ seen: { DA: 1 } }); c.go('#island/g9'); c.go('#s/math/learn');
  const t = c.el('tab-body').innerHTML; ok(/✓/.test(t), '看過一段：打 ✓');
  ok(/G\.full\(x\.track\)|g\.full\(x\.track\)/.test(read('kids-daily.js')) && /KG\.TRACKS\.indexOf\(x\.track\)/.test(read('paper/make.js')), '家長頁練習範圍、出考卷只列有題目的島');
}

// ---------- 2. 年級設定相容 ----------
{
  const mem = { kids_member: json({ exp: 9, grade: 'J3', tracks: ['J2'], grades_ok: ['G5', 'J1', 'J2'] }) }, c = page(mem), KG = c.KidsGrades;
  ok(KG.main() === 'J2' && KG.view() === 'J2' && KG.mainIsland() === 'g8', '註冊國三的舊使用者：主年級、首頁照舊是國二');
  ok(/國三島目前只有數學，其他先給你國二的內容/.test(KG.madeNote()) && KG.can('J3') && /國三島<\/button>/.test(KG.barHtml()), '國三舊使用者：說明改成實話、國三島沒鎖、不標先修');
  ok(KG.setIsland('g9') && KG.island() === 'g9' && KG.main() === 'J2' && !c.calls.length && json(JSON.parse(mem.kids_member).tracks) === '["J2"]', '換到國三島：主年級不變、不送後端、帳號的年級設定沒動');
  ok(KG.setMain('J3') === false && !KG.isPrep('J3') && !/data-gmain="J3"/.test(KG.parentHtml()) && KG.main() === 'J2', '國三還不能當主年級（家長頁不列、不算先修）');
  // 同一台、同一份設定（gview＝J3）：沒載國三登記檔的頁（錯題本、課程地圖…）＝舊版程式看到的樣子
  const old = page(mem, /^grades\/j[23]-math/).KidsGrades;
  ok(old.TRACKS.join() === 'G5,J1,J2' && old.view() === 'J2' && old.main() === 'J2' && !/國三島/.test(old.barHtml()) && /國三內容製作中/.test(old.madeNote()), '沒載國三登記檔的頁：不認得 J3 就回主年級、不出現空的國三島');
  ok(old.setView('J1') && json(JSON.parse(mem.kids_member).tracks) === '["J2","J1"]', '舊裝置照常換年級，主年級還是國二');
  ok(page(mem).KidsGrades.tracks().join() === 'J2,J1', '新版讀舊裝置寫的設定：照收');
  const all = ['math', 'english', 'chinese'].map(k => old.viewFor(k, 'J2')).join(); ok(all === ['math', 'english', 'chinese'].map(k => KG.viewFor(k, 'J2')).join(), '國二看得到的內容跟以前一樣 ' + all);
  // 五年級、國一的人：主年級不受影響；權限被關掉國二的帳號，國三也一起鎖
  const g5 = page({ kids_member: json({ exp: 9, grade: 'G5', tracks: ['G5'], grades_ok: ['G5', 'J1'] }) }); ok(!g5.KidsGrades.can('J2') && !g5.KidsGrades.can('J3') && /國三島<small>先修/.test(g5.KidsGrades.barHtml()), '沒有國二權限的帳號：國三島也鎖');
  const fresh = page({}).KidsGrades; ok(fresh.main() === 'G5' && !fresh.chosen(), '沒登入的新訪客：主年級照舊五年級、還是會問「你讀幾年級？」');
}
console.log(`four-islands: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
