/* anim.js — 🎬 動畫教學（2026-11-06）：按「下一步」一步一步播的數學動畫（SVG＋JS，無語音、不自動播）。
   每段一支 math/anim/<段>.js，登記到 ANIM.segs[段]：
     {id, title, icon, H:SVG 高, v0:{變數初值}, steps:[{t:說明文字, v:{這一步要變到的值}, ms?:毫秒, lin?:[線性變化的變數]}], draw(v, h) → SVG 內容字串, prac:[練習題 2～3 題]}
   畫面＝某一步的變數值（前面每一步的 v 疊上去），切換步時數字變數用補間動畫過渡（移動、伸長、旋轉、淡入都是變數），字串直接換。
   練習題 {q, calc, ans, why, fields:[{lab?, suf?, t:'num'|'dec'}] 或 opts:[選項]}；calc 給 test/anim.test.js 用暴力法重算。文字裡 [[n/d]]＝上下排的分數。
   「看完了」＝練習答對，記在本機 kids_anim（2026-11-19 起 seen 跟著同步：sync.js／syncmerge.js pg；rot 只在這台）：{seen:{段:時間}, rot:{段:輪到第幾題}}。 */
(function (G) {
  'use strict';
  const A = G.ANIM = G.ANIM || {};
  A.ORDER = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T',
    'U', 'V', 'W', 'X', 'Y', 'Z', 'AA', 'AB', 'AC', 'AD', 'AE', 'AF', 'AG', 'AH', 'AI', 'AJ', 'AK', 'AL', 'AM', 'AN', 'AO'];   // H～K＝五上單元八（2026-12-16）；L～T＝五下（2026-12-22）；U～AO＝六年級，Z 之後接 AA（同步的格子照這個編號：syncmerge.js animSlot，只能往後加、不能改順序）
  A.VOL = { A: '五上', L: '五下', U: '六上', AG: '六下' };   // 每一冊從哪一段開始（清單分區；「下一段」不跨冊）
  // 每一冊有哪幾段（檔案還沒到的那段略過；整冊都沒有就不列）→ [{ n: '五上', ks: ['A', …] }]
  A.vols = () => { const o = []; A.ORDER.forEach(k => { if (A.VOL[k]) o.push({ n: A.VOL[k], ks: [] }); if (A.segs[k]) o[o.length - 1].ks.push(k); }); return o.filter(v => v.ks.length); };
  A.segs = A.segs || {};

  // ================= SVG 小工具（各段 draw 用）=================
  const r1 = n => Math.round(n * 10) / 10;
  const vis = op => op == null || op > 0.01;
  const opa = op => op == null || op >= 0.99 ? '' : ` opacity="${r1(Math.max(0, op) * 100) / 100}"`;
  const h = {
    // 顏色走變數：預設值＝淺色風格的原色；星空夜讀在 anim.html 換掉（不然深色字疊深色底）
    C: { ink: 'var(--an-ink,#263445)', mute: 'var(--an-mute,#9aa5b1)', pri: 'var(--an-pri,#ff8a3d)', priL: 'var(--an-priL,#ffe3cc)', ok: 'var(--an-ok,#2fb36d)', okL: 'var(--an-okL,#d7f3e3)', no: 'var(--an-no,#e5484d)', noL: 'var(--an-noL,#fde0e0)', blue: 'var(--an-blue,#3f74d6)', blueL: 'var(--an-blueL,#dbe7fb)', pur: 'var(--an-pur,#8a5cd6)', purL: 'var(--an-purL,#ece3fa)', paper: 'var(--an-paper,#fff)' },
    // 字的顏色另外一組、比圖形深（淺色風格橘、綠、灰的字才看得清楚）。h.text、h.frac 收到圖形色會自動換成這組；自己寫 <text> 才要直接用 h.T
    T: { pri: 'var(--an-t-pri,#a63c00)', ok: 'var(--an-t-ok,#0f6b3c)', mute: 'var(--an-t-mute,#56616d)', no: 'var(--an-t-no,#b4232a)', blue: 'var(--an-t-blue,#2a57b0)', pur: 'var(--an-t-pur,#6a3bbb)', on: 'var(--an-t-on,#10151c)' },   // on＝疊在橘、綠、紅實色塊上的字
    line: (x1, y1, x2, y2, o = {}) => vis(o.op) ? `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${o.c || h.C.ink}" stroke-width="${o.w || 2}" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${opa(o.op)}/>` : '',
    rect: (x, y, w, ht, o = {}) => vis(o.op) && w > 0 && ht > 0 ? `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(ht)}" rx="${o.rx || 0}" fill="${o.fill || 'none'}" stroke="${o.c || 'none'}" stroke-width="${o.w || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${opa(o.op)}/>` : '',
    circ: (cx, cy, r, o = {}) => vis(o.op) ? `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}" fill="${o.fill || h.C.ink}" stroke="${o.c || 'none'}" stroke-width="${o.w || 2}"${opa(o.op)}/>` : '',
    path: (d, o = {}) => vis(o.op) ? `<path d="${d}" fill="${o.fill || 'none'}" stroke="${o.c || 'none'}" stroke-width="${o.w || 2}" stroke-linejoin="round" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${opa(o.op)}/>` : '',
    poly: (pts, o = {}) => h.path('M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z', o),
    text: (x, y, s, o = {}) => vis(o.op) ? `<text x="${r1(x)}" y="${r1(y)}" font-size="${o.size || 18}" font-weight="${o.weight || 700}" fill="${inkOf(o.fill)}" text-anchor="${o.anchor || 'middle'}" style="--s:${o.size || 18}px"${opa(o.op)}>${esc(s)}</text>` : '',
    // 上下排的分數（SVG 裡）
    frac: (x, y, n, d, o = {}) => { const s = o.size || 18; return vis(o.op) ? `<g${opa(o.op)}>${h.text(x, y - s * 0.25, n, { size: s, fill: o.fill })}${h.line(x - s * 0.55, y, x + s * 0.55, y, { c: inkOf(o.fill), w: 2 })}${h.text(x, y + s * 0.95, d, { size: s, fill: o.fill })}</g>` : ''; },
    g: (op, inner, tf) => vis(op) && inner ? `<g${tf ? ` transform="${tf}"` : ''}${opa(op)}>${inner}</g>` : '',
    // 扇形角（圓心 cx,cy、從 a0 度轉 sw 度，SVG 座標：0°＝右、90°＝下）
    wedge: (cx, cy, rad, a0, sw, o = {}) => {
      if (!vis(o.op)) return '';
      const p = a => [cx + rad * Math.cos(a * Math.PI / 180), cy + rad * Math.sin(a * Math.PI / 180)], s = p(a0), e = p(a0 + sw);
      return h.path(`M${r1(cx)} ${r1(cy)}L${r1(s[0])} ${r1(s[1])}A${rad} ${rad} 0 ${sw > 180 ? 1 : 0} 1 ${r1(e[0])} ${r1(e[1])}Z`, o);
    },
    // 線段圖：一條切成 n 等份，前 on 份塗色（on 可以是小數，補間用）
    bar: (x, y, w, ht, n, on, o = {}) => {
      let s = h.rect(x, y, w, ht, { fill: o.bg || h.C.paper }) + h.rect(x, y, w * h.clamp01(on / n), ht, { fill: o.fill || h.C.priL });
      for (let i = 1; i < n; i++) s += h.line(x + w * i / n, y, x + w * i / n, y + ht, { c: o.c, w: 1.5 });
      return h.g(o.op, s + h.rect(x, y, w, ht, { c: o.c || h.C.ink, w: 2.5 }));
    },
    // 橫的大括線＋字：標「這一段是多少」；down＝放在圖的下面
    span: (x1, x2, y, s, o = {}) => { const d = o.down ? -8 : 8; return h.g(o.op, h.path(`M${r1(x1)} ${y + d}V${y}H${r1(x2)}V${y + d}`, { c: o.c || h.C.ink, w: 2.5 }) + h.text((x1 + x2) / 2, o.down ? y + (o.size || 22) + 2 : y - 8, s, { size: o.size || 22, fill: o.c })); },
    lerp: (a, b, t) => a + (b - a) * t,
    clamp01: t => Math.max(0, Math.min(1, t))
  };
  A.h = h;
  const TX = {}; Object.keys(h.T).forEach(k => { if (h.C[k]) TX[h.C[k]] = h.T[k]; });
  const inkOf = c => TX[c] || c || h.C.ink;   // 圖形色 → 字色

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
  // [[n/d]] → 上下排的分數（同 paper.js 的 .frc）
  function fmt(s) { return esc(s).replace(/\[\[(\d+)\/(\d+)\]\]/g, '<span class="frc"><span>$1</span><span>$2</span></span>'); }
  function plain(s) { return String(s).replace(/\[\[(\d+)\/(\d+)\]\]/g, '$1/$2'); }
  A.fmt = fmt; A.plain = plain; A.esc = esc;

  // 第 i 步的畫面變數：v0 疊上第 0～i 步的 v（i＝-1 是開場前）
  function stateAt(S, i) { const v = Object.assign({}, S.v0); for (let k = 0; k <= i && k < S.steps.length; k++) Object.assign(v, S.steps[k].v); return v; }
  A.stateAt = stateAt;

  // 判分：fields 每格都要對（num 整數、dec 照字串，位數要寫到）；opts＝選一個
  function intOf(s) { s = String(s == null ? '' : s).trim(); return /^\d+$/.test(s) ? parseInt(s, 10) : null; }
  function check(P, val) {
    if (P.opts) return val == null || val === '' ? { soft: true, msg: '先選一個。' } : { ok: +val === P.ans };
    const vs = val || [];
    for (let i = 0; i < P.fields.length; i++) {
      const f = P.fields[i], s = String(vs[i] == null ? '' : vs[i]).trim();
      if (!s) return { soft: true, msg: '每一格都要填。' };
      if (f.t === 'dec') { if (s !== String(P.ans[i])) return { ok: false, near: /^\d+(\.\d+)?$/.test(s) && +s === +P.ans[i] }; }
      else if (intOf(s) !== P.ans[i]) return { ok: false };
    }
    return { ok: true };
  }
  A.check = check;

  // 本機紀錄（seen 跟著同步，見檔頭）
  const KEY = 'kids_anim';
  function load() { try { const o = JSON.parse(localStorage.getItem(KEY)) || {}; return { seen: o.seen || {}, rot: o.rot || {} }; } catch (e) { return { seen: {}, rot: {} }; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* 私密模式 */ } }
  A.KEY = KEY; A.load = load;

  if (typeof module !== 'undefined' && module.exports) { module.exports = A; return; }

  // ================= 頁面（math/anim.html）=================
  A.page = function () {
    const $ = id => document.getElementById(id), id = (/[?&]id=([A-Z]{1,2})(?:&|$)/.exec(location.search) || [])[1], S = id && A.segs[id];
    const reduce = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
    if (!S) {   // 清單
      const seen = load().seen, V = A.vols(), left = v => v.ks.some(k => !seen[k]), last = Object.keys(seen).sort((a, b) => seen[b] - seen[a])[0];
      const on = V.find(v => v.ks.includes(last) && left(v)) || V.find(left) || V[0];   // 先打開最近在看的那一冊；看完了或沒看過＝第一個還沒看完的
      $('lede').textContent = '按「下一步」一步一步看，最後有 1 題練習，答對就打 ✓。';
      $('list').hidden = false;
      $('list').innerHTML = V.map(v => `<details class="book"${v === on ? ' open' : ''}><summary class="tiles-h">📗 ${v.n}<span class="bk-n">看完 ${v.ks.filter(k => seen[k]).length}／${v.ks.length} 段</span></summary><div class="segs">` + v.ks.map(k => { const s = A.segs[k]; return `<a class="card seg${seen[k] ? ' seen' : ''}" href="anim.html?id=${k}" data-seg="${k}"><span class="seg-i">${s.icon}</span><b>${k}　${esc(s.title)}</b><small>${s.wip ? '製作中' : seen[k] ? '✓ 看完了' : s.steps.length + ' 步＋1 題練習'}</small></a>`; }).join('') + '</div></details>').join('');
      return;
    }
    document.title = S.title;
    $('title').textContent = `🎬 ${id}　${S.title}`;
    if (S.wip) { $('lede').innerHTML = '這一段還在製作中，先看別段吧！ <a class="btn" href="anim.html">🎬 動畫清單</a>'; return; }
    $('play').hidden = false;
    const svg = $('svg');
    svg.setAttribute('viewBox', `0 0 640 ${S.H || 300}`);
    svg.setAttribute('aria-label', S.title + ' 動畫');
    let i = 0, cur = stateAt(S, -1), raf = 0, pr = null;
    const draw = v => { svg.innerHTML = S.draw(v, h); };
    function animate(to, ms, lin) {
      cancelAnimationFrame(raf);
      const from = cur, dur = reduce() ? 0 : (ms || 900), t0 = performance.now();
      const frame = now => {
        const p = dur ? Math.min(1, (now - t0) / dur) : 1, e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2, v = {};
        Object.keys(to).forEach(k => { const a = from[k], b = to[k]; v[k] = typeof a === 'number' && typeof b === 'number' ? a + (b - a) * (lin && lin.indexOf(k) >= 0 ? p : e) : b; });
        cur = v; draw(v);
        if (p < 1) raf = requestAnimationFrame(frame);
      };
      if (dur) raf = requestAnimationFrame(frame); else frame(t0);
    }
    function show(n, back) {
      i = n; const st = S.steps[i];
      $('cap').innerHTML = fmt(st.t);
      $('stepno').textContent = `第 ${i + 1} / ${S.steps.length} 步`;
      $('prev').disabled = i === 0;
      $('next').textContent = i === S.steps.length - 1 ? '練習一題 ▶' : '下一步 ▶';
      $('next').hidden = false; $('prac').hidden = true;
      animate(stateAt(S, i), back ? 700 : st.ms, back ? null : st.lin);
    }
    $('prev').onclick = () => { if (!$('prac').hidden) { show(i); return; } if (i > 0) show(i - 1, true); };
    $('next').onclick = () => { if (i < S.steps.length - 1) show(i + 1); else practice(); };
    $('again').onclick = () => { if (!$('prac').hidden) $('prac').hidden = true; cur = stateAt(S, i - 1); show(i); };

    // 練習：2～3 題輪流
    function practice() {
      const rec = load(), n = rec.rot[id] || 0;
      pr = S.prac[n % S.prac.length]; rec.rot[id] = n + 1; save(rec);
      $('next').hidden = true; $('prac').hidden = false;
      $('stepno').textContent = '練習';
      const body = pr.opts ? `<div class="row">${pr.opts.map((o, j) => `<button type="button" class="btn opt" data-v="${j}" aria-pressed="false">${fmt(o)}</button>`).join('')}</div>`
        : pr.fields.map((f, j) => `<div class="row">${f.lab ? `<b>${esc(f.lab)}</b>` : ''}<input class="num-in${f.t === 'dec' ? ' wide' : ''}" data-f="${j}" type="text" inputmode="${f.t === 'dec' ? 'decimal' : 'numeric'}" autocomplete="off" maxlength="10" aria-label="${esc(f.lab || '答案')}">${f.suf ? `<span class="suf">${esc(f.suf)}</span>` : ''}</div>`).join('');
      $('prac').innerHTML = `<h2>✏️ 練習一題</h2><p class="q-text">${fmt(pr.q)}</p>${body}<p class="msg" id="pmsg" role="status" aria-live="polite"></p><div class="row"><button type="button" class="btn primary big" id="psub">確定</button></div><div id="pfb"></div>`;
      $('prac').querySelectorAll('.opt').forEach(b => { b.onclick = () => { $('prac').querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); }; });
      $('psub').onclick = submit;
      $('prac').scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' });
    }
    function submit() {
      const val = pr.opts ? ($('prac').querySelector('.opt[aria-pressed="true"]') || { dataset: {} }).dataset.v : Array.prototype.map.call($('prac').querySelectorAll('[data-f]'), x => x.value);
      const r = check(pr, val), m = $('pmsg');
      if (r.soft) { m.textContent = r.msg; m.className = 'msg bad'; return; }
      m.textContent = ''; m.className = 'msg';
      if (r.ok) {
        const rec = load(); rec.seen[id] = Date.now(); save(rec);
        $('prac').querySelectorAll('input,.opt').forEach(x => { x.disabled = true; });
        $('psub').hidden = true;
        const ks = A.vols().find(v => v.ks.includes(id)).ks, nx = ks[ks.indexOf(id) + 1];
        $('pfb').innerHTML = `<div class="fb ok" id="pdone"><div class="fbh">看完了 ✓</div><p>${fmt(pr.why)}</p></div><div class="acts"><a class="btn" href="anim.html">🎬 動畫清單</a>${nx ? `<a class="btn primary" href="anim.html?id=${nx}">下一段：${esc(A.segs[nx].title)} ▶</a>` : ''}</div>`;
      } else {
        $('pfb').innerHTML = `<div class="fb no" id="pwrong"><div class="fbh">再想想 👀</div>${r.near ? '<p>數值一樣，但要寫到題目要的位數。</p>' : ''}<p>${fmt(pr.why)}</p><p class="muted">改好答案再按一次「確定」。</p></div>`;
      }
    }
    show(0);
    A._test = { step: () => i, prac: () => pr, cur: () => cur };   // 測試用
  };
})(typeof window !== 'undefined' ? window : globalThis);
