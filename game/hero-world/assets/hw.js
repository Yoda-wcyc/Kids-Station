(()=>{var Sv=Object.create;var Gh=Object.defineProperty;var wv=Object.getOwnPropertyDescriptor;var Av=Object.getOwnPropertyNames;var Ev=Object.getPrototypeOf,Tv=Object.prototype.hasOwnProperty;var Rv=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},li=(n,t)=>{for(var e in t)Gh(n,e,{get:t[e],enumerable:!0})},Cv=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Av(t))!Tv.call(n,s)&&s!==e&&Gh(n,s,{get:()=>t[s],enumerable:!(i=wv(t,s))||i.enumerable});return n};var Iv=(n,t,e)=>(e=n!=null?Sv(Ev(n)):{},Cv(t||!n||!n.__esModule?Gh(e,"default",{value:n,enumerable:!0}):e,n));var g_=Rv((m_,dh)=>{(function(n,t){var e=t();typeof dh=="object"&&dh.exports?dh.exports=e:n.AILab=e})(typeof self<"u"?self:m_,function(){"use strict";var n=[[0,-1],[1,0],[0,1],[-1,0]],t="NESW",e=2e4,i=999,s={edge:["\u524D\u9762\u662F\u5730\u5716\u7684\u908A\u908A","That's the edge of the map"],water:["\u5C0F\u65B9\u4E0D\u6703\u6E38\u6CF3","I can't swim"],wall:["\u524D\u9762\u64CB\u4F4F\u4E86\uFF0C\u592A\u9AD8\u722C\u4E0D\u4E0A\u53BB","Too high to climb"],drop:["\u592A\u9AD8\u4E86\uFF0C\u5C0F\u65B9\u4E0D\u6562\u8DF3","Too high to jump down"],digdrop:["\u6316\u4E86\u6703\u6389\u4E0B\u53BB","I would fall down"],hard:["\u6316\u4E0D\u52D5","I can't dig that"],tool:["\u8981\u66F4\u597D\u7684\u5DE5\u5177\u624D\u6316\u5F97\u52D5","I need a better tool"],empty:["\u80CC\u5305\u88E1\u6C92\u6709 {x} \u4E86","I'm out of {x}"],taken:["\u524D\u9762\u5DF2\u7D93\u6709\u65B9\u584A\u4E86","Something is already there"],full:["\u80CC\u5305\u6EFF\u4E86","My bag is full"],safe:["\u9019\u88E1\u4E0D\u80FD\u52D5","That spot is protected"],steps:["\u8DD1\u592A\u4E45\u4E86\uFF0C\u662F\u4E0D\u662F\u4E00\u76F4\u5728\u8F49\u5708\u5708\uFF1F","Too many steps \u2014 stuck in a loop?"],far:["\u96E2\u4F60\u592A\u9060\u4E86\uFF0C\u5C0F\u65B9\u5148\u505C\u4E0B\u4F86","Too far from you"],stop:["\u4F60\u6309\u4E86\u505C\u6B62","Stopped"],math:["\u4E0D\u80FD\u9664\u4EE5 0","Can't divide by 0"],index:["\u6E05\u55AE\u88E1\u6C92\u6709\u7B2C {x} \u500B","The list has no item #{x}"],list:["\u9019\u4E0D\u662F\u6E05\u55AE","That's not a list"],nopath:["\u627E\u4E0D\u5230\u8DEF\u904E\u53BB","I can't find a way there"]},r={};Object.keys(s).forEach(function(I){r[I]=s[I][0].replace("{x} ","\u65B9\u584A")});function o(I,W,O){var $=s[I];return $?$[W==="en"?1:0].replace("{x}",O!=null&&O!==""?O:W==="en"?"blocks":"\u65B9\u584A"):String(I||"")}var a={".":null,g:"grass",d:"dirt","#":"stone",c:"cobblestone",p:"planks",w:"water",s:"sand",l:"log",a:"coal_ore",i:"iron_ore",o:"gold_ore",D:"diamond_ore",G:"glass",b:"stone_bricks",x:"cracked_stone_bricks",W:"wool",R:"wool_red",Y:"wool_yellow",B:"wool_blue",N:"wool_green",K:"checker_black",k:"checker_white",f:"flower_rose",t:"torch",X:"bedrock"},h={grass:"\u8349\u5730",dirt:"\u6CE5\u571F",stone:"\u77F3\u982D",cobblestone:"\u788E\u77F3",planks:"\u6728\u677F",water:"\u6C34",sand:"\u6C99\u5B50",log:"\u6728\u982D",coal_ore:"\u7164\u7926",iron_ore:"\u9435\u7926",gold_ore:"\u91D1\u7926",diamond_ore:"\u947D\u77F3\u7926",glass:"\u73BB\u7483",stone_bricks:"\u77F3\u78DA",cracked_stone_bricks:"\u88C2\u958B\u7684\u77F3\u78DA",wool:"\u767D\u7F8A\u6BDB",wool_red:"\u7D05\u7F8A\u6BDB",wool_yellow:"\u9EC3\u7F8A\u6BDB",wool_blue:"\u85CD\u7F8A\u6BDB",wool_green:"\u7DA0\u7F8A\u6BDB",wool_orange:"\u6A59\u7F8A\u6BDB",wool_purple:"\u7D2B\u7F8A\u6BDB",wool_pink:"\u7C89\u7D05\u7F8A\u6BDB",wool_cyan:"\u9752\u7F8A\u6BDB",bricks:"\u7D05\u78DA",checker_black:"\u9ED1\u5730\u78DA",checker_white:"\u767D\u5730\u78DA",flower_rose:"\u73AB\u7470",torch:"\u706B\u628A",bedrock:"\u57FA\u5CA9",coal:"\u7164\u70AD",crystal:"\u6C34\u6676",leaves:"\u6A39\u8449",ruby_ore:"\u7D05\u6676\u7926"},c=function(I){return!!I&&I!=="water"&&!/^flower|^torch|^tall_grass/.test(I)},p=function(I){return I==="water"};function f(I,W,O){switch(O){case"empty":return!I.solid(W)&&!I.liquid(W);case"water":return!!W&&I.liquid(W);case"stone":return/^(stone|cobblestone|stone_bricks|cracked_stone_bricks|bedrock)$/.test(W||"");case"ore":return/_ore$/.test(W||"");case"wood":return/^(planks|log|spruce_log|spruce_planks)$/.test(W||"");case"wool":return/^wool/.test(W||"");default:return W===O}}var d={},m={grass:"0.24 0.42 0.23 0.04 0",dirt:"0.54 0.42 0.28 0.03 0",stone:"0.55 0.54 0.52 0.09 0",sand:"0.89 0.83 0.66 0.03 0",log:"0.72 0.56 0.38 0.1 0",leaves:"0.18 0.35 0.2 0.01 0",planks:"0.77 0.6 0.39 0.09 0",cobblestone:"0.48 0.47 0.45 0.1 0",coal_ore:"0.27 0.29 0.27 0.15 1",iron_ore:"0.72 0.61 0.49 0.17 1",ruby_ore:"0.78 0.31 0.27 0.2 1",bedrock:"0.23 0.24 0.23 -0.06 0",glass:"0.81 0.89 0.87 0.02 0",gold_block:"0.85 0.65 0.23 0.13 0",gold_ore:"0.76 0.62 0.31 0.19 1",diamond_ore:"0.47 0.71 0.68 0.21 1",torch:"0.95 0.77 0.42 0 0",wool:"0.93 0.9 0.82 0.05 0",sandstone:"0.85 0.78 0.61 0.07 0",cactus:"0.43 0.55 0.33 0.03 0",snow:"0.95 0.93 0.9 0.02 0",ice:"0.75 0.84 0.84 0.03 0",spruce_log:"0.61 0.48 0.33 0.1 0",spruce_leaves:"0.17 0.27 0.2 0.01 0",path:"0.71 0.6 0.43 0.03 0",flower_rose:"0.37 0.55 0.31 0 0",wool_red:"0.76 0.27 0.23 0.05 0",glass_red:"0.76 0.27 0.23 0.02 0",wool_orange:"0.85 0.54 0.24 0.05 0",glass_orange:"0.85 0.54 0.24 0.02 0",wool_yellow:"0.88 0.75 0.31 0.05 0",glass_yellow:"0.88 0.75 0.31 0.02 0",wool_green:"0.37 0.55 0.31 0.05 0",glass_green:"0.37 0.55 0.31 0.02 0",wool_cyan:"0.31 0.55 0.54 0.05 0",glass_cyan:"0.31 0.55 0.54 0.02 0",wool_blue:"0.3 0.42 0.6 0.05 0",glass_blue:"0.3 0.42 0.6 0.02 0",wool_purple:"0.48 0.36 0.56 0.05 0",glass_purple:"0.48 0.36 0.56 0.02 0",wool_pink:"0.85 0.6 0.65 0.05 0",glass_pink:"0.85 0.6 0.65 0.02 0",stone_bricks:"0.55 0.54 0.52 0.09 0",mossy_stone_bricks:"0.55 0.54 0.52 0.09 0",cracked_stone_bricks:"0.53 0.52 0.49 0.09 0",chiseled_stone:"0.55 0.54 0.52 0.09 0",smooth_stone:"0.6 0.6 0.57 0.09 0",polished_stone:"0.64 0.63 0.6 0.09 0",mossy_cobblestone:"0.48 0.47 0.45 0.09 0",bricks:"0.65 0.35 0.27 0.09 0",smooth_sandstone:"0.85 0.78 0.61 0.09 0",cut_sandstone:"0.83 0.75 0.56 0.09 0",checker_white:"0.91 0.89 0.84 0.09 0",checker_black:"0.23 0.24 0.23 0.09 0",spruce_planks:"0.55 0.42 0.28 0.09 0",bookshelf:"0.77 0.6 0.39 0.09 0",hay_bale:"0.85 0.72 0.38 0.03 0",barrel:"0.61 0.48 0.33 0.09 0",crate:"0.77 0.6 0.39 0.09 0",shadow_stone:"0.17 0.23 0.19 0.09 0",shadow_moss:"0.12 0.29 0.18 0.05 0",shadow_vein:"0.67 0.21 0.17 0.09 1",dark_crystal_ore:"0.5 0.41 0.64 0.19 1",dark_crystal:"0.16 0.13 0.22 0.25 0",shadow_bricks:"0.17 0.23 0.19 0.09 0",bamboo:"0.62 0.75 0.43 0.02 0",scaffold:"0.79 0.7 0.42 0.01 0",snow_block:"0.96 0.95 0.93 0.02 0"};Object.keys(m).forEach(function(I){d[I]=m[I].split(" ").map(Number)});var _=.1;function g(I,W){for(var O=d[I]||[.5,.5,.5,0,0],$=d[W]||[.5,.5,.5,0,0],B=0,M=0;M<4;M++)B+=(O[M]-$[M])*(O[M]-$[M]);var z=(O[4]-$[4])*_;return Math.sqrt(B+z*z)}function v(I,W){var O=null,$=1/0;if((W||[]).forEach(function(M){var z=g(I,M[0]);z<$&&($=z,O=M)}),!O)return{cls:"",conf:0};var B=1/0;return W.forEach(function(M){M[1]!==O[1]&&(B=Math.min(B,g(I,M[0])))}),{cls:O[1],conf:B===1/0?100:$+B===0?50:Math.round(100*B/($+B))}}var y={fwd:1,turn:1,dig:1,place:1,pave:1,floor:1,mark:1,swap:1},S={front:1,below:1,blocked:1,cango:1,goal:1,has:1,not:1,and:1,or:1},N={fwd:"bot_forward",dig:"bot_dig",place:"bot_place",pave:"bot_pave",floor:"bot_floor",rep:"controls_repeat",if:"controls_if",until:"controls_whileUntil",while:"controls_whileUntil",break:"controls_flow_statements",front:"bot_front_is",blocked:"bot_blocked",below:"bot_below_is",cango:"bot_can_go",not:"logic_negate",and:"logic_operation",or:"logic_operation",goal:"bot_at_goal",has:"bot_bag_has",def:"procedures_defnoreturn",call:"procedures_callnoreturn",defr:"procedures_defreturn",ret:"procedures_ifreturn",callr:"procedures_callreturn",set:"variables_set",var:"variables_get",chg:"math_change",say:"bot_say",cmp:"logic_compare","+":"math_arithmetic","-":"math_arithmetic","*":"math_arithmetic","/":"math_arithmetic",count:"bot_bag_count",for:"controls_for",pos:"bot_pos",rand:"math_random_int",list:"lists_create_with",item:"lists_getIndex",len:"lists_length",each:"controls_forEach",push:"lists_setIndex",scan:"bot_scan",find:"lists_indexOf",height:"bot_height",sort:"lists_sort",mark:"bot_mark",marked:"bot_marked",swap:"bot_swap",clf:"ai_classify",conf:"ai_confidence",cls:"ai_class",learn:"ai_practice",best:"ai_best_move",flood:"ai_flood",dist:"ai_dist",tell:"ai_tell"},R=/^[a-z][a-z0-9_]{0,30}$/,L=/^[A-Za-z_㐀-鿿][A-Za-z0-9_㐀-鿿]{0,7}$/,k=/^[A-Za-z0-9_]{1,12}$/,D={"=":1,"!=":1,"<":1,">":1,"<=":1,">=":1},A={"+":1,"-":1,"*":1,"/":1};function C(I,W){return I&&typeof I.bid=="string"&&I.bid.length<60&&(W.bid=I.bid),W}var U=function(I){return typeof I=="string"&&L.test(I)};function F(I,W){if(typeof I=="number")return isFinite(I)?Math.max(-1e6,Math.min(1e6,I)):null;if(typeof I=="string")return I.length<=40?I:I.slice(0,40);if(typeof I=="boolean")return I;if(!Array.isArray(I)||W>14)return null;var O=I[0],$=null,B,M,z=function(q){return F(q,W+1)},X=function(q){return q!=null};return O==="not"?(B=z(I[1]),$=X(B)&&["not",B]):O==="and"||O==="or"||A[O]||O==="rand"?(B=z(I[1]),M=z(I[2]),$=X(B)&&X(M)&&[O,B,M]):O==="cmp"?(B=z(I[2]),M=z(I[3]),$=D[I[1]]&&X(B)&&X(M)&&["cmp",I[1],B,M]):O==="front"||O==="below"||O==="has"||O==="count"?$=typeof I[1]=="string"&&R.test(I[1])&&[O,I[1]]:O==="cango"?$=(I[1]==="L"||I[1]==="R")&&["cango",I[1]]:O==="blocked"||O==="goal"||O==="scan"||O==="height"||O==="clf"||O==="conf"?$=[O]:O==="cls"?$=typeof I[1]=="string"&&["cls",I[1].slice(0,40)]:O==="dist"||O==="marked"?$=[O,I[1]==="F"?"F":"H"]:O==="pos"?$=["pos",I[1]==="z"?"z":I[1]==="y"?"y":"x"]:O==="var"?$=U(I[1])&&["var",I[1]]:O==="callr"?$=U(I[1])&&["callr",I[1],Z(I[2],W)]:O==="list"?($=["list"],I.slice(1,11).forEach(function(q){q=z(q),$.push(X(q)?q:0)})):O==="item"||O==="find"?(B=z(I[1]),M=z(I[2]),$=X(B)&&X(M)&&[O,B,M]):O==="len"?(B=z(I[1]),$=X(B)&&["len",B]):O==="sort"&&(B=z(I[1]),$=X(B)&&["sort",B,I[2]==="desc"?"desc":"asc"]),$?C(I,$):null}function Z(I,W){return(Array.isArray(I)?I.slice(0,3):[]).map(function(O){return O=F(O,W+1),O??0})}function Q(I){var W=[];return(Array.isArray(I)?I:[]).forEach(function(O){U(O)&&W.indexOf(O)<0&&W.length<3&&W.push(O)}),W}var j=function(I,W){var O=F(I,W||0);return O??null};function rt(I,W){if(W=W||0,!Array.isArray(I)||W>14)return[];var O=[];return I.forEach(function($){if(Array.isArray($)){var B=$[0],M=null,z,X,q=function(wt){return rt(wt,W+1)},G=function(wt){var At=F(wt,W+1);return At===void 0?null:At};if(B==="fwd"||B==="break"||B==="mark"||B==="swap"||B==="best"||B==="flood")M=[B];else if(B==="turn")M=$[1]==="L"||$[1]==="R"?["turn",$[1]]:null;else if(B==="dig")M=["dig",$[1]==="U"||$[1]==="D"?$[1]:"F"];else if(B==="place")M=typeof $[1]=="string"&&R.test($[1])?["place",$[1],$[2]==="FU"?"FU":"F"]:null;else if(B==="pave")M=typeof $[1]=="string"&&R.test($[1])?[B,$[1]]:null;else if(B==="floor")X=typeof $[1]=="string"&&R.test($[1])?$[1]:G($[1]),M=X!==null?["floor",X]:null;else if(B==="rep")X=typeof $[1]=="number"?Math.max(0,Math.min(99,Math.floor(+$[1]||0))):G($[1]),M=X!==null?["rep",X,q($[2])]:null;else if(B==="if")z=j($[1],W+1),M=z!==null&&["if",z,q($[2]),Array.isArray($[3])?q($[3]):null];else if(B==="until"||B==="while")z=j($[1],W+1),M=z!==null&&[B,z,q($[2])];else if(B==="def"&&W===0)M=U($[1])?["def",$[1],Q($[2]),q($[3])]:null;else if(B==="defr"&&W===0)X=$[4]==null?null:G($[4]),M=U($[1])?["defr",$[1],Q($[2]),q($[3]),X]:null;else if(B==="call")M=U($[1])?["call",$[1],Z($[2],W)]:null;else if(B==="ret")M=["ret",$[1]==null?null:G($[1])];else if(B==="set"||B==="chg")X=G($[2]),M=U($[1])&&X!==null?[B,$[1],X]:null;else if(B==="say")X=G($[1]),M=X!==null?["say",X]:null;else if(B==="for"){var It=G($[2]),lt=G($[3]),Lt=$[4]==null?1:G($[4]);M=U($[1])&&It!==null&&lt!==null&&Lt!==null?["for",$[1],It,lt,Lt,q($[5])]:null}else B==="each"?(X=G($[2]),M=U($[1])&&X!==null?["each",$[1],X,q($[3])]:null):B==="push"?(X=G($[1]),z=G($[2]),M=X!==null&&z!==null?["push",X,z]:null):B==="learn"?M=["learn",Math.max(1,Math.min(100,Math.floor(+$[1]||1)))]:B==="tell"&&(M=["tell",/^(dig|place|go)$/.test($[1])?$[1]:"?",typeof $[2]=="string"&&R.test($[2])?$[2]:"?",typeof $[3]=="string"&&k.test($[3])?$[3]:"?",$[4]>=1&&$[4]<=9?Math.floor($[4]):"?"]);M&&O.push(C($,M))}}),O}function vt(I){switch(I[0]){case"rep":return[I[1]].concat(I[2]||[]);case"if":return[I[1]].concat(I[2]||[],I[3]||[]);case"until":case"while":return[I[1]].concat(I[2]||[]);case"def":return I[3]||[];case"defr":return(I[3]||[]).concat([I[4]]);case"call":case"callr":return I[2]||[];case"ret":case"say":case"len":case"floor":return[I[1]];case"set":case"chg":return[I[2]];case"for":return[I[2],I[3],I[4]].concat(I[5]||[]);case"each":return[I[2]].concat(I[3]||[]);case"push":case"item":case"find":case"and":case"or":case"+":case"-":case"*":case"/":case"rand":return[I[1],I[2]];case"cmp":return[I[2],I[3]];case"not":case"sort":return[I[1]];case"list":return I.slice(1)}return[]}function K(I,W){var O=function($){!Array.isArray($)||typeof $[0]!="string"||(W($),vt($).forEach(O))};(I||[]).forEach(O)}function ft(I){var W=0;return K(I,function(O){O[0]!=="cls"&&W++}),W}function nt(I){return I[0]==="turn"?I[1]==="L"?"bot_turn_left":"bot_turn_right":I[0]==="rep"&&typeof I[1]!="number"?"controls_repeat_ext":I[0]==="floor"&&!(typeof I[1]=="string"&&R.test(I[1]))?"bot_floor_ext":N[I[0]]}function it(I){var W={};return K(I,function(O){var $=nt(O);$&&(W[$]=1)}),Object.keys(W)}function xt(I,W){return I.indexOf(W)>=0||W==="controls_repeat"&&I.indexOf("controls_repeat_ext")>=0||W==="bot_floor"&&I.indexOf("bot_floor_ext")>=0}var Dt={\u7D05:"wool_red",\u9EC3:"wool_yellow",\u85CD:"wool_blue",\u7DA0:"wool_green",\u6A59:"wool_orange",\u7D2B:"wool_purple",\u7C89\u7D05:"wool_pink",\u9752:"wool_cyan",\u767D:"wool",\u9ED1:"checker_black",red:"wool_red",yellow:"wool_yellow",blue:"wool_blue",green:"wool_green",orange:"wool_orange",purple:"wool_purple",pink:"wool_pink",cyan:"wool_cyan",white:"wool",black:"checker_black"};function Ot(I){if(typeof I!="string")return null;if(I=I.trim(),R.test(I)&&!Dt[I])return I;if(Dt[I.replace(/色$/,"")])return Dt[I.replace(/色$/,"")];var W=null;return Object.keys(h).forEach(function(O){h[O]===I&&(W=O)}),W}function pe(I){var W=n[I.d&3];return[I.x+W[0],I.y,I.z+W[1]]}function qt(I,W,O,$){var B=I.inBounds?I.inBounds(W,O,$):!0;return B===!0?null:typeof B=="string"?B:"edge"}var ce=function(I,W,O,$){return I.solid(I.get(W,O,$))},at=function(I,W,O,$){var B=I.get(W,O,$);return!!B&&I.liquid(B)};function st(I,W,O){var $=n[O&3],B=W.x+$[0],M=W.z+$[1],z=W.y,X=qt(I,B,z,M);return X?{err:X}:at(I,B,z,M)?{err:"water"}:ce(I,B,z,M)?!qt(I,B,z+1,M)&&!ce(I,B,z+1,M)&&!at(I,B,z+1,M)&&!ce(I,W.x,z+1,W.z)?{to:[B,z+1,M]}:{err:"wall"}:ce(I,B,z-1,M)?{to:[B,z,M]}:at(I,B,z-1,M)?{err:"water"}:z-2>=0&&ce(I,B,z-2,M)?{to:[B,z-1,M]}:{err:"drop"}}function gt(I,W,O){var $=I[0],B;if($==="not")return!gt(I[1],W,O);if($==="and")return gt(I[1],W,O)&&gt(I[2],W,O);if($==="or")return gt(I[1],W,O)||gt(I[2],W,O);if($==="goal"){var M=O.flag;return!!M&&W.x===M[0]&&W.y===M[1]&&W.z===M[2]}if($==="has")return(O.has?O.has(I[1]):0)>0;if($==="blocked")return!!st(O,W,W.d).err;if($==="cango")return!st(O,W,W.d+(I[1]==="R"?1:3)&3).err;if($==="front"){if(B=pe(W),qt(O,B[0],B[1],B[2]))return!1;var z=O.get(B[0],B[1],B[2]);return I[1]==="water"&&!O.solid(z)&&at(O,B[0],B[1]-1,B[2])?!0:f(O,z,I[1])}return $==="below"?f(O,O.get(W.x,W.y-1,W.z),I[1]):!1}function St(I,W){this.code=I,this.x=W}var pt=function(I,W,O){return I+","+W+","+O};function Kt(I,W){return I.size?I.size[1]:W+16}function he(I,W,O,$){for(var B=0,M=Kt(I,O);O+B<M&&!qt(I,W,O+B,$)&&ce(I,W,O+B,$);)B++;return B}function le(I,W,O){var $=W[0],B={changed:[]},M=function(Nn,Ze,fn,Cn){O.set(Nn,Ze,fn,Cn),B.changed.push([Nn,Ze,fn,Cn])},z=function(Nn){if(!(O.has(Nn)>0)||!O.take(Nn))throw new St("empty",Nn)};if($==="fwd"){var X=st(O,I,I.d);if(X.err)throw new St(X.err);I.x=X.to[0],I.y=X.to[1],I.z=X.to[2],O.moved&&O.moved(I)}else if($==="turn")I.d=I.d+(W[1]==="R"?1:3)&3;else if($==="dig"){var q=W[1]==="F"?pe(I):[I.x,I.y+(W[1]==="U"?1:-1),I.z],G=qt(O,q[0],q[1],q[2]);if(G||q[1]<0)throw new St(G||"edge");var It=O.get(q[0],q[1],q[2]);if(!O.solid(It))return B;var lt=O.canDig?O.canDig(q[0],q[1],q[2],It):It==="bedrock"?"hard":!0;if(lt!==!0)throw new St(typeof lt=="string"?lt:"hard");if(W[1]==="D"&&!ce(O,I.x,I.y-2,I.z))throw new St("digdrop");var Lt=O.dropOf?O.dropOf(It):It;if(Lt&&O.room&&!O.room(Lt))throw new St("full");M(q[0],q[1],q[2],null),Lt&&(O.give(Lt),B.got=Lt),W[1]==="D"&&(I.y--,O.moved&&O.moved(I))}else if($==="place"||$==="pave"){var wt=pe(I),At=$==="pave"?wt[1]-1:W[2]==="FU"?wt[1]+1:wt[1],jt=qt(O,wt[0],At,wt[2]);if(jt||At<0)throw new St(jt||"edge");var _e=O.get(wt[0],At,wt[2]);if($==="pave"?_e&&!O.liquid(_e):O.solid(_e))throw new St("taken");var Pt=O.canPlace?O.canPlace(wt[0],At,wt[2]):!0;if(Pt!==!0)throw new St(typeof Pt=="string"?Pt:"safe");z(W[1]),M(wt[0],At,wt[2],W[1])}else if($==="floor"){var Xt=O.get(I.x,I.y-1,I.z);if(O.solid(Xt)){var Pe=O.canDig?O.canDig(I.x,I.y-1,I.z,Xt):Xt==="bedrock"?"hard":!0;if(Pe!==!0)throw new St(typeof Pe=="string"?Pe:"hard");var fe=O.dropOf?O.dropOf(Xt):Xt;if(fe&&O.room&&!O.room(fe))throw new St("full");fe&&(O.give(fe),B.got=fe)}z(W[1]),M(I.x,I.y-1,I.z,W[1])}else if($==="mark")O.markers||(O.markers={}),O.markers[pt(I.x,I.y,I.z)]=1,B.mark=[I.x,I.y,I.z];else if($==="swap"){var we=pe(I),hn=n[I.d+1&3],Ht=[we[0]+hn[0],we[1],we[2]+hn[1]],yn=qt(O,we[0],we[1],we[2])||qt(O,Ht[0],Ht[1],Ht[2]);if(yn)throw new St(yn);for(var Ce=I.y,an=Kt(O,I.y);Ce<an&&!(qt(O,we[0],Ce,we[2])||qt(O,Ht[0],Ce,Ht[2]));Ce++){var ne=O.get(we[0],Ce,we[2]),Ke=O.get(Ht[0],Ce,Ht[2]);ne!==Ke&&(M(we[0],Ce,we[2],Ke),M(Ht[0],Ce,Ht[2],ne))}}return B}function Zt(I,W,O){var $={},B={},M=[[W.x,W.y,W.z]],z=pt(W.x,W.y,W.z),X=0;for($[z]=M[0];M.length&&X++<(O||4e3);){var q=M.shift(),G=pt(q[0],q[1],q[2]);B[G]=[];for(var It=0;It<4;It++){var lt=st(I,{x:q[0],y:q[1],z:q[2],d:It},It);if(!lt.err){var Lt=pt(lt.to[0],lt.to[1],lt.to[2]);B[G].push([It,Lt]),$[Lt]||($[Lt]=lt.to,M.push(lt.to))}}}return{pos:$,adj:B,start:z}}function yt(I,W,O){var $=Zt(I,W),B={},M=[$.start],z={};for(z[$.start]=1;M.length;){var X=M.shift();if(O(X,$.pos[X])){for(var q=[];B[X];)q.unshift(B[X][0]),X=B[X][1];return q}($.adj[X]||[]).forEach(function(G){z[G[1]]||(z[G[1]]=1,B[G[1]]=[G[0],X],M.push(G[1]))})}return null}var Wt=function(I){return typeof I=="number"?I:typeof I=="boolean"?I?1:0:typeof I=="string"&&/^\s*-?\d+(\.\d+)?\s*$/.test(I)?+I:0},se=function(I){return typeof I=="number"?I:typeof I=="string"&&/^\s*-?\d+(\.\d+)?\s*$/.test(I)?+I:null},Ae=function(I){return Array.isArray(I)?I.length>0:!!I};function Fe(I,W){if(Array.isArray(I)||Array.isArray(W))return Array.isArray(I)&&Array.isArray(W)&&I.length===W.length&&I.every(function(B,M){return Fe(B,W[M])});var O=se(I),$=se(W);return O!==null&&$!==null?Math.abs(O-$)<1e-9:typeof I=="boolean"||typeof W=="boolean"?I===W:String(I??"").trim().toLowerCase()===String(W??"").trim().toLowerCase()}function Se(I,W){return W&&typeof W=="object"&&!Array.isArray(W)&&Array.isArray(W.any)?W.any.some(function(O){return Se(I,O)}):Array.isArray(W)?Array.isArray(I)&&I.length===W.length&&W.every(function(O,$){return Se(I[$],O)}):Fe(I,W)?!0:typeof W=="string"&&R.test(W)&&typeof I=="string"?Fe(I,h[W]||"")||Fe(I,W.replace(/_/g," ")):!1}function Ee(I,W){return Array.isArray(I)?"["+I.map(function(O){return Ee(O,W)}).join(", ")+"]":typeof I=="boolean"?W==="en"?I?"yes":"no":I?"\u662F":"\u5426":typeof I=="number"?String(Math.round(I*100)/100):typeof I=="string"&&R.test(I)&&h[I]?W==="en"?I.replace(/_/g," "):h[I]:I==null?"":String(I)}function tt(I){var W=I>>>0||1;return function(){W=W+1831565813>>>0;var O=W;return O=Math.imul(O^O>>>15,O|1),O^=O+Math.imul(O^O>>>7,O|61),((O^O>>>14)>>>0)/4294967296}}var un={flag:10,water:-5,crystal:0,step:0,wall:-1},Ge=.5,H=.95,E=.2,ot=40;function ht(I){this.v=I}var Mt={brk:1};function Gt(I,W,O,$){$=$||{};var B={x:W.x,y:W.y,z:W.z,d:W.d&3},M=$.maxActions||300,z=$.maxThink||e,X=$.lang,q=$.ai||{},G={actions:0,think:0,looks:0,done:!1,err:null},It=$.trusted?I:rt(I),lt={},Lt={},wt=[],At={},jt={},_e=tt($.seed||1),Pt=null,Xt=null,Pe=0,fe=null;O.markers||(O.markers={}),(It||[]).forEach(function(_t){(_t[0]==="def"||_t[0]==="defr")&&(lt[_t[1]]=_t)});var we=function(){return{x:B.x,y:B.y,z:B.z,d:B.d}},hn=function(_t){var zt=typeof _t=="string"&&q.alias?q.alias[_t.trim().toLowerCase()]:null;return zt??_t};jt[pt(B.x,B.y,B.z)]=1;function Ht(){if(++G.think>z)throw new St("steps")}function yn(_t,zt){return _t&&Object.prototype.hasOwnProperty.call(_t,zt)?_t[zt]:Object.prototype.hasOwnProperty.call(Lt,zt)?Lt[zt]:0}function Ce(_t,zt,me){_t&&Object.prototype.hasOwnProperty.call(_t,zt)?_t[zt]=me:Lt[zt]=me}function*an(_t,zt){if(fe=zt||_t,++G.actions>M)throw new St("steps");var me=we(),ie=le(B,_t,O);jt[pt(B.x,B.y,B.z)]=1,yield{ok:!0,op:zt&&zt[0]==="best"?"best":_t[0],node:fe,bid:fe.bid||null,from:me,to:we(),changed:ie.changed,got:ie.got||null,mark:ie.mark||null,bag:O.bag?Object.assign({},O.bag):null,n:G.actions}}function ne(_t,zt){var me={ok:!0,op:_t,node:fe,bid:fe&&fe.bid||null,from:we(),to:we(),changed:[],got:null,n:G.actions};return Object.keys(zt||{}).forEach(function(ie){me[ie]=zt[ie]}),me}function*Ke(_t,zt){for(var me=0;me<(_t||[]).length;me++)Ht(),yield*Ze(_t[me],zt)}function*Nn(_t,zt){try{yield*Ke(_t,zt)}catch(me){if(me===Mt)return!0;throw me}return!1}function*Ze(_t,zt){var me=_t[0],ie,Be,ee,en;if(me==="floor"&&!(typeof _t[1]=="string"&&R.test(_t[1]))){if(ie=yield*de(_t[1],zt),ee=Ot(ie),fe=_t,!ee)throw new St("empty",Ee(ie,X));var An=["floor",ee];An.bid=_t.bid,yield*an(An,_t);return}if(y[me]){yield*an(_t);return}switch(me){case"rep":for(ee=typeof _t[1]=="number"?_t[1]:Math.max(0,Math.min(999,Math.floor(Wt(yield*de(_t[1],zt))))),Be=0;Be<ee&&(Ht(),!(yield*Nn(_t[2],zt)));Be++);return;case"if":ie=Ae(yield*de(_t[1],zt)),(ie?_t[2]:_t[3])&&(yield*Ke(ie?_t[2]:_t[3],zt));return;case"until":case"while":for(;Ht(),ie=Ae(yield*de(_t[1],zt)),!((me==="until"?ie:!ie)||(yield*Nn(_t[2],zt))););return;case"break":throw Mt;case"def":case"defr":return;case"call":fe=_t,yield*fn(_t,zt);return;case"ret":throw new ht(_t[1]==null?0:yield*de(_t[1],zt));case"set":Ce(zt,_t[1],yield*de(_t[2],zt));return;case"chg":ie=yield*de(_t[2],zt),Ce(zt,_t[1],Wt(yn(zt,_t[1]))+Wt(ie));return;case"say":ie=yield*de(_t[1],zt),fe=_t,wt.push(ie),yield ne("say",{value:ie,text:Ee(ie,X)});return;case"for":{for(var pn=Wt(yield*de(_t[2],zt)),Zn=Wt(yield*de(_t[3],zt)),Ci=Math.abs(Wt(yield*de(_t[4],zt)))||1,gi=pn;(pn<=Zn?gi<=Zn:gi>=Zn)&&(Ht(),Ce(zt,_t[1],gi),!(yield*Nn(_t[5],zt)));gi+=pn<=Zn?Ci:-Ci);return}case"each":if(en=yield*de(_t[2],zt),!Array.isArray(en))throw fe=_t,new St("list");for(en=en.slice(),Be=0;Be<en.length&&(Ht(),Ce(zt,_t[1],en[Be]),!(yield*Nn(_t[3],zt)));Be++);return;case"push":if(en=yield*de(_t[1],zt),ie=yield*de(_t[2],zt),!Array.isArray(en))throw fe=_t,new St("list");en.length<200&&en.push(ie);return;case"learn":fe=_t,yield ne("learn",{frames:Bi(_t[1])});return;case"best":{var Qe=Pt&&Pt[pt(B.x,B.y,B.z)];if(Qe){var Ne=Math.max.apply(null,Qe);Qe[B.d]!==Ne&&(B.d=Qe.indexOf(Ne))}yield*an(["fwd"],_t);return}case"flood":fe=_t,yield ne("flood",{rings:bi()});return;case"tell":yield*Fs(_t);return}}function*fn(_t,zt){var me=lt[_t[1]];if(!me)return 0;if(++Pe>40)throw new St("steps");for(var ie={},Be=0,ee=0;ee<me[2].length;ee++)ie[me[2][ee]]=_t[2]&&_t[2][ee]!=null?yield*de(_t[2][ee],zt):0;try{yield*Ke(me[3],ie),me[0]==="defr"&&me[4]!=null&&(Be=yield*de(me[4],ie))}catch(en){if(en instanceof ht)Be=en.v;else if(en!==Mt)throw en}finally{Pe--}return Be}function Cn(_t){if(!Array.isArray(_t))throw new St("list");return _t}function*de(_t,zt){if(!Array.isArray(_t))return _t??0;Ht();var me=_t[0],ie,Be,ee,en;switch(me){case"var":return yn(zt,_t[1]);case"+":case"-":case"*":case"/":if(ie=Wt(yield*de(_t[1],zt)),Be=Wt(yield*de(_t[2],zt)),me==="/"&&Be===0)throw fe=_t,new St("math");return me==="+"?ie+Be:me==="-"?ie-Be:me==="*"?ie*Be:ie/Be;case"cls":return _t[1];case"cmp":switch(ie=hn(yield*de(_t[2],zt)),Be=hn(yield*de(_t[3],zt)),_t[1]){case"=":return Fe(ie,Be);case"!=":return!Fe(ie,Be);case"<":return Wt(ie)<Wt(Be);case">":return Wt(ie)>Wt(Be);case"<=":return Wt(ie)<=Wt(Be);default:return Wt(ie)>=Wt(Be)}case"not":return!Ae(yield*de(_t[1],zt));case"and":return Ae(yield*de(_t[1],zt))&&Ae(yield*de(_t[2],zt));case"or":return Ae(yield*de(_t[1],zt))||Ae(yield*de(_t[2],zt));case"count":return O.has?O.has(_t[1]):0;case"pos":return B[_t[1]];case"rand":return ie=Math.round(Wt(yield*de(_t[1],zt))),Be=Math.round(Wt(yield*de(_t[2],zt))),ie>Be&&(ee=ie,ie=Be,Be=ee),ie+Math.floor(_e()*(Be-ie+1));case"callr":return yield*fn(_t,zt);case"list":for(ee=[],ie=1;ie<_t.length;ie++)ee.push(yield*de(_t[ie],zt));return ee;case"item":if(ee=Cn(yield*de(_t[1],zt)),ie=Math.floor(Wt(yield*de(_t[2],zt))),ie<1||ie>ee.length)throw fe=_t,new St("index",ie);return ee[ie-1];case"len":return Cn(yield*de(_t[1],zt)).length;case"find":for(ee=Cn(yield*de(_t[1],zt)),ie=yield*de(_t[2],zt),Be=0;Be<ee.length;Be++)if(Fe(ee[Be],ie))return Be+1;return 0;case"sort":return ee=Cn(yield*de(_t[1],zt)).slice(),ee.sort(function(An,pn){var Zn=se(An),Ci=se(pn);return Zn!==null&&Ci!==null?Zn-Ci:String(An).localeCompare(String(pn))}),_t[2]==="desc"&&ee.reverse(),ee;case"scan":return G.looks++,ee=pe(B),qt(O,ee[0],ee[1],ee[2])?"":O.get(ee[0],ee[1],ee[2])||"";case"height":return G.looks++,ee=pe(B),he(O,ee[0],ee[1],ee[2]);case"marked":return _t[1]==="H"?!!O.markers[pt(B.x,B.y,B.z)]:(ee=st(O,B,B.d),ee=ee.err?pe(B):ee.to,!!O.markers[pt(ee[0],ee[1],ee[2])]);case"clf":case"conf":return ee=pe(B),en=qt(O,ee[0],ee[1],ee[2])?null:O.get(ee[0],ee[1],ee[2]),!en||!O.solid(en)?me==="clf"?"":0:(ie=v(en,q.examples),me==="clf"?(At[pt(ee[0],ee[1],ee[2])]={id:en,g:ie.cls},ie.cls):ie.conf);case"dist":return Xt?_t[1]==="H"?Xt[pt(B.x,B.y,B.z)]!=null?Xt[pt(B.x,B.y,B.z)]:i:(ee=st(O,B,B.d),ee.err||Xt[pt(ee.to[0],ee.to[1],ee.to[2])]==null?i:Xt[pt(ee.to[0],ee.to[1],ee.to[2])]):i}return gt(_t,B,O)}function bi(){var _t=O.flag;if(Xt={},!_t)return[];var zt=Zt(O,B),me={};Object.keys(zt.adj).forEach(function(An){zt.adj[An].forEach(function(pn){(me[pn[1]]=me[pn[1]]||[]).push(An)})});var ie=pt(_t[0],_t[1],_t[2]);if(!zt.pos[ie])return[];var Be=[],ee=[ie];for(Xt[ie]=0;ee.length;){Be.push(ee.map(function(An){return zt.pos[An].concat([Xt[An]])}));var en=[];ee.forEach(function(An){(me[An]||[]).forEach(function(pn){Xt[pn]==null&&(Xt[pn]=Xt[An]+1,en.push(pn))})}),ee=en}return Be}function Bi(_t){var zt=Object.assign({},un,q.reward||{}),me=O.flag,ie={};Pt=Pt||{},(q.bonus||[]).forEach(function(oi){ie[pt(oi[0],oi[1],oi[2])]=1});for(var Be=function(oi){return Pt[oi]||(Pt[oi]=[0,0,0,0])},ee=[],en=Math.max(1,Math.round(_t/10)),An=1;An<=_t;An++){for(var pn={x:B.x,y:B.y,z:B.z,d:0},Zn=0;Zn<ot;Zn++){var Ci=pt(pn.x,pn.y,pn.z),gi=Be(Ci),Qe,Ne=Math.max.apply(null,gi);if(_e()<E)Qe=Math.floor(_e()*4);else{var Os=[0,1,2,3].filter(function(oi){return gi[oi]===Ne});Qe=Os[Math.floor(_e()*Os.length)]}var Vi=st(O,pn,Qe),sn=zt.step,je=!1,In=pn;if(Vi.err==="water")sn+=zt.water,je=!0;else if(Vi.err)sn+=zt.wall;else{In={x:Vi.to[0],y:Vi.to[1],z:Vi.to[2],d:Qe};var ri=pt(In.x,In.y,In.z);me&&In.x===me[0]&&In.y===me[1]&&In.z===me[2]?(sn+=zt.flag,je=!0):ie[ri]&&(sn+=zt.crystal)}var dl=Be(pt(In.x,In.y,In.z));if(gi[Qe]+=Ge*(sn+(je?0:H*Math.max.apply(null,dl))-gi[Qe]),pn=In,je)break}(An%en===0||An===_t)&&ee.push(Object.keys(Pt).map(function(oi){var Ss=oi.split(",").map(Number);return Ss.concat([Math.round(Math.max.apply(null,Pt[oi])*10)/10])}))}return ee}function*Fs(_t){var zt=q.guess||{},me=q.spots||[],ie=function(sn){return sn==="?"},Be=ie(_t[3])?zt.where||me[0]&&me[0].id:_t[3],ee=me.filter(function(sn){return sn.id===Be})[0];if(fe=_t,!ee||!(ee.cells||[]).length)throw new St("nopath");var en=ie(_t[1])?zt.act||"go":_t[1],An=ie(_t[4])?zt.n||1:_t[4],pn=null;ee.cells.forEach(function(sn){var je=O.get(sn[0],sn[1],sn[2]);!pn&&O.solid(je)&&(pn=je)});var Zn=ie(_t[2])?zt.what||pn:_t[2];function*Ci(sn){var je=sn-B.d+4&3;je===1?yield*an(["turn","R"],_t):je===3?yield*an(["turn","L"],_t):je===2&&(yield*an(["turn","R"],_t),yield*an(["turn","R"],_t))}function*gi(sn){if(fe=_t,!sn)throw new St("nopath");for(var je=0;je<sn.length;je++)yield*Ci(sn[je]),yield*an(["fwd"],_t)}function*Qe(sn){var je=function(In){for(var ri=0;ri<4;ri++)if(In[1]===sn[1]&&In[0]+n[ri][0]===sn[0]&&In[2]+n[ri][1]===sn[2])return ri;return-1};yield*gi(yt(O,B,function(In,ri){return je(ri)>=0})),yield*Ci(je([B.x,B.y,B.z]))}if(en==="go"){var Ne=ee.cells[0];yield*gi(yt(O,B,function(sn,je){return je[0]===Ne[0]&&je[1]===Ne[1]&&je[2]===Ne[2]}));return}for(var Os=0;Os<An;Os++){var Vi=ee.cells.filter(function(sn){var je=O.get(sn[0],sn[1],sn[2]);return en==="dig"?O.solid(je)&&(!Zn||f(O,je,Zn)):!O.solid(je)})[0];if(!Vi)return;yield*Qe(Vi),yield*an(en==="dig"?["dig","F"]:["place",Zn||"planks","F"],_t)}}var Ah=(function*(){try{yield*Ke(It,null)}catch(_t){if(_t===Mt||_t instanceof ht)return;throw _t}})();function Eh(){if(G.done)return null;try{var _t=Ah.next();return _t.done?(G.done=!0,null):_t.value}catch(me){if(!(me instanceof St))throw me;G.done=!0,G.err=me.code;var zt=fe;return{ok:!1,op:zt?zt[0]:null,node:zt||null,bid:zt&&zt.bid||null,from:we(),to:we(),changed:[],err:me.code,x:me.x!=null?me.x:null,msg:o(me.code,X,me.code==="empty"&&me.x?O.name?O.name(me.x):h[me.x]||me.x:me.x),n:G.actions}}}return{step:Eh,robot:B,state:G,says:wt,guesses:At,visited:jt,stop:function(){G.done||(G.done=!0,G.err="stop")}}}function Yt(I,W,O,$){for(var B=Gt(I,W,O,$),M=[],z;z=B.step();)M.push(z);var X=M[M.length-1],q=X&&!X.ok?X:null;return{trace:M,robot:B.robot,actions:B.state.actions,think:B.state.think,looks:B.state.looks,err:B.state.err,msg:q?q.msg:B.state.err?o(B.state.err,$&&$.lang):"",says:B.says,guesses:B.guesses,visited:B.visited}}function Et(I,W){var O=I.size||[5,4,5],$=O[0],B=O[1],M=O[2],z=W&&W.layers||I.layers||[],X=W&&W.bot||I.bot||{},q=Object.assign({},I.marks||{},W&&W.marks||{}),G=Object.assign({},a,I.palette||{}),It={},lt=function(Pt,Xt,Pe){return Pt+","+Xt+","+Pe};z.forEach(function(Pt,Xt){(Pt||[]).forEach(function(Pe,fe){String(Pe).split("").forEach(function(we,hn){var Ht=G[we];Ht&&(It[lt(hn,Xt,fe)]=Ht)})})});var Lt={};Object.keys(X.bag||{}).forEach(function(Pt){var Xt=Math.floor(+X.bag[Pt]||0);Xt>0&&(Lt[Pt]=Xt)});var wt=(q.crystals||[]).map(function(Pt){return{at:Pt,got:!1}}),At={size:O,cells:It,bag:Lt,marks:q,crystals:wt,flag:q.flag||null,start:Object.assign({},It),markers:{},get:function(Pt,Xt,Pe){return It[lt(Pt,Xt,Pe)]||null},set:function(Pt,Xt,Pe,fe){fe?It[lt(Pt,Xt,Pe)]=fe:delete It[lt(Pt,Xt,Pe)]},solid:c,liquid:p,inBounds:function(Pt,Xt,Pe){return Pt>=0&&Pe>=0&&Pt<$&&Pe<M&&Xt<B},canDig:function(Pt,Xt,Pe,fe){return fe==="bedrock"?"hard":!0},has:function(Pt){return Lt[Pt]||0},take:function(Pt){return Pt==="crystal"||!(Lt[Pt]>0)?!1:(--Lt[Pt]||delete Lt[Pt],!0)},give:function(Pt){return Lt[Pt]=(Lt[Pt]||0)+1,!0},moved:function(Pt){wt.forEach(function(Xt){!Xt.got&&Xt.at[0]===Pt.x&&Xt.at[1]===Pt.y&&Xt.at[2]===Pt.z&&(Xt.got=!0,Lt.crystal=(Lt.crystal||0)+1)})},name:function(Pt){return h[Pt]||Pt},count:function(Pt){var Xt=0;return Object.keys(It).forEach(function(Pe){It[Pe]===Pt&&Xt++}),Xt}},jt=X.at||[0,1,0],_e={x:jt[0]|0,y:jt[1]|0,z:jt[2]|0,d:typeof X.dir=="string"?Math.max(0,t.indexOf(X.dir)):X.dir&3};return At.moved(_e),{W:At,robot:_e}}function Ct(I,W,O,$,B){B=B||{};var M=[],z=[],X=[],q=null,G=function(){return q||(q={},it($).forEach(function(At){q[At]=1})),q},It=function(At){return O.x===At[0]&&O.y===At[1]&&O.z===At[2]},lt=B.visited||{},Lt=B.says||[],wt=function(At,jt){return(At.cells||[]).map(function(_e){for(var Pt=At.y==null?1:At.y,Xt=0;Pt+Xt<W.size[1]&&c(jt[_e[0]+","+(Pt+Xt)+","+_e[1]]);)Xt++;return Xt})};return(I.check||[]).forEach(function(At){var jt=At.t;if(jt==="reach"){var _e=W.flag;(!_e||!It(_e))&&M.push("reach")}else if(jt==="crystals")W.crystals.forEach(function(ne){ne.got||(M.push("crystals"),z.push(ne.at))});else if(jt==="dug"){var Pt=0;Object.keys(W.start).forEach(function(ne){W.start[ne]===At.block&&Pt++}),Pt-W.count(At.block)<(At.n|0)&&M.push("dug")}else if(jt==="build")(W.marks.ghost||[]).forEach(function(ne){var Ke=W.get(ne[0],ne[1],ne[2]);(ne[3]==="*"?!W.solid(Ke):Ke!==ne[3])&&(M.push("build"),z.push(ne.slice(0,3)))});else if(jt==="floor")(At.cells||[]).forEach(function(ne){W.get(ne[0],0,ne[1])!==ne[2]&&(M.push("floor"),z.push([ne[0],0,ne[1]]))});else if(jt==="keep")(At.cells||[]).forEach(function(ne){W.get(ne[0],ne[1],ne[2])!==(W.start[ne[0]+","+ne[1]+","+ne[2]]||null)&&(M.push("keep"),z.push(ne))}),At.block&&Object.keys(W.start).forEach(function(ne){W.start[ne]===At.block&&W.cells[ne]!==At.block&&(M.push("keep"),z.push(ne.split(",").map(Number)))});else if(jt==="noUse")(At.blocks||[]).forEach(function(ne){G()[ne]&&(M.push("noUse"),X.push(ne))});else if(jt==="must")(At.blocks||[]).forEach(function(ne){G()[ne]||ne==="controls_repeat"&&G().controls_repeat_ext||(M.push("must"),X.push(ne))});else if(jt==="say"){var Xt=W.marks.answer;(Xt===void 0||!Lt.length||!(At.seq?Se(Lt,Xt):Se(Lt[Lt.length-1],Xt)))&&M.push("say")}else if(jt==="marks"){var Pe=At.cells?At.cells.map(function(ne){return ne.join(",")}):Object.keys(lt).filter(function(ne){return ne!==pt(O.x,O.y,O.z)});Pe.forEach(function(ne){W.markers[ne]||(M.push("marks"),z.push(ne.split(",").map(Number)))})}else if(jt==="sorted"){var fe=wt(At,W.cells),we=wt(At,W.start),hn=fe.every(function(ne,Ke){return!Ke||(At.dir==="desc"?fe[Ke-1]>=ne:fe[Ke-1]<=ne)}),Ht=function(ne,Ke){return ne-Ke};(!hn||At.same!==!1&&fe.slice().sort(Ht).join()!==we.slice().sort(Ht).join())&&M.push("sorted")}else if(jt==="classify"){var yn=B.ai&&B.ai.truth||I.ai&&I.ai.truth||{},Ce=0;Object.keys(B.guesses||{}).forEach(function(ne){var Ke=B.guesses[ne];yn[Ke.id]!=null&&yn[Ke.id]===Ke.g&&Ce++}),Ce<(At.n|0)&&M.push("classify")}else if(jt==="at")(!(At.cells||[]).some(It)||At.dir&&t[O.d]!==At.dir)&&(M.push("at"),z=z.concat(At.cells||[]));else if(jt==="visit")(At.cells||[]).forEach(function(ne){lt[ne.join(",")]||(M.push("visit"),z.push(ne))});else if(jt==="bag")(W.has(At.id)|0)!==(At.n|0)&&M.push("bag");else if(jt==="secret"){var an=JSON.stringify($||[]);(At.words||[]).some(function(ne){return ne&&an.indexOf(ne)>=0})&&M.push("secret")}else M.push("unknown:"+jt)}),{win:!M.length,miss:M.filter(function(At,jt){return M.indexOf(At)===jt}),cells:z.slice(0,40),need:X.filter(function(At,jt){return X.indexOf(At)===jt})}}var Qt={reach:"\u5C0F\u65B9\u9084\u6C92\u8D70\u5230\u65D7\u5B50",crystals:"\u9084\u6709\u6C34\u6676\u6C92\u64BF\u5230",dug:"\u8981\u6316\u7684\u65B9\u584A\u9084\u6C92\u6316\u5B8C",build:"\u534A\u900F\u660E\u7684\u5730\u65B9\u9084\u6C92\u84CB\u597D",floor:"\u5730\u677F\u7684\u984F\u8272\u9084\u4E0D\u5C0D",keep:"\u6709\u4E0D\u80FD\u52D5\u7684\u65B9\u584A\u88AB\u52D5\u5230\u4E86",noUse:"\u9019\u4E00\u95DC\u4E0D\u80FD\u7528\u67D0\u4E9B\u7A4D\u6728",must:"\u9019\u4E00\u95DC\u4E00\u5B9A\u8981\u7528\u5230\u6307\u5B9A\u7684\u7A4D\u6728",blocks:"\u9084\u6C92\u6709\u653E\u4EFB\u4F55\u7A4D\u6728\u5594",say:"\u5C0F\u65B9\u8AAA\u7684\u7B54\u6848\u4E0D\u5C0D",marks:"\u6709\u8D70\u904E\u7684\u683C\u5B50\u6C92\u505A\u8A18\u865F",sorted:"\u67F1\u5B50\u9084\u6C92\u6392\u597D",classify:"\u5C0F\u65B9\u5206\u985E\u5206\u932F\u592A\u591A\u4E86",at:"\u5C0F\u65B9\u6C92\u6709\u505C\u5728\u5C0D\u7684\u5730\u65B9",visit:"\u6709\u8981\u53BB\u7684\u5730\u65B9\u9084\u6C92\u53BB",bag:"\u80CC\u5305\u88E1\u5269\u7684\u6578\u91CF\u4E0D\u5C0D",secret:"\u7A0B\u5F0F\u88E1\u9084\u6709\u627E\u5F97\u5230\u672C\u4EBA\u7684\u5B57"},ue={reach:"I'm not at the flag yet",crystals:"Some crystals are left",dug:"Not everything is dug yet",build:"The see-through spots are not built yet",floor:"The floor colors are not right yet",keep:"Something that must stay was changed",noUse:"Some blocks can't be used here",must:"You must use the required block",blocks:"Add some blocks first",say:"The answer I said is wrong",marks:"Some cells I walked on have no marker",sorted:"The columns are not sorted yet",classify:"Too many wrong guesses",at:"I didn't stop at the right spot",visit:"I haven't been everywhere I need to go",bag:"The number left in my bag is wrong",secret:"The program still has personal words"};function $t(I,W,O,$){var B=I.stars||{},M=B.by==="actions"?O:B.by==="looks"?$:ft(W),z=B.s3==null?M:B.s3,X=B.s2==null?z+2:B.s2;return M<=z?3:M<=X?2:1}function te(I,W){var O=I.ai||{};return{examples:W.examples||O.examples||[],reward:Object.assign({},O.reward||{},W.reward||{}),bonus:O.bonus||[],spots:O.spots||[],guess:O.guess||{},truth:O.truth||{},alias:xe(I)}}function xe(I){var W=I.ai||{},O=null;return(W.classes||[]).forEach(function($,B){O=O||{},O[String($).toLowerCase()]=$;var M=(W.classesEn||[])[B];M&&(O[String(M).trim().toLowerCase()]=$)}),O}function Me(I){var W=I.toolbox||["bot_start"];if(W.length<=14)return W.slice();var O=["bot_start","bot_forward","bot_turn_left","bot_turn_right","math_number","text","variables_get"].concat(I.intro||[],it(I.solution||[]),it(I.start||[]));return(I.mistakes||[]).forEach(function($){O=O.concat(it($.prog||$.ast||[]))}),W.filter(function($){return jn($)>=(I.n|0)-5||O.some(function(B){return B===$||xt([$],B)})})}function Oe(I){var W=I.ai||{},O=W.solve||{};return{examples:O.examples||W.examples,reward:Object.assign({},W.reward||{},O.reward||{})}}function et(I,W,O){O=O||{},W=O.trusted?W:rt(W);var $=te(I,O),B=ft(W),M=[null].concat(I.variants||[]).map(function(lt,Lt){var wt=Et(I,lt),At=Yt(W,wt.robot,wt.W,{maxActions:I.maxActions||300,lang:O.lang,trusted:!0,ai:$,seed:(I.n|0)*7919+Lt*101+1}),jt=At.err?{win:!1,miss:[]}:Ct(I,wt.W,At.robot,W,{says:At.says,guesses:At.guesses,visited:At.visited,ai:$}),_e=At.err?At.msg:jt.miss.length?(O.lang==="en"?ue:Qt)[jt.miss[0]]||jt.miss[0]:"";return{i:Lt,start:wt.robot,trace:At.trace,robot:At.robot,W:wt.W,err:At.err,msg:_e,miss:jt.miss,cells:jt.cells,need:jt.need,win:!At.err&&jt.win,actions:At.actions,looks:At.looks,says:At.says}}),z=B>0&&M.every(function(lt){return lt.win}),X=function(lt){return Math.max.apply(null,M.map(function(Lt){return Lt[lt]}))},q=X("actions"),G=X("looks"),It=M.filter(function(lt){return!lt.win})[0];return{win:z,stars:z?$t(I,W,q,G):0,blocks:B,actions:q,looks:G,maps:M,used:it(W),reason:B?It?It.msg:"":(O.lang==="en"?ue:Qt).blocks,failMap:It?It.i:-1}}var Jt={F:"forward",U:"up",D:"down",L:"left",R:"right",H:"here"},bt={"=":"===","!=":"!==","<":"<",">":">","<=":"<=",">=":">="};function Ut(I){if(!Array.isArray(I))return typeof I=="string"?JSON.stringify(I):String(I??0);var W=function($){return"'"+$+"'"},O=function($){return Ut(I[$])};switch(I[0]){case"var":return I[1];case"+":case"-":case"*":case"/":return"("+O(1)+" "+I[0]+" "+O(2)+")";case"cmp":return"("+O(2)+" "+bt[I[1]]+" "+O(3)+")";case"not":return"!"+O(1);case"and":return"("+O(1)+" && "+O(2)+")";case"or":return"("+O(1)+" || "+O(2)+")";case"front":return"bot.frontIs("+W(I[1])+")";case"below":return"bot.belowIs("+W(I[1])+")";case"blocked":return"bot.blocked()";case"cango":return"bot.canGo("+W(Jt[I[1]])+")";case"goal":return"bot.atFlag()";case"has":return"bot.bagHas("+W(I[1])+")";case"count":return"bot.bagCount("+W(I[1])+")";case"pos":return"bot.position("+W(I[1])+")";case"rand":return"random("+O(1)+", "+O(2)+")";case"callr":return I[1]+"("+(I[2]||[]).map(Ut).join(", ")+")";case"list":return"["+I.slice(1).map(Ut).join(", ")+"]";case"item":return O(1)+"["+O(2)+" - 1]";case"len":return O(1)+".length";case"find":return"("+O(1)+".indexOf("+O(2)+") + 1)";case"sort":return"sorted("+O(1)+", '"+I[2]+"')";case"scan":return"bot.scan()";case"height":return"bot.height()";case"marked":return"bot.marked("+W(Jt[I[1]])+")";case"clf":return"ai.classify()";case"cls":return JSON.stringify(I[1]);case"conf":return"ai.confidence()";case"dist":return"ai.dist("+W(Jt[I[1]])+")"}return"?"}function re(I){var W=[],O="ijkmn",$=function(q){return"'"+q+"'"};function B(q,G,It){W.push({t:new Array(It+1).join("  ")+q,bid:G&&G.bid||null,depth:It})}function M(q,G,It){(q||[]).forEach(function(lt){var Lt=lt[0],wt;switch(Lt){case"fwd":B("bot.forward();",lt,G);break;case"turn":B(lt[1]==="L"?"bot.turnLeft();":"bot.turnRight();",lt,G);break;case"dig":B("bot.dig("+$(Jt[lt[1]])+");",lt,G);break;case"place":B("bot.place("+$(lt[1])+(lt[2]==="FU"?", 'forwardUp'":"")+");",lt,G);break;case"pave":B("bot.pave("+$(lt[1])+");",lt,G);break;case"floor":B("bot.setFloor("+(typeof lt[1]=="string"&&R.test(lt[1])?$(lt[1]):Ut(lt[1]))+");",lt,G);break;case"mark":B("bot.mark();",lt,G);break;case"swap":B("bot.swap();",lt,G);break;case"break":B("break;",lt,G);break;case"rep":wt=O[It%O.length],B("for (let "+wt+" = 0; "+wt+" < "+Ut(lt[1])+"; "+wt+"++) {",lt,G),M(lt[2],G+1,It+1),B("}",null,G);break;case"if":B("if ("+Ut(lt[1])+") {",lt,G),M(lt[2],G+1,It),lt[3]&&lt[3].length&&(B("} else {",null,G),M(lt[3],G+1,It)),B("}",null,G);break;case"until":B("while (!"+Ut(lt[1])+") {",lt,G),M(lt[2],G+1,It),B("}",null,G);break;case"while":B("while ("+Ut(lt[1])+") {",lt,G),M(lt[2],G+1,It),B("}",null,G);break;case"def":case"defr":B("function "+lt[1]+"("+lt[2].join(", ")+") {",lt,G),M(lt[3],G+1,0),Lt==="defr"&&lt[4]!=null&&B("return "+Ut(lt[4])+";",null,G+1),B("}",null,G);break;case"call":B(lt[1]+"("+(lt[2]||[]).map(Ut).join(", ")+");",lt,G);break;case"ret":B(lt[1]==null?"return;":"return "+Ut(lt[1])+";",lt,G);break;case"set":B(lt[1]+" = "+Ut(lt[2])+";",lt,G);break;case"chg":B(lt[1]+" += "+Ut(lt[2])+";",lt,G);break;case"say":B("bot.say("+Ut(lt[1])+");",lt,G);break;case"for":B("for (let "+lt[1]+" = "+Ut(lt[2])+"; "+lt[1]+" <= "+Ut(lt[3])+"; "+lt[1]+" += "+Ut(lt[4])+") {",lt,G),M(lt[5],G+1,It),B("}",null,G);break;case"each":B("for (const "+lt[1]+" of "+Ut(lt[2])+") {",lt,G),M(lt[3],G+1,It),B("}",null,G);break;case"push":B(Ut(lt[1])+".push("+Ut(lt[2])+");",lt,G);break;case"learn":B("ai.practise("+lt[1]+");",lt,G);break;case"best":B("ai.bestMove();",lt,G);break;case"flood":B("ai.flood();",lt,G);break;case"tell":B("ai.tell("+[lt[1],lt[2],lt[3]].map(function(At){return At==="?"?"???":$(At)}).join(", ")+", "+(lt[4]==="?"?"???":lt[4])+");",lt,G);break}})}var z=(I||[]).filter(function(q){return q[0]==="def"||q[0]==="defr"}),X=(I||[]).filter(function(q){return q[0]!=="def"&&q[0]!=="defr"});return M(z,0,0),z.length&&X.length&&W.push({t:"",bid:null,depth:0}),M(X,0,0),W}var kt="kids_lab",ve="kids_lab_ws",oe="kids_bot_lib",ze="kids_bot_lang",We=30,kn=20,On=16384,dr=12;function Yn(I){return I&&typeof I=="object"&&!Array.isArray(I)?I:{}}function Ri(I){I=Yn(I);var W={},O={},$={};return Object.keys(Yn(I.s)).forEach(function(B){var M=Math.floor(+I.s[B]||0);/^\d{1,3}$/.test(B)&&+B>=1&&+B<=100&&M>0&&(W[+B]=Math.min(3,M))}),Object.keys(Yn(I.best)).forEach(function(B){var M=I.best[B];W[B]&&Array.isArray(M)&&(O[B]=[Math.max(0,M[0]|0),Math.max(0,M[1]|0)])}),Object.keys(Yn(I.t)).forEach(function(B){W[B]&&+I.t[B]>0&&($[B]=+I.t[B])}),{v:1,s:W,best:O,t:$}}function Us(I,W,O,$,B,M){I=Ri(I);var z=String(W),X=I.s[z]||0,q=!I.t[z];if(O>0){I.s[z]=Math.max(X,Math.min(3,O|0));var G=I.best[z];I.best[z]=G?[Math.min(G[0],$|0),Math.min(G[1],B|0)]:[$|0,B|0],q&&(I.t[z]=+M||Date.now())}return{data:I,before:X,after:I.s[z]||0,first:O>0&&q,better:(I.s[z]||0)>X}}function kr(I,W){return Ri(I).s[W]||0}function Nr(I,W){return W<=1||kr(I,W-1)>=1}var pi={1:{blocks:["bot_forward"]},2:{blocks:["bot_turn_right"]},3:{blocks:["bot_turn_left"]},4:{caps:{pick:!0}},5:{blocks:["bot_dig"]},6:{caps:{mine:!0}},7:{blocks:["bot_place"]},8:{blocks:["bot_pave"]},9:{caps:{libGame:!0}},10:{caps:{bag:18,steps:300,name:!0}},11:{blocks:["controls_repeat"]},17:{caps:{digUD:!0}},20:{caps:{speed:2,steps:600}},21:{blocks:["bot_floor"]},26:{caps:{placeUp:!0}},30:{caps:{bag:27,steps:1e3}},31:{blocks:["controls_if","bot_front_is"]},32:{blocks:["bot_blocked"]},34:{blocks:["bot_below_is"]},36:{blocks:["bot_can_go"]},38:{blocks:["logic_negate"]},39:{blocks:["logic_operation"]},40:{caps:{speed:4}},41:{blocks:["controls_whileUntil","bot_at_goal"]},46:{blocks:["bot_bag_has"]},48:{blocks:["controls_flow_statements"]},49:{caps:{stepBtn:!0}},50:{caps:{steps:2e3}},51:{blocks:["procedures_defnoreturn","procedures_callnoreturn"]},54:{blocks:["controls_repeat_ext","variables_get"]},58:{blocks:["procedures_defreturn","procedures_ifreturn","procedures_callreturn"]},60:{caps:{lib:30}},61:{blocks:["math_number","variables_set","bot_say","math_change"]},63:{blocks:["logic_compare"]},64:{blocks:["math_arithmetic"]},65:{blocks:["bot_bag_count"]},66:{blocks:["controls_for"]},67:{blocks:["bot_pos"]},68:{blocks:["math_random_int"]},69:{blocks:["text"]},70:{blocks:["bot_floor_ext"],caps:{sayBubble:!0}},71:{blocks:["lists_create_with","lists_getIndex"]},72:{blocks:["lists_length"]},73:{blocks:["controls_forEach"]},74:{blocks:["lists_setIndex","bot_scan"]},77:{blocks:["lists_indexOf"]},78:{blocks:["bot_height"]},79:{blocks:["lists_sort"]},83:{blocks:["bot_mark","bot_marked"]},95:{blocks:["ai_flood","ai_dist"]},100:{caps:{steps:5e3,hat:!0}}},mi={bot_swap:87,ai_tell:92,ai_classify:93,ai_class:93,ai_confidence:94,ai_practice:97,ai_best_move:97};function rs(I){var W=Ri(I).s,O=[],$={steps:100,bag:9,speed:1,lib:kn,name:!1,pick:!1,mine:!1,libGame:!1,digUD:!1,placeUp:!1};return Object.keys(pi).map(Number).sort(function(B,M){return B-M}).forEach(function(B){if(W[B]>=1){var M=pi[B];(M.blocks||[]).forEach(function(z){O.indexOf(z)<0&&O.push(z)}),Object.keys(M.caps||{}).forEach(function(z){$[z]=M.caps[z]})}}),{blocks:O,caps:$}}function jn(I){var W=mi[I]||0;return Object.keys(pi).forEach(function(O){!W&&(pi[O].blocks||[]).indexOf(I)>=0&&(W=+O)}),W}var Oi=[1,2,3,4,5,6,7,8,9,10];function Rt(I){var W=Ri(I).s;return Oi.every(function(O){return W[O]>=1})}function Tt(I){try{return unescape(encodeURIComponent(JSON.stringify(I))).length}catch{return 1/0}}function Ms(I,W){I=Yn(I);var O=Array.isArray(I.progs)?I.progs:[],$=[];return O.forEach(function(B){!B||typeof B.id!="string"||typeof B.name!="string"||!B.ws||typeof B.ws!="object"||Tt(B)>On||$.push({id:B.id.slice(0,40),name:B.name.slice(0,dr),ws:B.ws,blocks:Math.max(0,B.blocks|0),used:Array.isArray(B.used)?B.used.filter(function(M){return typeof M=="string"}).slice(0,60):[],from:typeof B.from=="string"&&/^(lab:\d{1,3}|game)$/.test(B.from)?B.from:"lab",t:+B.t||0})}),{v:1,progs:$.slice(0,W||kn)}}function Ie(I,W,O,$){var B=Ms(I,1e3),M=String(W.name||"").trim().slice(0,dr)||"\u6211\u7684\u7A0B\u5F0F",z={id:"p"+(+$||Date.now()).toString(36)+Math.floor(Math.random()*1296).toString(36),name:M,ws:W.ws,blocks:W.blocks|0,used:W.used||[],from:W.from||"lab",t:+$||Date.now()};if(Tt(z)>On)return{lib:B,err:"big"};var X=-1;if(B.progs.forEach(function(q,G){q.name===M&&(X=G)}),X>=0)z.id=B.progs[X].id,B.progs.splice(X,1);else if(B.progs.length>=(O||kn))return{lib:B,err:"full"};return B.progs.unshift(z),{lib:B,err:null}}function zi(I,W,O){I=Yn(I);var $={},B=Object.keys(I).filter(function(M){return/^\d{1,3}$/.test(M)&&String(M)!==String(W)});return B.slice(-(We-1)).forEach(function(M){$[M]=I[M]}),O&&($[W]=O),$}return{DIRS:n,ORD:t,ERR:s,ERR_ZH:r,errMsg:o,PALETTE:a,NAMES:h,BID:N,MAX_THINK:e,MISS_ZH:Qt,MISS_EN:ue,FEAT:d,REWARD:un,NO_DIST:i,KEY:kt,WS_KEY:ve,LIB_KEY:oe,LANG_KEY:ze,LIB_MAX:kn,LIB_BYTES:On,NAME_MAX:dr,UNLOCK:pi,LAB_ONLY:mi,ROBOT_UNLOCK:Oi,toId:Ot,COLOR:Dt,clean:rt,cleanExpr:F,walk:K,countBlocks:ft,used:it,bidOf:nt,allowedIn:xt,isKind:f,front:pe,tryMove:st,sense:gt,act:le,Stop:St,vm:Gt,run:Yt,explore:Zt,pathTo:yt,classify:v,same:Fe,sameAnswer:Se,show:Ee,columnH:he,toJS:re,jsVal:Ut,levelWorld:Et,judge:Ct,starsOf:$t,playLevel:et,solveOpt:Oe,aiOf:te,toolboxFor:Me,classAlias:xe,normLab:Ri,record:Us,stars:kr,isOpen:Nr,unlocks:rs,unlockAt:jn,robotUnlocked:Rt,libNorm:Ms,libSave:Ie,wsPut:zi,bytes:Tt}})});var $0=0,Mf=1,Y0=2;var Ca=1,j0=2,_o=3,nr=0,hi=1,ki=2,ms=0,vo=1,Sf=2,wf=3,Af=4,Z0=5;var br=100,J0=101,K0=102,Q0=103,tg=104,eg=200,ng=201,ig=202,sg=203,Ef=204,Tf=205,rg=206,og=207,ag=208,lg=209,cg=210,ug=211,hg=212,fg=213,dg=214,ec=0,nc=1,ic=2,ho=3,sc=4,rc=5,oc=6,ac=7,Rf=0,pg=1,mg=2,Yi=0,Cf=1,If=2,Pf=3,Lf=4,Df=5,kf=6,Nf=7;var Uf=300,ir=301,Mr=302,Fc=303,Oc=304,Ia=306,lc=1e3,us=1001,cc=1002,Wn=1003,gg=1004;var Pa=1005;var Fn=1006,zc=1007;var sr=1008;var Ei=1009,Ff=1010,Of=1011,bo=1012,Bc=1013,ji=1014,Zi=1015,Ji=1016,Vc=1017,Hc=1018,Mo=1020,zf=35902,Bf=35899,Vf=1021,Hf=1022,Ni=1023,hs=1026,rr=1027,Gf=1028,Gc=1029,or=1030,Wc=1031;var Xc=1033,La=33776,Da=33777,ka=33778,Na=33779,qc=35840,$c=35841,Yc=35842,jc=35843,Zc=36196,Jc=37492,Kc=37496,Qc=37488,tu=37489,Ua=37490,eu=37491,nu=37808,iu=37809,su=37810,ru=37811,ou=37812,au=37813,lu=37814,cu=37815,uu=37816,hu=37817,fu=37818,du=37819,pu=37820,mu=37821,gu=36492,yu=36494,xu=36495,_u=36283,vu=36284,Fa=36285,bu=36286;var aa=2300,uc=2301,Kl=2302,mf=2303,gf=2400,yf=2401,xf=2402;var yg=3200;var Wf=0,xg=1,Is="",Mn="srgb",la="srgb-linear",ca="linear",cn="srgb";var Ql=7680;var _g=519,vg=512,bg=513,Mg=514,Mu=515,Sg=516,wg=517,Su=518,Ag=519,Xf=35044;var qf="300 es",qi=2e3,ua=2001;function Pv(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Lv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Eg(){let n=ha("canvas");return n.style.display="block",n}var v0={},fo=null;function fa(...n){let t="THREE."+n.shift();fo?fo("log",t,...n):console.log(t,...n)}function Tg(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=Tg(n);let t="THREE."+n.shift();if(fo)fo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ue(...n){n=Tg(n);let t="THREE."+n.shift();if(fo)fo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function vr(...n){let t=n.join(" ");t in v0||(v0[t]=!0,Le(...n))}function Rg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Cg={[ec]:nc,[ic]:oc,[sc]:ac,[ho]:rc,[nc]:ec,[oc]:ic,[ac]:sc,[rc]:ho},fs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tc=Math.PI/180,hc=180/Math.PI;function qs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]+"-"+Jn[t&255]+Jn[t>>8&255]+"-"+Jn[t>>16&15|64]+Jn[t>>24&255]+"-"+Jn[e&63|128]+Jn[e>>8&255]+"-"+Jn[e>>16&255]+Jn[e>>24&255]+Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]).toLowerCase()}function tn(n,t,e){return Math.max(t,Math.min(e,n))}function Dv(n,t){return(n%t+t)%t}function Wh(n,t,e){return(1-e)*n+e*t}function ls(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function dn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Jf=class Jf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=tn(this.x,t.x,e.x),this.y=tn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=tn(this.x,t,e),this.y=tn(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tn(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jf.prototype.isVector2=!0;var Xe=Jf,ds=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let h=i[s+0],c=i[s+1],p=i[s+2],f=i[s+3],d=r[o+0],m=r[o+1],_=r[o+2],g=r[o+3];if(f!==g||h!==d||c!==m||p!==_){let v=h*d+c*m+p*_+f*g;v<0&&(d=-d,m=-m,_=-_,g=-g,v=-v);let y=1-a;if(v<.9995){let S=Math.acos(v),N=Math.sin(S);y=Math.sin(y*S)/N,a=Math.sin(a*S)/N,h=h*y+d*a,c=c*y+m*a,p=p*y+_*a,f=f*y+g*a}else{h=h*y+d*a,c=c*y+m*a,p=p*y+_*a,f=f*y+g*a;let S=1/Math.sqrt(h*h+c*c+p*p+f*f);h*=S,c*=S,p*=S,f*=S}}t[e]=h,t[e+1]=c,t[e+2]=p,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],h=i[s+1],c=i[s+2],p=i[s+3],f=r[o],d=r[o+1],m=r[o+2],_=r[o+3];return t[e]=a*_+p*f+h*m-c*d,t[e+1]=h*_+p*d+c*f-a*m,t[e+2]=c*_+p*m+a*d-h*f,t[e+3]=p*_-a*f-h*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,c=a(i/2),p=a(s/2),f=a(r/2),d=h(i/2),m=h(s/2),_=h(r/2);switch(o){case"XYZ":this._x=d*p*f+c*m*_,this._y=c*m*f-d*p*_,this._z=c*p*_+d*m*f,this._w=c*p*f-d*m*_;break;case"YXZ":this._x=d*p*f+c*m*_,this._y=c*m*f-d*p*_,this._z=c*p*_-d*m*f,this._w=c*p*f+d*m*_;break;case"ZXY":this._x=d*p*f-c*m*_,this._y=c*m*f+d*p*_,this._z=c*p*_+d*m*f,this._w=c*p*f-d*m*_;break;case"ZYX":this._x=d*p*f-c*m*_,this._y=c*m*f+d*p*_,this._z=c*p*_-d*m*f,this._w=c*p*f+d*m*_;break;case"YZX":this._x=d*p*f+c*m*_,this._y=c*m*f+d*p*_,this._z=c*p*_-d*m*f,this._w=c*p*f-d*m*_;break;case"XZY":this._x=d*p*f-c*m*_,this._y=c*m*f-d*p*_,this._z=c*p*_+d*m*f,this._w=c*p*f+d*m*_;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],h=e[9],c=e[2],p=e[6],f=e[10],d=i+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(p-h)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>f){let m=2*Math.sqrt(1+i-a-f);this._w=(p-h)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-i-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(h+p)/m}else{let m=2*Math.sqrt(1+f-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(h+p)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(tn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,h=e._y,c=e._z,p=e._w;return this._x=i*p+o*a+s*c-r*h,this._y=s*p+o*h+r*a-i*c,this._z=r*p+o*c+i*h-s*a,this._w=o*p-i*a-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let h=1-e;if(a<.9995){let c=Math.acos(a),p=Math.sin(c);h=Math.sin(h*c)/p,e=Math.sin(e*c)/p,this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this._onChangeCallback()}else this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kf=class Kf{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(b0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(b0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,h=t.w,c=2*(o*s-a*i),p=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+h*c+o*f-a*p,this.y=i+h*p+a*c-r*f,this.z=s+h*f+r*p-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=tn(this.x,t.x,e.x),this.y=tn(this.y,t.y,e.y),this.z=tn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=tn(this.x,t,e),this.y=tn(this.y,t,e),this.z=tn(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tn(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=s*h-r*a,this.y=r*o-i*h,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kf.prototype.isVector3=!0;var ct=Kf,Xh=new ct,b0=new ds,Qf=class Qf{constructor(t,e,i,s,r,o,a,h,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,h,c)}set(t,e,i,s,r,o,a,h,c){let p=this.elements;return p[0]=t,p[1]=s,p[2]=a,p[3]=e,p[4]=r,p[5]=h,p[6]=i,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],h=i[6],c=i[1],p=i[4],f=i[7],d=i[2],m=i[5],_=i[8],g=s[0],v=s[3],y=s[6],S=s[1],N=s[4],R=s[7],L=s[2],k=s[5],D=s[8];return r[0]=o*g+a*S+h*L,r[3]=o*v+a*N+h*k,r[6]=o*y+a*R+h*D,r[1]=c*g+p*S+f*L,r[4]=c*v+p*N+f*k,r[7]=c*y+p*R+f*D,r[2]=d*g+m*S+_*L,r[5]=d*v+m*N+_*k,r[8]=d*y+m*R+_*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],p=t[8];return e*o*p-e*a*c-i*r*p+i*a*h+s*r*c-s*o*h}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],p=t[8],f=p*o-a*c,d=a*h-p*r,m=c*r-o*h,_=e*f+i*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=f*g,t[1]=(s*c-p*i)*g,t[2]=(a*i-s*o)*g,t[3]=d*g,t[4]=(p*e-s*h)*g,t[5]=(s*r-a*e)*g,t[6]=m*g,t[7]=(i*h-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let h=Math.cos(r),c=Math.sin(r);return this.set(i*h,i*c,-i*(h*o+c*a)+o+t,-s*c,s*h,-s*(-c*o+h*a)+a+e,0,0,1),this}scale(t,e){return vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qh.makeScale(t,e)),this}rotate(t){return vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qh.makeRotation(-t)),this}translate(t,e){return vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qf.prototype.isMatrix3=!0;var Ve=Qf,qh=new Ve,M0=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),S0=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kv(){let n={enabled:!0,workingColorSpace:la,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===cn&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===cn&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[la]:{primaries:t,whitePoint:i,transfer:ca,toXYZ:M0,fromXYZ:S0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:i,transfer:cn,toXYZ:M0,fromXYZ:S0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}var Je=kv();function Cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $r,fc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{$r===void 0&&($r=ha("canvas")),$r.width=t.width,$r.height=t.height;let s=$r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=$r}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ha("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cs(e[i]/255)*255):e[i]=Cs(e[i]);return{data:e,width:t.width,height:t.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nv=0,po=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($h(s[o].image)):r.push($h(s[o]))}else r=$h(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function $h(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var Uv=0,Yh=new ct,$n=class n extends fs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=us,s=us,r=Fn,o=sr,a=Ni,h=Ei,c=n.DEFAULT_ANISOTROPY,p=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=qs(),this.name="",this.source=new po(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Yh).x}get height(){return this.source.getSize(Yh).y}get depth(){return this.source.getSize(Yh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lc:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lc:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Uf;$n.DEFAULT_ANISOTROPY=1;var td=class td{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,h=t.elements,c=h[0],p=h[4],f=h[8],d=h[1],m=h[5],_=h[9],g=h[2],v=h[6],y=h[10];if(Math.abs(p-d)<.01&&Math.abs(f-g)<.01&&Math.abs(_-v)<.01){if(Math.abs(p+d)<.1&&Math.abs(f+g)<.1&&Math.abs(_+v)<.1&&Math.abs(c+m+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let N=(c+1)/2,R=(m+1)/2,L=(y+1)/2,k=(p+d)/4,D=(f+g)/4,A=(_+v)/4;return N>R&&N>L?N<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(N),s=k/i,r=D/i):R>L?R<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),i=k/s,r=A/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=D/r,s=A/r),this.set(i,s,r,e),this}let S=Math.sqrt((v-_)*(v-_)+(f-g)*(f-g)+(d-p)*(d-p));return Math.abs(S)<.001&&(S=1),this.x=(v-_)/S,this.y=(f-g)/S,this.z=(d-p)/S,this.w=Math.acos((c+m+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=tn(this.x,t.x,e.x),this.y=tn(this.y,t.y,e.y),this.z=tn(this.z,t.z,e.z),this.w=tn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=tn(this.x,t,e),this.y=tn(this.y,t,e),this.z=tn(this.z,t,e),this.w=tn(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tn(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};td.prototype.isVector4=!0;var En=td,dc=class extends fs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new En(0,0,t,e),this.scissorTest=!1,this.viewport=new En(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new $n(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new po(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends dc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},da=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pc=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Uc=class Uc{constructor(t,e,i,s,r,o,a,h,c,p,f,d,m,_,g,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,h,c,p,f,d,m,_,g,v)}set(t,e,i,s,r,o,a,h,c,p,f,d,m,_,g,v){let y=this.elements;return y[0]=t,y[4]=e,y[8]=i,y[12]=s,y[1]=r,y[5]=o,y[9]=a,y[13]=h,y[2]=c,y[6]=p,y[10]=f,y[14]=d,y[3]=m,y[7]=_,y[11]=g,y[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Yr.setFromMatrixColumn(t,0).length(),r=1/Yr.setFromMatrixColumn(t,1).length(),o=1/Yr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),h=Math.cos(s),c=Math.sin(s),p=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*p,m=o*f,_=a*p,g=a*f;e[0]=h*p,e[4]=-h*f,e[8]=c,e[1]=m+_*c,e[5]=d-g*c,e[9]=-a*h,e[2]=g-d*c,e[6]=_+m*c,e[10]=o*h}else if(t.order==="YXZ"){let d=h*p,m=h*f,_=c*p,g=c*f;e[0]=d+g*a,e[4]=_*a-m,e[8]=o*c,e[1]=o*f,e[5]=o*p,e[9]=-a,e[2]=m*a-_,e[6]=g+d*a,e[10]=o*h}else if(t.order==="ZXY"){let d=h*p,m=h*f,_=c*p,g=c*f;e[0]=d-g*a,e[4]=-o*f,e[8]=_+m*a,e[1]=m+_*a,e[5]=o*p,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){let d=o*p,m=o*f,_=a*p,g=a*f;e[0]=h*p,e[4]=_*c-m,e[8]=d*c+g,e[1]=h*f,e[5]=g*c+d,e[9]=m*c-_,e[2]=-c,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){let d=o*h,m=o*c,_=a*h,g=a*c;e[0]=h*p,e[4]=g-d*f,e[8]=_*f+m,e[1]=f,e[5]=o*p,e[9]=-a*p,e[2]=-c*p,e[6]=m*f+_,e[10]=d-g*f}else if(t.order==="XZY"){let d=o*h,m=o*c,_=a*h,g=a*c;e[0]=h*p,e[4]=-f,e[8]=c*p,e[1]=d*f+g,e[5]=o*p,e[9]=m*f-_,e[2]=_*f-m,e[6]=a*p,e[10]=g*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fv,t,Ov)}lookAt(t,e,i){let s=this.elements;return Si.subVectors(t,e),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),Vs.crossVectors(i,Si),Vs.lengthSq()===0&&(Math.abs(i.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),Vs.crossVectors(i,Si)),Vs.normalize(),Sl.crossVectors(Si,Vs),s[0]=Vs.x,s[4]=Sl.x,s[8]=Si.x,s[1]=Vs.y,s[5]=Sl.y,s[9]=Si.y,s[2]=Vs.z,s[6]=Sl.z,s[10]=Si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],h=i[8],c=i[12],p=i[1],f=i[5],d=i[9],m=i[13],_=i[2],g=i[6],v=i[10],y=i[14],S=i[3],N=i[7],R=i[11],L=i[15],k=s[0],D=s[4],A=s[8],C=s[12],U=s[1],F=s[5],Z=s[9],Q=s[13],j=s[2],rt=s[6],vt=s[10],K=s[14],ft=s[3],nt=s[7],it=s[11],xt=s[15];return r[0]=o*k+a*U+h*j+c*ft,r[4]=o*D+a*F+h*rt+c*nt,r[8]=o*A+a*Z+h*vt+c*it,r[12]=o*C+a*Q+h*K+c*xt,r[1]=p*k+f*U+d*j+m*ft,r[5]=p*D+f*F+d*rt+m*nt,r[9]=p*A+f*Z+d*vt+m*it,r[13]=p*C+f*Q+d*K+m*xt,r[2]=_*k+g*U+v*j+y*ft,r[6]=_*D+g*F+v*rt+y*nt,r[10]=_*A+g*Z+v*vt+y*it,r[14]=_*C+g*Q+v*K+y*xt,r[3]=S*k+N*U+R*j+L*ft,r[7]=S*D+N*F+R*rt+L*nt,r[11]=S*A+N*Z+R*vt+L*it,r[15]=S*C+N*Q+R*K+L*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],h=t[9],c=t[13],p=t[2],f=t[6],d=t[10],m=t[14],_=t[3],g=t[7],v=t[11],y=t[15],S=h*m-c*d,N=a*m-c*f,R=a*d-h*f,L=o*m-c*p,k=o*d-h*p,D=o*f-a*p;return e*(g*S-v*N+y*R)-i*(_*S-v*L+y*k)+s*(_*N-g*L+y*D)-r*(_*R-g*k+v*D)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],h=t[2],c=t[6],p=t[10];return e*(o*p-a*c)-i*(r*p-a*h)+s*(r*c-o*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],p=t[8],f=t[9],d=t[10],m=t[11],_=t[12],g=t[13],v=t[14],y=t[15],S=e*a-i*o,N=e*h-s*o,R=e*c-r*o,L=i*h-s*a,k=i*c-r*a,D=s*c-r*h,A=p*g-f*_,C=p*v-d*_,U=p*y-m*_,F=f*v-d*g,Z=f*y-m*g,Q=d*y-m*v,j=S*Q-N*Z+R*F+L*U-k*C+D*A;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let rt=1/j;return t[0]=(a*Q-h*Z+c*F)*rt,t[1]=(s*Z-i*Q-r*F)*rt,t[2]=(g*D-v*k+y*L)*rt,t[3]=(d*k-f*D-m*L)*rt,t[4]=(h*U-o*Q-c*C)*rt,t[5]=(e*Q-s*U+r*C)*rt,t[6]=(v*R-_*D-y*N)*rt,t[7]=(p*D-d*R+m*N)*rt,t[8]=(o*Z-a*U+c*A)*rt,t[9]=(i*U-e*Z-r*A)*rt,t[10]=(_*k-g*R+y*S)*rt,t[11]=(f*R-p*k-m*S)*rt,t[12]=(a*C-o*F-h*A)*rt,t[13]=(e*F-i*C+s*A)*rt,t[14]=(g*N-_*L-v*S)*rt,t[15]=(p*L-f*N+d*S)*rt,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,h=t.z,c=r*o,p=r*a;return this.set(c*o+i,c*a-s*h,c*h+s*a,0,c*a+s*h,p*a+i,p*h-s*o,0,c*h-s*a,p*h+s*o,r*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,c=r+r,p=o+o,f=a+a,d=r*c,m=r*p,_=r*f,g=o*p,v=o*f,y=a*f,S=h*c,N=h*p,R=h*f,L=i.x,k=i.y,D=i.z;return s[0]=(1-(g+y))*L,s[1]=(m+R)*L,s[2]=(_-N)*L,s[3]=0,s[4]=(m-R)*k,s[5]=(1-(d+y))*k,s[6]=(v+S)*k,s[7]=0,s[8]=(_+N)*D,s[9]=(v-S)*D,s[10]=(1-(d+g))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Yr.set(s[0],s[1],s[2]).length(),a=Yr.set(s[4],s[5],s[6]).length(),h=Yr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Hi.copy(this);let c=1/o,p=1/a,f=1/h;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=p,Hi.elements[5]*=p,Hi.elements[6]*=p,Hi.elements[8]*=f,Hi.elements[9]*=f,Hi.elements[10]*=f,e.setFromRotationMatrix(Hi),i.x=o,i.y=a,i.z=h,this}makePerspective(t,e,i,s,r,o,a=qi,h=!1){let c=this.elements,p=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),m=(i+s)/(i-s),_,g;if(h)_=r/(o-r),g=o*r/(o-r);else if(a===qi)_=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ua)_=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=qi,h=!1){let c=this.elements,p=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),m=-(i+s)/(i-s),_,g;if(h)_=1/(o-r),g=o/(o-r);else if(a===qi)_=-2/(o-r),g=-(o+r)/(o-r);else if(a===ua)_=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Uc.prototype.isMatrix4=!0;var Sn=Uc,Yr=new ct,Hi=new Sn,Fv=new ct(0,0,0),Ov=new ct(1,1,1),Vs=new ct,Sl=new ct,Si=new ct,w0=new Sn,A0=new ds,$s=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],h=s[1],c=s[5],p=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-tn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-p,m),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return w0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(w0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return A0.setFromEuler(this),this.setFromQuaternion(A0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$s.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zv=0,E0=new ct,jr=new ds,ws=new Sn,wl=new ct,Qo=new ct,Bv=new ct,Vv=new ds,T0=new ct(1,0,0),R0=new ct(0,1,0),C0=new ct(0,0,1),I0={type:"added"},Hv={type:"removed"},Zr={type:"childadded",child:null},jh={type:"childremoved",child:null},ui=class n extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new ct,e=new $s,i=new ds,s=new ct(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Sn},normalMatrix:{value:new Ve}}),this.matrix=new Sn,this.matrixWorld=new Sn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.multiply(jr),this}rotateOnWorldAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.premultiply(jr),this}rotateX(t){return this.rotateOnAxis(T0,t)}rotateY(t){return this.rotateOnAxis(R0,t)}rotateZ(t){return this.rotateOnAxis(C0,t)}translateOnAxis(t,e){return E0.copy(t).applyQuaternion(this.quaternion),this.position.add(E0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(T0,t)}translateY(t){return this.translateOnAxis(R0,t)}translateZ(t){return this.translateOnAxis(C0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wl.copy(t):wl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt(Qo,wl,this.up):ws.lookAt(wl,Qo,this.up),this.quaternion.setFromRotationMatrix(ws),s&&(ws.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(ws),this.quaternion.premultiply(jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(I0),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hv),jh.child=t,this.dispatchEvent(jh),jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ws.multiply(t.parent.matrixWorld)),t.applyMatrix4(ws),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(I0),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,t,Bv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,Vv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,p=h.length;c<p;c++){let f=h[c];r(t.shapes,f)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(t.materials,this.material[h]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(t.animations,h))}}if(e){let a=o(t.geometries),h=o(t.materials),c=o(t.textures),p=o(t.images),f=o(t.shapes),d=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),h.length>0&&(i.materials=h),c.length>0&&(i.textures=c),p.length>0&&(i.images=p),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let h=[];for(let c in a){let p=a[c];delete p.metadata,h.push(p)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ui.DEFAULT_UP=new ct(0,1,0);ui.DEFAULT_MATRIX_AUTO_UPDATE=!0;ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=class extends ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gv={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ct,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ct),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ct,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ct,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let v=e.getJointPose(g,i),y=this._getHandJoint(c,g);v!==null&&(y.matrix.fromArray(v.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=v.radius),y.visible=v!==null}let p=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=p.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&d>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gv)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new vn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ig={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hs={h:0,s:0,l:0},Al={h:0,s:0,l:0};function Zh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var De=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Je.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Je.workingColorSpace){return this.r=t,this.g=e,this.b=i,Je.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Je.workingColorSpace){if(t=Dv(t,1),e=tn(e,0,1),i=tn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Zh(o,r,t+1/3),this.g=Zh(o,r,t),this.b=Zh(o,r,t-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function i(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let i=Ig[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=uo(t.r),this.g=uo(t.g),this.b=uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return Je.workingToColorSpace(Kn.copy(this),t),Math.round(tn(Kn.r*255,0,255))*65536+Math.round(tn(Kn.g*255,0,255))*256+Math.round(tn(Kn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Je.workingColorSpace){Je.workingToColorSpace(Kn.copy(this),e);let i=Kn.r,s=Kn.g,r=Kn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),h,c,p=(a+o)/2;if(a===o)h=0,c=0;else{let f=o-a;switch(c=p<=.5?f/(o+a):f/(2-o-a),o){case i:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-i)/f+2;break;case r:h=(i-s)/f+4;break}h/=6}return t.h=h,t.s=c,t.l=p,t}getRGB(t,e=Je.workingColorSpace){return Je.workingToColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=Mn){Je.workingToColorSpace(Kn.copy(this),t);let e=Kn.r,i=Kn.g,s=Kn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Hs),this.setHSL(Hs.h+t,Hs.s+e,Hs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hs),t.getHSL(Al);let i=Wh(Hs.h,Al.h,e),s=Wh(Hs.s,Al.s,e),r=Wh(Hs.l,Al.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new De;De.NAMES=Ig;var ma=class extends ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $s,this.environmentIntensity=1,this.environmentRotation=new $s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gi=new ct,As=new ct,Jh=new ct,Es=new ct,Jr=new ct,Kr=new ct,P0=new ct,Kh=new ct,Qh=new ct,tf=new ct,ef=new En,nf=new En,sf=new En,cs=class n{constructor(t=new ct,e=new ct,i=new ct){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Gi.subVectors(t,e),s.cross(Gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Gi.subVectors(s,e),As.subVectors(i,e),Jh.subVectors(t,e);let o=Gi.dot(Gi),a=Gi.dot(As),h=Gi.dot(Jh),c=As.dot(As),p=As.dot(Jh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(c*h-a*p)*d,_=(o*p-a*h)*d;return r.set(1-m-_,_,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Es)===null?!1:Es.x>=0&&Es.y>=0&&Es.x+Es.y<=1}static getInterpolation(t,e,i,s,r,o,a,h){return this.getBarycoord(t,e,i,s,Es)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Es.x),h.addScaledVector(o,Es.y),h.addScaledVector(a,Es.z),h)}static getInterpolatedAttribute(t,e,i,s,r,o){return ef.setScalar(0),nf.setScalar(0),sf.setScalar(0),ef.fromBufferAttribute(t,e),nf.fromBufferAttribute(t,i),sf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ef,r.x),o.addScaledVector(nf,r.y),o.addScaledVector(sf,r.z),o}static isFrontFacing(t,e,i,s){return Gi.subVectors(i,e),As.subVectors(t,e),Gi.cross(As).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gi.subVectors(this.c,this.b),As.subVectors(this.a,this.b),Gi.cross(As).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Jr.subVectors(s,i),Kr.subVectors(r,i),Kh.subVectors(t,i);let h=Jr.dot(Kh),c=Kr.dot(Kh);if(h<=0&&c<=0)return e.copy(i);Qh.subVectors(t,s);let p=Jr.dot(Qh),f=Kr.dot(Qh);if(p>=0&&f<=p)return e.copy(s);let d=h*f-p*c;if(d<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(i).addScaledVector(Jr,o);tf.subVectors(t,r);let m=Jr.dot(tf),_=Kr.dot(tf);if(_>=0&&m<=_)return e.copy(r);let g=m*c-h*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(i).addScaledVector(Kr,a);let v=p*_-m*f;if(v<=0&&f-p>=0&&m-_>=0)return P0.subVectors(r,s),a=(f-p)/(f-p+(m-_)),e.copy(s).addScaledVector(P0,a);let y=1/(v+g+d);return o=g*y,a=d*y,e.copy(i).addScaledVector(Jr,o).addScaledVector(Kr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ys=class{constructor(t=new ct(1/0,1/0,1/0),e=new ct(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wi):Wi.fromBufferAttribute(r,o),Wi.applyMatrix4(t.matrixWorld),this.expandByPoint(Wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),El.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),El.copy(i.boundingBox)),El.applyMatrix4(t.matrixWorld),this.union(El)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wi),Wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ta),Tl.subVectors(this.max,ta),Qr.subVectors(t.a,ta),to.subVectors(t.b,ta),eo.subVectors(t.c,ta),Gs.subVectors(to,Qr),Ws.subVectors(eo,to),gr.subVectors(Qr,eo);let e=[0,-Gs.z,Gs.y,0,-Ws.z,Ws.y,0,-gr.z,gr.y,Gs.z,0,-Gs.x,Ws.z,0,-Ws.x,gr.z,0,-gr.x,-Gs.y,Gs.x,0,-Ws.y,Ws.x,0,-gr.y,gr.x,0];return!rf(e,Qr,to,eo,Tl)||(e=[1,0,0,0,1,0,0,0,1],!rf(e,Qr,to,eo,Tl))?!1:(Rl.crossVectors(Gs,Ws),e=[Rl.x,Rl.y,Rl.z],rf(e,Qr,to,eo,Tl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ts=[new ct,new ct,new ct,new ct,new ct,new ct,new ct,new ct],Wi=new ct,El=new Ys,Qr=new ct,to=new ct,eo=new ct,Gs=new ct,Ws=new ct,gr=new ct,ta=new ct,Tl=new ct,Rl=new ct,yr=new ct;function rf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){yr.fromArray(n,r);let a=s.x*Math.abs(yr.x)+s.y*Math.abs(yr.y)+s.z*Math.abs(yr.z),h=t.dot(yr),c=e.dot(yr),p=i.dot(yr);if(Math.max(-Math.max(h,c,p),Math.min(h,c,p))>a)return!1}return!0}var Un=new ct,Cl=new Xe,Wv=0,Tn=class extends fs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xf,this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Cl.fromBufferAttribute(this,e),Cl.applyMatrix3(t),this.setXY(e,Cl.x,Cl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix3(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ls(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=dn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var ga=class extends Tn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ya=class extends Tn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ln=class extends Tn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xv=new Ys,ea=new ct,of=new ct,js=class{constructor(t=new ct,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Xv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ea.subVectors(t,this.center);let e=ea.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ea,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(of.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ea.copy(t.center).add(of)),this.expandByPoint(ea.copy(t.center).sub(of))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qv=0,Li=new Sn,af=new ui,no=new ct,wi=new Ys,na=new Ys,Gn=new ct,Dn=class n extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pv(t)?ya:ga)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ve().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,i){return Li.makeTranslation(t,e,i),this.applyMatrix4(Li),this}scale(t,e,i){return Li.makeScale(t,e,i),this.applyMatrix4(Li),this}lookAt(t){return af.lookAt(t),af.updateMatrix(),this.applyMatrix4(af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ln(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ct(-1/0,-1/0,-1/0),new ct(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];wi.setFromBufferAttribute(r),this.morphTargetsRelative?(Gn.addVectors(this.boundingBox.min,wi.min),this.boundingBox.expandByPoint(Gn),Gn.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(Gn)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ct,1/0);return}if(t){let i=this.boundingSphere.center;if(wi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];na.setFromBufferAttribute(a),this.morphTargetsRelative?(Gn.addVectors(wi.min,na.min),wi.expandByPoint(Gn),Gn.addVectors(wi.max,na.max),wi.expandByPoint(Gn)):(wi.expandByPoint(na.min),wi.expandByPoint(na.max))}wi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Gn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Gn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],h=this.morphTargetsRelative;for(let c=0,p=a.count;c<p;c++)Gn.fromBufferAttribute(a,c),h&&(no.fromBufferAttribute(t,c),Gn.add(no)),s=Math.max(s,i.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],h=[];for(let A=0;A<i.count;A++)a[A]=new ct,h[A]=new ct;let c=new ct,p=new ct,f=new ct,d=new Xe,m=new Xe,_=new Xe,g=new ct,v=new ct;function y(A,C,U){c.fromBufferAttribute(i,A),p.fromBufferAttribute(i,C),f.fromBufferAttribute(i,U),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,U),p.sub(c),f.sub(c),m.sub(d),_.sub(d);let F=1/(m.x*_.y-_.x*m.y);isFinite(F)&&(g.copy(p).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(F),v.copy(f).multiplyScalar(m.x).addScaledVector(p,-_.x).multiplyScalar(F),a[A].add(g),a[C].add(g),a[U].add(g),h[A].add(v),h[C].add(v),h[U].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,C=S.length;A<C;++A){let U=S[A],F=U.start,Z=U.count;for(let Q=F,j=F+Z;Q<j;Q+=3)y(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let N=new ct,R=new ct,L=new ct,k=new ct;function D(A){L.fromBufferAttribute(s,A),k.copy(L);let C=a[A];N.copy(C),N.sub(L.multiplyScalar(L.dot(C))).normalize(),R.crossVectors(k,C);let F=R.dot(h[A])<0?-1:1;o.setXYZW(A,N.x,N.y,N.z,F)}for(let A=0,C=S.length;A<C;++A){let U=S[A],F=U.start,Z=U.count;for(let Q=F,j=F+Z;Q<j;Q+=3)D(t.getX(Q+0)),D(t.getX(Q+1)),D(t.getX(Q+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new ct,r=new ct,o=new ct,a=new ct,h=new ct,c=new ct,p=new ct,f=new ct;if(t)for(let d=0,m=t.count;d<m;d+=3){let _=t.getX(d+0),g=t.getX(d+1),v=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),p.subVectors(o,r),f.subVectors(s,r),p.cross(f),a.fromBufferAttribute(i,_),h.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),a.add(p),h.add(p),c.add(p),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,h.x,h.y,h.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),p.subVectors(o,r),f.subVectors(s,r),p.cross(f),i.setXYZ(d+0,p.x,p.y,p.z),i.setXYZ(d+1,p.x,p.y,p.z),i.setXYZ(d+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Gn.fromBufferAttribute(t,e),Gn.normalize(),t.setXYZ(e,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function t(a,h){let c=a.array,p=a.itemSize,f=a.normalized,d=new c.constructor(h.length*p),m=0,_=0;for(let g=0,v=h.length;g<v;g++){a.isInterleavedBufferAttribute?m=h[g]*a.data.stride+a.offset:m=h[g]*p;for(let y=0;y<p;y++)d[_++]=c[m++]}return new Tn(d,p,f)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let h=s[a],c=t(h,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let h=[],c=r[a];for(let p=0,f=c.length;p<f;p++){let d=c[p],m=t(d,i);h.push(m)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let c=i[h];t.data.attributes[h]=c.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],p=[];for(let f=0,d=c.length;f<d;f++){let m=c[f];p.push(m.toJSON(t.data))}p.length>0&&(s[h]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let p=s[c];this.setAttribute(c,p.clone(e))}let r=t.morphAttributes;for(let c in r){let p=[],f=r[c];for(let d=0,m=f.length;d<m;d++)p.push(f[d].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,p=o.length;c<p;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},mc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xf,this.updateRanges=[],this.version=0,this.uuid=qs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},ci=new ct,xa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyMatrix4(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyNormalMatrix(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.transformDirection(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ls(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=dn(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ls(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ls(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ls(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ls(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array),s=dn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},lf=new ct,$v=new ct,Yv=new Ve,Xi=class{constructor(t=new ct(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=lf.subVectors(i,e).cross($v.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(lf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Yv.getNormalMatrix(t),s=this.coplanarPoint(lf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jv=0,ps=class extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=vo,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ef,this.blendDst=Tf,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_g,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ql,this.stencilZFail=Ql,this.stencilZPass=Ql,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new De().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Di=class extends ps{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},io,ia=new ct,so=new ct,ro=new ct,oo=new Xe,sa=new Xe,Pg=new Sn,Il=new ct,ra=new ct,Pl=new ct,L0=new Xe,cf=new Xe,D0=new Xe,$i=class extends ui{constructor(t=new Di){if(super(),this.isSprite=!0,this.type="Sprite",io===void 0){io=new Dn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new mc(e,5);io.setIndex([0,1,2,0,2,3]),io.setAttribute("position",new xa(i,3,0,!1)),io.setAttribute("uv",new xa(i,2,3,!1))}this.geometry=io,this.material=t,this.center=new Xe(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),so.setFromMatrixScale(this.matrixWorld),Pg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&so.multiplyScalar(-ro.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ll(Il.set(-.5,-.5,0),ro,o,so,s,r),Ll(ra.set(.5,-.5,0),ro,o,so,s,r),Ll(Pl.set(.5,.5,0),ro,o,so,s,r),L0.set(0,0),cf.set(1,0),D0.set(1,1);let a=t.ray.intersectTriangle(Il,ra,Pl,!1,ia);if(a===null&&(Ll(ra.set(-.5,.5,0),ro,o,so,s,r),cf.set(0,1),a=t.ray.intersectTriangle(Il,Pl,ra,!1,ia),a===null))return;let h=t.ray.origin.distanceTo(ia);h<t.near||h>t.far||e.push({distance:h,point:ia.clone(),uv:cs.getInterpolation(ia,Il,ra,Pl,L0,cf,D0,new Xe),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ll(n,t,e,i,s,r){oo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(sa.x=r*oo.x-s*oo.y,sa.y=s*oo.x+r*oo.y):sa.copy(oo),n.copy(t),n.x+=sa.x,n.y+=sa.y,n.applyMatrix4(Pg)}var Rs=new ct,uf=new ct,Dl=new ct,kl=new ct,go=class{constructor(t=new ct,e=new ct(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rs.copy(this.origin).addScaledVector(this.direction,e),Rs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){uf.copy(t).add(e).multiplyScalar(.5),Dl.copy(e).sub(t).normalize(),kl.copy(this.origin).sub(uf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Dl),a=kl.dot(this.direction),h=-kl.dot(Dl),c=kl.lengthSq(),p=Math.abs(1-o*o),f,d,m,_;if(p>0)if(f=o*h-a,d=o*a-h,_=r*p,f>=0)if(d>=-_)if(d<=_){let g=1/p;f*=g,d*=g,m=f*(f+o*d+2*a)+d*(o*f+d+2*h)+c}else d=r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*h)+c;else d=-r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*h)+c;else d<=-_?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-h),r),m=-f*f+d*(d+2*h)+c):d<=_?(f=0,d=Math.min(Math.max(-r,-h),r),m=d*(d+2*h)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-h),r),m=-f*f+d*(d+2*h)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*h)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uf).addScaledVector(Dl,d),m}intersectSphere(t,e){if(t.radius<0)return null;Rs.subVectors(t.center,this.origin);let i=Rs.dot(this.direction),s=Rs.dot(Rs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,h=i+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,h,c=1/this.direction.x,p=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),p>=0?(r=(t.min.y-d.y)*p,o=(t.max.y-d.y)*p):(r=(t.max.y-d.y)*p,o=(t.min.y-d.y)*p),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,h=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,h=(t.min.z-d.z)*f),i>h||a>s)||((a>i||i!==i)&&(i=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Rs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,h=a.x,c=a.y,p=a.z,f=t.x-o.x,d=t.y-o.y,m=t.z-o.z,_=e.x-o.x,g=e.y-o.y,v=e.z-o.z,y=i.x-o.x,S=i.y-o.y,N=i.z-o.z,R=Math.abs(h),L=Math.abs(c),k=Math.abs(p),D,A,C,U,F,Z,Q,j,rt,vt,K,ft;if(R>=L&&R>=k?(C=h,Z=f,rt=_,ft=y,h>=0?(D=c,A=p,U=d,F=m,Q=g,j=v,vt=S,K=N):(D=p,A=c,U=m,F=d,Q=v,j=g,vt=N,K=S)):L>=k?(C=c,Z=d,rt=g,ft=S,c>=0?(D=p,A=h,U=m,F=f,Q=v,j=_,vt=N,K=y):(D=h,A=p,U=f,F=m,Q=_,j=v,vt=y,K=N)):(C=p,Z=m,rt=v,ft=N,p>=0?(D=h,A=c,U=f,F=d,Q=_,j=g,vt=y,K=S):(D=c,A=h,U=d,F=f,Q=g,j=_,vt=S,K=y)),C===0)return null;let nt=D/C,it=A/C,xt=1/C,Dt=U-nt*Z,Ot=F-it*Z,pe=Q-nt*rt,qt=j-it*rt,ce=vt-nt*ft,at=K-it*ft,st=ce*qt-at*pe,gt=Dt*at-Ot*ce,St=pe*Ot-qt*Dt;if(s){if(st<0||gt<0||St<0)return null}else if((st<0||gt<0||St<0)&&(st>0||gt>0||St>0))return null;let pt=st+gt+St;if(pt===0)return null;let Kt=xt*(st*Z+gt*rt+St*ft);return(pt>0?Kt<0:Kt>0)?null:this.at(Kt/pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $s,this.combine=Rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},k0=new Sn,xr=new go,Nl=new js,N0=new ct,Ul=new ct,Fl=new ct,Ol=new ct,hf=new ct,zl=new ct,U0=new ct,Bl=new ct,qe=class extends ui{constructor(t=new Dn,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){zl.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let p=a[h],f=r[h];p!==0&&(hf.fromBufferAttribute(f,t),o?zl.addScaledVector(hf,p):zl.addScaledVector(hf.sub(e),p))}e.add(zl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(r),xr.copy(t.ray).recast(t.near),!(Nl.containsPoint(xr.origin)===!1&&(xr.intersectSphere(Nl,N0)===null||xr.origin.distanceToSquared(N0)>(t.far-t.near)**2))&&(k0.copy(r).invert(),xr.copy(t.ray).applyMatrix4(k0),!(i.boundingBox!==null&&xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let v=d[_],y=o[v.materialIndex],S=Math.max(v.start,m.start),N=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let R=S,L=N;R<L;R+=3){let k=a.getX(R),D=a.getX(R+1),A=a.getX(R+2);s=Vl(this,y,t,i,c,p,f,k,D,A),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let v=_,y=g;v<y;v+=3){let S=a.getX(v),N=a.getX(v+1),R=a.getX(v+2);s=Vl(this,o,t,i,c,p,f,S,N,R),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let v=d[_],y=o[v.materialIndex],S=Math.max(v.start,m.start),N=Math.min(h.count,Math.min(v.start+v.count,m.start+m.count));for(let R=S,L=N;R<L;R+=3){let k=R,D=R+1,A=R+2;s=Vl(this,y,t,i,c,p,f,k,D,A),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),g=Math.min(h.count,m.start+m.count);for(let v=_,y=g;v<y;v+=3){let S=v,N=v+1,R=v+2;s=Vl(this,o,t,i,c,p,f,S,N,R),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function Zv(n,t,e,i,s,r,o,a){let h;if(t.side===hi?h=i.intersectTriangle(o,r,s,!0,a):h=i.intersectTriangle(s,r,o,t.side===nr,a),h===null)return null;Bl.copy(a),Bl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Bl);return c<e.near||c>e.far?null:{distance:c,point:Bl.clone(),object:n}}function Vl(n,t,e,i,s,r,o,a,h,c){n.getVertexPosition(a,Ul),n.getVertexPosition(h,Fl),n.getVertexPosition(c,Ol);let p=Zv(n,t,e,i,Ul,Fl,Ol,U0);if(p){let f=new ct;cs.getBarycoord(U0,Ul,Fl,Ol,f),s&&(p.uv=cs.getInterpolatedAttribute(s,a,h,c,f,new Xe)),r&&(p.uv1=cs.getInterpolatedAttribute(r,a,h,c,f,new Xe)),o&&(p.normal=cs.getInterpolatedAttribute(o,a,h,c,f,new ct),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let d={a,b:h,c,normal:new ct,materialIndex:0};cs.getNormal(Ul,Fl,Ol,d.normal),p.face=d,p.barycoord=f}return p}var gc=class extends $n{constructor(t=null,e=1,i=1,s,r,o,a,h,c=Wn,p=Wn,f,d){super(null,o,a,h,c,p,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=new js,Jv=new Xe(.5,.5),Hl=new ct,_a=class{constructor(t=new Xi,e=new Xi,i=new Xi,s=new Xi,r=new Xi,o=new Xi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],h=r[2],c=r[3],p=r[4],f=r[5],d=r[6],m=r[7],_=r[8],g=r[9],v=r[10],y=r[11],S=r[12],N=r[13],R=r[14],L=r[15];if(s[0].setComponents(c-o,m-p,y-_,L-S).normalize(),s[1].setComponents(c+o,m+p,y+_,L+S).normalize(),s[2].setComponents(c+a,m+f,y+g,L+N).normalize(),s[3].setComponents(c-a,m-f,y-g,L-N).normalize(),i)s[4].setComponents(h,d,v,R).normalize(),s[5].setComponents(c-h,m-d,y-v,L-R).normalize();else if(s[4].setComponents(c-h,m-d,y-v,L-R).normalize(),e===qi)s[5].setComponents(c+h,m+d,y+v,L+R).normalize();else if(e===ua)s[5].setComponents(h,d,v,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_r.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_r.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(t){_r.center.set(0,0,0);let e=Jv.distanceTo(t.center);return _r.radius=.7071067811865476+e,_r.applyMatrix4(t.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Hl.x=s.normal.x>0?t.max.x:t.min.x,Hl.y=s.normal.y>0?t.max.y:t.min.y,Hl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zs=class extends ps{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},yc=new ct,xc=new ct,F0=new Sn,oa=new go,Gl=new js,ff=new ct,O0=new ct,_c=class extends ui{constructor(t=new Dn,e=new Zs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)yc.fromBufferAttribute(e,s-1),xc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=yc.distanceTo(xc);t.setAttribute("lineDistance",new Ln(i,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(s),Gl.radius+=r,t.ray.intersectsSphere(Gl)===!1)return;F0.copy(s).invert(),oa.copy(t.ray).applyMatrix4(F0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=this.isLineSegments?2:1,p=i.index,d=i.attributes.position;if(p!==null){let m=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let g=m,v=_-1;g<v;g+=c){let y=p.getX(g),S=p.getX(g+1),N=Wl(this,t,oa,h,y,S,g);N&&e.push(N)}if(this.isLineLoop){let g=p.getX(_-1),v=p.getX(m),y=Wl(this,t,oa,h,g,v,_-1);y&&e.push(y)}}else{let m=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let g=m,v=_-1;g<v;g+=c){let y=Wl(this,t,oa,h,g,g+1,g);y&&e.push(y)}if(this.isLineLoop){let g=Wl(this,t,oa,h,_-1,m,_-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(yc.fromBufferAttribute(a,s),xc.fromBufferAttribute(a,r),e.distanceSqToSegment(yc,xc,ff,O0)>i)return;ff.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ff);if(!(c<t.near||c>t.far))return{distance:c,point:O0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var z0=new ct,B0=new ct,Js=class extends _c{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)z0.fromBufferAttribute(e,s),B0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+z0.distanceTo(B0);t.setAttribute("lineDistance",new Ln(i,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yo=class extends ps{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},V0=new Sn,_f=new go,Xl=new js,ql=new ct,va=class extends ui{constructor(t=new Dn,e=new yo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(s),Xl.radius+=r,t.ray.intersectsSphere(Xl)===!1)return;V0.copy(s).invert(),_f.copy(t.ray).applyMatrix4(V0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let _=d,g=m;_<g;_++){let v=c.getX(_);ql.fromBufferAttribute(f,v),H0(ql,v,h,s,t,e,this)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,g=m;_<g;_++)ql.fromBufferAttribute(f,_),H0(ql,_,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function H0(n,t,e,i,s,r,o){let a=_f.distanceSqToPoint(n);if(a<e){let h=new ct;_f.closestPointToPoint(n,h),h.applyMatrix4(i);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ba=class extends $n{constructor(t=[],e=ir,i,s,r,o,a,h,c,p){super(t,e,i,s,r,o,a,h,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ti=class extends $n{constructor(t,e,i,s,r,o,a,h,c){super(t,e,i,s,r,o,a,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ks=class extends $n{constructor(t,e,i=ji,s,r,o,a=Wn,h=Wn,c,p=hs,f=1){if(p!==hs&&p!==rr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,h,p,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new po(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vc=class extends Ks{constructor(t,e=ji,i=ir,s,r,o=Wn,a=Wn,h,c=hs){let p={width:t,height:t,depth:1},f=[p,p,p,p,p,p];super(t,t,e,i,s,r,o,a,h,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ma=class extends $n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},on=class n extends Dn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],p=[],f=[],d=0,m=0;_("z","y","x",-1,-1,i,e,t,o,r,0),_("z","y","x",1,-1,i,e,-t,o,r,1),_("x","z","y",1,1,t,i,e,s,o,2),_("x","z","y",1,-1,t,i,-e,s,o,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new Ln(c,3)),this.setAttribute("normal",new Ln(p,3)),this.setAttribute("uv",new Ln(f,2));function _(g,v,y,S,N,R,L,k,D,A,C){let U=R/D,F=L/A,Z=R/2,Q=L/2,j=k/2,rt=D+1,vt=A+1,K=0,ft=0,nt=new ct;for(let it=0;it<vt;it++){let xt=it*F-Q;for(let Dt=0;Dt<rt;Dt++){let Ot=Dt*U-Z;nt[g]=Ot*S,nt[v]=xt*N,nt[y]=j,c.push(nt.x,nt.y,nt.z),nt[g]=0,nt[v]=0,nt[y]=k>0?1:-1,p.push(nt.x,nt.y,nt.z),f.push(Dt/D),f.push(1-it/A),K+=1}}for(let it=0;it<A;it++)for(let xt=0;xt<D;xt++){let Dt=d+xt+rt*it,Ot=d+xt+rt*(it+1),pe=d+(xt+1)+rt*(it+1),qt=d+(xt+1)+rt*it;h.push(Dt,Ot,qt),h.push(Ot,pe,qt),ft+=6}a.addGroup(m,ft,C),m+=ft,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Sa=class n extends Dn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};let c=this;s=Math.floor(s),r=Math.floor(r);let p=[],f=[],d=[],m=[],_=0,g=[],v=i/2,y=0;S(),o===!1&&(t>0&&N(!0),e>0&&N(!1)),this.setIndex(p),this.setAttribute("position",new Ln(f,3)),this.setAttribute("normal",new Ln(d,3)),this.setAttribute("uv",new Ln(m,2));function S(){let R=new ct,L=new ct,k=0,D=(e-t)/i;for(let A=0;A<=r;A++){let C=[],U=A/r,F=U*(e-t)+t;for(let Z=0;Z<=s;Z++){let Q=Z/s,j=Q*h+a,rt=Math.sin(j),vt=Math.cos(j);L.x=F*rt,L.y=-U*i+v,L.z=F*vt,f.push(L.x,L.y,L.z),R.set(rt,D,vt).normalize(),d.push(R.x,R.y,R.z),m.push(Q,1-U),C.push(_++)}g.push(C)}for(let A=0;A<s;A++)for(let C=0;C<r;C++){let U=g[C][A],F=g[C+1][A],Z=g[C+1][A+1],Q=g[C][A+1];(t>0||C!==0)&&(p.push(U,F,Q),k+=3),(e>0||C!==r-1)&&(p.push(F,Z,Q),k+=3)}c.addGroup(y,k,0),y+=k}function N(R){let L=_,k=new Xe,D=new ct,A=0,C=R===!0?t:e,U=R===!0?1:-1;for(let Z=1;Z<=s;Z++)f.push(0,v*U,0),d.push(0,U,0),m.push(.5,.5),_++;let F=_;for(let Z=0;Z<=s;Z++){let j=Z/s*h+a,rt=Math.cos(j),vt=Math.sin(j);D.x=C*vt,D.y=v*U,D.z=C*rt,f.push(D.x,D.y,D.z),d.push(0,U,0),k.x=rt*.5+.5,k.y=vt*.5*U+.5,m.push(k.x,k.y),_++}for(let Z=0;Z<s;Z++){let Q=L+Z,j=F+Z;R===!0?p.push(j,j+1,Q):p.push(j+1,j,Q),A+=3}c.addGroup(y,A,R===!0?1:2),y+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $l=new ct,Yl=new ct,df=new ct,jl=new cs,xo=class extends Dn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(tc*e),o=t.getIndex(),a=t.getAttribute("position"),h=o?o.count:a.count,c=[0,0,0],p=["a","b","c"],f=new Array(3),d={},m=[];for(let _=0;_<h;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:g,b:v,c:y}=jl;if(g.fromBufferAttribute(a,c[0]),v.fromBufferAttribute(a,c[1]),y.fromBufferAttribute(a,c[2]),jl.getNormal(df),f[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,f[2]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let S=0;S<3;S++){let N=(S+1)%3,R=f[S],L=f[N],k=jl[p[S]],D=jl[p[N]],A=`${R}_${L}`,C=`${L}_${R}`;C in d&&d[C]?(df.dot(d[C].normal)<=r&&(m.push(k.x,k.y,k.z),m.push(D.x,D.y,D.z)),d[C]=null):A in d||(d[A]={index0:c[S],index1:c[N],normal:df.clone()})}}for(let _ in d)if(d[_]){let{index0:g,index1:v}=d[_];$l.fromBufferAttribute(a,g),Yl.fromBufferAttribute(a,v),m.push($l.x,$l.y,$l.z),m.push(Yl.x,Yl.y,Yl.z)}this.setAttribute("position",new Ln(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var wa=class n extends Dn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),h=Math.floor(s),c=a+1,p=h+1,f=t/a,d=e/h,m=[],_=[],g=[],v=[];for(let y=0;y<p;y++){let S=y*d-o;for(let N=0;N<c;N++){let R=N*f-r;_.push(R,-S,0),g.push(0,0,1),v.push(N/a),v.push(1-y/h)}}for(let y=0;y<h;y++)for(let S=0;S<a;S++){let N=S+c*y,R=S+c*(y+1),L=S+1+c*(y+1),k=S+1+c*y;m.push(N,R,k),m.push(R,L,k)}this.setIndex(m),this.setAttribute("position",new Ln(_,3)),this.setAttribute("normal",new Ln(g,3)),this.setAttribute("uv",new Ln(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Aa=class n extends Dn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(o+a,Math.PI),c=0,p=[],f=new ct,d=new ct,m=[],_=[],g=[],v=[];for(let y=0;y<=i;y++){let S=[],N=y/i,R=o+N*a,L=t*Math.cos(R),k=Math.sqrt(t*t-L*L),D=0;y===0&&o===0?D=.5/e:y===i&&h===Math.PI&&(D=-.5/e);for(let A=0;A<=e;A++){let C=A/e,U=s+C*r;f.x=-k*Math.cos(U),f.y=L,f.z=k*Math.sin(U),_.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),v.push(C+D,1-N),S.push(c++)}p.push(S)}for(let y=0;y<i;y++)for(let S=0;S<e;S++){let N=p[y][S+1],R=p[y][S],L=p[y+1][S],k=p[y+1][S+1];(y!==0||o>0)&&m.push(N,R,k),(y!==i-1||h<Math.PI)&&m.push(R,L,k)}this.setIndex(m),this.setAttribute("position",new Ln(_,3)),this.setAttribute("normal",new Ln(g,3)),this.setAttribute("uv",new Ln(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Sr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(G0(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(G0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ni(n){let t={};for(let e=0;e<n.length;e++){let i=Sr(n[e]);for(let s in i)t[s]=i[s]}return t}function G0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Kv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $f(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Je.workingColorSpace}var Lg={clone:Sr,merge:ni},Qv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qv,this.fragmentShader=tb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sr(t.uniforms),this.uniformsGroups=Kv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new De().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new ct().fromArray(s.value);break;case"v4":this.uniforms[i].value=new En().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Sn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bc=class extends ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Mc=class extends ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sc=class extends ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ao(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function pf(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Qs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wc=class extends Qs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gf,endingEnd:gf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yf:r=t,a=2*e-i;break;case xf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(h===void 0)switch(this.getSettings_().endingEnd){case yf:o=t,h=2*i-e;break;case xf:o=1,h=i+s[1]-s[0];break;default:o=t-1,h=e}let c=(i-e)*.5,p=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(h-i),this._offsetPrev=r*p,this._offsetNext=o*p}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,p=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,_=(i-e)/(s-e),g=_*_,v=g*_,y=-d*v+2*d*g-d*_,S=(1+d)*v+(-1.5-2*d)*g+(-.5+d)*_+1,N=(-1-m)*v+(1.5+m)*g+.5*_,R=m*v-m*g;for(let L=0;L!==a;++L)r[L]=y*o[p+L]+S*o[c+L]+N*o[h+L]+R*o[f+L];return r}},Ac=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,p=(i-e)/(s-e),f=1-p;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[h+d]*p;return r}},Ec=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tc=class extends Qs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,p=this.inTangents,f=this.outTangents;if(!p||!f){let _=(i-e)/(s-e),g=1-_;for(let v=0;v!==a;++v)r[v]=o[c+v]*g+o[h+v]*_;return r}let d=a*2,m=t-1;for(let _=0;_!==a;++_){let g=o[c+_],v=o[h+_],y=m*d+_*2,S=f[y],N=f[y+1],R=t*d+_*2,L=p[R],k=p[R+1],D=nb(i,e,S,L,s);r[_]=Dg(D,g,N,k,v)}return r}};function Dg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function eb(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function nb(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Dg(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let h=eb(r,t,e,i,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-a/h))}return r}var Ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ao(e,this.TimeBufferType),this.values=ao(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ao(t.times,Array),values:ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),pf(t.settings)&&(i.settings={inTangents:ao(t.settings.inTangents,Array),outTangents:ao(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Tc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case uc:e=this.InterpolantFactoryMethodLinear;break;case Kl:e=this.InterpolantFactoryMethodSmooth;break;case mf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return uc;case this.InterpolantFactoryMethodSmooth:return Kl;case this.InterpolantFactoryMethodBezier:return mf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;pf(this.settings)&&(W0(this.settings.inTangents,t),W0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let h=i[a];if(typeof h=="number"&&isNaN(h)){Ue("KeyframeTrack: Time is not a valid number.",this,a,h),t=!1;break}if(o!==null&&o>h){Ue("KeyframeTrack: Out of order keys.",this,a,h,o),t=!1;break}o=h}if(s!==void 0&&Lv(s))for(let a=0,h=s.length;a!==h;++a){let c=s[a];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Kl,r=t.length-1,o=1;for(let a=1;a<r;++a){let h=!1,c=t[a],p=t[a+1];if(c!==p&&(a!==1||c!==t[0]))if(s)h=!0;else{let f=a*i,d=f-i,m=f+i;for(let _=0;_!==i;++_){let g=e[f+_];if(g!==e[d+_]||g!==e[m+_]){h=!0;break}}}if(h){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let m=0;m!==i;++m)e[d+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,h=o*i,c=0;c!==i;++c)e[h+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,pf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function W0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=uc;var tr=class extends Ai{constructor(t,e,i){super(t,e,i)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=aa;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}};Rc.prototype.ValueTypeName="color";var Cc=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}};Cc.prototype.ValueTypeName="number";var Ic=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(i-e)/(s-e),c=t*a;for(let p=c+a;c!==p;c+=4)ds.slerpFlat(r,0,o,c-a,o,c,h);return r}},Ea=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends Ai{constructor(t,e,i){super(t,e,i)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=aa;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}};Pc.prototype.ValueTypeName="vector";var Lc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(p){a++,r===!1&&s.onStart!==void 0&&s.onStart(p,o,a),r=!0},this.itemEnd=function(p){o++,s.onProgress!==void 0&&s.onProgress(p,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,f){return c.push(p,f),this},this.removeHandler=function(p){let f=c.indexOf(p);return f!==-1&&c.splice(f,2),this},this.getHandler=function(p){for(let f=0,d=c.length;f<d;f+=2){let m=c[f],_=c[f+1];if(m.global&&(m.lastIndex=0),m.test(p))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kg=new Lc,Dc=class{constructor(t){this.manager=t!==void 0?t:kg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zl=new ct,Jl=new ds,as=new ct,Ta=class extends ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Sn,this.projectionMatrix=new Sn,this.projectionMatrixInverse=new Sn,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zl,Jl,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,Jl,as.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Zl,Jl,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,Jl,as.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xs=new ct,X0=new Xe,q0=new Xe,Qn=class extends Ta{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hc*2*Math.atan(Math.tan(tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xs.x,Xs.y).multiplyScalar(-t/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xs.x,Xs.y).multiplyScalar(-t/Xs.z)}getViewSize(t,e){return this.getViewBounds(t,X0,q0),e.subVectors(q0,X0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*i/c,s*=o.width/h,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ra=class extends Ta{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=p*this.view.offsetY,h=a-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var lo=-90,co=1,kc=class extends ui{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(lo,co,t,e);s.layers=this.layers,this.add(s);let r=new Qn(lo,co,t,e);r.layers=this.layers,this.add(r);let o=new Qn(lo,co,t,e);o.layers=this.layers,this.add(o);let a=new Qn(lo,co,t,e);a.layers=this.layers,this.add(a);let h=new Qn(lo,co,t,e);h.layers=this.layers,this.add(h);let c=new Qn(lo,co,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,h]=e;for(let c of e)this.remove(c);if(t===qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,c,p]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(f,d,m),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Nc=class extends Qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Yf="\\[\\]\\.:\\/",ib=new RegExp("["+Yf+"]","g"),jf="[^"+Yf+"]",sb="[^"+Yf.replace("\\.","")+"]",rb=/((?:WC+[\/:])*)/.source.replace("WC",jf),ob=/(WCOD+)?/.source.replace("WCOD",sb),ab=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jf),lb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jf),cb=new RegExp("^"+rb+ob+ab+lb+"$"),ub=["material","materials","bones","map"],vf=class{constructor(t,e,i){let s=i||_n.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_n=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ib,"")}static parseTrackName(t){let e=cb.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ub.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let h=i(a.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===c){c=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=vf;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bE=new Float32Array(1);var ed=class ed{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};ed.prototype.isMatrix2=!0;var bf=ed;function Zf(n,t,e,i){let s=hb(i);switch(e){case Vf:return n*t;case Gf:return n*t/s.components*s.byteLength;case Gc:return n*t/s.components*s.byteLength;case or:return n*t*2/s.components*s.byteLength;case Wc:return n*t*2/s.components*s.byteLength;case Hf:return n*t*3/s.components*s.byteLength;case Ni:return n*t*4/s.components*s.byteLength;case Xc:return n*t*4/s.components*s.byteLength;case La:case Da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ka:case Na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $c:case jc:return Math.max(n,16)*Math.max(t,8)/4;case qc:case Yc:return Math.max(n,8)*Math.max(t,8)/2;case Zc:case Jc:case Qc:case tu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kc:case Ua:case eu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case iu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case su:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ru:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ou:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case au:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case cu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case uu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case hu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case du:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case pu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case mu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case gu:case yu:case xu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case _u:case vu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Fa:case bu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hb(n){switch(n){case Ei:case Ff:return{byteLength:1,components:1};case bo:case Of:case Ji:return{byteLength:2,components:1};case Vc:case Hc:return{byteLength:2,components:4};case ji:case Bc:case Zi:return{byteLength:4,components:1};case zf:case Bf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function ny(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function db(n){let t=new WeakMap;function e(a,h){let c=a.array,p=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(h,d),n.bufferData(h,c,p),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,h,c){let p=h.array,f=h.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,p);else{f.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<f.length;m++){let _=f[d],g=f[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,f[d]=g)}f.length=d+1;for(let m=0,_=f.length;m<_;m++){let g=f[m];n.bufferSubData(c,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=t.get(a);h&&(n.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,h),c.version=a.version}}return{get:s,remove:r,update:o}}var pb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mb=`#ifdef USE_ALPHAHASH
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
#endif`,gb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_b=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vb=`#ifdef USE_AOMAP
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
#endif`,bb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mb=`#ifdef USE_BATCHING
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
#endif`,Sb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ab=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tb=`#ifdef USE_IRIDESCENCE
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
#endif`,Rb=`#ifdef USE_BUMPMAP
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
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ib=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Db=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ub=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fb=`#define PI 3.141592653589793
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
} // validated`,Ob=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zb=`vec3 transformedNormal = objectNormal;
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
#endif`,Bb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qb=`#ifdef USE_ENVMAP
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
#endif`,$b=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Yb=`#ifdef USE_ENVMAP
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
#endif`,jb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zb=`#ifdef USE_ENVMAP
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
#endif`,Jb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e1=`#ifdef USE_GRADIENTMAP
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
}`,n1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h1=`PhysicalMaterial material;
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
#endif`,f1=`uniform sampler2D dfgLUT;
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
}`,d1=`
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
#endif`,p1=`#if defined( RE_IndirectDiffuse )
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
#endif`,m1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g1=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w1=`#if defined( USE_POINTS_UV )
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
#endif`,A1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`#ifdef USE_MORPHTARGETS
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
#endif`,P1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F1=`#ifdef USE_NORMALMAP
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
#endif`,O1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q1=`float getShadowMask() {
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
}`,tM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eM=`#ifdef USE_SKINNING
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
#endif`,nM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iM=`#ifdef USE_SKINNING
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
#endif`,sM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lM=`#ifdef USE_TRANSMISSION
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
#endif`,cM=`#ifdef USE_TRANSMISSION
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
#endif`,uM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mM=`uniform sampler2D t2D;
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
}`,gM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_M=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vM=`#include <common>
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
}`,bM=`#if DEPTH_PACKING == 3200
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
}`,MM=`#define DISTANCE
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
}`,SM=`#define DISTANCE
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
}`,wM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EM=`uniform float scale;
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
}`,TM=`uniform vec3 diffuse;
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
}`,RM=`#include <common>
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
}`,CM=`uniform vec3 diffuse;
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
}`,IM=`#define LAMBERT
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
}`,PM=`#define LAMBERT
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
}`,LM=`#define MATCAP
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
}`,DM=`#define MATCAP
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
}`,kM=`#define NORMAL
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
}`,NM=`#define NORMAL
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
}`,UM=`#define PHONG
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
}`,FM=`#define PHONG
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
}`,OM=`#define STANDARD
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
}`,zM=`#define STANDARD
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
}`,BM=`#define TOON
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
}`,VM=`#define TOON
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
}`,HM=`uniform float size;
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
}`,GM=`uniform vec3 diffuse;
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
}`,WM=`#include <common>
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
}`,XM=`uniform vec3 color;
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
}`,qM=`uniform float rotation;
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
}`,$M=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:pb,alphahash_pars_fragment:mb,alphamap_fragment:gb,alphamap_pars_fragment:yb,alphatest_fragment:xb,alphatest_pars_fragment:_b,aomap_fragment:vb,aomap_pars_fragment:bb,batching_pars_vertex:Mb,batching_vertex:Sb,begin_vertex:wb,beginnormal_vertex:Ab,bsdfs:Eb,iridescence_fragment:Tb,bumpmap_pars_fragment:Rb,clipping_planes_fragment:Cb,clipping_planes_pars_fragment:Ib,clipping_planes_pars_vertex:Pb,clipping_planes_vertex:Lb,color_fragment:Db,color_pars_fragment:kb,color_pars_vertex:Nb,color_vertex:Ub,common:Fb,cube_uv_reflection_fragment:Ob,defaultnormal_vertex:zb,displacementmap_pars_vertex:Bb,displacementmap_vertex:Vb,emissivemap_fragment:Hb,emissivemap_pars_fragment:Gb,colorspace_fragment:Wb,colorspace_pars_fragment:Xb,envmap_fragment:qb,envmap_common_pars_fragment:$b,envmap_pars_fragment:Yb,envmap_pars_vertex:jb,envmap_physical_pars_fragment:o1,envmap_vertex:Zb,fog_vertex:Jb,fog_pars_vertex:Kb,fog_fragment:Qb,fog_pars_fragment:t1,gradientmap_pars_fragment:e1,lightmap_pars_fragment:n1,lights_lambert_fragment:i1,lights_lambert_pars_fragment:s1,lights_pars_begin:r1,lights_toon_fragment:a1,lights_toon_pars_fragment:l1,lights_phong_fragment:c1,lights_phong_pars_fragment:u1,lights_physical_fragment:h1,lights_physical_pars_fragment:f1,lights_fragment_begin:d1,lights_fragment_maps:p1,lights_fragment_end:m1,lightprobes_pars_fragment:g1,logdepthbuf_fragment:y1,logdepthbuf_pars_fragment:x1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:v1,map_fragment:b1,map_pars_fragment:M1,map_particle_fragment:S1,map_particle_pars_fragment:w1,metalnessmap_fragment:A1,metalnessmap_pars_fragment:E1,morphinstance_vertex:T1,morphcolor_vertex:R1,morphnormal_vertex:C1,morphtarget_pars_vertex:I1,morphtarget_vertex:P1,normal_fragment_begin:L1,normal_fragment_maps:D1,normal_pars_fragment:k1,normal_pars_vertex:N1,normal_vertex:U1,normalmap_pars_fragment:F1,clearcoat_normal_fragment_begin:O1,clearcoat_normal_fragment_maps:z1,clearcoat_pars_fragment:B1,iridescence_pars_fragment:V1,opaque_fragment:H1,packing:G1,premultiplied_alpha_fragment:W1,project_vertex:X1,dithering_fragment:q1,dithering_pars_fragment:$1,roughnessmap_fragment:Y1,roughnessmap_pars_fragment:j1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:J1,shadowmap_vertex:K1,shadowmask_pars_fragment:Q1,skinbase_vertex:tM,skinning_pars_vertex:eM,skinning_vertex:nM,skinnormal_vertex:iM,specularmap_fragment:sM,specularmap_pars_fragment:rM,tonemapping_fragment:oM,tonemapping_pars_fragment:aM,transmission_fragment:lM,transmission_pars_fragment:cM,uv_pars_fragment:uM,uv_pars_vertex:hM,uv_vertex:fM,worldpos_vertex:dM,background_vert:pM,background_frag:mM,backgroundCube_vert:gM,backgroundCube_frag:yM,cube_vert:xM,cube_frag:_M,depth_vert:vM,depth_frag:bM,distance_vert:MM,distance_frag:SM,equirect_vert:wM,equirect_frag:AM,linedashed_vert:EM,linedashed_frag:TM,meshbasic_vert:RM,meshbasic_frag:CM,meshlambert_vert:IM,meshlambert_frag:PM,meshmatcap_vert:LM,meshmatcap_frag:DM,meshnormal_vert:kM,meshnormal_frag:NM,meshphong_vert:UM,meshphong_frag:FM,meshphysical_vert:OM,meshphysical_frag:zM,meshtoon_vert:BM,meshtoon_frag:VM,points_vert:HM,points_frag:GM,shadow_vert:WM,shadow_frag:XM,sprite_vert:qM,sprite_frag:$M},ae={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ct},probesMax:{value:new ct},probesResolution:{value:new ct}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},ys={basic:{uniforms:ni([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:ni([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:ni([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:ni([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:ni([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new De(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:ni([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:ni([ae.points,ae.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:ni([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:ni([ae.common,ae.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:ni([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:ni([ae.sprite,ae.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:ni([ae.common,ae.displacementmap,{referencePosition:{value:new ct},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:ni([ae.lights,ae.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};ys.physical={uniforms:ni([ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var wu={r:0,b:0,g:0},YM=new Sn,iy=new Ve;iy.set(-1,0,0,0,1,0,0,0,1);function jM(n,t,e,i,s,r){let o=new De(0),a=s===!0?0:1,h,c,p=null,f=0,d=null;function m(S){let N=S.isScene===!0?S.background:null;if(N&&N.isTexture){let R=S.backgroundBlurriness>0;N=t.get(N,R)}return N}function _(S){let N=!1,R=m(S);R===null?v(o,a):R&&R.isColor&&(v(R,1),N=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?e.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||N)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,N){let R=m(N);R&&(R.isCubeTexture||R.mapping===Ia)?(c===void 0&&(c=new qe(new on(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:Sr(ys.backgroundCube.uniforms),vertexShader:ys.backgroundCube.vertexShader,fragmentShader:ys.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,k,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=R,c.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(YM.makeRotationFromEuler(N.backgroundRotation)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(iy),c.material.toneMapped=Je.getTransfer(R.colorSpace)!==cn,(p!==R||f!==R.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,p=R,f=R.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):R&&R.isTexture&&(h===void 0&&(h=new qe(new wa(2,2),new ei({name:"BackgroundMaterial",uniforms:Sr(ys.background.uniforms),vertexShader:ys.background.vertexShader,fragmentShader:ys.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=R,h.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,h.material.toneMapped=Je.getTransfer(R.colorSpace)!==cn,R.matrixAutoUpdate===!0&&R.updateMatrix(),h.material.uniforms.uvTransform.value.copy(R.matrix),(p!==R||f!==R.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,p=R,f=R.version,d=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function v(S,N){S.getRGB(wu,$f(n)),e.buffers.color.setClear(wu.r,wu.g,wu.b,N,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,N=1){o.set(S),a=N,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,v(o,a)},render:_,addToRenderList:g,dispose:y}}function ZM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(F,Z,Q,j,rt){let vt=!1,K=f(F,j,Q,Z);r!==K&&(r=K,c(r.object)),vt=m(F,j,Q,rt),vt&&_(F,j,Q,rt),rt!==null&&t.update(rt,n.ELEMENT_ARRAY_BUFFER),(vt||o)&&(o=!1,R(F,Z,Q,j),rt!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(rt).buffer))}function h(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function p(F){return n.deleteVertexArray(F)}function f(F,Z,Q,j){let rt=j.wireframe===!0,vt=i[Z.id];vt===void 0&&(vt={},i[Z.id]=vt);let K=F.isInstancedMesh===!0?F.id:0,ft=vt[K];ft===void 0&&(ft={},vt[K]=ft);let nt=ft[Q.id];nt===void 0&&(nt={},ft[Q.id]=nt);let it=nt[rt];return it===void 0&&(it=d(h()),nt[rt]=it),it}function d(F){let Z=[],Q=[],j=[];for(let rt=0;rt<e;rt++)Z[rt]=0,Q[rt]=0,j[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:Q,attributeDivisors:j,object:F,attributes:{},index:null}}function m(F,Z,Q,j){let rt=r.attributes,vt=Z.attributes,K=0,ft=Q.getAttributes();for(let nt in ft)if(ft[nt].location>=0){let xt=rt[nt],Dt=vt[nt];if(Dt===void 0&&(nt==="instanceMatrix"&&F.instanceMatrix&&(Dt=F.instanceMatrix),nt==="instanceColor"&&F.instanceColor&&(Dt=F.instanceColor)),xt===void 0||xt.attribute!==Dt||Dt&&xt.data!==Dt.data)return!0;K++}return r.attributesNum!==K||r.index!==j}function _(F,Z,Q,j){let rt={},vt=Z.attributes,K=0,ft=Q.getAttributes();for(let nt in ft)if(ft[nt].location>=0){let xt=vt[nt];xt===void 0&&(nt==="instanceMatrix"&&F.instanceMatrix&&(xt=F.instanceMatrix),nt==="instanceColor"&&F.instanceColor&&(xt=F.instanceColor));let Dt={};Dt.attribute=xt,xt&&xt.data&&(Dt.data=xt.data),rt[nt]=Dt,K++}r.attributes=rt,r.attributesNum=K,r.index=j}function g(){let F=r.newAttributes;for(let Z=0,Q=F.length;Z<Q;Z++)F[Z]=0}function v(F){y(F,0)}function y(F,Z){let Q=r.newAttributes,j=r.enabledAttributes,rt=r.attributeDivisors;Q[F]=1,j[F]===0&&(n.enableVertexAttribArray(F),j[F]=1),rt[F]!==Z&&(n.vertexAttribDivisor(F,Z),rt[F]=Z)}function S(){let F=r.newAttributes,Z=r.enabledAttributes;for(let Q=0,j=Z.length;Q<j;Q++)Z[Q]!==F[Q]&&(n.disableVertexAttribArray(Q),Z[Q]=0)}function N(F,Z,Q,j,rt,vt,K){K===!0?n.vertexAttribIPointer(F,Z,Q,rt,vt):n.vertexAttribPointer(F,Z,Q,j,rt,vt)}function R(F,Z,Q,j){g();let rt=j.attributes,vt=Q.getAttributes(),K=Z.defaultAttributeValues;for(let ft in vt){let nt=vt[ft];if(nt.location>=0){let it=rt[ft];if(it===void 0&&(ft==="instanceMatrix"&&F.instanceMatrix&&(it=F.instanceMatrix),ft==="instanceColor"&&F.instanceColor&&(it=F.instanceColor)),it!==void 0){let xt=it.normalized,Dt=it.itemSize,Ot=t.get(it);if(Ot===void 0)continue;let pe=Ot.buffer,qt=Ot.type,ce=Ot.bytesPerElement,at=qt===n.INT||qt===n.UNSIGNED_INT||it.gpuType===Bc;if(it.isInterleavedBufferAttribute){let st=it.data,gt=st.stride,St=it.offset;if(st.isInstancedInterleavedBuffer){for(let pt=0;pt<nt.locationSize;pt++)y(nt.location+pt,st.meshPerAttribute);F.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let pt=0;pt<nt.locationSize;pt++)v(nt.location+pt);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let pt=0;pt<nt.locationSize;pt++)N(nt.location+pt,Dt/nt.locationSize,qt,xt,gt*ce,(St+Dt/nt.locationSize*pt)*ce,at)}else{if(it.isInstancedBufferAttribute){for(let st=0;st<nt.locationSize;st++)y(nt.location+st,it.meshPerAttribute);F.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let st=0;st<nt.locationSize;st++)v(nt.location+st);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let st=0;st<nt.locationSize;st++)N(nt.location+st,Dt/nt.locationSize,qt,xt,Dt*ce,Dt/nt.locationSize*st*ce,at)}}else if(K!==void 0){let xt=K[ft];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(nt.location,xt);break;case 3:n.vertexAttrib3fv(nt.location,xt);break;case 4:n.vertexAttrib4fv(nt.location,xt);break;default:n.vertexAttrib1fv(nt.location,xt)}}}}S()}function L(){C();for(let F in i){let Z=i[F];for(let Q in Z){let j=Z[Q];for(let rt in j){let vt=j[rt];for(let K in vt)p(vt[K].object),delete vt[K];delete j[rt]}}delete i[F]}}function k(F){if(i[F.id]===void 0)return;let Z=i[F.id];for(let Q in Z){let j=Z[Q];for(let rt in j){let vt=j[rt];for(let K in vt)p(vt[K].object),delete vt[K];delete j[rt]}}delete i[F.id]}function D(F){for(let Z in i){let Q=i[Z];for(let j in Q){let rt=Q[j];if(rt[F.id]===void 0)continue;let vt=rt[F.id];for(let K in vt)p(vt[K].object),delete vt[K];delete rt[F.id]}}}function A(F){for(let Z in i){let Q=i[Z],j=F.isInstancedMesh===!0?F.id:0,rt=Q[j];if(rt!==void 0){for(let vt in rt){let K=rt[vt];for(let ft in K)p(K[ft].object),delete K[ft];delete rt[vt]}delete Q[j],Object.keys(Q).length===0&&delete i[Z]}}}function C(){U(),o=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:U,dispose:L,releaseStatesOfGeometry:k,releaseStatesOfObject:A,releaseStatesOfProgram:D,initAttributes:g,enableAttribute:v,disableUnusedAttributes:S}}function JM(n,t,e){let i;function s(h){i=h}function r(h,c){n.drawArrays(i,h,c),e.update(c,i,1)}function o(h,c,p){p!==0&&(n.drawArraysInstanced(i,h,c,p),e.update(c,i,p))}function a(h,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,p);let d=0;for(let m=0;m<p;m++)d+=c[m];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function KM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Ni&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let A=D===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Ei&&D!==Zi&&!A&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function h(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",p=h(c);p!==c&&(Le("WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),N=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),k=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:v,maxAttributes:y,maxVertexUniforms:S,maxVaryings:N,maxFragmentUniforms:R,maxSamples:L,samples:k}}function QM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Xi,a=new Ve,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||i!==0||s;return s=d,i=f.length,m},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=p(f,d,0)},this.setState=function(f,d,m){let _=f.clippingPlanes,g=f.clipIntersection,v=f.clipShadows,y=n.get(f);if(!s||_===null||_.length===0||r&&!v)r?p(null):c();else{let S=r?0:i,N=S*4,R=y.clippingState||null;h.value=R,R=p(_,d,N,m);for(let L=0;L!==N;++L)R[L]=e[L];y.clippingState=R,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(f,d,m,_){let g=f!==null?f.length:0,v=null;if(g!==0){if(v=h.value,_!==!0||v===null){let y=m+g*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(v===null||v.length<y)&&(v=new Float32Array(y));for(let N=0,R=m;N!==g;++N,R+=4)o.copy(f[N]).applyMatrix4(S,a),o.normal.toArray(v,R),v[R+3]=o.constant}h.value=v,h.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,v}}var wo=4,tS=6,eS=20,nS=256,Oa=new Ra,Ng=new De,nd=null,id=0,sd=0,rd=!1,iS=new ct,wr=new ct,Eu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=iS}=r;nd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),sd=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,s,h,a),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Og(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(nd,id,sd),this._renderer.xr.enabled=rd,t.scissorTest=!1,So(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ir||t.mapping===Mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),sd=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Ji,format:Ni,colorSpace:la,depthBuffer:!1},s=Ug(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ug(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=sS(r)),this._blurMaterial=oS(r,t,e),this._ggxMaterial=rS(r,t,e)}return s}_compileMaterial(t){let e=new qe(new Dn,t);this._renderer.compile(e,Oa)}_sceneToCubeUV(t,e,i,s,r){let h=new Qn(90,1,e,i),c=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(Ng),f.toneMapping=Yi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new qe(new on,new Bn({name:"PMREM.Background",side:hi,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,v=g.material,y=!1,S=t.background;S?S.isColor&&(v.color.copy(S),t.background=null,y=!0):(v.color.copy(Ng),y=!0);for(let N=0;N<6;N++){let R=N%3;R===0?(h.up.set(0,c[N],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+p[N],r.y,r.z)):R===1?(h.up.set(0,0,c[N]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+p[N],r.z)):(h.up.set(0,c[N],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+p[N]));let L=this._cubeSize;So(s,R*L,N>2?L:0,L,L),f.setRenderTarget(s),y&&f.render(g,h),f.render(t,h)}f.toneMapping=m,f.autoClear=d,t.background=S}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ir||t.mapping===Mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Og()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let h=this._cubeSize;So(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(o,Oa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let h=o.uniforms,c=i/(this._lodMeshes.length-1),p=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-p*p),d=c*1.25,m=f*d,{_lodMax:_}=this,g=this._sizeLods[i],v=3*g*(i>_-wo?i-_+wo:0),y=4*(this._cubeSize-g);h.envMap.value=t.texture,h.roughness.value=m,h.mipInt.value=_-e,So(r,v,y,3*g,2*g),s.setRenderTarget(r),s.render(a,Oa),h.envMap.value=r.texture,h.roughness.value=0,h.mipInt.value=_-i,So(t,v,y,3*g,2*g),s.setRenderTarget(t),s.render(a,Oa)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,h=this._lodMeshes[s];h.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let p=this._sizeLods[s],f=3*p*(s>this._lodMax-wo?s-this._lodMax+wo:0),d=4*(this._cubeSize-p);So(e,f,d,3*p,2*p),o.setRenderTarget(e),o.render(h,Oa)}};function sS(n){let t=[],e=[],i=n,s=n-wo+1+tS;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),h=-a,c=1+a,p=[h,h,c,h,c,c,h,h,c,c,h,c],f=6,d=6,m=3,_=new Float32Array(m*d*f),g=new Float32Array(m*d*f);for(let y=0;y<f;y++){let S=y%3*2/3-1,N=y>2?0:-1,R=[S,N,0,S+2/3,N,0,S+2/3,N+1,0,S,N,0,S+2/3,N+1,0,S,N+1,0];_.set(R,m*d*y);for(let L=0;L<d;L++){let k=p[L*2]*2-1,D=p[L*2+1]*2-1;y===0?wr.set(1,D,k):y===1?wr.set(-k,1,-D):y===2?wr.set(-k,D,1):y===3?wr.set(-1,D,-k):y===4?wr.set(-k,-1,D):wr.set(k,D,-1),wr.toArray(g,(y*d+L)*m)}}let v=new Dn;v.setAttribute("position",new Tn(_,m)),v.setAttribute("outputDirection",new Tn(g,m)),e.push(new qe(v,null)),i>wo&&i--}return{lodMeshes:e,sizeLods:t}}function Ug(n,t,e){let i=new xi(n,t,e);return i.texture.mapping=Ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function So(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function rS(n,t,e){return new ei({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:nS,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Cu(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function oS(n,t,e){return new ei({name:"SphericalGaussianBlur",defines:{SAMPLES:eS,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Cu(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Fg(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cu(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Og(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Cu(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Tu=class extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ba(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:ms});r.uniforms.tEquirect.value=e;let o=new qe(s,r),a=e.minFilter;return e.minFilter===sr&&(e.minFilter=Fn),new kc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function aS(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Fc||m===Oc)if(t.has(d)){let _=t.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let g=new Tu(_.height);return g.fromEquirectangularTexture(n,d),t.set(d,g),d.addEventListener("dispose",c),a(g.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let m=d.mapping,_=m===Fc||m===Oc,g=m===ir||m===Mr;if(_||g){let v=e.get(d),y=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new Eu(n)),v=_?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{let S=d.image;return _&&S&&S.height>0||g&&S&&h(S)?(i===null&&(i=new Eu(n)),v=_?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",p),v.texture):null}}}return d}function a(d,m){return m===Fc?d.mapping=ir:m===Oc&&(d.mapping=Mr),d}function h(d){let m=0,_=6;for(let g=0;g<_;g++)d[g]!==void 0&&m++;return m===_}function c(d){let m=d.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function p(d){let m=d.target;m.removeEventListener("dispose",p);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function lS(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&vr("WebGLRenderer: "+i+" extension not supported."),s}}}function cS(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function h(f){let d=f.attributes;for(let m in d)t.update(d[m],n.ARRAY_BUFFER)}function c(f){let d=[],m=f.index,_=f.attributes.position,g=0;if(_===void 0)return;if(m!==null){let S=m.array;g=m.version;for(let N=0,R=S.length;N<R;N+=3){let L=S[N+0],k=S[N+1],D=S[N+2];d.push(L,k,k,D,D,L)}}else{let S=_.array;g=_.version;for(let N=0,R=S.length/3-1;N<R;N+=3){let L=N+0,k=N+1,D=N+2;d.push(L,k,k,D,D,L)}}let v=new(_.count>=65535?ya:ga)(d,1);v.version=g;let y=r.get(f);y&&t.remove(y),r.set(f,v)}function p(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:h,getWireframeAttribute:p}}function uS(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),e.update(d,i,m))}function p(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let v=0;v<m;v++)g+=d[v];e.update(g,i,1)}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=p}function hS(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fS(n,t,e){let i=new WeakMap,s=new En;function r(o,a,h){let c=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=p!==void 0?p.length:0,d=i.get(a);if(d===void 0||d.count!==f){let C=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],N=0;m===!0&&(N=1),_===!0&&(N=2),g===!0&&(N=3);let R=a.attributes.position.count*N,L=1;R>t.maxTextureSize&&(L=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let k=new Float32Array(R*L*4*f),D=new da(k,R,L,f);D.type=Zi,D.needsUpdate=!0;let A=N*4;for(let U=0;U<f;U++){let F=v[U],Z=y[U],Q=S[U],j=R*L*4*U;for(let rt=0;rt<F.count;rt++){let vt=rt*A;m===!0&&(s.fromBufferAttribute(F,rt),k[j+vt+0]=s.x,k[j+vt+1]=s.y,k[j+vt+2]=s.z,k[j+vt+3]=0),_===!0&&(s.fromBufferAttribute(Z,rt),k[j+vt+4]=s.x,k[j+vt+5]=s.y,k[j+vt+6]=s.z,k[j+vt+7]=0),g===!0&&(s.fromBufferAttribute(Q,rt),k[j+vt+8]=s.x,k[j+vt+9]=s.y,k[j+vt+10]=s.z,k[j+vt+11]=Q.itemSize===4?s.w:1)}}d={count:f,texture:D,size:new Xe(R,L)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];let _=a.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",_),h.getUniforms().setValue(n,"morphTargetInfluences",c)}h.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function dS(n,t,e,i,s){let r=new WeakMap;function o(c){let p=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==p&&(t.update(d),r.set(d,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),r.get(c)!==p&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,p))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==p&&(m.update(),r.set(m,p))}return d}function a(){r=new WeakMap}function h(c){let p=c.target;p.removeEventListener("dispose",h),i.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:o,dispose:a}}var pS={[Cf]:"LINEAR_TONE_MAPPING",[If]:"REINHARD_TONE_MAPPING",[Pf]:"CINEON_TONE_MAPPING",[Lf]:"ACES_FILMIC_TONE_MAPPING",[kf]:"AGX_TONE_MAPPING",[Nf]:"NEUTRAL_TONE_MAPPING",[Df]:"CUSTOM_TONE_MAPPING"};function mS(n,t,e,i,s,r){let o=new xi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,h=null,c=new Dn;c.setAttribute("position",new Ln([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ln([0,2,0,0,2,0],2));let p=new bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new qe(c,p),d=new Ra(-1,1,1,-1,0,1),m=null,_=null,g=!1,v,y=null,S=[],N=!1;this.setSize=function(R,L){o.setSize(R,L),a!==null&&a.setSize(R,L),h!==null&&h.setSize(R,L);for(let k=0;k<S.length;k++){let D=S[k];D.setSize&&D.setSize(R,L)}},this.setEffects=function(R){S=R,N=S.length>0&&S[0].isRenderPass===!0;let L=o.width,k=o.height;S.length>0&&a===null&&(a=new xi(L,k,{type:Ji,depthBuffer:!1,stencilBuffer:!1}),h=new xi(L,k,{type:Ji,depthBuffer:!1,stencilBuffer:!1}));for(let D=0;D<S.length;D++){let A=S[D];A.setSize&&A.setSize(L,k)}},this.begin=function(R,L){if(g||R.toneMapping===Yi&&S.length===0)return!1;if(y=L,L!==null){let k=L.width,D=L.height;(o.width!==k||o.height!==D)&&this.setSize(k,D)}return N===!1&&R.setRenderTarget(o),v=R.toneMapping,R.toneMapping=Yi,!0},this.hasRenderPass=function(){return N},this.end=function(R,L){R.toneMapping=v,g=!0;let k=o,D=a;for(let A=0;A<S.length;A++){let C=S[A];C.enabled!==!1&&(C.render(R,D,k,L),C.needsSwap!==!1&&(k=D,D=D===a?h:a))}if(m!==R.outputColorSpace||_!==R.toneMapping){m=R.outputColorSpace,_=R.toneMapping,p.defines={},Je.getTransfer(m)===cn&&(p.defines.SRGB_TRANSFER="");let A=pS[_];A&&(p.defines[A]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=k.texture,R.setRenderTarget(y),R.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),c.dispose(),p.dispose()}}var sy=new $n,ld=new Ks(1,1),ry=new da,oy=new pc,ay=new ba,zg=[],Bg=[],Vg=new Float32Array(16),Hg=new Float32Array(9),Gg=new Float32Array(4);function Eo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=zg[s];if(r===void 0&&(r=new Float32Array(s),zg[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Iu(n,t){let e=Bg[t];e===void 0&&(e=new Int32Array(t),Bg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function gS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function yS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;n.uniform2fv(this.addr,t),Hn(e,t)}}function xS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Vn(e,t))return;n.uniform3fv(this.addr,t),Hn(e,t)}}function _S(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;n.uniform4fv(this.addr,t),Hn(e,t)}}function vS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,i))return;Gg.set(i),n.uniformMatrix2fv(this.addr,!1,Gg),Hn(e,i)}}function bS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,i))return;Hg.set(i),n.uniformMatrix3fv(this.addr,!1,Hg),Hn(e,i)}}function MS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,i))return;Vg.set(i),n.uniformMatrix4fv(this.addr,!1,Vg),Hn(e,i)}}function SS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function wS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;n.uniform2iv(this.addr,t),Hn(e,t)}}function AS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;n.uniform3iv(this.addr,t),Hn(e,t)}}function ES(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;n.uniform4iv(this.addr,t),Hn(e,t)}}function TS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function RS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;n.uniform2uiv(this.addr,t),Hn(e,t)}}function CS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;n.uniform3uiv(this.addr,t),Hn(e,t)}}function IS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;n.uniform4uiv(this.addr,t),Hn(e,t)}}function PS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ld.compareFunction=e.isReversedDepthBuffer()?Su:Mu,r=ld):r=sy,e.setTexture2D(t||r,s)}function LS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||oy,s)}function DS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ay,s)}function kS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ry,s)}function NS(n){switch(n){case 5126:return gS;case 35664:return yS;case 35665:return xS;case 35666:return _S;case 35674:return vS;case 35675:return bS;case 35676:return MS;case 5124:case 35670:return SS;case 35667:case 35671:return wS;case 35668:case 35672:return AS;case 35669:case 35673:return ES;case 5125:return TS;case 36294:return RS;case 36295:return CS;case 36296:return IS;case 35678:case 36198:case 36298:case 36306:case 35682:return PS;case 35679:case 36299:case 36307:return LS;case 35680:case 36300:case 36308:case 36293:return DS;case 36289:case 36303:case 36311:case 36292:return kS}}function US(n,t){n.uniform1fv(this.addr,t)}function FS(n,t){let e=Eo(t,this.size,2);n.uniform2fv(this.addr,e)}function OS(n,t){let e=Eo(t,this.size,3);n.uniform3fv(this.addr,e)}function zS(n,t){let e=Eo(t,this.size,4);n.uniform4fv(this.addr,e)}function BS(n,t){let e=Eo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function VS(n,t){let e=Eo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function HS(n,t){let e=Eo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function GS(n,t){n.uniform1iv(this.addr,t)}function WS(n,t){n.uniform2iv(this.addr,t)}function XS(n,t){n.uniform3iv(this.addr,t)}function qS(n,t){n.uniform4iv(this.addr,t)}function $S(n,t){n.uniform1uiv(this.addr,t)}function YS(n,t){n.uniform2uiv(this.addr,t)}function jS(n,t){n.uniform3uiv(this.addr,t)}function ZS(n,t){n.uniform4uiv(this.addr,t)}function JS(n,t,e){let i=this.cache,s=t.length,r=Iu(e,s);Vn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ld:o=sy;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function KS(n,t,e){let i=this.cache,s=t.length,r=Iu(e,s);Vn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||oy,r[o])}function QS(n,t,e){let i=this.cache,s=t.length,r=Iu(e,s);Vn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ay,r[o])}function tw(n,t,e){let i=this.cache,s=t.length,r=Iu(e,s);Vn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ry,r[o])}function ew(n){switch(n){case 5126:return US;case 35664:return FS;case 35665:return OS;case 35666:return zS;case 35674:return BS;case 35675:return VS;case 35676:return HS;case 5124:case 35670:return GS;case 35667:case 35671:return WS;case 35668:case 35672:return XS;case 35669:case 35673:return qS;case 5125:return $S;case 36294:return YS;case 36295:return jS;case 36296:return ZS;case 35678:case 36198:case 36298:case 36306:case 35682:return JS;case 35679:case 36299:case 36307:return KS;case 35680:case 36300:case 36308:case 36293:return QS;case 36289:case 36303:case 36311:case 36292:return tw}}var cd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=NS(e.type)}},ud=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ew(e.type)}},hd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},od=/(\w+)(\])?(\[|\.)?/g;function Wg(n,t){n.seq.push(t),n.map[t.id]=t}function nw(n,t,e){let i=n.name,s=i.length;for(od.lastIndex=0;;){let r=od.exec(i),o=od.lastIndex,a=r[1],h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===s){Wg(e,c===void 0?new cd(a,n,t):new ud(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new hd(a),Wg(e,f)),e=f}}}var Ao=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),h=t.getUniformLocation(e,a.name);nw(a,h,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],h=i[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Xg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var iw=37297,sw=0;function rw(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var qg=new Ve;function ow(n){Je._getMatrix(qg,Je.workingColorSpace,n);let t=`mat3( ${qg.elements.map(e=>e.toFixed(4))} )`;switch(Je.getTransfer(n)){case ca:return[t,"LinearTransferOETF"];case cn:return[t,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function $g(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+rw(n.getShaderSource(t),a)}else return r}function aw(n,t){let e=ow(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var lw={[Cf]:"Linear",[If]:"Reinhard",[Pf]:"Cineon",[Lf]:"ACESFilmic",[kf]:"AgX",[Nf]:"Neutral",[Df]:"Custom"};function cw(n,t){let e=lw[t];return e===void 0?(Le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Au=new ct;function uw(){Je.getLuminanceCoefficients(Au);let n=Au.x.toFixed(4),t=Au.y.toFixed(4),e=Au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function fw(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dw(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ba(n){return n!==""}function Yg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pw=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(n){return n.replace(pw,gw)}var mw=new Map;function gw(n,t){let e=$e[t];if(e===void 0){let i=mw.get(t);if(i!==void 0)e=$e[i],Le('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return fd(e)}var yw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zg(n){return n.replace(yw,xw)}function xw(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jg(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var _w={[Ca]:"SHADOWMAP_TYPE_PCF",[_o]:"SHADOWMAP_TYPE_VSM"};function vw(n){return _w[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bw={[ir]:"ENVMAP_TYPE_CUBE",[Mr]:"ENVMAP_TYPE_CUBE",[Ia]:"ENVMAP_TYPE_CUBE_UV"};function Mw(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":bw[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Sw={[Mr]:"ENVMAP_MODE_REFRACTION"};function ww(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Sw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Aw={[Rf]:"ENVMAP_BLENDING_MULTIPLY",[pg]:"ENVMAP_BLENDING_MIX",[mg]:"ENVMAP_BLENDING_ADD"};function Ew(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Aw[n.combine]||"ENVMAP_BLENDING_NONE"}function Tw(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Rw(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,h=vw(e),c=Mw(e),p=ww(e),f=Ew(e),d=Tw(e),m=hw(e),_=fw(r),g=s.createProgram(),v,y,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ba).join(`
`),v.length>0&&(v+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ba).join(`
`),y.length>0&&(y+=`
`)):(v=[Jg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),y=[Jg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?$e.tonemapping_pars_fragment:"",e.toneMapping!==Yi?cw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,aw("linearToOutputTexel",e.outputColorSpace),uw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ba).join(`
`)),o=fd(o),o=Yg(o,e),o=jg(o,e),a=fd(a),a=Yg(a,e),a=jg(a,e),o=Zg(o),a=Zg(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,y=["#define varying in",e.glslVersion===qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let N=S+v+o,R=S+y+a,L=Xg(s,s.VERTEX_SHADER,N),k=Xg(s,s.FRAGMENT_SHADER,R);s.attachShader(g,L),s.attachShader(g,k),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function D(F){if(n.debug.checkShaderErrors){let Z=s.getProgramInfoLog(g)||"",Q=s.getShaderInfoLog(L)||"",j=s.getShaderInfoLog(k)||"",rt=Z.trim(),vt=Q.trim(),K=j.trim(),ft=!0,nt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(ft=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,L,k);else{let it=$g(s,L,"vertex"),xt=$g(s,k,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+rt+`
`+it+`
`+xt)}else rt!==""?Le("WebGLProgram: Program Info Log:",rt):(vt===""||K==="")&&(nt=!1);nt&&(F.diagnostics={runnable:ft,programLog:rt,vertexShader:{log:vt,prefix:v},fragmentShader:{log:K,prefix:y}})}s.deleteShader(L),s.deleteShader(k),A=new Ao(s,g),C=dw(s,g)}let A;this.getUniforms=function(){return A===void 0&&D(this),A};let C;this.getAttributes=function(){return C===void 0&&D(this),C};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,iw)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sw++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=L,this.fragmentShader=k,this}var Cw=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pd(t),e.set(t,i)),i}},pd=class{constructor(t){this.id=Cw++,this.code=t,this.usedTimes=0}};function Iw(n){return n===or||n===Ua||n===Fa}function Pw(n,t,e,i,s,r){let o=new pa,a=new dd,h=new Set,c=[],p=new Map,f=i.logarithmicDepthBuffer,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(A){return h.add(A),A===0?"uv":`uv${A}`}function g(A,C,U,F,Z,Q){let j=F.fog,rt=Z.geometry,vt=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,K=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,ft=t.get(A.envMap||vt,K),nt=ft&&ft.mapping===Ia?ft.image.height:null,it=m[A.type];A.precision!==null&&(d=i.getMaxPrecision(A.precision),d!==A.precision&&Le("WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));let xt=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Dt=xt!==void 0?xt.length:0,Ot=0;rt.morphAttributes.position!==void 0&&(Ot=1),rt.morphAttributes.normal!==void 0&&(Ot=2),rt.morphAttributes.color!==void 0&&(Ot=3);let pe,qt,ce,at;if(it){let ze=ys[it];pe=ze.vertexShader,qt=ze.fragmentShader}else{pe=A.vertexShader,qt=A.fragmentShader;let ze=a.getVertexShaderStage(A),We=a.getFragmentShaderStage(A);a.update(A,ze,We),ce=ze.id,at=We.id}let st=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),St=Z.isInstancedMesh===!0,pt=Z.isBatchedMesh===!0,Kt=!!A.map,he=!!A.matcap,le=!!ft,Zt=!!A.aoMap,yt=!!A.lightMap,Wt=!!A.bumpMap&&A.wireframe===!1,se=!!A.normalMap,Ae=!!A.displacementMap,Fe=!!A.emissiveMap,Se=!!A.metalnessMap,Ee=!!A.roughnessMap,tt=A.anisotropy>0,un=A.clearcoat>0,Ge=A.dispersion>0,H=A.retroreflectivity>0,E=A.iridescence>0,ot=A.sheen>0,ht=A.transmission>0,Mt=tt&&!!A.anisotropyMap,Gt=un&&!!A.clearcoatMap,Yt=un&&!!A.clearcoatNormalMap,Et=un&&!!A.clearcoatRoughnessMap,Ct=E&&!!A.iridescenceMap,Qt=E&&!!A.iridescenceThicknessMap,ue=ot&&!!A.sheenColorMap,$t=ot&&!!A.sheenRoughnessMap,te=!!A.specularMap,xe=!!A.specularColorMap,Me=!!A.specularIntensityMap,Oe=ht&&!!A.transmissionMap,et=ht&&!!A.thicknessMap,Jt=!!A.gradientMap,bt=!!A.alphaMap,Ut=A.alphaTest>0,re=!!A.alphaHash,kt=!!A.extensions,ve=Yi;A.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ve=n.toneMapping);let oe={shaderID:it,shaderType:A.type,shaderName:A.name,vertexShader:pe,fragmentShader:qt,defines:A.defines,customVertexShaderID:ce,customFragmentShaderID:at,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:pt,batchingColor:pt&&Z._colorsTexture!==null,instancing:St,instancingColor:St&&Z.instanceColor!==null,instancingMorph:St&&Z.morphTexture!==null,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:Kt,matcap:he,envMap:le,envMapMode:le&&ft.mapping,envMapCubeUVHeight:nt,aoMap:Zt,lightMap:yt,bumpMap:Wt,normalMap:se,displacementMap:Ae,emissiveMap:Fe,normalMapObjectSpace:se&&A.normalMapType===xg,normalMapTangentSpace:se&&A.normalMapType===Wf,packedNormalMap:se&&A.normalMapType===Wf&&Iw(A.normalMap.format),metalnessMap:Se,roughnessMap:Ee,anisotropy:tt,anisotropyMap:Mt,clearcoat:un,clearcoatMap:Gt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:Et,dispersion:Ge,retroreflection:H,iridescence:E,iridescenceMap:Ct,iridescenceThicknessMap:Qt,sheen:ot,sheenColorMap:ue,sheenRoughnessMap:$t,specularMap:te,specularColorMap:xe,specularIntensityMap:Me,transmission:ht,transmissionMap:Oe,thicknessMap:et,gradientMap:Jt,opaque:A.transparent===!1&&A.blending===vo&&A.alphaToCoverage===!1,alphaMap:bt,alphaTest:Ut,alphaHash:re,combine:A.combine,mapUv:Kt&&_(A.map.channel),aoMapUv:Zt&&_(A.aoMap.channel),lightMapUv:yt&&_(A.lightMap.channel),bumpMapUv:Wt&&_(A.bumpMap.channel),normalMapUv:se&&_(A.normalMap.channel),displacementMapUv:Ae&&_(A.displacementMap.channel),emissiveMapUv:Fe&&_(A.emissiveMap.channel),metalnessMapUv:Se&&_(A.metalnessMap.channel),roughnessMapUv:Ee&&_(A.roughnessMap.channel),anisotropyMapUv:Mt&&_(A.anisotropyMap.channel),clearcoatMapUv:Gt&&_(A.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&_(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&_(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(A.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&_(A.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&_(A.sheenColorMap.channel),sheenRoughnessMapUv:$t&&_(A.sheenRoughnessMap.channel),specularMapUv:te&&_(A.specularMap.channel),specularColorMapUv:xe&&_(A.specularColorMap.channel),specularIntensityMapUv:Me&&_(A.specularIntensityMap.channel),transmissionMapUv:Oe&&_(A.transmissionMap.channel),thicknessMapUv:et&&_(A.thicknessMap.channel),alphaMapUv:bt&&_(A.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(se||tt),vertexNormals:!!rt.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!rt.attributes.uv&&(Kt||bt),fog:!!j,useFog:A.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||rt.attributes.normal===void 0&&se===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:rt.attributes.position!==void 0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:Ot,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:Q.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:Kt&&A.map.isVideoTexture===!0&&Je.getTransfer(A.map.colorSpace)===cn,decodeVideoTextureEmissive:Fe&&A.emissiveMap.isVideoTexture===!0&&Je.getTransfer(A.emissiveMap.colorSpace)===cn,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===ki,flipSided:A.side===hi,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:kt&&A.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&A.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return oe.vertexUv1s=h.has(1),oe.vertexUv2s=h.has(2),oe.vertexUv3s=h.has(3),h.clear(),oe}function v(A){let C=[];if(A.shaderID?C.push(A.shaderID):(C.push(A.customVertexShaderID),C.push(A.customFragmentShaderID)),A.defines!==void 0)for(let U in A.defines)C.push(U),C.push(A.defines[U]);return A.isRawShaderMaterial===!1&&(y(C,A),S(C,A),C.push(n.outputColorSpace)),C.push(A.customProgramCacheKey),C.join()}function y(A,C){A.push(C.precision),A.push(C.outputColorSpace),A.push(C.envMapMode),A.push(C.envMapCubeUVHeight),A.push(C.mapUv),A.push(C.alphaMapUv),A.push(C.lightMapUv),A.push(C.aoMapUv),A.push(C.bumpMapUv),A.push(C.normalMapUv),A.push(C.displacementMapUv),A.push(C.emissiveMapUv),A.push(C.metalnessMapUv),A.push(C.roughnessMapUv),A.push(C.anisotropyMapUv),A.push(C.clearcoatMapUv),A.push(C.clearcoatNormalMapUv),A.push(C.clearcoatRoughnessMapUv),A.push(C.iridescenceMapUv),A.push(C.iridescenceThicknessMapUv),A.push(C.sheenColorMapUv),A.push(C.sheenRoughnessMapUv),A.push(C.specularMapUv),A.push(C.specularColorMapUv),A.push(C.specularIntensityMapUv),A.push(C.transmissionMapUv),A.push(C.thicknessMapUv),A.push(C.combine),A.push(C.fogExp2),A.push(C.sizeAttenuation),A.push(C.morphTargetsCount),A.push(C.morphAttributeCount),A.push(C.numSunLights),A.push(C.numDirLights),A.push(C.numPointLights),A.push(C.numSpotLights),A.push(C.numSpotLightMaps),A.push(C.numHemiLights),A.push(C.numRectAreaLights),A.push(C.numSunLightShadows),A.push(C.numDirLightShadows),A.push(C.numPointLightShadows),A.push(C.numSpotLightShadows),A.push(C.numSpotLightShadowsWithMaps),A.push(C.numLightProbes),A.push(C.shadowMapType),A.push(C.toneMapping),A.push(C.numClippingPlanes),A.push(C.numClipIntersection),A.push(C.depthPacking)}function S(A,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),A.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),A.push(o.mask)}function N(A){let C=m[A.type],U;if(C){let F=ys[C];U=Lg.clone(F.uniforms)}else U=A.uniforms;return U}function R(A,C){let U=p.get(C);return U!==void 0?++U.usedTimes:(U=new Rw(n,C,A,s),c.push(U),p.set(C,U)),U}function L(A){if(--A.usedTimes===0){let C=c.indexOf(A);c[C]=c[c.length-1],c.pop(),p.delete(A.cacheKey),A.destroy()}}function k(A){a.remove(A)}function D(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:N,acquireProgram:R,releaseProgram:L,releaseShaderCache:k,programs:c,dispose:D}}function Lw(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,h){n.get(o)[a]=h}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Dw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Kg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Qg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,_,g,v,y){let S=n[t];return S===void 0?(S={id:d.id,object:d,geometry:m,material:_,materialVariant:o(d),groupOrder:g,renderOrder:d.renderOrder,z:v,group:y},n[t]=S):(S.id=d.id,S.object=d,S.geometry=m,S.material=_,S.materialVariant=o(d),S.groupOrder=g,S.renderOrder=d.renderOrder,S.z=v,S.group=y),t++,S}function h(d,m,_,g,v,y,S){S.reversedDepth===!0&&(v=-v);let N=a(d,m,_,g,v,y);_.transmission>0?i.push(N):_.transparent===!0?s.push(N):e.push(N)}function c(d,m,_,g,v,y){let S=a(d,m,_,g,v,y);_.transmission>0?i.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function p(d,m){e.length>1&&e.sort(d||Dw),i.length>1&&i.sort(m||Kg),s.length>1&&s.sort(m||Kg)}function f(){for(let d=t,m=n.length;d<m;d++){let _=n[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:h,unshift:c,finish:f,sort:p}}function kw(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Qg,n.set(i,[o])):s>=r.length?(o=new Qg,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Nw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new ct,color:new De};break;case"SpotLight":e={position:new ct,direction:new ct,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ct,color:new De,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ct,skyColor:new De,groundColor:new De};break;case"RectAreaLight":e={color:new De,position:new ct,halfWidth:new ct,halfHeight:new ct};break}return n[t.id]=e,e}}}function Uw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Fw=0;function Ow(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function zw(n){let t=new Nw,e=Uw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ct);let s=new ct,r=new Sn,o=new Sn;function a(c){let p=0,f=0,d=0;for(let Z=0;Z<9;Z++)i.probe[Z].set(0,0,0);let m=0,_=0,g=0,v=0,y=0,S=0,N=0,R=0,L=0,k=0,D=0,A=0,C=0,U=0;c.sort(Ow);for(let Z=0,Q=c.length;Z<Q;Z++){let j=c[Z],rt=j.color,vt=j.intensity,K=j.distance,ft=null;if(j.shadow&&j.shadow.map&&(j.shadow.map.texture.format===or?ft=j.shadow.map.texture:ft=j.shadow.map.depthTexture||j.shadow.map.texture),j.isAmbientLight)p+=rt.r*vt,f+=rt.g*vt,d+=rt.b*vt;else if(j.isLightProbe){for(let nt=0;nt<9;nt++)i.probe[nt].addScaledVector(j.sh.coefficients[nt],vt);U++}else if(j.isSunLight){let nt=t.get(j);if(nt.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let it=j.shadow,xt=e.get(j);xt.shadowIntensity=it.intensity,xt.shadowBias=it.bias,xt.shadowNormalBias=it.normalBias,xt.shadowRadius=it.radius,xt.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),i.sunShadow[_]=xt,i.sunShadowMap[_]=ft;let Dt=it.getViewportCount();for(let Ot=0;Ot<Dt;Ot++)i.sunShadowMatrix[g+Ot]=it.getMatrix(Ot),i.sunShadowCascade[g+Ot]=it._cascadeData[Ot];g+=Dt,_++}i.sun[m]=nt,m++}else if(j.isDirectionalLight){let nt=t.get(j);if(nt.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let it=j.shadow,xt=e.get(j);xt.shadowIntensity=it.intensity,xt.shadowBias=it.bias,xt.shadowNormalBias=it.normalBias,xt.shadowRadius=it.radius,xt.shadowMapSize=it.mapSize,i.directionalShadow[v]=xt,i.directionalShadowMap[v]=ft,i.directionalShadowMatrix[v]=j.shadow.matrix,L++}i.directional[v]=nt,v++}else if(j.isSpotLight){let nt=t.get(j);nt.position.setFromMatrixPosition(j.matrixWorld),nt.color.copy(rt).multiplyScalar(vt),nt.distance=K,nt.coneCos=Math.cos(j.angle),nt.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),nt.decay=j.decay,i.spot[S]=nt;let it=j.shadow;if(j.map&&(i.spotLightMap[A]=j.map,A++,it.updateMatrices(j),j.castShadow&&C++),i.spotLightMatrix[S]=it.matrix,j.castShadow){let xt=e.get(j);xt.shadowIntensity=it.intensity,xt.shadowBias=it.bias,xt.shadowNormalBias=it.normalBias,xt.shadowRadius=it.radius,xt.shadowMapSize=it.mapSize,i.spotShadow[S]=xt,i.spotShadowMap[S]=ft,D++}S++}else if(j.isRectAreaLight){let nt=t.get(j);nt.color.copy(rt).multiplyScalar(vt),nt.halfWidth.set(j.width*.5,0,0),nt.halfHeight.set(0,j.height*.5,0),i.rectArea[N]=nt,N++}else if(j.isPointLight){let nt=t.get(j);if(nt.color.copy(j.color).multiplyScalar(j.intensity),nt.distance=j.distance,nt.decay=j.decay,j.castShadow){let it=j.shadow,xt=e.get(j);xt.shadowIntensity=it.intensity,xt.shadowBias=it.bias,xt.shadowNormalBias=it.normalBias,xt.shadowRadius=it.radius,xt.shadowMapSize=it.mapSize,xt.shadowCameraNear=it.camera.near,xt.shadowCameraFar=it.camera.far,i.pointShadow[y]=xt,i.pointShadowMap[y]=ft,i.pointShadowMatrix[y]=j.shadow.matrix,k++}i.point[y]=nt,y++}else if(j.isHemisphereLight){let nt=t.get(j);nt.skyColor.copy(j.color).multiplyScalar(vt),nt.groundColor.copy(j.groundColor).multiplyScalar(vt),i.hemi[R]=nt,R++}}N>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=f,i.ambient[2]=d;let F=i.hash;(F.sunLength!==m||F.directionalLength!==v||F.pointLength!==y||F.spotLength!==S||F.rectAreaLength!==N||F.hemiLength!==R||F.numSunShadows!==_||F.numDirectionalShadows!==L||F.numPointShadows!==k||F.numSpotShadows!==D||F.numSpotMaps!==A||F.numLightProbes!==U)&&(i.sun.length=m,i.directional.length=v,i.spot.length=S,i.rectArea.length=N,i.point.length=y,i.hemi.length=R,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=k,i.pointShadowMap.length=k,i.pointShadowMatrix.length=k,i.spotShadow.length=D,i.spotShadowMap.length=D,i.spotLightMatrix.length=D+A-C,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=U,F.sunLength=m,F.directionalLength=v,F.pointLength=y,F.spotLength=S,F.rectAreaLength=N,F.hemiLength=R,F.numSunShadows=_,F.numDirectionalShadows=L,F.numPointShadows=k,F.numSpotShadows=D,F.numSpotMaps=A,F.numLightProbes=U,i.version=Fw++)}function h(c,p){let f=0,d=0,m=0,_=0,g=0,v=0,y=p.matrixWorldInverse;for(let S=0,N=c.length;S<N;S++){let R=c[S];if(R.isSunLight){let L=i.sun[f];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(y),f++}else if(R.isDirectionalLight){let L=i.directional[d];L.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(y),d++}else if(R.isSpotLight){let L=i.spot[_];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(y),L.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(y),_++}else if(R.isRectAreaLight){let L=i.rectArea[g];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(y),o.identity(),r.copy(R.matrixWorld),r.premultiply(y),o.extractRotation(r),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),g++}else if(R.isPointLight){let L=i.point[m];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(y),m++}else if(R.isHemisphereLight){let L=i.hemi[v];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(y),v++}}}return{setup:a,setupView:h,state:i}}function ty(n){let t=new zw(n),e=[],i=[],s=[];function r(d){f.camera=d,e.length=0,i.length=0,s.length=0}function o(d){e.push(d)}function a(d){i.push(d)}function h(d){s.push(d)}function c(){t.setup(e)}function p(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:p,pushLight:o,pushShadow:a,pushLightProbeGrid:h}}function Bw(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ty(n),t.set(s,[a])):r>=o.length?(a=new ty(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Vw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hw=`uniform sampler2D shadow_pass;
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
}`,Gw=[new ct(1,0,0),new ct(-1,0,0),new ct(0,1,0),new ct(0,-1,0),new ct(0,0,1),new ct(0,0,-1)],Ww=[new ct(0,-1,0),new ct(0,-1,0),new ct(0,0,1),new ct(0,0,-1),new ct(0,-1,0),new ct(0,-1,0)],ey=new Sn,za=new ct,ad=new ct;function Xw(n,t,e){let i=new _a,s=new Xe,r=new Xe,o=new En,a=new Mc,h=new Sc,c={},p=e.maxTextureSize,f={[nr]:hi,[hi]:nr,[ki]:ki},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:Vw,fragmentShader:Hw}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new Dn;_.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new qe(_,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ca;let y=this.type;this.render=function(k,D,A){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||k.length===0)return;this.type===j0&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ca);let C=n.getRenderTarget(),U=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(ms),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let Q=y!==this.type;Q&&D.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(rt=>rt.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,rt=k.length;j<rt;j++){let vt=k[j],K=vt.shadow;if(K===void 0){Le("WebGLShadowMap:",vt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ft=K.getFrameExtents();s.multiply(ft),r.copy(K.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/ft.x),s.x=r.x*ft.x,K.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/ft.y),s.y=r.y*ft.y,K.mapSize.y=r.y));let nt=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=nt,K.map===null||Q===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===_o){if(vt.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new xi(s.x,s.y,{format:or,type:Ji,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),K.map.texture.name=vt.name+".shadowMap",K.map.depthTexture=new Ks(s.x,s.y,Zi),K.map.depthTexture.name=vt.name+".shadowMapDepth",K.map.depthTexture.format=hs,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Wn,K.map.depthTexture.magFilter=Wn}else vt.isPointLight?(K.map=new Tu(s.x),K.map.depthTexture=new vc(s.x,ji)):(K.map=new xi(s.x,s.y),K.map.depthTexture=new Ks(s.x,s.y,ji)),K.map.depthTexture.name=vt.name+".shadowMap",K.map.depthTexture.format=hs,this.type===Ca?(K.map.depthTexture.compareFunction=nt?Su:Mu,K.map.depthTexture.minFilter=Fn,K.map.depthTexture.magFilter=Fn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Wn,K.map.depthTexture.magFilter=Wn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let it=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();vt.isPointLight!==!0&&K.updateMatrices(vt,A);for(let xt=0;xt<it;xt++){let Dt=K.getCamera(xt);if(vt.isPointLight){let Ot=K.camera,pe=K.matrix,qt=vt.distance||Ot.far;qt!==Ot.far&&(Ot.far=qt,Ot.updateProjectionMatrix()),za.setFromMatrixPosition(vt.matrixWorld),Ot.position.copy(za),ad.copy(Ot.position),ad.add(Gw[xt]),Ot.up.copy(Ww[xt]),Ot.lookAt(ad),Ot.updateMatrixWorld(),pe.makeTranslation(-za.x,-za.y,-za.z),ey.multiplyMatrices(Ot.projectionMatrix,Ot.matrixWorldInverse),K._frustum.setFromProjectionMatrix(ey,Ot.coordinateSystem,Ot.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,xt),n.clear();else{xt===0&&(n.setRenderTarget(K.map),n.clear());let Ot=K.getViewport(xt);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),Z.viewport(o)}i=K.getFrustum(xt),R(D,A,Dt,vt,this.type)}K.isPointLightShadow!==!0&&this.type===_o&&S(K,A),K.needsUpdate=!1}y=this.type,v.needsUpdate=!1,n.setRenderTarget(C,U,F)};function S(k,D){let A=t.update(g);d.defines.VSM_SAMPLES!==k.blurSamples&&(d.defines.VSM_SAMPLES=k.blurSamples,m.defines.VSM_SAMPLES=k.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),k.mapPass===null?k.mapPass=new xi(s.x,s.y,{format:or,type:Ji}):(k.mapPass.width!==k.map.width||k.mapPass.height!==k.map.height)&&k.mapPass.setSize(k.map.width,k.map.height),d.uniforms.shadow_pass.value=k.map.depthTexture,d.uniforms.resolution.value.set(k.map.width,k.map.height),d.uniforms.radius.value=k.radius,n.setRenderTarget(k.mapPass),n.clear(),n.renderBufferDirect(D,null,A,d,g,null),m.uniforms.shadow_pass.value=k.mapPass.texture,m.uniforms.resolution.value.set(k.map.width,k.map.height),m.uniforms.radius.value=k.radius,n.setRenderTarget(k.map),n.clear(),n.renderBufferDirect(D,null,A,m,g,null)}function N(k,D,A,C){let U=null,F=A.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(F!==void 0)U=F;else if(U=A.isPointLight===!0?h:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let Z=U.uuid,Q=D.uuid,j=c[Z];j===void 0&&(j={},c[Z]=j);let rt=j[Q];rt===void 0&&(rt=U.clone(),j[Q]=rt,D.addEventListener("dispose",L)),U=rt}if(U.visible=D.visible,U.wireframe=D.wireframe,C===_o?U.side=D.shadowSide!==null?D.shadowSide:D.side:U.side=D.shadowSide!==null?D.shadowSide:f[D.side],U.alphaMap=D.alphaMap,U.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,U.map=D.map,U.clipShadows=D.clipShadows,U.clippingPlanes=D.clippingPlanes,U.clipIntersection=D.clipIntersection,U.displacementMap=D.displacementMap,U.displacementScale=D.displacementScale,U.displacementBias=D.displacementBias,U.wireframeLinewidth=D.wireframeLinewidth,U.linewidth=D.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let Z=n.properties.get(U);Z.light=A}return U}function R(k,D,A,C,U){if(k.visible===!1)return;if(k.layers.test(D.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&U===_o)&&(!k.frustumCulled||k.intersectsFrustum(i))){k.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,k.matrixWorld);let Q=t.update(k),j=k.material;if(Array.isArray(j)){let rt=Q.groups;for(let vt=0,K=rt.length;vt<K;vt++){let ft=rt[vt],nt=j[ft.materialIndex];if(nt&&nt.visible){let it=N(k,nt,C,U);k.onBeforeShadow(n,k,D,A,Q,it,ft),n.renderBufferDirect(A,null,Q,it,k,ft),k.onAfterShadow(n,k,D,A,Q,it,ft)}}}else if(j.visible){let rt=N(k,j,C,U);k.onBeforeShadow(n,k,D,A,Q,rt,null),n.renderBufferDirect(A,null,Q,rt,k,null),k.onAfterShadow(n,k,D,A,Q,rt,null)}}let Z=k.children;for(let Q=0,j=Z.length;Q<j;Q++)R(Z[Q],D,A,C,U)}function L(k){k.target.removeEventListener("dispose",L);for(let A in c){let C=c[A],U=k.target.uuid;U in C&&(C[U].dispose(),delete C[U])}}}function qw(n,t){function e(){let et=!1,Jt=new En,bt=null,Ut=new En(0,0,0,0);return{setMask:function(re){bt!==re&&!et&&(n.colorMask(re,re,re,re),bt=re)},setLocked:function(re){et=re},setClear:function(re,kt,ve,oe,ze){ze===!0&&(re*=oe,kt*=oe,ve*=oe),Jt.set(re,kt,ve,oe),Ut.equals(Jt)===!1&&(n.clearColor(re,kt,ve,oe),Ut.copy(Jt))},reset:function(){et=!1,bt=null,Ut.set(-1,0,0,0)}}}function i(){let et=!1,Jt=!1,bt=null,Ut=null,re=null;return{setReversed:function(kt){if(Jt!==kt){let ve=t.get("EXT_clip_control");kt?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),Jt=kt;let oe=re;re=null,this.setClear(oe)}},getReversed:function(){return Jt},setTest:function(kt){kt?st(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(kt){bt!==kt&&!et&&(n.depthMask(kt),bt=kt)},setFunc:function(kt){if(Jt&&(kt=Cg[kt]),Ut!==kt){switch(kt){case ec:n.depthFunc(n.NEVER);break;case nc:n.depthFunc(n.ALWAYS);break;case ic:n.depthFunc(n.LESS);break;case ho:n.depthFunc(n.LEQUAL);break;case sc:n.depthFunc(n.EQUAL);break;case rc:n.depthFunc(n.GEQUAL);break;case oc:n.depthFunc(n.GREATER);break;case ac:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ut=kt}},setLocked:function(kt){et=kt},setClear:function(kt){re!==kt&&(re=kt,Jt&&(kt=1-kt),n.clearDepth(kt))},reset:function(){et=!1,bt=null,Ut=null,re=null,Jt=!1}}}function s(){let et=!1,Jt=null,bt=null,Ut=null,re=null,kt=null,ve=null,oe=null,ze=null;return{setTest:function(We){et||(We?st(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(We){Jt!==We&&!et&&(n.stencilMask(We),Jt=We)},setFunc:function(We,kn,On){(bt!==We||Ut!==kn||re!==On)&&(n.stencilFunc(We,kn,On),bt=We,Ut=kn,re=On)},setOp:function(We,kn,On){(kt!==We||ve!==kn||oe!==On)&&(n.stencilOp(We,kn,On),kt=We,ve=kn,oe=On)},setLocked:function(We){et=We},setClear:function(We){ze!==We&&(n.clearStencil(We),ze=We)},reset:function(){et=!1,Jt=null,bt=null,Ut=null,re=null,kt=null,ve=null,oe=null,ze=null}}}let r=new e,o=new i,a=new s,h=new WeakMap,c=new WeakMap,p={},f={},d={},m=new WeakMap,_=[],g=null,v=!1,y=null,S=null,N=null,R=null,L=null,k=null,D=null,A=new De(0,0,0),C=0,U=!1,F=null,Z=null,Q=null,j=null,rt=null,vt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ft=0,nt=n.getParameter(n.VERSION);nt.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(nt)[1]),K=ft>=1):nt.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),K=ft>=2);let it=null,xt={},Dt=n.getParameter(n.SCISSOR_BOX),Ot=n.getParameter(n.VIEWPORT),pe=new En().fromArray(Dt),qt=new En().fromArray(Ot);function ce(et,Jt,bt,Ut){let re=new Uint8Array(4),kt=n.createTexture();n.bindTexture(et,kt),n.texParameteri(et,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(et,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ve=0;ve<bt;ve++)et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?n.texImage3D(Jt,0,n.RGBA,1,1,Ut,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(Jt+ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return kt}let at={};at[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),at[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),at[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(n.DEPTH_TEST),o.setFunc(ho),Wt(!1),se(Mf),st(n.CULL_FACE),Zt(ms);function st(et){p[et]!==!0&&(n.enable(et),p[et]=!0)}function gt(et){p[et]!==!1&&(n.disable(et),p[et]=!1)}function St(et,Jt){return d[et]!==Jt?(n.bindFramebuffer(et,Jt),d[et]=Jt,et===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Jt),et===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Jt),!0):!1}function pt(et,Jt){let bt=_,Ut=!1;if(et){bt=m.get(Jt),bt===void 0&&(bt=[],m.set(Jt,bt));let re=et.textures;if(bt.length!==re.length||bt[0]!==n.COLOR_ATTACHMENT0){for(let kt=0,ve=re.length;kt<ve;kt++)bt[kt]=n.COLOR_ATTACHMENT0+kt;bt.length=re.length,Ut=!0}}else bt[0]!==n.BACK&&(bt[0]=n.BACK,Ut=!0);Ut&&n.drawBuffers(bt)}function Kt(et){return g!==et?(n.useProgram(et),g=et,!0):!1}let he={[br]:n.FUNC_ADD,[J0]:n.FUNC_SUBTRACT,[K0]:n.FUNC_REVERSE_SUBTRACT};he[Q0]=n.MIN,he[tg]=n.MAX;let le={[eg]:n.ZERO,[ng]:n.ONE,[ig]:n.SRC_COLOR,[Ef]:n.SRC_ALPHA,[cg]:n.SRC_ALPHA_SATURATE,[ag]:n.DST_COLOR,[rg]:n.DST_ALPHA,[sg]:n.ONE_MINUS_SRC_COLOR,[Tf]:n.ONE_MINUS_SRC_ALPHA,[lg]:n.ONE_MINUS_DST_COLOR,[og]:n.ONE_MINUS_DST_ALPHA,[ug]:n.CONSTANT_COLOR,[hg]:n.ONE_MINUS_CONSTANT_COLOR,[fg]:n.CONSTANT_ALPHA,[dg]:n.ONE_MINUS_CONSTANT_ALPHA};function Zt(et,Jt,bt,Ut,re,kt,ve,oe,ze,We){if(et===ms){v===!0&&(gt(n.BLEND),v=!1);return}if(v===!1&&(st(n.BLEND),v=!0),et!==Z0){if(et!==y||We!==U){if((S!==br||L!==br)&&(n.blendEquation(n.FUNC_ADD),S=br,L=br),We)switch(et){case vo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sf:n.blendFunc(n.ONE,n.ONE);break;case wf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Af:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ue("WebGLState: Invalid blending: ",et);break}else switch(et){case vo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wf:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Af:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",et);break}N=null,R=null,k=null,D=null,A.set(0,0,0),C=0,y=et,U=We}return}re=re||Jt,kt=kt||bt,ve=ve||Ut,(Jt!==S||re!==L)&&(n.blendEquationSeparate(he[Jt],he[re]),S=Jt,L=re),(bt!==N||Ut!==R||kt!==k||ve!==D)&&(n.blendFuncSeparate(le[bt],le[Ut],le[kt],le[ve]),N=bt,R=Ut,k=kt,D=ve),(oe.equals(A)===!1||ze!==C)&&(n.blendColor(oe.r,oe.g,oe.b,ze),A.copy(oe),C=ze),y=et,U=!1}function yt(et,Jt){et.side===ki?gt(n.CULL_FACE):st(n.CULL_FACE);let bt=et.side===hi;Jt&&(bt=!bt),Wt(bt),et.blending===vo&&et.transparent===!1?Zt(ms):Zt(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),o.setFunc(et.depthFunc),o.setTest(et.depthTest),o.setMask(et.depthWrite),r.setMask(et.colorWrite);let Ut=et.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(et.stencilWriteMask),a.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),a.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),Fe(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(et){F!==et&&(et?n.frontFace(n.CW):n.frontFace(n.CCW),F=et)}function se(et){et!==$0?(st(n.CULL_FACE),et!==Z&&(et===Mf?n.cullFace(n.BACK):et===Y0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),Z=et}function Ae(et){et!==Q&&(K&&n.lineWidth(et),Q=et)}function Fe(et,Jt,bt){et?(st(n.POLYGON_OFFSET_FILL),(j!==Jt||rt!==bt)&&(j=Jt,rt=bt,o.getReversed()&&(Jt=-Jt),n.polygonOffset(Jt,bt))):gt(n.POLYGON_OFFSET_FILL)}function Se(et){et?st(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function Ee(et){et===void 0&&(et=n.TEXTURE0+vt-1),it!==et&&(n.activeTexture(et),it=et)}function tt(et,Jt,bt){bt===void 0&&(it===null?bt=n.TEXTURE0+vt-1:bt=it);let Ut=xt[bt];Ut===void 0&&(Ut={type:void 0,texture:void 0},xt[bt]=Ut),(Ut.type!==et||Ut.texture!==Jt)&&(it!==bt&&(n.activeTexture(bt),it=bt),n.bindTexture(et,Jt||at[et]),Ut.type=et,Ut.texture=Jt)}function un(){let et=xt[it];et!==void 0&&et.type!==void 0&&(n.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function Ge(){try{n.compressedTexImage2D(...arguments)}catch(et){Ue("WebGLState:",et)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(et){Ue("WebGLState:",et)}}function E(){try{n.texSubImage2D(...arguments)}catch(et){Ue("WebGLState:",et)}}function ot(){try{n.texSubImage3D(...arguments)}catch(et){Ue("WebGLState:",et)}}function ht(){try{n.compressedTexSubImage2D(...arguments)}catch(et){Ue("WebGLState:",et)}}function Mt(){try{n.compressedTexSubImage3D(...arguments)}catch(et){Ue("WebGLState:",et)}}function Gt(){try{n.texStorage2D(...arguments)}catch(et){Ue("WebGLState:",et)}}function Yt(){try{n.texStorage3D(...arguments)}catch(et){Ue("WebGLState:",et)}}function Et(){try{n.texImage2D(...arguments)}catch(et){Ue("WebGLState:",et)}}function Ct(){try{n.texImage3D(...arguments)}catch(et){Ue("WebGLState:",et)}}function Qt(et){return f[et]!==void 0?f[et]:n.getParameter(et)}function ue(et,Jt){f[et]!==Jt&&(n.pixelStorei(et,Jt),f[et]=Jt)}function $t(et){pe.equals(et)===!1&&(n.scissor(et.x,et.y,et.z,et.w),pe.copy(et))}function te(et){qt.equals(et)===!1&&(n.viewport(et.x,et.y,et.z,et.w),qt.copy(et))}function xe(et,Jt){let bt=c.get(Jt);bt===void 0&&(bt=new WeakMap,c.set(Jt,bt));let Ut=bt.get(et);Ut===void 0&&(Ut=n.getUniformBlockIndex(Jt,et.name),bt.set(et,Ut))}function Me(et,Jt){let Ut=c.get(Jt).get(et);h.get(Jt)!==Ut&&(n.uniformBlockBinding(Jt,Ut,et.__bindingPointIndex),h.set(Jt,Ut))}function Oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),p={},f={},it=null,xt={},d={},m=new WeakMap,_=[],g=null,v=!1,y=null,S=null,N=null,R=null,L=null,k=null,D=null,A=new De(0,0,0),C=0,U=!1,F=null,Z=null,Q=null,j=null,rt=null,pe.set(0,0,n.canvas.width,n.canvas.height),qt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:gt,bindFramebuffer:St,drawBuffers:pt,useProgram:Kt,setBlending:Zt,setMaterial:yt,setFlipSided:Wt,setCullFace:se,setLineWidth:Ae,setPolygonOffset:Fe,setScissorTest:Se,activeTexture:Ee,bindTexture:tt,unbindTexture:un,compressedTexImage2D:Ge,compressedTexImage3D:H,texImage2D:Et,texImage3D:Ct,pixelStorei:ue,getParameter:Qt,updateUBOMapping:xe,uniformBlockBinding:Me,texStorage2D:Gt,texStorage3D:Yt,texSubImage2D:E,texSubImage3D:ot,compressedTexSubImage2D:ht,compressedTexSubImage3D:Mt,scissor:$t,viewport:te,reset:Oe}}function $w(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,p=new WeakMap,f=new Set,d,m=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(H,E){return _?new OffscreenCanvas(H,E):ha("canvas")}function v(H,E,ot){let ht=1,Mt=Ge(H);if((Mt.width>ot||Mt.height>ot)&&(ht=ot/Math.max(Mt.width,Mt.height)),ht<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let Gt=Math.floor(ht*Mt.width),Yt=Math.floor(ht*Mt.height);d===void 0&&(d=g(Gt,Yt));let Et=E?g(Gt,Yt):d;return Et.width=Gt,Et.height=Yt,Et.getContext("2d").drawImage(H,0,0,Gt,Yt),Le("WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+Gt+"x"+Yt+")."),Et}else return"data"in H&&Le("WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),H;return H}function y(H){return H.generateMipmaps}function S(H){n.generateMipmap(H)}function N(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(H,E,ot,ht,Mt,Gt=!1){if(H!==null){if(n[H]!==void 0)return n[H];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Yt;ht&&(Yt=t.get("EXT_texture_norm16"),Yt||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Et=E;if(E===n.RED&&(ot===n.FLOAT&&(Et=n.R32F),ot===n.HALF_FLOAT&&(Et=n.R16F),ot===n.UNSIGNED_BYTE&&(Et=n.R8),ot===n.UNSIGNED_SHORT&&Yt&&(Et=Yt.R16_EXT),ot===n.SHORT&&Yt&&(Et=Yt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(ot===n.UNSIGNED_BYTE&&(Et=n.R8UI),ot===n.UNSIGNED_SHORT&&(Et=n.R16UI),ot===n.UNSIGNED_INT&&(Et=n.R32UI),ot===n.BYTE&&(Et=n.R8I),ot===n.SHORT&&(Et=n.R16I),ot===n.INT&&(Et=n.R32I)),E===n.RG&&(ot===n.FLOAT&&(Et=n.RG32F),ot===n.HALF_FLOAT&&(Et=n.RG16F),ot===n.UNSIGNED_BYTE&&(Et=n.RG8),ot===n.UNSIGNED_SHORT&&Yt&&(Et=Yt.RG16_EXT),ot===n.SHORT&&Yt&&(Et=Yt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(ot===n.UNSIGNED_BYTE&&(Et=n.RG8UI),ot===n.UNSIGNED_SHORT&&(Et=n.RG16UI),ot===n.UNSIGNED_INT&&(Et=n.RG32UI),ot===n.BYTE&&(Et=n.RG8I),ot===n.SHORT&&(Et=n.RG16I),ot===n.INT&&(Et=n.RG32I)),E===n.RGB_INTEGER&&(ot===n.UNSIGNED_BYTE&&(Et=n.RGB8UI),ot===n.UNSIGNED_SHORT&&(Et=n.RGB16UI),ot===n.UNSIGNED_INT&&(Et=n.RGB32UI),ot===n.BYTE&&(Et=n.RGB8I),ot===n.SHORT&&(Et=n.RGB16I),ot===n.INT&&(Et=n.RGB32I)),E===n.RGBA_INTEGER&&(ot===n.UNSIGNED_BYTE&&(Et=n.RGBA8UI),ot===n.UNSIGNED_SHORT&&(Et=n.RGBA16UI),ot===n.UNSIGNED_INT&&(Et=n.RGBA32UI),ot===n.BYTE&&(Et=n.RGBA8I),ot===n.SHORT&&(Et=n.RGBA16I),ot===n.INT&&(Et=n.RGBA32I)),E===n.RGB&&(ot===n.UNSIGNED_SHORT&&Yt&&(Et=Yt.RGB16_EXT),ot===n.SHORT&&Yt&&(Et=Yt.RGB16_SNORM_EXT),ot===n.UNSIGNED_INT_5_9_9_9_REV&&(Et=n.RGB9_E5),ot===n.UNSIGNED_INT_10F_11F_11F_REV&&(Et=n.R11F_G11F_B10F)),E===n.RGBA){let Ct=Gt?ca:Je.getTransfer(Mt);ot===n.FLOAT&&(Et=n.RGBA32F),ot===n.HALF_FLOAT&&(Et=n.RGBA16F),ot===n.UNSIGNED_BYTE&&(Et=Ct===cn?n.SRGB8_ALPHA8:n.RGBA8),ot===n.UNSIGNED_SHORT&&Yt&&(Et=Yt.RGBA16_EXT),ot===n.SHORT&&Yt&&(Et=Yt.RGBA16_SNORM_EXT),ot===n.UNSIGNED_SHORT_4_4_4_4&&(Et=n.RGBA4),ot===n.UNSIGNED_SHORT_5_5_5_1&&(Et=n.RGB5_A1)}return(Et===n.R16F||Et===n.R32F||Et===n.RG16F||Et===n.RG32F||Et===n.RGBA16F||Et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Et}function L(H,E){let ot;return H?E===null||E===ji||E===Mo?ot=n.DEPTH24_STENCIL8:E===Zi?ot=n.DEPTH32F_STENCIL8:E===bo&&(ot=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ji||E===Mo?ot=n.DEPTH_COMPONENT24:E===Zi?ot=n.DEPTH_COMPONENT32F:E===bo&&(ot=n.DEPTH_COMPONENT16),ot}function k(H,E){return y(H)===!0||H.isFramebufferTexture&&H.minFilter!==Wn&&H.minFilter!==Fn?Math.log2(Math.max(E.width,E.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?E.mipmaps.length:1}function D(H){let E=H.target;E.removeEventListener("dispose",D),C(E),E.isVideoTexture&&p.delete(E),E.isHTMLTexture&&f.delete(E)}function A(H){let E=H.target;E.removeEventListener("dispose",A),F(E)}function C(H){let E=i.get(H);if(E.__webglInit===void 0)return;let ot=H.source,ht=m.get(ot);if(ht){let Mt=ht[E.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&U(H),Object.keys(ht).length===0&&m.delete(ot)}i.remove(H)}function U(H){let E=i.get(H);n.deleteTexture(E.__webglTexture);let ot=H.source,ht=m.get(ot);delete ht[E.__cacheKey],o.memory.textures--}function F(H){let E=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(E.__webglFramebuffer[ht]))for(let Mt=0;Mt<E.__webglFramebuffer[ht].length;Mt++)n.deleteFramebuffer(E.__webglFramebuffer[ht][Mt]);else n.deleteFramebuffer(E.__webglFramebuffer[ht]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ht])}else{if(Array.isArray(E.__webglFramebuffer))for(let ht=0;ht<E.__webglFramebuffer.length;ht++)n.deleteFramebuffer(E.__webglFramebuffer[ht]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ht=0;ht<E.__webglColorRenderbuffer.length;ht++)E.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ht]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ot=H.textures;for(let ht=0,Mt=ot.length;ht<Mt;ht++){let Gt=i.get(ot[ht]);Gt.__webglTexture&&(n.deleteTexture(Gt.__webglTexture),o.memory.textures--),i.remove(ot[ht])}i.remove(H)}let Z=0;function Q(){Z=0}function j(){return Z}function rt(H){Z=H}function vt(){let H=Z;return H>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,H}function K(H){let E=[];return E.push(H.wrapS),E.push(H.wrapT),E.push(H.wrapR||0),E.push(H.magFilter),E.push(H.minFilter),E.push(H.anisotropy),E.push(H.internalFormat),E.push(H.format),E.push(H.type),E.push(H.generateMipmaps),E.push(H.premultiplyAlpha),E.push(H.flipY),E.push(H.unpackAlignment),E.push(H.colorSpace),E.join()}function ft(H,E){let ot=i.get(H);if(H.isVideoTexture&&tt(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&ot.__version!==H.version){let ht=H.image;if(ht===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(ot,H,E);return}}else H.isExternalTexture&&(ot.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture,n.TEXTURE0+E)}function nt(H,E){let ot=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&ot.__version!==H.version){gt(ot,H,E);return}else H.isExternalTexture&&(ot.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,ot.__webglTexture,n.TEXTURE0+E)}function it(H,E){let ot=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&ot.__version!==H.version){gt(ot,H,E);return}e.bindTexture(n.TEXTURE_3D,ot.__webglTexture,n.TEXTURE0+E)}function xt(H,E){let ot=i.get(H);if(H.isCubeDepthTexture!==!0&&H.version>0&&ot.__version!==H.version){St(ot,H,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture,n.TEXTURE0+E)}let Dt={[lc]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[cc]:n.MIRRORED_REPEAT},Ot={[Wn]:n.NEAREST,[gg]:n.NEAREST_MIPMAP_NEAREST,[Pa]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[zc]:n.LINEAR_MIPMAP_NEAREST,[sr]:n.LINEAR_MIPMAP_LINEAR},pe={[vg]:n.NEVER,[Ag]:n.ALWAYS,[bg]:n.LESS,[Mu]:n.LEQUAL,[Mg]:n.EQUAL,[Su]:n.GEQUAL,[Sg]:n.GREATER,[wg]:n.NOTEQUAL};function qt(H,E){if(E.type===Zi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Fn||E.magFilter===zc||E.magFilter===Pa||E.magFilter===sr||E.minFilter===Fn||E.minFilter===zc||E.minFilter===Pa||E.minFilter===sr)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,Dt[E.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,Dt[E.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,Dt[E.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,Ot[E.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,Ot[E.minFilter]),E.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,pe[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Wn||E.minFilter!==Pa&&E.minFilter!==sr||E.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");n.texParameterf(H,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ce(H,E){let ot=!1;H.__webglInit===void 0&&(H.__webglInit=!0,E.addEventListener("dispose",D));let ht=E.source,Mt=m.get(ht);Mt===void 0&&(Mt={},m.set(ht,Mt));let Gt=K(E);if(Gt!==H.__cacheKey){Mt[Gt]===void 0&&(Mt[Gt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ot=!0),Mt[Gt].usedTimes++;let Yt=Mt[H.__cacheKey];Yt!==void 0&&(Mt[H.__cacheKey].usedTimes--,Yt.usedTimes===0&&U(E)),H.__cacheKey=Gt,H.__webglTexture=Mt[Gt].texture}return ot}function at(H,E,ot){return Math.floor(Math.floor(H/ot)/E)}function st(H,E,ot,ht){let Gt=H.updateRanges;if(Gt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,ot,ht,E.data);else{Gt.sort((ue,$t)=>ue.start-$t.start);let Yt=0;for(let ue=1;ue<Gt.length;ue++){let $t=Gt[Yt],te=Gt[ue],xe=$t.start+$t.count,Me=at(te.start,E.width,4),Oe=at($t.start,E.width,4);te.start<=xe+1&&Me===Oe&&at(te.start+te.count-1,E.width,4)===Me?$t.count=Math.max($t.count,te.start+te.count-$t.start):(++Yt,Gt[Yt]=te)}Gt.length=Yt+1;let Et=e.getParameter(n.UNPACK_ROW_LENGTH),Ct=e.getParameter(n.UNPACK_SKIP_PIXELS),Qt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ue=0,$t=Gt.length;ue<$t;ue++){let te=Gt[ue],xe=Math.floor(te.start/4),Me=Math.ceil(te.count/4),Oe=xe%E.width,et=Math.floor(xe/E.width),Jt=Me,bt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Oe),e.pixelStorei(n.UNPACK_SKIP_ROWS,et),e.texSubImage2D(n.TEXTURE_2D,0,Oe,et,Jt,bt,ot,ht,E.data)}H.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,Qt)}}function gt(H,E,ot){let ht=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ht=n.TEXTURE_3D);let Mt=ce(H,E),Gt=E.source;e.bindTexture(ht,H.__webglTexture,n.TEXTURE0+ot);let Yt=i.get(Gt);if(Gt.version!==Yt.__version||Mt===!0){if(e.activeTexture(n.TEXTURE0+ot),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let bt=Je.getPrimaries(Je.workingColorSpace),Ut=E.colorSpace===Is?null:Je.getPrimaries(E.colorSpace),re=E.colorSpace===Is||bt===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Ct=v(E.image,!1,s.maxTextureSize);Ct=un(E,Ct);let Qt=r.convert(E.format,E.colorSpace),ue=r.convert(E.type),$t=R(E.internalFormat,Qt,ue,E.normalized,E.colorSpace,E.isVideoTexture);qt(ht,E);let te,xe=E.mipmaps,Me=E.isVideoTexture!==!0,Oe=Yt.__version===void 0||Mt===!0,et=Gt.dataReady,Jt=k(E,Ct);if(E.isDepthTexture)$t=L(E.format===rr,E.type),Oe&&(Me?e.texStorage2D(n.TEXTURE_2D,1,$t,Ct.width,Ct.height):e.texImage2D(n.TEXTURE_2D,0,$t,Ct.width,Ct.height,0,Qt,ue,null));else if(E.isDataTexture)if(xe.length>0){Me&&Oe&&e.texStorage2D(n.TEXTURE_2D,Jt,$t,xe[0].width,xe[0].height);for(let bt=0,Ut=xe.length;bt<Ut;bt++)te=xe[bt],Me?et&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,te.width,te.height,Qt,ue,te.data):e.texImage2D(n.TEXTURE_2D,bt,$t,te.width,te.height,0,Qt,ue,te.data);E.generateMipmaps=!1}else Me?(Oe&&e.texStorage2D(n.TEXTURE_2D,Jt,$t,Ct.width,Ct.height),et&&st(E,Ct,Qt,ue)):e.texImage2D(n.TEXTURE_2D,0,$t,Ct.width,Ct.height,0,Qt,ue,Ct.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Me&&Oe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,$t,xe[0].width,xe[0].height,Ct.depth);for(let bt=0,Ut=xe.length;bt<Ut;bt++)if(te=xe[bt],E.format!==Ni)if(Qt!==null)if(Me){if(et)if(E.layerUpdates.size>0){let re=Zf(te.width,te.height,E.format,E.type);for(let kt of E.layerUpdates){let ve=te.data.subarray(kt*re/te.data.BYTES_PER_ELEMENT,(kt+1)*re/te.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,kt,te.width,te.height,1,Qt,ve)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,te.width,te.height,Ct.depth,Qt,te.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,bt,$t,te.width,te.height,Ct.depth,0,te.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,te.width,te.height,Ct.depth,Qt,ue,te.data):e.texImage3D(n.TEXTURE_2D_ARRAY,bt,$t,te.width,te.height,Ct.depth,0,Qt,ue,te.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Me&&Oe&&e.texStorage2D(n.TEXTURE_2D,Jt,$t,xe[0].width,xe[0].height);for(let bt=0,Ut=xe.length;bt<Ut;bt++)te=xe[bt],E.format!==Ni?Qt!==null?Me?et&&e.compressedTexSubImage2D(n.TEXTURE_2D,bt,0,0,te.width,te.height,Qt,te.data):e.compressedTexImage2D(n.TEXTURE_2D,bt,$t,te.width,te.height,0,te.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?et&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,te.width,te.height,Qt,ue,te.data):e.texImage2D(n.TEXTURE_2D,bt,$t,te.width,te.height,0,Qt,ue,te.data)}else if(E.isDataArrayTexture)if(Me){if(Oe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,$t,Ct.width,Ct.height,Ct.depth),et)if(E.layerUpdates.size>0){let bt=Zf(Ct.width,Ct.height,E.format,E.type);for(let Ut of E.layerUpdates){let re=Ct.data.subarray(Ut*bt/Ct.data.BYTES_PER_ELEMENT,(Ut+1)*bt/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ut,Ct.width,Ct.height,1,Qt,ue,re)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,Qt,ue,Ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,$t,Ct.width,Ct.height,Ct.depth,0,Qt,ue,Ct.data);else if(E.isData3DTexture)Me?(Oe&&e.texStorage3D(n.TEXTURE_3D,Jt,$t,Ct.width,Ct.height,Ct.depth),et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,Qt,ue,Ct.data)):e.texImage3D(n.TEXTURE_3D,0,$t,Ct.width,Ct.height,Ct.depth,0,Qt,ue,Ct.data);else if(E.isFramebufferTexture){if(Oe)if(Me)e.texStorage2D(n.TEXTURE_2D,Jt,$t,Ct.width,Ct.height);else{let bt=Ct.width,Ut=Ct.height;for(let re=0;re<Jt;re++)e.texImage2D(n.TEXTURE_2D,re,$t,bt,Ut,0,Qt,ue,null),bt>>=1,Ut>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let bt=n.canvas;if(bt.hasAttribute("layoutsubtree")||bt.setAttribute("layoutsubtree","true"),Ct.parentNode!==bt){bt.appendChild(Ct),f.add(E),bt.onpaint=Ut=>{let re=Ut.changedElements;for(let kt of f)re.includes(kt.image)&&(kt.needsUpdate=!0)},bt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Ct);else{let re=n.RGBA,kt=n.RGBA,ve=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,re,kt,ve,Ct)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(Me&&Oe){let bt=Ge(xe[0]);e.texStorage2D(n.TEXTURE_2D,Jt,$t,bt.width,bt.height)}for(let bt=0,Ut=xe.length;bt<Ut;bt++)te=xe[bt],Me?et&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,Qt,ue,te):e.texImage2D(n.TEXTURE_2D,bt,$t,Qt,ue,te);E.generateMipmaps=!1}else if(Me){if(Oe){let bt=Ge(Ct);e.texStorage2D(n.TEXTURE_2D,Jt,$t,bt.width,bt.height)}et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Qt,ue,Ct)}else e.texImage2D(n.TEXTURE_2D,0,$t,Qt,ue,Ct);y(E)&&S(ht),Yt.__version=Gt.version,E.onUpdate&&E.onUpdate(E)}H.__version=E.version}function St(H,E,ot){if(E.image.length!==6)return;let ht=ce(H,E),Mt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+ot);let Gt=i.get(Mt);if(Mt.version!==Gt.__version||ht===!0){e.activeTexture(n.TEXTURE0+ot);let Yt=Je.getPrimaries(Je.workingColorSpace),Et=E.colorSpace===Is?null:Je.getPrimaries(E.colorSpace),Ct=E.colorSpace===Is||Yt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Qt=E.isCompressedTexture||E.image[0].isCompressedTexture,ue=E.image[0]&&E.image[0].isDataTexture,$t=[];for(let kt=0;kt<6;kt++)!Qt&&!ue?$t[kt]=v(E.image[kt],!0,s.maxCubemapSize):$t[kt]=ue?E.image[kt].image:E.image[kt],$t[kt]=un(E,$t[kt]);let te=$t[0],xe=r.convert(E.format,E.colorSpace),Me=r.convert(E.type),Oe=R(E.internalFormat,xe,Me,E.normalized,E.colorSpace),et=E.isVideoTexture!==!0,Jt=Gt.__version===void 0||ht===!0,bt=Mt.dataReady,Ut=k(E,te);qt(n.TEXTURE_CUBE_MAP,E);let re;if(Qt){et&&Jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,Oe,te.width,te.height);for(let kt=0;kt<6;kt++){re=$t[kt].mipmaps;for(let ve=0;ve<re.length;ve++){let oe=re[ve];E.format!==Ni?xe!==null?et?bt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve,0,0,oe.width,oe.height,xe,oe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve,Oe,oe.width,oe.height,0,oe.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve,0,0,oe.width,oe.height,xe,Me,oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve,Oe,oe.width,oe.height,0,xe,Me,oe.data)}}}else{if(re=E.mipmaps,et&&Jt){re.length>0&&Ut++;let kt=Ge($t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,Oe,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(ue){et?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,$t[kt].width,$t[kt].height,xe,Me,$t[kt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Oe,$t[kt].width,$t[kt].height,0,xe,Me,$t[kt].data);for(let ve=0;ve<re.length;ve++){let ze=re[ve].image[kt].image;et?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve+1,0,0,ze.width,ze.height,xe,Me,ze.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve+1,Oe,ze.width,ze.height,0,xe,Me,ze.data)}}else{et?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,xe,Me,$t[kt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Oe,xe,Me,$t[kt]);for(let ve=0;ve<re.length;ve++){let oe=re[ve];et?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve+1,0,0,xe,Me,oe.image[kt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve+1,Oe,xe,Me,oe.image[kt])}}}y(E)&&S(n.TEXTURE_CUBE_MAP),Gt.__version=Mt.version,E.onUpdate&&E.onUpdate(E)}H.__version=E.version}function pt(H,E,ot,ht,Mt,Gt){let Yt=r.convert(ot.format,ot.colorSpace),Et=r.convert(ot.type),Ct=R(ot.internalFormat,Yt,Et,ot.normalized,ot.colorSpace),Qt=i.get(E),ue=i.get(ot);if(ue.__renderTarget=E,!Qt.__hasExternalTextures){let $t=Math.max(1,E.width>>Gt),te=Math.max(1,E.height>>Gt);Mt===n.TEXTURE_3D||Mt===n.TEXTURE_2D_ARRAY?e.texImage3D(Mt,Gt,Ct,$t,te,E.depth,0,Yt,Et,null):e.texImage2D(Mt,Gt,Ct,$t,te,0,Yt,Et,null)}e.bindFramebuffer(n.FRAMEBUFFER,H),Ee(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,Mt,ue.__webglTexture,0,Se(E)):(Mt===n.TEXTURE_2D||Mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,Mt,ue.__webglTexture,Gt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(H,E,ot){if(n.bindRenderbuffer(n.RENDERBUFFER,H),E.depthBuffer){let ht=E.depthTexture,Mt=ht&&ht.isDepthTexture?ht.type:null,Gt=L(E.stencilBuffer,Mt),Yt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ee(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(E),Gt,E.width,E.height):ot?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(E),Gt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Gt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Yt,n.RENDERBUFFER,H)}else{let ht=E.textures;for(let Mt=0;Mt<ht.length;Mt++){let Gt=ht[Mt],Yt=r.convert(Gt.format,Gt.colorSpace),Et=r.convert(Gt.type),Ct=R(Gt.internalFormat,Yt,Et,Gt.normalized,Gt.colorSpace);Ee(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(E),Ct,E.width,E.height):ot?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(E),Ct,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(H,E,ot){let ht=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,H),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Mt=i.get(E.depthTexture);if(Mt.__renderTarget=E,(!Mt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ht){if(Mt.__webglInit===void 0&&(Mt.__webglInit=!0,E.depthTexture.addEventListener("dispose",D)),Mt.__webglTexture===void 0){Mt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,Mt.__webglTexture),qt(n.TEXTURE_CUBE_MAP,E.depthTexture);let Qt=r.convert(E.depthTexture.format),ue=r.convert(E.depthTexture.type),$t;E.depthTexture.format===hs?$t=n.DEPTH_COMPONENT24:E.depthTexture.format===rr&&($t=n.DEPTH24_STENCIL8);for(let te=0;te<6;te++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,$t,E.width,E.height,0,Qt,ue,null)}}else ft(E.depthTexture,0);let Gt=Mt.__webglTexture,Yt=Se(E),Et=ht?n.TEXTURE_CUBE_MAP_POSITIVE_X+ot:n.TEXTURE_2D,Ct=E.depthTexture.format===rr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===hs)Ee(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,Et,Gt,0,Yt):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,Et,Gt,0);else if(E.depthTexture.format===rr)Ee(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,Et,Gt,0,Yt):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,Et,Gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(H){let E=i.get(H),ot=H.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==H.depthTexture){let ht=H.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ht){let Mt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ht.removeEventListener("dispose",Mt)};ht.addEventListener("dispose",Mt),E.__depthDisposeCallback=Mt}E.__boundDepthTexture=ht}if(H.depthTexture&&!E.__autoAllocateDepthBuffer)if(ot)for(let ht=0;ht<6;ht++)he(E.__webglFramebuffer[ht],H,ht);else{let ht=H.texture.mipmaps;ht&&ht.length>0?he(E.__webglFramebuffer[0],H,0):he(E.__webglFramebuffer,H,0)}else if(ot){E.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ht]),E.__webglDepthbuffer[ht]===void 0)E.__webglDepthbuffer[ht]=n.createRenderbuffer(),Kt(E.__webglDepthbuffer[ht],H,!1);else{let Mt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Gt=E.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,Gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,Gt)}}else{let ht=H.texture.mipmaps;if(ht&&ht.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Kt(E.__webglDepthbuffer,H,!1);else{let Mt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Gt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,Gt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(H,E,ot){let ht=i.get(H);E!==void 0&&pt(ht.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ot!==void 0&&le(H)}function yt(H){let E=H.texture,ot=i.get(H),ht=i.get(E);H.addEventListener("dispose",A);let Mt=H.textures,Gt=H.isWebGLCubeRenderTarget===!0,Yt=Mt.length>1;if(Yt||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=E.version,o.memory.textures++),Gt){ot.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(E.mipmaps&&E.mipmaps.length>0){ot.__webglFramebuffer[Et]=[];for(let Ct=0;Ct<E.mipmaps.length;Ct++)ot.__webglFramebuffer[Et][Ct]=n.createFramebuffer()}else ot.__webglFramebuffer[Et]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){ot.__webglFramebuffer=[];for(let Et=0;Et<E.mipmaps.length;Et++)ot.__webglFramebuffer[Et]=n.createFramebuffer()}else ot.__webglFramebuffer=n.createFramebuffer();if(Yt)for(let Et=0,Ct=Mt.length;Et<Ct;Et++){let Qt=i.get(Mt[Et]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=n.createTexture(),o.memory.textures++)}if(H.samples>0&&Ee(H)===!1){ot.__webglMultisampledFramebuffer=n.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let Et=0;Et<Mt.length;Et++){let Ct=Mt[Et];ot.__webglColorRenderbuffer[Et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ot.__webglColorRenderbuffer[Et]);let Qt=r.convert(Ct.format,Ct.colorSpace),ue=r.convert(Ct.type),$t=R(Ct.internalFormat,Qt,ue,Ct.normalized,Ct.colorSpace,H.isXRRenderTarget===!0),te=Se(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,$t,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,ot.__webglColorRenderbuffer[Et])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(ot.__webglDepthRenderbuffer=n.createRenderbuffer(),Kt(ot.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Gt){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),qt(n.TEXTURE_CUBE_MAP,E);for(let Et=0;Et<6;Et++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)pt(ot.__webglFramebuffer[Et][Ct],H,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ct);else pt(ot.__webglFramebuffer[Et],H,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);y(E)&&S(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Yt){for(let Et=0,Ct=Mt.length;Et<Ct;Et++){let Qt=Mt[Et],ue=i.get(Qt),$t=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&($t=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($t,ue.__webglTexture),qt($t,Qt),pt(ot.__webglFramebuffer,H,Qt,n.COLOR_ATTACHMENT0+Et,$t,0),y(Qt)&&S($t)}e.unbindTexture()}else{let Et=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Et=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,ht.__webglTexture),qt(Et,E),E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)pt(ot.__webglFramebuffer[Ct],H,E,n.COLOR_ATTACHMENT0,Et,Ct);else pt(ot.__webglFramebuffer,H,E,n.COLOR_ATTACHMENT0,Et,0);y(E)&&S(Et),e.unbindTexture()}H.depthBuffer&&le(H)}function Wt(H){let E=H.textures;for(let ot=0,ht=E.length;ot<ht;ot++){let Mt=E[ot];if(y(Mt)){let Gt=N(H),Yt=i.get(Mt).__webglTexture;e.bindTexture(Gt,Yt),S(Gt),e.unbindTexture()}}}let se=[],Ae=[];function Fe(H){if(H.samples>0){if(Ee(H)===!1){let E=H.textures,ot=H.width,ht=H.height,Mt=n.COLOR_BUFFER_BIT,Gt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Yt=i.get(H),Et=E.length>1;if(Et)for(let Qt=0;Qt<E.length;Qt++)e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer);let Ct=H.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Qt=0;Qt<E.length;Qt++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(Mt|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(Mt|=n.STENCIL_BUFFER_BIT)),Et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[Qt]);let ue=i.get(E[Qt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,ot,ht,0,0,ot,ht,Mt,n.NEAREST),h===!0&&(se.length=0,Ae.length=0,se.push(n.COLOR_ATTACHMENT0+Qt),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&(se.push(Gt),Ae.push(Gt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ae)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Et)for(let Qt=0;Qt<E.length;Qt++){e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qt,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[Qt]);let ue=i.get(E[Qt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qt,n.TEXTURE_2D,ue,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&h){let E=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Se(H){return Math.min(s.maxSamples,H.samples)}function Ee(H){let E=i.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function tt(H){let E=o.render.frame;p.get(H)!==E&&(p.set(H,E),H.update())}function un(H,E){let ot=H.colorSpace,ht=H.format,Mt=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||ot!==la&&ot!==Is&&(Je.getTransfer(ot)===cn?(ht!==Ni||Mt!==Ei)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",ot)),E}function Ge(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=vt,this.resetTextureUnits=Q,this.getTextureUnits=j,this.setTextureUnits=rt,this.setTexture2D=ft,this.setTexture2DArray=nt,this.setTexture3D=it,this.setTextureCube=xt,this.rebindTextures=Zt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Ee,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Yw(n,t){function e(i,s=Is){let r,o=Je.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===Vc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ff)return n.BYTE;if(i===Of)return n.SHORT;if(i===bo)return n.UNSIGNED_SHORT;if(i===Bc)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===Zi)return n.FLOAT;if(i===Ji)return n.HALF_FLOAT;if(i===Vf)return n.ALPHA;if(i===Hf)return n.RGB;if(i===Ni)return n.RGBA;if(i===hs)return n.DEPTH_COMPONENT;if(i===rr)return n.DEPTH_STENCIL;if(i===Gf)return n.RED;if(i===Gc)return n.RED_INTEGER;if(i===or)return n.RG;if(i===Wc)return n.RG_INTEGER;if(i===Xc)return n.RGBA_INTEGER;if(i===La||i===Da||i===ka||i===Na)if(o===cn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qc||i===$c||i===Yc||i===jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zc||i===Jc||i===Kc||i===Qc||i===tu||i===Ua||i===eu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zc||i===Jc)return o===cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kc)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qc)return r.COMPRESSED_R11_EAC;if(i===tu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ua)return r.COMPRESSED_RG11_EAC;if(i===eu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nu||i===iu||i===su||i===ru||i===ou||i===au||i===lu||i===cu||i===uu||i===hu||i===fu||i===du||i===pu||i===mu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===iu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===su)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ru)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ou)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===au)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===du)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mu)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gu||i===yu||i===xu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gu)return o===cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_u||i===vu||i===Fa||i===bu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===_u)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var jw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zw=`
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

}`,md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ei({vertexShader:jw,fragmentShader:Zw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new wa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gd=class extends fs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",h=1,c=null,p=null,f=null,d=null,m=null,_=null,g=typeof XRWebGLBinding<"u",v=new md,y={},S=e.getContextAttributes(),N=null,R=null,L=[],k=[],D=new Xe,A=null,C=null,U=new Qn;U.viewport=new En;let F=new Qn;F.viewport=new En;let Z=[U,F],Q=new Nc,j=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let st=L[at];return st===void 0&&(st=new mo,L[at]=st),st.getTargetRaySpace()},this.getControllerGrip=function(at){let st=L[at];return st===void 0&&(st=new mo,L[at]=st),st.getGripSpace()},this.getHand=function(at){let st=L[at];return st===void 0&&(st=new mo,L[at]=st),st.getHandSpace()};function vt(at){let st=k.indexOf(at.inputSource);if(st===-1)return;let gt=L[st];gt!==void 0&&(gt.update(at.inputSource,at.frame,c||o),gt.dispatchEvent({type:at.type,data:at.inputSource}))}function K(){s.removeEventListener("select",vt),s.removeEventListener("selectstart",vt),s.removeEventListener("selectend",vt),s.removeEventListener("squeeze",vt),s.removeEventListener("squeezestart",vt),s.removeEventListener("squeezeend",vt),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ft);for(let at=0;at<L.length;at++){let st=k[at];st!==null&&(k[at]=null,L[at].disconnect(st))}j=null,rt=null,v.reset();for(let at in y)delete y[at];if(t.setRenderTarget(N),m=null,d=null,f=null,s=null,R=null,ce.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(D.width,D.height,!1),C!==null){let at=C.camera;at.fov=C.fov,at.zoom=C.zoom,at.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(N=t.getRenderTarget(),s.addEventListener("select",vt),s.addEventListener("selectstart",vt),s.addEventListener("selectend",vt),s.addEventListener("squeeze",vt),s.addEventListener("squeezestart",vt),s.addEventListener("squeezeend",vt),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ft),S.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(D),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,St=null,pt=null;S.depth&&(pt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=S.stencil?rr:hs,St=S.stencil?Mo:ji);let Kt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),R=new xi(d.textureWidth,d.textureHeight,{format:Ni,type:Ei,depthTexture:new Ks(d.textureWidth,d.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let gt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),R=new xi(m.framebufferWidth,m.framebufferHeight,{format:Ni,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ft(at){for(let st=0;st<at.removed.length;st++){let gt=at.removed[st],St=k.indexOf(gt);St>=0&&(k[St]=null,L[St].disconnect(gt))}for(let st=0;st<at.added.length;st++){let gt=at.added[st],St=k.indexOf(gt);if(St===-1){for(let Kt=0;Kt<L.length;Kt++)if(Kt>=k.length){k.push(gt),St=Kt;break}else if(k[Kt]===null){k[Kt]=gt,St=Kt;break}if(St===-1)break}let pt=L[St];pt&&pt.connect(gt)}}let nt=new ct,it=new ct;function xt(at,st,gt){nt.setFromMatrixPosition(st.matrixWorld),it.setFromMatrixPosition(gt.matrixWorld);let St=nt.distanceTo(it),pt=st.projectionMatrix.elements,Kt=gt.projectionMatrix.elements,he=pt[14]/(pt[10]-1),le=pt[14]/(pt[10]+1),Zt=(pt[9]+1)/pt[5],yt=(pt[9]-1)/pt[5],Wt=(pt[8]-1)/pt[0],se=(Kt[8]+1)/Kt[0],Ae=he*Wt,Fe=he*se,Se=St/(-Wt+se),Ee=Se*-Wt;if(st.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(Ee),at.translateZ(Se),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),pt[10]===-1)at.projectionMatrix.copy(st.projectionMatrix),at.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let tt=he+Se,un=le+Se,Ge=Ae-Ee,H=Fe+(St-Ee),E=Zt*le/un*tt,ot=yt*le/un*tt;at.projectionMatrix.makePerspective(Ge,H,E,ot,tt,un),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function Dt(at,st){st===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(st.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let st=at.near,gt=at.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(gt=v.depthFar)),Q.near=F.near=U.near=st,Q.far=F.far=U.far=gt,(j!==Q.near||rt!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),j=Q.near,rt=Q.far),Q.layers.mask=at.layers.mask|6,U.layers.mask=Q.layers.mask&-5,F.layers.mask=Q.layers.mask&-3;let St=at.parent,pt=Q.cameras;Dt(Q,St);for(let Kt=0;Kt<pt.length;Kt++)Dt(pt[Kt],St);pt.length===2?xt(Q,U,F):Q.projectionMatrix.copy(U.projectionMatrix),C===null&&at.isPerspectiveCamera&&(C={camera:at,fov:at.fov,zoom:at.zoom}),Ot(at,Q,St)};function Ot(at,st,gt){gt===null?at.matrix.copy(st.matrixWorld):(at.matrix.copy(gt.matrixWorld),at.matrix.invert(),at.matrix.multiply(st.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(st.projectionMatrix),at.projectionMatrixInverse.copy(st.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=hc*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(d===null&&m===null))return h},this.setFoveation=function(at){h=at,d!==null&&(d.fixedFoveation=at),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=at)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(Q)},this.getCameraTexture=function(at){return y[at]};let pe=null;function qt(at,st){if(p=st.getViewerPose(c||o),_=st,p!==null){let gt=p.views;m!==null&&(t.setRenderTargetFramebuffer(R,m.framebuffer),t.setRenderTarget(R));let St=!1;gt.length!==Q.cameras.length&&(Q.cameras.length=0,St=!0);for(let le=0;le<gt.length;le++){let Zt=gt[le],yt=null;if(m!==null)yt=m.getViewport(Zt);else{let se=f.getViewSubImage(d,Zt);yt=se.viewport,le===0&&(t.setRenderTargetTextures(R,se.colorTexture,se.depthStencilTexture),t.setRenderTarget(R))}let Wt=Z[le];Wt===void 0&&(Wt=new Qn,Wt.layers.enable(le),Wt.viewport=new En,Z[le]=Wt),Wt.matrix.fromArray(Zt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Zt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(yt.x,yt.y,yt.width,yt.height),le===0&&(Q.matrix.copy(Wt.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),St===!0&&Q.cameras.push(Wt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let le=f.getDepthInformation(gt[0]);le&&le.isValid&&le.texture&&v.init(le,s.renderState)}if(pt&&pt.includes("camera-access")&&g){t.state.unbindTexture(),f=i.getBinding();for(let le=0;le<gt.length;le++){let Zt=gt[le].camera;if(Zt){let yt=y[Zt];yt||(yt=new Ma,y[Zt]=yt);let Wt=f.getCameraImage(Zt);yt.sourceTexture=Wt}}}}for(let gt=0;gt<L.length;gt++){let St=k[gt],pt=L[gt];St!==null&&pt!==void 0&&pt.update(St,st,c||o)}pe&&pe(at,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),_=null}let ce=new ny;ce.setAnimationLoop(qt),this.setAnimationLoop=function(at){pe=at},this.dispose=function(){}}},Jw=new Sn,ly=new Ve;ly.set(-1,0,0,0,1,0,0,0,1);function Kw(n,t){function e(v,y){v.matrixAutoUpdate===!0&&v.updateMatrix(),y.value.copy(v.matrix)}function i(v,y){y.color.getRGB(v.fogColor.value,$f(n)),y.isFog?(v.fogNear.value=y.near,v.fogFar.value=y.far):y.isFogExp2&&(v.fogDensity.value=y.density)}function s(v,y,S,N,R){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(v,y):y.isMeshLambertMaterial?(r(v,y),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(v,y),f(v,y)):y.isMeshPhongMaterial?(r(v,y),p(v,y),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(v,y),d(v,y),y.isMeshPhysicalMaterial&&m(v,y,R)):y.isMeshMatcapMaterial?(r(v,y),_(v,y)):y.isMeshDepthMaterial?r(v,y):y.isMeshDistanceMaterial?(r(v,y),g(v,y)):y.isMeshNormalMaterial?r(v,y):y.isLineBasicMaterial?(o(v,y),y.isLineDashedMaterial&&a(v,y)):y.isPointsMaterial?h(v,y,S,N):y.isSpriteMaterial?c(v,y):y.isShadowMaterial?(v.color.value.copy(y.color),v.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(v,y){v.opacity.value=y.opacity,y.color&&v.diffuse.value.copy(y.color),y.emissive&&v.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(v.map.value=y.map,e(y.map,v.mapTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.bumpMap&&(v.bumpMap.value=y.bumpMap,e(y.bumpMap,v.bumpMapTransform),v.bumpScale.value=y.bumpScale,y.side===hi&&(v.bumpScale.value*=-1)),y.normalMap&&(v.normalMap.value=y.normalMap,e(y.normalMap,v.normalMapTransform),v.normalScale.value.copy(y.normalScale),y.side===hi&&v.normalScale.value.negate()),y.displacementMap&&(v.displacementMap.value=y.displacementMap,e(y.displacementMap,v.displacementMapTransform),v.displacementScale.value=y.displacementScale,v.displacementBias.value=y.displacementBias),y.emissiveMap&&(v.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,v.emissiveMapTransform)),y.specularMap&&(v.specularMap.value=y.specularMap,e(y.specularMap,v.specularMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest);let S=t.get(y),N=S.envMap,R=S.envMapRotation;N&&(v.envMap.value=N,v.envMapRotation.value.setFromMatrix4(Jw.makeRotationFromEuler(R)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(ly),v.reflectivity.value=y.reflectivity,v.ior.value=y.ior,v.refractionRatio.value=y.refractionRatio),y.lightMap&&(v.lightMap.value=y.lightMap,v.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,v.lightMapTransform)),y.aoMap&&(v.aoMap.value=y.aoMap,v.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,v.aoMapTransform))}function o(v,y){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,y.map&&(v.map.value=y.map,e(y.map,v.mapTransform))}function a(v,y){v.dashSize.value=y.dashSize,v.totalSize.value=y.dashSize+y.gapSize,v.scale.value=y.scale}function h(v,y,S,N){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,v.size.value=y.size*S,v.scale.value=N*.5,y.map&&(v.map.value=y.map,e(y.map,v.uvTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest)}function c(v,y){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,v.rotation.value=y.rotation,y.map&&(v.map.value=y.map,e(y.map,v.mapTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest)}function p(v,y){v.specular.value.copy(y.specular),v.shininess.value=Math.max(y.shininess,1e-4)}function f(v,y){y.gradientMap&&(v.gradientMap.value=y.gradientMap)}function d(v,y){v.metalness.value=y.metalness,y.metalnessMap&&(v.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,v.metalnessMapTransform)),v.roughness.value=y.roughness,y.roughnessMap&&(v.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,v.roughnessMapTransform)),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)}function m(v,y,S){v.ior.value=y.ior,y.sheen>0&&(v.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),v.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(v.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,v.sheenColorMapTransform)),y.sheenRoughnessMap&&(v.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,v.sheenRoughnessMapTransform))),y.clearcoat>0&&(v.clearcoat.value=y.clearcoat,v.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(v.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,v.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(v.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===hi&&v.clearcoatNormalScale.value.negate())),y.dispersion>0&&(v.dispersion.value=y.dispersion),y.retroreflectivity>0&&(v.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(v.iridescence.value=y.iridescence,v.iridescenceIOR.value=y.iridescenceIOR,v.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(v.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,v.iridescenceMapTransform)),y.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),y.transmission>0&&(v.transmission.value=y.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),y.transmissionMap&&(v.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,v.transmissionMapTransform)),v.thickness.value=y.thickness,y.thicknessMap&&(v.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=y.attenuationDistance,v.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(v.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(v.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=y.specularIntensity,v.specularColor.value.copy(y.specularColor),y.specularColorMap&&(v.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,v.specularColorMapTransform)),y.specularIntensityMap&&(v.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,y){y.matcap&&(v.matcap.value=y.matcap)}function g(v,y){let S=t.get(y).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qw(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(R,L){let k=L.program;i.uniformBlockBinding(R,k)}function c(R,L){let k=s[R.id];k===void 0&&(v(R),k=p(R),s[R.id]=k,R.addEventListener("dispose",S));let D=L.program;i.updateUBOMapping(R,D);let A=t.render.frame;r[R.id]!==A&&(d(R),r[R.id]=A)}function p(R){let L=f();R.__bindingPointIndex=L;let k=n.createBuffer(),D=R.__size,A=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,k),n.bufferData(n.UNIFORM_BUFFER,D,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,L,k),k}function f(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return Ue("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(R){let L=s[R.id],k=R.uniforms,D=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,L);for(let A=0,C=k.length;A<C;A++){let U=k[A];if(Array.isArray(U))for(let F=0,Z=U.length;F<Z;F++)m(U[F],A,F,D);else m(U,A,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(R,L,k,D){if(g(R,L,k,D)===!0){let A=R.__offset,C=R.value;if(Array.isArray(C)){let U=0;for(let F=0;F<C.length;F++){let Z=C[F],Q=y(Z);_(Z,R.__data,U),typeof Z!="number"&&typeof Z!="boolean"&&!Z.isMatrix3&&!ArrayBuffer.isView(Z)&&(U+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(C,R.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,R.__data)}}function _(R,L,k){typeof R=="number"||typeof R=="boolean"?L[0]=R:R.isMatrix3?(L[0]=R.elements[0],L[1]=R.elements[1],L[2]=R.elements[2],L[3]=0,L[4]=R.elements[3],L[5]=R.elements[4],L[6]=R.elements[5],L[7]=0,L[8]=R.elements[6],L[9]=R.elements[7],L[10]=R.elements[8],L[11]=0):ArrayBuffer.isView(R)?L.set(new R.constructor(R.buffer,R.byteOffset,L.length)):R.toArray(L,k)}function g(R,L,k,D){let A=R.value,C=L+"_"+k;if(D[C]===void 0)return typeof A=="number"||typeof A=="boolean"?D[C]=A:ArrayBuffer.isView(A)?D[C]=A.slice():D[C]=A.clone(),!0;{let U=D[C];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return D[C]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(U.equals(A)===!1)return U.copy(A),!0}}return!1}function v(R){let L=R.uniforms,k=0,D=16;for(let C=0,U=L.length;C<U;C++){let F=Array.isArray(L[C])?L[C]:[L[C]];for(let Z=0,Q=F.length;Z<Q;Z++){let j=F[Z],rt=Array.isArray(j.value)?j.value:[j.value];for(let vt=0,K=rt.length;vt<K;vt++){let ft=rt[vt],nt=y(ft),it=k%D,xt=it%nt.boundary,Dt=it+xt;k+=xt,Dt!==0&&D-Dt<nt.storage&&(k+=D-Dt),j.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=k,k+=nt.storage}}}let A=k%D;return A>0&&(k+=D-A),R.__size=k,R.__cache={},this}function y(R){let L={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(L.boundary=4,L.storage=4):R.isVector2?(L.boundary=8,L.storage=8):R.isVector3||R.isColor?(L.boundary=16,L.storage=12):R.isVector4?(L.boundary=16,L.storage=16):R.isMatrix3?(L.boundary=48,L.storage=48):R.isMatrix4?(L.boundary=64,L.storage=64):R.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(L.boundary=16,L.storage=R.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",R),L}function S(R){let L=R.target;L.removeEventListener("dispose",S);let k=o.indexOf(L.__bindingPointIndex);o.splice(k,1),n.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function N(){for(let R in s)n.deleteBuffer(s[R]);o=[],s={},r={}}return{bind:h,update:c,dispose:N}}var tA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gs=null;function eA(){return gs===null&&(gs=new gc(tA,16,16,or,Ji),gs.name="DFG_LUT",gs.minFilter=Fn,gs.magFilter=Fn,gs.wrapS=us,gs.wrapT=us,gs.generateMipmaps=!1,gs.needsUpdate=!0),gs}var Ru=class{constructor(t={}){let{canvas:e=Eg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Ei}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;let g=m,v=new Set([Xc,Wc,Gc]),y=new Set([Ei,ji,bo,Mo,Vc,Hc]),S=new Uint32Array(4),N=new Int32Array(4),R=new ct,L=null,k=null,D=[],A=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,F=!1,Z=null,Q=null,j=null,rt=null;this._outputColorSpace=Mn;let vt=0,K=0,ft=null,nt=-1,it=null,xt=new En,Dt=new En,Ot=null,pe=new De(0),qt=0,ce=e.width,at=e.height,st=1,gt=null,St=null,pt=new En(0,0,ce,at),Kt=new En(0,0,ce,at),he=!1,le=new _a,Zt=!1,yt=!1,Wt=new Sn,se=new ct,Ae=new En,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ee(){return ft===null?st:1}let tt=i;function un(M,z){return e.getContext(M,z)}let Ge,H,E,ot,ht,Mt,Gt,Yt,Et,Ct,Qt,ue,$t,te,xe,Me,Oe,et,Jt,bt,Ut,re,kt;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",ze,!1),e.addEventListener("webglcontextrestored",We,!1),e.addEventListener("webglcontextcreationerror",kn,!1),tt===null){let z="webgl2";if(tt=un(z,M),tt===null)throw un(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(M){throw e.removeEventListener("webglcontextlost",ze,!1),e.removeEventListener("webglcontextrestored",We,!1),e.removeEventListener("webglcontextcreationerror",kn,!1),Ue("WebGLRenderer: "+M.message),M}function ve(){Ge=new lS(tt),Ge.init(),Ut=new Yw(tt,Ge),H=new KM(tt,Ge,t,Ut),E=new qw(tt,Ge),H.reversedDepthBuffer&&d&&E.buffers.depth.setReversed(!0),Q=tt.createFramebuffer(),j=tt.createFramebuffer(),rt=tt.createFramebuffer(),ot=new hS(tt),ht=new Lw,Mt=new $w(tt,Ge,E,ht,H,Ut,ot),Gt=new aS(U),Yt=new db(tt),re=new ZM(tt,Yt),Et=new cS(tt,Yt,ot,re),Ct=new dS(tt,Et,Yt,re,ot),et=new fS(tt,H,Mt),xe=new QM(ht),Qt=new Pw(U,Gt,Ge,H,re,xe),ue=new Kw(U,ht),$t=new kw,te=new Bw(Ge),Oe=new jM(U,Gt,E,Ct,_,h),Me=new Xw(U,Ct,H),kt=new Qw(tt,ot,H,E),Jt=new JM(tt,Ge,ot),bt=new uS(tt,Ge,ot),ot.programs=Qt.programs,U.capabilities=H,U.extensions=Ge,U.properties=ht,U.renderLists=$t,U.shadowMap=Me,U.state=E,U.info=ot}g!==Ei&&(C=new mS(g,e.width,e.height,a,s,r));let oe=new gd(U,tt);this.xr=oe,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let M=Ge.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ge.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(M){M!==void 0&&(st=M,this.setSize(ce,at,!1))},this.getSize=function(M){return M.set(ce,at)},this.setSize=function(M,z,X=!0){if(oe.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=M,at=z,e.width=Math.floor(M*st),e.height=Math.floor(z*st),X===!0&&(e.style.width=M+"px",e.style.height=z+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(ce*st,at*st).floor()},this.setDrawingBufferSize=function(M,z,X){ce=M,at=z,st=X,e.width=Math.floor(M*X),e.height=Math.floor(z*X),this.setViewport(0,0,M,z)},this.setEffects=function(M){if(g===Ei){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let z=0;z<M.length;z++)if(M[z].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(xt)},this.getViewport=function(M){return M.copy(pt)},this.setViewport=function(M,z,X,q){M.isVector4?pt.set(M.x,M.y,M.z,M.w):pt.set(M,z,X,q),E.viewport(xt.copy(pt).multiplyScalar(st).round())},this.getScissor=function(M){return M.copy(Kt)},this.setScissor=function(M,z,X,q){M.isVector4?Kt.set(M.x,M.y,M.z,M.w):Kt.set(M,z,X,q),E.scissor(Dt.copy(Kt).multiplyScalar(st).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(M){E.setScissorTest(he=M)},this.setOpaqueSort=function(M){gt=M},this.setTransparentSort=function(M){St=M},this.getClearColor=function(M){return M.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(M=!0,z=!0,X=!0){let q=0;if(M){let G=!1;if(ft!==null){let It=ft.texture.format;G=v.has(It)}if(G){let It=ft.texture.type,lt=y.has(It),Lt=Oe.getClearColor(),wt=Oe.getClearAlpha(),At=Lt.r,jt=Lt.g,_e=Lt.b;lt?(S[0]=At,S[1]=jt,S[2]=_e,S[3]=wt,tt.clearBufferuiv(tt.COLOR,0,S)):(N[0]=At,N[1]=jt,N[2]=_e,N[3]=wt,tt.clearBufferiv(tt.COLOR,0,N))}else q|=tt.COLOR_BUFFER_BIT}z&&(q|=tt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(q|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&tt.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),Z=M},this.dispose=function(){e.removeEventListener("webglcontextlost",ze,!1),e.removeEventListener("webglcontextrestored",We,!1),e.removeEventListener("webglcontextcreationerror",kn,!1),Oe.dispose(),$t.dispose(),te.dispose(),ht.dispose(),Gt.dispose(),Ct.dispose(),re.dispose(),kt.dispose(),Qt.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Nr),oe.removeEventListener("sessionend",pi),mi.stop()};function ze(M){M.preventDefault(),fa("WebGLRenderer: Context Lost."),F=!0}function We(){fa("WebGLRenderer: Context Restored."),F=!1;let M=ot.autoReset,z=Me.enabled,X=Me.autoUpdate,q=Me.needsUpdate,G=Me.type;ve(),ot.autoReset=M,Me.enabled=z,Me.autoUpdate=X,Me.needsUpdate=q,Me.type=G}function kn(M){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function On(M){let z=M.target;z.removeEventListener("dispose",On),dr(z)}function dr(M){Yn(M),ht.remove(M)}function Yn(M){let z=ht.get(M).programs;z!==void 0&&(z.forEach(function(X){Qt.releaseProgram(X)}),M.isShaderMaterial&&Qt.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,X,q,G,It){z===null&&(z=Fe);let lt=G.isMesh&&G.matrixWorld.determinantAffine()<0,Lt=W(M,z,X,q,G);E.setMaterial(q,lt);let wt=X.index,At=1;if(q.wireframe===!0){if(wt=Et.getWireframeAttribute(X),wt===void 0)return;At=2}let jt=X.drawRange,_e=X.attributes.position,Pt=jt.start*At,Xt=(jt.start+jt.count)*At;It!==null&&(Pt=Math.max(Pt,It.start*At),Xt=Math.min(Xt,(It.start+It.count)*At)),wt!==null?(Pt=Math.max(Pt,0),Xt=Math.min(Xt,wt.count)):_e!=null&&(Pt=Math.max(Pt,0),Xt=Math.min(Xt,_e.count));let Pe=Xt-Pt;if(Pe<0||Pe===1/0)return;re.setup(G,q,Lt,X,wt);let fe,we=Jt;if(wt!==null&&(fe=Yt.get(wt),we=bt,we.setIndex(fe)),G.isMesh)q.wireframe===!0?(E.setLineWidth(q.wireframeLinewidth*Ee()),we.setMode(tt.LINES)):we.setMode(tt.TRIANGLES);else if(G.isLine){let hn=q.linewidth;hn===void 0&&(hn=1),E.setLineWidth(hn*Ee()),G.isLineSegments?we.setMode(tt.LINES):G.isLineLoop?we.setMode(tt.LINE_LOOP):we.setMode(tt.LINE_STRIP)}else G.isPoints?we.setMode(tt.POINTS):G.isSprite&&we.setMode(tt.TRIANGLES);if(G.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))we.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let hn=G._multiDrawStarts,Ht=G._multiDrawCounts,yn=G._multiDrawCount,Ce=wt?Yt.get(wt).bytesPerElement:1,an=ht.get(q).currentProgram.getUniforms();for(let ne=0;ne<yn;ne++)an.setValue(tt,"_gl_DrawID",ne),we.render(hn[ne]/Ce,Ht[ne])}else if(G.isInstancedMesh)we.renderInstances(Pt,Pe,G.count);else if(X.isInstancedBufferGeometry){let hn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ht=Math.min(X.instanceCount,hn);we.renderInstances(Pt,Pe,Ht)}else we.render(Pt,Pe)};function Ri(M,z,X,q){Z!==null&&M.isNodeMaterial&&Z.setObject(q,M),Zt===!0&&xe.setState(M,X,!1),M.transparent===!0&&M.side===ki&&M.forceSinglePass===!1?(M.side=hi,M.needsUpdate=!0,Ms(M,z,q),M.side=nr,M.needsUpdate=!0,Ms(M,z,q),M.side=ki):Ms(M,z,q)}this.compile=function(M,z,X=null){X===null&&(X=M),Z!==null&&Z.renderStart(M,z,X),k=te.get(X),k.init(z),A.push(k),X.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(k.pushLight(G),G.castShadow&&k.pushShadow(G))}),M!==X&&M.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(k.pushLight(G),G.castShadow&&k.pushShadow(G))}),k.setupLights(),Z!==null&&Z.updateLights(k.state.lightsArray),yt=this.localClippingEnabled,Zt=xe.init(this.clippingPlanes,yt),Zt===!0&&xe.setGlobalState(this.clippingPlanes,z),Z!==null&&Me.render(k.state.shadowsArray,X,z);let q=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let It=G.material;if(It)if(Array.isArray(It))for(let lt=0;lt<It.length;lt++){let Lt=It[lt];Ri(Lt,X,z,G),q.add(Lt)}else Ri(It,X,z,G),q.add(It)}),k=A.pop(),Z!==null&&Z.renderEnd(),q},this.compileAsync=function(M,z,X=null){let q=this.compile(M,z,X);return new Promise(G=>{function It(){if(q.forEach(function(lt){let wt=ht.get(lt).currentProgram;(wt===void 0||wt.isReady())&&q.delete(lt)}),q.size===0){G(M);return}setTimeout(It,10)}Ge.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Us=null;function kr(M){Us&&Us(M)}function Nr(){mi.stop()}function pi(){mi.start()}let mi=new ny;mi.setAnimationLoop(kr),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(M){Us=M,oe.setAnimationLoop(M),M===null?mi.stop():mi.start()},oe.addEventListener("sessionstart",Nr),oe.addEventListener("sessionend",pi),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;Z!==null&&Z.renderStart(M,z);let X=oe.enabled===!0&&oe.isPresenting===!0,q=C!==null&&(ft===null||X)&&C.begin(U,ft);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(z),z=oe.getCamera()),M.isScene===!0&&M.onBeforeRender(U,M,z,ft),k=te.get(M,A.length),k.init(z),k.state.textureUnits=Mt.getTextureUnits(),A.push(k),Wt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),le.setFromProjectionMatrix(Wt,qi,z.reversedDepth),yt=this.localClippingEnabled,Zt=xe.init(this.clippingPlanes,yt),L=$t.get(M,D.length),L.init(),D.push(L),oe.enabled===!0&&oe.isPresenting===!0){let lt=U.xr.getDepthSensingMesh();lt!==null&&rs(lt,z,-1/0,U.sortObjects)}rs(M,z,0,U.sortObjects),L.finish(),Z!==null&&Z.updateLights(k.state.lightsArray),U.sortObjects===!0&&L.sort(gt,St),Se=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Se&&Oe.addToRenderList(L,M),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Zt===!0&&xe.beginShadows();let G=k.state.shadowsArray;if(Me.render(G,M,z),Zt===!0&&xe.endShadows(),(q&&C.hasRenderPass())===!1){let lt=L.opaque,Lt=L.transmissive;if(k.setupLights(),z.isArrayCamera){let wt=z.cameras;if(Lt.length>0)for(let At=0,jt=wt.length;At<jt;At++){let _e=wt[At];Oi(lt,Lt,M,_e)}Se&&Oe.render(M);for(let At=0,jt=wt.length;At<jt;At++){let _e=wt[At];jn(L,M,_e,_e.viewport)}}else Lt.length>0&&Oi(lt,Lt,M,z),Se&&Oe.render(M),jn(L,M,z)}ft!==null&&K===0&&(Mt.updateMultisampleRenderTarget(ft),Mt.updateRenderTargetMipmap(ft)),q&&C.end(U),M.isScene===!0&&M.onAfterRender(U,M,z),re.resetDefaultState(),nt=-1,it=null,A.pop(),A.length>0?(k=A[A.length-1],Mt.setTextureUnits(k.state.textureUnits),Zt===!0&&xe.setGlobalState(U.clippingPlanes,k.state.camera)):k=null,D.pop(),D.length>0?L=D[D.length-1]:L=null,Z!==null&&Z.renderEnd()};function rs(M,z,X,q){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLightProbeGrid)k.pushLightProbeGrid(M);else if(M.isLight)k.pushLight(M),M.castShadow&&k.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||M.intersectsFrustum(le)){q&&Ae.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Wt);let lt=Ct.update(M),Lt=M.material;Lt.visible&&L.push(M,lt,Lt,X,Ae.z,null,z)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||M.intersectsFrustum(le))){let lt=Ct.update(M),Lt=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ae.copy(M.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Ae.copy(lt.boundingSphere.center)),Ae.applyMatrix4(M.matrixWorld).applyMatrix4(Wt)),Array.isArray(Lt)){let wt=lt.groups;for(let At=0,jt=wt.length;At<jt;At++){let _e=wt[At],Pt=Lt[_e.materialIndex];Pt&&Pt.visible&&L.push(M,lt,Pt,X,Ae.z,_e,z)}}else Lt.visible&&L.push(M,lt,Lt,X,Ae.z,null,z)}}let It=M.children;for(let lt=0,Lt=It.length;lt<Lt;lt++)rs(It[lt],z,X,q)}function jn(M,z,X,q){let{opaque:G,transmissive:It,transparent:lt}=M;k.setupLightsView(X),Zt===!0&&xe.setGlobalState(U.clippingPlanes,X),q&&E.viewport(xt.copy(q)),G.length>0&&Rt(G,z,X),It.length>0&&Rt(It,z,X),lt.length>0&&Rt(lt,z,X),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Oi(M,z,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[q.id]===void 0){let Pt=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");k.state.transmissionRenderTarget[q.id]=new xi(1,1,{generateMipmaps:!0,type:Pt?Ji:Ei,minFilter:sr,samples:Math.max(4,H.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let It=k.state.transmissionRenderTarget[q.id],lt=q.viewport||xt;It.setSize(lt.z*U.transmissionResolutionScale,lt.w*U.transmissionResolutionScale);let Lt=U.getRenderTarget(),wt=U.getActiveCubeFace(),At=U.getActiveMipmapLevel();U.setRenderTarget(It),U.getClearColor(pe),qt=U.getClearAlpha(),qt<1&&U.setClearColor(16777215,.5),U.clear(),Se&&Oe.render(X);let jt=U.toneMapping;U.toneMapping=Yi;let _e=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),k.setupLightsView(q),Zt===!0&&xe.setGlobalState(U.clippingPlanes,q),Rt(M,X,q),Mt.updateMultisampleRenderTarget(It),Mt.updateRenderTargetMipmap(It),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Xt=0,Pe=z.length;Xt<Pe;Xt++){let fe=z[Xt],{object:we,geometry:hn,material:Ht,group:yn}=fe;if(Ht.side===ki&&we.layers.test(q.layers)){let Ce=Ht.side;Ht.side=hi,Ht.needsUpdate=!0,Tt(we,X,q,hn,Ht,yn),Ht.side=Ce,Ht.needsUpdate=!0,Pt=!0}}Pt===!0&&(Mt.updateMultisampleRenderTarget(It),Mt.updateRenderTargetMipmap(It))}U.setRenderTarget(Lt,wt,At),U.setClearColor(pe,qt),_e!==void 0&&(q.viewport=_e),U.toneMapping=jt}function Rt(M,z,X){let q=z.isScene===!0?z.overrideMaterial:null;for(let G=0,It=M.length;G<It;G++){let lt=M[G],{object:Lt,geometry:wt,group:At}=lt,jt=lt.material;jt.allowOverride===!0&&q!==null&&(jt=q),Lt.layers.test(X.layers)&&Tt(Lt,z,X,wt,jt,At)}}function Tt(M,z,X,q,G,It){Z!==null&&G.isNodeMaterial&&Z.setObject(M,G),M.onBeforeRender(U,z,X,q,G,It),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(U,z,X,q,M,It),G.transparent===!0&&G.side===ki&&G.forceSinglePass===!1?(G.side=hi,G.needsUpdate=!0,U.renderBufferDirect(X,z,q,G,M,It),G.side=nr,G.needsUpdate=!0,U.renderBufferDirect(X,z,q,G,M,It),G.side=ki):U.renderBufferDirect(X,z,q,G,M,It),M.onAfterRender(U,z,X,q,G,It)}function Ms(M,z,X){z.isScene!==!0&&(z=Fe);let q=ht.get(M),G=k.state.lights,It=k.state.shadowsArray,lt=G.state.version,Lt=Qt.getParameters(M,G.state,It,z,X,k.state.lightProbeGridArray),wt=Qt.getProgramCacheKey(Lt),At=q.programs;q.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let jt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;q.envMap=Gt.get(M.envMap||q.environment,jt),q.envMapRotation=q.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,At===void 0&&(M.addEventListener("dispose",On),At=new Map,q.programs=At);let _e=At.get(wt);if(_e!==void 0){if(q.currentProgram===_e&&q.lightsStateVersion===lt)return zi(M,Lt),_e}else Lt.uniforms=Qt.getUniforms(M),Z!==null&&M.isNodeMaterial&&Z.build(M,X,Lt),M.onBeforeCompile(Lt,U),_e=Qt.acquireProgram(Lt,wt),At.set(wt,_e),q.uniforms=Lt.uniforms;let Pt=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Pt.clippingPlanes=xe.uniform),zi(M,Lt),q.needsLights=$(M),q.lightsStateVersion=lt,q.needsLights&&(Pt.ambientLightColor.value=G.state.ambient,Pt.lightProbe.value=G.state.probe,Pt.sunLights.value=G.state.sun,Pt.sunLightShadows.value=G.state.sunShadow,Pt.directionalLights.value=G.state.directional,Pt.directionalLightShadows.value=G.state.directionalShadow,Pt.spotLights.value=G.state.spot,Pt.spotLightShadows.value=G.state.spotShadow,Pt.rectAreaLights.value=G.state.rectArea,Pt.ltc_1.value=G.state.rectAreaLTC1,Pt.ltc_2.value=G.state.rectAreaLTC2,Pt.pointLights.value=G.state.point,Pt.pointLightShadows.value=G.state.pointShadow,Pt.hemisphereLights.value=G.state.hemi,Pt.sunShadowMatrix.value=G.state.sunShadowMatrix,Pt.sunShadowCascade.value=G.state.sunShadowCascade,Pt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Pt.spotLightMatrix.value=G.state.spotLightMatrix,Pt.spotLightMap.value=G.state.spotLightMap,Pt.pointShadowMatrix.value=G.state.pointShadowMatrix),q.lightProbeGrid=k.state.lightProbeGridArray.length>0,q.currentProgram=_e,q.uniformsList=null,_e}function Ie(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=Ao.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function zi(M,z){let X=ht.get(M);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function I(M,z){if(M.length===0)return null;if(M.length===1)return M[0].texture!==null?M[0]:null;R.setFromMatrixPosition(z.matrixWorld);for(let X=0,q=M.length;X<q;X++){let G=M[X];if(G.texture!==null&&G.boundingBox.containsPoint(R))return G}return null}function W(M,z,X,q,G){z.isScene!==!0&&(z=Fe),Mt.resetTextureUnits();let It=z.fog,lt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,Lt=ft===null?U.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Je.workingColorSpace,wt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,At=Gt.get(q.envMap||lt,wt),jt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,_e=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pt=!!X.morphAttributes.position,Xt=!!X.morphAttributes.normal,Pe=!!X.morphAttributes.color,fe=Yi;q.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(fe=U.toneMapping);let we=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,hn=we!==void 0?we.length:0,Ht=ht.get(q),yn=k.state.lights;if(Zt===!0&&(yt===!0||M!==it)){let de=M===it&&q.id===nt;xe.setState(q,M,de)}let Ce=!1;q.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==yn.state.version||Ht.outputColorSpace!==Lt||G.isBatchedMesh&&Ht.batching===!1||!G.isBatchedMesh&&Ht.batching===!0||G.isBatchedMesh&&Ht.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ht.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ht.instancing===!1||!G.isInstancedMesh&&Ht.instancing===!0||G.isSkinnedMesh&&Ht.skinning===!1||!G.isSkinnedMesh&&Ht.skinning===!0||G.isInstancedMesh&&Ht.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ht.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ht.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ht.instancingMorph===!1&&G.morphTexture!==null||Ht.envMap!==At||q.fog===!0&&Ht.fog!==It||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==xe.numPlanes||Ht.numIntersection!==xe.numIntersection)||Ht.vertexAlphas!==jt||Ht.vertexTangents!==_e||Ht.morphTargets!==Pt||Ht.morphNormals!==Xt||Ht.morphColors!==Pe||Ht.toneMapping!==fe||Ht.morphTargetsCount!==hn||!!Ht.lightProbeGrid!=k.state.lightProbeGridArray.length>0)&&(Ce=!0):(Ce=!0,Ht.__version=q.version);let an=Ht.currentProgram;Ce===!0&&(an=Ms(q,z,G),Z&&q.isNodeMaterial&&Z.onUpdateProgram(q,an,Ht));let ne=!1,Ke=!1,Nn=!1,Ze=an.getUniforms(),fn=Ht.uniforms;if(E.useProgram(an.program)&&(ne=!0,Ke=!0,Nn=!0),q.id!==nt&&(nt=q.id,Ke=!0),Ht.needsLights){let de=I(k.state.lightProbeGridArray,G);Ht.lightProbeGrid!==de&&(Ht.lightProbeGrid=de,Ke=!0)}if(ne||it!==M){E.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Ze.setValue(tt,"projectionMatrix",M.projectionMatrix),Ze.setValue(tt,"viewMatrix",M.matrixWorldInverse);let bi=Ze.map.cameraPosition;bi!==void 0&&bi.setValue(tt,se.setFromMatrixPosition(M.matrixWorld)),H.logarithmicDepthBuffer&&Ze.setValue(tt,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ze.setValue(tt,"isOrthographic",M.isOrthographicCamera===!0),it!==M&&(it=M,Ke=!0,Nn=!0)}if(Ht.needsLights&&(yn.state.sunShadowMap.length>0&&Ze.setValue(tt,"sunShadowMap",yn.state.sunShadowMap,Mt),yn.state.directionalShadowMap.length>0&&Ze.setValue(tt,"directionalShadowMap",yn.state.directionalShadowMap,Mt),yn.state.spotShadowMap.length>0&&Ze.setValue(tt,"spotShadowMap",yn.state.spotShadowMap,Mt),yn.state.pointShadowMap.length>0&&Ze.setValue(tt,"pointShadowMap",yn.state.pointShadowMap,Mt)),G.isSkinnedMesh){Ze.setOptional(tt,G,"bindMatrix"),Ze.setOptional(tt,G,"bindMatrixInverse");let de=G.skeleton;de&&(de.boneTexture===null&&de.computeBoneTexture(),Ze.setValue(tt,"boneTexture",de.boneTexture,Mt))}G.isBatchedMesh&&(Ze.setOptional(tt,G,"batchingTexture"),Ze.setValue(tt,"batchingTexture",G._matricesTexture,Mt),Ze.setOptional(tt,G,"batchingIdTexture"),Ze.setValue(tt,"batchingIdTexture",G._indirectTexture,Mt),Ze.setOptional(tt,G,"batchingColorTexture"),G._colorsTexture!==null&&Ze.setValue(tt,"batchingColorTexture",G._colorsTexture,Mt));let Cn=X.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&et.update(G,X,an),(Ke||Ht.receiveShadow!==G.receiveShadow)&&(Ht.receiveShadow=G.receiveShadow,Ze.setValue(tt,"receiveShadow",G.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(fn.envMapIntensity.value=z.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=eA()),Ke){if(Ze.setValue(tt,"toneMappingExposure",U.toneMappingExposure),Ht.needsLights&&O(fn,Nn),It&&q.fog===!0&&ue.refreshFogUniforms(fn,It),ue.refreshMaterialUniforms(fn,q,st,at,k.state.transmissionRenderTarget[M.id]),Ht.needsLights&&Ht.lightProbeGrid){let de=Ht.lightProbeGrid;fn.probesSH.value=de.texture,fn.probesMin.value.copy(de.boundingBox.min),fn.probesMax.value.copy(de.boundingBox.max),fn.probesResolution.value.copy(de.resolution)}Ao.upload(tt,Ie(Ht),fn,Mt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ao.upload(tt,Ie(Ht),fn,Mt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ze.setValue(tt,"center",G.center),Ze.setValue(tt,"modelViewMatrix",G.modelViewMatrix),Ze.setValue(tt,"normalMatrix",G.normalMatrix),Ze.setValue(tt,"modelMatrix",G.matrixWorld),q.uniformsGroups!==void 0){let de=q.uniformsGroups;for(let bi=0,Bi=de.length;bi<Bi;bi++){let Fs=de[bi];kt.update(Fs,an),kt.bind(Fs,an)}}return an}function O(M,z){M.ambientLightColor.needsUpdate=z,M.lightProbe.needsUpdate=z,M.sunLights.needsUpdate=z,M.sunLightShadows.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function $(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return vt},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(M,z,X){let q=ht.get(M);q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ht.get(M.texture).__webglTexture=z,ht.get(M.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,z){let X=ht.get(M);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(M,z=0,X=0){ft=M,vt=z,K=X;let q=null,G=!1,It=!1;if(M){let Lt=ht.get(M);if(Lt.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(tt.FRAMEBUFFER,Lt.__webglFramebuffer),xt.copy(M.viewport),Dt.copy(M.scissor),Ot=M.scissorTest,E.viewport(xt),E.scissor(Dt),E.setScissorTest(Ot),nt=-1;return}else if(Lt.__webglFramebuffer===void 0)Mt.setupRenderTarget(M);else if(Lt.__hasExternalTextures)Mt.rebindTextures(M,ht.get(M.texture).__webglTexture,ht.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let jt=M.depthTexture;if(Lt.__boundDepthTexture!==jt){if(jt!==null&&ht.has(jt)&&(M.width!==jt.image.width||M.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(M)}}let wt=M.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(It=!0);let At=ht.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(At[z])?q=At[z][X]:q=At[z],G=!0):M.samples>0&&Mt.useMultisampledRTT(M)===!1?q=ht.get(M).__webglMultisampledFramebuffer:Array.isArray(At)?q=At[X]:q=At,xt.copy(M.viewport),Dt.copy(M.scissor),Ot=M.scissorTest}else xt.copy(pt).multiplyScalar(st).floor(),Dt.copy(Kt).multiplyScalar(st).floor(),Ot=he;if(X!==0&&(q=Q),E.bindFramebuffer(tt.FRAMEBUFFER,q)&&E.drawBuffers(M,q),E.viewport(xt),E.scissor(Dt),E.setScissorTest(Ot),G){let Lt=ht.get(M.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+z,Lt.__webglTexture,X)}else if(It){let Lt=z;for(let wt=0;wt<M.textures.length;wt++){let At=ht.get(M.textures[wt]);tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0+wt,At.__webglTexture,X,Lt)}}else if(M!==null&&X!==0){let Lt=ht.get(M.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Lt.__webglTexture,X)}nt=-1};function B(M){let z=ht.get(M);return(z.__readFormat!==M.format||z.__readType!==M.type)&&(z.__readFormat=M.format,z.__readType=M.type,z.__formatReadable=H.textureFormatReadable(M.format),z.__typeReadable=H.textureTypeReadable(M.type)),z}this.readRenderTargetPixels=function(M,z,X,q,G,It,lt,Lt=0){if(!(M&&M.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=ht.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&lt!==void 0&&(wt=wt[lt]),wt){E.bindFramebuffer(tt.FRAMEBUFFER,wt);try{let At=M.textures[Lt],jt=At.format,_e=At.type;M.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+Lt);let Pt=B(At);if(Pt.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-q&&X>=0&&X<=M.height-G&&tt.readPixels(z,X,q,G,Ut.convert(jt),Ut.convert(_e),It)}finally{let At=ft!==null?ht.get(ft).__webglFramebuffer:null;E.bindFramebuffer(tt.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(M,z,X,q,G,It,lt,Lt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=ht.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&lt!==void 0&&(wt=wt[lt]),wt)if(z>=0&&z<=M.width-q&&X>=0&&X<=M.height-G){E.bindFramebuffer(tt.FRAMEBUFFER,wt);let At=M.textures[Lt],jt=At.format,_e=At.type;M.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+Lt);let Pt=B(At);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,Xt),tt.bufferData(tt.PIXEL_PACK_BUFFER,It.byteLength,tt.STREAM_READ),tt.readPixels(z,X,q,G,Ut.convert(jt),Ut.convert(_e),0),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null);let Pe=ft!==null?ht.get(ft).__webglFramebuffer:null;E.bindFramebuffer(tt.FRAMEBUFFER,Pe);let fe=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await Rg(tt,fe,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,Xt),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,It),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),tt.deleteBuffer(Xt),tt.deleteSync(fe),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,z=null,X=0){let q=Math.pow(2,-X),G=Math.floor(M.image.width*q),It=Math.floor(M.image.height*q),lt=z!==null?z.x:0,Lt=z!==null?z.y:0;Mt.setTexture2D(M,0),tt.copyTexSubImage2D(tt.TEXTURE_2D,X,0,0,lt,Lt,G,It),E.unbindTexture()},this.copyTextureToTexture=function(M,z,X=null,q=null,G=0,It=0){let lt,Lt,wt,At,jt,_e,Pt,Xt,Pe,fe=M.isCompressedTexture?M.mipmaps[It]:M.image;if(X!==null)lt=X.max.x-X.min.x,Lt=X.max.y-X.min.y,wt=X.isBox3?X.max.z-X.min.z:1,At=X.min.x,jt=X.min.y,_e=X.isBox3?X.min.z:0;else{let fn=Math.pow(2,-G);lt=Math.floor(fe.width*fn),Lt=Math.floor(fe.height*fn),M.isDataArrayTexture?wt=fe.depth:M.isData3DTexture?wt=Math.floor(fe.depth*fn):wt=1,At=0,jt=0,_e=0}q!==null?(Pt=q.x,Xt=q.y,Pe=q.z):(Pt=0,Xt=0,Pe=0);let we=Ut.convert(z.format),hn=Ut.convert(z.type),Ht;z.isData3DTexture?(Mt.setTexture3D(z,0),Ht=tt.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Mt.setTexture2DArray(z,0),Ht=tt.TEXTURE_2D_ARRAY):(Mt.setTexture2D(z,0),Ht=tt.TEXTURE_2D),E.activeTexture(tt.TEXTURE0),E.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,z.flipY),E.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),E.pixelStorei(tt.UNPACK_ALIGNMENT,z.unpackAlignment);let yn=E.getParameter(tt.UNPACK_ROW_LENGTH),Ce=E.getParameter(tt.UNPACK_IMAGE_HEIGHT),an=E.getParameter(tt.UNPACK_SKIP_PIXELS),ne=E.getParameter(tt.UNPACK_SKIP_ROWS),Ke=E.getParameter(tt.UNPACK_SKIP_IMAGES);E.pixelStorei(tt.UNPACK_ROW_LENGTH,fe.width),E.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,fe.height),E.pixelStorei(tt.UNPACK_SKIP_PIXELS,At),E.pixelStorei(tt.UNPACK_SKIP_ROWS,jt),E.pixelStorei(tt.UNPACK_SKIP_IMAGES,_e);let Nn=M.isDataArrayTexture||M.isData3DTexture,Ze=z.isDataArrayTexture||z.isData3DTexture;if(M.isDepthTexture){let fn=ht.get(M),Cn=ht.get(z),de=ht.get(fn.__renderTarget),bi=ht.get(Cn.__renderTarget);E.bindFramebuffer(tt.READ_FRAMEBUFFER,de.__webglFramebuffer),E.bindFramebuffer(tt.DRAW_FRAMEBUFFER,bi.__webglFramebuffer);for(let Bi=0;Bi<wt;Bi++)Nn&&(tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,ht.get(M).__webglTexture,G,_e+Bi),tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,ht.get(z).__webglTexture,It,Pe+Bi)),tt.blitFramebuffer(At,jt,lt,Lt,Pt,Xt,lt,Lt,tt.DEPTH_BUFFER_BIT,tt.NEAREST);E.bindFramebuffer(tt.READ_FRAMEBUFFER,null),E.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||ht.has(M)){let fn=ht.get(M),Cn=ht.get(z);E.bindFramebuffer(tt.READ_FRAMEBUFFER,j),E.bindFramebuffer(tt.DRAW_FRAMEBUFFER,rt);for(let de=0;de<wt;de++)Nn?tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,fn.__webglTexture,G,_e+de):tt.framebufferTexture2D(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,fn.__webglTexture,G),Ze?tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Cn.__webglTexture,It,Pe+de):tt.framebufferTexture2D(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Cn.__webglTexture,It),G!==0?tt.blitFramebuffer(At,jt,lt,Lt,Pt,Xt,lt,Lt,tt.COLOR_BUFFER_BIT,tt.NEAREST):Ze?tt.copyTexSubImage3D(Ht,It,Pt,Xt,Pe+de,At,jt,lt,Lt):tt.copyTexSubImage2D(Ht,It,Pt,Xt,At,jt,lt,Lt);E.bindFramebuffer(tt.READ_FRAMEBUFFER,null),E.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else Ze?M.isDataTexture||M.isData3DTexture?tt.texSubImage3D(Ht,It,Pt,Xt,Pe,lt,Lt,wt,we,hn,fe.data):z.isCompressedArrayTexture?tt.compressedTexSubImage3D(Ht,It,Pt,Xt,Pe,lt,Lt,wt,we,fe.data):tt.texSubImage3D(Ht,It,Pt,Xt,Pe,lt,Lt,wt,we,hn,fe):M.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,It,Pt,Xt,lt,Lt,we,hn,fe.data):M.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,It,Pt,Xt,fe.width,fe.height,we,fe.data):tt.texSubImage2D(tt.TEXTURE_2D,It,Pt,Xt,lt,Lt,we,hn,fe);E.pixelStorei(tt.UNPACK_ROW_LENGTH,yn),E.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,Ce),E.pixelStorei(tt.UNPACK_SKIP_PIXELS,an),E.pixelStorei(tt.UNPACK_SKIP_ROWS,ne),E.pixelStorei(tt.UNPACK_SKIP_IMAGES,Ke),It===0&&z.generateMipmaps&&tt.generateMipmap(Ht),E.unbindTexture()},this.initRenderTarget=function(M){ht.get(M).__webglFramebuffer===void 0&&Mt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Mt.setTextureCube(M,0):M.isData3DTexture?Mt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Mt.setTexture2DArray(M,0):Mt.setTexture2D(M,0),E.unbindTexture()},this.resetState=function(){vt=0,K=0,ft=null,E.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(t),e.unpackColorSpace=Je._getUnpackColorSpace()}};var nA=["top","side","bottom"],iA={slab_bottom:1,slab_top:1,stairs:1},cy=[[0,.5,0,1,1,.5],[.5,.5,0,1,1,1],[0,.5,.5,1,1,1],[0,.5,0,.5,1,1]];function sA(n){return!n||!n.shape?null:n.shape==="slab_bottom"?[[0,0,0,1,.5,1]]:n.shape==="slab_top"?[[0,.5,0,1,1,1]]:n.shape==="stairs"?[[0,0,0,1,.5,1],cy[n.facing|0]]:n.shape==="pole"?[[.32,0,.32,.68,1,.68]]:null}function uy(n){let t=n&&n.blocks||[],e=n&&n.items||[],i=new Array(256).fill(null),s=Object.create(null),r=[];for(let C of t){if(!C||typeof C.id!="string")throw new Error("block without id");if(!Number.isInteger(C.n)||C.n<0||C.n>255)throw new Error("bad n for "+C.id);if(i[C.n])throw new Error("duplicate n "+C.n+" ("+C.id+")");if(s[C.id])throw new Error("duplicate id "+C.id);let U=C.colors||{},F=Object.assign({solid:!0,transparent:!1,liquid:!1,emissive:!1,hardness:1,drops:"self",buy:null,maxStack:64,pattern:"plain",kind:"block"},C);if(F.placeable=F.n!==0&&!F.liquid,F.colors={top:U.top||"#888888",side:U.side||U.top||"#888888",bottom:U.bottom||U.top||"#888888"},F.opaque=F.solid&&!F.transparent&&!F.cutout&&!iA[F.shape],F.tile={},F.tileOf&&s[F.tileOf])F.tile=Object.assign({},s[F.tileOf].tile);else if(F.n!==0){let Z={};for(let Q of nA){let j=F.colors[Q]+"|"+(F.pattern==="grass"||F.pattern==="log"||F.pattern==="lamp"||F.pattern==="table"||F.pattern==="stele"||F.pattern==="torch"||F.pattern==="bed"||F.pattern==="snow"||F.pattern==="lantern"||F.pattern==="bookshelf"||F.pattern==="hay"||F.pattern==="barrel"||F.pattern==="chest"||F.pattern==="farmland"?Q:"");Z[j]===void 0&&(Z[j]=r.length,r.push({block:F.id,face:Q,color:F.colors[Q],pattern:F.pattern,accent:F.accent||null,top:F.colors.top})),F.tile[Q]=Z[j]}}i[F.n]=F,s[F.id]=F}if(!s.air)throw new Error("registry needs air");for(let C of e){if(s[C.id])throw new Error("duplicate id "+C.id);s[C.id]=Object.assign({kind:"item",placeable:!1,maxStack:64,buy:null},C)}for(let C in s){let U=s[C].drops;if(U&&U!=="self"&&!s[U])throw new Error(C+" drops unknown "+U)}let o=C=>(typeof C=="number"?i[C]:s[C])||null,a=new Uint8Array(256),h=new Uint8Array(256),c=new Uint8Array(256),p=new Uint8Array(256),f=new Uint8Array(256),d=new Uint8Array(256),m={torch:1,cross:2,small:3,carpet:4,slab_bottom:5,slab_top:6,stairs:7,ramp:8,pole:9},_=new Uint8Array(256),g=new Array(256).fill(null),v=new Uint8Array(256),y=new Uint8Array(256),S=new Uint8Array(256),N=new Uint8Array(256),R=new Uint8Array(256),L=new Int16Array(256).fill(-1),k=new Int16Array(256).fill(-1),D=new Int16Array(256).fill(-1);i.forEach((C,U)=>{C&&(v[U]=C.solid?1:0,y[U]=C.opaque?1:0,S[U]=C.transparent?1:0,N[U]=C.emissive?1:0,R[U]=C.liquid?1:0,a[U]=C.light!=null?C.light:C.emissive?15:0,h[U]=C.liquid?2:0,c[U]=m[C.shape]||0,p[U]=C.cutout?1:0,f[U]=+C.climbable||0,d[U]=C.plant?1:0,_[U]=C.facing|0,C.solid&&(g[U]=sA(C)),U&&(L[U]=C.tile.top,k[U]=C.tile.side,D[U]=C.tile.bottom))});let A=(n&&n.blueprints||[]).map(C=>Object.assign({kind:"blueprint"},C));return{blocks:i.filter(Boolean),items:e.map(C=>s[C.id]),blueprints:A,tiles:r,get:o,toolOf:C=>{let U=C&&s[C];return U&&U.kind==="item"&&U.tool&&typeof U.tool=="object"?U.tool:null},num:C=>{let U=s[C];if(!U||U.kind!=="block")throw new Error("no block "+C);return U.n},name:C=>{let U=o(C);return U?U.name_zh:String(C)},maxStack:C=>{let U=s[C];return U?U.maxStack:64},dropOf:C=>{let U=i[C];return!U||!U.drops?null:U.drops==="self"?U.id:U.drops},breakTime:C=>{let U=i[C];return!U||U.hardness<0?1/0:.25+U.hardness*.55},flat:{solid:v,opaque:y,trans:S,emit:N,liquid:R,tileTop:L,tileSide:k,tileBottom:D,lightEmit:a,attn:h,shape:c,cutout:p,climb:f,plant:d,facing:_,boxes:g}}}var Ps=n=>Math.floor(n/16);var He=(n,t,e)=>(t*16+e)*16+n;var xs=(n,t)=>n+","+t,hy=n=>n.split(",").map(Number);function yd(n,t,e){if(n=Math.floor(n),t=Math.floor(t),e=Math.floor(e),t<0||t>=64)return null;let i=Ps(n),s=Ps(e);return{cx:i,cz:s,i:He(n-i*16,t,e-s*16)}}function fy(n,t,e){let i=[];for(let s=-e;s<=e;s++)for(let r=-e;r<=e;r++){let o=r*r+s*s;o<=e*e+e&&i.push({cx:n+r,cz:t+s,d2:o})}return i.sort((s,r)=>s.d2-r.d2)}function fi(n,t,e,i){let s=(n|0)^Math.imul(t|0,668265261)^Math.imul(e|0,374761393)^Math.imul(i|0,2654435761);return s=Math.imul(s^s>>>15,2246822507),s=Math.imul(s^s>>>13,3266489909),s^=s>>>16,(s>>>0)/4294967296}var ar=(n,t,e)=>fi(n,t,0,e);function rA(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var xd=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],oA=.5*(Math.sqrt(3)-1),Va=(3-Math.sqrt(3))/6;function Ki(n){let t=rA(n),e=new Uint8Array(256);for(let s=0;s<256;s++)e[s]=s;for(let s=255;s>0;s--){let r=Math.floor(t()*(s+1)),o=e[s];e[s]=e[r],e[r]=o}let i=new Uint8Array(512);for(let s=0;s<512;s++)i[s]=e[s&255];return function(s,r){let o=(s+r)*oA,a=Math.floor(s+o),h=Math.floor(r+o),c=(a+h)*Va,p=s-(a-c),f=r-(h-c),d=p>f?1:0,m=1-d,_=p-d+Va,g=f-m+Va,v=p-1+2*Va,y=f-1+2*Va,S=a&255,N=h&255,R=0,L,k;return L=.5-p*p-f*f,L>0&&(k=xd[i[S+i[N]]&7],L*=L,R+=L*L*(k[0]*p+k[1]*f)),L=.5-_*_-g*g,L>0&&(k=xd[i[S+d+i[N+m]]&7],L*=L,R+=L*L*(k[0]*_+k[1]*g)),L=.5-v*v-y*y,L>0&&(k=xd[i[S+1+i[N+1]]&7],L*=L,R+=L*L*(k[0]*v+k[1]*y)),70*R}}function Ls(n,t,e,i){let s=1,r=1,o=0,a=0;for(let h=0;h<i;h++)o+=s*n(t*r,e*r),a+=s,s*=.5,r*=2;return o/a}function _d(n){let t=e=>e*e*(3-2*e);return function(e,i,s){let r=Math.floor(e),o=Math.floor(i),a=Math.floor(s),h=t(e-r),c=t(i-o),p=t(s-a),f=(m,_,g)=>fi(n,r+m,o+_,a+g),d=(m,_,g)=>m+(_-m)*g;return d(d(d(f(0,0,0),f(1,0,0),h),d(f(0,1,0),f(1,1,0),h),c),d(d(f(0,0,1),f(1,0,1),h),d(f(0,1,1),f(1,1,1),h),c),p)}}var To=160,Qi=18,vd=[[0,1],[-1,0],[0,-1],[1,0]];function dy(n,t,e,i,s){return s===1?[i-1-t,n]:s===2?[e-1-n,i-1-t]:s===3?[t,e-1-n]:[n,t]}var aA=(n,t,e)=>e&1?[t,n]:[n,t];function py(n,t,e){let i=new Map,s=t.SEA,r=e&&e.templates||{};function o(h,c){let p=h+","+c;if(i.has(p))return i.get(p);let f=null,d=m=>fi(n+909,h,m,c);if(d(0)<.45&&e&&e.houses&&e.houses.length){let m=Math.floor((h+.2+d(1)*.6)*To),_=Math.floor((c+.2+d(2)*.6)*To),g=t.biomeOf(m,_),v=t.height(m,_),y=(g==="plains"||g==="desert")&&Math.hypot(m,_)>110;if(y&&v>s+1)for(let S=0;S<16&&y;S++)for(let N of[7,14]){let R=t.height(m+Math.round(Math.cos(S*.39)*N),_+Math.round(Math.sin(S*.39)*N));(Math.abs(R-v)>3||R<=s)&&(y=!1)}else y=!1;if(y){let S=[],N=[],R=3+Math.floor(d(3)*4),L=(k,D,A,C)=>{let U=r[k];if(!U)return null;let[F,Z]=aA(U.size[0],U.size[2],C),Q={tpl:k,rot:C,x0:D-(F>>1),z0:A-(Z>>1),y:v,w:F,d:Z,h:U.size[1]};return S.push(Q),Q};L("well",m,_,0),L("lamp_post",m+3,_+3,0),L("lamp_post",m-3,_-3,0);for(let k=0;k<R;k++){let D=k/R*Math.PI*2+d(10+k)*.5,A=9+d(20+k)*3,C=m+Math.round(Math.cos(D)*A),U=_+Math.round(Math.sin(D)*A),F=m-C,Z=_-U,Q=0,j=-1/0;vd.forEach((xt,Dt)=>{let Ot=xt[0]*F+xt[1]*Z;Ot>j&&(j=Ot,Q=Dt)});let rt=e.houses[Math.floor(d(30+k)*e.houses.length)],vt=L(rt,C,U,Q);if(!vt)continue;let K=r[rt],[ft,nt]=dy(K.door[0],K.door[1],K.size[0],K.size[2],Q),it={x:vt.x0+ft+vd[Q][0],z:vt.z0+nt+vd[Q][1]};N.push({ax:m,az:_,bx:it.x,bz:it.z})}f={id:p,x:m,z:_,y:v,biome:g,structures:S,paths:N,villagers:2+Math.floor(d(4)*3)}}}return i.set(p,f),f}function a(h,c,p,f){let d=[];for(let m=Math.floor((c-Qi)/To);m<=Math.floor((f+Qi)/To);m++)for(let _=Math.floor((h-Qi)/To);_<=Math.floor((p+Qi)/To);_++){let g=o(_,m);g&&g.x+Qi>=h&&g.x-Qi<=p&&g.z+Qi>=c&&g.z-Qi<=f&&d.push(g)}return d}return{plan:o,around:a,chunk:(h,c)=>a(h*16,c*16,h*16+16-1,c*16+16-1)}}function my(n,t,e,i,s,r,o){let a=t*16,h=e*16,c=(_,g)=>_>=a&&_<a+16&&g>=h&&g<h+16,p=i.biome==="desert",f=p?s.desert||{}:{},d=_=>{let g=s.palette[_];if(!g)return null;let v=f[g]||g;return r.byId(v)},m=p?r.byId("sandstone"):r.byId("cobblestone");for(let _ of i.paths){let g=Math.max(Math.abs(_.bx-_.ax),Math.abs(_.bz-_.az));for(let v=0;v<=g;v++){let y=Math.round(_.ax+(_.bx-_.ax)*v/g),S=Math.round(_.az+(_.bz-_.az)*v/g);if(!c(y,S))continue;let N=o.height(y,S),R=He(y-a,N,S-h);n[R]&&n[R]!==r.water&&(n[R]=r.path);for(let L=N+1;L<Math.min(64,N+4);L++){let k=He(y-a,L,S-h);(n[k]===r.leaves||n[k]===r.log||L===N+1)&&(n[k]=0)}}}for(let _ of i.structures){let g=s.templates[_.tpl];if(!g)continue;let[v,,y]=g.size;for(let S=0;S<y;S++)for(let N=0;N<v;N++){let[R,L]=dy(N,S,v,y,_.rot),k=_.x0+R,D=_.z0+L;if(!c(k,D))continue;let A=k-a,C=D-h;for(let U=_.y-1;U>Math.max(0,_.y-8);U--){let F=He(A,U,C);if(n[F]&&n[F]!==r.water)break;n[F]=m}for(let U=_.y+g.size[1];U<Math.min(64,_.y+g.size[1]+3);U++)n[He(A,U,C)]=0;g.layers.forEach((U,F)=>{let Z=(U[S]||"")[N];if(!Z||Z===" ")return;let Q=_.y+F;Q>=64||(n[He(A,Q,C)]=Z==="."?0:d(Z)||0)})}}}var lr=192;function gy(n,t,e){let i=e&&e.ruins,s=new Map;function r(a,h){let c=a+","+h;if(s.has(c))return s.get(c);let p=null;if(i){let f=_=>ar(n+9001+_*31,a,h),d=a*lr+24+Math.floor(f(2)*(lr-48)),m=h*lr+24+Math.floor(f(3)*(lr-48));if(f(1)<i.chance&&Math.hypot(d,m)>140){let _=i.byBiome[t.biomeOf(d,m)],g=Array.isArray(_)?_[Math.floor(f(4)*_.length)]:_,v=g&&i.templates[g];if(v&&!(t.villages&&t.villages.around(d-40,m-40,d+40,m+40).length)){let y=v.layers[0][0].length,S=v.layers[0].length;p={id:c,kind:g,x:d-(y>>1),z:m-(S>>1),y:t.height(d,m)+(v.yoff||0),w:y,d:S,h:v.layers.length}}}}return s.set(c,p),p}function o(a,h,c,p){let f=[];for(let d=Math.floor((h-32)/lr);d<=Math.floor((p+32)/lr);d++)for(let m=Math.floor((a-32)/lr);m<=Math.floor((c+32)/lr);m++){let _=r(m,d);_&&_.x<=c&&_.x+_.w>a&&_.z<=p&&_.z+_.d>h&&f.push(_)}return f}return{around:o,chunk:(a,h)=>o(a*16,h*16,a*16+16-1,h*16+16-1),at:(a,h)=>o(Math.floor(a),Math.floor(h),Math.floor(a),Math.floor(h))[0]||null}}function yy(n,t,e,i,s,r){let o=s.ruins.templates[i.kind],a=s.ruins.palette,h=t*16,c=e*16,p=o.foundation?r(o.foundation):0,f=r("water");o.layers.forEach((d,m)=>d.forEach((_,g)=>{for(let v=0;v<_.length;v++){let y=_[v];if(y===" ")continue;let S=i.x+v-h,N=i.z+g-c,R=i.y+m;if(!(S<0||S>=16||N<0||N>=16||R<=0||R>=64)&&(n[He(S,R,N)]=y==="."?0:r(a[y]),m===0&&p))for(let L=R-1,k=0;L>0&&k<8;L--,k++){let D=n[He(S,L,N)];if(D&&D!==f)break;n[He(S,L,N)]=p}}}))}function xy(n,t,e){let i=(Math.imul(n,73856093)^Math.imul(t,19349663)^Math.imul(e,83492791))>>>0||1;return()=>{i=i+1831565813>>>0;let s=i;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function _y(n,t,e,i){let s=n.createInventory(27);for(let r of t||[])if(e()<r.p){let o=r.min+Math.floor(e()*(r.max-r.min+1));if(o>0){let a;do a=Math.floor(e()*27);while(s.slots[a]&&s.slots.some(h=>!h));s.slots[a]||(s.slots[a]={id:r.id,count:Math.min(o,i?i(r.id):64)})}}return s}var _i=24;var by={shadow:"\u6697\u5F71\u754C",ocean:"\u6D77\u6D0B",plains:"\u8349\u539F",forest:"\u68EE\u6797",desert:"\u6C99\u6F20",snow:"\u96EA\u5730",bamboo:"\u7AF9\u6797",snowfield:"\u96EA\u539F"},cA=-.5,uA=400,vy=[{ore:"coal",y0:5,y1:55,count:12,chance:1,size:7},{ore:"iron",y0:4,y1:40,count:8,chance:1,size:5},{ore:"gold",y0:3,y1:24,count:3,chance:.8,size:4},{ore:"diamond",y0:2,y1:13,count:2,chance:.6,size:3},{ore:"dark",y0:2,y1:11,count:2,chance:.5,size:3}],Ro=112;function My(n,t,e){let i=K=>t.num(K),s=K=>{try{return i(K)}catch{return 0}},r={air:0,grass:i("grass"),dirt:i("dirt"),stone:i("stone"),sand:i("sand"),water:i("water"),log:i("log"),leaves:i("leaves"),coal:i("coal_ore"),iron:i("iron_ore"),ruby:i("ruby_ore"),gold:i("gold_ore"),diamond:i("diamond_ore"),bedrock:i("bedrock"),stele:i("stele")};Object.assign(r,{portal:s("portal_forest"),sandstone:s("sandstone")||r.stone,cactus:s("cactus"),snow:s("snow")||r.grass,ice:s("ice")||r.water,slog:s("spruce_log")||r.log,sleaves:s("spruce_leaves")||r.leaves}),r.path=s("path")||r.dirt,r.byId=s,r.dark=s("dark_crystal_ore")||r.stone;let o=["flower_rose","flower_marigold","flower_dandelion","flower_hydrangea","flower_cornflower","flower_lavender","flower_peony"].map(s).filter(Boolean);Object.assign(r,{bamboo:s("bamboo"),tallgrass:s("tallgrass"),fern:s("fern"),deadbush:s("deadbush"),mushR:s("mushroom_red"),mushB:s("mushroom_brown")});let a=Ki(n),h=Ki(n+101),c=Ki(n+202),p=Ki(n+303),f=Ki(n+404),d=Ki(n+909);r.snowb=s("snow_block")||r.snow;let m=_d(n+505),_=_d(n+606);function g(K,ft){let nt=Ls(a,K/190,ft/190,3),it=Ls(h,K/55,ft/55,4),xt=Math.max(0,Ls(c,K/130,ft/130,2)-.1),Dt=27+nt*9+it*6+xt*xt*75;return Math.max(4,Math.min(54,Math.floor(Dt)))}let v=Ki(n+808);function y(K,ft){let nt=g(K,ft),it=Ls(v,K/900,ft/900,2),xt=Math.min(1,Math.max(0,(Math.hypot(K,ft)-240)/80)),Dt=Math.min(1,Math.max(0,(-.18-it)/.17)),Ot=Dt*Dt*(3-2*Dt)*xt;return Ot>0&&(nt=Math.round(nt*(1-Ot)+(_i-14)*Ot)),nt<_i-1?Math.max(3,Math.floor(_i-1-(_i-1-nt)*1.8)):nt}function S(K,ft){let nt=(ar(n+3,K,ft)-.5)*.025;return{t:Ls(p,K/420,ft/420,2)+nt,u:Ls(f,K/380,ft/380,2)-nt}}function N(K,ft,nt=y(K,ft)){if(nt<_i-1)return"ocean";let{t:it,u:xt}=S(K,ft);return it<-.3?it<cA&&Math.hypot(K-R,ft-L)>uA?"snowfield":"snow":it>.28&&xt<.05?"desert":xt>.12?it>.25&&xt>.3&&Math.hypot(K-R,ft-L)>200?"bamboo":"forest":"plains"}let R=0,L=0,k=null;function D(){if(k)return k;let K=(ft,nt)=>{let it=y(ft,nt);return it>=_i+2&&Math.abs(y(ft+1,nt)-it)<2&&Math.abs(y(ft,nt+1)-it)<2};for(let ft=0;ft<400;ft+=2)for(let nt=0;nt<Math.max(1,ft*2);nt++){let it=nt/Math.max(1,ft*2)*Math.PI*2,xt=Math.round(Math.cos(it)*ft),Dt=Math.round(Math.sin(it)*ft);if(K(xt,Dt)&&K(xt+3,Dt+2))return k={x:xt+.5,y:y(xt,Dt)+1,z:Dt+.5,stele:{x:xt+3,y:y(xt+3,Dt+2)+1,z:Dt+2},portal:{x:xt-3,y:Math.max(_i+1,y(xt-3,Dt+2))+1,z:Dt+2}},k}return k={x:.5,y:60,z:.5,stele:{x:3,y:58,z:2}},k}function A(K,ft){let nt=[],it=K*16,xt=ft*16,Dt=Math.floor((it-80)/Ro),Ot=Math.floor((it+16+80)/Ro),pe=Math.floor((xt-80)/Ro),qt=Math.floor((xt+16+80)/Ro);for(let ce=pe;ce<=qt;ce++)for(let at=Dt;at<=Ot;at++){let st=he=>fi(n+707,at,he,ce);if(st(0)>.25)continue;let gt=(at+st(1))*Ro,St=(ce+st(2))*Ro,pt=st(3)*Math.PI,Kt=40+st(4)*30;nt.push({ax:gt-Math.cos(pt)*Kt/2,az:St-Math.sin(pt)*Kt/2,dx:Math.cos(pt)*Kt,dz:Math.sin(pt)*Kt,len:Kt,floor:7+Math.floor(st(5)*6),w:1.6+st(6)*1.2})}return nt}function C(K,ft){let nt=new Uint8Array(16384),it=K*16,xt=ft*16,Dt=18,Ot=new Int16Array(Dt*Dt);for(let gt=-1;gt<=16;gt++)for(let St=-1;St<=16;St++)Ot[(gt+1)*Dt+St+1]=y(it+St,xt+gt);let pe=D(),qt=new Array(256);for(let gt=0;gt<16;gt++)for(let St=0;St<16;St++){let pt=it+St,Kt=xt+gt,he=Ot[(gt+1)*Dt+St+1],le=Math.max(Math.abs(Ot[(gt+1)*Dt+St]-he),Math.abs(Ot[(gt+1)*Dt+St+2]-he),Math.abs(Ot[gt*Dt+St+1]-he),Math.abs(Ot[(gt+2)*Dt+St+1]-he))>=3,Zt=qt[gt*16+St]=N(pt,Kt,he),yt=he<=_i+1,Wt,se;Zt==="ocean"||yt||Zt==="desert"?(Wt=r.sand,se=r.sand):le?(Wt=r.stone,se=r.stone):Zt==="snow"?(Wt=r.snow,se=r.dirt):Zt==="snowfield"?(Wt=d(pt/18,Kt/18)>.42?r.ice:r.snowb,se=r.snowb):(Wt=r.grass,se=r.dirt);for(let Ae=0;Ae<=he;Ae++){let Fe;if(Ae===0?Fe=r.bedrock:Ae===he?Fe=Wt:Ae>=he-3?Fe=se:Zt==="desert"&&Ae>=he-7?Fe=r.sandstone:Fe=r.stone,Fe===r.stone&&le&&Ae>=he-4){let Se=fi(n,pt,Ae,Kt);Se<.06?Fe=r.coal:Se<.09?Fe=r.iron:Se<.096&&(Fe=r.ruby)}nt[He(St,Ae,gt)]=Fe}for(let Ae=he+1;Ae<=_i;Ae++)nt[He(St,Ae,gt)]=Ae===_i&&(Zt==="snow"||Zt==="snowfield")?r.ice:r.water}U(nt,K,ft,Ot,Dt);for(let gt=0;gt<vy.length;gt++){let St=vy[gt],pt=r[St.ore];for(let Kt=0;Kt<St.count;Kt++){let he=Wt=>fi(n+31*gt+Wt,K*977+Kt,Wt,ft*131+Kt);if(he(9)>St.chance)continue;let le=Math.floor(he(1)*16),Zt=St.y0+Math.floor(he(2)*(St.y1-St.y0)),yt=Math.floor(he(3)*16);for(let Wt=0;Wt<St.size;Wt++){le>=0&&le<16&&yt>=0&&yt<16&&Zt>0&&Zt<64&&nt[He(le,Zt,yt)]===r.stone&&(nt[He(le,Zt,yt)]=pt);let se=Math.floor(he(10+Wt)*6);se===0?le++:se===1?le--:se===2?Zt++:se===3?Zt--:se===4?yt++:yt--}}}let ce=e?rt.chunk(K,ft):[];F(nt,K,ft,Ot,Dt,qt,pe,ce);for(let gt of ce)my(nt,K,ft,gt,e,r,j);if(vt)for(let gt of vt.chunk(K,ft))yy(nt,K,ft,gt,e,r.byId);let at=pe.stele;if(Math.floor(at.x/16)===K&&Math.floor(at.z/16)===ft){let gt=at.x-it,St=at.z-xt;nt[He(gt,at.y,St)]=r.stele,nt[He(gt,at.y+1,St)]=r.stele}let st=pe.portal;if(r.portal&&st&&Math.floor(st.x/16)===K&&Math.floor(st.z/16)===ft){let gt=st.x-it,St=st.z-xt;for(let pt=Math.max(1,st.y-3);pt<st.y;pt++)(!nt[He(gt,pt,St)]||nt[He(gt,pt,St)]===r.water)&&(nt[He(gt,pt,St)]=r.stone);nt[He(gt,st.y,St)]=r.portal,nt[He(gt,st.y+1,St)]=r.portal}return nt}function U(K,ft,nt,it,xt){let Dt=ft*16,Ot=nt*16,pe=4,qt=16/pe+1,ce=64/pe+1,at=new Float32Array(qt*qt*ce);for(let St=0;St<ce;St++)for(let pt=0;pt<qt;pt++)for(let Kt=0;Kt<qt;Kt++){let he=Dt+Kt*pe,le=St*pe,Zt=Ot+pt*pe,yt=m(he/22,le/14,Zt/22)-.5,Wt=_(he/22,le/14,Zt/22)-.5;at[(St*qt+pt)*qt+Kt]=yt*yt+Wt*Wt}let st=(St,pt,Kt)=>at[(pt*qt+Kt)*qt+St],gt=A(ft,nt);for(let St=0;St<16;St++)for(let pt=0;pt<16;pt++){let Kt=it[(St+1)*xt+pt+1],he=Kt<=_i+1,le=he?Kt-5:Kt,Zt=pt>>2,yt=St>>2,Wt=(pt&3)/pe,se=(St&3)/pe;for(let Se=3;Se<=le;Se++){let Ee=Se>>2,tt=(Se&3)/pe,un=st(Zt,Ee,yt)+(st(Zt+1,Ee,yt)-st(Zt,Ee,yt))*Wt,Ge=st(Zt,Ee,yt+1)+(st(Zt+1,Ee,yt+1)-st(Zt,Ee,yt+1))*Wt,H=st(Zt,Ee+1,yt)+(st(Zt+1,Ee+1,yt)-st(Zt,Ee+1,yt))*Wt,E=st(Zt,Ee+1,yt+1)+(st(Zt+1,Ee+1,yt+1)-st(Zt,Ee+1,yt+1))*Wt;if((un+(Ge-un)*se)*(1-tt)+(H+(E-H)*se)*tt<.008){let ht=He(pt,Se,St);K[ht]!==r.bedrock&&K[ht]!==r.water&&(K[ht]=0)}}if(!gt.length||he)continue;let Ae=Dt+pt,Fe=Ot+St;for(let Se of gt){let Ee=Math.max(0,Math.min(1,((Ae-Se.ax)*Se.dx+(Fe-Se.az)*Se.dz)/(Se.len*Se.len))),tt=Se.ax+Se.dx*Ee,un=Se.az+Se.dz*Ee,Ge=Math.hypot(Ae-tt,Fe-un),H=Se.w*Math.sin(Math.PI*Ee);if(Ge<H)for(let E=Se.floor+Math.floor(Ge*2);E<=Kt;E++){let ot=He(pt,E,St);K[ot]!==r.water&&(K[ot]=0)}}}}function F(K,ft,nt,it,xt,Dt,Ot,pe){let qt=ft*16,ce=nt*16;for(let at=0;at<16;at++)for(let st=0;st<16;st++){let gt=qt+st,St=ce+at,pt=it[(at+1)*xt+st+1],Kt=Dt[at*16+st];if(pt+1>=64||Math.hypot(gt-Ot.x,St-Ot.z)<48)continue;let he=K[He(st,pt,at)],le=He(st,pt+1,at);if(K[le])continue;let Zt=ar(n+11,gt,St),yt=ar(n+13,gt,St);he===r.grass?Zt<.012&&o.length?K[le]=o[Math.floor(yt*o.length)]:Zt<(Kt==="plains"?.1:.05)&&r.tallgrass?K[le]=r.tallgrass:Kt==="forest"&&Zt<.08&&r.fern?K[le]=r.fern:Kt==="forest"&&Zt<.084&&r.mushR&&(K[le]=yt<.5?r.mushR:r.mushB):he===r.sand&&Kt==="desert"&&pt>_i+1&&Zt<.008&&r.deadbush&&(K[le]=r.deadbush)}for(let at=2;at<14;at++)for(let st=2;st<14;st++){let gt=qt+st,St=ce+at,pt=it[(at+1)*xt+st+1],Kt=Dt[at*16+st],he=K[He(st,pt,at)];if(Math.abs(gt-Ot.x)<7&&Math.abs(St-Ot.z)<7||pe.some(Wt=>Math.abs(gt-Wt.x)<Qi+2&&Math.abs(St-Wt.z)<Qi+2))continue;let le=ar(n+7,gt,St),Zt=ar(n+9,gt,St);if(Kt==="desert"&&he===r.sand&&pt>_i+1&&le<.008&&r.cactus){let Wt=1+Math.floor(Zt*3);for(let se=pt+1;se<=pt+Wt&&se<64;se++)K[He(st,se,at)]=r.cactus;continue}if(Kt==="snow"&&he===r.snow&&le<.02){Q(K,st,at,pt,5+Math.floor(Zt*3));continue}if(Kt==="snowfield"&&he===r.snowb&&le<.003){Q(K,st,at,pt,4+Math.floor(Zt*2));continue}if(Kt==="bamboo"&&he===r.grass&&r.bamboo&&le<.07){for(let Wt=pt+1;Wt<=pt+4+Math.floor(Zt*5)&&Wt<64;Wt++){let se=He(st,Wt,at);if(K[se]&&K[se]!==r.tallgrass)break;K[se]=r.bamboo}continue}let yt=Kt==="forest"?.035:Kt==="plains"?.003:0;he===r.grass&&le<yt&&Z(K,st,at,pt,gt,St,4+Math.floor(Zt*2))}}function Z(K,ft,nt,it,xt,Dt,Ot){let pe=it+Ot;if(!(pe+2>=64)){for(let qt=pe-2;qt<=pe+1;qt++){let ce=qt>=pe?1:2;for(let at=-ce;at<=ce;at++)for(let st=-ce;st<=ce;st++){if(ce===2&&Math.abs(st)===2&&Math.abs(at)===2&&fi(n,xt+st,qt,Dt+at)<.6)continue;let gt=He(ft+st,qt,nt+at);K[gt]===r.air&&(K[gt]=r.leaves)}}K[He(ft,it,nt)]=r.dirt;for(let qt=it+1;qt<=pe;qt++)K[He(ft,qt,nt)]=r.log}}function Q(K,ft,nt,it,xt){let Dt=it+xt;if(!(Dt+2>=64)){for(let Ot=it+2;Ot<=Dt+1;Ot++){let pe=Dt+1-Ot,qt=pe>=4?2:pe>=1?1:0;for(let ce=-qt;ce<=qt;ce++)for(let at=-qt;at<=qt;at++){if(qt===2&&Math.abs(at)+Math.abs(ce)>3)continue;let st=He(ft+at,Ot,nt+ce);K[st]===r.air&&(K[st]=r.sleaves)}}K[He(ft,it,nt)]=r.dirt;for(let Ot=it+1;Ot<=Dt;Ot++)K[He(ft,Ot,nt)]=r.slog}}{let K=D();R=K.x,L=K.z}let j={height:y,baseHeight:g,biomeOf:N,climate:S,genChunk:C,findSpawn:D,SEA:_i},rt=py(n,j,e);j.villages=rt;let vt=e&&e.ruins?gy(n,j,e):null;return j.ruins=vt,j}function Md(n,t,e,i,s,r,o){let a=i/2,h=n-a,c=n+a,p=t,f=t+s,d=e-a,m=e+a,_=Math.floor(h),g=Math.floor(c-1e-6),v=Math.floor(p),y=Math.floor(f-1e-6),S=Math.floor(d),N=Math.floor(m-1e-6),R=!1;for(let L=v;L<=y;L++)for(let k=S;k<=N;k++)for(let D=_;D<=g;D++){let A=r(D,L,k);if(!A)continue;let C=A===!0?hA:A;for(let U of C){let F=D+U[0],Z=L+U[1],Q=k+U[2],j=D+U[3],rt=L+U[4],vt=k+U[5];if(!(j<=h+1e-6||F>=c-1e-6||rt<=p+1e-6||Z>=f-1e-6||vt<=d+1e-6||Q>=m-1e-6)){if(!o)return!0;R=!0,o.push([F,Z,Q,j,rt,vt])}}}return R}var hA=[[0,0,0,1,1,1]],Ha=(n,t,e,i,s,r)=>Md(n,t,e,i,s,r,null),Sd=(n,t,e=.6,i=1.8)=>!Ha(n.x,n.y,n.z,e,i,t);function Pu(n,t,e,i,s={}){let r=s.w||.6,o=s.h||1.8,a=!!s.canStep,h=r/2,c=!1,p=0,f=Math.max(Math.abs(t.x),Math.abs(t.y),Math.abs(t.z))*e,d=Math.max(1,Math.ceil(f/.3)),m=e/d,_=[];for(let g=0;g<d;g++){let v=t.y*m;v&&(_.length=0,Md(n.x,n.y+v,n.z,r,o,i,_)?(v<0?(n.y=Math.max(..._.map(y=>y[4])),c=!0):n.y=Math.min(..._.map(y=>y[1]))-o,t.y=0):n.y+=v);for(let y of["x","z"]){let S=t[y]*m;if(!S)continue;let N={x:n.x,y:n.y,z:n.z};if(N[y]+=S,_.length=0,!Md(N.x,N.y,N.z,r,o,i,_)){n[y]=N[y];continue}if(a&&(c||s.grounded)){let L=Math.max(..._.map(k=>k[4]));if(L-n.y>0&&L-n.y<=1.01&&!Ha(N.x,L,N.z,r,o,i)&&!Ha(n.x,L,n.z,r,o,i)){p+=L-n.y,n.y=L,n[y]=N[y];continue}}let R=y==="x"?0:2;n[y]=S>0?Math.min(..._.map(L=>L[R]))-h-1e-4:Math.max(..._.map(L=>L[R+3]))+h+1e-4,Ha(n.x,n.y,n.z,r,o,i)&&(n[y]=N[y]-S),t[y]=0}}return!c&&t.y<=0&&Ha(n.x,n.y-.02,n.z,r,o,i)&&(c=!0),{onGround:c,stepped:p}}function fA(n,t,e,i,s,r){let o=[n.x,n.y,n.z],a=[t.x,t.y,t.z],h=null;for(let c of r){let p=[e+c[0],i+c[1],s+c[2]],f=[e+c[3],i+c[4],s+c[5]],d=0,m=1/0,_=-1,g=!0;for(let v=0;v<3&&g;v++){if(Math.abs(a[v])<1e-12){(o[v]<p[v]||o[v]>f[v])&&(g=!1);continue}let y=(p[v]-o[v])/a[v],S=(f[v]-o[v])/a[v];y>S&&([y,S]=[S,y]),y>d&&(d=y,_=v),S<m&&(m=S),d>m&&(g=!1)}if(g&&(!h||d<h.t)){let v=[0,0,0];_>=0&&(v[_]=-Math.sign(a[_])),h={t:d,face:_>=0?v:null}}}return h}function Co(n,t,e,i,s,r){let o=Math.floor(n.x),a=Math.floor(n.y),h=Math.floor(n.z),c=Math.sign(t.x),p=Math.sign(t.y),f=Math.sign(t.z),d=c?Math.abs(1/t.x):1/0,m=p?Math.abs(1/t.y):1/0,_=f?Math.abs(1/t.z):1/0,g=c?(c>0?o+1-n.x:n.x-o)*d:1/0,v=p?(p>0?a+1-n.y:n.y-a)*m:1/0,y=f?(f>0?h+1-n.z:n.z-h)*_:1/0,S=[0,0,0],N=0;for(;N<=e;){let R=i(o,a,h);if(R&&s(R)){let L=r&&r(R);if(!L)return{x:o,y:a,z:h,n:R,face:S,dist:N};let k=fA(n,t,o,a,h,L);if(k&&k.t<=e)return{x:o,y:a,z:h,n:R,face:k.face||S,dist:k.t}}g<v&&g<y?(o+=c,N=g,g+=d,S=[-c,0,0]):v<y?(a+=p,N=v,v+=m,S=[0,-p,0]):(h+=f,N=y,y+=_,S=[0,0,-f])}return null}var Cd={};li(Cd,{ACC:()=>Ay,BOOST:()=>wd,BRAKE:()=>Ty,CONN:()=>ts,DECAY:()=>Ry,DIR:()=>Wa,FRIC:()=>Ey,MAX:()=>Ga,OPP:()=>Po,SLOPE_G:()=>Ad,UP:()=>_s,blockId:()=>Xa,connect:()=>Du,isStraight:()=>Ed,linked:()=>Cy,mount:()=>Td,next:()=>qa,pos:()=>ku,shapeOf:()=>Io,step:()=>Rd});var ts={ns:["n","s"],ew:["e","w"],ne:["n","e"],nw:["n","w"],se:["s","e"],sw:["s","w"],asc_n:["n","s"],asc_s:["s","n"],asc_e:["e","w"],asc_w:["w","e"]},_s={asc_n:"n",asc_s:"s",asc_e:"e",asc_w:"w"},Wa={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]},Po={n:"s",s:"n",e:"w",w:"e"},dA=["ns","ew","ne","nw","se","sw"],Sy={n:[.5,0],s:[.5,1],e:[1,.5],w:[0,.5]},Ay=3,Ga=6,wd=11,Ey=.8,Ty=6,Ry=1.5,Ad=2.5,Ed=n=>n==="ns"||n==="ew"||!!_s[n],Xa=(n,t)=>(n?"powered_rail":"rail")+(t==="ns"?"":"_"+t),Lu=(n,t)=>ts[n].find(e=>e!==t);function Io(n,t){return!t||n===t?n==="n"||n==="s"?"ns":"ew":dA.find(e=>ts[e].includes(n)&&ts[e].includes(t))||null}function qa(n,t,e,i,s,r){let[o,a]=Wa[s];for(let h of _s[r]===s?[1]:[0,-1]){let c=n(t+o,e+h,i+a);if(c&&ts[c.shape].includes(Po[s])&&_s[c.shape]===Po[s]==(h===-1))return{x:t+o,y:e+h,z:i+a,r:c}}return null}function Cy(n,t,e,i){let s=n(t,e,i);return s?ts[s.shape].filter(r=>qa(n,t,e,i,r,s.shape)):[]}function wy(n){let t=n.filter(e=>e.dy===1);if(t.length>1)return null;if(t.length){let e=t[0].d,i=n.find(s=>s!==t[0]);return!i||i.d===Po[e]?"asc_"+e:null}return n.length===2?Io(n[0].d,n[1].d):Io(n[0].d)}function Du(n,t,e,i,s,r="n"){let o=[];for(let c of["n","e","s","w"]){let[p,f]=Wa[c],d=Po[c];for(let m of[0,1,-1]){let _=t+p,g=e+m,v=i+f,y=n(_,g,v);if(!y)continue;if(ts[y.shape].includes(d)&&_s[y.shape]===d==(m===-1)){o.push({d:c,dy:m,pri:0});break}let S=Cy(n,_,g,v);if(S.length>=2)continue;let N=null;if(m===-1?N=!S.length||S[0]===c?"asc_"+d:null:_s[y.shape]&&S.includes(_s[y.shape])||(N=S.length?Io(S[0],d):Io(d)),N&&(!y.powered||Ed(N))){o.push({d:c,dy:m,pri:1,ns:N,at:[_,g,v]});break}}}o.sort((c,p)=>c.pri-p.pri);let a=[];for(let c of o){if(a.length===2)break;let p=wy(a.concat([c]));!p||s&&!Ed(p)||a.push(c)}return{shape:a.length?wy(a):Io(r),updates:a.filter(c=>c.pri===1).map(c=>[c.at[0],c.at[1],c.at[2],c.ns])}}function Td(n,t,e,i,s,r,o=()=>!1){let a=ts[n],h=p=>Wa[p][0]*s+Wa[p][1]*r+(o(p)?.01:0),c=h(a[0])>=h(a[1])?a[0]:a[1];return{x:t,y:e,z:i,shape:n,from:c===a[0]?a[1]:a[0],s:.5,v:0,lastIn:0}}function Rd(n,t,e,i){let s=i(n.x,n.y,n.z);if(!s)return n.v=0,n;for(n.shape=s.shape,ts[s.shape].includes(n.from)||(n.from=ts[s.shape][0]),e<-.1&&n.lastIn>=-.1&&n.v===0&&(n.from=Lu(s.shape,n.from),n.s=1-n.s),n.lastIn=e,s.powered&&(n.v=Math.max(n.v,wd)),e>.1?n.v<Ga&&(n.v=Math.min(Ga,n.v+Ay*t)):e<-.1?n.v=Math.max(0,n.v-Ty*t):n.v=Math.max(0,n.v-Ey*t),n.v>Ga&&!s.powered&&(n.v=Math.max(Ga,n.v-Ry*t)),_s[s.shape]&&(n.v+=(Lu(s.shape,n.from)===_s[s.shape]?-Ad:Ad)*t,n.v<0&&(n.from=Lu(s.shape,n.from),n.s=1-n.s,n.v=-n.v)),n.s+=n.v*t;n.s>=1;){let r=Lu(s.shape,n.from),o=qa(i,n.x,n.y,n.z,r,s.shape);if(o)n.x=o.x,n.y=o.y,n.z=o.z,n.from=Po[r],n.s-=1,s=o.r,n.shape=s.shape,s.powered&&(n.v=Math.max(n.v,wd));else{n.s=1,n.v=0;break}}return n}function ku(n){let t=ts[n.shape],e=t.includes(n.from)?n.from:t[0],i=t[0]===e?t[1]:t[0],s=Sy[e],r=Sy[i],o=[.5,.5],a=Math.max(0,Math.min(1,n.s)),[h,c,p]=a<.5?[s,o,a*2]:[o,r,a*2-1],f=h[0]+(c[0]-h[0])*p,d=h[1]+(c[1]-h[1])*p,m=_s[n.shape],_=m?m==="n"?1-d:m==="s"?d:m==="e"?f:1-f:0,g=m?i===m?1:-1:0;return{x:n.x+f,y:n.y+_,z:n.z+d,yaw:Math.atan2(-(c[0]-h[0]),-(c[1]-h[1])),pitch:Math.atan2(g,1)*(m?1:0)}}var kd={};li(kd,{WINDOW:()=>pA,create:()=>Id,reel:()=>Ld,roll:()=>Dd,tick:()=>Pd});var pA=1.3,Iy=n=>3+n()*6;function Id(n=Math.random){return{phase:"wait",t:0,biteAt:Iy(n),rnd:n}}function Pd(n,t){return n.t+=t,n.phase==="wait"&&n.t>=n.biteAt?(n.phase="bite",n.t=0,"bite"):n.phase==="bite"&&n.t>1.3?(n.phase="wait",n.t=0,n.biteAt=Iy(n.rnd),"escape"):null}var Ld=n=>n&&n.phase==="bite"?"catch":"early";function Dd(n,t=Math.random){let e=n.reduce((s,r)=>s+r.w,0),i=t()*e;for(let s of n)if(i-=s.w,i<0)return s;return n[n.length-1]}function Py(n){return{stats:Object.assign({},n&&n.stats),done:Object.assign({},n&&n.done)}}function Ly(n,t,e=1){n.stats[t]=(n.stats[t]||0)+e}function Dy(n,t,e=Date.now()){let i=[];for(let s of t)!n.done[s.id]&&(n.stats[s.stat]||0)>=s.need&&(n.done[s.id]=e,i.push(s));return i}var ky=(n,t)=>Math.min(t.need,n.stats[t.stat]||0);function Ny(n,t,e,i,s=5){let r=0;for(let o of n)Math.abs(o[0]-t)<=s&&Math.abs(o[1]-e)<=s&&Math.abs(o[2]-i)<=s&&r++;return r}function Uy(n){let t=new Uint8Array(256);for(let e=0;e<16;e++)for(let i=0;i<16;i++){let s=0;for(let r=63;r>=0;r--){let o=n[He(i,r,e)];if(o){s=o;break}}t[e*16+i]=s}return t}var Fy=n=>btoa(String.fromCharCode.apply(null,n)),Oy=n=>Uint8Array.from(atob(n),t=>t.charCodeAt(0));var gA=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],Nu=class{constructor(t,e){this.reg=t,this.tops=new Map,this.tiles=new Map,this.portals=new Map,this.dirty=!1,this.rgb=[];for(let i of t.blocks)this.rgb[i.n]=gA(i.colors.top);if(e&&e.tops)for(let i in e.tops)try{this.tops.set(i,Oy(e.tops[i]))}catch{}if(e&&Array.isArray(e.portals))for(let i of e.portals)this.portals.set(i.x+","+i.z,i)}scan(t,e,i=4){let s=0;for(let[r,o]of t.chunks){if(s>=i)break;if(!o.vox||this.tops.has(r)&&!(e&&e.has(r)))continue;e&&e.delete(r);let a=Uy(o.vox);this.tops.set(r,a),this.tiles.delete(r),this.dirty=!0,s++;let[h,c]=hy(r);for(let[p,f]of[...this.portals])Math.floor(f.x/16)===h&&Math.floor(f.z/16)===c&&this.portals.delete(p);for(let p=0;p<256;p++){let f=this.reg.get(a[p]);if(f&&(f.interact==="portal"||f.interact==="shadow_portal")){let d=h*16+p%16,m=c*16+Math.floor(p/16);this.portals.set(d+","+m,{x:d,z:m,name:f.name_zh})}}}}tile(t){let e=this.tiles.get(t);if(e)return e;let i=this.tops.get(t);if(!i)return null;e=document.createElement("canvas"),e.width=e.height=16;let s=e.getContext("2d"),r=s.createImageData(16,16);for(let o=0;o<256;o++){let a=this.rgb[i[o]]||[239,235,221],h=o*4,c=.95+(o*2654435761>>>28)/16*.1;r.data[h]=a[0]*c,r.data[h+1]=a[1]*c,r.data[h+2]=a[2]*c,r.data[h+3]=i[o]?255:0}return s.putImageData(r,0,0),this.tiles.set(t,e),e}draw(t,e,i,s,r,o){t.imageSmoothingEnabled=!1;let a=e-r/2/s,h=i-o/2/s,c=e+r/2/s,p=i+o/2/s;for(let f=Math.floor(h/16);f<=Math.floor(p/16);f++)for(let d=Math.floor(a/16);d<=Math.floor(c/16);d++){let m=this.tile(xs(d,f));m&&t.drawImage(m,Math.round((d*16-a)*s),Math.round((f*16-h)*s),Math.ceil(16*s),Math.ceil(16*s))}return{x0:a,z0:h}}explored(t,e){return this.tops.has(xs(Math.floor(t/16),Math.floor(e/16)))}serialize(){let t={};for(let[e,i]of this.tops)t[e]=Fy(i);return this.dirty=!1,{tops:t,portals:[...this.portals.values()]}}};function Nd(n,t,e,i,s,r){let o=Math.atan2(-Math.cos(i),-Math.sin(i));n.save(),n.translate(t,e),n.rotate(o),n.fillStyle=r,n.strokeStyle="#EFEBDD",n.lineWidth=2,n.beginPath(),n.moveTo(s,0),n.lineTo(-s*.7,s*.65),n.lineTo(-s*.35,0),n.lineTo(-s*.7,-s*.65),n.closePath(),n.stroke(),n.fill(),n.restore()}var Od={};li(Od,{ARENA_R:()=>$a,H0:()=>es,LAIR:()=>ns,findFrame:()=>Fd,makeShadowTerrain:()=>Ud});var es=22,ns={x:0,z:40},$a=14;function Ud(n,t){let e=f=>t.num(f),i={stone:e("shadow_stone"),moss:e("shadow_moss"),vein:e("shadow_vein"),ore:e("dark_crystal_ore"),bedrock:e("bedrock"),frame:e("dark_crystal"),portal:e("shadow_portal"),bricks:e("shadow_bricks")},s=Ki(n+11),r=Ki(n+23),o=(f,d)=>f<d?1:f<d+8?1-(f-d)/8:0;function a(f,d){let m=es+Ls(s,f/64,d/64,3)*10,_=Math.max(o(Math.hypot(f-.5,d-.5),9),o(Math.hypot(f-ns.x,d-ns.z),$a+2));return m=m*(1-_)+es*_,Math.max(6,Math.min(54,Math.round(m)))}let h=new Set;for(let f=0;f<8;f++)h.add(Math.round(ns.x+Math.cos(f*Math.PI/4)*$a)+","+Math.round(ns.z+Math.sin(f*Math.PI/4)*$a));function c(f,d){let m=new Uint8Array(16384),_=f*16,g=d*16;for(let v=0;v<16;v++)for(let y=0;y<16;y++){let S=_+y,N=g+v,R=a(S,N),L=Math.hypot(S-.5,N-.5),k=Math.hypot(S-ns.x,N-ns.z);for(let D=0;D<=R;D++){let A=D===0?i.bedrock:D===R?i.moss:i.stone;if(A===i.stone){let C=fi(n,S,D,N);D<16&&C<.014?A=i.ore:C>.995&&(A=i.vein)}m[He(y,D,v)]=A}if(L>6&&Math.abs(r(S/30,N/30))<.035&&(m[He(y,R,v)]=i.vein),k<$a-1&&(m[He(y,R,v)]=(Math.floor(S)+Math.floor(N))%2?i.bricks:i.stone),h.has(S+","+N)){for(let D=R+1;D<=R+4;D++)m[He(y,D,v)]=i.bricks;m[He(y,R+5,v)]=i.vein}if(N===0&&S>=-1&&S<=2)for(let D=es+1;D<=es+5;D++){let A=S>=0&&S<=1&&D>=es+2&&D<=es+4;m[He(y,D,v)]=A?i.portal:i.frame}}return m}let p={x:1,y:es+1,z:2.5,stele:{x:1,y:es+1,z:10}};return{height:a,baseHeight:a,biomeOf:()=>"shadow",climate:()=>({t:0,u:0}),genChunk:c,findSpawn:()=>p,SEA:0,villages:{around:()=>[],chunk:()=>[]}}}function Fd(n,t,e,i,s,r=o=>o===0){for(let o of[[1,0],[0,1]])for(let a=-2;a<=1;a++)for(let h=-4;h<=1;h++){let c=t+o[0]*a,p=i+o[1]*a,f=e+h,d=(g,v)=>[c+o[0]*g,f+v,p+o[1]*g],m=[];for(let g=0;g<2;g++)for(let v=0;v<3;v++)m.push(d(g,v));if(!m.every(g=>r(n(g[0],g[1],g[2]))))continue;let _=[];for(let g=0;g<3;g++)_.push(d(-1,g),d(2,g));for(let g=0;g<2;g++)_.push(d(g,-1),d(g,3));if(_.every(g=>n(g[0],g[1],g[2])===s)&&_.some(g=>g[0]===t&&g[1]===e&&g[2]===i))return m}return null}var ja={};li(ja,{HOTBAR:()=>zd,SIZE:()=>Uu,add:()=>wn,canAdd:()=>Er,count:()=>di,craft:()=>Vd,craftable:()=>Ou,createInventory:()=>Ar,deserialize:()=>Fu,moveBetween:()=>Hd,moveSlot:()=>Bd,remove:()=>Ds,serialize:()=>Ya,takeFromSlot:()=>ii});var Uu=36,zd=9;function Ar(n=36){return{slots:new Array(n).fill(null)}}function wn(n,t,e,i=()=>64){let s=i(t);for(let r=0;r<n.slots.length&&e>0;r++){let o=n.slots[r];if(o&&o.id===t&&o.count<s){let a=Math.min(e,s-o.count);o.count+=a,e-=a}}for(let r=0;r<n.slots.length&&e>0;r++)if(!n.slots[r]){let o=Math.min(e,s);n.slots[r]={id:t,count:o},e-=o}return e}function di(n,t){return n.slots.reduce((e,i)=>e+(i&&i.id===t?i.count:0),0)}function Ds(n,t,e){if(di(n,t)<e)return!1;for(let i=n.slots.length-1;i>=0&&e>0;i--){let s=n.slots[i];if(s&&s.id===t){let r=Math.min(e,s.count);s.count-=r,e-=r,s.count||(n.slots[i]=null)}}return!0}function ii(n,t,e=1){let i=n.slots[t];if(!i||i.count<e)return null;i.count-=e;let s=i.id;return i.count||(n.slots[t]=null),s}function Bd(n,t,e,i=()=>64){if(t===e)return;let s=n.slots[t],r=n.slots[e];if(s&&r&&s.id===r.id){let o=Math.min(s.count,i(s.id)-r.count);r.count+=o,s.count-=o,s.count||(n.slots[t]=null);return}n.slots[t]=r,n.slots[e]=s}function Er(n,t,e,i=()=>64){let s={slots:n.slots.map(r=>r&&{...r})};return wn(s,t,e,i)===0}var Ya=n=>n.slots.map(t=>t?Number.isFinite(t.dur)?[t.id,t.count,t.dur]:[t.id,t.count]:0);function Fu(n,t=36){let e=Ar(t);return(n||[]).slice(0,t).forEach((i,s)=>{Array.isArray(i)&&typeof i[0]=="string"&&i[1]>0&&(e.slots[s]={id:i[0],count:i[1]|0},Number.isFinite(i[2])&&(e.slots[s].dur=i[2]))}),e}function Ou(n,t,e={}){if(t.blueprint&&!(e.owned&&e.owned.has(t.blueprint)))return{ok:!1,reason:"blueprint"};if(t.needs&&!(e.near&&e.near.has(t.needs)))return{ok:!1,reason:"needs"};for(let i in t.in)if(di(n,i)<t.in[i])return{ok:!1,reason:"materials"};return{ok:!0}}function Vd(n,t,e=()=>64,i){let s=Ou(n,t,i||{near:new Set([t.needs]),owned:new Set([t.blueprint])});if(!s.ok)return s;let r=n.slots.map(o=>o&&{...o});for(let o in t.in)Ds(n,o,t.in[o]);return wn(n,t.out.id,t.out.count,e)>0?(n.slots=r,{ok:!1,reason:"full"}):{ok:!0}}function Hd(n,t,e,i,s=()=>64){let r=n.slots[t],o=e.slots[i];if(r&&o&&r.id===o.id){let a=Math.min(r.count,s(r.id)-o.count);o.count+=a,r.count-=a,r.count||(n.slots[t]=null);return}n.slots[t]=o,e.slots[i]=r}function yA(n=0){return{coins:n|0,earned:0,spent:0,owned:[]}}var Lo=(n,t)=>n.owned.includes(t),Za=(n,t)=>n?t?2:1:0;function si(n,t){return t=Math.max(0,t|0),n.coins+=t,n.earned+=t,n.coins}function Tr(n,t){return t=Math.max(0,t|0),n.coins<t?!1:(n.coins-=t,n.spent+=t,!0)}function zy(n){return n.blocks.concat(n.items).filter(t=>t&&t.buy).map(t=>({id:t.id,name_zh:t.name_zh,qty:t.buy.qty||1,price:t.buy.price|0,locked:t.buy.locked||null})).concat((n.blueprints||[]).map(t=>({id:t.id,name_zh:t.name_zh,qty:1,price:t.price|0,locked:t.locked||null,blueprint:!0,desc:t.desc||""})))}function By(n,t,e,i=()=>64){return e?e.locked?{ok:!1,reason:"locked"}:e.blueprint&&Lo(n,e.id)?{ok:!1,reason:"owned"}:n.coins<e.price?{ok:!1,reason:"coins"}:e.blueprint?(Tr(n,e.price),n.owned.push(e.id),{ok:!0}):Er(t,e.id,e.qty,i)?(Tr(n,e.price),wn(t,e.id,e.qty,i),{ok:!0}):{ok:!1,reason:"full"}:{ok:!1,reason:"missing"}}var Vy=n=>({coins:n.coins,earned:n.earned,spent:n.spent,owned:n.owned.slice()});function Hy(n){let t=yA(n&&n.coins);return n&&(t.earned=n.earned|0,t.spent=n.spent|0,t.owned=Array.isArray(n.owned)?n.owned.slice():[]),t}function Wy(n){let t=()=>n&&n.KidsAuth,e=()=>n&&n.KidsCoins;return{loggedIn:()=>{try{return!!(t()&&t().isLoggedIn())}catch{return!1}},ready(){let i=e();return this.loggedIn()&&!!i&&typeof i.balance=="function"&&typeof i.spend=="function"},balance:()=>{try{let i=e().balance();return typeof i=="number"?i:null}catch{return null}},spend:(i,s)=>e().spend({amount:i,item:s}),report:i=>{try{e().report&&e().report(i)}catch{}}}}function Xy(n,{mode:t="local",member:e=null}={}){return t==="member"&&e&&e.ready()?{source:"member",balance:()=>e.balance()??0,earn:(s,r)=>(e.report({type:"game",item:r||"hero-world",correct:s,total:s}),e.balance()),canSpend:s=>(e.balance()??0)>=s,spend:async(s,r)=>{try{let o=await e.spend(s,r);return o&&o.ok?{ok:!0}:{ok:!1,reason:o&&o.reason||"coins"}}catch{return{ok:!1,reason:"offline"}}}}:{source:"local",balance:()=>n.coins,earn:s=>si(n,s),canSpend:s=>n.coins>=s,spend:async s=>Tr(n,s)?{ok:!0}:{ok:!1,reason:"coins"}}}function qy(){let n=()=>{};return{online:!1,join:()=>Promise.resolve({ok:!1,reason:"offline"}),leave:n,sendState:n,sendBlock:n,sendEmote:n,on:n}}var Yd={};li(Yd,{createStory:()=>Gd,currentMain:()=>Xd,dailyPicks:()=>$y,dailyProgress:()=>$d,restartTutorial:()=>Wd,skipTutorial:()=>zu,tick:()=>qd});function Gd(n){return n=n||{},{tut:n.tut||{step:0,base:null,done:!1},main:n.main|0,daily:n.daily||null}}function $y(n,t,e=3){let i=2166136261;for(let o of String(t))i=Math.imul(i^o.charCodeAt(0),16777619)>>>0;let s=n.map((o,a)=>a),r=[];for(;r.length<Math.min(e,n.length);)i=Math.imul(i^i>>>13,2654435761)>>>0,r.push(s.splice(i%s.length,1)[0]);return r.map(o=>n[o].id)}var Wd=n=>{n.tut={step:0,base:null,done:!1}},zu=(n,t)=>{n.tut={step:t.tutorial.length,base:null,done:!0}},Xd=(n,t)=>t.main[n.main]||null;function qd(n,t,e,i){let s=[];if(!n.tut.done){let r=t.tutorial[n.tut.step];r?(n.tut.base==null&&(n.tut.base=e(r.stat)),e(r.stat)-n.tut.base>=r.need&&(s.push({kind:"tut",q:r}),n.tut.step++,n.tut.base=null,n.tut.step>=t.tutorial.length&&(n.tut.done=!0))):n.tut.done=!0}for(;n.main<t.main.length&&e(t.main[n.main].stat)>=t.main[n.main].need;)s.push({kind:"main",q:t.main[n.main]}),n.main++;if(!n.daily||n.daily.date!==i){let r=$y(t.daily,i);n.daily={date:i,picks:r,base:Object.fromEntries(r.map(o=>{let a=t.daily.find(h=>h.id===o);return[o,e(a.stat)]})),done:[]}}for(let r of n.daily.picks){if(n.daily.done.includes(r))continue;let o=t.daily.find(a=>a.id===r);o&&e(o.stat)-n.daily.base[r]>=o.need&&(n.daily.done.push(r),s.push({kind:"daily",q:o}))}return s}var $d=(n,t,e,i)=>{let s=t.daily.find(r=>r.id===i);return Math.min(s.need,Math.max(0,e(s.stat)-(n.daily&&n.daily.base[i]||0)))};var Ka=[{name_zh:"\u55AE\u5B57",modules:["words"],types:["zh2en","en2zh","zh2en-type"]},{name_zh:"\u55AE\u5B57\uFF0B\u6587\u6CD5",modules:["words","grammar"],types:["grammar-fill","zh2en-type","en2zh"]},{name_zh:"\u53E5\u578B\uFF0B\u7247\u8A9E",modules:["words","grammar","patterns","phrases"],types:["pattern-choose","phrase-fill","grammar-fill","zh2en-type"]}],Ja=100,Yy={choice:25,typed:40},vA=5,jd=100;function jy(){return{phase:0,hp:Ja,retry:[],done:!1}}function Zy(n,t,e,i){if(n.done)return{done:!0};if(!t)return n.hp=Math.min(Ja,n.hp+vA),i&&!n.retry.includes(i)&&n.retry.push(i),{ok:!1};i&&(n.retry=n.retry.filter(r=>r!==i));let s=e?Yy.typed:Yy.choice;return n.hp-=s,n.hp>0?{ok:!0,dmg:s}:n.phase<Ka.length-1?(n.phase++,n.hp=Ja,{ok:!0,dmg:s,phaseUp:n.phase}):(n.hp=0,n.done=!0,{ok:!0,dmg:s,done:!0})}var Zd=[{body:"#4A3A6B",belly:"#9C8AC8",wing:"#6B5A95"},{body:"#7A2E3A",belly:"#E09A7F",wing:"#A04A55"},{body:"#2E4A7A",belly:"#9CC4E8",wing:"#4A6EA8"}];function MA(){let n=document.createElement("canvas");n.width=128,n.height=80;let t=n.getContext("2d");for(let i of[34,94])t.fillStyle="#EFEBDD",t.beginPath(),t.ellipse(i,36,22,24,0,0,7),t.fill(),t.fillStyle="#151714",t.beginPath(),t.arc(i+4,40,10,0,7),t.fill(),t.fillStyle="#EFEBDD",t.beginPath(),t.arc(i+8,35,3,0,7),t.fill();t.strokeStyle="#151714",t.lineWidth=4,t.beginPath(),t.arc(64,60,10,.2,Math.PI-.2),t.stroke();let e=new ti(n);return e.colorSpace=Mn,e}function Jy(){let n=new vn,t=[],e=(a,h)=>{let c=new Bn({color:a});return c.userData.base=new De(a),c.userData.role=h,t.push(c),c},i=(a,h,c,p,f,d,m,_,g=n)=>{let v=new qe(new on(a,h,c),e(p,f));return v.position.set(d,m,_),g.add(v),v},s=Zd[0];i(2,1.4,2.8,s.body,"body",0,1.3,.2),i(1.6,.2,2.2,s.belly,"belly",0,.62,.2),i(.8,.8,1.2,s.body,"body",0,2,-1.4),i(1.3,1,1.3,s.body,"body",0,2.5,-2.2),i(.9,.4,.5,s.belly,"belly",0,2.2,-2.95);let r=new qe(new on(1.15,.72,.02),new Bn({map:MA(),transparent:!0}));r.position.set(0,2.62,-2.87),n.add(r);for(let a of[-1,1])i(.16,.42,.16,"#E0352B","accent",a*.42,3.18,-2.1),i(.4,.7,.4,s.wing,"wing",a*.7,.35,-.6),i(.4,.7,.4,s.wing,"wing",a*.7,.35,1);for(let a=0;a<3;a++)i(.22,.3,.3,"#E0352B","accent",0,2.12,-.6+a*.8);i(.7,.6,1.2,s.body,"body",0,1.1,2.1),i(.45,.4,1,s.body,"body",0,.95,3.1),i(.6,.12,.6,"#E0352B","accent",0,.95,3.75);let o=[-1,1].map(a=>{let h=new vn;return h.position.set(a*1,1.9,.2),n.add(h),i(2.4,.14,1.6,s.wing,"wing",a*1.2,0,0,h).rotation.x=-.55,i(2.4,.16,.16,"#E0352B","accent",a*1.2,.44,-.68,h),h});return n.userData={wings:o,mats:t,hitT:0},n.scale.setScalar(1.15),n}function Ky(n,t,e,i=.9){let s=n.userData;s.hitT=Math.max(0,s.hitT-e),s.wings[0].rotation.z=.25+Math.sin(t*3)*.45,s.wings[1].rotation.z=-s.wings[0].rotation.z,n.scale.setScalar(1.15*(1+s.hitT*.3));for(let r of s.mats)r.color.copy(r.userData.base).multiplyScalar(s.hitT>0?1.4:i)}function Qy(n,t){let e=Zd[Math.min(Zd.length-1,t)];for(let i of n.userData.mats)e[i.userData.role]&&i.userData.base.set(e[i.userData.role])}function SA(){return new Map}function tx(n,t,e,i){let s=n.get(t);s||(s=new Map,n.set(t,s)),s.set(e,i)}function Jd(n){let t=new Array(n.size*2),e=0;for(let[i,s]of n)t[e++]=i,t[e++]=s;return t}function wA(n){let t=new Map;for(let e=0;e+1<(n||[]).length;e+=2)t.set(n[e]|0,n[e+1]|0);return t}function ex(n){let t=SA();for(let e in n||{})t.set(e,wA(n[e]));return t}var Bu=16;var RC=18;var ks=32;function nx(n){let t=n>>>0||7;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Rn=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],Ft=(n,t=1,e=1)=>`rgba(${Math.round(Math.min(255,n[0]*t))},${Math.round(Math.min(255,n[1]*t))},${Math.round(Math.min(255,n[2]*t))},${e})`;function AA(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}function ye(n,t){n.beginPath(),n.moveTo(t[0][0],t[0][1]);for(let e=1;e<t.length;e++)n.lineTo(t[e][0],t[e][1]);n.closePath(),n.fill()}function vs(n,t,e,i,s){let r=3+Math.floor(t()*2),o=[];for(let a=0;a<r;a++){let h=a/r*Math.PI*2+t()*.8;o.push([e+Math.cos(h)*s*(.6+t()*.5),i+Math.sin(h)*s*(.6+t()*.5)])}ye(n,o)}var EA=new Set(["flower","tallgrass","fern","deadbush","mushroom","ladder","door_open","wheat","rail","scaffold"]);function TA(n,t){let e=Rn(t.color),i=nx(AA(t.block+t.face)),s=ks;if(EA.has(t.pattern)){RA(n,t,e,i,s);return}let r=1;t.pattern==="stained"?r=.5:t.pattern==="glass"?r=.22:t.pattern==="water"?r=.72:t.pattern==="ice"&&(r=.78),n.fillStyle=Ft(e,1,r),n.fillRect(0,0,s,s);let o=t.pattern,a=t.accent?Rn(t.accent):null;if(o==="grass"&&t.face==="top"){n.fillStyle=Ft(e,1.12);for(let f=0;f<4;f++)vs(n,i,i()*s,i()*s,5+i()*4)}if(o==="snow"&&t.face==="top"){n.fillStyle=Ft(e,.96);for(let f=0;f<4;f++)vs(n,i,i()*s,i()*s,4+i()*4)}if((o==="grass"||o==="snow")&&t.face==="side"){let f=Rn(t.top);n.fillStyle=Ft(f);let d=[[0,0],[s,0]];for(let m=s;m>=0;m-=4)d.push([m,8+Math.round(i()*5)]);ye(n,d)}if(o==="stone"||o==="bedrock")for(let f=0;f<5;f++)n.fillStyle=Ft(e,i()<.5?.9:1.08),vs(n,i,i()*s,i()*s,4+i()*6);if(o==="ore"){for(let f=0;f<4;f++)n.fillStyle=Ft(e,.92),vs(n,i,i()*s,i()*s,5);n.fillStyle=Ft(a);for(let f=0;f<5;f++)vs(n,i,5+i()*(s-10),5+i()*(s-10),2.5+i()*2.5)}if(o==="sand")for(let f=0;f<26;f++)n.fillStyle=Ft(e,i()<.5?.92:1.05),n.fillRect(Math.floor(i()*s),Math.floor(i()*s),2,2);if(o==="log"&&t.face==="side")for(let f=3;f<s;f+=7)n.fillStyle=Ft(e,.82),n.fillRect(f,0,2,s);if(o==="log"&&t.face!=="side"&&(n.fillStyle=Ft(e,.85),n.fillRect(6,6,s-12,s-12),n.fillStyle=Ft(e,1.05),n.fillRect(11,11,s-22,s-22)),o==="leaves")for(let f=0;f<9;f++)n.fillStyle=Ft(e,i()<.5?.78:1.15),vs(n,i,i()*s,i()*s,3+i()*4);if(o==="planks"||o==="table"&&t.face==="bottom"){for(let f=7;f<s;f+=8)n.fillStyle=Ft(e,.78),n.fillRect(0,f,s,1);n.fillStyle=Ft(e,.85),n.fillRect(12,0,1,7),n.fillRect(22,8,1,7),n.fillRect(6,16,1,7),n.fillRect(18,24,1,8)}if(o==="table"&&t.face==="top"&&(n.fillStyle=Ft(e,.8),n.fillRect(s/2-1,3,2,s-6),n.fillRect(3,s/2-1,s-6,2)),o==="table"&&t.face==="side"&&(n.fillStyle=Ft(e,.7),n.fillRect(6,10,7,14),n.fillStyle=Ft([185,182,174]),ye(n,[[18,10],[27,12],[25,15],[19,14]]),n.fillStyle=Ft(e,.6),n.fillRect(21,14,2,10)),o==="glass"&&(n.fillStyle="rgba(255,255,255,0.45)",ye(n,[[6,24],[9,24],[24,9],[24,6]])),o==="water"){n.fillStyle=Ft(e,1.18,.72);for(let f=6;f<s;f+=10)n.fillRect(4+Math.floor(i()*10),f,10,2)}if(o==="gold"&&(n.fillStyle=Ft(e,1.15),ye(n,[[0,0],[s,0],[0,s]]),n.fillStyle=Ft(e,.9),ye(n,[[s,s],[s,8],[8,s]])),o==="lamp"&&(t.face==="side"?(n.fillStyle=Ft(Rn("#F3E3B5")),n.fillRect(7,6,s-14,s-12),n.fillStyle=Ft(e,.85),n.fillRect(0,0,s,3),n.fillRect(0,s-3,s,3)):t.face==="top"&&(n.fillStyle=Ft(e,1.05),n.fillRect(8,8,s-16,s-16))),o==="torch"&&(n.clearRect(0,0,s,s),t.face==="side"?(n.fillStyle=Ft(Rn("#8C6640")),n.fillRect(13,0,6,s),n.fillStyle=Ft(Rn("#F2C46B")),n.fillRect(13,0,6,8),n.fillStyle=Ft(a),n.fillRect(14,0,4,4)):(n.fillStyle=Ft(Rn(t.face==="top"?"#F2C46B":"#8C6640")),n.fillRect(12,12,8,8))),o==="bed"&&(t.face==="top"?(n.fillStyle=Ft(a),n.fillRect(0,0,s,10),n.fillStyle=Ft(e,.85),n.fillRect(0,10,s,3)):t.face==="side"&&(n.fillStyle=Ft(Rn("#E0352B")),n.fillRect(0,0,s,14),n.fillStyle=Ft(a),n.fillRect(0,0,9,14))),o==="wool")for(let f=0;f<7;f++)n.fillStyle=Ft(e,i()<.5?.94:1.04),vs(n,i,i()*s,i()*s,4+i()*4);if(o==="portal"&&(n.fillStyle=Ft(a),n.fillRect(5,5,s-10,s-10),n.fillStyle=Ft(a,1.3),ye(n,[[s/2,8],[s-9,s/2],[s/2,s-8],[9,s/2]]),n.fillStyle=Ft(Rn("#EFEBDD"),1,.8),ye(n,[[s/2,12],[s-13,s/2],[s/2,s-12],[13,s/2]]),n.fillStyle=Ft(a),n.fillRect(s/2-3,s/2-3,6,6)),o==="sandstone")for(let f=8;f<s;f+=9)n.fillStyle=Ft(e,.9),n.fillRect(0,f,s,2);if(o==="cactus")if(t.face==="side"){for(let f=4;f<s;f+=8)n.fillStyle=Ft(e,.82),n.fillRect(f,0,2,s);n.fillStyle=Ft(Rn("#EFEBDD"),1,.7);for(let f=0;f<6;f++)n.fillRect(Math.floor(i()*s),Math.floor(i()*s),2,2)}else n.fillStyle=Ft(e,.85),n.fillRect(6,6,s-12,s-12);if(o==="bamboo")if(t.face==="side"){n.fillStyle=Ft(e,.8),n.fillRect(0,0,5,s),n.fillRect(s-5,0,5,s),n.fillStyle=Ft(e,1.25);for(let f of[9,24])n.fillRect(0,f,s,3)}else n.fillStyle=Ft(e,1.2),n.fillRect(8,8,s-16,s-16);if(o==="snowblock")for(let f=0;f<5;f++)n.fillStyle=Ft(e,i()<.5?.94:1.03),vs(n,i,i()*s,i()*s,4+i()*5);if(o==="ice"&&(n.fillStyle="rgba(255,255,255,0.4)",ye(n,[[4,22],[8,22],[22,6],[18,6]])),o==="stained"&&(n.fillStyle="rgba(255,255,255,0.35)",ye(n,[[6,24],[9,24],[24,9],[24,6]])),o==="paper"&&(n.fillStyle=Ft(e,1.1),ye(n,[[0,0],[s,0],[0,s*.7]]),n.fillStyle=Ft(e,.92),ye(n,[[s,s],[s*.45,s],[s,s*.4]])),o==="stonebricks"||o==="mossy"&&t.block.includes("bricks")||o==="cracked"){n.fillStyle=Ft(e,.78);for(let f=0;f<s;f+=8){n.fillRect(0,f+7,s,1);let d=f/8%2?0:8;for(let m=d;m<s;m+=16)n.fillRect(m,f,1,8)}}if(o==="mossy"){n.fillStyle=Ft(a);for(let f=0;f<6;f++)vs(n,i,i()*s,i()*s,3+i()*4)}if(o==="cracked"&&(n.fillStyle=Ft(e,.6),ye(n,[[4,2],[12,14],[10,15],[3,4]]),ye(n,[[20,18],[29,30],[27,31],[19,20]])),o==="chiseled"&&(n.fillStyle=Ft(e,.8),n.fillRect(5,5,s-10,s-10),n.fillStyle=Ft(e,1.08),n.fillRect(9,9,s-18,s-18),n.fillStyle=Ft(e,.85),n.fillRect(13,13,s-26,s-26)),o==="smooth"&&(n.fillStyle=Ft(e,.9),n.fillRect(0,s/2,s,1)),o==="polished"&&(n.fillStyle=Ft(e,1.08),ye(n,[[0,0],[s*.6,0],[0,s*.6]])),o==="bricks"){n.fillStyle=Ft(Rn("#D9CBB5"));for(let f=0;f<s;f+=8){n.fillRect(0,f+6,s,2);let d=f/8%2?0:8;for(let m=d;m<s;m+=16)n.fillRect(m,f,2,6)}}if(o==="checker"&&(n.fillStyle=Ft(a),n.fillRect(0,0,s/2,s/2),n.fillRect(s/2,s/2,s/2,s/2)),o==="bookshelf"&&t.face==="side"){let f=["#C2443A","#4D6A99","#5E8B4E","#E1C04F","#7A5C8E","#D99AA5"];for(let d of[3,18]){let m=3;for(;m<s-4;){let _=3+Math.floor(i()*3);n.fillStyle=f[Math.floor(i()*f.length)],n.fillRect(m,d+Math.floor(i()*3),_,11),m+=_+1}}n.fillStyle=Ft(e,.7),n.fillRect(0,15,s,2)}if(o==="bookshelf"&&t.face!=="side")for(let f=7;f<s;f+=8)n.fillStyle=Ft(e,.8),n.fillRect(0,f,s,1);if(o==="hay")if(t.face==="side"){for(let f=3;f<s;f+=5)n.fillStyle=Ft(e,.88),n.fillRect(f,0,1,s);n.fillStyle=Ft(Rn("#8C6640")),n.fillRect(0,9,s,2),n.fillRect(0,21,s,2)}else n.fillStyle=Ft(e,.9),n.fillRect(8,8,s-16,s-16);if(o==="barrel")if(t.face==="side"){for(let f=5;f<s;f+=6)n.fillStyle=Ft(e,.85),n.fillRect(f,0,1,s);n.fillStyle=Ft(Rn("#3B3D3A")),n.fillRect(0,5,s,2),n.fillRect(0,s-7,s,2)}else n.fillStyle=Ft(e,.85),n.beginPath(),n.arc(s/2,s/2,11,0,7),n.fill(),n.fillStyle=Ft(e,1.05),n.beginPath(),n.arc(s/2,s/2,7,0,7),n.fill();if(o==="crate"&&(n.fillStyle=Ft(e,.78),n.fillRect(0,0,s,4),n.fillRect(0,s-4,s,4),n.fillRect(0,0,4,s),n.fillRect(s-4,0,4,s),ye(n,[[4,s-7],[s-7,4],[s-4,7],[7,s-4]])),o==="door"){for(let f=7;f<s;f+=8)n.fillStyle=Ft(e,.85),n.fillRect(f,0,1,s);n.fillStyle=Ft(Rn("#EFEBDD"),1,.9),n.fillRect(8,5,6,7),n.fillRect(18,5,6,7),n.fillStyle=Ft(Rn("#26302A")),n.fillRect(24,17,3,3)}if(o==="lantern"&&(t.face==="side"?(n.fillStyle=Ft(a),n.fillRect(0,0,s,5),n.fillRect(0,s-5,s,5),n.fillRect(0,0,5,s),n.fillRect(s-5,0,5,s)):(n.fillStyle=Ft(e),n.fillRect(0,0,s,s),n.fillStyle=Ft(Rn("#F2C46B")),n.fillRect(12,12,8,8))),o==="chest"){for(let f=7;f<s;f+=8)n.fillStyle=Ft(e,.85),n.fillRect(0,f,s,1);t.face==="side"&&(n.fillStyle=Ft(a),n.fillRect(0,11,s,3),n.fillStyle=Ft(Rn("#D9A63A")),n.fillRect(s/2-3,10,6,7))}if(o==="farmland"&&t.face==="top")for(let f=3;f<s;f+=6)n.fillStyle=Ft(e,.72),n.fillRect(0,f,s,2);if(o==="furnace"){for(let f=0;f<4;f++)n.fillStyle=Ft(e,i()<.5?.9:1.08),vs(n,i,i()*s,i()*s,4+i()*5);t.face==="side"?(n.fillStyle=Ft(a),n.fillRect(8,15,s-16,11),n.fillStyle=Ft(Rn("#E0352B"),1,.85),ye(n,[[11,26],[s/2,18],[s-11,26]])):(n.fillStyle=Ft(e,.8),n.fillRect(9,9,s-18,s-18))}if(o==="stele"&&t.face==="side"&&(n.fillStyle=Ft(e,1.12),n.fillRect(5,4,s-10,s-8),n.fillStyle=Ft(a),ye(n,[[s/2,8],[s/2+6,s/2],[s/2,s-8],[s/2-6,s/2]])),o==="math_stele"&&t.face==="side"){n.fillStyle=Ft(e,1.16),n.fillRect(4,4,s-8,s-8),n.fillStyle=Ft(a);let f=(d,m,_)=>{n.save(),n.translate(d,m),n.rotate(_),n.fillRect(-4,-1.25,8,2.5),n.restore()};f(10.5,10.5,0),f(10.5,10.5,Math.PI/2),f(21.5,10.5,0),f(10.5,21.5,Math.PI/4),f(10.5,21.5,-Math.PI/4),f(21.5,21.5,0),n.fillRect(20.3,17.3,2.4,2.4),n.fillRect(20.3,23.4,2.4,2.4)}let h=n.getImageData(0,0,s,s),c=h.data;for(let f=0;f<c.length;f+=4){let d=1+(i()-.5)*.09;c[f]=Math.min(255,c[f]*d),c[f+1]=Math.min(255,c[f+1]*d),c[f+2]=Math.min(255,c[f+2]*d)}n.putImageData(h,0,0);let p=o==="glass"?"rgba(207,227,223,0.75)":"rgba(20,24,20,0.13)";n.fillStyle=p,n.fillRect(0,0,s,2),n.fillRect(0,s-2,s,2),n.fillRect(0,2,2,s-4),n.fillRect(s-2,2,2,s-4),o!=="glass"&&o!=="water"&&(n.fillStyle="rgba(20,24,20,0.06)",n.fillRect(2,2,s-4,2),n.fillRect(2,s-4,s-4,2))}function ix(n){let t=document.createElement("canvas");t.width=t.height=ks*Bu;let e=t.getContext("2d",{willReadFrequently:!0}),i=[];return n.tiles.forEach((s,r)=>{let o=document.createElement("canvas");o.width=o.height=ks;let a=o.getContext("2d",{willReadFrequently:!0});TA(a,s),e.drawImage(o,r%Bu*ks,Math.floor(r/Bu)*ks),i[r]=o}),{canvas:t,tileCanvas:i}}function sx(n,t){let e={};for(let i of n.blocks){if(!i.n)continue;let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d");if(i.shape==="pole"){r.drawImage(t.tileCanvas[i.tile.side],14,2,20,44),e[i.id]=s.toDataURL();continue}if(i.shape==="cross"||i.pattern==="ladder"||i.pattern==="door_open"||i.pattern==="rail"){r.drawImage(t.tileCanvas[i.tile.side],4,4,40,40),e[i.id]=s.toDataURL();continue}if(i.shape==="torch"){r.fillStyle="#8C6640",r.fillRect(21,16,6,28),r.fillStyle="#F2C46B",ye(r,[[18,18],[24,4],[30,18],[24,22]]),r.fillStyle="#E0352B",ye(r,[[21,16],[24,9],[27,16]]),e[i.id]=s.toDataURL();continue}let o=t.tileCanvas,a=1/ks,h=(c,p,f,d,m,_,g,v)=>{r.setTransform(p*a,f*a,d*a,m*a,_,g),r.drawImage(o[c],0,0),v&&(r.fillStyle=`rgba(20,24,20,${v})`,r.fillRect(0,0,ks,ks))};h(i.tile.top,20,10,-20,10,24,4,0),h(i.tile.side,20,10,0,22,4,14,.12),h(i.tile.side,20,-10,0,22,24,24,.26),e[i.id]=s.toDataURL()}for(let i of n.items){let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d"),o=i.icon,a=i.color,h="#8C6640";if(r.save(),r.translate(24,24),o==="lump")r.fillStyle=a,ye(r,[[-14,4],[-8,-12],[6,-14],[15,-2],[10,12],[-6,14]]),r.fillStyle="rgba(255,255,255,.18)",ye(r,[[-8,-12],[6,-14],[2,-4]]);else if(o==="ingot")r.fillStyle=a,ye(r,[[-18,8],[-10,-6],[12,-6],[18,8]]),r.fillStyle="rgba(255,255,255,.3)",ye(r,[[-10,-6],[12,-6],[9,-1],[-8,-1]]),r.fillStyle="rgba(0,0,0,.12)",r.fillRect(-18,8,36,4);else if(o==="hide")r.fillStyle=a,ye(r,[[-15,-10],[-6,-15],[8,-13],[16,-6],[13,12],[0,15],[-14,10]]),r.fillStyle="rgba(0,0,0,.14)",ye(r,[[-6,-4],[6,-6],[4,6],[-5,5]]);else if(o==="feather")r.rotate(-Math.PI/4),r.fillStyle=a,ye(r,[[0,-20],[7,-6],[5,10],[0,14],[-5,10],[-7,-6]]),r.fillStyle="#B9B6AE",r.fillRect(-1,-14,2,32);else if(o==="seeds"){r.fillStyle=a;for(let[c,p]of[[-6,-4],[3,-8],[6,3],[-3,6],[-9,6]])r.beginPath(),r.ellipse(c,p,3,2,.6,0,7),r.fill()}else if(o==="wheat"){r.rotate(-Math.PI/4),r.fillStyle="#B89A4A",r.fillRect(-1,-6,2,24),r.fillStyle=a;for(let c=0;c<4;c++)ye(r,[[0,-18+c*5],[-5,-14+c*5],[0,-12+c*5]]),ye(r,[[0,-18+c*5],[5,-14+c*5],[0,-12+c*5]])}else if(o==="bread"){r.fillStyle=a,r.beginPath(),r.ellipse(0,2,17,10,-.2,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.25)";for(let c of[-8,0,8])r.fillRect(c-1,-6,3,8)}else if(o==="armor_helmet")r.fillStyle=a,ye(r,[[-14,6],[-14,-6],[-6,-14],[6,-14],[14,-6],[14,6],[8,6],[8,-2],[-8,-2],[-8,6]]);else if(o==="armor_chest")r.fillStyle=a,ye(r,[[-16,-12],[-6,-16],[0,-10],[6,-16],[16,-12],[12,-2],[10,16],[-10,16],[-12,-2]]);else if(o==="armor_legs")r.fillStyle=a,ye(r,[[-12,-16],[12,-16],[12,16],[3,16],[0,-4],[-3,16],[-12,16]]);else if(o==="armor_boots")r.fillStyle=a,ye(r,[[-16,-4],[-8,-4],[-8,8],[-2,12],[-2,16],[-16,16]]),ye(r,[[2,-4],[10,-4],[10,8],[16,12],[16,16],[2,16]]);else if(o==="dye")r.fillStyle=a,r.beginPath(),r.arc(-2,2,12,0,7),r.fill(),r.beginPath(),r.arc(9,-8,5,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.25)",r.beginPath(),r.arc(-6,-2,4,0,7),r.fill();else if(o==="apple")r.fillStyle=a,r.beginPath(),r.arc(-4,3,11,0,7),r.arc(5,3,11,0,7),r.fill(),r.fillStyle="#8C6640",r.fillRect(-1,-14,3,8),r.fillStyle="#3E6B3A",ye(r,[[2,-10],[12,-15],[9,-6]]),r.fillStyle="rgba(255,255,255,.3)",r.beginPath(),r.arc(-8,-1,3,0,7),r.fill();else if(o==="fish")r.fillStyle=a,r.beginPath(),r.ellipse(-3,0,14,8,0,0,7),r.fill(),ye(r,[[9,0],[19,-9],[19,9]]),r.fillStyle="rgba(255,255,255,.25)",ye(r,[[-12,-3],[2,-7],[-2,-1]]),r.fillStyle="#26302A",r.beginPath(),r.arc(-10,-2,2,0,7),r.fill();else if(o==="rod")r.strokeStyle=a,r.lineWidth=4,r.beginPath(),r.moveTo(-16,17),r.lineTo(14,-16),r.stroke(),r.strokeStyle="#26302A",r.lineWidth=1,r.beginPath(),r.moveTo(14,-16),r.lineTo(14,8),r.stroke(),r.fillStyle="#E0352B",r.beginPath(),r.arc(14,10,4,0,7),r.fill();else if(o==="boat")r.fillStyle=a,ye(r,[[-19,-3],[19,-3],[13,10],[-13,10]]),r.fillStyle="rgba(0,0,0,.2)",ye(r,[[-15,-3],[15,-3],[13,1],[-13,1]]),r.fillStyle=h,r.fillRect(-2,-14,3,11);else if(o==="sled")r.fillStyle=h,r.fillRect(-15,8,30,3),r.fillRect(-18,3,3,6),r.fillRect(-11,-1,3,9),r.fillRect(7,-1,3,9),r.fillStyle=a,r.fillRect(-16,-5,31,5),r.fillStyle="rgba(0,0,0,.2)",r.fillRect(-16,-1,31,2);else if(o==="minecart"){r.fillStyle=a,ye(r,[[-16,-10],[16,-10],[13,8],[-13,8]]),r.fillStyle="rgba(0,0,0,.25)",ye(r,[[-12,-10],[12,-10],[11,-5],[-11,-5]]),r.fillStyle="#26302A";for(let c of[-8,8])r.beginPath(),r.arc(c,10,4,0,7),r.fill()}else if(o==="saddle")r.fillStyle=a,ye(r,[[-16,-2],[-10,-10],[-2,-6],[6,-12],[16,-4],[12,8],[-12,8]]),r.fillStyle="#26302A",r.fillRect(-2,8,4,9),r.fillStyle="#D9A63A",r.fillRect(-4,15,8,3);else if(o==="paper"){r.fillStyle=a,ye(r,[[-13,-16],[11,-17],[14,15],[-12,16]]),r.fillStyle="rgba(20,24,20,.16)";for(let c=0;c<4;c++)r.fillRect(-8,-9+c*6,16,2)}else o==="book"?(r.fillStyle=a,ye(r,[[-15,-15],[13,-17],[15,15],[-13,17]]),r.fillStyle="#EFEBDD",ye(r,[[10,-14],[14,-14],[15,13],[11,14]]),r.fillStyle="#E1C04F",ye(r,[[-8,-6],[6,-7],[6,-2],[-8,-1]])):o==="bow"?(r.strokeStyle=a,r.lineWidth=4,r.beginPath(),r.arc(-10,-10,24,-.15,Math.PI/2+.15),r.stroke(),r.strokeStyle="#EFEBDD",r.lineWidth=1.5,r.beginPath(),r.moveTo(13,-14),r.lineTo(-14,13),r.stroke()):o==="arrow"?(r.rotate(-Math.PI/4),r.fillStyle="#8C6640",r.fillRect(-1.5,-14,3,30),r.fillStyle=a,ye(r,[[0,-22],[6,-13],[-6,-13]]),r.fillStyle="#F4EFE2",ye(r,[[-1,10],[-7,18],[-1,16]]),ye(r,[[1,10],[7,18],[1,16]])):o==="meat"?(r.fillStyle=a,r.beginPath(),r.ellipse(-3,2,13,10,-.4,0,7),r.fill(),r.fillStyle="#EFEBDD",r.fillRect(7,-12,5,12),r.beginPath(),r.arc(11,-13,4,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.22)",r.beginPath(),r.ellipse(-7,-1,5,3,-.4,0,7),r.fill()):o==="gem"?(r.fillStyle=a,ye(r,[[0,-16],[14,-4],[0,16],[-14,-4]]),r.fillStyle="rgba(255,255,255,.35)",ye(r,[[0,-16],[14,-4],[0,-2]])):o==="robot"?(r.fillStyle="#26302A",r.fillRect(-1,-21,2,8),r.fillStyle="#E0352B",r.beginPath(),r.arc(0,-21,3,0,7),r.fill(),r.fillStyle=a,r.fillRect(-14,-13,28,22),r.fillStyle="rgba(255,255,255,.25)",r.fillRect(-14,-13,28,4),r.fillStyle="#26302A",r.fillRect(-9,-6,6,6),r.fillRect(3,-6,6,6),r.fillRect(-5,3,10,2),r.fillStyle="#8C8A84",r.fillRect(-10,10,20,8)):(r.rotate(-Math.PI/4),r.fillStyle=o==="stick"?a:h,r.fillRect(-3,-14,6,32),r.fillStyle=a,o==="pickaxe"&&(r.beginPath(),r.moveTo(-16,-14),r.quadraticCurveTo(0,-24,16,-14),r.lineTo(14,-9),r.quadraticCurveTo(0,-17,-14,-9),r.closePath(),r.fill()),o==="axe"&&ye(r,[[2,-18],[15,-14],[15,-2],[2,-6]]),o==="shovel"&&ye(r,[[-7,-22],[7,-22],[8,-10],[0,-5],[-8,-10]]),o==="hoe"&&r.fillRect(-3,-18,14,5),o==="sword"&&(r.fillRect(-4,-24,8,30),ye(r,[[-4,-24],[0,-30],[4,-24]]),r.fillStyle=h,r.fillRect(-9,6,18,4)));r.restore(),e[i.id]=s.toDataURL()}for(let i of n.blueprints||[]){let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d");r.fillStyle="#26302A",ye(r,[[6,10],[40,6],[42,38],[8,42]]),r.fillStyle="rgba(239,235,221,.55)";for(let o=0;o<4;o++)r.fillRect(12,14+o*7,24,2);r.fillStyle=i.id==="bp_diamond"?"#6FC7C0":"#D8D4CA",ye(r,[[28,26],[36,30],[30,38],[24,32]]),e[i.id]=s.toDataURL()}return e}function rx(){let n=nx(99),t=[],e=[];for(let i=0;i<4;i++){let s=document.createElement("canvas");s.width=s.height=ks;let r=s.getContext("2d");i&&r.drawImage(e[i-1],0,0),r.fillStyle="rgba(21,23,20,0.55)";for(let o=0;o<3+i*2;o++){let a=6+n()*20,h=6+n()*20,c=n()*Math.PI;ye(r,[[a,h],[a+Math.cos(c)*9,h+Math.sin(c)*9],[a+Math.cos(c+.3)*6,h+Math.sin(c+.3)*6]])}e.push(s),t.push(s)}return t}function RA(n,t,e,i,s){n.clearRect(0,0,s,s);let r=t.pattern,o=t.accent?Rn(t.accent):e,a=(h,c,p)=>{n.fillStyle=p,n.fillRect(h,s-c,2,c)};if(r==="flower"){a(15,18,Ft(e)),n.fillStyle=Ft(e,1.1),ye(n,[[16,26],[9,20],[15,22]]),ye(n,[[17,24],[24,18],[18,21]]),n.fillStyle=Ft(o);for(let h=0;h<5;h++){let c=h/5*Math.PI*2;ye(n,[[16,9],[16+Math.cos(c)*7,9+Math.sin(c)*7],[16+Math.cos(c+.6)*7,9+Math.sin(c+.6)*7]])}n.fillStyle=Ft(Rn("#E1C04F")),n.fillRect(14,7,4,4)}else if(r==="tallgrass"||r==="fern")for(let h=0;h<6;h++){let c=4+h*4+Math.floor(i()*2),p=14+Math.floor(i()*14);n.fillStyle=Ft(e,i()<.5?.9:1.1),ye(n,[[c,s],[c+3,s],[c+1+(r==="fern"?2:0),s-p]])}else if(r==="deadbush")n.strokeStyle=Ft(e),n.lineWidth=2,n.beginPath(),n.moveTo(16,s),n.lineTo(16,18),n.lineTo(9,10),n.moveTo(16,20),n.lineTo(24,11),n.moveTo(16,24),n.lineTo(7,19),n.stroke();else if(r==="mushroom")n.fillStyle=Ft(e),n.fillRect(14,18,4,14),n.fillStyle=Ft(o),ye(n,[[6,19],[10,11],[16,8],[22,11],[26,19]]),n.fillStyle=Ft(Rn("#EFEBDD")),n.fillRect(12,13,3,2),n.fillRect(19,15,2,2);else if(r==="ladder"){n.fillStyle=Ft(e),n.fillRect(5,0,3,s),n.fillRect(s-8,0,3,s),n.fillStyle=Ft(e,1.12);for(let h=3;h<s;h+=7)n.fillRect(5,h,s-10,3)}else if(r==="scaffold")n.fillStyle=Ft(e,.82),n.fillRect(0,0,4,s),n.fillRect(s-4,0,4,s),n.fillStyle=Ft(e),n.fillRect(0,0,s,4),n.fillRect(0,s-4,s,4),n.fillStyle=Ft(e,1.1),ye(n,[[3,s-6],[s-6,3],[s-3,6],[6,s-3]]);else if(r==="wheat"){let h=Number(t.block.split("_")[1])||0,c=[8,14,21,28][h];for(let p=0;p<5;p++){let f=5+p*5;n.fillStyle=Ft(e),n.fillRect(f,s-c,2,c),h===3&&(n.fillStyle=Ft(o),ye(n,[[f-2,s-c+9],[f+1,s-c-1],[f+4,s-c+9]]))}}else if(r==="rail"){let h=(t.block.match(/_(ew|ne|nw|se|sw)$/)||[0,"ns"])[1],c={ns:0,ew:1,ne:0,se:1,sw:2,nw:3}[h];n.save(),n.translate(s/2,s/2),n.rotate(c*Math.PI/2),n.translate(-s/2,-s/2);let p=Ft(Rn("#8C6640")),f=Ft(e),d=s*.33,m=s*.67;if(h==="ns"||h==="ew"){n.fillStyle=p;for(let _=2;_<s;_+=6)n.fillRect(4,_,s-8,3);n.fillStyle=f,n.fillRect(d-1.5,0,3,s),n.fillRect(m-1.5,0,3,s),t.accent&&(n.fillStyle=Ft(o),n.fillRect(s/2-1.5,3,3,s-6))}else{n.strokeStyle=p,n.lineWidth=3;for(let _=0;_<5;_++){let g=Math.PI/2+(_+.5)/5*Math.PI/2;n.beginPath(),n.moveTo(s+Math.cos(g)*(s-m-4),Math.sin(g)*(s-m-4)),n.lineTo(s+Math.cos(g)*(s-d+4),Math.sin(g)*(s-d+4)),n.stroke()}n.strokeStyle=f;for(let _ of[s-d,s-m])n.beginPath(),n.arc(s,0,_,Math.PI/2,Math.PI),n.stroke()}n.restore()}else r==="door_open"&&(n.fillStyle=Ft(e),n.fillRect(0,0,s,3),n.fillRect(0,s-3,s,3),n.fillRect(0,0,3,s),n.fillRect(s-3,0,3,s))}var ox=`attribute float light; attribute vec2 lt; varying vec2 vUv; varying float vL; varying vec2 vLt; varying float vD;
void main(){ vUv=uv; vL=light; vLt=lt; vec4 mv=modelViewMatrix*vec4(position,1.0); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,ax=`uniform sampler2D uAtlas; uniform float uDay; uniform vec3 uFog; uniform float uNear; uniform float uFar;
varying vec2 vUv; varying float vL; varying vec2 vLt; varying float vD;
void main(){ vec4 t=texture2D(uAtlas,vUv); if(t.a<0.04) discard;
 vec3 tint=vec3(1.0); float l;
 if(vL>1.5){ l=1.12; } else {
  float sky=vLt.x*mix(0.35,1.0,uDay), bl=vLt.y;
  l=vL*mix(0.16,1.0,max(sky,bl)); l=floor(l*5.0+0.5)/5.0; l=max(l,0.08);
  tint=mix(vec3(1.0),vec3(1.12,0.97,0.8),step(sky,bl)*bl);
 }
 float f=smoothstep(uNear,uFar,vD); gl_FragColor=vec4(mix(t.rgb*l*tint,uFog,f), t.a); }`;function CA(n,t){let e=Ps(n),i=Ps(t),s=[[e,i]];for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){if(!o&&!r)continue;let a=(e+o)*16,h=(i+r)*16,c=n<a?a-n:n>=a+16?n-(a+16-1):0,p=t<h?h-t:t>=h+16?t-(h+16-1):0;Math.max(c,p)<=14&&s.push([e+o,i+r])}return s}function cx(n){let t=new ti(n);t.magFilter=Fn,t.minFilter=Fn,t.generateMipmaps=!1;let e={uAtlas:{value:t},uDay:{value:1},uFog:{value:new ct(.94,.92,.87)},uNear:{value:30},uFar:{value:60}},i=new ei({uniforms:e,vertexShader:ox,fragmentShader:ax}),s=new ei({uniforms:e,vertexShader:ox,fragmentShader:ax,transparent:!0,depthWrite:!1,side:ki});return{opaque:i,trans:s,uniforms:e,tex:t}}function lx(n){let t=new Dn;return t.setAttribute("position",new Tn(n.pos,3)),t.setAttribute("uv",new Tn(n.uv,2)),t.setAttribute("light",new Tn(n.light,1)),t.setAttribute("lt",new Tn(n.lt,2,!0)),t.setIndex(new Tn(n.index,1)),t.computeBoundingSphere(),t}var Vu=class{constructor({scene:t,mats:e,reg:i,worker:s,diffs:r,onDirty:o}){Object.assign(this,{scene:t,mats:e,reg:i,worker:s,diffs:r,onDirty:o}),this.chunks=new Map,this.dirtyMesh=new Set,this.inflight=0,this.maxInflight=3,this.rd=4,this.rev=0,this.stats={meshMs:[],genMs:[],loaded:0},s.addEventListener("message",a=>this.onMsg(a.data))}onMsg(t){if(t.type!=="chunk"&&t.type!=="mesh")return;let e=xs(t.cx,t.cz),i=this.chunks.get(e);t.type==="chunk"&&this.inflight--,i&&(t.type==="chunk"&&(i.vox=t.vox,i.state="ready",this.stats.genMs.push(t.genMs)),!(t.rev<i.meshRev)&&(this.stats.meshMs.push(t.ms),this.stats.meshMs.length>400&&this.stats.meshMs.shift(),this.setMesh(i,t.mesh)))}setMesh(t,e){for(let i of["o","t"])t[i]&&(this.scene.remove(t[i]),t[i].geometry.dispose(),t[i]=null);e.opaque.index.length&&(t.o=new qe(lx(e.opaque),this.mats.opaque),t.o.position.set(t.cx*16,0,t.cz*16),t.o.matrixAutoUpdate=!1,t.o.updateMatrix(),this.scene.add(t.o)),e.trans.index.length&&(t.t=new qe(lx(e.trans),this.mats.trans),t.t.position.set(t.cx*16,0,t.cz*16),t.t.matrixAutoUpdate=!1,t.t.updateMatrix(),t.t.renderOrder=1,this.scene.add(t.t))}flushMeshes(){if(this.dirtyMesh.size){for(let t of this.dirtyMesh){let e=this.chunks.get(t);e&&e.state==="ready"&&(e.meshRev=++this.rev,this.worker.postMessage({type:"mesh",cx:e.cx,cz:e.cz,rev:e.meshRev}))}this.dirtyMesh.clear()}}update(t,e){this.flushMeshes();let i=Ps(t),s=Ps(e),r=fy(i,s,this.rd);for(let h of r){if(this.inflight>=this.maxInflight)break;let c=xs(h.cx,h.cz);if(this.chunks.has(c))continue;let p={cx:h.cx,cz:h.cz,vox:null,state:"loading",meshRev:++this.rev,o:null,t:null};this.chunks.set(c,p),this.inflight++,this.worker.postMessage({type:"load",cx:h.cx,cz:h.cz,rev:p.meshRev})}let o=this.rd+1.5,a=[];for(let[h,c]of this.chunks){let p=c.cx-i,f=c.cz-s;if(p*p+f*f>o*o){for(let d of["o","t"])c[d]&&(this.scene.remove(c[d]),c[d].geometry.dispose());this.chunks.delete(h),a.push(h)}}a.length&&this.worker.postMessage({type:"drop",keys:a.filter(h=>{let[c,p]=h.split(",").map(Number);return Math.abs(c-i)>this.rd+3||Math.abs(p-s)>this.rd+3})}),this.stats.loaded=[...this.chunks.values()].filter(h=>h.state==="ready").length}ready(t,e){let i=this.chunks.get(xs(Ps(t),Ps(e)));return!!(i&&i.state==="ready")}get(t,e,i){let s=yd(t,e,i);if(!s)return e<0?13:0;let r=this.chunks.get(xs(s.cx,s.cz));return r&&r.vox?r.vox[s.i]:0}set(t,e,i,s){let r=yd(t,e,i);if(!r)return!1;let o=xs(r.cx,r.cz),a=this.chunks.get(o);if(!a||!a.vox)return!1;a.vox[r.i]=s,tx(this.diffs,o,r.i,s),this.worker.postMessage({type:"set",x:t,y:e,z:i,n:s});let h=Math.floor(t),c=Math.floor(i);for(let[p,f]of CA(h,c))this.dirtyMesh.add(xs(p,f));return this.onDirty&&this.onDirty(o),!0}setRenderDistance(t){this.rd=t;let e=this.mats.uniforms;e.uFar.value=t*16-2,e.uNear.value=Math.max(8,t*16*.45)}clear(){for(let t of this.chunks.values())for(let e of["o","t"])t[e]&&(this.scene.remove(t[e]),t[e].geometry.dispose());this.chunks.clear()}};var Kd="hw_world",Qa=null;function ux(n){n!==Kd&&(Kd=n,Qa=null)}function hx(){return Qa||(Qa=new Promise((n,t)=>{if(!("indexedDB"in self))return t(new Error("no indexedDB"));let e=indexedDB.open(Kd,1);e.onupgradeneeded=()=>e.result.createObjectStore("kv"),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)}),Qa)}function Qd(n,t){return hx().then(e=>new Promise((i,s)=>{let r=e.transaction("kv",n),o=r.objectStore("kv"),a=t(o);r.oncomplete=()=>i(a instanceof IDBRequest?a.result:void 0),r.onerror=()=>s(r.error)}))}var tl=n=>Qd("readonly",t=>t.get(n)),el=n=>Qd("readwrite",t=>{for(let e in n)t.put(n[e],e)});async function tp(n){let t=await hx();return new Promise((e,i)=>{let s={},r=t.transaction("kv","readonly"),o=r.objectStore("kv").openCursor(IDBKeyRange.bound(n,n+"\uFFFF"));o.onsuccess=()=>{let a=o.result;a&&(s[a.key]=a.value,a.continue())},r.oncomplete=()=>e(s),r.onerror=()=>i(r.error)})}async function ep(n){let t={};for(let e of n){let i=await tl(e);i!==void 0&&(t[e]=i)}await Qd("readwrite",e=>e.clear()),await el(t)}function T(n,t,...e){let i=document.createElement(n);for(let s in t||{}){let r=t[s];r==null||r===!1||(s.startsWith("on")?i.addEventListener(s.slice(2),r):s==="html"?i.innerHTML=r:i.setAttribute(s,r===!0?"":r))}for(let s of e.flat())s!=null&&s!==!1&&i.append(s.nodeType?s:document.createTextNode(String(s)));return i}var Ns=n=>document.querySelector(n);function PA(n,t,e,i,s){let r={t:i,id:n.id,m:n.module,k:n.tkey,y:n.type,ok:t?1:0,a:String(e??"").slice(0,120)};return s&&(r.r=s(r)),r}function dx(n,t,e,i,s,r){if(!t||!t.id)return null;let o=PA(t,e,i,s,r),a=n.get("ke_log"),h=Array.isArray(a)?a:[];if(h.push(o),n.set("ke_log",h),t.local)return o;if(e){let f=n.get("ke_correct"),d=Array.isArray(f)?f:[];d.includes(t.id)||(d.push(t.id),n.set("ke_correct",d))}let c=n.get("ke_mistakes")||{},p=c[t.id]&&!c[t.id].d?c[t.id]:null;return e?p&&(p.c++,p.u=s,p.c>=3&&(c[t.id]={d:1,w:p.w,t:p.t,u:s})):c[t.id]={c:0,w:((c[t.id]||{}).w||0)+1,t:s,u:s},(!e||p)&&n.set("ke_mistakes",c),o}var Hu=(n,t=()=>!1)=>n.filter(e=>!t(e)).concat(n.filter(e=>t(e))),fx=n=>n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate();function px(n,t=Date.now()){let e=fx(new Date(t)),i=0;for(let s of Array.isArray(n)?n:[])s&&fx(new Date(s.t))===e&&i++;return i}function Gu(n,{learnedQ:t=new Set,mistakes:e={},correct:i=new Set,arrange:s=a=>a}={},r=5,o=Math.random){let a=[],h=[],c=[],p=[];for(let g of n)e[g]&&!e[g].d?a.push(g):t.has(g)?p.push(g):i.has(g)?c.push(g):h.push(g);let f=g=>{for(let v=g.length-1;v>0;v--){let y=Math.floor(o()*(v+1));[g[v],g[y]]=[g[y],g[v]]}return g};[a,h,c,p]=[a,h,c,p].map(g=>s(f(g)));let d=[],m=(g,v)=>{for(;v-- >0&&g.length;)d.push(g.pop())},_=Math.round(r*.7);return m(a,Math.ceil(_/2)),m(h,_-d.length),m(a,_-d.length),m(c,r-d.length),m(h,r-d.length),m(a,r-d.length),m(p,r-d.length),d}var mx=(n,t,e)=>!!(n&&Array.isArray(n.units)&&n.units.length&&n.island===e&&t>=n.start&&t<=n.end),gx=(n,t,e=Math.random)=>{let i=t*n.share,s=Math.floor(i+1e-9);return s+(e()<i-s?1:0)},LA=(n,t)=>n.units.find(e=>t.id.startsWith("tb:"+e+":")||(t.tb||[]).includes(e))||"";function yx(n,t,{learnedQ:e=new Set,mistakes:i={},correct:s=new Set}={},r,o=Math.random){let a=new Map,h=new Map,c=m=>!!(i[m]&&!i[m].d);for(let m of t){let _=LA(n,m);if(!_||e.has(m.id))continue;if(m.module!=="words"){a.set(m.id,_+"|s");continue}let g=m.id.split(":")[1],v=h.get(g)||{u:_,ids:[]};v.ids.push(m.id),h.set(g,v)}for(let{u:m,ids:_}of h.values()){let g=_.some(c)?_.filter(c):_;a.set(g[Math.floor(o()*g.length)],m+"|w")}let p=Math.floor(o()*n.units.length),f=o()<.5?0:1,d=m=>{let _={};m.forEach(y=>{(_[a.get(y)]=_[a.get(y)]||[]).push(y)});let g=[],v=n.units.length;for(let y=0;g.length<m.length;y++){let S=n.units[(p+y)%v],N=(f+y+Math.floor(y/v))%2?["|w","|s"]:["|s","|w"],R=(_[S+N[0]]||[]).length?_[S+N[0]]:_[S+N[1]];R&&R.length&&g.push(R.pop())}return g.reverse()};return Gu([...a.keys()],{mistakes:i,correct:s,arrange:d},r,o)}function xx(n,t,e){let[i,s]=String(n).split(",").map(Number),r=p=>fi(4242,i|0,t*7+p,s|0),o=e.professions[Math.floor(r(1)*e.professions.length)],a=e.quests,h=Math.floor(r(2)*a.length),c=(h+1+Math.floor(r(3)*(a.length-1)))%a.length;return{prof:o,quests:[a[h],a[c]]}}function _x(n,t,e,i=()=>64){return n.coins<e.price?{ok:!1,reason:"coins"}:e.blueprint?Lo(n,e.blueprint)?{ok:!1,reason:"owned"}:(Tr(n,e.price),n.owned.push(e.blueprint),{ok:!0}):Er(t,e.give,e.count,i)?(Tr(n,e.price),wn(t,e.give,e.count,i),{ok:!0}):{ok:!1,reason:"full"}}var np=(n,t,e)=>!!(n&&n[t.id]===e);function vx(n,t,e,i,s,r,o=()=>64){if(np(n,t,i))return{ok:!1,reason:"done"};if(e<t.need)return{ok:!1,reason:"need"};n[t.id]=i,si(s,t.reward.coins|0);let a={};for(let h in t.reward.items||{}){let c=wn(r,h,t.reward.items[h],o);c&&(a[h]=c)}return{ok:!0,coins:t.reward.coins|0,items:t.reward.items||{},leftovers:a}}function vi(n=new Date){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit"}).format(n)}var sp="../../",kA=["data/words.js","data/words-2.js","data/words-3.js","data/words-4.js","data/words-5.js","data/words-6.js","data/words-7.js","data/words-8.js","data/phrases.js","data/roots.js","data/grammar.js","data/patterns.js","data/en-grade-map.js","data/textbook-g7.js","data/textbook-g7-words-a.js","data/textbook-g7-words-b.js","data/textbook-g8.js","data/textbook-g8-words-a.js","data/textbook-g8-words-b.js","grades.js","grades/j2-english.js","grades/j2-chinese.js","engine.js","syncmerge.js"],op=["zh2en","en2zh","zh2en-type","phrase-fill","grammar-fill","pattern-choose"],Wu=null,Rr=()=>({get:n=>{try{return JSON.parse(localStorage.getItem(n)||"null")}catch{return null}},set:(n,t)=>localStorage.setItem(n,JSON.stringify(t))}),rp=null,Mx=n=>{rp=n},Sx=()=>px(Rr().get("ke_log")),Xu=null;function ap(n=Xu){let t=window.KidsDaily&&window.KidsDaily._core,e=Rr();return n&&t?n.markOld(t.okCounts(e.get("ke_log"),(e.get("ke_agg")||{}).agg),e.get("ke_learned")):new Set}function $u(){try{let n=window.KidsDaily&&window.KidsDaily._core,t=Rr();if(!n)return()=>!1;let e=n.okCounts(t.get("ke_log"),(t.get("ke_agg")||{}).agg);return i=>!!i&&!n.isNew(e.get(i)||0)}catch{return()=>!1}}var NA=n=>{try{return n&&n.local?$u()(n.id):!!(n&&Xu&&Xu.byId[n.id]&&ap().has(n.id))}catch{return!1}};function sl(n,t,e,i=!0){i&&window.KidsDaily&&window.KidsDaily.rec("english",t,window.KE&&window.KE.dailyKind(n)||null,NA(n)?2:0);try{dx(Rr(),n,t,e,Date.now(),window.KESyncMerge&&window.KESyncMerge.rid)}catch(s){console.warn("[hero-world] \u5B78\u7FD2\u7D00\u9304\u5BEB\u4E0D\u9032\u53BB",s)}if(rp)try{rp(t,n)}catch{}}function UA(){try{let n=window.KidsDaily,t=n.today().rows.find(i=>i.key==="e");if(!t)return"";let e=t.done?"":(t.subs||[]).filter(i=>!i.done).map(i=>`${i.name} ${i.left} \u984C`).join("\u3001");return`\u9996\u9801\u6E05\u55AE\u7684${t.name}\uFF1A${t.n} / ${t.goal} \u984C${t.done?" \u2713":e?`\uFF0C\u9084\u8981\u7DF4\uFF1A${e}\uFF08\u77F3\u7891\u7684\u55AE\u5B57\u3001\u7247\u8A9E\u3001\u53E5\u578B\u984C\u4E5F\u7B97\uFF09`:""}`}catch{return""}}function lp(n){let t=window.KE,e=(Rr().get("ke_settings")||{}).wordScope||"",i=e==="*"?"":t.island();return e&&e!=="*"&&!n.list({modules:["words"]}).some(s=>t.wordScopeOk(e,s,i))&&(e=""),{scope:e,zone:i,phz:t.island()}}function ip(n,t){let e=window.KE,i=window.KidsGrades,s=lp(n),r=new Set(n.list({phz:s.phz,withSetOnly:!0,allowSpeak:!0}).filter(o=>o.module!=="textbook"&&(o.module!=="words"||e.wordScopeOk(s.scope,o,s.zone))).map(o=>o.id));return(i&&i.only?i.only(t,null,{subject:"english"}):t).filter(o=>r.has(o))}var cp=(n,t)=>n.buildQuiz(Object.assign({modules:["words"],types:["zh2en","en2zh"],count:t},lp(n)));function nl(n,t,e,i=[]){try{let s=Rr(),r=ap(n),o=window.KE;t=Object.assign({},t,lp(n));let a=n.list(t).filter(d=>d.type!=="speak"&&(d.module!=="words"||o.wordScopeOk(t.scope,d,t.zone))).filter(d=>!i.includes(d.id)).map(d=>d.id);if(!a.length&&t.modules&&t.modules.includes("phrases")&&!t.modules.includes("words")){let d=(t.types||[]).filter(m=>o.MOD_TYPES.words.includes(m));return nl(n,{modules:["words"],types:d.length?d:["zh2en","en2zh"]},e)}let h=d=>n.byId[d].module==="words",c=d=>{let m=o.lvWeave(d.filter(h).map(g=>n.byId[g]),Math.floor(Math.random()*6),o.zoneCycle(t.zone)).map(g=>g.id).reverse(),_=0;return d.map(g=>h(g)?m[_++]:g)},p=Gu(a,{learnedQ:r,mistakes:s.get("ke_mistakes")||{},correct:new Set(s.get("ke_correct")||[]),arrange:c},e),f=p.length?n.buildQuiz(Object.assign({},t,{ids:p,count:p.length})):[];if(f.length)return f}catch{}return n.buildQuiz(Object.assign({},t,{count:e}))}var qu=null;async function FA(){return qu||(qu=await fetch(sp+"game/hero-world/data/sprint.json",{cache:"no-cache"}).then(n=>n.ok?n.json():null).catch(()=>null)),Do()}var Do=()=>mx(qu,vi(),window.KidsGrades?window.KidsGrades.island():"")?qu:null,OA=["zh2en","en2zh","zh2en-type","tb-fill","tb-answer","tb-fill-type"];function zA(n,t,e=Do()){let i={modules:["words","phrases","grammar","patterns"],types:op},s=[];if(e)try{let o=Rr(),a=n.list({modules:["words","textbook"],types:OA,withSetOnly:!0}).filter(c=>c.module==="words"?!c.id.endsWith(":extype"):c.type!=="zh2en-type");s=yx(e,a,{learnedQ:ap(n),mistakes:o.get("ke_mistakes")||{},correct:new Set(o.get("ke_correct")||[])},gx(e,t)).map(c=>n.get(c)).filter(Boolean)}catch(o){console.warn("[hero-world] \u671F\u672B\u885D\u523A\u51FA\u984C\u5931\u6557\uFF0C\u7167\u539F\u672C\u51FA\u984C",o)}if(!s.length)return nl(n,i,t);let r=s.concat(s.length<t?nl(n,i,t-s.length,s.map(o=>o.id)):[]);for(let o=r.length-1;o>0;o--){let a=Math.floor(Math.random()*(o+1));[r[o],r[a]]=[r[a],r[o]]}return r}function il(n){return new Promise((t,e)=>{let i=document.createElement("script");i.src=n,i.async=!1,i.onload=t,i.onerror=()=>e(new Error("load "+n)),document.head.appendChild(i)})}function up(){return Wu||(Wu=(async()=>{await Promise.all(kA.map(e=>il(sp+e)));let n=window,t=await FA();return t&&await il(sp+"data/textbook.js").catch(()=>{}),Xu=new n.KE.Engine({textbook:t?(n.DATA_TEXTBOOK||[]).filter(e=>t.units.includes(e.id)):[],words:n.DATA_WORDS||[],phrases:n.DATA_PHRASES||[],roots:n.DATA_ROOTS||[],grammar:n.DATA_GRAMMAR||[],patterns:n.DATA_PATTERNS||[]})})().catch(n=>{throw Wu=null,n})),Wu}async function wx(n,{onReward:t,onAnswer:e,onClose:i,left:s,count:r=5}){n.innerHTML="",n.hidden=!1;let o=T("div",{class:"panel quiz"});n.append(o),o.append(T("div",{class:"p-head"},T("h2",{},"\u7DF4\u7FD2\u77F3\u7891"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:m},"\xD7")),T("p",{class:"muted"},"\u984C\u5EAB\u8F09\u5165\u4E2D\u2026"));let a;try{a=await up()}catch{o.lastChild.textContent="\u984C\u5EAB\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u7DB2\u8DEF\u5F8C\u518D\u8A66\u4E00\u6B21\u3002";return}let h=window.KE,c=[],p=0,f=0,d=0;function m(){n.hidden=!0,n.innerHTML="",i&&i()}function _(){c=zA(a,r),c.length||(c=cp(a,r)),p=0,f=0,d=0,g()}function g(){o.innerHTML="";let S=c[p],N=h.isTyped(S);n._q=S;let R=T("div",{class:"fb"}),L=T("div",{class:"q-body"});o.append(T("div",{class:"p-head"},T("h2",{},"\u7DF4\u7FD2\u77F3\u7891 ",T("small",{},`\u7B2C ${p+1} / ${c.length} \u984C`)),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:m},"\xD7")),Do()?T("div",{class:"q-tag"},Do().text):"",T("div",{class:"q-type"},(h.TYPES[S.type]||"\u984C\u76EE")+(s&&!s()?"\u3000\u4ECA\u5929\u7684\u77F3\u7891\u91D1\u5E63\u62FF\u5B8C\u4E86\uFF0C\u53EF\u4EE5\u7E7C\u7E8C\u7DF4\u7FD2":N?"\u3000\u6253\u5B57\u984C \xB7 \u7B54\u5C0D 2 \u91D1\u5E63":"\u3000\u7B54\u5C0D 1 \u91D1\u5E63")),T("div",{class:"q-prompt"+(S.en?" en":"")},S.prompt),S.sub?T("div",{class:"q-sub"},S.sub):"",L,R);let k=!1,D=(A,C)=>{if(k)return;k=!0,sl(S,A,C);let U=!e||e(A)!==!1,F=U?Za(A,N):0;A&&(d++,f+=F,F&&t&&t(F)),R.className="fb "+(A?"ok":"bad"),R.append(T("div",{},A?F?`\u7B54\u5C0D\u4E86\uFF01 +${F} \u91D1\u5E63`:"\u7B54\u5C0D\u4E86\uFF01":"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",A?null:T("b",{class:"en"},S.answer)),!A&&S.why?T("div",{class:"why"},S.why):"",T("button",{class:"btn",onclick:v},p+1<c.length?"\u4E0B\u4E00\u984C":"\u770B\u7D50\u679C"))};if(S.input==="type"){let A=T("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),C=()=>{k||!A.value.trim()||D(a.check(S,A.value).ok,A.value)};A.addEventListener("keydown",U=>{U.stopPropagation(),U.key==="Enter"&&C()}),L.append(T("div",{class:"typerow"},A,T("button",{class:"btn",onclick:C},"\u9001\u51FA"))),setTimeout(()=>A.focus(),50)}else{let A=T("div",{class:"opts"});(S.options||[]).forEach(C=>A.append(T("button",{class:"opt"+(/[a-z]/i.test(C)?" en":""),onclick:U=>{if(k)return;let F=a.check(S,C).ok;U.currentTarget.classList.add(F?"ok":"bad"),D(F,C)}},C))),L.append(A)}}function v(){p++,p<c.length?g():y()}function y(){o.innerHTML="",o.append(T("div",{class:"p-head"},T("h2",{},"\u9019\u4E00\u56DE\u7D50\u675F"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:m},"\xD7")),T("p",{class:"big"},`\u7B54\u5C0D ${d} / ${c.length} \u984C\uFF0C\u62FF\u5230 ${f} \u91D1\u5E63`),T("p",{class:"muted small"},UA()),T("div",{class:"row"},T("button",{class:"btn",onclick:_},"\u518D\u4F86\u4E00\u56DE"),T("button",{class:"btn ghost",onclick:m},"\u56DE\u53BB\u84CB\u623F\u5B50")))}_()}var bx=new Set(op);async function ko(n,{ids:t=[],first:e=[],recent:i=0,onDone:s,types:r,modules:o,title:a,okText:h,hint:c,daily:p=!0,question:f=null}){n.innerHTML="",n.hidden=!1;let d=T("div",{class:"panel quiz"});n.append(d),d.append(T("p",{class:"muted"},"\u932F\u984C\u602A\u51FA\u984C\u4E2D\u2026"));let m;try{m=await up()}catch{d.textContent="\u984C\u5EAB\u8F09\u5165\u5931\u6557",setTimeout(()=>{n.hidden=!0,s&&s(null)},1200);return}let _=window.KE,g=f,v=r?new Set(r.filter(A=>bx.has(A))):bx,y=i?ip(m,t).slice(0,i).sort(()=>Math.random()-.5):ip(m,t);if(!g)for(let A of ip(m,e).concat(y)){let C=m.byId[A];if(C&&v.has(C.type)){g=m.get(A);break}}let S=!!g&&!f;g||(g=nl(m,{modules:o||["words","phrases","grammar","patterns"],types:r?[...v]:op},1)[0]||cp(m,1)[0]);let N=_.isTyped(g);n._q=g,d.innerHTML="";let R=T("div",{class:"fb"}),L=T("div",{class:"q-body"});d.append(T("div",{class:"p-head"},T("h2",{},a||"\u932F\u984C\u602A\u4F86\u4E86\uFF01")),T("div",{class:"q-type"},f?"\u8B80\u5B8C\u56DE\u7B54\uFF1A\u9078\u51FA\u5C0D\u7684\u7B54\u6848":(S?"\u4F60\u4EE5\u524D\u932F\u904E\u7684\u984C\u76EE":_.TYPES[g.type]||"\u984C\u76EE")+"\u3000"+(c||"\u7B54\u5C0D\u5C31\u80FD\u6253\u6557\u5B83")),T("div",{class:"q-prompt"+(g.en?" en":"")},g.prompt),g.sub?T("div",{class:"q-sub"},g.sub):"",L,R);let k=!1,D=(A,C)=>{k||(k=!0,sl(g,A,C,p),R.className="fb "+(A?"ok":"bad"),R.append(T("div",{},A?h||"\u7B54\u5C0D\u4E86\uFF01\u932F\u984C\u602A\u8B8A\u6210\u7D19\u7247\u98DB\u8D70\u4E86":"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",A?null:T("b",{class:"en"},g.answer)),!A&&g.why?T("div",{class:"why"},g.why):"",T("button",{class:"btn",onclick:()=>{n.hidden=!0,n.innerHTML="",s&&s(A,N,g)}},"\u7E7C\u7E8C")))};if(g.input==="type"){let A=T("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),C=()=>{k||!A.value.trim()||D(m.check(g,A.value).ok,A.value)};A.addEventListener("keydown",U=>{U.stopPropagation(),U.key==="Enter"&&C()}),L.append(T("div",{class:"typerow"},A,T("button",{class:"btn",onclick:C},"\u9001\u51FA"))),setTimeout(()=>A.focus(),50)}else{let A=T("div",{class:"opts"});(g.options||[]).forEach(C=>A.append(T("button",{class:"opt"+(/[a-z]/i.test(C)?" en":""),onclick:U=>{if(k)return;let F=m.check(g,C).ok;U.currentTarget.classList.add(F?"ok":"bad"),D(F,C)}},C))),L.append(A)}}async function Ax(n,{quest:t,onDone:e}){n.innerHTML="",n.hidden=!1;let i=T("div",{class:"panel quiz"});n.append(i),i.append(T("p",{class:"muted"},"\u59D4\u8A17\u6E96\u5099\u4E2D\u2026"));let s;try{s=await up()}catch{i.textContent="\u984C\u5EAB\u8F09\u5165\u5931\u6557",setTimeout(()=>{n.hidden=!0,e&&e(-1)},1200);return}let r=window.KE,o=nl(s,{modules:[t.module],types:t.types},t.count);o.length||(o=cp(s,t.count));let a=0,h=0,c=()=>{i.innerHTML="";let p=o[a];n._q=p;let f=T("div",{class:"fb"}),d=T("div",{class:"q-body"});i.append(T("div",{class:"p-head"},T("h2",{},t.title_zh+" ",T("small",{},`\u7B2C ${a+1} / ${o.length} \u984C \xB7 \u8981\u7B54\u5C0D ${t.need} \u984C`))),T("div",{class:"q-type"},r.TYPES[p.type]||"\u984C\u76EE"),T("div",{class:"q-prompt"+(p.en?" en":"")},p.prompt),p.sub?T("div",{class:"q-sub"},p.sub):"",d,f);let m=!1,_=(g,v)=>{m||(m=!0,sl(p,g,v),g&&h++,f.className="fb "+(g?"ok":"bad"),f.append(T("div",{},g?"\u7B54\u5C0D\u4E86\uFF01":"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",g?null:T("b",{class:"en"},p.answer)),!g&&p.why?T("div",{class:"why"},p.why):"",T("button",{class:"btn",onclick:()=>{a++,a<o.length?c():(n.hidden=!0,n.innerHTML="",e&&e(h,o.length))}},a+1<o.length?"\u4E0B\u4E00\u984C":"\u5B8C\u6210")))};if(p.input==="type"){let g=T("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),v=()=>{m||!g.value.trim()||_(s.check(p,g.value).ok,g.value)};g.addEventListener("keydown",y=>{y.stopPropagation(),y.key==="Enter"&&v()}),d.append(T("div",{class:"typerow"},g,T("button",{class:"btn",onclick:v},"\u9001\u51FA"))),setTimeout(()=>g.focus(),50)}else{let g=T("div",{class:"opts"});(p.options||[]).forEach(v=>g.append(T("button",{class:"opt"+(/[a-z]/i.test(v)?" en":""),onclick:y=>{if(m)return;let S=s.check(p,v).ok;y.currentTarget.classList.add(S?"ok":"bad"),_(S,v)}},v))),d.append(g)}};c()}var xp={};li(xp,{DAY_MAX:()=>pp,FILES:()=>dp,HARD:()=>Rx,ISLAND:()=>hp,UNITS:()=>fp,countStele:()=>Yu,isExt:()=>Ex,isHard:()=>Cx,pickMath:()=>gp,pool:()=>mp,skipWhy:()=>Tx,steleLeft:()=>ju,steleSpot:()=>yp});var hp="g5",fp=Array.from({length:10},(n,t)=>"g5a"+(t+1)),dp=["math/grade.js",...fp.map(n=>`math/grade/${n}.js`)],pp=20,BA=["g5a2:gcd3","g5a3:lcm3","g5a5:polyang"],Ex=n=>!!n.ext||BA.includes(n.u+":"+n.k);function Tx(n){return Ex(n)?"\u5EF6\u4F38\u984C":n.lit||n.ctx?"\u984C\u7D44":n.t!=="mc"&&n.t!=="num"?n.t==="set"?"\u8907\u9078\u984C":"\u4E00\u984C\u591A\u683C":n.t==="mc"&&(n.opts||[]).some(t=>/<svg/i.test(t))?"\u9078\u9805\u662F\u5716":""}var mp=n=>[].concat(...fp.map(t=>n.bank(t))).filter(t=>!Tx(t)),Rx={g5a2:["gcd","cfn","share","sq","prop"],g5a3:["count","lcm","cmk","wmeet","wpack"],g5a6:["madd","msub","miss","more"],g5a8:["dist","quick"]},Cx=n=>(Rx[n.u]||[]).includes(n.k);function gp(n,t,{recent:e=new Set,rnd:i=Math.random}={}){let s={},r=c=>Cx(c)?3:1;n.forEach(c=>{s[c.u]=(s[c.u]||0)+r(c)});let o=n.filter(c=>!e.has(c.id)),a=[],h=o.length>=t*4?o:n.slice();for(;a.length<t&&h.length;){let c=h.filter(m=>!a.some(_=>_.u===m.u&&_.k===m.k)),p=c.length?c:h.filter(m=>!a.includes(m));if(!p.length)break;let f=i()*p.reduce((m,_)=>m+r(_)/s[_.u],0),d=p[p.length-1];for(let m of p)if(f-=r(m)/s[m.u],f<0){d=m;break}a.push(d)}return a}function Yu(n,t){let e=n.stele&&n.stele.d===t?n.stele:n.stele={d:t,n:0};return e.n++,e.n<=pp}var ju=(n,t)=>Math.max(0,pp-(n.stele&&n.stele.d===t?n.stele.n:0));function yp(n,{free:t,solid:e,busy:i=()=>!1}){let s=[];for(let r=-4;r<=4;r++)for(let o=-4;o<=4;o++)for(let a=-3;a<=3;a++){let h=Math.max(Math.abs(r),Math.abs(o));h>=2&&s.push([h+Math.abs(a)*1.5+(r&&o?.5:0),r,a,o])}s.sort((r,o)=>r[0]-o[0]);for(let[,r,o,a]of s){let h=n.x+r,c=n.y+o,p=n.z+a;if(e(h,c-1,p)&&t(h,c,p)&&t(h,c+1,p)&&t(h,c+2,p)&&!i(h,p))return{x:h,y:c,z:p}}return null}var Ix="../../",VA=5,Zu=null;function HA(){return Zu||(Zu=Promise.race([(async()=>{window.KidsGrades||await il(Ix+"grades.js"),await Promise.all(dp.map(t=>il(Ix+t)));let n=mp(window.MG);if(n.length<50)throw new Error("math bank "+n.length);return n})(),new Promise((n,t)=>setTimeout(()=>t(new Error("timeout")),2e4))]).catch(n=>{throw Zu=null,n})),Zu}var No=(n,t)=>{let e=T("div",{class:n});return e.innerHTML=window.MG.html(t),e},Ju=[];async function Px(n,{onAnswer:t,left:e,onClose:i}){n.innerHTML="",n.hidden=!1;let s=T("div",{class:"panel quiz mathq"});n.append(s);let r=!1,o=()=>{r=!0,n.hidden=!0,n.innerHTML="",i&&i()},a=(f,d)=>T("div",{class:"p-head"},T("h2",{},f,d?T("small",{},d):null),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:o},"\xD7")),h=()=>T("button",{class:"btn ghost",onclick:o},"\u56DE\u53BB\u84CB\u623F\u5B50"),c=async()=>{s.innerHTML="",s.append(a("\u6578\u5B78\u77F3\u7891"),T("p",{class:"muted"},"\u984C\u5EAB\u8F09\u5165\u4E2D\u2026"));let f;try{f=await HA()}catch{r||(s.lastChild.textContent="\u6578\u5B78\u984C\u5EAB\u8F09\u4E0D\u5230\uFF0C\u8ACB\u6AA2\u67E5\u7DB2\u8DEF\u518D\u8A66\u4E00\u6B21\u3002",s.append(T("div",{class:"row"},T("button",{class:"btn",onclick:c},"\u518D\u8A66\u4E00\u6B21"),h())));return}if(!r){if(window.KidsGrades.island()!=="g5"){s.lastChild.textContent="\u9019\u5EA7\u77F3\u7891\u51FA\u7684\u662F\u4E94\u5E74\u7D1A\u4E0A\u5B78\u671F\u7684\u6578\u5B78\uFF0C\u53EA\u6709\u4E94\u516D\u5E74\u7D1A\u5CF6\u53EF\u4EE5\u4F5C\u7B54\u3002\u60F3\u8CFA\u91D1\u5E63\uFF0C\u8ACB\u9EDE\u65C1\u908A\u7684\u300C\u7DF4\u7FD2\u77F3\u7891\u300D\u3002",s.append(T("div",{class:"row"},h()));return}p(f)}};function p(f){let d=window.MG,m=gp(f,VA,{recent:new Set(Ju)}),_=0,g=0,v=0;m.forEach(N=>Ju.push(N.id)),Ju.splice(0,Ju.length-100);let y=()=>{let N=m[_],R=N.t==="num",L=T("div",{class:"fb"}),k=T("div",{class:"m-msg",role:"status"}),D=T("div",{class:"q-body"});n._q=N,s.innerHTML="",s.scrollTop=0,s.append(a("\u6578\u5B78\u77F3\u7891 ",`\u7B2C ${_+1} / ${m.length} \u984C`),T("div",{class:"q-type"},"\u4E94\u4E0A\u6578\u5B78\u3000"+(e()?`\u7B54\u5C0D ${Za(!0,R)} \u91D1\u5E63`:"\u4ECA\u5929\u7684\u77F3\u7891\u91D1\u5E63\u62FF\u5B8C\u4E86\uFF0C\u53EF\u4EE5\u7E7C\u7E8C\u7DF4\u7FD2")),No("m-q",N.q)),N.svg&&s.append(No("m-fig",N.svg)),s.append(D,k,L);let A=!1,C=U=>{if(A)return!1;let F=d.grade(N,U);if(!F.ok&&(F.soft||F.blank))return k.textContent=F.msg,!1;A=!0,k.textContent="",F.ok&&v++;let Z=t(F.ok,Za(F.ok,R));g+=Z,D.querySelectorAll("input,button").forEach(j=>{j.disabled=!0}),L.className="fb "+(F.ok?"ok":"bad"),F.ok?L.append(T("div",{},"\u7B54\u5C0D\u4E86\uFF01"+(Z?` +${Z} \u91D1\u5E63`:""))):(L.append(T("div",{},"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A"),No("m-ans",d.ansText(N))),F.msg&&!/^(答案不對|選錯了)/.test(F.msg)&&L.append(No("m-why",F.msg))),!F.ok&&N.why&&L.append(No("m-why",N.why));let Q=T("button",{class:"btn",onclick:()=>{_++,_<m.length?y():S()}},_+1<m.length?"\u4E0B\u4E00\u984C":"\u770B\u7D50\u679C");return L.append(Q),Q.scrollIntoView&&Q.scrollIntoView({block:"nearest"}),!0};if(R){let U=(rt,vt,K="")=>T("input",{class:"typein m-in "+K,"data-f":rt,type:"text",inputmode:N.form==="f"?"numeric":"decimal",autocomplete:"off",enterkeyhint:"done","aria-label":vt}),F=rt=>{let vt=D.querySelector(`[data-f="${rt}"]`);return vt?vt.value.trim():""},Z=N.suf?No("m-suf",N.suf):null,Q=()=>C(N.form==="f"?{w:F("w"),n:F("n"),d:F("d")}:F("v")),j=T("button",{class:"btn",onclick:Q},"\u9001\u51FA");N.form==="f"?D.append(T("div",{class:"typerow m-row"},U("w","\u6574\u6578\uFF08\u53EF\u4EE5\u7A7A\u8457\uFF09","s"),T("span",{class:"m-frac"},U("n","\u5206\u5B50","s"),T("i"),U("d","\u5206\u6BCD","s")),Z,j),T("p",{class:"muted small"},"\u5DE6\u908A\u586B\u6574\u6578\uFF08\u6C92\u6709\u5C31\u7A7A\u8457\uFF09\uFF0C\u53F3\u908A\u4E0A\u9762\u586B\u5206\u5B50\u3001\u4E0B\u9762\u586B\u5206\u6BCD\u3002")):D.append(T("div",{class:"typerow m-row"},U("v","\u7B54\u6848"),Z,j)),D.querySelectorAll("input").forEach(rt=>rt.addEventListener("keydown",vt=>{vt.stopPropagation(),vt.key==="Enter"&&Q()})),setTimeout(()=>{let rt=D.querySelector("input");rt&&!r&&rt.focus()},50)}else{let U=T("div",{class:"opts"});d.optOrder(N).forEach(F=>{let Z=T("button",{class:"opt",onclick:()=>{let Q=F===N.a;C(F)&&Z.classList.add(Q?"ok":"bad")}});Z.innerHTML=d.html(N.opts[F]),U.append(Z)}),D.append(U)}},S=()=>{s.innerHTML="",s.append(a("\u9019\u4E00\u56DE\u7D50\u675F"),T("p",{class:"big"},`\u7B54\u5C0D ${v} / ${m.length} \u984C\uFF0C\u62FF\u5230 ${g} \u91D1\u5E63`),T("p",{class:"muted small"},e()?`\u4ECA\u5929\u7684\u77F3\u7891\u91D1\u5E63\u9084\u53EF\u4EE5\u518D\u8CFA ${e()} \u984C\uFF08\u5169\u5EA7\u77F3\u7891\u5408\u8A08\uFF09\u3002\u6578\u5B78\u77F3\u7891\u4E0D\u7B97\u6BCF\u65E5\u6E05\u55AE\u3002`:"\u4ECA\u5929\u7684\u77F3\u7891\u91D1\u5E63\u62FF\u5B8C\u4E86\uFF0C\u660E\u5929\u518D\u4F86\uFF1B\u60F3\u7DF4\u7FD2\u53EF\u4EE5\u7E7C\u7E8C\u7B54\u3002\u6578\u5B78\u77F3\u7891\u4E0D\u7B97\u6BCF\u65E5\u6E05\u55AE\u3002"),T("div",{class:"row"},T("button",{class:"btn",onclick:()=>p(f)},"\u518D\u4F86\u4E00\u56DE"),h()))};y()}return c()}var _p={survival:{db:"hw_world",seedOffset:0},creative:{db:"hw_creative",seedOffset:1}},Ku=n=>n==="creative"?"creative":"survival",Lx=n=>_p[Ku(n)].db;function Dx(n,t,e){return n?n.isSet(e)?n.verify(t,e)?{ok:!0}:{ok:!1,reason:"wrong"}:{ok:!1,reason:"unset"}:{ok:!1,reason:"nopin"}}function kx(n){let t=Ku(n)==="creative";return{creative:t,consume:!t,drops:!t,damage:!t,coins:!t,quizMobs:!t,portals:!t,trading:!t,breakTime:t?.08:null}}function vp(n){return n.blocks.filter(t=>t.n&&t.placeable&&!["stele","math_stele","bedrock","door_open"].includes(t.id)&&!t.portal&&!t.liquid&&!t.hidden).map(t=>t.id)}var Nx=["grass","stone_bricks","planks","glass","wool_red","paper_yellow","lantern","door","flower_rose"];var Ip={};li(Ip,{BREED_CAP:()=>Rp,LOVE_MS:()=>Fx,MAX_STAGE:()=>XA,STAGE_SECONDS:()=>WA,armorMax:()=>Ux,armorPoints:()=>rl,canTill:()=>Mp,eat:()=>Tp,equip:()=>qA,findMate:()=>Cp,harvest:()=>Sp,nearWater:()=>wp,reduceDamage:()=>Ep,stageAt:()=>bp,wearArmor:()=>Ap});var WA=60,XA=3;function bp(n,t,e){let i=Math.floor((t-n)/1e3/(e?30:60));return Math.max(0,Math.min(3,i))}var Mp=(n,t)=>(n==="grass"||n==="dirt")&&t;function Sp(n,t=Math.random){return n>=3?[{id:"wheat",n:1},{id:"seeds",n:1+Math.floor(t()*2)}]:[{id:"seeds",n:1}]}function wp(n,t,e,i,s,r=4){for(let o=-r;o<=r;o++)for(let a=-r;a<=r;a++)for(let h of[0,-1])if(t(n(e+a,i+h,s+o)))return!0;return!1}function rl(n,t){return(n||[]).reduce((e,i)=>{let s=i&&t.get(i);return e+(s&&s.armor?s.armor.points:0)},0)}var Ux=(n,t)=>{let e=n&&t.get(n);return e&&e.armor?e.armor.dur||100:0};function Ap(n,t,e,i=1){let s=[];return n.forEach((r,o)=>{if(!r)return;let a=(t[o]==null?Ux(r,e):t[o])-i;a<=0?(s.push(r),n[o]=null,t[o]=null):t[o]=a}),s}var Ep=(n,t)=>Math.max(0,Math.round(n*(1-Math.min(.8,t*.04))));function qA(n,t,e,i){let s=e&&i.get(e);if(e&&(!s||!s.armor||s.armor.slot!==t))return{ok:!1};let r=n[t]||null;return n[t]=e||null,{ok:!0,old:r}}function Tp(n,t,e){return n.hp>=e?!1:(n.hp=Math.min(e,n.hp+t),!0)}var Fx=3e4,Rp=12;function Cp(n,t,e){return n.find(i=>i!==t&&!i.gone&&i.type===t.type&&i.love&&e-i.love<Fx&&Math.hypot(i.p.x-t.p.x,i.p.z-t.p.z)<8)||null}var kp={};li(kp,{apply:()=>eh,duck:()=>cr,muted:()=>ol,rainLevel:()=>Dp,scene:()=>Lp,setVolume:()=>nh,sfx:()=>gn,state:()=>$A,toggleMute:()=>Pp,unlock:()=>th});var bn=null,Cr=null,Qu=null,Uo=null,Ti=()=>window.HIAudio||null,zx=()=>Ti()?Ti().get():{muted:!1,music:.35,sfx:.7};function th(){try{Ti()&&Ti().unlock()}catch{}if(!bn){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;bn=new n,Cr=bn.createGain(),Cr.connect(bn.destination),Qu=bn.createBuffer(1,bn.sampleRate,bn.sampleRate);let t=Qu.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}bn.state==="suspended"&&bn.resume(),eh()}function eh(){if(Cr){let n=zx();Cr.gain.setTargetAtTime(n.muted?0:n.sfx,bn.currentTime,.03)}}var ol=()=>zx().muted;function Pp(){return Ti()&&Ti().toggle(),eh(),ol()}function nh(n){Ti()&&Ti().set(n),eh()}function Lp(n){try{Ti()&&Ti().scene(n)}catch{}}function cr(n){let t=Ti();t&&(n&&cr.id==null?cr.id=t.duckStart():!n&&cr.id!=null&&(t.duckEnd(cr.id),cr.id=null))}function Bx(n,t,e,i,s){n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(i,t+e),n.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function Ui(n,t,e,i,s,r,o){let a=bn.createOscillator(),h=bn.createGain();a.type=n,a.frequency.setValueAtTime(t,e),o&&a.frequency.exponentialRampToValueAtTime(o,e+i+r),Bx(h,e,i,s,r),a.connect(h),h.connect(Cr),a.start(e),a.stop(e+i+r+.05)}function ur(n,t,e,i,s,r=1){let o=bn.createBufferSource(),a=bn.createBiquadFilter(),h=bn.createGain();o.buffer=Qu,a.type=n,a.frequency.value=t,a.Q.value=r,Bx(h,e,.004,i,s),o.connect(a),a.connect(h),h.connect(Cr),o.start(e,Math.random()*.5),o.stop(e+s+.05)}var Ox={wood:(n,t)=>{Ui("sine",190*t,n,.003,.16,.12,95*t),ur("bandpass",700*t,n,.08,.08,2)},stone:(n,t)=>{ur("highpass",1800*t,n,.1,.06),Ui("triangle",140*t,n,.002,.08,.08,90*t)},sand:(n,t)=>{ur("lowpass",520*t,n,.12,.18)},glass:(n,t)=>{Ui("sine",1900*t,n,.002,.08,.25,1500*t),ur("highpass",4200,n,.06,.12)},soft:(n,t)=>{ur("bandpass",850*t,n,.09,.1,.8)}};function gn(n,t="soft"){if(!bn||ol())return;let e=bn.currentTime+.005,i=Ox[t]||Ox.soft;switch(n){case"break":i(e,1),i(e+.05,.8);break;case"hit":i(e,1.15);break;case"place":i(e,1.3);break;case"step":{ur(t==="stone"?"highpass":"bandpass",t==="stone"?1500:650,e,t==="sand"?.05:.035,.06);break}case"pickup":Ui("sine",880,e,.002,.07,.08,1320);break;case"chest":Ui("triangle",160,e,.02,.07,.3,120),Ui("sine",330,e+.12,.005,.05,.15);break;case"door":Ui("sawtooth",120,e,.03,.04,.3,160),ur("lowpass",400,e+.25,.08,.1);break;case"eat":[0,.13,.26].forEach(s=>ur("bandpass",1200+Math.random()*600,e+s,.07,.07,1.5));break;case"trade":Ui("triangle",659,e,.005,.08,.15),Ui("triangle",988,e+.1,.005,.08,.25);break;case"coin":Ui("sine",1319,e,.002,.08,.08),Ui("sine",1976,e+.07,.002,.08,.22);break;case"hurt":Ui("triangle",300,e,.005,.1,.18,200);break;default:break}}function Dp(n){if(bn){if(!Uo&&n>.01){let t=bn.createBufferSource(),e=bn.createBiquadFilter(),i=bn.createBiquadFilter(),s=bn.createGain();t.buffer=Qu,t.loop=!0,e.type="lowpass",e.frequency.value=2600,i.type="highpass",i.frequency.value=400,s.gain.value=0,t.connect(i),i.connect(e),e.connect(s),s.connect(Cr),t.start(),Uo={s:t,g:s}}Uo&&Uo.g.gain.setTargetAtTime(.06*n,bn.currentTime,.4)}}var $A=()=>({ctx:bn?bn.state:"none",hi:Ti()?Ti().state():null,rain:Uo?+Uo.g.gain.value.toFixed(3):0});var Bp={};li(Bp,{HI_SCENE:()=>Up,createWeather:()=>Fp,precipFor:()=>zp,sceneFor:()=>Np,soundOf:()=>hr,stepWeather:()=>Op});function hr(n){if(!n)return"soft";let t=n.pattern||"";return t==="glass"||t==="stained"||t==="ice"?"glass":t==="sand"||t==="snow"||n.id==="sand"||n.id==="farmland"?"sand":n.tool==="axe"||t==="planks"||t==="log"||t==="door"?"wood":n.tool==="pickaxe"?"stone":"soft"}function Np({day:n,underground:t}){return t?"cave":n<.25?"night":"calm"}var Up={calm:"hub",night:"night",cave:"cave"};function Fp(n=Math.random){return{kind:"clear",left:180+n()*300,level:0}}function Op(n,t,e=Math.random){n.left-=t,n.left<=0&&(n.kind==="clear"?(n.kind="rain",n.left=60+e()*90):(n.kind="clear",n.left=180+e()*300));let i=n.kind==="rain"?1:0;return n.level+=Math.sign(i-n.level)*Math.min(Math.abs(i-n.level),t/6),n}function zp(n,t){return!t||t.level<=.01||n==="desert"?null:n==="snow"||n==="snowfield"?"snow":"rain"}var YA=[1,2,4,6,8];function Fo(n,t){if(t&&(t.type==="rod"||t.type==="bow")&&(t=null),!n||n.hardness<0)return{time:1/0,harvest:!1,usesTool:!1};let e=.25+n.hardness*.55,i=n.tier|0,r=!!(t&&n.tool&&t.type===n.tool)?t.tier:0;return i>0&&r<i?{time:e*3,harvest:!1,usesTool:!!t&&t.type!=="sword"}:{time:Math.max(.1,e/YA[r]),harvest:!0,usesTool:!!t&&t.type!=="sword"}}function fr(n,t,e,i=1){let s=n.slots[t];if(!s)return{broke:!1};let r=e.toolOf(s.id);if(!r)return{broke:!1};let o=r.durability;return s.dur=(s.dur==null?o:s.dur)-i,s.dur<=0?(n.slots[t]=null,{broke:!0,id:s.id}):{broke:!1,left:s.dur,max:o}}function Vx(n,t){if(!n)return null;let e=t.toolOf(n.id),i=!e&&t.get(n.id),s=e?e.durability:i&&i.armor?i.armor.dur||100:0;if(!s)return null;let r=n.dur==null?s:n.dur;return{left:r,max:s,frac:r/s}}var qp={};li(qp,{collect:()=>Wp,createFurnace:()=>Vp,dismantle:()=>Xp,start:()=>Hp,tick:()=>Gp});function Vp(){return{fuel:0,jobs:[],done:{}}}function Hp(n,t,e,i=4){if(di(t,e.in)<1)return{ok:!1,reason:"materials"};let s=n.jobs.length;if(n.fuel-s<1){if(di(t,"coal")<1)return{ok:!1,reason:"fuel"};Ds(t,"coal",1),n.fuel+=i}return Ds(t,e.in,1),n.jobs.push({in:e.in,out:e.out,left:e.time}),{ok:!0}}function Gp(n,t){for(;t>0&&n.jobs.length;){let e=n.jobs[0],i=Math.min(t,e.left);e.left-=i,t-=i,e.left<=1e-9&&(n.jobs.shift(),n.fuel-=1,n.done[e.out]=(n.done[e.out]||0)+1)}return n}function Wp(n,t,e=()=>64){let i=0;for(let s of Object.keys(n.done)){let r=wn(t,s,n.done[s],e);i+=n.done[s]-r,r?n.done[s]=r:delete n.done[s]}return i}function Xp(n){let t=Object.assign({},n.done);for(let e of n.jobs)t[e.in]=(t[e.in]||0)+1;return t}var Qp={};li(Qp,{MAX_HP:()=>al,REGEN_EVERY:()=>ZA,SAFE_FALL:()=>jA,createHealth:()=>$p,damage:()=>jp,fallDamage:()=>Yp,hearts:()=>Kp,regen:()=>Zp,respawnPoint:()=>Jp});var al=20,jA=4,ZA=4;function $p(n=20){return{hp:Math.max(0,Math.min(20,n)),regenT:0}}function Yp(n,{water:t=!1,flying:e=!1}={}){return t||e||n<=4?0:Math.floor((n-4)/2)+1}function jp(n,t){return t>0&&(n.hp=Math.max(0,n.hp-t),n.regenT=0),n.hp<=0}function Zp(n,t){return n.hp<=0||n.hp>=20?(n.regenT=0,!1):(n.regenT+=t,n.regenT>=4?(n.regenT-=4,n.hp=Math.min(20,n.hp+1),!0):!1)}function Jp(n,t,e){return n&&e?{x:n.x+.5,y:n.y+1,z:n.z+.5}:{x:t.x,y:t.y,z:t.z}}function Kp(n){let t=[];for(let e=0;e<20/2;e++){let i=n-e*2;t.push(i>=2?"full":i===1?"half":"empty")}return t}var ih={animal:8,quiz:4};function Hx(){return{list:[],nextId:1}}var ll=(n,t)=>n.list.reduce((e,i)=>e+(i.kind===t&&!i.gone?1:0),0);function Gx(n,t,e){let i={id:n.nextId++,type:t.id,kind:t.kind,def:t,p:{x:e.x,y:e.y,z:e.z},v:{x:0,y:0,z:0},yaw:0,hp:t.hp||2,t:0,turn:0,gone:!1,busy:!1,onGround:!1};return n.list.push(i),i}function Wx(n,t){return n<.2&&!t}function Xx(n,t,e){return n.tame?!1:n.kind==="quiz"?t>.45||e>48:e>72}function qx(n,t,e,i){let s=n.def,r=t.x-n.p.x,o=t.z-n.p.z,a=Math.hypot(r,o);if(n.t+=e,n.held>0){n.held-=e,n.v.x=0,n.v.z=0,n.yaw=Math.atan2(-r,-o);return}if(n.busy){n.v.x=0,n.v.z=0,n.kind==="villager"&&(n.yaw=Math.atan2(-r,-o));return}if(n.home){let h=n.home.x-n.p.x,c=n.home.z-n.p.z,p=Math.hypot(h,c);if(p>10){n.yaw=Math.atan2(-h,-c),n.v.x=h/p*s.speed,n.v.z=c/p*s.speed,n.t=0,n.turn=1;return}}if(n.kind==="quiz"&&a<16){n.yaw=Math.atan2(-r,-o);let h=a>1.6?s.speed:0;n.v.x=r/(a||1)*h,n.v.z=o/(a||1)*h;return}n.t>=n.turn&&(n.t=0,n.turn=2+i()*4,i()<.35?(n.v.x=0,n.v.z=0):(n.yaw=i()*Math.PI*2,n.v.x=-Math.sin(n.yaw)*s.speed,n.v.z=-Math.cos(n.yaw)*s.speed))}function $x(n,t,e){if(n.kind!=="animal"||n.gone)return null;if(n.hp-=t?n.hp:1,n.hp>0)return{drops:null};n.gone=!0;let i=n.def.drops||{},s=(i.min||1)+Math.floor(e()*((i.max||1)-(i.min||1)+1));return{drops:i.id?{id:i.id,n:s}:null,meat:n.def.meat?{id:n.def.meat,n:1}:null}}var Yx=(n,t)=>n?(t?2:1)+1:0;function Ir(n,t,e,i,s){let r=[e.x-i/2,e.y,e.z-i/2],o=[e.x+i/2,e.y+s,e.z+i/2],a=[n.x,n.y,n.z],h=[t.x,t.y,t.z],c=0,p=1/0;for(let f=0;f<3;f++){if(Math.abs(h[f])<1e-9){if(a[f]<r[f]||a[f]>o[f])return null;continue}let d=(r[f]-a[f])/h[f],m=(o[f]-a[f])/h[f];if(d>m&&([d,m]=[m,d]),c=Math.max(c,d),p=Math.min(p,m),c>p)return null}return c}function jx(n){return Object.keys(n||{}).filter(t=>n[t]&&!n[t].d).sort((t,e)=>(n[e].u||0)-(n[t].u||0))}var Zx=n=>`../hero-island/?map=${encodeURIComponent(n)}&from=world`;function Jx(n,t){let e=new Set(t||[]);return(Array.isArray(n)?n:[]).filter(i=>i&&i.id&&!e.has(i.id))}function Kx(n,t,e,i,s=()=>64){let r=(t||[]).find(c=>c.map===n.map);if(!r)return{ok:!1,coins:0,items:{},leftovers:{}};let o=r.reward.coins|0,a=Object.assign({},r.reward.items),h={};si(i,o);for(let c in a){let p=wn(e,c,a[c],s);p&&(h[c]=p)}return{ok:!0,coins:o,items:a,leftovers:h,name_zh:r.name_zh}}function Qx(n,t,e){let i=new Set;for(let r of Array.isArray(n)?n:[])r&&r.map&&i.add(r.map);let s=t&&t.defeated;if(s)for(let r of e||[])r.boss&&s[r.boss]&&i.add(r.map);return i}function tm(n,t,e){let i=(t||[]).findIndex(r=>r.map===n);if(i<0)return{ok:!1,need:null};if(i===0)return{ok:!0};let s=t[i-1];return e.has(s.map)?{ok:!0}:{ok:!1,need:s}}function t_(n,t){let e=(n||[]).findIndex(i=>!t.has(i.map));return e<=0?null:tm(n[e].map,n,t).ok?n[e]:null}var sm={};li(sm,{BOOST:()=>r_,CHARGE_T:()=>s_,COOLDOWN:()=>em,FULL:()=>sh,GRAV:()=>n_,LIFE:()=>i_,SPEED:()=>e_,chargeOf:()=>rh,shoot:()=>nm,step:()=>im});var e_=26,n_=9,i_=2.5,em=.45,s_=1,r_=14,sh=.95,rh=n=>Math.max(0,Math.min(1,(n-.12)/(s_-.12)));function nm(n,t,e=0){let i=Math.hypot(t.x,t.y,t.z)||1,s=Math.max(0,Math.min(1,e||0)),r=e_+r_*s;return{p:{x:n.x,y:n.y,z:n.z},v:{x:t.x/i*r,y:t.y/i*r+1,z:t.z/i*r},age:0,power:s>=sh?2:1}}function im(n,t,e,i){n.age+=t,n.v.y-=n_*t;let s=n.v.x*t,r=n.v.y*t,o=n.v.z*t,a=Math.hypot(s,r,o)||1e-6,h={x:s/a,y:r/a,z:o/a},c=null,p=a;for(let f of i){let d=Ir(n.p,h,f.p,f.w,f.h);d!=null&&d<=p&&(p=d,c=f)}if(c)return{hit:"mob",target:c.ref};for(let f=1;f<=4;f++){let d=n.p.x+s*f/4,m=n.p.y+r*f/4,_=n.p.z+o*f/4;if(e(Math.floor(d),Math.floor(m),Math.floor(_)))return n.p={x:n.p.x+s*(f-1)/4,y:n.p.y+r*(f-1)/4,z:n.p.z+o*(f-1)/4},{hit:"block"}}return n.p.x+=s,n.p.y+=r,n.p.z+=o,n.age>i_?{hit:"gone"}:null}var hm={};li(hm,{FOLLOW:()=>o_,GUARD:()=>a_,MAX:()=>Pr,TELEPORT:()=>rm,feed:()=>om,foodsOf:()=>oh,guardTarget:()=>lm,isPet:()=>Lr,petName:()=>Oo,serialize:()=>cm,steer:()=>am,valid:()=>um});var Oo=n=>Array.from(String(n??"").replace(/[\u0000-\u001f<>]/g,"").trim()).slice(0,12).join("");var Pr=4,o_=2.5,rm=20,a_=10,Lr=n=>!!(n&&n.def&&n.def.pet),oh=n=>[].concat(n.food||[]);function om(n,t,e){if(!Lr(n)||n.tame||!oh(n.def).includes(t))return{ok:!1};let i=n.def.tameNeed||2;return n.fed=(n.fed||0)+1,n.fed<i?{ok:!0,tamed:!1,fed:n.fed,need:i}:e>=Pr?(n.fed=i-1,{ok:!0,tamed:!1,full:!0,fed:n.fed,need:i}):(n.tame=!0,n.sit=!1,{ok:!0,tamed:!0,fed:n.fed,need:i})}function am(n,t,e,i){if(n.t+=e,n.sit){n.v.x=0,n.v.z=0;return}let s=i||t,r=s.x-n.p.x,o=s.z-n.p.z,a=Math.hypot(r,o);if(a>(i?1.1:o_)){let c=n.def.speed*(a>6?3:1.6);n.yaw=Math.atan2(-r,-o),n.v.x=r/a*c,n.v.z=o/a*c}else n.v.x=0,n.v.z=0,n.yaw=Math.atan2(-(t.x-n.p.x),-(t.z-n.p.z))}function lm(n,t){let e=null,i=a_;for(let s of t){if(s.kind!=="quiz"||s.gone)continue;let r=Math.hypot(s.p.x-n.p.x,s.p.z-n.p.z);r<i&&(i=r,e=s)}return e}var cm=n=>n.filter(t=>Lr(t)&&t.tame&&!t.gone).slice(0,Pr).map(t=>Object.assign({type:t.type,x:t.p.x,y:t.p.y,z:t.p.z,sit:!!t.sit},t.name?{name:t.name}:null)),um=n=>(Array.isArray(n)?n:[]).filter(t=>t&&typeof t.type=="string"&&[t.x,t.y,t.z].every(Number.isFinite)).slice(0,Pr).map(t=>{let e=Oo(t.name),i={type:t.type,x:t.x,y:t.y,z:t.z,sit:!!t.sit};return e&&(i.name=e),i});var is=["easy","mid","hard"],ah={easy:"\u7B2C 1 \u7D1A\u30FB\u7C21\u55AE",mid:"\u7B2C 2 \u7D1A\u30FB\u4E2D\u7B49",hard:"\u7B2C 3 \u7D1A\u30FB\u6311\u6230"},lh=3,zo=n=>is.includes(n&&n.lv)?n.lv:"mid";function cl(n,t){let e=new Set([is[0]]);for(let i=1;i<is.length;i++){let s=n.filter(o=>zo(o)===is[i-1]&&t(o)).length,r=n.some(o=>zo(o)===is[i]&&t(o));(e.has(is[i-1])&&s>=lh||r)&&e.add(is[i])}return e}function l_(n,t,e){let i=is.indexOf(e);return i<=0||cl(n,t).has(e)?0:Math.max(1,lh-n.filter(s=>zo(s)===is[i-1]&&t(s)).length)}function fm(n,t,e,i){return e["book:"+t.id]===i?0:(n.books||[]).filter(r=>e["book:"+r.id]===i).length<(n.dailyCap??1/0)?n.coins|0:0}var _m={};li(_m,{COLORS:()=>eE,check:()=>ym,checkRule:()=>u_,describe:()=>gm,doneToday:()=>hh,inArea:()=>ch,levelOpen:()=>uh,matches:()=>Bo,offersFor:()=>xm});var c_=n=>t=>{let e=n.get(t);return!e||!e.n?0:e.interact==="door"?2:e.solid&&e.shape!=="pole"?1:0};function dm(n,t=1/0,e=-1/0){let{nx:i,ny:s,nz:r,seal:o,own:a}=n,h=i*s*r,c=new Int32Array(h),p=new Int32Array(h),f=[1,-1,i,-i,i*r,-i*r],d=[],m=y=>Math.floor(y/(i*r)),_=y=>o[y]||m(y)>=t||m(y)<=e,g=(y,S,N)=>{let R=0,L=0,k=D=>{!c[D]&&!_(D)&&(c[D]=S,p[L++]=D)};for(y.forEach(k);R<L;){let D=p[R++],A=D%i,C=Math.floor(D/i)%r,U=m(D);N&&N.cells.push(D);for(let F=0;F<6;F++){if(F===0&&A===i-1||F===1&&!A||F===2&&C===r-1||F===3&&!C||F===4&&U===s-1||F===5&&!U)continue;let Z=D+f[F];N&&o[Z]&&N.edge.add(Z),k(Z)}}},v=[];for(let y=0;y<h;y++){let S=y%i,N=Math.floor(y/i)%r,R=m(y);(!S||!N||!R||S===i-1||N===r-1||R===s-1)&&v.push(y)}g(v,1);for(let y=0;y<h;y++)if(!c[y]&&!_(y)){let S={cells:[],edge:new Set};g([y],2,S);let N=new Set(S.cells);S.set=N,S.floor=new Set(S.cells.map(R=>R%(i*r))).size,S.tall=S.cells.some(R=>N.has(R+i*r)),S.own=[...S.edge].filter(R=>a[R]).length,S.doors=[...S.edge].filter(R=>o[R]===2),d.push(S)}return d}function pm(n,t){let{st:e,area:i}=t,s=i.r+1,r=s*2+1,o=r,a=i.down+i.up+3,h=e.x-s,c=e.y-i.down-1,p=e.z-s,f={nx:r,ny:a,nz:o,seal:new Uint8Array(r*a*o),own:new Uint8Array(r*a*o)},d=(S,N,R)=>(S-=h,N-=c,R-=p,S<0||N<0||R<0||S>=r||N>=a||R>=o?-1:(N*o+R)*r+S);for(let S=0,N=0;S<a;S++)for(let R=0;R<o;R++)for(let L=0;L<r;L++,N++){let k=t.get(h+L,c+S,p+R);k&&(f.seal[N]=t.seal(k))}for(let S of n){let N=d(S.x,S.y,S.z);N>=0&&(f.own[N]=1)}let m=S=>({x:S%r,z:Math.floor(S/r)%o,y:Math.floor(S/(r*o))}),_=(S,N=10)=>S.floor>=4&&S.tall&&S.own>=N,g=dm(f).filter(S=>S.own),v=g.filter(S=>_(S)),y=v.filter(S=>S.doors.length);return{rooms:v,good:y,inside:S=>{let N=d(S.x,S.y,S.z);return N>=0&&v.some(R=>R.set.has(N)||R.edge.has(N))},beside(S,N){let R=d(S.x,S.y,S.z);if(R<0)return!1;let L=m(R);return y.some(k=>{let D=k.cells.map(m),A={x:Math.min(...D.map(U=>U.x)),z:Math.min(...D.map(U=>U.z))},C={x:Math.max(...D.map(U=>U.x)),z:Math.max(...D.map(U=>U.z))};return k.doors.some(U=>{let F=m(U),Z=F.x>C.x||F.x<A.x?"x":"z",Q=Z==="x"?"z":"x",j=F[Z]*2>A[Z]+C[Z]?1:-1;return L[Q]<A[Q]-2||L[Q]>C[Q]+2?!1:j*N>0?L[Z]>C[Z]+1:L[Z]<A[Z]-1})})},hint(){let S=L=>y.some(k=>L.cells.some(D=>k.set.has(D)));if(v.some(L=>!L.doors.length))return{k:"door"};let N=r*o,R=L=>Math.floor(L/N);for(let L=a-1;L>2;L--){let k=dm(f,L).find(C=>_(C,6)&&!S(C));if(!k)continue;let D=k.cells.filter(C=>R(C)===L-1&&!f.seal[C+N]);if(!D.length)continue;let A=C=>{for(let U=C+N;U<f.seal.length;U+=N)if(f.seal[U])return!0;return!1};return D.every(A)?{k:"gap"}:{k:"roof",n:D.length}}for(let L=0;L<a-3;L++)if(dm(f,1/0,L).some(k=>_(k,6)&&!S(k)&&k.cells.some(D=>R(D)===L+1&&!f.seal[D-N]&&!(L&&f.seal[D-2*N]))))return{k:"floor"};return g.some(L=>!S(L)&&_(L,4))?{k:"own"}:g.some(L=>!S(L)&&L.own>=6)?{k:"small"}:{k:y.length?"more":n.some(L=>t.seal(L.id)===2)?"wall":"wall0"}}}}var tE={door:["It needs a door.","\u9084\u6C92\u6709\u9580"],own:["Use more of your own blocks for the walls and the roof.","\u7246\u548C\u5C4B\u9802\u8981\u7528\u81EA\u5DF1\u653E\u7684\u65B9\u584A\u84CB"],roof:["There is a hole in the roof.","\u5C4B\u9802\u9084\u6709\u6D1E"],gap:["There is a gap between the walls and the roof.","\u7246\u548C\u5C4B\u9802\u4E2D\u9593\u6709\u7E2B"],floor:["There is a hole in the floor.","\u5730\u677F\u6709\u6D1E"],small:["The room is too small. Make it 2 x 2 or bigger, and 2 blocks high inside.","\u623F\u9593\u592A\u5C0F\u4E86\uFF0C\u88E1\u9762\u81F3\u5C11\u8981 2\xD72 \u683C\u30012 \u683C\u9AD8"],wall:["There is a hole in the wall.","\u7246\u58C1\u9084\u6709\u6D1E\uFF0C\u8981\u6574\u5708\u570D\u8D77\u4F86"],wall0:["Build walls all around, and put in a door.","\u7246\u58C1\u8981\u6574\u5708\u570D\u8D77\u4F86\uFF0C\u9084\u8981\u88DD\u4E00\u6247\u9580"],close:["Close the room first.","\u5148\u628A\u623F\u9593\u570D\u597D\uFF0C\u624D\u7B97\u5F97\u5230"],more:["You need one more room.","\u9084\u8981\u518D\u84CB\u4E00\u9593\u623F\u9593"]},mm=n=>{let[t,e]=tE[n.k];return n.k==="roof"&&n.n>1?{en:`There are ${n.n} holes in the roof.`,zh:`\u5C4B\u9802\u9084\u6709 ${n.n} \u683C\u7684\u6D1E`}:{en:t,zh:e}};var eE=["red","orange","yellow","green","cyan","blue","purple","pink","white"],nE={rose:"red",marigold:"orange",dandelion:"yellow",hydrangea:"cyan",cornflower:"blue",lavender:"purple",peony:"pink"},ul=(n,...t)=>t.some(e=>n===e||n.startsWith(e+"_"));function gm(n){let t=new Set,e=null,i=n.match(/_(red|orange|yellow|green|cyan|blue|purple|pink)$/);i&&(e=i[1]),n.startsWith("flower_")&&(t.add("flower"),e=nE[n.slice(7)]||null),(n==="wool"||n==="snow_block"||n==="checker_white")&&(e="white"),ul(n,"bricks","slab_bricks","stairs_bricks")&&(e="red"),ul(n,"glass")&&t.add("window"),(n==="door"||n==="door_open")&&t.add("door"),ul(n,"wool")&&t.add("wool"),ul(n,"carpet")&&t.add("carpet"),/^(planks|spruce_planks|log|spruce_log|(slab|stairs)_(spruce_)?planks.*|crate|barrel)$/.test(n)&&t.add("wood"),/^(stone|cobblestone|mossy_cobblestone|smooth_stone|polished_stone|chiseled_stone|.*stone_bricks|(slab|stairs)_(cobblestone|stone_bricks).*)$/.test(n)&&t.add("stone"),(["torch","lamp","lantern","paper_lantern","sea_lantern"].includes(n)||ul(n,"paper_lantern"))&&t.add("light");for(let s of["bed","chest","bookshelf","crafting_table","furnace","ladder","scaffold","hay_bale"])n===s&&t.add(s);return{kinds:t,color:e}}function Bo(n,t){if(!t)return!0;let e=gm(n),i=[].concat(t.kind||[]);return!(i.length&&!i.some(s=>e.kinds.has(s))||t.color&&!(t.color==="*"?e.color&&e.color!=="white":e.color===t.color)||t.ids&&!t.ids.includes(n)||t.not&&t.not.some(s=>e.kinds.has(s)))}function u_(n,t,e){let i=n.filter(c=>Bo(c.id,t.a||t.m)),s=t.b?n.filter(c=>Bo(c.id,t.b)):null,r=new Map(n.map(c=>[c.x+","+c.y+","+c.z,c])),o=(c,p,f)=>r.get(c+","+p+","+f),a=0,h=t.min??1;if(t.t==="count")a=i.length;else if(t.t==="line"){let c=new Set(i.map(p=>p.x+","+p.y+","+p.z));for(let p of i)for(let[f,d]of[[1,0],[0,1]]){if(c.has(p.x-f+","+p.y+","+(p.z-d)))continue;let m=0;for(;c.has(p.x+f*m+","+p.y+","+(p.z+d*m));)m++;a=Math.max(a,m)}}else if(t.t==="tall"){let c=new Set(i.map(f=>f.x+","+f.y+","+f.z)),p=new Set;for(let f of i){let d=0;for(;c.has(f.x+","+(f.y+d)+","+f.z);)d++;d>=t.h&&p.add(f.x+","+f.z)}a=p.size}else if(t.t==="near"){let c=t.d??1;a=i.filter(p=>s.some(f=>f!==p&&Math.abs(p.x-f.x)<=c&&Math.abs(p.z-f.z)<=c&&Math.abs(p.y-f.y)<=1)).length}else if(t.t==="on")a=i.filter(c=>{let p=o(c.x,c.y-1,c.z);return p&&Bo(p.id,t.b)}).length;else if(t.t==="top")a=i.filter(c=>{let p=0;for(let f=o(c.x,c.y-1,c.z);f&&Bo(f.id,t.b);f=o(c.x,c.y-1-p,c.z))p++;return p>=t.h}).length;else if(t.t==="height")a=n.length?Math.max(...n.map(c=>c.y))-Math.min(...n.map(c=>c.y))+1:0;else if(t.t==="colors"){let c={};for(let p of i){let f=gm(p.id).color;f&&(c[f]=(c[f]||0)+1)}a=Object.values(c).filter(p=>p>=(t.each||1)).length}else if(t.t==="steps"){let c=new Set(i.map(p=>p.x+","+p.y+","+p.z));for(let p of i)for(let[f,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let m=0;for(;c.has(p.x+f*m+","+(p.y+m)+","+(p.z+d*m));)m++;a=Math.max(a,m)}}else if(t.t==="between"){let c=t.d??2,p=t.c?n.filter(d=>Bo(d.id,t.c)):s,f=(d,m)=>m.filter(_=>_!==d&&Math.abs(_.y-d.y)<=1&&Math.max(Math.abs(_.x-d.x),Math.abs(_.z-d.z))<=c&&(_.x!==d.x||_.z!==d.z)).map(_=>[_.x-d.x,_.z-d.z]);a=i.filter(d=>{let m=f(d,s),_=f(d,p);return m.some(g=>_.some(v=>g[0]*v[0]+g[1]*v[1]<=-.9*Math.hypot(...g)*Math.hypot(...v)))}).length}else if(t.t==="taller"){let c=m=>{let _=new Set(m.map(v=>v.x+","+v.y+","+v.z)),g=new Map;for(let v of m){let y=0;for(;_.has(v.x+","+(v.y+y)+","+v.z);)y++;let S=v.x+","+v.z;g.set(S,Math.max(g.get(S)||0,y))}return g},p=c(s),f=[...c(i)].filter(([m])=>!p.has(m)).map(m=>m[1]);a=Math.max(0,...f);let d=Math.max(0,...p.values())+1;return{ok:a>=d,have:a,need:d}}else if(t.t==="more"){a=i.length;let c=s.length+1;return{ok:a>=c,have:a,need:c}}else if(t.t==="room"){let c=e.rooms||(e.rooms=pm(n,e));return a=c.good.length,a>=h?{ok:!0,have:a,need:h}:{ok:!1,have:a,need:h,hint:mm(c.hint())}}else if(t.t==="inside"||t.t==="front"||t.t==="behind"){let c=e.rooms||(e.rooms=pm(n,e));if(a=i.filter(p=>t.t==="inside"?c.inside(p):c.beside(p,t.t==="front"?1:-1)).length,a<h&&i.length>=h&&!(t.t==="inside"?c.rooms:c.good).length)return{ok:!1,have:a,need:h,hint:mm({k:"close"})}}return{ok:a>=h,have:a,need:h}}var ym=(n,t,e)=>{let i=e&&Object.assign({},e,{rooms:null}),s=t.rules.map(r=>Object.assign({en:r.en},u_(n,r,i)));return{ok:s.every(r=>r.ok),res:s}},ch=(n,t,e,i,s)=>Math.abs(e-n.x)<=t.r&&Math.abs(s-n.z)<=t.r&&i>=n.y-t.down&&i<=n.y+t.up,uh=(n,t,e)=>t<=1||e>=(n.unlock||{})["lv"+t];function xm(n,t,e,i,s,r,o=()=>!1){let a=Hu(n.builds.filter(v=>uh(n,v.lv,s)),o),h=a.filter(v=>!o(v)).length,c=a.slice(0,Math.max(h,Math.min(2,a.length)));if(!c.length)return[];let[p,f]=String(t).split(",").map(Number),d=Number(String(i).replace(/\D/g,""))%9973,m=v=>r(5151,(p|0)+d,e*13+v,f|0),_=Math.floor(m(1)*c.length),g=(_+1+Math.floor(m(2)*(c.length-1)))%c.length;return c.length>1?[c[_],c[g]]:[c[_]]}var hh=(n,t)=>n.buildDay&&n.buildDay.d===t?n.buildDay.n|0:0;var iE=[[1,0],[-1,0],[0,1],[0,-1]],sE=4e3;function h_(n,t,e,i,s,r){let o=[[t,e,i]],a=0,h=new Set([t+","+e+","+i]);for(let c=0;c<=6&&o.length;c++){let p=[];for(let f=0;f<o.length;f++){let[d,m,_]=o[f];if(r(d,m,_)||++a>sE)return!0;let g=d+","+(m+s)+","+_;!h.has(g)&&n(d,m+s,_)&&(h.add(g),o.push([d,m+s,_]));for(let[v,y]of iE)p.push([d+v,m,_+y])}o=p.filter(([f,d,m])=>{let _=f+","+d+","+m;return h.has(_)||!n(f,d,m)?!1:(h.add(_),!0)})}return!1}var fh=(n,t,e,i,s)=>h_(n,e,i,s,-1,(r,o,a)=>t(r,o-1,a));function f_(n,t,e){let i=new Map(e.map(c=>[c[0]+","+c[1]+","+c[2],c])),s=(c,p,f)=>i.get(c+","+p+","+f),r=(c,p,f)=>{let d=s(c,p,f);return d?d[3]:n(c,p,f)},o=(c,p,f)=>{let d=s(c,p,f);return d?d[4]:t(c,p,f)},a=[],h=new Set;for(let[c,p,f,d]of e){let m=(g,v,y)=>{let S=g+","+v+","+y;h.has(S)||!n(g,v,y)||(h.add(S),!fh(n,t,g,v,y)&&(d&&g===c&&y===f&&v>p||fh(r,o,g,v,y))&&a.push([g,v,y]))},_=d?p:p+1;r(c,_,f)&&h_(r,c,_,f,1,m)}return a}var oE={ice:{sp:11,acc:1.4},snow:{sp:9,acc:3},other:{sp:2,acc:8},water:{sp:1.5,acc:4}},aE=["snow","snow_block"],lE=n=>n==="ice"?"ice":aE.includes(n)?"snow":"other",d_=(n,t,e)=>e?"water":t?lE(t):n==="water"?"other":n||"other";function p_(n,t,e,i,s){let r=oE[i],o=1-Math.exp(-r.acc*s);return n.x+=(t*r.sp-n.x)*o,n.z+=(e*r.sp-n.z)*o,n}var Cm={};li(Cm,{AILab:()=>ss.default,CALL_DIST:()=>Em,DEF_NAME:()=>mh,MAX_DIST:()=>ph,NAME_MAX:()=>hl,SAFE_R:()=>vm,SAY_S:()=>Am,STEP_S:()=>bm,bagSave:()=>xh,bestTool:()=>x_,comeSpot:()=>Tm,facing:()=>_h,flagOf:()=>y_,grow:()=>wm,load:()=>Sm,makeWorld:()=>Rm,outOf:()=>yh,toolbox:()=>Mm,unlocks:()=>gh});var ss=Iv(g_(),1);var vm=4,ph=24,bm=.5,hl=6,mh="\u5C0F\u65B9";function gh(n){let t=null;try{t=typeof n=="string"?JSON.parse(n):n}catch{t=null}let e=ss.default.unlocks(t);return{ok:ss.default.robotUnlocked(t),blocks:e.blocks,caps:e.caps}}var Mm=n=>["bot_start"].concat(n.blocks);function Sm(n,t,e=9){n=n&&typeof n=="object"?n:{};let i=Ar(e);return(Array.isArray(n.bag)?n.bag:[]).forEach(s=>{if(s&&typeof s.id=="string"&&t.get(s.id)&&s.count>0){let r=i.slots.indexOf(null);r>=0&&(i.slots[r]={id:s.id,count:Math.min(s.count|0,t.maxStack(s.id))},Number.isFinite(s.dur)&&(i.slots[r].dur=s.dur))}}),{given:!!n.given,out:yh(n.out),bag:i,name:typeof n.name=="string"?n.name.slice(0,hl):"",flag:y_(n.flag)}}var y_=n=>Array.isArray(n)&&n.length===3&&n.every(Number.isInteger)?n.slice():null,yh=n=>n&&[n.x,n.y,n.z].every(Number.isInteger)?{x:n.x,y:n.y,z:n.z,d:n.d&3}:null,xh=n=>n.slots.filter(Boolean).map(t=>Number.isFinite(t.dur)?{id:t.id,count:t.count,dur:t.dur}:{id:t.id,count:t.count});function wm(n,t){for(;n.slots.length<t;)n.slots.push(null);return n}function _h(n){let t=-Math.sin(n),e=-Math.cos(n);return Math.abs(t)>Math.abs(e)?t>0?1:3:e>0?2:0}var Am=2.5,Em=8;function Tm(n,t,e){let i=Math.floor(t.x),s=Math.floor(t.y+.01),r=Math.floor(t.z),[o,a]=[[0,-1],[1,0],[0,1],[-1,0]][e&3],h=[[i+o,r+a],[i+2*o,r+2*a]];for(let c=1;c<=2;c++)for(let p=-c;p<=c;p++)for(let f=-c;f<=c;f++)Math.max(Math.abs(p),Math.abs(f))===c&&h.push([i+p,r+f]);for(let[c,p]of h)for(let f of[s,s+1,s-1,s-2]){let d=n.get(c,f,p);if(n.inBounds(c,f,p)===!0&&!n.solid(d)&&!n.liquid(d)&&n.solid(n.get(c,f-1,p)))return{x:c,y:f,z:p}}return null}function x_(n,t,e){let i=-1,s=-1;return n.slots.forEach((r,o)=>{let a=r&&t.toolOf(r.id);a&&e&&a.type===e.tool&&a.tier>s&&(s=a.tier,i=o)}),i}function Rm(n){let t=n.reg,e=m=>t.maxStack(m),i=n.WH||128,s=()=>n.caps||{},r=(m,_)=>{let g=n.spawn;return!!g&&Math.abs(m-Math.floor(g.x))<=vm&&Math.abs(_-Math.floor(g.z))<=vm},o=()=>n.player&&n.player(),a=(n.pw||.6)/2,h=(m,_,g)=>m+1>g.x-a&&m<g.x+a&&_+1>g.z-a&&_<g.z+a,c=(m,_,g)=>{let v=o();return!!v&&h(m,g,v)&&_+1>v.y&&_<v.y+(n.ph||1.8)},p=(m,_,g)=>{let v=o();return!!v&&h(m,g,v)&&_===Math.floor(v.y-.01)},f=null;return{get(m,_,g){let v=t.get(n.get(m,_,g));return v&&v.n?v.id:null},set(m,_,g,v){n.set(m,_,g,v?t.num(v):0),f&&f.x===m&&f.y===_&&f.z===g&&(f.slot>=0&&fr(n.bag,f.slot,t),f=null)},solid(m){let _=m&&t.get(m);return!!(_&&_.solid)},liquid(m){let _=m&&t.get(m);return!!(_&&_.liquid)},inBounds(m,_,g){if(_<1||_>=i-1)return!1;let v=o();return!n.ready(m,g)||v&&Math.hypot(m+.5-v.x,g+.5-v.z)>ph?"far":!0},canDig(m,_,g,v){let y=t.get(v);if(f=null,r(m,g)||_<=1||c(m,_,g)||p(m,_,g)||y&&(y.interact||y.portal))return"safe";if(!y||y.hardness<0||y.id==="bedrock")return"hard";if(n.creative)return!0;let S=s().mine===!1?-1:x_(n.bag,t,y),N=S>=0?t.toolOf(n.bag.slots[S].id):null;return Fo(y,N).harvest?(f={x:m,y:_,z:g,slot:N?S:-1},!0):"tool"},canPlace(m,_,g){return r(m,g)||c(m,_,g)?"safe":!0},has(m){let _=t.get(m);return!_||!_.placeable?0:n.creative?64:di(n.bag,m)},take(m){return n.creative?!0:Ds(n.bag,m,1)},give(m){return wn(n.bag,m,1,e)===0},room(m){return Er(n.bag,m,1,e)},dropOf(m){return n.creative?null:t.dropOf(t.num(m))},moved(m){s().pick!==!1&&n.pickup&&n.pickup(m)},name(m){return t.name(m)},get flag(){return n.flag||null}}}var __={},Dr=n=>__[n]||(__[n]=(()=>{let t=new Bn({color:n});return t.userData.base=new De(n),t})()),Im=n=>[0,-Math.PI/2,Math.PI,Math.PI/2][n&3];function v_(n={}){let t=new vn,e=new vn;t.add(e);let i=(a,h,c,p,f,d,m,_=e)=>{let g=new qe(new on(a,h,c),Dr(p));return g.position.set(f,d,m),_.add(g),g};for(let a of[-1,1]){i(.2,.16,.62,"#3A4440",a*.24,.08,0);for(let h=-1;h<=1;h++)i(.21,.04,.08,"#5E6660",a*.24,.17,h*.2)}i(.62,.32,.56,"#F2E6C8",0,.34,0),i(.2,.08,.04,"#E0352B",0,.38,-.29);let s=new vn;s.position.set(0,.5,0),e.add(s),i(.56,.3,.5,"#F2E6C8",0,.15,0,s),i(.44,.2,.03,"#3FB8B0",0,.15,-.26,s);for(let a of[-1,1])i(.07,.07,.02,"#163332",a*.1,.17,-.28,s);i(.03,.14,.03,"#26302A",0,.37,0,s);let r=new qe(new Aa(.055,10,8),Dr("#E0352B"));r.position.set(0,.47,0),s.add(r);for(let a of[-1,1])i(.05,.12,.16,"#D9CBA8",a*.3,.15,0,s);let o=[-1,1].map(a=>{let h=new vn;h.position.set(a*.36,.46,0),e.add(h);let c=new qe(new on(.1,.26,.1),Dr("#D9CBA8"));return c.position.y=-.11,h.add(c),h});return t.userData={body:e,head:s,arms:o,ball:r},n.name&&Pm(t,n.name),n.hat&&vh(t,!0),t}function b_(){let n=new vn,t=new qe(new Sa(.04,.04,1.3,6),Dr("#5E4630"));t.position.y=.65,n.add(t);let e=new qe(new on(.5,.32,.03),Dr("#E0352B"));e.position.set(.27,1.1,0),n.add(e);let i=new qe(new on(.5,.06,.5),Dr("#F2C46B"));return i.position.y=.03,n.add(i),n}function Pm(n,t){if(n.userData.tag&&(n.remove(n.userData.tag),n.userData.tag.material.map.dispose(),n.userData.tag=null),!t)return;let e=document.createElement("canvas");e.width=256,e.height=64;let i=e.getContext("2d");i.font='bold 34px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';let s=Math.min(240,i.measureText(t).width+28);i.fillStyle="rgba(255,253,247,.95)",i.fillRect((256-s)/2,8,s,48),i.strokeStyle="#26302A",i.lineWidth=3,i.strokeRect((256-s)/2,8,s,48),i.fillStyle="#26302A",i.textAlign="center",i.textBaseline="middle",i.fillText(t,128,33);let r=new ti(e);r.colorSpace=Mn;let o=new $i(new Di({map:r,depthWrite:!1,transparent:!0}));o.scale.set(.9,.225,1),o.position.y=1.18,o.renderOrder=3,n.add(o),n.userData.tag=o}function vh(n,t){let e=n.userData;if(!e.head||!!e.hat==!!t)return;if(e.hat){e.head.remove(e.hat),e.hat=null;return}let i=new vn,s=(r,o,a,h,c,p,f)=>{let d=new qe(new on(r,o,a),Dr(h));return d.position.set(c,p,f),i.add(d),d};s(.42,.1,.38,"#26302A",0,.35,0),s(.66,.035,.66,"#26302A",0,.418,0).rotation.y=Math.PI/4,s(.02,.02,.3,"#F2C46B",.11,.44,.11).rotation.y=Math.PI/4,s(.05,.16,.05,"#F2C46B",.23,.36,.23),e.head.add(i),e.hat=i}function Lm(n,t){let e=n.userData;if(e.say&&(n.remove(e.say),e.say.material.map.dispose(),e.say.material.dispose(),e.say=null),t==null||t==="")return;let i=String(t);i.length>24&&(i=i.slice(0,23)+"\u2026");let s=document.createElement("canvas");s.width=512,s.height=128;let r=s.getContext("2d");r.font='bold 40px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';let o=Math.min(496,Math.max(120,r.measureText(i).width+48)),a=(512-o)/2;r.fillStyle="rgba(255,255,255,.94)",r.strokeStyle="#26302A",r.lineWidth=4,r.beginPath(),r.roundRect?r.roundRect(a,6,o,84,24):r.rect(a,6,o,84),r.fill(),r.stroke(),r.beginPath(),r.moveTo(240,88),r.lineTo(256,118),r.lineTo(272,88),r.closePath(),r.fill(),r.stroke(),r.fillRect(242,84,28,6),r.fillStyle="#26302A",r.textAlign="center",r.textBaseline="middle",r.fillText(i,256,49);let h=new ti(s);h.colorSpace=Mn;let c=new $i(new Di({map:h,depthTest:!1,depthWrite:!1,transparent:!0}));c.scale.set(1.8,.45,1),c.position.y=e.tag?1.55:1.2,c.renderOrder=6,c.userData.text=String(t),n.add(c),e.say=c}function Dm(n,t,e,i=0){let s=n.userData;if(!s.body)return;s.body.position.y=t==="walk"?Math.abs(Math.sin(e*Math.PI))*.06:0,s.head.rotation.y=t==="shake"?Math.sin(e*Math.PI*4)*.45:0,s.head.rotation.x=t==="dig"?Math.sin(e*Math.PI)*.25:0;let r=t==="dig"||t==="place"?-Math.sin(e*Math.PI)*1.4:t==="walk"?Math.sin(e*Math.PI*2)*.4:0;s.arms[0].rotation.x=r,s.arms[1].rotation.x=t==="walk"?-r:r,s.ball.position.y=.47+(t==="idle"?Math.sin(i*3)*.015:0)}var bs={};function Vo(n){return bs[n]||(bs[n]=new Bn({color:n,transparent:!0}),bs[n].userData.base=new De(n)),bs[n]}var fl=null;function uE(){if(fl)return fl;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d");return t.fillStyle="#26302A",t.fillRect(0,0,64,64),t.fillStyle="#EFEBDD",t.beginPath(),t.ellipse(20,28,8,10,0,0,7),t.ellipse(44,28,8,10,0,0,7),t.fill(),t.fillStyle="#151714",t.beginPath(),t.arc(22,31,4,0,7),t.arc(46,31,4,0,7),t.fill(),t.fillStyle="#E0352B",t.font="bold 18px sans-serif",t.textAlign="center",t.fillText("?",32,58),fl=new ti(n),fl.colorSpace=Mn,fl}function M_(n,t){let e=new vn,i=n.colors,[s,r]=n.size,o=(h,c,p,f,d,m,_,g)=>{let v=new qe(new on(h,c,p),g||Vo(f));return v.position.set(d,m,_),e.add(v),v},a=[];if(n.kind==="villager"){for(let c of[-.13,.13]){let p=o(.2,.6,.22,i.leg,c,.6,0);p.geometry.translate(0,-.6/2,0),a.push(p)}o(.56,.78,.34,t||i.body,0,.6+.39,0);for(let c of[-.36,.36])o(.16,.62,.18,t||i.body,c,1.3399999999999999,0).geometry.translate(0,-.27,0);o(.42,.42,.4,i.head,0,.6+.78+.22,0),o(.5,.1,.48,i.hat,0,.6+.78+.46,0),o(.32,.14,.3,i.hat,0,.6+.78+.56,0),o(.08,.12,.06,"#C9A27A",0,.6+.78+.18,-.22)}else if(n.kind==="quiz"){let h=o(s,r*.72,s*.8,i.body,0,r*.36+.12,0);bs.__face||(bs.__face=new Bn({map:uE(),transparent:!0}),bs.__face.userData.base=new De("#ffffff"));let c=[Vo(i.head),Vo(i.head),Vo(i.head),Vo(i.head),Vo(i.head),bs.__face],p=new qe(new on(s*.9,s*.8,s*.8),c);p.position.set(0,r*.72+s*.4,0),e.add(p),a.push(o(.18,.24,.18,i.head,-.2,.12,0),o(.18,.24,.18,i.head,.2,.12,0))}else if(n.shape==="upright"){let c=r-.1-s*.5,p=s*.62;o(s,c,s*.8,i.body,0,.1+c/2,0),o(s*.62,c*.8,.02,i.patch,0,.1+c*.45,-s*.41);let f=o(p,p,p,i.head,0,.1+c+p/2,-.04);o(p*.7,p*.5,.02,i.patch,0,f.position.y-p*.05,f.position.z-p/2-.01);for(let d of[-p*.2,p*.2])o(.05,.06,.02,"#151714",d,f.position.y+p*.08,f.position.z-p/2-.02);o(.1,.06,.12,i.beak,0,f.position.y-p*.12,f.position.z-p/2-.06);for(let d of[-1,1]){let m=o(.06,c*.6,s*.4,i.body,d*(s/2+.03),.1+c*.55,0);m.rotation.z=d*.25}for(let d of[-s*.2,s*.2]){let m=o(.14,.1,.2,i.leg,d,.1,-.04);m.geometry.translate(0,-.1/2,0),a.push(m)}}else{let h=r<1&&n.id!=="chicken",c=n.id==="chicken"?.25:h?r*.35:.45,p=r-c-(n.id==="chicken"?.15:.25);o(s,p,n.id==="chicken"?s:s*1.35,i.body,0,c+p/2,0),i.patch&&o(s*.5,p*.55,.02+s*1.36,i.patch,s*.12,c+p*.55,0);let f=n.id==="chicken"?.3:h?.32:.45,d=o(f,f,f,i.head,0,c+p+f*.25,-(n.id==="chicken"?s*.35:s*.75));if(i.ear)for(let v of[-f*.3,f*.3])o(f*.26,f*.3,f*.16,i.ear,v,d.position.y+f*.6,d.position.z);if(i.eye)for(let v of[-f*.24,f*.24])o(f*.24,f*.26,.02,i.eye,v,d.position.y+f*.05,d.position.z-f/2-.01);if(n.pet){let v=o(.08,.08,.32,i.body,0,c+p*.85,s*.68+.12);v.rotation.x=n.id==="cat"?.7:.35}i.comb&&(o(.08,.12,.14,i.comb,0,d.position.y+f/2+.05,d.position.z),o(.12,.06,.12,"#D9A63A",0,d.position.y-.02,d.position.z-f/2-.05));let m=n.id==="chicken"?.06:.18,_=n.id==="chicken"?0:s*.45,g=s*.3;for(let[v,y]of n.id==="chicken"?[[-.1,0],[.1,0]]:[[-g,-_],[g,-_],[-g,_],[g,_]]){let S=o(m,c,m,i.leg,v,c/2,y);S.geometry.translate(0,-c/2,0),S.position.y=c,a.push(S)}}return e.userData.legs=a,e}function S_(n){for(let t in bs){let e=bs[t];e.color.copy(e.userData.base).multiplyScalar(n)}}function bh(n,t,e){n.position.set(t.p.x,t.p.y,t.p.z),n.rotation.y=t.yaw;let i=Math.hypot(t.v.x,t.v.z)>.05,s=i?Math.sin(e*8+t.id)*.5:0;if(n.userData.legs.forEach((r,o)=>{r.rotation.x=o%2?s:-s}),t.kind==="quiz"&&(n.position.y+=Math.sin(e*3+t.id)*.05),t.gone){let r=Math.max(.01,1-t.goneT*3);n.scale.setScalar(r),n.rotation.y+=t.goneT*12}}var km="333521a84e",hE="a849884cb7",fE="f679601fb6",wh=new URLSearchParams(location.search),dE=720,Mh=5,R_={boat:-.85,minecart:-.6,sled:-.7,horse:.75},C_=[[0,0,0,1,.1,1]],I_=[[0,0,0,1,.5,1]],pE=[[0,0,0,1,1,1]],mE=[[.3,0,.3,.7,.7,.7]],gE=20261008,Sh=wh.get("test")==="1"||window.__HW_TEST__===!0,yE=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,u={touch:yE,started:!1,paused:!0,overlay:null,p:{x:.5,y:40,z:.5},v:{x:0,y:0,z:0},yaw:0,pitch:-.2,fly:!1,onGround:!1,eyeOff:0,view:"fp",sel:0,time:.08,keys:{},joy:{x:0,y:0,active:!1},jumpHeld:!1,downHeld:!1,mining:{active:!1,src:"center",sx:0,sy:0,k:"",t:0},placeRepeat:0,dirty:new Set,dirtyMeta:!1,frames:[],drops:[],portalLock:!0};function Xn(n,t){try{let e=localStorage.getItem(n);return e??t}catch{return t}}function Fi(n,t){try{localStorage.setItem(n,t)}catch{}}async function xE(){let n=Ku(Xn("hw_mode","survival")),t=kx(n),e=!t.creative&&Xn("hw_dim","overworld")==="shadow"?"shadow":"overworld",i=l=>e==="shadow"&&/^hw_(furnaces|chests|crops|map|vehicles)$/.test(l)?l+"_s":l,s=e==="shadow"?"hw_chunk_s:":"hw_chunk:";ux(Lx(n));let[r,o,a,h,c,p,f,d,m,_]=await Promise.all(["data/blocks.json","data/recipes.json","data/mobs.json","data/portals.json","data/structures.json","data/trades.json","data/life.json","data/quests.json","data/books.json","data/builds.json"].map(l=>fetch(l,{cache:"no-cache"}).then(x=>x.json()))),g=uy(r),v=o.recipes||[],y=l=>g.maxStack(l),S={};try{let[l,x,b,w,P,V,Y,ut,mt,dt,Bt,be,Te]=await Promise.all(["hw_meta","hw_player","hw_inventory","hw_coins","hw_furnaces","hw_portal_claimed","hw_quests","hw_chests","hw_crops","hw_ach","hw_map","hw_vehicles","hw_story"].map(ke=>tl(i(ke))));S={meta:l,player:x,inv:b,coins:w,furnaces:P,claimed:V,quests:Y,chests:ut,crops:mt,achv:dt,mapd:Bt,vehs:be,storyd:Te,chunks:await tp(s)},S.bot=await tl("hw_bot"),e==="shadow"&&(S.botS=await tl("hw_bot_s"))}catch(l){console.warn("save unavailable",l)}let N=S.meta&&S.meta.seed||gE+_p[n].seedOffset,R=e==="shadow"?N+7777:N,L=e==="shadow"?Ud(R,g):My(N,g,c),k=ex(Object.fromEntries(Object.entries(S.chunks||{}).map(([l,x])=>[l.slice(s.length),x]))),D=S.inv?Fu(S.inv):Ar();t.creative&&!S.inv&&Nx.forEach((l,x)=>{g.get(l)&&(D.slots[x]={id:l,count:64})});let A=Hy(S.coins),C=Py(S.achv),U=f.achievements||[],F=Gd(S.storyd);!S.storyd&&S.player&&zu(F,d);let Z=l=>l==="look"?u.lookAcc||0:l==="walk"?u.walkAcc||0:C.stats[l]||0,Q=qy(),j=Xy(A,{mode:Xn("hw_coin_source","local"),member:Wy(window)}),rt=new Nu(g,S.mapd),vt=$p(S.player&&S.player.hp!=null?S.player.hp:20);u.bed=S.player&&S.player.bed||null,u.horse=S.player&&S.player.horse||null,u.petsPending=um(S.player&&S.player.pets);let K=h.portals||[],ft=Array.isArray(S.claimed)?S.claimed.slice():[],nt=S.furnaces||{},it=S.quests||{},xt=Object.fromEntries(Object.entries(S.chests||{}).map(([l,x])=>[l,Fu(x,27)])),Dt=S.crops||{};u.armor=S.player&&Array.isArray(S.player.armor)?S.player.armor.slice(0,4):[null,null,null,null],u.armorDur=S.player&&Array.isArray(S.player.armorDur)?S.player.armorDur.slice(0,4):[null,null,null,null];let Ot=o.smelt||[],pe=o.fuelPerCoal||4;S.meta&&typeof S.meta.time=="number"&&(u.time=S.meta.time);let qt=Ns("#c"),ce=new Ru({canvas:qt,antialias:!1,powerPreference:"high-performance"}),at={low:{pr:.75,np:120,grain:!1},med:{pr:1,np:300,grain:!0},high:{pr:u.touch?1.5:1.25,np:500,grain:!0}};function st(){let l=at[Xn("hw_gfx","high")]||at.high;ce.setPixelRatio(Math.min(window.devicePixelRatio||1,l.pr)),u.np=l.np;let x=document.getElementById("grain");x&&(x.hidden=!l.grain),document.documentElement.style.setProperty("--bs",{s:.85,m:1,l:1.2}[Xn("hw_btn","m")]||1),document.body.classList.toggle("lefty",Xn("hw_lefty","off")==="on"),u.invert=Xn("hw_invert","off")==="on"}st();let gt=new ma,St=new De("#EFEBDD");gt.background=St;let pt=new Qn(72,1,.08,200);pt.rotation.order="YXZ";let Kt=ix(g),he=sx(g,Kt),le=cx(Kt.canvas),Zt=new Worker("assets/hw-worker.js?v="+hE),yt=new Vu({scene:gt,mats:le,reg:g,worker:Zt,diffs:k,onDirty:l=>{u.dirty.add(l),(u.mapDirty||(u.mapDirty=new Set)).add(l)}}),Wt=Math.max(2,Math.min(6,parseInt(wh.get("rd")||Xn("hw_rd",u.touch?"3":"4"),10)||4));yt.setRenderDistance(Wt),pt.far=Wt*16+40,pt.updateProjectionMatrix();let se=await new Promise(l=>{let x=b=>{b.data.type==="ready"&&(Zt.removeEventListener("message",x),l(b.data.spawn))};Zt.addEventListener("message",x),Zt.postMessage({type:"init",seed:R,dim:e,blocks:r,structures:c,diffs:Object.fromEntries([...k].map(([b,w])=>[b,Jd(w)]))})}),Ae=S.player&&S.player.dims&&S.player.dims[e];u.dimPos=S.player&&S.player.dims||{},S.player&&(e==="overworld"||Ae)?Object.assign(u,{p:Ae?{x:Ae.x,y:Ae.y,z:Ae.z}:{x:S.player.x,y:S.player.y,z:S.player.z},yaw:(Ae?Ae.yaw:S.player.yaw)||0,pitch:S.player.pitch||0,fly:!!S.player.fly&&!Ae,sel:S.player.sel|0}):(S.player&&(u.sel=S.player.sel|0),u.p={x:se.x,y:se.y,z:se.z},u.yaw=Math.atan2(-(se.stele.x+.5-se.x),-(se.stele.z+.5-se.z)),u.pitch=-.15);let Fe=new Js(new xo(new on(1.004,1.004,1.004)),new Zs({color:1382164,transparent:!0,opacity:.45}));Fe.visible=!1,gt.add(Fe);let Se=rx().map(l=>new ti(l)),Ee=new qe(new on(1.01,1.01,1.01),new Bn({map:Se[0],transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));Ee.visible=!1,gt.add(Ee);let tt=(l,x)=>{let b=document.createElement("canvas");b.width=b.height=64;let w=b.getContext("2d");w.fillStyle=l,w.beginPath(),w.arc(32,32,28,0,7),w.fill(),x&&(w.globalCompositeOperation="destination-out",w.beginPath(),w.arc(44,26,24,0,7),w.fill());let P=new ti(b);return P.colorSpace=Mn,P},un=new $i(new Di({map:tt("#F2C46B"),depthWrite:!1,fog:!1})),Ge=new $i(new Di({map:tt("#EDE6D0",!0),depthWrite:!1,fog:!1}));gt.add(un,Ge);let H=500,E=new Float32Array(H*6),ot=new Float32Array(H*3),ht=new Float32Array(H*3);for(let l=0;l<H;l++)ht[l*3]=Math.random()*24-12,ht[l*3+1]=Math.random()*16,ht[l*3+2]=Math.random()*24-12;let Mt=new Dn;Mt.setAttribute("position",new Tn(E,3));let Gt=new Js(Mt,new Zs({color:9414574,transparent:!0,opacity:.55,depthWrite:!1}));Gt.frustumCulled=!1,Gt.visible=!1,gt.add(Gt);let Yt=new Dn;Yt.setAttribute("position",new Tn(ot,3));let Et=new va(Yt,new yo({color:16052712,size:.13,transparent:!0,opacity:.9,depthWrite:!1}));Et.frustumCulled=!1,Et.visible=!1,gt.add(Et),u.weather=Fp();let Ct=0;function Qt(l,x,b){if(Gt.visible=b==="rain",Et.visible=b==="snow",!!b){Ct+=l;for(let w=0;w<u.np;w++){let P=ht[w*3],V=ht[w*3+2],Y=b==="rain"?16:1.6,ut=x.y+10-(ht[w*3+1]+Ct*Y)%16;if(b==="rain"){let mt=w*6;E[mt]=E[mt+3]=x.x+P,E[mt+2]=E[mt+5]=x.z+V,E[mt+1]=ut,E[mt+4]=ut-.45}else{let mt=w*3,dt=Math.sin(Ct*.8+w)*.4;ot[mt]=x.x+P+dt,ot[mt+1]=ut,ot[mt+2]=x.z+V+dt*.6}}Mt.setDrawRange(0,u.np*2),Yt.setDrawRange(0,u.np),(b==="rain"?Mt:Yt).attributes.position.needsUpdate=!0}}let ue=new vn,$t=(l,x,b,w,P,V,Y)=>{let ut=new qe(new on(l,x,b),new Bn({color:w}));return ut.position.set(P,V,Y),ut.userData.base=new De(w),ue.add(ut),ut},te=$t(.24,.75,.26,"#26302A",-.14,.375,0),xe=$t(.24,.75,.26,"#26302A",.14,.375,0);$t(.56,.7,.3,"#2F5A34",0,1.1,0);let Me=$t(.18,.66,.2,"#E7CDA6",-.38,1.12,0),Oe=$t(.18,.66,.2,"#E7CDA6",.38,1.12,0);$t(.46,.42,.42,"#E7CDA6",0,1.66,0),$t(.5,.14,.46,"#151714",0,1.9,.02),$t(.12,.12,.05,"#E0352B",.16,1.92,-.24),[te,xe,Me,Oe].forEach(l=>{l.geometry.translate(0,-l.geometry.parameters.height/2+.05,0),l.position.y+=l.geometry.parameters.height/2-.05}),ue.visible=!1,gt.add(ue);let et={},Jt=l=>et[l]||(et[l]=(()=>{let x=new Image;x.src=he[l];let b=new $n(x);return b.colorSpace=Mn,x.onload=()=>{b.needsUpdate=!0},new Di({map:b,depthWrite:!0,alphaTest:.3})})());function bt(l,x,b,w){let P=new $i(Jt(l));P.scale.set(.42,.42,1),gt.add(P),u.drops.push({id:l,s:P,p:{x,y:b,z:w},v:{x:(Math.random()-.5)*2,y:3,z:(Math.random()-.5)*2},age:0})}let Ut=(l,x,b)=>{let w=yt.get(l,x,b);return g.flat.solid[w]===1&&(g.flat.boxes[w]||!0)},re=l=>g.get(l)&&g.get(l).kind==="block"?g.num(l):-1,kt=re("ice"),ve=re("snow_block"),oe=Object.fromEntries((a.mobs||[]).map(l=>[l.id,l])),ze=Hx(),We=new Map,kn=0;function On(l,x){for(let b=61;b>0;b--){let w=yt.get(l,b,x);if(g.flat.solid[w])return yt.get(l,b+1,x)||yt.get(l,b+2,x)?null:{y:b+1,n:w};if(g.flat.liquid[w])return null}return null}function dr(l,x,b,w=7){for(let P=-w;P<=w;P++)for(let V=-w;V<=w;V++)for(let Y=-w;Y<=w;Y++)if(g.flat.lightEmit[yt.get(l+Y,x+P,b+V)])return!0;return!1}function Yn(l,x,b,w,P){let V=Gx(ze,l,{x:x+.5,y:b,z:w+.5}),Y=M_(l,P);return We.set(V.id,Y),gt.add(Y),V}let Ri=new Set;function Us(){for(let l of L.villages.around(u.p.x-64,u.p.z-64,u.p.x+64,u.p.z+64))if(!(Ri.has(l.id)||!yt.ready(l.x,l.z))){Ri.add(l.id);for(let x=0;x<l.villagers;x++){let b=xx(l.id,x,p),w=l.x+(x%2?2:-2),P=l.z+(x-1),V=On(w,P),Y=Yn(oe.villager,w,V?V.y:l.y+1,P,b.prof.color);Object.assign(Y,{home:{x:l.x,z:l.z},village:l.id,role:b,vi:x})}}}function kr(l){if(oe.villager&&Us(),e==="overworld"&&u.horse&&!u.horseMob&&oe.horse&&yt.ready(u.horse.x,u.horse.z)){let mt=Yn(oe.horse,Math.floor(u.horse.x),u.horse.y,Math.floor(u.horse.z));mt.tame=!0,u.horse.saddled&&t0(mt),u.horseMob=mt}if(e==="overworld")for(let mt=u.petsPending.length-1;mt>=0;mt--){let dt=u.petsPending[mt];if(!oe[dt.type]||!yt.ready(dt.x,dt.z))continue;u.petsPending.splice(mt,1);let Bt=Yn(oe[dt.type],Math.floor(dt.x),dt.y,Math.floor(dt.z));Object.assign(Bt,{tame:!0,sit:!!dt.sit,name:dt.name||""}),e0(Bt),i0(Bt)}let x=Math.random()*Math.PI*2,b=14+Math.random()*14,w=Math.floor(u.p.x+Math.cos(x)*b),P=Math.floor(u.p.z+Math.sin(x)*b);if(!yt.ready(w,P))return;let V=On(w,P);if(!V)return;let Y=e==="overworld"?L.biomeOf(w,P):"",ut=Y==="snowfield"&&(V.n===ve||V.n===kt);if(ll(ze,"animal")<ih.animal&&(V.n===g.num("grass")||ut)&&l>.3){let mt=Y,dt=Object.values(oe).filter(ke=>ke.kind==="animal"&&(ut?ke.biome==="snowfield":!ke.biome||ke.biome===mt));if(!dt.length)return;let Bt=Math.random()*dt.reduce((ke,Ye)=>ke+(Ye.w??1),0),be=dt[0];for(let ke of dt)if(Bt-=ke.w??1,Bt<=0){be=ke;break}let Te=1+Math.floor(Math.random()*3);for(let ke=0;ke<Te&&ll(ze,"animal")<ih.animal;ke++){let Ye=w+ke%2,xn=P+(ke>>1),Re=On(Ye,xn);Re&&Yn(be,Ye,Re.y,xn)}}else t.quizMobs&&ll(ze,"quiz")<ih.quiz&&Wx(l,dr(w,V.y,P))&&oe.quizling&&Yn(e==="shadow"&&oe.shadowling?oe.shadowling:oe.quizling,w,V.y,P)}function Nr(l,x,b){kn+=l,kn>2.5&&u.started&&(kn=0,kr(e==="shadow"?0:x));for(let w=ze.list.length-1;w>=0;w--){let P=ze.list[w],V=We.get(P.id),Y=Math.hypot(P.p.x-u.p.x,P.p.z-u.p.z);if(P.riding){P.p.x=u.p.x,P.p.y=u.p.y,P.p.z=u.p.z,P.yaw=u.yaw,P.v.x=u.v.x,P.v.z=u.v.z,bh(V,P,b/1e3);continue}if(P.gone){P.goneT=(P.goneT||0)+l,bh(V,P,b/1e3),P.goneT>.35&&(gt.remove(V),We.delete(P.id),ze.list.splice(w,1));continue}if(Xx(P,x,Y)){P.gone=!0,P.goneT=0,P.village&&Ri.delete(P.village);continue}let ut=P.tame&&Lr(P);if(ut&&!P.sit&&Y>rm&&!u.ride&&l&&(P.p={x:u.p.x,y:u.p.y+.2,z:u.p.z},P.v={x:0,y:0,z:0}),!yt.ready(P.p.x,P.p.z))continue;if(ut){let dt=P.def.guard&&!P.sit?lm(P,ze.list):null;dt&&Math.hypot(dt.p.x-P.p.x,dt.p.z-P.p.z)<1.8&&(dt.held=.3,dt.guarded||(dt.guarded=!0,Tt(`${P.def.name_zh}\u64CB\u4F4F\u932F\u984C\u602A\u4E86\uFF01\u5FEB\u53BB\u7B54\u984C\u6253\u6557\u5B83`))),am(P,u.p,l,dt?dt.p:null)}else qx(P,u.p,l,Math.random);P.v.y-=20*l,P.v.y<-20&&(P.v.y=-20);let mt=Pu(P.p,P.v,l,Ut,{w:Math.min(.9,P.def.size[0]),h:P.def.size[1],canStep:!0,grounded:P.onGround});P.onGround=mt.onGround,g.flat.liquid[yt.get(P.p.x,P.p.y+.3,P.p.z)]&&(P.v.y=2),bh(V,P,b/1e3),P.sit&&(V.position.y-=.12)}S_(.35+.65*x)}function pi(l,x,b){let w,P;l==="screen"?(je.set(x/innerWidth*2-1,-(b/innerHeight)*2+1,.5).unproject(pt).sub(pt.position).normalize(),w={x:pt.position.x,y:pt.position.y,z:pt.position.z},P={x:je.x,y:je.y,z:je.z}):(w=ri(),P=In());let V=l==="screen"?Mi("screen",x,b):Mi("center"),Y=null,ut=u.view==="tp"&&l==="screen"?8:4.5;V&&(ut=Math.min(ut,V.dist+.5));for(let mt of ze.list){if(mt.gone||mt.riding)continue;let dt=Ir(w,P,mt.p,mt.def.size[0],mt.def.size[1]);dt!=null&&dt<ut&&(ut=dt,Y=mt)}for(let mt of u.vehicles){if(u.ride&&u.ride.veh===mt)continue;let dt=Ir(w,P,mt.p,1.3,.9);dt!=null&&dt<ut&&(ut=dt,Y=mt.m)}if(J.obj){let mt=Ir(w,P,J.obj.position,.7,.85);mt!=null&&mt<ut&&(ut=mt,Y=J.m)}if(u.boss){let mt=Ir(w,P,u.boss.p,3.6,3.6);mt!=null&&mt<ut+1&&(ut=mt,Y=u.boss.m)}return Y}function mi(){try{return jx(JSON.parse(localStorage.getItem("ke_mistakes")||"{}"))}catch{return[]}}function rs(l,x=0){if(l.kind==="vehicle"){Th(l.veh);return}if(l.kind==="robot"){Br();return}if(l.kind==="boss"){ov();return}if(l.type==="horse"){q_(l);return}if(l.kind==="villager"){if(!t.trading){Tt("\u5275\u9020\u6A21\u5F0F\u88E1\u6751\u6C11\u4E0D\u505A\u751F\u610F\uFF0C\u6771\u897F\u90FD\u5728\u80CC\u5305\u76EE\u9304\u88E1");return}me(l);return}if(Lr(l)){n0(l);return}if(l.kind==="animal"&&D.slots[u.sel]&&D.slots[u.sel].id===(l.def.food||"wheat")){t.consume&&ii(D,u.sel,1),wt();let b=Date.now();l.love=b,Tt(`${l.def.name_zh}\u5403\u4E86${g.name(l.def.food||"wheat")}\uFF0C\u597D\u958B\u5FC3`),Ie("fed:"+l.type);let w=Cp(ze.list,l,b);if(w&&ll(ze,"animal")<Rp){let P=Yn(l.def,Math.floor((l.p.x+w.p.x)/2),Math.floor(l.p.y),Math.floor((l.p.z+w.p.z)/2));We.get(P.id).scale.setScalar(.65),l.love=0,w.love=0,Tt(`\u751F\u4E86\u4E00\u96BB\u5C0F${l.def.name_zh}\uFF01`),u.stats.bred=(u.stats.bred||0)+1,Ie("bred")}else w&&Tt("\u52D5\u7269\u592A\u591A\u4E86\uFF0C\u5148\u4E0D\u751F");return}if(l.kind==="animal"&&l.def.noHit){Tt(`${l.def.name_zh}\u5728\u6162\u6162\u5403${g.name(l.def.food||"wheat")}\uFF0C\u4E0D\u8981\u5435\u7260\u3002\u62FF${g.name(l.def.food||"wheat")}\u9935\u7260\u770B\u770B`);return}if(l.kind==="animal"){let b=D.slots[u.sel],w=!x&&!!(b&&g.toolOf(b.id)&&g.toolOf(b.id).type==="sword"),P=$x(l,w||x>=2,Math.random);if(l.v.y=4,l.v.x+=(l.p.x-u.p.x)*1.5,l.v.z+=(l.p.z-u.p.z)*1.5,w){let V=fr(D,u.sel,g);V.broke&&Tt(`\u4F60\u7684${g.name(V.id)}\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01`),wt()}if(P&&P.drops)for(let V=0;V<P.drops.n;V++)bt(P.drops.id,l.p.x,l.p.y+.6,l.p.z);P&&P.meat&&bt(P.meat.id,l.p.x,l.p.y+.6,l.p.z);return}l.busy||(l.busy=!0,ai(),document.pointerLockElement&&document.exitPointerLock(),u.overlay="ask",ko(Rt.ov,{ids:mi(),recent:30,onDone:(b,w)=>{if(u.overlay=null,l.busy=!1,b&&l.def.tough&&!l.hurt){l.hurt=!0,Tt("\u6697\u5F71\u932F\u984C\u602A\u6643\u4E86\u4E00\u4E0B\uFF0C\u518D\u7B54\u5C0D\u4E00\u984C\u5C31\u80FD\u6253\u6557\u5B83\uFF01");return}if(b){let P=Yx(!0,w)+(l.def.tough?2:0);si(A,P),X(),l.gone=!0,l.goneT=0,Tt(`\u6253\u6557\u932F\u984C\u602A\uFF01 +${P} \u91D1\u5E63`),u.dirtyMeta=!0,ln(),u.stats.quizWins=(u.stats.quizWins||0)+1,Ie("quiz_wins")}else if(b===!1){let P=u.p.x-l.p.x,V=u.p.z-l.p.z,Y=Math.hypot(P,V)||1;u.v.x=P/Y*7,u.v.z=V/Y*7,u.v.y=4.5,l.p.x-=P/Y*1.5,l.p.z-=V/Y*1.5,Tt("\u88AB\u932F\u984C\u602A\u63A8\u958B\u4E86\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01")}}}))}let jn=(l,x,b)=>yt.get(l,x,b),Oi=(l,x,b)=>{let w=g.get(yt.get(l,x,b));return w&&w.rail?{shape:w.rail,powered:!!w.powered}:null},Rt=_E();function Tt(l){for(;Rt.toasts.children.length>3;)Rt.toasts.firstChild.remove();let x=T("div",{class:"toast"},l);Rt.toasts.append(x),setTimeout(()=>x.remove(),2200)}function Ms(l){let x=T("div",{class:"toast ach"},T("i",{class:"badge"}),T("span",{},"\u6210\u5C31\u9054\u6210\uFF1A",T("b",{},l.name_zh),l.coins&&t.coins?`\u3000+${l.coins} \u91D1\u5E63`:""));Rt.toasts.append(x),setTimeout(()=>x.remove(),3500)}function Ie(l,x=1){Ly(C,l,x),u.dirtyMeta=!0;for(let b of Dy(C,U))Ms(b),b.coins&&t.coins&&(si(A,b.coins),X())}let zi=()=>Math.max(5,Math.min(100,parseInt(Xn("hw_daily_goal","20"),10)||20)),I=0;function W(){let l=zi();Rt.learnCnt.textContent=I+"/"+l,Rt.learnBar.style.width=Math.min(100,I/l*100)+"%",Rt.learnPill.classList.toggle("done",I>=l)}function O(){try{I=Sx()}catch{}W()}Mx(l=>{let x=I;O(),Ie("answers"),l&&Ie("answers_ok"),x<zi()&&I>=zi()&&Tt(`\u4ECA\u5929\u7B54\u4E86 ${I} \u984C\uFF0C\u597D\u68D2\uFF01\u9996\u9801\u300C\u4ECA\u5929\u8981\u505A\u7684\u300D\u6E05\u55AE\u53E6\u5916\u7B97`)});function $(){let l=document.getElementById("pinbox"),x=window.KSParentPin;if(l.innerHTML="",!x||!x.isSet()){l.append(T("div",{class:"pin-ask"},T("p",{},"\u6539\u6BCF\u65E5\u76EE\u6A19\u8981\u5BB6\u9577\u5BC6\u78BC\u3002\u8ACB\u5148\u5230\u5B78\u7FD2\u7AD9\u7684\u300C\u5BB6\u9577\u300D\u9801\u8A2D\u5B9A\u5BB6\u9577\u5BC6\u78BC\u3002"),T("a",{class:"btn ghost",href:"../../#parent"},"\u524D\u5F80\u5BB6\u9577\u9801")));return}let b=T("input",{class:"typein",type:"password",inputmode:"numeric",maxlength:"6",autocomplete:"off",placeholder:"\u5BB6\u9577\u5BC6\u78BC","aria-label":"\u5BB6\u9577\u5BC6\u78BC"}),w=T("input",{class:"typein",type:"number",min:"5",max:"100",value:String(zi()),"aria-label":"\u6BCF\u65E5\u984C\u6578"}),P=()=>{if(!x.verify(b.value.trim())){Tt("\u5BC6\u78BC\u4E0D\u5C0D"),b.value="";return}Fi("hw_daily_goal",String(Math.max(5,Math.min(100,+w.value||20)))),W(),Tt("\u6BCF\u65E5\u76EE\u6A19\u6539\u6210 "+zi()+" \u984C"),ee()};[b,w].forEach(V=>V.addEventListener("keydown",Y=>{Y.stopPropagation(),Y.key==="Enter"&&P()})),l.append(T("div",{class:"pin-ask"},T("p",{},"\u5BB6\u9577\uFF1A\u6BCF\u5929\u8981\u7B54\u5E7E\u984C\uFF085\u2013100\uFF09"),T("div",{class:"typerow"},b,w,T("button",{class:"btn",onclick:P},"\u78BA\u5B9A")))),setTimeout(()=>b.focus(),50)}function B(l,x,b,w){Ie("placed"),(w==="torch"||w==="scaffold")&&Ie("place:"+w);let P=u.recentPlaced||(u.recentPlaced=[]);P.push([l,x,b]),P.length>80&&P.shift(),!C.done.house&&Ny(P,l,x,b)>=30&&Ie("house");let V=it.build,Y=l+","+x+","+b;V&&e==="overworld"&&ch(V,_.area,l,x,b)&&!V.cells.includes(Y)&&V.cells.length<3e3&&V.cells.push(Y)}function M(){let l=!1;for(let x of Fs())C.stats["boss:"+x]||(C.stats["boss:"+x]=1,l=!0);l&&Ie("boss",0)}let z=A.coins;function X(){A.coins>z&&gn("coin"),z=A.coins,Rt.coins.textContent=A.coins}let q="";function G(){let l=Kp(vt.hp),x=l.join();x!==q&&(q=x,Rt.hearts.innerHTML="",l.forEach(b=>Rt.hearts.append(T("i",{class:"ht "+b}))))}function It(l){if(u.dead||l<=0||!t.damage)return;let x=l,b=rl(u.armor,g);if(l=Ep(l,b),b&&(Ap(u.armor,u.armorDur,g,x).forEach(V=>Tt(`\u4F60\u7684${g.name(V)}\u7A7F\u820A\u4E86\uFF0C\u8F15\u8F15\u88C2\u958B\u56C9\u3002\u518D\u505A\u4E00\u4EF6\u65B0\u7684\u5427\uFF01`)),an(),u.dirtyMeta=!0),l<=0)return;let w=jp(vt,l);G(),u.dirtyMeta=!0,gn("hurt"),Rt.flash.classList.remove("on"),Rt.flash.offsetWidth,Rt.flash.classList.add("on"),w&&lt()}function lt(){$o(!0),u.dead=!0,ai(),document.pointerLockElement&&document.exitPointerLock(),u.overlay="dead";let l=Rt.ov;l.innerHTML="",l.hidden=!1,l.append(T("div",{class:"panel start"},T("h2",{},"\u4F60\u6688\u5012\u4E86\uFF01"),T("p",{},"\u5225\u64D4\u5FC3\uFF0C\u80CC\u5305\u88E1\u7684\u6771\u897F\u90FD\u9084\u5728\u3002"),T("button",{class:"btn big",onclick:Lt},u.bed&&e==="overworld"?"\u56DE\u5230\u5E8A\u908A":"\u56DE\u5230\u51FA\u751F\u9EDE")))}function Lt(){let l=Jp(u.bed,se,!!u.bed&&e==="overworld");u.p={x:l.x,y:l.y,z:l.z},u.v={x:0,y:0,z:0},u.fallTop=l.y,vt.hp=20,u.dead=!1,G(),Ne(),u.dirtyMeta=!0,Tt(u.bed?"\u5728\u5E8A\u908A\u9192\u4F86\u4E86":"\u56DE\u5230\u51FA\u751F\u9EDE\u4E86")}function wt(){Rt.hotbar.innerHTML="";for(let x=0;x<9;x++){let b=D.slots[x];Rt.hotbar.append(T("button",{class:"slot"+(x===u.sel?" on":""),"aria-label":b?g.name(b.id):"\u7A7A\u683C",onpointerdown:w=>{w.stopPropagation(),u.sel=x,wt()}},b?T("img",{src:he[b.id],alt:""}):null,b&&b.count>1?T("span",{class:"cnt"},b.count):null,At(b),T("span",{class:"key"},x+1)))}let l=D.slots[u.sel];Rt.selName.textContent=l?g.name(l.id):""}function At(l){let x=Vx(l,g);return!x||x.left>=x.max?null:T("span",{class:"dur"+(x.frac<.25?" low":"")},T("i",{style:"width:"+Math.round(x.frac*100)+"%"}))}function jt(l=4){let x=new Set,b=Math.floor(u.p.x),w=Math.floor(u.p.y),P=Math.floor(u.p.z);for(let V=-l;V<=l;V++)for(let Y=-l;Y<=l;Y++)for(let ut=-l;ut<=l;ut++){let mt=yt.get(b+ut,w+V,P+Y);mt&&x.add(g.get(mt).id)}return x}let _e=()=>({near:jt(),owned:new Set(A.owned)}),Pt=-1,Xt=null,Pe=null,fe=l=>l==="inv"?D:l==="chest"?xt[Pe]:null,we=(l,x)=>l==="armor"?u.armor[x]?{id:u.armor[x],count:1,dur:u.armorDur[x]}:null:fe(l).slots[x];function hn(l,x,b){if(!Xt){we(l,x)&&(Xt={c:l,i:x}),b();return}let w=Xt;if(Xt=null,w.c===l&&w.i===x){b();return}if(l==="armor"||w.c==="armor"){let[P,V,Y,ut]=l==="armor"?[w.c,w.i,l,x]:[l,x,w.c,w.i];if(P==="armor"){b();return}let mt=fe(P),dt=mt.slots[V],Bt=dt&&g.get(dt.id),be=u.armor[ut];if(dt&&!(Bt.armor&&Bt.armor.slot===ut)){Tt("\u9019\u500B\u4E0D\u80FD\u7A7F\u5728\u9019\u88E1"),b();return}let Te=u.armorDur[ut],ke=be?Number.isFinite(Te)?{id:be,count:1,dur:Te}:{id:be,count:1}:null;dt?(u.armor[ut]=dt.id,u.armorDur[ut]=Number.isFinite(dt.dur)?dt.dur:null,dt.count>1?(dt.count--,ke&&wn(mt,be,1,y)):mt.slots[V]=ke):be&&(u.armor[ut]=null,u.armorDur[ut]=null,mt.slots[V]=ke),an(),u.dirtyMeta=!0,wt(),b();return}w.c===l?Bd(fe(l),w.i,x,y):Hd(fe(w.c),w.i,fe(l),x,y),u.dirtyMeta=!0,wt(),b()}let Ht=(l,x,b,w="")=>{let P=we(l,x),V=Xt&&Xt.c===l&&Xt.i===x;return T("button",{class:"slot"+(V?" pick":"")+w,title:P?g.name(P.id):"",onclick:()=>hn(l,x,b)},P?T("img",{src:he[P.id],alt:""}):null,P&&P.count>1?T("span",{class:"cnt"},P.count):null,At(P))},yn=["\u982D","\u8EAB","\u817F","\u8173"];function Ce(l){let x=rl(u.armor,g);return T("div",{class:"armor-row"},yn.map((b,w)=>T("div",{class:"armor-slot"},Ht("armor",w,l),T("small",{},b))),T("small",{class:"muted"},`\u8B77\u7532 ${x} \u9EDE\uFF08\u53D7\u50B7\u5C11 ${Math.min(80,x*4)}%\uFF09`))}function an(){if(Rt.armor){let l=rl(u.armor,g);Rt.armor.textContent=l?`\u8B77\u7532 ${l}`:""}}function ne(){let l=Rt.ov;l.innerHTML="",l.hidden=!1;let x=xt[Pe]||(xt[Pe]=Ar(27)),b=T("div",{class:"inv-grid"});for(let V=0;V<27;V++)b.append(Ht("chest",V,ne));let w=T("div",{class:"inv-grid"});for(let V=9;V<36;V++)w.append(Ht("inv",V,ne));let P=T("div",{class:"inv-grid hbrow"});for(let V=0;V<9;V++)P.append(Ht("inv",V,ne," hb"));return l.append(T("div",{class:"panel inv"},T("div",{class:"p-head"},T("h2",{},"\u7BB1\u5B50"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),T("p",{class:"muted"},"\u9EDE\u4E00\u683C\u3001\u518D\u9EDE\u53E6\u4E00\u683C\u5C31\u80FD\u642C\u904E\u53BB\uFF08\u7BB1\u5B50 \u2194 \u80CC\u5305\uFF09\u3002"),b,T("h3",{},"\u80CC\u5305"),w,P)),x}function Ke(){let l=Rt.ov;l.innerHTML="",l.hidden=!1;let x=T("div",{class:"inv-grid"}),b=ut=>Ht("inv",ut,Ke,ut<9?" hb":"");for(let ut=9;ut<36;ut++)x.append(b(ut));let w=T("div",{class:"inv-grid hbrow"});for(let ut=0;ut<9;ut++)w.append(b(ut));let P=T("div",{class:"craft"},T("h3",{},"\u5408\u6210"));if(t.creative){let ut=T("div",{class:"craft"},T("h3",{},"\u65B9\u584A\u76EE\u9304\uFF08\u7121\u9650\uFF09"),T("p",{class:"muted"},"\u9EDE\u4E00\u4E0B\u5C31\u653E\u9032\u5FEB\u6377\u5217\u76EE\u524D\u9078\u7684\u90A3\u683C\u3002")),mt=T("div",{class:"cat-grid"});vp(g).forEach(dt=>mt.append(T("button",{class:"slot",title:g.name(dt),onclick:()=>{D.slots[u.sel]={id:dt,count:64},u.dirtyMeta=!0,wt(),Ke(),Tt(`${g.name(dt)} \u653E\u9032\u7B2C ${u.sel+1} \u683C`)}},T("img",{src:he[dt],alt:""})))),ut.append(mt),l.append(T("div",{class:"panel inv"},T("div",{class:"p-head"},T("h2",{},"\u80CC\u5305\uFF08\u5275\u9020\u6A21\u5F0F\uFF09"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),T("div",{class:"inv-wrap"},T("div",{},T("p",{class:"muted"},"\u9EDE\u4E00\u683C\u3001\u518D\u9EDE\u53E6\u4E00\u683C\u5C31\u80FD\u4EA4\u63DB\u3002\u6700\u4E0B\u9762\u4E00\u6392\uFF1D\u5FEB\u6377\u5217\u3002"),x,w),ut)));return}let V=_e(),Y={needs:"\u8981\u7AD9\u5728\u5DE5\u4F5C\u53F0\u65C1\u908A",blueprint:"\u8981\u5148\u5728\u5546\u5E97\u8CB7\u85CD\u5716"};v.forEach(ut=>{let mt=Ou(D,ut,V),dt=mt.ok;ut.blueprint&&mt.reason==="blueprint"&&!Object.keys(ut.in).some(Bt=>Bt!=="stick"&&di(D,Bt)>0)||P.append(T("div",{class:"rcp"+(dt?"":" no")},T("img",{src:he[ut.out.id],alt:""}),T("div",{class:"rcp-t"},T("b",{},`${ut.name_zh} \xD7${ut.out.count}`),T("small",{},Object.keys(ut.in).map(Bt=>`${g.name(Bt)} ${di(D,Bt)}/${ut.in[Bt]}`).join("\u3001")+(Y[mt.reason]?"\u3000\xB7 "+Y[mt.reason]:""))),T("button",{class:"btn small",onclick:()=>{let Bt=Vd(D,ut,y,_e());Bt.ok?(Tt(`\u505A\u597D\u4E86\uFF1A${ut.name_zh} \xD7${ut.out.count}`),u.dirtyMeta=!0,Ie("craft:"+ut.out.id)):Tt({full:"\u80CC\u5305\u6EFF\u4E86",needs:"\u8981\u7AD9\u5728\u5DE5\u4F5C\u53F0\u65C1\u908A",blueprint:"\u8981\u5148\u5728\u5546\u5E97\u8CB7\u85CD\u5716"}[Bt.reason]||"\u6750\u6599\u4E0D\u5920"),Ke(),wt()}},"\u88FD\u4F5C")))}),l.append(T("div",{class:"panel inv"},T("div",{class:"p-head"},T("h2",{},"\u80CC\u5305"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),T("div",{class:"inv-wrap"},T("div",{},T("p",{class:"muted"},"\u9EDE\u4E00\u683C\u3001\u518D\u9EDE\u53E6\u4E00\u683C\u5C31\u80FD\u4EA4\u63DB\u3002\u6700\u4E0B\u9762\u4E00\u6392\uFF1D\u5FEB\u6377\u5217\u3002\u4E0A\u9762\u662F\u76D4\u7532\uFF1A\u628A\u76D4\u7532\u9EDE\u5230\u5C0D\u7684\u683C\u5B50\u5C31\u7A7F\u4E0A\u3002"),Ce(Ke),x,w),P)))}let Nn=zy(g);function Ze(){let l=Rt.ov;l.innerHTML="",l.hidden=!1;let x=T("div",{class:"shop"}),b=t_(K,Fs());Nn.filter(w=>!w.id.startsWith("portal_")||b&&w.id===b.block).forEach(w=>x.append(T("div",{class:"offer"+(w.locked?" locked":"")},T("img",{src:he[w.id],alt:""}),T("div",{class:"of-t"},T("b",{},`${w.name_zh}${w.qty>1?" \xD7"+w.qty:""}`),T("small",{},w.locked?`\uFF08${w.locked}\uFF09`:`${w.price} \u91D1\u5E63${w.desc?"\u3000"+w.desc:""}`)),Lo(A,w.id)?T("span",{class:"owned"},"\u5DF2\u64C1\u6709"):T("button",{class:"btn small",disabled:w.locked?!0:null,onclick:()=>fn(w)},w.locked?"\u672A\u958B\u653E":"\u8CFC\u8CB7")))),l.append(T("div",{class:"panel"},T("div",{class:"p-head"},T("h2",{},"\u5546\u5E97\u3000",T("span",{class:"coin"}),` ${A.coins}`),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),T("p",{class:"muted"},"\u91D1\u5E63\u600E\u9EBC\u4F86\uFF1F\u53BB\u300C\u7DF4\u7FD2\u77F3\u7891\u300D\u7B54\u82F1\u6587\u984C\u3001\u65C1\u908A\u7684\u300C\u6578\u5B78\u77F3\u7891\u300D\u7B54\u6578\u5B78\u984C\uFF1A\u7B54\u5C0D 1 \u679A\u3001\u6253\u5B57\u984C 2 \u679A\u3002"),x))}function fn(l){let x=By(A,D,l,y);x.ok?(Ie("bought"),Ie("buy:"+l.id),Tt(l.blueprint?`\u62FF\u5230 ${l.name_zh}\uFF01\u53BB\u5DE5\u4F5C\u53F0\u505A\u505A\u770B`:`\u8CB7\u5230 ${l.name_zh} \xD7${l.qty}`),u.dirtyMeta=!0,X(),wt(),ln()):Tt({coins:"\u91D1\u5E63\u4E0D\u5920\uFF0C\u53BB\u77F3\u7891\u7B54\u984C\u5427\uFF01",full:"\u80CC\u5305\u6EFF\u4E86",locked:"\u9084\u6C92\u958B\u653E",owned:"\u5DF2\u7D93\u6709\u4E86"}[x.reason]||"\u8CB7\u4E0D\u4E86"),Ze()}let Cn=null;function de(){let l=Rt.ov,x=nt[Cn]||(nt[Cn]=Vp());l.innerHTML="",l.hidden=!1;let b=x.jobs[0],w=T("div",{class:"shop"});Ot.forEach(V=>{let Y=di(D,V.in);w.append(T("div",{class:"offer"+(Y?"":" locked")},T("img",{src:he[V.in],alt:""}),T("div",{class:"of-t"},T("b",{},`${g.name(V.in)} \u2192 ${g.name(V.out)}`),T("small",{},`\u6709 ${Y} \u500B \xB7 \u6BCF\u500B ${V.time} \u79D2`)),T("button",{class:"btn small",onclick:()=>{let ut=Hp(x,D,V,pe);ut.ok||Tt(ut.reason==="fuel"?"\u8981\u653E\u7164\u70AD\u7576\u71C3\u6599":"\u6C92\u6709\u6750\u6599"),u.dirtyMeta=!0,wt(),de()}},"\u653E\u9032\u53BB")))});let P=Object.values(x.done).reduce((V,Y)=>V+Y,0);l.append(T("div",{class:"panel"},T("div",{class:"p-head"},T("h2",{},"\u7194\u7210"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),T("p",{class:"muted"},`\u71C3\u6599\u9084\u80FD\u71D2 ${Math.max(0,x.fuel-x.jobs.length)} \u500B\uFF08\u80CC\u5305\u7164\u70AD ${di(D,"coal")}\uFF1B1 \u500B\u7164\u70AD\u71D2 ${pe} \u500B\uFF09`),T("div",{class:"furnace-st"},b?`\u6B63\u5728\u71D2\uFF1A${g.name(b.in)}\uFF08\u9084\u8981 ${Math.ceil(b.left)} \u79D2\uFF0C\u6392\u968A ${x.jobs.length} \u500B\uFF09`:"\u7210\u5B50\u7A7A\u8457"),T("div",{class:"row"},T("button",{class:"btn",disabled:P?null:!0,onclick:()=>{let V=Wp(x,D,y);V&&(Tt(`\u62FF\u51FA ${V} \u500B`),Ie("smelted",V)),u.dirtyMeta=!0,wt(),de()}},`\u62FF\u51FA\u4F86\uFF08${P}\uFF09`)),w))}let bi=null,Bi=(l,x)=>{try{return JSON.parse(localStorage.getItem(l)||"null")||x}catch{return x}},Fs=()=>Qx(Bi("hw_portal_rewards",[]),Bi("hi_save",null),K),Ah='<svg viewBox="0 0 64 64" width="72" height="72" aria-hidden="true"><path d="M20 30v-8a12 12 0 0 1 24 0v8h-6v-8a6 6 0 0 0-12 0v8z" fill="#26302A"/><polygon points="12,30 52,28 54,58 10,60" fill="#E0352B"/><polygon points="12,30 52,28 50,34 14,35" fill="rgba(0,0,0,.15)"/><circle cx="32" cy="44" r="4" fill="#EFEBDD"/><rect x="30" y="44" width="4" height="9" fill="#EFEBDD"/></svg>';function Eh(){let l=K.find(P=>P.map===bi),x=Rt.ov;if(x.innerHTML="",x.hidden=!1,!l){Ne();return}let b=Object.keys(l.reward.items).map(P=>`${g.name(P)} \xD7${l.reward.items[P]}`).join("\u3001"),w=tm(l.map,K,Fs());if(!w.ok){x.append(T("div",{class:"panel start"},T("div",{class:"p-head"},T("h2",{},"\u50B3\u9001\u9580\u30FB"+l.name_zh),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),T("div",{class:"padlock",html:Ah}),T("p",{class:"big"},`\u5148\u6253\u5012 ${w.need.boss_zh} \u624D\u80FD\u9032\u5165`),T("p",{class:"muted"},`\u5F9E\u300C${w.need.name_zh}\u300D\u50B3\u9001\u9580\u9032\u53BB\uFF0C\u6253\u5012 ${w.need.boss_zh}\uFF0C\u9019\u500B\u50B3\u9001\u9580\u5C31\u6703\u6253\u958B\u3002`),T("div",{class:"row"},T("button",{class:"btn ghost",onclick:Ne},"\u77E5\u9053\u4E86"))));return}x.append(T("div",{class:"panel start"},T("div",{class:"p-head"},T("h2",{},"\u50B3\u9001\u9580\u30FB"+l.name_zh),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),T("p",{},`\u7A7F\u904E\u50B3\u9001\u9580\u5230\u52C7\u8005\u5CF6\u7684\u300C${l.name_zh}\u300D\u5192\u96AA\u3002\u6253\u5012\u90A3\u88E1\u7684 Boss\uFF0C\u56DE\u4F86\u53EF\u4EE5\u9818\uFF1A${l.reward.coins} \u91D1\u5E63\u3001${b}\u3002`),T("p",{class:"muted"},"\u4F60\u5728\u65B9\u584A\u4E16\u754C\u7684\u6771\u897F\u90FD\u6703\u81EA\u52D5\u5B58\u597D\u3002"),T("div",{class:"row"},T("button",{class:"btn big",onclick:async()=>{await ln(),u.leaving=Zx(l.map),location.href=u.leaving}},"\u9032\u5165"),T("button",{class:"btn ghost",onclick:Ne},"\u5148\u4E0D\u8981"))))}function _t(){if(!t.portals)return 0;let l;try{l=JSON.parse(localStorage.getItem("hw_portal_rewards")||"[]")}catch{l=[]}let x=Jx(l,ft);for(let b of x){let w=Kx(b,K,D,A,y);if(ft.push(b.id),!!w.ok){for(let P in w.leftovers)for(let V=0;V<w.leftovers[P];V++)bt(P,u.p.x,u.p.y+1,u.p.z);Tt(`\u5F9E${w.name_zh}\u5E36\u56DE\u4F86\uFF1A${w.coins} \u91D1\u5E63\u3001${Object.keys(w.items).map(P=>g.name(P)+" \xD7"+w.items[P]).join("\u3001")}`)}}return x.length&&(X(),wt(),u.dirtyMeta=!0,ln()),M(),x.length}let zt=null;function me(l){zt=l,l.busy=!0,Qe("trade")}function ie(){let l=zt,x=Rt.ov;if(!l)return Ne();x.innerHTML="",x.hidden=!1;let b=l.role,w=vi(),P=T("div",{class:"shop"});b.prof.offers.forEach(Y=>{let ut=Y.blueprint||Y.give,mt=!!Y.blueprint,dt=mt&&g.blueprints.find(be=>be.id===Y.blueprint),Bt=mt&&Lo(A,Y.blueprint);P.append(T("div",{class:"offer"},T("img",{src:he[ut],alt:""}),T("div",{class:"of-t"},T("b",{},mt?dt.name_zh:`${g.name(ut)}${Y.count>1?" \xD7"+Y.count:""}`),T("small",{},`${Y.price} \u91D1\u5E63${mt?"\u3000"+(dt.desc||""):""}`)),Bt?T("span",{class:"owned"},"\u5DF2\u64C1\u6709"):T("button",{class:"btn small",onclick:()=>{let be=_x(A,D,Y,y);be.ok?(gn("trade"),Ie("traded"),Ie("bought"),Tt(mt?`\u62FF\u5230 ${dt.name_zh}\uFF01`:`\u8CB7\u5230 ${g.name(ut)} \xD7${Y.count}`),u.dirtyMeta=!0,X(),wt(),ln()):Tt({coins:"\u91D1\u5E63\u4E0D\u5920\uFF0C\u53BB\u77F3\u7891\u7B54\u984C\u6216\u63A5\u82F1\u6587\u59D4\u8A17\u5427\uFF01",full:"\u80CC\u5305\u6EFF\u4E86",owned:"\u5DF2\u7D93\u6709\u4E86"}[be.reason]||"\u8CB7\u4E0D\u4E86"),ie()}},"\u8CFC\u8CB7")))});let V=T("div",{class:"quests"});b.quests.forEach(Y=>{let ut=np(it,Y,w),mt=Object.keys(Y.reward.items||{}).map(dt=>`${g.name(dt)} \xD7${Y.reward.items[dt]}`).join("\u3001");V.append(T("div",{class:"offer quest"+(ut?" locked":"")},T("div",{class:"of-t"},T("b",{},"\u82F1\u6587\u59D4\u8A17\uFF1A"+Y.title_zh),T("small",{},`${Y.desc}\uFF0C\u7B54\u5C0D ${Y.need} \u984C \u2192 ${Y.reward.coins} \u91D1\u5E63\u3001${mt}`)),ut?T("span",{class:"owned"},"\u4ECA\u5929\u5B8C\u6210\u4E86"):T("button",{class:"btn small",onclick:()=>{u.overlay="quest",Ax(Rt.ov,{quest:Y,onDone:dt=>{if(u.overlay="trade",dt>=0){let Bt=vx(it,Y,dt,w,A,D,y);if(Bt.ok){for(let be in Bt.leftovers)for(let Te=0;Te<Bt.leftovers[be];Te++)bt(be,u.p.x,u.p.y+1,u.p.z);Tt(`\u59D4\u8A17\u5B8C\u6210\uFF01 +${Bt.coins} \u91D1\u5E63\u3001${mt}`),X(),wt(),u.dirtyMeta=!0,ln(),u.stats.quests=(u.stats.quests||0)+1,Ie("quests")}else Tt(`\u7B54\u5C0D ${dt} \u984C\uFF0C\u8981 ${Y.need} \u984C\u624D\u7B97\u5B8C\u6210\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01`)}ie()}})}},"\u63A5\u59D4\u8A17")))}),x.append(T("div",{class:"panel"},T("div",{class:"p-head"},T("h2",{},`\u6751\u6C11\u30FB${b.prof.name_zh}\u3000`,T("span",{class:"coin"}),` ${A.coins}`),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),T("h3",{},"\u4EA4\u6613"),P,T("h3",{},"\u82F1\u6587\u59D4\u8A17"),T("p",{class:"muted"},"\u6BCF\u500B\u59D4\u8A17\u6BCF\u5929\u53EF\u4EE5\u9818\u4E00\u6B21\u734E\u3002"),V,T("h3",{},"\u5EFA\u7BC9\u59D4\u8A17\uFF08\u770B\u82F1\u6587\u84CB\u6771\u897F\uFF09"),Be(l,w)))}function Be(l,x){let b=T("div",{class:"quests"}),w=it.build,P=_.perDay,V=C.stats.builds||0,Y=hh(it,x),ut=dt=>Object.keys(dt.items||{}).map(Bt=>`${g.name(Bt)} \xD7${dt.items[Bt]}`).join("\u3001");if(b.append(T("p",{class:"muted"},`\u5148\u8B80\u82F1\u6587\uFF0C\u770B\u4E0D\u61C2\u518D\u6309\u5DE6\u4E0A\u89D2\u7684\u300C\u4E2D\u6587\u63D0\u793A\u300D\u3002\u4E00\u5929\u6700\u591A\u5B8C\u6210 ${P} \u500B\uFF08\u4ECA\u5929 ${Y}/${P}\uFF09\u3002`)),w){let dt=_.builds.find(Bt=>Bt.id===w.id);b.append(T("div",{class:"offer quest"},T("div",{class:"of-t"},T("b",{class:"en"},dt?dt.en:""),T("small",{},"\u6B63\u5728\u505A\u9019\u500B\u59D4\u8A17\uFF1A\u5728\u7D05\u8272\u6846\u6846\u88E1\u84CB\u597D\uFF0C\u6309\u5DE6\u4E0A\u89D2\u7684\u300C\u5B8C\u6210\u300D")),T("button",{class:"btn small ghost",onclick:()=>{tv(),ie()}},"\u653E\u68C4")))}else Y>=P?b.append(T("p",{},`\u4ECA\u5929\u5DF2\u7D93\u5B8C\u6210 ${P} \u500B\u5EFA\u7BC9\u59D4\u8A17\u4E86\uFF0C\u660E\u5929\u518D\u4F86\uFF01`)):xm(_,l.village,l.vi|0,x,V,fi,(dt=>Bt=>dt("hwbuild:"+Bt.id))($u())).forEach(dt=>b.append(T("div",{class:"offer quest"},T("div",{class:"of-t"},T("b",{class:"en"},dt.en),T("small",{},`${"\u2605".repeat(dt.lv)}\u3000\u84CB\u597D \u2192 ${dt.coins} \u91D1\u5E63\u3001${ut(dt)}`)),T("button",{class:"btn small",onclick:()=>a0(dt)},"\u63A5\u59D4\u8A17"))));let mt=[2,3].find(dt=>!uh(_,dt,V));return mt&&b.append(T("p",{class:"muted"},`\u518D\u5B8C\u6210 ${_.unlock["lv"+mt]-V} \u500B\u5EFA\u7BC9\u59D4\u8A17\uFF0C\u6703\u51FA\u73FE\u66F4\u96E3\u7684\uFF08${"\u2605".repeat(mt)}\uFF09\u3002`)),b}function ee(){let l=Rt.ov;l.innerHTML="",l.hidden=!1;let x=T("b",{},yt.rd),b=T("input",{type:"range",min:2,max:6,step:1,value:yt.rd,oninput:w=>{x.textContent=w.target.value},onchange:w=>{let P=+w.target.value;yt.setRenderDistance(P),pt.far=P*16+40,pt.updateProjectionMatrix(),Fi("hw_rd",P)}});l.append(T("div",{class:"panel"},T("div",{class:"p-head"},T("h2",{},"\u8A2D\u5B9A"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),T("label",{class:"set"},"\u8996\u91CE\u8DDD\u96E2\uFF08\u5340\u584A\uFF09",x,b),T("label",{class:"set"},"\u756B\u8CEA",T("select",{onchange:w=>{Fi("hw_gfx",w.target.value),st()}},[["low","\u7701\u96FB\uFF08iPad \u6BD4\u8F03\u9806\uFF09"],["med","\u4E00\u822C"],["high","\u6E05\u695A"]].map(([w,P])=>T("option",{value:w,selected:Xn("hw_gfx","high")===w?!0:null},P)))),T("label",{class:"set"},"\u6309\u9215\u5927\u5C0F",T("select",{onchange:w=>{Fi("hw_btn",w.target.value),st()}},[["s","\u5C0F"],["m","\u4E2D"],["l","\u5927"]].map(([w,P])=>T("option",{value:w,selected:Xn("hw_btn","m")===w?!0:null},P)))),T("label",{class:"set"},"\u5DE6\u624B\u6A21\u5F0F\uFF08\u6416\u687F\u5728\u53F3\u908A\uFF09",T("input",{type:"checkbox",checked:Xn("hw_lefty","off")==="on"?!0:null,onchange:w=>{Fi("hw_lefty",w.target.checked?"on":"off"),st()}})),T("label",{class:"set"},"\u4E0A\u4E0B\u8996\u89D2\u53CD\u8F49",T("input",{type:"checkbox",checked:Xn("hw_invert","off")==="on"?!0:null,onchange:w=>{Fi("hw_invert",w.target.checked?"on":"off"),st()}})),T("label",{class:"set"},"\u97F3\u6A02",T("input",{type:"range",min:0,max:1,step:.05,value:window.HIAudio?HIAudio.get().music:.35,oninput:w=>nh({music:+w.target.value,muted:!1})})),T("label",{class:"set"},"\u97F3\u6548",T("input",{type:"range",min:0,max:1,step:.05,value:window.HIAudio?HIAudio.get().sfx:.7,oninput:w=>{nh({sfx:+w.target.value,muted:!1}),gn("place","wood")}})),t.creative?T("label",{class:"set"},"\u5929\u6C23\uFF08\u4E0B\u96E8\u3001\u4E0B\u96EA\uFF09",T("input",{type:"checkbox",checked:Xn("hw_weather","on")!=="off"?!0:null,onchange:w=>Fi("hw_weather",w.target.checked?"on":"off")})):null,T("p",{class:"muted"},"iPad \u5EFA\u8B70 3\uFF1B\u5361\u5361\u7684\u5C31\u8ABF\u5C0F\u3002"),T("div",{class:"row"},T("button",{class:"btn ghost",onclick:Zn},"\u532F\u51FA\u4E16\u754C\uFF08\u5099\u4EFD\u6A94\uFF09"),T("label",{class:"btn ghost"},"\u532F\u5165\u4E16\u754C",T("input",{type:"file",accept:".json,application/json",hidden:!0,onchange:w=>{w.target.files[0]&&Ci(w.target.files[0])}}))),T("div",{class:"row"},T("button",{class:"btn ghost",onclick:gi},"\u91CD\u7F6E\u4E16\u754C"),t.creative?T("button",{class:"btn",onclick:()=>en("survival")},"\u56DE\u5230\u751F\u5B58\u6A21\u5F0F"):T("button",{class:"btn",onclick:An},"\u5275\u9020\u6A21\u5F0F\uFF08\u5BB6\u9577\u5BC6\u78BC\uFF09")),T("div",{class:"row"},T("button",{class:"btn ghost",onclick:$},`\u6BCF\u65E5\u5B78\u7FD2\u76EE\u6A19\uFF1A${zi()} \u984C\uFF08\u5BB6\u9577\uFF09`)),T("div",{id:"pinbox"}),T("div",{class:"row"},T("button",{class:"btn ghost",onclick:()=>{Wd(F),u.dirtyMeta=!0,Ne(),Vh(!0)}},"\u91CD\u65B0\u770B\u65B0\u624B\u6559\u5B78")),T("p",{class:"muted"},"\u91CD\u7F6E\u4E16\u754C\u6703\u6E05\u6389\u84CB\u597D\u7684\u65B9\u584A\u3001\u80CC\u5305\u548C\u4F4D\u7F6E\uFF1B\u91D1\u5E63\uFF08\u7B54\u984C\u8CFA\u7684\uFF09\u6703\u4FDD\u7559\u3002"),T("p",{},T("a",{class:"home-link",href:"../../#s/game",onclick:()=>{ln()}},"\u2190 \u56DE\u5C0F\u670B\u53CB\u5B78\u7FD2\u7AD9")),T("p",{class:"muted small"},"\u91D1\u5E63\u4F86\u6E90\uFF1A"+(j.source==="member"?"\u5B78\u7FD2\u7AD9\u5B78\u7FD2\u5E63":"\u9019\u53F0\u88DD\u7F6E\u7684\u9322\u5305")+"\u3000\u7248\u672C "+km)))}async function en(l){await ln(),Fi("hw_mode",l),u.resetting=!0,location.reload()}function An(){let l=document.getElementById("pinbox"),x=window.KSParentPin;if(l.innerHTML="",!x||!x.isSet()){l.append(T("div",{class:"pin-ask"},T("p",{},"\u5275\u9020\u6A21\u5F0F\u8981\u5BB6\u9577\u540C\u610F\u3002\u8ACB\u7238\u7238\u5ABD\u5ABD\u5148\u5230\u5B78\u7FD2\u7AD9\u7684\u300C\u5BB6\u9577\u300D\u9801\u8A2D\u5B9A\u5BB6\u9577\u5BC6\u78BC\u3002"),T("a",{class:"btn ghost",href:"../../#parent"},"\u524D\u5F80\u5BB6\u9577\u9801")));return}let b=T("input",{class:"typein",type:"password",inputmode:"numeric",pattern:"[0-9]*",maxlength:"6",autocomplete:"off",placeholder:"\u5BB6\u9577\u5BC6\u78BC","aria-label":"\u5BB6\u9577\u5BC6\u78BC"}),w=()=>{let P=Dx(x,b.value.trim());P.ok?en("creative"):(Tt(P.reason==="wrong"?"\u5BC6\u78BC\u4E0D\u5C0D":"\u9084\u6C92\u8A2D\u5B9A\u5BB6\u9577\u5BC6\u78BC"),b.value="")};b.addEventListener("keydown",P=>{P.stopPropagation(),P.key==="Enter"&&w()}),l.append(T("div",{class:"pin-ask"},T("p",{},"\u8ACB\u7238\u7238\u5ABD\u5ABD\u8F38\u5165\u5BB6\u9577\u5BC6\u78BC\uFF1A\u5275\u9020\u6A21\u5F0F\u662F\u53E6\u4E00\u500B\u4E16\u754C\uFF0C\u65B9\u584A\u7121\u9650\u3001\u4E0D\u80FD\u8CFA\u91D1\u5E63\u3002"),T("div",{class:"typerow"},b,T("button",{class:"btn",onclick:w},"\u78BA\u5B9A")))),setTimeout(()=>b.focus(),50)}async function pn(){await ln(!0);let l={};for(let x=0;x<localStorage.length;x++){let b=localStorage.key(x);/^hw_/.test(b)&&b!=="hw_mode"&&(l[b]=localStorage.getItem(b))}return{app:"hero-world",v:1,mode:n,at:new Date().toISOString(),db:await tp(""),ls:l}}async function Zn(){try{let l=new Blob([JSON.stringify(await pn())],{type:"application/json"}),x=T("a",{href:URL.createObjectURL(l),download:"\u65B9\u584A\u4E16\u754C\u5099\u4EFD_"+vi()+".json"});document.body.append(x),x.click(),setTimeout(()=>{URL.revokeObjectURL(x.href),x.remove()},1500),Tt("\u5099\u4EFD\u6A94\u4E0B\u8F09\u597D\u4E86\uFF0C\u597D\u597D\u6536\u8457")}catch(l){Tt("\u532F\u51FA\u5931\u6557\uFF1A"+l.message)}}async function Ci(l){try{let x=JSON.parse(await l.text());if(!x||x.app!=="hero-world"||!x.db||typeof x.db!="object")throw new Error("\u9019\u4E0D\u662F\u65B9\u584A\u4E16\u754C\u7684\u5099\u4EFD\u6A94");if(!confirm("\u532F\u5165\u6703\u628A\u73FE\u5728\u9019\u500B\u4E16\u754C\u63DB\u6210\u5099\u4EFD\u88E1\u7684\u4E16\u754C\uFF08\u91D1\u5E63\u4E5F\u6703\u63DB\u6210\u5099\u4EFD\u7684\uFF09\uFF0C\u78BA\u5B9A\u55CE\uFF1F"))return;u.resetting=!0,await ep([]),await el(x.db);for(let b in x.ls||{})/^hw_/.test(b)&&b!=="hw_mode"&&Fi(b,x.ls[b]);location.reload()}catch(x){u.resetting=!1,Tt("\u532F\u5165\u5931\u6557\uFF1A"+(x&&x.name==="QuotaExceededError"?"\u5132\u5B58\u7A7A\u9593\u4E0D\u5920":x.message))}}async function gi(){if(!confirm("\u78BA\u5B9A\u8981\u91CD\u7F6E\u4E16\u754C\u55CE\uFF1F\u84CB\u597D\u7684\u6771\u897F\u6703\u5168\u90E8\u6D88\u5931\uFF08\u91D1\u5E63\u548C\u6210\u5C31\u4FDD\u7559\uFF09\u3002"))return;u.resetting=!0,Fi("hw_dim","overworld");let{build:l,mathStele:x,...b}=it;try{await ep(["hw_coins","hw_portal_claimed"]),await el({hw_quests:b,hw_ach:{stats:{},done:C.done}})}catch(w){console.warn(w)}location.reload()}function Qe(l){document.pointerLockElement&&document.exitPointerLock(),u.overlay=l,ai(),Ie("open:"+l,1),l==="inv"?(Pt=-1,Xt=null,Ke()):l==="shop"?Ze():l==="set"?ee():l==="furnace"?de():l==="portal"?Eh():l==="trade"?ie():l==="chest"?(Xt=null,ne()):l==="map"?zh():l==="ach"?iv():l==="quests"?dv():l==="book"?(jo=null,Zo()):l==="petname"?$_():l==="quiz"?wx(Rt.ov,{left:()=>ju(it,vi()),onAnswer:()=>(Ie("stele_answers"),Yu(it,vi())),onReward:x=>{si(A,x),X(),u.dirtyMeta=!0,ln()},onClose:()=>{u.overlay=null}}):l==="math"&&Px(Rt.ov,{left:()=>ju(it,vi()),onAnswer:(x,b)=>{let w=Yu(it,vi())?b:0;return w&&(si(A,w),X()),u.dirtyMeta=!0,ln(),w},onClose:()=>{u.overlay=null}})}function Ne(){if(J.panel){try{J.ws=J.panel.program().ws||J.ws}catch{}J.panel.dispose(),J.panel=null,J.ex=null}if(u.overlay==="book")try{speechSynthesis.cancel()}catch{}Rt.ov.hidden=!0,Rt.ov.innerHTML="",u.overlay=null,zt&&(zt.busy=!1,zt=null)}let Os=()=>{Rt.btnSnd.textContent=ol()?"\u{1F507}":"\u{1F50A}"};Rt.btnSnd.onclick=()=>{th(),Pp(),Os()},["pointerdown","keydown"].forEach(l=>addEventListener(l,()=>th(),{capture:!0,once:!0})),Os(),Rt.btnInv.onclick=()=>u.overlay==="inv"?Ne():Qe("inv"),Rt.btnShop.onclick=()=>u.overlay==="shop"?Ne():Qe("shop"),Rt.btnSet.onclick=()=>u.overlay==="set"?Ne():Qe("set"),Rt.btnView.onclick=()=>Vi(),Rt.bRide.onclick=()=>$o(),Rt.bMap.onclick=()=>u.overlay==="map"?Ne():Qe("map"),Rt.restOk.onclick=()=>{Rt.rest.hidden=!0},Rt.bQuest.onclick=()=>u.overlay==="quests"?Ne():Qe("quests"),Rt.bAch.onclick=()=>u.overlay==="ach"?Ne():Qe("ach");function Vi(){u.view=u.view==="fp"?"tp":"fp",Tt(u.view==="fp"?"\u7B2C\u4E00\u4EBA\u7A31":"\u7B2C\u4E09\u4EBA\u7A31")}function sn(){u.ride||(u.fly=!u.fly,u.v.y=0,Rt.root.classList.toggle("flying",u.fly),Tt(u.fly?"\u98DB\u884C\uFF1A\u958B\uFF08\u8DF3\uFF1D\u4E0A\u5347\u3001\u4E0B\uFF1D\u4E0B\u964D\uFF09":"\u98DB\u884C\uFF1A\u95DC"))}let je=new ct;function In(){let l=Math.cos(u.pitch);return{x:-Math.sin(u.yaw)*l,y:Math.sin(u.pitch),z:-Math.cos(u.yaw)*l}}let ri=()=>({x:u.p.x,y:u.p.y+1.62+u.eyeOff+(u.ride?R_[u.ride.kind]:0),z:u.p.z}),dl=l=>l&&!g.flat.liquid[l],oi=l=>g.flat.boxes[l]||(g.flat.shape[l]===4?C_:g.flat.shape[l]===8?I_:null),Ss=re("scaffold"),Nm=re("door_open"),Um=l=>{let x=Math.floor(l.x),b=Math.floor(l.y),w=Math.floor(l.z);return g.flat.climb[yt.get(x,b,w)]===2?(P,V,Y)=>P===x&&V===b&&Y===w?0:yt.get(P,V,Y):jn},Ur=(l,x,b)=>yt.get(l,x,b)===Ss,Fm=(l,x,b)=>{let w=yt.get(l,x,b);return g.flat.solid[w]===1||w===Nm},pl=(l,x,b)=>fh(Ur,Fm,l,x,b),Om=`\u9DF9\u67B6\u8981\u5F9E\u5730\u4E0A\u5F80\u4E0A\u84CB\uFF0C\u5F80\u65C1\u908A\u6700\u591A\u4F38 ${6} \u683C\uFF0C\u518D\u9060\u5C31\u8981\u52A0\u4E00\u6839\u67F1\u5B50`;function zm(){for(let l of[.1,-.05]){let x=[Math.floor(u.p.x),Math.floor(u.p.y+l),Math.floor(u.p.z)];if(Ur(...x))return x}return null}function Bm(l){if(l&&(l.n!==Ss||l.face[1]===-1))return null;let x=zm(),b=u.lastRay&&u.lastRay.d,w=(V,Y,ut)=>{let mt=yt.get(V,Y,ut);return Y<64&&(!mt||g.flat.liquid[mt])};if(x&&b&&!(l&&b.y<-.985)&&(!l||!Ur(l.x,l.y+1,l.z))){let[V,Y,ut]=l?[l.x,l.y,l.z]:x,mt=Math.abs(b.x)>Math.abs(b.z)?Math.sign(b.x):0,dt=mt?0:Math.sign(b.z)||1;for(let Bt=0;Bt<=12&&Ur(V,Y,ut);Bt++)V+=mt,ut+=dt;return w(V,Y,ut)?pl(V,Y,ut)?{x:V,y:Y,z:ut}:{why:Om}:{why:"\u524D\u9762\u64CB\u4F4F\u4E86"}}if(!l)return null;let P=l.y;for(;P<l.y+16&&Ur(l.x,P+1,l.z);)P++;return w(l.x,P+1,l.z)?{x:l.x,y:P+1,z:l.z}:{why:"\u9019\u6839\u9DF9\u67B6\u4E0A\u9762\u653E\u4E0D\u4E0B\u4E86"}}function Vm(l){let x=f_(Ur,Fm,l.map(([b,w,P,V])=>[b,w,P,V===Ss,g.flat.solid[V]===1||V===Nm]));for(let[b,w,P]of x)yt.set(b,w,P,0),Q.sendBlock(b,w,P,0),t.drops&&bt("scaffold",b+.5,w+.4,P+.5);return x.length&&(u.dirtyMeta=!0),x.length}function Mi(l,x,b){if(l==="screen"){je.set(x/innerWidth*2-1,-(b/innerHeight)*2+1,.5).unproject(pt).sub(pt.position).normalize();let Y=pt.position,ut=u.view==="tp"?Y.distanceTo(new ct(u.p.x,u.p.y+1.62,u.p.z)):0,mt={x:Y.x,y:Y.y,z:Y.z},dt={x:je.x,y:je.y,z:je.z};u.lastRay={o:mt,d:dt};let Bt=Co(mt,dt,Mh+1+ut,Um(mt),dl,oi);return Bt&&(Bt.at={x:mt.x+dt.x*Bt.dist,y:mt.y+dt.y*Bt.dist,z:mt.z+dt.z*Bt.dist}),Bt}let w=ri(),P=In();u.lastRay={o:w,d:P};let V=Co(w,P,Mh,Um(w),dl,oi);return V&&(V.at={x:w.x+P.x*V.dist,y:w.y+P.y*V.dist,z:w.z+P.z*V.dist}),V}function ai(){u.mining.active=!1,u.mining.k="",u.mining.t=0,Ee.visible=!1}function P_(l,x,b){gn("door");let w=g.get(yt.get(l,x,b)),P=g.get(w.openAs||w.closeAs);if(!P)return;let V=ut=>{let mt=g.get(ut);return mt&&mt.interact==="door"},Y=x;for(;V(yt.get(l,Y-1,b));)Y--;for(let ut=Y;V(yt.get(l,ut,b));ut++)yt.set(l,ut,b,P.n);u.dirtyMeta=!0}let Hm=()=>{let l=D.slots[u.sel];return l?g.toolOf(l.id):null};function L_(l){let x=l.n,b=t.creative?{time:t.breakTime,harvest:!1,usesTool:!1,creative:!0}:Fo(g.get(x),Hm());if(!yt.set(l.x,l.y,l.z,0))return;Q.sendBlock(l.x,l.y,l.z,0);let w=l.x+","+l.y+","+l.z,P=g.get(x);if(xt[w]){if(t.drops){for(let dt of xt[w].slots)if(dt)for(let Bt=0;Bt<dt.count;Bt++)bt(dt.id,l.x+.5,l.y+.4,l.z+.5)}delete xt[w]}if(P&&P.crop){if(delete Dt[w],t.drops)for(let dt of Sp(P.stage|0))for(let Bt=0;Bt<dt.n;Bt++)bt(dt.id,l.x+.5,l.y+.3,l.z+.5);u.stats.harvested=(u.stats.harvested||0)+(P.stage===3?1:0),P.stage===3&&Ie("harvested"),u.dirtyMeta=!0;return}let V=b.harvest?g.dropOf(x):null;if(V&&bt(V,l.x+.5,l.y+.4,l.z+.5),t.drops&&P.pattern==="leaves"&&Math.random()<(f.appleChance||.1)?bt("apple",l.x+.5,l.y+.4,l.z+.5):!b.harvest&&!b.creative&&Tt(`${g.name(x)}\u8981\u7528\u66F4\u597D\u7684\u5DE5\u5177\u6316\uFF0C\u624D\u6703\u6389\u6771\u897F`),P.id==="bamboo")for(let dt=l.y+1;yt.get(l.x,dt,l.z)===x;dt++)yt.set(l.x,dt,l.z,0),t.drops&&bt(P.id,l.x+.5,dt+.4,l.z+.5);let Y=yt.get(l.x,l.y+1,l.z);if(g.flat.plant[Y]){delete Dt[l.x+","+(l.y+1)+","+l.z],yt.set(l.x,l.y+1,l.z,0);let dt=t.drops&&g.dropOf(Y);dt&&bt(dt,l.x+.5,l.y+1.3,l.z+.5)}let ut=[[l.x,l.y,l.z,x]];if(g.get(x).interact==="door")for(let dt of[-1,1]){let Bt=yt.get(l.x,l.y+dt,l.z);g.get(Bt)&&g.get(Bt).interact==="door"&&(yt.set(l.x,l.y+dt,l.z,0),ut.push([l.x,l.y+dt,l.z,Bt]))}Vm(ut);let mt=l.x+","+l.y+","+l.z;if(u.bed&&u.bed.x===l.x&&u.bed.y===l.y&&u.bed.z===l.z&&(u.bed=null,Tt("\u5E8A\u62C6\u6389\u4E86\uFF0C\u91CD\u751F\u9EDE\u6539\u56DE\u51FA\u751F\u9EDE")),nt[mt]){let dt=Xp(nt[mt]);for(let Bt in dt)for(let be=0;be<dt[Bt];be++)bt(Bt,l.x+.5,l.y+.4,l.z+.5);delete nt[mt]}if(b.usesTool){let dt=fr(D,u.sel,g);dt.broke&&Tt(`\u4F60\u7684${g.name(dt.id)}\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01`),wt()}u.dirtyMeta=!0,u.stats.mined++,gn("break",hr(P)),Ie("mined"),Ie("mine:"+(P.pattern==="log"?"wood":P.id))}function Fr(l){let x=D.slots[u.sel],b=x&&g.get(x.id);if(b&&b.food)return t.damage?(Tp(vt,b.food,20)?(gn("eat"),ii(D,u.sel,1),G(),wt(),u.dirtyMeta=!0,Tt(`\u5403\u4E86${b.name_zh}\uFF0C\u597D\u98FD\uFF01`),u.stats.ate=(u.stats.ate||0)+1):Tt("\u73FE\u5728\u4E0D\u9913"),!0):(Tt("\u5275\u9020\u6A21\u5F0F\u4E0D\u6703\u9913"),!0);if(b&&b.id==="shadow_flint"){if(!t.portals)return Tt("\u5275\u9020\u6A21\u5F0F\u4E0D\u80FD\u958B\u6697\u5F71\u50B3\u9001\u9580"),!0;let Vt=g.num("dark_crystal"),ge=l&&l.n===Vt?Fd((rn,zn,Pi)=>yt.get(rn,zn,Pi),l.x,l.y,l.z,Vt):null;if(!ge)return Tt("\u5148\u7528 10 \u500B\u6697\u6676\u6392\u4E00\u500B\u6846\uFF08\u88E1\u9762\u7A7A 2 \u683C\u5BEC\u30013 \u683C\u9AD8\uFF09\uFF0C\u518D\u5C0D\u8457\u6846\u9EDE\u706B\u7A2E"),!1;let nn=g.num("shadow_portal");for(let rn of ge)yt.set(rn[0],rn[1],rn[2],nn);return Ie("portal_lit"),ii(D,u.sel,1),wt(),u.dirtyMeta=!0,Tt(e==="shadow"?"\u50B3\u9001\u9580\u4EAE\u4E86\uFF01\u8D70\u9032\u53BB\u5C31\u80FD\u56DE\u5BB6":"\u6697\u5F71\u50B3\u9001\u9580\u4EAE\u4E86\uFF01\u8D70\u9032\u53BB\u5C31\u80FD\u5230\u6697\u5F71\u754C"),!0}if(b&&b.id==="fishing_rod")return u.fish?Z_():j_(),!0;if(b&&b.id==="bow")return Uh(),!0;if(b&&b.id==="book")return Qe("book"),!0;if(b&&b.id==="robot")return Xm(l),!0;if(b&&b.place==="boat"){if(u.ride)return Tt("\u5148\u4E0B\u4F86\u518D\u653E"),!0;let Vt=u.lastRay,ge=Vt&&Co(Vt.o,Vt.d,Mh+1,jn,rn=>g.flat.liquid[rn]||g.flat.solid[rn]);if(!ge||!g.flat.liquid[ge.n]||yt.get(ge.x,ge.y+1,ge.z))return Tt("\u8239\u8981\u653E\u5728\u6C34\u9762\u4E0A"),!1;u.p={x:ge.x+.5,y:ge.y+1-.15,z:ge.z+.5};let nn=ml("boat",u.p,u.yaw,{y:ge.y+1});return t.consume&&ii(D,u.sel,1),wt(),Gr("boat",{y:ge.y+1,veh:nn}),!0}if(b&&b.place==="minecart"){if(u.ride)return Tt("\u5148\u4E0B\u4F86\u518D\u653E"),!0;let Vt=l&&g.get(l.n);if(!Vt||!Vt.rail)return Tt("\u7926\u8ECA\u8981\u653E\u5728\u9435\u8ECC\u4E0A"),!1;let ge=Td(Vt.rail,l.x,l.y,l.z,-Math.sin(u.yaw),-Math.cos(u.yaw),zn=>!!qa(Oi,l.x,l.y,l.z,zn,Vt.rail)),nn=ku(ge),rn=ml("minecart",{x:nn.x,y:nn.y+.05,z:nn.z},nn.yaw,{st:ge});return t.consume&&ii(D,u.sel,1),wt(),Gr("minecart",{st:ge,veh:rn}),!0}if(b&&b.place==="sled"){if(u.ride)return Tt("\u5148\u4E0B\u4F86\u518D\u653E"),!0;let Vt=l&&(g.flat.plant[l.n]?{x:l.x+.5,y:l.y,z:l.z+.5}:l.face[1]===1&&g.flat.solid[l.n]?{x:l.x+.5,y:l.y+1,z:l.z+.5}:null);if(!Vt||!Sd(Vt,Ut)||g.flat.liquid[yt.get(l.x,Vt.y,l.z)])return Tt("\u96EA\u6A47\u8981\u653E\u5728\u5E73\u5E73\u7684\u5730\u4E0A"),!1;let ge=ml("sled",Vt,u.yaw);return t.consume&&ii(D,u.sel,1),wt(),gl(ge),!0}if(b&&b.id==="scaffold"){let Vt=Bm(l);if(Vt&&(Vt.why||!yt.set(Vt.x,Vt.y,Vt.z,Ss)))return Tt(Vt.why||"\u653E\u4E0D\u4E0B"),!1;if(Vt)return Q.sendBlock(Vt.x,Vt.y,Vt.z,Ss),gn("place","wood"),t.consume&&ii(D,u.sel,1),u.dirtyMeta=!0,wt(),u.stats.placed++,B(Vt.x,Vt.y,Vt.z,"scaffold"),!u.scafTip&&!zm()&&(u.scafTip=!0,Tt("\u722C\u4E0A\u9DF9\u67B6\u4EE5\u5F8C\u5F80\u5916\u770B\u8457\u9EDE\uFF0C\u5C31\u6703\u5F80\u65C1\u908A\u4F38\u51FA\u53BB")),!0}if(!l)return!1;let w=g.get(l.n);if(w&&w.interact==="chest"){if(gn("chest"),Pe=l.x+","+l.y+","+l.z,w.id==="loot_chest"&&!xt[Pe]){let Vt=L.ruins&&L.ruins.at(l.x,l.z);xt[Pe]=_y(ja,(c.loot||{})[Vt?Vt.kind:"forest_ruins"],xy(l.x,l.y,l.z),y),Ie("loot"),Tt("\u627E\u5230\u907A\u8DE1\u7684\u5BF6\u7BB1\u4E86\uFF01"),u.dirtyMeta=!0}return Qe("chest"),!0}let P=b&&g.toolOf(x.id);if(P&&P.type==="hoe"&&Mp(w.id,!yt.get(l.x,l.y+1,l.z)||g.flat.plant[yt.get(l.x,l.y+1,l.z)])){if(yt.set(l.x,l.y+1,l.z,0),yt.set(l.x,l.y,l.z,g.num("farmland")),t.consume){let Vt=fr(D,u.sel,g);Vt.broke&&Tt(`\u4F60\u7684${g.name(Vt.id)}\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01`)}return wt(),u.dirtyMeta=!0,!0}if(b&&b.place==="crop")return w.id!=="farmland"||l.face[1]!==1||yt.get(l.x,l.y+1,l.z)?(Tt("\u7A2E\u5B50\u8981\u7A2E\u5728\u8015\u5730\u4E0A\uFF08\u5148\u7528\u92E4\u982D\u92E4\u5730\uFF09"),!1):(yt.set(l.x,l.y+1,l.z,g.num("wheat_0")),Dt[l.x+","+(l.y+1)+","+l.z]={t:Date.now(),wet:wp(jn,Vt=>g.flat.liquid[Vt]===1,l.x,l.y,l.z)},t.consume&&ii(D,u.sel,1),wt(),u.dirtyMeta=!0,u.stats.planted=(u.stats.planted||0)+1,!0);let V=g.get(l.n);if(V&&V.interact==="riddle")return cv(l),!0;if(V&&V.interact==="quiz")return t.coins?(Qe("quiz"),!0):(Tt("\u5275\u9020\u6A21\u5F0F\u4E0D\u80FD\u8CFA\u91D1\u5E63\uFF0C\u56DE\u751F\u5B58\u6A21\u5F0F\u518D\u4F86\u7B54\u984C\u5427"),!0);if(V&&V.interact==="math")return Qe("math"),!0;let Y=D.slots[u.sel]&&g.get(D.slots[u.sel].id).placeable;if(V&&V.interact==="door")return P_(l.x,l.y,l.z),!0;if(V&&V.interact==="portal"&&!Y&&!t.portals)return Tt("\u5275\u9020\u6A21\u5F0F\u4E0D\u80FD\u9032\u50B3\u9001\u9580"),!0;if(V&&V.interact==="portal"&&!Y)return bi=V.portal,Qe("portal"),!0;if(V&&V.interact==="bed"&&!Y&&e==="shadow")return Tt("\u6697\u5F71\u754C\u7761\u4E0D\u8457\uFF0C\u5E8A\u53EA\u80FD\u5728\u539F\u672C\u7684\u4E16\u754C\u8A2D\u91CD\u751F\u9EDE"),!0;if(V&&V.interact==="bed"&&!Y)return u.bed={x:l.x,y:l.y,z:l.z},u.dirtyMeta=!0,Ie("bed"),Tt("\u91CD\u751F\u9EDE\u8A2D\u597D\u4E86\uFF1A\u6688\u5012\u6703\u56DE\u5230\u9019\u5F35\u5E8A"),!0;if(V&&V.interact==="craft"&&!Y)return Qe("inv"),!0;if(V&&V.interact==="furnace"&&!Y)return Cn=l.x+","+l.y+","+l.z,Qe("furnace"),!0;let ut=D.slots[u.sel];if(!ut)return Tt("\u5FEB\u6377\u5217\u9019\u683C\u662F\u7A7A\u7684"),!1;let mt=g.get(ut.id);if(!mt||!mt.placeable)return Tt(`${g.name(ut.id)} \u4E0D\u80FD\u653E`),!1;if(mt.place==="slab"&&mt.fullAs&&l.n===mt.n&&l.face[1]===1&&yt.set(l.x,l.y,l.z,g.num(mt.fullAs)))return t.consume&&ii(D,u.sel,1),wt(),u.stats.placed++,u.dirtyMeta=!0,!0;let dt=g.flat.plant[l.n]&&!g.flat.plant[mt.n],Bt=dt?l.x:l.x+l.face[0],be=dt?l.y:l.y+l.face[1],Te=dt?l.z:l.z+l.face[2];if(be<0||be>=64)return!1;let ke=yt.get(Bt,be,Te);if(ke&&!g.flat.liquid[ke]&&!(dt&&g.flat.plant[ke]))return!1;let Ye=.6/2;if(mt.solid&&Bt+1>u.p.x-Ye&&Bt<u.p.x+Ye&&Te+1>u.p.z-Ye&&Te<u.p.z+Ye&&be+1>u.p.y&&be<u.p.y+1.8)return!1;if(g.flat.plant[mt.n]&&!g.flat.solid[yt.get(Bt,be-1,Te)])return Tt(`${mt.name_zh}\u8981\u7A2E\u5728\u5730\u4E0A`),!1;if(mt.id==="scaffold"&&!pl(Bt,be,Te))return Tt(Om),!1;let xn=mt.n;if(mt.place==="slab"){let Vt=l.at?l.at.y-Math.floor(l.at.y):0;(l.face[1]===-1||l.face[1]===0&&Vt>.5)&&g.get(mt.id+"_top")&&(xn=g.num(mt.id+"_top"))}else if(mt.place==="stairs"){let Vt=-Math.sin(u.yaw),ge=-Math.cos(u.yaw),nn=Math.abs(Vt)>Math.abs(ge)?Vt>0?1:3:ge>0?2:0,rn=g.get(mt.id+["","_e","_s","_w"][nn]);rn&&(xn=rn.n)}let Re=null;if(mt.place==="rail"){if(!g.flat.solid[yt.get(Bt,be-1,Te)])return Tt("\u9435\u8ECC\u8981\u653E\u5728\u5730\u4E0A"),!1;let Vt=-Math.sin(u.yaw),ge=-Math.cos(u.yaw),nn=Du(Oi,Bt,be,Te,!!mt.powered,Math.abs(Vt)>Math.abs(ge)?"e":"n");xn=g.num(Xa(!!mt.powered,nn.shape)),Re=nn.updates}if(!yt.set(Bt,be,Te,xn))return!1;if(Q.sendBlock(Bt,be,Te,xn),Re)for(let[Vt,ge,nn,rn]of Re){let zn=Oi(Vt,ge,nn);zn&&yt.set(Vt,ge,nn,g.num(Xa(zn.powered,rn)))}return gn("place",hr(mt)),mt.interact==="door"&&!yt.get(Bt,be+1,Te)&&yt.set(Bt,be+1,Te,mt.n),t.consume&&ii(D,u.sel,1),u.dirtyMeta=!0,wt(),u.stats.placed++,B(Bt,be,Te,mt.id),!0}let Ho={},Or=l=>Ho[l]||(Ho[l]=(()=>{let x=new Bn({color:l});return x.userData.base=new De(l),x})());function D_(l){let x=new vn,b=(w,P,V,Y,ut,mt,dt)=>{let Bt=new qe(new on(w,P,V),Or(Y));Bt.position.set(ut,mt,dt),x.add(Bt)};if(l==="boat"){b(.9,.08,1.5,"#8C6640",0,.04,0);for(let w of[-1,1])b(.08,.3,1.5,"#A97E4E",w*.45,.19,0),b(.9,.3,.08,"#A97E4E",0,.19,w*.75);b(.9,.06,.25,"#C49A63",0,.25,.1)}else if(l==="sled"){for(let w of[-.5,-.1,.3])b(.7,.07,.34,"#C0473B",0,.25,w+.1);for(let w of[-1,1])b(.07,.06,1.5,"#8C6640",w*.28,.03,0),b(.07,.22,.07,"#8C6640",w*.28,.14,.45),b(.07,.22,.07,"#8C6640",w*.28,.14,-.35),b(.07,.3,.07,"#8C6640",w*.28,.16,-.74);b(.64,.06,.07,"#8C6640",0,.32,-.74)}else{b(.9,.08,1.1,"#5E6660",0,.12,0);for(let w of[-1,1])b(.08,.45,1.1,"#8C8A84",w*.45,.35,0),b(.9,.45,.08,"#8C8A84",0,.35,w*.55),b(.06,.18,.18,"#26302A",w*.47,.1,.35),b(.06,.18,.18,"#26302A",w*.47,.1,-.35)}return x}u.vehicles=[];function ml(l,x,b,w){let P=D_(l);P.rotation.order="YXZ",P.position.set(x.x,x.y,x.z),P.rotation.y=b,gt.add(P);let V=Object.assign({kind:l,p:{x:x.x,y:x.y,z:x.z},yaw:b,obj:P,hits:0},w);return V.m={kind:"vehicle",veh:V,id:-2},u.vehicles.push(V),V}function gl(l){u.ride||u.dead||(u.p={x:l.p.x,y:l.p.y,z:l.p.z},l.kind==="boat"?Gr("boat",{y:l.y,veh:l}):l.kind==="sled"?Gr("sled",{veh:l,surf:null}):(l.st.v=0,Gr("minecart",{st:l.st,veh:l})))}function Th(l){if(!(u.ride&&u.ride.veh===l)){if(l.hits++,l.hits<2){Tt("\u518D\u6253\u4E00\u4E0B\u5C31\u80FD\u6536\u8D77\u4F86"),l.obj.position.y=l.p.y+.15,setTimeout(()=>{l.obj.position.y=l.p.y},120);return}u.vehicles.splice(u.vehicles.indexOf(l),1),gt.remove(l.obj),bt(l.kind,l.p.x,l.p.y+.5,l.p.z),u.dirtyMeta=!0,Tt({boat:"\u8239",minecart:"\u7926\u8ECA",sled:"\u96EA\u6A47"}[l.kind]+"\u6536\u8D77\u4F86\u4E86")}}let qn=gh(Xn(ss.default.KEY,null)),J=Object.assign(Sm(S.bot,g,qn.caps.bag),{obj:null,r:null,vis:null,run:null,anim:null,panel:null,ws:null,m:{kind:"robot",id:-3}});J.outMain=J.out,e==="shadow"&&(J.out=yh(S.botS&&S.botS.out));let k_=()=>Object.assign({hw_bot:{given:J.given,out:e==="overworld"?J.out:J.outMain,bag:xh(J.bag),name:J.name,flag:J.flag}},e==="shadow"?{hw_bot_s:{out:J.out}}:{}),Pn=()=>J.name||mh;function N_(l,x,b,w){let P=yt.get(l,x,b);if(!yt.set(l,x,b,w))return;if(Q.sendBlock(l,x,b,w),u.dirtyMeta=!0,w){if(gn("place",hr(g.get(w))),w===Ss&&!pl(l,x,b)){yt.set(l,x,b,0),t.drops&&bt("scaffold",l+.5,x+.4,b+.5);return}B(l,x,b,g.get(w).id);return}gn("break",hr(g.get(P))),delete Dt[l+","+x+","+b],Vm([[l,x,b,P]]);let V=yt.get(l,x+1,b);if(g.flat.plant[V]){delete Dt[l+","+(x+1)+","+b],yt.set(l,x+1,b,0);let Y=t.drops&&g.dropOf(V);Y&&bt(Y,l+.5,x+1.3,b+.5)}}function U_(l){for(let x=u.drops.length-1;x>=0;x--){let b=u.drops[x];Math.floor(b.p.x)!==l.x||Math.floor(b.p.z)!==l.z||Math.abs(b.p.y-l.y)>1.2||wn(J.bag,b.id,1,y)||(gt.remove(b.s),u.drops.splice(x,1))}}let Go={reg:g,get:jn,set:N_,ready:(l,x)=>yt.ready(l,x),player:()=>u.p,spawn:se,bag:J.bag,caps:qn.caps,creative:t.creative,pickup:U_,WH:64,pw:.6,ph:1.8,flag:e==="overworld"?J.flag:null},os=Rm(Go),Rh=()=>J.stepS||(Sh?.1:bm)/(qn.caps.speed||1);function Wo(){if(!J.out){J.obj&&gt.remove(J.obj),J.obj=null,J.r=null;return}J.r={...J.out},J.obj||(J.obj=v_({name:Pn()}),gt.add(J.obj)),vh(J.obj,!!qn.caps.hat),J.vis={x:J.r.x+.5,y:J.r.y,z:J.r.z+.5,yaw:Im(J.r.d)},Wm(0)}function Gm(){J.flagObj&&gt.remove(J.flagObj),J.flagObj=null,Go.flag=e==="overworld"?J.flag:null,Go.flag&&(J.flagObj=b_(),J.flagObj.position.set(J.flag[0]+.5,J.flag[1],J.flag[2]+.5),gt.add(J.flagObj))}function F_(){J.flag=[Math.floor(u.p.x),Math.floor(u.p.y+.01),Math.floor(u.p.z)],Gm(),u.dirtyMeta=!0,ln(),Tt("\u{1F6A9} \u65D7\u5B50\u63D2\u597D\u4E86\uFF01\u300C\u5230\u65D7\u5B50\u4E86\u300D\u5C31\u662F\u8D70\u5230\u9019\u4E00\u683C")}function Wm(l){let x=J.vis,b=J.r,w=l?1-Math.exp(-14*l):1,P=Im(b.d);x.x+=(b.x+.5-x.x)*w,x.y+=(b.y-x.y)*w,x.z+=(b.z+.5-x.z)*w,x.yaw+=Math.atan2(Math.sin(P-x.yaw),Math.cos(P-x.yaw))*w,J.obj.position.set(x.x,x.y,x.z),J.obj.rotation.y=x.yaw}function Xo(){if(qn=gh(Xn(ss.default.KEY,null)),Go.caps=qn.caps,wm(J.bag,qn.caps.bag),J.obj&&vh(J.obj,!!qn.caps.hat),!(J.given||!qn.ok)){if(wn(D,"robot",1,y)){Tt("\u6A5F\u5668\u4EBA\u5C0F\u65B9\u60F3\u4F86\uFF0C\u53EF\u662F\u80CC\u5305\u6EFF\u4E86\uFF01\u7A7A\u51FA\u4E00\u683C\u518D\u56DE\u4F86");return}J.given=!0,wt(),u.dirtyMeta=!0,ln(),Tt("\u6A5F\u5668\u4EBA\u5C0F\u65B9\u4F86\u4E86\uFF01\u62FF\u8457\u5B83\u9EDE\u5730\u9762\u653E\u51FA\u4F86")}}function Xm(l){if(J.r){Tt(Pn()+"\u5DF2\u7D93\u5728\u5916\u9762\u4E86");return}let x=l?l.x+l.face[0]:0,b=l?l.y+l.face[1]:0,w=l?l.z+l.face[2]:0;if(!l||os.inBounds(x,b,w)!==!0||os.solid(os.get(x,b,w))||os.liquid(os.get(x,b,w))||!os.solid(os.get(x,b-1,w))){Tt("\u62FF\u8457\u5C0F\u65B9\u9EDE\u5730\u9762\uFF0C\u653E\u5728\u7A7A\u7A7A\u7684\u5730\u4E0A");return}ii(D,u.sel,1),wt(),J.out={x,y:b,z:w,d:_h(u.yaw)},Wo(),u.dirtyMeta=!0,ln(),Br()}let Ch=null;function O_(){let l="?v="+(window.AILAB_V=window.AILAB_V||fE),x=(b,w)=>()=>w()?0:new Promise((P,V)=>{let Y=document.createElement("script");Y.src=b+l,Y.onload=P,Y.onerror=()=>V(new Error("load "+b)),document.head.append(Y)});return Ch||(Ch=Promise.resolve().then(x("../../ailab/ailab-core.js",()=>window.AILab)).then(x("../../ailab/panel.js",()=>window.AILabPanel)).catch(b=>{throw Ch=null,b}))}let Ii=(l,x)=>T("button",{type:"button",class:"alp-btn",onclick:x},l);function zr(){if(!J.ex)return;let l=D.slots[u.sel],x=l&&g.get(l.id),b=J.bag.slots.filter(Boolean);J.ex.bag.textContent=`${Pn()}\u7684\u80CC\u5305\uFF08${b.length}/${J.bag.slots.length} \u683C\uFF09\uFF1A`+(b.length?b.map(w=>`${g.name(w.id)} \xD7${w.count}`).join("\u3001"):"\u7A7A\u7A7A\u7684"),J.ex.give.textContent=x&&x.id!=="robot"?`\u628A\u624B\u4E0A\u7684${x.name_zh} \xD7${l.count}\u7D66${Pn()}`:`\u628A\u624B\u4E0A\u7684\u6771\u897F\u7D66${Pn()}`}function z_(){if(t.creative)return vp(g).map(x=>[g.name(x),x]);let l=[];return J.bag.slots.forEach(x=>{x&&g.get(x.id).placeable&&!l.some(b=>b[1]===x.id)&&l.push([g.name(x.id),x.id])}),l}function Br(){if(!J.r)return;document.pointerLockElement&&document.exitPointerLock(),u.overlay&&u.overlay!=="robot"&&Ne(),ai(),u.overlay="robot";let l=Rt.ov;l.innerHTML="",l.hidden=!1;let x=T("div",{class:"panel robot",style:"width:min(1100px,100%);height:calc(100vh - 32px);max-height:none;padding:8px;overflow:hidden;display:flex;flex-direction:column;user-select:none;-webkit-user-select:none"},T("p",{class:"muted"},"\u7A4D\u6728\u8F09\u5165\u4E2D\u2026"));l.append(x),O_().then(()=>{if(u.overlay!=="robot"||J.panel)return;x.innerHTML="",J.ex={bag:T("b",{style:"flex-basis:100%"}),give:Ii("",$m),name:T("span",{style:"display:contents"})},qn.caps.name&&J.ex.name.append(Ii("\u270F\uFE0F \u53D6\u540D\u5B57",qm));let b=Mm(qn),w=b.includes("bot_at_goal")&&e==="overworld"?Ii("\u{1F6A9} \u5728\u9019\u88E1\u63D2\u65D7\u5B50",F_):null,P=qn.caps.stepBtn?Ii("\u23ED \u4E00\u6B65\u4E00\u6B65",Jm):null;P&&(P.dataset.act="bot-step");let V=T("div",{style:"display:flex;flex-wrap:wrap;align-items:center;gap:6px;flex-basis:100%"},J.ex.bag,P,J.ex.give,Ii("\u5168\u90E8\u62FF\u56DE\u4F86",Ym),J.ex.name,w,Ii("\u{1F4CD} \u53EB"+Pn()+"\u56DE\u4F86",Ph),Ii("\u6536\u56DE"+Pn(),jm),Ii("\u95DC\u9589",Ne));J.panel=window.AILabPanel.create(x,{toolbox:b,allowed:b,choices:z_,workspace:J.ws,from:"game",onRun:Zm,onStop:()=>Vr(),extra:V,digUD:!!qn.caps.digUD,placeUp:!!qn.caps.placeUp}),zr(),J.run&&J.panel.running(!0)},()=>{u.overlay==="robot"&&(x.innerHTML="",x.append(T("p",{},"\u7A4D\u6728\u9762\u677F\u8F09\u4E0D\u51FA\u4F86\uFF08\u8981\u9023\u4E0A\u7DB2\u8DEF\uFF09\uFF0C\u7B49\u4E00\u4E0B\u518D\u8A66\u8A66"),T("div",{class:"row"},Ii("\u91CD\u8A66",Br),Ii("\u95DC\u9589",Ne))))})}function qm(){let l=T("input",{class:"alp-in",type:"text",maxlength:String(hl),autocomplete:"off",value:J.name,placeholder:mh,"aria-label":"\u6A5F\u5668\u4EBA\u7684\u540D\u5B57"}),x=()=>{J.name=Oo(l.value).slice(0,hl),J.obj&&Pm(J.obj,Pn()),u.dirtyMeta=!0,ln(),Tt(`\u6A5F\u5668\u4EBA\u7684\u540D\u5B57\u53EB\u300C${Pn()}\u300D\u4E86\uFF01`),J.ex.name.innerHTML="",J.ex.name.append(Ii("\u270F\uFE0F \u53D6\u540D\u5B57",qm)),zr()};l.addEventListener("keydown",b=>{b.stopPropagation(),b.key==="Enter"&&x()}),J.ex.name.innerHTML="",J.ex.name.append(l,Ii("\u597D\u4E86",x)),setTimeout(()=>l.focus(),30)}function $m(){let l=D.slots[u.sel],x=l&&g.get(l.id);if(!x||x.id==="robot"){Tt("\u5148\u5728\u5FEB\u6377\u5217\u9078\u4E00\u683C\u6771\u897F\uFF0C\u518D\u6253\u958B\u5C0F\u65B9");return}let b=J.bag.slots.length,w=J.bag.slots.map(Y=>Y&&{...Y}),P=wn(J.bag,l.id,l.count,y),V=l.count-P;if(!V){Tt(Pn()+"\u7684\u80CC\u5305\u6EFF\u4E86");return}if(Number.isFinite(l.dur)){let Y=J.bag.slots.findIndex((ut,mt)=>ut&&!w[mt]&&ut.id===l.id);Y>=0&&Y<b&&(J.bag.slots[Y].dur=l.dur)}P?l.count=P:D.slots[u.sel]=null,u.dirtyMeta=!0,wt(),zr(),Tt(`\u7D66${Pn()} ${x.name_zh} \xD7${V}`)}function Ym(){let l=0;J.bag.slots.forEach((x,b)=>{if(!x)return;let w=D.slots.indexOf(null);if(x.count===1&&Number.isFinite(x.dur)&&w>=0)D.slots[w]={...x};else{let P=wn(D,x.id,x.count,y);for(let V=0;V<P;V++)bt(x.id,u.p.x,u.p.y+1,u.p.z)}l+=x.count,J.bag.slots[b]=null}),u.dirtyMeta=!0,wt(),zr(),Tt(l?`${Pn()}\u80CC\u5305\u88E1\u7684\u6771\u897F\u90FD\u62FF\u56DE\u4F86\u4E86`:`${Pn()}\u7684\u80CC\u5305\u662F\u7A7A\u7684`)}function jm(){if(wn(D,"robot",1,y)){Tt(`\u80CC\u5305\u6EFF\u4E86\uFF0C\u7A7A\u51FA\u4E00\u683C\u624D\u80FD\u6536\u56DE${Pn()}`);return}Vr(!0),J.out=null,Wo(),Ne(),wt(),u.dirtyMeta=!0,ln(),Tt(`${Pn()}\u6536\u56DE\u80CC\u5305\u4E86`)}let yl="min-height:48px;min-width:48px;padding:0 14px;border:0;border-radius:12px;font:inherit;font-weight:700;cursor:pointer;touch-action:manipulation;";J.hudTxt=T("span",{}),J.hud=T("div",{id:"bothud",hidden:!0,style:"position:fixed;left:50%;bottom:calc(max(12px, env(safe-area-inset-bottom)) + 96px);transform:translateX(-50%);z-index:9;display:flex;align-items:center;gap:8px;padding:6px 6px 6px 14px;background:#EFEBDD;color:#26302A;border:3px solid #26302A;border-radius:14px;box-shadow:3px 3px 0 rgba(21,23,20,.25);font-size:16px;font-weight:700;white-space:nowrap"},J.hudTxt,J.hudStep=T("button",{type:"button",class:"bot-step",hidden:!0,style:yl+"background:#3FB8B0;color:#fff",onclick:()=>{J.run&&J.run.step&&qo()}},"\u23ED \u4E0B\u4E00\u6B65"),T("button",{type:"button",class:"bot-stop","aria-label":"\u505C\u6B62",style:yl+"background:#E0352B;color:#fff",onclick:()=>Vr()},"\u25A0 \u505C\u6B62"),T("button",{type:"button",class:"bot-open",style:yl+"background:#fff;color:#26302A;border:2px solid #26302A",onclick:()=>Br()},"\u6253\u958B\u9762\u677F")),document.body.append(J.hud),J.call=T("button",{type:"button",id:"botcall",hidden:!0,style:"position:fixed;left:50%;bottom:calc(max(12px, env(safe-area-inset-bottom)) + 96px);transform:translateX(-50%);z-index:9;"+yl+"background:#EFEBDD;color:#26302A;border:3px solid #26302A;box-shadow:3px 3px 0 rgba(21,23,20,.25);font-size:16px",onclick:()=>Ph()},""),document.body.append(J.call);function Ih(){J.run&&(J.hudTxt.textContent=`${Pn()}${u.overlay&&u.overlay!=="robot"?"\u7B49\u4F60\u4E00\u4E0B\u2026":J.run.step?"\u4E00\u6B65\u4E00\u6B65\u2026":"\u5DE5\u4F5C\u4E2D\u2026"} \u6B65\u6578 ${J.run.m.state.actions}/${qn.caps.steps}`)}function Zm(l){let x=!!J.stepNext;if(J.stepNext=!1,J.run||!J.r)return;let b=Array.isArray(l)?l:l&&l.ast||[];if(!ss.default.countBlocks(b)){Tt("\u9084\u6C92\u6709\u653E\u4EFB\u4F55\u7A4D\u6728\u5594");return}J.run={m:ss.default.vm(b,J.r,os,{maxActions:qn.caps.steps}),t:0,step:x},J.r=J.run.m.robot,Ne(),J.hud.hidden=!1,J.hudStep.hidden=!x,Ih(),Ie("bot_run"),x&&qo()}function Jm(){if(J.run){J.run.step&&qo();return}let l=J.panel&&J.panel.el.querySelector("[data-act=run]");l&&(J.stepNext=!0,l.click(),J.stepNext=!1)}function B_(l){J.obj&&(Lm(J.obj,l),J.sayT=l?Am:0)}function Ph(){if(!J.r)return;J.run&&Vr(!0);let l=_h(u.yaw),x=Tm(os,u.p,l);if(!x){Tt(`\u9019\u88E1\u6C92\u6709\u5730\u65B9\u7D66${Pn()}\u7AD9\uFF0C\u63DB\u5230\u5E73\u4E00\u9EDE\u7684\u5730\u65B9\u518D\u53EB\u4E00\u6B21`);return}u.overlay==="robot"&&Ne();let b=J.obj&&J.obj.position.clone();J.out={...x,d:l},Wo(),u.dirtyMeta=!0,ln(),b&&Km(b.x,b.y,b.z),Km(x.x+.5,x.y,x.z+.5),J.pop=0,gn("pickup"),Tt(`${Pn()}\u56DE\u4F86\u4E86\uFF01`),Ie("bot_call")}let V_=["#FFFDF7","#F2C46B","#3FB8B0"].map(l=>new Bn({color:l,transparent:!0})),H_=new on(.12,.12,.03);J.poofs=[];function Km(l,x,b){let w=new vn;w.position.set(l,x+.4,b);for(let P=0;P<12;P++){let V=new qe(H_,V_[P%3].clone()),Y=P/12*Math.PI*2;V.userData.v=[Math.cos(Y)*1.6,1.2+P%4*.4,Math.sin(Y)*1.6],V.rotation.set(Y,Y*2,0),w.add(V)}gt.add(w),J.poofs.push({g:w,t:0})}function qo(){let l=J.run,x=J.r;if(Math.hypot(x.x+.5-u.p.x,x.z+.5-u.p.z)>ph){l.m.stop(),xl("far");return}let b=l.m.step();if(!b){xl(l.m.state.err);return}J.out={x:x.x,y:x.y,z:x.z,d:x.d},u.dirtyMeta=!0;let w=b.op,P=b.ok?w==="fwd"||w==="best"?"walk":w==="dig"?"dig":w==="turn"?"idle":/^(say|flood|learn)$/.test(w)?null:"place":"shake";J.anim=P&&{kind:P,t:0},b.ok&&w==="say"&&B_(b.text!=null?b.text:String(b.value)),b.ok&&b.changed&&b.changed.length&&Ie(w==="dig"?"bot_dig":"bot_place"),J.panel&&J.panel.highlight(b.bid,b.ok?"run":"error"),Ih(),J.panel&&zr(),b.ok||xl(b.err,b.msg)}function xl(l,x){let b=J.run;if(!b)return;let w=b.m.state.actions;J.run=null,J.hud.hidden=!0,J.hudStep.hidden=!0,J.panel&&(J.panel.running(!1),zr()),J.r={...b.m.robot},J.out={...J.r},ln(),Tt(l?`${Pn()}\uFF1A${x||ss.default.errMsg(l)}`:`${Pn()}\u505A\u5B8C\u4E86\uFF01\uFF08${w} \u6B65\uFF09`)}function Vr(l){J.run&&(J.run.m.stop(),l?(J.r={...J.run.m.robot},J.run=null,J.hud.hidden=!0,J.hudStep.hidden=!0):xl("stop"))}function G_(l,x){J.run&&(u.overlay&&u.overlay!=="robot"?Ih():!J.run.step&&(J.run.t+=l)>=Rh()&&(J.run.t=0,qo()));for(let V=J.poofs.length-1;V>=0;V--){let Y=J.poofs[V];Y.t+=l,Y.g.children.forEach(ut=>{let mt=ut.userData.v;ut.position.set(mt[0]*Y.t,mt[1]*Y.t-2.5*Y.t*Y.t,mt[2]*Y.t),ut.material.opacity=Math.max(0,1-Y.t/.6)}),Y.t>=.6&&(gt.remove(Y.g),Y.g.children.forEach(ut=>ut.material.dispose()),J.poofs.splice(V,1))}let b=!!J.r&&!J.run&&!u.overlay&&u.started&&(Math.hypot(J.r.x+.5-u.p.x,J.r.z+.5-u.p.z)>Em||Math.abs(J.r.y-u.p.y)>4);if(J.call.hidden===b&&(J.call.hidden=!b,J.call.textContent=`\u{1F4CD} \u53EB${Pn()}\u56DE\u4F86`),!J.obj)return;if(J.sayT>0&&(J.sayT-=l)<=0&&Lm(J.obj,null),J.pop!=null){J.pop+=l;let V=Math.min(1,J.pop/.35),Y=1+2.70158*Math.pow(V-1,3)+1.70158*Math.pow(V-1,2);J.obj.scale.setScalar(Math.max(.01,Y)),V>=1&&(J.obj.scale.setScalar(1),J.pop=null)}Wm(l);let w=J.anim;if(w){w.t+=l;let V=Math.min(1,w.t/Rh());Dm(J.obj,w.kind,V),V>=1&&(J.anim=null)}else Dm(J.obj,"idle",0,performance.now()/1e3);let P=.35+.65*x;J.obj.traverse(V=>{let Y=V.material&&V.material.userData&&V.material.userData.base;Y&&V.material.color.copy(Y).multiplyScalar(P)})}let Hr=new vn,Qm=new Bn({color:15723485,transparent:!0,opacity:.38,depthWrite:!1}),Lh=[0,1].map(()=>{let l=new qe(new on(1,1,1),Qm);return Hr.add(l),l});Hr.visible=!1,gt.add(Hr);function W_(l){let x=D.slots[u.sel],b=x&&g.get(x.id);if(b&&b.id==="scaffold"){let Bt=Bm(l);if(Bt)return Bt.why?null:Object.assign(Bt,{n:Ss})}if(!l||!b||!b.placeable)return null;let w=g.get(l.n);if(w&&["chest","quiz","math","door"].includes(w.interact))return null;if(b.place==="slab"&&b.fullAs&&l.n===b.n&&l.face[1]===1)return{x:l.x,y:l.y,z:l.z,n:g.num(b.fullAs)};let P=g.flat.plant[l.n]&&!g.flat.plant[b.n],V=P?l.x:l.x+l.face[0],Y=P?l.y:l.y+l.face[1],ut=P?l.z:l.z+l.face[2];if(Y<0||Y>=64)return null;let mt=yt.get(V,Y,ut);if(mt&&!g.flat.liquid[mt]&&!(P&&g.flat.plant[mt])||b.id==="scaffold"&&!pl(V,Y,ut))return null;let dt=b.n;if(b.place==="slab"){let Bt=l.at?l.at.y-Math.floor(l.at.y):0;(l.face[1]===-1||l.face[1]===0&&Bt>.5)&&g.get(b.id+"_top")&&(dt=g.num(b.id+"_top"))}else if(b.place==="stairs"){let Bt=-Math.sin(u.yaw),be=-Math.cos(u.yaw),Te=Math.abs(Bt)>Math.abs(be)?Bt>0?1:3:be>0?2:0,ke=g.get(b.id+["","_e","_s","_w"][Te]);ke&&(dt=ke.n)}else if(b.place==="rail"){if(!g.flat.solid[yt.get(V,Y-1,ut)])return null;let Bt=-Math.sin(u.yaw),be=-Math.cos(u.yaw);dt=g.num(Xa(!!b.powered,Du(Oi,V,Y,ut,!!b.powered,Math.abs(Bt)>Math.abs(be)?"e":"n").shape))}return{x:V,y:Y,z:ut,n:dt}}function X_(l){let x=W_(l);if(!x){Hr.visible=!1;return}let b=g.flat.shape[x.n],w=g.flat.boxes[x.n]||(b===4?C_:b===8?I_:b>=1&&b<=3?mE:pE);Lh.forEach((P,V)=>{let Y=w[V];P.visible=!!Y,Y&&(P.scale.set((Y[3]-Y[0])*.98,(Y[4]-Y[1])*.98,(Y[5]-Y[2])*.98),P.position.set(x.x+(Y[0]+Y[3])/2,x.y+(Y[1]+Y[4])/2,x.z+(Y[2]+Y[5])/2))}),Hr.visible=!0}function t0(l){l.saddled=!0;let x=We.get(l.id);if(!x)return;let b=new qe(new on(.62,.1,.6),Or("#5C3A24"));b.position.set(0,1.4,.05),x.add(b)}function Gr(l,x){let b=x.veh?x.veh.obj:null;u.ride=Object.assign({kind:l,obj:b,yaw:x.veh?x.veh.yaw:u.yaw},x),u.fly=!1,Rt.root.classList.remove("flying"),u.v={x:0,y:0,z:0},Rt.bRide.hidden=!1,ai(),Ie("ride:"+l),Ie("ride"),Tt({boat:"\u4E0A\u8239\u4E86\uFF01\u7528\u8D70\u8DEF\u7684\u65B9\u5F0F\u5212\u8239\uFF0C\u6309\u300C\u4E0B\u4F86\u300D\u4E0A\u5CB8",minecart:"\u5750\u4E0A\u7926\u8ECA\uFF01\u5F80\u524D\u63A8\u5C31\u51FA\u767C\uFF0C\u91D1\u8272\u9435\u8ECC\u6703\u52A0\u901F",sled:"\u5750\u4E0A\u96EA\u6A47\uFF01\u5728\u96EA\u548C\u51B0\u4E0A\u6ED1\u5F97\u5F88\u5FEB\uFF0C\u5225\u7684\u5730\u65B9\u6BD4\u8F03\u6162",horse:"\u9A0E\u4E0A\u99AC\u4E86\uFF01\u8DD1\u5F97\u66F4\u5FEB\u3001\u8DF3\u5F97\u66F4\u9AD8"}[l])}function $o(l){let x=u.ride;if(x){if(u.ride=null,Rt.bRide.hidden=!0,x.kind==="sled"&&!u.onGround){let b=Math.floor(u.p.x),w=Math.floor(u.p.z),P=Math.ceil(u.p.y-.01)-1;for(let V=0;V<24&&!Ut(b,P,w)&&!g.flat.liquid[yt.get(b,P,w)];V++)P--;Ut(b,P,w)&&(u.p.y=P+1)}if(x.veh&&(x.veh.p={x:u.p.x,y:u.p.y,z:u.p.z},x.veh.yaw=x.yaw,x.st&&(x.st.v=0,x.veh.st=x.st)),x.kind==="horse"&&(x.m.riding=!1),x.kind==="minecart")u.p.y+=.2;else for(let[b,w]of[[1,0],[-1,0],[0,1],[0,-1],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]]){let P={x:u.p.x+b,y:Math.floor(u.p.y+.5),z:u.p.z+w};if(Sd(P,Ut)&&g.flat.solid[yt.get(P.x,P.y-1,P.z)]){u.p=P;break}}u.v={x:0,y:0,z:0},u.fallTop=u.p.y,l||Tt("\u4E0B\u4F86\u4E86")}}function q_(l){let x=D.slots[u.sel];if(!l.tame){x&&(x.id==="wheat"||x.id==="apple")?(t.consume&&ii(D,u.sel,1),wt(),l.fed=(l.fed||0)+1,l.fed>=3?(l.tame=!0,u.horseMob=l,u.dirtyMeta=!0,Tt("\u99AC\u5152\u8DDF\u4F60\u8B8A\u6210\u597D\u670B\u53CB\u4E86\uFF01\u88DD\u4E0A\u99AC\u978D\u5C31\u80FD\u9A0E")):Tt(`\u99AC\u5152\u5403\u5F97\u597D\u958B\u5FC3\uFF08${l.fed}/3\uFF09`)):Tt("\u99AC\u5152\u6709\u9EDE\u5BB3\u7F9E\uFF0C\u9935\u7260 3 \u500B\u5C0F\u9EA5\u6216\u860B\u679C\u8A66\u8A66\u770B");return}if(!l.saddled){x&&x.id==="saddle"?(t.consume&&ii(D,u.sel,1),wt(),t0(l),u.horseMob=l,u.dirtyMeta=!0,Tt("\u88DD\u597D\u99AC\u978D\u4E86\uFF01\u518D\u9EDE\u4E00\u4E0B\u99AC\u5152\u5C31\u80FD\u9A0E\u4E0A\u53BB")):Tt("\u8981\u5148\u5E6B\u99AC\u5152\u88DD\u4E0A\u99AC\u978D\uFF08\u5546\u5E97\u6216\u6751\u838A\u7684\u5546\u4EBA\u6709\u8CE3\uFF09");return}u.ride||(l.riding=!0,u.p={x:l.p.x,y:l.p.y,z:l.p.z},Gr("horse",{m:l}),u.stats.rodeHorse=(u.stats.rodeHorse||0)+1)}function e0(l){let x=We.get(l.id);if(!x||x.userData.collar)return;let[b,w]=l.def.size,P=new qe(new on(.34,.07,.36),Or("#E0352B"));P.position.set(0,w-.25,-b*.62),x.add(P),x.userData.collar=P}function n0(l){let x=D.slots[u.sel],b=l.def.name_zh,w=oh(l.def).map(V=>g.name(V)).join("\u6216");if(l.tame&&x&&x.id==="paper"){Dh=l,Qe("petname");return}if(l.tame){l.sit=!l.sit,u.dirtyMeta=!0,Tt(l.sit?`${l.name||b}\u4E56\u4E56\u5750\u4E0B\u4F86\u7B49\u4F60`:`${l.name||b}\u8DDF\u8457\u4F60\u8D70`);return}let P=om(l,x&&x.id,ze.list.filter(V=>V.tame&&Lr(V)&&!V.gone).length);if(!P.ok){Tt(`${b}\u6709\u9EDE\u5BB3\u7F9E\uFF0C\u9935\u7260${w}\u8A66\u8A66\u770B`);return}if(t.consume&&ii(D,u.sel,1),wt(),gn("eat"),P.full){Tt(`\u5BF5\u7269\u6700\u591A ${Pr} \u96BB\uFF0C${b}\u5148\u7576\u670B\u53CB\u5C31\u597D`);return}if(!P.tamed){Tt(`${b}\u5403\u5F97\u597D\u958B\u5FC3\uFF08${P.fed}/${P.need}\uFF09`);return}e0(l),u.dirtyMeta=!0,Ie("tamed"),ln(),Tt(`${b}\u8B8A\u6210\u4F60\u7684\u5BF5\u7269\u4E86\uFF01\u7260\u6703\u8DDF\u8457\u4F60\u8D70\uFF1B\u9EDE\u7260\u4E00\u4E0B\uFF1D\u5750\u4E0B\uFF0F\u8DDF\u8457\u8D70`+(l.def.guard?"\u3002\u665A\u4E0A\u7260\u6703\u5E6B\u4F60\u64CB\u4F4F\u932F\u984C\u602A":"")),Dh=l,Qe("petname")}let Dh=null;function i0(l){let x=We.get(l.id);if(!x)return;let b=x.userData.tag;if(b&&(x.remove(b),b.material.map.dispose(),b.material.dispose(),x.userData.tag=null),!l.name)return;let w=document.createElement("canvas");w.width=256,w.height=64;let P=w.getContext("2d");P.font="bold 34px sans-serif";let V=Math.min(250,P.measureText(l.name).width+30);P.fillStyle="rgba(239,235,221,.92)",P.fillRect(128-V/2,8,V,48),P.fillStyle="#26302A",P.textAlign="center",P.textBaseline="middle",P.fillText(l.name,128,33);let Y=new ti(w);Y.colorSpace=Mn;let ut=new $i(new Di({map:Y,depthWrite:!1}));ut.scale.set(1.1,.275,1),ut.position.y=l.def.size[1]+.35,x.add(ut),x.userData.tag=ut}function $_(){let l=Dh,x=Rt.ov;if(!l||l.gone){Ne();return}x.innerHTML="",x.hidden=!1;let b=T("input",{class:"typein",type:"text",maxlength:"12",autocomplete:"off",value:l.name||"",placeholder:"\u4F8B\u5982\uFF1A\u5C0F\u9ED1","aria-label":"\u5BF5\u7269\u7684\u540D\u5B57"}),w=()=>{let P=Oo(b.value);l.name=P,i0(l),u.dirtyMeta=!0,P&&(Ie("pet_named"),Tt(`${l.def.name_zh}\u7684\u540D\u5B57\u53EB\u300C${P}\u300D\u4E86\uFF01`)),Ne(),ln()};b.addEventListener("keydown",P=>{P.stopPropagation(),P.key==="Enter"&&w()}),x.append(T("div",{class:"panel start"},T("div",{class:"p-head"},T("h2",{},`\u5E6B${l.def.name_zh}\u53D6\u540D\u5B57`),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),T("p",{},"\u540D\u5B57\u6703\u51FA\u73FE\u5728\u7260\u982D\u4E0A\uFF08\u6700\u591A 12 \u500B\u5B57\uFF09\u3002\u4EE5\u5F8C\u62FF\u4E00\u5F35\u300C\u7D19\u300D\u9EDE\u7260\uFF0C\u5C31\u80FD\u6539\u540D\u5B57\u3002"),T("div",{class:"typerow"},b,T("button",{class:"btn",onclick:w},"\u597D\u4E86")),T("div",{class:"row"},T("button",{class:"btn ghost",onclick:Ne},"\u5148\u4E0D\u8981")))),setTimeout(()=>b.focus(),50)}function Y_(l,x,b,w,P,V,Y){let ut=u.ride;if(ut.kind==="boat"){let mt=(w*b+V*x)*7,dt=(P*b+Y*x)*7,Bt=1-Math.exp(-2.5*l);u.v.x+=(mt-u.v.x)*Bt,u.v.z+=(dt-u.v.z)*Bt,u.v.y=0;let be=(Ye,xn)=>g.flat.liquid[yt.get(Ye,ut.y-1,xn)]===1&&!g.flat.solid[yt.get(Ye,ut.y,xn)],Te=u.p.x+u.v.x*l,ke=u.p.z+u.v.z*l;be(Te+Math.sign(u.v.x)*.6,u.p.z)?u.p.x=Te:u.v.x=0,be(u.p.x,ke+Math.sign(u.v.z)*.6)?u.p.z=ke:u.v.z=0,u.p.y=ut.y-.15,Math.hypot(u.v.x,u.v.z)>.3&&(ut.yaw=Math.atan2(-u.v.x,-u.v.z))}else{Rd(ut.st,l,b,Oi);let mt=ku(ut.st);u.p.x=mt.x,u.p.z=mt.z,u.p.y=mt.y+.05,ut.yaw=mt.yaw,ut.pitch=mt.pitch,u.v.x=u.v.z=u.v.y=0}u.fallTop=u.p.y}let kh=(()=>{let l=new vn,x=new qe(new on(.16,.1,.16),Or("#E0352B")),b=new qe(new on(.16,.08,.16),Or("#EFEBDD"));return x.position.y=.05,b.position.y=-.04,l.add(x,b),l.visible=!1,gt.add(l),l})();function j_(){let l=u.lastRay,x=l&&Co(l.o,l.d,Mh+3,jn,b=>g.flat.liquid[b]||g.flat.solid[b]);return!x||!g.flat.liquid[x.n]||yt.get(x.x,x.y+1,x.z)?(Tt("\u8981\u628A\u9B5A\u7DDA\u7529\u5230\u6C34\u9762\u4E0A"),!1):(u.fish=Id(Math.random),u.fish.at={x:x.x+.5,y:x.y+1,z:x.z+.5},kh.visible=!0,Tt("\u7529\u7AFF\uFF01\u7B49\u6D6E\u6A19\u5F80\u4E0B\u6C89\uFF0C\u518D\u9EDE\u4E00\u4E0B\u6536\u7DDA"),!0)}function Nh(){u.fish=null,kh.visible=!1}function Z_(){let l=Ld(u.fish);if(Nh(),l!=="catch"){Tt("\u592A\u65E9\u6536\u7DDA\u4E86\uFF0C\u9B5A\u9084\u6C92\u4E0A\u9264\uFF0C\u518D\u7529\u4E00\u6B21");return}let x=f.fishing.loot,b=Dd(x,Math.random);if(b.coins&&!t.coins&&(b=x[0]),b.coins)ai(),document.pointerLockElement&&document.exitPointerLock(),u.overlay="ask",ko(Rt.ov,{title:"\u91E3\u5230\u4E00\u500B\u5C0F\u9322\u888B\uFF01",hint:`\u7B54\u5C0D\u5C31\u80FD\u6253\u958B\u9322\u888B\uFF08+${b.coins} \u91D1\u5E63\uFF09`,okText:`\u7B54\u5C0D\u4E86\uFF01\u9322\u888B\u6253\u958B\u4E86 +${b.coins} \u91D1\u5E63`,onDone:w=>{u.overlay=null,w?(si(A,b.coins),X(),u.dirtyMeta=!0,ln()):w===!1&&Tt("\u9322\u888B\u6C89\u56DE\u6C34\u88E1\u4E86\uFF0C\u4E0B\u6B21\u518D\u4F86\uFF01")}});else{let w=wn(D,b.id,b.n,y);for(let P=0;P<w;P++)bt(b.id,u.p.x,u.p.y+1,u.p.z);Tt(b.treasure?`\u6488\u5230\u5BF6\u7269\uFF1A${g.name(b.id)} \xD7${b.n}\uFF01`:"\u91E3\u5230\u4E00\u689D\u9B5A\uFF01")}t.consume&&fr(D,u.sel,g).broke&&Tt("\u91E3\u7AFF\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u652F\u5427\uFF01"),wt(),u.dirtyMeta=!0,gn("pickup"),Ie("fish"),b.treasure&&Ie("treasure")}let J_=new on(.05,.05,.62);u.arrows=[];function Uh(l=0){let x=performance.now()/1e3;if(x-(u.bowT||0)<em)return;if(t.consume&&di(D,"arrow")<1){Tt("\u6C92\u6709\u7BAD\u4E86\uFF1A\u7FBD\u6BDB\uFF0B\u6728\u68CD\uFF0B\u9D5D\u5375\u77F3\u53EF\u4EE5\u505A 4 \u652F\u7BAD");return}u.bowT=x;let b=u.lastRay||{o:ri(),d:In()},w=nm({x:b.o.x+b.d.x*.6,y:b.o.y+b.d.y*.6,z:b.o.z+b.d.z*.6},b.d,l);w.obj=new qe(J_,Or(w.power>1?"#E0352B":"#8C6640")),gt.add(w.obj),u.arrows.push(w),t.consume&&(Ds(D,"arrow",1),fr(D,u.sel,g).broke&&Tt("\u5F13\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01")),wt(),u.dirtyMeta=!0,gn("place","wood"),Ie("shot"),w.power>1&&Ie("shot_full")}let Yo=l=>{let x=D.slots[u.sel];return!!x&&x.id===l};function _l(l){return u.charge||!Yo("bow")?!!u.charge:t.consume&&di(D,"arrow")<1?(Tt("\u6C92\u6709\u7BAD\u4E86\uFF1A\u7FBD\u6BDB\uFF0B\u6728\u68CD\uFF0B\u9D5D\u5375\u77F3\u53EF\u4EE5\u505A 4 \u652F\u7BAD"),!1):(u.charge={t0:l||performance.now()},Rt.charge.hidden=!1,Rt.chargeBar.style.width="0%",!0)}function s0(){u.charge=null,Rt.charge.hidden=!0,Rt.charge.classList.remove("full")}function vl(l,x,b){let w=u.charge;w&&(s0(),Mi(l,x,b),Uh(rh((performance.now()-w.t0)/1e3)))}function K_(l){if(!u.arrows.length||!l)return;let x=ze.list.filter(b=>!b.gone&&!b.riding&&(b.kind==="quiz"||b.kind==="animal"&&!b.def.noHit&&!b.tame&&b.type!=="horse")).map(b=>({p:b.p,w:b.def.size[0],h:b.def.size[1],ref:b}));u.boss&&x.push({p:u.boss.p,w:3.6,h:3.6,ref:u.boss.m});for(let b=u.arrows.length-1;b>=0;b--){let w=u.arrows[b],P=im(w,l,Ut,x);w.obj.position.set(w.p.x,w.p.y,w.p.z),je.set(w.p.x+w.v.x,w.p.y+w.v.y,w.p.z+w.v.z),w.obj.lookAt(je),P&&(gt.remove(w.obj),u.arrows.splice(b,1),P.hit==="mob"?(Ie("arrow_hit"),rs(P.target,w.power||1)):P.hit==="block"&&t.consume&&bt("arrow",w.p.x,w.p.y,w.p.z))}}let zs=m.books||[],r0=l=>{if(!(Sh||!("speechSynthesis"in window)))try{speechSynthesis.cancel();let x=new SpeechSynthesisUtterance(l);x.lang="en-US",x.rate=.85,speechSynthesis.speak(x)}catch{}},Fh=l=>it["book:"+l.id]===vi(),Wr=l=>!!(C.stats["read:"+l.id]||it["book:"+l.id]),jo=null,Xr=!1;function Zo(){let l=Rt.ov;l.innerHTML="",l.hidden=!1;let x=zs.find(w=>w.id===jo),b=w=>T("div",{class:"p-head"},T("h2",{},w),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7"));if(!x){let w=T("div",{class:"shop"}),P=cl(zs,Wr),V=vi(),Y=$u();is.forEach(ut=>{let mt=Hu(zs.filter(dt=>zo(dt)===ut),dt=>Y("hwbook:"+dt.id));if(mt.length){if(w.append(T("h3",{class:"book-lv"},`${ah[ut]}\u3000\u8B80\u61C2 ${mt.filter(Wr).length} / ${mt.length}`)),!P.has(ut)){w.append(T("div",{class:"offer locked"},T("div",{class:"of-t"},T("b",{},`\u9084\u6C92\u6253\u958B\uFF08${mt.length} \u7BC7\uFF09`),T("small",{},`\u518D\u8B80\u61C2 ${l_(zs,Wr,ut)} \u7BC7\u4E0A\u4E00\u7D1A\u7684\u66F8\u5C31\u6703\u6253\u958B`))));return}mt.forEach(dt=>w.append(T("div",{class:"offer"+(Fh(dt)?" locked":"")},T("img",{src:he.book,alt:""}),T("div",{class:"of-t"},T("b",{class:"en"},dt.title),T("small",{},dt.title_zh+(Fh(dt)?"\u3000\u2713 \u4ECA\u5929\u7B54\u5C0D\u4E86":t.coins?fm(m,dt,it,V)?`\u3000\u8B80\u5B8C\u7B54\u5C0D +${m.coins|0} \u91D1\u5E63`:"\u3000\u4ECA\u5929\u7684\u8B80\u66F8\u91D1\u5E63\u9818\u5B8C\u4E86":"")+(Wr(dt)?"":"\u3000\uFF08\u65B0\uFF09"))),T("button",{class:"btn small",onclick:()=>{jo=dt.id,Xr=!1,Zo()}},"\u8B80"))))}}),l.append(T("div",{class:"panel"},b("\u82F1\u6587\u5C0F\u66F8"),T("p",{class:"muted"},`\u6311\u4E00\u7BC7\u4F86\u8B80\uFF0C\u8B80\u5B8C\u56DE\u7B54\u4E00\u500B\u554F\u984C\u3002\u6BCF\u7BC7\u6BCF\u5929\u7B54\u5C0D\u7B2C\u4E00\u6B21\u6709\u91D1\u5E63\uFF08\u4E00\u5929\u6700\u591A ${m.dailyCap??zs.length} \u7BC7\uFF09\u3002\u8B80\u61C2 ${lh} \u7BC7\u4E0D\u540C\u7684\uFF0C\u5C31\u6703\u6253\u958B\u4E0B\u4E00\u7D1A\u3002`),w));return}l.append(T("div",{class:"panel book"},b(x.title_zh),T("small",{class:"muted"},ah[zo(x)]),T("h3",{class:"en"},x.title),T("p",{class:"book-text en"},x.en),Xr?T("p",{class:"book-text zh"},x.zh):null,T("div",{class:"row"},T("button",{class:"btn ghost",onclick:()=>{Xr=!Xr,Zo()}},Xr?"\u96B1\u85CF\u4E2D\u6587":"\u770B\u4E2D\u6587\u7FFB\u8B6F"),T("button",{class:"btn ghost",onclick:()=>r0(x.en)},"\u{1F50A} \u6717\u8B80")),T("div",{class:"row"},T("button",{class:"btn",onclick:()=>Q_(x)},"\u8B80\u5B8C\u4E86\uFF0C\u56DE\u7B54\u554F\u984C"),T("button",{class:"btn ghost",onclick:()=>{jo=null,Zo()}},"\u2190 \u63DB\u4E00\u672C"))))}function Q_(l){try{speechSynthesis.cancel()}catch{}let x=l.q.options.slice().sort(()=>Math.random()-.5),b={id:"hwbook:"+l.id,module:"reading",tkey:"\u82F1\u6587\u5C0F\u66F8",type:"reading",local:!0,title:l.title,prompt:l.q.prompt,sub:Xr?l.q.zh:"",options:x,answer:l.q.options[0],en:!0,why:""};u.overlay="ask",ko(Rt.ov,{question:b,title:"\u82F1\u6587\u5C0F\u66F8\uFF1A"+l.title,okText:"\u7B54\u5C0D\u4E86\uFF01\u4F60\u770B\u61C2\u9019\u7BC7\u6545\u4E8B\u4E86",onDone:w=>{if(u.overlay="book",w){let P=vi(),V=!Fh(l),Y=t.coins?fm(m,l,it,P):0,ut=cl(zs,Wr);it["book:"+l.id]=P,Y&&(si(A,Y),X()),C.stats["read:"+l.id]||Ie("books_read"),Ie("read:"+l.id),Ie("books"),u.dirtyMeta=!0,ln(),Tt(Y?`\u8B80\u61C2\u4E86\uFF01 +${Y} \u91D1\u5E63`:V&&t.coins?"\u8B80\u61C2\u4E86\uFF01\uFF08\u4ECA\u5929\u7684\u8B80\u66F8\u91D1\u5E63\u9818\u5B8C\u4E86\uFF09":"\u8B80\u61C2\u4E86\uFF01"),jo=null;for(let mt of cl(zs,Wr))ut.has(mt)||Tt(`\u6253\u958B\u65B0\u7684\u66F8\u4E86\uFF1A${ah[mt]}`)}else w===!1&&Tt("\u518D\u8B80\u4E00\u6B21\u770B\u770B\uFF0C\u7B54\u6848\u5C31\u5728\u6545\u4E8B\u88E1\uFF01");Zo()}})}let pr=new Js(new xo(new on(1,1,1)),new Zs({color:14693675,transparent:!0,opacity:.7,depthWrite:!1}));pr.visible=!1,gt.add(pr);function Jo(){let l=it.build,x=_.area;if(pr.visible=!!l&&e==="overworld",!pr.visible)return;let b=x.r*2+1,w=x.down+x.up+1;pr.scale.set(b,w,b),pr.position.set(l.x+.5,l.y-x.down+w/2,l.z+.5)}let Oh=()=>it.build&&_.builds.find(l=>l.id===it.build.id);function o0(){let l=it.build,x=[];if(!l)return x;for(let b of l.cells){let[w,P,V]=b.split(",").map(Number),Y=yt.get(w,P,V);Y&&x.push({x:w,y:P,z:V,id:g.get(Y).id})}return x}function mr(l){let x=Oh();if(Rt.bc.hidden=!x||e!=="overworld"||!u.started,!!x&&(Rt.bcEn.textContent=x.en,Rt.bcZh.textContent=x.zh,Rt.bcZh.hidden=!u.bcZh,Rt.bcZhb.textContent=u.bcZh?"\u85CF\u8D77\u4E2D\u6587":"\u4E2D\u6587\u63D0\u793A",Rt.bcRes.innerHTML="",l&&l.res.forEach(b=>Rt.bcRes.append(T("div",{class:b.ok?"ok":"no"},b.ok?"\u2713 ":"\u2717 ",T("span",{class:"en"},b.en),b.ok?"":`\uFF08${b.have}/${b.need}\uFF09`,b.hint?T("div",{class:"hint"},T("span",{class:"en"},"\u2192 "+b.hint.en),T("span",{},b.hint.zh)):null))),l&&!l.ok)){let b=Rt.bcRes.querySelector(".no");Rt.bcRes.scrollTop=b.offsetTop-Rt.bcRes.offsetTop}}function a0(l){it.build={id:l.id,x:Math.floor(u.p.x),y:Math.floor(u.p.y),z:Math.floor(u.p.z),cells:[]},u.bcZh=!1,u.dirtyMeta=!0,Ne(),Jo(),mr(),ln(),Tt("\u7D05\u8272\u6846\u6846\u88E1\u5C31\u662F\u59D4\u8A17\u7684\u7BC4\u570D\u3002\u770B\u5DE6\u4E0A\u89D2\u7684\u82F1\u6587\uFF0C\u84CB\u597D\u6309\u300C\u5B8C\u6210\u300D")}function tv(){it.build=null,u.dirtyMeta=!0,Jo(),mr()}function l0(){let l=it.build;l&&(Object.assign(l,{x:Math.floor(u.p.x),y:Math.floor(u.p.y),z:Math.floor(u.p.z)}),l.cells=l.cells.filter(x=>{let[b,w,P]=x.split(",").map(Number);return ch(l,_.area,b,w,P)}),u.dirtyMeta=!0,Jo(),mr(),Tt("\u59D4\u8A17\u7684\u7BC4\u570D\u642C\u5230\u4F60\u7AD9\u7684\u5730\u65B9\u4E86\uFF08\u7D05\u8272\u6846\u6846\uFF09"))}function c0(){let l=it.build,x=Oh();if(!x)return;if(e!=="overworld"||Math.hypot(u.p.x-l.x,u.p.z-l.z)>_.area.r+16){Tt("\u56DE\u5230\u7D05\u8272\u6846\u6846\u65C1\u908A\u518D\u6309\u300C\u5B8C\u6210\u300D");return}let b=ym(o0(),x,{get:(P,V,Y)=>{let ut=yt.get(P,V,Y);return ut?g.get(ut).id:null},seal:c_(g),st:l,area:_.area});if(mr(b),!b.ok){Tt("\u9084\u6C92\u84CB\u597D\uFF1A\u770B\u770B\u59D4\u8A17\u5361\u4E0A\u6253 \u2717 \u7684\u90A3\u5E7E\u9805");return}let w=vi();it.buildDay={d:w,n:hh(it,w)+1},it.build=null,sl({id:"hwbuild:"+x.id,module:"reading",tkey:"\u5EFA\u7BC9\u59D4\u8A17",type:"build",local:!0},!0,x.en),t.coins&&si(A,x.coins|0);for(let P in x.items||{}){let V=wn(D,P,x.items[P],y);for(let Y=0;Y<V;Y++)bt(P,u.p.x,u.p.y+1,u.p.z)}Ie("builds"),X(),wt(),u.dirtyMeta=!0,ln(),Jo(),mr(),Tt(`\u5EFA\u7BC9\u59D4\u8A17\u5B8C\u6210\uFF01 +${x.coins} \u91D1\u5E63\u3001`+Object.keys(x.items||{}).map(P=>`${g.name(P)} \xD7${x.items[P]}`).join("\u3001")),gn("trade")}Rt.bcSay.onclick=()=>{let l=Oh();l&&r0(l.en)},Rt.bcZhb.onclick=()=>{u.bcZh=!u.bcZh,mr()},Rt.bcHere.onclick=()=>l0(),Rt.bcDone.onclick=()=>c0(),Jo();let Bs=2,bl=Xn("hw_minimap","on")!=="off";function ev(l){bl=l,Fi("hw_minimap",l?"on":"off"),Rt.mini.hidden=!l}Rt.mini.hidden=!bl;function nv(){let l=Rt.mini,x=l.getContext("2d");x.fillStyle="#D9D3C0",x.fillRect(0,0,l.width,l.height),rt.draw(x,u.p.x,u.p.z,2,l.width,l.height),Nd(x,l.width/2,l.height/2,u.yaw,7,"#E0352B")}function zh(){let l=Rt.ov;l.innerHTML="",l.hidden=!1;let x=Math.max(240,Math.min(innerWidth-60,760)),b=Math.max(200,Math.min(innerHeight-200,540)),w=T("canvas",{class:"bigmap",width:x,height:b}),P=w.getContext("2d");P.fillStyle="#D9D3C0",P.fillRect(0,0,x,b);let{x0:V,z0:Y}=rt.draw(P,u.p.x,u.p.z,Bs,x,b),ut=(Te,ke)=>[(Te-V)*Bs,(ke-Y)*Bs],mt=(Te,ke,Ye,xn,Re)=>{let[Vt,ge]=ut(Te,ke);Vt<-20||ge<-20||Vt>x+20||ge>b+20||(P.fillStyle=xn,P.strokeStyle=xn,P.lineWidth=3,Re==="roof"?(P.beginPath(),P.moveTo(Vt-8,ge+1),P.lineTo(Vt,ge-7),P.lineTo(Vt+8,ge+1),P.fill(),P.fillRect(Vt-5,ge+1,10,7)):Re==="ring"?(P.beginPath(),P.arc(Vt,ge,6,0,7),P.stroke()):P.fillRect(Vt-5,ge-5,10,10),P.font="bold 12px sans-serif",P.textAlign="center",P.strokeStyle="#EFEBDD",P.strokeText(Ye,Vt,ge-11),P.fillStyle="#26302A",P.fillText(Ye,Vt,ge-11))},dt=Math.max(x,b)/Bs;for(let Te of L.villages.around(u.p.x-dt,u.p.z-dt,u.p.x+dt,u.p.z+dt))rt.explored(Te.x,Te.z)&&mt(Te.x,Te.z,"\u6751\u838A","#8C5A3A","roof");for(let Te of rt.portals.values())mt(Te.x+.5,Te.z+.5,Te.name.replace("\u50B3\u9001\u9580\u30FB",""),"#5B3F8C","ring");mt(se.x,se.z,"\u51FA\u751F\u9EDE","#3E6B3A"),u.bed&&mt(u.bed.x+.5,u.bed.z+.5,"\u5E8A","#E0352B");let[Bt,be]=ut(u.p.x,u.p.z);Nd(P,Bt,be,u.yaw,9,"#E0352B"),l.append(T("div",{class:"panel map"},T("div",{class:"p-head"},T("h2",{},"\u5730\u5716"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),w,T("div",{class:"row"},T("button",{class:"btn small",onclick:()=>{Bs=Math.min(6,Bs+1),zh()}},"\u653E\u5927"),T("button",{class:"btn small",onclick:()=>{Bs=Math.max(1,Bs-1),zh()}},"\u7E2E\u5C0F"),T("label",{class:"set inline"},T("input",{type:"checkbox",checked:bl?!0:null,onchange:Te=>ev(Te.target.checked)}),"\u89D2\u843D\u5C0F\u5730\u5716")),T("p",{class:"muted"},"\u53EA\u756B\u5F97\u51FA\u4F60\u53BB\u904E\u7684\u5730\u65B9\u3002\u7D05\u8272\u7BAD\u982D\u662F\u4F60\uFF1B\u5713\u5708\u662F\u50B3\u9001\u9580\u3002")))}function iv(){let l=Rt.ov;l.innerHTML="",l.hidden=!1;let x=U.filter(w=>C.done[w.id]).length,b=T("div",{class:"ach-list"});U.forEach(w=>{let P=!!C.done[w.id];b.append(T("div",{class:"ach-item"+(P?" done":"")},T("i",{class:"badge"}),T("div",{},T("b",{},w.name_zh),T("small",{},w.desc_zh+(P?"\u3000\u2713":`\uFF08${ky(C,w)}/${w.need}\uFF09`)+(w.coins?`\u3000\u734E\u52F5 ${w.coins} \u91D1\u5E63`:"")))))}),l.append(T("div",{class:"panel"},T("div",{class:"p-head"},T("h2",{},`\u6210\u5C31\u3000${x} / ${U.length}`),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),T("p",{class:"muted"},t.coins?"\u6709\u4E9B\u6210\u5C31\u6703\u9001\u91D1\u5E63\u3002":"\u5275\u9020\u6A21\u5F0F\u7684\u6210\u5C31\u4E0D\u9001\u91D1\u5E63\u3002"),b))}async function sv(l){u.travelling||(u.travelling=!0,$o(!0),Nh(),ai(),Tt(l==="shadow"?"\u7A7F\u904E\u6697\u5F71\u50B3\u9001\u9580\u2026":"\u56DE\u5230\u539F\u672C\u7684\u4E16\u754C\u2026"),await ln(!0),Fi("hw_dim",l),u.resetting=!0,location.reload())}function Bh(){let l=u.boss;l&&(Rt.bossName.textContent=`\u932F\u984C\u9B54\u9F8D\u30FB\u7B2C ${l.st.phase+1}\uFF0F3 \u968E\u6BB5\uFF1A${Ka[l.st.phase].name_zh}`,Rt.bossHp.style.width=Math.max(0,l.st.hp/Ja*100)+"%")}function rv(l){if(e!=="shadow"||C.stats.dragon)return;let x=ns,b=Math.hypot(u.p.x-x.x,u.p.z-x.z);if(!u.boss&&b<60&&yt.ready(x.x,x.z)){let V=Jy();gt.add(V),u.boss={g:V,st:jy(),p:{x:x.x+.5,y:es+1.5,z:x.z+.5},m:{kind:"boss",id:-1},t:0}}let w=u.boss;if(!w)return;w.t+=l,w.g.position.set(w.p.x,w.p.y+Math.sin(w.t*1.6)*.25,w.p.z),w.g.rotation.y=Math.atan2(-(u.p.x-w.p.x),-(u.p.z-w.p.z)),Ky(w.g,w.t,l);let P=b<28;P===Rt.bossbar.hidden&&(Rt.bossbar.hidden=!P,P&&(Bh(),w.greeted||(w.greeted=!0,Tt("\u932F\u984C\u9B54\u9F8D\u51FA\u73FE\u4E86\uFF01\u9EDE\u7260\u5C31\u6703\u51FA\u984C\uFF0C\u7B54\u5C0D\u624D\u6253\u5F97\u5230"))))}function ov(){let l=u.boss;if(!l||l.busy)return;l.busy=!0,ai(),document.pointerLockElement&&document.exitPointerLock(),u.overlay="ask";let x=Ka[l.st.phase];ko(Rt.ov,{first:l.st.retry,ids:mi(),recent:40,types:x.types,modules:x.modules,title:`\u932F\u984C\u9B54\u9F8D\u30FB${x.name_zh}`,okText:"\u7B54\u5C0D\u4E86\uFF01\u9B54\u9F8D\u88AB\u6253\u4E2D\u4E86",onDone:(b,w,P)=>{u.overlay=null,l.busy=!1,b!=null&&u0(b,w,P&&P.id)}})}function u0(l,x,b){let w=u.boss;if(!w)return;let P=Zy(w.st,l,x,b);if(!l){let V=u.p.x-w.p.x,Y=u.p.z-w.p.z,ut=Math.hypot(V,Y)||1;u.v.x=V/ut*8,u.v.z=Y/ut*8,u.v.y=5,Tt("\u9B54\u9F8D\u62CD\u62CD\u7FC5\u8180\u628A\u4F60\u5439\u958B\u4E86\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01"),Bh();return}if(w.g.userData.hitT=.3,gn("hit","stone"),P.done){av();return}P.phaseUp!=null?(Qy(w.g,P.phaseUp),Tt(`\u9B54\u9F8D\u63DB\u4E86\u984F\u8272\uFF01\u7B2C ${P.phaseUp+1} \u968E\u6BB5\uFF1A${Ka[P.phaseUp].name_zh}`)):Tt(x?"\u6253\u5B57\u984C\uFF01\u9B54\u9F8D\u88AB\u5927\u5927\u6253\u4E2D\u4E86\uFF01":"\u7B54\u5C0D\u4E86\uFF01\u9B54\u9F8D\u88AB\u6253\u4E2D\u4E86\uFF01"),Bh()}function av(){gt.remove(u.boss.g),u.boss=null,Rt.bossbar.hidden=!0,t.coins&&(si(A,jd),X()),Ie("dragon"),ln(),lv()}function lv(){ai(),document.pointerLockElement&&document.exitPointerLock(),u.overlay="ending";let l=Rt.ov;l.innerHTML="",l.hidden=!1;let x=["\u932F\u984C\u9B54\u9F8D\u300C\u5657\u300D\u7684\u4E00\u8072\uFF0C\u8B8A\u56DE\u4E00\u672C\u5C0F\u5C0F\u7684\u932F\u984C\u672C\u3002","\u88E1\u9762\u7684\u6BCF\u4E00\u984C\uFF0C\u4F60\u90FD\u5B78\u6703\u4E86\u3002","","\u4E3B\u89D2\u3000\u4F60","\u5192\u96AA\u3000\u65B9\u584A\u4E16\u754C\u30FB\u52C7\u8005\u5CF6\u4E94\u500B\u50B3\u9001\u9580\u30FB\u6697\u5F71\u754C","\u7DF4\u7FD2\u3000\u55AE\u5B57\u30FB\u6587\u6CD5\u30FB\u53E5\u578B\u30FB\u7247\u8A9E","\u5925\u4F34\u3000\u6751\u6C11\u30FB\u5C0F\u99AC\u30FB\u7926\u8ECA\u30FB\u4E00\u652F\u91E3\u7AFF","",t.coins?`\u734E\u52F5\u3000${jd} \u91D1\u5E63`:"","","\u8B1D\u8B1D\u4F60\u4E00\u8DEF\u7DF4\u7FD2\u82F1\u6587\u3002","\u4E16\u754C\u9084\u5728\uFF0C\u7E7C\u7E8C\u84CB\u4F60\u7684\u57CE\u5821\u5427\uFF01"];l.append(T("div",{class:"ending"},T("div",{class:"paper sun"}),T("div",{class:"paper hill"}),T("div",{class:"paper hill b"}),T("div",{class:"credits"},T("h1",{},"\u65B9\u584A\u4E16\u754C\u50B3\u8AAA"),x.map(b=>T("p",{},b)),T("button",{class:"btn big",onclick:Ne},"\u7E7C\u7E8C\u5192\u96AA"))))}function cv(l){u.riddleBusy||(u.riddleBusy=!0,ai(),document.pointerLockElement&&document.exitPointerLock(),u.overlay="ask",ko(Rt.ov,{ids:mi(),types:["en2zh","zh2en","zh2en-type","phrase-fill"],title:"\u82F1\u6587\u5716\u66F8\u9928\u7684\u9580\uFF1A\u7B54\u5C0D\u5C31\u6703\u6253\u958B",okText:"\u7B54\u5C0D\u4E86\uFF01\u9580\u6162\u6162\u6253\u958B\u4E86",onDone:x=>{if(u.overlay=null,u.riddleBusy=!1,!x){x===!1&&Tt("\u9580\u9084\u9396\u8457\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01");return}for(let b=-2;b<=2;b++){let w=g.get(yt.get(l.x,l.y+b,l.z));w&&w.interact==="riddle"&&yt.set(l.x,l.y+b,l.z,0)}Ie("library"),u.dirtyMeta=!0,gn("door")}}))}function uv(){let l=se.stele;if(it.mathStele||!t.coins||e!=="overworld"||!l||Math.hypot(l.x-u.p.x,l.z-u.p.z)>16||![[-4,-4],[4,-4],[-4,4],[4,4]].every(([V,Y])=>yt.ready(l.x+V,l.z+Y)))return;let x=[u.p].concat(ze.list.filter(V=>!V.gone).map(V=>V.p)),b=g.flat,w=yp(l,{free:(V,Y,ut)=>{let mt=yt.get(V,Y,ut);return!mt||!!b.plant[mt]},solid:(V,Y,ut)=>b.solid[yt.get(V,Y,ut)]===1&&b.opaque[yt.get(V,Y,ut)]===1,busy:(V,Y)=>x.some(ut=>Math.abs(ut.x-V-.5)<1.2&&Math.abs(ut.z-Y-.5)<1.2)});if(!w)return;let P=g.num("math_stele");yt.set(w.x,w.y,w.z,P),yt.set(w.x,w.y+1,w.z,P),it.mathStele=w.x+","+w.y+","+w.z,u.dirtyMeta=!0,Tt("\u7DF4\u7FD2\u77F3\u7891\u65C1\u908A\u591A\u4E86\u4E00\u5EA7\u85CD\u8272\u7684\u300C\u6578\u5B78\u77F3\u7891\u300D")}function hv(){if(uv(),!C.stats.village&&e==="overworld"){for(let l of L.villages.around(u.p.x-30,u.p.z-30,u.p.x+30,u.p.z+30))if(Math.hypot(l.x-u.p.x,l.z-u.p.z)<22){Ie("village");break}}for(let l of qd(F,d,Z,vi())){if(u.dirtyMeta=!0,l.kind==="tut"){gn("pickup"),F.tut.done&&Tt("\u65B0\u624B\u6559\u5B78\u5B8C\u6210\u4E86\uFF01\u63A5\u4E0B\u4F86\u770B\u300C\u624B\u518A\u300D\u7684\u4E3B\u7DDA");continue}let x=t.coins?l.q.coins|0:0;x&&(si(A,x),X()),Tt((l.kind==="main"?"\u4E3B\u7DDA\u5B8C\u6210\uFF1A"+l.q.title:"\u4ECA\u65E5\u4EFB\u52D9\u5B8C\u6210\uFF1A"+l.q.text)+(x?`\u3000+${x} \u91D1\u5E63`:""))}Vh()}function fv(l){if(l==="lair")return e==="shadow"?{x:ns.x+.5,z:ns.z+.5}:null;if(e!=="overworld")return null;if(l==="stele"&&se.stele)return{x:se.stele.x+.5,z:se.stele.z+.5};if(l==="portal"&&se.portal)return{x:se.portal.x+.5,z:se.portal.z+.5};if(l==="village"){if(!u.vilHint||Date.now()-u.vilHint.t>3e3){let x=null,b=1/0;for(let w of L.villages.around(u.p.x-400,u.p.z-400,u.p.x+400,u.p.z+400)){let P=Math.hypot(w.x-u.p.x,w.z-u.p.z);P<b&&(b=P,x=w)}u.vilHint={t:Date.now(),v:x}}return u.vilHint.v?{x:u.vilHint.v.x,z:u.vilHint.v.z}:null}return null}let h0="";function Vh(l){let x=!F.tut.done&&d.tutorial[F.tut.step],b=Xd(F,d),w=x||b,P=x?F.tut.step+(u.touch?"t":"d"):"";if((l||P!==h0)&&(h0=P,Rt.tut.hidden=!x,Rt.tut.innerHTML="",x&&Rt.tut.append(T("b",{},`\u65B0\u624B\u6559\u5B78 ${F.tut.step+1}/${d.tutorial.length}`),T("span",{},x.text),T("small",{},u.touch?x.touch:x.desk),T("button",{class:"link",onclick:()=>{zu(F,d),u.dirtyMeta=!0,Vh(!0)}},"\u8DF3\u904E\u6559\u5B78"))),Rt.obj.hidden=!w||!u.started,!w)return;u.objTarget=fv(w.hint),Rt.objArrow.hidden=!u.objTarget;let V=u.objTarget?Math.round(Math.hypot(u.objTarget.x-u.p.x,u.objTarget.z-u.p.z)):0;Rt.objText.textContent=(x?"":"\u4E3B\u7DDA\uFF1A")+(x?x.text:b.text)+(u.objTarget&&V>4?`\uFF08\u7D04 ${V} \u683C\uFF09`:"")}function dv(){let l=Rt.ov;l.innerHTML="",l.hidden=!1;let x=T("div",{class:"quest-list"});d.main.forEach((w,P)=>x.append(T("div",{class:"quest-item"+(P<F.main?" done":P===F.main?" cur":"")},T("b",{},(P<F.main?"\u2713 ":"")+w.title),T("small",{},w.text+(w.coins&&t.coins?`\u3000\u734E\u52F5 ${w.coins} \u91D1\u5E63`:"")))));let b=T("div",{class:"quest-list"});(F.daily?F.daily.picks:[]).forEach(w=>{let P=d.daily.find(Y=>Y.id===w),V=F.daily.done.includes(w);b.append(T("div",{class:"quest-item"+(V?" done":" cur")},T("b",{},(V?"\u2713 ":"")+P.text),T("small",{},`${V?P.need:$d(F,d,Z,w)} / ${P.need}`+(P.coins&&t.coins?`\u3000\u734E\u52F5 ${P.coins} \u91D1\u5E63`:""))))}),l.append(T("div",{class:"panel"},T("div",{class:"p-head"},T("h2",{},"\u5192\u96AA\u624B\u518A"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Ne},"\xD7")),T("h3",{},"\u4ECA\u65E5\u4EFB\u52D9\uFF08\u6BCF\u5929\u63DB 3 \u500B\uFF09"),b,T("h3",{},`\u4E3B\u7DDA\u3000${Math.min(F.main,d.main.length)} / ${d.main.length}`),x,T("p",{class:"muted"},F.tut.done?"\u65B0\u624B\u6559\u5B78\u53EF\u4EE5\u5728\u300C\u8A2D\u5B9A\u300D\u91CD\u65B0\u770B\u3002":`\u65B0\u624B\u6559\u5B78\u9032\u884C\u4E2D\uFF1A\u7B2C ${F.tut.step+1} \u6B65`))),setTimeout(()=>{let w=l.querySelector(".quest-item.cur");w&&w.scrollIntoView&&w.scrollIntoView({block:"nearest"})},0)}function f0(){Sh||!qt.requestPointerLock||qt.requestPointerLock()}addEventListener("keydown",l=>{if(l.target&&l.target.tagName==="INPUT")return;let x=l.key.toLowerCase();if(x==="e"){u.overlay==="inv"?Ne():!u.overlay&&Qe("inv"),l.preventDefault();return}if(u.overlay!=="dead"&&!(u.overlay==="ask"||u.overlay==="quest")){if(x==="escape"&&J.run&&!u.overlay){Vr();return}if(x==="escape"&&u.overlay){u.overlay==="quiz"?(Rt.ov.hidden=!0,Rt.ov.innerHTML="",u.overlay=null):Ne();return}if(!u.overlay){if(x==="shift"&&u.ride){$o();return}u.keys[x]=!0,l.code==="Space"&&(u.keys[" "]=!0,l.preventDefault()),x>="1"&&x<="9"&&(u.sel=+x-1,wt()),x==="f"&&sn(),x==="v"&&Vi(),x==="m"&&Qe("map"),x==="k"&&Qe("ach"),x==="j"&&Qe("quests")}}}),addEventListener("keyup",l=>{u.keys[l.key.toLowerCase()]=!1,l.code==="Space"&&(u.keys[" "]=!1)}),addEventListener("blur",()=>{u.keys={},ai()}),qt.addEventListener("mousedown",l=>{if(!(u.touch||u.overlay)){if(document.pointerLockElement!==qt){f0();return}if(l.button===0){let x=pi("center");if(x){rs(x);return}u.mining.active=!0,u.mining.src="center"}if(l.button===2){let x=pi("center");if(x&&x.kind==="vehicle"){gl(x.veh);return}if(x&&x.kind==="robot"){Br();return}if(Yo("bow")){_l();return}Fr(Mi("center")),u.placeRepeat=.3,u.rightHeld=!0}}}),addEventListener("mouseup",l=>{l.button===0&&ai(),l.button===2&&(u.rightHeld=!1,u.charge&&vl("center"))}),qt.addEventListener("contextmenu",l=>l.preventDefault()),addEventListener("mousemove",l=>{document.pointerLockElement===qt&&(u.yaw-=l.movementX*.0024,u.pitch=Math.max(-1.55,Math.min(1.55,u.pitch-l.movementY*.0024*(u.invert?-1:1))))}),addEventListener("wheel",l=>{u.overlay||u.touch||(u.sel=(u.sel+(l.deltaY>0?1:8))%9,wt())},{passive:!0}),document.addEventListener("pointerlockchange",()=>{Rt.root.classList.toggle("locked",document.pointerLockElement===qt)});let Ko=new Map;function pv(l){u.touch!==l&&(u.touch=l,Rt.root.classList.toggle("touch",l),document.body.classList.toggle("is-touch",l))}Rt.root.classList.toggle("touch",u.touch),document.body.classList.toggle("is-touch",u.touch),qt.addEventListener("pointerdown",l=>{if(l.pointerType!=="touch"||(pv(!0),u.overlay))return;if(l.preventDefault(),(document.body.classList.contains("lefty")?l.clientX>innerWidth*.6:l.clientX<innerWidth*.4)&&l.clientY>innerHeight*.35&&!u.joy.active){u.joy={x:0,y:0,active:!0,id:l.pointerId,ox:l.clientX,oy:l.clientY},Rt.joy.style.transform=`translate(${l.clientX-60}px, ${l.clientY-60}px)`,Rt.joy.hidden=!1,Rt.knob.style.transform="translate(0px,0px)",Ko.set(l.pointerId,{kind:"joy"});return}let x={kind:"look",x:l.clientX,y:l.clientY,sx:l.clientX,sy:l.clientY,t0:performance.now(),drag:!1,hold:!1,bow:Yo("bow")};x.timer=setTimeout(()=>{if(x.drag)return;if(x.bow){x.charging=_l(x.t0);return}let b=pi("screen",x.x,x.y);if(b&&b.kind==="vehicle"){Th(b.veh),x.vehHit=!0;return}x.hold=!0,u.mining.active=!0,u.mining.src="screen",u.mining.sx=x.x,u.mining.sy=x.y},280),Ko.set(l.pointerId,x),u.touchPress=x},{passive:!1}),addEventListener("pointermove",l=>{let x=Ko.get(l.pointerId);if(!x)return;if(x.kind==="joy"){let P=l.clientX-u.joy.ox,V=l.clientY-u.joy.oy,Y=Math.hypot(P,V),ut=55;Y>ut&&(P*=ut/Y,V*=ut/Y),u.joy.x=P/ut,u.joy.y=V/ut,Rt.knob.style.transform=`translate(${P}px,${V}px)`;return}let b=l.clientX-x.x,w=l.clientY-x.y;x.x=l.clientX,x.y=l.clientY,!x.drag&&!x.charging&&Math.hypot(x.x-x.sx,x.y-x.sy)>12&&(x.drag=!0,clearTimeout(x.timer),x.hold&&(ai(),x.hold=!1)),x.drag?(u.yaw-=b*.0055,u.pitch=Math.max(-1.55,Math.min(1.55,u.pitch-w*.0055*(u.invert?-1:1)))):x.hold&&(u.mining.sx=x.x,u.mining.sy=x.y)});let d0=l=>{let x=Ko.get(l.pointerId);if(x){if(Ko.delete(l.pointerId),u.touchPress===x&&(u.touchPress=null),x.kind==="joy"){u.joy={x:0,y:0,active:!1},Rt.joy.hidden=!0;return}if(clearTimeout(x.timer),x.hold)ai();else if(x.charging)vl("screen",x.x,x.y);else if(!x.drag&&performance.now()-x.t0<280&&!u.overlay&&D.slots[u.sel]&&D.slots[u.sel].id==="bow")Fr(Mi("screen",x.x,x.y));else if(!x.drag&&performance.now()-x.t0<280&&!u.overlay){let b=pi("screen",x.x,x.y);b&&b.kind==="vehicle"?gl(b.veh):b?rs(b):Fr(Mi("screen",x.x,x.y))}}};addEventListener("pointerup",d0),addEventListener("pointercancel",d0);let p0=(l,x,b)=>{l.addEventListener("pointerdown",w=>{w.preventDefault(),w.stopPropagation(),x()}),l.addEventListener("pointerup",b),l.addEventListener("pointercancel",b),l.addEventListener("pointerleave",b)};p0(Rt.bJump,()=>{u.jumpHeld=!0},()=>{u.jumpHeld=!1}),p0(Rt.bDown,()=>{u.downHeld=!0},()=>{u.downHeld=!1}),Rt.bFly.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),sn()}),Rt.bPlace.addEventListener("pointerdown",l=>{if(l.preventDefault(),l.stopPropagation(),Yo("bow")){_l();return}Fr(Mi("center"))}),["pointerup","pointercancel","pointerleave"].forEach(l=>Rt.bPlace.addEventListener(l,()=>{u.charge&&vl("center")})),document.addEventListener("touchmove",l=>{l.target.closest(".scroll, .panel")||l.preventDefault()},{passive:!1}),["gesturestart","gesturechange","dblclick"].forEach(l=>document.addEventListener(l,x=>x.preventDefault(),{passive:!1})),Rt.start.hidden=!1,Rt.go.onclick=()=>{Rt.start.hidden=!0,u.started=!0,u.paused=!1,Rt.root.classList.add("started"),mr(),u.touch||f0()};async function ln(l){if(u.resetting)return;u.ride&&u.ride.veh&&(u.ride.veh.p={x:u.p.x,y:u.p.y,z:u.p.z},u.ride.veh.yaw=u.ride.yaw);let x={hw_meta:{v:1,seed:N,time:u.time,build:km},hw_player:{dims:Object.assign({},u.dimPos,{[e]:{x:u.p.x,y:u.p.y,z:u.p.z,yaw:u.yaw}}),x:u.p.x,y:u.p.y,z:u.p.z,yaw:u.yaw,pitch:u.pitch,fly:u.fly,sel:u.sel,hp:vt.hp,bed:u.bed,armor:u.armor,armorDur:u.armorDur,horse:u.horseMob&&!u.horseMob.gone?{x:u.horseMob.p.x,y:u.horseMob.p.y,z:u.horseMob.p.z,saddled:!!u.horseMob.saddled}:u.horse,pets:cm(ze.list).concat(u.petsPending).slice(0,Pr)},hw_inventory:Ya(D),hw_coins:Vy(A),[i("hw_furnaces")]:nt,[i("hw_chests")]:Object.fromEntries(Object.entries(xt).map(([b,w])=>[b,Ya(w)])),[i("hw_crops")]:Dt,hw_quests:it,hw_portal_claimed:ft.slice(-200),hw_ach:C,hw_story:F,[i("hw_vehicles")]:u.vehicles.map(b=>({kind:b.kind,x:b.p.x,y:b.p.y,z:b.p.z,yaw:b.yaw,wy:b.y,st:b.st?{x:b.st.x,y:b.st.y,z:b.st.z,shape:b.st.shape,from:b.st.from,s:b.st.s}:null}))};Object.assign(x,k_()),rt.dirty&&(l||Date.now()-(u.mapSavedAt||0)>3e4)&&(x[i("hw_map")]=rt.serialize(),u.mapSavedAt=Date.now());for(let b of u.dirty){let w=k.get(b);w&&(x[s+b]=Jd(w))}u.dirty.clear(),u.dirtyMeta=!1;try{await el(x),u.lastSave=Date.now()}catch(b){console.warn("save failed",b),!u.quotaWarned&&b&&(b.name==="QuotaExceededError"||/quota/i.test(b.message||""))&&(u.quotaWarned=!0,Tt("\u5B58\u6A94\u7A7A\u9593\u4E0D\u5920\u4E86\uFF01\u8ACB\u5230\u300C\u8A2D\u5B9A\u300D\u532F\u51FA\u4E16\u754C\u5099\u4EFD\uFF0C\u6216\u8ACB\u5927\u4EBA\u6E05\u4E00\u4E0B\u700F\u89BD\u5668\u7A7A\u9593"))}}setInterval(()=>{u.started&&ln()},8e3),document.addEventListener("visibilitychange",()=>{document.hidden&&u.started&&ln(!0),document.hidden||Xo()}),addEventListener("storage",l=>{l.key===ss.default.KEY&&Xo()}),addEventListener("pagehide",()=>{u.started&&ln(!0)}),u.stats={mined:0,placed:0};function m0(){let l=innerWidth,x=innerHeight;ce.setSize(l,x,!1),pt.aspect=l/x,pt.updateProjectionMatrix()}addEventListener("resize",m0),m0(),X(),wt(),G(),an(),t.creative&&(Ns("#coinpill").hidden=!0,Ns("#modebadge").hidden=!1,Rt.btnShop.hidden=!0,Rt.hearts.hidden=!0),(Array.isArray(S.vehs)?S.vehs:[]).forEach(l=>{l&&(l.kind==="boat"||l.kind==="sled"||l.kind==="minecart"&&l.st)&&ml(l.kind,l,l.yaw||0,l.kind==="sled"?{}:l.kind==="boat"?{y:l.wy}:{st:Object.assign({v:0,lastIn:0},l.st)})}),O(),setInterval(O,6e4),_t(),e==="shadow"&&(Ie("shadow"),setTimeout(()=>Tt("\u9019\u88E1\u662F\u6697\u5F71\u754C\uFF01\u932F\u984C\u9B54\u9F8D\u5728\u524D\u9762\u7684\u5E73\u53F0\u4E0A\uFF1B\u56DE\u5BB6\u8D70\u9032\u5F8C\u9762\u7684\u50B3\u9001\u9580"),600)),addEventListener("pageshow",l=>{l.persisted&&_t(),Xo()}),Wo(),Gm(),Xo();let g0=performance.now(),Ml=0,Hh=0,mv=new De("#EFEBDD"),gv=new De("#22302F"),yv=new De("#E6B48C");function y0(l){requestAnimationFrame(y0);let x=(l-g0)/1e3;g0=l;let b=Math.min(.05,x);u.frames.push(x*1e3),u.frames.length>4e3&&u.frames.shift(),yt.update(u.p.x,u.p.z);let w=yt.ready(u.p.x,u.p.z);if(u.auto&&bv(b),u.started&&!u.overlay&&w&&_v(b),u.started&&w&&!u.travelling){let Re=g.get(yt.get(u.p.x,u.p.y+.2,u.p.z));Re&&Re.interact==="shadow_portal"?!u.portalLock&&t.portals&&(u.portalT=(u.portalT||0)+b,u.portalT>1&&sv(e==="shadow"?"overworld":"shadow")):(u.portalLock=!1,u.portalT=0)}u.started&&!u.dead&&Zp(vt,b)&&(G(),u.dirtyMeta=!0),u.time=(u.time+b/dE)%1;let P=u.time*Math.PI*2,V=Math.sin(P),Y=e==="shadow"?.42:Math.min(1,Math.max(0,(V+.12)/.42));St.copy(gv).lerp(mv,Y);let ut=Math.max(0,1-Math.abs(V)/.3)*(Y>.05?1:.4);if(St.lerp(yv,ut*.55),e==="shadow"&&St.set("#1C2620"),!(t.creative&&Xn("hw_weather","on")==="off")?Op(u.weather,b):u.weather.level=0,u.ambT=(u.ambT||0)+b,u.ambT>1){u.ambT=0;let Re=Math.floor(u.p.x),Vt=Math.floor(u.p.z),ge=!1;for(let rn=2;rn<14&&!ge;rn++)g.flat.opaque[yt.get(Re,Math.floor(u.p.y)+rn,Vt)]&&(ge=!0);u.underground=ge&&u.p.y<L.height(Re,Vt)-4,u.biome=L.biomeOf(Re,Vt),u.biome==="snowfield"&&e==="overworld"&&!C.stats.snowfield&&(Ie("snowfield"),Tt("\u4F86\u5230\u96EA\u539F\u4E86\uFF01\u51B0\u4E0A\u6ED1\u6ED1\u7684\uFF0C\u5C0F\u5FC3\u8D70"));let nn=Np({day:Y,underground:u.underground});nn!==u.musicScene&&(u.musicScene=nn,Lp(Up[nn]))}let dt=u.underground||e==="shadow"?null:zp(u.biome,u.weather),Bt=dt?u.weather.level:0;Bt&&St.lerp(u.rainSky||(u.rainSky=new De("#8E9590")),.45*Bt),Qt(b,pt.position,dt),Dp(dt==="rain"?Bt:0),cr(u.overlay==="quiz"||u.overlay==="math"||u.overlay==="ask"||u.overlay==="quest"),le.uniforms.uDay.value=Y*(1-.3*Bt),le.uniforms.uFog.value.set(...xv(St));let be=ri();u.eyeOff*=Math.pow(5e-4,b);let Te=In();if(u.view==="tp"){let Re=Co(be,{x:-Te.x,y:-Te.y,z:-Te.z},4,jn,ge=>g.flat.opaque[ge]===1),Vt=Re?Math.max(.4,Re.dist-.25):4;pt.position.set(be.x-Te.x*Vt,be.y-Te.y*Vt,be.z-Te.z*Vt)}else pt.position.set(be.x,be.y,be.z);pt.rotation.set(u.pitch,u.yaw,0);let ke=pt.far*.8;if(un.position.set(pt.position.x+Math.cos(P)*ke,pt.position.y+Math.sin(P)*ke,pt.position.z+.25*ke),un.scale.setScalar(ke*.14),Ge.position.set(pt.position.x-Math.cos(P)*ke,pt.position.y-Math.sin(P)*ke,pt.position.z-.25*ke),Ge.scale.setScalar(ke*.1),un.visible=Ge.visible=e!=="shadow",ue.visible=u.view==="tp",ue.visible){ue.position.set(u.p.x,u.p.y+(u.ride?R_[u.ride.kind]:0),u.p.z),ue.rotation.y=u.yaw;let Re=Math.hypot(u.v.x,u.v.z),Vt=Math.sin(l/120)*Math.min(1,Re/4)*.7;te.rotation.x=Vt,xe.rotation.x=-Vt,Me.rotation.x=-Vt,Oe.rotation.x=Vt;let ge=.35+.65*Y;ue.children.forEach(nn=>nn.material.color.copy(nn.userData.base).multiplyScalar(ge))}for(let Re in et)et[Re].color.setScalar(.4+.6*Y);Qm.color.setScalar(.5+.5*Y);for(let Re in Ho)Ho[Re].color.copy(Ho[Re].userData.base).multiplyScalar(.35+.65*Y);u.ride&&u.ride.obj&&(u.ride.obj.position.set(u.p.x,u.p.y,u.p.z),u.ride.obj.rotation.y=u.ride.yaw,u.ride.obj.rotation.x=u.ride.pitch||0);let Ye=u.started&&!u.overlay?u.mining.active&&u.mining.src==="screen"?Mi("screen",u.mining.sx,u.mining.sy):Mi("center"):null;if(Ye){Fe.visible=!0;let Re=oi(Ye.n);if(Re){let Vt=1,ge=1,nn=1,rn=0,zn=0,Pi=0;for(let yi of Re)Vt=Math.min(Vt,yi[0]),ge=Math.min(ge,yi[1]),nn=Math.min(nn,yi[2]),rn=Math.max(rn,yi[3]),zn=Math.max(zn,yi[4]),Pi=Math.max(Pi,yi[5]);Fe.scale.set(rn-Vt,zn-ge,Pi-nn),Fe.position.set(Ye.x+(Vt+rn)/2,Ye.y+(ge+zn)/2,Ye.z+(nn+Pi)/2)}else Fe.scale.set(1,1,1),Fe.position.set(Ye.x+.5,Ye.y+.5,Ye.z+.5)}else Fe.visible=!1;let xn=u.touchPress;if(X_(!u.started||u.overlay||u.mining.active?null:u.touch?xn&&!xn.drag&&!xn.hold?Mi("screen",xn.x,xn.y):null:Ye),u.mining.active&&Ye){let Re=Ye.x+","+Ye.y+","+Ye.z;Re!==u.mining.k&&(u.mining.k=Re,u.mining.t=0),u.mining.t+=b;let Vt=t.creative?g.get(Ye.n).hardness<0?1/0:t.breakTime:Fo(g.get(Ye.n),Hm()).time;if(Vt===1/0)Ee.visible=!1,u.mining.warned||(Tt(g.name(Ye.n)+"\u6316\u4E0D\u52D5"),u.mining.warned=!0);else{u.mining.tick=(u.mining.tick||0)+b,u.mining.tick>.25&&(u.mining.tick=0,gn("hit",hr(g.get(Ye.n))));let ge=u.mining.t/Vt;Ee.visible=!0,Ee.position.copy(Fe.position),Ee.scale.copy(Fe.scale),Ee.material.map=Se[Math.min(3,Math.floor(ge*4))],ge>=1&&(L_(Ye),u.mining.k="",u.mining.t=0,Ee.visible=!1)}}else Ee.visible=!1,u.mining.active||(u.mining.warned=!1);if(u.rightHeld&&!u.overlay&&(u.placeRepeat-=b,u.placeRepeat<=0&&(Fr(Mi("center")),u.placeRepeat=.25)),u.charge)if(u.overlay||!Yo("bow"))s0();else{let Re=rh((performance.now()-u.charge.t0)/1e3);Rt.chargeBar.style.width=Math.round(Re*100)+"%",Rt.charge.classList.toggle("full",Re>=sh)}if(vv(b),K_(u.overlay?0:b),G_(b,Y),u.fish){let Re=Pd(u.fish,b),Vt=D.slots[u.sel];!Vt||Vt.id!=="fishing_rod"||Math.hypot(u.p.x-u.fish.at.x,u.p.z-u.fish.at.z)>16?Nh():(Re==="bite"?(Tt("\u9B5A\u4E0A\u9264\u4E86\uFF01\u5FEB\u9EDE\u4E00\u4E0B\uFF01"),gn("pickup")):Re==="escape"&&Tt("\u9B5A\u6E9C\u8D70\u4E86\uFF0C\u518D\u7B49\u7B49\u770B"),kh.position.set(u.fish.at.x,u.fish.at.y-.05+(u.fish.phase==="bite"?-.18:Math.sin(l/400)*.03),u.fish.at.z))}if(u.netT=(u.netT||0)+b,u.netT>.25&&(u.netT=0,Q.sendState({x:u.p.x,y:u.p.y,z:u.p.z,yaw:u.yaw,dim:e,ride:u.ride?u.ride.kind:null})),u.started){u.lookAcc=(u.lookAcc||0)+Math.min(1,Math.abs(u.yaw-(u.lastYaw??u.yaw))+Math.abs(u.pitch-(u.lastPitch??u.pitch))),u.lastYaw=u.yaw,u.lastPitch=u.pitch;let Re=Math.hypot(u.p.x-(u.lastPx??u.p.x),u.p.z-(u.lastPz??u.p.z));Re<2&&(u.walkAcc=(u.walkAcc||0)+Re),u.lastPx=u.p.x,u.lastPz=u.p.z,u.storyT=(u.storyT||0)+b,u.storyT>.5&&(u.storyT=0,hv())}if(u.objTarget&&!Rt.objArrow.hidden){let Re=u.objTarget,Vt=Math.atan2(-(Re.x-u.p.x),-(Re.z-u.p.z))-u.yaw;Rt.objArrow.style.transform="rotate("+-Vt+"rad)"}if(u.started&&!document.hidden&&!u.dead&&(u.playT=(u.playT||0)+b,u.playT>1800&&(u.playT=0,Rt.rest.hidden=!1,gn("pickup"))),u.mapT=(u.mapT||0)+b,u.mapT>.3&&(u.mapT=0,rt.scan(yt,u.mapDirty),bl&&nv()),u.cropT=(u.cropT||0)+b,u.cropT>2){u.cropT=0;let Re=Date.now();for(let Vt in Dt){let[ge,nn,rn]=Vt.split(",").map(Number);if(!yt.ready(ge,rn))continue;let zn=g.get(yt.get(ge,nn,rn));if(!zn||!zn.crop){delete Dt[Vt];continue}let Pi=bp(Dt[Vt].t,Re,Dt[Vt].wet);Pi>(zn.stage|0)&&(yt.set(ge,nn,rn,g.num("wheat_"+Pi)),u.dirtyMeta=!0)}}Nr(u.overlay?0:b,Y,l),rv(u.overlay?0:b);for(let Re in nt){let Vt=nt[Re];Vt.jobs.length&&(Gp(Vt,b),u.dirtyMeta=!0,u.overlay==="furnace"&&Re===Cn&&(u.furnUi=(u.furnUi||0)+b)>.5&&(u.furnUi=0,de()))}ce.render(gt,pt),Ml+=x,Hh++,Ml>.5&&(Rt.dbg&&(Rt.dbg.textContent=`${Math.round(Hh/Ml)} fps \xB7 \u5340\u584A ${yt.stats.loaded} \xB7 ${by[L.biomeOf(Math.floor(u.p.x),Math.floor(u.p.z))]} \xB7 ${u.p.x.toFixed(1)}, ${u.p.y.toFixed(1)}, ${u.p.z.toFixed(1)}`),Ml=0,Hh=0),!w&&u.started?Rt.loading.hidden=!1:Rt.loading.hidden=!0}function xv(l){let x=l.getHexString();return[parseInt(x.slice(0,2),16)/255,parseInt(x.slice(2,4),16)/255,parseInt(x.slice(4,6),16)/255]}function _v(l){let x=u.keys,b=(x.d?1:0)-(x.a?1:0),w=(x.w?1:0)-(x.s?1:0);u.joy.active&&(b=u.joy.x,w=-u.joy.y);let P=Math.min(1,Math.hypot(b,w));if(P>0){let yi=Math.hypot(b,w);b=b/yi*P,w=w/yi*P}let V=-Math.sin(u.yaw),Y=-Math.cos(u.yaw),ut=Math.cos(u.yaw),mt=-Math.sin(u.yaw),dt=u.ride&&u.ride.kind==="sled"?u.ride:null;if(u.ride&&!dt&&u.ride.kind!=="horse"){Y_(l,b,w,V,Y,ut,mt);return}let Bt=x.control||!u.fly&&x.shift||u.joy.active&&P>.92,be=jn(u.p.x,u.p.y+.1,u.p.z),Te=jn(u.p.x,u.p.y+1,u.p.z),ke=g.flat.liquid[be]===1||g.flat.liquid[Te]===1,Ye=!u.fly&&(g.flat.climb[be]===2||g.flat.climb[Te]===2);Ye!==!!u.climbing&&(u.climbing=Ye,Rt.root.classList.toggle("climbing",Ye));let xn=u.fly?10:u.ride?8.5:ke?2.6:Bt?6.2:4.3,Re=(V*w+ut*b)*xn,Vt=(Y*w+mt*b)*xn,ge=(x[" "]||u.jumpHeld)&&!(dt&&!ke),nn=u.fly&&x.shift||u.downHeld;if(u.fly)u.v.x=Re,u.v.z=Vt,u.v.y=((ge?1:0)-(nn?1:0))*8;else{let yi=u.onGround?jn(u.p.x,u.p.y-.05,u.p.z)===kt&&!u.ride?2:14:5,_0=1-Math.exp(-yi*l);if(dt){let qr=yt.get(Math.floor(u.p.x),Math.floor(u.p.y-.05),Math.floor(u.p.z));dt.surf=d_(dt.surf,g.flat.solid[qr]?g.get(qr).id:null,ke),p_(u.v,Re/xn,Vt/xn,dt.surf,l),Math.hypot(u.v.x,u.v.z)>.3&&(dt.yaw=Math.atan2(-u.v.x,-u.v.z))}else u.v.x+=(Re-u.v.x)*_0,u.v.z+=(Vt-u.v.z)*_0;if(ke)u.v.y-=9*l,u.v.y<-3&&(u.v.y=-3),ge&&(u.v.y=3.4);else if(!dt&&(g.flat.climb[be]||g.flat.climb[Te])){let qr=Ye,Mv=nn||qr&&x.shift;u.v.y=ge||!qr&&w>.1?3.2:Mv?-3:qr?0:Math.max(u.v.y-28*l,-1.5),u.fallTop=u.p.y}else u.v.y-=28*l,u.v.y<-40&&(u.v.y=-40),ge&&u.onGround&&(u.v.y=u.ride?10.5:8.6,u.onGround=!1)}let rn=u.onGround,zn=Pu(u.p,u.v,l,Ut,{canStep:!u.fly,grounded:u.onGround});if(u.onGround=zn.onGround,zn.stepped&&(u.eyeOff-=zn.stepped),u.fallTop==null||u.fly||ke||u.onGround&&rn?u.fallTop=u.p.y:u.onGround||(u.fallTop=Math.max(u.fallTop,u.p.y)),u.onGround&&!rn){let yi=Yp(u.fallTop-u.p.y,{water:ke,flying:u.fly});yi&&(It(yi),Tt("\u54CE\u5440\uFF0C\u6454\u4E86\u4E00\u4E0B")),u.fallTop=u.p.y}let Pi=Math.hypot(u.v.x,u.v.z);u.onGround&&!u.fly&&!dt&&Pi>1&&(u.stepT=(u.stepT||0)+l*Pi,u.stepT>1.8&&(u.stepT=0,gn("step",hr(g.get(jn(u.p.x,u.p.y-.5,u.p.z)))))),u.p.y<-20&&(u.p={x:se.x,y:se.y+1,z:se.z},u.v={x:0,y:0,z:0},u.fallTop=u.p.y)}function vv(l){let x=u.p.x,b=u.p.y+.9,w=u.p.z;for(let P=u.drops.length-1;P>=0;P--){let V=u.drops[P];V.age+=l;let Y=x-V.p.x,ut=b-V.p.y,mt=w-V.p.z,dt=Math.hypot(Y,ut,mt);if(dt<1.5&&V.age>.25&&wn(D,V.id,1,y)===0){gt.remove(V.s),u.drops.splice(P,1),u.dirtyMeta=!0,wt(),gn("pickup");continue}if(dt<4.5&&V.age>.25?(V.v.x=Y/dt*6,V.v.y=ut/dt*6,V.v.z=mt/dt*6,V.p.x+=V.v.x*l,V.p.y+=V.v.y*l,V.p.z+=V.v.z*l):(V.v.y-=18*l,V.v.x*=.9,V.v.z*=.9,Pu(V.p,V.v,l,Ut,{w:.25,h:.25})),V.age>300){gt.remove(V.s),u.drops.splice(P,1);continue}V.s.position.set(V.p.x,V.p.y+.2+Math.sin(V.age*3)*.06,V.p.z)}}u.auto=wh.get("auto")==="walk";let x0=0;function bv(l){u.started||Rt.go.click(),x0+=l,u.keys.w=!0,u.keys[" "]=x0%1.6<.15,u.yaw+=l*.08}window.HW={MS:xp,sprint:Do,build:km,TEST:Sh,G:u,reg:g,inv:D,wallet:A,world:yt,Inv:ja,Aud:kp,Amb:Bp,chests:xt,crops:Dt,Farm:Ip,clickSlot:hn,MODE:n,RULE:t,switchMode:en,questState:it,tradesJson:p,spawnVillagers:Us,terr:L,claimPortalRewards:_t,portals:K,claimedIds:ft,mobS:ze,mobDefs:oe,spawnMob:Yn,hitMob:rs,mobAt:pi,surfaceY:On,health:vt,hurt:It,Health:Qp,furnaces:nt,Smelt:qp,smeltList:Ot,recipes:v,craftCtx:_e,breakInfo:Fo,start(){Rt.go.click()},state(){return{pos:{...u.p},coins:A.coins,inv:Ya(D),loaded:yt.stats.loaded,stats:{...u.stats},overlay:u.overlay,fly:u.fly}},lookAt(l,x,b){let w=ri(),P=l-w.x,V=x-w.y,Y=b-w.z;u.yaw=Math.atan2(-P,-Y),u.pitch=Math.atan2(V,Math.hypot(P,Y))},target(){let l=Mi("center");return l&&{x:l.x,y:l.y,z:l.z,n:l.n,face:l.face}},mine(l){l?(u.mining.active=!0,u.mining.src="center"):ai()},use(){return Fr(Mi("center"))},key(l,x){u.keys[l]=x},robot:{RB:J,RW:os,Robot:Cm,grant:Xo,RWO:Go,stepS:Rh,place:Xm,open:Br,run:Zm,stop:Vr,recall:jm,come:Ph,step:Jm,next:()=>{J.run&&qo()},give:$m,takeAll:Ym,spawn(l,x,b,w=0){J.out={x:l,y:x,z:b,d:w},Wo()},state:()=>({given:J.given,out:J.out&&{...J.out},r:J.r&&{...J.r},bag:xh(J.bag),size:J.bag.slots.length,name:J.name,running:!!J.run,actions:J.run?J.run.m.state.actions:0,model:!!J.obj,flag:J.flag&&[...J.flag],panel:!!J.panel,hud:!J.hud.hidden,caps:{...qn.caps},stepping:!!(J.run&&J.run.step),bubble:J.obj&&J.obj.userData.say?J.obj.userData.say.userData.text:null,hat:!!(J.obj&&J.obj.userData.hat),call:!J.call.hidden})},books:zs,booksJson:m,shootArrow:Uh,Arch:sm,Pets:hm,petClick:n0,startCharge:_l,releaseCharge:vl,achDefs:U,buildsJson:_,Build:_m,acceptBuild:a0,buildDone:c0,buildHere:l0,buildCells:o0,areaBox:pr,open:Qe,close:Ne,save:ln,spawn:se,dismount:$o,Rail:Cd,ach:C,mapv:rt,Fish:kd,bump:Ie,bank:j,net:Q,backupData:pn,applyPrefs:st,story:F,Story:Yd,QJ:d,DIM:e,bossDamage:u0,Shadow:Od,hitVehicle:Th,rideVehicle:gl,ghostState:()=>({visible:Hr.visible,sy:Lh[0].scale.y,two:Lh[1].visible}),perf(){return{frames:u.frames.slice(),meshMs:yt.stats.meshMs.slice(),genMs:yt.stats.genMs.slice(),loaded:yt.stats.loaded}},resetPerf(){u.frames.length=0,yt.stats.meshMs.length=0,yt.stats.genMs.length=0},info:()=>({calls:ce.info.render.calls,tris:ce.info.render.triangles,geos:ce.info.memory.geometries,objs:gt.children.length}),ready:()=>yt.ready(u.p.x,u.p.z)},requestAnimationFrame(y0)}function _E(){let n=Ns("#ui"),t=e=>n.querySelector(e);return wh.get("debug")!==null&&(t("#dbg").hidden=!1),{root:n,coins:t("#coins"),armor:t("#armorhud"),hearts:t("#hearts"),flash:Ns("#hurt"),hotbar:t("#hotbar"),selName:t("#selname"),ov:Ns("#ov"),toasts:t("#toasts"),btnInv:t("#b-inv"),btnSnd:t("#b-snd"),btnShop:t("#b-shop"),btnSet:t("#b-set"),btnView:t("#b-view"),bRide:t("#b-ride"),bMap:t("#b-map"),bAch:t("#b-ach"),mini:t("#minimap"),bossbar:t("#bossbar"),bossName:t("#bossname"),bossHp:t("#bosshp"),obj:t("#objective"),rest:t("#restcard"),restOk:t("#restok"),learnPill:t("#learnpill"),learnCnt:t("#learncnt"),learnBar:t("#learnbar"),objArrow:t("#objarrow"),objText:t("#objtext"),tut:t("#tutorial"),bQuest:t("#b-quest"),charge:t("#charge"),chargeBar:t("#chargebar"),bc:t("#buildcard"),bcEn:t("#bc-en"),bcZh:t("#bc-zh"),bcRes:t("#bc-res"),bcSay:t("#bc-say"),bcZhb:t("#bc-zhb"),bcHere:t("#bc-here"),bcDone:t("#bc-done"),joy:t("#joy"),knob:t("#knob"),bJump:t("#b-jump"),bFly:t("#b-fly"),bPlace:t("#b-place"),bDown:t("#b-down"),start:Ns("#start"),go:Ns("#go"),dbg:t("#dbg").hidden?null:t("#dbg"),loading:t("#loading")}}xE().catch(n=>{console.error(n);let t=document.getElementById("err");t&&(t.hidden=!1,t.textContent="\u8F09\u5165\u5931\u6557\uFF1A"+n.message)});})();
