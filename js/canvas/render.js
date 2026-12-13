import{buildScene,CK_CSS}from"./cricket.js?v=ck7";
const f2=n=>String(n).padStart(2,"0"),fmt=s=>f2(Math.floor(s/60))+":"+f2(s%60);
const left=t=>t.running?Math.max(0,Math.ceil((t.endsAt-Date.now())/1000)):(t.left||0);
let THEME="";const LET="ABCD",LBL={};

// सही ऑप्शन का index (0-3) निकालता है। answer "B. text", "B", या पूरा ऑप्शन टेक्स्ट हो सकता है।
export function correctIndex(q){
 if(!q)return -1;
 const o=(q.options||[]).map(x=>String(x).trim().toLowerCase()),a=String(q.answer||"").trim();
 const byText=o.indexOf(a.toLowerCase());if(byText>=0)return byText;
 const m=a.match(/^([A-Da-d])(?:\s*[.):-]|$)/);
 if(m){const i=LET.indexOf(m[1].toUpperCase());if(i<o.length)return i}
 return -1;
}

function txt(b,d){const q=d.q,s=d.show||{},c=d.score||{c:0,w:0,s:0,cm:1,wm:0};switch(b.bind){
case"question":return q&&s.question?[q.question,...(q.options||[]).map((o,i)=>"ABCD"[i]+". "+o)].join("\n"):"";
case"answer":return q&&s.answer?q.answer||"":"";
case"explanation":return q&&s.explanation?q.explanation||"":"";
case"qno":return"Q "+(q?q.n:0)+" / "+(d.total||0);
case"timer":return fmt(left(d.timer||{}));
case"stats":return sfOf(b).map(k=>({c:"Correct: "+c.c,w:"Wrong: "+c.w,s:"Skipped: "+c.s,t:"Score: "+fmtS(c.c*c.cm-c.w*c.wm)})[k]).join("\n");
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
.ckfx{position:absolute;inset:0;z-index:50;pointer-events:none;display:flex;align-items:center;justify-content:center;overflow:hidden}
.ckb{display:flex;flex-direction:column;align-items:center;animation:ckBurst 2.6s cubic-bezier(.2,1.4,.3,1) both}
.ckt{font:900 14cqw/1 Impact,system-ui,sans-serif;letter-spacing:.04em;color:#facc15;-webkit-text-stroke:.25cqw #111;text-shadow:0 0 3cqw #facc15,0 .8cqw 0 #92400e}
.ckb.bad .ckt{color:#ef4444;text-shadow:0 0 3cqw #ef4444,0 .8cqw 0 #7f1d1d}
.cks{font:800 3cqw system-ui,sans-serif;color:#fff;background:#000b;padding:.4cqw 1.8cqw;border-radius:2cqw;margin-top:1cqw}
.ckc{position:absolute;left:50%;top:50%;width:1.3cqw;height:.7cqw;border-radius:.15cqw;animation:ckConf 2.4s cubic-bezier(.1,.7,.3,1) forwards}
@keyframes ckBurst{0%{transform:scale(.2) rotate(-12deg);opacity:0}14%{transform:scale(1.15) rotate(3deg);opacity:1}24%{transform:scale(1) rotate(0)}82%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.25)}}
@keyframes ckConf{from{transform:translate(-50%,-50%) rotate(0);opacity:1}to{transform:translate(var(--dx),var(--dy)) rotate(var(--r));opacity:0}}

.cv[data-theme="neon"]::after,.cv[data-theme="cosmic"]::after{opacity:.24}
@keyframes bgNeon{0%{background-position:0% 20%;transform:rotate(0deg) scale(1)}100%{background-position:100% 80%;transform:rotate(5deg) scale(1.08)}}
@keyframes bgGold{0%{background-position:0% 50%;transform:translate(-2%,1%) scale(1)}100%{background-position:100% 50%;transform:translate(2%,-1%) scale(1.08)}}
@keyframes bgStudio{0%{background-position:0% 0%;transform:translateX(-2%)}100%{background-position:100% 100%;transform:translateX(2%)}}
@keyframes bgCosmic{0%{background-position:0% 0%;transform:rotate(-3deg) scale(1)}100%{background-position:100% 100%;transform:rotate(3deg) scale(1.12)}}
@keyframes bgMinimal{0%{background-position:0% 50%}100%{background-position:100% 50%}}
.cv .bx{z-index:1}
.bx{position:absolute;box-sizing:border-box;overflow:hidden;display:flex;align-items:center;justify-content:center;text-align:center;white-space:pre-wrap;font-family:system-ui,sans-serif;font-weight:700;line-height:1.2;padding:.65cqw}
.cv:not(.ed) .bx{transition:left .08s linear,top .08s linear,width .08s linear,height .08s linear}
.bx img,.bx canvas{transition:transform .12s linear}
.ed .bx{outline:1px dashed #fff5;cursor:move}.ed .bx.sel{outline:2px solid #38bdf8}.ed .bx.cam{outline:2px dashed #22c55e;color:#22c55e99}
.rz{position:absolute;right:0;bottom:0;width:24px;height:24px;background:#38bdf8;cursor:nwse-resize;touch-action:none;z-index:2}
.mq.h{position:absolute;left:0;top:50%;white-space:nowrap}.mq.v{position:absolute;left:0;top:0;width:100%}
.qz{width:100%;max-height:100%;display:flex;flex-direction:column;justify-content:center;gap:.55em}
.qq{line-height:1.25}
.qo{display:grid;grid-template-columns:1fr;gap:.4em;font-size:.82em}.qo.two{grid-template-columns:1fr 1fr}
.op{display:flex;align-items:center;gap:.5em;padding:.35em .6em;border-radius:.45em;background:#0006;border:.08em solid #ffffff45;text-align:left;white-space:normal;transition:background .25s,border-color .25s,opacity .3s,color .25s}
.op b{flex:none;display:inline-flex;align-items:center;justify-content:center;width:1.55em;height:1.55em;border-radius:50%;background:#ffffff2e;font-weight:900}
.op.sel{background:#f59e0b;border-color:#fde68a;color:#1c1917;text-shadow:none;box-shadow:0 0 1.4em #f59e0bcc;animation:opPick .35s ease-out}
.op.ok{background:#16a34a;border-color:#86efac;color:#fff;box-shadow:0 0 1.6em #22c55ecc;animation:opOk .6s cubic-bezier(.2,1.5,.4,1)}
.op.bad{background:#dc2626;border-color:#fca5a5;color:#fff;box-shadow:0 0 1.4em #ef4444cc;animation:opBad .5s ease-in-out}
.op.dim{opacity:.42}
.op.sel b,.op.ok b,.op.bad b{background:#0003}
@keyframes opPick{0%{transform:scale(.94)}60%{transform:scale(1.05)}100%{transform:scale(1)}}
@keyframes opOk{0%{transform:scale(.9)}50%{transform:scale(1.08)}100%{transform:scale(1)}}
@keyframes opBad{0%,100%{transform:translateX(0)}20%{transform:translateX(-.4em)}40%{transform:translateX(.4em)}60%{transform:translateX(-.25em)}80%{transform:translateX(.25em)}}
.st{width:100%;height:100%;display:grid;grid-template-columns:repeat(4,1fr);gap:.35em}.sc{display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:.3em;background:#ffffff14;padding:.2em}.sc b{font-size:1.9em;line-height:1;font-variant-numeric:tabular-nums}.sc small{font-size:.62em;letter-spacing:.12em;opacity:.85;margin-top:.25em}
.sc.c b{color:#4ade80}.sc.w b{color:#f87171}.sc.s b{color:#fbbf24}
.qn{width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.3em}.qt{letter-spacing:.08em;font-weight:900;white-space:nowrap}.qp{display:block;width:78%;height:.32em;border-radius:1em;background:#ffffff33;overflow:hidden}.qp i{display:block;height:100%;border-radius:1em;background:linear-gradient(90deg,#4ade80,#facc15)}
.bx .tg{position:absolute;left:0;top:0;z-index:2;padding:.55cqmin 2.4cqmin .55cqmin 1.4cqmin;font:900 1.7cqmin/1 system-ui,sans-serif;letter-spacing:.14em;text-transform:none;text-shadow:none;clip-path:polygon(0 0,100% 0,calc(100% - 1.4cqmin) 100%,0 100%);white-space:nowrap;text-decoration:none}
.bx .tg.live{animation:ckLive 1.2s steps(2) infinite}.bx .br{position:absolute;left:0;right:0;top:0;pointer-events:none}
.bx.empty{background:none!important;border:none!important;box-shadow:none!important}.bx.empty .tg,.bx.empty .br{display:none}
.a-fade{animation:aFade .5s}.a-slide{animation:aSlide .55s cubic-bezier(.2,.9,.3,1.1)}.a-pop{animation:aPop .55s cubic-bezier(.2,1.4,.3,1)}
@keyframes aFade{from{opacity:0}}@keyframes aSlide{from{opacity:0;transform:translateX(-3cqw)}}@keyframes aPop{from{opacity:0;transform:scale(.88)}}
.bx[data-b=timer]::after{content:"";position:absolute;left:0;bottom:0;height:7%;width:100%;background:currentColor;opacity:.75;transform-origin:0 50%;transform:scaleX(var(--tp,0));transition:transform .25s linear}
.cv .bx.low{color:#fecaca!important;box-shadow:0 0 2cqw #ef4444!important;animation:tLow .5s ease-in-out infinite alternate!important}
@keyframes tLow{from{transform:scale(1)}to{transform:scale(1.04)}}`+CK_CSS;document.head.appendChild(s)}

// सवाल + 4 ऑप्शन अलग-अलग पट्टियों में (ताकि चुना/सही/गलत रंग दिख सके)
function quizEl(q,wide){const w=document.createElement("div");w.className="qz";const h=document.createElement("div");h.className="qq";h.textContent=q.question||"";w.appendChild(h);
const os=q.options||[];if(os.length){const g=document.createElement("div");g.className="qo"+(wide?" two":"");os.forEach((o,i)=>{const r=document.createElement("div");r.className="op";r.dataset.i=i;const k=document.createElement("b");k.textContent=LET[i];const s=document.createElement("span");s.textContent=o;r.append(k,s);g.appendChild(r)});w.appendChild(g)}return w}
function paintOps(e,d){const ops=e.querySelectorAll(".op");if(!ops.length)return;const s=d.show||{},rev=!!s.answer,ci=correctIndex(d.q),sel=d.sel==null||d.sel===""?-1:+d.sel;
ops.forEach(o=>{const i=+o.dataset.i;let c="op";if(rev)c+=i===ci?" ok":i===sel?" bad":" dim";else if(i===sel)c+=" sel";if(o.className!==c)o.className=c})}

// स्कोरकार्ड: अलग-अलग खाने (CORRECT / WRONG / SKIPPED / SCORE)
const SFK={c:["CORRECT","c"],w:["WRONG","w"],s:["SKIPPED","s"],t:["SCORE","t"]},sfOf=b=>String((b&&b.sf)||"c,w,t").split(",").filter(k=>SFK[k]),fmtS=v=>String(+(+v).toFixed(2));
function statsEl(d,b){const c=d.score||{c:0,w:0,s:0,cm:1,wm:0},ks=sfOf(b),val={c:c.c,w:c.w,s:c.s,t:fmtS(c.c*c.cm-c.w*c.wm)},g=document.createElement("div");g.className="st";g.style.gridTemplateColumns="repeat("+Math.max(1,ks.length)+",1fr)";ks.forEach(k=>{const x=document.createElement("div");x.className="sc "+SFK[k][1];const n=document.createElement("b");n.textContent=val[k];const l=document.createElement("small");l.textContent=SFK[k][0];x.append(n,l);g.appendChild(x)});return g}
// सवाल नंबर + प्रगति पट्टी
function qnoEl(d){const q=d.q,n=q?q.n:0,T=d.total||0,w=document.createElement("div");w.className="qn";const a=document.createElement("span");a.className="qt";a.textContent=q?"QUESTION "+n+" / "+T:(T?T+" QUESTIONS READY":"CRICKET QUIZ");w.appendChild(a);
if(T){const p=document.createElement("span"),k=document.createElement("i");p.className="qp";k.style.width=Math.min(100,n/T*100)+"%";p.appendChild(k);w.appendChild(p)}return w}
function make(b,t,ed,sel,cy,d,wide,fresh){const e=document.createElement("div"),cam=b.bind=="camera",al=Math.round(b.bgOpacity*2.55).toString(16).padStart(2,"0"),c1=b.bg+al;e.className="bx"+(b.id===sel?" sel":"")+(cam?" cam":"")+(!ed&&!t&&b.eh?" empty":"")+(fresh&&!ed&&b.anim?" a-"+b.anim:"");e.dataset.id=b.id;if(LBL[b.bind])e.dataset.lbl=LBL[b.bind];if(b.hide)e.style.opacity=.3;Object.assign(e.style,{color:b.color,fontSize:b.fs+"cqw",background:cam&&!ed?"none":b.g2?"linear-gradient(135deg,"+c1+","+b.g2+al+")":c1,fontFamily:b.ff||"system-ui,sans-serif",fontWeight:b.fw||700,letterSpacing:(b.ls||0)+"em",textAlign:b.al||"center",justifyContent:{left:"flex-start",right:"flex-end"}[b.al]||"center",border:b.bw?b.bw+"px solid "+(b.bc||"#fff"):"none",borderRadius:(b.rad||0)+"cqw",boxShadow:b.sh?"0 0 "+b.sh+"px "+(b.shc||"#000000cc"):"none",alignItems:{top:"flex-start",bottom:"flex-end"}[b.va]||"center",padding:b.pad!=null?b.pad+"cqw":"",paddingTop:b.tag?"calc("+(b.pad!=null?b.pad:.65)+"cqw + 3.2cqmin)":"",lineHeight:b.lh||1.2,textTransform:b.tt||"none",textShadow:b.tsh>0?"0 1px "+b.tsh+"px #000,0 0 "+b.tsh*1.5+"px #0008":"none"});if(ed&&!t&&b.bind!="image"&&b.bind!="pdf")t="["+b.bind+"]";
if(b.bind=="image"){const U=Object.values(b.urls||[]),Ls=U.length?U:[b.text||""],sc=(b.sec||5)*1000,k=Math.floor(Date.now()/sc)%Ls.length,i=new Image();i.src=Ls[k];i.style.cssText="width:100%;height:100%;pointer-events:none;object-fit:"+(b.fit||"contain");if(Ls.length>1){i._u=Ls;i._s=sc;i.dataset.sl=1;i.dataset.k=k}e.appendChild(i)}
else if(b.bind=="pdf"){const c=document.createElement("canvas");c.style.cssText="width:100%;height:100%;object-fit:contain;pointer-events:none";e.appendChild(c);pdf(c,b.text,b.page||1)}
else if(b.bind=="timer"){e.dataset.b="timer";e.textContent=t}
else if(b.bind=="question"&&!b.dir&&d&&d.q&&(d.show||{}).question){e.dataset.b="question";e.appendChild(quizEl(d.q,wide))}
else if(b.bind=="stats"&&!b.dir&&d){e.dataset.b="stats";e.appendChild(statsEl(d,b))}
else if(b.bind=="qno"&&!b.dir&&d){e.dataset.b="qno";e.appendChild(qnoEl(d))}
else if(b.dir)e.appendChild(mq(b,t));else e.textContent=t;
if(cy){const w=document.createElement("div");w.className="cw";w.style.cssText="display:flex;align-items:center;justify-content:center;flex:none;width:100%;height:"+100/cy+"%;transform:scaleY("+cy+")";while(e.firstChild)w.appendChild(e.firstChild);e.appendChild(w)}if(b.bar>0&&!cam){const z=document.createElement("s");z.className="br";z.style.cssText="height:"+b.bar+"cqmin;background:"+(b.barc||"#facc15");e.appendChild(z)}
if(b.tag&&!cam){const z=document.createElement("u");z.className="tg"+(/^●/.test(b.tag)?" live":"");z.textContent=b.tag;z.style.cssText="background:"+(b.tagbg||"#facc15")+";color:"+(b.tagfg||"#111827");e.appendChild(z)}
if(ed&&b.id===sel){const h=document.createElement("i");h.className="rz";e.appendChild(h)}return e}
// कैमरा बॉक्स की जगह पूरे कैनवास (थीम बैकग्राउंड + सब बॉक्स) से काट दी जाती है, ताकि पीछे का कैमरा दिखे
export function camClip(bs){const cs=bs.filter(b=>b.bind=="camera"&&!b.hide&&b.w>0&&b.h>0);if(!cs.length)return"";const f=v=>(+v).toFixed(3)+"%";
return"polygon(evenodd,0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,"+cs.map(c=>f(c.x)+" "+f(c.y)+","+f(c.x+c.w)+" "+f(c.y)+","+f(c.x+c.w)+" "+f(c.y+c.h)+","+f(c.x)+" "+f(c.y+c.h)+","+f(c.x)+" "+f(c.y)+",0% 0%").join(",")+")"}
function hole(bs,i,b){if(b.bind=="camera")return"none";const hs=[],p=(v,o,s)=>((v-o)/s*100).toFixed(3)+"%";for(let j=0;j<bs.length;j++){const c=bs[j];if(j==i||c.bind!="camera")continue;const x1=Math.max(b.x,c.x),y1=Math.max(b.y,c.y),x2=Math.min(b.x+b.w,c.x+c.w),y2=Math.min(b.y+b.h,c.y+c.h);if(x2<=x1||y2<=y1)continue;hs.push(p(x1,b.x,b.w)+" "+p(y1,b.y,b.h)+","+p(x2,b.x,b.w)+" "+p(y1,b.y,b.h)+","+p(x2,b.x,b.w)+" "+p(y2,b.y,b.h)+","+p(x1,b.x,b.w)+" "+p(y2,b.y,b.h)+","+p(x1,b.x,b.w)+" "+p(y1,b.y,b.h)+",0 0")}return hs.length?"polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,"+hs.join(",")+")":"none"}

// क्रिकेट थीम की परतें: पीछे स्टेडियम (ckbg), सबसे ऊपर SIX/OUT धमाका (ckfx)। दोनों हमेशा बॉक्सों के बाद रहती हैं।
// क्रिकेट थीम की परतें: पीछे स्टेडियम+खिलाड़ी (ckbg), सबसे ऊपर SIX/OUT धमाका (ckfx)। दोनों हमेशा बॉक्सों के बाद रहती हैं।
function cricketLayers(root,on,o){let bg=root._ckbg,fx=root._ckfx;
if(!on){if(bg){bg.remove();fx.remove();root._ckbg=root._ckfx=null;root._ckO=""}return null}
if(!bg){bg=document.createElement("div");bg.className="ckbg";fx=document.createElement("div");fx.className="ckfx";root._ckbg=bg;root._ckfx=fx}fx.style.paddingTop=o.charAt(0)=="p"?"30%":"";
if(root._ckO!==o){root._ckO=o;bg.innerHTML=buildScene(o[0],o.length>1)}
if(root.lastElementChild!==fx||fx.previousElementSibling!==bg){root.appendChild(bg);root.appendChild(fx)}return fx}
function cricketBurst(root,fx,d){const q=d.q,s=d.show||{},qk=q?q.n+"~"+q.question:"",key=qk+"|"+(s.answer?1:0),prev=root._ckKey;root._ckKey=key;
if(!fx||prev===undefined||prev===key||!q||!s.answer||prev.split("|")[0]!==qk)return;
const sel=d.sel==null||d.sel===""?-1:+d.sel;if(sel<0)return;const ok=sel===correctIndex(q);
const cols=ok?["#facc15","#22c55e","#38bdf8","#f472b6","#fff"]:["#ef4444","#f97316","#fff"];let h='<div class="ckb '+(ok?"ok":"bad")+'"><span class="ckt">'+(ok?"SIX!":"OUT!")+'</span><span class="cks">'+(ok?"🏏 सही जवाब!":"☝️ गलत जवाब")+'</span></div>';
for(let i=0;i<(ok?28:12);i++){const a=Math.random()*6.283,r=25+Math.random()*30;h+='<i class="ckc" style="background:'+cols[i%cols.length]+';--dx:'+(Math.cos(a)*r).toFixed(1)+'cqw;--dy:'+(Math.sin(a)*r).toFixed(1)+'cqh;--r:'+Math.round(Math.random()*720-360)+'deg;animation-delay:'+(Math.random()*.15).toFixed(2)+'s"></i>'}
fx.innerHTML=h;clearTimeout(root._ckT);root._ckT=setTimeout(()=>{fx.innerHTML=""},2700)}

export function renderCanvas(root,L,d,ed,sel){css();THEME=L.theme||"";root.className="cv"+(ed?" ed":"");root.dataset.theme=L.bgOff?"none":L.theme||"classic";root.style.background=L.bgOff?(L.bgc||"transparent"):"";const M=root._m||(root._m=new Map()),cy=ed?0:+root.dataset.cy||0,seen=new Set(),R=L.ratio=="9:16"?9/16:16/9;const bs=Object.values((L.layouts||{})[L.ratio]||{}).filter(b=>ed||!b.hide);
bs.forEach((b,i)=>{const t=txt(b,d),wide=b.bind=="question"&&b.w*R>b.h*2.2,sg=JSON.stringify({...b,x:0,y:0,w:0,h:0,zoom:0,px:0,py:0,rot:0})+"|"+(b.bind=="timer"?"":t)+"|"+(b.id===sel)+"|"+cy+"|"+wide;let r=M.get(b.id);if(!r||r.sg!==sg){const e=make(b,t,ed,sel,cy,d,wide,!r);if(r)r.e.replaceWith(e);r={e,sg};M.set(b.id,r)}const e=r.e,s=e.style;s.left=b.x+"%";s.top=b.y+"%";s.width=b.w+"%";s.height=b.h+"%";s.transform=b.rot?"rotate("+b.rot+"deg)":"";s.clipPath=hole(bs,i,b);const z=e.querySelector("img,canvas");if(z)z.style.transform=zt(b);if(b.bind=="question")paintOps(e,d);if(root.children[i]!==e)root.insertBefore(e,root.children[i]||null);seen.add(b.id)});
M.forEach((r,id)=>{if(!seen.has(id)){r.e.remove();M.delete(id)}});
root.style.clipPath=ed?"":camClip(bs);const fx=cricketLayers(root,L.theme=="cricket"&&!L.bgOff,(L.ratio=="9:16"?"p":"l")+(cy?"f":""));cricketBurst(root,fx,d);tick(root,d)}
export const tick=(r,d)=>{r.querySelectorAll("[data-b=timer]").forEach(e=>{const t=d.timer||{},l=left(t),tot=+t.total||0;(e.querySelector(".cw")||e).textContent=fmt(l);e.style.setProperty("--tp",tot?Math.min(1,l/tot).toFixed(3):0);e.classList.toggle("low",!!t.running&&tot>0&&l<=5)});r.querySelectorAll("img[data-sl]").forEach(i=>{const k=Math.floor(Date.now()/i._s)%i._u.length;if(i.dataset.k!=k){i.dataset.k=k;i.src=i._u[k]}})};
