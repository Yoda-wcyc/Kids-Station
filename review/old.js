/* review/old.js — 舊的複習入口（段考複習、我要出考卷、數學總複習、各科段考模擬）→ 轉到複習區（review/index.html，2026-12-31）。
   主機看不到 # 後面的網址，所以在頁面裡轉。index.html、exam.html、paper/make.html、math/grade.html、mindmap/social|science|science7.html、social7/unit.html、chinese/jh/jh.html 的 <head> 第一支就載它。
   target(路徑, search, hash) 是純函式（test/review.test.js）：回 ''＝不是舊入口，照常開；否則回複習區的參數（s 科目、i 島、b 冊、u 單元）。 */
(function (root) {
  'use strict';
  function book(s, b) { return '?s=' + s + '&i=' + (/^g[56]/.test(b) ? 'g5' : b.slice(0, 2)) + '&b=' + b; }
  function target(path, search, hash) {
    var q = new URLSearchParams(search || ''), k = q.get('mock') || '', p = String(path || '').replace(/^\/+/, ''), h = String(hash || ''), m, u;
    if (/(^|\/)exam(\.html)?\/?$/.test(p)) { u = q.get('u'); return '?' + (u ? 'u=' + encodeURIComponent(u) : 'x=1'); }
    if (/(^|\/)paper\/make(\.html)?\/?$/.test(p)) return '?x=1';
    if (/(^|\/)math\/grade(\.html)?\/?$/.test(p)) {
      if ((m = /^g[5-9][ab]$/.exec(q.get('r') || ''))) return book('math', m[0]);
      return (m = /^g[5-9][ab]/.exec(k)) ? '?s=math&i=' + (/^g[56]/.test(m[0]) ? 'g5' : m[0].slice(0, 2)) : '';
    }
    if ((m = /(^|\/)mindmap\/(social|science)(\.html)?\/?$/.exec(p))) return k === '1' ? '?s=' + m[2] + '&i=g5' : '';
    if (/(^|\/)mindmap\/science7(\.html)?\/?$/.test(p)) return /^(1|sel)$/.test(k) ? '?s=science&i=g7' : '';
    if (/(^|\/)social7\/unit(\.html)?\/?$/.test(p)) return (m = /^(g7[ab])[1-3]$/.exec(k)) ? book('social', m[1]) : '';
    if (/(^|\/)chinese\/jh\/jh(\.html)?\/?$/.test(p)) return (m = /-(g[789][ab])-m\d$/.exec(k)) ? book('chinese', m[1]) : '';
    if (!/(^|\/)(index(\.html)?)?\/?$/.test(p)) return '';
    if (/^#parent\/paper\b/.test(h)) return '?x=1';
    if ((m = /^#s\/math\/(g[5-9][ab])r(\/|$)/.exec(h))) return book('math', m[1]);
    if ((m = /^#s\/math\/j([123])-mock(\/|$)/.exec(h))) return '?s=math&i=g' + (+m[1] + 6);
    if ((m = /^#s\/(social|science)\/mock(\/|$)/.exec(h))) return '?s=' + m[1] + '&i=g5';
    if ((m = /^#s\/science\/mock-j([123])(\/|$)/.exec(h))) return '?s=science&i=g' + (+m[1] + 6);
    if ((m = /^#s\/social\/s7m-(g7[ab])[1-3](\/|$)/.exec(h))) return book('social', m[1]);
    if ((m = /^#tb\/en-(g[78][ab])-m\d(\/|$)/.exec(h))) return book('english', m[1]);
    return '';
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { target: target }; return; }
  var me = document.currentScript && document.currentScript.src, base = me ? me.replace(/old\.js.*$/, '') : '';
  function go() {
    var L = root.location, dir = base.replace(/review\/$/, ''), p = L.href.split(/[?#]/)[0].slice(dir.length), t = base && target(p, L.search, L.hash);
    if (!t) return false;
    var w = root; try { if (root.top !== root && root.top.location.origin === L.origin) w = root.top; } catch (e) { }   // 科目頁把單元開在 iframe 裡：整頁一起轉
    w.location.replace(base + 'index.html' + t);
    return true;
  }
  if (!go()) root.addEventListener('hashchange', function (e) { if (go()) e.stopImmediatePropagation(); });
})(typeof window !== 'undefined' ? window : globalThis);
