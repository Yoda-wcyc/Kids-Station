/* chinese/jh/paste.js — 家長貼上的有版權課文（JH_CHINESE_SPEC §3）。window.JCPaste；Node 可 require（每個函式最後一個參數可傳 {getItem,setItem,removeItem} 代替 localStorage）。
   只存這台：localStorage 'kids_jh_zh_text'＝{v:1, t:{<篇碼>:{s:全文（段落以 \n 分隔）, n:字數, at:存的時間}}}（C 類：不同步、不搬家、不上傳）。
   全站只有這支寫這個 key（§3-2；test/jh-chinese.test.js 靜態檢查別的程式不准出現這個字串）。這支不做任何網路請求、不寫 console。
   用篇碼不用單元 id：共用課（五柳先生傳、小詩選）貼一次兩冊都能用。
   上限：每篇 ≤ 12,000 字、全部 ≤ 200,000 字（字數＝去掉空白後的字元數）；超過就擋下、請家長先刪舊的。 */
(function (root) {
  'use strict';
  var KEY = 'kids_jh_zh_text', ONE = 12000, ALL = 200000;
  function ls(st) { return st || root.localStorage; }
  function load(st) {
    try { var v = JSON.parse(ls(st).getItem(KEY)); if (v && v.v === 1 && v.t && typeof v.t === 'object' && !Array.isArray(v.t)) return v; } catch (e) { }
    return { v: 1, t: {} };
  }
  // 去每行頭尾空白、空行拿掉（段落＝非空行）
  function clean(raw) { return String(raw == null ? '' : raw).split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean).join('\n'); }
  function count(s) { return String(s == null ? '' : s).replace(/\s/g, '').length; }
  function get(tid, st) { var r = load(st).t[tid]; return r && typeof r.s === 'string' ? r : null; }
  function list(st) { var t = load(st).t; return Object.keys(t).map(function (k) { return { tid: k, n: +t[k].n || 0, at: +t[k].at || 0 }; }); }
  function save(tid, raw, st) {
    var s = clean(raw), n = count(s), d = load(st);
    if (!tid) return { ok: false, reason: '不知道是哪一課' };
    if (!n) return { ok: false, reason: '還沒有貼上任何文字' };
    if (n > ONE) return { ok: false, reason: '一課最多 12,000 字，現在 ' + n + ' 字' };
    var tot = n; Object.keys(d.t).forEach(function (k) { if (k !== tid) tot += +d.t[k].n || 0; });
    if (tot > ALL) return { ok: false, reason: '這台已經存了很多課文（合計超過 200,000 字），請先刪掉用不到的再存' };
    d.t[tid] = { s: s, n: n, at: Date.now() };
    try { ls(st).setItem(KEY, JSON.stringify(d)); } catch (e) { return { ok: false, reason: '這台裝置存不下（空間不足或私密瀏覽）' }; }
    return { ok: true, n: n };
  }
  function del(tid, st) { var d = load(st); delete d.t[tid]; try { if (Object.keys(d.t).length) ls(st).setItem(KEY, JSON.stringify(d)); else ls(st).removeItem(KEY); } catch (e) { } }
  function delAll(st) { try { ls(st).removeItem(KEY); } catch (e) { } }
  var API = { KEY: KEY, ONE: ONE, ALL: ALL, clean: clean, count: count, get: get, list: list, save: save, del: del, delAll: delAll };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.JCPaste = API;
})(typeof window !== 'undefined' ? window : globalThis);
