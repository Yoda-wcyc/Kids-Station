// install-app.test.js — 首頁「📲 安裝到主畫面」（install-app.js，2026-12-04d）：模擬 UA／matchMedia／事件，確認每種裝置顯示對的東西
// 用法：node test/install-app.test.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SRC = fs.readFileSync(path.join(__dirname, '..', 'install-app.js'), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('ok', m); } else { fail++; console.log('FAIL', m); } };

const UA = {
  iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1',
  ipadMac: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15',
  iosChrome: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/126.0.6478.54 Mobile/15E148 Safari/604.1',
  iosLine: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Safari Line/14.9.0',
  android: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36',
  macDesk: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15',
};
// 假 window：ua、platform、觸控點數、display-mode 是不是 standalone、navigator.standalone
function load({ ua, platform = 'Linux armv8l', touch = 0, sa = false, navSa }) {
  const ev = {};
  const W = {
    navigator: { userAgent: ua, platform, maxTouchPoints: touch, standalone: navSa },
    matchMedia: q => ({ matches: q === '(display-mode: standalone)' && sa }),
    location: { href: 'https://kids-station-eight.vercel.app/#home' },
    addEventListener: (t, f) => { (ev[t] = ev[t] || []).push(f); },
  };
  vm.runInNewContext(SRC, { window: W, String, globalThis: {} });
  W.fire = (t, e) => (ev[t] || []).forEach(f => f(e));
  return W;
}
const text = h => h.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '');

// 1. 已安裝／用 App 打開：不顯示、按了也沒事
for (const [n, o] of [['display-mode standalone（Android）', { ua: UA.android, sa: true }], ['navigator.standalone（iPhone）', { ua: UA.iphone, navSa: true }]]) {
  const W = load(o); ok(W.KidsInstall.mode() === 'none' && W.KidsInstall.press() === 'none', n + ' → 不顯示');
}

// 2. iPhone、iPad（iPadOS 13+ 偽裝成 Mac：MacIntel＋觸控）→ Safari 教學三步
const ip = load({ ua: UA.iphone, platform: 'iPhone', touch: 5 });
ok(ip.KidsInstall.mode() === 'ios' && ip.KidsInstall.press() === 'ios', 'iPhone Safari → 蘋果教學');
const pad = load({ ua: UA.ipadMac, platform: 'MacIntel', touch: 5 });
ok(pad.KidsInstall.mode() === 'ios', 'iPad（MacIntel＋觸控）→ 蘋果教學');
const iosCard = text(ip.KidsInstall.cardHtml('ios'));
ok(['分享鈕', '方框加向上箭頭', '加入主畫面', '新增'].every(s => iosCard.includes(s)) && /<svg/.test(ip.KidsInstall.cardHtml('ios')) && !/<img|https?:\/\/(?!www\.w3)/.test(ip.KidsInstall.cardHtml('ios')), '蘋果教學卡：分享鈕→加入主畫面→新增；圖示 inline SVG、沒有外部圖片');
const mac = load({ ua: UA.macDesk, platform: 'MacIntel', touch: 0 });
ok(mac.KidsInstall.mode() === 'menu', 'Mac 電腦（沒觸控）不當成 iPad');

// 3. iOS 不是 Safari（Chrome、LINE 內建瀏覽器）→ 先請他用 Safari＋複製網址
for (const [n, ua] of [['iOS Chrome', UA.iosChrome], ['iOS LINE', UA.iosLine]]) {
  const W = load({ ua, platform: 'iPhone', touch: 5 });
  const h = W.KidsInstall.cardHtml(W.KidsInstall.mode());
  ok(W.KidsInstall.mode() === 'ios-other' && text(h).includes('請用 Safari 打開這個網址') && h.includes('data-ia="copy"') && h.includes('value="https://kids-station-eight.vercel.app/"'), n + ' → 請用 Safari＋複製網址鈕（網址不帶 #）');
}

// 4. Android 收到 beforeinstallprompt：preventDefault、按鈕呼叫 prompt()（只能用一次，之後改給 ⋮ 教學）
const an = load({ ua: UA.android });
ok(an.KidsInstall.mode() === 'menu', 'Android 事件還沒來 → ⋮ 教學');
let prevented = 0, prompted = 0;
an.fire('beforeinstallprompt', { preventDefault: () => prevented++, prompt: () => { prompted++; return Promise.resolve(); } });
ok(prevented === 1 && an.KidsInstall.mode() === 'prompt', '收到 beforeinstallprompt：preventDefault 並存起來');
ok(an.KidsInstall.press() === 'prompt' && prompted === 1, '按下去呼叫 prompt()');
ok(an.KidsInstall.mode() === 'menu', 'prompt 用過一次 → 下次按改給 ⋮ 教學');

// 5. 沒收到事件（Firefox、Samsung、事件還沒來）→ ⋮ 教學
const ff = load({ ua: 'Mozilla/5.0 (Android 14; Mobile; rv:126.0) Gecko/126.0 Firefox/126.0' });
const menu = text(ff.KidsInstall.cardHtml(ff.KidsInstall.mode()));
ok(ff.KidsInstall.press() === 'menu' && menu.includes('⋮') && menu.includes('安裝應用程式') && menu.includes('加到主畫面'), '沒有事件 → ⋮ →「安裝應用程式」或「加到主畫面」');

// 6. appinstalled → 隱藏
const ai = load({ ua: UA.android });
ai.fire('beforeinstallprompt', { preventDefault() { }, prompt() { } });
ai.fire('appinstalled', {});
ok(ai.KidsInstall.mode() === 'none' && ai.KidsInstall.press() === 'none', '收到 appinstalled → 不顯示');

// 7. 不碰同步：沒有 localStorage、沒有 service worker
ok(!/localStorage|serviceWorker/.test(SRC), '不寫 localStorage、不註冊 service worker');

console.log(`install-app: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
