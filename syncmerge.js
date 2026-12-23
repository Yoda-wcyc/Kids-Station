/* syncmerge.js — 裝置同步的合併規則（純函式，不碰 DOM／網路以外的東西；瀏覽器與 Node 共用）
   2026-12-23 開國中分區 jma（國二起數學的完成、次數、錯題；主文件格式、上限都沒動，見 JH_PARTS）：凍結的前一版＝test/fixtures/syncmerge-old-1223.js，測試 test/sync-jma.test.js。
   2026-12-11a 卡關偵測跨裝置（不升版、上限都沒動）：多一個欄位 du:{YYMMDD:位元圖}＝最近 14 天每天練了哪些地理單元的哪一組／哪一話漫畫／哪個財商單元（格式見 DU_TOK 那段）；
    錯題（mk、英文 mistakes）還在錯題本的那筆可多帶 b＝畢業後又回錯題本那一刻的 w（「錯 3 次」只算 w − b）。舊版（12-10f 以前）丟掉 du、b，新版下次同步補回；凍結版＝test/fixtures/syncmerge-old-1210f.js，測試 test/sync-du.test.js。
   2026-12-03 國中分區（JH_CHINESE_SPEC §4；主文件格式、上限都沒動）：國中科目的項目另存 kids-sync/v1/<碼>.<part>.json（JH_PARTS／normPart／stripJH／splitJH／joinJH／syncPart，在檔尾 normCode 前）。
    開 jzh（國文：kids_jh_zh 經國文 codec JC＋jc: 錯題）、jen（國一、國二英文 done.tb＋國二題目的 ke 經 EN；rev 2 起＋國一、國二新文法字根 ke 在 d.xa／xl）、jso（社會：kids_jh_so 經 SO＋s7: 錯題）、jsc（自然：kids_jh_sc 經 SC＋g7a3|… 錯題）；
    主文件只拿掉分區裡真的有的項目（2026-12-23 起，見 JH_PARTS 後面那段；之前是「成功寫過一次就整科拿掉」）。測試 test/sync-parts.test.js。雙向測試 test/sync-jh.test.js、預算見 smoke；凍結的加分區前版本＝test/fixtures/syncmerge-old-1203.js、只有 jzh／jen tb 那版＝syncmerge-old-1203b.js。
   2026-11-26 非英文欄位上傳時壓縮（跟 ke 同一套作法；不升版、上限都沒動）：
    pk:{bl:{單元:'…'}, mm:{單元:'…'}, eq:'…', sc:'…', mg:'…', geo:'…', o:舊版最後出現的時間}   ← 只在 PUT 出去的文件裡（packDoc）；normalize 解開併回 mmBlanks／mm／eq／scratch／done.mg／done.geo，程式裡、本機照舊是完整物件。
    - bl：每單元 'sess|w|a'（數字 36 進位）；w、a＝'詞=紀錄;…'，a 的 key 前綴共用（第一個字＝跟上一個 key 一樣的前幾個字）；紀錄 'ok,wrong,st,' → (ok×100＋wrong)×3＋st，旗標 'm<n>,' → '+n'。
    - mm：每單元 'unlocked|關分數,…|關時間,…|lastPassAt|reviewStep'（關＝1～9 一個字＋36 進位）。eq：'at|<own 0/1><t>~題目;…|<時間>~題目;…'。
    - sc（scratch）、mg、geo：'key=值;…'（key 前綴共用；scratch 的時間是毫秒 36 進位，只收還原後一模一樣的標準 ISO）。
    - 寫不進去的照原寫法留在原欄位：key 有分隔字元（bl：= ; |，其他：= ;）、數字不是非負整數（mmBlanks／mm 整個單元、eq 整份）、scratch 不是標準 ISO（那一筆）。
    - 舊版（11-26 以前，看不懂 pk）裝置：丟掉 pk，PUT 回去只剩原欄位 → 新版看到「沒有 pk、原欄位有東西」＝舊版寫過 → pk.o＝那時候；
      之後 14 天（KE_OLD_MS）內原寫法也整份寫一份（整份放得進 MAX_BYTES 才寫）→ 舊版那台看得到全部；14 天沒再看到舊版就只寫壓縮的。不能在原欄位直接改格式（舊版 1121 會整個單元丟掉）。
      雙向測試見 test/sync-pk.test.js；最壞大小見 smoke（量上傳的樣子）。
   2026-11-26 mmBlanks 瘦身（不升版、上限都沒動）：q（練習題答對過）、lastShown（詞上次出現在第幾次練習）不同步，只留在本機。
    - 紀錄寫成 "ok,wrong,streak," ／ "m<次數>,"（尾巴逗號留著＝舊版 normRec 認得的段數，舊版 1121、11-26 前的線上版都照收、一筆不掉）。
    - 本機的 q、lastShown 由 expandBl 留著（別台答得多、換成文件那筆時 lastShown 也照本機的）；舊版裝置寫進文件的 q、lastShown 收到就丟。
    - 取捨：sess 照舊同步取大，換台後那台沒出過的 core 詞會被「前兩次沒出現就一定出」補出來＝換台可能重複出剛在別台練過的詞（各台一次，出過就記在本機）；
      練習題換台時抽題先後可能不同。都只影響出題順序，不影響進度、完成判定（completion 不讀 q／lastShown）。
   2026-11-23 英文 agg／learned 上傳時壓縮（不升版、上限都沒動；以前這兩個欄位跟著學過的題數一直長，約 2,560 字就會 413）：
    ke:{a:'<LZW>', l:'<LZW>', o:舊版最後出現的時間}   ← 只在 PUT 出去的文件裡（packDoc）；normalize 解開併回 agg／learned，程式裡、本機照舊是完整物件。
    - a：每題只留「答對過幾次（封頂 2）」三種狀態（答過沒對／1 次／2 次以上）——學過 2 次就不算、解鎖、課本「有沒有練過」都只看這個；
      答題次數 n、確切的 k、fc 時間只留在本機 ke_agg（家長頁各主題正確率＝那台自己的數字＋同步來的封頂值）。合併＝每題取大，跟以前一樣。
    - l：學會 at／取消 removedAt 留到毫秒（新的勝、墓碑照舊）＋分數。還原後跟原本不一樣的（非標準時間、多的欄位）照舊放在 learned 物件。
    - 英文錯題墓碑：最多留 300 筆最新的（比照 mk；以前沒有上限）。
    - 舊版（2026-11-21 線上版，凍結在 test/fixtures/syncmerge-old-1121.js）讀到：丟掉 ke，PUT 回去少了 ke → 新版下次同步從本機補回。
      新版看到舊版寫過的文件（有 agg／learned、沒有 ke）→ ke.o＝那時候；之後 14 天內舊寫法的 agg／learned 也整份寫一份（放得進 MAX_BYTES 才寫），
      舊版那台看得到全部、也不會因為「本機有、文件沒有」每次都重傳、跟新版來回蓋；放不下時舊版那台只看得到自己的。
      雙向測試見 test/sync-ke.test.js；最壞大小見 smoke。
   2026-11-21 裝置時鐘不一致（文件格式、合併規則、上限都沒動）：合併時用「裝置自己的時間」比新舊的欄位，寫入端改用 stamp(上一次的時間, 現在)
    ＝比同一筆上一次的時間至少晚 1 毫秒（prev 超過現在＋1 天就不跟）。時鐘快的那台寫過、慢的那台同步看過之後再改 → 慢的那台一定勝。
    用到的地方：取消學會／重新學會、英文錯題（app.js）、天平新增／刪除／換順序（eqFromLocal）、課本考試最近一次（completion.js）、
    心智圖最後過關＋複習進度、單元測驗最近一次（mindmap.js）；各科錯題庫 kids-mistakes.js 本來就這樣寫（u＋1）。盤點與測試見 test/sync-clock.test.js。
   2026-11-17 瘦身（不升版、上限都沒動；舊版↔新版雙向合併見 test/sync-compat.test.js，舊版＝test/fixtures/syncmerge-old-v9.js）：
    - mmBlanks.a（背架構節點）的 key 省掉單元名：'u1-l1-c' → '-l1-c'（normA／expandBl）。舊版把它當成不認得的節點照樣留著、不會刪；新版兩種都吃。
    - eq.del（天平刪除墓碑）留最新 50 筆（原 100）。舊版留 100 筆也不衝突。
    最壞情況（smoke，dd 用上限算）127,544 → 124,016 B（上限 MAX_BYTES/4＝128,000 B，沒放寬）。
   文件格式 v9（2026-11-02 起；v8 欄位完全不變，只多一個 dd 欄位，舊文件少了它就當空的）：
    dd:{'<裝置id>':'261103e30,5m18,3;261104c5'}   ← kids_daily（每日學習統計；畫面在 kids-daily.js）。每台裝置一個字串，分號隔開每一天：YYMMDD（台北）＋科目代碼＋題數,答錯數（答錯 0 不寫）
    - G-counter：每台裝置只加自己的計數；合併時同一台、同一天、同一科的題數、答錯數各取大；顯示時才加總各裝置（ddSum）→ 重複同步不會重複算，交換、結合、冪等。
    - 只留最近 90 天（用現在時間砍，未來日期不砍：時鐘錯的裝置頂多多留幾筆，顯示端會略過）。
    - 大小：整個 dd 最多 DD_MAX 位元組，超過從最舊的一天開始丟（從新到舊累計，只看「比它新的天」，所以合併順序不影響結果）。iPad 天天 4～5 科＋電腦偶爾用，90 天都放得下（數字見 test/daily-stats.test.js）；只有每天好幾台各做很多科才會提早丟舊的。
    - 舊版（v8）裝置的 normalize 會丟掉 dd，PUT 回去少了它 → 新版下次同步從本機補回（跟 v4→v5 的 done 一樣，不會掉資料）。
    - 2026-11-09 加的代碼（不升版；舊版裝置照樣合併、顯示時略過）：j 句型、p 片語（英文小分類，同一題也記在 e）、u 乘法快算（11/30 以前兩位×兩位以上、12/01 起三位×二位）、f 異分母加減（同一題也記在 m）——都只記題數；
      v 歷史漫畫看完一話、w 地理做完一組／一次測驗。
    dg:{'261103':'60,30,1,0'}   ← kids_daily_goal（每日進度清單的目標，2026-11-03 加，跟 fr 一樣不升版）：生效日 → 英文,數學,閱讀,修改序號。同一天的目標序號大的勝；只留最新 DG_KEEP 筆。
      2026-11-09 起多 6 欄 → 英文,數學,閱讀,修改序號,句型,片語,乘法,異分母,歷史,地理（舊 4 欄照收）。舊版裝置看不懂 10 欄會丟掉、新版下次同步從本機補回。
      2026-11-24 起多第 11 欄「單字」（0～99，不升版；4、10 欄照收）。舊版裝置看不懂 11 欄會丟掉、新版下次同步從本機補回（同上）。dd 多代碼 d＝英文單字題（同一題也記在 e，只記題數）。
      2026-11-26 起多第 12 欄「英文閱讀」（0～9 篇，0＝不列；不升版；4、10、11 欄照收、沒有這欄＝1 篇）。舊版裝置看不懂 12 欄會丟掉、新版下次同步從本機補回（同上）。
   文件格式 v8（2026-11-02 起；只改 mmBlanks，其他欄位跟 v7 完全一樣）——大小改由「真的答過的詞」決定、每筆有上限，不再跟著題庫長：
    - 只同步答過的詞／節點（ok+wrong＞0）；只抽出來、還沒作答的（commitSession 只記 lastShown）留在本機不上傳。
      'rel:' 開頭的背架構紀錄（關係詞 2026-10-11 起不挖空、不會再有新作答）不同步。
    - 計數封頂：ok、wrong 各最多 BL_CAP（99）、streak 最多 3（引擎只看 ≥3）。完整紀錄 "ok,wrong,streak,lastShown"（last 由 streak 推：＞0＝答對）。
    - 已熟練（last＝ok 且 streak≥3，引擎 ×0.25 降權的那種）只留旗標 "m<答題次數>,<lastShown>"，例 "m12,40"：
      答題次數留著給合併比「誰答得多」。（lastShown 當初為了 core 保證留著；2026-11-26 起不同步、寫成 "m12,"，取捨見檔頭）
    - q（練習題答對過的題目雜湊）從 {雜湊:1} 改成排序過、空格分隔的字串 "h1 h2 h3"。（2026-11-26 起不同步，見檔頭）
    - 升級：normRec 舊物件、v7 字串都吃，一律輸出 v8；新舊格式混著合併結果一樣（smoke 有測）。
    - 本機照舊存完整物件：sync.js writeLocal 用 expandBl(文件, 本機)——同步結果跟本機那筆壓縮後一樣就留本機原本的（不會被封頂、
      旗標蓋掉），本機有、文件沒有的（沒作答的）也留著。只有別台答得比較多的詞才換成文件裡的（可能是封頂／旗標還原的）。
    - 舊版（v7）裝置讀 v8：紀錄、旗標、q 字串都看不懂會丟掉，PUT 回去少了它們 → 新版下次同步從本機補回（跟 v6→v7 一樣，不會掉資料；?v= 換網址後重開頁就是新版）。
    - 最壞情況（每個詞、節點都答過、計數封頂，練習題全答對）見 smoke：現有單元＋六下 9 單元（照六上詞數估）都要 ≤ MAX_BYTES/4。
   文件格式 v7（2026-11-02 起；只改 mmBlanks 的寫法，其他欄位跟 v6 完全一樣）：
    mmBlanks 每個詞／節點的紀錄從物件壓成一個字串 "ok,wrong,streak,last,lastShown"（last＝o／w／空、lastShown 沒有＝空），
    例 {ok:4,wrong:1,streak:2,last:'ok',lastShown:5} → "4,1,2,o,5"。五下上線後塞滿（每個詞答 999 次）從約 156KB 降到約 80KB。
   - 升級：normRec 物件、字串都吃，一律輸出字串 → v6 文件、本機舊紀錄讀進來就是 v7；新舊格式混著合併結果一樣（smoke 有測）。
   - 本機 kids_mm_blanks 照舊是物件（blanks.js、completion、小助理直接讀）：sync.js writeLocal 用 expandBl 還原。
   - 舊版（v6）裝置讀到字串會丟掉那些詞的紀錄、PUT 回去只剩它自己的 → 新版下次同步從本機補回（跟 v4→v5 的 done 一樣，不會掉資料）。
   文件格式 v6（2026-10-21 起；v5 欄位完全不變，只在 done 裡多 mp、mx 兩節，舊文件少了它們就當空的）：
    done.mp:{circle,both,fill,lcm,word,lit:最佳 %, test:考試最高分, p1,p2:練習卷第一回／第二回最高分}   ← 數學〈倍數與公倍數〉各題型練習一輪最佳 %＋考試最高分（p1、p2 2026-10-21 加；舊版裝置會丟掉、新版下次同步從本機補回）
    done.mx:{nn,d21,d22t,d22,d31:{acc:最佳 %, sp:最快平均秒數×10, ok:第一次達標的時間}}   ← 數學〈乘法快算〉挑戰（一輪 ≥90% 且平均每題 ≤ 門檻秒數＝ok：二位×二位 20 秒、其他 10 秒；判定在 completion.js）
    done.fr:{basic,bench,lcd,red,mix:最佳 %, test:考試最高分}   ← 數學〈分數比較大小〉各題型練習一輪最佳 %＋考試最高分（2026-10-27 加，跟 p1／p2 一樣不升版：舊版裝置會丟掉、新版下次同步從本機補回）
    done.zh:{'<篇id>':第一次完成的時間}   ← 國語〈閱讀素養〉完成的篇（2026-11-01 加，跟 fr 一樣不升版；聯集，留最早的時間；判定在 completion.js zh:L1～L4）
    done.cy:{'<成語／篇／單元測驗 id>':第一次完成的時間}   ← 國語〈成語故事〉完成的成語 cy001～cy100、素養閱讀 cyr01～cyr10、單元測驗 cyu01～cyu10、總測驗 cyall（2026-11-01 加，同 zh）；2026-12-03 第二批 cy101～300、cyr／cyu 11～30 只留本機（docDone／zhDoneBack）
    done.mg:{'g5b1q':%, 'g5b1t':分, 'g5bR':分}   ← 數學五下～六下（math/grade.html，2026-11-06 加，跟 fr 一樣不升版）：單元練習一輪最佳 %、單元測驗最高分、整冊總複習最高分；各項取大；2026-12-03 國一 g7a／g7b 起同一套（MG_RE g[5-9]，舊版裝置會丟掉、新版下次同步從本機補回）
    done.geo:{'m1p1':%, 'm1t':分}   ← 🌍 地理（geo/unit.html，2026-11-08 加，跟 mg 一樣不升版）：練習各組（p1～p3）最佳 %、單元測驗最高分；各項取大；'w1o'～'w7o'＝世界篇開場漫畫看完（100，2026-11-08 加）
    mk.chinese                              ← 國語錯題庫（2026-11-01 加；舊版裝置的 normMk 會丟掉、新版下次同步從本機補回）
    mk.geo                                  ← 地理錯題庫（2026-11-09 加，同 chinese 不升版；p 只有 {ty, s}）
    mk.<科>.<id>.due                         ← 🔁 隔天複習（社會／自然）下次到期的日子（台北時間第幾天；2026-11-01 加，不升版：舊版裝置會丟掉 → 那題當今天到期；一樣新時 墓碑 ＞ 有 due ＞ 沒 due）
   - mp、fr：各項取大。mx：acc 取大、sp 取小、ok 取最早（聯集）。舊版（v5）裝置的 normDone 會丟掉 mp／mx → 新版下次同步從本機補回來（跟 v4→v5 的 done 一樣）。
   文件格式 v5（2026-10-20 起；v4 欄位完全不變，只多一個 done 欄位，舊文件少了它就當空的）：
    done:{tb:{'<課本單元>':{best,last,at}}, mm:{'<科>:<單元>':{cz,qz}}, bal:{b1…b8:ms}, sd:{l20,l100,l3d,tri:%}, gw:{basic,adv:%}, ai:{'<頁>':ms}}
                                                                                          ← kids_done（單元完成用的補存紀錄；判定在 completion.js）
   - done：英文課本考試 best 取大、last 跟著 at 較新的那次（一樣新取大的）；心智圖考考自己 cz／練習題 qz、短除法 sd、應用題 gw 的最佳 % 取大；
     天平內建題算對過 bal、AI 玩完 ai：聯集，留最早的時間。舊版（v4）裝置 PUT 回去的文件少了 done → 新版下次同步從本機補回來。
   文件格式 v4（2026-10-11 起；v3 欄位完全不變，只多一個 mk 欄位，舊文件少了它就當空的）：
    mk:{'<科>':{題目id:{c,w,t,u,p}|{d:1,w,t,u}}}   ← kids_mistakes（社會／自然／數學／AI 錯題庫；科＝social、science、math、ai）
   - mk：每科依題目 id 聯集；同一題 u（更新時間）最新的勝——畢業（移出錯題庫）用 d:1 墓碑，別台舊的那份不會把它救回來；
     答錯次數 w 取兩邊較大；墓碑每科最多留 300 筆（最新的）。英文錯題（mistakes）照舊。
   文件格式 v3（2026-10-09 起；v2 欄位完全不變，只多下面五個欄位，舊文件少了它們就當空的）：
   {v:3, cut, log:[{r,t,id,m,k,y,ok,a}], agg:{qid:{fc,n,k}}, learned:{id:{at,score}|{removedAt}}, mistakes:{qid:{c,w,t,u,d?}},
    mm:{'<科>:<單元>':{unlocked,best:{關:%},passedAt:{關:ms},lastPassAt,reviewStep}},      ← kids_mm_progress（社會／自然心智圖）
    mmBlanks:{'<科>:<單元>':{sess,w:{詞:{ok,wrong,streak,last?,lastShown?}},a:{節點:{…}},q?:{題目雜湊:1}}},  ← kids_mm_blanks（挖空／背架構加權；q＝練習題答對過）
    eq:{at,items:[{q,own,t}],del:{q:ms}},                                                  ← tianping-eq-list-v2（數學天平題目清單）
    scratch:{'<堂>':iso},                                                                   ← kids_scratch_done（Scratch 我完成了；本機 key '<帳號>|<堂>'，文件裡不放帳號：scrOut／scrIn，2026-12-06）
    ctr:{<裝置id>:{stars,quizzes}}}                                                         ← ke_progress（英文星星、完成回數）
   - log：每筆有固定 id（r），合併＝依 r 聯集；沒有 r 的舊紀錄用 雜湊(時間|題號|答案) 補，兩台算出來一樣
   - agg＋cut：太大時把最舊的紀錄壓成每題一筆（fc＝第一次答對的時間），t ≤ cut 的紀錄只留在 agg
   - learned：每個項目「最新的事件」勝（學會 at／取消 removedAt 墓碑），取消會傳到別台、不會被救回
   - mistakes：每題 u（更新時間）最新的勝；畢業用 d:1 墓碑
   - mm：每單元 unlocked／best／passedAt 各關取最大（＝過關聯集＋最佳成績＋最新過關時間）；複習：lastPassAt 取最新，
     reviewStep 跟著 lastPassAt 較新的那份走（一樣新取大的）。'_' 開頭的 key（示範時鐘）不同步。
   - mmBlanks：sess 取大；每個詞／節點取「答題次數（ok+wrong）較多」的那份（一樣多取字串大的；2026-11-26 前是 lastShown 大的）。
     q（2026-10-29 加，練習題答對過的題目雜湊 → 1）：2026-11-26 起不同步（見檔頭）。
     不用加總：同一份紀錄每次同步都會再碰到，加總會一直重複累加（不冪等）；取較多的那份每次結果都一樣。
   - eq：依題目字串聯集＋刪除墓碑（del 比 t 新＝刪掉），順序跟 at（最後在哪台改清單）較新的那份，最多 30 題、墓碑最多 100 筆。
   - scratch：聯集，同一堂留最早的完成時間。
   - ctr：每台裝置各記自己的星星／回數（各欄取大），本機總數＝全部裝置加總，所以兩台不會互相蓋掉也不會重複算。 */
(function (root) {
  'use strict';
  // MAX_EQ_DEL：天平刪除墓碑留最新幾筆（2026-11-17 瘦身 100 → 50，仍是清單上限 30 題的 1.6 倍；舊版裝置留 100 筆也不衝突，新版整理時砍回 50）
  const MAX_BYTES = 500 * 1024, VERSION = 9, MAX_EQ = 30, MAX_EQ_DEL = 50, BL_CAP = 99;

  function h53(str) {
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) { const c = str.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
  }
  const rid = e => 'r' + h53(`${e.t}|${e.id}|${e.a == null ? '' : e.a}`).toString(36);
  // 依 key 排序的 JSON：用來比對「內容一樣嗎」與決定平手時的順序
  function canon(x) {
    if (Array.isArray(x)) return '[' + x.map(canon).join(',') + ']';
    if (x && typeof x === 'object') return '{' + Object.keys(x).sort().filter(k => x[k] !== undefined).map(k => JSON.stringify(k) + ':' + canon(x[k])).join(',') + '}';
    return JSON.stringify(x === undefined ? null : x);
  }
  const bytes = d => (typeof TextEncoder !== 'undefined' ? new TextEncoder().encode(JSON.stringify(d)).length : JSON.stringify(d).length);
  const cmpLog = (a, b) => (a.t - b.t) || (a.r < b.r ? -1 : a.r > b.r ? 1 : 0);
  const evL = x => Math.max(Date.parse(x && x.at) || 0, Date.parse(x && x.removedAt) || 0);
  const evM = x => (x && (x.u || x.t)) || 0;
  // 寫「拿來比新舊的時間」用（2026-11-21 裝置時鐘不一致）：比同一筆上一次的時間 prev 至少晚 1 毫秒（混合邏輯時鐘的簡化版，只看同一筆、不存任何新東西）。
  //   時鐘快 10 分鐘的那台寫過、這台同步看過 → 這台之後的操作一定排在後面。prev 超過「現在＋1 天」就不跟（時鐘快很多的那台不會把大家的時間一起推走），用現在。
  //   顯示、日期判斷（每日清單哪一天、隔天複習、補題期限、x 分鐘前）照舊用真的 Date.now()，不要用這個。
  const STAMP_MAX_AHEAD = 864e5;
  const stamp = (prev, now) => { const n = now == null ? Date.now() : +now, p = +prev || 0; return p >= n && p <= n + STAMP_MAX_AHEAD ? p + 1 : n; };
  // 兩筆取「事件較新」的；一樣新就取 canon 字串較大的（兩邊結果一致）
  function newest(a, b, ev) { if (!a) return b; if (!b) return a; const ea = ev(a), eb = ev(b); if (ea !== eb) return ea > eb ? a : b; return canon(a) >= canon(b) ? a : b; }
  function mergeMap(a, b, ev) { const o = {}; Object.keys(Object.assign({}, a, b)).sort().forEach(k => { const v = newest(a[k], b[k], ev); if (v) o[k] = v; }); return o; }
  // 英文錯題（mistakes）：照舊 u 新的整筆勝；12-11a 再補 b（回錯題本那一刻的 w，同 mk 的 pickMk：墓碑的基準＝它的 w，取大、封頂 w − 1）
  function mergeKeMk(a, b) {
    const o = mergeMap(a, b, evM), base = e => (e && typeof e === 'object' ? (e.d ? nat(e.w) : nat(e.b)) : 0);
    Object.keys(o).forEach(k => {
      const x = o[k]; if (!x || typeof x !== 'object' || x.d || !a[k] || !b[k]) return;
      const v = Math.min(nat(x.w) - 1, Math.max(base(a[k]), base(b[k])));
      if ((nat(x.b) || 0) !== Math.max(v, 0)) { const y = Object.assign({}, x); if (v > 0) y.b = v; else delete y.b; o[k] = y; }
    });
    return o;
  }
  function addFc(agg, e) { if (!e.ok) return; const g = agg[e.id] || (agg[e.id] = { n: 0, k: 0 }); if (g.fc == null || e.t < g.fc) g.fc = e.t; }
  function mergeAgg(a, b) {
    const o = {};
    Object.keys(Object.assign({}, a, b)).sort().forEach(q => {
      const x = a[q] || {}, y = b[q] || {}, g = { n: Math.max(x.n || 0, y.n || 0), k: Math.max(x.k || 0, y.k || 0) };
      const fc = [x.fc, y.fc].filter(v => v != null); if (fc.length) g.fc = Math.min.apply(null, fc);
      o[q] = g;
    });
    return o;
  }
  const obj = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
  const num = (x, d) => (x !== null && x !== '' && isFinite(+x) ? +x : d);
  const int0 = x => Math.max(0, Math.floor(num(x, 0)));
  // 物件型欄位：依 key 排序、逐筆整理（回 null 的丟掉）；'_' 開頭的 key 不同步
  function section(x, one) { const o = {}; Object.keys(obj(x)).sort().forEach(k => { if (!k || k.charAt(0) === '_') return; const v = one(x[k], k); if (v) o[k] = v; }); return o; }
  function mergeSection(a, b, fn) { const o = {}; Object.keys(Object.assign({}, a, b)).sort().forEach(k => { const v = a[k] && b[k] ? fn(a[k], b[k]) : (a[k] || b[k]); if (v) o[k] = v; }); return o; }
  const maxMap = (a, b) => { const o = {}; Object.keys(Object.assign({}, a, b)).sort().forEach(k => { o[k] = Math.max(a[k] == null ? -Infinity : a[k], b[k] == null ? -Infinity : b[k]); }); return o; };

  // ---- mm：社會／自然心智圖過關（kids_mm_progress 的一個單元）----
  function normProg(p) {
    if (!p || typeof p !== 'object' || Array.isArray(p)) return null;
    const lv = m => { const o = {}; Object.keys(obj(m)).sort().forEach(k => { const v = num(m[k], null); if (/^[1-9]$/.test(k) && v != null) o[k] = v; }); return o; };
    return { unlocked: Math.max(1, Math.min(5, Math.floor(num(p.unlocked, 1)) || 1)), best: lv(p.best), passedAt: lv(p.passedAt), lastPassAt: Math.max(0, num(p.lastPassAt, 0)), reviewStep: int0(p.reviewStep) };
  }
  function mergeProg(a, b) {
    const o = { unlocked: Math.max(a.unlocked, b.unlocked), best: maxMap(a.best, b.best), passedAt: maxMap(a.passedAt, b.passedAt), lastPassAt: Math.max(a.lastPassAt, b.lastPassAt) };
    o.reviewStep = a.lastPassAt !== b.lastPassAt ? (a.lastPassAt > b.lastPassAt ? a : b).reviewStep : Math.max(a.reviewStep, b.reviewStep);
    return o;
  }
  // ---- mmBlanks：挖空／背架構加權（kids_mm_blanks 的一個單元）----
  // v8：完整紀錄 "ok,wrong,streak,lastShown"（計數封頂；last 不存：答過的詞 streak＞0＝最後答對、streak＝0＝最後答錯，recordAnswer 就是這樣記的）；
  //     已熟練只留旗標 "m<次數>,<lastShown>"；沒作答的不留。舊的物件、v7 字串 "ok,wrong,streak,last,lastShown" 也吃（升級）
  const unRec = s => {
    let p, o;
    if (s.charAt(0) === 'm') { p = s.slice(1).split(','); const n = int0(p[0]), ok = Math.min(n, BL_CAP); o = { ok, wrong: n - ok, streak: 3, last: 'ok' }; p = [, , , , p[1]]; }
    else { p = s.split(','); if (p.length === 4) p.splice(3, 0, +p[2] > 0 ? 'o' : 'w'); o = { ok: +p[0], wrong: +p[1], streak: +p[2] }; if (p[3]) o.last = p[3] === 'o' ? 'ok' : 'wrong'; }
    if (p[4] !== '') o.lastShown = +p[4];
    return o;
  };
  // 2026-11-26 起 lastShown 不同步（只留在本機）：寫成 "ok,wrong,streak," ／ "m<次數>,"——尾巴的逗號要留，舊版 normRec 只收 4 段／旗標 2 段
  function normRec(r) {
    if (typeof r === 'string') { const n = r.split(',').length; r = (r.charAt(0) === 'm' ? n === 2 : n === 4 || n === 5) ? unRec(r) : null; }
    if (!r || typeof r !== 'object') return null;
    const ok = Math.min(int0(r.ok), BL_CAP), wrong = Math.min(int0(r.wrong), BL_CAP), st0 = Math.min(int0(r.streak), 3);
    if (!(ok + wrong)) return null;   // 只抽出來、沒作答
    const lastOk = r.last === 'ok' || (r.last !== 'wrong' && st0 > 0), st = lastOk ? Math.max(1, st0) : 0;
    return st >= 3 ? 'm' + (ok + wrong) + ',' : ok + ',' + wrong + ',' + st + ',';
  }
  // 背架構節點 id（a 的 key）短寫（2026-11-17 瘦身，不升版）：節點 id 都是「<單元>-…」→ 文件裡省掉單元名、留「-」開頭（例 social:u1 的 'u1-l1-c' 寫 '-l1-c'）。
  //   舊版裝置看不懂也不會丟：舊版 section 只丟 '_' 開頭的 key，'-…' 照樣留著、合併、PUT 回去（只是舊版自己用不到那幾筆）；
  //   新版兩種寫法都吃，同一個節點取答得多的那份（pickRec）。本機 kids_mm_blanks 照舊存完整 id（expandBl 還原）。
  const aUnit = k => { const i = String(k || '').indexOf(':'); return i >= 0 ? String(k).slice(i + 1) : ''; };
  const aFull = (k, uid) => (uid && k.charAt(0) === '-' ? uid + k : k);
  const aShort = (k, uid) => (uid && k.indexOf(uid + '-') === 0 && k.length > uid.length + 1 ? k.slice(uid.length) : k);
  const normA = (x, uid) => {
    const o = {}, d = obj(x);
    Object.keys(d).sort().forEach(k => { if (!k || k.charAt(0) === '_') return; const f = aFull(k, uid), v = normRec(d[k]); if (!v || f.indexOf('rel:') === 0) return; const s = aShort(f, uid); o[s] = o[s] ? pickRec(o[s], v) : v; });
    const out = {}; Object.keys(o).sort().forEach(k => { out[k] = o[k]; }); return out;
  };
  // 記錄都已整理過（lastShown 不同步）：答得多的勝，一樣多取字串大的（兩邊結果一致）
  function pickRec(a, b) {
    const x = unRec(a), y = unRec(b), na = x.ok + x.wrong, nb = y.ok + y.wrong; if (na !== nb) return na > nb ? a : b;
    return a >= b ? a : b;
  }
  // q（練習題答對過的題目雜湊）2026-11-26 起不同步：只影響 pickQuiz 抽題先後（completion 不讀），留在本機；舊版裝置寫進文件的 q 收到就丟
  function normBl(s, key) { if (!s || typeof s !== 'object' || Array.isArray(s)) return null; return { sess: int0(s.sess), w: section(s.w, normRec), a: normA(s.a, aUnit(key)) }; }
  const mergeBl = (a, b) => ({ sess: Math.max(a.sess, b.sess), w: mergeSection(a.w, b.w, pickRec), a: mergeSection(a.a, b.a, pickRec) });
  // 同步結果寫回本機 kids_mm_blanks 用：字串紀錄還原成物件（形狀跟 blanks.js 寫的一樣）。
  // local＝本機原本的 kids_mm_blanks：文件裡那筆＝本機那筆壓縮後的樣子 → 留本機原本的（沒被封頂／旗標化）；本機有、文件沒有的（沒作答的）也留。
  //   本機的 q、lastShown 一律留著（文件裡沒有）：別台答得多、換成文件那筆時，lastShown 照本機的
  function expandBl(x, local) {
    const L = obj(local);
    // uid：a 的短寫 key 還原成完整節點 id；本機裡舊版留下的短寫 key（'-' 開頭）不留（文件裡那筆已經用完整 id 寫回）
    const m = (r, lb, uid) => { const lo = obj(lb), o = {}; Object.keys(lo).forEach(k => { if (lo[k] && typeof lo[k] === 'object' && !(uid && k.charAt(0) === '-')) o[k] = lo[k]; });
      Object.keys(r).forEach(k0 => { const k = aFull(k0, uid); if (normRec(lo[k]) === r[k0]) return; const v = unRec(r[k0]), ls = num(obj(lo[k]).lastShown, null); if (ls != null) v.lastShown = ls; o[k] = v; }); return o; };
    const d = section(x, normBl), o = {};
    Object.keys(d).forEach(k => { const u = d[k], l = obj(L[k]); o[k] = { sess: u.sess, w: m(u.w, l.w, ''), a: m(u.a, l.a, aUnit(k)) }; if (l.q && typeof l.q === 'object') o[k].q = l.q; });
    return o;
  }
  // ---- eq：數學天平題目清單（聯集＋刪除墓碑）----
  function finishEq(at, items, del) {
    const alive = items.filter(it => !(it.q in del) || it.t > del[it.q]).slice(0, MAX_EQ), live = new Set(alive.map(it => it.q)), d2 = {};
    Object.keys(del).filter(q => !live.has(q)).sort((x, y) => (del[y] - del[x]) || (x < y ? -1 : 1)).slice(0, MAX_EQ_DEL).sort().forEach(q => { d2[q] = del[q]; });
    return { at, items: alive, del: d2 };
  }
  function normEq(e) {
    const d = obj(e), del = Object.create(null), items = [], seen = new Set();
    Object.keys(obj(d.del)).forEach(q => { const t = num(d.del[q], 0); if (q && t > 0) del[q] = t; });
    (Array.isArray(d.items) ? d.items : []).forEach(it => {
      if (!it || typeof it.q !== 'string' || !it.q || seen.has(it.q)) return;
      seen.add(it.q); items.push({ q: it.q, own: !!it.own, t: Math.max(0, num(it.t, 0)) });
    });
    return finishEq(Math.max(0, num(d.at, 0)), items, del);
  }
  function mergeEq(a, b) {
    a = normEq(a); b = normEq(b);
    const first = a.at !== b.at ? (a.at > b.at ? a : b) : (canon(a) >= canon(b) ? a : b), second = first === a ? b : a;
    const m = new Map();
    [first, second].forEach(s => s.items.forEach(it => { const p = m.get(it.q); if (!p) m.set(it.q, { q: it.q, own: it.own, t: it.t }); else { p.t = Math.max(p.t, it.t); p.own = p.own || it.own; } }));
    const del = Object.create(null); [a.del, b.del].forEach(x => Object.keys(x).forEach(q => { del[q] = Math.max(del[q] || 0, x[q]); }));
    return finishEq(Math.max(a.at, b.at), [...m.values()], del);
  }
  // 本機清單（[{q,own}]，沒有＝null）＋上次同步後的清單狀態 prev → 這台的 eq：新出現的題 t＝now、不見的題記墓碑、順序變了 at＝now
  //   （時間都用 stamp：比這一題／這份清單上一次的時間晚，時鐘慢的那台後來的新增、刪除、換順序才不會輸給時鐘快的那台）
  function eqFromLocal(list, prev, now) {
    const p = normEq(prev);
    if (!Array.isArray(list)) return p;
    const pm = new Map(p.items.map(it => [it.q, it])), del = Object.assign(Object.create(null), p.del), items = [], seen = new Set();
    list.forEach(it => {
      if (!it || typeof it.q !== 'string' || !it.q || seen.has(it.q)) return;
      seen.add(it.q); const o = pm.get(it.q); items.push({ q: it.q, own: !!it.own, t: o ? o.t : stamp(del[it.q], now) });
    });
    pm.forEach((it, q) => { if (!seen.has(q)) del[q] = stamp(it.t, now); });
    const same = items.length === p.items.length && items.every((it, i) => it.q === p.items[i].q && it.own === p.items[i].own);
    return finishEq(same ? p.at : stamp(p.at, now), items, del);
  }
  // ---- scratch：Scratch「我完成了」（聯集，留最早的時間）----
  const normScr = x => section(x, v => (typeof v === 'string' && v ? v : null));
  const earliest = (a, b) => { const ta = Date.parse(a), tb = Date.parse(b); if (ta !== tb && !(isNaN(ta) && isNaN(tb))) return isNaN(tb) || ta < tb ? a : b; return a <= b ? a : b; };
  // 2026-12-06 同步文件不放帳號：本機 kids_scratch_done 的 key 是 '<帳號>|<堂>'（game/scratch-td 講義用 KidsCoins.mid() 寫；同一台不同帳號分開，本機照舊）。
  //   同步文件本來就一個同步碼一份 → 上傳、合併前只留 '<堂>'（scrOut），寫回本機時再加上目前帳號的前綴（scrIn）。
  //   ids＝目前帳號可能用過的前綴（票的 sub＝member_id、pub_id、email；'' 也算＝當時沒登入、不含識別）：在 ids 裡 → '<堂>'；不在 → 別人的，丟掉（不套用、不再上傳），drop 計數。
  //   同一堂撞在一起（新舊 key、好幾個舊前綴）：都是「完成了」、進度一樣 → 留最早的完成時間（跟 scratch 合併規則 earliest 一樣，兩台算出來一致、不會來回 PUT）。
  function scrOut(x, ids) {
    const own = new Set([''].concat((ids || []).filter(Boolean).map(String))), o = {}; let drop = 0;
    Object.keys(obj(x)).forEach(k => {
      const v = x[k]; if (typeof v !== 'string' || !v) return;
      const i = k.lastIndexOf('|'); if (i >= 0 && !own.has(k.slice(0, i))) { drop++; return; }
      const it = k.slice(i + 1); if (it) o[it] = o[it] ? earliest(o[it], v) : v;
    });
    return { scratch: o, drop };
  }
  const scrIn = (x, cur) => { const o = {}; if (cur) Object.keys(obj(x)).forEach(k => { if (k.indexOf('|') < 0 && x[k]) o[cur + '|' + k] = x[k]; }); return o; };
  // ---- ctr：每台裝置的星星／回數 ----
  const normCtr = x => section(x, c => (c && typeof c === 'object' ? { stars: int0(c.stars), quizzes: int0(c.quizzes) } : null));
  const mergeCtr = (a, b) => ({ stars: Math.max(a.stars, b.stars), quizzes: Math.max(a.quizzes, b.quizzes) });
  const ctrSum = c => { const s = { stars: 0, quizzes: 0 }; Object.keys(obj(c)).forEach(d => { s.stars += int0(c[d] && c[d].stars); s.quizzes += int0(c[d] && c[d].quizzes); }); return s; };

  // ---- mk：各科錯題庫（kids_mistakes；格式見 kids-mistakes.js 檔頭；這裡的整理規則要跟 kids-mistakes.js _core 一致，smoke 會對）----
  const MK_SUBJ = ['chinese', 'social', 'science', 'math', 'ai', 'geo', 'gept', 'finance'], MK_GRAD = 3, MK_DEL = 300, MK_ID = 200, MK_P = 4000;
  const nat = x => { x = +x; return isFinite(x) && x > 0 ? Math.floor(x) : 0; };
  function normMkP(p) { if (!p || typeof p !== 'object' || Array.isArray(p)) return {}; try { const s = JSON.stringify(p); return s.length <= MK_P ? JSON.parse(s) : {}; } catch (e) { return {}; } }
  function normMkEntry(e) {
    if (!e || typeof e !== 'object' || Array.isArray(e)) return null;
    const t = nat(e.t), u = Math.max(nat(e.u), t);
    if (e.d) return { d: 1, w: nat(e.w), t, u };
    const o = { c: Math.min(nat(e.c), MK_GRAD - 1), w: Math.max(1, nat(e.w)), t, u, p: normMkP(e.p) };
    if (nat(e.due)) o.due = nat(e.due);   // 🔁 隔天複習的下次到期日（社會／自然，2026-11-01；不升版：舊版裝置會丟掉，那題就當今天到期）
    if (nat(e.b) && nat(e.b) < o.w) o.b = nat(e.b);   // 12-11a：畢業後又回錯題本那一刻的 w（見 mkBase）
    return o;
  }
  function normMkBook(b) {
    const o = {}, x = obj(b), dead = [];
    Object.keys(x).sort().forEach(k => { if (!k || k.length > MK_ID || k.charAt(0) === '_') return; const e = normMkEntry(x[k]); if (!e) return; o[k] = e; if (e.d) dead.push(k); });
    if (dead.length > MK_DEL) dead.sort((a, c) => (o[c].u - o[a].u) || (a < c ? -1 : 1)).slice(MK_DEL).forEach(k => { delete o[k]; });
    return o;
  }
  function normMk(x) { const o = {}, d = obj(x); MK_SUBJ.forEach(s => { const b = normMkBook(d[s]); if (Object.keys(b).length) o[s] = b; }); return o; }
  // 同一題：u 新的勝（墓碑＝已畢業也是，別台舊的那份不會把它救回來）；一樣新比內容（不含 w）；答錯次數 w 取較大
  const noW = e => { const o = Object.assign({}, e); delete o.w; delete o.b; return canon(o); };
  // 一樣新時：墓碑 ＞ 有 due ＞ 沒 due（不讓畢業的題復活、舊版丟掉 due 也蓋不掉排程；三級全序，合併才能交換、結合；同 kids-mistakes.js pick）
  const rkMk = e => e.d ? 2 : e.due ? 1 : 0;
  // 12-08c：再一樣時 p 欄位多的勝（財商上傳不帶題目字 s：這台有字的那份不會被雲端沒字的蓋掉；同 kids-mistakes.js pick）
  const pnMk = e => e.d ? 0 : Object.keys(obj(e.p)).length;
  // 12-11a 「錯 3 次」只算這次回錯題本之後：還在錯題本的那筆帶 b＝回來那一刻的 w（kids-mistakes.js mark、app.js record 寫）；w − b＝回來後錯幾次。
  //   合併：b 取兩邊的「基準」較大的（墓碑的基準＝它的 w：舊版裝置把畢業的題重新收回、沒寫 b，合併時從墓碑補回），封頂 w − 1；舊版丟掉 b 的那份，新版下次合併照樣從自己這份補回
  const mkBase = e => (e.d ? nat(e.w) : nat(e.b));
  function pickMk(a, b) {
    if (!a) return b; if (!b) return a;
    const x = a.u !== b.u ? (a.u > b.u ? a : b) : rkMk(a) !== rkMk(b) ? (rkMk(a) > rkMk(b) ? a : b) : pnMk(a) !== pnMk(b) ? (pnMk(a) > pnMk(b) ? a : b) : (noW(a) >= noW(b) ? a : b), w = Math.max(a.w, b.w);
    const v = x.d ? 0 : Math.min(w - 1, Math.max(mkBase(a), mkBase(b)));
    if (x.w === w && (x.b || 0) === v) return x;
    const o = Object.assign({}, x, { w }); if (v > 0) o.b = v; else delete o.b;
    return o;
  }
  function mergeMk(a, b) {
    a = normMk(a); b = normMk(b); const o = {};
    MK_SUBJ.forEach(s => { if (!a[s] && !b[s]) return; const x = a[s] || {}, y = b[s] || {}, m = {}; Object.keys(Object.assign({}, x, y)).sort().forEach(k => { m[k] = pickMk(x[k], y[k]); }); o[s] = m; });
    return normMk(o);
  }
  // ---- 12-08c 錯題同步上限（Yoda 12-08 決定）----
  // 上傳的樣子（packDoc）每科只帶最新的 MK_UP（300）題沒畢業的（t＝最近一次答錯，新的先；一樣照 id）；更舊的只留本機、不刪：
  //   合併是聯集（文件裡沒有≠刪除，刪除只靠墓碑），別台傳來的文件少了它，本機那筆照留。墓碑照舊每科 ≤ MK_DEL（300）。
  // 財商（12-08c B）：沒畢業的只帶 id＋單元 p.u，不帶題目字 p.s（題庫原題前 60 字，能從 id 找回；錯題本 mistakes-hub 照 id 補字）。
  //   本機有字的那份照留（pickMk 一樣新時 p 欄位多的勝）；舊版（12-02～12-07）讀到＝那幾題暫時沒有題目字，重新整理換新版就好；它的合併照舊是聯集，不會刪掉也不會蓋掉錯題
  // 保險：整份上傳的樣子 ≥ UP_MAX（900 KB）時再從最舊的錯題（跨科）少傳，直到 < UP_MAX；> SERVER_MAX（kids-sync 1,048,576 B，超過回 413）一律不送（syncOnce）
  const MK_UP = 300, UP_MAX = 900 * 1024, SERVER_MAX = 1024 * 1024, MK_BARE = { finance: 1 };
  const mkLiveN = mk => Object.keys(obj(mk)).reduce((n, s) => n + Object.keys(obj(mk[s])).filter(k => !mk[s][k].d).length, 0);
  function mkUp(mk) {
    const o = {};
    Object.keys(obj(mk)).forEach(s => {
      const b = mk[s], keep = new Set(Object.keys(b).filter(k => !b[k].d).sort((x, y) => (b[y].t - b[x].t) || (x < y ? -1 : 1)).slice(0, MK_UP)), m = {};
      Object.keys(b).forEach(k => { const e = b[k]; if (e.d) m[k] = e; else if (keep.has(k)) { if (MK_BARE[s] && e.p && 's' in e.p) { const c = Object.assign({}, e, { p: Object.assign({}, e.p) }); delete c.p.s; m[k] = c; } else m[k] = e; } });
      if (Object.keys(m).length) o[s] = m;
    });
    return o;
  }
  function upFit(out) {
    let n = bytes(out); if (n < UP_MAX || !out.mk) return out;
    const mk = {}, o = Object.assign({}, out, { mk }), all = [];
    Object.keys(out.mk).forEach(s => { mk[s] = Object.assign({}, out.mk[s]); Object.keys(mk[s]).forEach(k => { if (!mk[s][k].d) all.push([s, k]); }); });
    all.sort((a, b) => (mk[a[0]][a[1]].t - mk[b[0]][b[1]].t) || (a[0] + '|' + a[1] < b[0] + '|' + b[1] ? -1 : 1));   // 最舊答錯的先少傳
    let i = 0;
    while (n >= UP_MAX && i < all.length) {
      for (let cut = n - UP_MAX + 1; cut > 0 && i < all.length; i++) { const [s, k] = all[i]; cut -= bytes({ [k]: mk[s][k] }) - 1; delete mk[s][k]; }
      Object.keys(mk).forEach(s => { if (!Object.keys(mk[s]).length) delete mk[s]; });
      n = bytes(o);
    }
    return o;
  }

  // ---- done：單元完成用的補存紀錄（kids_done；completion.js 讀）----
  const pct = x => { const v = num(x, null); return v == null ? null : Math.max(0, Math.min(100, Math.round(v))); };
  const ms = x => { const v = num(x, 0); return v > 0 ? Math.floor(v) : 0; };
  const DONE_KEY = /^[a-z0-9][a-z0-9:_-]{0,79}$/i, SD_K = ['l20', 'l100', 'l3d', 'tri'], GW_K = ['basic', 'adv'];
  // 每一節：依 key 排序、整理、丟掉不合格的；keys＝只收這幾個 key（陣列）或符合的 key（正規式）
  function dsec(x, one, keys) { const o = {}, d = obj(x); Object.keys(d).sort().forEach(k => { if (!DONE_KEY.test(k) || (keys && (keys.test ? !keys.test(k) : keys.indexOf(k) < 0))) return; const v = one(d[k]); if (v != null) o[k] = v; }); return o; }
  function normTb(e) { if (!e || typeof e !== 'object') return null; const b = pct(e.best), l = pct(e.last), at = ms(e.at); if (b == null && l == null) return null; const last = l == null ? b : l; return { best: Math.max(b == null ? 0 : b, last), last, at }; }
  // mm：cz＝考考自己一輪答對率（含「再答一次」才答對的格子，2026-10-20 第一版存的；判定已不採用）、czFirst＝考考自己一輪「第一次作答就答對」的格數／總格數（判定用）、
  //     qz＝練習題一輪答對率（每題只答一次，本來就是第一次答對率）。三個都取最佳（大）。
  const MM_F = ['cz', 'czFirst', 'qz'];
  // mp：倍數與公倍數（各題型練習最佳 %、考試最高分）；mx：乘法快算挑戰（acc 最佳 %、sp 最快平均秒數×10、ok 第一次達標時間）
  // mg：五下～六下數學（2026-11-06）'<單元>q'＝練習一輪最佳 %、'<單元>t'＝單元測驗最高分、'<冊>R'＝總複習最高分（key 用 MG_RE 擋，最多 25 單元×2＋3 冊）
  //   2026-12-03 國一 g7a／g7b（GRADE_SWITCH_SPEC §5-3）：放寬到 g[5-9]，國一 25 單元×2＋2 冊；同步預算在 smoke（1-10：國一數學 ≤ 1,500 B）
  const MG_RE = /^g[5-9][ab](\d{1,2}[qt]|R)$/;
  // geo：🌍 地理（2026-11-08，geo/unit.html）'<單元>p1'～'p3'＝練習各組最佳 %、'<單元>t'＝單元測驗最高分（18 單元×4＝最多 72 個 key）
  const GEO_RE = /^(m[1-5]|t[1-6]|w[1-7])(p[1-3]|t)$|^w[1-7]o$/;   // w1o～w7o：世界篇開場漫畫看完（100；舊版裝置會丟掉，下次看完再記）
  const MP_K = ['circle', 'both', 'fill', 'lcm', 'word', 'lit', 'test', 'p1', 'p2'], FR_K = ['basic', 'bench', 'lcd', 'red', 'mix', 'test'], MX_K = ['nn', 'd21', 'd22t', 'd22', 'd31'];
  function normMx(e) {
    if (!e || typeof e !== 'object') return null; const acc = pct(e.acc); if (acc == null) return null;
    const o = { acc }, sp = num(e.sp, null), ok = ms(e.ok);
    if (sp != null && sp > 0) o.sp = Math.min(36000, Math.max(1, Math.round(sp)));
    if (ok) o.ok = ok;
    return o;
  }
  function normMmD(e) { if (!e || typeof e !== 'object') return null; const o = {}; MM_F.forEach(k => { const v = pct(e[k]); if (v != null) o[k] = v; }); return Object.keys(o).length ? o : null; }
  // n：單元做過幾次（kids-lock.js，2026-11-16，跟 fr 一樣不升版；舊版裝置的 normDone 會丟掉 n → 新版下次同步從本機補回）。
  //   大小預算只剩 ~1.8KB（smoke 最壞情況），所以一格一個字：{組:'字串'}，組＋位置由 kids-lock.js slot() 從單元 id 算（例 'z1' 第 4 格＝zh1-05）。
  //   一個字＝N_ABC 裡的值 v（0～61）：v＝3×解鎖次數＋這一輪做過幾次（0～2）。做一次 +1、家長解鎖跳到下一輪的 1 → 只會變大，合併＝每格取大（交換、結合、冪等）。
  const N_ABC = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', N_GRP = /^[a-z][a-zA-Z0-9]{0,3}$/, N_STR = /^[0-9a-zA-Z]{1,128}$/, N_MAXG = 100;
  function normN(x) { const d = obj(x), o = {}; Object.keys(d).filter(g => N_GRP.test(g)).sort().slice(0, N_MAXG).forEach(g => { const s = typeof d[g] === 'string' && N_STR.test(d[g]) ? d[g].replace(/0+$/, '') : ''; if (s) o[g] = s; }); return o; }
  function mergeN(a, b) {
    a = normN(a); b = normN(b); const o = {};
    Object.keys(Object.assign({}, a, b)).forEach(g => { const x = a[g] || '', y = b[g] || ''; let s = ''; for (let i = 0; i < Math.max(x.length, y.length); i++) s += N_ABC[Math.max(N_ABC.indexOf(x[i] || '0'), N_ABC.indexOf(y[i] || '0'))]; o[g] = s; });
    return normN(o);
  }
  function normDone(x) {
    const d = obj(x), once = v => ms(v) || null, n = normN(d.n);
    const o = { tb: dsec(d.tb, normTb), mm: dsec(d.mm, normMmD), bal: dsec(d.bal, once), sd: dsec(d.sd, pct, SD_K), gw: dsec(d.gw, pct, GW_K), ai: dsec(d.ai, once), mp: dsec(d.mp, pct, MP_K), mx: dsec(d.mx, normMx, MX_K), fr: dsec(d.fr, pct, FR_K), zh: dsec(d.zh, once), cy: dsec(d.cy, once), mg: dsec(d.mg, pct, MG_RE), geo: dsec(d.geo, pct, GEO_RE) };
    if (Object.keys(n).length) o.n = n;   // 沒有就不放（舊文件、舊測試的形狀不變）
    return o;
  }
  // 國語閱讀第二批 200 篇（zhL-26～75，2026-12-03）的「第一次完成時間」不進同步文件：200 筆時間約 4.6KB，原寫法的最壞情況會超過 MAX_BYTES/4（上限不放寬）。
  //   本機 kids_done.zh 照存（completion／kids-lock／每日清單照常讀）；同步只帶精簡欄位：最佳 %、次數走 pg 的 Z 群組，每題答對次數走 Nz／Ny。
  //   別台：pg 同步來的最佳 % ≥ 70＝完成過（reading.js 一輪全部作答完、自動判分 ≥ 70% 才算完成，兩者等價）→ zhDoneBack 補一筆時間 1（＝不知道哪天，每日清單、小助理的「哪天」不會算到）。
  //   第一批 zhL-01～25 照舊同步時間（格式沒變；舊版裝置照常）
  const ZH_DOC = /^zh[1-4]-(0[1-9]|1\d|2[0-5])$/;
  // 成語故事第二批（2026-12-03，cy101～cy300、素養閱讀 cyr11～cyr30、單元測驗 cyu11～cyu30）同上：done.cy 只帶第一批＋總測驗 cyall，第二批時間只留本機；
  //   別台靠 pg I／Ib／Ir／Iu 的最佳 % ≥ 70 補回（idioms.js 一輪全部作答完〔想一想也寫了〕、自動判分 ≥ 70% 才算完成，兩者等價）
  const CY_DOC = /^(cy(0\d\d|100)|cy[ru](0[1-9]|10)|cyall)$/, CY_ID = /^(cy\d{3}|cy[ru]\d\d|cyall)$/;
  // done.n（做過幾次）的成語格子照同一條線：第二批（'cy' 第 101 格以後＝cy101～127、'cy1'／'cy2'＝cy128～300、'cr'／'cu' 第 10 格以後＝cyr／cyu 11～30）只留本機，
  //   文件裡的 n 最壞 1,694 → 1,500 B 以內（上限不放寬）；別台這些成語的次數從 0 算（kids-lock 上鎖只看本機，同第二批每題答對次數只留本機）；writeLocal 由 zhDoneBack 把本機的格子併回
  //   國一、國二英文課本（kids-lock en7a／en7b／en8a／en8b，2026-12-03）：主文件一格都不帶（剩約 400 B），只走國中分區 jen（JH_PARTS.jen.done.n）
  const N_DOC = { cy: 101, cy1: 0, cy2: 0, cr: 10, cu: 10, en7a: 0, en7b: 0, en8a: 0, en8b: 0 };
  function docN(n) { const o = {}; Object.keys(n).forEach(g => { o[g] = g in N_DOC ? n[g].slice(0, N_DOC[g]) : n[g]; }); return normN(o); }
  function docDone(x) { const d = normDone(x), z = {}, c = {}; Object.keys(d.zh).forEach(k => { if (ZH_DOC.test(k)) z[k] = d.zh[k]; }); Object.keys(d.cy).forEach(k => { if (CY_DOC.test(k)) c[k] = d.cy[k]; }); d.zh = z; d.cy = c; if (d.n) { d.n = docN(d.n); if (!Object.keys(d.n).length) delete d.n; } return d; }
  // sync.js writeLocal 用：合併結果（文件裡沒有第二批的完成時間）＋本機原本的第二批完成時間＋別台 pg 最佳 % ≥ 70 的篇 → 寫回本機的 kids_done
  function zhDoneBack(done, local, zhRead, zhIdiom) {
    const d = normDone(done), L = normDone(local), back = (sec, DOC, ID, pg) => { const z = Object.assign({}, d[sec]);
      Object.keys(L[sec]).forEach(k => { if (!DOC.test(k) && !(z[k] <= L[sec][k])) z[k] = L[sec][k]; });
      Object.keys(obj(pg)).forEach(k => { if (ID.test(k) && !DOC.test(k) && !z[k] && num(obj(pg[k]).best, 0) >= 70) z[k] = 1; });
      d[sec] = z; };
    back('zh', ZH_DOC, /^zh[1-4]-\d\d$/, zhRead); back('cy', CY_DOC, CY_ID, zhIdiom);
    if (L.n) d.n = mergeN(d.n, L.n);   // done.n 第二批成語的格子不在文件裡（docN）：本機的併回（每格取大，同一般合併）
    return d;
  }
  const maxOf = (a, b) => Math.max(a == null ? -Infinity : a, b == null ? -Infinity : b);
  function mergeDone(a, b) {
    a = normDone(a); b = normDone(b);
    const tb = mergeSection(a.tb, b.tb, (x, y) => { const n = x.at !== y.at ? (x.at > y.at ? x : y) : (x.last >= y.last ? x : y); return { best: Math.max(x.best, y.best), last: n.last, at: n.at }; });
    const mm = mergeSection(a.mm, b.mm, (x, y) => { const o = {}; MM_F.forEach(k => { if (x[k] != null || y[k] != null) o[k] = maxOf(x[k], y[k]); }); return o; });
    // 數字節（0 分也要留著：做過一輪＝有進度），兩邊都有才用 fn
    const nums = (x, y, fn) => { const o = {}; Object.keys(Object.assign({}, x, y)).sort().forEach(k => { o[k] = x[k] != null && y[k] != null ? fn(x[k], y[k]) : (x[k] != null ? x[k] : y[k]); }); return o; };
    const first = (x, y) => Math.min(x, y), best = (x, y) => Math.max(x, y);
    const lo = (x, y) => (x == null ? y : y == null ? x : Math.min(x, y));
    const mx = mergeSection(a.mx, b.mx, (x, y) => { const o = { acc: Math.max(x.acc, y.acc) }, sp = lo(x.sp, y.sp), ok = lo(x.ok, y.ok); if (sp != null) o.sp = sp; if (ok != null) o.ok = ok; return o; });
    return normDone({ tb, mm, bal: nums(a.bal, b.bal, first), sd: nums(a.sd, b.sd, best), gw: nums(a.gw, b.gw, best), ai: nums(a.ai, b.ai, first), mp: nums(a.mp, b.mp, best), mx, fr: nums(a.fr, b.fr, best), zh: nums(a.zh, b.zh, first), cy: nums(a.cy, b.cy, first), mg: nums(a.mg, b.mg, best), geo: nums(a.geo, b.geo, best), n: mergeN(a.n, b.n) });
  }

  // ---- dd：每日學習統計（kids_daily；格式見檔頭 v9）----
  const DD_DAYS = 90, DD_MAX = 3750, DD_CAP = 9999, DD_ID = /^[\w-]{1,32}$/, DD_ENT = /^(\d{6})((?:[a-z]\d+(?:,\d+)?)+)$/;
  const ddDay = t => new Date(+t + 8 * 3600e3).toISOString().slice(2, 10).replace(/-/g, '');   // 台北時間 YYMMDD
  // 展開成 {天:{裝置:{科:[題數,答錯數]}}}
  function ddOpen(x) {
    const o = {}, d = obj(x);
    Object.keys(d).forEach(dev => {
      if (!DD_ID.test(dev) || typeof d[dev] !== 'string') return;
      d[dev].split(';').forEach(e => {
        const m = DD_ENT.exec(e); if (!m) return;
        const c = ((o[m[1]] = o[m[1]] || {})[dev] = {});
        m[2].replace(/([a-z])(\d+)(?:,(\d+))?/g, (_, k, n, w) => { n = Math.min(+n, DD_CAP); c[k] = [n, Math.min(+w || 0, n)]; return ''; });
      });
    });
    return o;
  }
  const ddEnt = (day, c) => { const b = Object.keys(c).sort().filter(k => c[k][0] > 0).map(k => k + c[k][0] + (c[k][1] ? ',' + c[k][1] : '')).join(''); return b ? day + b : ''; };
  // 收回字串：砍 90 天以前的；由新到舊累計大小，放不下就停（只看比它新的天，合併順序不影響結果）
  function ddClose(o, now) {
    const cut = ddDay(now - (DD_DAYS - 1) * 864e5), keep = {}; let left = DD_MAX - 2;
    for (const day of Object.keys(o).filter(d => d >= cut).sort().reverse()) {
      const es = Object.keys(o[day]).sort().map(dev => [dev, ddEnt(day, o[day][dev])]).filter(e => e[1]);
      const size = es.reduce((n, e) => n + e[1].length + 1 + (keep[e[0]] ? 0 : e[0].length + 6), 0);
      if (size > left) break;
      left -= size; es.forEach(e => (keep[e[0]] = keep[e[0]] || []).push(e[1]));
    }
    const out = {}; Object.keys(keep).sort().forEach(dev => { out[dev] = keep[dev].reverse().join(';'); });
    return out;
  }
  const normDd = (x, now) => ddClose(ddOpen(x), now || Date.now());
  function mergeDd(a, b, now) {
    const o = ddOpen(a), y = ddOpen(b);
    Object.keys(y).forEach(day => {
      const D = o[day] = o[day] || {};
      Object.keys(y[day]).forEach(dev => {
        const c = D[dev] = D[dev] || {};
        Object.keys(y[day][dev]).forEach(k => { const p = c[k] || [0, 0], q = y[day][dev][k]; c[k] = [Math.max(p[0], q[0]), Math.max(p[1], q[1])]; });
      });
    });
    return ddClose(o, now || Date.now());
  }
  // 這台裝置記一題（時間 t）
  function ddAdd(x, dev, t, code, ok) {
    const o = ddOpen(x), day = ddDay(t), c = ((o[day] = o[day] || {})[dev] = o[day][dev] || {}), p = c[code] || [0, 0];
    c[code] = [Math.min(p[0] + 1, DD_CAP), Math.min(p[1] + (ok ? 0 : 1), DD_CAP)];
    return ddClose(o, t);
  }
  // 顯示用：各裝置加總 {天:{科:[n,ok]}}
  function ddSum(x) {
    const o = ddOpen(x), s = {};
    Object.keys(o).forEach(day => { const S = s[day] = {}; Object.keys(o[day]).forEach(dev => Object.keys(o[day][dev]).forEach(k => { const p = S[k] || [0, 0], q = o[day][dev][k]; S[k] = [p[0] + q[0], p[1] + q[0] - q[1]]; })); });
    return s;
  }

  // ---- dg：每日進度清單的目標（kids_daily_goal；改目標只影響生效日起，過去的判定不變）----
  // 2026-11-09 多 6 欄：句型,片語,乘法,異分母（0～99）,歷史,地理（0～9）（舊 4 欄照收）；一筆變長，只留最新 3 筆才放得進 DG_MAX_BYTES（預算不放寬）
  // 2026-11-24 再多第 11 欄：單字（0～99）；3 筆最長 133 B，還在 160 B 內
  // 2026-11-26 再多第 12 欄：英文閱讀（0～9 篇）；3 筆最長 139 B，還在 160 B 內（上限不放寬）
  // 2026-12-02 再多第 13 欄：財商（0～9 單元，FINANCE_SPEC §5）；3 筆最長 145 B，還在 160 B 內（上限不放寬）
  // 2026-12-07 再多第 14 欄：🎧 英文聽力每天幾題（10／20／30，20＝預設不寫）；3 筆最長 154 B，還在 160 B 內（上限不放寬）。舊版裝置收到 14 欄只丟那一筆（同 12 欄那次），新版補回
  const DG_KEEP = 3, DG_MAX_BYTES = 160, DG_VAL = /^\d{1,3},\d{1,3},\d{1,2},\d{1,2}(,\d{1,2},\d{1,2},\d{1,2},\d{1,2},\d,\d(,\d{1,2}(,\d(,\d(,[123]0)?)?)?)?)?$/;
  const dgSeq = v => +v.split(',')[3];
  const pickDg = (a, b) => { if (!a) return b; if (!b) return a; const x = dgSeq(a), y = dgSeq(b); return x !== y ? (x > y ? a : b) : (a >= b ? a : b); };
  function normDg(x) { const d = obj(x), o = {}; Object.keys(d).filter(k => /^\d{6}$/.test(k) && typeof d[k] === 'string' && DG_VAL.test(d[k])).sort().slice(-DG_KEEP).forEach(k => { o[k] = d[k]; }); return o; }
  function mergeDg(a, b) { a = normDg(a); b = normDg(b); const o = {}; Object.keys(Object.assign({}, a, b)).forEach(k => { o[k] = pickDg(a[k], b[k]); }); return normDg(o); }

  // ---- du：最近 14 天每天練了哪些單元／組（12-11a，家長頁「同一單元連幾天」跨裝置；本機存在 kids_daily_range.s，同一個格式）----
  //   {YYMMDD: 位元圖}，位元圖同 pg 的 f（base32，一個字 5 格）；第 i 格＝DU_TOK[i]：地理 18 單元 × 4 組（p1、p2、p3＝第 1～3 組練習，t＝單元測驗）、
  //   歷史漫畫 7 冊 × 6 話、財商 20 單元。DU_TOK 只能往後加（改順序＝舊紀錄對錯格）；不在表上的單元不記。
  //   合併＝每天聯集（兩台同一天練的都留、不會互刪）；只留「今天往回 13 天～明天」（時鐘差一天也收），其他天丟掉。最壞 15 天 × 38 B ≈ 0.6 KB（表上 134 格）；
//   表外的格子（以後的版本往後加的）存、合併都原樣留著（< PG_FSLOT 320 格，最壞 15 天 × 75 B ≈ 1.1 KB），只有 duToks 讀的時候不算。
  //   舊版裝置（12-10f 以前）不認得 du：normalize 丟掉、它 PUT 回去的文件沒有 du；新版下次同步從本機補回（同 pg 那次）
  const DU_TOK = [].concat(
    ['m1', 'm2', 'm3', 'm4', 'm5', 't1', 't2', 't3', 't4', 't5', 't6', 'w1', 'w2', 'w3', 'w4', 'w5', 'w6', 'w7'].reduce((a, u) => a.concat(['p1', 'p2', 'p3', 't'].map(s => 'geo:' + u + '.' + s)), []),
    Array.from({ length: 42 }, (_, i) => 'v' + (Math.floor(i / 6) + 1) + 'e' + (i % 6 + 1)),
    [[1, 4], [2, 5], [3, 6], [4, 5]].reduce((a, [l, n]) => a.concat(Array.from({ length: n }, (_, i) => 'fin:f' + l + 'u' + (i + 1))), []));
  const DU_KEEP = 14, duIdx = {}; DU_TOK.forEach((t, i) => { duIdx[t] = i; });
  function normDu(x, now) {
    const d = obj(x), n = now == null ? Date.now() : +now, lo = ddDay(n - (DU_KEEP - 1) * 864e5), hi = ddDay(n + 864e5), o = {};
    Object.keys(d).filter(k => /^\d{6}$/.test(k) && k >= lo && k <= hi && typeof d[k] === 'string').sort().forEach(k => { const s = bitStr(bitsOf(d[k])); if (s) o[k] = s; });   // 存、合併都留 < PG_FSLOT 的每一格（以後 DU_TOK 往後加的格子這版不認得也不刪）；只有 duToks 讀的時候才濾掉表外的
    return o;
  }
  function mergeDu(a, b, now) { a = obj(a); b = obj(b); const o = {}; Object.keys(Object.assign({}, a, b)).forEach(k => { o[k] = bitStr(bitsOf(a[k]).concat(bitsOf(b[k]))); }); return normDu(o, now); }
  // 記一筆：day 那天練了 tok（不在表上＝原樣回傳）
  function duAdd(x, day, tok, now) { const o = Object.assign({}, obj(x)), i = duIdx[tok]; if (i == null || !/^\d{6}$/.test(day)) return normDu(o, now); o[day] = bitStr(bitsOf(o[day]).concat([i])); return normDu(o, now); }
  const duToks = (x, day) => bitsOf(obj(x)[day]).filter(i => i < DU_TOK.length).map(i => DU_TOK[i]);

  // ---- pg：只在本機頁面存的進度（2026-11-19，跟 dd 一樣不升版；格式見檔頭 pg 段）----
  // 三種壓縮寫法（全部是字串，群組之間逗號隔開、照群組名排序）：
  //   f 旗標：'群組=位元圖'，位元圖 base32（一個字 5 格，第 i 格＝第 i 個單元做過）；合併＝聯集
  //   v 數值：'群組=每格兩個字'，base36 的（值＋1），'00'＝沒有；合併＝每格取大。Z／I／W 開頭的群組一格是（最佳 %, 次數）一對：值＝次數×101＋最佳，兩個各自取大
  //   e 段考／單元測驗：'卷代碼＋8 個字;…'（見 exOpen）；最高取大、最近跟著小時較新的（一樣新取大）
  //   m 英檢模擬考：最新 PG_MOCK 筆 '級組.秒.聽對.聽題.讀對.讀題.聽分.讀分.過'；依（卷, 秒）聯集
  const B32 = '0123456789abcdefghijklmnopqrstuv', PG_GRP = /^[A-Za-z][A-Za-z0-9]{0,4}$/, PG_FSLOT = 320, PG_VSLOT = 200, PG_NGRP = 120, PG_EX = 80, PG_MOCK = 8, PG_PAIR = /^[ZIW]/, PG_NCAP = 11;
  const PG_GONE = /^Ms1$/;   // 退役的群組：舊版裝置還會送，收到就丟（合併結果不留，免得永久吃空間）
  const pgSplit = s => { const o = {}; (typeof s === 'string' ? s : '').split(',').forEach(x => { const i = x.indexOf('='), g = x.slice(0, i), v = x.slice(i + 1); if (i > 0 && PG_GRP.test(g) && !PG_GONE.test(g) && v) o[g] = v; }); return o; };
  const pgJoin = o => Object.keys(o).filter(g => o[g]).sort().slice(0, PG_NGRP).map(g => g + '=' + o[g]).join(',');
  const bitsOf = s => { const o = []; String(s || '').slice(0, PG_FSLOT / 5).split('').forEach((c, i) => { const v = B32.indexOf(c); for (let b = 0; v > 0 && b < 5; b++) if (v >> b & 1) o.push(i * 5 + b); }); return o; };
  const bitStr = idx => { const a = []; idx.forEach(i => { if (i >= 0 && i < PG_FSLOT) { const k = Math.floor(i / 5); a[k] = (a[k] || 0) | (1 << (i % 5)); } }); let s = ''; for (let k = 0; k < a.length; k++) s += B32[a[k] || 0]; return s.replace(/0+$/, ''); };
  const cellsOf = s => { const o = []; String(s || '').slice(0, PG_VSLOT * 2).replace(/[^0-9a-z]/g, '0').replace(/(..)/g, (_, c) => { const v = parseInt(c, 36); o.push(v > 0 ? v - 1 : null); return ''; }); return o; };
  const cellStr = a => a.map(v => (v == null || !(v >= 0) ? '00' : (Math.min(1294, Math.floor(v)) + 1).toString(36).padStart(2, '0'))).join('').replace(/(00)+$/, '');
  const pairOf = v => (v == null ? null : [v % 101, Math.floor(v / 101)]);   // [最佳 %, 次數]
  const pairV = (best, n) => Math.max(0, Math.min(100, Math.round(+best || 0))) + 101 * Math.max(1, Math.min(PG_NCAP, Math.floor(+n || 0)));
  // 閃卡（F）、素養題組（L）是每個單元一組，「組名=」太多：同一科的單元收成一組（'Fu'、'Ln'），單元之間用 '.' 隔開（第 i 段＝第 i 單元）。
  //   文件裡只有收好的寫法；程式裡一律先拆開（unpack）成 'Fu1'、'Ln10' 再處理
  const PACK = /^([FL])([un])(\d{1,2})$/;
  function unpack(s) { const o = pgSplit(s); Object.keys(o).forEach(g => { if (!/^[FL][un]$/.test(g)) return; o[g].split('.').slice(0, 99).forEach((v, i) => { if (v && !o[g + (i + 1)]) o[g + (i + 1)] = v; }); delete o[g]; }); return o; }
  function pack(o) {
    const out = {}, seg = {};
    Object.keys(o).forEach(g => { const m = PACK.exec(g); if (!m) out[g] = o[g]; else if (o[g]) (seg[m[1] + m[2]] = seg[m[1] + m[2]] || [])[m[3] - 1] = o[g]; });
    Object.keys(seg).forEach(P => { out[P] = Array.from(seg[P], v => v || '').join('.').replace(/\.+$/, ''); });
    return pgJoin(out);
  }
  const normF = s => { const o = unpack(s); Object.keys(o).forEach(g => { o[g] = bitStr(bitsOf(o[g])); }); return pack(o); };
  const normV = s => { const o = unpack(s); Object.keys(o).forEach(g => { const c = cellsOf(o[g]); o[g] = cellStr(PG_PAIR.test(g) ? c.map(v => (v == null || v < 101 ? null : pairV(v % 101, v / 101))) : c); }); return pack(o); };
  const mergeF = (a, b) => { const x = unpack(normF(a)), y = unpack(normF(b)), o = {}; Object.keys(Object.assign({}, x, y)).forEach(g => { o[g] = bitStr(bitsOf(x[g]).concat(bitsOf(y[g]))); }); return pack(o); };
  const mergeV = (a, b) => {
    const x = unpack(normV(a)), y = unpack(normV(b)), o = {};
    Object.keys(Object.assign({}, x, y)).forEach(g => { const p = cellsOf(x[g]), q = cellsOf(y[g]), r = [];
      for (let i = 0; i < Math.max(p.length, q.length); i++) { const u = p[i], w = q[i]; r[i] = u == null ? w : w == null ? u : PG_PAIR.test(g) ? pairV(Math.max(u % 101, w % 101), Math.max(Math.floor(u / 101), Math.floor(w / 101))) : Math.max(u, w); }
      o[g] = cellStr(r); });
    return pack(o);
  };
  // e：{卷代碼:[最高, 最近, 小時]}。卷代碼＝單元 id（'u1'）；段考＝'*'＋第一個單元＋'~'＋幾個單元（'mock-u7-u8-u9'→'*u7~3'），單元不連續就照寫（'*u7-u9'）
  //    一筆＝卷代碼＋固定 8 個字：最高 2、最近 2、小時 4（都是 base36）
  const EX_CODE = /^([un]\d{1,2}|\*[un]\d{1,2}(~[2-4]|(-[un]\d{1,2}){1,3}))$/, EX_LOCAL = /^([un]\d{1,2}|mock-[un]\d{1,2}(-[un]\d{1,2}){1,3})$/;
  const sc = x => Math.max(0, Math.min(100, Math.round(num(x, 0))));
  const b36 = (v, w) => Math.max(0, Math.floor(+v || 0)).toString(36).padStart(w, '0').slice(-w);
  function exCode(id) { const m = /^mock-(.+)$/.exec(id); if (!m) return id; const us = m[1].split('-'), n = us.map(u => +u.slice(1)); return '*' + (us.every((u, i) => u.charAt(0) === us[0].charAt(0) && n[i] === n[0] + i) ? us[0] + '~' + us.length : us.join('-')); }
  function exFull(c) { if (c.charAt(0) !== '*') return c; const m = /^\*([un])(\d{1,2})~([2-4])$/.exec(c); return 'mock-' + (m ? Array.from({ length: +m[3] }, (_, i) => m[1] + (+m[2] + i)).join('-') : c.slice(1)); }
  function exOpen(s) { const o = {}; (typeof s === 'string' ? s : '').split(';').forEach(e => { const id = e.slice(0, -8), t = e.slice(-8); if (!EX_CODE.test(id) || !/^[0-9a-z]{8}$/.test(t)) return; o[id] = [sc(parseInt(t.slice(0, 2), 36)), sc(parseInt(t.slice(2, 4), 36)), parseInt(t.slice(4), 36)]; }); return o; }
  const exClose = o => Object.keys(o).sort().slice(0, PG_EX).map(id => id + b36(o[id][0], 2) + b36(o[id][1], 2) + b36(o[id][2], 4)).join(';');
  const normE = s => exClose(exOpen(s));
  function mergeE(a, b) { const x = exOpen(a), y = exOpen(b), o = {}; Object.keys(Object.assign({}, x, y)).forEach(id => { const p = x[id], q = y[id]; if (!p || !q) { o[id] = p || q; return; } const n = p[2] !== q[2] ? (p[2] > q[2] ? p : q) : (p[1] >= q[1] ? p : q); o[id] = [Math.max(p[0], q[0]), n[1], n[2]]; }); return exClose(o); }
  // m：[級組, 秒, 聽對, 聽題, 讀對, 讀題, 聽分, 讀分, 過]；最新 PG_MOCK 筆
  const GM_ID = /^[eia]\d\d$/, i3 = x => Math.max(0, Math.min(999, Math.floor(num(x, 0))));
  function mockOpen(s) { const o = {}; (typeof s === 'string' ? s : '').split(';').forEach(e => { const p = e.split('.'); if (p.length !== 9 || !GM_ID.test(p[0])) return; const t = parseInt(p[1], 36); if (!(t > 0)) return; o[p[0] + '.' + t] = [p[0], t].concat(p.slice(2, 8).map(i3), [p[8] === '1' ? 1 : 0]); }); return o; }
  const mockClose = o => Object.keys(o).map(k => o[k]).sort((a, b) => (a[1] - b[1]) || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)).slice(-PG_MOCK).map(r => [r[0], r[1].toString(36)].concat(r.slice(2)).join('.')).join(';');
  const normMock = s => mockClose(mockOpen(s));
  const mergeMock = (a, b) => mockClose(Object.assign(mockOpen(a), mockOpen(b)));   // 同一筆（卷＋秒）兩邊內容一樣（同一次考試），誰蓋誰都一樣
  function normPg(x) { const d = obj(x), o = {}; [['f', normF], ['v', normV], ['e', normE], ['m', normMock]].forEach(([k, fn]) => { const s = fn(d[k]); if (s) o[k] = s; }); return o; }
  function mergePg(a, b) { a = obj(a); b = obj(b); return normPg({ f: mergeF(a.f, b.f), v: mergeV(a.v, b.v), e: mergeE(a.e, b.e), m: mergeMock(a.m, b.m) }); }

  // ---- 本機 key ↔ pg（sync.js readLocal／writeLocal 用；L＝{comic, anim, writing, gept, exam, lit, cards, wordLv, zhRead, zhIdiom, geoQ, mg, er, lab} 各 key 的原始物件；er＝kids_en_reading、lab＝kids_lab、labOk＝kids_lab_ok、fin＝kids_fin_step）----
  const COMIC_EPS = 7 * 6;   // 世界史漫畫 7 冊 × 6 話（comics/catalog.js；test 會對）。沒載入目錄的頁面照這個順序找「下一話」
  const comicSlot = id => { const m = /^v([1-9])e([1-9])$/.exec(id); return m ? (m[1] - 1) * 9 + (m[2] - 1) : -1; };
  const comicId = i => 'v' + (Math.floor(i / 9) + 1) + 'e' + (i % 9 + 1);
  const ld2 = n => String(n).padStart(2, '0');
  const TBV = '0khn';   // 📚 教科書版本碼（data/textbook-versions.js）：0 不指定、k 康軒、h 翰林、n 南一
  const SUBJ_OF = { u: 'social', n: 'science' };
  // 地理每一題答對過幾次（kids_geo_q＝{題目 id: 1|2}，2026-11-21 學過 2 次就不算）→ f 旗標兩層：'Q<區>1'＝答對過 ≥1 次、'Q<區>2'＝≥2 次（合併＝聯集，只會變多）。
  //   區＝m／t／w；第 i 格＝(單元號−1)×40＋題號（練習 p01～p30＝0～29、測驗 t01～t10＝30～39）。720 題全滿約 320 B（smoke 最壞情況有算）
  const geoSlot = id => { const m = /^([mtw])([1-7])-([pt])(\d\d)$/.exec(id || ''), n = m ? +m[4] : 0; return m && n >= 1 && n <= (m[3] === 'p' ? 30 : 10) ? [m[1], (m[2] - 1) * 40 + (m[3] === 'p' ? n - 1 : 29 + n)] : null; };
  const geoId = (r, i) => r + (Math.floor(i / 40) + 1) + '-' + (i % 40 < 30 ? 'p' + ld2(i % 40 + 1) : 't' + ld2(i % 40 - 29));
  // 線對稱（五上單元七 g5a7，2026-11-24）答對 2 次的題（kids_mg.c＝{題目 id: 1|2}，學過 2 次就不算）→ f 旗標 'Ms2'（合併＝聯集）。
  //   2026-11-26 拿掉 'Ms1'（答對 1 次只用在抽題順序，用本機的就好）：舊版裝置送來的 Ms1 在 pgSplit 丟掉（PG_GONE）、合併結果不留。
  //   第 i 格＝題型序號×8＋題號（g5a7-mid0…g5a7-kite23；MG_K 只能往後加）；46 題全滿約 17 B（smoke 最壞情況有算）。kids_mg.c 裡別的單元只留本機
  const MG_K = ['mid', 'pair', 'ang', 'angmc', 'half', 'kite', 'peri', 'kite2'];
  const mgSlot = id => { const m = /^g5a7-([a-z]+2?)([0-7])$/.exec(id || ''), k = m ? MG_K.indexOf(m[1]) : -1; return k >= 0 ? k * 8 + +m[2] : -1; };
  const mgId = i => (MG_K[i >> 3] ? 'g5a7-' + MG_K[i >> 3] + (i & 7) : null);
  // ⭐ 學會了（2026-12-03 第 5 階段：同一題答對 2 次）國語每題答對過幾次（kids_zh_reading／kids_zh_idioms 的 <篇>.ok＝{題 id: 1|2}）→ f 旗標兩層 '<組>1'／'<組>2'（≥1／≥2 次；合併＝聯集）：
  //   閱讀 zhL-NN:qK → 'Nz<L>' 第 (NN−1)×8＋K−1 格（NN 1～40）；2026-12-03 第二批 200 篇：NN 41～80 → 新群組 'Ny<L>' 第 (NN−41)×8＋K−1 格（Nz 格式不動；舊版裝置合併照樣留著 Ny）；成語故事 cyNNN:rK／pK／xK → 'Nc<g>'（g＝(NNN−1)÷16），一個成語 20 格（r1～8＝0～7、p1～8＝8～15、x1～4＝16～19）；
  //   成語素養閱讀 cyrNN:qK → 'Nr' 第 (NN−1)×16＋K−1 格。格子外的題只留本機。
  //   2026-12-03 成語第二批（cy101～cy300、cyr11～cyr30）：每題次數照上面的格子走——cy101～160 在 Nc6～Nc9、cyr11～20 在 Nr；cy161～300、cyr21～30 的每題次數只留本機
  //   shortcut: 群組數不夠（smoke 最壞情況 f＋v 已到 116／120，cy161～300 每題次數最少要 6 組、cyr21～30 再 1 組），別台這幾則的題會再算一次「新題」；同步群組有空間再加新群組（Nc／Nr 格式不動）
  //   v 值 cy201～300 → 新群組 'Ib' 第 NNN−201 格（'I' 只有 200 格；舊版裝置合併照樣留著）。全部 1,824 題兩層全滿約 1KB（smoke 最壞情況有算）
  const ZOK_T = { r: 0, p: 8, x: 16 };
  function zokSlot(aid, qid) {
    let m = /^zh([1-4])-(\d\d)$/.exec(aid), k = /^q(\d{1,2})$/.exec(qid);
    if (m && k) return +m[2] >= 1 && +m[2] <= 80 && +k[1] >= 1 && +k[1] <= 8 ? [(+m[2] <= 40 ? 'Nz' : 'Ny') + m[1], (m[2] - 1) % 40 * 8 + (k[1] - 1)] : null;
    if ((m = /^cyr(\d\d)$/.exec(aid)) && k) return +m[1] >= 1 && +m[1] <= 20 && +k[1] >= 1 && +k[1] <= 16 ? ['Nr', (m[1] - 1) * 16 + (k[1] - 1)] : null;
    if ((m = /^cy(\d{3})$/.exec(aid)) && (k = /^([rpx])(\d)$/.exec(qid)) && +m[1] >= 1 && +m[1] <= 160 && +k[2] >= 1 && +k[2] <= (k[1] === 'x' ? 4 : 8)) { const n = m[1] - 1; return ['Nc' + Math.floor(n / 16), n % 16 * 20 + ZOK_T[k[1]] + (k[2] - 1)]; }
    return null;
  }
  function zokId(g, i) {   // zokSlot 反過來 → [pg 本機名, 篇 id, 題 id]
    let m;
    if ((m = /^N([zy])([1-4])$/.exec(g))) return ['zhRead', 'zh' + m[2] + '-' + ld2(Math.floor(i / 8) + 1 + (m[1] === 'y' ? 40 : 0)), 'q' + (i % 8 + 1)];
    if (g === 'Nr') return ['zhIdiom', 'cyr' + ld2(Math.floor(i / 16) + 1), 'q' + (i % 16 + 1)];
    if ((m = /^Nc(\d)$/.exec(g))) { const n = +m[1] * 16 + Math.floor(i / 20) + 1, o = i % 20, t = o < 8 ? 'r' : o < 16 ? 'p' : 'x'; return n <= 160 ? ['zhIdiom', 'cy' + String(n).padStart(3, '0'), t + (o - ZOK_T[t] + 1)] : null; }
    return null;
  }
  // AI 小課堂每題答對過幾次（kids_lab_ok 的 '<課>|<題>'：教學關 0～3、練習題 p01～p60；機器人實驗室的關卡次數〔數字 key〕只留本機）→ f 旗標兩層 'Ya1'／'Ya2'，第 課×64＋格 格（p01＝4）
  const AI_LES = ['hallucinate', 'ask-well', 'secrets'];
  const aiSlot = id => { const m = /^([a-z-]+)\|(?:([0-3])|p(\d\d))$/.exec(id || ''), L = m ? AI_LES.indexOf(m[1]) : -1; return L < 0 || (m[3] && !(+m[3] >= 1 && +m[3] <= 60)) ? -1 : L * 64 + (m[2] ? +m[2] : 3 + +m[3]); };
  const aiId = i => { const L = AI_LES[Math.floor(i / 64)], s = i % 64; return L ? L + '|' + (s < 4 ? s : 'p' + ld2(s - 3)) : null; };
  // ⭐ 財商每題答對過幾次（2026-12-03：kids_fin_step.ok＝{'f<級>u<單元>-p01～p10／t1～t5': 1|2}；同檔的 c／p 半完成狀態只留本機）→ f 旗標兩層 'Yf<級>1'／'Yf<級>2'，
  //   第 (單元−1)×15＋格 格（p01～p10＝0～9、t1～t5＝10～14）。300 題兩層全滿約 150 B（smoke 最壞情況有算）
  const finSlot = id => { const m = /^f([1-4])u([1-6])-(?:p(\d\d)|t(\d))$/.exec(id || ''); return m && (m[3] ? +m[3] >= 1 && +m[3] <= 10 : +m[4] >= 1 && +m[4] <= 5) ? ['Yf' + m[1], (m[2] - 1) * 15 + (m[3] ? +m[3] - 1 : 9 + +m[4])] : null; };
  const finId = (lv, i) => { const s = i % 15; return i >= 0 && i < 90 ? 'f' + lv + 'u' + (Math.floor(i / 15) + 1) + '-' + (s < 10 ? 'p' + ld2(s + 1) : 't' + (s - 9)) : null; };
  // 'social:u1-L1' 這種 key：科目要跟單元字頭對得上
  const mmKey = (k, re) => { const m = /^(social|science):([un])(\d{1,2})-(.+)$/.exec(k); if (!m || SUBJ_OF[m[2]] !== m[1]) return null; const r = re.exec(m[4]); return r ? { u: m[2] + m[3], n: +r[1] } : null; };
  // 動畫段名 ↔ A 組第幾格：A～Z＝0～25、AA＝26、AB＝27…（舊版只認 0～25，後面的格子存、合併都原樣留著）
  const animSlot = c => [...c].reduce((n, x) => n * 26 + x.charCodeAt(0) - 64, 0) - 1;
  const animId = i => (i < 26 ? '' : String.fromCharCode(64 + Math.floor(i / 26))) + String.fromCharCode(65 + i % 26);
  function pgFromLocal(L) {
    L = obj(L); const F = {}, V = {}, setF = (g, i) => { if (i >= 0 && PG_GRP.test(g)) (F[g] = F[g] || []).push(i); }, setV = (g, i, v) => { if (i >= 0 && i < PG_VSLOT && PG_GRP.test(g)) (V[g] = V[g] || [])[i] = v; };
    Object.keys(obj(obj(L.comic).seen)).forEach(id => setF('C', comicSlot(id)));
    Object.keys(obj(obj(L.anim).seen)).forEach(c => { if (/^[A-Z]{1,2}$/.test(c) && L.anim.seen[c]) setF('A', animSlot(c)); });
    const wr = obj(L.writing);
    Object.keys(obj(wr.t)).forEach(id => { const m = /^t(\d{2,3})$/.exec(id); if (m && obj(wr.t[id]).done) setF('T', m[1] - 1); });
    Object.keys(obj(wr.l)).forEach(id => { const m = /^L(\d\d)$/.exec(id), r = obj(wr.l[id]); if (!m) return; if (r.done) setF('K', m[1] - 1); if (+r.n > 0) setV('W', m[1] - 1, pairV(r.best, r.n)); });
    const gp = obj(L.gept);
    Object.keys(obj(gp.best)).forEach(id => { const m = /^([eia])-([LR]\d)-(\d\d)$/.exec(id), p = num(obj(gp.best[id]).p, null); if (m && p != null) setV('G' + m[1] + m[2], m[3] - 1, sc(p)); });
    Object.keys(obj(gp.task)).forEach(id => { const m = /^([eia])-([SW]\d)-(\d\d)$/.exec(id); if (m && gp.task[id]) setF('S' + m[1] + m[2], m[3] - 1); });
    const mocks = {}; (Array.isArray(gp.mock) ? gp.mock : []).forEach(r => { const m = /^([eia])-M-(\d\d)$/.exec(r && r.id), t = Math.floor(num(r && r.t, 0) / 1000); if (m && t > 0) mocks[m[1] + m[2] + '.' + t] = [m[1] + m[2], t, r.lc, r.ln, r.rc, r.rn, r.L, r.R].map((v, i) => (i < 2 ? v : i3(v))).concat([r.pass ? 1 : 0]); });
    const E = {}, ex = obj(L.exam);
    Object.keys(ex).forEach(k => { const m = /^(social|science):(.+)$/.exec(k), r = obj(ex[k]); if (!m || !EX_LOCAL.test(m[2]) || SUBJ_OF[m[2].replace(/^mock-/, '').charAt(0)] !== m[1] || !(+r.n > 0)) return; E[exCode(m[2])] = [sc(r.best), sc(r.last), Math.floor(num(r.at, 0) / 3600e3)]; });
    Object.keys(obj(L.lit)).forEach(k => { const x = mmKey(k, /^L(\d)$/), r = obj(L.lit[k]); if (x && +r.n > 0) setV('L' + x.u, x.n - 1, sc(r.best)); });
    Object.keys(obj(L.cards)).forEach(k => { const x = mmKey(k, /^(\d{2})$/); if (x && L.cards[k]) setF('F' + x.u, x.n - 1); });
    const wl = obj(L.wordLv); Object.keys(wl).forEach(u => { if (/^[a-z]{2,4}$/.test(u)) [1, 2, 3].forEach(d => { const n = Math.floor(num(obj(wl[u])[d], 0)); if (n > 0) setV('V' + u, d - 1, Math.min(99, n)); }); });
    const zp = (g, i, r) => { r = obj(r); if (+r.n > 0) setV(g, i, pairV(r.best, r.n)); };
    Object.keys(obj(L.zhRead)).forEach(id => { const m = /^zh([1-4])-(\d\d)$/.exec(id); if (m) zp('Z' + m[1], m[2] - 1, L.zhRead[id]); });
    Object.keys(obj(L.zhIdiom)).forEach(id => { let m; if ((m = /^cy(\d{3})$/.exec(id))) zp(+m[1] <= 200 ? 'I' : 'Ib', (m[1] - 1) % 200, L.zhIdiom[id]); else if ((m = /^cy([ru])(\d\d)$/.exec(id))) zp('I' + m[1], m[2] - 1, L.zhIdiom[id]); else if (id === 'cyall') zp('Ia', 0, L.zhIdiom[id]); });
    Object.keys(obj(L.geoQ)).forEach(id => { const s = geoSlot(id), n = Math.floor(num(L.geoQ[id], 0)); if (s && n >= 1) setF('Q' + s[0] + '1', s[1]); if (s && n >= 2) setF('Q' + s[0] + '2', s[1]); });
    { const c = obj(obj(L.mg).c); Object.keys(c).forEach(id => { const s = mgSlot(id), n = Math.floor(num(c[id], 0)); if (n >= 2) setF('Ms2', s); }); }
    // 英文閱讀（2026-11-24）：不能跳篇 → 只同步「照順序完成到第幾篇」p 一個整數＝v 群組 'R' 第 0 格（合併每格取大），約 5 B（smoke 最壞情況有算）。每篇次數、鎖、每題 ok 只留本機
    { const p = Math.floor(num(obj(L.er).p, 0)); if (p > 0) setV('R', 0, Math.min(999, p)); }
    // 🤖 機器人實驗室（2026-12-02，AI_LAB_SPEC §10）：kids_lab.s 每關星星 → f 旗標三層 'Bs1'／'Bs2'／'Bs3'（第 i 格＝關號−1；≥1／≥2／≥3 顆星；合併＝聯集＝每關取大）。
    //   100 關全 3 星約 75 B（smoke 最壞情況有算）；best、t 只留本機
    { const s = obj(obj(L.lab).s); Object.keys(s).forEach(k => { const n = /^\d{1,3}$/.test(k) ? +k : 0, v = Math.min(3, Math.floor(num(s[k], 0))); if (n >= 1 && n <= 100) for (let j = 1; j <= v; j++) setF('Bs' + j, n - 1); }); }
    // ⭐ 國語、AI 小課堂每題答對過幾次（2026-12-03，zokSlot／aiSlot）
    [L.zhRead, L.zhIdiom].forEach(o => Object.keys(obj(o)).forEach(aid => { const ok = obj(obj(o[aid]).ok); Object.keys(ok).forEach(qid => { const s = zokSlot(aid, qid), n = Math.min(2, Math.floor(num(ok[qid], 0))); for (let j = 1; s && j <= n; j++) setF(s[0] + j, s[1]); }); }));
    Object.keys(obj(L.labOk)).forEach(id => { const s = aiSlot(id), n = Math.min(2, Math.floor(num(L.labOk[id], 0))); for (let j = 1; s >= 0 && j <= n; j++) setF('Ya' + j, s); });
    { const ok = obj(obj(L.fin).ok); Object.keys(ok).forEach(id => { const s = finSlot(id), n = Math.min(2, Math.floor(num(ok[id], 0))); for (let j = 1; s && j <= n; j++) setF(s[0] + j, s[1]); }); }   // ⭐ 財商（finSlot）
    // 📚 教科書版本（2026-12-04）：ke_settings.tbv（5 科版本碼）＋tbn（每科改過幾次）→ v 群組 'Xb' 第 i 格＝次數×4＋版本碼；合併每格取大＝改比較多次的那台勝。最壞 ',Xb=' 14 B
    { const s = obj(L.tbv), n = Array.isArray(s.tbn) ? s.tbn : []; for (let i = 0; i < 5; i++) { const v = Math.min(322, Math.max(0, Math.floor(num(n[i], 0)))) * 4 + Math.max(0, TBV.indexOf(String(s.tbv || '').charAt(i))); if (v > 0) setV('Xb', i, v); } }
    const f = {}, v = {}; Object.keys(F).forEach(g => { f[g] = bitStr(F[g]); }); Object.keys(V).forEach(g => { v[g] = cellStr(Array.from(V[g])); });
    return normPg({ f: pgJoin(f), v: pgJoin(v), e: exClose(E), m: mockClose(mocks) });
  }
  // 合併結果 → 本機：只會補上、變大，不刪本機任何東西（作文內容、開放題、時間、_seen 都留著）。回 {key 名: 新物件}（沒變的不回）
  function pgApply(pg, L) {
    pg = normPg(pg); L = obj(L); const out = {}, cl = x => JSON.parse(JSON.stringify(obj(x)));
    const F = {}, V = {}; Object.entries(unpack(pg.f)).forEach(([g, s]) => { F[g] = bitsOf(s); }); Object.entries(unpack(pg.v)).forEach(([g, s]) => { V[g] = cellsOf(s); });
    // 沒東西補進去的空節就不建（本機原本沒有 task:{} 就不要多寫一個）
    const up = (r, best, n) => { if (!(num(r.best, -1) >= best)) r.best = best; if (n != null && !(+r.n >= n)) r.n = n; return r; };   // 只往上補（本機已經比較大就不動）
    const put = (k, before, after) => { Object.keys(after).forEach(f => { const v = after[f]; if (v && typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length && !(f in before)) delete after[f]; }); if (canon(before) !== canon(after)) out[k] = after; };
    // 漫畫：看過的話；「下一話」被別台看掉了就往後找（目錄順序＝v1e1…v7e6）
    { const c = cl(L.comic), seen = obj(c.seen); c.seen = seen; (F.C || []).forEach(i => { const id = comicId(i); if (!seen[id]) seen[id] = 1; });
      if (Object.keys(seen).length && (c.next == null || seen[c.next])) { let nx = ''; for (let i = 0; i < COMIC_EPS; i++) { const id = comicId(Math.floor(i / 6) * 9 + i % 6); if (!seen[id]) { nx = id; break; } } c.next = nx; }
      put('comic', obj(L.comic), c); }
    { const a = cl(L.anim); a.seen = obj(a.seen); (F.A || []).forEach(i => { const ch = animId(i); if (!a.seen[ch]) a.seen[ch] = 1; }); put('anim', obj(L.anim), a); }
    { const w = cl(L.writing); w.t = obj(w.t); w.l = obj(w.l);
      (F.T || []).forEach(i => { const id = 't' + ld2(i + 1); if (!obj(w.t[id]).done) w.t[id] = Object.assign(obj(w.t[id]), { done: 1 }); });
      (F.K || []).forEach(i => { const id = 'L' + ld2(i + 1); if (i < 99 && !obj(w.l[id]).done) w.l[id] = Object.assign(obj(w.l[id]), { done: 1 }); });
      (V.W || []).forEach((v, i) => { const p = pairOf(v), id = 'L' + ld2(i + 1); if (!p || i > 98) return; w.l[id] = up(obj(w.l[id]), p[0], p[1]); });
      put('writing', obj(L.writing), w); }
    { const g = cl(L.gept); g.best = obj(g.best); g.task = obj(g.task);
      Object.keys(V).forEach(k => { const m = /^G([eia])([LR]\d)$/.exec(k); if (m) V[k].forEach((v, i) => { const id = m[1] + '-' + m[2] + '-' + ld2(i + 1); if (v != null && i < 99 && !(num(obj(g.best[id]).p, -1) >= v)) g.best[id] = { p: v }; }); });
      Object.keys(F).forEach(k => { const m = /^S([eia])([SW]\d)$/.exec(k); if (m) F[k].forEach(i => { const id = m[1] + '-' + m[2] + '-' + ld2(i + 1); if (i < 99 && !g.task[id]) g.task[id] = { t: 0 }; }); });
      const have = new Set((Array.isArray(g.mock) ? g.mock : []).map(r => r && r.id + '.' + Math.floor(num(r.t, 0) / 1000)));
      const add = Object.values(mockOpen(pg.m)).filter(r => !have.has(r[0].charAt(0) + '-M-' + r[0].slice(1) + '.' + r[1])).map(r => ({ id: r[0].charAt(0) + '-M-' + r[0].slice(1), t: r[1] * 1000, lc: r[2], ln: r[3], rc: r[4], rn: r[5], L: r[6], R: r[7], pass: !!r[8] }));
      if (add.length) g.mock = (Array.isArray(g.mock) ? g.mock : []).concat(add).sort((a, b) => num(a && a.t, 0) - num(b && b.t, 0)).slice(-60);
      put('gept', obj(L.gept), g); }
    { const x = cl(L.exam), E = exOpen(pg.e);
      Object.keys(E).forEach(id0 => { const id = exFull(id0), k = SUBJ_OF[id.replace(/^mock-/, '').charAt(0)] + ':' + id, s = E[id0], r = obj(x[k]), lh = Math.floor(num(r.at, 0) / 3600e3);
        if (!(+r.n > 0)) { x[k] = { best: s[0], last: s[1], n: 1, at: s[2] * 3600e3 }; return; }
        const o = Object.assign({}, r, { best: Math.max(sc(r.best), s[0]) });
        if (s[2] > lh) Object.assign(o, { last: s[1], at: s[2] * 3600e3 }); else if (s[2] === lh && s[1] > sc(r.last)) o.last = s[1];
        x[k] = o; });
      if (Object.keys(E).length) put('exam', obj(L.exam), x); }
    { const x = cl(L.lit); Object.keys(V).forEach(k => { const m = /^L([un]\d{1,2})$/.exec(k); if (m) V[k].forEach((v, i) => { if (v == null || i > 8) return; const id = SUBJ_OF[m[1].charAt(0)] + ':' + m[1] + '-L' + (i + 1), r = obj(x[id]); x[id] = +r.n > 0 ? up(r, v) : Object.assign(r, { best: v, n: 1, at: 0 }); }); });
      put('lit', obj(L.lit), x); }
    { const x = cl(L.cards); Object.keys(F).forEach(k => { const m = /^F([un]\d{1,2})$/.exec(k); if (m) F[k].forEach(i => { const id = SUBJ_OF[m[1].charAt(0)] + ':' + m[1] + '-' + ld2(i + 1); if (i < 99 && !x[id]) x[id] = 1; }); }); put('cards', obj(L.cards), x); }
    { const x = cl(L.wordLv); Object.keys(V).forEach(k => { const m = /^V([a-z]{2,4})$/.exec(k); if (m) V[k].slice(0, 3).forEach((v, i) => { if (v == null) return; const c = x[m[1]] = obj(x[m[1]]); if (!(num(c[i + 1], 0) >= v)) c[i + 1] = v; }); }); put('wordLv', obj(L.wordLv), x); }
    const zApply = (key, grpId) => { const x = cl(L[key]); Object.keys(V).forEach(k => { const toId = grpId(k); if (toId) V[k].forEach((v, i) => { const p = pairOf(v), id = toId(i); if (!p || !id) return; const r = x[id]; if (r && typeof r === 'object') up(r, p[0], p[1]); else x[id] = { best: p[0], n: p[1], at: 0 }; }); }); put(key, obj(L[key]), x); };
    zApply('zhRead', k => { const m = /^Z([1-4])$/.exec(k); return m && (i => 'zh' + m[1] + '-' + ld2(i + 1)); });
    zApply('zhIdiom', k => (k === 'I' ? i => 'cy' + String(i + 1).padStart(3, '0') : k === 'Ib' ? i => (i < 100 ? 'cy' + (i + 201) : null) : /^I[ru]$/.test(k) ? i => 'cy' + k.charAt(1) + ld2(i + 1) : k === 'Ia' ? i => (i ? null : 'cyall') : null));
    { const x = cl(L.geoQ); Object.keys(F).forEach(k => { const m = /^Q([mtw])([12])$/.exec(k); if (m) F[k].forEach(i => { const id = geoId(m[1], i); if (i < 280 && !(num(x[id], 0) >= +m[2])) x[id] = +m[2]; }); }); put('geoQ', obj(L.geoQ), x); }
    { const x = cl(L.mg); x.c = obj(x.c); (F.Ms2 || []).forEach(i => { const id = mgId(i); if (id && !(num(x.c[id], 0) >= 2)) x.c[id] = 2; }); put('mg', obj(L.mg), x); }
    { const p = (V.R || [])[0]; if (p > 0) { const x = cl(L.er); if (!(num(x.p, 0) >= p)) x.p = p; put('er', obj(L.er), x); } }   // 只補 p；閱讀頁打開時 EnReading.syncIn 再把前 p 篇補成完成
    { const x = cl(L.lab); x.s = obj(x.s); [1, 2, 3].forEach(j => (F['Bs' + j] || []).forEach(i => { if (i < 100 && !(num(x.s[i + 1], 0) >= j)) x.s[i + 1] = j; })); put('lab', obj(L.lab), x); }   // 機器人實驗室星星只往上補；best、t 不動
    // ⭐ 國語每題答對次數 → <篇>.ok.<題>、AI 小課堂 → kids_lab_ok['<課>|<題>']：只往上補（接在 zApply 的結果後面）
    { const x = { zhRead: cl(out.zhRead || L.zhRead), zhIdiom: cl(out.zhIdiom || L.zhIdiom) };
      Object.keys(F).forEach(g => { const m = /^(N[zy][1-4]|Nr|Nc\d)([12])$/.exec(g); if (m) F[g].forEach(i => { const t = zokId(m[1], i); if (!t) return; const r = obj(x[t[0]][t[1]]), ok = obj(r.ok); if (!(num(ok[t[2]], 0) >= +m[2])) { ok[t[2]] = +m[2]; r.ok = ok; x[t[0]][t[1]] = r; } }); });
      ['zhRead', 'zhIdiom'].forEach(k => put(k, obj(L[k]), x[k])); }
    { const x = cl(L.labOk); [1, 2].forEach(j => (F['Ya' + j] || []).forEach(i => { const id = aiId(i); if (id && !(num(x[id], 0) >= j)) x[id] = j; })); put('labOk', obj(L.labOk), x); }
    // ⭐ 財商每題答對次數 → kids_fin_step.ok：只往上補；c／p 不動
    { const x = cl(L.fin), ok = x.ok = obj(x.ok); Object.keys(F).forEach(g => { const m = /^Yf([1-4])([12])$/.exec(g); if (m) F[g].forEach(i => { const id = finId(m[1], i); if (id && !(num(ok[id], 0) >= +m[2])) ok[id] = +m[2]; }); }); put('fin', obj(L.fin), x); }
    // 📚 教科書版本 → ke_settings.tbv／tbn：文件那格（次數×4＋版本碼）比本機大才換；ke_settings 其他欄位不動
    { const x = cl(L.tbv), n = Array.isArray(x.tbn) ? x.tbn.slice() : [], a = [], X = V.Xb || []; let ch = false;
      for (let i = 0; i < 5; i++) { const c = Math.max(0, TBV.indexOf(String(x.tbv || '').charAt(i))), k = Math.min(322, Math.max(0, Math.floor(num(n[i], 0)))), w = X[i];
        a[i] = TBV[c]; n[i] = k; if (w > k * 4 + c) { a[i] = TBV[w % 4]; n[i] = Math.floor(w / 4); ch = true; } }
      if (ch) { x.tbn = n; if (/^0+$/.test(a.join(''))) delete x.tbv; else x.tbv = a.join(''); put('tbv', obj(L.tbv), x); } }
    return out;
  }

  // ---- ke：英文 agg／learned 上傳時的壓縮寫法（2026-11-23，格式見檔頭；不升版：舊版裝置丟掉 ke、新版從本機補回）----
  // 程式裡（normalize／merge／compact 的結果、本機 ke_agg／ke_learned）照舊是完整物件；只有 PUT 出去的文件（packDoc）是壓縮的。
  const KE_ID = /^[-0-9a-z]+(:[-0-9a-z]+)+$/, KE_LS = /^\d{1,4}\/\d{1,4}$/, KE_ST = '.+*', KE_OLD_MS = 14 * 864e5, KE_TMAX = 8.64e15;
  // 常見的題型尾巴換成一個大寫字（只能往後加，不能改順序）
  const KE_TOK = ['type', 'speak', 'listen', 'zh2en', 'en2zh', 'extype', 'spell', 'gap1', 'gap2', 'reorder', 'choose', 'fill', 'filltype', 'dict', 'meaning', 'word'];
  const keOk = k => k.length <= 200 && KE_ID.test(k);
  // 前綴共用：跟上一筆一樣的前幾個字只寫長度（一個 base36 字，最多 35）
  const pre = (k, prev) => { let p = 0; while (p < 35 && p < k.length && k[p] === prev[p]) p++; return p; };
  // LZW（字串 → [0-9a-zA-Z_-]，可以直接放進 JSON）：'原長度36進位.內容'。第 i 個碼用 bitlen(字表初始大小＋i) 位元，編解碼兩邊算法一樣
  const Z_IN = '-0123456789:abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ=,.+*~/', Z_OUT = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_', Z_MAX = 4e6;
  const zMemo = new Map(), memo = (k, f) => { if (zMemo.has(k)) return zMemo.get(k); const v = f(); if (zMemo.size > 8) zMemo.clear(); zMemo.set(k, v); return v; };
  function zip(s) {
    if (!s) return '';
    return memo('z' + s, () => {
      const d = new Map(); for (let i = 0; i < Z_IN.length; i++) d.set(Z_IN[i], i);
      let n = Z_IN.length, i = 0, w = '', out = '', acc = 0, nb = 0;
      const put = c => { for (let b = 0, wd = 32 - Math.clz32(Z_IN.length + i++); b < wd; b++) { acc |= (c >> b & 1) << nb; if (++nb === 6) { out += Z_OUT[acc]; acc = nb = 0; } } };
      for (const ch of s) { if (!d.has(ch)) throw new Error('zip: bad char ' + ch); const wc = w + ch; if (d.has(wc)) w = wc; else { put(d.get(w)); d.set(wc, n++); w = ch; } }
      put(d.get(w)); if (nb) out += Z_OUT[acc];
      return s.length.toString(36) + '.' + out;
    });
  }
  // 解不開（壞掉、被截斷）回 ''＝當作沒有（不報錯）
  function unzip(z) {
    const m = /^([0-9a-z]{1,6})\.([0-9a-zA-Z_-]+)$/.exec(typeof z === 'string' ? z : ''); if (!m) return '';
    return memo('u' + z, () => {
      const len = parseInt(m[1], 36), src = m[2], d = Z_IN.split(''); if (!(len > 0 && len <= Z_MAX)) return '';
      let pos = 0, acc = 0, nb = 0, i = 0;
      const get = () => { let c = 0; for (let b = 0, wd = 32 - Math.clz32(Z_IN.length + i++); b < wd; b++) { if (!nb) { if (pos >= src.length) return -1; acc = Z_OUT.indexOf(src[pos++]); nb = 6; } c |= (acc & 1) << b; acc >>= 1; nb--; } return c; };
      let c = get(); if (c < 0 || c >= d.length) return '';
      let w = d[c], out = w;
      while (out.length < len) {
        c = get(); const e = c >= 0 && c < d.length ? d[c] : c === d.length ? w + w[0] : null; if (e == null) return '';
        out += e; d.push(w + e[0]); w = e;
      }
      return out.length === len && pos === src.length ? out : '';
    });
  }
  // agg：每題只上傳「答對過幾次（封頂 2）」：'.'＝答過、沒答對；'+'＝答對 1 次；'*'＝2 次以上（學過 2 次就不算、解鎖都只看這個）。
  //   題號照「最後一個 : 之前」分組（例 w:apple），組名前綴共用；組內每題＝尾巴（KE_TOK 的大寫字或原字）＋狀態字。
  //   答題次數 n、確切的答對次數 k、第一次答對的時間 fc 只留在本機 ke_agg（各主題正確率是那台自己的數字）。
  const keSt = g => Math.min(2, Math.max(int0(g && g.k), g && g.fc != null ? 1 : 0));
  function aggPack(agg) {
    const grp = new Map(), rest = {};
    Object.keys(agg).forEach(q => { if (!keOk(q)) { rest[q] = agg[q]; return; } const i = q.lastIndexOf(':'), G = q.slice(0, i); (grp.get(G) || grp.set(G, []).get(G)).push(q.slice(i + 1)); });
    let prev = ''; const out = [];
    [...grp.keys()].sort().forEach(G => {
      const p = pre(G, prev); prev = G;
      out.push(p.toString(36) + G.slice(p) + '=' + grp.get(G).sort().map(l => { const t = KE_TOK.indexOf(l); return (t >= 0 ? String.fromCharCode(65 + t) : l) + KE_ST[keSt(agg[G + ':' + l])]; }).join(''));
    });
    return { s: out.join(','), rest };
  }
  // 還原成 {n,k,fc}：fc 只是「答對過」的記號，用 cut（壓進 agg 的紀錄都 ≤ cut；跟本機合併取小，本機真的時間會留著）
  function aggUnpack(s, fc) {
    const o = {}; let prev = '';
    (s ? s.split(',') : []).forEach(r => {
      const e = r.indexOf('='); if (e < 1) return;
      const G = prev.slice(0, parseInt(r[0], 36) || 0) + r.slice(1, e); prev = G;
      r.slice(e + 1).replace(/([A-P]|[-0-9a-z]+)([.+*])/g, (_, l, st) => {
        const q = G + ':' + (/^[A-P]$/.test(l) ? KE_TOK[l.charCodeAt(0) - 65] : l), c = KE_ST.indexOf(st);
        if (keOk(q)) o[q] = c ? { n: c, k: c, fc } : { n: 1, k: 0 };
        return '';
      });
    });
    return o;
  }
  // learned：'前綴長度＋項目=a<學會時間 ms 36進位>[~分數]' 或 '=r<取消時間>'，逗號隔開。時間留到毫秒（stamp 的 +1 毫秒才比得出新舊）。
  //   只壓「還原後一模一樣」的（標準 ISO 時間、分數 n/m、沒有別的欄位）；其他照舊放在 learned 物件裡
  const kIso = t => new Date(t).toISOString();
  function lOne(v) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
    const ks = Object.keys(v).sort().join(), t = Date.parse(ks === 'removedAt' ? v.removedAt : v.at);
    if (!(t > 0 && t < KE_TMAX) || kIso(t) !== (ks === 'removedAt' ? v.removedAt : v.at)) return null;
    if (ks === 'removedAt') return 'r' + t.toString(36);
    if (ks === 'at') return 'a' + t.toString(36);
    return ks === 'at,score' && typeof v.score === 'string' && KE_LS.test(v.score) ? 'a' + t.toString(36) + '~' + v.score : null;
  }
  function lPack(L) {
    const rest = {}, out = []; let prev = '';
    Object.keys(L).sort().forEach(k => { const s = keOk(k) ? lOne(L[k]) : null; if (s == null) { rest[k] = L[k]; return; } const p = pre(k, prev); prev = k; out.push(p.toString(36) + k.slice(p) + '=' + s); });
    return { s: out.join(','), rest };
  }
  function lUnpack(s) {
    const o = {}; let prev = '';
    (s ? s.split(',') : []).forEach(r => {
      const e = r.indexOf('='); if (e < 1) return;
      const k = prev.slice(0, parseInt(r[0], 36) || 0) + r.slice(1, e); prev = k;
      const m = /^([ar])([0-9a-z]{1,11})(?:~(\d{1,4}\/\d{1,4}))?$/.exec(r.slice(e + 1)), t = m ? parseInt(m[2], 36) : 0;
      if (!m || !(t > 0 && t < KE_TMAX) || !keOk(k)) return;
      o[k] = m[1] === 'r' ? { removedAt: kIso(t) } : m[3] ? { at: kIso(t), score: m[3] } : { at: kIso(t) };
    });
    return o;
  }
  // 英文錯題墓碑最多留 MK_DEL（300）筆最新的（比照其他科；2026-11-23 以前沒有上限）
  function capDead(m) {
    const dead = Object.keys(m).filter(k => m[k] && m[k].d), ev = k => +evM(m[k]) || 0;
    if (dead.length > MK_DEL) dead.sort((a, b) => (ev(b) - ev(a)) || (a < b ? -1 : 1)).slice(MK_DEL).forEach(k => { delete m[k]; });
    return m;
  }
  // ---- pk：心智圖（mm、mmBlanks）、天平 eq、Scratch、數學年級 done.mg、地理 done.geo 上傳時的壓縮寫法（2026-11-26，格式見檔頭；不升版）----
  // 跟 ke 一樣：程式裡、本機照舊是完整物件，只有 PUT 出去的文件（packDoc）是壓縮的；normalize 解開併回原欄位。
  const t36 = v => v.toString(36), nn = v => Number.isSafeInteger(v) && v >= 0, p36 = s => (/^[0-9a-z]{1,11}$/.test(s) ? parseInt(s, 36) : NaN);
  // 'key=值;key=值'（key 排序；share：key 前綴共用，第一個字＝跟上一個一樣的前幾個字）。key 有 bad 裡的字、val 回 null 的放 rest（照原寫法）
  function kvP(o, val, share, bad) {
    const rest = {}, out = []; let prev = '';
    Object.keys(o).sort().forEach(k => { const v = bad.test(k) ? null : val(o[k]); if (v == null) { rest[k] = o[k]; return; } const p = share ? pre(k, prev) : 0; prev = k; out.push((share ? t36(p) : '') + k.slice(p) + '=' + v); });
    return { s: out.join(';'), rest };
  }
  // 解不開的那筆略過（不報錯）
  function kvU(s, share, val) {
    const o = {}; let prev = '';
    (typeof s === 'string' && s ? s.split(';') : []).forEach(r => { const e = r.indexOf('='); if (e < 1) return; const k = share ? prev.slice(0, parseInt(r[0], 36) || 0) + r.slice(1, e) : r.slice(0, e); prev = k; const v = val(r.slice(e + 1)); if (k && v != null) o[k] = v; });
    return o;
  }
  const empty = x => !Object.keys(x).length;
  // mmBlanks 紀錄：'ok,wrong,st,' → 36 進位 (ok×100＋wrong)×3＋st；旗標 'm<次數>,' → '+'＋次數
  const recP = r => { if (r.charAt(0) === 'm') return '+' + t36(+r.slice(1, -1)); const p = r.split(','); return t36((+p[0] * 100 + +p[1]) * 3 + +p[2]); };
  const recU = s => {
    if (s.charAt(0) === '+') { const n = p36(s.slice(1)); return n >= 1 ? 'm' + n + ',' : null; }
    const v = p36(s); if (!(v >= 0)) return null; const st = v % 3, x = (v - st) / 3, w = x % 100;
    return (x - w) / 100 + ',' + w + ',' + st + ',';
  };
  const BL_BAD = /[;=|]/, KV_BAD = /[;=]/;
  const blU = s => { const p = typeof s === 'string' ? s.split('|') : []; return p.length === 3 && p36(p[0]) >= 0 ? { sess: p36(p[0]), w: kvU(p[1], false, recU), a: kvU(p[2], true, recU) } : null; };
  // mm：'unlocked|關數值,…|關時間,…|lastPassAt|reviewStep'（關＝1～9 一個字＋36 進位）
  const lvP = o => Object.keys(o).sort().map(k => k + t36(o[k])).join(',');
  const lvU = s => { const o = {}; (s ? s.split(',') : []).forEach(r => { const v = p36(r.slice(1)); if (/^[1-9]$/.test(r.charAt(0)) && v >= 0) o[r.charAt(0)] = v; }); return o; };
  const mmP = p => ([p.unlocked, p.lastPassAt, p.reviewStep].concat(Object.values(p.best), Object.values(p.passedAt)).every(nn) ? [p.unlocked, lvP(p.best), lvP(p.passedAt), t36(p.lastPassAt), t36(p.reviewStep)].join('|') : null);
  const mmU = s => { const p = typeof s === 'string' ? s.split('|') : []; return p.length === 5 ? { unlocked: +p[0], best: lvU(p[1]), passedAt: lvU(p[2]), lastPassAt: p36(p[3]), reviewStep: p36(p[4]) } : null; };
  // eq：'at|<own 0/1><t>~題目;…|<刪除時間>~題目;…'；題目有 | ; ~ 或數字不是非負整數 → 整份照原寫法
  const eqP = e => {
    if (e.items.map(it => it.q).concat(Object.keys(e.del)).some(q => /[|;~]/.test(q)) || ![e.at].concat(e.items.map(it => it.t), Object.values(e.del)).every(nn)) return null;
    return t36(e.at) + '|' + e.items.map(it => (it.own ? '1' : '0') + t36(it.t) + '~' + it.q).join(';') + '|' + Object.keys(e.del).map(q => t36(e.del[q]) + '~' + q).join(';');
  };
  const eqU = s => {
    const p = typeof s === 'string' ? s.split('|') : [], items = [], del = {}; if (p.length !== 3) return null;
    (p[1] ? p[1].split(';') : []).forEach(r => { const i = r.indexOf('~'), t = p36(r.slice(1, i)); if (i > 1 && t >= 0 && /^[01]$/.test(r.charAt(0))) items.push({ q: r.slice(i + 1), own: r.charAt(0) === '1', t }); });
    (p[2] ? p[2].split(';') : []).forEach(r => { const i = r.indexOf('~'), t = p36(r.slice(0, i)); if (i > 0 && t >= 0) del[r.slice(i + 1)] = t; });
    return { at: p36(p[0]) || 0, items, del };
  };
  const isoP = v => { const t = Date.parse(v); return t > 0 && t < KE_TMAX && kIso(t) === v ? t36(t) : null; }, isoU = s => { const t = p36(s); return t > 0 && t < KE_TMAX ? kIso(t) : null; };
  const intP = v => (nn(v) ? t36(v) : null), intU = s => { const v = p36(s); return v >= 0 ? v : null; };
  // 整理過的文件 → { pk, rest }：rest＝寫不進 pk、照原寫法留在原欄位的
  function pkPack(d) {
    const pk = {}, bl = {}, mm = {}, blR = {}, mmR = {}, dn = obj(d.done), doneR = Object.assign({}, dn);
    Object.keys(obj(d.mmBlanks)).forEach(k => { const u = d.mmBlanks[k], w = kvP(obj(u.w), recP, false, BL_BAD), a = kvP(obj(u.a), recP, true, BL_BAD);
      if (nn(u.sess) && empty(w.rest) && empty(a.rest)) bl[k] = t36(u.sess) + '|' + w.s + '|' + a.s; else blR[k] = u; });
    Object.keys(obj(d.mm)).forEach(k => { const s = mmP(d.mm[k]); if (s) mm[k] = s; else mmR[k] = d.mm[k]; });
    if (!empty(bl)) pk.bl = bl; if (!empty(mm)) pk.mm = mm;
    const sc = kvP(obj(d.scratch), isoP, true, KV_BAD); if (sc.s) pk.sc = sc.s;
    ['mg', 'geo'].forEach(s => { const x = kvP(obj(dn[s]), intP, true, KV_BAD); if (x.s) pk[s] = x.s; doneR[s] = x.rest; });
    const rest = { mmBlanks: blR, mm: mmR, scratch: sc.rest, done: doneR }, e = d.eq && eqP(d.eq);
    if (e) pk.eq = e; else rest.eq = d.eq;
    return { pk, rest };
  }
  // pk 解開成跟原欄位一樣的形狀（還沒整理；normalize 用原欄位的整理＋合併規則併進去）
  function pkUnpack(pk) {
    const p = obj(pk), each = (x, f) => { const o = {}; Object.keys(obj(x)).forEach(k => { const v = f(x[k]); if (v) o[k] = v; }); return o; };
    return { mmBlanks: each(p.bl, blU), mm: each(p.mm, mmU), eq: p.eq ? eqU(p.eq) : null, scratch: kvU(p.sc, true, isoU), done: { mg: kvU(p.mg, true, intU), geo: kvU(p.geo, true, intU) } };
  }
  // normalize 用：pk 解開併回原欄位（原欄位也有的，照各欄位的合併規則；兩邊一樣＝結果不變）
  function pkMerge(d) {
    const u = pkUnpack(d.pk), o = Object.assign({}, d); delete o.pk;
    o.mm = mergeSection(section(d.mm, normProg), section(u.mm, normProg), mergeProg);
    o.mmBlanks = mergeSection(section(d.mmBlanks, normBl), section(u.mmBlanks, normBl), mergeBl);
    if (u.eq) o.eq = mergeEq(d.eq, u.eq);
    o.scratch = mergeSection(normScr(d.scratch), normScr(u.scratch), earliest);
    o.done = mergeDone(d.done, u.done);
    return o;
  }
  // 舊版裝置（看不懂 pk）寫過：文件沒有 pk，但原欄位有東西
  const pkOldWrote = r => !r.pk && (['mm', 'mmBlanks', 'scratch'].some(k => !empty(obj(r[k]))) || (Array.isArray(obj(r.eq).items) && r.eq.items.length > 0) || !empty(obj(obj(r.eq).del)) || !empty(obj(obj(r.done).mg)) || !empty(obj(obj(r.done).geo)));

  // 上傳用的文件：agg、learned 壓進 ke；mm、mmBlanks、eq、scratch、done.mg／geo 壓進 pk。remote＝伺服器上那份（原樣）：
  //   舊版裝置寫過（ke：有 agg／learned、沒有 ke；pk：原欄位有東西、沒有 pk）→ ke.o／pk.o＝現在。KE_OLD_MS（14 天）內舊寫法也整份寫一份：
  //   舊版那台看得到全部（學會、學過 2 次、過關…都一致），也不會因為「本機有、文件沒有」每次都 PUT、跟新版來回蓋。
  //   加起來超過 MAX_BYTES 就只寫壓縮的（舊版那台只看得到自己的；它 PUT 時丟掉 ke／pk，新版下次同步補回）。14 天沒再看到舊版就不寫舊寫法了。
  // 舊版裝置最近一次出現在同步紀錄的時間（ke.o／pk.o，或這份文件就是舊版寫的＝now）：seen＝看不懂 ke 的、pSeen＝看不懂 pk 的
  function oldAt(remote, now) {
    const r = obj(remote), ro = num(obj(r.ke).o, 0), po = num(obj(r.pk).o, 0);
    return { seen: Math.max(ro <= now + 864e5 ? ro : 0, !r.ke && (Object.keys(obj(r.agg)).length || Object.keys(obj(r.learned)).length) ? now : 0),
      pSeen: Math.max(po <= now + 864e5 ? po : 0, pkOldWrote(r) ? now : 0) };
  }
  // 12-08c 非英文預算（Yoda 12-08，12-07c 方案 P1 有保險的版本）：BUDGET＝MAX_BYTES/4（128,000 B，沒放寬）。
  //   14 天內同步紀錄裡看過舊版裝置＝照舊量原寫法；都沒看過＝量上傳的樣子（wire）。量的是英文（log／agg／learned／英文錯題）以外、錯題只算財商（其他科錯題另有上限：每科 300 題＋900 KB 保險）。
  //   保險：有舊版裝置、原寫法超過 BUDGET → 不替舊版多寫一份原寫法（packDoc；舊版只看得到自己的，它 PUT 時丟掉 pk，新版下次同步補回＝跟放不進 MAX_BYTES 時一樣）
  const BUDGET = MAX_BYTES / 4;
  const nonEn = d => Object.assign({}, d, { log: [], cut: 0, agg: {}, learned: {}, mistakes: {}, mk: obj(d.mk).finance ? { finance: d.mk.finance } : {} });
  function budget(doc, remote, now) {
    const d = normalize(doc), a = oldAt(remote, now), old = [a.seen, a.pSeen].some(t => t > 0 && now - t < KE_OLD_MS), n = nonEn(d), b = old ? bytes(n) : bytes(packDoc(n, null, now));
    return { old, form: old ? 'plain' : 'wire', bytes: b, limit: BUDGET, ok: b <= BUDGET };
  }
  function packDoc(d, remote, now) {
    const { seen, pSeen } = oldAt(remote, now);
    const A = aggPack(obj(d.agg)), L = lPack(obj(d.learned)), ke = {}, P = pkPack(d);
    if (A.s) ke.a = zip(A.s); if (L.s) ke.l = zip(L.s);
    let out = Object.assign({}, d, { agg: A.rest, learned: L.rest, ke }, P.rest, { pk: P.pk });
    if (!('eq' in P.rest)) delete out.eq;
    if ('mk' in d) out.mk = mkUp(d.mk);   // 12-08c：每科最新 300 題沒畢業的＋墓碑；財商不帶題目字
    if (seen > 0 && now - seen < KE_OLD_MS) { ke.o = seen; const both = Object.assign({}, out, { agg: d.agg, learned: d.learned }); if (bytes(both) <= MAX_BYTES) out = both; }
    if (pSeen > 0 && now - pSeen < KE_OLD_MS) { P.pk.o = pSeen; const both = Object.assign({}, out, { mm: d.mm, mmBlanks: d.mmBlanks, eq: d.eq, scratch: d.scratch, done: d.done }); if (bytes(both) <= MAX_BYTES && bytes(nonEn(d)) <= BUDGET) out = both; }
    return upFit(out);
  }

  // 整理成 v7：補 r、去重、排序；t ≤ cut 的舊紀錄只保留「答對過」到 agg；新欄位缺了就是空的（讀舊文件不會壞）
  // 2026-11-23：壓縮的 ke（agg、learned）解開併回完整物件；結果裡沒有 ke（上傳前才 packDoc）
  function normalize(doc) {
    const d0 = obj(doc), d = d0.pk ? pkMerge(d0) : d0, cut = +d.cut || 0, ke = obj(d.ke), agg = mergeAgg(obj(d.agg), aggUnpack(unzip(ke.a), cut > 0 ? cut : KE_TMAX)), seen = new Map();
    (Array.isArray(d.log) ? d.log : []).forEach(e0 => {
      if (!e0 || !e0.id || !isFinite(+e0.t)) return;
      const e = e0.r ? e0 : Object.assign({}, e0, { r: rid(e0) });
      if (e.t <= cut) { addFc(agg, e); return; }
      const p = seen.get(e.r); if (!p || canon(e) > canon(p)) seen.set(e.r, e);
    });
    const o = { v: VERSION, cut, log: [...seen.values()].sort(cmpLog), agg, learned: mergeMap(obj(d.learned), lUnpack(unzip(ke.l)), evL), mistakes: capDead(mergeMap(obj(d.mistakes), {}, evM)),
      mm: section(d.mm, normProg), mmBlanks: section(d.mmBlanks, normBl), eq: normEq(d.eq), scratch: normScr(d.scratch), ctr: normCtr(d.ctr), mk: normMk(d.mk), done: docDone(d.done), dd: normDd(d.dd), dg: normDg(d.dg) };
    const pg = normPg(d.pg); if (Object.keys(pg).length) o.pg = pg;   // 沒有就不放（舊文件、舊測試的形狀不變）
    const du = normDu(d.du); if (Object.keys(du).length) o.du = du;   // 12-11a：同上
    return o;
  }
  function merge(a, b) {
    a = normalize(a); b = normalize(b);
    const cut = Math.max(a.cut, b.cut);
    return normalize({ cut, log: a.log.concat(b.log), agg: mergeAgg(a.agg, b.agg), learned: mergeMap(a.learned, b.learned, evL), mistakes: mergeKeMk(a.mistakes, b.mistakes),
      mm: mergeSection(a.mm, b.mm, mergeProg), mmBlanks: mergeSection(a.mmBlanks, b.mmBlanks, mergeBl), eq: mergeEq(a.eq, b.eq),
      scratch: mergeSection(a.scratch, b.scratch, earliest), ctr: mergeSection(a.ctr, b.ctr, mergeCtr), mk: mergeMk(a.mk, b.mk), done: mergeDone(a.done, b.done), dd: mergeDd(a.dd, b.dd), dg: mergeDg(a.dg, b.dg), pg: mergePg(a.pg, b.pg), du: mergeDu(a.du, b.du) });
  }
  // 太大就把最舊的 1/4 壓進 agg（保留每題第一次答對的時間），重複到夠小（2026-11-23 起量的是上傳的樣子 packDoc）
  function compact(doc, maxBytes) {
    let d = normalize(doc); const lim = maxBytes || MAX_BYTES;
    while (d.log.length > 50 && bytes(d) > lim && bytes(packDoc(d, null, 0)) > lim) {   // 完整物件放得下，壓縮的一定也放得下：先比便宜的
      const cutT = d.log[Math.ceil(d.log.length / 4) - 1].t, agg = JSON.parse(JSON.stringify(d.agg));
      d.log.forEach(e => { if (e.t > cutT) return; const g = agg[e.id] || (agg[e.id] = { n: 0, k: 0 }); g.n++; if (e.ok) { g.k++; if (g.fc == null || e.t < g.fc) g.fc = e.t; } });
      d = normalize(Object.assign({}, d, { cut: Math.max(d.cut, cutT), agg }));
    }
    return d;
  }
  // 答對過的題號：紀錄裡 ok 的＋agg 有 fc 的（解鎖狀態從這裡算）
  function correctIds(doc) { const d = normalize(doc), s = new Set(); d.log.forEach(e => { if (e.ok) s.add(e.id); }); Object.keys(d.agg).forEach(q => { if (d.agg[q].fc != null) s.add(q); }); return s; }

  // 同步一次：GET → 合併 → 本機有變就寫回 → 跟遠端不同才 PUT（If-Match；被別台搶先就重來）
  // io = {get(code) → {doc,etag,notModified?}|null, put(code,doc,etag) → {conflict?}, readLocal() → doc, writeLocal(doc)}
  // opts（2026-10-19 自動同步）：
  //   tries：最多試幾次（預設 4＝第一次＋衝突後最多重試 3 次）
  //   lazy：第一次 GET 回「伺服器沒變」（notModified）就直接結束，不合併（輪詢用；本機沒有待上傳的變動才可以用）
  //   cached：{doc,etag} 上次跟伺服器對到的版本。第一次不 GET，直接拿它合併後 PUT（If-Match 它的 etag）；被別台改過（412）才 GET 重來
  //   strip：上傳前改文件（國中分區：拿掉已進分區的項目；2026-12-03）
  //   lax：比「要不要 PUT」以前，兩邊都先照它拿掉（國中分區）→ 只差「該拿掉的還沒拿掉」就不重寫，等下次真的有新東西一起拿掉（不然跟還沒更新的裝置會一直互相改寫）
  async function syncOnce(io, code, opts) {
    opts = opts || {};
    const tries = opts.tries || 4; let puts = 0, changedLocal = false, pre = opts.cached && opts.cached.doc ? opts.cached : null;
    for (let i = 0; i < tries; i++) {
      const remote = pre || await io.get(code); pre = null;
      if (!remote) return { ok: false, notFound: true, puts, changedLocal };
      if (opts.lazy && i === 0 && remote.notModified) return { ok: true, notModified: true, puts, changedLocal };
      // opts.fix（sync.js）：遠端文件合併前先整理（scratch 拿掉帳號前綴）；下面「要不要 PUT」比的是沒整理的 rdoc → 雲端還有舊 key 就寫回新格式一次
      const rdoc = normalize(remote.doc), merged = compact(merge(io.readLocal(), opts.fix ? opts.fix(rdoc) : rdoc));
      // 寫回本機前再跟「現在的本機」合一次，期間新增的作答不會被蓋掉
      const fresh = compact(merge(io.readLocal(), merged));
      if (canon(fresh) !== canon(normalize(io.readLocal()))) { io.writeLocal(fresh); changedLocal = true; }
      // 比「上傳的樣子」：agg 在文件裡只有封頂的次數，本機比較準的數字不算新東西（不然每次都 PUT）
      // opts.strip（國中分區，sync.js）：上傳前拿掉「分區已經成功寫過」的項目；本機（上面 writeLocal）照舊全部留著
      // 12-08c：bytes＝上傳的樣子多大（家長頁「同步大小」）、held＝這台有、但這次沒傳的錯題數（每科 300 題上限＋900 KB 保險；只在本機，不刪）
      const now = opts.now || Date.now(), src = opts.strip ? opts.strip(merged, rdoc) : merged, out = packDoc(src, remote.doc, now), sz = bytes(out), held = mkLiveN(src.mk) - mkLiveN(out.mk);
      const wire = x => canon(packDoc(opts.lax(x), remote.doc, now));
      if (opts.lax ? wire(src) === wire(rdoc) : canon(out) === canon(packDoc(rdoc, remote.doc, now))) return { ok: true, puts, changedLocal, bytes: sz, held };
      if (sz > SERVER_MAX) return { ok: false, tooBig: true, puts, changedLocal, bytes: sz, held };   // 伺服器會回 413：不送
      const r = await io.put(code, out, remote.etag);
      if (r && r.conflict) continue;
      puts++;
      return { ok: true, puts, changedLocal, bytes: sz, held };
    }
    return { ok: false, conflict: true, puts, changedLocal };
  }

  // ---- 國中分區（2026-12-03，kids-member/docs/JH_CHINESE_SPEC.md §4；後端 kids-sync ?part=，已部署）----
  // 一科一份文件 kids-sync/v1/<碼>.<part>.json：{ v:1, part, d?, mk?:{科:{id:…}}, done?:{節:{id:…}} }。只放聯集型合併的東西（文件少一筆≠刪除，刪除靠墓碑）。
  // 錯題、課本考試不開新 key：本機照舊在 kids_mistakes／kids_done，上傳前照 id 切到分區；主文件只拿掉「這份分區裡真的有、而且一樣新」的（stripJH 的 docs）。
  // on：這版真的會 GET／PUT 的分區——jzh（國文）、jen（國一、國二英文 done.tb＋國二題目的 ke）、jso（社會）、jsc（自然）、jma（國二起數學，2026-12-23 開）。
  // d（各科自己的 kids_jh_<科碼> 經 codec 壓縮）：codec 介面 pack(local)→d、unpack(d, base)→local、merge(a,b)→d、worst(catalog)→d、add(local, 節, id, 值)→local|null（KidsJH.put）、secs（KidsJH 收的節）；
  //   有 codec 的分區合併 d；沒有 codec 的分區遠端有 d 就原樣帶著（不洗掉新版寫的）。jen 沒有自己的 key：d＝主文件 agg／learned 裡國二的題（EN、ke）。
  // 本機 C 類（只在本機、絕不同步）kids_jh_<科碼>_<用途>（例：家長貼上的課文 kids_jh_zh_text）：這裡只認 JH_PARTS 寫明的 key，從不用前綴掃 localStorage。
  const JH_V = 1, JH_PART_MAX = 48000, JH_PART_RE = /^j(zh|en|so|sc|ma)[7-9]?$/;
  // 國文 codec（jzh 的 d，JH_CHINESE_SPEC §4-5）：本機 kids_jh_zh { u:{單元:{ok:{碼:次數≤2}, best, test, n, at}}, m:{段考模擬:分數} } ⇄ d { 冊 key:'u1|…|u10|y1|y2|z1|z2|z3|M' }
  //   單元欄＝q.best.test.n.day.b（q 每格 2 bit、3 格一字 base64url、結尾 A 省略；其他 36 進位；day＝台北 2026-01-01 起第幾天；後面空的段省略）；M＝m1.m2.m3
  //   b（2026-12-04）＝kids-lock 家長解鎖／這冊重來那時的 n（u[單元].b，取大）：這一輪次數＝n − b；沒解鎖過不寫（舊版看到第 6 段＝extra，整欄跟 n 大的走）
  //   merge：逐格、best／test／n 取大，day 取最早的非 0，M 各項取大；看不懂的冊 key、欄數不是 16 的冊、多出段的欄：整份取「較長／n 大」那份（不洗掉新版寫的）
  //   家長貼上的課文（C 類，只在本機）不經過這裡：codec 只認 u／m 的 id 與數字
  const JC = (function () {
    const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', DAY0 = Date.UTC(2025, 11, 31, 16), DAY = 864e5;   // 台北 2026-01-01 00:00
    const RANGE = { y: [8, 0], x: [8, 8], c: [12, 16], r: [6, 28], m: [10, 34], k: [8, 44], d: [8, 52], p: [10, 60], t: [6, 70], o: [2, 76], s: [30, 0] };   // 同 chinese/jh/jh-core.js（§2-1，日後不准改）
    const COLS = ['u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7', 'u8', 'u9', 'u10', 'y1', 'y2', 'z1', 'z2', 'z3'], NC = COLS.length + 1;
    const BOOK_RE = /^(hl|kh|ny)([7-9])([ab])$/, UNIT_RE = /^(hl|kh|ny)-g([7-9])([ab])-([uyz]\d{1,2})$/, MOCK_RE = /^(hl|kh|ny)-g([7-9])([ab])-m([1-3])$/;
    const CODE = { u: [], y: [] };   // 格子 → 題型碼（語文常識 y 單元只有 s；正課、自學沒有 s）
    Object.keys(RANGE).forEach(t => { for (let n = 1; n <= RANGE[t][0]; n++) CODE[t === 's' ? 'y' : 'u'][RANGE[t][1] + n - 1] = t + n; });
    const kindOf = i => (i < 10 ? 'u' : i < 12 ? 'y' : 'u');
    const cap = (x, hi) => Math.max(0, Math.min(hi, Math.floor(num(x, 0))));
    const b36 = x => x.toString(36), i36 = s => (/^[0-9a-z]{1,6}$/.test(s) ? parseInt(s, 36) : 0);   // 空的、看不懂的段＝0
    const dayOf = at => (num(at, 0) > 0 ? Math.max(1, Math.floor((at - DAY0) / DAY) + 1) : 0);
    const trim = a => { while (a.length && (a[a.length - 1] === '0' || a[a.length - 1] === '')) a.pop(); return a.join('.'); };
    const longer = (x, y) => (!x ? y : !y ? x : x.length !== y.length ? (x.length > y.length ? x : y) : x >= y ? x : y);
    function col(s) {
      const p = String(s || '').split('.'), g = [];
      [...(p[0] || '')].forEach((ch, i) => { const v = Math.max(0, B64.indexOf(ch)); g[3 * i] = Math.min(2, v >> 4); g[3 * i + 1] = Math.min(2, v >> 2 & 3); g[3 * i + 2] = Math.min(2, v & 3); });
      return { g, best: Math.min(100, i36(p[1])), test: Math.min(100, i36(p[2])), n: Math.min(99, i36(p[3])), day: i36(p[4]), b: Math.min(99, i36(p[5])), extra: p.length > 6 };
    }
    function colStr(c) {
      let q = ''; for (let i = 0; i < c.g.length; i += 3) q += B64[((c.g[i] || 0) << 4) | ((c.g[i + 1] || 0) << 2) | (c.g[i + 2] || 0)];
      return trim([q.replace(/A+$/, ''), b36(c.best), b36(c.test), b36(c.n), b36(c.day), b36(c.b || 0)]);
    }
    function mergeCol(a, b) {
      const x = col(a), y = col(b), g = [];
      if (x.extra || y.extra) return x.n !== y.n ? (x.n > y.n ? a : b) : longer(a, b);   // 之後加的段：整欄跟著 n 大的走
      for (let i = 0; i < Math.max(x.g.length, y.g.length); i++) g[i] = Math.max(x.g[i] || 0, y.g[i] || 0);
      return colStr({ g, best: Math.max(x.best, y.best), test: Math.max(x.test, y.test), n: Math.max(x.n, y.n), day: x.day && y.day ? Math.min(x.day, y.day) : x.day || y.day, b: Math.max(x.b, y.b) });
    }
    function mergeM(a, b) { const x = String(a || '').split('.'), y = String(b || '').split('.'), o = []; for (let i = 0; i < Math.max(x.length, y.length); i++) o[i] = b36(Math.min(100, Math.max(i36(x[i]), i36(y[i])))); return trim(o); }
    function mergeBook(a, b) {
      const A = a.split('|'), B = b.split('|');
      if ((a && A.length !== NC) || (b && B.length !== NC)) return longer(a, b);   // 欄數看不懂（之後加欄）：不拆
      const v = COLS.map((c, i) => mergeCol(A[i], B[i])).concat(mergeM(A[NC - 1], B[NC - 1])).join('|');
      return /[^|]/.test(v) ? v : '';
    }
    // merge(a, b) → d（交換、結合、冪等；merge(a) 就是整理過的 a）
    function merge(a, b) {
      a = obj(a); b = obj(b); const o = {};
      Object.keys(Object.assign({}, a, b)).sort().forEach(k => {
        const x = typeof a[k] === 'string' ? a[k] : '', y = typeof b[k] === 'string' ? b[k] : '', v = BOOK_RE.test(k) ? mergeBook(x, y) : longer(x, y);   // 看不懂的冊 key：照留
        if (v) o[k] = v;
      });
      return o;
    }
    function slot(code, kind) { const m = /^([yxcrmkdptos])(\d{1,2})$/.exec(code), R = m && RANGE[m[1]], n = m ? +m[2] : 0; return R && (m[1] === 's') === (kind === 'y') && n >= 1 && n <= R[0] ? R[1] + n - 1 : -1; }
    function unitStr(r, kind) {
      r = obj(r); const g = [], ok = obj(r.ok);
      Object.keys(ok).forEach(c => { const i = slot(c, kind); if (i >= 0) g[i] = Math.max(g[i] || 0, cap(ok[c], 2)); });
      return colStr({ g, best: cap(r.best, 100), test: cap(r.test, 100), n: cap(r.n, 99), day: dayOf(r.at), b: cap(r.b, 99) });
    }
    function pack(s) {
      s = obj(s); const u = obj(s.u), m = obj(s.m), d = {}, row = k => (d[k] = d[k] || Array(NC).fill(''));
      Object.keys(u).forEach(id => { const r = UNIT_RE.exec(id), i = r ? COLS.indexOf(r[4]) : -1; if (i < 0) return; const v = unitStr(u[id], kindOf(i)); if (v) row(r[1] + r[2] + r[3])[i] = v; });
      Object.keys(m).forEach(id => { const r = MOCK_RE.exec(id), v = r ? cap(m[id], 100) : 0; if (!v) return; const R = row(r[1] + r[2] + r[3]), M = R[NC - 1] ? R[NC - 1].split('.') : []; M[r[4] - 1] = b36(v); R[NC - 1] = mergeM(Array.from(M, x => x || '0').join('.'), ''); });
      Object.keys(d).forEach(k => { d[k] = d[k].join('|'); });
      return merge(d);
    }
    // unpack(d, base) → 本機 kids_jh_zh：結果＝d ∪ base（base 有的不會少）；壓起來跟 d 一樣的單元留 base 那筆（at 精確到毫秒），同一天的 at 也留 base 的
    function unpack(d, base) {
      base = obj(base); const bu = obj(base.u), bm = obj(base.m), o = { u: Object.assign({}, bu), m: Object.assign({}, bm) };
      d = merge(d, pack(base));
      Object.keys(d).forEach(k => {
        const r = BOOK_RE.exec(k), A = d[k].split('|'); if (!r || A.length !== NC) return;
        const pre = r[1] + '-g' + r[2] + r[3] + '-';
        COLS.forEach((c, i) => {
          const id = pre + c, kind = kindOf(i); if (!A[i] || (bu[id] && unitStr(bu[id], kind) === A[i])) return;
          const x = col(A[i]), rec = {}, ok = {};
          x.g.forEach((v, j) => { if (v && CODE[kind][j]) ok[CODE[kind][j]] = v; });
          if (!empty(ok)) rec.ok = ok; ['best', 'test', 'n', 'b'].forEach(f => { if (x[f]) rec[f] = x[f]; });
          if (x.day) rec.at = bu[id] && dayOf(bu[id].at) === x.day ? bu[id].at : DAY0 + (x.day - 1) * DAY;
          o.u[id] = rec;
        });
        A[NC - 1].split('.').forEach((v, j) => { const id = pre + 'm' + (j + 1), n = i36(v); if (j < 3 && n && n > num(bm[id], 0)) o.m[id] = n; });
      });
      return o;
    }
    // worst(catalog) → d：每冊每欄全部格子答對 2 次（正課 78 格、語常 30、自學 60）、best／test 100、n 99、day 3 位、M 三份 100（smoke 算最壞用）
    function worst(cat) {
      const full = n => colStr({ g: Array(n).fill(2), best: 100, test: 100, n: 99, day: 36 * 36 * 36 - 1, b: 99 }), d = {};
      const row = COLS.map((c, i) => full(i < 10 ? 78 : i < 12 ? 30 : 60)).concat(['2s.2s.2s']).join('|');
      ((cat && cat.books) || []).forEach(b => { if (BOOK_RE.test(b && b.key)) d[b.key] = row; });
      return d;
    }
    // add(本機, 節, id, 值) → 新的本機｜null（KidsJH.put 用；國文照舊整筆蓋上去，頁面自己先合併好）
    function add(s, sec, id, val) {
      if (sec !== 'u' && sec !== 'm') return null; const one = { u: {}, m: {} }; one[sec][id] = val; if (empty(pack(one))) return null;
      s = obj(s); const nx = { u: Object.assign({}, obj(s.u)), m: Object.assign({}, obj(s.m)) }; nx[sec][id] = val; return nx;
    }
    return { pack, unpack, merge, worst, add, secs: ['u', 'm'], DAY0 };
  })();
  // ---- 社會、自然、國二英文 codec 共用（2026-12-03）----
  const JB64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', JDAY0 = Date.UTC(2025, 11, 31, 16), JDAY = 864e5;   // 台北 2026-01-01 00:00（同國文 codec）
  const jDayOf = at => (num(at, 0) > 0 ? Math.max(1, Math.floor((at - JDAY0) / JDAY) + 1) : 0);
  const strLonger = (x, y) => (!x ? y : !y ? x : x.length !== y.length ? (x.length > y.length ? x : y) : x >= y ? x : y);
  const strOf = x => (typeof x === 'string' ? x : '');
  // 每格 0～2 的格子 ⇄ 字串：3 格一字 base64url、結尾 A 省略（同國文 codec 的 q）
  const gridStr = g => { let q = ''; for (let i = 0; i < g.length; i += 3) q += JB64[((g[i] || 0) << 4) | ((g[i + 1] || 0) << 2) | (g[i + 2] || 0)]; return q.replace(/A+$/, ''); };
  const gridOf = s => { const g = []; [...strOf(s)].forEach((ch, i) => { const v = Math.max(0, JB64.indexOf(ch)); g[3 * i] = Math.min(2, v >> 4); g[3 * i + 1] = Math.min(2, v >> 2 & 3); g[3 * i + 2] = Math.min(2, v & 3); }); return g; };
  const gridMax = (a, b) => { const x = gridOf(a), y = gridOf(b), g = []; for (let i = 0; i < Math.max(x.length, y.length); i++) g[i] = Math.max(x[i] || 0, y[i] || 0); return gridStr(g); };
  // 看不懂的 key（之後的版本加的）照留：字串取長的
  const keepUnknown = (a, b, known, o) => { Object.keys(Object.assign({}, a, b)).sort().forEach(k => { if (known.indexOf(k) >= 0) return; const v = strLonger(strOf(a[k]), strOf(b[k])); if (v) o[k] = v; }); return o; };

  // 社會 codec（jso 的 d，G7_SOCIAL_SPEC §8-2）：本機 kids_jh_so { done:{'g7ag1p1'|'g7ag1t'|'g7aM1'…: 最佳 %}, q:{<題目 id>: 答對次數 ≤2} }（social7/s7-core.js 檔頭）
  //   ⇄ d { done:{同 key: 0～100}, q:'每題 2 bit、3 題一字 base64url、結尾 A 省略' }（不用 {id:n} 物件：1,719 題約 27 KB；旗標約 0.6 KB）
  //   題號＝S7.slot：單元照 catalog 順序每個 45 格（p01～p30、t01～t15），再接 2 冊 × 3 份段考模擬 × 9 格（g7am1-s1a…）；順序寫死在 U／B（日後只准往後加），sync-jh 逐題對 S7.slot
  //   merge：done 逐 key 取大、q 逐格取大（同 S7.merge）；看不懂的 key 照留；補充包 x01 不是題目格 → 只留本機
  //   kids-lock（2026-12-04）也放在 done：'<單元>n'＝練習一組做完幾輪（封頂 99）、'<單元>b'＝家長解鎖／這冊重來那時的 n（這一輪次數＝n − b）；舊版照 done 取大，不用改格式
  const SO = (function () {
    const B = ['g7a', 'g7b'], U = [];
    B.forEach(b => [['g', 1], ['h', b === 'g7a' ? 0 : 1], ['c', 1]].forEach(([s, n0]) => { for (let n = n0; n <= 6; n++) U.push(b + s + n); }));   // = social7/catalog.js 順序（37 單元）
    const NU = U.length * 45, NQ = NU + B.length * 27, QID = /^(g7[ab][ghc]\d)-([pt])(\d\d)$/, MQID = /^(g7[ab])m([1-3])-s([1-3])([abc])$/, DK = /^g[7-9][ab][0-9a-zA-Z]{1,8}$/;
    const ld2 = n => (n < 10 ? '0' : '') + n;
    function slot(id) {
      let m = QID.exec(String(id || '')), i;
      if (m) { i = U.indexOf(m[1]); const n = +m[3]; return i < 0 || n < 1 || n > (m[2] === 'p' ? 30 : 15) ? -1 : i * 45 + (m[2] === 'p' ? n - 1 : 29 + n); }
      m = MQID.exec(String(id || '')); i = m ? B.indexOf(m[1]) : -1;
      return i < 0 ? -1 : NU + (i * 3 + +m[2] - 1) * 9 + (+m[3] - 1) * 3 + 'abc'.indexOf(m[4]);
    }
    function idOf(k) {
      if (k < NU) { const u = U[Math.floor(k / 45)], r = k % 45; return u ? u + (r < 30 ? '-p' + ld2(r + 1) : '-t' + ld2(r - 29)) : null; }
      const j = k - NU, b = B[Math.floor(j / 27)], r = j % 27; return b ? b + 'm' + (Math.floor(r / 9) + 1) + '-s' + (Math.floor(r % 9 / 3) + 1) + 'abc'[r % 3] : null;
    }
    const nDone = x => { const o = {}; Object.keys(obj(x)).forEach(k => { const v = num(x[k], -1); if (DK.test(k) && v >= 0) o[k] = Math.min(100, Math.floor(v)); }); return o; };
    function merge(a, b) {
      a = obj(a); b = obj(b); const x = nDone(a.done), y = nDone(b.done), dn = {}, o = keepUnknown(a, b, ['done', 'q'], {});
      Object.keys(Object.assign({}, x, y)).sort().forEach(k => { dn[k] = Math.max(k in x ? x[k] : 0, k in y ? y[k] : 0); });
      const q = gridMax(a.q, b.q); if (!empty(dn)) o.done = dn; if (q) o.q = q;
      return o;
    }
    function pack(s) {
      s = obj(s); const g = [];
      Object.keys(obj(s.q)).forEach(id => { const i = slot(id), v = Math.min(2, Math.floor(num(s.q[id], 0))); if (i >= 0 && v > 0) g[i] = Math.max(g[i] || 0, v); });
      return merge({ done: s.done, q: gridStr(g) });
    }
    // unpack(d, base) → 本機 kids_jh_so：base ∪ d（各項取大；base 有的不會少、補充包 x01 照留）
    function unpack(d, base) {
      base = obj(base); const o = { done: Object.assign({}, obj(base.done)), q: Object.assign({}, obj(base.q)) }; d = merge(d, pack(base));
      Object.keys(obj(d.done)).forEach(k => { if (!(num(o.done[k], -1) >= d.done[k])) o.done[k] = d.done[k]; });
      gridOf(d.q).forEach((v, i) => { const id = v && idOf(i); if (id && !(Math.min(2, num(o.q[id], 0)) >= v)) o.q[id] = v; });
      return o;
    }
    // KidsJH.put('so', 'done'|'q', id, 值)：取大寫進本機；壓不進 d 的（補充包 x01、亂的 key）回 null → 頁面自己存
    function add(s, sec, id, val) { if (sec !== 'done' && sec !== 'q') return null; const one = { done: {}, q: {} }; one[sec][id] = val; const d = pack(one); return empty(d) ? null : unpack(d, s); }
    // worst() → d：37 單元×4＋6 份段考模擬全 100、1,719 題全部答對 2 次（smoke 算最壞用）
    function worst() { const done = {}; U.forEach(u => { ['p1', 'p2', 'p3', 't'].forEach(x => { done[u + x] = 100; }); done[u + 'n'] = done[u + 'b'] = 99; }); B.forEach(b => [1, 2, 3].forEach(n => { done[b + 'M' + n] = 100; })); return merge({ done, q: gridStr(Array(NQ).fill(2)) }); }
    return { pack, unpack, merge, worst, add, slot, idOf, NQ, secs: ['done', 'q'] };
  })();

  // 自然 codec（jsc 的 d，G7_SCIENCE_SPEC §7-3）：本機 kids_jh_sc { u:{'g7a3':{ok:{格號 0～71: 答對次數 ≤2}, cz, qz, test, lv, n, l:[2], f:[閃卡 0～19], at}} }（mindmap/mindmap.js JHP 段）
  //   ⇄ d { 's7a':'第 1 節|第 2 節|…' }（冊 key s<年級><a|b>；第幾欄＝單元 id 的節號，不靠資料檔順序）
  //   每節＝q.cz.qz.test.lv.n.l1.l2.F.day：q 72 格 2 bit（同上）；cz／qz／test／l1／l2 0～100、lv／n 0～99，36 進位；F＝20 張閃卡 1 bit、6 張一字 base64url；day＝台北 2026-01-01 起第幾天；0＝空，後面空的段省略
  //   merge：逐格、各數取大，F 逐位 OR，day 取最早的非 0；看不懂的冊 key 照留、多出段的那節跟 n 大的走（同國文 codec）。kids_jh_sc_loc（C 類）不經過這裡
  //   第 11 段 b（2026-12-04）＝kids-lock 家長解鎖／這冊重來那時的 n（u[單元].b，取大，0～99）；沒解鎖過不寫
  const SC = (function () {
    const BOOK = /^s([7-9])([ab])$/, UNIT = /^g([7-9])([ab])(\d{1,2})$/, NS = 72, NF = 20, NCOL = 40, F = ['cz', 'qz', 'test', 'lv', 'n', 'l1', 'l2'], HI = { lv: 99, n: 99 };
    const z36 = v => (v ? v.toString(36) : ''), i36 = s => (/^[0-9a-z]{1,6}$/.test(s || '') ? parseInt(s, 36) : 0), capN = (x, hi) => Math.max(0, Math.min(hi, Math.floor(num(x, 0))));
    const fStr = f => { let s = ''; for (let i = 0; i < f.length; i += 6) { let v = 0; for (let j = 0; j < 6; j++) if (f[i + j]) v |= 1 << j; s += JB64[v]; } return s.replace(/A+$/, ''); };
    const fOf = s => { const f = []; [...strOf(s)].forEach((ch, i) => { const v = Math.max(0, JB64.indexOf(ch)); for (let j = 0; j < 6; j++) f[6 * i + j] = v >> j & 1; }); return f; };
    function col(s) { const p = strOf(s).split('.'), o = { g: gridOf(p[0]), f: fOf(p[8]), day: i36(p[9]), b: Math.min(99, i36(p[10])), extra: p.length > 11 }; F.forEach((k, i) => { o[k] = Math.min(HI[k] || 100, i36(p[i + 1])); }); return o; }
    function colStr(c) { const a = [gridStr(c.g)].concat(F.map(k => z36(c[k])), fStr(c.f), z36(c.day), z36(c.b)); while (a.length && !a[a.length - 1]) a.pop(); return a.join('.'); }
    function mergeCol(a, b) {
      const x = col(a), y = col(b); if (x.extra || y.extra) return x.n !== y.n ? (x.n > y.n ? a : b) : strLonger(strOf(a), strOf(b));   // 之後加的段：整欄跟著 n 大的走
      const o = { g: [], f: [], day: x.day && y.day ? Math.min(x.day, y.day) : x.day || y.day, b: Math.max(x.b, y.b) };
      for (let i = 0; i < Math.max(x.g.length, y.g.length); i++) o.g[i] = Math.max(x.g[i] || 0, y.g[i] || 0);
      for (let i = 0; i < Math.max(x.f.length, y.f.length); i++) o.f[i] = x.f[i] || y.f[i] ? 1 : 0;
      F.forEach(k => { o[k] = Math.max(x[k], y[k]); }); return colStr(o);
    }
    function mergeBook(a, b) { const A = a.split('|'), Bk = b.split('|'), o = []; for (let i = 0; i < Math.max(A.length, Bk.length); i++) o[i] = mergeCol(A[i], Bk[i]); while (o.length && !o[o.length - 1]) o.pop(); return o.join('|'); }
    function merge(a, b) { a = obj(a); b = obj(b); const o = {}; Object.keys(Object.assign({}, a, b)).sort().forEach(k => { const x = strOf(a[k]), y = strOf(b[k]), v = BOOK.test(k) ? mergeBook(x, y) : strLonger(x, y); if (v) o[k] = v; }); return o; }
    function recStr(r) {
      r = obj(r); const g = [], f = [], ok = obj(r.ok), l = Array.isArray(r.l) ? r.l : [];
      Object.keys(ok).forEach(s => { const i = /^\d{1,2}$/.test(s) ? +s : -1; if (i >= 0 && i < NS) g[i] = Math.max(g[i] || 0, capN(ok[s], 2)); });
      (Array.isArray(r.f) ? r.f : []).forEach(x => { if (Number.isInteger(x) && x >= 0 && x < NF) f[x] = 1; });
      const c = { g, f, day: jDayOf(r.at), l1: capN(l[0], 100), l2: capN(l[1], 100), b: capN(r.b, 99) }; ['cz', 'qz', 'test', 'lv', 'n'].forEach(k => { c[k] = capN(r[k], HI[k] || 100); });
      return colStr(c);
    }
    function pack(s) {
      const u = obj(obj(s).u), rows = {}, d = {};
      Object.keys(u).forEach(id => { const m = UNIT.exec(id), n = m ? +m[3] : 0, v = n >= 1 && n <= NCOL ? recStr(u[id]) : ''; if (v) (rows['s' + m[1] + m[2]] = rows['s' + m[1] + m[2]] || [])[n - 1] = v; });
      Object.keys(rows).forEach(k => { d[k] = Array.from(rows[k], x => x || '').join('|'); });
      return merge(d);
    }
    // unpack(d, base) → 本機 kids_jh_sc：base ∪ d；壓起來跟 d 一樣的單元留 base 那筆（at 精確到毫秒），同一天的 at 也留 base 的
    function unpack(d, base) {
      base = obj(base); const bu = obj(base.u), o = Object.assign({}, base, { u: Object.assign({}, bu) }); d = merge(d, pack(base));
      Object.keys(d).forEach(k => { const r = BOOK.exec(k); if (r) d[k].split('|').forEach((s, i) => {
        const id = 'g' + r[1] + r[2] + (i + 1); if (!s || i >= NCOL || (bu[id] && recStr(bu[id]) === s)) return;
        const x = col(s), rec = {}, ok = {}, fl = [];
        x.g.forEach((v, j) => { if (v && j < NS) ok[j] = v; }); if (!empty(ok)) rec.ok = ok;
        ['cz', 'qz', 'test', 'lv', 'n', 'b'].forEach(f => { if (x[f]) rec[f] = x[f]; }); if (x.l1 || x.l2) rec.l = [x.l1, x.l2];
        x.f.forEach((v, j) => { if (v && j < NF) fl.push(j); }); if (fl.length) rec.f = fl;
        if (x.day) rec.at = bu[id] && jDayOf(bu[id].at) === x.day ? bu[id].at : JDAY0 + (x.day - 1) * JDAY;
        o.u[id] = rec;
      }); });
      return o;
    }
    // KidsJH.put('sc', 'u', 單元, 那一筆)（mindmap.js jPut 傳合併好的整筆）：本機那筆蓋上傳來的欄位，比原本大或一樣 → 原樣存（at 留毫秒）；不然逐項取大；id／值壓不進 d → null
    function add(s, sec, id, val) {
      if (sec !== 'u') return null; const one = { u: {} }; one.u[id] = val; if (empty(pack(one))) return null;
      s = obj(s); const u = Object.assign({}, obj(s.u)); u[id] = unpack(pack({ u: { [id]: u[id] } }), { u: { [id]: Object.assign({}, obj(u[id]), obj(val)) } }).u[id]; return Object.assign({}, s, { u });
    }
    // worst(單元 id 陣列＝國一 41 節) → d：每格 2、分數 100、lv／n 99、閃卡全記住、day 3 位（smoke 算最壞用）
    function worst(ids) {
      const full = colStr({ g: Array(NS).fill(2), f: Array(NF).fill(1), cz: 100, qz: 100, test: 100, lv: 99, n: 99, l1: 100, l2: 100, day: 36 * 36 * 36 - 1, b: 99 }), u = {};
      (ids || Array.from({ length: 41 }, (_, i) => (i < 21 ? 'g7a' + (i + 1) : 'g7b' + (i - 20)))).forEach(id => { u[id] = 1; });
      const rows = {}; Object.keys(u).forEach(id => { const m = UNIT.exec(id); if (m) (rows['s' + m[1] + m[2]] = rows['s' + m[1] + m[2]] || [])[+m[3] - 1] = full; });
      const d = {}; Object.keys(rows).forEach(k => { d[k] = Array.from(rows[k], x => x || '').join('|'); }); return merge(d);
    }
    return { pack, unpack, merge, worst, add, secs: ['u'] };
  })();

  // 國二英文 ke（jen 的 d；G8_ENGLISH_SPEC §11、2026-12-03 主對話定「國二題目的 ke 進 jen、主文件國二 +0 B」）：
  //   本機照舊 ke_agg／ke_learned（不開新 key）；題號（agg）、項目（learned）開頭 tb:en-g8a-／tb:en-g8b- 的上傳時切到 jen 的 d，寫法同主文件的 ke：
  //   d { a: zip(aggPack 每題答對過幾次), l: zip(lPack 學會時間), L?: 壓不進去的 learned 原樣 }；五年級、國一、單字 w:…（不分年級）、英文錯題照舊在主文件
  //   主文件只拿掉 jen 裡真的有、而且一樣新的（同其他分區，見 stripJH）。舊版裝置不認得：主文件照舊合併（它寫回來＝過渡期）；
  //   12-03 那版（有 jen、沒有這個 codec）把 jen 的 d 原樣帶著（syncPart：沒有 codec 的分區），不會洗掉
  //   rev 2（2026-12-04 三座年級島）：國一、國二新文法主題／字根（id 冊別前綴 g7a-／g7b-／g8a-／g8b-）的 ke 進 d 的獨立欄位 xa（agg）／xl（learned），寫法同 a／l，主文件 +0 B：
  //     題號 g:<g8b-tag>:…、學會 grammar:<g8b-tag>；字根題號 r:<g8a-ment>:meaning|zh1|zh2、例字層 r:<冊>-<例字 slug>:word|type|type2（例 r:g8a-basement:word）、學會 root:<g8a-ment>
  //     不放進 a／l：rev 1 的 pick 只認 tb:en-g8 會丟掉；xa／xl 是字串，rev 1 的 keepUnknown 原樣帶著（比較長的贏），不會洗掉也不會清空。
  //     舊的 19 主題、34 字根 id 不改、照舊在主文件（不搬資料）；英文錯題、log、ke_progress（每台星星／回數，沒有題號）照舊在主文件（grammar-roots §4-8）
  const EN = (function () {
    const g8 = id => /^tb:en-g8[ab]-/.test(id), gx = id => /^(g|grammar|r|root):g[78][ab]-/.test(id), has = id => g8(id) || gx(id);
    function open(d) {   // d → { agg, learned }（國二課本題＋新文法、字根）
      d = obj(d); const L = Object.assign(keepK(lUnpack(unzip(d.l)), g8), keepK(lUnpack(unzip(d.xl)), gx)); Object.keys(obj(d.L)).forEach(k => { if (has(k)) L[k] = newest(L[k], d.L[k], evL); });
      return { agg: Object.assign(keepK(aggUnpack(unzip(d.a), KE_TMAX), g8), keepK(aggUnpack(unzip(d.xa), KE_TMAX), gx)), learned: L };
    }
    // shortcut: 不合 KE_ID 的題號（大寫等）不進 d、只留本機；壓不進 xl 的新項目 learned 放 L，rev 1 裝置合併時會丟掉（新版本機還在、下次補回）。題號格式改了再升級
    function close(agg, learned, o) {
      agg = obj(agg); learned = obj(learned); const A = aggPack(keepK(agg, g8)), L = lPack(keepK(learned, g8)), X = aggPack(keepK(agg, gx)), Y = lPack(keepK(learned, gx)), R = Object.assign({}, L.rest, Y.rest);
      if (A.s) o.a = zip(A.s); if (L.s) o.l = zip(L.s); if (X.s) o.xa = zip(X.s); if (Y.s) o.xl = zip(Y.s); if (!empty(R)) o.L = R; return o;
    }
    const merge = (a, b) => { a = obj(a); b = obj(b); const x = open(a), y = open(b); return close(mergeAgg(x.agg, y.agg), mergeMap(x.learned, y.learned, evL), keepUnknown(a, b, ['a', 'l', 'L', 'xa', 'xl'], {})); };
    const pack = doc => close(obj(doc).agg, obj(doc).learned, {});   // doc＝主文件或 { agg: ke_agg.agg, learned: ke_learned }
    // unpack(d, base) → { agg, learned }：base（本機 ke_agg.agg、ke_learned）照留，只把 d 的國二題併進去（n／k 取大、fc 取早；learned 新的勝）
    function unpack(d, base) {
      base = obj(base); const x = open(d), agg = Object.assign({}, obj(base.agg)), learned = Object.assign({}, obj(base.learned));
      Object.keys(x.agg).forEach(q => { agg[q] = agg[q] ? Object.assign({}, agg[q], mergeAgg({ q: agg[q] }, { q: x.agg[q] }).q) : x.agg[q]; });
      Object.keys(x.learned).forEach(k => { learned[k] = newest(learned[k], x.learned[k], evL); });
      return { agg, learned };
    }
    return { pack, unpack, merge, has, g8, gx };
  })();
  const JH_PARTS = {
    jzh: { on: true, subj: 'chinese', key: 'kids_jh_zh', codec: JC, mk: { chinese: id => /^jc:/.test(id) }, mkLive: 60, mkDel: 150 },   // 國文（d＝kids_jh_zh 經 JC）；國語 zh*／cy* 錯題留主文件
    // 國一、國二英文課本考試＋段考模擬（en-g7a-u1、en-g7a-m1；五年級 hanlin-5-u1 不含）＋國二題目的 ke（d＝EN；ke＝主文件要切走的題號）
    //   rev 1（2026-12-03 加國二 ke）：jen 多了 d
    //   rev 2（2026-12-04 加新文法、字根 xa／xl）：d 多了 xa／xl。rev 只剩寫進 ke_sync_jh 給退回的舊版看（舊版 r ≥ rev 才拿掉主文件的）
    //   done.n en7a…en8b（kids-lock：國一、國二課本練習做過幾次，主文件不帶，見 N_DOC）；四區不做練習輪數（DECISIONS），N_DOC／done.n 不加組
    jen: { on: true, subj: 'english', done: { tb: id => /-g[7-9][ab]-/.test(id), n: g => /^en[78][ab]$/.test(g) }, codec: EN, ke: EN.has, rev: 2 },
    jso: { on: true, subj: 'social', key: 'kids_jh_so', codec: SO, mk: { social: id => /^s[7-9]:/.test(id) }, mkLive: 150, mkDel: 150 },   // 社會（d＝kids_jh_so 經 SO）＋s7: 錯題；mkLive 200 → 150（200 筆實算 39,388 B 超過 38,000）；本機照舊全留
    jsc: { on: true, subj: 'science', key: 'kids_jh_sc', codec: SC, mk: { science: id => /^g[7-9][ab]\d{1,2}\|/.test(id) }, mkLive: 60, mkDel: 150 },   // 自然（d＝kids_jh_sc 經 SC）＋g7a3|… 錯題；五六年級 n3|… 留主文件
    // 國二起數學（2026-12-23）：done.mg（練習 q、測驗 t、總複習 R）、done.n g8a…g9b（做過幾次）、錯題 mg:g8*／mg:g9*；國一 g7* 早就在主文件、不搬。動畫看過（pg.anim）也留主文件：跟其他年級同一欄，搬走要多開欄位
    jma: { on: true, subj: 'math', done: { mg: id => /^g[89][ab]/.test(id), n: g => /^g[89][ab]$/.test(g) }, mk: { math: id => /^mg:g[89][ab]/.test(id) }, mkLive: 60, mkDel: 150 }
  };
  // 五份分區同一套規則（2026-12-23 jma 先用，之後全部改成這樣）：sync.js 先同步分區、再同步主文件；主文件只拿掉「分區雲端真的有、而且一樣新」的項目，
  //   分區放不下的錯題照舊留在主文件；已經在分區裡的錯題不會被新的擠掉（jhFillMk）→ 雲端兩份合起來任何時候都不會少
  //   （12-23 以前 jzh／jen／jso／jsc：分區寫成功過一次就整科拿掉、放不下的只留本機；舊版裝置還是這樣，混用時新版下次有動作會補回主文件）
  const jhOn = () => Object.keys(JH_PARTS).filter(P => JH_PARTS[P].on);
  const keepK = (b, f) => { const o = {}; Object.keys(obj(b)).forEach(k => { if (f(k)) o[k] = b[k]; }); return o; };
  // 分區文件裡的錯題：未畢業留最新 mkLive 筆、墓碑留最新 mkDel 筆（多的只留本機，不刪、不蓋墓碑）
  function jhCapMk(b, s) {
    if (s.mkLive == null && s.mkDel == null) return b;
    const by = (x, y) => (b[y].u - b[x].u) || (x < y ? -1 : 1), ks = Object.keys(b), o = {};
    ks.filter(k => !b[k].d).sort(by).slice(0, s.mkLive == null ? ks.length : s.mkLive).concat(ks.filter(k => b[k].d).sort(by).slice(0, s.mkDel == null ? ks.length : s.mkDel)).sort().forEach(k => { o[k] = b[k]; });
    return o;
  }
  // 遠端已經有的 R 先佔位（b＝合併後的全部，換成新的那版），剩下的位子才給新的題，放不下的留在主文件
  //   R 裡的題畢業了一定就地換成墓碑，150 個滿了也換：留著「沒畢業」的舊版，主文件的墓碑哪天被擠掉（每科 MK_DEL），題目就會回到錯題本
  //   不會變大：多出來的墓碑佔掉新題的位子（總筆數 ≤ mkLive＋mkDel，新題先留在主文件）；讀回來時（normPart 不帶 R）只認最新的 mkDel 個，擠掉的只有最舊的墓碑，雲端已經沒有那題「沒畢業」的版本
  //   又答錯（墓碑 → 沒畢業）沒有位子：分區先留墓碑，新版留在主文件
  function jhFillMk(b, R, s) {
    const o = {}, c = { mkLive: s.mkLive, mkDel: s.mkDel }, q = e => (e.d ? 'mkDel' : 'mkLive'); Object.keys(R).forEach(k => { c[q(R[k])]--; });
    Object.keys(R).forEach(k => { const e = b[k] || R[k], x = q(R[k]), y = q(e); if (x !== y && c[y] < 1 && !e.d) { o[k] = R[k]; return; } if (x !== y) { c[x]++; c[y]--; } o[k] = e; });
    c.mkLive = Math.max(0, c.mkLive + Math.min(0, c.mkDel)); c.mkDel = Math.max(0, c.mkDel); return Object.assign(o, jhCapMk(keepK(b, k => !R[k]), c));
  }
  // 任何形狀（本機 readLocal、主文件、分區文件）→ 分區 P 的文件（只含 P 的項目，空的節不寫）；R＝遠端分區的 mk（syncPart 合併時給：已經在裡面的先佔位）
  function normPart(doc, P, R) {
    const s = JH_PARTS[P] || {}, d = obj(doc), o = { v: JH_V, part: P }, mk = {}, done = {}, m = normMk(d.mk), dn = normDone(d.done);
    Object.keys(s.mk || {}).forEach(sub => { const b = keepK(m[sub], s.mk[sub]); if (!empty(b)) mk[sub] = R ? jhFillMk(b, obj(R[sub]), s) : jhCapMk(b, s); });
    Object.keys(s.done || {}).forEach(sec => { const b = keepK(dn[sec], s.done[sec]); if (!empty(b)) done[sec] = b; });
    // 有 codec 的分區：d 整理過才帶（沒有 codec 的分區不帶，syncPart 原樣轉交遠端的 d）；jen（ke）另外從 doc 的 agg／learned 切國二題進 d
    if (s.codec && (d.d || s.ke)) { const x = s.codec.merge(d.d, s.ke ? s.codec.pack(d) : null); if (!empty(x)) o.d = x; }
    if (!empty(mk)) o.mk = mk; if (!empty(done)) o.done = done;
    return o;
  }
  const mergePart = (a, b, P, R) => { const c = (JH_PARTS[P] || {}).codec; return normPart({ d: c ? c.merge(obj(a).d, obj(b).d) : null, mk: mergeMk(obj(a).mk, obj(b).mk), done: mergeDone(obj(a).done, obj(b).done) }, P, R); };
  // 主文件拿掉分區 names 的項目（本機不動）
  //   docs[P]＝剛讀回或剛寫成功的分區文件：只拿掉裡面有、而且合併起來還是它那樣的項目；沒給 docs＝拿 doc 自己切出來的那份比（splitJH、容量測試）；'all'＝不管分區有沒有都拿掉（只給「要不要重寫主文件」比較用，不能拿來上傳）
  //   每科 MK_UP（300）題先給不屬於分區的（五、六年級…）：分區放不下的只用剩下的位子，再多的只留本機
  // keep＝雲端現在的主文件：docs 是手上的舊版、這次沒確認到時給，主文件現有的項目就不拿掉（別台可能已經把它擠出分區，只剩主文件有）
  function stripJH(doc, names, docs, keep) {
    const o = Object.assign({}, doc), mk = Object.assign({}, obj(doc.mk)), done = Object.assign({}, obj(doc.done)), all = docs === 'all';
    (names || []).forEach(P => { const s = JH_PARTS[P]; if (!s) return;
      const R = all ? {} : normPart(docs ? docs[P] : doc, P), D = all ? {} : mergeDone(R.done, doc.done), same = (r, m) => canon(m) === canon(r);
      const has = (a, k, id) => !!keep && obj(obj(a)[k])[id] != null;
      const inMk = (sub, id) => { if (has(keep && keep.mk, sub, id)) return false; const r = obj(obj(R.mk)[sub])[id]; return all || !!r && same(r, pickMk(r, mk[sub][id])); };
      const inDone = (sec, id) => { if (has(keep && keep.done, sec, id)) return false; const r = obj(obj(R.done)[sec])[id]; return all || r != null && same(r, D[sec][id]); };
      Object.keys(s.mk || {}).forEach(sub => { if (!mk[sub]) return; const b = mk[sub] = keepK(mk[sub], id => !s.mk[sub](id) || !inMk(sub, id)), lv = Object.keys(b).filter(k => !b[k].d), mine = lv.filter(s.mk[sub]);
        mine.sort((x, y) => (b[y].t - b[x].t) || (x < y ? -1 : 1)).slice(Math.max(0, MK_UP - lv.length + mine.length)).forEach(k => { delete b[k]; });
        if (empty(b)) delete mk[sub]; });
      Object.keys(s.done || {}).forEach(sec => { if (done[sec]) done[sec] = keepK(done[sec], id => !s.done[sec](id) || !inDone(sec, id)); });
      if (done.n && empty(done.n)) delete done.n;   // normDone 沒有就不放 n：留空的 n 會每次同步都多寫一次主文件
      if (s.ke) {   // jen：國二題、新文法字根的 ke。兩邊都用壓縮後的樣子比（分區只存答對幾次，封頂 2）
        const r = s.codec.unpack(R.d, {}), m = all ? {} : s.codec.unpack(s.codec.pack(o), {}), one = { agg: (x, y) => mergeAgg({ q: x }, { q: y }).q, learned: (x, y) => newest(x, y, evL) };
        ['agg', 'learned'].forEach(k => { if (o[k]) o[k] = keepK(o[k], id => !s.ke(id) || has(keep, k, id) || !(all || r[k][id] && m[k][id] && same(r[k][id], one[k](r[k][id], m[k][id])))); });
      } });
    o.mk = mk; o.done = done;
    return o;
  }
  // splitJH(doc, names＝全部) → { main, parts:{P:分區文件} }；joinJH(main, parts) → 合回一份（mk、done、國二 ke 聯集）
  function splitJH(doc, names) { names = names || Object.keys(JH_PARTS); const parts = {}; names.forEach(P => { parts[P] = normPart(doc, P); }); return { main: stripJH(doc, names), parts }; }
  function joinJH(main, parts) {
    let mk = obj(main.mk), done = obj(main.done), ke = null;
    Object.keys(obj(parts)).forEach(P => { const s = JH_PARTS[P] || {}; mk = mergeMk(mk, parts[P].mk); done = mergeDone(done, parts[P].done); if (s.ke && parts[P].d) ke = s.codec.unpack(parts[P].d, ke || main); });
    return Object.assign({}, main, { mk, done }, ke || {});
  }
  // 同步一份分區（sync.js：在主文件之前、五份同時；一份失敗不影響其他份）
  // io = { get(code, P) → {doc, etag}|null(404＝空文件), put(code, P, doc, etag|null) → {conflict?}, readLocal() → {mk, done, d?, agg?, learned?}, writeLocal(分區文件) }
  // 回傳 { ok, puts, same?, empty?, readOnly?, off?, conflict? }：off＝後端是舊版（GET ?part= 回了主文件）→ 這次不寫任何東西
  async function syncPart(io, code, P, opts) {
    const tries = (opts && opts.tries) || 4; let puts = 0;
    for (let i = 0; i < tries; i++) {
      const r = await io.get(code, P), rd = r && r.doc;
      if (r && (!rd || typeof rd !== 'object' || rd.part !== P)) return { ok: false, off: true, puts };
      const remote = normPart(rd, P), lc = io.readLocal(), merged = mergePart(remote, { mk: lc.mk, done: lc.done, d: normPart(Object.assign({}, lc, { mk: null, done: null }), P).d }, P, obj(remote.mk));
      io.writeLocal(merged);   // 分區有、本機沒有的聯集補回本機
      if (rd && num(rd.v, 0) > JH_V) return { ok: true, readOnly: true, puts };   // 新版格式：只讀不寫（不洗掉看不懂的欄位）
      if (rd ? canon(merged) === canon(remote) : !merged.mk && !merged.done && !merged.d) return rd ? { ok: true, same: true, puts } : { ok: true, empty: true, puts };
      const w = await io.put(code, P, rd && 'd' in rd && !(JH_PARTS[P] || {}).codec ? Object.assign({ d: rd.d }, merged) : merged, r ? r.etag : null);
      if (w && w.conflict) continue;   // 412／409：重讀重合併
      puts++; return { ok: true, puts };
    }
    return { ok: false, conflict: true, puts };
  }

  const ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  function normCode(s) { const c = String(s || '').toUpperCase().replace(/[\s-]/g, ''); return c.length === 8 && [...c].every(ch => ALPHA.includes(ch)) ? c.slice(0, 4) + '-' + c.slice(4) : null; }

  const SM = { DU_TOK, normDu, mergeDu, duAdd, duToks, mergeKeMk, MK_UP, UP_MAX, SERVER_MAX, BUDGET, budget, mkUp, packDoc, zip, unzip, KE_OLD_MS, stamp, STAMP_MAX_AHEAD, MAX_BYTES, VERSION, MAX_EQ, MAX_EQ_DEL, MK_DEL, rid, canon, bytes, normalize, merge, compact, expandBl, correctIds, syncOnce, scrOut, scrIn, normCode, normEq, eqFromLocal, ctrSum, normMk, mergeMk, normDone, mergeDone, docDone, zhDoneBack, N_ABC, normN, mergeN, MP_K, MX_K, FR_K, DD_DAYS, DD_MAX, DG_MAX_BYTES, ddDay, normDd, mergeDd, ddAdd, ddSum, normDg, mergeDg, normPg, mergePg, pgFromLocal, pgApply, COMIC_EPS, PG_MOCK, JH_V, JH_PART_MAX, JH_PART_RE, JH_PARTS, jhOn, normPart, mergePart, stripJH, splitJH, joinJH, syncPart };
  if (typeof module !== 'undefined' && module.exports) module.exports = SM;
  root.KESyncMerge = SM;
})(typeof window !== 'undefined' ? window : globalThis);
