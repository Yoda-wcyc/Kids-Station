(()=>{var d_=Object.create;var ch=Object.defineProperty;var p_=Object.getOwnPropertyDescriptor;var m_=Object.getOwnPropertyNames;var g_=Object.getPrototypeOf,x_=Object.prototype.hasOwnProperty;var y_=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Gn=(n,t)=>{for(var e in t)ch(n,e,{get:t[e],enumerable:!0})},__=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of m_(t))!x_.call(n,s)&&s!==e&&ch(n,s,{get:()=>t[s],enumerable:!(i=p_(t,s))||i.enumerable});return n};var v_=(n,t,e)=>(e=n!=null?d_(g_(n)):{},__(t||!n||!n.__esModule?ch(e,"default",{value:n,enumerable:!0}):e,n));var ry=y_((sy,Tu)=>{(function(n,t){var e=t();typeof Tu=="object"&&Tu.exports?Tu.exports=e:n.AILab=e})(typeof self<"u"?self:sy,function(){"use strict";var n=[[0,-1],[1,0],[0,1],[-1,0]],t="NESW",e=2e4,i={edge:["\u524D\u9762\u662F\u5730\u5716\u7684\u908A\u908A","That's the edge of the map"],water:["\u5C0F\u65B9\u4E0D\u6703\u6E38\u6CF3","I can't swim"],wall:["\u524D\u9762\u64CB\u4F4F\u4E86\uFF0C\u592A\u9AD8\u722C\u4E0D\u4E0A\u53BB","Too high to climb"],drop:["\u592A\u9AD8\u4E86\uFF0C\u5C0F\u65B9\u4E0D\u6562\u8DF3","Too high to jump down"],digdrop:["\u6316\u4E86\u6703\u6389\u4E0B\u53BB","I would fall down"],hard:["\u6316\u4E0D\u52D5","I can't dig that"],tool:["\u8981\u66F4\u597D\u7684\u5DE5\u5177\u624D\u6316\u5F97\u52D5","I need a better tool"],empty:["\u80CC\u5305\u88E1\u6C92\u6709 {x} \u4E86","I'm out of {x}"],taken:["\u524D\u9762\u5DF2\u7D93\u6709\u65B9\u584A\u4E86","Something is already there"],full:["\u80CC\u5305\u6EFF\u4E86","My bag is full"],safe:["\u9019\u88E1\u4E0D\u80FD\u52D5","That spot is protected"],steps:["\u8DD1\u592A\u4E45\u4E86\uFF0C\u662F\u4E0D\u662F\u4E00\u76F4\u5728\u8F49\u5708\u5708\uFF1F","Too many steps \u2014 stuck in a loop?"],far:["\u96E2\u4F60\u592A\u9060\u4E86\uFF0C\u5C0F\u65B9\u5148\u505C\u4E0B\u4F86","Too far from you"],stop:["\u4F60\u6309\u4E86\u505C\u6B62","Stopped"]},s={};Object.keys(i).forEach(function(V){s[V]=i[V][0].replace("{x} ","\u65B9\u584A")});function r(V,D,ct){var dt=i[V];return dt?dt[D==="en"?1:0].replace("{x}",ct||(D==="en"?"blocks":"\u65B9\u584A")):String(V||"")}var o={".":null,g:"grass",d:"dirt","#":"stone",c:"cobblestone",p:"planks",w:"water",s:"sand",l:"log",a:"coal_ore",i:"iron_ore",o:"gold_ore",D:"diamond_ore",G:"glass",b:"stone_bricks",x:"cracked_stone_bricks",W:"wool",R:"wool_red",Y:"wool_yellow",B:"wool_blue",N:"wool_green",K:"checker_black",k:"checker_white",f:"flower_rose",t:"torch",X:"bedrock"},a={grass:"\u8349\u5730",dirt:"\u6CE5\u571F",stone:"\u77F3\u982D",cobblestone:"\u788E\u77F3",planks:"\u6728\u677F",water:"\u6C34",sand:"\u6C99\u5B50",log:"\u6728\u982D",coal_ore:"\u7164\u7926",iron_ore:"\u9435\u7926",gold_ore:"\u91D1\u7926",diamond_ore:"\u947D\u77F3\u7926",glass:"\u73BB\u7483",stone_bricks:"\u77F3\u78DA",cracked_stone_bricks:"\u88C2\u958B\u7684\u77F3\u78DA",wool:"\u767D\u7F8A\u6BDB",wool_red:"\u7D05\u7F8A\u6BDB",wool_yellow:"\u9EC3\u7F8A\u6BDB",wool_blue:"\u85CD\u7F8A\u6BDB",wool_green:"\u7DA0\u7F8A\u6BDB",checker_black:"\u9ED1\u5730\u78DA",checker_white:"\u767D\u5730\u78DA",flower_rose:"\u73AB\u7470",torch:"\u706B\u628A",bedrock:"\u57FA\u5CA9",coal:"\u7164\u70AD"},h=function(V){return!!V&&V!=="water"&&!/^flower|^torch|^tall_grass/.test(V)},u=function(V){return V==="water"};function p(V,D,ct){switch(ct){case"empty":return!V.solid(D)&&!V.liquid(D);case"water":return!!D&&V.liquid(D);case"stone":return/^(stone|cobblestone|stone_bricks|cracked_stone_bricks|bedrock)$/.test(D||"");case"ore":return/_ore$/.test(D||"");case"wood":return/^(planks|log|spruce_log|spruce_planks)$/.test(D||"");case"wool":return/^wool/.test(D||"");default:return D===ct}}var f={fwd:1,turn:1,dig:1,place:1,pave:1,floor:1},d={front:1,below:1,blocked:1,cango:1,goal:1,has:1,not:1,and:1,or:1},g={fwd:"bot_forward",dig:"bot_dig",place:"bot_place",pave:"bot_pave",floor:"bot_floor",rep:"controls_repeat",if:"controls_if",until:"controls_whileUntil",while:"controls_whileUntil",break:"controls_flow_statements",front:"bot_front_is",blocked:"bot_blocked",below:"bot_below_is",cango:"bot_can_go",not:"logic_negate",and:"logic_operation",or:"logic_operation",goal:"bot_at_goal",has:"bot_bag_has"},v=/^[a-z][a-z0-9_]{0,30}$/;function m(V,D){return V&&typeof V.bid=="string"&&V.bid.length<60&&(D.bid=V.bid),D}function _(V,D){if(!Array.isArray(V)||D>12||!d[V[0]])return null;var ct;if(V[0]==="not"){var dt=_(V[1],D+1);ct=dt&&["not",dt]}else if(V[0]==="and"||V[0]==="or"){var S=_(V[1],D+1),b=_(V[2],D+1);ct=S&&b&&[V[0],S,b]}else V[0]==="front"||V[0]==="below"||V[0]==="has"?ct=typeof V[1]=="string"&&v.test(V[1])?[V[0],V[1]]:null:V[0]==="cango"?ct=V[1]==="L"||V[1]==="R"?["cango",V[1]]:null:ct=[V[0]];return ct?m(V,ct):null}function y(V,D){if(D=D||0,!Array.isArray(V)||D>12)return[];var ct=[];return V.forEach(function(dt){if(Array.isArray(dt)){var S=dt[0],b=null,B;S==="fwd"||S==="break"?b=[S]:S==="turn"?b=dt[1]==="L"||dt[1]==="R"?["turn",dt[1]]:null:S==="dig"?b=["dig",dt[1]==="U"||dt[1]==="D"?dt[1]:"F"]:S==="place"?b=typeof dt[1]=="string"&&v.test(dt[1])?["place",dt[1],dt[2]==="FU"?"FU":"F"]:null:S==="pave"||S==="floor"?b=typeof dt[1]=="string"&&v.test(dt[1])?[S,dt[1]]:null:S==="rep"?b=["rep",Math.max(0,Math.min(99,Math.floor(+dt[1]||0))),y(dt[2],D+1)]:S==="if"?(B=_(dt[1],D+1),b=B&&["if",B,y(dt[2],D+1),Array.isArray(dt[3])?y(dt[3],D+1):null]):(S==="until"||S==="while")&&(B=_(dt[1],D+1),b=B&&[S,B,y(dt[2],D+1)]),b&&ct.push(m(dt,b))}}),ct}function E(V,D){var ct=function(S){S&&(D(S),S[0]==="not"&&ct(S[1]),(S[0]==="and"||S[0]==="or")&&(ct(S[1]),ct(S[2])))},dt=function(S){(S||[]).forEach(function(b){D(b),b[0]==="rep"?dt(b[2]):b[0]==="until"||b[0]==="while"?(ct(b[1]),dt(b[2])):b[0]==="if"&&(ct(b[1]),dt(b[2]),dt(b[3]))})};dt(V)}function k(V){var D=0;return E(V,function(){D++}),D}function R(V){var D={};return E(V,function(ct){D[ct[0]==="turn"?ct[1]==="L"?"bot_turn_left":"bot_turn_right":g[ct[0]]]=1}),Object.keys(D)}function L(V){var D=n[V.d&3];return[V.x+D[0],V.y,V.z+D[1]]}function U(V,D,ct,dt){var S=V.inBounds?V.inBounds(D,ct,dt):!0;return S===!0?null:typeof S=="string"?S:"edge"}var N=function(V,D,ct,dt){return V.solid(V.get(D,ct,dt))},A=function(V,D,ct,dt){var S=V.get(D,ct,dt);return!!S&&V.liquid(S)};function I(V,D,ct){var dt=n[ct&3],S=D.x+dt[0],b=D.z+dt[1],B=D.y,H=U(V,S,B,b);return H?{err:H}:A(V,S,B,b)?{err:"water"}:N(V,S,B,b)?!U(V,S,B+1,b)&&!N(V,S,B+1,b)&&!A(V,S,B+1,b)&&!N(V,D.x,B+1,D.z)?{to:[S,B+1,b]}:{err:"wall"}:N(V,S,B-1,b)?{to:[S,B,b]}:A(V,S,B-1,b)?{err:"water"}:B-2>=0&&N(V,S,B-2,b)?{to:[S,B-1,b]}:{err:"drop"}}function F(V,D,ct){var dt=V[0],S;if(dt==="not")return!F(V[1],D,ct);if(dt==="and")return F(V[1],D,ct)&&F(V[2],D,ct);if(dt==="or")return F(V[1],D,ct)||F(V[2],D,ct);if(dt==="goal"){var b=ct.flag;return!!b&&D.x===b[0]&&D.y===b[1]&&D.z===b[2]}if(dt==="has")return(ct.has?ct.has(V[1]):0)>0;if(dt==="blocked")return!!I(ct,D,D.d).err;if(dt==="cango")return!I(ct,D,D.d+(V[1]==="R"?1:3)&3).err;if(dt==="front"){if(S=L(D),U(ct,S[0],S[1],S[2]))return!1;var B=ct.get(S[0],S[1],S[2]);return V[1]==="water"&&!ct.solid(B)&&A(ct,S[0],S[1]-1,S[2])?!0:p(ct,B,V[1])}return dt==="below"?p(ct,ct.get(D.x,D.y-1,D.z),V[1]):!1}function O(V,D){this.code=V,this.x=D}function tt(V,D,ct){var dt=D[0],S={changed:[]},b=function(zt,xt,kt,Xt){ct.set(zt,xt,kt,Xt),S.changed.push([zt,xt,kt,Xt])},B=function(zt){if(!(ct.has(zt)>0)||!ct.take(zt))throw new O("empty",zt)};if(dt==="fwd"){var H=I(ct,V,V.d);if(H.err)throw new O(H.err);V.x=H.to[0],V.y=H.to[1],V.z=H.to[2],ct.moved&&ct.moved(V)}else if(dt==="turn")V.d=V.d+(D[1]==="R"?1:3)&3;else if(dt==="dig"){var j=D[1]==="F"?L(V):[V.x,V.y+(D[1]==="U"?1:-1),V.z],Mt=U(ct,j[0],j[1],j[2]);if(Mt||j[1]<0)throw new O(Mt||"edge");var Et=ct.get(j[0],j[1],j[2]);if(!ct.solid(Et))return S;var J=ct.canDig?ct.canDig(j[0],j[1],j[2],Et):Et==="bedrock"?"hard":!0;if(J!==!0)throw new O(typeof J=="string"?J:"hard");if(D[1]==="D"&&!N(ct,V.x,V.y-2,V.z))throw new O("digdrop");var mt=ct.dropOf?ct.dropOf(Et):Et;if(mt&&ct.room&&!ct.room(mt))throw new O("full");b(j[0],j[1],j[2],null),mt&&(ct.give(mt),S.got=mt),D[1]==="D"&&(V.y--,ct.moved&&ct.moved(V))}else if(dt==="place"||dt==="pave"){var Nt=L(V),Ot=dt==="pave"?Nt[1]-1:D[2]==="FU"?Nt[1]+1:Nt[1],Ct=U(ct,Nt[0],Ot,Nt[2]);if(Ct||Ot<0)throw new O(Ct||"edge");var Ut=ct.get(Nt[0],Ot,Nt[2]);if(dt==="pave"?Ut&&!ct.liquid(Ut):ct.solid(Ut))throw new O("taken");var bt=ct.canPlace?ct.canPlace(Nt[0],Ot,Nt[2]):!0;if(bt!==!0)throw new O(typeof bt=="string"?bt:"safe");B(D[1]),b(Nt[0],Ot,Nt[2],D[1])}else if(dt==="floor"){var Bt=ct.get(V.x,V.y-1,V.z);if(ct.solid(Bt)){var ie=ct.canDig?ct.canDig(V.x,V.y-1,V.z,Bt):Bt==="bedrock"?"hard":!0;if(ie!==!0)throw new O(typeof ie=="string"?ie:"hard");var W=ct.dropOf?ct.dropOf(Bt):Bt;if(W&&ct.room&&!ct.room(W))throw new O("full");W&&(ct.give(W),S.got=W)}B(D[1]),b(V.x,V.y-1,V.z,D[1])}return S}function et(V,D,ct,dt){dt=dt||{};var S={x:D.x,y:D.y,z:D.z,d:D.d&3},b=dt.maxActions||300,B=dt.maxThink||e,H={actions:0,think:0,done:!1,err:null},j=dt.trusted?V:y(V),Mt=[{list:j,i:0}];function Et(){if(++H.think>B)throw new O("steps")}function J(Ot){return Et(),F(Ot,S,ct)}function mt(){for(;Mt.length;){var Ot=Mt[Mt.length-1];if(Ot.loop){var Ct=Ot.loop,Ut;if(Ct[0]==="rep"?(Et(),Ut=Ot.left-- >0):Ut=Ct[0]==="until"?!J(Ct[1]):J(Ct[1]),Ut){Mt.push({list:Ct[2],i:0,body:!0});continue}Mt.pop();continue}if(Ot.i>=Ot.list.length){Mt.pop();continue}var bt=Ot.list[Ot.i++];if(Et(),f[bt[0]])return bt;if(bt[0]==="rep")Mt.push({loop:bt,left:bt[1]});else if(bt[0]==="until"||bt[0]==="while")Mt.push({loop:bt});else if(bt[0]==="if"){var Bt=J(bt[1])?bt[2]:bt[3];Bt&&Bt.length&&Mt.push({list:Bt,i:0})}else if(bt[0]==="break"){for(;Mt.length&&!Mt[Mt.length-1].loop;)Mt.pop();Mt.length&&Mt.pop()}}return null}function Nt(){if(H.done)return null;var Ot={x:S.x,y:S.y,z:S.z,d:S.d},Ct;try{if(Ct=mt(),!Ct)return H.done=!0,null;if(++H.actions>b)throw new O("steps");var Ut=tt(S,Ct,ct);return{ok:!0,op:Ct[0],node:Ct,bid:Ct.bid||null,from:Ot,to:{x:S.x,y:S.y,z:S.z,d:S.d},changed:Ut.changed,got:Ut.got||null,n:H.actions}}catch(bt){if(!(bt instanceof O))throw bt;return H.done=!0,H.err=bt.code,{ok:!1,op:Ct?Ct[0]:null,node:Ct||null,bid:Ct&&Ct.bid||null,from:Ot,to:{x:S.x,y:S.y,z:S.z,d:S.d},changed:[],err:bt.code,x:bt.x||null,msg:r(bt.code,dt.lang,bt.x&&(ct.name?ct.name(bt.x):a[bt.x]||bt.x)),n:H.actions}}}return{step:Nt,robot:S,state:H,stop:function(){H.done||(H.done=!0,H.err="stop")}}}function X(V,D,ct,dt){for(var S=et(V,D,ct,dt),b=[],B;B=S.step();)b.push(B);var H=b[b.length-1],j=H&&!H.ok?H:null;return{trace:b,robot:S.robot,actions:S.state.actions,think:S.state.think,err:S.state.err,msg:j?j.msg:S.state.err?r(S.state.err,dt&&dt.lang):""}}function st(V,D){var ct=V.size||[5,4,5],dt=ct[0],S=ct[1],b=ct[2],B=D&&D.layers||V.layers||[],H=D&&D.bot||V.bot||{},j=Object.assign({},V.marks||{},D&&D.marks||{}),Mt=Object.assign({},o,V.palette||{}),Et={},J=function(bt,Bt,ie){return bt+","+Bt+","+ie};B.forEach(function(bt,Bt){(bt||[]).forEach(function(ie,W){String(ie).split("").forEach(function(zt,xt){var kt=Mt[zt];kt&&(Et[J(xt,Bt,W)]=kt)})})});var mt={};Object.keys(H.bag||{}).forEach(function(bt){var Bt=Math.floor(+H.bag[bt]||0);Bt>0&&(mt[bt]=Bt)});var Nt=(j.crystals||[]).map(function(bt){return{at:bt,got:!1}}),Ot={size:ct,cells:Et,bag:mt,marks:j,crystals:Nt,flag:j.flag||null,start:Object.assign({},Et),get:function(bt,Bt,ie){return Et[J(bt,Bt,ie)]||null},set:function(bt,Bt,ie,W){W?Et[J(bt,Bt,ie)]=W:delete Et[J(bt,Bt,ie)]},solid:h,liquid:u,inBounds:function(bt,Bt,ie){return bt>=0&&ie>=0&&bt<dt&&ie<b&&Bt<S},canDig:function(bt,Bt,ie,W){return W==="bedrock"?"hard":!0},has:function(bt){return mt[bt]||0},take:function(bt){return mt[bt]>0?(--mt[bt]||delete mt[bt],!0):!1},give:function(bt){return mt[bt]=(mt[bt]||0)+1,!0},moved:function(bt){Nt.forEach(function(Bt){Bt.at[0]===bt.x&&Bt.at[1]===bt.y&&Bt.at[2]===bt.z&&(Bt.got=!0)})},name:function(bt){return a[bt]||bt},count:function(bt){var Bt=0;return Object.keys(Et).forEach(function(ie){Et[ie]===bt&&Bt++}),Bt}},Ct=H.at||[0,1,0],Ut={x:Ct[0]|0,y:Ct[1]|0,z:Ct[2]|0,d:typeof H.dir=="string"?Math.max(0,t.indexOf(H.dir)):H.dir&3};return Ot.moved(Ut),{W:Ot,robot:Ut}}function yt(V,D,ct,dt){var S=[],b=null,B=function(){return b||(b={},R(dt).forEach(function(H){b[H]=1})),b};return(V.check||[]).forEach(function(H){var j=H.t;if(j==="reach"){var Mt=D.flag;(!Mt||ct.x!==Mt[0]||ct.y!==Mt[1]||ct.z!==Mt[2])&&S.push("reach")}else if(j==="crystals")D.crystals.some(function(J){return!J.got})&&S.push("crystals");else if(j==="dug"){var Et=0;Object.keys(D.start).forEach(function(J){D.start[J]===H.block&&Et++}),Et-D.count(H.block)<(H.n|0)&&S.push("dug")}else j==="build"?(D.marks.ghost||[]).forEach(function(J){D.get(J[0],J[1],J[2])!==J[3]&&S.push("build")}):j==="floor"?(H.cells||[]).forEach(function(J){D.get(J[0],0,J[1])!==J[2]&&S.push("floor")}):j==="keep"?((H.cells||[]).forEach(function(J){D.get(J[0],J[1],J[2])!==(D.start[J[0]+","+J[1]+","+J[2]]||null)&&S.push("keep")}),H.block&&Object.keys(D.start).forEach(function(J){D.start[J]===H.block&&D.cells[J]!==H.block&&S.push("keep")})):j==="noUse"?(H.blocks||[]).some(function(J){return B()[J]})&&S.push("noUse"):j==="must"?(H.blocks||[]).every(function(J){return B()[J]})||S.push("must"):S.push("unknown:"+j)}),{win:!S.length,miss:S.filter(function(H,j){return S.indexOf(H)===j})}}var G={reach:"\u5C0F\u65B9\u9084\u6C92\u8D70\u5230\u65D7\u5B50",crystals:"\u9084\u6709\u6C34\u6676\u6C92\u64BF\u5230",dug:"\u8981\u6316\u7684\u65B9\u584A\u9084\u6C92\u6316\u5B8C",build:"\u534A\u900F\u660E\u7684\u5730\u65B9\u9084\u6C92\u84CB\u597D",floor:"\u5730\u677F\u7684\u984F\u8272\u9084\u4E0D\u5C0D",keep:"\u6709\u4E0D\u80FD\u52D5\u7684\u65B9\u584A\u88AB\u52D5\u5230\u4E86",noUse:"\u9019\u4E00\u95DC\u4E0D\u80FD\u7528\u67D0\u4E9B\u7A4D\u6728",must:"\u9019\u4E00\u95DC\u4E00\u5B9A\u8981\u7528\u5230\u6307\u5B9A\u7684\u7A4D\u6728",blocks:"\u9084\u6C92\u6709\u653E\u4EFB\u4F55\u7A4D\u6728\u5594"},ot={reach:"I'm not at the flag yet",crystals:"Some crystals are left",dug:"Not everything is dug yet",build:"The see-through spots are not built yet",floor:"The floor colors are not right yet",keep:"Something that must stay was changed",noUse:"Some blocks can't be used here",must:"You must use the required block",blocks:"Add some blocks first"};function Y(V,D,ct){var dt=V.stars||{},S=dt.by==="actions"?ct:k(D),b=dt.s3==null?S:dt.s3,B=dt.s2==null?b+2:dt.s2;return S<=b?3:S<=B?2:1}function Q(V,D,ct){ct=ct||{},D=ct.trusted?D:y(D);var dt=k(D),S=[null].concat(V.variants||[]).map(function(j,Mt){var Et=st(V,j),J=X(D,Et.robot,Et.W,{maxActions:V.maxActions||300,lang:ct.lang,trusted:!0}),mt=J.err?{win:!1,miss:[]}:yt(V,Et.W,J.robot,D),Nt=J.err?J.msg:mt.miss.length?(ct.lang==="en"?ot:G)[mt.miss[0]]||mt.miss[0]:"";return{i:Mt,start:Et.robot,trace:J.trace,robot:J.robot,W:Et.W,err:J.err,msg:Nt,miss:mt.miss,win:!J.err&&mt.win,actions:J.actions}}),b=dt>0&&S.every(function(j){return j.win}),B=Math.max.apply(null,S.map(function(j){return j.actions})),H=S.filter(function(j){return!j.win})[0];return{win:b,stars:b?Y(V,D,B):0,blocks:dt,actions:B,maps:S,used:R(D),reason:dt?H?H.msg:"":(ct.lang==="en"?ot:G).blocks,failMap:H?H.i:-1}}var ut="kids_lab",Tt="kids_lab_ws",Dt="kids_bot_lib",ce="kids_bot_lang",Wt=30,te=20,K=16384,Z=12;function ht(V){return V&&typeof V=="object"&&!Array.isArray(V)?V:{}}function At(V){V=ht(V);var D={},ct={},dt={};return Object.keys(ht(V.s)).forEach(function(S){var b=Math.floor(+V.s[S]||0);/^\d{1,3}$/.test(S)&&+S>=1&&+S<=100&&b>0&&(D[+S]=Math.min(3,b))}),Object.keys(ht(V.best)).forEach(function(S){var b=V.best[S];D[S]&&Array.isArray(b)&&(ct[S]=[Math.max(0,b[0]|0),Math.max(0,b[1]|0)])}),Object.keys(ht(V.t)).forEach(function(S){D[S]&&+V.t[S]>0&&(dt[S]=+V.t[S])}),{v:1,s:D,best:ct,t:dt}}function pt(V,D,ct,dt,S,b){V=At(V);var B=String(D),H=V.s[B]||0,j=!V.t[B];if(ct>0){V.s[B]=Math.max(H,Math.min(3,ct|0));var Mt=V.best[B];V.best[B]=Mt?[Math.min(Mt[0],dt|0),Math.min(Mt[1],S|0)]:[dt|0,S|0],j&&(V.t[B]=+b||Date.now())}return{data:V,before:H,after:V.s[B]||0,first:ct>0&&j,better:(V.s[B]||0)>H}}function Ht(V,D){return At(V).s[D]||0}function ne(V,D){return D<=1||Ht(V,D-1)>=1}var Jt={1:{blocks:["bot_forward"]},2:{blocks:["bot_turn_right"]},3:{blocks:["bot_turn_left"]},4:{caps:{pick:!0}},5:{blocks:["bot_dig"]},6:{caps:{mine:!0}},7:{blocks:["bot_place"]},8:{blocks:["bot_pave"]},9:{caps:{libGame:!0}},10:{caps:{bag:18,steps:300,name:!0}},11:{blocks:["controls_repeat"]},17:{caps:{digUD:!0}},20:{caps:{speed:2,steps:600}},21:{blocks:["bot_floor"]},26:{caps:{placeUp:!0}},30:{caps:{bag:27,steps:1e3}},31:{blocks:["controls_if","bot_front_is"]},32:{blocks:["bot_blocked"]},34:{blocks:["bot_below_is"]},36:{blocks:["bot_can_go"]},38:{blocks:["logic_negate"]},39:{blocks:["logic_operation"]},40:{caps:{speed:4}},41:{blocks:["controls_whileUntil","bot_at_goal"]},46:{blocks:["bot_bag_has"]},48:{blocks:["controls_flow_statements"]},50:{caps:{steps:2e3}},60:{caps:{lib:30}},100:{caps:{steps:5e3}}};function Gt(V){var D=At(V).s,ct=[],dt={steps:100,bag:9,speed:1,lib:te,name:!1,pick:!1,mine:!1,libGame:!1,digUD:!1,placeUp:!1};return Object.keys(Jt).map(Number).sort(function(S,b){return S-b}).forEach(function(S){if(D[S]>=1){var b=Jt[S];(b.blocks||[]).forEach(function(B){ct.indexOf(B)<0&&ct.push(B)}),Object.keys(b.caps||{}).forEach(function(B){dt[B]=b.caps[B]})}}),{blocks:ct,caps:dt}}var gt=[1,2,3,4,5,6,7,8,9,10];function jt(V){var D=At(V).s;return gt.every(function(ct){return D[ct]>=1})}function qt(V){try{return unescape(encodeURIComponent(JSON.stringify(V))).length}catch{return 1/0}}function xe(V,D){V=ht(V);var ct=Array.isArray(V.progs)?V.progs:[],dt=[];return ct.forEach(function(S){!S||typeof S.id!="string"||typeof S.name!="string"||!S.ws||typeof S.ws!="object"||qt(S)>K||dt.push({id:S.id.slice(0,40),name:S.name.slice(0,Z),ws:S.ws,blocks:Math.max(0,S.blocks|0),used:Array.isArray(S.used)?S.used.filter(function(b){return typeof b=="string"}).slice(0,60):[],from:typeof S.from=="string"&&/^(lab:\d{1,3}|game)$/.test(S.from)?S.from:"lab",t:+S.t||0})}),{v:1,progs:dt.slice(0,D||te)}}function we(V,D,ct,dt){var S=xe(V,1e3),b=String(D.name||"").trim().slice(0,Z)||"\u6211\u7684\u7A0B\u5F0F",B={id:"p"+(+dt||Date.now()).toString(36)+Math.floor(Math.random()*1296).toString(36),name:b,ws:D.ws,blocks:D.blocks|0,used:D.used||[],from:D.from||"lab",t:+dt||Date.now()};if(qt(B)>K)return{lib:S,err:"big"};var H=-1;if(S.progs.forEach(function(j,Mt){j.name===b&&(H=Mt)}),H>=0)B.id=S.progs[H].id,S.progs.splice(H,1);else if(S.progs.length>=(ct||te))return{lib:S,err:"full"};return S.progs.unshift(B),{lib:S,err:null}}function de(V,D,ct){V=ht(V);var dt={},S=Object.keys(V).filter(function(b){return/^\d{1,3}$/.test(b)&&String(b)!==String(D)});return S.slice(-(Wt-1)).forEach(function(b){dt[b]=V[b]}),ct&&(dt[D]=ct),dt}return{DIRS:n,ORD:t,ERR:i,ERR_ZH:s,errMsg:r,PALETTE:o,NAMES:a,BID:g,MAX_THINK:e,MISS_ZH:G,MISS_EN:ot,KEY:ut,WS_KEY:Tt,LIB_KEY:Dt,LANG_KEY:ce,LIB_MAX:te,LIB_BYTES:K,NAME_MAX:Z,UNLOCK:Jt,ROBOT_UNLOCK:gt,clean:y,walk:E,countBlocks:k,used:R,isKind:p,front:L,tryMove:I,sense:F,act:tt,Stop:O,vm:et,run:X,levelWorld:st,judge:yt,starsOf:Y,playLevel:Q,normLab:At,record:pt,stars:Ht,isOpen:ne,unlocks:Gt,robotUnlocked:jt,libNorm:xe,libSave:we,wsPut:de,bytes:qt}})});var qm=0,Vh=1,Ym=2;var jo=1,$m=2,Hr=3,Rs=0,Fn=1,ni=2,Ui=0,Gr=1,Hh=2,Gh=3,Wh=4,Zm=5;var $s=100,jm=101,Jm=102,Km=103,Qm=104,t0=200,e0=201,n0=202,i0=203,Xh=204,qh=205,s0=206,r0=207,o0=208,a0=209,l0=210,c0=211,u0=212,h0=213,f0=214,bl=0,Ml=1,Sl=2,Ur=3,wl=4,Al=5,El=6,Tl=7,Yh=0,d0=1,p0=2,pi=0,$h=1,Zh=2,jh=3,Jh=4,Kh=5,Qh=6,tf=7;var ef=300,Cs=301,Zs=302,ic=303,sc=304,Jo=306,Rl=1e3,Ci=1001,Cl=1002,xn=1003,m0=1004;var Ko=1005;var cn=1006,rc=1007;var Is=1008;var Kn=1009,nf=1010,sf=1011,Wr=1012,oc=1013,mi=1014,gi=1015,xi=1016,ac=1017,lc=1018,Xr=1020,rf=35902,of=35899,af=1021,lf=1022,ii=1023,Ii=1026,Ps=1027,cf=1028,cc=1029,Ls=1030,uc=1031;var hc=1033,Qo=33776,ta=33777,ea=33778,na=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,xc=37492,yc=37496,_c=37488,vc=37489,ia=37490,bc=37491,Mc=37808,Sc=37809,wc=37810,Ac=37811,Ec=37812,Tc=37813,Rc=37814,Cc=37815,Ic=37816,Pc=37817,Lc=37818,Dc=37819,Nc=37820,Uc=37821,Fc=36492,kc=36494,Oc=36495,zc=36283,Bc=36284,sa=36285,Vc=36286;var Co=2300,Il=2301,yl=2302,Nh=2303,Uh=2400,Fh=2401,kh=2402;var g0=3200;var uf=0,x0=1,ts="",en="srgb",Io="srgb-linear",Po="linear",He="srgb";var _l=7680;var y0=519,_0=512,v0=513,b0=514,Hc=515,M0=516,S0=517,Gc=518,w0=519,hf=35044;var ff="300 es",fi=2e3,Lo=2001;function b_(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function M_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Do(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function A0(){let n=Do("canvas");return n.style.display="block",n}var _m={},Fr=null;function No(...n){let t="THREE."+n.shift();Fr?Fr("log",t,...n):console.log(t,...n)}function E0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function pe(...n){n=E0(n);let t="THREE."+n.shift();if(Fr)Fr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ge(...n){n=E0(n);let t="THREE."+n.shift();if(Fr)Fr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ys(...n){let t=n.join(" ");t in _m||(_m[t]=!0,pe(...n))}function T0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var R0={[bl]:Ml,[Sl]:El,[wl]:Tl,[Ur]:Al,[Ml]:bl,[El]:Sl,[Tl]:wl,[Al]:Ur},Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vl=Math.PI/180,Pl=180/Math.PI;function ys(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function Ne(n,t,e){return Math.max(t,Math.min(e,n))}function S_(n,t){return(n%t+t)%t}function uh(n,t,e){return(1-e)*n+e*t}function Ti(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ge(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var xf=class xf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xf.prototype.isVector2=!0;var Ce=xf,Li=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let h=i[s+0],u=i[s+1],p=i[s+2],f=i[s+3],d=r[o+0],g=r[o+1],v=r[o+2],m=r[o+3];if(f!==m||h!==d||u!==g||p!==v){let _=h*d+u*g+p*v+f*m;_<0&&(d=-d,g=-g,v=-v,m=-m,_=-_);let y=1-a;if(_<.9995){let E=Math.acos(_),k=Math.sin(E);y=Math.sin(y*E)/k,a=Math.sin(a*E)/k,h=h*y+d*a,u=u*y+g*a,p=p*y+v*a,f=f*y+m*a}else{h=h*y+d*a,u=u*y+g*a,p=p*y+v*a,f=f*y+m*a;let E=1/Math.sqrt(h*h+u*u+p*p+f*f);h*=E,u*=E,p*=E,f*=E}}t[e]=h,t[e+1]=u,t[e+2]=p,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],h=i[s+1],u=i[s+2],p=i[s+3],f=r[o],d=r[o+1],g=r[o+2],v=r[o+3];return t[e]=a*v+p*f+h*g-u*d,t[e+1]=h*v+p*d+u*f-a*g,t[e+2]=u*v+p*g+a*d-h*f,t[e+3]=p*v-a*f-h*d-u*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,u=a(i/2),p=a(s/2),f=a(r/2),d=h(i/2),g=h(s/2),v=h(r/2);switch(o){case"XYZ":this._x=d*p*f+u*g*v,this._y=u*g*f-d*p*v,this._z=u*p*v+d*g*f,this._w=u*p*f-d*g*v;break;case"YXZ":this._x=d*p*f+u*g*v,this._y=u*g*f-d*p*v,this._z=u*p*v-d*g*f,this._w=u*p*f+d*g*v;break;case"ZXY":this._x=d*p*f-u*g*v,this._y=u*g*f+d*p*v,this._z=u*p*v+d*g*f,this._w=u*p*f-d*g*v;break;case"ZYX":this._x=d*p*f-u*g*v,this._y=u*g*f+d*p*v,this._z=u*p*v-d*g*f,this._w=u*p*f+d*g*v;break;case"YZX":this._x=d*p*f+u*g*v,this._y=u*g*f+d*p*v,this._z=u*p*v-d*g*f,this._w=u*p*f-d*g*v;break;case"XZY":this._x=d*p*f-u*g*v,this._y=u*g*f-d*p*v,this._z=u*p*v+d*g*f,this._w=u*p*f+d*g*v;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],h=e[9],u=e[2],p=e[6],f=e[10],d=i+a+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(p-h)*g,this._y=(r-u)*g,this._z=(o-s)*g}else if(i>a&&i>f){let g=2*Math.sqrt(1+i-a-f);this._w=(p-h)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+u)/g}else if(a>f){let g=2*Math.sqrt(1+a-i-f);this._w=(r-u)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(h+p)/g}else{let g=2*Math.sqrt(1+f-i-a);this._w=(o-s)/g,this._x=(r+u)/g,this._y=(h+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,h=e._y,u=e._z,p=e._w;return this._x=i*p+o*a+s*u-r*h,this._y=s*p+o*h+r*a-i*u,this._z=r*p+o*u+i*h-s*a,this._w=o*p-i*a-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let h=1-e;if(a<.9995){let u=Math.acos(a),p=Math.sin(u);h=Math.sin(h*u)/p,e=Math.sin(e*u)/p,this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this._onChangeCallback()}else this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yf=class yf{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,h=t.w,u=2*(o*s-a*i),p=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+h*u+o*f-a*p,this.y=i+h*p+a*u-r*f,this.z=s+h*f+r*p-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=s*h-r*a,this.y=r*o-i*h,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return hh.copy(this).projectOnVector(t),this.sub(hh)}reflect(t){return this.sub(hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yf.prototype.isVector3=!0;var nt=yf,hh=new nt,vm=new Li,_f=class _f{constructor(t,e,i,s,r,o,a,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,h,u)}set(t,e,i,s,r,o,a,h,u){let p=this.elements;return p[0]=t,p[1]=s,p[2]=a,p[3]=e,p[4]=r,p[5]=h,p[6]=i,p[7]=o,p[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],h=i[6],u=i[1],p=i[4],f=i[7],d=i[2],g=i[5],v=i[8],m=s[0],_=s[3],y=s[6],E=s[1],k=s[4],R=s[7],L=s[2],U=s[5],N=s[8];return r[0]=o*m+a*E+h*L,r[3]=o*_+a*k+h*U,r[6]=o*y+a*R+h*N,r[1]=u*m+p*E+f*L,r[4]=u*_+p*k+f*U,r[7]=u*y+p*R+f*N,r[2]=d*m+g*E+v*L,r[5]=d*_+g*k+v*U,r[8]=d*y+g*R+v*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],u=t[7],p=t[8];return e*o*p-e*a*u-i*r*p+i*a*h+s*r*u-s*o*h}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],u=t[7],p=t[8],f=p*o-a*u,d=a*h-p*r,g=u*r-o*h,v=e*f+i*d+s*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/v;return t[0]=f*m,t[1]=(s*u-p*i)*m,t[2]=(a*i-s*o)*m,t[3]=d*m,t[4]=(p*e-s*h)*m,t[5]=(s*r-a*e)*m,t[6]=g*m,t[7]=(i*h-u*e)*m,t[8]=(o*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let h=Math.cos(r),u=Math.sin(r);return this.set(i*h,i*u,-i*(h*o+u*a)+o+t,-s*u,s*h,-s*(-u*o+h*a)+a+e,0,0,1),this}scale(t,e){return Ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fh.makeScale(t,e)),this}rotate(t){return Ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fh.makeRotation(-t)),this}translate(t,e){return Ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_f.prototype.isMatrix3=!0;var ve=_f,fh=new ve,bm=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mm=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w_(){let n={enabled:!0,workingColorSpace:Io,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===He&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===He&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ys("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ys("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Io]:{primaries:t,whitePoint:i,transfer:Po,toXYZ:bm,fromXYZ:Mm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:i,transfer:He,toXYZ:bm,fromXYZ:Mm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}var Le=w_();function Qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xr,Ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{xr===void 0&&(xr=Do("canvas")),xr.width=t.width,xr.height=t.height;let s=xr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=xr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Do("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qi(e[i]/255)*255):e[i]=Qi(e[i]);return{data:e,width:t.width,height:t.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},A_=0,kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dh(s[o].image)):r.push(dh(s[o]))}else r=dh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function dh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ll.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}var E_=0,ph=new nt,Sn=class n extends Pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ci,s=Ci,r=cn,o=Is,a=ii,h=Kn,u=n.DEFAULT_ANISOTROPY,p=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E_++}),this.uuid=ys(),this.name="",this.source=new kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ph).x}get height(){return this.source.getSize(ph).y}get depth(){return this.source.getSize(ph).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){pe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ef)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rl:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rl:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=ef;Sn.DEFAULT_ANISOTROPY=1;var vf=class vf{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,h=t.elements,u=h[0],p=h[4],f=h[8],d=h[1],g=h[5],v=h[9],m=h[2],_=h[6],y=h[10];if(Math.abs(p-d)<.01&&Math.abs(f-m)<.01&&Math.abs(v-_)<.01){if(Math.abs(p+d)<.1&&Math.abs(f+m)<.1&&Math.abs(v+_)<.1&&Math.abs(u+g+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let k=(u+1)/2,R=(g+1)/2,L=(y+1)/2,U=(p+d)/4,N=(f+m)/4,A=(v+_)/4;return k>R&&k>L?k<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(k),s=U/i,r=N/i):R>L?R<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),i=U/s,r=A/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=N/r,s=A/r),this.set(i,s,r,e),this}let E=Math.sqrt((_-v)*(_-v)+(f-m)*(f-m)+(d-p)*(d-p));return Math.abs(E)<.001&&(E=1),this.x=(_-v)/E,this.y=(f-m)/E,this.z=(d-p)/E,this.w=Math.acos((u+g+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vf.prototype.isVector4=!0;var nn=vf,Dl=class extends Pi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new nn(0,0,t,e),this.scissorTest=!1,this.viewport=new nn(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Sn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Dl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Uo=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var nc=class nc{constructor(t,e,i,s,r,o,a,h,u,p,f,d,g,v,m,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,h,u,p,f,d,g,v,m,_)}set(t,e,i,s,r,o,a,h,u,p,f,d,g,v,m,_){let y=this.elements;return y[0]=t,y[4]=e,y[8]=i,y[12]=s,y[1]=r,y[5]=o,y[9]=a,y[13]=h,y[2]=u,y[6]=p,y[10]=f,y[14]=d,y[3]=g,y[7]=v,y[11]=m,y[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/yr.setFromMatrixColumn(t,0).length(),r=1/yr.setFromMatrixColumn(t,1).length(),o=1/yr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),h=Math.cos(s),u=Math.sin(s),p=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*p,g=o*f,v=a*p,m=a*f;e[0]=h*p,e[4]=-h*f,e[8]=u,e[1]=g+v*u,e[5]=d-m*u,e[9]=-a*h,e[2]=m-d*u,e[6]=v+g*u,e[10]=o*h}else if(t.order==="YXZ"){let d=h*p,g=h*f,v=u*p,m=u*f;e[0]=d+m*a,e[4]=v*a-g,e[8]=o*u,e[1]=o*f,e[5]=o*p,e[9]=-a,e[2]=g*a-v,e[6]=m+d*a,e[10]=o*h}else if(t.order==="ZXY"){let d=h*p,g=h*f,v=u*p,m=u*f;e[0]=d-m*a,e[4]=-o*f,e[8]=v+g*a,e[1]=g+v*a,e[5]=o*p,e[9]=m-d*a,e[2]=-o*u,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){let d=o*p,g=o*f,v=a*p,m=a*f;e[0]=h*p,e[4]=v*u-g,e[8]=d*u+m,e[1]=h*f,e[5]=m*u+d,e[9]=g*u-v,e[2]=-u,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){let d=o*h,g=o*u,v=a*h,m=a*u;e[0]=h*p,e[4]=m-d*f,e[8]=v*f+g,e[1]=f,e[5]=o*p,e[9]=-a*p,e[2]=-u*p,e[6]=g*f+v,e[10]=d-m*f}else if(t.order==="XZY"){let d=o*h,g=o*u,v=a*h,m=a*u;e[0]=h*p,e[4]=-f,e[8]=u*p,e[1]=d*f+m,e[5]=o*p,e[9]=g*f-v,e[2]=v*f-g,e[6]=a*p,e[10]=m*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(T_,t,R_)}lookAt(t,e,i){let s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ds.crossVectors(i,Zn),ds.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ds.crossVectors(i,Zn)),ds.normalize(),Ga.crossVectors(Zn,ds),s[0]=ds.x,s[4]=Ga.x,s[8]=Zn.x,s[1]=ds.y,s[5]=Ga.y,s[9]=Zn.y,s[2]=ds.z,s[6]=Ga.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],h=i[8],u=i[12],p=i[1],f=i[5],d=i[9],g=i[13],v=i[2],m=i[6],_=i[10],y=i[14],E=i[3],k=i[7],R=i[11],L=i[15],U=s[0],N=s[4],A=s[8],I=s[12],F=s[1],O=s[5],tt=s[9],et=s[13],X=s[2],st=s[6],yt=s[10],G=s[14],ot=s[3],Y=s[7],Q=s[11],ut=s[15];return r[0]=o*U+a*F+h*X+u*ot,r[4]=o*N+a*O+h*st+u*Y,r[8]=o*A+a*tt+h*yt+u*Q,r[12]=o*I+a*et+h*G+u*ut,r[1]=p*U+f*F+d*X+g*ot,r[5]=p*N+f*O+d*st+g*Y,r[9]=p*A+f*tt+d*yt+g*Q,r[13]=p*I+f*et+d*G+g*ut,r[2]=v*U+m*F+_*X+y*ot,r[6]=v*N+m*O+_*st+y*Y,r[10]=v*A+m*tt+_*yt+y*Q,r[14]=v*I+m*et+_*G+y*ut,r[3]=E*U+k*F+R*X+L*ot,r[7]=E*N+k*O+R*st+L*Y,r[11]=E*A+k*tt+R*yt+L*Q,r[15]=E*I+k*et+R*G+L*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],h=t[9],u=t[13],p=t[2],f=t[6],d=t[10],g=t[14],v=t[3],m=t[7],_=t[11],y=t[15],E=h*g-u*d,k=a*g-u*f,R=a*d-h*f,L=o*g-u*p,U=o*d-h*p,N=o*f-a*p;return e*(m*E-_*k+y*R)-i*(v*E-_*L+y*U)+s*(v*k-m*L+y*N)-r*(v*R-m*U+_*N)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],h=t[2],u=t[6],p=t[10];return e*(o*p-a*u)-i*(r*p-a*h)+s*(r*u-o*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],u=t[7],p=t[8],f=t[9],d=t[10],g=t[11],v=t[12],m=t[13],_=t[14],y=t[15],E=e*a-i*o,k=e*h-s*o,R=e*u-r*o,L=i*h-s*a,U=i*u-r*a,N=s*u-r*h,A=p*m-f*v,I=p*_-d*v,F=p*y-g*v,O=f*_-d*m,tt=f*y-g*m,et=d*y-g*_,X=E*et-k*tt+R*O+L*F-U*I+N*A;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let st=1/X;return t[0]=(a*et-h*tt+u*O)*st,t[1]=(s*tt-i*et-r*O)*st,t[2]=(m*N-_*U+y*L)*st,t[3]=(d*U-f*N-g*L)*st,t[4]=(h*F-o*et-u*I)*st,t[5]=(e*et-s*F+r*I)*st,t[6]=(_*R-v*N-y*k)*st,t[7]=(p*N-d*R+g*k)*st,t[8]=(o*tt-a*F+u*A)*st,t[9]=(i*F-e*tt-r*A)*st,t[10]=(v*U-m*R+y*E)*st,t[11]=(f*R-p*U-g*E)*st,t[12]=(a*I-o*O-h*A)*st,t[13]=(e*O-i*I+s*A)*st,t[14]=(m*k-v*L-_*E)*st,t[15]=(p*L-f*k+d*E)*st,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,h=t.z,u=r*o,p=r*a;return this.set(u*o+i,u*a-s*h,u*h+s*a,0,u*a+s*h,p*a+i,p*h-s*o,0,u*h-s*a,p*h+s*o,r*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,u=r+r,p=o+o,f=a+a,d=r*u,g=r*p,v=r*f,m=o*p,_=o*f,y=a*f,E=h*u,k=h*p,R=h*f,L=i.x,U=i.y,N=i.z;return s[0]=(1-(m+y))*L,s[1]=(g+R)*L,s[2]=(v-k)*L,s[3]=0,s[4]=(g-R)*U,s[5]=(1-(d+y))*U,s[6]=(_+E)*U,s[7]=0,s[8]=(v+k)*N,s[9]=(_-E)*N,s[10]=(1-(d+m))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=yr.set(s[0],s[1],s[2]).length(),a=yr.set(s[4],s[5],s[6]).length(),h=yr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),li.copy(this);let u=1/o,p=1/a,f=1/h;return li.elements[0]*=u,li.elements[1]*=u,li.elements[2]*=u,li.elements[4]*=p,li.elements[5]*=p,li.elements[6]*=p,li.elements[8]*=f,li.elements[9]*=f,li.elements[10]*=f,e.setFromRotationMatrix(li),i.x=o,i.y=a,i.z=h,this}makePerspective(t,e,i,s,r,o,a=fi,h=!1){let u=this.elements,p=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),g=(i+s)/(i-s),v,m;if(h)v=r/(o-r),m=o*r/(o-r);else if(a===fi)v=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Lo)v=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=p,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=f,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=m,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=fi,h=!1){let u=this.elements,p=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),g=-(i+s)/(i-s),v,m;if(h)v=1/(o-r),m=o/(o-r);else if(a===fi)v=-2/(o-r),m=-(o+r)/(o-r);else if(a===Lo)v=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=p,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=f,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=v,u[14]=m,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};nc.prototype.isMatrix4=!0;var Je=nc,yr=new nt,li=new Je,T_=new nt(0,0,0),R_=new nt(1,1,1),ds=new nt,Ga=new nt,Zn=new nt,Sm=new Je,wm=new Li,_s=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],h=s[1],u=s[5],p=s[9],f=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-p,g),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Sm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wm.setFromEuler(this),this.setFromQuaternion(wm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_s.DEFAULT_ORDER="XYZ";var Fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},C_=0,Am=new nt,_r=new Li,$i=new Je,Wa=new nt,bo=new nt,I_=new nt,P_=new Li,Em=new nt(1,0,0),Tm=new nt(0,1,0),Rm=new nt(0,0,1),Cm={type:"added"},L_={type:"removed"},vr={type:"childadded",child:null},mh={type:"childremoved",child:null},Nn=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new nt,e=new _s,i=new Li,s=new nt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new ve}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(Em,t)}rotateY(t){return this.rotateOnAxis(Tm,t)}rotateZ(t){return this.rotateOnAxis(Rm,t)}translateOnAxis(t,e){return Am.copy(t).applyQuaternion(this.quaternion),this.position.add(Am.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Em,t)}translateY(t){return this.translateOnAxis(Tm,t)}translateZ(t){return this.translateOnAxis(Rm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Wa.copy(t):Wa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(bo,Wa,this.up):$i.lookAt(Wa,bo,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),_r.setFromRotationMatrix($i),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cm),vr.child=t,this.dispatchEvent(vr),vr.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(L_),mh.child=t,this.dispatchEvent(mh),mh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cm),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,t,I_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,P_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let u=0,p=h.length;u<p;u++){let f=h[u];r(t.shapes,f)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,u=this.material.length;h<u;h++)a.push(r(t.materials,this.material[h]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(t.animations,h))}}if(e){let a=o(t.geometries),h=o(t.materials),u=o(t.textures),p=o(t.images),f=o(t.shapes),d=o(t.skeletons),g=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),h.length>0&&(i.materials=h),u.length>0&&(i.textures=u),p.length>0&&(i.images=p),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){let h=[];for(let u in a){let p=a[u];delete p.metadata,h.push(p)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nn.DEFAULT_UP=new nt(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},D_={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let m of t.hand.values()){let _=e.getJointPose(m,i),y=this._getHandJoint(u,m);_!==null&&(y.matrix.fromArray(_.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=_.radius),y.visible=_!==null}let p=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=p.position.distanceTo(f.position),g=.02,v=.005;u.inputState.pinching&&d>g+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&d<=g-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D_)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new sn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},C0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function gh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var me=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=i,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Le.workingColorSpace){if(t=S_(t,1),e=Ne(e,0,1),i=Ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=gh(o,r,t+1/3),this.g=gh(o,r,t),this.b=gh(o,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function i(r){r!==void 0&&parseFloat(r)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:pe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let i=C0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Le.workingToColorSpace(En.copy(this),t),Math.round(Ne(En.r*255,0,255))*65536+Math.round(Ne(En.g*255,0,255))*256+Math.round(Ne(En.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(En.copy(this),e);let i=En.r,s=En.g,r=En.b,o=Math.max(i,s,r),a=Math.min(i,s,r),h,u,p=(a+o)/2;if(a===o)h=0,u=0;else{let f=o-a;switch(u=p<=.5?f/(o+a):f/(2-o-a),o){case i:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-i)/f+2;break;case r:h=(i-s)/f+4;break}h/=6}return t.h=h,t.s=u,t.l=p,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=en){Le.workingToColorSpace(En.copy(this),t);let e=En.r,i=En.g,s=En.b;return t!==en?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(Xa);let i=uh(ps.h,Xa.h,e),s=uh(ps.s,Xa.s,e),r=uh(ps.l,Xa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new me;me.NAMES=C0;var ko=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new nt,Zi=new nt,xh=new nt,ji=new nt,br=new nt,Mr=new nt,Im=new nt,yh=new nt,_h=new nt,vh=new nt,bh=new nn,Mh=new nn,Sh=new nn,Ri=class n{constructor(t=new nt,e=new nt,i=new nt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ci.subVectors(s,e),Zi.subVectors(i,e),xh.subVectors(t,e);let o=ci.dot(ci),a=ci.dot(Zi),h=ci.dot(xh),u=Zi.dot(Zi),p=Zi.dot(xh),f=o*u-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(u*h-a*p)*d,v=(o*p-a*h)*d;return r.set(1-g-v,v,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,i,s,r,o,a,h){return this.getBarycoord(t,e,i,s,ji)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,ji.x),h.addScaledVector(o,ji.y),h.addScaledVector(a,ji.z),h)}static getInterpolatedAttribute(t,e,i,s,r,o){return bh.setScalar(0),Mh.setScalar(0),Sh.setScalar(0),bh.fromBufferAttribute(t,e),Mh.fromBufferAttribute(t,i),Sh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bh,r.x),o.addScaledVector(Mh,r.y),o.addScaledVector(Sh,r.z),o}static isFrontFacing(t,e,i,s){return ci.subVectors(i,e),Zi.subVectors(t,e),ci.cross(Zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),ci.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;br.subVectors(s,i),Mr.subVectors(r,i),yh.subVectors(t,i);let h=br.dot(yh),u=Mr.dot(yh);if(h<=0&&u<=0)return e.copy(i);_h.subVectors(t,s);let p=br.dot(_h),f=Mr.dot(_h);if(p>=0&&f<=p)return e.copy(s);let d=h*f-p*u;if(d<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(i).addScaledVector(br,o);vh.subVectors(t,r);let g=br.dot(vh),v=Mr.dot(vh);if(v>=0&&g<=v)return e.copy(r);let m=g*u-h*v;if(m<=0&&u>=0&&v<=0)return a=u/(u-v),e.copy(i).addScaledVector(Mr,a);let _=p*v-g*f;if(_<=0&&f-p>=0&&g-v>=0)return Im.subVectors(r,s),a=(f-p)/(f-p+(g-v)),e.copy(s).addScaledVector(Im,a);let y=1/(_+m+d);return o=m*y,a=d*y,e.copy(i).addScaledVector(br,o).addScaledVector(Mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vs=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qa.copy(i.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mo),Ya.subVectors(this.max,Mo),Sr.subVectors(t.a,Mo),wr.subVectors(t.b,Mo),Ar.subVectors(t.c,Mo),ms.subVectors(wr,Sr),gs.subVectors(Ar,wr),Gs.subVectors(Sr,Ar);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Gs.z,Gs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Gs.z,0,-Gs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Gs.y,Gs.x,0];return!wh(e,Sr,wr,Ar,Ya)||(e=[1,0,0,0,1,0,0,0,1],!wh(e,Sr,wr,Ar,Ya))?!1:($a.crossVectors(ms,gs),e=[$a.x,$a.y,$a.z],wh(e,Sr,wr,Ar,Ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ji=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],ui=new nt,qa=new vs,Sr=new nt,wr=new nt,Ar=new nt,ms=new nt,gs=new nt,Gs=new nt,Mo=new nt,Ya=new nt,$a=new nt,Ws=new nt;function wh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ws.fromArray(n,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),h=t.dot(Ws),u=e.dot(Ws),p=i.dot(Ws);if(Math.max(-Math.max(h,u,p),Math.min(h,u,p))>a)return!1}return!0}var ln=new nt,Za=new Ce,N_=0,rn=class extends Pi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hf,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Za.fromBufferAttribute(this,e),Za.applyMatrix3(t),this.setXY(e,Za.x,Za.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ti(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Oo=class extends rn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var zo=class extends rn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var gn=class extends rn{constructor(t,e,i){super(new Float32Array(t),e,i)}},U_=new vs,So=new nt,Ah=new nt,bs=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):U_.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;So.subVectors(t,this.center);let e=So.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(So,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(So.copy(t.center).add(Ah)),this.expandByPoint(So.copy(t.center).sub(Ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},F_=0,ei=new Je,Eh=new Nn,Er=new nt,jn=new vs,wo=new vs,mn=new nt,un=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(b_(t)?zo:Oo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ve().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,i){return ei.makeTranslation(t,e,i),this.applyMatrix4(ei),this}scale(t,e,i){return ei.makeScale(t,e,i),this.applyMatrix4(ei),this}lookAt(t){return Eh.lookAt(t),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let i=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(jn.min,wo.min),jn.expandByPoint(mn),mn.addVectors(jn.max,wo.max),jn.expandByPoint(mn)):(jn.expandByPoint(wo.min),jn.expandByPoint(wo.max))}jn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],h=this.morphTargetsRelative;for(let u=0,p=a.count;u<p;u++)mn.fromBufferAttribute(a,u),h&&(Er.fromBufferAttribute(t,u),mn.add(Er)),s=Math.max(s,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new rn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],h=[];for(let A=0;A<i.count;A++)a[A]=new nt,h[A]=new nt;let u=new nt,p=new nt,f=new nt,d=new Ce,g=new Ce,v=new Ce,m=new nt,_=new nt;function y(A,I,F){u.fromBufferAttribute(i,A),p.fromBufferAttribute(i,I),f.fromBufferAttribute(i,F),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,I),v.fromBufferAttribute(r,F),p.sub(u),f.sub(u),g.sub(d),v.sub(d);let O=1/(g.x*v.y-v.x*g.y);isFinite(O)&&(m.copy(p).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(O),_.copy(f).multiplyScalar(g.x).addScaledVector(p,-v.x).multiplyScalar(O),a[A].add(m),a[I].add(m),a[F].add(m),h[A].add(_),h[I].add(_),h[F].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let A=0,I=E.length;A<I;++A){let F=E[A],O=F.start,tt=F.count;for(let et=O,X=O+tt;et<X;et+=3)y(t.getX(et+0),t.getX(et+1),t.getX(et+2))}let k=new nt,R=new nt,L=new nt,U=new nt;function N(A){L.fromBufferAttribute(s,A),U.copy(L);let I=a[A];k.copy(I),k.sub(L.multiplyScalar(L.dot(I))).normalize(),R.crossVectors(U,I);let O=R.dot(h[A])<0?-1:1;o.setXYZW(A,k.x,k.y,k.z,O)}for(let A=0,I=E.length;A<I;++A){let F=E[A],O=F.start,tt=F.count;for(let et=O,X=O+tt;et<X;et+=3)N(t.getX(et+0)),N(t.getX(et+1)),N(t.getX(et+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new nt,r=new nt,o=new nt,a=new nt,h=new nt,u=new nt,p=new nt,f=new nt;if(t)for(let d=0,g=t.count;d<g;d+=3){let v=t.getX(d+0),m=t.getX(d+1),_=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,_),p.subVectors(o,r),f.subVectors(s,r),p.cross(f),a.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),u.fromBufferAttribute(i,_),a.add(p),h.add(p),u.add(p),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(m,h.x,h.y,h.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),p.subVectors(o,r),f.subVectors(s,r),p.cross(f),i.setXYZ(d+0,p.x,p.y,p.z),i.setXYZ(d+1,p.x,p.y,p.z),i.setXYZ(d+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,h){let u=a.array,p=a.itemSize,f=a.normalized,d=new u.constructor(h.length*p),g=0,v=0;for(let m=0,_=h.length;m<_;m++){a.isInterleavedBufferAttribute?g=h[m]*a.data.stride+a.offset:g=h[m]*p;for(let y=0;y<p;y++)d[v++]=u[g++]}return new rn(d,p,f)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let h=s[a],u=t(h,i);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let h=[],u=r[a];for(let p=0,f=u.length;p<f;p++){let d=u[p],g=t(d,i);h.push(g)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let u=i[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],p=[];for(let f=0,d=u.length;f<d;f++){let g=u[f];p.push(g.toJSON(t.data))}p.length>0&&(s[h]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let u in s){let p=s[u];this.setAttribute(u,p.clone(e))}let r=t.morphAttributes;for(let u in r){let p=[],f=r[u];for(let d=0,g=f.length;d<g;d++)p.push(f[d].clone(e));this.morphAttributes[u]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,p=o.length;u<p;u++){let f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ul=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hf,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ys()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ys()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Dn=new nt,Bo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ti(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ti(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ti(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ti(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ti(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){No("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){No("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Th=new nt,k_=new nt,O_=new ve,hi=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Th.subVectors(i,e).cross(k_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||O_.getNormalMatrix(t),s=this.coplanarPoint(Th).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},z_=0,Di=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z_++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=Gr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=qh,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=y0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_l,this.stencilZFail=_l,this.stencilZPass=_l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){pe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new hi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},di=class extends Di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Tr,Ao=new nt,Rr=new nt,Cr=new nt,Ir=new Ce,Eo=new Ce,I0=new Je,ja=new nt,To=new nt,Ja=new nt,Pm=new Ce,Rh=new Ce,Lm=new Ce,Ni=class extends Nn{constructor(t=new di){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ul(e,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new Bo(i,3,0,!1)),Tr.setAttribute("uv",new Bo(i,2,3,!1))}this.geometry=Tr,this.material=t,this.center=new Ce(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),I0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Cr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ka(ja.set(-.5,-.5,0),Cr,o,Rr,s,r),Ka(To.set(.5,-.5,0),Cr,o,Rr,s,r),Ka(Ja.set(.5,.5,0),Cr,o,Rr,s,r),Pm.set(0,0),Rh.set(1,0),Lm.set(1,1);let a=t.ray.intersectTriangle(ja,To,Ja,!1,Ao);if(a===null&&(Ka(To.set(-.5,.5,0),Cr,o,Rr,s,r),Rh.set(0,1),a=t.ray.intersectTriangle(ja,Ja,To,!1,Ao),a===null))return;let h=t.ray.origin.distanceTo(Ao);h<t.near||h>t.far||e.push({distance:h,point:Ao.clone(),uv:Ri.getInterpolation(Ao,ja,To,Ja,Pm,Rh,Lm,new Ce),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ka(n,t,e,i,s,r){Ir.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Eo.x=r*Ir.x-s*Ir.y,Eo.y=s*Ir.x+r*Ir.y):Eo.copy(Ir),n.copy(t),n.x+=Eo.x,n.y+=Eo.y,n.applyMatrix4(I0)}var Ki=new nt,Ch=new nt,Qa=new nt,tl=new nt,zr=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ch.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),tl.copy(this.origin).sub(Ch);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qa),a=tl.dot(this.direction),h=-tl.dot(Qa),u=tl.lengthSq(),p=Math.abs(1-o*o),f,d,g,v;if(p>0)if(f=o*h-a,d=o*a-h,v=r*p,f>=0)if(d>=-v)if(d<=v){let m=1/p;f*=m,d*=m,g=f*(f+o*d+2*a)+d*(o*f+d+2*h)+u}else d=r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*h)+u;else d=-r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*h)+u;else d<=-v?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-h),r),g=-f*f+d*(d+2*h)+u):d<=v?(f=0,d=Math.min(Math.max(-r,-h),r),g=d*(d+2*h)+u):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-h),r),g=-f*f+d*(d+2*h)+u);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*h)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ch).addScaledVector(Qa,d),g}intersectSphere(t,e){if(t.radius<0)return null;Ki.subVectors(t.center,this.origin);let i=Ki.dot(this.direction),s=Ki.dot(Ki)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,h=i+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,h,u=1/this.direction.x,p=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(i=(t.min.x-d.x)*u,s=(t.max.x-d.x)*u):(i=(t.max.x-d.x)*u,s=(t.min.x-d.x)*u),p>=0?(r=(t.min.y-d.y)*p,o=(t.max.y-d.y)*p):(r=(t.max.y-d.y)*p,o=(t.min.y-d.y)*p),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,h=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,h=(t.min.z-d.z)*f),i>h||a>s)||((a>i||i!==i)&&(i=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,h=a.x,u=a.y,p=a.z,f=t.x-o.x,d=t.y-o.y,g=t.z-o.z,v=e.x-o.x,m=e.y-o.y,_=e.z-o.z,y=i.x-o.x,E=i.y-o.y,k=i.z-o.z,R=Math.abs(h),L=Math.abs(u),U=Math.abs(p),N,A,I,F,O,tt,et,X,st,yt,G,ot;if(R>=L&&R>=U?(I=h,tt=f,st=v,ot=y,h>=0?(N=u,A=p,F=d,O=g,et=m,X=_,yt=E,G=k):(N=p,A=u,F=g,O=d,et=_,X=m,yt=k,G=E)):L>=U?(I=u,tt=d,st=m,ot=E,u>=0?(N=p,A=h,F=g,O=f,et=_,X=v,yt=k,G=y):(N=h,A=p,F=f,O=g,et=v,X=_,yt=y,G=k)):(I=p,tt=g,st=_,ot=k,p>=0?(N=h,A=u,F=f,O=d,et=v,X=m,yt=y,G=E):(N=u,A=h,F=d,O=f,et=m,X=v,yt=E,G=y)),I===0)return null;let Y=N/I,Q=A/I,ut=1/I,Tt=F-Y*tt,Dt=O-Q*tt,ce=et-Y*st,Wt=X-Q*st,te=yt-Y*ot,K=G-Q*ot,Z=te*Wt-K*ce,ht=Tt*K-Dt*te,At=ce*Dt-Wt*Tt;if(s){if(Z<0||ht<0||At<0)return null}else if((Z<0||ht<0||At<0)&&(Z>0||ht>0||At>0))return null;let pt=Z+ht+At;if(pt===0)return null;let Ht=ut*(Z*tt+ht*st+At*ot);return(pt>0?Ht<0:Ht>0)?null:this.at(Ht/pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yn=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dm=new Je,Xs=new zr,el=new bs,Nm=new nt,nl=new nt,il=new nt,sl=new nt,Ih=new nt,rl=new nt,Um=new nt,ol=new nt,Ue=class extends Nn{constructor(t=new un,e=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){rl.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let p=a[h],f=r[h];p!==0&&(Ih.fromBufferAttribute(f,t),o?rl.addScaledVector(Ih,p):rl.addScaledVector(Ih.sub(e),p))}e.add(rl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(r),Xs.copy(t.ray).recast(t.near),!(el.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(el,Nm)===null||Xs.origin.distanceToSquared(Nm)>(t.far-t.near)**2))&&(Dm.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(Dm),!(i.boundingBox!==null&&Xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,u=r.attributes.uv,p=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,m=d.length;v<m;v++){let _=d[v],y=o[_.materialIndex],E=Math.max(_.start,g.start),k=Math.min(a.count,Math.min(_.start+_.count,g.start+g.count));for(let R=E,L=k;R<L;R+=3){let U=a.getX(R),N=a.getX(R+1),A=a.getX(R+2);s=al(this,y,t,i,u,p,f,U,N,A),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let v=Math.max(0,g.start),m=Math.min(a.count,g.start+g.count);for(let _=v,y=m;_<y;_+=3){let E=a.getX(_),k=a.getX(_+1),R=a.getX(_+2);s=al(this,o,t,i,u,p,f,E,k,R),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let v=0,m=d.length;v<m;v++){let _=d[v],y=o[_.materialIndex],E=Math.max(_.start,g.start),k=Math.min(h.count,Math.min(_.start+_.count,g.start+g.count));for(let R=E,L=k;R<L;R+=3){let U=R,N=R+1,A=R+2;s=al(this,y,t,i,u,p,f,U,N,A),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let v=Math.max(0,g.start),m=Math.min(h.count,g.start+g.count);for(let _=v,y=m;_<y;_+=3){let E=_,k=_+1,R=_+2;s=al(this,o,t,i,u,p,f,E,k,R),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function B_(n,t,e,i,s,r,o,a){let h;if(t.side===Fn?h=i.intersectTriangle(o,r,s,!0,a):h=i.intersectTriangle(s,r,o,t.side===Rs,a),h===null)return null;ol.copy(a),ol.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo(ol);return u<e.near||u>e.far?null:{distance:u,point:ol.clone(),object:n}}function al(n,t,e,i,s,r,o,a,h,u){n.getVertexPosition(a,nl),n.getVertexPosition(h,il),n.getVertexPosition(u,sl);let p=B_(n,t,e,i,nl,il,sl,Um);if(p){let f=new nt;Ri.getBarycoord(Um,nl,il,sl,f),s&&(p.uv=Ri.getInterpolatedAttribute(s,a,h,u,f,new Ce)),r&&(p.uv1=Ri.getInterpolatedAttribute(r,a,h,u,f,new Ce)),o&&(p.normal=Ri.getInterpolatedAttribute(o,a,h,u,f,new nt),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let d={a,b:h,c:u,normal:new nt,materialIndex:0};Ri.getNormal(nl,il,sl,d.normal),p.face=d,p.barycoord=f}return p}var Fl=class extends Sn{constructor(t=null,e=1,i=1,s,r,o,a,h,u=xn,p=xn,f,d){super(null,o,a,h,u,p,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qs=new bs,V_=new Ce(.5,.5),ll=new nt,Vo=class{constructor(t=new hi,e=new hi,i=new hi,s=new hi,r=new hi,o=new hi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=fi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],h=r[2],u=r[3],p=r[4],f=r[5],d=r[6],g=r[7],v=r[8],m=r[9],_=r[10],y=r[11],E=r[12],k=r[13],R=r[14],L=r[15];if(s[0].setComponents(u-o,g-p,y-v,L-E).normalize(),s[1].setComponents(u+o,g+p,y+v,L+E).normalize(),s[2].setComponents(u+a,g+f,y+m,L+k).normalize(),s[3].setComponents(u-a,g-f,y-m,L-k).normalize(),i)s[4].setComponents(h,d,_,R).normalize(),s[5].setComponents(u-h,g-d,y-_,L-R).normalize();else if(s[4].setComponents(u-h,g-d,y-_,L-R).normalize(),e===fi)s[5].setComponents(u+h,g+d,y+_,L+R).normalize();else if(e===Lo)s[5].setComponents(h,d,_,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){qs.center.set(0,0,0);let e=V_.distanceTo(t.center);return qs.radius=.7071067811865476+e,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ms=class extends Di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},kl=new nt,Ol=new nt,Fm=new Je,Ro=new zr,cl=new bs,Ph=new nt,km=new nt,zl=class extends Nn{constructor(t=new un,e=new Ms){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)kl.fromBufferAttribute(e,s-1),Ol.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=kl.distanceTo(Ol);t.setAttribute("lineDistance",new gn(i,1))}else pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,t.ray.intersectsSphere(cl)===!1)return;Fm.copy(s).invert(),Ro.copy(t.ray).applyMatrix4(Fm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=this.isLineSegments?2:1,p=i.index,d=i.attributes.position;if(p!==null){let g=Math.max(0,o.start),v=Math.min(p.count,o.start+o.count);for(let m=g,_=v-1;m<_;m+=u){let y=p.getX(m),E=p.getX(m+1),k=ul(this,t,Ro,h,y,E,m);k&&e.push(k)}if(this.isLineLoop){let m=p.getX(v-1),_=p.getX(g),y=ul(this,t,Ro,h,m,_,v-1);y&&e.push(y)}}else{let g=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let m=g,_=v-1;m<_;m+=u){let y=ul(this,t,Ro,h,m,m+1,m);y&&e.push(y)}if(this.isLineLoop){let m=ul(this,t,Ro,h,v-1,g,v-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ul(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(kl.fromBufferAttribute(a,s),Ol.fromBufferAttribute(a,r),e.distanceSqToSegment(kl,Ol,Ph,km)>i)return;Ph.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(Ph);if(!(u<t.near||u>t.far))return{distance:u,point:km.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Om=new nt,zm=new nt,Ss=class extends zl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Om.fromBufferAttribute(e,s),zm.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Om.distanceTo(zm);t.setAttribute("lineDistance",new gn(i,1))}else pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Br=class extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bm=new Je,Oh=new zr,hl=new bs,fl=new nt,Ho=class extends Nn{constructor(t=new un,e=new Br){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hl.copy(i.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,t.ray.intersectsSphere(hl)===!1)return;Bm.copy(s).invert(),Oh.copy(t.ray).applyMatrix4(Bm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,m=g;v<m;v++){let _=u.getX(v);fl.fromBufferAttribute(f,_),Vm(fl,_,h,s,t,e,this)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g;v<m;v++)fl.fromBufferAttribute(f,v),Vm(fl,v,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vm(n,t,e,i,s,r,o){let a=Oh.distanceSqToPoint(n);if(a<e){let h=new nt;Oh.closestPointToPoint(n,h),h.applyMatrix4(i);let u=s.ray.origin.distanceTo(h);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Go=class extends Sn{constructor(t=[],e=Cs,i,s,r,o,a,h,u,p){super(t,e,i,s,r,o,a,h,u,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Un=class extends Sn{constructor(t,e,i,s,r,o,a,h,u){super(t,e,i,s,r,o,a,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ws=class extends Sn{constructor(t,e,i=mi,s,r,o,a=xn,h=xn,u,p=Ii,f=1){if(p!==Ii&&p!==Ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,h,p,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Bl=class extends ws{constructor(t,e=mi,i=Cs,s,r,o=xn,a=xn,h,u=Ii){let p={width:t,height:t,depth:1},f=[p,p,p,p,p,p];super(t,t,e,i,s,r,o,a,h,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wo=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xe=class n extends un{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],u=[],p=[],f=[],d=0,g=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,s,o,2),v("x","z","y",1,-1,t,i,-e,s,o,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new gn(u,3)),this.setAttribute("normal",new gn(p,3)),this.setAttribute("uv",new gn(f,2));function v(m,_,y,E,k,R,L,U,N,A,I){let F=R/N,O=L/A,tt=R/2,et=L/2,X=U/2,st=N+1,yt=A+1,G=0,ot=0,Y=new nt;for(let Q=0;Q<yt;Q++){let ut=Q*O-et;for(let Tt=0;Tt<st;Tt++){let Dt=Tt*F-tt;Y[m]=Dt*E,Y[_]=ut*k,Y[y]=X,u.push(Y.x,Y.y,Y.z),Y[m]=0,Y[_]=0,Y[y]=U>0?1:-1,p.push(Y.x,Y.y,Y.z),f.push(Tt/N),f.push(1-Q/A),G+=1}}for(let Q=0;Q<A;Q++)for(let ut=0;ut<N;ut++){let Tt=d+ut+st*Q,Dt=d+ut+st*(Q+1),ce=d+(ut+1)+st*(Q+1),Wt=d+(ut+1)+st*Q;h.push(Tt,Dt,Wt),h.push(Dt,ce,Wt),ot+=6}a.addGroup(g,ot,I),g+=ot,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var dl=new nt,pl=new nt,Lh=new nt,ml=new Ri,Vr=class extends un{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(vl*e),o=t.getIndex(),a=t.getAttribute("position"),h=o?o.count:a.count,u=[0,0,0],p=["a","b","c"],f=new Array(3),d={},g=[];for(let v=0;v<h;v+=3){o?(u[0]=o.getX(v),u[1]=o.getX(v+1),u[2]=o.getX(v+2)):(u[0]=v,u[1]=v+1,u[2]=v+2);let{a:m,b:_,c:y}=ml;if(m.fromBufferAttribute(a,u[0]),_.fromBufferAttribute(a,u[1]),y.fromBufferAttribute(a,u[2]),ml.getNormal(Lh),f[0]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[1]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,f[2]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let E=0;E<3;E++){let k=(E+1)%3,R=f[E],L=f[k],U=ml[p[E]],N=ml[p[k]],A=`${R}_${L}`,I=`${L}_${R}`;I in d&&d[I]?(Lh.dot(d[I].normal)<=r&&(g.push(U.x,U.y,U.z),g.push(N.x,N.y,N.z)),d[I]=null):A in d||(d[A]={index0:u[E],index1:u[k],normal:Lh.clone()})}}for(let v in d)if(d[v]){let{index0:m,index1:_}=d[v];dl.fromBufferAttribute(a,m),pl.fromBufferAttribute(a,_),g.push(dl.x,dl.y,dl.z),g.push(pl.x,pl.y,pl.z)}this.setAttribute("position",new gn(g,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Xo=class n extends un{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),h=Math.floor(s),u=a+1,p=h+1,f=t/a,d=e/h,g=[],v=[],m=[],_=[];for(let y=0;y<p;y++){let E=y*d-o;for(let k=0;k<u;k++){let R=k*f-r;v.push(R,-E,0),m.push(0,0,1),_.push(k/a),_.push(1-y/h)}}for(let y=0;y<h;y++)for(let E=0;E<a;E++){let k=E+u*y,R=E+u*(y+1),L=E+1+u*(y+1),U=E+1+u*y;g.push(k,R,U),g.push(R,L,U)}this.setIndex(g),this.setAttribute("position",new gn(v,3)),this.setAttribute("normal",new gn(m,3)),this.setAttribute("uv",new gn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var qo=class n extends un{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(o+a,Math.PI),u=0,p=[],f=new nt,d=new nt,g=[],v=[],m=[],_=[];for(let y=0;y<=i;y++){let E=[],k=y/i,R=o+k*a,L=t*Math.cos(R),U=Math.sqrt(t*t-L*L),N=0;y===0&&o===0?N=.5/e:y===i&&h===Math.PI&&(N=-.5/e);for(let A=0;A<=e;A++){let I=A/e,F=s+I*r;f.x=-U*Math.cos(F),f.y=L,f.z=U*Math.sin(F),v.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),_.push(I+N,1-k),E.push(u++)}p.push(E)}for(let y=0;y<i;y++)for(let E=0;E<e;E++){let k=p[y][E+1],R=p[y][E],L=p[y+1][E],U=p[y+1][E+1];(y!==0||o>0)&&g.push(k,R,U),(y!==i-1||h<Math.PI)&&g.push(R,L,U)}this.setIndex(g),this.setAttribute("position",new gn(v,3)),this.setAttribute("normal",new gn(m,3)),this.setAttribute("uv",new gn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function js(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Hm(s))s.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Hm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Cn(n){let t={};for(let e=0;e<n.length;e++){let i=js(n[e]);for(let s in i)t[s]=i[s]}return t}function Hm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function H_(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function df(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var P0={clone:js,merge:Cn},G_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G_,this.fragmentShader=W_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=H_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new me().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new nn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ve().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Je().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vl=class extends Rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Hl=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=g0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gl=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Dh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var As=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wl=class extends As{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fh:r=t,a=2*e-i;break;case kh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Fh:o=t,h=2*i-e;break;case kh:o=1,h=i+s[1]-s[0];break;default:o=t-1,h=e}let u=(i-e)*.5,p=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(h-i),this._offsetPrev=r*p,this._offsetNext=o*p}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,u=h-a,p=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,v=(i-e)/(s-e),m=v*v,_=m*v,y=-d*_+2*d*m-d*v,E=(1+d)*_+(-1.5-2*d)*m+(-.5+d)*v+1,k=(-1-g)*_+(1.5+g)*m+.5*v,R=g*_-g*m;for(let L=0;L!==a;++L)r[L]=y*o[p+L]+E*o[u+L]+k*o[h+L]+R*o[f+L];return r}},Xl=class extends As{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,u=h-a,p=(i-e)/(s-e),f=1-p;for(let d=0;d!==a;++d)r[d]=o[u+d]*f+o[h+d]*p;return r}},ql=class extends As{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yl=class extends As{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,u=h-a,p=this.inTangents,f=this.outTangents;if(!p||!f){let v=(i-e)/(s-e),m=1-v;for(let _=0;_!==a;++_)r[_]=o[u+_]*m+o[h+_]*v;return r}let d=a*2,g=t-1;for(let v=0;v!==a;++v){let m=o[u+v],_=o[h+v],y=g*d+v*2,E=f[y],k=f[y+1],R=t*d+v*2,L=p[R],U=p[R+1],N=q_(i,e,E,L,s);r[v]=L0(N,m,k,U,_)}return r}};function L0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function X_(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function q_(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=L0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let h=X_(r,t,e,i,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-a/h))}return r}var Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Dh(t.settings)&&(i.settings={inTangents:Pr(t.settings.inTangents,Array),outTangents:Pr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Co:e=this.InterpolantFactoryMethodDiscrete;break;case Il:e=this.InterpolantFactoryMethodLinear;break;case yl:e=this.InterpolantFactoryMethodSmooth;break;case Nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return pe("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return Il;case this.InterpolantFactoryMethodSmooth:return yl;case this.InterpolantFactoryMethodBezier:return Nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Dh(this.settings)&&(Gm(this.settings.inTangents,t),Gm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ge("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ge("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let h=i[a];if(typeof h=="number"&&isNaN(h)){ge("KeyframeTrack: Time is not a valid number.",this,a,h),t=!1;break}if(o!==null&&o>h){ge("KeyframeTrack: Out of order keys.",this,a,h,o),t=!1;break}o=h}if(s!==void 0&&M_(s))for(let a=0,h=s.length;a!==h;++a){let u=s[a];if(isNaN(u)){ge("KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===yl,r=t.length-1,o=1;for(let a=1;a<r;++a){let h=!1,u=t[a],p=t[a+1];if(u!==p&&(a!==1||u!==t[0]))if(s)h=!0;else{let f=a*i,d=f-i,g=f+i;for(let v=0;v!==i;++v){let m=e[f+v];if(m!==e[d+v]||m!==e[g+v]){h=!0;break}}}if(h){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let g=0;g!==i;++g)e[d+g]=e[f+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,h=o*i,u=0;u!==i;++u)e[h+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Dh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Il;var Es=class extends Jn{constructor(t,e,i){super(t,e,i)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Co;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};$l.prototype.ValueTypeName="color";var Zl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Zl.prototype.ValueTypeName="number";var jl=class extends As{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(i-e)/(s-e),u=t*a;for(let p=u+a;u!==p;u+=4)Li.slerpFlat(r,0,o,u-a,o,u,h);return r}},Yo=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Jn{constructor(t,e,i){super(t,e,i)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Co;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Jl.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(p){a++,r===!1&&s.onStart!==void 0&&s.onStart(p,o,a),r=!0},this.itemEnd=function(p){o++,s.onProgress!==void 0&&s.onProgress(p,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,f){return u.push(p,f),this},this.removeHandler=function(p){let f=u.indexOf(p);return f!==-1&&u.splice(f,2),this},this.getHandler=function(p){for(let f=0,d=u.length;f<d;f+=2){let g=u[f],v=u[f+1];if(g.global&&(g.lastIndex=0),g.test(p))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},D0=new Kl,Ql=class{constructor(t){this.manager=t!==void 0?t:D0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var gl=new nt,xl=new Li,Ei=new nt,$o=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gl,xl,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(gl,xl,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new nt,Wm=new Ce,Xm=new Ce,Tn=class extends $o{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pl*2*Math.atan(Math.tan(vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,Wm,Xm),e.subVectors(Xm,Wm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*i/u,s*=o.width/h,i*=o.height/u}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Zo=class extends $o{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=p*this.view.offsetY,h=a-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Lr=-90,Dr=1,tc=class extends Nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Lr,Dr,t,e);s.layers=this.layers,this.add(s);let r=new Tn(Lr,Dr,t,e);r.layers=this.layers,this.add(r);let o=new Tn(Lr,Dr,t,e);o.layers=this.layers,this.add(o);let a=new Tn(Lr,Dr,t,e);a.layers=this.layers,this.add(a);let h=new Tn(Lr,Dr,t,e);h.layers=this.layers,this.add(h);let u=new Tn(Lr,Dr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,h]=e;for(let u of e)this.remove(u);if(t===fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,u,p]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(f,d,g),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},ec=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var pf="\\[\\]\\.:\\/",Y_=new RegExp("["+pf+"]","g"),mf="[^"+pf+"]",$_="[^"+pf.replace("\\.","")+"]",Z_=/((?:WC+[\/:])*)/.source.replace("WC",mf),j_=/(WCOD+)?/.source.replace("WCOD",$_),J_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mf),K_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mf),Q_=new RegExp("^"+Z_+j_+J_+K_+"$"),tv=["material","materials","bones","map"],zh=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Y_,"")}static parseTrackName(t){let e=Q_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);tv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let h=i(a.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=e.objectIndex;switch(i){case"materials":if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===u){u=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=e.nodeName;ge("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=zh;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jw=new Float32Array(1);var bf=class bf{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};bf.prototype.isMatrix2=!0;var Bh=bf;function gf(n,t,e,i){let s=ev(i);switch(e){case af:return n*t;case cf:return n*t/s.components*s.byteLength;case cc:return n*t/s.components*s.byteLength;case Ls:return n*t*2/s.components*s.byteLength;case uc:return n*t*2/s.components*s.byteLength;case lf:return n*t*3/s.components*s.byteLength;case ii:return n*t*4/s.components*s.byteLength;case hc:return n*t*4/s.components*s.byteLength;case Qo:case ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dc:case mc:return Math.max(n,16)*Math.max(t,8)/4;case fc:case pc:return Math.max(n,8)*Math.max(t,8)/2;case gc:case xc:case _c:case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yc:case ia:case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case wc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fc:case kc:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zc:case Bc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case sa:case Vc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ev(n){switch(n){case Kn:case nf:return{byteLength:1,components:1};case Wr:case sf:case xi:return{byteLength:2,components:1};case ac:case lc:return{byteLength:2,components:4};case mi:case oc:case gi:return{byteLength:4,components:1};case rf:case of:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function eg(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function iv(n){let t=new WeakMap;function e(a,h){let u=a.array,p=a.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(h,d),n.bufferData(h,u,p),a.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,h,u){let p=h.array,f=h.updateRanges;if(n.bindBuffer(u,a),f.length===0)n.bufferSubData(u,0,p);else{f.sort((g,v)=>g.start-v.start);let d=0;for(let g=1;g<f.length;g++){let v=f[d],m=f[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let g=0,v=f.length;g<v;g++){let m=f[g];n.bufferSubData(u,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=t.get(a);h&&(n.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=t.get(a);if(u===void 0)t.set(a,e(a,h));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,h),u.version=a.version}}return{get:s,remove:r,update:o}}var sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rv=`#ifdef USE_ALPHAHASH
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
#endif`,ov=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,av=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uv=`#ifdef USE_AOMAP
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
#endif`,hv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fv=`#ifdef USE_BATCHING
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
#endif`,dv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xv=`#ifdef USE_IRIDESCENCE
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
#endif`,yv=`#ifdef USE_BUMPMAP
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
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tv=`#define PI 3.141592653589793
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
} // validated`,Rv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cv=`vec3 transformedNormal = objectNormal;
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
#endif`,Iv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fv=`#ifdef USE_ENVMAP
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
#endif`,kv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ov=`#ifdef USE_ENVMAP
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
#endif`,zv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bv=`#ifdef USE_ENVMAP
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
#endif`,Vv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xv=`#ifdef USE_GRADIENTMAP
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
}`,qv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jv=`#ifdef USE_ENVMAP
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
#endif`,Jv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eb=`PhysicalMaterial material;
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
#endif`,nb=`uniform sampler2D dfgLUT;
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
}`,ib=`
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
#endif`,sb=`#if defined( RE_IndirectDiffuse )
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
#endif`,rb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ob=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ub=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,db=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pb=`#if defined( USE_POINTS_UV )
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
#endif`,mb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_b=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vb=`#ifdef USE_MORPHTARGETS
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
#endif`,bb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tb=`#ifdef USE_NORMALMAP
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
#endif`,Rb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ib=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Db=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ub=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ob=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gb=`float getShadowMask() {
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
}`,Wb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xb=`#ifdef USE_SKINNING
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
#endif`,qb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yb=`#ifdef USE_SKINNING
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
#endif`,$b=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kb=`#ifdef USE_TRANSMISSION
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
#endif`,Qb=`#ifdef USE_TRANSMISSION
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
#endif`,tM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rM=`uniform sampler2D t2D;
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
}`,oM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uM=`#include <common>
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
}`,hM=`#if DEPTH_PACKING == 3200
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
}`,fM=`#define DISTANCE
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
}`,dM=`#define DISTANCE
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
}`,pM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gM=`uniform float scale;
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
}`,xM=`uniform vec3 diffuse;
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
}`,yM=`#include <common>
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
}`,_M=`uniform vec3 diffuse;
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
}`,vM=`#define LAMBERT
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
}`,bM=`#define LAMBERT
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
}`,MM=`#define MATCAP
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
}`,SM=`#define MATCAP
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
}`,wM=`#define NORMAL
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
}`,AM=`#define NORMAL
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
}`,EM=`#define PHONG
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
}`,TM=`#define PHONG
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
}`,RM=`#define STANDARD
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
}`,CM=`#define STANDARD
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
}`,IM=`#define TOON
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
}`,PM=`#define TOON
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
}`,LM=`uniform float size;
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
}`,DM=`uniform vec3 diffuse;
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
}`,NM=`#include <common>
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
}`,UM=`uniform vec3 color;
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
}`,FM=`uniform float rotation;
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
}`,kM=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:sv,alphahash_pars_fragment:rv,alphamap_fragment:ov,alphamap_pars_fragment:av,alphatest_fragment:lv,alphatest_pars_fragment:cv,aomap_fragment:uv,aomap_pars_fragment:hv,batching_pars_vertex:fv,batching_vertex:dv,begin_vertex:pv,beginnormal_vertex:mv,bsdfs:gv,iridescence_fragment:xv,bumpmap_pars_fragment:yv,clipping_planes_fragment:_v,clipping_planes_pars_fragment:vv,clipping_planes_pars_vertex:bv,clipping_planes_vertex:Mv,color_fragment:Sv,color_pars_fragment:wv,color_pars_vertex:Av,color_vertex:Ev,common:Tv,cube_uv_reflection_fragment:Rv,defaultnormal_vertex:Cv,displacementmap_pars_vertex:Iv,displacementmap_vertex:Pv,emissivemap_fragment:Lv,emissivemap_pars_fragment:Dv,colorspace_fragment:Nv,colorspace_pars_fragment:Uv,envmap_fragment:Fv,envmap_common_pars_fragment:kv,envmap_pars_fragment:Ov,envmap_pars_vertex:zv,envmap_physical_pars_fragment:jv,envmap_vertex:Bv,fog_vertex:Vv,fog_pars_vertex:Hv,fog_fragment:Gv,fog_pars_fragment:Wv,gradientmap_pars_fragment:Xv,lightmap_pars_fragment:qv,lights_lambert_fragment:Yv,lights_lambert_pars_fragment:$v,lights_pars_begin:Zv,lights_toon_fragment:Jv,lights_toon_pars_fragment:Kv,lights_phong_fragment:Qv,lights_phong_pars_fragment:tb,lights_physical_fragment:eb,lights_physical_pars_fragment:nb,lights_fragment_begin:ib,lights_fragment_maps:sb,lights_fragment_end:rb,lightprobes_pars_fragment:ob,logdepthbuf_fragment:ab,logdepthbuf_pars_fragment:lb,logdepthbuf_pars_vertex:cb,logdepthbuf_vertex:ub,map_fragment:hb,map_pars_fragment:fb,map_particle_fragment:db,map_particle_pars_fragment:pb,metalnessmap_fragment:mb,metalnessmap_pars_fragment:gb,morphinstance_vertex:xb,morphcolor_vertex:yb,morphnormal_vertex:_b,morphtarget_pars_vertex:vb,morphtarget_vertex:bb,normal_fragment_begin:Mb,normal_fragment_maps:Sb,normal_pars_fragment:wb,normal_pars_vertex:Ab,normal_vertex:Eb,normalmap_pars_fragment:Tb,clearcoat_normal_fragment_begin:Rb,clearcoat_normal_fragment_maps:Cb,clearcoat_pars_fragment:Ib,iridescence_pars_fragment:Pb,opaque_fragment:Lb,packing:Db,premultiplied_alpha_fragment:Nb,project_vertex:Ub,dithering_fragment:Fb,dithering_pars_fragment:kb,roughnessmap_fragment:Ob,roughnessmap_pars_fragment:zb,shadowmap_pars_fragment:Bb,shadowmap_pars_vertex:Vb,shadowmap_vertex:Hb,shadowmask_pars_fragment:Gb,skinbase_vertex:Wb,skinning_pars_vertex:Xb,skinning_vertex:qb,skinnormal_vertex:Yb,specularmap_fragment:$b,specularmap_pars_fragment:Zb,tonemapping_fragment:jb,tonemapping_pars_fragment:Jb,transmission_fragment:Kb,transmission_pars_fragment:Qb,uv_pars_fragment:tM,uv_pars_vertex:eM,uv_vertex:nM,worldpos_vertex:iM,background_vert:sM,background_frag:rM,backgroundCube_vert:oM,backgroundCube_frag:aM,cube_vert:lM,cube_frag:cM,depth_vert:uM,depth_frag:hM,distance_vert:fM,distance_frag:dM,equirect_vert:pM,equirect_frag:mM,linedashed_vert:gM,linedashed_frag:xM,meshbasic_vert:yM,meshbasic_frag:_M,meshlambert_vert:vM,meshlambert_frag:bM,meshmatcap_vert:MM,meshmatcap_frag:SM,meshnormal_vert:wM,meshnormal_frag:AM,meshphong_vert:EM,meshphong_frag:TM,meshphysical_vert:RM,meshphysical_frag:CM,meshtoon_vert:IM,meshtoon_frag:PM,points_vert:LM,points_frag:DM,shadow_vert:NM,shadow_frag:UM,sprite_vert:FM,sprite_frag:kM},Zt={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new nt},probesMax:{value:new nt},probesResolution:{value:new nt}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},ki={basic:{uniforms:Cn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Cn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Cn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Cn([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Cn([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new me(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Cn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Cn([Zt.points,Zt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Cn([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Cn([Zt.common,Zt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Cn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Cn([Zt.sprite,Zt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:Cn([Zt.common,Zt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:Cn([Zt.lights,Zt.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};ki.physical={uniforms:Cn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var Wc={r:0,b:0,g:0},OM=new Je,ng=new ve;ng.set(-1,0,0,0,1,0,0,0,1);function zM(n,t,e,i,s,r){let o=new me(0),a=s===!0?0:1,h,u,p=null,f=0,d=null;function g(E){let k=E.isScene===!0?E.background:null;if(k&&k.isTexture){let R=E.backgroundBlurriness>0;k=t.get(k,R)}return k}function v(E){let k=!1,R=g(E);R===null?_(o,a):R&&R.isColor&&(_(R,1),k=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?e.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||k)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,k){let R=g(k);R&&(R.isCubeTexture||R.mapping===Jo)?(u===void 0&&(u=new Ue(new Xe(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:js(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,U,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=R,u.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(OM.makeRotationFromEuler(k.backgroundRotation)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(ng),u.material.toneMapped=Le.getTransfer(R.colorSpace)!==He,(p!==R||f!==R.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,p=R,f=R.version,d=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(h===void 0&&(h=new Ue(new Xo(2,2),new Rn({name:"BackgroundMaterial",uniforms:js(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=R,h.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,h.material.toneMapped=Le.getTransfer(R.colorSpace)!==He,R.matrixAutoUpdate===!0&&R.updateMatrix(),h.material.uniforms.uvTransform.value.copy(R.matrix),(p!==R||f!==R.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,p=R,f=R.version,d=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null))}function _(E,k){E.getRGB(Wc,df(n)),e.buffers.color.setClear(Wc.r,Wc.g,Wc.b,k,r)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,k=1){o.set(E),a=k,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,_(o,a)},render:v,addToRenderList:m,dispose:y}}function BM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(O,tt,et,X,st){let yt=!1,G=f(O,X,et,tt);r!==G&&(r=G,u(r.object)),yt=g(O,X,et,st),yt&&v(O,X,et,st),st!==null&&t.update(st,n.ELEMENT_ARRAY_BUFFER),(yt||o)&&(o=!1,R(O,tt,et,X),st!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(st).buffer))}function h(){return n.createVertexArray()}function u(O){return n.bindVertexArray(O)}function p(O){return n.deleteVertexArray(O)}function f(O,tt,et,X){let st=X.wireframe===!0,yt=i[tt.id];yt===void 0&&(yt={},i[tt.id]=yt);let G=O.isInstancedMesh===!0?O.id:0,ot=yt[G];ot===void 0&&(ot={},yt[G]=ot);let Y=ot[et.id];Y===void 0&&(Y={},ot[et.id]=Y);let Q=Y[st];return Q===void 0&&(Q=d(h()),Y[st]=Q),Q}function d(O){let tt=[],et=[],X=[];for(let st=0;st<e;st++)tt[st]=0,et[st]=0,X[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:tt,enabledAttributes:et,attributeDivisors:X,object:O,attributes:{},index:null}}function g(O,tt,et,X){let st=r.attributes,yt=tt.attributes,G=0,ot=et.getAttributes();for(let Y in ot)if(ot[Y].location>=0){let ut=st[Y],Tt=yt[Y];if(Tt===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(Tt=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(Tt=O.instanceColor)),ut===void 0||ut.attribute!==Tt||Tt&&ut.data!==Tt.data)return!0;G++}return r.attributesNum!==G||r.index!==X}function v(O,tt,et,X){let st={},yt=tt.attributes,G=0,ot=et.getAttributes();for(let Y in ot)if(ot[Y].location>=0){let ut=yt[Y];ut===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(ut=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(ut=O.instanceColor));let Tt={};Tt.attribute=ut,ut&&ut.data&&(Tt.data=ut.data),st[Y]=Tt,G++}r.attributes=st,r.attributesNum=G,r.index=X}function m(){let O=r.newAttributes;for(let tt=0,et=O.length;tt<et;tt++)O[tt]=0}function _(O){y(O,0)}function y(O,tt){let et=r.newAttributes,X=r.enabledAttributes,st=r.attributeDivisors;et[O]=1,X[O]===0&&(n.enableVertexAttribArray(O),X[O]=1),st[O]!==tt&&(n.vertexAttribDivisor(O,tt),st[O]=tt)}function E(){let O=r.newAttributes,tt=r.enabledAttributes;for(let et=0,X=tt.length;et<X;et++)tt[et]!==O[et]&&(n.disableVertexAttribArray(et),tt[et]=0)}function k(O,tt,et,X,st,yt,G){G===!0?n.vertexAttribIPointer(O,tt,et,st,yt):n.vertexAttribPointer(O,tt,et,X,st,yt)}function R(O,tt,et,X){m();let st=X.attributes,yt=et.getAttributes(),G=tt.defaultAttributeValues;for(let ot in yt){let Y=yt[ot];if(Y.location>=0){let Q=st[ot];if(Q===void 0&&(ot==="instanceMatrix"&&O.instanceMatrix&&(Q=O.instanceMatrix),ot==="instanceColor"&&O.instanceColor&&(Q=O.instanceColor)),Q!==void 0){let ut=Q.normalized,Tt=Q.itemSize,Dt=t.get(Q);if(Dt===void 0)continue;let ce=Dt.buffer,Wt=Dt.type,te=Dt.bytesPerElement,K=Wt===n.INT||Wt===n.UNSIGNED_INT||Q.gpuType===oc;if(Q.isInterleavedBufferAttribute){let Z=Q.data,ht=Z.stride,At=Q.offset;if(Z.isInstancedInterleavedBuffer){for(let pt=0;pt<Y.locationSize;pt++)y(Y.location+pt,Z.meshPerAttribute);O.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let pt=0;pt<Y.locationSize;pt++)_(Y.location+pt);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let pt=0;pt<Y.locationSize;pt++)k(Y.location+pt,Tt/Y.locationSize,Wt,ut,ht*te,(At+Tt/Y.locationSize*pt)*te,K)}else{if(Q.isInstancedBufferAttribute){for(let Z=0;Z<Y.locationSize;Z++)y(Y.location+Z,Q.meshPerAttribute);O.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Z=0;Z<Y.locationSize;Z++)_(Y.location+Z);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let Z=0;Z<Y.locationSize;Z++)k(Y.location+Z,Tt/Y.locationSize,Wt,ut,Tt*te,Tt/Y.locationSize*Z*te,K)}}else if(G!==void 0){let ut=G[ot];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(Y.location,ut);break;case 3:n.vertexAttrib3fv(Y.location,ut);break;case 4:n.vertexAttrib4fv(Y.location,ut);break;default:n.vertexAttrib1fv(Y.location,ut)}}}}E()}function L(){I();for(let O in i){let tt=i[O];for(let et in tt){let X=tt[et];for(let st in X){let yt=X[st];for(let G in yt)p(yt[G].object),delete yt[G];delete X[st]}}delete i[O]}}function U(O){if(i[O.id]===void 0)return;let tt=i[O.id];for(let et in tt){let X=tt[et];for(let st in X){let yt=X[st];for(let G in yt)p(yt[G].object),delete yt[G];delete X[st]}}delete i[O.id]}function N(O){for(let tt in i){let et=i[tt];for(let X in et){let st=et[X];if(st[O.id]===void 0)continue;let yt=st[O.id];for(let G in yt)p(yt[G].object),delete yt[G];delete st[O.id]}}}function A(O){for(let tt in i){let et=i[tt],X=O.isInstancedMesh===!0?O.id:0,st=et[X];if(st!==void 0){for(let yt in st){let G=st[yt];for(let ot in G)p(G[ot].object),delete G[ot];delete st[yt]}delete et[X],Object.keys(et).length===0&&delete i[tt]}}}function I(){F(),o=!0,r!==s&&(r=s,u(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:F,dispose:L,releaseStatesOfGeometry:U,releaseStatesOfObject:A,releaseStatesOfProgram:N,initAttributes:m,enableAttribute:_,disableUnusedAttributes:E}}function VM(n,t,e){let i;function s(h){i=h}function r(h,u){n.drawArrays(i,h,u),e.update(u,i,1)}function o(h,u,p){p!==0&&(n.drawArraysInstanced(i,h,u,p),e.update(u,i,p))}function a(h,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,p);let d=0;for(let g=0;g<p;g++)d+=u[g];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function HM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==ii&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let A=N===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==Kn&&N!==gi&&!A&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function h(N){if(N==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",p=h(u);p!==u&&(pe("WebGLRenderer:",u,"not supported, using",p,"instead."),u=p);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),k=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),U=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:v,maxTextureSize:m,maxCubemapSize:_,maxAttributes:y,maxVertexUniforms:E,maxVaryings:k,maxFragmentUniforms:R,maxSamples:L,samples:U}}function GM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new hi,a=new ve,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||i!==0||s;return s=d,i=f.length,g},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=p(f,d,0)},this.setState=function(f,d,g){let v=f.clippingPlanes,m=f.clipIntersection,_=f.clipShadows,y=n.get(f);if(!s||v===null||v.length===0||r&&!_)r?p(null):u();else{let E=r?0:i,k=E*4,R=y.clippingState||null;h.value=R,R=p(v,d,k,g);for(let L=0;L!==k;++L)R[L]=e[L];y.clippingState=R,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=E}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(f,d,g,v){let m=f!==null?f.length:0,_=null;if(m!==0){if(_=h.value,v!==!0||_===null){let y=g+m*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(_===null||_.length<y)&&(_=new Float32Array(y));for(let k=0,R=g;k!==m;++k,R+=4)o.copy(f[k]).applyMatrix4(E,a),o.normal.toArray(_,R),_[R+3]=o.constant}h.value=_,h.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,_}}var Yr=4,WM=6,XM=20,qM=256,ra=new Zo,N0=new me,Mf=null,Sf=0,wf=0,Af=!1,YM=new nt,Js=new nt,qc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=YM}=r;Mf=this._renderer.getRenderTarget(),Sf=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel(),Af=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,s,h,a),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=F0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Mf,Sf,wf),this._renderer.xr.enabled=Af,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mf=this._renderer.getRenderTarget(),Sf=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel(),Af=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:xi,format:ii,colorSpace:Io,depthBuffer:!1},s=U0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=U0(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=$M(r)),this._blurMaterial=jM(r,t,e),this._ggxMaterial=ZM(r,t,e)}return s}_compileMaterial(t){let e=new Ue(new un,t);this._renderer.compile(e,ra)}_sceneToCubeUV(t,e,i,s,r){let h=new Tn(90,1,e,i),u=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,g=f.toneMapping;f.getClearColor(N0),f.toneMapping=pi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ue(new Xe,new yn({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1})));let m=this._backgroundBox,_=m.material,y=!1,E=t.background;E?E.isColor&&(_.color.copy(E),t.background=null,y=!0):(_.color.copy(N0),y=!0);for(let k=0;k<6;k++){let R=k%3;R===0?(h.up.set(0,u[k],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+p[k],r.y,r.z)):R===1?(h.up.set(0,0,u[k]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+p[k],r.z)):(h.up.set(0,u[k],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+p[k]));let L=this._cubeSize;qr(s,R*L,k>2?L:0,L,L),f.setRenderTarget(s),y&&f.render(m,h),f.render(t,h)}f.toneMapping=g,f.autoClear=d,t.background=E}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Cs||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=k0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=F0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let h=this._cubeSize;qr(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(o,ra)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let h=o.uniforms,u=i/(this._lodMeshes.length-1),p=e/(this._lodMeshes.length-1),f=Math.sqrt(u*u-p*p),d=u*1.25,g=f*d,{_lodMax:v}=this,m=this._sizeLods[i],_=3*m*(i>v-Yr?i-v+Yr:0),y=4*(this._cubeSize-m);h.envMap.value=t.texture,h.roughness.value=g,h.mipInt.value=v-e,qr(r,_,y,3*m,2*m),s.setRenderTarget(r),s.render(a,ra),h.envMap.value=r.texture,h.roughness.value=0,h.mipInt.value=v-i,qr(t,_,y,3*m,2*m),s.setRenderTarget(t),s.render(a,ra)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,h=this._lodMeshes[s];h.material=a;let u=a.uniforms;u.envMap.value=t.texture,u.sigma.value=r,u.mipInt.value=this._lodMax-i;let p=this._sizeLods[s],f=3*p*(s>this._lodMax-Yr?s-this._lodMax+Yr:0),d=4*(this._cubeSize-p);qr(e,f,d,3*p,2*p),o.setRenderTarget(e),o.render(h,ra)}};function $M(n){let t=[],e=[],i=n,s=n-Yr+1+WM;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),h=-a,u=1+a,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,d=6,g=3,v=new Float32Array(g*d*f),m=new Float32Array(g*d*f);for(let y=0;y<f;y++){let E=y%3*2/3-1,k=y>2?0:-1,R=[E,k,0,E+2/3,k,0,E+2/3,k+1,0,E,k,0,E+2/3,k+1,0,E,k+1,0];v.set(R,g*d*y);for(let L=0;L<d;L++){let U=p[L*2]*2-1,N=p[L*2+1]*2-1;y===0?Js.set(1,N,U):y===1?Js.set(-U,1,-N):y===2?Js.set(-U,N,1):y===3?Js.set(-1,N,-U):y===4?Js.set(-U,-1,N):Js.set(U,N,-1),Js.toArray(m,(y*d+L)*g)}}let _=new un;_.setAttribute("position",new rn(v,g)),_.setAttribute("outputDirection",new rn(m,g)),e.push(new Ue(_,null)),i>Yr&&i--}return{lodMeshes:e,sizeLods:t}}function U0(n,t,e){let i=new Wn(n,t,e);return i.texture.mapping=Jo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function ZM(n,t,e){return new Rn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:qM,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function jM(n,t,e){return new Rn({name:"SphericalGaussianBlur",defines:{SAMPLES:XM,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function F0(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function k0(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Zc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Yc=class extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Go(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xe(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:Ui});r.uniforms.tEquirect.value=e;let o=new Ue(s,r),a=e.minFilter;return e.minFilter===Is&&(e.minFilter=cn),new tc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function JM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,g=!1){return d==null?null:g?o(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===ic||g===sc)if(t.has(d)){let v=t.get(d).texture;return a(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let m=new Yc(v.height);return m.fromEquirectangularTexture(n,d),t.set(d,m),d.addEventListener("dispose",u),a(m.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let g=d.mapping,v=g===ic||g===sc,m=g===Cs||g===Zs;if(v||m){let _=e.get(d),y=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new qc(n)),_=v?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{let E=d.image;return v&&E&&E.height>0||m&&E&&h(E)?(i===null&&(i=new qc(n)),_=v?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",p),_.texture):null}}}return d}function a(d,g){return g===ic?d.mapping=Cs:g===sc&&(d.mapping=Zs),d}function h(d){let g=0,v=6;for(let m=0;m<v;m++)d[m]!==void 0&&g++;return g===v}function u(d){let g=d.target;g.removeEventListener("dispose",u);let v=t.get(g);v!==void 0&&(t.delete(g),v.dispose())}function p(d){let g=d.target;g.removeEventListener("dispose",p);let v=e.get(g);v!==void 0&&(e.delete(g),v.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function KM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ys("WebGLRenderer: "+i+" extension not supported."),s}}}function QM(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete s[d.id];let g=r.get(d);g&&(t.remove(g),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function h(f){let d=f.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER)}function u(f){let d=[],g=f.index,v=f.attributes.position,m=0;if(v===void 0)return;if(g!==null){let E=g.array;m=g.version;for(let k=0,R=E.length;k<R;k+=3){let L=E[k+0],U=E[k+1],N=E[k+2];d.push(L,U,U,N,N,L)}}else{let E=v.array;m=v.version;for(let k=0,R=E.length/3-1;k<R;k+=3){let L=k+0,U=k+1,N=k+2;d.push(L,U,U,N,N,L)}}let _=new(v.count>=65535?zo:Oo)(d,1);_.version=m;let y=r.get(f);y&&t.remove(y),r.set(f,_)}function p(f){let d=r.get(f);if(d){let g=f.index;g!==null&&d.version<g.version&&u(f)}else u(f);return r.get(f)}return{get:a,update:h,getWireframeAttribute:p}}function t1(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function u(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function p(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let _=0;_<g;_++)m+=d[_];e.update(m,i,1)}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=u,this.renderMultiDraw=p}function e1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function n1(n,t,e){let i=new WeakMap,s=new nn;function r(o,a,h){let u=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=p!==void 0?p.length:0,d=i.get(a);if(d===void 0||d.count!==f){let I=function(){N.dispose(),i.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],k=0;g===!0&&(k=1),v===!0&&(k=2),m===!0&&(k=3);let R=a.attributes.position.count*k,L=1;R>t.maxTextureSize&&(L=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let U=new Float32Array(R*L*4*f),N=new Uo(U,R,L,f);N.type=gi,N.needsUpdate=!0;let A=k*4;for(let F=0;F<f;F++){let O=_[F],tt=y[F],et=E[F],X=R*L*4*F;for(let st=0;st<O.count;st++){let yt=st*A;g===!0&&(s.fromBufferAttribute(O,st),U[X+yt+0]=s.x,U[X+yt+1]=s.y,U[X+yt+2]=s.z,U[X+yt+3]=0),v===!0&&(s.fromBufferAttribute(tt,st),U[X+yt+4]=s.x,U[X+yt+5]=s.y,U[X+yt+6]=s.z,U[X+yt+7]=0),m===!0&&(s.fromBufferAttribute(et,st),U[X+yt+8]=s.x,U[X+yt+9]=s.y,U[X+yt+10]=s.z,U[X+yt+11]=et.itemSize===4?s.w:1)}}d={count:f,texture:N,size:new Ce(R,L)},i.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<u.length;m++)g+=u[m];let v=a.morphTargetsRelative?1:1-g;h.getUniforms().setValue(n,"morphTargetBaseInfluence",v),h.getUniforms().setValue(n,"morphTargetInfluences",u)}h.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function i1(n,t,e,i,s){let r=new WeakMap;function o(u){let p=s.render.frame,f=u.geometry,d=t.get(u,f);if(r.get(d)!==p&&(t.update(d),r.set(d,p)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==p&&(e.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,p))),u.isSkinnedMesh){let g=u.skeleton;r.get(g)!==p&&(g.update(),r.set(g,p))}return d}function a(){r=new WeakMap}function h(u){let p=u.target;p.removeEventListener("dispose",h),i.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:o,dispose:a}}var s1={[$h]:"LINEAR_TONE_MAPPING",[Zh]:"REINHARD_TONE_MAPPING",[jh]:"CINEON_TONE_MAPPING",[Jh]:"ACES_FILMIC_TONE_MAPPING",[Qh]:"AGX_TONE_MAPPING",[tf]:"NEUTRAL_TONE_MAPPING",[Kh]:"CUSTOM_TONE_MAPPING"};function r1(n,t,e,i,s,r){let o=new Wn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,h=null,u=new un;u.setAttribute("position",new gn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gn([0,2,0,0,2,0],2));let p=new Vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ue(u,p),d=new Zo(-1,1,1,-1,0,1),g=null,v=null,m=!1,_,y=null,E=[],k=!1;this.setSize=function(R,L){o.setSize(R,L),a!==null&&a.setSize(R,L),h!==null&&h.setSize(R,L);for(let U=0;U<E.length;U++){let N=E[U];N.setSize&&N.setSize(R,L)}},this.setEffects=function(R){E=R,k=E.length>0&&E[0].isRenderPass===!0;let L=o.width,U=o.height;E.length>0&&a===null&&(a=new Wn(L,U,{type:xi,depthBuffer:!1,stencilBuffer:!1}),h=new Wn(L,U,{type:xi,depthBuffer:!1,stencilBuffer:!1}));for(let N=0;N<E.length;N++){let A=E[N];A.setSize&&A.setSize(L,U)}},this.begin=function(R,L){if(m||R.toneMapping===pi&&E.length===0)return!1;if(y=L,L!==null){let U=L.width,N=L.height;(o.width!==U||o.height!==N)&&this.setSize(U,N)}return k===!1&&R.setRenderTarget(o),_=R.toneMapping,R.toneMapping=pi,!0},this.hasRenderPass=function(){return k},this.end=function(R,L){R.toneMapping=_,m=!0;let U=o,N=a;for(let A=0;A<E.length;A++){let I=E[A];I.enabled!==!1&&(I.render(R,N,U,L),I.needsSwap!==!1&&(U=N,N=N===a?h:a))}if(g!==R.outputColorSpace||v!==R.toneMapping){g=R.outputColorSpace,v=R.toneMapping,p.defines={},Le.getTransfer(g)===He&&(p.defines.SRGB_TRANSFER="");let A=s1[v];A&&(p.defines[A]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=U.texture,R.setRenderTarget(y),R.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),u.dispose(),p.dispose()}}var ig=new Sn,Rf=new ws(1,1),sg=new Uo,rg=new Nl,og=new Go,O0=[],z0=[],B0=new Float32Array(16),V0=new Float32Array(9),H0=new Float32Array(4);function Zr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=O0[s];if(r===void 0&&(r=new Float32Array(s),O0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function fn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function dn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function jc(n,t){let e=z0[t];e===void 0&&(e=new Int32Array(t),z0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function o1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function a1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2fv(this.addr,t),dn(e,t)}}function l1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;n.uniform3fv(this.addr,t),dn(e,t)}}function c1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4fv(this.addr,t),dn(e,t)}}function u1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;H0.set(i),n.uniformMatrix2fv(this.addr,!1,H0),dn(e,i)}}function h1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;V0.set(i),n.uniformMatrix3fv(this.addr,!1,V0),dn(e,i)}}function f1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;B0.set(i),n.uniformMatrix4fv(this.addr,!1,B0),dn(e,i)}}function d1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function p1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2iv(this.addr,t),dn(e,t)}}function m1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3iv(this.addr,t),dn(e,t)}}function g1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4iv(this.addr,t),dn(e,t)}}function x1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2uiv(this.addr,t),dn(e,t)}}function _1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3uiv(this.addr,t),dn(e,t)}}function v1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4uiv(this.addr,t),dn(e,t)}}function b1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Rf.compareFunction=e.isReversedDepthBuffer()?Gc:Hc,r=Rf):r=ig,e.setTexture2D(t||r,s)}function M1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||rg,s)}function S1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||og,s)}function w1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||sg,s)}function A1(n){switch(n){case 5126:return o1;case 35664:return a1;case 35665:return l1;case 35666:return c1;case 35674:return u1;case 35675:return h1;case 35676:return f1;case 5124:case 35670:return d1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return x1;case 36294:return y1;case 36295:return _1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return w1}}function E1(n,t){n.uniform1fv(this.addr,t)}function T1(n,t){let e=Zr(t,this.size,2);n.uniform2fv(this.addr,e)}function R1(n,t){let e=Zr(t,this.size,3);n.uniform3fv(this.addr,e)}function C1(n,t){let e=Zr(t,this.size,4);n.uniform4fv(this.addr,e)}function I1(n,t){let e=Zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function P1(n,t){let e=Zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function L1(n,t){let e=Zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function D1(n,t){n.uniform1iv(this.addr,t)}function N1(n,t){n.uniform2iv(this.addr,t)}function U1(n,t){n.uniform3iv(this.addr,t)}function F1(n,t){n.uniform4iv(this.addr,t)}function k1(n,t){n.uniform1uiv(this.addr,t)}function O1(n,t){n.uniform2uiv(this.addr,t)}function z1(n,t){n.uniform3uiv(this.addr,t)}function B1(n,t){n.uniform4uiv(this.addr,t)}function V1(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Rf:o=ig;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function H1(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||rg,r[o])}function G1(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||og,r[o])}function W1(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||sg,r[o])}function X1(n){switch(n){case 5126:return E1;case 35664:return T1;case 35665:return R1;case 35666:return C1;case 35674:return I1;case 35675:return P1;case 35676:return L1;case 5124:case 35670:return D1;case 35667:case 35671:return N1;case 35668:case 35672:return U1;case 35669:case 35673:return F1;case 5125:return k1;case 36294:return O1;case 36295:return z1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return W1}}var Cf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=A1(e.type)}},If=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=X1(e.type)}},Pf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ef=/(\w+)(\])?(\[|\.)?/g;function G0(n,t){n.seq.push(t),n.map[t.id]=t}function q1(n,t,e){let i=n.name,s=i.length;for(Ef.lastIndex=0;;){let r=Ef.exec(i),o=Ef.lastIndex,a=r[1],h=r[2]==="]",u=r[3];if(h&&(a=a|0),u===void 0||u==="["&&o+2===s){G0(e,u===void 0?new Cf(a,n,t):new If(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Pf(a),G0(e,f)),e=f}}}var $r=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),h=t.getUniformLocation(e,a.name);q1(a,h,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],h=i[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function W0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Y1=37297,$1=0;function Z1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var X0=new ve;function j1(n){Le._getMatrix(X0,Le.workingColorSpace,n);let t=`mat3( ${X0.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(n)){case Po:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function q0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Z1(n.getShaderSource(t),a)}else return r}function J1(n,t){let e=j1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var K1={[$h]:"Linear",[Zh]:"Reinhard",[jh]:"Cineon",[Jh]:"ACESFilmic",[Qh]:"AgX",[tf]:"Neutral",[Kh]:"Custom"};function Q1(n,t){let e=K1[t];return e===void 0?(pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xc=new nt;function tS(){Le.getLuminanceCoefficients(Xc);let n=Xc.x.toFixed(4),t=Xc.y.toFixed(4),e=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function nS(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function iS(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function aa(n){return n!==""}function Y0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lf(n){return n.replace(sS,oS)}var rS=new Map;function oS(n,t){let e=Te[t];if(e===void 0){let i=rS.get(t);if(i!==void 0)e=Te[i],pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Lf(e)}var aS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z0(n){return n.replace(aS,lS)}function lS(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function j0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var cS={[jo]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function uS(n){return cS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hS={[Cs]:"ENVMAP_TYPE_CUBE",[Zs]:"ENVMAP_TYPE_CUBE",[Jo]:"ENVMAP_TYPE_CUBE_UV"};function fS(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":hS[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var dS={[Zs]:"ENVMAP_MODE_REFRACTION"};function pS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":dS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mS={[Yh]:"ENVMAP_BLENDING_MULTIPLY",[d0]:"ENVMAP_BLENDING_MIX",[p0]:"ENVMAP_BLENDING_ADD"};function gS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":mS[n.combine]||"ENVMAP_BLENDING_NONE"}function xS(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function yS(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,h=uS(e),u=fS(e),p=pS(e),f=gS(e),d=xS(e),g=eS(e),v=nS(r),m=s.createProgram(),_,y,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(aa).join(`
`),_.length>0&&(_+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(aa).join(`
`),y.length>0&&(y+=`
`)):(_=[j0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),y=[j0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?Te.tonemapping_pars_fragment:"",e.toneMapping!==pi?Q1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,J1("linearToOutputTexel",e.outputColorSpace),tS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(aa).join(`
`)),o=Lf(o),o=Y0(o,e),o=$0(o,e),a=Lf(a),a=Y0(a,e),a=$0(a,e),o=Z0(o),a=Z0(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,_=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,y=["#define varying in",e.glslVersion===ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let k=E+_+o,R=E+y+a,L=W0(s,s.VERTEX_SHADER,k),U=W0(s,s.FRAGMENT_SHADER,R);s.attachShader(m,L),s.attachShader(m,U),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function N(O){if(n.debug.checkShaderErrors){let tt=s.getProgramInfoLog(m)||"",et=s.getShaderInfoLog(L)||"",X=s.getShaderInfoLog(U)||"",st=tt.trim(),yt=et.trim(),G=X.trim(),ot=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(ot=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,L,U);else{let Q=q0(s,L,"vertex"),ut=q0(s,U,"fragment");ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+st+`
`+Q+`
`+ut)}else st!==""?pe("WebGLProgram: Program Info Log:",st):(yt===""||G==="")&&(Y=!1);Y&&(O.diagnostics={runnable:ot,programLog:st,vertexShader:{log:yt,prefix:_},fragmentShader:{log:G,prefix:y}})}s.deleteShader(L),s.deleteShader(U),A=new $r(s,m),I=iS(s,m)}let A;this.getUniforms=function(){return A===void 0&&N(this),A};let I;this.getAttributes=function(){return I===void 0&&N(this),I};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,Y1)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=L,this.fragmentShader=U,this}var _S=0,Df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Nf(t),e.set(t,i)),i}},Nf=class{constructor(t){this.id=_S++,this.code=t,this.usedTimes=0}};function vS(n){return n===Ls||n===ia||n===sa}function bS(n,t,e,i,s,r){let o=new Fo,a=new Df,h=new Set,u=[],p=new Map,f=i.logarithmicDepthBuffer,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(A){return h.add(A),A===0?"uv":`uv${A}`}function m(A,I,F,O,tt,et){let X=O.fog,st=tt.geometry,yt=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,G=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,ot=t.get(A.envMap||yt,G),Y=ot&&ot.mapping===Jo?ot.image.height:null,Q=g[A.type];A.precision!==null&&(d=i.getMaxPrecision(A.precision),d!==A.precision&&pe("WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));let ut=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Tt=ut!==void 0?ut.length:0,Dt=0;st.morphAttributes.position!==void 0&&(Dt=1),st.morphAttributes.normal!==void 0&&(Dt=2),st.morphAttributes.color!==void 0&&(Dt=3);let ce,Wt,te,K;if(Q){let Me=ki[Q];ce=Me.vertexShader,Wt=Me.fragmentShader}else{ce=A.vertexShader,Wt=A.fragmentShader;let Me=a.getVertexShaderStage(A),Ie=a.getFragmentShaderStage(A);a.update(A,Me,Ie),te=Me.id,K=Ie.id}let Z=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),At=tt.isInstancedMesh===!0,pt=tt.isBatchedMesh===!0,Ht=!!A.map,ne=!!A.matcap,Jt=!!ot,Gt=!!A.aoMap,gt=!!A.lightMap,jt=!!A.bumpMap&&A.wireframe===!1,qt=!!A.normalMap,xe=!!A.displacementMap,we=!!A.emissiveMap,de=!!A.metalnessMap,V=!!A.roughnessMap,D=A.anisotropy>0,ct=A.clearcoat>0,dt=A.dispersion>0,S=A.retroreflectivity>0,b=A.iridescence>0,B=A.sheen>0,H=A.transmission>0,j=D&&!!A.anisotropyMap,Mt=ct&&!!A.clearcoatMap,Et=ct&&!!A.clearcoatNormalMap,J=ct&&!!A.clearcoatRoughnessMap,mt=b&&!!A.iridescenceMap,Nt=b&&!!A.iridescenceThicknessMap,Ot=B&&!!A.sheenColorMap,Ct=B&&!!A.sheenRoughnessMap,Ut=!!A.specularMap,bt=!!A.specularColorMap,Bt=!!A.specularIntensityMap,ie=H&&!!A.transmissionMap,W=H&&!!A.thicknessMap,zt=!!A.gradientMap,xt=!!A.alphaMap,kt=A.alphaTest>0,Xt=!!A.alphaHash,It=!!A.extensions,le=pi;A.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(le=n.toneMapping);let Kt={shaderID:Q,shaderType:A.type,shaderName:A.name,vertexShader:ce,fragmentShader:Wt,defines:A.defines,customVertexShaderID:te,customFragmentShaderID:K,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:pt,batchingColor:pt&&tt._colorsTexture!==null,instancing:At,instancingColor:At&&tt.instanceColor!==null,instancingMorph:At&&tt.morphTexture!==null,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:Ht,matcap:ne,envMap:Jt,envMapMode:Jt&&ot.mapping,envMapCubeUVHeight:Y,aoMap:Gt,lightMap:gt,bumpMap:jt,normalMap:qt,displacementMap:xe,emissiveMap:we,normalMapObjectSpace:qt&&A.normalMapType===x0,normalMapTangentSpace:qt&&A.normalMapType===uf,packedNormalMap:qt&&A.normalMapType===uf&&vS(A.normalMap.format),metalnessMap:de,roughnessMap:V,anisotropy:D,anisotropyMap:j,clearcoat:ct,clearcoatMap:Mt,clearcoatNormalMap:Et,clearcoatRoughnessMap:J,dispersion:dt,retroreflection:S,iridescence:b,iridescenceMap:mt,iridescenceThicknessMap:Nt,sheen:B,sheenColorMap:Ot,sheenRoughnessMap:Ct,specularMap:Ut,specularColorMap:bt,specularIntensityMap:Bt,transmission:H,transmissionMap:ie,thicknessMap:W,gradientMap:zt,opaque:A.transparent===!1&&A.blending===Gr&&A.alphaToCoverage===!1,alphaMap:xt,alphaTest:kt,alphaHash:Xt,combine:A.combine,mapUv:Ht&&v(A.map.channel),aoMapUv:Gt&&v(A.aoMap.channel),lightMapUv:gt&&v(A.lightMap.channel),bumpMapUv:jt&&v(A.bumpMap.channel),normalMapUv:qt&&v(A.normalMap.channel),displacementMapUv:xe&&v(A.displacementMap.channel),emissiveMapUv:we&&v(A.emissiveMap.channel),metalnessMapUv:de&&v(A.metalnessMap.channel),roughnessMapUv:V&&v(A.roughnessMap.channel),anisotropyMapUv:j&&v(A.anisotropyMap.channel),clearcoatMapUv:Mt&&v(A.clearcoatMap.channel),clearcoatNormalMapUv:Et&&v(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&v(A.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&v(A.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&v(A.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&v(A.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&v(A.sheenRoughnessMap.channel),specularMapUv:Ut&&v(A.specularMap.channel),specularColorMapUv:bt&&v(A.specularColorMap.channel),specularIntensityMapUv:Bt&&v(A.specularIntensityMap.channel),transmissionMapUv:ie&&v(A.transmissionMap.channel),thicknessMapUv:W&&v(A.thicknessMap.channel),alphaMapUv:xt&&v(A.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(qt||D),vertexNormals:!!st.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!st.attributes.uv&&(Ht||xt),fog:!!X,useFog:A.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||st.attributes.normal===void 0&&qt===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:tt.isSkinnedMesh===!0,hasPositionAttribute:st.attributes.position!==void 0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Dt,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:et.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:Ht&&A.map.isVideoTexture===!0&&Le.getTransfer(A.map.colorSpace)===He,decodeVideoTextureEmissive:we&&A.emissiveMap.isVideoTexture===!0&&Le.getTransfer(A.emissiveMap.colorSpace)===He,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===ni,flipSided:A.side===Fn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:It&&A.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&A.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Kt.vertexUv1s=h.has(1),Kt.vertexUv2s=h.has(2),Kt.vertexUv3s=h.has(3),h.clear(),Kt}function _(A){let I=[];if(A.shaderID?I.push(A.shaderID):(I.push(A.customVertexShaderID),I.push(A.customFragmentShaderID)),A.defines!==void 0)for(let F in A.defines)I.push(F),I.push(A.defines[F]);return A.isRawShaderMaterial===!1&&(y(I,A),E(I,A),I.push(n.outputColorSpace)),I.push(A.customProgramCacheKey),I.join()}function y(A,I){A.push(I.precision),A.push(I.outputColorSpace),A.push(I.envMapMode),A.push(I.envMapCubeUVHeight),A.push(I.mapUv),A.push(I.alphaMapUv),A.push(I.lightMapUv),A.push(I.aoMapUv),A.push(I.bumpMapUv),A.push(I.normalMapUv),A.push(I.displacementMapUv),A.push(I.emissiveMapUv),A.push(I.metalnessMapUv),A.push(I.roughnessMapUv),A.push(I.anisotropyMapUv),A.push(I.clearcoatMapUv),A.push(I.clearcoatNormalMapUv),A.push(I.clearcoatRoughnessMapUv),A.push(I.iridescenceMapUv),A.push(I.iridescenceThicknessMapUv),A.push(I.sheenColorMapUv),A.push(I.sheenRoughnessMapUv),A.push(I.specularMapUv),A.push(I.specularColorMapUv),A.push(I.specularIntensityMapUv),A.push(I.transmissionMapUv),A.push(I.thicknessMapUv),A.push(I.combine),A.push(I.fogExp2),A.push(I.sizeAttenuation),A.push(I.morphTargetsCount),A.push(I.morphAttributeCount),A.push(I.numSunLights),A.push(I.numDirLights),A.push(I.numPointLights),A.push(I.numSpotLights),A.push(I.numSpotLightMaps),A.push(I.numHemiLights),A.push(I.numRectAreaLights),A.push(I.numSunLightShadows),A.push(I.numDirLightShadows),A.push(I.numPointLightShadows),A.push(I.numSpotLightShadows),A.push(I.numSpotLightShadowsWithMaps),A.push(I.numLightProbes),A.push(I.shadowMapType),A.push(I.toneMapping),A.push(I.numClippingPlanes),A.push(I.numClipIntersection),A.push(I.depthPacking)}function E(A,I){o.disableAll(),I.instancing&&o.enable(0),I.instancingColor&&o.enable(1),I.instancingMorph&&o.enable(2),I.matcap&&o.enable(3),I.envMap&&o.enable(4),I.normalMapObjectSpace&&o.enable(5),I.normalMapTangentSpace&&o.enable(6),I.clearcoat&&o.enable(7),I.iridescence&&o.enable(8),I.alphaTest&&o.enable(9),I.vertexColors&&o.enable(10),I.vertexAlphas&&o.enable(11),I.vertexUv1s&&o.enable(12),I.vertexUv2s&&o.enable(13),I.vertexUv3s&&o.enable(14),I.vertexTangents&&o.enable(15),I.anisotropy&&o.enable(16),I.alphaHash&&o.enable(17),I.batching&&o.enable(18),I.dispersion&&o.enable(19),I.retroreflection&&o.enable(24),I.batchingColor&&o.enable(20),I.gradientMap&&o.enable(21),I.packedNormalMap&&o.enable(22),I.vertexNormals&&o.enable(23),A.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.reversedDepthBuffer&&o.enable(4),I.skinning&&o.enable(5),I.morphTargets&&o.enable(6),I.morphNormals&&o.enable(7),I.morphColors&&o.enable(8),I.premultipliedAlpha&&o.enable(9),I.shadowMapEnabled&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.decodeVideoTextureEmissive&&o.enable(20),I.alphaToCoverage&&o.enable(21),I.numLightProbeGrids>0&&o.enable(22),I.hasPositionAttribute&&o.enable(23),A.push(o.mask)}function k(A){let I=g[A.type],F;if(I){let O=ki[I];F=P0.clone(O.uniforms)}else F=A.uniforms;return F}function R(A,I){let F=p.get(I);return F!==void 0?++F.usedTimes:(F=new yS(n,I,A,s),u.push(F),p.set(I,F)),F}function L(A){if(--A.usedTimes===0){let I=u.indexOf(A);u[I]=u[u.length-1],u.pop(),p.delete(A.cacheKey),A.destroy()}}function U(A){a.remove(A)}function N(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:k,acquireProgram:R,releaseProgram:L,releaseShaderCache:U,programs:u,dispose:N}}function MS(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,h){n.get(o)[a]=h}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function SS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function J0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function K0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function a(d,g,v,m,_,y){let E=n[t];return E===void 0?(E={id:d.id,object:d,geometry:g,material:v,materialVariant:o(d),groupOrder:m,renderOrder:d.renderOrder,z:_,group:y},n[t]=E):(E.id=d.id,E.object=d,E.geometry=g,E.material=v,E.materialVariant=o(d),E.groupOrder=m,E.renderOrder=d.renderOrder,E.z=_,E.group=y),t++,E}function h(d,g,v,m,_,y,E){E.reversedDepth===!0&&(_=-_);let k=a(d,g,v,m,_,y);v.transmission>0?i.push(k):v.transparent===!0?s.push(k):e.push(k)}function u(d,g,v,m,_,y){let E=a(d,g,v,m,_,y);v.transmission>0?i.unshift(E):v.transparent===!0?s.unshift(E):e.unshift(E)}function p(d,g){e.length>1&&e.sort(d||SS),i.length>1&&i.sort(g||J0),s.length>1&&s.sort(g||J0)}function f(){for(let d=t,g=n.length;d<g;d++){let v=n[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:h,unshift:u,finish:f,sort:p}}function wS(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new K0,n.set(i,[o])):s>=r.length?(o=new K0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function AS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new me};break;case"SpotLight":e={position:new nt,direction:new nt,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return n[t.id]=e,e}}}function ES(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var TS=0;function RS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function CS(n){let t=new AS,e=ES(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new nt);let s=new nt,r=new Je,o=new Je;function a(u){let p=0,f=0,d=0;for(let tt=0;tt<9;tt++)i.probe[tt].set(0,0,0);let g=0,v=0,m=0,_=0,y=0,E=0,k=0,R=0,L=0,U=0,N=0,A=0,I=0,F=0;u.sort(RS);for(let tt=0,et=u.length;tt<et;tt++){let X=u[tt],st=X.color,yt=X.intensity,G=X.distance,ot=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===Ls?ot=X.shadow.map.texture:ot=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)p+=st.r*yt,f+=st.g*yt,d+=st.b*yt;else if(X.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(X.sh.coefficients[Y],yt);F++}else if(X.isSunLight){let Y=t.get(X);if(Y.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let Q=X.shadow,ut=e.get(X);ut.shadowIntensity=Q.intensity,ut.shadowBias=Q.bias,ut.shadowNormalBias=Q.normalBias,ut.shadowRadius=Q.radius,ut.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[v]=ut,i.sunShadowMap[v]=ot;let Tt=Q.getViewportCount();for(let Dt=0;Dt<Tt;Dt++)i.sunShadowMatrix[m+Dt]=Q.getMatrix(Dt),i.sunShadowCascade[m+Dt]=Q._cascadeData[Dt];m+=Tt,v++}i.sun[g]=Y,g++}else if(X.isDirectionalLight){let Y=t.get(X);if(Y.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let Q=X.shadow,ut=e.get(X);ut.shadowIntensity=Q.intensity,ut.shadowBias=Q.bias,ut.shadowNormalBias=Q.normalBias,ut.shadowRadius=Q.radius,ut.shadowMapSize=Q.mapSize,i.directionalShadow[_]=ut,i.directionalShadowMap[_]=ot,i.directionalShadowMatrix[_]=X.shadow.matrix,L++}i.directional[_]=Y,_++}else if(X.isSpotLight){let Y=t.get(X);Y.position.setFromMatrixPosition(X.matrixWorld),Y.color.copy(st).multiplyScalar(yt),Y.distance=G,Y.coneCos=Math.cos(X.angle),Y.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),Y.decay=X.decay,i.spot[E]=Y;let Q=X.shadow;if(X.map&&(i.spotLightMap[A]=X.map,A++,Q.updateMatrices(X),X.castShadow&&I++),i.spotLightMatrix[E]=Q.matrix,X.castShadow){let ut=e.get(X);ut.shadowIntensity=Q.intensity,ut.shadowBias=Q.bias,ut.shadowNormalBias=Q.normalBias,ut.shadowRadius=Q.radius,ut.shadowMapSize=Q.mapSize,i.spotShadow[E]=ut,i.spotShadowMap[E]=ot,N++}E++}else if(X.isRectAreaLight){let Y=t.get(X);Y.color.copy(st).multiplyScalar(yt),Y.halfWidth.set(X.width*.5,0,0),Y.halfHeight.set(0,X.height*.5,0),i.rectArea[k]=Y,k++}else if(X.isPointLight){let Y=t.get(X);if(Y.color.copy(X.color).multiplyScalar(X.intensity),Y.distance=X.distance,Y.decay=X.decay,X.castShadow){let Q=X.shadow,ut=e.get(X);ut.shadowIntensity=Q.intensity,ut.shadowBias=Q.bias,ut.shadowNormalBias=Q.normalBias,ut.shadowRadius=Q.radius,ut.shadowMapSize=Q.mapSize,ut.shadowCameraNear=Q.camera.near,ut.shadowCameraFar=Q.camera.far,i.pointShadow[y]=ut,i.pointShadowMap[y]=ot,i.pointShadowMatrix[y]=X.shadow.matrix,U++}i.point[y]=Y,y++}else if(X.isHemisphereLight){let Y=t.get(X);Y.skyColor.copy(X.color).multiplyScalar(yt),Y.groundColor.copy(X.groundColor).multiplyScalar(yt),i.hemi[R]=Y,R++}}k>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Zt.LTC_FLOAT_1,i.rectAreaLTC2=Zt.LTC_FLOAT_2):(i.rectAreaLTC1=Zt.LTC_HALF_1,i.rectAreaLTC2=Zt.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=f,i.ambient[2]=d;let O=i.hash;(O.sunLength!==g||O.directionalLength!==_||O.pointLength!==y||O.spotLength!==E||O.rectAreaLength!==k||O.hemiLength!==R||O.numSunShadows!==v||O.numDirectionalShadows!==L||O.numPointShadows!==U||O.numSpotShadows!==N||O.numSpotMaps!==A||O.numLightProbes!==F)&&(i.sun.length=g,i.directional.length=_,i.spot.length=E,i.rectArea.length=k,i.point.length=y,i.hemi.length=R,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=U,i.pointShadowMap.length=U,i.pointShadowMatrix.length=U,i.spotShadow.length=N,i.spotShadowMap.length=N,i.spotLightMatrix.length=N+A-I,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=F,O.sunLength=g,O.directionalLength=_,O.pointLength=y,O.spotLength=E,O.rectAreaLength=k,O.hemiLength=R,O.numSunShadows=v,O.numDirectionalShadows=L,O.numPointShadows=U,O.numSpotShadows=N,O.numSpotMaps=A,O.numLightProbes=F,i.version=TS++)}function h(u,p){let f=0,d=0,g=0,v=0,m=0,_=0,y=p.matrixWorldInverse;for(let E=0,k=u.length;E<k;E++){let R=u[E];if(R.isSunLight){let L=i.sun[f];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(y),f++}else if(R.isDirectionalLight){let L=i.directional[d];L.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(y),d++}else if(R.isSpotLight){let L=i.spot[v];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(y),L.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(y),v++}else if(R.isRectAreaLight){let L=i.rectArea[m];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(y),o.identity(),r.copy(R.matrixWorld),r.premultiply(y),o.extractRotation(r),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),m++}else if(R.isPointLight){let L=i.point[g];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(y),g++}else if(R.isHemisphereLight){let L=i.hemi[_];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(y),_++}}}return{setup:a,setupView:h,state:i}}function Q0(n){let t=new CS(n),e=[],i=[],s=[];function r(d){f.camera=d,e.length=0,i.length=0,s.length=0}function o(d){e.push(d)}function a(d){i.push(d)}function h(d){s.push(d)}function u(){t.setup(e)}function p(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:u,setupLightsView:p,pushLight:o,pushShadow:a,pushLightProbeGrid:h}}function IS(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Q0(n),t.set(s,[a])):r>=o.length?(a=new Q0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var PS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LS=`uniform sampler2D shadow_pass;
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
}`,DS=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],NS=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],tg=new Je,oa=new nt,Tf=new nt;function US(n,t,e){let i=new Vo,s=new Ce,r=new Ce,o=new nn,a=new Hl,h=new Gl,u={},p=e.maxTextureSize,f={[Rs]:Fn,[Fn]:Rs,[ni]:ni},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:PS,fragmentShader:LS}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let v=new un;v.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Ue(v,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jo;let y=this.type;this.render=function(U,N,A){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||U.length===0)return;this.type===$m&&(pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jo);let I=n.getRenderTarget(),F=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),tt=n.state;tt.setBlending(Ui),tt.buffers.depth.getReversed()===!0?tt.buffers.color.setClear(0,0,0,0):tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);let et=y!==this.type;et&&N.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(st=>st.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,st=U.length;X<st;X++){let yt=U[X],G=yt.shadow;if(G===void 0){pe("WebGLShadowMap:",yt,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ot=G.getFrameExtents();s.multiply(ot),r.copy(G.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/ot.x),s.x=r.x*ot.x,G.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/ot.y),s.y=r.y*ot.y,G.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||et===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Hr){if(yt.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Wn(s.x,s.y,{format:Ls,type:xi,minFilter:cn,magFilter:cn,generateMipmaps:!1}),G.map.texture.name=yt.name+".shadowMap",G.map.depthTexture=new ws(s.x,s.y,gi),G.map.depthTexture.name=yt.name+".shadowMapDepth",G.map.depthTexture.format=Ii,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=xn,G.map.depthTexture.magFilter=xn}else yt.isPointLight?(G.map=new Yc(s.x),G.map.depthTexture=new Bl(s.x,mi)):(G.map=new Wn(s.x,s.y),G.map.depthTexture=new ws(s.x,s.y,mi)),G.map.depthTexture.name=yt.name+".shadowMap",G.map.depthTexture.format=Ii,this.type===jo?(G.map.depthTexture.compareFunction=Y?Gc:Hc,G.map.depthTexture.minFilter=cn,G.map.depthTexture.magFilter=cn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=xn,G.map.depthTexture.magFilter=xn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();yt.isPointLight!==!0&&G.updateMatrices(yt,A);for(let ut=0;ut<Q;ut++){let Tt=G.getCamera(ut);if(yt.isPointLight){let Dt=G.camera,ce=G.matrix,Wt=yt.distance||Dt.far;Wt!==Dt.far&&(Dt.far=Wt,Dt.updateProjectionMatrix()),oa.setFromMatrixPosition(yt.matrixWorld),Dt.position.copy(oa),Tf.copy(Dt.position),Tf.add(DS[ut]),Dt.up.copy(NS[ut]),Dt.lookAt(Tf),Dt.updateMatrixWorld(),ce.makeTranslation(-oa.x,-oa.y,-oa.z),tg.multiplyMatrices(Dt.projectionMatrix,Dt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(tg,Dt.coordinateSystem,Dt.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,ut),n.clear();else{ut===0&&(n.setRenderTarget(G.map),n.clear());let Dt=G.getViewport(ut);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),tt.viewport(o)}i=G.getFrustum(ut),R(N,A,Tt,yt,this.type)}G.isPointLightShadow!==!0&&this.type===Hr&&E(G,A),G.needsUpdate=!1}y=this.type,_.needsUpdate=!1,n.setRenderTarget(I,F,O)};function E(U,N){let A=t.update(m);d.defines.VSM_SAMPLES!==U.blurSamples&&(d.defines.VSM_SAMPLES=U.blurSamples,g.defines.VSM_SAMPLES=U.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),U.mapPass===null?U.mapPass=new Wn(s.x,s.y,{format:Ls,type:xi}):(U.mapPass.width!==U.map.width||U.mapPass.height!==U.map.height)&&U.mapPass.setSize(U.map.width,U.map.height),d.uniforms.shadow_pass.value=U.map.depthTexture,d.uniforms.resolution.value.set(U.map.width,U.map.height),d.uniforms.radius.value=U.radius,n.setRenderTarget(U.mapPass),n.clear(),n.renderBufferDirect(N,null,A,d,m,null),g.uniforms.shadow_pass.value=U.mapPass.texture,g.uniforms.resolution.value.set(U.map.width,U.map.height),g.uniforms.radius.value=U.radius,n.setRenderTarget(U.map),n.clear(),n.renderBufferDirect(N,null,A,g,m,null)}function k(U,N,A,I){let F=null,O=A.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(O!==void 0)F=O;else if(F=A.isPointLight===!0?h:a,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let tt=F.uuid,et=N.uuid,X=u[tt];X===void 0&&(X={},u[tt]=X);let st=X[et];st===void 0&&(st=F.clone(),X[et]=st,N.addEventListener("dispose",L)),F=st}if(F.visible=N.visible,F.wireframe=N.wireframe,I===Hr?F.side=N.shadowSide!==null?N.shadowSide:N.side:F.side=N.shadowSide!==null?N.shadowSide:f[N.side],F.alphaMap=N.alphaMap,F.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,F.map=N.map,F.clipShadows=N.clipShadows,F.clippingPlanes=N.clippingPlanes,F.clipIntersection=N.clipIntersection,F.displacementMap=N.displacementMap,F.displacementScale=N.displacementScale,F.displacementBias=N.displacementBias,F.wireframeLinewidth=N.wireframeLinewidth,F.linewidth=N.linewidth,A.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let tt=n.properties.get(F);tt.light=A}return F}function R(U,N,A,I,F){if(U.visible===!1)return;if(U.layers.test(N.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&F===Hr)&&(!U.frustumCulled||U.intersectsFrustum(i))){U.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,U.matrixWorld);let et=t.update(U),X=U.material;if(Array.isArray(X)){let st=et.groups;for(let yt=0,G=st.length;yt<G;yt++){let ot=st[yt],Y=X[ot.materialIndex];if(Y&&Y.visible){let Q=k(U,Y,I,F);U.onBeforeShadow(n,U,N,A,et,Q,ot),n.renderBufferDirect(A,null,et,Q,U,ot),U.onAfterShadow(n,U,N,A,et,Q,ot)}}}else if(X.visible){let st=k(U,X,I,F);U.onBeforeShadow(n,U,N,A,et,st,null),n.renderBufferDirect(A,null,et,st,U,null),U.onAfterShadow(n,U,N,A,et,st,null)}}let tt=U.children;for(let et=0,X=tt.length;et<X;et++)R(tt[et],N,A,I,F)}function L(U){U.target.removeEventListener("dispose",L);for(let A in u){let I=u[A],F=U.target.uuid;F in I&&(I[F].dispose(),delete I[F])}}}function FS(n,t){function e(){let W=!1,zt=new nn,xt=null,kt=new nn(0,0,0,0);return{setMask:function(Xt){xt!==Xt&&!W&&(n.colorMask(Xt,Xt,Xt,Xt),xt=Xt)},setLocked:function(Xt){W=Xt},setClear:function(Xt,It,le,Kt,Me){Me===!0&&(Xt*=Kt,It*=Kt,le*=Kt),zt.set(Xt,It,le,Kt),kt.equals(zt)===!1&&(n.clearColor(Xt,It,le,Kt),kt.copy(zt))},reset:function(){W=!1,xt=null,kt.set(-1,0,0,0)}}}function i(){let W=!1,zt=!1,xt=null,kt=null,Xt=null;return{setReversed:function(It){if(zt!==It){let le=t.get("EXT_clip_control");It?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),zt=It;let Kt=Xt;Xt=null,this.setClear(Kt)}},getReversed:function(){return zt},setTest:function(It){It?Z(n.DEPTH_TEST):ht(n.DEPTH_TEST)},setMask:function(It){xt!==It&&!W&&(n.depthMask(It),xt=It)},setFunc:function(It){if(zt&&(It=R0[It]),kt!==It){switch(It){case bl:n.depthFunc(n.NEVER);break;case Ml:n.depthFunc(n.ALWAYS);break;case Sl:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case wl:n.depthFunc(n.EQUAL);break;case Al:n.depthFunc(n.GEQUAL);break;case El:n.depthFunc(n.GREATER);break;case Tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}kt=It}},setLocked:function(It){W=It},setClear:function(It){Xt!==It&&(Xt=It,zt&&(It=1-It),n.clearDepth(It))},reset:function(){W=!1,xt=null,kt=null,Xt=null,zt=!1}}}function s(){let W=!1,zt=null,xt=null,kt=null,Xt=null,It=null,le=null,Kt=null,Me=null;return{setTest:function(Ie){W||(Ie?Z(n.STENCIL_TEST):ht(n.STENCIL_TEST))},setMask:function(Ie){zt!==Ie&&!W&&(n.stencilMask(Ie),zt=Ie)},setFunc:function(Ie,In,Pn){(xt!==Ie||kt!==In||Xt!==Pn)&&(n.stencilFunc(Ie,In,Pn),xt=Ie,kt=In,Xt=Pn)},setOp:function(Ie,In,Pn){(It!==Ie||le!==In||Kt!==Pn)&&(n.stencilOp(Ie,In,Pn),It=Ie,le=In,Kt=Pn)},setLocked:function(Ie){W=Ie},setClear:function(Ie){Me!==Ie&&(n.clearStencil(Ie),Me=Ie)},reset:function(){W=!1,zt=null,xt=null,kt=null,Xt=null,It=null,le=null,Kt=null,Me=null}}}let r=new e,o=new i,a=new s,h=new WeakMap,u=new WeakMap,p={},f={},d={},g=new WeakMap,v=[],m=null,_=!1,y=null,E=null,k=null,R=null,L=null,U=null,N=null,A=new me(0,0,0),I=0,F=!1,O=null,tt=null,et=null,X=null,st=null,yt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ot=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=ot>=1):Y.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=ot>=2);let Q=null,ut={},Tt=n.getParameter(n.SCISSOR_BOX),Dt=n.getParameter(n.VIEWPORT),ce=new nn().fromArray(Tt),Wt=new nn().fromArray(Dt);function te(W,zt,xt,kt){let Xt=new Uint8Array(4),It=n.createTexture();n.bindTexture(W,It),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let le=0;le<xt;le++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(zt,0,n.RGBA,1,1,kt,0,n.RGBA,n.UNSIGNED_BYTE,Xt):n.texImage2D(zt+le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Xt);return It}let K={};K[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(n.DEPTH_TEST),o.setFunc(Ur),jt(!1),qt(Vh),Z(n.CULL_FACE),Gt(Ui);function Z(W){p[W]!==!0&&(n.enable(W),p[W]=!0)}function ht(W){p[W]!==!1&&(n.disable(W),p[W]=!1)}function At(W,zt){return d[W]!==zt?(n.bindFramebuffer(W,zt),d[W]=zt,W===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=zt),W===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=zt),!0):!1}function pt(W,zt){let xt=v,kt=!1;if(W){xt=g.get(zt),xt===void 0&&(xt=[],g.set(zt,xt));let Xt=W.textures;if(xt.length!==Xt.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let It=0,le=Xt.length;It<le;It++)xt[It]=n.COLOR_ATTACHMENT0+It;xt.length=Xt.length,kt=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,kt=!0);kt&&n.drawBuffers(xt)}function Ht(W){return m!==W?(n.useProgram(W),m=W,!0):!1}let ne={[$s]:n.FUNC_ADD,[jm]:n.FUNC_SUBTRACT,[Jm]:n.FUNC_REVERSE_SUBTRACT};ne[Km]=n.MIN,ne[Qm]=n.MAX;let Jt={[t0]:n.ZERO,[e0]:n.ONE,[n0]:n.SRC_COLOR,[Xh]:n.SRC_ALPHA,[l0]:n.SRC_ALPHA_SATURATE,[o0]:n.DST_COLOR,[s0]:n.DST_ALPHA,[i0]:n.ONE_MINUS_SRC_COLOR,[qh]:n.ONE_MINUS_SRC_ALPHA,[a0]:n.ONE_MINUS_DST_COLOR,[r0]:n.ONE_MINUS_DST_ALPHA,[c0]:n.CONSTANT_COLOR,[u0]:n.ONE_MINUS_CONSTANT_COLOR,[h0]:n.CONSTANT_ALPHA,[f0]:n.ONE_MINUS_CONSTANT_ALPHA};function Gt(W,zt,xt,kt,Xt,It,le,Kt,Me,Ie){if(W===Ui){_===!0&&(ht(n.BLEND),_=!1);return}if(_===!1&&(Z(n.BLEND),_=!0),W!==Zm){if(W!==y||Ie!==F){if((E!==$s||L!==$s)&&(n.blendEquation(n.FUNC_ADD),E=$s,L=$s),Ie)switch(W){case Gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hh:n.blendFunc(n.ONE,n.ONE);break;case Gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ge("WebGLState: Invalid blending: ",W);break}else switch(W){case Gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gh:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",W);break}k=null,R=null,U=null,N=null,A.set(0,0,0),I=0,y=W,F=Ie}return}Xt=Xt||zt,It=It||xt,le=le||kt,(zt!==E||Xt!==L)&&(n.blendEquationSeparate(ne[zt],ne[Xt]),E=zt,L=Xt),(xt!==k||kt!==R||It!==U||le!==N)&&(n.blendFuncSeparate(Jt[xt],Jt[kt],Jt[It],Jt[le]),k=xt,R=kt,U=It,N=le),(Kt.equals(A)===!1||Me!==I)&&(n.blendColor(Kt.r,Kt.g,Kt.b,Me),A.copy(Kt),I=Me),y=W,F=!1}function gt(W,zt){W.side===ni?ht(n.CULL_FACE):Z(n.CULL_FACE);let xt=W.side===Fn;zt&&(xt=!xt),jt(xt),W.blending===Gr&&W.transparent===!1?Gt(Ui):Gt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let kt=W.stencilWrite;a.setTest(kt),kt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),we(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function jt(W){O!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),O=W)}function qt(W){W!==qm?(Z(n.CULL_FACE),W!==tt&&(W===Vh?n.cullFace(n.BACK):W===Ym?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ht(n.CULL_FACE),tt=W}function xe(W){W!==et&&(G&&n.lineWidth(W),et=W)}function we(W,zt,xt){W?(Z(n.POLYGON_OFFSET_FILL),(X!==zt||st!==xt)&&(X=zt,st=xt,o.getReversed()&&(zt=-zt),n.polygonOffset(zt,xt))):ht(n.POLYGON_OFFSET_FILL)}function de(W){W?Z(n.SCISSOR_TEST):ht(n.SCISSOR_TEST)}function V(W){W===void 0&&(W=n.TEXTURE0+yt-1),Q!==W&&(n.activeTexture(W),Q=W)}function D(W,zt,xt){xt===void 0&&(Q===null?xt=n.TEXTURE0+yt-1:xt=Q);let kt=ut[xt];kt===void 0&&(kt={type:void 0,texture:void 0},ut[xt]=kt),(kt.type!==W||kt.texture!==zt)&&(Q!==xt&&(n.activeTexture(xt),Q=xt),n.bindTexture(W,zt||K[W]),kt.type=W,kt.texture=zt)}function ct(){let W=ut[Q];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function dt(){try{n.compressedTexImage2D(...arguments)}catch(W){ge("WebGLState:",W)}}function S(){try{n.compressedTexImage3D(...arguments)}catch(W){ge("WebGLState:",W)}}function b(){try{n.texSubImage2D(...arguments)}catch(W){ge("WebGLState:",W)}}function B(){try{n.texSubImage3D(...arguments)}catch(W){ge("WebGLState:",W)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(W){ge("WebGLState:",W)}}function j(){try{n.compressedTexSubImage3D(...arguments)}catch(W){ge("WebGLState:",W)}}function Mt(){try{n.texStorage2D(...arguments)}catch(W){ge("WebGLState:",W)}}function Et(){try{n.texStorage3D(...arguments)}catch(W){ge("WebGLState:",W)}}function J(){try{n.texImage2D(...arguments)}catch(W){ge("WebGLState:",W)}}function mt(){try{n.texImage3D(...arguments)}catch(W){ge("WebGLState:",W)}}function Nt(W){return f[W]!==void 0?f[W]:n.getParameter(W)}function Ot(W,zt){f[W]!==zt&&(n.pixelStorei(W,zt),f[W]=zt)}function Ct(W){ce.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),ce.copy(W))}function Ut(W){Wt.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),Wt.copy(W))}function bt(W,zt){let xt=u.get(zt);xt===void 0&&(xt=new WeakMap,u.set(zt,xt));let kt=xt.get(W);kt===void 0&&(kt=n.getUniformBlockIndex(zt,W.name),xt.set(W,kt))}function Bt(W,zt){let kt=u.get(zt).get(W);h.get(zt)!==kt&&(n.uniformBlockBinding(zt,kt,W.__bindingPointIndex),h.set(zt,kt))}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),p={},f={},Q=null,ut={},d={},g=new WeakMap,v=[],m=null,_=!1,y=null,E=null,k=null,R=null,L=null,U=null,N=null,A=new me(0,0,0),I=0,F=!1,O=null,tt=null,et=null,X=null,st=null,ce.set(0,0,n.canvas.width,n.canvas.height),Wt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:ht,bindFramebuffer:At,drawBuffers:pt,useProgram:Ht,setBlending:Gt,setMaterial:gt,setFlipSided:jt,setCullFace:qt,setLineWidth:xe,setPolygonOffset:we,setScissorTest:de,activeTexture:V,bindTexture:D,unbindTexture:ct,compressedTexImage2D:dt,compressedTexImage3D:S,texImage2D:J,texImage3D:mt,pixelStorei:Ot,getParameter:Nt,updateUBOMapping:bt,uniformBlockBinding:Bt,texStorage2D:Mt,texStorage3D:Et,texSubImage2D:b,texSubImage3D:B,compressedTexSubImage2D:H,compressedTexSubImage3D:j,scissor:Ct,viewport:Ut,reset:ie}}function kS(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ce,p=new WeakMap,f=new Set,d,g=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,b){return v?new OffscreenCanvas(S,b):Do("canvas")}function _(S,b,B){let H=1,j=dt(S);if((j.width>B||j.height>B)&&(H=B/Math.max(j.width,j.height)),H<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let Mt=Math.floor(H*j.width),Et=Math.floor(H*j.height);d===void 0&&(d=m(Mt,Et));let J=b?m(Mt,Et):d;return J.width=Mt,J.height=Et,J.getContext("2d").drawImage(S,0,0,Mt,Et),pe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Mt+"x"+Et+")."),J}else return"data"in S&&pe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),S;return S}function y(S){return S.generateMipmaps}function E(S){n.generateMipmap(S)}function k(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(S,b,B,H,j,Mt=!1){if(S!==null){if(n[S]!==void 0)return n[S];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let Et;H&&(Et=t.get("EXT_texture_norm16"),Et||pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===n.RED&&(B===n.FLOAT&&(J=n.R32F),B===n.HALF_FLOAT&&(J=n.R16F),B===n.UNSIGNED_BYTE&&(J=n.R8),B===n.UNSIGNED_SHORT&&Et&&(J=Et.R16_EXT),B===n.SHORT&&Et&&(J=Et.R16_SNORM_EXT)),b===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.R8UI),B===n.UNSIGNED_SHORT&&(J=n.R16UI),B===n.UNSIGNED_INT&&(J=n.R32UI),B===n.BYTE&&(J=n.R8I),B===n.SHORT&&(J=n.R16I),B===n.INT&&(J=n.R32I)),b===n.RG&&(B===n.FLOAT&&(J=n.RG32F),B===n.HALF_FLOAT&&(J=n.RG16F),B===n.UNSIGNED_BYTE&&(J=n.RG8),B===n.UNSIGNED_SHORT&&Et&&(J=Et.RG16_EXT),B===n.SHORT&&Et&&(J=Et.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RG8UI),B===n.UNSIGNED_SHORT&&(J=n.RG16UI),B===n.UNSIGNED_INT&&(J=n.RG32UI),B===n.BYTE&&(J=n.RG8I),B===n.SHORT&&(J=n.RG16I),B===n.INT&&(J=n.RG32I)),b===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RGB8UI),B===n.UNSIGNED_SHORT&&(J=n.RGB16UI),B===n.UNSIGNED_INT&&(J=n.RGB32UI),B===n.BYTE&&(J=n.RGB8I),B===n.SHORT&&(J=n.RGB16I),B===n.INT&&(J=n.RGB32I)),b===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),B===n.UNSIGNED_INT&&(J=n.RGBA32UI),B===n.BYTE&&(J=n.RGBA8I),B===n.SHORT&&(J=n.RGBA16I),B===n.INT&&(J=n.RGBA32I)),b===n.RGB&&(B===n.UNSIGNED_SHORT&&Et&&(J=Et.RGB16_EXT),B===n.SHORT&&Et&&(J=Et.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),b===n.RGBA){let mt=Mt?Po:Le.getTransfer(j);B===n.FLOAT&&(J=n.RGBA32F),B===n.HALF_FLOAT&&(J=n.RGBA16F),B===n.UNSIGNED_BYTE&&(J=mt===He?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&Et&&(J=Et.RGBA16_EXT),B===n.SHORT&&Et&&(J=Et.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function L(S,b){let B;return S?b===null||b===mi||b===Xr?B=n.DEPTH24_STENCIL8:b===gi?B=n.DEPTH32F_STENCIL8:b===Wr&&(B=n.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===mi||b===Xr?B=n.DEPTH_COMPONENT24:b===gi?B=n.DEPTH_COMPONENT32F:b===Wr&&(B=n.DEPTH_COMPONENT16),B}function U(S,b){return y(S)===!0||S.isFramebufferTexture&&S.minFilter!==xn&&S.minFilter!==cn?Math.log2(Math.max(b.width,b.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?b.mipmaps.length:1}function N(S){let b=S.target;b.removeEventListener("dispose",N),I(b),b.isVideoTexture&&p.delete(b),b.isHTMLTexture&&f.delete(b)}function A(S){let b=S.target;b.removeEventListener("dispose",A),O(b)}function I(S){let b=i.get(S);if(b.__webglInit===void 0)return;let B=S.source,H=g.get(B);if(H){let j=H[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&F(S),Object.keys(H).length===0&&g.delete(B)}i.remove(S)}function F(S){let b=i.get(S);n.deleteTexture(b.__webglTexture);let B=S.source,H=g.get(B);delete H[b.__cacheKey],o.memory.textures--}function O(S){let b=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(b.__webglFramebuffer[H]))for(let j=0;j<b.__webglFramebuffer[H].length;j++)n.deleteFramebuffer(b.__webglFramebuffer[H][j]);else n.deleteFramebuffer(b.__webglFramebuffer[H]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[H])}else{if(Array.isArray(b.__webglFramebuffer))for(let H=0;H<b.__webglFramebuffer.length;H++)n.deleteFramebuffer(b.__webglFramebuffer[H]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let H=0;H<b.__webglColorRenderbuffer.length;H++)b.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[H]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=S.textures;for(let H=0,j=B.length;H<j;H++){let Mt=i.get(B[H]);Mt.__webglTexture&&(n.deleteTexture(Mt.__webglTexture),o.memory.textures--),i.remove(B[H])}i.remove(S)}let tt=0;function et(){tt=0}function X(){return tt}function st(S){tt=S}function yt(){let S=tt;return S>=s.maxTextures&&pe("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),tt+=1,S}function G(S){let b=[];return b.push(S.wrapS),b.push(S.wrapT),b.push(S.wrapR||0),b.push(S.magFilter),b.push(S.minFilter),b.push(S.anisotropy),b.push(S.internalFormat),b.push(S.format),b.push(S.type),b.push(S.generateMipmaps),b.push(S.premultiplyAlpha),b.push(S.flipY),b.push(S.unpackAlignment),b.push(S.colorSpace),b.join()}function ot(S,b){let B=i.get(S);if(S.isVideoTexture&&D(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&B.__version!==S.version){let H=S.image;if(H===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(B,S,b);return}}else S.isExternalTexture&&(B.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+b)}function Y(S,b){let B=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&B.__version!==S.version){ht(B,S,b);return}else S.isExternalTexture&&(B.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+b)}function Q(S,b){let B=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&B.__version!==S.version){ht(B,S,b);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+b)}function ut(S,b){let B=i.get(S);if(S.isCubeDepthTexture!==!0&&S.version>0&&B.__version!==S.version){At(B,S,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+b)}let Tt={[Rl]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[Cl]:n.MIRRORED_REPEAT},Dt={[xn]:n.NEAREST,[m0]:n.NEAREST_MIPMAP_NEAREST,[Ko]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[rc]:n.LINEAR_MIPMAP_NEAREST,[Is]:n.LINEAR_MIPMAP_LINEAR},ce={[_0]:n.NEVER,[w0]:n.ALWAYS,[v0]:n.LESS,[Hc]:n.LEQUAL,[b0]:n.EQUAL,[Gc]:n.GEQUAL,[M0]:n.GREATER,[S0]:n.NOTEQUAL};function Wt(S,b){if(b.type===gi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===cn||b.magFilter===rc||b.magFilter===Ko||b.magFilter===Is||b.minFilter===cn||b.minFilter===rc||b.minFilter===Ko||b.minFilter===Is)&&pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,Tt[b.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,Tt[b.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,Tt[b.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,Dt[b.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,Dt[b.minFilter]),b.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,ce[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===xn||b.minFilter!==Ko&&b.minFilter!==Is||b.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(S,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function te(S,b){let B=!1;S.__webglInit===void 0&&(S.__webglInit=!0,b.addEventListener("dispose",N));let H=b.source,j=g.get(H);j===void 0&&(j={},g.set(H,j));let Mt=G(b);if(Mt!==S.__cacheKey){j[Mt]===void 0&&(j[Mt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),j[Mt].usedTimes++;let Et=j[S.__cacheKey];Et!==void 0&&(j[S.__cacheKey].usedTimes--,Et.usedTimes===0&&F(b)),S.__cacheKey=Mt,S.__webglTexture=j[Mt].texture}return B}function K(S,b,B){return Math.floor(Math.floor(S/B)/b)}function Z(S,b,B,H){let Mt=S.updateRanges;if(Mt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,B,H,b.data);else{Mt.sort((Ot,Ct)=>Ot.start-Ct.start);let Et=0;for(let Ot=1;Ot<Mt.length;Ot++){let Ct=Mt[Et],Ut=Mt[Ot],bt=Ct.start+Ct.count,Bt=K(Ut.start,b.width,4),ie=K(Ct.start,b.width,4);Ut.start<=bt+1&&Bt===ie&&K(Ut.start+Ut.count-1,b.width,4)===Bt?Ct.count=Math.max(Ct.count,Ut.start+Ut.count-Ct.start):(++Et,Mt[Et]=Ut)}Mt.length=Et+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),mt=e.getParameter(n.UNPACK_SKIP_PIXELS),Nt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Ot=0,Ct=Mt.length;Ot<Ct;Ot++){let Ut=Mt[Ot],bt=Math.floor(Ut.start/4),Bt=Math.ceil(Ut.count/4),ie=bt%b.width,W=Math.floor(bt/b.width),zt=Bt,xt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),e.pixelStorei(n.UNPACK_SKIP_ROWS,W),e.texSubImage2D(n.TEXTURE_2D,0,ie,W,zt,xt,B,H,b.data)}S.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function ht(S,b,B){let H=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(H=n.TEXTURE_3D);let j=te(S,b),Mt=b.source;e.bindTexture(H,S.__webglTexture,n.TEXTURE0+B);let Et=i.get(Mt);if(Mt.version!==Et.__version||j===!0){if(e.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let xt=Le.getPrimaries(Le.workingColorSpace),kt=b.colorSpace===ts?null:Le.getPrimaries(b.colorSpace),Xt=b.colorSpace===ts||xt===kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let mt=_(b.image,!1,s.maxTextureSize);mt=ct(b,mt);let Nt=r.convert(b.format,b.colorSpace),Ot=r.convert(b.type),Ct=R(b.internalFormat,Nt,Ot,b.normalized,b.colorSpace,b.isVideoTexture);Wt(H,b);let Ut,bt=b.mipmaps,Bt=b.isVideoTexture!==!0,ie=Et.__version===void 0||j===!0,W=Mt.dataReady,zt=U(b,mt);if(b.isDepthTexture)Ct=L(b.format===Ps,b.type),ie&&(Bt?e.texStorage2D(n.TEXTURE_2D,1,Ct,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Ct,mt.width,mt.height,0,Nt,Ot,null));else if(b.isDataTexture)if(bt.length>0){Bt&&ie&&e.texStorage2D(n.TEXTURE_2D,zt,Ct,bt[0].width,bt[0].height);for(let xt=0,kt=bt.length;xt<kt;xt++)Ut=bt[xt],Bt?W&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Ut.width,Ut.height,Nt,Ot,Ut.data):e.texImage2D(n.TEXTURE_2D,xt,Ct,Ut.width,Ut.height,0,Nt,Ot,Ut.data);b.generateMipmaps=!1}else Bt?(ie&&e.texStorage2D(n.TEXTURE_2D,zt,Ct,mt.width,mt.height),W&&Z(b,mt,Nt,Ot)):e.texImage2D(n.TEXTURE_2D,0,Ct,mt.width,mt.height,0,Nt,Ot,mt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Bt&&ie&&e.texStorage3D(n.TEXTURE_2D_ARRAY,zt,Ct,bt[0].width,bt[0].height,mt.depth);for(let xt=0,kt=bt.length;xt<kt;xt++)if(Ut=bt[xt],b.format!==ii)if(Nt!==null)if(Bt){if(W)if(b.layerUpdates.size>0){let Xt=gf(Ut.width,Ut.height,b.format,b.type);for(let It of b.layerUpdates){let le=Ut.data.subarray(It*Xt/Ut.data.BYTES_PER_ELEMENT,(It+1)*Xt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,It,Ut.width,Ut.height,1,Nt,le)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Ut.width,Ut.height,mt.depth,Nt,Ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,Ct,Ut.width,Ut.height,mt.depth,0,Ut.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?W&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Ut.width,Ut.height,mt.depth,Nt,Ot,Ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,Ct,Ut.width,Ut.height,mt.depth,0,Nt,Ot,Ut.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Bt&&ie&&e.texStorage2D(n.TEXTURE_2D,zt,Ct,bt[0].width,bt[0].height);for(let xt=0,kt=bt.length;xt<kt;xt++)Ut=bt[xt],b.format!==ii?Nt!==null?Bt?W&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,Ut.width,Ut.height,Nt,Ut.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,Ct,Ut.width,Ut.height,0,Ut.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?W&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Ut.width,Ut.height,Nt,Ot,Ut.data):e.texImage2D(n.TEXTURE_2D,xt,Ct,Ut.width,Ut.height,0,Nt,Ot,Ut.data)}else if(b.isDataArrayTexture)if(Bt){if(ie&&e.texStorage3D(n.TEXTURE_2D_ARRAY,zt,Ct,mt.width,mt.height,mt.depth),W)if(b.layerUpdates.size>0){let xt=gf(mt.width,mt.height,b.format,b.type);for(let kt of b.layerUpdates){let Xt=mt.data.subarray(kt*xt/mt.data.BYTES_PER_ELEMENT,(kt+1)*xt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,kt,mt.width,mt.height,1,Nt,Ot,Xt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Nt,Ot,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ct,mt.width,mt.height,mt.depth,0,Nt,Ot,mt.data);else if(b.isData3DTexture)Bt?(ie&&e.texStorage3D(n.TEXTURE_3D,zt,Ct,mt.width,mt.height,mt.depth),W&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Nt,Ot,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Ct,mt.width,mt.height,mt.depth,0,Nt,Ot,mt.data);else if(b.isFramebufferTexture){if(ie)if(Bt)e.texStorage2D(n.TEXTURE_2D,zt,Ct,mt.width,mt.height);else{let xt=mt.width,kt=mt.height;for(let Xt=0;Xt<zt;Xt++)e.texImage2D(n.TEXTURE_2D,Xt,Ct,xt,kt,0,Nt,Ot,null),xt>>=1,kt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let xt=n.canvas;if(xt.hasAttribute("layoutsubtree")||xt.setAttribute("layoutsubtree","true"),mt.parentNode!==xt){xt.appendChild(mt),f.add(b),xt.onpaint=kt=>{let Xt=kt.changedElements;for(let It of f)Xt.includes(It.image)&&(It.needsUpdate=!0)},xt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,mt);else{let Xt=n.RGBA,It=n.RGBA,le=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xt,It,le,mt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(bt.length>0){if(Bt&&ie){let xt=dt(bt[0]);e.texStorage2D(n.TEXTURE_2D,zt,Ct,xt.width,xt.height)}for(let xt=0,kt=bt.length;xt<kt;xt++)Ut=bt[xt],Bt?W&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Nt,Ot,Ut):e.texImage2D(n.TEXTURE_2D,xt,Ct,Nt,Ot,Ut);b.generateMipmaps=!1}else if(Bt){if(ie){let xt=dt(mt);e.texStorage2D(n.TEXTURE_2D,zt,Ct,xt.width,xt.height)}W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,Ot,mt)}else e.texImage2D(n.TEXTURE_2D,0,Ct,Nt,Ot,mt);y(b)&&E(H),Et.__version=Mt.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function At(S,b,B){if(b.image.length!==6)return;let H=te(S,b),j=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+B);let Mt=i.get(j);if(j.version!==Mt.__version||H===!0){e.activeTexture(n.TEXTURE0+B);let Et=Le.getPrimaries(Le.workingColorSpace),J=b.colorSpace===ts?null:Le.getPrimaries(b.colorSpace),mt=b.colorSpace===ts||Et===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Nt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ot=b.image[0]&&b.image[0].isDataTexture,Ct=[];for(let It=0;It<6;It++)!Nt&&!Ot?Ct[It]=_(b.image[It],!0,s.maxCubemapSize):Ct[It]=Ot?b.image[It].image:b.image[It],Ct[It]=ct(b,Ct[It]);let Ut=Ct[0],bt=r.convert(b.format,b.colorSpace),Bt=r.convert(b.type),ie=R(b.internalFormat,bt,Bt,b.normalized,b.colorSpace),W=b.isVideoTexture!==!0,zt=Mt.__version===void 0||H===!0,xt=j.dataReady,kt=U(b,Ut);Wt(n.TEXTURE_CUBE_MAP,b);let Xt;if(Nt){W&&zt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,ie,Ut.width,Ut.height);for(let It=0;It<6;It++){Xt=Ct[It].mipmaps;for(let le=0;le<Xt.length;le++){let Kt=Xt[le];b.format!==ii?bt!==null?W?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,0,0,Kt.width,Kt.height,bt,Kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,ie,Kt.width,Kt.height,0,Kt.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,0,0,Kt.width,Kt.height,bt,Bt,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,ie,Kt.width,Kt.height,0,bt,Bt,Kt.data)}}}else{if(Xt=b.mipmaps,W&&zt){Xt.length>0&&kt++;let It=dt(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,ie,It.width,It.height)}for(let It=0;It<6;It++)if(Ot){W?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,Ct[It].width,Ct[It].height,bt,Bt,Ct[It].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,ie,Ct[It].width,Ct[It].height,0,bt,Bt,Ct[It].data);for(let le=0;le<Xt.length;le++){let Me=Xt[le].image[It].image;W?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,0,0,Me.width,Me.height,bt,Bt,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,ie,Me.width,Me.height,0,bt,Bt,Me.data)}}else{W?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,bt,Bt,Ct[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,ie,bt,Bt,Ct[It]);for(let le=0;le<Xt.length;le++){let Kt=Xt[le];W?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,0,0,bt,Bt,Kt.image[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,ie,bt,Bt,Kt.image[It])}}}y(b)&&E(n.TEXTURE_CUBE_MAP),Mt.__version=j.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function pt(S,b,B,H,j,Mt){let Et=r.convert(B.format,B.colorSpace),J=r.convert(B.type),mt=R(B.internalFormat,Et,J,B.normalized,B.colorSpace),Nt=i.get(b),Ot=i.get(B);if(Ot.__renderTarget=b,!Nt.__hasExternalTextures){let Ct=Math.max(1,b.width>>Mt),Ut=Math.max(1,b.height>>Mt);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,Mt,mt,Ct,Ut,b.depth,0,Et,J,null):e.texImage2D(j,Mt,mt,Ct,Ut,0,Et,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,S),V(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,j,Ot.__webglTexture,0,de(b)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,j,Ot.__webglTexture,Mt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(S,b,B){if(n.bindRenderbuffer(n.RENDERBUFFER,S),b.depthBuffer){let H=b.depthTexture,j=H&&H.isDepthTexture?H.type:null,Mt=L(b.stencilBuffer,j),Et=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;V(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de(b),Mt,b.width,b.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,de(b),Mt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,S)}else{let H=b.textures;for(let j=0;j<H.length;j++){let Mt=H[j],Et=r.convert(Mt.format,Mt.colorSpace),J=r.convert(Mt.type),mt=R(Mt.internalFormat,Et,J,Mt.normalized,Mt.colorSpace);V(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de(b),mt,b.width,b.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,de(b),mt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,mt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ne(S,b,B){let H=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,S),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(b.depthTexture);if(j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H){if(j.__webglInit===void 0&&(j.__webglInit=!0,b.depthTexture.addEventListener("dispose",N)),j.__webglTexture===void 0){j.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,b.depthTexture);let Nt=r.convert(b.depthTexture.format),Ot=r.convert(b.depthTexture.type),Ct;b.depthTexture.format===Ii?Ct=n.DEPTH_COMPONENT24:b.depthTexture.format===Ps&&(Ct=n.DEPTH24_STENCIL8);for(let Ut=0;Ut<6;Ut++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Ct,b.width,b.height,0,Nt,Ot,null)}}else ot(b.depthTexture,0);let Mt=j.__webglTexture,Et=de(b),J=H?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,mt=b.depthTexture.format===Ps?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ii)V(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,J,Mt,0,Et):n.framebufferTexture2D(n.FRAMEBUFFER,mt,J,Mt,0);else if(b.depthTexture.format===Ps)V(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,J,Mt,0,Et):n.framebufferTexture2D(n.FRAMEBUFFER,mt,J,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(S){let b=i.get(S),B=S.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==S.depthTexture){let H=S.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),H){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,H.removeEventListener("dispose",j)};H.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=H}if(S.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let H=0;H<6;H++)ne(b.__webglFramebuffer[H],S,H);else{let H=S.texture.mipmaps;H&&H.length>0?ne(b.__webglFramebuffer[0],S,0):ne(b.__webglFramebuffer,S,0)}else if(B){b.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[H]),b.__webglDepthbuffer[H]===void 0)b.__webglDepthbuffer[H]=n.createRenderbuffer(),Ht(b.__webglDepthbuffer[H],S,!1);else{let j=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=b.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,Mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,Mt)}}else{let H=S.texture.mipmaps;if(H&&H.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ht(b.__webglDepthbuffer,S,!1);else{let j=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,Mt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(S,b,B){let H=i.get(S);b!==void 0&&pt(H.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Jt(S)}function gt(S){let b=S.texture,B=i.get(S),H=i.get(b);S.addEventListener("dispose",A);let j=S.textures,Mt=S.isWebGLCubeRenderTarget===!0,Et=j.length>1;if(Et||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=b.version,o.memory.textures++),Mt){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let mt=0;mt<b.mipmaps.length;mt++)B.__webglFramebuffer[J][mt]=n.createFramebuffer()}else B.__webglFramebuffer[J]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)B.__webglFramebuffer[J]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Et)for(let J=0,mt=j.length;J<mt;J++){let Nt=i.get(j[J]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),o.memory.textures++)}if(S.samples>0&&V(S)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let mt=j[J];B.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let Nt=r.convert(mt.format,mt.colorSpace),Ot=r.convert(mt.type),Ct=R(mt.internalFormat,Nt,Ot,mt.normalized,mt.colorSpace,S.isXRRenderTarget===!0),Ut=de(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,Ct,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,B.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Ht(B.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)pt(B.__webglFramebuffer[J][mt],S,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt);else pt(B.__webglFramebuffer[J],S,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(b)&&E(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let J=0,mt=j.length;J<mt;J++){let Nt=j[J],Ot=i.get(Nt),Ct=n.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(Ct=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,Ot.__webglTexture),Wt(Ct,Nt),pt(B.__webglFramebuffer,S,Nt,n.COLOR_ATTACHMENT0+J,Ct,0),y(Nt)&&E(Ct)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(J=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,H.__webglTexture),Wt(J,b),b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)pt(B.__webglFramebuffer[mt],S,b,n.COLOR_ATTACHMENT0,J,mt);else pt(B.__webglFramebuffer,S,b,n.COLOR_ATTACHMENT0,J,0);y(b)&&E(J),e.unbindTexture()}S.depthBuffer&&Jt(S)}function jt(S){let b=S.textures;for(let B=0,H=b.length;B<H;B++){let j=b[B];if(y(j)){let Mt=k(S),Et=i.get(j).__webglTexture;e.bindTexture(Mt,Et),E(Mt),e.unbindTexture()}}}let qt=[],xe=[];function we(S){if(S.samples>0){if(V(S)===!1){let b=S.textures,B=S.width,H=S.height,j=n.COLOR_BUFFER_BIT,Mt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=i.get(S),J=b.length>1;if(J)for(let Nt=0;Nt<b.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);let mt=S.texture.mipmaps;mt&&mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Nt=0;Nt<b.length;Nt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Et.__webglColorRenderbuffer[Nt]);let Ot=i.get(b[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ot,0)}n.blitFramebuffer(0,0,B,H,0,0,B,H,j,n.NEAREST),h===!0&&(qt.length=0,xe.length=0,qt.push(n.COLOR_ATTACHMENT0+Nt),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&(qt.push(Mt),xe.push(Mt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,xe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let Nt=0;Nt<b.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Et.__webglColorRenderbuffer[Nt]);let Ot=i.get(b[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,Ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&h){let b=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function de(S){return Math.min(s.maxSamples,S.samples)}function V(S){let b=i.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function D(S){let b=o.render.frame;p.get(S)!==b&&(p.set(S,b),S.update())}function ct(S,b){let B=S.colorSpace,H=S.format,j=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||B!==Io&&B!==ts&&(Le.getTransfer(B)===He?(H!==ii||j!==Kn)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",B)),b}function dt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(u.width=S.naturalWidth||S.width,u.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(u.width=S.displayWidth,u.height=S.displayHeight):(u.width=S.width,u.height=S.height),u}this.allocateTextureUnit=yt,this.resetTextureUnits=et,this.getTextureUnits=X,this.setTextureUnits=st,this.setTexture2D=ot,this.setTexture2DArray=Y,this.setTexture3D=Q,this.setTextureCube=ut,this.rebindTextures=Gt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=V,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function OS(n,t){function e(i,s=ts){let r,o=Le.getTransfer(s);if(i===Kn)return n.UNSIGNED_BYTE;if(i===ac)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===of)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nf)return n.BYTE;if(i===sf)return n.SHORT;if(i===Wr)return n.UNSIGNED_SHORT;if(i===oc)return n.INT;if(i===mi)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===xi)return n.HALF_FLOAT;if(i===af)return n.ALPHA;if(i===lf)return n.RGB;if(i===ii)return n.RGBA;if(i===Ii)return n.DEPTH_COMPONENT;if(i===Ps)return n.DEPTH_STENCIL;if(i===cf)return n.RED;if(i===cc)return n.RED_INTEGER;if(i===Ls)return n.RG;if(i===uc)return n.RG_INTEGER;if(i===hc)return n.RGBA_INTEGER;if(i===Qo||i===ta||i===ea||i===na)if(o===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fc||i===dc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gc||i===xc||i===yc||i===_c||i===vc||i===ia||i===bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===gc||i===xc)return o===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===_c)return r.COMPRESSED_R11_EAC;if(i===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ia)return r.COMPRESSED_RG11_EAC;if(i===bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Mc||i===Sc||i===wc||i===Ac||i===Ec||i===Tc||i===Rc||i===Cc||i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ac)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ec)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ic)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fc||i===kc||i===Oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Fc)return o===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zc||i===Bc||i===sa||i===Vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var zS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BS=`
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

}`,Uf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Rn({vertexShader:zS,fragmentShader:BS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new Xo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ff=class extends Pi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",h=1,u=null,p=null,f=null,d=null,g=null,v=null,m=typeof XRWebGLBinding<"u",_=new Uf,y={},E=e.getContextAttributes(),k=null,R=null,L=[],U=[],N=new Ce,A=null,I=null,F=new Tn;F.viewport=new nn;let O=new Tn;O.viewport=new nn;let tt=[F,O],et=new ec,X=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Z=L[K];return Z===void 0&&(Z=new Or,L[K]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(K){let Z=L[K];return Z===void 0&&(Z=new Or,L[K]=Z),Z.getGripSpace()},this.getHand=function(K){let Z=L[K];return Z===void 0&&(Z=new Or,L[K]=Z),Z.getHandSpace()};function yt(K){let Z=U.indexOf(K.inputSource);if(Z===-1)return;let ht=L[Z];ht!==void 0&&(ht.update(K.inputSource,K.frame,u||o),ht.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){s.removeEventListener("select",yt),s.removeEventListener("selectstart",yt),s.removeEventListener("selectend",yt),s.removeEventListener("squeeze",yt),s.removeEventListener("squeezestart",yt),s.removeEventListener("squeezeend",yt),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ot);for(let K=0;K<L.length;K++){let Z=U[K];Z!==null&&(U[K]=null,L[K].disconnect(Z))}X=null,st=null,_.reset();for(let K in y)delete y[K];if(t.setRenderTarget(k),g=null,d=null,f=null,s=null,R=null,te.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(N.width,N.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(k=t.getRenderTarget(),s.addEventListener("select",yt),s.addEventListener("selectstart",yt),s.addEventListener("selectend",yt),s.addEventListener("squeeze",yt),s.addEventListener("squeezestart",yt),s.addEventListener("squeezeend",yt),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ot),E.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(N),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,At=null,pt=null;E.depth&&(pt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=E.stencil?Ps:Ii,At=E.stencil?Xr:mi);let Ht={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),R=new Wn(d.textureWidth,d.textureHeight,{format:ii,type:Kn,depthTexture:new ws(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ht={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),R=new Wn(g.framebufferWidth,g.framebufferHeight,{format:ii,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ot(K){for(let Z=0;Z<K.removed.length;Z++){let ht=K.removed[Z],At=U.indexOf(ht);At>=0&&(U[At]=null,L[At].disconnect(ht))}for(let Z=0;Z<K.added.length;Z++){let ht=K.added[Z],At=U.indexOf(ht);if(At===-1){for(let Ht=0;Ht<L.length;Ht++)if(Ht>=U.length){U.push(ht),At=Ht;break}else if(U[Ht]===null){U[Ht]=ht,At=Ht;break}if(At===-1)break}let pt=L[At];pt&&pt.connect(ht)}}let Y=new nt,Q=new nt;function ut(K,Z,ht){Y.setFromMatrixPosition(Z.matrixWorld),Q.setFromMatrixPosition(ht.matrixWorld);let At=Y.distanceTo(Q),pt=Z.projectionMatrix.elements,Ht=ht.projectionMatrix.elements,ne=pt[14]/(pt[10]-1),Jt=pt[14]/(pt[10]+1),Gt=(pt[9]+1)/pt[5],gt=(pt[9]-1)/pt[5],jt=(pt[8]-1)/pt[0],qt=(Ht[8]+1)/Ht[0],xe=ne*jt,we=ne*qt,de=At/(-jt+qt),V=de*-jt;if(Z.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(V),K.translateZ(de),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),pt[10]===-1)K.projectionMatrix.copy(Z.projectionMatrix),K.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let D=ne+de,ct=Jt+de,dt=xe-V,S=we+(At-V),b=Gt*Jt/ct*D,B=gt*Jt/ct*D;K.projectionMatrix.makePerspective(dt,S,b,B,D,ct),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Tt(K,Z){Z===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Z.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Z=K.near,ht=K.far;_.texture!==null&&(_.depthNear>0&&(Z=_.depthNear),_.depthFar>0&&(ht=_.depthFar)),et.near=O.near=F.near=Z,et.far=O.far=F.far=ht,(X!==et.near||st!==et.far)&&(s.updateRenderState({depthNear:et.near,depthFar:et.far}),X=et.near,st=et.far),et.layers.mask=K.layers.mask|6,F.layers.mask=et.layers.mask&-5,O.layers.mask=et.layers.mask&-3;let At=K.parent,pt=et.cameras;Tt(et,At);for(let Ht=0;Ht<pt.length;Ht++)Tt(pt[Ht],At);pt.length===2?ut(et,F,O):et.projectionMatrix.copy(F.projectionMatrix),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),Dt(K,et,At)};function Dt(K,Z,ht){ht===null?K.matrix.copy(Z.matrixWorld):(K.matrix.copy(ht.matrixWorld),K.matrix.invert(),K.matrix.multiply(Z.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Z.projectionMatrix),K.projectionMatrixInverse.copy(Z.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Pl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return et},this.getFoveation=function(){if(!(d===null&&g===null))return h},this.setFoveation=function(K){h=K,d!==null&&(d.fixedFoveation=K),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(et)},this.getCameraTexture=function(K){return y[K]};let ce=null;function Wt(K,Z){if(p=Z.getViewerPose(u||o),v=Z,p!==null){let ht=p.views;g!==null&&(t.setRenderTargetFramebuffer(R,g.framebuffer),t.setRenderTarget(R));let At=!1;ht.length!==et.cameras.length&&(et.cameras.length=0,At=!0);for(let Jt=0;Jt<ht.length;Jt++){let Gt=ht[Jt],gt=null;if(g!==null)gt=g.getViewport(Gt);else{let qt=f.getViewSubImage(d,Gt);gt=qt.viewport,Jt===0&&(t.setRenderTargetTextures(R,qt.colorTexture,qt.depthStencilTexture),t.setRenderTarget(R))}let jt=tt[Jt];jt===void 0&&(jt=new Tn,jt.layers.enable(Jt),jt.viewport=new nn,tt[Jt]=jt),jt.matrix.fromArray(Gt.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(Gt.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(gt.x,gt.y,gt.width,gt.height),Jt===0&&(et.matrix.copy(jt.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale)),At===!0&&et.cameras.push(jt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=i.getBinding();let Jt=f.getDepthInformation(ht[0]);Jt&&Jt.isValid&&Jt.texture&&_.init(Jt,s.renderState)}if(pt&&pt.includes("camera-access")&&m){t.state.unbindTexture(),f=i.getBinding();for(let Jt=0;Jt<ht.length;Jt++){let Gt=ht[Jt].camera;if(Gt){let gt=y[Gt];gt||(gt=new Wo,y[Gt]=gt);let jt=f.getCameraImage(Gt);gt.sourceTexture=jt}}}}for(let ht=0;ht<L.length;ht++){let At=U[ht],pt=L[ht];At!==null&&pt!==void 0&&pt.update(At,Z,u||o)}ce&&ce(K,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),v=null}let te=new eg;te.setAnimationLoop(Wt),this.setAnimationLoop=function(K){ce=K},this.dispose=function(){}}},VS=new Je,ag=new ve;ag.set(-1,0,0,0,1,0,0,0,1);function HS(n,t){function e(_,y){_.matrixAutoUpdate===!0&&_.updateMatrix(),y.value.copy(_.matrix)}function i(_,y){y.color.getRGB(_.fogColor.value,df(n)),y.isFog?(_.fogNear.value=y.near,_.fogFar.value=y.far):y.isFogExp2&&(_.fogDensity.value=y.density)}function s(_,y,E,k,R){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(_,y):y.isMeshLambertMaterial?(r(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(_,y),f(_,y)):y.isMeshPhongMaterial?(r(_,y),p(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(_,y),d(_,y),y.isMeshPhysicalMaterial&&g(_,y,R)):y.isMeshMatcapMaterial?(r(_,y),v(_,y)):y.isMeshDepthMaterial?r(_,y):y.isMeshDistanceMaterial?(r(_,y),m(_,y)):y.isMeshNormalMaterial?r(_,y):y.isLineBasicMaterial?(o(_,y),y.isLineDashedMaterial&&a(_,y)):y.isPointsMaterial?h(_,y,E,k):y.isSpriteMaterial?u(_,y):y.isShadowMaterial?(_.color.value.copy(y.color),_.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(_,y){_.opacity.value=y.opacity,y.color&&_.diffuse.value.copy(y.color),y.emissive&&_.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(_.map.value=y.map,e(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,e(y.alphaMap,_.alphaMapTransform)),y.bumpMap&&(_.bumpMap.value=y.bumpMap,e(y.bumpMap,_.bumpMapTransform),_.bumpScale.value=y.bumpScale,y.side===Fn&&(_.bumpScale.value*=-1)),y.normalMap&&(_.normalMap.value=y.normalMap,e(y.normalMap,_.normalMapTransform),_.normalScale.value.copy(y.normalScale),y.side===Fn&&_.normalScale.value.negate()),y.displacementMap&&(_.displacementMap.value=y.displacementMap,e(y.displacementMap,_.displacementMapTransform),_.displacementScale.value=y.displacementScale,_.displacementBias.value=y.displacementBias),y.emissiveMap&&(_.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,_.emissiveMapTransform)),y.specularMap&&(_.specularMap.value=y.specularMap,e(y.specularMap,_.specularMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest);let E=t.get(y),k=E.envMap,R=E.envMapRotation;k&&(_.envMap.value=k,_.envMapRotation.value.setFromMatrix4(VS.makeRotationFromEuler(R)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(ag),_.reflectivity.value=y.reflectivity,_.ior.value=y.ior,_.refractionRatio.value=y.refractionRatio),y.lightMap&&(_.lightMap.value=y.lightMap,_.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,_.lightMapTransform)),y.aoMap&&(_.aoMap.value=y.aoMap,_.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,_.aoMapTransform))}function o(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,y.map&&(_.map.value=y.map,e(y.map,_.mapTransform))}function a(_,y){_.dashSize.value=y.dashSize,_.totalSize.value=y.dashSize+y.gapSize,_.scale.value=y.scale}function h(_,y,E,k){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.size.value=y.size*E,_.scale.value=k*.5,y.map&&(_.map.value=y.map,e(y.map,_.uvTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,e(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function u(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.rotation.value=y.rotation,y.map&&(_.map.value=y.map,e(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,e(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function p(_,y){_.specular.value.copy(y.specular),_.shininess.value=Math.max(y.shininess,1e-4)}function f(_,y){y.gradientMap&&(_.gradientMap.value=y.gradientMap)}function d(_,y){_.metalness.value=y.metalness,y.metalnessMap&&(_.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,_.metalnessMapTransform)),_.roughness.value=y.roughness,y.roughnessMap&&(_.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,_.roughnessMapTransform)),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)}function g(_,y,E){_.ior.value=y.ior,y.sheen>0&&(_.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),_.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(_.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,_.sheenColorMapTransform)),y.sheenRoughnessMap&&(_.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,_.sheenRoughnessMapTransform))),y.clearcoat>0&&(_.clearcoat.value=y.clearcoat,_.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(_.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,_.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(_.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Fn&&_.clearcoatNormalScale.value.negate())),y.dispersion>0&&(_.dispersion.value=y.dispersion),y.retroreflectivity>0&&(_.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(_.iridescence.value=y.iridescence,_.iridescenceIOR.value=y.iridescenceIOR,_.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(_.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,_.iridescenceMapTransform)),y.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),y.transmission>0&&(_.transmission.value=y.transmission,_.transmissionSamplerMap.value=E.texture,_.transmissionSamplerSize.value.set(E.width,E.height),y.transmissionMap&&(_.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,_.transmissionMapTransform)),_.thickness.value=y.thickness,y.thicknessMap&&(_.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=y.attenuationDistance,_.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(_.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(_.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=y.specularIntensity,_.specularColor.value.copy(y.specularColor),y.specularColorMap&&(_.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,_.specularColorMapTransform)),y.specularIntensityMap&&(_.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,_.specularIntensityMapTransform))}function v(_,y){y.matcap&&(_.matcap.value=y.matcap)}function m(_,y){let E=t.get(y).light;_.referencePosition.value.setFromMatrixPosition(E.matrixWorld),_.nearDistance.value=E.shadow.camera.near,_.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function GS(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(R,L){let U=L.program;i.uniformBlockBinding(R,U)}function u(R,L){let U=s[R.id];U===void 0&&(_(R),U=p(R),s[R.id]=U,R.addEventListener("dispose",E));let N=L.program;i.updateUBOMapping(R,N);let A=t.render.frame;r[R.id]!==A&&(d(R),r[R.id]=A)}function p(R){let L=f();R.__bindingPointIndex=L;let U=n.createBuffer(),N=R.__size,A=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,U),n.bufferData(n.UNIFORM_BUFFER,N,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,L,U),U}function f(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return ge("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(R){let L=s[R.id],U=R.uniforms,N=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,L);for(let A=0,I=U.length;A<I;A++){let F=U[A];if(Array.isArray(F))for(let O=0,tt=F.length;O<tt;O++)g(F[O],A,O,N);else g(F,A,0,N)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(R,L,U,N){if(m(R,L,U,N)===!0){let A=R.__offset,I=R.value;if(Array.isArray(I)){let F=0;for(let O=0;O<I.length;O++){let tt=I[O],et=y(tt);v(tt,R.__data,F),typeof tt!="number"&&typeof tt!="boolean"&&!tt.isMatrix3&&!ArrayBuffer.isView(tt)&&(F+=et.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(I,R.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,R.__data)}}function v(R,L,U){typeof R=="number"||typeof R=="boolean"?L[0]=R:R.isMatrix3?(L[0]=R.elements[0],L[1]=R.elements[1],L[2]=R.elements[2],L[3]=0,L[4]=R.elements[3],L[5]=R.elements[4],L[6]=R.elements[5],L[7]=0,L[8]=R.elements[6],L[9]=R.elements[7],L[10]=R.elements[8],L[11]=0):ArrayBuffer.isView(R)?L.set(new R.constructor(R.buffer,R.byteOffset,L.length)):R.toArray(L,U)}function m(R,L,U,N){let A=R.value,I=L+"_"+U;if(N[I]===void 0)return typeof A=="number"||typeof A=="boolean"?N[I]=A:ArrayBuffer.isView(A)?N[I]=A.slice():N[I]=A.clone(),!0;{let F=N[I];if(typeof A=="number"||typeof A=="boolean"){if(F!==A)return N[I]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(F.equals(A)===!1)return F.copy(A),!0}}return!1}function _(R){let L=R.uniforms,U=0,N=16;for(let I=0,F=L.length;I<F;I++){let O=Array.isArray(L[I])?L[I]:[L[I]];for(let tt=0,et=O.length;tt<et;tt++){let X=O[tt],st=Array.isArray(X.value)?X.value:[X.value];for(let yt=0,G=st.length;yt<G;yt++){let ot=st[yt],Y=y(ot),Q=U%N,ut=Q%Y.boundary,Tt=Q+ut;U+=ut,Tt!==0&&N-Tt<Y.storage&&(U+=N-Tt),X.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=U,U+=Y.storage}}}let A=U%N;return A>0&&(U+=N-A),R.__size=U,R.__cache={},this}function y(R){let L={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(L.boundary=4,L.storage=4):R.isVector2?(L.boundary=8,L.storage=8):R.isVector3||R.isColor?(L.boundary=16,L.storage=12):R.isVector4?(L.boundary=16,L.storage=16):R.isMatrix3?(L.boundary=48,L.storage=48):R.isMatrix4?(L.boundary=64,L.storage=64):R.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(L.boundary=16,L.storage=R.byteLength):pe("WebGLRenderer: Unsupported uniform value type.",R),L}function E(R){let L=R.target;L.removeEventListener("dispose",E);let U=o.indexOf(L.__bindingPointIndex);o.splice(U,1),n.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function k(){for(let R in s)n.deleteBuffer(s[R]);o=[],s={},r={}}return{bind:h,update:u,dispose:k}}var WS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function XS(){return Fi===null&&(Fi=new Fl(WS,16,16,Ls,xi),Fi.name="DFG_LUT",Fi.minFilter=cn,Fi.magFilter=cn,Fi.wrapS=Ci,Fi.wrapT=Ci,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var $c=class{constructor(t={}){let{canvas:e=A0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:g=Kn}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;let m=g,_=new Set([hc,uc,cc]),y=new Set([Kn,mi,Wr,Xr,ac,lc]),E=new Uint32Array(4),k=new Int32Array(4),R=new nt,L=null,U=null,N=[],A=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,O=!1,tt=null,et=null,X=null,st=null;this._outputColorSpace=en;let yt=0,G=0,ot=null,Y=-1,Q=null,ut=new nn,Tt=new nn,Dt=null,ce=new me(0),Wt=0,te=e.width,K=e.height,Z=1,ht=null,At=null,pt=new nn(0,0,te,K),Ht=new nn(0,0,te,K),ne=!1,Jt=new Vo,Gt=!1,gt=!1,jt=new Je,qt=new nt,xe=new nn,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function V(){return ot===null?Z:1}let D=i;function ct(P,q){return e.getContext(P,q)}let dt,S,b,B,H,j,Mt,Et,J,mt,Nt,Ot,Ct,Ut,bt,Bt,ie,W,zt,xt,kt,Xt,It;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Me,!1),e.addEventListener("webglcontextrestored",Ie,!1),e.addEventListener("webglcontextcreationerror",In,!1),D===null){let q="webgl2";if(D=ct(q,P),D===null)throw ct(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(P){throw e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",Ie,!1),e.removeEventListener("webglcontextcreationerror",In,!1),ge("WebGLRenderer: "+P.message),P}function le(){dt=new KM(D),dt.init(),kt=new OS(D,dt),S=new HM(D,dt,t,kt),b=new FS(D,dt),S.reversedDepthBuffer&&d&&b.buffers.depth.setReversed(!0),et=D.createFramebuffer(),X=D.createFramebuffer(),st=D.createFramebuffer(),B=new e1(D),H=new MS,j=new kS(D,dt,b,H,S,kt,B),Mt=new JM(F),Et=new iv(D),Xt=new BM(D,Et),J=new QM(D,Et,B,Xt),mt=new i1(D,J,Et,Xt,B),W=new n1(D,S,j),bt=new GM(H),Nt=new bS(F,Mt,dt,S,Xt,bt),Ot=new HS(F,H),Ct=new wS,Ut=new IS(dt),ie=new zM(F,Mt,b,mt,v,h),Bt=new US(F,mt,S),It=new GS(D,B,S,b),zt=new VM(D,dt,B),xt=new t1(D,dt,B),B.programs=Nt.programs,F.capabilities=S,F.extensions=dt,F.properties=H,F.renderLists=Ct,F.shadowMap=Bt,F.state=b,F.info=B}m!==Kn&&(I=new r1(m,e.width,e.height,a,s,r));let Kt=new Ff(F,D);this.xr=Kt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let P=dt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=dt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(P){P!==void 0&&(Z=P,this.setSize(te,K,!1))},this.getSize=function(P){return P.set(te,K)},this.setSize=function(P,q,lt=!0){if(Kt.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}te=P,K=q,e.width=Math.floor(P*Z),e.height=Math.floor(q*Z),lt===!0&&(e.style.width=P+"px",e.style.height=q+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(te*Z,K*Z).floor()},this.setDrawingBufferSize=function(P,q,lt){te=P,K=q,Z=lt,e.width=Math.floor(P*lt),e.height=Math.floor(q*lt),this.setViewport(0,0,P,q)},this.setEffects=function(P){if(m===Kn){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let q=0;q<P.length;q++)if(P[q].isOutputPass===!0){pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ut)},this.getViewport=function(P){return P.copy(pt)},this.setViewport=function(P,q,lt,at){P.isVector4?pt.set(P.x,P.y,P.z,P.w):pt.set(P,q,lt,at),b.viewport(ut.copy(pt).multiplyScalar(Z).round())},this.getScissor=function(P){return P.copy(Ht)},this.setScissor=function(P,q,lt,at){P.isVector4?Ht.set(P.x,P.y,P.z,P.w):Ht.set(P,q,lt,at),b.scissor(Tt.copy(Ht).multiplyScalar(Z).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(P){b.setScissorTest(ne=P)},this.setOpaqueSort=function(P){ht=P},this.setTransparentSort=function(P){At=P},this.getClearColor=function(P){return P.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,lt=!0){let at=0;if(P){let rt=!1;if(ot!==null){let Yt=ot.texture.format;rt=_.has(Yt)}if(rt){let Yt=ot.texture.type,ee=y.has(Yt),$t=ie.getClearColor(),Lt=ie.getClearAlpha(),oe=$t.r,Se=$t.g,Ae=$t.b;ee?(E[0]=oe,E[1]=Se,E[2]=Ae,E[3]=Lt,D.clearBufferuiv(D.COLOR,0,E)):(k[0]=oe,k[1]=Se,k[2]=Ae,k[3]=Lt,D.clearBufferiv(D.COLOR,0,k))}else at|=D.COLOR_BUFFER_BIT}q&&(at|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(at|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&D.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),tt=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",Ie,!1),e.removeEventListener("webglcontextcreationerror",In,!1),ie.dispose(),Ct.dispose(),Ut.dispose(),H.dispose(),Mt.dispose(),mt.dispose(),Xt.dispose(),It.dispose(),Nt.dispose(),Kt.dispose(),Kt.removeEventListener("sessionstart",Da),Kt.removeEventListener("sessionend",os),oi.stop()};function Me(P){P.preventDefault(),No("WebGLRenderer: Context Lost."),O=!0}function Ie(){No("WebGLRenderer: Context Restored."),O=!1;let P=B.autoReset,q=Bt.enabled,lt=Bt.autoUpdate,at=Bt.needsUpdate,rt=Bt.type;le(),B.autoReset=P,Bt.enabled=q,Bt.autoUpdate=lt,Bt.needsUpdate=at,Bt.type=rt}function In(P){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Pn(P){let q=P.target;q.removeEventListener("dispose",Pn),Ou(q)}function Ou(P){Hi(P),H.remove(P)}function Hi(P){let q=H.get(P).programs;q!==void 0&&(q.forEach(function(lt){Nt.releaseProgram(lt)}),P.isShaderMaterial&&Nt.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,lt,at,rt,Yt){q===null&&(q=we);let ee=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,$t=Na(P,q,lt,at,rt);b.setMaterial(at,ee);let Lt=lt.index,oe=1;if(at.wireframe===!0){if(Lt=J.getWireframeAttribute(lt),Lt===void 0)return;oe=2}let Se=lt.drawRange,Ae=lt.attributes.position,se=Se.start*oe,Ee=(Se.start+Se.count)*oe;Yt!==null&&(se=Math.max(se,Yt.start*oe),Ee=Math.min(Ee,(Yt.start+Yt.count)*oe)),Lt!==null?(se=Math.max(se,0),Ee=Math.min(Ee,Lt.count)):Ae!=null&&(se=Math.max(se,0),Ee=Math.min(Ee,Ae.count));let We=Ee-se;if(We<0||We===1/0)return;Xt.setup(rt,at,$t,lt,Lt);let Oe,Ve=zt;if(Lt!==null&&(Oe=Et.get(Lt),Ve=xt,Ve.setIndex(Oe)),rt.isMesh)at.wireframe===!0?(b.setLineWidth(at.wireframeLinewidth*V()),Ve.setMode(D.LINES)):Ve.setMode(D.TRIANGLES);else if(rt.isLine){let hn=at.linewidth;hn===void 0&&(hn=1),b.setLineWidth(hn*V()),rt.isLineSegments?Ve.setMode(D.LINES):rt.isLineLoop?Ve.setMode(D.LINE_LOOP):Ve.setMode(D.LINE_STRIP)}else rt.isPoints?Ve.setMode(D.POINTS):rt.isSprite&&Ve.setMode(D.TRIANGLES);if(rt.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Ve.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let hn=rt._multiDrawStarts,Qt=rt._multiDrawCounts,vn=rt._multiDrawCount,De=Lt?Et.get(Lt).bytesPerElement:1,wn=H.get(at).currentProgram.getUniforms();for(let Ln=0;Ln<vn;Ln++)wn.setValue(D,"_gl_DrawID",Ln),Ve.render(hn[Ln]/De,Qt[Ln])}else if(rt.isInstancedMesh)Ve.renderInstances(se,We,rt.count);else if(lt.isInstancedBufferGeometry){let hn=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Qt=Math.min(lt.instanceCount,hn);Ve.renderInstances(se,We,Qt)}else Ve.render(se,We)};function rr(P,q,lt,at){tt!==null&&P.isNodeMaterial&&tt.setObject(at,P),Gt===!0&&bt.setState(P,lt,!1),P.transparent===!0&&P.side===ni&&P.forceSinglePass===!1?(P.side=Fn,P.needsUpdate=!0,ar(P,q,at),P.side=Rs,P.needsUpdate=!0,ar(P,q,at),P.side=ni):ar(P,q,at)}this.compile=function(P,q,lt=null){lt===null&&(lt=P),tt!==null&&tt.renderStart(P,q,lt),U=Ut.get(lt),U.init(q),A.push(U),lt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(q.layers)&&(U.pushLight(rt),rt.castShadow&&U.pushShadow(rt))}),P!==lt&&P.traverseVisible(function(rt){rt.isLight&&rt.layers.test(q.layers)&&(U.pushLight(rt),rt.castShadow&&U.pushShadow(rt))}),U.setupLights(),tt!==null&&tt.updateLights(U.state.lightsArray),gt=this.localClippingEnabled,Gt=bt.init(this.clippingPlanes,gt),Gt===!0&&bt.setGlobalState(this.clippingPlanes,q),tt!==null&&Bt.render(U.state.shadowsArray,lt,q);let at=new Set;return P.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Yt=rt.material;if(Yt)if(Array.isArray(Yt))for(let ee=0;ee<Yt.length;ee++){let $t=Yt[ee];rr($t,lt,q,rt),at.add($t)}else rr(Yt,lt,q,rt),at.add(Yt)}),U=A.pop(),tt!==null&&tt.renderEnd(),at},this.compileAsync=function(P,q,lt=null){let at=this.compile(P,q,lt);return new Promise(rt=>{function Yt(){if(at.forEach(function(ee){let Lt=H.get(ee).currentProgram;(Lt===void 0||Lt.isReady())&&at.delete(ee)}),at.size===0){rt(P);return}setTimeout(Yt,10)}dt.get("KHR_parallel_shader_compile")!==null?Yt():setTimeout(Yt,10)})};let or=null;function zu(P){or&&or(P)}function Da(){oi.stop()}function os(){oi.start()}let oi=new eg;oi.setAnimationLoop(zu),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(P){or=P,Kt.setAnimationLoop(P),P===null?oi.stop():oi.start()},Kt.addEventListener("sessionstart",Da),Kt.addEventListener("sessionend",os),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;tt!==null&&tt.renderStart(P,q);let lt=Kt.enabled===!0&&Kt.isPresenting===!0,at=I!==null&&(ot===null||lt)&&I.begin(F,ot);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Kt.enabled===!0&&Kt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Kt.cameraAutoUpdate===!0&&Kt.updateCamera(q),q=Kt.getCamera()),P.isScene===!0&&P.onBeforeRender(F,P,q,ot),U=Ut.get(P,A.length),U.init(q),U.state.textureUnits=j.getTextureUnits(),A.push(U),jt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Jt.setFromProjectionMatrix(jt,fi,q.reversedDepth),gt=this.localClippingEnabled,Gt=bt.init(this.clippingPlanes,gt),L=Ct.get(P,N.length),L.init(),N.push(L),Kt.enabled===!0&&Kt.isPresenting===!0){let ee=F.xr.getDepthSensingMesh();ee!==null&&as(ee,q,-1/0,F.sortObjects)}as(P,q,0,F.sortObjects),L.finish(),tt!==null&&tt.updateLights(U.state.lightsArray),F.sortObjects===!0&&L.sort(ht,At),de=Kt.enabled===!1||Kt.isPresenting===!1||Kt.hasDepthSensing()===!1,de&&ie.addToRenderList(L,P),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Gt===!0&&bt.beginShadows();let rt=U.state.shadowsArray;if(Bt.render(rt,P,q),Gt===!0&&bt.endShadows(),(at&&I.hasRenderPass())===!1){let ee=L.opaque,$t=L.transmissive;if(U.setupLights(),q.isArrayCamera){let Lt=q.cameras;if($t.length>0)for(let oe=0,Se=Lt.length;oe<Se;oe++){let Ae=Lt[oe];ls(ee,$t,P,Ae)}de&&ie.render(P);for(let oe=0,Se=Lt.length;oe<Se;oe++){let Ae=Lt[oe];qn(L,P,Ae,Ae.viewport)}}else $t.length>0&&ls(ee,$t,P,q),de&&ie.render(P),qn(L,P,q)}ot!==null&&G===0&&(j.updateMultisampleRenderTarget(ot),j.updateRenderTargetMipmap(ot)),at&&I.end(F),P.isScene===!0&&P.onAfterRender(F,P,q),Xt.resetDefaultState(),Y=-1,Q=null,A.pop(),A.length>0?(U=A[A.length-1],j.setTextureUnits(U.state.textureUnits),Gt===!0&&bt.setGlobalState(F.clippingPlanes,U.state.camera)):U=null,N.pop(),N.length>0?L=N[N.length-1]:L=null,tt!==null&&tt.renderEnd()};function as(P,q,lt,at){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)lt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLightProbeGrid)U.pushLightProbeGrid(P);else if(P.isLight)U.pushLight(P),P.castShadow&&U.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||P.intersectsFrustum(Jt)){at&&xe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(jt);let ee=mt.update(P),$t=P.material;$t.visible&&L.push(P,ee,$t,lt,xe.z,null,q)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||P.intersectsFrustum(Jt))){let ee=mt.update(P),$t=P.material;if(at&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),xe.copy(P.boundingSphere.center)):(ee.boundingSphere===null&&ee.computeBoundingSphere(),xe.copy(ee.boundingSphere.center)),xe.applyMatrix4(P.matrixWorld).applyMatrix4(jt)),Array.isArray($t)){let Lt=ee.groups;for(let oe=0,Se=Lt.length;oe<Se;oe++){let Ae=Lt[oe],se=$t[Ae.materialIndex];se&&se.visible&&L.push(P,ee,se,lt,xe.z,Ae,q)}}else $t.visible&&L.push(P,ee,$t,lt,xe.z,null,q)}}let Yt=P.children;for(let ee=0,$t=Yt.length;ee<$t;ee++)as(Yt[ee],q,lt,at)}function qn(P,q,lt,at){let{opaque:rt,transmissive:Yt,transparent:ee}=P;U.setupLightsView(lt),Gt===!0&&bt.setGlobalState(F.clippingPlanes,lt),at&&b.viewport(ut.copy(at)),rt.length>0&&St(rt,q,lt),Yt.length>0&&St(Yt,q,lt),ee.length>0&&St(ee,q,lt),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function ls(P,q,lt,at){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[at.id]===void 0){let se=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[at.id]=new Wn(1,1,{generateMipmaps:!0,type:se?xi:Kn,minFilter:Is,samples:Math.max(4,S.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let Yt=U.state.transmissionRenderTarget[at.id],ee=at.viewport||ut;Yt.setSize(ee.z*F.transmissionResolutionScale,ee.w*F.transmissionResolutionScale);let $t=F.getRenderTarget(),Lt=F.getActiveCubeFace(),oe=F.getActiveMipmapLevel();F.setRenderTarget(Yt),F.getClearColor(ce),Wt=F.getClearAlpha(),Wt<1&&F.setClearColor(16777215,.5),F.clear(),de&&ie.render(lt);let Se=F.toneMapping;F.toneMapping=pi;let Ae=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),U.setupLightsView(at),Gt===!0&&bt.setGlobalState(F.clippingPlanes,at),St(P,lt,at),j.updateMultisampleRenderTarget(Yt),j.updateRenderTargetMipmap(Yt),dt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Ee=0,We=q.length;Ee<We;Ee++){let Oe=q[Ee],{object:Ve,geometry:hn,material:Qt,group:vn}=Oe;if(Qt.side===ni&&Ve.layers.test(at.layers)){let De=Qt.side;Qt.side=Fn,Qt.needsUpdate=!0,wt(Ve,lt,at,hn,Qt,vn),Qt.side=De,Qt.needsUpdate=!0,se=!0}}se===!0&&(j.updateMultisampleRenderTarget(Yt),j.updateRenderTargetMipmap(Yt))}F.setRenderTarget($t,Lt,oe),F.setClearColor(ce,Wt),Ae!==void 0&&(at.viewport=Ae),F.toneMapping=Se}function St(P,q,lt){let at=q.isScene===!0?q.overrideMaterial:null;for(let rt=0,Yt=P.length;rt<Yt;rt++){let ee=P[rt],{object:$t,geometry:Lt,group:oe}=ee,Se=ee.material;Se.allowOverride===!0&&at!==null&&(Se=at),$t.layers.test(lt.layers)&&wt($t,q,lt,Lt,Se,oe)}}function wt(P,q,lt,at,rt,Yt){tt!==null&&rt.isNodeMaterial&&tt.setObject(P,rt),P.onBeforeRender(F,q,lt,at,rt,Yt),P.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),rt.onBeforeRender(F,q,lt,at,P,Yt),rt.transparent===!0&&rt.side===ni&&rt.forceSinglePass===!1?(rt.side=Fn,rt.needsUpdate=!0,F.renderBufferDirect(lt,q,at,rt,P,Yt),rt.side=Rs,rt.needsUpdate=!0,F.renderBufferDirect(lt,q,at,rt,P,Yt),rt.side=ni):F.renderBufferDirect(lt,q,at,rt,P,Yt),P.onAfterRender(F,q,lt,at,rt,Yt)}function ar(P,q,lt){q.isScene!==!0&&(q=we);let at=H.get(P),rt=U.state.lights,Yt=U.state.shadowsArray,ee=rt.state.version,$t=Nt.getParameters(P,rt.state,Yt,q,lt,U.state.lightProbeGridArray),Lt=Nt.getProgramCacheKey($t),oe=at.programs;at.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?q.environment:null,at.fog=q.fog;let Se=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;at.envMap=Mt.get(P.envMap||at.environment,Se),at.envMapRotation=at.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,oe===void 0&&(P.addEventListener("dispose",Pn),oe=new Map,at.programs=oe);let Ae=oe.get(Lt);if(Ae!==void 0){if(at.currentProgram===Ae&&at.lightsStateVersion===ee)return Gi(P,$t),Ae}else $t.uniforms=Nt.getUniforms(P),tt!==null&&P.isNodeMaterial&&tt.build(P,lt,$t),P.onBeforeCompile($t,F),Ae=Nt.acquireProgram($t,Lt),oe.set(Lt,Ae),at.uniforms=$t.uniforms;let se=at.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(se.clippingPlanes=bt.uniform),Gi(P,$t),at.needsLights=Bu(P),at.lightsStateVersion=ee,at.needsLights&&(se.ambientLightColor.value=rt.state.ambient,se.lightProbe.value=rt.state.probe,se.sunLights.value=rt.state.sun,se.sunLightShadows.value=rt.state.sunShadow,se.directionalLights.value=rt.state.directional,se.directionalLightShadows.value=rt.state.directionalShadow,se.spotLights.value=rt.state.spot,se.spotLightShadows.value=rt.state.spotShadow,se.rectAreaLights.value=rt.state.rectArea,se.ltc_1.value=rt.state.rectAreaLTC1,se.ltc_2.value=rt.state.rectAreaLTC2,se.pointLights.value=rt.state.point,se.pointLightShadows.value=rt.state.pointShadow,se.hemisphereLights.value=rt.state.hemi,se.sunShadowMatrix.value=rt.state.sunShadowMatrix,se.sunShadowCascade.value=rt.state.sunShadowCascade,se.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,se.spotLightMatrix.value=rt.state.spotLightMatrix,se.spotLightMap.value=rt.state.spotLightMap,se.pointShadowMatrix.value=rt.state.pointShadowMatrix),at.lightProbeGrid=U.state.lightProbeGridArray.length>0,at.currentProgram=Ae,at.uniformsList=null,Ae}function ye(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=$r.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function Gi(P,q){let lt=H.get(P);lt.outputColorSpace=q.outputColorSpace,lt.batching=q.batching,lt.batchingColor=q.batchingColor,lt.instancing=q.instancing,lt.instancingColor=q.instancingColor,lt.instancingMorph=q.instancingMorph,lt.skinning=q.skinning,lt.morphTargets=q.morphTargets,lt.morphNormals=q.morphNormals,lt.morphColors=q.morphColors,lt.morphTargetsCount=q.morphTargetsCount,lt.numClippingPlanes=q.numClippingPlanes,lt.numIntersection=q.numClipIntersection,lt.vertexAlphas=q.vertexAlphas,lt.vertexTangents=q.vertexTangents,lt.toneMapping=q.toneMapping}function cs(P,q){if(P.length===0)return null;if(P.length===1)return P[0].texture!==null?P[0]:null;R.setFromMatrixPosition(q.matrixWorld);for(let lt=0,at=P.length;lt<at;lt++){let rt=P[lt];if(rt.texture!==null&&rt.boundingBox.containsPoint(R))return rt}return null}function Na(P,q,lt,at,rt){q.isScene!==!0&&(q=we),j.resetTextureUnits();let Yt=q.fog,ee=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?q.environment:null,$t=ot===null?F.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Le.workingColorSpace,Lt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,oe=Mt.get(at.envMap||ee,Lt),Se=at.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Ae=!!lt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),se=!!lt.morphAttributes.position,Ee=!!lt.morphAttributes.normal,We=!!lt.morphAttributes.color,Oe=pi;at.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Oe=F.toneMapping);let Ve=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,hn=Ve!==void 0?Ve.length:0,Qt=H.get(at),vn=U.state.lights;if(Gt===!0&&(gt===!0||P!==Q)){let Be=P===Q&&at.id===Y;bt.setState(at,P,Be)}let De=!1;at.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==vn.state.version||Qt.outputColorSpace!==$t||rt.isBatchedMesh&&Qt.batching===!1||!rt.isBatchedMesh&&Qt.batching===!0||rt.isBatchedMesh&&Qt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Qt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Qt.instancing===!1||!rt.isInstancedMesh&&Qt.instancing===!0||rt.isSkinnedMesh&&Qt.skinning===!1||!rt.isSkinnedMesh&&Qt.skinning===!0||rt.isInstancedMesh&&Qt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Qt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Qt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Qt.instancingMorph===!1&&rt.morphTexture!==null||Qt.envMap!==oe||at.fog===!0&&Qt.fog!==Yt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==bt.numPlanes||Qt.numIntersection!==bt.numIntersection)||Qt.vertexAlphas!==Se||Qt.vertexTangents!==Ae||Qt.morphTargets!==se||Qt.morphNormals!==Ee||Qt.morphColors!==We||Qt.toneMapping!==Oe||Qt.morphTargetsCount!==hn||!!Qt.lightProbeGrid!=U.state.lightProbeGridArray.length>0)&&(De=!0):(De=!0,Qt.__version=at.version);let wn=Qt.currentProgram;De===!0&&(wn=ar(at,q,rt),tt&&at.isNodeMaterial&&tt.onUpdateProgram(at,wn,Qt));let Ln=!1,Vn=!1,us=!1,ze=wn.getUniforms(),Qe=Qt.uniforms;if(b.useProgram(wn.program)&&(Ln=!0,Vn=!0,us=!0),at.id!==Y&&(Y=at.id,Vn=!0),Qt.needsLights){let Be=cs(U.state.lightProbeGridArray,rt);Qt.lightProbeGrid!==Be&&(Qt.lightProbeGrid=Be,Vn=!0)}if(Ln||Q!==P){b.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ze.setValue(D,"projectionMatrix",P.projectionMatrix),ze.setValue(D,"viewMatrix",P.matrixWorldInverse);let ai=ze.map.cameraPosition;ai!==void 0&&ai.setValue(D,qt.setFromMatrixPosition(P.matrixWorld)),S.logarithmicDepthBuffer&&ze.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&ze.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),Q!==P&&(Q=P,Vn=!0,us=!0)}if(Qt.needsLights&&(vn.state.sunShadowMap.length>0&&ze.setValue(D,"sunShadowMap",vn.state.sunShadowMap,j),vn.state.directionalShadowMap.length>0&&ze.setValue(D,"directionalShadowMap",vn.state.directionalShadowMap,j),vn.state.spotShadowMap.length>0&&ze.setValue(D,"spotShadowMap",vn.state.spotShadowMap,j),vn.state.pointShadowMap.length>0&&ze.setValue(D,"pointShadowMap",vn.state.pointShadowMap,j)),rt.isSkinnedMesh){ze.setOptional(D,rt,"bindMatrix"),ze.setOptional(D,rt,"bindMatrixInverse");let Be=rt.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ze.setValue(D,"boneTexture",Be.boneTexture,j))}rt.isBatchedMesh&&(ze.setOptional(D,rt,"batchingTexture"),ze.setValue(D,"batchingTexture",rt._matricesTexture,j),ze.setOptional(D,rt,"batchingIdTexture"),ze.setValue(D,"batchingIdTexture",rt._indirectTexture,j),ze.setOptional(D,rt,"batchingColorTexture"),rt._colorsTexture!==null&&ze.setValue(D,"batchingColorTexture",rt._colorsTexture,j));let Yn=lt.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&W.update(rt,lt,wn),(Vn||Qt.receiveShadow!==rt.receiveShadow)&&(Qt.receiveShadow=rt.receiveShadow,ze.setValue(D,"receiveShadow",rt.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&q.environment!==null&&(Qe.envMapIntensity.value=q.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=XS()),Vn){if(ze.setValue(D,"toneMappingExposure",F.toneMappingExposure),Qt.needsLights&&ao(Qe,us),Yt&&at.fog===!0&&Ot.refreshFogUniforms(Qe,Yt),Ot.refreshMaterialUniforms(Qe,at,Z,K,U.state.transmissionRenderTarget[P.id]),Qt.needsLights&&Qt.lightProbeGrid){let Be=Qt.lightProbeGrid;Qe.probesSH.value=Be.texture,Qe.probesMin.value.copy(Be.boundingBox.min),Qe.probesMax.value.copy(Be.boundingBox.max),Qe.probesResolution.value.copy(Be.resolution)}$r.upload(D,ye(Qt),Qe,j)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&($r.upload(D,ye(Qt),Qe,j),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&ze.setValue(D,"center",rt.center),ze.setValue(D,"modelViewMatrix",rt.modelViewMatrix),ze.setValue(D,"normalMatrix",rt.normalMatrix),ze.setValue(D,"modelMatrix",rt.matrixWorld),at.uniformsGroups!==void 0){let Be=at.uniformsGroups;for(let ai=0,Wi=Be.length;ai<Wi;ai++){let cr=Be[ai];It.update(cr,wn),It.bind(cr,wn)}}return wn}function ao(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.sunLights.needsUpdate=q,P.sunLightShadows.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function Bu(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return yt},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(P,q,lt){let at=H.get(P);at.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),H.get(P.texture).__webglTexture=q,H.get(P.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:lt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){let lt=H.get(P);lt.__webglFramebuffer=q,lt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(P,q=0,lt=0){ot=P,yt=q,G=lt;let at=null,rt=!1,Yt=!1;if(P){let $t=H.get(P);if($t.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(D.FRAMEBUFFER,$t.__webglFramebuffer),ut.copy(P.viewport),Tt.copy(P.scissor),Dt=P.scissorTest,b.viewport(ut),b.scissor(Tt),b.setScissorTest(Dt),Y=-1;return}else if($t.__webglFramebuffer===void 0)j.setupRenderTarget(P);else if($t.__hasExternalTextures)j.rebindTextures(P,H.get(P.texture).__webglTexture,H.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Se=P.depthTexture;if($t.__boundDepthTexture!==Se){if(Se!==null&&H.has(Se)&&(P.width!==Se.image.width||P.height!==Se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(P)}}let Lt=P.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Yt=!0);let oe=H.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(oe[q])?at=oe[q][lt]:at=oe[q],rt=!0):P.samples>0&&j.useMultisampledRTT(P)===!1?at=H.get(P).__webglMultisampledFramebuffer:Array.isArray(oe)?at=oe[lt]:at=oe,ut.copy(P.viewport),Tt.copy(P.scissor),Dt=P.scissorTest}else ut.copy(pt).multiplyScalar(Z).floor(),Tt.copy(Ht).multiplyScalar(Z).floor(),Dt=ne;if(lt!==0&&(at=et),b.bindFramebuffer(D.FRAMEBUFFER,at)&&b.drawBuffers(P,at),b.viewport(ut),b.scissor(Tt),b.setScissorTest(Dt),rt){let $t=H.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+q,$t.__webglTexture,lt)}else if(Yt){let $t=q;for(let Lt=0;Lt<P.textures.length;Lt++){let oe=H.get(P.textures[Lt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Lt,oe.__webglTexture,lt,$t)}}else if(P!==null&&lt!==0){let $t=H.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$t.__webglTexture,lt)}Y=-1};function lr(P){let q=H.get(P);return(q.__readFormat!==P.format||q.__readType!==P.type)&&(q.__readFormat=P.format,q.__readType=P.type,q.__formatReadable=S.textureFormatReadable(P.format),q.__typeReadable=S.textureTypeReadable(P.type)),q}this.readRenderTargetPixels=function(P,q,lt,at,rt,Yt,ee,$t=0){if(!(P&&P.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=H.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ee!==void 0&&(Lt=Lt[ee]),Lt){b.bindFramebuffer(D.FRAMEBUFFER,Lt);try{let oe=P.textures[$t],Se=oe.format,Ae=oe.type;P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+$t);let se=lr(oe);if(se.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-at&&lt>=0&&lt<=P.height-rt&&D.readPixels(q,lt,at,rt,kt.convert(Se),kt.convert(Ae),Yt)}finally{let oe=ot!==null?H.get(ot).__webglFramebuffer:null;b.bindFramebuffer(D.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(P,q,lt,at,rt,Yt,ee,$t=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=H.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ee!==void 0&&(Lt=Lt[ee]),Lt)if(q>=0&&q<=P.width-at&&lt>=0&&lt<=P.height-rt){b.bindFramebuffer(D.FRAMEBUFFER,Lt);let oe=P.textures[$t],Se=oe.format,Ae=oe.type;P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+$t);let se=lr(oe);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ee),D.bufferData(D.PIXEL_PACK_BUFFER,Yt.byteLength,D.STREAM_READ),D.readPixels(q,lt,at,rt,kt.convert(Se),kt.convert(Ae),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let We=ot!==null?H.get(ot).__webglFramebuffer:null;b.bindFramebuffer(D.FRAMEBUFFER,We);let Oe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await T0(D,Oe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ee),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Yt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ee),D.deleteSync(Oe),Yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,lt=0){let at=Math.pow(2,-lt),rt=Math.floor(P.image.width*at),Yt=Math.floor(P.image.height*at),ee=q!==null?q.x:0,$t=q!==null?q.y:0;j.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,lt,0,0,ee,$t,rt,Yt),b.unbindTexture()},this.copyTextureToTexture=function(P,q,lt=null,at=null,rt=0,Yt=0){let ee,$t,Lt,oe,Se,Ae,se,Ee,We,Oe=P.isCompressedTexture?P.mipmaps[Yt]:P.image;if(lt!==null)ee=lt.max.x-lt.min.x,$t=lt.max.y-lt.min.y,Lt=lt.isBox3?lt.max.z-lt.min.z:1,oe=lt.min.x,Se=lt.min.y,Ae=lt.isBox3?lt.min.z:0;else{let Qe=Math.pow(2,-rt);ee=Math.floor(Oe.width*Qe),$t=Math.floor(Oe.height*Qe),P.isDataArrayTexture?Lt=Oe.depth:P.isData3DTexture?Lt=Math.floor(Oe.depth*Qe):Lt=1,oe=0,Se=0,Ae=0}at!==null?(se=at.x,Ee=at.y,We=at.z):(se=0,Ee=0,We=0);let Ve=kt.convert(q.format),hn=kt.convert(q.type),Qt;q.isData3DTexture?(j.setTexture3D(q,0),Qt=D.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(j.setTexture2DArray(q,0),Qt=D.TEXTURE_2D_ARRAY):(j.setTexture2D(q,0),Qt=D.TEXTURE_2D),b.activeTexture(D.TEXTURE0),b.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,q.flipY),b.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),b.pixelStorei(D.UNPACK_ALIGNMENT,q.unpackAlignment);let vn=b.getParameter(D.UNPACK_ROW_LENGTH),De=b.getParameter(D.UNPACK_IMAGE_HEIGHT),wn=b.getParameter(D.UNPACK_SKIP_PIXELS),Ln=b.getParameter(D.UNPACK_SKIP_ROWS),Vn=b.getParameter(D.UNPACK_SKIP_IMAGES);b.pixelStorei(D.UNPACK_ROW_LENGTH,Oe.width),b.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Oe.height),b.pixelStorei(D.UNPACK_SKIP_PIXELS,oe),b.pixelStorei(D.UNPACK_SKIP_ROWS,Se),b.pixelStorei(D.UNPACK_SKIP_IMAGES,Ae);let us=P.isDataArrayTexture||P.isData3DTexture,ze=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){let Qe=H.get(P),Yn=H.get(q),Be=H.get(Qe.__renderTarget),ai=H.get(Yn.__renderTarget);b.bindFramebuffer(D.READ_FRAMEBUFFER,Be.__webglFramebuffer),b.bindFramebuffer(D.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let Wi=0;Wi<Lt;Wi++)us&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,H.get(P).__webglTexture,rt,Ae+Wi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,H.get(q).__webglTexture,Yt,We+Wi)),D.blitFramebuffer(oe,Se,ee,$t,se,Ee,ee,$t,D.DEPTH_BUFFER_BIT,D.NEAREST);b.bindFramebuffer(D.READ_FRAMEBUFFER,null),b.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(rt!==0||P.isRenderTargetTexture||H.has(P)){let Qe=H.get(P),Yn=H.get(q);b.bindFramebuffer(D.READ_FRAMEBUFFER,X),b.bindFramebuffer(D.DRAW_FRAMEBUFFER,st);for(let Be=0;Be<Lt;Be++)us?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qe.__webglTexture,rt,Ae+Be):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qe.__webglTexture,rt),ze?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Yn.__webglTexture,Yt,We+Be):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Yn.__webglTexture,Yt),rt!==0?D.blitFramebuffer(oe,Se,ee,$t,se,Ee,ee,$t,D.COLOR_BUFFER_BIT,D.NEAREST):ze?D.copyTexSubImage3D(Qt,Yt,se,Ee,We+Be,oe,Se,ee,$t):D.copyTexSubImage2D(Qt,Yt,se,Ee,oe,Se,ee,$t);b.bindFramebuffer(D.READ_FRAMEBUFFER,null),b.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ze?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(Qt,Yt,se,Ee,We,ee,$t,Lt,Ve,hn,Oe.data):q.isCompressedArrayTexture?D.compressedTexSubImage3D(Qt,Yt,se,Ee,We,ee,$t,Lt,Ve,Oe.data):D.texSubImage3D(Qt,Yt,se,Ee,We,ee,$t,Lt,Ve,hn,Oe):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Yt,se,Ee,ee,$t,Ve,hn,Oe.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Yt,se,Ee,Oe.width,Oe.height,Ve,Oe.data):D.texSubImage2D(D.TEXTURE_2D,Yt,se,Ee,ee,$t,Ve,hn,Oe);b.pixelStorei(D.UNPACK_ROW_LENGTH,vn),b.pixelStorei(D.UNPACK_IMAGE_HEIGHT,De),b.pixelStorei(D.UNPACK_SKIP_PIXELS,wn),b.pixelStorei(D.UNPACK_SKIP_ROWS,Ln),b.pixelStorei(D.UNPACK_SKIP_IMAGES,Vn),Yt===0&&q.generateMipmaps&&D.generateMipmap(Qt),b.unbindTexture()},this.initRenderTarget=function(P){H.get(P).__webglFramebuffer===void 0&&j.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?j.setTextureCube(P,0):P.isData3DTexture?j.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?j.setTexture2DArray(P,0):j.setTexture2D(P,0),b.unbindTexture()},this.resetState=function(){yt=0,G=0,ot=null,b.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var qS=["top","side","bottom"],YS={slab_bottom:1,slab_top:1,stairs:1},lg=[[0,.5,0,1,1,.5],[.5,.5,0,1,1,1],[0,.5,.5,1,1,1],[0,.5,0,.5,1,1]];function $S(n){return!n||!n.shape?null:n.shape==="slab_bottom"?[[0,0,0,1,.5,1]]:n.shape==="slab_top"?[[0,.5,0,1,1,1]]:n.shape==="stairs"?[[0,0,0,1,.5,1],lg[n.facing|0]]:n.shape==="pole"?[[.32,0,.32,.68,1,.68]]:null}function cg(n){let t=n&&n.blocks||[],e=n&&n.items||[],i=new Array(256).fill(null),s=Object.create(null),r=[];for(let I of t){if(!I||typeof I.id!="string")throw new Error("block without id");if(!Number.isInteger(I.n)||I.n<0||I.n>255)throw new Error("bad n for "+I.id);if(i[I.n])throw new Error("duplicate n "+I.n+" ("+I.id+")");if(s[I.id])throw new Error("duplicate id "+I.id);let F=I.colors||{},O=Object.assign({solid:!0,transparent:!1,liquid:!1,emissive:!1,hardness:1,drops:"self",buy:null,maxStack:64,pattern:"plain",kind:"block"},I);if(O.placeable=O.n!==0&&!O.liquid,O.colors={top:F.top||"#888888",side:F.side||F.top||"#888888",bottom:F.bottom||F.top||"#888888"},O.opaque=O.solid&&!O.transparent&&!O.cutout&&!YS[O.shape],O.tile={},O.tileOf&&s[O.tileOf])O.tile=Object.assign({},s[O.tileOf].tile);else if(O.n!==0){let tt={};for(let et of qS){let X=O.colors[et]+"|"+(O.pattern==="grass"||O.pattern==="log"||O.pattern==="lamp"||O.pattern==="table"||O.pattern==="stele"||O.pattern==="torch"||O.pattern==="bed"||O.pattern==="snow"||O.pattern==="lantern"||O.pattern==="bookshelf"||O.pattern==="hay"||O.pattern==="barrel"||O.pattern==="chest"||O.pattern==="farmland"?et:"");tt[X]===void 0&&(tt[X]=r.length,r.push({block:O.id,face:et,color:O.colors[et],pattern:O.pattern,accent:O.accent||null,top:O.colors.top})),O.tile[et]=tt[X]}}i[O.n]=O,s[O.id]=O}if(!s.air)throw new Error("registry needs air");for(let I of e){if(s[I.id])throw new Error("duplicate id "+I.id);s[I.id]=Object.assign({kind:"item",placeable:!1,maxStack:64,buy:null},I)}for(let I in s){let F=s[I].drops;if(F&&F!=="self"&&!s[F])throw new Error(I+" drops unknown "+F)}let o=I=>(typeof I=="number"?i[I]:s[I])||null,a=new Uint8Array(256),h=new Uint8Array(256),u=new Uint8Array(256),p=new Uint8Array(256),f=new Uint8Array(256),d=new Uint8Array(256),g={torch:1,cross:2,small:3,carpet:4,slab_bottom:5,slab_top:6,stairs:7,ramp:8,pole:9},v=new Uint8Array(256),m=new Array(256).fill(null),_=new Uint8Array(256),y=new Uint8Array(256),E=new Uint8Array(256),k=new Uint8Array(256),R=new Uint8Array(256),L=new Int16Array(256).fill(-1),U=new Int16Array(256).fill(-1),N=new Int16Array(256).fill(-1);i.forEach((I,F)=>{I&&(_[F]=I.solid?1:0,y[F]=I.opaque?1:0,E[F]=I.transparent?1:0,k[F]=I.emissive?1:0,R[F]=I.liquid?1:0,a[F]=I.light!=null?I.light:I.emissive?15:0,h[F]=I.liquid?2:0,u[F]=g[I.shape]||0,p[F]=I.cutout?1:0,f[F]=+I.climbable||0,d[F]=I.plant?1:0,v[F]=I.facing|0,I.solid&&(m[F]=$S(I)),F&&(L[F]=I.tile.top,U[F]=I.tile.side,N[F]=I.tile.bottom))});let A=(n&&n.blueprints||[]).map(I=>Object.assign({kind:"blueprint"},I));return{blocks:i.filter(Boolean),items:e.map(I=>s[I.id]),blueprints:A,tiles:r,get:o,toolOf:I=>{let F=I&&s[I];return F&&F.kind==="item"&&F.tool&&typeof F.tool=="object"?F.tool:null},num:I=>{let F=s[I];if(!F||F.kind!=="block")throw new Error("no block "+I);return F.n},name:I=>{let F=o(I);return F?F.name_zh:String(I)},maxStack:I=>{let F=s[I];return F?F.maxStack:64},dropOf:I=>{let F=i[I];return!F||!F.drops?null:F.drops==="self"?F.id:F.drops},breakTime:I=>{let F=i[I];return!F||F.hardness<0?1/0:.25+F.hardness*.55},flat:{solid:_,opaque:y,trans:E,emit:k,liquid:R,tileTop:L,tileSide:U,tileBottom:N,lightEmit:a,attn:h,shape:u,cutout:p,climb:f,plant:d,facing:v,boxes:m}}}var es=n=>Math.floor(n/16);var be=(n,t,e)=>(t*16+e)*16+n;var Oi=(n,t)=>n+","+t,ug=n=>n.split(",").map(Number);function kf(n,t,e){if(n=Math.floor(n),t=Math.floor(t),e=Math.floor(e),t<0||t>=64)return null;let i=es(n),s=es(e);return{cx:i,cz:s,i:be(n-i*16,t,e-s*16)}}function hg(n,t,e){let i=[];for(let s=-e;s<=e;s++)for(let r=-e;r<=e;r++){let o=r*r+s*s;o<=e*e+e&&i.push({cx:n+r,cz:t+s,d2:o})}return i.sort((s,r)=>s.d2-r.d2)}function kn(n,t,e,i){let s=(n|0)^Math.imul(t|0,668265261)^Math.imul(e|0,374761393)^Math.imul(i|0,2654435761);return s=Math.imul(s^s>>>15,2246822507),s=Math.imul(s^s>>>13,3266489909),s^=s>>>16,(s>>>0)/4294967296}var Ds=(n,t,e)=>kn(n,t,0,e);function ZS(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var Of=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],jS=.5*(Math.sqrt(3)-1),la=(3-Math.sqrt(3))/6;function yi(n){let t=ZS(n),e=new Uint8Array(256);for(let s=0;s<256;s++)e[s]=s;for(let s=255;s>0;s--){let r=Math.floor(t()*(s+1)),o=e[s];e[s]=e[r],e[r]=o}let i=new Uint8Array(512);for(let s=0;s<512;s++)i[s]=e[s&255];return function(s,r){let o=(s+r)*jS,a=Math.floor(s+o),h=Math.floor(r+o),u=(a+h)*la,p=s-(a-u),f=r-(h-u),d=p>f?1:0,g=1-d,v=p-d+la,m=f-g+la,_=p-1+2*la,y=f-1+2*la,E=a&255,k=h&255,R=0,L,U;return L=.5-p*p-f*f,L>0&&(U=Of[i[E+i[k]]&7],L*=L,R+=L*L*(U[0]*p+U[1]*f)),L=.5-v*v-m*m,L>0&&(U=Of[i[E+d+i[k+g]]&7],L*=L,R+=L*L*(U[0]*v+U[1]*m)),L=.5-_*_-y*y,L>0&&(U=Of[i[E+1+i[k+1]]&7],L*=L,R+=L*L*(U[0]*_+U[1]*y)),70*R}}function ns(n,t,e,i){let s=1,r=1,o=0,a=0;for(let h=0;h<i;h++)o+=s*n(t*r,e*r),a+=s,s*=.5,r*=2;return o/a}function zf(n){let t=e=>e*e*(3-2*e);return function(e,i,s){let r=Math.floor(e),o=Math.floor(i),a=Math.floor(s),h=t(e-r),u=t(i-o),p=t(s-a),f=(g,v,m)=>kn(n,r+g,o+v,a+m),d=(g,v,m)=>g+(v-g)*m;return d(d(d(f(0,0,0),f(1,0,0),h),d(f(0,1,0),f(1,1,0),h),u),d(d(f(0,0,1),f(1,0,1),h),d(f(0,1,1),f(1,1,1),h),u),p)}}var jr=160,_i=18,Bf=[[0,1],[-1,0],[0,-1],[1,0]];function fg(n,t,e,i,s){return s===1?[i-1-t,n]:s===2?[e-1-n,i-1-t]:s===3?[t,e-1-n]:[n,t]}var JS=(n,t,e)=>e&1?[t,n]:[n,t];function dg(n,t,e){let i=new Map,s=t.SEA,r=e&&e.templates||{};function o(h,u){let p=h+","+u;if(i.has(p))return i.get(p);let f=null,d=g=>kn(n+909,h,g,u);if(d(0)<.45&&e&&e.houses&&e.houses.length){let g=Math.floor((h+.2+d(1)*.6)*jr),v=Math.floor((u+.2+d(2)*.6)*jr),m=t.biomeOf(g,v),_=t.height(g,v),y=(m==="plains"||m==="desert")&&Math.hypot(g,v)>110;if(y&&_>s+1)for(let E=0;E<16&&y;E++)for(let k of[7,14]){let R=t.height(g+Math.round(Math.cos(E*.39)*k),v+Math.round(Math.sin(E*.39)*k));(Math.abs(R-_)>3||R<=s)&&(y=!1)}else y=!1;if(y){let E=[],k=[],R=3+Math.floor(d(3)*4),L=(U,N,A,I)=>{let F=r[U];if(!F)return null;let[O,tt]=JS(F.size[0],F.size[2],I),et={tpl:U,rot:I,x0:N-(O>>1),z0:A-(tt>>1),y:_,w:O,d:tt,h:F.size[1]};return E.push(et),et};L("well",g,v,0),L("lamp_post",g+3,v+3,0),L("lamp_post",g-3,v-3,0);for(let U=0;U<R;U++){let N=U/R*Math.PI*2+d(10+U)*.5,A=9+d(20+U)*3,I=g+Math.round(Math.cos(N)*A),F=v+Math.round(Math.sin(N)*A),O=g-I,tt=v-F,et=0,X=-1/0;Bf.forEach((ut,Tt)=>{let Dt=ut[0]*O+ut[1]*tt;Dt>X&&(X=Dt,et=Tt)});let st=e.houses[Math.floor(d(30+U)*e.houses.length)],yt=L(st,I,F,et);if(!yt)continue;let G=r[st],[ot,Y]=fg(G.door[0],G.door[1],G.size[0],G.size[2],et),Q={x:yt.x0+ot+Bf[et][0],z:yt.z0+Y+Bf[et][1]};k.push({ax:g,az:v,bx:Q.x,bz:Q.z})}f={id:p,x:g,z:v,y:_,biome:m,structures:E,paths:k,villagers:2+Math.floor(d(4)*3)}}}return i.set(p,f),f}function a(h,u,p,f){let d=[];for(let g=Math.floor((u-_i)/jr);g<=Math.floor((f+_i)/jr);g++)for(let v=Math.floor((h-_i)/jr);v<=Math.floor((p+_i)/jr);v++){let m=o(v,g);m&&m.x+_i>=h&&m.x-_i<=p&&m.z+_i>=u&&m.z-_i<=f&&d.push(m)}return d}return{plan:o,around:a,chunk:(h,u)=>a(h*16,u*16,h*16+16-1,u*16+16-1)}}function pg(n,t,e,i,s,r,o){let a=t*16,h=e*16,u=(v,m)=>v>=a&&v<a+16&&m>=h&&m<h+16,p=i.biome==="desert",f=p?s.desert||{}:{},d=v=>{let m=s.palette[v];if(!m)return null;let _=f[m]||m;return r.byId(_)},g=p?r.byId("sandstone"):r.byId("cobblestone");for(let v of i.paths){let m=Math.max(Math.abs(v.bx-v.ax),Math.abs(v.bz-v.az));for(let _=0;_<=m;_++){let y=Math.round(v.ax+(v.bx-v.ax)*_/m),E=Math.round(v.az+(v.bz-v.az)*_/m);if(!u(y,E))continue;let k=o.height(y,E),R=be(y-a,k,E-h);n[R]&&n[R]!==r.water&&(n[R]=r.path);for(let L=k+1;L<Math.min(64,k+4);L++){let U=be(y-a,L,E-h);(n[U]===r.leaves||n[U]===r.log||L===k+1)&&(n[U]=0)}}}for(let v of i.structures){let m=s.templates[v.tpl];if(!m)continue;let[_,,y]=m.size;for(let E=0;E<y;E++)for(let k=0;k<_;k++){let[R,L]=fg(k,E,_,y,v.rot),U=v.x0+R,N=v.z0+L;if(!u(U,N))continue;let A=U-a,I=N-h;for(let F=v.y-1;F>Math.max(0,v.y-8);F--){let O=be(A,F,I);if(n[O]&&n[O]!==r.water)break;n[O]=g}for(let F=v.y+m.size[1];F<Math.min(64,v.y+m.size[1]+3);F++)n[be(A,F,I)]=0;m.layers.forEach((F,O)=>{let tt=(F[E]||"")[k];if(!tt||tt===" ")return;let et=v.y+O;et>=64||(n[be(A,et,I)]=tt==="."?0:d(tt)||0)})}}}var Ns=192;function mg(n,t,e){let i=e&&e.ruins,s=new Map;function r(a,h){let u=a+","+h;if(s.has(u))return s.get(u);let p=null;if(i){let f=v=>Ds(n+9001+v*31,a,h),d=a*Ns+24+Math.floor(f(2)*(Ns-48)),g=h*Ns+24+Math.floor(f(3)*(Ns-48));if(f(1)<i.chance&&Math.hypot(d,g)>140){let v=i.byBiome[t.biomeOf(d,g)],m=Array.isArray(v)?v[Math.floor(f(4)*v.length)]:v,_=m&&i.templates[m];if(_&&!(t.villages&&t.villages.around(d-40,g-40,d+40,g+40).length)){let y=_.layers[0][0].length,E=_.layers[0].length;p={id:u,kind:m,x:d-(y>>1),z:g-(E>>1),y:t.height(d,g)+(_.yoff||0),w:y,d:E,h:_.layers.length}}}}return s.set(u,p),p}function o(a,h,u,p){let f=[];for(let d=Math.floor((h-32)/Ns);d<=Math.floor((p+32)/Ns);d++)for(let g=Math.floor((a-32)/Ns);g<=Math.floor((u+32)/Ns);g++){let v=r(g,d);v&&v.x<=u&&v.x+v.w>a&&v.z<=p&&v.z+v.d>h&&f.push(v)}return f}return{around:o,chunk:(a,h)=>o(a*16,h*16,a*16+16-1,h*16+16-1),at:(a,h)=>o(Math.floor(a),Math.floor(h),Math.floor(a),Math.floor(h))[0]||null}}function gg(n,t,e,i,s,r){let o=s.ruins.templates[i.kind],a=s.ruins.palette,h=t*16,u=e*16,p=o.foundation?r(o.foundation):0,f=r("water");o.layers.forEach((d,g)=>d.forEach((v,m)=>{for(let _=0;_<v.length;_++){let y=v[_];if(y===" ")continue;let E=i.x+_-h,k=i.z+m-u,R=i.y+g;if(!(E<0||E>=16||k<0||k>=16||R<=0||R>=64)&&(n[be(E,R,k)]=y==="."?0:r(a[y]),g===0&&p))for(let L=R-1,U=0;L>0&&U<8;L--,U++){let N=n[be(E,L,k)];if(N&&N!==f)break;n[be(E,L,k)]=p}}}))}function xg(n,t,e){let i=(Math.imul(n,73856093)^Math.imul(t,19349663)^Math.imul(e,83492791))>>>0||1;return()=>{i=i+1831565813>>>0;let s=i;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function yg(n,t,e,i){let s=n.createInventory(27);for(let r of t||[])if(e()<r.p){let o=r.min+Math.floor(e()*(r.max-r.min+1));if(o>0){let a;do a=Math.floor(e()*27);while(s.slots[a]&&s.slots.some(h=>!h));s.slots[a]||(s.slots[a]={id:r.id,count:Math.min(o,i?i(r.id):64)})}}return s}var Xn=24;var vg={shadow:"\u6697\u5F71\u754C",ocean:"\u6D77\u6D0B",plains:"\u8349\u539F",forest:"\u68EE\u6797",desert:"\u6C99\u6F20",snow:"\u96EA\u5730",bamboo:"\u7AF9\u6797",snowfield:"\u96EA\u539F"},QS=-.5,tw=400,_g=[{ore:"coal",y0:5,y1:55,count:12,chance:1,size:7},{ore:"iron",y0:4,y1:40,count:8,chance:1,size:5},{ore:"gold",y0:3,y1:24,count:3,chance:.8,size:4},{ore:"diamond",y0:2,y1:13,count:2,chance:.6,size:3},{ore:"dark",y0:2,y1:11,count:2,chance:.5,size:3}],Jr=112;function bg(n,t,e){let i=G=>t.num(G),s=G=>{try{return i(G)}catch{return 0}},r={air:0,grass:i("grass"),dirt:i("dirt"),stone:i("stone"),sand:i("sand"),water:i("water"),log:i("log"),leaves:i("leaves"),coal:i("coal_ore"),iron:i("iron_ore"),ruby:i("ruby_ore"),gold:i("gold_ore"),diamond:i("diamond_ore"),bedrock:i("bedrock"),stele:i("stele")};Object.assign(r,{portal:s("portal_forest"),sandstone:s("sandstone")||r.stone,cactus:s("cactus"),snow:s("snow")||r.grass,ice:s("ice")||r.water,slog:s("spruce_log")||r.log,sleaves:s("spruce_leaves")||r.leaves}),r.path=s("path")||r.dirt,r.byId=s,r.dark=s("dark_crystal_ore")||r.stone;let o=["flower_rose","flower_marigold","flower_dandelion","flower_hydrangea","flower_cornflower","flower_lavender","flower_peony"].map(s).filter(Boolean);Object.assign(r,{bamboo:s("bamboo"),tallgrass:s("tallgrass"),fern:s("fern"),deadbush:s("deadbush"),mushR:s("mushroom_red"),mushB:s("mushroom_brown")});let a=yi(n),h=yi(n+101),u=yi(n+202),p=yi(n+303),f=yi(n+404),d=yi(n+909);r.snowb=s("snow_block")||r.snow;let g=zf(n+505),v=zf(n+606);function m(G,ot){let Y=ns(a,G/190,ot/190,3),Q=ns(h,G/55,ot/55,4),ut=Math.max(0,ns(u,G/130,ot/130,2)-.1),Tt=27+Y*9+Q*6+ut*ut*75;return Math.max(4,Math.min(54,Math.floor(Tt)))}let _=yi(n+808);function y(G,ot){let Y=m(G,ot),Q=ns(_,G/900,ot/900,2),ut=Math.min(1,Math.max(0,(Math.hypot(G,ot)-240)/80)),Tt=Math.min(1,Math.max(0,(-.18-Q)/.17)),Dt=Tt*Tt*(3-2*Tt)*ut;return Dt>0&&(Y=Math.round(Y*(1-Dt)+(Xn-14)*Dt)),Y<Xn-1?Math.max(3,Math.floor(Xn-1-(Xn-1-Y)*1.8)):Y}function E(G,ot){let Y=(Ds(n+3,G,ot)-.5)*.025;return{t:ns(p,G/420,ot/420,2)+Y,u:ns(f,G/380,ot/380,2)-Y}}function k(G,ot,Y=y(G,ot)){if(Y<Xn-1)return"ocean";let{t:Q,u:ut}=E(G,ot);return Q<-.3?Q<QS&&Math.hypot(G-R,ot-L)>tw?"snowfield":"snow":Q>.28&&ut<.05?"desert":ut>.12?Q>.25&&ut>.3&&Math.hypot(G-R,ot-L)>200?"bamboo":"forest":"plains"}let R=0,L=0,U=null;function N(){if(U)return U;let G=(ot,Y)=>{let Q=y(ot,Y);return Q>=Xn+2&&Math.abs(y(ot+1,Y)-Q)<2&&Math.abs(y(ot,Y+1)-Q)<2};for(let ot=0;ot<400;ot+=2)for(let Y=0;Y<Math.max(1,ot*2);Y++){let Q=Y/Math.max(1,ot*2)*Math.PI*2,ut=Math.round(Math.cos(Q)*ot),Tt=Math.round(Math.sin(Q)*ot);if(G(ut,Tt)&&G(ut+3,Tt+2))return U={x:ut+.5,y:y(ut,Tt)+1,z:Tt+.5,stele:{x:ut+3,y:y(ut+3,Tt+2)+1,z:Tt+2},portal:{x:ut-3,y:Math.max(Xn+1,y(ut-3,Tt+2))+1,z:Tt+2}},U}return U={x:.5,y:60,z:.5,stele:{x:3,y:58,z:2}},U}function A(G,ot){let Y=[],Q=G*16,ut=ot*16,Tt=Math.floor((Q-80)/Jr),Dt=Math.floor((Q+16+80)/Jr),ce=Math.floor((ut-80)/Jr),Wt=Math.floor((ut+16+80)/Jr);for(let te=ce;te<=Wt;te++)for(let K=Tt;K<=Dt;K++){let Z=ne=>kn(n+707,K,ne,te);if(Z(0)>.25)continue;let ht=(K+Z(1))*Jr,At=(te+Z(2))*Jr,pt=Z(3)*Math.PI,Ht=40+Z(4)*30;Y.push({ax:ht-Math.cos(pt)*Ht/2,az:At-Math.sin(pt)*Ht/2,dx:Math.cos(pt)*Ht,dz:Math.sin(pt)*Ht,len:Ht,floor:7+Math.floor(Z(5)*6),w:1.6+Z(6)*1.2})}return Y}function I(G,ot){let Y=new Uint8Array(16384),Q=G*16,ut=ot*16,Tt=18,Dt=new Int16Array(Tt*Tt);for(let ht=-1;ht<=16;ht++)for(let At=-1;At<=16;At++)Dt[(ht+1)*Tt+At+1]=y(Q+At,ut+ht);let ce=N(),Wt=new Array(256);for(let ht=0;ht<16;ht++)for(let At=0;At<16;At++){let pt=Q+At,Ht=ut+ht,ne=Dt[(ht+1)*Tt+At+1],Jt=Math.max(Math.abs(Dt[(ht+1)*Tt+At]-ne),Math.abs(Dt[(ht+1)*Tt+At+2]-ne),Math.abs(Dt[ht*Tt+At+1]-ne),Math.abs(Dt[(ht+2)*Tt+At+1]-ne))>=3,Gt=Wt[ht*16+At]=k(pt,Ht,ne),gt=ne<=Xn+1,jt,qt;Gt==="ocean"||gt||Gt==="desert"?(jt=r.sand,qt=r.sand):Jt?(jt=r.stone,qt=r.stone):Gt==="snow"?(jt=r.snow,qt=r.dirt):Gt==="snowfield"?(jt=d(pt/18,Ht/18)>.42?r.ice:r.snowb,qt=r.snowb):(jt=r.grass,qt=r.dirt);for(let xe=0;xe<=ne;xe++){let we;if(xe===0?we=r.bedrock:xe===ne?we=jt:xe>=ne-3?we=qt:Gt==="desert"&&xe>=ne-7?we=r.sandstone:we=r.stone,we===r.stone&&Jt&&xe>=ne-4){let de=kn(n,pt,xe,Ht);de<.06?we=r.coal:de<.09?we=r.iron:de<.096&&(we=r.ruby)}Y[be(At,xe,ht)]=we}for(let xe=ne+1;xe<=Xn;xe++)Y[be(At,xe,ht)]=xe===Xn&&(Gt==="snow"||Gt==="snowfield")?r.ice:r.water}F(Y,G,ot,Dt,Tt);for(let ht=0;ht<_g.length;ht++){let At=_g[ht],pt=r[At.ore];for(let Ht=0;Ht<At.count;Ht++){let ne=jt=>kn(n+31*ht+jt,G*977+Ht,jt,ot*131+Ht);if(ne(9)>At.chance)continue;let Jt=Math.floor(ne(1)*16),Gt=At.y0+Math.floor(ne(2)*(At.y1-At.y0)),gt=Math.floor(ne(3)*16);for(let jt=0;jt<At.size;jt++){Jt>=0&&Jt<16&&gt>=0&&gt<16&&Gt>0&&Gt<64&&Y[be(Jt,Gt,gt)]===r.stone&&(Y[be(Jt,Gt,gt)]=pt);let qt=Math.floor(ne(10+jt)*6);qt===0?Jt++:qt===1?Jt--:qt===2?Gt++:qt===3?Gt--:qt===4?gt++:gt--}}}let te=e?st.chunk(G,ot):[];O(Y,G,ot,Dt,Tt,Wt,ce,te);for(let ht of te)pg(Y,G,ot,ht,e,r,X);if(yt)for(let ht of yt.chunk(G,ot))gg(Y,G,ot,ht,e,r.byId);let K=ce.stele;if(Math.floor(K.x/16)===G&&Math.floor(K.z/16)===ot){let ht=K.x-Q,At=K.z-ut;Y[be(ht,K.y,At)]=r.stele,Y[be(ht,K.y+1,At)]=r.stele}let Z=ce.portal;if(r.portal&&Z&&Math.floor(Z.x/16)===G&&Math.floor(Z.z/16)===ot){let ht=Z.x-Q,At=Z.z-ut;for(let pt=Math.max(1,Z.y-3);pt<Z.y;pt++)(!Y[be(ht,pt,At)]||Y[be(ht,pt,At)]===r.water)&&(Y[be(ht,pt,At)]=r.stone);Y[be(ht,Z.y,At)]=r.portal,Y[be(ht,Z.y+1,At)]=r.portal}return Y}function F(G,ot,Y,Q,ut){let Tt=ot*16,Dt=Y*16,ce=4,Wt=16/ce+1,te=64/ce+1,K=new Float32Array(Wt*Wt*te);for(let At=0;At<te;At++)for(let pt=0;pt<Wt;pt++)for(let Ht=0;Ht<Wt;Ht++){let ne=Tt+Ht*ce,Jt=At*ce,Gt=Dt+pt*ce,gt=g(ne/22,Jt/14,Gt/22)-.5,jt=v(ne/22,Jt/14,Gt/22)-.5;K[(At*Wt+pt)*Wt+Ht]=gt*gt+jt*jt}let Z=(At,pt,Ht)=>K[(pt*Wt+Ht)*Wt+At],ht=A(ot,Y);for(let At=0;At<16;At++)for(let pt=0;pt<16;pt++){let Ht=Q[(At+1)*ut+pt+1],ne=Ht<=Xn+1,Jt=ne?Ht-5:Ht,Gt=pt>>2,gt=At>>2,jt=(pt&3)/ce,qt=(At&3)/ce;for(let de=3;de<=Jt;de++){let V=de>>2,D=(de&3)/ce,ct=Z(Gt,V,gt)+(Z(Gt+1,V,gt)-Z(Gt,V,gt))*jt,dt=Z(Gt,V,gt+1)+(Z(Gt+1,V,gt+1)-Z(Gt,V,gt+1))*jt,S=Z(Gt,V+1,gt)+(Z(Gt+1,V+1,gt)-Z(Gt,V+1,gt))*jt,b=Z(Gt,V+1,gt+1)+(Z(Gt+1,V+1,gt+1)-Z(Gt,V+1,gt+1))*jt;if((ct+(dt-ct)*qt)*(1-D)+(S+(b-S)*qt)*D<.008){let H=be(pt,de,At);G[H]!==r.bedrock&&G[H]!==r.water&&(G[H]=0)}}if(!ht.length||ne)continue;let xe=Tt+pt,we=Dt+At;for(let de of ht){let V=Math.max(0,Math.min(1,((xe-de.ax)*de.dx+(we-de.az)*de.dz)/(de.len*de.len))),D=de.ax+de.dx*V,ct=de.az+de.dz*V,dt=Math.hypot(xe-D,we-ct),S=de.w*Math.sin(Math.PI*V);if(dt<S)for(let b=de.floor+Math.floor(dt*2);b<=Ht;b++){let B=be(pt,b,At);G[B]!==r.water&&(G[B]=0)}}}}function O(G,ot,Y,Q,ut,Tt,Dt,ce){let Wt=ot*16,te=Y*16;for(let K=0;K<16;K++)for(let Z=0;Z<16;Z++){let ht=Wt+Z,At=te+K,pt=Q[(K+1)*ut+Z+1],Ht=Tt[K*16+Z];if(pt+1>=64||Math.hypot(ht-Dt.x,At-Dt.z)<48)continue;let ne=G[be(Z,pt,K)],Jt=be(Z,pt+1,K);if(G[Jt])continue;let Gt=Ds(n+11,ht,At),gt=Ds(n+13,ht,At);ne===r.grass?Gt<.012&&o.length?G[Jt]=o[Math.floor(gt*o.length)]:Gt<(Ht==="plains"?.1:.05)&&r.tallgrass?G[Jt]=r.tallgrass:Ht==="forest"&&Gt<.08&&r.fern?G[Jt]=r.fern:Ht==="forest"&&Gt<.084&&r.mushR&&(G[Jt]=gt<.5?r.mushR:r.mushB):ne===r.sand&&Ht==="desert"&&pt>Xn+1&&Gt<.008&&r.deadbush&&(G[Jt]=r.deadbush)}for(let K=2;K<14;K++)for(let Z=2;Z<14;Z++){let ht=Wt+Z,At=te+K,pt=Q[(K+1)*ut+Z+1],Ht=Tt[K*16+Z],ne=G[be(Z,pt,K)];if(Math.abs(ht-Dt.x)<7&&Math.abs(At-Dt.z)<7||ce.some(jt=>Math.abs(ht-jt.x)<_i+2&&Math.abs(At-jt.z)<_i+2))continue;let Jt=Ds(n+7,ht,At),Gt=Ds(n+9,ht,At);if(Ht==="desert"&&ne===r.sand&&pt>Xn+1&&Jt<.008&&r.cactus){let jt=1+Math.floor(Gt*3);for(let qt=pt+1;qt<=pt+jt&&qt<64;qt++)G[be(Z,qt,K)]=r.cactus;continue}if(Ht==="snow"&&ne===r.snow&&Jt<.02){et(G,Z,K,pt,5+Math.floor(Gt*3));continue}if(Ht==="snowfield"&&ne===r.snowb&&Jt<.003){et(G,Z,K,pt,4+Math.floor(Gt*2));continue}if(Ht==="bamboo"&&ne===r.grass&&r.bamboo&&Jt<.07){for(let jt=pt+1;jt<=pt+4+Math.floor(Gt*5)&&jt<64;jt++){let qt=be(Z,jt,K);if(G[qt]&&G[qt]!==r.tallgrass)break;G[qt]=r.bamboo}continue}let gt=Ht==="forest"?.035:Ht==="plains"?.003:0;ne===r.grass&&Jt<gt&&tt(G,Z,K,pt,ht,At,4+Math.floor(Gt*2))}}function tt(G,ot,Y,Q,ut,Tt,Dt){let ce=Q+Dt;if(!(ce+2>=64)){for(let Wt=ce-2;Wt<=ce+1;Wt++){let te=Wt>=ce?1:2;for(let K=-te;K<=te;K++)for(let Z=-te;Z<=te;Z++){if(te===2&&Math.abs(Z)===2&&Math.abs(K)===2&&kn(n,ut+Z,Wt,Tt+K)<.6)continue;let ht=be(ot+Z,Wt,Y+K);G[ht]===r.air&&(G[ht]=r.leaves)}}G[be(ot,Q,Y)]=r.dirt;for(let Wt=Q+1;Wt<=ce;Wt++)G[be(ot,Wt,Y)]=r.log}}function et(G,ot,Y,Q,ut){let Tt=Q+ut;if(!(Tt+2>=64)){for(let Dt=Q+2;Dt<=Tt+1;Dt++){let ce=Tt+1-Dt,Wt=ce>=4?2:ce>=1?1:0;for(let te=-Wt;te<=Wt;te++)for(let K=-Wt;K<=Wt;K++){if(Wt===2&&Math.abs(K)+Math.abs(te)>3)continue;let Z=be(ot+K,Dt,Y+te);G[Z]===r.air&&(G[Z]=r.sleaves)}}G[be(ot,Q,Y)]=r.dirt;for(let Dt=Q+1;Dt<=Tt;Dt++)G[be(ot,Dt,Y)]=r.slog}}{let G=N();R=G.x,L=G.z}let X={height:y,baseHeight:m,biomeOf:k,climate:E,genChunk:I,findSpawn:N,SEA:Xn},st=dg(n,X,e);X.villages=st;let yt=e&&e.ruins?mg(n,X,e):null;return X.ruins=yt,X}function Hf(n,t,e,i,s,r,o){let a=i/2,h=n-a,u=n+a,p=t,f=t+s,d=e-a,g=e+a,v=Math.floor(h),m=Math.floor(u-1e-6),_=Math.floor(p),y=Math.floor(f-1e-6),E=Math.floor(d),k=Math.floor(g-1e-6),R=!1;for(let L=_;L<=y;L++)for(let U=E;U<=k;U++)for(let N=v;N<=m;N++){let A=r(N,L,U);if(!A)continue;let I=A===!0?ew:A;for(let F of I){let O=N+F[0],tt=L+F[1],et=U+F[2],X=N+F[3],st=L+F[4],yt=U+F[5];if(!(X<=h+1e-6||O>=u-1e-6||st<=p+1e-6||tt>=f-1e-6||yt<=d+1e-6||et>=g-1e-6)){if(!o)return!0;R=!0,o.push([O,tt,et,X,st,yt])}}}return R}var ew=[[0,0,0,1,1,1]],ca=(n,t,e,i,s,r)=>Hf(n,t,e,i,s,r,null),Mg=(n,t,e=.6,i=1.8)=>!ca(n.x,n.y,n.z,e,i,t);function Jc(n,t,e,i,s={}){let r=s.w||.6,o=s.h||1.8,a=!!s.canStep,h=r/2,u=!1,p=0,f=Math.max(Math.abs(t.x),Math.abs(t.y),Math.abs(t.z))*e,d=Math.max(1,Math.ceil(f/.3)),g=e/d,v=[];for(let m=0;m<d;m++){let _=t.y*g;_&&(v.length=0,Hf(n.x,n.y+_,n.z,r,o,i,v)?(_<0?(n.y=Math.max(...v.map(y=>y[4])),u=!0):n.y=Math.min(...v.map(y=>y[1]))-o,t.y=0):n.y+=_);for(let y of["x","z"]){let E=t[y]*g;if(!E)continue;let k={x:n.x,y:n.y,z:n.z};if(k[y]+=E,v.length=0,!Hf(k.x,k.y,k.z,r,o,i,v)){n[y]=k[y];continue}if(a&&(u||s.grounded)){let L=Math.max(...v.map(U=>U[4]));if(L-n.y>0&&L-n.y<=1.01&&!ca(k.x,L,k.z,r,o,i)&&!ca(n.x,L,n.z,r,o,i)){p+=L-n.y,n.y=L,n[y]=k[y];continue}}let R=y==="x"?0:2;n[y]=E>0?Math.min(...v.map(L=>L[R]))-h-1e-4:Math.max(...v.map(L=>L[R+3]))+h+1e-4,ca(n.x,n.y,n.z,r,o,i)&&(n[y]=k[y]-E),t[y]=0}}return!u&&t.y<=0&&ca(n.x,n.y-.02,n.z,r,o,i)&&(u=!0),{onGround:u,stepped:p}}function nw(n,t,e,i,s,r){let o=[n.x,n.y,n.z],a=[t.x,t.y,t.z],h=null;for(let u of r){let p=[e+u[0],i+u[1],s+u[2]],f=[e+u[3],i+u[4],s+u[5]],d=0,g=1/0,v=-1,m=!0;for(let _=0;_<3&&m;_++){if(Math.abs(a[_])<1e-12){(o[_]<p[_]||o[_]>f[_])&&(m=!1);continue}let y=(p[_]-o[_])/a[_],E=(f[_]-o[_])/a[_];y>E&&([y,E]=[E,y]),y>d&&(d=y,v=_),E<g&&(g=E),d>g&&(m=!1)}if(m&&(!h||d<h.t)){let _=[0,0,0];v>=0&&(_[v]=-Math.sign(a[v])),h={t:d,face:v>=0?_:null}}}return h}function Kr(n,t,e,i,s,r){let o=Math.floor(n.x),a=Math.floor(n.y),h=Math.floor(n.z),u=Math.sign(t.x),p=Math.sign(t.y),f=Math.sign(t.z),d=u?Math.abs(1/t.x):1/0,g=p?Math.abs(1/t.y):1/0,v=f?Math.abs(1/t.z):1/0,m=u?(u>0?o+1-n.x:n.x-o)*d:1/0,_=p?(p>0?a+1-n.y:n.y-a)*g:1/0,y=f?(f>0?h+1-n.z:n.z-h)*v:1/0,E=[0,0,0],k=0;for(;k<=e;){let R=i(o,a,h);if(R&&s(R)){let L=r&&r(R);if(!L)return{x:o,y:a,z:h,n:R,face:E,dist:k};let U=nw(n,t,o,a,h,L);if(U&&U.t<=e)return{x:o,y:a,z:h,n:R,face:U.face||E,dist:U.t}}m<_&&m<y?(o+=u,k=m,m+=d,E=[-u,0,0]):_<y?(a+=p,k=_,_+=g,E=[0,-p,0]):(h+=f,k=y,y+=v,E=[0,0,-f])}return null}var $f={};Gn($f,{ACC:()=>Ag,BOOST:()=>Gf,BRAKE:()=>Tg,CONN:()=>vi,DECAY:()=>Rg,DIR:()=>ha,FRIC:()=>Eg,MAX:()=>ua,OPP:()=>to,SLOPE_G:()=>Wf,UP:()=>zi,blockId:()=>fa,connect:()=>Qc,isStraight:()=>Xf,linked:()=>Cg,mount:()=>qf,next:()=>da,pos:()=>tu,shapeOf:()=>Qr,step:()=>Yf});var vi={ns:["n","s"],ew:["e","w"],ne:["n","e"],nw:["n","w"],se:["s","e"],sw:["s","w"],asc_n:["n","s"],asc_s:["s","n"],asc_e:["e","w"],asc_w:["w","e"]},zi={asc_n:"n",asc_s:"s",asc_e:"e",asc_w:"w"},ha={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]},to={n:"s",s:"n",e:"w",w:"e"},iw=["ns","ew","ne","nw","se","sw"],Sg={n:[.5,0],s:[.5,1],e:[1,.5],w:[0,.5]},Ag=3,ua=6,Gf=11,Eg=.8,Tg=6,Rg=1.5,Wf=2.5,Xf=n=>n==="ns"||n==="ew"||!!zi[n],fa=(n,t)=>(n?"powered_rail":"rail")+(t==="ns"?"":"_"+t),Kc=(n,t)=>vi[n].find(e=>e!==t);function Qr(n,t){return!t||n===t?n==="n"||n==="s"?"ns":"ew":iw.find(e=>vi[e].includes(n)&&vi[e].includes(t))||null}function da(n,t,e,i,s,r){let[o,a]=ha[s];for(let h of zi[r]===s?[1]:[0,-1]){let u=n(t+o,e+h,i+a);if(u&&vi[u.shape].includes(to[s])&&zi[u.shape]===to[s]==(h===-1))return{x:t+o,y:e+h,z:i+a,r:u}}return null}function Cg(n,t,e,i){let s=n(t,e,i);return s?vi[s.shape].filter(r=>da(n,t,e,i,r,s.shape)):[]}function wg(n){let t=n.filter(e=>e.dy===1);if(t.length>1)return null;if(t.length){let e=t[0].d,i=n.find(s=>s!==t[0]);return!i||i.d===to[e]?"asc_"+e:null}return n.length===2?Qr(n[0].d,n[1].d):Qr(n[0].d)}function Qc(n,t,e,i,s,r="n"){let o=[];for(let u of["n","e","s","w"]){let[p,f]=ha[u],d=to[u];for(let g of[0,1,-1]){let v=t+p,m=e+g,_=i+f,y=n(v,m,_);if(!y)continue;if(vi[y.shape].includes(d)&&zi[y.shape]===d==(g===-1)){o.push({d:u,dy:g,pri:0});break}let E=Cg(n,v,m,_);if(E.length>=2)continue;let k=null;if(g===-1?k=!E.length||E[0]===u?"asc_"+d:null:zi[y.shape]&&E.includes(zi[y.shape])||(k=E.length?Qr(E[0],d):Qr(d)),k&&(!y.powered||Xf(k))){o.push({d:u,dy:g,pri:1,ns:k,at:[v,m,_]});break}}}o.sort((u,p)=>u.pri-p.pri);let a=[];for(let u of o){if(a.length===2)break;let p=wg(a.concat([u]));!p||s&&!Xf(p)||a.push(u)}return{shape:a.length?wg(a):Qr(r),updates:a.filter(u=>u.pri===1).map(u=>[u.at[0],u.at[1],u.at[2],u.ns])}}function qf(n,t,e,i,s,r,o=()=>!1){let a=vi[n],h=p=>ha[p][0]*s+ha[p][1]*r+(o(p)?.01:0),u=h(a[0])>=h(a[1])?a[0]:a[1];return{x:t,y:e,z:i,shape:n,from:u===a[0]?a[1]:a[0],s:.5,v:0,lastIn:0}}function Yf(n,t,e,i){let s=i(n.x,n.y,n.z);if(!s)return n.v=0,n;for(n.shape=s.shape,vi[s.shape].includes(n.from)||(n.from=vi[s.shape][0]),e<-.1&&n.lastIn>=-.1&&n.v===0&&(n.from=Kc(s.shape,n.from),n.s=1-n.s),n.lastIn=e,s.powered&&(n.v=Math.max(n.v,Gf)),e>.1?n.v<ua&&(n.v=Math.min(ua,n.v+Ag*t)):e<-.1?n.v=Math.max(0,n.v-Tg*t):n.v=Math.max(0,n.v-Eg*t),n.v>ua&&!s.powered&&(n.v=Math.max(ua,n.v-Rg*t)),zi[s.shape]&&(n.v+=(Kc(s.shape,n.from)===zi[s.shape]?-Wf:Wf)*t,n.v<0&&(n.from=Kc(s.shape,n.from),n.s=1-n.s,n.v=-n.v)),n.s+=n.v*t;n.s>=1;){let r=Kc(s.shape,n.from),o=da(i,n.x,n.y,n.z,r,s.shape);if(o)n.x=o.x,n.y=o.y,n.z=o.z,n.from=to[r],n.s-=1,s=o.r,n.shape=s.shape,s.powered&&(n.v=Math.max(n.v,Gf));else{n.s=1,n.v=0;break}}return n}function tu(n){let t=vi[n.shape],e=t.includes(n.from)?n.from:t[0],i=t[0]===e?t[1]:t[0],s=Sg[e],r=Sg[i],o=[.5,.5],a=Math.max(0,Math.min(1,n.s)),[h,u,p]=a<.5?[s,o,a*2]:[o,r,a*2-1],f=h[0]+(u[0]-h[0])*p,d=h[1]+(u[1]-h[1])*p,g=zi[n.shape],v=g?g==="n"?1-d:g==="s"?d:g==="e"?f:1-f:0,m=g?i===g?1:-1:0;return{x:n.x+f,y:n.y+v,z:n.z+d,yaw:Math.atan2(-(u[0]-h[0]),-(u[1]-h[1])),pitch:Math.atan2(m,1)*(g?1:0)}}var Qf={};Gn(Qf,{WINDOW:()=>sw,create:()=>Zf,reel:()=>Jf,roll:()=>Kf,tick:()=>jf});var sw=1.3,Ig=n=>3+n()*6;function Zf(n=Math.random){return{phase:"wait",t:0,biteAt:Ig(n),rnd:n}}function jf(n,t){return n.t+=t,n.phase==="wait"&&n.t>=n.biteAt?(n.phase="bite",n.t=0,"bite"):n.phase==="bite"&&n.t>1.3?(n.phase="wait",n.t=0,n.biteAt=Ig(n.rnd),"escape"):null}var Jf=n=>n&&n.phase==="bite"?"catch":"early";function Kf(n,t=Math.random){let e=n.reduce((s,r)=>s+r.w,0),i=t()*e;for(let s of n)if(i-=s.w,i<0)return s;return n[n.length-1]}function Pg(n){return{stats:Object.assign({},n&&n.stats),done:Object.assign({},n&&n.done)}}function Lg(n,t,e=1){n.stats[t]=(n.stats[t]||0)+e}function Dg(n,t,e=Date.now()){let i=[];for(let s of t)!n.done[s.id]&&(n.stats[s.stat]||0)>=s.need&&(n.done[s.id]=e,i.push(s));return i}var Ng=(n,t)=>Math.min(t.need,n.stats[t.stat]||0);function Ug(n,t,e,i,s=5){let r=0;for(let o of n)Math.abs(o[0]-t)<=s&&Math.abs(o[1]-e)<=s&&Math.abs(o[2]-i)<=s&&r++;return r}function Fg(n){let t=new Uint8Array(256);for(let e=0;e<16;e++)for(let i=0;i<16;i++){let s=0;for(let r=63;r>=0;r--){let o=n[be(i,r,e)];if(o){s=o;break}}t[e*16+i]=s}return t}var kg=n=>btoa(String.fromCharCode.apply(null,n)),Og=n=>Uint8Array.from(atob(n),t=>t.charCodeAt(0));var ow=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],eu=class{constructor(t,e){this.reg=t,this.tops=new Map,this.tiles=new Map,this.portals=new Map,this.dirty=!1,this.rgb=[];for(let i of t.blocks)this.rgb[i.n]=ow(i.colors.top);if(e&&e.tops)for(let i in e.tops)try{this.tops.set(i,Og(e.tops[i]))}catch{}if(e&&Array.isArray(e.portals))for(let i of e.portals)this.portals.set(i.x+","+i.z,i)}scan(t,e,i=4){let s=0;for(let[r,o]of t.chunks){if(s>=i)break;if(!o.vox||this.tops.has(r)&&!(e&&e.has(r)))continue;e&&e.delete(r);let a=Fg(o.vox);this.tops.set(r,a),this.tiles.delete(r),this.dirty=!0,s++;let[h,u]=ug(r);for(let[p,f]of[...this.portals])Math.floor(f.x/16)===h&&Math.floor(f.z/16)===u&&this.portals.delete(p);for(let p=0;p<256;p++){let f=this.reg.get(a[p]);if(f&&(f.interact==="portal"||f.interact==="shadow_portal")){let d=h*16+p%16,g=u*16+Math.floor(p/16);this.portals.set(d+","+g,{x:d,z:g,name:f.name_zh})}}}}tile(t){let e=this.tiles.get(t);if(e)return e;let i=this.tops.get(t);if(!i)return null;e=document.createElement("canvas"),e.width=e.height=16;let s=e.getContext("2d"),r=s.createImageData(16,16);for(let o=0;o<256;o++){let a=this.rgb[i[o]]||[239,235,221],h=o*4,u=.95+(o*2654435761>>>28)/16*.1;r.data[h]=a[0]*u,r.data[h+1]=a[1]*u,r.data[h+2]=a[2]*u,r.data[h+3]=i[o]?255:0}return s.putImageData(r,0,0),this.tiles.set(t,e),e}draw(t,e,i,s,r,o){t.imageSmoothingEnabled=!1;let a=e-r/2/s,h=i-o/2/s,u=e+r/2/s,p=i+o/2/s;for(let f=Math.floor(h/16);f<=Math.floor(p/16);f++)for(let d=Math.floor(a/16);d<=Math.floor(u/16);d++){let g=this.tile(Oi(d,f));g&&t.drawImage(g,Math.round((d*16-a)*s),Math.round((f*16-h)*s),Math.ceil(16*s),Math.ceil(16*s))}return{x0:a,z0:h}}explored(t,e){return this.tops.has(Oi(Math.floor(t/16),Math.floor(e/16)))}serialize(){let t={};for(let[e,i]of this.tops)t[e]=kg(i);return this.dirty=!1,{tops:t,portals:[...this.portals.values()]}}};function td(n,t,e,i,s,r){let o=Math.atan2(-Math.cos(i),-Math.sin(i));n.save(),n.translate(t,e),n.rotate(o),n.fillStyle=r,n.strokeStyle="#EFEBDD",n.lineWidth=2,n.beginPath(),n.moveTo(s,0),n.lineTo(-s*.7,s*.65),n.lineTo(-s*.35,0),n.lineTo(-s*.7,-s*.65),n.closePath(),n.stroke(),n.fill(),n.restore()}var id={};Gn(id,{ARENA_R:()=>pa,H0:()=>bi,LAIR:()=>Mi,findFrame:()=>nd,makeShadowTerrain:()=>ed});var bi=22,Mi={x:0,z:40},pa=14;function ed(n,t){let e=f=>t.num(f),i={stone:e("shadow_stone"),moss:e("shadow_moss"),vein:e("shadow_vein"),ore:e("dark_crystal_ore"),bedrock:e("bedrock"),frame:e("dark_crystal"),portal:e("shadow_portal"),bricks:e("shadow_bricks")},s=yi(n+11),r=yi(n+23),o=(f,d)=>f<d?1:f<d+8?1-(f-d)/8:0;function a(f,d){let g=bi+ns(s,f/64,d/64,3)*10,v=Math.max(o(Math.hypot(f-.5,d-.5),9),o(Math.hypot(f-Mi.x,d-Mi.z),pa+2));return g=g*(1-v)+bi*v,Math.max(6,Math.min(54,Math.round(g)))}let h=new Set;for(let f=0;f<8;f++)h.add(Math.round(Mi.x+Math.cos(f*Math.PI/4)*pa)+","+Math.round(Mi.z+Math.sin(f*Math.PI/4)*pa));function u(f,d){let g=new Uint8Array(16384),v=f*16,m=d*16;for(let _=0;_<16;_++)for(let y=0;y<16;y++){let E=v+y,k=m+_,R=a(E,k),L=Math.hypot(E-.5,k-.5),U=Math.hypot(E-Mi.x,k-Mi.z);for(let N=0;N<=R;N++){let A=N===0?i.bedrock:N===R?i.moss:i.stone;if(A===i.stone){let I=kn(n,E,N,k);N<16&&I<.014?A=i.ore:I>.995&&(A=i.vein)}g[be(y,N,_)]=A}if(L>6&&Math.abs(r(E/30,k/30))<.035&&(g[be(y,R,_)]=i.vein),U<pa-1&&(g[be(y,R,_)]=(Math.floor(E)+Math.floor(k))%2?i.bricks:i.stone),h.has(E+","+k)){for(let N=R+1;N<=R+4;N++)g[be(y,N,_)]=i.bricks;g[be(y,R+5,_)]=i.vein}if(k===0&&E>=-1&&E<=2)for(let N=bi+1;N<=bi+5;N++){let A=E>=0&&E<=1&&N>=bi+2&&N<=bi+4;g[be(y,N,_)]=A?i.portal:i.frame}}return g}let p={x:1,y:bi+1,z:2.5,stele:{x:1,y:bi+1,z:10}};return{height:a,baseHeight:a,biomeOf:()=>"shadow",climate:()=>({t:0,u:0}),genChunk:u,findSpawn:()=>p,SEA:0,villages:{around:()=>[],chunk:()=>[]}}}function nd(n,t,e,i,s,r=o=>o===0){for(let o of[[1,0],[0,1]])for(let a=-2;a<=1;a++)for(let h=-4;h<=1;h++){let u=t+o[0]*a,p=i+o[1]*a,f=e+h,d=(m,_)=>[u+o[0]*m,f+_,p+o[1]*m],g=[];for(let m=0;m<2;m++)for(let _=0;_<3;_++)g.push(d(m,_));if(!g.every(m=>r(n(m[0],m[1],m[2]))))continue;let v=[];for(let m=0;m<3;m++)v.push(d(-1,m),d(2,m));for(let m=0;m<2;m++)v.push(d(m,-1),d(m,3));if(v.every(m=>n(m[0],m[1],m[2])===s)&&v.some(m=>m[0]===t&&m[1]===e&&m[2]===i))return g}return null}var ga={};Gn(ga,{HOTBAR:()=>sd,SIZE:()=>nu,add:()=>Ke,canAdd:()=>Qs,count:()=>On,craft:()=>od,craftable:()=>su,createInventory:()=>Ks,deserialize:()=>iu,moveBetween:()=>ad,moveSlot:()=>rd,remove:()=>is,serialize:()=>ma,takeFromSlot:()=>zn});var nu=36,sd=9;function Ks(n=36){return{slots:new Array(n).fill(null)}}function Ke(n,t,e,i=()=>64){let s=i(t);for(let r=0;r<n.slots.length&&e>0;r++){let o=n.slots[r];if(o&&o.id===t&&o.count<s){let a=Math.min(e,s-o.count);o.count+=a,e-=a}}for(let r=0;r<n.slots.length&&e>0;r++)if(!n.slots[r]){let o=Math.min(e,s);n.slots[r]={id:t,count:o},e-=o}return e}function On(n,t){return n.slots.reduce((e,i)=>e+(i&&i.id===t?i.count:0),0)}function is(n,t,e){if(On(n,t)<e)return!1;for(let i=n.slots.length-1;i>=0&&e>0;i--){let s=n.slots[i];if(s&&s.id===t){let r=Math.min(e,s.count);s.count-=r,e-=r,s.count||(n.slots[i]=null)}}return!0}function zn(n,t,e=1){let i=n.slots[t];if(!i||i.count<e)return null;i.count-=e;let s=i.id;return i.count||(n.slots[t]=null),s}function rd(n,t,e,i=()=>64){if(t===e)return;let s=n.slots[t],r=n.slots[e];if(s&&r&&s.id===r.id){let o=Math.min(s.count,i(s.id)-r.count);r.count+=o,s.count-=o,s.count||(n.slots[t]=null);return}n.slots[t]=r,n.slots[e]=s}function Qs(n,t,e,i=()=>64){let s={slots:n.slots.map(r=>r&&{...r})};return Ke(s,t,e,i)===0}var ma=n=>n.slots.map(t=>t?Number.isFinite(t.dur)?[t.id,t.count,t.dur]:[t.id,t.count]:0);function iu(n,t=36){let e=Ks(t);return(n||[]).slice(0,t).forEach((i,s)=>{Array.isArray(i)&&typeof i[0]=="string"&&i[1]>0&&(e.slots[s]={id:i[0],count:i[1]|0},Number.isFinite(i[2])&&(e.slots[s].dur=i[2]))}),e}function su(n,t,e={}){if(t.blueprint&&!(e.owned&&e.owned.has(t.blueprint)))return{ok:!1,reason:"blueprint"};if(t.needs&&!(e.near&&e.near.has(t.needs)))return{ok:!1,reason:"needs"};for(let i in t.in)if(On(n,i)<t.in[i])return{ok:!1,reason:"materials"};return{ok:!0}}function od(n,t,e=()=>64,i){let s=su(n,t,i||{near:new Set([t.needs]),owned:new Set([t.blueprint])});if(!s.ok)return s;let r=n.slots.map(o=>o&&{...o});for(let o in t.in)is(n,o,t.in[o]);return Ke(n,t.out.id,t.out.count,e)>0?(n.slots=r,{ok:!1,reason:"full"}):{ok:!0}}function ad(n,t,e,i,s=()=>64){let r=n.slots[t],o=e.slots[i];if(r&&o&&r.id===o.id){let a=Math.min(r.count,s(r.id)-o.count);o.count+=a,r.count-=a,r.count||(n.slots[t]=null);return}n.slots[t]=o,e.slots[i]=r}function aw(n=0){return{coins:n|0,earned:0,spent:0,owned:[]}}var eo=(n,t)=>n.owned.includes(t),zg=(n,t)=>n?t?2:1:0;function Bn(n,t){return t=Math.max(0,t|0),n.coins+=t,n.earned+=t,n.coins}function tr(n,t){return t=Math.max(0,t|0),n.coins<t?!1:(n.coins-=t,n.spent+=t,!0)}function Bg(n){return n.blocks.concat(n.items).filter(t=>t&&t.buy).map(t=>({id:t.id,name_zh:t.name_zh,qty:t.buy.qty||1,price:t.buy.price|0,locked:t.buy.locked||null})).concat((n.blueprints||[]).map(t=>({id:t.id,name_zh:t.name_zh,qty:1,price:t.price|0,locked:t.locked||null,blueprint:!0,desc:t.desc||""})))}function Vg(n,t,e,i=()=>64){return e?e.locked?{ok:!1,reason:"locked"}:e.blueprint&&eo(n,e.id)?{ok:!1,reason:"owned"}:n.coins<e.price?{ok:!1,reason:"coins"}:e.blueprint?(tr(n,e.price),n.owned.push(e.id),{ok:!0}):Qs(t,e.id,e.qty,i)?(tr(n,e.price),Ke(t,e.id,e.qty,i),{ok:!0}):{ok:!1,reason:"full"}:{ok:!1,reason:"missing"}}var Hg=n=>({coins:n.coins,earned:n.earned,spent:n.spent,owned:n.owned.slice()});function Gg(n){let t=aw(n&&n.coins);return n&&(t.earned=n.earned|0,t.spent=n.spent|0,t.owned=Array.isArray(n.owned)?n.owned.slice():[]),t}function Xg(n){let t=()=>n&&n.KidsAuth,e=()=>n&&n.KidsCoins;return{loggedIn:()=>{try{return!!(t()&&t().isLoggedIn())}catch{return!1}},ready(){let i=e();return this.loggedIn()&&!!i&&typeof i.balance=="function"&&typeof i.spend=="function"},balance:()=>{try{let i=e().balance();return typeof i=="number"?i:null}catch{return null}},spend:(i,s)=>e().spend({amount:i,item:s}),report:i=>{try{e().report&&e().report(i)}catch{}}}}function qg(n,{mode:t="local",member:e=null}={}){return t==="member"&&e&&e.ready()?{source:"member",balance:()=>e.balance()??0,earn:(s,r)=>(e.report({type:"game",item:r||"hero-world",correct:s,total:s}),e.balance()),canSpend:s=>(e.balance()??0)>=s,spend:async(s,r)=>{try{let o=await e.spend(s,r);return o&&o.ok?{ok:!0}:{ok:!1,reason:o&&o.reason||"coins"}}catch{return{ok:!1,reason:"offline"}}}}:{source:"local",balance:()=>n.coins,earn:s=>Bn(n,s),canSpend:s=>n.coins>=s,spend:async s=>tr(n,s)?{ok:!0}:{ok:!1,reason:"coins"}}}function Yg(){let n=()=>{};return{online:!1,join:()=>Promise.resolve({ok:!1,reason:"offline"}),leave:n,sendState:n,sendBlock:n,sendEmote:n,on:n}}var dd={};Gn(dd,{createStory:()=>ld,currentMain:()=>ud,dailyPicks:()=>$g,dailyProgress:()=>fd,restartTutorial:()=>cd,skipTutorial:()=>ru,tick:()=>hd});function ld(n){return n=n||{},{tut:n.tut||{step:0,base:null,done:!1},main:n.main|0,daily:n.daily||null}}function $g(n,t,e=3){let i=2166136261;for(let o of String(t))i=Math.imul(i^o.charCodeAt(0),16777619)>>>0;let s=n.map((o,a)=>a),r=[];for(;r.length<Math.min(e,n.length);)i=Math.imul(i^i>>>13,2654435761)>>>0,r.push(s.splice(i%s.length,1)[0]);return r.map(o=>n[o].id)}var cd=n=>{n.tut={step:0,base:null,done:!1}},ru=(n,t)=>{n.tut={step:t.tutorial.length,base:null,done:!0}},ud=(n,t)=>t.main[n.main]||null;function hd(n,t,e,i){let s=[];if(!n.tut.done){let r=t.tutorial[n.tut.step];r?(n.tut.base==null&&(n.tut.base=e(r.stat)),e(r.stat)-n.tut.base>=r.need&&(s.push({kind:"tut",q:r}),n.tut.step++,n.tut.base=null,n.tut.step>=t.tutorial.length&&(n.tut.done=!0))):n.tut.done=!0}for(;n.main<t.main.length&&e(t.main[n.main].stat)>=t.main[n.main].need;)s.push({kind:"main",q:t.main[n.main]}),n.main++;if(!n.daily||n.daily.date!==i){let r=$g(t.daily,i);n.daily={date:i,picks:r,base:Object.fromEntries(r.map(o=>{let a=t.daily.find(h=>h.id===o);return[o,e(a.stat)]})),done:[]}}for(let r of n.daily.picks){if(n.daily.done.includes(r))continue;let o=t.daily.find(a=>a.id===r);o&&e(o.stat)-n.daily.base[r]>=o.need&&(n.daily.done.push(r),s.push({kind:"daily",q:o}))}return s}var fd=(n,t,e,i)=>{let s=t.daily.find(r=>r.id===i);return Math.min(s.need,Math.max(0,e(s.stat)-(n.daily&&n.daily.base[i]||0)))};var ya=[{name_zh:"\u55AE\u5B57",modules:["words"],types:["zh2en","en2zh","zh2en-type"]},{name_zh:"\u55AE\u5B57\uFF0B\u6587\u6CD5",modules:["words","grammar"],types:["grammar-fill","zh2en-type","en2zh"]},{name_zh:"\u53E5\u578B\uFF0B\u7247\u8A9E",modules:["words","grammar","patterns","phrases"],types:["pattern-choose","phrase-fill","grammar-fill","zh2en-type"]}],xa=100,Zg={choice:25,typed:40},uw=5,pd=100;function jg(){return{phase:0,hp:xa,retry:[],done:!1}}function Jg(n,t,e,i){if(n.done)return{done:!0};if(!t)return n.hp=Math.min(xa,n.hp+uw),i&&!n.retry.includes(i)&&n.retry.push(i),{ok:!1};i&&(n.retry=n.retry.filter(r=>r!==i));let s=e?Zg.typed:Zg.choice;return n.hp-=s,n.hp>0?{ok:!0,dmg:s}:n.phase<ya.length-1?(n.phase++,n.hp=xa,{ok:!0,dmg:s,phaseUp:n.phase}):(n.hp=0,n.done=!0,{ok:!0,dmg:s,done:!0})}var md=[{body:"#4A3A6B",belly:"#9C8AC8",wing:"#6B5A95"},{body:"#7A2E3A",belly:"#E09A7F",wing:"#A04A55"},{body:"#2E4A7A",belly:"#9CC4E8",wing:"#4A6EA8"}];function fw(){let n=document.createElement("canvas");n.width=128,n.height=80;let t=n.getContext("2d");for(let i of[34,94])t.fillStyle="#EFEBDD",t.beginPath(),t.ellipse(i,36,22,24,0,0,7),t.fill(),t.fillStyle="#151714",t.beginPath(),t.arc(i+4,40,10,0,7),t.fill(),t.fillStyle="#EFEBDD",t.beginPath(),t.arc(i+8,35,3,0,7),t.fill();t.strokeStyle="#151714",t.lineWidth=4,t.beginPath(),t.arc(64,60,10,.2,Math.PI-.2),t.stroke();let e=new Un(n);return e.colorSpace=en,e}function Kg(){let n=new sn,t=[],e=(a,h)=>{let u=new yn({color:a});return u.userData.base=new me(a),u.userData.role=h,t.push(u),u},i=(a,h,u,p,f,d,g,v,m=n)=>{let _=new Ue(new Xe(a,h,u),e(p,f));return _.position.set(d,g,v),m.add(_),_},s=md[0];i(2,1.4,2.8,s.body,"body",0,1.3,.2),i(1.6,.2,2.2,s.belly,"belly",0,.62,.2),i(.8,.8,1.2,s.body,"body",0,2,-1.4),i(1.3,1,1.3,s.body,"body",0,2.5,-2.2),i(.9,.4,.5,s.belly,"belly",0,2.2,-2.95);let r=new Ue(new Xe(1.15,.72,.02),new yn({map:fw(),transparent:!0}));r.position.set(0,2.62,-2.87),n.add(r);for(let a of[-1,1])i(.16,.42,.16,"#E0352B","accent",a*.42,3.18,-2.1),i(.4,.7,.4,s.wing,"wing",a*.7,.35,-.6),i(.4,.7,.4,s.wing,"wing",a*.7,.35,1);for(let a=0;a<3;a++)i(.22,.3,.3,"#E0352B","accent",0,2.12,-.6+a*.8);i(.7,.6,1.2,s.body,"body",0,1.1,2.1),i(.45,.4,1,s.body,"body",0,.95,3.1),i(.6,.12,.6,"#E0352B","accent",0,.95,3.75);let o=[-1,1].map(a=>{let h=new sn;return h.position.set(a*1,1.9,.2),n.add(h),i(2.4,.14,1.6,s.wing,"wing",a*1.2,0,0,h).rotation.x=-.55,i(2.4,.16,.16,"#E0352B","accent",a*1.2,.44,-.68,h),h});return n.userData={wings:o,mats:t,hitT:0},n.scale.setScalar(1.15),n}function Qg(n,t,e,i=.9){let s=n.userData;s.hitT=Math.max(0,s.hitT-e),s.wings[0].rotation.z=.25+Math.sin(t*3)*.45,s.wings[1].rotation.z=-s.wings[0].rotation.z,n.scale.setScalar(1.15*(1+s.hitT*.3));for(let r of s.mats)r.color.copy(r.userData.base).multiplyScalar(s.hitT>0?1.4:i)}function tx(n,t){let e=md[Math.min(md.length-1,t)];for(let i of n.userData.mats)e[i.userData.role]&&i.userData.base.set(e[i.userData.role])}function dw(){return new Map}function ex(n,t,e,i){let s=n.get(t);s||(s=new Map,n.set(t,s)),s.set(e,i)}function gd(n){let t=new Array(n.size*2),e=0;for(let[i,s]of n)t[e++]=i,t[e++]=s;return t}function pw(n){let t=new Map;for(let e=0;e+1<(n||[]).length;e+=2)t.set(n[e]|0,n[e+1]|0);return t}function nx(n){let t=dw();for(let e in n||{})t.set(e,pw(n[e]));return t}var ou=16;var sR=18;var ss=32;function ix(n){let t=n>>>0||7;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var on=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],Pt=(n,t=1,e=1)=>`rgba(${Math.round(Math.min(255,n[0]*t))},${Math.round(Math.min(255,n[1]*t))},${Math.round(Math.min(255,n[2]*t))},${e})`;function mw(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}function re(n,t){n.beginPath(),n.moveTo(t[0][0],t[0][1]);for(let e=1;e<t.length;e++)n.lineTo(t[e][0],t[e][1]);n.closePath(),n.fill()}function Bi(n,t,e,i,s){let r=3+Math.floor(t()*2),o=[];for(let a=0;a<r;a++){let h=a/r*Math.PI*2+t()*.8;o.push([e+Math.cos(h)*s*(.6+t()*.5),i+Math.sin(h)*s*(.6+t()*.5)])}re(n,o)}var gw=new Set(["flower","tallgrass","fern","deadbush","mushroom","ladder","door_open","wheat","rail","scaffold"]);function xw(n,t){let e=on(t.color),i=ix(mw(t.block+t.face)),s=ss;if(gw.has(t.pattern)){yw(n,t,e,i,s);return}let r=1;t.pattern==="stained"?r=.5:t.pattern==="glass"?r=.22:t.pattern==="water"?r=.72:t.pattern==="ice"&&(r=.78),n.fillStyle=Pt(e,1,r),n.fillRect(0,0,s,s);let o=t.pattern,a=t.accent?on(t.accent):null;if(o==="grass"&&t.face==="top"){n.fillStyle=Pt(e,1.12);for(let f=0;f<4;f++)Bi(n,i,i()*s,i()*s,5+i()*4)}if(o==="snow"&&t.face==="top"){n.fillStyle=Pt(e,.96);for(let f=0;f<4;f++)Bi(n,i,i()*s,i()*s,4+i()*4)}if((o==="grass"||o==="snow")&&t.face==="side"){let f=on(t.top);n.fillStyle=Pt(f);let d=[[0,0],[s,0]];for(let g=s;g>=0;g-=4)d.push([g,8+Math.round(i()*5)]);re(n,d)}if(o==="stone"||o==="bedrock")for(let f=0;f<5;f++)n.fillStyle=Pt(e,i()<.5?.9:1.08),Bi(n,i,i()*s,i()*s,4+i()*6);if(o==="ore"){for(let f=0;f<4;f++)n.fillStyle=Pt(e,.92),Bi(n,i,i()*s,i()*s,5);n.fillStyle=Pt(a);for(let f=0;f<5;f++)Bi(n,i,5+i()*(s-10),5+i()*(s-10),2.5+i()*2.5)}if(o==="sand")for(let f=0;f<26;f++)n.fillStyle=Pt(e,i()<.5?.92:1.05),n.fillRect(Math.floor(i()*s),Math.floor(i()*s),2,2);if(o==="log"&&t.face==="side")for(let f=3;f<s;f+=7)n.fillStyle=Pt(e,.82),n.fillRect(f,0,2,s);if(o==="log"&&t.face!=="side"&&(n.fillStyle=Pt(e,.85),n.fillRect(6,6,s-12,s-12),n.fillStyle=Pt(e,1.05),n.fillRect(11,11,s-22,s-22)),o==="leaves")for(let f=0;f<9;f++)n.fillStyle=Pt(e,i()<.5?.78:1.15),Bi(n,i,i()*s,i()*s,3+i()*4);if(o==="planks"||o==="table"&&t.face==="bottom"){for(let f=7;f<s;f+=8)n.fillStyle=Pt(e,.78),n.fillRect(0,f,s,1);n.fillStyle=Pt(e,.85),n.fillRect(12,0,1,7),n.fillRect(22,8,1,7),n.fillRect(6,16,1,7),n.fillRect(18,24,1,8)}if(o==="table"&&t.face==="top"&&(n.fillStyle=Pt(e,.8),n.fillRect(s/2-1,3,2,s-6),n.fillRect(3,s/2-1,s-6,2)),o==="table"&&t.face==="side"&&(n.fillStyle=Pt(e,.7),n.fillRect(6,10,7,14),n.fillStyle=Pt([185,182,174]),re(n,[[18,10],[27,12],[25,15],[19,14]]),n.fillStyle=Pt(e,.6),n.fillRect(21,14,2,10)),o==="glass"&&(n.fillStyle="rgba(255,255,255,0.45)",re(n,[[6,24],[9,24],[24,9],[24,6]])),o==="water"){n.fillStyle=Pt(e,1.18,.72);for(let f=6;f<s;f+=10)n.fillRect(4+Math.floor(i()*10),f,10,2)}if(o==="gold"&&(n.fillStyle=Pt(e,1.15),re(n,[[0,0],[s,0],[0,s]]),n.fillStyle=Pt(e,.9),re(n,[[s,s],[s,8],[8,s]])),o==="lamp"&&(t.face==="side"?(n.fillStyle=Pt(on("#F3E3B5")),n.fillRect(7,6,s-14,s-12),n.fillStyle=Pt(e,.85),n.fillRect(0,0,s,3),n.fillRect(0,s-3,s,3)):t.face==="top"&&(n.fillStyle=Pt(e,1.05),n.fillRect(8,8,s-16,s-16))),o==="torch"&&(n.clearRect(0,0,s,s),t.face==="side"?(n.fillStyle=Pt(on("#8C6640")),n.fillRect(13,0,6,s),n.fillStyle=Pt(on("#F2C46B")),n.fillRect(13,0,6,8),n.fillStyle=Pt(a),n.fillRect(14,0,4,4)):(n.fillStyle=Pt(on(t.face==="top"?"#F2C46B":"#8C6640")),n.fillRect(12,12,8,8))),o==="bed"&&(t.face==="top"?(n.fillStyle=Pt(a),n.fillRect(0,0,s,10),n.fillStyle=Pt(e,.85),n.fillRect(0,10,s,3)):t.face==="side"&&(n.fillStyle=Pt(on("#E0352B")),n.fillRect(0,0,s,14),n.fillStyle=Pt(a),n.fillRect(0,0,9,14))),o==="wool")for(let f=0;f<7;f++)n.fillStyle=Pt(e,i()<.5?.94:1.04),Bi(n,i,i()*s,i()*s,4+i()*4);if(o==="portal"&&(n.fillStyle=Pt(a),n.fillRect(5,5,s-10,s-10),n.fillStyle=Pt(a,1.3),re(n,[[s/2,8],[s-9,s/2],[s/2,s-8],[9,s/2]]),n.fillStyle=Pt(on("#EFEBDD"),1,.8),re(n,[[s/2,12],[s-13,s/2],[s/2,s-12],[13,s/2]]),n.fillStyle=Pt(a),n.fillRect(s/2-3,s/2-3,6,6)),o==="sandstone")for(let f=8;f<s;f+=9)n.fillStyle=Pt(e,.9),n.fillRect(0,f,s,2);if(o==="cactus")if(t.face==="side"){for(let f=4;f<s;f+=8)n.fillStyle=Pt(e,.82),n.fillRect(f,0,2,s);n.fillStyle=Pt(on("#EFEBDD"),1,.7);for(let f=0;f<6;f++)n.fillRect(Math.floor(i()*s),Math.floor(i()*s),2,2)}else n.fillStyle=Pt(e,.85),n.fillRect(6,6,s-12,s-12);if(o==="bamboo")if(t.face==="side"){n.fillStyle=Pt(e,.8),n.fillRect(0,0,5,s),n.fillRect(s-5,0,5,s),n.fillStyle=Pt(e,1.25);for(let f of[9,24])n.fillRect(0,f,s,3)}else n.fillStyle=Pt(e,1.2),n.fillRect(8,8,s-16,s-16);if(o==="snowblock")for(let f=0;f<5;f++)n.fillStyle=Pt(e,i()<.5?.94:1.03),Bi(n,i,i()*s,i()*s,4+i()*5);if(o==="ice"&&(n.fillStyle="rgba(255,255,255,0.4)",re(n,[[4,22],[8,22],[22,6],[18,6]])),o==="stained"&&(n.fillStyle="rgba(255,255,255,0.35)",re(n,[[6,24],[9,24],[24,9],[24,6]])),o==="paper"&&(n.fillStyle=Pt(e,1.1),re(n,[[0,0],[s,0],[0,s*.7]]),n.fillStyle=Pt(e,.92),re(n,[[s,s],[s*.45,s],[s,s*.4]])),o==="stonebricks"||o==="mossy"&&t.block.includes("bricks")||o==="cracked"){n.fillStyle=Pt(e,.78);for(let f=0;f<s;f+=8){n.fillRect(0,f+7,s,1);let d=f/8%2?0:8;for(let g=d;g<s;g+=16)n.fillRect(g,f,1,8)}}if(o==="mossy"){n.fillStyle=Pt(a);for(let f=0;f<6;f++)Bi(n,i,i()*s,i()*s,3+i()*4)}if(o==="cracked"&&(n.fillStyle=Pt(e,.6),re(n,[[4,2],[12,14],[10,15],[3,4]]),re(n,[[20,18],[29,30],[27,31],[19,20]])),o==="chiseled"&&(n.fillStyle=Pt(e,.8),n.fillRect(5,5,s-10,s-10),n.fillStyle=Pt(e,1.08),n.fillRect(9,9,s-18,s-18),n.fillStyle=Pt(e,.85),n.fillRect(13,13,s-26,s-26)),o==="smooth"&&(n.fillStyle=Pt(e,.9),n.fillRect(0,s/2,s,1)),o==="polished"&&(n.fillStyle=Pt(e,1.08),re(n,[[0,0],[s*.6,0],[0,s*.6]])),o==="bricks"){n.fillStyle=Pt(on("#D9CBB5"));for(let f=0;f<s;f+=8){n.fillRect(0,f+6,s,2);let d=f/8%2?0:8;for(let g=d;g<s;g+=16)n.fillRect(g,f,2,6)}}if(o==="checker"&&(n.fillStyle=Pt(a),n.fillRect(0,0,s/2,s/2),n.fillRect(s/2,s/2,s/2,s/2)),o==="bookshelf"&&t.face==="side"){let f=["#C2443A","#4D6A99","#5E8B4E","#E1C04F","#7A5C8E","#D99AA5"];for(let d of[3,18]){let g=3;for(;g<s-4;){let v=3+Math.floor(i()*3);n.fillStyle=f[Math.floor(i()*f.length)],n.fillRect(g,d+Math.floor(i()*3),v,11),g+=v+1}}n.fillStyle=Pt(e,.7),n.fillRect(0,15,s,2)}if(o==="bookshelf"&&t.face!=="side")for(let f=7;f<s;f+=8)n.fillStyle=Pt(e,.8),n.fillRect(0,f,s,1);if(o==="hay")if(t.face==="side"){for(let f=3;f<s;f+=5)n.fillStyle=Pt(e,.88),n.fillRect(f,0,1,s);n.fillStyle=Pt(on("#8C6640")),n.fillRect(0,9,s,2),n.fillRect(0,21,s,2)}else n.fillStyle=Pt(e,.9),n.fillRect(8,8,s-16,s-16);if(o==="barrel")if(t.face==="side"){for(let f=5;f<s;f+=6)n.fillStyle=Pt(e,.85),n.fillRect(f,0,1,s);n.fillStyle=Pt(on("#3B3D3A")),n.fillRect(0,5,s,2),n.fillRect(0,s-7,s,2)}else n.fillStyle=Pt(e,.85),n.beginPath(),n.arc(s/2,s/2,11,0,7),n.fill(),n.fillStyle=Pt(e,1.05),n.beginPath(),n.arc(s/2,s/2,7,0,7),n.fill();if(o==="crate"&&(n.fillStyle=Pt(e,.78),n.fillRect(0,0,s,4),n.fillRect(0,s-4,s,4),n.fillRect(0,0,4,s),n.fillRect(s-4,0,4,s),re(n,[[4,s-7],[s-7,4],[s-4,7],[7,s-4]])),o==="door"){for(let f=7;f<s;f+=8)n.fillStyle=Pt(e,.85),n.fillRect(f,0,1,s);n.fillStyle=Pt(on("#EFEBDD"),1,.9),n.fillRect(8,5,6,7),n.fillRect(18,5,6,7),n.fillStyle=Pt(on("#26302A")),n.fillRect(24,17,3,3)}if(o==="lantern"&&(t.face==="side"?(n.fillStyle=Pt(a),n.fillRect(0,0,s,5),n.fillRect(0,s-5,s,5),n.fillRect(0,0,5,s),n.fillRect(s-5,0,5,s)):(n.fillStyle=Pt(e),n.fillRect(0,0,s,s),n.fillStyle=Pt(on("#F2C46B")),n.fillRect(12,12,8,8))),o==="chest"){for(let f=7;f<s;f+=8)n.fillStyle=Pt(e,.85),n.fillRect(0,f,s,1);t.face==="side"&&(n.fillStyle=Pt(a),n.fillRect(0,11,s,3),n.fillStyle=Pt(on("#D9A63A")),n.fillRect(s/2-3,10,6,7))}if(o==="farmland"&&t.face==="top")for(let f=3;f<s;f+=6)n.fillStyle=Pt(e,.72),n.fillRect(0,f,s,2);if(o==="furnace"){for(let f=0;f<4;f++)n.fillStyle=Pt(e,i()<.5?.9:1.08),Bi(n,i,i()*s,i()*s,4+i()*5);t.face==="side"?(n.fillStyle=Pt(a),n.fillRect(8,15,s-16,11),n.fillStyle=Pt(on("#E0352B"),1,.85),re(n,[[11,26],[s/2,18],[s-11,26]])):(n.fillStyle=Pt(e,.8),n.fillRect(9,9,s-18,s-18))}o==="stele"&&t.face==="side"&&(n.fillStyle=Pt(e,1.12),n.fillRect(5,4,s-10,s-8),n.fillStyle=Pt(a),re(n,[[s/2,8],[s/2+6,s/2],[s/2,s-8],[s/2-6,s/2]]));let h=n.getImageData(0,0,s,s),u=h.data;for(let f=0;f<u.length;f+=4){let d=1+(i()-.5)*.09;u[f]=Math.min(255,u[f]*d),u[f+1]=Math.min(255,u[f+1]*d),u[f+2]=Math.min(255,u[f+2]*d)}n.putImageData(h,0,0);let p=o==="glass"?"rgba(207,227,223,0.75)":"rgba(20,24,20,0.13)";n.fillStyle=p,n.fillRect(0,0,s,2),n.fillRect(0,s-2,s,2),n.fillRect(0,2,2,s-4),n.fillRect(s-2,2,2,s-4),o!=="glass"&&o!=="water"&&(n.fillStyle="rgba(20,24,20,0.06)",n.fillRect(2,2,s-4,2),n.fillRect(2,s-4,s-4,2))}function sx(n){let t=document.createElement("canvas");t.width=t.height=ss*ou;let e=t.getContext("2d",{willReadFrequently:!0}),i=[];return n.tiles.forEach((s,r)=>{let o=document.createElement("canvas");o.width=o.height=ss;let a=o.getContext("2d",{willReadFrequently:!0});xw(a,s),e.drawImage(o,r%ou*ss,Math.floor(r/ou)*ss),i[r]=o}),{canvas:t,tileCanvas:i}}function rx(n,t){let e={};for(let i of n.blocks){if(!i.n)continue;let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d");if(i.shape==="pole"){r.drawImage(t.tileCanvas[i.tile.side],14,2,20,44),e[i.id]=s.toDataURL();continue}if(i.shape==="cross"||i.pattern==="ladder"||i.pattern==="door_open"||i.pattern==="rail"){r.drawImage(t.tileCanvas[i.tile.side],4,4,40,40),e[i.id]=s.toDataURL();continue}if(i.shape==="torch"){r.fillStyle="#8C6640",r.fillRect(21,16,6,28),r.fillStyle="#F2C46B",re(r,[[18,18],[24,4],[30,18],[24,22]]),r.fillStyle="#E0352B",re(r,[[21,16],[24,9],[27,16]]),e[i.id]=s.toDataURL();continue}let o=t.tileCanvas,a=1/ss,h=(u,p,f,d,g,v,m,_)=>{r.setTransform(p*a,f*a,d*a,g*a,v,m),r.drawImage(o[u],0,0),_&&(r.fillStyle=`rgba(20,24,20,${_})`,r.fillRect(0,0,ss,ss))};h(i.tile.top,20,10,-20,10,24,4,0),h(i.tile.side,20,10,0,22,4,14,.12),h(i.tile.side,20,-10,0,22,24,24,.26),e[i.id]=s.toDataURL()}for(let i of n.items){let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d"),o=i.icon,a=i.color,h="#8C6640";if(r.save(),r.translate(24,24),o==="lump")r.fillStyle=a,re(r,[[-14,4],[-8,-12],[6,-14],[15,-2],[10,12],[-6,14]]),r.fillStyle="rgba(255,255,255,.18)",re(r,[[-8,-12],[6,-14],[2,-4]]);else if(o==="ingot")r.fillStyle=a,re(r,[[-18,8],[-10,-6],[12,-6],[18,8]]),r.fillStyle="rgba(255,255,255,.3)",re(r,[[-10,-6],[12,-6],[9,-1],[-8,-1]]),r.fillStyle="rgba(0,0,0,.12)",r.fillRect(-18,8,36,4);else if(o==="hide")r.fillStyle=a,re(r,[[-15,-10],[-6,-15],[8,-13],[16,-6],[13,12],[0,15],[-14,10]]),r.fillStyle="rgba(0,0,0,.14)",re(r,[[-6,-4],[6,-6],[4,6],[-5,5]]);else if(o==="feather")r.rotate(-Math.PI/4),r.fillStyle=a,re(r,[[0,-20],[7,-6],[5,10],[0,14],[-5,10],[-7,-6]]),r.fillStyle="#B9B6AE",r.fillRect(-1,-14,2,32);else if(o==="seeds"){r.fillStyle=a;for(let[u,p]of[[-6,-4],[3,-8],[6,3],[-3,6],[-9,6]])r.beginPath(),r.ellipse(u,p,3,2,.6,0,7),r.fill()}else if(o==="wheat"){r.rotate(-Math.PI/4),r.fillStyle="#B89A4A",r.fillRect(-1,-6,2,24),r.fillStyle=a;for(let u=0;u<4;u++)re(r,[[0,-18+u*5],[-5,-14+u*5],[0,-12+u*5]]),re(r,[[0,-18+u*5],[5,-14+u*5],[0,-12+u*5]])}else if(o==="bread"){r.fillStyle=a,r.beginPath(),r.ellipse(0,2,17,10,-.2,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.25)";for(let u of[-8,0,8])r.fillRect(u-1,-6,3,8)}else if(o==="armor_helmet")r.fillStyle=a,re(r,[[-14,6],[-14,-6],[-6,-14],[6,-14],[14,-6],[14,6],[8,6],[8,-2],[-8,-2],[-8,6]]);else if(o==="armor_chest")r.fillStyle=a,re(r,[[-16,-12],[-6,-16],[0,-10],[6,-16],[16,-12],[12,-2],[10,16],[-10,16],[-12,-2]]);else if(o==="armor_legs")r.fillStyle=a,re(r,[[-12,-16],[12,-16],[12,16],[3,16],[0,-4],[-3,16],[-12,16]]);else if(o==="armor_boots")r.fillStyle=a,re(r,[[-16,-4],[-8,-4],[-8,8],[-2,12],[-2,16],[-16,16]]),re(r,[[2,-4],[10,-4],[10,8],[16,12],[16,16],[2,16]]);else if(o==="dye")r.fillStyle=a,r.beginPath(),r.arc(-2,2,12,0,7),r.fill(),r.beginPath(),r.arc(9,-8,5,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.25)",r.beginPath(),r.arc(-6,-2,4,0,7),r.fill();else if(o==="apple")r.fillStyle=a,r.beginPath(),r.arc(-4,3,11,0,7),r.arc(5,3,11,0,7),r.fill(),r.fillStyle="#8C6640",r.fillRect(-1,-14,3,8),r.fillStyle="#3E6B3A",re(r,[[2,-10],[12,-15],[9,-6]]),r.fillStyle="rgba(255,255,255,.3)",r.beginPath(),r.arc(-8,-1,3,0,7),r.fill();else if(o==="fish")r.fillStyle=a,r.beginPath(),r.ellipse(-3,0,14,8,0,0,7),r.fill(),re(r,[[9,0],[19,-9],[19,9]]),r.fillStyle="rgba(255,255,255,.25)",re(r,[[-12,-3],[2,-7],[-2,-1]]),r.fillStyle="#26302A",r.beginPath(),r.arc(-10,-2,2,0,7),r.fill();else if(o==="rod")r.strokeStyle=a,r.lineWidth=4,r.beginPath(),r.moveTo(-16,17),r.lineTo(14,-16),r.stroke(),r.strokeStyle="#26302A",r.lineWidth=1,r.beginPath(),r.moveTo(14,-16),r.lineTo(14,8),r.stroke(),r.fillStyle="#E0352B",r.beginPath(),r.arc(14,10,4,0,7),r.fill();else if(o==="boat")r.fillStyle=a,re(r,[[-19,-3],[19,-3],[13,10],[-13,10]]),r.fillStyle="rgba(0,0,0,.2)",re(r,[[-15,-3],[15,-3],[13,1],[-13,1]]),r.fillStyle=h,r.fillRect(-2,-14,3,11);else if(o==="minecart"){r.fillStyle=a,re(r,[[-16,-10],[16,-10],[13,8],[-13,8]]),r.fillStyle="rgba(0,0,0,.25)",re(r,[[-12,-10],[12,-10],[11,-5],[-11,-5]]),r.fillStyle="#26302A";for(let u of[-8,8])r.beginPath(),r.arc(u,10,4,0,7),r.fill()}else if(o==="saddle")r.fillStyle=a,re(r,[[-16,-2],[-10,-10],[-2,-6],[6,-12],[16,-4],[12,8],[-12,8]]),r.fillStyle="#26302A",r.fillRect(-2,8,4,9),r.fillStyle="#D9A63A",r.fillRect(-4,15,8,3);else if(o==="paper"){r.fillStyle=a,re(r,[[-13,-16],[11,-17],[14,15],[-12,16]]),r.fillStyle="rgba(20,24,20,.16)";for(let u=0;u<4;u++)r.fillRect(-8,-9+u*6,16,2)}else o==="book"?(r.fillStyle=a,re(r,[[-15,-15],[13,-17],[15,15],[-13,17]]),r.fillStyle="#EFEBDD",re(r,[[10,-14],[14,-14],[15,13],[11,14]]),r.fillStyle="#E1C04F",re(r,[[-8,-6],[6,-7],[6,-2],[-8,-1]])):o==="bow"?(r.strokeStyle=a,r.lineWidth=4,r.beginPath(),r.arc(-10,-10,24,-.15,Math.PI/2+.15),r.stroke(),r.strokeStyle="#EFEBDD",r.lineWidth=1.5,r.beginPath(),r.moveTo(13,-14),r.lineTo(-14,13),r.stroke()):o==="arrow"?(r.rotate(-Math.PI/4),r.fillStyle="#8C6640",r.fillRect(-1.5,-14,3,30),r.fillStyle=a,re(r,[[0,-22],[6,-13],[-6,-13]]),r.fillStyle="#F4EFE2",re(r,[[-1,10],[-7,18],[-1,16]]),re(r,[[1,10],[7,18],[1,16]])):o==="meat"?(r.fillStyle=a,r.beginPath(),r.ellipse(-3,2,13,10,-.4,0,7),r.fill(),r.fillStyle="#EFEBDD",r.fillRect(7,-12,5,12),r.beginPath(),r.arc(11,-13,4,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.22)",r.beginPath(),r.ellipse(-7,-1,5,3,-.4,0,7),r.fill()):o==="gem"?(r.fillStyle=a,re(r,[[0,-16],[14,-4],[0,16],[-14,-4]]),r.fillStyle="rgba(255,255,255,.35)",re(r,[[0,-16],[14,-4],[0,-2]])):o==="robot"?(r.fillStyle="#26302A",r.fillRect(-1,-21,2,8),r.fillStyle="#E0352B",r.beginPath(),r.arc(0,-21,3,0,7),r.fill(),r.fillStyle=a,r.fillRect(-14,-13,28,22),r.fillStyle="rgba(255,255,255,.25)",r.fillRect(-14,-13,28,4),r.fillStyle="#26302A",r.fillRect(-9,-6,6,6),r.fillRect(3,-6,6,6),r.fillRect(-5,3,10,2),r.fillStyle="#8C8A84",r.fillRect(-10,10,20,8)):(r.rotate(-Math.PI/4),r.fillStyle=o==="stick"?a:h,r.fillRect(-3,-14,6,32),r.fillStyle=a,o==="pickaxe"&&(r.beginPath(),r.moveTo(-16,-14),r.quadraticCurveTo(0,-24,16,-14),r.lineTo(14,-9),r.quadraticCurveTo(0,-17,-14,-9),r.closePath(),r.fill()),o==="axe"&&re(r,[[2,-18],[15,-14],[15,-2],[2,-6]]),o==="shovel"&&re(r,[[-7,-22],[7,-22],[8,-10],[0,-5],[-8,-10]]),o==="hoe"&&r.fillRect(-3,-18,14,5),o==="sword"&&(r.fillRect(-4,-24,8,30),re(r,[[-4,-24],[0,-30],[4,-24]]),r.fillStyle=h,r.fillRect(-9,6,18,4)));r.restore(),e[i.id]=s.toDataURL()}for(let i of n.blueprints||[]){let s=document.createElement("canvas");s.width=s.height=48;let r=s.getContext("2d");r.fillStyle="#26302A",re(r,[[6,10],[40,6],[42,38],[8,42]]),r.fillStyle="rgba(239,235,221,.55)";for(let o=0;o<4;o++)r.fillRect(12,14+o*7,24,2);r.fillStyle=i.id==="bp_diamond"?"#6FC7C0":"#D8D4CA",re(r,[[28,26],[36,30],[30,38],[24,32]]),e[i.id]=s.toDataURL()}return e}function ox(){let n=ix(99),t=[],e=[];for(let i=0;i<4;i++){let s=document.createElement("canvas");s.width=s.height=ss;let r=s.getContext("2d");i&&r.drawImage(e[i-1],0,0),r.fillStyle="rgba(21,23,20,0.55)";for(let o=0;o<3+i*2;o++){let a=6+n()*20,h=6+n()*20,u=n()*Math.PI;re(r,[[a,h],[a+Math.cos(u)*9,h+Math.sin(u)*9],[a+Math.cos(u+.3)*6,h+Math.sin(u+.3)*6]])}e.push(s),t.push(s)}return t}function yw(n,t,e,i,s){n.clearRect(0,0,s,s);let r=t.pattern,o=t.accent?on(t.accent):e,a=(h,u,p)=>{n.fillStyle=p,n.fillRect(h,s-u,2,u)};if(r==="flower"){a(15,18,Pt(e)),n.fillStyle=Pt(e,1.1),re(n,[[16,26],[9,20],[15,22]]),re(n,[[17,24],[24,18],[18,21]]),n.fillStyle=Pt(o);for(let h=0;h<5;h++){let u=h/5*Math.PI*2;re(n,[[16,9],[16+Math.cos(u)*7,9+Math.sin(u)*7],[16+Math.cos(u+.6)*7,9+Math.sin(u+.6)*7]])}n.fillStyle=Pt(on("#E1C04F")),n.fillRect(14,7,4,4)}else if(r==="tallgrass"||r==="fern")for(let h=0;h<6;h++){let u=4+h*4+Math.floor(i()*2),p=14+Math.floor(i()*14);n.fillStyle=Pt(e,i()<.5?.9:1.1),re(n,[[u,s],[u+3,s],[u+1+(r==="fern"?2:0),s-p]])}else if(r==="deadbush")n.strokeStyle=Pt(e),n.lineWidth=2,n.beginPath(),n.moveTo(16,s),n.lineTo(16,18),n.lineTo(9,10),n.moveTo(16,20),n.lineTo(24,11),n.moveTo(16,24),n.lineTo(7,19),n.stroke();else if(r==="mushroom")n.fillStyle=Pt(e),n.fillRect(14,18,4,14),n.fillStyle=Pt(o),re(n,[[6,19],[10,11],[16,8],[22,11],[26,19]]),n.fillStyle=Pt(on("#EFEBDD")),n.fillRect(12,13,3,2),n.fillRect(19,15,2,2);else if(r==="ladder"){n.fillStyle=Pt(e),n.fillRect(5,0,3,s),n.fillRect(s-8,0,3,s),n.fillStyle=Pt(e,1.12);for(let h=3;h<s;h+=7)n.fillRect(5,h,s-10,3)}else if(r==="scaffold")n.fillStyle=Pt(e,.82),n.fillRect(0,0,4,s),n.fillRect(s-4,0,4,s),n.fillStyle=Pt(e),n.fillRect(0,0,s,4),n.fillRect(0,s-4,s,4),n.fillStyle=Pt(e,1.1),re(n,[[3,s-6],[s-6,3],[s-3,6],[6,s-3]]);else if(r==="wheat"){let h=Number(t.block.split("_")[1])||0,u=[8,14,21,28][h];for(let p=0;p<5;p++){let f=5+p*5;n.fillStyle=Pt(e),n.fillRect(f,s-u,2,u),h===3&&(n.fillStyle=Pt(o),re(n,[[f-2,s-u+9],[f+1,s-u-1],[f+4,s-u+9]]))}}else if(r==="rail"){let h=(t.block.match(/_(ew|ne|nw|se|sw)$/)||[0,"ns"])[1],u={ns:0,ew:1,ne:0,se:1,sw:2,nw:3}[h];n.save(),n.translate(s/2,s/2),n.rotate(u*Math.PI/2),n.translate(-s/2,-s/2);let p=Pt(on("#8C6640")),f=Pt(e),d=s*.33,g=s*.67;if(h==="ns"||h==="ew"){n.fillStyle=p;for(let v=2;v<s;v+=6)n.fillRect(4,v,s-8,3);n.fillStyle=f,n.fillRect(d-1.5,0,3,s),n.fillRect(g-1.5,0,3,s),t.accent&&(n.fillStyle=Pt(o),n.fillRect(s/2-1.5,3,3,s-6))}else{n.strokeStyle=p,n.lineWidth=3;for(let v=0;v<5;v++){let m=Math.PI/2+(v+.5)/5*Math.PI/2;n.beginPath(),n.moveTo(s+Math.cos(m)*(s-g-4),Math.sin(m)*(s-g-4)),n.lineTo(s+Math.cos(m)*(s-d+4),Math.sin(m)*(s-d+4)),n.stroke()}n.strokeStyle=f;for(let v of[s-d,s-g])n.beginPath(),n.arc(s,0,v,Math.PI/2,Math.PI),n.stroke()}n.restore()}else r==="door_open"&&(n.fillStyle=Pt(e),n.fillRect(0,0,s,3),n.fillRect(0,s-3,s,3),n.fillRect(0,0,3,s),n.fillRect(s-3,0,3,s))}var ax=`attribute float light; attribute vec2 lt; varying vec2 vUv; varying float vL; varying vec2 vLt; varying float vD;
void main(){ vUv=uv; vL=light; vLt=lt; vec4 mv=modelViewMatrix*vec4(position,1.0); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,lx=`uniform sampler2D uAtlas; uniform float uDay; uniform vec3 uFog; uniform float uNear; uniform float uFar;
varying vec2 vUv; varying float vL; varying vec2 vLt; varying float vD;
void main(){ vec4 t=texture2D(uAtlas,vUv); if(t.a<0.04) discard;
 vec3 tint=vec3(1.0); float l;
 if(vL>1.5){ l=1.12; } else {
  float sky=vLt.x*mix(0.35,1.0,uDay), bl=vLt.y;
  l=vL*mix(0.16,1.0,max(sky,bl)); l=floor(l*5.0+0.5)/5.0; l=max(l,0.08);
  tint=mix(vec3(1.0),vec3(1.12,0.97,0.8),step(sky,bl)*bl);
 }
 float f=smoothstep(uNear,uFar,vD); gl_FragColor=vec4(mix(t.rgb*l*tint,uFog,f), t.a); }`;function _w(n,t){let e=es(n),i=es(t),s=[[e,i]];for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){if(!o&&!r)continue;let a=(e+o)*16,h=(i+r)*16,u=n<a?a-n:n>=a+16?n-(a+16-1):0,p=t<h?h-t:t>=h+16?t-(h+16-1):0;Math.max(u,p)<=14&&s.push([e+o,i+r])}return s}function ux(n){let t=new Un(n);t.magFilter=cn,t.minFilter=cn,t.generateMipmaps=!1;let e={uAtlas:{value:t},uDay:{value:1},uFog:{value:new nt(.94,.92,.87)},uNear:{value:30},uFar:{value:60}},i=new Rn({uniforms:e,vertexShader:ax,fragmentShader:lx}),s=new Rn({uniforms:e,vertexShader:ax,fragmentShader:lx,transparent:!0,depthWrite:!1,side:ni});return{opaque:i,trans:s,uniforms:e,tex:t}}function cx(n){let t=new un;return t.setAttribute("position",new rn(n.pos,3)),t.setAttribute("uv",new rn(n.uv,2)),t.setAttribute("light",new rn(n.light,1)),t.setAttribute("lt",new rn(n.lt,2,!0)),t.setIndex(new rn(n.index,1)),t.computeBoundingSphere(),t}var au=class{constructor({scene:t,mats:e,reg:i,worker:s,diffs:r,onDirty:o}){Object.assign(this,{scene:t,mats:e,reg:i,worker:s,diffs:r,onDirty:o}),this.chunks=new Map,this.dirtyMesh=new Set,this.inflight=0,this.maxInflight=3,this.rd=4,this.rev=0,this.stats={meshMs:[],genMs:[],loaded:0},s.addEventListener("message",a=>this.onMsg(a.data))}onMsg(t){if(t.type!=="chunk"&&t.type!=="mesh")return;let e=Oi(t.cx,t.cz),i=this.chunks.get(e);t.type==="chunk"&&this.inflight--,i&&(t.type==="chunk"&&(i.vox=t.vox,i.state="ready",this.stats.genMs.push(t.genMs)),!(t.rev<i.meshRev)&&(this.stats.meshMs.push(t.ms),this.stats.meshMs.length>400&&this.stats.meshMs.shift(),this.setMesh(i,t.mesh)))}setMesh(t,e){for(let i of["o","t"])t[i]&&(this.scene.remove(t[i]),t[i].geometry.dispose(),t[i]=null);e.opaque.index.length&&(t.o=new Ue(cx(e.opaque),this.mats.opaque),t.o.position.set(t.cx*16,0,t.cz*16),t.o.matrixAutoUpdate=!1,t.o.updateMatrix(),this.scene.add(t.o)),e.trans.index.length&&(t.t=new Ue(cx(e.trans),this.mats.trans),t.t.position.set(t.cx*16,0,t.cz*16),t.t.matrixAutoUpdate=!1,t.t.updateMatrix(),t.t.renderOrder=1,this.scene.add(t.t))}flushMeshes(){if(this.dirtyMesh.size){for(let t of this.dirtyMesh){let e=this.chunks.get(t);e&&e.state==="ready"&&(e.meshRev=++this.rev,this.worker.postMessage({type:"mesh",cx:e.cx,cz:e.cz,rev:e.meshRev}))}this.dirtyMesh.clear()}}update(t,e){this.flushMeshes();let i=es(t),s=es(e),r=hg(i,s,this.rd);for(let h of r){if(this.inflight>=this.maxInflight)break;let u=Oi(h.cx,h.cz);if(this.chunks.has(u))continue;let p={cx:h.cx,cz:h.cz,vox:null,state:"loading",meshRev:++this.rev,o:null,t:null};this.chunks.set(u,p),this.inflight++,this.worker.postMessage({type:"load",cx:h.cx,cz:h.cz,rev:p.meshRev})}let o=this.rd+1.5,a=[];for(let[h,u]of this.chunks){let p=u.cx-i,f=u.cz-s;if(p*p+f*f>o*o){for(let d of["o","t"])u[d]&&(this.scene.remove(u[d]),u[d].geometry.dispose());this.chunks.delete(h),a.push(h)}}a.length&&this.worker.postMessage({type:"drop",keys:a.filter(h=>{let[u,p]=h.split(",").map(Number);return Math.abs(u-i)>this.rd+3||Math.abs(p-s)>this.rd+3})}),this.stats.loaded=[...this.chunks.values()].filter(h=>h.state==="ready").length}ready(t,e){let i=this.chunks.get(Oi(es(t),es(e)));return!!(i&&i.state==="ready")}get(t,e,i){let s=kf(t,e,i);if(!s)return e<0?13:0;let r=this.chunks.get(Oi(s.cx,s.cz));return r&&r.vox?r.vox[s.i]:0}set(t,e,i,s){let r=kf(t,e,i);if(!r)return!1;let o=Oi(r.cx,r.cz),a=this.chunks.get(o);if(!a||!a.vox)return!1;a.vox[r.i]=s,ex(this.diffs,o,r.i,s),this.worker.postMessage({type:"set",x:t,y:e,z:i,n:s});let h=Math.floor(t),u=Math.floor(i);for(let[p,f]of _w(h,u))this.dirtyMesh.add(Oi(p,f));return this.onDirty&&this.onDirty(o),!0}setRenderDistance(t){this.rd=t;let e=this.mats.uniforms;e.uFar.value=t*16-2,e.uNear.value=Math.max(8,t*16*.45)}clear(){for(let t of this.chunks.values())for(let e of["o","t"])t[e]&&(this.scene.remove(t[e]),t[e].geometry.dispose());this.chunks.clear()}};var xd="hw_world",_a=null;function hx(n){n!==xd&&(xd=n,_a=null)}function fx(){return _a||(_a=new Promise((n,t)=>{if(!("indexedDB"in self))return t(new Error("no indexedDB"));let e=indexedDB.open(xd,1);e.onupgradeneeded=()=>e.result.createObjectStore("kv"),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)}),_a)}function yd(n,t){return fx().then(e=>new Promise((i,s)=>{let r=e.transaction("kv",n),o=r.objectStore("kv"),a=t(o);r.oncomplete=()=>i(a instanceof IDBRequest?a.result:void 0),r.onerror=()=>s(r.error)}))}var va=n=>yd("readonly",t=>t.get(n)),lu=n=>yd("readwrite",t=>{for(let e in n)t.put(n[e],e)});async function _d(n){let t=await fx();return new Promise((e,i)=>{let s={},r=t.transaction("kv","readonly"),o=r.objectStore("kv").openCursor(IDBKeyRange.bound(n,n+"\uFFFF"));o.onsuccess=()=>{let a=o.result;a&&(s[a.key]=a.value,a.continue())},r.oncomplete=()=>e(s),r.onerror=()=>i(r.error)})}async function vd(n){let t={};for(let e of n){let i=await va(e);i!==void 0&&(t[e]=i)}await yd("readwrite",e=>e.clear()),await lu(t)}function T(n,t,...e){let i=document.createElement(n);for(let s in t||{}){let r=t[s];r==null||r===!1||(s.startsWith("on")?i.addEventListener(s.slice(2),r):s==="html"?i.innerHTML=r:i.setAttribute(s,r===!0?"":r))}for(let s of e.flat())s!=null&&s!==!1&&i.append(s.nodeType?s:document.createTextNode(String(s)));return i}var rs=n=>document.querySelector(n);function bw(n,t,e,i,s){let r={t:i,id:n.id,m:n.module,k:n.tkey,y:n.type,ok:t?1:0,a:String(e??"").slice(0,120)};return s&&(r.r=s(r)),r}function px(n,t,e,i,s,r){if(!t||!t.id)return null;let o=bw(t,e,i,s,r),a=n.get("ke_log"),h=Array.isArray(a)?a:[];if(h.push(o),n.set("ke_log",h),t.local)return o;if(e){let f=n.get("ke_correct"),d=Array.isArray(f)?f:[];d.includes(t.id)||(d.push(t.id),n.set("ke_correct",d))}let u=n.get("ke_mistakes")||{},p=u[t.id]&&!u[t.id].d?u[t.id]:null;return e?p&&(p.c++,p.u=s,p.c>=3&&(u[t.id]={d:1,w:p.w,t:p.t,u:s})):u[t.id]={c:0,w:((u[t.id]||{}).w||0)+1,t:s,u:s},(!e||p)&&n.set("ke_mistakes",u),o}var cu=(n,t=()=>!1)=>n.filter(e=>!t(e)).concat(n.filter(e=>t(e))),dx=n=>n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate();function mx(n,t=Date.now()){let e=dx(new Date(t)),i=0;for(let s of Array.isArray(n)?n:[])s&&dx(new Date(s.t))===e&&i++;return i}function gx(n,{learnedQ:t=new Set,mistakes:e={},correct:i=new Set,arrange:s=a=>a}={},r=5,o=Math.random){let a=[],h=[],u=[],p=[];for(let m of n)e[m]&&!e[m].d?a.push(m):t.has(m)?p.push(m):i.has(m)?u.push(m):h.push(m);let f=m=>{for(let _=m.length-1;_>0;_--){let y=Math.floor(o()*(_+1));[m[_],m[y]]=[m[y],m[_]]}return m};[a,h,u,p]=[a,h,u,p].map(m=>s(f(m)));let d=[],g=(m,_)=>{for(;_-- >0&&m.length;)d.push(m.pop())},v=Math.round(r*.7);return g(a,Math.ceil(v/2)),g(h,v-d.length),g(a,v-d.length),g(u,r-d.length),g(h,r-d.length),g(a,r-d.length),g(p,r-d.length),d}var Mw="../../",Sw=["data/words.js","data/words-2.js","data/words-3.js","data/words-4.js","data/words-5.js","data/words-6.js","data/words-7.js","data/words-8.js","data/phrases.js","data/roots.js","data/grammar.js","data/patterns.js","engine.js","syncmerge.js"],Md=["zh2en","en2zh","zh2en-type","phrase-fill","grammar-fill","pattern-choose"],uu=null,ba=()=>({get:n=>{try{return JSON.parse(localStorage.getItem(n)||"null")}catch{return null}},set:(n,t)=>localStorage.setItem(n,JSON.stringify(t))}),bd=null,yx=n=>{bd=n},_x=()=>mx(ba().get("ke_log")),hu=null;function vx(n=hu){let t=window.KidsDaily&&window.KidsDaily._core,e=ba();return n&&t?n.markOld(t.okCounts(e.get("ke_log"),(e.get("ke_agg")||{}).agg),e.get("ke_learned")):new Set}function fu(){try{let n=window.KidsDaily&&window.KidsDaily._core,t=ba();if(!n)return()=>!1;let e=n.okCounts(t.get("ke_log"),(t.get("ke_agg")||{}).agg);return i=>!!i&&!n.isNew(e.get(i)||0)}catch{return()=>!1}}var ww=n=>{try{return n&&n.local?fu()(n.id):!!(n&&hu&&hu.byId[n.id]&&vx().has(n.id))}catch{return!1}};function Ma(n,t,e,i=!0){i&&window.KidsDaily&&window.KidsDaily.rec("english",t,null,ww(n)?2:0);try{px(ba(),n,t,e,Date.now(),window.KESyncMerge&&window.KESyncMerge.rid)}catch(s){console.warn("[hero-world] \u5B78\u7FD2\u7D00\u9304\u5BEB\u4E0D\u9032\u53BB",s)}if(bd)try{bd(t,n)}catch{}}function Sd(n,t,e){try{let i=ba(),s=vx(n),r=window.KE;t=Object.assign({},t,{scope:(i.get("ke_settings")||{}).wordScope||""});let o=n.list(t).filter(f=>f.type!=="speak"&&(f.module!=="words"||r.wordScopeOk(t.scope,f))).map(f=>f.id),a=f=>n.byId[f].module==="words",h=f=>{let d=r.lvWeave(f.filter(a).map(v=>n.byId[v]),Math.floor(Math.random()*6)).map(v=>v.id).reverse(),g=0;return f.map(v=>a(v)?d[g++]:v)},u=gx(o,{learnedQ:s,mistakes:i.get("ke_mistakes")||{},correct:new Set(i.get("ke_correct")||[]),arrange:h},e),p=u.length?n.buildQuiz(Object.assign({},t,{ids:u,count:u.length})):[];if(p.length)return p}catch{}return n.buildQuiz(Object.assign({},t,{count:e}))}function Aw(n){return new Promise((t,e)=>{let i=document.createElement("script");i.src=n,i.async=!1,i.onload=t,i.onerror=()=>e(new Error("load "+n)),document.head.appendChild(i)})}function wd(){return uu||(uu=(async()=>{await Promise.all(Sw.map(t=>Aw(Mw+t)));let n=window;return hu=new n.KE.Engine({words:n.DATA_WORDS||[],phrases:n.DATA_PHRASES||[],roots:n.DATA_ROOTS||[],grammar:n.DATA_GRAMMAR||[],patterns:n.DATA_PATTERNS||[]})})().catch(n=>{throw uu=null,n})),uu}async function bx(n,{onReward:t,onAnswer:e,onClose:i,count:s=5}){n.innerHTML="",n.hidden=!1;let r=T("div",{class:"panel quiz"});n.append(r),r.append(T("div",{class:"p-head"},T("h2",{},"\u7DF4\u7FD2\u77F3\u7891"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:d},"\xD7")),T("p",{class:"muted"},"\u984C\u5EAB\u8F09\u5165\u4E2D\u2026"));let o;try{o=await wd()}catch{r.lastChild.textContent="\u984C\u5EAB\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u7DB2\u8DEF\u5F8C\u518D\u8A66\u4E00\u6B21\u3002";return}let a=window.KE,h=[],u=0,p=0,f=0;function d(){n.hidden=!0,n.innerHTML="",i&&i()}function g(){h=Sd(o,{modules:["words","phrases","grammar","patterns"],types:Md},s),h.length||(h=o.buildQuiz({modules:["words"],types:["zh2en","en2zh"],count:s})),u=0,p=0,f=0,v()}function v(){r.innerHTML="";let y=h[u],E=a.isTyped(y);n._q=y;let k=T("div",{class:"fb"}),R=T("div",{class:"q-body"});r.append(T("div",{class:"p-head"},T("h2",{},"\u7DF4\u7FD2\u77F3\u7891 ",T("small",{},`\u7B2C ${u+1} / ${h.length} \u984C`)),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:d},"\xD7")),T("div",{class:"q-type"},(a.TYPES[y.type]||"\u984C\u76EE")+(E?"\u3000\u6253\u5B57\u984C \xB7 \u7B54\u5C0D 2 \u91D1\u5E63":"\u3000\u7B54\u5C0D 1 \u91D1\u5E63")),T("div",{class:"q-prompt"+(y.en?" en":"")},y.prompt),y.sub?T("div",{class:"q-sub"},y.sub):null,R,k);let L=!1,U=(N,A)=>{if(L)return;L=!0,Ma(y,N,A);let I=zg(N,E);e&&e(N),N&&(f++,p+=I,t&&t(I)),k.className="fb "+(N?"ok":"bad"),k.append(T("div",{},N?`\u7B54\u5C0D\u4E86\uFF01 +${I} \u91D1\u5E63`:"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",N?null:T("b",{class:"en"},y.answer)),!N&&y.why?T("div",{class:"why"},y.why):null,T("button",{class:"btn",onclick:m},u+1<h.length?"\u4E0B\u4E00\u984C":"\u770B\u7D50\u679C"))};if(y.input==="type"){let N=T("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),A=()=>{L||!N.value.trim()||U(o.check(y,N.value).ok,N.value)};N.addEventListener("keydown",I=>{I.stopPropagation(),I.key==="Enter"&&A()}),R.append(T("div",{class:"typerow"},N,T("button",{class:"btn",onclick:A},"\u9001\u51FA"))),setTimeout(()=>N.focus(),50)}else{let N=T("div",{class:"opts"});(y.options||[]).forEach(A=>N.append(T("button",{class:"opt"+(/[a-z]/i.test(A)?" en":""),onclick:I=>{if(L)return;let F=o.check(y,A).ok;I.currentTarget.classList.add(F?"ok":"bad"),U(F,A)}},A))),R.append(N)}}function m(){u++,u<h.length?v():_()}function _(){r.innerHTML="",r.append(T("div",{class:"p-head"},T("h2",{},"\u9019\u4E00\u56DE\u7D50\u675F"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:d},"\xD7")),T("p",{class:"big"},`\u7B54\u5C0D ${f} / ${h.length} \u984C\uFF0C\u62FF\u5230 ${p} \u91D1\u5E63`),T("div",{class:"row"},T("button",{class:"btn",onclick:g},"\u518D\u4F86\u4E00\u56DE"),T("button",{class:"btn ghost",onclick:d},"\u56DE\u53BB\u84CB\u623F\u5B50")))}g()}var xx=new Set(Md);async function Sa(n,{ids:t=[],onDone:e,types:i,modules:s,title:r,okText:o,daily:a=!0,question:h=null}){n.innerHTML="",n.hidden=!1;let u=T("div",{class:"panel quiz"});n.append(u),u.append(T("p",{class:"muted"},"\u932F\u984C\u602A\u51FA\u984C\u4E2D\u2026"));let p;try{p=await wd()}catch{u.textContent="\u984C\u5EAB\u8F09\u5165\u5931\u6557",setTimeout(()=>{n.hidden=!0,e&&e(null)},1200);return}let f=window.KE,d=h,g=i?new Set(i.filter(R=>xx.has(R))):xx;if(!d)for(let R of t){let L=p.byId[R];if(L&&g.has(L.type)){d=p.get(R);break}}let v=!!d&&!h;d||(d=Sd(p,{modules:s||["words","phrases","grammar","patterns"],types:i?[...g]:Md},1)[0]||p.buildQuiz({modules:["words"],types:["zh2en","en2zh"],count:1})[0]);let m=f.isTyped(d);n._q=d,u.innerHTML="";let _=T("div",{class:"fb"}),y=T("div",{class:"q-body"});u.append(T("div",{class:"p-head"},T("h2",{},r||"\u932F\u984C\u602A\u4F86\u4E86\uFF01")),T("div",{class:"q-type"},h?"\u8B80\u5B8C\u56DE\u7B54\uFF1A\u9078\u51FA\u5C0D\u7684\u7B54\u6848":(v?"\u4F60\u4EE5\u524D\u932F\u904E\u7684\u984C\u76EE":f.TYPES[d.type]||"\u984C\u76EE")+"\u3000\u7B54\u5C0D\u5C31\u80FD\u6253\u6557\u5B83"),T("div",{class:"q-prompt"+(d.en?" en":"")},d.prompt),d.sub?T("div",{class:"q-sub"},d.sub):null,y,_);let E=!1,k=(R,L)=>{E||(E=!0,Ma(d,R,L,a),_.className="fb "+(R?"ok":"bad"),_.append(T("div",{},R?o||"\u7B54\u5C0D\u4E86\uFF01\u932F\u984C\u602A\u8B8A\u6210\u7D19\u7247\u98DB\u8D70\u4E86":"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",R?null:T("b",{class:"en"},d.answer)),!R&&d.why?T("div",{class:"why"},d.why):null,T("button",{class:"btn",onclick:()=>{n.hidden=!0,n.innerHTML="",e&&e(R,m,d)}},"\u7E7C\u7E8C")))};if(d.input==="type"){let R=T("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),L=()=>{E||!R.value.trim()||k(p.check(d,R.value).ok,R.value)};R.addEventListener("keydown",U=>{U.stopPropagation(),U.key==="Enter"&&L()}),y.append(T("div",{class:"typerow"},R,T("button",{class:"btn",onclick:L},"\u9001\u51FA"))),setTimeout(()=>R.focus(),50)}else{let R=T("div",{class:"opts"});(d.options||[]).forEach(L=>R.append(T("button",{class:"opt"+(/[a-z]/i.test(L)?" en":""),onclick:U=>{if(E)return;let N=p.check(d,L).ok;U.currentTarget.classList.add(N?"ok":"bad"),k(N,L)}},L))),y.append(R)}}async function Mx(n,{quest:t,onDone:e}){n.innerHTML="",n.hidden=!1;let i=T("div",{class:"panel quiz"});n.append(i),i.append(T("p",{class:"muted"},"\u59D4\u8A17\u6E96\u5099\u4E2D\u2026"));let s;try{s=await wd()}catch{i.textContent="\u984C\u5EAB\u8F09\u5165\u5931\u6557",setTimeout(()=>{n.hidden=!0,e&&e(-1)},1200);return}let r=window.KE,o=Sd(s,{modules:[t.module],types:t.types},t.count);o.length||(o=s.buildQuiz({modules:["words"],types:["zh2en","en2zh"],count:t.count}));let a=0,h=0,u=()=>{i.innerHTML="";let p=o[a];n._q=p;let f=T("div",{class:"fb"}),d=T("div",{class:"q-body"});i.append(T("div",{class:"p-head"},T("h2",{},t.title_zh+" ",T("small",{},`\u7B2C ${a+1} / ${o.length} \u984C \xB7 \u8981\u7B54\u5C0D ${t.need} \u984C`))),T("div",{class:"q-type"},r.TYPES[p.type]||"\u984C\u76EE"),T("div",{class:"q-prompt"+(p.en?" en":"")},p.prompt),p.sub?T("div",{class:"q-sub"},p.sub):null,d,f);let g=!1,v=(m,_)=>{g||(g=!0,Ma(p,m,_),m&&h++,f.className="fb "+(m?"ok":"bad"),f.append(T("div",{},m?"\u7B54\u5C0D\u4E86\uFF01":"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",m?null:T("b",{class:"en"},p.answer)),!m&&p.why?T("div",{class:"why"},p.why):null,T("button",{class:"btn",onclick:()=>{a++,a<o.length?u():(n.hidden=!0,n.innerHTML="",e&&e(h,o.length))}},a+1<o.length?"\u4E0B\u4E00\u984C":"\u5B8C\u6210")))};if(p.input==="type"){let m=T("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),_=()=>{g||!m.value.trim()||v(s.check(p,m.value).ok,m.value)};m.addEventListener("keydown",y=>{y.stopPropagation(),y.key==="Enter"&&_()}),d.append(T("div",{class:"typerow"},m,T("button",{class:"btn",onclick:_},"\u9001\u51FA"))),setTimeout(()=>m.focus(),50)}else{let m=T("div",{class:"opts"});(p.options||[]).forEach(_=>m.append(T("button",{class:"opt"+(/[a-z]/i.test(_)?" en":""),onclick:y=>{if(g)return;let E=s.check(p,_).ok;y.currentTarget.classList.add(E?"ok":"bad"),v(E,_)}},_))),d.append(m)}};u()}function Sx(n,t,e){let[i,s]=String(n).split(",").map(Number),r=p=>kn(4242,i|0,t*7+p,s|0),o=e.professions[Math.floor(r(1)*e.professions.length)],a=e.quests,h=Math.floor(r(2)*a.length),u=(h+1+Math.floor(r(3)*(a.length-1)))%a.length;return{prof:o,quests:[a[h],a[u]]}}function wx(n,t,e,i=()=>64){return n.coins<e.price?{ok:!1,reason:"coins"}:e.blueprint?eo(n,e.blueprint)?{ok:!1,reason:"owned"}:(tr(n,e.price),n.owned.push(e.blueprint),{ok:!0}):Qs(t,e.give,e.count,i)?(tr(n,e.price),Ke(t,e.give,e.count,i),{ok:!0}):{ok:!1,reason:"full"}}var Ad=(n,t,e)=>!!(n&&n[t.id]===e);function Ax(n,t,e,i,s,r,o=()=>64){if(Ad(n,t,i))return{ok:!1,reason:"done"};if(e<t.need)return{ok:!1,reason:"need"};n[t.id]=i,Bn(s,t.reward.coins|0);let a={};for(let h in t.reward.items||{}){let u=Ke(r,h,t.reward.items[h],o);u&&(a[h]=u)}return{ok:!0,coins:t.reward.coins|0,items:t.reward.items||{},leftovers:a}}function Us(n=new Date){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit"}).format(n)}var Ed={survival:{db:"hw_world",seedOffset:0},creative:{db:"hw_creative",seedOffset:1}},du=n=>n==="creative"?"creative":"survival",Ex=n=>Ed[du(n)].db;function Tx(n,t,e){return n?n.isSet(e)?n.verify(t,e)?{ok:!0}:{ok:!1,reason:"wrong"}:{ok:!1,reason:"unset"}:{ok:!1,reason:"nopin"}}function Rx(n){let t=du(n)==="creative";return{creative:t,consume:!t,drops:!t,damage:!t,coins:!t,quizMobs:!t,portals:!t,trading:!t,breakTime:t?.08:null}}function Td(n){return n.blocks.filter(t=>t.n&&t.placeable&&!["stele","bedrock","door_open"].includes(t.id)&&!t.portal&&!t.liquid&&!t.hidden).map(t=>t.id)}var Cx=["grass","stone_bricks","planks","glass","wool_red","paper_yellow","lantern","door","flower_rose"];var kd={};Gn(kd,{BREED_CAP:()=>Ud,LOVE_MS:()=>Px,MAX_STAGE:()=>Cw,STAGE_SECONDS:()=>Rw,armorMax:()=>Ix,armorPoints:()=>wa,canTill:()=>Cd,eat:()=>Nd,equip:()=>Iw,findMate:()=>Fd,harvest:()=>Id,nearWater:()=>Pd,reduceDamage:()=>Dd,stageAt:()=>Rd,wearArmor:()=>Ld});var Rw=60,Cw=3;function Rd(n,t,e){let i=Math.floor((t-n)/1e3/(e?30:60));return Math.max(0,Math.min(3,i))}var Cd=(n,t)=>(n==="grass"||n==="dirt")&&t;function Id(n,t=Math.random){return n>=3?[{id:"wheat",n:1},{id:"seeds",n:1+Math.floor(t()*2)}]:[{id:"seeds",n:1}]}function Pd(n,t,e,i,s,r=4){for(let o=-r;o<=r;o++)for(let a=-r;a<=r;a++)for(let h of[0,-1])if(t(n(e+a,i+h,s+o)))return!0;return!1}function wa(n,t){return(n||[]).reduce((e,i)=>{let s=i&&t.get(i);return e+(s&&s.armor?s.armor.points:0)},0)}var Ix=(n,t)=>{let e=n&&t.get(n);return e&&e.armor?e.armor.dur||100:0};function Ld(n,t,e,i=1){let s=[];return n.forEach((r,o)=>{if(!r)return;let a=(t[o]==null?Ix(r,e):t[o])-i;a<=0?(s.push(r),n[o]=null,t[o]=null):t[o]=a}),s}var Dd=(n,t)=>Math.max(0,Math.round(n*(1-Math.min(.8,t*.04))));function Iw(n,t,e,i){let s=e&&i.get(e);if(e&&(!s||!s.armor||s.armor.slot!==t))return{ok:!1};let r=n[t]||null;return n[t]=e||null,{ok:!0,old:r}}function Nd(n,t,e){return n.hp>=e?!1:(n.hp=Math.min(e,n.hp+t),!0)}var Px=3e4,Ud=12;function Fd(n,t,e){return n.find(i=>i!==t&&!i.gone&&i.type===t.type&&i.love&&e-i.love<Px&&Math.hypot(i.p.x-t.p.x,i.p.z-t.p.z)<8)||null}var Vd={};Gn(Vd,{apply:()=>gu,duck:()=>Fs,muted:()=>Aa,rainLevel:()=>Bd,scene:()=>zd,setVolume:()=>xu,sfx:()=>$e,state:()=>Pw,toggleMute:()=>Od,unlock:()=>mu});var je=null,er=null,pu=null,no=null,Qn=()=>window.HIAudio||null,Dx=()=>Qn()?Qn().get():{muted:!1,music:.35,sfx:.7};function mu(){try{Qn()&&Qn().unlock()}catch{}if(!je){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;je=new n,er=je.createGain(),er.connect(je.destination),pu=je.createBuffer(1,je.sampleRate,je.sampleRate);let t=pu.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}je.state==="suspended"&&je.resume(),gu()}function gu(){if(er){let n=Dx();er.gain.setTargetAtTime(n.muted?0:n.sfx,je.currentTime,.03)}}var Aa=()=>Dx().muted;function Od(){return Qn()&&Qn().toggle(),gu(),Aa()}function xu(n){Qn()&&Qn().set(n),gu()}function zd(n){try{Qn()&&Qn().scene(n)}catch{}}function Fs(n){let t=Qn();t&&(n&&Fs.id==null?Fs.id=t.duckStart():!n&&Fs.id!=null&&(t.duckEnd(Fs.id),Fs.id=null))}function Nx(n,t,e,i,s){n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(i,t+e),n.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function si(n,t,e,i,s,r,o){let a=je.createOscillator(),h=je.createGain();a.type=n,a.frequency.setValueAtTime(t,e),o&&a.frequency.exponentialRampToValueAtTime(o,e+i+r),Nx(h,e,i,s,r),a.connect(h),h.connect(er),a.start(e),a.stop(e+i+r+.05)}function ks(n,t,e,i,s,r=1){let o=je.createBufferSource(),a=je.createBiquadFilter(),h=je.createGain();o.buffer=pu,a.type=n,a.frequency.value=t,a.Q.value=r,Nx(h,e,.004,i,s),o.connect(a),a.connect(h),h.connect(er),o.start(e,Math.random()*.5),o.stop(e+s+.05)}var Lx={wood:(n,t)=>{si("sine",190*t,n,.003,.16,.12,95*t),ks("bandpass",700*t,n,.08,.08,2)},stone:(n,t)=>{ks("highpass",1800*t,n,.1,.06),si("triangle",140*t,n,.002,.08,.08,90*t)},sand:(n,t)=>{ks("lowpass",520*t,n,.12,.18)},glass:(n,t)=>{si("sine",1900*t,n,.002,.08,.25,1500*t),ks("highpass",4200,n,.06,.12)},soft:(n,t)=>{ks("bandpass",850*t,n,.09,.1,.8)}};function $e(n,t="soft"){if(!je||Aa())return;let e=je.currentTime+.005,i=Lx[t]||Lx.soft;switch(n){case"break":i(e,1),i(e+.05,.8);break;case"hit":i(e,1.15);break;case"place":i(e,1.3);break;case"step":{ks(t==="stone"?"highpass":"bandpass",t==="stone"?1500:650,e,t==="sand"?.05:.035,.06);break}case"pickup":si("sine",880,e,.002,.07,.08,1320);break;case"chest":si("triangle",160,e,.02,.07,.3,120),si("sine",330,e+.12,.005,.05,.15);break;case"door":si("sawtooth",120,e,.03,.04,.3,160),ks("lowpass",400,e+.25,.08,.1);break;case"eat":[0,.13,.26].forEach(s=>ks("bandpass",1200+Math.random()*600,e+s,.07,.07,1.5));break;case"trade":si("triangle",659,e,.005,.08,.15),si("triangle",988,e+.1,.005,.08,.25);break;case"coin":si("sine",1319,e,.002,.08,.08),si("sine",1976,e+.07,.002,.08,.22);break;case"hurt":si("triangle",300,e,.005,.1,.18,200);break;default:break}}function Bd(n){if(je){if(!no&&n>.01){let t=je.createBufferSource(),e=je.createBiquadFilter(),i=je.createBiquadFilter(),s=je.createGain();t.buffer=pu,t.loop=!0,e.type="lowpass",e.frequency.value=2600,i.type="highpass",i.frequency.value=400,s.gain.value=0,t.connect(i),i.connect(e),e.connect(s),s.connect(er),t.start(),no={s:t,g:s}}no&&no.g.gain.setTargetAtTime(.06*n,je.currentTime,.4)}}var Pw=()=>({ctx:je?je.state:"none",hi:Qn()?Qn().state():null,rain:no?+no.g.gain.value.toFixed(3):0});var Yd={};Gn(Yd,{HI_SCENE:()=>Gd,createWeather:()=>Wd,precipFor:()=>qd,sceneFor:()=>Hd,soundOf:()=>Os,stepWeather:()=>Xd});function Os(n){if(!n)return"soft";let t=n.pattern||"";return t==="glass"||t==="stained"||t==="ice"?"glass":t==="sand"||t==="snow"||n.id==="sand"||n.id==="farmland"?"sand":n.tool==="axe"||t==="planks"||t==="log"||t==="door"?"wood":n.tool==="pickaxe"?"stone":"soft"}function Hd({day:n,underground:t}){return t?"cave":n<.25?"night":"calm"}var Gd={calm:"hub",night:"night",cave:"cave"};function Wd(n=Math.random){return{kind:"clear",left:180+n()*300,level:0}}function Xd(n,t,e=Math.random){n.left-=t,n.left<=0&&(n.kind==="clear"?(n.kind="rain",n.left=60+e()*90):(n.kind="clear",n.left=180+e()*300));let i=n.kind==="rain"?1:0;return n.level+=Math.sign(i-n.level)*Math.min(Math.abs(i-n.level),t/6),n}function qd(n,t){return!t||t.level<=.01||n==="desert"?null:n==="snow"||n==="snowfield"?"snow":"rain"}var Lw=[1,2,4,6,8];function io(n,t){if(t&&(t.type==="rod"||t.type==="bow")&&(t=null),!n||n.hardness<0)return{time:1/0,harvest:!1,usesTool:!1};let e=.25+n.hardness*.55,i=n.tier|0,r=!!(t&&n.tool&&t.type===n.tool)?t.tier:0;return i>0&&r<i?{time:e*3,harvest:!1,usesTool:!!t&&t.type!=="sword"}:{time:Math.max(.1,e/Lw[r]),harvest:!0,usesTool:!!t&&t.type!=="sword"}}function zs(n,t,e,i=1){let s=n.slots[t];if(!s)return{broke:!1};let r=e.toolOf(s.id);if(!r)return{broke:!1};let o=r.durability;return s.dur=(s.dur==null?o:s.dur)-i,s.dur<=0?(n.slots[t]=null,{broke:!0,id:s.id}):{broke:!1,left:s.dur,max:o}}function Ux(n,t){if(!n)return null;let e=t.toolOf(n.id),i=!e&&t.get(n.id),s=e?e.durability:i&&i.armor?i.armor.dur||100:0;if(!s)return null;let r=n.dur==null?s:n.dur;return{left:r,max:s,frac:r/s}}var Qd={};Gn(Qd,{collect:()=>Jd,createFurnace:()=>$d,dismantle:()=>Kd,start:()=>Zd,tick:()=>jd});function $d(){return{fuel:0,jobs:[],done:{}}}function Zd(n,t,e,i=4){if(On(t,e.in)<1)return{ok:!1,reason:"materials"};let s=n.jobs.length;if(n.fuel-s<1){if(On(t,"coal")<1)return{ok:!1,reason:"fuel"};is(t,"coal",1),n.fuel+=i}return is(t,e.in,1),n.jobs.push({in:e.in,out:e.out,left:e.time}),{ok:!0}}function jd(n,t){for(;t>0&&n.jobs.length;){let e=n.jobs[0],i=Math.min(t,e.left);e.left-=i,t-=i,e.left<=1e-9&&(n.jobs.shift(),n.fuel-=1,n.done[e.out]=(n.done[e.out]||0)+1)}return n}function Jd(n,t,e=()=>64){let i=0;for(let s of Object.keys(n.done)){let r=Ke(t,s,n.done[s],e);i+=n.done[s]-r,r?n.done[s]=r:delete n.done[s]}return i}function Kd(n){let t=Object.assign({},n.done);for(let e of n.jobs)t[e.in]=(t[e.in]||0)+1;return t}var op={};Gn(op,{MAX_HP:()=>Ea,REGEN_EVERY:()=>Nw,SAFE_FALL:()=>Dw,createHealth:()=>tp,damage:()=>np,fallDamage:()=>ep,hearts:()=>rp,regen:()=>ip,respawnPoint:()=>sp});var Ea=20,Dw=4,Nw=4;function tp(n=20){return{hp:Math.max(0,Math.min(20,n)),regenT:0}}function ep(n,{water:t=!1,flying:e=!1}={}){return t||e||n<=4?0:Math.floor((n-4)/2)+1}function np(n,t){return t>0&&(n.hp=Math.max(0,n.hp-t),n.regenT=0),n.hp<=0}function ip(n,t){return n.hp<=0||n.hp>=20?(n.regenT=0,!1):(n.regenT+=t,n.regenT>=4?(n.regenT-=4,n.hp=Math.min(20,n.hp+1),!0):!1)}function sp(n,t,e){return n&&e?{x:n.x+.5,y:n.y+1,z:n.z+.5}:{x:t.x,y:t.y,z:t.z}}function rp(n){let t=[];for(let e=0;e<20/2;e++){let i=n-e*2;t.push(i>=2?"full":i===1?"half":"empty")}return t}var yu={animal:8,quiz:4};function Fx(){return{list:[],nextId:1}}var Ta=(n,t)=>n.list.reduce((e,i)=>e+(i.kind===t&&!i.gone?1:0),0);function kx(n,t,e){let i={id:n.nextId++,type:t.id,kind:t.kind,def:t,p:{x:e.x,y:e.y,z:e.z},v:{x:0,y:0,z:0},yaw:0,hp:t.hp||2,t:0,turn:0,gone:!1,busy:!1,onGround:!1};return n.list.push(i),i}function Ox(n,t){return n<.2&&!t}function zx(n,t,e){return n.tame?!1:n.kind==="quiz"?t>.45||e>48:e>72}function Bx(n,t,e,i){let s=n.def,r=t.x-n.p.x,o=t.z-n.p.z,a=Math.hypot(r,o);if(n.t+=e,n.held>0){n.held-=e,n.v.x=0,n.v.z=0,n.yaw=Math.atan2(-r,-o);return}if(n.busy){n.v.x=0,n.v.z=0,n.kind==="villager"&&(n.yaw=Math.atan2(-r,-o));return}if(n.home){let h=n.home.x-n.p.x,u=n.home.z-n.p.z,p=Math.hypot(h,u);if(p>10){n.yaw=Math.atan2(-h,-u),n.v.x=h/p*s.speed,n.v.z=u/p*s.speed,n.t=0,n.turn=1;return}}if(n.kind==="quiz"&&a<16){n.yaw=Math.atan2(-r,-o);let h=a>1.6?s.speed:0;n.v.x=r/(a||1)*h,n.v.z=o/(a||1)*h;return}n.t>=n.turn&&(n.t=0,n.turn=2+i()*4,i()<.35?(n.v.x=0,n.v.z=0):(n.yaw=i()*Math.PI*2,n.v.x=-Math.sin(n.yaw)*s.speed,n.v.z=-Math.cos(n.yaw)*s.speed))}function Vx(n,t,e){if(n.kind!=="animal"||n.gone)return null;if(n.hp-=t?n.hp:1,n.hp>0)return{drops:null};n.gone=!0;let i=n.def.drops||{},s=(i.min||1)+Math.floor(e()*((i.max||1)-(i.min||1)+1));return{drops:i.id?{id:i.id,n:s}:null,meat:n.def.meat?{id:n.def.meat,n:1}:null}}var Hx=(n,t)=>n?(t?2:1)+1:0;function nr(n,t,e,i,s){let r=[e.x-i/2,e.y,e.z-i/2],o=[e.x+i/2,e.y+s,e.z+i/2],a=[n.x,n.y,n.z],h=[t.x,t.y,t.z],u=0,p=1/0;for(let f=0;f<3;f++){if(Math.abs(h[f])<1e-9){if(a[f]<r[f]||a[f]>o[f])return null;continue}let d=(r[f]-a[f])/h[f],g=(o[f]-a[f])/h[f];if(d>g&&([d,g]=[g,d]),u=Math.max(u,d),p=Math.min(p,g),u>p)return null}return u}function Gx(n){return Object.keys(n||{}).filter(t=>n[t]&&!n[t].d).sort((t,e)=>(n[e].u||0)-(n[t].u||0))}var Wx=n=>`../hero-island/?map=${encodeURIComponent(n)}&from=world`;function Xx(n,t){let e=new Set(t||[]);return(Array.isArray(n)?n:[]).filter(i=>i&&i.id&&!e.has(i.id))}function qx(n,t,e,i,s=()=>64){let r=(t||[]).find(u=>u.map===n.map);if(!r)return{ok:!1,coins:0,items:{},leftovers:{}};let o=r.reward.coins|0,a=Object.assign({},r.reward.items),h={};Bn(i,o);for(let u in a){let p=Ke(e,u,a[u],s);p&&(h[u]=p)}return{ok:!0,coins:o,items:a,leftovers:h,name_zh:r.name_zh}}function Yx(n,t,e){let i=new Set;for(let r of Array.isArray(n)?n:[])r&&r.map&&i.add(r.map);let s=t&&t.defeated;if(s)for(let r of e||[])r.boss&&s[r.boss]&&i.add(r.map);return i}function ap(n,t,e){let i=(t||[]).findIndex(r=>r.map===n);if(i<0)return{ok:!1,need:null};if(i===0)return{ok:!0};let s=t[i-1];return e.has(s.map)?{ok:!0}:{ok:!1,need:s}}function $x(n,t){let e=(n||[]).findIndex(i=>!t.has(i.map));return e<=0?null:ap(n[e].map,n,t).ok?n[e]:null}var hp={};Gn(hp,{BOOST:()=>Qx,CHARGE_T:()=>Kx,COOLDOWN:()=>lp,FULL:()=>_u,GRAV:()=>jx,LIFE:()=>Jx,SPEED:()=>Zx,chargeOf:()=>vu,shoot:()=>cp,step:()=>up});var Zx=26,jx=9,Jx=2.5,lp=.45,Kx=1,Qx=14,_u=.95,vu=n=>Math.max(0,Math.min(1,(n-.12)/(Kx-.12)));function cp(n,t,e=0){let i=Math.hypot(t.x,t.y,t.z)||1,s=Math.max(0,Math.min(1,e||0)),r=Zx+Qx*s;return{p:{x:n.x,y:n.y,z:n.z},v:{x:t.x/i*r,y:t.y/i*r+1,z:t.z/i*r},age:0,power:s>=_u?2:1}}function up(n,t,e,i){n.age+=t,n.v.y-=jx*t;let s=n.v.x*t,r=n.v.y*t,o=n.v.z*t,a=Math.hypot(s,r,o)||1e-6,h={x:s/a,y:r/a,z:o/a},u=null,p=a;for(let f of i){let d=nr(n.p,h,f.p,f.w,f.h);d!=null&&d<=p&&(p=d,u=f)}if(u)return{hit:"mob",target:u.ref};for(let f=1;f<=4;f++){let d=n.p.x+s*f/4,g=n.p.y+r*f/4,v=n.p.z+o*f/4;if(e(Math.floor(d),Math.floor(g),Math.floor(v)))return n.p={x:n.p.x+s*(f-1)/4,y:n.p.y+r*(f-1)/4,z:n.p.z+o*(f-1)/4},{hit:"block"}}return n.p.x+=s,n.p.y+=r,n.p.z+=o,n.age>Jx?{hit:"gone"}:null}var yp={};Gn(yp,{FOLLOW:()=>ty,GUARD:()=>ey,MAX:()=>ir,TELEPORT:()=>fp,feed:()=>dp,foodsOf:()=>bu,guardTarget:()=>mp,isPet:()=>sr,petName:()=>so,serialize:()=>gp,steer:()=>pp,valid:()=>xp});var so=n=>Array.from(String(n??"").replace(/[\u0000-\u001f<>]/g,"").trim()).slice(0,12).join("");var ir=4,ty=2.5,fp=20,ey=10,sr=n=>!!(n&&n.def&&n.def.pet),bu=n=>[].concat(n.food||[]);function dp(n,t,e){if(!sr(n)||n.tame||!bu(n.def).includes(t))return{ok:!1};let i=n.def.tameNeed||2;return n.fed=(n.fed||0)+1,n.fed<i?{ok:!0,tamed:!1,fed:n.fed,need:i}:e>=ir?(n.fed=i-1,{ok:!0,tamed:!1,full:!0,fed:n.fed,need:i}):(n.tame=!0,n.sit=!1,{ok:!0,tamed:!0,fed:n.fed,need:i})}function pp(n,t,e,i){if(n.t+=e,n.sit){n.v.x=0,n.v.z=0;return}let s=i||t,r=s.x-n.p.x,o=s.z-n.p.z,a=Math.hypot(r,o);if(a>(i?1.1:ty)){let u=n.def.speed*(a>6?3:1.6);n.yaw=Math.atan2(-r,-o),n.v.x=r/a*u,n.v.z=o/a*u}else n.v.x=0,n.v.z=0,n.yaw=Math.atan2(-(t.x-n.p.x),-(t.z-n.p.z))}function mp(n,t){let e=null,i=ey;for(let s of t){if(s.kind!=="quiz"||s.gone)continue;let r=Math.hypot(s.p.x-n.p.x,s.p.z-n.p.z);r<i&&(i=r,e=s)}return e}var gp=n=>n.filter(t=>sr(t)&&t.tame&&!t.gone).slice(0,ir).map(t=>Object.assign({type:t.type,x:t.p.x,y:t.p.y,z:t.p.z,sit:!!t.sit},t.name?{name:t.name}:null)),xp=n=>(Array.isArray(n)?n:[]).filter(t=>t&&typeof t.type=="string"&&[t.x,t.y,t.z].every(Number.isFinite)).slice(0,ir).map(t=>{let e=so(t.name),i={type:t.type,x:t.x,y:t.y,z:t.z,sit:!!t.sit};return e&&(i.name=e),i});var Si=["easy","mid","hard"],Mu={easy:"\u7B2C 1 \u7D1A\u30FB\u7C21\u55AE",mid:"\u7B2C 2 \u7D1A\u30FB\u4E2D\u7B49",hard:"\u7B2C 3 \u7D1A\u30FB\u6311\u6230"},Su=3,ro=n=>Si.includes(n&&n.lv)?n.lv:"mid";function Ra(n,t){let e=new Set([Si[0]]);for(let i=1;i<Si.length;i++){let s=n.filter(o=>ro(o)===Si[i-1]&&t(o)).length,r=n.some(o=>ro(o)===Si[i]&&t(o));(e.has(Si[i-1])&&s>=Su||r)&&e.add(Si[i])}return e}function ny(n,t,e){let i=Si.indexOf(e);return i<=0||Ra(n,t).has(e)?0:Math.max(1,Su-n.filter(s=>ro(s)===Si[i-1]&&t(s)).length)}function _p(n,t,e,i){return e["book:"+t.id]===i?0:(n.books||[]).filter(r=>e["book:"+r.id]===i).length<(n.dailyCap??1/0)?n.coins|0:0}var Sp={};Gn(Sp,{COLORS:()=>Ow,check:()=>bp,checkRule:()=>iy,describe:()=>vp,doneToday:()=>Eu,inArea:()=>wu,levelOpen:()=>Au,matches:()=>Ia,offersFor:()=>Mp});var Ow=["red","orange","yellow","green","cyan","blue","purple","pink","white"],zw={rose:"red",marigold:"orange",dandelion:"yellow",hydrangea:"cyan",cornflower:"blue",lavender:"purple",peony:"pink"},Ca=(n,...t)=>t.some(e=>n===e||n.startsWith(e+"_"));function vp(n){let t=new Set,e=null,i=n.match(/_(red|orange|yellow|green|cyan|blue|purple|pink)$/);i&&(e=i[1]),n.startsWith("flower_")&&(t.add("flower"),e=zw[n.slice(7)]||null),(n==="wool"||n==="snow_block"||n==="checker_white")&&(e="white"),Ca(n,"bricks","slab_bricks","stairs_bricks")&&(e="red"),Ca(n,"glass")&&t.add("window"),(n==="door"||n==="door_open")&&t.add("door"),Ca(n,"wool")&&t.add("wool"),Ca(n,"carpet")&&t.add("carpet"),/^(planks|spruce_planks|log|spruce_log|(slab|stairs)_(spruce_)?planks.*|crate|barrel)$/.test(n)&&t.add("wood"),/^(stone|cobblestone|mossy_cobblestone|smooth_stone|polished_stone|chiseled_stone|.*stone_bricks|(slab|stairs)_(cobblestone|stone_bricks).*)$/.test(n)&&t.add("stone"),(["torch","lamp","lantern","paper_lantern","sea_lantern"].includes(n)||Ca(n,"paper_lantern"))&&t.add("light");for(let s of["bed","chest","bookshelf","crafting_table","furnace","ladder","scaffold","hay_bale"])n===s&&t.add(s);return{kinds:t,color:e}}function Ia(n,t){if(!t)return!0;let e=vp(n),i=[].concat(t.kind||[]);return!(i.length&&!i.some(s=>e.kinds.has(s))||t.color&&!(t.color==="*"?e.color&&e.color!=="white":e.color===t.color)||t.ids&&!t.ids.includes(n)||t.not&&t.not.some(s=>e.kinds.has(s)))}function iy(n,t){let e=n.filter(h=>Ia(h.id,t.a||t.m)),i=t.b?n.filter(h=>Ia(h.id,t.b)):null,s=new Map(n.map(h=>[h.x+","+h.y+","+h.z,h])),r=(h,u,p)=>s.get(h+","+u+","+p),o=0,a=t.min??1;if(t.t==="count")o=e.length;else if(t.t==="line"){let h=new Set(e.map(u=>u.x+","+u.y+","+u.z));for(let u of e)for(let[p,f]of[[1,0],[0,1]]){if(h.has(u.x-p+","+u.y+","+(u.z-f)))continue;let d=0;for(;h.has(u.x+p*d+","+u.y+","+(u.z+f*d));)d++;o=Math.max(o,d)}}else if(t.t==="tall"){let h=new Set(e.map(p=>p.x+","+p.y+","+p.z)),u=new Set;for(let p of e){let f=0;for(;h.has(p.x+","+(p.y+f)+","+p.z);)f++;f>=t.h&&u.add(p.x+","+p.z)}o=u.size}else if(t.t==="near"){let h=t.d??1;o=e.filter(u=>i.some(p=>p!==u&&Math.abs(u.x-p.x)<=h&&Math.abs(u.z-p.z)<=h&&Math.abs(u.y-p.y)<=1)).length}else if(t.t==="on")o=e.filter(h=>{let u=r(h.x,h.y-1,h.z);return u&&Ia(u.id,t.b)}).length;else if(t.t==="top")o=e.filter(h=>{let u=0;for(let p=r(h.x,h.y-1,h.z);p&&Ia(p.id,t.b);p=r(h.x,h.y-1-u,h.z))u++;return u>=t.h}).length;else if(t.t==="height")o=n.length?Math.max(...n.map(h=>h.y))-Math.min(...n.map(h=>h.y))+1:0;else if(t.t==="colors"){let h={};for(let u of e){let p=vp(u.id).color;p&&(h[p]=(h[p]||0)+1)}o=Object.values(h).filter(u=>u>=(t.each||1)).length}return{ok:o>=a,have:o,need:a}}var bp=(n,t)=>{let e=t.rules.map(i=>Object.assign({en:i.en},iy(n,i)));return{ok:e.every(i=>i.ok),res:e}},wu=(n,t,e,i,s)=>Math.abs(e-n.x)<=t.r&&Math.abs(s-n.z)<=t.r&&i>=n.y-t.down&&i<=n.y+t.up,Au=(n,t,e)=>t<=1||e>=(n.unlock||{})["lv"+t];function Mp(n,t,e,i,s,r,o=()=>!1){let a=cu(n.builds.filter(_=>Au(n,_.lv,s)),o),h=a.filter(_=>!o(_)).length,u=a.slice(0,Math.max(h,Math.min(2,a.length)));if(!u.length)return[];let[p,f]=String(t).split(",").map(Number),d=Number(String(i).replace(/\D/g,""))%9973,g=_=>r(5151,(p|0)+d,e*13+_,f|0),v=Math.floor(g(1)*u.length),m=(v+1+Math.floor(g(2)*(u.length-1)))%u.length;return u.length>1?[u[v],u[m]]:[u[v]]}var Eu=(n,t)=>n.buildDay&&n.buildDay.d===t?n.buildDay.n|0:0;var Pp={};Gn(Pp,{AILab:()=>wi.default,DEF_NAME:()=>Cu,MAX_DIST:()=>Ru,NAME_MAX:()=>Pa,SAFE_R:()=>wp,STEP_S:()=>Ap,bagSave:()=>Lu,bestTool:()=>oy,facing:()=>Cp,grow:()=>Rp,load:()=>Tp,makeWorld:()=>Ip,outOf:()=>Pu,toolbox:()=>Ep,unlocks:()=>Iu});var wi=v_(ry(),1);var wp=4,Ru=24,Ap=.5,Pa=6,Cu="\u5C0F\u65B9";function Iu(n){let t=null;try{t=typeof n=="string"?JSON.parse(n):n}catch{t=null}let e=wi.default.unlocks(t);return{ok:wi.default.robotUnlocked(t),blocks:e.blocks,caps:e.caps}}var Ep=n=>["bot_start"].concat(n.blocks);function Tp(n,t,e=9){n=n&&typeof n=="object"?n:{};let i=Ks(e);return(Array.isArray(n.bag)?n.bag:[]).forEach(s=>{if(s&&typeof s.id=="string"&&t.get(s.id)&&s.count>0){let r=i.slots.indexOf(null);r>=0&&(i.slots[r]={id:s.id,count:Math.min(s.count|0,t.maxStack(s.id))},Number.isFinite(s.dur)&&(i.slots[r].dur=s.dur))}}),{given:!!n.given,out:Pu(n.out),bag:i,name:typeof n.name=="string"?n.name.slice(0,Pa):""}}var Pu=n=>n&&[n.x,n.y,n.z].every(Number.isInteger)?{x:n.x,y:n.y,z:n.z,d:n.d&3}:null,Lu=n=>n.slots.filter(Boolean).map(t=>Number.isFinite(t.dur)?{id:t.id,count:t.count,dur:t.dur}:{id:t.id,count:t.count});function Rp(n,t){for(;n.slots.length<t;)n.slots.push(null);return n}function Cp(n){let t=-Math.sin(n),e=-Math.cos(n);return Math.abs(t)>Math.abs(e)?t>0?1:3:e>0?2:0}function oy(n,t,e){let i=-1,s=-1;return n.slots.forEach((r,o)=>{let a=r&&t.toolOf(r.id);a&&e&&a.type===e.tool&&a.tier>s&&(s=a.tier,i=o)}),i}function Ip(n){let t=n.reg,e=g=>t.maxStack(g),i=n.WH||128,s=()=>n.caps||{},r=(g,v)=>{let m=n.spawn;return!!m&&Math.abs(g-Math.floor(m.x))<=wp&&Math.abs(v-Math.floor(m.z))<=wp},o=()=>n.player&&n.player(),a=(n.pw||.6)/2,h=(g,v,m)=>g+1>m.x-a&&g<m.x+a&&v+1>m.z-a&&v<m.z+a,u=(g,v,m)=>{let _=o();return!!_&&h(g,m,_)&&v+1>_.y&&v<_.y+(n.ph||1.8)},p=(g,v,m)=>{let _=o();return!!_&&h(g,m,_)&&v===Math.floor(_.y-.01)},f=null;return{get(g,v,m){let _=t.get(n.get(g,v,m));return _&&_.n?_.id:null},set(g,v,m,_){n.set(g,v,m,_?t.num(_):0),f&&f.x===g&&f.y===v&&f.z===m&&(f.slot>=0&&zs(n.bag,f.slot,t),f=null)},solid(g){let v=g&&t.get(g);return!!(v&&v.solid)},liquid(g){let v=g&&t.get(g);return!!(v&&v.liquid)},inBounds(g,v,m){if(v<1||v>=i-1)return!1;let _=o();return!n.ready(g,m)||_&&Math.hypot(g+.5-_.x,m+.5-_.z)>Ru?"far":!0},canDig(g,v,m,_){let y=t.get(_);if(f=null,r(g,m)||v<=1||u(g,v,m)||p(g,v,m)||y&&(y.interact||y.portal))return"safe";if(!y||y.hardness<0||y.id==="bedrock")return"hard";if(n.creative)return!0;let E=s().mine===!1?-1:oy(n.bag,t,y),k=E>=0?t.toolOf(n.bag.slots[E].id):null;return io(y,k).harvest?(f={x:g,y:v,z:m,slot:k?E:-1},!0):"tool"},canPlace(g,v,m){return r(g,m)||u(g,v,m)?"safe":!0},has(g){let v=t.get(g);return!v||!v.placeable?0:n.creative?64:On(n.bag,g)},take(g){return n.creative?!0:is(n.bag,g,1)},give(g){return Ke(n.bag,g,1,e)===0},room(g){return Qs(n.bag,g,1,e)},dropOf(g){return n.creative?null:t.dropOf(t.num(g))},moved(g){s().pick!==!1&&n.pickup&&n.pickup(g)},name(g){return t.name(g)}}}var ay={},Lp=n=>ay[n]||(ay[n]=(()=>{let t=new yn({color:n});return t.userData.base=new me(n),t})()),Dp=n=>[0,-Math.PI/2,Math.PI,Math.PI/2][n&3];function ly(n={}){let t=new sn,e=new sn;t.add(e);let i=(a,h,u,p,f,d,g,v=e)=>{let m=new Ue(new Xe(a,h,u),Lp(p));return m.position.set(f,d,g),v.add(m),m};for(let a of[-1,1]){i(.2,.16,.62,"#3A4440",a*.24,.08,0);for(let h=-1;h<=1;h++)i(.21,.04,.08,"#5E6660",a*.24,.17,h*.2)}i(.62,.32,.56,"#F2E6C8",0,.34,0),i(.2,.08,.04,"#E0352B",0,.38,-.29);let s=new sn;s.position.set(0,.5,0),e.add(s),i(.56,.3,.5,"#F2E6C8",0,.15,0,s),i(.44,.2,.03,"#3FB8B0",0,.15,-.26,s);for(let a of[-1,1])i(.07,.07,.02,"#163332",a*.1,.17,-.28,s);i(.03,.14,.03,"#26302A",0,.37,0,s);let r=new Ue(new qo(.055,10,8),Lp("#E0352B"));r.position.set(0,.47,0),s.add(r);for(let a of[-1,1])i(.05,.12,.16,"#D9CBA8",a*.3,.15,0,s);let o=[-1,1].map(a=>{let h=new sn;h.position.set(a*.36,.46,0),e.add(h);let u=new Ue(new Xe(.1,.26,.1),Lp("#D9CBA8"));return u.position.y=-.11,h.add(u),h});return t.userData={body:e,head:s,arms:o,ball:r},n.name&&Np(t,n.name),t}function Np(n,t){if(n.userData.tag&&(n.remove(n.userData.tag),n.userData.tag.material.map.dispose(),n.userData.tag=null),!t)return;let e=document.createElement("canvas");e.width=256,e.height=64;let i=e.getContext("2d");i.font='bold 34px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';let s=Math.min(240,i.measureText(t).width+28);i.fillStyle="rgba(255,253,247,.95)",i.fillRect((256-s)/2,8,s,48),i.strokeStyle="#26302A",i.lineWidth=3,i.strokeRect((256-s)/2,8,s,48),i.fillStyle="#26302A",i.textAlign="center",i.textBaseline="middle",i.fillText(t,128,33);let r=new Un(e);r.colorSpace=en;let o=new Ni(new di({map:r,depthWrite:!1,transparent:!0}));o.scale.set(.9,.225,1),o.position.y=1.18,o.renderOrder=3,n.add(o),n.userData.tag=o}function Up(n,t,e,i=0){let s=n.userData;if(!s.body)return;s.body.position.y=t==="walk"?Math.abs(Math.sin(e*Math.PI))*.06:0,s.head.rotation.y=t==="shake"?Math.sin(e*Math.PI*4)*.45:0,s.head.rotation.x=t==="dig"?Math.sin(e*Math.PI)*.25:0;let r=t==="dig"||t==="place"?-Math.sin(e*Math.PI)*1.4:t==="walk"?Math.sin(e*Math.PI*2)*.4:0;s.arms[0].rotation.x=r,s.arms[1].rotation.x=t==="walk"?-r:r,s.ball.position.y=.47+(t==="idle"?Math.sin(i*3)*.015:0)}var Vi={};function oo(n){return Vi[n]||(Vi[n]=new yn({color:n,transparent:!0}),Vi[n].userData.base=new me(n)),Vi[n]}var La=null;function Bw(){if(La)return La;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d");return t.fillStyle="#26302A",t.fillRect(0,0,64,64),t.fillStyle="#EFEBDD",t.beginPath(),t.ellipse(20,28,8,10,0,0,7),t.ellipse(44,28,8,10,0,0,7),t.fill(),t.fillStyle="#151714",t.beginPath(),t.arc(22,31,4,0,7),t.arc(46,31,4,0,7),t.fill(),t.fillStyle="#E0352B",t.font="bold 18px sans-serif",t.textAlign="center",t.fillText("?",32,58),La=new Un(n),La.colorSpace=en,La}function cy(n,t){let e=new sn,i=n.colors,[s,r]=n.size,o=(h,u,p,f,d,g,v,m)=>{let _=new Ue(new Xe(h,u,p),m||oo(f));return _.position.set(d,g,v),e.add(_),_},a=[];if(n.kind==="villager"){for(let u of[-.13,.13]){let p=o(.2,.6,.22,i.leg,u,.6,0);p.geometry.translate(0,-.6/2,0),a.push(p)}o(.56,.78,.34,t||i.body,0,.6+.39,0);for(let u of[-.36,.36])o(.16,.62,.18,t||i.body,u,1.3399999999999999,0).geometry.translate(0,-.27,0);o(.42,.42,.4,i.head,0,.6+.78+.22,0),o(.5,.1,.48,i.hat,0,.6+.78+.46,0),o(.32,.14,.3,i.hat,0,.6+.78+.56,0),o(.08,.12,.06,"#C9A27A",0,.6+.78+.18,-.22)}else if(n.kind==="quiz"){let h=o(s,r*.72,s*.8,i.body,0,r*.36+.12,0);Vi.__face||(Vi.__face=new yn({map:Bw(),transparent:!0}),Vi.__face.userData.base=new me("#ffffff"));let u=[oo(i.head),oo(i.head),oo(i.head),oo(i.head),oo(i.head),Vi.__face],p=new Ue(new Xe(s*.9,s*.8,s*.8),u);p.position.set(0,r*.72+s*.4,0),e.add(p),a.push(o(.18,.24,.18,i.head,-.2,.12,0),o(.18,.24,.18,i.head,.2,.12,0))}else if(n.shape==="upright"){let u=r-.1-s*.5,p=s*.62;o(s,u,s*.8,i.body,0,.1+u/2,0),o(s*.62,u*.8,.02,i.patch,0,.1+u*.45,-s*.41);let f=o(p,p,p,i.head,0,.1+u+p/2,-.04);o(p*.7,p*.5,.02,i.patch,0,f.position.y-p*.05,f.position.z-p/2-.01);for(let d of[-p*.2,p*.2])o(.05,.06,.02,"#151714",d,f.position.y+p*.08,f.position.z-p/2-.02);o(.1,.06,.12,i.beak,0,f.position.y-p*.12,f.position.z-p/2-.06);for(let d of[-1,1]){let g=o(.06,u*.6,s*.4,i.body,d*(s/2+.03),.1+u*.55,0);g.rotation.z=d*.25}for(let d of[-s*.2,s*.2]){let g=o(.14,.1,.2,i.leg,d,.1,-.04);g.geometry.translate(0,-.1/2,0),a.push(g)}}else{let h=r<1&&n.id!=="chicken",u=n.id==="chicken"?.25:h?r*.35:.45,p=r-u-(n.id==="chicken"?.15:.25);o(s,p,n.id==="chicken"?s:s*1.35,i.body,0,u+p/2,0),i.patch&&o(s*.5,p*.55,.02+s*1.36,i.patch,s*.12,u+p*.55,0);let f=n.id==="chicken"?.3:h?.32:.45,d=o(f,f,f,i.head,0,u+p+f*.25,-(n.id==="chicken"?s*.35:s*.75));if(i.ear)for(let _ of[-f*.3,f*.3])o(f*.26,f*.3,f*.16,i.ear,_,d.position.y+f*.6,d.position.z);if(i.eye)for(let _ of[-f*.24,f*.24])o(f*.24,f*.26,.02,i.eye,_,d.position.y+f*.05,d.position.z-f/2-.01);if(n.pet){let _=o(.08,.08,.32,i.body,0,u+p*.85,s*.68+.12);_.rotation.x=n.id==="cat"?.7:.35}i.comb&&(o(.08,.12,.14,i.comb,0,d.position.y+f/2+.05,d.position.z),o(.12,.06,.12,"#D9A63A",0,d.position.y-.02,d.position.z-f/2-.05));let g=n.id==="chicken"?.06:.18,v=n.id==="chicken"?0:s*.45,m=s*.3;for(let[_,y]of n.id==="chicken"?[[-.1,0],[.1,0]]:[[-m,-v],[m,-v],[-m,v],[m,v]]){let E=o(g,u,g,i.leg,_,u/2,y);E.geometry.translate(0,-u/2,0),E.position.y=u,a.push(E)}}return e.userData.legs=a,e}function uy(n){for(let t in Vi){let e=Vi[t];e.color.copy(e.userData.base).multiplyScalar(n)}}function Du(n,t,e){n.position.set(t.p.x,t.p.y,t.p.z),n.rotation.y=t.yaw;let i=Math.hypot(t.v.x,t.v.z)>.05,s=i?Math.sin(e*8+t.id)*.5:0;if(n.userData.legs.forEach((r,o)=>{r.rotation.x=o%2?s:-s}),t.kind==="quiz"&&(n.position.y+=Math.sin(e*3+t.id)*.05),t.gone){let r=Math.max(.01,1-t.goneT*3);n.scale.setScalar(r),n.rotation.y+=t.goneT*12}}var Nu="333521a84e",Vw="e6aaad93cd",ku=new URLSearchParams(location.search),Hw=720,Uu=5,py={boat:-.85,minecart:-.6,horse:.75},my=[[0,0,0,1,.1,1]],gy=[[0,0,0,1,.5,1]],Gw=[[0,0,0,1,1,1]],Ww=[[.3,0,.3,.7,.7,.7]],Xw=20261008,Fu=ku.get("test")==="1"||window.__HW_TEST__===!0,qw=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,c={touch:qw,started:!1,paused:!0,overlay:null,p:{x:.5,y:40,z:.5},v:{x:0,y:0,z:0},yaw:0,pitch:-.2,fly:!1,onGround:!1,eyeOff:0,view:"fp",sel:0,time:.08,keys:{},joy:{x:0,y:0,active:!1},jumpHeld:!1,downHeld:!1,mining:{active:!1,src:"center",sx:0,sy:0,k:"",t:0},placeRepeat:0,dirty:new Set,dirtyMeta:!1,frames:[],drops:[],portalLock:!0};function _n(n,t){try{let e=localStorage.getItem(n);return e??t}catch{return t}}function ri(n,t){try{localStorage.setItem(n,t)}catch{}}async function Yw(){let n=du(_n("hw_mode","survival")),t=Rx(n),e=!t.creative&&_n("hw_dim","overworld")==="shadow"?"shadow":"overworld",i=l=>e==="shadow"&&/^hw_(furnaces|chests|crops|map|vehicles)$/.test(l)?l+"_s":l,s=e==="shadow"?"hw_chunk_s:":"hw_chunk:";hx(Ex(n));let[r,o,a,h,u,p,f,d,g,v]=await Promise.all(["data/blocks.json","data/recipes.json","data/mobs.json","data/portals.json","data/structures.json","data/trades.json","data/life.json","data/quests.json","data/books.json","data/builds.json"].map(l=>fetch(l,{cache:"no-cache"}).then(x=>x.json()))),m=cg(r),_=o.recipes||[],y=l=>m.maxStack(l),E={};try{let[l,x,M,w,C,z,$,ft,it,vt,Vt,ue,he]=await Promise.all(["hw_meta","hw_player","hw_inventory","hw_coins","hw_furnaces","hw_portal_claimed","hw_quests","hw_chests","hw_crops","hw_ach","hw_map","hw_vehicles","hw_story"].map(_e=>va(i(_e))));E={meta:l,player:x,inv:M,coins:w,furnaces:C,claimed:z,quests:$,chests:ft,crops:it,achv:vt,mapd:Vt,vehs:ue,storyd:he,chunks:await _d(s)},E.bot=await va("hw_bot"),e==="shadow"&&(E.botS=await va("hw_bot_s"))}catch(l){console.warn("save unavailable",l)}let k=E.meta&&E.meta.seed||Xw+Ed[n].seedOffset,R=e==="shadow"?k+7777:k,L=e==="shadow"?ed(R,m):bg(k,m,u),U=nx(Object.fromEntries(Object.entries(E.chunks||{}).map(([l,x])=>[l.slice(s.length),x]))),N=E.inv?iu(E.inv):Ks();t.creative&&!E.inv&&Cx.forEach((l,x)=>{m.get(l)&&(N.slots[x]={id:l,count:64})});let A=Gg(E.coins),I=Pg(E.achv),F=f.achievements||[],O=ld(E.storyd);!E.storyd&&E.player&&ru(O,d);let tt=l=>l==="look"?c.lookAcc||0:l==="walk"?c.walkAcc||0:I.stats[l]||0,et=Yg(),X=qg(A,{mode:_n("hw_coin_source","local"),member:Xg(window)}),st=new eu(m,E.mapd),yt=tp(E.player&&E.player.hp!=null?E.player.hp:20);c.bed=E.player&&E.player.bed||null,c.horse=E.player&&E.player.horse||null,c.petsPending=xp(E.player&&E.player.pets);let G=h.portals||[],ot=Array.isArray(E.claimed)?E.claimed.slice():[],Y=E.furnaces||{},Q=E.quests||{},ut=Object.fromEntries(Object.entries(E.chests||{}).map(([l,x])=>[l,iu(x,27)])),Tt=E.crops||{};c.armor=E.player&&Array.isArray(E.player.armor)?E.player.armor.slice(0,4):[null,null,null,null],c.armorDur=E.player&&Array.isArray(E.player.armorDur)?E.player.armorDur.slice(0,4):[null,null,null,null];let Dt=o.smelt||[],ce=o.fuelPerCoal||4;E.meta&&typeof E.meta.time=="number"&&(c.time=E.meta.time);let Wt=rs("#c"),te=new $c({canvas:Wt,antialias:!1,powerPreference:"high-performance"}),K={low:{pr:.75,np:120,grain:!1},med:{pr:1,np:300,grain:!0},high:{pr:c.touch?1.5:1.25,np:500,grain:!0}};function Z(){let l=K[_n("hw_gfx","high")]||K.high;te.setPixelRatio(Math.min(window.devicePixelRatio||1,l.pr)),c.np=l.np;let x=document.getElementById("grain");x&&(x.hidden=!l.grain),document.documentElement.style.setProperty("--bs",{s:.85,m:1,l:1.2}[_n("hw_btn","m")]||1),document.body.classList.toggle("lefty",_n("hw_lefty","off")==="on"),c.invert=_n("hw_invert","off")==="on"}Z();let ht=new ko,At=new me("#EFEBDD");ht.background=At;let pt=new Tn(72,1,.08,200);pt.rotation.order="YXZ";let Ht=sx(m),ne=rx(m,Ht),Jt=ux(Ht.canvas),Gt=new Worker("assets/hw-worker.js?v="+Nu),gt=new au({scene:ht,mats:Jt,reg:m,worker:Gt,diffs:U,onDirty:l=>{c.dirty.add(l),(c.mapDirty||(c.mapDirty=new Set)).add(l)}}),jt=Math.max(2,Math.min(6,parseInt(ku.get("rd")||_n("hw_rd",c.touch?"3":"4"),10)||4));gt.setRenderDistance(jt),pt.far=jt*16+40,pt.updateProjectionMatrix();let qt=await new Promise(l=>{let x=M=>{M.data.type==="ready"&&(Gt.removeEventListener("message",x),l(M.data.spawn))};Gt.addEventListener("message",x),Gt.postMessage({type:"init",seed:R,dim:e,blocks:r,structures:u,diffs:Object.fromEntries([...U].map(([M,w])=>[M,gd(w)]))})}),xe=E.player&&E.player.dims&&E.player.dims[e];c.dimPos=E.player&&E.player.dims||{},E.player&&(e==="overworld"||xe)?Object.assign(c,{p:xe?{x:xe.x,y:xe.y,z:xe.z}:{x:E.player.x,y:E.player.y,z:E.player.z},yaw:(xe?xe.yaw:E.player.yaw)||0,pitch:E.player.pitch||0,fly:!!E.player.fly&&!xe,sel:E.player.sel|0}):(E.player&&(c.sel=E.player.sel|0),c.p={x:qt.x,y:qt.y,z:qt.z},c.yaw=Math.atan2(-(qt.stele.x+.5-qt.x),-(qt.stele.z+.5-qt.z)),c.pitch=-.15);let we=new Ss(new Vr(new Xe(1.004,1.004,1.004)),new Ms({color:1382164,transparent:!0,opacity:.45}));we.visible=!1,ht.add(we);let de=ox().map(l=>new Un(l)),V=new Ue(new Xe(1.01,1.01,1.01),new yn({map:de[0],transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));V.visible=!1,ht.add(V);let D=(l,x)=>{let M=document.createElement("canvas");M.width=M.height=64;let w=M.getContext("2d");w.fillStyle=l,w.beginPath(),w.arc(32,32,28,0,7),w.fill(),x&&(w.globalCompositeOperation="destination-out",w.beginPath(),w.arc(44,26,24,0,7),w.fill());let C=new Un(M);return C.colorSpace=en,C},ct=new Ni(new di({map:D("#F2C46B"),depthWrite:!1,fog:!1})),dt=new Ni(new di({map:D("#EDE6D0",!0),depthWrite:!1,fog:!1}));ht.add(ct,dt);let S=500,b=new Float32Array(S*6),B=new Float32Array(S*3),H=new Float32Array(S*3);for(let l=0;l<S;l++)H[l*3]=Math.random()*24-12,H[l*3+1]=Math.random()*16,H[l*3+2]=Math.random()*24-12;let j=new un;j.setAttribute("position",new rn(b,3));let Mt=new Ss(j,new Ms({color:9414574,transparent:!0,opacity:.55,depthWrite:!1}));Mt.frustumCulled=!1,Mt.visible=!1,ht.add(Mt);let Et=new un;Et.setAttribute("position",new rn(B,3));let J=new Ho(Et,new Br({color:16052712,size:.13,transparent:!0,opacity:.9,depthWrite:!1}));J.frustumCulled=!1,J.visible=!1,ht.add(J),c.weather=Wd();let mt=0;function Nt(l,x,M){if(Mt.visible=M==="rain",J.visible=M==="snow",!!M){mt+=l;for(let w=0;w<c.np;w++){let C=H[w*3],z=H[w*3+2],$=M==="rain"?16:1.6,ft=x.y+10-(H[w*3+1]+mt*$)%16;if(M==="rain"){let it=w*6;b[it]=b[it+3]=x.x+C,b[it+2]=b[it+5]=x.z+z,b[it+1]=ft,b[it+4]=ft-.45}else{let it=w*3,vt=Math.sin(mt*.8+w)*.4;B[it]=x.x+C+vt,B[it+1]=ft,B[it+2]=x.z+z+vt*.6}}j.setDrawRange(0,c.np*2),Et.setDrawRange(0,c.np),(M==="rain"?j:Et).attributes.position.needsUpdate=!0}}let Ot=new sn,Ct=(l,x,M,w,C,z,$)=>{let ft=new Ue(new Xe(l,x,M),new yn({color:w}));return ft.position.set(C,z,$),ft.userData.base=new me(w),Ot.add(ft),ft},Ut=Ct(.24,.75,.26,"#26302A",-.14,.375,0),bt=Ct(.24,.75,.26,"#26302A",.14,.375,0);Ct(.56,.7,.3,"#2F5A34",0,1.1,0);let Bt=Ct(.18,.66,.2,"#E7CDA6",-.38,1.12,0),ie=Ct(.18,.66,.2,"#E7CDA6",.38,1.12,0);Ct(.46,.42,.42,"#E7CDA6",0,1.66,0),Ct(.5,.14,.46,"#151714",0,1.9,.02),Ct(.12,.12,.05,"#E0352B",.16,1.92,-.24),[Ut,bt,Bt,ie].forEach(l=>{l.geometry.translate(0,-l.geometry.parameters.height/2+.05,0),l.position.y+=l.geometry.parameters.height/2-.05}),Ot.visible=!1,ht.add(Ot);let W={},zt=l=>W[l]||(W[l]=(()=>{let x=new Image;x.src=ne[l];let M=new Sn(x);return M.colorSpace=en,x.onload=()=>{M.needsUpdate=!0},new di({map:M,depthWrite:!0,alphaTest:.3})})());function xt(l,x,M,w){let C=new Ni(zt(l));C.scale.set(.42,.42,1),ht.add(C),c.drops.push({id:l,s:C,p:{x,y:M,z:w},v:{x:(Math.random()-.5)*2,y:3,z:(Math.random()-.5)*2},age:0})}let kt=(l,x,M)=>{let w=gt.get(l,x,M);return m.flat.solid[w]===1&&(m.flat.boxes[w]||!0)},Xt=l=>m.get(l)&&m.get(l).kind==="block"?m.num(l):-1,It=Xt("ice"),le=Xt("snow_block"),Kt=Object.fromEntries((a.mobs||[]).map(l=>[l.id,l])),Me=Fx(),Ie=new Map,In=0;function Pn(l,x){for(let M=61;M>0;M--){let w=gt.get(l,M,x);if(m.flat.solid[w])return gt.get(l,M+1,x)||gt.get(l,M+2,x)?null:{y:M+1,n:w};if(m.flat.liquid[w])return null}return null}function Ou(l,x,M,w=7){for(let C=-w;C<=w;C++)for(let z=-w;z<=w;z++)for(let $=-w;$<=w;$++)if(m.flat.lightEmit[gt.get(l+$,x+C,M+z)])return!0;return!1}function Hi(l,x,M,w,C){let z=kx(Me,l,{x:x+.5,y:M,z:w+.5}),$=cy(l,C);return Ie.set(z.id,$),ht.add($),z}let rr=new Set;function or(){for(let l of L.villages.around(c.p.x-64,c.p.z-64,c.p.x+64,c.p.z+64))if(!(rr.has(l.id)||!gt.ready(l.x,l.z))){rr.add(l.id);for(let x=0;x<l.villagers;x++){let M=Sx(l.id,x,p),w=l.x+(x%2?2:-2),C=l.z+(x-1),z=Pn(w,C),$=Hi(Kt.villager,w,z?z.y:l.y+1,C,M.prof.color);Object.assign($,{home:{x:l.x,z:l.z},village:l.id,role:M,vi:x})}}}function zu(l){if(Kt.villager&&or(),e==="overworld"&&c.horse&&!c.horseMob&&Kt.horse&&gt.ready(c.horse.x,c.horse.z)){let it=Hi(Kt.horse,Math.floor(c.horse.x),c.horse.y,Math.floor(c.horse.z));it.tame=!0,c.horse.saddled&&tm(it),c.horseMob=it}if(e==="overworld")for(let it=c.petsPending.length-1;it>=0;it--){let vt=c.petsPending[it];if(!Kt[vt.type]||!gt.ready(vt.x,vt.z))continue;c.petsPending.splice(it,1);let Vt=Hi(Kt[vt.type],Math.floor(vt.x),vt.y,Math.floor(vt.z));Object.assign(Vt,{tame:!0,sit:!!vt.sit,name:vt.name||""}),em(Vt),im(Vt)}let x=Math.random()*Math.PI*2,M=14+Math.random()*14,w=Math.floor(c.p.x+Math.cos(x)*M),C=Math.floor(c.p.z+Math.sin(x)*M);if(!gt.ready(w,C))return;let z=Pn(w,C);if(!z)return;let $=e==="overworld"?L.biomeOf(w,C):"",ft=$==="snowfield"&&(z.n===le||z.n===It);if(Ta(Me,"animal")<yu.animal&&(z.n===m.num("grass")||ft)&&l>.3){let it=$,vt=Object.values(Kt).filter(_e=>_e.kind==="animal"&&(ft?_e.biome==="snowfield":!_e.biome||_e.biome===it));if(!vt.length)return;let Vt=Math.random()*vt.reduce((_e,Pe)=>_e+(Pe.w??1),0),ue=vt[0];for(let _e of vt)if(Vt-=_e.w??1,Vt<=0){ue=_e;break}let he=1+Math.floor(Math.random()*3);for(let _e=0;_e<he&&Ta(Me,"animal")<yu.animal;_e++){let Pe=w+_e%2,tn=C+(_e>>1),fe=Pn(Pe,tn);fe&&Hi(ue,Pe,fe.y,tn)}}else t.quizMobs&&Ta(Me,"quiz")<yu.quiz&&Ox(l,Ou(w,z.y,C))&&Kt.quizling&&Hi(e==="shadow"&&Kt.shadowling?Kt.shadowling:Kt.quizling,w,z.y,C)}function Da(l,x,M){In+=l,In>2.5&&c.started&&(In=0,zu(e==="shadow"?0:x));for(let w=Me.list.length-1;w>=0;w--){let C=Me.list[w],z=Ie.get(C.id),$=Math.hypot(C.p.x-c.p.x,C.p.z-c.p.z);if(C.riding){C.p.x=c.p.x,C.p.y=c.p.y,C.p.z=c.p.z,C.yaw=c.yaw,C.v.x=c.v.x,C.v.z=c.v.z,Du(z,C,M/1e3);continue}if(C.gone){C.goneT=(C.goneT||0)+l,Du(z,C,M/1e3),C.goneT>.35&&(ht.remove(z),Ie.delete(C.id),Me.list.splice(w,1));continue}if(zx(C,x,$)){C.gone=!0,C.goneT=0,C.village&&rr.delete(C.village);continue}let ft=C.tame&&sr(C);if(ft&&!C.sit&&$>fp&&!c.ride&&l&&(C.p={x:c.p.x,y:c.p.y+.2,z:c.p.z},C.v={x:0,y:0,z:0}),!gt.ready(C.p.x,C.p.z))continue;if(ft){let vt=C.def.guard&&!C.sit?mp(C,Me.list):null;vt&&Math.hypot(vt.p.x-C.p.x,vt.p.z-C.p.z)<1.8&&(vt.held=.3,vt.guarded||(vt.guarded=!0,wt(`${C.def.name_zh}\u64CB\u4F4F\u932F\u984C\u602A\u4E86\uFF01\u5FEB\u53BB\u7B54\u984C\u6253\u6557\u5B83`))),pp(C,c.p,l,vt?vt.p:null)}else Bx(C,c.p,l,Math.random);C.v.y-=20*l,C.v.y<-20&&(C.v.y=-20);let it=Jc(C.p,C.v,l,kt,{w:Math.min(.9,C.def.size[0]),h:C.def.size[1],canStep:!0,grounded:C.onGround});C.onGround=it.onGround,m.flat.liquid[gt.get(C.p.x,C.p.y+.3,C.p.z)]&&(C.v.y=2),Du(z,C,M/1e3),C.sit&&(z.position.y-=.12)}uy(.35+.65*x)}function os(l,x,M){let w,C;l==="screen"?(Ai.set(x/innerWidth*2-1,-(M/innerHeight)*2+1,.5).unproject(pt).sub(pt.position).normalize(),w={x:pt.position.x,y:pt.position.y,z:pt.position.z},C={x:Ai.x,y:Ai.y,z:Ai.z}):(w=co(),C=Fa());let z=l==="screen"?$n("screen",x,M):$n("center"),$=null,ft=c.view==="tp"&&l==="screen"?8:4.5;z&&(ft=Math.min(ft,z.dist+.5));for(let it of Me.list){if(it.gone||it.riding)continue;let vt=nr(w,C,it.p,it.def.size[0],it.def.size[1]);vt!=null&&vt<ft&&(ft=vt,$=it)}for(let it of c.vehicles){if(c.ride&&c.ride.veh===it)continue;let vt=nr(w,C,it.p,1.3,.9);vt!=null&&vt<ft&&(ft=vt,$=it.m)}if(_t.obj){let it=nr(w,C,_t.obj.position,.7,.85);it!=null&&it<ft&&(ft=it,$=_t.m)}if(c.boss){let it=nr(w,C,c.boss.p,3.6,3.6);it!=null&&it<ft+1&&(ft=it,$=c.boss.m)}return $}function oi(){try{return Gx(JSON.parse(localStorage.getItem("ke_mistakes")||"{}"))}catch{return[]}}function as(l,x=0){if(l.kind==="vehicle"){qu(l.veh);return}if(l.kind==="robot"){dr();return}if(l.kind==="boss"){Jy();return}if(l.type==="horse"){ky(l);return}if(l.kind==="villager"){if(!t.trading){wt("\u5275\u9020\u6A21\u5F0F\u88E1\u6751\u6C11\u4E0D\u505A\u751F\u610F\uFF0C\u6771\u897F\u90FD\u5728\u80CC\u5305\u76EE\u9304\u88E1");return}_y(l);return}if(sr(l)){nm(l);return}if(l.kind==="animal"&&N.slots[c.sel]&&N.slots[c.sel].id===(l.def.food||"wheat")){t.consume&&zn(N,c.sel,1),Lt();let w=Date.now();l.love=w,wt(`${l.def.name_zh}\u5403\u4E86${m.name(l.def.food||"wheat")}\uFF0C\u597D\u958B\u5FC3`),ye("fed:"+l.type);let C=Fd(Me.list,l,w);if(C&&Ta(Me,"animal")<Ud){let z=Hi(l.def,Math.floor((l.p.x+C.p.x)/2),Math.floor(l.p.y),Math.floor((l.p.z+C.p.z)/2));Ie.get(z.id).scale.setScalar(.65),l.love=0,C.love=0,wt(`\u751F\u4E86\u4E00\u96BB\u5C0F${l.def.name_zh}\uFF01`),c.stats.bred=(c.stats.bred||0)+1,ye("bred")}else C&&wt("\u52D5\u7269\u592A\u591A\u4E86\uFF0C\u5148\u4E0D\u751F");return}if(l.kind==="animal"&&l.def.noHit){wt(`${l.def.name_zh}\u5728\u6162\u6162\u5403${m.name(l.def.food||"wheat")}\uFF0C\u4E0D\u8981\u5435\u7260\u3002\u62FF${m.name(l.def.food||"wheat")}\u9935\u7260\u770B\u770B`);return}if(l.kind==="animal"){let w=N.slots[c.sel],C=!x&&!!(w&&m.toolOf(w.id)&&m.toolOf(w.id).type==="sword"),z=Vx(l,C||x>=2,Math.random);if(l.v.y=4,l.v.x+=(l.p.x-c.p.x)*1.5,l.v.z+=(l.p.z-c.p.z)*1.5,C){let $=zs(N,c.sel,m);$.broke&&wt(`\u4F60\u7684${m.name($.id)}\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01`),Lt()}if(z&&z.drops)for(let $=0;$<z.drops.n;$++)xt(z.drops.id,l.p.x,l.p.y+.6,l.p.z);z&&z.meat&&xt(z.meat.id,l.p.x,l.p.y+.6,l.p.z);return}if(l.busy)return;l.busy=!0,Hn(),document.pointerLockElement&&document.exitPointerLock(),c.overlay="ask";let M=oi().slice(0,30).sort(()=>Math.random()-.5);Sa(St.ov,{ids:M,onDone:(w,C)=>{if(c.overlay=null,l.busy=!1,w&&l.def.tough&&!l.hurt){l.hurt=!0,wt("\u6697\u5F71\u932F\u984C\u602A\u6643\u4E86\u4E00\u4E0B\uFF0C\u518D\u7B54\u5C0D\u4E00\u984C\u5C31\u80FD\u6253\u6557\u5B83\uFF01");return}if(w){let z=Hx(!0,C)+(l.def.tough?2:0);Bn(A,z),lt(),l.gone=!0,l.goneT=0,wt(`\u6253\u6557\u932F\u984C\u602A\uFF01 +${z} \u91D1\u5E63`),c.dirtyMeta=!0,Ye(),c.stats.quizWins=(c.stats.quizWins||0)+1,ye("quiz_wins")}else if(w===!1){let z=c.p.x-l.p.x,$=c.p.z-l.p.z,ft=Math.hypot(z,$)||1;c.v.x=z/ft*7,c.v.z=$/ft*7,c.v.y=4.5,l.p.x-=z/ft*1.5,l.p.z-=$/ft*1.5,wt("\u88AB\u932F\u984C\u602A\u63A8\u958B\u4E86\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01")}}})}let qn=(l,x,M)=>gt.get(l,x,M),ls=(l,x,M)=>{let w=m.get(gt.get(l,x,M));return w&&w.rail?{shape:w.rail,powered:!!w.powered}:null},St=$w();function wt(l){for(;St.toasts.children.length>3;)St.toasts.firstChild.remove();let x=T("div",{class:"toast"},l);St.toasts.append(x),setTimeout(()=>x.remove(),2200)}function ar(l){let x=T("div",{class:"toast ach"},T("i",{class:"badge"}),T("span",{},"\u6210\u5C31\u9054\u6210\uFF1A",T("b",{},l.name_zh),l.coins&&t.coins?`\u3000+${l.coins} \u91D1\u5E63`:""));St.toasts.append(x),setTimeout(()=>x.remove(),3500)}function ye(l,x=1){Lg(I,l,x),c.dirtyMeta=!0;for(let M of Dg(I,F))ar(M),M.coins&&t.coins&&(Bn(A,M.coins),lt())}let Gi=()=>Math.max(5,Math.min(100,parseInt(_n("hw_daily_goal","20"),10)||20)),cs=0;function Na(){let l=Gi();St.learnCnt.textContent=cs+"/"+l,St.learnBar.style.width=Math.min(100,cs/l*100)+"%",St.learnPill.classList.toggle("done",cs>=l)}function ao(){try{cs=_x()}catch{}Na()}yx(l=>{let x=cs;ao(),ye("answers"),l&&ye("answers_ok"),x<Gi()&&cs>=Gi()&&wt("\u4ECA\u5929\u7684\u5B78\u7FD2\u76EE\u6A19\u9054\u6210\u4E86\uFF01\u597D\u68D2\uFF01")});function Bu(){let l=document.getElementById("pinbox"),x=window.KSParentPin;if(l.innerHTML="",!x||!x.isSet()){l.append(T("div",{class:"pin-ask"},T("p",{},"\u6539\u6BCF\u65E5\u76EE\u6A19\u8981\u5BB6\u9577\u5BC6\u78BC\u3002\u8ACB\u5148\u5230\u5B78\u7FD2\u7AD9\u7684\u300C\u5BB6\u9577\u300D\u9801\u8A2D\u5B9A\u5BB6\u9577\u5BC6\u78BC\u3002"),T("a",{class:"btn ghost",href:"../../#parent"},"\u524D\u5F80\u5BB6\u9577\u9801")));return}let M=T("input",{class:"typein",type:"password",inputmode:"numeric",maxlength:"6",autocomplete:"off",placeholder:"\u5BB6\u9577\u5BC6\u78BC","aria-label":"\u5BB6\u9577\u5BC6\u78BC"}),w=T("input",{class:"typein",type:"number",min:"5",max:"100",value:String(Gi()),"aria-label":"\u6BCF\u65E5\u984C\u6578"}),C=()=>{if(!x.verify(M.value.trim())){wt("\u5BC6\u78BC\u4E0D\u5C0D"),M.value="";return}ri("hw_daily_goal",String(Math.max(5,Math.min(100,+w.value||20)))),Na(),wt("\u6BCF\u65E5\u76EE\u6A19\u6539\u6210 "+Gi()+" \u984C"),Fp()};[M,w].forEach(z=>z.addEventListener("keydown",$=>{$.stopPropagation(),$.key==="Enter"&&C()})),l.append(T("div",{class:"pin-ask"},T("p",{},"\u5BB6\u9577\uFF1A\u6BCF\u5929\u8981\u7B54\u5E7E\u984C\uFF085\u2013100\uFF09"),T("div",{class:"typerow"},M,w,T("button",{class:"btn",onclick:C},"\u78BA\u5B9A")))),setTimeout(()=>M.focus(),50)}function lr(l,x,M,w){ye("placed"),(w==="torch"||w==="scaffold")&&ye("place:"+w);let C=c.recentPlaced||(c.recentPlaced=[]);C.push([l,x,M]),C.length>80&&C.shift(),!I.done.house&&Ug(C,l,x,M)>=30&&ye("house");let z=Q.build,$=l+","+x+","+M;z&&e==="overworld"&&wu(z,v.area,l,x,M)&&!z.cells.includes($)&&z.cells.length<3e3&&z.cells.push($)}function P(){let l=!1;for(let x of cr())I.stats["boss:"+x]||(I.stats["boss:"+x]=1,l=!0);l&&ye("boss",0)}let q=A.coins;function lt(){A.coins>q&&$e("coin"),q=A.coins,St.coins.textContent=A.coins}let at="";function rt(){let l=rp(yt.hp),x=l.join();x!==at&&(at=x,St.hearts.innerHTML="",l.forEach(M=>St.hearts.append(T("i",{class:"ht "+M}))))}function Yt(l){if(c.dead||l<=0||!t.damage)return;let x=l,M=wa(c.armor,m);if(l=Dd(l,M),M&&(Ld(c.armor,c.armorDur,m,x).forEach(z=>wt(`\u4F60\u7684${m.name(z)}\u7A7F\u820A\u4E86\uFF0C\u8F15\u8F15\u88C2\u958B\u56C9\u3002\u518D\u505A\u4E00\u4EF6\u65B0\u7684\u5427\uFF01`)),wn(),c.dirtyMeta=!0),l<=0)return;let w=np(yt,l);rt(),c.dirtyMeta=!0,$e("hurt"),St.flash.classList.remove("on"),St.flash.offsetWidth,St.flash.classList.add("on"),w&&ee()}function ee(){mo(!0),c.dead=!0,Hn(),document.pointerLockElement&&document.exitPointerLock(),c.overlay="dead";let l=St.ov;l.innerHTML="",l.hidden=!1,l.append(T("div",{class:"panel start"},T("h2",{},"\u4F60\u6688\u5012\u4E86\uFF01"),T("p",{},"\u5225\u64D4\u5FC3\uFF0C\u80CC\u5305\u88E1\u7684\u6771\u897F\u90FD\u9084\u5728\u3002"),T("button",{class:"btn big",onclick:$t},c.bed&&e==="overworld"?"\u56DE\u5230\u5E8A\u908A":"\u56DE\u5230\u51FA\u751F\u9EDE")))}function $t(){let l=sp(c.bed,qt,!!c.bed&&e==="overworld");c.p={x:l.x,y:l.y,z:l.z},c.v={x:0,y:0,z:0},c.fallTop=l.y,yt.hp=20,c.dead=!1,rt(),Re(),c.dirtyMeta=!0,wt(c.bed?"\u5728\u5E8A\u908A\u9192\u4F86\u4E86":"\u56DE\u5230\u51FA\u751F\u9EDE\u4E86")}function Lt(){St.hotbar.innerHTML="";for(let x=0;x<9;x++){let M=N.slots[x];St.hotbar.append(T("button",{class:"slot"+(x===c.sel?" on":""),"aria-label":M?m.name(M.id):"\u7A7A\u683C",onpointerdown:w=>{w.stopPropagation(),c.sel=x,Lt()}},M?T("img",{src:ne[M.id],alt:""}):null,M&&M.count>1?T("span",{class:"cnt"},M.count):null,oe(M),T("span",{class:"key"},x+1)))}let l=N.slots[c.sel];St.selName.textContent=l?m.name(l.id):""}function oe(l){let x=Ux(l,m);return!x||x.left>=x.max?null:T("span",{class:"dur"+(x.frac<.25?" low":"")},T("i",{style:"width:"+Math.round(x.frac*100)+"%"}))}function Se(l=4){let x=new Set,M=Math.floor(c.p.x),w=Math.floor(c.p.y),C=Math.floor(c.p.z);for(let z=-l;z<=l;z++)for(let $=-l;$<=l;$++)for(let ft=-l;ft<=l;ft++){let it=gt.get(M+ft,w+z,C+$);it&&x.add(m.get(it).id)}return x}let Ae=()=>({near:Se(),owned:new Set(A.owned)}),se=-1,Ee=null,We=null,Oe=l=>l==="inv"?N:l==="chest"?ut[We]:null,Ve=(l,x)=>l==="armor"?c.armor[x]?{id:c.armor[x],count:1,dur:c.armorDur[x]}:null:Oe(l).slots[x];function hn(l,x,M){if(!Ee){Ve(l,x)&&(Ee={c:l,i:x}),M();return}let w=Ee;if(Ee=null,w.c===l&&w.i===x){M();return}if(l==="armor"||w.c==="armor"){let[C,z,$,ft]=l==="armor"?[w.c,w.i,l,x]:[l,x,w.c,w.i];if(C==="armor"){M();return}let it=Oe(C),vt=it.slots[z],Vt=vt&&m.get(vt.id),ue=c.armor[ft];if(vt&&!(Vt.armor&&Vt.armor.slot===ft)){wt("\u9019\u500B\u4E0D\u80FD\u7A7F\u5728\u9019\u88E1"),M();return}let he=c.armorDur[ft],_e=ue?Number.isFinite(he)?{id:ue,count:1,dur:he}:{id:ue,count:1}:null;vt?(c.armor[ft]=vt.id,c.armorDur[ft]=Number.isFinite(vt.dur)?vt.dur:null,vt.count>1?(vt.count--,_e&&Ke(it,ue,1,y)):it.slots[z]=_e):ue&&(c.armor[ft]=null,c.armorDur[ft]=null,it.slots[z]=_e),wn(),c.dirtyMeta=!0,Lt(),M();return}w.c===l?rd(Oe(l),w.i,x,y):ad(Oe(w.c),w.i,Oe(l),x,y),c.dirtyMeta=!0,Lt(),M()}let Qt=(l,x,M,w="")=>{let C=Ve(l,x),z=Ee&&Ee.c===l&&Ee.i===x;return T("button",{class:"slot"+(z?" pick":"")+w,title:C?m.name(C.id):"",onclick:()=>hn(l,x,M)},C?T("img",{src:ne[C.id],alt:""}):null,C&&C.count>1?T("span",{class:"cnt"},C.count):null,oe(C))},vn=["\u982D","\u8EAB","\u817F","\u8173"];function De(l){let x=wa(c.armor,m);return T("div",{class:"armor-row"},vn.map((M,w)=>T("div",{class:"armor-slot"},Qt("armor",w,l),T("small",{},M))),T("small",{class:"muted"},`\u8B77\u7532 ${x} \u9EDE\uFF08\u53D7\u50B7\u5C11 ${Math.min(80,x*4)}%\uFF09`))}function wn(){if(St.armor){let l=wa(c.armor,m);St.armor.textContent=l?`\u8B77\u7532 ${l}`:""}}function Ln(){let l=St.ov;l.innerHTML="",l.hidden=!1;let x=ut[We]||(ut[We]=Ks(27)),M=T("div",{class:"inv-grid"});for(let z=0;z<27;z++)M.append(Qt("chest",z,Ln));let w=T("div",{class:"inv-grid"});for(let z=9;z<36;z++)w.append(Qt("inv",z,Ln));let C=T("div",{class:"inv-grid hbrow"});for(let z=0;z<9;z++)C.append(Qt("inv",z,Ln," hb"));return l.append(T("div",{class:"panel inv"},T("div",{class:"p-head"},T("h2",{},"\u7BB1\u5B50"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Re},"\xD7")),T("p",{class:"muted"},"\u9EDE\u4E00\u683C\u3001\u518D\u9EDE\u53E6\u4E00\u683C\u5C31\u80FD\u642C\u904E\u53BB\uFF08\u7BB1\u5B50 \u2194 \u80CC\u5305\uFF09\u3002"),M,T("h3",{},"\u80CC\u5305"),w,C)),x}function Vn(){let l=St.ov;l.innerHTML="",l.hidden=!1;let x=T("div",{class:"inv-grid"}),M=ft=>Qt("inv",ft,Vn,ft<9?" hb":"");for(let ft=9;ft<36;ft++)x.append(M(ft));let w=T("div",{class:"inv-grid hbrow"});for(let ft=0;ft<9;ft++)w.append(M(ft));let C=T("div",{class:"craft"},T("h3",{},"\u5408\u6210"));if(t.creative){let ft=T("div",{class:"craft"},T("h3",{},"\u65B9\u584A\u76EE\u9304\uFF08\u7121\u9650\uFF09"),T("p",{class:"muted"},"\u9EDE\u4E00\u4E0B\u5C31\u653E\u9032\u5FEB\u6377\u5217\u76EE\u524D\u9078\u7684\u90A3\u683C\u3002")),it=T("div",{class:"cat-grid"});Td(m).forEach(vt=>it.append(T("button",{class:"slot",title:m.name(vt),onclick:()=>{N.slots[c.sel]={id:vt,count:64},c.dirtyMeta=!0,Lt(),Vn(),wt(`${m.name(vt)} \u653E\u9032\u7B2C ${c.sel+1} \u683C`)}},T("img",{src:ne[vt],alt:""})))),ft.append(it),l.append(T("div",{class:"panel inv"},T("div",{class:"p-head"},T("h2",{},"\u80CC\u5305\uFF08\u5275\u9020\u6A21\u5F0F\uFF09"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Re},"\xD7")),T("div",{class:"inv-wrap"},T("div",{},T("p",{class:"muted"},"\u9EDE\u4E00\u683C\u3001\u518D\u9EDE\u53E6\u4E00\u683C\u5C31\u80FD\u4EA4\u63DB\u3002\u6700\u4E0B\u9762\u4E00\u6392\uFF1D\u5FEB\u6377\u5217\u3002"),x,w),ft)));return}let z=Ae(),$={needs:"\u8981\u7AD9\u5728\u5DE5\u4F5C\u53F0\u65C1\u908A",blueprint:"\u8981\u5148\u5728\u5546\u5E97\u8CB7\u85CD\u5716"};_.forEach(ft=>{let it=su(N,ft,z),vt=it.ok;ft.blueprint&&it.reason==="blueprint"&&!Object.keys(ft.in).some(Vt=>Vt!=="stick"&&On(N,Vt)>0)||C.append(T("div",{class:"rcp"+(vt?"":" no")},T("img",{src:ne[ft.out.id],alt:""}),T("div",{class:"rcp-t"},T("b",{},`${ft.name_zh} \xD7${ft.out.count}`),T("small",{},Object.keys(ft.in).map(Vt=>`${m.name(Vt)} ${On(N,Vt)}/${ft.in[Vt]}`).join("\u3001")+($[it.reason]?"\u3000\xB7 "+$[it.reason]:""))),T("button",{class:"btn small",onclick:()=>{let Vt=od(N,ft,y,Ae());Vt.ok?(wt(`\u505A\u597D\u4E86\uFF1A${ft.name_zh} \xD7${ft.out.count}`),c.dirtyMeta=!0,ye("craft:"+ft.out.id)):wt({full:"\u80CC\u5305\u6EFF\u4E86",needs:"\u8981\u7AD9\u5728\u5DE5\u4F5C\u53F0\u65C1\u908A",blueprint:"\u8981\u5148\u5728\u5546\u5E97\u8CB7\u85CD\u5716"}[Vt.reason]||"\u6750\u6599\u4E0D\u5920"),Vn(),Lt()}},"\u88FD\u4F5C")))}),l.append(T("div",{class:"panel inv"},T("div",{class:"p-head"},T("h2",{},"\u80CC\u5305"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Re},"\xD7")),T("div",{class:"inv-wrap"},T("div",{},T("p",{class:"muted"},"\u9EDE\u4E00\u683C\u3001\u518D\u9EDE\u53E6\u4E00\u683C\u5C31\u80FD\u4EA4\u63DB\u3002\u6700\u4E0B\u9762\u4E00\u6392\uFF1D\u5FEB\u6377\u5217\u3002\u4E0A\u9762\u662F\u76D4\u7532\uFF1A\u628A\u76D4\u7532\u9EDE\u5230\u5C0D\u7684\u683C\u5B50\u5C31\u7A7F\u4E0A\u3002"),De(Vn),x,w),C)))}let us=Bg(m);function ze(){let l=St.ov;l.innerHTML="",l.hidden=!1;let x=T("div",{class:"shop"}),M=$x(G,cr());us.filter(w=>!w.id.startsWith("portal_")||M&&w.id===M.block).forEach(w=>x.append(T("div",{class:"offer"+(w.locked?" locked":"")},T("img",{src:ne[w.id],alt:""}),T("div",{class:"of-t"},T("b",{},`${w.name_zh}${w.qty>1?" \xD7"+w.qty:""}`),T("small",{},w.locked?`\uFF08${w.locked}\uFF09`:`${w.price} \u91D1\u5E63${w.desc?"\u3000"+w.desc:""}`)),eo(A,w.id)?T("span",{class:"owned"},"\u5DF2\u64C1\u6709"):T("button",{class:"btn small",disabled:w.locked?!0:null,onclick:()=>Qe(w)},w.locked?"\u672A\u958B\u653E":"\u8CFC\u8CB7")))),l.append(T("div",{class:"panel"},T("div",{class:"p-head"},T("h2",{},"\u5546\u5E97\u3000",T("span",{class:"coin"}),` ${A.coins}`),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Re},"\xD7")),T("p",{class:"muted"},"\u91D1\u5E63\u600E\u9EBC\u4F86\uFF1F\u53BB\u300C\u7DF4\u7FD2\u77F3\u7891\u300D\u7B54\u82F1\u6587\u984C\uFF1A\u7B54\u5C0D 1 \u679A\u3001\u6253\u5B57\u984C 2 \u679A\u3002"),x))}function Qe(l){let x=Vg(A,N,l,y);x.ok?(ye("bought"),ye("buy:"+l.id),wt(l.blueprint?`\u62FF\u5230 ${l.name_zh}\uFF01\u53BB\u5DE5\u4F5C\u53F0\u505A\u505A\u770B`:`\u8CB7\u5230 ${l.name_zh} \xD7${l.qty}`),c.dirtyMeta=!0,lt(),Lt(),Ye()):wt({coins:"\u91D1\u5E63\u4E0D\u5920\uFF0C\u53BB\u77F3\u7891\u7B54\u984C\u5427\uFF01",full:"\u80CC\u5305\u6EFF\u4E86",locked:"\u9084\u6C92\u958B\u653E",owned:"\u5DF2\u7D93\u6709\u4E86"}[x.reason]||"\u8CB7\u4E0D\u4E86"),ze()}let Yn=null;function Be(){let l=St.ov,x=Y[Yn]||(Y[Yn]=$d());l.innerHTML="",l.hidden=!1;let M=x.jobs[0],w=T("div",{class:"shop"});Dt.forEach(z=>{let $=On(N,z.in);w.append(T("div",{class:"offer"+($?"":" locked")},T("img",{src:ne[z.in],alt:""}),T("div",{class:"of-t"},T("b",{},`${m.name(z.in)} \u2192 ${m.name(z.out)}`),T("small",{},`\u6709 ${$} \u500B \xB7 \u6BCF\u500B ${z.time} \u79D2`)),T("button",{class:"btn small",onclick:()=>{let ft=Zd(x,N,z,ce);ft.ok||wt(ft.reason==="fuel"?"\u8981\u653E\u7164\u70AD\u7576\u71C3\u6599":"\u6C92\u6709\u6750\u6599"),c.dirtyMeta=!0,Lt(),Be()}},"\u653E\u9032\u53BB")))});let C=Object.values(x.done).reduce((z,$)=>z+$,0);l.append(T("div",{class:"panel"},T("div",{class:"p-head"},T("h2",{},"\u7194\u7210"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Re},"\xD7")),T("p",{class:"muted"},`\u71C3\u6599\u9084\u80FD\u71D2 ${Math.max(0,x.fuel-x.jobs.length)} \u500B\uFF08\u80CC\u5305\u7164\u70AD ${On(N,"coal")}\uFF1B1 \u500B\u7164\u70AD\u71D2 ${ce} \u500B\uFF09`),T("div",{class:"furnace-st"},M?`\u6B63\u5728\u71D2\uFF1A${m.name(M.in)}\uFF08\u9084\u8981 ${Math.ceil(M.left)} \u79D2\uFF0C\u6392\u968A ${x.jobs.length} \u500B\uFF09`:"\u7210\u5B50\u7A7A\u8457"),T("div",{class:"row"},T("button",{class:"btn",disabled:C?null:!0,onclick:()=>{let z=Jd(x,N,y);z&&(wt(`\u62FF\u51FA ${z} \u500B`),ye("smelted",z)),c.dirtyMeta=!0,Lt(),Be()}},`\u62FF\u51FA\u4F86\uFF08${C}\uFF09`)),w))}let ai=null,Wi=(l,x)=>{try{return JSON.parse(localStorage.getItem(l)||"null")||x}catch{return x}},cr=()=>Yx(Wi("hw_portal_rewards",[]),Wi("hi_save",null),G),xy='<svg viewBox="0 0 64 64" width="72" height="72" aria-hidden="true"><path d="M20 30v-8a12 12 0 0 1 24 0v8h-6v-8a6 6 0 0 0-12 0v8z" fill="#26302A"/><polygon points="12,30 52,28 54,58 10,60" fill="#E0352B"/><polygon points="12,30 52,28 50,34 14,35" fill="rgba(0,0,0,.15)"/><circle cx="32" cy="44" r="4" fill="#EFEBDD"/><rect x="30" y="44" width="4" height="9" fill="#EFEBDD"/></svg>';function yy(){let l=G.find(C=>C.map===ai),x=St.ov;if(x.innerHTML="",x.hidden=!1,!l){Re();return}let M=Object.keys(l.reward.items).map(C=>`${m.name(C)} \xD7${l.reward.items[C]}`).join("\u3001"),w=ap(l.map,G,cr());if(!w.ok){x.append(T("div",{class:"panel start"},T("div",{class:"p-head"},T("h2",{},"\u50B3\u9001\u9580\u30FB"+l.name_zh),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Re},"\xD7")),T("div",{class:"padlock",html:xy}),T("p",{class:"big"},`\u5148\u6253\u5012 ${w.need.boss_zh} \u624D\u80FD\u9032\u5165`),T("p",{class:"muted"},`\u5F9E\u300C${w.need.name_zh}\u300D\u50B3\u9001\u9580\u9032\u53BB\uFF0C\u6253\u5012 ${w.need.boss_zh}\uFF0C\u9019\u500B\u50B3\u9001\u9580\u5C31\u6703\u6253\u958B\u3002`),T("div",{class:"row"},T("button",{class:"btn ghost",onclick:Re},"\u77E5\u9053\u4E86"))));return}x.append(T("div",{class:"panel start"},T("div",{class:"p-head"},T("h2",{},"\u50B3\u9001\u9580\u30FB"+l.name_zh),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Re},"\xD7")),T("p",{},`\u7A7F\u904E\u50B3\u9001\u9580\u5230\u52C7\u8005\u5CF6\u7684\u300C${l.name_zh}\u300D\u5192\u96AA\u3002\u6253\u5012\u90A3\u88E1\u7684 Boss\uFF0C\u56DE\u4F86\u53EF\u4EE5\u9818\uFF1A${l.reward.coins} \u91D1\u5E63\u3001${M}\u3002`),T("p",{class:"muted"},"\u4F60\u5728\u65B9\u584A\u4E16\u754C\u7684\u6771\u897F\u90FD\u6703\u81EA\u52D5\u5B58\u597D\u3002"),T("div",{class:"row"},T("button",{class:"btn big",onclick:async()=>{await Ye(),c.leaving=Wx(l.map),location.href=c.leaving}},"\u9032\u5165"),T("button",{class:"btn ghost",onclick:Re},"\u5148\u4E0D\u8981"))))}function Vu(){if(!t.portals)return 0;let l;try{l=JSON.parse(localStorage.getItem("hw_portal_rewards")||"[]")}catch{l=[]}let x=Xx(l,ot);for(let M of x){let w=qx(M,G,N,A,y);if(ot.push(M.id),!!w.ok){for(let C in w.leftovers)for(let z=0;z<w.leftovers[C];z++)xt(C,c.p.x,c.p.y+1,c.p.z);wt(`\u5F9E${w.name_zh}\u5E36\u56DE\u4F86\uFF1A${w.coins} \u91D1\u5E63\u3001${Object.keys(w.items).map(C=>m.name(C)+" \xD7"+w.items[C]).join("\u3001")}`)}}return x.length&&(lt(),Lt(),c.dirtyMeta=!0,Ye()),P(),x.length}let lo=null;function _y(l){lo=l,l.busy=!0,an("trade")}function Ua(){let l=lo,x=St.ov;if(!l)return Re();x.innerHTML="",x.hidden=!1;let M=l.role,w=Us(),C=T("div",{class:"shop"});M.prof.offers.forEach($=>{let ft=$.blueprint||$.give,it=!!$.blueprint,vt=it&&m.blueprints.find(ue=>ue.id===$.blueprint),Vt=it&&eo(A,$.blueprint);C.append(T("div",{class:"offer"},T("img",{src:ne[ft],alt:""}),T("div",{class:"of-t"},T("b",{},it?vt.name_zh:`${m.name(ft)}${$.count>1?" \xD7"+$.count:""}`),T("small",{},`${$.price} \u91D1\u5E63${it?"\u3000"+(vt.desc||""):""}`)),Vt?T("span",{class:"owned"},"\u5DF2\u64C1\u6709"):T("button",{class:"btn small",onclick:()=>{let ue=wx(A,N,$,y);ue.ok?($e("trade"),ye("traded"),ye("bought"),wt(it?`\u62FF\u5230 ${vt.name_zh}\uFF01`:`\u8CB7\u5230 ${m.name(ft)} \xD7${$.count}`),c.dirtyMeta=!0,lt(),Lt(),Ye()):wt({coins:"\u91D1\u5E63\u4E0D\u5920\uFF0C\u53BB\u77F3\u7891\u7B54\u984C\u6216\u63A5\u82F1\u6587\u59D4\u8A17\u5427\uFF01",full:"\u80CC\u5305\u6EFF\u4E86",owned:"\u5DF2\u7D93\u6709\u4E86"}[ue.reason]||"\u8CB7\u4E0D\u4E86"),Ua()}},"\u8CFC\u8CB7")))});let z=T("div",{class:"quests"});M.quests.forEach($=>{let ft=Ad(Q,$,w),it=Object.keys($.reward.items||{}).map(vt=>`${m.name(vt)} \xD7${$.reward.items[vt]}`).join("\u3001");z.append(T("div",{class:"offer quest"+(ft?" locked":"")},T("div",{class:"of-t"},T("b",{},"\u82F1\u6587\u59D4\u8A17\uFF1A"+$.title_zh),T("small",{},`${$.desc}\uFF0C\u7B54\u5C0D ${$.need} \u984C \u2192 ${$.reward.coins} \u91D1\u5E63\u3001${it}`)),ft?T("span",{class:"owned"},"\u4ECA\u5929\u5B8C\u6210\u4E86"):T("button",{class:"btn small",onclick:()=>{c.overlay="quest",Mx(St.ov,{quest:$,onDone:vt=>{if(c.overlay="trade",vt>=0){let Vt=Ax(Q,$,vt,w,A,N,y);if(Vt.ok){for(let ue in Vt.leftovers)for(let he=0;he<Vt.leftovers[ue];he++)xt(ue,c.p.x,c.p.y+1,c.p.z);wt(`\u59D4\u8A17\u5B8C\u6210\uFF01 +${Vt.coins} \u91D1\u5E63\u3001${it}`),lt(),Lt(),c.dirtyMeta=!0,Ye(),c.stats.quests=(c.stats.quests||0)+1,ye("quests")}else wt(`\u7B54\u5C0D ${vt} \u984C\uFF0C\u8981 ${$.need} \u984C\u624D\u7B97\u5B8C\u6210\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01`)}Ua()}})}},"\u63A5\u59D4\u8A17")))}),x.append(T("div",{class:"panel"},T("div",{class:"p-head"},T("h2",{},`\u6751\u6C11\u30FB${M.prof.name_zh}\u3000`,T("span",{class:"coin"}),` ${A.coins}`),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Re},"\xD7")),T("h3",{},"\u4EA4\u6613"),C,T("h3",{},"\u82F1\u6587\u59D4\u8A17"),T("p",{class:"muted"},"\u6BCF\u500B\u59D4\u8A17\u6BCF\u5929\u53EF\u4EE5\u9818\u4E00\u6B21\u734E\u3002"),z,T("h3",{},"\u5EFA\u7BC9\u59D4\u8A17\uFF08\u770B\u82F1\u6587\u84CB\u6771\u897F\uFF09"),vy(l,w)))}function vy(l,x){let M=T("div",{class:"quests"}),w=Q.build,C=v.perDay,z=I.stats.builds||0,$=Eu(Q,x),ft=vt=>Object.keys(vt.items||{}).map(Vt=>`${m.name(Vt)} \xD7${vt.items[Vt]}`).join("\u3001");if(M.append(T("p",{class:"muted"},`\u5148\u8B80\u82F1\u6587\uFF0C\u770B\u4E0D\u61C2\u518D\u6309\u5DE6\u4E0A\u89D2\u7684\u300C\u4E2D\u6587\u63D0\u793A\u300D\u3002\u4E00\u5929\u6700\u591A\u5B8C\u6210 ${C} \u500B\uFF08\u4ECA\u5929 ${$}/${C}\uFF09\u3002`)),w){let vt=v.builds.find(Vt=>Vt.id===w.id);M.append(T("div",{class:"offer quest"},T("div",{class:"of-t"},T("b",{class:"en"},vt?vt.en:""),T("small",{},"\u6B63\u5728\u505A\u9019\u500B\u59D4\u8A17\uFF1A\u5728\u7D05\u8272\u6846\u6846\u88E1\u84CB\u597D\uFF0C\u6309\u5DE6\u4E0A\u89D2\u7684\u300C\u5B8C\u6210\u300D")),T("button",{class:"btn small ghost",onclick:()=>{Xy(),Ua()}},"\u653E\u68C4")))}else $>=C?M.append(T("p",{},`\u4ECA\u5929\u5DF2\u7D93\u5B8C\u6210 ${C} \u500B\u5EFA\u7BC9\u59D4\u8A17\u4E86\uFF0C\u660E\u5929\u518D\u4F86\uFF01`)):Mp(v,l.village,l.vi|0,x,z,kn,(vt=>Vt=>vt("hwbuild:"+Vt.id))(fu())).forEach(vt=>M.append(T("div",{class:"offer quest"},T("div",{class:"of-t"},T("b",{class:"en"},vt.en),T("small",{},`${"\u2605".repeat(vt.lv)}\u3000\u84CB\u597D \u2192 ${vt.coins} \u91D1\u5E63\u3001${ft(vt)}`)),T("button",{class:"btn small",onclick:()=>am(vt)},"\u63A5\u59D4\u8A17"))));let it=[2,3].find(vt=>!Au(v,vt,z));return it&&M.append(T("p",{class:"muted"},`\u518D\u5B8C\u6210 ${v.unlock["lv"+it]-z} \u500B\u5EFA\u7BC9\u59D4\u8A17\uFF0C\u6703\u51FA\u73FE\u66F4\u96E3\u7684\uFF08${"\u2605".repeat(it)}\uFF09\u3002`)),M}function Fp(){let l=St.ov;l.innerHTML="",l.hidden=!1;let x=T("b",{},gt.rd),M=T("input",{type:"range",min:2,max:6,step:1,value:gt.rd,oninput:w=>{x.textContent=w.target.value},onchange:w=>{let C=+w.target.value;gt.setRenderDistance(C),pt.far=C*16+40,pt.updateProjectionMatrix(),ri("hw_rd",C)}});l.append(T("div",{class:"panel"},T("div",{class:"p-head"},T("h2",{},"\u8A2D\u5B9A"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Re},"\xD7")),T("label",{class:"set"},"\u8996\u91CE\u8DDD\u96E2\uFF08\u5340\u584A\uFF09",x,M),T("label",{class:"set"},"\u756B\u8CEA",T("select",{onchange:w=>{ri("hw_gfx",w.target.value),Z()}},[["low","\u7701\u96FB\uFF08iPad \u6BD4\u8F03\u9806\uFF09"],["med","\u4E00\u822C"],["high","\u6E05\u695A"]].map(([w,C])=>T("option",{value:w,selected:_n("hw_gfx","high")===w?!0:null},C)))),T("label",{class:"set"},"\u6309\u9215\u5927\u5C0F",T("select",{onchange:w=>{ri("hw_btn",w.target.value),Z()}},[["s","\u5C0F"],["m","\u4E2D"],["l","\u5927"]].map(([w,C])=>T("option",{value:w,selected:_n("hw_btn","m")===w?!0:null},C)))),T("label",{class:"set"},"\u5DE6\u624B\u6A21\u5F0F\uFF08\u6416\u687F\u5728\u53F3\u908A\uFF09",T("input",{type:"checkbox",checked:_n("hw_lefty","off")==="on"?!0:null,onchange:w=>{ri("hw_lefty",w.target.checked?"on":"off"),Z()}})),T("label",{class:"set"},"\u4E0A\u4E0B\u8996\u89D2\u53CD\u8F49",T("input",{type:"checkbox",checked:_n("hw_invert","off")==="on"?!0:null,onchange:w=>{ri("hw_invert",w.target.checked?"on":"off"),Z()}})),T("label",{class:"set"},"\u97F3\u6A02",T("input",{type:"range",min:0,max:1,step:.05,value:window.HIAudio?HIAudio.get().music:.35,oninput:w=>xu({music:+w.target.value,muted:!1})})),T("label",{class:"set"},"\u97F3\u6548",T("input",{type:"range",min:0,max:1,step:.05,value:window.HIAudio?HIAudio.get().sfx:.7,oninput:w=>{xu({sfx:+w.target.value,muted:!1}),$e("place","wood")}})),t.creative?T("label",{class:"set"},"\u5929\u6C23\uFF08\u4E0B\u96E8\u3001\u4E0B\u96EA\uFF09",T("input",{type:"checkbox",checked:_n("hw_weather","on")!=="off"?!0:null,onchange:w=>ri("hw_weather",w.target.checked?"on":"off")})):null,T("p",{class:"muted"},"iPad \u5EFA\u8B70 3\uFF1B\u5361\u5361\u7684\u5C31\u8ABF\u5C0F\u3002"),T("div",{class:"row"},T("button",{class:"btn ghost",onclick:My},"\u532F\u51FA\u4E16\u754C\uFF08\u5099\u4EFD\u6A94\uFF09"),T("label",{class:"btn ghost"},"\u532F\u5165\u4E16\u754C",T("input",{type:"file",accept:".json,application/json",hidden:!0,onchange:w=>{w.target.files[0]&&Sy(w.target.files[0])}}))),T("div",{class:"row"},T("button",{class:"btn ghost",onclick:wy},"\u91CD\u7F6E\u4E16\u754C"),t.creative?T("button",{class:"btn",onclick:()=>Hu("survival")},"\u56DE\u5230\u751F\u5B58\u6A21\u5F0F"):T("button",{class:"btn",onclick:by},"\u5275\u9020\u6A21\u5F0F\uFF08\u5BB6\u9577\u5BC6\u78BC\uFF09")),T("div",{class:"row"},T("button",{class:"btn ghost",onclick:Bu},`\u6BCF\u65E5\u5B78\u7FD2\u76EE\u6A19\uFF1A${Gi()} \u984C\uFF08\u5BB6\u9577\uFF09`)),T("div",{id:"pinbox"}),T("div",{class:"row"},T("button",{class:"btn ghost",onclick:()=>{cd(O),c.dirtyMeta=!0,Re(),oh(!0)}},"\u91CD\u65B0\u770B\u65B0\u624B\u6559\u5B78")),T("p",{class:"muted"},"\u91CD\u7F6E\u4E16\u754C\u6703\u6E05\u6389\u84CB\u597D\u7684\u65B9\u584A\u3001\u80CC\u5305\u548C\u4F4D\u7F6E\uFF1B\u91D1\u5E63\uFF08\u7B54\u984C\u8CFA\u7684\uFF09\u6703\u4FDD\u7559\u3002"),T("p",{},T("a",{class:"home-link",href:"../../#s/game",onclick:()=>{Ye()}},"\u2190 \u56DE\u5C0F\u670B\u53CB\u5B78\u7FD2\u7AD9")),T("p",{class:"muted small"},"\u91D1\u5E63\u4F86\u6E90\uFF1A"+(X.source==="member"?"\u5B78\u7FD2\u7AD9\u5B78\u7FD2\u5E63":"\u9019\u53F0\u88DD\u7F6E\u7684\u9322\u5305")+"\u3000\u7248\u672C "+Nu)))}async function Hu(l){await Ye(),ri("hw_mode",l),c.resetting=!0,location.reload()}function by(){let l=document.getElementById("pinbox"),x=window.KSParentPin;if(l.innerHTML="",!x||!x.isSet()){l.append(T("div",{class:"pin-ask"},T("p",{},"\u5275\u9020\u6A21\u5F0F\u8981\u5BB6\u9577\u540C\u610F\u3002\u8ACB\u7238\u7238\u5ABD\u5ABD\u5148\u5230\u5B78\u7FD2\u7AD9\u7684\u300C\u5BB6\u9577\u300D\u9801\u8A2D\u5B9A\u5BB6\u9577\u5BC6\u78BC\u3002"),T("a",{class:"btn ghost",href:"../../#parent"},"\u524D\u5F80\u5BB6\u9577\u9801")));return}let M=T("input",{class:"typein",type:"password",inputmode:"numeric",pattern:"[0-9]*",maxlength:"6",autocomplete:"off",placeholder:"\u5BB6\u9577\u5BC6\u78BC","aria-label":"\u5BB6\u9577\u5BC6\u78BC"}),w=()=>{let C=Tx(x,M.value.trim());C.ok?Hu("creative"):(wt(C.reason==="wrong"?"\u5BC6\u78BC\u4E0D\u5C0D":"\u9084\u6C92\u8A2D\u5B9A\u5BB6\u9577\u5BC6\u78BC"),M.value="")};M.addEventListener("keydown",C=>{C.stopPropagation(),C.key==="Enter"&&w()}),l.append(T("div",{class:"pin-ask"},T("p",{},"\u8ACB\u7238\u7238\u5ABD\u5ABD\u8F38\u5165\u5BB6\u9577\u5BC6\u78BC\uFF1A\u5275\u9020\u6A21\u5F0F\u662F\u53E6\u4E00\u500B\u4E16\u754C\uFF0C\u65B9\u584A\u7121\u9650\u3001\u4E0D\u80FD\u8CFA\u91D1\u5E63\u3002"),T("div",{class:"typerow"},M,T("button",{class:"btn",onclick:w},"\u78BA\u5B9A")))),setTimeout(()=>M.focus(),50)}async function kp(){await Ye(!0);let l={};for(let x=0;x<localStorage.length;x++){let M=localStorage.key(x);/^hw_/.test(M)&&M!=="hw_mode"&&(l[M]=localStorage.getItem(M))}return{app:"hero-world",v:1,mode:n,at:new Date().toISOString(),db:await _d(""),ls:l}}async function My(){try{let l=new Blob([JSON.stringify(await kp())],{type:"application/json"}),x=T("a",{href:URL.createObjectURL(l),download:"\u65B9\u584A\u4E16\u754C\u5099\u4EFD_"+Us()+".json"});document.body.append(x),x.click(),setTimeout(()=>{URL.revokeObjectURL(x.href),x.remove()},1500),wt("\u5099\u4EFD\u6A94\u4E0B\u8F09\u597D\u4E86\uFF0C\u597D\u597D\u6536\u8457")}catch(l){wt("\u532F\u51FA\u5931\u6557\uFF1A"+l.message)}}async function Sy(l){try{let x=JSON.parse(await l.text());if(!x||x.app!=="hero-world"||!x.db||typeof x.db!="object")throw new Error("\u9019\u4E0D\u662F\u65B9\u584A\u4E16\u754C\u7684\u5099\u4EFD\u6A94");if(!confirm("\u532F\u5165\u6703\u628A\u73FE\u5728\u9019\u500B\u4E16\u754C\u63DB\u6210\u5099\u4EFD\u88E1\u7684\u4E16\u754C\uFF08\u91D1\u5E63\u4E5F\u6703\u63DB\u6210\u5099\u4EFD\u7684\uFF09\uFF0C\u78BA\u5B9A\u55CE\uFF1F"))return;c.resetting=!0,await vd([]),await lu(x.db);for(let M in x.ls||{})/^hw_/.test(M)&&M!=="hw_mode"&&ri(M,x.ls[M]);location.reload()}catch(x){c.resetting=!1,wt("\u532F\u5165\u5931\u6557\uFF1A"+(x&&x.name==="QuotaExceededError"?"\u5132\u5B58\u7A7A\u9593\u4E0D\u5920":x.message))}}async function wy(){if(confirm("\u78BA\u5B9A\u8981\u91CD\u7F6E\u4E16\u754C\u55CE\uFF1F\u84CB\u597D\u7684\u6771\u897F\u6703\u5168\u90E8\u6D88\u5931\uFF08\u91D1\u5E63\u4FDD\u7559\uFF09\u3002")){c.resetting=!0,ri("hw_dim","overworld");try{await vd(["hw_coins"])}catch(l){console.warn(l)}location.reload()}}function an(l){document.pointerLockElement&&document.exitPointerLock(),c.overlay=l,Hn(),ye("open:"+l,1),l==="inv"?(se=-1,Ee=null,Vn()):l==="shop"?ze():l==="set"?Fp():l==="furnace"?Be():l==="portal"?yy():l==="trade"?Ua():l==="chest"?(Ee=null,Ln()):l==="map"?sh():l==="ach"?$y():l==="quests"?i_():l==="book"?(xo=null,yo()):l==="petname"?Oy():l==="quiz"&&bx(St.ov,{onAnswer:()=>ye("stele_answers"),onReward:x=>{Bn(A,x),lt(),c.dirtyMeta=!0,Ye()},onClose:()=>{c.overlay=null}})}function Re(){if(_t.panel){try{_t.ws=_t.panel.program().ws||_t.ws}catch{}_t.panel.dispose(),_t.panel=null,_t.ex=null}if(c.overlay==="book")try{speechSynthesis.cancel()}catch{}St.ov.hidden=!0,St.ov.innerHTML="",c.overlay=null,lo&&(lo.busy=!1,lo=null)}let Op=()=>{St.btnSnd.textContent=Aa()?"\u{1F507}":"\u{1F50A}"};St.btnSnd.onclick=()=>{mu(),Od(),Op()},["pointerdown","keydown"].forEach(l=>addEventListener(l,()=>mu(),{capture:!0,once:!0})),Op(),St.btnInv.onclick=()=>c.overlay==="inv"?Re():an("inv"),St.btnShop.onclick=()=>c.overlay==="shop"?Re():an("shop"),St.btnSet.onclick=()=>c.overlay==="set"?Re():an("set"),St.btnView.onclick=()=>zp(),St.bRide.onclick=()=>mo(),St.bMap.onclick=()=>c.overlay==="map"?Re():an("map"),St.restOk.onclick=()=>{St.rest.hidden=!0},St.bQuest.onclick=()=>c.overlay==="quests"?Re():an("quests"),St.bAch.onclick=()=>c.overlay==="ach"?Re():an("ach");function zp(){c.view=c.view==="fp"?"tp":"fp",wt(c.view==="fp"?"\u7B2C\u4E00\u4EBA\u7A31":"\u7B2C\u4E09\u4EBA\u7A31")}function Bp(){c.ride||(c.fly=!c.fly,c.v.y=0,St.root.classList.toggle("flying",c.fly),wt(c.fly?"\u98DB\u884C\uFF1A\u958B\uFF08\u8DF3\uFF1D\u4E0A\u5347\u3001\u4E0B\uFF1D\u4E0B\u964D\uFF09":"\u98DB\u884C\uFF1A\u95DC"))}let Ai=new nt;function Fa(){let l=Math.cos(c.pitch);return{x:-Math.sin(c.yaw)*l,y:Math.sin(c.pitch),z:-Math.cos(c.yaw)*l}}let co=()=>({x:c.p.x,y:c.p.y+1.62+c.eyeOff+(c.ride?py[c.ride.kind]:0),z:c.p.z}),Vp=l=>l&&!m.flat.liquid[l],Gu=l=>m.flat.boxes[l]||(m.flat.shape[l]===4?my:m.flat.shape[l]===8?gy:null),Bs=m.get("scaffold")?m.num("scaffold"):-1,Hp=l=>{let x=Math.floor(l.x),M=Math.floor(l.y),w=Math.floor(l.z);return m.flat.climb[gt.get(x,M,w)]===2?(C,z,$)=>C===x&&z===M&&$===w?0:gt.get(C,z,$):qn};function Gp(l){if(l.n!==Bs||l.face[1]===-1)return null;let x=l.y;for(;x<l.y+16&&gt.get(l.x,x+1,l.z)===Bs;)x++;let M=gt.get(l.x,x+1,l.z);return x+1<64&&(!M||m.flat.liquid[M])?{x:l.x,y:x+1,z:l.z}:null}function $n(l,x,M){if(l==="screen"){Ai.set(x/innerWidth*2-1,-(M/innerHeight)*2+1,.5).unproject(pt).sub(pt.position).normalize();let $=pt.position,ft=c.view==="tp"?$.distanceTo(new nt(c.p.x,c.p.y+1.62,c.p.z)):0,it={x:$.x,y:$.y,z:$.z},vt={x:Ai.x,y:Ai.y,z:Ai.z};c.lastRay={o:it,d:vt};let Vt=Kr(it,vt,Uu+1+ft,Hp(it),Vp,Gu);return Vt&&(Vt.at={x:it.x+vt.x*Vt.dist,y:it.y+vt.y*Vt.dist,z:it.z+vt.z*Vt.dist}),Vt}let w=co(),C=Fa();c.lastRay={o:w,d:C};let z=Kr(w,C,Uu,Hp(w),Vp,Gu);return z&&(z.at={x:w.x+C.x*z.dist,y:w.y+C.y*z.dist,z:w.z+C.z*z.dist}),z}function Hn(){c.mining.active=!1,c.mining.k="",c.mining.t=0,V.visible=!1}function Ay(l,x,M){$e("door");let w=m.get(gt.get(l,x,M)),C=m.get(w.openAs||w.closeAs);if(!C)return;let z=ft=>{let it=m.get(ft);return it&&it.interact==="door"},$=x;for(;z(gt.get(l,$-1,M));)$--;for(let ft=$;z(gt.get(l,ft,M));ft++)gt.set(l,ft,M,C.n);c.dirtyMeta=!0}let Wp=()=>{let l=N.slots[c.sel];return l?m.toolOf(l.id):null};function Ey(l){let x=l.n,M=t.creative?{time:t.breakTime,harvest:!1,usesTool:!1,creative:!0}:io(m.get(x),Wp());if(!gt.set(l.x,l.y,l.z,0))return;et.sendBlock(l.x,l.y,l.z,0);let w=l.x+","+l.y+","+l.z,C=m.get(x);if(ut[w]){if(t.drops){for(let it of ut[w].slots)if(it)for(let vt=0;vt<it.count;vt++)xt(it.id,l.x+.5,l.y+.4,l.z+.5)}delete ut[w]}if(C&&C.crop){if(delete Tt[w],t.drops)for(let it of Id(C.stage|0))for(let vt=0;vt<it.n;vt++)xt(it.id,l.x+.5,l.y+.3,l.z+.5);c.stats.harvested=(c.stats.harvested||0)+(C.stage===3?1:0),C.stage===3&&ye("harvested"),c.dirtyMeta=!0;return}let z=M.harvest?m.dropOf(x):null;if(z&&xt(z,l.x+.5,l.y+.4,l.z+.5),t.drops&&C.pattern==="leaves"&&Math.random()<(f.appleChance||.1)?xt("apple",l.x+.5,l.y+.4,l.z+.5):!M.harvest&&!M.creative&&wt(`${m.name(x)}\u8981\u7528\u66F4\u597D\u7684\u5DE5\u5177\u6316\uFF0C\u624D\u6703\u6389\u6771\u897F`),C.id==="bamboo"||C.id==="scaffold")for(let it=l.y+1;gt.get(l.x,it,l.z)===x;it++)gt.set(l.x,it,l.z,0),t.drops&&xt(C.id,l.x+.5,it+.4,l.z+.5);let $=gt.get(l.x,l.y+1,l.z);if(m.flat.plant[$]){delete Tt[l.x+","+(l.y+1)+","+l.z],gt.set(l.x,l.y+1,l.z,0);let it=t.drops&&m.dropOf($);it&&xt(it,l.x+.5,l.y+1.3,l.z+.5)}if(m.get(x).interact==="door")for(let it of[-1,1]){let vt=gt.get(l.x,l.y+it,l.z);m.get(vt)&&m.get(vt).interact==="door"&&gt.set(l.x,l.y+it,l.z,0)}let ft=l.x+","+l.y+","+l.z;if(c.bed&&c.bed.x===l.x&&c.bed.y===l.y&&c.bed.z===l.z&&(c.bed=null,wt("\u5E8A\u62C6\u6389\u4E86\uFF0C\u91CD\u751F\u9EDE\u6539\u56DE\u51FA\u751F\u9EDE")),Y[ft]){let it=Kd(Y[ft]);for(let vt in it)for(let Vt=0;Vt<it[vt];Vt++)xt(vt,l.x+.5,l.y+.4,l.z+.5);delete Y[ft]}if(M.usesTool){let it=zs(N,c.sel,m);it.broke&&wt(`\u4F60\u7684${m.name(it.id)}\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01`),Lt()}c.dirtyMeta=!0,c.stats.mined++,$e("break",Os(C)),ye("mined"),ye("mine:"+(C.pattern==="log"?"wood":C.id))}function ur(l){let x=N.slots[c.sel],M=x&&m.get(x.id);if(M&&M.food)return t.damage?(Nd(yt,M.food,20)?($e("eat"),zn(N,c.sel,1),rt(),Lt(),c.dirtyMeta=!0,wt(`\u5403\u4E86${M.name_zh}\uFF0C\u597D\u98FD\uFF01`),c.stats.ate=(c.stats.ate||0)+1):wt("\u73FE\u5728\u4E0D\u9913"),!0):(wt("\u5275\u9020\u6A21\u5F0F\u4E0D\u6703\u9913"),!0);if(M&&M.id==="shadow_flint"){if(!t.portals)return wt("\u5275\u9020\u6A21\u5F0F\u4E0D\u80FD\u958B\u6697\u5F71\u50B3\u9001\u9580"),!0;let Ft=m.num("dark_crystal"),ae=l&&l.n===Ft?nd((ke,pn,Mn)=>gt.get(ke,pn,Mn),l.x,l.y,l.z,Ft):null;if(!ae)return wt("\u5148\u7528 10 \u500B\u6697\u6676\u6392\u4E00\u500B\u6846\uFF08\u88E1\u9762\u7A7A 2 \u683C\u5BEC\u30013 \u683C\u9AD8\uFF09\uFF0C\u518D\u5C0D\u8457\u6846\u9EDE\u706B\u7A2E"),!1;let Fe=m.num("shadow_portal");for(let ke of ae)gt.set(ke[0],ke[1],ke[2],Fe);return ye("portal_lit"),zn(N,c.sel,1),Lt(),c.dirtyMeta=!0,wt(e==="shadow"?"\u50B3\u9001\u9580\u4EAE\u4E86\uFF01\u8D70\u9032\u53BB\u5C31\u80FD\u56DE\u5BB6":"\u6697\u5F71\u50B3\u9001\u9580\u4EAE\u4E86\uFF01\u8D70\u9032\u53BB\u5C31\u80FD\u5230\u6697\u5F71\u754C"),!0}if(M&&M.id==="fishing_rod")return c.fish?Vy():By(),!0;if(M&&M.id==="bow")return eh(),!0;if(M&&M.id==="book")return an("book"),!0;if(M&&M.id==="robot")return qp(l),!0;if(M&&M.place==="boat"){if(c.ride)return wt("\u5148\u4E0B\u4F86\u518D\u653E"),!0;let Ft=c.lastRay,ae=Ft&&Kr(Ft.o,Ft.d,Uu+1,qn,ke=>m.flat.liquid[ke]||m.flat.solid[ke]);if(!ae||!m.flat.liquid[ae.n]||gt.get(ae.x,ae.y+1,ae.z))return wt("\u8239\u8981\u653E\u5728\u6C34\u9762\u4E0A"),!1;c.p={x:ae.x+.5,y:ae.y+1-.15,z:ae.z+.5};let Fe=Wu("boat",c.p,c.yaw,{y:ae.y+1});return t.consume&&zn(N,c.sel,1),Lt(),po("boat",{y:ae.y+1,veh:Fe}),!0}if(M&&M.place==="minecart"){if(c.ride)return wt("\u5148\u4E0B\u4F86\u518D\u653E"),!0;let Ft=l&&m.get(l.n);if(!Ft||!Ft.rail)return wt("\u7926\u8ECA\u8981\u653E\u5728\u9435\u8ECC\u4E0A"),!1;let ae=qf(Ft.rail,l.x,l.y,l.z,-Math.sin(c.yaw),-Math.cos(c.yaw),pn=>!!da(ls,l.x,l.y,l.z,pn,Ft.rail)),Fe=tu(ae),ke=Wu("minecart",{x:Fe.x,y:Fe.y+.05,z:Fe.z},Fe.yaw,{st:ae});return t.consume&&zn(N,c.sel,1),Lt(),po("minecart",{st:ae,veh:ke}),!0}if(!l)return!1;let w=m.get(l.n);if(w&&w.interact==="chest"){if($e("chest"),We=l.x+","+l.y+","+l.z,w.id==="loot_chest"&&!ut[We]){let Ft=L.ruins&&L.ruins.at(l.x,l.z);ut[We]=yg(ga,(u.loot||{})[Ft?Ft.kind:"forest_ruins"],xg(l.x,l.y,l.z),y),ye("loot"),wt("\u627E\u5230\u907A\u8DE1\u7684\u5BF6\u7BB1\u4E86\uFF01"),c.dirtyMeta=!0}return an("chest"),!0}let C=M&&m.toolOf(x.id);if(C&&C.type==="hoe"&&Cd(w.id,!gt.get(l.x,l.y+1,l.z)||m.flat.plant[gt.get(l.x,l.y+1,l.z)])){if(gt.set(l.x,l.y+1,l.z,0),gt.set(l.x,l.y,l.z,m.num("farmland")),t.consume){let Ft=zs(N,c.sel,m);Ft.broke&&wt(`\u4F60\u7684${m.name(Ft.id)}\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01`)}return Lt(),c.dirtyMeta=!0,!0}if(M&&M.place==="crop")return w.id!=="farmland"||l.face[1]!==1||gt.get(l.x,l.y+1,l.z)?(wt("\u7A2E\u5B50\u8981\u7A2E\u5728\u8015\u5730\u4E0A\uFF08\u5148\u7528\u92E4\u982D\u92E4\u5730\uFF09"),!1):(gt.set(l.x,l.y+1,l.z,m.num("wheat_0")),Tt[l.x+","+(l.y+1)+","+l.z]={t:Date.now(),wet:Pd(qn,Ft=>m.flat.liquid[Ft]===1,l.x,l.y,l.z)},t.consume&&zn(N,c.sel,1),Lt(),c.dirtyMeta=!0,c.stats.planted=(c.stats.planted||0)+1,!0);let z=m.get(l.n);if(z&&z.interact==="riddle")return t_(l),!0;if(z&&z.interact==="quiz")return t.coins?(an("quiz"),!0):(wt("\u5275\u9020\u6A21\u5F0F\u4E0D\u80FD\u8CFA\u91D1\u5E63\uFF0C\u56DE\u751F\u5B58\u6A21\u5F0F\u518D\u4F86\u7B54\u984C\u5427"),!0);let $=N.slots[c.sel]&&m.get(N.slots[c.sel].id).placeable;if(z&&z.interact==="door")return Ay(l.x,l.y,l.z),!0;if(z&&z.interact==="portal"&&!$&&!t.portals)return wt("\u5275\u9020\u6A21\u5F0F\u4E0D\u80FD\u9032\u50B3\u9001\u9580"),!0;if(z&&z.interact==="portal"&&!$)return ai=z.portal,an("portal"),!0;if(z&&z.interact==="bed"&&!$&&e==="shadow")return wt("\u6697\u5F71\u754C\u7761\u4E0D\u8457\uFF0C\u5E8A\u53EA\u80FD\u5728\u539F\u672C\u7684\u4E16\u754C\u8A2D\u91CD\u751F\u9EDE"),!0;if(z&&z.interact==="bed"&&!$)return c.bed={x:l.x,y:l.y,z:l.z},c.dirtyMeta=!0,ye("bed"),wt("\u91CD\u751F\u9EDE\u8A2D\u597D\u4E86\uFF1A\u6688\u5012\u6703\u56DE\u5230\u9019\u5F35\u5E8A"),!0;if(z&&z.interact==="craft"&&!$)return an("inv"),!0;if(z&&z.interact==="furnace"&&!$)return Yn=l.x+","+l.y+","+l.z,an("furnace"),!0;let ft=N.slots[c.sel];if(!ft)return wt("\u5FEB\u6377\u5217\u9019\u683C\u662F\u7A7A\u7684"),!1;let it=m.get(ft.id);if(!it||!it.placeable)return wt(`${m.name(ft.id)} \u4E0D\u80FD\u653E`),!1;if(it.id==="scaffold"&&l.n===Bs&&l.face[1]!==-1){let Ft=Gp(l);return!Ft||!gt.set(Ft.x,Ft.y,Ft.z,Bs)?(wt("\u9019\u6839\u9DF9\u67B6\u4E0A\u9762\u653E\u4E0D\u4E0B\u4E86"),!1):(et.sendBlock(Ft.x,Ft.y,Ft.z,Bs),$e("place","wood"),t.consume&&zn(N,c.sel,1),c.dirtyMeta=!0,Lt(),c.stats.placed++,lr(Ft.x,Ft.y,Ft.z,it.id),!0)}if(it.place==="slab"&&it.fullAs&&l.n===it.n&&l.face[1]===1&&gt.set(l.x,l.y,l.z,m.num(it.fullAs)))return t.consume&&zn(N,c.sel,1),Lt(),c.stats.placed++,c.dirtyMeta=!0,!0;let vt=m.flat.plant[l.n]&&!m.flat.plant[it.n],Vt=vt?l.x:l.x+l.face[0],ue=vt?l.y:l.y+l.face[1],he=vt?l.z:l.z+l.face[2];if(ue<0||ue>=64)return!1;let _e=gt.get(Vt,ue,he);if(_e&&!m.flat.liquid[_e]&&!(vt&&m.flat.plant[_e]))return!1;let Pe=.6/2;if(it.solid&&Vt+1>c.p.x-Pe&&Vt<c.p.x+Pe&&he+1>c.p.z-Pe&&he<c.p.z+Pe&&ue+1>c.p.y&&ue<c.p.y+1.8)return!1;if(m.flat.plant[it.n]&&!m.flat.solid[gt.get(Vt,ue-1,he)])return wt(`${it.name_zh}\u8981\u7A2E\u5728\u5730\u4E0A`),!1;let tn=it.n;if(it.place==="slab"){let Ft=l.at?l.at.y-Math.floor(l.at.y):0;(l.face[1]===-1||l.face[1]===0&&Ft>.5)&&m.get(it.id+"_top")&&(tn=m.num(it.id+"_top"))}else if(it.place==="stairs"){let Ft=-Math.sin(c.yaw),ae=-Math.cos(c.yaw),Fe=Math.abs(Ft)>Math.abs(ae)?Ft>0?1:3:ae>0?2:0,ke=m.get(it.id+["","_e","_s","_w"][Fe]);ke&&(tn=ke.n)}let fe=null;if(it.place==="rail"){if(!m.flat.solid[gt.get(Vt,ue-1,he)])return wt("\u9435\u8ECC\u8981\u653E\u5728\u5730\u4E0A"),!1;let Ft=-Math.sin(c.yaw),ae=-Math.cos(c.yaw),Fe=Qc(ls,Vt,ue,he,!!it.powered,Math.abs(Ft)>Math.abs(ae)?"e":"n");tn=m.num(fa(!!it.powered,Fe.shape)),fe=Fe.updates}if(!gt.set(Vt,ue,he,tn))return!1;if(et.sendBlock(Vt,ue,he,tn),fe)for(let[Ft,ae,Fe,ke]of fe){let pn=ls(Ft,ae,Fe);pn&&gt.set(Ft,ae,Fe,m.num(fa(pn.powered,ke)))}return $e("place",Os(it)),it.interact==="door"&&!gt.get(Vt,ue+1,he)&&gt.set(Vt,ue+1,he,it.n),t.consume&&zn(N,c.sel,1),c.dirtyMeta=!0,Lt(),c.stats.placed++,lr(Vt,ue,he,it.id),!0}let uo={},hr=l=>uo[l]||(uo[l]=(()=>{let x=new yn({color:l});return x.userData.base=new me(l),x})());function Ty(l){let x=new sn,M=(w,C,z,$,ft,it,vt)=>{let Vt=new Ue(new Xe(w,C,z),hr($));Vt.position.set(ft,it,vt),x.add(Vt)};if(l==="boat"){M(.9,.08,1.5,"#8C6640",0,.04,0);for(let w of[-1,1])M(.08,.3,1.5,"#A97E4E",w*.45,.19,0),M(.9,.3,.08,"#A97E4E",0,.19,w*.75);M(.9,.06,.25,"#C49A63",0,.25,.1)}else{M(.9,.08,1.1,"#5E6660",0,.12,0);for(let w of[-1,1])M(.08,.45,1.1,"#8C8A84",w*.45,.35,0),M(.9,.45,.08,"#8C8A84",0,.35,w*.55),M(.06,.18,.18,"#26302A",w*.47,.1,.35),M(.06,.18,.18,"#26302A",w*.47,.1,-.35)}return x}c.vehicles=[];function Wu(l,x,M,w){let C=Ty(l);C.rotation.order="YXZ",C.position.set(x.x,x.y,x.z),C.rotation.y=M,ht.add(C);let z=Object.assign({kind:l,p:{x:x.x,y:x.y,z:x.z},yaw:M,obj:C,hits:0},w);return z.m={kind:"vehicle",veh:z,id:-2},c.vehicles.push(z),z}function Xu(l){c.ride||c.dead||(c.p={x:l.p.x,y:l.p.y,z:l.p.z},l.kind==="boat"?po("boat",{y:l.y,veh:l}):(l.st.v=0,po("minecart",{st:l.st,veh:l})))}function qu(l){if(!(c.ride&&c.ride.veh===l)){if(l.hits++,l.hits<2){wt("\u518D\u6253\u4E00\u4E0B\u5C31\u80FD\u6536\u8D77\u4F86"),l.obj.position.y=l.p.y+.15,setTimeout(()=>{l.obj.position.y=l.p.y},120);return}c.vehicles.splice(c.vehicles.indexOf(l),1),ht.remove(l.obj),xt(l.kind,l.p.x,l.p.y+.5,l.p.z),c.dirtyMeta=!0,wt(l.kind==="boat"?"\u8239\u6536\u8D77\u4F86\u4E86":"\u7926\u8ECA\u6536\u8D77\u4F86\u4E86")}}let ti=Iu(_n(wi.default.KEY,null)),_t=Object.assign(Tp(E.bot,m,ti.caps.bag),{obj:null,r:null,vis:null,run:null,anim:null,panel:null,ws:null,m:{kind:"robot",id:-3}});_t.outMain=_t.out,e==="shadow"&&(_t.out=Pu(E.botS&&E.botS.out));let Ry=()=>Object.assign({hw_bot:{given:_t.given,out:e==="overworld"?_t.out:_t.outMain,bag:Lu(_t.bag),name:_t.name}},e==="shadow"?{hw_bot_s:{out:_t.out}}:{}),bn=()=>_t.name||Cu;function Cy(l,x,M,w){let C=gt.get(l,x,M);if(!gt.set(l,x,M,w))return;if(et.sendBlock(l,x,M,w),c.dirtyMeta=!0,w){$e("place",Os(m.get(w))),lr(l,x,M,m.get(w).id);return}$e("break",Os(m.get(C))),delete Tt[l+","+x+","+M];let z=gt.get(l,x+1,M);if(m.flat.plant[z]){delete Tt[l+","+(x+1)+","+M],gt.set(l,x+1,M,0);let $=t.drops&&m.dropOf(z);$&&xt($,l+.5,x+1.3,M+.5)}}function Iy(l){for(let x=c.drops.length-1;x>=0;x--){let M=c.drops[x];Math.floor(M.p.x)!==l.x||Math.floor(M.p.z)!==l.z||Math.abs(M.p.y-l.y)>1.2||Ke(_t.bag,M.id,1,y)||(ht.remove(M.s),c.drops.splice(x,1))}}let Yu={reg:m,get:qn,set:Cy,ready:(l,x)=>gt.ready(l,x),player:()=>c.p,spawn:qt,bag:_t.bag,caps:ti.caps,creative:t.creative,pickup:Iy,WH:64,pw:.6,ph:1.8},Xi=Ip(Yu),$u=()=>_t.stepS||(Fu?.1:Ap)/(ti.caps.speed||1);function ka(){if(!_t.out){_t.obj&&ht.remove(_t.obj),_t.obj=null,_t.r=null;return}_t.r={..._t.out},_t.obj||(_t.obj=ly({name:bn()}),ht.add(_t.obj)),_t.vis={x:_t.r.x+.5,y:_t.r.y,z:_t.r.z+.5,yaw:Dp(_t.r.d)},Xp(0)}function Xp(l){let x=_t.vis,M=_t.r,w=l?1-Math.exp(-14*l):1,C=Dp(M.d);x.x+=(M.x+.5-x.x)*w,x.y+=(M.y-x.y)*w,x.z+=(M.z+.5-x.z)*w,x.yaw+=Math.atan2(Math.sin(C-x.yaw),Math.cos(C-x.yaw))*w,_t.obj.position.set(x.x,x.y,x.z),_t.obj.rotation.y=x.yaw}function ho(){if(ti=Iu(_n(wi.default.KEY,null)),Yu.caps=ti.caps,Rp(_t.bag,ti.caps.bag),!(_t.given||!ti.ok)){if(Ke(N,"robot",1,y)){wt("\u6A5F\u5668\u4EBA\u5C0F\u65B9\u60F3\u4F86\uFF0C\u53EF\u662F\u80CC\u5305\u6EFF\u4E86\uFF01\u7A7A\u51FA\u4E00\u683C\u518D\u56DE\u4F86");return}_t.given=!0,Lt(),c.dirtyMeta=!0,Ye(),wt("\u6A5F\u5668\u4EBA\u5C0F\u65B9\u4F86\u4E86\uFF01\u62FF\u8457\u5B83\u9EDE\u5730\u9762\u653E\u51FA\u4F86")}}function qp(l){if(_t.r){wt(bn()+"\u5DF2\u7D93\u5728\u5916\u9762\u4E86");return}let x=l?l.x+l.face[0]:0,M=l?l.y+l.face[1]:0,w=l?l.z+l.face[2]:0;if(!l||Xi.inBounds(x,M,w)!==!0||Xi.solid(Xi.get(x,M,w))||Xi.liquid(Xi.get(x,M,w))||!Xi.solid(Xi.get(x,M-1,w))){wt("\u62FF\u8457\u5C0F\u65B9\u9EDE\u5730\u9762\uFF0C\u653E\u5728\u7A7A\u7A7A\u7684\u5730\u4E0A");return}zn(N,c.sel,1),Lt(),_t.out={x,y:M,z:w,d:Cp(c.yaw)},ka(),c.dirtyMeta=!0,Ye(),dr()}let Zu=null;function Py(){let l="?v="+(window.AILAB_V=window.AILAB_V||Vw),x=(M,w)=>()=>w()?0:new Promise((C,z)=>{let $=document.createElement("script");$.src=M+l,$.onload=C,$.onerror=()=>z(new Error("load "+M)),document.head.append($)});return Zu||(Zu=Promise.resolve().then(x("../../ailab/ailab-core.js",()=>window.AILab)).then(x("../../ailab/panel.js",()=>window.AILabPanel)).catch(M=>{throw Zu=null,M}))}let qi=(l,x)=>T("button",{type:"button",class:"alp-btn",onclick:x},l);function fr(){if(!_t.ex)return;let l=N.slots[c.sel],x=l&&m.get(l.id),M=_t.bag.slots.filter(Boolean);_t.ex.bag.textContent=`${bn()}\u7684\u80CC\u5305\uFF08${M.length}/${_t.bag.slots.length} \u683C\uFF09\uFF1A`+(M.length?M.map(w=>`${m.name(w.id)} \xD7${w.count}`).join("\u3001"):"\u7A7A\u7A7A\u7684"),_t.ex.give.textContent=x&&x.id!=="robot"?`\u628A\u624B\u4E0A\u7684${x.name_zh} \xD7${l.count}\u7D66${bn()}`:`\u628A\u624B\u4E0A\u7684\u6771\u897F\u7D66${bn()}`}function Ly(){if(t.creative)return Td(m).map(x=>[m.name(x),x]);let l=[];return _t.bag.slots.forEach(x=>{x&&m.get(x.id).placeable&&!l.some(M=>M[1]===x.id)&&l.push([m.name(x.id),x.id])}),l}function dr(){if(!_t.r)return;document.pointerLockElement&&document.exitPointerLock(),c.overlay&&c.overlay!=="robot"&&Re(),Hn(),c.overlay="robot";let l=St.ov;l.innerHTML="",l.hidden=!1;let x=T("div",{class:"panel robot",style:"width:min(1100px,100%);height:calc(100vh - 32px);max-height:none;padding:8px;overflow:hidden;display:flex;flex-direction:column;user-select:none;-webkit-user-select:none"},T("p",{class:"muted"},"\u7A4D\u6728\u8F09\u5165\u4E2D\u2026"));l.append(x),Py().then(()=>{if(c.overlay!=="robot"||_t.panel)return;x.innerHTML="",_t.ex={bag:T("b",{style:"flex-basis:100%"}),give:qi("",$p),name:T("span",{style:"display:contents"})},ti.caps.name&&_t.ex.name.append(qi("\u270F\uFE0F \u53D6\u540D\u5B57",Yp));let M=T("div",{style:"display:flex;flex-wrap:wrap;align-items:center;gap:6px;flex-basis:100%"},_t.ex.bag,_t.ex.give,qi("\u5168\u90E8\u62FF\u56DE\u4F86",Zp),_t.ex.name,qi("\u6536\u56DE"+bn(),jp),qi("\u95DC\u9589",Re)),w=Ep(ti);_t.panel=window.AILabPanel.create(x,{toolbox:w,allowed:w,choices:Ly,workspace:_t.ws,from:"game",onRun:Kp,onStop:()=>fo(),extra:M}),fr(),_t.run&&_t.panel.running(!0)},()=>{c.overlay==="robot"&&(x.innerHTML="",x.append(T("p",{},"\u7A4D\u6728\u9762\u677F\u8F09\u4E0D\u51FA\u4F86\uFF08\u8981\u9023\u4E0A\u7DB2\u8DEF\uFF09\uFF0C\u7B49\u4E00\u4E0B\u518D\u8A66\u8A66"),T("div",{class:"row"},qi("\u91CD\u8A66",dr),qi("\u95DC\u9589",Re))))})}function Yp(){let l=T("input",{class:"alp-in",type:"text",maxlength:String(Pa),autocomplete:"off",value:_t.name,placeholder:Cu,"aria-label":"\u6A5F\u5668\u4EBA\u7684\u540D\u5B57"}),x=()=>{_t.name=so(l.value).slice(0,Pa),_t.obj&&Np(_t.obj,bn()),c.dirtyMeta=!0,Ye(),wt(`\u6A5F\u5668\u4EBA\u7684\u540D\u5B57\u53EB\u300C${bn()}\u300D\u4E86\uFF01`),_t.ex.name.innerHTML="",_t.ex.name.append(qi("\u270F\uFE0F \u53D6\u540D\u5B57",Yp)),fr()};l.addEventListener("keydown",M=>{M.stopPropagation(),M.key==="Enter"&&x()}),_t.ex.name.innerHTML="",_t.ex.name.append(l,qi("\u597D\u4E86",x)),setTimeout(()=>l.focus(),30)}function $p(){let l=N.slots[c.sel],x=l&&m.get(l.id);if(!x||x.id==="robot"){wt("\u5148\u5728\u5FEB\u6377\u5217\u9078\u4E00\u683C\u6771\u897F\uFF0C\u518D\u6253\u958B\u5C0F\u65B9");return}let M=_t.bag.slots.length,w=_t.bag.slots.map($=>$&&{...$}),C=Ke(_t.bag,l.id,l.count,y),z=l.count-C;if(!z){wt(bn()+"\u7684\u80CC\u5305\u6EFF\u4E86");return}if(Number.isFinite(l.dur)){let $=_t.bag.slots.findIndex((ft,it)=>ft&&!w[it]&&ft.id===l.id);$>=0&&$<M&&(_t.bag.slots[$].dur=l.dur)}C?l.count=C:N.slots[c.sel]=null,c.dirtyMeta=!0,Lt(),fr(),wt(`\u7D66${bn()} ${x.name_zh} \xD7${z}`)}function Zp(){let l=0;_t.bag.slots.forEach((x,M)=>{if(!x)return;let w=N.slots.indexOf(null);if(x.count===1&&Number.isFinite(x.dur)&&w>=0)N.slots[w]={...x};else{let C=Ke(N,x.id,x.count,y);for(let z=0;z<C;z++)xt(x.id,c.p.x,c.p.y+1,c.p.z)}l+=x.count,_t.bag.slots[M]=null}),c.dirtyMeta=!0,Lt(),fr(),wt(l?`${bn()}\u80CC\u5305\u88E1\u7684\u6771\u897F\u90FD\u62FF\u56DE\u4F86\u4E86`:`${bn()}\u7684\u80CC\u5305\u662F\u7A7A\u7684`)}function jp(){if(Ke(N,"robot",1,y)){wt(`\u80CC\u5305\u6EFF\u4E86\uFF0C\u7A7A\u51FA\u4E00\u683C\u624D\u80FD\u6536\u56DE${bn()}`);return}fo(!0),_t.out=null,ka(),Re(),Lt(),c.dirtyMeta=!0,Ye(),wt(`${bn()}\u6536\u56DE\u80CC\u5305\u4E86`)}let Jp="min-height:48px;min-width:48px;padding:0 14px;border:0;border-radius:12px;font:inherit;font-weight:700;cursor:pointer;touch-action:manipulation;";_t.hudTxt=T("span",{}),_t.hud=T("div",{id:"bothud",hidden:!0,style:"position:fixed;left:50%;bottom:calc(max(12px, env(safe-area-inset-bottom)) + 96px);transform:translateX(-50%);z-index:9;display:flex;align-items:center;gap:8px;padding:6px 6px 6px 14px;background:#EFEBDD;color:#26302A;border:3px solid #26302A;border-radius:14px;box-shadow:3px 3px 0 rgba(21,23,20,.25);font-size:16px;font-weight:700;white-space:nowrap"},_t.hudTxt,T("button",{type:"button",class:"bot-stop","aria-label":"\u505C\u6B62",style:Jp+"background:#E0352B;color:#fff",onclick:()=>fo()},"\u25A0 \u505C\u6B62"),T("button",{type:"button",class:"bot-open",style:Jp+"background:#fff;color:#26302A;border:2px solid #26302A",onclick:()=>dr()},"\u6253\u958B\u9762\u677F")),document.body.append(_t.hud);function ju(){_t.run&&(_t.hudTxt.textContent=`${bn()}${c.overlay&&c.overlay!=="robot"?"\u7B49\u4F60\u4E00\u4E0B\u2026":"\u5DE5\u4F5C\u4E2D\u2026"} \u6B65\u6578 ${_t.run.m.state.actions}/${ti.caps.steps}`)}function Kp(l){if(_t.run||!_t.r)return;let x=Array.isArray(l)?l:l&&l.ast||[];if(!wi.default.countBlocks(x)){wt("\u9084\u6C92\u6709\u653E\u4EFB\u4F55\u7A4D\u6728\u5594");return}_t.run={m:wi.default.vm(x,_t.r,Xi,{maxActions:ti.caps.steps}),t:0},_t.r=_t.run.m.robot,Re(),_t.hud.hidden=!1,ju(),ye("bot_run")}function Dy(){let l=_t.run,x=_t.r;if(Math.hypot(x.x+.5-c.p.x,x.z+.5-c.p.z)>Ru){l.m.stop(),Oa("far");return}let M=l.m.step();if(!M){Oa(l.m.state.err);return}_t.out={x:x.x,y:x.y,z:x.z,d:x.d},c.dirtyMeta=!0,_t.anim={kind:M.ok?M.op==="fwd"?"walk":M.op==="dig"?"dig":M.op==="turn"?"idle":"place":"shake",t:0},M.ok&&M.changed.length&&ye(M.op==="dig"?"bot_dig":"bot_place"),_t.panel&&_t.panel.highlight(M.bid,M.ok?"run":"error"),ju(),_t.panel&&fr(),M.ok||Oa(M.err,M.msg)}function Oa(l,x){let M=_t.run;if(!M)return;let w=M.m.state.actions;_t.run=null,_t.hud.hidden=!0,_t.panel&&(_t.panel.running(!1),fr()),_t.r={...M.m.robot},_t.out={..._t.r},Ye(),wt(l?`${bn()}\uFF1A${x||wi.default.errMsg(l)}`:`${bn()}\u505A\u5B8C\u4E86\uFF01\uFF08${w} \u6B65\uFF09`)}function fo(l){_t.run&&(_t.run.m.stop(),l?(_t.r={..._t.run.m.robot},_t.run=null,_t.hud.hidden=!0):Oa("stop"))}function Ny(l,x){if(_t.run&&(c.overlay&&c.overlay!=="robot"?ju():(_t.run.t+=l)>=$u()&&(_t.run.t=0,Dy())),!_t.obj)return;Xp(l);let M=_t.anim;if(M){M.t+=l;let C=Math.min(1,M.t/$u());Up(_t.obj,M.kind,C),C>=1&&(_t.anim=null)}else Up(_t.obj,"idle",0,performance.now()/1e3);let w=.35+.65*x;_t.obj.traverse(C=>{let z=C.material&&C.material.userData&&C.material.userData.base;z&&C.material.color.copy(z).multiplyScalar(w)})}let pr=new sn,Qp=new yn({color:15723485,transparent:!0,opacity:.38,depthWrite:!1}),Ju=[0,1].map(()=>{let l=new Ue(new Xe(1,1,1),Qp);return pr.add(l),l});pr.visible=!1,ht.add(pr);function Uy(l){let x=N.slots[c.sel],M=x&&m.get(x.id);if(!l||!M||!M.placeable)return null;let w=m.get(l.n);if(w&&["chest","quiz","door"].includes(w.interact))return null;if(M.place==="slab"&&M.fullAs&&l.n===M.n&&l.face[1]===1)return{x:l.x,y:l.y,z:l.z,n:m.num(M.fullAs)};if(M.id==="scaffold"&&l.n===Bs&&l.face[1]!==-1){let Vt=Gp(l);return Vt?Object.assign(Vt,{n:Bs}):null}let C=m.flat.plant[l.n]&&!m.flat.plant[M.n],z=C?l.x:l.x+l.face[0],$=C?l.y:l.y+l.face[1],ft=C?l.z:l.z+l.face[2];if($<0||$>=64)return null;let it=gt.get(z,$,ft);if(it&&!m.flat.liquid[it]&&!(C&&m.flat.plant[it]))return null;let vt=M.n;if(M.place==="slab"){let Vt=l.at?l.at.y-Math.floor(l.at.y):0;(l.face[1]===-1||l.face[1]===0&&Vt>.5)&&m.get(M.id+"_top")&&(vt=m.num(M.id+"_top"))}else if(M.place==="stairs"){let Vt=-Math.sin(c.yaw),ue=-Math.cos(c.yaw),he=Math.abs(Vt)>Math.abs(ue)?Vt>0?1:3:ue>0?2:0,_e=m.get(M.id+["","_e","_s","_w"][he]);_e&&(vt=_e.n)}else if(M.place==="rail"){if(!m.flat.solid[gt.get(z,$-1,ft)])return null;let Vt=-Math.sin(c.yaw),ue=-Math.cos(c.yaw);vt=m.num(fa(!!M.powered,Qc(ls,z,$,ft,!!M.powered,Math.abs(Vt)>Math.abs(ue)?"e":"n").shape))}return{x:z,y:$,z:ft,n:vt}}function Fy(l){let x=Uy(l);if(!x){pr.visible=!1;return}let M=m.flat.shape[x.n],w=m.flat.boxes[x.n]||(M===4?my:M===8?gy:M>=1&&M<=3?Ww:Gw);Ju.forEach((C,z)=>{let $=w[z];C.visible=!!$,$&&(C.scale.set(($[3]-$[0])*.98,($[4]-$[1])*.98,($[5]-$[2])*.98),C.position.set(x.x+($[0]+$[3])/2,x.y+($[1]+$[4])/2,x.z+($[2]+$[5])/2))}),pr.visible=!0}function tm(l){l.saddled=!0;let x=Ie.get(l.id);if(!x)return;let M=new Ue(new Xe(.62,.1,.6),hr("#5C3A24"));M.position.set(0,1.4,.05),x.add(M)}function po(l,x){let M=x.veh?x.veh.obj:null;c.ride=Object.assign({kind:l,obj:M,yaw:x.veh?x.veh.yaw:c.yaw},x),c.fly=!1,St.root.classList.remove("flying"),c.v={x:0,y:0,z:0},St.bRide.hidden=!1,Hn(),ye("ride:"+l),ye("ride"),wt({boat:"\u4E0A\u8239\u4E86\uFF01\u7528\u8D70\u8DEF\u7684\u65B9\u5F0F\u5212\u8239\uFF0C\u6309\u300C\u4E0B\u4F86\u300D\u4E0A\u5CB8",minecart:"\u5750\u4E0A\u7926\u8ECA\uFF01\u5F80\u524D\u63A8\u5C31\u51FA\u767C\uFF0C\u91D1\u8272\u9435\u8ECC\u6703\u52A0\u901F",horse:"\u9A0E\u4E0A\u99AC\u4E86\uFF01\u8DD1\u5F97\u66F4\u5FEB\u3001\u8DF3\u5F97\u66F4\u9AD8"}[l])}function mo(l){let x=c.ride;if(x){if(c.ride=null,St.bRide.hidden=!0,x.veh&&(x.veh.p={x:c.p.x,y:c.p.y,z:c.p.z},x.veh.yaw=x.yaw,x.st&&(x.st.v=0,x.veh.st=x.st)),x.kind==="horse"&&(x.m.riding=!1),x.kind==="minecart")c.p.y+=.2;else for(let[M,w]of[[1,0],[-1,0],[0,1],[0,-1],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]]){let C={x:c.p.x+M,y:Math.floor(c.p.y+.5),z:c.p.z+w};if(Mg(C,kt)&&m.flat.solid[gt.get(C.x,C.y-1,C.z)]){c.p=C;break}}c.v={x:0,y:0,z:0},c.fallTop=c.p.y,l||wt("\u4E0B\u4F86\u4E86")}}function ky(l){let x=N.slots[c.sel];if(!l.tame){x&&(x.id==="wheat"||x.id==="apple")?(t.consume&&zn(N,c.sel,1),Lt(),l.fed=(l.fed||0)+1,l.fed>=3?(l.tame=!0,c.horseMob=l,c.dirtyMeta=!0,wt("\u99AC\u5152\u8DDF\u4F60\u8B8A\u6210\u597D\u670B\u53CB\u4E86\uFF01\u88DD\u4E0A\u99AC\u978D\u5C31\u80FD\u9A0E")):wt(`\u99AC\u5152\u5403\u5F97\u597D\u958B\u5FC3\uFF08${l.fed}/3\uFF09`)):wt("\u99AC\u5152\u6709\u9EDE\u5BB3\u7F9E\uFF0C\u9935\u7260 3 \u500B\u5C0F\u9EA5\u6216\u860B\u679C\u8A66\u8A66\u770B");return}if(!l.saddled){x&&x.id==="saddle"?(t.consume&&zn(N,c.sel,1),Lt(),tm(l),c.horseMob=l,c.dirtyMeta=!0,wt("\u88DD\u597D\u99AC\u978D\u4E86\uFF01\u518D\u9EDE\u4E00\u4E0B\u99AC\u5152\u5C31\u80FD\u9A0E\u4E0A\u53BB")):wt("\u8981\u5148\u5E6B\u99AC\u5152\u88DD\u4E0A\u99AC\u978D\uFF08\u5546\u5E97\u6216\u6751\u838A\u7684\u5546\u4EBA\u6709\u8CE3\uFF09");return}c.ride||(l.riding=!0,c.p={x:l.p.x,y:l.p.y,z:l.p.z},po("horse",{m:l}),c.stats.rodeHorse=(c.stats.rodeHorse||0)+1)}function em(l){let x=Ie.get(l.id);if(!x||x.userData.collar)return;let[M,w]=l.def.size,C=new Ue(new Xe(.34,.07,.36),hr("#E0352B"));C.position.set(0,w-.25,-M*.62),x.add(C),x.userData.collar=C}function nm(l){let x=N.slots[c.sel],M=l.def.name_zh,w=bu(l.def).map(z=>m.name(z)).join("\u6216");if(l.tame&&x&&x.id==="paper"){Ku=l,an("petname");return}if(l.tame){l.sit=!l.sit,c.dirtyMeta=!0,wt(l.sit?`${l.name||M}\u4E56\u4E56\u5750\u4E0B\u4F86\u7B49\u4F60`:`${l.name||M}\u8DDF\u8457\u4F60\u8D70`);return}let C=dp(l,x&&x.id,Me.list.filter(z=>z.tame&&sr(z)&&!z.gone).length);if(!C.ok){wt(`${M}\u6709\u9EDE\u5BB3\u7F9E\uFF0C\u9935\u7260${w}\u8A66\u8A66\u770B`);return}if(t.consume&&zn(N,c.sel,1),Lt(),$e("eat"),C.full){wt(`\u5BF5\u7269\u6700\u591A ${ir} \u96BB\uFF0C${M}\u5148\u7576\u670B\u53CB\u5C31\u597D`);return}if(!C.tamed){wt(`${M}\u5403\u5F97\u597D\u958B\u5FC3\uFF08${C.fed}/${C.need}\uFF09`);return}em(l),c.dirtyMeta=!0,ye("tamed"),Ye(),wt(`${M}\u8B8A\u6210\u4F60\u7684\u5BF5\u7269\u4E86\uFF01\u7260\u6703\u8DDF\u8457\u4F60\u8D70\uFF1B\u9EDE\u7260\u4E00\u4E0B\uFF1D\u5750\u4E0B\uFF0F\u8DDF\u8457\u8D70`+(l.def.guard?"\u3002\u665A\u4E0A\u7260\u6703\u5E6B\u4F60\u64CB\u4F4F\u932F\u984C\u602A":"")),Ku=l,an("petname")}let Ku=null;function im(l){let x=Ie.get(l.id);if(!x)return;let M=x.userData.tag;if(M&&(x.remove(M),M.material.map.dispose(),M.material.dispose(),x.userData.tag=null),!l.name)return;let w=document.createElement("canvas");w.width=256,w.height=64;let C=w.getContext("2d");C.font="bold 34px sans-serif";let z=Math.min(250,C.measureText(l.name).width+30);C.fillStyle="rgba(239,235,221,.92)",C.fillRect(128-z/2,8,z,48),C.fillStyle="#26302A",C.textAlign="center",C.textBaseline="middle",C.fillText(l.name,128,33);let $=new Un(w);$.colorSpace=en;let ft=new Ni(new di({map:$,depthWrite:!1}));ft.scale.set(1.1,.275,1),ft.position.y=l.def.size[1]+.35,x.add(ft),x.userData.tag=ft}function Oy(){let l=Ku,x=St.ov;if(!l||l.gone){Re();return}x.innerHTML="",x.hidden=!1;let M=T("input",{class:"typein",type:"text",maxlength:"12",autocomplete:"off",value:l.name||"",placeholder:"\u4F8B\u5982\uFF1A\u5C0F\u9ED1","aria-label":"\u5BF5\u7269\u7684\u540D\u5B57"}),w=()=>{let C=so(M.value);l.name=C,im(l),c.dirtyMeta=!0,C&&(ye("pet_named"),wt(`${l.def.name_zh}\u7684\u540D\u5B57\u53EB\u300C${C}\u300D\u4E86\uFF01`)),Re(),Ye()};M.addEventListener("keydown",C=>{C.stopPropagation(),C.key==="Enter"&&w()}),x.append(T("div",{class:"panel start"},T("div",{class:"p-head"},T("h2",{},`\u5E6B${l.def.name_zh}\u53D6\u540D\u5B57`),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Re},"\xD7")),T("p",{},"\u540D\u5B57\u6703\u51FA\u73FE\u5728\u7260\u982D\u4E0A\uFF08\u6700\u591A 12 \u500B\u5B57\uFF09\u3002\u4EE5\u5F8C\u62FF\u4E00\u5F35\u300C\u7D19\u300D\u9EDE\u7260\uFF0C\u5C31\u80FD\u6539\u540D\u5B57\u3002"),T("div",{class:"typerow"},M,T("button",{class:"btn",onclick:w},"\u597D\u4E86")),T("div",{class:"row"},T("button",{class:"btn ghost",onclick:Re},"\u5148\u4E0D\u8981")))),setTimeout(()=>M.focus(),50)}function zy(l,x,M,w,C,z,$){let ft=c.ride;if(ft.kind==="boat"){let it=(w*M+z*x)*7,vt=(C*M+$*x)*7,Vt=1-Math.exp(-2.5*l);c.v.x+=(it-c.v.x)*Vt,c.v.z+=(vt-c.v.z)*Vt,c.v.y=0;let ue=(Pe,tn)=>m.flat.liquid[gt.get(Pe,ft.y-1,tn)]===1&&!m.flat.solid[gt.get(Pe,ft.y,tn)],he=c.p.x+c.v.x*l,_e=c.p.z+c.v.z*l;ue(he+Math.sign(c.v.x)*.6,c.p.z)?c.p.x=he:c.v.x=0,ue(c.p.x,_e+Math.sign(c.v.z)*.6)?c.p.z=_e:c.v.z=0,c.p.y=ft.y-.15,Math.hypot(c.v.x,c.v.z)>.3&&(ft.yaw=Math.atan2(-c.v.x,-c.v.z))}else{Yf(ft.st,l,M,ls);let it=tu(ft.st);c.p.x=it.x,c.p.z=it.z,c.p.y=it.y+.05,ft.yaw=it.yaw,ft.pitch=it.pitch,c.v.x=c.v.z=c.v.y=0}c.fallTop=c.p.y}let Qu=(()=>{let l=new sn,x=new Ue(new Xe(.16,.1,.16),hr("#E0352B")),M=new Ue(new Xe(.16,.08,.16),hr("#EFEBDD"));return x.position.y=.05,M.position.y=-.04,l.add(x,M),l.visible=!1,ht.add(l),l})();function By(){let l=c.lastRay,x=l&&Kr(l.o,l.d,Uu+3,qn,M=>m.flat.liquid[M]||m.flat.solid[M]);return!x||!m.flat.liquid[x.n]||gt.get(x.x,x.y+1,x.z)?(wt("\u8981\u628A\u9B5A\u7DDA\u7529\u5230\u6C34\u9762\u4E0A"),!1):(c.fish=Zf(Math.random),c.fish.at={x:x.x+.5,y:x.y+1,z:x.z+.5},Qu.visible=!0,wt("\u7529\u7AFF\uFF01\u7B49\u6D6E\u6A19\u5F80\u4E0B\u6C89\uFF0C\u518D\u9EDE\u4E00\u4E0B\u6536\u7DDA"),!0)}function th(){c.fish=null,Qu.visible=!1}function Vy(){let l=Jf(c.fish);if(th(),l!=="catch"){wt("\u592A\u65E9\u6536\u7DDA\u4E86\uFF0C\u9B5A\u9084\u6C92\u4E0A\u9264\uFF0C\u518D\u7529\u4E00\u6B21");return}let x=f.fishing.loot,M=Kf(x,Math.random);if(M.coins&&!t.coins&&(M=x[0]),M.coins)Bn(A,M.coins),lt(),wt(`\u91E3\u5230\u4E00\u500B\u5C0F\u9322\u888B\uFF01 +${M.coins} \u91D1\u5E63`);else{let w=Ke(N,M.id,M.n,y);for(let C=0;C<w;C++)xt(M.id,c.p.x,c.p.y+1,c.p.z);wt(M.treasure?`\u6488\u5230\u5BF6\u7269\uFF1A${m.name(M.id)} \xD7${M.n}\uFF01`:"\u91E3\u5230\u4E00\u689D\u9B5A\uFF01")}t.consume&&zs(N,c.sel,m).broke&&wt("\u91E3\u7AFF\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u652F\u5427\uFF01"),Lt(),c.dirtyMeta=!0,$e("pickup"),ye("fish"),M.treasure&&ye("treasure")}let Hy=new Xe(.05,.05,.62);c.arrows=[];function eh(l=0){let x=performance.now()/1e3;if(x-(c.bowT||0)<lp)return;if(t.consume&&On(N,"arrow")<1){wt("\u6C92\u6709\u7BAD\u4E86\uFF1A\u7FBD\u6BDB\uFF0B\u6728\u68CD\uFF0B\u9D5D\u5375\u77F3\u53EF\u4EE5\u505A 4 \u652F\u7BAD");return}c.bowT=x;let M=c.lastRay||{o:co(),d:Fa()},w=cp({x:M.o.x+M.d.x*.6,y:M.o.y+M.d.y*.6,z:M.o.z+M.d.z*.6},M.d,l);w.obj=new Ue(Hy,hr(w.power>1?"#E0352B":"#8C6640")),ht.add(w.obj),c.arrows.push(w),t.consume&&(is(N,"arrow",1),zs(N,c.sel,m).broke&&wt("\u5F13\u7528\u58DE\u4E86\uFF0C\u518D\u505A\u4E00\u628A\u5427\uFF01")),Lt(),c.dirtyMeta=!0,$e("place","wood"),ye("shot"),w.power>1&&ye("shot_full")}let go=l=>{let x=N.slots[c.sel];return!!x&&x.id===l};function za(l){return c.charge||!go("bow")?!!c.charge:t.consume&&On(N,"arrow")<1?(wt("\u6C92\u6709\u7BAD\u4E86\uFF1A\u7FBD\u6BDB\uFF0B\u6728\u68CD\uFF0B\u9D5D\u5375\u77F3\u53EF\u4EE5\u505A 4 \u652F\u7BAD"),!1):(c.charge={t0:l||performance.now()},St.charge.hidden=!1,St.chargeBar.style.width="0%",!0)}function sm(){c.charge=null,St.charge.hidden=!0,St.charge.classList.remove("full")}function Ba(l,x,M){let w=c.charge;w&&(sm(),$n(l,x,M),eh(vu((performance.now()-w.t0)/1e3)))}function Gy(l){if(!c.arrows.length||!l)return;let x=Me.list.filter(M=>!M.gone&&!M.riding&&(M.kind==="quiz"||M.kind==="animal"&&!M.def.noHit&&!M.tame&&M.type!=="horse")).map(M=>({p:M.p,w:M.def.size[0],h:M.def.size[1],ref:M}));c.boss&&x.push({p:c.boss.p,w:3.6,h:3.6,ref:c.boss.m});for(let M=c.arrows.length-1;M>=0;M--){let w=c.arrows[M],C=up(w,l,kt,x);w.obj.position.set(w.p.x,w.p.y,w.p.z),Ai.set(w.p.x+w.v.x,w.p.y+w.v.y,w.p.z+w.v.z),w.obj.lookAt(Ai),C&&(ht.remove(w.obj),c.arrows.splice(M,1),C.hit==="mob"?(ye("arrow_hit"),as(C.target,w.power||1)):C.hit==="block"&&t.consume&&xt("arrow",w.p.x,w.p.y,w.p.z))}}let hs=g.books||[],rm=l=>{if(!(Fu||!("speechSynthesis"in window)))try{speechSynthesis.cancel();let x=new SpeechSynthesisUtterance(l);x.lang="en-US",x.rate=.85,speechSynthesis.speak(x)}catch{}},nh=l=>Q["book:"+l.id]===Us(),mr=l=>!!(I.stats["read:"+l.id]||Q["book:"+l.id]),xo=null,gr=!1;function yo(){let l=St.ov;l.innerHTML="",l.hidden=!1;let x=hs.find(w=>w.id===xo),M=w=>T("div",{class:"p-head"},T("h2",{},w),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Re},"\xD7"));if(!x){let w=T("div",{class:"shop"}),C=Ra(hs,mr),z=Us(),$=fu();Si.forEach(ft=>{let it=cu(hs.filter(vt=>ro(vt)===ft),vt=>$("hwbook:"+vt.id));if(it.length){if(w.append(T("h3",{class:"book-lv"},`${Mu[ft]}\u3000\u8B80\u61C2 ${it.filter(mr).length} / ${it.length}`)),!C.has(ft)){w.append(T("div",{class:"offer locked"},T("div",{class:"of-t"},T("b",{},`\u9084\u6C92\u6253\u958B\uFF08${it.length} \u7BC7\uFF09`),T("small",{},`\u518D\u8B80\u61C2 ${ny(hs,mr,ft)} \u7BC7\u4E0A\u4E00\u7D1A\u7684\u66F8\u5C31\u6703\u6253\u958B`))));return}it.forEach(vt=>w.append(T("div",{class:"offer"+(nh(vt)?" locked":"")},T("img",{src:ne.book,alt:""}),T("div",{class:"of-t"},T("b",{class:"en"},vt.title),T("small",{},vt.title_zh+(nh(vt)?"\u3000\u2713 \u4ECA\u5929\u7B54\u5C0D\u4E86":t.coins?_p(g,vt,Q,z)?`\u3000\u8B80\u5B8C\u7B54\u5C0D +${g.coins|0} \u91D1\u5E63`:"\u3000\u4ECA\u5929\u7684\u8B80\u66F8\u91D1\u5E63\u9818\u5B8C\u4E86":"")+(mr(vt)?"":"\u3000\uFF08\u65B0\uFF09"))),T("button",{class:"btn small",onclick:()=>{xo=vt.id,gr=!1,yo()}},"\u8B80"))))}}),l.append(T("div",{class:"panel"},M("\u82F1\u6587\u5C0F\u66F8"),T("p",{class:"muted"},`\u6311\u4E00\u7BC7\u4F86\u8B80\uFF0C\u8B80\u5B8C\u56DE\u7B54\u4E00\u500B\u554F\u984C\u3002\u6BCF\u7BC7\u6BCF\u5929\u7B54\u5C0D\u7B2C\u4E00\u6B21\u6709\u91D1\u5E63\uFF08\u4E00\u5929\u6700\u591A ${g.dailyCap??hs.length} \u7BC7\uFF09\u3002\u8B80\u61C2 ${Su} \u7BC7\u4E0D\u540C\u7684\uFF0C\u5C31\u6703\u6253\u958B\u4E0B\u4E00\u7D1A\u3002`),w));return}l.append(T("div",{class:"panel book"},M(x.title_zh),T("small",{class:"muted"},Mu[ro(x)]),T("h3",{class:"en"},x.title),T("p",{class:"book-text en"},x.en),gr?T("p",{class:"book-text zh"},x.zh):null,T("div",{class:"row"},T("button",{class:"btn ghost",onclick:()=>{gr=!gr,yo()}},gr?"\u96B1\u85CF\u4E2D\u6587":"\u770B\u4E2D\u6587\u7FFB\u8B6F"),T("button",{class:"btn ghost",onclick:()=>rm(x.en)},"\u{1F50A} \u6717\u8B80")),T("div",{class:"row"},T("button",{class:"btn",onclick:()=>Wy(x)},"\u8B80\u5B8C\u4E86\uFF0C\u56DE\u7B54\u554F\u984C"),T("button",{class:"btn ghost",onclick:()=>{xo=null,yo()}},"\u2190 \u63DB\u4E00\u672C"))))}function Wy(l){try{speechSynthesis.cancel()}catch{}let x=l.q.options.slice().sort(()=>Math.random()-.5),M={id:"hwbook:"+l.id,module:"reading",tkey:"\u82F1\u6587\u5C0F\u66F8",type:"reading",local:!0,title:l.title,prompt:l.q.prompt,sub:gr?l.q.zh:"",options:x,answer:l.q.options[0],en:!0,why:""};c.overlay="ask",Sa(St.ov,{question:M,title:"\u82F1\u6587\u5C0F\u66F8\uFF1A"+l.title,okText:"\u7B54\u5C0D\u4E86\uFF01\u4F60\u770B\u61C2\u9019\u7BC7\u6545\u4E8B\u4E86",onDone:w=>{if(c.overlay="book",w){let C=Us(),z=!nh(l),$=t.coins?_p(g,l,Q,C):0,ft=Ra(hs,mr);Q["book:"+l.id]=C,$&&(Bn(A,$),lt()),I.stats["read:"+l.id]||ye("books_read"),ye("read:"+l.id),ye("books"),c.dirtyMeta=!0,Ye(),wt($?`\u8B80\u61C2\u4E86\uFF01 +${$} \u91D1\u5E63`:z&&t.coins?"\u8B80\u61C2\u4E86\uFF01\uFF08\u4ECA\u5929\u7684\u8B80\u66F8\u91D1\u5E63\u9818\u5B8C\u4E86\uFF09":"\u8B80\u61C2\u4E86\uFF01"),xo=null;for(let it of Ra(hs,mr))ft.has(it)||wt(`\u6253\u958B\u65B0\u7684\u66F8\u4E86\uFF1A${Mu[it]}`)}else w===!1&&wt("\u518D\u8B80\u4E00\u6B21\u770B\u770B\uFF0C\u7B54\u6848\u5C31\u5728\u6545\u4E8B\u88E1\uFF01");yo()}})}let Vs=new Ss(new Vr(new Xe(1,1,1)),new Ms({color:14693675,transparent:!0,opacity:.7,depthWrite:!1}));Vs.visible=!1,ht.add(Vs);function _o(){let l=Q.build,x=v.area;if(Vs.visible=!!l&&e==="overworld",!Vs.visible)return;let M=x.r*2+1,w=x.down+x.up+1;Vs.scale.set(M,w,M),Vs.position.set(l.x+.5,l.y-x.down+w/2,l.z+.5)}let ih=()=>Q.build&&v.builds.find(l=>l.id===Q.build.id);function om(){let l=Q.build,x=[];if(!l)return x;for(let M of l.cells){let[w,C,z]=M.split(",").map(Number),$=gt.get(w,C,z);$&&x.push({x:w,y:C,z,id:m.get($).id})}return x}function Hs(l){let x=ih();St.bc.hidden=!x||e!=="overworld"||!c.started,x&&(St.bcEn.textContent=x.en,St.bcZh.textContent=x.zh,St.bcZh.hidden=!c.bcZh,St.bcZhb.textContent=c.bcZh?"\u85CF\u8D77\u4E2D\u6587":"\u4E2D\u6587\u63D0\u793A",St.bcRes.innerHTML="",l&&l.res.forEach(M=>St.bcRes.append(T("div",{class:M.ok?"ok":"no"},M.ok?"\u2713 ":"\u2717 ",T("span",{class:"en"},M.en),M.ok?"":`\uFF08${M.have}/${M.need}\uFF09`))))}function am(l){Q.build={id:l.id,x:Math.floor(c.p.x),y:Math.floor(c.p.y),z:Math.floor(c.p.z),cells:[]},c.bcZh=!1,c.dirtyMeta=!0,Re(),_o(),Hs(),Ye(),wt("\u7D05\u8272\u6846\u6846\u88E1\u5C31\u662F\u59D4\u8A17\u7684\u7BC4\u570D\u3002\u770B\u5DE6\u4E0A\u89D2\u7684\u82F1\u6587\uFF0C\u84CB\u597D\u6309\u300C\u5B8C\u6210\u300D")}function Xy(){Q.build=null,c.dirtyMeta=!0,_o(),Hs()}function lm(){let l=Q.build;l&&(Object.assign(l,{x:Math.floor(c.p.x),y:Math.floor(c.p.y),z:Math.floor(c.p.z)}),l.cells=l.cells.filter(x=>{let[M,w,C]=x.split(",").map(Number);return wu(l,v.area,M,w,C)}),c.dirtyMeta=!0,_o(),Hs(),wt("\u59D4\u8A17\u7684\u7BC4\u570D\u642C\u5230\u4F60\u7AD9\u7684\u5730\u65B9\u4E86\uFF08\u7D05\u8272\u6846\u6846\uFF09"))}function cm(){let l=Q.build,x=ih();if(!x)return;if(e!=="overworld"||Math.hypot(c.p.x-l.x,c.p.z-l.z)>v.area.r+16){wt("\u56DE\u5230\u7D05\u8272\u6846\u6846\u65C1\u908A\u518D\u6309\u300C\u5B8C\u6210\u300D");return}let M=bp(om(),x);if(Hs(M),!M.ok){wt("\u9084\u6C92\u84CB\u597D\uFF1A\u770B\u770B\u59D4\u8A17\u5361\u4E0A\u6253 \u2717 \u7684\u90A3\u5E7E\u9805");return}let w=Us();Q.buildDay={d:w,n:Eu(Q,w)+1},Q.build=null,Ma({id:"hwbuild:"+x.id,module:"reading",tkey:"\u5EFA\u7BC9\u59D4\u8A17",type:"build",local:!0},!0,x.en),t.coins&&Bn(A,x.coins|0);for(let C in x.items||{}){let z=Ke(N,C,x.items[C],y);for(let $=0;$<z;$++)xt(C,c.p.x,c.p.y+1,c.p.z)}ye("builds"),lt(),Lt(),c.dirtyMeta=!0,Ye(),_o(),Hs(),wt(`\u5EFA\u7BC9\u59D4\u8A17\u5B8C\u6210\uFF01 +${x.coins} \u91D1\u5E63\u3001`+Object.keys(x.items||{}).map(C=>`${m.name(C)} \xD7${x.items[C]}`).join("\u3001")),$e("trade")}St.bcSay.onclick=()=>{let l=ih();l&&rm(l.en)},St.bcZhb.onclick=()=>{c.bcZh=!c.bcZh,Hs()},St.bcHere.onclick=()=>lm(),St.bcDone.onclick=()=>cm(),_o();let fs=2,Va=_n("hw_minimap","on")!=="off";function qy(l){Va=l,ri("hw_minimap",l?"on":"off"),St.mini.hidden=!l}St.mini.hidden=!Va;function Yy(){let l=St.mini,x=l.getContext("2d");x.fillStyle="#D9D3C0",x.fillRect(0,0,l.width,l.height),st.draw(x,c.p.x,c.p.z,2,l.width,l.height),td(x,l.width/2,l.height/2,c.yaw,7,"#E0352B")}function sh(){let l=St.ov;l.innerHTML="",l.hidden=!1;let x=Math.max(240,Math.min(innerWidth-60,760)),M=Math.max(200,Math.min(innerHeight-200,540)),w=T("canvas",{class:"bigmap",width:x,height:M}),C=w.getContext("2d");C.fillStyle="#D9D3C0",C.fillRect(0,0,x,M);let{x0:z,z0:$}=st.draw(C,c.p.x,c.p.z,fs,x,M),ft=(he,_e)=>[(he-z)*fs,(_e-$)*fs],it=(he,_e,Pe,tn,fe)=>{let[Ft,ae]=ft(he,_e);Ft<-20||ae<-20||Ft>x+20||ae>M+20||(C.fillStyle=tn,C.strokeStyle=tn,C.lineWidth=3,fe==="roof"?(C.beginPath(),C.moveTo(Ft-8,ae+1),C.lineTo(Ft,ae-7),C.lineTo(Ft+8,ae+1),C.fill(),C.fillRect(Ft-5,ae+1,10,7)):fe==="ring"?(C.beginPath(),C.arc(Ft,ae,6,0,7),C.stroke()):C.fillRect(Ft-5,ae-5,10,10),C.font="bold 12px sans-serif",C.textAlign="center",C.strokeStyle="#EFEBDD",C.strokeText(Pe,Ft,ae-11),C.fillStyle="#26302A",C.fillText(Pe,Ft,ae-11))},vt=Math.max(x,M)/fs;for(let he of L.villages.around(c.p.x-vt,c.p.z-vt,c.p.x+vt,c.p.z+vt))st.explored(he.x,he.z)&&it(he.x,he.z,"\u6751\u838A","#8C5A3A","roof");for(let he of st.portals.values())it(he.x+.5,he.z+.5,he.name.replace("\u50B3\u9001\u9580\u30FB",""),"#5B3F8C","ring");it(qt.x,qt.z,"\u51FA\u751F\u9EDE","#3E6B3A"),c.bed&&it(c.bed.x+.5,c.bed.z+.5,"\u5E8A","#E0352B");let[Vt,ue]=ft(c.p.x,c.p.z);td(C,Vt,ue,c.yaw,9,"#E0352B"),l.append(T("div",{class:"panel map"},T("div",{class:"p-head"},T("h2",{},"\u5730\u5716"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Re},"\xD7")),w,T("div",{class:"row"},T("button",{class:"btn small",onclick:()=>{fs=Math.min(6,fs+1),sh()}},"\u653E\u5927"),T("button",{class:"btn small",onclick:()=>{fs=Math.max(1,fs-1),sh()}},"\u7E2E\u5C0F"),T("label",{class:"set inline"},T("input",{type:"checkbox",checked:Va?!0:null,onchange:he=>qy(he.target.checked)}),"\u89D2\u843D\u5C0F\u5730\u5716")),T("p",{class:"muted"},"\u53EA\u756B\u5F97\u51FA\u4F60\u53BB\u904E\u7684\u5730\u65B9\u3002\u7D05\u8272\u7BAD\u982D\u662F\u4F60\uFF1B\u5713\u5708\u662F\u50B3\u9001\u9580\u3002")))}function $y(){let l=St.ov;l.innerHTML="",l.hidden=!1;let x=F.filter(w=>I.done[w.id]).length,M=T("div",{class:"ach-list"});F.forEach(w=>{let C=!!I.done[w.id];M.append(T("div",{class:"ach-item"+(C?" done":"")},T("i",{class:"badge"}),T("div",{},T("b",{},w.name_zh),T("small",{},w.desc_zh+(C?"\u3000\u2713":`\uFF08${Ng(I,w)}/${w.need}\uFF09`)+(w.coins?`\u3000\u734E\u52F5 ${w.coins} \u91D1\u5E63`:"")))))}),l.append(T("div",{class:"panel"},T("div",{class:"p-head"},T("h2",{},`\u6210\u5C31\u3000${x} / ${F.length}`),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Re},"\xD7")),T("p",{class:"muted"},t.coins?"\u6709\u4E9B\u6210\u5C31\u6703\u9001\u91D1\u5E63\u3002":"\u5275\u9020\u6A21\u5F0F\u7684\u6210\u5C31\u4E0D\u9001\u91D1\u5E63\u3002"),M))}async function Zy(l){c.travelling||(c.travelling=!0,mo(!0),th(),Hn(),wt(l==="shadow"?"\u7A7F\u904E\u6697\u5F71\u50B3\u9001\u9580\u2026":"\u56DE\u5230\u539F\u672C\u7684\u4E16\u754C\u2026"),await Ye(!0),ri("hw_dim",l),c.resetting=!0,location.reload())}function rh(){let l=c.boss;l&&(St.bossName.textContent=`\u932F\u984C\u9B54\u9F8D\u30FB\u7B2C ${l.st.phase+1}\uFF0F3 \u968E\u6BB5\uFF1A${ya[l.st.phase].name_zh}`,St.bossHp.style.width=Math.max(0,l.st.hp/xa*100)+"%")}function jy(l){if(e!=="shadow"||I.stats.dragon)return;let x=Mi,M=Math.hypot(c.p.x-x.x,c.p.z-x.z);if(!c.boss&&M<60&&gt.ready(x.x,x.z)){let z=Kg();ht.add(z),c.boss={g:z,st:jg(),p:{x:x.x+.5,y:bi+1.5,z:x.z+.5},m:{kind:"boss",id:-1},t:0}}let w=c.boss;if(!w)return;w.t+=l,w.g.position.set(w.p.x,w.p.y+Math.sin(w.t*1.6)*.25,w.p.z),w.g.rotation.y=Math.atan2(-(c.p.x-w.p.x),-(c.p.z-w.p.z)),Qg(w.g,w.t,l);let C=M<28;C===St.bossbar.hidden&&(St.bossbar.hidden=!C,C&&(rh(),w.greeted||(w.greeted=!0,wt("\u932F\u984C\u9B54\u9F8D\u51FA\u73FE\u4E86\uFF01\u9EDE\u7260\u5C31\u6703\u51FA\u984C\uFF0C\u7B54\u5C0D\u624D\u6253\u5F97\u5230"))))}function Jy(){let l=c.boss;if(!l||l.busy)return;l.busy=!0,Hn(),document.pointerLockElement&&document.exitPointerLock(),c.overlay="ask";let x=ya[l.st.phase],M=oi().slice(0,40).sort(()=>Math.random()-.5);Sa(St.ov,{ids:l.st.retry.concat(M),types:x.types,modules:x.modules,title:`\u932F\u984C\u9B54\u9F8D\u30FB${x.name_zh}`,okText:"\u7B54\u5C0D\u4E86\uFF01\u9B54\u9F8D\u88AB\u6253\u4E2D\u4E86",onDone:(w,C,z)=>{c.overlay=null,l.busy=!1,w!=null&&um(w,C,z&&z.id)}})}function um(l,x,M){let w=c.boss;if(!w)return;let C=Jg(w.st,l,x,M);if(!l){let z=c.p.x-w.p.x,$=c.p.z-w.p.z,ft=Math.hypot(z,$)||1;c.v.x=z/ft*8,c.v.z=$/ft*8,c.v.y=5,wt("\u9B54\u9F8D\u62CD\u62CD\u7FC5\u8180\u628A\u4F60\u5439\u958B\u4E86\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01"),rh();return}if(w.g.userData.hitT=.3,$e("hit","stone"),C.done){Ky();return}C.phaseUp!=null?(tx(w.g,C.phaseUp),wt(`\u9B54\u9F8D\u63DB\u4E86\u984F\u8272\uFF01\u7B2C ${C.phaseUp+1} \u968E\u6BB5\uFF1A${ya[C.phaseUp].name_zh}`)):wt(x?"\u6253\u5B57\u984C\uFF01\u9B54\u9F8D\u88AB\u5927\u5927\u6253\u4E2D\u4E86\uFF01":"\u7B54\u5C0D\u4E86\uFF01\u9B54\u9F8D\u88AB\u6253\u4E2D\u4E86\uFF01"),rh()}function Ky(){ht.remove(c.boss.g),c.boss=null,St.bossbar.hidden=!0,t.coins&&(Bn(A,pd),lt()),ye("dragon"),Ye(),Qy()}function Qy(){Hn(),document.pointerLockElement&&document.exitPointerLock(),c.overlay="ending";let l=St.ov;l.innerHTML="",l.hidden=!1;let x=["\u932F\u984C\u9B54\u9F8D\u300C\u5657\u300D\u7684\u4E00\u8072\uFF0C\u8B8A\u56DE\u4E00\u672C\u5C0F\u5C0F\u7684\u932F\u984C\u672C\u3002","\u88E1\u9762\u7684\u6BCF\u4E00\u984C\uFF0C\u4F60\u90FD\u5B78\u6703\u4E86\u3002","","\u4E3B\u89D2\u3000\u4F60","\u5192\u96AA\u3000\u65B9\u584A\u4E16\u754C\u30FB\u52C7\u8005\u5CF6\u4E94\u500B\u50B3\u9001\u9580\u30FB\u6697\u5F71\u754C","\u7DF4\u7FD2\u3000\u55AE\u5B57\u30FB\u6587\u6CD5\u30FB\u53E5\u578B\u30FB\u7247\u8A9E","\u5925\u4F34\u3000\u6751\u6C11\u30FB\u5C0F\u99AC\u30FB\u7926\u8ECA\u30FB\u4E00\u652F\u91E3\u7AFF","",t.coins?`\u734E\u52F5\u3000${pd} \u91D1\u5E63`:"","","\u8B1D\u8B1D\u4F60\u4E00\u8DEF\u7DF4\u7FD2\u82F1\u6587\u3002","\u4E16\u754C\u9084\u5728\uFF0C\u7E7C\u7E8C\u84CB\u4F60\u7684\u57CE\u5821\u5427\uFF01"];l.append(T("div",{class:"ending"},T("div",{class:"paper sun"}),T("div",{class:"paper hill"}),T("div",{class:"paper hill b"}),T("div",{class:"credits"},T("h1",{},"\u65B9\u584A\u4E16\u754C\u50B3\u8AAA"),x.map(M=>T("p",{},M)),T("button",{class:"btn big",onclick:Re},"\u7E7C\u7E8C\u5192\u96AA"))))}function t_(l){c.riddleBusy||(c.riddleBusy=!0,Hn(),document.pointerLockElement&&document.exitPointerLock(),c.overlay="ask",Sa(St.ov,{ids:oi().slice(0,20),types:["en2zh","zh2en","zh2en-type","phrase-fill"],title:"\u82F1\u6587\u5716\u66F8\u9928\u7684\u9580\uFF1A\u7B54\u5C0D\u5C31\u6703\u6253\u958B",okText:"\u7B54\u5C0D\u4E86\uFF01\u9580\u6162\u6162\u6253\u958B\u4E86",onDone:x=>{if(c.overlay=null,c.riddleBusy=!1,!x){x===!1&&wt("\u9580\u9084\u9396\u8457\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01");return}for(let M=-2;M<=2;M++){let w=m.get(gt.get(l.x,l.y+M,l.z));w&&w.interact==="riddle"&&gt.set(l.x,l.y+M,l.z,0)}ye("library"),c.dirtyMeta=!0,$e("door")}}))}function e_(){if(!I.stats.village&&e==="overworld"){for(let l of L.villages.around(c.p.x-30,c.p.z-30,c.p.x+30,c.p.z+30))if(Math.hypot(l.x-c.p.x,l.z-c.p.z)<22){ye("village");break}}for(let l of hd(O,d,tt,Us())){if(c.dirtyMeta=!0,l.kind==="tut"){$e("pickup"),O.tut.done&&wt("\u65B0\u624B\u6559\u5B78\u5B8C\u6210\u4E86\uFF01\u63A5\u4E0B\u4F86\u770B\u300C\u624B\u518A\u300D\u7684\u4E3B\u7DDA");continue}let x=t.coins?l.q.coins|0:0;x&&(Bn(A,x),lt()),wt((l.kind==="main"?"\u4E3B\u7DDA\u5B8C\u6210\uFF1A"+l.q.title:"\u4ECA\u65E5\u4EFB\u52D9\u5B8C\u6210\uFF1A"+l.q.text)+(x?`\u3000+${x} \u91D1\u5E63`:""))}oh()}function n_(l){if(l==="lair")return e==="shadow"?{x:Mi.x+.5,z:Mi.z+.5}:null;if(e!=="overworld")return null;if(l==="stele"&&qt.stele)return{x:qt.stele.x+.5,z:qt.stele.z+.5};if(l==="portal"&&qt.portal)return{x:qt.portal.x+.5,z:qt.portal.z+.5};if(l==="village"){if(!c.vilHint||Date.now()-c.vilHint.t>3e3){let x=null,M=1/0;for(let w of L.villages.around(c.p.x-400,c.p.z-400,c.p.x+400,c.p.z+400)){let C=Math.hypot(w.x-c.p.x,w.z-c.p.z);C<M&&(M=C,x=w)}c.vilHint={t:Date.now(),v:x}}return c.vilHint.v?{x:c.vilHint.v.x,z:c.vilHint.v.z}:null}return null}let hm="";function oh(l){let x=!O.tut.done&&d.tutorial[O.tut.step],M=ud(O,d),w=x||M,C=x?O.tut.step+(c.touch?"t":"d"):"";if((l||C!==hm)&&(hm=C,St.tut.hidden=!x,St.tut.innerHTML="",x&&St.tut.append(T("b",{},`\u65B0\u624B\u6559\u5B78 ${O.tut.step+1}/${d.tutorial.length}`),T("span",{},x.text),T("small",{},c.touch?x.touch:x.desk),T("button",{class:"link",onclick:()=>{ru(O,d),c.dirtyMeta=!0,oh(!0)}},"\u8DF3\u904E\u6559\u5B78"))),St.obj.hidden=!w||!c.started,!w)return;c.objTarget=n_(w.hint),St.objArrow.hidden=!c.objTarget;let z=c.objTarget?Math.round(Math.hypot(c.objTarget.x-c.p.x,c.objTarget.z-c.p.z)):0;St.objText.textContent=(x?"":"\u4E3B\u7DDA\uFF1A")+(x?x.text:M.text)+(c.objTarget&&z>4?`\uFF08\u7D04 ${z} \u683C\uFF09`:"")}function i_(){let l=St.ov;l.innerHTML="",l.hidden=!1;let x=T("div",{class:"quest-list"});d.main.forEach((w,C)=>x.append(T("div",{class:"quest-item"+(C<O.main?" done":C===O.main?" cur":"")},T("b",{},(C<O.main?"\u2713 ":"")+w.title),T("small",{},w.text+(w.coins&&t.coins?`\u3000\u734E\u52F5 ${w.coins} \u91D1\u5E63`:"")))));let M=T("div",{class:"quest-list"});(O.daily?O.daily.picks:[]).forEach(w=>{let C=d.daily.find($=>$.id===w),z=O.daily.done.includes(w);M.append(T("div",{class:"quest-item"+(z?" done":" cur")},T("b",{},(z?"\u2713 ":"")+C.text),T("small",{},`${z?C.need:fd(O,d,tt,w)} / ${C.need}`+(C.coins&&t.coins?`\u3000\u734E\u52F5 ${C.coins} \u91D1\u5E63`:""))))}),l.append(T("div",{class:"panel"},T("div",{class:"p-head"},T("h2",{},"\u5192\u96AA\u624B\u518A"),T("button",{class:"x","aria-label":"\u95DC\u9589",onclick:Re},"\xD7")),T("h3",{},"\u4ECA\u65E5\u4EFB\u52D9\uFF08\u6BCF\u5929\u63DB 3 \u500B\uFF09"),M,T("h3",{},`\u4E3B\u7DDA\u3000${Math.min(O.main,d.main.length)} / ${d.main.length}`),x,T("p",{class:"muted"},O.tut.done?"\u65B0\u624B\u6559\u5B78\u53EF\u4EE5\u5728\u300C\u8A2D\u5B9A\u300D\u91CD\u65B0\u770B\u3002":`\u65B0\u624B\u6559\u5B78\u9032\u884C\u4E2D\uFF1A\u7B2C ${O.tut.step+1} \u6B65`))),setTimeout(()=>{let w=l.querySelector(".quest-item.cur");w&&w.scrollIntoView&&w.scrollIntoView({block:"nearest"})},0)}function fm(){Fu||!Wt.requestPointerLock||Wt.requestPointerLock()}addEventListener("keydown",l=>{if(l.target&&l.target.tagName==="INPUT")return;let x=l.key.toLowerCase();if(x==="e"){c.overlay==="inv"?Re():!c.overlay&&an("inv"),l.preventDefault();return}if(c.overlay!=="dead"&&!(c.overlay==="ask"||c.overlay==="quest")){if(x==="escape"&&_t.run&&!c.overlay){fo();return}if(x==="escape"&&c.overlay){c.overlay==="quiz"?(St.ov.hidden=!0,St.ov.innerHTML="",c.overlay=null):Re();return}if(!c.overlay){if(x==="shift"&&c.ride){mo();return}c.keys[x]=!0,l.code==="Space"&&(c.keys[" "]=!0,l.preventDefault()),x>="1"&&x<="9"&&(c.sel=+x-1,Lt()),x==="f"&&Bp(),x==="v"&&zp(),x==="m"&&an("map"),x==="k"&&an("ach"),x==="j"&&an("quests")}}}),addEventListener("keyup",l=>{c.keys[l.key.toLowerCase()]=!1,l.code==="Space"&&(c.keys[" "]=!1)}),addEventListener("blur",()=>{c.keys={},Hn()}),Wt.addEventListener("mousedown",l=>{if(!(c.touch||c.overlay)){if(document.pointerLockElement!==Wt){fm();return}if(l.button===0){let x=os("center");if(x){as(x);return}c.mining.active=!0,c.mining.src="center"}if(l.button===2){let x=os("center");if(x&&x.kind==="vehicle"){Xu(x.veh);return}if(x&&x.kind==="robot"){dr();return}if(go("bow")){za();return}ur($n("center")),c.placeRepeat=.3,c.rightHeld=!0}}}),addEventListener("mouseup",l=>{l.button===0&&Hn(),l.button===2&&(c.rightHeld=!1,c.charge&&Ba("center"))}),Wt.addEventListener("contextmenu",l=>l.preventDefault()),addEventListener("mousemove",l=>{document.pointerLockElement===Wt&&(c.yaw-=l.movementX*.0024,c.pitch=Math.max(-1.55,Math.min(1.55,c.pitch-l.movementY*.0024*(c.invert?-1:1))))}),addEventListener("wheel",l=>{c.overlay||c.touch||(c.sel=(c.sel+(l.deltaY>0?1:8))%9,Lt())},{passive:!0}),document.addEventListener("pointerlockchange",()=>{St.root.classList.toggle("locked",document.pointerLockElement===Wt)});let vo=new Map;function s_(l){c.touch!==l&&(c.touch=l,St.root.classList.toggle("touch",l),document.body.classList.toggle("is-touch",l))}St.root.classList.toggle("touch",c.touch),document.body.classList.toggle("is-touch",c.touch),Wt.addEventListener("pointerdown",l=>{if(l.pointerType!=="touch"||(s_(!0),c.overlay))return;if(l.preventDefault(),(document.body.classList.contains("lefty")?l.clientX>innerWidth*.6:l.clientX<innerWidth*.4)&&l.clientY>innerHeight*.35&&!c.joy.active){c.joy={x:0,y:0,active:!0,id:l.pointerId,ox:l.clientX,oy:l.clientY},St.joy.style.transform=`translate(${l.clientX-60}px, ${l.clientY-60}px)`,St.joy.hidden=!1,St.knob.style.transform="translate(0px,0px)",vo.set(l.pointerId,{kind:"joy"});return}let x={kind:"look",x:l.clientX,y:l.clientY,sx:l.clientX,sy:l.clientY,t0:performance.now(),drag:!1,hold:!1,bow:go("bow")};x.timer=setTimeout(()=>{if(x.drag)return;if(x.bow){x.charging=za(x.t0);return}let M=os("screen",x.x,x.y);if(M&&M.kind==="vehicle"){qu(M.veh),x.vehHit=!0;return}x.hold=!0,c.mining.active=!0,c.mining.src="screen",c.mining.sx=x.x,c.mining.sy=x.y},280),vo.set(l.pointerId,x),c.touchPress=x},{passive:!1}),addEventListener("pointermove",l=>{let x=vo.get(l.pointerId);if(!x)return;if(x.kind==="joy"){let C=l.clientX-c.joy.ox,z=l.clientY-c.joy.oy,$=Math.hypot(C,z),ft=55;$>ft&&(C*=ft/$,z*=ft/$),c.joy.x=C/ft,c.joy.y=z/ft,St.knob.style.transform=`translate(${C}px,${z}px)`;return}let M=l.clientX-x.x,w=l.clientY-x.y;x.x=l.clientX,x.y=l.clientY,!x.drag&&!x.charging&&Math.hypot(x.x-x.sx,x.y-x.sy)>12&&(x.drag=!0,clearTimeout(x.timer),x.hold&&(Hn(),x.hold=!1)),x.drag?(c.yaw-=M*.0055,c.pitch=Math.max(-1.55,Math.min(1.55,c.pitch-w*.0055*(c.invert?-1:1)))):x.hold&&(c.mining.sx=x.x,c.mining.sy=x.y)});let dm=l=>{let x=vo.get(l.pointerId);if(x){if(vo.delete(l.pointerId),c.touchPress===x&&(c.touchPress=null),x.kind==="joy"){c.joy={x:0,y:0,active:!1},St.joy.hidden=!0;return}if(clearTimeout(x.timer),x.hold)Hn();else if(x.charging)Ba("screen",x.x,x.y);else if(!x.drag&&performance.now()-x.t0<280&&!c.overlay&&N.slots[c.sel]&&N.slots[c.sel].id==="bow")ur($n("screen",x.x,x.y));else if(!x.drag&&performance.now()-x.t0<280&&!c.overlay){let M=os("screen",x.x,x.y);M&&M.kind==="vehicle"?Xu(M.veh):M?as(M):ur($n("screen",x.x,x.y))}}};addEventListener("pointerup",dm),addEventListener("pointercancel",dm);let pm=(l,x,M)=>{l.addEventListener("pointerdown",w=>{w.preventDefault(),w.stopPropagation(),x()}),l.addEventListener("pointerup",M),l.addEventListener("pointercancel",M),l.addEventListener("pointerleave",M)};pm(St.bJump,()=>{c.jumpHeld=!0},()=>{c.jumpHeld=!1}),pm(St.bDown,()=>{c.downHeld=!0},()=>{c.downHeld=!1}),St.bFly.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),Bp()}),St.bPlace.addEventListener("pointerdown",l=>{if(l.preventDefault(),l.stopPropagation(),go("bow")){za();return}ur($n("center"))}),["pointerup","pointercancel","pointerleave"].forEach(l=>St.bPlace.addEventListener(l,()=>{c.charge&&Ba("center")})),document.addEventListener("touchmove",l=>{l.target.closest(".scroll, .panel")||l.preventDefault()},{passive:!1}),["gesturestart","gesturechange","dblclick"].forEach(l=>document.addEventListener(l,x=>x.preventDefault(),{passive:!1})),St.start.hidden=!1,St.go.onclick=()=>{St.start.hidden=!0,c.started=!0,c.paused=!1,St.root.classList.add("started"),Hs(),c.touch||fm()};async function Ye(l){if(c.resetting)return;c.ride&&c.ride.veh&&(c.ride.veh.p={x:c.p.x,y:c.p.y,z:c.p.z},c.ride.veh.yaw=c.ride.yaw);let x={hw_meta:{v:1,seed:k,time:c.time,build:Nu},hw_player:{dims:Object.assign({},c.dimPos,{[e]:{x:c.p.x,y:c.p.y,z:c.p.z,yaw:c.yaw}}),x:c.p.x,y:c.p.y,z:c.p.z,yaw:c.yaw,pitch:c.pitch,fly:c.fly,sel:c.sel,hp:yt.hp,bed:c.bed,armor:c.armor,armorDur:c.armorDur,horse:c.horseMob&&!c.horseMob.gone?{x:c.horseMob.p.x,y:c.horseMob.p.y,z:c.horseMob.p.z,saddled:!!c.horseMob.saddled}:c.horse,pets:gp(Me.list).concat(c.petsPending).slice(0,ir)},hw_inventory:ma(N),hw_coins:Hg(A),[i("hw_furnaces")]:Y,[i("hw_chests")]:Object.fromEntries(Object.entries(ut).map(([M,w])=>[M,ma(w)])),[i("hw_crops")]:Tt,hw_quests:Q,hw_portal_claimed:ot.slice(-200),hw_ach:I,hw_story:O,[i("hw_vehicles")]:c.vehicles.map(M=>({kind:M.kind,x:M.p.x,y:M.p.y,z:M.p.z,yaw:M.yaw,wy:M.y,st:M.st?{x:M.st.x,y:M.st.y,z:M.st.z,shape:M.st.shape,from:M.st.from,s:M.st.s}:null}))};Object.assign(x,Ry()),st.dirty&&(l||Date.now()-(c.mapSavedAt||0)>3e4)&&(x[i("hw_map")]=st.serialize(),c.mapSavedAt=Date.now());for(let M of c.dirty){let w=U.get(M);w&&(x[s+M]=gd(w))}c.dirty.clear(),c.dirtyMeta=!1;try{await lu(x),c.lastSave=Date.now()}catch(M){console.warn("save failed",M),!c.quotaWarned&&M&&(M.name==="QuotaExceededError"||/quota/i.test(M.message||""))&&(c.quotaWarned=!0,wt("\u5B58\u6A94\u7A7A\u9593\u4E0D\u5920\u4E86\uFF01\u8ACB\u5230\u300C\u8A2D\u5B9A\u300D\u532F\u51FA\u4E16\u754C\u5099\u4EFD\uFF0C\u6216\u8ACB\u5927\u4EBA\u6E05\u4E00\u4E0B\u700F\u89BD\u5668\u7A7A\u9593"))}}setInterval(()=>{c.started&&Ye()},8e3),document.addEventListener("visibilitychange",()=>{document.hidden&&c.started&&Ye(!0),document.hidden||ho()}),addEventListener("storage",l=>{l.key===wi.default.KEY&&ho()}),addEventListener("pagehide",()=>{c.started&&Ye(!0)}),c.stats={mined:0,placed:0};function mm(){let l=innerWidth,x=innerHeight;te.setSize(l,x,!1),pt.aspect=l/x,pt.updateProjectionMatrix()}addEventListener("resize",mm),mm(),lt(),Lt(),rt(),wn(),t.creative&&(rs("#coinpill").hidden=!0,rs("#modebadge").hidden=!1,St.btnShop.hidden=!0,St.hearts.hidden=!0),(Array.isArray(E.vehs)?E.vehs:[]).forEach(l=>{l&&(l.kind==="boat"||l.kind==="minecart"&&l.st)&&Wu(l.kind,l,l.yaw||0,l.kind==="boat"?{y:l.wy}:{st:Object.assign({v:0,lastIn:0},l.st)})}),ao(),setInterval(ao,6e4),Vu(),e==="shadow"&&(ye("shadow"),setTimeout(()=>wt("\u9019\u88E1\u662F\u6697\u5F71\u754C\uFF01\u932F\u984C\u9B54\u9F8D\u5728\u524D\u9762\u7684\u5E73\u53F0\u4E0A\uFF1B\u56DE\u5BB6\u8D70\u9032\u5F8C\u9762\u7684\u50B3\u9001\u9580"),600)),addEventListener("pageshow",l=>{l.persisted&&Vu(),ho()}),ka(),ho();let gm=performance.now(),Ha=0,ah=0,r_=new me("#EFEBDD"),o_=new me("#22302F"),a_=new me("#E6B48C");function xm(l){requestAnimationFrame(xm);let x=(l-gm)/1e3;gm=l;let M=Math.min(.05,x);c.frames.push(x*1e3),c.frames.length>4e3&&c.frames.shift(),gt.update(c.p.x,c.p.z);let w=gt.ready(c.p.x,c.p.z);if(c.auto&&h_(M),c.started&&!c.overlay&&w&&c_(M),c.started&&w&&!c.travelling){let fe=m.get(gt.get(c.p.x,c.p.y+.2,c.p.z));fe&&fe.interact==="shadow_portal"?!c.portalLock&&t.portals&&(c.portalT=(c.portalT||0)+M,c.portalT>1&&Zy(e==="shadow"?"overworld":"shadow")):(c.portalLock=!1,c.portalT=0)}c.started&&!c.dead&&ip(yt,M)&&(rt(),c.dirtyMeta=!0),c.time=(c.time+M/Hw)%1;let C=c.time*Math.PI*2,z=Math.sin(C),$=e==="shadow"?.42:Math.min(1,Math.max(0,(z+.12)/.42));At.copy(o_).lerp(r_,$);let ft=Math.max(0,1-Math.abs(z)/.3)*($>.05?1:.4);if(At.lerp(a_,ft*.55),e==="shadow"&&At.set("#1C2620"),!(t.creative&&_n("hw_weather","on")==="off")?Xd(c.weather,M):c.weather.level=0,c.ambT=(c.ambT||0)+M,c.ambT>1){c.ambT=0;let fe=Math.floor(c.p.x),Ft=Math.floor(c.p.z),ae=!1;for(let ke=2;ke<14&&!ae;ke++)m.flat.opaque[gt.get(fe,Math.floor(c.p.y)+ke,Ft)]&&(ae=!0);c.underground=ae&&c.p.y<L.height(fe,Ft)-4,c.biome=L.biomeOf(fe,Ft),c.biome==="snowfield"&&e==="overworld"&&!I.stats.snowfield&&(ye("snowfield"),wt("\u4F86\u5230\u96EA\u539F\u4E86\uFF01\u51B0\u4E0A\u6ED1\u6ED1\u7684\uFF0C\u5C0F\u5FC3\u8D70"));let Fe=Hd({day:$,underground:c.underground});Fe!==c.musicScene&&(c.musicScene=Fe,zd(Gd[Fe]))}let vt=c.underground||e==="shadow"?null:qd(c.biome,c.weather),Vt=vt?c.weather.level:0;Vt&&At.lerp(c.rainSky||(c.rainSky=new me("#8E9590")),.45*Vt),Nt(M,pt.position,vt),Bd(vt==="rain"?Vt:0),Fs(c.overlay==="quiz"||c.overlay==="ask"||c.overlay==="quest"),Jt.uniforms.uDay.value=$*(1-.3*Vt),Jt.uniforms.uFog.value.set(...l_(At));let ue=co();c.eyeOff*=Math.pow(5e-4,M);let he=Fa();if(c.view==="tp"){let fe=Kr(ue,{x:-he.x,y:-he.y,z:-he.z},4,qn,ae=>m.flat.opaque[ae]===1),Ft=fe?Math.max(.4,fe.dist-.25):4;pt.position.set(ue.x-he.x*Ft,ue.y-he.y*Ft,ue.z-he.z*Ft)}else pt.position.set(ue.x,ue.y,ue.z);pt.rotation.set(c.pitch,c.yaw,0);let _e=pt.far*.8;if(ct.position.set(pt.position.x+Math.cos(C)*_e,pt.position.y+Math.sin(C)*_e,pt.position.z+.25*_e),ct.scale.setScalar(_e*.14),dt.position.set(pt.position.x-Math.cos(C)*_e,pt.position.y-Math.sin(C)*_e,pt.position.z-.25*_e),dt.scale.setScalar(_e*.1),ct.visible=dt.visible=e!=="shadow",Ot.visible=c.view==="tp",Ot.visible){Ot.position.set(c.p.x,c.p.y+(c.ride?py[c.ride.kind]:0),c.p.z),Ot.rotation.y=c.yaw;let fe=Math.hypot(c.v.x,c.v.z),Ft=Math.sin(l/120)*Math.min(1,fe/4)*.7;Ut.rotation.x=Ft,bt.rotation.x=-Ft,Bt.rotation.x=-Ft,ie.rotation.x=Ft;let ae=.35+.65*$;Ot.children.forEach(Fe=>Fe.material.color.copy(Fe.userData.base).multiplyScalar(ae))}for(let fe in W)W[fe].color.setScalar(.4+.6*$);Qp.color.setScalar(.5+.5*$);for(let fe in uo)uo[fe].color.copy(uo[fe].userData.base).multiplyScalar(.35+.65*$);c.ride&&c.ride.obj&&(c.ride.obj.position.set(c.p.x,c.p.y,c.p.z),c.ride.obj.rotation.y=c.ride.yaw,c.ride.obj.rotation.x=c.ride.pitch||0);let Pe=c.started&&!c.overlay?c.mining.active&&c.mining.src==="screen"?$n("screen",c.mining.sx,c.mining.sy):$n("center"):null;if(Pe){we.visible=!0;let fe=Gu(Pe.n);if(fe){let Ft=1,ae=1,Fe=1,ke=0,pn=0,Mn=0;for(let Yi of fe)Ft=Math.min(Ft,Yi[0]),ae=Math.min(ae,Yi[1]),Fe=Math.min(Fe,Yi[2]),ke=Math.max(ke,Yi[3]),pn=Math.max(pn,Yi[4]),Mn=Math.max(Mn,Yi[5]);we.scale.set(ke-Ft,pn-ae,Mn-Fe),we.position.set(Pe.x+(Ft+ke)/2,Pe.y+(ae+pn)/2,Pe.z+(Fe+Mn)/2)}else we.scale.set(1,1,1),we.position.set(Pe.x+.5,Pe.y+.5,Pe.z+.5)}else we.visible=!1;let tn=c.touchPress;if(Fy(!c.started||c.overlay||c.mining.active?null:c.touch?tn&&!tn.drag&&!tn.hold?$n("screen",tn.x,tn.y):null:Pe),c.mining.active&&Pe){let fe=Pe.x+","+Pe.y+","+Pe.z;fe!==c.mining.k&&(c.mining.k=fe,c.mining.t=0),c.mining.t+=M;let Ft=t.creative?m.get(Pe.n).hardness<0?1/0:t.breakTime:io(m.get(Pe.n),Wp()).time;if(Ft===1/0)V.visible=!1,c.mining.warned||(wt(m.name(Pe.n)+"\u6316\u4E0D\u52D5"),c.mining.warned=!0);else{c.mining.tick=(c.mining.tick||0)+M,c.mining.tick>.25&&(c.mining.tick=0,$e("hit",Os(m.get(Pe.n))));let ae=c.mining.t/Ft;V.visible=!0,V.position.copy(we.position),V.scale.copy(we.scale),V.material.map=de[Math.min(3,Math.floor(ae*4))],ae>=1&&(Ey(Pe),c.mining.k="",c.mining.t=0,V.visible=!1)}}else V.visible=!1,c.mining.active||(c.mining.warned=!1);if(c.rightHeld&&!c.overlay&&(c.placeRepeat-=M,c.placeRepeat<=0&&(ur($n("center")),c.placeRepeat=.25)),c.charge)if(c.overlay||!go("bow"))sm();else{let fe=vu((performance.now()-c.charge.t0)/1e3);St.chargeBar.style.width=Math.round(fe*100)+"%",St.charge.classList.toggle("full",fe>=_u)}if(u_(M),Gy(c.overlay?0:M),Ny(M,$),c.fish){let fe=jf(c.fish,M),Ft=N.slots[c.sel];!Ft||Ft.id!=="fishing_rod"||Math.hypot(c.p.x-c.fish.at.x,c.p.z-c.fish.at.z)>16?th():(fe==="bite"?(wt("\u9B5A\u4E0A\u9264\u4E86\uFF01\u5FEB\u9EDE\u4E00\u4E0B\uFF01"),$e("pickup")):fe==="escape"&&wt("\u9B5A\u6E9C\u8D70\u4E86\uFF0C\u518D\u7B49\u7B49\u770B"),Qu.position.set(c.fish.at.x,c.fish.at.y-.05+(c.fish.phase==="bite"?-.18:Math.sin(l/400)*.03),c.fish.at.z))}if(c.netT=(c.netT||0)+M,c.netT>.25&&(c.netT=0,et.sendState({x:c.p.x,y:c.p.y,z:c.p.z,yaw:c.yaw,dim:e,ride:c.ride?c.ride.kind:null})),c.started){c.lookAcc=(c.lookAcc||0)+Math.min(1,Math.abs(c.yaw-(c.lastYaw??c.yaw))+Math.abs(c.pitch-(c.lastPitch??c.pitch))),c.lastYaw=c.yaw,c.lastPitch=c.pitch;let fe=Math.hypot(c.p.x-(c.lastPx??c.p.x),c.p.z-(c.lastPz??c.p.z));fe<2&&(c.walkAcc=(c.walkAcc||0)+fe),c.lastPx=c.p.x,c.lastPz=c.p.z,c.storyT=(c.storyT||0)+M,c.storyT>.5&&(c.storyT=0,e_())}if(c.objTarget&&!St.objArrow.hidden){let fe=c.objTarget,Ft=Math.atan2(-(fe.x-c.p.x),-(fe.z-c.p.z))-c.yaw;St.objArrow.style.transform="rotate("+-Ft+"rad)"}if(c.started&&!document.hidden&&!c.dead&&(c.playT=(c.playT||0)+M,c.playT>1800&&(c.playT=0,St.rest.hidden=!1,$e("pickup"))),c.mapT=(c.mapT||0)+M,c.mapT>.3&&(c.mapT=0,st.scan(gt,c.mapDirty),Va&&Yy()),c.cropT=(c.cropT||0)+M,c.cropT>2){c.cropT=0;let fe=Date.now();for(let Ft in Tt){let[ae,Fe,ke]=Ft.split(",").map(Number);if(!gt.ready(ae,ke))continue;let pn=m.get(gt.get(ae,Fe,ke));if(!pn||!pn.crop){delete Tt[Ft];continue}let Mn=Rd(Tt[Ft].t,fe,Tt[Ft].wet);Mn>(pn.stage|0)&&(gt.set(ae,Fe,ke,m.num("wheat_"+Mn)),c.dirtyMeta=!0)}}Da(c.overlay?0:M,$,l),jy(c.overlay?0:M);for(let fe in Y){let Ft=Y[fe];Ft.jobs.length&&(jd(Ft,M),c.dirtyMeta=!0,c.overlay==="furnace"&&fe===Yn&&(c.furnUi=(c.furnUi||0)+M)>.5&&(c.furnUi=0,Be()))}te.render(ht,pt),Ha+=x,ah++,Ha>.5&&(St.dbg&&(St.dbg.textContent=`${Math.round(ah/Ha)} fps \xB7 \u5340\u584A ${gt.stats.loaded} \xB7 ${vg[L.biomeOf(Math.floor(c.p.x),Math.floor(c.p.z))]} \xB7 ${c.p.x.toFixed(1)}, ${c.p.y.toFixed(1)}, ${c.p.z.toFixed(1)}`),Ha=0,ah=0),!w&&c.started?St.loading.hidden=!1:St.loading.hidden=!0}function l_(l){let x=l.getHexString();return[parseInt(x.slice(0,2),16)/255,parseInt(x.slice(2,4),16)/255,parseInt(x.slice(4,6),16)/255]}function c_(l){let x=c.keys,M=(x.d?1:0)-(x.a?1:0),w=(x.w?1:0)-(x.s?1:0);c.joy.active&&(M=c.joy.x,w=-c.joy.y);let C=Math.min(1,Math.hypot(M,w));if(C>0){let Mn=Math.hypot(M,w);M=M/Mn*C,w=w/Mn*C}let z=-Math.sin(c.yaw),$=-Math.cos(c.yaw),ft=Math.cos(c.yaw),it=-Math.sin(c.yaw);if(c.ride&&c.ride.kind!=="horse"){zy(l,M,w,z,$,ft,it);return}let vt=x.control||!c.fly&&x.shift||c.joy.active&&C>.92,Vt=qn(c.p.x,c.p.y+.1,c.p.z),ue=qn(c.p.x,c.p.y+1,c.p.z),he=m.flat.liquid[Vt]===1||m.flat.liquid[ue]===1,_e=!c.fly&&(m.flat.climb[Vt]===2||m.flat.climb[ue]===2);_e!==!!c.climbing&&(c.climbing=_e,St.root.classList.toggle("climbing",_e));let Pe=c.fly?10:c.ride?8.5:he?2.6:vt?6.2:4.3,tn=(z*w+ft*M)*Pe,fe=($*w+it*M)*Pe,Ft=x[" "]||c.jumpHeld,ae=c.fly&&x.shift||c.downHeld;if(c.fly)c.v.x=tn,c.v.z=fe,c.v.y=((Ft?1:0)-(ae?1:0))*8;else{let Mn=c.onGround?qn(c.p.x,c.p.y-.05,c.p.z)===It&&!c.ride?2:14:5,Yi=1-Math.exp(-Mn*l);if(c.v.x+=(tn-c.v.x)*Yi,c.v.z+=(fe-c.v.z)*Yi,he)c.v.y-=9*l,c.v.y<-3&&(c.v.y=-3),Ft&&(c.v.y=3.4);else if(m.flat.climb[Vt]||m.flat.climb[ue]){let lh=_e,f_=ae||lh&&x.shift;c.v.y=Ft||!lh&&w>.1?3.2:f_?-3:lh?0:Math.max(c.v.y-28*l,-1.5),c.fallTop=c.p.y}else c.v.y-=28*l,c.v.y<-40&&(c.v.y=-40),Ft&&c.onGround&&(c.v.y=c.ride?10.5:8.6,c.onGround=!1)}let Fe=c.onGround,ke=Jc(c.p,c.v,l,kt,{canStep:!c.fly,grounded:c.onGround});if(c.onGround=ke.onGround,ke.stepped&&(c.eyeOff-=ke.stepped),c.fallTop==null||c.fly||he||c.onGround&&Fe?c.fallTop=c.p.y:c.onGround||(c.fallTop=Math.max(c.fallTop,c.p.y)),c.onGround&&!Fe){let Mn=ep(c.fallTop-c.p.y,{water:he,flying:c.fly});Mn&&(Yt(Mn),wt("\u54CE\u5440\uFF0C\u6454\u4E86\u4E00\u4E0B")),c.fallTop=c.p.y}let pn=Math.hypot(c.v.x,c.v.z);c.onGround&&!c.fly&&pn>1&&(c.stepT=(c.stepT||0)+l*pn,c.stepT>1.8&&(c.stepT=0,$e("step",Os(m.get(qn(c.p.x,c.p.y-.5,c.p.z)))))),c.p.y<-20&&(c.p={x:qt.x,y:qt.y+1,z:qt.z},c.v={x:0,y:0,z:0},c.fallTop=c.p.y)}function u_(l){let x=c.p.x,M=c.p.y+.9,w=c.p.z;for(let C=c.drops.length-1;C>=0;C--){let z=c.drops[C];z.age+=l;let $=x-z.p.x,ft=M-z.p.y,it=w-z.p.z,vt=Math.hypot($,ft,it);if(vt<1.5&&z.age>.25&&Ke(N,z.id,1,y)===0){ht.remove(z.s),c.drops.splice(C,1),c.dirtyMeta=!0,Lt(),$e("pickup");continue}if(vt<4.5&&z.age>.25?(z.v.x=$/vt*6,z.v.y=ft/vt*6,z.v.z=it/vt*6,z.p.x+=z.v.x*l,z.p.y+=z.v.y*l,z.p.z+=z.v.z*l):(z.v.y-=18*l,z.v.x*=.9,z.v.z*=.9,Jc(z.p,z.v,l,kt,{w:.25,h:.25})),z.age>300){ht.remove(z.s),c.drops.splice(C,1);continue}z.s.position.set(z.p.x,z.p.y+.2+Math.sin(z.age*3)*.06,z.p.z)}}c.auto=ku.get("auto")==="walk";let ym=0;function h_(l){c.started||St.go.click(),ym+=l,c.keys.w=!0,c.keys[" "]=ym%1.6<.15,c.yaw+=l*.08}window.HW={build:Nu,TEST:Fu,G:c,reg:m,inv:N,wallet:A,world:gt,Inv:ga,Aud:Vd,Amb:Yd,chests:ut,crops:Tt,Farm:kd,clickSlot:hn,MODE:n,RULE:t,switchMode:Hu,questState:Q,tradesJson:p,spawnVillagers:or,terr:L,claimPortalRewards:Vu,portals:G,claimedIds:ot,mobS:Me,mobDefs:Kt,spawnMob:Hi,hitMob:as,mobAt:os,surfaceY:Pn,health:yt,hurt:Yt,Health:op,furnaces:Y,Smelt:Qd,smeltList:Dt,recipes:_,craftCtx:Ae,breakInfo:io,start(){St.go.click()},state(){return{pos:{...c.p},coins:A.coins,inv:ma(N),loaded:gt.stats.loaded,stats:{...c.stats},overlay:c.overlay,fly:c.fly}},lookAt(l,x,M){let w=co(),C=l-w.x,z=x-w.y,$=M-w.z;c.yaw=Math.atan2(-C,-$),c.pitch=Math.atan2(z,Math.hypot(C,$))},target(){let l=$n("center");return l&&{x:l.x,y:l.y,z:l.z,n:l.n,face:l.face}},mine(l){l?(c.mining.active=!0,c.mining.src="center"):Hn()},use(){return ur($n("center"))},key(l,x){c.keys[l]=x},robot:{RB:_t,RW:Xi,Robot:Pp,grant:ho,RWO:Yu,stepS:$u,place:qp,open:dr,run:Kp,stop:fo,recall:jp,give:$p,takeAll:Zp,spawn(l,x,M,w=0){_t.out={x:l,y:x,z:M,d:w},ka()},state:()=>({given:_t.given,out:_t.out&&{..._t.out},r:_t.r&&{..._t.r},bag:Lu(_t.bag),size:_t.bag.slots.length,name:_t.name,running:!!_t.run,actions:_t.run?_t.run.m.state.actions:0,model:!!_t.obj,panel:!!_t.panel,hud:!_t.hud.hidden,caps:{...ti.caps}})},books:hs,booksJson:g,shootArrow:eh,Arch:hp,Pets:yp,petClick:nm,startCharge:za,releaseCharge:Ba,achDefs:F,buildsJson:v,Build:Sp,acceptBuild:am,buildDone:cm,buildHere:lm,buildCells:om,areaBox:Vs,open:an,close:Re,save:Ye,spawn:qt,dismount:mo,Rail:$f,ach:I,mapv:st,Fish:Qf,bump:ye,bank:X,net:et,backupData:kp,applyPrefs:Z,story:O,Story:dd,QJ:d,DIM:e,bossDamage:um,Shadow:id,hitVehicle:qu,rideVehicle:Xu,ghostState:()=>({visible:pr.visible,sy:Ju[0].scale.y,two:Ju[1].visible}),perf(){return{frames:c.frames.slice(),meshMs:gt.stats.meshMs.slice(),genMs:gt.stats.genMs.slice(),loaded:gt.stats.loaded}},resetPerf(){c.frames.length=0,gt.stats.meshMs.length=0,gt.stats.genMs.length=0},info:()=>({calls:te.info.render.calls,tris:te.info.render.triangles,geos:te.info.memory.geometries,objs:ht.children.length}),ready:()=>gt.ready(c.p.x,c.p.z)},requestAnimationFrame(xm)}function $w(){let n=rs("#ui"),t=e=>n.querySelector(e);return ku.get("debug")!==null&&(t("#dbg").hidden=!1),{root:n,coins:t("#coins"),armor:t("#armorhud"),hearts:t("#hearts"),flash:rs("#hurt"),hotbar:t("#hotbar"),selName:t("#selname"),ov:rs("#ov"),toasts:t("#toasts"),btnInv:t("#b-inv"),btnSnd:t("#b-snd"),btnShop:t("#b-shop"),btnSet:t("#b-set"),btnView:t("#b-view"),bRide:t("#b-ride"),bMap:t("#b-map"),bAch:t("#b-ach"),mini:t("#minimap"),bossbar:t("#bossbar"),bossName:t("#bossname"),bossHp:t("#bosshp"),obj:t("#objective"),rest:t("#restcard"),restOk:t("#restok"),learnPill:t("#learnpill"),learnCnt:t("#learncnt"),learnBar:t("#learnbar"),objArrow:t("#objarrow"),objText:t("#objtext"),tut:t("#tutorial"),bQuest:t("#b-quest"),charge:t("#charge"),chargeBar:t("#chargebar"),bc:t("#buildcard"),bcEn:t("#bc-en"),bcZh:t("#bc-zh"),bcRes:t("#bc-res"),bcSay:t("#bc-say"),bcZhb:t("#bc-zhb"),bcHere:t("#bc-here"),bcDone:t("#bc-done"),joy:t("#joy"),knob:t("#knob"),bJump:t("#b-jump"),bFly:t("#b-fly"),bPlace:t("#b-place"),bDown:t("#b-down"),start:rs("#start"),go:rs("#go"),dbg:t("#dbg").hidden?null:t("#dbg"),loading:t("#loading")}}Yw().catch(n=>{console.error(n);let t=document.getElementById("err");t&&(t.hidden=!1,t.textContent="\u8F09\u5165\u5931\u6557\uFF1A"+n.message)});})();
