/* © Yoda Research 版權所有。本檔與載入本檔的頁面內容，未經同意不得整頁轉載。
   不連外、不存東西、不收集讀者資料。[data-yoda-own] 元素會填進版權標註，沒放就加在內容最下面。 */
(function(){
  if(window.yodaOwn) return;
  var SHORT='© 尤達研究工作室（Yoda Research）版權所有';
  var TEXT=SHORT+'。歡迎分享連結，請勿整頁轉載；引用的新聞、數據、圖片與第三方素材，權利屬原作者。';
  var HOME=window.__yodaOwnHome||'https://yoda-research-next.vercel.app/';   // 正版網址，各站可在載入前自己指定
  // 自己的網域
  var OWN=/^(yoda-wcyc\.github\.io|(yoda-research|yoda-ta-engine|kids)[a-z0-9-]*\.vercel\.app|([a-z0-9-]+\.)?yodaresearch\.com)$/;
  // 不算抄走：空字串(file://、srcdoc、blob:)、本機、純 IP、翻譯代理、網頁存檔、Claude 預覽
  var SKIP=/^$|^localhost$|\.(localhost|local|test)$|^[\d.]+$|^\[|\.translate\.goog$|\.googleusercontent\.com$|^web\.archive\.org$|(^|\.)(claude\.ai|claudeusercontent\.com)$/;

  var MARK='YODA'.split('').map(function(c){
    return ('0000000'+c.charCodeAt(0).toString(2)).slice(-8);
  }).join('').replace(/0/g,'\u200b').replace(/1/g,'\u200c');

  // 遊戲頁的 body 常是黑底黑字（文字顏色都寫在各元件上），照抄會看不見：對比不夠就換一個看得清楚的灰
  function rgb(s){ var m=(s.match(/[\d.]+/g)||[0,0,0,0]).map(Number); return m.length<4?m.concat(1):m; }
  function lum(c){ return c.slice(0,3).reduce(function(t,v,i){ v/=255; return t+[.2126,.7152,.0722][i]*(v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)); },0); }
  function readable(el){
    var bg=[255,255,255,1];
    for(var n=el;n;n=n.parentElement){ var b=rgb(getComputedStyle(n).backgroundColor); if(b[3]>.9){ bg=b; break; } }
    var x=lum(rgb(getComputedStyle(el).color)), y=lum(bg);
    if((Math.max(x,y)+.05)/(Math.min(x,y)+.05)<6) el.style.color=y<.18?'#c3cad6':'#3d444d';
  }

  function fill(){
    var d=document, box=d.querySelectorAll('[data-yoda-own]');
    if(!box.length && !window.__yodaOwnNoLine){
      var p=d.createElement('p'); p.setAttribute('data-yoda-own','');
      (d.querySelector('main,.main')||d.body).appendChild(p); box=[p];
      // 外框頁：報告載進 iframe 後，報告自己有標註，外框這行收起來（也避免多一條捲軸）
      var st=d.createElement('style'); st.textContent='body:has(:is(#content,#view) iframe[srcdoc]) [data-yoda-own]{display:none!important}'; d.head.appendChild(st);
    }
    [].forEach.call(box,function(el){
      if(el.textContent.trim()) return;
      el.textContent=(el.getAttribute('data-yoda-own')==='short'?SHORT:TEXT)+MARK;
      // 顏色跟著頁面走；元素自己有 class 或 style 就不套預設樣式
      if(!el.className && !el.getAttribute('style')){
        el.style.cssText='position:relative;z-index:1;clear:both;grid-column:1/-1;flex:0 0 100%;box-sizing:border-box;width:100%;margin:0;padding:20px 16px;font-size:12px;line-height:1.7;text-align:center;color:inherit;opacity:.75';
        if(d.querySelector('.yoda-unlock-cta')) el.style.paddingBottom='96px';   // 舊免費版底部有固定的解鎖鈕，讓開
        readable(el);
        var q=getComputedStyle(el.parentNode);   // 整頁左右置中的短頁：讓標註換到下一行，不要擠在旁邊
        if(/flex/.test(q.display) && !/column/.test(q.flexDirection)) el.parentNode.style.flexWrap='wrap';
      }
    });
    if(!window.__yodaOwnNoMark) [].forEach.call(d.querySelectorAll('p'),function(p){
      var t=p.textContent;
      if(t.length>=40 && t.indexOf(MARK)<0 && !p.isContentEditable && !p.closest('[data-yoda-skip]')) p.appendChild(d.createTextNode(MARK));
    });
  }

  function guard(){
    var h=(window.__yodaOwnHost||location.hostname).toLowerCase();
    if(OWN.test(h)||SKIP.test(h)) return;
    var a=document.createElement('a');
    a.className='yoda-own-alert'; a.href=HOME; a.rel='noopener'; a.target='_blank';
    a.textContent='這一頁不在 Yoda Research 的網站上，內容可能被抄走或改過。看正版請點這裡：'+HOME;
    a.style.cssText='display:block;position:sticky;top:0;z-index:2147483647;padding:12px 16px;background:#b3261e;color:#fff;font:700 15px/1.6 system-ui,sans-serif;text-align:center;text-decoration:underline';
    document.body.insertBefore(a,document.body.firstChild);
  }

  window.yodaOwn=fill;
  fill.text=TEXT;

  function run(){
    if(!document.querySelector('meta[name="copyright"]')){
      var m=document.createElement('meta'); m.name='copyright'; m.content='© Yoda Research'; document.head.appendChild(m);
    }
    fill(); guard();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();
