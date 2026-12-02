(()=>{var x_=Object.create;var wh=Object.defineProperty;var __=Object.getOwnPropertyDescriptor;var v_=Object.getOwnPropertyNames;var b_=Object.getPrototypeOf,M_=Object.prototype.hasOwnProperty;var S_=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},pi=(n,t)=>{for(var e in t)wh(n,e,{get:t[e],enumerable:!0})},w_=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of v_(t))!M_.call(n,s)&&s!==e&&wh(n,s,{get:()=>t[s],enumerable:!(i=__(t,s))||i.enumerable});return n};var A_=(n,t,e)=>(e=n!=null?x_(b_(n)):{},w_(t||!n||!n.__esModule?wh(e,"default",{value:n,enumerable:!0}):e,n));var mx=S_((px,Yu)=>{(function(n,t){var e=t();typeof Yu=="object"&&Yu.exports?Yu.exports=e:n.AILab=e})(typeof self<"u"?self:px,function(){"use strict";var n=[[0,-1],[1,0],[0,1],[-1,0]],t="NESW",e=2e4,i=999,s={edge:["\u524D\u9762\u662F\u5730\u5716\u7684\u908A\u908A","That's the edge of the map"],water:["\u5C0F\u65B9\u4E0D\u6703\u6E38\u6CF3","I can't swim"],wall:["\u524D\u9762\u64CB\u4F4F\u4E86\uFF0C\u592A\u9AD8\u722C\u4E0D\u4E0A\u53BB","Too high to climb"],drop:["\u592A\u9AD8\u4E86\uFF0C\u5C0F\u65B9\u4E0D\u6562\u8DF3","Too high to jump down"],digdrop:["\u6316\u4E86\u6703\u6389\u4E0B\u53BB","I would fall down"],hard:["\u6316\u4E0D\u52D5","I can't dig that"],tool:["\u8981\u66F4\u597D\u7684\u5DE5\u5177\u624D\u6316\u5F97\u52D5","I need a better tool"],empty:["\u80CC\u5305\u88E1\u6C92\u6709 {x} \u4E86","I'm out of {x}"],taken:["\u524D\u9762\u5DF2\u7D93\u6709\u65B9\u584A\u4E86","Something is already there"],full:["\u80CC\u5305\u6EFF\u4E86","My bag is full"],safe:["\u9019\u88E1\u4E0D\u80FD\u52D5","That spot is protected"],steps:["\u8DD1\u592A\u4E45\u4E86\uFF0C\u662F\u4E0D\u662F\u4E00\u76F4\u5728\u8F49\u5708\u5708\uFF1F","Too many steps \u2014 stuck in a loop?"],far:["\u96E2\u4F60\u592A\u9060\u4E86\uFF0C\u5C0F\u65B9\u5148\u505C\u4E0B\u4F86","Too far from you"],stop:["\u4F60\u6309\u4E86\u505C\u6B62","Stopped"],math:["\u4E0D\u80FD\u9664\u4EE5 0","Can't divide by 0"],index:["\u6E05\u55AE\u88E1\u6C92\u6709\u7B2C {x} \u500B","The list has no item #{x}"],list:["\u9019\u4E0D\u662F\u6E05\u55AE","That's not a list"],nopath:["\u627E\u4E0D\u5230\u8DEF\u904E\u53BB","I can't find a way there"]},r={};Object.keys(s).forEach(function(w){r[w]=s[w][0].replace("{x} ","\u65B9\u584A")});function o(w,G,k){var q=s[w];return q?q[G==="en"?1:0].replace("{x}",k!=null&&k!==""?k:G==="en"?"blocks":"\u65B9\u584A"):String(w||"")}var a={".":null,g:"grass",d:"dirt","#":"stone",c:"cobblestone",p:"planks",w:"water",s:"sand",l:"log",a:"coal_ore",i:"iron_ore",o:"gold_ore",D:"diamond_ore",G:"glass",b:"stone_bricks",x:"cracked_stone_bricks",W:"wool",R:"wool_red",Y:"wool_yellow",B:"wool_blue",N:"wool_green",K:"checker_black",k:"checker_white",f:"flower_rose",t:"torch",X:"bedrock"},h={grass:"\u8349\u5730",dirt:"\u6CE5\u571F",stone:"\u77F3\u982D",cobblestone:"\u788E\u77F3",planks:"\u6728\u677F",water:"\u6C34",sand:"\u6C99\u5B50",log:"\u6728\u982D",coal_ore:"\u7164\u7926",iron_ore:"\u9435\u7926",gold_ore:"\u91D1\u7926",diamond_ore:"\u947D\u77F3\u7926",glass:"\u73BB\u7483",stone_bricks:"\u77F3\u78DA",cracked_stone_bricks:"\u88C2\u958B\u7684\u77F3\u78DA",wool:"\u767D\u7F8A\u6BDB",wool_red:"\u7D05\u7F8A\u6BDB",wool_yellow:"\u9EC3\u7F8A\u6BDB",wool_blue:"\u85CD\u7F8A\u6BDB",wool_green:"\u7DA0\u7F8A\u6BDB",checker_black:"\u9ED1\u5730\u78DA",checker_white:"\u767D\u5730\u78DA",flower_rose:"\u73AB\u7470",torch:"\u706B\u628A",bedrock:"\u57FA\u5CA9",coal:"\u7164\u70AD",crystal:"\u6C34\u6676",leaves:"\u6A39\u8449",ruby_ore:"\u7D05\u6676\u7926"},u=function(w){return!!w&&w!=="water"&&!/^flower|^torch|^tall_grass/.test(w)},p=function(w){return w==="water"};function f(w,G,k){switch(k){case"empty":return!w.solid(G)&&!w.liquid(G);case"water":return!!G&&w.liquid(G);case"stone":return/^(stone|cobblestone|stone_bricks|cracked_stone_bricks|bedrock)$/.test(G||"");case"ore":return/_ore$/.test(G||"");case"wood":return/^(planks|log|spruce_log|spruce_planks)$/.test(G||"");case"wool":return/^wool/.test(G||"");default:return G===k}}var d={},g={grass:"0.24 0.42 0.23 0.04 0",dirt:"0.54 0.42 0.28 0.03 0",stone:"0.55 0.54 0.52 0.09 0",sand:"0.89 0.83 0.66 0.03 0",log:"0.72 0.56 0.38 0.1 0",leaves:"0.18 0.35 0.2 0.01 0",planks:"0.77 0.6 0.39 0.09 0",cobblestone:"0.48 0.47 0.45 0.1 0",coal_ore:"0.27 0.29 0.27 0.15 1",iron_ore:"0.72 0.61 0.49 0.17 1",ruby_ore:"0.78 0.31 0.27 0.2 1",bedrock:"0.23 0.24 0.23 -0.06 0",glass:"0.81 0.89 0.87 0.02 0",gold_block:"0.85 0.65 0.23 0.13 0",gold_ore:"0.76 0.62 0.31 0.19 1",diamond_ore:"0.47 0.71 0.68 0.21 1",torch:"0.95 0.77 0.42 0 0",wool:"0.93 0.9 0.82 0.05 0",sandstone:"0.85 0.78 0.61 0.07 0",cactus:"0.43 0.55 0.33 0.03 0",snow:"0.95 0.93 0.9 0.02 0",ice:"0.75 0.84 0.84 0.03 0",spruce_log:"0.61 0.48 0.33 0.1 0",spruce_leaves:"0.17 0.27 0.2 0.01 0",path:"0.71 0.6 0.43 0.03 0",flower_rose:"0.37 0.55 0.31 0 0",wool_red:"0.76 0.27 0.23 0.05 0",glass_red:"0.76 0.27 0.23 0.02 0",wool_orange:"0.85 0.54 0.24 0.05 0",glass_orange:"0.85 0.54 0.24 0.02 0",wool_yellow:"0.88 0.75 0.31 0.05 0",glass_yellow:"0.88 0.75 0.31 0.02 0",wool_green:"0.37 0.55 0.31 0.05 0",glass_green:"0.37 0.55 0.31 0.02 0",wool_cyan:"0.31 0.55 0.54 0.05 0",glass_cyan:"0.31 0.55 0.54 0.02 0",wool_blue:"0.3 0.42 0.6 0.05 0",glass_blue:"0.3 0.42 0.6 0.02 0",wool_purple:"0.48 0.36 0.56 0.05 0",glass_purple:"0.48 0.36 0.56 0.02 0",wool_pink:"0.85 0.6 0.65 0.05 0",glass_pink:"0.85 0.6 0.65 0.02 0",stone_bricks:"0.55 0.54 0.52 0.09 0",mossy_stone_bricks:"0.55 0.54 0.52 0.09 0",cracked_stone_bricks:"0.53 0.52 0.49 0.09 0",chiseled_stone:"0.55 0.54 0.52 0.09 0",smooth_stone:"0.6 0.6 0.57 0.09 0",polished_stone:"0.64 0.63 0.6 0.09 0",mossy_cobblestone:"0.48 0.47 0.45 0.09 0",bricks:"0.65 0.35 0.27 0.09 0",smooth_sandstone:"0.85 0.78 0.61 0.09 0",cut_sandstone:"0.83 0.75 0.56 0.09 0",checker_white:"0.91 0.89 0.84 0.09 0",checker_black:"0.23 0.24 0.23 0.09 0",spruce_planks:"0.55 0.42 0.28 0.09 0",bookshelf:"0.77 0.6 0.39 0.09 0",hay_bale:"0.85 0.72 0.38 0.03 0",barrel:"0.61 0.48 0.33 0.09 0",crate:"0.77 0.6 0.39 0.09 0",shadow_stone:"0.17 0.23 0.19 0.09 0",shadow_moss:"0.12 0.29 0.18 0.05 0",shadow_vein:"0.67 0.21 0.17 0.09 1",dark_crystal_ore:"0.5 0.41 0.64 0.19 1",dark_crystal:"0.16 0.13 0.22 0.25 0",shadow_bricks:"0.17 0.23 0.19 0.09 0",bamboo:"0.62 0.75 0.43 0.02 0",scaffold:"0.79 0.7 0.42 0.01 0",snow_block:"0.96 0.95 0.93 0.02 0"};Object.keys(g).forEach(function(w){d[w]=g[w].split(" ").map(Number)});var v=.1;function m(w,G){for(var k=d[w]||[.5,.5,.5,0,0],q=d[G]||[.5,.5,.5,0,0],F=0,ft=0;ft<4;ft++)F+=(k[ft]-q[ft])*(k[ft]-q[ft]);var Ot=(k[4]-q[4])*v;return Math.sqrt(F+Ot*Ot)}function _(w,G){var k=null,q=1/0;if((G||[]).forEach(function(ft){var Ot=m(w,ft[0]);Ot<q&&(q=Ot,k=ft)}),!k)return{cls:"",conf:0};var F=1/0;return G.forEach(function(ft){ft[1]!==k[1]&&(F=Math.min(F,m(w,ft[0])))}),{cls:k[1],conf:F===1/0?100:q+F===0?50:Math.round(100*F/(q+F))}}var x={fwd:1,turn:1,dig:1,place:1,pave:1,floor:1,mark:1,swap:1},T={front:1,below:1,blocked:1,cango:1,goal:1,has:1,not:1,and:1,or:1},O={fwd:"bot_forward",dig:"bot_dig",place:"bot_place",pave:"bot_pave",floor:"bot_floor",rep:"controls_repeat",if:"controls_if",until:"controls_whileUntil",while:"controls_whileUntil",break:"controls_flow_statements",front:"bot_front_is",blocked:"bot_blocked",below:"bot_below_is",cango:"bot_can_go",not:"logic_negate",and:"logic_operation",or:"logic_operation",goal:"bot_at_goal",has:"bot_bag_has",def:"procedures_defnoreturn",call:"procedures_callnoreturn",defr:"procedures_defreturn",ret:"procedures_ifreturn",callr:"procedures_callreturn",set:"variables_set",var:"variables_get",chg:"math_change",say:"bot_say",cmp:"logic_compare","+":"math_arithmetic","-":"math_arithmetic","*":"math_arithmetic","/":"math_arithmetic",count:"bot_bag_count",for:"controls_for",pos:"bot_pos",rand:"math_random_int",list:"lists_create_with",item:"lists_getIndex",len:"lists_length",each:"controls_forEach",push:"lists_setIndex",scan:"bot_scan",find:"lists_indexOf",height:"bot_height",sort:"lists_sort",mark:"bot_mark",marked:"bot_marked",swap:"bot_swap",clf:"ai_classify",conf:"ai_confidence",learn:"ai_practice",best:"ai_best_move",flood:"ai_flood",dist:"ai_dist",tell:"ai_tell"},R=/^[a-z][a-z0-9_]{0,30}$/,L=/^[A-Za-z_㐀-鿿][A-Za-z0-9_㐀-鿿]{0,7}$/,N=/^[A-Za-z0-9_]{1,12}$/,D={"=":1,"!=":1,"<":1,">":1,"<=":1,">=":1},A={"+":1,"-":1,"*":1,"/":1};function C(w,G){return w&&typeof w.bid=="string"&&w.bid.length<60&&(G.bid=w.bid),G}var U=function(w){return typeof w=="string"&&L.test(w)};function H(w,G){if(typeof w=="number")return isFinite(w)?Math.max(-1e6,Math.min(1e6,w)):null;if(typeof w=="string")return w.length<=40?w:w.slice(0,40);if(typeof w=="boolean")return w;if(!Array.isArray(w)||G>14)return null;var k=w[0],q=null,F,ft,Ot=function(z){return H(z,G+1)},M=function(z){return z!=null};return k==="not"?(F=Ot(w[1]),q=M(F)&&["not",F]):k==="and"||k==="or"||A[k]||k==="rand"?(F=Ot(w[1]),ft=Ot(w[2]),q=M(F)&&M(ft)&&[k,F,ft]):k==="cmp"?(F=Ot(w[2]),ft=Ot(w[3]),q=D[w[1]]&&M(F)&&M(ft)&&["cmp",w[1],F,ft]):k==="front"||k==="below"||k==="has"||k==="count"?q=typeof w[1]=="string"&&R.test(w[1])&&[k,w[1]]:k==="cango"?q=(w[1]==="L"||w[1]==="R")&&["cango",w[1]]:k==="blocked"||k==="goal"||k==="scan"||k==="height"||k==="clf"||k==="conf"?q=[k]:k==="dist"||k==="marked"?q=[k,w[1]==="F"?"F":"H"]:k==="pos"?q=["pos",w[1]==="z"?"z":w[1]==="y"?"y":"x"]:k==="var"?q=U(w[1])&&["var",w[1]]:k==="callr"?q=U(w[1])&&["callr",w[1],Q(w[2],G)]:k==="list"?(q=["list"],w.slice(1,11).forEach(function(z){z=Ot(z),q.push(M(z)?z:0)})):k==="item"||k==="find"?(F=Ot(w[1]),ft=Ot(w[2]),q=M(F)&&M(ft)&&[k,F,ft]):k==="len"?(F=Ot(w[1]),q=M(F)&&["len",F]):k==="sort"&&(F=Ot(w[1]),q=M(F)&&["sort",F,w[2]==="desc"?"desc":"asc"]),q?C(w,q):null}function Q(w,G){return(Array.isArray(w)?w.slice(0,3):[]).map(function(k){return k=H(k,G+1),k??0})}function nt(w){var G=[];return(Array.isArray(w)?w:[]).forEach(function(k){U(k)&&G.indexOf(k)<0&&G.length<3&&G.push(k)}),G}var $=function(w,G){var k=H(w,G||0);return k??null};function at(w,G){if(G=G||0,!Array.isArray(w)||G>14)return[];var k=[];return w.forEach(function(q){if(Array.isArray(q)){var F=q[0],ft=null,Ot,M,z=function(Pt){return at(Pt,G+1)},W=function(Pt){var Lt=H(Pt,G+1);return Lt===void 0?null:Lt};if(F==="fwd"||F==="break"||F==="mark"||F==="swap"||F==="best"||F==="flood")ft=[F];else if(F==="turn")ft=q[1]==="L"||q[1]==="R"?["turn",q[1]]:null;else if(F==="dig")ft=["dig",q[1]==="U"||q[1]==="D"?q[1]:"F"];else if(F==="place")ft=typeof q[1]=="string"&&R.test(q[1])?["place",q[1],q[2]==="FU"?"FU":"F"]:null;else if(F==="pave")ft=typeof q[1]=="string"&&R.test(q[1])?[F,q[1]]:null;else if(F==="floor")M=typeof q[1]=="string"&&R.test(q[1])?q[1]:W(q[1]),ft=M!==null?["floor",M]:null;else if(F==="rep")M=typeof q[1]=="number"?Math.max(0,Math.min(99,Math.floor(+q[1]||0))):W(q[1]),ft=M!==null?["rep",M,z(q[2])]:null;else if(F==="if")Ot=$(q[1],G+1),ft=Ot!==null&&["if",Ot,z(q[2]),Array.isArray(q[3])?z(q[3]):null];else if(F==="until"||F==="while")Ot=$(q[1],G+1),ft=Ot!==null&&[F,Ot,z(q[2])];else if(F==="def"&&G===0)ft=U(q[1])?["def",q[1],nt(q[2]),z(q[3])]:null;else if(F==="defr"&&G===0)M=q[4]==null?null:W(q[4]),ft=U(q[1])?["defr",q[1],nt(q[2]),z(q[3]),M]:null;else if(F==="call")ft=U(q[1])?["call",q[1],Q(q[2],G)]:null;else if(F==="ret")ft=["ret",q[1]==null?null:W(q[1])];else if(F==="set"||F==="chg")M=W(q[2]),ft=U(q[1])&&M!==null?[F,q[1],M]:null;else if(F==="say")M=W(q[1]),ft=M!==null?["say",M]:null;else if(F==="for"){var j=W(q[2]),B=W(q[3]),yt=q[4]==null?1:W(q[4]);ft=U(q[1])&&j!==null&&B!==null&&yt!==null?["for",q[1],j,B,yt,z(q[5])]:null}else F==="each"?(M=W(q[2]),ft=U(q[1])&&M!==null?["each",q[1],M,z(q[3])]:null):F==="push"?(M=W(q[1]),Ot=W(q[2]),ft=M!==null&&Ot!==null?["push",M,Ot]:null):F==="learn"?ft=["learn",Math.max(1,Math.min(100,Math.floor(+q[1]||1)))]:F==="tell"&&(ft=["tell",/^(dig|place|go)$/.test(q[1])?q[1]:"?",typeof q[2]=="string"&&R.test(q[2])?q[2]:"?",typeof q[3]=="string"&&N.test(q[3])?q[3]:"?",q[4]>=1&&q[4]<=9?Math.floor(q[4]):"?"]);ft&&k.push(C(q,ft))}}),k}function _t(w){switch(w[0]){case"rep":return[w[1]].concat(w[2]||[]);case"if":return[w[1]].concat(w[2]||[],w[3]||[]);case"until":case"while":return[w[1]].concat(w[2]||[]);case"def":return w[3]||[];case"defr":return(w[3]||[]).concat([w[4]]);case"call":case"callr":return w[2]||[];case"ret":case"say":case"len":case"floor":return[w[1]];case"set":case"chg":return[w[2]];case"for":return[w[2],w[3],w[4]].concat(w[5]||[]);case"each":return[w[2]].concat(w[3]||[]);case"push":case"item":case"find":case"and":case"or":case"+":case"-":case"*":case"/":case"rand":return[w[1],w[2]];case"cmp":return[w[2],w[3]];case"not":case"sort":return[w[1]];case"list":return w.slice(1)}return[]}function Y(w,G){var k=function(q){!Array.isArray(q)||typeof q[0]!="string"||(G(q),_t(q).forEach(k))};(w||[]).forEach(k)}function ut(w){var G=0;return Y(w,function(){G++}),G}function K(w){return w[0]==="turn"?w[1]==="L"?"bot_turn_left":"bot_turn_right":w[0]==="rep"&&typeof w[1]!="number"?"controls_repeat_ext":w[0]==="floor"&&!(typeof w[1]=="string"&&R.test(w[1]))?"bot_floor_ext":O[w[0]]}function rt(w){var G={};return Y(w,function(k){var q=K(k);q&&(G[q]=1)}),Object.keys(G)}function pt(w,G){return w.indexOf(G)>=0||G==="controls_repeat"&&w.indexOf("controls_repeat_ext")>=0||G==="bot_floor"&&w.indexOf("bot_floor_ext")>=0}var Dt={\u7D05:"wool_red",\u9EC3:"wool_yellow",\u85CD:"wool_blue",\u7DA0:"wool_green",\u6A59:"wool_orange",\u7D2B:"wool_purple",\u7C89\u7D05:"wool_pink",\u9752:"wool_cyan",\u767D:"wool",\u9ED1:"checker_black",red:"wool_red",yellow:"wool_yellow",blue:"wool_blue",green:"wool_green",orange:"wool_orange",purple:"wool_purple",pink:"wool_pink",cyan:"wool_cyan",white:"wool",black:"checker_black"};function zt(w){if(typeof w!="string")return null;if(w=w.trim(),R.test(w)&&!Dt[w])return w;if(Dt[w.replace(/色$/,"")])return Dt[w.replace(/色$/,"")];var G=null;return Object.keys(h).forEach(function(k){h[k]===w&&(G=k)}),G}function ge(w){var G=n[w.d&3];return[w.x+G[0],w.y,w.z+G[1]]}function Wt(w,G,k,q){var F=w.inBounds?w.inBounds(G,k,q):!0;return F===!0?null:typeof F=="string"?F:"edge"}var he=function(w,G,k,q){return w.solid(w.get(G,k,q))},st=function(w,G,k,q){var F=w.get(G,k,q);return!!F&&w.liquid(F)};function et(w,G,k){var q=n[k&3],F=G.x+q[0],ft=G.z+q[1],Ot=G.y,M=Wt(w,F,Ot,ft);return M?{err:M}:st(w,F,Ot,ft)?{err:"water"}:he(w,F,Ot,ft)?!Wt(w,F,Ot+1,ft)&&!he(w,F,Ot+1,ft)&&!st(w,F,Ot+1,ft)&&!he(w,G.x,Ot+1,G.z)?{to:[F,Ot+1,ft]}:{err:"wall"}:he(w,F,Ot-1,ft)?{to:[F,Ot,ft]}:st(w,F,Ot-1,ft)?{err:"water"}:Ot-2>=0&&he(w,F,Ot-2,ft)?{to:[F,Ot-1,ft]}:{err:"drop"}}function mt(w,G,k){var q=w[0],F;if(q==="not")return!mt(w[1],G,k);if(q==="and")return mt(w[1],G,k)&&mt(w[2],G,k);if(q==="or")return mt(w[1],G,k)||mt(w[2],G,k);if(q==="goal"){var ft=k.flag;return!!ft&&G.x===ft[0]&&G.y===ft[1]&&G.z===ft[2]}if(q==="has")return(k.has?k.has(w[1]):0)>0;if(q==="blocked")return!!et(k,G,G.d).err;if(q==="cango")return!et(k,G,G.d+(w[1]==="R"?1:3)&3).err;if(q==="front"){if(F=ge(G),Wt(k,F[0],F[1],F[2]))return!1;var Ot=k.get(F[0],F[1],F[2]);return w[1]==="water"&&!k.solid(Ot)&&st(k,F[0],F[1]-1,F[2])?!0:f(k,Ot,w[1])}return q==="below"?f(k,k.get(G.x,G.y-1,G.z),w[1]):!1}function wt(w,G){this.code=w,this.x=G}var ht=function(w,G,k){return w+","+G+","+k};function te(w,G){return w.size?w.size[1]:G+16}function pe(w,G,k,q){for(var F=0,ft=te(w,k);k+F<ft&&!Wt(w,G,k+F,q)&&he(w,G,k+F,q);)F++;return F}function ue(w,G,k){var q=G[0],F={changed:[]},ft=function(xn,Pn,$n,de){k.set(xn,Pn,$n,de),F.changed.push([xn,Pn,$n,de])},Ot=function(xn){if(!(k.has(xn)>0)||!k.take(xn))throw new wt("empty",xn)};if(q==="fwd"){var M=et(k,w,w.d);if(M.err)throw new wt(M.err);w.x=M.to[0],w.y=M.to[1],w.z=M.to[2],k.moved&&k.moved(w)}else if(q==="turn")w.d=w.d+(G[1]==="R"?1:3)&3;else if(q==="dig"){var z=G[1]==="F"?ge(w):[w.x,w.y+(G[1]==="U"?1:-1),w.z],W=Wt(k,z[0],z[1],z[2]);if(W||z[1]<0)throw new wt(W||"edge");var j=k.get(z[0],z[1],z[2]);if(!k.solid(j))return F;var B=k.canDig?k.canDig(z[0],z[1],z[2],j):j==="bedrock"?"hard":!0;if(B!==!0)throw new wt(typeof B=="string"?B:"hard");if(G[1]==="D"&&!he(k,w.x,w.y-2,w.z))throw new wt("digdrop");var yt=k.dropOf?k.dropOf(j):j;if(yt&&k.room&&!k.room(yt))throw new wt("full");ft(z[0],z[1],z[2],null),yt&&(k.give(yt),F.got=yt),G[1]==="D"&&(w.y--,k.moved&&k.moved(w))}else if(q==="place"||q==="pave"){var Pt=ge(w),Lt=q==="pave"?Pt[1]-1:G[2]==="FU"?Pt[1]+1:Pt[1],It=Wt(k,Pt[0],Lt,Pt[2]);if(It||Lt<0)throw new wt(It||"edge");var Jt=k.get(Pt[0],Lt,Pt[2]);if(q==="pave"?Jt&&!k.liquid(Jt):k.solid(Jt))throw new wt("taken");var Bt=k.canPlace?k.canPlace(Pt[0],Lt,Pt[2]):!0;if(Bt!==!0)throw new wt(typeof Bt=="string"?Bt:"safe");Ot(G[1]),ft(Pt[0],Lt,Pt[2],G[1])}else if(q==="floor"){var qt=k.get(w.x,w.y-1,w.z);if(k.solid(qt)){var $t=k.canDig?k.canDig(w.x,w.y-1,w.z,qt):qt==="bedrock"?"hard":!0;if($t!==!0)throw new wt(typeof $t=="string"?$t:"hard");var ce=k.dropOf?k.dropOf(qt):qt;if(ce&&k.room&&!k.room(ce))throw new wt("full");ce&&(k.give(ce),F.got=ce)}Ot(G[1]),ft(w.x,w.y-1,w.z,G[1])}else if(q==="mark")k.markers||(k.markers={}),k.markers[ht(w.x,w.y,w.z)]=1,F.mark=[w.x,w.y,w.z];else if(q==="swap"){var Re=ge(w),ze=n[w.d+1&3],De=[Re[0]+ze[0],Re[1],Re[2]+ze[1]],rn=Wt(k,Re[0],Re[1],Re[2])||Wt(k,De[0],De[1],De[2]);if(rn)throw new wt(rn);for(var At=w.y,je=te(k,w.y);At<je&&!(Wt(k,Re[0],At,Re[2])||Wt(k,De[0],At,De[2]));At++){var He=k.get(Re[0],At,Re[2]),yn=k.get(De[0],At,De[2]);He!==yn&&(ft(Re[0],At,Re[2],yn),ft(De[0],At,De[2],He))}}return F}function Qt(w,G,k){var q={},F={},ft=[[G.x,G.y,G.z]],Ot=ht(G.x,G.y,G.z),M=0;for(q[Ot]=ft[0];ft.length&&M++<(k||4e3);){var z=ft.shift(),W=ht(z[0],z[1],z[2]);F[W]=[];for(var j=0;j<4;j++){var B=et(w,{x:z[0],y:z[1],z:z[2],d:j},j);if(!B.err){var yt=ht(B.to[0],B.to[1],B.to[2]);F[W].push([j,yt]),q[yt]||(q[yt]=B.to,ft.push(B.to))}}}return{pos:q,adj:F,start:Ot}}function vt(w,G,k){var q=Qt(w,G),F={},ft=[q.start],Ot={};for(Ot[q.start]=1;ft.length;){var M=ft.shift();if(k(M,q.pos[M])){for(var z=[];F[M];)z.unshift(F[M][0]),M=F[M][1];return z}(q.adj[M]||[]).forEach(function(W){Ot[W[1]]||(Ot[W[1]]=1,F[W[1]]=[W[0],M],ft.push(W[1]))})}return null}var Ht=function(w){return typeof w=="number"?w:typeof w=="boolean"?w?1:0:typeof w=="string"&&/^\s*-?\d+(\.\d+)?\s*$/.test(w)?+w:0},re=function(w){return typeof w=="number"?w:typeof w=="string"&&/^\s*-?\d+(\.\d+)?\s*$/.test(w)?+w:null},Ae=function(w){return Array.isArray(w)?w.length>0:!!w};function ke(w,G){if(Array.isArray(w)||Array.isArray(G))return Array.isArray(w)&&Array.isArray(G)&&w.length===G.length&&w.every(function(F,ft){return ke(F,G[ft])});var k=re(w),q=re(G);return k!==null&&q!==null?Math.abs(k-q)<1e-9:typeof w=="boolean"||typeof G=="boolean"?w===G:String(w??"").trim().toLowerCase()===String(G??"").trim().toLowerCase()}function Se(w,G){return G&&typeof G=="object"&&!Array.isArray(G)&&Array.isArray(G.any)?G.any.some(function(k){return Se(w,k)}):Array.isArray(G)?Array.isArray(w)&&w.length===G.length&&G.every(function(k,q){return Se(w[q],k)}):ke(w,G)?!0:typeof G=="string"&&R.test(G)&&typeof w=="string"?ke(w,h[G]||"")||ke(w,G.replace(/_/g," ")):!1}function Ee(w,G){return Array.isArray(w)?"["+w.map(function(k){return Ee(k,G)}).join(", ")+"]":typeof w=="boolean"?G==="en"?w?"yes":"no":w?"\u662F":"\u5426":typeof w=="number"?String(Math.round(w*100)/100):typeof w=="string"&&R.test(w)&&h[w]?G==="en"?w.replace(/_/g," "):h[w]:w==null?"":String(w)}function Z(w){var G=w>>>0||1;return function(){G=G+1831565813>>>0;var k=G;return k=Math.imul(k^k>>>15,k|1),k^=k+Math.imul(k^k>>>7,k|61),((k^k>>>14)>>>0)/4294967296}}var sn={flag:10,water:-5,crystal:0,step:0,wall:-1},We=.5,V=.95,S=.2,it=40;function ct(w){this.v=w}var Mt={brk:1};function Vt(w,G,k,q){q=q||{};var F={x:G.x,y:G.y,z:G.z,d:G.d&3},ft=q.maxActions||300,Ot=q.maxThink||e,M=q.lang,z=q.ai||{},W={actions:0,think:0,looks:0,done:!1,err:null},j=q.trusted?w:at(w),B={},yt={},Pt=[],Lt={},It={},Jt=Z(q.seed||1),Bt=null,qt=null,$t=0,ce=null;k.markers||(k.markers={}),(j||[]).forEach(function(gt){(gt[0]==="def"||gt[0]==="defr")&&(B[gt[1]]=gt)});var Re=function(){return{x:F.x,y:F.y,z:F.z,d:F.d}};It[ht(F.x,F.y,F.z)]=1;function ze(){if(++W.think>Ot)throw new wt("steps")}function De(gt,Gt){return gt&&Object.prototype.hasOwnProperty.call(gt,Gt)?gt[Gt]:Object.prototype.hasOwnProperty.call(yt,Gt)?yt[Gt]:0}function rn(gt,Gt,ye){gt&&Object.prototype.hasOwnProperty.call(gt,Gt)?gt[Gt]=ye:yt[Gt]=ye}function*At(gt,Gt){if(ce=Gt||gt,++W.actions>ft)throw new wt("steps");var ye=Re(),se=ue(F,gt,k);It[ht(F.x,F.y,F.z)]=1,yield{ok:!0,op:Gt&&Gt[0]==="best"?"best":gt[0],node:ce,bid:ce.bid||null,from:ye,to:Re(),changed:se.changed,got:se.got||null,mark:se.mark||null,bag:k.bag?Object.assign({},k.bag):null,n:W.actions}}function je(gt,Gt){var ye={ok:!0,op:gt,node:ce,bid:ce&&ce.bid||null,from:Re(),to:Re(),changed:[],got:null,n:W.actions};return Object.keys(Gt||{}).forEach(function(se){ye[se]=Gt[se]}),ye}function*He(gt,Gt){for(var ye=0;ye<(gt||[]).length;ye++)ze(),yield*xn(gt[ye],Gt)}function*yn(gt,Gt){try{yield*He(gt,Gt)}catch(ye){if(ye===Mt)return!0;throw ye}return!1}function*xn(gt,Gt){var ye=gt[0],se,Ne,ie,Je;if(ye==="floor"&&!(typeof gt[1]=="string"&&R.test(gt[1]))){if(se=yield*de(gt[1],Gt),ie=zt(se),ce=gt,!ie)throw new wt("empty",Ee(se,M));var bn=["floor",ie];bn.bid=gt.bid,yield*At(bn,gt);return}if(x[ye]){yield*At(gt);return}switch(ye){case"rep":for(ie=typeof gt[1]=="number"?gt[1]:Math.max(0,Math.min(999,Math.floor(Ht(yield*de(gt[1],Gt))))),Ne=0;Ne<ie&&(ze(),!(yield*yn(gt[2],Gt)));Ne++);return;case"if":se=Ae(yield*de(gt[1],Gt)),(se?gt[2]:gt[3])&&(yield*He(se?gt[2]:gt[3],Gt));return;case"until":case"while":for(;ze(),se=Ae(yield*de(gt[1],Gt)),!((ye==="until"?se:!se)||(yield*yn(gt[2],Gt))););return;case"break":throw Mt;case"def":case"defr":return;case"call":ce=gt,yield*Pn(gt,Gt);return;case"ret":throw new ct(gt[1]==null?0:yield*de(gt[1],Gt));case"set":rn(Gt,gt[1],yield*de(gt[2],Gt));return;case"chg":se=yield*de(gt[2],Gt),rn(Gt,gt[1],Ht(De(Gt,gt[1]))+Ht(se));return;case"say":se=yield*de(gt[1],Gt),ce=gt,Pt.push(se),yield je("say",{value:se,text:Ee(se,M)});return;case"for":{for(var un=Ht(yield*de(gt[2],Gt)),On=Ht(yield*de(gt[3],Gt)),Ei=Math.abs(Ht(yield*de(gt[4],Gt)))||1,ni=un;(un<=On?ni<=On:ni>=On)&&(ze(),rn(Gt,gt[1],ni),!(yield*yn(gt[5],Gt)));ni+=un<=On?Ei:-Ei);return}case"each":if(Je=yield*de(gt[2],Gt),!Array.isArray(Je))throw ce=gt,new wt("list");for(Je=Je.slice(),Ne=0;Ne<Je.length&&(ze(),rn(Gt,gt[1],Je[Ne]),!(yield*yn(gt[3],Gt)));Ne++);return;case"push":if(Je=yield*de(gt[1],Gt),se=yield*de(gt[2],Gt),!Array.isArray(Je))throw ce=gt,new wt("list");Je.length<200&&Je.push(se);return;case"learn":ce=gt,yield je("learn",{frames:ei(gt[1])});return;case"best":{var ii=Bt&&Bt[ht(F.x,F.y,F.z)];if(ii){var es=Math.max.apply(null,ii);ii[F.d]!==es&&(F.d=ii.indexOf(es))}yield*At(["fwd"],gt);return}case"flood":ce=gt,yield je("flood",{rings:pn()});return;case"tell":yield*tn(gt);return}}function*Pn(gt,Gt){var ye=B[gt[1]];if(!ye)return 0;if(++$t>40)throw new wt("steps");for(var se={},Ne=0,ie=0;ie<ye[2].length;ie++)se[ye[2][ie]]=gt[2]&&gt[2][ie]!=null?yield*de(gt[2][ie],Gt):0;try{yield*He(ye[3],se),ye[0]==="defr"&&ye[4]!=null&&(Ne=yield*de(ye[4],se))}catch(Je){if(Je instanceof ct)Ne=Je.v;else if(Je!==Mt)throw Je}finally{$t--}return Ne}function $n(gt){if(!Array.isArray(gt))throw new wt("list");return gt}function*de(gt,Gt){if(!Array.isArray(gt))return gt??0;ze();var ye=gt[0],se,Ne,ie,Je;switch(ye){case"var":return De(Gt,gt[1]);case"+":case"-":case"*":case"/":if(se=Ht(yield*de(gt[1],Gt)),Ne=Ht(yield*de(gt[2],Gt)),ye==="/"&&Ne===0)throw ce=gt,new wt("math");return ye==="+"?se+Ne:ye==="-"?se-Ne:ye==="*"?se*Ne:se/Ne;case"cmp":switch(se=yield*de(gt[2],Gt),Ne=yield*de(gt[3],Gt),gt[1]){case"=":return ke(se,Ne);case"!=":return!ke(se,Ne);case"<":return Ht(se)<Ht(Ne);case">":return Ht(se)>Ht(Ne);case"<=":return Ht(se)<=Ht(Ne);default:return Ht(se)>=Ht(Ne)}case"not":return!Ae(yield*de(gt[1],Gt));case"and":return Ae(yield*de(gt[1],Gt))&&Ae(yield*de(gt[2],Gt));case"or":return Ae(yield*de(gt[1],Gt))||Ae(yield*de(gt[2],Gt));case"count":return k.has?k.has(gt[1]):0;case"pos":return F[gt[1]];case"rand":return se=Math.round(Ht(yield*de(gt[1],Gt))),Ne=Math.round(Ht(yield*de(gt[2],Gt))),se>Ne&&(ie=se,se=Ne,Ne=ie),se+Math.floor(Jt()*(Ne-se+1));case"callr":return yield*Pn(gt,Gt);case"list":for(ie=[],se=1;se<gt.length;se++)ie.push(yield*de(gt[se],Gt));return ie;case"item":if(ie=$n(yield*de(gt[1],Gt)),se=Math.floor(Ht(yield*de(gt[2],Gt))),se<1||se>ie.length)throw ce=gt,new wt("index",se);return ie[se-1];case"len":return $n(yield*de(gt[1],Gt)).length;case"find":for(ie=$n(yield*de(gt[1],Gt)),se=yield*de(gt[2],Gt),Ne=0;Ne<ie.length;Ne++)if(ke(ie[Ne],se))return Ne+1;return 0;case"sort":return ie=$n(yield*de(gt[1],Gt)).slice(),ie.sort(function(bn,un){var On=re(bn),Ei=re(un);return On!==null&&Ei!==null?On-Ei:String(bn).localeCompare(String(un))}),gt[2]==="desc"&&ie.reverse(),ie;case"scan":return W.looks++,ie=ge(F),Wt(k,ie[0],ie[1],ie[2])?"":k.get(ie[0],ie[1],ie[2])||"";case"height":return W.looks++,ie=ge(F),pe(k,ie[0],ie[1],ie[2]);case"marked":return gt[1]==="H"?!!k.markers[ht(F.x,F.y,F.z)]:(ie=et(k,F,F.d),ie=ie.err?ge(F):ie.to,!!k.markers[ht(ie[0],ie[1],ie[2])]);case"clf":case"conf":return ie=ge(F),Je=Wt(k,ie[0],ie[1],ie[2])?null:k.get(ie[0],ie[1],ie[2]),!Je||!k.solid(Je)?ye==="clf"?"":0:(se=_(Je,z.examples),ye==="clf"?(Lt[ht(ie[0],ie[1],ie[2])]={id:Je,g:se.cls},se.cls):se.conf);case"dist":return qt?gt[1]==="H"?qt[ht(F.x,F.y,F.z)]!=null?qt[ht(F.x,F.y,F.z)]:i:(ie=et(k,F,F.d),ie.err||qt[ht(ie.to[0],ie.to[1],ie.to[2])]==null?i:qt[ht(ie.to[0],ie.to[1],ie.to[2])]):i}return mt(gt,F,k)}function pn(){var gt=k.flag;if(qt={},!gt)return[];var Gt=Qt(k,F),ye={};Object.keys(Gt.adj).forEach(function(bn){Gt.adj[bn].forEach(function(un){(ye[un[1]]=ye[un[1]]||[]).push(bn)})});var se=ht(gt[0],gt[1],gt[2]);if(!Gt.pos[se])return[];var Ne=[],ie=[se];for(qt[se]=0;ie.length;){Ne.push(ie.map(function(bn){return Gt.pos[bn].concat([qt[bn]])}));var Je=[];ie.forEach(function(bn){(ye[bn]||[]).forEach(function(un){qt[un]==null&&(qt[un]=qt[bn]+1,Je.push(un))})}),ie=Je}return Ne}function ei(gt){var Gt=Object.assign({},sn,z.reward||{}),ye=k.flag,se={};Bt=Bt||{},(z.bonus||[]).forEach(function(Yn){se[ht(Yn[0],Yn[1],Yn[2])]=1});for(var Ne=function(Yn){return Bt[Yn]||(Bt[Yn]=[0,0,0,0])},ie=[],Je=Math.max(1,Math.round(gt/10)),bn=1;bn<=gt;bn++){for(var un={x:F.x,y:F.y,z:F.z,d:0},On=0;On<it;On++){var Ei=ht(un.x,un.y,un.z),ni=Ne(Ei),ii,es=Math.max.apply(null,ni);if(Jt()<S)ii=Math.floor(Jt()*4);else{var pr=[0,1,2,3].filter(function(Yn){return ni[Yn]===es});ii=pr[Math.floor(Jt()*pr.length)]}var on=et(k,un,ii),me=Gt.step,an=!1,Un=un;if(on.err==="water")me+=Gt.water,an=!0;else if(on.err)me+=Gt.wall;else{Un={x:on.to[0],y:on.to[1],z:on.to[2],d:ii};var Ti=ht(Un.x,Un.y,Un.z);ye&&Un.x===ye[0]&&Un.y===ye[1]&&Un.z===ye[2]?(me+=Gt.flag,an=!0):se[Ti]&&(me+=Gt.crystal)}var Ri=Ne(ht(Un.x,Un.y,Un.z));if(ni[ii]+=We*(me+(an?0:V*Math.max.apply(null,Ri))-ni[ii]),un=Un,an)break}(bn%Je===0||bn===gt)&&ie.push(Object.keys(Bt).map(function(Yn){var mr=Yn.split(",").map(Number);return mr.concat([Math.round(Math.max.apply(null,Bt[Yn])*10)/10])}))}return ie}function*tn(gt){var Gt=z.guess||{},ye=z.spots||[],se=function(me){return me==="?"},Ne=se(gt[3])?Gt.where||ye[0]&&ye[0].id:gt[3],ie=ye.filter(function(me){return me.id===Ne})[0];if(ce=gt,!ie||!(ie.cells||[]).length)throw new wt("nopath");var Je=se(gt[1])?Gt.act||"go":gt[1],bn=se(gt[4])?Gt.n||1:gt[4],un=null;ie.cells.forEach(function(me){var an=k.get(me[0],me[1],me[2]);!un&&k.solid(an)&&(un=an)});var On=se(gt[2])?Gt.what||un:gt[2];function*Ei(me){var an=me-F.d+4&3;an===1?yield*At(["turn","R"],gt):an===3?yield*At(["turn","L"],gt):an===2&&(yield*At(["turn","R"],gt),yield*At(["turn","R"],gt))}function*ni(me){if(ce=gt,!me)throw new wt("nopath");for(var an=0;an<me.length;an++)yield*Ei(me[an]),yield*At(["fwd"],gt)}function*ii(me){var an=function(Un){for(var Ti=0;Ti<4;Ti++)if(Un[1]===me[1]&&Un[0]+n[Ti][0]===me[0]&&Un[2]+n[Ti][1]===me[2])return Ti;return-1};yield*ni(vt(k,F,function(Un,Ti){return an(Ti)>=0})),yield*Ei(an([F.x,F.y,F.z]))}if(Je==="go"){var es=ie.cells[0];yield*ni(vt(k,F,function(me,an){return an[0]===es[0]&&an[1]===es[1]&&an[2]===es[2]}));return}for(var pr=0;pr<bn;pr++){var on=ie.cells.filter(function(me){var an=k.get(me[0],me[1],me[2]);return Je==="dig"?k.solid(an)&&(!On||f(k,an,On)):!k.solid(an)})[0];if(!on)return;yield*ii(on),yield*At(Je==="dig"?["dig","F"]:["place",On||"planks","F"],gt)}}var xi=(function*(){try{yield*He(j,null)}catch(gt){if(gt===Mt||gt instanceof ct)return;throw gt}})();function ki(){if(W.done)return null;try{var gt=xi.next();return gt.done?(W.done=!0,null):gt.value}catch(ye){if(!(ye instanceof wt))throw ye;W.done=!0,W.err=ye.code;var Gt=ce;return{ok:!1,op:Gt?Gt[0]:null,node:Gt||null,bid:Gt&&Gt.bid||null,from:Re(),to:Re(),changed:[],err:ye.code,x:ye.x!=null?ye.x:null,msg:o(ye.code,M,ye.code==="empty"&&ye.x?k.name?k.name(ye.x):h[ye.x]||ye.x:ye.x),n:W.actions}}}return{step:ki,robot:F,state:W,says:Pt,guesses:Lt,visited:It,stop:function(){W.done||(W.done=!0,W.err="stop")}}}function jt(w,G,k,q){for(var F=Vt(w,G,k,q),ft=[],Ot;Ot=F.step();)ft.push(Ot);var M=ft[ft.length-1],z=M&&!M.ok?M:null;return{trace:ft,robot:F.robot,actions:F.state.actions,think:F.state.think,looks:F.state.looks,err:F.state.err,msg:z?z.msg:F.state.err?o(F.state.err,q&&q.lang):"",says:F.says,guesses:F.guesses,visited:F.visited}}function Et(w,G){var k=w.size||[5,4,5],q=k[0],F=k[1],ft=k[2],Ot=G&&G.layers||w.layers||[],M=G&&G.bot||w.bot||{},z=Object.assign({},w.marks||{},G&&G.marks||{}),W=Object.assign({},a,w.palette||{}),j={},B=function(Bt,qt,$t){return Bt+","+qt+","+$t};Ot.forEach(function(Bt,qt){(Bt||[]).forEach(function($t,ce){String($t).split("").forEach(function(Re,ze){var De=W[Re];De&&(j[B(ze,qt,ce)]=De)})})});var yt={};Object.keys(M.bag||{}).forEach(function(Bt){var qt=Math.floor(+M.bag[Bt]||0);qt>0&&(yt[Bt]=qt)});var Pt=(z.crystals||[]).map(function(Bt){return{at:Bt,got:!1}}),Lt={size:k,cells:j,bag:yt,marks:z,crystals:Pt,flag:z.flag||null,start:Object.assign({},j),markers:{},get:function(Bt,qt,$t){return j[B(Bt,qt,$t)]||null},set:function(Bt,qt,$t,ce){ce?j[B(Bt,qt,$t)]=ce:delete j[B(Bt,qt,$t)]},solid:u,liquid:p,inBounds:function(Bt,qt,$t){return Bt>=0&&$t>=0&&Bt<q&&$t<ft&&qt<F},canDig:function(Bt,qt,$t,ce){return ce==="bedrock"?"hard":!0},has:function(Bt){return yt[Bt]||0},take:function(Bt){return Bt==="crystal"||!(yt[Bt]>0)?!1:(--yt[Bt]||delete yt[Bt],!0)},give:function(Bt){return yt[Bt]=(yt[Bt]||0)+1,!0},moved:function(Bt){Pt.forEach(function(qt){!qt.got&&qt.at[0]===Bt.x&&qt.at[1]===Bt.y&&qt.at[2]===Bt.z&&(qt.got=!0,yt.crystal=(yt.crystal||0)+1)})},name:function(Bt){return h[Bt]||Bt},count:function(Bt){var qt=0;return Object.keys(j).forEach(function($t){j[$t]===Bt&&qt++}),qt}},It=M.at||[0,1,0],Jt={x:It[0]|0,y:It[1]|0,z:It[2]|0,d:typeof M.dir=="string"?Math.max(0,t.indexOf(M.dir)):M.dir&3};return Lt.moved(Jt),{W:Lt,robot:Jt}}function Ct(w,G,k,q,F){F=F||{};var ft=[],Ot=null,M=function(){return Ot||(Ot={},rt(q).forEach(function(yt){Ot[yt]=1})),Ot},z=function(yt){return k.x===yt[0]&&k.y===yt[1]&&k.z===yt[2]},W=F.visited||{},j=F.says||[],B=function(yt,Pt){return(yt.cells||[]).map(function(Lt){for(var It=yt.y==null?1:yt.y,Jt=0;It+Jt<G.size[1]&&u(Pt[Lt[0]+","+(It+Jt)+","+Lt[1]]);)Jt++;return Jt})};return(w.check||[]).forEach(function(yt){var Pt=yt.t;if(Pt==="reach"){var Lt=G.flag;(!Lt||!z(Lt))&&ft.push("reach")}else if(Pt==="crystals")G.crystals.some(function(At){return!At.got})&&ft.push("crystals");else if(Pt==="dug"){var It=0;Object.keys(G.start).forEach(function(At){G.start[At]===yt.block&&It++}),It-G.count(yt.block)<(yt.n|0)&&ft.push("dug")}else if(Pt==="build")(G.marks.ghost||[]).forEach(function(At){var je=G.get(At[0],At[1],At[2]);(At[3]==="*"?!G.solid(je):je!==At[3])&&ft.push("build")});else if(Pt==="floor")(yt.cells||[]).forEach(function(At){G.get(At[0],0,At[1])!==At[2]&&ft.push("floor")});else if(Pt==="keep")(yt.cells||[]).forEach(function(At){G.get(At[0],At[1],At[2])!==(G.start[At[0]+","+At[1]+","+At[2]]||null)&&ft.push("keep")}),yt.block&&Object.keys(G.start).forEach(function(At){G.start[At]===yt.block&&G.cells[At]!==yt.block&&ft.push("keep")});else if(Pt==="noUse")(yt.blocks||[]).some(function(At){return M()[At]})&&ft.push("noUse");else if(Pt==="must")(yt.blocks||[]).every(function(At){return M()[At]||At==="controls_repeat"&&M().controls_repeat_ext})||ft.push("must");else if(Pt==="say"){var Jt=G.marks.answer;(Jt===void 0||!j.length||!(yt.seq?Se(j,Jt):Se(j[j.length-1],Jt)))&&ft.push("say")}else if(Pt==="marks"){var Bt=yt.cells?yt.cells.map(function(At){return At.join(",")}):Object.keys(W).filter(function(At){return At!==ht(k.x,k.y,k.z)});Bt.some(function(At){return!G.markers[At]})&&ft.push("marks")}else if(Pt==="sorted"){var qt=B(yt,G.cells),$t=B(yt,G.start),ce=qt.every(function(At,je){return!je||(yt.dir==="desc"?qt[je-1]>=At:qt[je-1]<=At)}),Re=function(At,je){return At-je};(!ce||yt.same!==!1&&qt.slice().sort(Re).join()!==$t.slice().sort(Re).join())&&ft.push("sorted")}else if(Pt==="classify"){var ze=F.ai&&F.ai.truth||w.ai&&w.ai.truth||{},De=0;Object.keys(F.guesses||{}).forEach(function(At){var je=F.guesses[At];ze[je.id]!=null&&ze[je.id]===je.g&&De++}),De<(yt.n|0)&&ft.push("classify")}else if(Pt==="at")(!(yt.cells||[]).some(z)||yt.dir&&t[k.d]!==yt.dir)&&ft.push("at");else if(Pt==="visit")(yt.cells||[]).some(function(At){return!W[At.join(",")]})&&ft.push("visit");else if(Pt==="bag")(G.has(yt.id)|0)!==(yt.n|0)&&ft.push("bag");else if(Pt==="secret"){var rn=JSON.stringify(q||[]);(yt.words||[]).some(function(At){return At&&rn.indexOf(At)>=0})&&ft.push("secret")}else ft.push("unknown:"+Pt)}),{win:!ft.length,miss:ft.filter(function(yt,Pt){return ft.indexOf(yt)===Pt})}}var ee={reach:"\u5C0F\u65B9\u9084\u6C92\u8D70\u5230\u65D7\u5B50",crystals:"\u9084\u6709\u6C34\u6676\u6C92\u64BF\u5230",dug:"\u8981\u6316\u7684\u65B9\u584A\u9084\u6C92\u6316\u5B8C",build:"\u534A\u900F\u660E\u7684\u5730\u65B9\u9084\u6C92\u84CB\u597D",floor:"\u5730\u677F\u7684\u984F\u8272\u9084\u4E0D\u5C0D",keep:"\u6709\u4E0D\u80FD\u52D5\u7684\u65B9\u584A\u88AB\u52D5\u5230\u4E86",noUse:"\u9019\u4E00\u95DC\u4E0D\u80FD\u7528\u67D0\u4E9B\u7A4D\u6728",must:"\u9019\u4E00\u95DC\u4E00\u5B9A\u8981\u7528\u5230\u6307\u5B9A\u7684\u7A4D\u6728",blocks:"\u9084\u6C92\u6709\u653E\u4EFB\u4F55\u7A4D\u6728\u5594",say:"\u5C0F\u65B9\u8AAA\u7684\u7B54\u6848\u4E0D\u5C0D",marks:"\u6709\u8D70\u904E\u7684\u683C\u5B50\u6C92\u505A\u8A18\u865F",sorted:"\u67F1\u5B50\u9084\u6C92\u6392\u597D",classify:"\u5C0F\u65B9\u5206\u985E\u5206\u932F\u592A\u591A\u4E86",at:"\u5C0F\u65B9\u6C92\u6709\u505C\u5728\u5C0D\u7684\u5730\u65B9",visit:"\u6709\u8981\u53BB\u7684\u5730\u65B9\u9084\u6C92\u53BB",bag:"\u80CC\u5305\u88E1\u5269\u7684\u6578\u91CF\u4E0D\u5C0D",secret:"\u7A0B\u5F0F\u88E1\u9084\u6709\u627E\u5F97\u5230\u672C\u4EBA\u7684\u5B57"},fe={reach:"I'm not at the flag yet",crystals:"Some crystals are left",dug:"Not everything is dug yet",build:"The see-through spots are not built yet",floor:"The floor colors are not right yet",keep:"Something that must stay was changed",noUse:"Some blocks can't be used here",must:"You must use the required block",blocks:"Add some blocks first",say:"The answer I said is wrong",marks:"Some cells I walked on have no marker",sorted:"The columns are not sorted yet",classify:"Too many wrong guesses",at:"I didn't stop at the right spot",visit:"I haven't been everywhere I need to go",bag:"The number left in my bag is wrong",secret:"The program still has personal words"};function Yt(w,G,k,q){var F=w.stars||{},ft=F.by==="actions"?k:F.by==="looks"?q:ut(G),Ot=F.s3==null?ft:F.s3,M=F.s2==null?Ot+2:F.s2;return ft<=Ot?3:ft<=M?2:1}function ne(w,G){var k=w.ai||{};return{examples:G.examples||k.examples||[],reward:Object.assign({},k.reward||{},G.reward||{}),bonus:k.bonus||[],spots:k.spots||[],guess:k.guess||{},truth:k.truth||{}}}function _e(w){var G=w.ai||{},k=G.solve||{};return{examples:k.examples||G.examples,reward:Object.assign({},G.reward||{},k.reward||{})}}function Me(w,G,k){k=k||{},G=k.trusted?G:at(G);var q=ne(w,k),F=ut(G),ft=[null].concat(w.variants||[]).map(function(B,yt){var Pt=Et(w,B),Lt=jt(G,Pt.robot,Pt.W,{maxActions:w.maxActions||300,lang:k.lang,trusted:!0,ai:q,seed:(w.n|0)*7919+yt*101+1}),It=Lt.err?{win:!1,miss:[]}:Ct(w,Pt.W,Lt.robot,G,{says:Lt.says,guesses:Lt.guesses,visited:Lt.visited,ai:q}),Jt=Lt.err?Lt.msg:It.miss.length?(k.lang==="en"?fe:ee)[It.miss[0]]||It.miss[0]:"";return{i:yt,start:Pt.robot,trace:Lt.trace,robot:Lt.robot,W:Pt.W,err:Lt.err,msg:Jt,miss:It.miss,win:!Lt.err&&It.win,actions:Lt.actions,looks:Lt.looks,says:Lt.says}}),Ot=F>0&&ft.every(function(B){return B.win}),M=function(B){return Math.max.apply(null,ft.map(function(yt){return yt[B]}))},z=M("actions"),W=M("looks"),j=ft.filter(function(B){return!B.win})[0];return{win:Ot,stars:Ot?Yt(w,G,z,W):0,blocks:F,actions:z,looks:W,maps:ft,used:rt(G),reason:F?j?j.msg:"":(k.lang==="en"?fe:ee).blocks,failMap:j?j.i:-1}}var Le={F:"forward",U:"up",D:"down",L:"left",R:"right",H:"here"},J={"=":"===","!=":"!==","<":"<",">":">","<=":"<=",">=":">="};function Ft(w){if(!Array.isArray(w))return typeof w=="string"?JSON.stringify(w):String(w??0);var G=function(q){return"'"+q+"'"},k=function(q){return Ft(w[q])};switch(w[0]){case"var":return w[1];case"+":case"-":case"*":case"/":return"("+k(1)+" "+w[0]+" "+k(2)+")";case"cmp":return"("+k(2)+" "+J[w[1]]+" "+k(3)+")";case"not":return"!"+k(1);case"and":return"("+k(1)+" && "+k(2)+")";case"or":return"("+k(1)+" || "+k(2)+")";case"front":return"bot.frontIs("+G(w[1])+")";case"below":return"bot.belowIs("+G(w[1])+")";case"blocked":return"bot.blocked()";case"cango":return"bot.canGo("+G(Le[w[1]])+")";case"goal":return"bot.atFlag()";case"has":return"bot.bagHas("+G(w[1])+")";case"count":return"bot.bagCount("+G(w[1])+")";case"pos":return"bot.position("+G(w[1])+")";case"rand":return"random("+k(1)+", "+k(2)+")";case"callr":return w[1]+"("+(w[2]||[]).map(Ft).join(", ")+")";case"list":return"["+w.slice(1).map(Ft).join(", ")+"]";case"item":return k(1)+"["+k(2)+" - 1]";case"len":return k(1)+".length";case"find":return"("+k(1)+".indexOf("+k(2)+") + 1)";case"sort":return"sorted("+k(1)+", '"+w[2]+"')";case"scan":return"bot.scan()";case"height":return"bot.height()";case"marked":return"bot.marked("+G(Le[w[1]])+")";case"clf":return"ai.classify()";case"conf":return"ai.confidence()";case"dist":return"ai.dist("+G(Le[w[1]])+")"}return"?"}function St(w){var G=[],k="ijkmn",q=function(z){return"'"+z+"'"};function F(z,W,j){G.push({t:new Array(j+1).join("  ")+z,bid:W&&W.bid||null,depth:j})}function ft(z,W,j){(z||[]).forEach(function(B){var yt=B[0],Pt;switch(yt){case"fwd":F("bot.forward();",B,W);break;case"turn":F(B[1]==="L"?"bot.turnLeft();":"bot.turnRight();",B,W);break;case"dig":F("bot.dig("+q(Le[B[1]])+");",B,W);break;case"place":F("bot.place("+q(B[1])+(B[2]==="FU"?", 'forwardUp'":"")+");",B,W);break;case"pave":F("bot.pave("+q(B[1])+");",B,W);break;case"floor":F("bot.setFloor("+(typeof B[1]=="string"&&R.test(B[1])?q(B[1]):Ft(B[1]))+");",B,W);break;case"mark":F("bot.mark();",B,W);break;case"swap":F("bot.swap();",B,W);break;case"break":F("break;",B,W);break;case"rep":Pt=k[j%k.length],F("for (let "+Pt+" = 0; "+Pt+" < "+Ft(B[1])+"; "+Pt+"++) {",B,W),ft(B[2],W+1,j+1),F("}",null,W);break;case"if":F("if ("+Ft(B[1])+") {",B,W),ft(B[2],W+1,j),B[3]&&B[3].length&&(F("} else {",null,W),ft(B[3],W+1,j)),F("}",null,W);break;case"until":F("while (!"+Ft(B[1])+") {",B,W),ft(B[2],W+1,j),F("}",null,W);break;case"while":F("while ("+Ft(B[1])+") {",B,W),ft(B[2],W+1,j),F("}",null,W);break;case"def":case"defr":F("function "+B[1]+"("+B[2].join(", ")+") {",B,W),ft(B[3],W+1,0),yt==="defr"&&B[4]!=null&&F("return "+Ft(B[4])+";",null,W+1),F("}",null,W);break;case"call":F(B[1]+"("+(B[2]||[]).map(Ft).join(", ")+");",B,W);break;case"ret":F(B[1]==null?"return;":"return "+Ft(B[1])+";",B,W);break;case"set":F(B[1]+" = "+Ft(B[2])+";",B,W);break;case"chg":F(B[1]+" += "+Ft(B[2])+";",B,W);break;case"say":F("bot.say("+Ft(B[1])+");",B,W);break;case"for":F("for (let "+B[1]+" = "+Ft(B[2])+"; "+B[1]+" <= "+Ft(B[3])+"; "+B[1]+" += "+Ft(B[4])+") {",B,W),ft(B[5],W+1,j),F("}",null,W);break;case"each":F("for (const "+B[1]+" of "+Ft(B[2])+") {",B,W),ft(B[3],W+1,j),F("}",null,W);break;case"push":F(Ft(B[1])+".push("+Ft(B[2])+");",B,W);break;case"learn":F("ai.practise("+B[1]+");",B,W);break;case"best":F("ai.bestMove();",B,W);break;case"flood":F("ai.flood();",B,W);break;case"tell":F("ai.tell("+[B[1],B[2],B[3]].map(function(Lt){return Lt==="?"?"???":q(Lt)}).join(", ")+", "+(B[4]==="?"?"???":B[4])+");",B,W);break}})}var Ot=(w||[]).filter(function(z){return z[0]==="def"||z[0]==="defr"}),M=(w||[]).filter(function(z){return z[0]!=="def"&&z[0]!=="defr"});return ft(Ot,0,0),Ot.length&&M.length&&G.push({t:"",bid:null,depth:0}),ft(M,0,0),G}var Zt="kids_lab",oe="kids_lab_ws",Nt="kids_bot_lib",ve="kids_bot_lang",ae=30,Oe=20,Ge=16384,Nn=12;function En(w){return w&&typeof w=="object"&&!Array.isArray(w)?w:{}}function _s(w){w=En(w);var G={},k={},q={};return Object.keys(En(w.s)).forEach(function(F){var ft=Math.floor(+w.s[F]||0);/^\d{1,3}$/.test(F)&&+F>=1&&+F<=100&&ft>0&&(G[+F]=Math.min(3,ft))}),Object.keys(En(w.best)).forEach(function(F){var ft=w.best[F];G[F]&&Array.isArray(ft)&&(k[F]=[Math.max(0,ft[0]|0),Math.max(0,ft[1]|0)])}),Object.keys(En(w.t)).forEach(function(F){G[F]&&+w.t[F]>0&&(q[F]=+w.t[F])}),{v:1,s:G,best:k,t:q}}function Ni(w,G,k,q,F,ft){w=_s(w);var Ot=String(G),M=w.s[Ot]||0,z=!w.t[Ot];if(k>0){w.s[Ot]=Math.max(M,Math.min(3,k|0));var W=w.best[Ot];w.best[Ot]=W?[Math.min(W[0],q|0),Math.min(W[1],F|0)]:[q|0,F|0],z&&(w.t[Ot]=+ft||Date.now())}return{data:w,before:M,after:w.s[Ot]||0,first:k>0&&z,better:(w.s[Ot]||0)>M}}function vs(w,G){return _s(w).s[G]||0}function ks(w,G){return G<=1||vs(w,G-1)>=1}var bs={1:{blocks:["bot_forward"]},2:{blocks:["bot_turn_right"]},3:{blocks:["bot_turn_left"]},4:{caps:{pick:!0}},5:{blocks:["bot_dig"]},6:{caps:{mine:!0}},7:{blocks:["bot_place"]},8:{blocks:["bot_pave"]},9:{caps:{libGame:!0}},10:{caps:{bag:18,steps:300,name:!0}},11:{blocks:["controls_repeat"]},17:{caps:{digUD:!0}},20:{caps:{speed:2,steps:600}},21:{blocks:["bot_floor"]},26:{caps:{placeUp:!0}},30:{caps:{bag:27,steps:1e3}},31:{blocks:["controls_if","bot_front_is"]},32:{blocks:["bot_blocked"]},34:{blocks:["bot_below_is"]},36:{blocks:["bot_can_go"]},38:{blocks:["logic_negate"]},39:{blocks:["logic_operation"]},40:{caps:{speed:4}},41:{blocks:["controls_whileUntil","bot_at_goal"]},46:{blocks:["bot_bag_has"]},48:{blocks:["controls_flow_statements"]},49:{caps:{stepBtn:!0}},50:{caps:{steps:2e3}},51:{blocks:["procedures_defnoreturn","procedures_callnoreturn"]},54:{blocks:["controls_repeat_ext","variables_get"]},58:{blocks:["procedures_defreturn","procedures_ifreturn","procedures_callreturn"]},60:{caps:{lib:30}},61:{blocks:["math_number","variables_set","bot_say","math_change"]},63:{blocks:["logic_compare"]},64:{blocks:["math_arithmetic"]},65:{blocks:["bot_bag_count"]},66:{blocks:["controls_for"]},67:{blocks:["bot_pos"]},68:{blocks:["math_random_int"]},69:{blocks:["text"]},70:{caps:{sayBubble:!0}},71:{blocks:["lists_create_with","lists_getIndex","bot_floor_ext"]},72:{blocks:["lists_length"]},73:{blocks:["controls_forEach"]},74:{blocks:["lists_setIndex","bot_scan"]},77:{blocks:["lists_indexOf"]},78:{blocks:["bot_height"]},79:{blocks:["lists_sort"]},83:{blocks:["bot_mark","bot_marked"]},95:{blocks:["ai_flood","ai_dist"]},100:{caps:{steps:5e3,hat:!0}}},dr={bot_swap:87,ai_tell:92,ai_classify:93,ai_confidence:94,ai_practice:97,ai_best_move:97};function ts(w){var G=_s(w).s,k=[],q={steps:100,bag:9,speed:1,lib:Oe,name:!1,pick:!1,mine:!1,libGame:!1,digUD:!1,placeUp:!1};return Object.keys(bs).map(Number).sort(function(F,ft){return F-ft}).forEach(function(F){if(G[F]>=1){var ft=bs[F];(ft.blocks||[]).forEach(function(Ot){k.indexOf(Ot)<0&&k.push(Ot)}),Object.keys(ft.caps||{}).forEach(function(Ot){q[Ot]=ft.caps[Ot]})}}),{blocks:k,caps:q}}function yi(w){var G=dr[w]||0;return Object.keys(bs).forEach(function(k){!G&&(bs[k].blocks||[]).indexOf(w)>=0&&(G=+k)}),G}var Ui=[1,2,3,4,5,6,7,8,9,10];function ti(w){var G=_s(w).s;return Ui.every(function(k){return G[k]>=1})}function Ai(w){try{return unescape(encodeURIComponent(JSON.stringify(w))).length}catch{return 1/0}}function Tt(w,G){w=En(w);var k=Array.isArray(w.progs)?w.progs:[],q=[];return k.forEach(function(F){!F||typeof F.id!="string"||typeof F.name!="string"||!F.ws||typeof F.ws!="object"||Ai(F)>Ge||q.push({id:F.id.slice(0,40),name:F.name.slice(0,Nn),ws:F.ws,blocks:Math.max(0,F.blocks|0),used:Array.isArray(F.used)?F.used.filter(function(ft){return typeof ft=="string"}).slice(0,60):[],from:typeof F.from=="string"&&/^(lab:\d{1,3}|game)$/.test(F.from)?F.from:"lab",t:+F.t||0})}),{v:1,progs:q.slice(0,G||Oe)}}function Rt(w,G,k,q){var F=Tt(w,1e3),ft=String(G.name||"").trim().slice(0,Nn)||"\u6211\u7684\u7A0B\u5F0F",Ot={id:"p"+(+q||Date.now()).toString(36)+Math.floor(Math.random()*1296).toString(36),name:ft,ws:G.ws,blocks:G.blocks|0,used:G.used||[],from:G.from||"lab",t:+q||Date.now()};if(Ai(Ot)>Ge)return{lib:F,err:"big"};var M=-1;if(F.progs.forEach(function(z,W){z.name===ft&&(M=W)}),M>=0)Ot.id=F.progs[M].id,F.progs.splice(M,1);else if(F.progs.length>=(k||Oe))return{lib:F,err:"full"};return F.progs.unshift(Ot),{lib:F,err:null}}function Fs(w,G,k){w=En(w);var q={},F=Object.keys(w).filter(function(ft){return/^\d{1,3}$/.test(ft)&&String(ft)!==String(G)});return F.slice(-(ae-1)).forEach(function(ft){q[ft]=w[ft]}),k&&(q[G]=k),q}return{DIRS:n,ORD:t,ERR:s,ERR_ZH:r,errMsg:o,PALETTE:a,NAMES:h,BID:O,MAX_THINK:e,MISS_ZH:ee,MISS_EN:fe,FEAT:d,REWARD:sn,NO_DIST:i,KEY:Zt,WS_KEY:oe,LIB_KEY:Nt,LANG_KEY:ve,LIB_MAX:Oe,LIB_BYTES:Ge,NAME_MAX:Nn,UNLOCK:bs,LAB_ONLY:dr,ROBOT_UNLOCK:Ui,toId:zt,COLOR:Dt,clean:at,cleanExpr:H,walk:Y,countBlocks:ut,used:rt,bidOf:K,allowedIn:pt,isKind:f,front:ge,tryMove:et,sense:mt,act:ue,Stop:wt,vm:Vt,run:jt,explore:Qt,pathTo:vt,classify:_,same:ke,sameAnswer:Se,show:Ee,columnH:pe,toJS:St,jsVal:Ft,levelWorld:Et,judge:Ct,starsOf:Yt,playLevel:Me,solveOpt:_e,aiOf:ne,normLab:_s,record:Ni,stars:vs,isOpen:ks,unlocks:ts,unlockAt:yi,robotUnlocked:ti,libNorm:Tt,libSave:Rt,wsPut:Fs,bytes:Ai}})});var n0=0,nf=1,i0=2;var ba=1,s0=2,po=3,er=0,ai=1,Ii=2,fs=0,mo=1,sf=2,rf=3,of=4,r0=5;var wr=100,o0=101,a0=102,l0=103,c0=104,u0=200,h0=201,f0=202,d0=203,af=204,lf=205,p0=206,m0=207,g0=208,y0=209,x0=210,_0=211,v0=212,b0=213,M0=214,Hl=0,Gl=1,Wl=2,oo=3,Xl=4,ql=5,$l=6,Yl=7,cf=0,S0=1,w0=2,Gi=0,uf=1,hf=2,ff=3,df=4,pf=5,mf=6,gf=7;var yf=300,nr=301,Ar=302,wc=303,Ac=304,Ma=306,jl=1e3,os=1001,Zl=1002,Hn=1003,A0=1004;var Sa=1005;var Dn=1006,Ec=1007;var ir=1008;var Si=1009,xf=1010,_f=1011,go=1012,Tc=1013,Wi=1014,Xi=1015,qi=1016,Rc=1017,Cc=1018,yo=1020,vf=35902,bf=35899,Mf=1021,Sf=1022,Pi=1023,as=1026,sr=1027,wf=1028,Ic=1029,rr=1030,Pc=1031;var Lc=1033,wa=33776,Aa=33777,Ea=33778,Ta=33779,Dc=35840,Nc=35841,Uc=35842,kc=35843,Fc=36196,Oc=37492,zc=37496,Bc=37488,Vc=37489,Ra=37490,Hc=37491,Gc=37808,Wc=37809,Xc=37810,qc=37811,$c=37812,Yc=37813,jc=37814,Zc=37815,Jc=37816,Kc=37817,Qc=37818,tu=37819,eu=37820,nu=37821,iu=36492,su=36494,ru=36495,ou=36283,au=36284,Ca=36285,lu=36286;var Qo=2300,Jl=2301,zl=2302,jh=2303,Zh=2400,Jh=2401,Kh=2402;var E0=3200;var Af=0,T0=1,Is="",Sn="srgb",ta="srgb-linear",ea="linear",nn="srgb";var Bl=7680;var R0=519,C0=512,I0=513,P0=514,cu=515,L0=516,D0=517,uu=518,N0=519,Ef=35044;var Tf="300 es",Vi=2e3,na=2001;function E_(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function T_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function U0(){let n=ia("canvas");return n.style.display="block",n}var Cm={},ao=null;function sa(...n){let t="THREE."+n.shift();ao?ao("log",t,...n):console.log(t,...n)}function k0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ie(...n){n=k0(n);let t="THREE."+n.shift();if(ao)ao("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ue(...n){n=k0(n);let t="THREE."+n.shift();if(ao)ao("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Sr(...n){let t=n.join(" ");t in Cm||(Cm[t]=!0,Ie(...n))}function F0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var O0={[Hl]:Gl,[Wl]:$l,[Xl]:Yl,[oo]:ql,[Gl]:Hl,[$l]:Wl,[Yl]:Xl,[ql]:oo},ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vl=Math.PI/180,Kl=180/Math.PI;function Xs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]+"-"+jn[t&255]+jn[t>>8&255]+"-"+jn[t>>16&15|64]+jn[t>>24&255]+"-"+jn[e&63|128]+jn[e>>8&255]+"-"+jn[e>>16&255]+jn[e>>24&255]+jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]).toLowerCase()}function Ke(n,t,e){return Math.max(t,Math.min(e,n))}function R_(n,t){return(n%t+t)%t}function Ah(n,t,e){return(1-e)*n+e*t}function ss(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function cn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Lf=class Lf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ke(this.x,t.x,e.x),this.y=Ke(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ke(this.x,t,e),this.y=Ke(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lf.prototype.isVector2=!0;var Xe=Lf,cs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let h=i[s+0],u=i[s+1],p=i[s+2],f=i[s+3],d=r[o+0],g=r[o+1],v=r[o+2],m=r[o+3];if(f!==m||h!==d||u!==g||p!==v){let _=h*d+u*g+p*v+f*m;_<0&&(d=-d,g=-g,v=-v,m=-m,_=-_);let x=1-a;if(_<.9995){let T=Math.acos(_),O=Math.sin(T);x=Math.sin(x*T)/O,a=Math.sin(a*T)/O,h=h*x+d*a,u=u*x+g*a,p=p*x+v*a,f=f*x+m*a}else{h=h*x+d*a,u=u*x+g*a,p=p*x+v*a,f=f*x+m*a;let T=1/Math.sqrt(h*h+u*u+p*p+f*f);h*=T,u*=T,p*=T,f*=T}}t[e]=h,t[e+1]=u,t[e+2]=p,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],h=i[s+1],u=i[s+2],p=i[s+3],f=r[o],d=r[o+1],g=r[o+2],v=r[o+3];return t[e]=a*v+p*f+h*g-u*d,t[e+1]=h*v+p*d+u*f-a*g,t[e+2]=u*v+p*g+a*d-h*f,t[e+3]=p*v-a*f-h*d-u*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,u=a(i/2),p=a(s/2),f=a(r/2),d=h(i/2),g=h(s/2),v=h(r/2);switch(o){case"XYZ":this._x=d*p*f+u*g*v,this._y=u*g*f-d*p*v,this._z=u*p*v+d*g*f,this._w=u*p*f-d*g*v;break;case"YXZ":this._x=d*p*f+u*g*v,this._y=u*g*f-d*p*v,this._z=u*p*v-d*g*f,this._w=u*p*f+d*g*v;break;case"ZXY":this._x=d*p*f-u*g*v,this._y=u*g*f+d*p*v,this._z=u*p*v+d*g*f,this._w=u*p*f-d*g*v;break;case"ZYX":this._x=d*p*f-u*g*v,this._y=u*g*f+d*p*v,this._z=u*p*v-d*g*f,this._w=u*p*f+d*g*v;break;case"YZX":this._x=d*p*f+u*g*v,this._y=u*g*f+d*p*v,this._z=u*p*v-d*g*f,this._w=u*p*f-d*g*v;break;case"XZY":this._x=d*p*f-u*g*v,this._y=u*g*f-d*p*v,this._z=u*p*v+d*g*f,this._w=u*p*f+d*g*v;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],h=e[9],u=e[2],p=e[6],f=e[10],d=i+a+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(p-h)*g,this._y=(r-u)*g,this._z=(o-s)*g}else if(i>a&&i>f){let g=2*Math.sqrt(1+i-a-f);this._w=(p-h)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+u)/g}else if(a>f){let g=2*Math.sqrt(1+a-i-f);this._w=(r-u)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(h+p)/g}else{let g=2*Math.sqrt(1+f-i-a);this._w=(o-s)/g,this._x=(r+u)/g,this._y=(h+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,h=e._y,u=e._z,p=e._w;return this._x=i*p+o*a+s*u-r*h,this._y=s*p+o*h+r*a-i*u,this._z=r*p+o*u+i*h-s*a,this._w=o*p-i*a-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let h=1-e;if(a<.9995){let u=Math.acos(a),p=Math.sin(u);h=Math.sin(h*u)/p,e=Math.sin(e*u)/p,this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this._onChangeCallback()}else this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Df=class Df{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Im.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Im.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,h=t.w,u=2*(o*s-a*i),p=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+h*u+o*f-a*p,this.y=i+h*p+a*u-r*f,this.z=s+h*f+r*p-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ke(this.x,t.x,e.x),this.y=Ke(this.y,t.y,e.y),this.z=Ke(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ke(this.x,t,e),this.y=Ke(this.y,t,e),this.z=Ke(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=s*h-r*a,this.y=r*o-i*h,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Eh.copy(this).projectOnVector(t),this.sub(Eh)}reflect(t){return this.sub(Eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Df.prototype.isVector3=!0;var ot=Df,Eh=new ot,Im=new cs,Nf=class Nf{constructor(t,e,i,s,r,o,a,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,h,u)}set(t,e,i,s,r,o,a,h,u){let p=this.elements;return p[0]=t,p[1]=s,p[2]=a,p[3]=e,p[4]=r,p[5]=h,p[6]=i,p[7]=o,p[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],h=i[6],u=i[1],p=i[4],f=i[7],d=i[2],g=i[5],v=i[8],m=s[0],_=s[3],x=s[6],T=s[1],O=s[4],R=s[7],L=s[2],N=s[5],D=s[8];return r[0]=o*m+a*T+h*L,r[3]=o*_+a*O+h*N,r[6]=o*x+a*R+h*D,r[1]=u*m+p*T+f*L,r[4]=u*_+p*O+f*N,r[7]=u*x+p*R+f*D,r[2]=d*m+g*T+v*L,r[5]=d*_+g*O+v*N,r[8]=d*x+g*R+v*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],u=t[7],p=t[8];return e*o*p-e*a*u-i*r*p+i*a*h+s*r*u-s*o*h}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],u=t[7],p=t[8],f=p*o-a*u,d=a*h-p*r,g=u*r-o*h,v=e*f+i*d+s*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/v;return t[0]=f*m,t[1]=(s*u-p*i)*m,t[2]=(a*i-s*o)*m,t[3]=d*m,t[4]=(p*e-s*h)*m,t[5]=(s*r-a*e)*m,t[6]=g*m,t[7]=(i*h-u*e)*m,t[8]=(o*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let h=Math.cos(r),u=Math.sin(r);return this.set(i*h,i*u,-i*(h*o+u*a)+o+t,-s*u,s*h,-s*(-u*o+h*a)+a+e,0,0,1),this}scale(t,e){return Sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(t,e)),this}rotate(t){return Sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-t)),this}translate(t,e){return Sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Nf.prototype.isMatrix3=!0;var Be=Nf,Th=new Be,Pm=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lm=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function C_(){let n={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===nn&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===nn&&(s.r=ro(s.r),s.g=ro(s.g),s.b=ro(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ta]:{primaries:t,whitePoint:i,transfer:ea,toXYZ:Pm,fromXYZ:Lm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:i,transfer:nn,toXYZ:Pm,fromXYZ:Lm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var Ze=C_();function Cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ro(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Hr,Ql=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Hr===void 0&&(Hr=ia("canvas")),Hr.width=t.width,Hr.height=t.height;let s=Hr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Hr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ia("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cs(e[i]/255)*255):e[i]=Cs(e[i]);return{data:e,width:t.width,height:t.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},I_=0,lo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:I_++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rh(s[o].image)):r.push(Rh(s[o]))}else r=Rh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Rh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ql.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var P_=0,Ch=new ot,qn=class n extends ls{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=os,s=os,r=Dn,o=ir,a=Pi,h=Si,u=n.DEFAULT_ANISOTROPY,p=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=Xs(),this.name="",this.source=new lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jl:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case Zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jl:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case Zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=yf;qn.DEFAULT_ANISOTROPY=1;var Uf=class Uf{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,h=t.elements,u=h[0],p=h[4],f=h[8],d=h[1],g=h[5],v=h[9],m=h[2],_=h[6],x=h[10];if(Math.abs(p-d)<.01&&Math.abs(f-m)<.01&&Math.abs(v-_)<.01){if(Math.abs(p+d)<.1&&Math.abs(f+m)<.1&&Math.abs(v+_)<.1&&Math.abs(u+g+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let O=(u+1)/2,R=(g+1)/2,L=(x+1)/2,N=(p+d)/4,D=(f+m)/4,A=(v+_)/4;return O>R&&O>L?O<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(O),s=N/i,r=D/i):R>L?R<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),i=N/s,r=A/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=D/r,s=A/r),this.set(i,s,r,e),this}let T=Math.sqrt((_-v)*(_-v)+(f-m)*(f-m)+(d-p)*(d-p));return Math.abs(T)<.001&&(T=1),this.x=(_-v)/T,this.y=(f-m)/T,this.z=(d-p)/T,this.w=Math.acos((u+g+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ke(this.x,t.x,e.x),this.y=Ke(this.y,t.y,e.y),this.z=Ke(this.z,t.z,e.z),this.w=Ke(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ke(this.x,t,e),this.y=Ke(this.y,t,e),this.z=Ke(this.z,t,e),this.w=Ke(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uf.prototype.isVector4=!0;var An=Uf,tc=class extends ls{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new An(0,0,t,e),this.scissorTest=!1,this.viewport=new An(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new qn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new lo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends tc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ra=class extends qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Sc=class Sc{constructor(t,e,i,s,r,o,a,h,u,p,f,d,g,v,m,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,h,u,p,f,d,g,v,m,_)}set(t,e,i,s,r,o,a,h,u,p,f,d,g,v,m,_){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=h,x[2]=u,x[6]=p,x[10]=f,x[14]=d,x[3]=g,x[7]=v,x[11]=m,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Gr.setFromMatrixColumn(t,0).length(),r=1/Gr.setFromMatrixColumn(t,1).length(),o=1/Gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),h=Math.cos(s),u=Math.sin(s),p=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*p,g=o*f,v=a*p,m=a*f;e[0]=h*p,e[4]=-h*f,e[8]=u,e[1]=g+v*u,e[5]=d-m*u,e[9]=-a*h,e[2]=m-d*u,e[6]=v+g*u,e[10]=o*h}else if(t.order==="YXZ"){let d=h*p,g=h*f,v=u*p,m=u*f;e[0]=d+m*a,e[4]=v*a-g,e[8]=o*u,e[1]=o*f,e[5]=o*p,e[9]=-a,e[2]=g*a-v,e[6]=m+d*a,e[10]=o*h}else if(t.order==="ZXY"){let d=h*p,g=h*f,v=u*p,m=u*f;e[0]=d-m*a,e[4]=-o*f,e[8]=v+g*a,e[1]=g+v*a,e[5]=o*p,e[9]=m-d*a,e[2]=-o*u,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){let d=o*p,g=o*f,v=a*p,m=a*f;e[0]=h*p,e[4]=v*u-g,e[8]=d*u+m,e[1]=h*f,e[5]=m*u+d,e[9]=g*u-v,e[2]=-u,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){let d=o*h,g=o*u,v=a*h,m=a*u;e[0]=h*p,e[4]=m-d*f,e[8]=v*f+g,e[1]=f,e[5]=o*p,e[9]=-a*p,e[2]=-u*p,e[6]=g*f+v,e[10]=d-m*f}else if(t.order==="XZY"){let d=o*h,g=o*u,v=a*h,m=a*u;e[0]=h*p,e[4]=-f,e[8]=u*p,e[1]=d*f+m,e[5]=o*p,e[9]=g*f-v,e[2]=v*f-g,e[6]=a*p,e[10]=m*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(L_,t,D_)}lookAt(t,e,i){let s=this.elements;return vi.subVectors(t,e),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Bs.crossVectors(i,vi),Bs.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Bs.crossVectors(i,vi)),Bs.normalize(),ul.crossVectors(vi,Bs),s[0]=Bs.x,s[4]=ul.x,s[8]=vi.x,s[1]=Bs.y,s[5]=ul.y,s[9]=vi.y,s[2]=Bs.z,s[6]=ul.z,s[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],h=i[8],u=i[12],p=i[1],f=i[5],d=i[9],g=i[13],v=i[2],m=i[6],_=i[10],x=i[14],T=i[3],O=i[7],R=i[11],L=i[15],N=s[0],D=s[4],A=s[8],C=s[12],U=s[1],H=s[5],Q=s[9],nt=s[13],$=s[2],at=s[6],_t=s[10],Y=s[14],ut=s[3],K=s[7],rt=s[11],pt=s[15];return r[0]=o*N+a*U+h*$+u*ut,r[4]=o*D+a*H+h*at+u*K,r[8]=o*A+a*Q+h*_t+u*rt,r[12]=o*C+a*nt+h*Y+u*pt,r[1]=p*N+f*U+d*$+g*ut,r[5]=p*D+f*H+d*at+g*K,r[9]=p*A+f*Q+d*_t+g*rt,r[13]=p*C+f*nt+d*Y+g*pt,r[2]=v*N+m*U+_*$+x*ut,r[6]=v*D+m*H+_*at+x*K,r[10]=v*A+m*Q+_*_t+x*rt,r[14]=v*C+m*nt+_*Y+x*pt,r[3]=T*N+O*U+R*$+L*ut,r[7]=T*D+O*H+R*at+L*K,r[11]=T*A+O*Q+R*_t+L*rt,r[15]=T*C+O*nt+R*Y+L*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],h=t[9],u=t[13],p=t[2],f=t[6],d=t[10],g=t[14],v=t[3],m=t[7],_=t[11],x=t[15],T=h*g-u*d,O=a*g-u*f,R=a*d-h*f,L=o*g-u*p,N=o*d-h*p,D=o*f-a*p;return e*(m*T-_*O+x*R)-i*(v*T-_*L+x*N)+s*(v*O-m*L+x*D)-r*(v*R-m*N+_*D)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],h=t[2],u=t[6],p=t[10];return e*(o*p-a*u)-i*(r*p-a*h)+s*(r*u-o*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],u=t[7],p=t[8],f=t[9],d=t[10],g=t[11],v=t[12],m=t[13],_=t[14],x=t[15],T=e*a-i*o,O=e*h-s*o,R=e*u-r*o,L=i*h-s*a,N=i*u-r*a,D=s*u-r*h,A=p*m-f*v,C=p*_-d*v,U=p*x-g*v,H=f*_-d*m,Q=f*x-g*m,nt=d*x-g*_,$=T*nt-O*Q+R*H+L*U-N*C+D*A;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let at=1/$;return t[0]=(a*nt-h*Q+u*H)*at,t[1]=(s*Q-i*nt-r*H)*at,t[2]=(m*D-_*N+x*L)*at,t[3]=(d*N-f*D-g*L)*at,t[4]=(h*U-o*nt-u*C)*at,t[5]=(e*nt-s*U+r*C)*at,t[6]=(_*R-v*D-x*O)*at,t[7]=(p*D-d*R+g*O)*at,t[8]=(o*Q-a*U+u*A)*at,t[9]=(i*U-e*Q-r*A)*at,t[10]=(v*N-m*R+x*T)*at,t[11]=(f*R-p*N-g*T)*at,t[12]=(a*C-o*H-h*A)*at,t[13]=(e*H-i*C+s*A)*at,t[14]=(m*O-v*L-_*T)*at,t[15]=(p*L-f*O+d*T)*at,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,h=t.z,u=r*o,p=r*a;return this.set(u*o+i,u*a-s*h,u*h+s*a,0,u*a+s*h,p*a+i,p*h-s*o,0,u*h-s*a,p*h+s*o,r*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,u=r+r,p=o+o,f=a+a,d=r*u,g=r*p,v=r*f,m=o*p,_=o*f,x=a*f,T=h*u,O=h*p,R=h*f,L=i.x,N=i.y,D=i.z;return s[0]=(1-(m+x))*L,s[1]=(g+R)*L,s[2]=(v-O)*L,s[3]=0,s[4]=(g-R)*N,s[5]=(1-(d+x))*N,s[6]=(_+T)*N,s[7]=0,s[8]=(v+O)*D,s[9]=(_-T)*D,s[10]=(1-(d+m))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Gr.set(s[0],s[1],s[2]).length(),a=Gr.set(s[4],s[5],s[6]).length(),h=Gr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Fi.copy(this);let u=1/o,p=1/a,f=1/h;return Fi.elements[0]*=u,Fi.elements[1]*=u,Fi.elements[2]*=u,Fi.elements[4]*=p,Fi.elements[5]*=p,Fi.elements[6]*=p,Fi.elements[8]*=f,Fi.elements[9]*=f,Fi.elements[10]*=f,e.setFromRotationMatrix(Fi),i.x=o,i.y=a,i.z=h,this}makePerspective(t,e,i,s,r,o,a=Vi,h=!1){let u=this.elements,p=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),g=(i+s)/(i-s),v,m;if(h)v=r/(o-r),m=o*r/(o-r);else if(a===Vi)v=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===na)v=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=p,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=f,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=m,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Vi,h=!1){let u=this.elements,p=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),g=-(i+s)/(i-s),v,m;if(h)v=1/(o-r),m=o/(o-r);else if(a===Vi)v=-2/(o-r),m=-(o+r)/(o-r);else if(a===na)v=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=p,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=f,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=v,u[14]=m,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Sc.prototype.isMatrix4=!0;var _n=Sc,Gr=new ot,Fi=new _n,L_=new ot(0,0,0),D_=new ot(1,1,1),Bs=new ot,ul=new ot,vi=new ot,Dm=new _n,Nm=new cs,qs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],h=s[1],u=s[5],p=s[9],f=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-p,g),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Dm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nm.setFromEuler(this),this.setFromQuaternion(Nm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qs.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},N_=0,Um=new ot,Wr=new cs,ws=new _n,hl=new ot,Xo=new ot,U_=new ot,k_=new cs,km=new ot(1,0,0),Fm=new ot(0,1,0),Om=new ot(0,0,1),zm={type:"added"},F_={type:"removed"},Xr={type:"childadded",child:null},Ih={type:"childremoved",child:null},ri=class n extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N_++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new ot,e=new qs,i=new cs,s=new ot(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _n},normalMatrix:{value:new Be}}),this.matrix=new _n,this.matrixWorld=new _n,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(km,t)}rotateY(t){return this.rotateOnAxis(Fm,t)}rotateZ(t){return this.rotateOnAxis(Om,t)}translateOnAxis(t,e){return Um.copy(t).applyQuaternion(this.quaternion),this.position.add(Um.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(km,t)}translateY(t){return this.translateOnAxis(Fm,t)}translateZ(t){return this.translateOnAxis(Om,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hl.copy(t):hl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt(Xo,hl,this.up):ws.lookAt(hl,Xo,this.up),this.quaternion.setFromRotationMatrix(ws),s&&(ws.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(ws),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zm),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(F_),Ih.child=t,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ws.multiply(t.parent.matrixWorld)),t.applyMatrix4(ws),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zm),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,t,U_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,k_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let u=0,p=h.length;u<p;u++){let f=h[u];r(t.shapes,f)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,u=this.material.length;h<u;h++)a.push(r(t.materials,this.material[h]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(t.animations,h))}}if(e){let a=o(t.geometries),h=o(t.materials),u=o(t.textures),p=o(t.images),f=o(t.shapes),d=o(t.skeletons),g=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),h.length>0&&(i.materials=h),u.length>0&&(i.textures=u),p.length>0&&(i.images=p),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){let h=[];for(let u in a){let p=a[u];delete p.metadata,h.push(p)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ri.DEFAULT_UP=new ot(0,1,0);ri.DEFAULT_MATRIX_AUTO_UPDATE=!0;ri.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=class extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},O_={type:"move"},co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let m of t.hand.values()){let _=e.getJointPose(m,i),x=this._getHandJoint(u,m);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}let p=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=p.position.distanceTo(f.position),g=.02,v=.005;u.inputState.pinching&&d>g+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&d<=g-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O_)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new wn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs={h:0,s:0,l:0},fl={h:0,s:0,l:0};function Ph(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Pe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ze.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ze.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ze.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ze.workingColorSpace){if(t=R_(t,1),e=Ke(e,0,1),i=Ke(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ph(o,r,t+1/3),this.g=Ph(o,r,t),this.b=Ph(o,r,t-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let i=z0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=ro(t.r),this.g=ro(t.g),this.b=ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Ze.workingToColorSpace(Zn.copy(this),t),Math.round(Ke(Zn.r*255,0,255))*65536+Math.round(Ke(Zn.g*255,0,255))*256+Math.round(Ke(Zn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ze.workingColorSpace){Ze.workingToColorSpace(Zn.copy(this),e);let i=Zn.r,s=Zn.g,r=Zn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),h,u,p=(a+o)/2;if(a===o)h=0,u=0;else{let f=o-a;switch(u=p<=.5?f/(o+a):f/(2-o-a),o){case i:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-i)/f+2;break;case r:h=(i-s)/f+4;break}h/=6}return t.h=h,t.s=u,t.l=p,t}getRGB(t,e=Ze.workingColorSpace){return Ze.workingToColorSpace(Zn.copy(this),e),t.r=Zn.r,t.g=Zn.g,t.b=Zn.b,t}getStyle(t=Sn){Ze.workingToColorSpace(Zn.copy(this),t);let e=Zn.r,i=Zn.g,s=Zn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Vs),this.setHSL(Vs.h+t,Vs.s+e,Vs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vs),t.getHSL(fl);let i=Ah(Vs.h,fl.h,e),s=Ah(Vs.s,fl.s,e),r=Ah(Vs.l,fl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new Pe;Pe.NAMES=z0;var aa=class extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qs,this.environmentIntensity=1,this.environmentRotation=new qs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oi=new ot,As=new ot,Lh=new ot,Es=new ot,qr=new ot,$r=new ot,Bm=new ot,Dh=new ot,Nh=new ot,Uh=new ot,kh=new An,Fh=new An,Oh=new An,rs=class n{constructor(t=new ot,e=new ot,i=new ot){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Oi.subVectors(t,e),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Oi.subVectors(s,e),As.subVectors(i,e),Lh.subVectors(t,e);let o=Oi.dot(Oi),a=Oi.dot(As),h=Oi.dot(Lh),u=As.dot(As),p=As.dot(Lh),f=o*u-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(u*h-a*p)*d,v=(o*p-a*h)*d;return r.set(1-g-v,v,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Es)===null?!1:Es.x>=0&&Es.y>=0&&Es.x+Es.y<=1}static getInterpolation(t,e,i,s,r,o,a,h){return this.getBarycoord(t,e,i,s,Es)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Es.x),h.addScaledVector(o,Es.y),h.addScaledVector(a,Es.z),h)}static getInterpolatedAttribute(t,e,i,s,r,o){return kh.setScalar(0),Fh.setScalar(0),Oh.setScalar(0),kh.fromBufferAttribute(t,e),Fh.fromBufferAttribute(t,i),Oh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(kh,r.x),o.addScaledVector(Fh,r.y),o.addScaledVector(Oh,r.z),o}static isFrontFacing(t,e,i,s){return Oi.subVectors(i,e),As.subVectors(t,e),Oi.cross(As).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),As.subVectors(this.a,this.b),Oi.cross(As).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;qr.subVectors(s,i),$r.subVectors(r,i),Dh.subVectors(t,i);let h=qr.dot(Dh),u=$r.dot(Dh);if(h<=0&&u<=0)return e.copy(i);Nh.subVectors(t,s);let p=qr.dot(Nh),f=$r.dot(Nh);if(p>=0&&f<=p)return e.copy(s);let d=h*f-p*u;if(d<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(i).addScaledVector(qr,o);Uh.subVectors(t,r);let g=qr.dot(Uh),v=$r.dot(Uh);if(v>=0&&g<=v)return e.copy(r);let m=g*u-h*v;if(m<=0&&u>=0&&v<=0)return a=u/(u-v),e.copy(i).addScaledVector($r,a);let _=p*v-g*f;if(_<=0&&f-p>=0&&g-v>=0)return Bm.subVectors(r,s),a=(f-p)/(f-p+(g-v)),e.copy(s).addScaledVector(Bm,a);let x=1/(_+m+d);return o=m*x,a=d*x,e.copy(i).addScaledVector(qr,o).addScaledVector($r,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$s=class{constructor(t=new ot(1/0,1/0,1/0),e=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zi):zi.fromBufferAttribute(r,o),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dl.copy(i.boundingBox)),dl.applyMatrix4(t.matrixWorld),this.union(dl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qo),pl.subVectors(this.max,qo),Yr.subVectors(t.a,qo),jr.subVectors(t.b,qo),Zr.subVectors(t.c,qo),Hs.subVectors(jr,Yr),Gs.subVectors(Zr,jr),_r.subVectors(Yr,Zr);let e=[0,-Hs.z,Hs.y,0,-Gs.z,Gs.y,0,-_r.z,_r.y,Hs.z,0,-Hs.x,Gs.z,0,-Gs.x,_r.z,0,-_r.x,-Hs.y,Hs.x,0,-Gs.y,Gs.x,0,-_r.y,_r.x,0];return!zh(e,Yr,jr,Zr,pl)||(e=[1,0,0,0,1,0,0,0,1],!zh(e,Yr,jr,Zr,pl))?!1:(ml.crossVectors(Hs,Gs),e=[ml.x,ml.y,ml.z],zh(e,Yr,jr,Zr,pl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ts=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],zi=new ot,dl=new $s,Yr=new ot,jr=new ot,Zr=new ot,Hs=new ot,Gs=new ot,_r=new ot,qo=new ot,pl=new ot,ml=new ot,vr=new ot;function zh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){vr.fromArray(n,r);let a=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),h=t.dot(vr),u=e.dot(vr),p=i.dot(vr);if(Math.max(-Math.max(h,u,p),Math.min(h,u,p))>a)return!1}return!0}var Ln=new ot,gl=new Xe,z_=0,Tn=class extends ls{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ef,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)gl.fromBufferAttribute(this,e),gl.applyMatrix3(t),this.setXY(e,gl.x,gl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix3(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ss(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=cn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array),s=cn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var la=class extends Tn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ca=class extends Tn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Cn=class extends Tn{constructor(t,e,i){super(new Float32Array(t),e,i)}},B_=new $s,$o=new ot,Bh=new ot,Ys=class{constructor(t=new ot,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):B_.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$o.subVectors(t,this.center);let e=$o.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector($o,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($o.copy(t.center).add(Bh)),this.expandByPoint($o.copy(t.center).sub(Bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},V_=0,Ci=new _n,Vh=new ri,Jr=new ot,bi=new $s,Yo=new $s,Vn=new ot,In=class n extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(E_(t)?ca:la)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Be().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,i){return Ci.makeTranslation(t,e,i),this.applyMatrix4(Ci),this}scale(t,e,i){return Ci.makeScale(t,e,i),this.applyMatrix4(Ci),this}lookAt(t){return Vh.lookAt(t),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Cn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(t){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(Vn.addVectors(bi.min,Yo.min),bi.expandByPoint(Vn),Vn.addVectors(bi.max,Yo.max),bi.expandByPoint(Vn)):(bi.expandByPoint(Yo.min),bi.expandByPoint(Yo.max))}bi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Vn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Vn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],h=this.morphTargetsRelative;for(let u=0,p=a.count;u<p;u++)Vn.fromBufferAttribute(a,u),h&&(Jr.fromBufferAttribute(t,u),Vn.add(Jr)),s=Math.max(s,i.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],h=[];for(let A=0;A<i.count;A++)a[A]=new ot,h[A]=new ot;let u=new ot,p=new ot,f=new ot,d=new Xe,g=new Xe,v=new Xe,m=new ot,_=new ot;function x(A,C,U){u.fromBufferAttribute(i,A),p.fromBufferAttribute(i,C),f.fromBufferAttribute(i,U),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,U),p.sub(u),f.sub(u),g.sub(d),v.sub(d);let H=1/(g.x*v.y-v.x*g.y);isFinite(H)&&(m.copy(p).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(H),_.copy(f).multiplyScalar(g.x).addScaledVector(p,-v.x).multiplyScalar(H),a[A].add(m),a[C].add(m),a[U].add(m),h[A].add(_),h[C].add(_),h[U].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let A=0,C=T.length;A<C;++A){let U=T[A],H=U.start,Q=U.count;for(let nt=H,$=H+Q;nt<$;nt+=3)x(t.getX(nt+0),t.getX(nt+1),t.getX(nt+2))}let O=new ot,R=new ot,L=new ot,N=new ot;function D(A){L.fromBufferAttribute(s,A),N.copy(L);let C=a[A];O.copy(C),O.sub(L.multiplyScalar(L.dot(C))).normalize(),R.crossVectors(N,C);let H=R.dot(h[A])<0?-1:1;o.setXYZW(A,O.x,O.y,O.z,H)}for(let A=0,C=T.length;A<C;++A){let U=T[A],H=U.start,Q=U.count;for(let nt=H,$=H+Q;nt<$;nt+=3)D(t.getX(nt+0)),D(t.getX(nt+1)),D(t.getX(nt+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new ot,r=new ot,o=new ot,a=new ot,h=new ot,u=new ot,p=new ot,f=new ot;if(t)for(let d=0,g=t.count;d<g;d+=3){let v=t.getX(d+0),m=t.getX(d+1),_=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,_),p.subVectors(o,r),f.subVectors(s,r),p.cross(f),a.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),u.fromBufferAttribute(i,_),a.add(p),h.add(p),u.add(p),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(m,h.x,h.y,h.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),p.subVectors(o,r),f.subVectors(s,r),p.cross(f),i.setXYZ(d+0,p.x,p.y,p.z),i.setXYZ(d+1,p.x,p.y,p.z),i.setXYZ(d+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Vn.fromBufferAttribute(t,e),Vn.normalize(),t.setXYZ(e,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(a,h){let u=a.array,p=a.itemSize,f=a.normalized,d=new u.constructor(h.length*p),g=0,v=0;for(let m=0,_=h.length;m<_;m++){a.isInterleavedBufferAttribute?g=h[m]*a.data.stride+a.offset:g=h[m]*p;for(let x=0;x<p;x++)d[v++]=u[g++]}return new Tn(d,p,f)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let h=s[a],u=t(h,i);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let h=[],u=r[a];for(let p=0,f=u.length;p<f;p++){let d=u[p],g=t(d,i);h.push(g)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let u=i[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],p=[];for(let f=0,d=u.length;f<d;f++){let g=u[f];p.push(g.toJSON(t.data))}p.length>0&&(s[h]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let u in s){let p=s[u];this.setAttribute(u,p.clone(e))}let r=t.morphAttributes;for(let u in r){let p=[],f=r[u];for(let d=0,g=f.length;d<g;d++)p.push(f[d].clone(e));this.morphAttributes[u]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,p=o.length;u<p;u++){let f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},nc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ef,this.updateRanges=[],this.version=0,this.uuid=Xs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},si=new ot,ua=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)si.fromBufferAttribute(this,e),si.applyMatrix4(t),this.setXYZ(e,si.x,si.y,si.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)si.fromBufferAttribute(this,e),si.applyNormalMatrix(t),this.setXYZ(e,si.x,si.y,si.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)si.fromBufferAttribute(this,e),si.transformDirection(t),this.setXYZ(e,si.x,si.y,si.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ss(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=cn(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=cn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=cn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=cn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=cn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ss(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ss(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ss(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ss(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array),s=cn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hh=new ot,H_=new ot,G_=new Be,Bi=class{constructor(t=new ot(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Hh.subVectors(i,e).cross(H_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||G_.getNormalMatrix(t),s=this.coplanarPoint(Hh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},W_=0,us=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=mo,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=af,this.blendDst=lf,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=R0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bl,this.stencilZFail=Bl,this.stencilZPass=Bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Bi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hi=class extends us{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kr,jo=new ot,Qr=new ot,to=new ot,eo=new Xe,Zo=new Xe,B0=new _n,yl=new ot,Jo=new ot,xl=new ot,Vm=new Xe,Gh=new Xe,Hm=new Xe,hs=class extends ri{constructor(t=new Hi){if(super(),this.isSprite=!0,this.type="Sprite",Kr===void 0){Kr=new In;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new nc(e,5);Kr.setIndex([0,1,2,0,2,3]),Kr.setAttribute("position",new ua(i,3,0,!1)),Kr.setAttribute("uv",new ua(i,2,3,!1))}this.geometry=Kr,this.material=t,this.center=new Xe(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),B0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),to.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-to.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;_l(yl.set(-.5,-.5,0),to,o,Qr,s,r),_l(Jo.set(.5,-.5,0),to,o,Qr,s,r),_l(xl.set(.5,.5,0),to,o,Qr,s,r),Vm.set(0,0),Gh.set(1,0),Hm.set(1,1);let a=t.ray.intersectTriangle(yl,Jo,xl,!1,jo);if(a===null&&(_l(Jo.set(-.5,.5,0),to,o,Qr,s,r),Gh.set(0,1),a=t.ray.intersectTriangle(yl,xl,Jo,!1,jo),a===null))return;let h=t.ray.origin.distanceTo(jo);h<t.near||h>t.far||e.push({distance:h,point:jo.clone(),uv:rs.getInterpolation(jo,yl,Jo,xl,Vm,Gh,Hm,new Xe),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function _l(n,t,e,i,s,r){eo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Zo.x=r*eo.x-s*eo.y,Zo.y=s*eo.x+r*eo.y):Zo.copy(eo),n.copy(t),n.x+=Zo.x,n.y+=Zo.y,n.applyMatrix4(B0)}var Rs=new ot,Wh=new ot,vl=new ot,bl=new ot,uo=class{constructor(t=new ot,e=new ot(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rs.copy(this.origin).addScaledVector(this.direction,e),Rs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wh.copy(t).add(e).multiplyScalar(.5),vl.copy(e).sub(t).normalize(),bl.copy(this.origin).sub(Wh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vl),a=bl.dot(this.direction),h=-bl.dot(vl),u=bl.lengthSq(),p=Math.abs(1-o*o),f,d,g,v;if(p>0)if(f=o*h-a,d=o*a-h,v=r*p,f>=0)if(d>=-v)if(d<=v){let m=1/p;f*=m,d*=m,g=f*(f+o*d+2*a)+d*(o*f+d+2*h)+u}else d=r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*h)+u;else d=-r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*h)+u;else d<=-v?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-h),r),g=-f*f+d*(d+2*h)+u):d<=v?(f=0,d=Math.min(Math.max(-r,-h),r),g=d*(d+2*h)+u):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-h),r),g=-f*f+d*(d+2*h)+u);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*h)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wh).addScaledVector(vl,d),g}intersectSphere(t,e){if(t.radius<0)return null;Rs.subVectors(t.center,this.origin);let i=Rs.dot(this.direction),s=Rs.dot(Rs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,h=i+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,h,u=1/this.direction.x,p=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(i=(t.min.x-d.x)*u,s=(t.max.x-d.x)*u):(i=(t.max.x-d.x)*u,s=(t.min.x-d.x)*u),p>=0?(r=(t.min.y-d.y)*p,o=(t.max.y-d.y)*p):(r=(t.max.y-d.y)*p,o=(t.min.y-d.y)*p),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,h=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,h=(t.min.z-d.z)*f),i>h||a>s)||((a>i||i!==i)&&(i=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Rs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,h=a.x,u=a.y,p=a.z,f=t.x-o.x,d=t.y-o.y,g=t.z-o.z,v=e.x-o.x,m=e.y-o.y,_=e.z-o.z,x=i.x-o.x,T=i.y-o.y,O=i.z-o.z,R=Math.abs(h),L=Math.abs(u),N=Math.abs(p),D,A,C,U,H,Q,nt,$,at,_t,Y,ut;if(R>=L&&R>=N?(C=h,Q=f,at=v,ut=x,h>=0?(D=u,A=p,U=d,H=g,nt=m,$=_,_t=T,Y=O):(D=p,A=u,U=g,H=d,nt=_,$=m,_t=O,Y=T)):L>=N?(C=u,Q=d,at=m,ut=T,u>=0?(D=p,A=h,U=g,H=f,nt=_,$=v,_t=O,Y=x):(D=h,A=p,U=f,H=g,nt=v,$=_,_t=x,Y=O)):(C=p,Q=g,at=_,ut=O,p>=0?(D=h,A=u,U=f,H=d,nt=v,$=m,_t=x,Y=T):(D=u,A=h,U=d,H=f,nt=m,$=v,_t=T,Y=x)),C===0)return null;let K=D/C,rt=A/C,pt=1/C,Dt=U-K*Q,zt=H-rt*Q,ge=nt-K*at,Wt=$-rt*at,he=_t-K*ut,st=Y-rt*ut,et=he*Wt-st*ge,mt=Dt*st-zt*he,wt=ge*zt-Wt*Dt;if(s){if(et<0||mt<0||wt<0)return null}else if((et<0||mt<0||wt<0)&&(et>0||mt>0||wt>0))return null;let ht=et+mt+wt;if(ht===0)return null;let te=pt*(et*Q+mt*at+wt*ut);return(ht>0?te<0:te>0)?null:this.at(te/ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gn=class extends us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qs,this.combine=cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gm=new _n,br=new uo,Ml=new Ys,Wm=new ot,Sl=new ot,wl=new ot,Al=new ot,Xh=new ot,El=new ot,Xm=new ot,Tl=new ot,$e=class extends ri{constructor(t=new In,e=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){El.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let p=a[h],f=r[h];p!==0&&(Xh.fromBufferAttribute(f,t),o?El.addScaledVector(Xh,p):El.addScaledVector(Xh.sub(e),p))}e.add(El)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(r),br.copy(t.ray).recast(t.near),!(Ml.containsPoint(br.origin)===!1&&(br.intersectSphere(Ml,Wm)===null||br.origin.distanceToSquared(Wm)>(t.far-t.near)**2))&&(Gm.copy(r).invert(),br.copy(t.ray).applyMatrix4(Gm),!(i.boundingBox!==null&&br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,br)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,u=r.attributes.uv,p=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,m=d.length;v<m;v++){let _=d[v],x=o[_.materialIndex],T=Math.max(_.start,g.start),O=Math.min(a.count,Math.min(_.start+_.count,g.start+g.count));for(let R=T,L=O;R<L;R+=3){let N=a.getX(R),D=a.getX(R+1),A=a.getX(R+2);s=Rl(this,x,t,i,u,p,f,N,D,A),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let v=Math.max(0,g.start),m=Math.min(a.count,g.start+g.count);for(let _=v,x=m;_<x;_+=3){let T=a.getX(_),O=a.getX(_+1),R=a.getX(_+2);s=Rl(this,o,t,i,u,p,f,T,O,R),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let v=0,m=d.length;v<m;v++){let _=d[v],x=o[_.materialIndex],T=Math.max(_.start,g.start),O=Math.min(h.count,Math.min(_.start+_.count,g.start+g.count));for(let R=T,L=O;R<L;R+=3){let N=R,D=R+1,A=R+2;s=Rl(this,x,t,i,u,p,f,N,D,A),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let v=Math.max(0,g.start),m=Math.min(h.count,g.start+g.count);for(let _=v,x=m;_<x;_+=3){let T=_,O=_+1,R=_+2;s=Rl(this,o,t,i,u,p,f,T,O,R),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function X_(n,t,e,i,s,r,o,a){let h;if(t.side===ai?h=i.intersectTriangle(o,r,s,!0,a):h=i.intersectTriangle(s,r,o,t.side===er,a),h===null)return null;Tl.copy(a),Tl.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo(Tl);return u<e.near||u>e.far?null:{distance:u,point:Tl.clone(),object:n}}function Rl(n,t,e,i,s,r,o,a,h,u){n.getVertexPosition(a,Sl),n.getVertexPosition(h,wl),n.getVertexPosition(u,Al);let p=X_(n,t,e,i,Sl,wl,Al,Xm);if(p){let f=new ot;rs.getBarycoord(Xm,Sl,wl,Al,f),s&&(p.uv=rs.getInterpolatedAttribute(s,a,h,u,f,new Xe)),r&&(p.uv1=rs.getInterpolatedAttribute(r,a,h,u,f,new Xe)),o&&(p.normal=rs.getInterpolatedAttribute(o,a,h,u,f,new ot),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let d={a,b:h,c:u,normal:new ot,materialIndex:0};rs.getNormal(Sl,wl,Al,d.normal),p.face=d,p.barycoord=f}return p}var ic=class extends qn{constructor(t=null,e=1,i=1,s,r,o,a,h,u=Hn,p=Hn,f,d){super(null,o,a,h,u,p,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=new Ys,q_=new Xe(.5,.5),Cl=new ot,ha=class{constructor(t=new Bi,e=new Bi,i=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],h=r[2],u=r[3],p=r[4],f=r[5],d=r[6],g=r[7],v=r[8],m=r[9],_=r[10],x=r[11],T=r[12],O=r[13],R=r[14],L=r[15];if(s[0].setComponents(u-o,g-p,x-v,L-T).normalize(),s[1].setComponents(u+o,g+p,x+v,L+T).normalize(),s[2].setComponents(u+a,g+f,x+m,L+O).normalize(),s[3].setComponents(u-a,g-f,x-m,L-O).normalize(),i)s[4].setComponents(h,d,_,R).normalize(),s[5].setComponents(u-h,g-d,x-_,L-R).normalize();else if(s[4].setComponents(u-h,g-d,x-_,L-R).normalize(),e===Vi)s[5].setComponents(u+h,g+d,x+_,L+R).normalize();else if(e===na)s[5].setComponents(h,d,_,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(t){Mr.center.set(0,0,0);let e=q_.distanceTo(t.center);return Mr.radius=.7071067811865476+e,Mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Cl.x=s.normal.x>0?t.max.x:t.min.x,Cl.y=s.normal.y>0?t.max.y:t.min.y,Cl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var js=class extends us{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sc=new ot,rc=new ot,qm=new _n,Ko=new uo,Il=new Ys,qh=new ot,$m=new ot,oc=class extends ri{constructor(t=new In,e=new js){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)sc.fromBufferAttribute(e,s-1),rc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=sc.distanceTo(rc);t.setAttribute("lineDistance",new Cn(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(s),Il.radius+=r,t.ray.intersectsSphere(Il)===!1)return;qm.copy(s).invert(),Ko.copy(t.ray).applyMatrix4(qm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=this.isLineSegments?2:1,p=i.index,d=i.attributes.position;if(p!==null){let g=Math.max(0,o.start),v=Math.min(p.count,o.start+o.count);for(let m=g,_=v-1;m<_;m+=u){let x=p.getX(m),T=p.getX(m+1),O=Pl(this,t,Ko,h,x,T,m);O&&e.push(O)}if(this.isLineLoop){let m=p.getX(v-1),_=p.getX(g),x=Pl(this,t,Ko,h,m,_,v-1);x&&e.push(x)}}else{let g=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let m=g,_=v-1;m<_;m+=u){let x=Pl(this,t,Ko,h,m,m+1,m);x&&e.push(x)}if(this.isLineLoop){let m=Pl(this,t,Ko,h,v-1,g,v-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(sc.fromBufferAttribute(a,s),rc.fromBufferAttribute(a,r),e.distanceSqToSegment(sc,rc,qh,$m)>i)return;qh.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(qh);if(!(u<t.near||u>t.far))return{distance:u,point:$m.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Ym=new ot,jm=new ot,Zs=class extends oc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ym.fromBufferAttribute(e,s),jm.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ym.distanceTo(jm);t.setAttribute("lineDistance",new Cn(i,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ho=class extends us{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zm=new _n,Qh=new uo,Ll=new Ys,Dl=new ot,fa=class extends ri{constructor(t=new In,e=new ho){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(s),Ll.radius+=r,t.ray.intersectsSphere(Ll)===!1)return;Zm.copy(s).invert(),Qh.copy(t.ray).applyMatrix4(Zm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,m=g;v<m;v++){let _=u.getX(v);Dl.fromBufferAttribute(f,_),Jm(Dl,_,h,s,t,e,this)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g;v<m;v++)Dl.fromBufferAttribute(f,v),Jm(Dl,v,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jm(n,t,e,i,s,r,o){let a=Qh.distanceSqToPoint(n);if(a<e){let h=new ot;Qh.closestPointToPoint(n,h),h.applyMatrix4(i);let u=s.ray.origin.distanceTo(h);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var da=class extends qn{constructor(t=[],e=nr,i,s,r,o,a,h,u,p){super(t,e,i,s,r,o,a,h,u,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oi=class extends qn{constructor(t,e,i,s,r,o,a,h,u){super(t,e,i,s,r,o,a,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Js=class extends qn{constructor(t,e,i=Wi,s,r,o,a=Hn,h=Hn,u,p=as,f=1){if(p!==as&&p!==sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,h,p,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ac=class extends Js{constructor(t,e=Wi,i=nr,s,r,o=Hn,a=Hn,h,u=as){let p={width:t,height:t,depth:1},f=[p,p,p,p,p,p];super(t,t,e,i,s,r,o,a,h,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pa=class extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ln=class n extends In{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],u=[],p=[],f=[],d=0,g=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,s,o,2),v("x","z","y",1,-1,t,i,-e,s,o,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new Cn(u,3)),this.setAttribute("normal",new Cn(p,3)),this.setAttribute("uv",new Cn(f,2));function v(m,_,x,T,O,R,L,N,D,A,C){let U=R/D,H=L/A,Q=R/2,nt=L/2,$=N/2,at=D+1,_t=A+1,Y=0,ut=0,K=new ot;for(let rt=0;rt<_t;rt++){let pt=rt*H-nt;for(let Dt=0;Dt<at;Dt++){let zt=Dt*U-Q;K[m]=zt*T,K[_]=pt*O,K[x]=$,u.push(K.x,K.y,K.z),K[m]=0,K[_]=0,K[x]=N>0?1:-1,p.push(K.x,K.y,K.z),f.push(Dt/D),f.push(1-rt/A),Y+=1}}for(let rt=0;rt<A;rt++)for(let pt=0;pt<D;pt++){let Dt=d+pt+at*rt,zt=d+pt+at*(rt+1),ge=d+(pt+1)+at*(rt+1),Wt=d+(pt+1)+at*rt;h.push(Dt,zt,Wt),h.push(zt,ge,Wt),ut+=6}a.addGroup(g,ut,C),g+=ut,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ma=class n extends In{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let p=[],f=[],d=[],g=[],v=0,m=[],_=i/2,x=0;T(),o===!1&&(t>0&&O(!0),e>0&&O(!1)),this.setIndex(p),this.setAttribute("position",new Cn(f,3)),this.setAttribute("normal",new Cn(d,3)),this.setAttribute("uv",new Cn(g,2));function T(){let R=new ot,L=new ot,N=0,D=(e-t)/i;for(let A=0;A<=r;A++){let C=[],U=A/r,H=U*(e-t)+t;for(let Q=0;Q<=s;Q++){let nt=Q/s,$=nt*h+a,at=Math.sin($),_t=Math.cos($);L.x=H*at,L.y=-U*i+_,L.z=H*_t,f.push(L.x,L.y,L.z),R.set(at,D,_t).normalize(),d.push(R.x,R.y,R.z),g.push(nt,1-U),C.push(v++)}m.push(C)}for(let A=0;A<s;A++)for(let C=0;C<r;C++){let U=m[C][A],H=m[C+1][A],Q=m[C+1][A+1],nt=m[C][A+1];(t>0||C!==0)&&(p.push(U,H,nt),N+=3),(e>0||C!==r-1)&&(p.push(H,Q,nt),N+=3)}u.addGroup(x,N,0),x+=N}function O(R){let L=v,N=new Xe,D=new ot,A=0,C=R===!0?t:e,U=R===!0?1:-1;for(let Q=1;Q<=s;Q++)f.push(0,_*U,0),d.push(0,U,0),g.push(.5,.5),v++;let H=v;for(let Q=0;Q<=s;Q++){let $=Q/s*h+a,at=Math.cos($),_t=Math.sin($);D.x=C*_t,D.y=_*U,D.z=C*at,f.push(D.x,D.y,D.z),d.push(0,U,0),N.x=at*.5+.5,N.y=_t*.5*U+.5,g.push(N.x,N.y),v++}for(let Q=0;Q<s;Q++){let nt=L+Q,$=H+Q;R===!0?p.push($,$+1,nt):p.push($+1,$,nt),A+=3}u.addGroup(x,A,R===!0?1:2),x+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Nl=new ot,Ul=new ot,$h=new ot,kl=new rs,fo=class extends In{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Vl*e),o=t.getIndex(),a=t.getAttribute("position"),h=o?o.count:a.count,u=[0,0,0],p=["a","b","c"],f=new Array(3),d={},g=[];for(let v=0;v<h;v+=3){o?(u[0]=o.getX(v),u[1]=o.getX(v+1),u[2]=o.getX(v+2)):(u[0]=v,u[1]=v+1,u[2]=v+2);let{a:m,b:_,c:x}=kl;if(m.fromBufferAttribute(a,u[0]),_.fromBufferAttribute(a,u[1]),x.fromBufferAttribute(a,u[2]),kl.getNormal($h),f[0]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[1]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,f[2]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let T=0;T<3;T++){let O=(T+1)%3,R=f[T],L=f[O],N=kl[p[T]],D=kl[p[O]],A=`${R}_${L}`,C=`${L}_${R}`;C in d&&d[C]?($h.dot(d[C].normal)<=r&&(g.push(N.x,N.y,N.z),g.push(D.x,D.y,D.z)),d[C]=null):A in d||(d[A]={index0:u[T],index1:u[O],normal:$h.clone()})}}for(let v in d)if(d[v]){let{index0:m,index1:_}=d[v];Nl.fromBufferAttribute(a,m),Ul.fromBufferAttribute(a,_),g.push(Nl.x,Nl.y,Nl.z),g.push(Ul.x,Ul.y,Ul.z)}this.setAttribute("position",new Cn(g,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var ga=class n extends In{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),h=Math.floor(s),u=a+1,p=h+1,f=t/a,d=e/h,g=[],v=[],m=[],_=[];for(let x=0;x<p;x++){let T=x*d-o;for(let O=0;O<u;O++){let R=O*f-r;v.push(R,-T,0),m.push(0,0,1),_.push(O/a),_.push(1-x/h)}}for(let x=0;x<h;x++)for(let T=0;T<a;T++){let O=T+u*x,R=T+u*(x+1),L=T+1+u*(x+1),N=T+1+u*x;g.push(O,R,N),g.push(R,L,N)}this.setIndex(g),this.setAttribute("position",new Cn(v,3)),this.setAttribute("normal",new Cn(m,3)),this.setAttribute("uv",new Cn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ya=class n extends In{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(o+a,Math.PI),u=0,p=[],f=new ot,d=new ot,g=[],v=[],m=[],_=[];for(let x=0;x<=i;x++){let T=[],O=x/i,R=o+O*a,L=t*Math.cos(R),N=Math.sqrt(t*t-L*L),D=0;x===0&&o===0?D=.5/e:x===i&&h===Math.PI&&(D=-.5/e);for(let A=0;A<=e;A++){let C=A/e,U=s+C*r;f.x=-N*Math.cos(U),f.y=L,f.z=N*Math.sin(U),v.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),_.push(C+D,1-O),T.push(u++)}p.push(T)}for(let x=0;x<i;x++)for(let T=0;T<e;T++){let O=p[x][T+1],R=p[x][T],L=p[x+1][T],N=p[x+1][T+1];(x!==0||o>0)&&g.push(O,R,N),(x!==i-1||h<Math.PI)&&g.push(R,L,N)}this.setIndex(g),this.setAttribute("position",new Cn(v,3)),this.setAttribute("normal",new Cn(m,3)),this.setAttribute("uv",new Cn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Km(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Km(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Qn(n){let t={};for(let e=0;e<n.length;e++){let i=Er(n[e]);for(let s in i)t[s]=i[s]}return t}function Km(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $_(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ze.workingColorSpace}var V0={clone:Er,merge:Qn},Y_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y_,this.fragmentShader=j_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=$_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new ot().fromArray(s.value);break;case"v4":this.uniforms[i].value=new An().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m4":this.uniforms[i].value=new _n().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},lc=class extends Kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var cc=class extends us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uc=class extends us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function no(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Yh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ks=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hc=class extends Ks{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jh:r=t,a=2*e-i;break;case Kh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Jh:o=t,h=2*i-e;break;case Kh:o=1,h=i+s[1]-s[0];break;default:o=t-1,h=e}let u=(i-e)*.5,p=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(h-i),this._offsetPrev=r*p,this._offsetNext=o*p}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,u=h-a,p=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,v=(i-e)/(s-e),m=v*v,_=m*v,x=-d*_+2*d*m-d*v,T=(1+d)*_+(-1.5-2*d)*m+(-.5+d)*v+1,O=(-1-g)*_+(1.5+g)*m+.5*v,R=g*_-g*m;for(let L=0;L!==a;++L)r[L]=x*o[p+L]+T*o[u+L]+O*o[h+L]+R*o[f+L];return r}},fc=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,u=h-a,p=(i-e)/(s-e),f=1-p;for(let d=0;d!==a;++d)r[d]=o[u+d]*f+o[h+d]*p;return r}},dc=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pc=class extends Ks{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,u=h-a,p=this.inTangents,f=this.outTangents;if(!p||!f){let v=(i-e)/(s-e),m=1-v;for(let _=0;_!==a;++_)r[_]=o[u+_]*m+o[h+_]*v;return r}let d=a*2,g=t-1;for(let v=0;v!==a;++v){let m=o[u+v],_=o[h+v],x=g*d+v*2,T=f[x],O=f[x+1],R=t*d+v*2,L=p[R],N=p[R+1],D=J_(i,e,T,L,s);r[v]=H0(D,m,O,N,_)}return r}};function H0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Z_(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function J_(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=H0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let h=Z_(r,t,e,i,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-a/h))}return r}var Mi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=no(e,this.TimeBufferType),this.values=no(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:no(t.times,Array),values:no(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Yh(t.settings)&&(i.settings={inTangents:no(t.settings.inTangents,Array),outTangents:no(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qo:e=this.InterpolantFactoryMethodDiscrete;break;case Jl:e=this.InterpolantFactoryMethodLinear;break;case zl:e=this.InterpolantFactoryMethodSmooth;break;case jh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ie("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return zl;case this.InterpolantFactoryMethodBezier:return jh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Yh(this.settings)&&(Qm(this.settings.inTangents,t),Qm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let h=i[a];if(typeof h=="number"&&isNaN(h)){Ue("KeyframeTrack: Time is not a valid number.",this,a,h),t=!1;break}if(o!==null&&o>h){Ue("KeyframeTrack: Out of order keys.",this,a,h,o),t=!1;break}o=h}if(s!==void 0&&T_(s))for(let a=0,h=s.length;a!==h;++a){let u=s[a];if(isNaN(u)){Ue("KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zl,r=t.length-1,o=1;for(let a=1;a<r;++a){let h=!1,u=t[a],p=t[a+1];if(u!==p&&(a!==1||u!==t[0]))if(s)h=!0;else{let f=a*i,d=f-i,g=f+i;for(let v=0;v!==i;++v){let m=e[f+v];if(m!==e[d+v]||m!==e[g+v]){h=!0;break}}}if(h){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let g=0;g!==i;++g)e[d+g]=e[f+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,h=o*i,u=0;u!==i;++u)e[h+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=Jl;var Qs=class extends Mi{constructor(t,e,i){super(t,e,i)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Qo;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};mc.prototype.ValueTypeName="color";var gc=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};gc.prototype.ValueTypeName="number";var yc=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(i-e)/(s-e),u=t*a;for(let p=u+a;u!==p;u+=4)cs.slerpFlat(r,0,o,u-a,o,u,h);return r}},xa=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new yc(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends Mi{constructor(t,e,i){super(t,e,i)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Qo;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};xc.prototype.ValueTypeName="vector";var _c=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(p){a++,r===!1&&s.onStart!==void 0&&s.onStart(p,o,a),r=!0},this.itemEnd=function(p){o++,s.onProgress!==void 0&&s.onProgress(p,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,f){return u.push(p,f),this},this.removeHandler=function(p){let f=u.indexOf(p);return f!==-1&&u.splice(f,2),this},this.getHandler=function(p){for(let f=0,d=u.length;f<d;f+=2){let g=u[f],v=u[f+1];if(g.global&&(g.lastIndex=0),g.test(p))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},G0=new _c,vc=class{constructor(t){this.manager=t!==void 0?t:G0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fl=new ot,Ol=new cs,is=new ot,_a=class extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _n,this.projectionMatrix=new _n,this.projectionMatrixInverse=new _n,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fl,Ol,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,is.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Fl,Ol,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,is.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ws=new ot,t0=new Xe,e0=new Xe,Jn=class extends _a{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kl*2*Math.atan(Math.tan(Vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ws.x,Ws.y).multiplyScalar(-t/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ws.x,Ws.y).multiplyScalar(-t/Ws.z)}getViewSize(t,e){return this.getViewBounds(t,t0,e0),e.subVectors(e0,t0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*i/u,s*=o.width/h,i*=o.height/u}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var va=class extends _a{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=p*this.view.offsetY,h=a-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var io=-90,so=1,bc=class extends ri{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jn(io,so,t,e);s.layers=this.layers,this.add(s);let r=new Jn(io,so,t,e);r.layers=this.layers,this.add(r);let o=new Jn(io,so,t,e);o.layers=this.layers,this.add(o);let a=new Jn(io,so,t,e);a.layers=this.layers,this.add(a);let h=new Jn(io,so,t,e);h.layers=this.layers,this.add(h);let u=new Jn(io,so,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,h]=e;for(let u of e)this.remove(u);if(t===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,u,p]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(f,d,g),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Mc=class extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Cf="\\[\\]\\.:\\/",K_=new RegExp("["+Cf+"]","g"),If="[^"+Cf+"]",Q_="[^"+Cf.replace("\\.","")+"]",tv=/((?:WC+[\/:])*)/.source.replace("WC",If),ev=/(WCOD+)?/.source.replace("WCOD",Q_),nv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",If),iv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",If),sv=new RegExp("^"+tv+ev+nv+iv+"$"),rv=["material","materials","bones","map"],tf=class{constructor(t,e,i){let s=i||mn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},mn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K_,"")}static parseTrackName(t){let e=sv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);rv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let h=i(a.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=e.objectIndex;switch(i){case"materials":if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===u){u=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=e.nodeName;Ue("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mn.Composite=tf;mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray];mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eA=new Float32Array(1);var kf=class kf{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};kf.prototype.isMatrix2=!0;var ef=kf;function Pf(n,t,e,i){let s=ov(i);switch(e){case Mf:return n*t;case wf:return n*t/s.components*s.byteLength;case Ic:return n*t/s.components*s.byteLength;case rr:return n*t*2/s.components*s.byteLength;case Pc:return n*t*2/s.components*s.byteLength;case Sf:return n*t*3/s.components*s.byteLength;case Pi:return n*t*4/s.components*s.byteLength;case Lc:return n*t*4/s.components*s.byteLength;case wa:case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ea:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nc:case kc:return Math.max(n,16)*Math.max(t,8)/4;case Dc:case Uc:return Math.max(n,8)*Math.max(t,8)/2;case Fc:case Oc:case Bc:case Vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zc:case Ra:case Hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $c:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case tu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case eu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case nu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case iu:case su:case ru:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ou:case au:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ca:case lu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ov(n){switch(n){case Si:case xf:return{byteLength:1,components:1};case go:case _f:case qi:return{byteLength:2,components:1};case Rc:case Cc:return{byteLength:2,components:4};case Wi:case Tc:case Xi:return{byteLength:4,components:1};case vf:case bf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function hg(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function lv(n){let t=new WeakMap;function e(a,h){let u=a.array,p=a.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(h,d),n.bufferData(h,u,p),a.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,h,u){let p=h.array,f=h.updateRanges;if(n.bindBuffer(u,a),f.length===0)n.bufferSubData(u,0,p);else{f.sort((g,v)=>g.start-v.start);let d=0;for(let g=1;g<f.length;g++){let v=f[d],m=f[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let g=0,v=f.length;g<v;g++){let m=f[g];n.bufferSubData(u,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=t.get(a);h&&(n.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=t.get(a);if(u===void 0)t.set(a,e(a,h));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,h),u.version=a.version}}return{get:s,remove:r,update:o}}var cv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uv=`#ifdef USE_ALPHAHASH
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
#endif`,hv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mv=`#ifdef USE_AOMAP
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
#endif`,gv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yv=`#ifdef USE_BATCHING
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
#endif`,xv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_v=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mv=`#ifdef USE_IRIDESCENCE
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
#endif`,Sv=`#ifdef USE_BUMPMAP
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
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lv=`#define PI 3.141592653589793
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
} // validated`,Dv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nv=`vec3 transformedNormal = objectNormal;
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
#endif`,Uv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ov=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Wv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xv=`#ifdef USE_ENVMAP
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
#endif`,qv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$v=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zv=`#ifdef USE_GRADIENTMAP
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
}`,Jv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,eb=`#ifdef USE_ENVMAP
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
#endif`,nb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ob=`PhysicalMaterial material;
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
#endif`,ab=`uniform sampler2D dfgLUT;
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
}`,lb=`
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
#endif`,cb=`#if defined( RE_IndirectDiffuse )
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
#endif`,ub=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hb=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,fb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,db=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_b=`#if defined( USE_POINTS_UV )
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
#endif`,vb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ab=`#ifdef USE_MORPHTARGETS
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
#endif`,Eb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ib=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lb=`#ifdef USE_NORMALMAP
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
#endif`,Db=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ub=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ob=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$b=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yb=`float getShadowMask() {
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
}`,jb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zb=`#ifdef USE_SKINNING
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
#endif`,Jb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kb=`#ifdef USE_SKINNING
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
#endif`,Qb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u1=`uniform sampler2D t2D;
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`#include <common>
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
}`,g1=`#if DEPTH_PACKING == 3200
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
}`,y1=`#define DISTANCE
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
}`,x1=`#define DISTANCE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`uniform float scale;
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
}`,M1=`uniform vec3 diffuse;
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
}`,S1=`#include <common>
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
}`,w1=`uniform vec3 diffuse;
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
}`,A1=`#define LAMBERT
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
}`,E1=`#define LAMBERT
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
}`,T1=`#define MATCAP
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
}`,R1=`#define MATCAP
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
}`,C1=`#define NORMAL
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
}`,I1=`#define NORMAL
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
}`,P1=`#define PHONG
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
}`,L1=`#define PHONG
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
}`,D1=`#define STANDARD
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
}`,N1=`#define STANDARD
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
}`,U1=`#define TOON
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
}`,k1=`#define TOON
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
}`,F1=`uniform float size;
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
}`,O1=`uniform vec3 diffuse;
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
}`,z1=`#include <common>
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
}`,B1=`uniform vec3 color;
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
}`,V1=`uniform float rotation;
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
}`,H1=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:cv,alphahash_pars_fragment:uv,alphamap_fragment:hv,alphamap_pars_fragment:fv,alphatest_fragment:dv,alphatest_pars_fragment:pv,aomap_fragment:mv,aomap_pars_fragment:gv,batching_pars_vertex:yv,batching_vertex:xv,begin_vertex:_v,beginnormal_vertex:vv,bsdfs:bv,iridescence_fragment:Mv,bumpmap_pars_fragment:Sv,clipping_planes_fragment:wv,clipping_planes_pars_fragment:Av,clipping_planes_pars_vertex:Ev,clipping_planes_vertex:Tv,color_fragment:Rv,color_pars_fragment:Cv,color_pars_vertex:Iv,color_vertex:Pv,common:Lv,cube_uv_reflection_fragment:Dv,defaultnormal_vertex:Nv,displacementmap_pars_vertex:Uv,displacementmap_vertex:kv,emissivemap_fragment:Fv,emissivemap_pars_fragment:Ov,colorspace_fragment:zv,colorspace_pars_fragment:Bv,envmap_fragment:Vv,envmap_common_pars_fragment:Hv,envmap_pars_fragment:Gv,envmap_pars_vertex:Wv,envmap_physical_pars_fragment:eb,envmap_vertex:Xv,fog_vertex:qv,fog_pars_vertex:$v,fog_fragment:Yv,fog_pars_fragment:jv,gradientmap_pars_fragment:Zv,lightmap_pars_fragment:Jv,lights_lambert_fragment:Kv,lights_lambert_pars_fragment:Qv,lights_pars_begin:tb,lights_toon_fragment:nb,lights_toon_pars_fragment:ib,lights_phong_fragment:sb,lights_phong_pars_fragment:rb,lights_physical_fragment:ob,lights_physical_pars_fragment:ab,lights_fragment_begin:lb,lights_fragment_maps:cb,lights_fragment_end:ub,lightprobes_pars_fragment:hb,logdepthbuf_fragment:fb,logdepthbuf_pars_fragment:db,logdepthbuf_pars_vertex:pb,logdepthbuf_vertex:mb,map_fragment:gb,map_pars_fragment:yb,map_particle_fragment:xb,map_particle_pars_fragment:_b,metalnessmap_fragment:vb,metalnessmap_pars_fragment:bb,morphinstance_vertex:Mb,morphcolor_vertex:Sb,morphnormal_vertex:wb,morphtarget_pars_vertex:Ab,morphtarget_vertex:Eb,normal_fragment_begin:Tb,normal_fragment_maps:Rb,normal_pars_fragment:Cb,normal_pars_vertex:Ib,normal_vertex:Pb,normalmap_pars_fragment:Lb,clearcoat_normal_fragment_begin:Db,clearcoat_normal_fragment_maps:Nb,clearcoat_pars_fragment:Ub,iridescence_pars_fragment:kb,opaque_fragment:Fb,packing:Ob,premultiplied_alpha_fragment:zb,project_vertex:Bb,dithering_fragment:Vb,dithering_pars_fragment:Hb,roughnessmap_fragment:Gb,roughnessmap_pars_fragment:Wb,shadowmap_pars_fragment:Xb,shadowmap_pars_vertex:qb,shadowmap_vertex:$b,shadowmask_pars_fragment:Yb,skinbase_vertex:jb,skinning_pars_vertex:Zb,skinning_vertex:Jb,skinnormal_vertex:Kb,specularmap_fragment:Qb,specularmap_pars_fragment:t1,tonemapping_fragment:e1,tonemapping_pars_fragment:n1,transmission_fragment:i1,transmission_pars_fragment:s1,uv_pars_fragment:r1,uv_pars_vertex:o1,uv_vertex:a1,worldpos_vertex:l1,background_vert:c1,background_frag:u1,backgroundCube_vert:h1,backgroundCube_frag:f1,cube_vert:d1,cube_frag:p1,depth_vert:m1,depth_frag:g1,distance_vert:y1,distance_frag:x1,equirect_vert:_1,equirect_frag:v1,linedashed_vert:b1,linedashed_frag:M1,meshbasic_vert:S1,meshbasic_frag:w1,meshlambert_vert:A1,meshlambert_frag:E1,meshmatcap_vert:T1,meshmatcap_frag:R1,meshnormal_vert:C1,meshnormal_frag:I1,meshphong_vert:P1,meshphong_frag:L1,meshphysical_vert:D1,meshphysical_frag:N1,meshtoon_vert:U1,meshtoon_frag:k1,points_vert:F1,points_frag:O1,shadow_vert:z1,shadow_frag:B1,sprite_vert:V1,sprite_frag:H1},le={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ot},probesMax:{value:new ot},probesResolution:{value:new ot}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},ps={basic:{uniforms:Qn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Qn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Qn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Qn([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Qn([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Pe(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Qn([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Qn([le.points,le.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Qn([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Qn([le.common,le.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Qn([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Qn([le.sprite,le.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Qn([le.common,le.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Qn([le.lights,le.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};ps.physical={uniforms:Qn([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var hu={r:0,b:0,g:0},G1=new _n,fg=new Be;fg.set(-1,0,0,0,1,0,0,0,1);function W1(n,t,e,i,s,r){let o=new Pe(0),a=s===!0?0:1,h,u,p=null,f=0,d=null;function g(T){let O=T.isScene===!0?T.background:null;if(O&&O.isTexture){let R=T.backgroundBlurriness>0;O=t.get(O,R)}return O}function v(T){let O=!1,R=g(T);R===null?_(o,a):R&&R.isColor&&(_(R,1),O=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?e.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||O)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,O){let R=g(O);R&&(R.isCubeTexture||R.mapping===Ma)?(u===void 0&&(u=new $e(new ln(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Er(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,N,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=R,u.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(O.backgroundRotation)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(fg),u.material.toneMapped=Ze.getTransfer(R.colorSpace)!==nn,(p!==R||f!==R.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,p=R,f=R.version,d=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(h===void 0&&(h=new $e(new ga(2,2),new Kn({name:"BackgroundMaterial",uniforms:Er(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=R,h.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,h.material.toneMapped=Ze.getTransfer(R.colorSpace)!==nn,R.matrixAutoUpdate===!0&&R.updateMatrix(),h.material.uniforms.uvTransform.value.copy(R.matrix),(p!==R||f!==R.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,p=R,f=R.version,d=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null))}function _(T,O){T.getRGB(hu,Rf(n)),e.buffers.color.setClear(hu.r,hu.g,hu.b,O,r)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,O=1){o.set(T),a=O,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,_(o,a)},render:v,addToRenderList:m,dispose:x}}function X1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(H,Q,nt,$,at){let _t=!1,Y=f(H,$,nt,Q);r!==Y&&(r=Y,u(r.object)),_t=g(H,$,nt,at),_t&&v(H,$,nt,at),at!==null&&t.update(at,n.ELEMENT_ARRAY_BUFFER),(_t||o)&&(o=!1,R(H,Q,nt,$),at!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(at).buffer))}function h(){return n.createVertexArray()}function u(H){return n.bindVertexArray(H)}function p(H){return n.deleteVertexArray(H)}function f(H,Q,nt,$){let at=$.wireframe===!0,_t=i[Q.id];_t===void 0&&(_t={},i[Q.id]=_t);let Y=H.isInstancedMesh===!0?H.id:0,ut=_t[Y];ut===void 0&&(ut={},_t[Y]=ut);let K=ut[nt.id];K===void 0&&(K={},ut[nt.id]=K);let rt=K[at];return rt===void 0&&(rt=d(h()),K[at]=rt),rt}function d(H){let Q=[],nt=[],$=[];for(let at=0;at<e;at++)Q[at]=0,nt[at]=0,$[at]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:nt,attributeDivisors:$,object:H,attributes:{},index:null}}function g(H,Q,nt,$){let at=r.attributes,_t=Q.attributes,Y=0,ut=nt.getAttributes();for(let K in ut)if(ut[K].location>=0){let pt=at[K],Dt=_t[K];if(Dt===void 0&&(K==="instanceMatrix"&&H.instanceMatrix&&(Dt=H.instanceMatrix),K==="instanceColor"&&H.instanceColor&&(Dt=H.instanceColor)),pt===void 0||pt.attribute!==Dt||Dt&&pt.data!==Dt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==$}function v(H,Q,nt,$){let at={},_t=Q.attributes,Y=0,ut=nt.getAttributes();for(let K in ut)if(ut[K].location>=0){let pt=_t[K];pt===void 0&&(K==="instanceMatrix"&&H.instanceMatrix&&(pt=H.instanceMatrix),K==="instanceColor"&&H.instanceColor&&(pt=H.instanceColor));let Dt={};Dt.attribute=pt,pt&&pt.data&&(Dt.data=pt.data),at[K]=Dt,Y++}r.attributes=at,r.attributesNum=Y,r.index=$}function m(){let H=r.newAttributes;for(let Q=0,nt=H.length;Q<nt;Q++)H[Q]=0}function _(H){x(H,0)}function x(H,Q){let nt=r.newAttributes,$=r.enabledAttributes,at=r.attributeDivisors;nt[H]=1,$[H]===0&&(n.enableVertexAttribArray(H),$[H]=1),at[H]!==Q&&(n.vertexAttribDivisor(H,Q),at[H]=Q)}function T(){let H=r.newAttributes,Q=r.enabledAttributes;for(let nt=0,$=Q.length;nt<$;nt++)Q[nt]!==H[nt]&&(n.disableVertexAttribArray(nt),Q[nt]=0)}function O(H,Q,nt,$,at,_t,Y){Y===!0?n.vertexAttribIPointer(H,Q,nt,at,_t):n.vertexAttribPointer(H,Q,nt,$,at,_t)}function R(H,Q,nt,$){m();let at=$.attributes,_t=nt.getAttributes(),Y=Q.defaultAttributeValues;for(let ut in _t){let K=_t[ut];if(K.location>=0){let rt=at[ut];if(rt===void 0&&(ut==="instanceMatrix"&&H.instanceMatrix&&(rt=H.instanceMatrix),ut==="instanceColor"&&H.instanceColor&&(rt=H.instanceColor)),rt!==void 0){let pt=rt.normalized,Dt=rt.itemSize,zt=t.get(rt);if(zt===void 0)continue;let ge=zt.buffer,Wt=zt.type,he=zt.bytesPerElement,st=Wt===n.INT||Wt===n.UNSIGNED_INT||rt.gpuType===Tc;if(rt.isInterleavedBufferAttribute){let et=rt.data,mt=et.stride,wt=rt.offset;if(et.isInstancedInterleavedBuffer){for(let ht=0;ht<K.locationSize;ht++)x(K.location+ht,et.meshPerAttribute);H.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ht=0;ht<K.locationSize;ht++)_(K.location+ht);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let ht=0;ht<K.locationSize;ht++)O(K.location+ht,Dt/K.locationSize,Wt,pt,mt*he,(wt+Dt/K.locationSize*ht)*he,st)}else{if(rt.isInstancedBufferAttribute){for(let et=0;et<K.locationSize;et++)x(K.location+et,rt.meshPerAttribute);H.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let et=0;et<K.locationSize;et++)_(K.location+et);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let et=0;et<K.locationSize;et++)O(K.location+et,Dt/K.locationSize,Wt,pt,Dt*he,Dt/K.locationSize*et*he,st)}}else if(Y!==void 0){let pt=Y[ut];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv(K.location,pt);break;case 3:n.vertexAttrib3fv(K.location,pt);break;case 4:n.vertexAttrib4fv(K.location,pt);break;default:n.vertexAttrib1fv(K.location,pt)}}}}T()}function L(){C();for(let H in i){let Q=i[H];for(let nt in Q){let $=Q[nt];for(let at in $){let _t=$[at];for(let Y in _t)p(_t[Y].object),delete _t[Y];delete $[at]}}delete i[H]}}function N(H){if(i[H.id]===void 0)return;let Q=i[H.id];for(let nt in Q){let $=Q[nt];for(let at in $){let _t=$[at];for(let Y in _t)p(_t[Y].object),delete _t[Y];delete $[at]}}delete i[H.id]}function D(H){for(let Q in i){let nt=i[Q];for(let $ in nt){let at=nt[$];if(at[H.id]===void 0)continue;let _t=at[H.id];for(let Y in _t)p(_t[Y].object),delete _t[Y];delete at[H.id]}}}function A(H){for(let Q in i){let nt=i[Q],$=H.isInstancedMesh===!0?H.id:0,at=nt[$];if(at!==void 0){for(let _t in at){let Y=at[_t];for(let ut in Y)p(Y[ut].object),delete Y[ut];delete at[_t]}delete nt[$],Object.keys(nt).length===0&&delete i[Q]}}}function C(){U(),o=!0,r!==s&&(r=s,u(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:U,dispose:L,releaseStatesOfGeometry:N,releaseStatesOfObject:A,releaseStatesOfProgram:D,initAttributes:m,enableAttribute:_,disableUnusedAttributes:T}}function q1(n,t,e){let i;function s(h){i=h}function r(h,u){n.drawArrays(i,h,u),e.update(u,i,1)}function o(h,u,p){p!==0&&(n.drawArraysInstanced(i,h,u,p),e.update(u,i,p))}function a(h,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,p);let d=0;for(let g=0;g<p;g++)d+=u[g];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function $1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Pi&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let A=D===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Si&&D!==Xi&&!A&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function h(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",p=h(u);p!==u&&(Ie("WebGLRenderer:",u,"not supported, using",p,"instead."),u=p);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),O=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),N=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:v,maxTextureSize:m,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:T,maxVaryings:O,maxFragmentUniforms:R,maxSamples:L,samples:N}}function Y1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Bi,a=new Be,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||i!==0||s;return s=d,i=f.length,g},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=p(f,d,0)},this.setState=function(f,d,g){let v=f.clippingPlanes,m=f.clipIntersection,_=f.clipShadows,x=n.get(f);if(!s||v===null||v.length===0||r&&!_)r?p(null):u();else{let T=r?0:i,O=T*4,R=x.clippingState||null;h.value=R,R=p(v,d,O,g);for(let L=0;L!==O;++L)R[L]=e[L];x.clippingState=R,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=T}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(f,d,g,v){let m=f!==null?f.length:0,_=null;if(m!==0){if(_=h.value,v!==!0||_===null){let x=g+m*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(_===null||_.length<x)&&(_=new Float32Array(x));for(let O=0,R=g;O!==m;++O,R+=4)o.copy(f[O]).applyMatrix4(T,a),o.normal.toArray(_,R),_[R+3]=o.constant}h.value=_,h.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,_}}var _o=4,j1=6,Z1=20,J1=256,Ia=new va,W0=new Pe,Ff=null,Of=0,zf=0,Bf=!1,K1=new ot,Tr=new ot,du=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=K1}=r;Ff=this._renderer.getRenderTarget(),Of=this._renderer.getActiveCubeFace(),zf=this._renderer.getActiveMipmapLevel(),Bf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,s,h,a),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Ff,Of,zf),this._renderer.xr.enabled=Bf,t.scissorTest=!1,xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===nr||t.mapping===Ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ff=this._renderer.getRenderTarget(),Of=this._renderer.getActiveCubeFace(),zf=this._renderer.getActiveMipmapLevel(),Bf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:qi,format:Pi,colorSpace:ta,depthBuffer:!1},s=X0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=X0(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Q1(r)),this._blurMaterial=eM(r,t,e),this._ggxMaterial=tM(r,t,e)}return s}_compileMaterial(t){let e=new $e(new In,t);this._renderer.compile(e,Ia)}_sceneToCubeUV(t,e,i,s,r){let h=new Jn(90,1,e,i),u=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,g=f.toneMapping;f.getClearColor(W0),f.toneMapping=Gi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $e(new ln,new Gn({name:"PMREM.Background",side:ai,depthWrite:!1,depthTest:!1})));let m=this._backgroundBox,_=m.material,x=!1,T=t.background;T?T.isColor&&(_.color.copy(T),t.background=null,x=!0):(_.color.copy(W0),x=!0);for(let O=0;O<6;O++){let R=O%3;R===0?(h.up.set(0,u[O],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+p[O],r.y,r.z)):R===1?(h.up.set(0,0,u[O]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+p[O],r.z)):(h.up.set(0,u[O],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+p[O]));let L=this._cubeSize;xo(s,R*L,O>2?L:0,L,L),f.setRenderTarget(s),x&&f.render(m,h),f.render(t,h)}f.toneMapping=g,f.autoClear=d,t.background=T}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===nr||t.mapping===Ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=q0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let h=this._cubeSize;xo(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(o,Ia)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let h=o.uniforms,u=i/(this._lodMeshes.length-1),p=e/(this._lodMeshes.length-1),f=Math.sqrt(u*u-p*p),d=u*1.25,g=f*d,{_lodMax:v}=this,m=this._sizeLods[i],_=3*m*(i>v-_o?i-v+_o:0),x=4*(this._cubeSize-m);h.envMap.value=t.texture,h.roughness.value=g,h.mipInt.value=v-e,xo(r,_,x,3*m,2*m),s.setRenderTarget(r),s.render(a,Ia),h.envMap.value=r.texture,h.roughness.value=0,h.mipInt.value=v-i,xo(t,_,x,3*m,2*m),s.setRenderTarget(t),s.render(a,Ia)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,h=this._lodMeshes[s];h.material=a;let u=a.uniforms;u.envMap.value=t.texture,u.sigma.value=r,u.mipInt.value=this._lodMax-i;let p=this._sizeLods[s],f=3*p*(s>this._lodMax-_o?s-this._lodMax+_o:0),d=4*(this._cubeSize-p);xo(e,f,d,3*p,2*p),o.setRenderTarget(e),o.render(h,Ia)}};function Q1(n){let t=[],e=[],i=n,s=n-_o+1+j1;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),h=-a,u=1+a,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,d=6,g=3,v=new Float32Array(g*d*f),m=new Float32Array(g*d*f);for(let x=0;x<f;x++){let T=x%3*2/3-1,O=x>2?0:-1,R=[T,O,0,T+2/3,O,0,T+2/3,O+1,0,T,O,0,T+2/3,O+1,0,T,O+1,0];v.set(R,g*d*x);for(let L=0;L<d;L++){let N=p[L*2]*2-1,D=p[L*2+1]*2-1;x===0?Tr.set(1,D,N):x===1?Tr.set(-N,1,-D):x===2?Tr.set(-N,D,1):x===3?Tr.set(-1,D,-N):x===4?Tr.set(-N,-1,D):Tr.set(N,D,-1),Tr.toArray(m,(x*d+L)*g)}}let _=new In;_.setAttribute("position",new Tn(v,g)),_.setAttribute("outputDirection",new Tn(m,g)),e.push(new $e(_,null)),i>_o&&i--}return{lodMeshes:e,sizeLods:t}}function X0(n,t,e){let i=new mi(n,t,e);return i.texture.mapping=Ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function tM(n,t,e){return new Kn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:J1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:gu(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function eM(n,t,e){return new Kn({name:"SphericalGaussianBlur",defines:{SAMPLES:Z1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:gu(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function q0(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function $0(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function gu(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var pu=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:fs});r.uniforms.tEquirect.value=e;let o=new $e(s,r),a=e.minFilter;return e.minFilter===ir&&(e.minFilter=Dn),new bc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function nM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,g=!1){return d==null?null:g?o(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===wc||g===Ac)if(t.has(d)){let v=t.get(d).texture;return a(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let m=new pu(v.height);return m.fromEquirectangularTexture(n,d),t.set(d,m),d.addEventListener("dispose",u),a(m.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let g=d.mapping,v=g===wc||g===Ac,m=g===nr||g===Ar;if(v||m){let _=e.get(d),x=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new du(n)),_=v?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{let T=d.image;return v&&T&&T.height>0||m&&T&&h(T)?(i===null&&(i=new du(n)),_=v?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",p),_.texture):null}}}return d}function a(d,g){return g===wc?d.mapping=nr:g===Ac&&(d.mapping=Ar),d}function h(d){let g=0,v=6;for(let m=0;m<v;m++)d[m]!==void 0&&g++;return g===v}function u(d){let g=d.target;g.removeEventListener("dispose",u);let v=t.get(g);v!==void 0&&(t.delete(g),v.dispose())}function p(d){let g=d.target;g.removeEventListener("dispose",p);let v=e.get(g);v!==void 0&&(e.delete(g),v.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function iM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Sr("WebGLRenderer: "+i+" extension not supported."),s}}}function sM(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete s[d.id];let g=r.get(d);g&&(t.remove(g),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function h(f){let d=f.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER)}function u(f){let d=[],g=f.index,v=f.attributes.position,m=0;if(v===void 0)return;if(g!==null){let T=g.array;m=g.version;for(let O=0,R=T.length;O<R;O+=3){let L=T[O+0],N=T[O+1],D=T[O+2];d.push(L,N,N,D,D,L)}}else{let T=v.array;m=v.version;for(let O=0,R=T.length/3-1;O<R;O+=3){let L=O+0,N=O+1,D=O+2;d.push(L,N,N,D,D,L)}}let _=new(v.count>=65535?ca:la)(d,1);_.version=m;let x=r.get(f);x&&t.remove(x),r.set(f,_)}function p(f){let d=r.get(f);if(d){let g=f.index;g!==null&&d.version<g.version&&u(f)}else u(f);return r.get(f)}return{get:a,update:h,getWireframeAttribute:p}}function rM(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function u(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function p(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let _=0;_<g;_++)m+=d[_];e.update(m,i,1)}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=u,this.renderMultiDraw=p}function oM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function aM(n,t,e){let i=new WeakMap,s=new An;function r(o,a,h){let u=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=p!==void 0?p.length:0,d=i.get(a);if(d===void 0||d.count!==f){let C=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],O=0;g===!0&&(O=1),v===!0&&(O=2),m===!0&&(O=3);let R=a.attributes.position.count*O,L=1;R>t.maxTextureSize&&(L=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let N=new Float32Array(R*L*4*f),D=new ra(N,R,L,f);D.type=Xi,D.needsUpdate=!0;let A=O*4;for(let U=0;U<f;U++){let H=_[U],Q=x[U],nt=T[U],$=R*L*4*U;for(let at=0;at<H.count;at++){let _t=at*A;g===!0&&(s.fromBufferAttribute(H,at),N[$+_t+0]=s.x,N[$+_t+1]=s.y,N[$+_t+2]=s.z,N[$+_t+3]=0),v===!0&&(s.fromBufferAttribute(Q,at),N[$+_t+4]=s.x,N[$+_t+5]=s.y,N[$+_t+6]=s.z,N[$+_t+7]=0),m===!0&&(s.fromBufferAttribute(nt,at),N[$+_t+8]=s.x,N[$+_t+9]=s.y,N[$+_t+10]=s.z,N[$+_t+11]=nt.itemSize===4?s.w:1)}}d={count:f,texture:D,size:new Xe(R,L)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<u.length;m++)g+=u[m];let v=a.morphTargetsRelative?1:1-g;h.getUniforms().setValue(n,"morphTargetBaseInfluence",v),h.getUniforms().setValue(n,"morphTargetInfluences",u)}h.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function lM(n,t,e,i,s){let r=new WeakMap;function o(u){let p=s.render.frame,f=u.geometry,d=t.get(u,f);if(r.get(d)!==p&&(t.update(d),r.set(d,p)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==p&&(e.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,p))),u.isSkinnedMesh){let g=u.skeleton;r.get(g)!==p&&(g.update(),r.set(g,p))}return d}function a(){r=new WeakMap}function h(u){let p=u.target;p.removeEventListener("dispose",h),i.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:o,dispose:a}}var cM={[uf]:"LINEAR_TONE_MAPPING",[hf]:"REINHARD_TONE_MAPPING",[ff]:"CINEON_TONE_MAPPING",[df]:"ACES_FILMIC_TONE_MAPPING",[mf]:"AGX_TONE_MAPPING",[gf]:"NEUTRAL_TONE_MAPPING",[pf]:"CUSTOM_TONE_MAPPING"};function uM(n,t,e,i,s,r){let o=new mi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,h=null,u=new In;u.setAttribute("position",new Cn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Cn([0,2,0,0,2,0],2));let p=new lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new $e(u,p),d=new va(-1,1,1,-1,0,1),g=null,v=null,m=!1,_,x=null,T=[],O=!1;this.setSize=function(R,L){o.setSize(R,L),a!==null&&a.setSize(R,L),h!==null&&h.setSize(R,L);for(let N=0;N<T.length;N++){let D=T[N];D.setSize&&D.setSize(R,L)}},this.setEffects=function(R){T=R,O=T.length>0&&T[0].isRenderPass===!0;let L=o.width,N=o.height;T.length>0&&a===null&&(a=new mi(L,N,{type:qi,depthBuffer:!1,stencilBuffer:!1}),h=new mi(L,N,{type:qi,depthBuffer:!1,stencilBuffer:!1}));for(let D=0;D<T.length;D++){let A=T[D];A.setSize&&A.setSize(L,N)}},this.begin=function(R,L){if(m||R.toneMapping===Gi&&T.length===0)return!1;if(x=L,L!==null){let N=L.width,D=L.height;(o.width!==N||o.height!==D)&&this.setSize(N,D)}return O===!1&&R.setRenderTarget(o),_=R.toneMapping,R.toneMapping=Gi,!0},this.hasRenderPass=function(){return O},this.end=function(R,L){R.toneMapping=_,m=!0;let N=o,D=a;for(let A=0;A<T.length;A++){let C=T[A];C.enabled!==!1&&(C.render(R,D,N,L),C.needsSwap!==!1&&(N=D,D=D===a?h:a))}if(g!==R.outputColorSpace||v!==R.toneMapping){g=R.outputColorSpace,v=R.toneMapping,p.defines={},Ze.getTransfer(g)===nn&&(p.defines.SRGB_TRANSFER="");let A=cM[v];A&&(p.defines[A]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=N.texture,R.setRenderTarget(x),R.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),u.dispose(),p.dispose()}}var dg=new qn,Gf=new Js(1,1),pg=new ra,mg=new ec,gg=new da,Y0=[],j0=[],Z0=new Float32Array(16),J0=new Float32Array(9),K0=new Float32Array(4);function bo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Y0[s];if(r===void 0&&(r=new Float32Array(s),Y0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function kn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function yu(n,t){let e=j0[t];e===void 0&&(e=new Int32Array(t),j0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function hM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function fM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;n.uniform2fv(this.addr,t),Fn(e,t)}}function dM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(kn(e,t))return;n.uniform3fv(this.addr,t),Fn(e,t)}}function pM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;n.uniform4fv(this.addr,t),Fn(e,t)}}function mM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(kn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Fn(e,t)}else{if(kn(e,i))return;K0.set(i),n.uniformMatrix2fv(this.addr,!1,K0),Fn(e,i)}}function gM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(kn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Fn(e,t)}else{if(kn(e,i))return;J0.set(i),n.uniformMatrix3fv(this.addr,!1,J0),Fn(e,i)}}function yM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(kn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Fn(e,t)}else{if(kn(e,i))return;Z0.set(i),n.uniformMatrix4fv(this.addr,!1,Z0),Fn(e,i)}}function xM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _M(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;n.uniform2iv(this.addr,t),Fn(e,t)}}function vM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;n.uniform3iv(this.addr,t),Fn(e,t)}}function bM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;n.uniform4iv(this.addr,t),Fn(e,t)}}function MM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function SM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;n.uniform2uiv(this.addr,t),Fn(e,t)}}function wM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;n.uniform3uiv(this.addr,t),Fn(e,t)}}function AM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;n.uniform4uiv(this.addr,t),Fn(e,t)}}function EM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Gf.compareFunction=e.isReversedDepthBuffer()?uu:cu,r=Gf):r=dg,e.setTexture2D(t||r,s)}function TM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||mg,s)}function RM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||gg,s)}function CM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||pg,s)}function IM(n){switch(n){case 5126:return hM;case 35664:return fM;case 35665:return dM;case 35666:return pM;case 35674:return mM;case 35675:return gM;case 35676:return yM;case 5124:case 35670:return xM;case 35667:case 35671:return _M;case 35668:case 35672:return vM;case 35669:case 35673:return bM;case 5125:return MM;case 36294:return SM;case 36295:return wM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return EM;case 35679:case 36299:case 36307:return TM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return CM}}function PM(n,t){n.uniform1fv(this.addr,t)}function LM(n,t){let e=bo(t,this.size,2);n.uniform2fv(this.addr,e)}function DM(n,t){let e=bo(t,this.size,3);n.uniform3fv(this.addr,e)}function NM(n,t){let e=bo(t,this.size,4);n.uniform4fv(this.addr,e)}function UM(n,t){let e=bo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function kM(n,t){let e=bo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function FM(n,t){let e=bo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function OM(n,t){n.uniform1iv(this.addr,t)}function zM(n,t){n.uniform2iv(this.addr,t)}function BM(n,t){n.uniform3iv(this.addr,t)}function VM(n,t){n.uniform4iv(this.addr,t)}function HM(n,t){n.uniform1uiv(this.addr,t)}function GM(n,t){n.uniform2uiv(this.addr,t)}function WM(n,t){n.uniform3uiv(this.addr,t)}function XM(n,t){n.uniform4uiv(this.addr,t)}function qM(n,t,e){let i=this.cache,s=t.length,r=yu(e,s);kn(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Gf:o=dg;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function $M(n,t,e){let i=this.cache,s=t.length,r=yu(e,s);kn(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mg,r[o])}function YM(n,t,e){let i=this.cache,s=t.length,r=yu(e,s);kn(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||gg,r[o])}function jM(n,t,e){let i=this.cache,s=t.length,r=yu(e,s);kn(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pg,r[o])}function ZM(n){switch(n){case 5126:return PM;case 35664:return LM;case 35665:return DM;case 35666:return NM;case 35674:return UM;case 35675:return kM;case 35676:return FM;case 5124:case 35670:return OM;case 35667:case 35671:return zM;case 35668:case 35672:return BM;case 35669:case 35673:return VM;case 5125:return HM;case 36294:return GM;case 36295:return WM;case 36296:return XM;case 35678:case 36198:case 36298:case 36306:case 35682:return qM;case 35679:case 36299:case 36307:return $M;case 35680:case 36300:case 36308:case 36293:return YM;case 36289:case 36303:case 36311:case 36292:return jM}}var Wf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=IM(e.type)}},Xf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ZM(e.type)}},qf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Vf=/(\w+)(\])?(\[|\.)?/g;function Q0(n,t){n.seq.push(t),n.map[t.id]=t}function JM(n,t,e){let i=n.name,s=i.length;for(Vf.lastIndex=0;;){let r=Vf.exec(i),o=Vf.lastIndex,a=r[1],h=r[2]==="]",u=r[3];if(h&&(a=a|0),u===void 0||u==="["&&o+2===s){Q0(e,u===void 0?new Wf(a,n,t):new Xf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new qf(a),Q0(e,f)),e=f}}}var vo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),h=t.getUniformLocation(e,a.name);JM(a,h,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],h=i[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function tg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var KM=37297,QM=0;function tS(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var eg=new Be;function eS(n){Ze._getMatrix(eg,Ze.workingColorSpace,n);let t=`mat3( ${eg.elements.map(e=>e.toFixed(4))} )`;switch(Ze.getTransfer(n)){case ea:return[t,"LinearTransferOETF"];case nn:return[t,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ng(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+tS(n.getShaderSource(t),a)}else return r}function nS(n,t){let e=eS(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var iS={[uf]:"Linear",[hf]:"Reinhard",[ff]:"Cineon",[df]:"ACESFilmic",[mf]:"AgX",[gf]:"Neutral",[pf]:"Custom"};function sS(n,t){let e=iS[t];return e===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fu=new ot;function rS(){Ze.getLuminanceCoefficients(fu);let n=fu.x.toFixed(4),t=fu.y.toFixed(4),e=fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function aS(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function lS(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function La(n){return n!==""}function ig(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cS=/^[ \t]*#include +<([\w\d./]+)>/gm;function $f(n){return n.replace(cS,hS)}var uS=new Map;function hS(n,t){let e=qe[t];if(e===void 0){let i=uS.get(t);if(i!==void 0)e=qe[i],Ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return $f(e)}var fS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rg(n){return n.replace(fS,dS)}function dS(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function og(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var pS={[ba]:"SHADOWMAP_TYPE_PCF",[po]:"SHADOWMAP_TYPE_VSM"};function mS(n){return pS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gS={[nr]:"ENVMAP_TYPE_CUBE",[Ar]:"ENVMAP_TYPE_CUBE",[Ma]:"ENVMAP_TYPE_CUBE_UV"};function yS(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":gS[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var xS={[Ar]:"ENVMAP_MODE_REFRACTION"};function _S(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":xS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vS={[cf]:"ENVMAP_BLENDING_MULTIPLY",[S0]:"ENVMAP_BLENDING_MIX",[w0]:"ENVMAP_BLENDING_ADD"};function bS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":vS[n.combine]||"ENVMAP_BLENDING_NONE"}function MS(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function SS(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,h=mS(e),u=yS(e),p=_S(e),f=bS(e),d=MS(e),g=oS(e),v=aS(r),m=s.createProgram(),_,x,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(La).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(La).join(`
`),x.length>0&&(x+=`
`)):(_=[og(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),x=[og(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?qe.tonemapping_pars_fragment:"",e.toneMapping!==Gi?sS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,nS("linearToOutputTexel",e.outputColorSpace),rS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),o=$f(o),o=ig(o,e),o=sg(o,e),a=$f(a),a=ig(a,e),a=sg(a,e),o=rg(o),a=rg(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,_=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",e.glslVersion===Tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let O=T+_+o,R=T+x+a,L=tg(s,s.VERTEX_SHADER,O),N=tg(s,s.FRAGMENT_SHADER,R);s.attachShader(m,L),s.attachShader(m,N),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function D(H){if(n.debug.checkShaderErrors){let Q=s.getProgramInfoLog(m)||"",nt=s.getShaderInfoLog(L)||"",$=s.getShaderInfoLog(N)||"",at=Q.trim(),_t=nt.trim(),Y=$.trim(),ut=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(ut=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,L,N);else{let rt=ng(s,L,"vertex"),pt=ng(s,N,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+at+`
`+rt+`
`+pt)}else at!==""?Ie("WebGLProgram: Program Info Log:",at):(_t===""||Y==="")&&(K=!1);K&&(H.diagnostics={runnable:ut,programLog:at,vertexShader:{log:_t,prefix:_},fragmentShader:{log:Y,prefix:x}})}s.deleteShader(L),s.deleteShader(N),A=new vo(s,m),C=lS(s,m)}let A;this.getUniforms=function(){return A===void 0&&D(this),A};let C;this.getAttributes=function(){return C===void 0&&D(this),C};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,KM)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=QM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=L,this.fragmentShader=N,this}var wS=0,Yf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new jf(t),e.set(t,i)),i}},jf=class{constructor(t){this.id=wS++,this.code=t,this.usedTimes=0}};function AS(n){return n===rr||n===Ra||n===Ca}function ES(n,t,e,i,s,r){let o=new oa,a=new Yf,h=new Set,u=[],p=new Map,f=i.logarithmicDepthBuffer,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(A){return h.add(A),A===0?"uv":`uv${A}`}function m(A,C,U,H,Q,nt){let $=H.fog,at=Q.geometry,_t=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,Y=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,ut=t.get(A.envMap||_t,Y),K=ut&&ut.mapping===Ma?ut.image.height:null,rt=g[A.type];A.precision!==null&&(d=i.getMaxPrecision(A.precision),d!==A.precision&&Ie("WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));let pt=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Dt=pt!==void 0?pt.length:0,zt=0;at.morphAttributes.position!==void 0&&(zt=1),at.morphAttributes.normal!==void 0&&(zt=2),at.morphAttributes.color!==void 0&&(zt=3);let ge,Wt,he,st;if(rt){let Oe=ps[rt];ge=Oe.vertexShader,Wt=Oe.fragmentShader}else{ge=A.vertexShader,Wt=A.fragmentShader;let Oe=a.getVertexShaderStage(A),Ge=a.getFragmentShaderStage(A);a.update(A,Oe,Ge),he=Oe.id,st=Ge.id}let et=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),wt=Q.isInstancedMesh===!0,ht=Q.isBatchedMesh===!0,te=!!A.map,pe=!!A.matcap,ue=!!ut,Qt=!!A.aoMap,vt=!!A.lightMap,Ht=!!A.bumpMap&&A.wireframe===!1,re=!!A.normalMap,Ae=!!A.displacementMap,ke=!!A.emissiveMap,Se=!!A.metalnessMap,Ee=!!A.roughnessMap,Z=A.anisotropy>0,sn=A.clearcoat>0,We=A.dispersion>0,V=A.retroreflectivity>0,S=A.iridescence>0,it=A.sheen>0,ct=A.transmission>0,Mt=Z&&!!A.anisotropyMap,Vt=sn&&!!A.clearcoatMap,jt=sn&&!!A.clearcoatNormalMap,Et=sn&&!!A.clearcoatRoughnessMap,Ct=S&&!!A.iridescenceMap,ee=S&&!!A.iridescenceThicknessMap,fe=it&&!!A.sheenColorMap,Yt=it&&!!A.sheenRoughnessMap,ne=!!A.specularMap,_e=!!A.specularColorMap,Me=!!A.specularIntensityMap,Le=ct&&!!A.transmissionMap,J=ct&&!!A.thicknessMap,Ft=!!A.gradientMap,St=!!A.alphaMap,Zt=A.alphaTest>0,oe=!!A.alphaHash,Nt=!!A.extensions,ve=Gi;A.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ve=n.toneMapping);let ae={shaderID:rt,shaderType:A.type,shaderName:A.name,vertexShader:ge,fragmentShader:Wt,defines:A.defines,customVertexShaderID:he,customFragmentShaderID:st,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:ht,batchingColor:ht&&Q._colorsTexture!==null,instancing:wt,instancingColor:wt&&Q.instanceColor!==null,instancingMorph:wt&&Q.morphTexture!==null,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:te,matcap:pe,envMap:ue,envMapMode:ue&&ut.mapping,envMapCubeUVHeight:K,aoMap:Qt,lightMap:vt,bumpMap:Ht,normalMap:re,displacementMap:Ae,emissiveMap:ke,normalMapObjectSpace:re&&A.normalMapType===T0,normalMapTangentSpace:re&&A.normalMapType===Af,packedNormalMap:re&&A.normalMapType===Af&&AS(A.normalMap.format),metalnessMap:Se,roughnessMap:Ee,anisotropy:Z,anisotropyMap:Mt,clearcoat:sn,clearcoatMap:Vt,clearcoatNormalMap:jt,clearcoatRoughnessMap:Et,dispersion:We,retroreflection:V,iridescence:S,iridescenceMap:Ct,iridescenceThicknessMap:ee,sheen:it,sheenColorMap:fe,sheenRoughnessMap:Yt,specularMap:ne,specularColorMap:_e,specularIntensityMap:Me,transmission:ct,transmissionMap:Le,thicknessMap:J,gradientMap:Ft,opaque:A.transparent===!1&&A.blending===mo&&A.alphaToCoverage===!1,alphaMap:St,alphaTest:Zt,alphaHash:oe,combine:A.combine,mapUv:te&&v(A.map.channel),aoMapUv:Qt&&v(A.aoMap.channel),lightMapUv:vt&&v(A.lightMap.channel),bumpMapUv:Ht&&v(A.bumpMap.channel),normalMapUv:re&&v(A.normalMap.channel),displacementMapUv:Ae&&v(A.displacementMap.channel),emissiveMapUv:ke&&v(A.emissiveMap.channel),metalnessMapUv:Se&&v(A.metalnessMap.channel),roughnessMapUv:Ee&&v(A.roughnessMap.channel),anisotropyMapUv:Mt&&v(A.anisotropyMap.channel),clearcoatMapUv:Vt&&v(A.clearcoatMap.channel),clearcoatNormalMapUv:jt&&v(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&v(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(A.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&v(A.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&v(A.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&v(A.sheenRoughnessMap.channel),specularMapUv:ne&&v(A.specularMap.channel),specularColorMapUv:_e&&v(A.specularColorMap.channel),specularIntensityMapUv:Me&&v(A.specularIntensityMap.channel),transmissionMapUv:Le&&v(A.transmissionMap.channel),thicknessMapUv:J&&v(A.thicknessMap.channel),alphaMapUv:St&&v(A.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(re||Z),vertexNormals:!!at.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!at.attributes.uv&&(te||St),fog:!!$,useFog:A.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||at.attributes.normal===void 0&&re===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:at.attributes.position!==void 0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:zt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:nt.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:te&&A.map.isVideoTexture===!0&&Ze.getTransfer(A.map.colorSpace)===nn,decodeVideoTextureEmissive:ke&&A.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(A.emissiveMap.colorSpace)===nn,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ii,flipSided:A.side===ai,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Nt&&A.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&A.extensions.multiDraw===!0||ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ae.vertexUv1s=h.has(1),ae.vertexUv2s=h.has(2),ae.vertexUv3s=h.has(3),h.clear(),ae}function _(A){let C=[];if(A.shaderID?C.push(A.shaderID):(C.push(A.customVertexShaderID),C.push(A.customFragmentShaderID)),A.defines!==void 0)for(let U in A.defines)C.push(U),C.push(A.defines[U]);return A.isRawShaderMaterial===!1&&(x(C,A),T(C,A),C.push(n.outputColorSpace)),C.push(A.customProgramCacheKey),C.join()}function x(A,C){A.push(C.precision),A.push(C.outputColorSpace),A.push(C.envMapMode),A.push(C.envMapCubeUVHeight),A.push(C.mapUv),A.push(C.alphaMapUv),A.push(C.lightMapUv),A.push(C.aoMapUv),A.push(C.bumpMapUv),A.push(C.normalMapUv),A.push(C.displacementMapUv),A.push(C.emissiveMapUv),A.push(C.metalnessMapUv),A.push(C.roughnessMapUv),A.push(C.anisotropyMapUv),A.push(C.clearcoatMapUv),A.push(C.clearcoatNormalMapUv),A.push(C.clearcoatRoughnessMapUv),A.push(C.iridescenceMapUv),A.push(C.iridescenceThicknessMapUv),A.push(C.sheenColorMapUv),A.push(C.sheenRoughnessMapUv),A.push(C.specularMapUv),A.push(C.specularColorMapUv),A.push(C.specularIntensityMapUv),A.push(C.transmissionMapUv),A.push(C.thicknessMapUv),A.push(C.combine),A.push(C.fogExp2),A.push(C.sizeAttenuation),A.push(C.morphTargetsCount),A.push(C.morphAttributeCount),A.push(C.numSunLights),A.push(C.numDirLights),A.push(C.numPointLights),A.push(C.numSpotLights),A.push(C.numSpotLightMaps),A.push(C.numHemiLights),A.push(C.numRectAreaLights),A.push(C.numSunLightShadows),A.push(C.numDirLightShadows),A.push(C.numPointLightShadows),A.push(C.numSpotLightShadows),A.push(C.numSpotLightShadowsWithMaps),A.push(C.numLightProbes),A.push(C.shadowMapType),A.push(C.toneMapping),A.push(C.numClippingPlanes),A.push(C.numClipIntersection),A.push(C.depthPacking)}function T(A,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),A.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),A.push(o.mask)}function O(A){let C=g[A.type],U;if(C){let H=ps[C];U=V0.clone(H.uniforms)}else U=A.uniforms;return U}function R(A,C){let U=p.get(C);return U!==void 0?++U.usedTimes:(U=new SS(n,C,A,s),u.push(U),p.set(C,U)),U}function L(A){if(--A.usedTimes===0){let C=u.indexOf(A);u[C]=u[u.length-1],u.pop(),p.delete(A.cacheKey),A.destroy()}}function N(A){a.remove(A)}function D(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:O,acquireProgram:R,releaseProgram:L,releaseShaderCache:N,programs:u,dispose:D}}function TS(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,h){n.get(o)[a]=h}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function RS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ag(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function lg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function a(d,g,v,m,_,x){let T=n[t];return T===void 0?(T={id:d.id,object:d,geometry:g,material:v,materialVariant:o(d),groupOrder:m,renderOrder:d.renderOrder,z:_,group:x},n[t]=T):(T.id=d.id,T.object=d,T.geometry=g,T.material=v,T.materialVariant=o(d),T.groupOrder=m,T.renderOrder=d.renderOrder,T.z=_,T.group=x),t++,T}function h(d,g,v,m,_,x,T){T.reversedDepth===!0&&(_=-_);let O=a(d,g,v,m,_,x);v.transmission>0?i.push(O):v.transparent===!0?s.push(O):e.push(O)}function u(d,g,v,m,_,x){let T=a(d,g,v,m,_,x);v.transmission>0?i.unshift(T):v.transparent===!0?s.unshift(T):e.unshift(T)}function p(d,g){e.length>1&&e.sort(d||RS),i.length>1&&i.sort(g||ag),s.length>1&&s.sort(g||ag)}function f(){for(let d=t,g=n.length;d<g;d++){let v=n[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:h,unshift:u,finish:f,sort:p}}function CS(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new lg,n.set(i,[o])):s>=r.length?(o=new lg,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function IS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new ot,color:new Pe};break;case"SpotLight":e={position:new ot,direction:new ot,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ot,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ot,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":e={color:new Pe,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return n[t.id]=e,e}}}function PS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var LS=0;function DS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function NS(n){let t=new IS,e=PS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new ot);let s=new ot,r=new _n,o=new _n;function a(u){let p=0,f=0,d=0;for(let Q=0;Q<9;Q++)i.probe[Q].set(0,0,0);let g=0,v=0,m=0,_=0,x=0,T=0,O=0,R=0,L=0,N=0,D=0,A=0,C=0,U=0;u.sort(DS);for(let Q=0,nt=u.length;Q<nt;Q++){let $=u[Q],at=$.color,_t=$.intensity,Y=$.distance,ut=null;if($.shadow&&$.shadow.map&&($.shadow.map.texture.format===rr?ut=$.shadow.map.texture:ut=$.shadow.map.depthTexture||$.shadow.map.texture),$.isAmbientLight)p+=at.r*_t,f+=at.g*_t,d+=at.b*_t;else if($.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector($.sh.coefficients[K],_t);U++}else if($.isSunLight){let K=t.get($);if(K.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let rt=$.shadow,pt=e.get($);pt.shadowIntensity=rt.intensity,pt.shadowBias=rt.bias,pt.shadowNormalBias=rt.normalBias,pt.shadowRadius=rt.radius,pt.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),i.sunShadow[v]=pt,i.sunShadowMap[v]=ut;let Dt=rt.getViewportCount();for(let zt=0;zt<Dt;zt++)i.sunShadowMatrix[m+zt]=rt.getMatrix(zt),i.sunShadowCascade[m+zt]=rt._cascadeData[zt];m+=Dt,v++}i.sun[g]=K,g++}else if($.isDirectionalLight){let K=t.get($);if(K.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let rt=$.shadow,pt=e.get($);pt.shadowIntensity=rt.intensity,pt.shadowBias=rt.bias,pt.shadowNormalBias=rt.normalBias,pt.shadowRadius=rt.radius,pt.shadowMapSize=rt.mapSize,i.directionalShadow[_]=pt,i.directionalShadowMap[_]=ut,i.directionalShadowMatrix[_]=$.shadow.matrix,L++}i.directional[_]=K,_++}else if($.isSpotLight){let K=t.get($);K.position.setFromMatrixPosition($.matrixWorld),K.color.copy(at).multiplyScalar(_t),K.distance=Y,K.coneCos=Math.cos($.angle),K.penumbraCos=Math.cos($.angle*(1-$.penumbra)),K.decay=$.decay,i.spot[T]=K;let rt=$.shadow;if($.map&&(i.spotLightMap[A]=$.map,A++,rt.updateMatrices($),$.castShadow&&C++),i.spotLightMatrix[T]=rt.matrix,$.castShadow){let pt=e.get($);pt.shadowIntensity=rt.intensity,pt.shadowBias=rt.bias,pt.shadowNormalBias=rt.normalBias,pt.shadowRadius=rt.radius,pt.shadowMapSize=rt.mapSize,i.spotShadow[T]=pt,i.spotShadowMap[T]=ut,D++}T++}else if($.isRectAreaLight){let K=t.get($);K.color.copy(at).multiplyScalar(_t),K.halfWidth.set($.width*.5,0,0),K.halfHeight.set(0,$.height*.5,0),i.rectArea[O]=K,O++}else if($.isPointLight){let K=t.get($);if(K.color.copy($.color).multiplyScalar($.intensity),K.distance=$.distance,K.decay=$.decay,$.castShadow){let rt=$.shadow,pt=e.get($);pt.shadowIntensity=rt.intensity,pt.shadowBias=rt.bias,pt.shadowNormalBias=rt.normalBias,pt.shadowRadius=rt.radius,pt.shadowMapSize=rt.mapSize,pt.shadowCameraNear=rt.camera.near,pt.shadowCameraFar=rt.camera.far,i.pointShadow[x]=pt,i.pointShadowMap[x]=ut,i.pointShadowMatrix[x]=$.shadow.matrix,N++}i.point[x]=K,x++}else if($.isHemisphereLight){let K=t.get($);K.skyColor.copy($.color).multiplyScalar(_t),K.groundColor.copy($.groundColor).multiplyScalar(_t),i.hemi[R]=K,R++}}O>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=f,i.ambient[2]=d;let H=i.hash;(H.sunLength!==g||H.directionalLength!==_||H.pointLength!==x||H.spotLength!==T||H.rectAreaLength!==O||H.hemiLength!==R||H.numSunShadows!==v||H.numDirectionalShadows!==L||H.numPointShadows!==N||H.numSpotShadows!==D||H.numSpotMaps!==A||H.numLightProbes!==U)&&(i.sun.length=g,i.directional.length=_,i.spot.length=T,i.rectArea.length=O,i.point.length=x,i.hemi.length=R,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=N,i.pointShadowMap.length=N,i.pointShadowMatrix.length=N,i.spotShadow.length=D,i.spotShadowMap.length=D,i.spotLightMatrix.length=D+A-C,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=U,H.sunLength=g,H.directionalLength=_,H.pointLength=x,H.spotLength=T,H.rectAreaLength=O,H.hemiLength=R,H.numSunShadows=v,H.numDirectionalShadows=L,H.numPointShadows=N,H.numSpotShadows=D,H.numSpotMaps=A,H.numLightProbes=U,i.version=LS++)}function h(u,p){let f=0,d=0,g=0,v=0,m=0,_=0,x=p.matrixWorldInverse;for(let T=0,O=u.length;T<O;T++){let R=u[T];if(R.isSunLight){let L=i.sun[f];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(x),f++}else if(R.isDirectionalLight){let L=i.directional[d];L.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(x),d++}else if(R.isSpotLight){let L=i.spot[v];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(x),L.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(x),v++}else if(R.isRectAreaLight){let L=i.rectArea[m];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(x),o.identity(),r.copy(R.matrixWorld),r.premultiply(x),o.extractRotation(r),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),m++}else if(R.isPointLight){let L=i.point[g];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(x),g++}else if(R.isHemisphereLight){let L=i.hemi[_];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(x),_++}}}return{setup:a,setupView:h,state:i}}function cg(n){let t=new NS(n),e=[],i=[],s=[];function r(d){f.camera=d,e.length=0,i.length=0,s.length=0}function o(d){e.push(d)}function a(d){i.push(d)}function h(d){s.push(d)}function u(){t.setup(e)}function p(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:u,setupLightsView:p,pushLight:o,pushShadow:a,pushLightProbeGrid:h}}function US(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new cg(n),t.set(s,[a])):r>=o.length?(a=new cg(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var kS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FS=`uniform sampler2D shadow_pass;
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
}`,OS=[new ot(1,0,0),new ot(-1,0,0),new ot(0,1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1)],zS=[new ot(0,-1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1),new ot(0,-1,0),new ot(0,-1,0)],ug=new _n,Pa=new ot,Hf=new ot;function BS(n,t,e){let i=new ha,s=new Xe,r=new Xe,o=new An,a=new cc,h=new uc,u={},p=e.maxTextureSize,f={[er]:ai,[ai]:er,[Ii]:Ii},d=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:kS,fragmentShader:FS}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let v=new In;v.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new $e(v,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ba;let x=this.type;this.render=function(N,D,A){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||N.length===0)return;this.type===s0&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ba);let C=n.getRenderTarget(),U=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),Q=n.state;Q.setBlending(fs),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let nt=x!==this.type;nt&&D.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(at=>at.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,at=N.length;$<at;$++){let _t=N[$],Y=_t.shadow;if(Y===void 0){Ie("WebGLShadowMap:",_t,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ut=Y.getFrameExtents();s.multiply(ut),r.copy(Y.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/ut.x),s.x=r.x*ut.x,Y.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/ut.y),s.y=r.y*ut.y,Y.mapSize.y=r.y));let K=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=K,Y.map===null||nt===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===po){if(_t.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new mi(s.x,s.y,{format:rr,type:qi,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),Y.map.texture.name=_t.name+".shadowMap",Y.map.depthTexture=new Js(s.x,s.y,Xi),Y.map.depthTexture.name=_t.name+".shadowMapDepth",Y.map.depthTexture.format=as,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Hn,Y.map.depthTexture.magFilter=Hn}else _t.isPointLight?(Y.map=new pu(s.x),Y.map.depthTexture=new ac(s.x,Wi)):(Y.map=new mi(s.x,s.y),Y.map.depthTexture=new Js(s.x,s.y,Wi)),Y.map.depthTexture.name=_t.name+".shadowMap",Y.map.depthTexture.format=as,this.type===ba?(Y.map.depthTexture.compareFunction=K?uu:cu,Y.map.depthTexture.minFilter=Dn,Y.map.depthTexture.magFilter=Dn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Hn,Y.map.depthTexture.magFilter=Hn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let rt=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();_t.isPointLight!==!0&&Y.updateMatrices(_t,A);for(let pt=0;pt<rt;pt++){let Dt=Y.getCamera(pt);if(_t.isPointLight){let zt=Y.camera,ge=Y.matrix,Wt=_t.distance||zt.far;Wt!==zt.far&&(zt.far=Wt,zt.updateProjectionMatrix()),Pa.setFromMatrixPosition(_t.matrixWorld),zt.position.copy(Pa),Hf.copy(zt.position),Hf.add(OS[pt]),zt.up.copy(zS[pt]),zt.lookAt(Hf),zt.updateMatrixWorld(),ge.makeTranslation(-Pa.x,-Pa.y,-Pa.z),ug.multiplyMatrices(zt.projectionMatrix,zt.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(ug,zt.coordinateSystem,zt.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,pt),n.clear();else{pt===0&&(n.setRenderTarget(Y.map),n.clear());let zt=Y.getViewport(pt);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),Q.viewport(o)}i=Y.getFrustum(pt),R(D,A,Dt,_t,this.type)}Y.isPointLightShadow!==!0&&this.type===po&&T(Y,A),Y.needsUpdate=!1}x=this.type,_.needsUpdate=!1,n.setRenderTarget(C,U,H)};function T(N,D){let A=t.update(m);d.defines.VSM_SAMPLES!==N.blurSamples&&(d.defines.VSM_SAMPLES=N.blurSamples,g.defines.VSM_SAMPLES=N.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),N.mapPass===null?N.mapPass=new mi(s.x,s.y,{format:rr,type:qi}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),d.uniforms.shadow_pass.value=N.map.depthTexture,d.uniforms.resolution.value.set(N.map.width,N.map.height),d.uniforms.radius.value=N.radius,n.setRenderTarget(N.mapPass),n.clear(),n.renderBufferDirect(D,null,A,d,m,null),g.uniforms.shadow_pass.value=N.mapPass.texture,g.uniforms.resolution.value.set(N.map.width,N.map.height),g.uniforms.radius.value=N.radius,n.setRenderTarget(N.map),n.clear(),n.renderBufferDirect(D,null,A,g,m,null)}function O(N,D,A,C){let U=null,H=A.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(H!==void 0)U=H;else if(U=A.isPointLight===!0?h:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let Q=U.uuid,nt=D.uuid,$=u[Q];$===void 0&&($={},u[Q]=$);let at=$[nt];at===void 0&&(at=U.clone(),$[nt]=at,D.addEventListener("dispose",L)),U=at}if(U.visible=D.visible,U.wireframe=D.wireframe,C===po?U.side=D.shadowSide!==null?D.shadowSide:D.side:U.side=D.shadowSide!==null?D.shadowSide:f[D.side],U.alphaMap=D.alphaMap,U.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,U.map=D.map,U.clipShadows=D.clipShadows,U.clippingPlanes=D.clippingPlanes,U.clipIntersection=D.clipIntersection,U.displacementMap=D.displacementMap,U.displacementScale=D.displacementScale,U.displacementBias=D.displacementBias,U.wireframeLinewidth=D.wireframeLinewidth,U.linewidth=D.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let Q=n.properties.get(U);Q.light=A}return U}function R(N,D,A,C,U){if(N.visible===!1)return;if(N.layers.test(D.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&U===po)&&(!N.frustumCulled||N.intersectsFrustum(i))){N.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,N.matrixWorld);let nt=t.update(N),$=N.material;if(Array.isArray($)){let at=nt.groups;for(let _t=0,Y=at.length;_t<Y;_t++){let ut=at[_t],K=$[ut.materialIndex];if(K&&K.visible){let rt=O(N,K,C,U);N.onBeforeShadow(n,N,D,A,nt,rt,ut),n.renderBufferDirect(A,null,nt,rt,N,ut),N.onAfterShadow(n,N,D,A,nt,rt,ut)}}}else if($.visible){let at=O(N,$,C,U);N.onBeforeShadow(n,N,D,A,nt,at,null),n.renderBufferDirect(A,null,nt,at,N,null),N.onAfterShadow(n,N,D,A,nt,at,null)}}let Q=N.children;for(let nt=0,$=Q.length;nt<$;nt++)R(Q[nt],D,A,C,U)}function L(N){N.target.removeEventListener("dispose",L);for(let A in u){let C=u[A],U=N.target.uuid;U in C&&(C[U].dispose(),delete C[U])}}}function VS(n,t){function e(){let J=!1,Ft=new An,St=null,Zt=new An(0,0,0,0);return{setMask:function(oe){St!==oe&&!J&&(n.colorMask(oe,oe,oe,oe),St=oe)},setLocked:function(oe){J=oe},setClear:function(oe,Nt,ve,ae,Oe){Oe===!0&&(oe*=ae,Nt*=ae,ve*=ae),Ft.set(oe,Nt,ve,ae),Zt.equals(Ft)===!1&&(n.clearColor(oe,Nt,ve,ae),Zt.copy(Ft))},reset:function(){J=!1,St=null,Zt.set(-1,0,0,0)}}}function i(){let J=!1,Ft=!1,St=null,Zt=null,oe=null;return{setReversed:function(Nt){if(Ft!==Nt){let ve=t.get("EXT_clip_control");Nt?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),Ft=Nt;let ae=oe;oe=null,this.setClear(ae)}},getReversed:function(){return Ft},setTest:function(Nt){Nt?et(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(Nt){St!==Nt&&!J&&(n.depthMask(Nt),St=Nt)},setFunc:function(Nt){if(Ft&&(Nt=O0[Nt]),Zt!==Nt){switch(Nt){case Hl:n.depthFunc(n.NEVER);break;case Gl:n.depthFunc(n.ALWAYS);break;case Wl:n.depthFunc(n.LESS);break;case oo:n.depthFunc(n.LEQUAL);break;case Xl:n.depthFunc(n.EQUAL);break;case ql:n.depthFunc(n.GEQUAL);break;case $l:n.depthFunc(n.GREATER);break;case Yl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Zt=Nt}},setLocked:function(Nt){J=Nt},setClear:function(Nt){oe!==Nt&&(oe=Nt,Ft&&(Nt=1-Nt),n.clearDepth(Nt))},reset:function(){J=!1,St=null,Zt=null,oe=null,Ft=!1}}}function s(){let J=!1,Ft=null,St=null,Zt=null,oe=null,Nt=null,ve=null,ae=null,Oe=null;return{setTest:function(Ge){J||(Ge?et(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(Ge){Ft!==Ge&&!J&&(n.stencilMask(Ge),Ft=Ge)},setFunc:function(Ge,Nn,En){(St!==Ge||Zt!==Nn||oe!==En)&&(n.stencilFunc(Ge,Nn,En),St=Ge,Zt=Nn,oe=En)},setOp:function(Ge,Nn,En){(Nt!==Ge||ve!==Nn||ae!==En)&&(n.stencilOp(Ge,Nn,En),Nt=Ge,ve=Nn,ae=En)},setLocked:function(Ge){J=Ge},setClear:function(Ge){Oe!==Ge&&(n.clearStencil(Ge),Oe=Ge)},reset:function(){J=!1,Ft=null,St=null,Zt=null,oe=null,Nt=null,ve=null,ae=null,Oe=null}}}let r=new e,o=new i,a=new s,h=new WeakMap,u=new WeakMap,p={},f={},d={},g=new WeakMap,v=[],m=null,_=!1,x=null,T=null,O=null,R=null,L=null,N=null,D=null,A=new Pe(0,0,0),C=0,U=!1,H=null,Q=null,nt=null,$=null,at=null,_t=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ut=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(K)[1]),Y=ut>=1):K.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Y=ut>=2);let rt=null,pt={},Dt=n.getParameter(n.SCISSOR_BOX),zt=n.getParameter(n.VIEWPORT),ge=new An().fromArray(Dt),Wt=new An().fromArray(zt);function he(J,Ft,St,Zt){let oe=new Uint8Array(4),Nt=n.createTexture();n.bindTexture(J,Nt),n.texParameteri(J,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(J,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ve=0;ve<St;ve++)J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?n.texImage3D(Ft,0,n.RGBA,1,1,Zt,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(Ft+ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return Nt}let st={};st[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),st[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),st[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(n.DEPTH_TEST),o.setFunc(oo),Ht(!1),re(nf),et(n.CULL_FACE),Qt(fs);function et(J){p[J]!==!0&&(n.enable(J),p[J]=!0)}function mt(J){p[J]!==!1&&(n.disable(J),p[J]=!1)}function wt(J,Ft){return d[J]!==Ft?(n.bindFramebuffer(J,Ft),d[J]=Ft,J===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ft),J===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ft),!0):!1}function ht(J,Ft){let St=v,Zt=!1;if(J){St=g.get(Ft),St===void 0&&(St=[],g.set(Ft,St));let oe=J.textures;if(St.length!==oe.length||St[0]!==n.COLOR_ATTACHMENT0){for(let Nt=0,ve=oe.length;Nt<ve;Nt++)St[Nt]=n.COLOR_ATTACHMENT0+Nt;St.length=oe.length,Zt=!0}}else St[0]!==n.BACK&&(St[0]=n.BACK,Zt=!0);Zt&&n.drawBuffers(St)}function te(J){return m!==J?(n.useProgram(J),m=J,!0):!1}let pe={[wr]:n.FUNC_ADD,[o0]:n.FUNC_SUBTRACT,[a0]:n.FUNC_REVERSE_SUBTRACT};pe[l0]=n.MIN,pe[c0]=n.MAX;let ue={[u0]:n.ZERO,[h0]:n.ONE,[f0]:n.SRC_COLOR,[af]:n.SRC_ALPHA,[x0]:n.SRC_ALPHA_SATURATE,[g0]:n.DST_COLOR,[p0]:n.DST_ALPHA,[d0]:n.ONE_MINUS_SRC_COLOR,[lf]:n.ONE_MINUS_SRC_ALPHA,[y0]:n.ONE_MINUS_DST_COLOR,[m0]:n.ONE_MINUS_DST_ALPHA,[_0]:n.CONSTANT_COLOR,[v0]:n.ONE_MINUS_CONSTANT_COLOR,[b0]:n.CONSTANT_ALPHA,[M0]:n.ONE_MINUS_CONSTANT_ALPHA};function Qt(J,Ft,St,Zt,oe,Nt,ve,ae,Oe,Ge){if(J===fs){_===!0&&(mt(n.BLEND),_=!1);return}if(_===!1&&(et(n.BLEND),_=!0),J!==r0){if(J!==x||Ge!==U){if((T!==wr||L!==wr)&&(n.blendEquation(n.FUNC_ADD),T=wr,L=wr),Ge)switch(J){case mo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sf:n.blendFunc(n.ONE,n.ONE);break;case rf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case of:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ue("WebGLState: Invalid blending: ",J);break}else switch(J){case mo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rf:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case of:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",J);break}O=null,R=null,N=null,D=null,A.set(0,0,0),C=0,x=J,U=Ge}return}oe=oe||Ft,Nt=Nt||St,ve=ve||Zt,(Ft!==T||oe!==L)&&(n.blendEquationSeparate(pe[Ft],pe[oe]),T=Ft,L=oe),(St!==O||Zt!==R||Nt!==N||ve!==D)&&(n.blendFuncSeparate(ue[St],ue[Zt],ue[Nt],ue[ve]),O=St,R=Zt,N=Nt,D=ve),(ae.equals(A)===!1||Oe!==C)&&(n.blendColor(ae.r,ae.g,ae.b,Oe),A.copy(ae),C=Oe),x=J,U=!1}function vt(J,Ft){J.side===Ii?mt(n.CULL_FACE):et(n.CULL_FACE);let St=J.side===ai;Ft&&(St=!St),Ht(St),J.blending===mo&&J.transparent===!1?Qt(fs):Qt(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);let Zt=J.stencilWrite;a.setTest(Zt),Zt&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),ke(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(J){H!==J&&(J?n.frontFace(n.CW):n.frontFace(n.CCW),H=J)}function re(J){J!==n0?(et(n.CULL_FACE),J!==Q&&(J===nf?n.cullFace(n.BACK):J===i0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),Q=J}function Ae(J){J!==nt&&(Y&&n.lineWidth(J),nt=J)}function ke(J,Ft,St){J?(et(n.POLYGON_OFFSET_FILL),($!==Ft||at!==St)&&($=Ft,at=St,o.getReversed()&&(Ft=-Ft),n.polygonOffset(Ft,St))):mt(n.POLYGON_OFFSET_FILL)}function Se(J){J?et(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function Ee(J){J===void 0&&(J=n.TEXTURE0+_t-1),rt!==J&&(n.activeTexture(J),rt=J)}function Z(J,Ft,St){St===void 0&&(rt===null?St=n.TEXTURE0+_t-1:St=rt);let Zt=pt[St];Zt===void 0&&(Zt={type:void 0,texture:void 0},pt[St]=Zt),(Zt.type!==J||Zt.texture!==Ft)&&(rt!==St&&(n.activeTexture(St),rt=St),n.bindTexture(J,Ft||st[J]),Zt.type=J,Zt.texture=Ft)}function sn(){let J=pt[rt];J!==void 0&&J.type!==void 0&&(n.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function We(){try{n.compressedTexImage2D(...arguments)}catch(J){Ue("WebGLState:",J)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(J){Ue("WebGLState:",J)}}function S(){try{n.texSubImage2D(...arguments)}catch(J){Ue("WebGLState:",J)}}function it(){try{n.texSubImage3D(...arguments)}catch(J){Ue("WebGLState:",J)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(J){Ue("WebGLState:",J)}}function Mt(){try{n.compressedTexSubImage3D(...arguments)}catch(J){Ue("WebGLState:",J)}}function Vt(){try{n.texStorage2D(...arguments)}catch(J){Ue("WebGLState:",J)}}function jt(){try{n.texStorage3D(...arguments)}catch(J){Ue("WebGLState:",J)}}function Et(){try{n.texImage2D(...arguments)}catch(J){Ue("WebGLState:",J)}}function Ct(){try{n.texImage3D(...arguments)}catch(J){Ue("WebGLState:",J)}}function ee(J){return f[J]!==void 0?f[J]:n.getParameter(J)}function fe(J,Ft){f[J]!==Ft&&(n.pixelStorei(J,Ft),f[J]=Ft)}function Yt(J){ge.equals(J)===!1&&(n.scissor(J.x,J.y,J.z,J.w),ge.copy(J))}function ne(J){Wt.equals(J)===!1&&(n.viewport(J.x,J.y,J.z,J.w),Wt.copy(J))}function _e(J,Ft){let St=u.get(Ft);St===void 0&&(St=new WeakMap,u.set(Ft,St));let Zt=St.get(J);Zt===void 0&&(Zt=n.getUniformBlockIndex(Ft,J.name),St.set(J,Zt))}function Me(J,Ft){let Zt=u.get(Ft).get(J);h.get(Ft)!==Zt&&(n.uniformBlockBinding(Ft,Zt,J.__bindingPointIndex),h.set(Ft,Zt))}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),p={},f={},rt=null,pt={},d={},g=new WeakMap,v=[],m=null,_=!1,x=null,T=null,O=null,R=null,L=null,N=null,D=null,A=new Pe(0,0,0),C=0,U=!1,H=null,Q=null,nt=null,$=null,at=null,ge.set(0,0,n.canvas.width,n.canvas.height),Wt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:mt,bindFramebuffer:wt,drawBuffers:ht,useProgram:te,setBlending:Qt,setMaterial:vt,setFlipSided:Ht,setCullFace:re,setLineWidth:Ae,setPolygonOffset:ke,setScissorTest:Se,activeTexture:Ee,bindTexture:Z,unbindTexture:sn,compressedTexImage2D:We,compressedTexImage3D:V,texImage2D:Et,texImage3D:Ct,pixelStorei:fe,getParameter:ee,updateUBOMapping:_e,uniformBlockBinding:Me,texStorage2D:Vt,texStorage3D:jt,texSubImage2D:S,texSubImage3D:it,compressedTexSubImage2D:ct,compressedTexSubImage3D:Mt,scissor:Yt,viewport:ne,reset:Le}}function HS(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Xe,p=new WeakMap,f=new Set,d,g=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(V,S){return v?new OffscreenCanvas(V,S):ia("canvas")}function _(V,S,it){let ct=1,Mt=We(V);if((Mt.width>it||Mt.height>it)&&(ct=it/Math.max(Mt.width,Mt.height)),ct<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let Vt=Math.floor(ct*Mt.width),jt=Math.floor(ct*Mt.height);d===void 0&&(d=m(Vt,jt));let Et=S?m(Vt,jt):d;return Et.width=Vt,Et.height=jt,Et.getContext("2d").drawImage(V,0,0,Vt,jt),Ie("WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+Vt+"x"+jt+")."),Et}else return"data"in V&&Ie("WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),V;return V}function x(V){return V.generateMipmaps}function T(V){n.generateMipmap(V)}function O(V){return V.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?n.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(V,S,it,ct,Mt,Vt=!1){if(V!==null){if(n[V]!==void 0)return n[V];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let jt;ct&&(jt=t.get("EXT_texture_norm16"),jt||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Et=S;if(S===n.RED&&(it===n.FLOAT&&(Et=n.R32F),it===n.HALF_FLOAT&&(Et=n.R16F),it===n.UNSIGNED_BYTE&&(Et=n.R8),it===n.UNSIGNED_SHORT&&jt&&(Et=jt.R16_EXT),it===n.SHORT&&jt&&(Et=jt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(it===n.UNSIGNED_BYTE&&(Et=n.R8UI),it===n.UNSIGNED_SHORT&&(Et=n.R16UI),it===n.UNSIGNED_INT&&(Et=n.R32UI),it===n.BYTE&&(Et=n.R8I),it===n.SHORT&&(Et=n.R16I),it===n.INT&&(Et=n.R32I)),S===n.RG&&(it===n.FLOAT&&(Et=n.RG32F),it===n.HALF_FLOAT&&(Et=n.RG16F),it===n.UNSIGNED_BYTE&&(Et=n.RG8),it===n.UNSIGNED_SHORT&&jt&&(Et=jt.RG16_EXT),it===n.SHORT&&jt&&(Et=jt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(it===n.UNSIGNED_BYTE&&(Et=n.RG8UI),it===n.UNSIGNED_SHORT&&(Et=n.RG16UI),it===n.UNSIGNED_INT&&(Et=n.RG32UI),it===n.BYTE&&(Et=n.RG8I),it===n.SHORT&&(Et=n.RG16I),it===n.INT&&(Et=n.RG32I)),S===n.RGB_INTEGER&&(it===n.UNSIGNED_BYTE&&(Et=n.RGB8UI),it===n.UNSIGNED_SHORT&&(Et=n.RGB16UI),it===n.UNSIGNED_INT&&(Et=n.RGB32UI),it===n.BYTE&&(Et=n.RGB8I),it===n.SHORT&&(Et=n.RGB16I),it===n.INT&&(Et=n.RGB32I)),S===n.RGBA_INTEGER&&(it===n.UNSIGNED_BYTE&&(Et=n.RGBA8UI),it===n.UNSIGNED_SHORT&&(Et=n.RGBA16UI),it===n.UNSIGNED_INT&&(Et=n.RGBA32UI),it===n.BYTE&&(Et=n.RGBA8I),it===n.SHORT&&(Et=n.RGBA16I),it===n.INT&&(Et=n.RGBA32I)),S===n.RGB&&(it===n.UNSIGNED_SHORT&&jt&&(Et=jt.RGB16_EXT),it===n.SHORT&&jt&&(Et=jt.RGB16_SNORM_EXT),it===n.UNSIGNED_INT_5_9_9_9_REV&&(Et=n.RGB9_E5),it===n.UNSIGNED_INT_10F_11F_11F_REV&&(Et=n.R11F_G11F_B10F)),S===n.RGBA){let Ct=Vt?ea:Ze.getTransfer(Mt);it===n.FLOAT&&(Et=n.RGBA32F),it===n.HALF_FLOAT&&(Et=n.RGBA16F),it===n.UNSIGNED_BYTE&&(Et=Ct===nn?n.SRGB8_ALPHA8:n.RGBA8),it===n.UNSIGNED_SHORT&&jt&&(Et=jt.RGBA16_EXT),it===n.SHORT&&jt&&(Et=jt.RGBA16_SNORM_EXT),it===n.UNSIGNED_SHORT_4_4_4_4&&(Et=n.RGBA4),it===n.UNSIGNED_SHORT_5_5_5_1&&(Et=n.RGB5_A1)}return(Et===n.R16F||Et===n.R32F||Et===n.RG16F||Et===n.RG32F||Et===n.RGBA16F||Et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Et}function L(V,S){let it;return V?S===null||S===Wi||S===yo?it=n.DEPTH24_STENCIL8:S===Xi?it=n.DEPTH32F_STENCIL8:S===go&&(it=n.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wi||S===yo?it=n.DEPTH_COMPONENT24:S===Xi?it=n.DEPTH_COMPONENT32F:S===go&&(it=n.DEPTH_COMPONENT16),it}function N(V,S){return x(V)===!0||V.isFramebufferTexture&&V.minFilter!==Hn&&V.minFilter!==Dn?Math.log2(Math.max(S.width,S.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?S.mipmaps.length:1}function D(V){let S=V.target;S.removeEventListener("dispose",D),C(S),S.isVideoTexture&&p.delete(S),S.isHTMLTexture&&f.delete(S)}function A(V){let S=V.target;S.removeEventListener("dispose",A),H(S)}function C(V){let S=i.get(V);if(S.__webglInit===void 0)return;let it=V.source,ct=g.get(it);if(ct){let Mt=ct[S.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&U(V),Object.keys(ct).length===0&&g.delete(it)}i.remove(V)}function U(V){let S=i.get(V);n.deleteTexture(S.__webglTexture);let it=V.source,ct=g.get(it);delete ct[S.__cacheKey],o.memory.textures--}function H(V){let S=i.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),i.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(S.__webglFramebuffer[ct]))for(let Mt=0;Mt<S.__webglFramebuffer[ct].length;Mt++)n.deleteFramebuffer(S.__webglFramebuffer[ct][Mt]);else n.deleteFramebuffer(S.__webglFramebuffer[ct]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ct])}else{if(Array.isArray(S.__webglFramebuffer))for(let ct=0;ct<S.__webglFramebuffer.length;ct++)n.deleteFramebuffer(S.__webglFramebuffer[ct]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ct=0;ct<S.__webglColorRenderbuffer.length;ct++)S.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ct]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let it=V.textures;for(let ct=0,Mt=it.length;ct<Mt;ct++){let Vt=i.get(it[ct]);Vt.__webglTexture&&(n.deleteTexture(Vt.__webglTexture),o.memory.textures--),i.remove(it[ct])}i.remove(V)}let Q=0;function nt(){Q=0}function $(){return Q}function at(V){Q=V}function _t(){let V=Q;return V>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,V}function Y(V){let S=[];return S.push(V.wrapS),S.push(V.wrapT),S.push(V.wrapR||0),S.push(V.magFilter),S.push(V.minFilter),S.push(V.anisotropy),S.push(V.internalFormat),S.push(V.format),S.push(V.type),S.push(V.generateMipmaps),S.push(V.premultiplyAlpha),S.push(V.flipY),S.push(V.unpackAlignment),S.push(V.colorSpace),S.join()}function ut(V,S){let it=i.get(V);if(V.isVideoTexture&&Z(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&it.__version!==V.version){let ct=V.image;if(ct===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(it,V,S);return}}else V.isExternalTexture&&(it.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,it.__webglTexture,n.TEXTURE0+S)}function K(V,S){let it=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&it.__version!==V.version){mt(it,V,S);return}else V.isExternalTexture&&(it.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,it.__webglTexture,n.TEXTURE0+S)}function rt(V,S){let it=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&it.__version!==V.version){mt(it,V,S);return}e.bindTexture(n.TEXTURE_3D,it.__webglTexture,n.TEXTURE0+S)}function pt(V,S){let it=i.get(V);if(V.isCubeDepthTexture!==!0&&V.version>0&&it.__version!==V.version){wt(it,V,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture,n.TEXTURE0+S)}let Dt={[jl]:n.REPEAT,[os]:n.CLAMP_TO_EDGE,[Zl]:n.MIRRORED_REPEAT},zt={[Hn]:n.NEAREST,[A0]:n.NEAREST_MIPMAP_NEAREST,[Sa]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[Ec]:n.LINEAR_MIPMAP_NEAREST,[ir]:n.LINEAR_MIPMAP_LINEAR},ge={[C0]:n.NEVER,[N0]:n.ALWAYS,[I0]:n.LESS,[cu]:n.LEQUAL,[P0]:n.EQUAL,[uu]:n.GEQUAL,[L0]:n.GREATER,[D0]:n.NOTEQUAL};function Wt(V,S){if(S.type===Xi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Dn||S.magFilter===Ec||S.magFilter===Sa||S.magFilter===ir||S.minFilter===Dn||S.minFilter===Ec||S.minFilter===Sa||S.minFilter===ir)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(V,n.TEXTURE_WRAP_S,Dt[S.wrapS]),n.texParameteri(V,n.TEXTURE_WRAP_T,Dt[S.wrapT]),(V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY)&&n.texParameteri(V,n.TEXTURE_WRAP_R,Dt[S.wrapR]),n.texParameteri(V,n.TEXTURE_MAG_FILTER,zt[S.magFilter]),n.texParameteri(V,n.TEXTURE_MIN_FILTER,zt[S.minFilter]),S.compareFunction&&(n.texParameteri(V,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(V,n.TEXTURE_COMPARE_FUNC,ge[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Hn||S.minFilter!==Sa&&S.minFilter!==ir||S.type===Xi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");n.texParameterf(V,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function he(V,S){let it=!1;V.__webglInit===void 0&&(V.__webglInit=!0,S.addEventListener("dispose",D));let ct=S.source,Mt=g.get(ct);Mt===void 0&&(Mt={},g.set(ct,Mt));let Vt=Y(S);if(Vt!==V.__cacheKey){Mt[Vt]===void 0&&(Mt[Vt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,it=!0),Mt[Vt].usedTimes++;let jt=Mt[V.__cacheKey];jt!==void 0&&(Mt[V.__cacheKey].usedTimes--,jt.usedTimes===0&&U(S)),V.__cacheKey=Vt,V.__webglTexture=Mt[Vt].texture}return it}function st(V,S,it){return Math.floor(Math.floor(V/it)/S)}function et(V,S,it,ct){let Vt=V.updateRanges;if(Vt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,it,ct,S.data);else{Vt.sort((fe,Yt)=>fe.start-Yt.start);let jt=0;for(let fe=1;fe<Vt.length;fe++){let Yt=Vt[jt],ne=Vt[fe],_e=Yt.start+Yt.count,Me=st(ne.start,S.width,4),Le=st(Yt.start,S.width,4);ne.start<=_e+1&&Me===Le&&st(ne.start+ne.count-1,S.width,4)===Me?Yt.count=Math.max(Yt.count,ne.start+ne.count-Yt.start):(++jt,Vt[jt]=ne)}Vt.length=jt+1;let Et=e.getParameter(n.UNPACK_ROW_LENGTH),Ct=e.getParameter(n.UNPACK_SKIP_PIXELS),ee=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let fe=0,Yt=Vt.length;fe<Yt;fe++){let ne=Vt[fe],_e=Math.floor(ne.start/4),Me=Math.ceil(ne.count/4),Le=_e%S.width,J=Math.floor(_e/S.width),Ft=Me,St=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),e.pixelStorei(n.UNPACK_SKIP_ROWS,J),e.texSubImage2D(n.TEXTURE_2D,0,Le,J,Ft,St,it,ct,S.data)}V.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,ee)}}function mt(V,S,it){let ct=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ct=n.TEXTURE_3D);let Mt=he(V,S),Vt=S.source;e.bindTexture(ct,V.__webglTexture,n.TEXTURE0+it);let jt=i.get(Vt);if(Vt.version!==jt.__version||Mt===!0){if(e.activeTexture(n.TEXTURE0+it),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let St=Ze.getPrimaries(Ze.workingColorSpace),Zt=S.colorSpace===Is?null:Ze.getPrimaries(S.colorSpace),oe=S.colorSpace===Is||St===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let Ct=_(S.image,!1,s.maxTextureSize);Ct=sn(S,Ct);let ee=r.convert(S.format,S.colorSpace),fe=r.convert(S.type),Yt=R(S.internalFormat,ee,fe,S.normalized,S.colorSpace,S.isVideoTexture);Wt(ct,S);let ne,_e=S.mipmaps,Me=S.isVideoTexture!==!0,Le=jt.__version===void 0||Mt===!0,J=Vt.dataReady,Ft=N(S,Ct);if(S.isDepthTexture)Yt=L(S.format===sr,S.type),Le&&(Me?e.texStorage2D(n.TEXTURE_2D,1,Yt,Ct.width,Ct.height):e.texImage2D(n.TEXTURE_2D,0,Yt,Ct.width,Ct.height,0,ee,fe,null));else if(S.isDataTexture)if(_e.length>0){Me&&Le&&e.texStorage2D(n.TEXTURE_2D,Ft,Yt,_e[0].width,_e[0].height);for(let St=0,Zt=_e.length;St<Zt;St++)ne=_e[St],Me?J&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,ne.width,ne.height,ee,fe,ne.data):e.texImage2D(n.TEXTURE_2D,St,Yt,ne.width,ne.height,0,ee,fe,ne.data);S.generateMipmaps=!1}else Me?(Le&&e.texStorage2D(n.TEXTURE_2D,Ft,Yt,Ct.width,Ct.height),J&&et(S,Ct,ee,fe)):e.texImage2D(n.TEXTURE_2D,0,Yt,Ct.width,Ct.height,0,ee,fe,Ct.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Me&&Le&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,Yt,_e[0].width,_e[0].height,Ct.depth);for(let St=0,Zt=_e.length;St<Zt;St++)if(ne=_e[St],S.format!==Pi)if(ee!==null)if(Me){if(J)if(S.layerUpdates.size>0){let oe=Pf(ne.width,ne.height,S.format,S.type);for(let Nt of S.layerUpdates){let ve=ne.data.subarray(Nt*oe/ne.data.BYTES_PER_ELEMENT,(Nt+1)*oe/ne.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,Nt,ne.width,ne.height,1,ee,ve)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,0,ne.width,ne.height,Ct.depth,ee,ne.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,St,Yt,ne.width,ne.height,Ct.depth,0,ne.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?J&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,0,ne.width,ne.height,Ct.depth,ee,fe,ne.data):e.texImage3D(n.TEXTURE_2D_ARRAY,St,Yt,ne.width,ne.height,Ct.depth,0,ee,fe,ne.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Me&&Le&&e.texStorage2D(n.TEXTURE_2D,Ft,Yt,_e[0].width,_e[0].height);for(let St=0,Zt=_e.length;St<Zt;St++)ne=_e[St],S.format!==Pi?ee!==null?Me?J&&e.compressedTexSubImage2D(n.TEXTURE_2D,St,0,0,ne.width,ne.height,ee,ne.data):e.compressedTexImage2D(n.TEXTURE_2D,St,Yt,ne.width,ne.height,0,ne.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?J&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,ne.width,ne.height,ee,fe,ne.data):e.texImage2D(n.TEXTURE_2D,St,Yt,ne.width,ne.height,0,ee,fe,ne.data)}else if(S.isDataArrayTexture)if(Me){if(Le&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,Yt,Ct.width,Ct.height,Ct.depth),J)if(S.layerUpdates.size>0){let St=Pf(Ct.width,Ct.height,S.format,S.type);for(let Zt of S.layerUpdates){let oe=Ct.data.subarray(Zt*St/Ct.data.BYTES_PER_ELEMENT,(Zt+1)*St/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,Ct.width,Ct.height,1,ee,fe,oe)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,ee,fe,Ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Yt,Ct.width,Ct.height,Ct.depth,0,ee,fe,Ct.data);else if(S.isData3DTexture)Me?(Le&&e.texStorage3D(n.TEXTURE_3D,Ft,Yt,Ct.width,Ct.height,Ct.depth),J&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,ee,fe,Ct.data)):e.texImage3D(n.TEXTURE_3D,0,Yt,Ct.width,Ct.height,Ct.depth,0,ee,fe,Ct.data);else if(S.isFramebufferTexture){if(Le)if(Me)e.texStorage2D(n.TEXTURE_2D,Ft,Yt,Ct.width,Ct.height);else{let St=Ct.width,Zt=Ct.height;for(let oe=0;oe<Ft;oe++)e.texImage2D(n.TEXTURE_2D,oe,Yt,St,Zt,0,ee,fe,null),St>>=1,Zt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let St=n.canvas;if(St.hasAttribute("layoutsubtree")||St.setAttribute("layoutsubtree","true"),Ct.parentNode!==St){St.appendChild(Ct),f.add(S),St.onpaint=Zt=>{let oe=Zt.changedElements;for(let Nt of f)oe.includes(Nt.image)&&(Nt.needsUpdate=!0)},St.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Ct);else{let oe=n.RGBA,Nt=n.RGBA,ve=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,oe,Nt,ve,Ct)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_e.length>0){if(Me&&Le){let St=We(_e[0]);e.texStorage2D(n.TEXTURE_2D,Ft,Yt,St.width,St.height)}for(let St=0,Zt=_e.length;St<Zt;St++)ne=_e[St],Me?J&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,ee,fe,ne):e.texImage2D(n.TEXTURE_2D,St,Yt,ee,fe,ne);S.generateMipmaps=!1}else if(Me){if(Le){let St=We(Ct);e.texStorage2D(n.TEXTURE_2D,Ft,Yt,St.width,St.height)}J&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ee,fe,Ct)}else e.texImage2D(n.TEXTURE_2D,0,Yt,ee,fe,Ct);x(S)&&T(ct),jt.__version=Vt.version,S.onUpdate&&S.onUpdate(S)}V.__version=S.version}function wt(V,S,it){if(S.image.length!==6)return;let ct=he(V,S),Mt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+it);let Vt=i.get(Mt);if(Mt.version!==Vt.__version||ct===!0){e.activeTexture(n.TEXTURE0+it);let jt=Ze.getPrimaries(Ze.workingColorSpace),Et=S.colorSpace===Is?null:Ze.getPrimaries(S.colorSpace),Ct=S.colorSpace===Is||jt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let ee=S.isCompressedTexture||S.image[0].isCompressedTexture,fe=S.image[0]&&S.image[0].isDataTexture,Yt=[];for(let Nt=0;Nt<6;Nt++)!ee&&!fe?Yt[Nt]=_(S.image[Nt],!0,s.maxCubemapSize):Yt[Nt]=fe?S.image[Nt].image:S.image[Nt],Yt[Nt]=sn(S,Yt[Nt]);let ne=Yt[0],_e=r.convert(S.format,S.colorSpace),Me=r.convert(S.type),Le=R(S.internalFormat,_e,Me,S.normalized,S.colorSpace),J=S.isVideoTexture!==!0,Ft=Vt.__version===void 0||ct===!0,St=Mt.dataReady,Zt=N(S,ne);Wt(n.TEXTURE_CUBE_MAP,S);let oe;if(ee){J&&Ft&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,Le,ne.width,ne.height);for(let Nt=0;Nt<6;Nt++){oe=Yt[Nt].mipmaps;for(let ve=0;ve<oe.length;ve++){let ae=oe[ve];S.format!==Pi?_e!==null?J?St&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ve,0,0,ae.width,ae.height,_e,ae.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ve,Le,ae.width,ae.height,0,ae.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ve,0,0,ae.width,ae.height,_e,Me,ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ve,Le,ae.width,ae.height,0,_e,Me,ae.data)}}}else{if(oe=S.mipmaps,J&&Ft){oe.length>0&&Zt++;let Nt=We(Yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,Le,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(fe){J?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Yt[Nt].width,Yt[Nt].height,_e,Me,Yt[Nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Le,Yt[Nt].width,Yt[Nt].height,0,_e,Me,Yt[Nt].data);for(let ve=0;ve<oe.length;ve++){let Oe=oe[ve].image[Nt].image;J?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ve+1,0,0,Oe.width,Oe.height,_e,Me,Oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ve+1,Le,Oe.width,Oe.height,0,_e,Me,Oe.data)}}else{J?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,_e,Me,Yt[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Le,_e,Me,Yt[Nt]);for(let ve=0;ve<oe.length;ve++){let ae=oe[ve];J?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ve+1,0,0,_e,Me,ae.image[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ve+1,Le,_e,Me,ae.image[Nt])}}}x(S)&&T(n.TEXTURE_CUBE_MAP),Vt.__version=Mt.version,S.onUpdate&&S.onUpdate(S)}V.__version=S.version}function ht(V,S,it,ct,Mt,Vt){let jt=r.convert(it.format,it.colorSpace),Et=r.convert(it.type),Ct=R(it.internalFormat,jt,Et,it.normalized,it.colorSpace),ee=i.get(S),fe=i.get(it);if(fe.__renderTarget=S,!ee.__hasExternalTextures){let Yt=Math.max(1,S.width>>Vt),ne=Math.max(1,S.height>>Vt);Mt===n.TEXTURE_3D||Mt===n.TEXTURE_2D_ARRAY?e.texImage3D(Mt,Vt,Ct,Yt,ne,S.depth,0,jt,Et,null):e.texImage2D(Mt,Vt,Ct,Yt,ne,0,jt,Et,null)}e.bindFramebuffer(n.FRAMEBUFFER,V),Ee(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,Mt,fe.__webglTexture,0,Se(S)):(Mt===n.TEXTURE_2D||Mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,Mt,fe.__webglTexture,Vt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function te(V,S,it){if(n.bindRenderbuffer(n.RENDERBUFFER,V),S.depthBuffer){let ct=S.depthTexture,Mt=ct&&ct.isDepthTexture?ct.type:null,Vt=L(S.stencilBuffer,Mt),jt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ee(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(S),Vt,S.width,S.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(S),Vt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Vt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,jt,n.RENDERBUFFER,V)}else{let ct=S.textures;for(let Mt=0;Mt<ct.length;Mt++){let Vt=ct[Mt],jt=r.convert(Vt.format,Vt.colorSpace),Et=r.convert(Vt.type),Ct=R(Vt.internalFormat,jt,Et,Vt.normalized,Vt.colorSpace);Ee(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(S),Ct,S.width,S.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(S),Ct,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(V,S,it){let ct=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,V),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Mt=i.get(S.depthTexture);if(Mt.__renderTarget=S,(!Mt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),ct){if(Mt.__webglInit===void 0&&(Mt.__webglInit=!0,S.depthTexture.addEventListener("dispose",D)),Mt.__webglTexture===void 0){Mt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,Mt.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,S.depthTexture);let ee=r.convert(S.depthTexture.format),fe=r.convert(S.depthTexture.type),Yt;S.depthTexture.format===as?Yt=n.DEPTH_COMPONENT24:S.depthTexture.format===sr&&(Yt=n.DEPTH24_STENCIL8);for(let ne=0;ne<6;ne++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Yt,S.width,S.height,0,ee,fe,null)}}else ut(S.depthTexture,0);let Vt=Mt.__webglTexture,jt=Se(S),Et=ct?n.TEXTURE_CUBE_MAP_POSITIVE_X+it:n.TEXTURE_2D,Ct=S.depthTexture.format===sr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===as)Ee(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,Et,Vt,0,jt):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,Et,Vt,0);else if(S.depthTexture.format===sr)Ee(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,Et,Vt,0,jt):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,Et,Vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(V){let S=i.get(V),it=V.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==V.depthTexture){let ct=V.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ct){let Mt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ct.removeEventListener("dispose",Mt)};ct.addEventListener("dispose",Mt),S.__depthDisposeCallback=Mt}S.__boundDepthTexture=ct}if(V.depthTexture&&!S.__autoAllocateDepthBuffer)if(it)for(let ct=0;ct<6;ct++)pe(S.__webglFramebuffer[ct],V,ct);else{let ct=V.texture.mipmaps;ct&&ct.length>0?pe(S.__webglFramebuffer[0],V,0):pe(S.__webglFramebuffer,V,0)}else if(it){S.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ct]),S.__webglDepthbuffer[ct]===void 0)S.__webglDepthbuffer[ct]=n.createRenderbuffer(),te(S.__webglDepthbuffer[ct],V,!1);else{let Mt=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Vt=S.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,Vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,Vt)}}else{let ct=V.texture.mipmaps;if(ct&&ct.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),te(S.__webglDepthbuffer,V,!1);else{let Mt=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Vt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,Vt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(V,S,it){let ct=i.get(V);S!==void 0&&ht(ct.__webglFramebuffer,V,V.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),it!==void 0&&ue(V)}function vt(V){let S=V.texture,it=i.get(V),ct=i.get(S);V.addEventListener("dispose",A);let Mt=V.textures,Vt=V.isWebGLCubeRenderTarget===!0,jt=Mt.length>1;if(jt||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=S.version,o.memory.textures++),Vt){it.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(S.mipmaps&&S.mipmaps.length>0){it.__webglFramebuffer[Et]=[];for(let Ct=0;Ct<S.mipmaps.length;Ct++)it.__webglFramebuffer[Et][Ct]=n.createFramebuffer()}else it.__webglFramebuffer[Et]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){it.__webglFramebuffer=[];for(let Et=0;Et<S.mipmaps.length;Et++)it.__webglFramebuffer[Et]=n.createFramebuffer()}else it.__webglFramebuffer=n.createFramebuffer();if(jt)for(let Et=0,Ct=Mt.length;Et<Ct;Et++){let ee=i.get(Mt[Et]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(V.samples>0&&Ee(V)===!1){it.__webglMultisampledFramebuffer=n.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Et=0;Et<Mt.length;Et++){let Ct=Mt[Et];it.__webglColorRenderbuffer[Et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,it.__webglColorRenderbuffer[Et]);let ee=r.convert(Ct.format,Ct.colorSpace),fe=r.convert(Ct.type),Yt=R(Ct.internalFormat,ee,fe,Ct.normalized,Ct.colorSpace,V.isXRRenderTarget===!0),ne=Se(V);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,Yt,V.width,V.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,it.__webglColorRenderbuffer[Et])}n.bindRenderbuffer(n.RENDERBUFFER,null),V.depthBuffer&&(it.__webglDepthRenderbuffer=n.createRenderbuffer(),te(it.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Vt){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,S);for(let Et=0;Et<6;Et++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)ht(it.__webglFramebuffer[Et][Ct],V,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ct);else ht(it.__webglFramebuffer[Et],V,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);x(S)&&T(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(jt){for(let Et=0,Ct=Mt.length;Et<Ct;Et++){let ee=Mt[Et],fe=i.get(ee),Yt=n.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Yt=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Yt,fe.__webglTexture),Wt(Yt,ee),ht(it.__webglFramebuffer,V,ee,n.COLOR_ATTACHMENT0+Et,Yt,0),x(ee)&&T(Yt)}e.unbindTexture()}else{let Et=n.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Et=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,ct.__webglTexture),Wt(Et,S),S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)ht(it.__webglFramebuffer[Ct],V,S,n.COLOR_ATTACHMENT0,Et,Ct);else ht(it.__webglFramebuffer,V,S,n.COLOR_ATTACHMENT0,Et,0);x(S)&&T(Et),e.unbindTexture()}V.depthBuffer&&ue(V)}function Ht(V){let S=V.textures;for(let it=0,ct=S.length;it<ct;it++){let Mt=S[it];if(x(Mt)){let Vt=O(V),jt=i.get(Mt).__webglTexture;e.bindTexture(Vt,jt),T(Vt),e.unbindTexture()}}}let re=[],Ae=[];function ke(V){if(V.samples>0){if(Ee(V)===!1){let S=V.textures,it=V.width,ct=V.height,Mt=n.COLOR_BUFFER_BIT,Vt=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,jt=i.get(V),Et=S.length>1;if(Et)for(let ee=0;ee<S.length;ee++)e.bindFramebuffer(n.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer);let Ct=V.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let ee=0;ee<S.length;ee++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(Mt|=n.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(Mt|=n.STENCIL_BUFFER_BIT)),Et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,jt.__webglColorRenderbuffer[ee]);let fe=i.get(S[ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,fe,0)}n.blitFramebuffer(0,0,it,ct,0,0,it,ct,Mt,n.NEAREST),h===!0&&(re.length=0,Ae.length=0,re.push(n.COLOR_ATTACHMENT0+ee),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&(re.push(Vt),Ae.push(Vt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ae)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Et)for(let ee=0;ee<S.length;ee++){e.bindFramebuffer(n.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,jt.__webglColorRenderbuffer[ee]);let fe=i.get(S[ee]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,fe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&h){let S=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Se(V){return Math.min(s.maxSamples,V.samples)}function Ee(V){let S=i.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Z(V){let S=o.render.frame;p.get(V)!==S&&(p.set(V,S),V.update())}function sn(V,S){let it=V.colorSpace,ct=V.format,Mt=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||it!==ta&&it!==Is&&(Ze.getTransfer(it)===nn?(ct!==Pi||Mt!==Si)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",it)),S}function We(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(u.width=V.naturalWidth||V.width,u.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(u.width=V.displayWidth,u.height=V.displayHeight):(u.width=V.width,u.height=V.height),u}this.allocateTextureUnit=_t,this.resetTextureUnits=nt,this.getTextureUnits=$,this.setTextureUnits=at,this.setTexture2D=ut,this.setTexture2DArray=K,this.setTexture3D=rt,this.setTextureCube=pt,this.rebindTextures=Qt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Ee,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function GS(n,t){function e(i,s=Is){let r,o=Ze.getTransfer(s);if(i===Si)return n.UNSIGNED_BYTE;if(i===Rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xf)return n.BYTE;if(i===_f)return n.SHORT;if(i===go)return n.UNSIGNED_SHORT;if(i===Tc)return n.INT;if(i===Wi)return n.UNSIGNED_INT;if(i===Xi)return n.FLOAT;if(i===qi)return n.HALF_FLOAT;if(i===Mf)return n.ALPHA;if(i===Sf)return n.RGB;if(i===Pi)return n.RGBA;if(i===as)return n.DEPTH_COMPONENT;if(i===sr)return n.DEPTH_STENCIL;if(i===wf)return n.RED;if(i===Ic)return n.RED_INTEGER;if(i===rr)return n.RG;if(i===Pc)return n.RG_INTEGER;if(i===Lc)return n.RGBA_INTEGER;if(i===wa||i===Aa||i===Ea||i===Ta)if(o===nn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dc||i===Nc||i===Uc||i===kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fc||i===Oc||i===zc||i===Bc||i===Vc||i===Ra||i===Hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fc||i===Oc)return o===nn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zc)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bc)return r.COMPRESSED_R11_EAC;if(i===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ra)return r.COMPRESSED_RG11_EAC;if(i===Hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gc||i===Wc||i===Xc||i===qc||i===$c||i===Yc||i===jc||i===Zc||i===Jc||i===Kc||i===Qc||i===tu||i===eu||i===nu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gc)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wc)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xc)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qc)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$c)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yc)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jc)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zc)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jc)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kc)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qc)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tu)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eu)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nu)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===iu||i===su||i===ru)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===iu)return o===nn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===su)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ru)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ou||i===au||i===Ca||i===lu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ou)return r.COMPRESSED_RED_RGTC1_EXT;if(i===au)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===yo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var WS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XS=`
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

}`,Zf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Kn({vertexShader:WS,fragmentShader:XS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $e(new ga(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jf=class extends ls{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",h=1,u=null,p=null,f=null,d=null,g=null,v=null,m=typeof XRWebGLBinding<"u",_=new Zf,x={},T=e.getContextAttributes(),O=null,R=null,L=[],N=[],D=new Xe,A=null,C=null,U=new Jn;U.viewport=new An;let H=new Jn;H.viewport=new An;let Q=[U,H],nt=new Mc,$=null,at=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let et=L[st];return et===void 0&&(et=new co,L[st]=et),et.getTargetRaySpace()},this.getControllerGrip=function(st){let et=L[st];return et===void 0&&(et=new co,L[st]=et),et.getGripSpace()},this.getHand=function(st){let et=L[st];return et===void 0&&(et=new co,L[st]=et),et.getHandSpace()};function _t(st){let et=N.indexOf(st.inputSource);if(et===-1)return;let mt=L[et];mt!==void 0&&(mt.update(st.inputSource,st.frame,u||o),mt.dispatchEvent({type:st.type,data:st.inputSource}))}function Y(){s.removeEventListener("select",_t),s.removeEventListener("selectstart",_t),s.removeEventListener("selectend",_t),s.removeEventListener("squeeze",_t),s.removeEventListener("squeezestart",_t),s.removeEventListener("squeezeend",_t),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ut);for(let st=0;st<L.length;st++){let et=N[st];et!==null&&(N[st]=null,L[st].disconnect(et))}$=null,at=null,_.reset();for(let st in x)delete x[st];if(t.setRenderTarget(O),g=null,d=null,f=null,s=null,R=null,he.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(D.width,D.height,!1),C!==null){let st=C.camera;st.fov=C.fov,st.zoom=C.zoom,st.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(st){u=st},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(O=t.getRenderTarget(),s.addEventListener("select",_t),s.addEventListener("selectstart",_t),s.addEventListener("selectend",_t),s.addEventListener("squeeze",_t),s.addEventListener("squeezestart",_t),s.addEventListener("squeezeend",_t),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ut),T.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(D),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,wt=null,ht=null;T.depth&&(ht=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=T.stencil?sr:as,wt=T.stencil?yo:Wi);let te={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(te),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),R=new mi(d.textureWidth,d.textureHeight,{format:Pi,type:Si,depthTexture:new Js(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let mt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),R=new mi(g.framebufferWidth,g.framebufferHeight,{format:Pi,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ut(st){for(let et=0;et<st.removed.length;et++){let mt=st.removed[et],wt=N.indexOf(mt);wt>=0&&(N[wt]=null,L[wt].disconnect(mt))}for(let et=0;et<st.added.length;et++){let mt=st.added[et],wt=N.indexOf(mt);if(wt===-1){for(let te=0;te<L.length;te++)if(te>=N.length){N.push(mt),wt=te;break}else if(N[te]===null){N[te]=mt,wt=te;break}if(wt===-1)break}let ht=L[wt];ht&&ht.connect(mt)}}let K=new ot,rt=new ot;function pt(st,et,mt){K.setFromMatrixPosition(et.matrixWorld),rt.setFromMatrixPosition(mt.matrixWorld);let wt=K.distanceTo(rt),ht=et.projectionMatrix.elements,te=mt.projectionMatrix.elements,pe=ht[14]/(ht[10]-1),ue=ht[14]/(ht[10]+1),Qt=(ht[9]+1)/ht[5],vt=(ht[9]-1)/ht[5],Ht=(ht[8]-1)/ht[0],re=(te[8]+1)/te[0],Ae=pe*Ht,ke=pe*re,Se=wt/(-Ht+re),Ee=Se*-Ht;if(et.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(Ee),st.translateZ(Se),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),ht[10]===-1)st.projectionMatrix.copy(et.projectionMatrix),st.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Z=pe+Se,sn=ue+Se,We=Ae-Ee,V=ke+(wt-Ee),S=Qt*ue/sn*Z,it=vt*ue/sn*Z;st.projectionMatrix.makePerspective(We,V,S,it,Z,sn),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function Dt(st,et){et===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(et.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let et=st.near,mt=st.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(mt=_.depthFar)),nt.near=H.near=U.near=et,nt.far=H.far=U.far=mt,($!==nt.near||at!==nt.far)&&(s.updateRenderState({depthNear:nt.near,depthFar:nt.far}),$=nt.near,at=nt.far),nt.layers.mask=st.layers.mask|6,U.layers.mask=nt.layers.mask&-5,H.layers.mask=nt.layers.mask&-3;let wt=st.parent,ht=nt.cameras;Dt(nt,wt);for(let te=0;te<ht.length;te++)Dt(ht[te],wt);ht.length===2?pt(nt,U,H):nt.projectionMatrix.copy(U.projectionMatrix),C===null&&st.isPerspectiveCamera&&(C={camera:st,fov:st.fov,zoom:st.zoom}),zt(st,nt,wt)};function zt(st,et,mt){mt===null?st.matrix.copy(et.matrixWorld):(st.matrix.copy(mt.matrixWorld),st.matrix.invert(),st.matrix.multiply(et.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(et.projectionMatrix),st.projectionMatrixInverse.copy(et.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Kl*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return nt},this.getFoveation=function(){if(!(d===null&&g===null))return h},this.setFoveation=function(st){h=st,d!==null&&(d.fixedFoveation=st),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=st)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(nt)},this.getCameraTexture=function(st){return x[st]};let ge=null;function Wt(st,et){if(p=et.getViewerPose(u||o),v=et,p!==null){let mt=p.views;g!==null&&(t.setRenderTargetFramebuffer(R,g.framebuffer),t.setRenderTarget(R));let wt=!1;mt.length!==nt.cameras.length&&(nt.cameras.length=0,wt=!0);for(let ue=0;ue<mt.length;ue++){let Qt=mt[ue],vt=null;if(g!==null)vt=g.getViewport(Qt);else{let re=f.getViewSubImage(d,Qt);vt=re.viewport,ue===0&&(t.setRenderTargetTextures(R,re.colorTexture,re.depthStencilTexture),t.setRenderTarget(R))}let Ht=Q[ue];Ht===void 0&&(Ht=new Jn,Ht.layers.enable(ue),Ht.viewport=new An,Q[ue]=Ht),Ht.matrix.fromArray(Qt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Qt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(vt.x,vt.y,vt.width,vt.height),ue===0&&(nt.matrix.copy(Ht.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale)),wt===!0&&nt.cameras.push(Ht)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=i.getBinding();let ue=f.getDepthInformation(mt[0]);ue&&ue.isValid&&ue.texture&&_.init(ue,s.renderState)}if(ht&&ht.includes("camera-access")&&m){t.state.unbindTexture(),f=i.getBinding();for(let ue=0;ue<mt.length;ue++){let Qt=mt[ue].camera;if(Qt){let vt=x[Qt];vt||(vt=new pa,x[Qt]=vt);let Ht=f.getCameraImage(Qt);vt.sourceTexture=Ht}}}}for(let mt=0;mt<L.length;mt++){let wt=N[mt],ht=L[mt];wt!==null&&ht!==void 0&&ht.update(wt,et,u||o)}ge&&ge(st,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),v=null}let he=new hg;he.setAnimationLoop(Wt),this.setAnimationLoop=function(st){ge=st},this.dispose=function(){}}},qS=new _n,yg=new Be;yg.set(-1,0,0,0,1,0,0,0,1);function $S(n,t){function e(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function i(_,x){x.color.getRGB(_.fogColor.value,Rf(n)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function s(_,x,T,O,R){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(_,x):x.isMeshLambertMaterial?(r(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(_,x),f(_,x)):x.isMeshPhongMaterial?(r(_,x),p(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(_,x),d(_,x),x.isMeshPhysicalMaterial&&g(_,x,R)):x.isMeshMatcapMaterial?(r(_,x),v(_,x)):x.isMeshDepthMaterial?r(_,x):x.isMeshDistanceMaterial?(r(_,x),m(_,x)):x.isMeshNormalMaterial?r(_,x):x.isLineBasicMaterial?(o(_,x),x.isLineDashedMaterial&&a(_,x)):x.isPointsMaterial?h(_,x,T,O):x.isSpriteMaterial?u(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,e(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===ai&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,e(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===ai&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,e(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,e(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);let T=t.get(x),O=T.envMap,R=T.envMapRotation;O&&(_.envMap.value=O,_.envMapRotation.value.setFromMatrix4(qS.makeRotationFromEuler(R)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(yg),_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,_.aoMapTransform))}function o(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform))}function a(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function h(_,x,T,O){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*T,_.scale.value=O*.5,x.map&&(_.map.value=x.map,e(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function u(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function p(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function f(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function d(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function g(_,x,T){_.ior.value=x.ior,x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ai&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.retroreflectivity>0&&(_.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=T.texture,_.transmissionSamplerSize.value.set(T.width,T.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,_.specularIntensityMapTransform))}function v(_,x){x.matcap&&(_.matcap.value=x.matcap)}function m(_,x){let T=t.get(x).light;_.referencePosition.value.setFromMatrixPosition(T.matrixWorld),_.nearDistance.value=T.shadow.camera.near,_.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function YS(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(R,L){let N=L.program;i.uniformBlockBinding(R,N)}function u(R,L){let N=s[R.id];N===void 0&&(_(R),N=p(R),s[R.id]=N,R.addEventListener("dispose",T));let D=L.program;i.updateUBOMapping(R,D);let A=t.render.frame;r[R.id]!==A&&(d(R),r[R.id]=A)}function p(R){let L=f();R.__bindingPointIndex=L;let N=n.createBuffer(),D=R.__size,A=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,N),n.bufferData(n.UNIFORM_BUFFER,D,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,L,N),N}function f(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return Ue("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(R){let L=s[R.id],N=R.uniforms,D=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,L);for(let A=0,C=N.length;A<C;A++){let U=N[A];if(Array.isArray(U))for(let H=0,Q=U.length;H<Q;H++)g(U[H],A,H,D);else g(U,A,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(R,L,N,D){if(m(R,L,N,D)===!0){let A=R.__offset,C=R.value;if(Array.isArray(C)){let U=0;for(let H=0;H<C.length;H++){let Q=C[H],nt=x(Q);v(Q,R.__data,U),typeof Q!="number"&&typeof Q!="boolean"&&!Q.isMatrix3&&!ArrayBuffer.isView(Q)&&(U+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(C,R.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,R.__data)}}function v(R,L,N){typeof R=="number"||typeof R=="boolean"?L[0]=R:R.isMatrix3?(L[0]=R.elements[0],L[1]=R.elements[1],L[2]=R.elements[2],L[3]=0,L[4]=R.elements[3],L[5]=R.elements[4],L[6]=R.elements[5],L[7]=0,L[8]=R.elements[6],L[9]=R.elements[7],L[10]=R.elements[8],L[11]=0):ArrayBuffer.isView(R)?L.set(new R.constructor(R.buffer,R.byteOffset,L.length)):R.toArray(L,N)}function m(R,L,N,D){let A=R.value,C=L+"_"+N;if(D[C]===void 0)return typeof A=="number"||typeof A=="boolean"?D[C]=A:ArrayBuffer.isView(A)?D[C]=A.slice():D[C]=A.clone(),!0;{let U=D[C];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return D[C]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(U.equals(A)===!1)return U.copy(A),!0}}return!1}function _(R){let L=R.uniforms,N=0,D=16;for(let C=0,U=L.length;C<U;C++){let H=Array.isArray(L[C])?L[C]:[L[C]];for(let Q=0,nt=H.length;Q<nt;Q++){let $=H[Q],at=Array.isArray($.value)?$.value:[$.value];for(let _t=0,Y=at.length;_t<Y;_t++){let ut=at[_t],K=x(ut),rt=N%D,pt=rt%K.boundary,Dt=rt+pt;N+=pt,Dt!==0&&D-Dt<K.storage&&(N+=D-Dt),$.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=N,N+=K.storage}}}let A=N%D;return A>0&&(N+=D-A),R.__size=N,R.__cache={},this}function x(R){let L={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(L.boundary=4,L.storage=4):R.isVector2?(L.boundary=8,L.storage=8):R.isVector3||R.isColor?(L.boundary=16,L.storage=12):R.isVector4?(L.boundary=16,L.storage=16):R.isMatrix3?(L.boundary=48,L.storage=48):R.isMatrix4?(L.boundary=64,L.storage=64):R.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(L.boundary=16,L.storage=R.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",R),L}function T(R){let L=R.target;L.removeEventListener("dispose",T);let N=o.indexOf(L.__bindingPointIndex);o.splice(N,1),n.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function O(){for(let R in s)n.deleteBuffer(s[R]);o=[],s={},r={}}return{bind:h,update:u,dispose:O}}var jS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ds=null;function ZS(){return ds===null&&(ds=new ic(jS,16,16,rr,qi),ds.name="DFG_LUT",ds.minFilter=Dn,ds.magFilter=Dn,ds.wrapS=os,ds.wrapT=os,ds.generateMipmaps=!1,ds.needsUpdate=!0),ds}var mu=class{constructor(t={}){let{canvas:e=U0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:g=Si}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;let m=g,_=new Set([Lc,Pc,Ic]),x=new Set([Si,Wi,go,yo,Rc,Cc]),T=new Uint32Array(4),O=new Int32Array(4),R=new ot,L=null,N=null,D=[],A=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,H=!1,Q=null,nt=null,$=null,at=null;this._outputColorSpace=Sn;let _t=0,Y=0,ut=null,K=-1,rt=null,pt=new An,Dt=new An,zt=null,ge=new Pe(0),Wt=0,he=e.width,st=e.height,et=1,mt=null,wt=null,ht=new An(0,0,he,st),te=new An(0,0,he,st),pe=!1,ue=new ha,Qt=!1,vt=!1,Ht=new _n,re=new ot,Ae=new An,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ee(){return ut===null?et:1}let Z=i;function sn(M,z){return e.getContext(M,z)}let We,V,S,it,ct,Mt,Vt,jt,Et,Ct,ee,fe,Yt,ne,_e,Me,Le,J,Ft,St,Zt,oe,Nt;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Oe,!1),e.addEventListener("webglcontextrestored",Ge,!1),e.addEventListener("webglcontextcreationerror",Nn,!1),Z===null){let z="webgl2";if(Z=sn(z,M),Z===null)throw sn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(M){throw e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Ge,!1),e.removeEventListener("webglcontextcreationerror",Nn,!1),Ue("WebGLRenderer: "+M.message),M}function ve(){We=new iM(Z),We.init(),Zt=new GS(Z,We),V=new $1(Z,We,t,Zt),S=new VS(Z,We),V.reversedDepthBuffer&&d&&S.buffers.depth.setReversed(!0),nt=Z.createFramebuffer(),$=Z.createFramebuffer(),at=Z.createFramebuffer(),it=new oM(Z),ct=new TS,Mt=new HS(Z,We,S,ct,V,Zt,it),Vt=new nM(U),jt=new lv(Z),oe=new X1(Z,jt),Et=new sM(Z,jt,it,oe),Ct=new lM(Z,Et,jt,oe,it),J=new aM(Z,V,Mt),_e=new Y1(ct),ee=new ES(U,Vt,We,V,oe,_e),fe=new $S(U,ct),Yt=new CS,ne=new US(We),Le=new W1(U,Vt,S,Ct,v,h),Me=new BS(U,Ct,V),Nt=new YS(Z,it,V,S),Ft=new q1(Z,We,it),St=new rM(Z,We,it),it.programs=ee.programs,U.capabilities=V,U.extensions=We,U.properties=ct,U.renderLists=Yt,U.shadowMap=Me,U.state=S,U.info=it}m!==Si&&(C=new uM(m,e.width,e.height,a,s,r));let ae=new Jf(U,Z);this.xr=ae,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let M=We.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=We.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(M){M!==void 0&&(et=M,this.setSize(he,st,!1))},this.getSize=function(M){return M.set(he,st)},this.setSize=function(M,z,W=!0){if(ae.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}he=M,st=z,e.width=Math.floor(M*et),e.height=Math.floor(z*et),W===!0&&(e.style.width=M+"px",e.style.height=z+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(he*et,st*et).floor()},this.setDrawingBufferSize=function(M,z,W){he=M,st=z,et=W,e.width=Math.floor(M*W),e.height=Math.floor(z*W),this.setViewport(0,0,M,z)},this.setEffects=function(M){if(m===Si){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let z=0;z<M.length;z++)if(M[z].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(pt)},this.getViewport=function(M){return M.copy(ht)},this.setViewport=function(M,z,W,j){M.isVector4?ht.set(M.x,M.y,M.z,M.w):ht.set(M,z,W,j),S.viewport(pt.copy(ht).multiplyScalar(et).round())},this.getScissor=function(M){return M.copy(te)},this.setScissor=function(M,z,W,j){M.isVector4?te.set(M.x,M.y,M.z,M.w):te.set(M,z,W,j),S.scissor(Dt.copy(te).multiplyScalar(et).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(M){S.setScissorTest(pe=M)},this.setOpaqueSort=function(M){mt=M},this.setTransparentSort=function(M){wt=M},this.getClearColor=function(M){return M.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(M=!0,z=!0,W=!0){let j=0;if(M){let B=!1;if(ut!==null){let yt=ut.texture.format;B=_.has(yt)}if(B){let yt=ut.texture.type,Pt=x.has(yt),Lt=Le.getClearColor(),It=Le.getClearAlpha(),Jt=Lt.r,Bt=Lt.g,qt=Lt.b;Pt?(T[0]=Jt,T[1]=Bt,T[2]=qt,T[3]=It,Z.clearBufferuiv(Z.COLOR,0,T)):(O[0]=Jt,O[1]=Bt,O[2]=qt,O[3]=It,Z.clearBufferiv(Z.COLOR,0,O))}else j|=Z.COLOR_BUFFER_BIT}z&&(j|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(j|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&Z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),Q=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Ge,!1),e.removeEventListener("webglcontextcreationerror",Nn,!1),Le.dispose(),Yt.dispose(),ne.dispose(),ct.dispose(),Vt.dispose(),Ct.dispose(),oe.dispose(),Nt.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",dr),ae.removeEventListener("sessionend",ts),yi.stop()};function Oe(M){M.preventDefault(),sa("WebGLRenderer: Context Lost."),H=!0}function Ge(){sa("WebGLRenderer: Context Restored."),H=!1;let M=it.autoReset,z=Me.enabled,W=Me.autoUpdate,j=Me.needsUpdate,B=Me.type;ve(),it.autoReset=M,Me.enabled=z,Me.autoUpdate=W,Me.needsUpdate=j,Me.type=B}function Nn(M){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function En(M){let z=M.target;z.removeEventListener("dispose",En),_s(z)}function _s(M){Ni(M),ct.remove(M)}function Ni(M){let z=ct.get(M).programs;z!==void 0&&(z.forEach(function(W){ee.releaseProgram(W)}),M.isShaderMaterial&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,W,j,B,yt){z===null&&(z=ke);let Pt=B.isMesh&&B.matrixWorld.determinantAffine()<0,Lt=q(M,z,W,j,B);S.setMaterial(j,Pt);let It=W.index,Jt=1;if(j.wireframe===!0){if(It=Et.getWireframeAttribute(W),It===void 0)return;Jt=2}let Bt=W.drawRange,qt=W.attributes.position,$t=Bt.start*Jt,ce=(Bt.start+Bt.count)*Jt;yt!==null&&($t=Math.max($t,yt.start*Jt),ce=Math.min(ce,(yt.start+yt.count)*Jt)),It!==null?($t=Math.max($t,0),ce=Math.min(ce,It.count)):qt!=null&&($t=Math.max($t,0),ce=Math.min(ce,qt.count));let Re=ce-$t;if(Re<0||Re===1/0)return;oe.setup(B,j,Lt,W,It);let ze,De=Ft;if(It!==null&&(ze=jt.get(It),De=St,De.setIndex(ze)),B.isMesh)j.wireframe===!0?(S.setLineWidth(j.wireframeLinewidth*Ee()),De.setMode(Z.LINES)):De.setMode(Z.TRIANGLES);else if(B.isLine){let rn=j.linewidth;rn===void 0&&(rn=1),S.setLineWidth(rn*Ee()),B.isLineSegments?De.setMode(Z.LINES):B.isLineLoop?De.setMode(Z.LINE_LOOP):De.setMode(Z.LINE_STRIP)}else B.isPoints?De.setMode(Z.POINTS):B.isSprite&&De.setMode(Z.TRIANGLES);if(B.isBatchedMesh)if(We.get("WEBGL_multi_draw"))De.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let rn=B._multiDrawStarts,At=B._multiDrawCounts,je=B._multiDrawCount,He=It?jt.get(It).bytesPerElement:1,yn=ct.get(j).currentProgram.getUniforms();for(let xn=0;xn<je;xn++)yn.setValue(Z,"_gl_DrawID",xn),De.render(rn[xn]/He,At[xn])}else if(B.isInstancedMesh)De.renderInstances($t,Re,B.count);else if(W.isInstancedBufferGeometry){let rn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,At=Math.min(W.instanceCount,rn);De.renderInstances($t,Re,At)}else De.render($t,Re)};function vs(M,z,W,j){Q!==null&&M.isNodeMaterial&&Q.setObject(j,M),Qt===!0&&_e.setState(M,W,!1),M.transparent===!0&&M.side===Ii&&M.forceSinglePass===!1?(M.side=ai,M.needsUpdate=!0,Fs(M,z,j),M.side=er,M.needsUpdate=!0,Fs(M,z,j),M.side=Ii):Fs(M,z,j)}this.compile=function(M,z,W=null){W===null&&(W=M),Q!==null&&Q.renderStart(M,z,W),N=ne.get(W),N.init(z),A.push(N),W.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(N.pushLight(B),B.castShadow&&N.pushShadow(B))}),M!==W&&M.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(N.pushLight(B),B.castShadow&&N.pushShadow(B))}),N.setupLights(),Q!==null&&Q.updateLights(N.state.lightsArray),vt=this.localClippingEnabled,Qt=_e.init(this.clippingPlanes,vt),Qt===!0&&_e.setGlobalState(this.clippingPlanes,z),Q!==null&&Me.render(N.state.shadowsArray,W,z);let j=new Set;return M.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let yt=B.material;if(yt)if(Array.isArray(yt))for(let Pt=0;Pt<yt.length;Pt++){let Lt=yt[Pt];vs(Lt,W,z,B),j.add(Lt)}else vs(yt,W,z,B),j.add(yt)}),N=A.pop(),Q!==null&&Q.renderEnd(),j},this.compileAsync=function(M,z,W=null){let j=this.compile(M,z,W);return new Promise(B=>{function yt(){if(j.forEach(function(Pt){let It=ct.get(Pt).currentProgram;(It===void 0||It.isReady())&&j.delete(Pt)}),j.size===0){B(M);return}setTimeout(yt,10)}We.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let ks=null;function bs(M){ks&&ks(M)}function dr(){yi.stop()}function ts(){yi.start()}let yi=new hg;yi.setAnimationLoop(bs),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(M){ks=M,ae.setAnimationLoop(M),M===null?yi.stop():yi.start()},ae.addEventListener("sessionstart",dr),ae.addEventListener("sessionend",ts),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;Q!==null&&Q.renderStart(M,z);let W=ae.enabled===!0&&ae.isPresenting===!0,j=C!==null&&(ut===null||W)&&C.begin(U,ut);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(z),z=ae.getCamera()),M.isScene===!0&&M.onBeforeRender(U,M,z,ut),N=ne.get(M,A.length),N.init(z),N.state.textureUnits=Mt.getTextureUnits(),A.push(N),Ht.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ue.setFromProjectionMatrix(Ht,Vi,z.reversedDepth),vt=this.localClippingEnabled,Qt=_e.init(this.clippingPlanes,vt),L=Yt.get(M,D.length),L.init(),D.push(L),ae.enabled===!0&&ae.isPresenting===!0){let Pt=U.xr.getDepthSensingMesh();Pt!==null&&Ui(Pt,z,-1/0,U.sortObjects)}Ui(M,z,0,U.sortObjects),L.finish(),Q!==null&&Q.updateLights(N.state.lightsArray),U.sortObjects===!0&&L.sort(mt,wt),Se=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Se&&Le.addToRenderList(L,M),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Qt===!0&&_e.beginShadows();let B=N.state.shadowsArray;if(Me.render(B,M,z),Qt===!0&&_e.endShadows(),(j&&C.hasRenderPass())===!1){let Pt=L.opaque,Lt=L.transmissive;if(N.setupLights(),z.isArrayCamera){let It=z.cameras;if(Lt.length>0)for(let Jt=0,Bt=It.length;Jt<Bt;Jt++){let qt=It[Jt];Ai(Pt,Lt,M,qt)}Se&&Le.render(M);for(let Jt=0,Bt=It.length;Jt<Bt;Jt++){let qt=It[Jt];ti(L,M,qt,qt.viewport)}}else Lt.length>0&&Ai(Pt,Lt,M,z),Se&&Le.render(M),ti(L,M,z)}ut!==null&&Y===0&&(Mt.updateMultisampleRenderTarget(ut),Mt.updateRenderTargetMipmap(ut)),j&&C.end(U),M.isScene===!0&&M.onAfterRender(U,M,z),oe.resetDefaultState(),K=-1,rt=null,A.pop(),A.length>0?(N=A[A.length-1],Mt.setTextureUnits(N.state.textureUnits),Qt===!0&&_e.setGlobalState(U.clippingPlanes,N.state.camera)):N=null,D.pop(),D.length>0?L=D[D.length-1]:L=null,Q!==null&&Q.renderEnd()};function Ui(M,z,W,j){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLightProbeGrid)N.pushLightProbeGrid(M);else if(M.isLight)N.pushLight(M),M.castShadow&&N.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||M.intersectsFrustum(ue)){j&&Ae.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ht);let Pt=Ct.update(M),Lt=M.material;Lt.visible&&L.push(M,Pt,Lt,W,Ae.z,null,z)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||M.intersectsFrustum(ue))){let Pt=Ct.update(M),Lt=M.material;if(j&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ae.copy(M.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Ae.copy(Pt.boundingSphere.center)),Ae.applyMatrix4(M.matrixWorld).applyMatrix4(Ht)),Array.isArray(Lt)){let It=Pt.groups;for(let Jt=0,Bt=It.length;Jt<Bt;Jt++){let qt=It[Jt],$t=Lt[qt.materialIndex];$t&&$t.visible&&L.push(M,Pt,$t,W,Ae.z,qt,z)}}else Lt.visible&&L.push(M,Pt,Lt,W,Ae.z,null,z)}}let yt=M.children;for(let Pt=0,Lt=yt.length;Pt<Lt;Pt++)Ui(yt[Pt],z,W,j)}function ti(M,z,W,j){let{opaque:B,transmissive:yt,transparent:Pt}=M;N.setupLightsView(W),Qt===!0&&_e.setGlobalState(U.clippingPlanes,W),j&&S.viewport(pt.copy(j)),B.length>0&&Tt(B,z,W),yt.length>0&&Tt(yt,z,W),Pt.length>0&&Tt(Pt,z,W),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Ai(M,z,W,j){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[j.id]===void 0){let $t=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[j.id]=new mi(1,1,{generateMipmaps:!0,type:$t?qi:Si,minFilter:ir,samples:Math.max(4,V.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let yt=N.state.transmissionRenderTarget[j.id],Pt=j.viewport||pt;yt.setSize(Pt.z*U.transmissionResolutionScale,Pt.w*U.transmissionResolutionScale);let Lt=U.getRenderTarget(),It=U.getActiveCubeFace(),Jt=U.getActiveMipmapLevel();U.setRenderTarget(yt),U.getClearColor(ge),Wt=U.getClearAlpha(),Wt<1&&U.setClearColor(16777215,.5),U.clear(),Se&&Le.render(W);let Bt=U.toneMapping;U.toneMapping=Gi;let qt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),N.setupLightsView(j),Qt===!0&&_e.setGlobalState(U.clippingPlanes,j),Tt(M,W,j),Mt.updateMultisampleRenderTarget(yt),Mt.updateRenderTargetMipmap(yt),We.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ce=0,Re=z.length;ce<Re;ce++){let ze=z[ce],{object:De,geometry:rn,material:At,group:je}=ze;if(At.side===Ii&&De.layers.test(j.layers)){let He=At.side;At.side=ai,At.needsUpdate=!0,Rt(De,W,j,rn,At,je),At.side=He,At.needsUpdate=!0,$t=!0}}$t===!0&&(Mt.updateMultisampleRenderTarget(yt),Mt.updateRenderTargetMipmap(yt))}U.setRenderTarget(Lt,It,Jt),U.setClearColor(ge,Wt),qt!==void 0&&(j.viewport=qt),U.toneMapping=Bt}function Tt(M,z,W){let j=z.isScene===!0?z.overrideMaterial:null;for(let B=0,yt=M.length;B<yt;B++){let Pt=M[B],{object:Lt,geometry:It,group:Jt}=Pt,Bt=Pt.material;Bt.allowOverride===!0&&j!==null&&(Bt=j),Lt.layers.test(W.layers)&&Rt(Lt,z,W,It,Bt,Jt)}}function Rt(M,z,W,j,B,yt){Q!==null&&B.isNodeMaterial&&Q.setObject(M,B),M.onBeforeRender(U,z,W,j,B,yt),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),B.onBeforeRender(U,z,W,j,M,yt),B.transparent===!0&&B.side===Ii&&B.forceSinglePass===!1?(B.side=ai,B.needsUpdate=!0,U.renderBufferDirect(W,z,j,B,M,yt),B.side=er,B.needsUpdate=!0,U.renderBufferDirect(W,z,j,B,M,yt),B.side=Ii):U.renderBufferDirect(W,z,j,B,M,yt),M.onAfterRender(U,z,W,j,B,yt)}function Fs(M,z,W){z.isScene!==!0&&(z=ke);let j=ct.get(M),B=N.state.lights,yt=N.state.shadowsArray,Pt=B.state.version,Lt=ee.getParameters(M,B.state,yt,z,W,N.state.lightProbeGridArray),It=ee.getProgramCacheKey(Lt),Jt=j.programs;j.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,j.fog=z.fog;let Bt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;j.envMap=Vt.get(M.envMap||j.environment,Bt),j.envMapRotation=j.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,Jt===void 0&&(M.addEventListener("dispose",En),Jt=new Map,j.programs=Jt);let qt=Jt.get(It);if(qt!==void 0){if(j.currentProgram===qt&&j.lightsStateVersion===Pt)return G(M,Lt),qt}else Lt.uniforms=ee.getUniforms(M),Q!==null&&M.isNodeMaterial&&Q.build(M,W,Lt),M.onBeforeCompile(Lt,U),qt=ee.acquireProgram(Lt,It),Jt.set(It,qt),j.uniforms=Lt.uniforms;let $t=j.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&($t.clippingPlanes=_e.uniform),G(M,Lt),j.needsLights=ft(M),j.lightsStateVersion=Pt,j.needsLights&&($t.ambientLightColor.value=B.state.ambient,$t.lightProbe.value=B.state.probe,$t.sunLights.value=B.state.sun,$t.sunLightShadows.value=B.state.sunShadow,$t.directionalLights.value=B.state.directional,$t.directionalLightShadows.value=B.state.directionalShadow,$t.spotLights.value=B.state.spot,$t.spotLightShadows.value=B.state.spotShadow,$t.rectAreaLights.value=B.state.rectArea,$t.ltc_1.value=B.state.rectAreaLTC1,$t.ltc_2.value=B.state.rectAreaLTC2,$t.pointLights.value=B.state.point,$t.pointLightShadows.value=B.state.pointShadow,$t.hemisphereLights.value=B.state.hemi,$t.sunShadowMatrix.value=B.state.sunShadowMatrix,$t.sunShadowCascade.value=B.state.sunShadowCascade,$t.directionalShadowMatrix.value=B.state.directionalShadowMatrix,$t.spotLightMatrix.value=B.state.spotLightMatrix,$t.spotLightMap.value=B.state.spotLightMap,$t.pointShadowMatrix.value=B.state.pointShadowMatrix),j.lightProbeGrid=N.state.lightProbeGridArray.length>0,j.currentProgram=qt,j.uniformsList=null,qt}function w(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=vo.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function G(M,z){let W=ct.get(M);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function k(M,z){if(M.length===0)return null;if(M.length===1)return M[0].texture!==null?M[0]:null;R.setFromMatrixPosition(z.matrixWorld);for(let W=0,j=M.length;W<j;W++){let B=M[W];if(B.texture!==null&&B.boundingBox.containsPoint(R))return B}return null}function q(M,z,W,j,B){z.isScene!==!0&&(z=ke),Mt.resetTextureUnits();let yt=z.fog,Pt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?z.environment:null,Lt=ut===null?U.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Ze.workingColorSpace,It=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Jt=Vt.get(j.envMap||Pt,It),Bt=j.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qt=!!W.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),$t=!!W.morphAttributes.position,ce=!!W.morphAttributes.normal,Re=!!W.morphAttributes.color,ze=Gi;j.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ze=U.toneMapping);let De=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,rn=De!==void 0?De.length:0,At=ct.get(j),je=N.state.lights;if(Qt===!0&&(vt===!0||M!==rt)){let tn=M===rt&&j.id===K;_e.setState(j,M,tn)}let He=!1;j.version===At.__version?(At.needsLights&&At.lightsStateVersion!==je.state.version||At.outputColorSpace!==Lt||B.isBatchedMesh&&At.batching===!1||!B.isBatchedMesh&&At.batching===!0||B.isBatchedMesh&&At.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&At.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&At.instancing===!1||!B.isInstancedMesh&&At.instancing===!0||B.isSkinnedMesh&&At.skinning===!1||!B.isSkinnedMesh&&At.skinning===!0||B.isInstancedMesh&&At.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&At.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&At.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&At.instancingMorph===!1&&B.morphTexture!==null||At.envMap!==Jt||j.fog===!0&&At.fog!==yt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==_e.numPlanes||At.numIntersection!==_e.numIntersection)||At.vertexAlphas!==Bt||At.vertexTangents!==qt||At.morphTargets!==$t||At.morphNormals!==ce||At.morphColors!==Re||At.toneMapping!==ze||At.morphTargetsCount!==rn||!!At.lightProbeGrid!=N.state.lightProbeGridArray.length>0)&&(He=!0):(He=!0,At.__version=j.version);let yn=At.currentProgram;He===!0&&(yn=Fs(j,z,B),Q&&j.isNodeMaterial&&Q.onUpdateProgram(j,yn,At));let xn=!1,Pn=!1,$n=!1,de=yn.getUniforms(),pn=At.uniforms;if(S.useProgram(yn.program)&&(xn=!0,Pn=!0,$n=!0),j.id!==K&&(K=j.id,Pn=!0),At.needsLights){let tn=k(N.state.lightProbeGridArray,B);At.lightProbeGrid!==tn&&(At.lightProbeGrid=tn,Pn=!0)}if(xn||rt!==M){S.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),de.setValue(Z,"projectionMatrix",M.projectionMatrix),de.setValue(Z,"viewMatrix",M.matrixWorldInverse);let xi=de.map.cameraPosition;xi!==void 0&&xi.setValue(Z,re.setFromMatrixPosition(M.matrixWorld)),V.logarithmicDepthBuffer&&de.setValue(Z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&de.setValue(Z,"isOrthographic",M.isOrthographicCamera===!0),rt!==M&&(rt=M,Pn=!0,$n=!0)}if(At.needsLights&&(je.state.sunShadowMap.length>0&&de.setValue(Z,"sunShadowMap",je.state.sunShadowMap,Mt),je.state.directionalShadowMap.length>0&&de.setValue(Z,"directionalShadowMap",je.state.directionalShadowMap,Mt),je.state.spotShadowMap.length>0&&de.setValue(Z,"spotShadowMap",je.state.spotShadowMap,Mt),je.state.pointShadowMap.length>0&&de.setValue(Z,"pointShadowMap",je.state.pointShadowMap,Mt)),B.isSkinnedMesh){de.setOptional(Z,B,"bindMatrix"),de.setOptional(Z,B,"bindMatrixInverse");let tn=B.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),de.setValue(Z,"boneTexture",tn.boneTexture,Mt))}B.isBatchedMesh&&(de.setOptional(Z,B,"batchingTexture"),de.setValue(Z,"batchingTexture",B._matricesTexture,Mt),de.setOptional(Z,B,"batchingIdTexture"),de.setValue(Z,"batchingIdTexture",B._indirectTexture,Mt),de.setOptional(Z,B,"batchingColorTexture"),B._colorsTexture!==null&&de.setValue(Z,"batchingColorTexture",B._colorsTexture,Mt));let ei=W.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&J.update(B,W,yn),(Pn||At.receiveShadow!==B.receiveShadow)&&(At.receiveShadow=B.receiveShadow,de.setValue(Z,"receiveShadow",B.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&z.environment!==null&&(pn.envMapIntensity.value=z.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=ZS()),Pn){if(de.setValue(Z,"toneMappingExposure",U.toneMappingExposure),At.needsLights&&F(pn,$n),yt&&j.fog===!0&&fe.refreshFogUniforms(pn,yt),fe.refreshMaterialUniforms(pn,j,et,st,N.state.transmissionRenderTarget[M.id]),At.needsLights&&At.lightProbeGrid){let tn=At.lightProbeGrid;pn.probesSH.value=tn.texture,pn.probesMin.value.copy(tn.boundingBox.min),pn.probesMax.value.copy(tn.boundingBox.max),pn.probesResolution.value.copy(tn.resolution)}vo.upload(Z,w(At),pn,Mt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(vo.upload(Z,w(At),pn,Mt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&de.setValue(Z,"center",B.center),de.setValue(Z,"modelViewMatrix",B.modelViewMatrix),de.setValue(Z,"normalMatrix",B.normalMatrix),de.setValue(Z,"modelMatrix",B.matrixWorld),j.uniformsGroups!==void 0){let tn=j.uniformsGroups;for(let xi=0,ki=tn.length;xi<ki;xi++){let gt=tn[xi];Nt.update(gt,yn),Nt.bind(gt,yn)}}return yn}function F(M,z){M.ambientLightColor.needsUpdate=z,M.lightProbe.needsUpdate=z,M.sunLights.needsUpdate=z,M.sunLightShadows.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function ft(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return _t},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(M,z,W){let j=ct.get(M);j.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ct.get(M.texture).__webglTexture=z,ct.get(M.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:W,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,z){let W=ct.get(M);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(M,z=0,W=0){ut=M,_t=z,Y=W;let j=null,B=!1,yt=!1;if(M){let Lt=ct.get(M);if(Lt.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(Z.FRAMEBUFFER,Lt.__webglFramebuffer),pt.copy(M.viewport),Dt.copy(M.scissor),zt=M.scissorTest,S.viewport(pt),S.scissor(Dt),S.setScissorTest(zt),K=-1;return}else if(Lt.__webglFramebuffer===void 0)Mt.setupRenderTarget(M);else if(Lt.__hasExternalTextures)Mt.rebindTextures(M,ct.get(M.texture).__webglTexture,ct.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Bt=M.depthTexture;if(Lt.__boundDepthTexture!==Bt){if(Bt!==null&&ct.has(Bt)&&(M.width!==Bt.image.width||M.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(M)}}let It=M.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(yt=!0);let Jt=ct.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Jt[z])?j=Jt[z][W]:j=Jt[z],B=!0):M.samples>0&&Mt.useMultisampledRTT(M)===!1?j=ct.get(M).__webglMultisampledFramebuffer:Array.isArray(Jt)?j=Jt[W]:j=Jt,pt.copy(M.viewport),Dt.copy(M.scissor),zt=M.scissorTest}else pt.copy(ht).multiplyScalar(et).floor(),Dt.copy(te).multiplyScalar(et).floor(),zt=pe;if(W!==0&&(j=nt),S.bindFramebuffer(Z.FRAMEBUFFER,j)&&S.drawBuffers(M,j),S.viewport(pt),S.scissor(Dt),S.setScissorTest(zt),B){let Lt=ct.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+z,Lt.__webglTexture,W)}else if(yt){let Lt=z;for(let It=0;It<M.textures.length;It++){let Jt=ct.get(M.textures[It]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+It,Jt.__webglTexture,W,Lt)}}else if(M!==null&&W!==0){let Lt=ct.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Lt.__webglTexture,W)}K=-1};function Ot(M){let z=ct.get(M);return(z.__readFormat!==M.format||z.__readType!==M.type)&&(z.__readFormat=M.format,z.__readType=M.type,z.__formatReadable=V.textureFormatReadable(M.format),z.__typeReadable=V.textureTypeReadable(M.type)),z}this.readRenderTargetPixels=function(M,z,W,j,B,yt,Pt,Lt=0){if(!(M&&M.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=ct.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Pt!==void 0&&(It=It[Pt]),It){S.bindFramebuffer(Z.FRAMEBUFFER,It);try{let Jt=M.textures[Lt],Bt=Jt.format,qt=Jt.type;M.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Lt);let $t=Ot(Jt);if($t.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-j&&W>=0&&W<=M.height-B&&Z.readPixels(z,W,j,B,Zt.convert(Bt),Zt.convert(qt),yt)}finally{let Jt=ut!==null?ct.get(ut).__webglFramebuffer:null;S.bindFramebuffer(Z.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(M,z,W,j,B,yt,Pt,Lt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=ct.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Pt!==void 0&&(It=It[Pt]),It)if(z>=0&&z<=M.width-j&&W>=0&&W<=M.height-B){S.bindFramebuffer(Z.FRAMEBUFFER,It);let Jt=M.textures[Lt],Bt=Jt.format,qt=Jt.type;M.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Lt);let $t=Ot(Jt);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ce),Z.bufferData(Z.PIXEL_PACK_BUFFER,yt.byteLength,Z.STREAM_READ),Z.readPixels(z,W,j,B,Zt.convert(Bt),Zt.convert(qt),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Re=ut!==null?ct.get(ut).__webglFramebuffer:null;S.bindFramebuffer(Z.FRAMEBUFFER,Re);let ze=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await F0(Z,ze,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ce),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,yt),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(ce),Z.deleteSync(ze),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,z=null,W=0){let j=Math.pow(2,-W),B=Math.floor(M.image.width*j),yt=Math.floor(M.image.height*j),Pt=z!==null?z.x:0,Lt=z!==null?z.y:0;Mt.setTexture2D(M,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,W,0,0,Pt,Lt,B,yt),S.unbindTexture()},this.copyTextureToTexture=function(M,z,W=null,j=null,B=0,yt=0){let Pt,Lt,It,Jt,Bt,qt,$t,ce,Re,ze=M.isCompressedTexture?M.mipmaps[yt]:M.image;if(W!==null)Pt=W.max.x-W.min.x,Lt=W.max.y-W.min.y,It=W.isBox3?W.max.z-W.min.z:1,Jt=W.min.x,Bt=W.min.y,qt=W.isBox3?W.min.z:0;else{let pn=Math.pow(2,-B);Pt=Math.floor(ze.width*pn),Lt=Math.floor(ze.height*pn),M.isDataArrayTexture?It=ze.depth:M.isData3DTexture?It=Math.floor(ze.depth*pn):It=1,Jt=0,Bt=0,qt=0}j!==null?($t=j.x,ce=j.y,Re=j.z):($t=0,ce=0,Re=0);let De=Zt.convert(z.format),rn=Zt.convert(z.type),At;z.isData3DTexture?(Mt.setTexture3D(z,0),At=Z.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Mt.setTexture2DArray(z,0),At=Z.TEXTURE_2D_ARRAY):(Mt.setTexture2D(z,0),At=Z.TEXTURE_2D),S.activeTexture(Z.TEXTURE0),S.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,z.flipY),S.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),S.pixelStorei(Z.UNPACK_ALIGNMENT,z.unpackAlignment);let je=S.getParameter(Z.UNPACK_ROW_LENGTH),He=S.getParameter(Z.UNPACK_IMAGE_HEIGHT),yn=S.getParameter(Z.UNPACK_SKIP_PIXELS),xn=S.getParameter(Z.UNPACK_SKIP_ROWS),Pn=S.getParameter(Z.UNPACK_SKIP_IMAGES);S.pixelStorei(Z.UNPACK_ROW_LENGTH,ze.width),S.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,ze.height),S.pixelStorei(Z.UNPACK_SKIP_PIXELS,Jt),S.pixelStorei(Z.UNPACK_SKIP_ROWS,Bt),S.pixelStorei(Z.UNPACK_SKIP_IMAGES,qt);let $n=M.isDataArrayTexture||M.isData3DTexture,de=z.isDataArrayTexture||z.isData3DTexture;if(M.isDepthTexture){let pn=ct.get(M),ei=ct.get(z),tn=ct.get(pn.__renderTarget),xi=ct.get(ei.__renderTarget);S.bindFramebuffer(Z.READ_FRAMEBUFFER,tn.__webglFramebuffer),S.bindFramebuffer(Z.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let ki=0;ki<It;ki++)$n&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ct.get(M).__webglTexture,B,qt+ki),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ct.get(z).__webglTexture,yt,Re+ki)),Z.blitFramebuffer(Jt,Bt,Pt,Lt,$t,ce,Pt,Lt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);S.bindFramebuffer(Z.READ_FRAMEBUFFER,null),S.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(B!==0||M.isRenderTargetTexture||ct.has(M)){let pn=ct.get(M),ei=ct.get(z);S.bindFramebuffer(Z.READ_FRAMEBUFFER,$),S.bindFramebuffer(Z.DRAW_FRAMEBUFFER,at);for(let tn=0;tn<It;tn++)$n?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,pn.__webglTexture,B,qt+tn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,pn.__webglTexture,B),de?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ei.__webglTexture,yt,Re+tn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ei.__webglTexture,yt),B!==0?Z.blitFramebuffer(Jt,Bt,Pt,Lt,$t,ce,Pt,Lt,Z.COLOR_BUFFER_BIT,Z.NEAREST):de?Z.copyTexSubImage3D(At,yt,$t,ce,Re+tn,Jt,Bt,Pt,Lt):Z.copyTexSubImage2D(At,yt,$t,ce,Jt,Bt,Pt,Lt);S.bindFramebuffer(Z.READ_FRAMEBUFFER,null),S.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else de?M.isDataTexture||M.isData3DTexture?Z.texSubImage3D(At,yt,$t,ce,Re,Pt,Lt,It,De,rn,ze.data):z.isCompressedArrayTexture?Z.compressedTexSubImage3D(At,yt,$t,ce,Re,Pt,Lt,It,De,ze.data):Z.texSubImage3D(At,yt,$t,ce,Re,Pt,Lt,It,De,rn,ze):M.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,yt,$t,ce,Pt,Lt,De,rn,ze.data):M.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,yt,$t,ce,ze.width,ze.height,De,ze.data):Z.texSubImage2D(Z.TEXTURE_2D,yt,$t,ce,Pt,Lt,De,rn,ze);S.pixelStorei(Z.UNPACK_ROW_LENGTH,je),S.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,He),S.pixelStorei(Z.UNPACK_SKIP_PIXELS,yn),S.pixelStorei(Z.UNPACK_SKIP_ROWS,xn),S.pixelStorei(Z.UNPACK_SKIP_IMAGES,Pn),yt===0&&z.generateMipmaps&&Z.generateMipmap(At),S.unbindTexture()},this.initRenderTarget=function(M){ct.get(M).__webglFramebuffer===void 0&&Mt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Mt.setTextureCube(M,0):M.isData3DTexture?Mt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Mt.setTexture2DArray(M,0):Mt.setTexture2D(M,0),S.unbindTexture()},this.resetState=function(){_t=0,Y=0,ut=null,S.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ze._getUnpackColorSpace()}};var JS=["top","side","bottom"],KS={slab_bottom:1,slab_top:1,stairs:1},xg=[[0,.5,0,1,1,.5],[.5,.5,0,1,1,1],[0,.5,.5,1,1,1],[0,.5,0,.5,1,1]];function QS(n){return!n||!n.shape?null:n.shape==="slab_bottom"?[[0,0,0,1,.5,1]]:n.shape==="slab_top"?[[0,.5,0,1,1,1]]:n.shape==="stairs"?[[0,0,0,1,.5,1],xg[n.facing|0]]:n.shape==="pole"?[[.32,0,.32,.68,1,.68]]:null}function _g(n){let t=n&&n.blocks||[],e=n&&n.items||[],i=new Array(256).fill(null),s=Object.create(null),r=[];for(let C of t){if(!C||typeof C.id!="string")throw new Error("block without id");if(!Number.isInteger(C.n)||C.n<0||C.n>255)throw new Error("bad n for "+C.id);if(i[C.n])throw new Error("duplicate n "+C.n+" ("+C.id+")");if(s[C.id])throw new Error("duplicate id "+C.id);let U=C.colors||{},H=Object.assign({solid:!0,transparent:!1,liquid:!1,emissive:!1,hardness:1,drops:"self",buy:null,maxStack:64,pattern:"plain",kind:"block"},C);if(H.placeable=H.n!==0&&!H.liquid,H.colors={top:U.top||"#888888",side:U.side||U.top||"#888888",bottom:U.bottom||U.top||"#888888"},H.opaque=H.solid&&!H.transparent&&!H.cutout&&!KS[H.shape],H.tile={},H.tileOf&&s[H.tileOf])H.tile=Object.assign({},s[H.tileOf].tile);else if(H.n!==0){let Q={};for(let nt of JS){let $=H.colors[nt]+"|"+(H.pattern==="grass"||H.pattern==="log"||H.pattern==="lamp"||H.pattern==="table"||H.pattern==="stele"||H.pattern==="torch"||H.pattern==="bed"||H.pattern==="snow"||H.pattern==="lantern"||H.pattern==="bookshelf"||H.pattern==="hay"||H.pattern==="barrel"||H.pattern==="chest"||H.pattern==="farmland"?nt:"");Q[$]===void 0&&(Q[$]=r.length,r.push({block:H.id,face:nt,color:H.colors[nt],pattern:H.pattern,accent:H.accent||null,top:H.colors.top})),H.tile[nt]=Q[$]}}i[H.n]=H,s[H.id]=H}if(!s.air)throw new Error("registry needs air");for(let C of e){if(s[C.id])throw new Error("duplicate id "+C.id);s[C.id]=Object.assign({kind:"item",placeable:!1,maxStack:64,buy:null},C)}for(let C in s){let U=s[C].drops;if(U&&U!=="self"&&!s[U])throw new Error(C+" drops unknown "+U)}let o=C=>(typeof C=="number"?i[C]:s[C])||null,a=new Uint8Array(256),h=new Uint8Array(256),u=new Uint8Array(256),p=new Uint8Array(256),f=new Uint8Array(256),d=new Uint8Array(256),g={torch:1,cross:2,small:3,carpet:4,slab_bottom:5,slab_top:6,stairs:7,ramp:8,pole:9},v=new Uint8Array(256),m=new Array(256).fill(null),_=new Uint8Array(256),x=new Uint8Array(256),T=new Uint8Array(256),O=new Uint8Array(256),R=new Uint8Array(256),L=new Int16Array(256).fill(-1),N=new Int16Array(256).fill(-1),D=new Int16Array(256).fill(-1);i.forEach((C,U)=>{C&&(_[U]=C.solid?1:0,x[U]=C.opaque?1:0,T[U]=C.transparent?1:0,O[U]=C.emissive?1:0,R[U]=C.liquid?1:0,a[U]=C.light!=null?C.light:C.emissive?15:0,h[U]=C.liquid?2:0,u[U]=g[C.shape]||0,p[U]=C.cutout?1:0,f[U]=+C.climbable||0,d[U]=C.plant?1:0,v[U]=C.facing|0,C.solid&&(m[U]=QS(C)),U&&(L[U]=C.tile.top,N[U]=C.tile.side,D[U]=C.tile.bottom))});let A=(n&&n.blueprints||[]).map(C=>Object.assign({kind:"blueprint"},C));return{blocks:i.filter(Boolean),items:e.map(C=>s[C.id]),blueprints:A,tiles:r,get:o,toolOf:C=>{let U=C&&s[C];return U&&U.kind==="item"&&U.tool&&typeof U.tool=="object"?U.tool:null},num:C=>{let U=s[C];if(!U||U.kind!=="block")throw new Error("no block "+C);return U.n},name:C=>{let U=o(C);return U?U.name_zh:String(C)},maxStack:C=>{let U=s[C];return U?U.maxStack:64},dropOf:C=>{let U=i[C];return!U||!U.drops?null:U.drops==="self"?U.id:U.drops},breakTime:C=>{let U=i[C];return!U||U.hardness<0?1/0:.25+U.hardness*.55},flat:{solid:_,opaque:x,trans:T,emit:O,liquid:R,tileTop:L,tileSide:N,tileBottom:D,lightEmit:a,attn:h,shape:u,cutout:p,climb:f,plant:d,facing:v,boxes:m}}}var Ps=n=>Math.floor(n/16);var Ve=(n,t,e)=>(t*16+e)*16+n;var ms=(n,t)=>n+","+t,vg=n=>n.split(",").map(Number);function Kf(n,t,e){if(n=Math.floor(n),t=Math.floor(t),e=Math.floor(e),t<0||t>=64)return null;let i=Ps(n),s=Ps(e);return{cx:i,cz:s,i:Ve(n-i*16,t,e-s*16)}}function bg(n,t,e){let i=[];for(let s=-e;s<=e;s++)for(let r=-e;r<=e;r++){let o=r*r+s*s;o<=e*e+e&&i.push({cx:n+r,cz:t+s,d2:o})}return i.sort((s,r)=>s.d2-r.d2)}function li(n,t,e,i){let s=(n|0)^Math.imul(t|0,668265261)^Math.imul(e|0,374761393)^Math.imul(i|0,2654435761);return s=Math.imul(s^s>>>15,2246822507),s=Math.imul(s^s>>>13,3266489909),s^=s>>>16,(s>>>0)/4294967296}var or=(n,t,e)=>li(n,t,0,e);function tw(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var Qf=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],ew=.5*(Math.sqrt(3)-1),Da=(3-Math.sqrt(3))/6;function $i(n){let t=tw(n),e=new Uint8Array(256);for(let s=0;s<256;s++)e[s]=s;for(let s=255;s>0;s--){let r=Math.floor(t()*(s+1)),o=e[s];e[s]=e[r],e[r]=o}let i=new Uint8Array(512);for(let s=0;s<512;s++)i[s]=e[s&255];return function(s,r){let o=(s+r)*ew,a=Math.floor(s+o),h=Math.floor(r+o),u=(a+h)*Da,p=s-(a-u),f=r-(h-u),d=p>f?1:0,g=1-d,v=p-d+Da,m=f-g+Da,_=p-1+2*Da,x=f-1+2*Da,T=a&255,O=h&255,R=0,L,N;return L=.5-p*p-f*f,L>0&&(N=Qf[i[T+i[O]]&7],L*=L,R+=L*L*(N[0]*p+N[1]*f)),L=.5-v*v-m*m,L>0&&(N=Qf[i[T+d+i[O+g]]&7],L*=L,R+=L*L*(N[0]*v+N[1]*m)),L=.5-_*_-x*x,L>0&&(N=Qf[i[T+1+i[O+1]]&7],L*=L,R+=L*L*(N[0]*_+N[1]*x)),70*R}}function Ls(n,t,e,i){let s=1,r=1,o=0,a=0;for(let h=0;h<i;h++)o+=s*n(t*r,e*r),a+=s,s*=.5,r*=2;return o/a}function td(n){let t=e=>e*e*(3-2*e);return function(e,i,s){let r=Math.floor(e),o=Math.floor(i),a=Math.floor(s),h=t(e-r),u=t(i-o),p=t(s-a),f=(g,v,m)=>li(n,r+g,o+v,a+m),d=(g,v,m)=>g+(v-g)*m;return d(d(d(f(0,0,0),f(1,0,0),h),d(f(0,1,0),f(1,1,0),h),u),d(d(f(0,0,1),f(1,0,1),h),d(f(0,1,1),f(1,1,1),h),u),p)}}var Mo=160,Yi=18,ed=[[0,1],[-1,0],[0,-1],[1,0]];function Mg(n,t,e,i,s){return s===1?[i-1-t,n]:s===2?[e-1-n,i-1-t]:s===3?[t,e-1-n]:[n,t]}var nw=(n,t,e)=>e&1?[t,n]:[n,t];function Sg(n,t,e){let i=new Map,s=t.SEA,r=e&&e.templates||{};function o(h,u){let p=h+","+u;if(i.has(p))return i.get(p);let f=null,d=g=>li(n+909,h,g,u);if(d(0)<.45&&e&&e.houses&&e.houses.length){let g=Math.floor((h+.2+d(1)*.6)*Mo),v=Math.floor((u+.2+d(2)*.6)*Mo),m=t.biomeOf(g,v),_=t.height(g,v),x=(m==="plains"||m==="desert")&&Math.hypot(g,v)>110;if(x&&_>s+1)for(let T=0;T<16&&x;T++)for(let O of[7,14]){let R=t.height(g+Math.round(Math.cos(T*.39)*O),v+Math.round(Math.sin(T*.39)*O));(Math.abs(R-_)>3||R<=s)&&(x=!1)}else x=!1;if(x){let T=[],O=[],R=3+Math.floor(d(3)*4),L=(N,D,A,C)=>{let U=r[N];if(!U)return null;let[H,Q]=nw(U.size[0],U.size[2],C),nt={tpl:N,rot:C,x0:D-(H>>1),z0:A-(Q>>1),y:_,w:H,d:Q,h:U.size[1]};return T.push(nt),nt};L("well",g,v,0),L("lamp_post",g+3,v+3,0),L("lamp_post",g-3,v-3,0);for(let N=0;N<R;N++){let D=N/R*Math.PI*2+d(10+N)*.5,A=9+d(20+N)*3,C=g+Math.round(Math.cos(D)*A),U=v+Math.round(Math.sin(D)*A),H=g-C,Q=v-U,nt=0,$=-1/0;ed.forEach((pt,Dt)=>{let zt=pt[0]*H+pt[1]*Q;zt>$&&($=zt,nt=Dt)});let at=e.houses[Math.floor(d(30+N)*e.houses.length)],_t=L(at,C,U,nt);if(!_t)continue;let Y=r[at],[ut,K]=Mg(Y.door[0],Y.door[1],Y.size[0],Y.size[2],nt),rt={x:_t.x0+ut+ed[nt][0],z:_t.z0+K+ed[nt][1]};O.push({ax:g,az:v,bx:rt.x,bz:rt.z})}f={id:p,x:g,z:v,y:_,biome:m,structures:T,paths:O,villagers:2+Math.floor(d(4)*3)}}}return i.set(p,f),f}function a(h,u,p,f){let d=[];for(let g=Math.floor((u-Yi)/Mo);g<=Math.floor((f+Yi)/Mo);g++)for(let v=Math.floor((h-Yi)/Mo);v<=Math.floor((p+Yi)/Mo);v++){let m=o(v,g);m&&m.x+Yi>=h&&m.x-Yi<=p&&m.z+Yi>=u&&m.z-Yi<=f&&d.push(m)}return d}return{plan:o,around:a,chunk:(h,u)=>a(h*16,u*16,h*16+16-1,u*16+16-1)}}function wg(n,t,e,i,s,r,o){let a=t*16,h=e*16,u=(v,m)=>v>=a&&v<a+16&&m>=h&&m<h+16,p=i.biome==="desert",f=p?s.desert||{}:{},d=v=>{let m=s.palette[v];if(!m)return null;let _=f[m]||m;return r.byId(_)},g=p?r.byId("sandstone"):r.byId("cobblestone");for(let v of i.paths){let m=Math.max(Math.abs(v.bx-v.ax),Math.abs(v.bz-v.az));for(let _=0;_<=m;_++){let x=Math.round(v.ax+(v.bx-v.ax)*_/m),T=Math.round(v.az+(v.bz-v.az)*_/m);if(!u(x,T))continue;let O=o.height(x,T),R=Ve(x-a,O,T-h);n[R]&&n[R]!==r.water&&(n[R]=r.path);for(let L=O+1;L<Math.min(64,O+4);L++){let N=Ve(x-a,L,T-h);(n[N]===r.leaves||n[N]===r.log||L===O+1)&&(n[N]=0)}}}for(let v of i.structures){let m=s.templates[v.tpl];if(!m)continue;let[_,,x]=m.size;for(let T=0;T<x;T++)for(let O=0;O<_;O++){let[R,L]=Mg(O,T,_,x,v.rot),N=v.x0+R,D=v.z0+L;if(!u(N,D))continue;let A=N-a,C=D-h;for(let U=v.y-1;U>Math.max(0,v.y-8);U--){let H=Ve(A,U,C);if(n[H]&&n[H]!==r.water)break;n[H]=g}for(let U=v.y+m.size[1];U<Math.min(64,v.y+m.size[1]+3);U++)n[Ve(A,U,C)]=0;m.layers.forEach((U,H)=>{let Q=(U[T]||"")[O];if(!Q||Q===" ")return;let nt=v.y+H;nt>=64||(n[Ve(A,nt,C)]=Q==="."?0:d(Q)||0)})}}}var ar=192;function Ag(n,t,e){let i=e&&e.ruins,s=new Map;function r(a,h){let u=a+","+h;if(s.has(u))return s.get(u);let p=null;if(i){let f=v=>or(n+9001+v*31,a,h),d=a*ar+24+Math.floor(f(2)*(ar-48)),g=h*ar+24+Math.floor(f(3)*(ar-48));if(f(1)<i.chance&&Math.hypot(d,g)>140){let v=i.byBiome[t.biomeOf(d,g)],m=Array.isArray(v)?v[Math.floor(f(4)*v.length)]:v,_=m&&i.templates[m];if(_&&!(t.villages&&t.villages.around(d-40,g-40,d+40,g+40).length)){let x=_.layers[0][0].length,T=_.layers[0].length;p={id:u,kind:m,x:d-(x>>1),z:g-(T>>1),y:t.height(d,g)+(_.yoff||0),w:x,d:T,h:_.layers.length}}}}return s.set(u,p),p}function o(a,h,u,p){let f=[];for(let d=Math.floor((h-32)/ar);d<=Math.floor((p+32)/ar);d++)for(let g=Math.floor((a-32)/ar);g<=Math.floor((u+32)/ar);g++){let v=r(g,d);v&&v.x<=u&&v.x+v.w>a&&v.z<=p&&v.z+v.d>h&&f.push(v)}return f}return{around:o,chunk:(a,h)=>o(a*16,h*16,a*16+16-1,h*16+16-1),at:(a,h)=>o(Math.floor(a),Math.floor(h),Math.floor(a),Math.floor(h))[0]||null}}function Eg(n,t,e,i,s,r){let o=s.ruins.templates[i.kind],a=s.ruins.palette,h=t*16,u=e*16,p=o.foundation?r(o.foundation):0,f=r("water");o.layers.forEach((d,g)=>d.forEach((v,m)=>{for(let _=0;_<v.length;_++){let x=v[_];if(x===" ")continue;let T=i.x+_-h,O=i.z+m-u,R=i.y+g;if(!(T<0||T>=16||O<0||O>=16||R<=0||R>=64)&&(n[Ve(T,R,O)]=x==="."?0:r(a[x]),g===0&&p))for(let L=R-1,N=0;L>0&&N<8;L--,N++){let D=n[Ve(T,L,O)];if(D&&D!==f)break;n[Ve(T,L,O)]=p}}}))}function Tg(n,t,e){let i=(Math.imul(n,73856093)^Math.imul(t,19349663)^Math.imul(e,83492791))>>>0||1;return()=>{i=i+1831565813>>>0;let s=i;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function Rg(n,t,e,i){let s=n.createInventory(27);for(let r of t||[])if(e()<r.p){let o=r.min+Math.floor(e()*(r.max-r.min+1));if(o>0){let a;do a=Math.floor(e()*27);while(s.slots[a]&&s.slots.some(h=>!h));s.slots[a]||(s.slots[a]={id:r.id,count:Math.min(o,i?i(r.id):64)})}}return s}var gi=24;var Ig={shadow:"\u6697\u5F71\u754C",ocean:"\u6D77\u6D0B",plains:"\u8349\u539F",forest:"\u68EE\u6797",desert:"\u6C99\u6F20",snow:"\u96EA\u5730",bamboo:"\u7AF9\u6797",snowfield:"\u96EA\u539F"},sw=-.5,rw=400,Cg=[{ore:"coal",y0:5,y1:55,count:12,chance:1,size:7},{ore:"iron",y0:4,y1:40,count:8,chance:1,size:5},{ore:"gold",y0:3,y1:24,count:3,chance:.8,size:4},{ore:"diamond",y0:2,y1:13,count:2,chance:.6,size:3},{ore:"dark",y0:2,y1:11,count:2,chance:.5,size:3}],So=112;function Pg(n,t,e){let i=Y=>t.num(Y),s=Y=>{try{return i(Y)}catch{return 0}},r={air:0,grass:i("grass"),dirt:i("dirt"),stone:i("stone"),sand:i("sand"),water:i("water"),log:i("log"),leaves:i("leaves"),coal:i("coal_ore"),iron:i("iron_ore"),ruby:i("ruby_ore"),gold:i("gold_ore"),diamond:i("diamond_ore"),bedrock:i("bedrock"),stele:i("stele")};Object.assign(r,{portal:s("portal_forest"),sandstone:s("sandstone")||r.stone,cactus:s("cactus"),snow:s("snow")||r.grass,ice:s("ice")||r.water,slog:s("spruce_log")||r.log,sleaves:s("spruce_leaves")||r.leaves}),r.path=s("path")||r.dirt,r.byId=s,r.dark=s("dark_crystal_ore")||r.stone;let o=["flower_rose","flower_marigold","flower_dandelion","flower_hydrangea","flower_cornflower","flower_lavender","flower_peony"].map(s).filter(Boolean);Object.assign(r,{bamboo:s("bamboo"),tallgrass:s("tallgrass"),fern:s("fern"),deadbush:s("deadbush"),mushR:s("mushroom_red"),mushB:s("mushroom_brown")});let a=$i(n),h=$i(n+101),u=$i(n+202),p=$i(n+303),f=$i(n+404),d=$i(n+909);r.snowb=s("snow_block")||r.snow;let g=td(n+505),v=td(n+606);function m(Y,ut){let K=Ls(a,Y/190,ut/190,3),rt=Ls(h,Y/55,ut/55,4),pt=Math.max(0,Ls(u,Y/130,ut/130,2)-.1),Dt=27+K*9+rt*6+pt*pt*75;return Math.max(4,Math.min(54,Math.floor(Dt)))}let _=$i(n+808);function x(Y,ut){let K=m(Y,ut),rt=Ls(_,Y/900,ut/900,2),pt=Math.min(1,Math.max(0,(Math.hypot(Y,ut)-240)/80)),Dt=Math.min(1,Math.max(0,(-.18-rt)/.17)),zt=Dt*Dt*(3-2*Dt)*pt;return zt>0&&(K=Math.round(K*(1-zt)+(gi-14)*zt)),K<gi-1?Math.max(3,Math.floor(gi-1-(gi-1-K)*1.8)):K}function T(Y,ut){let K=(or(n+3,Y,ut)-.5)*.025;return{t:Ls(p,Y/420,ut/420,2)+K,u:Ls(f,Y/380,ut/380,2)-K}}function O(Y,ut,K=x(Y,ut)){if(K<gi-1)return"ocean";let{t:rt,u:pt}=T(Y,ut);return rt<-.3?rt<sw&&Math.hypot(Y-R,ut-L)>rw?"snowfield":"snow":rt>.28&&pt<.05?"desert":pt>.12?rt>.25&&pt>.3&&Math.hypot(Y-R,ut-L)>200?"bamboo":"forest":"plains"}let R=0,L=0,N=null;function D(){if(N)return N;let Y=(ut,K)=>{let rt=x(ut,K);return rt>=gi+2&&Math.abs(x(ut+1,K)-rt)<2&&Math.abs(x(ut,K+1)-rt)<2};for(let ut=0;ut<400;ut+=2)for(let K=0;K<Math.max(1,ut*2);K++){let rt=K/Math.max(1,ut*2)*Math.PI*2,pt=Math.round(Math.cos(rt)*ut),Dt=Math.round(Math.sin(rt)*ut);if(Y(pt,Dt)&&Y(pt+3,Dt+2))return N={x:pt+.5,y:x(pt,Dt)+1,z:Dt+.5,stele:{x:pt+3,y:x(pt+3,Dt+2)+1,z:Dt+2},portal:{x:pt-3,y:Math.max(gi+1,x(pt-3,Dt+2))+1,z:Dt+2}},N}return N={x:.5,y:60,z:.5,stele:{x:3,y:58,z:2}},N}function A(Y,ut){let K=[],rt=Y*16,pt=ut*16,Dt=Math.floor((rt-80)/So),zt=Math.floor((rt+16+80)/So),ge=Math.floor((pt-80)/So),Wt=Math.floor((pt+16+80)/So);for(let he=ge;he<=Wt;he++)for(let st=Dt;st<=zt;st++){let et=pe=>li(n+707,st,pe,he);if(et(0)>.25)continue;let mt=(st+et(1))*So,wt=(he+et(2))*So,ht=et(3)*Math.PI,te=40+et(4)*30;K.push({ax:mt-Math.cos(ht)*te/2,az:wt-Math.sin(ht)*te/2,dx:Math.cos(ht)*te,dz:Math.sin(ht)*te,len:te,floor:7+Math.floor(et(5)*6),w:1.6+et(6)*1.2})}return K}function C(Y,ut){let K=new Uint8Array(16384),rt=Y*16,pt=ut*16,Dt=18,zt=new Int16Array(Dt*Dt);for(let mt=-1;mt<=16;mt++)for(let wt=-1;wt<=16;wt++)zt[(mt+1)*Dt+wt+1]=x(rt+wt,pt+mt);let ge=D(),Wt=new Array(256);for(let mt=0;mt<16;mt++)for(let wt=0;wt<16;wt++){let ht=rt+wt,te=pt+mt,pe=zt[(mt+1)*Dt+wt+1],ue=Math.max(Math.abs(zt[(mt+1)*Dt+wt]-pe),Math.abs(zt[(mt+1)*Dt+wt+2]-pe),Math.abs(zt[mt*Dt+wt+1]-pe),Math.abs(zt[(mt+2)*Dt+wt+1]-pe))>=3,Qt=Wt[mt*16+wt]=O(ht,te,pe),vt=pe<=gi+1,Ht,re;Qt==="ocean"||vt||Qt==="desert"?(Ht=r.sand,re=r.sand):ue?(Ht=r.stone,re=r.stone):Qt==="snow"?(Ht=r.snow,re=r.dirt):Qt==="snowfield"?(Ht=d(ht/18,te/18)>.42?r.ice:r.snowb,re=r.snowb):(Ht=r.grass,re=r.dirt);for(let Ae=0;Ae<=pe;Ae++){let ke;if(Ae===0?ke=r.bedrock:Ae===pe?ke=Ht:Ae>=pe-3?ke=re:Qt==="desert"&&Ae>=pe-7?ke=r.sandstone:ke=r.stone,ke===r.stone&&ue&&Ae>=pe-4){let Se=li(n,ht,Ae,te);Se<.06?ke=r.coal:Se<.09?ke=r.iron:Se<.096&&(ke=r.ruby)}K[Ve(wt,Ae,mt)]=ke}for(let Ae=pe+1;Ae<=gi;Ae++)K[Ve(wt,Ae,mt)]=Ae===gi&&(Qt==="snow"||Qt==="snowfield")?r.ice:r.water}U(K,Y,ut,zt,Dt);for(let mt=0;mt<Cg.length;mt++){let wt=Cg[mt],ht=r[wt.ore];for(let te=0;te<wt.count;te++){let pe=Ht=>li(n+31*mt+Ht,Y*977+te,Ht,ut*131+te);if(pe(9)>wt.chance)continue;let ue=Math.floor(pe(1)*16),Qt=wt.y0+Math.floor(pe(2)*(wt.y1-wt.y0)),vt=Math.floor(pe(3)*16);for(let Ht=0;Ht<wt.size;Ht++){ue>=0&&ue<16&&vt>=0&&vt<16&&Qt>0&&Qt<64&&K[Ve(ue,Qt,vt)]===r.stone&&(K[Ve(ue,Qt,vt)]=ht);let re=Math.floor(pe(10+Ht)*6);re===0?ue++:re===1?ue--:re===2?Qt++:re===3?Qt--:re===4?vt++:vt--}}}let he=e?at.chunk(Y,ut):[];H(K,Y,ut,zt,Dt,Wt,ge,he);for(let mt of he)wg(K,Y,ut,mt,e,r,$);if(_t)for(let mt of _t.chunk(Y,ut))Eg(K,Y,ut,mt,e,r.byId);let st=ge.stele;if(Math.floor(st.x/16)===Y&&Math.floor(st.z/16)===ut){let mt=st.x-rt,wt=st.z-pt;K[Ve(mt,st.y,wt)]=r.stele,K[Ve(mt,st.y+1,wt)]=r.stele}let et=ge.portal;if(r.portal&&et&&Math.floor(et.x/16)===Y&&Math.floor(et.z/16)===ut){let mt=et.x-rt,wt=et.z-pt;for(let ht=Math.max(1,et.y-3);ht<et.y;ht++)(!K[Ve(mt,ht,wt)]||K[Ve(mt,ht,wt)]===r.water)&&(K[Ve(mt,ht,wt)]=r.stone);K[Ve(mt,et.y,wt)]=r.portal,K[Ve(mt,et.y+1,wt)]=r.portal}return K}function U(Y,ut,K,rt,pt){let Dt=ut*16,zt=K*16,ge=4,Wt=16/ge+1,he=64/ge+1,st=new Float32Array(Wt*Wt*he);for(let wt=0;wt<he;wt++)for(let ht=0;ht<Wt;ht++)for(let te=0;te<Wt;te++){let pe=Dt+te*ge,ue=wt*ge,Qt=zt+ht*ge,vt=g(pe/22,ue/14,Qt/22)-.5,Ht=v(pe/22,ue/14,Qt/22)-.5;st[(wt*Wt+ht)*Wt+te]=vt*vt+Ht*Ht}let et=(wt,ht,te)=>st[(ht*Wt+te)*Wt+wt],mt=A(ut,K);for(let wt=0;wt<16;wt++)for(let ht=0;ht<16;ht++){let te=rt[(wt+1)*pt+ht+1],pe=te<=gi+1,ue=pe?te-5:te,Qt=ht>>2,vt=wt>>2,Ht=(ht&3)/ge,re=(wt&3)/ge;for(let Se=3;Se<=ue;Se++){let Ee=Se>>2,Z=(Se&3)/ge,sn=et(Qt,Ee,vt)+(et(Qt+1,Ee,vt)-et(Qt,Ee,vt))*Ht,We=et(Qt,Ee,vt+1)+(et(Qt+1,Ee,vt+1)-et(Qt,Ee,vt+1))*Ht,V=et(Qt,Ee+1,vt)+(et(Qt+1,Ee+1,vt)-et(Qt,Ee+1,vt))*Ht,S=et(Qt,Ee+1,vt+1)+(et(Qt+1,Ee+1,vt+1)-et(Qt,Ee+1,vt+1))*Ht;if((sn+(We-sn)*re)*(1-Z)+(V+(S-V)*re)*Z<.008){let ct=Ve(ht,Se,wt);Y[ct]!==r.bedrock&&Y[ct]!==r.water&&(Y[ct]=0)}}if(!mt.length||pe)continue;let Ae=Dt+ht,ke=zt+wt;for(let Se of mt){let Ee=Math.max(0,Math.min(1,((Ae-Se.ax)*Se.dx+(ke-Se.az)*Se.dz)/(Se.len*Se.len))),Z=Se.ax+Se.dx*Ee,sn=Se.az+Se.dz*Ee,We=Math.hypot(Ae-Z,ke-sn),V=Se.w*Math.sin(Math.PI*Ee);if(We<V)for(let S=Se.floor+Math.floor(We*2);S<=te;S++){let it=Ve(ht,S,wt);Y[it]!==r.water&&(Y[it]=0)}}}}function H(Y,ut,K,rt,pt,Dt,zt,ge){let Wt=ut*16,he=K*16;for(let st=0;st<16;st++)for(let et=0;et<16;et++){let mt=Wt+et,wt=he+st,ht=rt[(st+1)*pt+et+1],te=Dt[st*16+et];if(ht+1>=64||Math.hypot(mt-zt.x,wt-zt.z)<48)continue;let pe=Y[Ve(et,ht,st)],ue=Ve(et,ht+1,st);if(Y[ue])continue;let Qt=or(n+11,mt,wt),vt=or(n+13,mt,wt);pe===r.grass?Qt<.012&&o.length?Y[ue]=o[Math.floor(vt*o.length)]:Qt<(te==="plains"?.1:.05)&&r.tallgrass?Y[ue]=r.tallgrass:te==="forest"&&Qt<.08&&r.fern?Y[ue]=r.fern:te==="forest"&&Qt<.084&&r.mushR&&(Y[ue]=vt<.5?r.mushR:r.mushB):pe===r.sand&&te==="desert"&&ht>gi+1&&Qt<.008&&r.deadbush&&(Y[ue]=r.deadbush)}for(let st=2;st<14;st++)for(let et=2;et<14;et++){let mt=Wt+et,wt=he+st,ht=rt[(st+1)*pt+et+1],te=Dt[st*16+et],pe=Y[Ve(et,ht,st)];if(Math.abs(mt-zt.x)<7&&Math.abs(wt-zt.z)<7||ge.some(Ht=>Math.abs(mt-Ht.x)<Yi+2&&Math.abs(wt-Ht.z)<Yi+2))continue;let ue=or(n+7,mt,wt),Qt=or(n+9,mt,wt);if(te==="desert"&&pe===r.sand&&ht>gi+1&&ue<.008&&r.cactus){let Ht=1+Math.floor(Qt*3);for(let re=ht+1;re<=ht+Ht&&re<64;re++)Y[Ve(et,re,st)]=r.cactus;continue}if(te==="snow"&&pe===r.snow&&ue<.02){nt(Y,et,st,ht,5+Math.floor(Qt*3));continue}if(te==="snowfield"&&pe===r.snowb&&ue<.003){nt(Y,et,st,ht,4+Math.floor(Qt*2));continue}if(te==="bamboo"&&pe===r.grass&&r.bamboo&&ue<.07){for(let Ht=ht+1;Ht<=ht+4+Math.floor(Qt*5)&&Ht<64;Ht++){let re=Ve(et,Ht,st);if(Y[re]&&Y[re]!==r.tallgrass)break;Y[re]=r.bamboo}continue}let vt=te==="forest"?.035:te==="plains"?.003:0;pe===r.grass&&ue<vt&&Q(Y,et,st,ht,mt,wt,4+Math.floor(Qt*2))}}function Q(Y,ut,K,rt,pt,Dt,zt){let ge=rt+zt;if(!(ge+2>=64)){for(let Wt=ge-2;Wt<=ge+1;Wt++){let he=Wt>=ge?1:2;for(let st=-he;st<=he;st++)for(let et=-he;et<=he;et++){if(he===2&&Math.abs(et)===2&&Math.abs(st)===2&&li(n,pt+et,Wt,Dt+st)<.6)continue;let mt=Ve(ut+et,Wt,K+st);Y[mt]===r.air&&(Y[mt]=r.leaves)}}Y[Ve(ut,rt,K)]=r.dirt;for(let Wt=rt+1;Wt<=ge;Wt++)Y[Ve(ut,Wt,K)]=r.log}}function nt(Y,ut,K,rt,pt){let Dt=rt+pt;if(!(Dt+2>=64)){for(let zt=rt+2;zt<=Dt+1;zt++){let ge=Dt+1-zt,Wt=ge>=4?2:ge>=1?1:0;for(let he=-Wt;he<=Wt;he++)for(let st=-Wt;st<=Wt;st++){if(Wt===2&&Math.abs(st)+Math.abs(he)>3)continue;let et=Ve(ut+st,zt,K+he);Y[et]===r.air&&(Y[et]=r.sleaves)}}Y[Ve(ut,rt,K)]=r.dirt;for(let zt=rt+1;zt<=Dt;zt++)Y[Ve(ut,zt,K)]=r.slog}}{let Y=D();R=Y.x,L=Y.z}let $={height:x,baseHeight:m,biomeOf:O,climate:T,genChunk:C,findSpawn:D,SEA:gi},at=Sg(n,$,e);$.villages=at;let _t=e&&e.ruins?Ag(n,$,e):null;return $.ruins=_t,$}function id(n,t,e,i,s,r,o){let a=i/2,h=n-a,u=n+a,p=t,f=t+s,d=e-a,g=e+a,v=Math.floor(h),m=Math.floor(u-1e-6),_=Math.floor(p),x=Math.floor(f-1e-6),T=Math.floor(d),O=Math.floor(g-1e-6),R=!1;for(let L=_;L<=x;L++)for(let N=T;N<=O;N++)for(let D=v;D<=m;D++){let A=r(D,L,N);if(!A)continue;let C=A===!0?ow:A;for(let U of C){let H=D+U[0],Q=L+U[1],nt=N+U[2],$=D+U[3],at=L+U[4],_t=N+U[5];if(!($<=h+1e-6||H>=u-1e-6||at<=p+1e-6||Q>=f-1e-6||_t<=d+1e-6||nt>=g-1e-6)){if(!o)return!0;R=!0,o.push([H,Q,nt,$,at,_t])}}}return R}var ow=[[0,0,0,1,1,1]],Na=(n,t,e,i,s,r)=>id(n,t,e,i,s,r,null),Lg=(n,t,e=.6,i=1.8)=>!Na(n.x,n.y,n.z,e,i,t);function xu(n,t,e,i,s={}){let r=s.w||.6,o=s.h||1.8,a=!!s.canStep,h=r/2,u=!1,p=0,f=Math.max(Math.abs(t.x),Math.abs(t.y),Math.abs(t.z))*e,d=Math.max(1,Math.ceil(f/.3)),g=e/d,v=[];for(let m=0;m<d;m++){let _=t.y*g;_&&(v.length=0,id(n.x,n.y+_,n.z,r,o,i,v)?(_<0?(n.y=Math.max(...v.map(x=>x[4])),u=!0):n.y=Math.min(...v.map(x=>x[1]))-o,t.y=0):n.y+=_);for(let x of["x","z"]){let T=t[x]*g;if(!T)continue;let O={x:n.x,y:n.y,z:n.z};if(O[x]+=T,v.length=0,!id(O.x,O.y,O.z,r,o,i,v)){n[x]=O[x];continue}if(a&&(u||s.grounded)){let L=Math.max(...v.map(N=>N[4]));if(L-n.y>0&&L-n.y<=1.01&&!Na(O.x,L,O.z,r,o,i)&&!Na(n.x,L,n.z,r,o,i)){p+=L-n.y,n.y=L,n[x]=O[x];continue}}let R=x==="x"?0:2;n[x]=T>0?Math.min(...v.map(L=>L[R]))-h-1e-4:Math.max(...v.map(L=>L[R+3]))+h+1e-4,Na(n.x,n.y,n.z,r,o,i)&&(n[x]=O[x]-T),t[x]=0}}return!u&&t.y<=0&&Na(n.x,n.y-.02,n.z,r,o,i)&&(u=!0),{onGround:u,stepped:p}}function aw(n,t,e,i,s,r){let o=[n.x,n.y,n.z],a=[t.x,t.y,t.z],h=null;for(let u of r){let p=[e+u[0],i+u[1],s+u[2]],f=[e+u[3],i+u[4],s+u[5]],d=0,g=1/0,v=-1,m=!0;for(let _=0;_<3&&m;_++){if(Math.abs(a[_])<1e-12){(o[_]<p[_]||o[_]>f[_])&&(m=!1);continue}let x=(p[_]-o[_])/a[_],T=(f[_]-o[_])/a[_];x>T&&([x,T]=[T,x]),x>d&&(d=x,v=_),T<g&&(g=T),d>g&&(m=!1)}if(m&&(!h||d<h.t)){let _=[0,0,0];v>=0&&(_[v]=-Math.sign(a[v])),h={t:d,face:v>=0?_:null}}}return h}function wo(n,t,e,i,s,r){let o=Math.floor(n.x),a=Math.floor(n.y),h=Math.floor(n.z),u=Math.sign(t.x),p=Math.sign(t.y),f=Math.sign(t.z),d=u?Math.abs(1/t.x):1/0,g=p?Math.abs(1/t.y):1/0,v=f?Math.abs(1/t.z):1/0,m=u?(u>0?o+1-n.x:n.x-o)*d:1/0,_=p?(p>0?a+1-n.y:n.y-a)*g:1/0,x=f?(f>0?h+1-n.z:n.z-h)*v:1/0,T=[0,0,0],O=0;for(;O<=e;){let R=i(o,a,h);if(R&&s(R)){let L=r&&r(R);if(!L)return{x:o,y:a,z:h,n:R,face:T,dist:O};let N=aw(n,t,o,a,h,L);if(N&&N.t<=e)return{x:o,y:a,z:h,n:R,face:N.face||T,dist:N.t}}m<_&&m<x?(o+=u,O=m,m+=d,T=[-u,0,0]):_<x?(a+=p,O=_,_+=g,T=[0,-p,0]):(h+=f,O=x,x+=v,T=[0,0,-f])}return null}var cd={};pi(cd,{ACC:()=>Ug,BOOST:()=>sd,BRAKE:()=>Fg,CONN:()=>ji,DECAY:()=>Og,DIR:()=>ka,FRIC:()=>kg,MAX:()=>Ua,OPP:()=>Eo,SLOPE_G:()=>rd,UP:()=>gs,blockId:()=>Fa,connect:()=>vu,isStraight:()=>od,linked:()=>zg,mount:()=>ad,next:()=>Oa,pos:()=>bu,shapeOf:()=>Ao,step:()=>ld});var ji={ns:["n","s"],ew:["e","w"],ne:["n","e"],nw:["n","w"],se:["s","e"],sw:["s","w"],asc_n:["n","s"],asc_s:["s","n"],asc_e:["e","w"],asc_w:["w","e"]},gs={asc_n:"n",asc_s:"s",asc_e:"e",asc_w:"w"},ka={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]},Eo={n:"s",s:"n",e:"w",w:"e"},lw=["ns","ew","ne","nw","se","sw"],Dg={n:[.5,0],s:[.5,1],e:[1,.5],w:[0,.5]},Ug=3,Ua=6,sd=11,kg=.8,Fg=6,Og=1.5,rd=2.5,od=n=>n==="ns"||n==="ew"||!!gs[n],Fa=(n,t)=>(n?"powered_rail":"rail")+(t==="ns"?"":"_"+t),_u=(n,t)=>ji[n].find(e=>e!==t);function Ao(n,t){return!t||n===t?n==="n"||n==="s"?"ns":"ew":lw.find(e=>ji[e].includes(n)&&ji[e].includes(t))||null}function Oa(n,t,e,i,s,r){let[o,a]=ka[s];for(let h of gs[r]===s?[1]:[0,-1]){let u=n(t+o,e+h,i+a);if(u&&ji[u.shape].includes(Eo[s])&&gs[u.shape]===Eo[s]==(h===-1))return{x:t+o,y:e+h,z:i+a,r:u}}return null}function zg(n,t,e,i){let s=n(t,e,i);return s?ji[s.shape].filter(r=>Oa(n,t,e,i,r,s.shape)):[]}function Ng(n){let t=n.filter(e=>e.dy===1);if(t.length>1)return null;if(t.length){let e=t[0].d,i=n.find(s=>s!==t[0]);return!i||i.d===Eo[e]?"asc_"+e:null}return n.length===2?Ao(n[0].d,n[1].d):Ao(n[0].d)}function vu(n,t,e,i,s,r="n"){let o=[];for(let u of["n","e","s","w"]){let[p,f]=ka[u],d=Eo[u];for(let g of[0,1,-1]){let v=t+p,m=e+g,_=i+f,x=n(v,m,_);if(!x)continue;if(ji[x.shape].includes(d)&&gs[x.shape]===d==(g===-1)){o.push({d:u,dy:g,pri:0});break}let T=zg(n,v,m,_);if(T.length>=2)continue;let O=null;if(g===-1?O=!T.length||T[0]===u?"asc_"+d:null:gs[x.shape]&&T.includes(gs[x.shape])||(O=T.length?Ao(T[0],d):Ao(d)),O&&(!x.powered||od(O))){o.push({d:u,dy:g,pri:1,ns:O,at:[v,m,_]});break}}}o.sort((u,p)=>u.pri-p.pri);let a=[];for(let u of o){if(a.length===2)break;let p=Ng(a.concat([u]));!p||s&&!od(p)||a.push(u)}return{shape:a.length?Ng(a):Ao(r),updates:a.filter(u=>u.pri===1).map(u=>[u.at[0],u.at[1],u.at[2],u.ns])}}function ad(n,t,e,i,s,r,o=()=>!1){let a=ji[n],h=p=>ka[p][0]*s+ka[p][1]*r+(o(p)?.01:0),u=h(a[0])>=h(a[1])?a[0]:a[1];return{x:t,y:e,z:i,shape:n,from:u===a[0]?a[1]:a[0],s:.5,v:0,lastIn:0}}function ld(n,t,e,i){let s=i(n.x,n.y,n.z);if(!s)return n.v=0,n;for(n.shape=s.shape,ji[s.shape].includes(n.from)||(n.from=ji[s.shape][0]),e<-.1&&n.lastIn>=-.1&&n.v===0&&(n.from=_u(s.shape,n.from),n.s=1-n.s),n.lastIn=e,s.powered&&(n.v=Math.max(n.v,sd)),e>.1?n.v<Ua&&(n.v=Math.min(Ua,n.v+Ug*t)):e<-.1?n.v=Math.max(0,n.v-Fg*t):n.v=Math.max(0,n.v-kg*t),n.v>Ua&&!s.powered&&(n.v=Math.max(Ua,n.v-Og*t)),gs[s.shape]&&(n.v+=(_u(s.shape,n.from)===gs[s.shape]?-rd:rd)*t,n.v<0&&(n.from=_u(s.shape,n.from),n.s=1-n.s,n.v=-n.v)),n.s+=n.v*t;n.s>=1;){let r=_u(s.shape,n.from),o=Oa(i,n.x,n.y,n.z,r,s.shape);if(o)n.x=o.x,n.y=o.y,n.z=o.z,n.from=Eo[r],n.s-=1,s=o.r,n.shape=s.shape,s.powered&&(n.v=Math.max(n.v,sd));else{n.s=1,n.v=0;break}}return n}function bu(n){let t=ji[n.shape],e=t.includes(n.from)?n.from:t[0],i=t[0]===e?t[1]:t[0],s=Dg[e],r=Dg[i],o=[.5,.5],a=Math.max(0,Math.min(1,n.s)),[h,u,p]=a<.5?[s,o,a*2]:[o,r,a*2-1],f=h[0]+(u[0]-h[0])*p,d=h[1]+(u[1]-h[1])*p,g=gs[n.shape],v=g?g==="n"?1-d:g==="s"?d:g==="e"?f:1-f:0,m=g?i===g?1:-1:0;return{x:n.x+f,y:n.y+v,z:n.z+d,yaw:Math.atan2(-(u[0]-h[0]),-(u[1]-h[1])),pitch:Math.atan2(m,1)*(g?1:0)}}var pd={};pi(pd,{WINDOW:()=>cw,create:()=>ud,reel:()=>fd,roll:()=>dd,tick:()=>hd});var cw=1.3,Bg=n=>3+n()*6;function ud(n=Math.random){return{phase:"wait",t:0,biteAt:Bg(n),rnd:n}}function hd(n,t){return n.t+=t,n.phase==="wait"&&n.t>=n.biteAt?(n.phase="bite",n.t=0,"bite"):n.phase==="bite"&&n.t>1.3?(n.phase="wait",n.t=0,n.biteAt=Bg(n.rnd),"escape"):null}var fd=n=>n&&n.phase==="bite"?"catch":"early";function dd(n,t=Math.random){let e=n.reduce((s,r)=>s+r.w,0),i=t()*e;for(let s of n)if(i-=s.w,i<0)return s;return n[n.length-1]}function Vg(n){return{stats:Object.assign({},n&&n.stats),done:Object.assign({},n&&n.done)}}function Hg(n,t,e=1){n.stats[t]=(n.stats[t]||0)+e}function Gg(n,t,e=Date.now()){let i=[];for(let s of t)!n.done[s.id]&&(n.stats[s.stat]||0)>=s.need&&(n.done[s.id]=e,i.push(s));return i}var Wg=(n,t)=>Math.min(t.need,n.stats[t.stat]||0);function Xg(n,t,e,i,s=5){let r=0;for(let o of n)Math.abs(o[0]-t)<=s&&Math.abs(o[1]-e)<=s&&Math.abs(o[2]-i)<=s&&r++;return r}function qg(n){let t=new Uint8Array(256);for(let e=0;e<16;e++)for(let i=0;i<16;i++){let s=0;for(let r=63;r>=0;r--){let o=n[Ve(i,r,e)];if(o){s=o;break}}t[e*16+i]=s}return t}var $g=n=>btoa(String.fromCharCode.apply(null,n)),Yg=n=>Uint8Array.from(atob(n),t=>t.charCodeAt(0));var hw=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],Mu=class{constructor(t,e){this.reg=t,this.tops=new Map,this.tiles=new Map,this.portals=new Map,this.dirty=!1,this.rgb=[];for(let i of t.blocks)this.rgb[i.n]=hw(i.colors.top);if(e&&e.tops)for(let i in e.tops)try{this.tops.set(i,Yg(e.tops[i]))}catch{}if(e&&Array.isArray(e.portals))for(let i of e.portals)this.portals.set(i.x+","+i.z,i)}scan(t,e,i=4){let s=0;for(let[r,o]of t.chunks){if(s>=i)break;if(!o.vox||this.tops.has(r)&&!(e&&e.has(r)))continue;e&&e.delete(r);let a=qg(o.vox);this.tops.set(r,a),this.tiles.delete(r),this.dirty=!0,s++;let[h,u]=vg(r);for(let[p,f]of[...this.portals])Math.floor(f.x/16)===h&&Math.floor(f.z/16)===u&&this.portals.delete(p);for(let p=0;p<256;p++){let f=this.reg.get(a[p]);if(f&&(f.interact==="portal"||f.interact==="shadow_portal")){let d=h*16+p%16,g=u*16+Math.floor(p/16);this.portals.set(d+","+g,{x:d,z:g,name:f.name_zh})}}}}tile(t){let e=this.tiles.get(t);if(e)return e;let i=this.tops.get(t);if(!i)return null;e=document.createElement("canvas"),e.width=e.height=16;let s=e.getContext("2d"),r=s.createImageData(16,16);for(let o=0;o<256;o++){let a=this.rgb[i[o]]||[239,235,221],h=o*4,u=.95+(o*2654435761>>>28)/16*.1;r.data[h]=a[0]*u,r.data[h+1]=a[1]*u,r.data[h+2]=a[2]*u,r.data[h+3]=i[o]?255:0}return s.putImageData(r,0,0),this.tiles.set(t,e),e}draw(t,e,i,s,r,o){t.imageSmoothingEnabled=!1;let a=e-r/2/s,h=i-o/2/s,u=e+r/2/s,p=i+o/2/s;for(let f=Math.floor(h/16);f<=Math.floor(p/16);f++)for(let d=Math.floor(a/16);d<=Math.floor(u/16);d++){let g=this.tile(ms(d,f));g&&t.drawImage(g,Math.round((d*16-a)*s),Math.round((f*16-h)*s),Math.ceil(16*s),Math.ceil(16*s))}return{x0:a,z0:h}}explored(t,e){return this.tops.has(ms(Math.floor(t/16),Math.floor(e/16)))}serialize(){let t={};for(let[e,i]of this.tops)t[e]=$g(i);return this.dirty=!1,{tops:t,portals:[...this.portals.values()]}}};function md(n,t,e,i,s,r){let o=Math.atan2(-Math.cos(i),-Math.sin(i));n.save(),n.translate(t,e),n.rotate(o),n.fillStyle=r,n.strokeStyle="#EFEBDD",n.lineWidth=2,n.beginPath(),n.moveTo(s,0),n.lineTo(-s*.7,s*.65),n.lineTo(-s*.35,0),n.lineTo(-s*.7,-s*.65),n.closePath(),n.stroke(),n.fill(),n.restore()}var xd={};pi(xd,{ARENA_R:()=>za,H0:()=>Zi,LAIR:()=>Ji,findFrame:()=>yd,makeShadowTerrain:()=>gd});var Zi=22,Ji={x:0,z:40},za=14;function gd(n,t){let e=f=>t.num(f),i={stone:e("shadow_stone"),moss:e("shadow_moss"),vein:e("shadow_vein"),ore:e("dark_crystal_ore"),bedrock:e("bedrock"),frame:e("dark_crystal"),portal:e("shadow_portal"),bricks:e("shadow_bricks")},s=$i(n+11),r=$i(n+23),o=(f,d)=>f<d?1:f<d+8?1-(f-d)/8:0;function a(f,d){let g=Zi+Ls(s,f/64,d/64,3)*10,v=Math.max(o(Math.hypot(f-.5,d-.5),9),o(Math.hypot(f-Ji.x,d-Ji.z),za+2));return g=g*(1-v)+Zi*v,Math.max(6,Math.min(54,Math.round(g)))}let h=new Set;for(let f=0;f<8;f++)h.add(Math.round(Ji.x+Math.cos(f*Math.PI/4)*za)+","+Math.round(Ji.z+Math.sin(f*Math.PI/4)*za));function u(f,d){let g=new Uint8Array(16384),v=f*16,m=d*16;for(let _=0;_<16;_++)for(let x=0;x<16;x++){let T=v+x,O=m+_,R=a(T,O),L=Math.hypot(T-.5,O-.5),N=Math.hypot(T-Ji.x,O-Ji.z);for(let D=0;D<=R;D++){let A=D===0?i.bedrock:D===R?i.moss:i.stone;if(A===i.stone){let C=li(n,T,D,O);D<16&&C<.014?A=i.ore:C>.995&&(A=i.vein)}g[Ve(x,D,_)]=A}if(L>6&&Math.abs(r(T/30,O/30))<.035&&(g[Ve(x,R,_)]=i.vein),N<za-1&&(g[Ve(x,R,_)]=(Math.floor(T)+Math.floor(O))%2?i.bricks:i.stone),h.has(T+","+O)){for(let D=R+1;D<=R+4;D++)g[Ve(x,D,_)]=i.bricks;g[Ve(x,R+5,_)]=i.vein}if(O===0&&T>=-1&&T<=2)for(let D=Zi+1;D<=Zi+5;D++){let A=T>=0&&T<=1&&D>=Zi+2&&D<=Zi+4;g[Ve(x,D,_)]=A?i.portal:i.frame}}return g}let p={x:1,y:Zi+1,z:2.5,stele:{x:1,y:Zi+1,z:10}};return{height:a,baseHeight:a,biomeOf:()=>"shadow",climate:()=>({t:0,u:0}),genChunk:u,findSpawn:()=>p,SEA:0,villages:{around:()=>[],chunk:()=>[]}}}function yd(n,t,e,i,s,r=o=>o===0){for(let o of[[1,0],[0,1]])for(let a=-2;a<=1;a++)for(let h=-4;h<=1;h++){let u=t+o[0]*a,p=i+o[1]*a,f=e+h,d=(m,_)=>[u+o[0]*m,f+_,p+o[1]*m],g=[];for(let m=0;m<2;m++)for(let _=0;_<3;_++)g.push(d(m,_));if(!g.every(m=>r(n(m[0],m[1],m[2]))))continue;let v=[];for(let m=0;m<3;m++)v.push(d(-1,m),d(2,m));for(let m=0;m<2;m++)v.push(d(m,-1),d(m,3));if(v.every(m=>n(m[0],m[1],m[2])===s)&&v.some(m=>m[0]===t&&m[1]===e&&m[2]===i))return g}return null}var Va={};pi(Va,{HOTBAR:()=>_d,SIZE:()=>Su,add:()=>vn,canAdd:()=>Cr,count:()=>ci,craft:()=>bd,craftable:()=>Au,createInventory:()=>Rr,deserialize:()=>wu,moveBetween:()=>Md,moveSlot:()=>vd,remove:()=>Ds,serialize:()=>Ba,takeFromSlot:()=>ui});var Su=36,_d=9;function Rr(n=36){return{slots:new Array(n).fill(null)}}function vn(n,t,e,i=()=>64){let s=i(t);for(let r=0;r<n.slots.length&&e>0;r++){let o=n.slots[r];if(o&&o.id===t&&o.count<s){let a=Math.min(e,s-o.count);o.count+=a,e-=a}}for(let r=0;r<n.slots.length&&e>0;r++)if(!n.slots[r]){let o=Math.min(e,s);n.slots[r]={id:t,count:o},e-=o}return e}function ci(n,t){return n.slots.reduce((e,i)=>e+(i&&i.id===t?i.count:0),0)}function Ds(n,t,e){if(ci(n,t)<e)return!1;for(let i=n.slots.length-1;i>=0&&e>0;i--){let s=n.slots[i];if(s&&s.id===t){let r=Math.min(e,s.count);s.count-=r,e-=r,s.count||(n.slots[i]=null)}}return!0}function ui(n,t,e=1){let i=n.slots[t];if(!i||i.count<e)return null;i.count-=e;let s=i.id;return i.count||(n.slots[t]=null),s}function vd(n,t,e,i=()=>64){if(t===e)return;let s=n.slots[t],r=n.slots[e];if(s&&r&&s.id===r.id){let o=Math.min(s.count,i(s.id)-r.count);r.count+=o,s.count-=o,s.count||(n.slots[t]=null);return}n.slots[t]=r,n.slots[e]=s}function Cr(n,t,e,i=()=>64){let s={slots:n.slots.map(r=>r&&{...r})};return vn(s,t,e,i)===0}var Ba=n=>n.slots.map(t=>t?Number.isFinite(t.dur)?[t.id,t.count,t.dur]:[t.id,t.count]:0);function wu(n,t=36){let e=Rr(t);return(n||[]).slice(0,t).forEach((i,s)=>{Array.isArray(i)&&typeof i[0]=="string"&&i[1]>0&&(e.slots[s]={id:i[0],count:i[1]|0},Number.isFinite(i[2])&&(e.slots[s].dur=i[2]))}),e}function Au(n,t,e={}){if(t.blueprint&&!(e.owned&&e.owned.has(t.blueprint)))return{ok:!1,reason:"blueprint"};if(t.needs&&!(e.near&&e.near.has(t.needs)))return{ok:!1,reason:"needs"};for(let i in t.in)if(ci(n,i)<t.in[i])return{ok:!1,reason:"materials"};return{ok:!0}}function bd(n,t,e=()=>64,i){let s=Au(n,t,i||{near:new Set([t.needs]),owned:new Set([t.blueprint])});if(!s.ok)return s;let r=n.slots.map(o=>o&&{...o});for(let o in t.in)Ds(n,o,t.in[o]);return vn(n,t.out.id,t.out.count,e)>0?(n.slots=r,{ok:!1,reason:"full"}):{ok:!0}}function Md(n,t,e,i,s=()=>64){let r=n.slots[t],o=e.slots[i];if(r&&o&&r.id===o.id){let a=Math.min(r.count,s(r.id)-o.count);o.count+=a,r.count-=a,r.count||(n.slots[t]=null);return}n.slots[t]=o,e.slots[i]=r}function fw(n=0){return{coins:n|0,earned:0,spent:0,owned:[]}}var To=(n,t)=>n.owned.includes(t),jg=(n,t)=>n?t?2:1:0;function hi(n,t){return t=Math.max(0,t|0),n.coins+=t,n.earned+=t,n.coins}function Ir(n,t){return t=Math.max(0,t|0),n.coins<t?!1:(n.coins-=t,n.spent+=t,!0)}function Zg(n){return n.blocks.concat(n.items).filter(t=>t&&t.buy).map(t=>({id:t.id,name_zh:t.name_zh,qty:t.buy.qty||1,price:t.buy.price|0,locked:t.buy.locked||null})).concat((n.blueprints||[]).map(t=>({id:t.id,name_zh:t.name_zh,qty:1,price:t.price|0,locked:t.locked||null,blueprint:!0,desc:t.desc||""})))}function Jg(n,t,e,i=()=>64){return e?e.locked?{ok:!1,reason:"locked"}:e.blueprint&&To(n,e.id)?{ok:!1,reason:"owned"}:n.coins<e.price?{ok:!1,reason:"coins"}:e.blueprint?(Ir(n,e.price),n.owned.push(e.id),{ok:!0}):Cr(t,e.id,e.qty,i)?(Ir(n,e.price),vn(t,e.id,e.qty,i),{ok:!0}):{ok:!1,reason:"full"}:{ok:!1,reason:"missing"}}var Kg=n=>({coins:n.coins,earned:n.earned,spent:n.spent,owned:n.owned.slice()});function Qg(n){let t=fw(n&&n.coins);return n&&(t.earned=n.earned|0,t.spent=n.spent|0,t.owned=Array.isArray(n.owned)?n.owned.slice():[]),t}function ey(n){let t=()=>n&&n.KidsAuth,e=()=>n&&n.KidsCoins;return{loggedIn:()=>{try{return!!(t()&&t().isLoggedIn())}catch{return!1}},ready(){let i=e();return this.loggedIn()&&!!i&&typeof i.balance=="function"&&typeof i.spend=="function"},balance:()=>{try{let i=e().balance();return typeof i=="number"?i:null}catch{return null}},spend:(i,s)=>e().spend({amount:i,item:s}),report:i=>{try{e().report&&e().report(i)}catch{}}}}function ny(n,{mode:t="local",member:e=null}={}){return t==="member"&&e&&e.ready()?{source:"member",balance:()=>e.balance()??0,earn:(s,r)=>(e.report({type:"game",item:r||"hero-world",correct:s,total:s}),e.balance()),canSpend:s=>(e.balance()??0)>=s,spend:async(s,r)=>{try{let o=await e.spend(s,r);return o&&o.ok?{ok:!0}:{ok:!1,reason:o&&o.reason||"coins"}}catch{return{ok:!1,reason:"offline"}}}}:{source:"local",balance:()=>n.coins,earn:s=>hi(n,s),canSpend:s=>n.coins>=s,spend:async s=>Ir(n,s)?{ok:!0}:{ok:!1,reason:"coins"}}}function iy(){let n=()=>{};return{online:!1,join:()=>Promise.resolve({ok:!1,reason:"offline"}),leave:n,sendState:n,sendBlock:n,sendEmote:n,on:n}}var Rd={};pi(Rd,{createStory:()=>Sd,currentMain:()=>Ad,dailyPicks:()=>sy,dailyProgress:()=>Td,restartTutorial:()=>wd,skipTutorial:()=>Eu,tick:()=>Ed});function Sd(n){return n=n||{},{tut:n.tut||{step:0,base:null,done:!1},main:n.main|0,daily:n.daily||null}}function sy(n,t,e=3){let i=2166136261;for(let o of String(t))i=Math.imul(i^o.charCodeAt(0),16777619)>>>0;let s=n.map((o,a)=>a),r=[];for(;r.length<Math.min(e,n.length);)i=Math.imul(i^i>>>13,2654435761)>>>0,r.push(s.splice(i%s.length,1)[0]);return r.map(o=>n[o].id)}var wd=n=>{n.tut={step:0,base:null,done:!1}},Eu=(n,t)=>{n.tut={step:t.tutorial.length,base:null,done:!0}},Ad=(n,t)=>t.main[n.main]||null;function Ed(n,t,e,i){let s=[];if(!n.tut.done){let r=t.tutorial[n.tut.step];r?(n.tut.base==null&&(n.tut.base=e(r.stat)),e(r.stat)-n.tut.base>=r.need&&(s.push({kind:"tut",q:r}),n.tut.step++,n.tut.base=null,n.tut.step>=t.tutorial.length&&(n.tut.done=!0))):n.tut.done=!0}for(;n.main<t.main.length&&e(t.main[n.main].stat)>=t.main[n.main].need;)s.push({kind:"main",q:t.main[n.main]}),n.main++;if(!n.daily||n.daily.date!==i){let r=sy(t.daily,i);n.daily={date:i,picks:r,base:Object.fromEntries(r.map(o=>{let a=t.daily.find(h=>h.id===o);return[o,e(a.stat)]})),done:[]}}for(let r of n.daily.picks){if(n.daily.done.includes(r))continue;let o=t.daily.find(a=>a.id===r);o&&e(o.stat)-n.daily.base[r]>=o.need&&(n.daily.done.push(r),s.push({kind:"daily",q:o}))}return s}var Td=(n,t,e,i)=>{let s=t.daily.find(r=>r.id===i);return Math.min(s.need,Math.max(0,e(s.stat)-(n.daily&&n.daily.base[i]||0)))};var Ga=[{name_zh:"\u55AE\u5B57",modules:["words"],types:["zh2en","en2zh","zh2en-type"]},{name_zh:"\u55AE\u5B57\uFF0B\u6587\u6CD5",modules:["words","grammar"],types:["grammar-fill","zh2en-type","en2zh"]},{name_zh:"\u53E5\u578B\uFF0B\u7247\u8A9E",modules:["words","grammar","patterns","phrases"],types:["pattern-choose","phrase-fill","grammar-fill","zh2en-type"]}],Ha=100,ry={choice:25,typed:40},mw=5,Cd=100;function oy(){return{phase:0,hp:Ha,retry:[],done:!1}}function ay(n,t,e,i){if(n.done)return{done:!0};if(!t)return n.hp=Math.min(Ha,n.hp+mw),i&&!n.retry.includes(i)&&n.retry.push(i),{ok:!1};i&&(n.retry=n.retry.filter(r=>r!==i));let s=e?ry.typed:ry.choice;return n.hp-=s,n.hp>0?{ok:!0,dmg:s}:n.phase<Ga.length-1?(n.phase++,n.hp=Ha,{ok:!0,dmg:s,phaseUp:n.phase}):(n.hp=0,n.done=!0,{ok:!0,dmg:s,done:!0})}var Id=[{body:"#4A3A6B",belly:"#9C8AC8",wing:"#6B5A95"},{body:"#7A2E3A",belly:"#E09A7F",wing:"#A04A55"},{body:"#2E4A7A",belly:"#9CC4E8",wing:"#4A6EA8"}];function yw(){let n=document.createElement("canvas");n.width=128,n.height=80;let t=n.getContext("2d");for(let i of[34,94])t.fillStyle="#EFEBDD",t.beginPath(),t.ellipse(i,36,22,24,0,0,7),t.fill(),t.fillStyle="#151714",t.beginPath(),t.arc(i+4,40,10,0,7),t.fill(),t.fillStyle="#EFEBDD",t.beginPath(),t.arc(i+8,35,3,0,7),t.fill();t.strokeStyle="#151714",t.lineWidth=4,t.beginPath(),t.arc(64,60,10,.2,Math.PI-.2),t.stroke();let e=new oi(n);return e.colorSpace=Sn,e}function ly(){let n=new wn,t=[],e=(a,h)=>{let u=new Gn({color:a});return u.userData.base=new Pe(a),u.userData.role=h,t.push(u),u},i=(a,h,u,p,f,d,g,v,m=n)=>{let _=new $e(new ln(a,h,u),e(p,f));return _.position.set(d,g,v),m.add(_),_},s=Id[0];i(2,1.4,2.8,s.body,"body",0,1.3,.2),i(1.6,.2,2.2,s.belly,"belly",0,.62,.2),i(.8,.8,1.2,s.body,"body",0,2,-1.4),i(1.3,1,1.3,s.body,"body",0,2.5,-2.2),i(.9,.4,.5,s.belly,"belly",0,2.2,-2.95);let r=new $e(new ln(1.15,.72,.02),new Gn({map:yw(),transparent:!0}));r.position.set(0,2.62,-2.87),n.add(r);for(let a of[-1,1])i(.16,.42,.16,"#E0352B","accent",a*.42,3.18,-2.1),i(.4,.7,.4,s.wing,"wing",a*.7,.35,-.6),i(.4,.7,.4,s.wing,"wing",a*.7,.35,1);for(let a=0;a<3;a++)i(.22,.3,.3,"#E0352B","accent",0,2.12,-.6+a*.8);i(.7,.6,1.2,s.body,"body",0,1.1,2.1),i(.45,.4,1,s.body,"body",0,.95,3.1),i(.6,.12,.6,"#E0352B","accent",0,.95,3.75);let o=[-1,1].map(a=>{let h=new wn;return h.position.set(a*1,1.9,.2),n.add(h),i(2.4,.14,1.6,s.wing,"wing",a*1.2,0,0,h).rotation.x=-.55,i(2.4,.16,.16,"#E0352B","accent",a*1.2,.44,-.68,h),h});return n.userData={wings:o,mats:t,hitT:0},n.scale.setScalar(1.15),n}function cy(n,t,e,i=.9){let s=n.userData;s.hitT=Math.max(0,s.hitT-e),s.wings[0].rotation.z=.25+Math.sin(t*3)*.45,s.wings[1].rotation.z=-s.wings[0].rotation.z,n.scale.setScalar(1.15*(1+s.hitT*.3));for(let r of s.mats)r.color.copy(r.userData.base).multiplyScalar(s.hitT>0?1.4:i)}function uy(n,t){let e=Id[Math.min(Id.length-1,t)];for(let i of n.userData.mats)e[i.userData.role]&&i.userData.base.set(e[i.userData.role])}function xw(){return new Map}function hy(n,t,e,i){let s=n.get(t);s||(s=new Map,n.set(t,s)),s.set(e,i)}function Pd(n){let t=new Array(n.size*2),e=0;for(let[i,s]of n)t[e++]=i,t[e++]=s;return t}function _w(n){let t=new Map;for(let e=0;e+1<(n||[]).length;e+=2)t.set(n[e]|0,n[e+1]|0);return t}function fy(n){let t=xw();for(let e in n||{})t.set(e,_w(n[e]));return t}var Tu=16;var lR=18;var Ns=32;function dy(n){let t=n>>>0||7;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Rn=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],kt=(n,t=1,e=1)=>`rgba(${Math.round(Math.min(255,n[0]*t))},${Math.round(Math.min(255,n[1]*t))},${Math.round(Math.min(255,n[2]*t))},${e})`;function vw(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}function xe(n,t){n.beginPath(),n.moveTo(t[0][0],t[0][1]);for(let e=1;e<t.length;e++)n.lineTo(t[e][0],t[e][1]);n.closePath(),n.fill()}function ys(n,t,e,i,s){let r=3+Math.floor(t()*2),o=[];for(let a=0;a<r;a++){let h=a/r*Math.PI*2+t()*.8;o.push([e+Math.cos(h)*s*(.6+t()*.5),i+Math.sin(h)*s*(.6+t()*.5)])}xe(n,o)}var bw=new Set(["flower","tallgrass","fern","deadbush","mushroom","ladder","door_open","wheat","rail","scaffold"]);function Mw(n,t){let e=Rn(t.color),i=dy(vw(t.block+t.face)),s=Ns;if(bw.has(t.pattern)){Sw(n,t,e,i,s);return}let r=1;t.pattern==="stained"?r=.5:t.pattern==="glass"?r=.22:t.pattern==="water"?r=.72:t.pattern==="ice"&&(r=.78),n.fillStyle=kt(e,1,r),n.fillRect(0,0,s,s);let o=t.pattern,a=t.accent?Rn(t.accent):null;if(o==="grass"&&t.face==="top"){n.fillStyle=kt(e,1.12);for(let f=0;f<4;f++)ys(n,i,i()*s,i()*s,5+i()*4)}if(o==="snow"&&t.face==="top"){n.fillStyle=kt(e,.96);for(let f=0;f<4;f++)ys(n,i,i()*s,i()*s,4+i()*4)}if((o==="grass"||o==="snow")&&t.face==="side"){let f=Rn(t.top);n.fillStyle=kt(f);let d=[[0,0],[s,0]];for(let g=s;g>=0;g-=4)d.push([g,8+Math.round(i()*5)]);xe(n,d)}if(o==="stone"||o==="bedrock")for(let f=0;f<5;f++)n.fillStyle=kt(e,i()<.5?.9:1.08),ys(n,i,i()*s,i()*s,4+i()*6);if(o==="ore"){for(let f=0;f<4;f++)n.fillStyle=kt(e,.92),ys(n,i,i()*s,i()*s,5);n.fillStyle=kt(a);for(let f=0;f<5;f++)ys(n,i,5+i()*(s-10),5+i()*(s-10),2.5+i()*2.5)}if(o==="sand")for(let f=0;f<26;f++)n.fillStyle=kt(e,i()<.5?.92:1.05),n.fillRect(Math.floor(i()*s),Math.floor(i()*s),2,2);if(o==="log"&&t.face==="side")for(let f=3;f<s;f+=7)n.fillStyle=kt(e,.82),n.fillRect(f,0,2,s);if(o==="log"&&t.face!=="side"&&(n.fillStyle=kt(e,.85),n.fillRect(6,6,s-12,s-12),n.fillStyle=kt(e,1.05),n.fillRect(11,11,s-22,s-22)),o==="leaves")for(let f=0;f<9;f++)n.fillStyle=kt(e,i()<.5?.78:1.15),ys(n,i,i()*s,i()*s,3+i()*4);if(o==="planks"||o==="table"&&t.face==="bottom"){for(let f=7;f<s;f+=8)n.fillStyle=kt(e,.78),n.fillRect(0,f,s,1);n.fillStyle=kt(e,.85),n.fillRect(12,0,1,7),n.fillRect(22,8,1,7),n.fillRect(6,16,1,7),n.fillRect(18,24,1,8)}if(o==="table"&&t.face==="top"&&(n.fillStyle=kt(e,.8),n.fillRect(s/2-1,3,2,s-6),n.fillRect(3,s/2-1,s-6,2)),o==="table"&&t.face==="side"&&(n.fillStyle=kt(e,.7),n.fillRect(6,10,7,14),n.fillStyle=kt([185,182,174]),xe(n,[[18,10],[27,12],[25,15],[19,14]]),n.fillStyle=kt(e,.6),n.fillRect(21,14,2,10)),o==="glass"&&(n.fillStyle="rgba(255,255,255,0.45)",xe(n,[[6,24],[9,24],[24,9],[24,6]])),o==="water"){n.fillStyle=kt(e,1.18,.72);for(let f=6;f<s;f+=10)n.fillRect(4+Math.floor(i()*10),f,10,2)}if(o==="gold"&&(n.fillStyle=kt(e,1.15),xe(n,[[0,0],[s,0],[0,s]]),n.fillStyle=kt(e,.9),xe(n,[[s,s],[s,8],[8,s]])),o==="lamp"&&(t.face==="side"?(n.fillStyle=kt(Rn("#F3E3B5")),n.fillRect(7,6,s-14,s-12),n.fillStyle=kt(e,.85),n.fillRect(0,0,s,3),n.fillRect(0,s-3,s,3)):t.face==="top"&&(n.fillStyle=kt(e,1.05),n.fillRect(8,8,s-16,s-16))),o==="torch"&&(n.clearRect(0,0,s,s),t.face==="side"?(n.fillStyle=kt(Rn("#8C6640")),n.fillRect(13,0,6,s),n.fillStyle=kt(Rn("#F2C46B")),n.fillRect(13,0,6,8),n.fillStyle=kt(a),n.fillRect(14,0,4,4)):(n.fillStyle=kt(Rn(t.face==="top"?"#F2C46B":"#8C6640")),n.fillRect(12,12,8,8))),o==="bed"&&(t.face==="top"?(n.fillStyle=kt(a),n.fillRect(0,0,s,10),n.fillStyle=kt(e,.85),n.fillRect(0,10,s,3)):t.face==="side"&&(n.fillStyle=kt(Rn("#E0352B")),n.fillRect(0,0,s,14),n.fillStyle=kt(a),n.fillRect(0,0,9,14))),o==="wool")for(let f=0;f<7;f++)n.fillStyle=kt(e,i()<.5?.94:1.04),ys(n,i,i()*s,i()*s,4+i()*4);if(o==="portal"&&(n.fillStyle=kt(a),n.fillRect(5,5,s-10,s-10),n.fillStyle=kt(a,1.3),xe(n,[[s/2,8],[s-9,s/2],[s/2,s-8],[9,s/2]]),n.fillStyle=kt(Rn("#EFEBDD"),1,.8),xe(n,[[s/2,12],[s-13,s/2],[s/2,s-12],[13,s/2]]),n.fillStyle=kt(a),n.fillRect(s/2-3,s/2-3,6,6)),o==="sandstone")for(let f=8;f<s;f+=9)n.fillStyle=kt(e,.9),n.fillRect(0,f,s,2);if(o==="cactus")if(t.face==="side"){for(let f=4;f<s;f+=8)n.fillStyle=kt(e,.82),n.fillRect(f,0,2,s);n.fillStyle=kt(Rn("#EFEBDD"),1,.7);for(let f=0;f<6;f++)n.fillRect(Math.floor(i()*s),Math.floor(i()*s),2,2)}else n.fillStyle=kt(e,.85),n.fillRect(6,6,s-12,s-12);if(o==="bamboo")if(t.face==="side"){n.fillStyle=kt(e,.8),n.fillRect(0,0,5,s),n.fillRect(s-5,0,5,s),n.fillStyle=kt(e,1.25);for(let f of[9,24])n.fillRect(0,f,s,3)}else n.fillStyle=kt(e,1.2),n.fillRect(8,8,s-16,s-16);if(o==="snowblock")for(let f=0;f<5;f++)n.fillStyle=kt(e,i()<.5?.94:1.03),ys(n,i,i()*s,i()*s,4+i()*5);if(o==="ice"&&(n.fillStyle="rgba(255,255,255,0.4)",xe(n,[[4,22],[8,22],[22,6],[18,6]])),o==="stained"&&(n.fillStyle="rgba(255,255,255,0.35)",xe(n,[[6,24],[9,24],[24,9],[24,6]])),o==="paper"&&(n.fillStyle=kt(e,1.1),xe(n,[[0,0],[s,0],[0,s*.7]]),n.fillStyle=kt(e,.92),xe(n,[[s,s],[s*.45,s],[s,s*.4]])),o==="stonebricks"||o==="mossy"&&t.block.includes("bricks")||o==="cracked"){n.fillStyle=kt(e,.78);for(let f=0;f<s;f+=8){n.fillRect(0,f+7,s,1);let d=f/8%2?0:8;for(let g=d;g<s;g+=16)n.fillRect(g,f,1,8)}}if(o==="mossy"){n.fillStyle=kt(a);for(let f=0;f<6;f++)ys(n,i,i()*s,i()*s,3+i()*4)}if(o==="cracked"&&(n.fillStyle=kt(e,.6),xe(n,[[4,2],[12,14],[10,15],[3,4]]),xe(n,[[20,18],[29,30],[27,31],[19,20]])),o==="chiseled"&&(n.fillStyle=kt(e,.8),n.fillRect(5,5,s-10,s-10),n.fillStyle=kt(e,1.08),n.fillRect(9,9,s-18,s-18),n.fillStyle=kt(e,.85),n.fillRect(13,13,s-26,s-26)),o==="smooth"&&(n.fillStyle=kt(e,.9),n.fillRect(0,s/2,s,1)),o==="polished"&&(n.fillStyle=kt(e,1.08),xe(n,[[0,0],[s*.6,0],[0,s*.6]])),o==="bricks"){n.fillStyle=kt(Rn("#D9CBB5"));for(let f=0;f<s;f+=8){n.fillRect(0,f+6,s,2);let d=f/8%2?0:8;for(let g=d;g<s;g+=16)n.fillRect(g,f,2,6)}}if(o==="checker"&&(n.fillStyle=kt(a),n.fillRect(0,0,s/2,s/2),n.fillRect(s/2,s/2,s/2,s/2)),o==="bookshelf"&&t.face==="side"){let f=["#C2443A","#4D6A99","#5E8B4E","#E1C04F","#7A5C8E","#D99AA5"];for(let d of[3,18]){let g=3;for(;g<s-4;){let v=3+Math.floor(i()*3);n.fillStyle=f[Math.floor(i()*f.length)],n.fillRect(g,d+Math.floor(i()*3),v,11),g+=v+1}}n.fillStyle=kt(e,.7),n.fillRect(0,15,s,2)}if(o==="bookshelf"&&t.face!=="side")for(let f=7;f<s;f+=8)n.fillStyle=kt(e,.8),n.fillRect(0,f,s,1);if(o==="hay")if(t.face==="side"){for(let f=3;f<s;f+=5)n.fillStyle=kt(e,.88),n.fillRect(f,0,1,s);n.fillStyle=kt(Rn("#8C6640")),n.fillRect(0,9,s,2),n.fillRect(0,21,s,2)}else n.fillStyle=kt(e,.9),n.fillRect(8,8,s-16,s-16);if(o==="barrel")if(t.face==="side"){for(let f=5;f<s;f+=6)n.fillStyle=kt(e,.85),n.fillRect(f,0,1,s);n.fillStyle=kt(Rn("#3B3D3A")),n.fillRect(0,5,s,2),n.fillRect(0,s-7,s,2)}else n.fillStyle=kt(e,.85),n.beginPath(),n.arc(s/2,s/2,11,0,7),n.fill(),n.fillStyle=kt(e,1.05),n.beginPath(),n.arc(s/2,s/2,7,0,7),n.fill();if(o==="crate"&&(n.fillStyle=kt(e,.78),n.fillRect(0,0,s,4),n.fillRect(0,s-4,s,4),n.fillRect(0,0,4,s),n.fillRect(s-4,0,4,s),xe(n,[[4,s-7],[s-7,4],[s-4,7],[7,s-4]])),o==="door"){for(let f=7;f<s;f+=8)n.fillStyle=kt(e,.85),n.fillRect(f,0,1,s);n.fillStyle=kt(Rn("#EFEBDD"),1,.9),n.fillRect(8,5,6,7),n.fillRect(18,5,6,7),n.fillStyle=kt(Rn("#26302A")),n.fillRect(24,17,3,3)}if(o==="lantern"&&(t.face==="side"?(n.fillStyle=kt(a),n.fillRect(0,0,s,5),n.fillRect(0,s-5,s,5),n.fillRect(0,0,5,s),n.fillRect(s-5,0,5,s)):(n.fillStyle=kt(e),n.fillRect(0,0,s,s),n.fillStyle=kt(Rn("#F2C46B")),n.fillRect(12,12,8,8))),o==="chest"){for(let f=7;f<s;f+=8)n.fillStyle=kt(e,.85),n.fillRect(0,f,s,1);t.face==="side"&&(n.fillStyle=kt(a),n.fillRect(0,11,s,3),n.fillStyle=kt(Rn("#D9A63A")),n.fillRect(s/2-3,10,6,7))}if(o==="farmland"&&t.face==="top")for(let f=3;f<s;f+=6)n.fillStyle=kt(e,.72),n.fillRect(0,f,s,2);if(o==="furnace"){for(let f=0;f<4;f++)n.fillStyle=kt(e,i()<.5?.9:1.08),ys(n,i,i()*s,i()*s,4+i()*5);t.face==="side"?(n.fillStyle=kt(a),n.fillRect(8,15,s-16,11),n.fillStyle=kt(Rn("#E0352B"),1,.85),xe(n,[[11,26],[s/2,18],[s-11,26]])):(n.fillStyle=kt(e,.8),n.fillRect(9,9,s-18,s-18))}o==="stele"&&t.face==="side"&&(n.fillStyle=kt(e,1.12),n.fillRect(5,4,s-10,s-8),n.fillStyle=kt(a),xe(n,[[s/2,8],[s/2+6,s/2],[s/2,s-8],[s/2-6,s/2]]));let h=n.getImageData(0,0,s,s),u=h.data;for(let f=0;f<u.length;f+=4){let d=1+(i()-.5)*.09;u[f]=Math.min(255,u[f]*d),u[f+1]=Math.min(255,u[f+1]*d),u[f+2]=Math.min(255,u[f+2]*d)}n.putImageData(h,0,0);let p=o==="glass"?"rgba(207,227,223,0.75)":"rgba(20,24,20,0.13)";n.fillStyle=p,n.fillRect(0,0,s,2),n.fillRect(0,s-2,s,2),n.fillRect(0,2,2,s-4),n.fillRect(s-2,2,2,s-4),o!=="glass"&&o!=="water"&&(n.fillStyle="rgba(20,24,20,0.06)",n.fillRect(2,2,s-4,2),n.fillRect(2,s-4,s-4,2))}function py(n){let t=document.createElement("canvas");t.width=t.height=Ns*Tu;let e=t.getContext("2d",{willReadFrequently:!0}),i=[];return n.tiles.forEach((s,r)=>{let o=document.createElement("canvas");o.width=o.height=Ns;let a=o.getContext("2d",{willReadFrequently:!0});Mw(a,s),e.drawImage(o,r%Tu*Ns,Math.floor(r/Tu)*Ns),i[r]=o}),{canvas:t,tileCanvas:i}}function my(n,t){let e={};for(let i of n.blocks){if(!i.n)continue;let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d");if(i.shape==="pole"){r.drawImage(t.tileCanvas[i.tile.side],14,2,20,44),e[i.id]=s.toDataURL();continue}if(i.shape==="cross"||i.pattern==="ladder"||i.pattern==="door_open"||i.pattern==="rail"){r.drawImage(t.tileCanvas[i.tile.side],4,4,40,40),e[i.id]=s.toDataURL();continue}if(i.shape==="torch"){r.fillStyle="#8C6640",r.fillRect(21,16,6,28),r.fillStyle="#F2C46B",xe(r,[[18,18],[24,4],[30,18],[24,22]]),r.fillStyle="#E0352B",xe(r,[[21,16],[24,9],[27,16]]),e[i.id]=s.toDataURL();continue}let o=t.tileCanvas,a=1/Ns,h=(u,p,f,d,g,v,m,_)=>{r.setTransform(p*a,f*a,d*a,g*a,v,m),r.drawImage(o[u],0,0),_&&(r.fillStyle=`rgba(20,24,20,${_})`,r.fillRect(0,0,Ns,Ns))};h(i.tile.top,20,10,-20,10,24,4,0),h(i.tile.side,20,10,0,22,4,14,.12),h(i.tile.side,20,-10,0,22,24,24,.26),e[i.id]=s.toDataURL()}for(let i of n.items){let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d"),o=i.icon,a=i.color,h="#8C6640";if(r.save(),r.translate(24,24),o==="lump")r.fillStyle=a,xe(r,[[-14,4],[-8,-12],[6,-14],[15,-2],[10,12],[-6,14]]),r.fillStyle="rgba(255,255,255,.18)",xe(r,[[-8,-12],[6,-14],[2,-4]]);else if(o==="ingot")r.fillStyle=a,xe(r,[[-18,8],[-10,-6],[12,-6],[18,8]]),r.fillStyle="rgba(255,255,255,.3)",xe(r,[[-10,-6],[12,-6],[9,-1],[-8,-1]]),r.fillStyle="rgba(0,0,0,.12)",r.fillRect(-18,8,36,4);else if(o==="hide")r.fillStyle=a,xe(r,[[-15,-10],[-6,-15],[8,-13],[16,-6],[13,12],[0,15],[-14,10]]),r.fillStyle="rgba(0,0,0,.14)",xe(r,[[-6,-4],[6,-6],[4,6],[-5,5]]);else if(o==="feather")r.rotate(-Math.PI/4),r.fillStyle=a,xe(r,[[0,-20],[7,-6],[5,10],[0,14],[-5,10],[-7,-6]]),r.fillStyle="#B9B6AE",r.fillRect(-1,-14,2,32);else if(o==="seeds"){r.fillStyle=a;for(let[u,p]of[[-6,-4],[3,-8],[6,3],[-3,6],[-9,6]])r.beginPath(),r.ellipse(u,p,3,2,.6,0,7),r.fill()}else if(o==="wheat"){r.rotate(-Math.PI/4),r.fillStyle="#B89A4A",r.fillRect(-1,-6,2,24),r.fillStyle=a;for(let u=0;u<4;u++)xe(r,[[0,-18+u*5],[-5,-14+u*5],[0,-12+u*5]]),xe(r,[[0,-18+u*5],[5,-14+u*5],[0,-12+u*5]])}else if(o==="bread"){r.fillStyle=a,r.beginPath(),r.ellipse(0,2,17,10,-.2,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.25)";for(let u of[-8,0,8])r.fillRect(u-1,-6,3,8)}else if(o==="armor_helmet")r.fillStyle=a,xe(r,[[-14,6],[-14,-6],[-6,-14],[6,-14],[14,-6],[14,6],[8,6],[8,-2],[-8,-2],[-8,6]]);else if(o==="armor_chest")r.fillStyle=a,xe(r,[[-16,-12],[-6,-16],[0,-10],[6,-16],[16,-12],[12,-2],[10,16],[-10,16],[-12,-2]]);else if(o==="armor_legs")r.fillStyle=a,xe(r,[[-12,-16],[12,-16],[12,16],[3,16],[0,-4],[-3,16],[-12,16]]);else if(o==="armor_boots")r.fillStyle=a,xe(r,[[-16,-4],[-8,-4],[-8,8],[-2,12],[-2,16],[-16,16]]),xe(r,[[2,-4],[10,-4],[10,8],[16,12],[16,16],[2,16]]);else if(o==="dye")r.fillStyle=a,r.beginPath(),r.arc(-2,2,12,0,7),r.fill(),r.beginPath(),r.arc(9,-8,5,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.25)",r.beginPath(),r.arc(-6,-2,4,0,7),r.fill();else if(o==="apple")r.fillStyle=a,r.beginPath(),r.arc(-4,3,11,0,7),r.arc(5,3,11,0,7),r.fill(),r.fillStyle="#8C6640",r.fillRect(-1,-14,3,8),r.fillStyle="#3E6B3A",xe(r,[[2,-10],[12,-15],[9,-6]]),r.fillStyle="rgba(255,255,255,.3)",r.beginPath(),r.arc(-8,-1,3,0,7),r.fill();else if(o==="fish")r.fillStyle=a,r.beginPath(),r.ellipse(-3,0,14,8,0,0,7),r.fill(),xe(r,[[9,0],[19,-9],[19,9]]),r.fillStyle="rgba(255,255,255,.25)",xe(r,[[-12,-3],[2,-7],[-2,-1]]),r.fillStyle="#26302A",r.beginPath(),r.arc(-10,-2,2,0,7),r.fill();else if(o==="rod")r.strokeStyle=a,r.lineWidth=4,r.beginPath(),r.moveTo(-16,17),r.lineTo(14,-16),r.stroke(),r.strokeStyle="#26302A",r.lineWidth=1,r.beginPath(),r.moveTo(14,-16),r.lineTo(14,8),r.stroke(),r.fillStyle="#E0352B",r.beginPath(),r.arc(14,10,4,0,7),r.fill();else if(o==="boat")r.fillStyle=a,xe(r,[[-19,-3],[19,-3],[13,10],[-13,10]]),r.fillStyle="rgba(0,0,0,.2)",xe(r,[[-15,-3],[15,-3],[13,1],[-13,1]]),r.fillStyle=h,r.fillRect(-2,-14,3,11);else if(o==="minecart"){r.fillStyle=a,xe(r,[[-16,-10],[16,-10],[13,8],[-13,8]]),r.fillStyle="rgba(0,0,0,.25)",xe(r,[[-12,-10],[12,-10],[11,-5],[-11,-5]]),r.fillStyle="#26302A";for(let u of[-8,8])r.beginPath(),r.arc(u,10,4,0,7),r.fill()}else if(o==="saddle")r.fillStyle=a,xe(r,[[-16,-2],[-10,-10],[-2,-6],[6,-12],[16,-4],[12,8],[-12,8]]),r.fillStyle="#26302A",r.fillRect(-2,8,4,9),r.fillStyle="#D9A63A",r.fillRect(-4,15,8,3);else if(o==="paper"){r.fillStyle=a,xe(r,[[-13,-16],[11,-17],[14,15],[-12,16]]),r.fillStyle="rgba(20,24,20,.16)";for(let u=0;u<4;u++)r.fillRect(-8,-9+u*6,16,2)}else o==="book"?(r.fillStyle=a,xe(r,[[-15,-15],[13,-17],[15,15],[-13,17]]),r.fillStyle="#EFEBDD",xe(r,[[10,-14],[14,-14],[15,13],[11,14]]),r.fillStyle="#E1C04F",xe(r,[[-8,-6],[6,-7],[6,-2],[-8,-1]])):o==="bow"?(r.strokeStyle=a,r.lineWidth=4,r.beginPath(),r.arc(-10,-10,24,-.15,Math.PI/2+.15),r.stroke(),r.strokeStyle="#EFEBDD",r.lineWidth=1.5,r.beginPath(),r.moveTo(13,-14),r.lineTo(-14,13),r.stroke()):o==="arrow"?(r.rotate(-Math.PI/4),r.fillStyle="#8C6640",r.fillRect(-1.5,-14,3,30),r.fillStyle=a,xe(r,[[0,-22],[6,-13],[-6,-13]]),r.fillStyle="#F4EFE2",xe(r,[[-1,10],[-7,18],[-1,16]]),xe(r,[[1,10],[7,18],[1,16]])):o==="meat"?(r.fillStyle=a,r.beginPath(),r.ellipse(-3,2,13,10,-.4,0,7),r.fill(),r.fillStyle="#EFEBDD",r.fillRect(7,-12,5,12),r.beginPath(),r.arc(11,-13,4,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.22)",r.beginPath(),r.ellipse(-7,-1,5,3,-.4,0,7),r.fill()):o==="gem"?(r.fillStyle=a,xe(r,[[0,-16],[14,-4],[0,16],[-14,-4]]),r.fillStyle="rgba(255,255,255,.35)",xe(r,[[0,-16],[14,-4],[0,-2]])):o==="robot"?(r.fillStyle="#26302A",r.fillRect(-1,-21,2,8),r.fillStyle="#E0352B",r.beginPath(),r.arc(0,-21,3,0,7),r.fill(),r.fillStyle=a,r.fillRect(-14,-13,28,22),r.fillStyle="rgba(255,255,255,.25)",r.fillRect(-14,-13,28,4),r.fillStyle="#26302A",r.fillRect(-9,-6,6,6),r.fillRect(3,-6,6,6),r.fillRect(-5,3,10,2),r.fillStyle="#8C8A84",r.fillRect(-10,10,20,8)):(r.rotate(-Math.PI/4),r.fillStyle=o==="stick"?a:h,r.fillRect(-3,-14,6,32),r.fillStyle=a,o==="pickaxe"&&(r.beginPath(),r.moveTo(-16,-14),r.quadraticCurveTo(0,-24,16,-14),r.lineTo(14,-9),r.quadraticCurveTo(0,-17,-14,-9),r.closePath(),r.fill()),o==="axe"&&xe(r,[[2,-18],[15,-14],[15,-2],[2,-6]]),o==="shovel"&&xe(r,[[-7,-22],[7,-22],[8,-10],[0,-5],[-8,-10]]),o==="hoe"&&r.fillRect(-3,-18,14,5),o==="sword"&&(r.fillRect(-4,-24,8,30),xe(r,[[-4,-24],[0,-30],[4,-24]]),r.fillStyle=h,r.fillRect(-9,6,18,4)));r.restore(),e[i.id]=s.toDataURL()}for(let i of n.blueprints||[]){let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d");r.fillStyle="#26302A",xe(r,[[6,10],[40,6],[42,38],[8,42]]),r.fillStyle="rgba(239,235,221,.55)";for(let o=0;o<4;o++)r.fillRect(12,14+o*7,24,2);r.fillStyle=i.id==="bp_diamond"?"#6FC7C0":"#D8D4CA",xe(r,[[28,26],[36,30],[30,38],[24,32]]),e[i.id]=s.toDataURL()}return e}function gy(){let n=dy(99),t=[],e=[];for(let i=0;i<4;i++){let s=document.createElement("canvas");s.width=s.height=Ns;let r=s.getContext("2d");i&&r.drawImage(e[i-1],0,0),r.fillStyle="rgba(21,23,20,0.55)";for(let o=0;o<3+i*2;o++){let a=6+n()*20,h=6+n()*20,u=n()*Math.PI;xe(r,[[a,h],[a+Math.cos(u)*9,h+Math.sin(u)*9],[a+Math.cos(u+.3)*6,h+Math.sin(u+.3)*6]])}e.push(s),t.push(s)}return t}function Sw(n,t,e,i,s){n.clearRect(0,0,s,s);let r=t.pattern,o=t.accent?Rn(t.accent):e,a=(h,u,p)=>{n.fillStyle=p,n.fillRect(h,s-u,2,u)};if(r==="flower"){a(15,18,kt(e)),n.fillStyle=kt(e,1.1),xe(n,[[16,26],[9,20],[15,22]]),xe(n,[[17,24],[24,18],[18,21]]),n.fillStyle=kt(o);for(let h=0;h<5;h++){let u=h/5*Math.PI*2;xe(n,[[16,9],[16+Math.cos(u)*7,9+Math.sin(u)*7],[16+Math.cos(u+.6)*7,9+Math.sin(u+.6)*7]])}n.fillStyle=kt(Rn("#E1C04F")),n.fillRect(14,7,4,4)}else if(r==="tallgrass"||r==="fern")for(let h=0;h<6;h++){let u=4+h*4+Math.floor(i()*2),p=14+Math.floor(i()*14);n.fillStyle=kt(e,i()<.5?.9:1.1),xe(n,[[u,s],[u+3,s],[u+1+(r==="fern"?2:0),s-p]])}else if(r==="deadbush")n.strokeStyle=kt(e),n.lineWidth=2,n.beginPath(),n.moveTo(16,s),n.lineTo(16,18),n.lineTo(9,10),n.moveTo(16,20),n.lineTo(24,11),n.moveTo(16,24),n.lineTo(7,19),n.stroke();else if(r==="mushroom")n.fillStyle=kt(e),n.fillRect(14,18,4,14),n.fillStyle=kt(o),xe(n,[[6,19],[10,11],[16,8],[22,11],[26,19]]),n.fillStyle=kt(Rn("#EFEBDD")),n.fillRect(12,13,3,2),n.fillRect(19,15,2,2);else if(r==="ladder"){n.fillStyle=kt(e),n.fillRect(5,0,3,s),n.fillRect(s-8,0,3,s),n.fillStyle=kt(e,1.12);for(let h=3;h<s;h+=7)n.fillRect(5,h,s-10,3)}else if(r==="scaffold")n.fillStyle=kt(e,.82),n.fillRect(0,0,4,s),n.fillRect(s-4,0,4,s),n.fillStyle=kt(e),n.fillRect(0,0,s,4),n.fillRect(0,s-4,s,4),n.fillStyle=kt(e,1.1),xe(n,[[3,s-6],[s-6,3],[s-3,6],[6,s-3]]);else if(r==="wheat"){let h=Number(t.block.split("_")[1])||0,u=[8,14,21,28][h];for(let p=0;p<5;p++){let f=5+p*5;n.fillStyle=kt(e),n.fillRect(f,s-u,2,u),h===3&&(n.fillStyle=kt(o),xe(n,[[f-2,s-u+9],[f+1,s-u-1],[f+4,s-u+9]]))}}else if(r==="rail"){let h=(t.block.match(/_(ew|ne|nw|se|sw)$/)||[0,"ns"])[1],u={ns:0,ew:1,ne:0,se:1,sw:2,nw:3}[h];n.save(),n.translate(s/2,s/2),n.rotate(u*Math.PI/2),n.translate(-s/2,-s/2);let p=kt(Rn("#8C6640")),f=kt(e),d=s*.33,g=s*.67;if(h==="ns"||h==="ew"){n.fillStyle=p;for(let v=2;v<s;v+=6)n.fillRect(4,v,s-8,3);n.fillStyle=f,n.fillRect(d-1.5,0,3,s),n.fillRect(g-1.5,0,3,s),t.accent&&(n.fillStyle=kt(o),n.fillRect(s/2-1.5,3,3,s-6))}else{n.strokeStyle=p,n.lineWidth=3;for(let v=0;v<5;v++){let m=Math.PI/2+(v+.5)/5*Math.PI/2;n.beginPath(),n.moveTo(s+Math.cos(m)*(s-g-4),Math.sin(m)*(s-g-4)),n.lineTo(s+Math.cos(m)*(s-d+4),Math.sin(m)*(s-d+4)),n.stroke()}n.strokeStyle=f;for(let v of[s-d,s-g])n.beginPath(),n.arc(s,0,v,Math.PI/2,Math.PI),n.stroke()}n.restore()}else r==="door_open"&&(n.fillStyle=kt(e),n.fillRect(0,0,s,3),n.fillRect(0,s-3,s,3),n.fillRect(0,0,3,s),n.fillRect(s-3,0,3,s))}var yy=`attribute float light; attribute vec2 lt; varying vec2 vUv; varying float vL; varying vec2 vLt; varying float vD;
void main(){ vUv=uv; vL=light; vLt=lt; vec4 mv=modelViewMatrix*vec4(position,1.0); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,xy=`uniform sampler2D uAtlas; uniform float uDay; uniform vec3 uFog; uniform float uNear; uniform float uFar;
varying vec2 vUv; varying float vL; varying vec2 vLt; varying float vD;
void main(){ vec4 t=texture2D(uAtlas,vUv); if(t.a<0.04) discard;
 vec3 tint=vec3(1.0); float l;
 if(vL>1.5){ l=1.12; } else {
  float sky=vLt.x*mix(0.35,1.0,uDay), bl=vLt.y;
  l=vL*mix(0.16,1.0,max(sky,bl)); l=floor(l*5.0+0.5)/5.0; l=max(l,0.08);
  tint=mix(vec3(1.0),vec3(1.12,0.97,0.8),step(sky,bl)*bl);
 }
 float f=smoothstep(uNear,uFar,vD); gl_FragColor=vec4(mix(t.rgb*l*tint,uFog,f), t.a); }`;function ww(n,t){let e=Ps(n),i=Ps(t),s=[[e,i]];for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){if(!o&&!r)continue;let a=(e+o)*16,h=(i+r)*16,u=n<a?a-n:n>=a+16?n-(a+16-1):0,p=t<h?h-t:t>=h+16?t-(h+16-1):0;Math.max(u,p)<=14&&s.push([e+o,i+r])}return s}function vy(n){let t=new oi(n);t.magFilter=Dn,t.minFilter=Dn,t.generateMipmaps=!1;let e={uAtlas:{value:t},uDay:{value:1},uFog:{value:new ot(.94,.92,.87)},uNear:{value:30},uFar:{value:60}},i=new Kn({uniforms:e,vertexShader:yy,fragmentShader:xy}),s=new Kn({uniforms:e,vertexShader:yy,fragmentShader:xy,transparent:!0,depthWrite:!1,side:Ii});return{opaque:i,trans:s,uniforms:e,tex:t}}function _y(n){let t=new In;return t.setAttribute("position",new Tn(n.pos,3)),t.setAttribute("uv",new Tn(n.uv,2)),t.setAttribute("light",new Tn(n.light,1)),t.setAttribute("lt",new Tn(n.lt,2,!0)),t.setIndex(new Tn(n.index,1)),t.computeBoundingSphere(),t}var Ru=class{constructor({scene:t,mats:e,reg:i,worker:s,diffs:r,onDirty:o}){Object.assign(this,{scene:t,mats:e,reg:i,worker:s,diffs:r,onDirty:o}),this.chunks=new Map,this.dirtyMesh=new Set,this.inflight=0,this.maxInflight=3,this.rd=4,this.rev=0,this.stats={meshMs:[],genMs:[],loaded:0},s.addEventListener("message",a=>this.onMsg(a.data))}onMsg(t){if(t.type!=="chunk"&&t.type!=="mesh")return;let e=ms(t.cx,t.cz),i=this.chunks.get(e);t.type==="chunk"&&this.inflight--,i&&(t.type==="chunk"&&(i.vox=t.vox,i.state="ready",this.stats.genMs.push(t.genMs)),!(t.rev<i.meshRev)&&(this.stats.meshMs.push(t.ms),this.stats.meshMs.length>400&&this.stats.meshMs.shift(),this.setMesh(i,t.mesh)))}setMesh(t,e){for(let i of["o","t"])t[i]&&(this.scene.remove(t[i]),t[i].geometry.dispose(),t[i]=null);e.opaque.index.length&&(t.o=new $e(_y(e.opaque),this.mats.opaque),t.o.position.set(t.cx*16,0,t.cz*16),t.o.matrixAutoUpdate=!1,t.o.updateMatrix(),this.scene.add(t.o)),e.trans.index.length&&(t.t=new $e(_y(e.trans),this.mats.trans),t.t.position.set(t.cx*16,0,t.cz*16),t.t.matrixAutoUpdate=!1,t.t.updateMatrix(),t.t.renderOrder=1,this.scene.add(t.t))}flushMeshes(){if(this.dirtyMesh.size){for(let t of this.dirtyMesh){let e=this.chunks.get(t);e&&e.state==="ready"&&(e.meshRev=++this.rev,this.worker.postMessage({type:"mesh",cx:e.cx,cz:e.cz,rev:e.meshRev}))}this.dirtyMesh.clear()}}update(t,e){this.flushMeshes();let i=Ps(t),s=Ps(e),r=bg(i,s,this.rd);for(let h of r){if(this.inflight>=this.maxInflight)break;let u=ms(h.cx,h.cz);if(this.chunks.has(u))continue;let p={cx:h.cx,cz:h.cz,vox:null,state:"loading",meshRev:++this.rev,o:null,t:null};this.chunks.set(u,p),this.inflight++,this.worker.postMessage({type:"load",cx:h.cx,cz:h.cz,rev:p.meshRev})}let o=this.rd+1.5,a=[];for(let[h,u]of this.chunks){let p=u.cx-i,f=u.cz-s;if(p*p+f*f>o*o){for(let d of["o","t"])u[d]&&(this.scene.remove(u[d]),u[d].geometry.dispose());this.chunks.delete(h),a.push(h)}}a.length&&this.worker.postMessage({type:"drop",keys:a.filter(h=>{let[u,p]=h.split(",").map(Number);return Math.abs(u-i)>this.rd+3||Math.abs(p-s)>this.rd+3})}),this.stats.loaded=[...this.chunks.values()].filter(h=>h.state==="ready").length}ready(t,e){let i=this.chunks.get(ms(Ps(t),Ps(e)));return!!(i&&i.state==="ready")}get(t,e,i){let s=Kf(t,e,i);if(!s)return e<0?13:0;let r=this.chunks.get(ms(s.cx,s.cz));return r&&r.vox?r.vox[s.i]:0}set(t,e,i,s){let r=Kf(t,e,i);if(!r)return!1;let o=ms(r.cx,r.cz),a=this.chunks.get(o);if(!a||!a.vox)return!1;a.vox[r.i]=s,hy(this.diffs,o,r.i,s),this.worker.postMessage({type:"set",x:t,y:e,z:i,n:s});let h=Math.floor(t),u=Math.floor(i);for(let[p,f]of ww(h,u))this.dirtyMesh.add(ms(p,f));return this.onDirty&&this.onDirty(o),!0}setRenderDistance(t){this.rd=t;let e=this.mats.uniforms;e.uFar.value=t*16-2,e.uNear.value=Math.max(8,t*16*.45)}clear(){for(let t of this.chunks.values())for(let e of["o","t"])t[e]&&(this.scene.remove(t[e]),t[e].geometry.dispose());this.chunks.clear()}};var Ld="hw_world",Wa=null;function by(n){n!==Ld&&(Ld=n,Wa=null)}function My(){return Wa||(Wa=new Promise((n,t)=>{if(!("indexedDB"in self))return t(new Error("no indexedDB"));let e=indexedDB.open(Ld,1);e.onupgradeneeded=()=>e.result.createObjectStore("kv"),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)}),Wa)}function Dd(n,t){return My().then(e=>new Promise((i,s)=>{let r=e.transaction("kv",n),o=r.objectStore("kv"),a=t(o);r.oncomplete=()=>i(a instanceof IDBRequest?a.result:void 0),r.onerror=()=>s(r.error)}))}var Xa=n=>Dd("readonly",t=>t.get(n)),Cu=n=>Dd("readwrite",t=>{for(let e in n)t.put(n[e],e)});async function Nd(n){let t=await My();return new Promise((e,i)=>{let s={},r=t.transaction("kv","readonly"),o=r.objectStore("kv").openCursor(IDBKeyRange.bound(n,n+"\uFFFF"));o.onsuccess=()=>{let a=o.result;a&&(s[a.key]=a.value,a.continue())},r.oncomplete=()=>e(s),r.onerror=()=>i(r.error)})}async function Ud(n){let t={};for(let e of n){let i=await Xa(e);i!==void 0&&(t[e]=i)}await Dd("readwrite",e=>e.clear()),await Cu(t)}function I(n,t,...e){let i=document.createElement(n);for(let s in t||{}){let r=t[s];r==null||r===!1||(s.startsWith("on")?i.addEventListener(s.slice(2),r):s==="html"?i.innerHTML=r:i.setAttribute(s,r===!0?"":r))}for(let s of e.flat())s!=null&&s!==!1&&i.append(s.nodeType?s:document.createTextNode(String(s)));return i}var Us=n=>document.querySelector(n);function Ew(n,t,e,i,s){let r={t:i,id:n.id,m:n.module,k:n.tkey,y:n.type,ok:t?1:0,a:String(e??"").slice(0,120)};return s&&(r.r=s(r)),r}function wy(n,t,e,i,s,r){if(!t||!t.id)return null;let o=Ew(t,e,i,s,r),a=n.get("ke_log"),h=Array.isArray(a)?a:[];if(h.push(o),n.set("ke_log",h),t.local)return o;if(e){let f=n.get("ke_correct"),d=Array.isArray(f)?f:[];d.includes(t.id)||(d.push(t.id),n.set("ke_correct",d))}let u=n.get("ke_mistakes")||{},p=u[t.id]&&!u[t.id].d?u[t.id]:null;return e?p&&(p.c++,p.u=s,p.c>=3&&(u[t.id]={d:1,w:p.w,t:p.t,u:s})):u[t.id]={c:0,w:((u[t.id]||{}).w||0)+1,t:s,u:s},(!e||p)&&n.set("ke_mistakes",u),o}var Iu=(n,t=()=>!1)=>n.filter(e=>!t(e)).concat(n.filter(e=>t(e))),Sy=n=>n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate();function Ay(n,t=Date.now()){let e=Sy(new Date(t)),i=0;for(let s of Array.isArray(n)?n:[])s&&Sy(new Date(s.t))===e&&i++;return i}function Ey(n,{learnedQ:t=new Set,mistakes:e={},correct:i=new Set,arrange:s=a=>a}={},r=5,o=Math.random){let a=[],h=[],u=[],p=[];for(let m of n)e[m]&&!e[m].d?a.push(m):t.has(m)?p.push(m):i.has(m)?u.push(m):h.push(m);let f=m=>{for(let _=m.length-1;_>0;_--){let x=Math.floor(o()*(_+1));[m[_],m[x]]=[m[x],m[_]]}return m};[a,h,u,p]=[a,h,u,p].map(m=>s(f(m)));let d=[],g=(m,_)=>{for(;_-- >0&&m.length;)d.push(m.pop())},v=Math.round(r*.7);return g(a,Math.ceil(v/2)),g(h,v-d.length),g(a,v-d.length),g(u,r-d.length),g(h,r-d.length),g(a,r-d.length),g(p,r-d.length),d}var Tw="../../",Rw=["data/words.js","data/words-2.js","data/words-3.js","data/words-4.js","data/words-5.js","data/words-6.js","data/words-7.js","data/words-8.js","data/phrases.js","data/roots.js","data/grammar.js","data/patterns.js","engine.js","syncmerge.js"],Fd=["zh2en","en2zh","zh2en-type","phrase-fill","grammar-fill","pattern-choose"],Pu=null,qa=()=>({get:n=>{try{return JSON.parse(localStorage.getItem(n)||"null")}catch{return null}},set:(n,t)=>localStorage.setItem(n,JSON.stringify(t))}),kd=null,Ry=n=>{kd=n},Cy=()=>Ay(qa().get("ke_log")),Lu=null;function Iy(n=Lu){let t=window.KidsDaily&&window.KidsDaily._core,e=qa();return n&&t?n.markOld(t.okCounts(e.get("ke_log"),(e.get("ke_agg")||{}).agg),e.get("ke_learned")):new Set}function Du(){try{let n=window.KidsDaily&&window.KidsDaily._core,t=qa();if(!n)return()=>!1;let e=n.okCounts(t.get("ke_log"),(t.get("ke_agg")||{}).agg);return i=>!!i&&!n.isNew(e.get(i)||0)}catch{return()=>!1}}var Cw=n=>{try{return n&&n.local?Du()(n.id):!!(n&&Lu&&Lu.byId[n.id]&&Iy().has(n.id))}catch{return!1}};function $a(n,t,e,i=!0){i&&window.KidsDaily&&window.KidsDaily.rec("english",t,null,Cw(n)?2:0);try{wy(qa(),n,t,e,Date.now(),window.KESyncMerge&&window.KESyncMerge.rid)}catch(s){console.warn("[hero-world] \u5B78\u7FD2\u7D00\u9304\u5BEB\u4E0D\u9032\u53BB",s)}if(kd)try{kd(t,n)}catch{}}function Od(n,t,e){try{let i=qa(),s=Iy(n),r=window.KE;t=Object.assign({},t,{scope:(i.get("ke_settings")||{}).wordScope||""});let o=n.list(t).filter(f=>f.type!=="speak"&&(f.module!=="words"||r.wordScopeOk(t.scope,f))).map(f=>f.id),a=f=>n.byId[f].module==="words",h=f=>{let d=r.lvWeave(f.filter(a).map(v=>n.byId[v]),Math.floor(Math.random()*6)).map(v=>v.id).reverse(),g=0;return f.map(v=>a(v)?d[g++]:v)},u=Ey(o,{learnedQ:s,mistakes:i.get("ke_mistakes")||{},correct:new Set(i.get("ke_correct")||[]),arrange:h},e),p=u.length?n.buildQuiz(Object.assign({},t,{ids:u,count:u.length})):[];if(p.length)return p}catch{}return n.buildQuiz(Object.assign({},t,{count:e}))}function Iw(n){return new Promise((t,e)=>{let i=document.createElement("script");i.src=n,i.async=!1,i.onload=t,i.onerror=()=>e(new Error("load "+n)),document.head.appendChild(i)})}function zd(){return Pu||(Pu=(async()=>{await Promise.all(Rw.map(t=>Iw(Tw+t)));let n=window;return Lu=new n.KE.Engine({words:n.DATA_WORDS||[],phrases:n.DATA_PHRASES||[],roots:n.DATA_ROOTS||[],grammar:n.DATA_GRAMMAR||[],patterns:n.DATA_PATTERNS||[]})})().catch(n=>{throw Pu=null,n})),Pu}async function Py(n,{onReward:t,onAnswer:e,onClose:i,count:s=5}){n.innerHTML="",n.hidden=!1;let r=I("div",{class:"panel quiz"});n.append(r),r.append(I("div",{class:"p-head"},I("h2",{},"\u7DF4\u7FD2\u77F3\u7891"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:d},"\xD7")),I("p",{class:"muted"},"\u984C\u5EAB\u8F09\u5165\u4E2D\u2026"));let o;try{o=await zd()}catch{r.lastChild.textContent="\u984C\u5EAB\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u7DB2\u8DEF\u5F8C\u518D\u8A66\u4E00\u6B21\u3002";return}let a=window.KE,h=[],u=0,p=0,f=0;function d(){n.hidden=!0,n.innerHTML="",i&&i()}function g(){h=Od(o,{modules:["words","phrases","grammar","patterns"],types:Fd},s),h.length||(h=o.buildQuiz({modules:["words"],types:["zh2en","en2zh"],count:s})),u=0,p=0,f=0,v()}function v(){r.innerHTML="";let x=h[u],T=a.isTyped(x);n._q=x;let O=I("div",{class:"fb"}),R=I("div",{class:"q-body"});r.append(I("div",{class:"p-head"},I("h2",{},"\u7DF4\u7FD2\u77F3\u7891 ",I("small",{},`\u7B2C ${u+1} / ${h.length} \u984C`)),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:d},"\xD7")),I("div",{class:"q-type"},(a.TYPES[x.type]||"\u984C\u76EE")+(T?"\u3000\u6253\u5B57\u984C \xB7 \u7B54\u5C0D 2 \u91D1\u5E63":"\u3000\u7B54\u5C0D 1 \u91D1\u5E63")),I("div",{class:"q-prompt"+(x.en?" en":"")},x.prompt),x.sub?I("div",{class:"q-sub"},x.sub):null,R,O);let L=!1,N=(D,A)=>{if(L)return;L=!0,$a(x,D,A);let C=jg(D,T);e&&e(D),D&&(f++,p+=C,t&&t(C)),O.className="fb "+(D?"ok":"bad"),O.append(I("div",{},D?`\u7B54\u5C0D\u4E86\uFF01 +${C} \u91D1\u5E63`:"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",D?null:I("b",{class:"en"},x.answer)),!D&&x.why?I("div",{class:"why"},x.why):null,I("button",{class:"btn",onclick:m},u+1<h.length?"\u4E0B\u4E00\u984C":"\u770B\u7D50\u679C"))};if(x.input==="type"){let D=I("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),A=()=>{L||!D.value.trim()||N(o.check(x,D.value).ok,D.value)};D.addEventListener("keydown",C=>{C.stopPropagation(),C.key==="Enter"&&A()}),R.append(I("div",{class:"typerow"},D,I("button",{class:"btn",onclick:A},"\u9001\u51FA"))),setTimeout(()=>D.focus(),50)}else{let D=I("div",{class:"opts"});(x.options||[]).forEach(A=>D.append(I("button",{class:"opt"+(/[a-z]/i.test(A)?" en":""),onclick:C=>{if(L)return;let U=o.check(x,A).ok;C.currentTarget.classList.add(U?"ok":"bad"),N(U,A)}},A))),R.append(D)}}function m(){u++,u<h.length?v():_()}function _(){r.innerHTML="",r.append(I("div",{class:"p-head"},I("h2",{},"\u9019\u4E00\u56DE\u7D50\u675F"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:d},"\xD7")),I("p",{class:"big"},`\u7B54\u5C0D ${f} / ${h.length} \u984C\uFF0C\u62FF\u5230 ${p} \u91D1\u5E63`),I("div",{class:"row"},I("button",{class:"btn",onclick:g},"\u518D\u4F86\u4E00\u56DE"),I("button",{class:"btn ghost",onclick:d},"\u56DE\u53BB\u84CB\u623F\u5B50")))}g()}var Ty=new Set(Fd);async function Ya(n,{ids:t=[],onDone:e,types:i,modules:s,title:r,okText:o,daily:a=!0,question:h=null}){n.innerHTML="",n.hidden=!1;let u=I("div",{class:"panel quiz"});n.append(u),u.append(I("p",{class:"muted"},"\u932F\u984C\u602A\u51FA\u984C\u4E2D\u2026"));let p;try{p=await zd()}catch{u.textContent="\u984C\u5EAB\u8F09\u5165\u5931\u6557",setTimeout(()=>{n.hidden=!0,e&&e(null)},1200);return}let f=window.KE,d=h,g=i?new Set(i.filter(R=>Ty.has(R))):Ty;if(!d)for(let R of t){let L=p.byId[R];if(L&&g.has(L.type)){d=p.get(R);break}}let v=!!d&&!h;d||(d=Od(p,{modules:s||["words","phrases","grammar","patterns"],types:i?[...g]:Fd},1)[0]||p.buildQuiz({modules:["words"],types:["zh2en","en2zh"],count:1})[0]);let m=f.isTyped(d);n._q=d,u.innerHTML="";let _=I("div",{class:"fb"}),x=I("div",{class:"q-body"});u.append(I("div",{class:"p-head"},I("h2",{},r||"\u932F\u984C\u602A\u4F86\u4E86\uFF01")),I("div",{class:"q-type"},h?"\u8B80\u5B8C\u56DE\u7B54\uFF1A\u9078\u51FA\u5C0D\u7684\u7B54\u6848":(v?"\u4F60\u4EE5\u524D\u932F\u904E\u7684\u984C\u76EE":f.TYPES[d.type]||"\u984C\u76EE")+"\u3000\u7B54\u5C0D\u5C31\u80FD\u6253\u6557\u5B83"),I("div",{class:"q-prompt"+(d.en?" en":"")},d.prompt),d.sub?I("div",{class:"q-sub"},d.sub):null,x,_);let T=!1,O=(R,L)=>{T||(T=!0,$a(d,R,L,a),_.className="fb "+(R?"ok":"bad"),_.append(I("div",{},R?o||"\u7B54\u5C0D\u4E86\uFF01\u932F\u984C\u602A\u8B8A\u6210\u7D19\u7247\u98DB\u8D70\u4E86":"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",R?null:I("b",{class:"en"},d.answer)),!R&&d.why?I("div",{class:"why"},d.why):null,I("button",{class:"btn",onclick:()=>{n.hidden=!0,n.innerHTML="",e&&e(R,m,d)}},"\u7E7C\u7E8C")))};if(d.input==="type"){let R=I("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),L=()=>{T||!R.value.trim()||O(p.check(d,R.value).ok,R.value)};R.addEventListener("keydown",N=>{N.stopPropagation(),N.key==="Enter"&&L()}),x.append(I("div",{class:"typerow"},R,I("button",{class:"btn",onclick:L},"\u9001\u51FA"))),setTimeout(()=>R.focus(),50)}else{let R=I("div",{class:"opts"});(d.options||[]).forEach(L=>R.append(I("button",{class:"opt"+(/[a-z]/i.test(L)?" en":""),onclick:N=>{if(T)return;let D=p.check(d,L).ok;N.currentTarget.classList.add(D?"ok":"bad"),O(D,L)}},L))),x.append(R)}}async function Ly(n,{quest:t,onDone:e}){n.innerHTML="",n.hidden=!1;let i=I("div",{class:"panel quiz"});n.append(i),i.append(I("p",{class:"muted"},"\u59D4\u8A17\u6E96\u5099\u4E2D\u2026"));let s;try{s=await zd()}catch{i.textContent="\u984C\u5EAB\u8F09\u5165\u5931\u6557",setTimeout(()=>{n.hidden=!0,e&&e(-1)},1200);return}let r=window.KE,o=Od(s,{modules:[t.module],types:t.types},t.count);o.length||(o=s.buildQuiz({modules:["words"],types:["zh2en","en2zh"],count:t.count}));let a=0,h=0,u=()=>{i.innerHTML="";let p=o[a];n._q=p;let f=I("div",{class:"fb"}),d=I("div",{class:"q-body"});i.append(I("div",{class:"p-head"},I("h2",{},t.title_zh+" ",I("small",{},`\u7B2C ${a+1} / ${o.length} \u984C \xB7 \u8981\u7B54\u5C0D ${t.need} \u984C`))),I("div",{class:"q-type"},r.TYPES[p.type]||"\u984C\u76EE"),I("div",{class:"q-prompt"+(p.en?" en":"")},p.prompt),p.sub?I("div",{class:"q-sub"},p.sub):null,d,f);let g=!1,v=(m,_)=>{g||(g=!0,$a(p,m,_),m&&h++,f.className="fb "+(m?"ok":"bad"),f.append(I("div",{},m?"\u7B54\u5C0D\u4E86\uFF01":"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",m?null:I("b",{class:"en"},p.answer)),!m&&p.why?I("div",{class:"why"},p.why):null,I("button",{class:"btn",onclick:()=>{a++,a<o.length?u():(n.hidden=!0,n.innerHTML="",e&&e(h,o.length))}},a+1<o.length?"\u4E0B\u4E00\u984C":"\u5B8C\u6210")))};if(p.input==="type"){let m=I("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),_=()=>{g||!m.value.trim()||v(s.check(p,m.value).ok,m.value)};m.addEventListener("keydown",x=>{x.stopPropagation(),x.key==="Enter"&&_()}),d.append(I("div",{class:"typerow"},m,I("button",{class:"btn",onclick:_},"\u9001\u51FA"))),setTimeout(()=>m.focus(),50)}else{let m=I("div",{class:"opts"});(p.options||[]).forEach(_=>m.append(I("button",{class:"opt"+(/[a-z]/i.test(_)?" en":""),onclick:x=>{if(g)return;let T=s.check(p,_).ok;x.currentTarget.classList.add(T?"ok":"bad"),v(T,_)}},_))),d.append(m)}};u()}function Dy(n,t,e){let[i,s]=String(n).split(",").map(Number),r=p=>li(4242,i|0,t*7+p,s|0),o=e.professions[Math.floor(r(1)*e.professions.length)],a=e.quests,h=Math.floor(r(2)*a.length),u=(h+1+Math.floor(r(3)*(a.length-1)))%a.length;return{prof:o,quests:[a[h],a[u]]}}function Ny(n,t,e,i=()=>64){return n.coins<e.price?{ok:!1,reason:"coins"}:e.blueprint?To(n,e.blueprint)?{ok:!1,reason:"owned"}:(Ir(n,e.price),n.owned.push(e.blueprint),{ok:!0}):Cr(t,e.give,e.count,i)?(Ir(n,e.price),vn(t,e.give,e.count,i),{ok:!0}):{ok:!1,reason:"full"}}var Bd=(n,t,e)=>!!(n&&n[t.id]===e);function Uy(n,t,e,i,s,r,o=()=>64){if(Bd(n,t,i))return{ok:!1,reason:"done"};if(e<t.need)return{ok:!1,reason:"need"};n[t.id]=i,hi(s,t.reward.coins|0);let a={};for(let h in t.reward.items||{}){let u=vn(r,h,t.reward.items[h],o);u&&(a[h]=u)}return{ok:!0,coins:t.reward.coins|0,items:t.reward.items||{},leftovers:a}}function lr(n=new Date){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit"}).format(n)}var Vd={survival:{db:"hw_world",seedOffset:0},creative:{db:"hw_creative",seedOffset:1}},Nu=n=>n==="creative"?"creative":"survival",ky=n=>Vd[Nu(n)].db;function Fy(n,t,e){return n?n.isSet(e)?n.verify(t,e)?{ok:!0}:{ok:!1,reason:"wrong"}:{ok:!1,reason:"unset"}:{ok:!1,reason:"nopin"}}function Oy(n){let t=Nu(n)==="creative";return{creative:t,consume:!t,drops:!t,damage:!t,coins:!t,quizMobs:!t,portals:!t,trading:!t,breakTime:t?.08:null}}function Hd(n){return n.blocks.filter(t=>t.n&&t.placeable&&!["stele","bedrock","door_open"].includes(t.id)&&!t.portal&&!t.liquid&&!t.hidden).map(t=>t.id)}var zy=["grass","stone_bricks","planks","glass","wool_red","paper_yellow","lantern","door","flower_rose"];var Kd={};pi(Kd,{BREED_CAP:()=>Zd,LOVE_MS:()=>Vy,MAX_STAGE:()=>Nw,STAGE_SECONDS:()=>Dw,armorMax:()=>By,armorPoints:()=>ja,canTill:()=>Wd,eat:()=>jd,equip:()=>Uw,findMate:()=>Jd,harvest:()=>Xd,nearWater:()=>qd,reduceDamage:()=>Yd,stageAt:()=>Gd,wearArmor:()=>$d});var Dw=60,Nw=3;function Gd(n,t,e){let i=Math.floor((t-n)/1e3/(e?30:60));return Math.max(0,Math.min(3,i))}var Wd=(n,t)=>(n==="grass"||n==="dirt")&&t;function Xd(n,t=Math.random){return n>=3?[{id:"wheat",n:1},{id:"seeds",n:1+Math.floor(t()*2)}]:[{id:"seeds",n:1}]}function qd(n,t,e,i,s,r=4){for(let o=-r;o<=r;o++)for(let a=-r;a<=r;a++)for(let h of[0,-1])if(t(n(e+a,i+h,s+o)))return!0;return!1}function ja(n,t){return(n||[]).reduce((e,i)=>{let s=i&&t.get(i);return e+(s&&s.armor?s.armor.points:0)},0)}var By=(n,t)=>{let e=n&&t.get(n);return e&&e.armor?e.armor.dur||100:0};function $d(n,t,e,i=1){let s=[];return n.forEach((r,o)=>{if(!r)return;let a=(t[o]==null?By(r,e):t[o])-i;a<=0?(s.push(r),n[o]=null,t[o]=null):t[o]=a}),s}var Yd=(n,t)=>Math.max(0,Math.round(n*(1-Math.min(.8,t*.04))));function Uw(n,t,e,i){let s=e&&i.get(e);if(e&&(!s||!s.armor||s.armor.slot!==t))return{ok:!1};let r=n[t]||null;return n[t]=e||null,{ok:!0,old:r}}function jd(n,t,e){return n.hp>=e?!1:(n.hp=Math.min(e,n.hp+t),!0)}var Vy=3e4,Zd=12;function Jd(n,t,e){return n.find(i=>i!==t&&!i.gone&&i.type===t.type&&i.love&&e-i.love<Vy&&Math.hypot(i.p.x-t.p.x,i.p.z-t.p.z)<8)||null}var np={};pi(np,{apply:()=>Fu,duck:()=>cr,muted:()=>Za,rainLevel:()=>ep,scene:()=>tp,setVolume:()=>Ou,sfx:()=>dn,state:()=>kw,toggleMute:()=>Qd,unlock:()=>ku});var gn=null,Pr=null,Uu=null,Ro=null,wi=()=>window.HIAudio||null,Gy=()=>wi()?wi().get():{muted:!1,music:.35,sfx:.7};function ku(){try{wi()&&wi().unlock()}catch{}if(!gn){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;gn=new n,Pr=gn.createGain(),Pr.connect(gn.destination),Uu=gn.createBuffer(1,gn.sampleRate,gn.sampleRate);let t=Uu.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}gn.state==="suspended"&&gn.resume(),Fu()}function Fu(){if(Pr){let n=Gy();Pr.gain.setTargetAtTime(n.muted?0:n.sfx,gn.currentTime,.03)}}var Za=()=>Gy().muted;function Qd(){return wi()&&wi().toggle(),Fu(),Za()}function Ou(n){wi()&&wi().set(n),Fu()}function tp(n){try{wi()&&wi().scene(n)}catch{}}function cr(n){let t=wi();t&&(n&&cr.id==null?cr.id=t.duckStart():!n&&cr.id!=null&&(t.duckEnd(cr.id),cr.id=null))}function Wy(n,t,e,i,s){n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(i,t+e),n.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function Li(n,t,e,i,s,r,o){let a=gn.createOscillator(),h=gn.createGain();a.type=n,a.frequency.setValueAtTime(t,e),o&&a.frequency.exponentialRampToValueAtTime(o,e+i+r),Wy(h,e,i,s,r),a.connect(h),h.connect(Pr),a.start(e),a.stop(e+i+r+.05)}function ur(n,t,e,i,s,r=1){let o=gn.createBufferSource(),a=gn.createBiquadFilter(),h=gn.createGain();o.buffer=Uu,a.type=n,a.frequency.value=t,a.Q.value=r,Wy(h,e,.004,i,s),o.connect(a),a.connect(h),h.connect(Pr),o.start(e,Math.random()*.5),o.stop(e+s+.05)}var Hy={wood:(n,t)=>{Li("sine",190*t,n,.003,.16,.12,95*t),ur("bandpass",700*t,n,.08,.08,2)},stone:(n,t)=>{ur("highpass",1800*t,n,.1,.06),Li("triangle",140*t,n,.002,.08,.08,90*t)},sand:(n,t)=>{ur("lowpass",520*t,n,.12,.18)},glass:(n,t)=>{Li("sine",1900*t,n,.002,.08,.25,1500*t),ur("highpass",4200,n,.06,.12)},soft:(n,t)=>{ur("bandpass",850*t,n,.09,.1,.8)}};function dn(n,t="soft"){if(!gn||Za())return;let e=gn.currentTime+.005,i=Hy[t]||Hy.soft;switch(n){case"break":i(e,1),i(e+.05,.8);break;case"hit":i(e,1.15);break;case"place":i(e,1.3);break;case"step":{ur(t==="stone"?"highpass":"bandpass",t==="stone"?1500:650,e,t==="sand"?.05:.035,.06);break}case"pickup":Li("sine",880,e,.002,.07,.08,1320);break;case"chest":Li("triangle",160,e,.02,.07,.3,120),Li("sine",330,e+.12,.005,.05,.15);break;case"door":Li("sawtooth",120,e,.03,.04,.3,160),ur("lowpass",400,e+.25,.08,.1);break;case"eat":[0,.13,.26].forEach(s=>ur("bandpass",1200+Math.random()*600,e+s,.07,.07,1.5));break;case"trade":Li("triangle",659,e,.005,.08,.15),Li("triangle",988,e+.1,.005,.08,.25);break;case"coin":Li("sine",1319,e,.002,.08,.08),Li("sine",1976,e+.07,.002,.08,.22);break;case"hurt":Li("triangle",300,e,.005,.1,.18,200);break;default:break}}function ep(n){if(gn){if(!Ro&&n>.01){let t=gn.createBufferSource(),e=gn.createBiquadFilter(),i=gn.createBiquadFilter(),s=gn.createGain();t.buffer=Uu,t.loop=!0,e.type="lowpass",e.frequency.value=2600,i.type="highpass",i.frequency.value=400,s.gain.value=0,t.connect(i),i.connect(e),e.connect(s),s.connect(Pr),t.start(),Ro={s:t,g:s}}Ro&&Ro.g.gain.setTargetAtTime(.06*n,gn.currentTime,.4)}}var kw=()=>({ctx:gn?gn.state:"none",hi:wi()?wi().state():null,rain:Ro?+Ro.g.gain.value.toFixed(3):0});var lp={};pi(lp,{HI_SCENE:()=>sp,createWeather:()=>rp,precipFor:()=>ap,sceneFor:()=>ip,soundOf:()=>hr,stepWeather:()=>op});function hr(n){if(!n)return"soft";let t=n.pattern||"";return t==="glass"||t==="stained"||t==="ice"?"glass":t==="sand"||t==="snow"||n.id==="sand"||n.id==="farmland"?"sand":n.tool==="axe"||t==="planks"||t==="log"||t==="door"?"wood":n.tool==="pickaxe"?"stone":"soft"}function ip({day:n,underground:t}){return t?"cave":n<.25?"night":"calm"}var sp={calm:"hub",night:"night",cave:"cave"};function rp(n=Math.random){return{kind:"clear",left:180+n()*300,level:0}}function op(n,t,e=Math.random){n.left-=t,n.left<=0&&(n.kind==="clear"?(n.kind="rain",n.left=60+e()*90):(n.kind="clear",n.left=180+e()*300));let i=n.kind==="rain"?1:0;return n.level+=Math.sign(i-n.level)*Math.min(Math.abs(i-n.level),t/6),n}function ap(n,t){return!t||t.level<=.01||n==="desert"?null:n==="snow"||n==="snowfield"?"snow":"rain"}var Fw=[1,2,4,6,8];function Co(n,t){if(t&&(t.type==="rod"||t.type==="bow")&&(t=null),!n||n.hardness<0)return{time:1/0,harvest:!1,usesTool:!1};let e=.25+n.hardness*.55,i=n.tier|0,r=!!(t&&n.tool&&t.type===n.tool)?t.tier:0;return i>0&&r<i?{time:e*3,harvest:!1,usesTool:!!t&&t.type!=="sword"}:{time:Math.max(.1,e/Fw[r]),harvest:!0,usesTool:!!t&&t.type!=="sword"}}function fr(n,t,e,i=1){let s=n.slots[t];if(!s)return{broke:!1};let r=e.toolOf(s.id);if(!r)return{broke:!1};let o=r.durability;return s.dur=(s.dur==null?o:s.dur)-i,s.dur<=0?(n.slots[t]=null,{broke:!0,id:s.id}):{broke:!1,left:s.dur,max:o}}function Xy(n,t){if(!n)return null;let e=t.toolOf(n.id),i=!e&&t.get(n.id),s=e?e.durability:i&&i.armor?i.armor.dur||100:0;if(!s)return null;let r=n.dur==null?s:n.dur;return{left:r,max:s,frac:r/s}}var pp={};pi(pp,{collect:()=>fp,createFurnace:()=>cp,dismantle:()=>dp,start:()=>up,tick:()=>hp});function cp(){return{fuel:0,jobs:[],done:{}}}function up(n,t,e,i=4){if(ci(t,e.in)<1)return{ok:!1,reason:"materials"};let s=n.jobs.length;if(n.fuel-s<1){if(ci(t,"coal")<1)return{ok:!1,reason:"fuel"};Ds(t,"coal",1),n.fuel+=i}return Ds(t,e.in,1),n.jobs.push({in:e.in,out:e.out,left:e.time}),{ok:!0}}function hp(n,t){for(;t>0&&n.jobs.length;){let e=n.jobs[0],i=Math.min(t,e.left);e.left-=i,t-=i,e.left<=1e-9&&(n.jobs.shift(),n.fuel-=1,n.done[e.out]=(n.done[e.out]||0)+1)}return n}function fp(n,t,e=()=>64){let i=0;for(let s of Object.keys(n.done)){let r=vn(t,s,n.done[s],e);i+=n.done[s]-r,r?n.done[s]=r:delete n.done[s]}return i}function dp(n){let t=Object.assign({},n.done);for(let e of n.jobs)t[e.in]=(t[e.in]||0)+1;return t}var bp={};pi(bp,{MAX_HP:()=>Ja,REGEN_EVERY:()=>zw,SAFE_FALL:()=>Ow,createHealth:()=>mp,damage:()=>yp,fallDamage:()=>gp,hearts:()=>vp,regen:()=>xp,respawnPoint:()=>_p});var Ja=20,Ow=4,zw=4;function mp(n=20){return{hp:Math.max(0,Math.min(20,n)),regenT:0}}function gp(n,{water:t=!1,flying:e=!1}={}){return t||e||n<=4?0:Math.floor((n-4)/2)+1}function yp(n,t){return t>0&&(n.hp=Math.max(0,n.hp-t),n.regenT=0),n.hp<=0}function xp(n,t){return n.hp<=0||n.hp>=20?(n.regenT=0,!1):(n.regenT+=t,n.regenT>=4?(n.regenT-=4,n.hp=Math.min(20,n.hp+1),!0):!1)}function _p(n,t,e){return n&&e?{x:n.x+.5,y:n.y+1,z:n.z+.5}:{x:t.x,y:t.y,z:t.z}}function vp(n){let t=[];for(let e=0;e<20/2;e++){let i=n-e*2;t.push(i>=2?"full":i===1?"half":"empty")}return t}var zu={animal:8,quiz:4};function qy(){return{list:[],nextId:1}}var Ka=(n,t)=>n.list.reduce((e,i)=>e+(i.kind===t&&!i.gone?1:0),0);function $y(n,t,e){let i={id:n.nextId++,type:t.id,kind:t.kind,def:t,p:{x:e.x,y:e.y,z:e.z},v:{x:0,y:0,z:0},yaw:0,hp:t.hp||2,t:0,turn:0,gone:!1,busy:!1,onGround:!1};return n.list.push(i),i}function Yy(n,t){return n<.2&&!t}function jy(n,t,e){return n.tame?!1:n.kind==="quiz"?t>.45||e>48:e>72}function Zy(n,t,e,i){let s=n.def,r=t.x-n.p.x,o=t.z-n.p.z,a=Math.hypot(r,o);if(n.t+=e,n.held>0){n.held-=e,n.v.x=0,n.v.z=0,n.yaw=Math.atan2(-r,-o);return}if(n.busy){n.v.x=0,n.v.z=0,n.kind==="villager"&&(n.yaw=Math.atan2(-r,-o));return}if(n.home){let h=n.home.x-n.p.x,u=n.home.z-n.p.z,p=Math.hypot(h,u);if(p>10){n.yaw=Math.atan2(-h,-u),n.v.x=h/p*s.speed,n.v.z=u/p*s.speed,n.t=0,n.turn=1;return}}if(n.kind==="quiz"&&a<16){n.yaw=Math.atan2(-r,-o);let h=a>1.6?s.speed:0;n.v.x=r/(a||1)*h,n.v.z=o/(a||1)*h;return}n.t>=n.turn&&(n.t=0,n.turn=2+i()*4,i()<.35?(n.v.x=0,n.v.z=0):(n.yaw=i()*Math.PI*2,n.v.x=-Math.sin(n.yaw)*s.speed,n.v.z=-Math.cos(n.yaw)*s.speed))}function Jy(n,t,e){if(n.kind!=="animal"||n.gone)return null;if(n.hp-=t?n.hp:1,n.hp>0)return{drops:null};n.gone=!0;let i=n.def.drops||{},s=(i.min||1)+Math.floor(e()*((i.max||1)-(i.min||1)+1));return{drops:i.id?{id:i.id,n:s}:null,meat:n.def.meat?{id:n.def.meat,n:1}:null}}var Ky=(n,t)=>n?(t?2:1)+1:0;function Lr(n,t,e,i,s){let r=[e.x-i/2,e.y,e.z-i/2],o=[e.x+i/2,e.y+s,e.z+i/2],a=[n.x,n.y,n.z],h=[t.x,t.y,t.z],u=0,p=1/0;for(let f=0;f<3;f++){if(Math.abs(h[f])<1e-9){if(a[f]<r[f]||a[f]>o[f])return null;continue}let d=(r[f]-a[f])/h[f],g=(o[f]-a[f])/h[f];if(d>g&&([d,g]=[g,d]),u=Math.max(u,d),p=Math.min(p,g),u>p)return null}return u}function Qy(n){return Object.keys(n||{}).filter(t=>n[t]&&!n[t].d).sort((t,e)=>(n[e].u||0)-(n[t].u||0))}var tx=n=>`../hero-island/?map=${encodeURIComponent(n)}&from=world`;function ex(n,t){let e=new Set(t||[]);return(Array.isArray(n)?n:[]).filter(i=>i&&i.id&&!e.has(i.id))}function nx(n,t,e,i,s=()=>64){let r=(t||[]).find(u=>u.map===n.map);if(!r)return{ok:!1,coins:0,items:{},leftovers:{}};let o=r.reward.coins|0,a=Object.assign({},r.reward.items),h={};hi(i,o);for(let u in a){let p=vn(e,u,a[u],s);p&&(h[u]=p)}return{ok:!0,coins:o,items:a,leftovers:h,name_zh:r.name_zh}}function ix(n,t,e){let i=new Set;for(let r of Array.isArray(n)?n:[])r&&r.map&&i.add(r.map);let s=t&&t.defeated;if(s)for(let r of e||[])r.boss&&s[r.boss]&&i.add(r.map);return i}function Mp(n,t,e){let i=(t||[]).findIndex(r=>r.map===n);if(i<0)return{ok:!1,need:null};if(i===0)return{ok:!0};let s=t[i-1];return e.has(s.map)?{ok:!0}:{ok:!1,need:s}}function sx(n,t){let e=(n||[]).findIndex(i=>!t.has(i.map));return e<=0?null:Mp(n[e].map,n,t).ok?n[e]:null}var Ep={};pi(Ep,{BOOST:()=>cx,CHARGE_T:()=>lx,COOLDOWN:()=>Sp,FULL:()=>Bu,GRAV:()=>ox,LIFE:()=>ax,SPEED:()=>rx,chargeOf:()=>Vu,shoot:()=>wp,step:()=>Ap});var rx=26,ox=9,ax=2.5,Sp=.45,lx=1,cx=14,Bu=.95,Vu=n=>Math.max(0,Math.min(1,(n-.12)/(lx-.12)));function wp(n,t,e=0){let i=Math.hypot(t.x,t.y,t.z)||1,s=Math.max(0,Math.min(1,e||0)),r=rx+cx*s;return{p:{x:n.x,y:n.y,z:n.z},v:{x:t.x/i*r,y:t.y/i*r+1,z:t.z/i*r},age:0,power:s>=Bu?2:1}}function Ap(n,t,e,i){n.age+=t,n.v.y-=ox*t;let s=n.v.x*t,r=n.v.y*t,o=n.v.z*t,a=Math.hypot(s,r,o)||1e-6,h={x:s/a,y:r/a,z:o/a},u=null,p=a;for(let f of i){let d=Lr(n.p,h,f.p,f.w,f.h);d!=null&&d<=p&&(p=d,u=f)}if(u)return{hit:"mob",target:u.ref};for(let f=1;f<=4;f++){let d=n.p.x+s*f/4,g=n.p.y+r*f/4,v=n.p.z+o*f/4;if(e(Math.floor(d),Math.floor(g),Math.floor(v)))return n.p={x:n.p.x+s*(f-1)/4,y:n.p.y+r*(f-1)/4,z:n.p.z+o*(f-1)/4},{hit:"block"}}return n.p.x+=s,n.p.y+=r,n.p.z+=o,n.age>ax?{hit:"gone"}:null}var Dp={};pi(Dp,{FOLLOW:()=>ux,GUARD:()=>hx,MAX:()=>Dr,TELEPORT:()=>Tp,feed:()=>Rp,foodsOf:()=>Hu,guardTarget:()=>Ip,isPet:()=>Nr,petName:()=>Io,serialize:()=>Pp,steer:()=>Cp,valid:()=>Lp});var Io=n=>Array.from(String(n??"").replace(/[\u0000-\u001f<>]/g,"").trim()).slice(0,12).join("");var Dr=4,ux=2.5,Tp=20,hx=10,Nr=n=>!!(n&&n.def&&n.def.pet),Hu=n=>[].concat(n.food||[]);function Rp(n,t,e){if(!Nr(n)||n.tame||!Hu(n.def).includes(t))return{ok:!1};let i=n.def.tameNeed||2;return n.fed=(n.fed||0)+1,n.fed<i?{ok:!0,tamed:!1,fed:n.fed,need:i}:e>=Dr?(n.fed=i-1,{ok:!0,tamed:!1,full:!0,fed:n.fed,need:i}):(n.tame=!0,n.sit=!1,{ok:!0,tamed:!0,fed:n.fed,need:i})}function Cp(n,t,e,i){if(n.t+=e,n.sit){n.v.x=0,n.v.z=0;return}let s=i||t,r=s.x-n.p.x,o=s.z-n.p.z,a=Math.hypot(r,o);if(a>(i?1.1:ux)){let u=n.def.speed*(a>6?3:1.6);n.yaw=Math.atan2(-r,-o),n.v.x=r/a*u,n.v.z=o/a*u}else n.v.x=0,n.v.z=0,n.yaw=Math.atan2(-(t.x-n.p.x),-(t.z-n.p.z))}function Ip(n,t){let e=null,i=hx;for(let s of t){if(s.kind!=="quiz"||s.gone)continue;let r=Math.hypot(s.p.x-n.p.x,s.p.z-n.p.z);r<i&&(i=r,e=s)}return e}var Pp=n=>n.filter(t=>Nr(t)&&t.tame&&!t.gone).slice(0,Dr).map(t=>Object.assign({type:t.type,x:t.p.x,y:t.p.y,z:t.p.z,sit:!!t.sit},t.name?{name:t.name}:null)),Lp=n=>(Array.isArray(n)?n:[]).filter(t=>t&&typeof t.type=="string"&&[t.x,t.y,t.z].every(Number.isFinite)).slice(0,Dr).map(t=>{let e=Io(t.name),i={type:t.type,x:t.x,y:t.y,z:t.z,sit:!!t.sit};return e&&(i.name=e),i});var Ki=["easy","mid","hard"],Gu={easy:"\u7B2C 1 \u7D1A\u30FB\u7C21\u55AE",mid:"\u7B2C 2 \u7D1A\u30FB\u4E2D\u7B49",hard:"\u7B2C 3 \u7D1A\u30FB\u6311\u6230"},Wu=3,Po=n=>Ki.includes(n&&n.lv)?n.lv:"mid";function Qa(n,t){let e=new Set([Ki[0]]);for(let i=1;i<Ki.length;i++){let s=n.filter(o=>Po(o)===Ki[i-1]&&t(o)).length,r=n.some(o=>Po(o)===Ki[i]&&t(o));(e.has(Ki[i-1])&&s>=Wu||r)&&e.add(Ki[i])}return e}function fx(n,t,e){let i=Ki.indexOf(e);return i<=0||Qa(n,t).has(e)?0:Math.max(1,Wu-n.filter(s=>Po(s)===Ki[i-1]&&t(s)).length)}function Np(n,t,e,i){return e["book:"+t.id]===i?0:(n.books||[]).filter(r=>e["book:"+r.id]===i).length<(n.dailyCap??1/0)?n.coins|0:0}var Op={};pi(Op,{COLORS:()=>Gw,check:()=>kp,checkRule:()=>dx,describe:()=>Up,doneToday:()=>$u,inArea:()=>Xu,levelOpen:()=>qu,matches:()=>el,offersFor:()=>Fp});var Gw=["red","orange","yellow","green","cyan","blue","purple","pink","white"],Ww={rose:"red",marigold:"orange",dandelion:"yellow",hydrangea:"cyan",cornflower:"blue",lavender:"purple",peony:"pink"},tl=(n,...t)=>t.some(e=>n===e||n.startsWith(e+"_"));function Up(n){let t=new Set,e=null,i=n.match(/_(red|orange|yellow|green|cyan|blue|purple|pink)$/);i&&(e=i[1]),n.startsWith("flower_")&&(t.add("flower"),e=Ww[n.slice(7)]||null),(n==="wool"||n==="snow_block"||n==="checker_white")&&(e="white"),tl(n,"bricks","slab_bricks","stairs_bricks")&&(e="red"),tl(n,"glass")&&t.add("window"),(n==="door"||n==="door_open")&&t.add("door"),tl(n,"wool")&&t.add("wool"),tl(n,"carpet")&&t.add("carpet"),/^(planks|spruce_planks|log|spruce_log|(slab|stairs)_(spruce_)?planks.*|crate|barrel)$/.test(n)&&t.add("wood"),/^(stone|cobblestone|mossy_cobblestone|smooth_stone|polished_stone|chiseled_stone|.*stone_bricks|(slab|stairs)_(cobblestone|stone_bricks).*)$/.test(n)&&t.add("stone"),(["torch","lamp","lantern","paper_lantern","sea_lantern"].includes(n)||tl(n,"paper_lantern"))&&t.add("light");for(let s of["bed","chest","bookshelf","crafting_table","furnace","ladder","scaffold","hay_bale"])n===s&&t.add(s);return{kinds:t,color:e}}function el(n,t){if(!t)return!0;let e=Up(n),i=[].concat(t.kind||[]);return!(i.length&&!i.some(s=>e.kinds.has(s))||t.color&&!(t.color==="*"?e.color&&e.color!=="white":e.color===t.color)||t.ids&&!t.ids.includes(n)||t.not&&t.not.some(s=>e.kinds.has(s)))}function dx(n,t){let e=n.filter(h=>el(h.id,t.a||t.m)),i=t.b?n.filter(h=>el(h.id,t.b)):null,s=new Map(n.map(h=>[h.x+","+h.y+","+h.z,h])),r=(h,u,p)=>s.get(h+","+u+","+p),o=0,a=t.min??1;if(t.t==="count")o=e.length;else if(t.t==="line"){let h=new Set(e.map(u=>u.x+","+u.y+","+u.z));for(let u of e)for(let[p,f]of[[1,0],[0,1]]){if(h.has(u.x-p+","+u.y+","+(u.z-f)))continue;let d=0;for(;h.has(u.x+p*d+","+u.y+","+(u.z+f*d));)d++;o=Math.max(o,d)}}else if(t.t==="tall"){let h=new Set(e.map(p=>p.x+","+p.y+","+p.z)),u=new Set;for(let p of e){let f=0;for(;h.has(p.x+","+(p.y+f)+","+p.z);)f++;f>=t.h&&u.add(p.x+","+p.z)}o=u.size}else if(t.t==="near"){let h=t.d??1;o=e.filter(u=>i.some(p=>p!==u&&Math.abs(u.x-p.x)<=h&&Math.abs(u.z-p.z)<=h&&Math.abs(u.y-p.y)<=1)).length}else if(t.t==="on")o=e.filter(h=>{let u=r(h.x,h.y-1,h.z);return u&&el(u.id,t.b)}).length;else if(t.t==="top")o=e.filter(h=>{let u=0;for(let p=r(h.x,h.y-1,h.z);p&&el(p.id,t.b);p=r(h.x,h.y-1-u,h.z))u++;return u>=t.h}).length;else if(t.t==="height")o=n.length?Math.max(...n.map(h=>h.y))-Math.min(...n.map(h=>h.y))+1:0;else if(t.t==="colors"){let h={};for(let u of e){let p=Up(u.id).color;p&&(h[p]=(h[p]||0)+1)}o=Object.values(h).filter(u=>u>=(t.each||1)).length}return{ok:o>=a,have:o,need:a}}var kp=(n,t)=>{let e=t.rules.map(i=>Object.assign({en:i.en},dx(n,i)));return{ok:e.every(i=>i.ok),res:e}},Xu=(n,t,e,i,s)=>Math.abs(e-n.x)<=t.r&&Math.abs(s-n.z)<=t.r&&i>=n.y-t.down&&i<=n.y+t.up,qu=(n,t,e)=>t<=1||e>=(n.unlock||{})["lv"+t];function Fp(n,t,e,i,s,r,o=()=>!1){let a=Iu(n.builds.filter(_=>qu(n,_.lv,s)),o),h=a.filter(_=>!o(_)).length,u=a.slice(0,Math.max(h,Math.min(2,a.length)));if(!u.length)return[];let[p,f]=String(t).split(",").map(Number),d=Number(String(i).replace(/\D/g,""))%9973,g=_=>r(5151,(p|0)+d,e*13+_,f|0),v=Math.floor(g(1)*u.length),m=(v+1+Math.floor(g(2)*(u.length-1)))%u.length;return u.length>1?[u[v],u[m]]:[u[v]]}var $u=(n,t)=>n.buildDay&&n.buildDay.d===t?n.buildDay.n|0:0;var qp={};pi(qp,{AILab:()=>Qi.default,DEF_NAME:()=>Zu,MAX_DIST:()=>ju,NAME_MAX:()=>nl,SAFE_R:()=>zp,STEP_S:()=>Bp,bagSave:()=>Qu,bestTool:()=>yx,facing:()=>Wp,flagOf:()=>gx,grow:()=>Gp,load:()=>Hp,makeWorld:()=>Xp,outOf:()=>Ku,toolbox:()=>Vp,unlocks:()=>Ju});var Qi=A_(mx(),1);var zp=4,ju=24,Bp=.5,nl=6,Zu="\u5C0F\u65B9";function Ju(n){let t=null;try{t=typeof n=="string"?JSON.parse(n):n}catch{t=null}let e=Qi.default.unlocks(t);return{ok:Qi.default.robotUnlocked(t),blocks:e.blocks,caps:e.caps}}var Vp=n=>["bot_start"].concat(n.blocks);function Hp(n,t,e=9){n=n&&typeof n=="object"?n:{};let i=Rr(e);return(Array.isArray(n.bag)?n.bag:[]).forEach(s=>{if(s&&typeof s.id=="string"&&t.get(s.id)&&s.count>0){let r=i.slots.indexOf(null);r>=0&&(i.slots[r]={id:s.id,count:Math.min(s.count|0,t.maxStack(s.id))},Number.isFinite(s.dur)&&(i.slots[r].dur=s.dur))}}),{given:!!n.given,out:Ku(n.out),bag:i,name:typeof n.name=="string"?n.name.slice(0,nl):"",flag:gx(n.flag)}}var gx=n=>Array.isArray(n)&&n.length===3&&n.every(Number.isInteger)?n.slice():null,Ku=n=>n&&[n.x,n.y,n.z].every(Number.isInteger)?{x:n.x,y:n.y,z:n.z,d:n.d&3}:null,Qu=n=>n.slots.filter(Boolean).map(t=>Number.isFinite(t.dur)?{id:t.id,count:t.count,dur:t.dur}:{id:t.id,count:t.count});function Gp(n,t){for(;n.slots.length<t;)n.slots.push(null);return n}function Wp(n){let t=-Math.sin(n),e=-Math.cos(n);return Math.abs(t)>Math.abs(e)?t>0?1:3:e>0?2:0}function yx(n,t,e){let i=-1,s=-1;return n.slots.forEach((r,o)=>{let a=r&&t.toolOf(r.id);a&&e&&a.type===e.tool&&a.tier>s&&(s=a.tier,i=o)}),i}function Xp(n){let t=n.reg,e=g=>t.maxStack(g),i=n.WH||128,s=()=>n.caps||{},r=(g,v)=>{let m=n.spawn;return!!m&&Math.abs(g-Math.floor(m.x))<=zp&&Math.abs(v-Math.floor(m.z))<=zp},o=()=>n.player&&n.player(),a=(n.pw||.6)/2,h=(g,v,m)=>g+1>m.x-a&&g<m.x+a&&v+1>m.z-a&&v<m.z+a,u=(g,v,m)=>{let _=o();return!!_&&h(g,m,_)&&v+1>_.y&&v<_.y+(n.ph||1.8)},p=(g,v,m)=>{let _=o();return!!_&&h(g,m,_)&&v===Math.floor(_.y-.01)},f=null;return{get(g,v,m){let _=t.get(n.get(g,v,m));return _&&_.n?_.id:null},set(g,v,m,_){n.set(g,v,m,_?t.num(_):0),f&&f.x===g&&f.y===v&&f.z===m&&(f.slot>=0&&fr(n.bag,f.slot,t),f=null)},solid(g){let v=g&&t.get(g);return!!(v&&v.solid)},liquid(g){let v=g&&t.get(g);return!!(v&&v.liquid)},inBounds(g,v,m){if(v<1||v>=i-1)return!1;let _=o();return!n.ready(g,m)||_&&Math.hypot(g+.5-_.x,m+.5-_.z)>ju?"far":!0},canDig(g,v,m,_){let x=t.get(_);if(f=null,r(g,m)||v<=1||u(g,v,m)||p(g,v,m)||x&&(x.interact||x.portal))return"safe";if(!x||x.hardness<0||x.id==="bedrock")return"hard";if(n.creative)return!0;let T=s().mine===!1?-1:yx(n.bag,t,x),O=T>=0?t.toolOf(n.bag.slots[T].id):null;return Co(x,O).harvest?(f={x:g,y:v,z:m,slot:O?T:-1},!0):"tool"},canPlace(g,v,m){return r(g,m)||u(g,v,m)?"safe":!0},has(g){let v=t.get(g);return!v||!v.placeable?0:n.creative?64:ci(n.bag,g)},take(g){return n.creative?!0:Ds(n.bag,g,1)},give(g){return vn(n.bag,g,1,e)===0},room(g){return Cr(n.bag,g,1,e)},dropOf(g){return n.creative?null:t.dropOf(t.num(g))},moved(g){s().pick!==!1&&n.pickup&&n.pickup(g)},name(g){return t.name(g)},get flag(){return n.flag||null}}}var xx={},Lo=n=>xx[n]||(xx[n]=(()=>{let t=new Gn({color:n});return t.userData.base=new Pe(n),t})()),$p=n=>[0,-Math.PI/2,Math.PI,Math.PI/2][n&3];function _x(n={}){let t=new wn,e=new wn;t.add(e);let i=(a,h,u,p,f,d,g,v=e)=>{let m=new $e(new ln(a,h,u),Lo(p));return m.position.set(f,d,g),v.add(m),m};for(let a of[-1,1]){i(.2,.16,.62,"#3A4440",a*.24,.08,0);for(let h=-1;h<=1;h++)i(.21,.04,.08,"#5E6660",a*.24,.17,h*.2)}i(.62,.32,.56,"#F2E6C8",0,.34,0),i(.2,.08,.04,"#E0352B",0,.38,-.29);let s=new wn;s.position.set(0,.5,0),e.add(s),i(.56,.3,.5,"#F2E6C8",0,.15,0,s),i(.44,.2,.03,"#3FB8B0",0,.15,-.26,s);for(let a of[-1,1])i(.07,.07,.02,"#163332",a*.1,.17,-.28,s);i(.03,.14,.03,"#26302A",0,.37,0,s);let r=new $e(new ya(.055,10,8),Lo("#E0352B"));r.position.set(0,.47,0),s.add(r);for(let a of[-1,1])i(.05,.12,.16,"#D9CBA8",a*.3,.15,0,s);let o=[-1,1].map(a=>{let h=new wn;h.position.set(a*.36,.46,0),e.add(h);let u=new $e(new ln(.1,.26,.1),Lo("#D9CBA8"));return u.position.y=-.11,h.add(u),h});return t.userData={body:e,head:s,arms:o,ball:r},n.name&&Yp(t,n.name),t}function vx(){let n=new wn,t=new $e(new ma(.04,.04,1.3,6),Lo("#5E4630"));t.position.y=.65,n.add(t);let e=new $e(new ln(.5,.32,.03),Lo("#E0352B"));e.position.set(.27,1.1,0),n.add(e);let i=new $e(new ln(.5,.06,.5),Lo("#F2C46B"));return i.position.y=.03,n.add(i),n}function Yp(n,t){if(n.userData.tag&&(n.remove(n.userData.tag),n.userData.tag.material.map.dispose(),n.userData.tag=null),!t)return;let e=document.createElement("canvas");e.width=256,e.height=64;let i=e.getContext("2d");i.font='bold 34px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';let s=Math.min(240,i.measureText(t).width+28);i.fillStyle="rgba(255,253,247,.95)",i.fillRect((256-s)/2,8,s,48),i.strokeStyle="#26302A",i.lineWidth=3,i.strokeRect((256-s)/2,8,s,48),i.fillStyle="#26302A",i.textAlign="center",i.textBaseline="middle",i.fillText(t,128,33);let r=new oi(e);r.colorSpace=Sn;let o=new hs(new Hi({map:r,depthWrite:!1,transparent:!0}));o.scale.set(.9,.225,1),o.position.y=1.18,o.renderOrder=3,n.add(o),n.userData.tag=o}function jp(n,t,e,i=0){let s=n.userData;if(!s.body)return;s.body.position.y=t==="walk"?Math.abs(Math.sin(e*Math.PI))*.06:0,s.head.rotation.y=t==="shake"?Math.sin(e*Math.PI*4)*.45:0,s.head.rotation.x=t==="dig"?Math.sin(e*Math.PI)*.25:0;let r=t==="dig"||t==="place"?-Math.sin(e*Math.PI)*1.4:t==="walk"?Math.sin(e*Math.PI*2)*.4:0;s.arms[0].rotation.x=r,s.arms[1].rotation.x=t==="walk"?-r:r,s.ball.position.y=.47+(t==="idle"?Math.sin(i*3)*.015:0)}var xs={};function Do(n){return xs[n]||(xs[n]=new Gn({color:n,transparent:!0}),xs[n].userData.base=new Pe(n)),xs[n]}var il=null;function Xw(){if(il)return il;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d");return t.fillStyle="#26302A",t.fillRect(0,0,64,64),t.fillStyle="#EFEBDD",t.beginPath(),t.ellipse(20,28,8,10,0,0,7),t.ellipse(44,28,8,10,0,0,7),t.fill(),t.fillStyle="#151714",t.beginPath(),t.arc(22,31,4,0,7),t.arc(46,31,4,0,7),t.fill(),t.fillStyle="#E0352B",t.font="bold 18px sans-serif",t.textAlign="center",t.fillText("?",32,58),il=new oi(n),il.colorSpace=Sn,il}function bx(n,t){let e=new wn,i=n.colors,[s,r]=n.size,o=(h,u,p,f,d,g,v,m)=>{let _=new $e(new ln(h,u,p),m||Do(f));return _.position.set(d,g,v),e.add(_),_},a=[];if(n.kind==="villager"){for(let u of[-.13,.13]){let p=o(.2,.6,.22,i.leg,u,.6,0);p.geometry.translate(0,-.6/2,0),a.push(p)}o(.56,.78,.34,t||i.body,0,.6+.39,0);for(let u of[-.36,.36])o(.16,.62,.18,t||i.body,u,1.3399999999999999,0).geometry.translate(0,-.27,0);o(.42,.42,.4,i.head,0,.6+.78+.22,0),o(.5,.1,.48,i.hat,0,.6+.78+.46,0),o(.32,.14,.3,i.hat,0,.6+.78+.56,0),o(.08,.12,.06,"#C9A27A",0,.6+.78+.18,-.22)}else if(n.kind==="quiz"){let h=o(s,r*.72,s*.8,i.body,0,r*.36+.12,0);xs.__face||(xs.__face=new Gn({map:Xw(),transparent:!0}),xs.__face.userData.base=new Pe("#ffffff"));let u=[Do(i.head),Do(i.head),Do(i.head),Do(i.head),Do(i.head),xs.__face],p=new $e(new ln(s*.9,s*.8,s*.8),u);p.position.set(0,r*.72+s*.4,0),e.add(p),a.push(o(.18,.24,.18,i.head,-.2,.12,0),o(.18,.24,.18,i.head,.2,.12,0))}else if(n.shape==="upright"){let u=r-.1-s*.5,p=s*.62;o(s,u,s*.8,i.body,0,.1+u/2,0),o(s*.62,u*.8,.02,i.patch,0,.1+u*.45,-s*.41);let f=o(p,p,p,i.head,0,.1+u+p/2,-.04);o(p*.7,p*.5,.02,i.patch,0,f.position.y-p*.05,f.position.z-p/2-.01);for(let d of[-p*.2,p*.2])o(.05,.06,.02,"#151714",d,f.position.y+p*.08,f.position.z-p/2-.02);o(.1,.06,.12,i.beak,0,f.position.y-p*.12,f.position.z-p/2-.06);for(let d of[-1,1]){let g=o(.06,u*.6,s*.4,i.body,d*(s/2+.03),.1+u*.55,0);g.rotation.z=d*.25}for(let d of[-s*.2,s*.2]){let g=o(.14,.1,.2,i.leg,d,.1,-.04);g.geometry.translate(0,-.1/2,0),a.push(g)}}else{let h=r<1&&n.id!=="chicken",u=n.id==="chicken"?.25:h?r*.35:.45,p=r-u-(n.id==="chicken"?.15:.25);o(s,p,n.id==="chicken"?s:s*1.35,i.body,0,u+p/2,0),i.patch&&o(s*.5,p*.55,.02+s*1.36,i.patch,s*.12,u+p*.55,0);let f=n.id==="chicken"?.3:h?.32:.45,d=o(f,f,f,i.head,0,u+p+f*.25,-(n.id==="chicken"?s*.35:s*.75));if(i.ear)for(let _ of[-f*.3,f*.3])o(f*.26,f*.3,f*.16,i.ear,_,d.position.y+f*.6,d.position.z);if(i.eye)for(let _ of[-f*.24,f*.24])o(f*.24,f*.26,.02,i.eye,_,d.position.y+f*.05,d.position.z-f/2-.01);if(n.pet){let _=o(.08,.08,.32,i.body,0,u+p*.85,s*.68+.12);_.rotation.x=n.id==="cat"?.7:.35}i.comb&&(o(.08,.12,.14,i.comb,0,d.position.y+f/2+.05,d.position.z),o(.12,.06,.12,"#D9A63A",0,d.position.y-.02,d.position.z-f/2-.05));let g=n.id==="chicken"?.06:.18,v=n.id==="chicken"?0:s*.45,m=s*.3;for(let[_,x]of n.id==="chicken"?[[-.1,0],[.1,0]]:[[-m,-v],[m,-v],[-m,v],[m,v]]){let T=o(g,u,g,i.leg,_,u/2,x);T.geometry.translate(0,-u/2,0),T.position.y=u,a.push(T)}}return e.userData.legs=a,e}function Mx(n){for(let t in xs){let e=xs[t];e.color.copy(e.userData.base).multiplyScalar(n)}}function th(n,t,e){n.position.set(t.p.x,t.p.y,t.p.z),n.rotation.y=t.yaw;let i=Math.hypot(t.v.x,t.v.z)>.05,s=i?Math.sin(e*8+t.id)*.5:0;if(n.userData.legs.forEach((r,o)=>{r.rotation.x=o%2?s:-s}),t.kind==="quiz"&&(n.position.y+=Math.sin(e*3+t.id)*.05),t.gone){let r=Math.max(.01,1-t.goneT*3);n.scale.setScalar(r),n.rotation.y+=t.goneT*12}}var eh="333521a84e",qw="81fdde6027",sh=new URLSearchParams(location.search),$w=720,nh=5,Ex={boat:-.85,minecart:-.6,horse:.75},Tx=[[0,0,0,1,.1,1]],Rx=[[0,0,0,1,.5,1]],Yw=[[0,0,0,1,1,1]],jw=[[.3,0,.3,.7,.7,.7]],Zw=20261008,ih=sh.get("test")==="1"||window.__HW_TEST__===!0,Jw=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,c={touch:Jw,started:!1,paused:!0,overlay:null,p:{x:.5,y:40,z:.5},v:{x:0,y:0,z:0},yaw:0,pitch:-.2,fly:!1,onGround:!1,eyeOff:0,view:"fp",sel:0,time:.08,keys:{},joy:{x:0,y:0,active:!1},jumpHeld:!1,downHeld:!1,mining:{active:!1,src:"center",sx:0,sy:0,k:"",t:0},placeRepeat:0,dirty:new Set,dirtyMeta:!1,frames:[],drops:[],portalLock:!0};function Wn(n,t){try{let e=localStorage.getItem(n);return e??t}catch{return t}}function Di(n,t){try{localStorage.setItem(n,t)}catch{}}async function Kw(){let n=Nu(Wn("hw_mode","survival")),t=Oy(n),e=!t.creative&&Wn("hw_dim","overworld")==="shadow"?"shadow":"overworld",i=l=>e==="shadow"&&/^hw_(furnaces|chests|crops|map|vehicles)$/.test(l)?l+"_s":l,s=e==="shadow"?"hw_chunk_s:":"hw_chunk:";by(ky(n));let[r,o,a,h,u,p,f,d,g,v]=await Promise.all(["data/blocks.json","data/recipes.json","data/mobs.json","data/portals.json","data/structures.json","data/trades.json","data/life.json","data/quests.json","data/books.json","data/builds.json"].map(l=>fetch(l,{cache:"no-cache"}).then(y=>y.json()))),m=_g(r),_=o.recipes||[],x=l=>m.maxStack(l),T={};try{let[l,y,b,E,P,X,tt,xt,lt,bt,Kt,we,Te]=await Promise.all(["hw_meta","hw_player","hw_inventory","hw_coins","hw_furnaces","hw_portal_claimed","hw_quests","hw_chests","hw_crops","hw_ach","hw_map","hw_vehicles","hw_story"].map(Fe=>Xa(i(Fe))));T={meta:l,player:y,inv:b,coins:E,furnaces:P,claimed:X,quests:tt,chests:xt,crops:lt,achv:bt,mapd:Kt,vehs:we,storyd:Te,chunks:await Nd(s)},T.bot=await Xa("hw_bot"),e==="shadow"&&(T.botS=await Xa("hw_bot_s"))}catch(l){console.warn("save unavailable",l)}let O=T.meta&&T.meta.seed||Zw+Vd[n].seedOffset,R=e==="shadow"?O+7777:O,L=e==="shadow"?gd(R,m):Pg(O,m,u),N=fy(Object.fromEntries(Object.entries(T.chunks||{}).map(([l,y])=>[l.slice(s.length),y]))),D=T.inv?wu(T.inv):Rr();t.creative&&!T.inv&&zy.forEach((l,y)=>{m.get(l)&&(D.slots[y]={id:l,count:64})});let A=Qg(T.coins),C=Vg(T.achv),U=f.achievements||[],H=Sd(T.storyd);!T.storyd&&T.player&&Eu(H,d);let Q=l=>l==="look"?c.lookAcc||0:l==="walk"?c.walkAcc||0:C.stats[l]||0,nt=iy(),$=ny(A,{mode:Wn("hw_coin_source","local"),member:ey(window)}),at=new Mu(m,T.mapd),_t=mp(T.player&&T.player.hp!=null?T.player.hp:20);c.bed=T.player&&T.player.bed||null,c.horse=T.player&&T.player.horse||null,c.petsPending=Lp(T.player&&T.player.pets);let Y=h.portals||[],ut=Array.isArray(T.claimed)?T.claimed.slice():[],K=T.furnaces||{},rt=T.quests||{},pt=Object.fromEntries(Object.entries(T.chests||{}).map(([l,y])=>[l,wu(y,27)])),Dt=T.crops||{};c.armor=T.player&&Array.isArray(T.player.armor)?T.player.armor.slice(0,4):[null,null,null,null],c.armorDur=T.player&&Array.isArray(T.player.armorDur)?T.player.armorDur.slice(0,4):[null,null,null,null];let zt=o.smelt||[],ge=o.fuelPerCoal||4;T.meta&&typeof T.meta.time=="number"&&(c.time=T.meta.time);let Wt=Us("#c"),he=new mu({canvas:Wt,antialias:!1,powerPreference:"high-performance"}),st={low:{pr:.75,np:120,grain:!1},med:{pr:1,np:300,grain:!0},high:{pr:c.touch?1.5:1.25,np:500,grain:!0}};function et(){let l=st[Wn("hw_gfx","high")]||st.high;he.setPixelRatio(Math.min(window.devicePixelRatio||1,l.pr)),c.np=l.np;let y=document.getElementById("grain");y&&(y.hidden=!l.grain),document.documentElement.style.setProperty("--bs",{s:.85,m:1,l:1.2}[Wn("hw_btn","m")]||1),document.body.classList.toggle("lefty",Wn("hw_lefty","off")==="on"),c.invert=Wn("hw_invert","off")==="on"}et();let mt=new aa,wt=new Pe("#EFEBDD");mt.background=wt;let ht=new Jn(72,1,.08,200);ht.rotation.order="YXZ";let te=py(m),pe=my(m,te),ue=vy(te.canvas),Qt=new Worker("assets/hw-worker.js?v="+eh),vt=new Ru({scene:mt,mats:ue,reg:m,worker:Qt,diffs:N,onDirty:l=>{c.dirty.add(l),(c.mapDirty||(c.mapDirty=new Set)).add(l)}}),Ht=Math.max(2,Math.min(6,parseInt(sh.get("rd")||Wn("hw_rd",c.touch?"3":"4"),10)||4));vt.setRenderDistance(Ht),ht.far=Ht*16+40,ht.updateProjectionMatrix();let re=await new Promise(l=>{let y=b=>{b.data.type==="ready"&&(Qt.removeEventListener("message",y),l(b.data.spawn))};Qt.addEventListener("message",y),Qt.postMessage({type:"init",seed:R,dim:e,blocks:r,structures:u,diffs:Object.fromEntries([...N].map(([b,E])=>[b,Pd(E)]))})}),Ae=T.player&&T.player.dims&&T.player.dims[e];c.dimPos=T.player&&T.player.dims||{},T.player&&(e==="overworld"||Ae)?Object.assign(c,{p:Ae?{x:Ae.x,y:Ae.y,z:Ae.z}:{x:T.player.x,y:T.player.y,z:T.player.z},yaw:(Ae?Ae.yaw:T.player.yaw)||0,pitch:T.player.pitch||0,fly:!!T.player.fly&&!Ae,sel:T.player.sel|0}):(T.player&&(c.sel=T.player.sel|0),c.p={x:re.x,y:re.y,z:re.z},c.yaw=Math.atan2(-(re.stele.x+.5-re.x),-(re.stele.z+.5-re.z)),c.pitch=-.15);let ke=new Zs(new fo(new ln(1.004,1.004,1.004)),new js({color:1382164,transparent:!0,opacity:.45}));ke.visible=!1,mt.add(ke);let Se=gy().map(l=>new oi(l)),Ee=new $e(new ln(1.01,1.01,1.01),new Gn({map:Se[0],transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));Ee.visible=!1,mt.add(Ee);let Z=(l,y)=>{let b=document.createElement("canvas");b.width=b.height=64;let E=b.getContext("2d");E.fillStyle=l,E.beginPath(),E.arc(32,32,28,0,7),E.fill(),y&&(E.globalCompositeOperation="destination-out",E.beginPath(),E.arc(44,26,24,0,7),E.fill());let P=new oi(b);return P.colorSpace=Sn,P},sn=new hs(new Hi({map:Z("#F2C46B"),depthWrite:!1,fog:!1})),We=new hs(new Hi({map:Z("#EDE6D0",!0),depthWrite:!1,fog:!1}));mt.add(sn,We);let V=500,S=new Float32Array(V*6),it=new Float32Array(V*3),ct=new Float32Array(V*3);for(let l=0;l<V;l++)ct[l*3]=Math.random()*24-12,ct[l*3+1]=Math.random()*16,ct[l*3+2]=Math.random()*24-12;let Mt=new In;Mt.setAttribute("position",new Tn(S,3));let Vt=new Zs(Mt,new js({color:9414574,transparent:!0,opacity:.55,depthWrite:!1}));Vt.frustumCulled=!1,Vt.visible=!1,mt.add(Vt);let jt=new In;jt.setAttribute("position",new Tn(it,3));let Et=new fa(jt,new ho({color:16052712,size:.13,transparent:!0,opacity:.9,depthWrite:!1}));Et.frustumCulled=!1,Et.visible=!1,mt.add(Et),c.weather=rp();let Ct=0;function ee(l,y,b){if(Vt.visible=b==="rain",Et.visible=b==="snow",!!b){Ct+=l;for(let E=0;E<c.np;E++){let P=ct[E*3],X=ct[E*3+2],tt=b==="rain"?16:1.6,xt=y.y+10-(ct[E*3+1]+Ct*tt)%16;if(b==="rain"){let lt=E*6;S[lt]=S[lt+3]=y.x+P,S[lt+2]=S[lt+5]=y.z+X,S[lt+1]=xt,S[lt+4]=xt-.45}else{let lt=E*3,bt=Math.sin(Ct*.8+E)*.4;it[lt]=y.x+P+bt,it[lt+1]=xt,it[lt+2]=y.z+X+bt*.6}}Mt.setDrawRange(0,c.np*2),jt.setDrawRange(0,c.np),(b==="rain"?Mt:jt).attributes.position.needsUpdate=!0}}let fe=new wn,Yt=(l,y,b,E,P,X,tt)=>{let xt=new $e(new ln(l,y,b),new Gn({color:E}));return xt.position.set(P,X,tt),xt.userData.base=new Pe(E),fe.add(xt),xt},ne=Yt(.24,.75,.26,"#26302A",-.14,.375,0),_e=Yt(.24,.75,.26,"#26302A",.14,.375,0);Yt(.56,.7,.3,"#2F5A34",0,1.1,0);let Me=Yt(.18,.66,.2,"#E7CDA6",-.38,1.12,0),Le=Yt(.18,.66,.2,"#E7CDA6",.38,1.12,0);Yt(.46,.42,.42,"#E7CDA6",0,1.66,0),Yt(.5,.14,.46,"#151714",0,1.9,.02),Yt(.12,.12,.05,"#E0352B",.16,1.92,-.24),[ne,_e,Me,Le].forEach(l=>{l.geometry.translate(0,-l.geometry.parameters.height/2+.05,0),l.position.y+=l.geometry.parameters.height/2-.05}),fe.visible=!1,mt.add(fe);let J={},Ft=l=>J[l]||(J[l]=(()=>{let y=new Image;y.src=pe[l];let b=new qn(y);return b.colorSpace=Sn,y.onload=()=>{b.needsUpdate=!0},new Hi({map:b,depthWrite:!0,alphaTest:.3})})());function St(l,y,b,E){let P=new hs(Ft(l));P.scale.set(.42,.42,1),mt.add(P),c.drops.push({id:l,s:P,p:{x:y,y:b,z:E},v:{x:(Math.random()-.5)*2,y:3,z:(Math.random()-.5)*2},age:0})}let Zt=(l,y,b)=>{let E=vt.get(l,y,b);return m.flat.solid[E]===1&&(m.flat.boxes[E]||!0)},oe=l=>m.get(l)&&m.get(l).kind==="block"?m.num(l):-1,Nt=oe("ice"),ve=oe("snow_block"),ae=Object.fromEntries((a.mobs||[]).map(l=>[l.id,l])),Oe=qy(),Ge=new Map,Nn=0;function En(l,y){for(let b=61;b>0;b--){let E=vt.get(l,b,y);if(m.flat.solid[E])return vt.get(l,b+1,y)||vt.get(l,b+2,y)?null:{y:b+1,n:E};if(m.flat.liquid[E])return null}return null}function _s(l,y,b,E=7){for(let P=-E;P<=E;P++)for(let X=-E;X<=E;X++)for(let tt=-E;tt<=E;tt++)if(m.flat.lightEmit[vt.get(l+tt,y+P,b+X)])return!0;return!1}function Ni(l,y,b,E,P){let X=$y(Oe,l,{x:y+.5,y:b,z:E+.5}),tt=bx(l,P);return Ge.set(X.id,tt),mt.add(tt),X}let vs=new Set;function ks(){for(let l of L.villages.around(c.p.x-64,c.p.z-64,c.p.x+64,c.p.z+64))if(!(vs.has(l.id)||!vt.ready(l.x,l.z))){vs.add(l.id);for(let y=0;y<l.villagers;y++){let b=Dy(l.id,y,p),E=l.x+(y%2?2:-2),P=l.z+(y-1),X=En(E,P),tt=Ni(ae.villager,E,X?X.y:l.y+1,P,b.prof.color);Object.assign(tt,{home:{x:l.x,z:l.z},village:l.id,role:b,vi:y})}}}function bs(l){if(ae.villager&&ks(),e==="overworld"&&c.horse&&!c.horseMob&&ae.horse&&vt.ready(c.horse.x,c.horse.z)){let lt=Ni(ae.horse,Math.floor(c.horse.x),c.horse.y,Math.floor(c.horse.z));lt.tame=!0,c.horse.saddled&&um(lt),c.horseMob=lt}if(e==="overworld")for(let lt=c.petsPending.length-1;lt>=0;lt--){let bt=c.petsPending[lt];if(!ae[bt.type]||!vt.ready(bt.x,bt.z))continue;c.petsPending.splice(lt,1);let Kt=Ni(ae[bt.type],Math.floor(bt.x),bt.y,Math.floor(bt.z));Object.assign(Kt,{tame:!0,sit:!!bt.sit,name:bt.name||""}),hm(Kt),dm(Kt)}let y=Math.random()*Math.PI*2,b=14+Math.random()*14,E=Math.floor(c.p.x+Math.cos(y)*b),P=Math.floor(c.p.z+Math.sin(y)*b);if(!vt.ready(E,P))return;let X=En(E,P);if(!X)return;let tt=e==="overworld"?L.biomeOf(E,P):"",xt=tt==="snowfield"&&(X.n===ve||X.n===Nt);if(Ka(Oe,"animal")<zu.animal&&(X.n===m.num("grass")||xt)&&l>.3){let lt=tt,bt=Object.values(ae).filter(Fe=>Fe.kind==="animal"&&(xt?Fe.biome==="snowfield":!Fe.biome||Fe.biome===lt));if(!bt.length)return;let Kt=Math.random()*bt.reduce((Fe,Ye)=>Fe+(Ye.w??1),0),we=bt[0];for(let Fe of bt)if(Kt-=Fe.w??1,Kt<=0){we=Fe;break}let Te=1+Math.floor(Math.random()*3);for(let Fe=0;Fe<Te&&Ka(Oe,"animal")<zu.animal;Fe++){let Ye=E+Fe%2,Mn=P+(Fe>>1),Ce=En(Ye,Mn);Ce&&Ni(we,Ye,Ce.y,Mn)}}else t.quizMobs&&Ka(Oe,"quiz")<zu.quiz&&Yy(l,_s(E,X.y,P))&&ae.quizling&&Ni(e==="shadow"&&ae.shadowling?ae.shadowling:ae.quizling,E,X.y,P)}function dr(l,y,b){Nn+=l,Nn>2.5&&c.started&&(Nn=0,bs(e==="shadow"?0:y));for(let E=Oe.list.length-1;E>=0;E--){let P=Oe.list[E],X=Ge.get(P.id),tt=Math.hypot(P.p.x-c.p.x,P.p.z-c.p.z);if(P.riding){P.p.x=c.p.x,P.p.y=c.p.y,P.p.z=c.p.z,P.yaw=c.yaw,P.v.x=c.v.x,P.v.z=c.v.z,th(X,P,b/1e3);continue}if(P.gone){P.goneT=(P.goneT||0)+l,th(X,P,b/1e3),P.goneT>.35&&(mt.remove(X),Ge.delete(P.id),Oe.list.splice(E,1));continue}if(jy(P,y,tt)){P.gone=!0,P.goneT=0,P.village&&vs.delete(P.village);continue}let xt=P.tame&&Nr(P);if(xt&&!P.sit&&tt>Tp&&!c.ride&&l&&(P.p={x:c.p.x,y:c.p.y+.2,z:c.p.z},P.v={x:0,y:0,z:0}),!vt.ready(P.p.x,P.p.z))continue;if(xt){let bt=P.def.guard&&!P.sit?Ip(P,Oe.list):null;bt&&Math.hypot(bt.p.x-P.p.x,bt.p.z-P.p.z)<1.8&&(bt.held=.3,bt.guarded||(bt.guarded=!0,Rt(`${P.def.name_zh}\u64CB\u4F4F\u932F\u984C\u602A\u4E86\uFF01\u5FEB\u53BB\u7B54\u984C\u6253\u6557\u5B83`))),Cp(P,c.p,l,bt?bt.p:null)}else Zy(P,c.p,l,Math.random);P.v.y-=20*l,P.v.y<-20&&(P.v.y=-20);let lt=xu(P.p,P.v,l,Zt,{w:Math.min(.9,P.def.size[0]),h:P.def.size[1],canStep:!0,grounded:P.onGround});P.onGround=lt.onGround,m.flat.liquid[vt.get(P.p.x,P.p.y+.3,P.p.z)]&&(P.v.y=2),th(X,P,b/1e3),P.sit&&(X.position.y-=.12)}Mx(.35+.65*y)}function ts(l,y,b){let E,P;l==="screen"?(Ri.set(y/innerWidth*2-1,-(b/innerHeight)*2+1,.5).unproject(ht).sub(ht.position).normalize(),E={x:ht.position.x,y:ht.position.y,z:ht.position.z},P={x:Ri.x,y:Ri.y,z:Ri.z}):(E=mr(),P=Yn());let X=l==="screen"?_i("screen",y,b):_i("center"),tt=null,xt=c.view==="tp"&&l==="screen"?8:4.5;X&&(xt=Math.min(xt,X.dist+.5));for(let lt of Oe.list){if(lt.gone||lt.riding)continue;let bt=Lr(E,P,lt.p,lt.def.size[0],lt.def.size[1]);bt!=null&&bt<xt&&(xt=bt,tt=lt)}for(let lt of c.vehicles){if(c.ride&&c.ride.veh===lt)continue;let bt=Lr(E,P,lt.p,1.3,.9);bt!=null&&bt<xt&&(xt=bt,tt=lt.m)}if(dt.obj){let lt=Lr(E,P,dt.obj.position,.7,.85);lt!=null&&lt<xt&&(xt=lt,tt=dt.m)}if(c.boss){let lt=Lr(E,P,c.boss.p,3.6,3.6);lt!=null&&lt<xt+1&&(xt=lt,tt=c.boss.m)}return tt}function yi(){try{return Qy(JSON.parse(localStorage.getItem("ke_mistakes")||"{}"))}catch{return[]}}function Ui(l,y=0){if(l.kind==="vehicle"){lh(l.veh);return}if(l.kind==="robot"){Or();return}if(l.kind==="boss"){n_();return}if(l.type==="horse"){Hx(l);return}if(l.kind==="villager"){if(!t.trading){Rt("\u5275\u9020\u6A21\u5F0F\u88E1\u6751\u6C11\u4E0D\u505A\u751F\u610F\uFF0C\u6771\u897F\u90FD\u5728\u80CC\u5305\u76EE\u9304\u88E1");return}ie(l);return}if(Nr(l)){fm(l);return}if(l.kind==="animal"&&D.slots[c.sel]&&D.slots[c.sel].id===(l.def.food||"wheat")){t.consume&&ui(D,c.sel,1),It();let E=Date.now();l.love=E,Rt(`${l.def.name_zh}\u5403\u4E86${m.name(l.def.food||"wheat")}\uFF0C\u597D\u958B\u5FC3`),w("fed:"+l.type);let P=Jd(Oe.list,l,E);if(P&&Ka(Oe,"animal")<Zd){let X=Ni(l.def,Math.floor((l.p.x+P.p.x)/2),Math.floor(l.p.y),Math.floor((l.p.z+P.p.z)/2));Ge.get(X.id).scale.setScalar(.65),l.love=0,P.love=0,Rt(`\u751F\u4E86\u4E00\u96BB\u5C0F${l.def.name_zh}\uFF01`),c.stats.bred=(c.stats.bred||0)+1,w("bred")}else P&&Rt("\u52D5\u7269\u592A\u591A\u4E86\uFF0C\u5148\u4E0D\u751F");return}if(l.kind==="animal"&&l.def.noHit){Rt(`${l.def.name_zh}\u5728\u6162\u6162\u5403${m.name(l.def.food||"wheat")}\uFF0C\u4E0D\u8981\u5435\u7260\u3002\u62FF${m.name(l.def.food||"wheat")}\u9935\u7260\u770B\u770B`);return}if(l.kind==="animal"){let E=D.slots[c.sel],P=!y&&!!(E&&m.toolOf(E.id)&&m.toolOf(E.id).type==="sword"),X=Jy(l,P||y>=2,Math.random);if(l.v.y=4,l.v.x+=(l.p.x-c.p.x)*1.5,l.v.z+=(l.p.z-c.p.z)*1.5,P){let tt=fr(D,c.sel,m);tt.broke&&Rt(`\u4F60\u7684${m.name(tt.id)}\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01`),It()}if(X&&X.drops)for(let tt=0;tt<X.drops.n;tt++)St(X.drops.id,l.p.x,l.p.y+.6,l.p.z);X&&X.meat&&St(X.meat.id,l.p.x,l.p.y+.6,l.p.z);return}if(l.busy)return;l.busy=!0,fi(),document.pointerLockElement&&document.exitPointerLock(),c.overlay="ask";let b=yi().slice(0,30).sort(()=>Math.random()-.5);Ya(Tt.ov,{ids:b,onDone:(E,P)=>{if(c.overlay=null,l.busy=!1,E&&l.def.tough&&!l.hurt){l.hurt=!0,Rt("\u6697\u5F71\u932F\u984C\u602A\u6643\u4E86\u4E00\u4E0B\uFF0C\u518D\u7B54\u5C0D\u4E00\u984C\u5C31\u80FD\u6253\u6557\u5B83\uFF01");return}if(E){let X=Ky(!0,P)+(l.def.tough?2:0);hi(A,X),W(),l.gone=!0,l.goneT=0,Rt(`\u6253\u6557\u932F\u984C\u602A\uFF01 +${X} \u91D1\u5E63`),c.dirtyMeta=!0,hn(),c.stats.quizWins=(c.stats.quizWins||0)+1,w("quiz_wins")}else if(E===!1){let X=c.p.x-l.p.x,tt=c.p.z-l.p.z,xt=Math.hypot(X,tt)||1;c.v.x=X/xt*7,c.v.z=tt/xt*7,c.v.y=4.5,l.p.x-=X/xt*1.5,l.p.z-=tt/xt*1.5,Rt("\u88AB\u932F\u984C\u602A\u63A8\u958B\u4E86\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01")}}})}let ti=(l,y,b)=>vt.get(l,y,b),Ai=(l,y,b)=>{let E=m.get(vt.get(l,y,b));return E&&E.rail?{shape:E.rail,powered:!!E.powered}:null},Tt=Qw();function Rt(l){for(;Tt.toasts.children.length>3;)Tt.toasts.firstChild.remove();let y=I("div",{class:"toast"},l);Tt.toasts.append(y),setTimeout(()=>y.remove(),2200)}function Fs(l){let y=I("div",{class:"toast ach"},I("i",{class:"badge"}),I("span",{},"\u6210\u5C31\u9054\u6210\uFF1A",I("b",{},l.name_zh),l.coins&&t.coins?`\u3000+${l.coins} \u91D1\u5E63`:""));Tt.toasts.append(y),setTimeout(()=>y.remove(),3500)}function w(l,y=1){Hg(C,l,y),c.dirtyMeta=!0;for(let b of Gg(C,U))Fs(b),b.coins&&t.coins&&(hi(A,b.coins),W())}let G=()=>Math.max(5,Math.min(100,parseInt(Wn("hw_daily_goal","20"),10)||20)),k=0;function q(){let l=G();Tt.learnCnt.textContent=k+"/"+l,Tt.learnBar.style.width=Math.min(100,k/l*100)+"%",Tt.learnPill.classList.toggle("done",k>=l)}function F(){try{k=Cy()}catch{}q()}Ry(l=>{let y=k;F(),w("answers"),l&&w("answers_ok"),y<G()&&k>=G()&&Rt("\u4ECA\u5929\u7684\u5B78\u7FD2\u76EE\u6A19\u9054\u6210\u4E86\uFF01\u597D\u68D2\uFF01")});function ft(){let l=document.getElementById("pinbox"),y=window.KSParentPin;if(l.innerHTML="",!y||!y.isSet()){l.append(I("div",{class:"pin-ask"},I("p",{},"\u6539\u6BCF\u65E5\u76EE\u6A19\u8981\u5BB6\u9577\u5BC6\u78BC\u3002\u8ACB\u5148\u5230\u5B78\u7FD2\u7AD9\u7684\u300C\u5BB6\u9577\u300D\u9801\u8A2D\u5B9A\u5BB6\u9577\u5BC6\u78BC\u3002"),I("a",{class:"btn ghost",href:"../../#parent"},"\u524D\u5F80\u5BB6\u9577\u9801")));return}let b=I("input",{class:"typein",type:"password",inputmode:"numeric",maxlength:"6",autocomplete:"off",placeholder:"\u5BB6\u9577\u5BC6\u78BC","aria-label":"\u5BB6\u9577\u5BC6\u78BC"}),E=I("input",{class:"typein",type:"number",min:"5",max:"100",value:String(G()),"aria-label":"\u6BCF\u65E5\u984C\u6578"}),P=()=>{if(!y.verify(b.value.trim())){Rt("\u5BC6\u78BC\u4E0D\u5C0D"),b.value="";return}Di("hw_daily_goal",String(Math.max(5,Math.min(100,+E.value||20)))),q(),Rt("\u6BCF\u65E5\u76EE\u6A19\u6539\u6210 "+G()+" \u984C"),un()};[b,E].forEach(X=>X.addEventListener("keydown",tt=>{tt.stopPropagation(),tt.key==="Enter"&&P()})),l.append(I("div",{class:"pin-ask"},I("p",{},"\u5BB6\u9577\uFF1A\u6BCF\u5929\u8981\u7B54\u5E7E\u984C\uFF085\u2013100\uFF09"),I("div",{class:"typerow"},b,E,I("button",{class:"btn",onclick:P},"\u78BA\u5B9A")))),setTimeout(()=>b.focus(),50)}function Ot(l,y,b,E){w("placed"),(E==="torch"||E==="scaffold")&&w("place:"+E);let P=c.recentPlaced||(c.recentPlaced=[]);P.push([l,y,b]),P.length>80&&P.shift(),!C.done.house&&Xg(P,l,y,b)>=30&&w("house");let X=rt.build,tt=l+","+y+","+b;X&&e==="overworld"&&Xu(X,v.area,l,y,b)&&!X.cells.includes(tt)&&X.cells.length<3e3&&X.cells.push(tt)}function M(){let l=!1;for(let y of gt())C.stats["boss:"+y]||(C.stats["boss:"+y]=1,l=!0);l&&w("boss",0)}let z=A.coins;function W(){A.coins>z&&dn("coin"),z=A.coins,Tt.coins.textContent=A.coins}let j="";function B(){let l=vp(_t.hp),y=l.join();y!==j&&(j=y,Tt.hearts.innerHTML="",l.forEach(b=>Tt.hearts.append(I("i",{class:"ht "+b}))))}function yt(l){if(c.dead||l<=0||!t.damage)return;let y=l,b=ja(c.armor,m);if(l=Yd(l,b),b&&($d(c.armor,c.armorDur,m,y).forEach(X=>Rt(`\u4F60\u7684${m.name(X)}\u7A7F\u820A\u4E86\uFF0C\u8F15\u8F15\u88C2\u958B\u56C9\u3002\u518D\u505A\u4E00\u4EF6\u65B0\u7684\u5427\uFF01`)),yn(),c.dirtyMeta=!0),l<=0)return;let E=yp(_t,l);B(),c.dirtyMeta=!0,dn("hurt"),Tt.flash.classList.remove("on"),Tt.flash.offsetWidth,Tt.flash.classList.add("on"),E&&Pt()}function Pt(){zo(!0),c.dead=!0,fi(),document.pointerLockElement&&document.exitPointerLock(),c.overlay="dead";let l=Tt.ov;l.innerHTML="",l.hidden=!1,l.append(I("div",{class:"panel start"},I("h2",{},"\u4F60\u6688\u5012\u4E86\uFF01"),I("p",{},"\u5225\u64D4\u5FC3\uFF0C\u80CC\u5305\u88E1\u7684\u6771\u897F\u90FD\u9084\u5728\u3002"),I("button",{class:"btn big",onclick:Lt},c.bed&&e==="overworld"?"\u56DE\u5230\u5E8A\u908A":"\u56DE\u5230\u51FA\u751F\u9EDE")))}function Lt(){let l=_p(c.bed,re,!!c.bed&&e==="overworld");c.p={x:l.x,y:l.y,z:l.z},c.v={x:0,y:0,z:0},c.fallTop=l.y,_t.hp=20,c.dead=!1,B(),me(),c.dirtyMeta=!0,Rt(c.bed?"\u5728\u5E8A\u908A\u9192\u4F86\u4E86":"\u56DE\u5230\u51FA\u751F\u9EDE\u4E86")}function It(){Tt.hotbar.innerHTML="";for(let y=0;y<9;y++){let b=D.slots[y];Tt.hotbar.append(I("button",{class:"slot"+(y===c.sel?" on":""),"aria-label":b?m.name(b.id):"\u7A7A\u683C",onpointerdown:E=>{E.stopPropagation(),c.sel=y,It()}},b?I("img",{src:pe[b.id],alt:""}):null,b&&b.count>1?I("span",{class:"cnt"},b.count):null,Jt(b),I("span",{class:"key"},y+1)))}let l=D.slots[c.sel];Tt.selName.textContent=l?m.name(l.id):""}function Jt(l){let y=Xy(l,m);return!y||y.left>=y.max?null:I("span",{class:"dur"+(y.frac<.25?" low":"")},I("i",{style:"width:"+Math.round(y.frac*100)+"%"}))}function Bt(l=4){let y=new Set,b=Math.floor(c.p.x),E=Math.floor(c.p.y),P=Math.floor(c.p.z);for(let X=-l;X<=l;X++)for(let tt=-l;tt<=l;tt++)for(let xt=-l;xt<=l;xt++){let lt=vt.get(b+xt,E+X,P+tt);lt&&y.add(m.get(lt).id)}return y}let qt=()=>({near:Bt(),owned:new Set(A.owned)}),$t=-1,ce=null,Re=null,ze=l=>l==="inv"?D:l==="chest"?pt[Re]:null,De=(l,y)=>l==="armor"?c.armor[y]?{id:c.armor[y],count:1,dur:c.armorDur[y]}:null:ze(l).slots[y];function rn(l,y,b){if(!ce){De(l,y)&&(ce={c:l,i:y}),b();return}let E=ce;if(ce=null,E.c===l&&E.i===y){b();return}if(l==="armor"||E.c==="armor"){let[P,X,tt,xt]=l==="armor"?[E.c,E.i,l,y]:[l,y,E.c,E.i];if(P==="armor"){b();return}let lt=ze(P),bt=lt.slots[X],Kt=bt&&m.get(bt.id),we=c.armor[xt];if(bt&&!(Kt.armor&&Kt.armor.slot===xt)){Rt("\u9019\u500B\u4E0D\u80FD\u7A7F\u5728\u9019\u88E1"),b();return}let Te=c.armorDur[xt],Fe=we?Number.isFinite(Te)?{id:we,count:1,dur:Te}:{id:we,count:1}:null;bt?(c.armor[xt]=bt.id,c.armorDur[xt]=Number.isFinite(bt.dur)?bt.dur:null,bt.count>1?(bt.count--,Fe&&vn(lt,we,1,x)):lt.slots[X]=Fe):we&&(c.armor[xt]=null,c.armorDur[xt]=null,lt.slots[X]=Fe),yn(),c.dirtyMeta=!0,It(),b();return}E.c===l?vd(ze(l),E.i,y,x):Md(ze(E.c),E.i,ze(l),y,x),c.dirtyMeta=!0,It(),b()}let At=(l,y,b,E="")=>{let P=De(l,y),X=ce&&ce.c===l&&ce.i===y;return I("button",{class:"slot"+(X?" pick":"")+E,title:P?m.name(P.id):"",onclick:()=>rn(l,y,b)},P?I("img",{src:pe[P.id],alt:""}):null,P&&P.count>1?I("span",{class:"cnt"},P.count):null,Jt(P))},je=["\u982D","\u8EAB","\u817F","\u8173"];function He(l){let y=ja(c.armor,m);return I("div",{class:"armor-row"},je.map((b,E)=>I("div",{class:"armor-slot"},At("armor",E,l),I("small",{},b))),I("small",{class:"muted"},`\u8B77\u7532 ${y} \u9EDE\uFF08\u53D7\u50B7\u5C11 ${Math.min(80,y*4)}%\uFF09`))}function yn(){if(Tt.armor){let l=ja(c.armor,m);Tt.armor.textContent=l?`\u8B77\u7532 ${l}`:""}}function xn(){let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=pt[Re]||(pt[Re]=Rr(27)),b=I("div",{class:"inv-grid"});for(let X=0;X<27;X++)b.append(At("chest",X,xn));let E=I("div",{class:"inv-grid"});for(let X=9;X<36;X++)E.append(At("inv",X,xn));let P=I("div",{class:"inv-grid hbrow"});for(let X=0;X<9;X++)P.append(At("inv",X,xn," hb"));return l.append(I("div",{class:"panel inv"},I("div",{class:"p-head"},I("h2",{},"\u7BB1\u5B50"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:me},"\xD7")),I("p",{class:"muted"},"\u9EDE\u4E00\u683C\u3001\u518D\u9EDE\u53E6\u4E00\u683C\u5C31\u80FD\u642C\u904E\u53BB\uFF08\u7BB1\u5B50 \u2194 \u80CC\u5305\uFF09\u3002"),b,I("h3",{},"\u80CC\u5305"),E,P)),y}function Pn(){let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=I("div",{class:"inv-grid"}),b=xt=>At("inv",xt,Pn,xt<9?" hb":"");for(let xt=9;xt<36;xt++)y.append(b(xt));let E=I("div",{class:"inv-grid hbrow"});for(let xt=0;xt<9;xt++)E.append(b(xt));let P=I("div",{class:"craft"},I("h3",{},"\u5408\u6210"));if(t.creative){let xt=I("div",{class:"craft"},I("h3",{},"\u65B9\u584A\u76EE\u9304\uFF08\u7121\u9650\uFF09"),I("p",{class:"muted"},"\u9EDE\u4E00\u4E0B\u5C31\u653E\u9032\u5FEB\u6377\u5217\u76EE\u524D\u9078\u7684\u90A3\u683C\u3002")),lt=I("div",{class:"cat-grid"});Hd(m).forEach(bt=>lt.append(I("button",{class:"slot",title:m.name(bt),onclick:()=>{D.slots[c.sel]={id:bt,count:64},c.dirtyMeta=!0,It(),Pn(),Rt(`${m.name(bt)} \u653E\u9032\u7B2C ${c.sel+1} \u683C`)}},I("img",{src:pe[bt],alt:""})))),xt.append(lt),l.append(I("div",{class:"panel inv"},I("div",{class:"p-head"},I("h2",{},"\u80CC\u5305\uFF08\u5275\u9020\u6A21\u5F0F\uFF09"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:me},"\xD7")),I("div",{class:"inv-wrap"},I("div",{},I("p",{class:"muted"},"\u9EDE\u4E00\u683C\u3001\u518D\u9EDE\u53E6\u4E00\u683C\u5C31\u80FD\u4EA4\u63DB\u3002\u6700\u4E0B\u9762\u4E00\u6392\uFF1D\u5FEB\u6377\u5217\u3002"),y,E),xt)));return}let X=qt(),tt={needs:"\u8981\u7AD9\u5728\u5DE5\u4F5C\u53F0\u65C1\u908A",blueprint:"\u8981\u5148\u5728\u5546\u5E97\u8CB7\u85CD\u5716"};_.forEach(xt=>{let lt=Au(D,xt,X),bt=lt.ok;xt.blueprint&&lt.reason==="blueprint"&&!Object.keys(xt.in).some(Kt=>Kt!=="stick"&&ci(D,Kt)>0)||P.append(I("div",{class:"rcp"+(bt?"":" no")},I("img",{src:pe[xt.out.id],alt:""}),I("div",{class:"rcp-t"},I("b",{},`${xt.name_zh} \xD7${xt.out.count}`),I("small",{},Object.keys(xt.in).map(Kt=>`${m.name(Kt)} ${ci(D,Kt)}/${xt.in[Kt]}`).join("\u3001")+(tt[lt.reason]?"\u3000\xB7 "+tt[lt.reason]:""))),I("button",{class:"btn small",onclick:()=>{let Kt=bd(D,xt,x,qt());Kt.ok?(Rt(`\u505A\u597D\u4E86\uFF1A${xt.name_zh} \xD7${xt.out.count}`),c.dirtyMeta=!0,w("craft:"+xt.out.id)):Rt({full:"\u80CC\u5305\u6EFF\u4E86",needs:"\u8981\u7AD9\u5728\u5DE5\u4F5C\u53F0\u65C1\u908A",blueprint:"\u8981\u5148\u5728\u5546\u5E97\u8CB7\u85CD\u5716"}[Kt.reason]||"\u6750\u6599\u4E0D\u5920"),Pn(),It()}},"\u88FD\u4F5C")))}),l.append(I("div",{class:"panel inv"},I("div",{class:"p-head"},I("h2",{},"\u80CC\u5305"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:me},"\xD7")),I("div",{class:"inv-wrap"},I("div",{},I("p",{class:"muted"},"\u9EDE\u4E00\u683C\u3001\u518D\u9EDE\u53E6\u4E00\u683C\u5C31\u80FD\u4EA4\u63DB\u3002\u6700\u4E0B\u9762\u4E00\u6392\uFF1D\u5FEB\u6377\u5217\u3002\u4E0A\u9762\u662F\u76D4\u7532\uFF1A\u628A\u76D4\u7532\u9EDE\u5230\u5C0D\u7684\u683C\u5B50\u5C31\u7A7F\u4E0A\u3002"),He(Pn),y,E),P)))}let $n=Zg(m);function de(){let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=I("div",{class:"shop"}),b=sx(Y,gt());$n.filter(E=>!E.id.startsWith("portal_")||b&&E.id===b.block).forEach(E=>y.append(I("div",{class:"offer"+(E.locked?" locked":"")},I("img",{src:pe[E.id],alt:""}),I("div",{class:"of-t"},I("b",{},`${E.name_zh}${E.qty>1?" \xD7"+E.qty:""}`),I("small",{},E.locked?`\uFF08${E.locked}\uFF09`:`${E.price} \u91D1\u5E63${E.desc?"\u3000"+E.desc:""}`)),To(A,E.id)?I("span",{class:"owned"},"\u5DF2\u64C1\u6709"):I("button",{class:"btn small",disabled:E.locked?!0:null,onclick:()=>pn(E)},E.locked?"\u672A\u958B\u653E":"\u8CFC\u8CB7")))),l.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},"\u5546\u5E97\u3000",I("span",{class:"coin"}),` ${A.coins}`),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:me},"\xD7")),I("p",{class:"muted"},"\u91D1\u5E63\u600E\u9EBC\u4F86\uFF1F\u53BB\u300C\u7DF4\u7FD2\u77F3\u7891\u300D\u7B54\u82F1\u6587\u984C\uFF1A\u7B54\u5C0D 1 \u679A\u3001\u6253\u5B57\u984C 2 \u679A\u3002"),y))}function pn(l){let y=Jg(A,D,l,x);y.ok?(w("bought"),w("buy:"+l.id),Rt(l.blueprint?`\u62FF\u5230 ${l.name_zh}\uFF01\u53BB\u5DE5\u4F5C\u53F0\u505A\u505A\u770B`:`\u8CB7\u5230 ${l.name_zh} \xD7${l.qty}`),c.dirtyMeta=!0,W(),It(),hn()):Rt({coins:"\u91D1\u5E63\u4E0D\u5920\uFF0C\u53BB\u77F3\u7891\u7B54\u984C\u5427\uFF01",full:"\u80CC\u5305\u6EFF\u4E86",locked:"\u9084\u6C92\u958B\u653E",owned:"\u5DF2\u7D93\u6709\u4E86"}[y.reason]||"\u8CB7\u4E0D\u4E86"),de()}let ei=null;function tn(){let l=Tt.ov,y=K[ei]||(K[ei]=cp());l.innerHTML="",l.hidden=!1;let b=y.jobs[0],E=I("div",{class:"shop"});zt.forEach(X=>{let tt=ci(D,X.in);E.append(I("div",{class:"offer"+(tt?"":" locked")},I("img",{src:pe[X.in],alt:""}),I("div",{class:"of-t"},I("b",{},`${m.name(X.in)} \u2192 ${m.name(X.out)}`),I("small",{},`\u6709 ${tt} \u500B \xB7 \u6BCF\u500B ${X.time} \u79D2`)),I("button",{class:"btn small",onclick:()=>{let xt=up(y,D,X,ge);xt.ok||Rt(xt.reason==="fuel"?"\u8981\u653E\u7164\u70AD\u7576\u71C3\u6599":"\u6C92\u6709\u6750\u6599"),c.dirtyMeta=!0,It(),tn()}},"\u653E\u9032\u53BB")))});let P=Object.values(y.done).reduce((X,tt)=>X+tt,0);l.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},"\u7194\u7210"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:me},"\xD7")),I("p",{class:"muted"},`\u71C3\u6599\u9084\u80FD\u71D2 ${Math.max(0,y.fuel-y.jobs.length)} \u500B\uFF08\u80CC\u5305\u7164\u70AD ${ci(D,"coal")}\uFF1B1 \u500B\u7164\u70AD\u71D2 ${ge} \u500B\uFF09`),I("div",{class:"furnace-st"},b?`\u6B63\u5728\u71D2\uFF1A${m.name(b.in)}\uFF08\u9084\u8981 ${Math.ceil(b.left)} \u79D2\uFF0C\u6392\u968A ${y.jobs.length} \u500B\uFF09`:"\u7210\u5B50\u7A7A\u8457"),I("div",{class:"row"},I("button",{class:"btn",disabled:P?null:!0,onclick:()=>{let X=fp(y,D,x);X&&(Rt(`\u62FF\u51FA ${X} \u500B`),w("smelted",X)),c.dirtyMeta=!0,It(),tn()}},`\u62FF\u51FA\u4F86\uFF08${P}\uFF09`)),E))}let xi=null,ki=(l,y)=>{try{return JSON.parse(localStorage.getItem(l)||"null")||y}catch{return y}},gt=()=>ix(ki("hw_portal_rewards",[]),ki("hi_save",null),Y),Gt='<svg viewBox="0 0 64 64" width="72" height="72" aria-hidden="true"><path d="M20 30v-8a12 12 0 0 1 24 0v8h-6v-8a6 6 0 0 0-12 0v8z" fill="#26302A"/><polygon points="12,30 52,28 54,58 10,60" fill="#E0352B"/><polygon points="12,30 52,28 50,34 14,35" fill="rgba(0,0,0,.15)"/><circle cx="32" cy="44" r="4" fill="#EFEBDD"/><rect x="30" y="44" width="4" height="9" fill="#EFEBDD"/></svg>';function ye(){let l=Y.find(P=>P.map===xi),y=Tt.ov;if(y.innerHTML="",y.hidden=!1,!l){me();return}let b=Object.keys(l.reward.items).map(P=>`${m.name(P)} \xD7${l.reward.items[P]}`).join("\u3001"),E=Mp(l.map,Y,gt());if(!E.ok){y.append(I("div",{class:"panel start"},I("div",{class:"p-head"},I("h2",{},"\u50B3\u9001\u9580\u30FB"+l.name_zh),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:me},"\xD7")),I("div",{class:"padlock",html:Gt}),I("p",{class:"big"},`\u5148\u6253\u5012 ${E.need.boss_zh} \u624D\u80FD\u9032\u5165`),I("p",{class:"muted"},`\u5F9E\u300C${E.need.name_zh}\u300D\u50B3\u9001\u9580\u9032\u53BB\uFF0C\u6253\u5012 ${E.need.boss_zh}\uFF0C\u9019\u500B\u50B3\u9001\u9580\u5C31\u6703\u6253\u958B\u3002`),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:me},"\u77E5\u9053\u4E86"))));return}y.append(I("div",{class:"panel start"},I("div",{class:"p-head"},I("h2",{},"\u50B3\u9001\u9580\u30FB"+l.name_zh),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:me},"\xD7")),I("p",{},`\u7A7F\u904E\u50B3\u9001\u9580\u5230\u52C7\u8005\u5CF6\u7684\u300C${l.name_zh}\u300D\u5192\u96AA\u3002\u6253\u5012\u90A3\u88E1\u7684 Boss\uFF0C\u56DE\u4F86\u53EF\u4EE5\u9818\uFF1A${l.reward.coins} \u91D1\u5E63\u3001${b}\u3002`),I("p",{class:"muted"},"\u4F60\u5728\u65B9\u584A\u4E16\u754C\u7684\u6771\u897F\u90FD\u6703\u81EA\u52D5\u5B58\u597D\u3002"),I("div",{class:"row"},I("button",{class:"btn big",onclick:async()=>{await hn(),c.leaving=tx(l.map),location.href=c.leaving}},"\u9032\u5165"),I("button",{class:"btn ghost",onclick:me},"\u5148\u4E0D\u8981"))))}function se(){if(!t.portals)return 0;let l;try{l=JSON.parse(localStorage.getItem("hw_portal_rewards")||"[]")}catch{l=[]}let y=ex(l,ut);for(let b of y){let E=nx(b,Y,D,A,x);if(ut.push(b.id),!!E.ok){for(let P in E.leftovers)for(let X=0;X<E.leftovers[P];X++)St(P,c.p.x,c.p.y+1,c.p.z);Rt(`\u5F9E${E.name_zh}\u5E36\u56DE\u4F86\uFF1A${E.coins} \u91D1\u5E63\u3001${Object.keys(E.items).map(P=>m.name(P)+" \xD7"+E.items[P]).join("\u3001")}`)}}return y.length&&(W(),It(),c.dirtyMeta=!0,hn()),M(),y.length}let Ne=null;function ie(l){Ne=l,l.busy=!0,on("trade")}function Je(){let l=Ne,y=Tt.ov;if(!l)return me();y.innerHTML="",y.hidden=!1;let b=l.role,E=lr(),P=I("div",{class:"shop"});b.prof.offers.forEach(tt=>{let xt=tt.blueprint||tt.give,lt=!!tt.blueprint,bt=lt&&m.blueprints.find(we=>we.id===tt.blueprint),Kt=lt&&To(A,tt.blueprint);P.append(I("div",{class:"offer"},I("img",{src:pe[xt],alt:""}),I("div",{class:"of-t"},I("b",{},lt?bt.name_zh:`${m.name(xt)}${tt.count>1?" \xD7"+tt.count:""}`),I("small",{},`${tt.price} \u91D1\u5E63${lt?"\u3000"+(bt.desc||""):""}`)),Kt?I("span",{class:"owned"},"\u5DF2\u64C1\u6709"):I("button",{class:"btn small",onclick:()=>{let we=Ny(A,D,tt,x);we.ok?(dn("trade"),w("traded"),w("bought"),Rt(lt?`\u62FF\u5230 ${bt.name_zh}\uFF01`:`\u8CB7\u5230 ${m.name(xt)} \xD7${tt.count}`),c.dirtyMeta=!0,W(),It(),hn()):Rt({coins:"\u91D1\u5E63\u4E0D\u5920\uFF0C\u53BB\u77F3\u7891\u7B54\u984C\u6216\u63A5\u82F1\u6587\u59D4\u8A17\u5427\uFF01",full:"\u80CC\u5305\u6EFF\u4E86",owned:"\u5DF2\u7D93\u6709\u4E86"}[we.reason]||"\u8CB7\u4E0D\u4E86"),Je()}},"\u8CFC\u8CB7")))});let X=I("div",{class:"quests"});b.quests.forEach(tt=>{let xt=Bd(rt,tt,E),lt=Object.keys(tt.reward.items||{}).map(bt=>`${m.name(bt)} \xD7${tt.reward.items[bt]}`).join("\u3001");X.append(I("div",{class:"offer quest"+(xt?" locked":"")},I("div",{class:"of-t"},I("b",{},"\u82F1\u6587\u59D4\u8A17\uFF1A"+tt.title_zh),I("small",{},`${tt.desc}\uFF0C\u7B54\u5C0D ${tt.need} \u984C \u2192 ${tt.reward.coins} \u91D1\u5E63\u3001${lt}`)),xt?I("span",{class:"owned"},"\u4ECA\u5929\u5B8C\u6210\u4E86"):I("button",{class:"btn small",onclick:()=>{c.overlay="quest",Ly(Tt.ov,{quest:tt,onDone:bt=>{if(c.overlay="trade",bt>=0){let Kt=Uy(rt,tt,bt,E,A,D,x);if(Kt.ok){for(let we in Kt.leftovers)for(let Te=0;Te<Kt.leftovers[we];Te++)St(we,c.p.x,c.p.y+1,c.p.z);Rt(`\u59D4\u8A17\u5B8C\u6210\uFF01 +${Kt.coins} \u91D1\u5E63\u3001${lt}`),W(),It(),c.dirtyMeta=!0,hn(),c.stats.quests=(c.stats.quests||0)+1,w("quests")}else Rt(`\u7B54\u5C0D ${bt} \u984C\uFF0C\u8981 ${tt.need} \u984C\u624D\u7B97\u5B8C\u6210\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01`)}Je()}})}},"\u63A5\u59D4\u8A17")))}),y.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},`\u6751\u6C11\u30FB${b.prof.name_zh}\u3000`,I("span",{class:"coin"}),` ${A.coins}`),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:me},"\xD7")),I("h3",{},"\u4EA4\u6613"),P,I("h3",{},"\u82F1\u6587\u59D4\u8A17"),I("p",{class:"muted"},"\u6BCF\u500B\u59D4\u8A17\u6BCF\u5929\u53EF\u4EE5\u9818\u4E00\u6B21\u734E\u3002"),X,I("h3",{},"\u5EFA\u7BC9\u59D4\u8A17\uFF08\u770B\u82F1\u6587\u84CB\u6771\u897F\uFF09"),bn(l,E)))}function bn(l,y){let b=I("div",{class:"quests"}),E=rt.build,P=v.perDay,X=C.stats.builds||0,tt=$u(rt,y),xt=bt=>Object.keys(bt.items||{}).map(Kt=>`${m.name(Kt)} \xD7${bt.items[Kt]}`).join("\u3001");if(b.append(I("p",{class:"muted"},`\u5148\u8B80\u82F1\u6587\uFF0C\u770B\u4E0D\u61C2\u518D\u6309\u5DE6\u4E0A\u89D2\u7684\u300C\u4E2D\u6587\u63D0\u793A\u300D\u3002\u4E00\u5929\u6700\u591A\u5B8C\u6210 ${P} \u500B\uFF08\u4ECA\u5929 ${tt}/${P}\uFF09\u3002`)),E){let bt=v.builds.find(Kt=>Kt.id===E.id);b.append(I("div",{class:"offer quest"},I("div",{class:"of-t"},I("b",{class:"en"},bt?bt.en:""),I("small",{},"\u6B63\u5728\u505A\u9019\u500B\u59D4\u8A17\uFF1A\u5728\u7D05\u8272\u6846\u6846\u88E1\u84CB\u597D\uFF0C\u6309\u5DE6\u4E0A\u89D2\u7684\u300C\u5B8C\u6210\u300D")),I("button",{class:"btn small ghost",onclick:()=>{Zx(),Je()}},"\u653E\u68C4")))}else tt>=P?b.append(I("p",{},`\u4ECA\u5929\u5DF2\u7D93\u5B8C\u6210 ${P} \u500B\u5EFA\u7BC9\u59D4\u8A17\u4E86\uFF0C\u660E\u5929\u518D\u4F86\uFF01`)):Fp(v,l.village,l.vi|0,y,X,li,(bt=>Kt=>bt("hwbuild:"+Kt.id))(Du())).forEach(bt=>b.append(I("div",{class:"offer quest"},I("div",{class:"of-t"},I("b",{class:"en"},bt.en),I("small",{},`${"\u2605".repeat(bt.lv)}\u3000\u84CB\u597D \u2192 ${bt.coins} \u91D1\u5E63\u3001${xt(bt)}`)),I("button",{class:"btn small",onclick:()=>ym(bt)},"\u63A5\u59D4\u8A17"))));let lt=[2,3].find(bt=>!qu(v,bt,X));return lt&&b.append(I("p",{class:"muted"},`\u518D\u5B8C\u6210 ${v.unlock["lv"+lt]-X} \u500B\u5EFA\u7BC9\u59D4\u8A17\uFF0C\u6703\u51FA\u73FE\u66F4\u96E3\u7684\uFF08${"\u2605".repeat(lt)}\uFF09\u3002`)),b}function un(){let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=I("b",{},vt.rd),b=I("input",{type:"range",min:2,max:6,step:1,value:vt.rd,oninput:E=>{y.textContent=E.target.value},onchange:E=>{let P=+E.target.value;vt.setRenderDistance(P),ht.far=P*16+40,ht.updateProjectionMatrix(),Di("hw_rd",P)}});l.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},"\u8A2D\u5B9A"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:me},"\xD7")),I("label",{class:"set"},"\u8996\u91CE\u8DDD\u96E2\uFF08\u5340\u584A\uFF09",y,b),I("label",{class:"set"},"\u756B\u8CEA",I("select",{onchange:E=>{Di("hw_gfx",E.target.value),et()}},[["low","\u7701\u96FB\uFF08iPad \u6BD4\u8F03\u9806\uFF09"],["med","\u4E00\u822C"],["high","\u6E05\u695A"]].map(([E,P])=>I("option",{value:E,selected:Wn("hw_gfx","high")===E?!0:null},P)))),I("label",{class:"set"},"\u6309\u9215\u5927\u5C0F",I("select",{onchange:E=>{Di("hw_btn",E.target.value),et()}},[["s","\u5C0F"],["m","\u4E2D"],["l","\u5927"]].map(([E,P])=>I("option",{value:E,selected:Wn("hw_btn","m")===E?!0:null},P)))),I("label",{class:"set"},"\u5DE6\u624B\u6A21\u5F0F\uFF08\u6416\u687F\u5728\u53F3\u908A\uFF09",I("input",{type:"checkbox",checked:Wn("hw_lefty","off")==="on"?!0:null,onchange:E=>{Di("hw_lefty",E.target.checked?"on":"off"),et()}})),I("label",{class:"set"},"\u4E0A\u4E0B\u8996\u89D2\u53CD\u8F49",I("input",{type:"checkbox",checked:Wn("hw_invert","off")==="on"?!0:null,onchange:E=>{Di("hw_invert",E.target.checked?"on":"off"),et()}})),I("label",{class:"set"},"\u97F3\u6A02",I("input",{type:"range",min:0,max:1,step:.05,value:window.HIAudio?HIAudio.get().music:.35,oninput:E=>Ou({music:+E.target.value,muted:!1})})),I("label",{class:"set"},"\u97F3\u6548",I("input",{type:"range",min:0,max:1,step:.05,value:window.HIAudio?HIAudio.get().sfx:.7,oninput:E=>{Ou({sfx:+E.target.value,muted:!1}),dn("place","wood")}})),t.creative?I("label",{class:"set"},"\u5929\u6C23\uFF08\u4E0B\u96E8\u3001\u4E0B\u96EA\uFF09",I("input",{type:"checkbox",checked:Wn("hw_weather","on")!=="off"?!0:null,onchange:E=>Di("hw_weather",E.target.checked?"on":"off")})):null,I("p",{class:"muted"},"iPad \u5EFA\u8B70 3\uFF1B\u5361\u5361\u7684\u5C31\u8ABF\u5C0F\u3002"),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:ii},"\u532F\u51FA\u4E16\u754C\uFF08\u5099\u4EFD\u6A94\uFF09"),I("label",{class:"btn ghost"},"\u532F\u5165\u4E16\u754C",I("input",{type:"file",accept:".json,application/json",hidden:!0,onchange:E=>{E.target.files[0]&&es(E.target.files[0])}}))),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:pr},"\u91CD\u7F6E\u4E16\u754C"),t.creative?I("button",{class:"btn",onclick:()=>On("survival")},"\u56DE\u5230\u751F\u5B58\u6A21\u5F0F"):I("button",{class:"btn",onclick:Ei},"\u5275\u9020\u6A21\u5F0F\uFF08\u5BB6\u9577\u5BC6\u78BC\uFF09")),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:ft},`\u6BCF\u65E5\u5B78\u7FD2\u76EE\u6A19\uFF1A${G()} \u984C\uFF08\u5BB6\u9577\uFF09`)),I("div",{id:"pinbox"}),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:()=>{wd(H),c.dirtyMeta=!0,me(),bh(!0)}},"\u91CD\u65B0\u770B\u65B0\u624B\u6559\u5B78")),I("p",{class:"muted"},"\u91CD\u7F6E\u4E16\u754C\u6703\u6E05\u6389\u84CB\u597D\u7684\u65B9\u584A\u3001\u80CC\u5305\u548C\u4F4D\u7F6E\uFF1B\u91D1\u5E63\uFF08\u7B54\u984C\u8CFA\u7684\uFF09\u6703\u4FDD\u7559\u3002"),I("p",{},I("a",{class:"home-link",href:"../../#s/game",onclick:()=>{hn()}},"\u2190 \u56DE\u5C0F\u670B\u53CB\u5B78\u7FD2\u7AD9")),I("p",{class:"muted small"},"\u91D1\u5E63\u4F86\u6E90\uFF1A"+($.source==="member"?"\u5B78\u7FD2\u7AD9\u5B78\u7FD2\u5E63":"\u9019\u53F0\u88DD\u7F6E\u7684\u9322\u5305")+"\u3000\u7248\u672C "+eh)))}async function On(l){await hn(),Di("hw_mode",l),c.resetting=!0,location.reload()}function Ei(){let l=document.getElementById("pinbox"),y=window.KSParentPin;if(l.innerHTML="",!y||!y.isSet()){l.append(I("div",{class:"pin-ask"},I("p",{},"\u5275\u9020\u6A21\u5F0F\u8981\u5BB6\u9577\u540C\u610F\u3002\u8ACB\u7238\u7238\u5ABD\u5ABD\u5148\u5230\u5B78\u7FD2\u7AD9\u7684\u300C\u5BB6\u9577\u300D\u9801\u8A2D\u5B9A\u5BB6\u9577\u5BC6\u78BC\u3002"),I("a",{class:"btn ghost",href:"../../#parent"},"\u524D\u5F80\u5BB6\u9577\u9801")));return}let b=I("input",{class:"typein",type:"password",inputmode:"numeric",pattern:"[0-9]*",maxlength:"6",autocomplete:"off",placeholder:"\u5BB6\u9577\u5BC6\u78BC","aria-label":"\u5BB6\u9577\u5BC6\u78BC"}),E=()=>{let P=Fy(y,b.value.trim());P.ok?On("creative"):(Rt(P.reason==="wrong"?"\u5BC6\u78BC\u4E0D\u5C0D":"\u9084\u6C92\u8A2D\u5B9A\u5BB6\u9577\u5BC6\u78BC"),b.value="")};b.addEventListener("keydown",P=>{P.stopPropagation(),P.key==="Enter"&&E()}),l.append(I("div",{class:"pin-ask"},I("p",{},"\u8ACB\u7238\u7238\u5ABD\u5ABD\u8F38\u5165\u5BB6\u9577\u5BC6\u78BC\uFF1A\u5275\u9020\u6A21\u5F0F\u662F\u53E6\u4E00\u500B\u4E16\u754C\uFF0C\u65B9\u584A\u7121\u9650\u3001\u4E0D\u80FD\u8CFA\u91D1\u5E63\u3002"),I("div",{class:"typerow"},b,I("button",{class:"btn",onclick:E},"\u78BA\u5B9A")))),setTimeout(()=>b.focus(),50)}async function ni(){await hn(!0);let l={};for(let y=0;y<localStorage.length;y++){let b=localStorage.key(y);/^hw_/.test(b)&&b!=="hw_mode"&&(l[b]=localStorage.getItem(b))}return{app:"hero-world",v:1,mode:n,at:new Date().toISOString(),db:await Nd(""),ls:l}}async function ii(){try{let l=new Blob([JSON.stringify(await ni())],{type:"application/json"}),y=I("a",{href:URL.createObjectURL(l),download:"\u65B9\u584A\u4E16\u754C\u5099\u4EFD_"+lr()+".json"});document.body.append(y),y.click(),setTimeout(()=>{URL.revokeObjectURL(y.href),y.remove()},1500),Rt("\u5099\u4EFD\u6A94\u4E0B\u8F09\u597D\u4E86\uFF0C\u597D\u597D\u6536\u8457")}catch(l){Rt("\u532F\u51FA\u5931\u6557\uFF1A"+l.message)}}async function es(l){try{let y=JSON.parse(await l.text());if(!y||y.app!=="hero-world"||!y.db||typeof y.db!="object")throw new Error("\u9019\u4E0D\u662F\u65B9\u584A\u4E16\u754C\u7684\u5099\u4EFD\u6A94");if(!confirm("\u532F\u5165\u6703\u628A\u73FE\u5728\u9019\u500B\u4E16\u754C\u63DB\u6210\u5099\u4EFD\u88E1\u7684\u4E16\u754C\uFF08\u91D1\u5E63\u4E5F\u6703\u63DB\u6210\u5099\u4EFD\u7684\uFF09\uFF0C\u78BA\u5B9A\u55CE\uFF1F"))return;c.resetting=!0,await Ud([]),await Cu(y.db);for(let b in y.ls||{})/^hw_/.test(b)&&b!=="hw_mode"&&Di(b,y.ls[b]);location.reload()}catch(y){c.resetting=!1,Rt("\u532F\u5165\u5931\u6557\uFF1A"+(y&&y.name==="QuotaExceededError"?"\u5132\u5B58\u7A7A\u9593\u4E0D\u5920":y.message))}}async function pr(){if(confirm("\u78BA\u5B9A\u8981\u91CD\u7F6E\u4E16\u754C\u55CE\uFF1F\u84CB\u597D\u7684\u6771\u897F\u6703\u5168\u90E8\u6D88\u5931\uFF08\u91D1\u5E63\u4FDD\u7559\uFF09\u3002")){c.resetting=!0,Di("hw_dim","overworld");try{await Ud(["hw_coins"])}catch(l){console.warn(l)}location.reload()}}function on(l){document.pointerLockElement&&document.exitPointerLock(),c.overlay=l,fi(),w("open:"+l,1),l==="inv"?($t=-1,ce=null,Pn()):l==="shop"?de():l==="set"?un():l==="furnace"?tn():l==="portal"?ye():l==="trade"?Je():l==="chest"?(ce=null,xn()):l==="map"?_h():l==="ach"?Qx():l==="quests"?l_():l==="book"?(Vo=null,Ho()):l==="petname"?Gx():l==="quiz"&&Py(Tt.ov,{onAnswer:()=>w("stele_answers"),onReward:y=>{hi(A,y),W(),c.dirtyMeta=!0,hn()},onClose:()=>{c.overlay=null}})}function me(){if(dt.panel){try{dt.ws=dt.panel.program().ws||dt.ws}catch{}dt.panel.dispose(),dt.panel=null,dt.ex=null}if(c.overlay==="book")try{speechSynthesis.cancel()}catch{}Tt.ov.hidden=!0,Tt.ov.innerHTML="",c.overlay=null,Ne&&(Ne.busy=!1,Ne=null)}let an=()=>{Tt.btnSnd.textContent=Za()?"\u{1F507}":"\u{1F50A}"};Tt.btnSnd.onclick=()=>{ku(),Qd(),an()},["pointerdown","keydown"].forEach(l=>addEventListener(l,()=>ku(),{capture:!0,once:!0})),an(),Tt.btnInv.onclick=()=>c.overlay==="inv"?me():on("inv"),Tt.btnShop.onclick=()=>c.overlay==="shop"?me():on("shop"),Tt.btnSet.onclick=()=>c.overlay==="set"?me():on("set"),Tt.btnView.onclick=()=>Un(),Tt.bRide.onclick=()=>zo(),Tt.bMap.onclick=()=>c.overlay==="map"?me():on("map"),Tt.restOk.onclick=()=>{Tt.rest.hidden=!0},Tt.bQuest.onclick=()=>c.overlay==="quests"?me():on("quests"),Tt.bAch.onclick=()=>c.overlay==="ach"?me():on("ach");function Un(){c.view=c.view==="fp"?"tp":"fp",Rt(c.view==="fp"?"\u7B2C\u4E00\u4EBA\u7A31":"\u7B2C\u4E09\u4EBA\u7A31")}function Ti(){c.ride||(c.fly=!c.fly,c.v.y=0,Tt.root.classList.toggle("flying",c.fly),Rt(c.fly?"\u98DB\u884C\uFF1A\u958B\uFF08\u8DF3\uFF1D\u4E0A\u5347\u3001\u4E0B\uFF1D\u4E0B\u964D\uFF09":"\u98DB\u884C\uFF1A\u95DC"))}let Ri=new ot;function Yn(){let l=Math.cos(c.pitch);return{x:-Math.sin(c.yaw)*l,y:Math.sin(c.pitch),z:-Math.cos(c.yaw)*l}}let mr=()=>({x:c.p.x,y:c.p.y+1.62+c.eyeOff+(c.ride?Ex[c.ride.kind]:0),z:c.p.z}),Zp=l=>l&&!m.flat.liquid[l],rh=l=>m.flat.boxes[l]||(m.flat.shape[l]===4?Tx:m.flat.shape[l]===8?Rx:null),gr=m.get("scaffold")?m.num("scaffold"):-1,Jp=l=>{let y=Math.floor(l.x),b=Math.floor(l.y),E=Math.floor(l.z);return m.flat.climb[vt.get(y,b,E)]===2?(P,X,tt)=>P===y&&X===b&&tt===E?0:vt.get(P,X,tt):ti};function Kp(l){if(l.n!==gr||l.face[1]===-1)return null;let y=l.y;for(;y<l.y+16&&vt.get(l.x,y+1,l.z)===gr;)y++;let b=vt.get(l.x,y+1,l.z);return y+1<64&&(!b||m.flat.liquid[b])?{x:l.x,y:y+1,z:l.z}:null}function _i(l,y,b){if(l==="screen"){Ri.set(y/innerWidth*2-1,-(b/innerHeight)*2+1,.5).unproject(ht).sub(ht.position).normalize();let tt=ht.position,xt=c.view==="tp"?tt.distanceTo(new ot(c.p.x,c.p.y+1.62,c.p.z)):0,lt={x:tt.x,y:tt.y,z:tt.z},bt={x:Ri.x,y:Ri.y,z:Ri.z};c.lastRay={o:lt,d:bt};let Kt=wo(lt,bt,nh+1+xt,Jp(lt),Zp,rh);return Kt&&(Kt.at={x:lt.x+bt.x*Kt.dist,y:lt.y+bt.y*Kt.dist,z:lt.z+bt.z*Kt.dist}),Kt}let E=mr(),P=Yn();c.lastRay={o:E,d:P};let X=wo(E,P,nh,Jp(E),Zp,rh);return X&&(X.at={x:E.x+P.x*X.dist,y:E.y+P.y*X.dist,z:E.z+P.z*X.dist}),X}function fi(){c.mining.active=!1,c.mining.k="",c.mining.t=0,Ee.visible=!1}function Cx(l,y,b){dn("door");let E=m.get(vt.get(l,y,b)),P=m.get(E.openAs||E.closeAs);if(!P)return;let X=xt=>{let lt=m.get(xt);return lt&&lt.interact==="door"},tt=y;for(;X(vt.get(l,tt-1,b));)tt--;for(let xt=tt;X(vt.get(l,xt,b));xt++)vt.set(l,xt,b,P.n);c.dirtyMeta=!0}let Qp=()=>{let l=D.slots[c.sel];return l?m.toolOf(l.id):null};function Ix(l){let y=l.n,b=t.creative?{time:t.breakTime,harvest:!1,usesTool:!1,creative:!0}:Co(m.get(y),Qp());if(!vt.set(l.x,l.y,l.z,0))return;nt.sendBlock(l.x,l.y,l.z,0);let E=l.x+","+l.y+","+l.z,P=m.get(y);if(pt[E]){if(t.drops){for(let lt of pt[E].slots)if(lt)for(let bt=0;bt<lt.count;bt++)St(lt.id,l.x+.5,l.y+.4,l.z+.5)}delete pt[E]}if(P&&P.crop){if(delete Dt[E],t.drops)for(let lt of Xd(P.stage|0))for(let bt=0;bt<lt.n;bt++)St(lt.id,l.x+.5,l.y+.3,l.z+.5);c.stats.harvested=(c.stats.harvested||0)+(P.stage===3?1:0),P.stage===3&&w("harvested"),c.dirtyMeta=!0;return}let X=b.harvest?m.dropOf(y):null;if(X&&St(X,l.x+.5,l.y+.4,l.z+.5),t.drops&&P.pattern==="leaves"&&Math.random()<(f.appleChance||.1)?St("apple",l.x+.5,l.y+.4,l.z+.5):!b.harvest&&!b.creative&&Rt(`${m.name(y)}\u8981\u7528\u66F4\u597D\u7684\u5DE5\u5177\u6316\uFF0C\u624D\u6703\u6389\u6771\u897F`),P.id==="bamboo"||P.id==="scaffold")for(let lt=l.y+1;vt.get(l.x,lt,l.z)===y;lt++)vt.set(l.x,lt,l.z,0),t.drops&&St(P.id,l.x+.5,lt+.4,l.z+.5);let tt=vt.get(l.x,l.y+1,l.z);if(m.flat.plant[tt]){delete Dt[l.x+","+(l.y+1)+","+l.z],vt.set(l.x,l.y+1,l.z,0);let lt=t.drops&&m.dropOf(tt);lt&&St(lt,l.x+.5,l.y+1.3,l.z+.5)}if(m.get(y).interact==="door")for(let lt of[-1,1]){let bt=vt.get(l.x,l.y+lt,l.z);m.get(bt)&&m.get(bt).interact==="door"&&vt.set(l.x,l.y+lt,l.z,0)}let xt=l.x+","+l.y+","+l.z;if(c.bed&&c.bed.x===l.x&&c.bed.y===l.y&&c.bed.z===l.z&&(c.bed=null,Rt("\u5E8A\u62C6\u6389\u4E86\uFF0C\u91CD\u751F\u9EDE\u6539\u56DE\u51FA\u751F\u9EDE")),K[xt]){let lt=dp(K[xt]);for(let bt in lt)for(let Kt=0;Kt<lt[bt];Kt++)St(bt,l.x+.5,l.y+.4,l.z+.5);delete K[xt]}if(b.usesTool){let lt=fr(D,c.sel,m);lt.broke&&Rt(`\u4F60\u7684${m.name(lt.id)}\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01`),It()}c.dirtyMeta=!0,c.stats.mined++,dn("break",hr(P)),w("mined"),w("mine:"+(P.pattern==="log"?"wood":P.id))}function Ur(l){let y=D.slots[c.sel],b=y&&m.get(y.id);if(b&&b.food)return t.damage?(jd(_t,b.food,20)?(dn("eat"),ui(D,c.sel,1),B(),It(),c.dirtyMeta=!0,Rt(`\u5403\u4E86${b.name_zh}\uFF0C\u597D\u98FD\uFF01`),c.stats.ate=(c.stats.ate||0)+1):Rt("\u73FE\u5728\u4E0D\u9913"),!0):(Rt("\u5275\u9020\u6A21\u5F0F\u4E0D\u6703\u9913"),!0);if(b&&b.id==="shadow_flint"){if(!t.portals)return Rt("\u5275\u9020\u6A21\u5F0F\u4E0D\u80FD\u958B\u6697\u5F71\u50B3\u9001\u9580"),!0;let Xt=m.num("dark_crystal"),be=l&&l.n===Xt?yd((en,Bn,Xn)=>vt.get(en,Bn,Xn),l.x,l.y,l.z,Xt):null;if(!be)return Rt("\u5148\u7528 10 \u500B\u6697\u6676\u6392\u4E00\u500B\u6846\uFF08\u88E1\u9762\u7A7A 2 \u683C\u5BEC\u30013 \u683C\u9AD8\uFF09\uFF0C\u518D\u5C0D\u8457\u6846\u9EDE\u706B\u7A2E"),!1;let Qe=m.num("shadow_portal");for(let en of be)vt.set(en[0],en[1],en[2],Qe);return w("portal_lit"),ui(D,c.sel,1),It(),c.dirtyMeta=!0,Rt(e==="shadow"?"\u50B3\u9001\u9580\u4EAE\u4E86\uFF01\u8D70\u9032\u53BB\u5C31\u80FD\u56DE\u5BB6":"\u6697\u5F71\u50B3\u9001\u9580\u4EAE\u4E86\uFF01\u8D70\u9032\u53BB\u5C31\u80FD\u5230\u6697\u5F71\u754C"),!0}if(b&&b.id==="fishing_rod")return c.fish?qx():Xx(),!0;if(b&&b.id==="bow")return gh(),!0;if(b&&b.id==="book")return on("book"),!0;if(b&&b.id==="robot")return nm(l),!0;if(b&&b.place==="boat"){if(c.ride)return Rt("\u5148\u4E0B\u4F86\u518D\u653E"),!0;let Xt=c.lastRay,be=Xt&&wo(Xt.o,Xt.d,nh+1,ti,en=>m.flat.liquid[en]||m.flat.solid[en]);if(!be||!m.flat.liquid[be.n]||vt.get(be.x,be.y+1,be.z))return Rt("\u8239\u8981\u653E\u5728\u6C34\u9762\u4E0A"),!1;c.p={x:be.x+.5,y:be.y+1-.15,z:be.z+.5};let Qe=oh("boat",c.p,c.yaw,{y:be.y+1});return t.consume&&ui(D,c.sel,1),It(),Oo("boat",{y:be.y+1,veh:Qe}),!0}if(b&&b.place==="minecart"){if(c.ride)return Rt("\u5148\u4E0B\u4F86\u518D\u653E"),!0;let Xt=l&&m.get(l.n);if(!Xt||!Xt.rail)return Rt("\u7926\u8ECA\u8981\u653E\u5728\u9435\u8ECC\u4E0A"),!1;let be=ad(Xt.rail,l.x,l.y,l.z,-Math.sin(c.yaw),-Math.cos(c.yaw),Bn=>!!Oa(Ai,l.x,l.y,l.z,Bn,Xt.rail)),Qe=bu(be),en=oh("minecart",{x:Qe.x,y:Qe.y+.05,z:Qe.z},Qe.yaw,{st:be});return t.consume&&ui(D,c.sel,1),It(),Oo("minecart",{st:be,veh:en}),!0}if(!l)return!1;let E=m.get(l.n);if(E&&E.interact==="chest"){if(dn("chest"),Re=l.x+","+l.y+","+l.z,E.id==="loot_chest"&&!pt[Re]){let Xt=L.ruins&&L.ruins.at(l.x,l.z);pt[Re]=Rg(Va,(u.loot||{})[Xt?Xt.kind:"forest_ruins"],Tg(l.x,l.y,l.z),x),w("loot"),Rt("\u627E\u5230\u907A\u8DE1\u7684\u5BF6\u7BB1\u4E86\uFF01"),c.dirtyMeta=!0}return on("chest"),!0}let P=b&&m.toolOf(y.id);if(P&&P.type==="hoe"&&Wd(E.id,!vt.get(l.x,l.y+1,l.z)||m.flat.plant[vt.get(l.x,l.y+1,l.z)])){if(vt.set(l.x,l.y+1,l.z,0),vt.set(l.x,l.y,l.z,m.num("farmland")),t.consume){let Xt=fr(D,c.sel,m);Xt.broke&&Rt(`\u4F60\u7684${m.name(Xt.id)}\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01`)}return It(),c.dirtyMeta=!0,!0}if(b&&b.place==="crop")return E.id!=="farmland"||l.face[1]!==1||vt.get(l.x,l.y+1,l.z)?(Rt("\u7A2E\u5B50\u8981\u7A2E\u5728\u8015\u5730\u4E0A\uFF08\u5148\u7528\u92E4\u982D\u92E4\u5730\uFF09"),!1):(vt.set(l.x,l.y+1,l.z,m.num("wheat_0")),Dt[l.x+","+(l.y+1)+","+l.z]={t:Date.now(),wet:qd(ti,Xt=>m.flat.liquid[Xt]===1,l.x,l.y,l.z)},t.consume&&ui(D,c.sel,1),It(),c.dirtyMeta=!0,c.stats.planted=(c.stats.planted||0)+1,!0);let X=m.get(l.n);if(X&&X.interact==="riddle")return r_(l),!0;if(X&&X.interact==="quiz")return t.coins?(on("quiz"),!0):(Rt("\u5275\u9020\u6A21\u5F0F\u4E0D\u80FD\u8CFA\u91D1\u5E63\uFF0C\u56DE\u751F\u5B58\u6A21\u5F0F\u518D\u4F86\u7B54\u984C\u5427"),!0);let tt=D.slots[c.sel]&&m.get(D.slots[c.sel].id).placeable;if(X&&X.interact==="door")return Cx(l.x,l.y,l.z),!0;if(X&&X.interact==="portal"&&!tt&&!t.portals)return Rt("\u5275\u9020\u6A21\u5F0F\u4E0D\u80FD\u9032\u50B3\u9001\u9580"),!0;if(X&&X.interact==="portal"&&!tt)return xi=X.portal,on("portal"),!0;if(X&&X.interact==="bed"&&!tt&&e==="shadow")return Rt("\u6697\u5F71\u754C\u7761\u4E0D\u8457\uFF0C\u5E8A\u53EA\u80FD\u5728\u539F\u672C\u7684\u4E16\u754C\u8A2D\u91CD\u751F\u9EDE"),!0;if(X&&X.interact==="bed"&&!tt)return c.bed={x:l.x,y:l.y,z:l.z},c.dirtyMeta=!0,w("bed"),Rt("\u91CD\u751F\u9EDE\u8A2D\u597D\u4E86\uFF1A\u6688\u5012\u6703\u56DE\u5230\u9019\u5F35\u5E8A"),!0;if(X&&X.interact==="craft"&&!tt)return on("inv"),!0;if(X&&X.interact==="furnace"&&!tt)return ei=l.x+","+l.y+","+l.z,on("furnace"),!0;let xt=D.slots[c.sel];if(!xt)return Rt("\u5FEB\u6377\u5217\u9019\u683C\u662F\u7A7A\u7684"),!1;let lt=m.get(xt.id);if(!lt||!lt.placeable)return Rt(`${m.name(xt.id)} \u4E0D\u80FD\u653E`),!1;if(lt.id==="scaffold"&&l.n===gr&&l.face[1]!==-1){let Xt=Kp(l);return!Xt||!vt.set(Xt.x,Xt.y,Xt.z,gr)?(Rt("\u9019\u6839\u9DF9\u67B6\u4E0A\u9762\u653E\u4E0D\u4E0B\u4E86"),!1):(nt.sendBlock(Xt.x,Xt.y,Xt.z,gr),dn("place","wood"),t.consume&&ui(D,c.sel,1),c.dirtyMeta=!0,It(),c.stats.placed++,Ot(Xt.x,Xt.y,Xt.z,lt.id),!0)}if(lt.place==="slab"&&lt.fullAs&&l.n===lt.n&&l.face[1]===1&&vt.set(l.x,l.y,l.z,m.num(lt.fullAs)))return t.consume&&ui(D,c.sel,1),It(),c.stats.placed++,c.dirtyMeta=!0,!0;let bt=m.flat.plant[l.n]&&!m.flat.plant[lt.n],Kt=bt?l.x:l.x+l.face[0],we=bt?l.y:l.y+l.face[1],Te=bt?l.z:l.z+l.face[2];if(we<0||we>=64)return!1;let Fe=vt.get(Kt,we,Te);if(Fe&&!m.flat.liquid[Fe]&&!(bt&&m.flat.plant[Fe]))return!1;let Ye=.6/2;if(lt.solid&&Kt+1>c.p.x-Ye&&Kt<c.p.x+Ye&&Te+1>c.p.z-Ye&&Te<c.p.z+Ye&&we+1>c.p.y&&we<c.p.y+1.8)return!1;if(m.flat.plant[lt.n]&&!m.flat.solid[vt.get(Kt,we-1,Te)])return Rt(`${lt.name_zh}\u8981\u7A2E\u5728\u5730\u4E0A`),!1;let Mn=lt.n;if(lt.place==="slab"){let Xt=l.at?l.at.y-Math.floor(l.at.y):0;(l.face[1]===-1||l.face[1]===0&&Xt>.5)&&m.get(lt.id+"_top")&&(Mn=m.num(lt.id+"_top"))}else if(lt.place==="stairs"){let Xt=-Math.sin(c.yaw),be=-Math.cos(c.yaw),Qe=Math.abs(Xt)>Math.abs(be)?Xt>0?1:3:be>0?2:0,en=m.get(lt.id+["","_e","_s","_w"][Qe]);en&&(Mn=en.n)}let Ce=null;if(lt.place==="rail"){if(!m.flat.solid[vt.get(Kt,we-1,Te)])return Rt("\u9435\u8ECC\u8981\u653E\u5728\u5730\u4E0A"),!1;let Xt=-Math.sin(c.yaw),be=-Math.cos(c.yaw),Qe=vu(Ai,Kt,we,Te,!!lt.powered,Math.abs(Xt)>Math.abs(be)?"e":"n");Mn=m.num(Fa(!!lt.powered,Qe.shape)),Ce=Qe.updates}if(!vt.set(Kt,we,Te,Mn))return!1;if(nt.sendBlock(Kt,we,Te,Mn),Ce)for(let[Xt,be,Qe,en]of Ce){let Bn=Ai(Xt,be,Qe);Bn&&vt.set(Xt,be,Qe,m.num(Fa(Bn.powered,en)))}return dn("place",hr(lt)),lt.interact==="door"&&!vt.get(Kt,we+1,Te)&&vt.set(Kt,we+1,Te,lt.n),t.consume&&ui(D,c.sel,1),c.dirtyMeta=!0,It(),c.stats.placed++,Ot(Kt,we,Te,lt.id),!0}let No={},kr=l=>No[l]||(No[l]=(()=>{let y=new Gn({color:l});return y.userData.base=new Pe(l),y})());function Px(l){let y=new wn,b=(E,P,X,tt,xt,lt,bt)=>{let Kt=new $e(new ln(E,P,X),kr(tt));Kt.position.set(xt,lt,bt),y.add(Kt)};if(l==="boat"){b(.9,.08,1.5,"#8C6640",0,.04,0);for(let E of[-1,1])b(.08,.3,1.5,"#A97E4E",E*.45,.19,0),b(.9,.3,.08,"#A97E4E",0,.19,E*.75);b(.9,.06,.25,"#C49A63",0,.25,.1)}else{b(.9,.08,1.1,"#5E6660",0,.12,0);for(let E of[-1,1])b(.08,.45,1.1,"#8C8A84",E*.45,.35,0),b(.9,.45,.08,"#8C8A84",0,.35,E*.55),b(.06,.18,.18,"#26302A",E*.47,.1,.35),b(.06,.18,.18,"#26302A",E*.47,.1,-.35)}return y}c.vehicles=[];function oh(l,y,b,E){let P=Px(l);P.rotation.order="YXZ",P.position.set(y.x,y.y,y.z),P.rotation.y=b,mt.add(P);let X=Object.assign({kind:l,p:{x:y.x,y:y.y,z:y.z},yaw:b,obj:P,hits:0},E);return X.m={kind:"vehicle",veh:X,id:-2},c.vehicles.push(X),X}function ah(l){c.ride||c.dead||(c.p={x:l.p.x,y:l.p.y,z:l.p.z},l.kind==="boat"?Oo("boat",{y:l.y,veh:l}):(l.st.v=0,Oo("minecart",{st:l.st,veh:l})))}function lh(l){if(!(c.ride&&c.ride.veh===l)){if(l.hits++,l.hits<2){Rt("\u518D\u6253\u4E00\u4E0B\u5C31\u80FD\u6536\u8D77\u4F86"),l.obj.position.y=l.p.y+.15,setTimeout(()=>{l.obj.position.y=l.p.y},120);return}c.vehicles.splice(c.vehicles.indexOf(l),1),mt.remove(l.obj),St(l.kind,l.p.x,l.p.y+.5,l.p.z),c.dirtyMeta=!0,Rt(l.kind==="boat"?"\u8239\u6536\u8D77\u4F86\u4E86":"\u7926\u8ECA\u6536\u8D77\u4F86\u4E86")}}let di=Ju(Wn(Qi.default.KEY,null)),dt=Object.assign(Hp(T.bot,m,di.caps.bag),{obj:null,r:null,vis:null,run:null,anim:null,panel:null,ws:null,m:{kind:"robot",id:-3}});dt.outMain=dt.out,e==="shadow"&&(dt.out=Ku(T.botS&&T.botS.out));let Lx=()=>Object.assign({hw_bot:{given:dt.given,out:e==="overworld"?dt.out:dt.outMain,bag:Qu(dt.bag),name:dt.name,flag:dt.flag}},e==="shadow"?{hw_bot_s:{out:dt.out}}:{}),zn=()=>dt.name||Zu;function Dx(l,y,b,E){let P=vt.get(l,y,b);if(!vt.set(l,y,b,E))return;if(nt.sendBlock(l,y,b,E),c.dirtyMeta=!0,E){dn("place",hr(m.get(E))),Ot(l,y,b,m.get(E).id);return}dn("break",hr(m.get(P))),delete Dt[l+","+y+","+b];let X=vt.get(l,y+1,b);if(m.flat.plant[X]){delete Dt[l+","+(y+1)+","+b],vt.set(l,y+1,b,0);let tt=t.drops&&m.dropOf(X);tt&&St(tt,l+.5,y+1.3,b+.5)}}function Nx(l){for(let y=c.drops.length-1;y>=0;y--){let b=c.drops[y];Math.floor(b.p.x)!==l.x||Math.floor(b.p.z)!==l.z||Math.abs(b.p.y-l.y)>1.2||vn(dt.bag,b.id,1,x)||(mt.remove(b.s),c.drops.splice(y,1))}}let Uo={reg:m,get:ti,set:Dx,ready:(l,y)=>vt.ready(l,y),player:()=>c.p,spawn:re,bag:dt.bag,caps:di.caps,creative:t.creative,pickup:Nx,WH:64,pw:.6,ph:1.8,flag:e==="overworld"?dt.flag:null},Ms=Xp(Uo),ch=()=>dt.stepS||(ih?.1:Bp)/(di.caps.speed||1);function sl(){if(!dt.out){dt.obj&&mt.remove(dt.obj),dt.obj=null,dt.r=null;return}dt.r={...dt.out},dt.obj||(dt.obj=_x({name:zn()}),mt.add(dt.obj)),dt.vis={x:dt.r.x+.5,y:dt.r.y,z:dt.r.z+.5,yaw:$p(dt.r.d)},em(0)}function tm(){dt.flagObj&&mt.remove(dt.flagObj),dt.flagObj=null,Uo.flag=e==="overworld"?dt.flag:null,Uo.flag&&(dt.flagObj=vx(),dt.flagObj.position.set(dt.flag[0]+.5,dt.flag[1],dt.flag[2]+.5),mt.add(dt.flagObj))}function Ux(){dt.flag=[Math.floor(c.p.x),Math.floor(c.p.y+.01),Math.floor(c.p.z)],tm(),c.dirtyMeta=!0,hn(),Rt("\u{1F6A9} \u65D7\u5B50\u63D2\u597D\u4E86\uFF01\u300C\u5230\u65D7\u5B50\u4E86\u300D\u5C31\u662F\u8D70\u5230\u9019\u4E00\u683C")}function em(l){let y=dt.vis,b=dt.r,E=l?1-Math.exp(-14*l):1,P=$p(b.d);y.x+=(b.x+.5-y.x)*E,y.y+=(b.y-y.y)*E,y.z+=(b.z+.5-y.z)*E,y.yaw+=Math.atan2(Math.sin(P-y.yaw),Math.cos(P-y.yaw))*E,dt.obj.position.set(y.x,y.y,y.z),dt.obj.rotation.y=y.yaw}function ko(){if(di=Ju(Wn(Qi.default.KEY,null)),Uo.caps=di.caps,Gp(dt.bag,di.caps.bag),!(dt.given||!di.ok)){if(vn(D,"robot",1,x)){Rt("\u6A5F\u5668\u4EBA\u5C0F\u65B9\u60F3\u4F86\uFF0C\u53EF\u662F\u80CC\u5305\u6EFF\u4E86\uFF01\u7A7A\u51FA\u4E00\u683C\u518D\u56DE\u4F86");return}dt.given=!0,It(),c.dirtyMeta=!0,hn(),Rt("\u6A5F\u5668\u4EBA\u5C0F\u65B9\u4F86\u4E86\uFF01\u62FF\u8457\u5B83\u9EDE\u5730\u9762\u653E\u51FA\u4F86")}}function nm(l){if(dt.r){Rt(zn()+"\u5DF2\u7D93\u5728\u5916\u9762\u4E86");return}let y=l?l.x+l.face[0]:0,b=l?l.y+l.face[1]:0,E=l?l.z+l.face[2]:0;if(!l||Ms.inBounds(y,b,E)!==!0||Ms.solid(Ms.get(y,b,E))||Ms.liquid(Ms.get(y,b,E))||!Ms.solid(Ms.get(y,b-1,E))){Rt("\u62FF\u8457\u5C0F\u65B9\u9EDE\u5730\u9762\uFF0C\u653E\u5728\u7A7A\u7A7A\u7684\u5730\u4E0A");return}ui(D,c.sel,1),It(),dt.out={x:y,y:b,z:E,d:Wp(c.yaw)},sl(),c.dirtyMeta=!0,hn(),Or()}let uh=null;function kx(){let l="?v="+(window.AILAB_V=window.AILAB_V||qw),y=(b,E)=>()=>E()?0:new Promise((P,X)=>{let tt=document.createElement("script");tt.src=b+l,tt.onload=P,tt.onerror=()=>X(new Error("load "+b)),document.head.append(tt)});return uh||(uh=Promise.resolve().then(y("../../ailab/ailab-core.js",()=>window.AILab)).then(y("../../ailab/panel.js",()=>window.AILabPanel)).catch(b=>{throw uh=null,b}))}let ns=(l,y)=>I("button",{type:"button",class:"alp-btn",onclick:y},l);function Fr(){if(!dt.ex)return;let l=D.slots[c.sel],y=l&&m.get(l.id),b=dt.bag.slots.filter(Boolean);dt.ex.bag.textContent=`${zn()}\u7684\u80CC\u5305\uFF08${b.length}/${dt.bag.slots.length} \u683C\uFF09\uFF1A`+(b.length?b.map(E=>`${m.name(E.id)} \xD7${E.count}`).join("\u3001"):"\u7A7A\u7A7A\u7684"),dt.ex.give.textContent=y&&y.id!=="robot"?`\u628A\u624B\u4E0A\u7684${y.name_zh} \xD7${l.count}\u7D66${zn()}`:`\u628A\u624B\u4E0A\u7684\u6771\u897F\u7D66${zn()}`}function Fx(){if(t.creative)return Hd(m).map(y=>[m.name(y),y]);let l=[];return dt.bag.slots.forEach(y=>{y&&m.get(y.id).placeable&&!l.some(b=>b[1]===y.id)&&l.push([m.name(y.id),y.id])}),l}function Or(){if(!dt.r)return;document.pointerLockElement&&document.exitPointerLock(),c.overlay&&c.overlay!=="robot"&&me(),fi(),c.overlay="robot";let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=I("div",{class:"panel robot",style:"width:min(1100px,100%);height:calc(100vh - 32px);max-height:none;padding:8px;overflow:hidden;display:flex;flex-direction:column;user-select:none;-webkit-user-select:none"},I("p",{class:"muted"},"\u7A4D\u6728\u8F09\u5165\u4E2D\u2026"));l.append(y),kx().then(()=>{if(c.overlay!=="robot"||dt.panel)return;y.innerHTML="",dt.ex={bag:I("b",{style:"flex-basis:100%"}),give:ns("",sm),name:I("span",{style:"display:contents"})},di.caps.name&&dt.ex.name.append(ns("\u270F\uFE0F \u53D6\u540D\u5B57",im));let b=Vp(di),E=b.includes("bot_at_goal")&&e==="overworld"?ns("\u{1F6A9} \u5728\u9019\u88E1\u63D2\u65D7\u5B50",Ux):null,P=I("div",{style:"display:flex;flex-wrap:wrap;align-items:center;gap:6px;flex-basis:100%"},dt.ex.bag,dt.ex.give,ns("\u5168\u90E8\u62FF\u56DE\u4F86",rm),dt.ex.name,E,ns("\u6536\u56DE"+zn(),om),ns("\u95DC\u9589",me));dt.panel=window.AILabPanel.create(y,{toolbox:b,allowed:b,choices:Fx,workspace:dt.ws,from:"game",onRun:lm,onStop:()=>Fo(),extra:P,digUD:!!di.caps.digUD,placeUp:!!di.caps.placeUp}),Fr(),dt.run&&dt.panel.running(!0)},()=>{c.overlay==="robot"&&(y.innerHTML="",y.append(I("p",{},"\u7A4D\u6728\u9762\u677F\u8F09\u4E0D\u51FA\u4F86\uFF08\u8981\u9023\u4E0A\u7DB2\u8DEF\uFF09\uFF0C\u7B49\u4E00\u4E0B\u518D\u8A66\u8A66"),I("div",{class:"row"},ns("\u91CD\u8A66",Or),ns("\u95DC\u9589",me))))})}function im(){let l=I("input",{class:"alp-in",type:"text",maxlength:String(nl),autocomplete:"off",value:dt.name,placeholder:Zu,"aria-label":"\u6A5F\u5668\u4EBA\u7684\u540D\u5B57"}),y=()=>{dt.name=Io(l.value).slice(0,nl),dt.obj&&Yp(dt.obj,zn()),c.dirtyMeta=!0,hn(),Rt(`\u6A5F\u5668\u4EBA\u7684\u540D\u5B57\u53EB\u300C${zn()}\u300D\u4E86\uFF01`),dt.ex.name.innerHTML="",dt.ex.name.append(ns("\u270F\uFE0F \u53D6\u540D\u5B57",im)),Fr()};l.addEventListener("keydown",b=>{b.stopPropagation(),b.key==="Enter"&&y()}),dt.ex.name.innerHTML="",dt.ex.name.append(l,ns("\u597D\u4E86",y)),setTimeout(()=>l.focus(),30)}function sm(){let l=D.slots[c.sel],y=l&&m.get(l.id);if(!y||y.id==="robot"){Rt("\u5148\u5728\u5FEB\u6377\u5217\u9078\u4E00\u683C\u6771\u897F\uFF0C\u518D\u6253\u958B\u5C0F\u65B9");return}let b=dt.bag.slots.length,E=dt.bag.slots.map(tt=>tt&&{...tt}),P=vn(dt.bag,l.id,l.count,x),X=l.count-P;if(!X){Rt(zn()+"\u7684\u80CC\u5305\u6EFF\u4E86");return}if(Number.isFinite(l.dur)){let tt=dt.bag.slots.findIndex((xt,lt)=>xt&&!E[lt]&&xt.id===l.id);tt>=0&&tt<b&&(dt.bag.slots[tt].dur=l.dur)}P?l.count=P:D.slots[c.sel]=null,c.dirtyMeta=!0,It(),Fr(),Rt(`\u7D66${zn()} ${y.name_zh} \xD7${X}`)}function rm(){let l=0;dt.bag.slots.forEach((y,b)=>{if(!y)return;let E=D.slots.indexOf(null);if(y.count===1&&Number.isFinite(y.dur)&&E>=0)D.slots[E]={...y};else{let P=vn(D,y.id,y.count,x);for(let X=0;X<P;X++)St(y.id,c.p.x,c.p.y+1,c.p.z)}l+=y.count,dt.bag.slots[b]=null}),c.dirtyMeta=!0,It(),Fr(),Rt(l?`${zn()}\u80CC\u5305\u88E1\u7684\u6771\u897F\u90FD\u62FF\u56DE\u4F86\u4E86`:`${zn()}\u7684\u80CC\u5305\u662F\u7A7A\u7684`)}function om(){if(vn(D,"robot",1,x)){Rt(`\u80CC\u5305\u6EFF\u4E86\uFF0C\u7A7A\u51FA\u4E00\u683C\u624D\u80FD\u6536\u56DE${zn()}`);return}Fo(!0),dt.out=null,sl(),me(),It(),c.dirtyMeta=!0,hn(),Rt(`${zn()}\u6536\u56DE\u80CC\u5305\u4E86`)}let am="min-height:48px;min-width:48px;padding:0 14px;border:0;border-radius:12px;font:inherit;font-weight:700;cursor:pointer;touch-action:manipulation;";dt.hudTxt=I("span",{}),dt.hud=I("div",{id:"bothud",hidden:!0,style:"position:fixed;left:50%;bottom:calc(max(12px, env(safe-area-inset-bottom)) + 96px);transform:translateX(-50%);z-index:9;display:flex;align-items:center;gap:8px;padding:6px 6px 6px 14px;background:#EFEBDD;color:#26302A;border:3px solid #26302A;border-radius:14px;box-shadow:3px 3px 0 rgba(21,23,20,.25);font-size:16px;font-weight:700;white-space:nowrap"},dt.hudTxt,I("button",{type:"button",class:"bot-stop","aria-label":"\u505C\u6B62",style:am+"background:#E0352B;color:#fff",onclick:()=>Fo()},"\u25A0 \u505C\u6B62"),I("button",{type:"button",class:"bot-open",style:am+"background:#fff;color:#26302A;border:2px solid #26302A",onclick:()=>Or()},"\u6253\u958B\u9762\u677F")),document.body.append(dt.hud);function hh(){dt.run&&(dt.hudTxt.textContent=`${zn()}${c.overlay&&c.overlay!=="robot"?"\u7B49\u4F60\u4E00\u4E0B\u2026":"\u5DE5\u4F5C\u4E2D\u2026"} \u6B65\u6578 ${dt.run.m.state.actions}/${di.caps.steps}`)}function lm(l){if(dt.run||!dt.r)return;let y=Array.isArray(l)?l:l&&l.ast||[];if(!Qi.default.countBlocks(y)){Rt("\u9084\u6C92\u6709\u653E\u4EFB\u4F55\u7A4D\u6728\u5594");return}dt.run={m:Qi.default.vm(y,dt.r,Ms,{maxActions:di.caps.steps}),t:0},dt.r=dt.run.m.robot,me(),dt.hud.hidden=!1,hh(),w("bot_run")}function Ox(){let l=dt.run,y=dt.r;if(Math.hypot(y.x+.5-c.p.x,y.z+.5-c.p.z)>ju){l.m.stop(),rl("far");return}let b=l.m.step();if(!b){rl(l.m.state.err);return}dt.out={x:y.x,y:y.y,z:y.z,d:y.d},c.dirtyMeta=!0;let E=b.op,P=b.ok?E==="fwd"||E==="best"?"walk":E==="dig"?"dig":E==="turn"?"idle":/^(say|flood|learn)$/.test(E)?null:"place":"shake";dt.anim=P&&{kind:P,t:0},b.ok&&E==="say"&&Rt(`${zn()}\uFF1A${b.text!=null?b.text:String(b.value)}`),b.ok&&b.changed&&b.changed.length&&w(E==="dig"?"bot_dig":"bot_place"),dt.panel&&dt.panel.highlight(b.bid,b.ok?"run":"error"),hh(),dt.panel&&Fr(),b.ok||rl(b.err,b.msg)}function rl(l,y){let b=dt.run;if(!b)return;let E=b.m.state.actions;dt.run=null,dt.hud.hidden=!0,dt.panel&&(dt.panel.running(!1),Fr()),dt.r={...b.m.robot},dt.out={...dt.r},hn(),Rt(l?`${zn()}\uFF1A${y||Qi.default.errMsg(l)}`:`${zn()}\u505A\u5B8C\u4E86\uFF01\uFF08${E} \u6B65\uFF09`)}function Fo(l){dt.run&&(dt.run.m.stop(),l?(dt.r={...dt.run.m.robot},dt.run=null,dt.hud.hidden=!0):rl("stop"))}function zx(l,y){if(dt.run&&(c.overlay&&c.overlay!=="robot"?hh():(dt.run.t+=l)>=ch()&&(dt.run.t=0,Ox())),!dt.obj)return;em(l);let b=dt.anim;if(b){b.t+=l;let P=Math.min(1,b.t/ch());jp(dt.obj,b.kind,P),P>=1&&(dt.anim=null)}else jp(dt.obj,"idle",0,performance.now()/1e3);let E=.35+.65*y;dt.obj.traverse(P=>{let X=P.material&&P.material.userData&&P.material.userData.base;X&&P.material.color.copy(X).multiplyScalar(E)})}let zr=new wn,cm=new Gn({color:15723485,transparent:!0,opacity:.38,depthWrite:!1}),fh=[0,1].map(()=>{let l=new $e(new ln(1,1,1),cm);return zr.add(l),l});zr.visible=!1,mt.add(zr);function Bx(l){let y=D.slots[c.sel],b=y&&m.get(y.id);if(!l||!b||!b.placeable)return null;let E=m.get(l.n);if(E&&["chest","quiz","door"].includes(E.interact))return null;if(b.place==="slab"&&b.fullAs&&l.n===b.n&&l.face[1]===1)return{x:l.x,y:l.y,z:l.z,n:m.num(b.fullAs)};if(b.id==="scaffold"&&l.n===gr&&l.face[1]!==-1){let Kt=Kp(l);return Kt?Object.assign(Kt,{n:gr}):null}let P=m.flat.plant[l.n]&&!m.flat.plant[b.n],X=P?l.x:l.x+l.face[0],tt=P?l.y:l.y+l.face[1],xt=P?l.z:l.z+l.face[2];if(tt<0||tt>=64)return null;let lt=vt.get(X,tt,xt);if(lt&&!m.flat.liquid[lt]&&!(P&&m.flat.plant[lt]))return null;let bt=b.n;if(b.place==="slab"){let Kt=l.at?l.at.y-Math.floor(l.at.y):0;(l.face[1]===-1||l.face[1]===0&&Kt>.5)&&m.get(b.id+"_top")&&(bt=m.num(b.id+"_top"))}else if(b.place==="stairs"){let Kt=-Math.sin(c.yaw),we=-Math.cos(c.yaw),Te=Math.abs(Kt)>Math.abs(we)?Kt>0?1:3:we>0?2:0,Fe=m.get(b.id+["","_e","_s","_w"][Te]);Fe&&(bt=Fe.n)}else if(b.place==="rail"){if(!m.flat.solid[vt.get(X,tt-1,xt)])return null;let Kt=-Math.sin(c.yaw),we=-Math.cos(c.yaw);bt=m.num(Fa(!!b.powered,vu(Ai,X,tt,xt,!!b.powered,Math.abs(Kt)>Math.abs(we)?"e":"n").shape))}return{x:X,y:tt,z:xt,n:bt}}function Vx(l){let y=Bx(l);if(!y){zr.visible=!1;return}let b=m.flat.shape[y.n],E=m.flat.boxes[y.n]||(b===4?Tx:b===8?Rx:b>=1&&b<=3?jw:Yw);fh.forEach((P,X)=>{let tt=E[X];P.visible=!!tt,tt&&(P.scale.set((tt[3]-tt[0])*.98,(tt[4]-tt[1])*.98,(tt[5]-tt[2])*.98),P.position.set(y.x+(tt[0]+tt[3])/2,y.y+(tt[1]+tt[4])/2,y.z+(tt[2]+tt[5])/2))}),zr.visible=!0}function um(l){l.saddled=!0;let y=Ge.get(l.id);if(!y)return;let b=new $e(new ln(.62,.1,.6),kr("#5C3A24"));b.position.set(0,1.4,.05),y.add(b)}function Oo(l,y){let b=y.veh?y.veh.obj:null;c.ride=Object.assign({kind:l,obj:b,yaw:y.veh?y.veh.yaw:c.yaw},y),c.fly=!1,Tt.root.classList.remove("flying"),c.v={x:0,y:0,z:0},Tt.bRide.hidden=!1,fi(),w("ride:"+l),w("ride"),Rt({boat:"\u4E0A\u8239\u4E86\uFF01\u7528\u8D70\u8DEF\u7684\u65B9\u5F0F\u5212\u8239\uFF0C\u6309\u300C\u4E0B\u4F86\u300D\u4E0A\u5CB8",minecart:"\u5750\u4E0A\u7926\u8ECA\uFF01\u5F80\u524D\u63A8\u5C31\u51FA\u767C\uFF0C\u91D1\u8272\u9435\u8ECC\u6703\u52A0\u901F",horse:"\u9A0E\u4E0A\u99AC\u4E86\uFF01\u8DD1\u5F97\u66F4\u5FEB\u3001\u8DF3\u5F97\u66F4\u9AD8"}[l])}function zo(l){let y=c.ride;if(y){if(c.ride=null,Tt.bRide.hidden=!0,y.veh&&(y.veh.p={x:c.p.x,y:c.p.y,z:c.p.z},y.veh.yaw=y.yaw,y.st&&(y.st.v=0,y.veh.st=y.st)),y.kind==="horse"&&(y.m.riding=!1),y.kind==="minecart")c.p.y+=.2;else for(let[b,E]of[[1,0],[-1,0],[0,1],[0,-1],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]]){let P={x:c.p.x+b,y:Math.floor(c.p.y+.5),z:c.p.z+E};if(Lg(P,Zt)&&m.flat.solid[vt.get(P.x,P.y-1,P.z)]){c.p=P;break}}c.v={x:0,y:0,z:0},c.fallTop=c.p.y,l||Rt("\u4E0B\u4F86\u4E86")}}function Hx(l){let y=D.slots[c.sel];if(!l.tame){y&&(y.id==="wheat"||y.id==="apple")?(t.consume&&ui(D,c.sel,1),It(),l.fed=(l.fed||0)+1,l.fed>=3?(l.tame=!0,c.horseMob=l,c.dirtyMeta=!0,Rt("\u99AC\u5152\u8DDF\u4F60\u8B8A\u6210\u597D\u670B\u53CB\u4E86\uFF01\u88DD\u4E0A\u99AC\u978D\u5C31\u80FD\u9A0E")):Rt(`\u99AC\u5152\u5403\u5F97\u597D\u958B\u5FC3\uFF08${l.fed}/3\uFF09`)):Rt("\u99AC\u5152\u6709\u9EDE\u5BB3\u7F9E\uFF0C\u9935\u7260 3 \u500B\u5C0F\u9EA5\u6216\u860B\u679C\u8A66\u8A66\u770B");return}if(!l.saddled){y&&y.id==="saddle"?(t.consume&&ui(D,c.sel,1),It(),um(l),c.horseMob=l,c.dirtyMeta=!0,Rt("\u88DD\u597D\u99AC\u978D\u4E86\uFF01\u518D\u9EDE\u4E00\u4E0B\u99AC\u5152\u5C31\u80FD\u9A0E\u4E0A\u53BB")):Rt("\u8981\u5148\u5E6B\u99AC\u5152\u88DD\u4E0A\u99AC\u978D\uFF08\u5546\u5E97\u6216\u6751\u838A\u7684\u5546\u4EBA\u6709\u8CE3\uFF09");return}c.ride||(l.riding=!0,c.p={x:l.p.x,y:l.p.y,z:l.p.z},Oo("horse",{m:l}),c.stats.rodeHorse=(c.stats.rodeHorse||0)+1)}function hm(l){let y=Ge.get(l.id);if(!y||y.userData.collar)return;let[b,E]=l.def.size,P=new $e(new ln(.34,.07,.36),kr("#E0352B"));P.position.set(0,E-.25,-b*.62),y.add(P),y.userData.collar=P}function fm(l){let y=D.slots[c.sel],b=l.def.name_zh,E=Hu(l.def).map(X=>m.name(X)).join("\u6216");if(l.tame&&y&&y.id==="paper"){dh=l,on("petname");return}if(l.tame){l.sit=!l.sit,c.dirtyMeta=!0,Rt(l.sit?`${l.name||b}\u4E56\u4E56\u5750\u4E0B\u4F86\u7B49\u4F60`:`${l.name||b}\u8DDF\u8457\u4F60\u8D70`);return}let P=Rp(l,y&&y.id,Oe.list.filter(X=>X.tame&&Nr(X)&&!X.gone).length);if(!P.ok){Rt(`${b}\u6709\u9EDE\u5BB3\u7F9E\uFF0C\u9935\u7260${E}\u8A66\u8A66\u770B`);return}if(t.consume&&ui(D,c.sel,1),It(),dn("eat"),P.full){Rt(`\u5BF5\u7269\u6700\u591A ${Dr} \u96BB\uFF0C${b}\u5148\u7576\u670B\u53CB\u5C31\u597D`);return}if(!P.tamed){Rt(`${b}\u5403\u5F97\u597D\u958B\u5FC3\uFF08${P.fed}/${P.need}\uFF09`);return}hm(l),c.dirtyMeta=!0,w("tamed"),hn(),Rt(`${b}\u8B8A\u6210\u4F60\u7684\u5BF5\u7269\u4E86\uFF01\u7260\u6703\u8DDF\u8457\u4F60\u8D70\uFF1B\u9EDE\u7260\u4E00\u4E0B\uFF1D\u5750\u4E0B\uFF0F\u8DDF\u8457\u8D70`+(l.def.guard?"\u3002\u665A\u4E0A\u7260\u6703\u5E6B\u4F60\u64CB\u4F4F\u932F\u984C\u602A":"")),dh=l,on("petname")}let dh=null;function dm(l){let y=Ge.get(l.id);if(!y)return;let b=y.userData.tag;if(b&&(y.remove(b),b.material.map.dispose(),b.material.dispose(),y.userData.tag=null),!l.name)return;let E=document.createElement("canvas");E.width=256,E.height=64;let P=E.getContext("2d");P.font="bold 34px sans-serif";let X=Math.min(250,P.measureText(l.name).width+30);P.fillStyle="rgba(239,235,221,.92)",P.fillRect(128-X/2,8,X,48),P.fillStyle="#26302A",P.textAlign="center",P.textBaseline="middle",P.fillText(l.name,128,33);let tt=new oi(E);tt.colorSpace=Sn;let xt=new hs(new Hi({map:tt,depthWrite:!1}));xt.scale.set(1.1,.275,1),xt.position.y=l.def.size[1]+.35,y.add(xt),y.userData.tag=xt}function Gx(){let l=dh,y=Tt.ov;if(!l||l.gone){me();return}y.innerHTML="",y.hidden=!1;let b=I("input",{class:"typein",type:"text",maxlength:"12",autocomplete:"off",value:l.name||"",placeholder:"\u4F8B\u5982\uFF1A\u5C0F\u9ED1","aria-label":"\u5BF5\u7269\u7684\u540D\u5B57"}),E=()=>{let P=Io(b.value);l.name=P,dm(l),c.dirtyMeta=!0,P&&(w("pet_named"),Rt(`${l.def.name_zh}\u7684\u540D\u5B57\u53EB\u300C${P}\u300D\u4E86\uFF01`)),me(),hn()};b.addEventListener("keydown",P=>{P.stopPropagation(),P.key==="Enter"&&E()}),y.append(I("div",{class:"panel start"},I("div",{class:"p-head"},I("h2",{},`\u5E6B${l.def.name_zh}\u53D6\u540D\u5B57`),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:me},"\xD7")),I("p",{},"\u540D\u5B57\u6703\u51FA\u73FE\u5728\u7260\u982D\u4E0A\uFF08\u6700\u591A 12 \u500B\u5B57\uFF09\u3002\u4EE5\u5F8C\u62FF\u4E00\u5F35\u300C\u7D19\u300D\u9EDE\u7260\uFF0C\u5C31\u80FD\u6539\u540D\u5B57\u3002"),I("div",{class:"typerow"},b,I("button",{class:"btn",onclick:E},"\u597D\u4E86")),I("div",{class:"row"},I("button",{class:"btn ghost",onclick:me},"\u5148\u4E0D\u8981")))),setTimeout(()=>b.focus(),50)}function Wx(l,y,b,E,P,X,tt){let xt=c.ride;if(xt.kind==="boat"){let lt=(E*b+X*y)*7,bt=(P*b+tt*y)*7,Kt=1-Math.exp(-2.5*l);c.v.x+=(lt-c.v.x)*Kt,c.v.z+=(bt-c.v.z)*Kt,c.v.y=0;let we=(Ye,Mn)=>m.flat.liquid[vt.get(Ye,xt.y-1,Mn)]===1&&!m.flat.solid[vt.get(Ye,xt.y,Mn)],Te=c.p.x+c.v.x*l,Fe=c.p.z+c.v.z*l;we(Te+Math.sign(c.v.x)*.6,c.p.z)?c.p.x=Te:c.v.x=0,we(c.p.x,Fe+Math.sign(c.v.z)*.6)?c.p.z=Fe:c.v.z=0,c.p.y=xt.y-.15,Math.hypot(c.v.x,c.v.z)>.3&&(xt.yaw=Math.atan2(-c.v.x,-c.v.z))}else{ld(xt.st,l,b,Ai);let lt=bu(xt.st);c.p.x=lt.x,c.p.z=lt.z,c.p.y=lt.y+.05,xt.yaw=lt.yaw,xt.pitch=lt.pitch,c.v.x=c.v.z=c.v.y=0}c.fallTop=c.p.y}let ph=(()=>{let l=new wn,y=new $e(new ln(.16,.1,.16),kr("#E0352B")),b=new $e(new ln(.16,.08,.16),kr("#EFEBDD"));return y.position.y=.05,b.position.y=-.04,l.add(y,b),l.visible=!1,mt.add(l),l})();function Xx(){let l=c.lastRay,y=l&&wo(l.o,l.d,nh+3,ti,b=>m.flat.liquid[b]||m.flat.solid[b]);return!y||!m.flat.liquid[y.n]||vt.get(y.x,y.y+1,y.z)?(Rt("\u8981\u628A\u9B5A\u7DDA\u7529\u5230\u6C34\u9762\u4E0A"),!1):(c.fish=ud(Math.random),c.fish.at={x:y.x+.5,y:y.y+1,z:y.z+.5},ph.visible=!0,Rt("\u7529\u7AFF\uFF01\u7B49\u6D6E\u6A19\u5F80\u4E0B\u6C89\uFF0C\u518D\u9EDE\u4E00\u4E0B\u6536\u7DDA"),!0)}function mh(){c.fish=null,ph.visible=!1}function qx(){let l=fd(c.fish);if(mh(),l!=="catch"){Rt("\u592A\u65E9\u6536\u7DDA\u4E86\uFF0C\u9B5A\u9084\u6C92\u4E0A\u9264\uFF0C\u518D\u7529\u4E00\u6B21");return}let y=f.fishing.loot,b=dd(y,Math.random);if(b.coins&&!t.coins&&(b=y[0]),b.coins)hi(A,b.coins),W(),Rt(`\u91E3\u5230\u4E00\u500B\u5C0F\u9322\u888B\uFF01 +${b.coins} \u91D1\u5E63`);else{let E=vn(D,b.id,b.n,x);for(let P=0;P<E;P++)St(b.id,c.p.x,c.p.y+1,c.p.z);Rt(b.treasure?`\u6488\u5230\u5BF6\u7269\uFF1A${m.name(b.id)} \xD7${b.n}\uFF01`:"\u91E3\u5230\u4E00\u689D\u9B5A\uFF01")}t.consume&&fr(D,c.sel,m).broke&&Rt("\u91E3\u7AFF\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u652F\u5427\uFF01"),It(),c.dirtyMeta=!0,dn("pickup"),w("fish"),b.treasure&&w("treasure")}let $x=new ln(.05,.05,.62);c.arrows=[];function gh(l=0){let y=performance.now()/1e3;if(y-(c.bowT||0)<Sp)return;if(t.consume&&ci(D,"arrow")<1){Rt("\u6C92\u6709\u7BAD\u4E86\uFF1A\u7FBD\u6BDB\uFF0B\u6728\u68CD\uFF0B\u9D5D\u5375\u77F3\u53EF\u4EE5\u505A 4 \u652F\u7BAD");return}c.bowT=y;let b=c.lastRay||{o:mr(),d:Yn()},E=wp({x:b.o.x+b.d.x*.6,y:b.o.y+b.d.y*.6,z:b.o.z+b.d.z*.6},b.d,l);E.obj=new $e($x,kr(E.power>1?"#E0352B":"#8C6640")),mt.add(E.obj),c.arrows.push(E),t.consume&&(Ds(D,"arrow",1),fr(D,c.sel,m).broke&&Rt("\u5F13\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01")),It(),c.dirtyMeta=!0,dn("place","wood"),w("shot"),E.power>1&&w("shot_full")}let Bo=l=>{let y=D.slots[c.sel];return!!y&&y.id===l};function ol(l){return c.charge||!Bo("bow")?!!c.charge:t.consume&&ci(D,"arrow")<1?(Rt("\u6C92\u6709\u7BAD\u4E86\uFF1A\u7FBD\u6BDB\uFF0B\u6728\u68CD\uFF0B\u9D5D\u5375\u77F3\u53EF\u4EE5\u505A 4 \u652F\u7BAD"),!1):(c.charge={t0:l||performance.now()},Tt.charge.hidden=!1,Tt.chargeBar.style.width="0%",!0)}function pm(){c.charge=null,Tt.charge.hidden=!0,Tt.charge.classList.remove("full")}function al(l,y,b){let E=c.charge;E&&(pm(),_i(l,y,b),gh(Vu((performance.now()-E.t0)/1e3)))}function Yx(l){if(!c.arrows.length||!l)return;let y=Oe.list.filter(b=>!b.gone&&!b.riding&&(b.kind==="quiz"||b.kind==="animal"&&!b.def.noHit&&!b.tame&&b.type!=="horse")).map(b=>({p:b.p,w:b.def.size[0],h:b.def.size[1],ref:b}));c.boss&&y.push({p:c.boss.p,w:3.6,h:3.6,ref:c.boss.m});for(let b=c.arrows.length-1;b>=0;b--){let E=c.arrows[b],P=Ap(E,l,Zt,y);E.obj.position.set(E.p.x,E.p.y,E.p.z),Ri.set(E.p.x+E.v.x,E.p.y+E.v.y,E.p.z+E.v.z),E.obj.lookAt(Ri),P&&(mt.remove(E.obj),c.arrows.splice(b,1),P.hit==="mob"?(w("arrow_hit"),Ui(P.target,E.power||1)):P.hit==="block"&&t.consume&&St("arrow",E.p.x,E.p.y,E.p.z))}}let Os=g.books||[],mm=l=>{if(!(ih||!("speechSynthesis"in window)))try{speechSynthesis.cancel();let y=new SpeechSynthesisUtterance(l);y.lang="en-US",y.rate=.85,speechSynthesis.speak(y)}catch{}},yh=l=>rt["book:"+l.id]===lr(),Br=l=>!!(C.stats["read:"+l.id]||rt["book:"+l.id]),Vo=null,Vr=!1;function Ho(){let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=Os.find(E=>E.id===Vo),b=E=>I("div",{class:"p-head"},I("h2",{},E),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:me},"\xD7"));if(!y){let E=I("div",{class:"shop"}),P=Qa(Os,Br),X=lr(),tt=Du();Ki.forEach(xt=>{let lt=Iu(Os.filter(bt=>Po(bt)===xt),bt=>tt("hwbook:"+bt.id));if(lt.length){if(E.append(I("h3",{class:"book-lv"},`${Gu[xt]}\u3000\u8B80\u61C2 ${lt.filter(Br).length} / ${lt.length}`)),!P.has(xt)){E.append(I("div",{class:"offer locked"},I("div",{class:"of-t"},I("b",{},`\u9084\u6C92\u6253\u958B\uFF08${lt.length} \u7BC7\uFF09`),I("small",{},`\u518D\u8B80\u61C2 ${fx(Os,Br,xt)} \u7BC7\u4E0A\u4E00\u7D1A\u7684\u66F8\u5C31\u6703\u6253\u958B`))));return}lt.forEach(bt=>E.append(I("div",{class:"offer"+(yh(bt)?" locked":"")},I("img",{src:pe.book,alt:""}),I("div",{class:"of-t"},I("b",{class:"en"},bt.title),I("small",{},bt.title_zh+(yh(bt)?"\u3000\u2713 \u4ECA\u5929\u7B54\u5C0D\u4E86":t.coins?Np(g,bt,rt,X)?`\u3000\u8B80\u5B8C\u7B54\u5C0D +${g.coins|0} \u91D1\u5E63`:"\u3000\u4ECA\u5929\u7684\u8B80\u66F8\u91D1\u5E63\u9818\u5B8C\u4E86":"")+(Br(bt)?"":"\u3000\uFF08\u65B0\uFF09"))),I("button",{class:"btn small",onclick:()=>{Vo=bt.id,Vr=!1,Ho()}},"\u8B80"))))}}),l.append(I("div",{class:"panel"},b("\u82F1\u6587\u5C0F\u66F8"),I("p",{class:"muted"},`\u6311\u4E00\u7BC7\u4F86\u8B80\uFF0C\u8B80\u5B8C\u56DE\u7B54\u4E00\u500B\u554F\u984C\u3002\u6BCF\u7BC7\u6BCF\u5929\u7B54\u5C0D\u7B2C\u4E00\u6B21\u6709\u91D1\u5E63\uFF08\u4E00\u5929\u6700\u591A ${g.dailyCap??Os.length} \u7BC7\uFF09\u3002\u8B80\u61C2 ${Wu} \u7BC7\u4E0D\u540C\u7684\uFF0C\u5C31\u6703\u6253\u958B\u4E0B\u4E00\u7D1A\u3002`),E));return}l.append(I("div",{class:"panel book"},b(y.title_zh),I("small",{class:"muted"},Gu[Po(y)]),I("h3",{class:"en"},y.title),I("p",{class:"book-text en"},y.en),Vr?I("p",{class:"book-text zh"},y.zh):null,I("div",{class:"row"},I("button",{class:"btn ghost",onclick:()=>{Vr=!Vr,Ho()}},Vr?"\u96B1\u85CF\u4E2D\u6587":"\u770B\u4E2D\u6587\u7FFB\u8B6F"),I("button",{class:"btn ghost",onclick:()=>mm(y.en)},"\u{1F50A} \u6717\u8B80")),I("div",{class:"row"},I("button",{class:"btn",onclick:()=>jx(y)},"\u8B80\u5B8C\u4E86\uFF0C\u56DE\u7B54\u554F\u984C"),I("button",{class:"btn ghost",onclick:()=>{Vo=null,Ho()}},"\u2190 \u63DB\u4E00\u672C"))))}function jx(l){try{speechSynthesis.cancel()}catch{}let y=l.q.options.slice().sort(()=>Math.random()-.5),b={id:"hwbook:"+l.id,module:"reading",tkey:"\u82F1\u6587\u5C0F\u66F8",type:"reading",local:!0,title:l.title,prompt:l.q.prompt,sub:Vr?l.q.zh:"",options:y,answer:l.q.options[0],en:!0,why:""};c.overlay="ask",Ya(Tt.ov,{question:b,title:"\u82F1\u6587\u5C0F\u66F8\uFF1A"+l.title,okText:"\u7B54\u5C0D\u4E86\uFF01\u4F60\u770B\u61C2\u9019\u7BC7\u6545\u4E8B\u4E86",onDone:E=>{if(c.overlay="book",E){let P=lr(),X=!yh(l),tt=t.coins?Np(g,l,rt,P):0,xt=Qa(Os,Br);rt["book:"+l.id]=P,tt&&(hi(A,tt),W()),C.stats["read:"+l.id]||w("books_read"),w("read:"+l.id),w("books"),c.dirtyMeta=!0,hn(),Rt(tt?`\u8B80\u61C2\u4E86\uFF01 +${tt} \u91D1\u5E63`:X&&t.coins?"\u8B80\u61C2\u4E86\uFF01\uFF08\u4ECA\u5929\u7684\u8B80\u66F8\u91D1\u5E63\u9818\u5B8C\u4E86\uFF09":"\u8B80\u61C2\u4E86\uFF01"),Vo=null;for(let lt of Qa(Os,Br))xt.has(lt)||Rt(`\u6253\u958B\u65B0\u7684\u66F8\u4E86\uFF1A${Gu[lt]}`)}else E===!1&&Rt("\u518D\u8B80\u4E00\u6B21\u770B\u770B\uFF0C\u7B54\u6848\u5C31\u5728\u6545\u4E8B\u88E1\uFF01");Ho()}})}let yr=new Zs(new fo(new ln(1,1,1)),new js({color:14693675,transparent:!0,opacity:.7,depthWrite:!1}));yr.visible=!1,mt.add(yr);function Go(){let l=rt.build,y=v.area;if(yr.visible=!!l&&e==="overworld",!yr.visible)return;let b=y.r*2+1,E=y.down+y.up+1;yr.scale.set(b,E,b),yr.position.set(l.x+.5,l.y-y.down+E/2,l.z+.5)}let xh=()=>rt.build&&v.builds.find(l=>l.id===rt.build.id);function gm(){let l=rt.build,y=[];if(!l)return y;for(let b of l.cells){let[E,P,X]=b.split(",").map(Number),tt=vt.get(E,P,X);tt&&y.push({x:E,y:P,z:X,id:m.get(tt).id})}return y}function xr(l){let y=xh();Tt.bc.hidden=!y||e!=="overworld"||!c.started,y&&(Tt.bcEn.textContent=y.en,Tt.bcZh.textContent=y.zh,Tt.bcZh.hidden=!c.bcZh,Tt.bcZhb.textContent=c.bcZh?"\u85CF\u8D77\u4E2D\u6587":"\u4E2D\u6587\u63D0\u793A",Tt.bcRes.innerHTML="",l&&l.res.forEach(b=>Tt.bcRes.append(I("div",{class:b.ok?"ok":"no"},b.ok?"\u2713 ":"\u2717 ",I("span",{class:"en"},b.en),b.ok?"":`\uFF08${b.have}/${b.need}\uFF09`))))}function ym(l){rt.build={id:l.id,x:Math.floor(c.p.x),y:Math.floor(c.p.y),z:Math.floor(c.p.z),cells:[]},c.bcZh=!1,c.dirtyMeta=!0,me(),Go(),xr(),hn(),Rt("\u7D05\u8272\u6846\u6846\u88E1\u5C31\u662F\u59D4\u8A17\u7684\u7BC4\u570D\u3002\u770B\u5DE6\u4E0A\u89D2\u7684\u82F1\u6587\uFF0C\u84CB\u597D\u6309\u300C\u5B8C\u6210\u300D")}function Zx(){rt.build=null,c.dirtyMeta=!0,Go(),xr()}function xm(){let l=rt.build;l&&(Object.assign(l,{x:Math.floor(c.p.x),y:Math.floor(c.p.y),z:Math.floor(c.p.z)}),l.cells=l.cells.filter(y=>{let[b,E,P]=y.split(",").map(Number);return Xu(l,v.area,b,E,P)}),c.dirtyMeta=!0,Go(),xr(),Rt("\u59D4\u8A17\u7684\u7BC4\u570D\u642C\u5230\u4F60\u7AD9\u7684\u5730\u65B9\u4E86\uFF08\u7D05\u8272\u6846\u6846\uFF09"))}function _m(){let l=rt.build,y=xh();if(!y)return;if(e!=="overworld"||Math.hypot(c.p.x-l.x,c.p.z-l.z)>v.area.r+16){Rt("\u56DE\u5230\u7D05\u8272\u6846\u6846\u65C1\u908A\u518D\u6309\u300C\u5B8C\u6210\u300D");return}let b=kp(gm(),y);if(xr(b),!b.ok){Rt("\u9084\u6C92\u84CB\u597D\uFF1A\u770B\u770B\u59D4\u8A17\u5361\u4E0A\u6253 \u2717 \u7684\u90A3\u5E7E\u9805");return}let E=lr();rt.buildDay={d:E,n:$u(rt,E)+1},rt.build=null,$a({id:"hwbuild:"+y.id,module:"reading",tkey:"\u5EFA\u7BC9\u59D4\u8A17",type:"build",local:!0},!0,y.en),t.coins&&hi(A,y.coins|0);for(let P in y.items||{}){let X=vn(D,P,y.items[P],x);for(let tt=0;tt<X;tt++)St(P,c.p.x,c.p.y+1,c.p.z)}w("builds"),W(),It(),c.dirtyMeta=!0,hn(),Go(),xr(),Rt(`\u5EFA\u7BC9\u59D4\u8A17\u5B8C\u6210\uFF01 +${y.coins} \u91D1\u5E63\u3001`+Object.keys(y.items||{}).map(P=>`${m.name(P)} \xD7${y.items[P]}`).join("\u3001")),dn("trade")}Tt.bcSay.onclick=()=>{let l=xh();l&&mm(l.en)},Tt.bcZhb.onclick=()=>{c.bcZh=!c.bcZh,xr()},Tt.bcHere.onclick=()=>xm(),Tt.bcDone.onclick=()=>_m(),Go();let zs=2,ll=Wn("hw_minimap","on")!=="off";function Jx(l){ll=l,Di("hw_minimap",l?"on":"off"),Tt.mini.hidden=!l}Tt.mini.hidden=!ll;function Kx(){let l=Tt.mini,y=l.getContext("2d");y.fillStyle="#D9D3C0",y.fillRect(0,0,l.width,l.height),at.draw(y,c.p.x,c.p.z,2,l.width,l.height),md(y,l.width/2,l.height/2,c.yaw,7,"#E0352B")}function _h(){let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=Math.max(240,Math.min(innerWidth-60,760)),b=Math.max(200,Math.min(innerHeight-200,540)),E=I("canvas",{class:"bigmap",width:y,height:b}),P=E.getContext("2d");P.fillStyle="#D9D3C0",P.fillRect(0,0,y,b);let{x0:X,z0:tt}=at.draw(P,c.p.x,c.p.z,zs,y,b),xt=(Te,Fe)=>[(Te-X)*zs,(Fe-tt)*zs],lt=(Te,Fe,Ye,Mn,Ce)=>{let[Xt,be]=xt(Te,Fe);Xt<-20||be<-20||Xt>y+20||be>b+20||(P.fillStyle=Mn,P.strokeStyle=Mn,P.lineWidth=3,Ce==="roof"?(P.beginPath(),P.moveTo(Xt-8,be+1),P.lineTo(Xt,be-7),P.lineTo(Xt+8,be+1),P.fill(),P.fillRect(Xt-5,be+1,10,7)):Ce==="ring"?(P.beginPath(),P.arc(Xt,be,6,0,7),P.stroke()):P.fillRect(Xt-5,be-5,10,10),P.font="bold 12px sans-serif",P.textAlign="center",P.strokeStyle="#EFEBDD",P.strokeText(Ye,Xt,be-11),P.fillStyle="#26302A",P.fillText(Ye,Xt,be-11))},bt=Math.max(y,b)/zs;for(let Te of L.villages.around(c.p.x-bt,c.p.z-bt,c.p.x+bt,c.p.z+bt))at.explored(Te.x,Te.z)&&lt(Te.x,Te.z,"\u6751\u838A","#8C5A3A","roof");for(let Te of at.portals.values())lt(Te.x+.5,Te.z+.5,Te.name.replace("\u50B3\u9001\u9580\u30FB",""),"#5B3F8C","ring");lt(re.x,re.z,"\u51FA\u751F\u9EDE","#3E6B3A"),c.bed&&lt(c.bed.x+.5,c.bed.z+.5,"\u5E8A","#E0352B");let[Kt,we]=xt(c.p.x,c.p.z);md(P,Kt,we,c.yaw,9,"#E0352B"),l.append(I("div",{class:"panel map"},I("div",{class:"p-head"},I("h2",{},"\u5730\u5716"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:me},"\xD7")),E,I("div",{class:"row"},I("button",{class:"btn small",onclick:()=>{zs=Math.min(6,zs+1),_h()}},"\u653E\u5927"),I("button",{class:"btn small",onclick:()=>{zs=Math.max(1,zs-1),_h()}},"\u7E2E\u5C0F"),I("label",{class:"set inline"},I("input",{type:"checkbox",checked:ll?!0:null,onchange:Te=>Jx(Te.target.checked)}),"\u89D2\u843D\u5C0F\u5730\u5716")),I("p",{class:"muted"},"\u53EA\u756B\u5F97\u51FA\u4F60\u53BB\u904E\u7684\u5730\u65B9\u3002\u7D05\u8272\u7BAD\u982D\u662F\u4F60\uFF1B\u5713\u5708\u662F\u50B3\u9001\u9580\u3002")))}function Qx(){let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=U.filter(E=>C.done[E.id]).length,b=I("div",{class:"ach-list"});U.forEach(E=>{let P=!!C.done[E.id];b.append(I("div",{class:"ach-item"+(P?" done":"")},I("i",{class:"badge"}),I("div",{},I("b",{},E.name_zh),I("small",{},E.desc_zh+(P?"\u3000\u2713":`\uFF08${Wg(C,E)}/${E.need}\uFF09`)+(E.coins?`\u3000\u734E\u52F5 ${E.coins} \u91D1\u5E63`:"")))))}),l.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},`\u6210\u5C31\u3000${y} / ${U.length}`),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:me},"\xD7")),I("p",{class:"muted"},t.coins?"\u6709\u4E9B\u6210\u5C31\u6703\u9001\u91D1\u5E63\u3002":"\u5275\u9020\u6A21\u5F0F\u7684\u6210\u5C31\u4E0D\u9001\u91D1\u5E63\u3002"),b))}async function t_(l){c.travelling||(c.travelling=!0,zo(!0),mh(),fi(),Rt(l==="shadow"?"\u7A7F\u904E\u6697\u5F71\u50B3\u9001\u9580\u2026":"\u56DE\u5230\u539F\u672C\u7684\u4E16\u754C\u2026"),await hn(!0),Di("hw_dim",l),c.resetting=!0,location.reload())}function vh(){let l=c.boss;l&&(Tt.bossName.textContent=`\u932F\u984C\u9B54\u9F8D\u30FB\u7B2C ${l.st.phase+1}\uFF0F3 \u968E\u6BB5\uFF1A${Ga[l.st.phase].name_zh}`,Tt.bossHp.style.width=Math.max(0,l.st.hp/Ha*100)+"%")}function e_(l){if(e!=="shadow"||C.stats.dragon)return;let y=Ji,b=Math.hypot(c.p.x-y.x,c.p.z-y.z);if(!c.boss&&b<60&&vt.ready(y.x,y.z)){let X=ly();mt.add(X),c.boss={g:X,st:oy(),p:{x:y.x+.5,y:Zi+1.5,z:y.z+.5},m:{kind:"boss",id:-1},t:0}}let E=c.boss;if(!E)return;E.t+=l,E.g.position.set(E.p.x,E.p.y+Math.sin(E.t*1.6)*.25,E.p.z),E.g.rotation.y=Math.atan2(-(c.p.x-E.p.x),-(c.p.z-E.p.z)),cy(E.g,E.t,l);let P=b<28;P===Tt.bossbar.hidden&&(Tt.bossbar.hidden=!P,P&&(vh(),E.greeted||(E.greeted=!0,Rt("\u932F\u984C\u9B54\u9F8D\u51FA\u73FE\u4E86\uFF01\u9EDE\u7260\u5C31\u6703\u51FA\u984C\uFF0C\u7B54\u5C0D\u624D\u6253\u5F97\u5230"))))}function n_(){let l=c.boss;if(!l||l.busy)return;l.busy=!0,fi(),document.pointerLockElement&&document.exitPointerLock(),c.overlay="ask";let y=Ga[l.st.phase],b=yi().slice(0,40).sort(()=>Math.random()-.5);Ya(Tt.ov,{ids:l.st.retry.concat(b),types:y.types,modules:y.modules,title:`\u932F\u984C\u9B54\u9F8D\u30FB${y.name_zh}`,okText:"\u7B54\u5C0D\u4E86\uFF01\u9B54\u9F8D\u88AB\u6253\u4E2D\u4E86",onDone:(E,P,X)=>{c.overlay=null,l.busy=!1,E!=null&&vm(E,P,X&&X.id)}})}function vm(l,y,b){let E=c.boss;if(!E)return;let P=ay(E.st,l,y,b);if(!l){let X=c.p.x-E.p.x,tt=c.p.z-E.p.z,xt=Math.hypot(X,tt)||1;c.v.x=X/xt*8,c.v.z=tt/xt*8,c.v.y=5,Rt("\u9B54\u9F8D\u62CD\u62CD\u7FC5\u8180\u628A\u4F60\u5439\u958B\u4E86\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01"),vh();return}if(E.g.userData.hitT=.3,dn("hit","stone"),P.done){i_();return}P.phaseUp!=null?(uy(E.g,P.phaseUp),Rt(`\u9B54\u9F8D\u63DB\u4E86\u984F\u8272\uFF01\u7B2C ${P.phaseUp+1} \u968E\u6BB5\uFF1A${Ga[P.phaseUp].name_zh}`)):Rt(y?"\u6253\u5B57\u984C\uFF01\u9B54\u9F8D\u88AB\u5927\u5927\u6253\u4E2D\u4E86\uFF01":"\u7B54\u5C0D\u4E86\uFF01\u9B54\u9F8D\u88AB\u6253\u4E2D\u4E86\uFF01"),vh()}function i_(){mt.remove(c.boss.g),c.boss=null,Tt.bossbar.hidden=!0,t.coins&&(hi(A,Cd),W()),w("dragon"),hn(),s_()}function s_(){fi(),document.pointerLockElement&&document.exitPointerLock(),c.overlay="ending";let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=["\u932F\u984C\u9B54\u9F8D\u300C\u5657\u300D\u7684\u4E00\u8072\uFF0C\u8B8A\u56DE\u4E00\u672C\u5C0F\u5C0F\u7684\u932F\u984C\u672C\u3002","\u88E1\u9762\u7684\u6BCF\u4E00\u984C\uFF0C\u4F60\u90FD\u5B78\u6703\u4E86\u3002","","\u4E3B\u89D2\u3000\u4F60","\u5192\u96AA\u3000\u65B9\u584A\u4E16\u754C\u30FB\u52C7\u8005\u5CF6\u4E94\u500B\u50B3\u9001\u9580\u30FB\u6697\u5F71\u754C","\u7DF4\u7FD2\u3000\u55AE\u5B57\u30FB\u6587\u6CD5\u30FB\u53E5\u578B\u30FB\u7247\u8A9E","\u5925\u4F34\u3000\u6751\u6C11\u30FB\u5C0F\u99AC\u30FB\u7926\u8ECA\u30FB\u4E00\u652F\u91E3\u7AFF","",t.coins?`\u734E\u52F5\u3000${Cd} \u91D1\u5E63`:"","","\u8B1D\u8B1D\u4F60\u4E00\u8DEF\u7DF4\u7FD2\u82F1\u6587\u3002","\u4E16\u754C\u9084\u5728\uFF0C\u7E7C\u7E8C\u84CB\u4F60\u7684\u57CE\u5821\u5427\uFF01"];l.append(I("div",{class:"ending"},I("div",{class:"paper sun"}),I("div",{class:"paper hill"}),I("div",{class:"paper hill b"}),I("div",{class:"credits"},I("h1",{},"\u65B9\u584A\u4E16\u754C\u50B3\u8AAA"),y.map(b=>I("p",{},b)),I("button",{class:"btn big",onclick:me},"\u7E7C\u7E8C\u5192\u96AA"))))}function r_(l){c.riddleBusy||(c.riddleBusy=!0,fi(),document.pointerLockElement&&document.exitPointerLock(),c.overlay="ask",Ya(Tt.ov,{ids:yi().slice(0,20),types:["en2zh","zh2en","zh2en-type","phrase-fill"],title:"\u82F1\u6587\u5716\u66F8\u9928\u7684\u9580\uFF1A\u7B54\u5C0D\u5C31\u6703\u6253\u958B",okText:"\u7B54\u5C0D\u4E86\uFF01\u9580\u6162\u6162\u6253\u958B\u4E86",onDone:y=>{if(c.overlay=null,c.riddleBusy=!1,!y){y===!1&&Rt("\u9580\u9084\u9396\u8457\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01");return}for(let b=-2;b<=2;b++){let E=m.get(vt.get(l.x,l.y+b,l.z));E&&E.interact==="riddle"&&vt.set(l.x,l.y+b,l.z,0)}w("library"),c.dirtyMeta=!0,dn("door")}}))}function o_(){if(!C.stats.village&&e==="overworld"){for(let l of L.villages.around(c.p.x-30,c.p.z-30,c.p.x+30,c.p.z+30))if(Math.hypot(l.x-c.p.x,l.z-c.p.z)<22){w("village");break}}for(let l of Ed(H,d,Q,lr())){if(c.dirtyMeta=!0,l.kind==="tut"){dn("pickup"),H.tut.done&&Rt("\u65B0\u624B\u6559\u5B78\u5B8C\u6210\u4E86\uFF01\u63A5\u4E0B\u4F86\u770B\u300C\u624B\u518A\u300D\u7684\u4E3B\u7DDA");continue}let y=t.coins?l.q.coins|0:0;y&&(hi(A,y),W()),Rt((l.kind==="main"?"\u4E3B\u7DDA\u5B8C\u6210\uFF1A"+l.q.title:"\u4ECA\u65E5\u4EFB\u52D9\u5B8C\u6210\uFF1A"+l.q.text)+(y?`\u3000+${y} \u91D1\u5E63`:""))}bh()}function a_(l){if(l==="lair")return e==="shadow"?{x:Ji.x+.5,z:Ji.z+.5}:null;if(e!=="overworld")return null;if(l==="stele"&&re.stele)return{x:re.stele.x+.5,z:re.stele.z+.5};if(l==="portal"&&re.portal)return{x:re.portal.x+.5,z:re.portal.z+.5};if(l==="village"){if(!c.vilHint||Date.now()-c.vilHint.t>3e3){let y=null,b=1/0;for(let E of L.villages.around(c.p.x-400,c.p.z-400,c.p.x+400,c.p.z+400)){let P=Math.hypot(E.x-c.p.x,E.z-c.p.z);P<b&&(b=P,y=E)}c.vilHint={t:Date.now(),v:y}}return c.vilHint.v?{x:c.vilHint.v.x,z:c.vilHint.v.z}:null}return null}let bm="";function bh(l){let y=!H.tut.done&&d.tutorial[H.tut.step],b=Ad(H,d),E=y||b,P=y?H.tut.step+(c.touch?"t":"d"):"";if((l||P!==bm)&&(bm=P,Tt.tut.hidden=!y,Tt.tut.innerHTML="",y&&Tt.tut.append(I("b",{},`\u65B0\u624B\u6559\u5B78 ${H.tut.step+1}/${d.tutorial.length}`),I("span",{},y.text),I("small",{},c.touch?y.touch:y.desk),I("button",{class:"link",onclick:()=>{Eu(H,d),c.dirtyMeta=!0,bh(!0)}},"\u8DF3\u904E\u6559\u5B78"))),Tt.obj.hidden=!E||!c.started,!E)return;c.objTarget=a_(E.hint),Tt.objArrow.hidden=!c.objTarget;let X=c.objTarget?Math.round(Math.hypot(c.objTarget.x-c.p.x,c.objTarget.z-c.p.z)):0;Tt.objText.textContent=(y?"":"\u4E3B\u7DDA\uFF1A")+(y?y.text:b.text)+(c.objTarget&&X>4?`\uFF08\u7D04 ${X} \u683C\uFF09`:"")}function l_(){let l=Tt.ov;l.innerHTML="",l.hidden=!1;let y=I("div",{class:"quest-list"});d.main.forEach((E,P)=>y.append(I("div",{class:"quest-item"+(P<H.main?" done":P===H.main?" cur":"")},I("b",{},(P<H.main?"\u2713 ":"")+E.title),I("small",{},E.text+(E.coins&&t.coins?`\u3000\u734E\u52F5 ${E.coins} \u91D1\u5E63`:"")))));let b=I("div",{class:"quest-list"});(H.daily?H.daily.picks:[]).forEach(E=>{let P=d.daily.find(tt=>tt.id===E),X=H.daily.done.includes(E);b.append(I("div",{class:"quest-item"+(X?" done":" cur")},I("b",{},(X?"\u2713 ":"")+P.text),I("small",{},`${X?P.need:Td(H,d,Q,E)} / ${P.need}`+(P.coins&&t.coins?`\u3000\u734E\u52F5 ${P.coins} \u91D1\u5E63`:""))))}),l.append(I("div",{class:"panel"},I("div",{class:"p-head"},I("h2",{},"\u5192\u96AA\u624B\u518A"),I("button",{class:"x","aria-label":"\u95DC\u9589",onclick:me},"\xD7")),I("h3",{},"\u4ECA\u65E5\u4EFB\u52D9\uFF08\u6BCF\u5929\u63DB 3 \u500B\uFF09"),b,I("h3",{},`\u4E3B\u7DDA\u3000${Math.min(H.main,d.main.length)} / ${d.main.length}`),y,I("p",{class:"muted"},H.tut.done?"\u65B0\u624B\u6559\u5B78\u53EF\u4EE5\u5728\u300C\u8A2D\u5B9A\u300D\u91CD\u65B0\u770B\u3002":`\u65B0\u624B\u6559\u5B78\u9032\u884C\u4E2D\uFF1A\u7B2C ${H.tut.step+1} \u6B65`))),setTimeout(()=>{let E=l.querySelector(".quest-item.cur");E&&E.scrollIntoView&&E.scrollIntoView({block:"nearest"})},0)}function Mm(){ih||!Wt.requestPointerLock||Wt.requestPointerLock()}addEventListener("keydown",l=>{if(l.target&&l.target.tagName==="INPUT")return;let y=l.key.toLowerCase();if(y==="e"){c.overlay==="inv"?me():!c.overlay&&on("inv"),l.preventDefault();return}if(c.overlay!=="dead"&&!(c.overlay==="ask"||c.overlay==="quest")){if(y==="escape"&&dt.run&&!c.overlay){Fo();return}if(y==="escape"&&c.overlay){c.overlay==="quiz"?(Tt.ov.hidden=!0,Tt.ov.innerHTML="",c.overlay=null):me();return}if(!c.overlay){if(y==="shift"&&c.ride){zo();return}c.keys[y]=!0,l.code==="Space"&&(c.keys[" "]=!0,l.preventDefault()),y>="1"&&y<="9"&&(c.sel=+y-1,It()),y==="f"&&Ti(),y==="v"&&Un(),y==="m"&&on("map"),y==="k"&&on("ach"),y==="j"&&on("quests")}}}),addEventListener("keyup",l=>{c.keys[l.key.toLowerCase()]=!1,l.code==="Space"&&(c.keys[" "]=!1)}),addEventListener("blur",()=>{c.keys={},fi()}),Wt.addEventListener("mousedown",l=>{if(!(c.touch||c.overlay)){if(document.pointerLockElement!==Wt){Mm();return}if(l.button===0){let y=ts("center");if(y){Ui(y);return}c.mining.active=!0,c.mining.src="center"}if(l.button===2){let y=ts("center");if(y&&y.kind==="vehicle"){ah(y.veh);return}if(y&&y.kind==="robot"){Or();return}if(Bo("bow")){ol();return}Ur(_i("center")),c.placeRepeat=.3,c.rightHeld=!0}}}),addEventListener("mouseup",l=>{l.button===0&&fi(),l.button===2&&(c.rightHeld=!1,c.charge&&al("center"))}),Wt.addEventListener("contextmenu",l=>l.preventDefault()),addEventListener("mousemove",l=>{document.pointerLockElement===Wt&&(c.yaw-=l.movementX*.0024,c.pitch=Math.max(-1.55,Math.min(1.55,c.pitch-l.movementY*.0024*(c.invert?-1:1))))}),addEventListener("wheel",l=>{c.overlay||c.touch||(c.sel=(c.sel+(l.deltaY>0?1:8))%9,It())},{passive:!0}),document.addEventListener("pointerlockchange",()=>{Tt.root.classList.toggle("locked",document.pointerLockElement===Wt)});let Wo=new Map;function c_(l){c.touch!==l&&(c.touch=l,Tt.root.classList.toggle("touch",l),document.body.classList.toggle("is-touch",l))}Tt.root.classList.toggle("touch",c.touch),document.body.classList.toggle("is-touch",c.touch),Wt.addEventListener("pointerdown",l=>{if(l.pointerType!=="touch"||(c_(!0),c.overlay))return;if(l.preventDefault(),(document.body.classList.contains("lefty")?l.clientX>innerWidth*.6:l.clientX<innerWidth*.4)&&l.clientY>innerHeight*.35&&!c.joy.active){c.joy={x:0,y:0,active:!0,id:l.pointerId,ox:l.clientX,oy:l.clientY},Tt.joy.style.transform=`translate(${l.clientX-60}px, ${l.clientY-60}px)`,Tt.joy.hidden=!1,Tt.knob.style.transform="translate(0px,0px)",Wo.set(l.pointerId,{kind:"joy"});return}let y={kind:"look",x:l.clientX,y:l.clientY,sx:l.clientX,sy:l.clientY,t0:performance.now(),drag:!1,hold:!1,bow:Bo("bow")};y.timer=setTimeout(()=>{if(y.drag)return;if(y.bow){y.charging=ol(y.t0);return}let b=ts("screen",y.x,y.y);if(b&&b.kind==="vehicle"){lh(b.veh),y.vehHit=!0;return}y.hold=!0,c.mining.active=!0,c.mining.src="screen",c.mining.sx=y.x,c.mining.sy=y.y},280),Wo.set(l.pointerId,y),c.touchPress=y},{passive:!1}),addEventListener("pointermove",l=>{let y=Wo.get(l.pointerId);if(!y)return;if(y.kind==="joy"){let P=l.clientX-c.joy.ox,X=l.clientY-c.joy.oy,tt=Math.hypot(P,X),xt=55;tt>xt&&(P*=xt/tt,X*=xt/tt),c.joy.x=P/xt,c.joy.y=X/xt,Tt.knob.style.transform=`translate(${P}px,${X}px)`;return}let b=l.clientX-y.x,E=l.clientY-y.y;y.x=l.clientX,y.y=l.clientY,!y.drag&&!y.charging&&Math.hypot(y.x-y.sx,y.y-y.sy)>12&&(y.drag=!0,clearTimeout(y.timer),y.hold&&(fi(),y.hold=!1)),y.drag?(c.yaw-=b*.0055,c.pitch=Math.max(-1.55,Math.min(1.55,c.pitch-E*.0055*(c.invert?-1:1)))):y.hold&&(c.mining.sx=y.x,c.mining.sy=y.y)});let Sm=l=>{let y=Wo.get(l.pointerId);if(y){if(Wo.delete(l.pointerId),c.touchPress===y&&(c.touchPress=null),y.kind==="joy"){c.joy={x:0,y:0,active:!1},Tt.joy.hidden=!0;return}if(clearTimeout(y.timer),y.hold)fi();else if(y.charging)al("screen",y.x,y.y);else if(!y.drag&&performance.now()-y.t0<280&&!c.overlay&&D.slots[c.sel]&&D.slots[c.sel].id==="bow")Ur(_i("screen",y.x,y.y));else if(!y.drag&&performance.now()-y.t0<280&&!c.overlay){let b=ts("screen",y.x,y.y);b&&b.kind==="vehicle"?ah(b.veh):b?Ui(b):Ur(_i("screen",y.x,y.y))}}};addEventListener("pointerup",Sm),addEventListener("pointercancel",Sm);let wm=(l,y,b)=>{l.addEventListener("pointerdown",E=>{E.preventDefault(),E.stopPropagation(),y()}),l.addEventListener("pointerup",b),l.addEventListener("pointercancel",b),l.addEventListener("pointerleave",b)};wm(Tt.bJump,()=>{c.jumpHeld=!0},()=>{c.jumpHeld=!1}),wm(Tt.bDown,()=>{c.downHeld=!0},()=>{c.downHeld=!1}),Tt.bFly.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),Ti()}),Tt.bPlace.addEventListener("pointerdown",l=>{if(l.preventDefault(),l.stopPropagation(),Bo("bow")){ol();return}Ur(_i("center"))}),["pointerup","pointercancel","pointerleave"].forEach(l=>Tt.bPlace.addEventListener(l,()=>{c.charge&&al("center")})),document.addEventListener("touchmove",l=>{l.target.closest(".scroll, .panel")||l.preventDefault()},{passive:!1}),["gesturestart","gesturechange","dblclick"].forEach(l=>document.addEventListener(l,y=>y.preventDefault(),{passive:!1})),Tt.start.hidden=!1,Tt.go.onclick=()=>{Tt.start.hidden=!0,c.started=!0,c.paused=!1,Tt.root.classList.add("started"),xr(),c.touch||Mm()};async function hn(l){if(c.resetting)return;c.ride&&c.ride.veh&&(c.ride.veh.p={x:c.p.x,y:c.p.y,z:c.p.z},c.ride.veh.yaw=c.ride.yaw);let y={hw_meta:{v:1,seed:O,time:c.time,build:eh},hw_player:{dims:Object.assign({},c.dimPos,{[e]:{x:c.p.x,y:c.p.y,z:c.p.z,yaw:c.yaw}}),x:c.p.x,y:c.p.y,z:c.p.z,yaw:c.yaw,pitch:c.pitch,fly:c.fly,sel:c.sel,hp:_t.hp,bed:c.bed,armor:c.armor,armorDur:c.armorDur,horse:c.horseMob&&!c.horseMob.gone?{x:c.horseMob.p.x,y:c.horseMob.p.y,z:c.horseMob.p.z,saddled:!!c.horseMob.saddled}:c.horse,pets:Pp(Oe.list).concat(c.petsPending).slice(0,Dr)},hw_inventory:Ba(D),hw_coins:Kg(A),[i("hw_furnaces")]:K,[i("hw_chests")]:Object.fromEntries(Object.entries(pt).map(([b,E])=>[b,Ba(E)])),[i("hw_crops")]:Dt,hw_quests:rt,hw_portal_claimed:ut.slice(-200),hw_ach:C,hw_story:H,[i("hw_vehicles")]:c.vehicles.map(b=>({kind:b.kind,x:b.p.x,y:b.p.y,z:b.p.z,yaw:b.yaw,wy:b.y,st:b.st?{x:b.st.x,y:b.st.y,z:b.st.z,shape:b.st.shape,from:b.st.from,s:b.st.s}:null}))};Object.assign(y,Lx()),at.dirty&&(l||Date.now()-(c.mapSavedAt||0)>3e4)&&(y[i("hw_map")]=at.serialize(),c.mapSavedAt=Date.now());for(let b of c.dirty){let E=N.get(b);E&&(y[s+b]=Pd(E))}c.dirty.clear(),c.dirtyMeta=!1;try{await Cu(y),c.lastSave=Date.now()}catch(b){console.warn("save failed",b),!c.quotaWarned&&b&&(b.name==="QuotaExceededError"||/quota/i.test(b.message||""))&&(c.quotaWarned=!0,Rt("\u5B58\u6A94\u7A7A\u9593\u4E0D\u5920\u4E86\uFF01\u8ACB\u5230\u300C\u8A2D\u5B9A\u300D\u532F\u51FA\u4E16\u754C\u5099\u4EFD\uFF0C\u6216\u8ACB\u5927\u4EBA\u6E05\u4E00\u4E0B\u700F\u89BD\u5668\u7A7A\u9593"))}}setInterval(()=>{c.started&&hn()},8e3),document.addEventListener("visibilitychange",()=>{document.hidden&&c.started&&hn(!0),document.hidden||ko()}),addEventListener("storage",l=>{l.key===Qi.default.KEY&&ko()}),addEventListener("pagehide",()=>{c.started&&hn(!0)}),c.stats={mined:0,placed:0};function Am(){let l=innerWidth,y=innerHeight;he.setSize(l,y,!1),ht.aspect=l/y,ht.updateProjectionMatrix()}addEventListener("resize",Am),Am(),W(),It(),B(),yn(),t.creative&&(Us("#coinpill").hidden=!0,Us("#modebadge").hidden=!1,Tt.btnShop.hidden=!0,Tt.hearts.hidden=!0),(Array.isArray(T.vehs)?T.vehs:[]).forEach(l=>{l&&(l.kind==="boat"||l.kind==="minecart"&&l.st)&&oh(l.kind,l,l.yaw||0,l.kind==="boat"?{y:l.wy}:{st:Object.assign({v:0,lastIn:0},l.st)})}),F(),setInterval(F,6e4),se(),e==="shadow"&&(w("shadow"),setTimeout(()=>Rt("\u9019\u88E1\u662F\u6697\u5F71\u754C\uFF01\u932F\u984C\u9B54\u9F8D\u5728\u524D\u9762\u7684\u5E73\u53F0\u4E0A\uFF1B\u56DE\u5BB6\u8D70\u9032\u5F8C\u9762\u7684\u50B3\u9001\u9580"),600)),addEventListener("pageshow",l=>{l.persisted&&se(),ko()}),sl(),tm(),ko();let Em=performance.now(),cl=0,Mh=0,u_=new Pe("#EFEBDD"),h_=new Pe("#22302F"),f_=new Pe("#E6B48C");function Tm(l){requestAnimationFrame(Tm);let y=(l-Em)/1e3;Em=l;let b=Math.min(.05,y);c.frames.push(y*1e3),c.frames.length>4e3&&c.frames.shift(),vt.update(c.p.x,c.p.z);let E=vt.ready(c.p.x,c.p.z);if(c.auto&&g_(b),c.started&&!c.overlay&&E&&p_(b),c.started&&E&&!c.travelling){let Ce=m.get(vt.get(c.p.x,c.p.y+.2,c.p.z));Ce&&Ce.interact==="shadow_portal"?!c.portalLock&&t.portals&&(c.portalT=(c.portalT||0)+b,c.portalT>1&&t_(e==="shadow"?"overworld":"shadow")):(c.portalLock=!1,c.portalT=0)}c.started&&!c.dead&&xp(_t,b)&&(B(),c.dirtyMeta=!0),c.time=(c.time+b/$w)%1;let P=c.time*Math.PI*2,X=Math.sin(P),tt=e==="shadow"?.42:Math.min(1,Math.max(0,(X+.12)/.42));wt.copy(h_).lerp(u_,tt);let xt=Math.max(0,1-Math.abs(X)/.3)*(tt>.05?1:.4);if(wt.lerp(f_,xt*.55),e==="shadow"&&wt.set("#1C2620"),!(t.creative&&Wn("hw_weather","on")==="off")?op(c.weather,b):c.weather.level=0,c.ambT=(c.ambT||0)+b,c.ambT>1){c.ambT=0;let Ce=Math.floor(c.p.x),Xt=Math.floor(c.p.z),be=!1;for(let en=2;en<14&&!be;en++)m.flat.opaque[vt.get(Ce,Math.floor(c.p.y)+en,Xt)]&&(be=!0);c.underground=be&&c.p.y<L.height(Ce,Xt)-4,c.biome=L.biomeOf(Ce,Xt),c.biome==="snowfield"&&e==="overworld"&&!C.stats.snowfield&&(w("snowfield"),Rt("\u4F86\u5230\u96EA\u539F\u4E86\uFF01\u51B0\u4E0A\u6ED1\u6ED1\u7684\uFF0C\u5C0F\u5FC3\u8D70"));let Qe=ip({day:tt,underground:c.underground});Qe!==c.musicScene&&(c.musicScene=Qe,tp(sp[Qe]))}let bt=c.underground||e==="shadow"?null:ap(c.biome,c.weather),Kt=bt?c.weather.level:0;Kt&&wt.lerp(c.rainSky||(c.rainSky=new Pe("#8E9590")),.45*Kt),ee(b,ht.position,bt),ep(bt==="rain"?Kt:0),cr(c.overlay==="quiz"||c.overlay==="ask"||c.overlay==="quest"),ue.uniforms.uDay.value=tt*(1-.3*Kt),ue.uniforms.uFog.value.set(...d_(wt));let we=mr();c.eyeOff*=Math.pow(5e-4,b);let Te=Yn();if(c.view==="tp"){let Ce=wo(we,{x:-Te.x,y:-Te.y,z:-Te.z},4,ti,be=>m.flat.opaque[be]===1),Xt=Ce?Math.max(.4,Ce.dist-.25):4;ht.position.set(we.x-Te.x*Xt,we.y-Te.y*Xt,we.z-Te.z*Xt)}else ht.position.set(we.x,we.y,we.z);ht.rotation.set(c.pitch,c.yaw,0);let Fe=ht.far*.8;if(sn.position.set(ht.position.x+Math.cos(P)*Fe,ht.position.y+Math.sin(P)*Fe,ht.position.z+.25*Fe),sn.scale.setScalar(Fe*.14),We.position.set(ht.position.x-Math.cos(P)*Fe,ht.position.y-Math.sin(P)*Fe,ht.position.z-.25*Fe),We.scale.setScalar(Fe*.1),sn.visible=We.visible=e!=="shadow",fe.visible=c.view==="tp",fe.visible){fe.position.set(c.p.x,c.p.y+(c.ride?Ex[c.ride.kind]:0),c.p.z),fe.rotation.y=c.yaw;let Ce=Math.hypot(c.v.x,c.v.z),Xt=Math.sin(l/120)*Math.min(1,Ce/4)*.7;ne.rotation.x=Xt,_e.rotation.x=-Xt,Me.rotation.x=-Xt,Le.rotation.x=Xt;let be=.35+.65*tt;fe.children.forEach(Qe=>Qe.material.color.copy(Qe.userData.base).multiplyScalar(be))}for(let Ce in J)J[Ce].color.setScalar(.4+.6*tt);cm.color.setScalar(.5+.5*tt);for(let Ce in No)No[Ce].color.copy(No[Ce].userData.base).multiplyScalar(.35+.65*tt);c.ride&&c.ride.obj&&(c.ride.obj.position.set(c.p.x,c.p.y,c.p.z),c.ride.obj.rotation.y=c.ride.yaw,c.ride.obj.rotation.x=c.ride.pitch||0);let Ye=c.started&&!c.overlay?c.mining.active&&c.mining.src==="screen"?_i("screen",c.mining.sx,c.mining.sy):_i("center"):null;if(Ye){ke.visible=!0;let Ce=rh(Ye.n);if(Ce){let Xt=1,be=1,Qe=1,en=0,Bn=0,Xn=0;for(let Ss of Ce)Xt=Math.min(Xt,Ss[0]),be=Math.min(be,Ss[1]),Qe=Math.min(Qe,Ss[2]),en=Math.max(en,Ss[3]),Bn=Math.max(Bn,Ss[4]),Xn=Math.max(Xn,Ss[5]);ke.scale.set(en-Xt,Bn-be,Xn-Qe),ke.position.set(Ye.x+(Xt+en)/2,Ye.y+(be+Bn)/2,Ye.z+(Qe+Xn)/2)}else ke.scale.set(1,1,1),ke.position.set(Ye.x+.5,Ye.y+.5,Ye.z+.5)}else ke.visible=!1;let Mn=c.touchPress;if(Vx(!c.started||c.overlay||c.mining.active?null:c.touch?Mn&&!Mn.drag&&!Mn.hold?_i("screen",Mn.x,Mn.y):null:Ye),c.mining.active&&Ye){let Ce=Ye.x+","+Ye.y+","+Ye.z;Ce!==c.mining.k&&(c.mining.k=Ce,c.mining.t=0),c.mining.t+=b;let Xt=t.creative?m.get(Ye.n).hardness<0?1/0:t.breakTime:Co(m.get(Ye.n),Qp()).time;if(Xt===1/0)Ee.visible=!1,c.mining.warned||(Rt(m.name(Ye.n)+"\u6316\u4E0D\u52D5"),c.mining.warned=!0);else{c.mining.tick=(c.mining.tick||0)+b,c.mining.tick>.25&&(c.mining.tick=0,dn("hit",hr(m.get(Ye.n))));let be=c.mining.t/Xt;Ee.visible=!0,Ee.position.copy(ke.position),Ee.scale.copy(ke.scale),Ee.material.map=Se[Math.min(3,Math.floor(be*4))],be>=1&&(Ix(Ye),c.mining.k="",c.mining.t=0,Ee.visible=!1)}}else Ee.visible=!1,c.mining.active||(c.mining.warned=!1);if(c.rightHeld&&!c.overlay&&(c.placeRepeat-=b,c.placeRepeat<=0&&(Ur(_i("center")),c.placeRepeat=.25)),c.charge)if(c.overlay||!Bo("bow"))pm();else{let Ce=Vu((performance.now()-c.charge.t0)/1e3);Tt.chargeBar.style.width=Math.round(Ce*100)+"%",Tt.charge.classList.toggle("full",Ce>=Bu)}if(m_(b),Yx(c.overlay?0:b),zx(b,tt),c.fish){let Ce=hd(c.fish,b),Xt=D.slots[c.sel];!Xt||Xt.id!=="fishing_rod"||Math.hypot(c.p.x-c.fish.at.x,c.p.z-c.fish.at.z)>16?mh():(Ce==="bite"?(Rt("\u9B5A\u4E0A\u9264\u4E86\uFF01\u5FEB\u9EDE\u4E00\u4E0B\uFF01"),dn("pickup")):Ce==="escape"&&Rt("\u9B5A\u6E9C\u8D70\u4E86\uFF0C\u518D\u7B49\u7B49\u770B"),ph.position.set(c.fish.at.x,c.fish.at.y-.05+(c.fish.phase==="bite"?-.18:Math.sin(l/400)*.03),c.fish.at.z))}if(c.netT=(c.netT||0)+b,c.netT>.25&&(c.netT=0,nt.sendState({x:c.p.x,y:c.p.y,z:c.p.z,yaw:c.yaw,dim:e,ride:c.ride?c.ride.kind:null})),c.started){c.lookAcc=(c.lookAcc||0)+Math.min(1,Math.abs(c.yaw-(c.lastYaw??c.yaw))+Math.abs(c.pitch-(c.lastPitch??c.pitch))),c.lastYaw=c.yaw,c.lastPitch=c.pitch;let Ce=Math.hypot(c.p.x-(c.lastPx??c.p.x),c.p.z-(c.lastPz??c.p.z));Ce<2&&(c.walkAcc=(c.walkAcc||0)+Ce),c.lastPx=c.p.x,c.lastPz=c.p.z,c.storyT=(c.storyT||0)+b,c.storyT>.5&&(c.storyT=0,o_())}if(c.objTarget&&!Tt.objArrow.hidden){let Ce=c.objTarget,Xt=Math.atan2(-(Ce.x-c.p.x),-(Ce.z-c.p.z))-c.yaw;Tt.objArrow.style.transform="rotate("+-Xt+"rad)"}if(c.started&&!document.hidden&&!c.dead&&(c.playT=(c.playT||0)+b,c.playT>1800&&(c.playT=0,Tt.rest.hidden=!1,dn("pickup"))),c.mapT=(c.mapT||0)+b,c.mapT>.3&&(c.mapT=0,at.scan(vt,c.mapDirty),ll&&Kx()),c.cropT=(c.cropT||0)+b,c.cropT>2){c.cropT=0;let Ce=Date.now();for(let Xt in Dt){let[be,Qe,en]=Xt.split(",").map(Number);if(!vt.ready(be,en))continue;let Bn=m.get(vt.get(be,Qe,en));if(!Bn||!Bn.crop){delete Dt[Xt];continue}let Xn=Gd(Dt[Xt].t,Ce,Dt[Xt].wet);Xn>(Bn.stage|0)&&(vt.set(be,Qe,en,m.num("wheat_"+Xn)),c.dirtyMeta=!0)}}dr(c.overlay?0:b,tt,l),e_(c.overlay?0:b);for(let Ce in K){let Xt=K[Ce];Xt.jobs.length&&(hp(Xt,b),c.dirtyMeta=!0,c.overlay==="furnace"&&Ce===ei&&(c.furnUi=(c.furnUi||0)+b)>.5&&(c.furnUi=0,tn()))}he.render(mt,ht),cl+=y,Mh++,cl>.5&&(Tt.dbg&&(Tt.dbg.textContent=`${Math.round(Mh/cl)} fps \xB7 \u5340\u584A ${vt.stats.loaded} \xB7 ${Ig[L.biomeOf(Math.floor(c.p.x),Math.floor(c.p.z))]} \xB7 ${c.p.x.toFixed(1)}, ${c.p.y.toFixed(1)}, ${c.p.z.toFixed(1)}`),cl=0,Mh=0),!E&&c.started?Tt.loading.hidden=!1:Tt.loading.hidden=!0}function d_(l){let y=l.getHexString();return[parseInt(y.slice(0,2),16)/255,parseInt(y.slice(2,4),16)/255,parseInt(y.slice(4,6),16)/255]}function p_(l){let y=c.keys,b=(y.d?1:0)-(y.a?1:0),E=(y.w?1:0)-(y.s?1:0);c.joy.active&&(b=c.joy.x,E=-c.joy.y);let P=Math.min(1,Math.hypot(b,E));if(P>0){let Xn=Math.hypot(b,E);b=b/Xn*P,E=E/Xn*P}let X=-Math.sin(c.yaw),tt=-Math.cos(c.yaw),xt=Math.cos(c.yaw),lt=-Math.sin(c.yaw);if(c.ride&&c.ride.kind!=="horse"){Wx(l,b,E,X,tt,xt,lt);return}let bt=y.control||!c.fly&&y.shift||c.joy.active&&P>.92,Kt=ti(c.p.x,c.p.y+.1,c.p.z),we=ti(c.p.x,c.p.y+1,c.p.z),Te=m.flat.liquid[Kt]===1||m.flat.liquid[we]===1,Fe=!c.fly&&(m.flat.climb[Kt]===2||m.flat.climb[we]===2);Fe!==!!c.climbing&&(c.climbing=Fe,Tt.root.classList.toggle("climbing",Fe));let Ye=c.fly?10:c.ride?8.5:Te?2.6:bt?6.2:4.3,Mn=(X*E+xt*b)*Ye,Ce=(tt*E+lt*b)*Ye,Xt=y[" "]||c.jumpHeld,be=c.fly&&y.shift||c.downHeld;if(c.fly)c.v.x=Mn,c.v.z=Ce,c.v.y=((Xt?1:0)-(be?1:0))*8;else{let Xn=c.onGround?ti(c.p.x,c.p.y-.05,c.p.z)===Nt&&!c.ride?2:14:5,Ss=1-Math.exp(-Xn*l);if(c.v.x+=(Mn-c.v.x)*Ss,c.v.z+=(Ce-c.v.z)*Ss,Te)c.v.y-=9*l,c.v.y<-3&&(c.v.y=-3),Xt&&(c.v.y=3.4);else if(m.flat.climb[Kt]||m.flat.climb[we]){let Sh=Fe,y_=be||Sh&&y.shift;c.v.y=Xt||!Sh&&E>.1?3.2:y_?-3:Sh?0:Math.max(c.v.y-28*l,-1.5),c.fallTop=c.p.y}else c.v.y-=28*l,c.v.y<-40&&(c.v.y=-40),Xt&&c.onGround&&(c.v.y=c.ride?10.5:8.6,c.onGround=!1)}let Qe=c.onGround,en=xu(c.p,c.v,l,Zt,{canStep:!c.fly,grounded:c.onGround});if(c.onGround=en.onGround,en.stepped&&(c.eyeOff-=en.stepped),c.fallTop==null||c.fly||Te||c.onGround&&Qe?c.fallTop=c.p.y:c.onGround||(c.fallTop=Math.max(c.fallTop,c.p.y)),c.onGround&&!Qe){let Xn=gp(c.fallTop-c.p.y,{water:Te,flying:c.fly});Xn&&(yt(Xn),Rt("\u54CE\u5440\uFF0C\u6454\u4E86\u4E00\u4E0B")),c.fallTop=c.p.y}let Bn=Math.hypot(c.v.x,c.v.z);c.onGround&&!c.fly&&Bn>1&&(c.stepT=(c.stepT||0)+l*Bn,c.stepT>1.8&&(c.stepT=0,dn("step",hr(m.get(ti(c.p.x,c.p.y-.5,c.p.z)))))),c.p.y<-20&&(c.p={x:re.x,y:re.y+1,z:re.z},c.v={x:0,y:0,z:0},c.fallTop=c.p.y)}function m_(l){let y=c.p.x,b=c.p.y+.9,E=c.p.z;for(let P=c.drops.length-1;P>=0;P--){let X=c.drops[P];X.age+=l;let tt=y-X.p.x,xt=b-X.p.y,lt=E-X.p.z,bt=Math.hypot(tt,xt,lt);if(bt<1.5&&X.age>.25&&vn(D,X.id,1,x)===0){mt.remove(X.s),c.drops.splice(P,1),c.dirtyMeta=!0,It(),dn("pickup");continue}if(bt<4.5&&X.age>.25?(X.v.x=tt/bt*6,X.v.y=xt/bt*6,X.v.z=lt/bt*6,X.p.x+=X.v.x*l,X.p.y+=X.v.y*l,X.p.z+=X.v.z*l):(X.v.y-=18*l,X.v.x*=.9,X.v.z*=.9,xu(X.p,X.v,l,Zt,{w:.25,h:.25})),X.age>300){mt.remove(X.s),c.drops.splice(P,1);continue}X.s.position.set(X.p.x,X.p.y+.2+Math.sin(X.age*3)*.06,X.p.z)}}c.auto=sh.get("auto")==="walk";let Rm=0;function g_(l){c.started||Tt.go.click(),Rm+=l,c.keys.w=!0,c.keys[" "]=Rm%1.6<.15,c.yaw+=l*.08}window.HW={build:eh,TEST:ih,G:c,reg:m,inv:D,wallet:A,world:vt,Inv:Va,Aud:np,Amb:lp,chests:pt,crops:Dt,Farm:Kd,clickSlot:rn,MODE:n,RULE:t,switchMode:On,questState:rt,tradesJson:p,spawnVillagers:ks,terr:L,claimPortalRewards:se,portals:Y,claimedIds:ut,mobS:Oe,mobDefs:ae,spawnMob:Ni,hitMob:Ui,mobAt:ts,surfaceY:En,health:_t,hurt:yt,Health:bp,furnaces:K,Smelt:pp,smeltList:zt,recipes:_,craftCtx:qt,breakInfo:Co,start(){Tt.go.click()},state(){return{pos:{...c.p},coins:A.coins,inv:Ba(D),loaded:vt.stats.loaded,stats:{...c.stats},overlay:c.overlay,fly:c.fly}},lookAt(l,y,b){let E=mr(),P=l-E.x,X=y-E.y,tt=b-E.z;c.yaw=Math.atan2(-P,-tt),c.pitch=Math.atan2(X,Math.hypot(P,tt))},target(){let l=_i("center");return l&&{x:l.x,y:l.y,z:l.z,n:l.n,face:l.face}},mine(l){l?(c.mining.active=!0,c.mining.src="center"):fi()},use(){return Ur(_i("center"))},key(l,y){c.keys[l]=y},robot:{RB:dt,RW:Ms,Robot:qp,grant:ko,RWO:Uo,stepS:ch,place:nm,open:Or,run:lm,stop:Fo,recall:om,give:sm,takeAll:rm,spawn(l,y,b,E=0){dt.out={x:l,y,z:b,d:E},sl()},state:()=>({given:dt.given,out:dt.out&&{...dt.out},r:dt.r&&{...dt.r},bag:Qu(dt.bag),size:dt.bag.slots.length,name:dt.name,running:!!dt.run,actions:dt.run?dt.run.m.state.actions:0,model:!!dt.obj,flag:dt.flag&&[...dt.flag],panel:!!dt.panel,hud:!dt.hud.hidden,caps:{...di.caps}})},books:Os,booksJson:g,shootArrow:gh,Arch:Ep,Pets:Dp,petClick:fm,startCharge:ol,releaseCharge:al,achDefs:U,buildsJson:v,Build:Op,acceptBuild:ym,buildDone:_m,buildHere:xm,buildCells:gm,areaBox:yr,open:on,close:me,save:hn,spawn:re,dismount:zo,Rail:cd,ach:C,mapv:at,Fish:pd,bump:w,bank:$,net:nt,backupData:ni,applyPrefs:et,story:H,Story:Rd,QJ:d,DIM:e,bossDamage:vm,Shadow:xd,hitVehicle:lh,rideVehicle:ah,ghostState:()=>({visible:zr.visible,sy:fh[0].scale.y,two:fh[1].visible}),perf(){return{frames:c.frames.slice(),meshMs:vt.stats.meshMs.slice(),genMs:vt.stats.genMs.slice(),loaded:vt.stats.loaded}},resetPerf(){c.frames.length=0,vt.stats.meshMs.length=0,vt.stats.genMs.length=0},info:()=>({calls:he.info.render.calls,tris:he.info.render.triangles,geos:he.info.memory.geometries,objs:mt.children.length}),ready:()=>vt.ready(c.p.x,c.p.z)},requestAnimationFrame(Tm)}function Qw(){let n=Us("#ui"),t=e=>n.querySelector(e);return sh.get("debug")!==null&&(t("#dbg").hidden=!1),{root:n,coins:t("#coins"),armor:t("#armorhud"),hearts:t("#hearts"),flash:Us("#hurt"),hotbar:t("#hotbar"),selName:t("#selname"),ov:Us("#ov"),toasts:t("#toasts"),btnInv:t("#b-inv"),btnSnd:t("#b-snd"),btnShop:t("#b-shop"),btnSet:t("#b-set"),btnView:t("#b-view"),bRide:t("#b-ride"),bMap:t("#b-map"),bAch:t("#b-ach"),mini:t("#minimap"),bossbar:t("#bossbar"),bossName:t("#bossname"),bossHp:t("#bosshp"),obj:t("#objective"),rest:t("#restcard"),restOk:t("#restok"),learnPill:t("#learnpill"),learnCnt:t("#learncnt"),learnBar:t("#learnbar"),objArrow:t("#objarrow"),objText:t("#objtext"),tut:t("#tutorial"),bQuest:t("#b-quest"),charge:t("#charge"),chargeBar:t("#chargebar"),bc:t("#buildcard"),bcEn:t("#bc-en"),bcZh:t("#bc-zh"),bcRes:t("#bc-res"),bcSay:t("#bc-say"),bcZhb:t("#bc-zhb"),bcHere:t("#bc-here"),bcDone:t("#bc-done"),joy:t("#joy"),knob:t("#knob"),bJump:t("#b-jump"),bFly:t("#b-fly"),bPlace:t("#b-place"),bDown:t("#b-down"),start:Us("#start"),go:Us("#go"),dbg:t("#dbg").hidden?null:t("#dbg"),loading:t("#loading")}}Kw().catch(n=>{console.error(n);let t=document.getElementById("err");t&&(t.hidden=!1,t.textContent="\u8F09\u5165\u5931\u6557\uFF1A"+n.message)});})();
