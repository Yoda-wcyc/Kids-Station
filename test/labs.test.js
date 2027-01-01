// node test/labs.test.js。沿用 subject-islands.test.js 的假 DOM。
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const store = {}, els = {};
const el = id => els[id] || (els[id] = { id, innerHTML: '', textContent: '', hidden: false, offsetHeight: 50, isConnected: true, style: { setProperty() { } },
  classList: { add() { }, remove() { }, toggle() { }, contains: () => false }, setAttribute() { }, getAttribute: () => null, addEventListener() { },
  insertAdjacentHTML(p, h) { this.innerHTML += h; }, querySelector: () => null, querySelectorAll: () => [], appendChild() { }, remove() { } });
const et = new EventTarget();
const ctx = { console, Event, CustomEvent, EventTarget, URLSearchParams, setTimeout, clearTimeout,
  localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
  location: { hash: '', search: '', pathname: '/index.html', href: '', replace(h) { this.hash = h; } },
  addEventListener: et.addEventListener.bind(et), removeEventListener: et.removeEventListener.bind(et), dispatchEvent: et.dispatchEvent.bind(et), scrollTo() { },
  document: { readyState: 'complete', getElementById: id => (id === 'g-css' || id === 'g-pick' ? null : el(id)), createElement: () => el('_tmp'), body: el('_body'), head: el('_head'), documentElement: el('_html'), addEventListener() { }, querySelectorAll: () => [] } };
ctx.window = ctx; ctx.globalThis = ctx; ctx.self = ctx;
vm.createContext(ctx);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8'), srcs = [...html.matchAll(/<script src="([^"?]+)/g)].map(m => m[1]);
const need = f => /^(grades\.js|grades\/|data\/(words|textbook)|social7\/catalog\.js|math\/anim\/reg-)/.test(f);
srcs.filter(need).concat('lab-links.js','subjects.js').forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }));

const assert = require('node:assert/strict');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const catalog = JSON.parse(read('labs/catalog.json'));
const L = ctx.KidsLabs;
const directory = read('labs/index.html');
assert.equal(catalog.length, 30);
assert.equal(new Set(catalog.map(x => x.file)).size, 30);
assert(!directory.includes('seats.html') && !directory.includes('tags.html') && !directory.includes('schedule.html'));
assert(html.includes('href="labs/index.html"'));
assert(read('app.js').includes("KidsLabs.links([28,29,30], 'parent'"));
assert(!fs.existsSync(path.join(root,'labs/vendor/three-island.js')));
for (const [i,a] of catalog.entries()) {
  assert.equal(i+1, a.no);
  assert.equal(L.items[a.no][0]+'.html', a.file);
  assert.equal(L.items[a.no][1], a.name);
  const page = read('labs/'+a.file);
  assert(page.includes('data-no="'+a.no+'"'));
  assert.equal(directory.includes('href="'+a.file+'"'), a.no <= 27);
  assert(!a.testReport);
  if (page.includes('three-island.js')) assert(page.includes('../vendor/three-island.js'));
}
for (const [own, expected] of [['G5',23],['G6',23],['J1',26],['J2',26],['J3',26],['',27]]) {
  const band = L.band(own ? {own} : null);
  const seen = catalog.filter(a => a.no<=27 && L.allowed(a.no,band));
  assert.equal(seen.length,expected);
  assert.deepEqual(seen.map(a=>a.no),catalog.filter(a=>a.no<=27 && (!own || (own[0]==='G' ? a.no<=23 : a.no!==2))).map(a=>a.no));
}
// 直接載入頁面，改片段也不能切換到被鎖住的程度。
const common = new vm.Script(read('labs/labs.js'));
for (const [own, hash, no, blocked, advanced] of [
  ['G5','#junior',4,false,false], ['J1','',4,false,true],
  ['G6','#junior',24,true], ['J2','',2,true], ['', '#junior',4,false,true]
]) {
  let stopped = false;
  const page = {
    KidsLabs:L, KidsGrades:{lock:()=>own ? {own} : null}, KidsTheme:{icon:()=>''},
    document:{currentScript:{dataset:{no}},body:{}}, URLSearchParams,
    location:{hash,search:'?from=//outside'}, addEventListener(){}, stop(){stopped=true;}
  };
  page.window=page;
  vm.createContext(page);
  common.runInContext(page);
  assert.equal(stopped, blocked);
  assert.equal(vm.runInContext('labBack',page),'../index.html');
  if (!blocked) assert.equal(vm.runInContext('advanced',page),advanced);
}
function show(track,k,tab='learn') {
  store.ke_settings = JSON.stringify({gtrack:track,gview:track});
  el('tab-body').innerHTML = '';
  ctx.location.hash = '#s/'+k+'/'+tab;
  ctx.dispatchEvent(new Event('hashchange'));
  return el('tab-body').innerHTML;
}
const found = new Set();
for (const [track,k,expected] of [
  ['G5','math',[2]], ['G5','geo',[1]], ['G5','social',[1]],
  ['G5','science',Array.from({length:21},(_,i)=>i+3)],
  ['J1','science',[18,24]], ['J1','social',[1]],
  ['J2','science',[6,7,10,11,13,17,25,26]],
  ['J3','science',[3,4,5,8,9,12,14,15,16,19,20,21,22,23,27]]
]) {
  const page=show(track,k);
  for(const a of catalog){
    const target='labs/'+a.file+'?from='+k+(track==='G5'?'':'#junior');
    assert.equal(page.includes('labs/'+a.file),expected.includes(a.no),track+' '+k+' '+a.file);
    if(expected.includes(a.no)){
      assert(page.includes(target),target);
      found.add(a.no);
    }
  }
  for (const [dk,ns] of Object.entries(L.units)) {
    const id=dk.split(':').pop();
    const subject=dk.startsWith('s7:')?'social':dk.startsWith('geo:')?'geo':dk.split(':')[1];
    if(subject!==k || track!==(id.startsWith('g7')?'J1':'G5')) continue;
    const source = id.startsWith('g7')?read('grades/j1-'+k+'.js'):read('subjects.js');
    const tag="['"+id+"', '";
    assert(source.includes(tag),dk);
    const name=source.split(tag)[1].split("'")[0];
    const card=page.split('class="unit').find(x=>x.includes(name+'</h3>') || x.includes('>'+name+'<'));
    assert(card,dk+' '+name);
    for (const no of ns) assert(card.includes('labs/'+catalog[no-1].file), dk+' '+no);
  }
}
assert.equal(found.size,27);
for (const tab of ['practice','test']) assert(!show('G5','science',tab).includes('labs/'));
const protectedFiles = {
  "account.html": "894cdfba99d08205f35fef2a3e446f760576d4e6d3e798800f0558cc8c3a9f81",
  "completion.js": "5fa83e736a4a1f4ee2d1e6cac52e96691b258f95c6ef8463b33583d4ef9e2575",
  "engine.js": "019124de966fe3f442e033230f529354b5eac93cf1c1d0a3610a1fa0c6d8c0a0",
  "exam.js": "bfec62cfe53054626f5d95ec4dd38fba45aa30b53788c7f6a6cf255062f561dc",
  "kids-auth.js": "090164fae32033ae950421a7ccfbb9465ee2f748fe58da351cc1ebc2eea66f4b",
  "kids-coins.js": "9b41b27582499a83b2d3ad5e6ff3a7082246aad0b6b93a6f1050dbb6ea4de75f",
  "kids-daily.js": "08a4e269fc3445b88929922fe9d7a4ae23dc7954bbff88b7350df0af88e856c3",
  "kids-done.js": "5688f5ca0ff068b8e6f59b58612feb119c2c237a92dce02e409239399ae189f6",
  "login.html": "f95155468ac8a450cb366ed6d4668582447136bb5d5e944f7873d0a94c4822ff",
  "subscribe.html": "e738de0826173822c5ab616cbaf538d14ecd1fcc5b99b74e2b395044653fdb21",
  "sync.js": "ec6ad542a8d187ce8e8b2da32e0f06a44e700a617549640bf4205a0fd425d43c",
  "syncauto.js": "8e6b5548e114998502f0ee6e9685317cabd413a0b78cc10c753014323d5c3cfa",
  "syncmerge.js": "1d89d1fe16b01954a1debfd30262b939be5b019b2d52ac55567c7efa6d799f57"
};
for (const [file,digest] of Object.entries(protectedFiles)) {
  assert.equal(require('node:crypto').createHash('sha256').update(read(file).replaceAll('\r\n','\n')).digest('hex'),digest,file);
}
console.log('30 個教具、單元、年級、家長入口與保護檔檢查通過');
