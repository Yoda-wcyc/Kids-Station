"use strict";
const $=id=>document.getElementById(id);
const {sin,cos,PI,round,abs,sqrt}=Math, rad=PI/180;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const ink="#263445",gold="#ffd166",blue="#186caa",red="#b53742",white="#fff";
const labNo=Number(document.currentScript.dataset.no);
const labBand=KidsLabs.band(KidsGrades.lock());
const labSource=new URLSearchParams(location.search).get("from");
const labSubject=["science","math","geo","social"].includes(labSource);
const labBack="../index.html"+(labSubject?"#s/"+labSource+"/learn":labSource==="parent"?"#parent":"");
const nav='<nav><a href="'+labBack+'">'+KidsTheme.icon("home","🏠")+' 回學習站</a><a href="index.html'+(labSubject?'?from='+labSource:'')+'">教具目錄</a></nav>';
if(!KidsLabs.allowed(labNo,labBand)){
 window.stop();
 document.title="別的年級的教具";
 document.body.innerHTML=nav+"<h1>這個教具不在你的年級</h1>";
}
addEventListener("pageshow",e=>{
 if(e.persisted && labBand!==KidsLabs.band(KidsGrades.lock())) location.reload();
});
let ctx,advanced=labNo!==2 && (labBand?labBand==="J":location.hash==="#junior"),refresh,stage;
const foot='<footer>客服信箱 iamtwispin@gmail.com<br>© 尤達研究工作室（Yoda Research）</footer>';
function line(points,color=ink,w=3,fill=null){
 ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
 if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
 if(w){ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke()}
}
function dot(x,y,r,color,edge="",width=2){
 ctx.beginPath();ctx.arc(x,y,r,0,2*PI);ctx.fillStyle=color;ctx.fill();
 if(edge){ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke()}
}
function label(t,x,y,c=ink,size=21){
 ctx.font="bold "+size+"px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle=c;ctx.fillText(t,x,y)
}
function bg(c){ctx.fillStyle=c;ctx.fillRect(0,0,480,340)}
function sky(){
 bg("#14294a");for(let i=0;i<55;i++)dot((i*137)%480,(i*i*13)%340,1+i%2,"#ffffff66")
}
function lab({hint,help,tasks,controls,draw,drag,three=false}){
 document.body.innerHTML=nav+'<header><h1>'+document.title+'</h1><div class="row" id="level"></div></header><main><section><canvas id="stage" width="1440" height="1020"></canvas><div id="result" role="status"></div><small>大小和距離不照比例</small></section><section><div id="controls"></div><h2>試試看 <small id="count"></small></h2><ul aria-live="polite">'+tasks.map(t=>'<li>○ '+t+'</li>').join('')+'</ul></section></main><details><summary>怎麼玩？為什麼？</summary><p>'+help+'</p></details>'+foot;
 stage=$("stage");stage.setAttribute("aria-label",hint);
 if(!three){ctx=stage.getContext("2d");ctx.scale(3,3);ctx.lineCap=ctx.lineJoin="round"}
 const sync=[],done=new Set();
 refresh=()=>{
  sync.forEach(f=>f());
  const [result,...checks]=draw();
  $("result").textContent=result;stage.setAttribute("aria-label",hint+"。"+result);
  checks.forEach((ok,i)=>{if(ok&&!done.has(i)){done.add(i);document.querySelectorAll("li")[i].textContent="✓ 完成　"+tasks[i];document.querySelectorAll("li")[i].className="done"}});
  $("count").textContent=done.size+" / 3"
 };
 function choices(title,options,get,set,parent=$("controls"),visible=()=>true){
  const group=document.createElement("fieldset");group.innerHTML=(title?"<legend>"+title+"</legend>":"")+'<div class="row"></div>';parent.append(group);
  sync.push(()=>group.hidden=!visible());
  options.forEach((name,i)=>{
   const b=document.createElement("button");b.textContent=name;group.lastChild.append(b);
   b.onclick=()=>{set(i);refresh()};
   sync.push(()=>b.setAttribute("aria-pressed",String(get()===i)))
  })
 }
 function range(title,min,max,step,get,set,format=x=>x,visible=()=>true){
  const box=document.createElement("label");box.innerHTML=title+'<output></output><input type="range">';$("controls").append(box);
  const input=box.lastChild;Object.assign(input,{min,max,step});input.setAttribute("aria-label",title);
  input.oninput=()=>{set(+input.value);refresh()};
  sync.push(()=>{box.hidden=!visible();input.value=get();box.firstElementChild.textContent=format(get())})
 }
 choices("",["國小","國中"],()=>+advanced,i=>advanced=!!i,$("level"));
 if(labBand && labNo!==2){
  const other=$("level").querySelectorAll("button")[+!advanced];
  other.hidden=other.disabled=true;
 }
 controls(choices,range);
 if(drag){
  stage.className="drag";let last,pending=false;
  stage.onpointerdown=e=>{stage.setPointerCapture(e.pointerId);last=e};
  stage.onpointermove=e=>{if(stage.hasPointerCapture(e.pointerId)&&last){
   drag((e.clientX-last.clientX)*480/stage.clientWidth,(e.clientY-last.clientY)*340/stage.clientHeight);last=e;
   if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;refresh()})}
  }}
 }
 refresh()
}
