/* 國中新增字根字首 12 個（2026-12-04 三座年級島）：國一 4 個、國二 8 個，例字 35 個。parts 合起來要等於 w。
   多一個 id 欄位（冊別前綴，g7a-／g7b-＝國一、g8a-／g8b-＝國二）：年級由 id 判定（grades.js trackOf 認 g7／g8），不另加年級欄位。
   引擎有 id 才改題號：學習項目 root:<id>、字根題 r:<id>:meaning|zh1|zh2、例字題 r:<冊別>-<slug(例字)>:word|type|type2（如 r:g8a-basement:word）；
   沒有 id 的舊 34 個照舊用 slug(p)，題號不變。例字選國一、國二課本新字為主；沒有課本字可用的照草案用 lv4 字（見 grammar-roots.md §2-3）。
   載入順序：放在 data/roots.js 後面（push 進同一個陣列）。 */
window.DATA_ROOTS.push(
{id:"g7a-ous",p:"-ous",t:"suffix",m:"具有…性質的",words:[{w:"dangerous",zh:"危險的",parts:["danger","ous"]},{w:"famous",zh:"有名的",parts:["fam","ous"]},{w:"delicious",zh:"好吃的",parts:["delici","ous"]}]},
{id:"g7a-or",p:"-or",t:"suffix",m:"做…動作的人",words:[{w:"actor",zh:"演員",parts:["act","or"]},{w:"visitor",zh:"訪客",parts:["visit","or"]},{w:"sailor",zh:"水手",parts:["sail","or"]}]},
{id:"g7b-al",p:"-al",t:"suffix",m:"與…有關的",words:[{w:"national",zh:"國家的",parts:["nation","al"]},{w:"traditional",zh:"傳統的",parts:["tradition","al"]},{w:"musical",zh:"音樂的",parts:["music","al"]}]},
{id:"g7b-ation",p:"-ation",t:"suffix",m:"…的行為（動詞變名詞）",words:[{w:"invitation",zh:"邀請",parts:["invit","ation"]},{w:"conversation",zh:"對話",parts:["convers","ation"]},{w:"information",zh:"資訊",parts:["inform","ation"]}]},
{id:"g8b-im-in",p:"im-/in-",t:"prefix",m:"不、非（反義）",words:[{w:"impossible",zh:"不可能的",parts:["im","possible"]},{w:"independent",zh:"獨立的",parts:["in","dependent"]},{w:"inexpensive",zh:"不貴的",parts:["in","expensive"]}]},
{id:"g8a-ment",p:"-ment",t:"suffix",m:"…的結果或地方（變名詞）",words:[{w:"basement",zh:"地下室",parts:["base","ment"]},{w:"movement",zh:"動作；移動",parts:["move","ment"]},{w:"department",zh:"部門",parts:["depart","ment"]}]},
{id:"g8b-ive",p:"-ive",t:"suffix",m:"有…傾向的、愛…的",words:[{w:"active",zh:"活躍的",parts:["act","ive"]},{w:"creative",zh:"有創意的",parts:["creat","ive"]},{w:"talkative",zh:"愛說話的",parts:["talk","ative"]}]},
{id:"g8a-ian",p:"-ian",t:"suffix",m:"精通…的人",words:[{w:"musician",zh:"音樂家",parts:["music","ian"]},{w:"magician",zh:"魔術師",parts:["magic","ian"]}]},
{id:"g8a-under",p:"under-",t:"prefix",m:"在…底下",words:[{w:"underline",zh:"在下面畫線",parts:["under","line"]},{w:"underwear",zh:"內衣褲",parts:["under","wear"]},{w:"underpass",zh:"地下道",parts:["under","pass"]}]},
{id:"g8b-ship",p:"-ship",t:"suffix",m:"…的關係、身分或能力",words:[{w:"friendship",zh:"友誼",parts:["friend","ship"]},{w:"leadership",zh:"領導能力",parts:["leader","ship"]},{w:"championship",zh:"錦標賽",parts:["champion","ship"]}]},
{id:"g8b-ity",p:"-ity",t:"suffix",m:"…的性質（形容詞變名詞）",words:[{w:"activity",zh:"活動",parts:["activ","ity"]},{w:"personality",zh:"個性",parts:["personal","ity"]},{w:"nationality",zh:"國籍",parts:["national","ity"]}]},
{id:"g8b-ence",p:"-ence",t:"suffix",m:"…的情況（-ent 形容詞變名詞）",words:[{w:"difference",zh:"差異",parts:["differ","ence"]},{w:"independence",zh:"獨立",parts:["independ","ence"]},{w:"intelligence",zh:"智慧",parts:["intellig","ence"]}]}
);
