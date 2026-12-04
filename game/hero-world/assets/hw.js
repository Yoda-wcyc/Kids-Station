(()=>{var L_=Object.create;var Ph=Object.defineProperty;var D_=Object.getOwnPropertyDescriptor;var N_=Object.getOwnPropertyNames;var U_=Object.getPrototypeOf,k_=Object.prototype.hasOwnProperty;var F_=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},yi=(n,t)=>{for(var e in t)Ph(n,e,{get:t[e],enumerable:!0})},O_=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of N_(t))!k_.call(n,s)&&s!==e&&Ph(n,s,{get:()=>t[s],enumerable:!(i=D_(t,s))||i.enumerable});return n};var z_=(n,t,e)=>(e=n!=null?L_(U_(n)):{},O_(t||!n||!n.__esModule?Ph(e,"default",{value:n,enumerable:!0}):e,n));var Tx=F_((Ex,Ju)=>{(function(n,t){var e=t();typeof Ju=="object"&&Ju.exports?Ju.exports=e:n.AILab=e})(typeof self<"u"?self:Ex,function(){"use strict";var n=[[0,-1],[1,0],[0,1],[-1,0]],t="NESW",e=2e4,i=999,s={edge:["\u524D\u9762\u662F\u5730\u5716\u7684\u908A\u908A","That's the edge of the map"],water:["\u5C0F\u65B9\u4E0D\u6703\u6E38\u6CF3","I can't swim"],wall:["\u524D\u9762\u64CB\u4F4F\u4E86\uFF0C\u592A\u9AD8\u722C\u4E0D\u4E0A\u53BB","Too high to climb"],drop:["\u592A\u9AD8\u4E86\uFF0C\u5C0F\u65B9\u4E0D\u6562\u8DF3","Too high to jump down"],digdrop:["\u6316\u4E86\u6703\u6389\u4E0B\u53BB","I would fall down"],hard:["\u6316\u4E0D\u52D5","I can't dig that"],tool:["\u8981\u66F4\u597D\u7684\u5DE5\u5177\u624D\u6316\u5F97\u52D5","I need a better tool"],empty:["\u80CC\u5305\u88E1\u6C92\u6709 {x} \u4E86","I'm out of {x}"],taken:["\u524D\u9762\u5DF2\u7D93\u6709\u65B9\u584A\u4E86","Something is already there"],full:["\u80CC\u5305\u6EFF\u4E86","My bag is full"],safe:["\u9019\u88E1\u4E0D\u80FD\u52D5","That spot is protected"],steps:["\u8DD1\u592A\u4E45\u4E86\uFF0C\u662F\u4E0D\u662F\u4E00\u76F4\u5728\u8F49\u5708\u5708\uFF1F","Too many steps \u2014 stuck in a loop?"],far:["\u96E2\u4F60\u592A\u9060\u4E86\uFF0C\u5C0F\u65B9\u5148\u505C\u4E0B\u4F86","Too far from you"],stop:["\u4F60\u6309\u4E86\u505C\u6B62","Stopped"],math:["\u4E0D\u80FD\u9664\u4EE5 0","Can't divide by 0"],index:["\u6E05\u55AE\u88E1\u6C92\u6709\u7B2C {x} \u500B","The list has no item #{x}"],list:["\u9019\u4E0D\u662F\u6E05\u55AE","That's not a list"],nopath:["\u627E\u4E0D\u5230\u8DEF\u904E\u53BB","I can't find a way there"]},r={};Object.keys(s).forEach(function(E){r[E]=s[E][0].replace("{x} ","\u65B9\u584A")});function o(E,H,U){var $=s[E];return $?$[H==="en"?1:0].replace("{x}",U!=null&&U!==""?U:H==="en"?"blocks":"\u65B9\u584A"):String(E||"")}var a={".":null,g:"grass",d:"dirt","#":"stone",c:"cobblestone",p:"planks",w:"water",s:"sand",l:"log",a:"coal_ore",i:"iron_ore",o:"gold_ore",D:"diamond_ore",G:"glass",b:"stone_bricks",x:"cracked_stone_bricks",W:"wool",R:"wool_red",Y:"wool_yellow",B:"wool_blue",N:"wool_green",K:"checker_black",k:"checker_white",f:"flower_rose",t:"torch",X:"bedrock"},h={grass:"\u8349\u5730",dirt:"\u6CE5\u571F",stone:"\u77F3\u982D",cobblestone:"\u788E\u77F3",planks:"\u6728\u677F",water:"\u6C34",sand:"\u6C99\u5B50",log:"\u6728\u982D",coal_ore:"\u7164\u7926",iron_ore:"\u9435\u7926",gold_ore:"\u91D1\u7926",diamond_ore:"\u947D\u77F3\u7926",glass:"\u73BB\u7483",stone_bricks:"\u77F3\u78DA",cracked_stone_bricks:"\u88C2\u958B\u7684\u77F3\u78DA",wool:"\u767D\u7F8A\u6BDB",wool_red:"\u7D05\u7F8A\u6BDB",wool_yellow:"\u9EC3\u7F8A\u6BDB",wool_blue:"\u85CD\u7F8A\u6BDB",wool_green:"\u7DA0\u7F8A\u6BDB",wool_orange:"\u6A59\u7F8A\u6BDB",wool_purple:"\u7D2B\u7F8A\u6BDB",wool_pink:"\u7C89\u7D05\u7F8A\u6BDB",wool_cyan:"\u9752\u7F8A\u6BDB",bricks:"\u7D05\u78DA",checker_black:"\u9ED1\u5730\u78DA",checker_white:"\u767D\u5730\u78DA",flower_rose:"\u73AB\u7470",torch:"\u706B\u628A",bedrock:"\u57FA\u5CA9",coal:"\u7164\u70AD",crystal:"\u6C34\u6676",leaves:"\u6A39\u8449",ruby_ore:"\u7D05\u6676\u7926"},c=function(E){return!!E&&E!=="water"&&!/^flower|^torch|^tall_grass/.test(E)},p=function(E){return E==="water"};function f(E,H,U){switch(U){case"empty":return!E.solid(H)&&!E.liquid(H);case"water":return!!H&&E.liquid(H);case"stone":return/^(stone|cobblestone|stone_bricks|cracked_stone_bricks|bedrock)$/.test(H||"");case"ore":return/_ore$/.test(H||"");case"wood":return/^(planks|log|spruce_log|spruce_planks)$/.test(H||"");case"wool":return/^wool/.test(H||"");default:return H===U}}var d={},g={grass:"0.24 0.42 0.23 0.04 0",dirt:"0.54 0.42 0.28 0.03 0",stone:"0.55 0.54 0.52 0.09 0",sand:"0.89 0.83 0.66 0.03 0",log:"0.72 0.56 0.38 0.1 0",leaves:"0.18 0.35 0.2 0.01 0",planks:"0.77 0.6 0.39 0.09 0",cobblestone:"0.48 0.47 0.45 0.1 0",coal_ore:"0.27 0.29 0.27 0.15 1",iron_ore:"0.72 0.61 0.49 0.17 1",ruby_ore:"0.78 0.31 0.27 0.2 1",bedrock:"0.23 0.24 0.23 -0.06 0",glass:"0.81 0.89 0.87 0.02 0",gold_block:"0.85 0.65 0.23 0.13 0",gold_ore:"0.76 0.62 0.31 0.19 1",diamond_ore:"0.47 0.71 0.68 0.21 1",torch:"0.95 0.77 0.42 0 0",wool:"0.93 0.9 0.82 0.05 0",sandstone:"0.85 0.78 0.61 0.07 0",cactus:"0.43 0.55 0.33 0.03 0",snow:"0.95 0.93 0.9 0.02 0",ice:"0.75 0.84 0.84 0.03 0",spruce_log:"0.61 0.48 0.33 0.1 0",spruce_leaves:"0.17 0.27 0.2 0.01 0",path:"0.71 0.6 0.43 0.03 0",flower_rose:"0.37 0.55 0.31 0 0",wool_red:"0.76 0.27 0.23 0.05 0",glass_red:"0.76 0.27 0.23 0.02 0",wool_orange:"0.85 0.54 0.24 0.05 0",glass_orange:"0.85 0.54 0.24 0.02 0",wool_yellow:"0.88 0.75 0.31 0.05 0",glass_yellow:"0.88 0.75 0.31 0.02 0",wool_green:"0.37 0.55 0.31 0.05 0",glass_green:"0.37 0.55 0.31 0.02 0",wool_cyan:"0.31 0.55 0.54 0.05 0",glass_cyan:"0.31 0.55 0.54 0.02 0",wool_blue:"0.3 0.42 0.6 0.05 0",glass_blue:"0.3 0.42 0.6 0.02 0",wool_purple:"0.48 0.36 0.56 0.05 0",glass_purple:"0.48 0.36 0.56 0.02 0",wool_pink:"0.85 0.6 0.65 0.05 0",glass_pink:"0.85 0.6 0.65 0.02 0",stone_bricks:"0.55 0.54 0.52 0.09 0",mossy_stone_bricks:"0.55 0.54 0.52 0.09 0",cracked_stone_bricks:"0.53 0.52 0.49 0.09 0",chiseled_stone:"0.55 0.54 0.52 0.09 0",smooth_stone:"0.6 0.6 0.57 0.09 0",polished_stone:"0.64 0.63 0.6 0.09 0",mossy_cobblestone:"0.48 0.47 0.45 0.09 0",bricks:"0.65 0.35 0.27 0.09 0",smooth_sandstone:"0.85 0.78 0.61 0.09 0",cut_sandstone:"0.83 0.75 0.56 0.09 0",checker_white:"0.91 0.89 0.84 0.09 0",checker_black:"0.23 0.24 0.23 0.09 0",spruce_planks:"0.55 0.42 0.28 0.09 0",bookshelf:"0.77 0.6 0.39 0.09 0",hay_bale:"0.85 0.72 0.38 0.03 0",barrel:"0.61 0.48 0.33 0.09 0",crate:"0.77 0.6 0.39 0.09 0",shadow_stone:"0.17 0.23 0.19 0.09 0",shadow_moss:"0.12 0.29 0.18 0.05 0",shadow_vein:"0.67 0.21 0.17 0.09 1",dark_crystal_ore:"0.5 0.41 0.64 0.19 1",dark_crystal:"0.16 0.13 0.22 0.25 0",shadow_bricks:"0.17 0.23 0.19 0.09 0",bamboo:"0.62 0.75 0.43 0.02 0",scaffold:"0.79 0.7 0.42 0.01 0",snow_block:"0.96 0.95 0.93 0.02 0"};Object.keys(g).forEach(function(E){d[E]=g[E].split(" ").map(Number)});var _=.1;function m(E,H){for(var U=d[E]||[.5,.5,.5,0,0],$=d[H]||[.5,.5,.5,0,0],O=0,b=0;b<4;b++)O+=(U[b]-$[b])*(U[b]-$[b]);var k=(U[4]-$[4])*_;return Math.sqrt(O+k*k)}function v(E,H){var U=null,$=1/0;if((H||[]).forEach(function(b){var k=m(E,b[0]);k<$&&($=k,U=b)}),!U)return{cls:"",conf:0};var O=1/0;return H.forEach(function(b){b[1]!==U[1]&&(O=Math.min(O,m(E,b[0])))}),{cls:U[1],conf:O===1/0?100:$+O===0?50:Math.round(100*O/($+O))}}var x={fwd:1,turn:1,dig:1,place:1,pave:1,floor:1,mark:1,swap:1},T={front:1,below:1,blocked:1,cango:1,goal:1,has:1,not:1,and:1,or:1},z={fwd:"bot_forward",dig:"bot_dig",place:"bot_place",pave:"bot_pave",floor:"bot_floor",rep:"controls_repeat",if:"controls_if",until:"controls_whileUntil",while:"controls_whileUntil",break:"controls_flow_statements",front:"bot_front_is",blocked:"bot_blocked",below:"bot_below_is",cango:"bot_can_go",not:"logic_negate",and:"logic_operation",or:"logic_operation",goal:"bot_at_goal",has:"bot_bag_has",def:"procedures_defnoreturn",call:"procedures_callnoreturn",defr:"procedures_defreturn",ret:"procedures_ifreturn",callr:"procedures_callreturn",set:"variables_set",var:"variables_get",chg:"math_change",say:"bot_say",cmp:"logic_compare","+":"math_arithmetic","-":"math_arithmetic","*":"math_arithmetic","/":"math_arithmetic",count:"bot_bag_count",for:"controls_for",pos:"bot_pos",rand:"math_random_int",list:"lists_create_with",item:"lists_getIndex",len:"lists_length",each:"controls_forEach",push:"lists_setIndex",scan:"bot_scan",find:"lists_indexOf",height:"bot_height",sort:"lists_sort",mark:"bot_mark",marked:"bot_marked",swap:"bot_swap",clf:"ai_classify",conf:"ai_confidence",cls:"ai_class",learn:"ai_practice",best:"ai_best_move",flood:"ai_flood",dist:"ai_dist",tell:"ai_tell"},P=/^[a-z][a-z0-9_]{0,30}$/,D=/^[A-Za-z_㐀-鿿][A-Za-z0-9_㐀-鿿]{0,7}$/,N=/^[A-Za-z0-9_]{1,12}$/,L={"=":1,"!=":1,"<":1,">":1,"<=":1,">=":1},S={"+":1,"-":1,"*":1,"/":1};function R(E,H){return E&&typeof E.bid=="string"&&E.bid.length<60&&(H.bid=E.bid),H}var F=function(E){return typeof E=="string"&&D.test(E)};function G(E,H){if(typeof E=="number")return isFinite(E)?Math.max(-1e6,Math.min(1e6,E)):null;if(typeof E=="string")return E.length<=40?E:E.slice(0,40);if(typeof E=="boolean")return E;if(!Array.isArray(E)||H>14)return null;var U=E[0],$=null,O,b,k=function(q){return G(q,H+1)},X=function(q){return q!=null};return U==="not"?(O=k(E[1]),$=X(O)&&["not",O]):U==="and"||U==="or"||S[U]||U==="rand"?(O=k(E[1]),b=k(E[2]),$=X(O)&&X(b)&&[U,O,b]):U==="cmp"?(O=k(E[2]),b=k(E[3]),$=L[E[1]]&&X(O)&&X(b)&&["cmp",E[1],O,b]):U==="front"||U==="below"||U==="has"||U==="count"?$=typeof E[1]=="string"&&P.test(E[1])&&[U,E[1]]:U==="cango"?$=(E[1]==="L"||E[1]==="R")&&["cango",E[1]]:U==="blocked"||U==="goal"||U==="scan"||U==="height"||U==="clf"||U==="conf"?$=[U]:U==="cls"?$=typeof E[1]=="string"&&["cls",E[1].slice(0,40)]:U==="dist"||U==="marked"?$=[U,E[1]==="F"?"F":"H"]:U==="pos"?$=["pos",E[1]==="z"?"z":E[1]==="y"?"y":"x"]:U==="var"?$=F(E[1])&&["var",E[1]]:U==="callr"?$=F(E[1])&&["callr",E[1],et(E[2],H)]:U==="list"?($=["list"],E.slice(1,11).forEach(function(q){q=k(q),$.push(X(q)?q:0)})):U==="item"||U==="find"?(O=k(E[1]),b=k(E[2]),$=X(O)&&X(b)&&[U,O,b]):U==="len"?(O=k(E[1]),$=X(O)&&["len",O]):U==="sort"&&(O=k(E[1]),$=X(O)&&["sort",O,E[2]==="desc"?"desc":"asc"]),$?R(E,$):null}function et(E,H){return(Array.isArray(E)?E.slice(0,3):[]).map(function(U){return U=G(U,H+1),U??0})}function it(E){var H=[];return(Array.isArray(E)?E:[]).forEach(function(U){F(U)&&H.indexOf(U)<0&&H.length<3&&H.push(U)}),H}var j=function(E,H){var U=G(E,H||0);return U??null};function ct(E,H){if(H=H||0,!Array.isArray(E)||H>14)return[];var U=[];return E.forEach(function($){if(Array.isArray($)){var O=$[0],b=null,k,X,q=function(wt){return ct(wt,H+1)},V=function(wt){var At=G(wt,H+1);return At===void 0?null:At};if(O==="fwd"||O==="break"||O==="mark"||O==="swap"||O==="best"||O==="flood")b=[O];else if(O==="turn")b=$[1]==="L"||$[1]==="R"?["turn",$[1]]:null;else if(O==="dig")b=["dig",$[1]==="U"||$[1]==="D"?$[1]:"F"];else if(O==="place")b=typeof $[1]=="string"&&P.test($[1])?["place",$[1],$[2]==="FU"?"FU":"F"]:null;else if(O==="pave")b=typeof $[1]=="string"&&P.test($[1])?[O,$[1]]:null;else if(O==="floor")X=typeof $[1]=="string"&&P.test($[1])?$[1]:V($[1]),b=X!==null?["floor",X]:null;else if(O==="rep")X=typeof $[1]=="number"?Math.max(0,Math.min(99,Math.floor(+$[1]||0))):V($[1]),b=X!==null?["rep",X,q($[2])]:null;else if(O==="if")k=j($[1],H+1),b=k!==null&&["if",k,q($[2]),Array.isArray($[3])?q($[3]):null];else if(O==="until"||O==="while")k=j($[1],H+1),b=k!==null&&[O,k,q($[2])];else if(O==="def"&&H===0)b=F($[1])?["def",$[1],it($[2]),q($[3])]:null;else if(O==="defr"&&H===0)X=$[4]==null?null:V($[4]),b=F($[1])?["defr",$[1],it($[2]),q($[3]),X]:null;else if(O==="call")b=F($[1])?["call",$[1],et($[2],H)]:null;else if(O==="ret")b=["ret",$[1]==null?null:V($[1])];else if(O==="set"||O==="chg")X=V($[2]),b=F($[1])&&X!==null?[O,$[1],X]:null;else if(O==="say")X=V($[1]),b=X!==null?["say",X]:null;else if(O==="for"){var It=V($[2]),at=V($[3]),Lt=$[4]==null?1:V($[4]);b=F($[1])&&It!==null&&at!==null&&Lt!==null?["for",$[1],It,at,Lt,q($[5])]:null}else O==="each"?(X=V($[2]),b=F($[1])&&X!==null?["each",$[1],X,q($[3])]:null):O==="push"?(X=V($[1]),k=V($[2]),b=X!==null&&k!==null?["push",X,k]:null):O==="learn"?b=["learn",Math.max(1,Math.min(100,Math.floor(+$[1]||1)))]:O==="tell"&&(b=["tell",/^(dig|place|go)$/.test($[1])?$[1]:"?",typeof $[2]=="string"&&P.test($[2])?$[2]:"?",typeof $[3]=="string"&&N.test($[3])?$[3]:"?",$[4]>=1&&$[4]<=9?Math.floor($[4]):"?"]);b&&U.push(R($,b))}}),U}function xt(E){switch(E[0]){case"rep":return[E[1]].concat(E[2]||[]);case"if":return[E[1]].concat(E[2]||[],E[3]||[]);case"until":case"while":return[E[1]].concat(E[2]||[]);case"def":return E[3]||[];case"defr":return(E[3]||[]).concat([E[4]]);case"call":case"callr":return E[2]||[];case"ret":case"say":case"len":case"floor":return[E[1]];case"set":case"chg":return[E[2]];case"for":return[E[2],E[3],E[4]].concat(E[5]||[]);case"each":return[E[2]].concat(E[3]||[]);case"push":case"item":case"find":case"and":case"or":case"+":case"-":case"*":case"/":case"rand":return[E[1],E[2]];case"cmp":return[E[2],E[3]];case"not":case"sort":return[E[1]];case"list":return E.slice(1)}return[]}function Z(E,H){var U=function($){!Array.isArray($)||typeof $[0]!="string"||(H($),xt($).forEach(U))};(E||[]).forEach(U)}function ft(E){var H=0;return Z(E,function(U){U[0]!=="cls"&&H++}),H}function tt(E){return E[0]==="turn"?E[1]==="L"?"bot_turn_left":"bot_turn_right":E[0]==="rep"&&typeof E[1]!="number"?"controls_repeat_ext":E[0]==="floor"&&!(typeof E[1]=="string"&&P.test(E[1]))?"bot_floor_ext":z[E[0]]}function st(E){var H={};return Z(E,function(U){var $=tt(U);$&&(H[$]=1)}),Object.keys(H)}function mt(E,H){return E.indexOf(H)>=0||H==="controls_repeat"&&E.indexOf("controls_repeat_ext")>=0||H==="bot_floor"&&E.indexOf("bot_floor_ext")>=0}var Dt={\u7D05:"wool_red",\u9EC3:"wool_yellow",\u85CD:"wool_blue",\u7DA0:"wool_green",\u6A59:"wool_orange",\u7D2B:"wool_purple",\u7C89\u7D05:"wool_pink",\u9752:"wool_cyan",\u767D:"wool",\u9ED1:"checker_black",red:"wool_red",yellow:"wool_yellow",blue:"wool_blue",green:"wool_green",orange:"wool_orange",purple:"wool_purple",pink:"wool_pink",cyan:"wool_cyan",white:"wool",black:"checker_black"};function Ot(E){if(typeof E!="string")return null;if(E=E.trim(),P.test(E)&&!Dt[E])return E;if(Dt[E.replace(/色$/,"")])return Dt[E.replace(/色$/,"")];var H=null;return Object.keys(h).forEach(function(U){h[U]===E&&(H=U)}),H}function pe(E){var H=n[E.d&3];return[E.x+H[0],E.y,E.z+H[1]]}function Wt(E,H,U,$){var O=E.inBounds?E.inBounds(H,U,$):!0;return O===!0?null:typeof O=="string"?O:"edge"}var ce=function(E,H,U,$){return E.solid(E.get(H,U,$))},ot=function(E,H,U,$){var O=E.get(H,U,$);return!!O&&E.liquid(O)};function nt(E,H,U){var $=n[U&3],O=H.x+$[0],b=H.z+$[1],k=H.y,X=Wt(E,O,k,b);return X?{err:X}:ot(E,O,k,b)?{err:"water"}:ce(E,O,k,b)?!Wt(E,O,k+1,b)&&!ce(E,O,k+1,b)&&!ot(E,O,k+1,b)&&!ce(E,H.x,k+1,H.z)?{to:[O,k+1,b]}:{err:"wall"}:ce(E,O,k-1,b)?{to:[O,k,b]}:ot(E,O,k-1,b)?{err:"water"}:k-2>=0&&ce(E,O,k-2,b)?{to:[O,k-1,b]}:{err:"drop"}}function pt(E,H,U){var $=E[0],O;if($==="not")return!pt(E[1],H,U);if($==="and")return pt(E[1],H,U)&&pt(E[2],H,U);if($==="or")return pt(E[1],H,U)||pt(E[2],H,U);if($==="goal"){var b=U.flag;return!!b&&H.x===b[0]&&H.y===b[1]&&H.z===b[2]}if($==="has")return(U.has?U.has(E[1]):0)>0;if($==="blocked")return!!nt(U,H,H.d).err;if($==="cango")return!nt(U,H,H.d+(E[1]==="R"?1:3)&3).err;if($==="front"){if(O=pe(H),Wt(U,O[0],O[1],O[2]))return!1;var k=U.get(O[0],O[1],O[2]);return E[1]==="water"&&!U.solid(k)&&ot(U,O[0],O[1]-1,O[2])?!0:f(U,k,E[1])}return $==="below"?f(U,U.get(H.x,H.y-1,H.z),E[1]):!1}function St(E,H){this.code=E,this.x=H}var dt=function(E,H,U){return E+","+H+","+U};function Kt(E,H){return E.size?E.size[1]:H+16}function he(E,H,U,$){for(var O=0,b=Kt(E,U);U+O<b&&!Wt(E,H,U+O,$)&&ce(E,H,U+O,$);)O++;return O}function le(E,H,U){var $=H[0],O={changed:[]},b=function(Un,Ze,hn,Cn){U.set(Un,Ze,hn,Cn),O.changed.push([Un,Ze,hn,Cn])},k=function(Un){if(!(U.has(Un)>0)||!U.take(Un))throw new St("empty",Un)};if($==="fwd"){var X=nt(U,E,E.d);if(X.err)throw new St(X.err);E.x=X.to[0],E.y=X.to[1],E.z=X.to[2],U.moved&&U.moved(E)}else if($==="turn")E.d=E.d+(H[1]==="R"?1:3)&3;else if($==="dig"){var q=H[1]==="F"?pe(E):[E.x,E.y+(H[1]==="U"?1:-1),E.z],V=Wt(U,q[0],q[1],q[2]);if(V||q[1]<0)throw new St(V||"edge");var It=U.get(q[0],q[1],q[2]);if(!U.solid(It))return O;var at=U.canDig?U.canDig(q[0],q[1],q[2],It):It==="bedrock"?"hard":!0;if(at!==!0)throw new St(typeof at=="string"?at:"hard");if(H[1]==="D"&&!ce(U,E.x,E.y-2,E.z))throw new St("digdrop");var Lt=U.dropOf?U.dropOf(It):It;if(Lt&&U.room&&!U.room(Lt))throw new St("full");b(q[0],q[1],q[2],null),Lt&&(U.give(Lt),O.got=Lt),H[1]==="D"&&(E.y--,U.moved&&U.moved(E))}else if($==="place"||$==="pave"){var wt=pe(E),At=$==="pave"?wt[1]-1:H[2]==="FU"?wt[1]+1:wt[1],Yt=Wt(U,wt[0],At,wt[2]);if(Yt||At<0)throw new St(Yt||"edge");var xe=U.get(wt[0],At,wt[2]);if($==="pave"?xe&&!U.liquid(xe):U.solid(xe))throw new St("taken");var Pt=U.canPlace?U.canPlace(wt[0],At,wt[2]):!0;if(Pt!==!0)throw new St(typeof Pt=="string"?Pt:"safe");k(H[1]),b(wt[0],At,wt[2],H[1])}else if($==="floor"){var Gt=U.get(E.x,E.y-1,E.z);if(U.solid(Gt)){var Pe=U.canDig?U.canDig(E.x,E.y-1,E.z,Gt):Gt==="bedrock"?"hard":!0;if(Pe!==!0)throw new St(typeof Pe=="string"?Pe:"hard");var fe=U.dropOf?U.dropOf(Gt):Gt;if(fe&&U.room&&!U.room(fe))throw new St("full");fe&&(U.give(fe),O.got=fe)}k(H[1]),b(E.x,E.y-1,E.z,H[1])}else if($==="mark")U.markers||(U.markers={}),U.markers[dt(E.x,E.y,E.z)]=1,O.mark=[E.x,E.y,E.z];else if($==="swap"){var Se=pe(E),un=n[E.d+1&3],Bt=[Se[0]+un[0],Se[1],Se[2]+un[1]],yn=Wt(U,Se[0],Se[1],Se[2])||Wt(U,Bt[0],Bt[1],Bt[2]);if(yn)throw new St(yn);for(var Re=E.y,an=Kt(U,E.y);Re<an&&!(Wt(U,Se[0],Re,Se[2])||Wt(U,Bt[0],Re,Bt[2]));Re++){var ne=U.get(Se[0],Re,Se[2]),Ke=U.get(Bt[0],Re,Bt[2]);ne!==Ke&&(b(Se[0],Re,Se[2],Ke),b(Bt[0],Re,Bt[2],ne))}}return O}function Zt(E,H,U){var $={},O={},b=[[H.x,H.y,H.z]],k=dt(H.x,H.y,H.z),X=0;for($[k]=b[0];b.length&&X++<(U||4e3);){var q=b.shift(),V=dt(q[0],q[1],q[2]);O[V]=[];for(var It=0;It<4;It++){var at=nt(E,{x:q[0],y:q[1],z:q[2],d:It},It);if(!at.err){var Lt=dt(at.to[0],at.to[1],at.to[2]);O[V].push([It,Lt]),$[Lt]||($[Lt]=at.to,b.push(at.to))}}}return{pos:$,adj:O,start:k}}function _t(E,H,U){var $=Zt(E,H),O={},b=[$.start],k={};for(k[$.start]=1;b.length;){var X=b.shift();if(U(X,$.pos[X])){for(var q=[];O[X];)q.unshift(O[X][0]),X=O[X][1];return q}($.adj[X]||[]).forEach(function(V){k[V[1]]||(k[V[1]]=1,O[V[1]]=[V[0],X],b.push(V[1]))})}return null}var Ht=function(E){return typeof E=="number"?E:typeof E=="boolean"?E?1:0:typeof E=="string"&&/^\s*-?\d+(\.\d+)?\s*$/.test(E)?+E:0},se=function(E){return typeof E=="number"?E:typeof E=="string"&&/^\s*-?\d+(\.\d+)?\s*$/.test(E)?+E:null},Ae=function(E){return Array.isArray(E)?E.length>0:!!E};function ke(E,H){if(Array.isArray(E)||Array.isArray(H))return Array.isArray(E)&&Array.isArray(H)&&E.length===H.length&&E.every(function(O,b){return ke(O,H[b])});var U=se(E),$=se(H);return U!==null&&$!==null?Math.abs(U-$)<1e-9:typeof E=="boolean"||typeof H=="boolean"?E===H:String(E??"").trim().toLowerCase()===String(H??"").trim().toLowerCase()}function Me(E,H){return H&&typeof H=="object"&&!Array.isArray(H)&&Array.isArray(H.any)?H.any.some(function(U){return Me(E,U)}):Array.isArray(H)?Array.isArray(E)&&E.length===H.length&&H.every(function(U,$){return Me(E[$],U)}):ke(E,H)?!0:typeof H=="string"&&P.test(H)&&typeof E=="string"?ke(E,h[H]||"")||ke(E,H.replace(/_/g," ")):!1}function Ee(E,H){return Array.isArray(E)?"["+E.map(function(U){return Ee(U,H)}).join(", ")+"]":typeof E=="boolean"?H==="en"?E?"yes":"no":E?"\u662F":"\u5426":typeof E=="number"?String(Math.round(E*100)/100):typeof E=="string"&&P.test(E)&&h[E]?H==="en"?E.replace(/_/g," "):h[E]:E==null?"":String(E)}function K(E){var H=E>>>0||1;return function(){H=H+1831565813>>>0;var U=H;return U=Math.imul(U^U>>>15,U|1),U^=U+Math.imul(U^U>>>7,U|61),((U^U>>>14)>>>0)/4294967296}}var cn={flag:10,water:-5,crystal:0,step:0,wall:-1},Ge=.5,B=.95,w=.2,rt=40;function ht(E){this.v=E}var bt={brk:1};function Vt(E,H,U,$){$=$||{};var O={x:H.x,y:H.y,z:H.z,d:H.d&3},b=$.maxActions||300,k=$.maxThink||e,X=$.lang,q=$.ai||{},V={actions:0,think:0,looks:0,done:!1,err:null},It=$.trusted?E:ct(E),at={},Lt={},wt=[],At={},Yt={},xe=K($.seed||1),Pt=null,Gt=null,Pe=0,fe=null;U.markers||(U.markers={}),(It||[]).forEach(function(gt){(gt[0]==="def"||gt[0]==="defr")&&(at[gt[1]]=gt)});var Se=function(){return{x:O.x,y:O.y,z:O.z,d:O.d}},un=function(gt){var zt=typeof gt=="string"&&q.alias?q.alias[gt.trim().toLowerCase()]:null;return zt??gt};Yt[dt(O.x,O.y,O.z)]=1;function Bt(){if(++V.think>k)throw new St("steps")}function yn(gt,zt){return gt&&Object.prototype.hasOwnProperty.call(gt,zt)?gt[zt]:Object.prototype.hasOwnProperty.call(Lt,zt)?Lt[zt]:0}function Re(gt,zt,me){gt&&Object.prototype.hasOwnProperty.call(gt,zt)?gt[zt]=me:Lt[zt]=me}function*an(gt,zt){if(fe=zt||gt,++V.actions>b)throw new St("steps");var me=Se(),ie=le(O,gt,U);Yt[dt(O.x,O.y,O.z)]=1,yield{ok:!0,op:zt&&zt[0]==="best"?"best":gt[0],node:fe,bid:fe.bid||null,from:me,to:Se(),changed:ie.changed,got:ie.got||null,mark:ie.mark||null,bag:U.bag?Object.assign({},U.bag):null,n:V.actions}}function ne(gt,zt){var me={ok:!0,op:gt,node:fe,bid:fe&&fe.bid||null,from:Se(),to:Se(),changed:[],got:null,n:V.actions};return Object.keys(zt||{}).forEach(function(ie){me[ie]=zt[ie]}),me}function*Ke(gt,zt){for(var me=0;me<(gt||[]).length;me++)Bt(),yield*Ze(gt[me],zt)}function*Un(gt,zt){try{yield*Ke(gt,zt)}catch(me){if(me===bt)return!0;throw me}return!1}function*Ze(gt,zt){var me=gt[0],ie,ze,ee,tn;if(me==="floor"&&!(typeof gt[1]=="string"&&P.test(gt[1]))){if(ie=yield*de(gt[1],zt),ee=Ot(ie),fe=gt,!ee)throw new St("empty",Ee(ie,X));var wn=["floor",ee];wn.bid=gt.bid,yield*an(wn,gt);return}if(x[me]){yield*an(gt);return}switch(me){case"rep":for(ee=typeof gt[1]=="number"?gt[1]:Math.max(0,Math.min(999,Math.floor(Ht(yield*de(gt[1],zt))))),ze=0;ze<ee&&(Bt(),!(yield*Un(gt[2],zt)));ze++);return;case"if":ie=Ae(yield*de(gt[1],zt)),(ie?gt[2]:gt[3])&&(yield*Ke(ie?gt[2]:gt[3],zt));return;case"until":case"while":for(;Bt(),ie=Ae(yield*de(gt[1],zt)),!((me==="until"?ie:!ie)||(yield*Un(gt[2],zt))););return;case"break":throw bt;case"def":case"defr":return;case"call":fe=gt,yield*hn(gt,zt);return;case"ret":throw new ht(gt[1]==null?0:yield*de(gt[1],zt));case"set":Re(zt,gt[1],yield*de(gt[2],zt));return;case"chg":ie=yield*de(gt[2],zt),Re(zt,gt[1],Ht(yn(zt,gt[1]))+Ht(ie));return;case"say":ie=yield*de(gt[1],zt),fe=gt,wt.push(ie),yield ne("say",{value:ie,text:Ee(ie,X)});return;case"for":{for(var pn=Ht(yield*de(gt[2],zt)),Jn=Ht(yield*de(gt[3],zt)),Ri=Math.abs(Ht(yield*de(gt[4],zt)))||1,mi=pn;(pn<=Jn?mi<=Jn:mi>=Jn)&&(Bt(),Re(zt,gt[1],mi),!(yield*Un(gt[5],zt)));mi+=pn<=Jn?Ri:-Ri);return}case"each":if(tn=yield*de(gt[2],zt),!Array.isArray(tn))throw fe=gt,new St("list");for(tn=tn.slice(),ze=0;ze<tn.length&&(Bt(),Re(zt,gt[1],tn[ze]),!(yield*Un(gt[3],zt)));ze++);return;case"push":if(tn=yield*de(gt[1],zt),ie=yield*de(gt[2],zt),!Array.isArray(tn))throw fe=gt,new St("list");tn.length<200&&tn.push(ie);return;case"learn":fe=gt,yield ne("learn",{frames:Oi(gt[1])});return;case"best":{var en=Pt&&Pt[dt(O.x,O.y,O.z)];if(en){var Ne=Math.max.apply(null,en);en[O.d]!==Ne&&(O.d=en.indexOf(Ne))}yield*an(["fwd"],gt);return}case"flood":fe=gt,yield ne("flood",{rings:vi()});return;case"tell":yield*ks(gt);return}}function*hn(gt,zt){var me=at[gt[1]];if(!me)return 0;if(++Pe>40)throw new St("steps");for(var ie={},ze=0,ee=0;ee<me[2].length;ee++)ie[me[2][ee]]=gt[2]&&gt[2][ee]!=null?yield*de(gt[2][ee],zt):0;try{yield*Ke(me[3],ie),me[0]==="defr"&&me[4]!=null&&(ze=yield*de(me[4],ie))}catch(tn){if(tn instanceof ht)ze=tn.v;else if(tn!==bt)throw tn}finally{Pe--}return ze}function Cn(gt){if(!Array.isArray(gt))throw new St("list");return gt}function*de(gt,zt){if(!Array.isArray(gt))return gt??0;Bt();var me=gt[0],ie,ze,ee,tn;switch(me){case"var":return yn(zt,gt[1]);case"+":case"-":case"*":case"/":if(ie=Ht(yield*de(gt[1],zt)),ze=Ht(yield*de(gt[2],zt)),me==="/"&&ze===0)throw fe=gt,new St("math");return me==="+"?ie+ze:me==="-"?ie-ze:me==="*"?ie*ze:ie/ze;case"cls":return gt[1];case"cmp":switch(ie=un(yield*de(gt[2],zt)),ze=un(yield*de(gt[3],zt)),gt[1]){case"=":return ke(ie,ze);case"!=":return!ke(ie,ze);case"<":return Ht(ie)<Ht(ze);case">":return Ht(ie)>Ht(ze);case"<=":return Ht(ie)<=Ht(ze);default:return Ht(ie)>=Ht(ze)}case"not":return!Ae(yield*de(gt[1],zt));case"and":return Ae(yield*de(gt[1],zt))&&Ae(yield*de(gt[2],zt));case"or":return Ae(yield*de(gt[1],zt))||Ae(yield*de(gt[2],zt));case"count":return U.has?U.has(gt[1]):0;case"pos":return O[gt[1]];case"rand":return ie=Math.round(Ht(yield*de(gt[1],zt))),ze=Math.round(Ht(yield*de(gt[2],zt))),ie>ze&&(ee=ie,ie=ze,ze=ee),ie+Math.floor(xe()*(ze-ie+1));case"callr":return yield*hn(gt,zt);case"list":for(ee=[],ie=1;ie<gt.length;ie++)ee.push(yield*de(gt[ie],zt));return ee;case"item":if(ee=Cn(yield*de(gt[1],zt)),ie=Math.floor(Ht(yield*de(gt[2],zt))),ie<1||ie>ee.length)throw fe=gt,new St("index",ie);return ee[ie-1];case"len":return Cn(yield*de(gt[1],zt)).length;case"find":for(ee=Cn(yield*de(gt[1],zt)),ie=yield*de(gt[2],zt),ze=0;ze<ee.length;ze++)if(ke(ee[ze],ie))return ze+1;return 0;case"sort":return ee=Cn(yield*de(gt[1],zt)).slice(),ee.sort(function(wn,pn){var Jn=se(wn),Ri=se(pn);return Jn!==null&&Ri!==null?Jn-Ri:String(wn).localeCompare(String(pn))}),gt[2]==="desc"&&ee.reverse(),ee;case"scan":return V.looks++,ee=pe(O),Wt(U,ee[0],ee[1],ee[2])?"":U.get(ee[0],ee[1],ee[2])||"";case"height":return V.looks++,ee=pe(O),he(U,ee[0],ee[1],ee[2]);case"marked":return gt[1]==="H"?!!U.markers[dt(O.x,O.y,O.z)]:(ee=nt(U,O,O.d),ee=ee.err?pe(O):ee.to,!!U.markers[dt(ee[0],ee[1],ee[2])]);case"clf":case"conf":return ee=pe(O),tn=Wt(U,ee[0],ee[1],ee[2])?null:U.get(ee[0],ee[1],ee[2]),!tn||!U.solid(tn)?me==="clf"?"":0:(ie=v(tn,q.examples),me==="clf"?(At[dt(ee[0],ee[1],ee[2])]={id:tn,g:ie.cls},ie.cls):ie.conf);case"dist":return Gt?gt[1]==="H"?Gt[dt(O.x,O.y,O.z)]!=null?Gt[dt(O.x,O.y,O.z)]:i:(ee=nt(U,O,O.d),ee.err||Gt[dt(ee.to[0],ee.to[1],ee.to[2])]==null?i:Gt[dt(ee.to[0],ee.to[1],ee.to[2])]):i}return pt(gt,O,U)}function vi(){var gt=U.flag;if(Gt={},!gt)return[];var zt=Zt(U,O),me={};Object.keys(zt.adj).forEach(function(wn){zt.adj[wn].forEach(function(pn){(me[pn[1]]=me[pn[1]]||[]).push(wn)})});var ie=dt(gt[0],gt[1],gt[2]);if(!zt.pos[ie])return[];var ze=[],ee=[ie];for(Gt[ie]=0;ee.length;){ze.push(ee.map(function(wn){return zt.pos[wn].concat([Gt[wn]])}));var tn=[];ee.forEach(function(wn){(me[wn]||[]).forEach(function(pn){Gt[pn]==null&&(Gt[pn]=Gt[wn]+1,tn.push(pn))})}),ee=tn}return ze}function Oi(gt){var zt=Object.assign({},cn,q.reward||{}),me=U.flag,ie={};Pt=Pt||{},(q.bonus||[]).forEach(function(ri){ie[dt(ri[0],ri[1],ri[2])]=1});for(var ze=function(ri){return Pt[ri]||(Pt[ri]=[0,0,0,0])},ee=[],tn=Math.max(1,Math.round(gt/10)),wn=1;wn<=gt;wn++){for(var pn={x:O.x,y:O.y,z:O.z,d:0},Jn=0;Jn<rt;Jn++){var Ri=dt(pn.x,pn.y,pn.z),mi=ze(Ri),en,Ne=Math.max.apply(null,mi);if(xe()<w)en=Math.floor(xe()*4);else{var Fs=[0,1,2,3].filter(function(ri){return mi[ri]===Ne});en=Fs[Math.floor(xe()*Fs.length)]}var zi=nt(U,pn,en),rn=zt.step,Ye=!1,In=pn;if(zi.err==="water")rn+=zt.water,Ye=!0;else if(zi.err)rn+=zt.wall;else{In={x:zi.to[0],y:zi.to[1],z:zi.to[2],d:en};var si=dt(In.x,In.y,In.z);me&&In.x===me[0]&&In.y===me[1]&&In.z===me[2]?(rn+=zt.flag,Ye=!0):ie[si]&&(rn+=zt.crystal)}var rl=ze(dt(In.x,In.y,In.z));if(mi[en]+=Ge*(rn+(Ye?0:B*Math.max.apply(null,rl))-mi[en]),pn=In,Ye)break}(wn%tn===0||wn===gt)&&ee.push(Object.keys(Pt).map(function(ri){var bs=ri.split(",").map(Number);return bs.concat([Math.round(Math.max.apply(null,Pt[ri])*10)/10])}))}return ee}function*ks(gt){var zt=q.guess||{},me=q.spots||[],ie=function(rn){return rn==="?"},ze=ie(gt[3])?zt.where||me[0]&&me[0].id:gt[3],ee=me.filter(function(rn){return rn.id===ze})[0];if(fe=gt,!ee||!(ee.cells||[]).length)throw new St("nopath");var tn=ie(gt[1])?zt.act||"go":gt[1],wn=ie(gt[4])?zt.n||1:gt[4],pn=null;ee.cells.forEach(function(rn){var Ye=U.get(rn[0],rn[1],rn[2]);!pn&&U.solid(Ye)&&(pn=Ye)});var Jn=ie(gt[2])?zt.what||pn:gt[2];function*Ri(rn){var Ye=rn-O.d+4&3;Ye===1?yield*an(["turn","R"],gt):Ye===3?yield*an(["turn","L"],gt):Ye===2&&(yield*an(["turn","R"],gt),yield*an(["turn","R"],gt))}function*mi(rn){if(fe=gt,!rn)throw new St("nopath");for(var Ye=0;Ye<rn.length;Ye++)yield*Ri(rn[Ye]),yield*an(["fwd"],gt)}function*en(rn){var Ye=function(In){for(var si=0;si<4;si++)if(In[1]===rn[1]&&In[0]+n[si][0]===rn[0]&&In[2]+n[si][1]===rn[2])return si;return-1};yield*mi(_t(U,O,function(In,si){return Ye(si)>=0})),yield*Ri(Ye([O.x,O.y,O.z]))}if(tn==="go"){var Ne=ee.cells[0];yield*mi(_t(U,O,function(rn,Ye){return Ye[0]===Ne[0]&&Ye[1]===Ne[1]&&Ye[2]===Ne[2]}));return}for(var Fs=0;Fs<wn;Fs++){var zi=ee.cells.filter(function(rn){var Ye=U.get(rn[0],rn[1],rn[2]);return tn==="dig"?U.solid(Ye)&&(!Jn||f(U,Ye,Jn)):!U.solid(Ye)})[0];if(!zi)return;yield*en(zi),yield*an(tn==="dig"?["dig","F"]:["place",Jn||"planks","F"],gt)}}var uh=(function*(){try{yield*Ke(It,null)}catch(gt){if(gt===bt||gt instanceof ht)return;throw gt}})();function hh(){if(V.done)return null;try{var gt=uh.next();return gt.done?(V.done=!0,null):gt.value}catch(me){if(!(me instanceof St))throw me;V.done=!0,V.err=me.code;var zt=fe;return{ok:!1,op:zt?zt[0]:null,node:zt||null,bid:zt&&zt.bid||null,from:Se(),to:Se(),changed:[],err:me.code,x:me.x!=null?me.x:null,msg:o(me.code,X,me.code==="empty"&&me.x?U.name?U.name(me.x):h[me.x]||me.x:me.x),n:V.actions}}}return{step:hh,robot:O,state:V,says:wt,guesses:At,visited:Yt,stop:function(){V.done||(V.done=!0,V.err="stop")}}}function $t(E,H,U,$){for(var O=Vt(E,H,U,$),b=[],k;k=O.step();)b.push(k);var X=b[b.length-1],q=X&&!X.ok?X:null;return{trace:b,robot:O.robot,actions:O.state.actions,think:O.state.think,looks:O.state.looks,err:O.state.err,msg:q?q.msg:O.state.err?o(O.state.err,$&&$.lang):"",says:O.says,guesses:O.guesses,visited:O.visited}}function Et(E,H){var U=E.size||[5,4,5],$=U[0],O=U[1],b=U[2],k=H&&H.layers||E.layers||[],X=H&&H.bot||E.bot||{},q=Object.assign({},E.marks||{},H&&H.marks||{}),V=Object.assign({},a,E.palette||{}),It={},at=function(Pt,Gt,Pe){return Pt+","+Gt+","+Pe};k.forEach(function(Pt,Gt){(Pt||[]).forEach(function(Pe,fe){String(Pe).split("").forEach(function(Se,un){var Bt=V[Se];Bt&&(It[at(un,Gt,fe)]=Bt)})})});var Lt={};Object.keys(X.bag||{}).forEach(function(Pt){var Gt=Math.floor(+X.bag[Pt]||0);Gt>0&&(Lt[Pt]=Gt)});var wt=(q.crystals||[]).map(function(Pt){return{at:Pt,got:!1}}),At={size:U,cells:It,bag:Lt,marks:q,crystals:wt,flag:q.flag||null,start:Object.assign({},It),markers:{},get:function(Pt,Gt,Pe){return It[at(Pt,Gt,Pe)]||null},set:function(Pt,Gt,Pe,fe){fe?It[at(Pt,Gt,Pe)]=fe:delete It[at(Pt,Gt,Pe)]},solid:c,liquid:p,inBounds:function(Pt,Gt,Pe){return Pt>=0&&Pe>=0&&Pt<$&&Pe<b&&Gt<O},canDig:function(Pt,Gt,Pe,fe){return fe==="bedrock"?"hard":!0},has:function(Pt){return Lt[Pt]||0},take:function(Pt){return Pt==="crystal"||!(Lt[Pt]>0)?!1:(--Lt[Pt]||delete Lt[Pt],!0)},give:function(Pt){return Lt[Pt]=(Lt[Pt]||0)+1,!0},moved:function(Pt){wt.forEach(function(Gt){!Gt.got&&Gt.at[0]===Pt.x&&Gt.at[1]===Pt.y&&Gt.at[2]===Pt.z&&(Gt.got=!0,Lt.crystal=(Lt.crystal||0)+1)})},name:function(Pt){return h[Pt]||Pt},count:function(Pt){var Gt=0;return Object.keys(It).forEach(function(Pe){It[Pe]===Pt&&Gt++}),Gt}},Yt=X.at||[0,1,0],xe={x:Yt[0]|0,y:Yt[1]|0,z:Yt[2]|0,d:typeof X.dir=="string"?Math.max(0,t.indexOf(X.dir)):X.dir&3};return At.moved(xe),{W:At,robot:xe}}function Ct(E,H,U,$,O){O=O||{};var b=[],k=[],X=[],q=null,V=function(){return q||(q={},st($).forEach(function(At){q[At]=1})),q},It=function(At){return U.x===At[0]&&U.y===At[1]&&U.z===At[2]},at=O.visited||{},Lt=O.says||[],wt=function(At,Yt){return(At.cells||[]).map(function(xe){for(var Pt=At.y==null?1:At.y,Gt=0;Pt+Gt<H.size[1]&&c(Yt[xe[0]+","+(Pt+Gt)+","+xe[1]]);)Gt++;return Gt})};return(E.check||[]).forEach(function(At){var Yt=At.t;if(Yt==="reach"){var xe=H.flag;(!xe||!It(xe))&&b.push("reach")}else if(Yt==="crystals")H.crystals.forEach(function(ne){ne.got||(b.push("crystals"),k.push(ne.at))});else if(Yt==="dug"){var Pt=0;Object.keys(H.start).forEach(function(ne){H.start[ne]===At.block&&Pt++}),Pt-H.count(At.block)<(At.n|0)&&b.push("dug")}else if(Yt==="build")(H.marks.ghost||[]).forEach(function(ne){var Ke=H.get(ne[0],ne[1],ne[2]);(ne[3]==="*"?!H.solid(Ke):Ke!==ne[3])&&(b.push("build"),k.push(ne.slice(0,3)))});else if(Yt==="floor")(At.cells||[]).forEach(function(ne){H.get(ne[0],0,ne[1])!==ne[2]&&(b.push("floor"),k.push([ne[0],0,ne[1]]))});else if(Yt==="keep")(At.cells||[]).forEach(function(ne){H.get(ne[0],ne[1],ne[2])!==(H.start[ne[0]+","+ne[1]+","+ne[2]]||null)&&(b.push("keep"),k.push(ne))}),At.block&&Object.keys(H.start).forEach(function(ne){H.start[ne]===At.block&&H.cells[ne]!==At.block&&(b.push("keep"),k.push(ne.split(",").map(Number)))});else if(Yt==="noUse")(At.blocks||[]).forEach(function(ne){V()[ne]&&(b.push("noUse"),X.push(ne))});else if(Yt==="must")(At.blocks||[]).forEach(function(ne){V()[ne]||ne==="controls_repeat"&&V().controls_repeat_ext||(b.push("must"),X.push(ne))});else if(Yt==="say"){var Gt=H.marks.answer;(Gt===void 0||!Lt.length||!(At.seq?Me(Lt,Gt):Me(Lt[Lt.length-1],Gt)))&&b.push("say")}else if(Yt==="marks"){var Pe=At.cells?At.cells.map(function(ne){return ne.join(",")}):Object.keys(at).filter(function(ne){return ne!==dt(U.x,U.y,U.z)});Pe.forEach(function(ne){H.markers[ne]||(b.push("marks"),k.push(ne.split(",").map(Number)))})}else if(Yt==="sorted"){var fe=wt(At,H.cells),Se=wt(At,H.start),un=fe.every(function(ne,Ke){return!Ke||(At.dir==="desc"?fe[Ke-1]>=ne:fe[Ke-1]<=ne)}),Bt=function(ne,Ke){return ne-Ke};(!un||At.same!==!1&&fe.slice().sort(Bt).join()!==Se.slice().sort(Bt).join())&&b.push("sorted")}else if(Yt==="classify"){var yn=O.ai&&O.ai.truth||E.ai&&E.ai.truth||{},Re=0;Object.keys(O.guesses||{}).forEach(function(ne){var Ke=O.guesses[ne];yn[Ke.id]!=null&&yn[Ke.id]===Ke.g&&Re++}),Re<(At.n|0)&&b.push("classify")}else if(Yt==="at")(!(At.cells||[]).some(It)||At.dir&&t[U.d]!==At.dir)&&(b.push("at"),k=k.concat(At.cells||[]));else if(Yt==="visit")(At.cells||[]).forEach(function(ne){at[ne.join(",")]||(b.push("visit"),k.push(ne))});else if(Yt==="bag")(H.has(At.id)|0)!==(At.n|0)&&b.push("bag");else if(Yt==="secret"){var an=JSON.stringify($||[]);(At.words||[]).some(function(ne){return ne&&an.indexOf(ne)>=0})&&b.push("secret")}else b.push("unknown:"+Yt)}),{win:!b.length,miss:b.filter(function(At,Yt){return b.indexOf(At)===Yt}),cells:k.slice(0,40),need:X.filter(function(At,Yt){return X.indexOf(At)===Yt})}}var Qt={reach:"\u5C0F\u65B9\u9084\u6C92\u8D70\u5230\u65D7\u5B50",crystals:"\u9084\u6709\u6C34\u6676\u6C92\u64BF\u5230",dug:"\u8981\u6316\u7684\u65B9\u584A\u9084\u6C92\u6316\u5B8C",build:"\u534A\u900F\u660E\u7684\u5730\u65B9\u9084\u6C92\u84CB\u597D",floor:"\u5730\u677F\u7684\u984F\u8272\u9084\u4E0D\u5C0D",keep:"\u6709\u4E0D\u80FD\u52D5\u7684\u65B9\u584A\u88AB\u52D5\u5230\u4E86",noUse:"\u9019\u4E00\u95DC\u4E0D\u80FD\u7528\u67D0\u4E9B\u7A4D\u6728",must:"\u9019\u4E00\u95DC\u4E00\u5B9A\u8981\u7528\u5230\u6307\u5B9A\u7684\u7A4D\u6728",blocks:"\u9084\u6C92\u6709\u653E\u4EFB\u4F55\u7A4D\u6728\u5594",say:"\u5C0F\u65B9\u8AAA\u7684\u7B54\u6848\u4E0D\u5C0D",marks:"\u6709\u8D70\u904E\u7684\u683C\u5B50\u6C92\u505A\u8A18\u865F",sorted:"\u67F1\u5B50\u9084\u6C92\u6392\u597D",classify:"\u5C0F\u65B9\u5206\u985E\u5206\u932F\u592A\u591A\u4E86",at:"\u5C0F\u65B9\u6C92\u6709\u505C\u5728\u5C0D\u7684\u5730\u65B9",visit:"\u6709\u8981\u53BB\u7684\u5730\u65B9\u9084\u6C92\u53BB",bag:"\u80CC\u5305\u88E1\u5269\u7684\u6578\u91CF\u4E0D\u5C0D",secret:"\u7A0B\u5F0F\u88E1\u9084\u6709\u627E\u5F97\u5230\u672C\u4EBA\u7684\u5B57"},ue={reach:"I'm not at the flag yet",crystals:"Some crystals are left",dug:"Not everything is dug yet",build:"The see-through spots are not built yet",floor:"The floor colors are not right yet",keep:"Something that must stay was changed",noUse:"Some blocks can't be used here",must:"You must use the required block",blocks:"Add some blocks first",say:"The answer I said is wrong",marks:"Some cells I walked on have no marker",sorted:"The columns are not sorted yet",classify:"Too many wrong guesses",at:"I didn't stop at the right spot",visit:"I haven't been everywhere I need to go",bag:"The number left in my bag is wrong",secret:"The program still has personal words"};function qt(E,H,U,$){var O=E.stars||{},b=O.by==="actions"?U:O.by==="looks"?$:ft(H),k=O.s3==null?b:O.s3,X=O.s2==null?k+2:O.s2;return b<=k?3:b<=X?2:1}function te(E,H){var U=E.ai||{};return{examples:H.examples||U.examples||[],reward:Object.assign({},U.reward||{},H.reward||{}),bonus:U.bonus||[],spots:U.spots||[],guess:U.guess||{},truth:U.truth||{},alias:ye(E)}}function ye(E){var H=E.ai||{},U=null;return(H.classes||[]).forEach(function($,O){U=U||{},U[String($).toLowerCase()]=$;var b=(H.classesEn||[])[O];b&&(U[String(b).trim().toLowerCase()]=$)}),U}function be(E){var H=E.toolbox||["bot_start"];if(H.length<=14)return H.slice();var U=["bot_start","bot_forward","bot_turn_left","bot_turn_right","math_number","text","variables_get"].concat(E.intro||[],st(E.solution||[]),st(E.start||[]));return(E.mistakes||[]).forEach(function($){U=U.concat(st($.prog||$.ast||[]))}),H.filter(function($){return Zn($)>=(E.n|0)-5||U.some(function(O){return O===$||mt([$],O)})})}function Oe(E){var H=E.ai||{},U=H.solve||{};return{examples:U.examples||H.examples,reward:Object.assign({},H.reward||{},U.reward||{})}}function Q(E,H,U){U=U||{},H=U.trusted?H:ct(H);var $=te(E,U),O=ft(H),b=[null].concat(E.variants||[]).map(function(at,Lt){var wt=Et(E,at),At=$t(H,wt.robot,wt.W,{maxActions:E.maxActions||300,lang:U.lang,trusted:!0,ai:$,seed:(E.n|0)*7919+Lt*101+1}),Yt=At.err?{win:!1,miss:[]}:Ct(E,wt.W,At.robot,H,{says:At.says,guesses:At.guesses,visited:At.visited,ai:$}),xe=At.err?At.msg:Yt.miss.length?(U.lang==="en"?ue:Qt)[Yt.miss[0]]||Yt.miss[0]:"";return{i:Lt,start:wt.robot,trace:At.trace,robot:At.robot,W:wt.W,err:At.err,msg:xe,miss:Yt.miss,cells:Yt.cells,need:Yt.need,win:!At.err&&Yt.win,actions:At.actions,looks:At.looks,says:At.says}}),k=O>0&&b.every(function(at){return at.win}),X=function(at){return Math.max.apply(null,b.map(function(Lt){return Lt[at]}))},q=X("actions"),V=X("looks"),It=b.filter(function(at){return!at.win})[0];return{win:k,stars:k?qt(E,H,q,V):0,blocks:O,actions:q,looks:V,maps:b,used:st(H),reason:O?It?It.msg:"":(U.lang==="en"?ue:Qt).blocks,failMap:It?It.i:-1}}var Jt={F:"forward",U:"up",D:"down",L:"left",R:"right",H:"here"},Mt={"=":"===","!=":"!==","<":"<",">":">","<=":"<=",">=":">="};function kt(E){if(!Array.isArray(E))return typeof E=="string"?JSON.stringify(E):String(E??0);var H=function($){return"'"+$+"'"},U=function($){return kt(E[$])};switch(E[0]){case"var":return E[1];case"+":case"-":case"*":case"/":return"("+U(1)+" "+E[0]+" "+U(2)+")";case"cmp":return"("+U(2)+" "+Mt[E[1]]+" "+U(3)+")";case"not":return"!"+U(1);case"and":return"("+U(1)+" && "+U(2)+")";case"or":return"("+U(1)+" || "+U(2)+")";case"front":return"bot.frontIs("+H(E[1])+")";case"below":return"bot.belowIs("+H(E[1])+")";case"blocked":return"bot.blocked()";case"cango":return"bot.canGo("+H(Jt[E[1]])+")";case"goal":return"bot.atFlag()";case"has":return"bot.bagHas("+H(E[1])+")";case"count":return"bot.bagCount("+H(E[1])+")";case"pos":return"bot.position("+H(E[1])+")";case"rand":return"random("+U(1)+", "+U(2)+")";case"callr":return E[1]+"("+(E[2]||[]).map(kt).join(", ")+")";case"list":return"["+E.slice(1).map(kt).join(", ")+"]";case"item":return U(1)+"["+U(2)+" - 1]";case"len":return U(1)+".length";case"find":return"("+U(1)+".indexOf("+U(2)+") + 1)";case"sort":return"sorted("+U(1)+", '"+E[2]+"')";case"scan":return"bot.scan()";case"height":return"bot.height()";case"marked":return"bot.marked("+H(Jt[E[1]])+")";case"clf":return"ai.classify()";case"cls":return JSON.stringify(E[1]);case"conf":return"ai.confidence()";case"dist":return"ai.dist("+H(Jt[E[1]])+")"}return"?"}function re(E){var H=[],U="ijkmn",$=function(q){return"'"+q+"'"};function O(q,V,It){H.push({t:new Array(It+1).join("  ")+q,bid:V&&V.bid||null,depth:It})}function b(q,V,It){(q||[]).forEach(function(at){var Lt=at[0],wt;switch(Lt){case"fwd":O("bot.forward();",at,V);break;case"turn":O(at[1]==="L"?"bot.turnLeft();":"bot.turnRight();",at,V);break;case"dig":O("bot.dig("+$(Jt[at[1]])+");",at,V);break;case"place":O("bot.place("+$(at[1])+(at[2]==="FU"?", 'forwardUp'":"")+");",at,V);break;case"pave":O("bot.pave("+$(at[1])+");",at,V);break;case"floor":O("bot.setFloor("+(typeof at[1]=="string"&&P.test(at[1])?$(at[1]):kt(at[1]))+");",at,V);break;case"mark":O("bot.mark();",at,V);break;case"swap":O("bot.swap();",at,V);break;case"break":O("break;",at,V);break;case"rep":wt=U[It%U.length],O("for (let "+wt+" = 0; "+wt+" < "+kt(at[1])+"; "+wt+"++) {",at,V),b(at[2],V+1,It+1),O("}",null,V);break;case"if":O("if ("+kt(at[1])+") {",at,V),b(at[2],V+1,It),at[3]&&at[3].length&&(O("} else {",null,V),b(at[3],V+1,It)),O("}",null,V);break;case"until":O("while (!"+kt(at[1])+") {",at,V),b(at[2],V+1,It),O("}",null,V);break;case"while":O("while ("+kt(at[1])+") {",at,V),b(at[2],V+1,It),O("}",null,V);break;case"def":case"defr":O("function "+at[1]+"("+at[2].join(", ")+") {",at,V),b(at[3],V+1,0),Lt==="defr"&&at[4]!=null&&O("return "+kt(at[4])+";",null,V+1),O("}",null,V);break;case"call":O(at[1]+"("+(at[2]||[]).map(kt).join(", ")+");",at,V);break;case"ret":O(at[1]==null?"return;":"return "+kt(at[1])+";",at,V);break;case"set":O(at[1]+" = "+kt(at[2])+";",at,V);break;case"chg":O(at[1]+" += "+kt(at[2])+";",at,V);break;case"say":O("bot.say("+kt(at[1])+");",at,V);break;case"for":O("for (let "+at[1]+" = "+kt(at[2])+"; "+at[1]+" <= "+kt(at[3])+"; "+at[1]+" += "+kt(at[4])+") {",at,V),b(at[5],V+1,It),O("}",null,V);break;case"each":O("for (const "+at[1]+" of "+kt(at[2])+") {",at,V),b(at[3],V+1,It),O("}",null,V);break;case"push":O(kt(at[1])+".push("+kt(at[2])+");",at,V);break;case"learn":O("ai.practise("+at[1]+");",at,V);break;case"best":O("ai.bestMove();",at,V);break;case"flood":O("ai.flood();",at,V);break;case"tell":O("ai.tell("+[at[1],at[2],at[3]].map(function(At){return At==="?"?"???":$(At)}).join(", ")+", "+(at[4]==="?"?"???":at[4])+");",at,V);break}})}var k=(E||[]).filter(function(q){return q[0]==="def"||q[0]==="defr"}),X=(E||[]).filter(function(q){return q[0]!=="def"&&q[0]!=="defr"});return b(k,0,0),k.length&&X.length&&H.push({t:"",bid:null,depth:0}),b(X,0,0),H}var Nt="kids_lab",_e="kids_lab_ws",oe="kids_bot_lib",He="kids_bot_lang",We=30,Nn=20,On=16384,dr=12;function jn(E){return E&&typeof E=="object"&&!Array.isArray(E)?E:{}}function Ti(E){E=jn(E);var H={},U={},$={};return Object.keys(jn(E.s)).forEach(function(O){var b=Math.floor(+E.s[O]||0);/^\d{1,3}$/.test(O)&&+O>=1&&+O<=100&&b>0&&(H[+O]=Math.min(3,b))}),Object.keys(jn(E.best)).forEach(function(O){var b=E.best[O];H[O]&&Array.isArray(b)&&(U[O]=[Math.max(0,b[0]|0),Math.max(0,b[1]|0)])}),Object.keys(jn(E.t)).forEach(function(O){H[O]&&+E.t[O]>0&&($[O]=+E.t[O])}),{v:1,s:H,best:U,t:$}}function Us(E,H,U,$,O,b){E=Ti(E);var k=String(H),X=E.s[k]||0,q=!E.t[k];if(U>0){E.s[k]=Math.max(X,Math.min(3,U|0));var V=E.best[k];E.best[k]=V?[Math.min(V[0],$|0),Math.min(V[1],O|0)]:[$|0,O|0],q&&(E.t[k]=+b||Date.now())}return{data:E,before:X,after:E.s[k]||0,first:U>0&&q,better:(E.s[k]||0)>X}}function Dr(E,H){return Ti(E).s[H]||0}function Nr(E,H){return H<=1||Dr(E,H-1)>=1}var di={1:{blocks:["bot_forward"]},2:{blocks:["bot_turn_right"]},3:{blocks:["bot_turn_left"]},4:{caps:{pick:!0}},5:{blocks:["bot_dig"]},6:{caps:{mine:!0}},7:{blocks:["bot_place"]},8:{blocks:["bot_pave"]},9:{caps:{libGame:!0}},10:{caps:{bag:18,steps:300,name:!0}},11:{blocks:["controls_repeat"]},17:{caps:{digUD:!0}},20:{caps:{speed:2,steps:600}},21:{blocks:["bot_floor"]},26:{caps:{placeUp:!0}},30:{caps:{bag:27,steps:1e3}},31:{blocks:["controls_if","bot_front_is"]},32:{blocks:["bot_blocked"]},34:{blocks:["bot_below_is"]},36:{blocks:["bot_can_go"]},38:{blocks:["logic_negate"]},39:{blocks:["logic_operation"]},40:{caps:{speed:4}},41:{blocks:["controls_whileUntil","bot_at_goal"]},46:{blocks:["bot_bag_has"]},48:{blocks:["controls_flow_statements"]},49:{caps:{stepBtn:!0}},50:{caps:{steps:2e3}},51:{blocks:["procedures_defnoreturn","procedures_callnoreturn"]},54:{blocks:["controls_repeat_ext","variables_get"]},58:{blocks:["procedures_defreturn","procedures_ifreturn","procedures_callreturn"]},60:{caps:{lib:30}},61:{blocks:["math_number","variables_set","bot_say","math_change"]},63:{blocks:["logic_compare"]},64:{blocks:["math_arithmetic"]},65:{blocks:["bot_bag_count"]},66:{blocks:["controls_for"]},67:{blocks:["bot_pos"]},68:{blocks:["math_random_int"]},69:{blocks:["text"]},70:{blocks:["bot_floor_ext"],caps:{sayBubble:!0}},71:{blocks:["lists_create_with","lists_getIndex"]},72:{blocks:["lists_length"]},73:{blocks:["controls_forEach"]},74:{blocks:["lists_setIndex","bot_scan"]},77:{blocks:["lists_indexOf"]},78:{blocks:["bot_height"]},79:{blocks:["lists_sort"]},83:{blocks:["bot_mark","bot_marked"]},95:{blocks:["ai_flood","ai_dist"]},100:{caps:{steps:5e3,hat:!0}}},pi={bot_swap:87,ai_tell:92,ai_classify:93,ai_class:93,ai_confidence:94,ai_practice:97,ai_best_move:97};function is(E){var H=Ti(E).s,U=[],$={steps:100,bag:9,speed:1,lib:Nn,name:!1,pick:!1,mine:!1,libGame:!1,digUD:!1,placeUp:!1};return Object.keys(di).map(Number).sort(function(O,b){return O-b}).forEach(function(O){if(H[O]>=1){var b=di[O];(b.blocks||[]).forEach(function(k){U.indexOf(k)<0&&U.push(k)}),Object.keys(b.caps||{}).forEach(function(k){$[k]=b.caps[k]})}}),{blocks:U,caps:$}}function Zn(E){var H=pi[E]||0;return Object.keys(di).forEach(function(U){!H&&(di[U].blocks||[]).indexOf(E)>=0&&(H=+U)}),H}var ki=[1,2,3,4,5,6,7,8,9,10];function Rt(E){var H=Ti(E).s;return ki.every(function(U){return H[U]>=1})}function Tt(E){try{return unescape(encodeURIComponent(JSON.stringify(E))).length}catch{return 1/0}}function vs(E,H){E=jn(E);var U=Array.isArray(E.progs)?E.progs:[],$=[];return U.forEach(function(O){!O||typeof O.id!="string"||typeof O.name!="string"||!O.ws||typeof O.ws!="object"||Tt(O)>On||$.push({id:O.id.slice(0,40),name:O.name.slice(0,dr),ws:O.ws,blocks:Math.max(0,O.blocks|0),used:Array.isArray(O.used)?O.used.filter(function(b){return typeof b=="string"}).slice(0,60):[],from:typeof O.from=="string"&&/^(lab:\d{1,3}|game)$/.test(O.from)?O.from:"lab",t:+O.t||0})}),{v:1,progs:$.slice(0,H||Nn)}}function Ie(E,H,U,$){var O=vs(E,1e3),b=String(H.name||"").trim().slice(0,dr)||"\u6211\u7684\u7A0B\u5F0F",k={id:"p"+(+$||Date.now()).toString(36)+Math.floor(Math.random()*1296).toString(36),name:b,ws:H.ws,blocks:H.blocks|0,used:H.used||[],from:H.from||"lab",t:+$||Date.now()};if(Tt(k)>On)return{lib:O,err:"big"};var X=-1;if(O.progs.forEach(function(q,V){q.name===b&&(X=V)}),X>=0)k.id=O.progs[X].id,O.progs.splice(X,1);else if(O.progs.length>=(U||Nn))return{lib:O,err:"full"};return O.progs.unshift(k),{lib:O,err:null}}function Fi(E,H,U){E=jn(E);var $={},O=Object.keys(E).filter(function(b){return/^\d{1,3}$/.test(b)&&String(b)!==String(H)});return O.slice(-(We-1)).forEach(function(b){$[b]=E[b]}),U&&($[H]=U),$}return{DIRS:n,ORD:t,ERR:s,ERR_ZH:r,errMsg:o,PALETTE:a,NAMES:h,BID:z,MAX_THINK:e,MISS_ZH:Qt,MISS_EN:ue,FEAT:d,REWARD:cn,NO_DIST:i,KEY:Nt,WS_KEY:_e,LIB_KEY:oe,LANG_KEY:He,LIB_MAX:Nn,LIB_BYTES:On,NAME_MAX:dr,UNLOCK:di,LAB_ONLY:pi,ROBOT_UNLOCK:ki,toId:Ot,COLOR:Dt,clean:ct,cleanExpr:G,walk:Z,countBlocks:ft,used:st,bidOf:tt,allowedIn:mt,isKind:f,front:pe,tryMove:nt,sense:pt,act:le,Stop:St,vm:Vt,run:$t,explore:Zt,pathTo:_t,classify:v,same:ke,sameAnswer:Me,show:Ee,columnH:he,toJS:re,jsVal:kt,levelWorld:Et,judge:Ct,starsOf:qt,playLevel:Q,solveOpt:Oe,aiOf:te,toolboxFor:be,classAlias:ye,normLab:Ti,record:Us,stars:Dr,isOpen:Nr,unlocks:is,unlockAt:Zn,robotUnlocked:Rt,libNorm:vs,libSave:Ie,wsPut:Fi,bytes:Tt}})});var p0=0,uf=1,m0=2;var Sa=1,g0=2,mo=3,er=0,li=1,Li=2,ds=0,go=1,hf=2,ff=3,df=4,y0=5;var br=100,x0=101,_0=102,v0=103,b0=104,M0=200,S0=201,w0=202,A0=203,pf=204,mf=205,E0=206,T0=207,R0=208,C0=209,I0=210,P0=211,L0=212,D0=213,N0=214,Wl=0,Xl=1,ql=2,ao=3,$l=4,Yl=5,jl=6,Zl=7,gf=0,U0=1,k0=2,qi=0,yf=1,xf=2,_f=3,vf=4,bf=5,Mf=6,Sf=7;var wf=300,nr=301,Mr=302,Ec=303,Tc=304,wa=306,Jl=1e3,ls=1001,Kl=1002,Wn=1003,F0=1004;var Aa=1005;var Fn=1006,Rc=1007;var ir=1008;var Ai=1009,Af=1010,Ef=1011,yo=1012,Cc=1013,$i=1014,Yi=1015,ji=1016,Ic=1017,Pc=1018,xo=1020,Tf=35902,Rf=35899,Cf=1021,If=1022,Di=1023,cs=1026,sr=1027,Pf=1028,Lc=1029,rr=1030,Dc=1031;var Nc=1033,Ea=33776,Ta=33777,Ra=33778,Ca=33779,Uc=35840,kc=35841,Fc=35842,Oc=35843,zc=36196,Bc=37492,Vc=37496,Hc=37488,Gc=37489,Ia=37490,Wc=37491,Xc=37808,qc=37809,$c=37810,Yc=37811,jc=37812,Zc=37813,Jc=37814,Kc=37815,Qc=37816,tu=37817,eu=37818,nu=37819,iu=37820,su=37821,ru=36492,ou=36494,au=36495,lu=36283,cu=36284,Pa=36285,uu=36286;var ea=2300,Ql=2301,Vl=2302,nf=2303,sf=2400,rf=2401,of=2402;var O0=3200;var Lf=0,z0=1,Cs="",bn="srgb",na="srgb-linear",ia="linear",ln="srgb";var Hl=7680;var B0=519,V0=512,H0=513,G0=514,hu=515,W0=516,X0=517,fu=518,q0=519,Df=35044;var Nf="300 es",Wi=2e3,sa=2001;function B_(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function V_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $0(){let n=ra("canvas");return n.style.display="block",n}var Vm={},lo=null;function oa(...n){let t="THREE."+n.shift();lo?lo("log",t,...n):console.log(t,...n)}function Y0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=Y0(n);let t="THREE."+n.shift();if(lo)lo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ue(...n){n=Y0(n);let t="THREE."+n.shift();if(lo)lo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function vr(...n){let t=n.join(" ");t in Vm||(Vm[t]=!0,Le(...n))}function j0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Z0={[Wl]:Xl,[ql]:jl,[$l]:Zl,[ao]:Yl,[Xl]:Wl,[jl]:ql,[Zl]:$l,[Yl]:ao},us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gl=Math.PI/180,tc=180/Math.PI;function Xs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]+"-"+Kn[t&255]+Kn[t>>8&255]+"-"+Kn[t>>16&15|64]+Kn[t>>24&255]+"-"+Kn[e&63|128]+Kn[e>>8&255]+"-"+Kn[e>>16&255]+Kn[e>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function Qe(n,t,e){return Math.max(t,Math.min(e,n))}function H_(n,t){return(n%t+t)%t}function Lh(n,t,e){return(1-e)*n+e*t}function os(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function dn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var zf=class zf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qe(this.x,t.x,e.x),this.y=Qe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qe(this.x,t,e),this.y=Qe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zf.prototype.isVector2=!0;var Xe=zf,hs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let h=i[s+0],c=i[s+1],p=i[s+2],f=i[s+3],d=r[o+0],g=r[o+1],_=r[o+2],m=r[o+3];if(f!==m||h!==d||c!==g||p!==_){let v=h*d+c*g+p*_+f*m;v<0&&(d=-d,g=-g,_=-_,m=-m,v=-v);let x=1-a;if(v<.9995){let T=Math.acos(v),z=Math.sin(T);x=Math.sin(x*T)/z,a=Math.sin(a*T)/z,h=h*x+d*a,c=c*x+g*a,p=p*x+_*a,f=f*x+m*a}else{h=h*x+d*a,c=c*x+g*a,p=p*x+_*a,f=f*x+m*a;let T=1/Math.sqrt(h*h+c*c+p*p+f*f);h*=T,c*=T,p*=T,f*=T}}t[e]=h,t[e+1]=c,t[e+2]=p,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],h=i[s+1],c=i[s+2],p=i[s+3],f=r[o],d=r[o+1],g=r[o+2],_=r[o+3];return t[e]=a*_+p*f+h*g-c*d,t[e+1]=h*_+p*d+c*f-a*g,t[e+2]=c*_+p*g+a*d-h*f,t[e+3]=p*_-a*f-h*d-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,c=a(i/2),p=a(s/2),f=a(r/2),d=h(i/2),g=h(s/2),_=h(r/2);switch(o){case"XYZ":this._x=d*p*f+c*g*_,this._y=c*g*f-d*p*_,this._z=c*p*_+d*g*f,this._w=c*p*f-d*g*_;break;case"YXZ":this._x=d*p*f+c*g*_,this._y=c*g*f-d*p*_,this._z=c*p*_-d*g*f,this._w=c*p*f+d*g*_;break;case"ZXY":this._x=d*p*f-c*g*_,this._y=c*g*f+d*p*_,this._z=c*p*_+d*g*f,this._w=c*p*f-d*g*_;break;case"ZYX":this._x=d*p*f-c*g*_,this._y=c*g*f+d*p*_,this._z=c*p*_-d*g*f,this._w=c*p*f+d*g*_;break;case"YZX":this._x=d*p*f+c*g*_,this._y=c*g*f+d*p*_,this._z=c*p*_-d*g*f,this._w=c*p*f-d*g*_;break;case"XZY":this._x=d*p*f-c*g*_,this._y=c*g*f-d*p*_,this._z=c*p*_+d*g*f,this._w=c*p*f+d*g*_;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],h=e[9],c=e[2],p=e[6],f=e[10],d=i+a+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(p-h)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(i>a&&i>f){let g=2*Math.sqrt(1+i-a-f);this._w=(p-h)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>f){let g=2*Math.sqrt(1+a-i-f);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(h+p)/g}else{let g=2*Math.sqrt(1+f-i-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(h+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,h=e._y,c=e._z,p=e._w;return this._x=i*p+o*a+s*c-r*h,this._y=s*p+o*h+r*a-i*c,this._z=r*p+o*c+i*h-s*a,this._w=o*p-i*a-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let h=1-e;if(a<.9995){let c=Math.acos(a),p=Math.sin(c);h=Math.sin(h*c)/p,e=Math.sin(e*c)/p,this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this._onChangeCallback()}else this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bf=class Bf{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,h=t.w,c=2*(o*s-a*i),p=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+h*c+o*f-a*p,this.y=i+h*p+a*c-r*f,this.z=s+h*f+r*p-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qe(this.x,t.x,e.x),this.y=Qe(this.y,t.y,e.y),this.z=Qe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qe(this.x,t,e),this.y=Qe(this.y,t,e),this.z=Qe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=s*h-r*a,this.y=r*o-i*h,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Dh.copy(this).projectOnVector(t),this.sub(Dh)}reflect(t){return this.sub(Dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bf.prototype.isVector3=!0;var lt=Bf,Dh=new lt,Hm=new hs,Vf=class Vf{constructor(t,e,i,s,r,o,a,h,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,h,c)}set(t,e,i,s,r,o,a,h,c){let p=this.elements;return p[0]=t,p[1]=s,p[2]=a,p[3]=e,p[4]=r,p[5]=h,p[6]=i,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],h=i[6],c=i[1],p=i[4],f=i[7],d=i[2],g=i[5],_=i[8],m=s[0],v=s[3],x=s[6],T=s[1],z=s[4],P=s[7],D=s[2],N=s[5],L=s[8];return r[0]=o*m+a*T+h*D,r[3]=o*v+a*z+h*N,r[6]=o*x+a*P+h*L,r[1]=c*m+p*T+f*D,r[4]=c*v+p*z+f*N,r[7]=c*x+p*P+f*L,r[2]=d*m+g*T+_*D,r[5]=d*v+g*z+_*N,r[8]=d*x+g*P+_*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],p=t[8];return e*o*p-e*a*c-i*r*p+i*a*h+s*r*c-s*o*h}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],p=t[8],f=p*o-a*c,d=a*h-p*r,g=c*r-o*h,_=e*f+i*d+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/_;return t[0]=f*m,t[1]=(s*c-p*i)*m,t[2]=(a*i-s*o)*m,t[3]=d*m,t[4]=(p*e-s*h)*m,t[5]=(s*r-a*e)*m,t[6]=g*m,t[7]=(i*h-c*e)*m,t[8]=(o*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let h=Math.cos(r),c=Math.sin(r);return this.set(i*h,i*c,-i*(h*o+c*a)+o+t,-s*c,s*h,-s*(-c*o+h*a)+a+e,0,0,1),this}scale(t,e){return vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nh.makeScale(t,e)),this}rotate(t){return vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nh.makeRotation(-t)),this}translate(t,e){return vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Vf.prototype.isMatrix3=!0;var Be=Vf,Nh=new Be,Gm=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wm=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G_(){let n={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ln&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ln&&(s.r=oo(s.r),s.g=oo(s.g),s.b=oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[na]:{primaries:t,whitePoint:i,transfer:ia,toXYZ:Gm,fromXYZ:Wm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:i,transfer:ln,toXYZ:Gm,fromXYZ:Wm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),n}var Je=G_();function Rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function oo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gr,ec=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gr===void 0&&(Gr=ra("canvas")),Gr.width=t.width,Gr.height=t.height;let s=Gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ra("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Rs(e[i]/255)*255):e[i]=Rs(e[i]);return{data:e,width:t.width,height:t.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},W_=0,co=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uh(s[o].image)):r.push(Uh(s[o]))}else r=Uh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Uh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ec.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var X_=0,kh=new lt,Yn=class n extends us{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ls,s=ls,r=Fn,o=ir,a=Di,h=Ai,c=n.DEFAULT_ANISOTROPY,p=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=Xs(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(kh).x}get height(){return this.source.getSize(kh).y}get depth(){return this.source.getSize(kh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jl:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jl:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=wf;Yn.DEFAULT_ANISOTROPY=1;var Hf=class Hf{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,h=t.elements,c=h[0],p=h[4],f=h[8],d=h[1],g=h[5],_=h[9],m=h[2],v=h[6],x=h[10];if(Math.abs(p-d)<.01&&Math.abs(f-m)<.01&&Math.abs(_-v)<.01){if(Math.abs(p+d)<.1&&Math.abs(f+m)<.1&&Math.abs(_+v)<.1&&Math.abs(c+g+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let z=(c+1)/2,P=(g+1)/2,D=(x+1)/2,N=(p+d)/4,L=(f+m)/4,S=(_+v)/4;return z>P&&z>D?z<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(z),s=N/i,r=L/i):P>D?P<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),i=N/s,r=S/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=L/r,s=S/r),this.set(i,s,r,e),this}let T=Math.sqrt((v-_)*(v-_)+(f-m)*(f-m)+(d-p)*(d-p));return Math.abs(T)<.001&&(T=1),this.x=(v-_)/T,this.y=(f-m)/T,this.z=(d-p)/T,this.w=Math.acos((c+g+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qe(this.x,t.x,e.x),this.y=Qe(this.y,t.y,e.y),this.z=Qe(this.z,t.z,e.z),this.w=Qe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qe(this.x,t,e),this.y=Qe(this.y,t,e),this.z=Qe(this.z,t,e),this.w=Qe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hf.prototype.isVector4=!0;var En=Hf,nc=class extends us{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new En(0,0,t,e),this.scissorTest=!1,this.viewport=new En(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Yn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new co(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends nc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},aa=class extends Yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ic=class extends Yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ac=class Ac{constructor(t,e,i,s,r,o,a,h,c,p,f,d,g,_,m,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,h,c,p,f,d,g,_,m,v)}set(t,e,i,s,r,o,a,h,c,p,f,d,g,_,m,v){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=h,x[2]=c,x[6]=p,x[10]=f,x[14]=d,x[3]=g,x[7]=_,x[11]=m,x[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ac().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Wr.setFromMatrixColumn(t,0).length(),r=1/Wr.setFromMatrixColumn(t,1).length(),o=1/Wr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),h=Math.cos(s),c=Math.sin(s),p=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*p,g=o*f,_=a*p,m=a*f;e[0]=h*p,e[4]=-h*f,e[8]=c,e[1]=g+_*c,e[5]=d-m*c,e[9]=-a*h,e[2]=m-d*c,e[6]=_+g*c,e[10]=o*h}else if(t.order==="YXZ"){let d=h*p,g=h*f,_=c*p,m=c*f;e[0]=d+m*a,e[4]=_*a-g,e[8]=o*c,e[1]=o*f,e[5]=o*p,e[9]=-a,e[2]=g*a-_,e[6]=m+d*a,e[10]=o*h}else if(t.order==="ZXY"){let d=h*p,g=h*f,_=c*p,m=c*f;e[0]=d-m*a,e[4]=-o*f,e[8]=_+g*a,e[1]=g+_*a,e[5]=o*p,e[9]=m-d*a,e[2]=-o*c,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){let d=o*p,g=o*f,_=a*p,m=a*f;e[0]=h*p,e[4]=_*c-g,e[8]=d*c+m,e[1]=h*f,e[5]=m*c+d,e[9]=g*c-_,e[2]=-c,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){let d=o*h,g=o*c,_=a*h,m=a*c;e[0]=h*p,e[4]=m-d*f,e[8]=_*f+g,e[1]=f,e[5]=o*p,e[9]=-a*p,e[2]=-c*p,e[6]=g*f+_,e[10]=d-m*f}else if(t.order==="XZY"){let d=o*h,g=o*c,_=a*h,m=a*c;e[0]=h*p,e[4]=-f,e[8]=c*p,e[1]=d*f+m,e[5]=o*p,e[9]=g*f-_,e[2]=_*f-g,e[6]=a*p,e[10]=m*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(q_,t,$_)}lookAt(t,e,i){let s=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Bs.crossVectors(i,Mi),Bs.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Bs.crossVectors(i,Mi)),Bs.normalize(),fl.crossVectors(Mi,Bs),s[0]=Bs.x,s[4]=fl.x,s[8]=Mi.x,s[1]=Bs.y,s[5]=fl.y,s[9]=Mi.y,s[2]=Bs.z,s[6]=fl.z,s[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],h=i[8],c=i[12],p=i[1],f=i[5],d=i[9],g=i[13],_=i[2],m=i[6],v=i[10],x=i[14],T=i[3],z=i[7],P=i[11],D=i[15],N=s[0],L=s[4],S=s[8],R=s[12],F=s[1],G=s[5],et=s[9],it=s[13],j=s[2],ct=s[6],xt=s[10],Z=s[14],ft=s[3],tt=s[7],st=s[11],mt=s[15];return r[0]=o*N+a*F+h*j+c*ft,r[4]=o*L+a*G+h*ct+c*tt,r[8]=o*S+a*et+h*xt+c*st,r[12]=o*R+a*it+h*Z+c*mt,r[1]=p*N+f*F+d*j+g*ft,r[5]=p*L+f*G+d*ct+g*tt,r[9]=p*S+f*et+d*xt+g*st,r[13]=p*R+f*it+d*Z+g*mt,r[2]=_*N+m*F+v*j+x*ft,r[6]=_*L+m*G+v*ct+x*tt,r[10]=_*S+m*et+v*xt+x*st,r[14]=_*R+m*it+v*Z+x*mt,r[3]=T*N+z*F+P*j+D*ft,r[7]=T*L+z*G+P*ct+D*tt,r[11]=T*S+z*et+P*xt+D*st,r[15]=T*R+z*it+P*Z+D*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],h=t[9],c=t[13],p=t[2],f=t[6],d=t[10],g=t[14],_=t[3],m=t[7],v=t[11],x=t[15],T=h*g-c*d,z=a*g-c*f,P=a*d-h*f,D=o*g-c*p,N=o*d-h*p,L=o*f-a*p;return e*(m*T-v*z+x*P)-i*(_*T-v*D+x*N)+s*(_*z-m*D+x*L)-r*(_*P-m*N+v*L)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],h=t[2],c=t[6],p=t[10];return e*(o*p-a*c)-i*(r*p-a*h)+s*(r*c-o*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],p=t[8],f=t[9],d=t[10],g=t[11],_=t[12],m=t[13],v=t[14],x=t[15],T=e*a-i*o,z=e*h-s*o,P=e*c-r*o,D=i*h-s*a,N=i*c-r*a,L=s*c-r*h,S=p*m-f*_,R=p*v-d*_,F=p*x-g*_,G=f*v-d*m,et=f*x-g*m,it=d*x-g*v,j=T*it-z*et+P*G+D*F-N*R+L*S;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ct=1/j;return t[0]=(a*it-h*et+c*G)*ct,t[1]=(s*et-i*it-r*G)*ct,t[2]=(m*L-v*N+x*D)*ct,t[3]=(d*N-f*L-g*D)*ct,t[4]=(h*F-o*it-c*R)*ct,t[5]=(e*it-s*F+r*R)*ct,t[6]=(v*P-_*L-x*z)*ct,t[7]=(p*L-d*P+g*z)*ct,t[8]=(o*et-a*F+c*S)*ct,t[9]=(i*F-e*et-r*S)*ct,t[10]=(_*N-m*P+x*T)*ct,t[11]=(f*P-p*N-g*T)*ct,t[12]=(a*R-o*G-h*S)*ct,t[13]=(e*G-i*R+s*S)*ct,t[14]=(m*z-_*D-v*T)*ct,t[15]=(p*D-f*z+d*T)*ct,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,h=t.z,c=r*o,p=r*a;return this.set(c*o+i,c*a-s*h,c*h+s*a,0,c*a+s*h,p*a+i,p*h-s*o,0,c*h-s*a,p*h+s*o,r*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,c=r+r,p=o+o,f=a+a,d=r*c,g=r*p,_=r*f,m=o*p,v=o*f,x=a*f,T=h*c,z=h*p,P=h*f,D=i.x,N=i.y,L=i.z;return s[0]=(1-(m+x))*D,s[1]=(g+P)*D,s[2]=(_-z)*D,s[3]=0,s[4]=(g-P)*N,s[5]=(1-(d+x))*N,s[6]=(v+T)*N,s[7]=0,s[8]=(_+z)*L,s[9]=(v-T)*L,s[10]=(1-(d+m))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Wr.set(s[0],s[1],s[2]).length(),a=Wr.set(s[4],s[5],s[6]).length(),h=Wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bi.copy(this);let c=1/o,p=1/a,f=1/h;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=p,Bi.elements[5]*=p,Bi.elements[6]*=p,Bi.elements[8]*=f,Bi.elements[9]*=f,Bi.elements[10]*=f,e.setFromRotationMatrix(Bi),i.x=o,i.y=a,i.z=h,this}makePerspective(t,e,i,s,r,o,a=Wi,h=!1){let c=this.elements,p=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),g=(i+s)/(i-s),_,m;if(h)_=r/(o-r),m=o*r/(o-r);else if(a===Wi)_=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===sa)_=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Wi,h=!1){let c=this.elements,p=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),g=-(i+s)/(i-s),_,m;if(h)_=1/(o-r),m=o/(o-r);else if(a===Wi)_=-2/(o-r),m=-(o+r)/(o-r);else if(a===sa)_=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ac.prototype.isMatrix4=!0;var Mn=Ac,Wr=new lt,Bi=new Mn,q_=new lt(0,0,0),$_=new lt(1,1,1),Bs=new lt,fl=new lt,Mi=new lt,Xm=new Mn,qm=new hs,qs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],h=s[1],c=s[5],p=s[9],f=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-p,g),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qm.setFromEuler(this),this.setFromQuaternion(qm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qs.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Y_=0,$m=new lt,Xr=new hs,Ss=new Mn,dl=new lt,$o=new lt,j_=new lt,Z_=new hs,Ym=new lt(1,0,0),jm=new lt(0,1,0),Zm=new lt(0,0,1),Jm={type:"added"},J_={type:"removed"},qr={type:"childadded",child:null},Fh={type:"childremoved",child:null},ai=class n extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new lt,e=new qs,i=new hs,s=new lt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mn},normalMatrix:{value:new Be}}),this.matrix=new Mn,this.matrixWorld=new Mn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.premultiply(Xr),this}rotateX(t){return this.rotateOnAxis(Ym,t)}rotateY(t){return this.rotateOnAxis(jm,t)}rotateZ(t){return this.rotateOnAxis(Zm,t)}translateOnAxis(t,e){return $m.copy(t).applyQuaternion(this.quaternion),this.position.add($m.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ym,t)}translateY(t){return this.translateOnAxis(jm,t)}translateZ(t){return this.translateOnAxis(Zm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?dl.copy(t):dl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt($o,dl,this.up):Ss.lookAt(dl,$o,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(Ss),this.quaternion.premultiply(Xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jm),qr.child=t,this.dispatchEvent(qr),qr.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(J_),Fh.child=t,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jm),qr.child=t,this.dispatchEvent(qr),qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,t,j_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,Z_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,p=h.length;c<p;c++){let f=h[c];r(t.shapes,f)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(t.materials,this.material[h]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(t.animations,h))}}if(e){let a=o(t.geometries),h=o(t.materials),c=o(t.textures),p=o(t.images),f=o(t.shapes),d=o(t.skeletons),g=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),h.length>0&&(i.materials=h),c.length>0&&(i.textures=c),p.length>0&&(i.images=p),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let h=[];for(let c in a){let p=a[c];delete p.metadata,h.push(p)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ai.DEFAULT_UP=new lt(0,1,0);ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},K_={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let m of t.hand.values()){let v=e.getJointPose(m,i),x=this._getHandJoint(c,m);v!==null&&(x.matrix.fromArray(v.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=v.radius),x.visible=v!==null}let p=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=p.position.distanceTo(f.position),g=.02,_=.005;c.inputState.pinching&&d>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K_)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new _n;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs={h:0,s:0,l:0},pl={h:0,s:0,l:0};function Oh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var De=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Je.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Je.workingColorSpace){return this.r=t,this.g=e,this.b=i,Je.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Je.workingColorSpace){if(t=H_(t,1),e=Qe(e,0,1),i=Qe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Oh(o,r,t+1/3),this.g=Oh(o,r,t),this.b=Oh(o,r,t-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function i(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let i=J0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}copyLinearToSRGB(t){return this.r=oo(t.r),this.g=oo(t.g),this.b=oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return Je.workingToColorSpace(Qn.copy(this),t),Math.round(Qe(Qn.r*255,0,255))*65536+Math.round(Qe(Qn.g*255,0,255))*256+Math.round(Qe(Qn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Je.workingColorSpace){Je.workingToColorSpace(Qn.copy(this),e);let i=Qn.r,s=Qn.g,r=Qn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),h,c,p=(a+o)/2;if(a===o)h=0,c=0;else{let f=o-a;switch(c=p<=.5?f/(o+a):f/(2-o-a),o){case i:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-i)/f+2;break;case r:h=(i-s)/f+4;break}h/=6}return t.h=h,t.s=c,t.l=p,t}getRGB(t,e=Je.workingColorSpace){return Je.workingToColorSpace(Qn.copy(this),e),t.r=Qn.r,t.g=Qn.g,t.b=Qn.b,t}getStyle(t=bn){Je.workingToColorSpace(Qn.copy(this),t);let e=Qn.r,i=Qn.g,s=Qn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Vs),this.setHSL(Vs.h+t,Vs.s+e,Vs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vs),t.getHSL(pl);let i=Lh(Vs.h,pl.h,e),s=Lh(Vs.s,pl.s,e),r=Lh(Vs.l,pl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new De;De.NAMES=J0;var ca=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qs,this.environmentIntensity=1,this.environmentRotation=new qs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vi=new lt,ws=new lt,zh=new lt,As=new lt,$r=new lt,Yr=new lt,Km=new lt,Bh=new lt,Vh=new lt,Hh=new lt,Gh=new En,Wh=new En,Xh=new En,as=class n{constructor(t=new lt,e=new lt,i=new lt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vi.subVectors(t,e),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vi.subVectors(s,e),ws.subVectors(i,e),zh.subVectors(t,e);let o=Vi.dot(Vi),a=Vi.dot(ws),h=Vi.dot(zh),c=ws.dot(ws),p=ws.dot(zh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(c*h-a*p)*d,_=(o*p-a*h)*d;return r.set(1-g-_,_,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,As)===null?!1:As.x>=0&&As.y>=0&&As.x+As.y<=1}static getInterpolation(t,e,i,s,r,o,a,h){return this.getBarycoord(t,e,i,s,As)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,As.x),h.addScaledVector(o,As.y),h.addScaledVector(a,As.z),h)}static getInterpolatedAttribute(t,e,i,s,r,o){return Gh.setScalar(0),Wh.setScalar(0),Xh.setScalar(0),Gh.fromBufferAttribute(t,e),Wh.fromBufferAttribute(t,i),Xh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gh,r.x),o.addScaledVector(Wh,r.y),o.addScaledVector(Xh,r.z),o}static isFrontFacing(t,e,i,s){return Vi.subVectors(i,e),ws.subVectors(t,e),Vi.cross(ws).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Vi.cross(ws).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;$r.subVectors(s,i),Yr.subVectors(r,i),Bh.subVectors(t,i);let h=$r.dot(Bh),c=Yr.dot(Bh);if(h<=0&&c<=0)return e.copy(i);Vh.subVectors(t,s);let p=$r.dot(Vh),f=Yr.dot(Vh);if(p>=0&&f<=p)return e.copy(s);let d=h*f-p*c;if(d<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(i).addScaledVector($r,o);Hh.subVectors(t,r);let g=$r.dot(Hh),_=Yr.dot(Hh);if(_>=0&&g<=_)return e.copy(r);let m=g*c-h*_;if(m<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(i).addScaledVector(Yr,a);let v=p*_-g*f;if(v<=0&&f-p>=0&&g-_>=0)return Km.subVectors(r,s),a=(f-p)/(f-p+(g-_)),e.copy(s).addScaledVector(Km,a);let x=1/(v+m+d);return o=m*x,a=d*x,e.copy(i).addScaledVector($r,o).addScaledVector(Yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$s=class{constructor(t=new lt(1/0,1/0,1/0),e=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hi):Hi.fromBufferAttribute(r,o),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ml.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ml.copy(i.boundingBox)),ml.applyMatrix4(t.matrixWorld),this.union(ml)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yo),gl.subVectors(this.max,Yo),jr.subVectors(t.a,Yo),Zr.subVectors(t.b,Yo),Jr.subVectors(t.c,Yo),Hs.subVectors(Zr,jr),Gs.subVectors(Jr,Zr),gr.subVectors(jr,Jr);let e=[0,-Hs.z,Hs.y,0,-Gs.z,Gs.y,0,-gr.z,gr.y,Hs.z,0,-Hs.x,Gs.z,0,-Gs.x,gr.z,0,-gr.x,-Hs.y,Hs.x,0,-Gs.y,Gs.x,0,-gr.y,gr.x,0];return!qh(e,jr,Zr,Jr,gl)||(e=[1,0,0,0,1,0,0,0,1],!qh(e,jr,Zr,Jr,gl))?!1:(yl.crossVectors(Hs,Gs),e=[yl.x,yl.y,yl.z],qh(e,jr,Zr,Jr,gl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Es=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],Hi=new lt,ml=new $s,jr=new lt,Zr=new lt,Jr=new lt,Hs=new lt,Gs=new lt,gr=new lt,Yo=new lt,gl=new lt,yl=new lt,yr=new lt;function qh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){yr.fromArray(n,r);let a=s.x*Math.abs(yr.x)+s.y*Math.abs(yr.y)+s.z*Math.abs(yr.z),h=t.dot(yr),c=e.dot(yr),p=i.dot(yr);if(Math.max(-Math.max(h,c,p),Math.min(h,c,p))>a)return!1}return!0}var kn=new lt,xl=new Xe,Q_=0,Tn=class extends us{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Df,this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xl.fromBufferAttribute(this,e),xl.applyMatrix3(t),this.setXY(e,xl.x,xl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix3(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix4(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyNormalMatrix(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.transformDirection(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=os(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=dn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=os(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=os(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=os(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var ua=class extends Tn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ha=class extends Tn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ln=class extends Tn{constructor(t,e,i){super(new Float32Array(t),e,i)}},tv=new $s,jo=new lt,$h=new lt,Ys=class{constructor(t=new lt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):tv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jo.subVectors(t,this.center);let e=jo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(jo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jo.copy(t.center).add($h)),this.expandByPoint(jo.copy(t.center).sub($h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ev=0,Ii=new Mn,Yh=new ai,Kr=new lt,Si=new $s,Zo=new $s,Gn=new lt,Dn=class n extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(B_(t)?ha:ua)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Be().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ii.makeRotationFromQuaternion(t),this.applyMatrix4(Ii),this}rotateX(t){return Ii.makeRotationX(t),this.applyMatrix4(Ii),this}rotateY(t){return Ii.makeRotationY(t),this.applyMatrix4(Ii),this}rotateZ(t){return Ii.makeRotationZ(t),this.applyMatrix4(Ii),this}translate(t,e,i){return Ii.makeTranslation(t,e,i),this.applyMatrix4(Ii),this}scale(t,e,i){return Ii.makeScale(t,e,i),this.applyMatrix4(Ii),this}lookAt(t){return Yh.lookAt(t),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ln(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Gn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Gn),Gn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Gn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(t){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Gn.addVectors(Si.min,Zo.min),Si.expandByPoint(Gn),Gn.addVectors(Si.max,Zo.max),Si.expandByPoint(Gn)):(Si.expandByPoint(Zo.min),Si.expandByPoint(Zo.max))}Si.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Gn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Gn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],h=this.morphTargetsRelative;for(let c=0,p=a.count;c<p;c++)Gn.fromBufferAttribute(a,c),h&&(Kr.fromBufferAttribute(t,c),Gn.add(Kr)),s=Math.max(s,i.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],h=[];for(let S=0;S<i.count;S++)a[S]=new lt,h[S]=new lt;let c=new lt,p=new lt,f=new lt,d=new Xe,g=new Xe,_=new Xe,m=new lt,v=new lt;function x(S,R,F){c.fromBufferAttribute(i,S),p.fromBufferAttribute(i,R),f.fromBufferAttribute(i,F),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,F),p.sub(c),f.sub(c),g.sub(d),_.sub(d);let G=1/(g.x*_.y-_.x*g.y);isFinite(G)&&(m.copy(p).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(G),v.copy(f).multiplyScalar(g.x).addScaledVector(p,-_.x).multiplyScalar(G),a[S].add(m),a[R].add(m),a[F].add(m),h[S].add(v),h[R].add(v),h[F].add(v))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let S=0,R=T.length;S<R;++S){let F=T[S],G=F.start,et=F.count;for(let it=G,j=G+et;it<j;it+=3)x(t.getX(it+0),t.getX(it+1),t.getX(it+2))}let z=new lt,P=new lt,D=new lt,N=new lt;function L(S){D.fromBufferAttribute(s,S),N.copy(D);let R=a[S];z.copy(R),z.sub(D.multiplyScalar(D.dot(R))).normalize(),P.crossVectors(N,R);let G=P.dot(h[S])<0?-1:1;o.setXYZW(S,z.x,z.y,z.z,G)}for(let S=0,R=T.length;S<R;++S){let F=T[S],G=F.start,et=F.count;for(let it=G,j=G+et;it<j;it+=3)L(t.getX(it+0)),L(t.getX(it+1)),L(t.getX(it+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new lt,r=new lt,o=new lt,a=new lt,h=new lt,c=new lt,p=new lt,f=new lt;if(t)for(let d=0,g=t.count;d<g;d+=3){let _=t.getX(d+0),m=t.getX(d+1),v=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,v),p.subVectors(o,r),f.subVectors(s,r),p.cross(f),a.fromBufferAttribute(i,_),h.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),a.add(p),h.add(p),c.add(p),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(m,h.x,h.y,h.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),p.subVectors(o,r),f.subVectors(s,r),p.cross(f),i.setXYZ(d+0,p.x,p.y,p.z),i.setXYZ(d+1,p.x,p.y,p.z),i.setXYZ(d+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Gn.fromBufferAttribute(t,e),Gn.normalize(),t.setXYZ(e,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function t(a,h){let c=a.array,p=a.itemSize,f=a.normalized,d=new c.constructor(h.length*p),g=0,_=0;for(let m=0,v=h.length;m<v;m++){a.isInterleavedBufferAttribute?g=h[m]*a.data.stride+a.offset:g=h[m]*p;for(let x=0;x<p;x++)d[_++]=c[g++]}return new Tn(d,p,f)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let h=s[a],c=t(h,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let h=[],c=r[a];for(let p=0,f=c.length;p<f;p++){let d=c[p],g=t(d,i);h.push(g)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let c=i[h];t.data.attributes[h]=c.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],p=[];for(let f=0,d=c.length;f<d;f++){let g=c[f];p.push(g.toJSON(t.data))}p.length>0&&(s[h]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let p=s[c];this.setAttribute(c,p.clone(e))}let r=t.morphAttributes;for(let c in r){let p=[],f=r[c];for(let d=0,g=f.length;d<g;d++)p.push(f[d].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,p=o.length;c<p;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Df,this.updateRanges=[],this.version=0,this.uuid=Xs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},oi=new lt,fa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=os(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=dn(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=os(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=os(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=os(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=os(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array),s=dn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},jh=new lt,nv=new lt,iv=new Be,Gi=class{constructor(t=new lt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=jh.subVectors(i,e).cross(nv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(jh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||iv.getNormalMatrix(t),s=this.coplanarPoint(jh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sv=0,fs=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=go,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pf,this.blendDst=mf,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=B0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hl,this.stencilZFail=Hl,this.stencilZPass=Hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new De().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Gi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pi=class extends fs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qr,Jo=new lt,to=new lt,eo=new lt,no=new Xe,Ko=new Xe,K0=new Mn,_l=new lt,Qo=new lt,vl=new lt,Qm=new Xe,Zh=new Xe,t0=new Xe,Xi=class extends ai{constructor(t=new Pi){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new Dn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new sc(e,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new fa(i,3,0,!1)),Qr.setAttribute("uv",new fa(i,2,3,!1))}this.geometry=Qr,this.material=t,this.center=new Xe(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),to.setFromMatrixScale(this.matrixWorld),K0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),eo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&to.multiplyScalar(-eo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;bl(_l.set(-.5,-.5,0),eo,o,to,s,r),bl(Qo.set(.5,-.5,0),eo,o,to,s,r),bl(vl.set(.5,.5,0),eo,o,to,s,r),Qm.set(0,0),Zh.set(1,0),t0.set(1,1);let a=t.ray.intersectTriangle(_l,Qo,vl,!1,Jo);if(a===null&&(bl(Qo.set(-.5,.5,0),eo,o,to,s,r),Zh.set(0,1),a=t.ray.intersectTriangle(_l,vl,Qo,!1,Jo),a===null))return;let h=t.ray.origin.distanceTo(Jo);h<t.near||h>t.far||e.push({distance:h,point:Jo.clone(),uv:as.getInterpolation(Jo,_l,Qo,vl,Qm,Zh,t0,new Xe),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function bl(n,t,e,i,s,r){no.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ko.x=r*no.x-s*no.y,Ko.y=s*no.x+r*no.y):Ko.copy(no),n.copy(t),n.x+=Ko.x,n.y+=Ko.y,n.applyMatrix4(K0)}var Ts=new lt,Jh=new lt,Ml=new lt,Sl=new lt,ho=class{constructor(t=new lt,e=new lt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ts.copy(this.origin).addScaledVector(this.direction,e),Ts.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Jh.copy(t).add(e).multiplyScalar(.5),Ml.copy(e).sub(t).normalize(),Sl.copy(this.origin).sub(Jh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ml),a=Sl.dot(this.direction),h=-Sl.dot(Ml),c=Sl.lengthSq(),p=Math.abs(1-o*o),f,d,g,_;if(p>0)if(f=o*h-a,d=o*a-h,_=r*p,f>=0)if(d>=-_)if(d<=_){let m=1/p;f*=m,d*=m,g=f*(f+o*d+2*a)+d*(o*f+d+2*h)+c}else d=r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*h)+c;else d=-r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*h)+c;else d<=-_?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-h),r),g=-f*f+d*(d+2*h)+c):d<=_?(f=0,d=Math.min(Math.max(-r,-h),r),g=d*(d+2*h)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-h),r),g=-f*f+d*(d+2*h)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*h)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Jh).addScaledVector(Ml,d),g}intersectSphere(t,e){if(t.radius<0)return null;Ts.subVectors(t.center,this.origin);let i=Ts.dot(this.direction),s=Ts.dot(Ts)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,h=i+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,h,c=1/this.direction.x,p=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),p>=0?(r=(t.min.y-d.y)*p,o=(t.max.y-d.y)*p):(r=(t.max.y-d.y)*p,o=(t.min.y-d.y)*p),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,h=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,h=(t.min.z-d.z)*f),i>h||a>s)||((a>i||i!==i)&&(i=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ts)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,h=a.x,c=a.y,p=a.z,f=t.x-o.x,d=t.y-o.y,g=t.z-o.z,_=e.x-o.x,m=e.y-o.y,v=e.z-o.z,x=i.x-o.x,T=i.y-o.y,z=i.z-o.z,P=Math.abs(h),D=Math.abs(c),N=Math.abs(p),L,S,R,F,G,et,it,j,ct,xt,Z,ft;if(P>=D&&P>=N?(R=h,et=f,ct=_,ft=x,h>=0?(L=c,S=p,F=d,G=g,it=m,j=v,xt=T,Z=z):(L=p,S=c,F=g,G=d,it=v,j=m,xt=z,Z=T)):D>=N?(R=c,et=d,ct=m,ft=T,c>=0?(L=p,S=h,F=g,G=f,it=v,j=_,xt=z,Z=x):(L=h,S=p,F=f,G=g,it=_,j=v,xt=x,Z=z)):(R=p,et=g,ct=v,ft=z,p>=0?(L=h,S=c,F=f,G=d,it=_,j=m,xt=x,Z=T):(L=c,S=h,F=d,G=f,it=m,j=_,xt=T,Z=x)),R===0)return null;let tt=L/R,st=S/R,mt=1/R,Dt=F-tt*et,Ot=G-st*et,pe=it-tt*ct,Wt=j-st*ct,ce=xt-tt*ft,ot=Z-st*ft,nt=ce*Wt-ot*pe,pt=Dt*ot-Ot*ce,St=pe*Ot-Wt*Dt;if(s){if(nt<0||pt<0||St<0)return null}else if((nt<0||pt<0||St<0)&&(nt>0||pt>0||St>0))return null;let dt=nt+pt+St;if(dt===0)return null;let Kt=mt*(nt*et+pt*ct+St*ft);return(dt>0?Kt<0:Kt>0)?null:this.at(Kt/dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zn=class extends fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qs,this.combine=gf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},e0=new Mn,xr=new ho,wl=new Ys,n0=new lt,Al=new lt,El=new lt,Tl=new lt,Kh=new lt,Rl=new lt,i0=new lt,Cl=new lt,qe=class extends ai{constructor(t=new Dn,e=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Rl.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let p=a[h],f=r[h];p!==0&&(Kh.fromBufferAttribute(f,t),o?Rl.addScaledVector(Kh,p):Rl.addScaledVector(Kh.sub(e),p))}e.add(Rl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(r),xr.copy(t.ray).recast(t.near),!(wl.containsPoint(xr.origin)===!1&&(xr.intersectSphere(wl,n0)===null||xr.origin.distanceToSquared(n0)>(t.far-t.near)**2))&&(e0.copy(r).invert(),xr.copy(t.ray).applyMatrix4(e0),!(i.boundingBox!==null&&xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,m=d.length;_<m;_++){let v=d[_],x=o[v.materialIndex],T=Math.max(v.start,g.start),z=Math.min(a.count,Math.min(v.start+v.count,g.start+g.count));for(let P=T,D=z;P<D;P+=3){let N=a.getX(P),L=a.getX(P+1),S=a.getX(P+2);s=Il(this,x,t,i,c,p,f,N,L,S),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),m=Math.min(a.count,g.start+g.count);for(let v=_,x=m;v<x;v+=3){let T=a.getX(v),z=a.getX(v+1),P=a.getX(v+2);s=Il(this,o,t,i,c,p,f,T,z,P),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let _=0,m=d.length;_<m;_++){let v=d[_],x=o[v.materialIndex],T=Math.max(v.start,g.start),z=Math.min(h.count,Math.min(v.start+v.count,g.start+g.count));for(let P=T,D=z;P<D;P+=3){let N=P,L=P+1,S=P+2;s=Il(this,x,t,i,c,p,f,N,L,S),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),m=Math.min(h.count,g.start+g.count);for(let v=_,x=m;v<x;v+=3){let T=v,z=v+1,P=v+2;s=Il(this,o,t,i,c,p,f,T,z,P),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function rv(n,t,e,i,s,r,o,a){let h;if(t.side===li?h=i.intersectTriangle(o,r,s,!0,a):h=i.intersectTriangle(s,r,o,t.side===er,a),h===null)return null;Cl.copy(a),Cl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Cl);return c<e.near||c>e.far?null:{distance:c,point:Cl.clone(),object:n}}function Il(n,t,e,i,s,r,o,a,h,c){n.getVertexPosition(a,Al),n.getVertexPosition(h,El),n.getVertexPosition(c,Tl);let p=rv(n,t,e,i,Al,El,Tl,i0);if(p){let f=new lt;as.getBarycoord(i0,Al,El,Tl,f),s&&(p.uv=as.getInterpolatedAttribute(s,a,h,c,f,new Xe)),r&&(p.uv1=as.getInterpolatedAttribute(r,a,h,c,f,new Xe)),o&&(p.normal=as.getInterpolatedAttribute(o,a,h,c,f,new lt),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let d={a,b:h,c,normal:new lt,materialIndex:0};as.getNormal(Al,El,Tl,d.normal),p.face=d,p.barycoord=f}return p}var rc=class extends Yn{constructor(t=null,e=1,i=1,s,r,o,a,h,c=Wn,p=Wn,f,d){super(null,o,a,h,c,p,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=new Ys,ov=new Xe(.5,.5),Pl=new lt,da=class{constructor(t=new Gi,e=new Gi,i=new Gi,s=new Gi,r=new Gi,o=new Gi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],h=r[2],c=r[3],p=r[4],f=r[5],d=r[6],g=r[7],_=r[8],m=r[9],v=r[10],x=r[11],T=r[12],z=r[13],P=r[14],D=r[15];if(s[0].setComponents(c-o,g-p,x-_,D-T).normalize(),s[1].setComponents(c+o,g+p,x+_,D+T).normalize(),s[2].setComponents(c+a,g+f,x+m,D+z).normalize(),s[3].setComponents(c-a,g-f,x-m,D-z).normalize(),i)s[4].setComponents(h,d,v,P).normalize(),s[5].setComponents(c-h,g-d,x-v,D-P).normalize();else if(s[4].setComponents(c-h,g-d,x-v,D-P).normalize(),e===Wi)s[5].setComponents(c+h,g+d,x+v,D+P).normalize();else if(e===sa)s[5].setComponents(h,d,v,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_r.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_r.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(t){_r.center.set(0,0,0);let e=ov.distanceTo(t.center);return _r.radius=.7071067811865476+e,_r.applyMatrix4(t.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Pl.x=s.normal.x>0?t.max.x:t.min.x,Pl.y=s.normal.y>0?t.max.y:t.min.y,Pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var js=class extends fs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},oc=new lt,ac=new lt,s0=new Mn,ta=new ho,Ll=new Ys,Qh=new lt,r0=new lt,lc=class extends ai{constructor(t=new Dn,e=new js){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)oc.fromBufferAttribute(e,s-1),ac.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=oc.distanceTo(ac);t.setAttribute("lineDistance",new Ln(i,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(s),Ll.radius+=r,t.ray.intersectsSphere(Ll)===!1)return;s0.copy(s).invert(),ta.copy(t.ray).applyMatrix4(s0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=this.isLineSegments?2:1,p=i.index,d=i.attributes.position;if(p!==null){let g=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let m=g,v=_-1;m<v;m+=c){let x=p.getX(m),T=p.getX(m+1),z=Dl(this,t,ta,h,x,T,m);z&&e.push(z)}if(this.isLineLoop){let m=p.getX(_-1),v=p.getX(g),x=Dl(this,t,ta,h,m,v,_-1);x&&e.push(x)}}else{let g=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let m=g,v=_-1;m<v;m+=c){let x=Dl(this,t,ta,h,m,m+1,m);x&&e.push(x)}if(this.isLineLoop){let m=Dl(this,t,ta,h,_-1,g,_-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(oc.fromBufferAttribute(a,s),ac.fromBufferAttribute(a,r),e.distanceSqToSegment(oc,ac,Qh,r0)>i)return;Qh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Qh);if(!(c<t.near||c>t.far))return{distance:c,point:r0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var o0=new lt,a0=new lt,Zs=class extends lc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)o0.fromBufferAttribute(e,s),a0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+o0.distanceTo(a0);t.setAttribute("lineDistance",new Ln(i,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fo=class extends fs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},l0=new Mn,af=new ho,Nl=new Ys,Ul=new lt,pa=class extends ai{constructor(t=new Dn,e=new fo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,t.ray.intersectsSphere(Nl)===!1)return;l0.copy(s).invert(),af.copy(t.ray).applyMatrix4(l0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let _=d,m=g;_<m;_++){let v=c.getX(_);Ul.fromBufferAttribute(f,v),c0(Ul,v,h,s,t,e,this)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g;_<m;_++)Ul.fromBufferAttribute(f,_),c0(Ul,_,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function c0(n,t,e,i,s,r,o){let a=af.distanceSqToPoint(n);if(a<e){let h=new lt;af.closestPointToPoint(n,h),h.applyMatrix4(i);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ma=class extends Yn{constructor(t=[],e=nr,i,s,r,o,a,h,c,p){super(t,e,i,s,r,o,a,h,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ei=class extends Yn{constructor(t,e,i,s,r,o,a,h,c){super(t,e,i,s,r,o,a,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Js=class extends Yn{constructor(t,e,i=$i,s,r,o,a=Wn,h=Wn,c,p=cs,f=1){if(p!==cs&&p!==sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,h,p,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},cc=class extends Js{constructor(t,e=$i,i=nr,s,r,o=Wn,a=Wn,h,c=cs){let p={width:t,height:t,depth:1},f=[p,p,p,p,p,p];super(t,t,e,i,s,r,o,a,h,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ga=class extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},on=class n extends Dn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],p=[],f=[],d=0,g=0;_("z","y","x",-1,-1,i,e,t,o,r,0),_("z","y","x",1,-1,i,e,-t,o,r,1),_("x","z","y",1,1,t,i,e,s,o,2),_("x","z","y",1,-1,t,i,-e,s,o,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new Ln(c,3)),this.setAttribute("normal",new Ln(p,3)),this.setAttribute("uv",new Ln(f,2));function _(m,v,x,T,z,P,D,N,L,S,R){let F=P/L,G=D/S,et=P/2,it=D/2,j=N/2,ct=L+1,xt=S+1,Z=0,ft=0,tt=new lt;for(let st=0;st<xt;st++){let mt=st*G-it;for(let Dt=0;Dt<ct;Dt++){let Ot=Dt*F-et;tt[m]=Ot*T,tt[v]=mt*z,tt[x]=j,c.push(tt.x,tt.y,tt.z),tt[m]=0,tt[v]=0,tt[x]=N>0?1:-1,p.push(tt.x,tt.y,tt.z),f.push(Dt/L),f.push(1-st/S),Z+=1}}for(let st=0;st<S;st++)for(let mt=0;mt<L;mt++){let Dt=d+mt+ct*st,Ot=d+mt+ct*(st+1),pe=d+(mt+1)+ct*(st+1),Wt=d+(mt+1)+ct*st;h.push(Dt,Ot,Wt),h.push(Ot,pe,Wt),ft+=6}a.addGroup(g,ft,R),g+=ft,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ya=class n extends Dn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};let c=this;s=Math.floor(s),r=Math.floor(r);let p=[],f=[],d=[],g=[],_=0,m=[],v=i/2,x=0;T(),o===!1&&(t>0&&z(!0),e>0&&z(!1)),this.setIndex(p),this.setAttribute("position",new Ln(f,3)),this.setAttribute("normal",new Ln(d,3)),this.setAttribute("uv",new Ln(g,2));function T(){let P=new lt,D=new lt,N=0,L=(e-t)/i;for(let S=0;S<=r;S++){let R=[],F=S/r,G=F*(e-t)+t;for(let et=0;et<=s;et++){let it=et/s,j=it*h+a,ct=Math.sin(j),xt=Math.cos(j);D.x=G*ct,D.y=-F*i+v,D.z=G*xt,f.push(D.x,D.y,D.z),P.set(ct,L,xt).normalize(),d.push(P.x,P.y,P.z),g.push(it,1-F),R.push(_++)}m.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let F=m[R][S],G=m[R+1][S],et=m[R+1][S+1],it=m[R][S+1];(t>0||R!==0)&&(p.push(F,G,it),N+=3),(e>0||R!==r-1)&&(p.push(G,et,it),N+=3)}c.addGroup(x,N,0),x+=N}function z(P){let D=_,N=new Xe,L=new lt,S=0,R=P===!0?t:e,F=P===!0?1:-1;for(let et=1;et<=s;et++)f.push(0,v*F,0),d.push(0,F,0),g.push(.5,.5),_++;let G=_;for(let et=0;et<=s;et++){let j=et/s*h+a,ct=Math.cos(j),xt=Math.sin(j);L.x=R*xt,L.y=v*F,L.z=R*ct,f.push(L.x,L.y,L.z),d.push(0,F,0),N.x=ct*.5+.5,N.y=xt*.5*F+.5,g.push(N.x,N.y),_++}for(let et=0;et<s;et++){let it=D+et,j=G+et;P===!0?p.push(j,j+1,it):p.push(j+1,j,it),S+=3}c.addGroup(x,S,P===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var kl=new lt,Fl=new lt,tf=new lt,Ol=new as,po=class extends Dn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Gl*e),o=t.getIndex(),a=t.getAttribute("position"),h=o?o.count:a.count,c=[0,0,0],p=["a","b","c"],f=new Array(3),d={},g=[];for(let _=0;_<h;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:m,b:v,c:x}=Ol;if(m.fromBufferAttribute(a,c[0]),v.fromBufferAttribute(a,c[1]),x.fromBufferAttribute(a,c[2]),Ol.getNormal(tf),f[0]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,f[2]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let T=0;T<3;T++){let z=(T+1)%3,P=f[T],D=f[z],N=Ol[p[T]],L=Ol[p[z]],S=`${P}_${D}`,R=`${D}_${P}`;R in d&&d[R]?(tf.dot(d[R].normal)<=r&&(g.push(N.x,N.y,N.z),g.push(L.x,L.y,L.z)),d[R]=null):S in d||(d[S]={index0:c[T],index1:c[z],normal:tf.clone()})}}for(let _ in d)if(d[_]){let{index0:m,index1:v}=d[_];kl.fromBufferAttribute(a,m),Fl.fromBufferAttribute(a,v),g.push(kl.x,kl.y,kl.z),g.push(Fl.x,Fl.y,Fl.z)}this.setAttribute("position",new Ln(g,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var xa=class n extends Dn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),h=Math.floor(s),c=a+1,p=h+1,f=t/a,d=e/h,g=[],_=[],m=[],v=[];for(let x=0;x<p;x++){let T=x*d-o;for(let z=0;z<c;z++){let P=z*f-r;_.push(P,-T,0),m.push(0,0,1),v.push(z/a),v.push(1-x/h)}}for(let x=0;x<h;x++)for(let T=0;T<a;T++){let z=T+c*x,P=T+c*(x+1),D=T+1+c*(x+1),N=T+1+c*x;g.push(z,P,N),g.push(P,D,N)}this.setIndex(g),this.setAttribute("position",new Ln(_,3)),this.setAttribute("normal",new Ln(m,3)),this.setAttribute("uv",new Ln(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var _a=class n extends Dn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(o+a,Math.PI),c=0,p=[],f=new lt,d=new lt,g=[],_=[],m=[],v=[];for(let x=0;x<=i;x++){let T=[],z=x/i,P=o+z*a,D=t*Math.cos(P),N=Math.sqrt(t*t-D*D),L=0;x===0&&o===0?L=.5/e:x===i&&h===Math.PI&&(L=-.5/e);for(let S=0;S<=e;S++){let R=S/e,F=s+R*r;f.x=-N*Math.cos(F),f.y=D,f.z=N*Math.sin(F),_.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),v.push(R+L,1-z),T.push(c++)}p.push(T)}for(let x=0;x<i;x++)for(let T=0;T<e;T++){let z=p[x][T+1],P=p[x][T],D=p[x+1][T],N=p[x+1][T+1];(x!==0||o>0)&&g.push(z,P,N),(x!==i-1||h<Math.PI)&&g.push(P,D,N)}this.setIndex(g),this.setAttribute("position",new Ln(_,3)),this.setAttribute("normal",new Ln(m,3)),this.setAttribute("uv",new Ln(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Sr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(u0(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(u0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ii(n){let t={};for(let e=0;e<n.length;e++){let i=Sr(n[e]);for(let s in i)t[s]=i[s]}return t}function u0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function av(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Uf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Je.workingColorSpace}var Q0={clone:Sr,merge:ii},lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lv,this.fragmentShader=cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sr(t.uniforms),this.uniformsGroups=av(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new De().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new lt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new En().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Mn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},uc=class extends ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var hc=class extends fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=O0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fc=class extends fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function io(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ef(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ks=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dc=class extends Ks{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sf,endingEnd:sf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rf:r=t,a=2*e-i;break;case of:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(h===void 0)switch(this.getSettings_().endingEnd){case rf:o=t,h=2*i-e;break;case of:o=1,h=i+s[1]-s[0];break;default:o=t-1,h=e}let c=(i-e)*.5,p=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(h-i),this._offsetPrev=r*p,this._offsetNext=o*p}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,p=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,_=(i-e)/(s-e),m=_*_,v=m*_,x=-d*v+2*d*m-d*_,T=(1+d)*v+(-1.5-2*d)*m+(-.5+d)*_+1,z=(-1-g)*v+(1.5+g)*m+.5*_,P=g*v-g*m;for(let D=0;D!==a;++D)r[D]=x*o[p+D]+T*o[c+D]+z*o[h+D]+P*o[f+D];return r}},pc=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,p=(i-e)/(s-e),f=1-p;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[h+d]*p;return r}},mc=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gc=class extends Ks{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,p=this.inTangents,f=this.outTangents;if(!p||!f){let _=(i-e)/(s-e),m=1-_;for(let v=0;v!==a;++v)r[v]=o[c+v]*m+o[h+v]*_;return r}let d=a*2,g=t-1;for(let _=0;_!==a;++_){let m=o[c+_],v=o[h+_],x=g*d+_*2,T=f[x],z=f[x+1],P=t*d+_*2,D=p[P],N=p[P+1],L=hv(i,e,T,D,s);r[_]=tg(L,m,z,N,v)}return r}};function tg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function uv(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function hv(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=tg(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let h=uv(r,t,e,i,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-a/h))}return r}var wi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=io(e,this.TimeBufferType),this.values=io(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:io(t.times,Array),values:io(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ef(t.settings)&&(i.settings={inTangents:io(t.settings.inTangents,Array),outTangents:io(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case Ql:e=this.InterpolantFactoryMethodLinear;break;case Vl:e=this.InterpolantFactoryMethodSmooth;break;case nf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return Ql;case this.InterpolantFactoryMethodSmooth:return Vl;case this.InterpolantFactoryMethodBezier:return nf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ef(this.settings)&&(h0(this.settings.inTangents,t),h0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let h=i[a];if(typeof h=="number"&&isNaN(h)){Ue("KeyframeTrack: Time is not a valid number.",this,a,h),t=!1;break}if(o!==null&&o>h){Ue("KeyframeTrack: Out of order keys.",this,a,h,o),t=!1;break}o=h}if(s!==void 0&&V_(s))for(let a=0,h=s.length;a!==h;++a){let c=s[a];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vl,r=t.length-1,o=1;for(let a=1;a<r;++a){let h=!1,c=t[a],p=t[a+1];if(c!==p&&(a!==1||c!==t[0]))if(s)h=!0;else{let f=a*i,d=f-i,g=f+i;for(let _=0;_!==i;++_){let m=e[f+_];if(m!==e[d+_]||m!==e[g+_]){h=!0;break}}}if(h){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let g=0;g!==i;++g)e[d+g]=e[f+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,h=o*i,c=0;c!==i;++c)e[h+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ef(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function h0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=Ql;var Qs=class extends wi{constructor(t,e,i){super(t,e,i)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=ea;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};yc.prototype.ValueTypeName="color";var xc=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};xc.prototype.ValueTypeName="number";var _c=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(i-e)/(s-e),c=t*a;for(let p=c+a;c!==p;c+=4)hs.slerpFlat(r,0,o,c-a,o,c,h);return r}},va=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends wi{constructor(t,e,i){super(t,e,i)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=ea;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};vc.prototype.ValueTypeName="vector";var bc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(p){a++,r===!1&&s.onStart!==void 0&&s.onStart(p,o,a),r=!0},this.itemEnd=function(p){o++,s.onProgress!==void 0&&s.onProgress(p,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,f){return c.push(p,f),this},this.removeHandler=function(p){let f=c.indexOf(p);return f!==-1&&c.splice(f,2),this},this.getHandler=function(p){for(let f=0,d=c.length;f<d;f+=2){let g=c[f],_=c[f+1];if(g.global&&(g.lastIndex=0),g.test(p))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},eg=new bc,Mc=class{constructor(t){this.manager=t!==void 0?t:eg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var zl=new lt,Bl=new hs,rs=new lt,ba=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mn,this.projectionMatrix=new Mn,this.projectionMatrixInverse=new Mn,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zl,Bl,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,Bl,rs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(zl,Bl,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,Bl,rs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ws=new lt,f0=new Xe,d0=new Xe,ti=class extends ba{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tc*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ws.x,Ws.y).multiplyScalar(-t/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ws.x,Ws.y).multiplyScalar(-t/Ws.z)}getViewSize(t,e){return this.getViewBounds(t,f0,d0),e.subVectors(d0,f0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*i/c,s*=o.width/h,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ma=class extends ba{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=p*this.view.offsetY,h=a-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var so=-90,ro=1,Sc=class extends ai{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ti(so,ro,t,e);s.layers=this.layers,this.add(s);let r=new ti(so,ro,t,e);r.layers=this.layers,this.add(r);let o=new ti(so,ro,t,e);o.layers=this.layers,this.add(o);let a=new ti(so,ro,t,e);a.layers=this.layers,this.add(a);let h=new ti(so,ro,t,e);h.layers=this.layers,this.add(h);let c=new ti(so,ro,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,h]=e;for(let c of e)this.remove(c);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,c,p]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(f,d,g),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},wc=class extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var kf="\\[\\]\\.:\\/",fv=new RegExp("["+kf+"]","g"),Ff="[^"+kf+"]",dv="[^"+kf.replace("\\.","")+"]",pv=/((?:WC+[\/:])*)/.source.replace("WC",Ff),mv=/(WCOD+)?/.source.replace("WCOD",dv),gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ff),yv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ff),xv=new RegExp("^"+pv+mv+gv+yv+"$"),_v=["material","materials","bones","map"],lf=class{constructor(t,e,i){let s=i||xn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fv,"")}static parseTrackName(t){let e=xv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_v.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let h=i(a.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===c){c=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xn.Composite=lf;xn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xn.prototype.GetterByBindingType=[xn.prototype._getValue_direct,xn.prototype._getValue_array,xn.prototype._getValue_arrayElement,xn.prototype._getValue_toArray];xn.prototype.SetterByBindingTypeAndVersioning=[[xn.prototype._setValue_direct,xn.prototype._setValue_direct_setNeedsUpdate,xn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_array,xn.prototype._setValue_array_setNeedsUpdate,xn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_arrayElement,xn.prototype._setValue_arrayElement_setNeedsUpdate,xn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_fromArray,xn.prototype._setValue_fromArray_setNeedsUpdate,xn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mA=new Float32Array(1);var Gf=class Gf{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Gf.prototype.isMatrix2=!0;var cf=Gf;function Of(n,t,e,i){let s=vv(i);switch(e){case Cf:return n*t;case Pf:return n*t/s.components*s.byteLength;case Lc:return n*t/s.components*s.byteLength;case rr:return n*t*2/s.components*s.byteLength;case Dc:return n*t*2/s.components*s.byteLength;case If:return n*t*3/s.components*s.byteLength;case Di:return n*t*4/s.components*s.byteLength;case Nc:return n*t*4/s.components*s.byteLength;case Ea:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kc:case Oc:return Math.max(n,16)*Math.max(t,8)/4;case Uc:case Fc:return Math.max(n,8)*Math.max(t,8)/2;case zc:case Bc:case Hc:case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vc:case Ia:case Wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case tu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case eu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case nu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case iu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case su:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ru:case ou:case au:return Math.ceil(n/4)*Math.ceil(t/4)*16;case lu:case cu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pa:case uu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vv(n){switch(n){case Ai:case Af:return{byteLength:1,components:1};case yo:case Ef:case ji:return{byteLength:2,components:1};case Ic:case Pc:return{byteLength:2,components:4};case $i:case Cc:case Yi:return{byteLength:4,components:1};case Tf:case Rf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Sg(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Mv(n){let t=new WeakMap;function e(a,h){let c=a.array,p=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(h,d),n.bufferData(h,c,p),a.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,h,c){let p=h.array,f=h.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,p);else{f.sort((g,_)=>g.start-_.start);let d=0;for(let g=1;g<f.length;g++){let _=f[d],m=f[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,f[d]=m)}f.length=d+1;for(let g=0,_=f.length;g<_;g++){let m=f[g];n.bufferSubData(c,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=t.get(a);h&&(n.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,h),c.version=a.version}}return{get:s,remove:r,update:o}}var Sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Av=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Fv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,qv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$v=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Yv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,jv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qv="gl_FragColor = linearToOutputTexel( gl_FragColor );",tb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,nb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ib=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,sb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ob=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ab=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ub=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,db=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,mb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,gb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_b=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,bb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ab=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Eb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ib=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Db=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ub=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ob=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Bb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$b=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Qb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,o1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,a1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,l1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,c1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,h1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,d1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,y1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,x1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,M1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,I1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,P1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,L1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,k1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,F1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,O1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,H1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,W1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,X1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Y1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,K1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Q1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,eM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:Sv,alphahash_pars_fragment:wv,alphamap_fragment:Av,alphamap_pars_fragment:Ev,alphatest_fragment:Tv,alphatest_pars_fragment:Rv,aomap_fragment:Cv,aomap_pars_fragment:Iv,batching_pars_vertex:Pv,batching_vertex:Lv,begin_vertex:Dv,beginnormal_vertex:Nv,bsdfs:Uv,iridescence_fragment:kv,bumpmap_pars_fragment:Fv,clipping_planes_fragment:Ov,clipping_planes_pars_fragment:zv,clipping_planes_pars_vertex:Bv,clipping_planes_vertex:Vv,color_fragment:Hv,color_pars_fragment:Gv,color_pars_vertex:Wv,color_vertex:Xv,common:qv,cube_uv_reflection_fragment:$v,defaultnormal_vertex:Yv,displacementmap_pars_vertex:jv,displacementmap_vertex:Zv,emissivemap_fragment:Jv,emissivemap_pars_fragment:Kv,colorspace_fragment:Qv,colorspace_pars_fragment:tb,envmap_fragment:eb,envmap_common_pars_fragment:nb,envmap_pars_fragment:ib,envmap_pars_vertex:sb,envmap_physical_pars_fragment:mb,envmap_vertex:rb,fog_vertex:ob,fog_pars_vertex:ab,fog_fragment:lb,fog_pars_fragment:cb,gradientmap_pars_fragment:ub,lightmap_pars_fragment:hb,lights_lambert_fragment:fb,lights_lambert_pars_fragment:db,lights_pars_begin:pb,lights_toon_fragment:gb,lights_toon_pars_fragment:yb,lights_phong_fragment:xb,lights_phong_pars_fragment:_b,lights_physical_fragment:vb,lights_physical_pars_fragment:bb,lights_fragment_begin:Mb,lights_fragment_maps:Sb,lights_fragment_end:wb,lightprobes_pars_fragment:Ab,logdepthbuf_fragment:Eb,logdepthbuf_pars_fragment:Tb,logdepthbuf_pars_vertex:Rb,logdepthbuf_vertex:Cb,map_fragment:Ib,map_pars_fragment:Pb,map_particle_fragment:Lb,map_particle_pars_fragment:Db,metalnessmap_fragment:Nb,metalnessmap_pars_fragment:Ub,morphinstance_vertex:kb,morphcolor_vertex:Fb,morphnormal_vertex:Ob,morphtarget_pars_vertex:zb,morphtarget_vertex:Bb,normal_fragment_begin:Vb,normal_fragment_maps:Hb,normal_pars_fragment:Gb,normal_pars_vertex:Wb,normal_vertex:Xb,normalmap_pars_fragment:qb,clearcoat_normal_fragment_begin:$b,clearcoat_normal_fragment_maps:Yb,clearcoat_pars_fragment:jb,iridescence_pars_fragment:Zb,opaque_fragment:Jb,packing:Kb,premultiplied_alpha_fragment:Qb,project_vertex:t1,dithering_fragment:e1,dithering_pars_fragment:n1,roughnessmap_fragment:i1,roughnessmap_pars_fragment:s1,shadowmap_pars_fragment:r1,shadowmap_pars_vertex:o1,shadowmap_vertex:a1,shadowmask_pars_fragment:l1,skinbase_vertex:c1,skinning_pars_vertex:u1,skinning_vertex:h1,skinnormal_vertex:f1,specularmap_fragment:d1,specularmap_pars_fragment:p1,tonemapping_fragment:m1,tonemapping_pars_fragment:g1,transmission_fragment:y1,transmission_pars_fragment:x1,uv_pars_fragment:_1,uv_pars_vertex:v1,uv_vertex:b1,worldpos_vertex:M1,background_vert:S1,background_frag:w1,backgroundCube_vert:A1,backgroundCube_frag:E1,cube_vert:T1,cube_frag:R1,depth_vert:C1,depth_frag:I1,distance_vert:P1,distance_frag:L1,equirect_vert:D1,equirect_frag:N1,linedashed_vert:U1,linedashed_frag:k1,meshbasic_vert:F1,meshbasic_frag:O1,meshlambert_vert:z1,meshlambert_frag:B1,meshmatcap_vert:V1,meshmatcap_frag:H1,meshnormal_vert:G1,meshnormal_frag:W1,meshphong_vert:X1,meshphong_frag:q1,meshphysical_vert:$1,meshphysical_frag:Y1,meshtoon_vert:j1,meshtoon_frag:Z1,points_vert:J1,points_frag:K1,shadow_vert:Q1,shadow_frag:tM,sprite_vert:eM,sprite_frag:nM},ae={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new lt},probesMax:{value:new lt},probesResolution:{value:new lt}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},ms={basic:{uniforms:ii([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:ii([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:ii([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:ii([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:ii([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new De(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:ii([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:ii([ae.points,ae.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:ii([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:ii([ae.common,ae.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:ii([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:ii([ae.sprite,ae.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:ii([ae.common,ae.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:ii([ae.lights,ae.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};ms.physical={uniforms:ii([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var du={r:0,b:0,g:0},iM=new Mn,wg=new Be;wg.set(-1,0,0,0,1,0,0,0,1);function sM(n,t,e,i,s,r){let o=new De(0),a=s===!0?0:1,h,c,p=null,f=0,d=null;function g(T){let z=T.isScene===!0?T.background:null;if(z&&z.isTexture){let P=T.backgroundBlurriness>0;z=t.get(z,P)}return z}function _(T){let z=!1,P=g(T);P===null?v(o,a):P&&P.isColor&&(v(P,1),z=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?e.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||z)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,z){let P=g(z);P&&(P.isCubeTexture||P.mapping===wa)?(c===void 0&&(c=new qe(new on(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Sr(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,N,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=P,c.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(iM.makeRotationFromEuler(z.backgroundRotation)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wg),c.material.toneMapped=Je.getTransfer(P.colorSpace)!==ln,(p!==P||f!==P.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,p=P,f=P.version,d=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):P&&P.isTexture&&(h===void 0&&(h=new qe(new xa(2,2),new ni({name:"BackgroundMaterial",uniforms:Sr(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=P,h.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,h.material.toneMapped=Je.getTransfer(P.colorSpace)!==ln,P.matrixAutoUpdate===!0&&P.updateMatrix(),h.material.uniforms.uvTransform.value.copy(P.matrix),(p!==P||f!==P.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,p=P,f=P.version,d=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null))}function v(T,z){T.getRGB(du,Uf(n)),e.buffers.color.setClear(du.r,du.g,du.b,z,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,z=1){o.set(T),a=z,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,v(o,a)},render:_,addToRenderList:m,dispose:x}}function rM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(G,et,it,j,ct){let xt=!1,Z=f(G,j,it,et);r!==Z&&(r=Z,c(r.object)),xt=g(G,j,it,ct),xt&&_(G,j,it,ct),ct!==null&&t.update(ct,n.ELEMENT_ARRAY_BUFFER),(xt||o)&&(o=!1,P(G,et,it,j),ct!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(ct).buffer))}function h(){return n.createVertexArray()}function c(G){return n.bindVertexArray(G)}function p(G){return n.deleteVertexArray(G)}function f(G,et,it,j){let ct=j.wireframe===!0,xt=i[et.id];xt===void 0&&(xt={},i[et.id]=xt);let Z=G.isInstancedMesh===!0?G.id:0,ft=xt[Z];ft===void 0&&(ft={},xt[Z]=ft);let tt=ft[it.id];tt===void 0&&(tt={},ft[it.id]=tt);let st=tt[ct];return st===void 0&&(st=d(h()),tt[ct]=st),st}function d(G){let et=[],it=[],j=[];for(let ct=0;ct<e;ct++)et[ct]=0,it[ct]=0,j[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:et,enabledAttributes:it,attributeDivisors:j,object:G,attributes:{},index:null}}function g(G,et,it,j){let ct=r.attributes,xt=et.attributes,Z=0,ft=it.getAttributes();for(let tt in ft)if(ft[tt].location>=0){let mt=ct[tt],Dt=xt[tt];if(Dt===void 0&&(tt==="instanceMatrix"&&G.instanceMatrix&&(Dt=G.instanceMatrix),tt==="instanceColor"&&G.instanceColor&&(Dt=G.instanceColor)),mt===void 0||mt.attribute!==Dt||Dt&&mt.data!==Dt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==j}function _(G,et,it,j){let ct={},xt=et.attributes,Z=0,ft=it.getAttributes();for(let tt in ft)if(ft[tt].location>=0){let mt=xt[tt];mt===void 0&&(tt==="instanceMatrix"&&G.instanceMatrix&&(mt=G.instanceMatrix),tt==="instanceColor"&&G.instanceColor&&(mt=G.instanceColor));let Dt={};Dt.attribute=mt,mt&&mt.data&&(Dt.data=mt.data),ct[tt]=Dt,Z++}r.attributes=ct,r.attributesNum=Z,r.index=j}function m(){let G=r.newAttributes;for(let et=0,it=G.length;et<it;et++)G[et]=0}function v(G){x(G,0)}function x(G,et){let it=r.newAttributes,j=r.enabledAttributes,ct=r.attributeDivisors;it[G]=1,j[G]===0&&(n.enableVertexAttribArray(G),j[G]=1),ct[G]!==et&&(n.vertexAttribDivisor(G,et),ct[G]=et)}function T(){let G=r.newAttributes,et=r.enabledAttributes;for(let it=0,j=et.length;it<j;it++)et[it]!==G[it]&&(n.disableVertexAttribArray(it),et[it]=0)}function z(G,et,it,j,ct,xt,Z){Z===!0?n.vertexAttribIPointer(G,et,it,ct,xt):n.vertexAttribPointer(G,et,it,j,ct,xt)}function P(G,et,it,j){m();let ct=j.attributes,xt=it.getAttributes(),Z=et.defaultAttributeValues;for(let ft in xt){let tt=xt[ft];if(tt.location>=0){let st=ct[ft];if(st===void 0&&(ft==="instanceMatrix"&&G.instanceMatrix&&(st=G.instanceMatrix),ft==="instanceColor"&&G.instanceColor&&(st=G.instanceColor)),st!==void 0){let mt=st.normalized,Dt=st.itemSize,Ot=t.get(st);if(Ot===void 0)continue;let pe=Ot.buffer,Wt=Ot.type,ce=Ot.bytesPerElement,ot=Wt===n.INT||Wt===n.UNSIGNED_INT||st.gpuType===Cc;if(st.isInterleavedBufferAttribute){let nt=st.data,pt=nt.stride,St=st.offset;if(nt.isInstancedInterleavedBuffer){for(let dt=0;dt<tt.locationSize;dt++)x(tt.location+dt,nt.meshPerAttribute);G.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let dt=0;dt<tt.locationSize;dt++)v(tt.location+dt);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let dt=0;dt<tt.locationSize;dt++)z(tt.location+dt,Dt/tt.locationSize,Wt,mt,pt*ce,(St+Dt/tt.locationSize*dt)*ce,ot)}else{if(st.isInstancedBufferAttribute){for(let nt=0;nt<tt.locationSize;nt++)x(tt.location+nt,st.meshPerAttribute);G.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let nt=0;nt<tt.locationSize;nt++)v(tt.location+nt);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let nt=0;nt<tt.locationSize;nt++)z(tt.location+nt,Dt/tt.locationSize,Wt,mt,Dt*ce,Dt/tt.locationSize*nt*ce,ot)}}else if(Z!==void 0){let mt=Z[ft];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(tt.location,mt);break;case 3:n.vertexAttrib3fv(tt.location,mt);break;case 4:n.vertexAttrib4fv(tt.location,mt);break;default:n.vertexAttrib1fv(tt.location,mt)}}}}T()}function D(){R();for(let G in i){let et=i[G];for(let it in et){let j=et[it];for(let ct in j){let xt=j[ct];for(let Z in xt)p(xt[Z].object),delete xt[Z];delete j[ct]}}delete i[G]}}function N(G){if(i[G.id]===void 0)return;let et=i[G.id];for(let it in et){let j=et[it];for(let ct in j){let xt=j[ct];for(let Z in xt)p(xt[Z].object),delete xt[Z];delete j[ct]}}delete i[G.id]}function L(G){for(let et in i){let it=i[et];for(let j in it){let ct=it[j];if(ct[G.id]===void 0)continue;let xt=ct[G.id];for(let Z in xt)p(xt[Z].object),delete xt[Z];delete ct[G.id]}}}function S(G){for(let et in i){let it=i[et],j=G.isInstancedMesh===!0?G.id:0,ct=it[j];if(ct!==void 0){for(let xt in ct){let Z=ct[xt];for(let ft in Z)p(Z[ft].object),delete Z[ft];delete ct[xt]}delete it[j],Object.keys(it).length===0&&delete i[et]}}}function R(){F(),o=!0,r!==s&&(r=s,c(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:F,dispose:D,releaseStatesOfGeometry:N,releaseStatesOfObject:S,releaseStatesOfProgram:L,initAttributes:m,enableAttribute:v,disableUnusedAttributes:T}}function oM(n,t,e){let i;function s(h){i=h}function r(h,c){n.drawArrays(i,h,c),e.update(c,i,1)}function o(h,c,p){p!==0&&(n.drawArraysInstanced(i,h,c,p),e.update(c,i,p))}function a(h,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,p);let d=0;for(let g=0;g<p;g++)d+=c[g];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function aM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==Di&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let S=L===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Ai&&L!==Yi&&!S&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function h(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",p=h(c);p!==c&&(Le("WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),z=n.getParameter(n.MAX_VARYING_VECTORS),P=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=n.getParameter(n.MAX_SAMPLES),N=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:_,maxTextureSize:m,maxCubemapSize:v,maxAttributes:x,maxVertexUniforms:T,maxVaryings:z,maxFragmentUniforms:P,maxSamples:D,samples:N}}function lM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Gi,a=new Be,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||i!==0||s;return s=d,i=f.length,g},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=p(f,d,0)},this.setState=function(f,d,g){let _=f.clippingPlanes,m=f.clipIntersection,v=f.clipShadows,x=n.get(f);if(!s||_===null||_.length===0||r&&!v)r?p(null):c();else{let T=r?0:i,z=T*4,P=x.clippingState||null;h.value=P,P=p(_,d,z,g);for(let D=0;D!==z;++D)P[D]=e[D];x.clippingState=P,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=T}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(f,d,g,_){let m=f!==null?f.length:0,v=null;if(m!==0){if(v=h.value,_!==!0||v===null){let x=g+m*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(v===null||v.length<x)&&(v=new Float32Array(x));for(let z=0,P=g;z!==m;++z,P+=4)o.copy(f[z]).applyMatrix4(T,a),o.normal.toArray(v,P),v[P+3]=o.constant}h.value=v,h.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,v}}var vo=4,cM=6,uM=20,hM=256,La=new Ma,ng=new De,Wf=null,Xf=0,qf=0,$f=!1,fM=new lt,wr=new lt,mu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=fM}=r;Wf=this._renderer.getRenderTarget(),Xf=this._renderer.getActiveCubeFace(),qf=this._renderer.getActiveMipmapLevel(),$f=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,s,h,a),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Wf,Xf,qf),this._renderer.xr.enabled=$f,t.scissorTest=!1,_o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===nr||t.mapping===Mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wf=this._renderer.getRenderTarget(),Xf=this._renderer.getActiveCubeFace(),qf=this._renderer.getActiveMipmapLevel(),$f=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:ji,format:Di,colorSpace:na,depthBuffer:!1},s=ig(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ig(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=dM(r)),this._blurMaterial=mM(r,t,e),this._ggxMaterial=pM(r,t,e)}return s}_compileMaterial(t){let e=new qe(new Dn,t);this._renderer.compile(e,La)}_sceneToCubeUV(t,e,i,s,r){let h=new ti(90,1,e,i),c=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,g=f.toneMapping;f.getClearColor(ng),f.toneMapping=qi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new qe(new on,new zn({name:"PMREM.Background",side:li,depthWrite:!1,depthTest:!1})));let m=this._backgroundBox,v=m.material,x=!1,T=t.background;T?T.isColor&&(v.color.copy(T),t.background=null,x=!0):(v.color.copy(ng),x=!0);for(let z=0;z<6;z++){let P=z%3;P===0?(h.up.set(0,c[z],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+p[z],r.y,r.z)):P===1?(h.up.set(0,0,c[z]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+p[z],r.z)):(h.up.set(0,c[z],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+p[z]));let D=this._cubeSize;_o(s,P*D,z>2?D:0,D,D),f.setRenderTarget(s),x&&f.render(m,h),f.render(t,h)}f.toneMapping=g,f.autoClear=d,t.background=T}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===nr||t.mapping===Mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rg()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let h=this._cubeSize;_o(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(o,La)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let h=o.uniforms,c=i/(this._lodMeshes.length-1),p=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-p*p),d=c*1.25,g=f*d,{_lodMax:_}=this,m=this._sizeLods[i],v=3*m*(i>_-vo?i-_+vo:0),x=4*(this._cubeSize-m);h.envMap.value=t.texture,h.roughness.value=g,h.mipInt.value=_-e,_o(r,v,x,3*m,2*m),s.setRenderTarget(r),s.render(a,La),h.envMap.value=r.texture,h.roughness.value=0,h.mipInt.value=_-i,_o(t,v,x,3*m,2*m),s.setRenderTarget(t),s.render(a,La)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,h=this._lodMeshes[s];h.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let p=this._sizeLods[s],f=3*p*(s>this._lodMax-vo?s-this._lodMax+vo:0),d=4*(this._cubeSize-p);_o(e,f,d,3*p,2*p),o.setRenderTarget(e),o.render(h,La)}};function dM(n){let t=[],e=[],i=n,s=n-vo+1+cM;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),h=-a,c=1+a,p=[h,h,c,h,c,c,h,h,c,c,h,c],f=6,d=6,g=3,_=new Float32Array(g*d*f),m=new Float32Array(g*d*f);for(let x=0;x<f;x++){let T=x%3*2/3-1,z=x>2?0:-1,P=[T,z,0,T+2/3,z,0,T+2/3,z+1,0,T,z,0,T+2/3,z+1,0,T,z+1,0];_.set(P,g*d*x);for(let D=0;D<d;D++){let N=p[D*2]*2-1,L=p[D*2+1]*2-1;x===0?wr.set(1,L,N):x===1?wr.set(-N,1,-L):x===2?wr.set(-N,L,1):x===3?wr.set(-1,L,-N):x===4?wr.set(-N,-1,L):wr.set(N,L,-1),wr.toArray(m,(x*d+D)*g)}}let v=new Dn;v.setAttribute("position",new Tn(_,g)),v.setAttribute("outputDirection",new Tn(m,g)),e.push(new qe(v,null)),i>vo&&i--}return{lodMeshes:e,sizeLods:t}}function ig(n,t,e){let i=new xi(n,t,e);return i.texture.mapping=wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _o(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function pM(n,t,e){return new ni({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:hM,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:xu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function mM(n,t,e){return new ni({name:"SphericalGaussianBlur",defines:{SAMPLES:uM,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:xu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function sg(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function rg(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function xu(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var gu=class extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ma(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new on(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:li,blending:ds});r.uniforms.tEquirect.value=e;let o=new qe(s,r),a=e.minFilter;return e.minFilter===ir&&(e.minFilter=Fn),new Sc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function gM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,g=!1){return d==null?null:g?o(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===Ec||g===Tc)if(t.has(d)){let _=t.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let m=new gu(_.height);return m.fromEquirectangularTexture(n,d),t.set(d,m),d.addEventListener("dispose",c),a(m.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let g=d.mapping,_=g===Ec||g===Tc,m=g===nr||g===Mr;if(_||m){let v=e.get(d),x=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new mu(n)),v=_?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{let T=d.image;return _&&T&&T.height>0||m&&T&&h(T)?(i===null&&(i=new mu(n)),v=_?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",p),v.texture):null}}}return d}function a(d,g){return g===Ec?d.mapping=nr:g===Tc&&(d.mapping=Mr),d}function h(d){let g=0,_=6;for(let m=0;m<_;m++)d[m]!==void 0&&g++;return g===_}function c(d){let g=d.target;g.removeEventListener("dispose",c);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function p(d){let g=d.target;g.removeEventListener("dispose",p);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function yM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&vr("WebGLRenderer: "+i+" extension not supported."),s}}}function xM(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];let g=r.get(d);g&&(t.remove(g),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function h(f){let d=f.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER)}function c(f){let d=[],g=f.index,_=f.attributes.position,m=0;if(_===void 0)return;if(g!==null){let T=g.array;m=g.version;for(let z=0,P=T.length;z<P;z+=3){let D=T[z+0],N=T[z+1],L=T[z+2];d.push(D,N,N,L,L,D)}}else{let T=_.array;m=_.version;for(let z=0,P=T.length/3-1;z<P;z+=3){let D=z+0,N=z+1,L=z+2;d.push(D,N,N,L,L,D)}}let v=new(_.count>=65535?ha:ua)(d,1);v.version=m;let x=r.get(f);x&&t.remove(x),r.set(f,v)}function p(f){let d=r.get(f);if(d){let g=f.index;g!==null&&d.version<g.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:h,getWireframeAttribute:p}}function _M(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function p(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let v=0;v<g;v++)m+=d[v];e.update(m,i,1)}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=p}function vM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function bM(n,t,e){let i=new WeakMap,s=new En;function r(o,a,h){let c=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=p!==void 0?p.length:0,d=i.get(a);if(d===void 0||d.count!==f){let R=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],z=0;g===!0&&(z=1),_===!0&&(z=2),m===!0&&(z=3);let P=a.attributes.position.count*z,D=1;P>t.maxTextureSize&&(D=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let N=new Float32Array(P*D*4*f),L=new aa(N,P,D,f);L.type=Yi,L.needsUpdate=!0;let S=z*4;for(let F=0;F<f;F++){let G=v[F],et=x[F],it=T[F],j=P*D*4*F;for(let ct=0;ct<G.count;ct++){let xt=ct*S;g===!0&&(s.fromBufferAttribute(G,ct),N[j+xt+0]=s.x,N[j+xt+1]=s.y,N[j+xt+2]=s.z,N[j+xt+3]=0),_===!0&&(s.fromBufferAttribute(et,ct),N[j+xt+4]=s.x,N[j+xt+5]=s.y,N[j+xt+6]=s.z,N[j+xt+7]=0),m===!0&&(s.fromBufferAttribute(it,ct),N[j+xt+8]=s.x,N[j+xt+9]=s.y,N[j+xt+10]=s.z,N[j+xt+11]=it.itemSize===4?s.w:1)}}d={count:f,texture:L,size:new Xe(P,D)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];let _=a.morphTargetsRelative?1:1-g;h.getUniforms().setValue(n,"morphTargetBaseInfluence",_),h.getUniforms().setValue(n,"morphTargetInfluences",c)}h.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function MM(n,t,e,i,s){let r=new WeakMap;function o(c){let p=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==p&&(t.update(d),r.set(d,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),r.get(c)!==p&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,p))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==p&&(g.update(),r.set(g,p))}return d}function a(){r=new WeakMap}function h(c){let p=c.target;p.removeEventListener("dispose",h),i.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:o,dispose:a}}var SM={[yf]:"LINEAR_TONE_MAPPING",[xf]:"REINHARD_TONE_MAPPING",[_f]:"CINEON_TONE_MAPPING",[vf]:"ACES_FILMIC_TONE_MAPPING",[Mf]:"AGX_TONE_MAPPING",[Sf]:"NEUTRAL_TONE_MAPPING",[bf]:"CUSTOM_TONE_MAPPING"};function wM(n,t,e,i,s,r){let o=new xi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,h=null,c=new Dn;c.setAttribute("position",new Ln([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ln([0,2,0,0,2,0],2));let p=new uc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new qe(c,p),d=new Ma(-1,1,1,-1,0,1),g=null,_=null,m=!1,v,x=null,T=[],z=!1;this.setSize=function(P,D){o.setSize(P,D),a!==null&&a.setSize(P,D),h!==null&&h.setSize(P,D);for(let N=0;N<T.length;N++){let L=T[N];L.setSize&&L.setSize(P,D)}},this.setEffects=function(P){T=P,z=T.length>0&&T[0].isRenderPass===!0;let D=o.width,N=o.height;T.length>0&&a===null&&(a=new xi(D,N,{type:ji,depthBuffer:!1,stencilBuffer:!1}),h=new xi(D,N,{type:ji,depthBuffer:!1,stencilBuffer:!1}));for(let L=0;L<T.length;L++){let S=T[L];S.setSize&&S.setSize(D,N)}},this.begin=function(P,D){if(m||P.toneMapping===qi&&T.length===0)return!1;if(x=D,D!==null){let N=D.width,L=D.height;(o.width!==N||o.height!==L)&&this.setSize(N,L)}return z===!1&&P.setRenderTarget(o),v=P.toneMapping,P.toneMapping=qi,!0},this.hasRenderPass=function(){return z},this.end=function(P,D){P.toneMapping=v,m=!0;let N=o,L=a;for(let S=0;S<T.length;S++){let R=T[S];R.enabled!==!1&&(R.render(P,L,N,D),R.needsSwap!==!1&&(N=L,L=L===a?h:a))}if(g!==P.outputColorSpace||_!==P.toneMapping){g=P.outputColorSpace,_=P.toneMapping,p.defines={},Je.getTransfer(g)===ln&&(p.defines.SRGB_TRANSFER="");let S=SM[_];S&&(p.defines[S]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=N.texture,P.setRenderTarget(x),P.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),c.dispose(),p.dispose()}}var Ag=new Yn,Zf=new Js(1,1),Eg=new aa,Tg=new ic,Rg=new ma,og=[],ag=[],lg=new Float32Array(16),cg=new Float32Array(9),ug=new Float32Array(4);function Mo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=og[s];if(r===void 0&&(r=new Float32Array(s),og[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Bn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Vn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _u(n,t){let e=ag[t];e===void 0&&(e=new Int32Array(t),ag[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function AM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function EM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;n.uniform2fv(this.addr,t),Vn(e,t)}}function TM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Bn(e,t))return;n.uniform3fv(this.addr,t),Vn(e,t)}}function RM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;n.uniform4fv(this.addr,t),Vn(e,t)}}function CM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Bn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Vn(e,t)}else{if(Bn(e,i))return;ug.set(i),n.uniformMatrix2fv(this.addr,!1,ug),Vn(e,i)}}function IM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Bn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Vn(e,t)}else{if(Bn(e,i))return;cg.set(i),n.uniformMatrix3fv(this.addr,!1,cg),Vn(e,i)}}function PM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Bn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Vn(e,t)}else{if(Bn(e,i))return;lg.set(i),n.uniformMatrix4fv(this.addr,!1,lg),Vn(e,i)}}function LM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function DM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;n.uniform2iv(this.addr,t),Vn(e,t)}}function NM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Bn(e,t))return;n.uniform3iv(this.addr,t),Vn(e,t)}}function UM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;n.uniform4iv(this.addr,t),Vn(e,t)}}function kM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function FM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;n.uniform2uiv(this.addr,t),Vn(e,t)}}function OM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Bn(e,t))return;n.uniform3uiv(this.addr,t),Vn(e,t)}}function zM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;n.uniform4uiv(this.addr,t),Vn(e,t)}}function BM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Zf.compareFunction=e.isReversedDepthBuffer()?fu:hu,r=Zf):r=Ag,e.setTexture2D(t||r,s)}function VM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Tg,s)}function HM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Rg,s)}function GM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Eg,s)}function WM(n){switch(n){case 5126:return AM;case 35664:return EM;case 35665:return TM;case 35666:return RM;case 35674:return CM;case 35675:return IM;case 35676:return PM;case 5124:case 35670:return LM;case 35667:case 35671:return DM;case 35668:case 35672:return NM;case 35669:case 35673:return UM;case 5125:return kM;case 36294:return FM;case 36295:return OM;case 36296:return zM;case 35678:case 36198:case 36298:case 36306:case 35682:return BM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return HM;case 36289:case 36303:case 36311:case 36292:return GM}}function XM(n,t){n.uniform1fv(this.addr,t)}function qM(n,t){let e=Mo(t,this.size,2);n.uniform2fv(this.addr,e)}function $M(n,t){let e=Mo(t,this.size,3);n.uniform3fv(this.addr,e)}function YM(n,t){let e=Mo(t,this.size,4);n.uniform4fv(this.addr,e)}function jM(n,t){let e=Mo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ZM(n,t){let e=Mo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function JM(n,t){let e=Mo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function KM(n,t){n.uniform1iv(this.addr,t)}function QM(n,t){n.uniform2iv(this.addr,t)}function tS(n,t){n.uniform3iv(this.addr,t)}function eS(n,t){n.uniform4iv(this.addr,t)}function nS(n,t){n.uniform1uiv(this.addr,t)}function iS(n,t){n.uniform2uiv(this.addr,t)}function sS(n,t){n.uniform3uiv(this.addr,t)}function rS(n,t){n.uniform4uiv(this.addr,t)}function oS(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);Bn(i,r)||(n.uniform1iv(this.addr,r),Vn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Zf:o=Ag;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function aS(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);Bn(i,r)||(n.uniform1iv(this.addr,r),Vn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Tg,r[o])}function lS(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);Bn(i,r)||(n.uniform1iv(this.addr,r),Vn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Rg,r[o])}function cS(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);Bn(i,r)||(n.uniform1iv(this.addr,r),Vn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Eg,r[o])}function uS(n){switch(n){case 5126:return XM;case 35664:return qM;case 35665:return $M;case 35666:return YM;case 35674:return jM;case 35675:return ZM;case 35676:return JM;case 5124:case 35670:return KM;case 35667:case 35671:return QM;case 35668:case 35672:return tS;case 35669:case 35673:return eS;case 5125:return nS;case 36294:return iS;case 36295:return sS;case 36296:return rS;case 35678:case 36198:case 36298:case 36306:case 35682:return oS;case 35679:case 36299:case 36307:return aS;case 35680:case 36300:case 36308:case 36293:return lS;case 36289:case 36303:case 36311:case 36292:return cS}}var Jf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=WM(e.type)}},Kf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uS(e.type)}},Qf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Yf=/(\w+)(\])?(\[|\.)?/g;function hg(n,t){n.seq.push(t),n.map[t.id]=t}function hS(n,t,e){let i=n.name,s=i.length;for(Yf.lastIndex=0;;){let r=Yf.exec(i),o=Yf.lastIndex,a=r[1],h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===s){hg(e,c===void 0?new Jf(a,n,t):new Kf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Qf(a),hg(e,f)),e=f}}}var bo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),h=t.getUniformLocation(e,a.name);hS(a,h,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],h=i[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function fg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var fS=37297,dS=0;function pS(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var dg=new Be;function mS(n){Je._getMatrix(dg,Je.workingColorSpace,n);let t=`mat3( ${dg.elements.map(e=>e.toFixed(4))} )`;switch(Je.getTransfer(n)){case ia:return[t,"LinearTransferOETF"];case ln:return[t,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function pg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+pS(n.getShaderSource(t),a)}else return r}function gS(n,t){let e=mS(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var yS={[yf]:"Linear",[xf]:"Reinhard",[_f]:"Cineon",[vf]:"ACESFilmic",[Mf]:"AgX",[Sf]:"Neutral",[bf]:"Custom"};function xS(n,t){let e=yS[t];return e===void 0?(Le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pu=new lt;function _S(){Je.getLuminanceCoefficients(pu);let n=pu.x.toFixed(4),t=pu.y.toFixed(4),e=pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function bS(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function MS(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Na(n){return n!==""}function mg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var SS=/^[ \t]*#include +<([\w\d./]+)>/gm;function td(n){return n.replace(SS,AS)}var wS=new Map;function AS(n,t){let e=$e[t];if(e===void 0){let i=wS.get(t);if(i!==void 0)e=$e[i],Le('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return td(e)}var ES=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yg(n){return n.replace(ES,TS)}function TS(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xg(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var RS={[Sa]:"SHADOWMAP_TYPE_PCF",[mo]:"SHADOWMAP_TYPE_VSM"};function CS(n){return RS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IS={[nr]:"ENVMAP_TYPE_CUBE",[Mr]:"ENVMAP_TYPE_CUBE",[wa]:"ENVMAP_TYPE_CUBE_UV"};function PS(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":IS[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var LS={[Mr]:"ENVMAP_MODE_REFRACTION"};function DS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":LS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var NS={[gf]:"ENVMAP_BLENDING_MULTIPLY",[U0]:"ENVMAP_BLENDING_MIX",[k0]:"ENVMAP_BLENDING_ADD"};function US(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":NS[n.combine]||"ENVMAP_BLENDING_NONE"}function kS(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function FS(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,h=CS(e),c=PS(e),p=DS(e),f=US(e),d=kS(e),g=vS(e),_=bS(r),m=s.createProgram(),v,x,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Na).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Na).join(`
`),x.length>0&&(x+=`
`)):(v=[xg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),x=[xg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?$e.tonemapping_pars_fragment:"",e.toneMapping!==qi?xS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,gS("linearToOutputTexel",e.outputColorSpace),_S(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Na).join(`
`)),o=td(o),o=mg(o,e),o=gg(o,e),a=td(a),a=mg(a,e),a=gg(a,e),o=yg(o),a=yg(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,v=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",e.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let z=T+v+o,P=T+x+a,D=fg(s,s.VERTEX_SHADER,z),N=fg(s,s.FRAGMENT_SHADER,P);s.attachShader(m,D),s.attachShader(m,N),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function L(G){if(n.debug.checkShaderErrors){let et=s.getProgramInfoLog(m)||"",it=s.getShaderInfoLog(D)||"",j=s.getShaderInfoLog(N)||"",ct=et.trim(),xt=it.trim(),Z=j.trim(),ft=!0,tt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(ft=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,D,N);else{let st=pg(s,D,"vertex"),mt=pg(s,N,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+ct+`
`+st+`
`+mt)}else ct!==""?Le("WebGLProgram: Program Info Log:",ct):(xt===""||Z==="")&&(tt=!1);tt&&(G.diagnostics={runnable:ft,programLog:ct,vertexShader:{log:xt,prefix:v},fragmentShader:{log:Z,prefix:x}})}s.deleteShader(D),s.deleteShader(N),S=new bo(s,m),R=MS(s,m)}let S;this.getUniforms=function(){return S===void 0&&L(this),S};let R;this.getAttributes=function(){return R===void 0&&L(this),R};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,fS)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dS++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=D,this.fragmentShader=N,this}var OS=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nd(t),e.set(t,i)),i}},nd=class{constructor(t){this.id=OS++,this.code=t,this.usedTimes=0}};function zS(n){return n===rr||n===Ia||n===Pa}function BS(n,t,e,i,s,r){let o=new la,a=new ed,h=new Set,c=[],p=new Map,f=i.logarithmicDepthBuffer,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return h.add(S),S===0?"uv":`uv${S}`}function m(S,R,F,G,et,it){let j=G.fog,ct=et.geometry,xt=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?G.environment:null,Z=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,ft=t.get(S.envMap||xt,Z),tt=ft&&ft.mapping===wa?ft.image.height:null,st=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&Le("WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let mt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Dt=mt!==void 0?mt.length:0,Ot=0;ct.morphAttributes.position!==void 0&&(Ot=1),ct.morphAttributes.normal!==void 0&&(Ot=2),ct.morphAttributes.color!==void 0&&(Ot=3);let pe,Wt,ce,ot;if(st){let He=ms[st];pe=He.vertexShader,Wt=He.fragmentShader}else{pe=S.vertexShader,Wt=S.fragmentShader;let He=a.getVertexShaderStage(S),We=a.getFragmentShaderStage(S);a.update(S,He,We),ce=He.id,ot=We.id}let nt=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),St=et.isInstancedMesh===!0,dt=et.isBatchedMesh===!0,Kt=!!S.map,he=!!S.matcap,le=!!ft,Zt=!!S.aoMap,_t=!!S.lightMap,Ht=!!S.bumpMap&&S.wireframe===!1,se=!!S.normalMap,Ae=!!S.displacementMap,ke=!!S.emissiveMap,Me=!!S.metalnessMap,Ee=!!S.roughnessMap,K=S.anisotropy>0,cn=S.clearcoat>0,Ge=S.dispersion>0,B=S.retroreflectivity>0,w=S.iridescence>0,rt=S.sheen>0,ht=S.transmission>0,bt=K&&!!S.anisotropyMap,Vt=cn&&!!S.clearcoatMap,$t=cn&&!!S.clearcoatNormalMap,Et=cn&&!!S.clearcoatRoughnessMap,Ct=w&&!!S.iridescenceMap,Qt=w&&!!S.iridescenceThicknessMap,ue=rt&&!!S.sheenColorMap,qt=rt&&!!S.sheenRoughnessMap,te=!!S.specularMap,ye=!!S.specularColorMap,be=!!S.specularIntensityMap,Oe=ht&&!!S.transmissionMap,Q=ht&&!!S.thicknessMap,Jt=!!S.gradientMap,Mt=!!S.alphaMap,kt=S.alphaTest>0,re=!!S.alphaHash,Nt=!!S.extensions,_e=qi;S.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(_e=n.toneMapping);let oe={shaderID:st,shaderType:S.type,shaderName:S.name,vertexShader:pe,fragmentShader:Wt,defines:S.defines,customVertexShaderID:ce,customFragmentShaderID:ot,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:dt,batchingColor:dt&&et._colorsTexture!==null,instancing:St,instancingColor:St&&et.instanceColor!==null,instancingMorph:St&&et.morphTexture!==null,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Kt,matcap:he,envMap:le,envMapMode:le&&ft.mapping,envMapCubeUVHeight:tt,aoMap:Zt,lightMap:_t,bumpMap:Ht,normalMap:se,displacementMap:Ae,emissiveMap:ke,normalMapObjectSpace:se&&S.normalMapType===z0,normalMapTangentSpace:se&&S.normalMapType===Lf,packedNormalMap:se&&S.normalMapType===Lf&&zS(S.normalMap.format),metalnessMap:Me,roughnessMap:Ee,anisotropy:K,anisotropyMap:bt,clearcoat:cn,clearcoatMap:Vt,clearcoatNormalMap:$t,clearcoatRoughnessMap:Et,dispersion:Ge,retroreflection:B,iridescence:w,iridescenceMap:Ct,iridescenceThicknessMap:Qt,sheen:rt,sheenColorMap:ue,sheenRoughnessMap:qt,specularMap:te,specularColorMap:ye,specularIntensityMap:be,transmission:ht,transmissionMap:Oe,thicknessMap:Q,gradientMap:Jt,opaque:S.transparent===!1&&S.blending===go&&S.alphaToCoverage===!1,alphaMap:Mt,alphaTest:kt,alphaHash:re,combine:S.combine,mapUv:Kt&&_(S.map.channel),aoMapUv:Zt&&_(S.aoMap.channel),lightMapUv:_t&&_(S.lightMap.channel),bumpMapUv:Ht&&_(S.bumpMap.channel),normalMapUv:se&&_(S.normalMap.channel),displacementMapUv:Ae&&_(S.displacementMap.channel),emissiveMapUv:ke&&_(S.emissiveMap.channel),metalnessMapUv:Me&&_(S.metalnessMap.channel),roughnessMapUv:Ee&&_(S.roughnessMap.channel),anisotropyMapUv:bt&&_(S.anisotropyMap.channel),clearcoatMapUv:Vt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:$t&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:qt&&_(S.sheenRoughnessMap.channel),specularMapUv:te&&_(S.specularMap.channel),specularColorMapUv:ye&&_(S.specularColorMap.channel),specularIntensityMapUv:be&&_(S.specularIntensityMap.channel),transmissionMapUv:Oe&&_(S.transmissionMap.channel),thicknessMapUv:Q&&_(S.thicknessMap.channel),alphaMapUv:Mt&&_(S.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(se||K),vertexNormals:!!ct.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!ct.attributes.uv&&(Kt||Mt),fog:!!j,useFog:S.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||ct.attributes.normal===void 0&&se===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pt,skinning:et.isSkinnedMesh===!0,hasPositionAttribute:ct.attributes.position!==void 0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:Ot,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:it.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:_e,decodeVideoTexture:Kt&&S.map.isVideoTexture===!0&&Je.getTransfer(S.map.colorSpace)===ln,decodeVideoTextureEmissive:ke&&S.emissiveMap.isVideoTexture===!0&&Je.getTransfer(S.emissiveMap.colorSpace)===ln,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Li,flipSided:S.side===li,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Nt&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&S.extensions.multiDraw===!0||dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return oe.vertexUv1s=h.has(1),oe.vertexUv2s=h.has(2),oe.vertexUv3s=h.has(3),h.clear(),oe}function v(S){let R=[];if(S.shaderID?R.push(S.shaderID):(R.push(S.customVertexShaderID),R.push(S.customFragmentShaderID)),S.defines!==void 0)for(let F in S.defines)R.push(F),R.push(S.defines[F]);return S.isRawShaderMaterial===!1&&(x(R,S),T(R,S),R.push(n.outputColorSpace)),R.push(S.customProgramCacheKey),R.join()}function x(S,R){S.push(R.precision),S.push(R.outputColorSpace),S.push(R.envMapMode),S.push(R.envMapCubeUVHeight),S.push(R.mapUv),S.push(R.alphaMapUv),S.push(R.lightMapUv),S.push(R.aoMapUv),S.push(R.bumpMapUv),S.push(R.normalMapUv),S.push(R.displacementMapUv),S.push(R.emissiveMapUv),S.push(R.metalnessMapUv),S.push(R.roughnessMapUv),S.push(R.anisotropyMapUv),S.push(R.clearcoatMapUv),S.push(R.clearcoatNormalMapUv),S.push(R.clearcoatRoughnessMapUv),S.push(R.iridescenceMapUv),S.push(R.iridescenceThicknessMapUv),S.push(R.sheenColorMapUv),S.push(R.sheenRoughnessMapUv),S.push(R.specularMapUv),S.push(R.specularColorMapUv),S.push(R.specularIntensityMapUv),S.push(R.transmissionMapUv),S.push(R.thicknessMapUv),S.push(R.combine),S.push(R.fogExp2),S.push(R.sizeAttenuation),S.push(R.morphTargetsCount),S.push(R.morphAttributeCount),S.push(R.numSunLights),S.push(R.numDirLights),S.push(R.numPointLights),S.push(R.numSpotLights),S.push(R.numSpotLightMaps),S.push(R.numHemiLights),S.push(R.numRectAreaLights),S.push(R.numSunLightShadows),S.push(R.numDirLightShadows),S.push(R.numPointLightShadows),S.push(R.numSpotLightShadows),S.push(R.numSpotLightShadowsWithMaps),S.push(R.numLightProbes),S.push(R.shadowMapType),S.push(R.toneMapping),S.push(R.numClippingPlanes),S.push(R.numClipIntersection),S.push(R.depthPacking)}function T(S,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),S.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),S.push(o.mask)}function z(S){let R=g[S.type],F;if(R){let G=ms[R];F=Q0.clone(G.uniforms)}else F=S.uniforms;return F}function P(S,R){let F=p.get(R);return F!==void 0?++F.usedTimes:(F=new FS(n,R,S,s),c.push(F),p.set(R,F)),F}function D(S){if(--S.usedTimes===0){let R=c.indexOf(S);c[R]=c[c.length-1],c.pop(),p.delete(S.cacheKey),S.destroy()}}function N(S){a.remove(S)}function L(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:z,acquireProgram:P,releaseProgram:D,releaseShaderCache:N,programs:c,dispose:L}}function VS(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,h){n.get(o)[a]=h}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function HS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function _g(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function a(d,g,_,m,v,x){let T=n[t];return T===void 0?(T={id:d.id,object:d,geometry:g,material:_,materialVariant:o(d),groupOrder:m,renderOrder:d.renderOrder,z:v,group:x},n[t]=T):(T.id=d.id,T.object=d,T.geometry=g,T.material=_,T.materialVariant=o(d),T.groupOrder=m,T.renderOrder=d.renderOrder,T.z=v,T.group=x),t++,T}function h(d,g,_,m,v,x,T){T.reversedDepth===!0&&(v=-v);let z=a(d,g,_,m,v,x);_.transmission>0?i.push(z):_.transparent===!0?s.push(z):e.push(z)}function c(d,g,_,m,v,x){let T=a(d,g,_,m,v,x);_.transmission>0?i.unshift(T):_.transparent===!0?s.unshift(T):e.unshift(T)}function p(d,g){e.length>1&&e.sort(d||HS),i.length>1&&i.sort(g||_g),s.length>1&&s.sort(g||_g)}function f(){for(let d=t,g=n.length;d<g;d++){let _=n[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:h,unshift:c,finish:f,sort:p}}function GS(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new vg,n.set(i,[o])):s>=r.length?(o=new vg,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function WS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new lt,color:new De};break;case"SpotLight":e={position:new lt,direction:new lt,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new lt,color:new De,distance:0,decay:0};break;case"HemisphereLight":e={direction:new lt,skyColor:new De,groundColor:new De};break;case"RectAreaLight":e={color:new De,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return n[t.id]=e,e}}}function XS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var qS=0;function $S(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function YS(n){let t=new WS,e=XS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new lt);let s=new lt,r=new Mn,o=new Mn;function a(c){let p=0,f=0,d=0;for(let et=0;et<9;et++)i.probe[et].set(0,0,0);let g=0,_=0,m=0,v=0,x=0,T=0,z=0,P=0,D=0,N=0,L=0,S=0,R=0,F=0;c.sort($S);for(let et=0,it=c.length;et<it;et++){let j=c[et],ct=j.color,xt=j.intensity,Z=j.distance,ft=null;if(j.shadow&&j.shadow.map&&(j.shadow.map.texture.format===rr?ft=j.shadow.map.texture:ft=j.shadow.map.depthTexture||j.shadow.map.texture),j.isAmbientLight)p+=ct.r*xt,f+=ct.g*xt,d+=ct.b*xt;else if(j.isLightProbe){for(let tt=0;tt<9;tt++)i.probe[tt].addScaledVector(j.sh.coefficients[tt],xt);F++}else if(j.isSunLight){let tt=t.get(j);if(tt.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let st=j.shadow,mt=e.get(j);mt.shadowIntensity=st.intensity,mt.shadowBias=st.bias,mt.shadowNormalBias=st.normalBias,mt.shadowRadius=st.radius,mt.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),i.sunShadow[_]=mt,i.sunShadowMap[_]=ft;let Dt=st.getViewportCount();for(let Ot=0;Ot<Dt;Ot++)i.sunShadowMatrix[m+Ot]=st.getMatrix(Ot),i.sunShadowCascade[m+Ot]=st._cascadeData[Ot];m+=Dt,_++}i.sun[g]=tt,g++}else if(j.isDirectionalLight){let tt=t.get(j);if(tt.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let st=j.shadow,mt=e.get(j);mt.shadowIntensity=st.intensity,mt.shadowBias=st.bias,mt.shadowNormalBias=st.normalBias,mt.shadowRadius=st.radius,mt.shadowMapSize=st.mapSize,i.directionalShadow[v]=mt,i.directionalShadowMap[v]=ft,i.directionalShadowMatrix[v]=j.shadow.matrix,D++}i.directional[v]=tt,v++}else if(j.isSpotLight){let tt=t.get(j);tt.position.setFromMatrixPosition(j.matrixWorld),tt.color.copy(ct).multiplyScalar(xt),tt.distance=Z,tt.coneCos=Math.cos(j.angle),tt.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),tt.decay=j.decay,i.spot[T]=tt;let st=j.shadow;if(j.map&&(i.spotLightMap[S]=j.map,S++,st.updateMatrices(j),j.castShadow&&R++),i.spotLightMatrix[T]=st.matrix,j.castShadow){let mt=e.get(j);mt.shadowIntensity=st.intensity,mt.shadowBias=st.bias,mt.shadowNormalBias=st.normalBias,mt.shadowRadius=st.radius,mt.shadowMapSize=st.mapSize,i.spotShadow[T]=mt,i.spotShadowMap[T]=ft,L++}T++}else if(j.isRectAreaLight){let tt=t.get(j);tt.color.copy(ct).multiplyScalar(xt),tt.halfWidth.set(j.width*.5,0,0),tt.halfHeight.set(0,j.height*.5,0),i.rectArea[z]=tt,z++}else if(j.isPointLight){let tt=t.get(j);if(tt.color.copy(j.color).multiplyScalar(j.intensity),tt.distance=j.distance,tt.decay=j.decay,j.castShadow){let st=j.shadow,mt=e.get(j);mt.shadowIntensity=st.intensity,mt.shadowBias=st.bias,mt.shadowNormalBias=st.normalBias,mt.shadowRadius=st.radius,mt.shadowMapSize=st.mapSize,mt.shadowCameraNear=st.camera.near,mt.shadowCameraFar=st.camera.far,i.pointShadow[x]=mt,i.pointShadowMap[x]=ft,i.pointShadowMatrix[x]=j.shadow.matrix,N++}i.point[x]=tt,x++}else if(j.isHemisphereLight){let tt=t.get(j);tt.skyColor.copy(j.color).multiplyScalar(xt),tt.groundColor.copy(j.groundColor).multiplyScalar(xt),i.hemi[P]=tt,P++}}z>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=f,i.ambient[2]=d;let G=i.hash;(G.sunLength!==g||G.directionalLength!==v||G.pointLength!==x||G.spotLength!==T||G.rectAreaLength!==z||G.hemiLength!==P||G.numSunShadows!==_||G.numDirectionalShadows!==D||G.numPointShadows!==N||G.numSpotShadows!==L||G.numSpotMaps!==S||G.numLightProbes!==F)&&(i.sun.length=g,i.directional.length=v,i.spot.length=T,i.rectArea.length=z,i.point.length=x,i.hemi.length=P,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=N,i.pointShadowMap.length=N,i.pointShadowMatrix.length=N,i.spotShadow.length=L,i.spotShadowMap.length=L,i.spotLightMatrix.length=L+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=F,G.sunLength=g,G.directionalLength=v,G.pointLength=x,G.spotLength=T,G.rectAreaLength=z,G.hemiLength=P,G.numSunShadows=_,G.numDirectionalShadows=D,G.numPointShadows=N,G.numSpotShadows=L,G.numSpotMaps=S,G.numLightProbes=F,i.version=qS++)}function h(c,p){let f=0,d=0,g=0,_=0,m=0,v=0,x=p.matrixWorldInverse;for(let T=0,z=c.length;T<z;T++){let P=c[T];if(P.isSunLight){let D=i.sun[f];D.direction.setFromMatrixPosition(P.matrixWorld),D.direction.transformDirection(x),f++}else if(P.isDirectionalLight){let D=i.directional[d];D.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(x),d++}else if(P.isSpotLight){let D=i.spot[_];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(x),D.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(x),_++}else if(P.isRectAreaLight){let D=i.rectArea[m];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(x),o.identity(),r.copy(P.matrixWorld),r.premultiply(x),o.extractRotation(r),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),m++}else if(P.isPointLight){let D=i.point[g];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(x),g++}else if(P.isHemisphereLight){let D=i.hemi[v];D.direction.setFromMatrixPosition(P.matrixWorld),D.direction.transformDirection(x),v++}}}return{setup:a,setupView:h,state:i}}function bg(n){let t=new YS(n),e=[],i=[],s=[];function r(d){f.camera=d,e.length=0,i.length=0,s.length=0}function o(d){e.push(d)}function a(d){i.push(d)}function h(d){s.push(d)}function c(){t.setup(e)}function p(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:p,pushLight:o,pushShadow:a,pushLightProbeGrid:h}}function jS(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bg(n),t.set(s,[a])):r>=o.length?(a=new bg(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ZS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,KS=[new lt(1,0,0),new lt(-1,0,0),new lt(0,1,0),new lt(0,-1,0),new lt(0,0,1),new lt(0,0,-1)],QS=[new lt(0,-1,0),new lt(0,-1,0),new lt(0,0,1),new lt(0,0,-1),new lt(0,-1,0),new lt(0,-1,0)],Mg=new Mn,Da=new lt,jf=new lt;function tw(n,t,e){let i=new da,s=new Xe,r=new Xe,o=new En,a=new hc,h=new fc,c={},p=e.maxTextureSize,f={[er]:li,[li]:er,[Li]:Li},d=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:ZS,fragmentShader:JS}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let _=new Dn;_.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new qe(_,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sa;let x=this.type;this.render=function(N,L,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||N.length===0)return;this.type===g0&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sa);let R=n.getRenderTarget(),F=n.getActiveCubeFace(),G=n.getActiveMipmapLevel(),et=n.state;et.setBlending(ds),et.buffers.depth.getReversed()===!0?et.buffers.color.setClear(0,0,0,0):et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let it=x!==this.type;it&&L.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(ct=>ct.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,ct=N.length;j<ct;j++){let xt=N[j],Z=xt.shadow;if(Z===void 0){Le("WebGLShadowMap:",xt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ft=Z.getFrameExtents();s.multiply(ft),r.copy(Z.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/ft.x),s.x=r.x*ft.x,Z.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/ft.y),s.y=r.y*ft.y,Z.mapSize.y=r.y));let tt=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=tt,Z.map===null||it===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===mo){if(xt.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new xi(s.x,s.y,{format:rr,type:ji,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),Z.map.texture.name=xt.name+".shadowMap",Z.map.depthTexture=new Js(s.x,s.y,Yi),Z.map.depthTexture.name=xt.name+".shadowMapDepth",Z.map.depthTexture.format=cs,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Wn,Z.map.depthTexture.magFilter=Wn}else xt.isPointLight?(Z.map=new gu(s.x),Z.map.depthTexture=new cc(s.x,$i)):(Z.map=new xi(s.x,s.y),Z.map.depthTexture=new Js(s.x,s.y,$i)),Z.map.depthTexture.name=xt.name+".shadowMap",Z.map.depthTexture.format=cs,this.type===Sa?(Z.map.depthTexture.compareFunction=tt?fu:hu,Z.map.depthTexture.minFilter=Fn,Z.map.depthTexture.magFilter=Fn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Wn,Z.map.depthTexture.magFilter=Wn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let st=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();xt.isPointLight!==!0&&Z.updateMatrices(xt,S);for(let mt=0;mt<st;mt++){let Dt=Z.getCamera(mt);if(xt.isPointLight){let Ot=Z.camera,pe=Z.matrix,Wt=xt.distance||Ot.far;Wt!==Ot.far&&(Ot.far=Wt,Ot.updateProjectionMatrix()),Da.setFromMatrixPosition(xt.matrixWorld),Ot.position.copy(Da),jf.copy(Ot.position),jf.add(KS[mt]),Ot.up.copy(QS[mt]),Ot.lookAt(jf),Ot.updateMatrixWorld(),pe.makeTranslation(-Da.x,-Da.y,-Da.z),Mg.multiplyMatrices(Ot.projectionMatrix,Ot.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Mg,Ot.coordinateSystem,Ot.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,mt),n.clear();else{mt===0&&(n.setRenderTarget(Z.map),n.clear());let Ot=Z.getViewport(mt);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),et.viewport(o)}i=Z.getFrustum(mt),P(L,S,Dt,xt,this.type)}Z.isPointLightShadow!==!0&&this.type===mo&&T(Z,S),Z.needsUpdate=!1}x=this.type,v.needsUpdate=!1,n.setRenderTarget(R,F,G)};function T(N,L){let S=t.update(m);d.defines.VSM_SAMPLES!==N.blurSamples&&(d.defines.VSM_SAMPLES=N.blurSamples,g.defines.VSM_SAMPLES=N.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),N.mapPass===null?N.mapPass=new xi(s.x,s.y,{format:rr,type:ji}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),d.uniforms.shadow_pass.value=N.map.depthTexture,d.uniforms.resolution.value.set(N.map.width,N.map.height),d.uniforms.radius.value=N.radius,n.setRenderTarget(N.mapPass),n.clear(),n.renderBufferDirect(L,null,S,d,m,null),g.uniforms.shadow_pass.value=N.mapPass.texture,g.uniforms.resolution.value.set(N.map.width,N.map.height),g.uniforms.radius.value=N.radius,n.setRenderTarget(N.map),n.clear(),n.renderBufferDirect(L,null,S,g,m,null)}function z(N,L,S,R){let F=null,G=S.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(G!==void 0)F=G;else if(F=S.isPointLight===!0?h:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let et=F.uuid,it=L.uuid,j=c[et];j===void 0&&(j={},c[et]=j);let ct=j[it];ct===void 0&&(ct=F.clone(),j[it]=ct,L.addEventListener("dispose",D)),F=ct}if(F.visible=L.visible,F.wireframe=L.wireframe,R===mo?F.side=L.shadowSide!==null?L.shadowSide:L.side:F.side=L.shadowSide!==null?L.shadowSide:f[L.side],F.alphaMap=L.alphaMap,F.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,F.map=L.map,F.clipShadows=L.clipShadows,F.clippingPlanes=L.clippingPlanes,F.clipIntersection=L.clipIntersection,F.displacementMap=L.displacementMap,F.displacementScale=L.displacementScale,F.displacementBias=L.displacementBias,F.wireframeLinewidth=L.wireframeLinewidth,F.linewidth=L.linewidth,S.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let et=n.properties.get(F);et.light=S}return F}function P(N,L,S,R,F){if(N.visible===!1)return;if(N.layers.test(L.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&F===mo)&&(!N.frustumCulled||N.intersectsFrustum(i))){N.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,N.matrixWorld);let it=t.update(N),j=N.material;if(Array.isArray(j)){let ct=it.groups;for(let xt=0,Z=ct.length;xt<Z;xt++){let ft=ct[xt],tt=j[ft.materialIndex];if(tt&&tt.visible){let st=z(N,tt,R,F);N.onBeforeShadow(n,N,L,S,it,st,ft),n.renderBufferDirect(S,null,it,st,N,ft),N.onAfterShadow(n,N,L,S,it,st,ft)}}}else if(j.visible){let ct=z(N,j,R,F);N.onBeforeShadow(n,N,L,S,it,ct,null),n.renderBufferDirect(S,null,it,ct,N,null),N.onAfterShadow(n,N,L,S,it,ct,null)}}let et=N.children;for(let it=0,j=et.length;it<j;it++)P(et[it],L,S,R,F)}function D(N){N.target.removeEventListener("dispose",D);for(let S in c){let R=c[S],F=N.target.uuid;F in R&&(R[F].dispose(),delete R[F])}}}function ew(n,t){function e(){let Q=!1,Jt=new En,Mt=null,kt=new En(0,0,0,0);return{setMask:function(re){Mt!==re&&!Q&&(n.colorMask(re,re,re,re),Mt=re)},setLocked:function(re){Q=re},setClear:function(re,Nt,_e,oe,He){He===!0&&(re*=oe,Nt*=oe,_e*=oe),Jt.set(re,Nt,_e,oe),kt.equals(Jt)===!1&&(n.clearColor(re,Nt,_e,oe),kt.copy(Jt))},reset:function(){Q=!1,Mt=null,kt.set(-1,0,0,0)}}}function i(){let Q=!1,Jt=!1,Mt=null,kt=null,re=null;return{setReversed:function(Nt){if(Jt!==Nt){let _e=t.get("EXT_clip_control");Nt?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),Jt=Nt;let oe=re;re=null,this.setClear(oe)}},getReversed:function(){return Jt},setTest:function(Nt){Nt?nt(n.DEPTH_TEST):pt(n.DEPTH_TEST)},setMask:function(Nt){Mt!==Nt&&!Q&&(n.depthMask(Nt),Mt=Nt)},setFunc:function(Nt){if(Jt&&(Nt=Z0[Nt]),kt!==Nt){switch(Nt){case Wl:n.depthFunc(n.NEVER);break;case Xl:n.depthFunc(n.ALWAYS);break;case ql:n.depthFunc(n.LESS);break;case ao:n.depthFunc(n.LEQUAL);break;case $l:n.depthFunc(n.EQUAL);break;case Yl:n.depthFunc(n.GEQUAL);break;case jl:n.depthFunc(n.GREATER);break;case Zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}kt=Nt}},setLocked:function(Nt){Q=Nt},setClear:function(Nt){re!==Nt&&(re=Nt,Jt&&(Nt=1-Nt),n.clearDepth(Nt))},reset:function(){Q=!1,Mt=null,kt=null,re=null,Jt=!1}}}function s(){let Q=!1,Jt=null,Mt=null,kt=null,re=null,Nt=null,_e=null,oe=null,He=null;return{setTest:function(We){Q||(We?nt(n.STENCIL_TEST):pt(n.STENCIL_TEST))},setMask:function(We){Jt!==We&&!Q&&(n.stencilMask(We),Jt=We)},setFunc:function(We,Nn,On){(Mt!==We||kt!==Nn||re!==On)&&(n.stencilFunc(We,Nn,On),Mt=We,kt=Nn,re=On)},setOp:function(We,Nn,On){(Nt!==We||_e!==Nn||oe!==On)&&(n.stencilOp(We,Nn,On),Nt=We,_e=Nn,oe=On)},setLocked:function(We){Q=We},setClear:function(We){He!==We&&(n.clearStencil(We),He=We)},reset:function(){Q=!1,Jt=null,Mt=null,kt=null,re=null,Nt=null,_e=null,oe=null,He=null}}}let r=new e,o=new i,a=new s,h=new WeakMap,c=new WeakMap,p={},f={},d={},g=new WeakMap,_=[],m=null,v=!1,x=null,T=null,z=null,P=null,D=null,N=null,L=null,S=new De(0,0,0),R=0,F=!1,G=null,et=null,it=null,j=null,ct=null,xt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ft=0,tt=n.getParameter(n.VERSION);tt.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(tt)[1]),Z=ft>=1):tt.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),Z=ft>=2);let st=null,mt={},Dt=n.getParameter(n.SCISSOR_BOX),Ot=n.getParameter(n.VIEWPORT),pe=new En().fromArray(Dt),Wt=new En().fromArray(Ot);function ce(Q,Jt,Mt,kt){let re=new Uint8Array(4),Nt=n.createTexture();n.bindTexture(Q,Nt),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _e=0;_e<Mt;_e++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(Jt,0,n.RGBA,1,1,kt,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(Jt+_e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return Nt}let ot={};ot[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),ot[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ot[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(ao),Ht(!1),se(uf),nt(n.CULL_FACE),Zt(ds);function nt(Q){p[Q]!==!0&&(n.enable(Q),p[Q]=!0)}function pt(Q){p[Q]!==!1&&(n.disable(Q),p[Q]=!1)}function St(Q,Jt){return d[Q]!==Jt?(n.bindFramebuffer(Q,Jt),d[Q]=Jt,Q===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Jt),Q===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Jt),!0):!1}function dt(Q,Jt){let Mt=_,kt=!1;if(Q){Mt=g.get(Jt),Mt===void 0&&(Mt=[],g.set(Jt,Mt));let re=Q.textures;if(Mt.length!==re.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let Nt=0,_e=re.length;Nt<_e;Nt++)Mt[Nt]=n.COLOR_ATTACHMENT0+Nt;Mt.length=re.length,kt=!0}}else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,kt=!0);kt&&n.drawBuffers(Mt)}function Kt(Q){return m!==Q?(n.useProgram(Q),m=Q,!0):!1}let he={[br]:n.FUNC_ADD,[x0]:n.FUNC_SUBTRACT,[_0]:n.FUNC_REVERSE_SUBTRACT};he[v0]=n.MIN,he[b0]=n.MAX;let le={[M0]:n.ZERO,[S0]:n.ONE,[w0]:n.SRC_COLOR,[pf]:n.SRC_ALPHA,[I0]:n.SRC_ALPHA_SATURATE,[R0]:n.DST_COLOR,[E0]:n.DST_ALPHA,[A0]:n.ONE_MINUS_SRC_COLOR,[mf]:n.ONE_MINUS_SRC_ALPHA,[C0]:n.ONE_MINUS_DST_COLOR,[T0]:n.ONE_MINUS_DST_ALPHA,[P0]:n.CONSTANT_COLOR,[L0]:n.ONE_MINUS_CONSTANT_COLOR,[D0]:n.CONSTANT_ALPHA,[N0]:n.ONE_MINUS_CONSTANT_ALPHA};function Zt(Q,Jt,Mt,kt,re,Nt,_e,oe,He,We){if(Q===ds){v===!0&&(pt(n.BLEND),v=!1);return}if(v===!1&&(nt(n.BLEND),v=!0),Q!==y0){if(Q!==x||We!==F){if((T!==br||D!==br)&&(n.blendEquation(n.FUNC_ADD),T=br,D=br),We)switch(Q){case go:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hf:n.blendFunc(n.ONE,n.ONE);break;case ff:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case df:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ue("WebGLState: Invalid blending: ",Q);break}else switch(Q){case go:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ff:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case df:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",Q);break}z=null,P=null,N=null,L=null,S.set(0,0,0),R=0,x=Q,F=We}return}re=re||Jt,Nt=Nt||Mt,_e=_e||kt,(Jt!==T||re!==D)&&(n.blendEquationSeparate(he[Jt],he[re]),T=Jt,D=re),(Mt!==z||kt!==P||Nt!==N||_e!==L)&&(n.blendFuncSeparate(le[Mt],le[kt],le[Nt],le[_e]),z=Mt,P=kt,N=Nt,L=_e),(oe.equals(S)===!1||He!==R)&&(n.blendColor(oe.r,oe.g,oe.b,He),S.copy(oe),R=He),x=Q,F=!1}function _t(Q,Jt){Q.side===Li?pt(n.CULL_FACE):nt(n.CULL_FACE);let Mt=Q.side===li;Jt&&(Mt=!Mt),Ht(Mt),Q.blending===go&&Q.transparent===!1?Zt(ds):Zt(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let kt=Q.stencilWrite;a.setTest(kt),kt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),ke(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(Q){G!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),G=Q)}function se(Q){Q!==p0?(nt(n.CULL_FACE),Q!==et&&(Q===uf?n.cullFace(n.BACK):Q===m0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pt(n.CULL_FACE),et=Q}function Ae(Q){Q!==it&&(Z&&n.lineWidth(Q),it=Q)}function ke(Q,Jt,Mt){Q?(nt(n.POLYGON_OFFSET_FILL),(j!==Jt||ct!==Mt)&&(j=Jt,ct=Mt,o.getReversed()&&(Jt=-Jt),n.polygonOffset(Jt,Mt))):pt(n.POLYGON_OFFSET_FILL)}function Me(Q){Q?nt(n.SCISSOR_TEST):pt(n.SCISSOR_TEST)}function Ee(Q){Q===void 0&&(Q=n.TEXTURE0+xt-1),st!==Q&&(n.activeTexture(Q),st=Q)}function K(Q,Jt,Mt){Mt===void 0&&(st===null?Mt=n.TEXTURE0+xt-1:Mt=st);let kt=mt[Mt];kt===void 0&&(kt={type:void 0,texture:void 0},mt[Mt]=kt),(kt.type!==Q||kt.texture!==Jt)&&(st!==Mt&&(n.activeTexture(Mt),st=Mt),n.bindTexture(Q,Jt||ot[Q]),kt.type=Q,kt.texture=Jt)}function cn(){let Q=mt[st];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function Ge(){try{n.compressedTexImage2D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function w(){try{n.texSubImage2D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function rt(){try{n.texSubImage3D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function ht(){try{n.compressedTexSubImage2D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function bt(){try{n.compressedTexSubImage3D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function Vt(){try{n.texStorage2D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function $t(){try{n.texStorage3D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function Et(){try{n.texImage2D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function Ct(){try{n.texImage3D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function Qt(Q){return f[Q]!==void 0?f[Q]:n.getParameter(Q)}function ue(Q,Jt){f[Q]!==Jt&&(n.pixelStorei(Q,Jt),f[Q]=Jt)}function qt(Q){pe.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),pe.copy(Q))}function te(Q){Wt.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),Wt.copy(Q))}function ye(Q,Jt){let Mt=c.get(Jt);Mt===void 0&&(Mt=new WeakMap,c.set(Jt,Mt));let kt=Mt.get(Q);kt===void 0&&(kt=n.getUniformBlockIndex(Jt,Q.name),Mt.set(Q,kt))}function be(Q,Jt){let kt=c.get(Jt).get(Q);h.get(Jt)!==kt&&(n.uniformBlockBinding(Jt,kt,Q.__bindingPointIndex),h.set(Jt,kt))}function Oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),p={},f={},st=null,mt={},d={},g=new WeakMap,_=[],m=null,v=!1,x=null,T=null,z=null,P=null,D=null,N=null,L=null,S=new De(0,0,0),R=0,F=!1,G=null,et=null,it=null,j=null,ct=null,pe.set(0,0,n.canvas.width,n.canvas.height),Wt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:pt,bindFramebuffer:St,drawBuffers:dt,useProgram:Kt,setBlending:Zt,setMaterial:_t,setFlipSided:Ht,setCullFace:se,setLineWidth:Ae,setPolygonOffset:ke,setScissorTest:Me,activeTexture:Ee,bindTexture:K,unbindTexture:cn,compressedTexImage2D:Ge,compressedTexImage3D:B,texImage2D:Et,texImage3D:Ct,pixelStorei:ue,getParameter:Qt,updateUBOMapping:ye,uniformBlockBinding:be,texStorage2D:Vt,texStorage3D:$t,texSubImage2D:w,texSubImage3D:rt,compressedTexSubImage2D:ht,compressedTexSubImage3D:bt,scissor:qt,viewport:te,reset:Oe}}function nw(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,p=new WeakMap,f=new Set,d,g=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,w){return _?new OffscreenCanvas(B,w):ra("canvas")}function v(B,w,rt){let ht=1,bt=Ge(B);if((bt.width>rt||bt.height>rt)&&(ht=rt/Math.max(bt.width,bt.height)),ht<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Vt=Math.floor(ht*bt.width),$t=Math.floor(ht*bt.height);d===void 0&&(d=m(Vt,$t));let Et=w?m(Vt,$t):d;return Et.width=Vt,Et.height=$t,Et.getContext("2d").drawImage(B,0,0,Vt,$t),Le("WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+Vt+"x"+$t+")."),Et}else return"data"in B&&Le("WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),B;return B}function x(B){return B.generateMipmaps}function T(B){n.generateMipmap(B)}function z(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(B,w,rt,ht,bt,Vt=!1){if(B!==null){if(n[B]!==void 0)return n[B];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let $t;ht&&($t=t.get("EXT_texture_norm16"),$t||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Et=w;if(w===n.RED&&(rt===n.FLOAT&&(Et=n.R32F),rt===n.HALF_FLOAT&&(Et=n.R16F),rt===n.UNSIGNED_BYTE&&(Et=n.R8),rt===n.UNSIGNED_SHORT&&$t&&(Et=$t.R16_EXT),rt===n.SHORT&&$t&&(Et=$t.R16_SNORM_EXT)),w===n.RED_INTEGER&&(rt===n.UNSIGNED_BYTE&&(Et=n.R8UI),rt===n.UNSIGNED_SHORT&&(Et=n.R16UI),rt===n.UNSIGNED_INT&&(Et=n.R32UI),rt===n.BYTE&&(Et=n.R8I),rt===n.SHORT&&(Et=n.R16I),rt===n.INT&&(Et=n.R32I)),w===n.RG&&(rt===n.FLOAT&&(Et=n.RG32F),rt===n.HALF_FLOAT&&(Et=n.RG16F),rt===n.UNSIGNED_BYTE&&(Et=n.RG8),rt===n.UNSIGNED_SHORT&&$t&&(Et=$t.RG16_EXT),rt===n.SHORT&&$t&&(Et=$t.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(rt===n.UNSIGNED_BYTE&&(Et=n.RG8UI),rt===n.UNSIGNED_SHORT&&(Et=n.RG16UI),rt===n.UNSIGNED_INT&&(Et=n.RG32UI),rt===n.BYTE&&(Et=n.RG8I),rt===n.SHORT&&(Et=n.RG16I),rt===n.INT&&(Et=n.RG32I)),w===n.RGB_INTEGER&&(rt===n.UNSIGNED_BYTE&&(Et=n.RGB8UI),rt===n.UNSIGNED_SHORT&&(Et=n.RGB16UI),rt===n.UNSIGNED_INT&&(Et=n.RGB32UI),rt===n.BYTE&&(Et=n.RGB8I),rt===n.SHORT&&(Et=n.RGB16I),rt===n.INT&&(Et=n.RGB32I)),w===n.RGBA_INTEGER&&(rt===n.UNSIGNED_BYTE&&(Et=n.RGBA8UI),rt===n.UNSIGNED_SHORT&&(Et=n.RGBA16UI),rt===n.UNSIGNED_INT&&(Et=n.RGBA32UI),rt===n.BYTE&&(Et=n.RGBA8I),rt===n.SHORT&&(Et=n.RGBA16I),rt===n.INT&&(Et=n.RGBA32I)),w===n.RGB&&(rt===n.UNSIGNED_SHORT&&$t&&(Et=$t.RGB16_EXT),rt===n.SHORT&&$t&&(Et=$t.RGB16_SNORM_EXT),rt===n.UNSIGNED_INT_5_9_9_9_REV&&(Et=n.RGB9_E5),rt===n.UNSIGNED_INT_10F_11F_11F_REV&&(Et=n.R11F_G11F_B10F)),w===n.RGBA){let Ct=Vt?ia:Je.getTransfer(bt);rt===n.FLOAT&&(Et=n.RGBA32F),rt===n.HALF_FLOAT&&(Et=n.RGBA16F),rt===n.UNSIGNED_BYTE&&(Et=Ct===ln?n.SRGB8_ALPHA8:n.RGBA8),rt===n.UNSIGNED_SHORT&&$t&&(Et=$t.RGBA16_EXT),rt===n.SHORT&&$t&&(Et=$t.RGBA16_SNORM_EXT),rt===n.UNSIGNED_SHORT_4_4_4_4&&(Et=n.RGBA4),rt===n.UNSIGNED_SHORT_5_5_5_1&&(Et=n.RGB5_A1)}return(Et===n.R16F||Et===n.R32F||Et===n.RG16F||Et===n.RG32F||Et===n.RGBA16F||Et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Et}function D(B,w){let rt;return B?w===null||w===$i||w===xo?rt=n.DEPTH24_STENCIL8:w===Yi?rt=n.DEPTH32F_STENCIL8:w===yo&&(rt=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===$i||w===xo?rt=n.DEPTH_COMPONENT24:w===Yi?rt=n.DEPTH_COMPONENT32F:w===yo&&(rt=n.DEPTH_COMPONENT16),rt}function N(B,w){return x(B)===!0||B.isFramebufferTexture&&B.minFilter!==Wn&&B.minFilter!==Fn?Math.log2(Math.max(w.width,w.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?w.mipmaps.length:1}function L(B){let w=B.target;w.removeEventListener("dispose",L),R(w),w.isVideoTexture&&p.delete(w),w.isHTMLTexture&&f.delete(w)}function S(B){let w=B.target;w.removeEventListener("dispose",S),G(w)}function R(B){let w=i.get(B);if(w.__webglInit===void 0)return;let rt=B.source,ht=g.get(rt);if(ht){let bt=ht[w.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&F(B),Object.keys(ht).length===0&&g.delete(rt)}i.remove(B)}function F(B){let w=i.get(B);n.deleteTexture(w.__webglTexture);let rt=B.source,ht=g.get(rt);delete ht[w.__cacheKey],o.memory.textures--}function G(B){let w=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(w.__webglFramebuffer[ht]))for(let bt=0;bt<w.__webglFramebuffer[ht].length;bt++)n.deleteFramebuffer(w.__webglFramebuffer[ht][bt]);else n.deleteFramebuffer(w.__webglFramebuffer[ht]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ht])}else{if(Array.isArray(w.__webglFramebuffer))for(let ht=0;ht<w.__webglFramebuffer.length;ht++)n.deleteFramebuffer(w.__webglFramebuffer[ht]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ht=0;ht<w.__webglColorRenderbuffer.length;ht++)w.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ht]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let rt=B.textures;for(let ht=0,bt=rt.length;ht<bt;ht++){let Vt=i.get(rt[ht]);Vt.__webglTexture&&(n.deleteTexture(Vt.__webglTexture),o.memory.textures--),i.remove(rt[ht])}i.remove(B)}let et=0;function it(){et=0}function j(){return et}function ct(B){et=B}function xt(){let B=et;return B>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),et+=1,B}function Z(B){let w=[];return w.push(B.wrapS),w.push(B.wrapT),w.push(B.wrapR||0),w.push(B.magFilter),w.push(B.minFilter),w.push(B.anisotropy),w.push(B.internalFormat),w.push(B.format),w.push(B.type),w.push(B.generateMipmaps),w.push(B.premultiplyAlpha),w.push(B.flipY),w.push(B.unpackAlignment),w.push(B.colorSpace),w.join()}function ft(B,w){let rt=i.get(B);if(B.isVideoTexture&&K(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&rt.__version!==B.version){let ht=B.image;if(ht===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(rt,B,w);return}}else B.isExternalTexture&&(rt.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture,n.TEXTURE0+w)}function tt(B,w){let rt=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&rt.__version!==B.version){pt(rt,B,w);return}else B.isExternalTexture&&(rt.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,rt.__webglTexture,n.TEXTURE0+w)}function st(B,w){let rt=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&rt.__version!==B.version){pt(rt,B,w);return}e.bindTexture(n.TEXTURE_3D,rt.__webglTexture,n.TEXTURE0+w)}function mt(B,w){let rt=i.get(B);if(B.isCubeDepthTexture!==!0&&B.version>0&&rt.__version!==B.version){St(rt,B,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture,n.TEXTURE0+w)}let Dt={[Jl]:n.REPEAT,[ls]:n.CLAMP_TO_EDGE,[Kl]:n.MIRRORED_REPEAT},Ot={[Wn]:n.NEAREST,[F0]:n.NEAREST_MIPMAP_NEAREST,[Aa]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[Rc]:n.LINEAR_MIPMAP_NEAREST,[ir]:n.LINEAR_MIPMAP_LINEAR},pe={[V0]:n.NEVER,[q0]:n.ALWAYS,[H0]:n.LESS,[hu]:n.LEQUAL,[G0]:n.EQUAL,[fu]:n.GEQUAL,[W0]:n.GREATER,[X0]:n.NOTEQUAL};function Wt(B,w){if(w.type===Yi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Fn||w.magFilter===Rc||w.magFilter===Aa||w.magFilter===ir||w.minFilter===Fn||w.minFilter===Rc||w.minFilter===Aa||w.minFilter===ir)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,Dt[w.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,Dt[w.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,Dt[w.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,Ot[w.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,Ot[w.minFilter]),w.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,pe[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Wn||w.minFilter!==Aa&&w.minFilter!==ir||w.type===Yi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ce(B,w){let rt=!1;B.__webglInit===void 0&&(B.__webglInit=!0,w.addEventListener("dispose",L));let ht=w.source,bt=g.get(ht);bt===void 0&&(bt={},g.set(ht,bt));let Vt=Z(w);if(Vt!==B.__cacheKey){bt[Vt]===void 0&&(bt[Vt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),bt[Vt].usedTimes++;let $t=bt[B.__cacheKey];$t!==void 0&&(bt[B.__cacheKey].usedTimes--,$t.usedTimes===0&&F(w)),B.__cacheKey=Vt,B.__webglTexture=bt[Vt].texture}return rt}function ot(B,w,rt){return Math.floor(Math.floor(B/rt)/w)}function nt(B,w,rt,ht){let Vt=B.updateRanges;if(Vt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,rt,ht,w.data);else{Vt.sort((ue,qt)=>ue.start-qt.start);let $t=0;for(let ue=1;ue<Vt.length;ue++){let qt=Vt[$t],te=Vt[ue],ye=qt.start+qt.count,be=ot(te.start,w.width,4),Oe=ot(qt.start,w.width,4);te.start<=ye+1&&be===Oe&&ot(te.start+te.count-1,w.width,4)===be?qt.count=Math.max(qt.count,te.start+te.count-qt.start):(++$t,Vt[$t]=te)}Vt.length=$t+1;let Et=e.getParameter(n.UNPACK_ROW_LENGTH),Ct=e.getParameter(n.UNPACK_SKIP_PIXELS),Qt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let ue=0,qt=Vt.length;ue<qt;ue++){let te=Vt[ue],ye=Math.floor(te.start/4),be=Math.ceil(te.count/4),Oe=ye%w.width,Q=Math.floor(ye/w.width),Jt=be,Mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Oe),e.pixelStorei(n.UNPACK_SKIP_ROWS,Q),e.texSubImage2D(n.TEXTURE_2D,0,Oe,Q,Jt,Mt,rt,ht,w.data)}B.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,Qt)}}function pt(B,w,rt){let ht=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ht=n.TEXTURE_3D);let bt=ce(B,w),Vt=w.source;e.bindTexture(ht,B.__webglTexture,n.TEXTURE0+rt);let $t=i.get(Vt);if(Vt.version!==$t.__version||bt===!0){if(e.activeTexture(n.TEXTURE0+rt),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Mt=Je.getPrimaries(Je.workingColorSpace),kt=w.colorSpace===Cs?null:Je.getPrimaries(w.colorSpace),re=w.colorSpace===Cs||Mt===kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let Ct=v(w.image,!1,s.maxTextureSize);Ct=cn(w,Ct);let Qt=r.convert(w.format,w.colorSpace),ue=r.convert(w.type),qt=P(w.internalFormat,Qt,ue,w.normalized,w.colorSpace,w.isVideoTexture);Wt(ht,w);let te,ye=w.mipmaps,be=w.isVideoTexture!==!0,Oe=$t.__version===void 0||bt===!0,Q=Vt.dataReady,Jt=N(w,Ct);if(w.isDepthTexture)qt=D(w.format===sr,w.type),Oe&&(be?e.texStorage2D(n.TEXTURE_2D,1,qt,Ct.width,Ct.height):e.texImage2D(n.TEXTURE_2D,0,qt,Ct.width,Ct.height,0,Qt,ue,null));else if(w.isDataTexture)if(ye.length>0){be&&Oe&&e.texStorage2D(n.TEXTURE_2D,Jt,qt,ye[0].width,ye[0].height);for(let Mt=0,kt=ye.length;Mt<kt;Mt++)te=ye[Mt],be?Q&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,te.width,te.height,Qt,ue,te.data):e.texImage2D(n.TEXTURE_2D,Mt,qt,te.width,te.height,0,Qt,ue,te.data);w.generateMipmaps=!1}else be?(Oe&&e.texStorage2D(n.TEXTURE_2D,Jt,qt,Ct.width,Ct.height),Q&&nt(w,Ct,Qt,ue)):e.texImage2D(n.TEXTURE_2D,0,qt,Ct.width,Ct.height,0,Qt,ue,Ct.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){be&&Oe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,qt,ye[0].width,ye[0].height,Ct.depth);for(let Mt=0,kt=ye.length;Mt<kt;Mt++)if(te=ye[Mt],w.format!==Di)if(Qt!==null)if(be){if(Q)if(w.layerUpdates.size>0){let re=Of(te.width,te.height,w.format,w.type);for(let Nt of w.layerUpdates){let _e=te.data.subarray(Nt*re/te.data.BYTES_PER_ELEMENT,(Nt+1)*re/te.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,Nt,te.width,te.height,1,Qt,_e)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,te.width,te.height,Ct.depth,Qt,te.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,qt,te.width,te.height,Ct.depth,0,te.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Q&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,te.width,te.height,Ct.depth,Qt,ue,te.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,qt,te.width,te.height,Ct.depth,0,Qt,ue,te.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{be&&Oe&&e.texStorage2D(n.TEXTURE_2D,Jt,qt,ye[0].width,ye[0].height);for(let Mt=0,kt=ye.length;Mt<kt;Mt++)te=ye[Mt],w.format!==Di?Qt!==null?be?Q&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,te.width,te.height,Qt,te.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,qt,te.width,te.height,0,te.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Q&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,te.width,te.height,Qt,ue,te.data):e.texImage2D(n.TEXTURE_2D,Mt,qt,te.width,te.height,0,Qt,ue,te.data)}else if(w.isDataArrayTexture)if(be){if(Oe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,qt,Ct.width,Ct.height,Ct.depth),Q)if(w.layerUpdates.size>0){let Mt=Of(Ct.width,Ct.height,w.format,w.type);for(let kt of w.layerUpdates){let re=Ct.data.subarray(kt*Mt/Ct.data.BYTES_PER_ELEMENT,(kt+1)*Mt/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,kt,Ct.width,Ct.height,1,Qt,ue,re)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,Qt,ue,Ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,qt,Ct.width,Ct.height,Ct.depth,0,Qt,ue,Ct.data);else if(w.isData3DTexture)be?(Oe&&e.texStorage3D(n.TEXTURE_3D,Jt,qt,Ct.width,Ct.height,Ct.depth),Q&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,Qt,ue,Ct.data)):e.texImage3D(n.TEXTURE_3D,0,qt,Ct.width,Ct.height,Ct.depth,0,Qt,ue,Ct.data);else if(w.isFramebufferTexture){if(Oe)if(be)e.texStorage2D(n.TEXTURE_2D,Jt,qt,Ct.width,Ct.height);else{let Mt=Ct.width,kt=Ct.height;for(let re=0;re<Jt;re++)e.texImage2D(n.TEXTURE_2D,re,qt,Mt,kt,0,Qt,ue,null),Mt>>=1,kt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let Mt=n.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),Ct.parentNode!==Mt){Mt.appendChild(Ct),f.add(w),Mt.onpaint=kt=>{let re=kt.changedElements;for(let Nt of f)re.includes(Nt.image)&&(Nt.needsUpdate=!0)},Mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Ct);else{let re=n.RGBA,Nt=n.RGBA,_e=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,re,Nt,_e,Ct)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ye.length>0){if(be&&Oe){let Mt=Ge(ye[0]);e.texStorage2D(n.TEXTURE_2D,Jt,qt,Mt.width,Mt.height)}for(let Mt=0,kt=ye.length;Mt<kt;Mt++)te=ye[Mt],be?Q&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Qt,ue,te):e.texImage2D(n.TEXTURE_2D,Mt,qt,Qt,ue,te);w.generateMipmaps=!1}else if(be){if(Oe){let Mt=Ge(Ct);e.texStorage2D(n.TEXTURE_2D,Jt,qt,Mt.width,Mt.height)}Q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Qt,ue,Ct)}else e.texImage2D(n.TEXTURE_2D,0,qt,Qt,ue,Ct);x(w)&&T(ht),$t.__version=Vt.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function St(B,w,rt){if(w.image.length!==6)return;let ht=ce(B,w),bt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+rt);let Vt=i.get(bt);if(bt.version!==Vt.__version||ht===!0){e.activeTexture(n.TEXTURE0+rt);let $t=Je.getPrimaries(Je.workingColorSpace),Et=w.colorSpace===Cs?null:Je.getPrimaries(w.colorSpace),Ct=w.colorSpace===Cs||$t===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Qt=w.isCompressedTexture||w.image[0].isCompressedTexture,ue=w.image[0]&&w.image[0].isDataTexture,qt=[];for(let Nt=0;Nt<6;Nt++)!Qt&&!ue?qt[Nt]=v(w.image[Nt],!0,s.maxCubemapSize):qt[Nt]=ue?w.image[Nt].image:w.image[Nt],qt[Nt]=cn(w,qt[Nt]);let te=qt[0],ye=r.convert(w.format,w.colorSpace),be=r.convert(w.type),Oe=P(w.internalFormat,ye,be,w.normalized,w.colorSpace),Q=w.isVideoTexture!==!0,Jt=Vt.__version===void 0||ht===!0,Mt=bt.dataReady,kt=N(w,te);Wt(n.TEXTURE_CUBE_MAP,w);let re;if(Qt){Q&&Jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,Oe,te.width,te.height);for(let Nt=0;Nt<6;Nt++){re=qt[Nt].mipmaps;for(let _e=0;_e<re.length;_e++){let oe=re[_e];w.format!==Di?ye!==null?Q?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e,0,0,oe.width,oe.height,ye,oe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e,Oe,oe.width,oe.height,0,oe.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e,0,0,oe.width,oe.height,ye,be,oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e,Oe,oe.width,oe.height,0,ye,be,oe.data)}}}else{if(re=w.mipmaps,Q&&Jt){re.length>0&&kt++;let Nt=Ge(qt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,Oe,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(ue){Q?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,qt[Nt].width,qt[Nt].height,ye,be,qt[Nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Oe,qt[Nt].width,qt[Nt].height,0,ye,be,qt[Nt].data);for(let _e=0;_e<re.length;_e++){let He=re[_e].image[Nt].image;Q?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e+1,0,0,He.width,He.height,ye,be,He.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e+1,Oe,He.width,He.height,0,ye,be,He.data)}}else{Q?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,ye,be,qt[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Oe,ye,be,qt[Nt]);for(let _e=0;_e<re.length;_e++){let oe=re[_e];Q?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e+1,0,0,ye,be,oe.image[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e+1,Oe,ye,be,oe.image[Nt])}}}x(w)&&T(n.TEXTURE_CUBE_MAP),Vt.__version=bt.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function dt(B,w,rt,ht,bt,Vt){let $t=r.convert(rt.format,rt.colorSpace),Et=r.convert(rt.type),Ct=P(rt.internalFormat,$t,Et,rt.normalized,rt.colorSpace),Qt=i.get(w),ue=i.get(rt);if(ue.__renderTarget=w,!Qt.__hasExternalTextures){let qt=Math.max(1,w.width>>Vt),te=Math.max(1,w.height>>Vt);bt===n.TEXTURE_3D||bt===n.TEXTURE_2D_ARRAY?e.texImage3D(bt,Vt,Ct,qt,te,w.depth,0,$t,Et,null):e.texImage2D(bt,Vt,Ct,qt,te,0,$t,Et,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),Ee(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,bt,ue.__webglTexture,0,Me(w)):(bt===n.TEXTURE_2D||bt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,bt,ue.__webglTexture,Vt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(B,w,rt){if(n.bindRenderbuffer(n.RENDERBUFFER,B),w.depthBuffer){let ht=w.depthTexture,bt=ht&&ht.isDepthTexture?ht.type:null,Vt=D(w.stencilBuffer,bt),$t=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ee(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(w),Vt,w.width,w.height):rt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(w),Vt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Vt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,$t,n.RENDERBUFFER,B)}else{let ht=w.textures;for(let bt=0;bt<ht.length;bt++){let Vt=ht[bt],$t=r.convert(Vt.format,Vt.colorSpace),Et=r.convert(Vt.type),Ct=P(Vt.internalFormat,$t,Et,Vt.normalized,Vt.colorSpace);Ee(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(w),Ct,w.width,w.height):rt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(w),Ct,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(B,w,rt){let ht=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let bt=i.get(w.depthTexture);if(bt.__renderTarget=w,(!bt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ht){if(bt.__webglInit===void 0&&(bt.__webglInit=!0,w.depthTexture.addEventListener("dispose",L)),bt.__webglTexture===void 0){bt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,bt.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,w.depthTexture);let Qt=r.convert(w.depthTexture.format),ue=r.convert(w.depthTexture.type),qt;w.depthTexture.format===cs?qt=n.DEPTH_COMPONENT24:w.depthTexture.format===sr&&(qt=n.DEPTH24_STENCIL8);for(let te=0;te<6;te++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,qt,w.width,w.height,0,Qt,ue,null)}}else ft(w.depthTexture,0);let Vt=bt.__webglTexture,$t=Me(w),Et=ht?n.TEXTURE_CUBE_MAP_POSITIVE_X+rt:n.TEXTURE_2D,Ct=w.depthTexture.format===sr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===cs)Ee(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,Et,Vt,0,$t):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,Et,Vt,0);else if(w.depthTexture.format===sr)Ee(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,Et,Vt,0,$t):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,Et,Vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(B){let w=i.get(B),rt=B.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==B.depthTexture){let ht=B.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ht){let bt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ht.removeEventListener("dispose",bt)};ht.addEventListener("dispose",bt),w.__depthDisposeCallback=bt}w.__boundDepthTexture=ht}if(B.depthTexture&&!w.__autoAllocateDepthBuffer)if(rt)for(let ht=0;ht<6;ht++)he(w.__webglFramebuffer[ht],B,ht);else{let ht=B.texture.mipmaps;ht&&ht.length>0?he(w.__webglFramebuffer[0],B,0):he(w.__webglFramebuffer,B,0)}else if(rt){w.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ht]),w.__webglDepthbuffer[ht]===void 0)w.__webglDepthbuffer[ht]=n.createRenderbuffer(),Kt(w.__webglDepthbuffer[ht],B,!1);else{let bt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Vt=w.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,Vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,Vt)}}else{let ht=B.texture.mipmaps;if(ht&&ht.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Kt(w.__webglDepthbuffer,B,!1);else{let bt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Vt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,Vt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(B,w,rt){let ht=i.get(B);w!==void 0&&dt(ht.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),rt!==void 0&&le(B)}function _t(B){let w=B.texture,rt=i.get(B),ht=i.get(w);B.addEventListener("dispose",S);let bt=B.textures,Vt=B.isWebGLCubeRenderTarget===!0,$t=bt.length>1;if($t||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=w.version,o.memory.textures++),Vt){rt.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(w.mipmaps&&w.mipmaps.length>0){rt.__webglFramebuffer[Et]=[];for(let Ct=0;Ct<w.mipmaps.length;Ct++)rt.__webglFramebuffer[Et][Ct]=n.createFramebuffer()}else rt.__webglFramebuffer[Et]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){rt.__webglFramebuffer=[];for(let Et=0;Et<w.mipmaps.length;Et++)rt.__webglFramebuffer[Et]=n.createFramebuffer()}else rt.__webglFramebuffer=n.createFramebuffer();if($t)for(let Et=0,Ct=bt.length;Et<Ct;Et++){let Qt=i.get(bt[Et]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&Ee(B)===!1){rt.__webglMultisampledFramebuffer=n.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let Et=0;Et<bt.length;Et++){let Ct=bt[Et];rt.__webglColorRenderbuffer[Et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,rt.__webglColorRenderbuffer[Et]);let Qt=r.convert(Ct.format,Ct.colorSpace),ue=r.convert(Ct.type),qt=P(Ct.internalFormat,Qt,ue,Ct.normalized,Ct.colorSpace,B.isXRRenderTarget===!0),te=Me(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,qt,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,rt.__webglColorRenderbuffer[Et])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(rt.__webglDepthRenderbuffer=n.createRenderbuffer(),Kt(rt.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Vt){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,w);for(let Et=0;Et<6;Et++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)dt(rt.__webglFramebuffer[Et][Ct],B,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ct);else dt(rt.__webglFramebuffer[Et],B,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);x(w)&&T(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if($t){for(let Et=0,Ct=bt.length;Et<Ct;Et++){let Qt=bt[Et],ue=i.get(Qt),qt=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(qt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(qt,ue.__webglTexture),Wt(qt,Qt),dt(rt.__webglFramebuffer,B,Qt,n.COLOR_ATTACHMENT0+Et,qt,0),x(Qt)&&T(qt)}e.unbindTexture()}else{let Et=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Et=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,ht.__webglTexture),Wt(Et,w),w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)dt(rt.__webglFramebuffer[Ct],B,w,n.COLOR_ATTACHMENT0,Et,Ct);else dt(rt.__webglFramebuffer,B,w,n.COLOR_ATTACHMENT0,Et,0);x(w)&&T(Et),e.unbindTexture()}B.depthBuffer&&le(B)}function Ht(B){let w=B.textures;for(let rt=0,ht=w.length;rt<ht;rt++){let bt=w[rt];if(x(bt)){let Vt=z(B),$t=i.get(bt).__webglTexture;e.bindTexture(Vt,$t),T(Vt),e.unbindTexture()}}}let se=[],Ae=[];function ke(B){if(B.samples>0){if(Ee(B)===!1){let w=B.textures,rt=B.width,ht=B.height,bt=n.COLOR_BUFFER_BIT,Vt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$t=i.get(B),Et=w.length>1;if(Et)for(let Qt=0;Qt<w.length;Qt++)e.bindFramebuffer(n.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,$t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,$t.__webglMultisampledFramebuffer);let Ct=B.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Qt=0;Qt<w.length;Qt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(bt|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(bt|=n.STENCIL_BUFFER_BIT)),Et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$t.__webglColorRenderbuffer[Qt]);let ue=i.get(w[Qt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,rt,ht,0,0,rt,ht,bt,n.NEAREST),h===!0&&(se.length=0,Ae.length=0,se.push(n.COLOR_ATTACHMENT0+Qt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&(se.push(Vt),Ae.push(Vt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ae)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Et)for(let Qt=0;Qt<w.length;Qt++){e.bindFramebuffer(n.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qt,n.RENDERBUFFER,$t.__webglColorRenderbuffer[Qt]);let ue=i.get(w[Qt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,$t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qt,n.TEXTURE_2D,ue,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$t.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&h){let w=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Me(B){return Math.min(s.maxSamples,B.samples)}function Ee(B){let w=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function K(B){let w=o.render.frame;p.get(B)!==w&&(p.set(B,w),B.update())}function cn(B,w){let rt=B.colorSpace,ht=B.format,bt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||rt!==na&&rt!==Cs&&(Je.getTransfer(rt)===ln?(ht!==Di||bt!==Ai)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",rt)),w}function Ge(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=xt,this.resetTextureUnits=it,this.getTextureUnits=j,this.setTextureUnits=ct,this.setTexture2D=ft,this.setTexture2DArray=tt,this.setTexture3D=st,this.setTextureCube=mt,this.rebindTextures=Zt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Ee,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function iw(n,t){function e(i,s=Cs){let r,o=Je.getTransfer(s);if(i===Ai)return n.UNSIGNED_BYTE;if(i===Ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Af)return n.BYTE;if(i===Ef)return n.SHORT;if(i===yo)return n.UNSIGNED_SHORT;if(i===Cc)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===Yi)return n.FLOAT;if(i===ji)return n.HALF_FLOAT;if(i===Cf)return n.ALPHA;if(i===If)return n.RGB;if(i===Di)return n.RGBA;if(i===cs)return n.DEPTH_COMPONENT;if(i===sr)return n.DEPTH_STENCIL;if(i===Pf)return n.RED;if(i===Lc)return n.RED_INTEGER;if(i===rr)return n.RG;if(i===Dc)return n.RG_INTEGER;if(i===Nc)return n.RGBA_INTEGER;if(i===Ea||i===Ta||i===Ra||i===Ca)if(o===ln)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uc||i===kc||i===Fc||i===Oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zc||i===Bc||i===Vc||i===Hc||i===Gc||i===Ia||i===Wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zc||i===Bc)return o===ln?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vc)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hc)return r.COMPRESSED_R11_EAC;if(i===Gc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ia)return r.COMPRESSED_RG11_EAC;if(i===Wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xc||i===qc||i===$c||i===Yc||i===jc||i===Zc||i===Jc||i===Kc||i===Qc||i===tu||i===eu||i===nu||i===iu||i===su)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xc)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qc)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yc)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jc)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jc)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kc)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qc)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tu)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eu)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nu)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===iu)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===su)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ru||i===ou||i===au)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ru)return o===ln?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ou)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===au)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lu||i===cu||i===Pa||i===uu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===lu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var sw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ni({vertexShader:sw,fragmentShader:rw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new xa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sd=class extends us{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",h=1,c=null,p=null,f=null,d=null,g=null,_=null,m=typeof XRWebGLBinding<"u",v=new id,x={},T=e.getContextAttributes(),z=null,P=null,D=[],N=[],L=new Xe,S=null,R=null,F=new ti;F.viewport=new En;let G=new ti;G.viewport=new En;let et=[F,G],it=new wc,j=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let nt=D[ot];return nt===void 0&&(nt=new uo,D[ot]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(ot){let nt=D[ot];return nt===void 0&&(nt=new uo,D[ot]=nt),nt.getGripSpace()},this.getHand=function(ot){let nt=D[ot];return nt===void 0&&(nt=new uo,D[ot]=nt),nt.getHandSpace()};function xt(ot){let nt=N.indexOf(ot.inputSource);if(nt===-1)return;let pt=D[nt];pt!==void 0&&(pt.update(ot.inputSource,ot.frame,c||o),pt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function Z(){s.removeEventListener("select",xt),s.removeEventListener("selectstart",xt),s.removeEventListener("selectend",xt),s.removeEventListener("squeeze",xt),s.removeEventListener("squeezestart",xt),s.removeEventListener("squeezeend",xt),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ft);for(let ot=0;ot<D.length;ot++){let nt=N[ot];nt!==null&&(N[ot]=null,D[ot].disconnect(nt))}j=null,ct=null,v.reset();for(let ot in x)delete x[ot];if(t.setRenderTarget(z),g=null,d=null,f=null,s=null,P=null,ce.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(L.width,L.height,!1),R!==null){let ot=R.camera;ot.fov=R.fov,ot.zoom=R.zoom,ot.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(z=t.getRenderTarget(),s.addEventListener("select",xt),s.addEventListener("selectstart",xt),s.addEventListener("selectend",xt),s.addEventListener("squeeze",xt),s.addEventListener("squeezestart",xt),s.addEventListener("squeezeend",xt),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ft),T.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(L),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,St=null,dt=null;T.depth&&(dt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=T.stencil?sr:cs,St=T.stencil?xo:$i);let Kt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),P=new xi(d.textureWidth,d.textureHeight,{format:Di,type:Ai,depthTexture:new Js(d.textureWidth,d.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let pt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),P=new xi(g.framebufferWidth,g.framebufferHeight,{format:Di,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ft(ot){for(let nt=0;nt<ot.removed.length;nt++){let pt=ot.removed[nt],St=N.indexOf(pt);St>=0&&(N[St]=null,D[St].disconnect(pt))}for(let nt=0;nt<ot.added.length;nt++){let pt=ot.added[nt],St=N.indexOf(pt);if(St===-1){for(let Kt=0;Kt<D.length;Kt++)if(Kt>=N.length){N.push(pt),St=Kt;break}else if(N[Kt]===null){N[Kt]=pt,St=Kt;break}if(St===-1)break}let dt=D[St];dt&&dt.connect(pt)}}let tt=new lt,st=new lt;function mt(ot,nt,pt){tt.setFromMatrixPosition(nt.matrixWorld),st.setFromMatrixPosition(pt.matrixWorld);let St=tt.distanceTo(st),dt=nt.projectionMatrix.elements,Kt=pt.projectionMatrix.elements,he=dt[14]/(dt[10]-1),le=dt[14]/(dt[10]+1),Zt=(dt[9]+1)/dt[5],_t=(dt[9]-1)/dt[5],Ht=(dt[8]-1)/dt[0],se=(Kt[8]+1)/Kt[0],Ae=he*Ht,ke=he*se,Me=St/(-Ht+se),Ee=Me*-Ht;if(nt.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(Ee),ot.translateZ(Me),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert(),dt[10]===-1)ot.projectionMatrix.copy(nt.projectionMatrix),ot.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let K=he+Me,cn=le+Me,Ge=Ae-Ee,B=ke+(St-Ee),w=Zt*le/cn*K,rt=_t*le/cn*K;ot.projectionMatrix.makePerspective(Ge,B,w,rt,K,cn),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}}function Dt(ot,nt){nt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(nt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let nt=ot.near,pt=ot.far;v.texture!==null&&(v.depthNear>0&&(nt=v.depthNear),v.depthFar>0&&(pt=v.depthFar)),it.near=G.near=F.near=nt,it.far=G.far=F.far=pt,(j!==it.near||ct!==it.far)&&(s.updateRenderState({depthNear:it.near,depthFar:it.far}),j=it.near,ct=it.far),it.layers.mask=ot.layers.mask|6,F.layers.mask=it.layers.mask&-5,G.layers.mask=it.layers.mask&-3;let St=ot.parent,dt=it.cameras;Dt(it,St);for(let Kt=0;Kt<dt.length;Kt++)Dt(dt[Kt],St);dt.length===2?mt(it,F,G):it.projectionMatrix.copy(F.projectionMatrix),R===null&&ot.isPerspectiveCamera&&(R={camera:ot,fov:ot.fov,zoom:ot.zoom}),Ot(ot,it,St)};function Ot(ot,nt,pt){pt===null?ot.matrix.copy(nt.matrixWorld):(ot.matrix.copy(pt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(nt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(nt.projectionMatrix),ot.projectionMatrixInverse.copy(nt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=tc*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return it},this.getFoveation=function(){if(!(d===null&&g===null))return h},this.setFoveation=function(ot){h=ot,d!==null&&(d.fixedFoveation=ot),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ot)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(it)},this.getCameraTexture=function(ot){return x[ot]};let pe=null;function Wt(ot,nt){if(p=nt.getViewerPose(c||o),_=nt,p!==null){let pt=p.views;g!==null&&(t.setRenderTargetFramebuffer(P,g.framebuffer),t.setRenderTarget(P));let St=!1;pt.length!==it.cameras.length&&(it.cameras.length=0,St=!0);for(let le=0;le<pt.length;le++){let Zt=pt[le],_t=null;if(g!==null)_t=g.getViewport(Zt);else{let se=f.getViewSubImage(d,Zt);_t=se.viewport,le===0&&(t.setRenderTargetTextures(P,se.colorTexture,se.depthStencilTexture),t.setRenderTarget(P))}let Ht=et[le];Ht===void 0&&(Ht=new ti,Ht.layers.enable(le),Ht.viewport=new En,et[le]=Ht),Ht.matrix.fromArray(Zt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Zt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(_t.x,_t.y,_t.width,_t.height),le===0&&(it.matrix.copy(Ht.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale)),St===!0&&it.cameras.push(Ht)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=i.getBinding();let le=f.getDepthInformation(pt[0]);le&&le.isValid&&le.texture&&v.init(le,s.renderState)}if(dt&&dt.includes("camera-access")&&m){t.state.unbindTexture(),f=i.getBinding();for(let le=0;le<pt.length;le++){let Zt=pt[le].camera;if(Zt){let _t=x[Zt];_t||(_t=new ga,x[Zt]=_t);let Ht=f.getCameraImage(Zt);_t.sourceTexture=Ht}}}}for(let pt=0;pt<D.length;pt++){let St=N[pt],dt=D[pt];St!==null&&dt!==void 0&&dt.update(St,nt,c||o)}pe&&pe(ot,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),_=null}let ce=new Sg;ce.setAnimationLoop(Wt),this.setAnimationLoop=function(ot){pe=ot},this.dispose=function(){}}},ow=new Mn,Cg=new Be;Cg.set(-1,0,0,0,1,0,0,0,1);function aw(n,t){function e(v,x){v.matrixAutoUpdate===!0&&v.updateMatrix(),x.value.copy(v.matrix)}function i(v,x){x.color.getRGB(v.fogColor.value,Uf(n)),x.isFog?(v.fogNear.value=x.near,v.fogFar.value=x.far):x.isFogExp2&&(v.fogDensity.value=x.density)}function s(v,x,T,z,P){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(v,x):x.isMeshLambertMaterial?(r(v,x),x.envMap&&(v.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(v,x),f(v,x)):x.isMeshPhongMaterial?(r(v,x),p(v,x),x.envMap&&(v.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(v,x),d(v,x),x.isMeshPhysicalMaterial&&g(v,x,P)):x.isMeshMatcapMaterial?(r(v,x),_(v,x)):x.isMeshDepthMaterial?r(v,x):x.isMeshDistanceMaterial?(r(v,x),m(v,x)):x.isMeshNormalMaterial?r(v,x):x.isLineBasicMaterial?(o(v,x),x.isLineDashedMaterial&&a(v,x)):x.isPointsMaterial?h(v,x,T,z):x.isSpriteMaterial?c(v,x):x.isShadowMaterial?(v.color.value.copy(x.color),v.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(v,x){v.opacity.value=x.opacity,x.color&&v.diffuse.value.copy(x.color),x.emissive&&v.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(v.map.value=x.map,e(x.map,v.mapTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,e(x.alphaMap,v.alphaMapTransform)),x.bumpMap&&(v.bumpMap.value=x.bumpMap,e(x.bumpMap,v.bumpMapTransform),v.bumpScale.value=x.bumpScale,x.side===li&&(v.bumpScale.value*=-1)),x.normalMap&&(v.normalMap.value=x.normalMap,e(x.normalMap,v.normalMapTransform),v.normalScale.value.copy(x.normalScale),x.side===li&&v.normalScale.value.negate()),x.displacementMap&&(v.displacementMap.value=x.displacementMap,e(x.displacementMap,v.displacementMapTransform),v.displacementScale.value=x.displacementScale,v.displacementBias.value=x.displacementBias),x.emissiveMap&&(v.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,v.emissiveMapTransform)),x.specularMap&&(v.specularMap.value=x.specularMap,e(x.specularMap,v.specularMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest);let T=t.get(x),z=T.envMap,P=T.envMapRotation;z&&(v.envMap.value=z,v.envMapRotation.value.setFromMatrix4(ow.makeRotationFromEuler(P)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Cg),v.reflectivity.value=x.reflectivity,v.ior.value=x.ior,v.refractionRatio.value=x.refractionRatio),x.lightMap&&(v.lightMap.value=x.lightMap,v.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,v.lightMapTransform)),x.aoMap&&(v.aoMap.value=x.aoMap,v.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,v.aoMapTransform))}function o(v,x){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,x.map&&(v.map.value=x.map,e(x.map,v.mapTransform))}function a(v,x){v.dashSize.value=x.dashSize,v.totalSize.value=x.dashSize+x.gapSize,v.scale.value=x.scale}function h(v,x,T,z){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.size.value=x.size*T,v.scale.value=z*.5,x.map&&(v.map.value=x.map,e(x.map,v.uvTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,e(x.alphaMap,v.alphaMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest)}function c(v,x){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.rotation.value=x.rotation,x.map&&(v.map.value=x.map,e(x.map,v.mapTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,e(x.alphaMap,v.alphaMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest)}function p(v,x){v.specular.value.copy(x.specular),v.shininess.value=Math.max(x.shininess,1e-4)}function f(v,x){x.gradientMap&&(v.gradientMap.value=x.gradientMap)}function d(v,x){v.metalness.value=x.metalness,x.metalnessMap&&(v.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,v.metalnessMapTransform)),v.roughness.value=x.roughness,x.roughnessMap&&(v.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,v.roughnessMapTransform)),x.envMap&&(v.envMapIntensity.value=x.envMapIntensity)}function g(v,x,T){v.ior.value=x.ior,x.sheen>0&&(v.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),v.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(v.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,v.sheenColorMapTransform)),x.sheenRoughnessMap&&(v.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,v.sheenRoughnessMapTransform))),x.clearcoat>0&&(v.clearcoat.value=x.clearcoat,v.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(v.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,v.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(v.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===li&&v.clearcoatNormalScale.value.negate())),x.dispersion>0&&(v.dispersion.value=x.dispersion),x.retroreflectivity>0&&(v.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(v.iridescence.value=x.iridescence,v.iridescenceIOR.value=x.iridescenceIOR,v.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(v.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,v.iridescenceMapTransform)),x.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),x.transmission>0&&(v.transmission.value=x.transmission,v.transmissionSamplerMap.value=T.texture,v.transmissionSamplerSize.value.set(T.width,T.height),x.transmissionMap&&(v.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,v.transmissionMapTransform)),v.thickness.value=x.thickness,x.thicknessMap&&(v.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=x.attenuationDistance,v.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(v.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(v.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=x.specularIntensity,v.specularColor.value.copy(x.specularColor),x.specularColorMap&&(v.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,v.specularColorMapTransform)),x.specularIntensityMap&&(v.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,x){x.matcap&&(v.matcap.value=x.matcap)}function m(v,x){let T=t.get(x).light;v.referencePosition.value.setFromMatrixPosition(T.matrixWorld),v.nearDistance.value=T.shadow.camera.near,v.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lw(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(P,D){let N=D.program;i.uniformBlockBinding(P,N)}function c(P,D){let N=s[P.id];N===void 0&&(v(P),N=p(P),s[P.id]=N,P.addEventListener("dispose",T));let L=D.program;i.updateUBOMapping(P,L);let S=t.render.frame;r[P.id]!==S&&(d(P),r[P.id]=S)}function p(P){let D=f();P.__bindingPointIndex=D;let N=n.createBuffer(),L=P.__size,S=P.usage;return n.bindBuffer(n.UNIFORM_BUFFER,N),n.bufferData(n.UNIFORM_BUFFER,L,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,D,N),N}function f(){for(let P=0;P<a;P++)if(o.indexOf(P)===-1)return o.push(P),P;return Ue("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(P){let D=s[P.id],N=P.uniforms,L=P.__cache;n.bindBuffer(n.UNIFORM_BUFFER,D);for(let S=0,R=N.length;S<R;S++){let F=N[S];if(Array.isArray(F))for(let G=0,et=F.length;G<et;G++)g(F[G],S,G,L);else g(F,S,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(P,D,N,L){if(m(P,D,N,L)===!0){let S=P.__offset,R=P.value;if(Array.isArray(R)){let F=0;for(let G=0;G<R.length;G++){let et=R[G],it=x(et);_(et,P.__data,F),typeof et!="number"&&typeof et!="boolean"&&!et.isMatrix3&&!ArrayBuffer.isView(et)&&(F+=it.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(R,P.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,P.__data)}}function _(P,D,N){typeof P=="number"||typeof P=="boolean"?D[0]=P:P.isMatrix3?(D[0]=P.elements[0],D[1]=P.elements[1],D[2]=P.elements[2],D[3]=0,D[4]=P.elements[3],D[5]=P.elements[4],D[6]=P.elements[5],D[7]=0,D[8]=P.elements[6],D[9]=P.elements[7],D[10]=P.elements[8],D[11]=0):ArrayBuffer.isView(P)?D.set(new P.constructor(P.buffer,P.byteOffset,D.length)):P.toArray(D,N)}function m(P,D,N,L){let S=P.value,R=D+"_"+N;if(L[R]===void 0)return typeof S=="number"||typeof S=="boolean"?L[R]=S:ArrayBuffer.isView(S)?L[R]=S.slice():L[R]=S.clone(),!0;{let F=L[R];if(typeof S=="number"||typeof S=="boolean"){if(F!==S)return L[R]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(F.equals(S)===!1)return F.copy(S),!0}}return!1}function v(P){let D=P.uniforms,N=0,L=16;for(let R=0,F=D.length;R<F;R++){let G=Array.isArray(D[R])?D[R]:[D[R]];for(let et=0,it=G.length;et<it;et++){let j=G[et],ct=Array.isArray(j.value)?j.value:[j.value];for(let xt=0,Z=ct.length;xt<Z;xt++){let ft=ct[xt],tt=x(ft),st=N%L,mt=st%tt.boundary,Dt=st+mt;N+=mt,Dt!==0&&L-Dt<tt.storage&&(N+=L-Dt),j.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=N,N+=tt.storage}}}let S=N%L;return S>0&&(N+=L-S),P.__size=N,P.__cache={},this}function x(P){let D={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(D.boundary=4,D.storage=4):P.isVector2?(D.boundary=8,D.storage=8):P.isVector3||P.isColor?(D.boundary=16,D.storage=12):P.isVector4?(D.boundary=16,D.storage=16):P.isMatrix3?(D.boundary=48,D.storage=48):P.isMatrix4?(D.boundary=64,D.storage=64):P.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(D.boundary=16,D.storage=P.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",P),D}function T(P){let D=P.target;D.removeEventListener("dispose",T);let N=o.indexOf(D.__bindingPointIndex);o.splice(N,1),n.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function z(){for(let P in s)n.deleteBuffer(s[P]);o=[],s={},r={}}return{bind:h,update:c,dispose:z}}var cw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;function uw(){return ps===null&&(ps=new rc(cw,16,16,rr,ji),ps.name="DFG_LUT",ps.minFilter=Fn,ps.magFilter=Fn,ps.wrapS=ls,ps.wrapT=ls,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var yu=class{constructor(t={}){let{canvas:e=$0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:g=Ai}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;let m=g,v=new Set([Nc,Dc,Lc]),x=new Set([Ai,$i,yo,xo,Ic,Pc]),T=new Uint32Array(4),z=new Int32Array(4),P=new lt,D=null,N=null,L=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,G=!1,et=null,it=null,j=null,ct=null;this._outputColorSpace=bn;let xt=0,Z=0,ft=null,tt=-1,st=null,mt=new En,Dt=new En,Ot=null,pe=new De(0),Wt=0,ce=e.width,ot=e.height,nt=1,pt=null,St=null,dt=new En(0,0,ce,ot),Kt=new En(0,0,ce,ot),he=!1,le=new da,Zt=!1,_t=!1,Ht=new Mn,se=new lt,Ae=new En,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ee(){return ft===null?nt:1}let K=i;function cn(b,k){return e.getContext(b,k)}let Ge,B,w,rt,ht,bt,Vt,$t,Et,Ct,Qt,ue,qt,te,ye,be,Oe,Q,Jt,Mt,kt,re,Nt;try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",He,!1),e.addEventListener("webglcontextrestored",We,!1),e.addEventListener("webglcontextcreationerror",Nn,!1),K===null){let k="webgl2";if(K=cn(k,b),K===null)throw cn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(b){throw e.removeEventListener("webglcontextlost",He,!1),e.removeEventListener("webglcontextrestored",We,!1),e.removeEventListener("webglcontextcreationerror",Nn,!1),Ue("WebGLRenderer: "+b.message),b}function _e(){Ge=new yM(K),Ge.init(),kt=new iw(K,Ge),B=new aM(K,Ge,t,kt),w=new ew(K,Ge),B.reversedDepthBuffer&&d&&w.buffers.depth.setReversed(!0),it=K.createFramebuffer(),j=K.createFramebuffer(),ct=K.createFramebuffer(),rt=new vM(K),ht=new VS,bt=new nw(K,Ge,w,ht,B,kt,rt),Vt=new gM(F),$t=new Mv(K),re=new rM(K,$t),Et=new xM(K,$t,rt,re),Ct=new MM(K,Et,$t,re,rt),Q=new bM(K,B,bt),ye=new lM(ht),Qt=new BS(F,Vt,Ge,B,re,ye),ue=new aw(F,ht),qt=new GS,te=new jS(Ge),Oe=new sM(F,Vt,w,Ct,_,h),be=new tw(F,Ct,B),Nt=new lw(K,rt,B,w),Jt=new oM(K,Ge,rt),Mt=new _M(K,Ge,rt),rt.programs=Qt.programs,F.capabilities=B,F.extensions=Ge,F.properties=ht,F.renderLists=qt,F.shadowMap=be,F.state=w,F.info=rt}m!==Ai&&(R=new wM(m,e.width,e.height,a,s,r));let oe=new sd(F,K);this.xr=oe,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let b=Ge.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ge.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(b){b!==void 0&&(nt=b,this.setSize(ce,ot,!1))},this.getSize=function(b){return b.set(ce,ot)},this.setSize=function(b,k,X=!0){if(oe.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=b,ot=k,e.width=Math.floor(b*nt),e.height=Math.floor(k*nt),X===!0&&(e.style.width=b+"px",e.style.height=k+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(ce*nt,ot*nt).floor()},this.setDrawingBufferSize=function(b,k,X){ce=b,ot=k,nt=X,e.width=Math.floor(b*X),e.height=Math.floor(k*X),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(m===Ai){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(mt)},this.getViewport=function(b){return b.copy(dt)},this.setViewport=function(b,k,X,q){b.isVector4?dt.set(b.x,b.y,b.z,b.w):dt.set(b,k,X,q),w.viewport(mt.copy(dt).multiplyScalar(nt).round())},this.getScissor=function(b){return b.copy(Kt)},this.setScissor=function(b,k,X,q){b.isVector4?Kt.set(b.x,b.y,b.z,b.w):Kt.set(b,k,X,q),w.scissor(Dt.copy(Kt).multiplyScalar(nt).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(b){w.setScissorTest(he=b)},this.setOpaqueSort=function(b){pt=b},this.setTransparentSort=function(b){St=b},this.getClearColor=function(b){return b.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,X=!0){let q=0;if(b){let V=!1;if(ft!==null){let It=ft.texture.format;V=v.has(It)}if(V){let It=ft.texture.type,at=x.has(It),Lt=Oe.getClearColor(),wt=Oe.getClearAlpha(),At=Lt.r,Yt=Lt.g,xe=Lt.b;at?(T[0]=At,T[1]=Yt,T[2]=xe,T[3]=wt,K.clearBufferuiv(K.COLOR,0,T)):(z[0]=At,z[1]=Yt,z[2]=xe,z[3]=wt,K.clearBufferiv(K.COLOR,0,z))}else q|=K.COLOR_BUFFER_BIT}k&&(q|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(q|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&K.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),et=b},this.dispose=function(){e.removeEventListener("webglcontextlost",He,!1),e.removeEventListener("webglcontextrestored",We,!1),e.removeEventListener("webglcontextcreationerror",Nn,!1),Oe.dispose(),qt.dispose(),te.dispose(),ht.dispose(),Vt.dispose(),Ct.dispose(),re.dispose(),Nt.dispose(),Qt.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Nr),oe.removeEventListener("sessionend",di),pi.stop()};function He(b){b.preventDefault(),oa("WebGLRenderer: Context Lost."),G=!0}function We(){oa("WebGLRenderer: Context Restored."),G=!1;let b=rt.autoReset,k=be.enabled,X=be.autoUpdate,q=be.needsUpdate,V=be.type;_e(),rt.autoReset=b,be.enabled=k,be.autoUpdate=X,be.needsUpdate=q,be.type=V}function Nn(b){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function On(b){let k=b.target;k.removeEventListener("dispose",On),dr(k)}function dr(b){jn(b),ht.remove(b)}function jn(b){let k=ht.get(b).programs;k!==void 0&&(k.forEach(function(X){Qt.releaseProgram(X)}),b.isShaderMaterial&&Qt.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,X,q,V,It){k===null&&(k=ke);let at=V.isMesh&&V.matrixWorld.determinantAffine()<0,Lt=H(b,k,X,q,V);w.setMaterial(q,at);let wt=X.index,At=1;if(q.wireframe===!0){if(wt=Et.getWireframeAttribute(X),wt===void 0)return;At=2}let Yt=X.drawRange,xe=X.attributes.position,Pt=Yt.start*At,Gt=(Yt.start+Yt.count)*At;It!==null&&(Pt=Math.max(Pt,It.start*At),Gt=Math.min(Gt,(It.start+It.count)*At)),wt!==null?(Pt=Math.max(Pt,0),Gt=Math.min(Gt,wt.count)):xe!=null&&(Pt=Math.max(Pt,0),Gt=Math.min(Gt,xe.count));let Pe=Gt-Pt;if(Pe<0||Pe===1/0)return;re.setup(V,q,Lt,X,wt);let fe,Se=Jt;if(wt!==null&&(fe=$t.get(wt),Se=Mt,Se.setIndex(fe)),V.isMesh)q.wireframe===!0?(w.setLineWidth(q.wireframeLinewidth*Ee()),Se.setMode(K.LINES)):Se.setMode(K.TRIANGLES);else if(V.isLine){let un=q.linewidth;un===void 0&&(un=1),w.setLineWidth(un*Ee()),V.isLineSegments?Se.setMode(K.LINES):V.isLineLoop?Se.setMode(K.LINE_LOOP):Se.setMode(K.LINE_STRIP)}else V.isPoints?Se.setMode(K.POINTS):V.isSprite&&Se.setMode(K.TRIANGLES);if(V.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))Se.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let un=V._multiDrawStarts,Bt=V._multiDrawCounts,yn=V._multiDrawCount,Re=wt?$t.get(wt).bytesPerElement:1,an=ht.get(q).currentProgram.getUniforms();for(let ne=0;ne<yn;ne++)an.setValue(K,"_gl_DrawID",ne),Se.render(un[ne]/Re,Bt[ne])}else if(V.isInstancedMesh)Se.renderInstances(Pt,Pe,V.count);else if(X.isInstancedBufferGeometry){let un=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Bt=Math.min(X.instanceCount,un);Se.renderInstances(Pt,Pe,Bt)}else Se.render(Pt,Pe)};function Ti(b,k,X,q){et!==null&&b.isNodeMaterial&&et.setObject(q,b),Zt===!0&&ye.setState(b,X,!1),b.transparent===!0&&b.side===Li&&b.forceSinglePass===!1?(b.side=li,b.needsUpdate=!0,vs(b,k,q),b.side=er,b.needsUpdate=!0,vs(b,k,q),b.side=Li):vs(b,k,q)}this.compile=function(b,k,X=null){X===null&&(X=b),et!==null&&et.renderStart(b,k,X),N=te.get(X),N.init(k),S.push(N),X.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(N.pushLight(V),V.castShadow&&N.pushShadow(V))}),b!==X&&b.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(N.pushLight(V),V.castShadow&&N.pushShadow(V))}),N.setupLights(),et!==null&&et.updateLights(N.state.lightsArray),_t=this.localClippingEnabled,Zt=ye.init(this.clippingPlanes,_t),Zt===!0&&ye.setGlobalState(this.clippingPlanes,k),et!==null&&be.render(N.state.shadowsArray,X,k);let q=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let It=V.material;if(It)if(Array.isArray(It))for(let at=0;at<It.length;at++){let Lt=It[at];Ti(Lt,X,k,V),q.add(Lt)}else Ti(It,X,k,V),q.add(It)}),N=S.pop(),et!==null&&et.renderEnd(),q},this.compileAsync=function(b,k,X=null){let q=this.compile(b,k,X);return new Promise(V=>{function It(){if(q.forEach(function(at){let wt=ht.get(at).currentProgram;(wt===void 0||wt.isReady())&&q.delete(at)}),q.size===0){V(b);return}setTimeout(It,10)}Ge.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Us=null;function Dr(b){Us&&Us(b)}function Nr(){pi.stop()}function di(){pi.start()}let pi=new Sg;pi.setAnimationLoop(Dr),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(b){Us=b,oe.setAnimationLoop(b),b===null?pi.stop():pi.start()},oe.addEventListener("sessionstart",Nr),oe.addEventListener("sessionend",di),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;et!==null&&et.renderStart(b,k);let X=oe.enabled===!0&&oe.isPresenting===!0,q=R!==null&&(ft===null||X)&&R.begin(F,ft);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(k),k=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(F,b,k,ft),N=te.get(b,S.length),N.init(k),N.state.textureUnits=bt.getTextureUnits(),S.push(N),Ht.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),le.setFromProjectionMatrix(Ht,Wi,k.reversedDepth),_t=this.localClippingEnabled,Zt=ye.init(this.clippingPlanes,_t),D=qt.get(b,L.length),D.init(),L.push(D),oe.enabled===!0&&oe.isPresenting===!0){let at=F.xr.getDepthSensingMesh();at!==null&&is(at,k,-1/0,F.sortObjects)}is(b,k,0,F.sortObjects),D.finish(),et!==null&&et.updateLights(N.state.lightsArray),F.sortObjects===!0&&D.sort(pt,St),Me=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Me&&Oe.addToRenderList(D,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Zt===!0&&ye.beginShadows();let V=N.state.shadowsArray;if(be.render(V,b,k),Zt===!0&&ye.endShadows(),(q&&R.hasRenderPass())===!1){let at=D.opaque,Lt=D.transmissive;if(N.setupLights(),k.isArrayCamera){let wt=k.cameras;if(Lt.length>0)for(let At=0,Yt=wt.length;At<Yt;At++){let xe=wt[At];ki(at,Lt,b,xe)}Me&&Oe.render(b);for(let At=0,Yt=wt.length;At<Yt;At++){let xe=wt[At];Zn(D,b,xe,xe.viewport)}}else Lt.length>0&&ki(at,Lt,b,k),Me&&Oe.render(b),Zn(D,b,k)}ft!==null&&Z===0&&(bt.updateMultisampleRenderTarget(ft),bt.updateRenderTargetMipmap(ft)),q&&R.end(F),b.isScene===!0&&b.onAfterRender(F,b,k),re.resetDefaultState(),tt=-1,st=null,S.pop(),S.length>0?(N=S[S.length-1],bt.setTextureUnits(N.state.textureUnits),Zt===!0&&ye.setGlobalState(F.clippingPlanes,N.state.camera)):N=null,L.pop(),L.length>0?D=L[L.length-1]:D=null,et!==null&&et.renderEnd()};function is(b,k,X,q){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLightProbeGrid)N.pushLightProbeGrid(b);else if(b.isLight)N.pushLight(b),b.castShadow&&N.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||b.intersectsFrustum(le)){q&&Ae.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ht);let at=Ct.update(b),Lt=b.material;Lt.visible&&D.push(b,at,Lt,X,Ae.z,null,k)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||b.intersectsFrustum(le))){let at=Ct.update(b),Lt=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ae.copy(b.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),Ae.copy(at.boundingSphere.center)),Ae.applyMatrix4(b.matrixWorld).applyMatrix4(Ht)),Array.isArray(Lt)){let wt=at.groups;for(let At=0,Yt=wt.length;At<Yt;At++){let xe=wt[At],Pt=Lt[xe.materialIndex];Pt&&Pt.visible&&D.push(b,at,Pt,X,Ae.z,xe,k)}}else Lt.visible&&D.push(b,at,Lt,X,Ae.z,null,k)}}let It=b.children;for(let at=0,Lt=It.length;at<Lt;at++)is(It[at],k,X,q)}function Zn(b,k,X,q){let{opaque:V,transmissive:It,transparent:at}=b;N.setupLightsView(X),Zt===!0&&ye.setGlobalState(F.clippingPlanes,X),q&&w.viewport(mt.copy(q)),V.length>0&&Rt(V,k,X),It.length>0&&Rt(It,k,X),at.length>0&&Rt(at,k,X),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function ki(b,k,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[q.id]===void 0){let Pt=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[q.id]=new xi(1,1,{generateMipmaps:!0,type:Pt?ji:Ai,minFilter:ir,samples:Math.max(4,B.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let It=N.state.transmissionRenderTarget[q.id],at=q.viewport||mt;It.setSize(at.z*F.transmissionResolutionScale,at.w*F.transmissionResolutionScale);let Lt=F.getRenderTarget(),wt=F.getActiveCubeFace(),At=F.getActiveMipmapLevel();F.setRenderTarget(It),F.getClearColor(pe),Wt=F.getClearAlpha(),Wt<1&&F.setClearColor(16777215,.5),F.clear(),Me&&Oe.render(X);let Yt=F.toneMapping;F.toneMapping=qi;let xe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),N.setupLightsView(q),Zt===!0&&ye.setGlobalState(F.clippingPlanes,q),Rt(b,X,q),bt.updateMultisampleRenderTarget(It),bt.updateRenderTargetMipmap(It),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Gt=0,Pe=k.length;Gt<Pe;Gt++){let fe=k[Gt],{object:Se,geometry:un,material:Bt,group:yn}=fe;if(Bt.side===Li&&Se.layers.test(q.layers)){let Re=Bt.side;Bt.side=li,Bt.needsUpdate=!0,Tt(Se,X,q,un,Bt,yn),Bt.side=Re,Bt.needsUpdate=!0,Pt=!0}}Pt===!0&&(bt.updateMultisampleRenderTarget(It),bt.updateRenderTargetMipmap(It))}F.setRenderTarget(Lt,wt,At),F.setClearColor(pe,Wt),xe!==void 0&&(q.viewport=xe),F.toneMapping=Yt}function Rt(b,k,X){let q=k.isScene===!0?k.overrideMaterial:null;for(let V=0,It=b.length;V<It;V++){let at=b[V],{object:Lt,geometry:wt,group:At}=at,Yt=at.material;Yt.allowOverride===!0&&q!==null&&(Yt=q),Lt.layers.test(X.layers)&&Tt(Lt,k,X,wt,Yt,At)}}function Tt(b,k,X,q,V,It){et!==null&&V.isNodeMaterial&&et.setObject(b,V),b.onBeforeRender(F,k,X,q,V,It),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(F,k,X,q,b,It),V.transparent===!0&&V.side===Li&&V.forceSinglePass===!1?(V.side=li,V.needsUpdate=!0,F.renderBufferDirect(X,k,q,V,b,It),V.side=er,V.needsUpdate=!0,F.renderBufferDirect(X,k,q,V,b,It),V.side=Li):F.renderBufferDirect(X,k,q,V,b,It),b.onAfterRender(F,k,X,q,V,It)}function vs(b,k,X){k.isScene!==!0&&(k=ke);let q=ht.get(b),V=N.state.lights,It=N.state.shadowsArray,at=V.state.version,Lt=Qt.getParameters(b,V.state,It,k,X,N.state.lightProbeGridArray),wt=Qt.getProgramCacheKey(Lt),At=q.programs;q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let Yt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;q.envMap=Vt.get(b.envMap||q.environment,Yt),q.envMapRotation=q.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,At===void 0&&(b.addEventListener("dispose",On),At=new Map,q.programs=At);let xe=At.get(wt);if(xe!==void 0){if(q.currentProgram===xe&&q.lightsStateVersion===at)return Fi(b,Lt),xe}else Lt.uniforms=Qt.getUniforms(b),et!==null&&b.isNodeMaterial&&et.build(b,X,Lt),b.onBeforeCompile(Lt,F),xe=Qt.acquireProgram(Lt,wt),At.set(wt,xe),q.uniforms=Lt.uniforms;let Pt=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Pt.clippingPlanes=ye.uniform),Fi(b,Lt),q.needsLights=$(b),q.lightsStateVersion=at,q.needsLights&&(Pt.ambientLightColor.value=V.state.ambient,Pt.lightProbe.value=V.state.probe,Pt.sunLights.value=V.state.sun,Pt.sunLightShadows.value=V.state.sunShadow,Pt.directionalLights.value=V.state.directional,Pt.directionalLightShadows.value=V.state.directionalShadow,Pt.spotLights.value=V.state.spot,Pt.spotLightShadows.value=V.state.spotShadow,Pt.rectAreaLights.value=V.state.rectArea,Pt.ltc_1.value=V.state.rectAreaLTC1,Pt.ltc_2.value=V.state.rectAreaLTC2,Pt.pointLights.value=V.state.point,Pt.pointLightShadows.value=V.state.pointShadow,Pt.hemisphereLights.value=V.state.hemi,Pt.sunShadowMatrix.value=V.state.sunShadowMatrix,Pt.sunShadowCascade.value=V.state.sunShadowCascade,Pt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pt.spotLightMatrix.value=V.state.spotLightMatrix,Pt.spotLightMap.value=V.state.spotLightMap,Pt.pointShadowMatrix.value=V.state.pointShadowMatrix),q.lightProbeGrid=N.state.lightProbeGridArray.length>0,q.currentProgram=xe,q.uniformsList=null,xe}function Ie(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=bo.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Fi(b,k){let X=ht.get(b);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function E(b,k){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;P.setFromMatrixPosition(k.matrixWorld);for(let X=0,q=b.length;X<q;X++){let V=b[X];if(V.texture!==null&&V.boundingBox.containsPoint(P))return V}return null}function H(b,k,X,q,V){k.isScene!==!0&&(k=ke),bt.resetTextureUnits();let It=k.fog,at=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Lt=ft===null?F.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Je.workingColorSpace,wt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,At=Vt.get(q.envMap||at,wt),Yt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,xe=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pt=!!X.morphAttributes.position,Gt=!!X.morphAttributes.normal,Pe=!!X.morphAttributes.color,fe=qi;q.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(fe=F.toneMapping);let Se=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,un=Se!==void 0?Se.length:0,Bt=ht.get(q),yn=N.state.lights;if(Zt===!0&&(_t===!0||b!==st)){let de=b===st&&q.id===tt;ye.setState(q,b,de)}let Re=!1;q.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==yn.state.version||Bt.outputColorSpace!==Lt||V.isBatchedMesh&&Bt.batching===!1||!V.isBatchedMesh&&Bt.batching===!0||V.isBatchedMesh&&Bt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Bt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Bt.instancing===!1||!V.isInstancedMesh&&Bt.instancing===!0||V.isSkinnedMesh&&Bt.skinning===!1||!V.isSkinnedMesh&&Bt.skinning===!0||V.isInstancedMesh&&Bt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Bt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Bt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Bt.instancingMorph===!1&&V.morphTexture!==null||Bt.envMap!==At||q.fog===!0&&Bt.fog!==It||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ye.numPlanes||Bt.numIntersection!==ye.numIntersection)||Bt.vertexAlphas!==Yt||Bt.vertexTangents!==xe||Bt.morphTargets!==Pt||Bt.morphNormals!==Gt||Bt.morphColors!==Pe||Bt.toneMapping!==fe||Bt.morphTargetsCount!==un||!!Bt.lightProbeGrid!=N.state.lightProbeGridArray.length>0)&&(Re=!0):(Re=!0,Bt.__version=q.version);let an=Bt.currentProgram;Re===!0&&(an=vs(q,k,V),et&&q.isNodeMaterial&&et.onUpdateProgram(q,an,Bt));let ne=!1,Ke=!1,Un=!1,Ze=an.getUniforms(),hn=Bt.uniforms;if(w.useProgram(an.program)&&(ne=!0,Ke=!0,Un=!0),q.id!==tt&&(tt=q.id,Ke=!0),Bt.needsLights){let de=E(N.state.lightProbeGridArray,V);Bt.lightProbeGrid!==de&&(Bt.lightProbeGrid=de,Ke=!0)}if(ne||st!==b){w.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ze.setValue(K,"projectionMatrix",b.projectionMatrix),Ze.setValue(K,"viewMatrix",b.matrixWorldInverse);let vi=Ze.map.cameraPosition;vi!==void 0&&vi.setValue(K,se.setFromMatrixPosition(b.matrixWorld)),B.logarithmicDepthBuffer&&Ze.setValue(K,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ze.setValue(K,"isOrthographic",b.isOrthographicCamera===!0),st!==b&&(st=b,Ke=!0,Un=!0)}if(Bt.needsLights&&(yn.state.sunShadowMap.length>0&&Ze.setValue(K,"sunShadowMap",yn.state.sunShadowMap,bt),yn.state.directionalShadowMap.length>0&&Ze.setValue(K,"directionalShadowMap",yn.state.directionalShadowMap,bt),yn.state.spotShadowMap.length>0&&Ze.setValue(K,"spotShadowMap",yn.state.spotShadowMap,bt),yn.state.pointShadowMap.length>0&&Ze.setValue(K,"pointShadowMap",yn.state.pointShadowMap,bt)),V.isSkinnedMesh){Ze.setOptional(K,V,"bindMatrix"),Ze.setOptional(K,V,"bindMatrixInverse");let de=V.skeleton;de&&(de.boneTexture===null&&de.computeBoneTexture(),Ze.setValue(K,"boneTexture",de.boneTexture,bt))}V.isBatchedMesh&&(Ze.setOptional(K,V,"batchingTexture"),Ze.setValue(K,"batchingTexture",V._matricesTexture,bt),Ze.setOptional(K,V,"batchingIdTexture"),Ze.setValue(K,"batchingIdTexture",V._indirectTexture,bt),Ze.setOptional(K,V,"batchingColorTexture"),V._colorsTexture!==null&&Ze.setValue(K,"batchingColorTexture",V._colorsTexture,bt));let Cn=X.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&Q.update(V,X,an),(Ke||Bt.receiveShadow!==V.receiveShadow)&&(Bt.receiveShadow=V.receiveShadow,Ze.setValue(K,"receiveShadow",V.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(hn.envMapIntensity.value=k.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=uw()),Ke){if(Ze.setValue(K,"toneMappingExposure",F.toneMappingExposure),Bt.needsLights&&U(hn,Un),It&&q.fog===!0&&ue.refreshFogUniforms(hn,It),ue.refreshMaterialUniforms(hn,q,nt,ot,N.state.transmissionRenderTarget[b.id]),Bt.needsLights&&Bt.lightProbeGrid){let de=Bt.lightProbeGrid;hn.probesSH.value=de.texture,hn.probesMin.value.copy(de.boundingBox.min),hn.probesMax.value.copy(de.boundingBox.max),hn.probesResolution.value.copy(de.resolution)}bo.upload(K,Ie(Bt),hn,bt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(bo.upload(K,Ie(Bt),hn,bt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ze.setValue(K,"center",V.center),Ze.setValue(K,"modelViewMatrix",V.modelViewMatrix),Ze.setValue(K,"normalMatrix",V.normalMatrix),Ze.setValue(K,"modelMatrix",V.matrixWorld),q.uniformsGroups!==void 0){let de=q.uniformsGroups;for(let vi=0,Oi=de.length;vi<Oi;vi++){let ks=de[vi];Nt.update(ks,an),Nt.bind(ks,an)}}return an}function U(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function $(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return xt},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(b,k,X){let q=ht.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ht.get(b.texture).__webglTexture=k,ht.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let X=ht.get(b);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,X=0){ft=b,xt=k,Z=X;let q=null,V=!1,It=!1;if(b){let Lt=ht.get(b);if(Lt.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(K.FRAMEBUFFER,Lt.__webglFramebuffer),mt.copy(b.viewport),Dt.copy(b.scissor),Ot=b.scissorTest,w.viewport(mt),w.scissor(Dt),w.setScissorTest(Ot),tt=-1;return}else if(Lt.__webglFramebuffer===void 0)bt.setupRenderTarget(b);else if(Lt.__hasExternalTextures)bt.rebindTextures(b,ht.get(b.texture).__webglTexture,ht.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Yt=b.depthTexture;if(Lt.__boundDepthTexture!==Yt){if(Yt!==null&&ht.has(Yt)&&(b.width!==Yt.image.width||b.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(b)}}let wt=b.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(It=!0);let At=ht.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(At[k])?q=At[k][X]:q=At[k],V=!0):b.samples>0&&bt.useMultisampledRTT(b)===!1?q=ht.get(b).__webglMultisampledFramebuffer:Array.isArray(At)?q=At[X]:q=At,mt.copy(b.viewport),Dt.copy(b.scissor),Ot=b.scissorTest}else mt.copy(dt).multiplyScalar(nt).floor(),Dt.copy(Kt).multiplyScalar(nt).floor(),Ot=he;if(X!==0&&(q=it),w.bindFramebuffer(K.FRAMEBUFFER,q)&&w.drawBuffers(b,q),w.viewport(mt),w.scissor(Dt),w.setScissorTest(Ot),V){let Lt=ht.get(b.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+k,Lt.__webglTexture,X)}else if(It){let Lt=k;for(let wt=0;wt<b.textures.length;wt++){let At=ht.get(b.textures[wt]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+wt,At.__webglTexture,X,Lt)}}else if(b!==null&&X!==0){let Lt=ht.get(b.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Lt.__webglTexture,X)}tt=-1};function O(b){let k=ht.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=B.textureFormatReadable(b.format),k.__typeReadable=B.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,X,q,V,It,at,Lt=0){if(!(b&&b.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=ht.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&at!==void 0&&(wt=wt[at]),wt){w.bindFramebuffer(K.FRAMEBUFFER,wt);try{let At=b.textures[Lt],Yt=At.format,xe=At.type;b.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Lt);let Pt=O(At);if(Pt.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-q&&X>=0&&X<=b.height-V&&K.readPixels(k,X,q,V,kt.convert(Yt),kt.convert(xe),It)}finally{let At=ft!==null?ht.get(ft).__webglFramebuffer:null;w.bindFramebuffer(K.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(b,k,X,q,V,It,at,Lt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=ht.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&at!==void 0&&(wt=wt[at]),wt)if(k>=0&&k<=b.width-q&&X>=0&&X<=b.height-V){w.bindFramebuffer(K.FRAMEBUFFER,wt);let At=b.textures[Lt],Yt=At.format,xe=At.type;b.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Lt);let Pt=O(At);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Gt),K.bufferData(K.PIXEL_PACK_BUFFER,It.byteLength,K.STREAM_READ),K.readPixels(k,X,q,V,kt.convert(Yt),kt.convert(xe),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let Pe=ft!==null?ht.get(ft).__webglFramebuffer:null;w.bindFramebuffer(K.FRAMEBUFFER,Pe);let fe=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await j0(K,fe,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Gt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,It),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Gt),K.deleteSync(fe),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,X=0){let q=Math.pow(2,-X),V=Math.floor(b.image.width*q),It=Math.floor(b.image.height*q),at=k!==null?k.x:0,Lt=k!==null?k.y:0;bt.setTexture2D(b,0),K.copyTexSubImage2D(K.TEXTURE_2D,X,0,0,at,Lt,V,It),w.unbindTexture()},this.copyTextureToTexture=function(b,k,X=null,q=null,V=0,It=0){let at,Lt,wt,At,Yt,xe,Pt,Gt,Pe,fe=b.isCompressedTexture?b.mipmaps[It]:b.image;if(X!==null)at=X.max.x-X.min.x,Lt=X.max.y-X.min.y,wt=X.isBox3?X.max.z-X.min.z:1,At=X.min.x,Yt=X.min.y,xe=X.isBox3?X.min.z:0;else{let hn=Math.pow(2,-V);at=Math.floor(fe.width*hn),Lt=Math.floor(fe.height*hn),b.isDataArrayTexture?wt=fe.depth:b.isData3DTexture?wt=Math.floor(fe.depth*hn):wt=1,At=0,Yt=0,xe=0}q!==null?(Pt=q.x,Gt=q.y,Pe=q.z):(Pt=0,Gt=0,Pe=0);let Se=kt.convert(k.format),un=kt.convert(k.type),Bt;k.isData3DTexture?(bt.setTexture3D(k,0),Bt=K.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(bt.setTexture2DArray(k,0),Bt=K.TEXTURE_2D_ARRAY):(bt.setTexture2D(k,0),Bt=K.TEXTURE_2D),w.activeTexture(K.TEXTURE0),w.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,k.flipY),w.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),w.pixelStorei(K.UNPACK_ALIGNMENT,k.unpackAlignment);let yn=w.getParameter(K.UNPACK_ROW_LENGTH),Re=w.getParameter(K.UNPACK_IMAGE_HEIGHT),an=w.getParameter(K.UNPACK_SKIP_PIXELS),ne=w.getParameter(K.UNPACK_SKIP_ROWS),Ke=w.getParameter(K.UNPACK_SKIP_IMAGES);w.pixelStorei(K.UNPACK_ROW_LENGTH,fe.width),w.pixelStorei(K.UNPACK_IMAGE_HEIGHT,fe.height),w.pixelStorei(K.UNPACK_SKIP_PIXELS,At),w.pixelStorei(K.UNPACK_SKIP_ROWS,Yt),w.pixelStorei(K.UNPACK_SKIP_IMAGES,xe);let Un=b.isDataArrayTexture||b.isData3DTexture,Ze=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let hn=ht.get(b),Cn=ht.get(k),de=ht.get(hn.__renderTarget),vi=ht.get(Cn.__renderTarget);w.bindFramebuffer(K.READ_FRAMEBUFFER,de.__webglFramebuffer),w.bindFramebuffer(K.DRAW_FRAMEBUFFER,vi.__webglFramebuffer);for(let Oi=0;Oi<wt;Oi++)Un&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ht.get(b).__webglTexture,V,xe+Oi),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ht.get(k).__webglTexture,It,Pe+Oi)),K.blitFramebuffer(At,Yt,at,Lt,Pt,Gt,at,Lt,K.DEPTH_BUFFER_BIT,K.NEAREST);w.bindFramebuffer(K.READ_FRAMEBUFFER,null),w.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||ht.has(b)){let hn=ht.get(b),Cn=ht.get(k);w.bindFramebuffer(K.READ_FRAMEBUFFER,j),w.bindFramebuffer(K.DRAW_FRAMEBUFFER,ct);for(let de=0;de<wt;de++)Un?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,hn.__webglTexture,V,xe+de):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,hn.__webglTexture,V),Ze?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Cn.__webglTexture,It,Pe+de):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Cn.__webglTexture,It),V!==0?K.blitFramebuffer(At,Yt,at,Lt,Pt,Gt,at,Lt,K.COLOR_BUFFER_BIT,K.NEAREST):Ze?K.copyTexSubImage3D(Bt,It,Pt,Gt,Pe+de,At,Yt,at,Lt):K.copyTexSubImage2D(Bt,It,Pt,Gt,At,Yt,at,Lt);w.bindFramebuffer(K.READ_FRAMEBUFFER,null),w.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Ze?b.isDataTexture||b.isData3DTexture?K.texSubImage3D(Bt,It,Pt,Gt,Pe,at,Lt,wt,Se,un,fe.data):k.isCompressedArrayTexture?K.compressedTexSubImage3D(Bt,It,Pt,Gt,Pe,at,Lt,wt,Se,fe.data):K.texSubImage3D(Bt,It,Pt,Gt,Pe,at,Lt,wt,Se,un,fe):b.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,It,Pt,Gt,at,Lt,Se,un,fe.data):b.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,It,Pt,Gt,fe.width,fe.height,Se,fe.data):K.texSubImage2D(K.TEXTURE_2D,It,Pt,Gt,at,Lt,Se,un,fe);w.pixelStorei(K.UNPACK_ROW_LENGTH,yn),w.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Re),w.pixelStorei(K.UNPACK_SKIP_PIXELS,an),w.pixelStorei(K.UNPACK_SKIP_ROWS,ne),w.pixelStorei(K.UNPACK_SKIP_IMAGES,Ke),It===0&&k.generateMipmaps&&K.generateMipmap(Bt),w.unbindTexture()},this.initRenderTarget=function(b){ht.get(b).__webglFramebuffer===void 0&&bt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?bt.setTextureCube(b,0):b.isData3DTexture?bt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?bt.setTexture2DArray(b,0):bt.setTexture2D(b,0),w.unbindTexture()},this.resetState=function(){xt=0,Z=0,ft=null,w.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(t),e.unpackColorSpace=Je._getUnpackColorSpace()}};var hw=["top","side","bottom"],fw={slab_bottom:1,slab_top:1,stairs:1},Ig=[[0,.5,0,1,1,.5],[.5,.5,0,1,1,1],[0,.5,.5,1,1,1],[0,.5,0,.5,1,1]];function dw(n){return!n||!n.shape?null:n.shape==="slab_bottom"?[[0,0,0,1,.5,1]]:n.shape==="slab_top"?[[0,.5,0,1,1,1]]:n.shape==="stairs"?[[0,0,0,1,.5,1],Ig[n.facing|0]]:n.shape==="pole"?[[.32,0,.32,.68,1,.68]]:null}function Pg(n){let t=n&&n.blocks||[],e=n&&n.items||[],i=new Array(256).fill(null),s=Object.create(null),r=[];for(let R of t){if(!R||typeof R.id!="string")throw new Error("block without id");if(!Number.isInteger(R.n)||R.n<0||R.n>255)throw new Error("bad n for "+R.id);if(i[R.n])throw new Error("duplicate n "+R.n+" ("+R.id+")");if(s[R.id])throw new Error("duplicate id "+R.id);let F=R.colors||{},G=Object.assign({solid:!0,transparent:!1,liquid:!1,emissive:!1,hardness:1,drops:"self",buy:null,maxStack:64,pattern:"plain",kind:"block"},R);if(G.placeable=G.n!==0&&!G.liquid,G.colors={top:F.top||"#888888",side:F.side||F.top||"#888888",bottom:F.bottom||F.top||"#888888"},G.opaque=G.solid&&!G.transparent&&!G.cutout&&!fw[G.shape],G.tile={},G.tileOf&&s[G.tileOf])G.tile=Object.assign({},s[G.tileOf].tile);else if(G.n!==0){let et={};for(let it of hw){let j=G.colors[it]+"|"+(G.pattern==="grass"||G.pattern==="log"||G.pattern==="lamp"||G.pattern==="table"||G.pattern==="stele"||G.pattern==="torch"||G.pattern==="bed"||G.pattern==="snow"||G.pattern==="lantern"||G.pattern==="bookshelf"||G.pattern==="hay"||G.pattern==="barrel"||G.pattern==="chest"||G.pattern==="farmland"?it:"");et[j]===void 0&&(et[j]=r.length,r.push({block:G.id,face:it,color:G.colors[it],pattern:G.pattern,accent:G.accent||null,top:G.colors.top})),G.tile[it]=et[j]}}i[G.n]=G,s[G.id]=G}if(!s.air)throw new Error("registry needs air");for(let R of e){if(s[R.id])throw new Error("duplicate id "+R.id);s[R.id]=Object.assign({kind:"item",placeable:!1,maxStack:64,buy:null},R)}for(let R in s){let F=s[R].drops;if(F&&F!=="self"&&!s[F])throw new Error(R+" drops unknown "+F)}let o=R=>(typeof R=="number"?i[R]:s[R])||null,a=new Uint8Array(256),h=new Uint8Array(256),c=new Uint8Array(256),p=new Uint8Array(256),f=new Uint8Array(256),d=new Uint8Array(256),g={torch:1,cross:2,small:3,carpet:4,slab_bottom:5,slab_top:6,stairs:7,ramp:8,pole:9},_=new Uint8Array(256),m=new Array(256).fill(null),v=new Uint8Array(256),x=new Uint8Array(256),T=new Uint8Array(256),z=new Uint8Array(256),P=new Uint8Array(256),D=new Int16Array(256).fill(-1),N=new Int16Array(256).fill(-1),L=new Int16Array(256).fill(-1);i.forEach((R,F)=>{R&&(v[F]=R.solid?1:0,x[F]=R.opaque?1:0,T[F]=R.transparent?1:0,z[F]=R.emissive?1:0,P[F]=R.liquid?1:0,a[F]=R.light!=null?R.light:R.emissive?15:0,h[F]=R.liquid?2:0,c[F]=g[R.shape]||0,p[F]=R.cutout?1:0,f[F]=+R.climbable||0,d[F]=R.plant?1:0,_[F]=R.facing|0,R.solid&&(m[F]=dw(R)),F&&(D[F]=R.tile.top,N[F]=R.tile.side,L[F]=R.tile.bottom))});let S=(n&&n.blueprints||[]).map(R=>Object.assign({kind:"blueprint"},R));return{blocks:i.filter(Boolean),items:e.map(R=>s[R.id]),blueprints:S,tiles:r,get:o,toolOf:R=>{let F=R&&s[R];return F&&F.kind==="item"&&F.tool&&typeof F.tool=="object"?F.tool:null},num:R=>{let F=s[R];if(!F||F.kind!=="block")throw new Error("no block "+R);return F.n},name:R=>{let F=o(R);return F?F.name_zh:String(R)},maxStack:R=>{let F=s[R];return F?F.maxStack:64},dropOf:R=>{let F=i[R];return!F||!F.drops?null:F.drops==="self"?F.id:F.drops},breakTime:R=>{let F=i[R];return!F||F.hardness<0?1/0:.25+F.hardness*.55},flat:{solid:v,opaque:x,trans:T,emit:z,liquid:P,tileTop:D,tileSide:N,tileBottom:L,lightEmit:a,attn:h,shape:c,cutout:p,climb:f,plant:d,facing:_,boxes:m}}}var Is=n=>Math.floor(n/16);var Ve=(n,t,e)=>(t*16+e)*16+n;var gs=(n,t)=>n+","+t,Lg=n=>n.split(",").map(Number);function rd(n,t,e){if(n=Math.floor(n),t=Math.floor(t),e=Math.floor(e),t<0||t>=64)return null;let i=Is(n),s=Is(e);return{cx:i,cz:s,i:Ve(n-i*16,t,e-s*16)}}function Dg(n,t,e){let i=[];for(let s=-e;s<=e;s++)for(let r=-e;r<=e;r++){let o=r*r+s*s;o<=e*e+e&&i.push({cx:n+r,cz:t+s,d2:o})}return i.sort((s,r)=>s.d2-r.d2)}function ci(n,t,e,i){let s=(n|0)^Math.imul(t|0,668265261)^Math.imul(e|0,374761393)^Math.imul(i|0,2654435761);return s=Math.imul(s^s>>>15,2246822507),s=Math.imul(s^s>>>13,3266489909),s^=s>>>16,(s>>>0)/4294967296}var or=(n,t,e)=>ci(n,t,0,e);function pw(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var od=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],mw=.5*(Math.sqrt(3)-1),Ua=(3-Math.sqrt(3))/6;function Zi(n){let t=pw(n),e=new Uint8Array(256);for(let s=0;s<256;s++)e[s]=s;for(let s=255;s>0;s--){let r=Math.floor(t()*(s+1)),o=e[s];e[s]=e[r],e[r]=o}let i=new Uint8Array(512);for(let s=0;s<512;s++)i[s]=e[s&255];return function(s,r){let o=(s+r)*mw,a=Math.floor(s+o),h=Math.floor(r+o),c=(a+h)*Ua,p=s-(a-c),f=r-(h-c),d=p>f?1:0,g=1-d,_=p-d+Ua,m=f-g+Ua,v=p-1+2*Ua,x=f-1+2*Ua,T=a&255,z=h&255,P=0,D,N;return D=.5-p*p-f*f,D>0&&(N=od[i[T+i[z]]&7],D*=D,P+=D*D*(N[0]*p+N[1]*f)),D=.5-_*_-m*m,D>0&&(N=od[i[T+d+i[z+g]]&7],D*=D,P+=D*D*(N[0]*_+N[1]*m)),D=.5-v*v-x*x,D>0&&(N=od[i[T+1+i[z+1]]&7],D*=D,P+=D*D*(N[0]*v+N[1]*x)),70*P}}function Ps(n,t,e,i){let s=1,r=1,o=0,a=0;for(let h=0;h<i;h++)o+=s*n(t*r,e*r),a+=s,s*=.5,r*=2;return o/a}function ad(n){let t=e=>e*e*(3-2*e);return function(e,i,s){let r=Math.floor(e),o=Math.floor(i),a=Math.floor(s),h=t(e-r),c=t(i-o),p=t(s-a),f=(g,_,m)=>ci(n,r+g,o+_,a+m),d=(g,_,m)=>g+(_-g)*m;return d(d(d(f(0,0,0),f(1,0,0),h),d(f(0,1,0),f(1,1,0),h),c),d(d(f(0,0,1),f(1,0,1),h),d(f(0,1,1),f(1,1,1),h),c),p)}}var So=160,Ji=18,ld=[[0,1],[-1,0],[0,-1],[1,0]];function Ng(n,t,e,i,s){return s===1?[i-1-t,n]:s===2?[e-1-n,i-1-t]:s===3?[t,e-1-n]:[n,t]}var gw=(n,t,e)=>e&1?[t,n]:[n,t];function Ug(n,t,e){let i=new Map,s=t.SEA,r=e&&e.templates||{};function o(h,c){let p=h+","+c;if(i.has(p))return i.get(p);let f=null,d=g=>ci(n+909,h,g,c);if(d(0)<.45&&e&&e.houses&&e.houses.length){let g=Math.floor((h+.2+d(1)*.6)*So),_=Math.floor((c+.2+d(2)*.6)*So),m=t.biomeOf(g,_),v=t.height(g,_),x=(m==="plains"||m==="desert")&&Math.hypot(g,_)>110;if(x&&v>s+1)for(let T=0;T<16&&x;T++)for(let z of[7,14]){let P=t.height(g+Math.round(Math.cos(T*.39)*z),_+Math.round(Math.sin(T*.39)*z));(Math.abs(P-v)>3||P<=s)&&(x=!1)}else x=!1;if(x){let T=[],z=[],P=3+Math.floor(d(3)*4),D=(N,L,S,R)=>{let F=r[N];if(!F)return null;let[G,et]=gw(F.size[0],F.size[2],R),it={tpl:N,rot:R,x0:L-(G>>1),z0:S-(et>>1),y:v,w:G,d:et,h:F.size[1]};return T.push(it),it};D("well",g,_,0),D("lamp_post",g+3,_+3,0),D("lamp_post",g-3,_-3,0);for(let N=0;N<P;N++){let L=N/P*Math.PI*2+d(10+N)*.5,S=9+d(20+N)*3,R=g+Math.round(Math.cos(L)*S),F=_+Math.round(Math.sin(L)*S),G=g-R,et=_-F,it=0,j=-1/0;ld.forEach((mt,Dt)=>{let Ot=mt[0]*G+mt[1]*et;Ot>j&&(j=Ot,it=Dt)});let ct=e.houses[Math.floor(d(30+N)*e.houses.length)],xt=D(ct,R,F,it);if(!xt)continue;let Z=r[ct],[ft,tt]=Ng(Z.door[0],Z.door[1],Z.size[0],Z.size[2],it),st={x:xt.x0+ft+ld[it][0],z:xt.z0+tt+ld[it][1]};z.push({ax:g,az:_,bx:st.x,bz:st.z})}f={id:p,x:g,z:_,y:v,biome:m,structures:T,paths:z,villagers:2+Math.floor(d(4)*3)}}}return i.set(p,f),f}function a(h,c,p,f){let d=[];for(let g=Math.floor((c-Ji)/So);g<=Math.floor((f+Ji)/So);g++)for(let _=Math.floor((h-Ji)/So);_<=Math.floor((p+Ji)/So);_++){let m=o(_,g);m&&m.x+Ji>=h&&m.x-Ji<=p&&m.z+Ji>=c&&m.z-Ji<=f&&d.push(m)}return d}return{plan:o,around:a,chunk:(h,c)=>a(h*16,c*16,h*16+16-1,c*16+16-1)}}function kg(n,t,e,i,s,r,o){let a=t*16,h=e*16,c=(_,m)=>_>=a&&_<a+16&&m>=h&&m<h+16,p=i.biome==="desert",f=p?s.desert||{}:{},d=_=>{let m=s.palette[_];if(!m)return null;let v=f[m]||m;return r.byId(v)},g=p?r.byId("sandstone"):r.byId("cobblestone");for(let _ of i.paths){let m=Math.max(Math.abs(_.bx-_.ax),Math.abs(_.bz-_.az));for(let v=0;v<=m;v++){let x=Math.round(_.ax+(_.bx-_.ax)*v/m),T=Math.round(_.az+(_.bz-_.az)*v/m);if(!c(x,T))continue;let z=o.height(x,T),P=Ve(x-a,z,T-h);n[P]&&n[P]!==r.water&&(n[P]=r.path);for(let D=z+1;D<Math.min(64,z+4);D++){let N=Ve(x-a,D,T-h);(n[N]===r.leaves||n[N]===r.log||D===z+1)&&(n[N]=0)}}}for(let _ of i.structures){let m=s.templates[_.tpl];if(!m)continue;let[v,,x]=m.size;for(let T=0;T<x;T++)for(let z=0;z<v;z++){let[P,D]=Ng(z,T,v,x,_.rot),N=_.x0+P,L=_.z0+D;if(!c(N,L))continue;let S=N-a,R=L-h;for(let F=_.y-1;F>Math.max(0,_.y-8);F--){let G=Ve(S,F,R);if(n[G]&&n[G]!==r.water)break;n[G]=g}for(let F=_.y+m.size[1];F<Math.min(64,_.y+m.size[1]+3);F++)n[Ve(S,F,R)]=0;m.layers.forEach((F,G)=>{let et=(F[T]||"")[z];if(!et||et===" ")return;let it=_.y+G;it>=64||(n[Ve(S,it,R)]=et==="."?0:d(et)||0)})}}}var ar=192;function Fg(n,t,e){let i=e&&e.ruins,s=new Map;function r(a,h){let c=a+","+h;if(s.has(c))return s.get(c);let p=null;if(i){let f=_=>or(n+9001+_*31,a,h),d=a*ar+24+Math.floor(f(2)*(ar-48)),g=h*ar+24+Math.floor(f(3)*(ar-48));if(f(1)<i.chance&&Math.hypot(d,g)>140){let _=i.byBiome[t.biomeOf(d,g)],m=Array.isArray(_)?_[Math.floor(f(4)*_.length)]:_,v=m&&i.templates[m];if(v&&!(t.villages&&t.villages.around(d-40,g-40,d+40,g+40).length)){let x=v.layers[0][0].length,T=v.layers[0].length;p={id:c,kind:m,x:d-(x>>1),z:g-(T>>1),y:t.height(d,g)+(v.yoff||0),w:x,d:T,h:v.layers.length}}}}return s.set(c,p),p}function o(a,h,c,p){let f=[];for(let d=Math.floor((h-32)/ar);d<=Math.floor((p+32)/ar);d++)for(let g=Math.floor((a-32)/ar);g<=Math.floor((c+32)/ar);g++){let _=r(g,d);_&&_.x<=c&&_.x+_.w>a&&_.z<=p&&_.z+_.d>h&&f.push(_)}return f}return{around:o,chunk:(a,h)=>o(a*16,h*16,a*16+16-1,h*16+16-1),at:(a,h)=>o(Math.floor(a),Math.floor(h),Math.floor(a),Math.floor(h))[0]||null}}function Og(n,t,e,i,s,r){let o=s.ruins.templates[i.kind],a=s.ruins.palette,h=t*16,c=e*16,p=o.foundation?r(o.foundation):0,f=r("water");o.layers.forEach((d,g)=>d.forEach((_,m)=>{for(let v=0;v<_.length;v++){let x=_[v];if(x===" ")continue;let T=i.x+v-h,z=i.z+m-c,P=i.y+g;if(!(T<0||T>=16||z<0||z>=16||P<=0||P>=64)&&(n[Ve(T,P,z)]=x==="."?0:r(a[x]),g===0&&p))for(let D=P-1,N=0;D>0&&N<8;D--,N++){let L=n[Ve(T,D,z)];if(L&&L!==f)break;n[Ve(T,D,z)]=p}}}))}function zg(n,t,e){let i=(Math.imul(n,73856093)^Math.imul(t,19349663)^Math.imul(e,83492791))>>>0||1;return()=>{i=i+1831565813>>>0;let s=i;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function Bg(n,t,e,i){let s=n.createInventory(27);for(let r of t||[])if(e()<r.p){let o=r.min+Math.floor(e()*(r.max-r.min+1));if(o>0){let a;do a=Math.floor(e()*27);while(s.slots[a]&&s.slots.some(h=>!h));s.slots[a]||(s.slots[a]={id:r.id,count:Math.min(o,i?i(r.id):64)})}}return s}var _i=24;var Hg={shadow:"\u6697\u5F71\u754C",ocean:"\u6D77\u6D0B",plains:"\u8349\u539F",forest:"\u68EE\u6797",desert:"\u6C99\u6F20",snow:"\u96EA\u5730",bamboo:"\u7AF9\u6797",snowfield:"\u96EA\u539F"},xw=-.5,_w=400,Vg=[{ore:"coal",y0:5,y1:55,count:12,chance:1,size:7},{ore:"iron",y0:4,y1:40,count:8,chance:1,size:5},{ore:"gold",y0:3,y1:24,count:3,chance:.8,size:4},{ore:"diamond",y0:2,y1:13,count:2,chance:.6,size:3},{ore:"dark",y0:2,y1:11,count:2,chance:.5,size:3}],wo=112;function Gg(n,t,e){let i=Z=>t.num(Z),s=Z=>{try{return i(Z)}catch{return 0}},r={air:0,grass:i("grass"),dirt:i("dirt"),stone:i("stone"),sand:i("sand"),water:i("water"),log:i("log"),leaves:i("leaves"),coal:i("coal_ore"),iron:i("iron_ore"),ruby:i("ruby_ore"),gold:i("gold_ore"),diamond:i("diamond_ore"),bedrock:i("bedrock"),stele:i("stele")};Object.assign(r,{portal:s("portal_forest"),sandstone:s("sandstone")||r.stone,cactus:s("cactus"),snow:s("snow")||r.grass,ice:s("ice")||r.water,slog:s("spruce_log")||r.log,sleaves:s("spruce_leaves")||r.leaves}),r.path=s("path")||r.dirt,r.byId=s,r.dark=s("dark_crystal_ore")||r.stone;let o=["flower_rose","flower_marigold","flower_dandelion","flower_hydrangea","flower_cornflower","flower_lavender","flower_peony"].map(s).filter(Boolean);Object.assign(r,{bamboo:s("bamboo"),tallgrass:s("tallgrass"),fern:s("fern"),deadbush:s("deadbush"),mushR:s("mushroom_red"),mushB:s("mushroom_brown")});let a=Zi(n),h=Zi(n+101),c=Zi(n+202),p=Zi(n+303),f=Zi(n+404),d=Zi(n+909);r.snowb=s("snow_block")||r.snow;let g=ad(n+505),_=ad(n+606);function m(Z,ft){let tt=Ps(a,Z/190,ft/190,3),st=Ps(h,Z/55,ft/55,4),mt=Math.max(0,Ps(c,Z/130,ft/130,2)-.1),Dt=27+tt*9+st*6+mt*mt*75;return Math.max(4,Math.min(54,Math.floor(Dt)))}let v=Zi(n+808);function x(Z,ft){let tt=m(Z,ft),st=Ps(v,Z/900,ft/900,2),mt=Math.min(1,Math.max(0,(Math.hypot(Z,ft)-240)/80)),Dt=Math.min(1,Math.max(0,(-.18-st)/.17)),Ot=Dt*Dt*(3-2*Dt)*mt;return Ot>0&&(tt=Math.round(tt*(1-Ot)+(_i-14)*Ot)),tt<_i-1?Math.max(3,Math.floor(_i-1-(_i-1-tt)*1.8)):tt}function T(Z,ft){let tt=(or(n+3,Z,ft)-.5)*.025;return{t:Ps(p,Z/420,ft/420,2)+tt,u:Ps(f,Z/380,ft/380,2)-tt}}function z(Z,ft,tt=x(Z,ft)){if(tt<_i-1)return"ocean";let{t:st,u:mt}=T(Z,ft);return st<-.3?st<xw&&Math.hypot(Z-P,ft-D)>_w?"snowfield":"snow":st>.28&&mt<.05?"desert":mt>.12?st>.25&&mt>.3&&Math.hypot(Z-P,ft-D)>200?"bamboo":"forest":"plains"}let P=0,D=0,N=null;function L(){if(N)return N;let Z=(ft,tt)=>{let st=x(ft,tt);return st>=_i+2&&Math.abs(x(ft+1,tt)-st)<2&&Math.abs(x(ft,tt+1)-st)<2};for(let ft=0;ft<400;ft+=2)for(let tt=0;tt<Math.max(1,ft*2);tt++){let st=tt/Math.max(1,ft*2)*Math.PI*2,mt=Math.round(Math.cos(st)*ft),Dt=Math.round(Math.sin(st)*ft);if(Z(mt,Dt)&&Z(mt+3,Dt+2))return N={x:mt+.5,y:x(mt,Dt)+1,z:Dt+.5,stele:{x:mt+3,y:x(mt+3,Dt+2)+1,z:Dt+2},portal:{x:mt-3,y:Math.max(_i+1,x(mt-3,Dt+2))+1,z:Dt+2}},N}return N={x:.5,y:60,z:.5,stele:{x:3,y:58,z:2}},N}function S(Z,ft){let tt=[],st=Z*16,mt=ft*16,Dt=Math.floor((st-80)/wo),Ot=Math.floor((st+16+80)/wo),pe=Math.floor((mt-80)/wo),Wt=Math.floor((mt+16+80)/wo);for(let ce=pe;ce<=Wt;ce++)for(let ot=Dt;ot<=Ot;ot++){let nt=he=>ci(n+707,ot,he,ce);if(nt(0)>.25)continue;let pt=(ot+nt(1))*wo,St=(ce+nt(2))*wo,dt=nt(3)*Math.PI,Kt=40+nt(4)*30;tt.push({ax:pt-Math.cos(dt)*Kt/2,az:St-Math.sin(dt)*Kt/2,dx:Math.cos(dt)*Kt,dz:Math.sin(dt)*Kt,len:Kt,floor:7+Math.floor(nt(5)*6),w:1.6+nt(6)*1.2})}return tt}function R(Z,ft){let tt=new Uint8Array(16384),st=Z*16,mt=ft*16,Dt=18,Ot=new Int16Array(Dt*Dt);for(let pt=-1;pt<=16;pt++)for(let St=-1;St<=16;St++)Ot[(pt+1)*Dt+St+1]=x(st+St,mt+pt);let pe=L(),Wt=new Array(256);for(let pt=0;pt<16;pt++)for(let St=0;St<16;St++){let dt=st+St,Kt=mt+pt,he=Ot[(pt+1)*Dt+St+1],le=Math.max(Math.abs(Ot[(pt+1)*Dt+St]-he),Math.abs(Ot[(pt+1)*Dt+St+2]-he),Math.abs(Ot[pt*Dt+St+1]-he),Math.abs(Ot[(pt+2)*Dt+St+1]-he))>=3,Zt=Wt[pt*16+St]=z(dt,Kt,he),_t=he<=_i+1,Ht,se;Zt==="ocean"||_t||Zt==="desert"?(Ht=r.sand,se=r.sand):le?(Ht=r.stone,se=r.stone):Zt==="snow"?(Ht=r.snow,se=r.dirt):Zt==="snowfield"?(Ht=d(dt/18,Kt/18)>.42?r.ice:r.snowb,se=r.snowb):(Ht=r.grass,se=r.dirt);for(let Ae=0;Ae<=he;Ae++){let ke;if(Ae===0?ke=r.bedrock:Ae===he?ke=Ht:Ae>=he-3?ke=se:Zt==="desert"&&Ae>=he-7?ke=r.sandstone:ke=r.stone,ke===r.stone&&le&&Ae>=he-4){let Me=ci(n,dt,Ae,Kt);Me<.06?ke=r.coal:Me<.09?ke=r.iron:Me<.096&&(ke=r.ruby)}tt[Ve(St,Ae,pt)]=ke}for(let Ae=he+1;Ae<=_i;Ae++)tt[Ve(St,Ae,pt)]=Ae===_i&&(Zt==="snow"||Zt==="snowfield")?r.ice:r.water}F(tt,Z,ft,Ot,Dt);for(let pt=0;pt<Vg.length;pt++){let St=Vg[pt],dt=r[St.ore];for(let Kt=0;Kt<St.count;Kt++){let he=Ht=>ci(n+31*pt+Ht,Z*977+Kt,Ht,ft*131+Kt);if(he(9)>St.chance)continue;let le=Math.floor(he(1)*16),Zt=St.y0+Math.floor(he(2)*(St.y1-St.y0)),_t=Math.floor(he(3)*16);for(let Ht=0;Ht<St.size;Ht++){le>=0&&le<16&&_t>=0&&_t<16&&Zt>0&&Zt<64&&tt[Ve(le,Zt,_t)]===r.stone&&(tt[Ve(le,Zt,_t)]=dt);let se=Math.floor(he(10+Ht)*6);se===0?le++:se===1?le--:se===2?Zt++:se===3?Zt--:se===4?_t++:_t--}}}let ce=e?ct.chunk(Z,ft):[];G(tt,Z,ft,Ot,Dt,Wt,pe,ce);for(let pt of ce)kg(tt,Z,ft,pt,e,r,j);if(xt)for(let pt of xt.chunk(Z,ft))Og(tt,Z,ft,pt,e,r.byId);let ot=pe.stele;if(Math.floor(ot.x/16)===Z&&Math.floor(ot.z/16)===ft){let pt=ot.x-st,St=ot.z-mt;tt[Ve(pt,ot.y,St)]=r.stele,tt[Ve(pt,ot.y+1,St)]=r.stele}let nt=pe.portal;if(r.portal&&nt&&Math.floor(nt.x/16)===Z&&Math.floor(nt.z/16)===ft){let pt=nt.x-st,St=nt.z-mt;for(let dt=Math.max(1,nt.y-3);dt<nt.y;dt++)(!tt[Ve(pt,dt,St)]||tt[Ve(pt,dt,St)]===r.water)&&(tt[Ve(pt,dt,St)]=r.stone);tt[Ve(pt,nt.y,St)]=r.portal,tt[Ve(pt,nt.y+1,St)]=r.portal}return tt}function F(Z,ft,tt,st,mt){let Dt=ft*16,Ot=tt*16,pe=4,Wt=16/pe+1,ce=64/pe+1,ot=new Float32Array(Wt*Wt*ce);for(let St=0;St<ce;St++)for(let dt=0;dt<Wt;dt++)for(let Kt=0;Kt<Wt;Kt++){let he=Dt+Kt*pe,le=St*pe,Zt=Ot+dt*pe,_t=g(he/22,le/14,Zt/22)-.5,Ht=_(he/22,le/14,Zt/22)-.5;ot[(St*Wt+dt)*Wt+Kt]=_t*_t+Ht*Ht}let nt=(St,dt,Kt)=>ot[(dt*Wt+Kt)*Wt+St],pt=S(ft,tt);for(let St=0;St<16;St++)for(let dt=0;dt<16;dt++){let Kt=st[(St+1)*mt+dt+1],he=Kt<=_i+1,le=he?Kt-5:Kt,Zt=dt>>2,_t=St>>2,Ht=(dt&3)/pe,se=(St&3)/pe;for(let Me=3;Me<=le;Me++){let Ee=Me>>2,K=(Me&3)/pe,cn=nt(Zt,Ee,_t)+(nt(Zt+1,Ee,_t)-nt(Zt,Ee,_t))*Ht,Ge=nt(Zt,Ee,_t+1)+(nt(Zt+1,Ee,_t+1)-nt(Zt,Ee,_t+1))*Ht,B=nt(Zt,Ee+1,_t)+(nt(Zt+1,Ee+1,_t)-nt(Zt,Ee+1,_t))*Ht,w=nt(Zt,Ee+1,_t+1)+(nt(Zt+1,Ee+1,_t+1)-nt(Zt,Ee+1,_t+1))*Ht;if((cn+(Ge-cn)*se)*(1-K)+(B+(w-B)*se)*K<.008){let ht=Ve(dt,Me,St);Z[ht]!==r.bedrock&&Z[ht]!==r.water&&(Z[ht]=0)}}if(!pt.length||he)continue;let Ae=Dt+dt,ke=Ot+St;for(let Me of pt){let Ee=Math.max(0,Math.min(1,((Ae-Me.ax)*Me.dx+(ke-Me.az)*Me.dz)/(Me.len*Me.len))),K=Me.ax+Me.dx*Ee,cn=Me.az+Me.dz*Ee,Ge=Math.hypot(Ae-K,ke-cn),B=Me.w*Math.sin(Math.PI*Ee);if(Ge<B)for(let w=Me.floor+Math.floor(Ge*2);w<=Kt;w++){let rt=Ve(dt,w,St);Z[rt]!==r.water&&(Z[rt]=0)}}}}function G(Z,ft,tt,st,mt,Dt,Ot,pe){let Wt=ft*16,ce=tt*16;for(let ot=0;ot<16;ot++)for(let nt=0;nt<16;nt++){let pt=Wt+nt,St=ce+ot,dt=st[(ot+1)*mt+nt+1],Kt=Dt[ot*16+nt];if(dt+1>=64||Math.hypot(pt-Ot.x,St-Ot.z)<48)continue;let he=Z[Ve(nt,dt,ot)],le=Ve(nt,dt+1,ot);if(Z[le])continue;let Zt=or(n+11,pt,St),_t=or(n+13,pt,St);he===r.grass?Zt<.012&&o.length?Z[le]=o[Math.floor(_t*o.length)]:Zt<(Kt==="plains"?.1:.05)&&r.tallgrass?Z[le]=r.tallgrass:Kt==="forest"&&Zt<.08&&r.fern?Z[le]=r.fern:Kt==="forest"&&Zt<.084&&r.mushR&&(Z[le]=_t<.5?r.mushR:r.mushB):he===r.sand&&Kt==="desert"&&dt>_i+1&&Zt<.008&&r.deadbush&&(Z[le]=r.deadbush)}for(let ot=2;ot<14;ot++)for(let nt=2;nt<14;nt++){let pt=Wt+nt,St=ce+ot,dt=st[(ot+1)*mt+nt+1],Kt=Dt[ot*16+nt],he=Z[Ve(nt,dt,ot)];if(Math.abs(pt-Ot.x)<7&&Math.abs(St-Ot.z)<7||pe.some(Ht=>Math.abs(pt-Ht.x)<Ji+2&&Math.abs(St-Ht.z)<Ji+2))continue;let le=or(n+7,pt,St),Zt=or(n+9,pt,St);if(Kt==="desert"&&he===r.sand&&dt>_i+1&&le<.008&&r.cactus){let Ht=1+Math.floor(Zt*3);for(let se=dt+1;se<=dt+Ht&&se<64;se++)Z[Ve(nt,se,ot)]=r.cactus;continue}if(Kt==="snow"&&he===r.snow&&le<.02){it(Z,nt,ot,dt,5+Math.floor(Zt*3));continue}if(Kt==="snowfield"&&he===r.snowb&&le<.003){it(Z,nt,ot,dt,4+Math.floor(Zt*2));continue}if(Kt==="bamboo"&&he===r.grass&&r.bamboo&&le<.07){for(let Ht=dt+1;Ht<=dt+4+Math.floor(Zt*5)&&Ht<64;Ht++){let se=Ve(nt,Ht,ot);if(Z[se]&&Z[se]!==r.tallgrass)break;Z[se]=r.bamboo}continue}let _t=Kt==="forest"?.035:Kt==="plains"?.003:0;he===r.grass&&le<_t&&et(Z,nt,ot,dt,pt,St,4+Math.floor(Zt*2))}}function et(Z,ft,tt,st,mt,Dt,Ot){let pe=st+Ot;if(!(pe+2>=64)){for(let Wt=pe-2;Wt<=pe+1;Wt++){let ce=Wt>=pe?1:2;for(let ot=-ce;ot<=ce;ot++)for(let nt=-ce;nt<=ce;nt++){if(ce===2&&Math.abs(nt)===2&&Math.abs(ot)===2&&ci(n,mt+nt,Wt,Dt+ot)<.6)continue;let pt=Ve(ft+nt,Wt,tt+ot);Z[pt]===r.air&&(Z[pt]=r.leaves)}}Z[Ve(ft,st,tt)]=r.dirt;for(let Wt=st+1;Wt<=pe;Wt++)Z[Ve(ft,Wt,tt)]=r.log}}function it(Z,ft,tt,st,mt){let Dt=st+mt;if(!(Dt+2>=64)){for(let Ot=st+2;Ot<=Dt+1;Ot++){let pe=Dt+1-Ot,Wt=pe>=4?2:pe>=1?1:0;for(let ce=-Wt;ce<=Wt;ce++)for(let ot=-Wt;ot<=Wt;ot++){if(Wt===2&&Math.abs(ot)+Math.abs(ce)>3)continue;let nt=Ve(ft+ot,Ot,tt+ce);Z[nt]===r.air&&(Z[nt]=r.sleaves)}}Z[Ve(ft,st,tt)]=r.dirt;for(let Ot=st+1;Ot<=Dt;Ot++)Z[Ve(ft,Ot,tt)]=r.slog}}{let Z=L();P=Z.x,D=Z.z}let j={height:x,baseHeight:m,biomeOf:z,climate:T,genChunk:R,findSpawn:L,SEA:_i},ct=Ug(n,j,e);j.villages=ct;let xt=e&&e.ruins?Fg(n,j,e):null;return j.ruins=xt,j}function ud(n,t,e,i,s,r,o){let a=i/2,h=n-a,c=n+a,p=t,f=t+s,d=e-a,g=e+a,_=Math.floor(h),m=Math.floor(c-1e-6),v=Math.floor(p),x=Math.floor(f-1e-6),T=Math.floor(d),z=Math.floor(g-1e-6),P=!1;for(let D=v;D<=x;D++)for(let N=T;N<=z;N++)for(let L=_;L<=m;L++){let S=r(L,D,N);if(!S)continue;let R=S===!0?vw:S;for(let F of R){let G=L+F[0],et=D+F[1],it=N+F[2],j=L+F[3],ct=D+F[4],xt=N+F[5];if(!(j<=h+1e-6||G>=c-1e-6||ct<=p+1e-6||et>=f-1e-6||xt<=d+1e-6||it>=g-1e-6)){if(!o)return!0;P=!0,o.push([G,et,it,j,ct,xt])}}}return P}var vw=[[0,0,0,1,1,1]],ka=(n,t,e,i,s,r)=>ud(n,t,e,i,s,r,null),Wg=(n,t,e=.6,i=1.8)=>!ka(n.x,n.y,n.z,e,i,t);function vu(n,t,e,i,s={}){let r=s.w||.6,o=s.h||1.8,a=!!s.canStep,h=r/2,c=!1,p=0,f=Math.max(Math.abs(t.x),Math.abs(t.y),Math.abs(t.z))*e,d=Math.max(1,Math.ceil(f/.3)),g=e/d,_=[];for(let m=0;m<d;m++){let v=t.y*g;v&&(_.length=0,ud(n.x,n.y+v,n.z,r,o,i,_)?(v<0?(n.y=Math.max(..._.map(x=>x[4])),c=!0):n.y=Math.min(..._.map(x=>x[1]))-o,t.y=0):n.y+=v);for(let x of["x","z"]){let T=t[x]*g;if(!T)continue;let z={x:n.x,y:n.y,z:n.z};if(z[x]+=T,_.length=0,!ud(z.x,z.y,z.z,r,o,i,_)){n[x]=z[x];continue}if(a&&(c||s.grounded)){let D=Math.max(..._.map(N=>N[4]));if(D-n.y>0&&D-n.y<=1.01&&!ka(z.x,D,z.z,r,o,i)&&!ka(n.x,D,n.z,r,o,i)){p+=D-n.y,n.y=D,n[x]=z[x];continue}}let P=x==="x"?0:2;n[x]=T>0?Math.min(..._.map(D=>D[P]))-h-1e-4:Math.max(..._.map(D=>D[P+3]))+h+1e-4,ka(n.x,n.y,n.z,r,o,i)&&(n[x]=z[x]-T),t[x]=0}}return!c&&t.y<=0&&ka(n.x,n.y-.02,n.z,r,o,i)&&(c=!0),{onGround:c,stepped:p}}function bw(n,t,e,i,s,r){let o=[n.x,n.y,n.z],a=[t.x,t.y,t.z],h=null;for(let c of r){let p=[e+c[0],i+c[1],s+c[2]],f=[e+c[3],i+c[4],s+c[5]],d=0,g=1/0,_=-1,m=!0;for(let v=0;v<3&&m;v++){if(Math.abs(a[v])<1e-12){(o[v]<p[v]||o[v]>f[v])&&(m=!1);continue}let x=(p[v]-o[v])/a[v],T=(f[v]-o[v])/a[v];x>T&&([x,T]=[T,x]),x>d&&(d=x,_=v),T<g&&(g=T),d>g&&(m=!1)}if(m&&(!h||d<h.t)){let v=[0,0,0];_>=0&&(v[_]=-Math.sign(a[_])),h={t:d,face:_>=0?v:null}}}return h}function Ao(n,t,e,i,s,r){let o=Math.floor(n.x),a=Math.floor(n.y),h=Math.floor(n.z),c=Math.sign(t.x),p=Math.sign(t.y),f=Math.sign(t.z),d=c?Math.abs(1/t.x):1/0,g=p?Math.abs(1/t.y):1/0,_=f?Math.abs(1/t.z):1/0,m=c?(c>0?o+1-n.x:n.x-o)*d:1/0,v=p?(p>0?a+1-n.y:n.y-a)*g:1/0,x=f?(f>0?h+1-n.z:n.z-h)*_:1/0,T=[0,0,0],z=0;for(;z<=e;){let P=i(o,a,h);if(P&&s(P)){let D=r&&r(P);if(!D)return{x:o,y:a,z:h,n:P,face:T,dist:z};let N=bw(n,t,o,a,h,D);if(N&&N.t<=e)return{x:o,y:a,z:h,n:P,face:N.face||T,dist:N.t}}m<v&&m<x?(o+=c,z=m,m+=d,T=[-c,0,0]):v<x?(a+=p,z=v,v+=g,T=[0,-p,0]):(h+=f,z=x,x+=_,T=[0,0,-f])}return null}var gd={};yi(gd,{ACC:()=>$g,BOOST:()=>hd,BRAKE:()=>jg,CONN:()=>Ki,DECAY:()=>Zg,DIR:()=>Oa,FRIC:()=>Yg,MAX:()=>Fa,OPP:()=>To,SLOPE_G:()=>fd,UP:()=>ys,blockId:()=>za,connect:()=>Mu,isStraight:()=>dd,linked:()=>Jg,mount:()=>pd,next:()=>Ba,pos:()=>Su,shapeOf:()=>Eo,step:()=>md});var Ki={ns:["n","s"],ew:["e","w"],ne:["n","e"],nw:["n","w"],se:["s","e"],sw:["s","w"],asc_n:["n","s"],asc_s:["s","n"],asc_e:["e","w"],asc_w:["w","e"]},ys={asc_n:"n",asc_s:"s",asc_e:"e",asc_w:"w"},Oa={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]},To={n:"s",s:"n",e:"w",w:"e"},Mw=["ns","ew","ne","nw","se","sw"],Xg={n:[.5,0],s:[.5,1],e:[1,.5],w:[0,.5]},$g=3,Fa=6,hd=11,Yg=.8,jg=6,Zg=1.5,fd=2.5,dd=n=>n==="ns"||n==="ew"||!!ys[n],za=(n,t)=>(n?"powered_rail":"rail")+(t==="ns"?"":"_"+t),bu=(n,t)=>Ki[n].find(e=>e!==t);function Eo(n,t){return!t||n===t?n==="n"||n==="s"?"ns":"ew":Mw.find(e=>Ki[e].includes(n)&&Ki[e].includes(t))||null}function Ba(n,t,e,i,s,r){let[o,a]=Oa[s];for(let h of ys[r]===s?[1]:[0,-1]){let c=n(t+o,e+h,i+a);if(c&&Ki[c.shape].includes(To[s])&&ys[c.shape]===To[s]==(h===-1))return{x:t+o,y:e+h,z:i+a,r:c}}return null}function Jg(n,t,e,i){let s=n(t,e,i);return s?Ki[s.shape].filter(r=>Ba(n,t,e,i,r,s.shape)):[]}function qg(n){let t=n.filter(e=>e.dy===1);if(t.length>1)return null;if(t.length){let e=t[0].d,i=n.find(s=>s!==t[0]);return!i||i.d===To[e]?"asc_"+e:null}return n.length===2?Eo(n[0].d,n[1].d):Eo(n[0].d)}function Mu(n,t,e,i,s,r="n"){let o=[];for(let c of["n","e","s","w"]){let[p,f]=Oa[c],d=To[c];for(let g of[0,1,-1]){let _=t+p,m=e+g,v=i+f,x=n(_,m,v);if(!x)continue;if(Ki[x.shape].includes(d)&&ys[x.shape]===d==(g===-1)){o.push({d:c,dy:g,pri:0});break}let T=Jg(n,_,m,v);if(T.length>=2)continue;let z=null;if(g===-1?z=!T.length||T[0]===c?"asc_"+d:null:ys[x.shape]&&T.includes(ys[x.shape])||(z=T.length?Eo(T[0],d):Eo(d)),z&&(!x.powered||dd(z))){o.push({d:c,dy:g,pri:1,ns:z,at:[_,m,v]});break}}}o.sort((c,p)=>c.pri-p.pri);let a=[];for(let c of o){if(a.length===2)break;let p=qg(a.concat([c]));!p||s&&!dd(p)||a.push(c)}return{shape:a.length?qg(a):Eo(r),updates:a.filter(c=>c.pri===1).map(c=>[c.at[0],c.at[1],c.at[2],c.ns])}}function pd(n,t,e,i,s,r,o=()=>!1){let a=Ki[n],h=p=>Oa[p][0]*s+Oa[p][1]*r+(o(p)?.01:0),c=h(a[0])>=h(a[1])?a[0]:a[1];return{x:t,y:e,z:i,shape:n,from:c===a[0]?a[1]:a[0],s:.5,v:0,lastIn:0}}function md(n,t,e,i){let s=i(n.x,n.y,n.z);if(!s)return n.v=0,n;for(n.shape=s.shape,Ki[s.shape].includes(n.from)||(n.from=Ki[s.shape][0]),e<-.1&&n.lastIn>=-.1&&n.v===0&&(n.from=bu(s.shape,n.from),n.s=1-n.s),n.lastIn=e,s.powered&&(n.v=Math.max(n.v,hd)),e>.1?n.v<Fa&&(n.v=Math.min(Fa,n.v+$g*t)):e<-.1?n.v=Math.max(0,n.v-jg*t):n.v=Math.max(0,n.v-Yg*t),n.v>Fa&&!s.powered&&(n.v=Math.max(Fa,n.v-Zg*t)),ys[s.shape]&&(n.v+=(bu(s.shape,n.from)===ys[s.shape]?-fd:fd)*t,n.v<0&&(n.from=bu(s.shape,n.from),n.s=1-n.s,n.v=-n.v)),n.s+=n.v*t;n.s>=1;){let r=bu(s.shape,n.from),o=Ba(i,n.x,n.y,n.z,r,s.shape);if(o)n.x=o.x,n.y=o.y,n.z=o.z,n.from=To[r],n.s-=1,s=o.r,n.shape=s.shape,s.powered&&(n.v=Math.max(n.v,hd));else{n.s=1,n.v=0;break}}return n}function Su(n){let t=Ki[n.shape],e=t.includes(n.from)?n.from:t[0],i=t[0]===e?t[1]:t[0],s=Xg[e],r=Xg[i],o=[.5,.5],a=Math.max(0,Math.min(1,n.s)),[h,c,p]=a<.5?[s,o,a*2]:[o,r,a*2-1],f=h[0]+(c[0]-h[0])*p,d=h[1]+(c[1]-h[1])*p,g=ys[n.shape],_=g?g==="n"?1-d:g==="s"?d:g==="e"?f:1-f:0,m=g?i===g?1:-1:0;return{x:n.x+f,y:n.y+_,z:n.z+d,yaw:Math.atan2(-(c[0]-h[0]),-(c[1]-h[1])),pitch:Math.atan2(m,1)*(g?1:0)}}var bd={};yi(bd,{WINDOW:()=>Sw,create:()=>yd,reel:()=>_d,roll:()=>vd,tick:()=>xd});var Sw=1.3,Kg=n=>3+n()*6;function yd(n=Math.random){return{phase:"wait",t:0,biteAt:Kg(n),rnd:n}}function xd(n,t){return n.t+=t,n.phase==="wait"&&n.t>=n.biteAt?(n.phase="bite",n.t=0,"bite"):n.phase==="bite"&&n.t>1.3?(n.phase="wait",n.t=0,n.biteAt=Kg(n.rnd),"escape"):null}var _d=n=>n&&n.phase==="bite"?"catch":"early";function vd(n,t=Math.random){let e=n.reduce((s,r)=>s+r.w,0),i=t()*e;for(let s of n)if(i-=s.w,i<0)return s;return n[n.length-1]}function Qg(n){return{stats:Object.assign({},n&&n.stats),done:Object.assign({},n&&n.done)}}function ty(n,t,e=1){n.stats[t]=(n.stats[t]||0)+e}function ey(n,t,e=Date.now()){let i=[];for(let s of t)!n.done[s.id]&&(n.stats[s.stat]||0)>=s.need&&(n.done[s.id]=e,i.push(s));return i}var ny=(n,t)=>Math.min(t.need,n.stats[t.stat]||0);function iy(n,t,e,i,s=5){let r=0;for(let o of n)Math.abs(o[0]-t)<=s&&Math.abs(o[1]-e)<=s&&Math.abs(o[2]-i)<=s&&r++;return r}function sy(n){let t=new Uint8Array(256);for(let e=0;e<16;e++)for(let i=0;i<16;i++){let s=0;for(let r=63;r>=0;r--){let o=n[Ve(i,r,e)];if(o){s=o;break}}t[e*16+i]=s}return t}var ry=n=>btoa(String.fromCharCode.apply(null,n)),oy=n=>Uint8Array.from(atob(n),t=>t.charCodeAt(0));var Aw=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],wu=class{constructor(t,e){this.reg=t,this.tops=new Map,this.tiles=new Map,this.portals=new Map,this.dirty=!1,this.rgb=[];for(let i of t.blocks)this.rgb[i.n]=Aw(i.colors.top);if(e&&e.tops)for(let i in e.tops)try{this.tops.set(i,oy(e.tops[i]))}catch{}if(e&&Array.isArray(e.portals))for(let i of e.portals)this.portals.set(i.x+","+i.z,i)}scan(t,e,i=4){let s=0;for(let[r,o]of t.chunks){if(s>=i)break;if(!o.vox||this.tops.has(r)&&!(e&&e.has(r)))continue;e&&e.delete(r);let a=sy(o.vox);this.tops.set(r,a),this.tiles.delete(r),this.dirty=!0,s++;let[h,c]=Lg(r);for(let[p,f]of[...this.portals])Math.floor(f.x/16)===h&&Math.floor(f.z/16)===c&&this.portals.delete(p);for(let p=0;p<256;p++){let f=this.reg.get(a[p]);if(f&&(f.interact==="portal"||f.interact==="shadow_portal")){let d=h*16+p%16,g=c*16+Math.floor(p/16);this.portals.set(d+","+g,{x:d,z:g,name:f.name_zh})}}}}tile(t){let e=this.tiles.get(t);if(e)return e;let i=this.tops.get(t);if(!i)return null;e=document.createElement("canvas"),e.width=e.height=16;let s=e.getContext("2d"),r=s.createImageData(16,16);for(let o=0;o<256;o++){let a=this.rgb[i[o]]||[239,235,221],h=o*4,c=.95+(o*2654435761>>>28)/16*.1;r.data[h]=a[0]*c,r.data[h+1]=a[1]*c,r.data[h+2]=a[2]*c,r.data[h+3]=i[o]?255:0}return s.putImageData(r,0,0),this.tiles.set(t,e),e}draw(t,e,i,s,r,o){t.imageSmoothingEnabled=!1;let a=e-r/2/s,h=i-o/2/s,c=e+r/2/s,p=i+o/2/s;for(let f=Math.floor(h/16);f<=Math.floor(p/16);f++)for(let d=Math.floor(a/16);d<=Math.floor(c/16);d++){let g=this.tile(gs(d,f));g&&t.drawImage(g,Math.round((d*16-a)*s),Math.round((f*16-h)*s),Math.ceil(16*s),Math.ceil(16*s))}return{x0:a,z0:h}}explored(t,e){return this.tops.has(gs(Math.floor(t/16),Math.floor(e/16)))}serialize(){let t={};for(let[e,i]of this.tops)t[e]=ry(i);return this.dirty=!1,{tops:t,portals:[...this.portals.values()]}}};function Md(n,t,e,i,s,r){let o=Math.atan2(-Math.cos(i),-Math.sin(i));n.save(),n.translate(t,e),n.rotate(o),n.fillStyle=r,n.strokeStyle="#EFEBDD",n.lineWidth=2,n.beginPath(),n.moveTo(s,0),n.lineTo(-s*.7,s*.65),n.lineTo(-s*.35,0),n.lineTo(-s*.7,-s*.65),n.closePath(),n.stroke(),n.fill(),n.restore()}var Ad={};yi(Ad,{ARENA_R:()=>Va,H0:()=>Qi,LAIR:()=>ts,findFrame:()=>wd,makeShadowTerrain:()=>Sd});var Qi=22,ts={x:0,z:40},Va=14;function Sd(n,t){let e=f=>t.num(f),i={stone:e("shadow_stone"),moss:e("shadow_moss"),vein:e("shadow_vein"),ore:e("dark_crystal_ore"),bedrock:e("bedrock"),frame:e("dark_crystal"),portal:e("shadow_portal"),bricks:e("shadow_bricks")},s=Zi(n+11),r=Zi(n+23),o=(f,d)=>f<d?1:f<d+8?1-(f-d)/8:0;function a(f,d){let g=Qi+Ps(s,f/64,d/64,3)*10,_=Math.max(o(Math.hypot(f-.5,d-.5),9),o(Math.hypot(f-ts.x,d-ts.z),Va+2));return g=g*(1-_)+Qi*_,Math.max(6,Math.min(54,Math.round(g)))}let h=new Set;for(let f=0;f<8;f++)h.add(Math.round(ts.x+Math.cos(f*Math.PI/4)*Va)+","+Math.round(ts.z+Math.sin(f*Math.PI/4)*Va));function c(f,d){let g=new Uint8Array(16384),_=f*16,m=d*16;for(let v=0;v<16;v++)for(let x=0;x<16;x++){let T=_+x,z=m+v,P=a(T,z),D=Math.hypot(T-.5,z-.5),N=Math.hypot(T-ts.x,z-ts.z);for(let L=0;L<=P;L++){let S=L===0?i.bedrock:L===P?i.moss:i.stone;if(S===i.stone){let R=ci(n,T,L,z);L<16&&R<.014?S=i.ore:R>.995&&(S=i.vein)}g[Ve(x,L,v)]=S}if(D>6&&Math.abs(r(T/30,z/30))<.035&&(g[Ve(x,P,v)]=i.vein),N<Va-1&&(g[Ve(x,P,v)]=(Math.floor(T)+Math.floor(z))%2?i.bricks:i.stone),h.has(T+","+z)){for(let L=P+1;L<=P+4;L++)g[Ve(x,L,v)]=i.bricks;g[Ve(x,P+5,v)]=i.vein}if(z===0&&T>=-1&&T<=2)for(let L=Qi+1;L<=Qi+5;L++){let S=T>=0&&T<=1&&L>=Qi+2&&L<=Qi+4;g[Ve(x,L,v)]=S?i.portal:i.frame}}return g}let p={x:1,y:Qi+1,z:2.5,stele:{x:1,y:Qi+1,z:10}};return{height:a,baseHeight:a,biomeOf:()=>"shadow",climate:()=>({t:0,u:0}),genChunk:c,findSpawn:()=>p,SEA:0,villages:{around:()=>[],chunk:()=>[]}}}function wd(n,t,e,i,s,r=o=>o===0){for(let o of[[1,0],[0,1]])for(let a=-2;a<=1;a++)for(let h=-4;h<=1;h++){let c=t+o[0]*a,p=i+o[1]*a,f=e+h,d=(m,v)=>[c+o[0]*m,f+v,p+o[1]*m],g=[];for(let m=0;m<2;m++)for(let v=0;v<3;v++)g.push(d(m,v));if(!g.every(m=>r(n(m[0],m[1],m[2]))))continue;let _=[];for(let m=0;m<3;m++)_.push(d(-1,m),d(2,m));for(let m=0;m<2;m++)_.push(d(m,-1),d(m,3));if(_.every(m=>n(m[0],m[1],m[2])===s)&&_.some(m=>m[0]===t&&m[1]===e&&m[2]===i))return g}return null}var Ga={};yi(Ga,{HOTBAR:()=>Ed,SIZE:()=>Au,add:()=>Sn,canAdd:()=>Er,count:()=>ui,craft:()=>Rd,craftable:()=>Tu,createInventory:()=>Ar,deserialize:()=>Eu,moveBetween:()=>Cd,moveSlot:()=>Td,remove:()=>Ls,serialize:()=>Ha,takeFromSlot:()=>hi});var Au=36,Ed=9;function Ar(n=36){return{slots:new Array(n).fill(null)}}function Sn(n,t,e,i=()=>64){let s=i(t);for(let r=0;r<n.slots.length&&e>0;r++){let o=n.slots[r];if(o&&o.id===t&&o.count<s){let a=Math.min(e,s-o.count);o.count+=a,e-=a}}for(let r=0;r<n.slots.length&&e>0;r++)if(!n.slots[r]){let o=Math.min(e,s);n.slots[r]={id:t,count:o},e-=o}return e}function ui(n,t){return n.slots.reduce((e,i)=>e+(i&&i.id===t?i.count:0),0)}function Ls(n,t,e){if(ui(n,t)<e)return!1;for(let i=n.slots.length-1;i>=0&&e>0;i--){let s=n.slots[i];if(s&&s.id===t){let r=Math.min(e,s.count);s.count-=r,e-=r,s.count||(n.slots[i]=null)}}return!0}function hi(n,t,e=1){let i=n.slots[t];if(!i||i.count<e)return null;i.count-=e;let s=i.id;return i.count||(n.slots[t]=null),s}function Td(n,t,e,i=()=>64){if(t===e)return;let s=n.slots[t],r=n.slots[e];if(s&&r&&s.id===r.id){let o=Math.min(s.count,i(s.id)-r.count);r.count+=o,s.count-=o,s.count||(n.slots[t]=null);return}n.slots[t]=r,n.slots[e]=s}function Er(n,t,e,i=()=>64){let s={slots:n.slots.map(r=>r&&{...r})};return Sn(s,t,e,i)===0}var Ha=n=>n.slots.map(t=>t?Number.isFinite(t.dur)?[t.id,t.count,t.dur]:[t.id,t.count]:0);function Eu(n,t=36){let e=Ar(t);return(n||[]).slice(0,t).forEach((i,s)=>{Array.isArray(i)&&typeof i[0]=="string"&&i[1]>0&&(e.slots[s]={id:i[0],count:i[1]|0},Number.isFinite(i[2])&&(e.slots[s].dur=i[2]))}),e}function Tu(n,t,e={}){if(t.blueprint&&!(e.owned&&e.owned.has(t.blueprint)))return{ok:!1,reason:"blueprint"};if(t.needs&&!(e.near&&e.near.has(t.needs)))return{ok:!1,reason:"needs"};for(let i in t.in)if(ui(n,i)<t.in[i])return{ok:!1,reason:"materials"};return{ok:!0}}function Rd(n,t,e=()=>64,i){let s=Tu(n,t,i||{near:new Set([t.needs]),owned:new Set([t.blueprint])});if(!s.ok)return s;let r=n.slots.map(o=>o&&{...o});for(let o in t.in)Ls(n,o,t.in[o]);return Sn(n,t.out.id,t.out.count,e)>0?(n.slots=r,{ok:!1,reason:"full"}):{ok:!0}}function Cd(n,t,e,i,s=()=>64){let r=n.slots[t],o=e.slots[i];if(r&&o&&r.id===o.id){let a=Math.min(r.count,s(r.id)-o.count);o.count+=a,r.count-=a,r.count||(n.slots[t]=null);return}n.slots[t]=o,e.slots[i]=r}function Ew(n=0){return{coins:n|0,earned:0,spent:0,owned:[]}}var Ro=(n,t)=>n.owned.includes(t),ay=(n,t)=>n?t?2:1:0;function fi(n,t){return t=Math.max(0,t|0),n.coins+=t,n.earned+=t,n.coins}function Tr(n,t){return t=Math.max(0,t|0),n.coins<t?!1:(n.coins-=t,n.spent+=t,!0)}function ly(n){return n.blocks.concat(n.items).filter(t=>t&&t.buy).map(t=>({id:t.id,name_zh:t.name_zh,qty:t.buy.qty||1,price:t.buy.price|0,locked:t.buy.locked||null})).concat((n.blueprints||[]).map(t=>({id:t.id,name_zh:t.name_zh,qty:1,price:t.price|0,locked:t.locked||null,blueprint:!0,desc:t.desc||""})))}function cy(n,t,e,i=()=>64){return e?e.locked?{ok:!1,reason:"locked"}:e.blueprint&&Ro(n,e.id)?{ok:!1,reason:"owned"}:n.coins<e.price?{ok:!1,reason:"coins"}:e.blueprint?(Tr(n,e.price),n.owned.push(e.id),{ok:!0}):Er(t,e.id,e.qty,i)?(Tr(n,e.price),Sn(t,e.id,e.qty,i),{ok:!0}):{ok:!1,reason:"full"}:{ok:!1,reason:"missing"}}var uy=n=>({coins:n.coins,earned:n.earned,spent:n.spent,owned:n.owned.slice()});function hy(n){let t=Ew(n&&n.coins);return n&&(t.earned=n.earned|0,t.spent=n.spent|0,t.owned=Array.isArray(n.owned)?n.owned.slice():[]),t}function dy(n){let t=()=>n&&n.KidsAuth,e=()=>n&&n.KidsCoins;return{loggedIn:()=>{try{return!!(t()&&t().isLoggedIn())}catch{return!1}},ready(){let i=e();return this.loggedIn()&&!!i&&typeof i.balance=="function"&&typeof i.spend=="function"},balance:()=>{try{let i=e().balance();return typeof i=="number"?i:null}catch{return null}},spend:(i,s)=>e().spend({amount:i,item:s}),report:i=>{try{e().report&&e().report(i)}catch{}}}}function py(n,{mode:t="local",member:e=null}={}){return t==="member"&&e&&e.ready()?{source:"member",balance:()=>e.balance()??0,earn:(s,r)=>(e.report({type:"game",item:r||"hero-world",correct:s,total:s}),e.balance()),canSpend:s=>(e.balance()??0)>=s,spend:async(s,r)=>{try{let o=await e.spend(s,r);return o&&o.ok?{ok:!0}:{ok:!1,reason:o&&o.reason||"coins"}}catch{return{ok:!1,reason:"offline"}}}}:{source:"local",balance:()=>n.coins,earn:s=>fi(n,s),canSpend:s=>n.coins>=s,spend:async s=>Tr(n,s)?{ok:!0}:{ok:!1,reason:"coins"}}}function my(){let n=()=>{};return{online:!1,join:()=>Promise.resolve({ok:!1,reason:"offline"}),leave:n,sendState:n,sendBlock:n,sendEmote:n,on:n}}var Ud={};yi(Ud,{createStory:()=>Id,currentMain:()=>Ld,dailyPicks:()=>gy,dailyProgress:()=>Nd,restartTutorial:()=>Pd,skipTutorial:()=>Ru,tick:()=>Dd});function Id(n){return n=n||{},{tut:n.tut||{step:0,base:null,done:!1},main:n.main|0,daily:n.daily||null}}function gy(n,t,e=3){let i=2166136261;for(let o of String(t))i=Math.imul(i^o.charCodeAt(0),16777619)>>>0;let s=n.map((o,a)=>a),r=[];for(;r.length<Math.min(e,n.length);)i=Math.imul(i^i>>>13,2654435761)>>>0,r.push(s.splice(i%s.length,1)[0]);return r.map(o=>n[o].id)}var Pd=n=>{n.tut={step:0,base:null,done:!1}},Ru=(n,t)=>{n.tut={step:t.tutorial.length,base:null,done:!0}},Ld=(n,t)=>t.main[n.main]||null;function Dd(n,t,e,i){let s=[];if(!n.tut.done){let r=t.tutorial[n.tut.step];r?(n.tut.base==null&&(n.tut.base=e(r.stat)),e(r.stat)-n.tut.base>=r.need&&(s.push({kind:"tut",q:r}),n.tut.step++,n.tut.base=null,n.tut.step>=t.tutorial.length&&(n.tut.done=!0))):n.tut.done=!0}for(;n.main<t.main.length&&e(t.main[n.main].stat)>=t.main[n.main].need;)s.push({kind:"main",q:t.main[n.main]}),n.main++;if(!n.daily||n.daily.date!==i){let r=gy(t.daily,i);n.daily={date:i,picks:r,base:Object.fromEntries(r.map(o=>{let a=t.daily.find(h=>h.id===o);return[o,e(a.stat)]})),done:[]}}for(let r of n.daily.picks){if(n.daily.done.includes(r))continue;let o=t.daily.find(a=>a.id===r);o&&e(o.stat)-n.daily.base[r]>=o.need&&(n.daily.done.push(r),s.push({kind:"daily",q:o}))}return s}var Nd=(n,t,e,i)=>{let s=t.daily.find(r=>r.id===i);return Math.min(s.need,Math.max(0,e(s.stat)-(n.daily&&n.daily.base[i]||0)))};var Xa=[{name_zh:"\u55AE\u5B57",modules:["words"],types:["zh2en","en2zh","zh2en-type"]},{name_zh:"\u55AE\u5B57\uFF0B\u6587\u6CD5",modules:["words","grammar"],types:["grammar-fill","zh2en-type","en2zh"]},{name_zh:"\u53E5\u578B\uFF0B\u7247\u8A9E",modules:["words","grammar","patterns","phrases"],types:["pattern-choose","phrase-fill","grammar-fill","zh2en-type"]}],Wa=100,yy={choice:25,typed:40},Cw=5,kd=100;function xy(){return{phase:0,hp:Wa,retry:[],done:!1}}function _y(n,t,e,i){if(n.done)return{done:!0};if(!t)return n.hp=Math.min(Wa,n.hp+Cw),i&&!n.retry.includes(i)&&n.retry.push(i),{ok:!1};i&&(n.retry=n.retry.filter(r=>r!==i));let s=e?yy.typed:yy.choice;return n.hp-=s,n.hp>0?{ok:!0,dmg:s}:n.phase<Xa.length-1?(n.phase++,n.hp=Wa,{ok:!0,dmg:s,phaseUp:n.phase}):(n.hp=0,n.done=!0,{ok:!0,dmg:s,done:!0})}var Fd=[{body:"#4A3A6B",belly:"#9C8AC8",wing:"#6B5A95"},{body:"#7A2E3A",belly:"#E09A7F",wing:"#A04A55"},{body:"#2E4A7A",belly:"#9CC4E8",wing:"#4A6EA8"}];function Pw(){let n=document.createElement("canvas");n.width=128,n.height=80;let t=n.getContext("2d");for(let i of[34,94])t.fillStyle="#EFEBDD",t.beginPath(),t.ellipse(i,36,22,24,0,0,7),t.fill(),t.fillStyle="#151714",t.beginPath(),t.arc(i+4,40,10,0,7),t.fill(),t.fillStyle="#EFEBDD",t.beginPath(),t.arc(i+8,35,3,0,7),t.fill();t.strokeStyle="#151714",t.lineWidth=4,t.beginPath(),t.arc(64,60,10,.2,Math.PI-.2),t.stroke();let e=new ei(n);return e.colorSpace=bn,e}function vy(){let n=new _n,t=[],e=(a,h)=>{let c=new zn({color:a});return c.userData.base=new De(a),c.userData.role=h,t.push(c),c},i=(a,h,c,p,f,d,g,_,m=n)=>{let v=new qe(new on(a,h,c),e(p,f));return v.position.set(d,g,_),m.add(v),v},s=Fd[0];i(2,1.4,2.8,s.body,"body",0,1.3,.2),i(1.6,.2,2.2,s.belly,"belly",0,.62,.2),i(.8,.8,1.2,s.body,"body",0,2,-1.4),i(1.3,1,1.3,s.body,"body",0,2.5,-2.2),i(.9,.4,.5,s.belly,"belly",0,2.2,-2.95);let r=new qe(new on(1.15,.72,.02),new zn({map:Pw(),transparent:!0}));r.position.set(0,2.62,-2.87),n.add(r);for(let a of[-1,1])i(.16,.42,.16,"#E0352B","accent",a*.42,3.18,-2.1),i(.4,.7,.4,s.wing,"wing",a*.7,.35,-.6),i(.4,.7,.4,s.wing,"wing",a*.7,.35,1);for(let a=0;a<3;a++)i(.22,.3,.3,"#E0352B","accent",0,2.12,-.6+a*.8);i(.7,.6,1.2,s.body,"body",0,1.1,2.1),i(.45,.4,1,s.body,"body",0,.95,3.1),i(.6,.12,.6,"#E0352B","accent",0,.95,3.75);let o=[-1,1].map(a=>{let h=new _n;return h.position.set(a*1,1.9,.2),n.add(h),i(2.4,.14,1.6,s.wing,"wing",a*1.2,0,0,h).rotation.x=-.55,i(2.4,.16,.16,"#E0352B","accent",a*1.2,.44,-.68,h),h});return n.userData={wings:o,mats:t,hitT:0},n.scale.setScalar(1.15),n}function by(n,t,e,i=.9){let s=n.userData;s.hitT=Math.max(0,s.hitT-e),s.wings[0].rotation.z=.25+Math.sin(t*3)*.45,s.wings[1].rotation.z=-s.wings[0].rotation.z,n.scale.setScalar(1.15*(1+s.hitT*.3));for(let r of s.mats)r.color.copy(r.userData.base).multiplyScalar(s.hitT>0?1.4:i)}function My(n,t){let e=Fd[Math.min(Fd.length-1,t)];for(let i of n.userData.mats)e[i.userData.role]&&i.userData.base.set(e[i.userData.role])}function Lw(){return new Map}function Sy(n,t,e,i){let s=n.get(t);s||(s=new Map,n.set(t,s)),s.set(e,i)}function Od(n){let t=new Array(n.size*2),e=0;for(let[i,s]of n)t[e++]=i,t[e++]=s;return t}function Dw(n){let t=new Map;for(let e=0;e+1<(n||[]).length;e+=2)t.set(n[e]|0,n[e+1]|0);return t}function wy(n){let t=Lw();for(let e in n||{})t.set(e,Dw(n[e]));return t}var Cu=16;var MR=18;var Ds=32;function Ay(n){let t=n>>>0||7;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Rn=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],Ft=(n,t=1,e=1)=>`rgba(${Math.round(Math.min(255,n[0]*t))},${Math.round(Math.min(255,n[1]*t))},${Math.round(Math.min(255,n[2]*t))},${e})`;function Nw(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}function ge(n,t){n.beginPath(),n.moveTo(t[0][0],t[0][1]);for(let e=1;e<t.length;e++)n.lineTo(t[e][0],t[e][1]);n.closePath(),n.fill()}function xs(n,t,e,i,s){let r=3+Math.floor(t()*2),o=[];for(let a=0;a<r;a++){let h=a/r*Math.PI*2+t()*.8;o.push([e+Math.cos(h)*s*(.6+t()*.5),i+Math.sin(h)*s*(.6+t()*.5)])}ge(n,o)}var Uw=new Set(["flower","tallgrass","fern","deadbush","mushroom","ladder","door_open","wheat","rail","scaffold"]);function kw(n,t){let e=Rn(t.color),i=Ay(Nw(t.block+t.face)),s=Ds;if(Uw.has(t.pattern)){Fw(n,t,e,i,s);return}let r=1;t.pattern==="stained"?r=.5:t.pattern==="glass"?r=.22:t.pattern==="water"?r=.72:t.pattern==="ice"&&(r=.78),n.fillStyle=Ft(e,1,r),n.fillRect(0,0,s,s);let o=t.pattern,a=t.accent?Rn(t.accent):null;if(o==="grass"&&t.face==="top"){n.fillStyle=Ft(e,1.12);for(let f=0;f<4;f++)xs(n,i,i()*s,i()*s,5+i()*4)}if(o==="snow"&&t.face==="top"){n.fillStyle=Ft(e,.96);for(let f=0;f<4;f++)xs(n,i,i()*s,i()*s,4+i()*4)}if((o==="grass"||o==="snow")&&t.face==="side"){let f=Rn(t.top);n.fillStyle=Ft(f);let d=[[0,0],[s,0]];for(let g=s;g>=0;g-=4)d.push([g,8+Math.round(i()*5)]);ge(n,d)}if(o==="stone"||o==="bedrock")for(let f=0;f<5;f++)n.fillStyle=Ft(e,i()<.5?.9:1.08),xs(n,i,i()*s,i()*s,4+i()*6);if(o==="ore"){for(let f=0;f<4;f++)n.fillStyle=Ft(e,.92),xs(n,i,i()*s,i()*s,5);n.fillStyle=Ft(a);for(let f=0;f<5;f++)xs(n,i,5+i()*(s-10),5+i()*(s-10),2.5+i()*2.5)}if(o==="sand")for(let f=0;f<26;f++)n.fillStyle=Ft(e,i()<.5?.92:1.05),n.fillRect(Math.floor(i()*s),Math.floor(i()*s),2,2);if(o==="log"&&t.face==="side")for(let f=3;f<s;f+=7)n.fillStyle=Ft(e,.82),n.fillRect(f,0,2,s);if(o==="log"&&t.face!=="side"&&(n.fillStyle=Ft(e,.85),n.fillRect(6,6,s-12,s-12),n.fillStyle=Ft(e,1.05),n.fillRect(11,11,s-22,s-22)),o==="leaves")for(let f=0;f<9;f++)n.fillStyle=Ft(e,i()<.5?.78:1.15),xs(n,i,i()*s,i()*s,3+i()*4);if(o==="planks"||o==="table"&&t.face==="bottom"){for(let f=7;f<s;f+=8)n.fillStyle=Ft(e,.78),n.fillRect(0,f,s,1);n.fillStyle=Ft(e,.85),n.fillRect(12,0,1,7),n.fillRect(22,8,1,7),n.fillRect(6,16,1,7),n.fillRect(18,24,1,8)}if(o==="table"&&t.face==="top"&&(n.fillStyle=Ft(e,.8),n.fillRect(s/2-1,3,2,s-6),n.fillRect(3,s/2-1,s-6,2)),o==="table"&&t.face==="side"&&(n.fillStyle=Ft(e,.7),n.fillRect(6,10,7,14),n.fillStyle=Ft([185,182,174]),ge(n,[[18,10],[27,12],[25,15],[19,14]]),n.fillStyle=Ft(e,.6),n.fillRect(21,14,2,10)),o==="glass"&&(n.fillStyle="rgba(255,255,255,0.45)",ge(n,[[6,24],[9,24],[24,9],[24,6]])),o==="water"){n.fillStyle=Ft(e,1.18,.72);for(let f=6;f<s;f+=10)n.fillRect(4+Math.floor(i()*10),f,10,2)}if(o==="gold"&&(n.fillStyle=Ft(e,1.15),ge(n,[[0,0],[s,0],[0,s]]),n.fillStyle=Ft(e,.9),ge(n,[[s,s],[s,8],[8,s]])),o==="lamp"&&(t.face==="side"?(n.fillStyle=Ft(Rn("#F3E3B5")),n.fillRect(7,6,s-14,s-12),n.fillStyle=Ft(e,.85),n.fillRect(0,0,s,3),n.fillRect(0,s-3,s,3)):t.face==="top"&&(n.fillStyle=Ft(e,1.05),n.fillRect(8,8,s-16,s-16))),o==="torch"&&(n.clearRect(0,0,s,s),t.face==="side"?(n.fillStyle=Ft(Rn("#8C6640")),n.fillRect(13,0,6,s),n.fillStyle=Ft(Rn("#F2C46B")),n.fillRect(13,0,6,8),n.fillStyle=Ft(a),n.fillRect(14,0,4,4)):(n.fillStyle=Ft(Rn(t.face==="top"?"#F2C46B":"#8C6640")),n.fillRect(12,12,8,8))),o==="bed"&&(t.face==="top"?(n.fillStyle=Ft(a),n.fillRect(0,0,s,10),n.fillStyle=Ft(e,.85),n.fillRect(0,10,s,3)):t.face==="side"&&(n.fillStyle=Ft(Rn("#E0352B")),n.fillRect(0,0,s,14),n.fillStyle=Ft(a),n.fillRect(0,0,9,14))),o==="wool")for(let f=0;f<7;f++)n.fillStyle=Ft(e,i()<.5?.94:1.04),xs(n,i,i()*s,i()*s,4+i()*4);if(o==="portal"&&(n.fillStyle=Ft(a),n.fillRect(5,5,s-10,s-10),n.fillStyle=Ft(a,1.3),ge(n,[[s/2,8],[s-9,s/2],[s/2,s-8],[9,s/2]]),n.fillStyle=Ft(Rn("#EFEBDD"),1,.8),ge(n,[[s/2,12],[s-13,s/2],[s/2,s-12],[13,s/2]]),n.fillStyle=Ft(a),n.fillRect(s/2-3,s/2-3,6,6)),o==="sandstone")for(let f=8;f<s;f+=9)n.fillStyle=Ft(e,.9),n.fillRect(0,f,s,2);if(o==="cactus")if(t.face==="side"){for(let f=4;f<s;f+=8)n.fillStyle=Ft(e,.82),n.fillRect(f,0,2,s);n.fillStyle=Ft(Rn("#EFEBDD"),1,.7);for(let f=0;f<6;f++)n.fillRect(Math.floor(i()*s),Math.floor(i()*s),2,2)}else n.fillStyle=Ft(e,.85),n.fillRect(6,6,s-12,s-12);if(o==="bamboo")if(t.face==="side"){n.fillStyle=Ft(e,.8),n.fillRect(0,0,5,s),n.fillRect(s-5,0,5,s),n.fillStyle=Ft(e,1.25);for(let f of[9,24])n.fillRect(0,f,s,3)}else n.fillStyle=Ft(e,1.2),n.fillRect(8,8,s-16,s-16);if(o==="snowblock")for(let f=0;f<5;f++)n.fillStyle=Ft(e,i()<.5?.94:1.03),xs(n,i,i()*s,i()*s,4+i()*5);if(o==="ice"&&(n.fillStyle="rgba(255,255,255,0.4)",ge(n,[[4,22],[8,22],[22,6],[18,6]])),o==="stained"&&(n.fillStyle="rgba(255,255,255,0.35)",ge(n,[[6,24],[9,24],[24,9],[24,6]])),o==="paper"&&(n.fillStyle=Ft(e,1.1),ge(n,[[0,0],[s,0],[0,s*.7]]),n.fillStyle=Ft(e,.92),ge(n,[[s,s],[s*.45,s],[s,s*.4]])),o==="stonebricks"||o==="mossy"&&t.block.includes("bricks")||o==="cracked"){n.fillStyle=Ft(e,.78);for(let f=0;f<s;f+=8){n.fillRect(0,f+7,s,1);let d=f/8%2?0:8;for(let g=d;g<s;g+=16)n.fillRect(g,f,1,8)}}if(o==="mossy"){n.fillStyle=Ft(a);for(let f=0;f<6;f++)xs(n,i,i()*s,i()*s,3+i()*4)}if(o==="cracked"&&(n.fillStyle=Ft(e,.6),ge(n,[[4,2],[12,14],[10,15],[3,4]]),ge(n,[[20,18],[29,30],[27,31],[19,20]])),o==="chiseled"&&(n.fillStyle=Ft(e,.8),n.fillRect(5,5,s-10,s-10),n.fillStyle=Ft(e,1.08),n.fillRect(9,9,s-18,s-18),n.fillStyle=Ft(e,.85),n.fillRect(13,13,s-26,s-26)),o==="smooth"&&(n.fillStyle=Ft(e,.9),n.fillRect(0,s/2,s,1)),o==="polished"&&(n.fillStyle=Ft(e,1.08),ge(n,[[0,0],[s*.6,0],[0,s*.6]])),o==="bricks"){n.fillStyle=Ft(Rn("#D9CBB5"));for(let f=0;f<s;f+=8){n.fillRect(0,f+6,s,2);let d=f/8%2?0:8;for(let g=d;g<s;g+=16)n.fillRect(g,f,2,6)}}if(o==="checker"&&(n.fillStyle=Ft(a),n.fillRect(0,0,s/2,s/2),n.fillRect(s/2,s/2,s/2,s/2)),o==="bookshelf"&&t.face==="side"){let f=["#C2443A","#4D6A99","#5E8B4E","#E1C04F","#7A5C8E","#D99AA5"];for(let d of[3,18]){let g=3;for(;g<s-4;){let _=3+Math.floor(i()*3);n.fillStyle=f[Math.floor(i()*f.length)],n.fillRect(g,d+Math.floor(i()*3),_,11),g+=_+1}}n.fillStyle=Ft(e,.7),n.fillRect(0,15,s,2)}if(o==="bookshelf"&&t.face!=="side")for(let f=7;f<s;f+=8)n.fillStyle=Ft(e,.8),n.fillRect(0,f,s,1);if(o==="hay")if(t.face==="side"){for(let f=3;f<s;f+=5)n.fillStyle=Ft(e,.88),n.fillRect(f,0,1,s);n.fillStyle=Ft(Rn("#8C6640")),n.fillRect(0,9,s,2),n.fillRect(0,21,s,2)}else n.fillStyle=Ft(e,.9),n.fillRect(8,8,s-16,s-16);if(o==="barrel")if(t.face==="side"){for(let f=5;f<s;f+=6)n.fillStyle=Ft(e,.85),n.fillRect(f,0,1,s);n.fillStyle=Ft(Rn("#3B3D3A")),n.fillRect(0,5,s,2),n.fillRect(0,s-7,s,2)}else n.fillStyle=Ft(e,.85),n.beginPath(),n.arc(s/2,s/2,11,0,7),n.fill(),n.fillStyle=Ft(e,1.05),n.beginPath(),n.arc(s/2,s/2,7,0,7),n.fill();if(o==="crate"&&(n.fillStyle=Ft(e,.78),n.fillRect(0,0,s,4),n.fillRect(0,s-4,s,4),n.fillRect(0,0,4,s),n.fillRect(s-4,0,4,s),ge(n,[[4,s-7],[s-7,4],[s-4,7],[7,s-4]])),o==="door"){for(let f=7;f<s;f+=8)n.fillStyle=Ft(e,.85),n.fillRect(f,0,1,s);n.fillStyle=Ft(Rn("#EFEBDD"),1,.9),n.fillRect(8,5,6,7),n.fillRect(18,5,6,7),n.fillStyle=Ft(Rn("#26302A")),n.fillRect(24,17,3,3)}if(o==="lantern"&&(t.face==="side"?(n.fillStyle=Ft(a),n.fillRect(0,0,s,5),n.fillRect(0,s-5,s,5),n.fillRect(0,0,5,s),n.fillRect(s-5,0,5,s)):(n.fillStyle=Ft(e),n.fillRect(0,0,s,s),n.fillStyle=Ft(Rn("#F2C46B")),n.fillRect(12,12,8,8))),o==="chest"){for(let f=7;f<s;f+=8)n.fillStyle=Ft(e,.85),n.fillRect(0,f,s,1);t.face==="side"&&(n.fillStyle=Ft(a),n.fillRect(0,11,s,3),n.fillStyle=Ft(Rn("#D9A63A")),n.fillRect(s/2-3,10,6,7))}if(o==="farmland"&&t.face==="top")for(let f=3;f<s;f+=6)n.fillStyle=Ft(e,.72),n.fillRect(0,f,s,2);if(o==="furnace"){for(let f=0;f<4;f++)n.fillStyle=Ft(e,i()<.5?.9:1.08),xs(n,i,i()*s,i()*s,4+i()*5);t.face==="side"?(n.fillStyle=Ft(a),n.fillRect(8,15,s-16,11),n.fillStyle=Ft(Rn("#E0352B"),1,.85),ge(n,[[11,26],[s/2,18],[s-11,26]])):(n.fillStyle=Ft(e,.8),n.fillRect(9,9,s-18,s-18))}o==="stele"&&t.face==="side"&&(n.fillStyle=Ft(e,1.12),n.fillRect(5,4,s-10,s-8),n.fillStyle=Ft(a),ge(n,[[s/2,8],[s/2+6,s/2],[s/2,s-8],[s/2-6,s/2]]));let h=n.getImageData(0,0,s,s),c=h.data;for(let f=0;f<c.length;f+=4){let d=1+(i()-.5)*.09;c[f]=Math.min(255,c[f]*d),c[f+1]=Math.min(255,c[f+1]*d),c[f+2]=Math.min(255,c[f+2]*d)}n.putImageData(h,0,0);let p=o==="glass"?"rgba(207,227,223,0.75)":"rgba(20,24,20,0.13)";n.fillStyle=p,n.fillRect(0,0,s,2),n.fillRect(0,s-2,s,2),n.fillRect(0,2,2,s-4),n.fillRect(s-2,2,2,s-4),o!=="glass"&&o!=="water"&&(n.fillStyle="rgba(20,24,20,0.06)",n.fillRect(2,2,s-4,2),n.fillRect(2,s-4,s-4,2))}function Ey(n){let t=document.createElement("canvas");t.width=t.height=Ds*Cu;let e=t.getContext("2d",{willReadFrequently:!0}),i=[];return n.tiles.forEach((s,r)=>{let o=document.createElement("canvas");o.width=o.height=Ds;let a=o.getContext("2d",{willReadFrequently:!0});kw(a,s),e.drawImage(o,r%Cu*Ds,Math.floor(r/Cu)*Ds),i[r]=o}),{canvas:t,tileCanvas:i}}function Ty(n,t){let e={};for(let i of n.blocks){if(!i.n)continue;let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d");if(i.shape==="pole"){r.drawImage(t.tileCanvas[i.tile.side],14,2,20,44),e[i.id]=s.toDataURL();continue}if(i.shape==="cross"||i.pattern==="ladder"||i.pattern==="door_open"||i.pattern==="rail"){r.drawImage(t.tileCanvas[i.tile.side],4,4,40,40),e[i.id]=s.toDataURL();continue}if(i.shape==="torch"){r.fillStyle="#8C6640",r.fillRect(21,16,6,28),r.fillStyle="#F2C46B",ge(r,[[18,18],[24,4],[30,18],[24,22]]),r.fillStyle="#E0352B",ge(r,[[21,16],[24,9],[27,16]]),e[i.id]=s.toDataURL();continue}let o=t.tileCanvas,a=1/Ds,h=(c,p,f,d,g,_,m,v)=>{r.setTransform(p*a,f*a,d*a,g*a,_,m),r.drawImage(o[c],0,0),v&&(r.fillStyle=`rgba(20,24,20,${v})`,r.fillRect(0,0,Ds,Ds))};h(i.tile.top,20,10,-20,10,24,4,0),h(i.tile.side,20,10,0,22,4,14,.12),h(i.tile.side,20,-10,0,22,24,24,.26),e[i.id]=s.toDataURL()}for(let i of n.items){let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d"),o=i.icon,a=i.color,h="#8C6640";if(r.save(),r.translate(24,24),o==="lump")r.fillStyle=a,ge(r,[[-14,4],[-8,-12],[6,-14],[15,-2],[10,12],[-6,14]]),r.fillStyle="rgba(255,255,255,.18)",ge(r,[[-8,-12],[6,-14],[2,-4]]);else if(o==="ingot")r.fillStyle=a,ge(r,[[-18,8],[-10,-6],[12,-6],[18,8]]),r.fillStyle="rgba(255,255,255,.3)",ge(r,[[-10,-6],[12,-6],[9,-1],[-8,-1]]),r.fillStyle="rgba(0,0,0,.12)",r.fillRect(-18,8,36,4);else if(o==="hide")r.fillStyle=a,ge(r,[[-15,-10],[-6,-15],[8,-13],[16,-6],[13,12],[0,15],[-14,10]]),r.fillStyle="rgba(0,0,0,.14)",ge(r,[[-6,-4],[6,-6],[4,6],[-5,5]]);else if(o==="feather")r.rotate(-Math.PI/4),r.fillStyle=a,ge(r,[[0,-20],[7,-6],[5,10],[0,14],[-5,10],[-7,-6]]),r.fillStyle="#B9B6AE",r.fillRect(-1,-14,2,32);else if(o==="seeds"){r.fillStyle=a;for(let[c,p]of[[-6,-4],[3,-8],[6,3],[-3,6],[-9,6]])r.beginPath(),r.ellipse(c,p,3,2,.6,0,7),r.fill()}else if(o==="wheat"){r.rotate(-Math.PI/4),r.fillStyle="#B89A4A",r.fillRect(-1,-6,2,24),r.fillStyle=a;for(let c=0;c<4;c++)ge(r,[[0,-18+c*5],[-5,-14+c*5],[0,-12+c*5]]),ge(r,[[0,-18+c*5],[5,-14+c*5],[0,-12+c*5]])}else if(o==="bread"){r.fillStyle=a,r.beginPath(),r.ellipse(0,2,17,10,-.2,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.25)";for(let c of[-8,0,8])r.fillRect(c-1,-6,3,8)}else if(o==="armor_helmet")r.fillStyle=a,ge(r,[[-14,6],[-14,-6],[-6,-14],[6,-14],[14,-6],[14,6],[8,6],[8,-2],[-8,-2],[-8,6]]);else if(o==="armor_chest")r.fillStyle=a,ge(r,[[-16,-12],[-6,-16],[0,-10],[6,-16],[16,-12],[12,-2],[10,16],[-10,16],[-12,-2]]);else if(o==="armor_legs")r.fillStyle=a,ge(r,[[-12,-16],[12,-16],[12,16],[3,16],[0,-4],[-3,16],[-12,16]]);else if(o==="armor_boots")r.fillStyle=a,ge(r,[[-16,-4],[-8,-4],[-8,8],[-2,12],[-2,16],[-16,16]]),ge(r,[[2,-4],[10,-4],[10,8],[16,12],[16,16],[2,16]]);else if(o==="dye")r.fillStyle=a,r.beginPath(),r.arc(-2,2,12,0,7),r.fill(),r.beginPath(),r.arc(9,-8,5,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.25)",r.beginPath(),r.arc(-6,-2,4,0,7),r.fill();else if(o==="apple")r.fillStyle=a,r.beginPath(),r.arc(-4,3,11,0,7),r.arc(5,3,11,0,7),r.fill(),r.fillStyle="#8C6640",r.fillRect(-1,-14,3,8),r.fillStyle="#3E6B3A",ge(r,[[2,-10],[12,-15],[9,-6]]),r.fillStyle="rgba(255,255,255,.3)",r.beginPath(),r.arc(-8,-1,3,0,7),r.fill();else if(o==="fish")r.fillStyle=a,r.beginPath(),r.ellipse(-3,0,14,8,0,0,7),r.fill(),ge(r,[[9,0],[19,-9],[19,9]]),r.fillStyle="rgba(255,255,255,.25)",ge(r,[[-12,-3],[2,-7],[-2,-1]]),r.fillStyle="#26302A",r.beginPath(),r.arc(-10,-2,2,0,7),r.fill();else if(o==="rod")r.strokeStyle=a,r.lineWidth=4,r.beginPath(),r.moveTo(-16,17),r.lineTo(14,-16),r.stroke(),r.strokeStyle="#26302A",r.lineWidth=1,r.beginPath(),r.moveTo(14,-16),r.lineTo(14,8),r.stroke(),r.fillStyle="#E0352B",r.beginPath(),r.arc(14,10,4,0,7),r.fill();else if(o==="boat")r.fillStyle=a,ge(r,[[-19,-3],[19,-3],[13,10],[-13,10]]),r.fillStyle="rgba(0,0,0,.2)",ge(r,[[-15,-3],[15,-3],[13,1],[-13,1]]),r.fillStyle=h,r.fillRect(-2,-14,3,11);else if(o==="minecart"){r.fillStyle=a,ge(r,[[-16,-10],[16,-10],[13,8],[-13,8]]),r.fillStyle="rgba(0,0,0,.25)",ge(r,[[-12,-10],[12,-10],[11,-5],[-11,-5]]),r.fillStyle="#26302A";for(let c of[-8,8])r.beginPath(),r.arc(c,10,4,0,7),r.fill()}else if(o==="saddle")r.fillStyle=a,ge(r,[[-16,-2],[-10,-10],[-2,-6],[6,-12],[16,-4],[12,8],[-12,8]]),r.fillStyle="#26302A",r.fillRect(-2,8,4,9),r.fillStyle="#D9A63A",r.fillRect(-4,15,8,3);else if(o==="paper"){r.fillStyle=a,ge(r,[[-13,-16],[11,-17],[14,15],[-12,16]]),r.fillStyle="rgba(20,24,20,.16)";for(let c=0;c<4;c++)r.fillRect(-8,-9+c*6,16,2)}else o==="book"?(r.fillStyle=a,ge(r,[[-15,-15],[13,-17],[15,15],[-13,17]]),r.fillStyle="#EFEBDD",ge(r,[[10,-14],[14,-14],[15,13],[11,14]]),r.fillStyle="#E1C04F",ge(r,[[-8,-6],[6,-7],[6,-2],[-8,-1]])):o==="bow"?(r.strokeStyle=a,r.lineWidth=4,r.beginPath(),r.arc(-10,-10,24,-.15,Math.PI/2+.15),r.stroke(),r.strokeStyle="#EFEBDD",r.lineWidth=1.5,r.beginPath(),r.moveTo(13,-14),r.lineTo(-14,13),r.stroke()):o==="arrow"?(r.rotate(-Math.PI/4),r.fillStyle="#8C6640",r.fillRect(-1.5,-14,3,30),r.fillStyle=a,ge(r,[[0,-22],[6,-13],[-6,-13]]),r.fillStyle="#F4EFE2",ge(r,[[-1,10],[-7,18],[-1,16]]),ge(r,[[1,10],[7,18],[1,16]])):o==="meat"?(r.fillStyle=a,r.beginPath(),r.ellipse(-3,2,13,10,-.4,0,7),r.fill(),r.fillStyle="#EFEBDD",r.fillRect(7,-12,5,12),r.beginPath(),r.arc(11,-13,4,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.22)",r.beginPath(),r.ellipse(-7,-1,5,3,-.4,0,7),r.fill()):o==="gem"?(r.fillStyle=a,ge(r,[[0,-16],[14,-4],[0,16],[-14,-4]]),r.fillStyle="rgba(255,255,255,.35)",ge(r,[[0,-16],[14,-4],[0,-2]])):o==="robot"?(r.fillStyle="#26302A",r.fillRect(-1,-21,2,8),r.fillStyle="#E0352B",r.beginPath(),r.arc(0,-21,3,0,7),r.fill(),r.fillStyle=a,r.fillRect(-14,-13,28,22),r.fillStyle="rgba(255,255,255,.25)",r.fillRect(-14,-13,28,4),r.fillStyle="#26302A",r.fillRect(-9,-6,6,6),r.fillRect(3,-6,6,6),r.fillRect(-5,3,10,2),r.fillStyle="#8C8A84",r.fillRect(-10,10,20,8)):(r.rotate(-Math.PI/4),r.fillStyle=o==="stick"?a:h,r.fillRect(-3,-14,6,32),r.fillStyle=a,o==="pickaxe"&&(r.beginPath(),r.moveTo(-16,-14),r.quadraticCurveTo(0,-24,16,-14),r.lineTo(14,-9),r.quadraticCurveTo(0,-17,-14,-9),r.closePath(),r.fill()),o==="axe"&&ge(r,[[2,-18],[15,-14],[15,-2],[2,-6]]),o==="shovel"&&ge(r,[[-7,-22],[7,-22],[8,-10],[0,-5],[-8,-10]]),o==="hoe"&&r.fillRect(-3,-18,14,5),o==="sword"&&(r.fillRect(-4,-24,8,30),ge(r,[[-4,-24],[0,-30],[4,-24]]),r.fillStyle=h,r.fillRect(-9,6,18,4)));r.restore(),e[i.id]=s.toDataURL()}for(let i of n.blueprints||[]){let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d");r.fillStyle="#26302A",ge(r,[[6,10],[40,6],[42,38],[8,42]]),r.fillStyle="rgba(239,235,221,.55)";for(let o=0;o<4;o++)r.fillRect(12,14+o*7,24,2);r.fillStyle=i.id==="bp_diamond"?"#6FC7C0":"#D8D4CA",ge(r,[[28,26],[36,30],[30,38],[24,32]]),e[i.id]=s.toDataURL()}return e}function Ry(){let n=Ay(99),t=[],e=[];for(let i=0;i<4;i++){let s=document.createElement("canvas");s.width=s.height=Ds;let r=s.getContext("2d");i&&r.drawImage(e[i-1],0,0),r.fillStyle="rgba(21,23,20,0.55)";for(let o=0;o<3+i*2;o++){let a=6+n()*20,h=6+n()*20,c=n()*Math.PI;ge(r,[[a,h],[a+Math.cos(c)*9,h+Math.sin(c)*9],[a+Math.cos(c+.3)*6,h+Math.sin(c+.3)*6]])}e.push(s),t.push(s)}return t}function Fw(n,t,e,i,s){n.clearRect(0,0,s,s);let r=t.pattern,o=t.accent?Rn(t.accent):e,a=(h,c,p)=>{n.fillStyle=p,n.fillRect(h,s-c,2,c)};if(r==="flower"){a(15,18,Ft(e)),n.fillStyle=Ft(e,1.1),ge(n,[[16,26],[9,20],[15,22]]),ge(n,[[17,24],[24,18],[18,21]]),n.fillStyle=Ft(o);for(let h=0;h<5;h++){let c=h/5*Math.PI*2;ge(n,[[16,9],[16+Math.cos(c)*7,9+Math.sin(c)*7],[16+Math.cos(c+.6)*7,9+Math.sin(c+.6)*7]])}n.fillStyle=Ft(Rn("#E1C04F")),n.fillRect(14,7,4,4)}else if(r==="tallgrass"||r==="fern")for(let h=0;h<6;h++){let c=4+h*4+Math.floor(i()*2),p=14+Math.floor(i()*14);n.fillStyle=Ft(e,i()<.5?.9:1.1),ge(n,[[c,s],[c+3,s],[c+1+(r==="fern"?2:0),s-p]])}else if(r==="deadbush")n.strokeStyle=Ft(e),n.lineWidth=2,n.beginPath(),n.moveTo(16,s),n.lineTo(16,18),n.lineTo(9,10),n.moveTo(16,20),n.lineTo(24,11),n.moveTo(16,24),n.lineTo(7,19),n.stroke();else if(r==="mushroom")n.fillStyle=Ft(e),n.fillRect(14,18,4,14),n.fillStyle=Ft(o),ge(n,[[6,19],[10,11],[16,8],[22,11],[26,19]]),n.fillStyle=Ft(Rn("#EFEBDD")),n.fillRect(12,13,3,2),n.fillRect(19,15,2,2);else if(r==="ladder"){n.fillStyle=Ft(e),n.fillRect(5,0,3,s),n.fillRect(s-8,0,3,s),n.fillStyle=Ft(e,1.12);for(let h=3;h<s;h+=7)n.fillRect(5,h,s-10,3)}else if(r==="scaffold")n.fillStyle=Ft(e,.82),n.fillRect(0,0,4,s),n.fillRect(s-4,0,4,s),n.fillStyle=Ft(e),n.fillRect(0,0,s,4),n.fillRect(0,s-4,s,4),n.fillStyle=Ft(e,1.1),ge(n,[[3,s-6],[s-6,3],[s-3,6],[6,s-3]]);else if(r==="wheat"){let h=Number(t.block.split("_")[1])||0,c=[8,14,21,28][h];for(let p=0;p<5;p++){let f=5+p*5;n.fillStyle=Ft(e),n.fillRect(f,s-c,2,c),h===3&&(n.fillStyle=Ft(o),ge(n,[[f-2,s-c+9],[f+1,s-c-1],[f+4,s-c+9]]))}}else if(r==="rail"){let h=(t.block.match(/_(ew|ne|nw|se|sw)$/)||[0,"ns"])[1],c={ns:0,ew:1,ne:0,se:1,sw:2,nw:3}[h];n.save(),n.translate(s/2,s/2),n.rotate(c*Math.PI/2),n.translate(-s/2,-s/2);let p=Ft(Rn("#8C6640")),f=Ft(e),d=s*.33,g=s*.67;if(h==="ns"||h==="ew"){n.fillStyle=p;for(let _=2;_<s;_+=6)n.fillRect(4,_,s-8,3);n.fillStyle=f,n.fillRect(d-1.5,0,3,s),n.fillRect(g-1.5,0,3,s),t.accent&&(n.fillStyle=Ft(o),n.fillRect(s/2-1.5,3,3,s-6))}else{n.strokeStyle=p,n.lineWidth=3;for(let _=0;_<5;_++){let m=Math.PI/2+(_+.5)/5*Math.PI/2;n.beginPath(),n.moveTo(s+Math.cos(m)*(s-g-4),Math.sin(m)*(s-g-4)),n.lineTo(s+Math.cos(m)*(s-d+4),Math.sin(m)*(s-d+4)),n.stroke()}n.strokeStyle=f;for(let _ of[s-d,s-g])n.beginPath(),n.arc(s,0,_,Math.PI/2,Math.PI),n.stroke()}n.restore()}else r==="door_open"&&(n.fillStyle=Ft(e),n.fillRect(0,0,s,3),n.fillRect(0,s-3,s,3),n.fillRect(0,0,3,s),n.fillRect(s-3,0,3,s))}var Cy=`attribute float light; attribute vec2 lt; varying vec2 vUv; varying float vL; varying vec2 vLt; varying float vD;
void main(){ vUv=uv; vL=light; vLt=lt; vec4 mv=modelViewMatrix*vec4(position,1.0); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,Iy=`uniform sampler2D uAtlas; uniform float uDay; uniform vec3 uFog; uniform float uNear; uniform float uFar;
varying vec2 vUv; varying float vL; varying vec2 vLt; varying float vD;
void main(){ vec4 t=texture2D(uAtlas,vUv); if(t.a<0.04) discard;
 vec3 tint=vec3(1.0); float l;
 if(vL>1.5){ l=1.12; } else {
  float sky=vLt.x*mix(0.35,1.0,uDay), bl=vLt.y;
  l=vL*mix(0.16,1.0,max(sky,bl)); l=floor(l*5.0+0.5)/5.0; l=max(l,0.08);
  tint=mix(vec3(1.0),vec3(1.12,0.97,0.8),step(sky,bl)*bl);
 }
 float f=smoothstep(uNear,uFar,vD); gl_FragColor=vec4(mix(t.rgb*l*tint,uFog,f), t.a); }`;function Ow(n,t){let e=Is(n),i=Is(t),s=[[e,i]];for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){if(!o&&!r)continue;let a=(e+o)*16,h=(i+r)*16,c=n<a?a-n:n>=a+16?n-(a+16-1):0,p=t<h?h-t:t>=h+16?t-(h+16-1):0;Math.max(c,p)<=14&&s.push([e+o,i+r])}return s}function Ly(n){let t=new ei(n);t.magFilter=Fn,t.minFilter=Fn,t.generateMipmaps=!1;let e={uAtlas:{value:t},uDay:{value:1},uFog:{value:new lt(.94,.92,.87)},uNear:{value:30},uFar:{value:60}},i=new ni({uniforms:e,vertexShader:Cy,fragmentShader:Iy}),s=new ni({uniforms:e,vertexShader:Cy,fragmentShader:Iy,transparent:!0,depthWrite:!1,side:Li});return{opaque:i,trans:s,uniforms:e,tex:t}}function Py(n){let t=new Dn;return t.setAttribute("position",new Tn(n.pos,3)),t.setAttribute("uv",new Tn(n.uv,2)),t.setAttribute("light",new Tn(n.light,1)),t.setAttribute("lt",new Tn(n.lt,2,!0)),t.setIndex(new Tn(n.index,1)),t.computeBoundingSphere(),t}var Iu=class{constructor({scene:t,mats:e,reg:i,worker:s,diffs:r,onDirty:o}){Object.assign(this,{scene:t,mats:e,reg:i,worker:s,diffs:r,onDirty:o}),this.chunks=new Map,this.dirtyMesh=new Set,this.inflight=0,this.maxInflight=3,this.rd=4,this.rev=0,this.stats={meshMs:[],genMs:[],loaded:0},s.addEventListener("message",a=>this.onMsg(a.data))}onMsg(t){if(t.type!=="chunk"&&t.type!=="mesh")return;let e=gs(t.cx,t.cz),i=this.chunks.get(e);t.type==="chunk"&&this.inflight--,i&&(t.type==="chunk"&&(i.vox=t.vox,i.state="ready",this.stats.genMs.push(t.genMs)),!(t.rev<i.meshRev)&&(this.stats.meshMs.push(t.ms),this.stats.meshMs.length>400&&this.stats.meshMs.shift(),this.setMesh(i,t.mesh)))}setMesh(t,e){for(let i of["o","t"])t[i]&&(this.scene.remove(t[i]),t[i].geometry.dispose(),t[i]=null);e.opaque.index.length&&(t.o=new qe(Py(e.opaque),this.mats.opaque),t.o.position.set(t.cx*16,0,t.cz*16),t.o.matrixAutoUpdate=!1,t.o.updateMatrix(),this.scene.add(t.o)),e.trans.index.length&&(t.t=new qe(Py(e.trans),this.mats.trans),t.t.position.set(t.cx*16,0,t.cz*16),t.t.matrixAutoUpdate=!1,t.t.updateMatrix(),t.t.renderOrder=1,this.scene.add(t.t))}flushMeshes(){if(this.dirtyMesh.size){for(let t of this.dirtyMesh){let e=this.chunks.get(t);e&&e.state==="ready"&&(e.meshRev=++this.rev,this.worker.postMessage({type:"mesh",cx:e.cx,cz:e.cz,rev:e.meshRev}))}this.dirtyMesh.clear()}}update(t,e){this.flushMeshes();let i=Is(t),s=Is(e),r=Dg(i,s,this.rd);for(let h of r){if(this.inflight>=this.maxInflight)break;let c=gs(h.cx,h.cz);if(this.chunks.has(c))continue;let p={cx:h.cx,cz:h.cz,vox:null,state:"loading",meshRev:++this.rev,o:null,t:null};this.chunks.set(c,p),this.inflight++,this.worker.postMessage({type:"load",cx:h.cx,cz:h.cz,rev:p.meshRev})}let o=this.rd+1.5,a=[];for(let[h,c]of this.chunks){let p=c.cx-i,f=c.cz-s;if(p*p+f*f>o*o){for(let d of["o","t"])c[d]&&(this.scene.remove(c[d]),c[d].geometry.dispose());this.chunks.delete(h),a.push(h)}}a.length&&this.worker.postMessage({type:"drop",keys:a.filter(h=>{let[c,p]=h.split(",").map(Number);return Math.abs(c-i)>this.rd+3||Math.abs(p-s)>this.rd+3})}),this.stats.loaded=[...this.chunks.values()].filter(h=>h.state==="ready").length}ready(t,e){let i=this.chunks.get(gs(Is(t),Is(e)));return!!(i&&i.state==="ready")}get(t,e,i){let s=rd(t,e,i);if(!s)return e<0?13:0;let r=this.chunks.get(gs(s.cx,s.cz));return r&&r.vox?r.vox[s.i]:0}set(t,e,i,s){let r=rd(t,e,i);if(!r)return!1;let o=gs(r.cx,r.cz),a=this.chunks.get(o);if(!a||!a.vox)return!1;a.vox[r.i]=s,Sy(this.diffs,o,r.i,s),this.worker.postMessage({type:"set",x:t,y:e,z:i,n:s});let h=Math.floor(t),c=Math.floor(i);for(let[p,f]of Ow(h,c))this.dirtyMesh.add(gs(p,f));return this.onDirty&&this.onDirty(o),!0}setRenderDistance(t){this.rd=t;let e=this.mats.uniforms;e.uFar.value=t*16-2,e.uNear.value=Math.max(8,t*16*.45)}clear(){for(let t of this.chunks.values())for(let e of["o","t"])t[e]&&(this.scene.remove(t[e]),t[e].geometry.dispose());this.chunks.clear()}};var zd="hw_world",qa=null;function Dy(n){n!==zd&&(zd=n,qa=null)}function Ny(){return qa||(qa=new Promise((n,t)=>{if(!("indexedDB"in self))return t(new Error("no indexedDB"));let e=indexedDB.open(zd,1);e.onupgradeneeded=()=>e.result.createObjectStore("kv"),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)}),qa)}function Bd(n,t){return Ny().then(e=>new Promise((i,s)=>{let r=e.transaction("kv",n),o=r.objectStore("kv"),a=t(o);r.oncomplete=()=>i(a instanceof IDBRequest?a.result:void 0),r.onerror=()=>s(r.error)}))}var $a=n=>Bd("readonly",t=>t.get(n)),Pu=n=>Bd("readwrite",t=>{for(let e in n)t.put(n[e],e)});async function Vd(n){let t=await Ny();return new Promise((e,i)=>{let s={},r=t.transaction("kv","readonly"),o=r.objectStore("kv").openCursor(IDBKeyRange.bound(n,n+"\uFFFF"));o.onsuccess=()=>{let a=o.result;a&&(s[a.key]=a.value,a.continue())},r.oncomplete=()=>e(s),r.onerror=()=>i(r.error)})}async function Hd(n){let t={};for(let e of n){let i=await $a(e);i!==void 0&&(t[e]=i)}await Bd("readwrite",e=>e.clear()),await Pu(t)}function I(n,t,...e){let i=document.createElement(n);for(let s in t||{}){let r=t[s];r==null||r===!1||(s.startsWith("on")?i.addEventListener(s.slice(2),r):s==="html"?i.innerHTML=r:i.setAttribute(s,r===!0?"":r))}for(let s of e.flat())s!=null&&s!==!1&&i.append(s.nodeType?s:document.createTextNode(String(s)));return i}var Ns=n=>document.querySelector(n);function Bw(n,t,e,i,s){let r={t:i,id:n.id,m:n.module,k:n.tkey,y:n.type,ok:t?1:0,a:String(e??"").slice(0,120)};return s&&(r.r=s(r)),r}function ky(n,t,e,i,s,r){if(!t||!t.id)return null;let o=Bw(t,e,i,s,r),a=n.get("ke_log"),h=Array.isArray(a)?a:[];if(h.push(o),n.set("ke_log",h),t.local)return o;if(e){let f=n.get("ke_correct"),d=Array.isArray(f)?f:[];d.includes(t.id)||(d.push(t.id),n.set("ke_correct",d))}let c=n.get("ke_mistakes")||{},p=c[t.id]&&!c[t.id].d?c[t.id]:null;return e?p&&(p.c++,p.u=s,p.c>=3&&(c[t.id]={d:1,w:p.w,t:p.t,u:s})):c[t.id]={c:0,w:((c[t.id]||{}).w||0)+1,t:s,u:s},(!e||p)&&n.set("ke_mistakes",c),o}var Lu=(n,t=()=>!1)=>n.filter(e=>!t(e)).concat(n.filter(e=>t(e))),Uy=n=>n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate();function Fy(n,t=Date.now()){let e=Uy(new Date(t)),i=0;for(let s of Array.isArray(n)?n:[])s&&Uy(new Date(s.t))===e&&i++;return i}function Oy(n,{learnedQ:t=new Set,mistakes:e={},correct:i=new Set,arrange:s=a=>a}={},r=5,o=Math.random){let a=[],h=[],c=[],p=[];for(let m of n)e[m]&&!e[m].d?a.push(m):t.has(m)?p.push(m):i.has(m)?c.push(m):h.push(m);let f=m=>{for(let v=m.length-1;v>0;v--){let x=Math.floor(o()*(v+1));[m[v],m[x]]=[m[x],m[v]]}return m};[a,h,c,p]=[a,h,c,p].map(m=>s(f(m)));let d=[],g=(m,v)=>{for(;v-- >0&&m.length;)d.push(m.pop())},_=Math.round(r*.7);return g(a,Math.ceil(_/2)),g(h,_-d.length),g(a,_-d.length),g(c,r-d.length),g(h,r-d.length),g(a,r-d.length),g(p,r-d.length),d}var Vw="../../",Hw=["data/words.js","data/words-2.js","data/words-3.js","data/words-4.js","data/words-5.js","data/words-6.js","data/words-7.js","data/words-8.js","data/phrases.js","data/roots.js","data/grammar.js","data/patterns.js","data/en-grade-map.js","data/textbook-g7.js","data/textbook-g7-words-a.js","data/textbook-g7-words-b.js","data/textbook-g8.js","data/textbook-g8-words-a.js","data/textbook-g8-words-b.js","grades.js","grades/j2-english.js","grades/j2-chinese.js","engine.js","syncmerge.js"],Xd=["zh2en","en2zh","zh2en-type","phrase-fill","grammar-fill","pattern-choose"],Du=null,Co=()=>({get:n=>{try{return JSON.parse(localStorage.getItem(n)||"null")}catch{return null}},set:(n,t)=>localStorage.setItem(n,JSON.stringify(t))}),Wd=null,By=n=>{Wd=n},Vy=()=>Fy(Co().get("ke_log")),Nu=null;function Hy(n=Nu){let t=window.KidsDaily&&window.KidsDaily._core,e=Co();return n&&t?n.markOld(t.okCounts(e.get("ke_log"),(e.get("ke_agg")||{}).agg),e.get("ke_learned")):new Set}function Uu(){try{let n=window.KidsDaily&&window.KidsDaily._core,t=Co();if(!n)return()=>!1;let e=n.okCounts(t.get("ke_log"),(t.get("ke_agg")||{}).agg);return i=>!!i&&!n.isNew(e.get(i)||0)}catch{return()=>!1}}var Gw=n=>{try{return n&&n.local?Uu()(n.id):!!(n&&Nu&&Nu.byId[n.id]&&Hy().has(n.id))}catch{return!1}};function Ya(n,t,e,i=!0){i&&window.KidsDaily&&window.KidsDaily.rec("english",t,null,Gw(n)?2:0);try{ky(Co(),n,t,e,Date.now(),window.KESyncMerge&&window.KESyncMerge.rid)}catch(s){console.warn("[hero-world] \u5B78\u7FD2\u7D00\u9304\u5BEB\u4E0D\u9032\u53BB",s)}if(Wd)try{Wd(t,n)}catch{}}function qd(n){let t=window.KE,e=(Co().get("ke_settings")||{}).wordScope||"",i=e==="*"?"":t.island();return e&&e!=="*"&&!n.list({modules:["words"]}).some(s=>t.wordScopeOk(e,s,i))&&(e=""),{scope:e,zone:i,phz:t.island()}}function Gd(n,t){let e=window.KE,i=window.KidsGrades,s=qd(n),r=new Set(n.list({phz:s.phz,withSetOnly:!0,allowSpeak:!0}).filter(o=>o.module!=="words"||e.wordScopeOk(s.scope,o,s.zone)).map(o=>o.id));return(i&&i.only?i.only(t,null,{subject:"english"}):t).filter(o=>r.has(o))}var $d=(n,t)=>n.buildQuiz(Object.assign({modules:["words"],types:["zh2en","en2zh"],count:t},qd(n)));function ku(n,t,e){try{let i=Co(),s=Hy(n),r=window.KE;t=Object.assign({},t,qd(n));let o=n.list(t).filter(f=>f.type!=="speak"&&(f.module!=="words"||r.wordScopeOk(t.scope,f,t.zone))).map(f=>f.id);if(!o.length&&t.modules&&t.modules.includes("phrases")&&!t.modules.includes("words")){let f=(t.types||[]).filter(d=>r.MOD_TYPES.words.includes(d));return ku(n,{modules:["words"],types:f.length?f:["zh2en","en2zh"]},e)}let a=f=>n.byId[f].module==="words",h=f=>{let d=r.lvWeave(f.filter(a).map(_=>n.byId[_]),Math.floor(Math.random()*6),r.zoneCycle(t.zone)).map(_=>_.id).reverse(),g=0;return f.map(_=>a(_)?d[g++]:_)},c=Oy(o,{learnedQ:s,mistakes:i.get("ke_mistakes")||{},correct:new Set(i.get("ke_correct")||[]),arrange:h},e),p=c.length?n.buildQuiz(Object.assign({},t,{ids:c,count:c.length})):[];if(p.length)return p}catch{}return n.buildQuiz(Object.assign({},t,{count:e}))}function Ww(n){return new Promise((t,e)=>{let i=document.createElement("script");i.src=n,i.async=!1,i.onload=t,i.onerror=()=>e(new Error("load "+n)),document.head.appendChild(i)})}function Yd(){return Du||(Du=(async()=>{await Promise.all(Hw.map(t=>Ww(Vw+t)));let n=window;return Nu=new n.KE.Engine({words:n.DATA_WORDS||[],phrases:n.DATA_PHRASES||[],roots:n.DATA_ROOTS||[],grammar:n.DATA_GRAMMAR||[],patterns:n.DATA_PATTERNS||[]})})().catch(n=>{throw Du=null,n})),Du}async function Gy(n,{onReward:t,onAnswer:e,onClose:i,count:s=5}){n.innerHTML="",n.hidden=!1;let r=I("div",{class:"panel quiz"});n.append(r),r.append(I("div",{class:"p-head"},I("h2",{},"\u7DF4\u7FD2\u77F3\u7891"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:d},"\xD7")),I("p",{class:"muted"},"\u984C\u5EAB\u8F09\u5165\u4E2D\u2026"));let o;try{o=await Yd()}catch{r.lastChild.textContent="\u984C\u5EAB\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u7DB2\u8DEF\u5F8C\u518D\u8A66\u4E00\u6B21\u3002";return}let a=window.KE,h=[],c=0,p=0,f=0;function d(){n.hidden=!0,n.innerHTML="",i&&i()}function g(){h=ku(o,{modules:["words","phrases","grammar","patterns"],types:Xd},s),h.length||(h=$d(o,s)),c=0,p=0,f=0,_()}function _(){r.innerHTML="";let x=h[c],T=a.isTyped(x);n._q=x;let z=I("div",{class:"fb"}),P=I("div",{class:"q-body"});r.append(I("div",{class:"p-head"},I("h2",{},"\u7DF4\u7FD2\u77F3\u7891 ",I("small",{},`\u7B2C ${c+1} / ${h.length} \u984C`)),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:d},"\xD7")),I("div",{class:"q-type"},(a.TYPES[x.type]||"\u984C\u76EE")+(T?"\u3000\u6253\u5B57\u984C \xB7 \u7B54\u5C0D 2 \u91D1\u5E63":"\u3000\u7B54\u5C0D 1 \u91D1\u5E63")),I("div",{class:"q-prompt"+(x.en?" en":"")},x.prompt),x.sub?I("div",{class:"q-sub"},x.sub):"",P,z);let D=!1,N=(L,S)=>{if(D)return;D=!0,Ya(x,L,S);let R=ay(L,T);e&&e(L),L&&(f++,p+=R,t&&t(R)),z.className="fb "+(L?"ok":"bad"),z.append(I("div",{},L?`\u7B54\u5C0D\u4E86\uFF01 +${R} \u91D1\u5E63`:"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",L?null:I("b",{class:"en"},x.answer)),!L&&x.why?I("div",{class:"why"},x.why):"",I("button",{class:"btn",onclick:m},c+1<h.length?"\u4E0B\u4E00\u984C":"\u770B\u7D50\u679C"))};if(x.input==="type"){let L=I("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),S=()=>{D||!L.value.trim()||N(o.check(x,L.value).ok,L.value)};L.addEventListener("keydown",R=>{R.stopPropagation(),R.key==="Enter"&&S()}),P.append(I("div",{class:"typerow"},L,I("button",{class:"btn",onclick:S},"\u9001\u51FA"))),setTimeout(()=>L.focus(),50)}else{let L=I("div",{class:"opts"});(x.options||[]).forEach(S=>L.append(I("button",{class:"opt"+(/[a-z]/i.test(S)?" en":""),onclick:R=>{if(D)return;let F=o.check(x,S).ok;R.currentTarget.classList.add(F?"ok":"bad"),N(F,S)}},S))),P.append(L)}}function m(){c++,c<h.length?_():v()}function v(){r.innerHTML="",r.append(I("div",{class:"p-head"},I("h2",{},"\u9019\u4E00\u56DE\u7D50\u675F"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:d},"\xD7")),I("p",{class:"big"},`\u7B54\u5C0D ${f} / ${h.length} \u984C\uFF0C\u62FF\u5230 ${p} \u91D1\u5E63`),I("div",{class:"row"},I("button",{class:"btn",onclick:g},"\u518D\u4F86\u4E00\u56DE"),I("button",{class:"btn ghost",onclick:d},"\u56DE\u53BB\u84CB\u623F\u5B50")))}g()}var zy=new Set(Xd);async function ja(n,{ids:t=[],first:e=[],recent:i=0,onDone:s,types:r,modules:o,title:a,okText:h,daily:c=!0,question:p=null}){n.innerHTML="",n.hidden=!1;let f=I("div",{class:"panel quiz"});n.append(f),f.append(I("p",{class:"muted"},"\u932F\u984C\u602A\u51FA\u984C\u4E2D\u2026"));let d;try{d=await Yd()}catch{f.textContent="\u984C\u5EAB\u8F09\u5165\u5931\u6557",setTimeout(()=>{n.hidden=!0,s&&s(null)},1200);return}let g=window.KE,_=p,m=r?new Set(r.filter(L=>zy.has(L))):zy,v=i?Gd(d,t).slice(0,i).sort(()=>Math.random()-.5):Gd(d,t);if(!_)for(let L of Gd(d,e).concat(v)){let S=d.byId[L];if(S&&m.has(S.type)){_=d.get(L);break}}let x=!!_&&!p;_||(_=ku(d,{modules:o||["words","phrases","grammar","patterns"],types:r?[...m]:Xd},1)[0]||$d(d,1)[0]);let T=g.isTyped(_);n._q=_,f.innerHTML="";let z=I("div",{class:"fb"}),P=I("div",{class:"q-body"});f.append(I("div",{class:"p-head"},I("h2",{},a||"\u932F\u984C\u602A\u4F86\u4E86\uFF01")),I("div",{class:"q-type"},p?"\u8B80\u5B8C\u56DE\u7B54\uFF1A\u9078\u51FA\u5C0D\u7684\u7B54\u6848":(x?"\u4F60\u4EE5\u524D\u932F\u904E\u7684\u984C\u76EE":g.TYPES[_.type]||"\u984C\u76EE")+"\u3000\u7B54\u5C0D\u5C31\u80FD\u6253\u6557\u5B83"),I("div",{class:"q-prompt"+(_.en?" en":"")},_.prompt),_.sub?I("div",{class:"q-sub"},_.sub):"",P,z);let D=!1,N=(L,S)=>{D||(D=!0,Ya(_,L,S,c),z.className="fb "+(L?"ok":"bad"),z.append(I("div",{},L?h||"\u7B54\u5C0D\u4E86\uFF01\u932F\u984C\u602A\u8B8A\u6210\u7D19\u7247\u98DB\u8D70\u4E86":"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",L?null:I("b",{class:"en"},_.answer)),!L&&_.why?I("div",{class:"why"},_.why):"",I("button",{class:"btn",onclick:()=>{n.hidden=!0,n.innerHTML="",s&&s(L,T,_)}},"\u7E7C\u7E8C")))};if(_.input==="type"){let L=I("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),S=()=>{D||!L.value.trim()||N(d.check(_,L.value).ok,L.value)};L.addEventListener("keydown",R=>{R.stopPropagation(),R.key==="Enter"&&S()}),P.append(I("div",{class:"typerow"},L,I("button",{class:"btn",onclick:S},"\u9001\u51FA"))),setTimeout(()=>L.focus(),50)}else{let L=I("div",{class:"opts"});(_.options||[]).forEach(S=>L.append(I("button",{class:"opt"+(/[a-z]/i.test(S)?" en":""),onclick:R=>{if(D)return;let F=d.check(_,S).ok;R.currentTarget.classList.add(F?"ok":"bad"),N(F,S)}},S))),P.append(L)}}async function Wy(n,{quest:t,onDone:e}){n.innerHTML="",n.hidden=!1;let i=I("div",{class:"panel quiz"});n.append(i),i.append(I("p",{class:"muted"},"\u59D4\u8A17\u6E96\u5099\u4E2D\u2026"));let s;try{s=await Yd()}catch{i.textContent="\u984C\u5EAB\u8F09\u5165\u5931\u6557",setTimeout(()=>{n.hidden=!0,e&&e(-1)},1200);return}let r=window.KE,o=ku(s,{modules:[t.module],types:t.types},t.count);o.length||(o=$d(s,t.count));let a=0,h=0,c=()=>{i.innerHTML="";let p=o[a];n._q=p;let f=I("div",{class:"fb"}),d=I("div",{class:"q-body"});i.append(I("div",{class:"p-head"},I("h2",{},t.title_zh+" ",I("small",{},`\u7B2C ${a+1} / ${o.length} \u984C \xB7 \u8981\u7B54\u5C0D ${t.need} \u984C`))),I("div",{class:"q-type"},r.TYPES[p.type]||"\u984C\u76EE"),I("div",{class:"q-prompt"+(p.en?" en":"")},p.prompt),p.sub?I("div",{class:"q-sub"},p.sub):"",d,f);let g=!1,_=(m,v)=>{g||(g=!0,Ya(p,m,v),m&&h++,f.className="fb "+(m?"ok":"bad"),f.append(I("div",{},m?"\u7B54\u5C0D\u4E86\uFF01":"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",m?null:I("b",{class:"en"},p.answer)),!m&&p.why?I("div",{class:"why"},p.why):"",I("button",{class:"btn",onclick:()=>{a++,a<o.length?c():(n.hidden=!0,n.innerHTML="",e&&e(h,o.length))}},a+1<o.length?"\u4E0B\u4E00\u984C":"\u5B8C\u6210")))};if(p.input==="type"){let m=I("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),v=()=>{g||!m.value.trim()||_(s.check(p,m.value).ok,m.value)};m.addEventListener("keydown",x=>{x.stopPropagation(),x.key==="Enter"&&v()}),d.append(I("div",{class:"typerow"},m,I("button",{class:"btn",onclick:v},"\u9001\u51FA"))),setTimeout(()=>m.focus(),50)}else{let m=I("div",{class:"opts"});(p.options||[]).forEach(v=>m.append(I("button",{class:"opt"+(/[a-z]/i.test(v)?" en":""),onclick:x=>{if(g)return;let T=s.check(p,v).ok;x.currentTarget.classList.add(T?"ok":"bad"),_(T,v)}},v))),d.append(m)}};c()}function Xy(n,t,e){let[i,s]=String(n).split(",").map(Number),r=p=>ci(4242,i|0,t*7+p,s|0),o=e.professions[Math.floor(r(1)*e.professions.length)],a=e.quests,h=Math.floor(r(2)*a.length),c=(h+1+Math.floor(r(3)*(a.length-1)))%a.length;return{prof:o,quests:[a[h],a[c]]}}function qy(n,t,e,i=()=>64){return n.coins<e.price?{ok:!1,reason:"coins"}:e.blueprint?Ro(n,e.blueprint)?{ok:!1,reason:"owned"}:(Tr(n,e.price),n.owned.push(e.blueprint),{ok:!0}):Er(t,e.give,e.count,i)?(Tr(n,e.price),Sn(t,e.give,e.count,i),{ok:!0}):{ok:!1,reason:"full"}}var jd=(n,t,e)=>!!(n&&n[t.id]===e);function $y(n,t,e,i,s,r,o=()=>64){if(jd(n,t,i))return{ok:!1,reason:"done"};if(e<t.need)return{ok:!1,reason:"need"};n[t.id]=i,fi(s,t.reward.coins|0);let a={};for(let h in t.reward.items||{}){let c=Sn(r,h,t.reward.items[h],o);c&&(a[h]=c)}return{ok:!0,coins:t.reward.coins|0,items:t.reward.items||{},leftovers:a}}function lr(n=new Date){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit"}).format(n)}var Zd={survival:{db:"hw_world",seedOffset:0},creative:{db:"hw_creative",seedOffset:1}},Fu=n=>n==="creative"?"creative":"survival",Yy=n=>Zd[Fu(n)].db;function jy(n,t,e){return n?n.isSet(e)?n.verify(t,e)?{ok:!0}:{ok:!1,reason:"wrong"}:{ok:!1,reason:"unset"}:{ok:!1,reason:"nopin"}}function Zy(n){let t=Fu(n)==="creative";return{creative:t,consume:!t,drops:!t,damage:!t,coins:!t,quizMobs:!t,portals:!t,trading:!t,breakTime:t?.08:null}}function Jd(n){return n.blocks.filter(t=>t.n&&t.placeable&&!["stele","bedrock","door_open"].includes(t.id)&&!t.portal&&!t.liquid&&!t.hidden).map(t=>t.id)}var Jy=["grass","stone_bricks","planks","glass","wool_red","paper_yellow","lantern","door","flower_rose"];var ap={};yi(ap,{BREED_CAP:()=>rp,LOVE_MS:()=>Qy,MAX_STAGE:()=>Yw,STAGE_SECONDS:()=>$w,armorMax:()=>Ky,armorPoints:()=>Za,canTill:()=>Qd,eat:()=>sp,equip:()=>jw,findMate:()=>op,harvest:()=>tp,nearWater:()=>ep,reduceDamage:()=>ip,stageAt:()=>Kd,wearArmor:()=>np});var $w=60,Yw=3;function Kd(n,t,e){let i=Math.floor((t-n)/1e3/(e?30:60));return Math.max(0,Math.min(3,i))}var Qd=(n,t)=>(n==="grass"||n==="dirt")&&t;function tp(n,t=Math.random){return n>=3?[{id:"wheat",n:1},{id:"seeds",n:1+Math.floor(t()*2)}]:[{id:"seeds",n:1}]}function ep(n,t,e,i,s,r=4){for(let o=-r;o<=r;o++)for(let a=-r;a<=r;a++)for(let h of[0,-1])if(t(n(e+a,i+h,s+o)))return!0;return!1}function Za(n,t){return(n||[]).reduce((e,i)=>{let s=i&&t.get(i);return e+(s&&s.armor?s.armor.points:0)},0)}var Ky=(n,t)=>{let e=n&&t.get(n);return e&&e.armor?e.armor.dur||100:0};function np(n,t,e,i=1){let s=[];return n.forEach((r,o)=>{if(!r)return;let a=(t[o]==null?Ky(r,e):t[o])-i;a<=0?(s.push(r),n[o]=null,t[o]=null):t[o]=a}),s}var ip=(n,t)=>Math.max(0,Math.round(n*(1-Math.min(.8,t*.04))));function jw(n,t,e,i){let s=e&&i.get(e);if(e&&(!s||!s.armor||s.armor.slot!==t))return{ok:!1};let r=n[t]||null;return n[t]=e||null,{ok:!0,old:r}}function sp(n,t,e){return n.hp>=e?!1:(n.hp=Math.min(e,n.hp+t),!0)}var Qy=3e4,rp=12;function op(n,t,e){return n.find(i=>i!==t&&!i.gone&&i.type===t.type&&i.love&&e-i.love<Qy&&Math.hypot(i.p.x-t.p.x,i.p.z-t.p.z)<8)||null}var hp={};yi(hp,{apply:()=>Bu,duck:()=>cr,muted:()=>Ja,rainLevel:()=>up,scene:()=>cp,setVolume:()=>Vu,sfx:()=>gn,state:()=>Zw,toggleMute:()=>lp,unlock:()=>zu});var vn=null,Rr=null,Ou=null,Io=null,Ei=()=>window.HIAudio||null,ex=()=>Ei()?Ei().get():{muted:!1,music:.35,sfx:.7};function zu(){try{Ei()&&Ei().unlock()}catch{}if(!vn){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;vn=new n,Rr=vn.createGain(),Rr.connect(vn.destination),Ou=vn.createBuffer(1,vn.sampleRate,vn.sampleRate);let t=Ou.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}vn.state==="suspended"&&vn.resume(),Bu()}function Bu(){if(Rr){let n=ex();Rr.gain.setTargetAtTime(n.muted?0:n.sfx,vn.currentTime,.03)}}var Ja=()=>ex().muted;function lp(){return Ei()&&Ei().toggle(),Bu(),Ja()}function Vu(n){Ei()&&Ei().set(n),Bu()}function cp(n){try{Ei()&&Ei().scene(n)}catch{}}function cr(n){let t=Ei();t&&(n&&cr.id==null?cr.id=t.duckStart():!n&&cr.id!=null&&(t.duckEnd(cr.id),cr.id=null))}function nx(n,t,e,i,s){n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(i,t+e),n.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function Ni(n,t,e,i,s,r,o){let a=vn.createOscillator(),h=vn.createGain();a.type=n,a.frequency.setValueAtTime(t,e),o&&a.frequency.exponentialRampToValueAtTime(o,e+i+r),nx(h,e,i,s,r),a.connect(h),h.connect(Rr),a.start(e),a.stop(e+i+r+.05)}function ur(n,t,e,i,s,r=1){let o=vn.createBufferSource(),a=vn.createBiquadFilter(),h=vn.createGain();o.buffer=Ou,a.type=n,a.frequency.value=t,a.Q.value=r,nx(h,e,.004,i,s),o.connect(a),a.connect(h),h.connect(Rr),o.start(e,Math.random()*.5),o.stop(e+s+.05)}var tx={wood:(n,t)=>{Ni("sine",190*t,n,.003,.16,.12,95*t),ur("bandpass",700*t,n,.08,.08,2)},stone:(n,t)=>{ur("highpass",1800*t,n,.1,.06),Ni("triangle",140*t,n,.002,.08,.08,90*t)},sand:(n,t)=>{ur("lowpass",520*t,n,.12,.18)},glass:(n,t)=>{Ni("sine",1900*t,n,.002,.08,.25,1500*t),ur("highpass",4200,n,.06,.12)},soft:(n,t)=>{ur("bandpass",850*t,n,.09,.1,.8)}};function gn(n,t="soft"){if(!vn||Ja())return;let e=vn.currentTime+.005,i=tx[t]||tx.soft;switch(n){case"break":i(e,1),i(e+.05,.8);break;case"hit":i(e,1.15);break;case"place":i(e,1.3);break;case"step":{ur(t==="stone"?"highpass":"bandpass",t==="stone"?1500:650,e,t==="sand"?.05:.035,.06);break}case"pickup":Ni("sine",880,e,.002,.07,.08,1320);break;case"chest":Ni("triangle",160,e,.02,.07,.3,120),Ni("sine",330,e+.12,.005,.05,.15);break;case"door":Ni("sawtooth",120,e,.03,.04,.3,160),ur("lowpass",400,e+.25,.08,.1);break;case"eat":[0,.13,.26].forEach(s=>ur("bandpass",1200+Math.random()*600,e+s,.07,.07,1.5));break;case"trade":Ni("triangle",659,e,.005,.08,.15),Ni("triangle",988,e+.1,.005,.08,.25);break;case"coin":Ni("sine",1319,e,.002,.08,.08),Ni("sine",1976,e+.07,.002,.08,.22);break;case"hurt":Ni("triangle",300,e,.005,.1,.18,200);break;default:break}}function up(n){if(vn){if(!Io&&n>.01){let t=vn.createBufferSource(),e=vn.createBiquadFilter(),i=vn.createBiquadFilter(),s=vn.createGain();t.buffer=Ou,t.loop=!0,e.type="lowpass",e.frequency.value=2600,i.type="highpass",i.frequency.value=400,s.gain.value=0,t.connect(i),i.connect(e),e.connect(s),s.connect(Rr),t.start(),Io={s:t,g:s}}Io&&Io.g.gain.setTargetAtTime(.06*n,vn.currentTime,.4)}}var Zw=()=>({ctx:vn?vn.state:"none",hi:Ei()?Ei().state():null,rain:Io?+Io.g.gain.value.toFixed(3):0});var yp={};yi(yp,{HI_SCENE:()=>dp,createWeather:()=>pp,precipFor:()=>gp,sceneFor:()=>fp,soundOf:()=>hr,stepWeather:()=>mp});function hr(n){if(!n)return"soft";let t=n.pattern||"";return t==="glass"||t==="stained"||t==="ice"?"glass":t==="sand"||t==="snow"||n.id==="sand"||n.id==="farmland"?"sand":n.tool==="axe"||t==="planks"||t==="log"||t==="door"?"wood":n.tool==="pickaxe"?"stone":"soft"}function fp({day:n,underground:t}){return t?"cave":n<.25?"night":"calm"}var dp={calm:"hub",night:"night",cave:"cave"};function pp(n=Math.random){return{kind:"clear",left:180+n()*300,level:0}}function mp(n,t,e=Math.random){n.left-=t,n.left<=0&&(n.kind==="clear"?(n.kind="rain",n.left=60+e()*90):(n.kind="clear",n.left=180+e()*300));let i=n.kind==="rain"?1:0;return n.level+=Math.sign(i-n.level)*Math.min(Math.abs(i-n.level),t/6),n}function gp(n,t){return!t||t.level<=.01||n==="desert"?null:n==="snow"||n==="snowfield"?"snow":"rain"}var Jw=[1,2,4,6,8];function Po(n,t){if(t&&(t.type==="rod"||t.type==="bow")&&(t=null),!n||n.hardness<0)return{time:1/0,harvest:!1,usesTool:!1};let e=.25+n.hardness*.55,i=n.tier|0,r=!!(t&&n.tool&&t.type===n.tool)?t.tier:0;return i>0&&r<i?{time:e*3,harvest:!1,usesTool:!!t&&t.type!=="sword"}:{time:Math.max(.1,e/Jw[r]),harvest:!0,usesTool:!!t&&t.type!=="sword"}}function fr(n,t,e,i=1){let s=n.slots[t];if(!s)return{broke:!1};let r=e.toolOf(s.id);if(!r)return{broke:!1};let o=r.durability;return s.dur=(s.dur==null?o:s.dur)-i,s.dur<=0?(n.slots[t]=null,{broke:!0,id:s.id}):{broke:!1,left:s.dur,max:o}}function ix(n,t){if(!n)return null;let e=t.toolOf(n.id),i=!e&&t.get(n.id),s=e?e.durability:i&&i.armor?i.armor.dur||100:0;if(!s)return null;let r=n.dur==null?s:n.dur;return{left:r,max:s,frac:r/s}}var Sp={};yi(Sp,{collect:()=>bp,createFurnace:()=>xp,dismantle:()=>Mp,start:()=>_p,tick:()=>vp});function xp(){return{fuel:0,jobs:[],done:{}}}function _p(n,t,e,i=4){if(ui(t,e.in)<1)return{ok:!1,reason:"materials"};let s=n.jobs.length;if(n.fuel-s<1){if(ui(t,"coal")<1)return{ok:!1,reason:"fuel"};Ls(t,"coal",1),n.fuel+=i}return Ls(t,e.in,1),n.jobs.push({in:e.in,out:e.out,left:e.time}),{ok:!0}}function vp(n,t){for(;t>0&&n.jobs.length;){let e=n.jobs[0],i=Math.min(t,e.left);e.left-=i,t-=i,e.left<=1e-9&&(n.jobs.shift(),n.fuel-=1,n.done[e.out]=(n.done[e.out]||0)+1)}return n}function bp(n,t,e=()=>64){let i=0;for(let s of Object.keys(n.done)){let r=Sn(t,s,n.done[s],e);i+=n.done[s]-r,r?n.done[s]=r:delete n.done[s]}return i}function Mp(n){let t=Object.assign({},n.done);for(let e of n.jobs)t[e.in]=(t[e.in]||0)+1;return t}var Ip={};yi(Ip,{MAX_HP:()=>Ka,REGEN_EVERY:()=>Qw,SAFE_FALL:()=>Kw,createHealth:()=>wp,damage:()=>Ep,fallDamage:()=>Ap,hearts:()=>Cp,regen:()=>Tp,respawnPoint:()=>Rp});var Ka=20,Kw=4,Qw=4;function wp(n=20){return{hp:Math.max(0,Math.min(20,n)),regenT:0}}function Ap(n,{water:t=!1,flying:e=!1}={}){return t||e||n<=4?0:Math.floor((n-4)/2)+1}function Ep(n,t){return t>0&&(n.hp=Math.max(0,n.hp-t),n.regenT=0),n.hp<=0}function Tp(n,t){return n.hp<=0||n.hp>=20?(n.regenT=0,!1):(n.regenT+=t,n.regenT>=4?(n.regenT-=4,n.hp=Math.min(20,n.hp+1),!0):!1)}function Rp(n,t,e){return n&&e?{x:n.x+.5,y:n.y+1,z:n.z+.5}:{x:t.x,y:t.y,z:t.z}}function Cp(n){let t=[];for(let e=0;e<20/2;e++){let i=n-e*2;t.push(i>=2?"full":i===1?"half":"empty")}return t}var Hu={animal:8,quiz:4};function sx(){return{list:[],nextId:1}}var Qa=(n,t)=>n.list.reduce((e,i)=>e+(i.kind===t&&!i.gone?1:0),0);function rx(n,t,e){let i={id:n.nextId++,type:t.id,kind:t.kind,def:t,p:{x:e.x,y:e.y,z:e.z},v:{x:0,y:0,z:0},yaw:0,hp:t.hp||2,t:0,turn:0,gone:!1,busy:!1,onGround:!1};return n.list.push(i),i}function ox(n,t){return n<.2&&!t}function ax(n,t,e){return n.tame?!1:n.kind==="quiz"?t>.45||e>48:e>72}function lx(n,t,e,i){let s=n.def,r=t.x-n.p.x,o=t.z-n.p.z,a=Math.hypot(r,o);if(n.t+=e,n.held>0){n.held-=e,n.v.x=0,n.v.z=0,n.yaw=Math.atan2(-r,-o);return}if(n.busy){n.v.x=0,n.v.z=0,n.kind==="villager"&&(n.yaw=Math.atan2(-r,-o));return}if(n.home){let h=n.home.x-n.p.x,c=n.home.z-n.p.z,p=Math.hypot(h,c);if(p>10){n.yaw=Math.atan2(-h,-c),n.v.x=h/p*s.speed,n.v.z=c/p*s.speed,n.t=0,n.turn=1;return}}if(n.kind==="quiz"&&a<16){n.yaw=Math.atan2(-r,-o);let h=a>1.6?s.speed:0;n.v.x=r/(a||1)*h,n.v.z=o/(a||1)*h;return}n.t>=n.turn&&(n.t=0,n.turn=2+i()*4,i()<.35?(n.v.x=0,n.v.z=0):(n.yaw=i()*Math.PI*2,n.v.x=-Math.sin(n.yaw)*s.speed,n.v.z=-Math.cos(n.yaw)*s.speed))}function cx(n,t,e){if(n.kind!=="animal"||n.gone)return null;if(n.hp-=t?n.hp:1,n.hp>0)return{drops:null};n.gone=!0;let i=n.def.drops||{},s=(i.min||1)+Math.floor(e()*((i.max||1)-(i.min||1)+1));return{drops:i.id?{id:i.id,n:s}:null,meat:n.def.meat?{id:n.def.meat,n:1}:null}}var ux=(n,t)=>n?(t?2:1)+1:0;function Cr(n,t,e,i,s){let r=[e.x-i/2,e.y,e.z-i/2],o=[e.x+i/2,e.y+s,e.z+i/2],a=[n.x,n.y,n.z],h=[t.x,t.y,t.z],c=0,p=1/0;for(let f=0;f<3;f++){if(Math.abs(h[f])<1e-9){if(a[f]<r[f]||a[f]>o[f])return null;continue}let d=(r[f]-a[f])/h[f],g=(o[f]-a[f])/h[f];if(d>g&&([d,g]=[g,d]),c=Math.max(c,d),p=Math.min(p,g),c>p)return null}return c}function hx(n){return Object.keys(n||{}).filter(t=>n[t]&&!n[t].d).sort((t,e)=>(n[e].u||0)-(n[t].u||0))}var fx=n=>`../hero-island/?map=${encodeURIComponent(n)}&from=world`;function dx(n,t){let e=new Set(t||[]);return(Array.isArray(n)?n:[]).filter(i=>i&&i.id&&!e.has(i.id))}function px(n,t,e,i,s=()=>64){let r=(t||[]).find(c=>c.map===n.map);if(!r)return{ok:!1,coins:0,items:{},leftovers:{}};let o=r.reward.coins|0,a=Object.assign({},r.reward.items),h={};fi(i,o);for(let c in a){let p=Sn(e,c,a[c],s);p&&(h[c]=p)}return{ok:!0,coins:o,items:a,leftovers:h,name_zh:r.name_zh}}function mx(n,t,e){let i=new Set;for(let r of Array.isArray(n)?n:[])r&&r.map&&i.add(r.map);let s=t&&t.defeated;if(s)for(let r of e||[])r.boss&&s[r.boss]&&i.add(r.map);return i}function Pp(n,t,e){let i=(t||[]).findIndex(r=>r.map===n);if(i<0)return{ok:!1,need:null};if(i===0)return{ok:!0};let s=t[i-1];return e.has(s.map)?{ok:!0}:{ok:!1,need:s}}function gx(n,t){let e=(n||[]).findIndex(i=>!t.has(i.map));return e<=0?null:Pp(n[e].map,n,t).ok?n[e]:null}var Up={};yi(Up,{BOOST:()=>bx,CHARGE_T:()=>vx,COOLDOWN:()=>Lp,FULL:()=>Gu,GRAV:()=>xx,LIFE:()=>_x,SPEED:()=>yx,chargeOf:()=>Wu,shoot:()=>Dp,step:()=>Np});var yx=26,xx=9,_x=2.5,Lp=.45,vx=1,bx=14,Gu=.95,Wu=n=>Math.max(0,Math.min(1,(n-.12)/(vx-.12)));function Dp(n,t,e=0){let i=Math.hypot(t.x,t.y,t.z)||1,s=Math.max(0,Math.min(1,e||0)),r=yx+bx*s;return{p:{x:n.x,y:n.y,z:n.z},v:{x:t.x/i*r,y:t.y/i*r+1,z:t.z/i*r},age:0,power:s>=Gu?2:1}}function Np(n,t,e,i){n.age+=t,n.v.y-=xx*t;let s=n.v.x*t,r=n.v.y*t,o=n.v.z*t,a=Math.hypot(s,r,o)||1e-6,h={x:s/a,y:r/a,z:o/a},c=null,p=a;for(let f of i){let d=Cr(n.p,h,f.p,f.w,f.h);d!=null&&d<=p&&(p=d,c=f)}if(c)return{hit:"mob",target:c.ref};for(let f=1;f<=4;f++){let d=n.p.x+s*f/4,g=n.p.y+r*f/4,_=n.p.z+o*f/4;if(e(Math.floor(d),Math.floor(g),Math.floor(_)))return n.p={x:n.p.x+s*(f-1)/4,y:n.p.y+r*(f-1)/4,z:n.p.z+o*(f-1)/4},{hit:"block"}}return n.p.x+=s,n.p.y+=r,n.p.z+=o,n.age>_x?{hit:"gone"}:null}var Hp={};yi(Hp,{FOLLOW:()=>Mx,GUARD:()=>Sx,MAX:()=>Ir,TELEPORT:()=>kp,feed:()=>Fp,foodsOf:()=>Xu,guardTarget:()=>zp,isPet:()=>Pr,petName:()=>Lo,serialize:()=>Bp,steer:()=>Op,valid:()=>Vp});var Lo=n=>Array.from(String(n??"").replace(/[\u0000-\u001f<>]/g,"").trim()).slice(0,12).join("");var Ir=4,Mx=2.5,kp=20,Sx=10,Pr=n=>!!(n&&n.def&&n.def.pet),Xu=n=>[].concat(n.food||[]);function Fp(n,t,e){if(!Pr(n)||n.tame||!Xu(n.def).includes(t))return{ok:!1};let i=n.def.tameNeed||2;return n.fed=(n.fed||0)+1,n.fed<i?{ok:!0,tamed:!1,fed:n.fed,need:i}:e>=Ir?(n.fed=i-1,{ok:!0,tamed:!1,full:!0,fed:n.fed,need:i}):(n.tame=!0,n.sit=!1,{ok:!0,tamed:!0,fed:n.fed,need:i})}function Op(n,t,e,i){if(n.t+=e,n.sit){n.v.x=0,n.v.z=0;return}let s=i||t,r=s.x-n.p.x,o=s.z-n.p.z,a=Math.hypot(r,o);if(a>(i?1.1:Mx)){let c=n.def.speed*(a>6?3:1.6);n.yaw=Math.atan2(-r,-o),n.v.x=r/a*c,n.v.z=o/a*c}else n.v.x=0,n.v.z=0,n.yaw=Math.atan2(-(t.x-n.p.x),-(t.z-n.p.z))}function zp(n,t){let e=null,i=Sx;for(let s of t){if(s.kind!=="quiz"||s.gone)continue;let r=Math.hypot(s.p.x-n.p.x,s.p.z-n.p.z);r<i&&(i=r,e=s)}return e}var Bp=n=>n.filter(t=>Pr(t)&&t.tame&&!t.gone).slice(0,Ir).map(t=>Object.assign({type:t.type,x:t.p.x,y:t.p.y,z:t.p.z,sit:!!t.sit},t.name?{name:t.name}:null)),Vp=n=>(Array.isArray(n)?n:[]).filter(t=>t&&typeof t.type=="string"&&[t.x,t.y,t.z].every(Number.isFinite)).slice(0,Ir).map(t=>{let e=Lo(t.name),i={type:t.type,x:t.x,y:t.y,z:t.z,sit:!!t.sit};return e&&(i.name=e),i});var es=["easy","mid","hard"],qu={easy:"\u7B2C 1 \u7D1A\u30FB\u7C21\u55AE",mid:"\u7B2C 2 \u7D1A\u30FB\u4E2D\u7B49",hard:"\u7B2C 3 \u7D1A\u30FB\u6311\u6230"},$u=3,Do=n=>es.includes(n&&n.lv)?n.lv:"mid";function tl(n,t){let e=new Set([es[0]]);for(let i=1;i<es.length;i++){let s=n.filter(o=>Do(o)===es[i-1]&&t(o)).length,r=n.some(o=>Do(o)===es[i]&&t(o));(e.has(es[i-1])&&s>=$u||r)&&e.add(es[i])}return e}function wx(n,t,e){let i=es.indexOf(e);return i<=0||tl(n,t).has(e)?0:Math.max(1,$u-n.filter(s=>Do(s)===es[i-1]&&t(s)).length)}function Gp(n,t,e,i){return e["book:"+t.id]===i?0:(n.books||[]).filter(r=>e["book:"+r.id]===i).length<(n.dailyCap??1/0)?n.coins|0:0}var $p={};yi($p,{COLORS:()=>iA,check:()=>Xp,checkRule:()=>Ax,describe:()=>Wp,doneToday:()=>Zu,inArea:()=>Yu,levelOpen:()=>ju,matches:()=>nl,offersFor:()=>qp});var iA=["red","orange","yellow","green","cyan","blue","purple","pink","white"],sA={rose:"red",marigold:"orange",dandelion:"yellow",hydrangea:"cyan",cornflower:"blue",lavender:"purple",peony:"pink"},el=(n,...t)=>t.some(e=>n===e||n.startsWith(e+"_"));function Wp(n){let t=new Set,e=null,i=n.match(/_(red|orange|yellow|green|cyan|blue|purple|pink)$/);i&&(e=i[1]),n.startsWith("flower_")&&(t.add("flower"),e=sA[n.slice(7)]||null),(n==="wool"||n==="snow_block"||n==="checker_white")&&(e="white"),el(n,"bricks","slab_bricks","stairs_bricks")&&(e="red"),el(n,"glass")&&t.add("window"),(n==="door"||n==="door_open")&&t.add("door"),el(n,"wool")&&t.add("wool"),el(n,"carpet")&&t.add("carpet"),/^(planks|spruce_planks|log|spruce_log|(slab|stairs)_(spruce_)?planks.*|crate|barrel)$/.test(n)&&t.add("wood"),/^(stone|cobblestone|mossy_cobblestone|smooth_stone|polished_stone|chiseled_stone|.*stone_bricks|(slab|stairs)_(cobblestone|stone_bricks).*)$/.test(n)&&t.add("stone"),(["torch","lamp","lantern","paper_lantern","sea_lantern"].includes(n)||el(n,"paper_lantern"))&&t.add("light");for(let s of["bed","chest","bookshelf","crafting_table","furnace","ladder","scaffold","hay_bale"])n===s&&t.add(s);return{kinds:t,color:e}}function nl(n,t){if(!t)return!0;let e=Wp(n),i=[].concat(t.kind||[]);return!(i.length&&!i.some(s=>e.kinds.has(s))||t.color&&!(t.color==="*"?e.color&&e.color!=="white":e.color===t.color)||t.ids&&!t.ids.includes(n)||t.not&&t.not.some(s=>e.kinds.has(s)))}function Ax(n,t){let e=n.filter(h=>nl(h.id,t.a||t.m)),i=t.b?n.filter(h=>nl(h.id,t.b)):null,s=new Map(n.map(h=>[h.x+","+h.y+","+h.z,h])),r=(h,c,p)=>s.get(h+","+c+","+p),o=0,a=t.min??1;if(t.t==="count")o=e.length;else if(t.t==="line"){let h=new Set(e.map(c=>c.x+","+c.y+","+c.z));for(let c of e)for(let[p,f]of[[1,0],[0,1]]){if(h.has(c.x-p+","+c.y+","+(c.z-f)))continue;let d=0;for(;h.has(c.x+p*d+","+c.y+","+(c.z+f*d));)d++;o=Math.max(o,d)}}else if(t.t==="tall"){let h=new Set(e.map(p=>p.x+","+p.y+","+p.z)),c=new Set;for(let p of e){let f=0;for(;h.has(p.x+","+(p.y+f)+","+p.z);)f++;f>=t.h&&c.add(p.x+","+p.z)}o=c.size}else if(t.t==="near"){let h=t.d??1;o=e.filter(c=>i.some(p=>p!==c&&Math.abs(c.x-p.x)<=h&&Math.abs(c.z-p.z)<=h&&Math.abs(c.y-p.y)<=1)).length}else if(t.t==="on")o=e.filter(h=>{let c=r(h.x,h.y-1,h.z);return c&&nl(c.id,t.b)}).length;else if(t.t==="top")o=e.filter(h=>{let c=0;for(let p=r(h.x,h.y-1,h.z);p&&nl(p.id,t.b);p=r(h.x,h.y-1-c,h.z))c++;return c>=t.h}).length;else if(t.t==="height")o=n.length?Math.max(...n.map(h=>h.y))-Math.min(...n.map(h=>h.y))+1:0;else if(t.t==="colors"){let h={};for(let c of e){let p=Wp(c.id).color;p&&(h[p]=(h[p]||0)+1)}o=Object.values(h).filter(c=>c>=(t.each||1)).length}return{ok:o>=a,have:o,need:a}}var Xp=(n,t)=>{let e=t.rules.map(i=>Object.assign({en:i.en},Ax(n,i)));return{ok:e.every(i=>i.ok),res:e}},Yu=(n,t,e,i,s)=>Math.abs(e-n.x)<=t.r&&Math.abs(s-n.z)<=t.r&&i>=n.y-t.down&&i<=n.y+t.up,ju=(n,t,e)=>t<=1||e>=(n.unlock||{})["lv"+t];function qp(n,t,e,i,s,r,o=()=>!1){let a=Lu(n.builds.filter(v=>ju(n,v.lv,s)),o),h=a.filter(v=>!o(v)).length,c=a.slice(0,Math.max(h,Math.min(2,a.length)));if(!c.length)return[];let[p,f]=String(t).split(",").map(Number),d=Number(String(i).replace(/\D/g,""))%9973,g=v=>r(5151,(p|0)+d,e*13+v,f|0),_=Math.floor(g(1)*c.length),m=(_+1+Math.floor(g(2)*(c.length-1)))%c.length;return c.length>1?[c[_],c[m]]:[c[_]]}var Zu=(n,t)=>n.buildDay&&n.buildDay.d===t?n.buildDay.n|0:0;var im={};yi(im,{AILab:()=>ns.default,CALL_DIST:()=>tm,DEF_NAME:()=>Qu,MAX_DIST:()=>Ku,NAME_MAX:()=>il,SAFE_R:()=>Yp,SAY_S:()=>Qp,STEP_S:()=>jp,bagSave:()=>nh,bestTool:()=>Cx,comeSpot:()=>em,facing:()=>ih,flagOf:()=>Rx,grow:()=>Kp,load:()=>Jp,makeWorld:()=>nm,outOf:()=>eh,toolbox:()=>Zp,unlocks:()=>th});var ns=z_(Tx(),1);var Yp=4,Ku=24,jp=.5,il=6,Qu="\u5C0F\u65B9";function th(n){let t=null;try{t=typeof n=="string"?JSON.parse(n):n}catch{t=null}let e=ns.default.unlocks(t);return{ok:ns.default.robotUnlocked(t),blocks:e.blocks,caps:e.caps}}var Zp=n=>["bot_start"].concat(n.blocks);function Jp(n,t,e=9){n=n&&typeof n=="object"?n:{};let i=Ar(e);return(Array.isArray(n.bag)?n.bag:[]).forEach(s=>{if(s&&typeof s.id=="string"&&t.get(s.id)&&s.count>0){let r=i.slots.indexOf(null);r>=0&&(i.slots[r]={id:s.id,count:Math.min(s.count|0,t.maxStack(s.id))},Number.isFinite(s.dur)&&(i.slots[r].dur=s.dur))}}),{given:!!n.given,out:eh(n.out),bag:i,name:typeof n.name=="string"?n.name.slice(0,il):"",flag:Rx(n.flag)}}var Rx=n=>Array.isArray(n)&&n.length===3&&n.every(Number.isInteger)?n.slice():null,eh=n=>n&&[n.x,n.y,n.z].every(Number.isInteger)?{x:n.x,y:n.y,z:n.z,d:n.d&3}:null,nh=n=>n.slots.filter(Boolean).map(t=>Number.isFinite(t.dur)?{id:t.id,count:t.count,dur:t.dur}:{id:t.id,count:t.count});function Kp(n,t){for(;n.slots.length<t;)n.slots.push(null);return n}function ih(n){let t=-Math.sin(n),e=-Math.cos(n);return Math.abs(t)>Math.abs(e)?t>0?1:3:e>0?2:0}var Qp=2.5,tm=8;function em(n,t,e){let i=Math.floor(t.x),s=Math.floor(t.y+.01),r=Math.floor(t.z),[o,a]=[[0,-1],[1,0],[0,1],[-1,0]][e&3],h=[[i+o,r+a],[i+2*o,r+2*a]];for(let c=1;c<=2;c++)for(let p=-c;p<=c;p++)for(let f=-c;f<=c;f++)Math.max(Math.abs(p),Math.abs(f))===c&&h.push([i+p,r+f]);for(let[c,p]of h)for(let f of[s,s+1,s-1,s-2]){let d=n.get(c,f,p);if(n.inBounds(c,f,p)===!0&&!n.solid(d)&&!n.liquid(d)&&n.solid(n.get(c,f-1,p)))return{x:c,y:f,z:p}}return null}function Cx(n,t,e){let i=-1,s=-1;return n.slots.forEach((r,o)=>{let a=r&&t.toolOf(r.id);a&&e&&a.type===e.tool&&a.tier>s&&(s=a.tier,i=o)}),i}function nm(n){let t=n.reg,e=g=>t.maxStack(g),i=n.WH||128,s=()=>n.caps||{},r=(g,_)=>{let m=n.spawn;return!!m&&Math.abs(g-Math.floor(m.x))<=Yp&&Math.abs(_-Math.floor(m.z))<=Yp},o=()=>n.player&&n.player(),a=(n.pw||.6)/2,h=(g,_,m)=>g+1>m.x-a&&g<m.x+a&&_+1>m.z-a&&_<m.z+a,c=(g,_,m)=>{let v=o();return!!v&&h(g,m,v)&&_+1>v.y&&_<v.y+(n.ph||1.8)},p=(g,_,m)=>{let v=o();return!!v&&h(g,m,v)&&_===Math.floor(v.y-.01)},f=null;return{get(g,_,m){let v=t.get(n.get(g,_,m));return v&&v.n?v.id:null},set(g,_,m,v){n.set(g,_,m,v?t.num(v):0),f&&f.x===g&&f.y===_&&f.z===m&&(f.slot>=0&&fr(n.bag,f.slot,t),f=null)},solid(g){let _=g&&t.get(g);return!!(_&&_.solid)},liquid(g){let _=g&&t.get(g);return!!(_&&_.liquid)},inBounds(g,_,m){if(_<1||_>=i-1)return!1;let v=o();return!n.ready(g,m)||v&&Math.hypot(g+.5-v.x,m+.5-v.z)>Ku?"far":!0},canDig(g,_,m,v){let x=t.get(v);if(f=null,r(g,m)||_<=1||c(g,_,m)||p(g,_,m)||x&&(x.interact||x.portal))return"safe";if(!x||x.hardness<0||x.id==="bedrock")return"hard";if(n.creative)return!0;let T=s().mine===!1?-1:Cx(n.bag,t,x),z=T>=0?t.toolOf(n.bag.slots[T].id):null;return Po(x,z).harvest?(f={x:g,y:_,z:m,slot:z?T:-1},!0):"tool"},canPlace(g,_,m){return r(g,m)||c(g,_,m)?"safe":!0},has(g){let _=t.get(g);return!_||!_.placeable?0:n.creative?64:ui(n.bag,g)},take(g){return n.creative?!0:Ls(n.bag,g,1)},give(g){return Sn(n.bag,g,1,e)===0},room(g){return Er(n.bag,g,1,e)},dropOf(g){return n.creative?null:t.dropOf(t.num(g))},moved(g){s().pick!==!1&&n.pickup&&n.pickup(g)},name(g){return t.name(g)},get flag(){return n.flag||null}}}var Ix={},Lr=n=>Ix[n]||(Ix[n]=(()=>{let t=new zn({color:n});return t.userData.base=new De(n),t})()),sm=n=>[0,-Math.PI/2,Math.PI,Math.PI/2][n&3];function Px(n={}){let t=new _n,e=new _n;t.add(e);let i=(a,h,c,p,f,d,g,_=e)=>{let m=new qe(new on(a,h,c),Lr(p));return m.position.set(f,d,g),_.add(m),m};for(let a of[-1,1]){i(.2,.16,.62,"#3A4440",a*.24,.08,0);for(let h=-1;h<=1;h++)i(.21,.04,.08,"#5E6660",a*.24,.17,h*.2)}i(.62,.32,.56,"#F2E6C8",0,.34,0),i(.2,.08,.04,"#E0352B",0,.38,-.29);let s=new _n;s.position.set(0,.5,0),e.add(s),i(.56,.3,.5,"#F2E6C8",0,.15,0,s),i(.44,.2,.03,"#3FB8B0",0,.15,-.26,s);for(let a of[-1,1])i(.07,.07,.02,"#163332",a*.1,.17,-.28,s);i(.03,.14,.03,"#26302A",0,.37,0,s);let r=new qe(new _a(.055,10,8),Lr("#E0352B"));r.position.set(0,.47,0),s.add(r);for(let a of[-1,1])i(.05,.12,.16,"#D9CBA8",a*.3,.15,0,s);let o=[-1,1].map(a=>{let h=new _n;h.position.set(a*.36,.46,0),e.add(h);let c=new qe(new on(.1,.26,.1),Lr("#D9CBA8"));return c.position.y=-.11,h.add(c),h});return t.userData={body:e,head:s,arms:o,ball:r},n.name&&rm(t,n.name),n.hat&&sh(t,!0),t}function Lx(){let n=new _n,t=new qe(new ya(.04,.04,1.3,6),Lr("#5E4630"));t.position.y=.65,n.add(t);let e=new qe(new on(.5,.32,.03),Lr("#E0352B"));e.position.set(.27,1.1,0),n.add(e);let i=new qe(new on(.5,.06,.5),Lr("#F2C46B"));return i.position.y=.03,n.add(i),n}function rm(n,t){if(n.userData.tag&&(n.remove(n.userData.tag),n.userData.tag.material.map.dispose(),n.userData.tag=null),!t)return;let e=document.createElement("canvas");e.width=256,e.height=64;let i=e.getContext("2d");i.font='bold 34px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';let s=Math.min(240,i.measureText(t).width+28);i.fillStyle="rgba(255,253,247,.95)",i.fillRect((256-s)/2,8,s,48),i.strokeStyle="#26302A",i.lineWidth=3,i.strokeRect((256-s)/2,8,s,48),i.fillStyle="#26302A",i.textAlign="center",i.textBaseline="middle",i.fillText(t,128,33);let r=new ei(e);r.colorSpace=bn;let o=new Xi(new Pi({map:r,depthWrite:!1,transparent:!0}));o.scale.set(.9,.225,1),o.position.y=1.18,o.renderOrder=3,n.add(o),n.userData.tag=o}function sh(n,t){let e=n.userData;if(!e.head||!!e.hat==!!t)return;if(e.hat){e.head.remove(e.hat),e.hat=null;return}let i=new _n,s=(r,o,a,h,c,p,f)=>{let d=new qe(new on(r,o,a),Lr(h));return d.position.set(c,p,f),i.add(d),d};s(.42,.1,.38,"#26302A",0,.35,0),s(.66,.035,.66,"#26302A",0,.418,0).rotation.y=Math.PI/4,s(.02,.02,.3,"#F2C46B",.11,.44,.11).rotation.y=Math.PI/4,s(.05,.16,.05,"#F2C46B",.23,.36,.23),e.head.add(i),e.hat=i}function om(n,t){let e=n.userData;if(e.say&&(n.remove(e.say),e.say.material.map.dispose(),e.say.material.dispose(),e.say=null),t==null||t==="")return;let i=String(t);i.length>24&&(i=i.slice(0,23)+"\u2026");let s=document.createElement("canvas");s.width=512,s.height=128;let r=s.getContext("2d");r.font='bold 40px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';let o=Math.min(496,Math.max(120,r.measureText(i).width+48)),a=(512-o)/2;r.fillStyle="rgba(255,255,255,.94)",r.strokeStyle="#26302A",r.lineWidth=4,r.beginPath(),r.roundRect?r.roundRect(a,6,o,84,24):r.rect(a,6,o,84),r.fill(),r.stroke(),r.beginPath(),r.moveTo(240,88),r.lineTo(256,118),r.lineTo(272,88),r.closePath(),r.fill(),r.stroke(),r.fillRect(242,84,28,6),r.fillStyle="#26302A",r.textAlign="center",r.textBaseline="middle",r.fillText(i,256,49);let h=new ei(s);h.colorSpace=bn;let c=new Xi(new Pi({map:h,depthTest:!1,depthWrite:!1,transparent:!0}));c.scale.set(1.8,.45,1),c.position.y=e.tag?1.55:1.2,c.renderOrder=6,c.userData.text=String(t),n.add(c),e.say=c}function am(n,t,e,i=0){let s=n.userData;if(!s.body)return;s.body.position.y=t==="walk"?Math.abs(Math.sin(e*Math.PI))*.06:0,s.head.rotation.y=t==="shake"?Math.sin(e*Math.PI*4)*.45:0,s.head.rotation.x=t==="dig"?Math.sin(e*Math.PI)*.25:0;let r=t==="dig"||t==="place"?-Math.sin(e*Math.PI)*1.4:t==="walk"?Math.sin(e*Math.PI*2)*.4:0;s.arms[0].rotation.x=r,s.arms[1].rotation.x=t==="walk"?-r:r,s.ball.position.y=.47+(t==="idle"?Math.sin(i*3)*.015:0)}var _s={};function No(n){return _s[n]||(_s[n]=new zn({color:n,transparent:!0}),_s[n].userData.base=new De(n)),_s[n]}var sl=null;function rA(){if(sl)return sl;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d");return t.fillStyle="#26302A",t.fillRect(0,0,64,64),t.fillStyle="#EFEBDD",t.beginPath(),t.ellipse(20,28,8,10,0,0,7),t.ellipse(44,28,8,10,0,0,7),t.fill(),t.fillStyle="#151714",t.beginPath(),t.arc(22,31,4,0,7),t.arc(46,31,4,0,7),t.fill(),t.fillStyle="#E0352B",t.font="bold 18px sans-serif",t.textAlign="center",t.fillText("?",32,58),sl=new ei(n),sl.colorSpace=bn,sl}function Dx(n,t){let e=new _n,i=n.colors,[s,r]=n.size,o=(h,c,p,f,d,g,_,m)=>{let v=new qe(new on(h,c,p),m||No(f));return v.position.set(d,g,_),e.add(v),v},a=[];if(n.kind==="villager"){for(let c of[-.13,.13]){let p=o(.2,.6,.22,i.leg,c,.6,0);p.geometry.translate(0,-.6/2,0),a.push(p)}o(.56,.78,.34,t||i.body,0,.6+.39,0);for(let c of[-.36,.36])o(.16,.62,.18,t||i.body,c,1.3399999999999999,0).geometry.translate(0,-.27,0);o(.42,.42,.4,i.head,0,.6+.78+.22,0),o(.5,.1,.48,i.hat,0,.6+.78+.46,0),o(.32,.14,.3,i.hat,0,.6+.78+.56,0),o(.08,.12,.06,"#C9A27A",0,.6+.78+.18,-.22)}else if(n.kind==="quiz"){let h=o(s,r*.72,s*.8,i.body,0,r*.36+.12,0);_s.__face||(_s.__face=new zn({map:rA(),transparent:!0}),_s.__face.userData.base=new De("#ffffff"));let c=[No(i.head),No(i.head),No(i.head),No(i.head),No(i.head),_s.__face],p=new qe(new on(s*.9,s*.8,s*.8),c);p.position.set(0,r*.72+s*.4,0),e.add(p),a.push(o(.18,.24,.18,i.head,-.2,.12,0),o(.18,.24,.18,i.head,.2,.12,0))}else if(n.shape==="upright"){let c=r-.1-s*.5,p=s*.62;o(s,c,s*.8,i.body,0,.1+c/2,0),o(s*.62,c*.8,.02,i.patch,0,.1+c*.45,-s*.41);let f=o(p,p,p,i.head,0,.1+c+p/2,-.04);o(p*.7,p*.5,.02,i.patch,0,f.position.y-p*.05,f.position.z-p/2-.01);for(let d of[-p*.2,p*.2])o(.05,.06,.02,"#151714",d,f.position.y+p*.08,f.position.z-p/2-.02);o(.1,.06,.12,i.beak,0,f.position.y-p*.12,f.position.z-p/2-.06);for(let d of[-1,1]){let g=o(.06,c*.6,s*.4,i.body,d*(s/2+.03),.1+c*.55,0);g.rotation.z=d*.25}for(let d of[-s*.2,s*.2]){let g=o(.14,.1,.2,i.leg,d,.1,-.04);g.geometry.translate(0,-.1/2,0),a.push(g)}}else{let h=r<1&&n.id!=="chicken",c=n.id==="chicken"?.25:h?r*.35:.45,p=r-c-(n.id==="chicken"?.15:.25);o(s,p,n.id==="chicken"?s:s*1.35,i.body,0,c+p/2,0),i.patch&&o(s*.5,p*.55,.02+s*1.36,i.patch,s*.12,c+p*.55,0);let f=n.id==="chicken"?.3:h?.32:.45,d=o(f,f,f,i.head,0,c+p+f*.25,-(n.id==="chicken"?s*.35:s*.75));if(i.ear)for(let v of[-f*.3,f*.3])o(f*.26,f*.3,f*.16,i.ear,v,d.position.y+f*.6,d.position.z);if(i.eye)for(let v of[-f*.24,f*.24])o(f*.24,f*.26,.02,i.eye,v,d.position.y+f*.05,d.position.z-f/2-.01);if(n.pet){let v=o(.08,.08,.32,i.body,0,c+p*.85,s*.68+.12);v.rotation.x=n.id==="cat"?.7:.35}i.comb&&(o(.08,.12,.14,i.comb,0,d.position.y+f/2+.05,d.position.z),o(.12,.06,.12,"#D9A63A",0,d.position.y-.02,d.position.z-f/2-.05));let g=n.id==="chicken"?.06:.18,_=n.id==="chicken"?0:s*.45,m=s*.3;for(let[v,x]of n.id==="chicken"?[[-.1,0],[.1,0]]:[[-m,-_],[m,-_],[-m,_],[m,_]]){let T=o(g,c,g,i.leg,v,c/2,x);T.geometry.translate(0,-c/2,0),T.position.y=c,a.push(T)}}return e.userData.legs=a,e}function Nx(n){for(let t in _s){let e=_s[t];e.color.copy(e.userData.base).multiplyScalar(n)}}function rh(n,t,e){n.position.set(t.p.x,t.p.y,t.p.z),n.rotation.y=t.yaw;let i=Math.hypot(t.v.x,t.v.z)>.05,s=i?Math.sin(e*8+t.id)*.5:0;if(n.userData.legs.forEach((r,o)=>{r.rotation.x=o%2?s:-s}),t.kind==="quiz"&&(n.position.y+=Math.sin(e*3+t.id)*.05),t.gone){let r=Math.max(.01,1-t.goneT*3);n.scale.setScalar(r),n.rotation.y+=t.goneT*12}}var oh="333521a84e",oA="f679601fb6",ch=new URLSearchParams(location.search),aA=720,ah=5,Ox={boat:-.85,minecart:-.6,horse:.75},zx=[[0,0,0,1,.1,1]],Bx=[[0,0,0,1,.5,1]],lA=[[0,0,0,1,1,1]],cA=[[.3,0,.3,.7,.7,.7]],uA=20261008,lh=ch.get("test")==="1"||window.__HW_TEST__===!0,hA=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,u={touch:hA,started:!1,paused:!0,overlay:null,p:{x:.5,y:40,z:.5},v:{x:0,y:0,z:0},yaw:0,pitch:-.2,fly:!1,onGround:!1,eyeOff:0,view:"fp",sel:0,time:.08,keys:{},joy:{x:0,y:0,active:!1},jumpHeld:!1,downHeld:!1,mining:{active:!1,src:"center",sx:0,sy:0,k:"",t:0},placeRepeat:0,dirty:new Set,dirtyMeta:!1,frames:[],drops:[],portalLock:!0};function Xn(n,t){try{let e=localStorage.getItem(n);return e??t}catch{return t}}function Ui(n,t){try{localStorage.setItem(n,t)}catch{}}async function fA(){let n=Fu(Xn("hw_mode","survival")),t=Zy(n),e=!t.creative&&Xn("hw_dim","overworld")==="shadow"?"shadow":"overworld",i=l=>e==="shadow"&&/^hw_(furnaces|chests|crops|map|vehicles)$/.test(l)?l+"_s":l,s=e==="shadow"?"hw_chunk_s:":"hw_chunk:";Dy(Yy(n));let[r,o,a,h,c,p,f,d,g,_]=await Promise.all(["data/blocks.json","data/recipes.json","data/mobs.json","data/portals.json","data/structures.json","data/trades.json","data/life.json","data/quests.json","data/books.json","data/builds.json"].map(l=>fetch(l,{cache:"no-cache"}).then(y=>y.json()))),m=Pg(r),v=o.recipes||[],x=l=>m.maxStack(l),T={};try{let[l,y,M,A,C,W,J,yt,ut,vt,jt,we,Te]=await Promise.all(["hw_meta","hw_player","hw_inventory","hw_coins","hw_furnaces","hw_portal_claimed","hw_quests","hw_chests","hw_crops","hw_ach","hw_map","hw_vehicles","hw_story"].map(Fe=>$a(i(Fe))));T={meta:l,player:y,inv:M,coins:A,furnaces:C,claimed:W,quests:J,chests:yt,crops:ut,achv:vt,mapd:jt,vehs:we,storyd:Te,chunks:await Vd(s)},T.bot=await $a("hw_bot"),e==="shadow"&&(T.botS=await $a("hw_bot_s"))}catch(l){console.warn("save unavailable",l)}let z=T.meta&&T.meta.seed||uA+Zd[n].seedOffset,P=e==="shadow"?z+7777:z,D=e==="shadow"?Sd(P,m):Gg(z,m,c),N=wy(Object.fromEntries(Object.entries(T.chunks||{}).map(([l,y])=>[l.slice(s.length),y]))),L=T.inv?Eu(T.inv):Ar();t.creative&&!T.inv&&Jy.forEach((l,y)=>{m.get(l)&&(L.slots[y]={id:l,count:64})});let S=hy(T.coins),R=Qg(T.achv),F=f.achievements||[],G=Id(T.storyd);!T.storyd&&T.player&&Ru(G,d);let et=l=>l==="look"?u.lookAcc||0:l==="walk"?u.walkAcc||0:R.stats[l]||0,it=my(),j=py(S,{mode:Xn("hw_coin_source","local"),member:dy(window)}),ct=new wu(m,T.mapd),xt=wp(T.player&&T.player.hp!=null?T.player.hp:20);u.bed=T.player&&T.player.bed||null,u.horse=T.player&&T.player.horse||null,u.petsPending=Vp(T.player&&T.player.pets);let Z=h.portals||[],ft=Array.isArray(T.claimed)?T.claimed.slice():[],tt=T.furnaces||{},st=T.quests||{},mt=Object.fromEntries(Object.entries(T.chests||{}).map(([l,y])=>[l,Eu(y,27)])),Dt=T.crops||{};u.armor=T.player&&Array.isArray(T.player.armor)?T.player.armor.slice(0,4):[null,null,null,null],u.armorDur=T.player&&Array.isArray(T.player.armorDur)?T.player.armorDur.slice(0,4):[null,null,null,null];let Ot=o.smelt||[],pe=o.fuelPerCoal||4;T.meta&&typeof T.meta.time=="number"&&(u.time=T.meta.time);let Wt=Ns("#c"),ce=new yu({canvas:Wt,antialias:!1,powerPreference:"high-performance"}),ot={low:{pr:.75,np:120,grain:!1},med:{pr:1,np:300,grain:!0},high:{pr:u.touch?1.5:1.25,np:500,grain:!0}};function nt(){let l=ot[Xn("hw_gfx","high")]||ot.high;ce.setPixelRatio(Math.min(window.devicePixelRatio||1,l.pr)),u.np=l.np;let y=document.getElementById("grain");y&&(y.hidden=!l.grain),document.documentElement.style.setProperty("--bs",{s:.85,m:1,l:1.2}[Xn("hw_btn","m")]||1),document.body.classList.toggle("lefty",Xn("hw_lefty","off")==="on"),u.invert=Xn("hw_invert","off")==="on"}nt();let pt=new ca,St=new De("#EFEBDD");pt.background=St;let dt=new ti(72,1,.08,200);dt.rotation.order="YXZ";let Kt=Ey(m),he=Ty(m,Kt),le=Ly(Kt.canvas),Zt=new Worker("assets/hw-worker.js?v="+oh),_t=new Iu({scene:pt,mats:le,reg:m,worker:Zt,diffs:N,onDirty:l=>{u.dirty.add(l),(u.mapDirty||(u.mapDirty=new Set)).add(l)}}),Ht=Math.max(2,Math.min(6,parseInt(ch.get("rd")||Xn("hw_rd",u.touch?"3":"4"),10)||4));_t.setRenderDistance(Ht),dt.far=Ht*16+40,dt.updateProjectionMatrix();let se=await new Promise(l=>{let y=M=>{M.data.type==="ready"&&(Zt.removeEventListener("message",y),l(M.data.spawn))};Zt.addEventListener("message",y),Zt.postMessage({type:"init",seed:P,dim:e,blocks:r,structures:c,diffs:Object.fromEntries([...N].map(([M,A])=>[M,Od(A)]))})}),Ae=T.player&&T.player.dims&&T.player.dims[e];u.dimPos=T.player&&T.player.dims||{},T.player&&(e==="overworld"||Ae)?Object.assign(u,{p:Ae?{x:Ae.x,y:Ae.y,z:Ae.z}:{x:T.player.x,y:T.player.y,z:T.player.z},yaw:(Ae?Ae.yaw:T.player.yaw)||0,pitch:T.player.pitch||0,fly:!!T.player.fly&&!Ae,sel:T.player.sel|0}):(T.player&&(u.sel=T.player.sel|0),u.p={x:se.x,y:se.y,z:se.z},u.yaw=Math.atan2(-(se.stele.x+.5-se.x),-(se.stele.z+.5-se.z)),u.pitch=-.15);let ke=new Zs(new po(new on(1.004,1.004,1.004)),new js({color:1382164,transparent:!0,opacity:.45}));ke.visible=!1,pt.add(ke);let Me=Ry().map(l=>new ei(l)),Ee=new qe(new on(1.01,1.01,1.01),new zn({map:Me[0],transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));Ee.visible=!1,pt.add(Ee);let K=(l,y)=>{let M=document.createElement("canvas");M.width=M.height=64;let A=M.getContext("2d");A.fillStyle=l,A.beginPath(),A.arc(32,32,28,0,7),A.fill(),y&&(A.globalCompositeOperation="destination-out",A.beginPath(),A.arc(44,26,24,0,7),A.fill());let C=new ei(M);return C.colorSpace=bn,C},cn=new Xi(new Pi({map:K("#F2C46B"),depthWrite:!1,fog:!1})),Ge=new Xi(new Pi({map:K("#EDE6D0",!0),depthWrite:!1,fog:!1}));pt.add(cn,Ge);let B=500,w=new Float32Array(B*6),rt=new Float32Array(B*3),ht=new Float32Array(B*3);for(let l=0;l<B;l++)ht[l*3]=Math.random()*24-12,ht[l*3+1]=Math.random()*16,ht[l*3+2]=Math.random()*24-12;let bt=new Dn;bt.setAttribute("position",new Tn(w,3));let Vt=new Zs(bt,new js({color:9414574,transparent:!0,opacity:.55,depthWrite:!1}));Vt.frustumCulled=!1,Vt.visible=!1,pt.add(Vt);let $t=new Dn;$t.setAttribute("position",new Tn(rt,3));let Et=new pa($t,new fo({color:16052712,size:.13,transparent:!0,opacity:.9,depthWrite:!1}));Et.frustumCulled=!1,Et.visible=!1,pt.add(Et),u.weather=pp();let Ct=0;function Qt(l,y,M){if(Vt.visible=M==="rain",Et.visible=M==="snow",!!M){Ct+=l;for(let A=0;A<u.np;A++){let C=ht[A*3],W=ht[A*3+2],J=M==="rain"?16:1.6,yt=y.y+10-(ht[A*3+1]+Ct*J)%16;if(M==="rain"){let ut=A*6;w[ut]=w[ut+3]=y.x+C,w[ut+2]=w[ut+5]=y.z+W,w[ut+1]=yt,w[ut+4]=yt-.45}else{let ut=A*3,vt=Math.sin(Ct*.8+A)*.4;rt[ut]=y.x+C+vt,rt[ut+1]=yt,rt[ut+2]=y.z+W+vt*.6}}bt.setDrawRange(0,u.np*2),$t.setDrawRange(0,u.np),(M==="rain"?bt:$t).attributes.position.needsUpdate=!0}}let ue=new _n,qt=(l,y,M,A,C,W,J)=>{let yt=new qe(new on(l,y,M),new zn({color:A}));return yt.position.set(C,W,J),yt.userData.base=new De(A),ue.add(yt),yt},te=qt(.24,.75,.26,"#26302A",-.14,.375,0),ye=qt(.24,.75,.26,"#26302A",.14,.375,0);qt(.56,.7,.3,"#2F5A34",0,1.1,0);let be=qt(.18,.66,.2,"#E7CDA6",-.38,1.12,0),Oe=qt(.18,.66,.2,"#E7CDA6",.38,1.12,0);qt(.46,.42,.42,"#E7CDA6",0,1.66,0),qt(.5,.14,.46,"#151714",0,1.9,.02),qt(.12,.12,.05,"#E0352B",.16,1.92,-.24),[te,ye,be,Oe].forEach(l=>{l.geometry.translate(0,-l.geometry.parameters.height/2+.05,0),l.position.y+=l.geometry.parameters.height/2-.05}),ue.visible=!1,pt.add(ue);let Q={},Jt=l=>Q[l]||(Q[l]=(()=>{let y=new Image;y.src=he[l];let M=new Yn(y);return M.colorSpace=bn,y.onload=()=>{M.needsUpdate=!0},new Pi({map:M,depthWrite:!0,alphaTest:.3})})());function Mt(l,y,M,A){let C=new Xi(Jt(l));C.scale.set(.42,.42,1),pt.add(C),u.drops.push({id:l,s:C,p:{x:y,y:M,z:A},v:{x:(Math.random()-.5)*2,y:3,z:(Math.random()-.5)*2},age:0})}let kt=(l,y,M)=>{let A=_t.get(l,y,M);return m.flat.solid[A]===1&&(m.flat.boxes[A]||!0)},re=l=>m.get(l)&&m.get(l).kind==="block"?m.num(l):-1,Nt=re("ice"),_e=re("snow_block"),oe=Object.fromEntries((a.mobs||[]).map(l=>[l.id,l])),He=sx(),We=new Map,Nn=0;function On(l,y){for(let M=61;M>0;M--){let A=_t.get(l,M,y);if(m.flat.solid[A])return _t.get(l,M+1,y)||_t.get(l,M+2,y)?null:{y:M+1,n:A};if(m.flat.liquid[A])return null}return null}function dr(l,y,M,A=7){for(let C=-A;C<=A;C++)for(let W=-A;W<=A;W++)for(let J=-A;J<=A;J++)if(m.flat.lightEmit[_t.get(l+J,y+C,M+W)])return!0;return!1}function jn(l,y,M,A,C){let W=rx(He,l,{x:y+.5,y:M,z:A+.5}),J=Dx(l,C);return We.set(W.id,J),pt.add(J),W}let Ti=new Set;function Us(){for(let l of D.villages.around(u.p.x-64,u.p.z-64,u.p.x+64,u.p.z+64))if(!(Ti.has(l.id)||!_t.ready(l.x,l.z))){Ti.add(l.id);for(let y=0;y<l.villagers;y++){let M=Xy(l.id,y,p),A=l.x+(y%2?2:-2),C=l.z+(y-1),W=On(A,C),J=jn(oe.villager,A,W?W.y:l.y+1,C,M.prof.color);Object.assign(J,{home:{x:l.x,z:l.z},village:l.id,role:M,vi:y})}}}function Dr(l){if(oe.villager&&Us(),e==="overworld"&&u.horse&&!u.horseMob&&oe.horse&&_t.ready(u.horse.x,u.horse.z)){let ut=jn(oe.horse,Math.floor(u.horse.x),u.horse.y,Math.floor(u.horse.z));ut.tame=!0,u.horse.saddled&&Mm(ut),u.horseMob=ut}if(e==="overworld")for(let ut=u.petsPending.length-1;ut>=0;ut--){let vt=u.petsPending[ut];if(!oe[vt.type]||!_t.ready(vt.x,vt.z))continue;u.petsPending.splice(ut,1);let jt=jn(oe[vt.type],Math.floor(vt.x),vt.y,Math.floor(vt.z));Object.assign(jt,{tame:!0,sit:!!vt.sit,name:vt.name||""}),Sm(jt),Am(jt)}let y=Math.random()*Math.PI*2,M=14+Math.random()*14,A=Math.floor(u.p.x+Math.cos(y)*M),C=Math.floor(u.p.z+Math.sin(y)*M);if(!_t.ready(A,C))return;let W=On(A,C);if(!W)return;let J=e==="overworld"?D.biomeOf(A,C):"",yt=J==="snowfield"&&(W.n===_e||W.n===Nt);if(Qa(He,"animal")<Hu.animal&&(W.n===m.num("grass")||yt)&&l>.3){let ut=J,vt=Object.values(oe).filter(Fe=>Fe.kind==="animal"&&(yt?Fe.biome==="snowfield":!Fe.biome||Fe.biome===ut));if(!vt.length)return;let jt=Math.random()*vt.reduce((Fe,je)=>Fe+(je.w??1),0),we=vt[0];for(let Fe of vt)if(jt-=Fe.w??1,jt<=0){we=Fe;break}let Te=1+Math.floor(Math.random()*3);for(let Fe=0;Fe<Te&&Qa(He,"animal")<Hu.animal;Fe++){let je=A+Fe%2,An=C+(Fe>>1),Ce=On(je,An);Ce&&jn(we,je,Ce.y,An)}}else t.quizMobs&&Qa(He,"quiz")<Hu.quiz&&ox(l,dr(A,W.y,C))&&oe.quizling&&jn(e==="shadow"&&oe.shadowling?oe.shadowling:oe.quizling,A,W.y,C)}function Nr(l,y,M){Nn+=l,Nn>2.5&&u.started&&(Nn=0,Dr(e==="shadow"?0:y));for(let A=He.list.length-1;A>=0;A--){let C=He.list[A],W=We.get(C.id),J=Math.hypot(C.p.x-u.p.x,C.p.z-u.p.z);if(C.riding){C.p.x=u.p.x,C.p.y=u.p.y,C.p.z=u.p.z,C.yaw=u.yaw,C.v.x=u.v.x,C.v.z=u.v.z,rh(W,C,M/1e3);continue}if(C.gone){C.goneT=(C.goneT||0)+l,rh(W,C,M/1e3),C.goneT>.35&&(pt.remove(W),We.delete(C.id),He.list.splice(A,1));continue}if(ax(C,y,J)){C.gone=!0,C.goneT=0,C.village&&Ti.delete(C.village);continue}let yt=C.tame&&Pr(C);if(yt&&!C.sit&&J>kp&&!u.ride&&l&&(C.p={x:u.p.x,y:u.p.y+.2,z:u.p.z},C.v={x:0,y:0,z:0}),!_t.ready(C.p.x,C.p.z))continue;if(yt){let vt=C.def.guard&&!C.sit?zp(C,He.list):null;vt&&Math.hypot(vt.p.x-C.p.x,vt.p.z-C.p.z)<1.8&&(vt.held=.3,vt.guarded||(vt.guarded=!0,Tt(`${C.def.name_zh}\u64CB\u4F4F\u932F\u984C\u602A\u4E86\uFF01\u5FEB\u53BB\u7B54\u984C\u6253\u6557\u5B83`))),Op(C,u.p,l,vt?vt.p:null)}else lx(C,u.p,l,Math.random);C.v.y-=20*l,C.v.y<-20&&(C.v.y=-20);let ut=vu(C.p,C.v,l,kt,{w:Math.min(.9,C.def.size[0]),h:C.def.size[1],canStep:!0,grounded:C.onGround});C.onGround=ut.onGround,m.flat.liquid[_t.get(C.p.x,C.p.y+.3,C.p.z)]&&(C.v.y=2),rh(W,C,M/1e3),C.sit&&(W.position.y-=.12)}Nx(.35+.65*y)}function di(l,y,M){let A,C;l==="screen"?(Ye.set(y/innerWidth*2-1,-(M/innerHeight)*2+1,.5).unproject(dt).sub(dt.position).normalize(),A={x:dt.position.x,y:dt.position.y,z:dt.position.z},C={x:Ye.x,y:Ye.y,z:Ye.z}):(A=si(),C=In());let W=l==="screen"?bi("screen",y,M):bi("center"),J=null,yt=u.view==="tp"&&l==="screen"?8:4.5;W&&(yt=Math.min(yt,W.dist+.5));for(let ut of He.list){if(ut.gone||ut.riding)continue;let vt=Cr(A,C,ut.p,ut.def.size[0],ut.def.size[1]);vt!=null&&vt<yt&&(yt=vt,J=ut)}for(let ut of u.vehicles){if(u.ride&&u.ride.veh===ut)continue;let vt=Cr(A,C,ut.p,1.3,.9);vt!=null&&vt<yt&&(yt=vt,J=ut.m)}if(Y.obj){let ut=Cr(A,C,Y.obj.position,.7,.85);ut!=null&&ut<yt&&(yt=ut,J=Y.m)}if(u.boss){let ut=Cr(A,C,u.boss.p,3.6,3.6);ut!=null&&ut<yt+1&&(yt=ut,J=u.boss.m)}return J}function pi(){try{return hx(JSON.parse(localStorage.getItem("ke_mistakes")||"{}"))}catch{return[]}}function is(l,y=0){if(l.kind==="vehicle"){ph(l.veh);return}if(l.kind==="robot"){Or();return}if(l.kind==="boss"){g_();return}if(l.type==="horse"){n_(l);return}if(l.kind==="villager"){if(!t.trading){Tt("\u5275\u9020\u6A21\u5F0F\u88E1\u6751\u6C11\u4E0D\u505A\u751F\u610F\uFF0C\u6771\u897F\u90FD\u5728\u80CC\u5305\u76EE\u9304\u88E1");return}me(l);return}if(Pr(l)){wm(l);return}if(l.kind==="animal"&&L.slots[u.sel]&&L.slots[u.sel].id===(l.def.food||"wheat")){t.consume&&hi(L,u.sel,1),wt();let M=Date.now();l.love=M,Tt(`${l.def.name_zh}\u5403\u4E86${m.name(l.def.food||"wheat")}\uFF0C\u597D\u958B\u5FC3`),Ie("fed:"+l.type);let A=op(He.list,l,M);if(A&&Qa(He,"animal")<rp){let C=jn(l.def,Math.floor((l.p.x+A.p.x)/2),Math.floor(l.p.y),Math.floor((l.p.z+A.p.z)/2));We.get(C.id).scale.setScalar(.65),l.love=0,A.love=0,Tt(`\u751F\u4E86\u4E00\u96BB\u5C0F${l.def.name_zh}\uFF01`),u.stats.bred=(u.stats.bred||0)+1,Ie("bred")}else A&&Tt("\u52D5\u7269\u592A\u591A\u4E86\uFF0C\u5148\u4E0D\u751F");return}if(l.kind==="animal"&&l.def.noHit){Tt(`${l.def.name_zh}\u5728\u6162\u6162\u5403${m.name(l.def.food||"wheat")}\uFF0C\u4E0D\u8981\u5435\u7260\u3002\u62FF${m.name(l.def.food||"wheat")}\u9935\u7260\u770B\u770B`);return}if(l.kind==="animal"){let M=L.slots[u.sel],A=!y&&!!(M&&m.toolOf(M.id)&&m.toolOf(M.id).type==="sword"),C=cx(l,A||y>=2,Math.random);if(l.v.y=4,l.v.x+=(l.p.x-u.p.x)*1.5,l.v.z+=(l.p.z-u.p.z)*1.5,A){let W=fr(L,u.sel,m);W.broke&&Tt(`\u4F60\u7684${m.name(W.id)}\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01`),wt()}if(C&&C.drops)for(let W=0;W<C.drops.n;W++)Mt(C.drops.id,l.p.x,l.p.y+.6,l.p.z);C&&C.meat&&Mt(C.meat.id,l.p.x,l.p.y+.6,l.p.z);return}l.busy||(l.busy=!0,gi(),document.pointerLockElement&&document.exitPointerLock(),u.overlay="ask",ja(Rt.ov,{ids:pi(),recent:30,onDone:(M,A)=>{if(u.overlay=null,l.busy=!1,M&&l.def.tough&&!l.hurt){l.hurt=!0,Tt("\u6697\u5F71\u932F\u984C\u602A\u6643\u4E86\u4E00\u4E0B\uFF0C\u518D\u7B54\u5C0D\u4E00\u984C\u5C31\u80FD\u6253\u6557\u5B83\uFF01");return}if(M){let C=ux(!0,A)+(l.def.tough?2:0);fi(S,C),X(),l.gone=!0,l.goneT=0,Tt(`\u6253\u6557\u932F\u984C\u602A\uFF01 +${C} \u91D1\u5E63`),u.dirtyMeta=!0,fn(),u.stats.quizWins=(u.stats.quizWins||0)+1,Ie("quiz_wins")}else if(M===!1){let C=u.p.x-l.p.x,W=u.p.z-l.p.z,J=Math.hypot(C,W)||1;u.v.x=C/J*7,u.v.z=W/J*7,u.v.y=4.5,l.p.x-=C/J*1.5,l.p.z-=W/J*1.5,Tt("\u88AB\u932F\u984C\u602A\u63A8\u958B\u4E86\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01")}}}))}let Zn=(l,y,M)=>_t.get(l,y,M),ki=(l,y,M)=>{let A=m.get(_t.get(l,y,M));return A&&A.rail?{shape:A.rail,powered:!!A.powered}:null},Rt=dA();function Tt(l){for(;Rt.toasts.children.length>3;)Rt.toasts.firstChild.remove();let y=I("div",{class:"toast"},l);Rt.toasts.append(y),setTimeout(()=>y.remove(),2200)}function vs(l){let y=I("div",{class:"toast ach"},I("i",{class:"badge"}),I("span",{},"\u6210\u5C31\u9054\u6210\uFF1A",I("b",{},l.name_zh),l.coins&&t.coins?`\u3000+${l.coins} \u91D1\u5E63`:""));Rt.toasts.append(y),setTimeout(()=>y.remove(),3500)}function Ie(l,y=1){ty(R,l,y),u.dirtyMeta=!0;for(let M of ey(R,F))vs(M),M.coins&&t.coins&&(fi(S,M.coins),X())}let Fi=()=>Math.max(5,Math.min(100,parseInt(Xn("hw_daily_goal","20"),10)||20)),E=0;function H(){let l=Fi();Rt.learnCnt.textContent=E+"/"+l,Rt.learnBar.style.width=Math.min(100,E/l*100)+"%",Rt.learnPill.classList.toggle("done",E>=l)}function U(){try{E=Vy()}catch{}H()}By(l=>{let y=E;U(),Ie("answers"),l&&Ie("answers_ok"),y<Fi()&&E>=Fi()&&Tt("\u4ECA\u5929\u7684\u5B78\u7FD2\u76EE\u6A19\u9054\u6210\u4E86\uFF01\u597D\u68D2\uFF01")});function $(){let l=document.getElementById("pinbox"),y=window.KSParentPin;if(l.innerHTML="",!y||!y.isSet()){l.append(I("div",{class:"pin-ask"},I("p",{},"\u6539\u6BCF\u65E5\u76EE\u6A19\u8981\u5BB6\u9577\u5BC6\u78BC\u3002\u8ACB\u5148\u5230\u5B78\u7FD2\u7AD9\u7684\u300C\u5BB6\u9577\u300D\u9801\u8A2D\u5B9A\u5BB6\u9577\u5BC6\u78BC\u3002"),I("a",{class:"btn ghost",href:"../../#parent"},"\u524D\u5F80\u5BB6\u9577\u9801")));return}let M=I("input",{class:"typein",type:"password",inputmode:"numeric",maxlength:"6",autocomplete:"off",placeholder:"\u5BB6\u9577\u5BC6\u78BC","aria-label":"\u5BB6\u9577\u5BC6\u78BC"}),A=I("input",{class:"typein",type:"number",min:"5",max:"100",value:String(Fi()),"aria-label":"\u6BCF\u65E5\u984C\u6578"}),C=()=>{if(!y.verify(M.value.trim())){Tt("\u5BC6\u78BC\u4E0D\u5C0D"),M.value="";return}Ui("hw_daily_goal",String(Math.max(5,Math.min(100,+A.value||20)))),H(),Tt("\u6BCF\u65E5\u76EE\u6A19\u6539\u6210 "+Fi()+" \u984C"),ee()};[M,A].forEach(W=>W.addEventListener("keydown",J=>{J.stopPropagation(),J.key==="Enter"&&C()})),l.append(I("div",{class:"pin-ask"},I("p",{},"\u5BB6\u9577\uFF1A\u6BCF\u5929\u8981\u7B54\u5E7E\u984C\uFF085\u2013100\uFF09"),I("div",{class:"typerow"},M,A,I("button",{class:"btn",onclick:C},"\u78BA\u5B9A")))),setTimeout(()=>M.focus(),50)}function O(l,y,M,A){Ie("placed"),(A==="torch"||A==="scaffold")&&Ie("place:"+A);let C=u.recentPlaced||(u.recentPlaced=[]);C.push([l,y,M]),C.length>80&&C.shift(),!R.done.house&&iy(C,l,y,M)>=30&&Ie("house");let W=st.build,J=l+","+y+","+M;W&&e==="overworld"&&Yu(W,_.area,l,y,M)&&!W.cells.includes(J)&&W.cells.length<3e3&&W.cells.push(J)}function b(){let l=!1;for(let y of ks())R.stats["boss:"+y]||(R.stats["boss:"+y]=1,l=!0);l&&Ie("boss",0)}let k=S.coins;function X(){S.coins>k&&gn("coin"),k=S.coins,Rt.coins.textContent=S.coins}let q="";function V(){let l=Cp(xt.hp),y=l.join();y!==q&&(q=y,Rt.hearts.innerHTML="",l.forEach(M=>Rt.hearts.append(I("i",{class:"ht "+M}))))}function It(l){if(u.dead||l<=0||!t.damage)return;let y=l,M=Za(u.armor,m);if(l=ip(l,M),M&&(np(u.armor,u.armorDur,m,y).forEach(W=>Tt(`\u4F60\u7684${m.name(W)}\u7A7F\u820A\u4E86\uFF0C\u8F15\u8F15\u88C2\u958B\u56C9\u3002\u518D\u505A\u4E00\u4EF6\u65B0\u7684\u5427\uFF01`)),an(),u.dirtyMeta=!0),l<=0)return;let A=Ep(xt,l);V(),u.dirtyMeta=!0,gn("hurt"),Rt.flash.classList.remove("on"),Rt.flash.offsetWidth,Rt.flash.classList.add("on"),A&&at()}function at(){Vo(!0),u.dead=!0,gi(),document.pointerLockElement&&document.exitPointerLock(),u.overlay="dead";let l=Rt.ov;l.innerHTML="",l.hidden=!1,l.append(I("div",{class:"panel start"},I("h2",{},"\u4F60\u6688\u5012\u4E86\uFF01"),I("p",{},"\u5225\u64D4\u5FC3\uFF0C\u80CC\u5305\u88E1\u7684\u6771\u897F\u90FD\u9084\u5728\u3002"),I("button",{class:"btn big",onclick:Lt},u.bed&&e==="overworld"?"\u56DE\u5230\u5E8A\u908A":"\u56DE\u5230\u51FA\u751F\u9EDE")))}function Lt(){let l=Rp(u.bed,se,!!u.bed&&e==="overworld");u.p={x:l.x,y:l.y,z:l.z},u.v={x:0,y:0,z:0},u.fallTop=l.y,xt.hp=20,u.dead=!1,V(),Ne(),u.dirtyMeta=!0,Tt(u.bed?"\u5728\u5E8A\u908A\u9192\u4F86\u4E86":"\u56DE\u5230\u51FA\u751F\u9EDE\u4E86")}function wt(){Rt.hotbar.innerHTML="";for(let y=0;y<9;y++){let M=L.slots[y];Rt.hotbar.append(I("button",{class:"slot"+(y===u.sel?" on":""),"aria-label":M?m.name(M.id):"\u7A7A\u683C",onpointerdown:A=>{A.stopPropagation(),u.sel=y,wt()}},M?I("img",{src:he[M.id],alt:""}):null,M&&M.count>1?I("span",{class:"cnt"},M.count):null,At(M),I("span",{class:"key"},y+1)))}let l=L.slots[u.sel];Rt.selName.textContent=l?m.name(l.id):""}function At(l){let y=ix(l,m);return!y||y.left>=y.max?null:I("span",{class:"dur"+(y.frac<.25?" low":"")},I("i",{style:"width:"+Math.round(y.frac*100)+"%"}))}function Yt(l=4){let y=new Set,M=Math.floor(u.p.x),A=Math.floor(u.p.y),C=Math.floor(u.p.z);for(let W=-l;W<=l;W++)for(let J=-l;J<=l;J++)for(let yt=-l;yt<=l;yt++){let ut=_t.get(M+yt,A+W,C+J);ut&&y.add(m.get(ut).id)}return y}let xe=()=>({near:Yt(),owned:new Set(S.owned)}),Pt=-1,Gt=null,Pe=null,fe=l=>l==="inv"?L:l==="chest"?mt[Pe]:null,Se=(l,y)=>l==="armor"?u.armor[y]?{id:u.armor[y],count:1,dur:u.armorDur[y]}:null:fe(l).slots[y];function un(l,y,M){if(!Gt){Se(l,y)&&(Gt={c:l,i:y}),M();return}let A=Gt;if(Gt=null,A.c===l&&A.i===y){M();return}if(l==="armor"||A.c==="armor"){let[C,W,J,yt]=l==="armor"?[A.c,A.i,l,y]:[l,y,A.c,A.i];if(C==="armor"){M();return}let ut=fe(C),vt=ut.slots[W],jt=vt&&m.get(vt.id),we=u.armor[yt];if(vt&&!(jt.armor&&jt.armor.slot===yt)){Tt("\u9019\u500B\u4E0D\u80FD\u7A7F\u5728\u9019\u88E1"),M();return}let Te=u.armorDur[yt],Fe=we?Number.isFinite(Te)?{id:we,count:1,dur:Te}:{id:we,count:1}:null;vt?(u.armor[yt]=vt.id,u.armorDur[yt]=Number.isFinite(vt.dur)?vt.dur:null,vt.count>1?(vt.count--,Fe&&Sn(ut,we,1,x)):ut.slots[W]=Fe):we&&(u.armor[yt]=null,u.armorDur[yt]=null,ut.slots[W]=Fe),an(),u.dirtyMeta=!0,wt(),M();return}A.c===l?Td(fe(l),A.i,y,x):Cd(fe(A.c),A.i,fe(l),y,x),u.dirtyMeta=!0,wt(),M()}let Bt=(l,y,M,A="")=>{let C=Se(l,y),W=Gt&&Gt.c===l&&Gt.i===y;return I("button",{class:"slot"+(W?" pick":"")+A,title:C?m.name(C.id):"",onclick:()=>un(l,y,M)},C?I("img",{src:he[C.id],alt:""}):null,C&&C.count>1?I("span",{class:"cnt"},C.count):null,At(C))},yn=["\u982D","\u8EAB","\u817F","\u8173"];function Re(l){let y=Za(u.armor,m);return I("div",{class:"armor-row"},yn.map((M,A)=>I("div",{class:"armor-slot"},Bt("armor",A,l),I("small",{},M))),I("small",{class:"muted"},`\u8B77\u7532 ${y} \u9EDE\uFF08\u53D7\u50B7\u5C11 ${Math.min(80,y*4)}%\uFF09`))}function an(){if(Rt.armor){let l=Za(u.armor,m);Rt.armor.textContent=l?`\u8B77\u7532 ${l}`:""}}function ne(){let l=Rt.ov;l.innerHTML="",l.hidden=!1;let y=mt[Pe]||(mt[Pe]=Ar(27)),M=I("div",{class:"inv-grid"});for(let W=0;W<27;W++)M.append(Bt("chest",W,ne));let A=I("div",{class:"inv-grid"});for(let W=9;W<36;W++)A.append(Bt("inv",W,ne));let C=I("div",{class:"inv-grid hbrow"});for(let W=0;W<9;W++)C.append(Bt("inv",W,ne," hb"));return l.append(I("div",{class:"panel inv"},I("div",{class:"p-head"},I("h2",{},"\u7BB1\u5B50"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),I("p",{class:"muted"},"\u9EDE\u4E00\u683C\u3001\u518D\u9EDE\u53E6\u4E00\u683C\u5C31\u80FD\u642C\u904E\u53BB\uFF08\u7BB1\u5B50 \u2194 \u80CC\u5305\uFF09\u3002"),M,I("h3",{},"\u80CC\u5305"),A,C)),y}function Ke(){let l=Rt.ov;l.innerHTML="",l.hidden=!1;let y=I("div",{class:"inv-grid"}),M=yt=>Bt("inv",yt,Ke,yt<9?" hb":"");for(let yt=9;yt<36;yt++)y.append(M(yt));let A=I("div",{class:"inv-grid hbrow"});for(let yt=0;yt<9;yt++)A.append(M(yt));let C=I("div",{class:"craft"},I("h3",{},"\u5408\u6210"));if(t.creative){let yt=I("div",{class:"craft"},I("h3",{},"\u65B9\u584A\u76EE\u9304\uFF08\u7121\u9650\uFF09"),I("p",{class:"muted"},"\u9EDE\u4E00\u4E0B\u5C31\u653E\u9032\u5FEB\u6377\u5217\u76EE\u524D\u9078\u7684\u90A3\u683C\u3002")),ut=I("div",{class:"cat-grid"});Jd(m).forEach(vt=>ut.append(I("button",{class:"slot",title:m.name(vt),onclick:()=>{L.slots[u.sel]={id:vt,count:64},u.dirtyMeta=!0,wt(),Ke(),Tt(`${m.name(vt)} \u653E\u9032\u7B2C ${u.sel+1} \u683C`)}},I("img",{src:he[vt],alt:""})))),yt.append(ut),l.append(I("div",{class:"panel inv"},I("div",{class:"p-head"},I("h2",{},"\u80CC\u5305\uFF08\u5275\u9020\u6A21\u5F0F\uFF09"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),I("div",{class:"inv-wrap"},I("div",{},I("p",{class:"muted"},"\u9EDE\u4E00\u683C\u3001\u518D\u9EDE\u53E6\u4E00\u683C\u5C31\u80FD\u4EA4\u63DB\u3002\u6700\u4E0B\u9762\u4E00\u6392\uFF1D\u5FEB\u6377\u5217\u3002"),y,A),yt)));return}let W=xe(),J={needs:"\u8981\u7AD9\u5728\u5DE5\u4F5C\u53F0\u65C1\u908A",blueprint:"\u8981\u5148\u5728\u5546\u5E97\u8CB7\u85CD\u5716"};v.forEach(yt=>{let ut=Tu(L,yt,W),vt=ut.ok;yt.blueprint&&ut.reason==="blueprint"&&!Object.keys(yt.in).some(jt=>jt!=="stick"&&ui(L,jt)>0)||C.append(I("div",{class:"rcp"+(vt?"":" no")},I("img",{src:he[yt.out.id],alt:""}),I("div",{class:"rcp-t"},I("b",{},`${yt.name_zh} \xD7${yt.out.count}`),I("small",{},Object.keys(yt.in).map(jt=>`${m.name(jt)} ${ui(L,jt)}/${yt.in[jt]}`).join("\u3001")+(J[ut.reason]?"\u3000\xB7 "+J[ut.reason]:""))),I("button",{class:"btn small",onclick:()=>{let jt=Rd(L,yt,x,xe());jt.ok?(Tt(`\u505A\u597D\u4E86\uFF1A${yt.name_zh} \xD7${yt.out.count}`),u.dirtyMeta=!0,Ie("craft:"+yt.out.id)):Tt({full:"\u80CC\u5305\u6EFF\u4E86",needs:"\u8981\u7AD9\u5728\u5DE5\u4F5C\u53F0\u65C1\u908A",blueprint:"\u8981\u5148\u5728\u5546\u5E97\u8CB7\u85CD\u5716"}[jt.reason]||"\u6750\u6599\u4E0D\u5920"),Ke(),wt()}},"\u88FD\u4F5C")))}),l.append(I("div",{class:"panel inv"},I("div",{class:"p-head"},I("h2",{},"\u80CC\u5305"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),I("div",{class:"inv-wrap"},I("div",{},I("p",{class:"muted"},"\u9EDE\u4E00\u683C\u3001\u518D\u9EDE\u53E6\u4E00\u683C\u5C31\u80FD\u4EA4\u63DB\u3002\u6700\u4E0B\u9762\u4E00\u6392\uFF1D\u5FEB\u6377\u5217\u3002\u4E0A\u9762\u662F\u76D4\u7532\uFF1A\u628A\u76D4\u7532\u9EDE\u5230\u5C0D\u7684\u683C\u5B50\u5C31\u7A7F\u4E0A\u3002"),Re(Ke),y,A),C)))}let Un=ly(m);function Ze(){let l=Rt.ov;l.innerHTML="",l.hidden=!1;let y=I("div",{class:"shop"}),M=gx(Z,ks());Un.filter(A=>!A.id.startsWith("portal_")||M&&A.id===M.block).forEach(A=>y.append(I("div",{class:"offer"+(A.locked?" locked":"")},I("img",{src:he[A.id],alt:""}),I("div",{class:"of-t"},I("b",{},`${A.name_zh}${A.qty>1?" \xD7"+A.qty:""}`),I("small",{},A.locked?`\uFF08${A.locked}\uFF09`:`${A.price} \u91D1\u5E63${A.desc?"\u3000"+A.desc:""}`)),Ro(S,A.id)?I("span",{class:"owned"},"\u5DF2\u64C1\u6709"):I("button",{class:"btn small",disabled:A.locked?!0:null,onclick:()=>hn(A)},A.locked?"\u672A\u958B\u653E":"\u8CFC\u8CB7")))),l.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},"\u5546\u5E97\u3000",I("span",{class:"coin"}),` ${S.coins}`),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),I("p",{class:"muted"},"\u91D1\u5E63\u600E\u9EBC\u4F86\uFF1F\u53BB\u300C\u7DF4\u7FD2\u77F3\u7891\u300D\u7B54\u82F1\u6587\u984C\uFF1A\u7B54\u5C0D 1 \u679A\u3001\u6253\u5B57\u984C 2 \u679A\u3002"),y))}function hn(l){let y=cy(S,L,l,x);y.ok?(Ie("bought"),Ie("buy:"+l.id),Tt(l.blueprint?`\u62FF\u5230 ${l.name_zh}\uFF01\u53BB\u5DE5\u4F5C\u53F0\u505A\u505A\u770B`:`\u8CB7\u5230 ${l.name_zh} \xD7${l.qty}`),u.dirtyMeta=!0,X(),wt(),fn()):Tt({coins:"\u91D1\u5E63\u4E0D\u5920\uFF0C\u53BB\u77F3\u7891\u7B54\u984C\u5427\uFF01",full:"\u80CC\u5305\u6EFF\u4E86",locked:"\u9084\u6C92\u958B\u653E",owned:"\u5DF2\u7D93\u6709\u4E86"}[y.reason]||"\u8CB7\u4E0D\u4E86"),Ze()}let Cn=null;function de(){let l=Rt.ov,y=tt[Cn]||(tt[Cn]=xp());l.innerHTML="",l.hidden=!1;let M=y.jobs[0],A=I("div",{class:"shop"});Ot.forEach(W=>{let J=ui(L,W.in);A.append(I("div",{class:"offer"+(J?"":" locked")},I("img",{src:he[W.in],alt:""}),I("div",{class:"of-t"},I("b",{},`${m.name(W.in)} \u2192 ${m.name(W.out)}`),I("small",{},`\u6709 ${J} \u500B \xB7 \u6BCF\u500B ${W.time} \u79D2`)),I("button",{class:"btn small",onclick:()=>{let yt=_p(y,L,W,pe);yt.ok||Tt(yt.reason==="fuel"?"\u8981\u653E\u7164\u70AD\u7576\u71C3\u6599":"\u6C92\u6709\u6750\u6599"),u.dirtyMeta=!0,wt(),de()}},"\u653E\u9032\u53BB")))});let C=Object.values(y.done).reduce((W,J)=>W+J,0);l.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},"\u7194\u7210"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),I("p",{class:"muted"},`\u71C3\u6599\u9084\u80FD\u71D2 ${Math.max(0,y.fuel-y.jobs.length)} \u500B\uFF08\u80CC\u5305\u7164\u70AD ${ui(L,"coal")}\uFF1B1 \u500B\u7164\u70AD\u71D2 ${pe} \u500B\uFF09`),I("div",{class:"furnace-st"},M?`\u6B63\u5728\u71D2\uFF1A${m.name(M.in)}\uFF08\u9084\u8981 ${Math.ceil(M.left)} \u79D2\uFF0C\u6392\u968A ${y.jobs.length} \u500B\uFF09`:"\u7210\u5B50\u7A7A\u8457"),I("div",{class:"row"},I("button",{class:"btn",disabled:C?null:!0,onclick:()=>{let W=bp(y,L,x);W&&(Tt(`\u62FF\u51FA ${W} \u500B`),Ie("smelted",W)),u.dirtyMeta=!0,wt(),de()}},`\u62FF\u51FA\u4F86\uFF08${C}\uFF09`)),A))}let vi=null,Oi=(l,y)=>{try{return JSON.parse(localStorage.getItem(l)||"null")||y}catch{return y}},ks=()=>mx(Oi("hw_portal_rewards",[]),Oi("hi_save",null),Z),uh='<svg viewBox="0 0 64 64" width="72" height="72" aria-hidden="true"><path d="M20 30v-8a12 12 0 0 1 24 0v8h-6v-8a6 6 0 0 0-12 0v8z" fill="#26302A"/><polygon points="12,30 52,28 54,58 10,60" fill="#E0352B"/><polygon points="12,30 52,28 50,34 14,35" fill="rgba(0,0,0,.15)"/><circle cx="32" cy="44" r="4" fill="#EFEBDD"/><rect x="30" y="44" width="4" height="9" fill="#EFEBDD"/></svg>';function hh(){let l=Z.find(C=>C.map===vi),y=Rt.ov;if(y.innerHTML="",y.hidden=!1,!l){Ne();return}let M=Object.keys(l.reward.items).map(C=>`${m.name(C)} \xD7${l.reward.items[C]}`).join("\u3001"),A=Pp(l.map,Z,ks());if(!A.ok){y.append(I("div",{class:"panel start"},I("div",{class:"p-head"},I("h2",{},"\u50B3\u9001\u9580\u30FB"+l.name_zh),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),I("div",{class:"padlock",html:uh}),I("p",{class:"big"},`\u5148\u6253\u5012 ${A.need.boss_zh} \u624D\u80FD\u9032\u5165`),I("p",{class:"muted"},`\u5F9E\u300C${A.need.name_zh}\u300D\u50B3\u9001\u9580\u9032\u53BB\uFF0C\u6253\u5012 ${A.need.boss_zh}\uFF0C\u9019\u500B\u50B3\u9001\u9580\u5C31\u6703\u6253\u958B\u3002`),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:Ne},"\u77E5\u9053\u4E86"))));return}y.append(I("div",{class:"panel start"},I("div",{class:"p-head"},I("h2",{},"\u50B3\u9001\u9580\u30FB"+l.name_zh),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),I("p",{},`\u7A7F\u904E\u50B3\u9001\u9580\u5230\u52C7\u8005\u5CF6\u7684\u300C${l.name_zh}\u300D\u5192\u96AA\u3002\u6253\u5012\u90A3\u88E1\u7684 Boss\uFF0C\u56DE\u4F86\u53EF\u4EE5\u9818\uFF1A${l.reward.coins} \u91D1\u5E63\u3001${M}\u3002`),I("p",{class:"muted"},"\u4F60\u5728\u65B9\u584A\u4E16\u754C\u7684\u6771\u897F\u90FD\u6703\u81EA\u52D5\u5B58\u597D\u3002"),I("div",{class:"row"},I("button",{class:"btn big",onclick:async()=>{await fn(),u.leaving=fx(l.map),location.href=u.leaving}},"\u9032\u5165"),I("button",{class:"btn ghost",onclick:Ne},"\u5148\u4E0D\u8981"))))}function gt(){if(!t.portals)return 0;let l;try{l=JSON.parse(localStorage.getItem("hw_portal_rewards")||"[]")}catch{l=[]}let y=dx(l,ft);for(let M of y){let A=px(M,Z,L,S,x);if(ft.push(M.id),!!A.ok){for(let C in A.leftovers)for(let W=0;W<A.leftovers[C];W++)Mt(C,u.p.x,u.p.y+1,u.p.z);Tt(`\u5F9E${A.name_zh}\u5E36\u56DE\u4F86\uFF1A${A.coins} \u91D1\u5E63\u3001${Object.keys(A.items).map(C=>m.name(C)+" \xD7"+A.items[C]).join("\u3001")}`)}}return y.length&&(X(),wt(),u.dirtyMeta=!0,fn()),b(),y.length}let zt=null;function me(l){zt=l,l.busy=!0,en("trade")}function ie(){let l=zt,y=Rt.ov;if(!l)return Ne();y.innerHTML="",y.hidden=!1;let M=l.role,A=lr(),C=I("div",{class:"shop"});M.prof.offers.forEach(J=>{let yt=J.blueprint||J.give,ut=!!J.blueprint,vt=ut&&m.blueprints.find(we=>we.id===J.blueprint),jt=ut&&Ro(S,J.blueprint);C.append(I("div",{class:"offer"},I("img",{src:he[yt],alt:""}),I("div",{class:"of-t"},I("b",{},ut?vt.name_zh:`${m.name(yt)}${J.count>1?" \xD7"+J.count:""}`),I("small",{},`${J.price} \u91D1\u5E63${ut?"\u3000"+(vt.desc||""):""}`)),jt?I("span",{class:"owned"},"\u5DF2\u64C1\u6709"):I("button",{class:"btn small",onclick:()=>{let we=qy(S,L,J,x);we.ok?(gn("trade"),Ie("traded"),Ie("bought"),Tt(ut?`\u62FF\u5230 ${vt.name_zh}\uFF01`:`\u8CB7\u5230 ${m.name(yt)} \xD7${J.count}`),u.dirtyMeta=!0,X(),wt(),fn()):Tt({coins:"\u91D1\u5E63\u4E0D\u5920\uFF0C\u53BB\u77F3\u7891\u7B54\u984C\u6216\u63A5\u82F1\u6587\u59D4\u8A17\u5427\uFF01",full:"\u80CC\u5305\u6EFF\u4E86",owned:"\u5DF2\u7D93\u6709\u4E86"}[we.reason]||"\u8CB7\u4E0D\u4E86"),ie()}},"\u8CFC\u8CB7")))});let W=I("div",{class:"quests"});M.quests.forEach(J=>{let yt=jd(st,J,A),ut=Object.keys(J.reward.items||{}).map(vt=>`${m.name(vt)} \xD7${J.reward.items[vt]}`).join("\u3001");W.append(I("div",{class:"offer quest"+(yt?" locked":"")},I("div",{class:"of-t"},I("b",{},"\u82F1\u6587\u59D4\u8A17\uFF1A"+J.title_zh),I("small",{},`${J.desc}\uFF0C\u7B54\u5C0D ${J.need} \u984C \u2192 ${J.reward.coins} \u91D1\u5E63\u3001${ut}`)),yt?I("span",{class:"owned"},"\u4ECA\u5929\u5B8C\u6210\u4E86"):I("button",{class:"btn small",onclick:()=>{u.overlay="quest",Wy(Rt.ov,{quest:J,onDone:vt=>{if(u.overlay="trade",vt>=0){let jt=$y(st,J,vt,A,S,L,x);if(jt.ok){for(let we in jt.leftovers)for(let Te=0;Te<jt.leftovers[we];Te++)Mt(we,u.p.x,u.p.y+1,u.p.z);Tt(`\u59D4\u8A17\u5B8C\u6210\uFF01 +${jt.coins} \u91D1\u5E63\u3001${ut}`),X(),wt(),u.dirtyMeta=!0,fn(),u.stats.quests=(u.stats.quests||0)+1,Ie("quests")}else Tt(`\u7B54\u5C0D ${vt} \u984C\uFF0C\u8981 ${J.need} \u984C\u624D\u7B97\u5B8C\u6210\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01`)}ie()}})}},"\u63A5\u59D4\u8A17")))}),y.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},`\u6751\u6C11\u30FB${M.prof.name_zh}\u3000`,I("span",{class:"coin"}),` ${S.coins}`),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),I("h3",{},"\u4EA4\u6613"),C,I("h3",{},"\u82F1\u6587\u59D4\u8A17"),I("p",{class:"muted"},"\u6BCF\u500B\u59D4\u8A17\u6BCF\u5929\u53EF\u4EE5\u9818\u4E00\u6B21\u734E\u3002"),W,I("h3",{},"\u5EFA\u7BC9\u59D4\u8A17\uFF08\u770B\u82F1\u6587\u84CB\u6771\u897F\uFF09"),ze(l,A)))}function ze(l,y){let M=I("div",{class:"quests"}),A=st.build,C=_.perDay,W=R.stats.builds||0,J=Zu(st,y),yt=vt=>Object.keys(vt.items||{}).map(jt=>`${m.name(jt)} \xD7${vt.items[jt]}`).join("\u3001");if(M.append(I("p",{class:"muted"},`\u5148\u8B80\u82F1\u6587\uFF0C\u770B\u4E0D\u61C2\u518D\u6309\u5DE6\u4E0A\u89D2\u7684\u300C\u4E2D\u6587\u63D0\u793A\u300D\u3002\u4E00\u5929\u6700\u591A\u5B8C\u6210 ${C} \u500B\uFF08\u4ECA\u5929 ${J}/${C}\uFF09\u3002`)),A){let vt=_.builds.find(jt=>jt.id===A.id);M.append(I("div",{class:"offer quest"},I("div",{class:"of-t"},I("b",{class:"en"},vt?vt.en:""),I("small",{},"\u6B63\u5728\u505A\u9019\u500B\u59D4\u8A17\uFF1A\u5728\u7D05\u8272\u6846\u6846\u88E1\u84CB\u597D\uFF0C\u6309\u5DE6\u4E0A\u89D2\u7684\u300C\u5B8C\u6210\u300D")),I("button",{class:"btn small ghost",onclick:()=>{u_(),ie()}},"\u653E\u68C4")))}else J>=C?M.append(I("p",{},`\u4ECA\u5929\u5DF2\u7D93\u5B8C\u6210 ${C} \u500B\u5EFA\u7BC9\u59D4\u8A17\u4E86\uFF0C\u660E\u5929\u518D\u4F86\uFF01`)):qp(_,l.village,l.vi|0,y,W,ci,(vt=>jt=>vt("hwbuild:"+jt.id))(Uu())).forEach(vt=>M.append(I("div",{class:"offer quest"},I("div",{class:"of-t"},I("b",{class:"en"},vt.en),I("small",{},`${"\u2605".repeat(vt.lv)}\u3000\u84CB\u597D \u2192 ${vt.coins} \u91D1\u5E63\u3001${yt(vt)}`)),I("button",{class:"btn small",onclick:()=>Cm(vt)},"\u63A5\u59D4\u8A17"))));let ut=[2,3].find(vt=>!ju(_,vt,W));return ut&&M.append(I("p",{class:"muted"},`\u518D\u5B8C\u6210 ${_.unlock["lv"+ut]-W} \u500B\u5EFA\u7BC9\u59D4\u8A17\uFF0C\u6703\u51FA\u73FE\u66F4\u96E3\u7684\uFF08${"\u2605".repeat(ut)}\uFF09\u3002`)),M}function ee(){let l=Rt.ov;l.innerHTML="",l.hidden=!1;let y=I("b",{},_t.rd),M=I("input",{type:"range",min:2,max:6,step:1,value:_t.rd,oninput:A=>{y.textContent=A.target.value},onchange:A=>{let C=+A.target.value;_t.setRenderDistance(C),dt.far=C*16+40,dt.updateProjectionMatrix(),Ui("hw_rd",C)}});l.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},"\u8A2D\u5B9A"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),I("label",{class:"set"},"\u8996\u91CE\u8DDD\u96E2\uFF08\u5340\u584A\uFF09",y,M),I("label",{class:"set"},"\u756B\u8CEA",I("select",{onchange:A=>{Ui("hw_gfx",A.target.value),nt()}},[["low","\u7701\u96FB\uFF08iPad \u6BD4\u8F03\u9806\uFF09"],["med","\u4E00\u822C"],["high","\u6E05\u695A"]].map(([A,C])=>I("option",{value:A,selected:Xn("hw_gfx","high")===A?!0:null},C)))),I("label",{class:"set"},"\u6309\u9215\u5927\u5C0F",I("select",{onchange:A=>{Ui("hw_btn",A.target.value),nt()}},[["s","\u5C0F"],["m","\u4E2D"],["l","\u5927"]].map(([A,C])=>I("option",{value:A,selected:Xn("hw_btn","m")===A?!0:null},C)))),I("label",{class:"set"},"\u5DE6\u624B\u6A21\u5F0F\uFF08\u6416\u687F\u5728\u53F3\u908A\uFF09",I("input",{type:"checkbox",checked:Xn("hw_lefty","off")==="on"?!0:null,onchange:A=>{Ui("hw_lefty",A.target.checked?"on":"off"),nt()}})),I("label",{class:"set"},"\u4E0A\u4E0B\u8996\u89D2\u53CD\u8F49",I("input",{type:"checkbox",checked:Xn("hw_invert","off")==="on"?!0:null,onchange:A=>{Ui("hw_invert",A.target.checked?"on":"off"),nt()}})),I("label",{class:"set"},"\u97F3\u6A02",I("input",{type:"range",min:0,max:1,step:.05,value:window.HIAudio?HIAudio.get().music:.35,oninput:A=>Vu({music:+A.target.value,muted:!1})})),I("label",{class:"set"},"\u97F3\u6548",I("input",{type:"range",min:0,max:1,step:.05,value:window.HIAudio?HIAudio.get().sfx:.7,oninput:A=>{Vu({sfx:+A.target.value,muted:!1}),gn("place","wood")}})),t.creative?I("label",{class:"set"},"\u5929\u6C23\uFF08\u4E0B\u96E8\u3001\u4E0B\u96EA\uFF09",I("input",{type:"checkbox",checked:Xn("hw_weather","on")!=="off"?!0:null,onchange:A=>Ui("hw_weather",A.target.checked?"on":"off")})):null,I("p",{class:"muted"},"iPad \u5EFA\u8B70 3\uFF1B\u5361\u5361\u7684\u5C31\u8ABF\u5C0F\u3002"),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:Jn},"\u532F\u51FA\u4E16\u754C\uFF08\u5099\u4EFD\u6A94\uFF09"),I("label",{class:"btn ghost"},"\u532F\u5165\u4E16\u754C",I("input",{type:"file",accept:".json,application/json",hidden:!0,onchange:A=>{A.target.files[0]&&Ri(A.target.files[0])}}))),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:mi},"\u91CD\u7F6E\u4E16\u754C"),t.creative?I("button",{class:"btn",onclick:()=>tn("survival")},"\u56DE\u5230\u751F\u5B58\u6A21\u5F0F"):I("button",{class:"btn",onclick:wn},"\u5275\u9020\u6A21\u5F0F\uFF08\u5BB6\u9577\u5BC6\u78BC\uFF09")),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:$},`\u6BCF\u65E5\u5B78\u7FD2\u76EE\u6A19\uFF1A${Fi()} \u984C\uFF08\u5BB6\u9577\uFF09`)),I("div",{id:"pinbox"}),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:()=>{Pd(G),u.dirtyMeta=!0,Ne(),Rh(!0)}},"\u91CD\u65B0\u770B\u65B0\u624B\u6559\u5B78")),I("p",{class:"muted"},"\u91CD\u7F6E\u4E16\u754C\u6703\u6E05\u6389\u84CB\u597D\u7684\u65B9\u584A\u3001\u80CC\u5305\u548C\u4F4D\u7F6E\uFF1B\u91D1\u5E63\uFF08\u7B54\u984C\u8CFA\u7684\uFF09\u6703\u4FDD\u7559\u3002"),I("p",{},I("a",{class:"home-link",href:"../../#s/game",onclick:()=>{fn()}},"\u2190 \u56DE\u5C0F\u670B\u53CB\u5B78\u7FD2\u7AD9")),I("p",{class:"muted small"},"\u91D1\u5E63\u4F86\u6E90\uFF1A"+(j.source==="member"?"\u5B78\u7FD2\u7AD9\u5B78\u7FD2\u5E63":"\u9019\u53F0\u88DD\u7F6E\u7684\u9322\u5305")+"\u3000\u7248\u672C "+oh)))}async function tn(l){await fn(),Ui("hw_mode",l),u.resetting=!0,location.reload()}function wn(){let l=document.getElementById("pinbox"),y=window.KSParentPin;if(l.innerHTML="",!y||!y.isSet()){l.append(I("div",{class:"pin-ask"},I("p",{},"\u5275\u9020\u6A21\u5F0F\u8981\u5BB6\u9577\u540C\u610F\u3002\u8ACB\u7238\u7238\u5ABD\u5ABD\u5148\u5230\u5B78\u7FD2\u7AD9\u7684\u300C\u5BB6\u9577\u300D\u9801\u8A2D\u5B9A\u5BB6\u9577\u5BC6\u78BC\u3002"),I("a",{class:"btn ghost",href:"../../#parent"},"\u524D\u5F80\u5BB6\u9577\u9801")));return}let M=I("input",{class:"typein",type:"password",inputmode:"numeric",pattern:"[0-9]*",maxlength:"6",autocomplete:"off",placeholder:"\u5BB6\u9577\u5BC6\u78BC","aria-label":"\u5BB6\u9577\u5BC6\u78BC"}),A=()=>{let C=jy(y,M.value.trim());C.ok?tn("creative"):(Tt(C.reason==="wrong"?"\u5BC6\u78BC\u4E0D\u5C0D":"\u9084\u6C92\u8A2D\u5B9A\u5BB6\u9577\u5BC6\u78BC"),M.value="")};M.addEventListener("keydown",C=>{C.stopPropagation(),C.key==="Enter"&&A()}),l.append(I("div",{class:"pin-ask"},I("p",{},"\u8ACB\u7238\u7238\u5ABD\u5ABD\u8F38\u5165\u5BB6\u9577\u5BC6\u78BC\uFF1A\u5275\u9020\u6A21\u5F0F\u662F\u53E6\u4E00\u500B\u4E16\u754C\uFF0C\u65B9\u584A\u7121\u9650\u3001\u4E0D\u80FD\u8CFA\u91D1\u5E63\u3002"),I("div",{class:"typerow"},M,I("button",{class:"btn",onclick:A},"\u78BA\u5B9A")))),setTimeout(()=>M.focus(),50)}async function pn(){await fn(!0);let l={};for(let y=0;y<localStorage.length;y++){let M=localStorage.key(y);/^hw_/.test(M)&&M!=="hw_mode"&&(l[M]=localStorage.getItem(M))}return{app:"hero-world",v:1,mode:n,at:new Date().toISOString(),db:await Vd(""),ls:l}}async function Jn(){try{let l=new Blob([JSON.stringify(await pn())],{type:"application/json"}),y=I("a",{href:URL.createObjectURL(l),download:"\u65B9\u584A\u4E16\u754C\u5099\u4EFD_"+lr()+".json"});document.body.append(y),y.click(),setTimeout(()=>{URL.revokeObjectURL(y.href),y.remove()},1500),Tt("\u5099\u4EFD\u6A94\u4E0B\u8F09\u597D\u4E86\uFF0C\u597D\u597D\u6536\u8457")}catch(l){Tt("\u532F\u51FA\u5931\u6557\uFF1A"+l.message)}}async function Ri(l){try{let y=JSON.parse(await l.text());if(!y||y.app!=="hero-world"||!y.db||typeof y.db!="object")throw new Error("\u9019\u4E0D\u662F\u65B9\u584A\u4E16\u754C\u7684\u5099\u4EFD\u6A94");if(!confirm("\u532F\u5165\u6703\u628A\u73FE\u5728\u9019\u500B\u4E16\u754C\u63DB\u6210\u5099\u4EFD\u88E1\u7684\u4E16\u754C\uFF08\u91D1\u5E63\u4E5F\u6703\u63DB\u6210\u5099\u4EFD\u7684\uFF09\uFF0C\u78BA\u5B9A\u55CE\uFF1F"))return;u.resetting=!0,await Hd([]),await Pu(y.db);for(let M in y.ls||{})/^hw_/.test(M)&&M!=="hw_mode"&&Ui(M,y.ls[M]);location.reload()}catch(y){u.resetting=!1,Tt("\u532F\u5165\u5931\u6557\uFF1A"+(y&&y.name==="QuotaExceededError"?"\u5132\u5B58\u7A7A\u9593\u4E0D\u5920":y.message))}}async function mi(){if(confirm("\u78BA\u5B9A\u8981\u91CD\u7F6E\u4E16\u754C\u55CE\uFF1F\u84CB\u597D\u7684\u6771\u897F\u6703\u5168\u90E8\u6D88\u5931\uFF08\u91D1\u5E63\u4FDD\u7559\uFF09\u3002")){u.resetting=!0,Ui("hw_dim","overworld");try{await Hd(["hw_coins"])}catch(l){console.warn(l)}location.reload()}}function en(l){document.pointerLockElement&&document.exitPointerLock(),u.overlay=l,gi(),Ie("open:"+l,1),l==="inv"?(Pt=-1,Gt=null,Ke()):l==="shop"?Ze():l==="set"?ee():l==="furnace"?de():l==="portal"?hh():l==="trade"?ie():l==="chest"?(Gt=null,ne()):l==="map"?Eh():l==="ach"?d_():l==="quests"?M_():l==="book"?(Go=null,Wo()):l==="petname"?i_():l==="quiz"&&Gy(Rt.ov,{onAnswer:()=>Ie("stele_answers"),onReward:y=>{fi(S,y),X(),u.dirtyMeta=!0,fn()},onClose:()=>{u.overlay=null}})}function Ne(){if(Y.panel){try{Y.ws=Y.panel.program().ws||Y.ws}catch{}Y.panel.dispose(),Y.panel=null,Y.ex=null}if(u.overlay==="book")try{speechSynthesis.cancel()}catch{}Rt.ov.hidden=!0,Rt.ov.innerHTML="",u.overlay=null,zt&&(zt.busy=!1,zt=null)}let Fs=()=>{Rt.btnSnd.textContent=Ja()?"\u{1F507}":"\u{1F50A}"};Rt.btnSnd.onclick=()=>{zu(),lp(),Fs()},["pointerdown","keydown"].forEach(l=>addEventListener(l,()=>zu(),{capture:!0,once:!0})),Fs(),Rt.btnInv.onclick=()=>u.overlay==="inv"?Ne():en("inv"),Rt.btnShop.onclick=()=>u.overlay==="shop"?Ne():en("shop"),Rt.btnSet.onclick=()=>u.overlay==="set"?Ne():en("set"),Rt.btnView.onclick=()=>zi(),Rt.bRide.onclick=()=>Vo(),Rt.bMap.onclick=()=>u.overlay==="map"?Ne():en("map"),Rt.restOk.onclick=()=>{Rt.rest.hidden=!0},Rt.bQuest.onclick=()=>u.overlay==="quests"?Ne():en("quests"),Rt.bAch.onclick=()=>u.overlay==="ach"?Ne():en("ach");function zi(){u.view=u.view==="fp"?"tp":"fp",Tt(u.view==="fp"?"\u7B2C\u4E00\u4EBA\u7A31":"\u7B2C\u4E09\u4EBA\u7A31")}function rn(){u.ride||(u.fly=!u.fly,u.v.y=0,Rt.root.classList.toggle("flying",u.fly),Tt(u.fly?"\u98DB\u884C\uFF1A\u958B\uFF08\u8DF3\uFF1D\u4E0A\u5347\u3001\u4E0B\uFF1D\u4E0B\u964D\uFF09":"\u98DB\u884C\uFF1A\u95DC"))}let Ye=new lt;function In(){let l=Math.cos(u.pitch);return{x:-Math.sin(u.yaw)*l,y:Math.sin(u.pitch),z:-Math.cos(u.yaw)*l}}let si=()=>({x:u.p.x,y:u.p.y+1.62+u.eyeOff+(u.ride?Ox[u.ride.kind]:0),z:u.p.z}),rl=l=>l&&!m.flat.liquid[l],ri=l=>m.flat.boxes[l]||(m.flat.shape[l]===4?zx:m.flat.shape[l]===8?Bx:null),bs=m.get("scaffold")?m.num("scaffold"):-1,lm=l=>{let y=Math.floor(l.x),M=Math.floor(l.y),A=Math.floor(l.z);return m.flat.climb[_t.get(y,M,A)]===2?(C,W,J)=>C===y&&W===M&&J===A?0:_t.get(C,W,J):Zn};function cm(l){if(l.n!==bs||l.face[1]===-1)return null;let y=l.y;for(;y<l.y+16&&_t.get(l.x,y+1,l.z)===bs;)y++;let M=_t.get(l.x,y+1,l.z);return y+1<64&&(!M||m.flat.liquid[M])?{x:l.x,y:y+1,z:l.z}:null}function bi(l,y,M){if(l==="screen"){Ye.set(y/innerWidth*2-1,-(M/innerHeight)*2+1,.5).unproject(dt).sub(dt.position).normalize();let J=dt.position,yt=u.view==="tp"?J.distanceTo(new lt(u.p.x,u.p.y+1.62,u.p.z)):0,ut={x:J.x,y:J.y,z:J.z},vt={x:Ye.x,y:Ye.y,z:Ye.z};u.lastRay={o:ut,d:vt};let jt=Ao(ut,vt,ah+1+yt,lm(ut),rl,ri);return jt&&(jt.at={x:ut.x+vt.x*jt.dist,y:ut.y+vt.y*jt.dist,z:ut.z+vt.z*jt.dist}),jt}let A=si(),C=In();u.lastRay={o:A,d:C};let W=Ao(A,C,ah,lm(A),rl,ri);return W&&(W.at={x:A.x+C.x*W.dist,y:A.y+C.y*W.dist,z:A.z+C.z*W.dist}),W}function gi(){u.mining.active=!1,u.mining.k="",u.mining.t=0,Ee.visible=!1}function Vx(l,y,M){gn("door");let A=m.get(_t.get(l,y,M)),C=m.get(A.openAs||A.closeAs);if(!C)return;let W=yt=>{let ut=m.get(yt);return ut&&ut.interact==="door"},J=y;for(;W(_t.get(l,J-1,M));)J--;for(let yt=J;W(_t.get(l,yt,M));yt++)_t.set(l,yt,M,C.n);u.dirtyMeta=!0}let um=()=>{let l=L.slots[u.sel];return l?m.toolOf(l.id):null};function Hx(l){let y=l.n,M=t.creative?{time:t.breakTime,harvest:!1,usesTool:!1,creative:!0}:Po(m.get(y),um());if(!_t.set(l.x,l.y,l.z,0))return;it.sendBlock(l.x,l.y,l.z,0);let A=l.x+","+l.y+","+l.z,C=m.get(y);if(mt[A]){if(t.drops){for(let ut of mt[A].slots)if(ut)for(let vt=0;vt<ut.count;vt++)Mt(ut.id,l.x+.5,l.y+.4,l.z+.5)}delete mt[A]}if(C&&C.crop){if(delete Dt[A],t.drops)for(let ut of tp(C.stage|0))for(let vt=0;vt<ut.n;vt++)Mt(ut.id,l.x+.5,l.y+.3,l.z+.5);u.stats.harvested=(u.stats.harvested||0)+(C.stage===3?1:0),C.stage===3&&Ie("harvested"),u.dirtyMeta=!0;return}let W=M.harvest?m.dropOf(y):null;if(W&&Mt(W,l.x+.5,l.y+.4,l.z+.5),t.drops&&C.pattern==="leaves"&&Math.random()<(f.appleChance||.1)?Mt("apple",l.x+.5,l.y+.4,l.z+.5):!M.harvest&&!M.creative&&Tt(`${m.name(y)}\u8981\u7528\u66F4\u597D\u7684\u5DE5\u5177\u6316\uFF0C\u624D\u6703\u6389\u6771\u897F`),C.id==="bamboo"||C.id==="scaffold")for(let ut=l.y+1;_t.get(l.x,ut,l.z)===y;ut++)_t.set(l.x,ut,l.z,0),t.drops&&Mt(C.id,l.x+.5,ut+.4,l.z+.5);let J=_t.get(l.x,l.y+1,l.z);if(m.flat.plant[J]){delete Dt[l.x+","+(l.y+1)+","+l.z],_t.set(l.x,l.y+1,l.z,0);let ut=t.drops&&m.dropOf(J);ut&&Mt(ut,l.x+.5,l.y+1.3,l.z+.5)}if(m.get(y).interact==="door")for(let ut of[-1,1]){let vt=_t.get(l.x,l.y+ut,l.z);m.get(vt)&&m.get(vt).interact==="door"&&_t.set(l.x,l.y+ut,l.z,0)}let yt=l.x+","+l.y+","+l.z;if(u.bed&&u.bed.x===l.x&&u.bed.y===l.y&&u.bed.z===l.z&&(u.bed=null,Tt("\u5E8A\u62C6\u6389\u4E86\uFF0C\u91CD\u751F\u9EDE\u6539\u56DE\u51FA\u751F\u9EDE")),tt[yt]){let ut=Mp(tt[yt]);for(let vt in ut)for(let jt=0;jt<ut[vt];jt++)Mt(vt,l.x+.5,l.y+.4,l.z+.5);delete tt[yt]}if(M.usesTool){let ut=fr(L,u.sel,m);ut.broke&&Tt(`\u4F60\u7684${m.name(ut.id)}\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01`),wt()}u.dirtyMeta=!0,u.stats.mined++,gn("break",hr(C)),Ie("mined"),Ie("mine:"+(C.pattern==="log"?"wood":C.id))}function Ur(l){let y=L.slots[u.sel],M=y&&m.get(y.id);if(M&&M.food)return t.damage?(sp(xt,M.food,20)?(gn("eat"),hi(L,u.sel,1),V(),wt(),u.dirtyMeta=!0,Tt(`\u5403\u4E86${M.name_zh}\uFF0C\u597D\u98FD\uFF01`),u.stats.ate=(u.stats.ate||0)+1):Tt("\u73FE\u5728\u4E0D\u9913"),!0):(Tt("\u5275\u9020\u6A21\u5F0F\u4E0D\u6703\u9913"),!0);if(M&&M.id==="shadow_flint"){if(!t.portals)return Tt("\u5275\u9020\u6A21\u5F0F\u4E0D\u80FD\u958B\u6697\u5F71\u50B3\u9001\u9580"),!0;let Xt=m.num("dark_crystal"),ve=l&&l.n===Xt?wd((sn,Hn,$n)=>_t.get(sn,Hn,$n),l.x,l.y,l.z,Xt):null;if(!ve)return Tt("\u5148\u7528 10 \u500B\u6697\u6676\u6392\u4E00\u500B\u6846\uFF08\u88E1\u9762\u7A7A 2 \u683C\u5BEC\u30013 \u683C\u9AD8\uFF09\uFF0C\u518D\u5C0D\u8457\u6846\u9EDE\u706B\u7A2E"),!1;let nn=m.num("shadow_portal");for(let sn of ve)_t.set(sn[0],sn[1],sn[2],nn);return Ie("portal_lit"),hi(L,u.sel,1),wt(),u.dirtyMeta=!0,Tt(e==="shadow"?"\u50B3\u9001\u9580\u4EAE\u4E86\uFF01\u8D70\u9032\u53BB\u5C31\u80FD\u56DE\u5BB6":"\u6697\u5F71\u50B3\u9001\u9580\u4EAE\u4E86\uFF01\u8D70\u9032\u53BB\u5C31\u80FD\u5230\u6697\u5F71\u754C"),!0}if(M&&M.id==="fishing_rod")return u.fish?o_():r_(),!0;if(M&&M.id==="bow")return Sh(),!0;if(M&&M.id==="book")return en("book"),!0;if(M&&M.id==="robot")return dm(l),!0;if(M&&M.place==="boat"){if(u.ride)return Tt("\u5148\u4E0B\u4F86\u518D\u653E"),!0;let Xt=u.lastRay,ve=Xt&&Ao(Xt.o,Xt.d,ah+1,Zn,sn=>m.flat.liquid[sn]||m.flat.solid[sn]);if(!ve||!m.flat.liquid[ve.n]||_t.get(ve.x,ve.y+1,ve.z))return Tt("\u8239\u8981\u653E\u5728\u6C34\u9762\u4E0A"),!1;u.p={x:ve.x+.5,y:ve.y+1-.15,z:ve.z+.5};let nn=fh("boat",u.p,u.yaw,{y:ve.y+1});return t.consume&&hi(L,u.sel,1),wt(),Bo("boat",{y:ve.y+1,veh:nn}),!0}if(M&&M.place==="minecart"){if(u.ride)return Tt("\u5148\u4E0B\u4F86\u518D\u653E"),!0;let Xt=l&&m.get(l.n);if(!Xt||!Xt.rail)return Tt("\u7926\u8ECA\u8981\u653E\u5728\u9435\u8ECC\u4E0A"),!1;let ve=pd(Xt.rail,l.x,l.y,l.z,-Math.sin(u.yaw),-Math.cos(u.yaw),Hn=>!!Ba(ki,l.x,l.y,l.z,Hn,Xt.rail)),nn=Su(ve),sn=fh("minecart",{x:nn.x,y:nn.y+.05,z:nn.z},nn.yaw,{st:ve});return t.consume&&hi(L,u.sel,1),wt(),Bo("minecart",{st:ve,veh:sn}),!0}if(!l)return!1;let A=m.get(l.n);if(A&&A.interact==="chest"){if(gn("chest"),Pe=l.x+","+l.y+","+l.z,A.id==="loot_chest"&&!mt[Pe]){let Xt=D.ruins&&D.ruins.at(l.x,l.z);mt[Pe]=Bg(Ga,(c.loot||{})[Xt?Xt.kind:"forest_ruins"],zg(l.x,l.y,l.z),x),Ie("loot"),Tt("\u627E\u5230\u907A\u8DE1\u7684\u5BF6\u7BB1\u4E86\uFF01"),u.dirtyMeta=!0}return en("chest"),!0}let C=M&&m.toolOf(y.id);if(C&&C.type==="hoe"&&Qd(A.id,!_t.get(l.x,l.y+1,l.z)||m.flat.plant[_t.get(l.x,l.y+1,l.z)])){if(_t.set(l.x,l.y+1,l.z,0),_t.set(l.x,l.y,l.z,m.num("farmland")),t.consume){let Xt=fr(L,u.sel,m);Xt.broke&&Tt(`\u4F60\u7684${m.name(Xt.id)}\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01`)}return wt(),u.dirtyMeta=!0,!0}if(M&&M.place==="crop")return A.id!=="farmland"||l.face[1]!==1||_t.get(l.x,l.y+1,l.z)?(Tt("\u7A2E\u5B50\u8981\u7A2E\u5728\u8015\u5730\u4E0A\uFF08\u5148\u7528\u92E4\u982D\u92E4\u5730\uFF09"),!1):(_t.set(l.x,l.y+1,l.z,m.num("wheat_0")),Dt[l.x+","+(l.y+1)+","+l.z]={t:Date.now(),wet:ep(Zn,Xt=>m.flat.liquid[Xt]===1,l.x,l.y,l.z)},t.consume&&hi(L,u.sel,1),wt(),u.dirtyMeta=!0,u.stats.planted=(u.stats.planted||0)+1,!0);let W=m.get(l.n);if(W&&W.interact==="riddle")return __(l),!0;if(W&&W.interact==="quiz")return t.coins?(en("quiz"),!0):(Tt("\u5275\u9020\u6A21\u5F0F\u4E0D\u80FD\u8CFA\u91D1\u5E63\uFF0C\u56DE\u751F\u5B58\u6A21\u5F0F\u518D\u4F86\u7B54\u984C\u5427"),!0);let J=L.slots[u.sel]&&m.get(L.slots[u.sel].id).placeable;if(W&&W.interact==="door")return Vx(l.x,l.y,l.z),!0;if(W&&W.interact==="portal"&&!J&&!t.portals)return Tt("\u5275\u9020\u6A21\u5F0F\u4E0D\u80FD\u9032\u50B3\u9001\u9580"),!0;if(W&&W.interact==="portal"&&!J)return vi=W.portal,en("portal"),!0;if(W&&W.interact==="bed"&&!J&&e==="shadow")return Tt("\u6697\u5F71\u754C\u7761\u4E0D\u8457\uFF0C\u5E8A\u53EA\u80FD\u5728\u539F\u672C\u7684\u4E16\u754C\u8A2D\u91CD\u751F\u9EDE"),!0;if(W&&W.interact==="bed"&&!J)return u.bed={x:l.x,y:l.y,z:l.z},u.dirtyMeta=!0,Ie("bed"),Tt("\u91CD\u751F\u9EDE\u8A2D\u597D\u4E86\uFF1A\u6688\u5012\u6703\u56DE\u5230\u9019\u5F35\u5E8A"),!0;if(W&&W.interact==="craft"&&!J)return en("inv"),!0;if(W&&W.interact==="furnace"&&!J)return Cn=l.x+","+l.y+","+l.z,en("furnace"),!0;let yt=L.slots[u.sel];if(!yt)return Tt("\u5FEB\u6377\u5217\u9019\u683C\u662F\u7A7A\u7684"),!1;let ut=m.get(yt.id);if(!ut||!ut.placeable)return Tt(`${m.name(yt.id)} \u4E0D\u80FD\u653E`),!1;if(ut.id==="scaffold"&&l.n===bs&&l.face[1]!==-1){let Xt=cm(l);return!Xt||!_t.set(Xt.x,Xt.y,Xt.z,bs)?(Tt("\u9019\u6839\u9DF9\u67B6\u4E0A\u9762\u653E\u4E0D\u4E0B\u4E86"),!1):(it.sendBlock(Xt.x,Xt.y,Xt.z,bs),gn("place","wood"),t.consume&&hi(L,u.sel,1),u.dirtyMeta=!0,wt(),u.stats.placed++,O(Xt.x,Xt.y,Xt.z,ut.id),!0)}if(ut.place==="slab"&&ut.fullAs&&l.n===ut.n&&l.face[1]===1&&_t.set(l.x,l.y,l.z,m.num(ut.fullAs)))return t.consume&&hi(L,u.sel,1),wt(),u.stats.placed++,u.dirtyMeta=!0,!0;let vt=m.flat.plant[l.n]&&!m.flat.plant[ut.n],jt=vt?l.x:l.x+l.face[0],we=vt?l.y:l.y+l.face[1],Te=vt?l.z:l.z+l.face[2];if(we<0||we>=64)return!1;let Fe=_t.get(jt,we,Te);if(Fe&&!m.flat.liquid[Fe]&&!(vt&&m.flat.plant[Fe]))return!1;let je=.6/2;if(ut.solid&&jt+1>u.p.x-je&&jt<u.p.x+je&&Te+1>u.p.z-je&&Te<u.p.z+je&&we+1>u.p.y&&we<u.p.y+1.8)return!1;if(m.flat.plant[ut.n]&&!m.flat.solid[_t.get(jt,we-1,Te)])return Tt(`${ut.name_zh}\u8981\u7A2E\u5728\u5730\u4E0A`),!1;let An=ut.n;if(ut.place==="slab"){let Xt=l.at?l.at.y-Math.floor(l.at.y):0;(l.face[1]===-1||l.face[1]===0&&Xt>.5)&&m.get(ut.id+"_top")&&(An=m.num(ut.id+"_top"))}else if(ut.place==="stairs"){let Xt=-Math.sin(u.yaw),ve=-Math.cos(u.yaw),nn=Math.abs(Xt)>Math.abs(ve)?Xt>0?1:3:ve>0?2:0,sn=m.get(ut.id+["","_e","_s","_w"][nn]);sn&&(An=sn.n)}let Ce=null;if(ut.place==="rail"){if(!m.flat.solid[_t.get(jt,we-1,Te)])return Tt("\u9435\u8ECC\u8981\u653E\u5728\u5730\u4E0A"),!1;let Xt=-Math.sin(u.yaw),ve=-Math.cos(u.yaw),nn=Mu(ki,jt,we,Te,!!ut.powered,Math.abs(Xt)>Math.abs(ve)?"e":"n");An=m.num(za(!!ut.powered,nn.shape)),Ce=nn.updates}if(!_t.set(jt,we,Te,An))return!1;if(it.sendBlock(jt,we,Te,An),Ce)for(let[Xt,ve,nn,sn]of Ce){let Hn=ki(Xt,ve,nn);Hn&&_t.set(Xt,ve,nn,m.num(za(Hn.powered,sn)))}return gn("place",hr(ut)),ut.interact==="door"&&!_t.get(jt,we+1,Te)&&_t.set(jt,we+1,Te,ut.n),t.consume&&hi(L,u.sel,1),u.dirtyMeta=!0,wt(),u.stats.placed++,O(jt,we,Te,ut.id),!0}let Uo={},kr=l=>Uo[l]||(Uo[l]=(()=>{let y=new zn({color:l});return y.userData.base=new De(l),y})());function Gx(l){let y=new _n,M=(A,C,W,J,yt,ut,vt)=>{let jt=new qe(new on(A,C,W),kr(J));jt.position.set(yt,ut,vt),y.add(jt)};if(l==="boat"){M(.9,.08,1.5,"#8C6640",0,.04,0);for(let A of[-1,1])M(.08,.3,1.5,"#A97E4E",A*.45,.19,0),M(.9,.3,.08,"#A97E4E",0,.19,A*.75);M(.9,.06,.25,"#C49A63",0,.25,.1)}else{M(.9,.08,1.1,"#5E6660",0,.12,0);for(let A of[-1,1])M(.08,.45,1.1,"#8C8A84",A*.45,.35,0),M(.9,.45,.08,"#8C8A84",0,.35,A*.55),M(.06,.18,.18,"#26302A",A*.47,.1,.35),M(.06,.18,.18,"#26302A",A*.47,.1,-.35)}return y}u.vehicles=[];function fh(l,y,M,A){let C=Gx(l);C.rotation.order="YXZ",C.position.set(y.x,y.y,y.z),C.rotation.y=M,pt.add(C);let W=Object.assign({kind:l,p:{x:y.x,y:y.y,z:y.z},yaw:M,obj:C,hits:0},A);return W.m={kind:"vehicle",veh:W,id:-2},u.vehicles.push(W),W}function dh(l){u.ride||u.dead||(u.p={x:l.p.x,y:l.p.y,z:l.p.z},l.kind==="boat"?Bo("boat",{y:l.y,veh:l}):(l.st.v=0,Bo("minecart",{st:l.st,veh:l})))}function ph(l){if(!(u.ride&&u.ride.veh===l)){if(l.hits++,l.hits<2){Tt("\u518D\u6253\u4E00\u4E0B\u5C31\u80FD\u6536\u8D77\u4F86"),l.obj.position.y=l.p.y+.15,setTimeout(()=>{l.obj.position.y=l.p.y},120);return}u.vehicles.splice(u.vehicles.indexOf(l),1),pt.remove(l.obj),Mt(l.kind,l.p.x,l.p.y+.5,l.p.z),u.dirtyMeta=!0,Tt(l.kind==="boat"?"\u8239\u6536\u8D77\u4F86\u4E86":"\u7926\u8ECA\u6536\u8D77\u4F86\u4E86")}}let qn=th(Xn(ns.default.KEY,null)),Y=Object.assign(Jp(T.bot,m,qn.caps.bag),{obj:null,r:null,vis:null,run:null,anim:null,panel:null,ws:null,m:{kind:"robot",id:-3}});Y.outMain=Y.out,e==="shadow"&&(Y.out=eh(T.botS&&T.botS.out));let Wx=()=>Object.assign({hw_bot:{given:Y.given,out:e==="overworld"?Y.out:Y.outMain,bag:nh(Y.bag),name:Y.name,flag:Y.flag}},e==="shadow"?{hw_bot_s:{out:Y.out}}:{}),Pn=()=>Y.name||Qu;function Xx(l,y,M,A){let C=_t.get(l,y,M);if(!_t.set(l,y,M,A))return;if(it.sendBlock(l,y,M,A),u.dirtyMeta=!0,A){gn("place",hr(m.get(A))),O(l,y,M,m.get(A).id);return}gn("break",hr(m.get(C))),delete Dt[l+","+y+","+M];let W=_t.get(l,y+1,M);if(m.flat.plant[W]){delete Dt[l+","+(y+1)+","+M],_t.set(l,y+1,M,0);let J=t.drops&&m.dropOf(W);J&&Mt(J,l+.5,y+1.3,M+.5)}}function qx(l){for(let y=u.drops.length-1;y>=0;y--){let M=u.drops[y];Math.floor(M.p.x)!==l.x||Math.floor(M.p.z)!==l.z||Math.abs(M.p.y-l.y)>1.2||Sn(Y.bag,M.id,1,x)||(pt.remove(M.s),u.drops.splice(y,1))}}let ko={reg:m,get:Zn,set:Xx,ready:(l,y)=>_t.ready(l,y),player:()=>u.p,spawn:se,bag:Y.bag,caps:qn.caps,creative:t.creative,pickup:qx,WH:64,pw:.6,ph:1.8,flag:e==="overworld"?Y.flag:null},ss=nm(ko),mh=()=>Y.stepS||(lh?.1:jp)/(qn.caps.speed||1);function Fo(){if(!Y.out){Y.obj&&pt.remove(Y.obj),Y.obj=null,Y.r=null;return}Y.r={...Y.out},Y.obj||(Y.obj=Px({name:Pn()}),pt.add(Y.obj)),sh(Y.obj,!!qn.caps.hat),Y.vis={x:Y.r.x+.5,y:Y.r.y,z:Y.r.z+.5,yaw:sm(Y.r.d)},fm(0)}function hm(){Y.flagObj&&pt.remove(Y.flagObj),Y.flagObj=null,ko.flag=e==="overworld"?Y.flag:null,ko.flag&&(Y.flagObj=Lx(),Y.flagObj.position.set(Y.flag[0]+.5,Y.flag[1],Y.flag[2]+.5),pt.add(Y.flagObj))}function $x(){Y.flag=[Math.floor(u.p.x),Math.floor(u.p.y+.01),Math.floor(u.p.z)],hm(),u.dirtyMeta=!0,fn(),Tt("\u{1F6A9} \u65D7\u5B50\u63D2\u597D\u4E86\uFF01\u300C\u5230\u65D7\u5B50\u4E86\u300D\u5C31\u662F\u8D70\u5230\u9019\u4E00\u683C")}function fm(l){let y=Y.vis,M=Y.r,A=l?1-Math.exp(-14*l):1,C=sm(M.d);y.x+=(M.x+.5-y.x)*A,y.y+=(M.y-y.y)*A,y.z+=(M.z+.5-y.z)*A,y.yaw+=Math.atan2(Math.sin(C-y.yaw),Math.cos(C-y.yaw))*A,Y.obj.position.set(y.x,y.y,y.z),Y.obj.rotation.y=y.yaw}function Oo(){if(qn=th(Xn(ns.default.KEY,null)),ko.caps=qn.caps,Kp(Y.bag,qn.caps.bag),Y.obj&&sh(Y.obj,!!qn.caps.hat),!(Y.given||!qn.ok)){if(Sn(L,"robot",1,x)){Tt("\u6A5F\u5668\u4EBA\u5C0F\u65B9\u60F3\u4F86\uFF0C\u53EF\u662F\u80CC\u5305\u6EFF\u4E86\uFF01\u7A7A\u51FA\u4E00\u683C\u518D\u56DE\u4F86");return}Y.given=!0,wt(),u.dirtyMeta=!0,fn(),Tt("\u6A5F\u5668\u4EBA\u5C0F\u65B9\u4F86\u4E86\uFF01\u62FF\u8457\u5B83\u9EDE\u5730\u9762\u653E\u51FA\u4F86")}}function dm(l){if(Y.r){Tt(Pn()+"\u5DF2\u7D93\u5728\u5916\u9762\u4E86");return}let y=l?l.x+l.face[0]:0,M=l?l.y+l.face[1]:0,A=l?l.z+l.face[2]:0;if(!l||ss.inBounds(y,M,A)!==!0||ss.solid(ss.get(y,M,A))||ss.liquid(ss.get(y,M,A))||!ss.solid(ss.get(y,M-1,A))){Tt("\u62FF\u8457\u5C0F\u65B9\u9EDE\u5730\u9762\uFF0C\u653E\u5728\u7A7A\u7A7A\u7684\u5730\u4E0A");return}hi(L,u.sel,1),wt(),Y.out={x:y,y:M,z:A,d:ih(u.yaw)},Fo(),u.dirtyMeta=!0,fn(),Or()}let gh=null;function Yx(){let l="?v="+(window.AILAB_V=window.AILAB_V||oA),y=(M,A)=>()=>A()?0:new Promise((C,W)=>{let J=document.createElement("script");J.src=M+l,J.onload=C,J.onerror=()=>W(new Error("load "+M)),document.head.append(J)});return gh||(gh=Promise.resolve().then(y("../../ailab/ailab-core.js",()=>window.AILab)).then(y("../../ailab/panel.js",()=>window.AILabPanel)).catch(M=>{throw gh=null,M}))}let Ci=(l,y)=>I("button",{type:"button",class:"alp-btn",onclick:y},l);function Fr(){if(!Y.ex)return;let l=L.slots[u.sel],y=l&&m.get(l.id),M=Y.bag.slots.filter(Boolean);Y.ex.bag.textContent=`${Pn()}\u7684\u80CC\u5305\uFF08${M.length}/${Y.bag.slots.length} \u683C\uFF09\uFF1A`+(M.length?M.map(A=>`${m.name(A.id)} \xD7${A.count}`).join("\u3001"):"\u7A7A\u7A7A\u7684"),Y.ex.give.textContent=y&&y.id!=="robot"?`\u628A\u624B\u4E0A\u7684${y.name_zh} \xD7${l.count}\u7D66${Pn()}`:`\u628A\u624B\u4E0A\u7684\u6771\u897F\u7D66${Pn()}`}function jx(){if(t.creative)return Jd(m).map(y=>[m.name(y),y]);let l=[];return Y.bag.slots.forEach(y=>{y&&m.get(y.id).placeable&&!l.some(M=>M[1]===y.id)&&l.push([m.name(y.id),y.id])}),l}function Or(){if(!Y.r)return;document.pointerLockElement&&document.exitPointerLock(),u.overlay&&u.overlay!=="robot"&&Ne(),gi(),u.overlay="robot";let l=Rt.ov;l.innerHTML="",l.hidden=!1;let y=I("div",{class:"panel robot",style:"width:min(1100px,100%);height:calc(100vh - 32px);max-height:none;padding:8px;overflow:hidden;display:flex;flex-direction:column;user-select:none;-webkit-user-select:none"},I("p",{class:"muted"},"\u7A4D\u6728\u8F09\u5165\u4E2D\u2026"));l.append(y),Yx().then(()=>{if(u.overlay!=="robot"||Y.panel)return;y.innerHTML="",Y.ex={bag:I("b",{style:"flex-basis:100%"}),give:Ci("",mm),name:I("span",{style:"display:contents"})},qn.caps.name&&Y.ex.name.append(Ci("\u270F\uFE0F \u53D6\u540D\u5B57",pm));let M=Zp(qn),A=M.includes("bot_at_goal")&&e==="overworld"?Ci("\u{1F6A9} \u5728\u9019\u88E1\u63D2\u65D7\u5B50",$x):null,C=qn.caps.stepBtn?Ci("\u23ED \u4E00\u6B65\u4E00\u6B65",_m):null;C&&(C.dataset.act="bot-step");let W=I("div",{style:"display:flex;flex-wrap:wrap;align-items:center;gap:6px;flex-basis:100%"},Y.ex.bag,C,Y.ex.give,Ci("\u5168\u90E8\u62FF\u56DE\u4F86",gm),Y.ex.name,A,Ci("\u{1F4CD} \u53EB"+Pn()+"\u56DE\u4F86",xh),Ci("\u6536\u56DE"+Pn(),ym),Ci("\u95DC\u9589",Ne));Y.panel=window.AILabPanel.create(y,{toolbox:M,allowed:M,choices:jx,workspace:Y.ws,from:"game",onRun:xm,onStop:()=>zr(),extra:W,digUD:!!qn.caps.digUD,placeUp:!!qn.caps.placeUp}),Fr(),Y.run&&Y.panel.running(!0)},()=>{u.overlay==="robot"&&(y.innerHTML="",y.append(I("p",{},"\u7A4D\u6728\u9762\u677F\u8F09\u4E0D\u51FA\u4F86\uFF08\u8981\u9023\u4E0A\u7DB2\u8DEF\uFF09\uFF0C\u7B49\u4E00\u4E0B\u518D\u8A66\u8A66"),I("div",{class:"row"},Ci("\u91CD\u8A66",Or),Ci("\u95DC\u9589",Ne))))})}function pm(){let l=I("input",{class:"alp-in",type:"text",maxlength:String(il),autocomplete:"off",value:Y.name,placeholder:Qu,"aria-label":"\u6A5F\u5668\u4EBA\u7684\u540D\u5B57"}),y=()=>{Y.name=Lo(l.value).slice(0,il),Y.obj&&rm(Y.obj,Pn()),u.dirtyMeta=!0,fn(),Tt(`\u6A5F\u5668\u4EBA\u7684\u540D\u5B57\u53EB\u300C${Pn()}\u300D\u4E86\uFF01`),Y.ex.name.innerHTML="",Y.ex.name.append(Ci("\u270F\uFE0F \u53D6\u540D\u5B57",pm)),Fr()};l.addEventListener("keydown",M=>{M.stopPropagation(),M.key==="Enter"&&y()}),Y.ex.name.innerHTML="",Y.ex.name.append(l,Ci("\u597D\u4E86",y)),setTimeout(()=>l.focus(),30)}function mm(){let l=L.slots[u.sel],y=l&&m.get(l.id);if(!y||y.id==="robot"){Tt("\u5148\u5728\u5FEB\u6377\u5217\u9078\u4E00\u683C\u6771\u897F\uFF0C\u518D\u6253\u958B\u5C0F\u65B9");return}let M=Y.bag.slots.length,A=Y.bag.slots.map(J=>J&&{...J}),C=Sn(Y.bag,l.id,l.count,x),W=l.count-C;if(!W){Tt(Pn()+"\u7684\u80CC\u5305\u6EFF\u4E86");return}if(Number.isFinite(l.dur)){let J=Y.bag.slots.findIndex((yt,ut)=>yt&&!A[ut]&&yt.id===l.id);J>=0&&J<M&&(Y.bag.slots[J].dur=l.dur)}C?l.count=C:L.slots[u.sel]=null,u.dirtyMeta=!0,wt(),Fr(),Tt(`\u7D66${Pn()} ${y.name_zh} \xD7${W}`)}function gm(){let l=0;Y.bag.slots.forEach((y,M)=>{if(!y)return;let A=L.slots.indexOf(null);if(y.count===1&&Number.isFinite(y.dur)&&A>=0)L.slots[A]={...y};else{let C=Sn(L,y.id,y.count,x);for(let W=0;W<C;W++)Mt(y.id,u.p.x,u.p.y+1,u.p.z)}l+=y.count,Y.bag.slots[M]=null}),u.dirtyMeta=!0,wt(),Fr(),Tt(l?`${Pn()}\u80CC\u5305\u88E1\u7684\u6771\u897F\u90FD\u62FF\u56DE\u4F86\u4E86`:`${Pn()}\u7684\u80CC\u5305\u662F\u7A7A\u7684`)}function ym(){if(Sn(L,"robot",1,x)){Tt(`\u80CC\u5305\u6EFF\u4E86\uFF0C\u7A7A\u51FA\u4E00\u683C\u624D\u80FD\u6536\u56DE${Pn()}`);return}zr(!0),Y.out=null,Fo(),Ne(),wt(),u.dirtyMeta=!0,fn(),Tt(`${Pn()}\u6536\u56DE\u80CC\u5305\u4E86`)}let ol="min-height:48px;min-width:48px;padding:0 14px;border:0;border-radius:12px;font:inherit;font-weight:700;cursor:pointer;touch-action:manipulation;";Y.hudTxt=I("span",{}),Y.hud=I("div",{id:"bothud",hidden:!0,style:"position:fixed;left:50%;bottom:calc(max(12px, env(safe-area-inset-bottom)) + 96px);transform:translateX(-50%);z-index:9;display:flex;align-items:center;gap:8px;padding:6px 6px 6px 14px;background:#EFEBDD;color:#26302A;border:3px solid #26302A;border-radius:14px;box-shadow:3px 3px 0 rgba(21,23,20,.25);font-size:16px;font-weight:700;white-space:nowrap"},Y.hudTxt,Y.hudStep=I("button",{type:"button",class:"bot-step",hidden:!0,style:ol+"background:#3FB8B0;color:#fff",onclick:()=>{Y.run&&Y.run.step&&zo()}},"\u23ED \u4E0B\u4E00\u6B65"),I("button",{type:"button",class:"bot-stop","aria-label":"\u505C\u6B62",style:ol+"background:#E0352B;color:#fff",onclick:()=>zr()},"\u25A0 \u505C\u6B62"),I("button",{type:"button",class:"bot-open",style:ol+"background:#fff;color:#26302A;border:2px solid #26302A",onclick:()=>Or()},"\u6253\u958B\u9762\u677F")),document.body.append(Y.hud),Y.call=I("button",{type:"button",id:"botcall",hidden:!0,style:"position:fixed;left:50%;bottom:calc(max(12px, env(safe-area-inset-bottom)) + 96px);transform:translateX(-50%);z-index:9;"+ol+"background:#EFEBDD;color:#26302A;border:3px solid #26302A;box-shadow:3px 3px 0 rgba(21,23,20,.25);font-size:16px",onclick:()=>xh()},""),document.body.append(Y.call);function yh(){Y.run&&(Y.hudTxt.textContent=`${Pn()}${u.overlay&&u.overlay!=="robot"?"\u7B49\u4F60\u4E00\u4E0B\u2026":Y.run.step?"\u4E00\u6B65\u4E00\u6B65\u2026":"\u5DE5\u4F5C\u4E2D\u2026"} \u6B65\u6578 ${Y.run.m.state.actions}/${qn.caps.steps}`)}function xm(l){let y=!!Y.stepNext;if(Y.stepNext=!1,Y.run||!Y.r)return;let M=Array.isArray(l)?l:l&&l.ast||[];if(!ns.default.countBlocks(M)){Tt("\u9084\u6C92\u6709\u653E\u4EFB\u4F55\u7A4D\u6728\u5594");return}Y.run={m:ns.default.vm(M,Y.r,ss,{maxActions:qn.caps.steps}),t:0,step:y},Y.r=Y.run.m.robot,Ne(),Y.hud.hidden=!1,Y.hudStep.hidden=!y,yh(),Ie("bot_run"),y&&zo()}function _m(){if(Y.run){Y.run.step&&zo();return}let l=Y.panel&&Y.panel.el.querySelector("[data-act=run]");l&&(Y.stepNext=!0,l.click(),Y.stepNext=!1)}function Zx(l){Y.obj&&(om(Y.obj,l),Y.sayT=l?Qp:0)}function xh(){if(!Y.r)return;Y.run&&zr(!0);let l=ih(u.yaw),y=em(ss,u.p,l);if(!y){Tt(`\u9019\u88E1\u6C92\u6709\u5730\u65B9\u7D66${Pn()}\u7AD9\uFF0C\u63DB\u5230\u5E73\u4E00\u9EDE\u7684\u5730\u65B9\u518D\u53EB\u4E00\u6B21`);return}u.overlay==="robot"&&Ne();let M=Y.obj&&Y.obj.position.clone();Y.out={...y,d:l},Fo(),u.dirtyMeta=!0,fn(),M&&vm(M.x,M.y,M.z),vm(y.x+.5,y.y,y.z+.5),Y.pop=0,gn("pickup"),Tt(`${Pn()}\u56DE\u4F86\u4E86\uFF01`),Ie("bot_call")}let Jx=["#FFFDF7","#F2C46B","#3FB8B0"].map(l=>new zn({color:l,transparent:!0})),Kx=new on(.12,.12,.03);Y.poofs=[];function vm(l,y,M){let A=new _n;A.position.set(l,y+.4,M);for(let C=0;C<12;C++){let W=new qe(Kx,Jx[C%3].clone()),J=C/12*Math.PI*2;W.userData.v=[Math.cos(J)*1.6,1.2+C%4*.4,Math.sin(J)*1.6],W.rotation.set(J,J*2,0),A.add(W)}pt.add(A),Y.poofs.push({g:A,t:0})}function zo(){let l=Y.run,y=Y.r;if(Math.hypot(y.x+.5-u.p.x,y.z+.5-u.p.z)>Ku){l.m.stop(),al("far");return}let M=l.m.step();if(!M){al(l.m.state.err);return}Y.out={x:y.x,y:y.y,z:y.z,d:y.d},u.dirtyMeta=!0;let A=M.op,C=M.ok?A==="fwd"||A==="best"?"walk":A==="dig"?"dig":A==="turn"?"idle":/^(say|flood|learn)$/.test(A)?null:"place":"shake";Y.anim=C&&{kind:C,t:0},M.ok&&A==="say"&&Zx(M.text!=null?M.text:String(M.value)),M.ok&&M.changed&&M.changed.length&&Ie(A==="dig"?"bot_dig":"bot_place"),Y.panel&&Y.panel.highlight(M.bid,M.ok?"run":"error"),yh(),Y.panel&&Fr(),M.ok||al(M.err,M.msg)}function al(l,y){let M=Y.run;if(!M)return;let A=M.m.state.actions;Y.run=null,Y.hud.hidden=!0,Y.hudStep.hidden=!0,Y.panel&&(Y.panel.running(!1),Fr()),Y.r={...M.m.robot},Y.out={...Y.r},fn(),Tt(l?`${Pn()}\uFF1A${y||ns.default.errMsg(l)}`:`${Pn()}\u505A\u5B8C\u4E86\uFF01\uFF08${A} \u6B65\uFF09`)}function zr(l){Y.run&&(Y.run.m.stop(),l?(Y.r={...Y.run.m.robot},Y.run=null,Y.hud.hidden=!0,Y.hudStep.hidden=!0):al("stop"))}function Qx(l,y){Y.run&&(u.overlay&&u.overlay!=="robot"?yh():!Y.run.step&&(Y.run.t+=l)>=mh()&&(Y.run.t=0,zo()));for(let W=Y.poofs.length-1;W>=0;W--){let J=Y.poofs[W];J.t+=l,J.g.children.forEach(yt=>{let ut=yt.userData.v;yt.position.set(ut[0]*J.t,ut[1]*J.t-2.5*J.t*J.t,ut[2]*J.t),yt.material.opacity=Math.max(0,1-J.t/.6)}),J.t>=.6&&(pt.remove(J.g),J.g.children.forEach(yt=>yt.material.dispose()),Y.poofs.splice(W,1))}let M=!!Y.r&&!Y.run&&!u.overlay&&u.started&&(Math.hypot(Y.r.x+.5-u.p.x,Y.r.z+.5-u.p.z)>tm||Math.abs(Y.r.y-u.p.y)>4);if(Y.call.hidden===M&&(Y.call.hidden=!M,Y.call.textContent=`\u{1F4CD} \u53EB${Pn()}\u56DE\u4F86`),!Y.obj)return;if(Y.sayT>0&&(Y.sayT-=l)<=0&&om(Y.obj,null),Y.pop!=null){Y.pop+=l;let W=Math.min(1,Y.pop/.35),J=1+2.70158*Math.pow(W-1,3)+1.70158*Math.pow(W-1,2);Y.obj.scale.setScalar(Math.max(.01,J)),W>=1&&(Y.obj.scale.setScalar(1),Y.pop=null)}fm(l);let A=Y.anim;if(A){A.t+=l;let W=Math.min(1,A.t/mh());am(Y.obj,A.kind,W),W>=1&&(Y.anim=null)}else am(Y.obj,"idle",0,performance.now()/1e3);let C=.35+.65*y;Y.obj.traverse(W=>{let J=W.material&&W.material.userData&&W.material.userData.base;J&&W.material.color.copy(J).multiplyScalar(C)})}let Br=new _n,bm=new zn({color:15723485,transparent:!0,opacity:.38,depthWrite:!1}),_h=[0,1].map(()=>{let l=new qe(new on(1,1,1),bm);return Br.add(l),l});Br.visible=!1,pt.add(Br);function t_(l){let y=L.slots[u.sel],M=y&&m.get(y.id);if(!l||!M||!M.placeable)return null;let A=m.get(l.n);if(A&&["chest","quiz","door"].includes(A.interact))return null;if(M.place==="slab"&&M.fullAs&&l.n===M.n&&l.face[1]===1)return{x:l.x,y:l.y,z:l.z,n:m.num(M.fullAs)};if(M.id==="scaffold"&&l.n===bs&&l.face[1]!==-1){let jt=cm(l);return jt?Object.assign(jt,{n:bs}):null}let C=m.flat.plant[l.n]&&!m.flat.plant[M.n],W=C?l.x:l.x+l.face[0],J=C?l.y:l.y+l.face[1],yt=C?l.z:l.z+l.face[2];if(J<0||J>=64)return null;let ut=_t.get(W,J,yt);if(ut&&!m.flat.liquid[ut]&&!(C&&m.flat.plant[ut]))return null;let vt=M.n;if(M.place==="slab"){let jt=l.at?l.at.y-Math.floor(l.at.y):0;(l.face[1]===-1||l.face[1]===0&&jt>.5)&&m.get(M.id+"_top")&&(vt=m.num(M.id+"_top"))}else if(M.place==="stairs"){let jt=-Math.sin(u.yaw),we=-Math.cos(u.yaw),Te=Math.abs(jt)>Math.abs(we)?jt>0?1:3:we>0?2:0,Fe=m.get(M.id+["","_e","_s","_w"][Te]);Fe&&(vt=Fe.n)}else if(M.place==="rail"){if(!m.flat.solid[_t.get(W,J-1,yt)])return null;let jt=-Math.sin(u.yaw),we=-Math.cos(u.yaw);vt=m.num(za(!!M.powered,Mu(ki,W,J,yt,!!M.powered,Math.abs(jt)>Math.abs(we)?"e":"n").shape))}return{x:W,y:J,z:yt,n:vt}}function e_(l){let y=t_(l);if(!y){Br.visible=!1;return}let M=m.flat.shape[y.n],A=m.flat.boxes[y.n]||(M===4?zx:M===8?Bx:M>=1&&M<=3?cA:lA);_h.forEach((C,W)=>{let J=A[W];C.visible=!!J,J&&(C.scale.set((J[3]-J[0])*.98,(J[4]-J[1])*.98,(J[5]-J[2])*.98),C.position.set(y.x+(J[0]+J[3])/2,y.y+(J[1]+J[4])/2,y.z+(J[2]+J[5])/2))}),Br.visible=!0}function Mm(l){l.saddled=!0;let y=We.get(l.id);if(!y)return;let M=new qe(new on(.62,.1,.6),kr("#5C3A24"));M.position.set(0,1.4,.05),y.add(M)}function Bo(l,y){let M=y.veh?y.veh.obj:null;u.ride=Object.assign({kind:l,obj:M,yaw:y.veh?y.veh.yaw:u.yaw},y),u.fly=!1,Rt.root.classList.remove("flying"),u.v={x:0,y:0,z:0},Rt.bRide.hidden=!1,gi(),Ie("ride:"+l),Ie("ride"),Tt({boat:"\u4E0A\u8239\u4E86\uFF01\u7528\u8D70\u8DEF\u7684\u65B9\u5F0F\u5212\u8239\uFF0C\u6309\u300C\u4E0B\u4F86\u300D\u4E0A\u5CB8",minecart:"\u5750\u4E0A\u7926\u8ECA\uFF01\u5F80\u524D\u63A8\u5C31\u51FA\u767C\uFF0C\u91D1\u8272\u9435\u8ECC\u6703\u52A0\u901F",horse:"\u9A0E\u4E0A\u99AC\u4E86\uFF01\u8DD1\u5F97\u66F4\u5FEB\u3001\u8DF3\u5F97\u66F4\u9AD8"}[l])}function Vo(l){let y=u.ride;if(y){if(u.ride=null,Rt.bRide.hidden=!0,y.veh&&(y.veh.p={x:u.p.x,y:u.p.y,z:u.p.z},y.veh.yaw=y.yaw,y.st&&(y.st.v=0,y.veh.st=y.st)),y.kind==="horse"&&(y.m.riding=!1),y.kind==="minecart")u.p.y+=.2;else for(let[M,A]of[[1,0],[-1,0],[0,1],[0,-1],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]]){let C={x:u.p.x+M,y:Math.floor(u.p.y+.5),z:u.p.z+A};if(Wg(C,kt)&&m.flat.solid[_t.get(C.x,C.y-1,C.z)]){u.p=C;break}}u.v={x:0,y:0,z:0},u.fallTop=u.p.y,l||Tt("\u4E0B\u4F86\u4E86")}}function n_(l){let y=L.slots[u.sel];if(!l.tame){y&&(y.id==="wheat"||y.id==="apple")?(t.consume&&hi(L,u.sel,1),wt(),l.fed=(l.fed||0)+1,l.fed>=3?(l.tame=!0,u.horseMob=l,u.dirtyMeta=!0,Tt("\u99AC\u5152\u8DDF\u4F60\u8B8A\u6210\u597D\u670B\u53CB\u4E86\uFF01\u88DD\u4E0A\u99AC\u978D\u5C31\u80FD\u9A0E")):Tt(`\u99AC\u5152\u5403\u5F97\u597D\u958B\u5FC3\uFF08${l.fed}/3\uFF09`)):Tt("\u99AC\u5152\u6709\u9EDE\u5BB3\u7F9E\uFF0C\u9935\u7260 3 \u500B\u5C0F\u9EA5\u6216\u860B\u679C\u8A66\u8A66\u770B");return}if(!l.saddled){y&&y.id==="saddle"?(t.consume&&hi(L,u.sel,1),wt(),Mm(l),u.horseMob=l,u.dirtyMeta=!0,Tt("\u88DD\u597D\u99AC\u978D\u4E86\uFF01\u518D\u9EDE\u4E00\u4E0B\u99AC\u5152\u5C31\u80FD\u9A0E\u4E0A\u53BB")):Tt("\u8981\u5148\u5E6B\u99AC\u5152\u88DD\u4E0A\u99AC\u978D\uFF08\u5546\u5E97\u6216\u6751\u838A\u7684\u5546\u4EBA\u6709\u8CE3\uFF09");return}u.ride||(l.riding=!0,u.p={x:l.p.x,y:l.p.y,z:l.p.z},Bo("horse",{m:l}),u.stats.rodeHorse=(u.stats.rodeHorse||0)+1)}function Sm(l){let y=We.get(l.id);if(!y||y.userData.collar)return;let[M,A]=l.def.size,C=new qe(new on(.34,.07,.36),kr("#E0352B"));C.position.set(0,A-.25,-M*.62),y.add(C),y.userData.collar=C}function wm(l){let y=L.slots[u.sel],M=l.def.name_zh,A=Xu(l.def).map(W=>m.name(W)).join("\u6216");if(l.tame&&y&&y.id==="paper"){vh=l,en("petname");return}if(l.tame){l.sit=!l.sit,u.dirtyMeta=!0,Tt(l.sit?`${l.name||M}\u4E56\u4E56\u5750\u4E0B\u4F86\u7B49\u4F60`:`${l.name||M}\u8DDF\u8457\u4F60\u8D70`);return}let C=Fp(l,y&&y.id,He.list.filter(W=>W.tame&&Pr(W)&&!W.gone).length);if(!C.ok){Tt(`${M}\u6709\u9EDE\u5BB3\u7F9E\uFF0C\u9935\u7260${A}\u8A66\u8A66\u770B`);return}if(t.consume&&hi(L,u.sel,1),wt(),gn("eat"),C.full){Tt(`\u5BF5\u7269\u6700\u591A ${Ir} \u96BB\uFF0C${M}\u5148\u7576\u670B\u53CB\u5C31\u597D`);return}if(!C.tamed){Tt(`${M}\u5403\u5F97\u597D\u958B\u5FC3\uFF08${C.fed}/${C.need}\uFF09`);return}Sm(l),u.dirtyMeta=!0,Ie("tamed"),fn(),Tt(`${M}\u8B8A\u6210\u4F60\u7684\u5BF5\u7269\u4E86\uFF01\u7260\u6703\u8DDF\u8457\u4F60\u8D70\uFF1B\u9EDE\u7260\u4E00\u4E0B\uFF1D\u5750\u4E0B\uFF0F\u8DDF\u8457\u8D70`+(l.def.guard?"\u3002\u665A\u4E0A\u7260\u6703\u5E6B\u4F60\u64CB\u4F4F\u932F\u984C\u602A":"")),vh=l,en("petname")}let vh=null;function Am(l){let y=We.get(l.id);if(!y)return;let M=y.userData.tag;if(M&&(y.remove(M),M.material.map.dispose(),M.material.dispose(),y.userData.tag=null),!l.name)return;let A=document.createElement("canvas");A.width=256,A.height=64;let C=A.getContext("2d");C.font="bold 34px sans-serif";let W=Math.min(250,C.measureText(l.name).width+30);C.fillStyle="rgba(239,235,221,.92)",C.fillRect(128-W/2,8,W,48),C.fillStyle="#26302A",C.textAlign="center",C.textBaseline="middle",C.fillText(l.name,128,33);let J=new ei(A);J.colorSpace=bn;let yt=new Xi(new Pi({map:J,depthWrite:!1}));yt.scale.set(1.1,.275,1),yt.position.y=l.def.size[1]+.35,y.add(yt),y.userData.tag=yt}function i_(){let l=vh,y=Rt.ov;if(!l||l.gone){Ne();return}y.innerHTML="",y.hidden=!1;let M=I("input",{class:"typein",type:"text",maxlength:"12",autocomplete:"off",value:l.name||"",placeholder:"\u4F8B\u5982\uFF1A\u5C0F\u9ED1","aria-label":"\u5BF5\u7269\u7684\u540D\u5B57"}),A=()=>{let C=Lo(M.value);l.name=C,Am(l),u.dirtyMeta=!0,C&&(Ie("pet_named"),Tt(`${l.def.name_zh}\u7684\u540D\u5B57\u53EB\u300C${C}\u300D\u4E86\uFF01`)),Ne(),fn()};M.addEventListener("keydown",C=>{C.stopPropagation(),C.key==="Enter"&&A()}),y.append(I("div",{class:"panel start"},I("div",{class:"p-head"},I("h2",{},`\u5E6B${l.def.name_zh}\u53D6\u540D\u5B57`),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),I("p",{},"\u540D\u5B57\u6703\u51FA\u73FE\u5728\u7260\u982D\u4E0A\uFF08\u6700\u591A 12 \u500B\u5B57\uFF09\u3002\u4EE5\u5F8C\u62FF\u4E00\u5F35\u300C\u7D19\u300D\u9EDE\u7260\uFF0C\u5C31\u80FD\u6539\u540D\u5B57\u3002"),I("div",{class:"typerow"},M,I("button",{class:"btn",onclick:A},"\u597D\u4E86")),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:Ne},"\u5148\u4E0D\u8981")))),setTimeout(()=>M.focus(),50)}function s_(l,y,M,A,C,W,J){let yt=u.ride;if(yt.kind==="boat"){let ut=(A*M+W*y)*7,vt=(C*M+J*y)*7,jt=1-Math.exp(-2.5*l);u.v.x+=(ut-u.v.x)*jt,u.v.z+=(vt-u.v.z)*jt,u.v.y=0;let we=(je,An)=>m.flat.liquid[_t.get(je,yt.y-1,An)]===1&&!m.flat.solid[_t.get(je,yt.y,An)],Te=u.p.x+u.v.x*l,Fe=u.p.z+u.v.z*l;we(Te+Math.sign(u.v.x)*.6,u.p.z)?u.p.x=Te:u.v.x=0,we(u.p.x,Fe+Math.sign(u.v.z)*.6)?u.p.z=Fe:u.v.z=0,u.p.y=yt.y-.15,Math.hypot(u.v.x,u.v.z)>.3&&(yt.yaw=Math.atan2(-u.v.x,-u.v.z))}else{md(yt.st,l,M,ki);let ut=Su(yt.st);u.p.x=ut.x,u.p.z=ut.z,u.p.y=ut.y+.05,yt.yaw=ut.yaw,yt.pitch=ut.pitch,u.v.x=u.v.z=u.v.y=0}u.fallTop=u.p.y}let bh=(()=>{let l=new _n,y=new qe(new on(.16,.1,.16),kr("#E0352B")),M=new qe(new on(.16,.08,.16),kr("#EFEBDD"));return y.position.y=.05,M.position.y=-.04,l.add(y,M),l.visible=!1,pt.add(l),l})();function r_(){let l=u.lastRay,y=l&&Ao(l.o,l.d,ah+3,Zn,M=>m.flat.liquid[M]||m.flat.solid[M]);return!y||!m.flat.liquid[y.n]||_t.get(y.x,y.y+1,y.z)?(Tt("\u8981\u628A\u9B5A\u7DDA\u7529\u5230\u6C34\u9762\u4E0A"),!1):(u.fish=yd(Math.random),u.fish.at={x:y.x+.5,y:y.y+1,z:y.z+.5},bh.visible=!0,Tt("\u7529\u7AFF\uFF01\u7B49\u6D6E\u6A19\u5F80\u4E0B\u6C89\uFF0C\u518D\u9EDE\u4E00\u4E0B\u6536\u7DDA"),!0)}function Mh(){u.fish=null,bh.visible=!1}function o_(){let l=_d(u.fish);if(Mh(),l!=="catch"){Tt("\u592A\u65E9\u6536\u7DDA\u4E86\uFF0C\u9B5A\u9084\u6C92\u4E0A\u9264\uFF0C\u518D\u7529\u4E00\u6B21");return}let y=f.fishing.loot,M=vd(y,Math.random);if(M.coins&&!t.coins&&(M=y[0]),M.coins)fi(S,M.coins),X(),Tt(`\u91E3\u5230\u4E00\u500B\u5C0F\u9322\u888B\uFF01 +${M.coins} \u91D1\u5E63`);else{let A=Sn(L,M.id,M.n,x);for(let C=0;C<A;C++)Mt(M.id,u.p.x,u.p.y+1,u.p.z);Tt(M.treasure?`\u6488\u5230\u5BF6\u7269\uFF1A${m.name(M.id)} \xD7${M.n}\uFF01`:"\u91E3\u5230\u4E00\u689D\u9B5A\uFF01")}t.consume&&fr(L,u.sel,m).broke&&Tt("\u91E3\u7AFF\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u652F\u5427\uFF01"),wt(),u.dirtyMeta=!0,gn("pickup"),Ie("fish"),M.treasure&&Ie("treasure")}let a_=new on(.05,.05,.62);u.arrows=[];function Sh(l=0){let y=performance.now()/1e3;if(y-(u.bowT||0)<Lp)return;if(t.consume&&ui(L,"arrow")<1){Tt("\u6C92\u6709\u7BAD\u4E86\uFF1A\u7FBD\u6BDB\uFF0B\u6728\u68CD\uFF0B\u9D5D\u5375\u77F3\u53EF\u4EE5\u505A 4 \u652F\u7BAD");return}u.bowT=y;let M=u.lastRay||{o:si(),d:In()},A=Dp({x:M.o.x+M.d.x*.6,y:M.o.y+M.d.y*.6,z:M.o.z+M.d.z*.6},M.d,l);A.obj=new qe(a_,kr(A.power>1?"#E0352B":"#8C6640")),pt.add(A.obj),u.arrows.push(A),t.consume&&(Ls(L,"arrow",1),fr(L,u.sel,m).broke&&Tt("\u5F13\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01")),wt(),u.dirtyMeta=!0,gn("place","wood"),Ie("shot"),A.power>1&&Ie("shot_full")}let Ho=l=>{let y=L.slots[u.sel];return!!y&&y.id===l};function ll(l){return u.charge||!Ho("bow")?!!u.charge:t.consume&&ui(L,"arrow")<1?(Tt("\u6C92\u6709\u7BAD\u4E86\uFF1A\u7FBD\u6BDB\uFF0B\u6728\u68CD\uFF0B\u9D5D\u5375\u77F3\u53EF\u4EE5\u505A 4 \u652F\u7BAD"),!1):(u.charge={t0:l||performance.now()},Rt.charge.hidden=!1,Rt.chargeBar.style.width="0%",!0)}function Em(){u.charge=null,Rt.charge.hidden=!0,Rt.charge.classList.remove("full")}function cl(l,y,M){let A=u.charge;A&&(Em(),bi(l,y,M),Sh(Wu((performance.now()-A.t0)/1e3)))}function l_(l){if(!u.arrows.length||!l)return;let y=He.list.filter(M=>!M.gone&&!M.riding&&(M.kind==="quiz"||M.kind==="animal"&&!M.def.noHit&&!M.tame&&M.type!=="horse")).map(M=>({p:M.p,w:M.def.size[0],h:M.def.size[1],ref:M}));u.boss&&y.push({p:u.boss.p,w:3.6,h:3.6,ref:u.boss.m});for(let M=u.arrows.length-1;M>=0;M--){let A=u.arrows[M],C=Np(A,l,kt,y);A.obj.position.set(A.p.x,A.p.y,A.p.z),Ye.set(A.p.x+A.v.x,A.p.y+A.v.y,A.p.z+A.v.z),A.obj.lookAt(Ye),C&&(pt.remove(A.obj),u.arrows.splice(M,1),C.hit==="mob"?(Ie("arrow_hit"),is(C.target,A.power||1)):C.hit==="block"&&t.consume&&Mt("arrow",A.p.x,A.p.y,A.p.z))}}let Os=g.books||[],Tm=l=>{if(!(lh||!("speechSynthesis"in window)))try{speechSynthesis.cancel();let y=new SpeechSynthesisUtterance(l);y.lang="en-US",y.rate=.85,speechSynthesis.speak(y)}catch{}},wh=l=>st["book:"+l.id]===lr(),Vr=l=>!!(R.stats["read:"+l.id]||st["book:"+l.id]),Go=null,Hr=!1;function Wo(){let l=Rt.ov;l.innerHTML="",l.hidden=!1;let y=Os.find(A=>A.id===Go),M=A=>I("div",{class:"p-head"},I("h2",{},A),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7"));if(!y){let A=I("div",{class:"shop"}),C=tl(Os,Vr),W=lr(),J=Uu();es.forEach(yt=>{let ut=Lu(Os.filter(vt=>Do(vt)===yt),vt=>J("hwbook:"+vt.id));if(ut.length){if(A.append(I("h3",{class:"book-lv"},`${qu[yt]}\u3000\u8B80\u61C2 ${ut.filter(Vr).length} / ${ut.length}`)),!C.has(yt)){A.append(I("div",{class:"offer locked"},I("div",{class:"of-t"},I("b",{},`\u9084\u6C92\u6253\u958B\uFF08${ut.length} \u7BC7\uFF09`),I("small",{},`\u518D\u8B80\u61C2 ${wx(Os,Vr,yt)} \u7BC7\u4E0A\u4E00\u7D1A\u7684\u66F8\u5C31\u6703\u6253\u958B`))));return}ut.forEach(vt=>A.append(I("div",{class:"offer"+(wh(vt)?" locked":"")},I("img",{src:he.book,alt:""}),I("div",{class:"of-t"},I("b",{class:"en"},vt.title),I("small",{},vt.title_zh+(wh(vt)?"\u3000\u2713 \u4ECA\u5929\u7B54\u5C0D\u4E86":t.coins?Gp(g,vt,st,W)?`\u3000\u8B80\u5B8C\u7B54\u5C0D +${g.coins|0} \u91D1\u5E63`:"\u3000\u4ECA\u5929\u7684\u8B80\u66F8\u91D1\u5E63\u9818\u5B8C\u4E86":"")+(Vr(vt)?"":"\u3000\uFF08\u65B0\uFF09"))),I("button",{class:"btn small",onclick:()=>{Go=vt.id,Hr=!1,Wo()}},"\u8B80"))))}}),l.append(I("div",{class:"panel"},M("\u82F1\u6587\u5C0F\u66F8"),I("p",{class:"muted"},`\u6311\u4E00\u7BC7\u4F86\u8B80\uFF0C\u8B80\u5B8C\u56DE\u7B54\u4E00\u500B\u554F\u984C\u3002\u6BCF\u7BC7\u6BCF\u5929\u7B54\u5C0D\u7B2C\u4E00\u6B21\u6709\u91D1\u5E63\uFF08\u4E00\u5929\u6700\u591A ${g.dailyCap??Os.length} \u7BC7\uFF09\u3002\u8B80\u61C2 ${$u} \u7BC7\u4E0D\u540C\u7684\uFF0C\u5C31\u6703\u6253\u958B\u4E0B\u4E00\u7D1A\u3002`),A));return}l.append(I("div",{class:"panel book"},M(y.title_zh),I("small",{class:"muted"},qu[Do(y)]),I("h3",{class:"en"},y.title),I("p",{class:"book-text en"},y.en),Hr?I("p",{class:"book-text zh"},y.zh):null,I("div",{class:"row"},I("button",{class:"btn ghost",onclick:()=>{Hr=!Hr,Wo()}},Hr?"\u96B1\u85CF\u4E2D\u6587":"\u770B\u4E2D\u6587\u7FFB\u8B6F"),I("button",{class:"btn ghost",onclick:()=>Tm(y.en)},"\u{1F50A} \u6717\u8B80")),I("div",{class:"row"},I("button",{class:"btn",onclick:()=>c_(y)},"\u8B80\u5B8C\u4E86\uFF0C\u56DE\u7B54\u554F\u984C"),I("button",{class:"btn ghost",onclick:()=>{Go=null,Wo()}},"\u2190 \u63DB\u4E00\u672C"))))}function c_(l){try{speechSynthesis.cancel()}catch{}let y=l.q.options.slice().sort(()=>Math.random()-.5),M={id:"hwbook:"+l.id,module:"reading",tkey:"\u82F1\u6587\u5C0F\u66F8",type:"reading",local:!0,title:l.title,prompt:l.q.prompt,sub:Hr?l.q.zh:"",options:y,answer:l.q.options[0],en:!0,why:""};u.overlay="ask",ja(Rt.ov,{question:M,title:"\u82F1\u6587\u5C0F\u66F8\uFF1A"+l.title,okText:"\u7B54\u5C0D\u4E86\uFF01\u4F60\u770B\u61C2\u9019\u7BC7\u6545\u4E8B\u4E86",onDone:A=>{if(u.overlay="book",A){let C=lr(),W=!wh(l),J=t.coins?Gp(g,l,st,C):0,yt=tl(Os,Vr);st["book:"+l.id]=C,J&&(fi(S,J),X()),R.stats["read:"+l.id]||Ie("books_read"),Ie("read:"+l.id),Ie("books"),u.dirtyMeta=!0,fn(),Tt(J?`\u8B80\u61C2\u4E86\uFF01 +${J} \u91D1\u5E63`:W&&t.coins?"\u8B80\u61C2\u4E86\uFF01\uFF08\u4ECA\u5929\u7684\u8B80\u66F8\u91D1\u5E63\u9818\u5B8C\u4E86\uFF09":"\u8B80\u61C2\u4E86\uFF01"),Go=null;for(let ut of tl(Os,Vr))yt.has(ut)||Tt(`\u6253\u958B\u65B0\u7684\u66F8\u4E86\uFF1A${qu[ut]}`)}else A===!1&&Tt("\u518D\u8B80\u4E00\u6B21\u770B\u770B\uFF0C\u7B54\u6848\u5C31\u5728\u6545\u4E8B\u88E1\uFF01");Wo()}})}let pr=new Zs(new po(new on(1,1,1)),new js({color:14693675,transparent:!0,opacity:.7,depthWrite:!1}));pr.visible=!1,pt.add(pr);function Xo(){let l=st.build,y=_.area;if(pr.visible=!!l&&e==="overworld",!pr.visible)return;let M=y.r*2+1,A=y.down+y.up+1;pr.scale.set(M,A,M),pr.position.set(l.x+.5,l.y-y.down+A/2,l.z+.5)}let Ah=()=>st.build&&_.builds.find(l=>l.id===st.build.id);function Rm(){let l=st.build,y=[];if(!l)return y;for(let M of l.cells){let[A,C,W]=M.split(",").map(Number),J=_t.get(A,C,W);J&&y.push({x:A,y:C,z:W,id:m.get(J).id})}return y}function mr(l){let y=Ah();Rt.bc.hidden=!y||e!=="overworld"||!u.started,y&&(Rt.bcEn.textContent=y.en,Rt.bcZh.textContent=y.zh,Rt.bcZh.hidden=!u.bcZh,Rt.bcZhb.textContent=u.bcZh?"\u85CF\u8D77\u4E2D\u6587":"\u4E2D\u6587\u63D0\u793A",Rt.bcRes.innerHTML="",l&&l.res.forEach(M=>Rt.bcRes.append(I("div",{class:M.ok?"ok":"no"},M.ok?"\u2713 ":"\u2717 ",I("span",{class:"en"},M.en),M.ok?"":`\uFF08${M.have}/${M.need}\uFF09`))))}function Cm(l){st.build={id:l.id,x:Math.floor(u.p.x),y:Math.floor(u.p.y),z:Math.floor(u.p.z),cells:[]},u.bcZh=!1,u.dirtyMeta=!0,Ne(),Xo(),mr(),fn(),Tt("\u7D05\u8272\u6846\u6846\u88E1\u5C31\u662F\u59D4\u8A17\u7684\u7BC4\u570D\u3002\u770B\u5DE6\u4E0A\u89D2\u7684\u82F1\u6587\uFF0C\u84CB\u597D\u6309\u300C\u5B8C\u6210\u300D")}function u_(){st.build=null,u.dirtyMeta=!0,Xo(),mr()}function Im(){let l=st.build;l&&(Object.assign(l,{x:Math.floor(u.p.x),y:Math.floor(u.p.y),z:Math.floor(u.p.z)}),l.cells=l.cells.filter(y=>{let[M,A,C]=y.split(",").map(Number);return Yu(l,_.area,M,A,C)}),u.dirtyMeta=!0,Xo(),mr(),Tt("\u59D4\u8A17\u7684\u7BC4\u570D\u642C\u5230\u4F60\u7AD9\u7684\u5730\u65B9\u4E86\uFF08\u7D05\u8272\u6846\u6846\uFF09"))}function Pm(){let l=st.build,y=Ah();if(!y)return;if(e!=="overworld"||Math.hypot(u.p.x-l.x,u.p.z-l.z)>_.area.r+16){Tt("\u56DE\u5230\u7D05\u8272\u6846\u6846\u65C1\u908A\u518D\u6309\u300C\u5B8C\u6210\u300D");return}let M=Xp(Rm(),y);if(mr(M),!M.ok){Tt("\u9084\u6C92\u84CB\u597D\uFF1A\u770B\u770B\u59D4\u8A17\u5361\u4E0A\u6253 \u2717 \u7684\u90A3\u5E7E\u9805");return}let A=lr();st.buildDay={d:A,n:Zu(st,A)+1},st.build=null,Ya({id:"hwbuild:"+y.id,module:"reading",tkey:"\u5EFA\u7BC9\u59D4\u8A17",type:"build",local:!0},!0,y.en),t.coins&&fi(S,y.coins|0);for(let C in y.items||{}){let W=Sn(L,C,y.items[C],x);for(let J=0;J<W;J++)Mt(C,u.p.x,u.p.y+1,u.p.z)}Ie("builds"),X(),wt(),u.dirtyMeta=!0,fn(),Xo(),mr(),Tt(`\u5EFA\u7BC9\u59D4\u8A17\u5B8C\u6210\uFF01 +${y.coins} \u91D1\u5E63\u3001`+Object.keys(y.items||{}).map(C=>`${m.name(C)} \xD7${y.items[C]}`).join("\u3001")),gn("trade")}Rt.bcSay.onclick=()=>{let l=Ah();l&&Tm(l.en)},Rt.bcZhb.onclick=()=>{u.bcZh=!u.bcZh,mr()},Rt.bcHere.onclick=()=>Im(),Rt.bcDone.onclick=()=>Pm(),Xo();let zs=2,ul=Xn("hw_minimap","on")!=="off";function h_(l){ul=l,Ui("hw_minimap",l?"on":"off"),Rt.mini.hidden=!l}Rt.mini.hidden=!ul;function f_(){let l=Rt.mini,y=l.getContext("2d");y.fillStyle="#D9D3C0",y.fillRect(0,0,l.width,l.height),ct.draw(y,u.p.x,u.p.z,2,l.width,l.height),Md(y,l.width/2,l.height/2,u.yaw,7,"#E0352B")}function Eh(){let l=Rt.ov;l.innerHTML="",l.hidden=!1;let y=Math.max(240,Math.min(innerWidth-60,760)),M=Math.max(200,Math.min(innerHeight-200,540)),A=I("canvas",{class:"bigmap",width:y,height:M}),C=A.getContext("2d");C.fillStyle="#D9D3C0",C.fillRect(0,0,y,M);let{x0:W,z0:J}=ct.draw(C,u.p.x,u.p.z,zs,y,M),yt=(Te,Fe)=>[(Te-W)*zs,(Fe-J)*zs],ut=(Te,Fe,je,An,Ce)=>{let[Xt,ve]=yt(Te,Fe);Xt<-20||ve<-20||Xt>y+20||ve>M+20||(C.fillStyle=An,C.strokeStyle=An,C.lineWidth=3,Ce==="roof"?(C.beginPath(),C.moveTo(Xt-8,ve+1),C.lineTo(Xt,ve-7),C.lineTo(Xt+8,ve+1),C.fill(),C.fillRect(Xt-5,ve+1,10,7)):Ce==="ring"?(C.beginPath(),C.arc(Xt,ve,6,0,7),C.stroke()):C.fillRect(Xt-5,ve-5,10,10),C.font="bold 12px sans-serif",C.textAlign="center",C.strokeStyle="#EFEBDD",C.strokeText(je,Xt,ve-11),C.fillStyle="#26302A",C.fillText(je,Xt,ve-11))},vt=Math.max(y,M)/zs;for(let Te of D.villages.around(u.p.x-vt,u.p.z-vt,u.p.x+vt,u.p.z+vt))ct.explored(Te.x,Te.z)&&ut(Te.x,Te.z,"\u6751\u838A","#8C5A3A","roof");for(let Te of ct.portals.values())ut(Te.x+.5,Te.z+.5,Te.name.replace("\u50B3\u9001\u9580\u30FB",""),"#5B3F8C","ring");ut(se.x,se.z,"\u51FA\u751F\u9EDE","#3E6B3A"),u.bed&&ut(u.bed.x+.5,u.bed.z+.5,"\u5E8A","#E0352B");let[jt,we]=yt(u.p.x,u.p.z);Md(C,jt,we,u.yaw,9,"#E0352B"),l.append(I("div",{class:"panel map"},I("div",{class:"p-head"},I("h2",{},"\u5730\u5716"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),A,I("div",{class:"row"},I("button",{class:"btn small",onclick:()=>{zs=Math.min(6,zs+1),Eh()}},"\u653E\u5927"),I("button",{class:"btn small",onclick:()=>{zs=Math.max(1,zs-1),Eh()}},"\u7E2E\u5C0F"),I("label",{class:"set inline"},I("input",{type:"checkbox",checked:ul?!0:null,onchange:Te=>h_(Te.target.checked)}),"\u89D2\u843D\u5C0F\u5730\u5716")),I("p",{class:"muted"},"\u53EA\u756B\u5F97\u51FA\u4F60\u53BB\u904E\u7684\u5730\u65B9\u3002\u7D05\u8272\u7BAD\u982D\u662F\u4F60\uFF1B\u5713\u5708\u662F\u50B3\u9001\u9580\u3002")))}function d_(){let l=Rt.ov;l.innerHTML="",l.hidden=!1;let y=F.filter(A=>R.done[A.id]).length,M=I("div",{class:"ach-list"});F.forEach(A=>{let C=!!R.done[A.id];M.append(I("div",{class:"ach-item"+(C?" done":"")},I("i",{class:"badge"}),I("div",{},I("b",{},A.name_zh),I("small",{},A.desc_zh+(C?"\u3000\u2713":`\uFF08${ny(R,A)}/${A.need}\uFF09`)+(A.coins?`\u3000\u734E\u52F5 ${A.coins} \u91D1\u5E63`:"")))))}),l.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},`\u6210\u5C31\u3000${y} / ${F.length}`),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),I("p",{class:"muted"},t.coins?"\u6709\u4E9B\u6210\u5C31\u6703\u9001\u91D1\u5E63\u3002":"\u5275\u9020\u6A21\u5F0F\u7684\u6210\u5C31\u4E0D\u9001\u91D1\u5E63\u3002"),M))}async function p_(l){u.travelling||(u.travelling=!0,Vo(!0),Mh(),gi(),Tt(l==="shadow"?"\u7A7F\u904E\u6697\u5F71\u50B3\u9001\u9580\u2026":"\u56DE\u5230\u539F\u672C\u7684\u4E16\u754C\u2026"),await fn(!0),Ui("hw_dim",l),u.resetting=!0,location.reload())}function Th(){let l=u.boss;l&&(Rt.bossName.textContent=`\u932F\u984C\u9B54\u9F8D\u30FB\u7B2C ${l.st.phase+1}\uFF0F3 \u968E\u6BB5\uFF1A${Xa[l.st.phase].name_zh}`,Rt.bossHp.style.width=Math.max(0,l.st.hp/Wa*100)+"%")}function m_(l){if(e!=="shadow"||R.stats.dragon)return;let y=ts,M=Math.hypot(u.p.x-y.x,u.p.z-y.z);if(!u.boss&&M<60&&_t.ready(y.x,y.z)){let W=vy();pt.add(W),u.boss={g:W,st:xy(),p:{x:y.x+.5,y:Qi+1.5,z:y.z+.5},m:{kind:"boss",id:-1},t:0}}let A=u.boss;if(!A)return;A.t+=l,A.g.position.set(A.p.x,A.p.y+Math.sin(A.t*1.6)*.25,A.p.z),A.g.rotation.y=Math.atan2(-(u.p.x-A.p.x),-(u.p.z-A.p.z)),by(A.g,A.t,l);let C=M<28;C===Rt.bossbar.hidden&&(Rt.bossbar.hidden=!C,C&&(Th(),A.greeted||(A.greeted=!0,Tt("\u932F\u984C\u9B54\u9F8D\u51FA\u73FE\u4E86\uFF01\u9EDE\u7260\u5C31\u6703\u51FA\u984C\uFF0C\u7B54\u5C0D\u624D\u6253\u5F97\u5230"))))}function g_(){let l=u.boss;if(!l||l.busy)return;l.busy=!0,gi(),document.pointerLockElement&&document.exitPointerLock(),u.overlay="ask";let y=Xa[l.st.phase];ja(Rt.ov,{first:l.st.retry,ids:pi(),recent:40,types:y.types,modules:y.modules,title:`\u932F\u984C\u9B54\u9F8D\u30FB${y.name_zh}`,okText:"\u7B54\u5C0D\u4E86\uFF01\u9B54\u9F8D\u88AB\u6253\u4E2D\u4E86",onDone:(M,A,C)=>{u.overlay=null,l.busy=!1,M!=null&&Lm(M,A,C&&C.id)}})}function Lm(l,y,M){let A=u.boss;if(!A)return;let C=_y(A.st,l,y,M);if(!l){let W=u.p.x-A.p.x,J=u.p.z-A.p.z,yt=Math.hypot(W,J)||1;u.v.x=W/yt*8,u.v.z=J/yt*8,u.v.y=5,Tt("\u9B54\u9F8D\u62CD\u62CD\u7FC5\u8180\u628A\u4F60\u5439\u958B\u4E86\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01"),Th();return}if(A.g.userData.hitT=.3,gn("hit","stone"),C.done){y_();return}C.phaseUp!=null?(My(A.g,C.phaseUp),Tt(`\u9B54\u9F8D\u63DB\u4E86\u984F\u8272\uFF01\u7B2C ${C.phaseUp+1} \u968E\u6BB5\uFF1A${Xa[C.phaseUp].name_zh}`)):Tt(y?"\u6253\u5B57\u984C\uFF01\u9B54\u9F8D\u88AB\u5927\u5927\u6253\u4E2D\u4E86\uFF01":"\u7B54\u5C0D\u4E86\uFF01\u9B54\u9F8D\u88AB\u6253\u4E2D\u4E86\uFF01"),Th()}function y_(){pt.remove(u.boss.g),u.boss=null,Rt.bossbar.hidden=!0,t.coins&&(fi(S,kd),X()),Ie("dragon"),fn(),x_()}function x_(){gi(),document.pointerLockElement&&document.exitPointerLock(),u.overlay="ending";let l=Rt.ov;l.innerHTML="",l.hidden=!1;let y=["\u932F\u984C\u9B54\u9F8D\u300C\u5657\u300D\u7684\u4E00\u8072\uFF0C\u8B8A\u56DE\u4E00\u672C\u5C0F\u5C0F\u7684\u932F\u984C\u672C\u3002","\u88E1\u9762\u7684\u6BCF\u4E00\u984C\uFF0C\u4F60\u90FD\u5B78\u6703\u4E86\u3002","","\u4E3B\u89D2\u3000\u4F60","\u5192\u96AA\u3000\u65B9\u584A\u4E16\u754C\u30FB\u52C7\u8005\u5CF6\u4E94\u500B\u50B3\u9001\u9580\u30FB\u6697\u5F71\u754C","\u7DF4\u7FD2\u3000\u55AE\u5B57\u30FB\u6587\u6CD5\u30FB\u53E5\u578B\u30FB\u7247\u8A9E","\u5925\u4F34\u3000\u6751\u6C11\u30FB\u5C0F\u99AC\u30FB\u7926\u8ECA\u30FB\u4E00\u652F\u91E3\u7AFF","",t.coins?`\u734E\u52F5\u3000${kd} \u91D1\u5E63`:"","","\u8B1D\u8B1D\u4F60\u4E00\u8DEF\u7DF4\u7FD2\u82F1\u6587\u3002","\u4E16\u754C\u9084\u5728\uFF0C\u7E7C\u7E8C\u84CB\u4F60\u7684\u57CE\u5821\u5427\uFF01"];l.append(I("div",{class:"ending"},I("div",{class:"paper sun"}),I("div",{class:"paper hill"}),I("div",{class:"paper hill b"}),I("div",{class:"credits"},I("h1",{},"\u65B9\u584A\u4E16\u754C\u50B3\u8AAA"),y.map(M=>I("p",{},M)),I("button",{class:"btn big",onclick:Ne},"\u7E7C\u7E8C\u5192\u96AA"))))}function __(l){u.riddleBusy||(u.riddleBusy=!0,gi(),document.pointerLockElement&&document.exitPointerLock(),u.overlay="ask",ja(Rt.ov,{ids:pi(),types:["en2zh","zh2en","zh2en-type","phrase-fill"],title:"\u82F1\u6587\u5716\u66F8\u9928\u7684\u9580\uFF1A\u7B54\u5C0D\u5C31\u6703\u6253\u958B",okText:"\u7B54\u5C0D\u4E86\uFF01\u9580\u6162\u6162\u6253\u958B\u4E86",onDone:y=>{if(u.overlay=null,u.riddleBusy=!1,!y){y===!1&&Tt("\u9580\u9084\u9396\u8457\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01");return}for(let M=-2;M<=2;M++){let A=m.get(_t.get(l.x,l.y+M,l.z));A&&A.interact==="riddle"&&_t.set(l.x,l.y+M,l.z,0)}Ie("library"),u.dirtyMeta=!0,gn("door")}}))}function v_(){if(!R.stats.village&&e==="overworld"){for(let l of D.villages.around(u.p.x-30,u.p.z-30,u.p.x+30,u.p.z+30))if(Math.hypot(l.x-u.p.x,l.z-u.p.z)<22){Ie("village");break}}for(let l of Dd(G,d,et,lr())){if(u.dirtyMeta=!0,l.kind==="tut"){gn("pickup"),G.tut.done&&Tt("\u65B0\u624B\u6559\u5B78\u5B8C\u6210\u4E86\uFF01\u63A5\u4E0B\u4F86\u770B\u300C\u624B\u518A\u300D\u7684\u4E3B\u7DDA");continue}let y=t.coins?l.q.coins|0:0;y&&(fi(S,y),X()),Tt((l.kind==="main"?"\u4E3B\u7DDA\u5B8C\u6210\uFF1A"+l.q.title:"\u4ECA\u65E5\u4EFB\u52D9\u5B8C\u6210\uFF1A"+l.q.text)+(y?`\u3000+${y} \u91D1\u5E63`:""))}Rh()}function b_(l){if(l==="lair")return e==="shadow"?{x:ts.x+.5,z:ts.z+.5}:null;if(e!=="overworld")return null;if(l==="stele"&&se.stele)return{x:se.stele.x+.5,z:se.stele.z+.5};if(l==="portal"&&se.portal)return{x:se.portal.x+.5,z:se.portal.z+.5};if(l==="village"){if(!u.vilHint||Date.now()-u.vilHint.t>3e3){let y=null,M=1/0;for(let A of D.villages.around(u.p.x-400,u.p.z-400,u.p.x+400,u.p.z+400)){let C=Math.hypot(A.x-u.p.x,A.z-u.p.z);C<M&&(M=C,y=A)}u.vilHint={t:Date.now(),v:y}}return u.vilHint.v?{x:u.vilHint.v.x,z:u.vilHint.v.z}:null}return null}let Dm="";function Rh(l){let y=!G.tut.done&&d.tutorial[G.tut.step],M=Ld(G,d),A=y||M,C=y?G.tut.step+(u.touch?"t":"d"):"";if((l||C!==Dm)&&(Dm=C,Rt.tut.hidden=!y,Rt.tut.innerHTML="",y&&Rt.tut.append(I("b",{},`\u65B0\u624B\u6559\u5B78 ${G.tut.step+1}/${d.tutorial.length}`),I("span",{},y.text),I("small",{},u.touch?y.touch:y.desk),I("button",{class:"link",onclick:()=>{Ru(G,d),u.dirtyMeta=!0,Rh(!0)}},"\u8DF3\u904E\u6559\u5B78"))),Rt.obj.hidden=!A||!u.started,!A)return;u.objTarget=b_(A.hint),Rt.objArrow.hidden=!u.objTarget;let W=u.objTarget?Math.round(Math.hypot(u.objTarget.x-u.p.x,u.objTarget.z-u.p.z)):0;Rt.objText.textContent=(y?"":"\u4E3B\u7DDA\uFF1A")+(y?y.text:M.text)+(u.objTarget&&W>4?`\uFF08\u7D04 ${W} \u683C\uFF09`:"")}function M_(){let l=Rt.ov;l.innerHTML="",l.hidden=!1;let y=I("div",{class:"quest-list"});d.main.forEach((A,C)=>y.append(I("div",{class:"quest-item"+(C<G.main?" done":C===G.main?" cur":"")},I("b",{},(C<G.main?"\u2713 ":"")+A.title),I("small",{},A.text+(A.coins&&t.coins?`\u3000\u734E\u52F5 ${A.coins} \u91D1\u5E63`:"")))));let M=I("div",{class:"quest-list"});(G.daily?G.daily.picks:[]).forEach(A=>{let C=d.daily.find(J=>J.id===A),W=G.daily.done.includes(A);M.append(I("div",{class:"quest-item"+(W?" done":" cur")},I("b",{},(W?"\u2713 ":"")+C.text),I("small",{},`${W?C.need:Nd(G,d,et,A)} / ${C.need}`+(C.coins&&t.coins?`\u3000\u734E\u52F5 ${C.coins} \u91D1\u5E63`:""))))}),l.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},"\u5192\u96AA\u624B\u518A"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),I("h3",{},"\u4ECA\u65E5\u4EFB\u52D9\uFF08\u6BCF\u5929\u63DB 3 \u500B\uFF09"),M,I("h3",{},`\u4E3B\u7DDA\u3000${Math.min(G.main,d.main.length)} / ${d.main.length}`),y,I("p",{class:"muted"},G.tut.done?"\u65B0\u624B\u6559\u5B78\u53EF\u4EE5\u5728\u300C\u8A2D\u5B9A\u300D\u91CD\u65B0\u770B\u3002":`\u65B0\u624B\u6559\u5B78\u9032\u884C\u4E2D\uFF1A\u7B2C ${G.tut.step+1} \u6B65`))),setTimeout(()=>{let A=l.querySelector(".quest-item.cur");A&&A.scrollIntoView&&A.scrollIntoView({block:"nearest"})},0)}function Nm(){lh||!Wt.requestPointerLock||Wt.requestPointerLock()}addEventListener("keydown",l=>{if(l.target&&l.target.tagName==="INPUT")return;let y=l.key.toLowerCase();if(y==="e"){u.overlay==="inv"?Ne():!u.overlay&&en("inv"),l.preventDefault();return}if(u.overlay!=="dead"&&!(u.overlay==="ask"||u.overlay==="quest")){if(y==="escape"&&Y.run&&!u.overlay){zr();return}if(y==="escape"&&u.overlay){u.overlay==="quiz"?(Rt.ov.hidden=!0,Rt.ov.innerHTML="",u.overlay=null):Ne();return}if(!u.overlay){if(y==="shift"&&u.ride){Vo();return}u.keys[y]=!0,l.code==="Space"&&(u.keys[" "]=!0,l.preventDefault()),y>="1"&&y<="9"&&(u.sel=+y-1,wt()),y==="f"&&rn(),y==="v"&&zi(),y==="m"&&en("map"),y==="k"&&en("ach"),y==="j"&&en("quests")}}}),addEventListener("keyup",l=>{u.keys[l.key.toLowerCase()]=!1,l.code==="Space"&&(u.keys[" "]=!1)}),addEventListener("blur",()=>{u.keys={},gi()}),Wt.addEventListener("mousedown",l=>{if(!(u.touch||u.overlay)){if(document.pointerLockElement!==Wt){Nm();return}if(l.button===0){let y=di("center");if(y){is(y);return}u.mining.active=!0,u.mining.src="center"}if(l.button===2){let y=di("center");if(y&&y.kind==="vehicle"){dh(y.veh);return}if(y&&y.kind==="robot"){Or();return}if(Ho("bow")){ll();return}Ur(bi("center")),u.placeRepeat=.3,u.rightHeld=!0}}}),addEventListener("mouseup",l=>{l.button===0&&gi(),l.button===2&&(u.rightHeld=!1,u.charge&&cl("center"))}),Wt.addEventListener("contextmenu",l=>l.preventDefault()),addEventListener("mousemove",l=>{document.pointerLockElement===Wt&&(u.yaw-=l.movementX*.0024,u.pitch=Math.max(-1.55,Math.min(1.55,u.pitch-l.movementY*.0024*(u.invert?-1:1))))}),addEventListener("wheel",l=>{u.overlay||u.touch||(u.sel=(u.sel+(l.deltaY>0?1:8))%9,wt())},{passive:!0}),document.addEventListener("pointerlockchange",()=>{Rt.root.classList.toggle("locked",document.pointerLockElement===Wt)});let qo=new Map;function S_(l){u.touch!==l&&(u.touch=l,Rt.root.classList.toggle("touch",l),document.body.classList.toggle("is-touch",l))}Rt.root.classList.toggle("touch",u.touch),document.body.classList.toggle("is-touch",u.touch),Wt.addEventListener("pointerdown",l=>{if(l.pointerType!=="touch"||(S_(!0),u.overlay))return;if(l.preventDefault(),(document.body.classList.contains("lefty")?l.clientX>innerWidth*.6:l.clientX<innerWidth*.4)&&l.clientY>innerHeight*.35&&!u.joy.active){u.joy={x:0,y:0,active:!0,id:l.pointerId,ox:l.clientX,oy:l.clientY},Rt.joy.style.transform=`translate(${l.clientX-60}px, ${l.clientY-60}px)`,Rt.joy.hidden=!1,Rt.knob.style.transform="translate(0px,0px)",qo.set(l.pointerId,{kind:"joy"});return}let y={kind:"look",x:l.clientX,y:l.clientY,sx:l.clientX,sy:l.clientY,t0:performance.now(),drag:!1,hold:!1,bow:Ho("bow")};y.timer=setTimeout(()=>{if(y.drag)return;if(y.bow){y.charging=ll(y.t0);return}let M=di("screen",y.x,y.y);if(M&&M.kind==="vehicle"){ph(M.veh),y.vehHit=!0;return}y.hold=!0,u.mining.active=!0,u.mining.src="screen",u.mining.sx=y.x,u.mining.sy=y.y},280),qo.set(l.pointerId,y),u.touchPress=y},{passive:!1}),addEventListener("pointermove",l=>{let y=qo.get(l.pointerId);if(!y)return;if(y.kind==="joy"){let C=l.clientX-u.joy.ox,W=l.clientY-u.joy.oy,J=Math.hypot(C,W),yt=55;J>yt&&(C*=yt/J,W*=yt/J),u.joy.x=C/yt,u.joy.y=W/yt,Rt.knob.style.transform=`translate(${C}px,${W}px)`;return}let M=l.clientX-y.x,A=l.clientY-y.y;y.x=l.clientX,y.y=l.clientY,!y.drag&&!y.charging&&Math.hypot(y.x-y.sx,y.y-y.sy)>12&&(y.drag=!0,clearTimeout(y.timer),y.hold&&(gi(),y.hold=!1)),y.drag?(u.yaw-=M*.0055,u.pitch=Math.max(-1.55,Math.min(1.55,u.pitch-A*.0055*(u.invert?-1:1)))):y.hold&&(u.mining.sx=y.x,u.mining.sy=y.y)});let Um=l=>{let y=qo.get(l.pointerId);if(y){if(qo.delete(l.pointerId),u.touchPress===y&&(u.touchPress=null),y.kind==="joy"){u.joy={x:0,y:0,active:!1},Rt.joy.hidden=!0;return}if(clearTimeout(y.timer),y.hold)gi();else if(y.charging)cl("screen",y.x,y.y);else if(!y.drag&&performance.now()-y.t0<280&&!u.overlay&&L.slots[u.sel]&&L.slots[u.sel].id==="bow")Ur(bi("screen",y.x,y.y));else if(!y.drag&&performance.now()-y.t0<280&&!u.overlay){let M=di("screen",y.x,y.y);M&&M.kind==="vehicle"?dh(M.veh):M?is(M):Ur(bi("screen",y.x,y.y))}}};addEventListener("pointerup",Um),addEventListener("pointercancel",Um);let km=(l,y,M)=>{l.addEventListener("pointerdown",A=>{A.preventDefault(),A.stopPropagation(),y()}),l.addEventListener("pointerup",M),l.addEventListener("pointercancel",M),l.addEventListener("pointerleave",M)};km(Rt.bJump,()=>{u.jumpHeld=!0},()=>{u.jumpHeld=!1}),km(Rt.bDown,()=>{u.downHeld=!0},()=>{u.downHeld=!1}),Rt.bFly.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),rn()}),Rt.bPlace.addEventListener("pointerdown",l=>{if(l.preventDefault(),l.stopPropagation(),Ho("bow")){ll();return}Ur(bi("center"))}),["pointerup","pointercancel","pointerleave"].forEach(l=>Rt.bPlace.addEventListener(l,()=>{u.charge&&cl("center")})),document.addEventListener("touchmove",l=>{l.target.closest(".scroll, .panel")||l.preventDefault()},{passive:!1}),["gesturestart","gesturechange","dblclick"].forEach(l=>document.addEventListener(l,y=>y.preventDefault(),{passive:!1})),Rt.start.hidden=!1,Rt.go.onclick=()=>{Rt.start.hidden=!0,u.started=!0,u.paused=!1,Rt.root.classList.add("started"),mr(),u.touch||Nm()};async function fn(l){if(u.resetting)return;u.ride&&u.ride.veh&&(u.ride.veh.p={x:u.p.x,y:u.p.y,z:u.p.z},u.ride.veh.yaw=u.ride.yaw);let y={hw_meta:{v:1,seed:z,time:u.time,build:oh},hw_player:{dims:Object.assign({},u.dimPos,{[e]:{x:u.p.x,y:u.p.y,z:u.p.z,yaw:u.yaw}}),x:u.p.x,y:u.p.y,z:u.p.z,yaw:u.yaw,pitch:u.pitch,fly:u.fly,sel:u.sel,hp:xt.hp,bed:u.bed,armor:u.armor,armorDur:u.armorDur,horse:u.horseMob&&!u.horseMob.gone?{x:u.horseMob.p.x,y:u.horseMob.p.y,z:u.horseMob.p.z,saddled:!!u.horseMob.saddled}:u.horse,pets:Bp(He.list).concat(u.petsPending).slice(0,Ir)},hw_inventory:Ha(L),hw_coins:uy(S),[i("hw_furnaces")]:tt,[i("hw_chests")]:Object.fromEntries(Object.entries(mt).map(([M,A])=>[M,Ha(A)])),[i("hw_crops")]:Dt,hw_quests:st,hw_portal_claimed:ft.slice(-200),hw_ach:R,hw_story:G,[i("hw_vehicles")]:u.vehicles.map(M=>({kind:M.kind,x:M.p.x,y:M.p.y,z:M.p.z,yaw:M.yaw,wy:M.y,st:M.st?{x:M.st.x,y:M.st.y,z:M.st.z,shape:M.st.shape,from:M.st.from,s:M.st.s}:null}))};Object.assign(y,Wx()),ct.dirty&&(l||Date.now()-(u.mapSavedAt||0)>3e4)&&(y[i("hw_map")]=ct.serialize(),u.mapSavedAt=Date.now());for(let M of u.dirty){let A=N.get(M);A&&(y[s+M]=Od(A))}u.dirty.clear(),u.dirtyMeta=!1;try{await Pu(y),u.lastSave=Date.now()}catch(M){console.warn("save failed",M),!u.quotaWarned&&M&&(M.name==="QuotaExceededError"||/quota/i.test(M.message||""))&&(u.quotaWarned=!0,Tt("\u5B58\u6A94\u7A7A\u9593\u4E0D\u5920\u4E86\uFF01\u8ACB\u5230\u300C\u8A2D\u5B9A\u300D\u532F\u51FA\u4E16\u754C\u5099\u4EFD\uFF0C\u6216\u8ACB\u5927\u4EBA\u6E05\u4E00\u4E0B\u700F\u89BD\u5668\u7A7A\u9593"))}}setInterval(()=>{u.started&&fn()},8e3),document.addEventListener("visibilitychange",()=>{document.hidden&&u.started&&fn(!0),document.hidden||Oo()}),addEventListener("storage",l=>{l.key===ns.default.KEY&&Oo()}),addEventListener("pagehide",()=>{u.started&&fn(!0)}),u.stats={mined:0,placed:0};function Fm(){let l=innerWidth,y=innerHeight;ce.setSize(l,y,!1),dt.aspect=l/y,dt.updateProjectionMatrix()}addEventListener("resize",Fm),Fm(),X(),wt(),V(),an(),t.creative&&(Ns("#coinpill").hidden=!0,Ns("#modebadge").hidden=!1,Rt.btnShop.hidden=!0,Rt.hearts.hidden=!0),(Array.isArray(T.vehs)?T.vehs:[]).forEach(l=>{l&&(l.kind==="boat"||l.kind==="minecart"&&l.st)&&fh(l.kind,l,l.yaw||0,l.kind==="boat"?{y:l.wy}:{st:Object.assign({v:0,lastIn:0},l.st)})}),U(),setInterval(U,6e4),gt(),e==="shadow"&&(Ie("shadow"),setTimeout(()=>Tt("\u9019\u88E1\u662F\u6697\u5F71\u754C\uFF01\u932F\u984C\u9B54\u9F8D\u5728\u524D\u9762\u7684\u5E73\u53F0\u4E0A\uFF1B\u56DE\u5BB6\u8D70\u9032\u5F8C\u9762\u7684\u50B3\u9001\u9580"),600)),addEventListener("pageshow",l=>{l.persisted&&gt(),Oo()}),Fo(),hm(),Oo();let Om=performance.now(),hl=0,Ch=0,w_=new De("#EFEBDD"),A_=new De("#22302F"),E_=new De("#E6B48C");function zm(l){requestAnimationFrame(zm);let y=(l-Om)/1e3;Om=l;let M=Math.min(.05,y);u.frames.push(y*1e3),u.frames.length>4e3&&u.frames.shift(),_t.update(u.p.x,u.p.z);let A=_t.ready(u.p.x,u.p.z);if(u.auto&&I_(M),u.started&&!u.overlay&&A&&R_(M),u.started&&A&&!u.travelling){let Ce=m.get(_t.get(u.p.x,u.p.y+.2,u.p.z));Ce&&Ce.interact==="shadow_portal"?!u.portalLock&&t.portals&&(u.portalT=(u.portalT||0)+M,u.portalT>1&&p_(e==="shadow"?"overworld":"shadow")):(u.portalLock=!1,u.portalT=0)}u.started&&!u.dead&&Tp(xt,M)&&(V(),u.dirtyMeta=!0),u.time=(u.time+M/aA)%1;let C=u.time*Math.PI*2,W=Math.sin(C),J=e==="shadow"?.42:Math.min(1,Math.max(0,(W+.12)/.42));St.copy(A_).lerp(w_,J);let yt=Math.max(0,1-Math.abs(W)/.3)*(J>.05?1:.4);if(St.lerp(E_,yt*.55),e==="shadow"&&St.set("#1C2620"),!(t.creative&&Xn("hw_weather","on")==="off")?mp(u.weather,M):u.weather.level=0,u.ambT=(u.ambT||0)+M,u.ambT>1){u.ambT=0;let Ce=Math.floor(u.p.x),Xt=Math.floor(u.p.z),ve=!1;for(let sn=2;sn<14&&!ve;sn++)m.flat.opaque[_t.get(Ce,Math.floor(u.p.y)+sn,Xt)]&&(ve=!0);u.underground=ve&&u.p.y<D.height(Ce,Xt)-4,u.biome=D.biomeOf(Ce,Xt),u.biome==="snowfield"&&e==="overworld"&&!R.stats.snowfield&&(Ie("snowfield"),Tt("\u4F86\u5230\u96EA\u539F\u4E86\uFF01\u51B0\u4E0A\u6ED1\u6ED1\u7684\uFF0C\u5C0F\u5FC3\u8D70"));let nn=fp({day:J,underground:u.underground});nn!==u.musicScene&&(u.musicScene=nn,cp(dp[nn]))}let vt=u.underground||e==="shadow"?null:gp(u.biome,u.weather),jt=vt?u.weather.level:0;jt&&St.lerp(u.rainSky||(u.rainSky=new De("#8E9590")),.45*jt),Qt(M,dt.position,vt),up(vt==="rain"?jt:0),cr(u.overlay==="quiz"||u.overlay==="ask"||u.overlay==="quest"),le.uniforms.uDay.value=J*(1-.3*jt),le.uniforms.uFog.value.set(...T_(St));let we=si();u.eyeOff*=Math.pow(5e-4,M);let Te=In();if(u.view==="tp"){let Ce=Ao(we,{x:-Te.x,y:-Te.y,z:-Te.z},4,Zn,ve=>m.flat.opaque[ve]===1),Xt=Ce?Math.max(.4,Ce.dist-.25):4;dt.position.set(we.x-Te.x*Xt,we.y-Te.y*Xt,we.z-Te.z*Xt)}else dt.position.set(we.x,we.y,we.z);dt.rotation.set(u.pitch,u.yaw,0);let Fe=dt.far*.8;if(cn.position.set(dt.position.x+Math.cos(C)*Fe,dt.position.y+Math.sin(C)*Fe,dt.position.z+.25*Fe),cn.scale.setScalar(Fe*.14),Ge.position.set(dt.position.x-Math.cos(C)*Fe,dt.position.y-Math.sin(C)*Fe,dt.position.z-.25*Fe),Ge.scale.setScalar(Fe*.1),cn.visible=Ge.visible=e!=="shadow",ue.visible=u.view==="tp",ue.visible){ue.position.set(u.p.x,u.p.y+(u.ride?Ox[u.ride.kind]:0),u.p.z),ue.rotation.y=u.yaw;let Ce=Math.hypot(u.v.x,u.v.z),Xt=Math.sin(l/120)*Math.min(1,Ce/4)*.7;te.rotation.x=Xt,ye.rotation.x=-Xt,be.rotation.x=-Xt,Oe.rotation.x=Xt;let ve=.35+.65*J;ue.children.forEach(nn=>nn.material.color.copy(nn.userData.base).multiplyScalar(ve))}for(let Ce in Q)Q[Ce].color.setScalar(.4+.6*J);bm.color.setScalar(.5+.5*J);for(let Ce in Uo)Uo[Ce].color.copy(Uo[Ce].userData.base).multiplyScalar(.35+.65*J);u.ride&&u.ride.obj&&(u.ride.obj.position.set(u.p.x,u.p.y,u.p.z),u.ride.obj.rotation.y=u.ride.yaw,u.ride.obj.rotation.x=u.ride.pitch||0);let je=u.started&&!u.overlay?u.mining.active&&u.mining.src==="screen"?bi("screen",u.mining.sx,u.mining.sy):bi("center"):null;if(je){ke.visible=!0;let Ce=ri(je.n);if(Ce){let Xt=1,ve=1,nn=1,sn=0,Hn=0,$n=0;for(let Ms of Ce)Xt=Math.min(Xt,Ms[0]),ve=Math.min(ve,Ms[1]),nn=Math.min(nn,Ms[2]),sn=Math.max(sn,Ms[3]),Hn=Math.max(Hn,Ms[4]),$n=Math.max($n,Ms[5]);ke.scale.set(sn-Xt,Hn-ve,$n-nn),ke.position.set(je.x+(Xt+sn)/2,je.y+(ve+Hn)/2,je.z+(nn+$n)/2)}else ke.scale.set(1,1,1),ke.position.set(je.x+.5,je.y+.5,je.z+.5)}else ke.visible=!1;let An=u.touchPress;if(e_(!u.started||u.overlay||u.mining.active?null:u.touch?An&&!An.drag&&!An.hold?bi("screen",An.x,An.y):null:je),u.mining.active&&je){let Ce=je.x+","+je.y+","+je.z;Ce!==u.mining.k&&(u.mining.k=Ce,u.mining.t=0),u.mining.t+=M;let Xt=t.creative?m.get(je.n).hardness<0?1/0:t.breakTime:Po(m.get(je.n),um()).time;if(Xt===1/0)Ee.visible=!1,u.mining.warned||(Tt(m.name(je.n)+"\u6316\u4E0D\u52D5"),u.mining.warned=!0);else{u.mining.tick=(u.mining.tick||0)+M,u.mining.tick>.25&&(u.mining.tick=0,gn("hit",hr(m.get(je.n))));let ve=u.mining.t/Xt;Ee.visible=!0,Ee.position.copy(ke.position),Ee.scale.copy(ke.scale),Ee.material.map=Me[Math.min(3,Math.floor(ve*4))],ve>=1&&(Hx(je),u.mining.k="",u.mining.t=0,Ee.visible=!1)}}else Ee.visible=!1,u.mining.active||(u.mining.warned=!1);if(u.rightHeld&&!u.overlay&&(u.placeRepeat-=M,u.placeRepeat<=0&&(Ur(bi("center")),u.placeRepeat=.25)),u.charge)if(u.overlay||!Ho("bow"))Em();else{let Ce=Wu((performance.now()-u.charge.t0)/1e3);Rt.chargeBar.style.width=Math.round(Ce*100)+"%",Rt.charge.classList.toggle("full",Ce>=Gu)}if(C_(M),l_(u.overlay?0:M),Qx(M,J),u.fish){let Ce=xd(u.fish,M),Xt=L.slots[u.sel];!Xt||Xt.id!=="fishing_rod"||Math.hypot(u.p.x-u.fish.at.x,u.p.z-u.fish.at.z)>16?Mh():(Ce==="bite"?(Tt("\u9B5A\u4E0A\u9264\u4E86\uFF01\u5FEB\u9EDE\u4E00\u4E0B\uFF01"),gn("pickup")):Ce==="escape"&&Tt("\u9B5A\u6E9C\u8D70\u4E86\uFF0C\u518D\u7B49\u7B49\u770B"),bh.position.set(u.fish.at.x,u.fish.at.y-.05+(u.fish.phase==="bite"?-.18:Math.sin(l/400)*.03),u.fish.at.z))}if(u.netT=(u.netT||0)+M,u.netT>.25&&(u.netT=0,it.sendState({x:u.p.x,y:u.p.y,z:u.p.z,yaw:u.yaw,dim:e,ride:u.ride?u.ride.kind:null})),u.started){u.lookAcc=(u.lookAcc||0)+Math.min(1,Math.abs(u.yaw-(u.lastYaw??u.yaw))+Math.abs(u.pitch-(u.lastPitch??u.pitch))),u.lastYaw=u.yaw,u.lastPitch=u.pitch;let Ce=Math.hypot(u.p.x-(u.lastPx??u.p.x),u.p.z-(u.lastPz??u.p.z));Ce<2&&(u.walkAcc=(u.walkAcc||0)+Ce),u.lastPx=u.p.x,u.lastPz=u.p.z,u.storyT=(u.storyT||0)+M,u.storyT>.5&&(u.storyT=0,v_())}if(u.objTarget&&!Rt.objArrow.hidden){let Ce=u.objTarget,Xt=Math.atan2(-(Ce.x-u.p.x),-(Ce.z-u.p.z))-u.yaw;Rt.objArrow.style.transform="rotate("+-Xt+"rad)"}if(u.started&&!document.hidden&&!u.dead&&(u.playT=(u.playT||0)+M,u.playT>1800&&(u.playT=0,Rt.rest.hidden=!1,gn("pickup"))),u.mapT=(u.mapT||0)+M,u.mapT>.3&&(u.mapT=0,ct.scan(_t,u.mapDirty),ul&&f_()),u.cropT=(u.cropT||0)+M,u.cropT>2){u.cropT=0;let Ce=Date.now();for(let Xt in Dt){let[ve,nn,sn]=Xt.split(",").map(Number);if(!_t.ready(ve,sn))continue;let Hn=m.get(_t.get(ve,nn,sn));if(!Hn||!Hn.crop){delete Dt[Xt];continue}let $n=Kd(Dt[Xt].t,Ce,Dt[Xt].wet);$n>(Hn.stage|0)&&(_t.set(ve,nn,sn,m.num("wheat_"+$n)),u.dirtyMeta=!0)}}Nr(u.overlay?0:M,J,l),m_(u.overlay?0:M);for(let Ce in tt){let Xt=tt[Ce];Xt.jobs.length&&(vp(Xt,M),u.dirtyMeta=!0,u.overlay==="furnace"&&Ce===Cn&&(u.furnUi=(u.furnUi||0)+M)>.5&&(u.furnUi=0,de()))}ce.render(pt,dt),hl+=y,Ch++,hl>.5&&(Rt.dbg&&(Rt.dbg.textContent=`${Math.round(Ch/hl)} fps \xB7 \u5340\u584A ${_t.stats.loaded} \xB7 ${Hg[D.biomeOf(Math.floor(u.p.x),Math.floor(u.p.z))]} \xB7 ${u.p.x.toFixed(1)}, ${u.p.y.toFixed(1)}, ${u.p.z.toFixed(1)}`),hl=0,Ch=0),!A&&u.started?Rt.loading.hidden=!1:Rt.loading.hidden=!0}function T_(l){let y=l.getHexString();return[parseInt(y.slice(0,2),16)/255,parseInt(y.slice(2,4),16)/255,parseInt(y.slice(4,6),16)/255]}function R_(l){let y=u.keys,M=(y.d?1:0)-(y.a?1:0),A=(y.w?1:0)-(y.s?1:0);u.joy.active&&(M=u.joy.x,A=-u.joy.y);let C=Math.min(1,Math.hypot(M,A));if(C>0){let $n=Math.hypot(M,A);M=M/$n*C,A=A/$n*C}let W=-Math.sin(u.yaw),J=-Math.cos(u.yaw),yt=Math.cos(u.yaw),ut=-Math.sin(u.yaw);if(u.ride&&u.ride.kind!=="horse"){s_(l,M,A,W,J,yt,ut);return}let vt=y.control||!u.fly&&y.shift||u.joy.active&&C>.92,jt=Zn(u.p.x,u.p.y+.1,u.p.z),we=Zn(u.p.x,u.p.y+1,u.p.z),Te=m.flat.liquid[jt]===1||m.flat.liquid[we]===1,Fe=!u.fly&&(m.flat.climb[jt]===2||m.flat.climb[we]===2);Fe!==!!u.climbing&&(u.climbing=Fe,Rt.root.classList.toggle("climbing",Fe));let je=u.fly?10:u.ride?8.5:Te?2.6:vt?6.2:4.3,An=(W*A+yt*M)*je,Ce=(J*A+ut*M)*je,Xt=y[" "]||u.jumpHeld,ve=u.fly&&y.shift||u.downHeld;if(u.fly)u.v.x=An,u.v.z=Ce,u.v.y=((Xt?1:0)-(ve?1:0))*8;else{let $n=u.onGround?Zn(u.p.x,u.p.y-.05,u.p.z)===Nt&&!u.ride?2:14:5,Ms=1-Math.exp(-$n*l);if(u.v.x+=(An-u.v.x)*Ms,u.v.z+=(Ce-u.v.z)*Ms,Te)u.v.y-=9*l,u.v.y<-3&&(u.v.y=-3),Xt&&(u.v.y=3.4);else if(m.flat.climb[jt]||m.flat.climb[we]){let Ih=Fe,P_=ve||Ih&&y.shift;u.v.y=Xt||!Ih&&A>.1?3.2:P_?-3:Ih?0:Math.max(u.v.y-28*l,-1.5),u.fallTop=u.p.y}else u.v.y-=28*l,u.v.y<-40&&(u.v.y=-40),Xt&&u.onGround&&(u.v.y=u.ride?10.5:8.6,u.onGround=!1)}let nn=u.onGround,sn=vu(u.p,u.v,l,kt,{canStep:!u.fly,grounded:u.onGround});if(u.onGround=sn.onGround,sn.stepped&&(u.eyeOff-=sn.stepped),u.fallTop==null||u.fly||Te||u.onGround&&nn?u.fallTop=u.p.y:u.onGround||(u.fallTop=Math.max(u.fallTop,u.p.y)),u.onGround&&!nn){let $n=Ap(u.fallTop-u.p.y,{water:Te,flying:u.fly});$n&&(It($n),Tt("\u54CE\u5440\uFF0C\u6454\u4E86\u4E00\u4E0B")),u.fallTop=u.p.y}let Hn=Math.hypot(u.v.x,u.v.z);u.onGround&&!u.fly&&Hn>1&&(u.stepT=(u.stepT||0)+l*Hn,u.stepT>1.8&&(u.stepT=0,gn("step",hr(m.get(Zn(u.p.x,u.p.y-.5,u.p.z)))))),u.p.y<-20&&(u.p={x:se.x,y:se.y+1,z:se.z},u.v={x:0,y:0,z:0},u.fallTop=u.p.y)}function C_(l){let y=u.p.x,M=u.p.y+.9,A=u.p.z;for(let C=u.drops.length-1;C>=0;C--){let W=u.drops[C];W.age+=l;let J=y-W.p.x,yt=M-W.p.y,ut=A-W.p.z,vt=Math.hypot(J,yt,ut);if(vt<1.5&&W.age>.25&&Sn(L,W.id,1,x)===0){pt.remove(W.s),u.drops.splice(C,1),u.dirtyMeta=!0,wt(),gn("pickup");continue}if(vt<4.5&&W.age>.25?(W.v.x=J/vt*6,W.v.y=yt/vt*6,W.v.z=ut/vt*6,W.p.x+=W.v.x*l,W.p.y+=W.v.y*l,W.p.z+=W.v.z*l):(W.v.y-=18*l,W.v.x*=.9,W.v.z*=.9,vu(W.p,W.v,l,kt,{w:.25,h:.25})),W.age>300){pt.remove(W.s),u.drops.splice(C,1);continue}W.s.position.set(W.p.x,W.p.y+.2+Math.sin(W.age*3)*.06,W.p.z)}}u.auto=ch.get("auto")==="walk";let Bm=0;function I_(l){u.started||Rt.go.click(),Bm+=l,u.keys.w=!0,u.keys[" "]=Bm%1.6<.15,u.yaw+=l*.08}window.HW={build:oh,TEST:lh,G:u,reg:m,inv:L,wallet:S,world:_t,Inv:Ga,Aud:hp,Amb:yp,chests:mt,crops:Dt,Farm:ap,clickSlot:un,MODE:n,RULE:t,switchMode:tn,questState:st,tradesJson:p,spawnVillagers:Us,terr:D,claimPortalRewards:gt,portals:Z,claimedIds:ft,mobS:He,mobDefs:oe,spawnMob:jn,hitMob:is,mobAt:di,surfaceY:On,health:xt,hurt:It,Health:Ip,furnaces:tt,Smelt:Sp,smeltList:Ot,recipes:v,craftCtx:xe,breakInfo:Po,start(){Rt.go.click()},state(){return{pos:{...u.p},coins:S.coins,inv:Ha(L),loaded:_t.stats.loaded,stats:{...u.stats},overlay:u.overlay,fly:u.fly}},lookAt(l,y,M){let A=si(),C=l-A.x,W=y-A.y,J=M-A.z;u.yaw=Math.atan2(-C,-J),u.pitch=Math.atan2(W,Math.hypot(C,J))},target(){let l=bi("center");return l&&{x:l.x,y:l.y,z:l.z,n:l.n,face:l.face}},mine(l){l?(u.mining.active=!0,u.mining.src="center"):gi()},use(){return Ur(bi("center"))},key(l,y){u.keys[l]=y},robot:{RB:Y,RW:ss,Robot:im,grant:Oo,RWO:ko,stepS:mh,place:dm,open:Or,run:xm,stop:zr,recall:ym,come:xh,step:_m,next:()=>{Y.run&&zo()},give:mm,takeAll:gm,spawn(l,y,M,A=0){Y.out={x:l,y,z:M,d:A},Fo()},state:()=>({given:Y.given,out:Y.out&&{...Y.out},r:Y.r&&{...Y.r},bag:nh(Y.bag),size:Y.bag.slots.length,name:Y.name,running:!!Y.run,actions:Y.run?Y.run.m.state.actions:0,model:!!Y.obj,flag:Y.flag&&[...Y.flag],panel:!!Y.panel,hud:!Y.hud.hidden,caps:{...qn.caps},stepping:!!(Y.run&&Y.run.step),bubble:Y.obj&&Y.obj.userData.say?Y.obj.userData.say.userData.text:null,hat:!!(Y.obj&&Y.obj.userData.hat),call:!Y.call.hidden})},books:Os,booksJson:g,shootArrow:Sh,Arch:Up,Pets:Hp,petClick:wm,startCharge:ll,releaseCharge:cl,achDefs:F,buildsJson:_,Build:$p,acceptBuild:Cm,buildDone:Pm,buildHere:Im,buildCells:Rm,areaBox:pr,open:en,close:Ne,save:fn,spawn:se,dismount:Vo,Rail:gd,ach:R,mapv:ct,Fish:bd,bump:Ie,bank:j,net:it,backupData:pn,applyPrefs:nt,story:G,Story:Ud,QJ:d,DIM:e,bossDamage:Lm,Shadow:Ad,hitVehicle:ph,rideVehicle:dh,ghostState:()=>({visible:Br.visible,sy:_h[0].scale.y,two:_h[1].visible}),perf(){return{frames:u.frames.slice(),meshMs:_t.stats.meshMs.slice(),genMs:_t.stats.genMs.slice(),loaded:_t.stats.loaded}},resetPerf(){u.frames.length=0,_t.stats.meshMs.length=0,_t.stats.genMs.length=0},info:()=>({calls:ce.info.render.calls,tris:ce.info.render.triangles,geos:ce.info.memory.geometries,objs:pt.children.length}),ready:()=>_t.ready(u.p.x,u.p.z)},requestAnimationFrame(zm)}function dA(){let n=Ns("#ui"),t=e=>n.querySelector(e);return ch.get("debug")!==null&&(t("#dbg").hidden=!1),{root:n,coins:t("#coins"),armor:t("#armorhud"),hearts:t("#hearts"),flash:Ns("#hurt"),hotbar:t("#hotbar"),selName:t("#selname"),ov:Ns("#ov"),toasts:t("#toasts"),btnInv:t("#b-inv"),btnSnd:t("#b-snd"),btnShop:t("#b-shop"),btnSet:t("#b-set"),btnView:t("#b-view"),bRide:t("#b-ride"),bMap:t("#b-map"),bAch:t("#b-ach"),mini:t("#minimap"),bossbar:t("#bossbar"),bossName:t("#bossname"),bossHp:t("#bosshp"),obj:t("#objective"),rest:t("#restcard"),restOk:t("#restok"),learnPill:t("#learnpill"),learnCnt:t("#learncnt"),learnBar:t("#learnbar"),objArrow:t("#objarrow"),objText:t("#objtext"),tut:t("#tutorial"),bQuest:t("#b-quest"),charge:t("#charge"),chargeBar:t("#chargebar"),bc:t("#buildcard"),bcEn:t("#bc-en"),bcZh:t("#bc-zh"),bcRes:t("#bc-res"),bcSay:t("#bc-say"),bcZhb:t("#bc-zhb"),bcHere:t("#bc-here"),bcDone:t("#bc-done"),joy:t("#joy"),knob:t("#knob"),bJump:t("#b-jump"),bFly:t("#b-fly"),bPlace:t("#b-place"),bDown:t("#b-down"),start:Ns("#start"),go:Ns("#go"),dbg:t("#dbg").hidden?null:t("#dbg"),loading:t("#loading")}}fA().catch(n=>{console.error(n);let t=document.getElementById("err");t&&(t.hidden=!1,t.textContent="\u8F09\u5165\u5931\u6557\uFF1A"+n.message)});})();
