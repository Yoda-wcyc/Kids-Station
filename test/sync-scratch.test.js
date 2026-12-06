// sync-scratch.test.js — 同步文件不帶會員識別（2026-12-06，syncmerge.js scrOut／scrIn＋syncOnce opts.fix）
//   本機 kids_scratch_done 的 key 是 '<帳號>|<堂>'；上傳、合併前只留 '<堂>'，寫回本機再加上目前帳號的前綴。
//   1. 新格式來回  2. 舊格式（member_id／pub_id／email 前綴）遷移＋下一次 PUT 寫成新格式  3. 撞在一起留最早的完成時間
//   4. 對不到目前帳號的 key 丟掉（不套用、不上傳）  5. 序列化後的文件沒有 K\d+|、@、pub_id  6. 遷移完不會一直 PUT
// 用法：node test/sync-scratch.test.js
'use strict';
const path = require('path');
const SM = require(path.join(__dirname, '..', 'syncmerge.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL sync-scratch:', m); } };
const C = SM.canon, J = x => JSON.parse(JSON.stringify(x));
const iso = t => new Date(t).toISOString(), T = Date.UTC(2026, 10, 1);
const ME = { cur: 'K001', ids: ['K001', 'K001', 'pubAbc123', 'kid@example.com'] };   // 票的 sub、member_id、pub_id、email（sync.js scrIds 的形狀）
const L = n => 'scratch-td:L' + n;
const LEAK = /K\d+\||@|pubAbc123|K999|K888/;

// ---------- 1. 新格式來回 ----------
{
  const local = { ['K001|' + L(1)]: iso(T), ['K001|' + L(2)]: iso(T + 1) };
  const out = SM.scrOut(local, ME.ids);
  ok(C(out.scratch) === C({ [L(1)]: iso(T), [L(2)]: iso(T + 1) }) && out.drop === 0, '上傳只留 <堂>: ' + C(out));
  ok(C(SM.scrIn(out.scratch, ME.cur)) === C(local), '寫回本機加上目前帳號的前綴＝原本的 key');
  ok(C(SM.scrIn(out.scratch, '')) === '{}', '沒登入（cur 空）不寫本機');
  ok(C(SM.scrOut(out.scratch, ME.ids).scratch) === C(out.scratch), '已是新格式的 key 照留（冪等）');
  const rt = SM.normalize(J(SM.packDoc(SM.normalize({ scratch: out.scratch }), null, 0)));
  ok(C(rt.scratch) === C(out.scratch), '新格式經 packDoc（pk.sc）→ JSON → normalize 逐值相同');
}

// ---------- 2～6. syncOnce：雲端有舊 key ----------
function harness(remoteDoc, localScr) {
  const s = { remote: { doc: remoteDoc, etag: 'e0' }, local: { scratch: localScr }, puts: [], infos: 0 };
  const fix = d => { const r = SM.scrOut(d.scratch, ME.ids); if (r.drop) s.infos++; return Object.assign({}, d, { scratch: r.scratch }); };
  s.io = {
    get: async () => J(s.remote),
    put: async (c, d) => { const text = JSON.stringify(d); s.puts.push(text); s.remote = { doc: JSON.parse(text), etag: 'e' + s.puts.length }; return { etag: s.remote.etag }; },
    readLocal: () => ({ scratch: SM.scrOut(s.local.scratch, ME.ids).scratch }),   // 同 sync.js readLocal
    writeLocal: d => { s.local.scratch = Object.assign({}, s.local.scratch, SM.scrIn(d.scratch, ME.cur)); }   // 同 sync.js writeLocal
  };
  s.once = () => SM.syncOnce(s.io, 'ABCD-EFGH', { fix });
  return s;
}
(async () => {
  // 雲端（舊版寫的）：同一個帳號用過三種前綴＋別人的編號／email＋已是新格式的一筆；本機：這個帳號的新紀錄＋同一台另一個帳號（兄弟姊妹）的
  const remote = { v: 9, log: [], scratch: {
    ['K001|' + L(1)]: iso(T + 5000),           // member_id，比新格式那筆晚
    [L(1)]: iso(T + 9000),                     // 新格式
    ['pubAbc123|' + L(1)]: iso(T + 1000),      // pub_id，最早 → 要留這個
    ['pubAbc123|' + L(2)]: iso(T + 2000),
    ['kid@example.com|' + L(3)]: iso(T + 3000),
    ['K999|' + L(4)]: iso(T + 4000),           // 別人的編號
    ['someone@else.org|' + L(5)]: iso(T + 4500)  // 別人的 email
  } };
  const s = harness(remote, { ['K001|' + L(6)]: iso(T + 6000), ['K888|' + L(7)]: iso(T + 7000), ['K001|' + L(2)]: iso(T + 1500) });
  const r1 = await s.once();
  ok(r1.ok && r1.puts === 1 && s.puts.length === 1, '雲端有舊 key → PUT 一次寫成新格式: ' + C(r1));
  const sent = s.puts[0], doc = SM.normalize(JSON.parse(sent));
  // 2. 遷移
  ok(C(Object.keys(doc.scratch).sort()) === C([L(1), L(2), L(3), L(6)]), '上傳的文件只有這個帳號的四堂、key 是 <堂>: ' + C(doc.scratch));
  // 3. 衝突：都是「完成了」→ 留最早的完成時間
  ok(doc.scratch[L(1)] === iso(T + 1000), 'L1 三份撞在一起（pub_id 前綴 T+1s、member_id T+5s、新格式 T+9s）→ 留最早 T+1s: ' + doc.scratch[L(1)]);
  ok(doc.scratch[L(2)] === iso(T + 1500), 'L2 雲端舊 key T+2s、本機 T+1.5s → 留最早 T+1.5s: ' + doc.scratch[L(2)]);
  // 4. 對不到帳號的丟掉
  ok(!(L(4) in doc.scratch) && !(L(5) in doc.scratch) && !(L(7) in doc.scratch), '別人的編號／email、同一台另一個帳號的都不上傳');
  ok(s.infos >= 1, '有丟掉的 key → fix 回報 drop（sync.js 記一筆 console.info）');
  // 本機：這個帳號的全部補上（目前帳號前綴）、另一個帳號的照留、別人的不套用
  const lk = s.local.scratch;
  ok(lk['K001|' + L(1)] === iso(T + 1000) && lk['K001|' + L(2)] && lk['K001|' + L(3)] === iso(T + 3000) && lk['K001|' + L(6)], '本機補上 K001|L1／L2／L3（從 pub_id、email 舊 key 對過來）: ' + C(lk));
  ok(lk['K888|' + L(7)] === iso(T + 7000), '同一台另一個帳號的本機紀錄不動');
  ok(!Object.keys(lk).some(k => /K999|someone@else/.test(k) || k === L(4) || k === L(5)), '別人的 key 沒有套用到本機');
  // 5. 序列化後沒有識別
  ok(!LEAK.test(sent), '序列化的同步文件沒有 K\\d+|、@、pub_id: ' + sent.slice(0, 300));
  // 6. 再同步一次：不再 PUT
  const r2 = await s.once();
  ok(r2.ok && r2.puts === 0 && s.puts.length === 1, '遷移完再同步不會 PUT（收斂）: ' + C(r2));

  // 沒有 fix（舊版 sync.js）＝照舊把舊 key 帶上去：確認 fix 才是修正點
  const s0 = harness(J(remote), {}); const r0 = await SM.syncOnce(s0.io, 'X', {});
  ok(r0.ok && /K999\|/.test(JSON.stringify(SM.normalize(s0.remote.doc).scratch)), '對照：沒有 opts.fix 時舊 key 會留在雲端（證明檢查有效）');

  // 雲端只剩別人的舊 key、本機什麼都沒有 → 也要 PUT 一次把它拿掉
  const s3 = harness({ v: 9, log: [], scratch: { ['K999|' + L(4)]: iso(T) } }, {});
  const r3 = await s3.once();
  ok(r3.puts === 1 && !LEAK.test(s3.puts[0]) && C(SM.normalize(JSON.parse(s3.puts[0])).scratch) === '{}', '雲端只有別人的 key → PUT 一次拿掉: ' + (s3.puts[0] || '').slice(0, 200));

  // 沒登入（ids 空）：帶前綴的一律不上傳、不寫本機
  const anon = SM.scrOut({ ['K001|' + L(1)]: iso(T), ['|' + L(2)]: iso(T) }, []);
  ok(C(anon.scratch) === C({ [L(2)]: iso(T) }) && anon.drop === 1, '沒登入：帶帳號前綴的丟掉；空前綴（不含識別）留 <堂>: ' + C(anon));

  // 值不是字串的、空的 → 不算
  ok(C(SM.scrOut({ ['K001|' + L(1)]: '', ['K001|' + L(2)]: 5, ['K001|']: iso(T) }, ME.ids).scratch) === '{}', '空值／非字串／沒有堂名的不收');

  console.log(`sync-scratch: ${pass} passed, ${fail} failed`);
  if (fail) process.exitCode = 1;
})().catch(e => { console.error(e); process.exit(1); });
