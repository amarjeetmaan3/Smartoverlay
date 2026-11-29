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
const zt=b=>b.zoom>1||b.px||b.py?"translate("+(b.px||0)+"%,"+(b.py||0)+"%) scale("+(b.zoom||1)+")":"";
const PJ="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/",docs={};let pl;
const lib=()=>pl||(pl=new Promise((ok,no)=>{const s=document.createElement("script");s.src=PJ+"pdf.min.js";s.onload=()=>{pdfjsLib.GlobalWorkerOptions.workerSrc=PJ+"pdf.worker.min.js";ok()};s.onerror=()=>no(new Error("pdf.js लोड नहीं हुआ"));document.head.appendChild(s)}));
async function pdf(c,u,n){if(!u)return;try{await lib();const d=docs[u]||(docs[u]=await pdfjsLib.getDocument(u).promise),p=await d.getPage(Math.min(Math.max(n,1),d.numPages)),v=p.getViewport({scale:3});c.width=v.width;c.height=v.height;await p.render({canvasContext:c.getContext("2d"),viewport:v}).promise}catch(e){console.error(e)}}
const KF={};
function mq(b,t){const h=b.dir=="l"||b.dir=="r",mv=+b.ms||10,tot=mv+(+b.mg||0),p=(mv/tot*100).toFixed(2),n="mq"+b.id,a=h?"translate("+b.w+"cqw,-50%)":"translate(0,"+b.h+"cqh)",z=h?"translate(-100%,-50%)":"translate(0,-100%)",[f,o]=(b.dir=="l"||b.dir=="u")?[a,z]:[z,a];KF[n]="@keyframes "+n+"{0%{transform:"+f+"}"+p+"%{transform:"+o+"}100%{transform:"+o+"}}";let s=document.getElementById("mqs");if(!s){s=document.createElement("style");s.id="mqs";document.head.appendChild(s)}s.textContent=Object.values(KF).join("");const m=document.createElement("div");m.className="mq "+(h?"h":"v");m.style.animation=n+" "+tot+"s linear "+(+b.md||0)+"s "+(+b.mn||"infinite")+" backwards";m.textContent=t;return m}
function css(){if(document.getElementById("cvcss"))return;const s=document.createElement("style");s.id="cvcss";s.textContent=`
.cv{position:relative;width:100%;height:100%;container-type:size;overflow:hidden;isolation:isolate;background:#080b22}
.cv::before{content:"";position:absolute;inset:-35%;z-index:0;pointer-events:none;opacity:0;transform:translate3d(0,0,0)}
.cv::after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;opacity:0;background:repeating-linear-gradient(0deg,#ffffff08 0 1px,transparent 1px 4px)}
.cv[data-theme="neon"]::before{opacity:1;background:radial-gradient(ellipse at 18% 25%,#00e5ff99 0,transparent 34%),radial-gradient(ellipse at 80% 70%,#7c3aedbb 0,transparent 38%),linear-gradient(130deg,#05091f,#111044,#061b36,#080b22);background-size:180% 180%;animation:bgNeon 12s ease-in-out infinite alternate}
.cv[data-theme="gold"]::before{opacity:1;background:radial-gradient(ellipse at 15% 80%,#f9731699 0,transparent 35%),radial-gradient(ellipse at 85% 15%,#ffd16688 0,transparent 32%),linear-gradient(125deg,#160d08,#49300d,#1c1008);background-size:180% 180%;animation:bgGold 16s ease-in-out infinite alternate}
.cv[data-theme="studio"]::before{opacity:1;background:radial-gradient(ellipse at 10% 20%,#38bdf888 0,transparent 36%),radial-gradient(ellipse at 90% 85%,#2563eb99 0,transparent 40%),linear-gradient(120deg,#041523,#0d3650,#071b2b);background-size:180% 180%;animation:bgStudio 14s ease-in-out infinite alternate}
.cv[data-theme="cosmic"]::before{opacity:1;background:radial-gradient(ellipse at 20% 30%,#a855f799 0,transparent 38%),radial-gradient(ellipse at 80% 70%,#312e8199 0,transparent 42%),linear-gradient(130deg,#10051f,#32105a,#080d2c);background-size:180% 180%;animation:bgCosmic 18s ease-in-out infinite alternate}
.cv[data-theme="minimal"]::before{opacity:1;inset:0;background:linear-gradient(115deg,#101820,#263746,#172b38,#101820);background-size:250% 250%;animation:bgMinimal 20s ease-in-out infinite alternate}
.cv[data-theme="cricket"]::before{opacity:1;inset:-8%;background:
radial-gradient(ellipse at 12% 14%,#fff8 0,transparent 5%),
radial-gradient(ellipse at 88% 14%,#fff8 0,transparent 5%),
radial-gradient(ellipse at 50% 5%,#fef08a55 0,transparent 24%),
repeating-radial-gradient(circle at 50% 112%,#14532d 0 2%,#052e16 2.2% 4%,transparent 4.2% 7%),
linear-gradient(180deg,#071a2d 0%,#123d36 46%,#14532d 72%,#052e16 100%);
background-size:100% 100%;animation:cricketStadium 18s ease-in-out infinite alternate}
.cv[data-theme="cricket"]::after{opacity:.9;content:"🏏";display:flex;align-items:flex-end;justify-content:flex-end;padding:2.5cqw 5cqw;box-sizing:border-box;font-size:clamp(34px,8cqw,110px);text-shadow:0 0 24px #facc15aa;animation:cricketBat 7s ease-in-out infinite alternate}
.cv[data-theme="cricket"] .bx{border-color:#facc15!important;box-shadow:0 0 1.2cqw #16a34a99,0 .35cqw 1cqw #0009;backdrop-filter:blur(3px)}
.cv[data-theme="cricket"] .bx:nth-child(odd){background:linear-gradient(135deg,#064e3bcc,#14532dcc)!important}
@keyframes cricketStadium{0%{background-position:0% 0%;filter:saturate(.9) brightness(.85)}100%{background-position:100% 100%;filter:saturate(1.25) brightness(1.12)}}
@keyframes cricketBat{0%{transform:translate(-2%,0) rotate(-8deg);opacity:.55}100%{transform:translate(1%,-3%) rotate(8deg);opacity:.9}}

.cv[data-theme="neon"]::after,.cv[data-theme="cosmic"]::after{opacity:.24}
@keyframes bgNeon{0%{background-position:0% 20%;transform:rotate(0deg) scale(1)}100%{background-position:100% 80%;transform:rotate(5deg) scale(1.08)}}
@keyframes bgGold{0%{background-position:0% 50%;transform:translate(-2%,1%) scale(1)}100%{background-position:100% 50%;transform:translate(2%,-1%) scale(1.08)}}
@keyframes bgStudio{0%{background-position:0% 0%;transform:translateX(-2%)}100%{background-position:100% 100%;transform:translateX(2%)}}
@keyframes bgCosmic{0%{background-position:0% 0%;transform:rotate(-3deg) scale(1)}100%{background-position:100% 100%;transform:rotate(3deg) scale(1.12)}}
@keyframes bgMinimal{0%{background-position:0% 50%}100%{background-position:100% 50%}}
.cv .bx{z-index:1}
.cv[data-theme="neon"] .bx{box-shadow:0 0 1.2cqw #00e5ff99,inset 0 0 1cqw #7c3aed55;animation:themeNeon 3s ease-in-out infinite alternate}
.cv[data-theme="gold"] .bx{box-shadow:0 .5cqw 1.5cqw #f9731666;animation:themeGold .7s ease-out both}
.cv[data-theme="studio"] .bx{box-shadow:0 .4cqw 1.2cqw #0009;animation:themeStudio .65s cubic-bezier(.2,.8,.2,1) both}
.cv[data-theme="cosmic"] .bx{box-shadow:0 0 1.5cqw #a855f799;animation:themeCosmic 1s ease-out both}
.cv[data-theme="minimal"] .bx{box-shadow:none;animation:themeMinimal .4s ease-out both}
@keyframes themeNeon{from{filter:brightness(.92)}to{filter:brightness(1.18)}}
@keyframes themeGold{from{opacity:0;transform:translateY(2cqw) scale(.97)}to{opacity:1}}
@keyframes themeStudio{from{opacity:0;transform:translateX(-2cqw)}to{opacity:1}}
@keyframes themeCosmic{from{opacity:0;filter:blur(8px);transform:scale(.96)}to{opacity:1;filter:blur(0);transform:scale(1)}}
@keyframes themeMinimal{from{opacity:0}to{opacity:1}}
.bx{position:absolute;box-sizing:border-box;overflow:hidden;display:flex;align-items:center;justify-content:center;text-align:center;white-space:pre-wrap;font-family:system-ui,sans-serif;font-weight:700;line-height:1.2;padding:.65cqw}
.cv:not(.ed) .bx{transition:left .08s linear,top .08s linear,width .08s linear,height .08s linear}
.bx img,.bx canvas{transition:transform .12s linear}
.ed .bx{outline:1px dashed #fff5;cursor:move}.ed .bx.sel{outline:2px solid #38bdf8}.ed .bx.cam{outline:2px dashed #22c55e;color:#22c55e99}
.rz{position:absolute;right:0;bottom:0;width:24px;height:24px;background:#38bdf8;cursor:nwse-resize;touch-action:none}
.mq.h{position:absolute;left:0;top:50%;white-space:nowrap}.mq.v{position:absolute;left:0;top:0;width:100%}`;document.head.appendChild(s)}
function make(b,t,ed,sel,cy){const e=document.createElement("div"),cam=b.bind=="camera",al=Math.round(b.bgOpacity*2.55).toString(16).padStart(2,"0"),c1=b.bg+al;e.className="bx"+(b.id===sel?" sel":"")+(cam?" cam":"");e.dataset.id=b.id;if(b.hide)e.style.opacity=.3;Object.assign(e.style,{color:b.color,fontSize:b.fs+"cqw",background:cam&&!ed?"none":b.g2?"linear-gradient(135deg,"+c1+","+b.g2+al+")":c1,fontFamily:b.ff||"system-ui,sans-serif",fontWeight:b.fw||700,letterSpacing:(b.ls||0)+"em",textAlign:b.al||"center",justifyContent:{left:"flex-start",right:"flex-end"}[b.al]||"center",border:b.bw?b.bw+"px solid "+(b.bc||"#fff"):"none",borderRadius:(b.rad||0)+"cqw",boxShadow:b.sh?"0 0 "+b.sh+"px #000c":"none"});if(ed&&!t&&b.bind!="image"&&b.bind!="pdf")t="["+b.bind+"]";if(b.bind=="image"){const U=Object.values(b.urls||[]),Ls=U.length?U:[b.text||""],sc=(b.sec||5)*1000,k=Math.floor(Date.now()/sc)%Ls.length,i=new Image();i.src=Ls[k];i.style.cssText="width:100%;height:100%;pointer-events:none;object-fit:"+(b.fit||"contain");if(Ls.length>1){i._u=Ls;i._s=sc;i.dataset.sl=1;i.dataset.k=k}e.appendChild(i)}else if(b.bind=="pdf"){const c=document.createElement("canvas");c.style.cssText="width:100%;height:100%;object-fit:contain;pointer-events:none";e.appendChild(c);pdf(c,b.text,b.page||1)}else if(b.bind=="timer"){e.dataset.b="timer";e.textContent=t}else if(b.dir)e.appendChild(mq(b,t));else e.textContent=t;if(cy){const w=document.createElement("div");w.className="cw";w.style.cssText="display:flex;align-items:center;justify-content:center;flex:none;width:100%;height:"+100/cy+"%;transform:scaleY("+cy+")";while(e.firstChild)w.appendChild(e.firstChild);e.appendChild(w)}if(ed&&b.id===sel){const h=document.createElement("i");h.className="rz";e.appendChild(h)}return e}
function hole(bs,i,b){if(b.bind=="camera")return"none";const hs=[],p=(v,o,s)=>((v-o)/s*100).toFixed(3)+"%";for(let j=0;j<bs.length;j++){const c=bs[j];if(j==i||c.bind!="camera")continue;const x1=Math.max(b.x,c.x),y1=Math.max(b.y,c.y),x2=Math.min(b.x+b.w,c.x+c.w),y2=Math.min(b.y+b.h,c.y+c.h);if(x2<=x1||y2<=y1)continue;hs.push(p(x1,b.x,b.w)+" "+p(y1,b.y,b.h)+","+p(x2,b.x,b.w)+" "+p(y1,b.y,b.h)+","+p(x2,b.x,b.w)+" "+p(y2,b.y,b.h)+","+p(x1,b.x,b.w)+" "+p(y2,b.y,b.h)+","+p(x1,b.x,b.w)+" "+p(y1,b.y,b.h)+",0 0")}return hs.length?"polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,"+hs.join(",")+")":"none"}
export function renderCanvas(root,L,d,ed,sel){css();root.className="cv"+(ed?" ed":"");root.dataset.theme=L.theme||"classic";const M=root._m||(root._m=new Map()),cy=ed?0:+root.dataset.cy||0,seen=new Set();const bs=Object.values((L.layouts||{})[L.ratio]||{}).filter(b=>ed||!b.hide);bs.forEach((b,i)=>{const t=txt(b,d),sg=JSON.stringify({...b,x:0,y:0,w:0,h:0,zoom:0,px:0,py:0,rot:0})+"|"+t+"|"+(b.id===sel)+"|"+cy;let r=M.get(b.id);if(!r||r.sg!==sg){const e=make(b,t,ed,sel,cy);if(r)r.e.replaceWith(e);r={e,sg};M.set(b.id,r)}const e=r.e,s=e.style;s.left=b.x+"%";s.top=b.y+"%";s.width=b.w+"%";s.height=b.h+"%";s.transform=b.rot?"rotate("+b.rot+"deg)":"";s.clipPath=hole(bs,i,b);const z=e.querySelector("img,canvas");if(z)z.style.transform=zt(b);if(root.children[i]!==e)root.insertBefore(e,root.children[i]||null);seen.add(b.id)});M.forEach((r,id)=>{if(!seen.has(id)){r.e.remove();M.delete(id)}})}
export const tick=(r,d)=>{r.querySelectorAll("[data-b=timer]").forEach(e=>(e.querySelector(".cw")||e).textContent=fmt(left(d.timer||{})));r.querySelectorAll("img[data-sl]").forEach(i=>{const k=Math.floor(Date.now()/i._s)%i._u.length;if(i.dataset.k!=k){i.dataset.k=k;i.src=i._u[k]}})};
