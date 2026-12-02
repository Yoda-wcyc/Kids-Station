(()=>{var C_=Object.create;var Ch=Object.defineProperty;var I_=Object.getOwnPropertyDescriptor;var P_=Object.getOwnPropertyNames;var L_=Object.getPrototypeOf,D_=Object.prototype.hasOwnProperty;var N_=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},pi=(n,t)=>{for(var e in t)Ch(n,e,{get:t[e],enumerable:!0})},U_=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of P_(t))!D_.call(n,s)&&s!==e&&Ch(n,s,{get:()=>t[s],enumerable:!(i=I_(t,s))||i.enumerable});return n};var k_=(n,t,e)=>(e=n!=null?C_(L_(n)):{},U_(t||!n||!n.__esModule?Ch(e,"default",{value:n,enumerable:!0}):e,n));var wx=N_((Sx,Zu)=>{(function(n,t){var e=t();typeof Zu=="object"&&Zu.exports?Zu.exports=e:n.AILab=e})(typeof self<"u"?self:Sx,function(){"use strict";var n=[[0,-1],[1,0],[0,1],[-1,0]],t="NESW",e=2e4,i=999,s={edge:["\u524D\u9762\u662F\u5730\u5716\u7684\u908A\u908A","That's the edge of the map"],water:["\u5C0F\u65B9\u4E0D\u6703\u6E38\u6CF3","I can't swim"],wall:["\u524D\u9762\u64CB\u4F4F\u4E86\uFF0C\u592A\u9AD8\u722C\u4E0D\u4E0A\u53BB","Too high to climb"],drop:["\u592A\u9AD8\u4E86\uFF0C\u5C0F\u65B9\u4E0D\u6562\u8DF3","Too high to jump down"],digdrop:["\u6316\u4E86\u6703\u6389\u4E0B\u53BB","I would fall down"],hard:["\u6316\u4E0D\u52D5","I can't dig that"],tool:["\u8981\u66F4\u597D\u7684\u5DE5\u5177\u624D\u6316\u5F97\u52D5","I need a better tool"],empty:["\u80CC\u5305\u88E1\u6C92\u6709 {x} \u4E86","I'm out of {x}"],taken:["\u524D\u9762\u5DF2\u7D93\u6709\u65B9\u584A\u4E86","Something is already there"],full:["\u80CC\u5305\u6EFF\u4E86","My bag is full"],safe:["\u9019\u88E1\u4E0D\u80FD\u52D5","That spot is protected"],steps:["\u8DD1\u592A\u4E45\u4E86\uFF0C\u662F\u4E0D\u662F\u4E00\u76F4\u5728\u8F49\u5708\u5708\uFF1F","Too many steps \u2014 stuck in a loop?"],far:["\u96E2\u4F60\u592A\u9060\u4E86\uFF0C\u5C0F\u65B9\u5148\u505C\u4E0B\u4F86","Too far from you"],stop:["\u4F60\u6309\u4E86\u505C\u6B62","Stopped"],math:["\u4E0D\u80FD\u9664\u4EE5 0","Can't divide by 0"],index:["\u6E05\u55AE\u88E1\u6C92\u6709\u7B2C {x} \u500B","The list has no item #{x}"],list:["\u9019\u4E0D\u662F\u6E05\u55AE","That's not a list"],nopath:["\u627E\u4E0D\u5230\u8DEF\u904E\u53BB","I can't find a way there"]},r={};Object.keys(s).forEach(function(A){r[A]=s[A][0].replace("{x} ","\u65B9\u584A")});function o(A,W,k){var q=s[A];return q?q[W==="en"?1:0].replace("{x}",k!=null&&k!==""?k:W==="en"?"blocks":"\u65B9\u584A"):String(A||"")}var a={".":null,g:"grass",d:"dirt","#":"stone",c:"cobblestone",p:"planks",w:"water",s:"sand",l:"log",a:"coal_ore",i:"iron_ore",o:"gold_ore",D:"diamond_ore",G:"glass",b:"stone_bricks",x:"cracked_stone_bricks",W:"wool",R:"wool_red",Y:"wool_yellow",B:"wool_blue",N:"wool_green",K:"checker_black",k:"checker_white",f:"flower_rose",t:"torch",X:"bedrock"},h={grass:"\u8349\u5730",dirt:"\u6CE5\u571F",stone:"\u77F3\u982D",cobblestone:"\u788E\u77F3",planks:"\u6728\u677F",water:"\u6C34",sand:"\u6C99\u5B50",log:"\u6728\u982D",coal_ore:"\u7164\u7926",iron_ore:"\u9435\u7926",gold_ore:"\u91D1\u7926",diamond_ore:"\u947D\u77F3\u7926",glass:"\u73BB\u7483",stone_bricks:"\u77F3\u78DA",cracked_stone_bricks:"\u88C2\u958B\u7684\u77F3\u78DA",wool:"\u767D\u7F8A\u6BDB",wool_red:"\u7D05\u7F8A\u6BDB",wool_yellow:"\u9EC3\u7F8A\u6BDB",wool_blue:"\u85CD\u7F8A\u6BDB",wool_green:"\u7DA0\u7F8A\u6BDB",checker_black:"\u9ED1\u5730\u78DA",checker_white:"\u767D\u5730\u78DA",flower_rose:"\u73AB\u7470",torch:"\u706B\u628A",bedrock:"\u57FA\u5CA9",coal:"\u7164\u70AD",crystal:"\u6C34\u6676",leaves:"\u6A39\u8449",ruby_ore:"\u7D05\u6676\u7926"},c=function(A){return!!A&&A!=="water"&&!/^flower|^torch|^tall_grass/.test(A)},p=function(A){return A==="water"};function f(A,W,k){switch(k){case"empty":return!A.solid(W)&&!A.liquid(W);case"water":return!!W&&A.liquid(W);case"stone":return/^(stone|cobblestone|stone_bricks|cracked_stone_bricks|bedrock)$/.test(W||"");case"ore":return/_ore$/.test(W||"");case"wood":return/^(planks|log|spruce_log|spruce_planks)$/.test(W||"");case"wool":return/^wool/.test(W||"");default:return W===k}}var d={},g={grass:"0.24 0.42 0.23 0.04 0",dirt:"0.54 0.42 0.28 0.03 0",stone:"0.55 0.54 0.52 0.09 0",sand:"0.89 0.83 0.66 0.03 0",log:"0.72 0.56 0.38 0.1 0",leaves:"0.18 0.35 0.2 0.01 0",planks:"0.77 0.6 0.39 0.09 0",cobblestone:"0.48 0.47 0.45 0.1 0",coal_ore:"0.27 0.29 0.27 0.15 1",iron_ore:"0.72 0.61 0.49 0.17 1",ruby_ore:"0.78 0.31 0.27 0.2 1",bedrock:"0.23 0.24 0.23 -0.06 0",glass:"0.81 0.89 0.87 0.02 0",gold_block:"0.85 0.65 0.23 0.13 0",gold_ore:"0.76 0.62 0.31 0.19 1",diamond_ore:"0.47 0.71 0.68 0.21 1",torch:"0.95 0.77 0.42 0 0",wool:"0.93 0.9 0.82 0.05 0",sandstone:"0.85 0.78 0.61 0.07 0",cactus:"0.43 0.55 0.33 0.03 0",snow:"0.95 0.93 0.9 0.02 0",ice:"0.75 0.84 0.84 0.03 0",spruce_log:"0.61 0.48 0.33 0.1 0",spruce_leaves:"0.17 0.27 0.2 0.01 0",path:"0.71 0.6 0.43 0.03 0",flower_rose:"0.37 0.55 0.31 0 0",wool_red:"0.76 0.27 0.23 0.05 0",glass_red:"0.76 0.27 0.23 0.02 0",wool_orange:"0.85 0.54 0.24 0.05 0",glass_orange:"0.85 0.54 0.24 0.02 0",wool_yellow:"0.88 0.75 0.31 0.05 0",glass_yellow:"0.88 0.75 0.31 0.02 0",wool_green:"0.37 0.55 0.31 0.05 0",glass_green:"0.37 0.55 0.31 0.02 0",wool_cyan:"0.31 0.55 0.54 0.05 0",glass_cyan:"0.31 0.55 0.54 0.02 0",wool_blue:"0.3 0.42 0.6 0.05 0",glass_blue:"0.3 0.42 0.6 0.02 0",wool_purple:"0.48 0.36 0.56 0.05 0",glass_purple:"0.48 0.36 0.56 0.02 0",wool_pink:"0.85 0.6 0.65 0.05 0",glass_pink:"0.85 0.6 0.65 0.02 0",stone_bricks:"0.55 0.54 0.52 0.09 0",mossy_stone_bricks:"0.55 0.54 0.52 0.09 0",cracked_stone_bricks:"0.53 0.52 0.49 0.09 0",chiseled_stone:"0.55 0.54 0.52 0.09 0",smooth_stone:"0.6 0.6 0.57 0.09 0",polished_stone:"0.64 0.63 0.6 0.09 0",mossy_cobblestone:"0.48 0.47 0.45 0.09 0",bricks:"0.65 0.35 0.27 0.09 0",smooth_sandstone:"0.85 0.78 0.61 0.09 0",cut_sandstone:"0.83 0.75 0.56 0.09 0",checker_white:"0.91 0.89 0.84 0.09 0",checker_black:"0.23 0.24 0.23 0.09 0",spruce_planks:"0.55 0.42 0.28 0.09 0",bookshelf:"0.77 0.6 0.39 0.09 0",hay_bale:"0.85 0.72 0.38 0.03 0",barrel:"0.61 0.48 0.33 0.09 0",crate:"0.77 0.6 0.39 0.09 0",shadow_stone:"0.17 0.23 0.19 0.09 0",shadow_moss:"0.12 0.29 0.18 0.05 0",shadow_vein:"0.67 0.21 0.17 0.09 1",dark_crystal_ore:"0.5 0.41 0.64 0.19 1",dark_crystal:"0.16 0.13 0.22 0.25 0",shadow_bricks:"0.17 0.23 0.19 0.09 0",bamboo:"0.62 0.75 0.43 0.02 0",scaffold:"0.79 0.7 0.42 0.01 0",snow_block:"0.96 0.95 0.93 0.02 0"};Object.keys(g).forEach(function(A){d[A]=g[A].split(" ").map(Number)});var v=.1;function m(A,W){for(var k=d[A]||[.5,.5,.5,0,0],q=d[W]||[.5,.5,.5,0,0],F=0,dt=0;dt<4;dt++)F+=(k[dt]-q[dt])*(k[dt]-q[dt]);var Ot=(k[4]-q[4])*v;return Math.sqrt(F+Ot*Ot)}function _(A,W){var k=null,q=1/0;if((W||[]).forEach(function(dt){var Ot=m(A,dt[0]);Ot<q&&(q=Ot,k=dt)}),!k)return{cls:"",conf:0};var F=1/0;return W.forEach(function(dt){dt[1]!==k[1]&&(F=Math.min(F,m(A,dt[0])))}),{cls:k[1],conf:F===1/0?100:q+F===0?50:Math.round(100*F/(q+F))}}var x={fwd:1,turn:1,dig:1,place:1,pave:1,floor:1,mark:1,swap:1},T={front:1,below:1,blocked:1,cango:1,goal:1,has:1,not:1,and:1,or:1},O={fwd:"bot_forward",dig:"bot_dig",place:"bot_place",pave:"bot_pave",floor:"bot_floor",rep:"controls_repeat",if:"controls_if",until:"controls_whileUntil",while:"controls_whileUntil",break:"controls_flow_statements",front:"bot_front_is",blocked:"bot_blocked",below:"bot_below_is",cango:"bot_can_go",not:"logic_negate",and:"logic_operation",or:"logic_operation",goal:"bot_at_goal",has:"bot_bag_has",def:"procedures_defnoreturn",call:"procedures_callnoreturn",defr:"procedures_defreturn",ret:"procedures_ifreturn",callr:"procedures_callreturn",set:"variables_set",var:"variables_get",chg:"math_change",say:"bot_say",cmp:"logic_compare","+":"math_arithmetic","-":"math_arithmetic","*":"math_arithmetic","/":"math_arithmetic",count:"bot_bag_count",for:"controls_for",pos:"bot_pos",rand:"math_random_int",list:"lists_create_with",item:"lists_getIndex",len:"lists_length",each:"controls_forEach",push:"lists_setIndex",scan:"bot_scan",find:"lists_indexOf",height:"bot_height",sort:"lists_sort",mark:"bot_mark",marked:"bot_marked",swap:"bot_swap",clf:"ai_classify",conf:"ai_confidence",learn:"ai_practice",best:"ai_best_move",flood:"ai_flood",dist:"ai_dist",tell:"ai_tell"},R=/^[a-z][a-z0-9_]{0,30}$/,L=/^[A-Za-z_㐀-鿿][A-Za-z0-9_㐀-鿿]{0,7}$/,N=/^[A-Za-z0-9_]{1,12}$/,D={"=":1,"!=":1,"<":1,">":1,"<=":1,">=":1},E={"+":1,"-":1,"*":1,"/":1};function C(A,W){return A&&typeof A.bid=="string"&&A.bid.length<60&&(W.bid=A.bid),W}var U=function(A){return typeof A=="string"&&L.test(A)};function G(A,W){if(typeof A=="number")return isFinite(A)?Math.max(-1e6,Math.min(1e6,A)):null;if(typeof A=="string")return A.length<=40?A:A.slice(0,40);if(typeof A=="boolean")return A;if(!Array.isArray(A)||W>14)return null;var k=A[0],q=null,F,dt,Ot=function(z){return G(z,W+1)},M=function(z){return z!=null};return k==="not"?(F=Ot(A[1]),q=M(F)&&["not",F]):k==="and"||k==="or"||E[k]||k==="rand"?(F=Ot(A[1]),dt=Ot(A[2]),q=M(F)&&M(dt)&&[k,F,dt]):k==="cmp"?(F=Ot(A[2]),dt=Ot(A[3]),q=D[A[1]]&&M(F)&&M(dt)&&["cmp",A[1],F,dt]):k==="front"||k==="below"||k==="has"||k==="count"?q=typeof A[1]=="string"&&R.test(A[1])&&[k,A[1]]:k==="cango"?q=(A[1]==="L"||A[1]==="R")&&["cango",A[1]]:k==="blocked"||k==="goal"||k==="scan"||k==="height"||k==="clf"||k==="conf"?q=[k]:k==="dist"||k==="marked"?q=[k,A[1]==="F"?"F":"H"]:k==="pos"?q=["pos",A[1]==="z"?"z":A[1]==="y"?"y":"x"]:k==="var"?q=U(A[1])&&["var",A[1]]:k==="callr"?q=U(A[1])&&["callr",A[1],et(A[2],W)]:k==="list"?(q=["list"],A.slice(1,11).forEach(function(z){z=Ot(z),q.push(M(z)?z:0)})):k==="item"||k==="find"?(F=Ot(A[1]),dt=Ot(A[2]),q=M(F)&&M(dt)&&[k,F,dt]):k==="len"?(F=Ot(A[1]),q=M(F)&&["len",F]):k==="sort"&&(F=Ot(A[1]),q=M(F)&&["sort",F,A[2]==="desc"?"desc":"asc"]),q?C(A,q):null}function et(A,W){return(Array.isArray(A)?A.slice(0,3):[]).map(function(k){return k=G(k,W+1),k??0})}function it(A){var W=[];return(Array.isArray(A)?A:[]).forEach(function(k){U(k)&&W.indexOf(k)<0&&W.length<3&&W.push(k)}),W}var Y=function(A,W){var k=G(A,W||0);return k??null};function lt(A,W){if(W=W||0,!Array.isArray(A)||W>14)return[];var k=[];return A.forEach(function(q){if(Array.isArray(q)){var F=q[0],dt=null,Ot,M,z=function(Pt){return lt(Pt,W+1)},X=function(Pt){var Lt=G(Pt,W+1);return Lt===void 0?null:Lt};if(F==="fwd"||F==="break"||F==="mark"||F==="swap"||F==="best"||F==="flood")dt=[F];else if(F==="turn")dt=q[1]==="L"||q[1]==="R"?["turn",q[1]]:null;else if(F==="dig")dt=["dig",q[1]==="U"||q[1]==="D"?q[1]:"F"];else if(F==="place")dt=typeof q[1]=="string"&&R.test(q[1])?["place",q[1],q[2]==="FU"?"FU":"F"]:null;else if(F==="pave")dt=typeof q[1]=="string"&&R.test(q[1])?[F,q[1]]:null;else if(F==="floor")M=typeof q[1]=="string"&&R.test(q[1])?q[1]:X(q[1]),dt=M!==null?["floor",M]:null;else if(F==="rep")M=typeof q[1]=="number"?Math.max(0,Math.min(99,Math.floor(+q[1]||0))):X(q[1]),dt=M!==null?["rep",M,z(q[2])]:null;else if(F==="if")Ot=Y(q[1],W+1),dt=Ot!==null&&["if",Ot,z(q[2]),Array.isArray(q[3])?z(q[3]):null];else if(F==="until"||F==="while")Ot=Y(q[1],W+1),dt=Ot!==null&&[F,Ot,z(q[2])];else if(F==="def"&&W===0)dt=U(q[1])?["def",q[1],it(q[2]),z(q[3])]:null;else if(F==="defr"&&W===0)M=q[4]==null?null:X(q[4]),dt=U(q[1])?["defr",q[1],it(q[2]),z(q[3]),M]:null;else if(F==="call")dt=U(q[1])?["call",q[1],et(q[2],W)]:null;else if(F==="ret")dt=["ret",q[1]==null?null:X(q[1])];else if(F==="set"||F==="chg")M=X(q[2]),dt=U(q[1])&&M!==null?[F,q[1],M]:null;else if(F==="say")M=X(q[1]),dt=M!==null?["say",M]:null;else if(F==="for"){var J=X(q[2]),B=X(q[3]),xt=q[4]==null?1:X(q[4]);dt=U(q[1])&&J!==null&&B!==null&&xt!==null?["for",q[1],J,B,xt,z(q[5])]:null}else F==="each"?(M=X(q[2]),dt=U(q[1])&&M!==null?["each",q[1],M,z(q[3])]:null):F==="push"?(M=X(q[1]),Ot=X(q[2]),dt=M!==null&&Ot!==null?["push",M,Ot]:null):F==="learn"?dt=["learn",Math.max(1,Math.min(100,Math.floor(+q[1]||1)))]:F==="tell"&&(dt=["tell",/^(dig|place|go)$/.test(q[1])?q[1]:"?",typeof q[2]=="string"&&R.test(q[2])?q[2]:"?",typeof q[3]=="string"&&N.test(q[3])?q[3]:"?",q[4]>=1&&q[4]<=9?Math.floor(q[4]):"?"]);dt&&k.push(C(q,dt))}}),k}function _t(A){switch(A[0]){case"rep":return[A[1]].concat(A[2]||[]);case"if":return[A[1]].concat(A[2]||[],A[3]||[]);case"until":case"while":return[A[1]].concat(A[2]||[]);case"def":return A[3]||[];case"defr":return(A[3]||[]).concat([A[4]]);case"call":case"callr":return A[2]||[];case"ret":case"say":case"len":case"floor":return[A[1]];case"set":case"chg":return[A[2]];case"for":return[A[2],A[3],A[4]].concat(A[5]||[]);case"each":return[A[2]].concat(A[3]||[]);case"push":case"item":case"find":case"and":case"or":case"+":case"-":case"*":case"/":case"rand":return[A[1],A[2]];case"cmp":return[A[2],A[3]];case"not":case"sort":return[A[1]];case"list":return A.slice(1)}return[]}function j(A,W){var k=function(q){!Array.isArray(q)||typeof q[0]!="string"||(W(q),_t(q).forEach(k))};(A||[]).forEach(k)}function ht(A){var W=0;return j(A,function(){W++}),W}function tt(A){return A[0]==="turn"?A[1]==="L"?"bot_turn_left":"bot_turn_right":A[0]==="rep"&&typeof A[1]!="number"?"controls_repeat_ext":A[0]==="floor"&&!(typeof A[1]=="string"&&R.test(A[1]))?"bot_floor_ext":O[A[0]]}function ot(A){var W={};return j(A,function(k){var q=tt(k);q&&(W[q]=1)}),Object.keys(W)}function gt(A,W){return A.indexOf(W)>=0||W==="controls_repeat"&&A.indexOf("controls_repeat_ext")>=0||W==="bot_floor"&&A.indexOf("bot_floor_ext")>=0}var Dt={\u7D05:"wool_red",\u9EC3:"wool_yellow",\u85CD:"wool_blue",\u7DA0:"wool_green",\u6A59:"wool_orange",\u7D2B:"wool_purple",\u7C89\u7D05:"wool_pink",\u9752:"wool_cyan",\u767D:"wool",\u9ED1:"checker_black",red:"wool_red",yellow:"wool_yellow",blue:"wool_blue",green:"wool_green",orange:"wool_orange",purple:"wool_purple",pink:"wool_pink",cyan:"wool_cyan",white:"wool",black:"checker_black"};function zt(A){if(typeof A!="string")return null;if(A=A.trim(),R.test(A)&&!Dt[A])return A;if(Dt[A.replace(/色$/,"")])return Dt[A.replace(/色$/,"")];var W=null;return Object.keys(h).forEach(function(k){h[k]===A&&(W=k)}),W}function ge(A){var W=n[A.d&3];return[A.x+W[0],A.y,A.z+W[1]]}function Wt(A,W,k,q){var F=A.inBounds?A.inBounds(W,k,q):!0;return F===!0?null:typeof F=="string"?F:"edge"}var he=function(A,W,k,q){return A.solid(A.get(W,k,q))},rt=function(A,W,k,q){var F=A.get(W,k,q);return!!F&&A.liquid(F)};function nt(A,W,k){var q=n[k&3],F=W.x+q[0],dt=W.z+q[1],Ot=W.y,M=Wt(A,F,Ot,dt);return M?{err:M}:rt(A,F,Ot,dt)?{err:"water"}:he(A,F,Ot,dt)?!Wt(A,F,Ot+1,dt)&&!he(A,F,Ot+1,dt)&&!rt(A,F,Ot+1,dt)&&!he(A,W.x,Ot+1,W.z)?{to:[F,Ot+1,dt]}:{err:"wall"}:he(A,F,Ot-1,dt)?{to:[F,Ot,dt]}:rt(A,F,Ot-1,dt)?{err:"water"}:Ot-2>=0&&he(A,F,Ot-2,dt)?{to:[F,Ot-1,dt]}:{err:"drop"}}function pt(A,W,k){var q=A[0],F;if(q==="not")return!pt(A[1],W,k);if(q==="and")return pt(A[1],W,k)&&pt(A[2],W,k);if(q==="or")return pt(A[1],W,k)||pt(A[2],W,k);if(q==="goal"){var dt=k.flag;return!!dt&&W.x===dt[0]&&W.y===dt[1]&&W.z===dt[2]}if(q==="has")return(k.has?k.has(A[1]):0)>0;if(q==="blocked")return!!nt(k,W,W.d).err;if(q==="cango")return!nt(k,W,W.d+(A[1]==="R"?1:3)&3).err;if(q==="front"){if(F=ge(W),Wt(k,F[0],F[1],F[2]))return!1;var Ot=k.get(F[0],F[1],F[2]);return A[1]==="water"&&!k.solid(Ot)&&rt(k,F[0],F[1]-1,F[2])?!0:f(k,Ot,A[1])}return q==="below"?f(k,k.get(W.x,W.y-1,W.z),A[1]):!1}function wt(A,W){this.code=A,this.x=W}var ft=function(A,W,k){return A+","+W+","+k};function te(A,W){return A.size?A.size[1]:W+16}function me(A,W,k,q){for(var F=0,dt=te(A,k);k+F<dt&&!Wt(A,W,k+F,q)&&he(A,W,k+F,q);)F++;return F}function ue(A,W,k){var q=W[0],F={changed:[]},dt=function(_n,Ln,Yn,de){k.set(_n,Ln,Yn,de),F.changed.push([_n,Ln,Yn,de])},Ot=function(_n){if(!(k.has(_n)>0)||!k.take(_n))throw new wt("empty",_n)};if(q==="fwd"){var M=nt(k,A,A.d);if(M.err)throw new wt(M.err);A.x=M.to[0],A.y=M.to[1],A.z=M.to[2],k.moved&&k.moved(A)}else if(q==="turn")A.d=A.d+(W[1]==="R"?1:3)&3;else if(q==="dig"){var z=W[1]==="F"?ge(A):[A.x,A.y+(W[1]==="U"?1:-1),A.z],X=Wt(k,z[0],z[1],z[2]);if(X||z[1]<0)throw new wt(X||"edge");var J=k.get(z[0],z[1],z[2]);if(!k.solid(J))return F;var B=k.canDig?k.canDig(z[0],z[1],z[2],J):J==="bedrock"?"hard":!0;if(B!==!0)throw new wt(typeof B=="string"?B:"hard");if(W[1]==="D"&&!he(k,A.x,A.y-2,A.z))throw new wt("digdrop");var xt=k.dropOf?k.dropOf(J):J;if(xt&&k.room&&!k.room(xt))throw new wt("full");dt(z[0],z[1],z[2],null),xt&&(k.give(xt),F.got=xt),W[1]==="D"&&(A.y--,k.moved&&k.moved(A))}else if(q==="place"||q==="pave"){var Pt=ge(A),Lt=q==="pave"?Pt[1]-1:W[2]==="FU"?Pt[1]+1:Pt[1],It=Wt(k,Pt[0],Lt,Pt[2]);if(It||Lt<0)throw new wt(It||"edge");var Jt=k.get(Pt[0],Lt,Pt[2]);if(q==="pave"?Jt&&!k.liquid(Jt):k.solid(Jt))throw new wt("taken");var Bt=k.canPlace?k.canPlace(Pt[0],Lt,Pt[2]):!0;if(Bt!==!0)throw new wt(typeof Bt=="string"?Bt:"safe");Ot(W[1]),dt(Pt[0],Lt,Pt[2],W[1])}else if(q==="floor"){var qt=k.get(A.x,A.y-1,A.z);if(k.solid(qt)){var $t=k.canDig?k.canDig(A.x,A.y-1,A.z,qt):qt==="bedrock"?"hard":!0;if($t!==!0)throw new wt(typeof $t=="string"?$t:"hard");var ce=k.dropOf?k.dropOf(qt):qt;if(ce&&k.room&&!k.room(ce))throw new wt("full");ce&&(k.give(ce),F.got=ce)}Ot(W[1]),dt(A.x,A.y-1,A.z,W[1])}else if(q==="mark")k.markers||(k.markers={}),k.markers[ft(A.x,A.y,A.z)]=1,F.mark=[A.x,A.y,A.z];else if(q==="swap"){var Re=ge(A),ze=n[A.d+1&3],De=[Re[0]+ze[0],Re[1],Re[2]+ze[1]],on=Wt(k,Re[0],Re[1],Re[2])||Wt(k,De[0],De[1],De[2]);if(on)throw new wt(on);for(var At=A.y,je=te(k,A.y);At<je&&!(Wt(k,Re[0],At,Re[2])||Wt(k,De[0],At,De[2]));At++){var He=k.get(Re[0],At,Re[2]),xn=k.get(De[0],At,De[2]);He!==xn&&(dt(Re[0],At,Re[2],xn),dt(De[0],At,De[2],He))}}return F}function Qt(A,W,k){var q={},F={},dt=[[W.x,W.y,W.z]],Ot=ft(W.x,W.y,W.z),M=0;for(q[Ot]=dt[0];dt.length&&M++<(k||4e3);){var z=dt.shift(),X=ft(z[0],z[1],z[2]);F[X]=[];for(var J=0;J<4;J++){var B=nt(A,{x:z[0],y:z[1],z:z[2],d:J},J);if(!B.err){var xt=ft(B.to[0],B.to[1],B.to[2]);F[X].push([J,xt]),q[xt]||(q[xt]=B.to,dt.push(B.to))}}}return{pos:q,adj:F,start:Ot}}function vt(A,W,k){var q=Qt(A,W),F={},dt=[q.start],Ot={};for(Ot[q.start]=1;dt.length;){var M=dt.shift();if(k(M,q.pos[M])){for(var z=[];F[M];)z.unshift(F[M][0]),M=F[M][1];return z}(q.adj[M]||[]).forEach(function(X){Ot[X[1]]||(Ot[X[1]]=1,F[X[1]]=[X[0],M],dt.push(X[1]))})}return null}var Ht=function(A){return typeof A=="number"?A:typeof A=="boolean"?A?1:0:typeof A=="string"&&/^\s*-?\d+(\.\d+)?\s*$/.test(A)?+A:0},re=function(A){return typeof A=="number"?A:typeof A=="string"&&/^\s*-?\d+(\.\d+)?\s*$/.test(A)?+A:null},Ae=function(A){return Array.isArray(A)?A.length>0:!!A};function ke(A,W){if(Array.isArray(A)||Array.isArray(W))return Array.isArray(A)&&Array.isArray(W)&&A.length===W.length&&A.every(function(F,dt){return ke(F,W[dt])});var k=re(A),q=re(W);return k!==null&&q!==null?Math.abs(k-q)<1e-9:typeof A=="boolean"||typeof W=="boolean"?A===W:String(A??"").trim().toLowerCase()===String(W??"").trim().toLowerCase()}function Se(A,W){return W&&typeof W=="object"&&!Array.isArray(W)&&Array.isArray(W.any)?W.any.some(function(k){return Se(A,k)}):Array.isArray(W)?Array.isArray(A)&&A.length===W.length&&W.every(function(k,q){return Se(A[q],k)}):ke(A,W)?!0:typeof W=="string"&&R.test(W)&&typeof A=="string"?ke(A,h[W]||"")||ke(A,W.replace(/_/g," ")):!1}function Ee(A,W){return Array.isArray(A)?"["+A.map(function(k){return Ee(k,W)}).join(", ")+"]":typeof A=="boolean"?W==="en"?A?"yes":"no":A?"\u662F":"\u5426":typeof A=="number"?String(Math.round(A*100)/100):typeof A=="string"&&R.test(A)&&h[A]?W==="en"?A.replace(/_/g," "):h[A]:A==null?"":String(A)}function K(A){var W=A>>>0||1;return function(){W=W+1831565813>>>0;var k=W;return k=Math.imul(k^k>>>15,k|1),k^=k+Math.imul(k^k>>>7,k|61),((k^k>>>14)>>>0)/4294967296}}var rn={flag:10,water:-5,crystal:0,step:0,wall:-1},We=.5,V=.95,S=.2,st=40;function ut(A){this.v=A}var Mt={brk:1};function Vt(A,W,k,q){q=q||{};var F={x:W.x,y:W.y,z:W.z,d:W.d&3},dt=q.maxActions||300,Ot=q.maxThink||e,M=q.lang,z=q.ai||{},X={actions:0,think:0,looks:0,done:!1,err:null},J=q.trusted?A:lt(A),B={},xt={},Pt=[],Lt={},It={},Jt=K(q.seed||1),Bt=null,qt=null,$t=0,ce=null;k.markers||(k.markers={}),(J||[]).forEach(function(yt){(yt[0]==="def"||yt[0]==="defr")&&(B[yt[1]]=yt)});var Re=function(){return{x:F.x,y:F.y,z:F.z,d:F.d}};It[ft(F.x,F.y,F.z)]=1;function ze(){if(++X.think>Ot)throw new wt("steps")}function De(yt,Gt){return yt&&Object.prototype.hasOwnProperty.call(yt,Gt)?yt[Gt]:Object.prototype.hasOwnProperty.call(xt,Gt)?xt[Gt]:0}function on(yt,Gt,ye){yt&&Object.prototype.hasOwnProperty.call(yt,Gt)?yt[Gt]=ye:xt[Gt]=ye}function*At(yt,Gt){if(ce=Gt||yt,++X.actions>dt)throw new wt("steps");var ye=Re(),se=ue(F,yt,k);It[ft(F.x,F.y,F.z)]=1,yield{ok:!0,op:Gt&&Gt[0]==="best"?"best":yt[0],node:ce,bid:ce.bid||null,from:ye,to:Re(),changed:se.changed,got:se.got||null,mark:se.mark||null,bag:k.bag?Object.assign({},k.bag):null,n:X.actions}}function je(yt,Gt){var ye={ok:!0,op:yt,node:ce,bid:ce&&ce.bid||null,from:Re(),to:Re(),changed:[],got:null,n:X.actions};return Object.keys(Gt||{}).forEach(function(se){ye[se]=Gt[se]}),ye}function*He(yt,Gt){for(var ye=0;ye<(yt||[]).length;ye++)ze(),yield*_n(yt[ye],Gt)}function*xn(yt,Gt){try{yield*He(yt,Gt)}catch(ye){if(ye===Mt)return!0;throw ye}return!1}function*_n(yt,Gt){var ye=yt[0],se,Ne,ie,Je;if(ye==="floor"&&!(typeof yt[1]=="string"&&R.test(yt[1]))){if(se=yield*de(yt[1],Gt),ie=zt(se),ce=yt,!ie)throw new wt("empty",Ee(se,M));var Sn=["floor",ie];Sn.bid=yt.bid,yield*At(Sn,yt);return}if(x[ye]){yield*At(yt);return}switch(ye){case"rep":for(ie=typeof yt[1]=="number"?yt[1]:Math.max(0,Math.min(999,Math.floor(Ht(yield*de(yt[1],Gt))))),Ne=0;Ne<ie&&(ze(),!(yield*xn(yt[2],Gt)));Ne++);return;case"if":se=Ae(yield*de(yt[1],Gt)),(se?yt[2]:yt[3])&&(yield*He(se?yt[2]:yt[3],Gt));return;case"until":case"while":for(;ze(),se=Ae(yield*de(yt[1],Gt)),!((ye==="until"?se:!se)||(yield*xn(yt[2],Gt))););return;case"break":throw Mt;case"def":case"defr":return;case"call":ce=yt,yield*Ln(yt,Gt);return;case"ret":throw new ut(yt[1]==null?0:yield*de(yt[1],Gt));case"set":on(Gt,yt[1],yield*de(yt[2],Gt));return;case"chg":se=yield*de(yt[2],Gt),on(Gt,yt[1],Ht(De(Gt,yt[1]))+Ht(se));return;case"say":se=yield*de(yt[1],Gt),ce=yt,Pt.push(se),yield je("say",{value:se,text:Ee(se,M)});return;case"for":{for(var hn=Ht(yield*de(yt[2],Gt)),Bn=Ht(yield*de(yt[3],Gt)),Ei=Math.abs(Ht(yield*de(yt[4],Gt)))||1,si=hn;(hn<=Bn?si<=Bn:si>=Bn)&&(ze(),on(Gt,yt[1],si),!(yield*xn(yt[5],Gt)));si+=hn<=Bn?Ei:-Ei);return}case"each":if(Je=yield*de(yt[2],Gt),!Array.isArray(Je))throw ce=yt,new wt("list");for(Je=Je.slice(),Ne=0;Ne<Je.length&&(ze(),on(Gt,yt[1],Je[Ne]),!(yield*xn(yt[3],Gt)));Ne++);return;case"push":if(Je=yield*de(yt[1],Gt),se=yield*de(yt[2],Gt),!Array.isArray(Je))throw ce=yt,new wt("list");Je.length<200&&Je.push(se);return;case"learn":ce=yt,yield je("learn",{frames:ii(yt[1])});return;case"best":{var ri=Bt&&Bt[ft(F.x,F.y,F.z)];if(ri){var is=Math.max.apply(null,ri);ri[F.d]!==is&&(F.d=ri.indexOf(is))}yield*At(["fwd"],yt);return}case"flood":ce=yt,yield je("flood",{rings:pn()});return;case"tell":yield*tn(yt);return}}function*Ln(yt,Gt){var ye=B[yt[1]];if(!ye)return 0;if(++$t>40)throw new wt("steps");for(var se={},Ne=0,ie=0;ie<ye[2].length;ie++)se[ye[2][ie]]=yt[2]&&yt[2][ie]!=null?yield*de(yt[2][ie],Gt):0;try{yield*He(ye[3],se),ye[0]==="defr"&&ye[4]!=null&&(Ne=yield*de(ye[4],se))}catch(Je){if(Je instanceof ut)Ne=Je.v;else if(Je!==Mt)throw Je}finally{$t--}return Ne}function Yn(yt){if(!Array.isArray(yt))throw new wt("list");return yt}function*de(yt,Gt){if(!Array.isArray(yt))return yt??0;ze();var ye=yt[0],se,Ne,ie,Je;switch(ye){case"var":return De(Gt,yt[1]);case"+":case"-":case"*":case"/":if(se=Ht(yield*de(yt[1],Gt)),Ne=Ht(yield*de(yt[2],Gt)),ye==="/"&&Ne===0)throw ce=yt,new wt("math");return ye==="+"?se+Ne:ye==="-"?se-Ne:ye==="*"?se*Ne:se/Ne;case"cmp":switch(se=yield*de(yt[2],Gt),Ne=yield*de(yt[3],Gt),yt[1]){case"=":return ke(se,Ne);case"!=":return!ke(se,Ne);case"<":return Ht(se)<Ht(Ne);case">":return Ht(se)>Ht(Ne);case"<=":return Ht(se)<=Ht(Ne);default:return Ht(se)>=Ht(Ne)}case"not":return!Ae(yield*de(yt[1],Gt));case"and":return Ae(yield*de(yt[1],Gt))&&Ae(yield*de(yt[2],Gt));case"or":return Ae(yield*de(yt[1],Gt))||Ae(yield*de(yt[2],Gt));case"count":return k.has?k.has(yt[1]):0;case"pos":return F[yt[1]];case"rand":return se=Math.round(Ht(yield*de(yt[1],Gt))),Ne=Math.round(Ht(yield*de(yt[2],Gt))),se>Ne&&(ie=se,se=Ne,Ne=ie),se+Math.floor(Jt()*(Ne-se+1));case"callr":return yield*Ln(yt,Gt);case"list":for(ie=[],se=1;se<yt.length;se++)ie.push(yield*de(yt[se],Gt));return ie;case"item":if(ie=Yn(yield*de(yt[1],Gt)),se=Math.floor(Ht(yield*de(yt[2],Gt))),se<1||se>ie.length)throw ce=yt,new wt("index",se);return ie[se-1];case"len":return Yn(yield*de(yt[1],Gt)).length;case"find":for(ie=Yn(yield*de(yt[1],Gt)),se=yield*de(yt[2],Gt),Ne=0;Ne<ie.length;Ne++)if(ke(ie[Ne],se))return Ne+1;return 0;case"sort":return ie=Yn(yield*de(yt[1],Gt)).slice(),ie.sort(function(Sn,hn){var Bn=re(Sn),Ei=re(hn);return Bn!==null&&Ei!==null?Bn-Ei:String(Sn).localeCompare(String(hn))}),yt[2]==="desc"&&ie.reverse(),ie;case"scan":return X.looks++,ie=ge(F),Wt(k,ie[0],ie[1],ie[2])?"":k.get(ie[0],ie[1],ie[2])||"";case"height":return X.looks++,ie=ge(F),me(k,ie[0],ie[1],ie[2]);case"marked":return yt[1]==="H"?!!k.markers[ft(F.x,F.y,F.z)]:(ie=nt(k,F,F.d),ie=ie.err?ge(F):ie.to,!!k.markers[ft(ie[0],ie[1],ie[2])]);case"clf":case"conf":return ie=ge(F),Je=Wt(k,ie[0],ie[1],ie[2])?null:k.get(ie[0],ie[1],ie[2]),!Je||!k.solid(Je)?ye==="clf"?"":0:(se=_(Je,z.examples),ye==="clf"?(Lt[ft(ie[0],ie[1],ie[2])]={id:Je,g:se.cls},se.cls):se.conf);case"dist":return qt?yt[1]==="H"?qt[ft(F.x,F.y,F.z)]!=null?qt[ft(F.x,F.y,F.z)]:i:(ie=nt(k,F,F.d),ie.err||qt[ft(ie.to[0],ie.to[1],ie.to[2])]==null?i:qt[ft(ie.to[0],ie.to[1],ie.to[2])]):i}return pt(yt,F,k)}function pn(){var yt=k.flag;if(qt={},!yt)return[];var Gt=Qt(k,F),ye={};Object.keys(Gt.adj).forEach(function(Sn){Gt.adj[Sn].forEach(function(hn){(ye[hn[1]]=ye[hn[1]]||[]).push(Sn)})});var se=ft(yt[0],yt[1],yt[2]);if(!Gt.pos[se])return[];var Ne=[],ie=[se];for(qt[se]=0;ie.length;){Ne.push(ie.map(function(Sn){return Gt.pos[Sn].concat([qt[Sn]])}));var Je=[];ie.forEach(function(Sn){(ye[Sn]||[]).forEach(function(hn){qt[hn]==null&&(qt[hn]=qt[Sn]+1,Je.push(hn))})}),ie=Je}return Ne}function ii(yt){var Gt=Object.assign({},rn,z.reward||{}),ye=k.flag,se={};Bt=Bt||{},(z.bonus||[]).forEach(function(jn){se[ft(jn[0],jn[1],jn[2])]=1});for(var Ne=function(jn){return Bt[jn]||(Bt[jn]=[0,0,0,0])},ie=[],Je=Math.max(1,Math.round(yt/10)),Sn=1;Sn<=yt;Sn++){for(var hn={x:F.x,y:F.y,z:F.z,d:0},Bn=0;Bn<st;Bn++){var Ei=ft(hn.x,hn.y,hn.z),si=Ne(Ei),ri,is=Math.max.apply(null,si);if(Jt()<S)ri=Math.floor(Jt()*4);else{var pr=[0,1,2,3].filter(function(jn){return si[jn]===is});ri=pr[Math.floor(Jt()*pr.length)]}var an=nt(k,hn,ri),pe=Gt.step,ln=!1,kn=hn;if(an.err==="water")pe+=Gt.water,ln=!0;else if(an.err)pe+=Gt.wall;else{kn={x:an.to[0],y:an.to[1],z:an.to[2],d:ri};var Ti=ft(kn.x,kn.y,kn.z);ye&&kn.x===ye[0]&&kn.y===ye[1]&&kn.z===ye[2]?(pe+=Gt.flag,ln=!0):se[Ti]&&(pe+=Gt.crystal)}var Ri=Ne(ft(kn.x,kn.y,kn.z));if(si[ri]+=We*(pe+(ln?0:V*Math.max.apply(null,Ri))-si[ri]),hn=kn,ln)break}(Sn%Je===0||Sn===yt)&&ie.push(Object.keys(Bt).map(function(jn){var mr=jn.split(",").map(Number);return mr.concat([Math.round(Math.max.apply(null,Bt[jn])*10)/10])}))}return ie}function*tn(yt){var Gt=z.guess||{},ye=z.spots||[],se=function(pe){return pe==="?"},Ne=se(yt[3])?Gt.where||ye[0]&&ye[0].id:yt[3],ie=ye.filter(function(pe){return pe.id===Ne})[0];if(ce=yt,!ie||!(ie.cells||[]).length)throw new wt("nopath");var Je=se(yt[1])?Gt.act||"go":yt[1],Sn=se(yt[4])?Gt.n||1:yt[4],hn=null;ie.cells.forEach(function(pe){var ln=k.get(pe[0],pe[1],pe[2]);!hn&&k.solid(ln)&&(hn=ln)});var Bn=se(yt[2])?Gt.what||hn:yt[2];function*Ei(pe){var ln=pe-F.d+4&3;ln===1?yield*At(["turn","R"],yt):ln===3?yield*At(["turn","L"],yt):ln===2&&(yield*At(["turn","R"],yt),yield*At(["turn","R"],yt))}function*si(pe){if(ce=yt,!pe)throw new wt("nopath");for(var ln=0;ln<pe.length;ln++)yield*Ei(pe[ln]),yield*At(["fwd"],yt)}function*ri(pe){var ln=function(kn){for(var Ti=0;Ti<4;Ti++)if(kn[1]===pe[1]&&kn[0]+n[Ti][0]===pe[0]&&kn[2]+n[Ti][1]===pe[2])return Ti;return-1};yield*si(vt(k,F,function(kn,Ti){return ln(Ti)>=0})),yield*Ei(ln([F.x,F.y,F.z]))}if(Je==="go"){var is=ie.cells[0];yield*si(vt(k,F,function(pe,ln){return ln[0]===is[0]&&ln[1]===is[1]&&ln[2]===is[2]}));return}for(var pr=0;pr<Sn;pr++){var an=ie.cells.filter(function(pe){var ln=k.get(pe[0],pe[1],pe[2]);return Je==="dig"?k.solid(ln)&&(!Bn||f(k,ln,Bn)):!k.solid(ln)})[0];if(!an)return;yield*ri(an),yield*At(Je==="dig"?["dig","F"]:["place",Bn||"planks","F"],yt)}}var xi=(function*(){try{yield*He(J,null)}catch(yt){if(yt===Mt||yt instanceof ut)return;throw yt}})();function Oi(){if(X.done)return null;try{var yt=xi.next();return yt.done?(X.done=!0,null):yt.value}catch(ye){if(!(ye instanceof wt))throw ye;X.done=!0,X.err=ye.code;var Gt=ce;return{ok:!1,op:Gt?Gt[0]:null,node:Gt||null,bid:Gt&&Gt.bid||null,from:Re(),to:Re(),changed:[],err:ye.code,x:ye.x!=null?ye.x:null,msg:o(ye.code,M,ye.code==="empty"&&ye.x?k.name?k.name(ye.x):h[ye.x]||ye.x:ye.x),n:X.actions}}}return{step:Oi,robot:F,state:X,says:Pt,guesses:Lt,visited:It,stop:function(){X.done||(X.done=!0,X.err="stop")}}}function jt(A,W,k,q){for(var F=Vt(A,W,k,q),dt=[],Ot;Ot=F.step();)dt.push(Ot);var M=dt[dt.length-1],z=M&&!M.ok?M:null;return{trace:dt,robot:F.robot,actions:F.state.actions,think:F.state.think,looks:F.state.looks,err:F.state.err,msg:z?z.msg:F.state.err?o(F.state.err,q&&q.lang):"",says:F.says,guesses:F.guesses,visited:F.visited}}function Et(A,W){var k=A.size||[5,4,5],q=k[0],F=k[1],dt=k[2],Ot=W&&W.layers||A.layers||[],M=W&&W.bot||A.bot||{},z=Object.assign({},A.marks||{},W&&W.marks||{}),X=Object.assign({},a,A.palette||{}),J={},B=function(Bt,qt,$t){return Bt+","+qt+","+$t};Ot.forEach(function(Bt,qt){(Bt||[]).forEach(function($t,ce){String($t).split("").forEach(function(Re,ze){var De=X[Re];De&&(J[B(ze,qt,ce)]=De)})})});var xt={};Object.keys(M.bag||{}).forEach(function(Bt){var qt=Math.floor(+M.bag[Bt]||0);qt>0&&(xt[Bt]=qt)});var Pt=(z.crystals||[]).map(function(Bt){return{at:Bt,got:!1}}),Lt={size:k,cells:J,bag:xt,marks:z,crystals:Pt,flag:z.flag||null,start:Object.assign({},J),markers:{},get:function(Bt,qt,$t){return J[B(Bt,qt,$t)]||null},set:function(Bt,qt,$t,ce){ce?J[B(Bt,qt,$t)]=ce:delete J[B(Bt,qt,$t)]},solid:c,liquid:p,inBounds:function(Bt,qt,$t){return Bt>=0&&$t>=0&&Bt<q&&$t<dt&&qt<F},canDig:function(Bt,qt,$t,ce){return ce==="bedrock"?"hard":!0},has:function(Bt){return xt[Bt]||0},take:function(Bt){return Bt==="crystal"||!(xt[Bt]>0)?!1:(--xt[Bt]||delete xt[Bt],!0)},give:function(Bt){return xt[Bt]=(xt[Bt]||0)+1,!0},moved:function(Bt){Pt.forEach(function(qt){!qt.got&&qt.at[0]===Bt.x&&qt.at[1]===Bt.y&&qt.at[2]===Bt.z&&(qt.got=!0,xt.crystal=(xt.crystal||0)+1)})},name:function(Bt){return h[Bt]||Bt},count:function(Bt){var qt=0;return Object.keys(J).forEach(function($t){J[$t]===Bt&&qt++}),qt}},It=M.at||[0,1,0],Jt={x:It[0]|0,y:It[1]|0,z:It[2]|0,d:typeof M.dir=="string"?Math.max(0,t.indexOf(M.dir)):M.dir&3};return Lt.moved(Jt),{W:Lt,robot:Jt}}function Ct(A,W,k,q,F){F=F||{};var dt=[],Ot=null,M=function(){return Ot||(Ot={},ot(q).forEach(function(xt){Ot[xt]=1})),Ot},z=function(xt){return k.x===xt[0]&&k.y===xt[1]&&k.z===xt[2]},X=F.visited||{},J=F.says||[],B=function(xt,Pt){return(xt.cells||[]).map(function(Lt){for(var It=xt.y==null?1:xt.y,Jt=0;It+Jt<W.size[1]&&c(Pt[Lt[0]+","+(It+Jt)+","+Lt[1]]);)Jt++;return Jt})};return(A.check||[]).forEach(function(xt){var Pt=xt.t;if(Pt==="reach"){var Lt=W.flag;(!Lt||!z(Lt))&&dt.push("reach")}else if(Pt==="crystals")W.crystals.some(function(At){return!At.got})&&dt.push("crystals");else if(Pt==="dug"){var It=0;Object.keys(W.start).forEach(function(At){W.start[At]===xt.block&&It++}),It-W.count(xt.block)<(xt.n|0)&&dt.push("dug")}else if(Pt==="build")(W.marks.ghost||[]).forEach(function(At){var je=W.get(At[0],At[1],At[2]);(At[3]==="*"?!W.solid(je):je!==At[3])&&dt.push("build")});else if(Pt==="floor")(xt.cells||[]).forEach(function(At){W.get(At[0],0,At[1])!==At[2]&&dt.push("floor")});else if(Pt==="keep")(xt.cells||[]).forEach(function(At){W.get(At[0],At[1],At[2])!==(W.start[At[0]+","+At[1]+","+At[2]]||null)&&dt.push("keep")}),xt.block&&Object.keys(W.start).forEach(function(At){W.start[At]===xt.block&&W.cells[At]!==xt.block&&dt.push("keep")});else if(Pt==="noUse")(xt.blocks||[]).some(function(At){return M()[At]})&&dt.push("noUse");else if(Pt==="must")(xt.blocks||[]).every(function(At){return M()[At]||At==="controls_repeat"&&M().controls_repeat_ext})||dt.push("must");else if(Pt==="say"){var Jt=W.marks.answer;(Jt===void 0||!J.length||!(xt.seq?Se(J,Jt):Se(J[J.length-1],Jt)))&&dt.push("say")}else if(Pt==="marks"){var Bt=xt.cells?xt.cells.map(function(At){return At.join(",")}):Object.keys(X).filter(function(At){return At!==ft(k.x,k.y,k.z)});Bt.some(function(At){return!W.markers[At]})&&dt.push("marks")}else if(Pt==="sorted"){var qt=B(xt,W.cells),$t=B(xt,W.start),ce=qt.every(function(At,je){return!je||(xt.dir==="desc"?qt[je-1]>=At:qt[je-1]<=At)}),Re=function(At,je){return At-je};(!ce||xt.same!==!1&&qt.slice().sort(Re).join()!==$t.slice().sort(Re).join())&&dt.push("sorted")}else if(Pt==="classify"){var ze=F.ai&&F.ai.truth||A.ai&&A.ai.truth||{},De=0;Object.keys(F.guesses||{}).forEach(function(At){var je=F.guesses[At];ze[je.id]!=null&&ze[je.id]===je.g&&De++}),De<(xt.n|0)&&dt.push("classify")}else if(Pt==="at")(!(xt.cells||[]).some(z)||xt.dir&&t[k.d]!==xt.dir)&&dt.push("at");else if(Pt==="visit")(xt.cells||[]).some(function(At){return!X[At.join(",")]})&&dt.push("visit");else if(Pt==="bag")(W.has(xt.id)|0)!==(xt.n|0)&&dt.push("bag");else if(Pt==="secret"){var on=JSON.stringify(q||[]);(xt.words||[]).some(function(At){return At&&on.indexOf(At)>=0})&&dt.push("secret")}else dt.push("unknown:"+Pt)}),{win:!dt.length,miss:dt.filter(function(xt,Pt){return dt.indexOf(xt)===Pt})}}var ee={reach:"\u5C0F\u65B9\u9084\u6C92\u8D70\u5230\u65D7\u5B50",crystals:"\u9084\u6709\u6C34\u6676\u6C92\u64BF\u5230",dug:"\u8981\u6316\u7684\u65B9\u584A\u9084\u6C92\u6316\u5B8C",build:"\u534A\u900F\u660E\u7684\u5730\u65B9\u9084\u6C92\u84CB\u597D",floor:"\u5730\u677F\u7684\u984F\u8272\u9084\u4E0D\u5C0D",keep:"\u6709\u4E0D\u80FD\u52D5\u7684\u65B9\u584A\u88AB\u52D5\u5230\u4E86",noUse:"\u9019\u4E00\u95DC\u4E0D\u80FD\u7528\u67D0\u4E9B\u7A4D\u6728",must:"\u9019\u4E00\u95DC\u4E00\u5B9A\u8981\u7528\u5230\u6307\u5B9A\u7684\u7A4D\u6728",blocks:"\u9084\u6C92\u6709\u653E\u4EFB\u4F55\u7A4D\u6728\u5594",say:"\u5C0F\u65B9\u8AAA\u7684\u7B54\u6848\u4E0D\u5C0D",marks:"\u6709\u8D70\u904E\u7684\u683C\u5B50\u6C92\u505A\u8A18\u865F",sorted:"\u67F1\u5B50\u9084\u6C92\u6392\u597D",classify:"\u5C0F\u65B9\u5206\u985E\u5206\u932F\u592A\u591A\u4E86",at:"\u5C0F\u65B9\u6C92\u6709\u505C\u5728\u5C0D\u7684\u5730\u65B9",visit:"\u6709\u8981\u53BB\u7684\u5730\u65B9\u9084\u6C92\u53BB",bag:"\u80CC\u5305\u88E1\u5269\u7684\u6578\u91CF\u4E0D\u5C0D",secret:"\u7A0B\u5F0F\u88E1\u9084\u6709\u627E\u5F97\u5230\u672C\u4EBA\u7684\u5B57"},fe={reach:"I'm not at the flag yet",crystals:"Some crystals are left",dug:"Not everything is dug yet",build:"The see-through spots are not built yet",floor:"The floor colors are not right yet",keep:"Something that must stay was changed",noUse:"Some blocks can't be used here",must:"You must use the required block",blocks:"Add some blocks first",say:"The answer I said is wrong",marks:"Some cells I walked on have no marker",sorted:"The columns are not sorted yet",classify:"Too many wrong guesses",at:"I didn't stop at the right spot",visit:"I haven't been everywhere I need to go",bag:"The number left in my bag is wrong",secret:"The program still has personal words"};function Yt(A,W,k,q){var F=A.stars||{},dt=F.by==="actions"?k:F.by==="looks"?q:ht(W),Ot=F.s3==null?dt:F.s3,M=F.s2==null?Ot+2:F.s2;return dt<=Ot?3:dt<=M?2:1}function ne(A,W){var k=A.ai||{};return{examples:W.examples||k.examples||[],reward:Object.assign({},k.reward||{},W.reward||{}),bonus:k.bonus||[],spots:k.spots||[],guess:k.guess||{},truth:k.truth||{}}}function _e(A){var W=A.ai||{},k=W.solve||{};return{examples:k.examples||W.examples,reward:Object.assign({},W.reward||{},k.reward||{})}}function Me(A,W,k){k=k||{},W=k.trusted?W:lt(W);var q=ne(A,k),F=ht(W),dt=[null].concat(A.variants||[]).map(function(B,xt){var Pt=Et(A,B),Lt=jt(W,Pt.robot,Pt.W,{maxActions:A.maxActions||300,lang:k.lang,trusted:!0,ai:q,seed:(A.n|0)*7919+xt*101+1}),It=Lt.err?{win:!1,miss:[]}:Ct(A,Pt.W,Lt.robot,W,{says:Lt.says,guesses:Lt.guesses,visited:Lt.visited,ai:q}),Jt=Lt.err?Lt.msg:It.miss.length?(k.lang==="en"?fe:ee)[It.miss[0]]||It.miss[0]:"";return{i:xt,start:Pt.robot,trace:Lt.trace,robot:Lt.robot,W:Pt.W,err:Lt.err,msg:Jt,miss:It.miss,win:!Lt.err&&It.win,actions:Lt.actions,looks:Lt.looks,says:Lt.says}}),Ot=F>0&&dt.every(function(B){return B.win}),M=function(B){return Math.max.apply(null,dt.map(function(xt){return xt[B]}))},z=M("actions"),X=M("looks"),J=dt.filter(function(B){return!B.win})[0];return{win:Ot,stars:Ot?Yt(A,W,z,X):0,blocks:F,actions:z,looks:X,maps:dt,used:ot(W),reason:F?J?J.msg:"":(k.lang==="en"?fe:ee).blocks,failMap:J?J.i:-1}}var Le={F:"forward",U:"up",D:"down",L:"left",R:"right",H:"here"},Q={"=":"===","!=":"!==","<":"<",">":">","<=":"<=",">=":">="};function Ft(A){if(!Array.isArray(A))return typeof A=="string"?JSON.stringify(A):String(A??0);var W=function(q){return"'"+q+"'"},k=function(q){return Ft(A[q])};switch(A[0]){case"var":return A[1];case"+":case"-":case"*":case"/":return"("+k(1)+" "+A[0]+" "+k(2)+")";case"cmp":return"("+k(2)+" "+Q[A[1]]+" "+k(3)+")";case"not":return"!"+k(1);case"and":return"("+k(1)+" && "+k(2)+")";case"or":return"("+k(1)+" || "+k(2)+")";case"front":return"bot.frontIs("+W(A[1])+")";case"below":return"bot.belowIs("+W(A[1])+")";case"blocked":return"bot.blocked()";case"cango":return"bot.canGo("+W(Le[A[1]])+")";case"goal":return"bot.atFlag()";case"has":return"bot.bagHas("+W(A[1])+")";case"count":return"bot.bagCount("+W(A[1])+")";case"pos":return"bot.position("+W(A[1])+")";case"rand":return"random("+k(1)+", "+k(2)+")";case"callr":return A[1]+"("+(A[2]||[]).map(Ft).join(", ")+")";case"list":return"["+A.slice(1).map(Ft).join(", ")+"]";case"item":return k(1)+"["+k(2)+" - 1]";case"len":return k(1)+".length";case"find":return"("+k(1)+".indexOf("+k(2)+") + 1)";case"sort":return"sorted("+k(1)+", '"+A[2]+"')";case"scan":return"bot.scan()";case"height":return"bot.height()";case"marked":return"bot.marked("+W(Le[A[1]])+")";case"clf":return"ai.classify()";case"conf":return"ai.confidence()";case"dist":return"ai.dist("+W(Le[A[1]])+")"}return"?"}function St(A){var W=[],k="ijkmn",q=function(z){return"'"+z+"'"};function F(z,X,J){W.push({t:new Array(J+1).join("  ")+z,bid:X&&X.bid||null,depth:J})}function dt(z,X,J){(z||[]).forEach(function(B){var xt=B[0],Pt;switch(xt){case"fwd":F("bot.forward();",B,X);break;case"turn":F(B[1]==="L"?"bot.turnLeft();":"bot.turnRight();",B,X);break;case"dig":F("bot.dig("+q(Le[B[1]])+");",B,X);break;case"place":F("bot.place("+q(B[1])+(B[2]==="FU"?", 'forwardUp'":"")+");",B,X);break;case"pave":F("bot.pave("+q(B[1])+");",B,X);break;case"floor":F("bot.setFloor("+(typeof B[1]=="string"&&R.test(B[1])?q(B[1]):Ft(B[1]))+");",B,X);break;case"mark":F("bot.mark();",B,X);break;case"swap":F("bot.swap();",B,X);break;case"break":F("break;",B,X);break;case"rep":Pt=k[J%k.length],F("for (let "+Pt+" = 0; "+Pt+" < "+Ft(B[1])+"; "+Pt+"++) {",B,X),dt(B[2],X+1,J+1),F("}",null,X);break;case"if":F("if ("+Ft(B[1])+") {",B,X),dt(B[2],X+1,J),B[3]&&B[3].length&&(F("} else {",null,X),dt(B[3],X+1,J)),F("}",null,X);break;case"until":F("while (!"+Ft(B[1])+") {",B,X),dt(B[2],X+1,J),F("}",null,X);break;case"while":F("while ("+Ft(B[1])+") {",B,X),dt(B[2],X+1,J),F("}",null,X);break;case"def":case"defr":F("function "+B[1]+"("+B[2].join(", ")+") {",B,X),dt(B[3],X+1,0),xt==="defr"&&B[4]!=null&&F("return "+Ft(B[4])+";",null,X+1),F("}",null,X);break;case"call":F(B[1]+"("+(B[2]||[]).map(Ft).join(", ")+");",B,X);break;case"ret":F(B[1]==null?"return;":"return "+Ft(B[1])+";",B,X);break;case"set":F(B[1]+" = "+Ft(B[2])+";",B,X);break;case"chg":F(B[1]+" += "+Ft(B[2])+";",B,X);break;case"say":F("bot.say("+Ft(B[1])+");",B,X);break;case"for":F("for (let "+B[1]+" = "+Ft(B[2])+"; "+B[1]+" <= "+Ft(B[3])+"; "+B[1]+" += "+Ft(B[4])+") {",B,X),dt(B[5],X+1,J),F("}",null,X);break;case"each":F("for (const "+B[1]+" of "+Ft(B[2])+") {",B,X),dt(B[3],X+1,J),F("}",null,X);break;case"push":F(Ft(B[1])+".push("+Ft(B[2])+");",B,X);break;case"learn":F("ai.practise("+B[1]+");",B,X);break;case"best":F("ai.bestMove();",B,X);break;case"flood":F("ai.flood();",B,X);break;case"tell":F("ai.tell("+[B[1],B[2],B[3]].map(function(Lt){return Lt==="?"?"???":q(Lt)}).join(", ")+", "+(B[4]==="?"?"???":B[4])+");",B,X);break}})}var Ot=(A||[]).filter(function(z){return z[0]==="def"||z[0]==="defr"}),M=(A||[]).filter(function(z){return z[0]!=="def"&&z[0]!=="defr"});return dt(Ot,0,0),Ot.length&&M.length&&W.push({t:"",bid:null,depth:0}),dt(M,0,0),W}var Zt="kids_lab",oe="kids_lab_ws",Nt="kids_bot_lib",ve="kids_bot_lang",ae=30,Oe=20,Ge=16384,Un=12;function En(A){return A&&typeof A=="object"&&!Array.isArray(A)?A:{}}function vs(A){A=En(A);var W={},k={},q={};return Object.keys(En(A.s)).forEach(function(F){var dt=Math.floor(+A.s[F]||0);/^\d{1,3}$/.test(F)&&+F>=1&&+F<=100&&dt>0&&(W[+F]=Math.min(3,dt))}),Object.keys(En(A.best)).forEach(function(F){var dt=A.best[F];W[F]&&Array.isArray(dt)&&(k[F]=[Math.max(0,dt[0]|0),Math.max(0,dt[1]|0)])}),Object.keys(En(A.t)).forEach(function(F){W[F]&&+A.t[F]>0&&(q[F]=+A.t[F])}),{v:1,s:W,best:k,t:q}}function ki(A,W,k,q,F,dt){A=vs(A);var Ot=String(W),M=A.s[Ot]||0,z=!A.t[Ot];if(k>0){A.s[Ot]=Math.max(M,Math.min(3,k|0));var X=A.best[Ot];A.best[Ot]=X?[Math.min(X[0],q|0),Math.min(X[1],F|0)]:[q|0,F|0],z&&(A.t[Ot]=+dt||Date.now())}return{data:A,before:M,after:A.s[Ot]||0,first:k>0&&z,better:(A.s[Ot]||0)>M}}function bs(A,W){return vs(A).s[W]||0}function ks(A,W){return W<=1||bs(A,W-1)>=1}var Ms={1:{blocks:["bot_forward"]},2:{blocks:["bot_turn_right"]},3:{blocks:["bot_turn_left"]},4:{caps:{pick:!0}},5:{blocks:["bot_dig"]},6:{caps:{mine:!0}},7:{blocks:["bot_place"]},8:{blocks:["bot_pave"]},9:{caps:{libGame:!0}},10:{caps:{bag:18,steps:300,name:!0}},11:{blocks:["controls_repeat"]},17:{caps:{digUD:!0}},20:{caps:{speed:2,steps:600}},21:{blocks:["bot_floor"]},26:{caps:{placeUp:!0}},30:{caps:{bag:27,steps:1e3}},31:{blocks:["controls_if","bot_front_is"]},32:{blocks:["bot_blocked"]},34:{blocks:["bot_below_is"]},36:{blocks:["bot_can_go"]},38:{blocks:["logic_negate"]},39:{blocks:["logic_operation"]},40:{caps:{speed:4}},41:{blocks:["controls_whileUntil","bot_at_goal"]},46:{blocks:["bot_bag_has"]},48:{blocks:["controls_flow_statements"]},49:{caps:{stepBtn:!0}},50:{caps:{steps:2e3}},51:{blocks:["procedures_defnoreturn","procedures_callnoreturn"]},54:{blocks:["controls_repeat_ext","variables_get"]},58:{blocks:["procedures_defreturn","procedures_ifreturn","procedures_callreturn"]},60:{caps:{lib:30}},61:{blocks:["math_number","variables_set","bot_say","math_change"]},63:{blocks:["logic_compare"]},64:{blocks:["math_arithmetic"]},65:{blocks:["bot_bag_count"]},66:{blocks:["controls_for"]},67:{blocks:["bot_pos"]},68:{blocks:["math_random_int"]},69:{blocks:["text"]},70:{caps:{sayBubble:!0}},71:{blocks:["lists_create_with","lists_getIndex","bot_floor_ext"]},72:{blocks:["lists_length"]},73:{blocks:["controls_forEach"]},74:{blocks:["lists_setIndex","bot_scan"]},77:{blocks:["lists_indexOf"]},78:{blocks:["bot_height"]},79:{blocks:["lists_sort"]},83:{blocks:["bot_mark","bot_marked"]},95:{blocks:["ai_flood","ai_dist"]},100:{caps:{steps:5e3,hat:!0}}},dr={bot_swap:87,ai_tell:92,ai_classify:93,ai_confidence:94,ai_practice:97,ai_best_move:97};function ns(A){var W=vs(A).s,k=[],q={steps:100,bag:9,speed:1,lib:Oe,name:!1,pick:!1,mine:!1,libGame:!1,digUD:!1,placeUp:!1};return Object.keys(Ms).map(Number).sort(function(F,dt){return F-dt}).forEach(function(F){if(W[F]>=1){var dt=Ms[F];(dt.blocks||[]).forEach(function(Ot){k.indexOf(Ot)<0&&k.push(Ot)}),Object.keys(dt.caps||{}).forEach(function(Ot){q[Ot]=dt.caps[Ot]})}}),{blocks:k,caps:q}}function yi(A){var W=dr[A]||0;return Object.keys(Ms).forEach(function(k){!W&&(Ms[k].blocks||[]).indexOf(A)>=0&&(W=+k)}),W}var Fi=[1,2,3,4,5,6,7,8,9,10];function ni(A){var W=vs(A).s;return Fi.every(function(k){return W[k]>=1})}function Ai(A){try{return unescape(encodeURIComponent(JSON.stringify(A))).length}catch{return 1/0}}function Tt(A,W){A=En(A);var k=Array.isArray(A.progs)?A.progs:[],q=[];return k.forEach(function(F){!F||typeof F.id!="string"||typeof F.name!="string"||!F.ws||typeof F.ws!="object"||Ai(F)>Ge||q.push({id:F.id.slice(0,40),name:F.name.slice(0,Un),ws:F.ws,blocks:Math.max(0,F.blocks|0),used:Array.isArray(F.used)?F.used.filter(function(dt){return typeof dt=="string"}).slice(0,60):[],from:typeof F.from=="string"&&/^(lab:\d{1,3}|game)$/.test(F.from)?F.from:"lab",t:+F.t||0})}),{v:1,progs:q.slice(0,W||Oe)}}function Rt(A,W,k,q){var F=Tt(A,1e3),dt=String(W.name||"").trim().slice(0,Un)||"\u6211\u7684\u7A0B\u5F0F",Ot={id:"p"+(+q||Date.now()).toString(36)+Math.floor(Math.random()*1296).toString(36),name:dt,ws:W.ws,blocks:W.blocks|0,used:W.used||[],from:W.from||"lab",t:+q||Date.now()};if(Ai(Ot)>Ge)return{lib:F,err:"big"};var M=-1;if(F.progs.forEach(function(z,X){z.name===dt&&(M=X)}),M>=0)Ot.id=F.progs[M].id,F.progs.splice(M,1);else if(F.progs.length>=(k||Oe))return{lib:F,err:"full"};return F.progs.unshift(Ot),{lib:F,err:null}}function Fs(A,W,k){A=En(A);var q={},F=Object.keys(A).filter(function(dt){return/^\d{1,3}$/.test(dt)&&String(dt)!==String(W)});return F.slice(-(ae-1)).forEach(function(dt){q[dt]=A[dt]}),k&&(q[W]=k),q}return{DIRS:n,ORD:t,ERR:s,ERR_ZH:r,errMsg:o,PALETTE:a,NAMES:h,BID:O,MAX_THINK:e,MISS_ZH:ee,MISS_EN:fe,FEAT:d,REWARD:rn,NO_DIST:i,KEY:Zt,WS_KEY:oe,LIB_KEY:Nt,LANG_KEY:ve,LIB_MAX:Oe,LIB_BYTES:Ge,NAME_MAX:Un,UNLOCK:Ms,LAB_ONLY:dr,ROBOT_UNLOCK:Fi,toId:zt,COLOR:Dt,clean:lt,cleanExpr:G,walk:j,countBlocks:ht,used:ot,bidOf:tt,allowedIn:gt,isKind:f,front:ge,tryMove:nt,sense:pt,act:ue,Stop:wt,vm:Vt,run:jt,explore:Qt,pathTo:vt,classify:_,same:ke,sameAnswer:Se,show:Ee,columnH:me,toJS:St,jsVal:Ft,levelWorld:Et,judge:Ct,starsOf:Yt,playLevel:Me,solveOpt:_e,aiOf:ne,normLab:vs,record:ki,stars:bs,isOpen:ks,unlocks:ns,unlockAt:yi,robotUnlocked:ni,libNorm:Tt,libSave:Rt,wsPut:Fs,bytes:Ai}})});var h0=0,lf=1,f0=2;var Sa=1,d0=2,go=3,er=0,li=1,Li=2,ds=0,yo=1,cf=2,uf=3,hf=4,p0=5;var wr=100,m0=101,g0=102,y0=103,x0=104,_0=200,v0=201,b0=202,M0=203,ff=204,df=205,S0=206,w0=207,A0=208,E0=209,T0=210,R0=211,C0=212,I0=213,P0=214,Wl=0,Xl=1,ql=2,lo=3,$l=4,Yl=5,jl=6,Zl=7,pf=0,L0=1,D0=2,Xi=0,mf=1,gf=2,yf=3,xf=4,_f=5,vf=6,bf=7;var Mf=300,nr=301,Ar=302,Ec=303,Tc=304,wa=306,Jl=1e3,ls=1001,Kl=1002,Gn=1003,N0=1004;var Aa=1005;var Nn=1006,Rc=1007;var ir=1008;var Si=1009,Sf=1010,wf=1011,xo=1012,Cc=1013,qi=1014,$i=1015,Yi=1016,Ic=1017,Pc=1018,_o=1020,Af=35902,Ef=35899,Tf=1021,Rf=1022,Di=1023,cs=1026,sr=1027,Cf=1028,Lc=1029,rr=1030,Dc=1031;var Nc=1033,Ea=33776,Ta=33777,Ra=33778,Ca=33779,Uc=35840,kc=35841,Fc=35842,Oc=35843,zc=36196,Bc=37492,Vc=37496,Hc=37488,Gc=37489,Ia=37490,Wc=37491,Xc=37808,qc=37809,$c=37810,Yc=37811,jc=37812,Zc=37813,Jc=37814,Kc=37815,Qc=37816,tu=37817,eu=37818,nu=37819,iu=37820,su=37821,ru=36492,ou=36494,au=36495,lu=36283,cu=36284,Pa=36285,uu=36286;var ea=2300,Ql=2301,Vl=2302,tf=2303,ef=2400,nf=2401,sf=2402;var U0=3200;var If=0,k0=1,Is="",vn="srgb",na="srgb-linear",ia="linear",sn="srgb";var Hl=7680;var F0=519,O0=512,z0=513,B0=514,hu=515,V0=516,H0=517,fu=518,G0=519,Pf=35044;var Lf="300 es",Gi=2e3,sa=2001;function F_(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function O_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function W0(){let n=ra("canvas");return n.style.display="block",n}var Om={},co=null;function oa(...n){let t="THREE."+n.shift();co?co("log",t,...n):console.log(t,...n)}function X0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ie(...n){n=X0(n);let t="THREE."+n.shift();if(co)co("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ue(...n){n=X0(n);let t="THREE."+n.shift();if(co)co("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Sr(...n){let t=n.join(" ");t in Om||(Om[t]=!0,Ie(...n))}function q0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var $0={[Wl]:Xl,[ql]:jl,[$l]:Zl,[lo]:Yl,[Xl]:Wl,[jl]:ql,[Zl]:$l,[Yl]:lo},us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gl=Math.PI/180,tc=180/Math.PI;function Xs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]+"-"+Zn[t&255]+Zn[t>>8&255]+"-"+Zn[t>>16&15|64]+Zn[t>>24&255]+"-"+Zn[e&63|128]+Zn[e>>8&255]+"-"+Zn[e>>16&255]+Zn[e>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function Ke(n,t,e){return Math.max(t,Math.min(e,n))}function z_(n,t){return(n%t+t)%t}function Ih(n,t,e){return(1-e)*n+e*t}function os(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function un(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ff=class Ff{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ke(this.x,t.x,e.x),this.y=Ke(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ke(this.x,t,e),this.y=Ke(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ff.prototype.isVector2=!0;var Xe=Ff,hs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let h=i[s+0],c=i[s+1],p=i[s+2],f=i[s+3],d=r[o+0],g=r[o+1],v=r[o+2],m=r[o+3];if(f!==m||h!==d||c!==g||p!==v){let _=h*d+c*g+p*v+f*m;_<0&&(d=-d,g=-g,v=-v,m=-m,_=-_);let x=1-a;if(_<.9995){let T=Math.acos(_),O=Math.sin(T);x=Math.sin(x*T)/O,a=Math.sin(a*T)/O,h=h*x+d*a,c=c*x+g*a,p=p*x+v*a,f=f*x+m*a}else{h=h*x+d*a,c=c*x+g*a,p=p*x+v*a,f=f*x+m*a;let T=1/Math.sqrt(h*h+c*c+p*p+f*f);h*=T,c*=T,p*=T,f*=T}}t[e]=h,t[e+1]=c,t[e+2]=p,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],h=i[s+1],c=i[s+2],p=i[s+3],f=r[o],d=r[o+1],g=r[o+2],v=r[o+3];return t[e]=a*v+p*f+h*g-c*d,t[e+1]=h*v+p*d+c*f-a*g,t[e+2]=c*v+p*g+a*d-h*f,t[e+3]=p*v-a*f-h*d-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,c=a(i/2),p=a(s/2),f=a(r/2),d=h(i/2),g=h(s/2),v=h(r/2);switch(o){case"XYZ":this._x=d*p*f+c*g*v,this._y=c*g*f-d*p*v,this._z=c*p*v+d*g*f,this._w=c*p*f-d*g*v;break;case"YXZ":this._x=d*p*f+c*g*v,this._y=c*g*f-d*p*v,this._z=c*p*v-d*g*f,this._w=c*p*f+d*g*v;break;case"ZXY":this._x=d*p*f-c*g*v,this._y=c*g*f+d*p*v,this._z=c*p*v+d*g*f,this._w=c*p*f-d*g*v;break;case"ZYX":this._x=d*p*f-c*g*v,this._y=c*g*f+d*p*v,this._z=c*p*v-d*g*f,this._w=c*p*f+d*g*v;break;case"YZX":this._x=d*p*f+c*g*v,this._y=c*g*f+d*p*v,this._z=c*p*v-d*g*f,this._w=c*p*f-d*g*v;break;case"XZY":this._x=d*p*f-c*g*v,this._y=c*g*f-d*p*v,this._z=c*p*v+d*g*f,this._w=c*p*f+d*g*v;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],h=e[9],c=e[2],p=e[6],f=e[10],d=i+a+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(p-h)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(i>a&&i>f){let g=2*Math.sqrt(1+i-a-f);this._w=(p-h)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>f){let g=2*Math.sqrt(1+a-i-f);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(h+p)/g}else{let g=2*Math.sqrt(1+f-i-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(h+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,h=e._y,c=e._z,p=e._w;return this._x=i*p+o*a+s*c-r*h,this._y=s*p+o*h+r*a-i*c,this._z=r*p+o*c+i*h-s*a,this._w=o*p-i*a-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let h=1-e;if(a<.9995){let c=Math.acos(a),p=Math.sin(c);h=Math.sin(h*c)/p,e=Math.sin(e*c)/p,this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this._onChangeCallback()}else this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Of=class Of{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,h=t.w,c=2*(o*s-a*i),p=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+h*c+o*f-a*p,this.y=i+h*p+a*c-r*f,this.z=s+h*f+r*p-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ke(this.x,t.x,e.x),this.y=Ke(this.y,t.y,e.y),this.z=Ke(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ke(this.x,t,e),this.y=Ke(this.y,t,e),this.z=Ke(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=s*h-r*a,this.y=r*o-i*h,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ph.copy(this).projectOnVector(t),this.sub(Ph)}reflect(t){return this.sub(Ph.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Of.prototype.isVector3=!0;var at=Of,Ph=new at,zm=new hs,zf=class zf{constructor(t,e,i,s,r,o,a,h,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,h,c)}set(t,e,i,s,r,o,a,h,c){let p=this.elements;return p[0]=t,p[1]=s,p[2]=a,p[3]=e,p[4]=r,p[5]=h,p[6]=i,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],h=i[6],c=i[1],p=i[4],f=i[7],d=i[2],g=i[5],v=i[8],m=s[0],_=s[3],x=s[6],T=s[1],O=s[4],R=s[7],L=s[2],N=s[5],D=s[8];return r[0]=o*m+a*T+h*L,r[3]=o*_+a*O+h*N,r[6]=o*x+a*R+h*D,r[1]=c*m+p*T+f*L,r[4]=c*_+p*O+f*N,r[7]=c*x+p*R+f*D,r[2]=d*m+g*T+v*L,r[5]=d*_+g*O+v*N,r[8]=d*x+g*R+v*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],p=t[8];return e*o*p-e*a*c-i*r*p+i*a*h+s*r*c-s*o*h}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],p=t[8],f=p*o-a*c,d=a*h-p*r,g=c*r-o*h,v=e*f+i*d+s*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/v;return t[0]=f*m,t[1]=(s*c-p*i)*m,t[2]=(a*i-s*o)*m,t[3]=d*m,t[4]=(p*e-s*h)*m,t[5]=(s*r-a*e)*m,t[6]=g*m,t[7]=(i*h-c*e)*m,t[8]=(o*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let h=Math.cos(r),c=Math.sin(r);return this.set(i*h,i*c,-i*(h*o+c*a)+o+t,-s*c,s*h,-s*(-c*o+h*a)+a+e,0,0,1),this}scale(t,e){return Sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lh.makeScale(t,e)),this}rotate(t){return Sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lh.makeRotation(-t)),this}translate(t,e){return Sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zf.prototype.isMatrix3=!0;var Be=zf,Lh=new Be,Bm=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vm=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function B_(){let n={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===sn&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===sn&&(s.r=ao(s.r),s.g=ao(s.g),s.b=ao(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[na]:{primaries:t,whitePoint:i,transfer:ia,toXYZ:Bm,fromXYZ:Vm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:i,transfer:sn,toXYZ:Bm,fromXYZ:Vm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}var Ze=B_();function Cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wr,ec=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Wr===void 0&&(Wr=ra("canvas")),Wr.width=t.width,Wr.height=t.height;let s=Wr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Wr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ra("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cs(e[i]/255)*255):e[i]=Cs(e[i]);return{data:e,width:t.width,height:t.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},V_=0,uo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dh(s[o].image)):r.push(Dh(s[o]))}else r=Dh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Dh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ec.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var H_=0,Nh=new at,$n=class n extends us{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ls,s=ls,r=Nn,o=ir,a=Di,h=Si,c=n.DEFAULT_ANISOTROPY,p=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=Xs(),this.name="",this.source=new uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Nh).x}get height(){return this.source.getSize(Nh).y}get depth(){return this.source.getSize(Nh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jl:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jl:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Mf;$n.DEFAULT_ANISOTROPY=1;var Bf=class Bf{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,h=t.elements,c=h[0],p=h[4],f=h[8],d=h[1],g=h[5],v=h[9],m=h[2],_=h[6],x=h[10];if(Math.abs(p-d)<.01&&Math.abs(f-m)<.01&&Math.abs(v-_)<.01){if(Math.abs(p+d)<.1&&Math.abs(f+m)<.1&&Math.abs(v+_)<.1&&Math.abs(c+g+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let O=(c+1)/2,R=(g+1)/2,L=(x+1)/2,N=(p+d)/4,D=(f+m)/4,E=(v+_)/4;return O>R&&O>L?O<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(O),s=N/i,r=D/i):R>L?R<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),i=N/s,r=E/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=D/r,s=E/r),this.set(i,s,r,e),this}let T=Math.sqrt((_-v)*(_-v)+(f-m)*(f-m)+(d-p)*(d-p));return Math.abs(T)<.001&&(T=1),this.x=(_-v)/T,this.y=(f-m)/T,this.z=(d-p)/T,this.w=Math.acos((c+g+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ke(this.x,t.x,e.x),this.y=Ke(this.y,t.y,e.y),this.z=Ke(this.z,t.z,e.z),this.w=Ke(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ke(this.x,t,e),this.y=Ke(this.y,t,e),this.z=Ke(this.z,t,e),this.w=Ke(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bf.prototype.isVector4=!0;var An=Bf,nc=class extends us{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new An(0,0,t,e),this.scissorTest=!1,this.viewport=new An(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new $n(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new uo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends nc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},aa=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ic=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ac=class Ac{constructor(t,e,i,s,r,o,a,h,c,p,f,d,g,v,m,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,h,c,p,f,d,g,v,m,_)}set(t,e,i,s,r,o,a,h,c,p,f,d,g,v,m,_){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=h,x[2]=c,x[6]=p,x[10]=f,x[14]=d,x[3]=g,x[7]=v,x[11]=m,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ac().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Xr.setFromMatrixColumn(t,0).length(),r=1/Xr.setFromMatrixColumn(t,1).length(),o=1/Xr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),h=Math.cos(s),c=Math.sin(s),p=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*p,g=o*f,v=a*p,m=a*f;e[0]=h*p,e[4]=-h*f,e[8]=c,e[1]=g+v*c,e[5]=d-m*c,e[9]=-a*h,e[2]=m-d*c,e[6]=v+g*c,e[10]=o*h}else if(t.order==="YXZ"){let d=h*p,g=h*f,v=c*p,m=c*f;e[0]=d+m*a,e[4]=v*a-g,e[8]=o*c,e[1]=o*f,e[5]=o*p,e[9]=-a,e[2]=g*a-v,e[6]=m+d*a,e[10]=o*h}else if(t.order==="ZXY"){let d=h*p,g=h*f,v=c*p,m=c*f;e[0]=d-m*a,e[4]=-o*f,e[8]=v+g*a,e[1]=g+v*a,e[5]=o*p,e[9]=m-d*a,e[2]=-o*c,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){let d=o*p,g=o*f,v=a*p,m=a*f;e[0]=h*p,e[4]=v*c-g,e[8]=d*c+m,e[1]=h*f,e[5]=m*c+d,e[9]=g*c-v,e[2]=-c,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){let d=o*h,g=o*c,v=a*h,m=a*c;e[0]=h*p,e[4]=m-d*f,e[8]=v*f+g,e[1]=f,e[5]=o*p,e[9]=-a*p,e[2]=-c*p,e[6]=g*f+v,e[10]=d-m*f}else if(t.order==="XZY"){let d=o*h,g=o*c,v=a*h,m=a*c;e[0]=h*p,e[4]=-f,e[8]=c*p,e[1]=d*f+m,e[5]=o*p,e[9]=g*f-v,e[2]=v*f-g,e[6]=a*p,e[10]=m*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(G_,t,W_)}lookAt(t,e,i){let s=this.elements;return vi.subVectors(t,e),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Bs.crossVectors(i,vi),Bs.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Bs.crossVectors(i,vi)),Bs.normalize(),fl.crossVectors(vi,Bs),s[0]=Bs.x,s[4]=fl.x,s[8]=vi.x,s[1]=Bs.y,s[5]=fl.y,s[9]=vi.y,s[2]=Bs.z,s[6]=fl.z,s[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],h=i[8],c=i[12],p=i[1],f=i[5],d=i[9],g=i[13],v=i[2],m=i[6],_=i[10],x=i[14],T=i[3],O=i[7],R=i[11],L=i[15],N=s[0],D=s[4],E=s[8],C=s[12],U=s[1],G=s[5],et=s[9],it=s[13],Y=s[2],lt=s[6],_t=s[10],j=s[14],ht=s[3],tt=s[7],ot=s[11],gt=s[15];return r[0]=o*N+a*U+h*Y+c*ht,r[4]=o*D+a*G+h*lt+c*tt,r[8]=o*E+a*et+h*_t+c*ot,r[12]=o*C+a*it+h*j+c*gt,r[1]=p*N+f*U+d*Y+g*ht,r[5]=p*D+f*G+d*lt+g*tt,r[9]=p*E+f*et+d*_t+g*ot,r[13]=p*C+f*it+d*j+g*gt,r[2]=v*N+m*U+_*Y+x*ht,r[6]=v*D+m*G+_*lt+x*tt,r[10]=v*E+m*et+_*_t+x*ot,r[14]=v*C+m*it+_*j+x*gt,r[3]=T*N+O*U+R*Y+L*ht,r[7]=T*D+O*G+R*lt+L*tt,r[11]=T*E+O*et+R*_t+L*ot,r[15]=T*C+O*it+R*j+L*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],h=t[9],c=t[13],p=t[2],f=t[6],d=t[10],g=t[14],v=t[3],m=t[7],_=t[11],x=t[15],T=h*g-c*d,O=a*g-c*f,R=a*d-h*f,L=o*g-c*p,N=o*d-h*p,D=o*f-a*p;return e*(m*T-_*O+x*R)-i*(v*T-_*L+x*N)+s*(v*O-m*L+x*D)-r*(v*R-m*N+_*D)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],h=t[2],c=t[6],p=t[10];return e*(o*p-a*c)-i*(r*p-a*h)+s*(r*c-o*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],p=t[8],f=t[9],d=t[10],g=t[11],v=t[12],m=t[13],_=t[14],x=t[15],T=e*a-i*o,O=e*h-s*o,R=e*c-r*o,L=i*h-s*a,N=i*c-r*a,D=s*c-r*h,E=p*m-f*v,C=p*_-d*v,U=p*x-g*v,G=f*_-d*m,et=f*x-g*m,it=d*x-g*_,Y=T*it-O*et+R*G+L*U-N*C+D*E;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let lt=1/Y;return t[0]=(a*it-h*et+c*G)*lt,t[1]=(s*et-i*it-r*G)*lt,t[2]=(m*D-_*N+x*L)*lt,t[3]=(d*N-f*D-g*L)*lt,t[4]=(h*U-o*it-c*C)*lt,t[5]=(e*it-s*U+r*C)*lt,t[6]=(_*R-v*D-x*O)*lt,t[7]=(p*D-d*R+g*O)*lt,t[8]=(o*et-a*U+c*E)*lt,t[9]=(i*U-e*et-r*E)*lt,t[10]=(v*N-m*R+x*T)*lt,t[11]=(f*R-p*N-g*T)*lt,t[12]=(a*C-o*G-h*E)*lt,t[13]=(e*G-i*C+s*E)*lt,t[14]=(m*O-v*L-_*T)*lt,t[15]=(p*L-f*O+d*T)*lt,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,h=t.z,c=r*o,p=r*a;return this.set(c*o+i,c*a-s*h,c*h+s*a,0,c*a+s*h,p*a+i,p*h-s*o,0,c*h-s*a,p*h+s*o,r*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,c=r+r,p=o+o,f=a+a,d=r*c,g=r*p,v=r*f,m=o*p,_=o*f,x=a*f,T=h*c,O=h*p,R=h*f,L=i.x,N=i.y,D=i.z;return s[0]=(1-(m+x))*L,s[1]=(g+R)*L,s[2]=(v-O)*L,s[3]=0,s[4]=(g-R)*N,s[5]=(1-(d+x))*N,s[6]=(_+T)*N,s[7]=0,s[8]=(v+O)*D,s[9]=(_-T)*D,s[10]=(1-(d+m))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Xr.set(s[0],s[1],s[2]).length(),a=Xr.set(s[4],s[5],s[6]).length(),h=Xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),zi.copy(this);let c=1/o,p=1/a,f=1/h;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=p,zi.elements[5]*=p,zi.elements[6]*=p,zi.elements[8]*=f,zi.elements[9]*=f,zi.elements[10]*=f,e.setFromRotationMatrix(zi),i.x=o,i.y=a,i.z=h,this}makePerspective(t,e,i,s,r,o,a=Gi,h=!1){let c=this.elements,p=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),g=(i+s)/(i-s),v,m;if(h)v=r/(o-r),m=o*r/(o-r);else if(a===Gi)v=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===sa)v=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Gi,h=!1){let c=this.elements,p=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),g=-(i+s)/(i-s),v,m;if(h)v=1/(o-r),m=o/(o-r);else if(a===Gi)v=-2/(o-r),m=-(o+r)/(o-r);else if(a===sa)v=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ac.prototype.isMatrix4=!0;var bn=Ac,Xr=new at,zi=new bn,G_=new at(0,0,0),W_=new at(1,1,1),Bs=new at,fl=new at,vi=new at,Hm=new bn,Gm=new hs,qs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],h=s[1],c=s[5],p=s[9],f=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-p,g),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gm.setFromEuler(this),this.setFromQuaternion(Gm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qs.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},X_=0,Wm=new at,qr=new hs,ws=new bn,dl=new at,$o=new at,q_=new at,$_=new hs,Xm=new at(1,0,0),qm=new at(0,1,0),$m=new at(0,0,1),Ym={type:"added"},Y_={type:"removed"},$r={type:"childadded",child:null},Uh={type:"childremoved",child:null},ai=class n extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new at,e=new qs,i=new hs,s=new at(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bn},normalMatrix:{value:new Be}}),this.matrix=new bn,this.matrixWorld=new bn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(Xm,t)}rotateY(t){return this.rotateOnAxis(qm,t)}rotateZ(t){return this.rotateOnAxis($m,t)}translateOnAxis(t,e){return Wm.copy(t).applyQuaternion(this.quaternion),this.position.add(Wm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xm,t)}translateY(t){return this.translateOnAxis(qm,t)}translateZ(t){return this.translateOnAxis($m,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?dl.copy(t):dl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt($o,dl,this.up):ws.lookAt(dl,$o,this.up),this.quaternion.setFromRotationMatrix(ws),s&&(ws.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(ws),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ym),$r.child=t,this.dispatchEvent($r),$r.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Y_),Uh.child=t,this.dispatchEvent(Uh),Uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ws.multiply(t.parent.matrixWorld)),t.applyMatrix4(ws),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ym),$r.child=t,this.dispatchEvent($r),$r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,t,q_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,$_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,p=h.length;c<p;c++){let f=h[c];r(t.shapes,f)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(t.materials,this.material[h]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(t.animations,h))}}if(e){let a=o(t.geometries),h=o(t.materials),c=o(t.textures),p=o(t.images),f=o(t.shapes),d=o(t.skeletons),g=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),h.length>0&&(i.materials=h),c.length>0&&(i.textures=c),p.length>0&&(i.images=p),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){let h=[];for(let c in a){let p=a[c];delete p.metadata,h.push(p)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ai.DEFAULT_UP=new at(0,1,0);ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},j_={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let m of t.hand.values()){let _=e.getJointPose(m,i),x=this._getHandJoint(c,m);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}let p=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=p.position.distanceTo(f.position),g=.02,v=.005;c.inputState.pinching&&d>g+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=g-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j_)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Y0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs={h:0,s:0,l:0},pl={h:0,s:0,l:0};function kh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Pe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ze.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ze.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ze.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ze.workingColorSpace){if(t=z_(t,1),e=Ke(e,0,1),i=Ke(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=kh(o,r,t+1/3),this.g=kh(o,r,t),this.b=kh(o,r,t-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function i(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let i=Y0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=ao(t.r),this.g=ao(t.g),this.b=ao(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return Ze.workingToColorSpace(Jn.copy(this),t),Math.round(Ke(Jn.r*255,0,255))*65536+Math.round(Ke(Jn.g*255,0,255))*256+Math.round(Ke(Jn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ze.workingColorSpace){Ze.workingToColorSpace(Jn.copy(this),e);let i=Jn.r,s=Jn.g,r=Jn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),h,c,p=(a+o)/2;if(a===o)h=0,c=0;else{let f=o-a;switch(c=p<=.5?f/(o+a):f/(2-o-a),o){case i:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-i)/f+2;break;case r:h=(i-s)/f+4;break}h/=6}return t.h=h,t.s=c,t.l=p,t}getRGB(t,e=Ze.workingColorSpace){return Ze.workingToColorSpace(Jn.copy(this),e),t.r=Jn.r,t.g=Jn.g,t.b=Jn.b,t}getStyle(t=vn){Ze.workingToColorSpace(Jn.copy(this),t);let e=Jn.r,i=Jn.g,s=Jn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Vs),this.setHSL(Vs.h+t,Vs.s+e,Vs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vs),t.getHSL(pl);let i=Ih(Vs.h,pl.h,e),s=Ih(Vs.s,pl.s,e),r=Ih(Vs.l,pl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new Pe;Pe.NAMES=Y0;var ca=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qs,this.environmentIntensity=1,this.environmentRotation=new qs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bi=new at,As=new at,Fh=new at,Es=new at,Yr=new at,jr=new at,jm=new at,Oh=new at,zh=new at,Bh=new at,Vh=new An,Hh=new An,Gh=new An,as=class n{constructor(t=new at,e=new at,i=new at){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bi.subVectors(t,e),s.cross(Bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bi.subVectors(s,e),As.subVectors(i,e),Fh.subVectors(t,e);let o=Bi.dot(Bi),a=Bi.dot(As),h=Bi.dot(Fh),c=As.dot(As),p=As.dot(Fh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(c*h-a*p)*d,v=(o*p-a*h)*d;return r.set(1-g-v,v,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Es)===null?!1:Es.x>=0&&Es.y>=0&&Es.x+Es.y<=1}static getInterpolation(t,e,i,s,r,o,a,h){return this.getBarycoord(t,e,i,s,Es)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Es.x),h.addScaledVector(o,Es.y),h.addScaledVector(a,Es.z),h)}static getInterpolatedAttribute(t,e,i,s,r,o){return Vh.setScalar(0),Hh.setScalar(0),Gh.setScalar(0),Vh.fromBufferAttribute(t,e),Hh.fromBufferAttribute(t,i),Gh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Vh,r.x),o.addScaledVector(Hh,r.y),o.addScaledVector(Gh,r.z),o}static isFrontFacing(t,e,i,s){return Bi.subVectors(i,e),As.subVectors(t,e),Bi.cross(As).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),As.subVectors(this.a,this.b),Bi.cross(As).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Yr.subVectors(s,i),jr.subVectors(r,i),Oh.subVectors(t,i);let h=Yr.dot(Oh),c=jr.dot(Oh);if(h<=0&&c<=0)return e.copy(i);zh.subVectors(t,s);let p=Yr.dot(zh),f=jr.dot(zh);if(p>=0&&f<=p)return e.copy(s);let d=h*f-p*c;if(d<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(i).addScaledVector(Yr,o);Bh.subVectors(t,r);let g=Yr.dot(Bh),v=jr.dot(Bh);if(v>=0&&g<=v)return e.copy(r);let m=g*c-h*v;if(m<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(i).addScaledVector(jr,a);let _=p*v-g*f;if(_<=0&&f-p>=0&&g-v>=0)return jm.subVectors(r,s),a=(f-p)/(f-p+(g-v)),e.copy(s).addScaledVector(jm,a);let x=1/(_+m+d);return o=m*x,a=d*x,e.copy(i).addScaledVector(Yr,o).addScaledVector(jr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$s=class{constructor(t=new at(1/0,1/0,1/0),e=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vi):Vi.fromBufferAttribute(r,o),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ml.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ml.copy(i.boundingBox)),ml.applyMatrix4(t.matrixWorld),this.union(ml)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yo),gl.subVectors(this.max,Yo),Zr.subVectors(t.a,Yo),Jr.subVectors(t.b,Yo),Kr.subVectors(t.c,Yo),Hs.subVectors(Jr,Zr),Gs.subVectors(Kr,Jr),_r.subVectors(Zr,Kr);let e=[0,-Hs.z,Hs.y,0,-Gs.z,Gs.y,0,-_r.z,_r.y,Hs.z,0,-Hs.x,Gs.z,0,-Gs.x,_r.z,0,-_r.x,-Hs.y,Hs.x,0,-Gs.y,Gs.x,0,-_r.y,_r.x,0];return!Wh(e,Zr,Jr,Kr,gl)||(e=[1,0,0,0,1,0,0,0,1],!Wh(e,Zr,Jr,Kr,gl))?!1:(yl.crossVectors(Hs,Gs),e=[yl.x,yl.y,yl.z],Wh(e,Zr,Jr,Kr,gl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ts=[new at,new at,new at,new at,new at,new at,new at,new at],Vi=new at,ml=new $s,Zr=new at,Jr=new at,Kr=new at,Hs=new at,Gs=new at,_r=new at,Yo=new at,gl=new at,yl=new at,vr=new at;function Wh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){vr.fromArray(n,r);let a=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),h=t.dot(vr),c=e.dot(vr),p=i.dot(vr);if(Math.max(-Math.max(h,c,p),Math.min(h,c,p))>a)return!1}return!0}var Dn=new at,xl=new Xe,Z_=0,Tn=class extends us{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Z_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Pf,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xl.fromBufferAttribute(this,e),xl.applyMatrix3(t),this.setXY(e,xl.x,xl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix3(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=os(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=un(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=os(e,this.array)),e}setX(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=os(e,this.array)),e}setY(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=os(e,this.array)),e}setW(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),i=un(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),i=un(i,this.array),s=un(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),i=un(i,this.array),s=un(s,this.array),r=un(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var ua=class extends Tn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ha=class extends Tn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var In=class extends Tn{constructor(t,e,i){super(new Float32Array(t),e,i)}},J_=new $s,jo=new at,Xh=new at,Ys=class{constructor(t=new at,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):J_.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jo.subVectors(t,this.center);let e=jo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(jo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jo.copy(t.center).add(Xh)),this.expandByPoint(jo.copy(t.center).sub(Xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},K_=0,Ii=new bn,qh=new ai,Qr=new at,bi=new $s,Zo=new $s,Hn=new at,Pn=class n extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K_++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(F_(t)?ha:ua)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Be().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ii.makeRotationFromQuaternion(t),this.applyMatrix4(Ii),this}rotateX(t){return Ii.makeRotationX(t),this.applyMatrix4(Ii),this}rotateY(t){return Ii.makeRotationY(t),this.applyMatrix4(Ii),this}rotateZ(t){return Ii.makeRotationZ(t),this.applyMatrix4(Ii),this}translate(t,e,i){return Ii.makeTranslation(t,e,i),this.applyMatrix4(Ii),this}scale(t,e,i){return Ii.makeScale(t,e,i),this.applyMatrix4(Ii),this}lookAt(t){return qh.lookAt(t),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new In(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(t){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Hn.addVectors(bi.min,Zo.min),bi.expandByPoint(Hn),Hn.addVectors(bi.max,Zo.max),bi.expandByPoint(Hn)):(bi.expandByPoint(Zo.min),bi.expandByPoint(Zo.max))}bi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Hn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Hn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],h=this.morphTargetsRelative;for(let c=0,p=a.count;c<p;c++)Hn.fromBufferAttribute(a,c),h&&(Qr.fromBufferAttribute(t,c),Hn.add(Qr)),s=Math.max(s,i.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],h=[];for(let E=0;E<i.count;E++)a[E]=new at,h[E]=new at;let c=new at,p=new at,f=new at,d=new Xe,g=new Xe,v=new Xe,m=new at,_=new at;function x(E,C,U){c.fromBufferAttribute(i,E),p.fromBufferAttribute(i,C),f.fromBufferAttribute(i,U),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,U),p.sub(c),f.sub(c),g.sub(d),v.sub(d);let G=1/(g.x*v.y-v.x*g.y);isFinite(G)&&(m.copy(p).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(G),_.copy(f).multiplyScalar(g.x).addScaledVector(p,-v.x).multiplyScalar(G),a[E].add(m),a[C].add(m),a[U].add(m),h[E].add(_),h[C].add(_),h[U].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let E=0,C=T.length;E<C;++E){let U=T[E],G=U.start,et=U.count;for(let it=G,Y=G+et;it<Y;it+=3)x(t.getX(it+0),t.getX(it+1),t.getX(it+2))}let O=new at,R=new at,L=new at,N=new at;function D(E){L.fromBufferAttribute(s,E),N.copy(L);let C=a[E];O.copy(C),O.sub(L.multiplyScalar(L.dot(C))).normalize(),R.crossVectors(N,C);let G=R.dot(h[E])<0?-1:1;o.setXYZW(E,O.x,O.y,O.z,G)}for(let E=0,C=T.length;E<C;++E){let U=T[E],G=U.start,et=U.count;for(let it=G,Y=G+et;it<Y;it+=3)D(t.getX(it+0)),D(t.getX(it+1)),D(t.getX(it+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new at,r=new at,o=new at,a=new at,h=new at,c=new at,p=new at,f=new at;if(t)for(let d=0,g=t.count;d<g;d+=3){let v=t.getX(d+0),m=t.getX(d+1),_=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,_),p.subVectors(o,r),f.subVectors(s,r),p.cross(f),a.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),a.add(p),h.add(p),c.add(p),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(m,h.x,h.y,h.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),p.subVectors(o,r),f.subVectors(s,r),p.cross(f),i.setXYZ(d+0,p.x,p.y,p.z),i.setXYZ(d+1,p.x,p.y,p.z),i.setXYZ(d+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Hn.fromBufferAttribute(t,e),Hn.normalize(),t.setXYZ(e,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function t(a,h){let c=a.array,p=a.itemSize,f=a.normalized,d=new c.constructor(h.length*p),g=0,v=0;for(let m=0,_=h.length;m<_;m++){a.isInterleavedBufferAttribute?g=h[m]*a.data.stride+a.offset:g=h[m]*p;for(let x=0;x<p;x++)d[v++]=c[g++]}return new Tn(d,p,f)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let h=s[a],c=t(h,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let h=[],c=r[a];for(let p=0,f=c.length;p<f;p++){let d=c[p],g=t(d,i);h.push(g)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let c=i[h];t.data.attributes[h]=c.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],p=[];for(let f=0,d=c.length;f<d;f++){let g=c[f];p.push(g.toJSON(t.data))}p.length>0&&(s[h]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let p=s[c];this.setAttribute(c,p.clone(e))}let r=t.morphAttributes;for(let c in r){let p=[],f=r[c];for(let d=0,g=f.length;d<g;d++)p.push(f[d].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,p=o.length;c<p;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pf,this.updateRanges=[],this.version=0,this.uuid=Xs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},oi=new at,fa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=os(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=un(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=un(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=un(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=un(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=un(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=os(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=os(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=os(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=os(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=un(e,this.array),i=un(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=un(e,this.array),i=un(i,this.array),s=un(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=un(e,this.array),i=un(i,this.array),s=un(s,this.array),r=un(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$h=new at,Q_=new at,tv=new Be,Hi=class{constructor(t=new at(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$h.subVectors(i,e).cross(Q_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta($h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||tv.getNormalMatrix(t),s=this.coplanarPoint($h).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ev=0,fs=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=yo,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ff,this.blendDst=df,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=F0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hl,this.stencilZFail=Hl,this.stencilZPass=Hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Hi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pi=class extends fs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},to,Jo=new at,eo=new at,no=new at,io=new Xe,Ko=new Xe,j0=new bn,_l=new at,Qo=new at,vl=new at,Zm=new Xe,Yh=new Xe,Jm=new Xe,Wi=class extends ai{constructor(t=new Pi){if(super(),this.isSprite=!0,this.type="Sprite",to===void 0){to=new Pn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new sc(e,5);to.setIndex([0,1,2,0,2,3]),to.setAttribute("position",new fa(i,3,0,!1)),to.setAttribute("uv",new fa(i,2,3,!1))}this.geometry=to,this.material=t,this.center=new Xe(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),eo.setFromMatrixScale(this.matrixWorld),j0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&eo.multiplyScalar(-no.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;bl(_l.set(-.5,-.5,0),no,o,eo,s,r),bl(Qo.set(.5,-.5,0),no,o,eo,s,r),bl(vl.set(.5,.5,0),no,o,eo,s,r),Zm.set(0,0),Yh.set(1,0),Jm.set(1,1);let a=t.ray.intersectTriangle(_l,Qo,vl,!1,Jo);if(a===null&&(bl(Qo.set(-.5,.5,0),no,o,eo,s,r),Yh.set(0,1),a=t.ray.intersectTriangle(_l,vl,Qo,!1,Jo),a===null))return;let h=t.ray.origin.distanceTo(Jo);h<t.near||h>t.far||e.push({distance:h,point:Jo.clone(),uv:as.getInterpolation(Jo,_l,Qo,vl,Zm,Yh,Jm,new Xe),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function bl(n,t,e,i,s,r){io.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ko.x=r*io.x-s*io.y,Ko.y=s*io.x+r*io.y):Ko.copy(io),n.copy(t),n.x+=Ko.x,n.y+=Ko.y,n.applyMatrix4(j0)}var Rs=new at,jh=new at,Ml=new at,Sl=new at,fo=class{constructor(t=new at,e=new at(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rs.copy(this.origin).addScaledVector(this.direction,e),Rs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){jh.copy(t).add(e).multiplyScalar(.5),Ml.copy(e).sub(t).normalize(),Sl.copy(this.origin).sub(jh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ml),a=Sl.dot(this.direction),h=-Sl.dot(Ml),c=Sl.lengthSq(),p=Math.abs(1-o*o),f,d,g,v;if(p>0)if(f=o*h-a,d=o*a-h,v=r*p,f>=0)if(d>=-v)if(d<=v){let m=1/p;f*=m,d*=m,g=f*(f+o*d+2*a)+d*(o*f+d+2*h)+c}else d=r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*h)+c;else d=-r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*h)+c;else d<=-v?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-h),r),g=-f*f+d*(d+2*h)+c):d<=v?(f=0,d=Math.min(Math.max(-r,-h),r),g=d*(d+2*h)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-h),r),g=-f*f+d*(d+2*h)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*h)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(jh).addScaledVector(Ml,d),g}intersectSphere(t,e){if(t.radius<0)return null;Rs.subVectors(t.center,this.origin);let i=Rs.dot(this.direction),s=Rs.dot(Rs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,h=i+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,h,c=1/this.direction.x,p=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),p>=0?(r=(t.min.y-d.y)*p,o=(t.max.y-d.y)*p):(r=(t.max.y-d.y)*p,o=(t.min.y-d.y)*p),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,h=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,h=(t.min.z-d.z)*f),i>h||a>s)||((a>i||i!==i)&&(i=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Rs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,h=a.x,c=a.y,p=a.z,f=t.x-o.x,d=t.y-o.y,g=t.z-o.z,v=e.x-o.x,m=e.y-o.y,_=e.z-o.z,x=i.x-o.x,T=i.y-o.y,O=i.z-o.z,R=Math.abs(h),L=Math.abs(c),N=Math.abs(p),D,E,C,U,G,et,it,Y,lt,_t,j,ht;if(R>=L&&R>=N?(C=h,et=f,lt=v,ht=x,h>=0?(D=c,E=p,U=d,G=g,it=m,Y=_,_t=T,j=O):(D=p,E=c,U=g,G=d,it=_,Y=m,_t=O,j=T)):L>=N?(C=c,et=d,lt=m,ht=T,c>=0?(D=p,E=h,U=g,G=f,it=_,Y=v,_t=O,j=x):(D=h,E=p,U=f,G=g,it=v,Y=_,_t=x,j=O)):(C=p,et=g,lt=_,ht=O,p>=0?(D=h,E=c,U=f,G=d,it=v,Y=m,_t=x,j=T):(D=c,E=h,U=d,G=f,it=m,Y=v,_t=T,j=x)),C===0)return null;let tt=D/C,ot=E/C,gt=1/C,Dt=U-tt*et,zt=G-ot*et,ge=it-tt*lt,Wt=Y-ot*lt,he=_t-tt*ht,rt=j-ot*ht,nt=he*Wt-rt*ge,pt=Dt*rt-zt*he,wt=ge*zt-Wt*Dt;if(s){if(nt<0||pt<0||wt<0)return null}else if((nt<0||pt<0||wt<0)&&(nt>0||pt>0||wt>0))return null;let ft=nt+pt+wt;if(ft===0)return null;let te=gt*(nt*et+pt*lt+wt*ht);return(ft>0?te<0:te>0)?null:this.at(te/ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qs,this.combine=pf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Km=new bn,br=new fo,wl=new Ys,Qm=new at,Al=new at,El=new at,Tl=new at,Zh=new at,Rl=new at,t0=new at,Cl=new at,qe=class extends ai{constructor(t=new Pn,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Rl.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let p=a[h],f=r[h];p!==0&&(Zh.fromBufferAttribute(f,t),o?Rl.addScaledVector(Zh,p):Rl.addScaledVector(Zh.sub(e),p))}e.add(Rl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(r),br.copy(t.ray).recast(t.near),!(wl.containsPoint(br.origin)===!1&&(br.intersectSphere(wl,Qm)===null||br.origin.distanceToSquared(Qm)>(t.far-t.near)**2))&&(Km.copy(r).invert(),br.copy(t.ray).applyMatrix4(Km),!(i.boundingBox!==null&&br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,br)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,m=d.length;v<m;v++){let _=d[v],x=o[_.materialIndex],T=Math.max(_.start,g.start),O=Math.min(a.count,Math.min(_.start+_.count,g.start+g.count));for(let R=T,L=O;R<L;R+=3){let N=a.getX(R),D=a.getX(R+1),E=a.getX(R+2);s=Il(this,x,t,i,c,p,f,N,D,E),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let v=Math.max(0,g.start),m=Math.min(a.count,g.start+g.count);for(let _=v,x=m;_<x;_+=3){let T=a.getX(_),O=a.getX(_+1),R=a.getX(_+2);s=Il(this,o,t,i,c,p,f,T,O,R),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let v=0,m=d.length;v<m;v++){let _=d[v],x=o[_.materialIndex],T=Math.max(_.start,g.start),O=Math.min(h.count,Math.min(_.start+_.count,g.start+g.count));for(let R=T,L=O;R<L;R+=3){let N=R,D=R+1,E=R+2;s=Il(this,x,t,i,c,p,f,N,D,E),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let v=Math.max(0,g.start),m=Math.min(h.count,g.start+g.count);for(let _=v,x=m;_<x;_+=3){let T=_,O=_+1,R=_+2;s=Il(this,o,t,i,c,p,f,T,O,R),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function nv(n,t,e,i,s,r,o,a){let h;if(t.side===li?h=i.intersectTriangle(o,r,s,!0,a):h=i.intersectTriangle(s,r,o,t.side===er,a),h===null)return null;Cl.copy(a),Cl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Cl);return c<e.near||c>e.far?null:{distance:c,point:Cl.clone(),object:n}}function Il(n,t,e,i,s,r,o,a,h,c){n.getVertexPosition(a,Al),n.getVertexPosition(h,El),n.getVertexPosition(c,Tl);let p=nv(n,t,e,i,Al,El,Tl,t0);if(p){let f=new at;as.getBarycoord(t0,Al,El,Tl,f),s&&(p.uv=as.getInterpolatedAttribute(s,a,h,c,f,new Xe)),r&&(p.uv1=as.getInterpolatedAttribute(r,a,h,c,f,new Xe)),o&&(p.normal=as.getInterpolatedAttribute(o,a,h,c,f,new at),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let d={a,b:h,c,normal:new at,materialIndex:0};as.getNormal(Al,El,Tl,d.normal),p.face=d,p.barycoord=f}return p}var rc=class extends $n{constructor(t=null,e=1,i=1,s,r,o,a,h,c=Gn,p=Gn,f,d){super(null,o,a,h,c,p,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=new Ys,iv=new Xe(.5,.5),Pl=new at,da=class{constructor(t=new Hi,e=new Hi,i=new Hi,s=new Hi,r=new Hi,o=new Hi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],h=r[2],c=r[3],p=r[4],f=r[5],d=r[6],g=r[7],v=r[8],m=r[9],_=r[10],x=r[11],T=r[12],O=r[13],R=r[14],L=r[15];if(s[0].setComponents(c-o,g-p,x-v,L-T).normalize(),s[1].setComponents(c+o,g+p,x+v,L+T).normalize(),s[2].setComponents(c+a,g+f,x+m,L+O).normalize(),s[3].setComponents(c-a,g-f,x-m,L-O).normalize(),i)s[4].setComponents(h,d,_,R).normalize(),s[5].setComponents(c-h,g-d,x-_,L-R).normalize();else if(s[4].setComponents(c-h,g-d,x-_,L-R).normalize(),e===Gi)s[5].setComponents(c+h,g+d,x+_,L+R).normalize();else if(e===sa)s[5].setComponents(h,d,_,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(t){Mr.center.set(0,0,0);let e=iv.distanceTo(t.center);return Mr.radius=.7071067811865476+e,Mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Pl.x=s.normal.x>0?t.max.x:t.min.x,Pl.y=s.normal.y>0?t.max.y:t.min.y,Pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var js=class extends fs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},oc=new at,ac=new at,e0=new bn,ta=new fo,Ll=new Ys,Jh=new at,n0=new at,lc=class extends ai{constructor(t=new Pn,e=new js){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)oc.fromBufferAttribute(e,s-1),ac.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=oc.distanceTo(ac);t.setAttribute("lineDistance",new In(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(s),Ll.radius+=r,t.ray.intersectsSphere(Ll)===!1)return;e0.copy(s).invert(),ta.copy(t.ray).applyMatrix4(e0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=this.isLineSegments?2:1,p=i.index,d=i.attributes.position;if(p!==null){let g=Math.max(0,o.start),v=Math.min(p.count,o.start+o.count);for(let m=g,_=v-1;m<_;m+=c){let x=p.getX(m),T=p.getX(m+1),O=Dl(this,t,ta,h,x,T,m);O&&e.push(O)}if(this.isLineLoop){let m=p.getX(v-1),_=p.getX(g),x=Dl(this,t,ta,h,m,_,v-1);x&&e.push(x)}}else{let g=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let m=g,_=v-1;m<_;m+=c){let x=Dl(this,t,ta,h,m,m+1,m);x&&e.push(x)}if(this.isLineLoop){let m=Dl(this,t,ta,h,v-1,g,v-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(oc.fromBufferAttribute(a,s),ac.fromBufferAttribute(a,r),e.distanceSqToSegment(oc,ac,Jh,n0)>i)return;Jh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Jh);if(!(c<t.near||c>t.far))return{distance:c,point:n0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var i0=new at,s0=new at,Zs=class extends lc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)i0.fromBufferAttribute(e,s),s0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+i0.distanceTo(s0);t.setAttribute("lineDistance",new In(i,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var po=class extends fs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},r0=new bn,rf=new fo,Nl=new Ys,Ul=new at,pa=class extends ai{constructor(t=new Pn,e=new po){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,t.ray.intersectsSphere(Nl)===!1)return;r0.copy(s).invert(),rf.copy(t.ray).applyMatrix4(r0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let v=d,m=g;v<m;v++){let _=c.getX(v);Ul.fromBufferAttribute(f,_),o0(Ul,_,h,s,t,e,this)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g;v<m;v++)Ul.fromBufferAttribute(f,v),o0(Ul,v,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function o0(n,t,e,i,s,r,o){let a=rf.distanceSqToPoint(n);if(a<e){let h=new at;rf.closestPointToPoint(n,h),h.applyMatrix4(i);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ma=class extends $n{constructor(t=[],e=nr,i,s,r,o,a,h,c,p){super(t,e,i,s,r,o,a,h,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qn=class extends $n{constructor(t,e,i,s,r,o,a,h,c){super(t,e,i,s,r,o,a,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Js=class extends $n{constructor(t,e,i=qi,s,r,o,a=Gn,h=Gn,c,p=cs,f=1){if(p!==cs&&p!==sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,h,p,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new uo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},cc=class extends Js{constructor(t,e=qi,i=nr,s,r,o=Gn,a=Gn,h,c=cs){let p={width:t,height:t,depth:1},f=[p,p,p,p,p,p];super(t,t,e,i,s,r,o,a,h,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ga=class extends $n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},nn=class n extends Pn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],p=[],f=[],d=0,g=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,s,o,2),v("x","z","y",1,-1,t,i,-e,s,o,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new In(c,3)),this.setAttribute("normal",new In(p,3)),this.setAttribute("uv",new In(f,2));function v(m,_,x,T,O,R,L,N,D,E,C){let U=R/D,G=L/E,et=R/2,it=L/2,Y=N/2,lt=D+1,_t=E+1,j=0,ht=0,tt=new at;for(let ot=0;ot<_t;ot++){let gt=ot*G-it;for(let Dt=0;Dt<lt;Dt++){let zt=Dt*U-et;tt[m]=zt*T,tt[_]=gt*O,tt[x]=Y,c.push(tt.x,tt.y,tt.z),tt[m]=0,tt[_]=0,tt[x]=N>0?1:-1,p.push(tt.x,tt.y,tt.z),f.push(Dt/D),f.push(1-ot/E),j+=1}}for(let ot=0;ot<E;ot++)for(let gt=0;gt<D;gt++){let Dt=d+gt+lt*ot,zt=d+gt+lt*(ot+1),ge=d+(gt+1)+lt*(ot+1),Wt=d+(gt+1)+lt*ot;h.push(Dt,zt,Wt),h.push(zt,ge,Wt),ht+=6}a.addGroup(g,ht,C),g+=ht,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ya=class n extends Pn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};let c=this;s=Math.floor(s),r=Math.floor(r);let p=[],f=[],d=[],g=[],v=0,m=[],_=i/2,x=0;T(),o===!1&&(t>0&&O(!0),e>0&&O(!1)),this.setIndex(p),this.setAttribute("position",new In(f,3)),this.setAttribute("normal",new In(d,3)),this.setAttribute("uv",new In(g,2));function T(){let R=new at,L=new at,N=0,D=(e-t)/i;for(let E=0;E<=r;E++){let C=[],U=E/r,G=U*(e-t)+t;for(let et=0;et<=s;et++){let it=et/s,Y=it*h+a,lt=Math.sin(Y),_t=Math.cos(Y);L.x=G*lt,L.y=-U*i+_,L.z=G*_t,f.push(L.x,L.y,L.z),R.set(lt,D,_t).normalize(),d.push(R.x,R.y,R.z),g.push(it,1-U),C.push(v++)}m.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let U=m[C][E],G=m[C+1][E],et=m[C+1][E+1],it=m[C][E+1];(t>0||C!==0)&&(p.push(U,G,it),N+=3),(e>0||C!==r-1)&&(p.push(G,et,it),N+=3)}c.addGroup(x,N,0),x+=N}function O(R){let L=v,N=new Xe,D=new at,E=0,C=R===!0?t:e,U=R===!0?1:-1;for(let et=1;et<=s;et++)f.push(0,_*U,0),d.push(0,U,0),g.push(.5,.5),v++;let G=v;for(let et=0;et<=s;et++){let Y=et/s*h+a,lt=Math.cos(Y),_t=Math.sin(Y);D.x=C*_t,D.y=_*U,D.z=C*lt,f.push(D.x,D.y,D.z),d.push(0,U,0),N.x=lt*.5+.5,N.y=_t*.5*U+.5,g.push(N.x,N.y),v++}for(let et=0;et<s;et++){let it=L+et,Y=G+et;R===!0?p.push(Y,Y+1,it):p.push(Y+1,Y,it),E+=3}c.addGroup(x,E,R===!0?1:2),x+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var kl=new at,Fl=new at,Kh=new at,Ol=new as,mo=class extends Pn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Gl*e),o=t.getIndex(),a=t.getAttribute("position"),h=o?o.count:a.count,c=[0,0,0],p=["a","b","c"],f=new Array(3),d={},g=[];for(let v=0;v<h;v+=3){o?(c[0]=o.getX(v),c[1]=o.getX(v+1),c[2]=o.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);let{a:m,b:_,c:x}=Ol;if(m.fromBufferAttribute(a,c[0]),_.fromBufferAttribute(a,c[1]),x.fromBufferAttribute(a,c[2]),Ol.getNormal(Kh),f[0]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[1]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,f[2]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let T=0;T<3;T++){let O=(T+1)%3,R=f[T],L=f[O],N=Ol[p[T]],D=Ol[p[O]],E=`${R}_${L}`,C=`${L}_${R}`;C in d&&d[C]?(Kh.dot(d[C].normal)<=r&&(g.push(N.x,N.y,N.z),g.push(D.x,D.y,D.z)),d[C]=null):E in d||(d[E]={index0:c[T],index1:c[O],normal:Kh.clone()})}}for(let v in d)if(d[v]){let{index0:m,index1:_}=d[v];kl.fromBufferAttribute(a,m),Fl.fromBufferAttribute(a,_),g.push(kl.x,kl.y,kl.z),g.push(Fl.x,Fl.y,Fl.z)}this.setAttribute("position",new In(g,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var xa=class n extends Pn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),h=Math.floor(s),c=a+1,p=h+1,f=t/a,d=e/h,g=[],v=[],m=[],_=[];for(let x=0;x<p;x++){let T=x*d-o;for(let O=0;O<c;O++){let R=O*f-r;v.push(R,-T,0),m.push(0,0,1),_.push(O/a),_.push(1-x/h)}}for(let x=0;x<h;x++)for(let T=0;T<a;T++){let O=T+c*x,R=T+c*(x+1),L=T+1+c*(x+1),N=T+1+c*x;g.push(O,R,N),g.push(R,L,N)}this.setIndex(g),this.setAttribute("position",new In(v,3)),this.setAttribute("normal",new In(m,3)),this.setAttribute("uv",new In(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var _a=class n extends Pn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(o+a,Math.PI),c=0,p=[],f=new at,d=new at,g=[],v=[],m=[],_=[];for(let x=0;x<=i;x++){let T=[],O=x/i,R=o+O*a,L=t*Math.cos(R),N=Math.sqrt(t*t-L*L),D=0;x===0&&o===0?D=.5/e:x===i&&h===Math.PI&&(D=-.5/e);for(let E=0;E<=e;E++){let C=E/e,U=s+C*r;f.x=-N*Math.cos(U),f.y=L,f.z=N*Math.sin(U),v.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),_.push(C+D,1-O),T.push(c++)}p.push(T)}for(let x=0;x<i;x++)for(let T=0;T<e;T++){let O=p[x][T+1],R=p[x][T],L=p[x+1][T],N=p[x+1][T+1];(x!==0||o>0)&&g.push(O,R,N),(x!==i-1||h<Math.PI)&&g.push(R,L,N)}this.setIndex(g),this.setAttribute("position",new In(v,3)),this.setAttribute("normal",new In(m,3)),this.setAttribute("uv",new In(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(a0(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(a0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ei(n){let t={};for(let e=0;e<n.length;e++){let i=Er(n[e]);for(let s in i)t[s]=i[s]}return t}function a0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function sv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Df(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ze.workingColorSpace}var Z0={clone:Er,merge:ei},rv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ov=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rv,this.fragmentShader=ov,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=sv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new at().fromArray(s.value);break;case"v4":this.uniforms[i].value=new An().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m4":this.uniforms[i].value=new bn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},uc=class extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var hc=class extends fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fc=class extends fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function so(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Qh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ks=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dc=class extends Ks{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ef,endingEnd:ef}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nf:r=t,a=2*e-i;break;case sf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(h===void 0)switch(this.getSettings_().endingEnd){case nf:o=t,h=2*i-e;break;case sf:o=1,h=i+s[1]-s[0];break;default:o=t-1,h=e}let c=(i-e)*.5,p=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(h-i),this._offsetPrev=r*p,this._offsetNext=o*p}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,p=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,v=(i-e)/(s-e),m=v*v,_=m*v,x=-d*_+2*d*m-d*v,T=(1+d)*_+(-1.5-2*d)*m+(-.5+d)*v+1,O=(-1-g)*_+(1.5+g)*m+.5*v,R=g*_-g*m;for(let L=0;L!==a;++L)r[L]=x*o[p+L]+T*o[c+L]+O*o[h+L]+R*o[f+L];return r}},pc=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,p=(i-e)/(s-e),f=1-p;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[h+d]*p;return r}},mc=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gc=class extends Ks{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,p=this.inTangents,f=this.outTangents;if(!p||!f){let v=(i-e)/(s-e),m=1-v;for(let _=0;_!==a;++_)r[_]=o[c+_]*m+o[h+_]*v;return r}let d=a*2,g=t-1;for(let v=0;v!==a;++v){let m=o[c+v],_=o[h+v],x=g*d+v*2,T=f[x],O=f[x+1],R=t*d+v*2,L=p[R],N=p[R+1],D=lv(i,e,T,L,s);r[v]=J0(D,m,O,N,_)}return r}};function J0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function av(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function lv(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=J0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let h=av(r,t,e,i,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-a/h))}return r}var Mi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=so(e,this.TimeBufferType),this.values=so(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:so(t.times,Array),values:so(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Qh(t.settings)&&(i.settings={inTangents:so(t.settings.inTangents,Array),outTangents:so(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case Ql:e=this.InterpolantFactoryMethodLinear;break;case Vl:e=this.InterpolantFactoryMethodSmooth;break;case tf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ie("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return Ql;case this.InterpolantFactoryMethodSmooth:return Vl;case this.InterpolantFactoryMethodBezier:return tf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Qh(this.settings)&&(l0(this.settings.inTangents,t),l0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let h=i[a];if(typeof h=="number"&&isNaN(h)){Ue("KeyframeTrack: Time is not a valid number.",this,a,h),t=!1;break}if(o!==null&&o>h){Ue("KeyframeTrack: Out of order keys.",this,a,h,o),t=!1;break}o=h}if(s!==void 0&&O_(s))for(let a=0,h=s.length;a!==h;++a){let c=s[a];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vl,r=t.length-1,o=1;for(let a=1;a<r;++a){let h=!1,c=t[a],p=t[a+1];if(c!==p&&(a!==1||c!==t[0]))if(s)h=!0;else{let f=a*i,d=f-i,g=f+i;for(let v=0;v!==i;++v){let m=e[f+v];if(m!==e[d+v]||m!==e[g+v]){h=!0;break}}}if(h){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let g=0;g!==i;++g)e[d+g]=e[f+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,h=o*i,c=0;c!==i;++c)e[h+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function l0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=Ql;var Qs=class extends Mi{constructor(t,e,i){super(t,e,i)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=ea;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};yc.prototype.ValueTypeName="color";var xc=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};xc.prototype.ValueTypeName="number";var _c=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(i-e)/(s-e),c=t*a;for(let p=c+a;c!==p;c+=4)hs.slerpFlat(r,0,o,c-a,o,c,h);return r}},va=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends Mi{constructor(t,e,i){super(t,e,i)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=ea;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};vc.prototype.ValueTypeName="vector";var bc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(p){a++,r===!1&&s.onStart!==void 0&&s.onStart(p,o,a),r=!0},this.itemEnd=function(p){o++,s.onProgress!==void 0&&s.onProgress(p,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,f){return c.push(p,f),this},this.removeHandler=function(p){let f=c.indexOf(p);return f!==-1&&c.splice(f,2),this},this.getHandler=function(p){for(let f=0,d=c.length;f<d;f+=2){let g=c[f],v=c[f+1];if(g.global&&(g.lastIndex=0),g.test(p))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},K0=new bc,Mc=class{constructor(t){this.manager=t!==void 0?t:K0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var zl=new at,Bl=new hs,rs=new at,ba=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bn,this.projectionMatrix=new bn,this.projectionMatrixInverse=new bn,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zl,Bl,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,Bl,rs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(zl,Bl,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,Bl,rs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ws=new at,c0=new Xe,u0=new Xe,Kn=class extends ba{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tc*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ws.x,Ws.y).multiplyScalar(-t/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ws.x,Ws.y).multiplyScalar(-t/Ws.z)}getViewSize(t,e){return this.getViewBounds(t,c0,u0),e.subVectors(u0,c0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*i/c,s*=o.width/h,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ma=class extends ba{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=p*this.view.offsetY,h=a-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ro=-90,oo=1,Sc=class extends ai{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kn(ro,oo,t,e);s.layers=this.layers,this.add(s);let r=new Kn(ro,oo,t,e);r.layers=this.layers,this.add(r);let o=new Kn(ro,oo,t,e);o.layers=this.layers,this.add(o);let a=new Kn(ro,oo,t,e);a.layers=this.layers,this.add(a);let h=new Kn(ro,oo,t,e);h.layers=this.layers,this.add(h);let c=new Kn(ro,oo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,h]=e;for(let c of e)this.remove(c);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,c,p]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(f,d,g),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},wc=class extends Kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Nf="\\[\\]\\.:\\/",cv=new RegExp("["+Nf+"]","g"),Uf="[^"+Nf+"]",uv="[^"+Nf.replace("\\.","")+"]",hv=/((?:WC+[\/:])*)/.source.replace("WC",Uf),fv=/(WCOD+)?/.source.replace("WCOD",uv),dv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uf),pv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uf),mv=new RegExp("^"+hv+fv+dv+pv+"$"),gv=["material","materials","bones","map"],of=class{constructor(t,e,i){let s=i||mn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},mn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cv,"")}static parseTrackName(t){let e=mv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);gv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let h=i(a.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===c){c=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mn.Composite=of;mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray];mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fA=new Float32Array(1);var Vf=class Vf{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Vf.prototype.isMatrix2=!0;var af=Vf;function kf(n,t,e,i){let s=yv(i);switch(e){case Tf:return n*t;case Cf:return n*t/s.components*s.byteLength;case Lc:return n*t/s.components*s.byteLength;case rr:return n*t*2/s.components*s.byteLength;case Dc:return n*t*2/s.components*s.byteLength;case Rf:return n*t*3/s.components*s.byteLength;case Di:return n*t*4/s.components*s.byteLength;case Nc:return n*t*4/s.components*s.byteLength;case Ea:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kc:case Oc:return Math.max(n,16)*Math.max(t,8)/4;case Uc:case Fc:return Math.max(n,8)*Math.max(t,8)/2;case zc:case Bc:case Hc:case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vc:case Ia:case Wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case tu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case eu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case nu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case iu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case su:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ru:case ou:case au:return Math.ceil(n/4)*Math.ceil(t/4)*16;case lu:case cu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pa:case uu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yv(n){switch(n){case Si:case Sf:return{byteLength:1,components:1};case xo:case wf:case Yi:return{byteLength:2,components:1};case Ic:case Pc:return{byteLength:2,components:4};case qi:case Cc:case $i:return{byteLength:4,components:1};case Af:case Ef:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function vg(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _v(n){let t=new WeakMap;function e(a,h){let c=a.array,p=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(h,d),n.bufferData(h,c,p),a.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,h,c){let p=h.array,f=h.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,p);else{f.sort((g,v)=>g.start-v.start);let d=0;for(let g=1;g<f.length;g++){let v=f[d],m=f[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let g=0,v=f.length;g<v;g++){let m=f[g];n.bufferSubData(c,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=t.get(a);h&&(n.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,h),c.version=a.version}}return{get:s,remove:r,update:o}}var vv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bv=`#ifdef USE_ALPHAHASH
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
#endif`,Mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Av=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ev=`#ifdef USE_AOMAP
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
#endif`,Tv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rv=`#ifdef USE_BATCHING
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
#endif`,Cv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dv=`#ifdef USE_IRIDESCENCE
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
#endif`,Nv=`#ifdef USE_BUMPMAP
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
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gv=`#define PI 3.141592653589793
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
} // validated`,Wv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xv=`vec3 transformedNormal = objectNormal;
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
#endif`,qv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$v=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,tb=`#ifdef USE_ENVMAP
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
#endif`,eb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nb=`#ifdef USE_ENVMAP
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
#endif`,ib=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ob=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ab=`#ifdef USE_GRADIENTMAP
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
}`,lb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fb=`#ifdef USE_ENVMAP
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
#endif`,db=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yb=`PhysicalMaterial material;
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
#endif`,xb=`uniform sampler2D dfgLUT;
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
}`,_b=`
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
#endif`,vb=`#if defined( RE_IndirectDiffuse )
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
#endif`,bb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mb=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Sb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ab=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ib=`#if defined( USE_POINTS_UV )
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
#endif`,Pb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Db=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ub=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kb=`#ifdef USE_MORPHTARGETS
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
#endif`,Fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ob=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gb=`#ifdef USE_NORMALMAP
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
#endif`,Wb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$b=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r1=`float getShadowMask() {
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
}`,o1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,l1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,u1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#ifdef USE_TRANSMISSION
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b1=`uniform sampler2D t2D;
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`#include <common>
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
}`,T1=`#if DEPTH_PACKING == 3200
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
}`,R1=`#define DISTANCE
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
}`,C1=`#define DISTANCE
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`uniform float scale;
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
}`,D1=`uniform vec3 diffuse;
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
}`,N1=`#include <common>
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
}`,U1=`uniform vec3 diffuse;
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
}`,k1=`#define LAMBERT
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
}`,F1=`#define LAMBERT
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
}`,O1=`#define MATCAP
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
}`,z1=`#define MATCAP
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
}`,B1=`#define NORMAL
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
}`,V1=`#define NORMAL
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
}`,H1=`#define PHONG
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
}`,G1=`#define PHONG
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
}`,W1=`#define STANDARD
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
}`,X1=`#define STANDARD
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
}`,q1=`#define TOON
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
}`,$1=`#define TOON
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
}`,Y1=`uniform float size;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,J1=`uniform vec3 color;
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
}`,K1=`uniform float rotation;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:vv,alphahash_pars_fragment:bv,alphamap_fragment:Mv,alphamap_pars_fragment:Sv,alphatest_fragment:wv,alphatest_pars_fragment:Av,aomap_fragment:Ev,aomap_pars_fragment:Tv,batching_pars_vertex:Rv,batching_vertex:Cv,begin_vertex:Iv,beginnormal_vertex:Pv,bsdfs:Lv,iridescence_fragment:Dv,bumpmap_pars_fragment:Nv,clipping_planes_fragment:Uv,clipping_planes_pars_fragment:kv,clipping_planes_pars_vertex:Fv,clipping_planes_vertex:Ov,color_fragment:zv,color_pars_fragment:Bv,color_pars_vertex:Vv,color_vertex:Hv,common:Gv,cube_uv_reflection_fragment:Wv,defaultnormal_vertex:Xv,displacementmap_pars_vertex:qv,displacementmap_vertex:$v,emissivemap_fragment:Yv,emissivemap_pars_fragment:jv,colorspace_fragment:Zv,colorspace_pars_fragment:Jv,envmap_fragment:Kv,envmap_common_pars_fragment:Qv,envmap_pars_fragment:tb,envmap_pars_vertex:eb,envmap_physical_pars_fragment:fb,envmap_vertex:nb,fog_vertex:ib,fog_pars_vertex:sb,fog_fragment:rb,fog_pars_fragment:ob,gradientmap_pars_fragment:ab,lightmap_pars_fragment:lb,lights_lambert_fragment:cb,lights_lambert_pars_fragment:ub,lights_pars_begin:hb,lights_toon_fragment:db,lights_toon_pars_fragment:pb,lights_phong_fragment:mb,lights_phong_pars_fragment:gb,lights_physical_fragment:yb,lights_physical_pars_fragment:xb,lights_fragment_begin:_b,lights_fragment_maps:vb,lights_fragment_end:bb,lightprobes_pars_fragment:Mb,logdepthbuf_fragment:Sb,logdepthbuf_pars_fragment:wb,logdepthbuf_pars_vertex:Ab,logdepthbuf_vertex:Eb,map_fragment:Tb,map_pars_fragment:Rb,map_particle_fragment:Cb,map_particle_pars_fragment:Ib,metalnessmap_fragment:Pb,metalnessmap_pars_fragment:Lb,morphinstance_vertex:Db,morphcolor_vertex:Nb,morphnormal_vertex:Ub,morphtarget_pars_vertex:kb,morphtarget_vertex:Fb,normal_fragment_begin:Ob,normal_fragment_maps:zb,normal_pars_fragment:Bb,normal_pars_vertex:Vb,normal_vertex:Hb,normalmap_pars_fragment:Gb,clearcoat_normal_fragment_begin:Wb,clearcoat_normal_fragment_maps:Xb,clearcoat_pars_fragment:qb,iridescence_pars_fragment:$b,opaque_fragment:Yb,packing:jb,premultiplied_alpha_fragment:Zb,project_vertex:Jb,dithering_fragment:Kb,dithering_pars_fragment:Qb,roughnessmap_fragment:t1,roughnessmap_pars_fragment:e1,shadowmap_pars_fragment:n1,shadowmap_pars_vertex:i1,shadowmap_vertex:s1,shadowmask_pars_fragment:r1,skinbase_vertex:o1,skinning_pars_vertex:a1,skinning_vertex:l1,skinnormal_vertex:c1,specularmap_fragment:u1,specularmap_pars_fragment:h1,tonemapping_fragment:f1,tonemapping_pars_fragment:d1,transmission_fragment:p1,transmission_pars_fragment:m1,uv_pars_fragment:g1,uv_pars_vertex:y1,uv_vertex:x1,worldpos_vertex:_1,background_vert:v1,background_frag:b1,backgroundCube_vert:M1,backgroundCube_frag:S1,cube_vert:w1,cube_frag:A1,depth_vert:E1,depth_frag:T1,distance_vert:R1,distance_frag:C1,equirect_vert:I1,equirect_frag:P1,linedashed_vert:L1,linedashed_frag:D1,meshbasic_vert:N1,meshbasic_frag:U1,meshlambert_vert:k1,meshlambert_frag:F1,meshmatcap_vert:O1,meshmatcap_frag:z1,meshnormal_vert:B1,meshnormal_frag:V1,meshphong_vert:H1,meshphong_frag:G1,meshphysical_vert:W1,meshphysical_frag:X1,meshtoon_vert:q1,meshtoon_frag:$1,points_vert:Y1,points_frag:j1,shadow_vert:Z1,shadow_frag:J1,sprite_vert:K1,sprite_frag:Q1},le={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new at},probesMax:{value:new at},probesResolution:{value:new at}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},ms={basic:{uniforms:ei([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:ei([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:ei([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:ei([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:ei([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Pe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:ei([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:ei([le.points,le.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:ei([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:ei([le.common,le.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:ei([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:ei([le.sprite,le.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:ei([le.common,le.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:ei([le.lights,le.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};ms.physical={uniforms:ei([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var du={r:0,b:0,g:0},tM=new bn,bg=new Be;bg.set(-1,0,0,0,1,0,0,0,1);function eM(n,t,e,i,s,r){let o=new Pe(0),a=s===!0?0:1,h,c,p=null,f=0,d=null;function g(T){let O=T.isScene===!0?T.background:null;if(O&&O.isTexture){let R=T.backgroundBlurriness>0;O=t.get(O,R)}return O}function v(T){let O=!1,R=g(T);R===null?_(o,a):R&&R.isColor&&(_(R,1),O=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?e.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||O)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,O){let R=g(O);R&&(R.isCubeTexture||R.mapping===wa)?(c===void 0&&(c=new qe(new nn(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Er(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,N,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=R,c.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tM.makeRotationFromEuler(O.backgroundRotation)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bg),c.material.toneMapped=Ze.getTransfer(R.colorSpace)!==sn,(p!==R||f!==R.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,p=R,f=R.version,d=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):R&&R.isTexture&&(h===void 0&&(h=new qe(new xa(2,2),new ti({name:"BackgroundMaterial",uniforms:Er(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=R,h.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,h.material.toneMapped=Ze.getTransfer(R.colorSpace)!==sn,R.matrixAutoUpdate===!0&&R.updateMatrix(),h.material.uniforms.uvTransform.value.copy(R.matrix),(p!==R||f!==R.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,p=R,f=R.version,d=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null))}function _(T,O){T.getRGB(du,Df(n)),e.buffers.color.setClear(du.r,du.g,du.b,O,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,O=1){o.set(T),a=O,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,_(o,a)},render:v,addToRenderList:m,dispose:x}}function nM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(G,et,it,Y,lt){let _t=!1,j=f(G,Y,it,et);r!==j&&(r=j,c(r.object)),_t=g(G,Y,it,lt),_t&&v(G,Y,it,lt),lt!==null&&t.update(lt,n.ELEMENT_ARRAY_BUFFER),(_t||o)&&(o=!1,R(G,et,it,Y),lt!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(lt).buffer))}function h(){return n.createVertexArray()}function c(G){return n.bindVertexArray(G)}function p(G){return n.deleteVertexArray(G)}function f(G,et,it,Y){let lt=Y.wireframe===!0,_t=i[et.id];_t===void 0&&(_t={},i[et.id]=_t);let j=G.isInstancedMesh===!0?G.id:0,ht=_t[j];ht===void 0&&(ht={},_t[j]=ht);let tt=ht[it.id];tt===void 0&&(tt={},ht[it.id]=tt);let ot=tt[lt];return ot===void 0&&(ot=d(h()),tt[lt]=ot),ot}function d(G){let et=[],it=[],Y=[];for(let lt=0;lt<e;lt++)et[lt]=0,it[lt]=0,Y[lt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:et,enabledAttributes:it,attributeDivisors:Y,object:G,attributes:{},index:null}}function g(G,et,it,Y){let lt=r.attributes,_t=et.attributes,j=0,ht=it.getAttributes();for(let tt in ht)if(ht[tt].location>=0){let gt=lt[tt],Dt=_t[tt];if(Dt===void 0&&(tt==="instanceMatrix"&&G.instanceMatrix&&(Dt=G.instanceMatrix),tt==="instanceColor"&&G.instanceColor&&(Dt=G.instanceColor)),gt===void 0||gt.attribute!==Dt||Dt&&gt.data!==Dt.data)return!0;j++}return r.attributesNum!==j||r.index!==Y}function v(G,et,it,Y){let lt={},_t=et.attributes,j=0,ht=it.getAttributes();for(let tt in ht)if(ht[tt].location>=0){let gt=_t[tt];gt===void 0&&(tt==="instanceMatrix"&&G.instanceMatrix&&(gt=G.instanceMatrix),tt==="instanceColor"&&G.instanceColor&&(gt=G.instanceColor));let Dt={};Dt.attribute=gt,gt&&gt.data&&(Dt.data=gt.data),lt[tt]=Dt,j++}r.attributes=lt,r.attributesNum=j,r.index=Y}function m(){let G=r.newAttributes;for(let et=0,it=G.length;et<it;et++)G[et]=0}function _(G){x(G,0)}function x(G,et){let it=r.newAttributes,Y=r.enabledAttributes,lt=r.attributeDivisors;it[G]=1,Y[G]===0&&(n.enableVertexAttribArray(G),Y[G]=1),lt[G]!==et&&(n.vertexAttribDivisor(G,et),lt[G]=et)}function T(){let G=r.newAttributes,et=r.enabledAttributes;for(let it=0,Y=et.length;it<Y;it++)et[it]!==G[it]&&(n.disableVertexAttribArray(it),et[it]=0)}function O(G,et,it,Y,lt,_t,j){j===!0?n.vertexAttribIPointer(G,et,it,lt,_t):n.vertexAttribPointer(G,et,it,Y,lt,_t)}function R(G,et,it,Y){m();let lt=Y.attributes,_t=it.getAttributes(),j=et.defaultAttributeValues;for(let ht in _t){let tt=_t[ht];if(tt.location>=0){let ot=lt[ht];if(ot===void 0&&(ht==="instanceMatrix"&&G.instanceMatrix&&(ot=G.instanceMatrix),ht==="instanceColor"&&G.instanceColor&&(ot=G.instanceColor)),ot!==void 0){let gt=ot.normalized,Dt=ot.itemSize,zt=t.get(ot);if(zt===void 0)continue;let ge=zt.buffer,Wt=zt.type,he=zt.bytesPerElement,rt=Wt===n.INT||Wt===n.UNSIGNED_INT||ot.gpuType===Cc;if(ot.isInterleavedBufferAttribute){let nt=ot.data,pt=nt.stride,wt=ot.offset;if(nt.isInstancedInterleavedBuffer){for(let ft=0;ft<tt.locationSize;ft++)x(tt.location+ft,nt.meshPerAttribute);G.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ft=0;ft<tt.locationSize;ft++)_(tt.location+ft);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let ft=0;ft<tt.locationSize;ft++)O(tt.location+ft,Dt/tt.locationSize,Wt,gt,pt*he,(wt+Dt/tt.locationSize*ft)*he,rt)}else{if(ot.isInstancedBufferAttribute){for(let nt=0;nt<tt.locationSize;nt++)x(tt.location+nt,ot.meshPerAttribute);G.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let nt=0;nt<tt.locationSize;nt++)_(tt.location+nt);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let nt=0;nt<tt.locationSize;nt++)O(tt.location+nt,Dt/tt.locationSize,Wt,gt,Dt*he,Dt/tt.locationSize*nt*he,rt)}}else if(j!==void 0){let gt=j[ht];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(tt.location,gt);break;case 3:n.vertexAttrib3fv(tt.location,gt);break;case 4:n.vertexAttrib4fv(tt.location,gt);break;default:n.vertexAttrib1fv(tt.location,gt)}}}}T()}function L(){C();for(let G in i){let et=i[G];for(let it in et){let Y=et[it];for(let lt in Y){let _t=Y[lt];for(let j in _t)p(_t[j].object),delete _t[j];delete Y[lt]}}delete i[G]}}function N(G){if(i[G.id]===void 0)return;let et=i[G.id];for(let it in et){let Y=et[it];for(let lt in Y){let _t=Y[lt];for(let j in _t)p(_t[j].object),delete _t[j];delete Y[lt]}}delete i[G.id]}function D(G){for(let et in i){let it=i[et];for(let Y in it){let lt=it[Y];if(lt[G.id]===void 0)continue;let _t=lt[G.id];for(let j in _t)p(_t[j].object),delete _t[j];delete lt[G.id]}}}function E(G){for(let et in i){let it=i[et],Y=G.isInstancedMesh===!0?G.id:0,lt=it[Y];if(lt!==void 0){for(let _t in lt){let j=lt[_t];for(let ht in j)p(j[ht].object),delete j[ht];delete lt[_t]}delete it[Y],Object.keys(it).length===0&&delete i[et]}}}function C(){U(),o=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:U,dispose:L,releaseStatesOfGeometry:N,releaseStatesOfObject:E,releaseStatesOfProgram:D,initAttributes:m,enableAttribute:_,disableUnusedAttributes:T}}function iM(n,t,e){let i;function s(h){i=h}function r(h,c){n.drawArrays(i,h,c),e.update(c,i,1)}function o(h,c,p){p!==0&&(n.drawArraysInstanced(i,h,c,p),e.update(c,i,p))}function a(h,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,p);let d=0;for(let g=0;g<p;g++)d+=c[g];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function sM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Di&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let E=D===Yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Si&&D!==$i&&!E&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function h(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",p=h(c);p!==c&&(Ie("WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),O=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),N=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:v,maxTextureSize:m,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:T,maxVaryings:O,maxFragmentUniforms:R,maxSamples:L,samples:N}}function rM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Hi,a=new Be,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||i!==0||s;return s=d,i=f.length,g},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=p(f,d,0)},this.setState=function(f,d,g){let v=f.clippingPlanes,m=f.clipIntersection,_=f.clipShadows,x=n.get(f);if(!s||v===null||v.length===0||r&&!_)r?p(null):c();else{let T=r?0:i,O=T*4,R=x.clippingState||null;h.value=R,R=p(v,d,O,g);for(let L=0;L!==O;++L)R[L]=e[L];x.clippingState=R,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=T}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(f,d,g,v){let m=f!==null?f.length:0,_=null;if(m!==0){if(_=h.value,v!==!0||_===null){let x=g+m*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(_===null||_.length<x)&&(_=new Float32Array(x));for(let O=0,R=g;O!==m;++O,R+=4)o.copy(f[O]).applyMatrix4(T,a),o.normal.toArray(_,R),_[R+3]=o.constant}h.value=_,h.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,_}}var bo=4,oM=6,aM=20,lM=256,La=new Ma,Q0=new Pe,Hf=null,Gf=0,Wf=0,Xf=!1,cM=new at,Tr=new at,mu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=cM}=r;Hf=this._renderer.getRenderTarget(),Gf=this._renderer.getActiveCubeFace(),Wf=this._renderer.getActiveMipmapLevel(),Xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,s,h,a),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ng(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Hf,Gf,Wf),this._renderer.xr.enabled=Xf,t.scissorTest=!1,vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===nr||t.mapping===Ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hf=this._renderer.getRenderTarget(),Gf=this._renderer.getActiveCubeFace(),Wf=this._renderer.getActiveMipmapLevel(),Xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Yi,format:Di,colorSpace:na,depthBuffer:!1},s=tg(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tg(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=uM(r)),this._blurMaterial=fM(r,t,e),this._ggxMaterial=hM(r,t,e)}return s}_compileMaterial(t){let e=new qe(new Pn,t);this._renderer.compile(e,La)}_sceneToCubeUV(t,e,i,s,r){let h=new Kn(90,1,e,i),c=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,g=f.toneMapping;f.getClearColor(Q0),f.toneMapping=Xi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new qe(new nn,new Fn({name:"PMREM.Background",side:li,depthWrite:!1,depthTest:!1})));let m=this._backgroundBox,_=m.material,x=!1,T=t.background;T?T.isColor&&(_.color.copy(T),t.background=null,x=!0):(_.color.copy(Q0),x=!0);for(let O=0;O<6;O++){let R=O%3;R===0?(h.up.set(0,c[O],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+p[O],r.y,r.z)):R===1?(h.up.set(0,0,c[O]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+p[O],r.z)):(h.up.set(0,c[O],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+p[O]));let L=this._cubeSize;vo(s,R*L,O>2?L:0,L,L),f.setRenderTarget(s),x&&f.render(m,h),f.render(t,h)}f.toneMapping=g,f.autoClear=d,t.background=T}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===nr||t.mapping===Ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ng()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let h=this._cubeSize;vo(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(o,La)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let h=o.uniforms,c=i/(this._lodMeshes.length-1),p=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-p*p),d=c*1.25,g=f*d,{_lodMax:v}=this,m=this._sizeLods[i],_=3*m*(i>v-bo?i-v+bo:0),x=4*(this._cubeSize-m);h.envMap.value=t.texture,h.roughness.value=g,h.mipInt.value=v-e,vo(r,_,x,3*m,2*m),s.setRenderTarget(r),s.render(a,La),h.envMap.value=r.texture,h.roughness.value=0,h.mipInt.value=v-i,vo(t,_,x,3*m,2*m),s.setRenderTarget(t),s.render(a,La)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,h=this._lodMeshes[s];h.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let p=this._sizeLods[s],f=3*p*(s>this._lodMax-bo?s-this._lodMax+bo:0),d=4*(this._cubeSize-p);vo(e,f,d,3*p,2*p),o.setRenderTarget(e),o.render(h,La)}};function uM(n){let t=[],e=[],i=n,s=n-bo+1+oM;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),h=-a,c=1+a,p=[h,h,c,h,c,c,h,h,c,c,h,c],f=6,d=6,g=3,v=new Float32Array(g*d*f),m=new Float32Array(g*d*f);for(let x=0;x<f;x++){let T=x%3*2/3-1,O=x>2?0:-1,R=[T,O,0,T+2/3,O,0,T+2/3,O+1,0,T,O,0,T+2/3,O+1,0,T,O+1,0];v.set(R,g*d*x);for(let L=0;L<d;L++){let N=p[L*2]*2-1,D=p[L*2+1]*2-1;x===0?Tr.set(1,D,N):x===1?Tr.set(-N,1,-D):x===2?Tr.set(-N,D,1):x===3?Tr.set(-1,D,-N):x===4?Tr.set(-N,-1,D):Tr.set(N,D,-1),Tr.toArray(m,(x*d+L)*g)}}let _=new Pn;_.setAttribute("position",new Tn(v,g)),_.setAttribute("outputDirection",new Tn(m,g)),e.push(new qe(_,null)),i>bo&&i--}return{lodMeshes:e,sizeLods:t}}function tg(n,t,e){let i=new mi(n,t,e);return i.texture.mapping=wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function hM(n,t,e){return new ti({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:lM,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:xu(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function fM(n,t,e){return new ti({name:"SphericalGaussianBlur",defines:{SAMPLES:aM,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:xu(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function eg(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xu(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function ng(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xu(),fragmentShader:`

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
	`}var gu=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ma(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:li,blending:ds});r.uniforms.tEquirect.value=e;let o=new qe(s,r),a=e.minFilter;return e.minFilter===ir&&(e.minFilter=Nn),new Sc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function dM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,g=!1){return d==null?null:g?o(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===Ec||g===Tc)if(t.has(d)){let v=t.get(d).texture;return a(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let m=new gu(v.height);return m.fromEquirectangularTexture(n,d),t.set(d,m),d.addEventListener("dispose",c),a(m.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let g=d.mapping,v=g===Ec||g===Tc,m=g===nr||g===Ar;if(v||m){let _=e.get(d),x=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new mu(n)),_=v?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{let T=d.image;return v&&T&&T.height>0||m&&T&&h(T)?(i===null&&(i=new mu(n)),_=v?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",p),_.texture):null}}}return d}function a(d,g){return g===Ec?d.mapping=nr:g===Tc&&(d.mapping=Ar),d}function h(d){let g=0,v=6;for(let m=0;m<v;m++)d[m]!==void 0&&g++;return g===v}function c(d){let g=d.target;g.removeEventListener("dispose",c);let v=t.get(g);v!==void 0&&(t.delete(g),v.dispose())}function p(d){let g=d.target;g.removeEventListener("dispose",p);let v=e.get(g);v!==void 0&&(e.delete(g),v.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function pM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Sr("WebGLRenderer: "+i+" extension not supported."),s}}}function mM(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete s[d.id];let g=r.get(d);g&&(t.remove(g),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function h(f){let d=f.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER)}function c(f){let d=[],g=f.index,v=f.attributes.position,m=0;if(v===void 0)return;if(g!==null){let T=g.array;m=g.version;for(let O=0,R=T.length;O<R;O+=3){let L=T[O+0],N=T[O+1],D=T[O+2];d.push(L,N,N,D,D,L)}}else{let T=v.array;m=v.version;for(let O=0,R=T.length/3-1;O<R;O+=3){let L=O+0,N=O+1,D=O+2;d.push(L,N,N,D,D,L)}}let _=new(v.count>=65535?ha:ua)(d,1);_.version=m;let x=r.get(f);x&&t.remove(x),r.set(f,_)}function p(f){let d=r.get(f);if(d){let g=f.index;g!==null&&d.version<g.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:h,getWireframeAttribute:p}}function gM(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function p(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let _=0;_<g;_++)m+=d[_];e.update(m,i,1)}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=p}function yM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function xM(n,t,e){let i=new WeakMap,s=new An;function r(o,a,h){let c=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=p!==void 0?p.length:0,d=i.get(a);if(d===void 0||d.count!==f){let C=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],O=0;g===!0&&(O=1),v===!0&&(O=2),m===!0&&(O=3);let R=a.attributes.position.count*O,L=1;R>t.maxTextureSize&&(L=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let N=new Float32Array(R*L*4*f),D=new aa(N,R,L,f);D.type=$i,D.needsUpdate=!0;let E=O*4;for(let U=0;U<f;U++){let G=_[U],et=x[U],it=T[U],Y=R*L*4*U;for(let lt=0;lt<G.count;lt++){let _t=lt*E;g===!0&&(s.fromBufferAttribute(G,lt),N[Y+_t+0]=s.x,N[Y+_t+1]=s.y,N[Y+_t+2]=s.z,N[Y+_t+3]=0),v===!0&&(s.fromBufferAttribute(et,lt),N[Y+_t+4]=s.x,N[Y+_t+5]=s.y,N[Y+_t+6]=s.z,N[Y+_t+7]=0),m===!0&&(s.fromBufferAttribute(it,lt),N[Y+_t+8]=s.x,N[Y+_t+9]=s.y,N[Y+_t+10]=s.z,N[Y+_t+11]=it.itemSize===4?s.w:1)}}d={count:f,texture:D,size:new Xe(R,L)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];let v=a.morphTargetsRelative?1:1-g;h.getUniforms().setValue(n,"morphTargetBaseInfluence",v),h.getUniforms().setValue(n,"morphTargetInfluences",c)}h.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function _M(n,t,e,i,s){let r=new WeakMap;function o(c){let p=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==p&&(t.update(d),r.set(d,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),r.get(c)!==p&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,p))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==p&&(g.update(),r.set(g,p))}return d}function a(){r=new WeakMap}function h(c){let p=c.target;p.removeEventListener("dispose",h),i.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:o,dispose:a}}var vM={[mf]:"LINEAR_TONE_MAPPING",[gf]:"REINHARD_TONE_MAPPING",[yf]:"CINEON_TONE_MAPPING",[xf]:"ACES_FILMIC_TONE_MAPPING",[vf]:"AGX_TONE_MAPPING",[bf]:"NEUTRAL_TONE_MAPPING",[_f]:"CUSTOM_TONE_MAPPING"};function bM(n,t,e,i,s,r){let o=new mi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,h=null,c=new Pn;c.setAttribute("position",new In([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new In([0,2,0,0,2,0],2));let p=new uc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new qe(c,p),d=new Ma(-1,1,1,-1,0,1),g=null,v=null,m=!1,_,x=null,T=[],O=!1;this.setSize=function(R,L){o.setSize(R,L),a!==null&&a.setSize(R,L),h!==null&&h.setSize(R,L);for(let N=0;N<T.length;N++){let D=T[N];D.setSize&&D.setSize(R,L)}},this.setEffects=function(R){T=R,O=T.length>0&&T[0].isRenderPass===!0;let L=o.width,N=o.height;T.length>0&&a===null&&(a=new mi(L,N,{type:Yi,depthBuffer:!1,stencilBuffer:!1}),h=new mi(L,N,{type:Yi,depthBuffer:!1,stencilBuffer:!1}));for(let D=0;D<T.length;D++){let E=T[D];E.setSize&&E.setSize(L,N)}},this.begin=function(R,L){if(m||R.toneMapping===Xi&&T.length===0)return!1;if(x=L,L!==null){let N=L.width,D=L.height;(o.width!==N||o.height!==D)&&this.setSize(N,D)}return O===!1&&R.setRenderTarget(o),_=R.toneMapping,R.toneMapping=Xi,!0},this.hasRenderPass=function(){return O},this.end=function(R,L){R.toneMapping=_,m=!0;let N=o,D=a;for(let E=0;E<T.length;E++){let C=T[E];C.enabled!==!1&&(C.render(R,D,N,L),C.needsSwap!==!1&&(N=D,D=D===a?h:a))}if(g!==R.outputColorSpace||v!==R.toneMapping){g=R.outputColorSpace,v=R.toneMapping,p.defines={},Ze.getTransfer(g)===sn&&(p.defines.SRGB_TRANSFER="");let E=vM[v];E&&(p.defines[E]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=N.texture,R.setRenderTarget(x),R.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),c.dispose(),p.dispose()}}var Mg=new $n,Yf=new Js(1,1),Sg=new aa,wg=new ic,Ag=new ma,ig=[],sg=[],rg=new Float32Array(16),og=new Float32Array(9),ag=new Float32Array(4);function So(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ig[s];if(r===void 0&&(r=new Float32Array(s),ig[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function On(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function zn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _u(n,t){let e=sg[t];e===void 0&&(e=new Int32Array(t),sg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function MM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function SM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;n.uniform2fv(this.addr,t),zn(e,t)}}function wM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(On(e,t))return;n.uniform3fv(this.addr,t),zn(e,t)}}function AM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;n.uniform4fv(this.addr,t),zn(e,t)}}function EM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(On(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),zn(e,t)}else{if(On(e,i))return;ag.set(i),n.uniformMatrix2fv(this.addr,!1,ag),zn(e,i)}}function TM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(On(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),zn(e,t)}else{if(On(e,i))return;og.set(i),n.uniformMatrix3fv(this.addr,!1,og),zn(e,i)}}function RM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(On(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),zn(e,t)}else{if(On(e,i))return;rg.set(i),n.uniformMatrix4fv(this.addr,!1,rg),zn(e,i)}}function CM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function IM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;n.uniform2iv(this.addr,t),zn(e,t)}}function PM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;n.uniform3iv(this.addr,t),zn(e,t)}}function LM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;n.uniform4iv(this.addr,t),zn(e,t)}}function DM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function NM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;n.uniform2uiv(this.addr,t),zn(e,t)}}function UM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;n.uniform3uiv(this.addr,t),zn(e,t)}}function kM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;n.uniform4uiv(this.addr,t),zn(e,t)}}function FM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Yf.compareFunction=e.isReversedDepthBuffer()?fu:hu,r=Yf):r=Mg,e.setTexture2D(t||r,s)}function OM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||wg,s)}function zM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ag,s)}function BM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Sg,s)}function VM(n){switch(n){case 5126:return MM;case 35664:return SM;case 35665:return wM;case 35666:return AM;case 35674:return EM;case 35675:return TM;case 35676:return RM;case 5124:case 35670:return CM;case 35667:case 35671:return IM;case 35668:case 35672:return PM;case 35669:case 35673:return LM;case 5125:return DM;case 36294:return NM;case 36295:return UM;case 36296:return kM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return OM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return BM}}function HM(n,t){n.uniform1fv(this.addr,t)}function GM(n,t){let e=So(t,this.size,2);n.uniform2fv(this.addr,e)}function WM(n,t){let e=So(t,this.size,3);n.uniform3fv(this.addr,e)}function XM(n,t){let e=So(t,this.size,4);n.uniform4fv(this.addr,e)}function qM(n,t){let e=So(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function $M(n,t){let e=So(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function YM(n,t){let e=So(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function jM(n,t){n.uniform1iv(this.addr,t)}function ZM(n,t){n.uniform2iv(this.addr,t)}function JM(n,t){n.uniform3iv(this.addr,t)}function KM(n,t){n.uniform4iv(this.addr,t)}function QM(n,t){n.uniform1uiv(this.addr,t)}function tS(n,t){n.uniform2uiv(this.addr,t)}function eS(n,t){n.uniform3uiv(this.addr,t)}function nS(n,t){n.uniform4uiv(this.addr,t)}function iS(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);On(i,r)||(n.uniform1iv(this.addr,r),zn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Yf:o=Mg;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function sS(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);On(i,r)||(n.uniform1iv(this.addr,r),zn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||wg,r[o])}function rS(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);On(i,r)||(n.uniform1iv(this.addr,r),zn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ag,r[o])}function oS(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);On(i,r)||(n.uniform1iv(this.addr,r),zn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Sg,r[o])}function aS(n){switch(n){case 5126:return HM;case 35664:return GM;case 35665:return WM;case 35666:return XM;case 35674:return qM;case 35675:return $M;case 35676:return YM;case 5124:case 35670:return jM;case 35667:case 35671:return ZM;case 35668:case 35672:return JM;case 35669:case 35673:return KM;case 5125:return QM;case 36294:return tS;case 36295:return eS;case 36296:return nS;case 35678:case 36198:case 36298:case 36306:case 35682:return iS;case 35679:case 36299:case 36307:return sS;case 35680:case 36300:case 36308:case 36293:return rS;case 36289:case 36303:case 36311:case 36292:return oS}}var jf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=VM(e.type)}},Zf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=aS(e.type)}},Jf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},qf=/(\w+)(\])?(\[|\.)?/g;function lg(n,t){n.seq.push(t),n.map[t.id]=t}function lS(n,t,e){let i=n.name,s=i.length;for(qf.lastIndex=0;;){let r=qf.exec(i),o=qf.lastIndex,a=r[1],h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===s){lg(e,c===void 0?new jf(a,n,t):new Zf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Jf(a),lg(e,f)),e=f}}}var Mo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),h=t.getUniformLocation(e,a.name);lS(a,h,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],h=i[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function cg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var cS=37297,uS=0;function hS(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ug=new Be;function fS(n){Ze._getMatrix(ug,Ze.workingColorSpace,n);let t=`mat3( ${ug.elements.map(e=>e.toFixed(4))} )`;switch(Ze.getTransfer(n)){case ia:return[t,"LinearTransferOETF"];case sn:return[t,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function hg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+hS(n.getShaderSource(t),a)}else return r}function dS(n,t){let e=fS(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var pS={[mf]:"Linear",[gf]:"Reinhard",[yf]:"Cineon",[xf]:"ACESFilmic",[vf]:"AgX",[bf]:"Neutral",[_f]:"Custom"};function mS(n,t){let e=pS[t];return e===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pu=new at;function gS(){Ze.getLuminanceCoefficients(pu);let n=pu.x.toFixed(4),t=pu.y.toFixed(4),e=pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function xS(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _S(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Na(n){return n!==""}function fg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kf(n){return n.replace(vS,MS)}var bS=new Map;function MS(n,t){let e=$e[t];if(e===void 0){let i=bS.get(t);if(i!==void 0)e=$e[i],Ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Kf(e)}var SS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pg(n){return n.replace(SS,wS)}function wS(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mg(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var AS={[Sa]:"SHADOWMAP_TYPE_PCF",[go]:"SHADOWMAP_TYPE_VSM"};function ES(n){return AS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var TS={[nr]:"ENVMAP_TYPE_CUBE",[Ar]:"ENVMAP_TYPE_CUBE",[wa]:"ENVMAP_TYPE_CUBE_UV"};function RS(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":TS[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var CS={[Ar]:"ENVMAP_MODE_REFRACTION"};function IS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":CS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var PS={[pf]:"ENVMAP_BLENDING_MULTIPLY",[L0]:"ENVMAP_BLENDING_MIX",[D0]:"ENVMAP_BLENDING_ADD"};function LS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":PS[n.combine]||"ENVMAP_BLENDING_NONE"}function DS(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function NS(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,h=ES(e),c=RS(e),p=IS(e),f=LS(e),d=DS(e),g=yS(e),v=xS(r),m=s.createProgram(),_,x,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Na).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Na).join(`
`),x.length>0&&(x+=`
`)):(_=[mg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),x=[mg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?$e.tonemapping_pars_fragment:"",e.toneMapping!==Xi?mS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,dS("linearToOutputTexel",e.outputColorSpace),gS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Na).join(`
`)),o=Kf(o),o=fg(o,e),o=dg(o,e),a=Kf(a),a=fg(a,e),a=dg(a,e),o=pg(o),a=pg(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,_=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",e.glslVersion===Lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let O=T+_+o,R=T+x+a,L=cg(s,s.VERTEX_SHADER,O),N=cg(s,s.FRAGMENT_SHADER,R);s.attachShader(m,L),s.attachShader(m,N),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function D(G){if(n.debug.checkShaderErrors){let et=s.getProgramInfoLog(m)||"",it=s.getShaderInfoLog(L)||"",Y=s.getShaderInfoLog(N)||"",lt=et.trim(),_t=it.trim(),j=Y.trim(),ht=!0,tt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(ht=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,L,N);else{let ot=hg(s,L,"vertex"),gt=hg(s,N,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+lt+`
`+ot+`
`+gt)}else lt!==""?Ie("WebGLProgram: Program Info Log:",lt):(_t===""||j==="")&&(tt=!1);tt&&(G.diagnostics={runnable:ht,programLog:lt,vertexShader:{log:_t,prefix:_},fragmentShader:{log:j,prefix:x}})}s.deleteShader(L),s.deleteShader(N),E=new Mo(s,m),C=_S(s,m)}let E;this.getUniforms=function(){return E===void 0&&D(this),E};let C;this.getAttributes=function(){return C===void 0&&D(this),C};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,cS)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uS++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=L,this.fragmentShader=N,this}var US=0,Qf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new td(t),e.set(t,i)),i}},td=class{constructor(t){this.id=US++,this.code=t,this.usedTimes=0}};function kS(n){return n===rr||n===Ia||n===Pa}function FS(n,t,e,i,s,r){let o=new la,a=new Qf,h=new Set,c=[],p=new Map,f=i.logarithmicDepthBuffer,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return h.add(E),E===0?"uv":`uv${E}`}function m(E,C,U,G,et,it){let Y=G.fog,lt=et.geometry,_t=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,j=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,ht=t.get(E.envMap||_t,j),tt=ht&&ht.mapping===wa?ht.image.height:null,ot=g[E.type];E.precision!==null&&(d=i.getMaxPrecision(E.precision),d!==E.precision&&Ie("WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let gt=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Dt=gt!==void 0?gt.length:0,zt=0;lt.morphAttributes.position!==void 0&&(zt=1),lt.morphAttributes.normal!==void 0&&(zt=2),lt.morphAttributes.color!==void 0&&(zt=3);let ge,Wt,he,rt;if(ot){let Oe=ms[ot];ge=Oe.vertexShader,Wt=Oe.fragmentShader}else{ge=E.vertexShader,Wt=E.fragmentShader;let Oe=a.getVertexShaderStage(E),Ge=a.getFragmentShaderStage(E);a.update(E,Oe,Ge),he=Oe.id,rt=Ge.id}let nt=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),wt=et.isInstancedMesh===!0,ft=et.isBatchedMesh===!0,te=!!E.map,me=!!E.matcap,ue=!!ht,Qt=!!E.aoMap,vt=!!E.lightMap,Ht=!!E.bumpMap&&E.wireframe===!1,re=!!E.normalMap,Ae=!!E.displacementMap,ke=!!E.emissiveMap,Se=!!E.metalnessMap,Ee=!!E.roughnessMap,K=E.anisotropy>0,rn=E.clearcoat>0,We=E.dispersion>0,V=E.retroreflectivity>0,S=E.iridescence>0,st=E.sheen>0,ut=E.transmission>0,Mt=K&&!!E.anisotropyMap,Vt=rn&&!!E.clearcoatMap,jt=rn&&!!E.clearcoatNormalMap,Et=rn&&!!E.clearcoatRoughnessMap,Ct=S&&!!E.iridescenceMap,ee=S&&!!E.iridescenceThicknessMap,fe=st&&!!E.sheenColorMap,Yt=st&&!!E.sheenRoughnessMap,ne=!!E.specularMap,_e=!!E.specularColorMap,Me=!!E.specularIntensityMap,Le=ut&&!!E.transmissionMap,Q=ut&&!!E.thicknessMap,Ft=!!E.gradientMap,St=!!E.alphaMap,Zt=E.alphaTest>0,oe=!!E.alphaHash,Nt=!!E.extensions,ve=Xi;E.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ve=n.toneMapping);let ae={shaderID:ot,shaderType:E.type,shaderName:E.name,vertexShader:ge,fragmentShader:Wt,defines:E.defines,customVertexShaderID:he,customFragmentShaderID:rt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:ft,batchingColor:ft&&et._colorsTexture!==null,instancing:wt,instancingColor:wt&&et.instanceColor!==null,instancingMorph:wt&&et.morphTexture!==null,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:te,matcap:me,envMap:ue,envMapMode:ue&&ht.mapping,envMapCubeUVHeight:tt,aoMap:Qt,lightMap:vt,bumpMap:Ht,normalMap:re,displacementMap:Ae,emissiveMap:ke,normalMapObjectSpace:re&&E.normalMapType===k0,normalMapTangentSpace:re&&E.normalMapType===If,packedNormalMap:re&&E.normalMapType===If&&kS(E.normalMap.format),metalnessMap:Se,roughnessMap:Ee,anisotropy:K,anisotropyMap:Mt,clearcoat:rn,clearcoatMap:Vt,clearcoatNormalMap:jt,clearcoatRoughnessMap:Et,dispersion:We,retroreflection:V,iridescence:S,iridescenceMap:Ct,iridescenceThicknessMap:ee,sheen:st,sheenColorMap:fe,sheenRoughnessMap:Yt,specularMap:ne,specularColorMap:_e,specularIntensityMap:Me,transmission:ut,transmissionMap:Le,thicknessMap:Q,gradientMap:Ft,opaque:E.transparent===!1&&E.blending===yo&&E.alphaToCoverage===!1,alphaMap:St,alphaTest:Zt,alphaHash:oe,combine:E.combine,mapUv:te&&v(E.map.channel),aoMapUv:Qt&&v(E.aoMap.channel),lightMapUv:vt&&v(E.lightMap.channel),bumpMapUv:Ht&&v(E.bumpMap.channel),normalMapUv:re&&v(E.normalMap.channel),displacementMapUv:Ae&&v(E.displacementMap.channel),emissiveMapUv:ke&&v(E.emissiveMap.channel),metalnessMapUv:Se&&v(E.metalnessMap.channel),roughnessMapUv:Ee&&v(E.roughnessMap.channel),anisotropyMapUv:Mt&&v(E.anisotropyMap.channel),clearcoatMapUv:Vt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:jt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&v(E.sheenRoughnessMap.channel),specularMapUv:ne&&v(E.specularMap.channel),specularColorMapUv:_e&&v(E.specularColorMap.channel),specularIntensityMapUv:Me&&v(E.specularIntensityMap.channel),transmissionMapUv:Le&&v(E.transmissionMap.channel),thicknessMapUv:Q&&v(E.thicknessMap.channel),alphaMapUv:St&&v(E.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(re||K),vertexNormals:!!lt.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!lt.attributes.uv&&(te||St),fog:!!Y,useFog:E.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||lt.attributes.normal===void 0&&re===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pt,skinning:et.isSkinnedMesh===!0,hasPositionAttribute:lt.attributes.position!==void 0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:zt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:it.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:te&&E.map.isVideoTexture===!0&&Ze.getTransfer(E.map.colorSpace)===sn,decodeVideoTextureEmissive:ke&&E.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(E.emissiveMap.colorSpace)===sn,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Li,flipSided:E.side===li,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Nt&&E.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&E.extensions.multiDraw===!0||ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ae.vertexUv1s=h.has(1),ae.vertexUv2s=h.has(2),ae.vertexUv3s=h.has(3),h.clear(),ae}function _(E){let C=[];if(E.shaderID?C.push(E.shaderID):(C.push(E.customVertexShaderID),C.push(E.customFragmentShaderID)),E.defines!==void 0)for(let U in E.defines)C.push(U),C.push(E.defines[U]);return E.isRawShaderMaterial===!1&&(x(C,E),T(C,E),C.push(n.outputColorSpace)),C.push(E.customProgramCacheKey),C.join()}function x(E,C){E.push(C.precision),E.push(C.outputColorSpace),E.push(C.envMapMode),E.push(C.envMapCubeUVHeight),E.push(C.mapUv),E.push(C.alphaMapUv),E.push(C.lightMapUv),E.push(C.aoMapUv),E.push(C.bumpMapUv),E.push(C.normalMapUv),E.push(C.displacementMapUv),E.push(C.emissiveMapUv),E.push(C.metalnessMapUv),E.push(C.roughnessMapUv),E.push(C.anisotropyMapUv),E.push(C.clearcoatMapUv),E.push(C.clearcoatNormalMapUv),E.push(C.clearcoatRoughnessMapUv),E.push(C.iridescenceMapUv),E.push(C.iridescenceThicknessMapUv),E.push(C.sheenColorMapUv),E.push(C.sheenRoughnessMapUv),E.push(C.specularMapUv),E.push(C.specularColorMapUv),E.push(C.specularIntensityMapUv),E.push(C.transmissionMapUv),E.push(C.thicknessMapUv),E.push(C.combine),E.push(C.fogExp2),E.push(C.sizeAttenuation),E.push(C.morphTargetsCount),E.push(C.morphAttributeCount),E.push(C.numSunLights),E.push(C.numDirLights),E.push(C.numPointLights),E.push(C.numSpotLights),E.push(C.numSpotLightMaps),E.push(C.numHemiLights),E.push(C.numRectAreaLights),E.push(C.numSunLightShadows),E.push(C.numDirLightShadows),E.push(C.numPointLightShadows),E.push(C.numSpotLightShadows),E.push(C.numSpotLightShadowsWithMaps),E.push(C.numLightProbes),E.push(C.shadowMapType),E.push(C.toneMapping),E.push(C.numClippingPlanes),E.push(C.numClipIntersection),E.push(C.depthPacking)}function T(E,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),E.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),E.push(o.mask)}function O(E){let C=g[E.type],U;if(C){let G=ms[C];U=Z0.clone(G.uniforms)}else U=E.uniforms;return U}function R(E,C){let U=p.get(C);return U!==void 0?++U.usedTimes:(U=new NS(n,C,E,s),c.push(U),p.set(C,U)),U}function L(E){if(--E.usedTimes===0){let C=c.indexOf(E);c[C]=c[c.length-1],c.pop(),p.delete(E.cacheKey),E.destroy()}}function N(E){a.remove(E)}function D(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:O,acquireProgram:R,releaseProgram:L,releaseShaderCache:N,programs:c,dispose:D}}function OS(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,h){n.get(o)[a]=h}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function zS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function gg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function a(d,g,v,m,_,x){let T=n[t];return T===void 0?(T={id:d.id,object:d,geometry:g,material:v,materialVariant:o(d),groupOrder:m,renderOrder:d.renderOrder,z:_,group:x},n[t]=T):(T.id=d.id,T.object=d,T.geometry=g,T.material=v,T.materialVariant=o(d),T.groupOrder=m,T.renderOrder=d.renderOrder,T.z=_,T.group=x),t++,T}function h(d,g,v,m,_,x,T){T.reversedDepth===!0&&(_=-_);let O=a(d,g,v,m,_,x);v.transmission>0?i.push(O):v.transparent===!0?s.push(O):e.push(O)}function c(d,g,v,m,_,x){let T=a(d,g,v,m,_,x);v.transmission>0?i.unshift(T):v.transparent===!0?s.unshift(T):e.unshift(T)}function p(d,g){e.length>1&&e.sort(d||zS),i.length>1&&i.sort(g||gg),s.length>1&&s.sort(g||gg)}function f(){for(let d=t,g=n.length;d<g;d++){let v=n[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:h,unshift:c,finish:f,sort:p}}function BS(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new yg,n.set(i,[o])):s>=r.length?(o=new yg,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function VS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new at,color:new Pe};break;case"SpotLight":e={position:new at,direction:new at,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new at,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new at,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":e={color:new Pe,position:new at,halfWidth:new at,halfHeight:new at};break}return n[t.id]=e,e}}}function HS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var GS=0;function WS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function XS(n){let t=new VS,e=HS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new at);let s=new at,r=new bn,o=new bn;function a(c){let p=0,f=0,d=0;for(let et=0;et<9;et++)i.probe[et].set(0,0,0);let g=0,v=0,m=0,_=0,x=0,T=0,O=0,R=0,L=0,N=0,D=0,E=0,C=0,U=0;c.sort(WS);for(let et=0,it=c.length;et<it;et++){let Y=c[et],lt=Y.color,_t=Y.intensity,j=Y.distance,ht=null;if(Y.shadow&&Y.shadow.map&&(Y.shadow.map.texture.format===rr?ht=Y.shadow.map.texture:ht=Y.shadow.map.depthTexture||Y.shadow.map.texture),Y.isAmbientLight)p+=lt.r*_t,f+=lt.g*_t,d+=lt.b*_t;else if(Y.isLightProbe){for(let tt=0;tt<9;tt++)i.probe[tt].addScaledVector(Y.sh.coefficients[tt],_t);U++}else if(Y.isSunLight){let tt=t.get(Y);if(tt.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let ot=Y.shadow,gt=e.get(Y);gt.shadowIntensity=ot.intensity,gt.shadowBias=ot.bias,gt.shadowNormalBias=ot.normalBias,gt.shadowRadius=ot.radius,gt.shadowMapSize.copy(ot.mapSize).multiply(ot.getFrameExtents()),i.sunShadow[v]=gt,i.sunShadowMap[v]=ht;let Dt=ot.getViewportCount();for(let zt=0;zt<Dt;zt++)i.sunShadowMatrix[m+zt]=ot.getMatrix(zt),i.sunShadowCascade[m+zt]=ot._cascadeData[zt];m+=Dt,v++}i.sun[g]=tt,g++}else if(Y.isDirectionalLight){let tt=t.get(Y);if(tt.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let ot=Y.shadow,gt=e.get(Y);gt.shadowIntensity=ot.intensity,gt.shadowBias=ot.bias,gt.shadowNormalBias=ot.normalBias,gt.shadowRadius=ot.radius,gt.shadowMapSize=ot.mapSize,i.directionalShadow[_]=gt,i.directionalShadowMap[_]=ht,i.directionalShadowMatrix[_]=Y.shadow.matrix,L++}i.directional[_]=tt,_++}else if(Y.isSpotLight){let tt=t.get(Y);tt.position.setFromMatrixPosition(Y.matrixWorld),tt.color.copy(lt).multiplyScalar(_t),tt.distance=j,tt.coneCos=Math.cos(Y.angle),tt.penumbraCos=Math.cos(Y.angle*(1-Y.penumbra)),tt.decay=Y.decay,i.spot[T]=tt;let ot=Y.shadow;if(Y.map&&(i.spotLightMap[E]=Y.map,E++,ot.updateMatrices(Y),Y.castShadow&&C++),i.spotLightMatrix[T]=ot.matrix,Y.castShadow){let gt=e.get(Y);gt.shadowIntensity=ot.intensity,gt.shadowBias=ot.bias,gt.shadowNormalBias=ot.normalBias,gt.shadowRadius=ot.radius,gt.shadowMapSize=ot.mapSize,i.spotShadow[T]=gt,i.spotShadowMap[T]=ht,D++}T++}else if(Y.isRectAreaLight){let tt=t.get(Y);tt.color.copy(lt).multiplyScalar(_t),tt.halfWidth.set(Y.width*.5,0,0),tt.halfHeight.set(0,Y.height*.5,0),i.rectArea[O]=tt,O++}else if(Y.isPointLight){let tt=t.get(Y);if(tt.color.copy(Y.color).multiplyScalar(Y.intensity),tt.distance=Y.distance,tt.decay=Y.decay,Y.castShadow){let ot=Y.shadow,gt=e.get(Y);gt.shadowIntensity=ot.intensity,gt.shadowBias=ot.bias,gt.shadowNormalBias=ot.normalBias,gt.shadowRadius=ot.radius,gt.shadowMapSize=ot.mapSize,gt.shadowCameraNear=ot.camera.near,gt.shadowCameraFar=ot.camera.far,i.pointShadow[x]=gt,i.pointShadowMap[x]=ht,i.pointShadowMatrix[x]=Y.shadow.matrix,N++}i.point[x]=tt,x++}else if(Y.isHemisphereLight){let tt=t.get(Y);tt.skyColor.copy(Y.color).multiplyScalar(_t),tt.groundColor.copy(Y.groundColor).multiplyScalar(_t),i.hemi[R]=tt,R++}}O>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=f,i.ambient[2]=d;let G=i.hash;(G.sunLength!==g||G.directionalLength!==_||G.pointLength!==x||G.spotLength!==T||G.rectAreaLength!==O||G.hemiLength!==R||G.numSunShadows!==v||G.numDirectionalShadows!==L||G.numPointShadows!==N||G.numSpotShadows!==D||G.numSpotMaps!==E||G.numLightProbes!==U)&&(i.sun.length=g,i.directional.length=_,i.spot.length=T,i.rectArea.length=O,i.point.length=x,i.hemi.length=R,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=N,i.pointShadowMap.length=N,i.pointShadowMatrix.length=N,i.spotShadow.length=D,i.spotShadowMap.length=D,i.spotLightMatrix.length=D+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=U,G.sunLength=g,G.directionalLength=_,G.pointLength=x,G.spotLength=T,G.rectAreaLength=O,G.hemiLength=R,G.numSunShadows=v,G.numDirectionalShadows=L,G.numPointShadows=N,G.numSpotShadows=D,G.numSpotMaps=E,G.numLightProbes=U,i.version=GS++)}function h(c,p){let f=0,d=0,g=0,v=0,m=0,_=0,x=p.matrixWorldInverse;for(let T=0,O=c.length;T<O;T++){let R=c[T];if(R.isSunLight){let L=i.sun[f];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(x),f++}else if(R.isDirectionalLight){let L=i.directional[d];L.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(x),d++}else if(R.isSpotLight){let L=i.spot[v];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(x),L.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(x),v++}else if(R.isRectAreaLight){let L=i.rectArea[m];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(x),o.identity(),r.copy(R.matrixWorld),r.premultiply(x),o.extractRotation(r),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),m++}else if(R.isPointLight){let L=i.point[g];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(x),g++}else if(R.isHemisphereLight){let L=i.hemi[_];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(x),_++}}}return{setup:a,setupView:h,state:i}}function xg(n){let t=new XS(n),e=[],i=[],s=[];function r(d){f.camera=d,e.length=0,i.length=0,s.length=0}function o(d){e.push(d)}function a(d){i.push(d)}function h(d){s.push(d)}function c(){t.setup(e)}function p(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:p,pushLight:o,pushShadow:a,pushLightProbeGrid:h}}function qS(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xg(n),t.set(s,[a])):r>=o.length?(a=new xg(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var $S=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YS=`uniform sampler2D shadow_pass;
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
}`,jS=[new at(1,0,0),new at(-1,0,0),new at(0,1,0),new at(0,-1,0),new at(0,0,1),new at(0,0,-1)],ZS=[new at(0,-1,0),new at(0,-1,0),new at(0,0,1),new at(0,0,-1),new at(0,-1,0),new at(0,-1,0)],_g=new bn,Da=new at,$f=new at;function JS(n,t,e){let i=new da,s=new Xe,r=new Xe,o=new An,a=new hc,h=new fc,c={},p=e.maxTextureSize,f={[er]:li,[li]:er,[Li]:Li},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:$S,fragmentShader:YS}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let v=new Pn;v.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new qe(v,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sa;let x=this.type;this.render=function(N,D,E){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||N.length===0)return;this.type===d0&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sa);let C=n.getRenderTarget(),U=n.getActiveCubeFace(),G=n.getActiveMipmapLevel(),et=n.state;et.setBlending(ds),et.buffers.depth.getReversed()===!0?et.buffers.color.setClear(0,0,0,0):et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let it=x!==this.type;it&&D.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(lt=>lt.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,lt=N.length;Y<lt;Y++){let _t=N[Y],j=_t.shadow;if(j===void 0){Ie("WebGLShadowMap:",_t,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ht=j.getFrameExtents();s.multiply(ht),r.copy(j.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/ht.x),s.x=r.x*ht.x,j.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/ht.y),s.y=r.y*ht.y,j.mapSize.y=r.y));let tt=n.state.buffers.depth.getReversed();if(j.camera._reversedDepth=tt,j.map===null||it===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===go){if(_t.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new mi(s.x,s.y,{format:rr,type:Yi,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),j.map.texture.name=_t.name+".shadowMap",j.map.depthTexture=new Js(s.x,s.y,$i),j.map.depthTexture.name=_t.name+".shadowMapDepth",j.map.depthTexture.format=cs,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Gn,j.map.depthTexture.magFilter=Gn}else _t.isPointLight?(j.map=new gu(s.x),j.map.depthTexture=new cc(s.x,qi)):(j.map=new mi(s.x,s.y),j.map.depthTexture=new Js(s.x,s.y,qi)),j.map.depthTexture.name=_t.name+".shadowMap",j.map.depthTexture.format=cs,this.type===Sa?(j.map.depthTexture.compareFunction=tt?fu:hu,j.map.depthTexture.minFilter=Nn,j.map.depthTexture.magFilter=Nn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Gn,j.map.depthTexture.magFilter=Gn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let ot=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();_t.isPointLight!==!0&&j.updateMatrices(_t,E);for(let gt=0;gt<ot;gt++){let Dt=j.getCamera(gt);if(_t.isPointLight){let zt=j.camera,ge=j.matrix,Wt=_t.distance||zt.far;Wt!==zt.far&&(zt.far=Wt,zt.updateProjectionMatrix()),Da.setFromMatrixPosition(_t.matrixWorld),zt.position.copy(Da),$f.copy(zt.position),$f.add(jS[gt]),zt.up.copy(ZS[gt]),zt.lookAt($f),zt.updateMatrixWorld(),ge.makeTranslation(-Da.x,-Da.y,-Da.z),_g.multiplyMatrices(zt.projectionMatrix,zt.matrixWorldInverse),j._frustum.setFromProjectionMatrix(_g,zt.coordinateSystem,zt.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)n.setRenderTarget(j.map,gt),n.clear();else{gt===0&&(n.setRenderTarget(j.map),n.clear());let zt=j.getViewport(gt);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),et.viewport(o)}i=j.getFrustum(gt),R(D,E,Dt,_t,this.type)}j.isPointLightShadow!==!0&&this.type===go&&T(j,E),j.needsUpdate=!1}x=this.type,_.needsUpdate=!1,n.setRenderTarget(C,U,G)};function T(N,D){let E=t.update(m);d.defines.VSM_SAMPLES!==N.blurSamples&&(d.defines.VSM_SAMPLES=N.blurSamples,g.defines.VSM_SAMPLES=N.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),N.mapPass===null?N.mapPass=new mi(s.x,s.y,{format:rr,type:Yi}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),d.uniforms.shadow_pass.value=N.map.depthTexture,d.uniforms.resolution.value.set(N.map.width,N.map.height),d.uniforms.radius.value=N.radius,n.setRenderTarget(N.mapPass),n.clear(),n.renderBufferDirect(D,null,E,d,m,null),g.uniforms.shadow_pass.value=N.mapPass.texture,g.uniforms.resolution.value.set(N.map.width,N.map.height),g.uniforms.radius.value=N.radius,n.setRenderTarget(N.map),n.clear(),n.renderBufferDirect(D,null,E,g,m,null)}function O(N,D,E,C){let U=null,G=E.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(G!==void 0)U=G;else if(U=E.isPointLight===!0?h:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let et=U.uuid,it=D.uuid,Y=c[et];Y===void 0&&(Y={},c[et]=Y);let lt=Y[it];lt===void 0&&(lt=U.clone(),Y[it]=lt,D.addEventListener("dispose",L)),U=lt}if(U.visible=D.visible,U.wireframe=D.wireframe,C===go?U.side=D.shadowSide!==null?D.shadowSide:D.side:U.side=D.shadowSide!==null?D.shadowSide:f[D.side],U.alphaMap=D.alphaMap,U.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,U.map=D.map,U.clipShadows=D.clipShadows,U.clippingPlanes=D.clippingPlanes,U.clipIntersection=D.clipIntersection,U.displacementMap=D.displacementMap,U.displacementScale=D.displacementScale,U.displacementBias=D.displacementBias,U.wireframeLinewidth=D.wireframeLinewidth,U.linewidth=D.linewidth,E.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let et=n.properties.get(U);et.light=E}return U}function R(N,D,E,C,U){if(N.visible===!1)return;if(N.layers.test(D.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&U===go)&&(!N.frustumCulled||N.intersectsFrustum(i))){N.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,N.matrixWorld);let it=t.update(N),Y=N.material;if(Array.isArray(Y)){let lt=it.groups;for(let _t=0,j=lt.length;_t<j;_t++){let ht=lt[_t],tt=Y[ht.materialIndex];if(tt&&tt.visible){let ot=O(N,tt,C,U);N.onBeforeShadow(n,N,D,E,it,ot,ht),n.renderBufferDirect(E,null,it,ot,N,ht),N.onAfterShadow(n,N,D,E,it,ot,ht)}}}else if(Y.visible){let lt=O(N,Y,C,U);N.onBeforeShadow(n,N,D,E,it,lt,null),n.renderBufferDirect(E,null,it,lt,N,null),N.onAfterShadow(n,N,D,E,it,lt,null)}}let et=N.children;for(let it=0,Y=et.length;it<Y;it++)R(et[it],D,E,C,U)}function L(N){N.target.removeEventListener("dispose",L);for(let E in c){let C=c[E],U=N.target.uuid;U in C&&(C[U].dispose(),delete C[U])}}}function KS(n,t){function e(){let Q=!1,Ft=new An,St=null,Zt=new An(0,0,0,0);return{setMask:function(oe){St!==oe&&!Q&&(n.colorMask(oe,oe,oe,oe),St=oe)},setLocked:function(oe){Q=oe},setClear:function(oe,Nt,ve,ae,Oe){Oe===!0&&(oe*=ae,Nt*=ae,ve*=ae),Ft.set(oe,Nt,ve,ae),Zt.equals(Ft)===!1&&(n.clearColor(oe,Nt,ve,ae),Zt.copy(Ft))},reset:function(){Q=!1,St=null,Zt.set(-1,0,0,0)}}}function i(){let Q=!1,Ft=!1,St=null,Zt=null,oe=null;return{setReversed:function(Nt){if(Ft!==Nt){let ve=t.get("EXT_clip_control");Nt?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),Ft=Nt;let ae=oe;oe=null,this.setClear(ae)}},getReversed:function(){return Ft},setTest:function(Nt){Nt?nt(n.DEPTH_TEST):pt(n.DEPTH_TEST)},setMask:function(Nt){St!==Nt&&!Q&&(n.depthMask(Nt),St=Nt)},setFunc:function(Nt){if(Ft&&(Nt=$0[Nt]),Zt!==Nt){switch(Nt){case Wl:n.depthFunc(n.NEVER);break;case Xl:n.depthFunc(n.ALWAYS);break;case ql:n.depthFunc(n.LESS);break;case lo:n.depthFunc(n.LEQUAL);break;case $l:n.depthFunc(n.EQUAL);break;case Yl:n.depthFunc(n.GEQUAL);break;case jl:n.depthFunc(n.GREATER);break;case Zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Zt=Nt}},setLocked:function(Nt){Q=Nt},setClear:function(Nt){oe!==Nt&&(oe=Nt,Ft&&(Nt=1-Nt),n.clearDepth(Nt))},reset:function(){Q=!1,St=null,Zt=null,oe=null,Ft=!1}}}function s(){let Q=!1,Ft=null,St=null,Zt=null,oe=null,Nt=null,ve=null,ae=null,Oe=null;return{setTest:function(Ge){Q||(Ge?nt(n.STENCIL_TEST):pt(n.STENCIL_TEST))},setMask:function(Ge){Ft!==Ge&&!Q&&(n.stencilMask(Ge),Ft=Ge)},setFunc:function(Ge,Un,En){(St!==Ge||Zt!==Un||oe!==En)&&(n.stencilFunc(Ge,Un,En),St=Ge,Zt=Un,oe=En)},setOp:function(Ge,Un,En){(Nt!==Ge||ve!==Un||ae!==En)&&(n.stencilOp(Ge,Un,En),Nt=Ge,ve=Un,ae=En)},setLocked:function(Ge){Q=Ge},setClear:function(Ge){Oe!==Ge&&(n.clearStencil(Ge),Oe=Ge)},reset:function(){Q=!1,Ft=null,St=null,Zt=null,oe=null,Nt=null,ve=null,ae=null,Oe=null}}}let r=new e,o=new i,a=new s,h=new WeakMap,c=new WeakMap,p={},f={},d={},g=new WeakMap,v=[],m=null,_=!1,x=null,T=null,O=null,R=null,L=null,N=null,D=null,E=new Pe(0,0,0),C=0,U=!1,G=null,et=null,it=null,Y=null,lt=null,_t=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ht=0,tt=n.getParameter(n.VERSION);tt.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(tt)[1]),j=ht>=1):tt.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),j=ht>=2);let ot=null,gt={},Dt=n.getParameter(n.SCISSOR_BOX),zt=n.getParameter(n.VIEWPORT),ge=new An().fromArray(Dt),Wt=new An().fromArray(zt);function he(Q,Ft,St,Zt){let oe=new Uint8Array(4),Nt=n.createTexture();n.bindTexture(Q,Nt),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ve=0;ve<St;ve++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(Ft,0,n.RGBA,1,1,Zt,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(Ft+ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return Nt}let rt={};rt[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),rt[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),rt[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(lo),Ht(!1),re(lf),nt(n.CULL_FACE),Qt(ds);function nt(Q){p[Q]!==!0&&(n.enable(Q),p[Q]=!0)}function pt(Q){p[Q]!==!1&&(n.disable(Q),p[Q]=!1)}function wt(Q,Ft){return d[Q]!==Ft?(n.bindFramebuffer(Q,Ft),d[Q]=Ft,Q===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ft),Q===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ft),!0):!1}function ft(Q,Ft){let St=v,Zt=!1;if(Q){St=g.get(Ft),St===void 0&&(St=[],g.set(Ft,St));let oe=Q.textures;if(St.length!==oe.length||St[0]!==n.COLOR_ATTACHMENT0){for(let Nt=0,ve=oe.length;Nt<ve;Nt++)St[Nt]=n.COLOR_ATTACHMENT0+Nt;St.length=oe.length,Zt=!0}}else St[0]!==n.BACK&&(St[0]=n.BACK,Zt=!0);Zt&&n.drawBuffers(St)}function te(Q){return m!==Q?(n.useProgram(Q),m=Q,!0):!1}let me={[wr]:n.FUNC_ADD,[m0]:n.FUNC_SUBTRACT,[g0]:n.FUNC_REVERSE_SUBTRACT};me[y0]=n.MIN,me[x0]=n.MAX;let ue={[_0]:n.ZERO,[v0]:n.ONE,[b0]:n.SRC_COLOR,[ff]:n.SRC_ALPHA,[T0]:n.SRC_ALPHA_SATURATE,[A0]:n.DST_COLOR,[S0]:n.DST_ALPHA,[M0]:n.ONE_MINUS_SRC_COLOR,[df]:n.ONE_MINUS_SRC_ALPHA,[E0]:n.ONE_MINUS_DST_COLOR,[w0]:n.ONE_MINUS_DST_ALPHA,[R0]:n.CONSTANT_COLOR,[C0]:n.ONE_MINUS_CONSTANT_COLOR,[I0]:n.CONSTANT_ALPHA,[P0]:n.ONE_MINUS_CONSTANT_ALPHA};function Qt(Q,Ft,St,Zt,oe,Nt,ve,ae,Oe,Ge){if(Q===ds){_===!0&&(pt(n.BLEND),_=!1);return}if(_===!1&&(nt(n.BLEND),_=!0),Q!==p0){if(Q!==x||Ge!==U){if((T!==wr||L!==wr)&&(n.blendEquation(n.FUNC_ADD),T=wr,L=wr),Ge)switch(Q){case yo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cf:n.blendFunc(n.ONE,n.ONE);break;case uf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ue("WebGLState: Invalid blending: ",Q);break}else switch(Q){case yo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uf:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hf:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",Q);break}O=null,R=null,N=null,D=null,E.set(0,0,0),C=0,x=Q,U=Ge}return}oe=oe||Ft,Nt=Nt||St,ve=ve||Zt,(Ft!==T||oe!==L)&&(n.blendEquationSeparate(me[Ft],me[oe]),T=Ft,L=oe),(St!==O||Zt!==R||Nt!==N||ve!==D)&&(n.blendFuncSeparate(ue[St],ue[Zt],ue[Nt],ue[ve]),O=St,R=Zt,N=Nt,D=ve),(ae.equals(E)===!1||Oe!==C)&&(n.blendColor(ae.r,ae.g,ae.b,Oe),E.copy(ae),C=Oe),x=Q,U=!1}function vt(Q,Ft){Q.side===Li?pt(n.CULL_FACE):nt(n.CULL_FACE);let St=Q.side===li;Ft&&(St=!St),Ht(St),Q.blending===yo&&Q.transparent===!1?Qt(ds):Qt(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let Zt=Q.stencilWrite;a.setTest(Zt),Zt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),ke(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(Q){G!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),G=Q)}function re(Q){Q!==h0?(nt(n.CULL_FACE),Q!==et&&(Q===lf?n.cullFace(n.BACK):Q===f0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pt(n.CULL_FACE),et=Q}function Ae(Q){Q!==it&&(j&&n.lineWidth(Q),it=Q)}function ke(Q,Ft,St){Q?(nt(n.POLYGON_OFFSET_FILL),(Y!==Ft||lt!==St)&&(Y=Ft,lt=St,o.getReversed()&&(Ft=-Ft),n.polygonOffset(Ft,St))):pt(n.POLYGON_OFFSET_FILL)}function Se(Q){Q?nt(n.SCISSOR_TEST):pt(n.SCISSOR_TEST)}function Ee(Q){Q===void 0&&(Q=n.TEXTURE0+_t-1),ot!==Q&&(n.activeTexture(Q),ot=Q)}function K(Q,Ft,St){St===void 0&&(ot===null?St=n.TEXTURE0+_t-1:St=ot);let Zt=gt[St];Zt===void 0&&(Zt={type:void 0,texture:void 0},gt[St]=Zt),(Zt.type!==Q||Zt.texture!==Ft)&&(ot!==St&&(n.activeTexture(St),ot=St),n.bindTexture(Q,Ft||rt[Q]),Zt.type=Q,Zt.texture=Ft)}function rn(){let Q=gt[ot];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function We(){try{n.compressedTexImage2D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function S(){try{n.texSubImage2D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function st(){try{n.texSubImage3D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function ut(){try{n.compressedTexSubImage2D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function Mt(){try{n.compressedTexSubImage3D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function Vt(){try{n.texStorage2D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function jt(){try{n.texStorage3D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function Et(){try{n.texImage2D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function Ct(){try{n.texImage3D(...arguments)}catch(Q){Ue("WebGLState:",Q)}}function ee(Q){return f[Q]!==void 0?f[Q]:n.getParameter(Q)}function fe(Q,Ft){f[Q]!==Ft&&(n.pixelStorei(Q,Ft),f[Q]=Ft)}function Yt(Q){ge.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),ge.copy(Q))}function ne(Q){Wt.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),Wt.copy(Q))}function _e(Q,Ft){let St=c.get(Ft);St===void 0&&(St=new WeakMap,c.set(Ft,St));let Zt=St.get(Q);Zt===void 0&&(Zt=n.getUniformBlockIndex(Ft,Q.name),St.set(Q,Zt))}function Me(Q,Ft){let Zt=c.get(Ft).get(Q);h.get(Ft)!==Zt&&(n.uniformBlockBinding(Ft,Zt,Q.__bindingPointIndex),h.set(Ft,Zt))}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),p={},f={},ot=null,gt={},d={},g=new WeakMap,v=[],m=null,_=!1,x=null,T=null,O=null,R=null,L=null,N=null,D=null,E=new Pe(0,0,0),C=0,U=!1,G=null,et=null,it=null,Y=null,lt=null,ge.set(0,0,n.canvas.width,n.canvas.height),Wt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:pt,bindFramebuffer:wt,drawBuffers:ft,useProgram:te,setBlending:Qt,setMaterial:vt,setFlipSided:Ht,setCullFace:re,setLineWidth:Ae,setPolygonOffset:ke,setScissorTest:Se,activeTexture:Ee,bindTexture:K,unbindTexture:rn,compressedTexImage2D:We,compressedTexImage3D:V,texImage2D:Et,texImage3D:Ct,pixelStorei:fe,getParameter:ee,updateUBOMapping:_e,uniformBlockBinding:Me,texStorage2D:Vt,texStorage3D:jt,texSubImage2D:S,texSubImage3D:st,compressedTexSubImage2D:ut,compressedTexSubImage3D:Mt,scissor:Yt,viewport:ne,reset:Le}}function QS(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,p=new WeakMap,f=new Set,d,g=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(V,S){return v?new OffscreenCanvas(V,S):ra("canvas")}function _(V,S,st){let ut=1,Mt=We(V);if((Mt.width>st||Mt.height>st)&&(ut=st/Math.max(Mt.width,Mt.height)),ut<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let Vt=Math.floor(ut*Mt.width),jt=Math.floor(ut*Mt.height);d===void 0&&(d=m(Vt,jt));let Et=S?m(Vt,jt):d;return Et.width=Vt,Et.height=jt,Et.getContext("2d").drawImage(V,0,0,Vt,jt),Ie("WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+Vt+"x"+jt+")."),Et}else return"data"in V&&Ie("WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),V;return V}function x(V){return V.generateMipmaps}function T(V){n.generateMipmap(V)}function O(V){return V.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?n.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(V,S,st,ut,Mt,Vt=!1){if(V!==null){if(n[V]!==void 0)return n[V];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let jt;ut&&(jt=t.get("EXT_texture_norm16"),jt||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Et=S;if(S===n.RED&&(st===n.FLOAT&&(Et=n.R32F),st===n.HALF_FLOAT&&(Et=n.R16F),st===n.UNSIGNED_BYTE&&(Et=n.R8),st===n.UNSIGNED_SHORT&&jt&&(Et=jt.R16_EXT),st===n.SHORT&&jt&&(Et=jt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(st===n.UNSIGNED_BYTE&&(Et=n.R8UI),st===n.UNSIGNED_SHORT&&(Et=n.R16UI),st===n.UNSIGNED_INT&&(Et=n.R32UI),st===n.BYTE&&(Et=n.R8I),st===n.SHORT&&(Et=n.R16I),st===n.INT&&(Et=n.R32I)),S===n.RG&&(st===n.FLOAT&&(Et=n.RG32F),st===n.HALF_FLOAT&&(Et=n.RG16F),st===n.UNSIGNED_BYTE&&(Et=n.RG8),st===n.UNSIGNED_SHORT&&jt&&(Et=jt.RG16_EXT),st===n.SHORT&&jt&&(Et=jt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(st===n.UNSIGNED_BYTE&&(Et=n.RG8UI),st===n.UNSIGNED_SHORT&&(Et=n.RG16UI),st===n.UNSIGNED_INT&&(Et=n.RG32UI),st===n.BYTE&&(Et=n.RG8I),st===n.SHORT&&(Et=n.RG16I),st===n.INT&&(Et=n.RG32I)),S===n.RGB_INTEGER&&(st===n.UNSIGNED_BYTE&&(Et=n.RGB8UI),st===n.UNSIGNED_SHORT&&(Et=n.RGB16UI),st===n.UNSIGNED_INT&&(Et=n.RGB32UI),st===n.BYTE&&(Et=n.RGB8I),st===n.SHORT&&(Et=n.RGB16I),st===n.INT&&(Et=n.RGB32I)),S===n.RGBA_INTEGER&&(st===n.UNSIGNED_BYTE&&(Et=n.RGBA8UI),st===n.UNSIGNED_SHORT&&(Et=n.RGBA16UI),st===n.UNSIGNED_INT&&(Et=n.RGBA32UI),st===n.BYTE&&(Et=n.RGBA8I),st===n.SHORT&&(Et=n.RGBA16I),st===n.INT&&(Et=n.RGBA32I)),S===n.RGB&&(st===n.UNSIGNED_SHORT&&jt&&(Et=jt.RGB16_EXT),st===n.SHORT&&jt&&(Et=jt.RGB16_SNORM_EXT),st===n.UNSIGNED_INT_5_9_9_9_REV&&(Et=n.RGB9_E5),st===n.UNSIGNED_INT_10F_11F_11F_REV&&(Et=n.R11F_G11F_B10F)),S===n.RGBA){let Ct=Vt?ia:Ze.getTransfer(Mt);st===n.FLOAT&&(Et=n.RGBA32F),st===n.HALF_FLOAT&&(Et=n.RGBA16F),st===n.UNSIGNED_BYTE&&(Et=Ct===sn?n.SRGB8_ALPHA8:n.RGBA8),st===n.UNSIGNED_SHORT&&jt&&(Et=jt.RGBA16_EXT),st===n.SHORT&&jt&&(Et=jt.RGBA16_SNORM_EXT),st===n.UNSIGNED_SHORT_4_4_4_4&&(Et=n.RGBA4),st===n.UNSIGNED_SHORT_5_5_5_1&&(Et=n.RGB5_A1)}return(Et===n.R16F||Et===n.R32F||Et===n.RG16F||Et===n.RG32F||Et===n.RGBA16F||Et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Et}function L(V,S){let st;return V?S===null||S===qi||S===_o?st=n.DEPTH24_STENCIL8:S===$i?st=n.DEPTH32F_STENCIL8:S===xo&&(st=n.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===qi||S===_o?st=n.DEPTH_COMPONENT24:S===$i?st=n.DEPTH_COMPONENT32F:S===xo&&(st=n.DEPTH_COMPONENT16),st}function N(V,S){return x(V)===!0||V.isFramebufferTexture&&V.minFilter!==Gn&&V.minFilter!==Nn?Math.log2(Math.max(S.width,S.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?S.mipmaps.length:1}function D(V){let S=V.target;S.removeEventListener("dispose",D),C(S),S.isVideoTexture&&p.delete(S),S.isHTMLTexture&&f.delete(S)}function E(V){let S=V.target;S.removeEventListener("dispose",E),G(S)}function C(V){let S=i.get(V);if(S.__webglInit===void 0)return;let st=V.source,ut=g.get(st);if(ut){let Mt=ut[S.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&U(V),Object.keys(ut).length===0&&g.delete(st)}i.remove(V)}function U(V){let S=i.get(V);n.deleteTexture(S.__webglTexture);let st=V.source,ut=g.get(st);delete ut[S.__cacheKey],o.memory.textures--}function G(V){let S=i.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),i.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(S.__webglFramebuffer[ut]))for(let Mt=0;Mt<S.__webglFramebuffer[ut].length;Mt++)n.deleteFramebuffer(S.__webglFramebuffer[ut][Mt]);else n.deleteFramebuffer(S.__webglFramebuffer[ut]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ut])}else{if(Array.isArray(S.__webglFramebuffer))for(let ut=0;ut<S.__webglFramebuffer.length;ut++)n.deleteFramebuffer(S.__webglFramebuffer[ut]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ut=0;ut<S.__webglColorRenderbuffer.length;ut++)S.__webglColorRenderbuffer[ut]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ut]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let st=V.textures;for(let ut=0,Mt=st.length;ut<Mt;ut++){let Vt=i.get(st[ut]);Vt.__webglTexture&&(n.deleteTexture(Vt.__webglTexture),o.memory.textures--),i.remove(st[ut])}i.remove(V)}let et=0;function it(){et=0}function Y(){return et}function lt(V){et=V}function _t(){let V=et;return V>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+s.maxTextures),et+=1,V}function j(V){let S=[];return S.push(V.wrapS),S.push(V.wrapT),S.push(V.wrapR||0),S.push(V.magFilter),S.push(V.minFilter),S.push(V.anisotropy),S.push(V.internalFormat),S.push(V.format),S.push(V.type),S.push(V.generateMipmaps),S.push(V.premultiplyAlpha),S.push(V.flipY),S.push(V.unpackAlignment),S.push(V.colorSpace),S.join()}function ht(V,S){let st=i.get(V);if(V.isVideoTexture&&K(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&st.__version!==V.version){let ut=V.image;if(ut===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(st,V,S);return}}else V.isExternalTexture&&(st.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,st.__webglTexture,n.TEXTURE0+S)}function tt(V,S){let st=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&st.__version!==V.version){pt(st,V,S);return}else V.isExternalTexture&&(st.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,st.__webglTexture,n.TEXTURE0+S)}function ot(V,S){let st=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&st.__version!==V.version){pt(st,V,S);return}e.bindTexture(n.TEXTURE_3D,st.__webglTexture,n.TEXTURE0+S)}function gt(V,S){let st=i.get(V);if(V.isCubeDepthTexture!==!0&&V.version>0&&st.__version!==V.version){wt(st,V,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture,n.TEXTURE0+S)}let Dt={[Jl]:n.REPEAT,[ls]:n.CLAMP_TO_EDGE,[Kl]:n.MIRRORED_REPEAT},zt={[Gn]:n.NEAREST,[N0]:n.NEAREST_MIPMAP_NEAREST,[Aa]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[Rc]:n.LINEAR_MIPMAP_NEAREST,[ir]:n.LINEAR_MIPMAP_LINEAR},ge={[O0]:n.NEVER,[G0]:n.ALWAYS,[z0]:n.LESS,[hu]:n.LEQUAL,[B0]:n.EQUAL,[fu]:n.GEQUAL,[V0]:n.GREATER,[H0]:n.NOTEQUAL};function Wt(V,S){if(S.type===$i&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Nn||S.magFilter===Rc||S.magFilter===Aa||S.magFilter===ir||S.minFilter===Nn||S.minFilter===Rc||S.minFilter===Aa||S.minFilter===ir)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(V,n.TEXTURE_WRAP_S,Dt[S.wrapS]),n.texParameteri(V,n.TEXTURE_WRAP_T,Dt[S.wrapT]),(V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY)&&n.texParameteri(V,n.TEXTURE_WRAP_R,Dt[S.wrapR]),n.texParameteri(V,n.TEXTURE_MAG_FILTER,zt[S.magFilter]),n.texParameteri(V,n.TEXTURE_MIN_FILTER,zt[S.minFilter]),S.compareFunction&&(n.texParameteri(V,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(V,n.TEXTURE_COMPARE_FUNC,ge[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Gn||S.minFilter!==Aa&&S.minFilter!==ir||S.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(V,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function he(V,S){let st=!1;V.__webglInit===void 0&&(V.__webglInit=!0,S.addEventListener("dispose",D));let ut=S.source,Mt=g.get(ut);Mt===void 0&&(Mt={},g.set(ut,Mt));let Vt=j(S);if(Vt!==V.__cacheKey){Mt[Vt]===void 0&&(Mt[Vt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,st=!0),Mt[Vt].usedTimes++;let jt=Mt[V.__cacheKey];jt!==void 0&&(Mt[V.__cacheKey].usedTimes--,jt.usedTimes===0&&U(S)),V.__cacheKey=Vt,V.__webglTexture=Mt[Vt].texture}return st}function rt(V,S,st){return Math.floor(Math.floor(V/st)/S)}function nt(V,S,st,ut){let Vt=V.updateRanges;if(Vt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,st,ut,S.data);else{Vt.sort((fe,Yt)=>fe.start-Yt.start);let jt=0;for(let fe=1;fe<Vt.length;fe++){let Yt=Vt[jt],ne=Vt[fe],_e=Yt.start+Yt.count,Me=rt(ne.start,S.width,4),Le=rt(Yt.start,S.width,4);ne.start<=_e+1&&Me===Le&&rt(ne.start+ne.count-1,S.width,4)===Me?Yt.count=Math.max(Yt.count,ne.start+ne.count-Yt.start):(++jt,Vt[jt]=ne)}Vt.length=jt+1;let Et=e.getParameter(n.UNPACK_ROW_LENGTH),Ct=e.getParameter(n.UNPACK_SKIP_PIXELS),ee=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let fe=0,Yt=Vt.length;fe<Yt;fe++){let ne=Vt[fe],_e=Math.floor(ne.start/4),Me=Math.ceil(ne.count/4),Le=_e%S.width,Q=Math.floor(_e/S.width),Ft=Me,St=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),e.pixelStorei(n.UNPACK_SKIP_ROWS,Q),e.texSubImage2D(n.TEXTURE_2D,0,Le,Q,Ft,St,st,ut,S.data)}V.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,ee)}}function pt(V,S,st){let ut=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ut=n.TEXTURE_3D);let Mt=he(V,S),Vt=S.source;e.bindTexture(ut,V.__webglTexture,n.TEXTURE0+st);let jt=i.get(Vt);if(Vt.version!==jt.__version||Mt===!0){if(e.activeTexture(n.TEXTURE0+st),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let St=Ze.getPrimaries(Ze.workingColorSpace),Zt=S.colorSpace===Is?null:Ze.getPrimaries(S.colorSpace),oe=S.colorSpace===Is||St===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let Ct=_(S.image,!1,s.maxTextureSize);Ct=rn(S,Ct);let ee=r.convert(S.format,S.colorSpace),fe=r.convert(S.type),Yt=R(S.internalFormat,ee,fe,S.normalized,S.colorSpace,S.isVideoTexture);Wt(ut,S);let ne,_e=S.mipmaps,Me=S.isVideoTexture!==!0,Le=jt.__version===void 0||Mt===!0,Q=Vt.dataReady,Ft=N(S,Ct);if(S.isDepthTexture)Yt=L(S.format===sr,S.type),Le&&(Me?e.texStorage2D(n.TEXTURE_2D,1,Yt,Ct.width,Ct.height):e.texImage2D(n.TEXTURE_2D,0,Yt,Ct.width,Ct.height,0,ee,fe,null));else if(S.isDataTexture)if(_e.length>0){Me&&Le&&e.texStorage2D(n.TEXTURE_2D,Ft,Yt,_e[0].width,_e[0].height);for(let St=0,Zt=_e.length;St<Zt;St++)ne=_e[St],Me?Q&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,ne.width,ne.height,ee,fe,ne.data):e.texImage2D(n.TEXTURE_2D,St,Yt,ne.width,ne.height,0,ee,fe,ne.data);S.generateMipmaps=!1}else Me?(Le&&e.texStorage2D(n.TEXTURE_2D,Ft,Yt,Ct.width,Ct.height),Q&&nt(S,Ct,ee,fe)):e.texImage2D(n.TEXTURE_2D,0,Yt,Ct.width,Ct.height,0,ee,fe,Ct.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Me&&Le&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,Yt,_e[0].width,_e[0].height,Ct.depth);for(let St=0,Zt=_e.length;St<Zt;St++)if(ne=_e[St],S.format!==Di)if(ee!==null)if(Me){if(Q)if(S.layerUpdates.size>0){let oe=kf(ne.width,ne.height,S.format,S.type);for(let Nt of S.layerUpdates){let ve=ne.data.subarray(Nt*oe/ne.data.BYTES_PER_ELEMENT,(Nt+1)*oe/ne.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,Nt,ne.width,ne.height,1,ee,ve)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,0,ne.width,ne.height,Ct.depth,ee,ne.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,St,Yt,ne.width,ne.height,Ct.depth,0,ne.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Q&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,0,ne.width,ne.height,Ct.depth,ee,fe,ne.data):e.texImage3D(n.TEXTURE_2D_ARRAY,St,Yt,ne.width,ne.height,Ct.depth,0,ee,fe,ne.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Me&&Le&&e.texStorage2D(n.TEXTURE_2D,Ft,Yt,_e[0].width,_e[0].height);for(let St=0,Zt=_e.length;St<Zt;St++)ne=_e[St],S.format!==Di?ee!==null?Me?Q&&e.compressedTexSubImage2D(n.TEXTURE_2D,St,0,0,ne.width,ne.height,ee,ne.data):e.compressedTexImage2D(n.TEXTURE_2D,St,Yt,ne.width,ne.height,0,ne.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Q&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,ne.width,ne.height,ee,fe,ne.data):e.texImage2D(n.TEXTURE_2D,St,Yt,ne.width,ne.height,0,ee,fe,ne.data)}else if(S.isDataArrayTexture)if(Me){if(Le&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,Yt,Ct.width,Ct.height,Ct.depth),Q)if(S.layerUpdates.size>0){let St=kf(Ct.width,Ct.height,S.format,S.type);for(let Zt of S.layerUpdates){let oe=Ct.data.subarray(Zt*St/Ct.data.BYTES_PER_ELEMENT,(Zt+1)*St/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,Ct.width,Ct.height,1,ee,fe,oe)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,ee,fe,Ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Yt,Ct.width,Ct.height,Ct.depth,0,ee,fe,Ct.data);else if(S.isData3DTexture)Me?(Le&&e.texStorage3D(n.TEXTURE_3D,Ft,Yt,Ct.width,Ct.height,Ct.depth),Q&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,ee,fe,Ct.data)):e.texImage3D(n.TEXTURE_3D,0,Yt,Ct.width,Ct.height,Ct.depth,0,ee,fe,Ct.data);else if(S.isFramebufferTexture){if(Le)if(Me)e.texStorage2D(n.TEXTURE_2D,Ft,Yt,Ct.width,Ct.height);else{let St=Ct.width,Zt=Ct.height;for(let oe=0;oe<Ft;oe++)e.texImage2D(n.TEXTURE_2D,oe,Yt,St,Zt,0,ee,fe,null),St>>=1,Zt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let St=n.canvas;if(St.hasAttribute("layoutsubtree")||St.setAttribute("layoutsubtree","true"),Ct.parentNode!==St){St.appendChild(Ct),f.add(S),St.onpaint=Zt=>{let oe=Zt.changedElements;for(let Nt of f)oe.includes(Nt.image)&&(Nt.needsUpdate=!0)},St.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Ct);else{let oe=n.RGBA,Nt=n.RGBA,ve=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,oe,Nt,ve,Ct)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_e.length>0){if(Me&&Le){let St=We(_e[0]);e.texStorage2D(n.TEXTURE_2D,Ft,Yt,St.width,St.height)}for(let St=0,Zt=_e.length;St<Zt;St++)ne=_e[St],Me?Q&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,ee,fe,ne):e.texImage2D(n.TEXTURE_2D,St,Yt,ee,fe,ne);S.generateMipmaps=!1}else if(Me){if(Le){let St=We(Ct);e.texStorage2D(n.TEXTURE_2D,Ft,Yt,St.width,St.height)}Q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ee,fe,Ct)}else e.texImage2D(n.TEXTURE_2D,0,Yt,ee,fe,Ct);x(S)&&T(ut),jt.__version=Vt.version,S.onUpdate&&S.onUpdate(S)}V.__version=S.version}function wt(V,S,st){if(S.image.length!==6)return;let ut=he(V,S),Mt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+st);let Vt=i.get(Mt);if(Mt.version!==Vt.__version||ut===!0){e.activeTexture(n.TEXTURE0+st);let jt=Ze.getPrimaries(Ze.workingColorSpace),Et=S.colorSpace===Is?null:Ze.getPrimaries(S.colorSpace),Ct=S.colorSpace===Is||jt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let ee=S.isCompressedTexture||S.image[0].isCompressedTexture,fe=S.image[0]&&S.image[0].isDataTexture,Yt=[];for(let Nt=0;Nt<6;Nt++)!ee&&!fe?Yt[Nt]=_(S.image[Nt],!0,s.maxCubemapSize):Yt[Nt]=fe?S.image[Nt].image:S.image[Nt],Yt[Nt]=rn(S,Yt[Nt]);let ne=Yt[0],_e=r.convert(S.format,S.colorSpace),Me=r.convert(S.type),Le=R(S.internalFormat,_e,Me,S.normalized,S.colorSpace),Q=S.isVideoTexture!==!0,Ft=Vt.__version===void 0||ut===!0,St=Mt.dataReady,Zt=N(S,ne);Wt(n.TEXTURE_CUBE_MAP,S);let oe;if(ee){Q&&Ft&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,Le,ne.width,ne.height);for(let Nt=0;Nt<6;Nt++){oe=Yt[Nt].mipmaps;for(let ve=0;ve<oe.length;ve++){let ae=oe[ve];S.format!==Di?_e!==null?Q?St&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ve,0,0,ae.width,ae.height,_e,ae.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ve,Le,ae.width,ae.height,0,ae.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ve,0,0,ae.width,ae.height,_e,Me,ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ve,Le,ae.width,ae.height,0,_e,Me,ae.data)}}}else{if(oe=S.mipmaps,Q&&Ft){oe.length>0&&Zt++;let Nt=We(Yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,Le,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(fe){Q?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Yt[Nt].width,Yt[Nt].height,_e,Me,Yt[Nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Le,Yt[Nt].width,Yt[Nt].height,0,_e,Me,Yt[Nt].data);for(let ve=0;ve<oe.length;ve++){let Oe=oe[ve].image[Nt].image;Q?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ve+1,0,0,Oe.width,Oe.height,_e,Me,Oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ve+1,Le,Oe.width,Oe.height,0,_e,Me,Oe.data)}}else{Q?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,_e,Me,Yt[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Le,_e,Me,Yt[Nt]);for(let ve=0;ve<oe.length;ve++){let ae=oe[ve];Q?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ve+1,0,0,_e,Me,ae.image[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ve+1,Le,_e,Me,ae.image[Nt])}}}x(S)&&T(n.TEXTURE_CUBE_MAP),Vt.__version=Mt.version,S.onUpdate&&S.onUpdate(S)}V.__version=S.version}function ft(V,S,st,ut,Mt,Vt){let jt=r.convert(st.format,st.colorSpace),Et=r.convert(st.type),Ct=R(st.internalFormat,jt,Et,st.normalized,st.colorSpace),ee=i.get(S),fe=i.get(st);if(fe.__renderTarget=S,!ee.__hasExternalTextures){let Yt=Math.max(1,S.width>>Vt),ne=Math.max(1,S.height>>Vt);Mt===n.TEXTURE_3D||Mt===n.TEXTURE_2D_ARRAY?e.texImage3D(Mt,Vt,Ct,Yt,ne,S.depth,0,jt,Et,null):e.texImage2D(Mt,Vt,Ct,Yt,ne,0,jt,Et,null)}e.bindFramebuffer(n.FRAMEBUFFER,V),Ee(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,Mt,fe.__webglTexture,0,Se(S)):(Mt===n.TEXTURE_2D||Mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,Mt,fe.__webglTexture,Vt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function te(V,S,st){if(n.bindRenderbuffer(n.RENDERBUFFER,V),S.depthBuffer){let ut=S.depthTexture,Mt=ut&&ut.isDepthTexture?ut.type:null,Vt=L(S.stencilBuffer,Mt),jt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ee(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(S),Vt,S.width,S.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(S),Vt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Vt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,jt,n.RENDERBUFFER,V)}else{let ut=S.textures;for(let Mt=0;Mt<ut.length;Mt++){let Vt=ut[Mt],jt=r.convert(Vt.format,Vt.colorSpace),Et=r.convert(Vt.type),Ct=R(Vt.internalFormat,jt,Et,Vt.normalized,Vt.colorSpace);Ee(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(S),Ct,S.width,S.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(S),Ct,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(V,S,st){let ut=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,V),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Mt=i.get(S.depthTexture);if(Mt.__renderTarget=S,(!Mt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),ut){if(Mt.__webglInit===void 0&&(Mt.__webglInit=!0,S.depthTexture.addEventListener("dispose",D)),Mt.__webglTexture===void 0){Mt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,Mt.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,S.depthTexture);let ee=r.convert(S.depthTexture.format),fe=r.convert(S.depthTexture.type),Yt;S.depthTexture.format===cs?Yt=n.DEPTH_COMPONENT24:S.depthTexture.format===sr&&(Yt=n.DEPTH24_STENCIL8);for(let ne=0;ne<6;ne++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Yt,S.width,S.height,0,ee,fe,null)}}else ht(S.depthTexture,0);let Vt=Mt.__webglTexture,jt=Se(S),Et=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+st:n.TEXTURE_2D,Ct=S.depthTexture.format===sr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===cs)Ee(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,Et,Vt,0,jt):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,Et,Vt,0);else if(S.depthTexture.format===sr)Ee(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,Et,Vt,0,jt):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,Et,Vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(V){let S=i.get(V),st=V.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==V.depthTexture){let ut=V.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ut){let Mt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ut.removeEventListener("dispose",Mt)};ut.addEventListener("dispose",Mt),S.__depthDisposeCallback=Mt}S.__boundDepthTexture=ut}if(V.depthTexture&&!S.__autoAllocateDepthBuffer)if(st)for(let ut=0;ut<6;ut++)me(S.__webglFramebuffer[ut],V,ut);else{let ut=V.texture.mipmaps;ut&&ut.length>0?me(S.__webglFramebuffer[0],V,0):me(S.__webglFramebuffer,V,0)}else if(st){S.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ut]),S.__webglDepthbuffer[ut]===void 0)S.__webglDepthbuffer[ut]=n.createRenderbuffer(),te(S.__webglDepthbuffer[ut],V,!1);else{let Mt=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Vt=S.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,Vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,Vt)}}else{let ut=V.texture.mipmaps;if(ut&&ut.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),te(S.__webglDepthbuffer,V,!1);else{let Mt=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Vt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,Vt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(V,S,st){let ut=i.get(V);S!==void 0&&ft(ut.__webglFramebuffer,V,V.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),st!==void 0&&ue(V)}function vt(V){let S=V.texture,st=i.get(V),ut=i.get(S);V.addEventListener("dispose",E);let Mt=V.textures,Vt=V.isWebGLCubeRenderTarget===!0,jt=Mt.length>1;if(jt||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=S.version,o.memory.textures++),Vt){st.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(S.mipmaps&&S.mipmaps.length>0){st.__webglFramebuffer[Et]=[];for(let Ct=0;Ct<S.mipmaps.length;Ct++)st.__webglFramebuffer[Et][Ct]=n.createFramebuffer()}else st.__webglFramebuffer[Et]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){st.__webglFramebuffer=[];for(let Et=0;Et<S.mipmaps.length;Et++)st.__webglFramebuffer[Et]=n.createFramebuffer()}else st.__webglFramebuffer=n.createFramebuffer();if(jt)for(let Et=0,Ct=Mt.length;Et<Ct;Et++){let ee=i.get(Mt[Et]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(V.samples>0&&Ee(V)===!1){st.__webglMultisampledFramebuffer=n.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let Et=0;Et<Mt.length;Et++){let Ct=Mt[Et];st.__webglColorRenderbuffer[Et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,st.__webglColorRenderbuffer[Et]);let ee=r.convert(Ct.format,Ct.colorSpace),fe=r.convert(Ct.type),Yt=R(Ct.internalFormat,ee,fe,Ct.normalized,Ct.colorSpace,V.isXRRenderTarget===!0),ne=Se(V);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,Yt,V.width,V.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,st.__webglColorRenderbuffer[Et])}n.bindRenderbuffer(n.RENDERBUFFER,null),V.depthBuffer&&(st.__webglDepthRenderbuffer=n.createRenderbuffer(),te(st.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Vt){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,S);for(let Et=0;Et<6;Et++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)ft(st.__webglFramebuffer[Et][Ct],V,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ct);else ft(st.__webglFramebuffer[Et],V,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);x(S)&&T(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(jt){for(let Et=0,Ct=Mt.length;Et<Ct;Et++){let ee=Mt[Et],fe=i.get(ee),Yt=n.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Yt=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Yt,fe.__webglTexture),Wt(Yt,ee),ft(st.__webglFramebuffer,V,ee,n.COLOR_ATTACHMENT0+Et,Yt,0),x(ee)&&T(Yt)}e.unbindTexture()}else{let Et=n.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Et=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,ut.__webglTexture),Wt(Et,S),S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)ft(st.__webglFramebuffer[Ct],V,S,n.COLOR_ATTACHMENT0,Et,Ct);else ft(st.__webglFramebuffer,V,S,n.COLOR_ATTACHMENT0,Et,0);x(S)&&T(Et),e.unbindTexture()}V.depthBuffer&&ue(V)}function Ht(V){let S=V.textures;for(let st=0,ut=S.length;st<ut;st++){let Mt=S[st];if(x(Mt)){let Vt=O(V),jt=i.get(Mt).__webglTexture;e.bindTexture(Vt,jt),T(Vt),e.unbindTexture()}}}let re=[],Ae=[];function ke(V){if(V.samples>0){if(Ee(V)===!1){let S=V.textures,st=V.width,ut=V.height,Mt=n.COLOR_BUFFER_BIT,Vt=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,jt=i.get(V),Et=S.length>1;if(Et)for(let ee=0;ee<S.length;ee++)e.bindFramebuffer(n.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer);let Ct=V.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let ee=0;ee<S.length;ee++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(Mt|=n.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(Mt|=n.STENCIL_BUFFER_BIT)),Et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,jt.__webglColorRenderbuffer[ee]);let fe=i.get(S[ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,fe,0)}n.blitFramebuffer(0,0,st,ut,0,0,st,ut,Mt,n.NEAREST),h===!0&&(re.length=0,Ae.length=0,re.push(n.COLOR_ATTACHMENT0+ee),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&(re.push(Vt),Ae.push(Vt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ae)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Et)for(let ee=0;ee<S.length;ee++){e.bindFramebuffer(n.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,jt.__webglColorRenderbuffer[ee]);let fe=i.get(S[ee]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,fe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&h){let S=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Se(V){return Math.min(s.maxSamples,V.samples)}function Ee(V){let S=i.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function K(V){let S=o.render.frame;p.get(V)!==S&&(p.set(V,S),V.update())}function rn(V,S){let st=V.colorSpace,ut=V.format,Mt=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||st!==na&&st!==Is&&(Ze.getTransfer(st)===sn?(ut!==Di||Mt!==Si)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",st)),S}function We(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(c.width=V.naturalWidth||V.width,c.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(c.width=V.displayWidth,c.height=V.displayHeight):(c.width=V.width,c.height=V.height),c}this.allocateTextureUnit=_t,this.resetTextureUnits=it,this.getTextureUnits=Y,this.setTextureUnits=lt,this.setTexture2D=ht,this.setTexture2DArray=tt,this.setTexture3D=ot,this.setTextureCube=gt,this.rebindTextures=Qt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Ee,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function tw(n,t){function e(i,s=Is){let r,o=Ze.getTransfer(s);if(i===Si)return n.UNSIGNED_BYTE;if(i===Ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Af)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ef)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sf)return n.BYTE;if(i===wf)return n.SHORT;if(i===xo)return n.UNSIGNED_SHORT;if(i===Cc)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===$i)return n.FLOAT;if(i===Yi)return n.HALF_FLOAT;if(i===Tf)return n.ALPHA;if(i===Rf)return n.RGB;if(i===Di)return n.RGBA;if(i===cs)return n.DEPTH_COMPONENT;if(i===sr)return n.DEPTH_STENCIL;if(i===Cf)return n.RED;if(i===Lc)return n.RED_INTEGER;if(i===rr)return n.RG;if(i===Dc)return n.RG_INTEGER;if(i===Nc)return n.RGBA_INTEGER;if(i===Ea||i===Ta||i===Ra||i===Ca)if(o===sn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uc||i===kc||i===Fc||i===Oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zc||i===Bc||i===Vc||i===Hc||i===Gc||i===Ia||i===Wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zc||i===Bc)return o===sn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hc)return r.COMPRESSED_R11_EAC;if(i===Gc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ia)return r.COMPRESSED_RG11_EAC;if(i===Wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xc||i===qc||i===$c||i===Yc||i===jc||i===Zc||i===Jc||i===Kc||i===Qc||i===tu||i===eu||i===nu||i===iu||i===su)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tu)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eu)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nu)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===iu)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===su)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ru||i===ou||i===au)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ru)return o===sn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ou)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===au)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lu||i===cu||i===Pa||i===uu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===lu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_o?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ew=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nw=`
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

}`,ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ti({vertexShader:ew,fragmentShader:nw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new xa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nd=class extends us{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",h=1,c=null,p=null,f=null,d=null,g=null,v=null,m=typeof XRWebGLBinding<"u",_=new ed,x={},T=e.getContextAttributes(),O=null,R=null,L=[],N=[],D=new Xe,E=null,C=null,U=new Kn;U.viewport=new An;let G=new Kn;G.viewport=new An;let et=[U,G],it=new wc,Y=null,lt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let nt=L[rt];return nt===void 0&&(nt=new ho,L[rt]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(rt){let nt=L[rt];return nt===void 0&&(nt=new ho,L[rt]=nt),nt.getGripSpace()},this.getHand=function(rt){let nt=L[rt];return nt===void 0&&(nt=new ho,L[rt]=nt),nt.getHandSpace()};function _t(rt){let nt=N.indexOf(rt.inputSource);if(nt===-1)return;let pt=L[nt];pt!==void 0&&(pt.update(rt.inputSource,rt.frame,c||o),pt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function j(){s.removeEventListener("select",_t),s.removeEventListener("selectstart",_t),s.removeEventListener("selectend",_t),s.removeEventListener("squeeze",_t),s.removeEventListener("squeezestart",_t),s.removeEventListener("squeezeend",_t),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ht);for(let rt=0;rt<L.length;rt++){let nt=N[rt];nt!==null&&(N[rt]=null,L[rt].disconnect(nt))}Y=null,lt=null,_.reset();for(let rt in x)delete x[rt];if(t.setRenderTarget(O),g=null,d=null,f=null,s=null,R=null,he.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(D.width,D.height,!1),C!==null){let rt=C.camera;rt.fov=C.fov,rt.zoom=C.zoom,rt.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(O=t.getRenderTarget(),s.addEventListener("select",_t),s.addEventListener("selectstart",_t),s.addEventListener("selectend",_t),s.addEventListener("squeeze",_t),s.addEventListener("squeezestart",_t),s.addEventListener("squeezeend",_t),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ht),T.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(D),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,wt=null,ft=null;T.depth&&(ft=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=T.stencil?sr:cs,wt=T.stencil?_o:qi);let te={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(te),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),R=new mi(d.textureWidth,d.textureHeight,{format:Di,type:Si,depthTexture:new Js(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let pt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),R=new mi(g.framebufferWidth,g.framebufferHeight,{format:Di,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ht(rt){for(let nt=0;nt<rt.removed.length;nt++){let pt=rt.removed[nt],wt=N.indexOf(pt);wt>=0&&(N[wt]=null,L[wt].disconnect(pt))}for(let nt=0;nt<rt.added.length;nt++){let pt=rt.added[nt],wt=N.indexOf(pt);if(wt===-1){for(let te=0;te<L.length;te++)if(te>=N.length){N.push(pt),wt=te;break}else if(N[te]===null){N[te]=pt,wt=te;break}if(wt===-1)break}let ft=L[wt];ft&&ft.connect(pt)}}let tt=new at,ot=new at;function gt(rt,nt,pt){tt.setFromMatrixPosition(nt.matrixWorld),ot.setFromMatrixPosition(pt.matrixWorld);let wt=tt.distanceTo(ot),ft=nt.projectionMatrix.elements,te=pt.projectionMatrix.elements,me=ft[14]/(ft[10]-1),ue=ft[14]/(ft[10]+1),Qt=(ft[9]+1)/ft[5],vt=(ft[9]-1)/ft[5],Ht=(ft[8]-1)/ft[0],re=(te[8]+1)/te[0],Ae=me*Ht,ke=me*re,Se=wt/(-Ht+re),Ee=Se*-Ht;if(nt.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(Ee),rt.translateZ(Se),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),ft[10]===-1)rt.projectionMatrix.copy(nt.projectionMatrix),rt.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let K=me+Se,rn=ue+Se,We=Ae-Ee,V=ke+(wt-Ee),S=Qt*ue/rn*K,st=vt*ue/rn*K;rt.projectionMatrix.makePerspective(We,V,S,st,K,rn),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function Dt(rt,nt){nt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(nt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let nt=rt.near,pt=rt.far;_.texture!==null&&(_.depthNear>0&&(nt=_.depthNear),_.depthFar>0&&(pt=_.depthFar)),it.near=G.near=U.near=nt,it.far=G.far=U.far=pt,(Y!==it.near||lt!==it.far)&&(s.updateRenderState({depthNear:it.near,depthFar:it.far}),Y=it.near,lt=it.far),it.layers.mask=rt.layers.mask|6,U.layers.mask=it.layers.mask&-5,G.layers.mask=it.layers.mask&-3;let wt=rt.parent,ft=it.cameras;Dt(it,wt);for(let te=0;te<ft.length;te++)Dt(ft[te],wt);ft.length===2?gt(it,U,G):it.projectionMatrix.copy(U.projectionMatrix),C===null&&rt.isPerspectiveCamera&&(C={camera:rt,fov:rt.fov,zoom:rt.zoom}),zt(rt,it,wt)};function zt(rt,nt,pt){pt===null?rt.matrix.copy(nt.matrixWorld):(rt.matrix.copy(pt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(nt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(nt.projectionMatrix),rt.projectionMatrixInverse.copy(nt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=tc*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return it},this.getFoveation=function(){if(!(d===null&&g===null))return h},this.setFoveation=function(rt){h=rt,d!==null&&(d.fixedFoveation=rt),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=rt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(it)},this.getCameraTexture=function(rt){return x[rt]};let ge=null;function Wt(rt,nt){if(p=nt.getViewerPose(c||o),v=nt,p!==null){let pt=p.views;g!==null&&(t.setRenderTargetFramebuffer(R,g.framebuffer),t.setRenderTarget(R));let wt=!1;pt.length!==it.cameras.length&&(it.cameras.length=0,wt=!0);for(let ue=0;ue<pt.length;ue++){let Qt=pt[ue],vt=null;if(g!==null)vt=g.getViewport(Qt);else{let re=f.getViewSubImage(d,Qt);vt=re.viewport,ue===0&&(t.setRenderTargetTextures(R,re.colorTexture,re.depthStencilTexture),t.setRenderTarget(R))}let Ht=et[ue];Ht===void 0&&(Ht=new Kn,Ht.layers.enable(ue),Ht.viewport=new An,et[ue]=Ht),Ht.matrix.fromArray(Qt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Qt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(vt.x,vt.y,vt.width,vt.height),ue===0&&(it.matrix.copy(Ht.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale)),wt===!0&&it.cameras.push(Ht)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=i.getBinding();let ue=f.getDepthInformation(pt[0]);ue&&ue.isValid&&ue.texture&&_.init(ue,s.renderState)}if(ft&&ft.includes("camera-access")&&m){t.state.unbindTexture(),f=i.getBinding();for(let ue=0;ue<pt.length;ue++){let Qt=pt[ue].camera;if(Qt){let vt=x[Qt];vt||(vt=new ga,x[Qt]=vt);let Ht=f.getCameraImage(Qt);vt.sourceTexture=Ht}}}}for(let pt=0;pt<L.length;pt++){let wt=N[pt],ft=L[pt];wt!==null&&ft!==void 0&&ft.update(wt,nt,c||o)}ge&&ge(rt,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),v=null}let he=new vg;he.setAnimationLoop(Wt),this.setAnimationLoop=function(rt){ge=rt},this.dispose=function(){}}},iw=new bn,Eg=new Be;Eg.set(-1,0,0,0,1,0,0,0,1);function sw(n,t){function e(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function i(_,x){x.color.getRGB(_.fogColor.value,Df(n)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function s(_,x,T,O,R){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(_,x):x.isMeshLambertMaterial?(r(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(_,x),f(_,x)):x.isMeshPhongMaterial?(r(_,x),p(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(_,x),d(_,x),x.isMeshPhysicalMaterial&&g(_,x,R)):x.isMeshMatcapMaterial?(r(_,x),v(_,x)):x.isMeshDepthMaterial?r(_,x):x.isMeshDistanceMaterial?(r(_,x),m(_,x)):x.isMeshNormalMaterial?r(_,x):x.isLineBasicMaterial?(o(_,x),x.isLineDashedMaterial&&a(_,x)):x.isPointsMaterial?h(_,x,T,O):x.isSpriteMaterial?c(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,e(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===li&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,e(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===li&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,e(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,e(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);let T=t.get(x),O=T.envMap,R=T.envMapRotation;O&&(_.envMap.value=O,_.envMapRotation.value.setFromMatrix4(iw.makeRotationFromEuler(R)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Eg),_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,_.aoMapTransform))}function o(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform))}function a(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function h(_,x,T,O){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*T,_.scale.value=O*.5,x.map&&(_.map.value=x.map,e(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function c(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function p(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function f(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function d(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function g(_,x,T){_.ior.value=x.ior,x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===li&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.retroreflectivity>0&&(_.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=T.texture,_.transmissionSamplerSize.value.set(T.width,T.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,_.specularIntensityMapTransform))}function v(_,x){x.matcap&&(_.matcap.value=x.matcap)}function m(_,x){let T=t.get(x).light;_.referencePosition.value.setFromMatrixPosition(T.matrixWorld),_.nearDistance.value=T.shadow.camera.near,_.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rw(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(R,L){let N=L.program;i.uniformBlockBinding(R,N)}function c(R,L){let N=s[R.id];N===void 0&&(_(R),N=p(R),s[R.id]=N,R.addEventListener("dispose",T));let D=L.program;i.updateUBOMapping(R,D);let E=t.render.frame;r[R.id]!==E&&(d(R),r[R.id]=E)}function p(R){let L=f();R.__bindingPointIndex=L;let N=n.createBuffer(),D=R.__size,E=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,N),n.bufferData(n.UNIFORM_BUFFER,D,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,L,N),N}function f(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return Ue("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(R){let L=s[R.id],N=R.uniforms,D=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,L);for(let E=0,C=N.length;E<C;E++){let U=N[E];if(Array.isArray(U))for(let G=0,et=U.length;G<et;G++)g(U[G],E,G,D);else g(U,E,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(R,L,N,D){if(m(R,L,N,D)===!0){let E=R.__offset,C=R.value;if(Array.isArray(C)){let U=0;for(let G=0;G<C.length;G++){let et=C[G],it=x(et);v(et,R.__data,U),typeof et!="number"&&typeof et!="boolean"&&!et.isMatrix3&&!ArrayBuffer.isView(et)&&(U+=it.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(C,R.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,R.__data)}}function v(R,L,N){typeof R=="number"||typeof R=="boolean"?L[0]=R:R.isMatrix3?(L[0]=R.elements[0],L[1]=R.elements[1],L[2]=R.elements[2],L[3]=0,L[4]=R.elements[3],L[5]=R.elements[4],L[6]=R.elements[5],L[7]=0,L[8]=R.elements[6],L[9]=R.elements[7],L[10]=R.elements[8],L[11]=0):ArrayBuffer.isView(R)?L.set(new R.constructor(R.buffer,R.byteOffset,L.length)):R.toArray(L,N)}function m(R,L,N,D){let E=R.value,C=L+"_"+N;if(D[C]===void 0)return typeof E=="number"||typeof E=="boolean"?D[C]=E:ArrayBuffer.isView(E)?D[C]=E.slice():D[C]=E.clone(),!0;{let U=D[C];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return D[C]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(U.equals(E)===!1)return U.copy(E),!0}}return!1}function _(R){let L=R.uniforms,N=0,D=16;for(let C=0,U=L.length;C<U;C++){let G=Array.isArray(L[C])?L[C]:[L[C]];for(let et=0,it=G.length;et<it;et++){let Y=G[et],lt=Array.isArray(Y.value)?Y.value:[Y.value];for(let _t=0,j=lt.length;_t<j;_t++){let ht=lt[_t],tt=x(ht),ot=N%D,gt=ot%tt.boundary,Dt=ot+gt;N+=gt,Dt!==0&&D-Dt<tt.storage&&(N+=D-Dt),Y.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=N,N+=tt.storage}}}let E=N%D;return E>0&&(N+=D-E),R.__size=N,R.__cache={},this}function x(R){let L={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(L.boundary=4,L.storage=4):R.isVector2?(L.boundary=8,L.storage=8):R.isVector3||R.isColor?(L.boundary=16,L.storage=12):R.isVector4?(L.boundary=16,L.storage=16):R.isMatrix3?(L.boundary=48,L.storage=48):R.isMatrix4?(L.boundary=64,L.storage=64):R.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(L.boundary=16,L.storage=R.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",R),L}function T(R){let L=R.target;L.removeEventListener("dispose",T);let N=o.indexOf(L.__bindingPointIndex);o.splice(N,1),n.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function O(){for(let R in s)n.deleteBuffer(s[R]);o=[],s={},r={}}return{bind:h,update:c,dispose:O}}var ow=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;function aw(){return ps===null&&(ps=new rc(ow,16,16,rr,Yi),ps.name="DFG_LUT",ps.minFilter=Nn,ps.magFilter=Nn,ps.wrapS=ls,ps.wrapT=ls,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var yu=class{constructor(t={}){let{canvas:e=W0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:g=Si}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;let m=g,_=new Set([Nc,Dc,Lc]),x=new Set([Si,qi,xo,_o,Ic,Pc]),T=new Uint32Array(4),O=new Int32Array(4),R=new at,L=null,N=null,D=[],E=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,G=!1,et=null,it=null,Y=null,lt=null;this._outputColorSpace=vn;let _t=0,j=0,ht=null,tt=-1,ot=null,gt=new An,Dt=new An,zt=null,ge=new Pe(0),Wt=0,he=e.width,rt=e.height,nt=1,pt=null,wt=null,ft=new An(0,0,he,rt),te=new An(0,0,he,rt),me=!1,ue=new da,Qt=!1,vt=!1,Ht=new bn,re=new at,Ae=new An,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ee(){return ht===null?nt:1}let K=i;function rn(M,z){return e.getContext(M,z)}let We,V,S,st,ut,Mt,Vt,jt,Et,Ct,ee,fe,Yt,ne,_e,Me,Le,Q,Ft,St,Zt,oe,Nt;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Oe,!1),e.addEventListener("webglcontextrestored",Ge,!1),e.addEventListener("webglcontextcreationerror",Un,!1),K===null){let z="webgl2";if(K=rn(z,M),K===null)throw rn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(M){throw e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Ge,!1),e.removeEventListener("webglcontextcreationerror",Un,!1),Ue("WebGLRenderer: "+M.message),M}function ve(){We=new pM(K),We.init(),Zt=new tw(K,We),V=new sM(K,We,t,Zt),S=new KS(K,We),V.reversedDepthBuffer&&d&&S.buffers.depth.setReversed(!0),it=K.createFramebuffer(),Y=K.createFramebuffer(),lt=K.createFramebuffer(),st=new yM(K),ut=new OS,Mt=new QS(K,We,S,ut,V,Zt,st),Vt=new dM(U),jt=new _v(K),oe=new nM(K,jt),Et=new mM(K,jt,st,oe),Ct=new _M(K,Et,jt,oe,st),Q=new xM(K,V,Mt),_e=new rM(ut),ee=new FS(U,Vt,We,V,oe,_e),fe=new sw(U,ut),Yt=new BS,ne=new qS(We),Le=new eM(U,Vt,S,Ct,v,h),Me=new JS(U,Ct,V),Nt=new rw(K,st,V,S),Ft=new iM(K,We,st),St=new gM(K,We,st),st.programs=ee.programs,U.capabilities=V,U.extensions=We,U.properties=ut,U.renderLists=Yt,U.shadowMap=Me,U.state=S,U.info=st}m!==Si&&(C=new bM(m,e.width,e.height,a,s,r));let ae=new nd(U,K);this.xr=ae,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let M=We.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=We.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(M){M!==void 0&&(nt=M,this.setSize(he,rt,!1))},this.getSize=function(M){return M.set(he,rt)},this.setSize=function(M,z,X=!0){if(ae.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}he=M,rt=z,e.width=Math.floor(M*nt),e.height=Math.floor(z*nt),X===!0&&(e.style.width=M+"px",e.style.height=z+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(he*nt,rt*nt).floor()},this.setDrawingBufferSize=function(M,z,X){he=M,rt=z,nt=X,e.width=Math.floor(M*X),e.height=Math.floor(z*X),this.setViewport(0,0,M,z)},this.setEffects=function(M){if(m===Si){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let z=0;z<M.length;z++)if(M[z].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(gt)},this.getViewport=function(M){return M.copy(ft)},this.setViewport=function(M,z,X,J){M.isVector4?ft.set(M.x,M.y,M.z,M.w):ft.set(M,z,X,J),S.viewport(gt.copy(ft).multiplyScalar(nt).round())},this.getScissor=function(M){return M.copy(te)},this.setScissor=function(M,z,X,J){M.isVector4?te.set(M.x,M.y,M.z,M.w):te.set(M,z,X,J),S.scissor(Dt.copy(te).multiplyScalar(nt).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(M){S.setScissorTest(me=M)},this.setOpaqueSort=function(M){pt=M},this.setTransparentSort=function(M){wt=M},this.getClearColor=function(M){return M.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(M=!0,z=!0,X=!0){let J=0;if(M){let B=!1;if(ht!==null){let xt=ht.texture.format;B=_.has(xt)}if(B){let xt=ht.texture.type,Pt=x.has(xt),Lt=Le.getClearColor(),It=Le.getClearAlpha(),Jt=Lt.r,Bt=Lt.g,qt=Lt.b;Pt?(T[0]=Jt,T[1]=Bt,T[2]=qt,T[3]=It,K.clearBufferuiv(K.COLOR,0,T)):(O[0]=Jt,O[1]=Bt,O[2]=qt,O[3]=It,K.clearBufferiv(K.COLOR,0,O))}else J|=K.COLOR_BUFFER_BIT}z&&(J|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(J|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&K.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),et=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Ge,!1),e.removeEventListener("webglcontextcreationerror",Un,!1),Le.dispose(),Yt.dispose(),ne.dispose(),ut.dispose(),Vt.dispose(),Ct.dispose(),oe.dispose(),Nt.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",dr),ae.removeEventListener("sessionend",ns),yi.stop()};function Oe(M){M.preventDefault(),oa("WebGLRenderer: Context Lost."),G=!0}function Ge(){oa("WebGLRenderer: Context Restored."),G=!1;let M=st.autoReset,z=Me.enabled,X=Me.autoUpdate,J=Me.needsUpdate,B=Me.type;ve(),st.autoReset=M,Me.enabled=z,Me.autoUpdate=X,Me.needsUpdate=J,Me.type=B}function Un(M){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function En(M){let z=M.target;z.removeEventListener("dispose",En),vs(z)}function vs(M){ki(M),ut.remove(M)}function ki(M){let z=ut.get(M).programs;z!==void 0&&(z.forEach(function(X){ee.releaseProgram(X)}),M.isShaderMaterial&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,X,J,B,xt){z===null&&(z=ke);let Pt=B.isMesh&&B.matrixWorld.determinantAffine()<0,Lt=q(M,z,X,J,B);S.setMaterial(J,Pt);let It=X.index,Jt=1;if(J.wireframe===!0){if(It=Et.getWireframeAttribute(X),It===void 0)return;Jt=2}let Bt=X.drawRange,qt=X.attributes.position,$t=Bt.start*Jt,ce=(Bt.start+Bt.count)*Jt;xt!==null&&($t=Math.max($t,xt.start*Jt),ce=Math.min(ce,(xt.start+xt.count)*Jt)),It!==null?($t=Math.max($t,0),ce=Math.min(ce,It.count)):qt!=null&&($t=Math.max($t,0),ce=Math.min(ce,qt.count));let Re=ce-$t;if(Re<0||Re===1/0)return;oe.setup(B,J,Lt,X,It);let ze,De=Ft;if(It!==null&&(ze=jt.get(It),De=St,De.setIndex(ze)),B.isMesh)J.wireframe===!0?(S.setLineWidth(J.wireframeLinewidth*Ee()),De.setMode(K.LINES)):De.setMode(K.TRIANGLES);else if(B.isLine){let on=J.linewidth;on===void 0&&(on=1),S.setLineWidth(on*Ee()),B.isLineSegments?De.setMode(K.LINES):B.isLineLoop?De.setMode(K.LINE_LOOP):De.setMode(K.LINE_STRIP)}else B.isPoints?De.setMode(K.POINTS):B.isSprite&&De.setMode(K.TRIANGLES);if(B.isBatchedMesh)if(We.get("WEBGL_multi_draw"))De.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let on=B._multiDrawStarts,At=B._multiDrawCounts,je=B._multiDrawCount,He=It?jt.get(It).bytesPerElement:1,xn=ut.get(J).currentProgram.getUniforms();for(let _n=0;_n<je;_n++)xn.setValue(K,"_gl_DrawID",_n),De.render(on[_n]/He,At[_n])}else if(B.isInstancedMesh)De.renderInstances($t,Re,B.count);else if(X.isInstancedBufferGeometry){let on=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,At=Math.min(X.instanceCount,on);De.renderInstances($t,Re,At)}else De.render($t,Re)};function bs(M,z,X,J){et!==null&&M.isNodeMaterial&&et.setObject(J,M),Qt===!0&&_e.setState(M,X,!1),M.transparent===!0&&M.side===Li&&M.forceSinglePass===!1?(M.side=li,M.needsUpdate=!0,Fs(M,z,J),M.side=er,M.needsUpdate=!0,Fs(M,z,J),M.side=Li):Fs(M,z,J)}this.compile=function(M,z,X=null){X===null&&(X=M),et!==null&&et.renderStart(M,z,X),N=ne.get(X),N.init(z),E.push(N),X.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(N.pushLight(B),B.castShadow&&N.pushShadow(B))}),M!==X&&M.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(N.pushLight(B),B.castShadow&&N.pushShadow(B))}),N.setupLights(),et!==null&&et.updateLights(N.state.lightsArray),vt=this.localClippingEnabled,Qt=_e.init(this.clippingPlanes,vt),Qt===!0&&_e.setGlobalState(this.clippingPlanes,z),et!==null&&Me.render(N.state.shadowsArray,X,z);let J=new Set;return M.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let xt=B.material;if(xt)if(Array.isArray(xt))for(let Pt=0;Pt<xt.length;Pt++){let Lt=xt[Pt];bs(Lt,X,z,B),J.add(Lt)}else bs(xt,X,z,B),J.add(xt)}),N=E.pop(),et!==null&&et.renderEnd(),J},this.compileAsync=function(M,z,X=null){let J=this.compile(M,z,X);return new Promise(B=>{function xt(){if(J.forEach(function(Pt){let It=ut.get(Pt).currentProgram;(It===void 0||It.isReady())&&J.delete(Pt)}),J.size===0){B(M);return}setTimeout(xt,10)}We.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let ks=null;function Ms(M){ks&&ks(M)}function dr(){yi.stop()}function ns(){yi.start()}let yi=new vg;yi.setAnimationLoop(Ms),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(M){ks=M,ae.setAnimationLoop(M),M===null?yi.stop():yi.start()},ae.addEventListener("sessionstart",dr),ae.addEventListener("sessionend",ns),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;et!==null&&et.renderStart(M,z);let X=ae.enabled===!0&&ae.isPresenting===!0,J=C!==null&&(ht===null||X)&&C.begin(U,ht);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(z),z=ae.getCamera()),M.isScene===!0&&M.onBeforeRender(U,M,z,ht),N=ne.get(M,E.length),N.init(z),N.state.textureUnits=Mt.getTextureUnits(),E.push(N),Ht.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ue.setFromProjectionMatrix(Ht,Gi,z.reversedDepth),vt=this.localClippingEnabled,Qt=_e.init(this.clippingPlanes,vt),L=Yt.get(M,D.length),L.init(),D.push(L),ae.enabled===!0&&ae.isPresenting===!0){let Pt=U.xr.getDepthSensingMesh();Pt!==null&&Fi(Pt,z,-1/0,U.sortObjects)}Fi(M,z,0,U.sortObjects),L.finish(),et!==null&&et.updateLights(N.state.lightsArray),U.sortObjects===!0&&L.sort(pt,wt),Se=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Se&&Le.addToRenderList(L,M),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Qt===!0&&_e.beginShadows();let B=N.state.shadowsArray;if(Me.render(B,M,z),Qt===!0&&_e.endShadows(),(J&&C.hasRenderPass())===!1){let Pt=L.opaque,Lt=L.transmissive;if(N.setupLights(),z.isArrayCamera){let It=z.cameras;if(Lt.length>0)for(let Jt=0,Bt=It.length;Jt<Bt;Jt++){let qt=It[Jt];Ai(Pt,Lt,M,qt)}Se&&Le.render(M);for(let Jt=0,Bt=It.length;Jt<Bt;Jt++){let qt=It[Jt];ni(L,M,qt,qt.viewport)}}else Lt.length>0&&Ai(Pt,Lt,M,z),Se&&Le.render(M),ni(L,M,z)}ht!==null&&j===0&&(Mt.updateMultisampleRenderTarget(ht),Mt.updateRenderTargetMipmap(ht)),J&&C.end(U),M.isScene===!0&&M.onAfterRender(U,M,z),oe.resetDefaultState(),tt=-1,ot=null,E.pop(),E.length>0?(N=E[E.length-1],Mt.setTextureUnits(N.state.textureUnits),Qt===!0&&_e.setGlobalState(U.clippingPlanes,N.state.camera)):N=null,D.pop(),D.length>0?L=D[D.length-1]:L=null,et!==null&&et.renderEnd()};function Fi(M,z,X,J){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLightProbeGrid)N.pushLightProbeGrid(M);else if(M.isLight)N.pushLight(M),M.castShadow&&N.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||M.intersectsFrustum(ue)){J&&Ae.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ht);let Pt=Ct.update(M),Lt=M.material;Lt.visible&&L.push(M,Pt,Lt,X,Ae.z,null,z)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||M.intersectsFrustum(ue))){let Pt=Ct.update(M),Lt=M.material;if(J&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ae.copy(M.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Ae.copy(Pt.boundingSphere.center)),Ae.applyMatrix4(M.matrixWorld).applyMatrix4(Ht)),Array.isArray(Lt)){let It=Pt.groups;for(let Jt=0,Bt=It.length;Jt<Bt;Jt++){let qt=It[Jt],$t=Lt[qt.materialIndex];$t&&$t.visible&&L.push(M,Pt,$t,X,Ae.z,qt,z)}}else Lt.visible&&L.push(M,Pt,Lt,X,Ae.z,null,z)}}let xt=M.children;for(let Pt=0,Lt=xt.length;Pt<Lt;Pt++)Fi(xt[Pt],z,X,J)}function ni(M,z,X,J){let{opaque:B,transmissive:xt,transparent:Pt}=M;N.setupLightsView(X),Qt===!0&&_e.setGlobalState(U.clippingPlanes,X),J&&S.viewport(gt.copy(J)),B.length>0&&Tt(B,z,X),xt.length>0&&Tt(xt,z,X),Pt.length>0&&Tt(Pt,z,X),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Ai(M,z,X,J){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[J.id]===void 0){let $t=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[J.id]=new mi(1,1,{generateMipmaps:!0,type:$t?Yi:Si,minFilter:ir,samples:Math.max(4,V.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let xt=N.state.transmissionRenderTarget[J.id],Pt=J.viewport||gt;xt.setSize(Pt.z*U.transmissionResolutionScale,Pt.w*U.transmissionResolutionScale);let Lt=U.getRenderTarget(),It=U.getActiveCubeFace(),Jt=U.getActiveMipmapLevel();U.setRenderTarget(xt),U.getClearColor(ge),Wt=U.getClearAlpha(),Wt<1&&U.setClearColor(16777215,.5),U.clear(),Se&&Le.render(X);let Bt=U.toneMapping;U.toneMapping=Xi;let qt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),N.setupLightsView(J),Qt===!0&&_e.setGlobalState(U.clippingPlanes,J),Tt(M,X,J),Mt.updateMultisampleRenderTarget(xt),Mt.updateRenderTargetMipmap(xt),We.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ce=0,Re=z.length;ce<Re;ce++){let ze=z[ce],{object:De,geometry:on,material:At,group:je}=ze;if(At.side===Li&&De.layers.test(J.layers)){let He=At.side;At.side=li,At.needsUpdate=!0,Rt(De,X,J,on,At,je),At.side=He,At.needsUpdate=!0,$t=!0}}$t===!0&&(Mt.updateMultisampleRenderTarget(xt),Mt.updateRenderTargetMipmap(xt))}U.setRenderTarget(Lt,It,Jt),U.setClearColor(ge,Wt),qt!==void 0&&(J.viewport=qt),U.toneMapping=Bt}function Tt(M,z,X){let J=z.isScene===!0?z.overrideMaterial:null;for(let B=0,xt=M.length;B<xt;B++){let Pt=M[B],{object:Lt,geometry:It,group:Jt}=Pt,Bt=Pt.material;Bt.allowOverride===!0&&J!==null&&(Bt=J),Lt.layers.test(X.layers)&&Rt(Lt,z,X,It,Bt,Jt)}}function Rt(M,z,X,J,B,xt){et!==null&&B.isNodeMaterial&&et.setObject(M,B),M.onBeforeRender(U,z,X,J,B,xt),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),B.onBeforeRender(U,z,X,J,M,xt),B.transparent===!0&&B.side===Li&&B.forceSinglePass===!1?(B.side=li,B.needsUpdate=!0,U.renderBufferDirect(X,z,J,B,M,xt),B.side=er,B.needsUpdate=!0,U.renderBufferDirect(X,z,J,B,M,xt),B.side=Li):U.renderBufferDirect(X,z,J,B,M,xt),M.onAfterRender(U,z,X,J,B,xt)}function Fs(M,z,X){z.isScene!==!0&&(z=ke);let J=ut.get(M),B=N.state.lights,xt=N.state.shadowsArray,Pt=B.state.version,Lt=ee.getParameters(M,B.state,xt,z,X,N.state.lightProbeGridArray),It=ee.getProgramCacheKey(Lt),Jt=J.programs;J.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,J.fog=z.fog;let Bt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;J.envMap=Vt.get(M.envMap||J.environment,Bt),J.envMapRotation=J.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,Jt===void 0&&(M.addEventListener("dispose",En),Jt=new Map,J.programs=Jt);let qt=Jt.get(It);if(qt!==void 0){if(J.currentProgram===qt&&J.lightsStateVersion===Pt)return W(M,Lt),qt}else Lt.uniforms=ee.getUniforms(M),et!==null&&M.isNodeMaterial&&et.build(M,X,Lt),M.onBeforeCompile(Lt,U),qt=ee.acquireProgram(Lt,It),Jt.set(It,qt),J.uniforms=Lt.uniforms;let $t=J.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&($t.clippingPlanes=_e.uniform),W(M,Lt),J.needsLights=dt(M),J.lightsStateVersion=Pt,J.needsLights&&($t.ambientLightColor.value=B.state.ambient,$t.lightProbe.value=B.state.probe,$t.sunLights.value=B.state.sun,$t.sunLightShadows.value=B.state.sunShadow,$t.directionalLights.value=B.state.directional,$t.directionalLightShadows.value=B.state.directionalShadow,$t.spotLights.value=B.state.spot,$t.spotLightShadows.value=B.state.spotShadow,$t.rectAreaLights.value=B.state.rectArea,$t.ltc_1.value=B.state.rectAreaLTC1,$t.ltc_2.value=B.state.rectAreaLTC2,$t.pointLights.value=B.state.point,$t.pointLightShadows.value=B.state.pointShadow,$t.hemisphereLights.value=B.state.hemi,$t.sunShadowMatrix.value=B.state.sunShadowMatrix,$t.sunShadowCascade.value=B.state.sunShadowCascade,$t.directionalShadowMatrix.value=B.state.directionalShadowMatrix,$t.spotLightMatrix.value=B.state.spotLightMatrix,$t.spotLightMap.value=B.state.spotLightMap,$t.pointShadowMatrix.value=B.state.pointShadowMatrix),J.lightProbeGrid=N.state.lightProbeGridArray.length>0,J.currentProgram=qt,J.uniformsList=null,qt}function A(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=Mo.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function W(M,z){let X=ut.get(M);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function k(M,z){if(M.length===0)return null;if(M.length===1)return M[0].texture!==null?M[0]:null;R.setFromMatrixPosition(z.matrixWorld);for(let X=0,J=M.length;X<J;X++){let B=M[X];if(B.texture!==null&&B.boundingBox.containsPoint(R))return B}return null}function q(M,z,X,J,B){z.isScene!==!0&&(z=ke),Mt.resetTextureUnits();let xt=z.fog,Pt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?z.environment:null,Lt=ht===null?U.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ze.workingColorSpace,It=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Jt=Vt.get(J.envMap||Pt,It),Bt=J.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qt=!!X.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),$t=!!X.morphAttributes.position,ce=!!X.morphAttributes.normal,Re=!!X.morphAttributes.color,ze=Xi;J.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ze=U.toneMapping);let De=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,on=De!==void 0?De.length:0,At=ut.get(J),je=N.state.lights;if(Qt===!0&&(vt===!0||M!==ot)){let tn=M===ot&&J.id===tt;_e.setState(J,M,tn)}let He=!1;J.version===At.__version?(At.needsLights&&At.lightsStateVersion!==je.state.version||At.outputColorSpace!==Lt||B.isBatchedMesh&&At.batching===!1||!B.isBatchedMesh&&At.batching===!0||B.isBatchedMesh&&At.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&At.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&At.instancing===!1||!B.isInstancedMesh&&At.instancing===!0||B.isSkinnedMesh&&At.skinning===!1||!B.isSkinnedMesh&&At.skinning===!0||B.isInstancedMesh&&At.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&At.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&At.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&At.instancingMorph===!1&&B.morphTexture!==null||At.envMap!==Jt||J.fog===!0&&At.fog!==xt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==_e.numPlanes||At.numIntersection!==_e.numIntersection)||At.vertexAlphas!==Bt||At.vertexTangents!==qt||At.morphTargets!==$t||At.morphNormals!==ce||At.morphColors!==Re||At.toneMapping!==ze||At.morphTargetsCount!==on||!!At.lightProbeGrid!=N.state.lightProbeGridArray.length>0)&&(He=!0):(He=!0,At.__version=J.version);let xn=At.currentProgram;He===!0&&(xn=Fs(J,z,B),et&&J.isNodeMaterial&&et.onUpdateProgram(J,xn,At));let _n=!1,Ln=!1,Yn=!1,de=xn.getUniforms(),pn=At.uniforms;if(S.useProgram(xn.program)&&(_n=!0,Ln=!0,Yn=!0),J.id!==tt&&(tt=J.id,Ln=!0),At.needsLights){let tn=k(N.state.lightProbeGridArray,B);At.lightProbeGrid!==tn&&(At.lightProbeGrid=tn,Ln=!0)}if(_n||ot!==M){S.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),de.setValue(K,"projectionMatrix",M.projectionMatrix),de.setValue(K,"viewMatrix",M.matrixWorldInverse);let xi=de.map.cameraPosition;xi!==void 0&&xi.setValue(K,re.setFromMatrixPosition(M.matrixWorld)),V.logarithmicDepthBuffer&&de.setValue(K,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&de.setValue(K,"isOrthographic",M.isOrthographicCamera===!0),ot!==M&&(ot=M,Ln=!0,Yn=!0)}if(At.needsLights&&(je.state.sunShadowMap.length>0&&de.setValue(K,"sunShadowMap",je.state.sunShadowMap,Mt),je.state.directionalShadowMap.length>0&&de.setValue(K,"directionalShadowMap",je.state.directionalShadowMap,Mt),je.state.spotShadowMap.length>0&&de.setValue(K,"spotShadowMap",je.state.spotShadowMap,Mt),je.state.pointShadowMap.length>0&&de.setValue(K,"pointShadowMap",je.state.pointShadowMap,Mt)),B.isSkinnedMesh){de.setOptional(K,B,"bindMatrix"),de.setOptional(K,B,"bindMatrixInverse");let tn=B.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),de.setValue(K,"boneTexture",tn.boneTexture,Mt))}B.isBatchedMesh&&(de.setOptional(K,B,"batchingTexture"),de.setValue(K,"batchingTexture",B._matricesTexture,Mt),de.setOptional(K,B,"batchingIdTexture"),de.setValue(K,"batchingIdTexture",B._indirectTexture,Mt),de.setOptional(K,B,"batchingColorTexture"),B._colorsTexture!==null&&de.setValue(K,"batchingColorTexture",B._colorsTexture,Mt));let ii=X.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&Q.update(B,X,xn),(Ln||At.receiveShadow!==B.receiveShadow)&&(At.receiveShadow=B.receiveShadow,de.setValue(K,"receiveShadow",B.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&z.environment!==null&&(pn.envMapIntensity.value=z.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=aw()),Ln){if(de.setValue(K,"toneMappingExposure",U.toneMappingExposure),At.needsLights&&F(pn,Yn),xt&&J.fog===!0&&fe.refreshFogUniforms(pn,xt),fe.refreshMaterialUniforms(pn,J,nt,rt,N.state.transmissionRenderTarget[M.id]),At.needsLights&&At.lightProbeGrid){let tn=At.lightProbeGrid;pn.probesSH.value=tn.texture,pn.probesMin.value.copy(tn.boundingBox.min),pn.probesMax.value.copy(tn.boundingBox.max),pn.probesResolution.value.copy(tn.resolution)}Mo.upload(K,A(At),pn,Mt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Mo.upload(K,A(At),pn,Mt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&de.setValue(K,"center",B.center),de.setValue(K,"modelViewMatrix",B.modelViewMatrix),de.setValue(K,"normalMatrix",B.normalMatrix),de.setValue(K,"modelMatrix",B.matrixWorld),J.uniformsGroups!==void 0){let tn=J.uniformsGroups;for(let xi=0,Oi=tn.length;xi<Oi;xi++){let yt=tn[xi];Nt.update(yt,xn),Nt.bind(yt,xn)}}return xn}function F(M,z){M.ambientLightColor.needsUpdate=z,M.lightProbe.needsUpdate=z,M.sunLights.needsUpdate=z,M.sunLightShadows.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function dt(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return _t},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(M,z,X){let J=ut.get(M);J.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ut.get(M.texture).__webglTexture=z,ut.get(M.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:X,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,z){let X=ut.get(M);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(M,z=0,X=0){ht=M,_t=z,j=X;let J=null,B=!1,xt=!1;if(M){let Lt=ut.get(M);if(Lt.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(K.FRAMEBUFFER,Lt.__webglFramebuffer),gt.copy(M.viewport),Dt.copy(M.scissor),zt=M.scissorTest,S.viewport(gt),S.scissor(Dt),S.setScissorTest(zt),tt=-1;return}else if(Lt.__webglFramebuffer===void 0)Mt.setupRenderTarget(M);else if(Lt.__hasExternalTextures)Mt.rebindTextures(M,ut.get(M.texture).__webglTexture,ut.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Bt=M.depthTexture;if(Lt.__boundDepthTexture!==Bt){if(Bt!==null&&ut.has(Bt)&&(M.width!==Bt.image.width||M.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(M)}}let It=M.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(xt=!0);let Jt=ut.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Jt[z])?J=Jt[z][X]:J=Jt[z],B=!0):M.samples>0&&Mt.useMultisampledRTT(M)===!1?J=ut.get(M).__webglMultisampledFramebuffer:Array.isArray(Jt)?J=Jt[X]:J=Jt,gt.copy(M.viewport),Dt.copy(M.scissor),zt=M.scissorTest}else gt.copy(ft).multiplyScalar(nt).floor(),Dt.copy(te).multiplyScalar(nt).floor(),zt=me;if(X!==0&&(J=it),S.bindFramebuffer(K.FRAMEBUFFER,J)&&S.drawBuffers(M,J),S.viewport(gt),S.scissor(Dt),S.setScissorTest(zt),B){let Lt=ut.get(M.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+z,Lt.__webglTexture,X)}else if(xt){let Lt=z;for(let It=0;It<M.textures.length;It++){let Jt=ut.get(M.textures[It]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+It,Jt.__webglTexture,X,Lt)}}else if(M!==null&&X!==0){let Lt=ut.get(M.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Lt.__webglTexture,X)}tt=-1};function Ot(M){let z=ut.get(M);return(z.__readFormat!==M.format||z.__readType!==M.type)&&(z.__readFormat=M.format,z.__readType=M.type,z.__formatReadable=V.textureFormatReadable(M.format),z.__typeReadable=V.textureTypeReadable(M.type)),z}this.readRenderTargetPixels=function(M,z,X,J,B,xt,Pt,Lt=0){if(!(M&&M.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Pt!==void 0&&(It=It[Pt]),It){S.bindFramebuffer(K.FRAMEBUFFER,It);try{let Jt=M.textures[Lt],Bt=Jt.format,qt=Jt.type;M.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Lt);let $t=Ot(Jt);if($t.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-J&&X>=0&&X<=M.height-B&&K.readPixels(z,X,J,B,Zt.convert(Bt),Zt.convert(qt),xt)}finally{let Jt=ht!==null?ut.get(ht).__webglFramebuffer:null;S.bindFramebuffer(K.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(M,z,X,J,B,xt,Pt,Lt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Pt!==void 0&&(It=It[Pt]),It)if(z>=0&&z<=M.width-J&&X>=0&&X<=M.height-B){S.bindFramebuffer(K.FRAMEBUFFER,It);let Jt=M.textures[Lt],Bt=Jt.format,qt=Jt.type;M.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Lt);let $t=Ot(Jt);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,ce),K.bufferData(K.PIXEL_PACK_BUFFER,xt.byteLength,K.STREAM_READ),K.readPixels(z,X,J,B,Zt.convert(Bt),Zt.convert(qt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let Re=ht!==null?ut.get(ht).__webglFramebuffer:null;S.bindFramebuffer(K.FRAMEBUFFER,Re);let ze=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await q0(K,ze,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,ce),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,xt),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(ce),K.deleteSync(ze),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,z=null,X=0){let J=Math.pow(2,-X),B=Math.floor(M.image.width*J),xt=Math.floor(M.image.height*J),Pt=z!==null?z.x:0,Lt=z!==null?z.y:0;Mt.setTexture2D(M,0),K.copyTexSubImage2D(K.TEXTURE_2D,X,0,0,Pt,Lt,B,xt),S.unbindTexture()},this.copyTextureToTexture=function(M,z,X=null,J=null,B=0,xt=0){let Pt,Lt,It,Jt,Bt,qt,$t,ce,Re,ze=M.isCompressedTexture?M.mipmaps[xt]:M.image;if(X!==null)Pt=X.max.x-X.min.x,Lt=X.max.y-X.min.y,It=X.isBox3?X.max.z-X.min.z:1,Jt=X.min.x,Bt=X.min.y,qt=X.isBox3?X.min.z:0;else{let pn=Math.pow(2,-B);Pt=Math.floor(ze.width*pn),Lt=Math.floor(ze.height*pn),M.isDataArrayTexture?It=ze.depth:M.isData3DTexture?It=Math.floor(ze.depth*pn):It=1,Jt=0,Bt=0,qt=0}J!==null?($t=J.x,ce=J.y,Re=J.z):($t=0,ce=0,Re=0);let De=Zt.convert(z.format),on=Zt.convert(z.type),At;z.isData3DTexture?(Mt.setTexture3D(z,0),At=K.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Mt.setTexture2DArray(z,0),At=K.TEXTURE_2D_ARRAY):(Mt.setTexture2D(z,0),At=K.TEXTURE_2D),S.activeTexture(K.TEXTURE0),S.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,z.flipY),S.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),S.pixelStorei(K.UNPACK_ALIGNMENT,z.unpackAlignment);let je=S.getParameter(K.UNPACK_ROW_LENGTH),He=S.getParameter(K.UNPACK_IMAGE_HEIGHT),xn=S.getParameter(K.UNPACK_SKIP_PIXELS),_n=S.getParameter(K.UNPACK_SKIP_ROWS),Ln=S.getParameter(K.UNPACK_SKIP_IMAGES);S.pixelStorei(K.UNPACK_ROW_LENGTH,ze.width),S.pixelStorei(K.UNPACK_IMAGE_HEIGHT,ze.height),S.pixelStorei(K.UNPACK_SKIP_PIXELS,Jt),S.pixelStorei(K.UNPACK_SKIP_ROWS,Bt),S.pixelStorei(K.UNPACK_SKIP_IMAGES,qt);let Yn=M.isDataArrayTexture||M.isData3DTexture,de=z.isDataArrayTexture||z.isData3DTexture;if(M.isDepthTexture){let pn=ut.get(M),ii=ut.get(z),tn=ut.get(pn.__renderTarget),xi=ut.get(ii.__renderTarget);S.bindFramebuffer(K.READ_FRAMEBUFFER,tn.__webglFramebuffer),S.bindFramebuffer(K.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let Oi=0;Oi<It;Oi++)Yn&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ut.get(M).__webglTexture,B,qt+Oi),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ut.get(z).__webglTexture,xt,Re+Oi)),K.blitFramebuffer(Jt,Bt,Pt,Lt,$t,ce,Pt,Lt,K.DEPTH_BUFFER_BIT,K.NEAREST);S.bindFramebuffer(K.READ_FRAMEBUFFER,null),S.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(B!==0||M.isRenderTargetTexture||ut.has(M)){let pn=ut.get(M),ii=ut.get(z);S.bindFramebuffer(K.READ_FRAMEBUFFER,Y),S.bindFramebuffer(K.DRAW_FRAMEBUFFER,lt);for(let tn=0;tn<It;tn++)Yn?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,pn.__webglTexture,B,qt+tn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,pn.__webglTexture,B),de?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ii.__webglTexture,xt,Re+tn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,ii.__webglTexture,xt),B!==0?K.blitFramebuffer(Jt,Bt,Pt,Lt,$t,ce,Pt,Lt,K.COLOR_BUFFER_BIT,K.NEAREST):de?K.copyTexSubImage3D(At,xt,$t,ce,Re+tn,Jt,Bt,Pt,Lt):K.copyTexSubImage2D(At,xt,$t,ce,Jt,Bt,Pt,Lt);S.bindFramebuffer(K.READ_FRAMEBUFFER,null),S.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else de?M.isDataTexture||M.isData3DTexture?K.texSubImage3D(At,xt,$t,ce,Re,Pt,Lt,It,De,on,ze.data):z.isCompressedArrayTexture?K.compressedTexSubImage3D(At,xt,$t,ce,Re,Pt,Lt,It,De,ze.data):K.texSubImage3D(At,xt,$t,ce,Re,Pt,Lt,It,De,on,ze):M.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,xt,$t,ce,Pt,Lt,De,on,ze.data):M.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,xt,$t,ce,ze.width,ze.height,De,ze.data):K.texSubImage2D(K.TEXTURE_2D,xt,$t,ce,Pt,Lt,De,on,ze);S.pixelStorei(K.UNPACK_ROW_LENGTH,je),S.pixelStorei(K.UNPACK_IMAGE_HEIGHT,He),S.pixelStorei(K.UNPACK_SKIP_PIXELS,xn),S.pixelStorei(K.UNPACK_SKIP_ROWS,_n),S.pixelStorei(K.UNPACK_SKIP_IMAGES,Ln),xt===0&&z.generateMipmaps&&K.generateMipmap(At),S.unbindTexture()},this.initRenderTarget=function(M){ut.get(M).__webglFramebuffer===void 0&&Mt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Mt.setTextureCube(M,0):M.isData3DTexture?Mt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Mt.setTexture2DArray(M,0):Mt.setTexture2D(M,0),S.unbindTexture()},this.resetState=function(){_t=0,j=0,ht=null,S.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ze._getUnpackColorSpace()}};var lw=["top","side","bottom"],cw={slab_bottom:1,slab_top:1,stairs:1},Tg=[[0,.5,0,1,1,.5],[.5,.5,0,1,1,1],[0,.5,.5,1,1,1],[0,.5,0,.5,1,1]];function uw(n){return!n||!n.shape?null:n.shape==="slab_bottom"?[[0,0,0,1,.5,1]]:n.shape==="slab_top"?[[0,.5,0,1,1,1]]:n.shape==="stairs"?[[0,0,0,1,.5,1],Tg[n.facing|0]]:n.shape==="pole"?[[.32,0,.32,.68,1,.68]]:null}function Rg(n){let t=n&&n.blocks||[],e=n&&n.items||[],i=new Array(256).fill(null),s=Object.create(null),r=[];for(let C of t){if(!C||typeof C.id!="string")throw new Error("block without id");if(!Number.isInteger(C.n)||C.n<0||C.n>255)throw new Error("bad n for "+C.id);if(i[C.n])throw new Error("duplicate n "+C.n+" ("+C.id+")");if(s[C.id])throw new Error("duplicate id "+C.id);let U=C.colors||{},G=Object.assign({solid:!0,transparent:!1,liquid:!1,emissive:!1,hardness:1,drops:"self",buy:null,maxStack:64,pattern:"plain",kind:"block"},C);if(G.placeable=G.n!==0&&!G.liquid,G.colors={top:U.top||"#888888",side:U.side||U.top||"#888888",bottom:U.bottom||U.top||"#888888"},G.opaque=G.solid&&!G.transparent&&!G.cutout&&!cw[G.shape],G.tile={},G.tileOf&&s[G.tileOf])G.tile=Object.assign({},s[G.tileOf].tile);else if(G.n!==0){let et={};for(let it of lw){let Y=G.colors[it]+"|"+(G.pattern==="grass"||G.pattern==="log"||G.pattern==="lamp"||G.pattern==="table"||G.pattern==="stele"||G.pattern==="torch"||G.pattern==="bed"||G.pattern==="snow"||G.pattern==="lantern"||G.pattern==="bookshelf"||G.pattern==="hay"||G.pattern==="barrel"||G.pattern==="chest"||G.pattern==="farmland"?it:"");et[Y]===void 0&&(et[Y]=r.length,r.push({block:G.id,face:it,color:G.colors[it],pattern:G.pattern,accent:G.accent||null,top:G.colors.top})),G.tile[it]=et[Y]}}i[G.n]=G,s[G.id]=G}if(!s.air)throw new Error("registry needs air");for(let C of e){if(s[C.id])throw new Error("duplicate id "+C.id);s[C.id]=Object.assign({kind:"item",placeable:!1,maxStack:64,buy:null},C)}for(let C in s){let U=s[C].drops;if(U&&U!=="self"&&!s[U])throw new Error(C+" drops unknown "+U)}let o=C=>(typeof C=="number"?i[C]:s[C])||null,a=new Uint8Array(256),h=new Uint8Array(256),c=new Uint8Array(256),p=new Uint8Array(256),f=new Uint8Array(256),d=new Uint8Array(256),g={torch:1,cross:2,small:3,carpet:4,slab_bottom:5,slab_top:6,stairs:7,ramp:8,pole:9},v=new Uint8Array(256),m=new Array(256).fill(null),_=new Uint8Array(256),x=new Uint8Array(256),T=new Uint8Array(256),O=new Uint8Array(256),R=new Uint8Array(256),L=new Int16Array(256).fill(-1),N=new Int16Array(256).fill(-1),D=new Int16Array(256).fill(-1);i.forEach((C,U)=>{C&&(_[U]=C.solid?1:0,x[U]=C.opaque?1:0,T[U]=C.transparent?1:0,O[U]=C.emissive?1:0,R[U]=C.liquid?1:0,a[U]=C.light!=null?C.light:C.emissive?15:0,h[U]=C.liquid?2:0,c[U]=g[C.shape]||0,p[U]=C.cutout?1:0,f[U]=+C.climbable||0,d[U]=C.plant?1:0,v[U]=C.facing|0,C.solid&&(m[U]=uw(C)),U&&(L[U]=C.tile.top,N[U]=C.tile.side,D[U]=C.tile.bottom))});let E=(n&&n.blueprints||[]).map(C=>Object.assign({kind:"blueprint"},C));return{blocks:i.filter(Boolean),items:e.map(C=>s[C.id]),blueprints:E,tiles:r,get:o,toolOf:C=>{let U=C&&s[C];return U&&U.kind==="item"&&U.tool&&typeof U.tool=="object"?U.tool:null},num:C=>{let U=s[C];if(!U||U.kind!=="block")throw new Error("no block "+C);return U.n},name:C=>{let U=o(C);return U?U.name_zh:String(C)},maxStack:C=>{let U=s[C];return U?U.maxStack:64},dropOf:C=>{let U=i[C];return!U||!U.drops?null:U.drops==="self"?U.id:U.drops},breakTime:C=>{let U=i[C];return!U||U.hardness<0?1/0:.25+U.hardness*.55},flat:{solid:_,opaque:x,trans:T,emit:O,liquid:R,tileTop:L,tileSide:N,tileBottom:D,lightEmit:a,attn:h,shape:c,cutout:p,climb:f,plant:d,facing:v,boxes:m}}}var Ps=n=>Math.floor(n/16);var Ve=(n,t,e)=>(t*16+e)*16+n;var gs=(n,t)=>n+","+t,Cg=n=>n.split(",").map(Number);function id(n,t,e){if(n=Math.floor(n),t=Math.floor(t),e=Math.floor(e),t<0||t>=64)return null;let i=Ps(n),s=Ps(e);return{cx:i,cz:s,i:Ve(n-i*16,t,e-s*16)}}function Ig(n,t,e){let i=[];for(let s=-e;s<=e;s++)for(let r=-e;r<=e;r++){let o=r*r+s*s;o<=e*e+e&&i.push({cx:n+r,cz:t+s,d2:o})}return i.sort((s,r)=>s.d2-r.d2)}function ci(n,t,e,i){let s=(n|0)^Math.imul(t|0,668265261)^Math.imul(e|0,374761393)^Math.imul(i|0,2654435761);return s=Math.imul(s^s>>>15,2246822507),s=Math.imul(s^s>>>13,3266489909),s^=s>>>16,(s>>>0)/4294967296}var or=(n,t,e)=>ci(n,t,0,e);function hw(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var sd=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],fw=.5*(Math.sqrt(3)-1),Ua=(3-Math.sqrt(3))/6;function ji(n){let t=hw(n),e=new Uint8Array(256);for(let s=0;s<256;s++)e[s]=s;for(let s=255;s>0;s--){let r=Math.floor(t()*(s+1)),o=e[s];e[s]=e[r],e[r]=o}let i=new Uint8Array(512);for(let s=0;s<512;s++)i[s]=e[s&255];return function(s,r){let o=(s+r)*fw,a=Math.floor(s+o),h=Math.floor(r+o),c=(a+h)*Ua,p=s-(a-c),f=r-(h-c),d=p>f?1:0,g=1-d,v=p-d+Ua,m=f-g+Ua,_=p-1+2*Ua,x=f-1+2*Ua,T=a&255,O=h&255,R=0,L,N;return L=.5-p*p-f*f,L>0&&(N=sd[i[T+i[O]]&7],L*=L,R+=L*L*(N[0]*p+N[1]*f)),L=.5-v*v-m*m,L>0&&(N=sd[i[T+d+i[O+g]]&7],L*=L,R+=L*L*(N[0]*v+N[1]*m)),L=.5-_*_-x*x,L>0&&(N=sd[i[T+1+i[O+1]]&7],L*=L,R+=L*L*(N[0]*_+N[1]*x)),70*R}}function Ls(n,t,e,i){let s=1,r=1,o=0,a=0;for(let h=0;h<i;h++)o+=s*n(t*r,e*r),a+=s,s*=.5,r*=2;return o/a}function rd(n){let t=e=>e*e*(3-2*e);return function(e,i,s){let r=Math.floor(e),o=Math.floor(i),a=Math.floor(s),h=t(e-r),c=t(i-o),p=t(s-a),f=(g,v,m)=>ci(n,r+g,o+v,a+m),d=(g,v,m)=>g+(v-g)*m;return d(d(d(f(0,0,0),f(1,0,0),h),d(f(0,1,0),f(1,1,0),h),c),d(d(f(0,0,1),f(1,0,1),h),d(f(0,1,1),f(1,1,1),h),c),p)}}var wo=160,Zi=18,od=[[0,1],[-1,0],[0,-1],[1,0]];function Pg(n,t,e,i,s){return s===1?[i-1-t,n]:s===2?[e-1-n,i-1-t]:s===3?[t,e-1-n]:[n,t]}var dw=(n,t,e)=>e&1?[t,n]:[n,t];function Lg(n,t,e){let i=new Map,s=t.SEA,r=e&&e.templates||{};function o(h,c){let p=h+","+c;if(i.has(p))return i.get(p);let f=null,d=g=>ci(n+909,h,g,c);if(d(0)<.45&&e&&e.houses&&e.houses.length){let g=Math.floor((h+.2+d(1)*.6)*wo),v=Math.floor((c+.2+d(2)*.6)*wo),m=t.biomeOf(g,v),_=t.height(g,v),x=(m==="plains"||m==="desert")&&Math.hypot(g,v)>110;if(x&&_>s+1)for(let T=0;T<16&&x;T++)for(let O of[7,14]){let R=t.height(g+Math.round(Math.cos(T*.39)*O),v+Math.round(Math.sin(T*.39)*O));(Math.abs(R-_)>3||R<=s)&&(x=!1)}else x=!1;if(x){let T=[],O=[],R=3+Math.floor(d(3)*4),L=(N,D,E,C)=>{let U=r[N];if(!U)return null;let[G,et]=dw(U.size[0],U.size[2],C),it={tpl:N,rot:C,x0:D-(G>>1),z0:E-(et>>1),y:_,w:G,d:et,h:U.size[1]};return T.push(it),it};L("well",g,v,0),L("lamp_post",g+3,v+3,0),L("lamp_post",g-3,v-3,0);for(let N=0;N<R;N++){let D=N/R*Math.PI*2+d(10+N)*.5,E=9+d(20+N)*3,C=g+Math.round(Math.cos(D)*E),U=v+Math.round(Math.sin(D)*E),G=g-C,et=v-U,it=0,Y=-1/0;od.forEach((gt,Dt)=>{let zt=gt[0]*G+gt[1]*et;zt>Y&&(Y=zt,it=Dt)});let lt=e.houses[Math.floor(d(30+N)*e.houses.length)],_t=L(lt,C,U,it);if(!_t)continue;let j=r[lt],[ht,tt]=Pg(j.door[0],j.door[1],j.size[0],j.size[2],it),ot={x:_t.x0+ht+od[it][0],z:_t.z0+tt+od[it][1]};O.push({ax:g,az:v,bx:ot.x,bz:ot.z})}f={id:p,x:g,z:v,y:_,biome:m,structures:T,paths:O,villagers:2+Math.floor(d(4)*3)}}}return i.set(p,f),f}function a(h,c,p,f){let d=[];for(let g=Math.floor((c-Zi)/wo);g<=Math.floor((f+Zi)/wo);g++)for(let v=Math.floor((h-Zi)/wo);v<=Math.floor((p+Zi)/wo);v++){let m=o(v,g);m&&m.x+Zi>=h&&m.x-Zi<=p&&m.z+Zi>=c&&m.z-Zi<=f&&d.push(m)}return d}return{plan:o,around:a,chunk:(h,c)=>a(h*16,c*16,h*16+16-1,c*16+16-1)}}function Dg(n,t,e,i,s,r,o){let a=t*16,h=e*16,c=(v,m)=>v>=a&&v<a+16&&m>=h&&m<h+16,p=i.biome==="desert",f=p?s.desert||{}:{},d=v=>{let m=s.palette[v];if(!m)return null;let _=f[m]||m;return r.byId(_)},g=p?r.byId("sandstone"):r.byId("cobblestone");for(let v of i.paths){let m=Math.max(Math.abs(v.bx-v.ax),Math.abs(v.bz-v.az));for(let _=0;_<=m;_++){let x=Math.round(v.ax+(v.bx-v.ax)*_/m),T=Math.round(v.az+(v.bz-v.az)*_/m);if(!c(x,T))continue;let O=o.height(x,T),R=Ve(x-a,O,T-h);n[R]&&n[R]!==r.water&&(n[R]=r.path);for(let L=O+1;L<Math.min(64,O+4);L++){let N=Ve(x-a,L,T-h);(n[N]===r.leaves||n[N]===r.log||L===O+1)&&(n[N]=0)}}}for(let v of i.structures){let m=s.templates[v.tpl];if(!m)continue;let[_,,x]=m.size;for(let T=0;T<x;T++)for(let O=0;O<_;O++){let[R,L]=Pg(O,T,_,x,v.rot),N=v.x0+R,D=v.z0+L;if(!c(N,D))continue;let E=N-a,C=D-h;for(let U=v.y-1;U>Math.max(0,v.y-8);U--){let G=Ve(E,U,C);if(n[G]&&n[G]!==r.water)break;n[G]=g}for(let U=v.y+m.size[1];U<Math.min(64,v.y+m.size[1]+3);U++)n[Ve(E,U,C)]=0;m.layers.forEach((U,G)=>{let et=(U[T]||"")[O];if(!et||et===" ")return;let it=v.y+G;it>=64||(n[Ve(E,it,C)]=et==="."?0:d(et)||0)})}}}var ar=192;function Ng(n,t,e){let i=e&&e.ruins,s=new Map;function r(a,h){let c=a+","+h;if(s.has(c))return s.get(c);let p=null;if(i){let f=v=>or(n+9001+v*31,a,h),d=a*ar+24+Math.floor(f(2)*(ar-48)),g=h*ar+24+Math.floor(f(3)*(ar-48));if(f(1)<i.chance&&Math.hypot(d,g)>140){let v=i.byBiome[t.biomeOf(d,g)],m=Array.isArray(v)?v[Math.floor(f(4)*v.length)]:v,_=m&&i.templates[m];if(_&&!(t.villages&&t.villages.around(d-40,g-40,d+40,g+40).length)){let x=_.layers[0][0].length,T=_.layers[0].length;p={id:c,kind:m,x:d-(x>>1),z:g-(T>>1),y:t.height(d,g)+(_.yoff||0),w:x,d:T,h:_.layers.length}}}}return s.set(c,p),p}function o(a,h,c,p){let f=[];for(let d=Math.floor((h-32)/ar);d<=Math.floor((p+32)/ar);d++)for(let g=Math.floor((a-32)/ar);g<=Math.floor((c+32)/ar);g++){let v=r(g,d);v&&v.x<=c&&v.x+v.w>a&&v.z<=p&&v.z+v.d>h&&f.push(v)}return f}return{around:o,chunk:(a,h)=>o(a*16,h*16,a*16+16-1,h*16+16-1),at:(a,h)=>o(Math.floor(a),Math.floor(h),Math.floor(a),Math.floor(h))[0]||null}}function Ug(n,t,e,i,s,r){let o=s.ruins.templates[i.kind],a=s.ruins.palette,h=t*16,c=e*16,p=o.foundation?r(o.foundation):0,f=r("water");o.layers.forEach((d,g)=>d.forEach((v,m)=>{for(let _=0;_<v.length;_++){let x=v[_];if(x===" ")continue;let T=i.x+_-h,O=i.z+m-c,R=i.y+g;if(!(T<0||T>=16||O<0||O>=16||R<=0||R>=64)&&(n[Ve(T,R,O)]=x==="."?0:r(a[x]),g===0&&p))for(let L=R-1,N=0;L>0&&N<8;L--,N++){let D=n[Ve(T,L,O)];if(D&&D!==f)break;n[Ve(T,L,O)]=p}}}))}function kg(n,t,e){let i=(Math.imul(n,73856093)^Math.imul(t,19349663)^Math.imul(e,83492791))>>>0||1;return()=>{i=i+1831565813>>>0;let s=i;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function Fg(n,t,e,i){let s=n.createInventory(27);for(let r of t||[])if(e()<r.p){let o=r.min+Math.floor(e()*(r.max-r.min+1));if(o>0){let a;do a=Math.floor(e()*27);while(s.slots[a]&&s.slots.some(h=>!h));s.slots[a]||(s.slots[a]={id:r.id,count:Math.min(o,i?i(r.id):64)})}}return s}var gi=24;var zg={shadow:"\u6697\u5F71\u754C",ocean:"\u6D77\u6D0B",plains:"\u8349\u539F",forest:"\u68EE\u6797",desert:"\u6C99\u6F20",snow:"\u96EA\u5730",bamboo:"\u7AF9\u6797",snowfield:"\u96EA\u539F"},mw=-.5,gw=400,Og=[{ore:"coal",y0:5,y1:55,count:12,chance:1,size:7},{ore:"iron",y0:4,y1:40,count:8,chance:1,size:5},{ore:"gold",y0:3,y1:24,count:3,chance:.8,size:4},{ore:"diamond",y0:2,y1:13,count:2,chance:.6,size:3},{ore:"dark",y0:2,y1:11,count:2,chance:.5,size:3}],Ao=112;function Bg(n,t,e){let i=j=>t.num(j),s=j=>{try{return i(j)}catch{return 0}},r={air:0,grass:i("grass"),dirt:i("dirt"),stone:i("stone"),sand:i("sand"),water:i("water"),log:i("log"),leaves:i("leaves"),coal:i("coal_ore"),iron:i("iron_ore"),ruby:i("ruby_ore"),gold:i("gold_ore"),diamond:i("diamond_ore"),bedrock:i("bedrock"),stele:i("stele")};Object.assign(r,{portal:s("portal_forest"),sandstone:s("sandstone")||r.stone,cactus:s("cactus"),snow:s("snow")||r.grass,ice:s("ice")||r.water,slog:s("spruce_log")||r.log,sleaves:s("spruce_leaves")||r.leaves}),r.path=s("path")||r.dirt,r.byId=s,r.dark=s("dark_crystal_ore")||r.stone;let o=["flower_rose","flower_marigold","flower_dandelion","flower_hydrangea","flower_cornflower","flower_lavender","flower_peony"].map(s).filter(Boolean);Object.assign(r,{bamboo:s("bamboo"),tallgrass:s("tallgrass"),fern:s("fern"),deadbush:s("deadbush"),mushR:s("mushroom_red"),mushB:s("mushroom_brown")});let a=ji(n),h=ji(n+101),c=ji(n+202),p=ji(n+303),f=ji(n+404),d=ji(n+909);r.snowb=s("snow_block")||r.snow;let g=rd(n+505),v=rd(n+606);function m(j,ht){let tt=Ls(a,j/190,ht/190,3),ot=Ls(h,j/55,ht/55,4),gt=Math.max(0,Ls(c,j/130,ht/130,2)-.1),Dt=27+tt*9+ot*6+gt*gt*75;return Math.max(4,Math.min(54,Math.floor(Dt)))}let _=ji(n+808);function x(j,ht){let tt=m(j,ht),ot=Ls(_,j/900,ht/900,2),gt=Math.min(1,Math.max(0,(Math.hypot(j,ht)-240)/80)),Dt=Math.min(1,Math.max(0,(-.18-ot)/.17)),zt=Dt*Dt*(3-2*Dt)*gt;return zt>0&&(tt=Math.round(tt*(1-zt)+(gi-14)*zt)),tt<gi-1?Math.max(3,Math.floor(gi-1-(gi-1-tt)*1.8)):tt}function T(j,ht){let tt=(or(n+3,j,ht)-.5)*.025;return{t:Ls(p,j/420,ht/420,2)+tt,u:Ls(f,j/380,ht/380,2)-tt}}function O(j,ht,tt=x(j,ht)){if(tt<gi-1)return"ocean";let{t:ot,u:gt}=T(j,ht);return ot<-.3?ot<mw&&Math.hypot(j-R,ht-L)>gw?"snowfield":"snow":ot>.28&&gt<.05?"desert":gt>.12?ot>.25&&gt>.3&&Math.hypot(j-R,ht-L)>200?"bamboo":"forest":"plains"}let R=0,L=0,N=null;function D(){if(N)return N;let j=(ht,tt)=>{let ot=x(ht,tt);return ot>=gi+2&&Math.abs(x(ht+1,tt)-ot)<2&&Math.abs(x(ht,tt+1)-ot)<2};for(let ht=0;ht<400;ht+=2)for(let tt=0;tt<Math.max(1,ht*2);tt++){let ot=tt/Math.max(1,ht*2)*Math.PI*2,gt=Math.round(Math.cos(ot)*ht),Dt=Math.round(Math.sin(ot)*ht);if(j(gt,Dt)&&j(gt+3,Dt+2))return N={x:gt+.5,y:x(gt,Dt)+1,z:Dt+.5,stele:{x:gt+3,y:x(gt+3,Dt+2)+1,z:Dt+2},portal:{x:gt-3,y:Math.max(gi+1,x(gt-3,Dt+2))+1,z:Dt+2}},N}return N={x:.5,y:60,z:.5,stele:{x:3,y:58,z:2}},N}function E(j,ht){let tt=[],ot=j*16,gt=ht*16,Dt=Math.floor((ot-80)/Ao),zt=Math.floor((ot+16+80)/Ao),ge=Math.floor((gt-80)/Ao),Wt=Math.floor((gt+16+80)/Ao);for(let he=ge;he<=Wt;he++)for(let rt=Dt;rt<=zt;rt++){let nt=me=>ci(n+707,rt,me,he);if(nt(0)>.25)continue;let pt=(rt+nt(1))*Ao,wt=(he+nt(2))*Ao,ft=nt(3)*Math.PI,te=40+nt(4)*30;tt.push({ax:pt-Math.cos(ft)*te/2,az:wt-Math.sin(ft)*te/2,dx:Math.cos(ft)*te,dz:Math.sin(ft)*te,len:te,floor:7+Math.floor(nt(5)*6),w:1.6+nt(6)*1.2})}return tt}function C(j,ht){let tt=new Uint8Array(16384),ot=j*16,gt=ht*16,Dt=18,zt=new Int16Array(Dt*Dt);for(let pt=-1;pt<=16;pt++)for(let wt=-1;wt<=16;wt++)zt[(pt+1)*Dt+wt+1]=x(ot+wt,gt+pt);let ge=D(),Wt=new Array(256);for(let pt=0;pt<16;pt++)for(let wt=0;wt<16;wt++){let ft=ot+wt,te=gt+pt,me=zt[(pt+1)*Dt+wt+1],ue=Math.max(Math.abs(zt[(pt+1)*Dt+wt]-me),Math.abs(zt[(pt+1)*Dt+wt+2]-me),Math.abs(zt[pt*Dt+wt+1]-me),Math.abs(zt[(pt+2)*Dt+wt+1]-me))>=3,Qt=Wt[pt*16+wt]=O(ft,te,me),vt=me<=gi+1,Ht,re;Qt==="ocean"||vt||Qt==="desert"?(Ht=r.sand,re=r.sand):ue?(Ht=r.stone,re=r.stone):Qt==="snow"?(Ht=r.snow,re=r.dirt):Qt==="snowfield"?(Ht=d(ft/18,te/18)>.42?r.ice:r.snowb,re=r.snowb):(Ht=r.grass,re=r.dirt);for(let Ae=0;Ae<=me;Ae++){let ke;if(Ae===0?ke=r.bedrock:Ae===me?ke=Ht:Ae>=me-3?ke=re:Qt==="desert"&&Ae>=me-7?ke=r.sandstone:ke=r.stone,ke===r.stone&&ue&&Ae>=me-4){let Se=ci(n,ft,Ae,te);Se<.06?ke=r.coal:Se<.09?ke=r.iron:Se<.096&&(ke=r.ruby)}tt[Ve(wt,Ae,pt)]=ke}for(let Ae=me+1;Ae<=gi;Ae++)tt[Ve(wt,Ae,pt)]=Ae===gi&&(Qt==="snow"||Qt==="snowfield")?r.ice:r.water}U(tt,j,ht,zt,Dt);for(let pt=0;pt<Og.length;pt++){let wt=Og[pt],ft=r[wt.ore];for(let te=0;te<wt.count;te++){let me=Ht=>ci(n+31*pt+Ht,j*977+te,Ht,ht*131+te);if(me(9)>wt.chance)continue;let ue=Math.floor(me(1)*16),Qt=wt.y0+Math.floor(me(2)*(wt.y1-wt.y0)),vt=Math.floor(me(3)*16);for(let Ht=0;Ht<wt.size;Ht++){ue>=0&&ue<16&&vt>=0&&vt<16&&Qt>0&&Qt<64&&tt[Ve(ue,Qt,vt)]===r.stone&&(tt[Ve(ue,Qt,vt)]=ft);let re=Math.floor(me(10+Ht)*6);re===0?ue++:re===1?ue--:re===2?Qt++:re===3?Qt--:re===4?vt++:vt--}}}let he=e?lt.chunk(j,ht):[];G(tt,j,ht,zt,Dt,Wt,ge,he);for(let pt of he)Dg(tt,j,ht,pt,e,r,Y);if(_t)for(let pt of _t.chunk(j,ht))Ug(tt,j,ht,pt,e,r.byId);let rt=ge.stele;if(Math.floor(rt.x/16)===j&&Math.floor(rt.z/16)===ht){let pt=rt.x-ot,wt=rt.z-gt;tt[Ve(pt,rt.y,wt)]=r.stele,tt[Ve(pt,rt.y+1,wt)]=r.stele}let nt=ge.portal;if(r.portal&&nt&&Math.floor(nt.x/16)===j&&Math.floor(nt.z/16)===ht){let pt=nt.x-ot,wt=nt.z-gt;for(let ft=Math.max(1,nt.y-3);ft<nt.y;ft++)(!tt[Ve(pt,ft,wt)]||tt[Ve(pt,ft,wt)]===r.water)&&(tt[Ve(pt,ft,wt)]=r.stone);tt[Ve(pt,nt.y,wt)]=r.portal,tt[Ve(pt,nt.y+1,wt)]=r.portal}return tt}function U(j,ht,tt,ot,gt){let Dt=ht*16,zt=tt*16,ge=4,Wt=16/ge+1,he=64/ge+1,rt=new Float32Array(Wt*Wt*he);for(let wt=0;wt<he;wt++)for(let ft=0;ft<Wt;ft++)for(let te=0;te<Wt;te++){let me=Dt+te*ge,ue=wt*ge,Qt=zt+ft*ge,vt=g(me/22,ue/14,Qt/22)-.5,Ht=v(me/22,ue/14,Qt/22)-.5;rt[(wt*Wt+ft)*Wt+te]=vt*vt+Ht*Ht}let nt=(wt,ft,te)=>rt[(ft*Wt+te)*Wt+wt],pt=E(ht,tt);for(let wt=0;wt<16;wt++)for(let ft=0;ft<16;ft++){let te=ot[(wt+1)*gt+ft+1],me=te<=gi+1,ue=me?te-5:te,Qt=ft>>2,vt=wt>>2,Ht=(ft&3)/ge,re=(wt&3)/ge;for(let Se=3;Se<=ue;Se++){let Ee=Se>>2,K=(Se&3)/ge,rn=nt(Qt,Ee,vt)+(nt(Qt+1,Ee,vt)-nt(Qt,Ee,vt))*Ht,We=nt(Qt,Ee,vt+1)+(nt(Qt+1,Ee,vt+1)-nt(Qt,Ee,vt+1))*Ht,V=nt(Qt,Ee+1,vt)+(nt(Qt+1,Ee+1,vt)-nt(Qt,Ee+1,vt))*Ht,S=nt(Qt,Ee+1,vt+1)+(nt(Qt+1,Ee+1,vt+1)-nt(Qt,Ee+1,vt+1))*Ht;if((rn+(We-rn)*re)*(1-K)+(V+(S-V)*re)*K<.008){let ut=Ve(ft,Se,wt);j[ut]!==r.bedrock&&j[ut]!==r.water&&(j[ut]=0)}}if(!pt.length||me)continue;let Ae=Dt+ft,ke=zt+wt;for(let Se of pt){let Ee=Math.max(0,Math.min(1,((Ae-Se.ax)*Se.dx+(ke-Se.az)*Se.dz)/(Se.len*Se.len))),K=Se.ax+Se.dx*Ee,rn=Se.az+Se.dz*Ee,We=Math.hypot(Ae-K,ke-rn),V=Se.w*Math.sin(Math.PI*Ee);if(We<V)for(let S=Se.floor+Math.floor(We*2);S<=te;S++){let st=Ve(ft,S,wt);j[st]!==r.water&&(j[st]=0)}}}}function G(j,ht,tt,ot,gt,Dt,zt,ge){let Wt=ht*16,he=tt*16;for(let rt=0;rt<16;rt++)for(let nt=0;nt<16;nt++){let pt=Wt+nt,wt=he+rt,ft=ot[(rt+1)*gt+nt+1],te=Dt[rt*16+nt];if(ft+1>=64||Math.hypot(pt-zt.x,wt-zt.z)<48)continue;let me=j[Ve(nt,ft,rt)],ue=Ve(nt,ft+1,rt);if(j[ue])continue;let Qt=or(n+11,pt,wt),vt=or(n+13,pt,wt);me===r.grass?Qt<.012&&o.length?j[ue]=o[Math.floor(vt*o.length)]:Qt<(te==="plains"?.1:.05)&&r.tallgrass?j[ue]=r.tallgrass:te==="forest"&&Qt<.08&&r.fern?j[ue]=r.fern:te==="forest"&&Qt<.084&&r.mushR&&(j[ue]=vt<.5?r.mushR:r.mushB):me===r.sand&&te==="desert"&&ft>gi+1&&Qt<.008&&r.deadbush&&(j[ue]=r.deadbush)}for(let rt=2;rt<14;rt++)for(let nt=2;nt<14;nt++){let pt=Wt+nt,wt=he+rt,ft=ot[(rt+1)*gt+nt+1],te=Dt[rt*16+nt],me=j[Ve(nt,ft,rt)];if(Math.abs(pt-zt.x)<7&&Math.abs(wt-zt.z)<7||ge.some(Ht=>Math.abs(pt-Ht.x)<Zi+2&&Math.abs(wt-Ht.z)<Zi+2))continue;let ue=or(n+7,pt,wt),Qt=or(n+9,pt,wt);if(te==="desert"&&me===r.sand&&ft>gi+1&&ue<.008&&r.cactus){let Ht=1+Math.floor(Qt*3);for(let re=ft+1;re<=ft+Ht&&re<64;re++)j[Ve(nt,re,rt)]=r.cactus;continue}if(te==="snow"&&me===r.snow&&ue<.02){it(j,nt,rt,ft,5+Math.floor(Qt*3));continue}if(te==="snowfield"&&me===r.snowb&&ue<.003){it(j,nt,rt,ft,4+Math.floor(Qt*2));continue}if(te==="bamboo"&&me===r.grass&&r.bamboo&&ue<.07){for(let Ht=ft+1;Ht<=ft+4+Math.floor(Qt*5)&&Ht<64;Ht++){let re=Ve(nt,Ht,rt);if(j[re]&&j[re]!==r.tallgrass)break;j[re]=r.bamboo}continue}let vt=te==="forest"?.035:te==="plains"?.003:0;me===r.grass&&ue<vt&&et(j,nt,rt,ft,pt,wt,4+Math.floor(Qt*2))}}function et(j,ht,tt,ot,gt,Dt,zt){let ge=ot+zt;if(!(ge+2>=64)){for(let Wt=ge-2;Wt<=ge+1;Wt++){let he=Wt>=ge?1:2;for(let rt=-he;rt<=he;rt++)for(let nt=-he;nt<=he;nt++){if(he===2&&Math.abs(nt)===2&&Math.abs(rt)===2&&ci(n,gt+nt,Wt,Dt+rt)<.6)continue;let pt=Ve(ht+nt,Wt,tt+rt);j[pt]===r.air&&(j[pt]=r.leaves)}}j[Ve(ht,ot,tt)]=r.dirt;for(let Wt=ot+1;Wt<=ge;Wt++)j[Ve(ht,Wt,tt)]=r.log}}function it(j,ht,tt,ot,gt){let Dt=ot+gt;if(!(Dt+2>=64)){for(let zt=ot+2;zt<=Dt+1;zt++){let ge=Dt+1-zt,Wt=ge>=4?2:ge>=1?1:0;for(let he=-Wt;he<=Wt;he++)for(let rt=-Wt;rt<=Wt;rt++){if(Wt===2&&Math.abs(rt)+Math.abs(he)>3)continue;let nt=Ve(ht+rt,zt,tt+he);j[nt]===r.air&&(j[nt]=r.sleaves)}}j[Ve(ht,ot,tt)]=r.dirt;for(let zt=ot+1;zt<=Dt;zt++)j[Ve(ht,zt,tt)]=r.slog}}{let j=D();R=j.x,L=j.z}let Y={height:x,baseHeight:m,biomeOf:O,climate:T,genChunk:C,findSpawn:D,SEA:gi},lt=Lg(n,Y,e);Y.villages=lt;let _t=e&&e.ruins?Ng(n,Y,e):null;return Y.ruins=_t,Y}function ld(n,t,e,i,s,r,o){let a=i/2,h=n-a,c=n+a,p=t,f=t+s,d=e-a,g=e+a,v=Math.floor(h),m=Math.floor(c-1e-6),_=Math.floor(p),x=Math.floor(f-1e-6),T=Math.floor(d),O=Math.floor(g-1e-6),R=!1;for(let L=_;L<=x;L++)for(let N=T;N<=O;N++)for(let D=v;D<=m;D++){let E=r(D,L,N);if(!E)continue;let C=E===!0?yw:E;for(let U of C){let G=D+U[0],et=L+U[1],it=N+U[2],Y=D+U[3],lt=L+U[4],_t=N+U[5];if(!(Y<=h+1e-6||G>=c-1e-6||lt<=p+1e-6||et>=f-1e-6||_t<=d+1e-6||it>=g-1e-6)){if(!o)return!0;R=!0,o.push([G,et,it,Y,lt,_t])}}}return R}var yw=[[0,0,0,1,1,1]],ka=(n,t,e,i,s,r)=>ld(n,t,e,i,s,r,null),Vg=(n,t,e=.6,i=1.8)=>!ka(n.x,n.y,n.z,e,i,t);function vu(n,t,e,i,s={}){let r=s.w||.6,o=s.h||1.8,a=!!s.canStep,h=r/2,c=!1,p=0,f=Math.max(Math.abs(t.x),Math.abs(t.y),Math.abs(t.z))*e,d=Math.max(1,Math.ceil(f/.3)),g=e/d,v=[];for(let m=0;m<d;m++){let _=t.y*g;_&&(v.length=0,ld(n.x,n.y+_,n.z,r,o,i,v)?(_<0?(n.y=Math.max(...v.map(x=>x[4])),c=!0):n.y=Math.min(...v.map(x=>x[1]))-o,t.y=0):n.y+=_);for(let x of["x","z"]){let T=t[x]*g;if(!T)continue;let O={x:n.x,y:n.y,z:n.z};if(O[x]+=T,v.length=0,!ld(O.x,O.y,O.z,r,o,i,v)){n[x]=O[x];continue}if(a&&(c||s.grounded)){let L=Math.max(...v.map(N=>N[4]));if(L-n.y>0&&L-n.y<=1.01&&!ka(O.x,L,O.z,r,o,i)&&!ka(n.x,L,n.z,r,o,i)){p+=L-n.y,n.y=L,n[x]=O[x];continue}}let R=x==="x"?0:2;n[x]=T>0?Math.min(...v.map(L=>L[R]))-h-1e-4:Math.max(...v.map(L=>L[R+3]))+h+1e-4,ka(n.x,n.y,n.z,r,o,i)&&(n[x]=O[x]-T),t[x]=0}}return!c&&t.y<=0&&ka(n.x,n.y-.02,n.z,r,o,i)&&(c=!0),{onGround:c,stepped:p}}function xw(n,t,e,i,s,r){let o=[n.x,n.y,n.z],a=[t.x,t.y,t.z],h=null;for(let c of r){let p=[e+c[0],i+c[1],s+c[2]],f=[e+c[3],i+c[4],s+c[5]],d=0,g=1/0,v=-1,m=!0;for(let _=0;_<3&&m;_++){if(Math.abs(a[_])<1e-12){(o[_]<p[_]||o[_]>f[_])&&(m=!1);continue}let x=(p[_]-o[_])/a[_],T=(f[_]-o[_])/a[_];x>T&&([x,T]=[T,x]),x>d&&(d=x,v=_),T<g&&(g=T),d>g&&(m=!1)}if(m&&(!h||d<h.t)){let _=[0,0,0];v>=0&&(_[v]=-Math.sign(a[v])),h={t:d,face:v>=0?_:null}}}return h}function Eo(n,t,e,i,s,r){let o=Math.floor(n.x),a=Math.floor(n.y),h=Math.floor(n.z),c=Math.sign(t.x),p=Math.sign(t.y),f=Math.sign(t.z),d=c?Math.abs(1/t.x):1/0,g=p?Math.abs(1/t.y):1/0,v=f?Math.abs(1/t.z):1/0,m=c?(c>0?o+1-n.x:n.x-o)*d:1/0,_=p?(p>0?a+1-n.y:n.y-a)*g:1/0,x=f?(f>0?h+1-n.z:n.z-h)*v:1/0,T=[0,0,0],O=0;for(;O<=e;){let R=i(o,a,h);if(R&&s(R)){let L=r&&r(R);if(!L)return{x:o,y:a,z:h,n:R,face:T,dist:O};let N=xw(n,t,o,a,h,L);if(N&&N.t<=e)return{x:o,y:a,z:h,n:R,face:N.face||T,dist:N.t}}m<_&&m<x?(o+=c,O=m,m+=d,T=[-c,0,0]):_<x?(a+=p,O=_,_+=g,T=[0,-p,0]):(h+=f,O=x,x+=v,T=[0,0,-f])}return null}var pd={};pi(pd,{ACC:()=>Wg,BOOST:()=>cd,BRAKE:()=>qg,CONN:()=>Ji,DECAY:()=>$g,DIR:()=>Oa,FRIC:()=>Xg,MAX:()=>Fa,OPP:()=>Ro,SLOPE_G:()=>ud,UP:()=>ys,blockId:()=>za,connect:()=>Mu,isStraight:()=>hd,linked:()=>Yg,mount:()=>fd,next:()=>Ba,pos:()=>Su,shapeOf:()=>To,step:()=>dd});var Ji={ns:["n","s"],ew:["e","w"],ne:["n","e"],nw:["n","w"],se:["s","e"],sw:["s","w"],asc_n:["n","s"],asc_s:["s","n"],asc_e:["e","w"],asc_w:["w","e"]},ys={asc_n:"n",asc_s:"s",asc_e:"e",asc_w:"w"},Oa={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]},Ro={n:"s",s:"n",e:"w",w:"e"},_w=["ns","ew","ne","nw","se","sw"],Hg={n:[.5,0],s:[.5,1],e:[1,.5],w:[0,.5]},Wg=3,Fa=6,cd=11,Xg=.8,qg=6,$g=1.5,ud=2.5,hd=n=>n==="ns"||n==="ew"||!!ys[n],za=(n,t)=>(n?"powered_rail":"rail")+(t==="ns"?"":"_"+t),bu=(n,t)=>Ji[n].find(e=>e!==t);function To(n,t){return!t||n===t?n==="n"||n==="s"?"ns":"ew":_w.find(e=>Ji[e].includes(n)&&Ji[e].includes(t))||null}function Ba(n,t,e,i,s,r){let[o,a]=Oa[s];for(let h of ys[r]===s?[1]:[0,-1]){let c=n(t+o,e+h,i+a);if(c&&Ji[c.shape].includes(Ro[s])&&ys[c.shape]===Ro[s]==(h===-1))return{x:t+o,y:e+h,z:i+a,r:c}}return null}function Yg(n,t,e,i){let s=n(t,e,i);return s?Ji[s.shape].filter(r=>Ba(n,t,e,i,r,s.shape)):[]}function Gg(n){let t=n.filter(e=>e.dy===1);if(t.length>1)return null;if(t.length){let e=t[0].d,i=n.find(s=>s!==t[0]);return!i||i.d===Ro[e]?"asc_"+e:null}return n.length===2?To(n[0].d,n[1].d):To(n[0].d)}function Mu(n,t,e,i,s,r="n"){let o=[];for(let c of["n","e","s","w"]){let[p,f]=Oa[c],d=Ro[c];for(let g of[0,1,-1]){let v=t+p,m=e+g,_=i+f,x=n(v,m,_);if(!x)continue;if(Ji[x.shape].includes(d)&&ys[x.shape]===d==(g===-1)){o.push({d:c,dy:g,pri:0});break}let T=Yg(n,v,m,_);if(T.length>=2)continue;let O=null;if(g===-1?O=!T.length||T[0]===c?"asc_"+d:null:ys[x.shape]&&T.includes(ys[x.shape])||(O=T.length?To(T[0],d):To(d)),O&&(!x.powered||hd(O))){o.push({d:c,dy:g,pri:1,ns:O,at:[v,m,_]});break}}}o.sort((c,p)=>c.pri-p.pri);let a=[];for(let c of o){if(a.length===2)break;let p=Gg(a.concat([c]));!p||s&&!hd(p)||a.push(c)}return{shape:a.length?Gg(a):To(r),updates:a.filter(c=>c.pri===1).map(c=>[c.at[0],c.at[1],c.at[2],c.ns])}}function fd(n,t,e,i,s,r,o=()=>!1){let a=Ji[n],h=p=>Oa[p][0]*s+Oa[p][1]*r+(o(p)?.01:0),c=h(a[0])>=h(a[1])?a[0]:a[1];return{x:t,y:e,z:i,shape:n,from:c===a[0]?a[1]:a[0],s:.5,v:0,lastIn:0}}function dd(n,t,e,i){let s=i(n.x,n.y,n.z);if(!s)return n.v=0,n;for(n.shape=s.shape,Ji[s.shape].includes(n.from)||(n.from=Ji[s.shape][0]),e<-.1&&n.lastIn>=-.1&&n.v===0&&(n.from=bu(s.shape,n.from),n.s=1-n.s),n.lastIn=e,s.powered&&(n.v=Math.max(n.v,cd)),e>.1?n.v<Fa&&(n.v=Math.min(Fa,n.v+Wg*t)):e<-.1?n.v=Math.max(0,n.v-qg*t):n.v=Math.max(0,n.v-Xg*t),n.v>Fa&&!s.powered&&(n.v=Math.max(Fa,n.v-$g*t)),ys[s.shape]&&(n.v+=(bu(s.shape,n.from)===ys[s.shape]?-ud:ud)*t,n.v<0&&(n.from=bu(s.shape,n.from),n.s=1-n.s,n.v=-n.v)),n.s+=n.v*t;n.s>=1;){let r=bu(s.shape,n.from),o=Ba(i,n.x,n.y,n.z,r,s.shape);if(o)n.x=o.x,n.y=o.y,n.z=o.z,n.from=Ro[r],n.s-=1,s=o.r,n.shape=s.shape,s.powered&&(n.v=Math.max(n.v,cd));else{n.s=1,n.v=0;break}}return n}function Su(n){let t=Ji[n.shape],e=t.includes(n.from)?n.from:t[0],i=t[0]===e?t[1]:t[0],s=Hg[e],r=Hg[i],o=[.5,.5],a=Math.max(0,Math.min(1,n.s)),[h,c,p]=a<.5?[s,o,a*2]:[o,r,a*2-1],f=h[0]+(c[0]-h[0])*p,d=h[1]+(c[1]-h[1])*p,g=ys[n.shape],v=g?g==="n"?1-d:g==="s"?d:g==="e"?f:1-f:0,m=g?i===g?1:-1:0;return{x:n.x+f,y:n.y+v,z:n.z+d,yaw:Math.atan2(-(c[0]-h[0]),-(c[1]-h[1])),pitch:Math.atan2(m,1)*(g?1:0)}}var _d={};pi(_d,{WINDOW:()=>vw,create:()=>md,reel:()=>yd,roll:()=>xd,tick:()=>gd});var vw=1.3,jg=n=>3+n()*6;function md(n=Math.random){return{phase:"wait",t:0,biteAt:jg(n),rnd:n}}function gd(n,t){return n.t+=t,n.phase==="wait"&&n.t>=n.biteAt?(n.phase="bite",n.t=0,"bite"):n.phase==="bite"&&n.t>1.3?(n.phase="wait",n.t=0,n.biteAt=jg(n.rnd),"escape"):null}var yd=n=>n&&n.phase==="bite"?"catch":"early";function xd(n,t=Math.random){let e=n.reduce((s,r)=>s+r.w,0),i=t()*e;for(let s of n)if(i-=s.w,i<0)return s;return n[n.length-1]}function Zg(n){return{stats:Object.assign({},n&&n.stats),done:Object.assign({},n&&n.done)}}function Jg(n,t,e=1){n.stats[t]=(n.stats[t]||0)+e}function Kg(n,t,e=Date.now()){let i=[];for(let s of t)!n.done[s.id]&&(n.stats[s.stat]||0)>=s.need&&(n.done[s.id]=e,i.push(s));return i}var Qg=(n,t)=>Math.min(t.need,n.stats[t.stat]||0);function ty(n,t,e,i,s=5){let r=0;for(let o of n)Math.abs(o[0]-t)<=s&&Math.abs(o[1]-e)<=s&&Math.abs(o[2]-i)<=s&&r++;return r}function ey(n){let t=new Uint8Array(256);for(let e=0;e<16;e++)for(let i=0;i<16;i++){let s=0;for(let r=63;r>=0;r--){let o=n[Ve(i,r,e)];if(o){s=o;break}}t[e*16+i]=s}return t}var ny=n=>btoa(String.fromCharCode.apply(null,n)),iy=n=>Uint8Array.from(atob(n),t=>t.charCodeAt(0));var Mw=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],wu=class{constructor(t,e){this.reg=t,this.tops=new Map,this.tiles=new Map,this.portals=new Map,this.dirty=!1,this.rgb=[];for(let i of t.blocks)this.rgb[i.n]=Mw(i.colors.top);if(e&&e.tops)for(let i in e.tops)try{this.tops.set(i,iy(e.tops[i]))}catch{}if(e&&Array.isArray(e.portals))for(let i of e.portals)this.portals.set(i.x+","+i.z,i)}scan(t,e,i=4){let s=0;for(let[r,o]of t.chunks){if(s>=i)break;if(!o.vox||this.tops.has(r)&&!(e&&e.has(r)))continue;e&&e.delete(r);let a=ey(o.vox);this.tops.set(r,a),this.tiles.delete(r),this.dirty=!0,s++;let[h,c]=Cg(r);for(let[p,f]of[...this.portals])Math.floor(f.x/16)===h&&Math.floor(f.z/16)===c&&this.portals.delete(p);for(let p=0;p<256;p++){let f=this.reg.get(a[p]);if(f&&(f.interact==="portal"||f.interact==="shadow_portal")){let d=h*16+p%16,g=c*16+Math.floor(p/16);this.portals.set(d+","+g,{x:d,z:g,name:f.name_zh})}}}}tile(t){let e=this.tiles.get(t);if(e)return e;let i=this.tops.get(t);if(!i)return null;e=document.createElement("canvas"),e.width=e.height=16;let s=e.getContext("2d"),r=s.createImageData(16,16);for(let o=0;o<256;o++){let a=this.rgb[i[o]]||[239,235,221],h=o*4,c=.95+(o*2654435761>>>28)/16*.1;r.data[h]=a[0]*c,r.data[h+1]=a[1]*c,r.data[h+2]=a[2]*c,r.data[h+3]=i[o]?255:0}return s.putImageData(r,0,0),this.tiles.set(t,e),e}draw(t,e,i,s,r,o){t.imageSmoothingEnabled=!1;let a=e-r/2/s,h=i-o/2/s,c=e+r/2/s,p=i+o/2/s;for(let f=Math.floor(h/16);f<=Math.floor(p/16);f++)for(let d=Math.floor(a/16);d<=Math.floor(c/16);d++){let g=this.tile(gs(d,f));g&&t.drawImage(g,Math.round((d*16-a)*s),Math.round((f*16-h)*s),Math.ceil(16*s),Math.ceil(16*s))}return{x0:a,z0:h}}explored(t,e){return this.tops.has(gs(Math.floor(t/16),Math.floor(e/16)))}serialize(){let t={};for(let[e,i]of this.tops)t[e]=ny(i);return this.dirty=!1,{tops:t,portals:[...this.portals.values()]}}};function vd(n,t,e,i,s,r){let o=Math.atan2(-Math.cos(i),-Math.sin(i));n.save(),n.translate(t,e),n.rotate(o),n.fillStyle=r,n.strokeStyle="#EFEBDD",n.lineWidth=2,n.beginPath(),n.moveTo(s,0),n.lineTo(-s*.7,s*.65),n.lineTo(-s*.35,0),n.lineTo(-s*.7,-s*.65),n.closePath(),n.stroke(),n.fill(),n.restore()}var Sd={};pi(Sd,{ARENA_R:()=>Va,H0:()=>Ki,LAIR:()=>Qi,findFrame:()=>Md,makeShadowTerrain:()=>bd});var Ki=22,Qi={x:0,z:40},Va=14;function bd(n,t){let e=f=>t.num(f),i={stone:e("shadow_stone"),moss:e("shadow_moss"),vein:e("shadow_vein"),ore:e("dark_crystal_ore"),bedrock:e("bedrock"),frame:e("dark_crystal"),portal:e("shadow_portal"),bricks:e("shadow_bricks")},s=ji(n+11),r=ji(n+23),o=(f,d)=>f<d?1:f<d+8?1-(f-d)/8:0;function a(f,d){let g=Ki+Ls(s,f/64,d/64,3)*10,v=Math.max(o(Math.hypot(f-.5,d-.5),9),o(Math.hypot(f-Qi.x,d-Qi.z),Va+2));return g=g*(1-v)+Ki*v,Math.max(6,Math.min(54,Math.round(g)))}let h=new Set;for(let f=0;f<8;f++)h.add(Math.round(Qi.x+Math.cos(f*Math.PI/4)*Va)+","+Math.round(Qi.z+Math.sin(f*Math.PI/4)*Va));function c(f,d){let g=new Uint8Array(16384),v=f*16,m=d*16;for(let _=0;_<16;_++)for(let x=0;x<16;x++){let T=v+x,O=m+_,R=a(T,O),L=Math.hypot(T-.5,O-.5),N=Math.hypot(T-Qi.x,O-Qi.z);for(let D=0;D<=R;D++){let E=D===0?i.bedrock:D===R?i.moss:i.stone;if(E===i.stone){let C=ci(n,T,D,O);D<16&&C<.014?E=i.ore:C>.995&&(E=i.vein)}g[Ve(x,D,_)]=E}if(L>6&&Math.abs(r(T/30,O/30))<.035&&(g[Ve(x,R,_)]=i.vein),N<Va-1&&(g[Ve(x,R,_)]=(Math.floor(T)+Math.floor(O))%2?i.bricks:i.stone),h.has(T+","+O)){for(let D=R+1;D<=R+4;D++)g[Ve(x,D,_)]=i.bricks;g[Ve(x,R+5,_)]=i.vein}if(O===0&&T>=-1&&T<=2)for(let D=Ki+1;D<=Ki+5;D++){let E=T>=0&&T<=1&&D>=Ki+2&&D<=Ki+4;g[Ve(x,D,_)]=E?i.portal:i.frame}}return g}let p={x:1,y:Ki+1,z:2.5,stele:{x:1,y:Ki+1,z:10}};return{height:a,baseHeight:a,biomeOf:()=>"shadow",climate:()=>({t:0,u:0}),genChunk:c,findSpawn:()=>p,SEA:0,villages:{around:()=>[],chunk:()=>[]}}}function Md(n,t,e,i,s,r=o=>o===0){for(let o of[[1,0],[0,1]])for(let a=-2;a<=1;a++)for(let h=-4;h<=1;h++){let c=t+o[0]*a,p=i+o[1]*a,f=e+h,d=(m,_)=>[c+o[0]*m,f+_,p+o[1]*m],g=[];for(let m=0;m<2;m++)for(let _=0;_<3;_++)g.push(d(m,_));if(!g.every(m=>r(n(m[0],m[1],m[2]))))continue;let v=[];for(let m=0;m<3;m++)v.push(d(-1,m),d(2,m));for(let m=0;m<2;m++)v.push(d(m,-1),d(m,3));if(v.every(m=>n(m[0],m[1],m[2])===s)&&v.some(m=>m[0]===t&&m[1]===e&&m[2]===i))return g}return null}var Ga={};pi(Ga,{HOTBAR:()=>wd,SIZE:()=>Au,add:()=>Mn,canAdd:()=>Cr,count:()=>ui,craft:()=>Ed,craftable:()=>Tu,createInventory:()=>Rr,deserialize:()=>Eu,moveBetween:()=>Td,moveSlot:()=>Ad,remove:()=>Ds,serialize:()=>Ha,takeFromSlot:()=>hi});var Au=36,wd=9;function Rr(n=36){return{slots:new Array(n).fill(null)}}function Mn(n,t,e,i=()=>64){let s=i(t);for(let r=0;r<n.slots.length&&e>0;r++){let o=n.slots[r];if(o&&o.id===t&&o.count<s){let a=Math.min(e,s-o.count);o.count+=a,e-=a}}for(let r=0;r<n.slots.length&&e>0;r++)if(!n.slots[r]){let o=Math.min(e,s);n.slots[r]={id:t,count:o},e-=o}return e}function ui(n,t){return n.slots.reduce((e,i)=>e+(i&&i.id===t?i.count:0),0)}function Ds(n,t,e){if(ui(n,t)<e)return!1;for(let i=n.slots.length-1;i>=0&&e>0;i--){let s=n.slots[i];if(s&&s.id===t){let r=Math.min(e,s.count);s.count-=r,e-=r,s.count||(n.slots[i]=null)}}return!0}function hi(n,t,e=1){let i=n.slots[t];if(!i||i.count<e)return null;i.count-=e;let s=i.id;return i.count||(n.slots[t]=null),s}function Ad(n,t,e,i=()=>64){if(t===e)return;let s=n.slots[t],r=n.slots[e];if(s&&r&&s.id===r.id){let o=Math.min(s.count,i(s.id)-r.count);r.count+=o,s.count-=o,s.count||(n.slots[t]=null);return}n.slots[t]=r,n.slots[e]=s}function Cr(n,t,e,i=()=>64){let s={slots:n.slots.map(r=>r&&{...r})};return Mn(s,t,e,i)===0}var Ha=n=>n.slots.map(t=>t?Number.isFinite(t.dur)?[t.id,t.count,t.dur]:[t.id,t.count]:0);function Eu(n,t=36){let e=Rr(t);return(n||[]).slice(0,t).forEach((i,s)=>{Array.isArray(i)&&typeof i[0]=="string"&&i[1]>0&&(e.slots[s]={id:i[0],count:i[1]|0},Number.isFinite(i[2])&&(e.slots[s].dur=i[2]))}),e}function Tu(n,t,e={}){if(t.blueprint&&!(e.owned&&e.owned.has(t.blueprint)))return{ok:!1,reason:"blueprint"};if(t.needs&&!(e.near&&e.near.has(t.needs)))return{ok:!1,reason:"needs"};for(let i in t.in)if(ui(n,i)<t.in[i])return{ok:!1,reason:"materials"};return{ok:!0}}function Ed(n,t,e=()=>64,i){let s=Tu(n,t,i||{near:new Set([t.needs]),owned:new Set([t.blueprint])});if(!s.ok)return s;let r=n.slots.map(o=>o&&{...o});for(let o in t.in)Ds(n,o,t.in[o]);return Mn(n,t.out.id,t.out.count,e)>0?(n.slots=r,{ok:!1,reason:"full"}):{ok:!0}}function Td(n,t,e,i,s=()=>64){let r=n.slots[t],o=e.slots[i];if(r&&o&&r.id===o.id){let a=Math.min(r.count,s(r.id)-o.count);o.count+=a,r.count-=a,r.count||(n.slots[t]=null);return}n.slots[t]=o,e.slots[i]=r}function Sw(n=0){return{coins:n|0,earned:0,spent:0,owned:[]}}var Co=(n,t)=>n.owned.includes(t),sy=(n,t)=>n?t?2:1:0;function fi(n,t){return t=Math.max(0,t|0),n.coins+=t,n.earned+=t,n.coins}function Ir(n,t){return t=Math.max(0,t|0),n.coins<t?!1:(n.coins-=t,n.spent+=t,!0)}function ry(n){return n.blocks.concat(n.items).filter(t=>t&&t.buy).map(t=>({id:t.id,name_zh:t.name_zh,qty:t.buy.qty||1,price:t.buy.price|0,locked:t.buy.locked||null})).concat((n.blueprints||[]).map(t=>({id:t.id,name_zh:t.name_zh,qty:1,price:t.price|0,locked:t.locked||null,blueprint:!0,desc:t.desc||""})))}function oy(n,t,e,i=()=>64){return e?e.locked?{ok:!1,reason:"locked"}:e.blueprint&&Co(n,e.id)?{ok:!1,reason:"owned"}:n.coins<e.price?{ok:!1,reason:"coins"}:e.blueprint?(Ir(n,e.price),n.owned.push(e.id),{ok:!0}):Cr(t,e.id,e.qty,i)?(Ir(n,e.price),Mn(t,e.id,e.qty,i),{ok:!0}):{ok:!1,reason:"full"}:{ok:!1,reason:"missing"}}var ay=n=>({coins:n.coins,earned:n.earned,spent:n.spent,owned:n.owned.slice()});function ly(n){let t=Sw(n&&n.coins);return n&&(t.earned=n.earned|0,t.spent=n.spent|0,t.owned=Array.isArray(n.owned)?n.owned.slice():[]),t}function uy(n){let t=()=>n&&n.KidsAuth,e=()=>n&&n.KidsCoins;return{loggedIn:()=>{try{return!!(t()&&t().isLoggedIn())}catch{return!1}},ready(){let i=e();return this.loggedIn()&&!!i&&typeof i.balance=="function"&&typeof i.spend=="function"},balance:()=>{try{let i=e().balance();return typeof i=="number"?i:null}catch{return null}},spend:(i,s)=>e().spend({amount:i,item:s}),report:i=>{try{e().report&&e().report(i)}catch{}}}}function hy(n,{mode:t="local",member:e=null}={}){return t==="member"&&e&&e.ready()?{source:"member",balance:()=>e.balance()??0,earn:(s,r)=>(e.report({type:"game",item:r||"hero-world",correct:s,total:s}),e.balance()),canSpend:s=>(e.balance()??0)>=s,spend:async(s,r)=>{try{let o=await e.spend(s,r);return o&&o.ok?{ok:!0}:{ok:!1,reason:o&&o.reason||"coins"}}catch{return{ok:!1,reason:"offline"}}}}:{source:"local",balance:()=>n.coins,earn:s=>fi(n,s),canSpend:s=>n.coins>=s,spend:async s=>Ir(n,s)?{ok:!0}:{ok:!1,reason:"coins"}}}function fy(){let n=()=>{};return{online:!1,join:()=>Promise.resolve({ok:!1,reason:"offline"}),leave:n,sendState:n,sendBlock:n,sendEmote:n,on:n}}var Dd={};pi(Dd,{createStory:()=>Rd,currentMain:()=>Id,dailyPicks:()=>dy,dailyProgress:()=>Ld,restartTutorial:()=>Cd,skipTutorial:()=>Ru,tick:()=>Pd});function Rd(n){return n=n||{},{tut:n.tut||{step:0,base:null,done:!1},main:n.main|0,daily:n.daily||null}}function dy(n,t,e=3){let i=2166136261;for(let o of String(t))i=Math.imul(i^o.charCodeAt(0),16777619)>>>0;let s=n.map((o,a)=>a),r=[];for(;r.length<Math.min(e,n.length);)i=Math.imul(i^i>>>13,2654435761)>>>0,r.push(s.splice(i%s.length,1)[0]);return r.map(o=>n[o].id)}var Cd=n=>{n.tut={step:0,base:null,done:!1}},Ru=(n,t)=>{n.tut={step:t.tutorial.length,base:null,done:!0}},Id=(n,t)=>t.main[n.main]||null;function Pd(n,t,e,i){let s=[];if(!n.tut.done){let r=t.tutorial[n.tut.step];r?(n.tut.base==null&&(n.tut.base=e(r.stat)),e(r.stat)-n.tut.base>=r.need&&(s.push({kind:"tut",q:r}),n.tut.step++,n.tut.base=null,n.tut.step>=t.tutorial.length&&(n.tut.done=!0))):n.tut.done=!0}for(;n.main<t.main.length&&e(t.main[n.main].stat)>=t.main[n.main].need;)s.push({kind:"main",q:t.main[n.main]}),n.main++;if(!n.daily||n.daily.date!==i){let r=dy(t.daily,i);n.daily={date:i,picks:r,base:Object.fromEntries(r.map(o=>{let a=t.daily.find(h=>h.id===o);return[o,e(a.stat)]})),done:[]}}for(let r of n.daily.picks){if(n.daily.done.includes(r))continue;let o=t.daily.find(a=>a.id===r);o&&e(o.stat)-n.daily.base[r]>=o.need&&(n.daily.done.push(r),s.push({kind:"daily",q:o}))}return s}var Ld=(n,t,e,i)=>{let s=t.daily.find(r=>r.id===i);return Math.min(s.need,Math.max(0,e(s.stat)-(n.daily&&n.daily.base[i]||0)))};var Xa=[{name_zh:"\u55AE\u5B57",modules:["words"],types:["zh2en","en2zh","zh2en-type"]},{name_zh:"\u55AE\u5B57\uFF0B\u6587\u6CD5",modules:["words","grammar"],types:["grammar-fill","zh2en-type","en2zh"]},{name_zh:"\u53E5\u578B\uFF0B\u7247\u8A9E",modules:["words","grammar","patterns","phrases"],types:["pattern-choose","phrase-fill","grammar-fill","zh2en-type"]}],Wa=100,py={choice:25,typed:40},Ew=5,Nd=100;function my(){return{phase:0,hp:Wa,retry:[],done:!1}}function gy(n,t,e,i){if(n.done)return{done:!0};if(!t)return n.hp=Math.min(Wa,n.hp+Ew),i&&!n.retry.includes(i)&&n.retry.push(i),{ok:!1};i&&(n.retry=n.retry.filter(r=>r!==i));let s=e?py.typed:py.choice;return n.hp-=s,n.hp>0?{ok:!0,dmg:s}:n.phase<Xa.length-1?(n.phase++,n.hp=Wa,{ok:!0,dmg:s,phaseUp:n.phase}):(n.hp=0,n.done=!0,{ok:!0,dmg:s,done:!0})}var Ud=[{body:"#4A3A6B",belly:"#9C8AC8",wing:"#6B5A95"},{body:"#7A2E3A",belly:"#E09A7F",wing:"#A04A55"},{body:"#2E4A7A",belly:"#9CC4E8",wing:"#4A6EA8"}];function Rw(){let n=document.createElement("canvas");n.width=128,n.height=80;let t=n.getContext("2d");for(let i of[34,94])t.fillStyle="#EFEBDD",t.beginPath(),t.ellipse(i,36,22,24,0,0,7),t.fill(),t.fillStyle="#151714",t.beginPath(),t.arc(i+4,40,10,0,7),t.fill(),t.fillStyle="#EFEBDD",t.beginPath(),t.arc(i+8,35,3,0,7),t.fill();t.strokeStyle="#151714",t.lineWidth=4,t.beginPath(),t.arc(64,60,10,.2,Math.PI-.2),t.stroke();let e=new Qn(n);return e.colorSpace=vn,e}function yy(){let n=new gn,t=[],e=(a,h)=>{let c=new Fn({color:a});return c.userData.base=new Pe(a),c.userData.role=h,t.push(c),c},i=(a,h,c,p,f,d,g,v,m=n)=>{let _=new qe(new nn(a,h,c),e(p,f));return _.position.set(d,g,v),m.add(_),_},s=Ud[0];i(2,1.4,2.8,s.body,"body",0,1.3,.2),i(1.6,.2,2.2,s.belly,"belly",0,.62,.2),i(.8,.8,1.2,s.body,"body",0,2,-1.4),i(1.3,1,1.3,s.body,"body",0,2.5,-2.2),i(.9,.4,.5,s.belly,"belly",0,2.2,-2.95);let r=new qe(new nn(1.15,.72,.02),new Fn({map:Rw(),transparent:!0}));r.position.set(0,2.62,-2.87),n.add(r);for(let a of[-1,1])i(.16,.42,.16,"#E0352B","accent",a*.42,3.18,-2.1),i(.4,.7,.4,s.wing,"wing",a*.7,.35,-.6),i(.4,.7,.4,s.wing,"wing",a*.7,.35,1);for(let a=0;a<3;a++)i(.22,.3,.3,"#E0352B","accent",0,2.12,-.6+a*.8);i(.7,.6,1.2,s.body,"body",0,1.1,2.1),i(.45,.4,1,s.body,"body",0,.95,3.1),i(.6,.12,.6,"#E0352B","accent",0,.95,3.75);let o=[-1,1].map(a=>{let h=new gn;return h.position.set(a*1,1.9,.2),n.add(h),i(2.4,.14,1.6,s.wing,"wing",a*1.2,0,0,h).rotation.x=-.55,i(2.4,.16,.16,"#E0352B","accent",a*1.2,.44,-.68,h),h});return n.userData={wings:o,mats:t,hitT:0},n.scale.setScalar(1.15),n}function xy(n,t,e,i=.9){let s=n.userData;s.hitT=Math.max(0,s.hitT-e),s.wings[0].rotation.z=.25+Math.sin(t*3)*.45,s.wings[1].rotation.z=-s.wings[0].rotation.z,n.scale.setScalar(1.15*(1+s.hitT*.3));for(let r of s.mats)r.color.copy(r.userData.base).multiplyScalar(s.hitT>0?1.4:i)}function _y(n,t){let e=Ud[Math.min(Ud.length-1,t)];for(let i of n.userData.mats)e[i.userData.role]&&i.userData.base.set(e[i.userData.role])}function Cw(){return new Map}function vy(n,t,e,i){let s=n.get(t);s||(s=new Map,n.set(t,s)),s.set(e,i)}function kd(n){let t=new Array(n.size*2),e=0;for(let[i,s]of n)t[e++]=i,t[e++]=s;return t}function Iw(n){let t=new Map;for(let e=0;e+1<(n||[]).length;e+=2)t.set(n[e]|0,n[e+1]|0);return t}function by(n){let t=Cw();for(let e in n||{})t.set(e,Iw(n[e]));return t}var Cu=16;var _R=18;var Ns=32;function My(n){let t=n>>>0||7;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Rn=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],kt=(n,t=1,e=1)=>`rgba(${Math.round(Math.min(255,n[0]*t))},${Math.round(Math.min(255,n[1]*t))},${Math.round(Math.min(255,n[2]*t))},${e})`;function Pw(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}function xe(n,t){n.beginPath(),n.moveTo(t[0][0],t[0][1]);for(let e=1;e<t.length;e++)n.lineTo(t[e][0],t[e][1]);n.closePath(),n.fill()}function xs(n,t,e,i,s){let r=3+Math.floor(t()*2),o=[];for(let a=0;a<r;a++){let h=a/r*Math.PI*2+t()*.8;o.push([e+Math.cos(h)*s*(.6+t()*.5),i+Math.sin(h)*s*(.6+t()*.5)])}xe(n,o)}var Lw=new Set(["flower","tallgrass","fern","deadbush","mushroom","ladder","door_open","wheat","rail","scaffold"]);function Dw(n,t){let e=Rn(t.color),i=My(Pw(t.block+t.face)),s=Ns;if(Lw.has(t.pattern)){Nw(n,t,e,i,s);return}let r=1;t.pattern==="stained"?r=.5:t.pattern==="glass"?r=.22:t.pattern==="water"?r=.72:t.pattern==="ice"&&(r=.78),n.fillStyle=kt(e,1,r),n.fillRect(0,0,s,s);let o=t.pattern,a=t.accent?Rn(t.accent):null;if(o==="grass"&&t.face==="top"){n.fillStyle=kt(e,1.12);for(let f=0;f<4;f++)xs(n,i,i()*s,i()*s,5+i()*4)}if(o==="snow"&&t.face==="top"){n.fillStyle=kt(e,.96);for(let f=0;f<4;f++)xs(n,i,i()*s,i()*s,4+i()*4)}if((o==="grass"||o==="snow")&&t.face==="side"){let f=Rn(t.top);n.fillStyle=kt(f);let d=[[0,0],[s,0]];for(let g=s;g>=0;g-=4)d.push([g,8+Math.round(i()*5)]);xe(n,d)}if(o==="stone"||o==="bedrock")for(let f=0;f<5;f++)n.fillStyle=kt(e,i()<.5?.9:1.08),xs(n,i,i()*s,i()*s,4+i()*6);if(o==="ore"){for(let f=0;f<4;f++)n.fillStyle=kt(e,.92),xs(n,i,i()*s,i()*s,5);n.fillStyle=kt(a);for(let f=0;f<5;f++)xs(n,i,5+i()*(s-10),5+i()*(s-10),2.5+i()*2.5)}if(o==="sand")for(let f=0;f<26;f++)n.fillStyle=kt(e,i()<.5?.92:1.05),n.fillRect(Math.floor(i()*s),Math.floor(i()*s),2,2);if(o==="log"&&t.face==="side")for(let f=3;f<s;f+=7)n.fillStyle=kt(e,.82),n.fillRect(f,0,2,s);if(o==="log"&&t.face!=="side"&&(n.fillStyle=kt(e,.85),n.fillRect(6,6,s-12,s-12),n.fillStyle=kt(e,1.05),n.fillRect(11,11,s-22,s-22)),o==="leaves")for(let f=0;f<9;f++)n.fillStyle=kt(e,i()<.5?.78:1.15),xs(n,i,i()*s,i()*s,3+i()*4);if(o==="planks"||o==="table"&&t.face==="bottom"){for(let f=7;f<s;f+=8)n.fillStyle=kt(e,.78),n.fillRect(0,f,s,1);n.fillStyle=kt(e,.85),n.fillRect(12,0,1,7),n.fillRect(22,8,1,7),n.fillRect(6,16,1,7),n.fillRect(18,24,1,8)}if(o==="table"&&t.face==="top"&&(n.fillStyle=kt(e,.8),n.fillRect(s/2-1,3,2,s-6),n.fillRect(3,s/2-1,s-6,2)),o==="table"&&t.face==="side"&&(n.fillStyle=kt(e,.7),n.fillRect(6,10,7,14),n.fillStyle=kt([185,182,174]),xe(n,[[18,10],[27,12],[25,15],[19,14]]),n.fillStyle=kt(e,.6),n.fillRect(21,14,2,10)),o==="glass"&&(n.fillStyle="rgba(255,255,255,0.45)",xe(n,[[6,24],[9,24],[24,9],[24,6]])),o==="water"){n.fillStyle=kt(e,1.18,.72);for(let f=6;f<s;f+=10)n.fillRect(4+Math.floor(i()*10),f,10,2)}if(o==="gold"&&(n.fillStyle=kt(e,1.15),xe(n,[[0,0],[s,0],[0,s]]),n.fillStyle=kt(e,.9),xe(n,[[s,s],[s,8],[8,s]])),o==="lamp"&&(t.face==="side"?(n.fillStyle=kt(Rn("#F3E3B5")),n.fillRect(7,6,s-14,s-12),n.fillStyle=kt(e,.85),n.fillRect(0,0,s,3),n.fillRect(0,s-3,s,3)):t.face==="top"&&(n.fillStyle=kt(e,1.05),n.fillRect(8,8,s-16,s-16))),o==="torch"&&(n.clearRect(0,0,s,s),t.face==="side"?(n.fillStyle=kt(Rn("#8C6640")),n.fillRect(13,0,6,s),n.fillStyle=kt(Rn("#F2C46B")),n.fillRect(13,0,6,8),n.fillStyle=kt(a),n.fillRect(14,0,4,4)):(n.fillStyle=kt(Rn(t.face==="top"?"#F2C46B":"#8C6640")),n.fillRect(12,12,8,8))),o==="bed"&&(t.face==="top"?(n.fillStyle=kt(a),n.fillRect(0,0,s,10),n.fillStyle=kt(e,.85),n.fillRect(0,10,s,3)):t.face==="side"&&(n.fillStyle=kt(Rn("#E0352B")),n.fillRect(0,0,s,14),n.fillStyle=kt(a),n.fillRect(0,0,9,14))),o==="wool")for(let f=0;f<7;f++)n.fillStyle=kt(e,i()<.5?.94:1.04),xs(n,i,i()*s,i()*s,4+i()*4);if(o==="portal"&&(n.fillStyle=kt(a),n.fillRect(5,5,s-10,s-10),n.fillStyle=kt(a,1.3),xe(n,[[s/2,8],[s-9,s/2],[s/2,s-8],[9,s/2]]),n.fillStyle=kt(Rn("#EFEBDD"),1,.8),xe(n,[[s/2,12],[s-13,s/2],[s/2,s-12],[13,s/2]]),n.fillStyle=kt(a),n.fillRect(s/2-3,s/2-3,6,6)),o==="sandstone")for(let f=8;f<s;f+=9)n.fillStyle=kt(e,.9),n.fillRect(0,f,s,2);if(o==="cactus")if(t.face==="side"){for(let f=4;f<s;f+=8)n.fillStyle=kt(e,.82),n.fillRect(f,0,2,s);n.fillStyle=kt(Rn("#EFEBDD"),1,.7);for(let f=0;f<6;f++)n.fillRect(Math.floor(i()*s),Math.floor(i()*s),2,2)}else n.fillStyle=kt(e,.85),n.fillRect(6,6,s-12,s-12);if(o==="bamboo")if(t.face==="side"){n.fillStyle=kt(e,.8),n.fillRect(0,0,5,s),n.fillRect(s-5,0,5,s),n.fillStyle=kt(e,1.25);for(let f of[9,24])n.fillRect(0,f,s,3)}else n.fillStyle=kt(e,1.2),n.fillRect(8,8,s-16,s-16);if(o==="snowblock")for(let f=0;f<5;f++)n.fillStyle=kt(e,i()<.5?.94:1.03),xs(n,i,i()*s,i()*s,4+i()*5);if(o==="ice"&&(n.fillStyle="rgba(255,255,255,0.4)",xe(n,[[4,22],[8,22],[22,6],[18,6]])),o==="stained"&&(n.fillStyle="rgba(255,255,255,0.35)",xe(n,[[6,24],[9,24],[24,9],[24,6]])),o==="paper"&&(n.fillStyle=kt(e,1.1),xe(n,[[0,0],[s,0],[0,s*.7]]),n.fillStyle=kt(e,.92),xe(n,[[s,s],[s*.45,s],[s,s*.4]])),o==="stonebricks"||o==="mossy"&&t.block.includes("bricks")||o==="cracked"){n.fillStyle=kt(e,.78);for(let f=0;f<s;f+=8){n.fillRect(0,f+7,s,1);let d=f/8%2?0:8;for(let g=d;g<s;g+=16)n.fillRect(g,f,1,8)}}if(o==="mossy"){n.fillStyle=kt(a);for(let f=0;f<6;f++)xs(n,i,i()*s,i()*s,3+i()*4)}if(o==="cracked"&&(n.fillStyle=kt(e,.6),xe(n,[[4,2],[12,14],[10,15],[3,4]]),xe(n,[[20,18],[29,30],[27,31],[19,20]])),o==="chiseled"&&(n.fillStyle=kt(e,.8),n.fillRect(5,5,s-10,s-10),n.fillStyle=kt(e,1.08),n.fillRect(9,9,s-18,s-18),n.fillStyle=kt(e,.85),n.fillRect(13,13,s-26,s-26)),o==="smooth"&&(n.fillStyle=kt(e,.9),n.fillRect(0,s/2,s,1)),o==="polished"&&(n.fillStyle=kt(e,1.08),xe(n,[[0,0],[s*.6,0],[0,s*.6]])),o==="bricks"){n.fillStyle=kt(Rn("#D9CBB5"));for(let f=0;f<s;f+=8){n.fillRect(0,f+6,s,2);let d=f/8%2?0:8;for(let g=d;g<s;g+=16)n.fillRect(g,f,2,6)}}if(o==="checker"&&(n.fillStyle=kt(a),n.fillRect(0,0,s/2,s/2),n.fillRect(s/2,s/2,s/2,s/2)),o==="bookshelf"&&t.face==="side"){let f=["#C2443A","#4D6A99","#5E8B4E","#E1C04F","#7A5C8E","#D99AA5"];for(let d of[3,18]){let g=3;for(;g<s-4;){let v=3+Math.floor(i()*3);n.fillStyle=f[Math.floor(i()*f.length)],n.fillRect(g,d+Math.floor(i()*3),v,11),g+=v+1}}n.fillStyle=kt(e,.7),n.fillRect(0,15,s,2)}if(o==="bookshelf"&&t.face!=="side")for(let f=7;f<s;f+=8)n.fillStyle=kt(e,.8),n.fillRect(0,f,s,1);if(o==="hay")if(t.face==="side"){for(let f=3;f<s;f+=5)n.fillStyle=kt(e,.88),n.fillRect(f,0,1,s);n.fillStyle=kt(Rn("#8C6640")),n.fillRect(0,9,s,2),n.fillRect(0,21,s,2)}else n.fillStyle=kt(e,.9),n.fillRect(8,8,s-16,s-16);if(o==="barrel")if(t.face==="side"){for(let f=5;f<s;f+=6)n.fillStyle=kt(e,.85),n.fillRect(f,0,1,s);n.fillStyle=kt(Rn("#3B3D3A")),n.fillRect(0,5,s,2),n.fillRect(0,s-7,s,2)}else n.fillStyle=kt(e,.85),n.beginPath(),n.arc(s/2,s/2,11,0,7),n.fill(),n.fillStyle=kt(e,1.05),n.beginPath(),n.arc(s/2,s/2,7,0,7),n.fill();if(o==="crate"&&(n.fillStyle=kt(e,.78),n.fillRect(0,0,s,4),n.fillRect(0,s-4,s,4),n.fillRect(0,0,4,s),n.fillRect(s-4,0,4,s),xe(n,[[4,s-7],[s-7,4],[s-4,7],[7,s-4]])),o==="door"){for(let f=7;f<s;f+=8)n.fillStyle=kt(e,.85),n.fillRect(f,0,1,s);n.fillStyle=kt(Rn("#EFEBDD"),1,.9),n.fillRect(8,5,6,7),n.fillRect(18,5,6,7),n.fillStyle=kt(Rn("#26302A")),n.fillRect(24,17,3,3)}if(o==="lantern"&&(t.face==="side"?(n.fillStyle=kt(a),n.fillRect(0,0,s,5),n.fillRect(0,s-5,s,5),n.fillRect(0,0,5,s),n.fillRect(s-5,0,5,s)):(n.fillStyle=kt(e),n.fillRect(0,0,s,s),n.fillStyle=kt(Rn("#F2C46B")),n.fillRect(12,12,8,8))),o==="chest"){for(let f=7;f<s;f+=8)n.fillStyle=kt(e,.85),n.fillRect(0,f,s,1);t.face==="side"&&(n.fillStyle=kt(a),n.fillRect(0,11,s,3),n.fillStyle=kt(Rn("#D9A63A")),n.fillRect(s/2-3,10,6,7))}if(o==="farmland"&&t.face==="top")for(let f=3;f<s;f+=6)n.fillStyle=kt(e,.72),n.fillRect(0,f,s,2);if(o==="furnace"){for(let f=0;f<4;f++)n.fillStyle=kt(e,i()<.5?.9:1.08),xs(n,i,i()*s,i()*s,4+i()*5);t.face==="side"?(n.fillStyle=kt(a),n.fillRect(8,15,s-16,11),n.fillStyle=kt(Rn("#E0352B"),1,.85),xe(n,[[11,26],[s/2,18],[s-11,26]])):(n.fillStyle=kt(e,.8),n.fillRect(9,9,s-18,s-18))}o==="stele"&&t.face==="side"&&(n.fillStyle=kt(e,1.12),n.fillRect(5,4,s-10,s-8),n.fillStyle=kt(a),xe(n,[[s/2,8],[s/2+6,s/2],[s/2,s-8],[s/2-6,s/2]]));let h=n.getImageData(0,0,s,s),c=h.data;for(let f=0;f<c.length;f+=4){let d=1+(i()-.5)*.09;c[f]=Math.min(255,c[f]*d),c[f+1]=Math.min(255,c[f+1]*d),c[f+2]=Math.min(255,c[f+2]*d)}n.putImageData(h,0,0);let p=o==="glass"?"rgba(207,227,223,0.75)":"rgba(20,24,20,0.13)";n.fillStyle=p,n.fillRect(0,0,s,2),n.fillRect(0,s-2,s,2),n.fillRect(0,2,2,s-4),n.fillRect(s-2,2,2,s-4),o!=="glass"&&o!=="water"&&(n.fillStyle="rgba(20,24,20,0.06)",n.fillRect(2,2,s-4,2),n.fillRect(2,s-4,s-4,2))}function Sy(n){let t=document.createElement("canvas");t.width=t.height=Ns*Cu;let e=t.getContext("2d",{willReadFrequently:!0}),i=[];return n.tiles.forEach((s,r)=>{let o=document.createElement("canvas");o.width=o.height=Ns;let a=o.getContext("2d",{willReadFrequently:!0});Dw(a,s),e.drawImage(o,r%Cu*Ns,Math.floor(r/Cu)*Ns),i[r]=o}),{canvas:t,tileCanvas:i}}function wy(n,t){let e={};for(let i of n.blocks){if(!i.n)continue;let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d");if(i.shape==="pole"){r.drawImage(t.tileCanvas[i.tile.side],14,2,20,44),e[i.id]=s.toDataURL();continue}if(i.shape==="cross"||i.pattern==="ladder"||i.pattern==="door_open"||i.pattern==="rail"){r.drawImage(t.tileCanvas[i.tile.side],4,4,40,40),e[i.id]=s.toDataURL();continue}if(i.shape==="torch"){r.fillStyle="#8C6640",r.fillRect(21,16,6,28),r.fillStyle="#F2C46B",xe(r,[[18,18],[24,4],[30,18],[24,22]]),r.fillStyle="#E0352B",xe(r,[[21,16],[24,9],[27,16]]),e[i.id]=s.toDataURL();continue}let o=t.tileCanvas,a=1/Ns,h=(c,p,f,d,g,v,m,_)=>{r.setTransform(p*a,f*a,d*a,g*a,v,m),r.drawImage(o[c],0,0),_&&(r.fillStyle=`rgba(20,24,20,${_})`,r.fillRect(0,0,Ns,Ns))};h(i.tile.top,20,10,-20,10,24,4,0),h(i.tile.side,20,10,0,22,4,14,.12),h(i.tile.side,20,-10,0,22,24,24,.26),e[i.id]=s.toDataURL()}for(let i of n.items){let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d"),o=i.icon,a=i.color,h="#8C6640";if(r.save(),r.translate(24,24),o==="lump")r.fillStyle=a,xe(r,[[-14,4],[-8,-12],[6,-14],[15,-2],[10,12],[-6,14]]),r.fillStyle="rgba(255,255,255,.18)",xe(r,[[-8,-12],[6,-14],[2,-4]]);else if(o==="ingot")r.fillStyle=a,xe(r,[[-18,8],[-10,-6],[12,-6],[18,8]]),r.fillStyle="rgba(255,255,255,.3)",xe(r,[[-10,-6],[12,-6],[9,-1],[-8,-1]]),r.fillStyle="rgba(0,0,0,.12)",r.fillRect(-18,8,36,4);else if(o==="hide")r.fillStyle=a,xe(r,[[-15,-10],[-6,-15],[8,-13],[16,-6],[13,12],[0,15],[-14,10]]),r.fillStyle="rgba(0,0,0,.14)",xe(r,[[-6,-4],[6,-6],[4,6],[-5,5]]);else if(o==="feather")r.rotate(-Math.PI/4),r.fillStyle=a,xe(r,[[0,-20],[7,-6],[5,10],[0,14],[-5,10],[-7,-6]]),r.fillStyle="#B9B6AE",r.fillRect(-1,-14,2,32);else if(o==="seeds"){r.fillStyle=a;for(let[c,p]of[[-6,-4],[3,-8],[6,3],[-3,6],[-9,6]])r.beginPath(),r.ellipse(c,p,3,2,.6,0,7),r.fill()}else if(o==="wheat"){r.rotate(-Math.PI/4),r.fillStyle="#B89A4A",r.fillRect(-1,-6,2,24),r.fillStyle=a;for(let c=0;c<4;c++)xe(r,[[0,-18+c*5],[-5,-14+c*5],[0,-12+c*5]]),xe(r,[[0,-18+c*5],[5,-14+c*5],[0,-12+c*5]])}else if(o==="bread"){r.fillStyle=a,r.beginPath(),r.ellipse(0,2,17,10,-.2,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.25)";for(let c of[-8,0,8])r.fillRect(c-1,-6,3,8)}else if(o==="armor_helmet")r.fillStyle=a,xe(r,[[-14,6],[-14,-6],[-6,-14],[6,-14],[14,-6],[14,6],[8,6],[8,-2],[-8,-2],[-8,6]]);else if(o==="armor_chest")r.fillStyle=a,xe(r,[[-16,-12],[-6,-16],[0,-10],[6,-16],[16,-12],[12,-2],[10,16],[-10,16],[-12,-2]]);else if(o==="armor_legs")r.fillStyle=a,xe(r,[[-12,-16],[12,-16],[12,16],[3,16],[0,-4],[-3,16],[-12,16]]);else if(o==="armor_boots")r.fillStyle=a,xe(r,[[-16,-4],[-8,-4],[-8,8],[-2,12],[-2,16],[-16,16]]),xe(r,[[2,-4],[10,-4],[10,8],[16,12],[16,16],[2,16]]);else if(o==="dye")r.fillStyle=a,r.beginPath(),r.arc(-2,2,12,0,7),r.fill(),r.beginPath(),r.arc(9,-8,5,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.25)",r.beginPath(),r.arc(-6,-2,4,0,7),r.fill();else if(o==="apple")r.fillStyle=a,r.beginPath(),r.arc(-4,3,11,0,7),r.arc(5,3,11,0,7),r.fill(),r.fillStyle="#8C6640",r.fillRect(-1,-14,3,8),r.fillStyle="#3E6B3A",xe(r,[[2,-10],[12,-15],[9,-6]]),r.fillStyle="rgba(255,255,255,.3)",r.beginPath(),r.arc(-8,-1,3,0,7),r.fill();else if(o==="fish")r.fillStyle=a,r.beginPath(),r.ellipse(-3,0,14,8,0,0,7),r.fill(),xe(r,[[9,0],[19,-9],[19,9]]),r.fillStyle="rgba(255,255,255,.25)",xe(r,[[-12,-3],[2,-7],[-2,-1]]),r.fillStyle="#26302A",r.beginPath(),r.arc(-10,-2,2,0,7),r.fill();else if(o==="rod")r.strokeStyle=a,r.lineWidth=4,r.beginPath(),r.moveTo(-16,17),r.lineTo(14,-16),r.stroke(),r.strokeStyle="#26302A",r.lineWidth=1,r.beginPath(),r.moveTo(14,-16),r.lineTo(14,8),r.stroke(),r.fillStyle="#E0352B",r.beginPath(),r.arc(14,10,4,0,7),r.fill();else if(o==="boat")r.fillStyle=a,xe(r,[[-19,-3],[19,-3],[13,10],[-13,10]]),r.fillStyle="rgba(0,0,0,.2)",xe(r,[[-15,-3],[15,-3],[13,1],[-13,1]]),r.fillStyle=h,r.fillRect(-2,-14,3,11);else if(o==="minecart"){r.fillStyle=a,xe(r,[[-16,-10],[16,-10],[13,8],[-13,8]]),r.fillStyle="rgba(0,0,0,.25)",xe(r,[[-12,-10],[12,-10],[11,-5],[-11,-5]]),r.fillStyle="#26302A";for(let c of[-8,8])r.beginPath(),r.arc(c,10,4,0,7),r.fill()}else if(o==="saddle")r.fillStyle=a,xe(r,[[-16,-2],[-10,-10],[-2,-6],[6,-12],[16,-4],[12,8],[-12,8]]),r.fillStyle="#26302A",r.fillRect(-2,8,4,9),r.fillStyle="#D9A63A",r.fillRect(-4,15,8,3);else if(o==="paper"){r.fillStyle=a,xe(r,[[-13,-16],[11,-17],[14,15],[-12,16]]),r.fillStyle="rgba(20,24,20,.16)";for(let c=0;c<4;c++)r.fillRect(-8,-9+c*6,16,2)}else o==="book"?(r.fillStyle=a,xe(r,[[-15,-15],[13,-17],[15,15],[-13,17]]),r.fillStyle="#EFEBDD",xe(r,[[10,-14],[14,-14],[15,13],[11,14]]),r.fillStyle="#E1C04F",xe(r,[[-8,-6],[6,-7],[6,-2],[-8,-1]])):o==="bow"?(r.strokeStyle=a,r.lineWidth=4,r.beginPath(),r.arc(-10,-10,24,-.15,Math.PI/2+.15),r.stroke(),r.strokeStyle="#EFEBDD",r.lineWidth=1.5,r.beginPath(),r.moveTo(13,-14),r.lineTo(-14,13),r.stroke()):o==="arrow"?(r.rotate(-Math.PI/4),r.fillStyle="#8C6640",r.fillRect(-1.5,-14,3,30),r.fillStyle=a,xe(r,[[0,-22],[6,-13],[-6,-13]]),r.fillStyle="#F4EFE2",xe(r,[[-1,10],[-7,18],[-1,16]]),xe(r,[[1,10],[7,18],[1,16]])):o==="meat"?(r.fillStyle=a,r.beginPath(),r.ellipse(-3,2,13,10,-.4,0,7),r.fill(),r.fillStyle="#EFEBDD",r.fillRect(7,-12,5,12),r.beginPath(),r.arc(11,-13,4,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.22)",r.beginPath(),r.ellipse(-7,-1,5,3,-.4,0,7),r.fill()):o==="gem"?(r.fillStyle=a,xe(r,[[0,-16],[14,-4],[0,16],[-14,-4]]),r.fillStyle="rgba(255,255,255,.35)",xe(r,[[0,-16],[14,-4],[0,-2]])):o==="robot"?(r.fillStyle="#26302A",r.fillRect(-1,-21,2,8),r.fillStyle="#E0352B",r.beginPath(),r.arc(0,-21,3,0,7),r.fill(),r.fillStyle=a,r.fillRect(-14,-13,28,22),r.fillStyle="rgba(255,255,255,.25)",r.fillRect(-14,-13,28,4),r.fillStyle="#26302A",r.fillRect(-9,-6,6,6),r.fillRect(3,-6,6,6),r.fillRect(-5,3,10,2),r.fillStyle="#8C8A84",r.fillRect(-10,10,20,8)):(r.rotate(-Math.PI/4),r.fillStyle=o==="stick"?a:h,r.fillRect(-3,-14,6,32),r.fillStyle=a,o==="pickaxe"&&(r.beginPath(),r.moveTo(-16,-14),r.quadraticCurveTo(0,-24,16,-14),r.lineTo(14,-9),r.quadraticCurveTo(0,-17,-14,-9),r.closePath(),r.fill()),o==="axe"&&xe(r,[[2,-18],[15,-14],[15,-2],[2,-6]]),o==="shovel"&&xe(r,[[-7,-22],[7,-22],[8,-10],[0,-5],[-8,-10]]),o==="hoe"&&r.fillRect(-3,-18,14,5),o==="sword"&&(r.fillRect(-4,-24,8,30),xe(r,[[-4,-24],[0,-30],[4,-24]]),r.fillStyle=h,r.fillRect(-9,6,18,4)));r.restore(),e[i.id]=s.toDataURL()}for(let i of n.blueprints||[]){let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d");r.fillStyle="#26302A",xe(r,[[6,10],[40,6],[42,38],[8,42]]),r.fillStyle="rgba(239,235,221,.55)";for(let o=0;o<4;o++)r.fillRect(12,14+o*7,24,2);r.fillStyle=i.id==="bp_diamond"?"#6FC7C0":"#D8D4CA",xe(r,[[28,26],[36,30],[30,38],[24,32]]),e[i.id]=s.toDataURL()}return e}function Ay(){let n=My(99),t=[],e=[];for(let i=0;i<4;i++){let s=document.createElement("canvas");s.width=s.height=Ns;let r=s.getContext("2d");i&&r.drawImage(e[i-1],0,0),r.fillStyle="rgba(21,23,20,0.55)";for(let o=0;o<3+i*2;o++){let a=6+n()*20,h=6+n()*20,c=n()*Math.PI;xe(r,[[a,h],[a+Math.cos(c)*9,h+Math.sin(c)*9],[a+Math.cos(c+.3)*6,h+Math.sin(c+.3)*6]])}e.push(s),t.push(s)}return t}function Nw(n,t,e,i,s){n.clearRect(0,0,s,s);let r=t.pattern,o=t.accent?Rn(t.accent):e,a=(h,c,p)=>{n.fillStyle=p,n.fillRect(h,s-c,2,c)};if(r==="flower"){a(15,18,kt(e)),n.fillStyle=kt(e,1.1),xe(n,[[16,26],[9,20],[15,22]]),xe(n,[[17,24],[24,18],[18,21]]),n.fillStyle=kt(o);for(let h=0;h<5;h++){let c=h/5*Math.PI*2;xe(n,[[16,9],[16+Math.cos(c)*7,9+Math.sin(c)*7],[16+Math.cos(c+.6)*7,9+Math.sin(c+.6)*7]])}n.fillStyle=kt(Rn("#E1C04F")),n.fillRect(14,7,4,4)}else if(r==="tallgrass"||r==="fern")for(let h=0;h<6;h++){let c=4+h*4+Math.floor(i()*2),p=14+Math.floor(i()*14);n.fillStyle=kt(e,i()<.5?.9:1.1),xe(n,[[c,s],[c+3,s],[c+1+(r==="fern"?2:0),s-p]])}else if(r==="deadbush")n.strokeStyle=kt(e),n.lineWidth=2,n.beginPath(),n.moveTo(16,s),n.lineTo(16,18),n.lineTo(9,10),n.moveTo(16,20),n.lineTo(24,11),n.moveTo(16,24),n.lineTo(7,19),n.stroke();else if(r==="mushroom")n.fillStyle=kt(e),n.fillRect(14,18,4,14),n.fillStyle=kt(o),xe(n,[[6,19],[10,11],[16,8],[22,11],[26,19]]),n.fillStyle=kt(Rn("#EFEBDD")),n.fillRect(12,13,3,2),n.fillRect(19,15,2,2);else if(r==="ladder"){n.fillStyle=kt(e),n.fillRect(5,0,3,s),n.fillRect(s-8,0,3,s),n.fillStyle=kt(e,1.12);for(let h=3;h<s;h+=7)n.fillRect(5,h,s-10,3)}else if(r==="scaffold")n.fillStyle=kt(e,.82),n.fillRect(0,0,4,s),n.fillRect(s-4,0,4,s),n.fillStyle=kt(e),n.fillRect(0,0,s,4),n.fillRect(0,s-4,s,4),n.fillStyle=kt(e,1.1),xe(n,[[3,s-6],[s-6,3],[s-3,6],[6,s-3]]);else if(r==="wheat"){let h=Number(t.block.split("_")[1])||0,c=[8,14,21,28][h];for(let p=0;p<5;p++){let f=5+p*5;n.fillStyle=kt(e),n.fillRect(f,s-c,2,c),h===3&&(n.fillStyle=kt(o),xe(n,[[f-2,s-c+9],[f+1,s-c-1],[f+4,s-c+9]]))}}else if(r==="rail"){let h=(t.block.match(/_(ew|ne|nw|se|sw)$/)||[0,"ns"])[1],c={ns:0,ew:1,ne:0,se:1,sw:2,nw:3}[h];n.save(),n.translate(s/2,s/2),n.rotate(c*Math.PI/2),n.translate(-s/2,-s/2);let p=kt(Rn("#8C6640")),f=kt(e),d=s*.33,g=s*.67;if(h==="ns"||h==="ew"){n.fillStyle=p;for(let v=2;v<s;v+=6)n.fillRect(4,v,s-8,3);n.fillStyle=f,n.fillRect(d-1.5,0,3,s),n.fillRect(g-1.5,0,3,s),t.accent&&(n.fillStyle=kt(o),n.fillRect(s/2-1.5,3,3,s-6))}else{n.strokeStyle=p,n.lineWidth=3;for(let v=0;v<5;v++){let m=Math.PI/2+(v+.5)/5*Math.PI/2;n.beginPath(),n.moveTo(s+Math.cos(m)*(s-g-4),Math.sin(m)*(s-g-4)),n.lineTo(s+Math.cos(m)*(s-d+4),Math.sin(m)*(s-d+4)),n.stroke()}n.strokeStyle=f;for(let v of[s-d,s-g])n.beginPath(),n.arc(s,0,v,Math.PI/2,Math.PI),n.stroke()}n.restore()}else r==="door_open"&&(n.fillStyle=kt(e),n.fillRect(0,0,s,3),n.fillRect(0,s-3,s,3),n.fillRect(0,0,3,s),n.fillRect(s-3,0,3,s))}var Ey=`attribute float light; attribute vec2 lt; varying vec2 vUv; varying float vL; varying vec2 vLt; varying float vD;
void main(){ vUv=uv; vL=light; vLt=lt; vec4 mv=modelViewMatrix*vec4(position,1.0); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,Ty=`uniform sampler2D uAtlas; uniform float uDay; uniform vec3 uFog; uniform float uNear; uniform float uFar;
varying vec2 vUv; varying float vL; varying vec2 vLt; varying float vD;
void main(){ vec4 t=texture2D(uAtlas,vUv); if(t.a<0.04) discard;
 vec3 tint=vec3(1.0); float l;
 if(vL>1.5){ l=1.12; } else {
  float sky=vLt.x*mix(0.35,1.0,uDay), bl=vLt.y;
  l=vL*mix(0.16,1.0,max(sky,bl)); l=floor(l*5.0+0.5)/5.0; l=max(l,0.08);
  tint=mix(vec3(1.0),vec3(1.12,0.97,0.8),step(sky,bl)*bl);
 }
 float f=smoothstep(uNear,uFar,vD); gl_FragColor=vec4(mix(t.rgb*l*tint,uFog,f), t.a); }`;function Uw(n,t){let e=Ps(n),i=Ps(t),s=[[e,i]];for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){if(!o&&!r)continue;let a=(e+o)*16,h=(i+r)*16,c=n<a?a-n:n>=a+16?n-(a+16-1):0,p=t<h?h-t:t>=h+16?t-(h+16-1):0;Math.max(c,p)<=14&&s.push([e+o,i+r])}return s}function Cy(n){let t=new Qn(n);t.magFilter=Nn,t.minFilter=Nn,t.generateMipmaps=!1;let e={uAtlas:{value:t},uDay:{value:1},uFog:{value:new at(.94,.92,.87)},uNear:{value:30},uFar:{value:60}},i=new ti({uniforms:e,vertexShader:Ey,fragmentShader:Ty}),s=new ti({uniforms:e,vertexShader:Ey,fragmentShader:Ty,transparent:!0,depthWrite:!1,side:Li});return{opaque:i,trans:s,uniforms:e,tex:t}}function Ry(n){let t=new Pn;return t.setAttribute("position",new Tn(n.pos,3)),t.setAttribute("uv",new Tn(n.uv,2)),t.setAttribute("light",new Tn(n.light,1)),t.setAttribute("lt",new Tn(n.lt,2,!0)),t.setIndex(new Tn(n.index,1)),t.computeBoundingSphere(),t}var Iu=class{constructor({scene:t,mats:e,reg:i,worker:s,diffs:r,onDirty:o}){Object.assign(this,{scene:t,mats:e,reg:i,worker:s,diffs:r,onDirty:o}),this.chunks=new Map,this.dirtyMesh=new Set,this.inflight=0,this.maxInflight=3,this.rd=4,this.rev=0,this.stats={meshMs:[],genMs:[],loaded:0},s.addEventListener("message",a=>this.onMsg(a.data))}onMsg(t){if(t.type!=="chunk"&&t.type!=="mesh")return;let e=gs(t.cx,t.cz),i=this.chunks.get(e);t.type==="chunk"&&this.inflight--,i&&(t.type==="chunk"&&(i.vox=t.vox,i.state="ready",this.stats.genMs.push(t.genMs)),!(t.rev<i.meshRev)&&(this.stats.meshMs.push(t.ms),this.stats.meshMs.length>400&&this.stats.meshMs.shift(),this.setMesh(i,t.mesh)))}setMesh(t,e){for(let i of["o","t"])t[i]&&(this.scene.remove(t[i]),t[i].geometry.dispose(),t[i]=null);e.opaque.index.length&&(t.o=new qe(Ry(e.opaque),this.mats.opaque),t.o.position.set(t.cx*16,0,t.cz*16),t.o.matrixAutoUpdate=!1,t.o.updateMatrix(),this.scene.add(t.o)),e.trans.index.length&&(t.t=new qe(Ry(e.trans),this.mats.trans),t.t.position.set(t.cx*16,0,t.cz*16),t.t.matrixAutoUpdate=!1,t.t.updateMatrix(),t.t.renderOrder=1,this.scene.add(t.t))}flushMeshes(){if(this.dirtyMesh.size){for(let t of this.dirtyMesh){let e=this.chunks.get(t);e&&e.state==="ready"&&(e.meshRev=++this.rev,this.worker.postMessage({type:"mesh",cx:e.cx,cz:e.cz,rev:e.meshRev}))}this.dirtyMesh.clear()}}update(t,e){this.flushMeshes();let i=Ps(t),s=Ps(e),r=Ig(i,s,this.rd);for(let h of r){if(this.inflight>=this.maxInflight)break;let c=gs(h.cx,h.cz);if(this.chunks.has(c))continue;let p={cx:h.cx,cz:h.cz,vox:null,state:"loading",meshRev:++this.rev,o:null,t:null};this.chunks.set(c,p),this.inflight++,this.worker.postMessage({type:"load",cx:h.cx,cz:h.cz,rev:p.meshRev})}let o=this.rd+1.5,a=[];for(let[h,c]of this.chunks){let p=c.cx-i,f=c.cz-s;if(p*p+f*f>o*o){for(let d of["o","t"])c[d]&&(this.scene.remove(c[d]),c[d].geometry.dispose());this.chunks.delete(h),a.push(h)}}a.length&&this.worker.postMessage({type:"drop",keys:a.filter(h=>{let[c,p]=h.split(",").map(Number);return Math.abs(c-i)>this.rd+3||Math.abs(p-s)>this.rd+3})}),this.stats.loaded=[...this.chunks.values()].filter(h=>h.state==="ready").length}ready(t,e){let i=this.chunks.get(gs(Ps(t),Ps(e)));return!!(i&&i.state==="ready")}get(t,e,i){let s=id(t,e,i);if(!s)return e<0?13:0;let r=this.chunks.get(gs(s.cx,s.cz));return r&&r.vox?r.vox[s.i]:0}set(t,e,i,s){let r=id(t,e,i);if(!r)return!1;let o=gs(r.cx,r.cz),a=this.chunks.get(o);if(!a||!a.vox)return!1;a.vox[r.i]=s,vy(this.diffs,o,r.i,s),this.worker.postMessage({type:"set",x:t,y:e,z:i,n:s});let h=Math.floor(t),c=Math.floor(i);for(let[p,f]of Uw(h,c))this.dirtyMesh.add(gs(p,f));return this.onDirty&&this.onDirty(o),!0}setRenderDistance(t){this.rd=t;let e=this.mats.uniforms;e.uFar.value=t*16-2,e.uNear.value=Math.max(8,t*16*.45)}clear(){for(let t of this.chunks.values())for(let e of["o","t"])t[e]&&(this.scene.remove(t[e]),t[e].geometry.dispose());this.chunks.clear()}};var Fd="hw_world",qa=null;function Iy(n){n!==Fd&&(Fd=n,qa=null)}function Py(){return qa||(qa=new Promise((n,t)=>{if(!("indexedDB"in self))return t(new Error("no indexedDB"));let e=indexedDB.open(Fd,1);e.onupgradeneeded=()=>e.result.createObjectStore("kv"),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)}),qa)}function Od(n,t){return Py().then(e=>new Promise((i,s)=>{let r=e.transaction("kv",n),o=r.objectStore("kv"),a=t(o);r.oncomplete=()=>i(a instanceof IDBRequest?a.result:void 0),r.onerror=()=>s(r.error)}))}var $a=n=>Od("readonly",t=>t.get(n)),Pu=n=>Od("readwrite",t=>{for(let e in n)t.put(n[e],e)});async function zd(n){let t=await Py();return new Promise((e,i)=>{let s={},r=t.transaction("kv","readonly"),o=r.objectStore("kv").openCursor(IDBKeyRange.bound(n,n+"\uFFFF"));o.onsuccess=()=>{let a=o.result;a&&(s[a.key]=a.value,a.continue())},r.oncomplete=()=>e(s),r.onerror=()=>i(r.error)})}async function Bd(n){let t={};for(let e of n){let i=await $a(e);i!==void 0&&(t[e]=i)}await Od("readwrite",e=>e.clear()),await Pu(t)}function I(n,t,...e){let i=document.createElement(n);for(let s in t||{}){let r=t[s];r==null||r===!1||(s.startsWith("on")?i.addEventListener(s.slice(2),r):s==="html"?i.innerHTML=r:i.setAttribute(s,r===!0?"":r))}for(let s of e.flat())s!=null&&s!==!1&&i.append(s.nodeType?s:document.createTextNode(String(s)));return i}var Us=n=>document.querySelector(n);function Fw(n,t,e,i,s){let r={t:i,id:n.id,m:n.module,k:n.tkey,y:n.type,ok:t?1:0,a:String(e??"").slice(0,120)};return s&&(r.r=s(r)),r}function Dy(n,t,e,i,s,r){if(!t||!t.id)return null;let o=Fw(t,e,i,s,r),a=n.get("ke_log"),h=Array.isArray(a)?a:[];if(h.push(o),n.set("ke_log",h),t.local)return o;if(e){let f=n.get("ke_correct"),d=Array.isArray(f)?f:[];d.includes(t.id)||(d.push(t.id),n.set("ke_correct",d))}let c=n.get("ke_mistakes")||{},p=c[t.id]&&!c[t.id].d?c[t.id]:null;return e?p&&(p.c++,p.u=s,p.c>=3&&(c[t.id]={d:1,w:p.w,t:p.t,u:s})):c[t.id]={c:0,w:((c[t.id]||{}).w||0)+1,t:s,u:s},(!e||p)&&n.set("ke_mistakes",c),o}var Lu=(n,t=()=>!1)=>n.filter(e=>!t(e)).concat(n.filter(e=>t(e))),Ly=n=>n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate();function Ny(n,t=Date.now()){let e=Ly(new Date(t)),i=0;for(let s of Array.isArray(n)?n:[])s&&Ly(new Date(s.t))===e&&i++;return i}function Uy(n,{learnedQ:t=new Set,mistakes:e={},correct:i=new Set,arrange:s=a=>a}={},r=5,o=Math.random){let a=[],h=[],c=[],p=[];for(let m of n)e[m]&&!e[m].d?a.push(m):t.has(m)?p.push(m):i.has(m)?c.push(m):h.push(m);let f=m=>{for(let _=m.length-1;_>0;_--){let x=Math.floor(o()*(_+1));[m[_],m[x]]=[m[x],m[_]]}return m};[a,h,c,p]=[a,h,c,p].map(m=>s(f(m)));let d=[],g=(m,_)=>{for(;_-- >0&&m.length;)d.push(m.pop())},v=Math.round(r*.7);return g(a,Math.ceil(v/2)),g(h,v-d.length),g(a,v-d.length),g(c,r-d.length),g(h,r-d.length),g(a,r-d.length),g(p,r-d.length),d}var Ow="../../",zw=["data/words.js","data/words-2.js","data/words-3.js","data/words-4.js","data/words-5.js","data/words-6.js","data/words-7.js","data/words-8.js","data/phrases.js","data/roots.js","data/grammar.js","data/patterns.js","engine.js","syncmerge.js"],Hd=["zh2en","en2zh","zh2en-type","phrase-fill","grammar-fill","pattern-choose"],Du=null,Ya=()=>({get:n=>{try{return JSON.parse(localStorage.getItem(n)||"null")}catch{return null}},set:(n,t)=>localStorage.setItem(n,JSON.stringify(t))}),Vd=null,Fy=n=>{Vd=n},Oy=()=>Ny(Ya().get("ke_log")),Nu=null;function zy(n=Nu){let t=window.KidsDaily&&window.KidsDaily._core,e=Ya();return n&&t?n.markOld(t.okCounts(e.get("ke_log"),(e.get("ke_agg")||{}).agg),e.get("ke_learned")):new Set}function Uu(){try{let n=window.KidsDaily&&window.KidsDaily._core,t=Ya();if(!n)return()=>!1;let e=n.okCounts(t.get("ke_log"),(t.get("ke_agg")||{}).agg);return i=>!!i&&!n.isNew(e.get(i)||0)}catch{return()=>!1}}var Bw=n=>{try{return n&&n.local?Uu()(n.id):!!(n&&Nu&&Nu.byId[n.id]&&zy().has(n.id))}catch{return!1}};function ja(n,t,e,i=!0){i&&window.KidsDaily&&window.KidsDaily.rec("english",t,null,Bw(n)?2:0);try{Dy(Ya(),n,t,e,Date.now(),window.KESyncMerge&&window.KESyncMerge.rid)}catch(s){console.warn("[hero-world] \u5B78\u7FD2\u7D00\u9304\u5BEB\u4E0D\u9032\u53BB",s)}if(Vd)try{Vd(t,n)}catch{}}function Gd(n,t,e){try{let i=Ya(),s=zy(n),r=window.KE;t=Object.assign({},t,{scope:(i.get("ke_settings")||{}).wordScope||""});let o=n.list(t).filter(f=>f.type!=="speak"&&(f.module!=="words"||r.wordScopeOk(t.scope,f))).map(f=>f.id),a=f=>n.byId[f].module==="words",h=f=>{let d=r.lvWeave(f.filter(a).map(v=>n.byId[v]),Math.floor(Math.random()*6)).map(v=>v.id).reverse(),g=0;return f.map(v=>a(v)?d[g++]:v)},c=Uy(o,{learnedQ:s,mistakes:i.get("ke_mistakes")||{},correct:new Set(i.get("ke_correct")||[]),arrange:h},e),p=c.length?n.buildQuiz(Object.assign({},t,{ids:c,count:c.length})):[];if(p.length)return p}catch{}return n.buildQuiz(Object.assign({},t,{count:e}))}function Vw(n){return new Promise((t,e)=>{let i=document.createElement("script");i.src=n,i.async=!1,i.onload=t,i.onerror=()=>e(new Error("load "+n)),document.head.appendChild(i)})}function Wd(){return Du||(Du=(async()=>{await Promise.all(zw.map(t=>Vw(Ow+t)));let n=window;return Nu=new n.KE.Engine({words:n.DATA_WORDS||[],phrases:n.DATA_PHRASES||[],roots:n.DATA_ROOTS||[],grammar:n.DATA_GRAMMAR||[],patterns:n.DATA_PATTERNS||[]})})().catch(n=>{throw Du=null,n})),Du}async function By(n,{onReward:t,onAnswer:e,onClose:i,count:s=5}){n.innerHTML="",n.hidden=!1;let r=I("div",{class:"panel quiz"});n.append(r),r.append(I("div",{class:"p-head"},I("h2",{},"\u7DF4\u7FD2\u77F3\u7891"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:d},"\xD7")),I("p",{class:"muted"},"\u984C\u5EAB\u8F09\u5165\u4E2D\u2026"));let o;try{o=await Wd()}catch{r.lastChild.textContent="\u984C\u5EAB\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u7DB2\u8DEF\u5F8C\u518D\u8A66\u4E00\u6B21\u3002";return}let a=window.KE,h=[],c=0,p=0,f=0;function d(){n.hidden=!0,n.innerHTML="",i&&i()}function g(){h=Gd(o,{modules:["words","phrases","grammar","patterns"],types:Hd},s),h.length||(h=o.buildQuiz({modules:["words"],types:["zh2en","en2zh"],count:s})),c=0,p=0,f=0,v()}function v(){r.innerHTML="";let x=h[c],T=a.isTyped(x);n._q=x;let O=I("div",{class:"fb"}),R=I("div",{class:"q-body"});r.append(I("div",{class:"p-head"},I("h2",{},"\u7DF4\u7FD2\u77F3\u7891 ",I("small",{},`\u7B2C ${c+1} / ${h.length} \u984C`)),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:d},"\xD7")),I("div",{class:"q-type"},(a.TYPES[x.type]||"\u984C\u76EE")+(T?"\u3000\u6253\u5B57\u984C \xB7 \u7B54\u5C0D 2 \u91D1\u5E63":"\u3000\u7B54\u5C0D 1 \u91D1\u5E63")),I("div",{class:"q-prompt"+(x.en?" en":"")},x.prompt),x.sub?I("div",{class:"q-sub"},x.sub):null,R,O);let L=!1,N=(D,E)=>{if(L)return;L=!0,ja(x,D,E);let C=sy(D,T);e&&e(D),D&&(f++,p+=C,t&&t(C)),O.className="fb "+(D?"ok":"bad"),O.append(I("div",{},D?`\u7B54\u5C0D\u4E86\uFF01 +${C} \u91D1\u5E63`:"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",D?null:I("b",{class:"en"},x.answer)),!D&&x.why?I("div",{class:"why"},x.why):null,I("button",{class:"btn",onclick:m},c+1<h.length?"\u4E0B\u4E00\u984C":"\u770B\u7D50\u679C"))};if(x.input==="type"){let D=I("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),E=()=>{L||!D.value.trim()||N(o.check(x,D.value).ok,D.value)};D.addEventListener("keydown",C=>{C.stopPropagation(),C.key==="Enter"&&E()}),R.append(I("div",{class:"typerow"},D,I("button",{class:"btn",onclick:E},"\u9001\u51FA"))),setTimeout(()=>D.focus(),50)}else{let D=I("div",{class:"opts"});(x.options||[]).forEach(E=>D.append(I("button",{class:"opt"+(/[a-z]/i.test(E)?" en":""),onclick:C=>{if(L)return;let U=o.check(x,E).ok;C.currentTarget.classList.add(U?"ok":"bad"),N(U,E)}},E))),R.append(D)}}function m(){c++,c<h.length?v():_()}function _(){r.innerHTML="",r.append(I("div",{class:"p-head"},I("h2",{},"\u9019\u4E00\u56DE\u7D50\u675F"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:d},"\xD7")),I("p",{class:"big"},`\u7B54\u5C0D ${f} / ${h.length} \u984C\uFF0C\u62FF\u5230 ${p} \u91D1\u5E63`),I("div",{class:"row"},I("button",{class:"btn",onclick:g},"\u518D\u4F86\u4E00\u56DE"),I("button",{class:"btn ghost",onclick:d},"\u56DE\u53BB\u84CB\u623F\u5B50")))}g()}var ky=new Set(Hd);async function Za(n,{ids:t=[],onDone:e,types:i,modules:s,title:r,okText:o,daily:a=!0,question:h=null}){n.innerHTML="",n.hidden=!1;let c=I("div",{class:"panel quiz"});n.append(c),c.append(I("p",{class:"muted"},"\u932F\u984C\u602A\u51FA\u984C\u4E2D\u2026"));let p;try{p=await Wd()}catch{c.textContent="\u984C\u5EAB\u8F09\u5165\u5931\u6557",setTimeout(()=>{n.hidden=!0,e&&e(null)},1200);return}let f=window.KE,d=h,g=i?new Set(i.filter(R=>ky.has(R))):ky;if(!d)for(let R of t){let L=p.byId[R];if(L&&g.has(L.type)){d=p.get(R);break}}let v=!!d&&!h;d||(d=Gd(p,{modules:s||["words","phrases","grammar","patterns"],types:i?[...g]:Hd},1)[0]||p.buildQuiz({modules:["words"],types:["zh2en","en2zh"],count:1})[0]);let m=f.isTyped(d);n._q=d,c.innerHTML="";let _=I("div",{class:"fb"}),x=I("div",{class:"q-body"});c.append(I("div",{class:"p-head"},I("h2",{},r||"\u932F\u984C\u602A\u4F86\u4E86\uFF01")),I("div",{class:"q-type"},h?"\u8B80\u5B8C\u56DE\u7B54\uFF1A\u9078\u51FA\u5C0D\u7684\u7B54\u6848":(v?"\u4F60\u4EE5\u524D\u932F\u904E\u7684\u984C\u76EE":f.TYPES[d.type]||"\u984C\u76EE")+"\u3000\u7B54\u5C0D\u5C31\u80FD\u6253\u6557\u5B83"),I("div",{class:"q-prompt"+(d.en?" en":"")},d.prompt),d.sub?I("div",{class:"q-sub"},d.sub):null,x,_);let T=!1,O=(R,L)=>{T||(T=!0,ja(d,R,L,a),_.className="fb "+(R?"ok":"bad"),_.append(I("div",{},R?o||"\u7B54\u5C0D\u4E86\uFF01\u932F\u984C\u602A\u8B8A\u6210\u7D19\u7247\u98DB\u8D70\u4E86":"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",R?null:I("b",{class:"en"},d.answer)),!R&&d.why?I("div",{class:"why"},d.why):null,I("button",{class:"btn",onclick:()=>{n.hidden=!0,n.innerHTML="",e&&e(R,m,d)}},"\u7E7C\u7E8C")))};if(d.input==="type"){let R=I("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),L=()=>{T||!R.value.trim()||O(p.check(d,R.value).ok,R.value)};R.addEventListener("keydown",N=>{N.stopPropagation(),N.key==="Enter"&&L()}),x.append(I("div",{class:"typerow"},R,I("button",{class:"btn",onclick:L},"\u9001\u51FA"))),setTimeout(()=>R.focus(),50)}else{let R=I("div",{class:"opts"});(d.options||[]).forEach(L=>R.append(I("button",{class:"opt"+(/[a-z]/i.test(L)?" en":""),onclick:N=>{if(T)return;let D=p.check(d,L).ok;N.currentTarget.classList.add(D?"ok":"bad"),O(D,L)}},L))),x.append(R)}}async function Vy(n,{quest:t,onDone:e}){n.innerHTML="",n.hidden=!1;let i=I("div",{class:"panel quiz"});n.append(i),i.append(I("p",{class:"muted"},"\u59D4\u8A17\u6E96\u5099\u4E2D\u2026"));let s;try{s=await Wd()}catch{i.textContent="\u984C\u5EAB\u8F09\u5165\u5931\u6557",setTimeout(()=>{n.hidden=!0,e&&e(-1)},1200);return}let r=window.KE,o=Gd(s,{modules:[t.module],types:t.types},t.count);o.length||(o=s.buildQuiz({modules:["words"],types:["zh2en","en2zh"],count:t.count}));let a=0,h=0,c=()=>{i.innerHTML="";let p=o[a];n._q=p;let f=I("div",{class:"fb"}),d=I("div",{class:"q-body"});i.append(I("div",{class:"p-head"},I("h2",{},t.title_zh+" ",I("small",{},`\u7B2C ${a+1} / ${o.length} \u984C \xB7 \u8981\u7B54\u5C0D ${t.need} \u984C`))),I("div",{class:"q-type"},r.TYPES[p.type]||"\u984C\u76EE"),I("div",{class:"q-prompt"+(p.en?" en":"")},p.prompt),p.sub?I("div",{class:"q-sub"},p.sub):null,d,f);let g=!1,v=(m,_)=>{g||(g=!0,ja(p,m,_),m&&h++,f.className="fb "+(m?"ok":"bad"),f.append(I("div",{},m?"\u7B54\u5C0D\u4E86\uFF01":"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",m?null:I("b",{class:"en"},p.answer)),!m&&p.why?I("div",{class:"why"},p.why):null,I("button",{class:"btn",onclick:()=>{a++,a<o.length?c():(n.hidden=!0,n.innerHTML="",e&&e(h,o.length))}},a+1<o.length?"\u4E0B\u4E00\u984C":"\u5B8C\u6210")))};if(p.input==="type"){let m=I("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),_=()=>{g||!m.value.trim()||v(s.check(p,m.value).ok,m.value)};m.addEventListener("keydown",x=>{x.stopPropagation(),x.key==="Enter"&&_()}),d.append(I("div",{class:"typerow"},m,I("button",{class:"btn",onclick:_},"\u9001\u51FA"))),setTimeout(()=>m.focus(),50)}else{let m=I("div",{class:"opts"});(p.options||[]).forEach(_=>m.append(I("button",{class:"opt"+(/[a-z]/i.test(_)?" en":""),onclick:x=>{if(g)return;let T=s.check(p,_).ok;x.currentTarget.classList.add(T?"ok":"bad"),v(T,_)}},_))),d.append(m)}};c()}function Hy(n,t,e){let[i,s]=String(n).split(",").map(Number),r=p=>ci(4242,i|0,t*7+p,s|0),o=e.professions[Math.floor(r(1)*e.professions.length)],a=e.quests,h=Math.floor(r(2)*a.length),c=(h+1+Math.floor(r(3)*(a.length-1)))%a.length;return{prof:o,quests:[a[h],a[c]]}}function Gy(n,t,e,i=()=>64){return n.coins<e.price?{ok:!1,reason:"coins"}:e.blueprint?Co(n,e.blueprint)?{ok:!1,reason:"owned"}:(Ir(n,e.price),n.owned.push(e.blueprint),{ok:!0}):Cr(t,e.give,e.count,i)?(Ir(n,e.price),Mn(t,e.give,e.count,i),{ok:!0}):{ok:!1,reason:"full"}}var Xd=(n,t,e)=>!!(n&&n[t.id]===e);function Wy(n,t,e,i,s,r,o=()=>64){if(Xd(n,t,i))return{ok:!1,reason:"done"};if(e<t.need)return{ok:!1,reason:"need"};n[t.id]=i,fi(s,t.reward.coins|0);let a={};for(let h in t.reward.items||{}){let c=Mn(r,h,t.reward.items[h],o);c&&(a[h]=c)}return{ok:!0,coins:t.reward.coins|0,items:t.reward.items||{},leftovers:a}}function lr(n=new Date){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit"}).format(n)}var qd={survival:{db:"hw_world",seedOffset:0},creative:{db:"hw_creative",seedOffset:1}},ku=n=>n==="creative"?"creative":"survival",Xy=n=>qd[ku(n)].db;function qy(n,t,e){return n?n.isSet(e)?n.verify(t,e)?{ok:!0}:{ok:!1,reason:"wrong"}:{ok:!1,reason:"unset"}:{ok:!1,reason:"nopin"}}function $y(n){let t=ku(n)==="creative";return{creative:t,consume:!t,drops:!t,damage:!t,coins:!t,quizMobs:!t,portals:!t,trading:!t,breakTime:t?.08:null}}function $d(n){return n.blocks.filter(t=>t.n&&t.placeable&&!["stele","bedrock","door_open"].includes(t.id)&&!t.portal&&!t.liquid&&!t.hidden).map(t=>t.id)}var Yy=["grass","stone_bricks","planks","glass","wool_red","paper_yellow","lantern","door","flower_rose"];var ip={};pi(ip,{BREED_CAP:()=>ep,LOVE_MS:()=>Zy,MAX_STAGE:()=>Xw,STAGE_SECONDS:()=>Ww,armorMax:()=>jy,armorPoints:()=>Ja,canTill:()=>jd,eat:()=>tp,equip:()=>qw,findMate:()=>np,harvest:()=>Zd,nearWater:()=>Jd,reduceDamage:()=>Qd,stageAt:()=>Yd,wearArmor:()=>Kd});var Ww=60,Xw=3;function Yd(n,t,e){let i=Math.floor((t-n)/1e3/(e?30:60));return Math.max(0,Math.min(3,i))}var jd=(n,t)=>(n==="grass"||n==="dirt")&&t;function Zd(n,t=Math.random){return n>=3?[{id:"wheat",n:1},{id:"seeds",n:1+Math.floor(t()*2)}]:[{id:"seeds",n:1}]}function Jd(n,t,e,i,s,r=4){for(let o=-r;o<=r;o++)for(let a=-r;a<=r;a++)for(let h of[0,-1])if(t(n(e+a,i+h,s+o)))return!0;return!1}function Ja(n,t){return(n||[]).reduce((e,i)=>{let s=i&&t.get(i);return e+(s&&s.armor?s.armor.points:0)},0)}var jy=(n,t)=>{let e=n&&t.get(n);return e&&e.armor?e.armor.dur||100:0};function Kd(n,t,e,i=1){let s=[];return n.forEach((r,o)=>{if(!r)return;let a=(t[o]==null?jy(r,e):t[o])-i;a<=0?(s.push(r),n[o]=null,t[o]=null):t[o]=a}),s}var Qd=(n,t)=>Math.max(0,Math.round(n*(1-Math.min(.8,t*.04))));function qw(n,t,e,i){let s=e&&i.get(e);if(e&&(!s||!s.armor||s.armor.slot!==t))return{ok:!1};let r=n[t]||null;return n[t]=e||null,{ok:!0,old:r}}function tp(n,t,e){return n.hp>=e?!1:(n.hp=Math.min(e,n.hp+t),!0)}var Zy=3e4,ep=12;function np(n,t,e){return n.find(i=>i!==t&&!i.gone&&i.type===t.type&&i.love&&e-i.love<Zy&&Math.hypot(i.p.x-t.p.x,i.p.z-t.p.z)<8)||null}var ap={};pi(ap,{apply:()=>zu,duck:()=>cr,muted:()=>Ka,rainLevel:()=>op,scene:()=>rp,setVolume:()=>Bu,sfx:()=>dn,state:()=>$w,toggleMute:()=>sp,unlock:()=>Ou});var yn=null,Pr=null,Fu=null,Io=null,wi=()=>window.HIAudio||null,Ky=()=>wi()?wi().get():{muted:!1,music:.35,sfx:.7};function Ou(){try{wi()&&wi().unlock()}catch{}if(!yn){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;yn=new n,Pr=yn.createGain(),Pr.connect(yn.destination),Fu=yn.createBuffer(1,yn.sampleRate,yn.sampleRate);let t=Fu.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}yn.state==="suspended"&&yn.resume(),zu()}function zu(){if(Pr){let n=Ky();Pr.gain.setTargetAtTime(n.muted?0:n.sfx,yn.currentTime,.03)}}var Ka=()=>Ky().muted;function sp(){return wi()&&wi().toggle(),zu(),Ka()}function Bu(n){wi()&&wi().set(n),zu()}function rp(n){try{wi()&&wi().scene(n)}catch{}}function cr(n){let t=wi();t&&(n&&cr.id==null?cr.id=t.duckStart():!n&&cr.id!=null&&(t.duckEnd(cr.id),cr.id=null))}function Qy(n,t,e,i,s){n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(i,t+e),n.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function Ni(n,t,e,i,s,r,o){let a=yn.createOscillator(),h=yn.createGain();a.type=n,a.frequency.setValueAtTime(t,e),o&&a.frequency.exponentialRampToValueAtTime(o,e+i+r),Qy(h,e,i,s,r),a.connect(h),h.connect(Pr),a.start(e),a.stop(e+i+r+.05)}function ur(n,t,e,i,s,r=1){let o=yn.createBufferSource(),a=yn.createBiquadFilter(),h=yn.createGain();o.buffer=Fu,a.type=n,a.frequency.value=t,a.Q.value=r,Qy(h,e,.004,i,s),o.connect(a),a.connect(h),h.connect(Pr),o.start(e,Math.random()*.5),o.stop(e+s+.05)}var Jy={wood:(n,t)=>{Ni("sine",190*t,n,.003,.16,.12,95*t),ur("bandpass",700*t,n,.08,.08,2)},stone:(n,t)=>{ur("highpass",1800*t,n,.1,.06),Ni("triangle",140*t,n,.002,.08,.08,90*t)},sand:(n,t)=>{ur("lowpass",520*t,n,.12,.18)},glass:(n,t)=>{Ni("sine",1900*t,n,.002,.08,.25,1500*t),ur("highpass",4200,n,.06,.12)},soft:(n,t)=>{ur("bandpass",850*t,n,.09,.1,.8)}};function dn(n,t="soft"){if(!yn||Ka())return;let e=yn.currentTime+.005,i=Jy[t]||Jy.soft;switch(n){case"break":i(e,1),i(e+.05,.8);break;case"hit":i(e,1.15);break;case"place":i(e,1.3);break;case"step":{ur(t==="stone"?"highpass":"bandpass",t==="stone"?1500:650,e,t==="sand"?.05:.035,.06);break}case"pickup":Ni("sine",880,e,.002,.07,.08,1320);break;case"chest":Ni("triangle",160,e,.02,.07,.3,120),Ni("sine",330,e+.12,.005,.05,.15);break;case"door":Ni("sawtooth",120,e,.03,.04,.3,160),ur("lowpass",400,e+.25,.08,.1);break;case"eat":[0,.13,.26].forEach(s=>ur("bandpass",1200+Math.random()*600,e+s,.07,.07,1.5));break;case"trade":Ni("triangle",659,e,.005,.08,.15),Ni("triangle",988,e+.1,.005,.08,.25);break;case"coin":Ni("sine",1319,e,.002,.08,.08),Ni("sine",1976,e+.07,.002,.08,.22);break;case"hurt":Ni("triangle",300,e,.005,.1,.18,200);break;default:break}}function op(n){if(yn){if(!Io&&n>.01){let t=yn.createBufferSource(),e=yn.createBiquadFilter(),i=yn.createBiquadFilter(),s=yn.createGain();t.buffer=Fu,t.loop=!0,e.type="lowpass",e.frequency.value=2600,i.type="highpass",i.frequency.value=400,s.gain.value=0,t.connect(i),i.connect(e),e.connect(s),s.connect(Pr),t.start(),Io={s:t,g:s}}Io&&Io.g.gain.setTargetAtTime(.06*n,yn.currentTime,.4)}}var $w=()=>({ctx:yn?yn.state:"none",hi:wi()?wi().state():null,rain:Io?+Io.g.gain.value.toFixed(3):0});var dp={};pi(dp,{HI_SCENE:()=>cp,createWeather:()=>up,precipFor:()=>fp,sceneFor:()=>lp,soundOf:()=>hr,stepWeather:()=>hp});function hr(n){if(!n)return"soft";let t=n.pattern||"";return t==="glass"||t==="stained"||t==="ice"?"glass":t==="sand"||t==="snow"||n.id==="sand"||n.id==="farmland"?"sand":n.tool==="axe"||t==="planks"||t==="log"||t==="door"?"wood":n.tool==="pickaxe"?"stone":"soft"}function lp({day:n,underground:t}){return t?"cave":n<.25?"night":"calm"}var cp={calm:"hub",night:"night",cave:"cave"};function up(n=Math.random){return{kind:"clear",left:180+n()*300,level:0}}function hp(n,t,e=Math.random){n.left-=t,n.left<=0&&(n.kind==="clear"?(n.kind="rain",n.left=60+e()*90):(n.kind="clear",n.left=180+e()*300));let i=n.kind==="rain"?1:0;return n.level+=Math.sign(i-n.level)*Math.min(Math.abs(i-n.level),t/6),n}function fp(n,t){return!t||t.level<=.01||n==="desert"?null:n==="snow"||n==="snowfield"?"snow":"rain"}var Yw=[1,2,4,6,8];function Po(n,t){if(t&&(t.type==="rod"||t.type==="bow")&&(t=null),!n||n.hardness<0)return{time:1/0,harvest:!1,usesTool:!1};let e=.25+n.hardness*.55,i=n.tier|0,r=!!(t&&n.tool&&t.type===n.tool)?t.tier:0;return i>0&&r<i?{time:e*3,harvest:!1,usesTool:!!t&&t.type!=="sword"}:{time:Math.max(.1,e/Yw[r]),harvest:!0,usesTool:!!t&&t.type!=="sword"}}function fr(n,t,e,i=1){let s=n.slots[t];if(!s)return{broke:!1};let r=e.toolOf(s.id);if(!r)return{broke:!1};let o=r.durability;return s.dur=(s.dur==null?o:s.dur)-i,s.dur<=0?(n.slots[t]=null,{broke:!0,id:s.id}):{broke:!1,left:s.dur,max:o}}function tx(n,t){if(!n)return null;let e=t.toolOf(n.id),i=!e&&t.get(n.id),s=e?e.durability:i&&i.armor?i.armor.dur||100:0;if(!s)return null;let r=n.dur==null?s:n.dur;return{left:r,max:s,frac:r/s}}var _p={};pi(_p,{collect:()=>yp,createFurnace:()=>pp,dismantle:()=>xp,start:()=>mp,tick:()=>gp});function pp(){return{fuel:0,jobs:[],done:{}}}function mp(n,t,e,i=4){if(ui(t,e.in)<1)return{ok:!1,reason:"materials"};let s=n.jobs.length;if(n.fuel-s<1){if(ui(t,"coal")<1)return{ok:!1,reason:"fuel"};Ds(t,"coal",1),n.fuel+=i}return Ds(t,e.in,1),n.jobs.push({in:e.in,out:e.out,left:e.time}),{ok:!0}}function gp(n,t){for(;t>0&&n.jobs.length;){let e=n.jobs[0],i=Math.min(t,e.left);e.left-=i,t-=i,e.left<=1e-9&&(n.jobs.shift(),n.fuel-=1,n.done[e.out]=(n.done[e.out]||0)+1)}return n}function yp(n,t,e=()=>64){let i=0;for(let s of Object.keys(n.done)){let r=Mn(t,s,n.done[s],e);i+=n.done[s]-r,r?n.done[s]=r:delete n.done[s]}return i}function xp(n){let t=Object.assign({},n.done);for(let e of n.jobs)t[e.in]=(t[e.in]||0)+1;return t}var Ep={};pi(Ep,{MAX_HP:()=>Qa,REGEN_EVERY:()=>Zw,SAFE_FALL:()=>jw,createHealth:()=>vp,damage:()=>Mp,fallDamage:()=>bp,hearts:()=>Ap,regen:()=>Sp,respawnPoint:()=>wp});var Qa=20,jw=4,Zw=4;function vp(n=20){return{hp:Math.max(0,Math.min(20,n)),regenT:0}}function bp(n,{water:t=!1,flying:e=!1}={}){return t||e||n<=4?0:Math.floor((n-4)/2)+1}function Mp(n,t){return t>0&&(n.hp=Math.max(0,n.hp-t),n.regenT=0),n.hp<=0}function Sp(n,t){return n.hp<=0||n.hp>=20?(n.regenT=0,!1):(n.regenT+=t,n.regenT>=4?(n.regenT-=4,n.hp=Math.min(20,n.hp+1),!0):!1)}function wp(n,t,e){return n&&e?{x:n.x+.5,y:n.y+1,z:n.z+.5}:{x:t.x,y:t.y,z:t.z}}function Ap(n){let t=[];for(let e=0;e<20/2;e++){let i=n-e*2;t.push(i>=2?"full":i===1?"half":"empty")}return t}var Vu={animal:8,quiz:4};function ex(){return{list:[],nextId:1}}var tl=(n,t)=>n.list.reduce((e,i)=>e+(i.kind===t&&!i.gone?1:0),0);function nx(n,t,e){let i={id:n.nextId++,type:t.id,kind:t.kind,def:t,p:{x:e.x,y:e.y,z:e.z},v:{x:0,y:0,z:0},yaw:0,hp:t.hp||2,t:0,turn:0,gone:!1,busy:!1,onGround:!1};return n.list.push(i),i}function ix(n,t){return n<.2&&!t}function sx(n,t,e){return n.tame?!1:n.kind==="quiz"?t>.45||e>48:e>72}function rx(n,t,e,i){let s=n.def,r=t.x-n.p.x,o=t.z-n.p.z,a=Math.hypot(r,o);if(n.t+=e,n.held>0){n.held-=e,n.v.x=0,n.v.z=0,n.yaw=Math.atan2(-r,-o);return}if(n.busy){n.v.x=0,n.v.z=0,n.kind==="villager"&&(n.yaw=Math.atan2(-r,-o));return}if(n.home){let h=n.home.x-n.p.x,c=n.home.z-n.p.z,p=Math.hypot(h,c);if(p>10){n.yaw=Math.atan2(-h,-c),n.v.x=h/p*s.speed,n.v.z=c/p*s.speed,n.t=0,n.turn=1;return}}if(n.kind==="quiz"&&a<16){n.yaw=Math.atan2(-r,-o);let h=a>1.6?s.speed:0;n.v.x=r/(a||1)*h,n.v.z=o/(a||1)*h;return}n.t>=n.turn&&(n.t=0,n.turn=2+i()*4,i()<.35?(n.v.x=0,n.v.z=0):(n.yaw=i()*Math.PI*2,n.v.x=-Math.sin(n.yaw)*s.speed,n.v.z=-Math.cos(n.yaw)*s.speed))}function ox(n,t,e){if(n.kind!=="animal"||n.gone)return null;if(n.hp-=t?n.hp:1,n.hp>0)return{drops:null};n.gone=!0;let i=n.def.drops||{},s=(i.min||1)+Math.floor(e()*((i.max||1)-(i.min||1)+1));return{drops:i.id?{id:i.id,n:s}:null,meat:n.def.meat?{id:n.def.meat,n:1}:null}}var ax=(n,t)=>n?(t?2:1)+1:0;function Lr(n,t,e,i,s){let r=[e.x-i/2,e.y,e.z-i/2],o=[e.x+i/2,e.y+s,e.z+i/2],a=[n.x,n.y,n.z],h=[t.x,t.y,t.z],c=0,p=1/0;for(let f=0;f<3;f++){if(Math.abs(h[f])<1e-9){if(a[f]<r[f]||a[f]>o[f])return null;continue}let d=(r[f]-a[f])/h[f],g=(o[f]-a[f])/h[f];if(d>g&&([d,g]=[g,d]),c=Math.max(c,d),p=Math.min(p,g),c>p)return null}return c}function lx(n){return Object.keys(n||{}).filter(t=>n[t]&&!n[t].d).sort((t,e)=>(n[e].u||0)-(n[t].u||0))}var cx=n=>`../hero-island/?map=${encodeURIComponent(n)}&from=world`;function ux(n,t){let e=new Set(t||[]);return(Array.isArray(n)?n:[]).filter(i=>i&&i.id&&!e.has(i.id))}function hx(n,t,e,i,s=()=>64){let r=(t||[]).find(c=>c.map===n.map);if(!r)return{ok:!1,coins:0,items:{},leftovers:{}};let o=r.reward.coins|0,a=Object.assign({},r.reward.items),h={};fi(i,o);for(let c in a){let p=Mn(e,c,a[c],s);p&&(h[c]=p)}return{ok:!0,coins:o,items:a,leftovers:h,name_zh:r.name_zh}}function fx(n,t,e){let i=new Set;for(let r of Array.isArray(n)?n:[])r&&r.map&&i.add(r.map);let s=t&&t.defeated;if(s)for(let r of e||[])r.boss&&s[r.boss]&&i.add(r.map);return i}function Tp(n,t,e){let i=(t||[]).findIndex(r=>r.map===n);if(i<0)return{ok:!1,need:null};if(i===0)return{ok:!0};let s=t[i-1];return e.has(s.map)?{ok:!0}:{ok:!1,need:s}}function dx(n,t){let e=(n||[]).findIndex(i=>!t.has(i.map));return e<=0?null:Tp(n[e].map,n,t).ok?n[e]:null}var Pp={};pi(Pp,{BOOST:()=>xx,CHARGE_T:()=>yx,COOLDOWN:()=>Rp,FULL:()=>Hu,GRAV:()=>mx,LIFE:()=>gx,SPEED:()=>px,chargeOf:()=>Gu,shoot:()=>Cp,step:()=>Ip});var px=26,mx=9,gx=2.5,Rp=.45,yx=1,xx=14,Hu=.95,Gu=n=>Math.max(0,Math.min(1,(n-.12)/(yx-.12)));function Cp(n,t,e=0){let i=Math.hypot(t.x,t.y,t.z)||1,s=Math.max(0,Math.min(1,e||0)),r=px+xx*s;return{p:{x:n.x,y:n.y,z:n.z},v:{x:t.x/i*r,y:t.y/i*r+1,z:t.z/i*r},age:0,power:s>=Hu?2:1}}function Ip(n,t,e,i){n.age+=t,n.v.y-=mx*t;let s=n.v.x*t,r=n.v.y*t,o=n.v.z*t,a=Math.hypot(s,r,o)||1e-6,h={x:s/a,y:r/a,z:o/a},c=null,p=a;for(let f of i){let d=Lr(n.p,h,f.p,f.w,f.h);d!=null&&d<=p&&(p=d,c=f)}if(c)return{hit:"mob",target:c.ref};for(let f=1;f<=4;f++){let d=n.p.x+s*f/4,g=n.p.y+r*f/4,v=n.p.z+o*f/4;if(e(Math.floor(d),Math.floor(g),Math.floor(v)))return n.p={x:n.p.x+s*(f-1)/4,y:n.p.y+r*(f-1)/4,z:n.p.z+o*(f-1)/4},{hit:"block"}}return n.p.x+=s,n.p.y+=r,n.p.z+=o,n.age>gx?{hit:"gone"}:null}var Op={};pi(Op,{FOLLOW:()=>_x,GUARD:()=>vx,MAX:()=>Dr,TELEPORT:()=>Lp,feed:()=>Dp,foodsOf:()=>Wu,guardTarget:()=>Up,isPet:()=>Nr,petName:()=>Lo,serialize:()=>kp,steer:()=>Np,valid:()=>Fp});var Lo=n=>Array.from(String(n??"").replace(/[\u0000-\u001f<>]/g,"").trim()).slice(0,12).join("");var Dr=4,_x=2.5,Lp=20,vx=10,Nr=n=>!!(n&&n.def&&n.def.pet),Wu=n=>[].concat(n.food||[]);function Dp(n,t,e){if(!Nr(n)||n.tame||!Wu(n.def).includes(t))return{ok:!1};let i=n.def.tameNeed||2;return n.fed=(n.fed||0)+1,n.fed<i?{ok:!0,tamed:!1,fed:n.fed,need:i}:e>=Dr?(n.fed=i-1,{ok:!0,tamed:!1,full:!0,fed:n.fed,need:i}):(n.tame=!0,n.sit=!1,{ok:!0,tamed:!0,fed:n.fed,need:i})}function Np(n,t,e,i){if(n.t+=e,n.sit){n.v.x=0,n.v.z=0;return}let s=i||t,r=s.x-n.p.x,o=s.z-n.p.z,a=Math.hypot(r,o);if(a>(i?1.1:_x)){let c=n.def.speed*(a>6?3:1.6);n.yaw=Math.atan2(-r,-o),n.v.x=r/a*c,n.v.z=o/a*c}else n.v.x=0,n.v.z=0,n.yaw=Math.atan2(-(t.x-n.p.x),-(t.z-n.p.z))}function Up(n,t){let e=null,i=vx;for(let s of t){if(s.kind!=="quiz"||s.gone)continue;let r=Math.hypot(s.p.x-n.p.x,s.p.z-n.p.z);r<i&&(i=r,e=s)}return e}var kp=n=>n.filter(t=>Nr(t)&&t.tame&&!t.gone).slice(0,Dr).map(t=>Object.assign({type:t.type,x:t.p.x,y:t.p.y,z:t.p.z,sit:!!t.sit},t.name?{name:t.name}:null)),Fp=n=>(Array.isArray(n)?n:[]).filter(t=>t&&typeof t.type=="string"&&[t.x,t.y,t.z].every(Number.isFinite)).slice(0,Dr).map(t=>{let e=Lo(t.name),i={type:t.type,x:t.x,y:t.y,z:t.z,sit:!!t.sit};return e&&(i.name=e),i});var ts=["easy","mid","hard"],Xu={easy:"\u7B2C 1 \u7D1A\u30FB\u7C21\u55AE",mid:"\u7B2C 2 \u7D1A\u30FB\u4E2D\u7B49",hard:"\u7B2C 3 \u7D1A\u30FB\u6311\u6230"},qu=3,Do=n=>ts.includes(n&&n.lv)?n.lv:"mid";function el(n,t){let e=new Set([ts[0]]);for(let i=1;i<ts.length;i++){let s=n.filter(o=>Do(o)===ts[i-1]&&t(o)).length,r=n.some(o=>Do(o)===ts[i]&&t(o));(e.has(ts[i-1])&&s>=qu||r)&&e.add(ts[i])}return e}function bx(n,t,e){let i=ts.indexOf(e);return i<=0||el(n,t).has(e)?0:Math.max(1,qu-n.filter(s=>Do(s)===ts[i-1]&&t(s)).length)}function zp(n,t,e,i){return e["book:"+t.id]===i?0:(n.books||[]).filter(r=>e["book:"+r.id]===i).length<(n.dailyCap??1/0)?n.coins|0:0}var Gp={};pi(Gp,{COLORS:()=>tA,check:()=>Vp,checkRule:()=>Mx,describe:()=>Bp,doneToday:()=>ju,inArea:()=>$u,levelOpen:()=>Yu,matches:()=>il,offersFor:()=>Hp});var tA=["red","orange","yellow","green","cyan","blue","purple","pink","white"],eA={rose:"red",marigold:"orange",dandelion:"yellow",hydrangea:"cyan",cornflower:"blue",lavender:"purple",peony:"pink"},nl=(n,...t)=>t.some(e=>n===e||n.startsWith(e+"_"));function Bp(n){let t=new Set,e=null,i=n.match(/_(red|orange|yellow|green|cyan|blue|purple|pink)$/);i&&(e=i[1]),n.startsWith("flower_")&&(t.add("flower"),e=eA[n.slice(7)]||null),(n==="wool"||n==="snow_block"||n==="checker_white")&&(e="white"),nl(n,"bricks","slab_bricks","stairs_bricks")&&(e="red"),nl(n,"glass")&&t.add("window"),(n==="door"||n==="door_open")&&t.add("door"),nl(n,"wool")&&t.add("wool"),nl(n,"carpet")&&t.add("carpet"),/^(planks|spruce_planks|log|spruce_log|(slab|stairs)_(spruce_)?planks.*|crate|barrel)$/.test(n)&&t.add("wood"),/^(stone|cobblestone|mossy_cobblestone|smooth_stone|polished_stone|chiseled_stone|.*stone_bricks|(slab|stairs)_(cobblestone|stone_bricks).*)$/.test(n)&&t.add("stone"),(["torch","lamp","lantern","paper_lantern","sea_lantern"].includes(n)||nl(n,"paper_lantern"))&&t.add("light");for(let s of["bed","chest","bookshelf","crafting_table","furnace","ladder","scaffold","hay_bale"])n===s&&t.add(s);return{kinds:t,color:e}}function il(n,t){if(!t)return!0;let e=Bp(n),i=[].concat(t.kind||[]);return!(i.length&&!i.some(s=>e.kinds.has(s))||t.color&&!(t.color==="*"?e.color&&e.color!=="white":e.color===t.color)||t.ids&&!t.ids.includes(n)||t.not&&t.not.some(s=>e.kinds.has(s)))}function Mx(n,t){let e=n.filter(h=>il(h.id,t.a||t.m)),i=t.b?n.filter(h=>il(h.id,t.b)):null,s=new Map(n.map(h=>[h.x+","+h.y+","+h.z,h])),r=(h,c,p)=>s.get(h+","+c+","+p),o=0,a=t.min??1;if(t.t==="count")o=e.length;else if(t.t==="line"){let h=new Set(e.map(c=>c.x+","+c.y+","+c.z));for(let c of e)for(let[p,f]of[[1,0],[0,1]]){if(h.has(c.x-p+","+c.y+","+(c.z-f)))continue;let d=0;for(;h.has(c.x+p*d+","+c.y+","+(c.z+f*d));)d++;o=Math.max(o,d)}}else if(t.t==="tall"){let h=new Set(e.map(p=>p.x+","+p.y+","+p.z)),c=new Set;for(let p of e){let f=0;for(;h.has(p.x+","+(p.y+f)+","+p.z);)f++;f>=t.h&&c.add(p.x+","+p.z)}o=c.size}else if(t.t==="near"){let h=t.d??1;o=e.filter(c=>i.some(p=>p!==c&&Math.abs(c.x-p.x)<=h&&Math.abs(c.z-p.z)<=h&&Math.abs(c.y-p.y)<=1)).length}else if(t.t==="on")o=e.filter(h=>{let c=r(h.x,h.y-1,h.z);return c&&il(c.id,t.b)}).length;else if(t.t==="top")o=e.filter(h=>{let c=0;for(let p=r(h.x,h.y-1,h.z);p&&il(p.id,t.b);p=r(h.x,h.y-1-c,h.z))c++;return c>=t.h}).length;else if(t.t==="height")o=n.length?Math.max(...n.map(h=>h.y))-Math.min(...n.map(h=>h.y))+1:0;else if(t.t==="colors"){let h={};for(let c of e){let p=Bp(c.id).color;p&&(h[p]=(h[p]||0)+1)}o=Object.values(h).filter(c=>c>=(t.each||1)).length}return{ok:o>=a,have:o,need:a}}var Vp=(n,t)=>{let e=t.rules.map(i=>Object.assign({en:i.en},Mx(n,i)));return{ok:e.every(i=>i.ok),res:e}},$u=(n,t,e,i,s)=>Math.abs(e-n.x)<=t.r&&Math.abs(s-n.z)<=t.r&&i>=n.y-t.down&&i<=n.y+t.up,Yu=(n,t,e)=>t<=1||e>=(n.unlock||{})["lv"+t];function Hp(n,t,e,i,s,r,o=()=>!1){let a=Lu(n.builds.filter(_=>Yu(n,_.lv,s)),o),h=a.filter(_=>!o(_)).length,c=a.slice(0,Math.max(h,Math.min(2,a.length)));if(!c.length)return[];let[p,f]=String(t).split(",").map(Number),d=Number(String(i).replace(/\D/g,""))%9973,g=_=>r(5151,(p|0)+d,e*13+_,f|0),v=Math.floor(g(1)*c.length),m=(v+1+Math.floor(g(2)*(c.length-1)))%c.length;return c.length>1?[c[v],c[m]]:[c[v]]}var ju=(n,t)=>n.buildDay&&n.buildDay.d===t?n.buildDay.n|0:0;var Qp={};pi(Qp,{AILab:()=>es.default,CALL_DIST:()=>Zp,DEF_NAME:()=>Ku,MAX_DIST:()=>Ju,NAME_MAX:()=>sl,SAFE_R:()=>Wp,SAY_S:()=>jp,STEP_S:()=>Xp,bagSave:()=>eh,bestTool:()=>Ex,comeSpot:()=>Jp,facing:()=>nh,flagOf:()=>Ax,grow:()=>Yp,load:()=>$p,makeWorld:()=>Kp,outOf:()=>th,toolbox:()=>qp,unlocks:()=>Qu});var es=k_(wx(),1);var Wp=4,Ju=24,Xp=.5,sl=6,Ku="\u5C0F\u65B9";function Qu(n){let t=null;try{t=typeof n=="string"?JSON.parse(n):n}catch{t=null}let e=es.default.unlocks(t);return{ok:es.default.robotUnlocked(t),blocks:e.blocks,caps:e.caps}}var qp=n=>["bot_start"].concat(n.blocks);function $p(n,t,e=9){n=n&&typeof n=="object"?n:{};let i=Rr(e);return(Array.isArray(n.bag)?n.bag:[]).forEach(s=>{if(s&&typeof s.id=="string"&&t.get(s.id)&&s.count>0){let r=i.slots.indexOf(null);r>=0&&(i.slots[r]={id:s.id,count:Math.min(s.count|0,t.maxStack(s.id))},Number.isFinite(s.dur)&&(i.slots[r].dur=s.dur))}}),{given:!!n.given,out:th(n.out),bag:i,name:typeof n.name=="string"?n.name.slice(0,sl):"",flag:Ax(n.flag)}}var Ax=n=>Array.isArray(n)&&n.length===3&&n.every(Number.isInteger)?n.slice():null,th=n=>n&&[n.x,n.y,n.z].every(Number.isInteger)?{x:n.x,y:n.y,z:n.z,d:n.d&3}:null,eh=n=>n.slots.filter(Boolean).map(t=>Number.isFinite(t.dur)?{id:t.id,count:t.count,dur:t.dur}:{id:t.id,count:t.count});function Yp(n,t){for(;n.slots.length<t;)n.slots.push(null);return n}function nh(n){let t=-Math.sin(n),e=-Math.cos(n);return Math.abs(t)>Math.abs(e)?t>0?1:3:e>0?2:0}var jp=2.5,Zp=8;function Jp(n,t,e){let i=Math.floor(t.x),s=Math.floor(t.y+.01),r=Math.floor(t.z),[o,a]=[[0,-1],[1,0],[0,1],[-1,0]][e&3],h=[[i+o,r+a],[i+2*o,r+2*a]];for(let c=1;c<=2;c++)for(let p=-c;p<=c;p++)for(let f=-c;f<=c;f++)Math.max(Math.abs(p),Math.abs(f))===c&&h.push([i+p,r+f]);for(let[c,p]of h)for(let f of[s,s+1,s-1,s-2]){let d=n.get(c,f,p);if(n.inBounds(c,f,p)===!0&&!n.solid(d)&&!n.liquid(d)&&n.solid(n.get(c,f-1,p)))return{x:c,y:f,z:p}}return null}function Ex(n,t,e){let i=-1,s=-1;return n.slots.forEach((r,o)=>{let a=r&&t.toolOf(r.id);a&&e&&a.type===e.tool&&a.tier>s&&(s=a.tier,i=o)}),i}function Kp(n){let t=n.reg,e=g=>t.maxStack(g),i=n.WH||128,s=()=>n.caps||{},r=(g,v)=>{let m=n.spawn;return!!m&&Math.abs(g-Math.floor(m.x))<=Wp&&Math.abs(v-Math.floor(m.z))<=Wp},o=()=>n.player&&n.player(),a=(n.pw||.6)/2,h=(g,v,m)=>g+1>m.x-a&&g<m.x+a&&v+1>m.z-a&&v<m.z+a,c=(g,v,m)=>{let _=o();return!!_&&h(g,m,_)&&v+1>_.y&&v<_.y+(n.ph||1.8)},p=(g,v,m)=>{let _=o();return!!_&&h(g,m,_)&&v===Math.floor(_.y-.01)},f=null;return{get(g,v,m){let _=t.get(n.get(g,v,m));return _&&_.n?_.id:null},set(g,v,m,_){n.set(g,v,m,_?t.num(_):0),f&&f.x===g&&f.y===v&&f.z===m&&(f.slot>=0&&fr(n.bag,f.slot,t),f=null)},solid(g){let v=g&&t.get(g);return!!(v&&v.solid)},liquid(g){let v=g&&t.get(g);return!!(v&&v.liquid)},inBounds(g,v,m){if(v<1||v>=i-1)return!1;let _=o();return!n.ready(g,m)||_&&Math.hypot(g+.5-_.x,m+.5-_.z)>Ju?"far":!0},canDig(g,v,m,_){let x=t.get(_);if(f=null,r(g,m)||v<=1||c(g,v,m)||p(g,v,m)||x&&(x.interact||x.portal))return"safe";if(!x||x.hardness<0||x.id==="bedrock")return"hard";if(n.creative)return!0;let T=s().mine===!1?-1:Ex(n.bag,t,x),O=T>=0?t.toolOf(n.bag.slots[T].id):null;return Po(x,O).harvest?(f={x:g,y:v,z:m,slot:O?T:-1},!0):"tool"},canPlace(g,v,m){return r(g,m)||c(g,v,m)?"safe":!0},has(g){let v=t.get(g);return!v||!v.placeable?0:n.creative?64:ui(n.bag,g)},take(g){return n.creative?!0:Ds(n.bag,g,1)},give(g){return Mn(n.bag,g,1,e)===0},room(g){return Cr(n.bag,g,1,e)},dropOf(g){return n.creative?null:t.dropOf(t.num(g))},moved(g){s().pick!==!1&&n.pickup&&n.pickup(g)},name(g){return t.name(g)},get flag(){return n.flag||null}}}var Tx={},Ur=n=>Tx[n]||(Tx[n]=(()=>{let t=new Fn({color:n});return t.userData.base=new Pe(n),t})()),tm=n=>[0,-Math.PI/2,Math.PI,Math.PI/2][n&3];function Rx(n={}){let t=new gn,e=new gn;t.add(e);let i=(a,h,c,p,f,d,g,v=e)=>{let m=new qe(new nn(a,h,c),Ur(p));return m.position.set(f,d,g),v.add(m),m};for(let a of[-1,1]){i(.2,.16,.62,"#3A4440",a*.24,.08,0);for(let h=-1;h<=1;h++)i(.21,.04,.08,"#5E6660",a*.24,.17,h*.2)}i(.62,.32,.56,"#F2E6C8",0,.34,0),i(.2,.08,.04,"#E0352B",0,.38,-.29);let s=new gn;s.position.set(0,.5,0),e.add(s),i(.56,.3,.5,"#F2E6C8",0,.15,0,s),i(.44,.2,.03,"#3FB8B0",0,.15,-.26,s);for(let a of[-1,1])i(.07,.07,.02,"#163332",a*.1,.17,-.28,s);i(.03,.14,.03,"#26302A",0,.37,0,s);let r=new qe(new _a(.055,10,8),Ur("#E0352B"));r.position.set(0,.47,0),s.add(r);for(let a of[-1,1])i(.05,.12,.16,"#D9CBA8",a*.3,.15,0,s);let o=[-1,1].map(a=>{let h=new gn;h.position.set(a*.36,.46,0),e.add(h);let c=new qe(new nn(.1,.26,.1),Ur("#D9CBA8"));return c.position.y=-.11,h.add(c),h});return t.userData={body:e,head:s,arms:o,ball:r},n.name&&em(t,n.name),n.hat&&ih(t,!0),t}function Cx(){let n=new gn,t=new qe(new ya(.04,.04,1.3,6),Ur("#5E4630"));t.position.y=.65,n.add(t);let e=new qe(new nn(.5,.32,.03),Ur("#E0352B"));e.position.set(.27,1.1,0),n.add(e);let i=new qe(new nn(.5,.06,.5),Ur("#F2C46B"));return i.position.y=.03,n.add(i),n}function em(n,t){if(n.userData.tag&&(n.remove(n.userData.tag),n.userData.tag.material.map.dispose(),n.userData.tag=null),!t)return;let e=document.createElement("canvas");e.width=256,e.height=64;let i=e.getContext("2d");i.font='bold 34px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';let s=Math.min(240,i.measureText(t).width+28);i.fillStyle="rgba(255,253,247,.95)",i.fillRect((256-s)/2,8,s,48),i.strokeStyle="#26302A",i.lineWidth=3,i.strokeRect((256-s)/2,8,s,48),i.fillStyle="#26302A",i.textAlign="center",i.textBaseline="middle",i.fillText(t,128,33);let r=new Qn(e);r.colorSpace=vn;let o=new Wi(new Pi({map:r,depthWrite:!1,transparent:!0}));o.scale.set(.9,.225,1),o.position.y=1.18,o.renderOrder=3,n.add(o),n.userData.tag=o}function ih(n,t){let e=n.userData;if(!e.head||!!e.hat==!!t)return;if(e.hat){e.head.remove(e.hat),e.hat=null;return}let i=new gn,s=(r,o,a,h,c,p,f)=>{let d=new qe(new nn(r,o,a),Ur(h));return d.position.set(c,p,f),i.add(d),d};s(.42,.1,.38,"#26302A",0,.35,0),s(.66,.035,.66,"#26302A",0,.418,0).rotation.y=Math.PI/4,s(.02,.02,.3,"#F2C46B",.11,.44,.11).rotation.y=Math.PI/4,s(.05,.16,.05,"#F2C46B",.23,.36,.23),e.head.add(i),e.hat=i}function nm(n,t){let e=n.userData;if(e.say&&(n.remove(e.say),e.say.material.map.dispose(),e.say.material.dispose(),e.say=null),t==null||t==="")return;let i=String(t);i.length>24&&(i=i.slice(0,23)+"\u2026");let s=document.createElement("canvas");s.width=512,s.height=128;let r=s.getContext("2d");r.font='bold 40px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';let o=Math.min(496,Math.max(120,r.measureText(i).width+48)),a=(512-o)/2;r.fillStyle="rgba(255,255,255,.94)",r.strokeStyle="#26302A",r.lineWidth=4,r.beginPath(),r.roundRect?r.roundRect(a,6,o,84,24):r.rect(a,6,o,84),r.fill(),r.stroke(),r.beginPath(),r.moveTo(240,88),r.lineTo(256,118),r.lineTo(272,88),r.closePath(),r.fill(),r.stroke(),r.fillRect(242,84,28,6),r.fillStyle="#26302A",r.textAlign="center",r.textBaseline="middle",r.fillText(i,256,49);let h=new Qn(s);h.colorSpace=vn;let c=new Wi(new Pi({map:h,depthTest:!1,depthWrite:!1,transparent:!0}));c.scale.set(1.8,.45,1),c.position.y=e.tag?1.55:1.2,c.renderOrder=6,c.userData.text=String(t),n.add(c),e.say=c}function im(n,t,e,i=0){let s=n.userData;if(!s.body)return;s.body.position.y=t==="walk"?Math.abs(Math.sin(e*Math.PI))*.06:0,s.head.rotation.y=t==="shake"?Math.sin(e*Math.PI*4)*.45:0,s.head.rotation.x=t==="dig"?Math.sin(e*Math.PI)*.25:0;let r=t==="dig"||t==="place"?-Math.sin(e*Math.PI)*1.4:t==="walk"?Math.sin(e*Math.PI*2)*.4:0;s.arms[0].rotation.x=r,s.arms[1].rotation.x=t==="walk"?-r:r,s.ball.position.y=.47+(t==="idle"?Math.sin(i*3)*.015:0)}var _s={};function No(n){return _s[n]||(_s[n]=new Fn({color:n,transparent:!0}),_s[n].userData.base=new Pe(n)),_s[n]}var rl=null;function nA(){if(rl)return rl;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d");return t.fillStyle="#26302A",t.fillRect(0,0,64,64),t.fillStyle="#EFEBDD",t.beginPath(),t.ellipse(20,28,8,10,0,0,7),t.ellipse(44,28,8,10,0,0,7),t.fill(),t.fillStyle="#151714",t.beginPath(),t.arc(22,31,4,0,7),t.arc(46,31,4,0,7),t.fill(),t.fillStyle="#E0352B",t.font="bold 18px sans-serif",t.textAlign="center",t.fillText("?",32,58),rl=new Qn(n),rl.colorSpace=vn,rl}function Ix(n,t){let e=new gn,i=n.colors,[s,r]=n.size,o=(h,c,p,f,d,g,v,m)=>{let _=new qe(new nn(h,c,p),m||No(f));return _.position.set(d,g,v),e.add(_),_},a=[];if(n.kind==="villager"){for(let c of[-.13,.13]){let p=o(.2,.6,.22,i.leg,c,.6,0);p.geometry.translate(0,-.6/2,0),a.push(p)}o(.56,.78,.34,t||i.body,0,.6+.39,0);for(let c of[-.36,.36])o(.16,.62,.18,t||i.body,c,1.3399999999999999,0).geometry.translate(0,-.27,0);o(.42,.42,.4,i.head,0,.6+.78+.22,0),o(.5,.1,.48,i.hat,0,.6+.78+.46,0),o(.32,.14,.3,i.hat,0,.6+.78+.56,0),o(.08,.12,.06,"#C9A27A",0,.6+.78+.18,-.22)}else if(n.kind==="quiz"){let h=o(s,r*.72,s*.8,i.body,0,r*.36+.12,0);_s.__face||(_s.__face=new Fn({map:nA(),transparent:!0}),_s.__face.userData.base=new Pe("#ffffff"));let c=[No(i.head),No(i.head),No(i.head),No(i.head),No(i.head),_s.__face],p=new qe(new nn(s*.9,s*.8,s*.8),c);p.position.set(0,r*.72+s*.4,0),e.add(p),a.push(o(.18,.24,.18,i.head,-.2,.12,0),o(.18,.24,.18,i.head,.2,.12,0))}else if(n.shape==="upright"){let c=r-.1-s*.5,p=s*.62;o(s,c,s*.8,i.body,0,.1+c/2,0),o(s*.62,c*.8,.02,i.patch,0,.1+c*.45,-s*.41);let f=o(p,p,p,i.head,0,.1+c+p/2,-.04);o(p*.7,p*.5,.02,i.patch,0,f.position.y-p*.05,f.position.z-p/2-.01);for(let d of[-p*.2,p*.2])o(.05,.06,.02,"#151714",d,f.position.y+p*.08,f.position.z-p/2-.02);o(.1,.06,.12,i.beak,0,f.position.y-p*.12,f.position.z-p/2-.06);for(let d of[-1,1]){let g=o(.06,c*.6,s*.4,i.body,d*(s/2+.03),.1+c*.55,0);g.rotation.z=d*.25}for(let d of[-s*.2,s*.2]){let g=o(.14,.1,.2,i.leg,d,.1,-.04);g.geometry.translate(0,-.1/2,0),a.push(g)}}else{let h=r<1&&n.id!=="chicken",c=n.id==="chicken"?.25:h?r*.35:.45,p=r-c-(n.id==="chicken"?.15:.25);o(s,p,n.id==="chicken"?s:s*1.35,i.body,0,c+p/2,0),i.patch&&o(s*.5,p*.55,.02+s*1.36,i.patch,s*.12,c+p*.55,0);let f=n.id==="chicken"?.3:h?.32:.45,d=o(f,f,f,i.head,0,c+p+f*.25,-(n.id==="chicken"?s*.35:s*.75));if(i.ear)for(let _ of[-f*.3,f*.3])o(f*.26,f*.3,f*.16,i.ear,_,d.position.y+f*.6,d.position.z);if(i.eye)for(let _ of[-f*.24,f*.24])o(f*.24,f*.26,.02,i.eye,_,d.position.y+f*.05,d.position.z-f/2-.01);if(n.pet){let _=o(.08,.08,.32,i.body,0,c+p*.85,s*.68+.12);_.rotation.x=n.id==="cat"?.7:.35}i.comb&&(o(.08,.12,.14,i.comb,0,d.position.y+f/2+.05,d.position.z),o(.12,.06,.12,"#D9A63A",0,d.position.y-.02,d.position.z-f/2-.05));let g=n.id==="chicken"?.06:.18,v=n.id==="chicken"?0:s*.45,m=s*.3;for(let[_,x]of n.id==="chicken"?[[-.1,0],[.1,0]]:[[-m,-v],[m,-v],[-m,v],[m,v]]){let T=o(g,c,g,i.leg,_,c/2,x);T.geometry.translate(0,-c/2,0),T.position.y=c,a.push(T)}}return e.userData.legs=a,e}function Px(n){for(let t in _s){let e=_s[t];e.color.copy(e.userData.base).multiplyScalar(n)}}function sh(n,t,e){n.position.set(t.p.x,t.p.y,t.p.z),n.rotation.y=t.yaw;let i=Math.hypot(t.v.x,t.v.z)>.05,s=i?Math.sin(e*8+t.id)*.5:0;if(n.userData.legs.forEach((r,o)=>{r.rotation.x=o%2?s:-s}),t.kind==="quiz"&&(n.position.y+=Math.sin(e*3+t.id)*.05),t.gone){let r=Math.max(.01,1-t.goneT*3);n.scale.setScalar(r),n.rotation.y+=t.goneT*12}}var rh="333521a84e",iA="81fdde6027",lh=new URLSearchParams(location.search),sA=720,oh=5,Ux={boat:-.85,minecart:-.6,horse:.75},kx=[[0,0,0,1,.1,1]],Fx=[[0,0,0,1,.5,1]],rA=[[0,0,0,1,1,1]],oA=[[.3,0,.3,.7,.7,.7]],aA=20261008,ah=lh.get("test")==="1"||window.__HW_TEST__===!0,lA=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,u={touch:lA,started:!1,paused:!0,overlay:null,p:{x:.5,y:40,z:.5},v:{x:0,y:0,z:0},yaw:0,pitch:-.2,fly:!1,onGround:!1,eyeOff:0,view:"fp",sel:0,time:.08,keys:{},joy:{x:0,y:0,active:!1},jumpHeld:!1,downHeld:!1,mining:{active:!1,src:"center",sx:0,sy:0,k:"",t:0},placeRepeat:0,dirty:new Set,dirtyMeta:!1,frames:[],drops:[],portalLock:!0};function Wn(n,t){try{let e=localStorage.getItem(n);return e??t}catch{return t}}function Ui(n,t){try{localStorage.setItem(n,t)}catch{}}async function cA(){let n=ku(Wn("hw_mode","survival")),t=$y(n),e=!t.creative&&Wn("hw_dim","overworld")==="shadow"?"shadow":"overworld",i=l=>e==="shadow"&&/^hw_(furnaces|chests|crops|map|vehicles)$/.test(l)?l+"_s":l,s=e==="shadow"?"hw_chunk_s:":"hw_chunk:";Iy(Xy(n));let[r,o,a,h,c,p,f,d,g,v]=await Promise.all(["data/blocks.json","data/recipes.json","data/mobs.json","data/portals.json","data/structures.json","data/trades.json","data/life.json","data/quests.json","data/books.json","data/builds.json"].map(l=>fetch(l,{cache:"no-cache"}).then(y=>y.json()))),m=Rg(r),_=o.recipes||[],x=l=>m.maxStack(l),T={};try{let[l,y,b,w,P,H,Z,mt,ct,bt,Kt,we,Te]=await Promise.all(["hw_meta","hw_player","hw_inventory","hw_coins","hw_furnaces","hw_portal_claimed","hw_quests","hw_chests","hw_crops","hw_ach","hw_map","hw_vehicles","hw_story"].map(Fe=>$a(i(Fe))));T={meta:l,player:y,inv:b,coins:w,furnaces:P,claimed:H,quests:Z,chests:mt,crops:ct,achv:bt,mapd:Kt,vehs:we,storyd:Te,chunks:await zd(s)},T.bot=await $a("hw_bot"),e==="shadow"&&(T.botS=await $a("hw_bot_s"))}catch(l){console.warn("save unavailable",l)}let O=T.meta&&T.meta.seed||aA+qd[n].seedOffset,R=e==="shadow"?O+7777:O,L=e==="shadow"?bd(R,m):Bg(O,m,c),N=by(Object.fromEntries(Object.entries(T.chunks||{}).map(([l,y])=>[l.slice(s.length),y]))),D=T.inv?Eu(T.inv):Rr();t.creative&&!T.inv&&Yy.forEach((l,y)=>{m.get(l)&&(D.slots[y]={id:l,count:64})});let E=ly(T.coins),C=Zg(T.achv),U=f.achievements||[],G=Rd(T.storyd);!T.storyd&&T.player&&Ru(G,d);let et=l=>l==="look"?u.lookAcc||0:l==="walk"?u.walkAcc||0:C.stats[l]||0,it=fy(),Y=hy(E,{mode:Wn("hw_coin_source","local"),member:uy(window)}),lt=new wu(m,T.mapd),_t=vp(T.player&&T.player.hp!=null?T.player.hp:20);u.bed=T.player&&T.player.bed||null,u.horse=T.player&&T.player.horse||null,u.petsPending=Fp(T.player&&T.player.pets);let j=h.portals||[],ht=Array.isArray(T.claimed)?T.claimed.slice():[],tt=T.furnaces||{},ot=T.quests||{},gt=Object.fromEntries(Object.entries(T.chests||{}).map(([l,y])=>[l,Eu(y,27)])),Dt=T.crops||{};u.armor=T.player&&Array.isArray(T.player.armor)?T.player.armor.slice(0,4):[null,null,null,null],u.armorDur=T.player&&Array.isArray(T.player.armorDur)?T.player.armorDur.slice(0,4):[null,null,null,null];let zt=o.smelt||[],ge=o.fuelPerCoal||4;T.meta&&typeof T.meta.time=="number"&&(u.time=T.meta.time);let Wt=Us("#c"),he=new yu({canvas:Wt,antialias:!1,powerPreference:"high-performance"}),rt={low:{pr:.75,np:120,grain:!1},med:{pr:1,np:300,grain:!0},high:{pr:u.touch?1.5:1.25,np:500,grain:!0}};function nt(){let l=rt[Wn("hw_gfx","high")]||rt.high;he.setPixelRatio(Math.min(window.devicePixelRatio||1,l.pr)),u.np=l.np;let y=document.getElementById("grain");y&&(y.hidden=!l.grain),document.documentElement.style.setProperty("--bs",{s:.85,m:1,l:1.2}[Wn("hw_btn","m")]||1),document.body.classList.toggle("lefty",Wn("hw_lefty","off")==="on"),u.invert=Wn("hw_invert","off")==="on"}nt();let pt=new ca,wt=new Pe("#EFEBDD");pt.background=wt;let ft=new Kn(72,1,.08,200);ft.rotation.order="YXZ";let te=Sy(m),me=wy(m,te),ue=Cy(te.canvas),Qt=new Worker("assets/hw-worker.js?v="+rh),vt=new Iu({scene:pt,mats:ue,reg:m,worker:Qt,diffs:N,onDirty:l=>{u.dirty.add(l),(u.mapDirty||(u.mapDirty=new Set)).add(l)}}),Ht=Math.max(2,Math.min(6,parseInt(lh.get("rd")||Wn("hw_rd",u.touch?"3":"4"),10)||4));vt.setRenderDistance(Ht),ft.far=Ht*16+40,ft.updateProjectionMatrix();let re=await new Promise(l=>{let y=b=>{b.data.type==="ready"&&(Qt.removeEventListener("message",y),l(b.data.spawn))};Qt.addEventListener("message",y),Qt.postMessage({type:"init",seed:R,dim:e,blocks:r,structures:c,diffs:Object.fromEntries([...N].map(([b,w])=>[b,kd(w)]))})}),Ae=T.player&&T.player.dims&&T.player.dims[e];u.dimPos=T.player&&T.player.dims||{},T.player&&(e==="overworld"||Ae)?Object.assign(u,{p:Ae?{x:Ae.x,y:Ae.y,z:Ae.z}:{x:T.player.x,y:T.player.y,z:T.player.z},yaw:(Ae?Ae.yaw:T.player.yaw)||0,pitch:T.player.pitch||0,fly:!!T.player.fly&&!Ae,sel:T.player.sel|0}):(T.player&&(u.sel=T.player.sel|0),u.p={x:re.x,y:re.y,z:re.z},u.yaw=Math.atan2(-(re.stele.x+.5-re.x),-(re.stele.z+.5-re.z)),u.pitch=-.15);let ke=new Zs(new mo(new nn(1.004,1.004,1.004)),new js({color:1382164,transparent:!0,opacity:.45}));ke.visible=!1,pt.add(ke);let Se=Ay().map(l=>new Qn(l)),Ee=new qe(new nn(1.01,1.01,1.01),new Fn({map:Se[0],transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));Ee.visible=!1,pt.add(Ee);let K=(l,y)=>{let b=document.createElement("canvas");b.width=b.height=64;let w=b.getContext("2d");w.fillStyle=l,w.beginPath(),w.arc(32,32,28,0,7),w.fill(),y&&(w.globalCompositeOperation="destination-out",w.beginPath(),w.arc(44,26,24,0,7),w.fill());let P=new Qn(b);return P.colorSpace=vn,P},rn=new Wi(new Pi({map:K("#F2C46B"),depthWrite:!1,fog:!1})),We=new Wi(new Pi({map:K("#EDE6D0",!0),depthWrite:!1,fog:!1}));pt.add(rn,We);let V=500,S=new Float32Array(V*6),st=new Float32Array(V*3),ut=new Float32Array(V*3);for(let l=0;l<V;l++)ut[l*3]=Math.random()*24-12,ut[l*3+1]=Math.random()*16,ut[l*3+2]=Math.random()*24-12;let Mt=new Pn;Mt.setAttribute("position",new Tn(S,3));let Vt=new Zs(Mt,new js({color:9414574,transparent:!0,opacity:.55,depthWrite:!1}));Vt.frustumCulled=!1,Vt.visible=!1,pt.add(Vt);let jt=new Pn;jt.setAttribute("position",new Tn(st,3));let Et=new pa(jt,new po({color:16052712,size:.13,transparent:!0,opacity:.9,depthWrite:!1}));Et.frustumCulled=!1,Et.visible=!1,pt.add(Et),u.weather=up();let Ct=0;function ee(l,y,b){if(Vt.visible=b==="rain",Et.visible=b==="snow",!!b){Ct+=l;for(let w=0;w<u.np;w++){let P=ut[w*3],H=ut[w*3+2],Z=b==="rain"?16:1.6,mt=y.y+10-(ut[w*3+1]+Ct*Z)%16;if(b==="rain"){let ct=w*6;S[ct]=S[ct+3]=y.x+P,S[ct+2]=S[ct+5]=y.z+H,S[ct+1]=mt,S[ct+4]=mt-.45}else{let ct=w*3,bt=Math.sin(Ct*.8+w)*.4;st[ct]=y.x+P+bt,st[ct+1]=mt,st[ct+2]=y.z+H+bt*.6}}Mt.setDrawRange(0,u.np*2),jt.setDrawRange(0,u.np),(b==="rain"?Mt:jt).attributes.position.needsUpdate=!0}}let fe=new gn,Yt=(l,y,b,w,P,H,Z)=>{let mt=new qe(new nn(l,y,b),new Fn({color:w}));return mt.position.set(P,H,Z),mt.userData.base=new Pe(w),fe.add(mt),mt},ne=Yt(.24,.75,.26,"#26302A",-.14,.375,0),_e=Yt(.24,.75,.26,"#26302A",.14,.375,0);Yt(.56,.7,.3,"#2F5A34",0,1.1,0);let Me=Yt(.18,.66,.2,"#E7CDA6",-.38,1.12,0),Le=Yt(.18,.66,.2,"#E7CDA6",.38,1.12,0);Yt(.46,.42,.42,"#E7CDA6",0,1.66,0),Yt(.5,.14,.46,"#151714",0,1.9,.02),Yt(.12,.12,.05,"#E0352B",.16,1.92,-.24),[ne,_e,Me,Le].forEach(l=>{l.geometry.translate(0,-l.geometry.parameters.height/2+.05,0),l.position.y+=l.geometry.parameters.height/2-.05}),fe.visible=!1,pt.add(fe);let Q={},Ft=l=>Q[l]||(Q[l]=(()=>{let y=new Image;y.src=me[l];let b=new $n(y);return b.colorSpace=vn,y.onload=()=>{b.needsUpdate=!0},new Pi({map:b,depthWrite:!0,alphaTest:.3})})());function St(l,y,b,w){let P=new Wi(Ft(l));P.scale.set(.42,.42,1),pt.add(P),u.drops.push({id:l,s:P,p:{x:y,y:b,z:w},v:{x:(Math.random()-.5)*2,y:3,z:(Math.random()-.5)*2},age:0})}let Zt=(l,y,b)=>{let w=vt.get(l,y,b);return m.flat.solid[w]===1&&(m.flat.boxes[w]||!0)},oe=l=>m.get(l)&&m.get(l).kind==="block"?m.num(l):-1,Nt=oe("ice"),ve=oe("snow_block"),ae=Object.fromEntries((a.mobs||[]).map(l=>[l.id,l])),Oe=ex(),Ge=new Map,Un=0;function En(l,y){for(let b=61;b>0;b--){let w=vt.get(l,b,y);if(m.flat.solid[w])return vt.get(l,b+1,y)||vt.get(l,b+2,y)?null:{y:b+1,n:w};if(m.flat.liquid[w])return null}return null}function vs(l,y,b,w=7){for(let P=-w;P<=w;P++)for(let H=-w;H<=w;H++)for(let Z=-w;Z<=w;Z++)if(m.flat.lightEmit[vt.get(l+Z,y+P,b+H)])return!0;return!1}function ki(l,y,b,w,P){let H=nx(Oe,l,{x:y+.5,y:b,z:w+.5}),Z=Ix(l,P);return Ge.set(H.id,Z),pt.add(Z),H}let bs=new Set;function ks(){for(let l of L.villages.around(u.p.x-64,u.p.z-64,u.p.x+64,u.p.z+64))if(!(bs.has(l.id)||!vt.ready(l.x,l.z))){bs.add(l.id);for(let y=0;y<l.villagers;y++){let b=Hy(l.id,y,p),w=l.x+(y%2?2:-2),P=l.z+(y-1),H=En(w,P),Z=ki(ae.villager,w,H?H.y:l.y+1,P,b.prof.color);Object.assign(Z,{home:{x:l.x,z:l.z},village:l.id,role:b,vi:y})}}}function Ms(l){if(ae.villager&&ks(),e==="overworld"&&u.horse&&!u.horseMob&&ae.horse&&vt.ready(u.horse.x,u.horse.z)){let ct=ki(ae.horse,Math.floor(u.horse.x),u.horse.y,Math.floor(u.horse.z));ct.tame=!0,u.horse.saddled&&_m(ct),u.horseMob=ct}if(e==="overworld")for(let ct=u.petsPending.length-1;ct>=0;ct--){let bt=u.petsPending[ct];if(!ae[bt.type]||!vt.ready(bt.x,bt.z))continue;u.petsPending.splice(ct,1);let Kt=ki(ae[bt.type],Math.floor(bt.x),bt.y,Math.floor(bt.z));Object.assign(Kt,{tame:!0,sit:!!bt.sit,name:bt.name||""}),vm(Kt),Mm(Kt)}let y=Math.random()*Math.PI*2,b=14+Math.random()*14,w=Math.floor(u.p.x+Math.cos(y)*b),P=Math.floor(u.p.z+Math.sin(y)*b);if(!vt.ready(w,P))return;let H=En(w,P);if(!H)return;let Z=e==="overworld"?L.biomeOf(w,P):"",mt=Z==="snowfield"&&(H.n===ve||H.n===Nt);if(tl(Oe,"animal")<Vu.animal&&(H.n===m.num("grass")||mt)&&l>.3){let ct=Z,bt=Object.values(ae).filter(Fe=>Fe.kind==="animal"&&(mt?Fe.biome==="snowfield":!Fe.biome||Fe.biome===ct));if(!bt.length)return;let Kt=Math.random()*bt.reduce((Fe,Ye)=>Fe+(Ye.w??1),0),we=bt[0];for(let Fe of bt)if(Kt-=Fe.w??1,Kt<=0){we=Fe;break}let Te=1+Math.floor(Math.random()*3);for(let Fe=0;Fe<Te&&tl(Oe,"animal")<Vu.animal;Fe++){let Ye=w+Fe%2,wn=P+(Fe>>1),Ce=En(Ye,wn);Ce&&ki(we,Ye,Ce.y,wn)}}else t.quizMobs&&tl(Oe,"quiz")<Vu.quiz&&ix(l,vs(w,H.y,P))&&ae.quizling&&ki(e==="shadow"&&ae.shadowling?ae.shadowling:ae.quizling,w,H.y,P)}function dr(l,y,b){Un+=l,Un>2.5&&u.started&&(Un=0,Ms(e==="shadow"?0:y));for(let w=Oe.list.length-1;w>=0;w--){let P=Oe.list[w],H=Ge.get(P.id),Z=Math.hypot(P.p.x-u.p.x,P.p.z-u.p.z);if(P.riding){P.p.x=u.p.x,P.p.y=u.p.y,P.p.z=u.p.z,P.yaw=u.yaw,P.v.x=u.v.x,P.v.z=u.v.z,sh(H,P,b/1e3);continue}if(P.gone){P.goneT=(P.goneT||0)+l,sh(H,P,b/1e3),P.goneT>.35&&(pt.remove(H),Ge.delete(P.id),Oe.list.splice(w,1));continue}if(sx(P,y,Z)){P.gone=!0,P.goneT=0,P.village&&bs.delete(P.village);continue}let mt=P.tame&&Nr(P);if(mt&&!P.sit&&Z>Lp&&!u.ride&&l&&(P.p={x:u.p.x,y:u.p.y+.2,z:u.p.z},P.v={x:0,y:0,z:0}),!vt.ready(P.p.x,P.p.z))continue;if(mt){let bt=P.def.guard&&!P.sit?Up(P,Oe.list):null;bt&&Math.hypot(bt.p.x-P.p.x,bt.p.z-P.p.z)<1.8&&(bt.held=.3,bt.guarded||(bt.guarded=!0,Rt(`${P.def.name_zh}\u64CB\u4F4F\u932F\u984C\u602A\u4E86\uFF01\u5FEB\u53BB\u7B54\u984C\u6253\u6557\u5B83`))),Np(P,u.p,l,bt?bt.p:null)}else rx(P,u.p,l,Math.random);P.v.y-=20*l,P.v.y<-20&&(P.v.y=-20);let ct=vu(P.p,P.v,l,Zt,{w:Math.min(.9,P.def.size[0]),h:P.def.size[1],canStep:!0,grounded:P.onGround});P.onGround=ct.onGround,m.flat.liquid[vt.get(P.p.x,P.p.y+.3,P.p.z)]&&(P.v.y=2),sh(H,P,b/1e3),P.sit&&(H.position.y-=.12)}Px(.35+.65*y)}function ns(l,y,b){let w,P;l==="screen"?(Ri.set(y/innerWidth*2-1,-(b/innerHeight)*2+1,.5).unproject(ft).sub(ft.position).normalize(),w={x:ft.position.x,y:ft.position.y,z:ft.position.z},P={x:Ri.x,y:Ri.y,z:Ri.z}):(w=mr(),P=jn());let H=l==="screen"?_i("screen",y,b):_i("center"),Z=null,mt=u.view==="tp"&&l==="screen"?8:4.5;H&&(mt=Math.min(mt,H.dist+.5));for(let ct of Oe.list){if(ct.gone||ct.riding)continue;let bt=Lr(w,P,ct.p,ct.def.size[0],ct.def.size[1]);bt!=null&&bt<mt&&(mt=bt,Z=ct)}for(let ct of u.vehicles){if(u.ride&&u.ride.veh===ct)continue;let bt=Lr(w,P,ct.p,1.3,.9);bt!=null&&bt<mt&&(mt=bt,Z=ct.m)}if($.obj){let ct=Lr(w,P,$.obj.position,.7,.85);ct!=null&&ct<mt&&(mt=ct,Z=$.m)}if(u.boss){let ct=Lr(w,P,u.boss.p,3.6,3.6);ct!=null&&ct<mt+1&&(mt=ct,Z=u.boss.m)}return Z}function yi(){try{return lx(JSON.parse(localStorage.getItem("ke_mistakes")||"{}"))}catch{return[]}}function Fi(l,y=0){if(l.kind==="vehicle"){fh(l.veh);return}if(l.kind==="robot"){zr();return}if(l.kind==="boss"){d_();return}if(l.type==="horse"){Qx(l);return}if(l.kind==="villager"){if(!t.trading){Rt("\u5275\u9020\u6A21\u5F0F\u88E1\u6751\u6C11\u4E0D\u505A\u751F\u610F\uFF0C\u6771\u897F\u90FD\u5728\u80CC\u5305\u76EE\u9304\u88E1");return}ie(l);return}if(Nr(l)){bm(l);return}if(l.kind==="animal"&&D.slots[u.sel]&&D.slots[u.sel].id===(l.def.food||"wheat")){t.consume&&hi(D,u.sel,1),It();let w=Date.now();l.love=w,Rt(`${l.def.name_zh}\u5403\u4E86${m.name(l.def.food||"wheat")}\uFF0C\u597D\u958B\u5FC3`),A("fed:"+l.type);let P=np(Oe.list,l,w);if(P&&tl(Oe,"animal")<ep){let H=ki(l.def,Math.floor((l.p.x+P.p.x)/2),Math.floor(l.p.y),Math.floor((l.p.z+P.p.z)/2));Ge.get(H.id).scale.setScalar(.65),l.love=0,P.love=0,Rt(`\u751F\u4E86\u4E00\u96BB\u5C0F${l.def.name_zh}\uFF01`),u.stats.bred=(u.stats.bred||0)+1,A("bred")}else P&&Rt("\u52D5\u7269\u592A\u591A\u4E86\uFF0C\u5148\u4E0D\u751F");return}if(l.kind==="animal"&&l.def.noHit){Rt(`${l.def.name_zh}\u5728\u6162\u6162\u5403${m.name(l.def.food||"wheat")}\uFF0C\u4E0D\u8981\u5435\u7260\u3002\u62FF${m.name(l.def.food||"wheat")}\u9935\u7260\u770B\u770B`);return}if(l.kind==="animal"){let w=D.slots[u.sel],P=!y&&!!(w&&m.toolOf(w.id)&&m.toolOf(w.id).type==="sword"),H=ox(l,P||y>=2,Math.random);if(l.v.y=4,l.v.x+=(l.p.x-u.p.x)*1.5,l.v.z+=(l.p.z-u.p.z)*1.5,P){let Z=fr(D,u.sel,m);Z.broke&&Rt(`\u4F60\u7684${m.name(Z.id)}\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01`),It()}if(H&&H.drops)for(let Z=0;Z<H.drops.n;Z++)St(H.drops.id,l.p.x,l.p.y+.6,l.p.z);H&&H.meat&&St(H.meat.id,l.p.x,l.p.y+.6,l.p.z);return}if(l.busy)return;l.busy=!0,di(),document.pointerLockElement&&document.exitPointerLock(),u.overlay="ask";let b=yi().slice(0,30).sort(()=>Math.random()-.5);Za(Tt.ov,{ids:b,onDone:(w,P)=>{if(u.overlay=null,l.busy=!1,w&&l.def.tough&&!l.hurt){l.hurt=!0,Rt("\u6697\u5F71\u932F\u984C\u602A\u6643\u4E86\u4E00\u4E0B\uFF0C\u518D\u7B54\u5C0D\u4E00\u984C\u5C31\u80FD\u6253\u6557\u5B83\uFF01");return}if(w){let H=ax(!0,P)+(l.def.tough?2:0);fi(E,H),X(),l.gone=!0,l.goneT=0,Rt(`\u6253\u6557\u932F\u984C\u602A\uFF01 +${H} \u91D1\u5E63`),u.dirtyMeta=!0,cn(),u.stats.quizWins=(u.stats.quizWins||0)+1,A("quiz_wins")}else if(w===!1){let H=u.p.x-l.p.x,Z=u.p.z-l.p.z,mt=Math.hypot(H,Z)||1;u.v.x=H/mt*7,u.v.z=Z/mt*7,u.v.y=4.5,l.p.x-=H/mt*1.5,l.p.z-=Z/mt*1.5,Rt("\u88AB\u932F\u984C\u602A\u63A8\u958B\u4E86\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01")}}})}let ni=(l,y,b)=>vt.get(l,y,b),Ai=(l,y,b)=>{let w=m.get(vt.get(l,y,b));return w&&w.rail?{shape:w.rail,powered:!!w.powered}:null},Tt=uA();function Rt(l){for(;Tt.toasts.children.length>3;)Tt.toasts.firstChild.remove();let y=I("div",{class:"toast"},l);Tt.toasts.append(y),setTimeout(()=>y.remove(),2200)}function Fs(l){let y=I("div",{class:"toast ach"},I("i",{class:"badge"}),I("span",{},"\u6210\u5C31\u9054\u6210\uFF1A",I("b",{},l.name_zh),l.coins&&t.coins?`\u3000+${l.coins} \u91D1\u5E63`:""));Tt.toasts.append(y),setTimeout(()=>y.remove(),3500)}function A(l,y=1){Jg(C,l,y),u.dirtyMeta=!0;for(let b of Kg(C,U))Fs(b),b.coins&&t.coins&&(fi(E,b.coins),X())}let W=()=>Math.max(5,Math.min(100,parseInt(Wn("hw_daily_goal","20"),10)||20)),k=0;function q(){let l=W();Tt.learnCnt.textContent=k+"/"+l,Tt.learnBar.style.width=Math.min(100,k/l*100)+"%",Tt.learnPill.classList.toggle("done",k>=l)}function F(){try{k=Oy()}catch{}q()}Fy(l=>{let y=k;F(),A("answers"),l&&A("answers_ok"),y<W()&&k>=W()&&Rt("\u4ECA\u5929\u7684\u5B78\u7FD2\u76EE\u6A19\u9054\u6210\u4E86\uFF01\u597D\u68D2\uFF01")});function dt(){let l=document.getElementById("pinbox"),y=window.KSParentPin;if(l.innerHTML="",!y||!y.isSet()){l.append(I("div",{class:"pin-ask"},I("p",{},"\u6539\u6BCF\u65E5\u76EE\u6A19\u8981\u5BB6\u9577\u5BC6\u78BC\u3002\u8ACB\u5148\u5230\u5B78\u7FD2\u7AD9\u7684\u300C\u5BB6\u9577\u300D\u9801\u8A2D\u5B9A\u5BB6\u9577\u5BC6\u78BC\u3002"),I("a",{class:"btn ghost",href:"../../#parent"},"\u524D\u5F80\u5BB6\u9577\u9801")));return}let b=I("input",{class:"typein",type:"password",inputmode:"numeric",maxlength:"6",autocomplete:"off",placeholder:"\u5BB6\u9577\u5BC6\u78BC","aria-label":"\u5BB6\u9577\u5BC6\u78BC"}),w=I("input",{class:"typein",type:"number",min:"5",max:"100",value:String(W()),"aria-label":"\u6BCF\u65E5\u984C\u6578"}),P=()=>{if(!y.verify(b.value.trim())){Rt("\u5BC6\u78BC\u4E0D\u5C0D"),b.value="";return}Ui("hw_daily_goal",String(Math.max(5,Math.min(100,+w.value||20)))),q(),Rt("\u6BCF\u65E5\u76EE\u6A19\u6539\u6210 "+W()+" \u984C"),hn()};[b,w].forEach(H=>H.addEventListener("keydown",Z=>{Z.stopPropagation(),Z.key==="Enter"&&P()})),l.append(I("div",{class:"pin-ask"},I("p",{},"\u5BB6\u9577\uFF1A\u6BCF\u5929\u8981\u7B54\u5E7E\u984C\uFF085\u2013100\uFF09"),I("div",{class:"typerow"},b,w,I("button",{class:"btn",onclick:P},"\u78BA\u5B9A")))),setTimeout(()=>b.focus(),50)}function Ot(l,y,b,w){A("placed"),(w==="torch"||w==="scaffold")&&A("place:"+w);let P=u.recentPlaced||(u.recentPlaced=[]);P.push([l,y,b]),P.length>80&&P.shift(),!C.done.house&&ty(P,l,y,b)>=30&&A("house");let H=ot.build,Z=l+","+y+","+b;H&&e==="overworld"&&$u(H,v.area,l,y,b)&&!H.cells.includes(Z)&&H.cells.length<3e3&&H.cells.push(Z)}function M(){let l=!1;for(let y of yt())C.stats["boss:"+y]||(C.stats["boss:"+y]=1,l=!0);l&&A("boss",0)}let z=E.coins;function X(){E.coins>z&&dn("coin"),z=E.coins,Tt.coins.textContent=E.coins}let J="";function B(){let l=Ap(_t.hp),y=l.join();y!==J&&(J=y,Tt.hearts.innerHTML="",l.forEach(b=>Tt.hearts.append(I("i",{class:"ht "+b}))))}function xt(l){if(u.dead||l<=0||!t.damage)return;let y=l,b=Ja(u.armor,m);if(l=Qd(l,b),b&&(Kd(u.armor,u.armorDur,m,y).forEach(H=>Rt(`\u4F60\u7684${m.name(H)}\u7A7F\u820A\u4E86\uFF0C\u8F15\u8F15\u88C2\u958B\u56C9\u3002\u518D\u505A\u4E00\u4EF6\u65B0\u7684\u5427\uFF01`)),xn(),u.dirtyMeta=!0),l<=0)return;let w=Mp(_t,l);B(),u.dirtyMeta=!0,dn("hurt"),Tt.flash.classList.remove("on"),Tt.flash.offsetWidth,Tt.flash.classList.add("on"),w&&Pt()}function Pt(){Vo(!0),u.dead=!0,di(),document.pointerLockElement&&document.exitPointerLock(),u.overlay="dead";let l=Tt.ov;l.innerHTML="",l.hidden=!1,l.append(I("div",{class:"panel start"},I("h2",{},"\u4F60\u6688\u5012\u4E86\uFF01"),I("p",{},"\u5225\u64D4\u5FC3\uFF0C\u80CC\u5305\u88E1\u7684\u6771\u897F\u90FD\u9084\u5728\u3002"),I("button",{class:"btn big",onclick:Lt},u.bed&&e==="overworld"?"\u56DE\u5230\u5E8A\u908A":"\u56DE\u5230\u51FA\u751F\u9EDE")))}function Lt(){let l=wp(u.bed,re,!!u.bed&&e==="overworld");u.p={x:l.x,y:l.y,z:l.z},u.v={x:0,y:0,z:0},u.fallTop=l.y,_t.hp=20,u.dead=!1,B(),pe(),u.dirtyMeta=!0,Rt(u.bed?"\u5728\u5E8A\u908A\u9192\u4F86\u4E86":"\u56DE\u5230\u51FA\u751F\u9EDE\u4E86")}function It(){Tt.hotbar.innerHTML="";for(let y=0;y<9;y++){let b=D.slots[y];Tt.hotbar.append(I("button",{class:"slot"+(y===u.sel?" on":""),"aria-label":b?m.name(b.id):"\u7A7A\u683C",onpointerdown:w=>{w.stopPropagation(),u.sel=y,It()}},b?I("img",{src:me[b.id],alt:""}):null,b&&b.count>1?I("span",{class:"cnt"},b.count):null,Jt(b),I("span",{class:"key"},y+1)))}let l=D.slots[u.sel];Tt.selName.textContent=l?m.name(l.id):""}function Jt(l){let y=tx(l,m);return!y||y.left>=y.max?null:I("span",{class:"dur"+(y.frac<.25?" low":"")},I("i",{style:"width:"+Math.round(y.frac*100)+"%"}))}function Bt(l=4){let y=new Set,b=Math.floor(u.p.x),w=Math.floor(u.p.y),P=Math.floor(u.p.z);for(let H=-l;H<=l;H++)for(let Z=-l;Z<=l;Z++)for(let mt=-l;mt<=l;mt++){let ct=vt.get(b+mt,w+H,P+Z);ct&&y.add(m.get(ct).id)}return y}let qt=()=>({near:Bt(),owned:new Set(E.owned)}),$t=-1,ce=null,Re=null,ze=l=>l==="inv"?D:l==="chest"?gt[Re]:null,De=(l,y)=>l==="armor"?u.armor[y]?{id:u.armor[y],count:1,dur:u.armorDur[y]}:null:ze(l).slots[y];function on(l,y,b){if(!ce){De(l,y)&&(ce={c:l,i:y}),b();return}let w=ce;if(ce=null,w.c===l&&w.i===y){b();return}if(l==="armor"||w.c==="armor"){let[P,H,Z,mt]=l==="armor"?[w.c,w.i,l,y]:[l,y,w.c,w.i];if(P==="armor"){b();return}let ct=ze(P),bt=ct.slots[H],Kt=bt&&m.get(bt.id),we=u.armor[mt];if(bt&&!(Kt.armor&&Kt.armor.slot===mt)){Rt("\u9019\u500B\u4E0D\u80FD\u7A7F\u5728\u9019\u88E1"),b();return}let Te=u.armorDur[mt],Fe=we?Number.isFinite(Te)?{id:we,count:1,dur:Te}:{id:we,count:1}:null;bt?(u.armor[mt]=bt.id,u.armorDur[mt]=Number.isFinite(bt.dur)?bt.dur:null,bt.count>1?(bt.count--,Fe&&Mn(ct,we,1,x)):ct.slots[H]=Fe):we&&(u.armor[mt]=null,u.armorDur[mt]=null,ct.slots[H]=Fe),xn(),u.dirtyMeta=!0,It(),b();return}w.c===l?Ad(ze(l),w.i,y,x):Td(ze(w.c),w.i,ze(l),y,x),u.dirtyMeta=!0,It(),b()}let At=(l,y,b,w="")=>{let P=De(l,y),H=ce&&ce.c===l&&ce.i===y;return I("button",{class:"slot"+(H?" pick":"")+w,title:P?m.name(P.id):"",onclick:()=>on(l,y,b)},P?I("img",{src:me[P.id],alt:""}):null,P&&P.count>1?I("span",{class:"cnt"},P.count):null,Jt(P))},je=["\u982D","\u8EAB","\u817F","\u8173"];function He(l){let y=Ja(u.armor,m);return I("div",{class:"armor-row"},je.map((b,w)=>I("div",{class:"armor-slot"},At("armor",w,l),I("small",{},b))),I("small",{class:"muted"},`\u8B77\u7532 ${y} \u9EDE\uFF08\u53D7\u50B7\u5C11 ${Math.min(80,y*4)}%\uFF09`))}function xn(){if(Tt.armor){let l=Ja(u.armor,m);Tt.armor.textContent=l?`\u8B77\u7532 ${l}`:""}}function _n(){let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=gt[Re]||(gt[Re]=Rr(27)),b=I("div",{class:"inv-grid"});for(let H=0;H<27;H++)b.append(At("chest",H,_n));let w=I("div",{class:"inv-grid"});for(let H=9;H<36;H++)w.append(At("inv",H,_n));let P=I("div",{class:"inv-grid hbrow"});for(let H=0;H<9;H++)P.append(At("inv",H,_n," hb"));return l.append(I("div",{class:"panel inv"},I("div",{class:"p-head"},I("h2",{},"\u7BB1\u5B50"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:pe},"\xD7")),I("p",{class:"muted"},"\u9EDE\u4E00\u683C\u3001\u518D\u9EDE\u53E6\u4E00\u683C\u5C31\u80FD\u642C\u904E\u53BB\uFF08\u7BB1\u5B50 \u2194 \u80CC\u5305\uFF09\u3002"),b,I("h3",{},"\u80CC\u5305"),w,P)),y}function Ln(){let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=I("div",{class:"inv-grid"}),b=mt=>At("inv",mt,Ln,mt<9?" hb":"");for(let mt=9;mt<36;mt++)y.append(b(mt));let w=I("div",{class:"inv-grid hbrow"});for(let mt=0;mt<9;mt++)w.append(b(mt));let P=I("div",{class:"craft"},I("h3",{},"\u5408\u6210"));if(t.creative){let mt=I("div",{class:"craft"},I("h3",{},"\u65B9\u584A\u76EE\u9304\uFF08\u7121\u9650\uFF09"),I("p",{class:"muted"},"\u9EDE\u4E00\u4E0B\u5C31\u653E\u9032\u5FEB\u6377\u5217\u76EE\u524D\u9078\u7684\u90A3\u683C\u3002")),ct=I("div",{class:"cat-grid"});$d(m).forEach(bt=>ct.append(I("button",{class:"slot",title:m.name(bt),onclick:()=>{D.slots[u.sel]={id:bt,count:64},u.dirtyMeta=!0,It(),Ln(),Rt(`${m.name(bt)} \u653E\u9032\u7B2C ${u.sel+1} \u683C`)}},I("img",{src:me[bt],alt:""})))),mt.append(ct),l.append(I("div",{class:"panel inv"},I("div",{class:"p-head"},I("h2",{},"\u80CC\u5305\uFF08\u5275\u9020\u6A21\u5F0F\uFF09"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:pe},"\xD7")),I("div",{class:"inv-wrap"},I("div",{},I("p",{class:"muted"},"\u9EDE\u4E00\u683C\u3001\u518D\u9EDE\u53E6\u4E00\u683C\u5C31\u80FD\u4EA4\u63DB\u3002\u6700\u4E0B\u9762\u4E00\u6392\uFF1D\u5FEB\u6377\u5217\u3002"),y,w),mt)));return}let H=qt(),Z={needs:"\u8981\u7AD9\u5728\u5DE5\u4F5C\u53F0\u65C1\u908A",blueprint:"\u8981\u5148\u5728\u5546\u5E97\u8CB7\u85CD\u5716"};_.forEach(mt=>{let ct=Tu(D,mt,H),bt=ct.ok;mt.blueprint&&ct.reason==="blueprint"&&!Object.keys(mt.in).some(Kt=>Kt!=="stick"&&ui(D,Kt)>0)||P.append(I("div",{class:"rcp"+(bt?"":" no")},I("img",{src:me[mt.out.id],alt:""}),I("div",{class:"rcp-t"},I("b",{},`${mt.name_zh} \xD7${mt.out.count}`),I("small",{},Object.keys(mt.in).map(Kt=>`${m.name(Kt)} ${ui(D,Kt)}/${mt.in[Kt]}`).join("\u3001")+(Z[ct.reason]?"\u3000\xB7 "+Z[ct.reason]:""))),I("button",{class:"btn small",onclick:()=>{let Kt=Ed(D,mt,x,qt());Kt.ok?(Rt(`\u505A\u597D\u4E86\uFF1A${mt.name_zh} \xD7${mt.out.count}`),u.dirtyMeta=!0,A("craft:"+mt.out.id)):Rt({full:"\u80CC\u5305\u6EFF\u4E86",needs:"\u8981\u7AD9\u5728\u5DE5\u4F5C\u53F0\u65C1\u908A",blueprint:"\u8981\u5148\u5728\u5546\u5E97\u8CB7\u85CD\u5716"}[Kt.reason]||"\u6750\u6599\u4E0D\u5920"),Ln(),It()}},"\u88FD\u4F5C")))}),l.append(I("div",{class:"panel inv"},I("div",{class:"p-head"},I("h2",{},"\u80CC\u5305"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:pe},"\xD7")),I("div",{class:"inv-wrap"},I("div",{},I("p",{class:"muted"},"\u9EDE\u4E00\u683C\u3001\u518D\u9EDE\u53E6\u4E00\u683C\u5C31\u80FD\u4EA4\u63DB\u3002\u6700\u4E0B\u9762\u4E00\u6392\uFF1D\u5FEB\u6377\u5217\u3002\u4E0A\u9762\u662F\u76D4\u7532\uFF1A\u628A\u76D4\u7532\u9EDE\u5230\u5C0D\u7684\u683C\u5B50\u5C31\u7A7F\u4E0A\u3002"),He(Ln),y,w),P)))}let Yn=ry(m);function de(){let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=I("div",{class:"shop"}),b=dx(j,yt());Yn.filter(w=>!w.id.startsWith("portal_")||b&&w.id===b.block).forEach(w=>y.append(I("div",{class:"offer"+(w.locked?" locked":"")},I("img",{src:me[w.id],alt:""}),I("div",{class:"of-t"},I("b",{},`${w.name_zh}${w.qty>1?" \xD7"+w.qty:""}`),I("small",{},w.locked?`\uFF08${w.locked}\uFF09`:`${w.price} \u91D1\u5E63${w.desc?"\u3000"+w.desc:""}`)),Co(E,w.id)?I("span",{class:"owned"},"\u5DF2\u64C1\u6709"):I("button",{class:"btn small",disabled:w.locked?!0:null,onclick:()=>pn(w)},w.locked?"\u672A\u958B\u653E":"\u8CFC\u8CB7")))),l.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},"\u5546\u5E97\u3000",I("span",{class:"coin"}),` ${E.coins}`),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:pe},"\xD7")),I("p",{class:"muted"},"\u91D1\u5E63\u600E\u9EBC\u4F86\uFF1F\u53BB\u300C\u7DF4\u7FD2\u77F3\u7891\u300D\u7B54\u82F1\u6587\u984C\uFF1A\u7B54\u5C0D 1 \u679A\u3001\u6253\u5B57\u984C 2 \u679A\u3002"),y))}function pn(l){let y=oy(E,D,l,x);y.ok?(A("bought"),A("buy:"+l.id),Rt(l.blueprint?`\u62FF\u5230 ${l.name_zh}\uFF01\u53BB\u5DE5\u4F5C\u53F0\u505A\u505A\u770B`:`\u8CB7\u5230 ${l.name_zh} \xD7${l.qty}`),u.dirtyMeta=!0,X(),It(),cn()):Rt({coins:"\u91D1\u5E63\u4E0D\u5920\uFF0C\u53BB\u77F3\u7891\u7B54\u984C\u5427\uFF01",full:"\u80CC\u5305\u6EFF\u4E86",locked:"\u9084\u6C92\u958B\u653E",owned:"\u5DF2\u7D93\u6709\u4E86"}[y.reason]||"\u8CB7\u4E0D\u4E86"),de()}let ii=null;function tn(){let l=Tt.ov,y=tt[ii]||(tt[ii]=pp());l.innerHTML="",l.hidden=!1;let b=y.jobs[0],w=I("div",{class:"shop"});zt.forEach(H=>{let Z=ui(D,H.in);w.append(I("div",{class:"offer"+(Z?"":" locked")},I("img",{src:me[H.in],alt:""}),I("div",{class:"of-t"},I("b",{},`${m.name(H.in)} \u2192 ${m.name(H.out)}`),I("small",{},`\u6709 ${Z} \u500B \xB7 \u6BCF\u500B ${H.time} \u79D2`)),I("button",{class:"btn small",onclick:()=>{let mt=mp(y,D,H,ge);mt.ok||Rt(mt.reason==="fuel"?"\u8981\u653E\u7164\u70AD\u7576\u71C3\u6599":"\u6C92\u6709\u6750\u6599"),u.dirtyMeta=!0,It(),tn()}},"\u653E\u9032\u53BB")))});let P=Object.values(y.done).reduce((H,Z)=>H+Z,0);l.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},"\u7194\u7210"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:pe},"\xD7")),I("p",{class:"muted"},`\u71C3\u6599\u9084\u80FD\u71D2 ${Math.max(0,y.fuel-y.jobs.length)} \u500B\uFF08\u80CC\u5305\u7164\u70AD ${ui(D,"coal")}\uFF1B1 \u500B\u7164\u70AD\u71D2 ${ge} \u500B\uFF09`),I("div",{class:"furnace-st"},b?`\u6B63\u5728\u71D2\uFF1A${m.name(b.in)}\uFF08\u9084\u8981 ${Math.ceil(b.left)} \u79D2\uFF0C\u6392\u968A ${y.jobs.length} \u500B\uFF09`:"\u7210\u5B50\u7A7A\u8457"),I("div",{class:"row"},I("button",{class:"btn",disabled:P?null:!0,onclick:()=>{let H=yp(y,D,x);H&&(Rt(`\u62FF\u51FA ${H} \u500B`),A("smelted",H)),u.dirtyMeta=!0,It(),tn()}},`\u62FF\u51FA\u4F86\uFF08${P}\uFF09`)),w))}let xi=null,Oi=(l,y)=>{try{return JSON.parse(localStorage.getItem(l)||"null")||y}catch{return y}},yt=()=>fx(Oi("hw_portal_rewards",[]),Oi("hi_save",null),j),Gt='<svg viewBox="0 0 64 64" width="72" height="72" aria-hidden="true"><path d="M20 30v-8a12 12 0 0 1 24 0v8h-6v-8a6 6 0 0 0-12 0v8z" fill="#26302A"/><polygon points="12,30 52,28 54,58 10,60" fill="#E0352B"/><polygon points="12,30 52,28 50,34 14,35" fill="rgba(0,0,0,.15)"/><circle cx="32" cy="44" r="4" fill="#EFEBDD"/><rect x="30" y="44" width="4" height="9" fill="#EFEBDD"/></svg>';function ye(){let l=j.find(P=>P.map===xi),y=Tt.ov;if(y.innerHTML="",y.hidden=!1,!l){pe();return}let b=Object.keys(l.reward.items).map(P=>`${m.name(P)} \xD7${l.reward.items[P]}`).join("\u3001"),w=Tp(l.map,j,yt());if(!w.ok){y.append(I("div",{class:"panel start"},I("div",{class:"p-head"},I("h2",{},"\u50B3\u9001\u9580\u30FB"+l.name_zh),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:pe},"\xD7")),I("div",{class:"padlock",html:Gt}),I("p",{class:"big"},`\u5148\u6253\u5012 ${w.need.boss_zh} \u624D\u80FD\u9032\u5165`),I("p",{class:"muted"},`\u5F9E\u300C${w.need.name_zh}\u300D\u50B3\u9001\u9580\u9032\u53BB\uFF0C\u6253\u5012 ${w.need.boss_zh}\uFF0C\u9019\u500B\u50B3\u9001\u9580\u5C31\u6703\u6253\u958B\u3002`),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:pe},"\u77E5\u9053\u4E86"))));return}y.append(I("div",{class:"panel start"},I("div",{class:"p-head"},I("h2",{},"\u50B3\u9001\u9580\u30FB"+l.name_zh),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:pe},"\xD7")),I("p",{},`\u7A7F\u904E\u50B3\u9001\u9580\u5230\u52C7\u8005\u5CF6\u7684\u300C${l.name_zh}\u300D\u5192\u96AA\u3002\u6253\u5012\u90A3\u88E1\u7684 Boss\uFF0C\u56DE\u4F86\u53EF\u4EE5\u9818\uFF1A${l.reward.coins} \u91D1\u5E63\u3001${b}\u3002`),I("p",{class:"muted"},"\u4F60\u5728\u65B9\u584A\u4E16\u754C\u7684\u6771\u897F\u90FD\u6703\u81EA\u52D5\u5B58\u597D\u3002"),I("div",{class:"row"},I("button",{class:"btn big",onclick:async()=>{await cn(),u.leaving=cx(l.map),location.href=u.leaving}},"\u9032\u5165"),I("button",{class:"btn ghost",onclick:pe},"\u5148\u4E0D\u8981"))))}function se(){if(!t.portals)return 0;let l;try{l=JSON.parse(localStorage.getItem("hw_portal_rewards")||"[]")}catch{l=[]}let y=ux(l,ht);for(let b of y){let w=hx(b,j,D,E,x);if(ht.push(b.id),!!w.ok){for(let P in w.leftovers)for(let H=0;H<w.leftovers[P];H++)St(P,u.p.x,u.p.y+1,u.p.z);Rt(`\u5F9E${w.name_zh}\u5E36\u56DE\u4F86\uFF1A${w.coins} \u91D1\u5E63\u3001${Object.keys(w.items).map(P=>m.name(P)+" \xD7"+w.items[P]).join("\u3001")}`)}}return y.length&&(X(),It(),u.dirtyMeta=!0,cn()),M(),y.length}let Ne=null;function ie(l){Ne=l,l.busy=!0,an("trade")}function Je(){let l=Ne,y=Tt.ov;if(!l)return pe();y.innerHTML="",y.hidden=!1;let b=l.role,w=lr(),P=I("div",{class:"shop"});b.prof.offers.forEach(Z=>{let mt=Z.blueprint||Z.give,ct=!!Z.blueprint,bt=ct&&m.blueprints.find(we=>we.id===Z.blueprint),Kt=ct&&Co(E,Z.blueprint);P.append(I("div",{class:"offer"},I("img",{src:me[mt],alt:""}),I("div",{class:"of-t"},I("b",{},ct?bt.name_zh:`${m.name(mt)}${Z.count>1?" \xD7"+Z.count:""}`),I("small",{},`${Z.price} \u91D1\u5E63${ct?"\u3000"+(bt.desc||""):""}`)),Kt?I("span",{class:"owned"},"\u5DF2\u64C1\u6709"):I("button",{class:"btn small",onclick:()=>{let we=Gy(E,D,Z,x);we.ok?(dn("trade"),A("traded"),A("bought"),Rt(ct?`\u62FF\u5230 ${bt.name_zh}\uFF01`:`\u8CB7\u5230 ${m.name(mt)} \xD7${Z.count}`),u.dirtyMeta=!0,X(),It(),cn()):Rt({coins:"\u91D1\u5E63\u4E0D\u5920\uFF0C\u53BB\u77F3\u7891\u7B54\u984C\u6216\u63A5\u82F1\u6587\u59D4\u8A17\u5427\uFF01",full:"\u80CC\u5305\u6EFF\u4E86",owned:"\u5DF2\u7D93\u6709\u4E86"}[we.reason]||"\u8CB7\u4E0D\u4E86"),Je()}},"\u8CFC\u8CB7")))});let H=I("div",{class:"quests"});b.quests.forEach(Z=>{let mt=Xd(ot,Z,w),ct=Object.keys(Z.reward.items||{}).map(bt=>`${m.name(bt)} \xD7${Z.reward.items[bt]}`).join("\u3001");H.append(I("div",{class:"offer quest"+(mt?" locked":"")},I("div",{class:"of-t"},I("b",{},"\u82F1\u6587\u59D4\u8A17\uFF1A"+Z.title_zh),I("small",{},`${Z.desc}\uFF0C\u7B54\u5C0D ${Z.need} \u984C \u2192 ${Z.reward.coins} \u91D1\u5E63\u3001${ct}`)),mt?I("span",{class:"owned"},"\u4ECA\u5929\u5B8C\u6210\u4E86"):I("button",{class:"btn small",onclick:()=>{u.overlay="quest",Vy(Tt.ov,{quest:Z,onDone:bt=>{if(u.overlay="trade",bt>=0){let Kt=Wy(ot,Z,bt,w,E,D,x);if(Kt.ok){for(let we in Kt.leftovers)for(let Te=0;Te<Kt.leftovers[we];Te++)St(we,u.p.x,u.p.y+1,u.p.z);Rt(`\u59D4\u8A17\u5B8C\u6210\uFF01 +${Kt.coins} \u91D1\u5E63\u3001${ct}`),X(),It(),u.dirtyMeta=!0,cn(),u.stats.quests=(u.stats.quests||0)+1,A("quests")}else Rt(`\u7B54\u5C0D ${bt} \u984C\uFF0C\u8981 ${Z.need} \u984C\u624D\u7B97\u5B8C\u6210\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01`)}Je()}})}},"\u63A5\u59D4\u8A17")))}),y.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},`\u6751\u6C11\u30FB${b.prof.name_zh}\u3000`,I("span",{class:"coin"}),` ${E.coins}`),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:pe},"\xD7")),I("h3",{},"\u4EA4\u6613"),P,I("h3",{},"\u82F1\u6587\u59D4\u8A17"),I("p",{class:"muted"},"\u6BCF\u500B\u59D4\u8A17\u6BCF\u5929\u53EF\u4EE5\u9818\u4E00\u6B21\u734E\u3002"),H,I("h3",{},"\u5EFA\u7BC9\u59D4\u8A17\uFF08\u770B\u82F1\u6587\u84CB\u6771\u897F\uFF09"),Sn(l,w)))}function Sn(l,y){let b=I("div",{class:"quests"}),w=ot.build,P=v.perDay,H=C.stats.builds||0,Z=ju(ot,y),mt=bt=>Object.keys(bt.items||{}).map(Kt=>`${m.name(Kt)} \xD7${bt.items[Kt]}`).join("\u3001");if(b.append(I("p",{class:"muted"},`\u5148\u8B80\u82F1\u6587\uFF0C\u770B\u4E0D\u61C2\u518D\u6309\u5DE6\u4E0A\u89D2\u7684\u300C\u4E2D\u6587\u63D0\u793A\u300D\u3002\u4E00\u5929\u6700\u591A\u5B8C\u6210 ${P} \u500B\uFF08\u4ECA\u5929 ${Z}/${P}\uFF09\u3002`)),w){let bt=v.builds.find(Kt=>Kt.id===w.id);b.append(I("div",{class:"offer quest"},I("div",{class:"of-t"},I("b",{class:"en"},bt?bt.en:""),I("small",{},"\u6B63\u5728\u505A\u9019\u500B\u59D4\u8A17\uFF1A\u5728\u7D05\u8272\u6846\u6846\u88E1\u84CB\u597D\uFF0C\u6309\u5DE6\u4E0A\u89D2\u7684\u300C\u5B8C\u6210\u300D")),I("button",{class:"btn small ghost",onclick:()=>{a_(),Je()}},"\u653E\u68C4")))}else Z>=P?b.append(I("p",{},`\u4ECA\u5929\u5DF2\u7D93\u5B8C\u6210 ${P} \u500B\u5EFA\u7BC9\u59D4\u8A17\u4E86\uFF0C\u660E\u5929\u518D\u4F86\uFF01`)):Hp(v,l.village,l.vi|0,y,H,ci,(bt=>Kt=>bt("hwbuild:"+Kt.id))(Uu())).forEach(bt=>b.append(I("div",{class:"offer quest"},I("div",{class:"of-t"},I("b",{class:"en"},bt.en),I("small",{},`${"\u2605".repeat(bt.lv)}\u3000\u84CB\u597D \u2192 ${bt.coins} \u91D1\u5E63\u3001${mt(bt)}`)),I("button",{class:"btn small",onclick:()=>Em(bt)},"\u63A5\u59D4\u8A17"))));let ct=[2,3].find(bt=>!Yu(v,bt,H));return ct&&b.append(I("p",{class:"muted"},`\u518D\u5B8C\u6210 ${v.unlock["lv"+ct]-H} \u500B\u5EFA\u7BC9\u59D4\u8A17\uFF0C\u6703\u51FA\u73FE\u66F4\u96E3\u7684\uFF08${"\u2605".repeat(ct)}\uFF09\u3002`)),b}function hn(){let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=I("b",{},vt.rd),b=I("input",{type:"range",min:2,max:6,step:1,value:vt.rd,oninput:w=>{y.textContent=w.target.value},onchange:w=>{let P=+w.target.value;vt.setRenderDistance(P),ft.far=P*16+40,ft.updateProjectionMatrix(),Ui("hw_rd",P)}});l.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},"\u8A2D\u5B9A"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:pe},"\xD7")),I("label",{class:"set"},"\u8996\u91CE\u8DDD\u96E2\uFF08\u5340\u584A\uFF09",y,b),I("label",{class:"set"},"\u756B\u8CEA",I("select",{onchange:w=>{Ui("hw_gfx",w.target.value),nt()}},[["low","\u7701\u96FB\uFF08iPad \u6BD4\u8F03\u9806\uFF09"],["med","\u4E00\u822C"],["high","\u6E05\u695A"]].map(([w,P])=>I("option",{value:w,selected:Wn("hw_gfx","high")===w?!0:null},P)))),I("label",{class:"set"},"\u6309\u9215\u5927\u5C0F",I("select",{onchange:w=>{Ui("hw_btn",w.target.value),nt()}},[["s","\u5C0F"],["m","\u4E2D"],["l","\u5927"]].map(([w,P])=>I("option",{value:w,selected:Wn("hw_btn","m")===w?!0:null},P)))),I("label",{class:"set"},"\u5DE6\u624B\u6A21\u5F0F\uFF08\u6416\u687F\u5728\u53F3\u908A\uFF09",I("input",{type:"checkbox",checked:Wn("hw_lefty","off")==="on"?!0:null,onchange:w=>{Ui("hw_lefty",w.target.checked?"on":"off"),nt()}})),I("label",{class:"set"},"\u4E0A\u4E0B\u8996\u89D2\u53CD\u8F49",I("input",{type:"checkbox",checked:Wn("hw_invert","off")==="on"?!0:null,onchange:w=>{Ui("hw_invert",w.target.checked?"on":"off"),nt()}})),I("label",{class:"set"},"\u97F3\u6A02",I("input",{type:"range",min:0,max:1,step:.05,value:window.HIAudio?HIAudio.get().music:.35,oninput:w=>Bu({music:+w.target.value,muted:!1})})),I("label",{class:"set"},"\u97F3\u6548",I("input",{type:"range",min:0,max:1,step:.05,value:window.HIAudio?HIAudio.get().sfx:.7,oninput:w=>{Bu({sfx:+w.target.value,muted:!1}),dn("place","wood")}})),t.creative?I("label",{class:"set"},"\u5929\u6C23\uFF08\u4E0B\u96E8\u3001\u4E0B\u96EA\uFF09",I("input",{type:"checkbox",checked:Wn("hw_weather","on")!=="off"?!0:null,onchange:w=>Ui("hw_weather",w.target.checked?"on":"off")})):null,I("p",{class:"muted"},"iPad \u5EFA\u8B70 3\uFF1B\u5361\u5361\u7684\u5C31\u8ABF\u5C0F\u3002"),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:ri},"\u532F\u51FA\u4E16\u754C\uFF08\u5099\u4EFD\u6A94\uFF09"),I("label",{class:"btn ghost"},"\u532F\u5165\u4E16\u754C",I("input",{type:"file",accept:".json,application/json",hidden:!0,onchange:w=>{w.target.files[0]&&is(w.target.files[0])}}))),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:pr},"\u91CD\u7F6E\u4E16\u754C"),t.creative?I("button",{class:"btn",onclick:()=>Bn("survival")},"\u56DE\u5230\u751F\u5B58\u6A21\u5F0F"):I("button",{class:"btn",onclick:Ei},"\u5275\u9020\u6A21\u5F0F\uFF08\u5BB6\u9577\u5BC6\u78BC\uFF09")),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:dt},`\u6BCF\u65E5\u5B78\u7FD2\u76EE\u6A19\uFF1A${W()} \u984C\uFF08\u5BB6\u9577\uFF09`)),I("div",{id:"pinbox"}),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:()=>{Cd(G),u.dirtyMeta=!0,pe(),Eh(!0)}},"\u91CD\u65B0\u770B\u65B0\u624B\u6559\u5B78")),I("p",{class:"muted"},"\u91CD\u7F6E\u4E16\u754C\u6703\u6E05\u6389\u84CB\u597D\u7684\u65B9\u584A\u3001\u80CC\u5305\u548C\u4F4D\u7F6E\uFF1B\u91D1\u5E63\uFF08\u7B54\u984C\u8CFA\u7684\uFF09\u6703\u4FDD\u7559\u3002"),I("p",{},I("a",{class:"home-link",href:"../../#s/game",onclick:()=>{cn()}},"\u2190 \u56DE\u5C0F\u670B\u53CB\u5B78\u7FD2\u7AD9")),I("p",{class:"muted small"},"\u91D1\u5E63\u4F86\u6E90\uFF1A"+(Y.source==="member"?"\u5B78\u7FD2\u7AD9\u5B78\u7FD2\u5E63":"\u9019\u53F0\u88DD\u7F6E\u7684\u9322\u5305")+"\u3000\u7248\u672C "+rh)))}async function Bn(l){await cn(),Ui("hw_mode",l),u.resetting=!0,location.reload()}function Ei(){let l=document.getElementById("pinbox"),y=window.KSParentPin;if(l.innerHTML="",!y||!y.isSet()){l.append(I("div",{class:"pin-ask"},I("p",{},"\u5275\u9020\u6A21\u5F0F\u8981\u5BB6\u9577\u540C\u610F\u3002\u8ACB\u7238\u7238\u5ABD\u5ABD\u5148\u5230\u5B78\u7FD2\u7AD9\u7684\u300C\u5BB6\u9577\u300D\u9801\u8A2D\u5B9A\u5BB6\u9577\u5BC6\u78BC\u3002"),I("a",{class:"btn ghost",href:"../../#parent"},"\u524D\u5F80\u5BB6\u9577\u9801")));return}let b=I("input",{class:"typein",type:"password",inputmode:"numeric",pattern:"[0-9]*",maxlength:"6",autocomplete:"off",placeholder:"\u5BB6\u9577\u5BC6\u78BC","aria-label":"\u5BB6\u9577\u5BC6\u78BC"}),w=()=>{let P=qy(y,b.value.trim());P.ok?Bn("creative"):(Rt(P.reason==="wrong"?"\u5BC6\u78BC\u4E0D\u5C0D":"\u9084\u6C92\u8A2D\u5B9A\u5BB6\u9577\u5BC6\u78BC"),b.value="")};b.addEventListener("keydown",P=>{P.stopPropagation(),P.key==="Enter"&&w()}),l.append(I("div",{class:"pin-ask"},I("p",{},"\u8ACB\u7238\u7238\u5ABD\u5ABD\u8F38\u5165\u5BB6\u9577\u5BC6\u78BC\uFF1A\u5275\u9020\u6A21\u5F0F\u662F\u53E6\u4E00\u500B\u4E16\u754C\uFF0C\u65B9\u584A\u7121\u9650\u3001\u4E0D\u80FD\u8CFA\u91D1\u5E63\u3002"),I("div",{class:"typerow"},b,I("button",{class:"btn",onclick:w},"\u78BA\u5B9A")))),setTimeout(()=>b.focus(),50)}async function si(){await cn(!0);let l={};for(let y=0;y<localStorage.length;y++){let b=localStorage.key(y);/^hw_/.test(b)&&b!=="hw_mode"&&(l[b]=localStorage.getItem(b))}return{app:"hero-world",v:1,mode:n,at:new Date().toISOString(),db:await zd(""),ls:l}}async function ri(){try{let l=new Blob([JSON.stringify(await si())],{type:"application/json"}),y=I("a",{href:URL.createObjectURL(l),download:"\u65B9\u584A\u4E16\u754C\u5099\u4EFD_"+lr()+".json"});document.body.append(y),y.click(),setTimeout(()=>{URL.revokeObjectURL(y.href),y.remove()},1500),Rt("\u5099\u4EFD\u6A94\u4E0B\u8F09\u597D\u4E86\uFF0C\u597D\u597D\u6536\u8457")}catch(l){Rt("\u532F\u51FA\u5931\u6557\uFF1A"+l.message)}}async function is(l){try{let y=JSON.parse(await l.text());if(!y||y.app!=="hero-world"||!y.db||typeof y.db!="object")throw new Error("\u9019\u4E0D\u662F\u65B9\u584A\u4E16\u754C\u7684\u5099\u4EFD\u6A94");if(!confirm("\u532F\u5165\u6703\u628A\u73FE\u5728\u9019\u500B\u4E16\u754C\u63DB\u6210\u5099\u4EFD\u88E1\u7684\u4E16\u754C\uFF08\u91D1\u5E63\u4E5F\u6703\u63DB\u6210\u5099\u4EFD\u7684\uFF09\uFF0C\u78BA\u5B9A\u55CE\uFF1F"))return;u.resetting=!0,await Bd([]),await Pu(y.db);for(let b in y.ls||{})/^hw_/.test(b)&&b!=="hw_mode"&&Ui(b,y.ls[b]);location.reload()}catch(y){u.resetting=!1,Rt("\u532F\u5165\u5931\u6557\uFF1A"+(y&&y.name==="QuotaExceededError"?"\u5132\u5B58\u7A7A\u9593\u4E0D\u5920":y.message))}}async function pr(){if(confirm("\u78BA\u5B9A\u8981\u91CD\u7F6E\u4E16\u754C\u55CE\uFF1F\u84CB\u597D\u7684\u6771\u897F\u6703\u5168\u90E8\u6D88\u5931\uFF08\u91D1\u5E63\u4FDD\u7559\uFF09\u3002")){u.resetting=!0,Ui("hw_dim","overworld");try{await Bd(["hw_coins"])}catch(l){console.warn(l)}location.reload()}}function an(l){document.pointerLockElement&&document.exitPointerLock(),u.overlay=l,di(),A("open:"+l,1),l==="inv"?($t=-1,ce=null,Ln()):l==="shop"?de():l==="set"?hn():l==="furnace"?tn():l==="portal"?ye():l==="trade"?Je():l==="chest"?(ce=null,_n()):l==="map"?wh():l==="ach"?u_():l==="quests"?__():l==="book"?(Go=null,Wo()):l==="petname"?t_():l==="quiz"&&By(Tt.ov,{onAnswer:()=>A("stele_answers"),onReward:y=>{fi(E,y),X(),u.dirtyMeta=!0,cn()},onClose:()=>{u.overlay=null}})}function pe(){if($.panel){try{$.ws=$.panel.program().ws||$.ws}catch{}$.panel.dispose(),$.panel=null,$.ex=null}if(u.overlay==="book")try{speechSynthesis.cancel()}catch{}Tt.ov.hidden=!0,Tt.ov.innerHTML="",u.overlay=null,Ne&&(Ne.busy=!1,Ne=null)}let ln=()=>{Tt.btnSnd.textContent=Ka()?"\u{1F507}":"\u{1F50A}"};Tt.btnSnd.onclick=()=>{Ou(),sp(),ln()},["pointerdown","keydown"].forEach(l=>addEventListener(l,()=>Ou(),{capture:!0,once:!0})),ln(),Tt.btnInv.onclick=()=>u.overlay==="inv"?pe():an("inv"),Tt.btnShop.onclick=()=>u.overlay==="shop"?pe():an("shop"),Tt.btnSet.onclick=()=>u.overlay==="set"?pe():an("set"),Tt.btnView.onclick=()=>kn(),Tt.bRide.onclick=()=>Vo(),Tt.bMap.onclick=()=>u.overlay==="map"?pe():an("map"),Tt.restOk.onclick=()=>{Tt.rest.hidden=!0},Tt.bQuest.onclick=()=>u.overlay==="quests"?pe():an("quests"),Tt.bAch.onclick=()=>u.overlay==="ach"?pe():an("ach");function kn(){u.view=u.view==="fp"?"tp":"fp",Rt(u.view==="fp"?"\u7B2C\u4E00\u4EBA\u7A31":"\u7B2C\u4E09\u4EBA\u7A31")}function Ti(){u.ride||(u.fly=!u.fly,u.v.y=0,Tt.root.classList.toggle("flying",u.fly),Rt(u.fly?"\u98DB\u884C\uFF1A\u958B\uFF08\u8DF3\uFF1D\u4E0A\u5347\u3001\u4E0B\uFF1D\u4E0B\u964D\uFF09":"\u98DB\u884C\uFF1A\u95DC"))}let Ri=new at;function jn(){let l=Math.cos(u.pitch);return{x:-Math.sin(u.yaw)*l,y:Math.sin(u.pitch),z:-Math.cos(u.yaw)*l}}let mr=()=>({x:u.p.x,y:u.p.y+1.62+u.eyeOff+(u.ride?Ux[u.ride.kind]:0),z:u.p.z}),sm=l=>l&&!m.flat.liquid[l],ch=l=>m.flat.boxes[l]||(m.flat.shape[l]===4?kx:m.flat.shape[l]===8?Fx:null),gr=m.get("scaffold")?m.num("scaffold"):-1,rm=l=>{let y=Math.floor(l.x),b=Math.floor(l.y),w=Math.floor(l.z);return m.flat.climb[vt.get(y,b,w)]===2?(P,H,Z)=>P===y&&H===b&&Z===w?0:vt.get(P,H,Z):ni};function om(l){if(l.n!==gr||l.face[1]===-1)return null;let y=l.y;for(;y<l.y+16&&vt.get(l.x,y+1,l.z)===gr;)y++;let b=vt.get(l.x,y+1,l.z);return y+1<64&&(!b||m.flat.liquid[b])?{x:l.x,y:y+1,z:l.z}:null}function _i(l,y,b){if(l==="screen"){Ri.set(y/innerWidth*2-1,-(b/innerHeight)*2+1,.5).unproject(ft).sub(ft.position).normalize();let Z=ft.position,mt=u.view==="tp"?Z.distanceTo(new at(u.p.x,u.p.y+1.62,u.p.z)):0,ct={x:Z.x,y:Z.y,z:Z.z},bt={x:Ri.x,y:Ri.y,z:Ri.z};u.lastRay={o:ct,d:bt};let Kt=Eo(ct,bt,oh+1+mt,rm(ct),sm,ch);return Kt&&(Kt.at={x:ct.x+bt.x*Kt.dist,y:ct.y+bt.y*Kt.dist,z:ct.z+bt.z*Kt.dist}),Kt}let w=mr(),P=jn();u.lastRay={o:w,d:P};let H=Eo(w,P,oh,rm(w),sm,ch);return H&&(H.at={x:w.x+P.x*H.dist,y:w.y+P.y*H.dist,z:w.z+P.z*H.dist}),H}function di(){u.mining.active=!1,u.mining.k="",u.mining.t=0,Ee.visible=!1}function Ox(l,y,b){dn("door");let w=m.get(vt.get(l,y,b)),P=m.get(w.openAs||w.closeAs);if(!P)return;let H=mt=>{let ct=m.get(mt);return ct&&ct.interact==="door"},Z=y;for(;H(vt.get(l,Z-1,b));)Z--;for(let mt=Z;H(vt.get(l,mt,b));mt++)vt.set(l,mt,b,P.n);u.dirtyMeta=!0}let am=()=>{let l=D.slots[u.sel];return l?m.toolOf(l.id):null};function zx(l){let y=l.n,b=t.creative?{time:t.breakTime,harvest:!1,usesTool:!1,creative:!0}:Po(m.get(y),am());if(!vt.set(l.x,l.y,l.z,0))return;it.sendBlock(l.x,l.y,l.z,0);let w=l.x+","+l.y+","+l.z,P=m.get(y);if(gt[w]){if(t.drops){for(let ct of gt[w].slots)if(ct)for(let bt=0;bt<ct.count;bt++)St(ct.id,l.x+.5,l.y+.4,l.z+.5)}delete gt[w]}if(P&&P.crop){if(delete Dt[w],t.drops)for(let ct of Zd(P.stage|0))for(let bt=0;bt<ct.n;bt++)St(ct.id,l.x+.5,l.y+.3,l.z+.5);u.stats.harvested=(u.stats.harvested||0)+(P.stage===3?1:0),P.stage===3&&A("harvested"),u.dirtyMeta=!0;return}let H=b.harvest?m.dropOf(y):null;if(H&&St(H,l.x+.5,l.y+.4,l.z+.5),t.drops&&P.pattern==="leaves"&&Math.random()<(f.appleChance||.1)?St("apple",l.x+.5,l.y+.4,l.z+.5):!b.harvest&&!b.creative&&Rt(`${m.name(y)}\u8981\u7528\u66F4\u597D\u7684\u5DE5\u5177\u6316\uFF0C\u624D\u6703\u6389\u6771\u897F`),P.id==="bamboo"||P.id==="scaffold")for(let ct=l.y+1;vt.get(l.x,ct,l.z)===y;ct++)vt.set(l.x,ct,l.z,0),t.drops&&St(P.id,l.x+.5,ct+.4,l.z+.5);let Z=vt.get(l.x,l.y+1,l.z);if(m.flat.plant[Z]){delete Dt[l.x+","+(l.y+1)+","+l.z],vt.set(l.x,l.y+1,l.z,0);let ct=t.drops&&m.dropOf(Z);ct&&St(ct,l.x+.5,l.y+1.3,l.z+.5)}if(m.get(y).interact==="door")for(let ct of[-1,1]){let bt=vt.get(l.x,l.y+ct,l.z);m.get(bt)&&m.get(bt).interact==="door"&&vt.set(l.x,l.y+ct,l.z,0)}let mt=l.x+","+l.y+","+l.z;if(u.bed&&u.bed.x===l.x&&u.bed.y===l.y&&u.bed.z===l.z&&(u.bed=null,Rt("\u5E8A\u62C6\u6389\u4E86\uFF0C\u91CD\u751F\u9EDE\u6539\u56DE\u51FA\u751F\u9EDE")),tt[mt]){let ct=xp(tt[mt]);for(let bt in ct)for(let Kt=0;Kt<ct[bt];Kt++)St(bt,l.x+.5,l.y+.4,l.z+.5);delete tt[mt]}if(b.usesTool){let ct=fr(D,u.sel,m);ct.broke&&Rt(`\u4F60\u7684${m.name(ct.id)}\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01`),It()}u.dirtyMeta=!0,u.stats.mined++,dn("break",hr(P)),A("mined"),A("mine:"+(P.pattern==="log"?"wood":P.id))}function kr(l){let y=D.slots[u.sel],b=y&&m.get(y.id);if(b&&b.food)return t.damage?(tp(_t,b.food,20)?(dn("eat"),hi(D,u.sel,1),B(),It(),u.dirtyMeta=!0,Rt(`\u5403\u4E86${b.name_zh}\uFF0C\u597D\u98FD\uFF01`),u.stats.ate=(u.stats.ate||0)+1):Rt("\u73FE\u5728\u4E0D\u9913"),!0):(Rt("\u5275\u9020\u6A21\u5F0F\u4E0D\u6703\u9913"),!0);if(b&&b.id==="shadow_flint"){if(!t.portals)return Rt("\u5275\u9020\u6A21\u5F0F\u4E0D\u80FD\u958B\u6697\u5F71\u50B3\u9001\u9580"),!0;let Xt=m.num("dark_crystal"),be=l&&l.n===Xt?Md((en,Vn,qn)=>vt.get(en,Vn,qn),l.x,l.y,l.z,Xt):null;if(!be)return Rt("\u5148\u7528 10 \u500B\u6697\u6676\u6392\u4E00\u500B\u6846\uFF08\u88E1\u9762\u7A7A 2 \u683C\u5BEC\u30013 \u683C\u9AD8\uFF09\uFF0C\u518D\u5C0D\u8457\u6846\u9EDE\u706B\u7A2E"),!1;let Qe=m.num("shadow_portal");for(let en of be)vt.set(en[0],en[1],en[2],Qe);return A("portal_lit"),hi(D,u.sel,1),It(),u.dirtyMeta=!0,Rt(e==="shadow"?"\u50B3\u9001\u9580\u4EAE\u4E86\uFF01\u8D70\u9032\u53BB\u5C31\u80FD\u56DE\u5BB6":"\u6697\u5F71\u50B3\u9001\u9580\u4EAE\u4E86\uFF01\u8D70\u9032\u53BB\u5C31\u80FD\u5230\u6697\u5F71\u754C"),!0}if(b&&b.id==="fishing_rod")return u.fish?i_():n_(),!0;if(b&&b.id==="bow")return bh(),!0;if(b&&b.id==="book")return an("book"),!0;if(b&&b.id==="robot")return um(l),!0;if(b&&b.place==="boat"){if(u.ride)return Rt("\u5148\u4E0B\u4F86\u518D\u653E"),!0;let Xt=u.lastRay,be=Xt&&Eo(Xt.o,Xt.d,oh+1,ni,en=>m.flat.liquid[en]||m.flat.solid[en]);if(!be||!m.flat.liquid[be.n]||vt.get(be.x,be.y+1,be.z))return Rt("\u8239\u8981\u653E\u5728\u6C34\u9762\u4E0A"),!1;u.p={x:be.x+.5,y:be.y+1-.15,z:be.z+.5};let Qe=uh("boat",u.p,u.yaw,{y:be.y+1});return t.consume&&hi(D,u.sel,1),It(),Bo("boat",{y:be.y+1,veh:Qe}),!0}if(b&&b.place==="minecart"){if(u.ride)return Rt("\u5148\u4E0B\u4F86\u518D\u653E"),!0;let Xt=l&&m.get(l.n);if(!Xt||!Xt.rail)return Rt("\u7926\u8ECA\u8981\u653E\u5728\u9435\u8ECC\u4E0A"),!1;let be=fd(Xt.rail,l.x,l.y,l.z,-Math.sin(u.yaw),-Math.cos(u.yaw),Vn=>!!Ba(Ai,l.x,l.y,l.z,Vn,Xt.rail)),Qe=Su(be),en=uh("minecart",{x:Qe.x,y:Qe.y+.05,z:Qe.z},Qe.yaw,{st:be});return t.consume&&hi(D,u.sel,1),It(),Bo("minecart",{st:be,veh:en}),!0}if(!l)return!1;let w=m.get(l.n);if(w&&w.interact==="chest"){if(dn("chest"),Re=l.x+","+l.y+","+l.z,w.id==="loot_chest"&&!gt[Re]){let Xt=L.ruins&&L.ruins.at(l.x,l.z);gt[Re]=Fg(Ga,(c.loot||{})[Xt?Xt.kind:"forest_ruins"],kg(l.x,l.y,l.z),x),A("loot"),Rt("\u627E\u5230\u907A\u8DE1\u7684\u5BF6\u7BB1\u4E86\uFF01"),u.dirtyMeta=!0}return an("chest"),!0}let P=b&&m.toolOf(y.id);if(P&&P.type==="hoe"&&jd(w.id,!vt.get(l.x,l.y+1,l.z)||m.flat.plant[vt.get(l.x,l.y+1,l.z)])){if(vt.set(l.x,l.y+1,l.z,0),vt.set(l.x,l.y,l.z,m.num("farmland")),t.consume){let Xt=fr(D,u.sel,m);Xt.broke&&Rt(`\u4F60\u7684${m.name(Xt.id)}\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01`)}return It(),u.dirtyMeta=!0,!0}if(b&&b.place==="crop")return w.id!=="farmland"||l.face[1]!==1||vt.get(l.x,l.y+1,l.z)?(Rt("\u7A2E\u5B50\u8981\u7A2E\u5728\u8015\u5730\u4E0A\uFF08\u5148\u7528\u92E4\u982D\u92E4\u5730\uFF09"),!1):(vt.set(l.x,l.y+1,l.z,m.num("wheat_0")),Dt[l.x+","+(l.y+1)+","+l.z]={t:Date.now(),wet:Jd(ni,Xt=>m.flat.liquid[Xt]===1,l.x,l.y,l.z)},t.consume&&hi(D,u.sel,1),It(),u.dirtyMeta=!0,u.stats.planted=(u.stats.planted||0)+1,!0);let H=m.get(l.n);if(H&&H.interact==="riddle")return g_(l),!0;if(H&&H.interact==="quiz")return t.coins?(an("quiz"),!0):(Rt("\u5275\u9020\u6A21\u5F0F\u4E0D\u80FD\u8CFA\u91D1\u5E63\uFF0C\u56DE\u751F\u5B58\u6A21\u5F0F\u518D\u4F86\u7B54\u984C\u5427"),!0);let Z=D.slots[u.sel]&&m.get(D.slots[u.sel].id).placeable;if(H&&H.interact==="door")return Ox(l.x,l.y,l.z),!0;if(H&&H.interact==="portal"&&!Z&&!t.portals)return Rt("\u5275\u9020\u6A21\u5F0F\u4E0D\u80FD\u9032\u50B3\u9001\u9580"),!0;if(H&&H.interact==="portal"&&!Z)return xi=H.portal,an("portal"),!0;if(H&&H.interact==="bed"&&!Z&&e==="shadow")return Rt("\u6697\u5F71\u754C\u7761\u4E0D\u8457\uFF0C\u5E8A\u53EA\u80FD\u5728\u539F\u672C\u7684\u4E16\u754C\u8A2D\u91CD\u751F\u9EDE"),!0;if(H&&H.interact==="bed"&&!Z)return u.bed={x:l.x,y:l.y,z:l.z},u.dirtyMeta=!0,A("bed"),Rt("\u91CD\u751F\u9EDE\u8A2D\u597D\u4E86\uFF1A\u6688\u5012\u6703\u56DE\u5230\u9019\u5F35\u5E8A"),!0;if(H&&H.interact==="craft"&&!Z)return an("inv"),!0;if(H&&H.interact==="furnace"&&!Z)return ii=l.x+","+l.y+","+l.z,an("furnace"),!0;let mt=D.slots[u.sel];if(!mt)return Rt("\u5FEB\u6377\u5217\u9019\u683C\u662F\u7A7A\u7684"),!1;let ct=m.get(mt.id);if(!ct||!ct.placeable)return Rt(`${m.name(mt.id)} \u4E0D\u80FD\u653E`),!1;if(ct.id==="scaffold"&&l.n===gr&&l.face[1]!==-1){let Xt=om(l);return!Xt||!vt.set(Xt.x,Xt.y,Xt.z,gr)?(Rt("\u9019\u6839\u9DF9\u67B6\u4E0A\u9762\u653E\u4E0D\u4E0B\u4E86"),!1):(it.sendBlock(Xt.x,Xt.y,Xt.z,gr),dn("place","wood"),t.consume&&hi(D,u.sel,1),u.dirtyMeta=!0,It(),u.stats.placed++,Ot(Xt.x,Xt.y,Xt.z,ct.id),!0)}if(ct.place==="slab"&&ct.fullAs&&l.n===ct.n&&l.face[1]===1&&vt.set(l.x,l.y,l.z,m.num(ct.fullAs)))return t.consume&&hi(D,u.sel,1),It(),u.stats.placed++,u.dirtyMeta=!0,!0;let bt=m.flat.plant[l.n]&&!m.flat.plant[ct.n],Kt=bt?l.x:l.x+l.face[0],we=bt?l.y:l.y+l.face[1],Te=bt?l.z:l.z+l.face[2];if(we<0||we>=64)return!1;let Fe=vt.get(Kt,we,Te);if(Fe&&!m.flat.liquid[Fe]&&!(bt&&m.flat.plant[Fe]))return!1;let Ye=.6/2;if(ct.solid&&Kt+1>u.p.x-Ye&&Kt<u.p.x+Ye&&Te+1>u.p.z-Ye&&Te<u.p.z+Ye&&we+1>u.p.y&&we<u.p.y+1.8)return!1;if(m.flat.plant[ct.n]&&!m.flat.solid[vt.get(Kt,we-1,Te)])return Rt(`${ct.name_zh}\u8981\u7A2E\u5728\u5730\u4E0A`),!1;let wn=ct.n;if(ct.place==="slab"){let Xt=l.at?l.at.y-Math.floor(l.at.y):0;(l.face[1]===-1||l.face[1]===0&&Xt>.5)&&m.get(ct.id+"_top")&&(wn=m.num(ct.id+"_top"))}else if(ct.place==="stairs"){let Xt=-Math.sin(u.yaw),be=-Math.cos(u.yaw),Qe=Math.abs(Xt)>Math.abs(be)?Xt>0?1:3:be>0?2:0,en=m.get(ct.id+["","_e","_s","_w"][Qe]);en&&(wn=en.n)}let Ce=null;if(ct.place==="rail"){if(!m.flat.solid[vt.get(Kt,we-1,Te)])return Rt("\u9435\u8ECC\u8981\u653E\u5728\u5730\u4E0A"),!1;let Xt=-Math.sin(u.yaw),be=-Math.cos(u.yaw),Qe=Mu(Ai,Kt,we,Te,!!ct.powered,Math.abs(Xt)>Math.abs(be)?"e":"n");wn=m.num(za(!!ct.powered,Qe.shape)),Ce=Qe.updates}if(!vt.set(Kt,we,Te,wn))return!1;if(it.sendBlock(Kt,we,Te,wn),Ce)for(let[Xt,be,Qe,en]of Ce){let Vn=Ai(Xt,be,Qe);Vn&&vt.set(Xt,be,Qe,m.num(za(Vn.powered,en)))}return dn("place",hr(ct)),ct.interact==="door"&&!vt.get(Kt,we+1,Te)&&vt.set(Kt,we+1,Te,ct.n),t.consume&&hi(D,u.sel,1),u.dirtyMeta=!0,It(),u.stats.placed++,Ot(Kt,we,Te,ct.id),!0}let Uo={},Fr=l=>Uo[l]||(Uo[l]=(()=>{let y=new Fn({color:l});return y.userData.base=new Pe(l),y})());function Bx(l){let y=new gn,b=(w,P,H,Z,mt,ct,bt)=>{let Kt=new qe(new nn(w,P,H),Fr(Z));Kt.position.set(mt,ct,bt),y.add(Kt)};if(l==="boat"){b(.9,.08,1.5,"#8C6640",0,.04,0);for(let w of[-1,1])b(.08,.3,1.5,"#A97E4E",w*.45,.19,0),b(.9,.3,.08,"#A97E4E",0,.19,w*.75);b(.9,.06,.25,"#C49A63",0,.25,.1)}else{b(.9,.08,1.1,"#5E6660",0,.12,0);for(let w of[-1,1])b(.08,.45,1.1,"#8C8A84",w*.45,.35,0),b(.9,.45,.08,"#8C8A84",0,.35,w*.55),b(.06,.18,.18,"#26302A",w*.47,.1,.35),b(.06,.18,.18,"#26302A",w*.47,.1,-.35)}return y}u.vehicles=[];function uh(l,y,b,w){let P=Bx(l);P.rotation.order="YXZ",P.position.set(y.x,y.y,y.z),P.rotation.y=b,pt.add(P);let H=Object.assign({kind:l,p:{x:y.x,y:y.y,z:y.z},yaw:b,obj:P,hits:0},w);return H.m={kind:"vehicle",veh:H,id:-2},u.vehicles.push(H),H}function hh(l){u.ride||u.dead||(u.p={x:l.p.x,y:l.p.y,z:l.p.z},l.kind==="boat"?Bo("boat",{y:l.y,veh:l}):(l.st.v=0,Bo("minecart",{st:l.st,veh:l})))}function fh(l){if(!(u.ride&&u.ride.veh===l)){if(l.hits++,l.hits<2){Rt("\u518D\u6253\u4E00\u4E0B\u5C31\u80FD\u6536\u8D77\u4F86"),l.obj.position.y=l.p.y+.15,setTimeout(()=>{l.obj.position.y=l.p.y},120);return}u.vehicles.splice(u.vehicles.indexOf(l),1),pt.remove(l.obj),St(l.kind,l.p.x,l.p.y+.5,l.p.z),u.dirtyMeta=!0,Rt(l.kind==="boat"?"\u8239\u6536\u8D77\u4F86\u4E86":"\u7926\u8ECA\u6536\u8D77\u4F86\u4E86")}}let Xn=Qu(Wn(es.default.KEY,null)),$=Object.assign($p(T.bot,m,Xn.caps.bag),{obj:null,r:null,vis:null,run:null,anim:null,panel:null,ws:null,m:{kind:"robot",id:-3}});$.outMain=$.out,e==="shadow"&&($.out=th(T.botS&&T.botS.out));let Vx=()=>Object.assign({hw_bot:{given:$.given,out:e==="overworld"?$.out:$.outMain,bag:eh($.bag),name:$.name,flag:$.flag}},e==="shadow"?{hw_bot_s:{out:$.out}}:{}),Cn=()=>$.name||Ku;function Hx(l,y,b,w){let P=vt.get(l,y,b);if(!vt.set(l,y,b,w))return;if(it.sendBlock(l,y,b,w),u.dirtyMeta=!0,w){dn("place",hr(m.get(w))),Ot(l,y,b,m.get(w).id);return}dn("break",hr(m.get(P))),delete Dt[l+","+y+","+b];let H=vt.get(l,y+1,b);if(m.flat.plant[H]){delete Dt[l+","+(y+1)+","+b],vt.set(l,y+1,b,0);let Z=t.drops&&m.dropOf(H);Z&&St(Z,l+.5,y+1.3,b+.5)}}function Gx(l){for(let y=u.drops.length-1;y>=0;y--){let b=u.drops[y];Math.floor(b.p.x)!==l.x||Math.floor(b.p.z)!==l.z||Math.abs(b.p.y-l.y)>1.2||Mn($.bag,b.id,1,x)||(pt.remove(b.s),u.drops.splice(y,1))}}let ko={reg:m,get:ni,set:Hx,ready:(l,y)=>vt.ready(l,y),player:()=>u.p,spawn:re,bag:$.bag,caps:Xn.caps,creative:t.creative,pickup:Gx,WH:64,pw:.6,ph:1.8,flag:e==="overworld"?$.flag:null},ss=Kp(ko),dh=()=>$.stepS||(ah?.1:Xp)/(Xn.caps.speed||1);function Fo(){if(!$.out){$.obj&&pt.remove($.obj),$.obj=null,$.r=null;return}$.r={...$.out},$.obj||($.obj=Rx({name:Cn()}),pt.add($.obj)),ih($.obj,!!Xn.caps.hat),$.vis={x:$.r.x+.5,y:$.r.y,z:$.r.z+.5,yaw:tm($.r.d)},cm(0)}function lm(){$.flagObj&&pt.remove($.flagObj),$.flagObj=null,ko.flag=e==="overworld"?$.flag:null,ko.flag&&($.flagObj=Cx(),$.flagObj.position.set($.flag[0]+.5,$.flag[1],$.flag[2]+.5),pt.add($.flagObj))}function Wx(){$.flag=[Math.floor(u.p.x),Math.floor(u.p.y+.01),Math.floor(u.p.z)],lm(),u.dirtyMeta=!0,cn(),Rt("\u{1F6A9} \u65D7\u5B50\u63D2\u597D\u4E86\uFF01\u300C\u5230\u65D7\u5B50\u4E86\u300D\u5C31\u662F\u8D70\u5230\u9019\u4E00\u683C")}function cm(l){let y=$.vis,b=$.r,w=l?1-Math.exp(-14*l):1,P=tm(b.d);y.x+=(b.x+.5-y.x)*w,y.y+=(b.y-y.y)*w,y.z+=(b.z+.5-y.z)*w,y.yaw+=Math.atan2(Math.sin(P-y.yaw),Math.cos(P-y.yaw))*w,$.obj.position.set(y.x,y.y,y.z),$.obj.rotation.y=y.yaw}function Oo(){if(Xn=Qu(Wn(es.default.KEY,null)),ko.caps=Xn.caps,Yp($.bag,Xn.caps.bag),$.obj&&ih($.obj,!!Xn.caps.hat),!($.given||!Xn.ok)){if(Mn(D,"robot",1,x)){Rt("\u6A5F\u5668\u4EBA\u5C0F\u65B9\u60F3\u4F86\uFF0C\u53EF\u662F\u80CC\u5305\u6EFF\u4E86\uFF01\u7A7A\u51FA\u4E00\u683C\u518D\u56DE\u4F86");return}$.given=!0,It(),u.dirtyMeta=!0,cn(),Rt("\u6A5F\u5668\u4EBA\u5C0F\u65B9\u4F86\u4E86\uFF01\u62FF\u8457\u5B83\u9EDE\u5730\u9762\u653E\u51FA\u4F86")}}function um(l){if($.r){Rt(Cn()+"\u5DF2\u7D93\u5728\u5916\u9762\u4E86");return}let y=l?l.x+l.face[0]:0,b=l?l.y+l.face[1]:0,w=l?l.z+l.face[2]:0;if(!l||ss.inBounds(y,b,w)!==!0||ss.solid(ss.get(y,b,w))||ss.liquid(ss.get(y,b,w))||!ss.solid(ss.get(y,b-1,w))){Rt("\u62FF\u8457\u5C0F\u65B9\u9EDE\u5730\u9762\uFF0C\u653E\u5728\u7A7A\u7A7A\u7684\u5730\u4E0A");return}hi(D,u.sel,1),It(),$.out={x:y,y:b,z:w,d:nh(u.yaw)},Fo(),u.dirtyMeta=!0,cn(),zr()}let ph=null;function Xx(){let l="?v="+(window.AILAB_V=window.AILAB_V||iA),y=(b,w)=>()=>w()?0:new Promise((P,H)=>{let Z=document.createElement("script");Z.src=b+l,Z.onload=P,Z.onerror=()=>H(new Error("load "+b)),document.head.append(Z)});return ph||(ph=Promise.resolve().then(y("../../ailab/ailab-core.js",()=>window.AILab)).then(y("../../ailab/panel.js",()=>window.AILabPanel)).catch(b=>{throw ph=null,b}))}let Ci=(l,y)=>I("button",{type:"button",class:"alp-btn",onclick:y},l);function Or(){if(!$.ex)return;let l=D.slots[u.sel],y=l&&m.get(l.id),b=$.bag.slots.filter(Boolean);$.ex.bag.textContent=`${Cn()}\u7684\u80CC\u5305\uFF08${b.length}/${$.bag.slots.length} \u683C\uFF09\uFF1A`+(b.length?b.map(w=>`${m.name(w.id)} \xD7${w.count}`).join("\u3001"):"\u7A7A\u7A7A\u7684"),$.ex.give.textContent=y&&y.id!=="robot"?`\u628A\u624B\u4E0A\u7684${y.name_zh} \xD7${l.count}\u7D66${Cn()}`:`\u628A\u624B\u4E0A\u7684\u6771\u897F\u7D66${Cn()}`}function qx(){if(t.creative)return $d(m).map(y=>[m.name(y),y]);let l=[];return $.bag.slots.forEach(y=>{y&&m.get(y.id).placeable&&!l.some(b=>b[1]===y.id)&&l.push([m.name(y.id),y.id])}),l}function zr(){if(!$.r)return;document.pointerLockElement&&document.exitPointerLock(),u.overlay&&u.overlay!=="robot"&&pe(),di(),u.overlay="robot";let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=I("div",{class:"panel robot",style:"width:min(1100px,100%);height:calc(100vh - 32px);max-height:none;padding:8px;overflow:hidden;display:flex;flex-direction:column;user-select:none;-webkit-user-select:none"},I("p",{class:"muted"},"\u7A4D\u6728\u8F09\u5165\u4E2D\u2026"));l.append(y),Xx().then(()=>{if(u.overlay!=="robot"||$.panel)return;y.innerHTML="",$.ex={bag:I("b",{style:"flex-basis:100%"}),give:Ci("",fm),name:I("span",{style:"display:contents"})},Xn.caps.name&&$.ex.name.append(Ci("\u270F\uFE0F \u53D6\u540D\u5B57",hm));let b=qp(Xn),w=b.includes("bot_at_goal")&&e==="overworld"?Ci("\u{1F6A9} \u5728\u9019\u88E1\u63D2\u65D7\u5B50",Wx):null,P=Xn.caps.stepBtn?Ci("\u23ED \u4E00\u6B65\u4E00\u6B65",gm):null;P&&(P.dataset.act="bot-step");let H=I("div",{style:"display:flex;flex-wrap:wrap;align-items:center;gap:6px;flex-basis:100%"},$.ex.bag,P,$.ex.give,Ci("\u5168\u90E8\u62FF\u56DE\u4F86",dm),$.ex.name,w,Ci("\u{1F4CD} \u53EB"+Cn()+"\u56DE\u4F86",gh),Ci("\u6536\u56DE"+Cn(),pm),Ci("\u95DC\u9589",pe));$.panel=window.AILabPanel.create(y,{toolbox:b,allowed:b,choices:qx,workspace:$.ws,from:"game",onRun:mm,onStop:()=>Br(),extra:H,digUD:!!Xn.caps.digUD,placeUp:!!Xn.caps.placeUp}),Or(),$.run&&$.panel.running(!0)},()=>{u.overlay==="robot"&&(y.innerHTML="",y.append(I("p",{},"\u7A4D\u6728\u9762\u677F\u8F09\u4E0D\u51FA\u4F86\uFF08\u8981\u9023\u4E0A\u7DB2\u8DEF\uFF09\uFF0C\u7B49\u4E00\u4E0B\u518D\u8A66\u8A66"),I("div",{class:"row"},Ci("\u91CD\u8A66",zr),Ci("\u95DC\u9589",pe))))})}function hm(){let l=I("input",{class:"alp-in",type:"text",maxlength:String(sl),autocomplete:"off",value:$.name,placeholder:Ku,"aria-label":"\u6A5F\u5668\u4EBA\u7684\u540D\u5B57"}),y=()=>{$.name=Lo(l.value).slice(0,sl),$.obj&&em($.obj,Cn()),u.dirtyMeta=!0,cn(),Rt(`\u6A5F\u5668\u4EBA\u7684\u540D\u5B57\u53EB\u300C${Cn()}\u300D\u4E86\uFF01`),$.ex.name.innerHTML="",$.ex.name.append(Ci("\u270F\uFE0F \u53D6\u540D\u5B57",hm)),Or()};l.addEventListener("keydown",b=>{b.stopPropagation(),b.key==="Enter"&&y()}),$.ex.name.innerHTML="",$.ex.name.append(l,Ci("\u597D\u4E86",y)),setTimeout(()=>l.focus(),30)}function fm(){let l=D.slots[u.sel],y=l&&m.get(l.id);if(!y||y.id==="robot"){Rt("\u5148\u5728\u5FEB\u6377\u5217\u9078\u4E00\u683C\u6771\u897F\uFF0C\u518D\u6253\u958B\u5C0F\u65B9");return}let b=$.bag.slots.length,w=$.bag.slots.map(Z=>Z&&{...Z}),P=Mn($.bag,l.id,l.count,x),H=l.count-P;if(!H){Rt(Cn()+"\u7684\u80CC\u5305\u6EFF\u4E86");return}if(Number.isFinite(l.dur)){let Z=$.bag.slots.findIndex((mt,ct)=>mt&&!w[ct]&&mt.id===l.id);Z>=0&&Z<b&&($.bag.slots[Z].dur=l.dur)}P?l.count=P:D.slots[u.sel]=null,u.dirtyMeta=!0,It(),Or(),Rt(`\u7D66${Cn()} ${y.name_zh} \xD7${H}`)}function dm(){let l=0;$.bag.slots.forEach((y,b)=>{if(!y)return;let w=D.slots.indexOf(null);if(y.count===1&&Number.isFinite(y.dur)&&w>=0)D.slots[w]={...y};else{let P=Mn(D,y.id,y.count,x);for(let H=0;H<P;H++)St(y.id,u.p.x,u.p.y+1,u.p.z)}l+=y.count,$.bag.slots[b]=null}),u.dirtyMeta=!0,It(),Or(),Rt(l?`${Cn()}\u80CC\u5305\u88E1\u7684\u6771\u897F\u90FD\u62FF\u56DE\u4F86\u4E86`:`${Cn()}\u7684\u80CC\u5305\u662F\u7A7A\u7684`)}function pm(){if(Mn(D,"robot",1,x)){Rt(`\u80CC\u5305\u6EFF\u4E86\uFF0C\u7A7A\u51FA\u4E00\u683C\u624D\u80FD\u6536\u56DE${Cn()}`);return}Br(!0),$.out=null,Fo(),pe(),It(),u.dirtyMeta=!0,cn(),Rt(`${Cn()}\u6536\u56DE\u80CC\u5305\u4E86`)}let ol="min-height:48px;min-width:48px;padding:0 14px;border:0;border-radius:12px;font:inherit;font-weight:700;cursor:pointer;touch-action:manipulation;";$.hudTxt=I("span",{}),$.hud=I("div",{id:"bothud",hidden:!0,style:"position:fixed;left:50%;bottom:calc(max(12px, env(safe-area-inset-bottom)) + 96px);transform:translateX(-50%);z-index:9;display:flex;align-items:center;gap:8px;padding:6px 6px 6px 14px;background:#EFEBDD;color:#26302A;border:3px solid #26302A;border-radius:14px;box-shadow:3px 3px 0 rgba(21,23,20,.25);font-size:16px;font-weight:700;white-space:nowrap"},$.hudTxt,$.hudStep=I("button",{type:"button",class:"bot-step",hidden:!0,style:ol+"background:#3FB8B0;color:#fff",onclick:()=>{$.run&&$.run.step&&zo()}},"\u23ED \u4E0B\u4E00\u6B65"),I("button",{type:"button",class:"bot-stop","aria-label":"\u505C\u6B62",style:ol+"background:#E0352B;color:#fff",onclick:()=>Br()},"\u25A0 \u505C\u6B62"),I("button",{type:"button",class:"bot-open",style:ol+"background:#fff;color:#26302A;border:2px solid #26302A",onclick:()=>zr()},"\u6253\u958B\u9762\u677F")),document.body.append($.hud),$.call=I("button",{type:"button",id:"botcall",hidden:!0,style:"position:fixed;left:50%;bottom:calc(max(12px, env(safe-area-inset-bottom)) + 96px);transform:translateX(-50%);z-index:9;"+ol+"background:#EFEBDD;color:#26302A;border:3px solid #26302A;box-shadow:3px 3px 0 rgba(21,23,20,.25);font-size:16px",onclick:()=>gh()},""),document.body.append($.call);function mh(){$.run&&($.hudTxt.textContent=`${Cn()}${u.overlay&&u.overlay!=="robot"?"\u7B49\u4F60\u4E00\u4E0B\u2026":$.run.step?"\u4E00\u6B65\u4E00\u6B65\u2026":"\u5DE5\u4F5C\u4E2D\u2026"} \u6B65\u6578 ${$.run.m.state.actions}/${Xn.caps.steps}`)}function mm(l){let y=!!$.stepNext;if($.stepNext=!1,$.run||!$.r)return;let b=Array.isArray(l)?l:l&&l.ast||[];if(!es.default.countBlocks(b)){Rt("\u9084\u6C92\u6709\u653E\u4EFB\u4F55\u7A4D\u6728\u5594");return}$.run={m:es.default.vm(b,$.r,ss,{maxActions:Xn.caps.steps}),t:0,step:y},$.r=$.run.m.robot,pe(),$.hud.hidden=!1,$.hudStep.hidden=!y,mh(),A("bot_run"),y&&zo()}function gm(){if($.run){$.run.step&&zo();return}let l=$.panel&&$.panel.el.querySelector("[data-act=run]");l&&($.stepNext=!0,l.click(),$.stepNext=!1)}function $x(l){$.obj&&(nm($.obj,l),$.sayT=l?jp:0)}function gh(){if(!$.r)return;$.run&&Br(!0);let l=nh(u.yaw),y=Jp(ss,u.p,l);if(!y){Rt(`\u9019\u88E1\u6C92\u6709\u5730\u65B9\u7D66${Cn()}\u7AD9\uFF0C\u63DB\u5230\u5E73\u4E00\u9EDE\u7684\u5730\u65B9\u518D\u53EB\u4E00\u6B21`);return}u.overlay==="robot"&&pe();let b=$.obj&&$.obj.position.clone();$.out={...y,d:l},Fo(),u.dirtyMeta=!0,cn(),b&&ym(b.x,b.y,b.z),ym(y.x+.5,y.y,y.z+.5),$.pop=0,dn("pickup"),Rt(`${Cn()}\u56DE\u4F86\u4E86\uFF01`),A("bot_call")}let Yx=["#FFFDF7","#F2C46B","#3FB8B0"].map(l=>new Fn({color:l,transparent:!0})),jx=new nn(.12,.12,.03);$.poofs=[];function ym(l,y,b){let w=new gn;w.position.set(l,y+.4,b);for(let P=0;P<12;P++){let H=new qe(jx,Yx[P%3].clone()),Z=P/12*Math.PI*2;H.userData.v=[Math.cos(Z)*1.6,1.2+P%4*.4,Math.sin(Z)*1.6],H.rotation.set(Z,Z*2,0),w.add(H)}pt.add(w),$.poofs.push({g:w,t:0})}function zo(){let l=$.run,y=$.r;if(Math.hypot(y.x+.5-u.p.x,y.z+.5-u.p.z)>Ju){l.m.stop(),al("far");return}let b=l.m.step();if(!b){al(l.m.state.err);return}$.out={x:y.x,y:y.y,z:y.z,d:y.d},u.dirtyMeta=!0;let w=b.op,P=b.ok?w==="fwd"||w==="best"?"walk":w==="dig"?"dig":w==="turn"?"idle":/^(say|flood|learn)$/.test(w)?null:"place":"shake";$.anim=P&&{kind:P,t:0},b.ok&&w==="say"&&$x(b.text!=null?b.text:String(b.value)),b.ok&&b.changed&&b.changed.length&&A(w==="dig"?"bot_dig":"bot_place"),$.panel&&$.panel.highlight(b.bid,b.ok?"run":"error"),mh(),$.panel&&Or(),b.ok||al(b.err,b.msg)}function al(l,y){let b=$.run;if(!b)return;let w=b.m.state.actions;$.run=null,$.hud.hidden=!0,$.hudStep.hidden=!0,$.panel&&($.panel.running(!1),Or()),$.r={...b.m.robot},$.out={...$.r},cn(),Rt(l?`${Cn()}\uFF1A${y||es.default.errMsg(l)}`:`${Cn()}\u505A\u5B8C\u4E86\uFF01\uFF08${w} \u6B65\uFF09`)}function Br(l){$.run&&($.run.m.stop(),l?($.r={...$.run.m.robot},$.run=null,$.hud.hidden=!0,$.hudStep.hidden=!0):al("stop"))}function Zx(l,y){$.run&&(u.overlay&&u.overlay!=="robot"?mh():!$.run.step&&($.run.t+=l)>=dh()&&($.run.t=0,zo()));for(let H=$.poofs.length-1;H>=0;H--){let Z=$.poofs[H];Z.t+=l,Z.g.children.forEach(mt=>{let ct=mt.userData.v;mt.position.set(ct[0]*Z.t,ct[1]*Z.t-2.5*Z.t*Z.t,ct[2]*Z.t),mt.material.opacity=Math.max(0,1-Z.t/.6)}),Z.t>=.6&&(pt.remove(Z.g),Z.g.children.forEach(mt=>mt.material.dispose()),$.poofs.splice(H,1))}let b=!!$.r&&!$.run&&!u.overlay&&u.started&&(Math.hypot($.r.x+.5-u.p.x,$.r.z+.5-u.p.z)>Zp||Math.abs($.r.y-u.p.y)>4);if($.call.hidden===b&&($.call.hidden=!b,$.call.textContent=`\u{1F4CD} \u53EB${Cn()}\u56DE\u4F86`),!$.obj)return;if($.sayT>0&&($.sayT-=l)<=0&&nm($.obj,null),$.pop!=null){$.pop+=l;let H=Math.min(1,$.pop/.35),Z=1+2.70158*Math.pow(H-1,3)+1.70158*Math.pow(H-1,2);$.obj.scale.setScalar(Math.max(.01,Z)),H>=1&&($.obj.scale.setScalar(1),$.pop=null)}cm(l);let w=$.anim;if(w){w.t+=l;let H=Math.min(1,w.t/dh());im($.obj,w.kind,H),H>=1&&($.anim=null)}else im($.obj,"idle",0,performance.now()/1e3);let P=.35+.65*y;$.obj.traverse(H=>{let Z=H.material&&H.material.userData&&H.material.userData.base;Z&&H.material.color.copy(Z).multiplyScalar(P)})}let Vr=new gn,xm=new Fn({color:15723485,transparent:!0,opacity:.38,depthWrite:!1}),yh=[0,1].map(()=>{let l=new qe(new nn(1,1,1),xm);return Vr.add(l),l});Vr.visible=!1,pt.add(Vr);function Jx(l){let y=D.slots[u.sel],b=y&&m.get(y.id);if(!l||!b||!b.placeable)return null;let w=m.get(l.n);if(w&&["chest","quiz","door"].includes(w.interact))return null;if(b.place==="slab"&&b.fullAs&&l.n===b.n&&l.face[1]===1)return{x:l.x,y:l.y,z:l.z,n:m.num(b.fullAs)};if(b.id==="scaffold"&&l.n===gr&&l.face[1]!==-1){let Kt=om(l);return Kt?Object.assign(Kt,{n:gr}):null}let P=m.flat.plant[l.n]&&!m.flat.plant[b.n],H=P?l.x:l.x+l.face[0],Z=P?l.y:l.y+l.face[1],mt=P?l.z:l.z+l.face[2];if(Z<0||Z>=64)return null;let ct=vt.get(H,Z,mt);if(ct&&!m.flat.liquid[ct]&&!(P&&m.flat.plant[ct]))return null;let bt=b.n;if(b.place==="slab"){let Kt=l.at?l.at.y-Math.floor(l.at.y):0;(l.face[1]===-1||l.face[1]===0&&Kt>.5)&&m.get(b.id+"_top")&&(bt=m.num(b.id+"_top"))}else if(b.place==="stairs"){let Kt=-Math.sin(u.yaw),we=-Math.cos(u.yaw),Te=Math.abs(Kt)>Math.abs(we)?Kt>0?1:3:we>0?2:0,Fe=m.get(b.id+["","_e","_s","_w"][Te]);Fe&&(bt=Fe.n)}else if(b.place==="rail"){if(!m.flat.solid[vt.get(H,Z-1,mt)])return null;let Kt=-Math.sin(u.yaw),we=-Math.cos(u.yaw);bt=m.num(za(!!b.powered,Mu(Ai,H,Z,mt,!!b.powered,Math.abs(Kt)>Math.abs(we)?"e":"n").shape))}return{x:H,y:Z,z:mt,n:bt}}function Kx(l){let y=Jx(l);if(!y){Vr.visible=!1;return}let b=m.flat.shape[y.n],w=m.flat.boxes[y.n]||(b===4?kx:b===8?Fx:b>=1&&b<=3?oA:rA);yh.forEach((P,H)=>{let Z=w[H];P.visible=!!Z,Z&&(P.scale.set((Z[3]-Z[0])*.98,(Z[4]-Z[1])*.98,(Z[5]-Z[2])*.98),P.position.set(y.x+(Z[0]+Z[3])/2,y.y+(Z[1]+Z[4])/2,y.z+(Z[2]+Z[5])/2))}),Vr.visible=!0}function _m(l){l.saddled=!0;let y=Ge.get(l.id);if(!y)return;let b=new qe(new nn(.62,.1,.6),Fr("#5C3A24"));b.position.set(0,1.4,.05),y.add(b)}function Bo(l,y){let b=y.veh?y.veh.obj:null;u.ride=Object.assign({kind:l,obj:b,yaw:y.veh?y.veh.yaw:u.yaw},y),u.fly=!1,Tt.root.classList.remove("flying"),u.v={x:0,y:0,z:0},Tt.bRide.hidden=!1,di(),A("ride:"+l),A("ride"),Rt({boat:"\u4E0A\u8239\u4E86\uFF01\u7528\u8D70\u8DEF\u7684\u65B9\u5F0F\u5212\u8239\uFF0C\u6309\u300C\u4E0B\u4F86\u300D\u4E0A\u5CB8",minecart:"\u5750\u4E0A\u7926\u8ECA\uFF01\u5F80\u524D\u63A8\u5C31\u51FA\u767C\uFF0C\u91D1\u8272\u9435\u8ECC\u6703\u52A0\u901F",horse:"\u9A0E\u4E0A\u99AC\u4E86\uFF01\u8DD1\u5F97\u66F4\u5FEB\u3001\u8DF3\u5F97\u66F4\u9AD8"}[l])}function Vo(l){let y=u.ride;if(y){if(u.ride=null,Tt.bRide.hidden=!0,y.veh&&(y.veh.p={x:u.p.x,y:u.p.y,z:u.p.z},y.veh.yaw=y.yaw,y.st&&(y.st.v=0,y.veh.st=y.st)),y.kind==="horse"&&(y.m.riding=!1),y.kind==="minecart")u.p.y+=.2;else for(let[b,w]of[[1,0],[-1,0],[0,1],[0,-1],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]]){let P={x:u.p.x+b,y:Math.floor(u.p.y+.5),z:u.p.z+w};if(Vg(P,Zt)&&m.flat.solid[vt.get(P.x,P.y-1,P.z)]){u.p=P;break}}u.v={x:0,y:0,z:0},u.fallTop=u.p.y,l||Rt("\u4E0B\u4F86\u4E86")}}function Qx(l){let y=D.slots[u.sel];if(!l.tame){y&&(y.id==="wheat"||y.id==="apple")?(t.consume&&hi(D,u.sel,1),It(),l.fed=(l.fed||0)+1,l.fed>=3?(l.tame=!0,u.horseMob=l,u.dirtyMeta=!0,Rt("\u99AC\u5152\u8DDF\u4F60\u8B8A\u6210\u597D\u670B\u53CB\u4E86\uFF01\u88DD\u4E0A\u99AC\u978D\u5C31\u80FD\u9A0E")):Rt(`\u99AC\u5152\u5403\u5F97\u597D\u958B\u5FC3\uFF08${l.fed}/3\uFF09`)):Rt("\u99AC\u5152\u6709\u9EDE\u5BB3\u7F9E\uFF0C\u9935\u7260 3 \u500B\u5C0F\u9EA5\u6216\u860B\u679C\u8A66\u8A66\u770B");return}if(!l.saddled){y&&y.id==="saddle"?(t.consume&&hi(D,u.sel,1),It(),_m(l),u.horseMob=l,u.dirtyMeta=!0,Rt("\u88DD\u597D\u99AC\u978D\u4E86\uFF01\u518D\u9EDE\u4E00\u4E0B\u99AC\u5152\u5C31\u80FD\u9A0E\u4E0A\u53BB")):Rt("\u8981\u5148\u5E6B\u99AC\u5152\u88DD\u4E0A\u99AC\u978D\uFF08\u5546\u5E97\u6216\u6751\u838A\u7684\u5546\u4EBA\u6709\u8CE3\uFF09");return}u.ride||(l.riding=!0,u.p={x:l.p.x,y:l.p.y,z:l.p.z},Bo("horse",{m:l}),u.stats.rodeHorse=(u.stats.rodeHorse||0)+1)}function vm(l){let y=Ge.get(l.id);if(!y||y.userData.collar)return;let[b,w]=l.def.size,P=new qe(new nn(.34,.07,.36),Fr("#E0352B"));P.position.set(0,w-.25,-b*.62),y.add(P),y.userData.collar=P}function bm(l){let y=D.slots[u.sel],b=l.def.name_zh,w=Wu(l.def).map(H=>m.name(H)).join("\u6216");if(l.tame&&y&&y.id==="paper"){xh=l,an("petname");return}if(l.tame){l.sit=!l.sit,u.dirtyMeta=!0,Rt(l.sit?`${l.name||b}\u4E56\u4E56\u5750\u4E0B\u4F86\u7B49\u4F60`:`${l.name||b}\u8DDF\u8457\u4F60\u8D70`);return}let P=Dp(l,y&&y.id,Oe.list.filter(H=>H.tame&&Nr(H)&&!H.gone).length);if(!P.ok){Rt(`${b}\u6709\u9EDE\u5BB3\u7F9E\uFF0C\u9935\u7260${w}\u8A66\u8A66\u770B`);return}if(t.consume&&hi(D,u.sel,1),It(),dn("eat"),P.full){Rt(`\u5BF5\u7269\u6700\u591A ${Dr} \u96BB\uFF0C${b}\u5148\u7576\u670B\u53CB\u5C31\u597D`);return}if(!P.tamed){Rt(`${b}\u5403\u5F97\u597D\u958B\u5FC3\uFF08${P.fed}/${P.need}\uFF09`);return}vm(l),u.dirtyMeta=!0,A("tamed"),cn(),Rt(`${b}\u8B8A\u6210\u4F60\u7684\u5BF5\u7269\u4E86\uFF01\u7260\u6703\u8DDF\u8457\u4F60\u8D70\uFF1B\u9EDE\u7260\u4E00\u4E0B\uFF1D\u5750\u4E0B\uFF0F\u8DDF\u8457\u8D70`+(l.def.guard?"\u3002\u665A\u4E0A\u7260\u6703\u5E6B\u4F60\u64CB\u4F4F\u932F\u984C\u602A":"")),xh=l,an("petname")}let xh=null;function Mm(l){let y=Ge.get(l.id);if(!y)return;let b=y.userData.tag;if(b&&(y.remove(b),b.material.map.dispose(),b.material.dispose(),y.userData.tag=null),!l.name)return;let w=document.createElement("canvas");w.width=256,w.height=64;let P=w.getContext("2d");P.font="bold 34px sans-serif";let H=Math.min(250,P.measureText(l.name).width+30);P.fillStyle="rgba(239,235,221,.92)",P.fillRect(128-H/2,8,H,48),P.fillStyle="#26302A",P.textAlign="center",P.textBaseline="middle",P.fillText(l.name,128,33);let Z=new Qn(w);Z.colorSpace=vn;let mt=new Wi(new Pi({map:Z,depthWrite:!1}));mt.scale.set(1.1,.275,1),mt.position.y=l.def.size[1]+.35,y.add(mt),y.userData.tag=mt}function t_(){let l=xh,y=Tt.ov;if(!l||l.gone){pe();return}y.innerHTML="",y.hidden=!1;let b=I("input",{class:"typein",type:"text",maxlength:"12",autocomplete:"off",value:l.name||"",placeholder:"\u4F8B\u5982\uFF1A\u5C0F\u9ED1","aria-label":"\u5BF5\u7269\u7684\u540D\u5B57"}),w=()=>{let P=Lo(b.value);l.name=P,Mm(l),u.dirtyMeta=!0,P&&(A("pet_named"),Rt(`${l.def.name_zh}\u7684\u540D\u5B57\u53EB\u300C${P}\u300D\u4E86\uFF01`)),pe(),cn()};b.addEventListener("keydown",P=>{P.stopPropagation(),P.key==="Enter"&&w()}),y.append(I("div",{class:"panel start"},I("div",{class:"p-head"},I("h2",{},`\u5E6B${l.def.name_zh}\u53D6\u540D\u5B57`),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:pe},"\xD7")),I("p",{},"\u540D\u5B57\u6703\u51FA\u73FE\u5728\u7260\u982D\u4E0A\uFF08\u6700\u591A 12 \u500B\u5B57\uFF09\u3002\u4EE5\u5F8C\u62FF\u4E00\u5F35\u300C\u7D19\u300D\u9EDE\u7260\uFF0C\u5C31\u80FD\u6539\u540D\u5B57\u3002"),I("div",{class:"typerow"},b,I("button",{class:"btn",onclick:w},"\u597D\u4E86")),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:pe},"\u5148\u4E0D\u8981")))),setTimeout(()=>b.focus(),50)}function e_(l,y,b,w,P,H,Z){let mt=u.ride;if(mt.kind==="boat"){let ct=(w*b+H*y)*7,bt=(P*b+Z*y)*7,Kt=1-Math.exp(-2.5*l);u.v.x+=(ct-u.v.x)*Kt,u.v.z+=(bt-u.v.z)*Kt,u.v.y=0;let we=(Ye,wn)=>m.flat.liquid[vt.get(Ye,mt.y-1,wn)]===1&&!m.flat.solid[vt.get(Ye,mt.y,wn)],Te=u.p.x+u.v.x*l,Fe=u.p.z+u.v.z*l;we(Te+Math.sign(u.v.x)*.6,u.p.z)?u.p.x=Te:u.v.x=0,we(u.p.x,Fe+Math.sign(u.v.z)*.6)?u.p.z=Fe:u.v.z=0,u.p.y=mt.y-.15,Math.hypot(u.v.x,u.v.z)>.3&&(mt.yaw=Math.atan2(-u.v.x,-u.v.z))}else{dd(mt.st,l,b,Ai);let ct=Su(mt.st);u.p.x=ct.x,u.p.z=ct.z,u.p.y=ct.y+.05,mt.yaw=ct.yaw,mt.pitch=ct.pitch,u.v.x=u.v.z=u.v.y=0}u.fallTop=u.p.y}let _h=(()=>{let l=new gn,y=new qe(new nn(.16,.1,.16),Fr("#E0352B")),b=new qe(new nn(.16,.08,.16),Fr("#EFEBDD"));return y.position.y=.05,b.position.y=-.04,l.add(y,b),l.visible=!1,pt.add(l),l})();function n_(){let l=u.lastRay,y=l&&Eo(l.o,l.d,oh+3,ni,b=>m.flat.liquid[b]||m.flat.solid[b]);return!y||!m.flat.liquid[y.n]||vt.get(y.x,y.y+1,y.z)?(Rt("\u8981\u628A\u9B5A\u7DDA\u7529\u5230\u6C34\u9762\u4E0A"),!1):(u.fish=md(Math.random),u.fish.at={x:y.x+.5,y:y.y+1,z:y.z+.5},_h.visible=!0,Rt("\u7529\u7AFF\uFF01\u7B49\u6D6E\u6A19\u5F80\u4E0B\u6C89\uFF0C\u518D\u9EDE\u4E00\u4E0B\u6536\u7DDA"),!0)}function vh(){u.fish=null,_h.visible=!1}function i_(){let l=yd(u.fish);if(vh(),l!=="catch"){Rt("\u592A\u65E9\u6536\u7DDA\u4E86\uFF0C\u9B5A\u9084\u6C92\u4E0A\u9264\uFF0C\u518D\u7529\u4E00\u6B21");return}let y=f.fishing.loot,b=xd(y,Math.random);if(b.coins&&!t.coins&&(b=y[0]),b.coins)fi(E,b.coins),X(),Rt(`\u91E3\u5230\u4E00\u500B\u5C0F\u9322\u888B\uFF01 +${b.coins} \u91D1\u5E63`);else{let w=Mn(D,b.id,b.n,x);for(let P=0;P<w;P++)St(b.id,u.p.x,u.p.y+1,u.p.z);Rt(b.treasure?`\u6488\u5230\u5BF6\u7269\uFF1A${m.name(b.id)} \xD7${b.n}\uFF01`:"\u91E3\u5230\u4E00\u689D\u9B5A\uFF01")}t.consume&&fr(D,u.sel,m).broke&&Rt("\u91E3\u7AFF\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u652F\u5427\uFF01"),It(),u.dirtyMeta=!0,dn("pickup"),A("fish"),b.treasure&&A("treasure")}let s_=new nn(.05,.05,.62);u.arrows=[];function bh(l=0){let y=performance.now()/1e3;if(y-(u.bowT||0)<Rp)return;if(t.consume&&ui(D,"arrow")<1){Rt("\u6C92\u6709\u7BAD\u4E86\uFF1A\u7FBD\u6BDB\uFF0B\u6728\u68CD\uFF0B\u9D5D\u5375\u77F3\u53EF\u4EE5\u505A 4 \u652F\u7BAD");return}u.bowT=y;let b=u.lastRay||{o:mr(),d:jn()},w=Cp({x:b.o.x+b.d.x*.6,y:b.o.y+b.d.y*.6,z:b.o.z+b.d.z*.6},b.d,l);w.obj=new qe(s_,Fr(w.power>1?"#E0352B":"#8C6640")),pt.add(w.obj),u.arrows.push(w),t.consume&&(Ds(D,"arrow",1),fr(D,u.sel,m).broke&&Rt("\u5F13\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01")),It(),u.dirtyMeta=!0,dn("place","wood"),A("shot"),w.power>1&&A("shot_full")}let Ho=l=>{let y=D.slots[u.sel];return!!y&&y.id===l};function ll(l){return u.charge||!Ho("bow")?!!u.charge:t.consume&&ui(D,"arrow")<1?(Rt("\u6C92\u6709\u7BAD\u4E86\uFF1A\u7FBD\u6BDB\uFF0B\u6728\u68CD\uFF0B\u9D5D\u5375\u77F3\u53EF\u4EE5\u505A 4 \u652F\u7BAD"),!1):(u.charge={t0:l||performance.now()},Tt.charge.hidden=!1,Tt.chargeBar.style.width="0%",!0)}function Sm(){u.charge=null,Tt.charge.hidden=!0,Tt.charge.classList.remove("full")}function cl(l,y,b){let w=u.charge;w&&(Sm(),_i(l,y,b),bh(Gu((performance.now()-w.t0)/1e3)))}function r_(l){if(!u.arrows.length||!l)return;let y=Oe.list.filter(b=>!b.gone&&!b.riding&&(b.kind==="quiz"||b.kind==="animal"&&!b.def.noHit&&!b.tame&&b.type!=="horse")).map(b=>({p:b.p,w:b.def.size[0],h:b.def.size[1],ref:b}));u.boss&&y.push({p:u.boss.p,w:3.6,h:3.6,ref:u.boss.m});for(let b=u.arrows.length-1;b>=0;b--){let w=u.arrows[b],P=Ip(w,l,Zt,y);w.obj.position.set(w.p.x,w.p.y,w.p.z),Ri.set(w.p.x+w.v.x,w.p.y+w.v.y,w.p.z+w.v.z),w.obj.lookAt(Ri),P&&(pt.remove(w.obj),u.arrows.splice(b,1),P.hit==="mob"?(A("arrow_hit"),Fi(P.target,w.power||1)):P.hit==="block"&&t.consume&&St("arrow",w.p.x,w.p.y,w.p.z))}}let Os=g.books||[],wm=l=>{if(!(ah||!("speechSynthesis"in window)))try{speechSynthesis.cancel();let y=new SpeechSynthesisUtterance(l);y.lang="en-US",y.rate=.85,speechSynthesis.speak(y)}catch{}},Mh=l=>ot["book:"+l.id]===lr(),Hr=l=>!!(C.stats["read:"+l.id]||ot["book:"+l.id]),Go=null,Gr=!1;function Wo(){let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=Os.find(w=>w.id===Go),b=w=>I("div",{class:"p-head"},I("h2",{},w),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:pe},"\xD7"));if(!y){let w=I("div",{class:"shop"}),P=el(Os,Hr),H=lr(),Z=Uu();ts.forEach(mt=>{let ct=Lu(Os.filter(bt=>Do(bt)===mt),bt=>Z("hwbook:"+bt.id));if(ct.length){if(w.append(I("h3",{class:"book-lv"},`${Xu[mt]}\u3000\u8B80\u61C2 ${ct.filter(Hr).length} / ${ct.length}`)),!P.has(mt)){w.append(I("div",{class:"offer locked"},I("div",{class:"of-t"},I("b",{},`\u9084\u6C92\u6253\u958B\uFF08${ct.length} \u7BC7\uFF09`),I("small",{},`\u518D\u8B80\u61C2 ${bx(Os,Hr,mt)} \u7BC7\u4E0A\u4E00\u7D1A\u7684\u66F8\u5C31\u6703\u6253\u958B`))));return}ct.forEach(bt=>w.append(I("div",{class:"offer"+(Mh(bt)?" locked":"")},I("img",{src:me.book,alt:""}),I("div",{class:"of-t"},I("b",{class:"en"},bt.title),I("small",{},bt.title_zh+(Mh(bt)?"\u3000\u2713 \u4ECA\u5929\u7B54\u5C0D\u4E86":t.coins?zp(g,bt,ot,H)?`\u3000\u8B80\u5B8C\u7B54\u5C0D +${g.coins|0} \u91D1\u5E63`:"\u3000\u4ECA\u5929\u7684\u8B80\u66F8\u91D1\u5E63\u9818\u5B8C\u4E86":"")+(Hr(bt)?"":"\u3000\uFF08\u65B0\uFF09"))),I("button",{class:"btn small",onclick:()=>{Go=bt.id,Gr=!1,Wo()}},"\u8B80"))))}}),l.append(I("div",{class:"panel"},b("\u82F1\u6587\u5C0F\u66F8"),I("p",{class:"muted"},`\u6311\u4E00\u7BC7\u4F86\u8B80\uFF0C\u8B80\u5B8C\u56DE\u7B54\u4E00\u500B\u554F\u984C\u3002\u6BCF\u7BC7\u6BCF\u5929\u7B54\u5C0D\u7B2C\u4E00\u6B21\u6709\u91D1\u5E63\uFF08\u4E00\u5929\u6700\u591A ${g.dailyCap??Os.length} \u7BC7\uFF09\u3002\u8B80\u61C2 ${qu} \u7BC7\u4E0D\u540C\u7684\uFF0C\u5C31\u6703\u6253\u958B\u4E0B\u4E00\u7D1A\u3002`),w));return}l.append(I("div",{class:"panel book"},b(y.title_zh),I("small",{class:"muted"},Xu[Do(y)]),I("h3",{class:"en"},y.title),I("p",{class:"book-text en"},y.en),Gr?I("p",{class:"book-text zh"},y.zh):null,I("div",{class:"row"},I("button",{class:"btn ghost",onclick:()=>{Gr=!Gr,Wo()}},Gr?"\u96B1\u85CF\u4E2D\u6587":"\u770B\u4E2D\u6587\u7FFB\u8B6F"),I("button",{class:"btn ghost",onclick:()=>wm(y.en)},"\u{1F50A} \u6717\u8B80")),I("div",{class:"row"},I("button",{class:"btn",onclick:()=>o_(y)},"\u8B80\u5B8C\u4E86\uFF0C\u56DE\u7B54\u554F\u984C"),I("button",{class:"btn ghost",onclick:()=>{Go=null,Wo()}},"\u2190 \u63DB\u4E00\u672C"))))}function o_(l){try{speechSynthesis.cancel()}catch{}let y=l.q.options.slice().sort(()=>Math.random()-.5),b={id:"hwbook:"+l.id,module:"reading",tkey:"\u82F1\u6587\u5C0F\u66F8",type:"reading",local:!0,title:l.title,prompt:l.q.prompt,sub:Gr?l.q.zh:"",options:y,answer:l.q.options[0],en:!0,why:""};u.overlay="ask",Za(Tt.ov,{question:b,title:"\u82F1\u6587\u5C0F\u66F8\uFF1A"+l.title,okText:"\u7B54\u5C0D\u4E86\uFF01\u4F60\u770B\u61C2\u9019\u7BC7\u6545\u4E8B\u4E86",onDone:w=>{if(u.overlay="book",w){let P=lr(),H=!Mh(l),Z=t.coins?zp(g,l,ot,P):0,mt=el(Os,Hr);ot["book:"+l.id]=P,Z&&(fi(E,Z),X()),C.stats["read:"+l.id]||A("books_read"),A("read:"+l.id),A("books"),u.dirtyMeta=!0,cn(),Rt(Z?`\u8B80\u61C2\u4E86\uFF01 +${Z} \u91D1\u5E63`:H&&t.coins?"\u8B80\u61C2\u4E86\uFF01\uFF08\u4ECA\u5929\u7684\u8B80\u66F8\u91D1\u5E63\u9818\u5B8C\u4E86\uFF09":"\u8B80\u61C2\u4E86\uFF01"),Go=null;for(let ct of el(Os,Hr))mt.has(ct)||Rt(`\u6253\u958B\u65B0\u7684\u66F8\u4E86\uFF1A${Xu[ct]}`)}else w===!1&&Rt("\u518D\u8B80\u4E00\u6B21\u770B\u770B\uFF0C\u7B54\u6848\u5C31\u5728\u6545\u4E8B\u88E1\uFF01");Wo()}})}let yr=new Zs(new mo(new nn(1,1,1)),new js({color:14693675,transparent:!0,opacity:.7,depthWrite:!1}));yr.visible=!1,pt.add(yr);function Xo(){let l=ot.build,y=v.area;if(yr.visible=!!l&&e==="overworld",!yr.visible)return;let b=y.r*2+1,w=y.down+y.up+1;yr.scale.set(b,w,b),yr.position.set(l.x+.5,l.y-y.down+w/2,l.z+.5)}let Sh=()=>ot.build&&v.builds.find(l=>l.id===ot.build.id);function Am(){let l=ot.build,y=[];if(!l)return y;for(let b of l.cells){let[w,P,H]=b.split(",").map(Number),Z=vt.get(w,P,H);Z&&y.push({x:w,y:P,z:H,id:m.get(Z).id})}return y}function xr(l){let y=Sh();Tt.bc.hidden=!y||e!=="overworld"||!u.started,y&&(Tt.bcEn.textContent=y.en,Tt.bcZh.textContent=y.zh,Tt.bcZh.hidden=!u.bcZh,Tt.bcZhb.textContent=u.bcZh?"\u85CF\u8D77\u4E2D\u6587":"\u4E2D\u6587\u63D0\u793A",Tt.bcRes.innerHTML="",l&&l.res.forEach(b=>Tt.bcRes.append(I("div",{class:b.ok?"ok":"no"},b.ok?"\u2713 ":"\u2717 ",I("span",{class:"en"},b.en),b.ok?"":`\uFF08${b.have}/${b.need}\uFF09`))))}function Em(l){ot.build={id:l.id,x:Math.floor(u.p.x),y:Math.floor(u.p.y),z:Math.floor(u.p.z),cells:[]},u.bcZh=!1,u.dirtyMeta=!0,pe(),Xo(),xr(),cn(),Rt("\u7D05\u8272\u6846\u6846\u88E1\u5C31\u662F\u59D4\u8A17\u7684\u7BC4\u570D\u3002\u770B\u5DE6\u4E0A\u89D2\u7684\u82F1\u6587\uFF0C\u84CB\u597D\u6309\u300C\u5B8C\u6210\u300D")}function a_(){ot.build=null,u.dirtyMeta=!0,Xo(),xr()}function Tm(){let l=ot.build;l&&(Object.assign(l,{x:Math.floor(u.p.x),y:Math.floor(u.p.y),z:Math.floor(u.p.z)}),l.cells=l.cells.filter(y=>{let[b,w,P]=y.split(",").map(Number);return $u(l,v.area,b,w,P)}),u.dirtyMeta=!0,Xo(),xr(),Rt("\u59D4\u8A17\u7684\u7BC4\u570D\u642C\u5230\u4F60\u7AD9\u7684\u5730\u65B9\u4E86\uFF08\u7D05\u8272\u6846\u6846\uFF09"))}function Rm(){let l=ot.build,y=Sh();if(!y)return;if(e!=="overworld"||Math.hypot(u.p.x-l.x,u.p.z-l.z)>v.area.r+16){Rt("\u56DE\u5230\u7D05\u8272\u6846\u6846\u65C1\u908A\u518D\u6309\u300C\u5B8C\u6210\u300D");return}let b=Vp(Am(),y);if(xr(b),!b.ok){Rt("\u9084\u6C92\u84CB\u597D\uFF1A\u770B\u770B\u59D4\u8A17\u5361\u4E0A\u6253 \u2717 \u7684\u90A3\u5E7E\u9805");return}let w=lr();ot.buildDay={d:w,n:ju(ot,w)+1},ot.build=null,ja({id:"hwbuild:"+y.id,module:"reading",tkey:"\u5EFA\u7BC9\u59D4\u8A17",type:"build",local:!0},!0,y.en),t.coins&&fi(E,y.coins|0);for(let P in y.items||{}){let H=Mn(D,P,y.items[P],x);for(let Z=0;Z<H;Z++)St(P,u.p.x,u.p.y+1,u.p.z)}A("builds"),X(),It(),u.dirtyMeta=!0,cn(),Xo(),xr(),Rt(`\u5EFA\u7BC9\u59D4\u8A17\u5B8C\u6210\uFF01 +${y.coins} \u91D1\u5E63\u3001`+Object.keys(y.items||{}).map(P=>`${m.name(P)} \xD7${y.items[P]}`).join("\u3001")),dn("trade")}Tt.bcSay.onclick=()=>{let l=Sh();l&&wm(l.en)},Tt.bcZhb.onclick=()=>{u.bcZh=!u.bcZh,xr()},Tt.bcHere.onclick=()=>Tm(),Tt.bcDone.onclick=()=>Rm(),Xo();let zs=2,ul=Wn("hw_minimap","on")!=="off";function l_(l){ul=l,Ui("hw_minimap",l?"on":"off"),Tt.mini.hidden=!l}Tt.mini.hidden=!ul;function c_(){let l=Tt.mini,y=l.getContext("2d");y.fillStyle="#D9D3C0",y.fillRect(0,0,l.width,l.height),lt.draw(y,u.p.x,u.p.z,2,l.width,l.height),vd(y,l.width/2,l.height/2,u.yaw,7,"#E0352B")}function wh(){let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=Math.max(240,Math.min(innerWidth-60,760)),b=Math.max(200,Math.min(innerHeight-200,540)),w=I("canvas",{class:"bigmap",width:y,height:b}),P=w.getContext("2d");P.fillStyle="#D9D3C0",P.fillRect(0,0,y,b);let{x0:H,z0:Z}=lt.draw(P,u.p.x,u.p.z,zs,y,b),mt=(Te,Fe)=>[(Te-H)*zs,(Fe-Z)*zs],ct=(Te,Fe,Ye,wn,Ce)=>{let[Xt,be]=mt(Te,Fe);Xt<-20||be<-20||Xt>y+20||be>b+20||(P.fillStyle=wn,P.strokeStyle=wn,P.lineWidth=3,Ce==="roof"?(P.beginPath(),P.moveTo(Xt-8,be+1),P.lineTo(Xt,be-7),P.lineTo(Xt+8,be+1),P.fill(),P.fillRect(Xt-5,be+1,10,7)):Ce==="ring"?(P.beginPath(),P.arc(Xt,be,6,0,7),P.stroke()):P.fillRect(Xt-5,be-5,10,10),P.font="bold 12px sans-serif",P.textAlign="center",P.strokeStyle="#EFEBDD",P.strokeText(Ye,Xt,be-11),P.fillStyle="#26302A",P.fillText(Ye,Xt,be-11))},bt=Math.max(y,b)/zs;for(let Te of L.villages.around(u.p.x-bt,u.p.z-bt,u.p.x+bt,u.p.z+bt))lt.explored(Te.x,Te.z)&&ct(Te.x,Te.z,"\u6751\u838A","#8C5A3A","roof");for(let Te of lt.portals.values())ct(Te.x+.5,Te.z+.5,Te.name.replace("\u50B3\u9001\u9580\u30FB",""),"#5B3F8C","ring");ct(re.x,re.z,"\u51FA\u751F\u9EDE","#3E6B3A"),u.bed&&ct(u.bed.x+.5,u.bed.z+.5,"\u5E8A","#E0352B");let[Kt,we]=mt(u.p.x,u.p.z);vd(P,Kt,we,u.yaw,9,"#E0352B"),l.append(I("div",{class:"panel map"},I("div",{class:"p-head"},I("h2",{},"\u5730\u5716"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:pe},"\xD7")),w,I("div",{class:"row"},I("button",{class:"btn small",onclick:()=>{zs=Math.min(6,zs+1),wh()}},"\u653E\u5927"),I("button",{class:"btn small",onclick:()=>{zs=Math.max(1,zs-1),wh()}},"\u7E2E\u5C0F"),I("label",{class:"set inline"},I("input",{type:"checkbox",checked:ul?!0:null,onchange:Te=>l_(Te.target.checked)}),"\u89D2\u843D\u5C0F\u5730\u5716")),I("p",{class:"muted"},"\u53EA\u756B\u5F97\u51FA\u4F60\u53BB\u904E\u7684\u5730\u65B9\u3002\u7D05\u8272\u7BAD\u982D\u662F\u4F60\uFF1B\u5713\u5708\u662F\u50B3\u9001\u9580\u3002")))}function u_(){let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=U.filter(w=>C.done[w.id]).length,b=I("div",{class:"ach-list"});U.forEach(w=>{let P=!!C.done[w.id];b.append(I("div",{class:"ach-item"+(P?" done":"")},I("i",{class:"badge"}),I("div",{},I("b",{},w.name_zh),I("small",{},w.desc_zh+(P?"\u3000\u2713":`\uFF08${Qg(C,w)}/${w.need}\uFF09`)+(w.coins?`\u3000\u734E\u52F5 ${w.coins} \u91D1\u5E63`:"")))))}),l.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},`\u6210\u5C31\u3000${y} / ${U.length}`),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:pe},"\xD7")),I("p",{class:"muted"},t.coins?"\u6709\u4E9B\u6210\u5C31\u6703\u9001\u91D1\u5E63\u3002":"\u5275\u9020\u6A21\u5F0F\u7684\u6210\u5C31\u4E0D\u9001\u91D1\u5E63\u3002"),b))}async function h_(l){u.travelling||(u.travelling=!0,Vo(!0),vh(),di(),Rt(l==="shadow"?"\u7A7F\u904E\u6697\u5F71\u50B3\u9001\u9580\u2026":"\u56DE\u5230\u539F\u672C\u7684\u4E16\u754C\u2026"),await cn(!0),Ui("hw_dim",l),u.resetting=!0,location.reload())}function Ah(){let l=u.boss;l&&(Tt.bossName.textContent=`\u932F\u984C\u9B54\u9F8D\u30FB\u7B2C ${l.st.phase+1}\uFF0F3 \u968E\u6BB5\uFF1A${Xa[l.st.phase].name_zh}`,Tt.bossHp.style.width=Math.max(0,l.st.hp/Wa*100)+"%")}function f_(l){if(e!=="shadow"||C.stats.dragon)return;let y=Qi,b=Math.hypot(u.p.x-y.x,u.p.z-y.z);if(!u.boss&&b<60&&vt.ready(y.x,y.z)){let H=yy();pt.add(H),u.boss={g:H,st:my(),p:{x:y.x+.5,y:Ki+1.5,z:y.z+.5},m:{kind:"boss",id:-1},t:0}}let w=u.boss;if(!w)return;w.t+=l,w.g.position.set(w.p.x,w.p.y+Math.sin(w.t*1.6)*.25,w.p.z),w.g.rotation.y=Math.atan2(-(u.p.x-w.p.x),-(u.p.z-w.p.z)),xy(w.g,w.t,l);let P=b<28;P===Tt.bossbar.hidden&&(Tt.bossbar.hidden=!P,P&&(Ah(),w.greeted||(w.greeted=!0,Rt("\u932F\u984C\u9B54\u9F8D\u51FA\u73FE\u4E86\uFF01\u9EDE\u7260\u5C31\u6703\u51FA\u984C\uFF0C\u7B54\u5C0D\u624D\u6253\u5F97\u5230"))))}function d_(){let l=u.boss;if(!l||l.busy)return;l.busy=!0,di(),document.pointerLockElement&&document.exitPointerLock(),u.overlay="ask";let y=Xa[l.st.phase],b=yi().slice(0,40).sort(()=>Math.random()-.5);Za(Tt.ov,{ids:l.st.retry.concat(b),types:y.types,modules:y.modules,title:`\u932F\u984C\u9B54\u9F8D\u30FB${y.name_zh}`,okText:"\u7B54\u5C0D\u4E86\uFF01\u9B54\u9F8D\u88AB\u6253\u4E2D\u4E86",onDone:(w,P,H)=>{u.overlay=null,l.busy=!1,w!=null&&Cm(w,P,H&&H.id)}})}function Cm(l,y,b){let w=u.boss;if(!w)return;let P=gy(w.st,l,y,b);if(!l){let H=u.p.x-w.p.x,Z=u.p.z-w.p.z,mt=Math.hypot(H,Z)||1;u.v.x=H/mt*8,u.v.z=Z/mt*8,u.v.y=5,Rt("\u9B54\u9F8D\u62CD\u62CD\u7FC5\u8180\u628A\u4F60\u5439\u958B\u4E86\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01"),Ah();return}if(w.g.userData.hitT=.3,dn("hit","stone"),P.done){p_();return}P.phaseUp!=null?(_y(w.g,P.phaseUp),Rt(`\u9B54\u9F8D\u63DB\u4E86\u984F\u8272\uFF01\u7B2C ${P.phaseUp+1} \u968E\u6BB5\uFF1A${Xa[P.phaseUp].name_zh}`)):Rt(y?"\u6253\u5B57\u984C\uFF01\u9B54\u9F8D\u88AB\u5927\u5927\u6253\u4E2D\u4E86\uFF01":"\u7B54\u5C0D\u4E86\uFF01\u9B54\u9F8D\u88AB\u6253\u4E2D\u4E86\uFF01"),Ah()}function p_(){pt.remove(u.boss.g),u.boss=null,Tt.bossbar.hidden=!0,t.coins&&(fi(E,Nd),X()),A("dragon"),cn(),m_()}function m_(){di(),document.pointerLockElement&&document.exitPointerLock(),u.overlay="ending";let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=["\u932F\u984C\u9B54\u9F8D\u300C\u5657\u300D\u7684\u4E00\u8072\uFF0C\u8B8A\u56DE\u4E00\u672C\u5C0F\u5C0F\u7684\u932F\u984C\u672C\u3002","\u88E1\u9762\u7684\u6BCF\u4E00\u984C\uFF0C\u4F60\u90FD\u5B78\u6703\u4E86\u3002","","\u4E3B\u89D2\u3000\u4F60","\u5192\u96AA\u3000\u65B9\u584A\u4E16\u754C\u30FB\u52C7\u8005\u5CF6\u4E94\u500B\u50B3\u9001\u9580\u30FB\u6697\u5F71\u754C","\u7DF4\u7FD2\u3000\u55AE\u5B57\u30FB\u6587\u6CD5\u30FB\u53E5\u578B\u30FB\u7247\u8A9E","\u5925\u4F34\u3000\u6751\u6C11\u30FB\u5C0F\u99AC\u30FB\u7926\u8ECA\u30FB\u4E00\u652F\u91E3\u7AFF","",t.coins?`\u734E\u52F5\u3000${Nd} \u91D1\u5E63`:"","","\u8B1D\u8B1D\u4F60\u4E00\u8DEF\u7DF4\u7FD2\u82F1\u6587\u3002","\u4E16\u754C\u9084\u5728\uFF0C\u7E7C\u7E8C\u84CB\u4F60\u7684\u57CE\u5821\u5427\uFF01"];l.append(I("div",{class:"ending"},I("div",{class:"paper sun"}),I("div",{class:"paper hill"}),I("div",{class:"paper hill b"}),I("div",{class:"credits"},I("h1",{},"\u65B9\u584A\u4E16\u754C\u50B3\u8AAA"),y.map(b=>I("p",{},b)),I("button",{class:"btn big",onclick:pe},"\u7E7C\u7E8C\u5192\u96AA"))))}function g_(l){u.riddleBusy||(u.riddleBusy=!0,di(),document.pointerLockElement&&document.exitPointerLock(),u.overlay="ask",Za(Tt.ov,{ids:yi().slice(0,20),types:["en2zh","zh2en","zh2en-type","phrase-fill"],title:"\u82F1\u6587\u5716\u66F8\u9928\u7684\u9580\uFF1A\u7B54\u5C0D\u5C31\u6703\u6253\u958B",okText:"\u7B54\u5C0D\u4E86\uFF01\u9580\u6162\u6162\u6253\u958B\u4E86",onDone:y=>{if(u.overlay=null,u.riddleBusy=!1,!y){y===!1&&Rt("\u9580\u9084\u9396\u8457\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01");return}for(let b=-2;b<=2;b++){let w=m.get(vt.get(l.x,l.y+b,l.z));w&&w.interact==="riddle"&&vt.set(l.x,l.y+b,l.z,0)}A("library"),u.dirtyMeta=!0,dn("door")}}))}function y_(){if(!C.stats.village&&e==="overworld"){for(let l of L.villages.around(u.p.x-30,u.p.z-30,u.p.x+30,u.p.z+30))if(Math.hypot(l.x-u.p.x,l.z-u.p.z)<22){A("village");break}}for(let l of Pd(G,d,et,lr())){if(u.dirtyMeta=!0,l.kind==="tut"){dn("pickup"),G.tut.done&&Rt("\u65B0\u624B\u6559\u5B78\u5B8C\u6210\u4E86\uFF01\u63A5\u4E0B\u4F86\u770B\u300C\u624B\u518A\u300D\u7684\u4E3B\u7DDA");continue}let y=t.coins?l.q.coins|0:0;y&&(fi(E,y),X()),Rt((l.kind==="main"?"\u4E3B\u7DDA\u5B8C\u6210\uFF1A"+l.q.title:"\u4ECA\u65E5\u4EFB\u52D9\u5B8C\u6210\uFF1A"+l.q.text)+(y?`\u3000+${y} \u91D1\u5E63`:""))}Eh()}function x_(l){if(l==="lair")return e==="shadow"?{x:Qi.x+.5,z:Qi.z+.5}:null;if(e!=="overworld")return null;if(l==="stele"&&re.stele)return{x:re.stele.x+.5,z:re.stele.z+.5};if(l==="portal"&&re.portal)return{x:re.portal.x+.5,z:re.portal.z+.5};if(l==="village"){if(!u.vilHint||Date.now()-u.vilHint.t>3e3){let y=null,b=1/0;for(let w of L.villages.around(u.p.x-400,u.p.z-400,u.p.x+400,u.p.z+400)){let P=Math.hypot(w.x-u.p.x,w.z-u.p.z);P<b&&(b=P,y=w)}u.vilHint={t:Date.now(),v:y}}return u.vilHint.v?{x:u.vilHint.v.x,z:u.vilHint.v.z}:null}return null}let Im="";function Eh(l){let y=!G.tut.done&&d.tutorial[G.tut.step],b=Id(G,d),w=y||b,P=y?G.tut.step+(u.touch?"t":"d"):"";if((l||P!==Im)&&(Im=P,Tt.tut.hidden=!y,Tt.tut.innerHTML="",y&&Tt.tut.append(I("b",{},`\u65B0\u624B\u6559\u5B78 ${G.tut.step+1}/${d.tutorial.length}`),I("span",{},y.text),I("small",{},u.touch?y.touch:y.desk),I("button",{class:"link",onclick:()=>{Ru(G,d),u.dirtyMeta=!0,Eh(!0)}},"\u8DF3\u904E\u6559\u5B78"))),Tt.obj.hidden=!w||!u.started,!w)return;u.objTarget=x_(w.hint),Tt.objArrow.hidden=!u.objTarget;let H=u.objTarget?Math.round(Math.hypot(u.objTarget.x-u.p.x,u.objTarget.z-u.p.z)):0;Tt.objText.textContent=(y?"":"\u4E3B\u7DDA\uFF1A")+(y?y.text:b.text)+(u.objTarget&&H>4?`\uFF08\u7D04 ${H} \u683C\uFF09`:"")}function __(){let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=I("div",{class:"quest-list"});d.main.forEach((w,P)=>y.append(I("div",{class:"quest-item"+(P<G.main?" done":P===G.main?" cur":"")},I("b",{},(P<G.main?"\u2713 ":"")+w.title),I("small",{},w.text+(w.coins&&t.coins?`\u3000\u734E\u52F5 ${w.coins} \u91D1\u5E63`:"")))));let b=I("div",{class:"quest-list"});(G.daily?G.daily.picks:[]).forEach(w=>{let P=d.daily.find(Z=>Z.id===w),H=G.daily.done.includes(w);b.append(I("div",{class:"quest-item"+(H?" done":" cur")},I("b",{},(H?"\u2713 ":"")+P.text),I("small",{},`${H?P.need:Ld(G,d,et,w)} / ${P.need}`+(P.coins&&t.coins?`\u3000\u734E\u52F5 ${P.coins} \u91D1\u5E63`:""))))}),l.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},"\u5192\u96AA\u624B\u518A"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:pe},"\xD7")),I("h3",{},"\u4ECA\u65E5\u4EFB\u52D9\uFF08\u6BCF\u5929\u63DB 3 \u500B\uFF09"),b,I("h3",{},`\u4E3B\u7DDA\u3000${Math.min(G.main,d.main.length)} / ${d.main.length}`),y,I("p",{class:"muted"},G.tut.done?"\u65B0\u624B\u6559\u5B78\u53EF\u4EE5\u5728\u300C\u8A2D\u5B9A\u300D\u91CD\u65B0\u770B\u3002":`\u65B0\u624B\u6559\u5B78\u9032\u884C\u4E2D\uFF1A\u7B2C ${G.tut.step+1} \u6B65`))),setTimeout(()=>{let w=l.querySelector(".quest-item.cur");w&&w.scrollIntoView&&w.scrollIntoView({block:"nearest"})},0)}function Pm(){ah||!Wt.requestPointerLock||Wt.requestPointerLock()}addEventListener("keydown",l=>{if(l.target&&l.target.tagName==="INPUT")return;let y=l.key.toLowerCase();if(y==="e"){u.overlay==="inv"?pe():!u.overlay&&an("inv"),l.preventDefault();return}if(u.overlay!=="dead"&&!(u.overlay==="ask"||u.overlay==="quest")){if(y==="escape"&&$.run&&!u.overlay){Br();return}if(y==="escape"&&u.overlay){u.overlay==="quiz"?(Tt.ov.hidden=!0,Tt.ov.innerHTML="",u.overlay=null):pe();return}if(!u.overlay){if(y==="shift"&&u.ride){Vo();return}u.keys[y]=!0,l.code==="Space"&&(u.keys[" "]=!0,l.preventDefault()),y>="1"&&y<="9"&&(u.sel=+y-1,It()),y==="f"&&Ti(),y==="v"&&kn(),y==="m"&&an("map"),y==="k"&&an("ach"),y==="j"&&an("quests")}}}),addEventListener("keyup",l=>{u.keys[l.key.toLowerCase()]=!1,l.code==="Space"&&(u.keys[" "]=!1)}),addEventListener("blur",()=>{u.keys={},di()}),Wt.addEventListener("mousedown",l=>{if(!(u.touch||u.overlay)){if(document.pointerLockElement!==Wt){Pm();return}if(l.button===0){let y=ns("center");if(y){Fi(y);return}u.mining.active=!0,u.mining.src="center"}if(l.button===2){let y=ns("center");if(y&&y.kind==="vehicle"){hh(y.veh);return}if(y&&y.kind==="robot"){zr();return}if(Ho("bow")){ll();return}kr(_i("center")),u.placeRepeat=.3,u.rightHeld=!0}}}),addEventListener("mouseup",l=>{l.button===0&&di(),l.button===2&&(u.rightHeld=!1,u.charge&&cl("center"))}),Wt.addEventListener("contextmenu",l=>l.preventDefault()),addEventListener("mousemove",l=>{document.pointerLockElement===Wt&&(u.yaw-=l.movementX*.0024,u.pitch=Math.max(-1.55,Math.min(1.55,u.pitch-l.movementY*.0024*(u.invert?-1:1))))}),addEventListener("wheel",l=>{u.overlay||u.touch||(u.sel=(u.sel+(l.deltaY>0?1:8))%9,It())},{passive:!0}),document.addEventListener("pointerlockchange",()=>{Tt.root.classList.toggle("locked",document.pointerLockElement===Wt)});let qo=new Map;function v_(l){u.touch!==l&&(u.touch=l,Tt.root.classList.toggle("touch",l),document.body.classList.toggle("is-touch",l))}Tt.root.classList.toggle("touch",u.touch),document.body.classList.toggle("is-touch",u.touch),Wt.addEventListener("pointerdown",l=>{if(l.pointerType!=="touch"||(v_(!0),u.overlay))return;if(l.preventDefault(),(document.body.classList.contains("lefty")?l.clientX>innerWidth*.6:l.clientX<innerWidth*.4)&&l.clientY>innerHeight*.35&&!u.joy.active){u.joy={x:0,y:0,active:!0,id:l.pointerId,ox:l.clientX,oy:l.clientY},Tt.joy.style.transform=`translate(${l.clientX-60}px, ${l.clientY-60}px)`,Tt.joy.hidden=!1,Tt.knob.style.transform="translate(0px,0px)",qo.set(l.pointerId,{kind:"joy"});return}let y={kind:"look",x:l.clientX,y:l.clientY,sx:l.clientX,sy:l.clientY,t0:performance.now(),drag:!1,hold:!1,bow:Ho("bow")};y.timer=setTimeout(()=>{if(y.drag)return;if(y.bow){y.charging=ll(y.t0);return}let b=ns("screen",y.x,y.y);if(b&&b.kind==="vehicle"){fh(b.veh),y.vehHit=!0;return}y.hold=!0,u.mining.active=!0,u.mining.src="screen",u.mining.sx=y.x,u.mining.sy=y.y},280),qo.set(l.pointerId,y),u.touchPress=y},{passive:!1}),addEventListener("pointermove",l=>{let y=qo.get(l.pointerId);if(!y)return;if(y.kind==="joy"){let P=l.clientX-u.joy.ox,H=l.clientY-u.joy.oy,Z=Math.hypot(P,H),mt=55;Z>mt&&(P*=mt/Z,H*=mt/Z),u.joy.x=P/mt,u.joy.y=H/mt,Tt.knob.style.transform=`translate(${P}px,${H}px)`;return}let b=l.clientX-y.x,w=l.clientY-y.y;y.x=l.clientX,y.y=l.clientY,!y.drag&&!y.charging&&Math.hypot(y.x-y.sx,y.y-y.sy)>12&&(y.drag=!0,clearTimeout(y.timer),y.hold&&(di(),y.hold=!1)),y.drag?(u.yaw-=b*.0055,u.pitch=Math.max(-1.55,Math.min(1.55,u.pitch-w*.0055*(u.invert?-1:1)))):y.hold&&(u.mining.sx=y.x,u.mining.sy=y.y)});let Lm=l=>{let y=qo.get(l.pointerId);if(y){if(qo.delete(l.pointerId),u.touchPress===y&&(u.touchPress=null),y.kind==="joy"){u.joy={x:0,y:0,active:!1},Tt.joy.hidden=!0;return}if(clearTimeout(y.timer),y.hold)di();else if(y.charging)cl("screen",y.x,y.y);else if(!y.drag&&performance.now()-y.t0<280&&!u.overlay&&D.slots[u.sel]&&D.slots[u.sel].id==="bow")kr(_i("screen",y.x,y.y));else if(!y.drag&&performance.now()-y.t0<280&&!u.overlay){let b=ns("screen",y.x,y.y);b&&b.kind==="vehicle"?hh(b.veh):b?Fi(b):kr(_i("screen",y.x,y.y))}}};addEventListener("pointerup",Lm),addEventListener("pointercancel",Lm);let Dm=(l,y,b)=>{l.addEventListener("pointerdown",w=>{w.preventDefault(),w.stopPropagation(),y()}),l.addEventListener("pointerup",b),l.addEventListener("pointercancel",b),l.addEventListener("pointerleave",b)};Dm(Tt.bJump,()=>{u.jumpHeld=!0},()=>{u.jumpHeld=!1}),Dm(Tt.bDown,()=>{u.downHeld=!0},()=>{u.downHeld=!1}),Tt.bFly.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),Ti()}),Tt.bPlace.addEventListener("pointerdown",l=>{if(l.preventDefault(),l.stopPropagation(),Ho("bow")){ll();return}kr(_i("center"))}),["pointerup","pointercancel","pointerleave"].forEach(l=>Tt.bPlace.addEventListener(l,()=>{u.charge&&cl("center")})),document.addEventListener("touchmove",l=>{l.target.closest(".scroll, .panel")||l.preventDefault()},{passive:!1}),["gesturestart","gesturechange","dblclick"].forEach(l=>document.addEventListener(l,y=>y.preventDefault(),{passive:!1})),Tt.start.hidden=!1,Tt.go.onclick=()=>{Tt.start.hidden=!0,u.started=!0,u.paused=!1,Tt.root.classList.add("started"),xr(),u.touch||Pm()};async function cn(l){if(u.resetting)return;u.ride&&u.ride.veh&&(u.ride.veh.p={x:u.p.x,y:u.p.y,z:u.p.z},u.ride.veh.yaw=u.ride.yaw);let y={hw_meta:{v:1,seed:O,time:u.time,build:rh},hw_player:{dims:Object.assign({},u.dimPos,{[e]:{x:u.p.x,y:u.p.y,z:u.p.z,yaw:u.yaw}}),x:u.p.x,y:u.p.y,z:u.p.z,yaw:u.yaw,pitch:u.pitch,fly:u.fly,sel:u.sel,hp:_t.hp,bed:u.bed,armor:u.armor,armorDur:u.armorDur,horse:u.horseMob&&!u.horseMob.gone?{x:u.horseMob.p.x,y:u.horseMob.p.y,z:u.horseMob.p.z,saddled:!!u.horseMob.saddled}:u.horse,pets:kp(Oe.list).concat(u.petsPending).slice(0,Dr)},hw_inventory:Ha(D),hw_coins:ay(E),[i("hw_furnaces")]:tt,[i("hw_chests")]:Object.fromEntries(Object.entries(gt).map(([b,w])=>[b,Ha(w)])),[i("hw_crops")]:Dt,hw_quests:ot,hw_portal_claimed:ht.slice(-200),hw_ach:C,hw_story:G,[i("hw_vehicles")]:u.vehicles.map(b=>({kind:b.kind,x:b.p.x,y:b.p.y,z:b.p.z,yaw:b.yaw,wy:b.y,st:b.st?{x:b.st.x,y:b.st.y,z:b.st.z,shape:b.st.shape,from:b.st.from,s:b.st.s}:null}))};Object.assign(y,Vx()),lt.dirty&&(l||Date.now()-(u.mapSavedAt||0)>3e4)&&(y[i("hw_map")]=lt.serialize(),u.mapSavedAt=Date.now());for(let b of u.dirty){let w=N.get(b);w&&(y[s+b]=kd(w))}u.dirty.clear(),u.dirtyMeta=!1;try{await Pu(y),u.lastSave=Date.now()}catch(b){console.warn("save failed",b),!u.quotaWarned&&b&&(b.name==="QuotaExceededError"||/quota/i.test(b.message||""))&&(u.quotaWarned=!0,Rt("\u5B58\u6A94\u7A7A\u9593\u4E0D\u5920\u4E86\uFF01\u8ACB\u5230\u300C\u8A2D\u5B9A\u300D\u532F\u51FA\u4E16\u754C\u5099\u4EFD\uFF0C\u6216\u8ACB\u5927\u4EBA\u6E05\u4E00\u4E0B\u700F\u89BD\u5668\u7A7A\u9593"))}}setInterval(()=>{u.started&&cn()},8e3),document.addEventListener("visibilitychange",()=>{document.hidden&&u.started&&cn(!0),document.hidden||Oo()}),addEventListener("storage",l=>{l.key===es.default.KEY&&Oo()}),addEventListener("pagehide",()=>{u.started&&cn(!0)}),u.stats={mined:0,placed:0};function Nm(){let l=innerWidth,y=innerHeight;he.setSize(l,y,!1),ft.aspect=l/y,ft.updateProjectionMatrix()}addEventListener("resize",Nm),Nm(),X(),It(),B(),xn(),t.creative&&(Us("#coinpill").hidden=!0,Us("#modebadge").hidden=!1,Tt.btnShop.hidden=!0,Tt.hearts.hidden=!0),(Array.isArray(T.vehs)?T.vehs:[]).forEach(l=>{l&&(l.kind==="boat"||l.kind==="minecart"&&l.st)&&uh(l.kind,l,l.yaw||0,l.kind==="boat"?{y:l.wy}:{st:Object.assign({v:0,lastIn:0},l.st)})}),F(),setInterval(F,6e4),se(),e==="shadow"&&(A("shadow"),setTimeout(()=>Rt("\u9019\u88E1\u662F\u6697\u5F71\u754C\uFF01\u932F\u984C\u9B54\u9F8D\u5728\u524D\u9762\u7684\u5E73\u53F0\u4E0A\uFF1B\u56DE\u5BB6\u8D70\u9032\u5F8C\u9762\u7684\u50B3\u9001\u9580"),600)),addEventListener("pageshow",l=>{l.persisted&&se(),Oo()}),Fo(),lm(),Oo();let Um=performance.now(),hl=0,Th=0,b_=new Pe("#EFEBDD"),M_=new Pe("#22302F"),S_=new Pe("#E6B48C");function km(l){requestAnimationFrame(km);let y=(l-Um)/1e3;Um=l;let b=Math.min(.05,y);u.frames.push(y*1e3),u.frames.length>4e3&&u.frames.shift(),vt.update(u.p.x,u.p.z);let w=vt.ready(u.p.x,u.p.z);if(u.auto&&T_(b),u.started&&!u.overlay&&w&&A_(b),u.started&&w&&!u.travelling){let Ce=m.get(vt.get(u.p.x,u.p.y+.2,u.p.z));Ce&&Ce.interact==="shadow_portal"?!u.portalLock&&t.portals&&(u.portalT=(u.portalT||0)+b,u.portalT>1&&h_(e==="shadow"?"overworld":"shadow")):(u.portalLock=!1,u.portalT=0)}u.started&&!u.dead&&Sp(_t,b)&&(B(),u.dirtyMeta=!0),u.time=(u.time+b/sA)%1;let P=u.time*Math.PI*2,H=Math.sin(P),Z=e==="shadow"?.42:Math.min(1,Math.max(0,(H+.12)/.42));wt.copy(M_).lerp(b_,Z);let mt=Math.max(0,1-Math.abs(H)/.3)*(Z>.05?1:.4);if(wt.lerp(S_,mt*.55),e==="shadow"&&wt.set("#1C2620"),!(t.creative&&Wn("hw_weather","on")==="off")?hp(u.weather,b):u.weather.level=0,u.ambT=(u.ambT||0)+b,u.ambT>1){u.ambT=0;let Ce=Math.floor(u.p.x),Xt=Math.floor(u.p.z),be=!1;for(let en=2;en<14&&!be;en++)m.flat.opaque[vt.get(Ce,Math.floor(u.p.y)+en,Xt)]&&(be=!0);u.underground=be&&u.p.y<L.height(Ce,Xt)-4,u.biome=L.biomeOf(Ce,Xt),u.biome==="snowfield"&&e==="overworld"&&!C.stats.snowfield&&(A("snowfield"),Rt("\u4F86\u5230\u96EA\u539F\u4E86\uFF01\u51B0\u4E0A\u6ED1\u6ED1\u7684\uFF0C\u5C0F\u5FC3\u8D70"));let Qe=lp({day:Z,underground:u.underground});Qe!==u.musicScene&&(u.musicScene=Qe,rp(cp[Qe]))}let bt=u.underground||e==="shadow"?null:fp(u.biome,u.weather),Kt=bt?u.weather.level:0;Kt&&wt.lerp(u.rainSky||(u.rainSky=new Pe("#8E9590")),.45*Kt),ee(b,ft.position,bt),op(bt==="rain"?Kt:0),cr(u.overlay==="quiz"||u.overlay==="ask"||u.overlay==="quest"),ue.uniforms.uDay.value=Z*(1-.3*Kt),ue.uniforms.uFog.value.set(...w_(wt));let we=mr();u.eyeOff*=Math.pow(5e-4,b);let Te=jn();if(u.view==="tp"){let Ce=Eo(we,{x:-Te.x,y:-Te.y,z:-Te.z},4,ni,be=>m.flat.opaque[be]===1),Xt=Ce?Math.max(.4,Ce.dist-.25):4;ft.position.set(we.x-Te.x*Xt,we.y-Te.y*Xt,we.z-Te.z*Xt)}else ft.position.set(we.x,we.y,we.z);ft.rotation.set(u.pitch,u.yaw,0);let Fe=ft.far*.8;if(rn.position.set(ft.position.x+Math.cos(P)*Fe,ft.position.y+Math.sin(P)*Fe,ft.position.z+.25*Fe),rn.scale.setScalar(Fe*.14),We.position.set(ft.position.x-Math.cos(P)*Fe,ft.position.y-Math.sin(P)*Fe,ft.position.z-.25*Fe),We.scale.setScalar(Fe*.1),rn.visible=We.visible=e!=="shadow",fe.visible=u.view==="tp",fe.visible){fe.position.set(u.p.x,u.p.y+(u.ride?Ux[u.ride.kind]:0),u.p.z),fe.rotation.y=u.yaw;let Ce=Math.hypot(u.v.x,u.v.z),Xt=Math.sin(l/120)*Math.min(1,Ce/4)*.7;ne.rotation.x=Xt,_e.rotation.x=-Xt,Me.rotation.x=-Xt,Le.rotation.x=Xt;let be=.35+.65*Z;fe.children.forEach(Qe=>Qe.material.color.copy(Qe.userData.base).multiplyScalar(be))}for(let Ce in Q)Q[Ce].color.setScalar(.4+.6*Z);xm.color.setScalar(.5+.5*Z);for(let Ce in Uo)Uo[Ce].color.copy(Uo[Ce].userData.base).multiplyScalar(.35+.65*Z);u.ride&&u.ride.obj&&(u.ride.obj.position.set(u.p.x,u.p.y,u.p.z),u.ride.obj.rotation.y=u.ride.yaw,u.ride.obj.rotation.x=u.ride.pitch||0);let Ye=u.started&&!u.overlay?u.mining.active&&u.mining.src==="screen"?_i("screen",u.mining.sx,u.mining.sy):_i("center"):null;if(Ye){ke.visible=!0;let Ce=ch(Ye.n);if(Ce){let Xt=1,be=1,Qe=1,en=0,Vn=0,qn=0;for(let Ss of Ce)Xt=Math.min(Xt,Ss[0]),be=Math.min(be,Ss[1]),Qe=Math.min(Qe,Ss[2]),en=Math.max(en,Ss[3]),Vn=Math.max(Vn,Ss[4]),qn=Math.max(qn,Ss[5]);ke.scale.set(en-Xt,Vn-be,qn-Qe),ke.position.set(Ye.x+(Xt+en)/2,Ye.y+(be+Vn)/2,Ye.z+(Qe+qn)/2)}else ke.scale.set(1,1,1),ke.position.set(Ye.x+.5,Ye.y+.5,Ye.z+.5)}else ke.visible=!1;let wn=u.touchPress;if(Kx(!u.started||u.overlay||u.mining.active?null:u.touch?wn&&!wn.drag&&!wn.hold?_i("screen",wn.x,wn.y):null:Ye),u.mining.active&&Ye){let Ce=Ye.x+","+Ye.y+","+Ye.z;Ce!==u.mining.k&&(u.mining.k=Ce,u.mining.t=0),u.mining.t+=b;let Xt=t.creative?m.get(Ye.n).hardness<0?1/0:t.breakTime:Po(m.get(Ye.n),am()).time;if(Xt===1/0)Ee.visible=!1,u.mining.warned||(Rt(m.name(Ye.n)+"\u6316\u4E0D\u52D5"),u.mining.warned=!0);else{u.mining.tick=(u.mining.tick||0)+b,u.mining.tick>.25&&(u.mining.tick=0,dn("hit",hr(m.get(Ye.n))));let be=u.mining.t/Xt;Ee.visible=!0,Ee.position.copy(ke.position),Ee.scale.copy(ke.scale),Ee.material.map=Se[Math.min(3,Math.floor(be*4))],be>=1&&(zx(Ye),u.mining.k="",u.mining.t=0,Ee.visible=!1)}}else Ee.visible=!1,u.mining.active||(u.mining.warned=!1);if(u.rightHeld&&!u.overlay&&(u.placeRepeat-=b,u.placeRepeat<=0&&(kr(_i("center")),u.placeRepeat=.25)),u.charge)if(u.overlay||!Ho("bow"))Sm();else{let Ce=Gu((performance.now()-u.charge.t0)/1e3);Tt.chargeBar.style.width=Math.round(Ce*100)+"%",Tt.charge.classList.toggle("full",Ce>=Hu)}if(E_(b),r_(u.overlay?0:b),Zx(b,Z),u.fish){let Ce=gd(u.fish,b),Xt=D.slots[u.sel];!Xt||Xt.id!=="fishing_rod"||Math.hypot(u.p.x-u.fish.at.x,u.p.z-u.fish.at.z)>16?vh():(Ce==="bite"?(Rt("\u9B5A\u4E0A\u9264\u4E86\uFF01\u5FEB\u9EDE\u4E00\u4E0B\uFF01"),dn("pickup")):Ce==="escape"&&Rt("\u9B5A\u6E9C\u8D70\u4E86\uFF0C\u518D\u7B49\u7B49\u770B"),_h.position.set(u.fish.at.x,u.fish.at.y-.05+(u.fish.phase==="bite"?-.18:Math.sin(l/400)*.03),u.fish.at.z))}if(u.netT=(u.netT||0)+b,u.netT>.25&&(u.netT=0,it.sendState({x:u.p.x,y:u.p.y,z:u.p.z,yaw:u.yaw,dim:e,ride:u.ride?u.ride.kind:null})),u.started){u.lookAcc=(u.lookAcc||0)+Math.min(1,Math.abs(u.yaw-(u.lastYaw??u.yaw))+Math.abs(u.pitch-(u.lastPitch??u.pitch))),u.lastYaw=u.yaw,u.lastPitch=u.pitch;let Ce=Math.hypot(u.p.x-(u.lastPx??u.p.x),u.p.z-(u.lastPz??u.p.z));Ce<2&&(u.walkAcc=(u.walkAcc||0)+Ce),u.lastPx=u.p.x,u.lastPz=u.p.z,u.storyT=(u.storyT||0)+b,u.storyT>.5&&(u.storyT=0,y_())}if(u.objTarget&&!Tt.objArrow.hidden){let Ce=u.objTarget,Xt=Math.atan2(-(Ce.x-u.p.x),-(Ce.z-u.p.z))-u.yaw;Tt.objArrow.style.transform="rotate("+-Xt+"rad)"}if(u.started&&!document.hidden&&!u.dead&&(u.playT=(u.playT||0)+b,u.playT>1800&&(u.playT=0,Tt.rest.hidden=!1,dn("pickup"))),u.mapT=(u.mapT||0)+b,u.mapT>.3&&(u.mapT=0,lt.scan(vt,u.mapDirty),ul&&c_()),u.cropT=(u.cropT||0)+b,u.cropT>2){u.cropT=0;let Ce=Date.now();for(let Xt in Dt){let[be,Qe,en]=Xt.split(",").map(Number);if(!vt.ready(be,en))continue;let Vn=m.get(vt.get(be,Qe,en));if(!Vn||!Vn.crop){delete Dt[Xt];continue}let qn=Yd(Dt[Xt].t,Ce,Dt[Xt].wet);qn>(Vn.stage|0)&&(vt.set(be,Qe,en,m.num("wheat_"+qn)),u.dirtyMeta=!0)}}dr(u.overlay?0:b,Z,l),f_(u.overlay?0:b);for(let Ce in tt){let Xt=tt[Ce];Xt.jobs.length&&(gp(Xt,b),u.dirtyMeta=!0,u.overlay==="furnace"&&Ce===ii&&(u.furnUi=(u.furnUi||0)+b)>.5&&(u.furnUi=0,tn()))}he.render(pt,ft),hl+=y,Th++,hl>.5&&(Tt.dbg&&(Tt.dbg.textContent=`${Math.round(Th/hl)} fps \xB7 \u5340\u584A ${vt.stats.loaded} \xB7 ${zg[L.biomeOf(Math.floor(u.p.x),Math.floor(u.p.z))]} \xB7 ${u.p.x.toFixed(1)}, ${u.p.y.toFixed(1)}, ${u.p.z.toFixed(1)}`),hl=0,Th=0),!w&&u.started?Tt.loading.hidden=!1:Tt.loading.hidden=!0}function w_(l){let y=l.getHexString();return[parseInt(y.slice(0,2),16)/255,parseInt(y.slice(2,4),16)/255,parseInt(y.slice(4,6),16)/255]}function A_(l){let y=u.keys,b=(y.d?1:0)-(y.a?1:0),w=(y.w?1:0)-(y.s?1:0);u.joy.active&&(b=u.joy.x,w=-u.joy.y);let P=Math.min(1,Math.hypot(b,w));if(P>0){let qn=Math.hypot(b,w);b=b/qn*P,w=w/qn*P}let H=-Math.sin(u.yaw),Z=-Math.cos(u.yaw),mt=Math.cos(u.yaw),ct=-Math.sin(u.yaw);if(u.ride&&u.ride.kind!=="horse"){e_(l,b,w,H,Z,mt,ct);return}let bt=y.control||!u.fly&&y.shift||u.joy.active&&P>.92,Kt=ni(u.p.x,u.p.y+.1,u.p.z),we=ni(u.p.x,u.p.y+1,u.p.z),Te=m.flat.liquid[Kt]===1||m.flat.liquid[we]===1,Fe=!u.fly&&(m.flat.climb[Kt]===2||m.flat.climb[we]===2);Fe!==!!u.climbing&&(u.climbing=Fe,Tt.root.classList.toggle("climbing",Fe));let Ye=u.fly?10:u.ride?8.5:Te?2.6:bt?6.2:4.3,wn=(H*w+mt*b)*Ye,Ce=(Z*w+ct*b)*Ye,Xt=y[" "]||u.jumpHeld,be=u.fly&&y.shift||u.downHeld;if(u.fly)u.v.x=wn,u.v.z=Ce,u.v.y=((Xt?1:0)-(be?1:0))*8;else{let qn=u.onGround?ni(u.p.x,u.p.y-.05,u.p.z)===Nt&&!u.ride?2:14:5,Ss=1-Math.exp(-qn*l);if(u.v.x+=(wn-u.v.x)*Ss,u.v.z+=(Ce-u.v.z)*Ss,Te)u.v.y-=9*l,u.v.y<-3&&(u.v.y=-3),Xt&&(u.v.y=3.4);else if(m.flat.climb[Kt]||m.flat.climb[we]){let Rh=Fe,R_=be||Rh&&y.shift;u.v.y=Xt||!Rh&&w>.1?3.2:R_?-3:Rh?0:Math.max(u.v.y-28*l,-1.5),u.fallTop=u.p.y}else u.v.y-=28*l,u.v.y<-40&&(u.v.y=-40),Xt&&u.onGround&&(u.v.y=u.ride?10.5:8.6,u.onGround=!1)}let Qe=u.onGround,en=vu(u.p,u.v,l,Zt,{canStep:!u.fly,grounded:u.onGround});if(u.onGround=en.onGround,en.stepped&&(u.eyeOff-=en.stepped),u.fallTop==null||u.fly||Te||u.onGround&&Qe?u.fallTop=u.p.y:u.onGround||(u.fallTop=Math.max(u.fallTop,u.p.y)),u.onGround&&!Qe){let qn=bp(u.fallTop-u.p.y,{water:Te,flying:u.fly});qn&&(xt(qn),Rt("\u54CE\u5440\uFF0C\u6454\u4E86\u4E00\u4E0B")),u.fallTop=u.p.y}let Vn=Math.hypot(u.v.x,u.v.z);u.onGround&&!u.fly&&Vn>1&&(u.stepT=(u.stepT||0)+l*Vn,u.stepT>1.8&&(u.stepT=0,dn("step",hr(m.get(ni(u.p.x,u.p.y-.5,u.p.z)))))),u.p.y<-20&&(u.p={x:re.x,y:re.y+1,z:re.z},u.v={x:0,y:0,z:0},u.fallTop=u.p.y)}function E_(l){let y=u.p.x,b=u.p.y+.9,w=u.p.z;for(let P=u.drops.length-1;P>=0;P--){let H=u.drops[P];H.age+=l;let Z=y-H.p.x,mt=b-H.p.y,ct=w-H.p.z,bt=Math.hypot(Z,mt,ct);if(bt<1.5&&H.age>.25&&Mn(D,H.id,1,x)===0){pt.remove(H.s),u.drops.splice(P,1),u.dirtyMeta=!0,It(),dn("pickup");continue}if(bt<4.5&&H.age>.25?(H.v.x=Z/bt*6,H.v.y=mt/bt*6,H.v.z=ct/bt*6,H.p.x+=H.v.x*l,H.p.y+=H.v.y*l,H.p.z+=H.v.z*l):(H.v.y-=18*l,H.v.x*=.9,H.v.z*=.9,vu(H.p,H.v,l,Zt,{w:.25,h:.25})),H.age>300){pt.remove(H.s),u.drops.splice(P,1);continue}H.s.position.set(H.p.x,H.p.y+.2+Math.sin(H.age*3)*.06,H.p.z)}}u.auto=lh.get("auto")==="walk";let Fm=0;function T_(l){u.started||Tt.go.click(),Fm+=l,u.keys.w=!0,u.keys[" "]=Fm%1.6<.15,u.yaw+=l*.08}window.HW={build:rh,TEST:ah,G:u,reg:m,inv:D,wallet:E,world:vt,Inv:Ga,Aud:ap,Amb:dp,chests:gt,crops:Dt,Farm:ip,clickSlot:on,MODE:n,RULE:t,switchMode:Bn,questState:ot,tradesJson:p,spawnVillagers:ks,terr:L,claimPortalRewards:se,portals:j,claimedIds:ht,mobS:Oe,mobDefs:ae,spawnMob:ki,hitMob:Fi,mobAt:ns,surfaceY:En,health:_t,hurt:xt,Health:Ep,furnaces:tt,Smelt:_p,smeltList:zt,recipes:_,craftCtx:qt,breakInfo:Po,start(){Tt.go.click()},state(){return{pos:{...u.p},coins:E.coins,inv:Ha(D),loaded:vt.stats.loaded,stats:{...u.stats},overlay:u.overlay,fly:u.fly}},lookAt(l,y,b){let w=mr(),P=l-w.x,H=y-w.y,Z=b-w.z;u.yaw=Math.atan2(-P,-Z),u.pitch=Math.atan2(H,Math.hypot(P,Z))},target(){let l=_i("center");return l&&{x:l.x,y:l.y,z:l.z,n:l.n,face:l.face}},mine(l){l?(u.mining.active=!0,u.mining.src="center"):di()},use(){return kr(_i("center"))},key(l,y){u.keys[l]=y},robot:{RB:$,RW:ss,Robot:Qp,grant:Oo,RWO:ko,stepS:dh,place:um,open:zr,run:mm,stop:Br,recall:pm,come:gh,step:gm,next:()=>{$.run&&zo()},give:fm,takeAll:dm,spawn(l,y,b,w=0){$.out={x:l,y,z:b,d:w},Fo()},state:()=>({given:$.given,out:$.out&&{...$.out},r:$.r&&{...$.r},bag:eh($.bag),size:$.bag.slots.length,name:$.name,running:!!$.run,actions:$.run?$.run.m.state.actions:0,model:!!$.obj,flag:$.flag&&[...$.flag],panel:!!$.panel,hud:!$.hud.hidden,caps:{...Xn.caps},stepping:!!($.run&&$.run.step),bubble:$.obj&&$.obj.userData.say?$.obj.userData.say.userData.text:null,hat:!!($.obj&&$.obj.userData.hat),call:!$.call.hidden})},books:Os,booksJson:g,shootArrow:bh,Arch:Pp,Pets:Op,petClick:bm,startCharge:ll,releaseCharge:cl,achDefs:U,buildsJson:v,Build:Gp,acceptBuild:Em,buildDone:Rm,buildHere:Tm,buildCells:Am,areaBox:yr,open:an,close:pe,save:cn,spawn:re,dismount:Vo,Rail:pd,ach:C,mapv:lt,Fish:_d,bump:A,bank:Y,net:it,backupData:si,applyPrefs:nt,story:G,Story:Dd,QJ:d,DIM:e,bossDamage:Cm,Shadow:Sd,hitVehicle:fh,rideVehicle:hh,ghostState:()=>({visible:Vr.visible,sy:yh[0].scale.y,two:yh[1].visible}),perf(){return{frames:u.frames.slice(),meshMs:vt.stats.meshMs.slice(),genMs:vt.stats.genMs.slice(),loaded:vt.stats.loaded}},resetPerf(){u.frames.length=0,vt.stats.meshMs.length=0,vt.stats.genMs.length=0},info:()=>({calls:he.info.render.calls,tris:he.info.render.triangles,geos:he.info.memory.geometries,objs:pt.children.length}),ready:()=>vt.ready(u.p.x,u.p.z)},requestAnimationFrame(km)}function uA(){let n=Us("#ui"),t=e=>n.querySelector(e);return lh.get("debug")!==null&&(t("#dbg").hidden=!1),{root:n,coins:t("#coins"),armor:t("#armorhud"),hearts:t("#hearts"),flash:Us("#hurt"),hotbar:t("#hotbar"),selName:t("#selname"),ov:Us("#ov"),toasts:t("#toasts"),btnInv:t("#b-inv"),btnSnd:t("#b-snd"),btnShop:t("#b-shop"),btnSet:t("#b-set"),btnView:t("#b-view"),bRide:t("#b-ride"),bMap:t("#b-map"),bAch:t("#b-ach"),mini:t("#minimap"),bossbar:t("#bossbar"),bossName:t("#bossname"),bossHp:t("#bosshp"),obj:t("#objective"),rest:t("#restcard"),restOk:t("#restok"),learnPill:t("#learnpill"),learnCnt:t("#learncnt"),learnBar:t("#learnbar"),objArrow:t("#objarrow"),objText:t("#objtext"),tut:t("#tutorial"),bQuest:t("#b-quest"),charge:t("#charge"),chargeBar:t("#chargebar"),bc:t("#buildcard"),bcEn:t("#bc-en"),bcZh:t("#bc-zh"),bcRes:t("#bc-res"),bcSay:t("#bc-say"),bcZhb:t("#bc-zhb"),bcHere:t("#bc-here"),bcDone:t("#bc-done"),joy:t("#joy"),knob:t("#knob"),bJump:t("#b-jump"),bFly:t("#b-fly"),bPlace:t("#b-place"),bDown:t("#b-down"),start:Us("#start"),go:Us("#go"),dbg:t("#dbg").hidden?null:t("#dbg"),loading:t("#loading")}}cA().catch(n=>{console.error(n);let t=document.getElementById("err");t&&(t.hidden=!1,t.textContent="\u8F09\u5165\u5931\u6557\uFF1A"+n.message)});})();
