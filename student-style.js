/* Ten student-selectable styles. Preferences stay on this device, scoped by the
 * app's existing anonymous public student ID. No network or identity data sent. */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.documentElement||typeof document.querySelectorAll!=='function'||typeof document.createElement!=='function'||typeof window.addEventListener!=='function')return;
const BASE='kids_student_style_v1:', ROOT=document.documentElement;
const STYLES=[
 ['island','童趣海島','奶油白・彩色大卡','#fff0bc','#6941de'],
 ['forest','森林探險','草木色・步道任務','#dae5c7','#26634a'],
 ['space','星際任務','深藍・太空控制台','#254760','#53d8c7'],
 ['comic','漫畫闖關','黃紅・粗線分鏡','#ffe671','#d72f35'],
 ['journal','彩虹手帳','粉彩・橫線便條','#f4d8e9','#a24d79'],
 ['ocean','深海尋寶','海水・潛艇珍珠','#d2f0ef','#14778d'],
 ['dino','恐龍樂園','暖橙・叢林足跡','#ffd6a0','#ac4e19'],
 ['candy','糖果城堡','粉青・糖果條紋','#c8f2ed','#a83780'],
 ['brick','積木王國','彩色積木・方形面板','#fde380','#174eac'],
 ['japan','和風學堂','靛藍朱紅・紙張山景','#f6e2c5','#a72f26'],
 ['original','原站風格','使用原來的六款風格','#ffffff','#6751e8']
];
const known=new Map(STYLES.map(x=>[x[0],x]));
const readStorage=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const writeStorage=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}};
let profile=null, pref=null, volatile=null;
function publicId(){
 try{
  const auth=window.KidsAuth;
  // If the auth module is present, use its login-aware public member accessor.
  // Standalone pages without it read only the existing public identifier.
  const m=auth&&typeof auth.member==='function'?auth.member():JSON.parse(readStorage('kids_member')||'null');
  if(!auth&&m&&Number(m.exp)>0&&Number(m.exp)<=Math.floor(Date.now()/1000))return ''; const id=m&&m.pub_id!=null?String(m.pub_id):'';
  return /^[A-Za-z0-9_-]{1,100}$/.test(id)?id:'';
 }catch(e){return ''}
}
function profileKey(){const id=publicId();return BASE+(id?'student:'+id:'guest')}
function legacyValid(id){const T=window.KidsTheme;return typeof id==='string'&&/^[a-z][a-z0-9_-]{0,29}$/i.test(id)&&(!T||!Array.isArray(T.ready)||T.ready.includes(id))}
function legacyNow(){try{const id=window.KidsTheme?.get();return legacyValid(id)?id:'clay'}catch(e){return 'clay'}}
function prefRead(key){
 try{const raw=JSON.parse(readStorage(key)||'null');if(raw&&known.has(raw.mode))return {mode:raw.mode,legacy:legacyValid(raw.legacy)?raw.legacy:'clay'}}catch(e){}
 return null;
}
function same(a,b){return !!a&&!!b&&a.mode===b.mode&&a.legacy===b.legacy}
function legacyApply(id){
 try{const T=window.KidsTheme;if(T&&legacyValid(id)&&T.get()!==id)T.set(id)}catch(e){}
}
function titleFor(mode){return known.get(mode)?.[1]||'原站風格'}
function route(){ROOT.dataset.studentStyleRoute=location.hash.slice(1)}
function updateButtons(){
 if(!pref)return;
 for(const b of document.querySelectorAll('[data-student-style-pick]'))b.setAttribute('aria-pressed',String(b.dataset.studentStylePick===pref.mode));
 const dock=document.getElementById('student-style-dock');if(dock){const b=dock.querySelector('.dock-toggle');if(b)b.textContent='🎨 '+titleFor(pref.mode)}
 for(const b of document.querySelectorAll('#ktCard [data-kt-pick]')){
  const on=pref.mode==='original'&&b.dataset.ktPick===pref.legacy;
  b.setAttribute('aria-pressed',String(on));b.classList.toggle('on',on);
 }
}
function apply(p){
 if(!p)return;
 if(p.mode==='original'||/\/paper\/print\.html$/i.test(location.pathname)){delete ROOT.dataset.studentStyle;if(p.mode==='original')legacyApply(p.legacy)}
 else ROOT.dataset.studentStyle=p.mode;
 updateButtons();
 try{for(const f of document.querySelectorAll('iframe'))f.contentWindow?.postMessage({kind:'student-style-changed'},location.origin)}catch(e){}
}
function reconcile(force=false){
 const k=profileKey();
 if(k!==profile){
  const initial=profile===null;if(!initial&&pref&&!prefRead(profile)){writeStorage(profile,JSON.stringify(pref))}profile=k;volatile=null;
  pref=prefRead(k)||{mode:'original',legacy:initial?legacyNow():'clay'};
  apply(pref);return;
 }
 const saved=volatile||prefRead(k);
 if(saved&&!same(pref,saved)){pref=saved;apply(pref)}
 else if(force){if(pref?.mode==='original')legacyApply(pref.legacy);updateButtons()}
}
function setMode(mode,legacy){
 if(!known.has(mode))return false;
 reconcile();
 const p={mode,legacy:legacyValid(legacy)?legacy:pref?.legacy||legacyNow()};
 pref=p;volatile=writeStorage(profile,JSON.stringify(p))?null:p;apply(p);if(document.body)annotate();return true;
}
function makeButtons(grid){
 for(const [mode,name,desc,c1,c2] of STYLES){
  const b=document.createElement('button');b.type='button';b.dataset.studentStylePick=mode;
  const sw=document.createElement('span');sw.className='student-style-swatch';sw.style.setProperty('--sw1',c1);sw.style.setProperty('--sw2',c2);sw.setAttribute('aria-hidden','true');
  const label=document.createElement('span');label.textContent=name;label.className='student-style-name';
  const detail=document.createElement('small');detail.textContent=desc;detail.className='student-style-desc';
  b.append(sw,label,detail);b.addEventListener('click',()=>{setMode(mode);const dock=b.closest('#student-style-dock');if(dock){dock.querySelector('.dock-panel').hidden=true;dock.querySelector('.dock-toggle').setAttribute('aria-expanded','false')}});
  grid.append(b);
 }
}
function installDock(){
 if(window!==window.top||document.getElementById('student-style-dock'))return;
 const dock=document.createElement('aside');dock.id='student-style-dock';dock.setAttribute('aria-label','換學習站風格');
 const panel=document.createElement('section');panel.className='dock-panel';panel.hidden=true;
 const head=document.createElement('strong');head.textContent='選擇我的學習站風格';
 const grid=document.createElement('div');grid.className='dock-grid';makeButtons(grid);
 const note=document.createElement('p');note.className='dock-note';note.textContent='只記在這台裝置。不同學生與訪客分開儲存；可隨時恢復原站風格。';
 panel.append(head,grid,note);
 const toggle=document.createElement('button');toggle.type='button';toggle.className='dock-toggle';toggle.setAttribute('aria-expanded','false');toggle.addEventListener('click',()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden))});
 dock.append(panel,toggle);document.body.append(dock);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){panel.hidden=true;toggle.setAttribute('aria-expanded','false')}});
}
function themeMenu(){
 const host=document.getElementById('ktCard');if(!host||host.querySelector('.student-style-menu'))return;
 const block=document.createElement('section');block.className='student-style-menu';
 const h=document.createElement('h3');h.textContent='🎨 十款學習站風格';
 const info=document.createElement('p');info.textContent='選擇一款樣式；這台裝置會記住你的選擇。下方原站六款保持原樣。';
 const grid=document.createElement('div');grid.className='student-style-grid';makeButtons(grid);block.append(h,info,grid);host.insertBefore(block,host.querySelector('.kt-grid')||null);
}
function installPal(target,idx){
 if(target.querySelector(':scope>.pv-pal'))return;
 try{const raw=studentStylePals[idx];if(!raw)return;const t=document.createElement('template');t.innerHTML=raw;const svg=t.content.firstElementChild;if(svg){svg.classList.add('pv-pal');target.prepend(svg)}}catch(e){}
}
const icons=[[/全部科目|學習島/,12],[/複習|今天完成|學習狀況/,11],[/家長/,13],[/國中英文/,8],[/英文閱讀/,9],[/國中數學/,10],[/英文|單字|句型|片語/,0],[/數學|四則|快算|乘法/,1],[/閱讀|國語|作文|成語/,2],[/歷史/,3],[/地理/,4],[/聽力/,5],[/財商|理財/,6],[/自然/,7]];
function palIndex(text){return icons.find(x=>x[0].test(text))?.[1]??12}
function annotate(){
 if(pref?.mode==='island'||pref?.mode==='ocean'||pref?.mode==='candy'){
  for(const x of document.querySelectorAll('#assist .td-r'))installPal(x,palIndex(x.querySelector('.td-n')?.textContent||x.innerText));
  for(const x of document.querySelectorAll('#home-side>.big-tile'))installPal(x,palIndex(x.querySelector('b')?.innerText||x.innerText));
  for(const x of document.querySelectorAll('#pgIcons .pgi'))installPal(x,palIndex(x.innerText));
 }
 for(const x of document.querySelectorAll('#assist .td-r'))x.classList.add('pv-task');
 themeMenu();updateButtons();
}
function start(){
 const p=location.pathname;
 document.body.dataset.studentStyleArea=p.includes('/labs/')?'labs':p.includes('/math/balance')?'balance':p.includes('/comics/')?'comics':p.includes('/game/')?'game':'site';
 route();reconcile();installDock();annotate();
 // Preserve the native six-style picker: a native choice restores its original mode
 // and is remembered for this student separately rather than overriding the new modes.
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-kt-pick]');if(b&&!b.disabled&&legacyValid(b.dataset.ktPick))setMode('original',b.dataset.ktPick)},true);
 let pending=false;const observer=new MutationObserver(records=>{if(pending||records.every(r=>r.target.closest?.('#student-style-dock')))return;pending=true;requestAnimationFrame(()=>{pending=false;reconcile();annotate()})});observer.observe(document.body,{childList:true,subtree:true});
 window.addEventListener('storage',e=>{if(e.key===null||e.key.startsWith(BASE)||e.key==='kids_member'){reconcile(true);annotate()}});
 window.addEventListener('message',e=>{if(e.origin===location.origin&&e.data?.kind==='student-style-changed'&&(e.source===window.parent||e.source===window.top)){reconcile(true);annotate()}});
 for(const name of ['pageshow','focus','kids-grade-changed'])window.addEventListener(name,()=>{reconcile(true);annotate()});
 window.addEventListener('hashchange',()=>{route();setTimeout(()=>{reconcile(true);annotate()},50)});
 // The existing auth module may change identity in the same document without a
 // custom event. This lightweight foreground-only check reads only the public ID.
 setInterval(()=>{if(document.visibilityState==='visible'){reconcile();annotate()}},1000);
 window.KidsStudentStyle=Object.freeze({get:()=>pref?.mode||'original',set:setMode});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
