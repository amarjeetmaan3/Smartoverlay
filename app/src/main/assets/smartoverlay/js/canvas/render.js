const f2=n=>String(n).padStart(2,"0"),fmt=s=>f2(Math.floor(s/60))+":"+f2(s%60);
const left=t=>t.running?Math.max(0,Math.ceil((t.endsAt-Date.now())/1000)):(t.left||0);
function txt(b,d){const q=d.q,s=d.show||{},c=d.score||{c:0,w:0,s:0,cm:1,wm:0};switch(b.bind){
case"question":return q&&s.question?[q.question,...(q.options||[]).map((o,i)=>"ABCD"[i]+". "+o)].join("\n"):"";
case"answer":return q&&s.answer?q.answer||"":"";
case"explanation":return q&&s.explanation?q.explanation||"":"";
case"qno":return"Q "+(q?q.n:0)+" / "+(d.total||0);
case"timer":return fmt(left(d.timer||{}));
case"stats":return"Correct: "+c.c+"\nWrong: "+c.w+"\nSkipped: "+c.s+"\nScore: "+(c.c*c.cm-c.w*c.wm).toFixed(2);
case"camera":case"image":return"";default:return b.text||""}}
const PJ="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/",docs={};let pl;
const lib=()=>pl||(pl=new Promise((ok,no)=>{const s=document.createElement("script");s.src=PJ+"pdf.min.js";s.onload=()=>{pdfjsLib.GlobalWorkerOptions.workerSrc=PJ+"pdf.worker.min.js";ok()};s.onerror=()=>no(new Error("pdf.js लोड नहीं हुआ"));document.head.appendChild(s)}));
async function pdf(c,u,n){if(!u)return;try{await lib();const d=docs[u]||(docs[u]=await pdfjsLib.getDocument(u).promise),p=await d.getPage(Math.min(Math.max(n,1),d.numPages)),v=p.getViewport({scale:2});c.width=v.width;c.height=v.height;await p.render({canvasContext:c.getContext("2d"),viewport:v}).promise}catch(e){console.error(e)}}
function css(){if(document.getElementById("cvcss"))return;const s=document.createElement("style");s.id="cvcss";s.textContent=`
.cv{position:relative;width:100%;height:100%;container-type:size;overflow:hidden;isolation:isolate;background:#080b22}.cv[data-theme="cricket"]::before{opacity:1;inset:-3%;background-color:#071b2b;background-image:radial-gradient(circle at 7% 18%,#fffde8 0 1.1%,#fef3c7aa 1.2% 2%,transparent 2.2%),radial-gradient(circle at 93% 18%,#fffde8 0 1.1%,#fef3c7aa 1.2% 2%,transparent 2.2%),radial-gradient(ellipse at 7% 23%,#fff7c2 0 2%,#facc15aa 2.5%,transparent 9%),radial-gradient(ellipse at 93% 23%,#fff7c2 0 2%,#facc15aa 2.5%,transparent 9%),repeating-radial-gradient(circle at 8% 38%,#fbbf24 0 1px,#e5e7eb 1.4px 2px,#334155 2.4px 4px,transparent 4.5px 7px),repeating-radial-gradient(circle at 92% 38%,#fbbf24 0 1px,#e5e7eb 1.4px 2px,#334155 2.4px 4px,transparent 4.5px 7px),linear-gradient(180deg,transparent 0 22%,#111827 22% 25%,#334155 25% 27%,#111827 27% 42%,#475569 42% 44%,#111827 44% 55%,transparent 55%),radial-gradient(ellipse at 50% 105%,#86efac 0 18%,#22c55e 18.5% 30%,#166534 30.5% 44%,transparent 44.5%),linear-gradient(180deg,#071b2b 0%,#102d45 40%,#14532d 72%,#052e16 100%);background-size:100% 100%;animation:cricketStadium 16s ease-in-out infinite alternate}.cv[data-theme="cricket"]::after{opacity:1;content:"🏏  🔴";display:flex;align-items:flex-end;justify-content:flex-end;padding:2.5cqw 5cqw;box-sizing:border-box;font-size:clamp(34px,8cqw,110px);text-shadow:0 0 24px #facc15aa;animation:cricketBat 4s ease-in-out infinite alternate}.cv[data-theme="cricket"] .bx{border-color:#facc15!important;box-shadow:0 0 1.2cqw #16a34a99,0 .35cqw 1cqw #0009;backdrop-filter:blur(3px)}.cv[data-theme="cricket"] .bx:nth-child(odd){background:linear-gradient(135deg,#064e3bcc,#14532dcc)!important}@keyframes cricketStadium{0%{background-position:0% 0%;filter:saturate(.95) brightness(.85)}50%{filter:saturate(1.2) brightness(1.08)}100%{background-position:100% 100%;filter:saturate(1.3) brightness(1.15)}}@keyframes cricketBat{0%{transform:translate(-2%,0) rotate(-9deg);opacity:.55}100%{transform:translate(1%,-4%) rotate(9deg);opacity:1}}
.bx{position:absolute;box-sizing:border-box;overflow:hidden;display:flex;align-items:center;justify-content:center;text-align:center;white-space:pre-wrap;font-family:system-ui,sans-serif;font-weight:700;line-height:1.2;padding:.5cqw}
.ed .bx{outline:1px dashed #fff5;cursor:move}.ed .bx.sel{outline:2px solid #38bdf8}.ed .bx.cam{outline:2px dashed #22c55e;color:#22c55e99}
.rz{position:absolute;right:0;bottom:0;width:24px;height:24px;background:#38bdf8;cursor:nwse-resize;touch-action:none}
.mq{animation:10s linear infinite}.mq.h{white-space:nowrap}.mq.v{width:100%}
@keyframes sl{from{transform:translateX(100cqw)}to{transform:translateX(-100cqw)}}
@keyframes sr{from{transform:translateX(-100cqw)}to{transform:translateX(100cqw)}}
@keyframes su{from{transform:translateY(100cqh)}to{transform:translateY(-100cqh)}}
@keyframes sd{from{transform:translateY(-100cqh)}to{transform:translateY(100cqh)}}`;document.head.appendChild(s)}
export function renderCanvas(root,L,d,ed,sel){css();root.className="cv"+(ed?" ed":"");root.replaceChildren();const cy=ed?0:+root.dataset.cy||0;
Object.values((L.layouts||{})[L.ratio]||{}).forEach(b=>{if(b.hide&&!ed)return;const e=document.createElement("div"),cam=b.bind=="camera";
e.className="bx"+(b.id===sel?" sel":"")+(cam?" cam":"");e.dataset.id=b.id;const al=Math.round(b.bgOpacity*2.55).toString(16).padStart(2,"0"),c1=b.bg+al;if(b.hide)e.style.opacity=.3;if(b.rot)e.style.transform="rotate("+b.rot+"deg)";
Object.assign(e.style,{left:b.x+"%",top:b.y+"%",width:b.w+"%",height:b.h+"%",color:b.color,fontSize:b.fs+"cqw",background:cam&&!ed?"none":b.g2?"linear-gradient(135deg,"+c1+","+b.g2+al+")":c1,fontFamily:b.ff||"system-ui,sans-serif",fontWeight:b.fw||700,letterSpacing:(b.ls||0)+"em",textAlign:b.al||"center",justifyContent:{left:"flex-start",right:"flex-end"}[b.al]||"center",border:b.bw?b.bw+"px solid "+(b.bc||"#fff"):"none",borderRadius:(b.rad||0)+"cqw",boxShadow:b.sh?"0 0 "+b.sh+"px #000c":"none"});
let t=txt(b,d);if(ed&&!t&&b.bind!="image")t="["+b.bind+"]";
if(b.bind=="image"){const U=Object.values(b.urls||[]),Ls=U.length?U:[b.text||""],sc=(b.sec||5)*1000,k=Math.floor(Date.now()/sc)%Ls.length,i=new Image();i.src=Ls[k];i.style.cssText="width:100%;height:100%;pointer-events:none;object-fit:"+(b.fit||"contain");if(Ls.length>1){i._u=Ls;i._s=sc;i.dataset.sl=1;i.dataset.k=k}e.appendChild(i)}
else if(b.bind=="pdf"){const c=document.createElement("canvas");c.style.cssText="width:100%;height:100%;object-fit:contain;pointer-events:none";e.appendChild(c);pdf(c,b.text,b.page||1)}
else if(b.bind=="timer"){e.dataset.b="timer";e.textContent=t}
else if(b.dir){const m=document.createElement("div");m.className="mq "+(b.dir=="l"||b.dir=="r"?"h":"v");m.style.animationName="s"+b.dir;m.textContent=t;e.appendChild(m)}
else e.textContent=t;
if(cy){const w=document.createElement("div");w.className="cw";w.style.cssText="display:flex;align-items:center;justify-content:center;flex:none;width:100%;height:"+100/cy+"%;transform:scaleY("+cy+")";while(e.firstChild)w.appendChild(e.firstChild);e.appendChild(w)}
if(ed&&b.id===sel){const h=document.createElement("i");h.className="rz";e.appendChild(h)}
root.appendChild(e)})}
export const tick=(r,d)=>{r.querySelectorAll("[data-b=timer]").forEach(e=>(e.querySelector(".cw")||e).textContent=fmt(left(d.timer||{})));r.querySelectorAll("img[data-sl]").forEach(i=>{const k=Math.floor(Date.now()/i._s)%i._u.length;if(i.dataset.k!=k){i.dataset.k=k;i.src=i._u[k]}})};
