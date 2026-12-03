#!/usr/bin/env node
/* chinese/jh/check.js — 國中國文內容驗證器（JH_CHINESE_SPEC §7-1、§7-2；JC-0）。
   用法：node chinese/jh/check.js                 驗 data/t/ 底下全部的篇
         node chinese/jh/check.js beiying xiaye   只驗這幾篇（內容包交件：自己那幾篇 0 錯）
         node chinese/jh/check.js --book hl7a     驗一冊（還沒有資料檔的單元只列出來，不算錯）
         node chinese/jh/check.js --against <repo 外的課本文字檔>   §7-2 #7 選用：列出本站資料跟那份文字 ≥ 8 字相同的片段（那個檔不准放進 repo）
   驗什麼：§2-2 欄位（有版權 pd:false 不准有 body／bh／帶段號的 notes）、§2-3 每個題型的自動規則、題號在 §2-1 範圍內、retired 沒被再用、
          題數照 §1-1 配置表（±0）、題目 id 全站唯一、QuizKit 規則（正解不能比干擾項長很多、不准「以上皆是」）、簡體字黑名單、異體字黑名單、
          撞文（本站自寫文字跟國語閱讀／成語／作文／別篇國文有 ≥ 12 字相同片段；公版原文 body 不算）、著作權 §7-2 #1～#5。
   程式也給 test/jh-chinese.test.js、test/jh-copyright.test.js 用：require('./check.js').checkText(t) 等。 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const DIR = __dirname, ROOT = path.resolve(DIR, '..', '..'), TDIR = path.join(DIR, 'data', 't');
const JC = require('./jh-core.js'), CAT = require('./data/catalog.js'), QK = JC.QK;

// 簡體字黑名單（只收「台灣正體不會用」的字；里、几、范、后、余、台、才、只、干、云、松、志、采、系、面、准、卷、致、术、叶、郁、涂、蜡、晒、鞋、筑、柜、据、璃、隶 這類正體也合法的字不收）
// shortcut: 約 330 字、不是完整的簡繁對照表；漏網的字靠人工校對，要更嚴再換成完整對照表
const SIMP = '这个们说为时会来对国学发经过动还没书长东车门问间进见关开头实现业点电话认让识应该样边热听觉读写飞马鸟鱼龙爱亲买卖钱银铁钟难题单从众优传伤伦体兴养军农凤刘则刚创别办务劳势华协卫厅历压厌县号叹吗吴员呜咏响垒场坏块坚坛坝坟报壮声处备复够夹夺奋奖妆妇妈娱孙宁宝审宪宫宽寻导寿将尔尘尝层岁岛峡币师帐带帮庆库废异弃张弹强归当录彻径忆忧怀态怜总恋恳恶惊惧惨惯愤戏战户扩扫扬扰抚抢护拟拥择挂挡挤挥损换捞无旧显晓晕暂机杀杂权条杨极构枪标栈栏树档桥梦检楼横欢欧歼毕气汇汉汤沟沪泪泽洁浅浆浇测济浓涛润涨渐温湾湿满滚滞滥滨潜灭灯灵灾灿炉炼烂烦烧焕爷牵犹状独狭狮猎猪献环电画畅疗疮疯痒瘫皱盖盘睁矫码砖础确碍礼祷祸离种积称稳穷窝窃竞笔笼签简粮紧纠红纤约级纪纫纬纯纱纲纳纵纷纸纹纺线练组细织终绍绑结绕绘给络绝统继绩续绳维绵综绿缓编缘缠缩缴网罗罚罢羡翘耸职联聪肃肠肤肿胀胁胆胶脉脏脑脚脱脸舰艰艺节芦苍苏茎荐荚荡药莱获莹营萧萨蓝蔼蕴虑虚虽虾蚀蚁蚂蛮蝇衅补衬袄袜袭装裤观规视览触誉计订讨训议讯记讲讳许论设访证评诉诊词译试诗诚诞询详语误请诸诺课谁调谈谊谋谓谢谣谨谱贝负贡财责贤败货质贩贪贫购贯贴贵贷贸费贺资赋赌赏赔赖赚赛赞赠赵赶趋跃践踊踪躯轨轩转轮软轰轻载较辅辆辈辉辑输辖辩辽达迁迈运远违连迟适选逊递逻遗邓邮邻郑酝酱释鉴针钉钓钢钥钩铃铅铜铭铸铺链销锁锅锋错锡锦键锻镇镜闪闭闯闲闷闸闹闻阀阁阅队阳阴阵阶际陆陈险随隐雾韩页顶项顺须顽顾顿预领颇频颗颜额风飘饥饭饮饰饱饼馆驱驳驶驻驾骂验骑骗骤鲁鲜鸡鸣鸭鸿鹅鹰麦黄齐齿龄';
// 異體字 → 正字（教育部《重編國語辭典修訂本》用正字）。歎／嘆、沈／沉、蹟／跡 兩個都是正字，不收
// shortcut: 只收常見、確定的幾十個，不是完整的異體字表；漏網的靠人工校對
const VARIANT = { 爲: '為', 僞: '偽', 着: '著', 裏: '裡', 峯: '峰', 綫: '線', 衆: '眾', 羣: '群', 廪: '廩', 秘: '祕', 濕: '溼', 艷: '豔', 瓮: '甕', 烟: '煙', 污: '汙', 迹: '跡', 鈎: '鉤', 粧: '妝', 鬪: '鬥', 啓: '啟', 册: '冊', 敍: '敘', 叙: '敘', 擧: '舉', 衞: '衛', 牀: '床', 眞: '真', 卽: '即', 旣: '既', 槪: '概', 鷄: '雞', 淸: '清', 靑: '青', 吿: '告', 敎: '教', 户: '戶', 黄: '黃', 内: '內', 説: '說', 税: '稅', 脱: '脫', 悦: '悅', 兑: '兌', 録: '錄', 温: '溫', 産: '產', 顔: '顏', 彦: '彥', 尙: '尚', 冲: '沖', 凉: '涼', 况: '況', 决: '決', 减: '減', 净: '淨', 麽: '麼' };
// 專有名詞例外：教育部《重編國語辭典修訂本》「柳公權」條、故宮典藏標題都寫〈玄秘塔碑〉（12-04 查證），不改成祕
const VARIANT_OK = ['玄秘塔'];
const RE_CJK =/[㐀-鿿豈-﫿]/g, ZY = /^[ㄅ-ㄩˊˇˋ˙ ]+$/;
const COMMON = ['id', 'title', 'author', 'era', 'life', 'wy', 'pd', 'pdWhy', 'src', 'about', 'points', 'vocab', 'guide', 'q', 'psg', 'retired', 'chk'];
const PD_ONLY = ['body', 'notes', 'bh'];
const CLASSIC = /^(先秦|春秋|戰國|秦|漢|西漢|東漢|三國|魏晉|西晉|東晉|南北朝|南朝|北朝|南朝宋|隋|唐|五代|宋|北宋|南宋|元|元末明初|明|清)$/;
const str = x => typeof x === 'string' && x.trim().length > 0;
const cjk = s => (String(s == null ? '' : s).match(RE_CJK) || []).length;
const quoted = s => (String(s == null ? '' : s).match(/「[^「」]*」/g) || []).map(x => x.slice(1, -1));

// ---------- 讀資料 ----------
function loadText(tid, file) {
  file = file || path.join(TDIR, tid + '.js');
  if (!fs.existsSync(file)) return null;
  const buf = fs.readFileSync(file), src = buf.toString('utf8'), got = [];
  const ctx = { JC: { text: o => { got.push(o); return o; } } }; ctx.window = ctx;
  vm.runInNewContext(src, ctx, { filename: file });
  const t = got[0] || null;
  if (t) Object.defineProperty(t, '_file', { value: { file, bom: buf[0] === 0xEF && buf[1] === 0xBB, head: src.slice(0, 2) === '/*', n: got.length }, enumerable: false });
  return t;
}
function allTids() { return fs.existsSync(TDIR) ? fs.readdirSync(TDIR).filter(f => /\.js$/.test(f)).map(f => f.slice(0, -3)).sort() : []; }
const unitsOf = tid => JC.units(CAT).filter(u => u.tid === tid);

// 一篇裡「本站自己寫的」文字（撞文、簡體字、著作權長度檢查用；公版原文 body 不在內）。回傳 [[欄位, 字串]]
function authored(t, withPsg) {
  const out = [], add = (k, v) => { if (typeof v === 'string') out.push([k, v]); else if (Array.isArray(v)) v.forEach((x, i) => add(k + '[' + i + ']', x)); else if (v && typeof v === 'object') Object.keys(v).forEach(kk => add(k + '.' + kk, v[kk])); };
  ['title', 'author', 'pdWhy', 'about', 'points', 'vocab', 'guide', 'bh'].forEach(k => add(k, t[k]));
  (t.notes || []).forEach((n, i) => add('notes[' + i + ']', { w: n.w, d: n.d }));
  (t.q || []).forEach(q => add('q.' + q.id, { w: q.w, s: q.s, q: q.q, o: q.o, ex: q.ex, alt: q.alt }));
  if (withPsg !== false) (t.psg || []).forEach(p => add('psg.' + p.id, { title: p.title, text: p.text }));
  return out;
}

// ---------- 一篇的格式與題目 ----------
function checkText(t, opts) {
  opts = opts || {};
  const E = [], add = m => E.push((t && t.id ? t.id : '?') + '：' + m);
  if (!t || typeof t !== 'object') return ['不是 JC.text({...}) 物件'];
  const us = unitsOf(t.id);
  if (!/^[a-z][a-z0-9-]*$/.test(t.id || '')) add('id（篇碼）要是小寫英數與 -');
  if (!us.length) { add('篇碼不在 catalog.js 任何單元裡'); return E; }
  const cfg = us[0].cfg, C = JC.CFG[cfg], S = cfg === 'S';
  if (us.some(u => u.cfg !== cfg)) add('共用這個篇碼的單元配置不一樣：' + us.map(u => u.id + '=' + u.cfg).join('、'));
  const F = t._file || {};
  if (F.bom) add('檔案有 BOM（要 UTF-8 無 BOM）');
  if (F.head === false) add('檔案開頭要先寫註解（內容包名、日期、著作權判定一行）');
  if (F.n > 1) add('一個檔只能呼叫一次 JC.text');
  Object.keys(t).forEach(k => { if (COMMON.indexOf(k) < 0 && PD_ONLY.indexOf(k) < 0) add('不認得的欄位 ' + k); });
  if (!str(t.title)) add('沒有 title');
  if (typeof t.pd !== 'boolean') add('pd 要是 true 或 false');
  if (S && t.pd) add('語文常識單元（S）是本站原創說明，pd 寫 false');
  if (!S) {
    ['author', 'era', 'life'].forEach(k => { if (!str(t[k])) add('沒有 ' + k); });
    if (t.wy !== 'wen' && t.wy !== 'bai') add("wy 要是 'wen' 或 'bai'");
  }
  if (t.pd === true && !JC.isPd(cfg)) add('配置 ' + cfg + ' 是有版權／原創，pd 不能是 true');
  if (t.pd === false && JC.isPd(cfg) && !us.some(u => u.chk)) add('配置 ' + cfg + ' 是公版全文，pd 要是 true（還沒核對完就在 catalog 標待核對）');
  // 公版：body、notes、bh
  const body = Array.isArray(t.body) ? t.body : null;
  if (t.pd === true) {
    if (!body || !body.length || !body.every(str)) add('pd:true 要有 body（一段一個字串）');
    (t.notes || []).forEach((n, i) => { if (!str(n.w) || !str(n.d)) add('notes[' + i + '] 要有 w、d'); if (n.p != null && !(Number.isInteger(n.p) && body && n.p >= 1 && n.p <= body.length)) add('notes[' + i + '] 段號 p 超出 body'); if (n.zy != null && !ZY.test(n.zy)) add('notes[' + i + '] zy 只能有注音符號'); });
    if (t.bh != null) { if (t.wy !== 'wen') add('bh（白話翻譯）只有文言 wy:wen 才有'); else if (!Array.isArray(t.bh) || !body || t.bh.length !== body.length) add('bh 段數要跟 body 一樣'); }
    else if (t.wy === 'wen') add('文言要有 bh（自寫白話翻譯，段落跟 body 對齊）');
  }
  // 字詞表
  const V = Array.isArray(t.vocab) ? t.vocab : [];
  if (!S && !V.length) add('要有 vocab（字詞表）');
  if (V.length > 12) add('vocab 最多 12 個');
  V.forEach((v, i) => {
    if (!str(v.w) || !str(v.d)) add('vocab[' + i + '] 要有 w、d');
    if (v.zy != null && !ZY.test(v.zy)) add('vocab[' + i + '] zy 只能有注音符號');
    if (v.bad != null && (!/^[㐀-鿿]$/.test(v.bad) || String(v.w).indexOf(v.bad) >= 0)) add('vocab[' + i + '] bad 要是一個不在詞裡的中文字');
    if (v.badAt != null && !(Number.isInteger(v.badAt) && v.badAt >= 1 && v.badAt <= String(v.w).length)) add('vocab[' + i + '] badAt 要是詞裡第幾個字');
    if (t.pd === false) Object.keys(v).forEach(k => { if (typeof v[k] === 'string' && v[k].length > 40) add('vocab[' + i + '].' + k + ' 有版權課文的字詞表每欄 ≤ 40 字'); });
  });
  const dict = {}; V.concat(t.notes || []).forEach(v => { if (v && v.w) (dict[v.w] = dict[v.w] || []).push(v); });
  // 寫作引導
  const G = t.guide;
  if (!S) { if (!G || !['tips', 'structure', 'prompts', 'check'].every(k => Array.isArray(G[k]) && G[k].length && G[k].every(str))) add('guide 要有 tips、structure、prompts、check 四個字串陣列'); }
  // 短文
  const P = Array.isArray(t.psg) ? t.psg : [], pIds = {};
  P.forEach((p, i) => {
    if (!/^P\d$/.test(p.id || '') || pIds[p.id]) add('psg[' + i + '] id 要是 P1、P2…且不重複'); pIds[p.id] = 0;
    if (!str(p.text)) add('psg[' + i + '] 沒有 text');
    if (p.orig === true) { const n = cjk(p.text); if (n < 150 || n > 400) add('psg ' + p.id + ' 原創短文要 150～400 字，現在 ' + n); }
    else if (!str(p.src)) add('psg ' + p.id + ' 不是原創（orig:true）就要寫 src（公版出處）');
    if (t.pd === false && p.orig !== true) add('有版權課文的短文一律原創（orig:true）');
  });
  // 題目
  const Q = Array.isArray(t.q) ? t.q : [], ret = Array.isArray(t.retired) ? t.retired : [], seen = {}, cnt = {};
  if (!Array.isArray(t.q)) add('沒有 q');
  Q.forEach((q, i) => {
    const w = 'q[' + i + '] ' + (q && q.id || '') + ' ', m = /^([yxcrmkds])(\d{1,2})$/.exec(q && q.id || '');
    if (!m) { add(w + 'id 要是 題型碼＋n（y x c r m k d s；p t o 是貼上後本機產生，不寫在資料檔）'); return; }
    const c = m[1];
    if (JC.slot(q.id) < 0) add(w + '題號超出 §2-1 範圍（' + c + ' 最多到 ' + JC.RANGE[c][0] + '）');
    if (seen[q.id]) add(w + 'id 重複'); seen[q.id] = 1;
    if (ret.indexOf(q.id) >= 0) add(w + '已經在 retired（停用的題號不准再用）');
    if ((c === 's') !== S) add(w + (S ? '語文常識單元只能用 s 題' : 's 題只能在語文常識單元'));
    if (!C || !C[c]) add(w + '配置 ' + cfg + ' 沒有 ' + JC.NAME[c] + ' 題');
    cnt[c] = (cnt[c] || 0) + 1;
    if (!Array.isArray(q.o) || q.o.length !== 4 || !q.o.every(str)) { add(w + 'o 要 4 個選項'); return; }
    if (new Set(q.o.map(x => x.trim())).size !== 4) add(w + '選項重複');
    if (!(Number.isInteger(q.a) && q.a >= 0 && q.a <= 3)) add(w + 'a 要是 0～3（正解在 o 的位置）');
    if (!str(q.ex)) add(w + '沒有解析 ex');
    QK.validate(JC.toMc(q, t)).forEach(x => add(w + x));
    if (c === 'y') {
      if (!q.o.every(x => ZY.test(x))) add(w + '字音選項只能有注音符號與聲調');
      if (!dict[q.w]) add(w + '「' + q.w + '」不在本篇 vocab 或 notes');
      if (!(Number.isInteger(q.at) && q.at >= 1 && q.at <= String(q.w || '').length)) add(w + 'at 要是詞裡第幾個字');
    }
    if (c === 'x') {
      const k = String(q.s || '').split('＿').length - 1;
      if (k !== 1) add(w + '例句要剛好一個「＿」');
      if (!q.o.every(x => /^[㐀-鿿豈-﫿]$/.test(x))) add(w + '字形選項各一個中文字');
      else if (k === 1 && Number.isInteger(q.a)) {
        const i0 = q.s.indexOf('＿'), f = q.s.replace('＿', q.o[q.a]);
        if (!V.some(v => { for (let j = 0; j < v.w.length; j++) if (f.substr(i0 - j, v.w.length) === v.w) return true; return false; })) add(w + '正解填回去後的詞不在 vocab 裡');
      }
    }
    if (c === 'c') {
      if (!str(q.w) || String(q.s || '').indexOf('「' + q.w + '」') < 0) add(w + '詞義題要有 w，例句 s 裡要把詞加「」');
      if (q.o.some(x => x.length > 20)) add(w + '詞義選項各 ≤ 20 字');
      const ds = (dict[q.w] || []).reduce((a, v) => a.concat(v.d || [], v.alt || []), []).concat(q.alt || []), n = x => String(x).replace(/\s/g, '');
      if (Number.isInteger(q.a) && !ds.some(d => n(d) === n(q.o[q.a]))) add(w + '正解要跟 vocab／notes 的 d 一樣（或寫在 alt）');
    }
    if (c === 'r' && !q.o.every(x => JC.RHET.indexOf(x) >= 0)) add(w + '修辭選項只能用：' + JC.RHET.join('、'));
    if (c === 'm') {
      if (t.pd === true) { if (!(Number.isInteger(q.ref) && body && q.ref >= 1 && q.ref <= body.length)) add(w + 'ref（段號）要在 body 段數內'); }
      else {
        if (q.ref != null) add(w + '有版權課文的文意題不准有 ref');
        if (String(q.q || '').length > 40) add(w + '有版權課文的文意題題幹 ≤ 40 字');
      }
    }
    if (c === 'k') {
      const lf = /(\d{4})\D+(\d{4})/.exec(String(t.life || ''));
      if (lf) (String(q.o[q.a] || '') + String(q.ex || '')).replace(/(\d{4})/g, (_, y) => { if (+y < +lf[1] || +y > +lf[2]) add(w + '年代 ' + y + ' 不在作者生卒年 ' + t.life + ' 之間（跟 life 對不上）'); });
    }
    if (c === 'd') {
      if (!pIds.hasOwnProperty(q.psg)) add(w + 'psg 要指到本篇 psg 的 id'); else pIds[q.psg]++;
      if (!str(q.q)) add(w + '沒有題幹 q');
    }
    if ((c === 'k' || c === 's' || c === 'm') && !str(q.q)) add(w + '沒有題幹 q');
    if (c === 's' && /課本第\s*\S+\s*頁/.test(q.q || '')) add(w + '題幹不准寫「課本第 N 頁」');
  });
  Object.keys(pIds).forEach(k => { if (pIds[k] !== 4) add('psg ' + k + ' 要剛好 4 題，現在 ' + pIds[k]); });
  ret.forEach(r => { if (JC.slot(r) < 0) add('retired 裡的 ' + r + ' 不是合法題號'); });
  if (C) Object.keys(JC.RANGE).forEach(c => { const want = C[c] || 0, got = cnt[c] || 0; if (/[pto]/.test(c)) return; if (want !== got) add(JC.NAME[c] + ' ' + c + ' 要 ' + want + ' 題（§1-1 配置 ' + cfg + '），現在 ' + got); });
  // 簡體字（公版原文以外）
  authored(t).forEach(([k, s]) => { const b = [...s].filter(ch => SIMP.indexOf(ch) >= 0); if (b.length) add(k + ' 有簡體字：' + [...new Set(b)].join('')); });
  // 異體字（公版原文 body 也驗；字形題 x 的選項與解析、vocab.bad 是故意放的形近干擾字，不驗。資料檔的註解本來就不會被讀進來）
  authored(t).concat((body || []).map((s, i) => ['body[' + i + ']', s])).forEach(([k, s]) => {
    if (/^q\.x\d+\.(o\[\d+\]|ex)$/.test(k) || /^vocab\[\d+\]\.bad$/.test(k)) return;
    const b = [...new Set([...VARIANT_OK.reduce((x, w) => x.split(w).join(''), s)].filter(ch => VARIANT[ch]))];
    if (b.length) add(k + ' 有異體字：' + b.map(ch => ch + '→' + VARIANT[ch]).join('、'));
  });
  copyright(t, us, opts.year).forEach(x => E.push(x));
  return E;
}

// ---------- 著作權 §7-2 #1～#5 ----------
function copyright(t, us, year) {
  const E = [], add = m => E.push(t.id + '：【著作權】' + m), cfg = us && us[0] && us[0].cfg;
  year = year || new Date().getFullYear();
  if (t.pd === false) {
    if (t.body != null) add('pd:false 不准有 body（有版權全文不進 repo）');
    if (t.bh != null) add('pd:false 不准有 bh');
    if ((t.notes || []).length) add('pd:false 不准有 notes（段落注釋）；字詞放 vocab');
    if (cfg !== 'S') {
      let tot = 0;
      authored(t, false).forEach(([k, s]) => { const n = cjk(s); tot += n; if (n > 80) add(k + ' 有 ' + n + ' 個中文字（有版權課文的檔，原創短文以外每個字串 ≤ 80 字）'); });
      if (tot > 3000) add('原創短文以外的中文字合計 ' + tot + '（≤ 3,000）');
      const ws = (t.vocab || []).map(v => v.w);
      authored(t, false).forEach(([k, s]) => quoted(s).forEach(x => { if (cjk(x) > 6 && ws.indexOf(x) < 0) add(k + ' 的「' + x + '」超過 6 字（不准用引號引原文句子）'); }));
    }
  }
  if (t.pd === true) {
    if (!str(t.pdWhy) || !str(t.src)) add('pd:true 要寫 pdWhy（公版理由）和 src（原典出處）');
    if (!CLASSIC.test(String(t.era || ''))) {
      const d = JC.death(t.life);
      if (d == null) add('現代作者 life 要寫卒年（例 1898–1948）；查不到卒年就當作有版權（pd:false）');
      else if (d > year - 51) add('作者卒年 ' + d + '，' + year + ' 年還沒屆滿（卒年要 ≤ ' + (year - 51) + '）');
    }
  }
  if ((us || []).some(u => u.chk) && t.pd !== false) add('catalog 標「待核對」的單元，資料檔一定要 pd:false');
  return E;
}

// §7-2 #6：chinese/jh 底下不准有 .txt／.docx／.pdf；test/fixtures 不准有中文超過 200 字的國文相關檔
function fileScan() {
  const E = [], walk = (d, f) => fs.existsSync(d) && fs.readdirSync(d, { withFileTypes: true }).forEach(e => { const p = path.join(d, e.name); e.isDirectory() ? walk(p, f) : f(p); });
  walk(DIR, p => { if (/\.(txt|docx?|pdf|rtf|pages)$/i.test(p)) E.push('【著作權】chinese/jh 底下不准放文字檔：' + path.relative(ROOT, p)); });
  walk(path.join(ROOT, 'test', 'fixtures'), p => {
    if (!/\.(js|json|txt|html|md)$/i.test(p)) return;
    const s = fs.readFileSync(p, 'utf8');
    if ((/jh|jc|chinese|zh/i.test(path.basename(p)) || /JC\.text|jc:/.test(s)) && cjk(s) > 200) E.push('【著作權】test/fixtures 的國文相關檔中文超過 200 字：' + path.relative(ROOT, p));
  });
  return E;
}

// ---------- 撞文：本站自寫文字跟其他中文資料 ≥ 12 字相同（公版原文 body 不算） ----------
const N_HIT = 12;
function runs(s) { return String(s).match(/[㐀-鿿豈-﫿]+/g) || []; }
function collide(texts) {
  const own = new Map(), E = [];   // 12 字片段 → [篇碼, 欄位]
  texts.forEach(t => authored(t).forEach(([k, s]) => runs(s).forEach(r => { for (let i = 0; i + N_HIT <= r.length; i++) { const g = r.substr(i, N_HIT); if (!own.has(g)) own.set(g, [t.id, k]); } })));
  if (!own.size) return E;
  const hit = (src, label, skip) => runs(src).forEach(r => { for (let i = 0; i + N_HIT <= r.length; i++) { const g = r.substr(i, N_HIT), o = own.get(g); if (o && o[0] !== skip) { E.push(o[0] + '：【撞文】' + o[1] + '「' + g + '」跟 ' + label + ' 一樣（≥ 12 字）'); own.delete(g); } } });
  const files = [], walk = d => fs.existsSync(d) && fs.readdirSync(d, { withFileTypes: true }).forEach(e => { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.js$/.test(e.name)) files.push(p); });
  [['chinese', 'data'], ['chinese', 'idioms', 'data'], ['chinese', 'writing', 'lessons'], ['chinese', 'writing', 'topics'], ['chinese', 'writing', 'data']].forEach(d => walk(path.join(ROOT, ...d)));
  files.forEach(f => hit(fs.readFileSync(f, 'utf8'), path.relative(ROOT, f).split(path.sep).join('/')));
  // 別篇國文（全部篇，不只這次驗的）：每篇的自寫文字跟別篇比
  allTids().forEach(tid => { let o; try { o = loadText(tid); } catch (e) { return; } if (o) authored(o).forEach(([k, s]) => hit(s, '國文 ' + tid + ' 的 ' + k, tid)); });
  return E;
}

// §7-2 #7：跟 repo 外的課本文字比對（≥ 8 字相同就列出）
function against(file, texts) {
  const abs = path.resolve(file);
  if (abs.toLowerCase().startsWith(ROOT.toLowerCase() + path.sep)) return ['--against 的檔不准放在 repo 裡：' + abs];
  const src = new Set(); runs(fs.readFileSync(abs, 'utf8')).forEach(r => { for (let i = 0; i + 8 <= r.length; i++) src.add(r.substr(i, 8)); });
  const E = [];
  texts.forEach(t => authored(t).forEach(([k, s]) => runs(s).forEach(r => { for (let i = 0; i + 8 <= r.length; i++) if (src.has(r.substr(i, 8))) { E.push(t.id + '：' + k + ' 跟課本有相同片段「' + r.substr(i, 8) + '」'); break; } })));
  return E;
}

// 題目 id 全站唯一（jc:<單元>:<碼>）
function allIds(texts) {
  const ids = [], E = [], seen = {};
  texts.forEach(t => unitsOf(t.id).forEach(u => JC.bank(t).forEach(q => ids.push(JC.qid(u.id, q.id)))));
  ids.forEach(id => { if (!JC.QID_RE.test(id)) E.push('題目 id 不合規則：' + id); if (seen[id]) E.push('題目 id 重複：' + id); seen[id] = 1; });
  return { ids, E };
}

function run(argv) {
  const out = [], args = argv.slice(), ai = args.indexOf('--against'), bi = args.indexOf('--book');
  const ag = ai >= 0 ? args.splice(ai, 2)[1] : null, bk = bi >= 0 ? args.splice(bi, 2)[1] : null;
  let tids = args.length ? args : allTids();
  if (bk) {
    const b = CAT.books.filter(x => x.key === bk)[0]; if (!b) return { errors: ['沒有這一冊：' + bk], notes: [] };
    const want = b.units.map(u => u[2]); tids = want.filter(t => fs.existsSync(path.join(TDIR, t + '.js')));
    want.filter(t => tids.indexOf(t) < 0).forEach(t => out.push('（還沒有資料檔）' + t));
  }
  const E = [], texts = [];
  tids.forEach(tid => { let t; try { t = loadText(tid); } catch (e) { E.push(tid + '：檔案執行失敗 ' + e.message); return; } if (!t) { E.push(tid + '：找不到 chinese/jh/data/t/' + tid + '.js'); return; } if (t.id !== tid) E.push(tid + '：檔名跟 id（' + t.id + '）不一樣'); texts.push(t); E.push.apply(E, checkText(t)); });
  E.push(...allIds(texts).E, ...collide(texts), ...fileScan());
  if (ag) E.push(...against(ag, texts));
  return { errors: E, notes: out, texts };
}

if (require.main === module) {
  const r = run(process.argv.slice(2));
  r.notes.forEach(x => console.log(x));
  if (r.errors.length) { r.errors.forEach(x => console.log('✗ ' + x)); console.log('共 ' + r.errors.length + ' 個錯誤'); process.exit(1); }
  console.log('✓ 全部通過（' + r.texts.map(t => t.id).join('、') + '）');
}
module.exports = { SIMP, VARIANT, loadText, allTids, authored, checkText, copyright, fileScan, collide, against, allIds, run, unitsOf };
