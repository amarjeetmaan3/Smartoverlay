const f2=n=>String(n).padStart(2,"0"),fmt=s=>f2(Math.floor(s/60))+":"+f2(s%60);
const left=t=>t.running?Math.max(0,Math.ceil((t.endsAt-Date.now())/1000)):(t.left||0);
const LET="ABCD";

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
case"stats":return"Correct: "+c.c+"\nWrong: "+c.w+"\nSkipped: "+c.s+"\nScore: "+(c.c*c.cm-c.w*c.wm).toFixed(2);
case"camera":case"image":return"";default:return b.text||""}}
const zt=b=>b.zoom>1||b.px||b.py?"translate("+(b.px||0)+"%,"+(b.py||0)+"%) scale("+(b.zoom||1)+")":"";
const PJ="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/",docs={};let pl;
const lib=()=>pl||(pl=new Promise((ok,no)=>{const s=document.createElement("script");s.src=PJ+"pdf.min.js";s.onload=()=>{pdfjsLib.GlobalWorkerOptions.workerSrc=PJ+"pdf.worker.min.js";ok()};s.onerror=()=>no(new Error("pdf.js लोड नहीं हुआ"));document.head.appendChild(s)}));
async function pdf(c,u,n){if(!u)return;try{await lib();const d=docs[u]||(docs[u]=await pdfjsLib.getDocument(u).promise),p=await d.getPage(Math.min(Math.max(n,1),d.numPages)),v=p.getViewport({scale:3});c.width=v.width;c.height=v.height;await p.render({canvasContext:c.getContext("2d"),viewport:v}).promise}catch(e){console.error(e)}}
const KF={};
function mq(b,t){const h=b.dir=="l"||b.dir=="r",mv=+b.ms||10,tot=mv+(+b.mg||0),p=(mv/tot*100).toFixed(2),n="mq"+b.id,a=h?"translate("+b.w+"cqw,-50%)":"translate(0,"+b.h+"cqh)",z=h?"translate(-100%,-50%)":"translate(0,-100%)",[f,o]=(b.dir=="l"||b.dir=="u")?[a,z]:[z,a];KF[n]="@keyframes "+n+"{0%{transform:"+f+"}"+p+"%{transform:"+o+"}100%{transform:"+o+"}}";let s=document.getElementById("mqs");if(!s){s=document.createElement("style");s.id="mqs";document.head.appendChild(s)}s.textContent=Object.values(KF).join("");const m=document.createElement("div");m.className="mq "+(h?"h":"v");m.style.animation=n+" "+tot+"s linear "+(+b.md||0)+"s "+(+b.mn||"infinite")+" backwards";m.textContent=t;return m}

// 🏏 क्रिकेट स्टेडियम बैकग्राउंड (फ्लडलाइट, भीड़, LED बोर्ड, मैदान, पिच, स्टंप)
const FL=[[140,350],[330,300],[520,268],[700,250],[900,252],[1080,262],[1270,290],[1460,340],[240,410],[610,330],[1010,330],[1380,410]];
// 12 फ्लैश सिर्फ 3 परतों में (कम परतें = WebView/MB Live Studio में हल्का)
const flashes=[0,1,2].map(g=>'<div class="ck-flg" style="animation-delay:'+g+'s">'+FL.filter((_,k)=>k%3==g).map(([x,y])=>'<i class="ck-fl" style="left:'+(x/16).toFixed(2)+'%;top:'+(y/9).toFixed(2)+'%"></i>').join("")+'</div>').join("");
const stars=[[90,60],[260,120],[420,40],[610,95],[980,70],[1150,30],[1330,110],[1510,55],[760,30]].map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="2" fill="#e2e8f0" style="animation-delay:'+(i*.45)+'s"/>').join("");
const led='🏏 LIVE CRICKET QUIZ  •  जवाब दीजिए  •  SIX या OUT?  •  ';
const tower=(x,s)=>'<g transform="translate('+x+' 0) scale('+s+' 1)"><polygon points="-10,330 10,330 6,95 -6,95" fill="#1e293b"/><rect x="-62" y="40" width="124" height="62" rx="6" fill="#0f172a" stroke="#475569" stroke-width="3"/><g fill="#fffbe6">'+[0,1,2,3].map(c=>[0,1].map(r=>'<rect x="'+(-54+c*28)+'" y="'+(48+r*26)+'" width="22" height="20" rx="3"/>').join("")).join("")+'</g><circle cx="0" cy="72" r="210" fill="url(#ckGlow)"/></g>';
const STADIUM='<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+
'<defs><linearGradient id="ckSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#020617"/><stop offset=".5" stop-color="#0b2545"/><stop offset="1" stop-color="#0f3d3a"/></linearGradient>'+
'<radialGradient id="ckGlow"><stop offset="0" stop-color="#fffbe6" stop-opacity=".9"/><stop offset=".22" stop-color="#fde68a" stop-opacity=".45"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></radialGradient>'+
'<linearGradient id="ckBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7d6" stop-opacity=".32"/><stop offset="1" stop-color="#fff7d6" stop-opacity="0"/></linearGradient>'+
'<pattern id="ckCrowd" width="30" height="24" patternUnits="userSpaceOnUse"><rect width="30" height="24" fill="#0b1324"/><circle cx="6" cy="7" r="4.5" fill="#1d4ed8"/><circle cx="19" cy="6" r="4.5" fill="#f59e0b"/><circle cx="12" cy="18" r="4.5" fill="#be123c"/><circle cx="26" cy="17" r="4.5" fill="#e2e8f0"/></pattern>'+
'<pattern id="ckMow" width="140" height="10" patternUnits="userSpaceOnUse"><rect width="70" height="10" fill="#15803d"/><rect x="70" width="70" height="10" fill="#166534"/></pattern>'+
'<clipPath id="ckStandClip"><path d="M0 300 Q800 175 1600 300 L1600 466 Q800 360 0 466 Z"/></clipPath>'+
'<radialGradient id="ckVig" cx=".5" cy=".55" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>'+
'<rect width="1600" height="900" fill="url(#ckSky)"/><g>'+stars+'</g>'+
'<g><polygon points="150,80 230,80 620,900 -200,900" fill="url(#ckBeam)"/><polygon points="1370,80 1450,80 1800,900 980,900" fill="url(#ckBeam)"/></g>'+
'<path d="M0 300 Q800 175 1600 300 L1600 466 Q800 360 0 466 Z" fill="url(#ckCrowd)"/>'+
''+
'<path d="M0 300 Q800 175 1600 300" stroke="#475569" stroke-width="12" fill="none"/>'+
tower(190,1)+tower(1410,1)+
'<rect x="0" y="462" width="1600" height="36" fill="#020617"/>'+
'<ellipse cx="800" cy="930" rx="1150" ry="430" fill="url(#ckMow)"/>'+
'<ellipse cx="800" cy="930" rx="1110" ry="405" fill="none" stroke="#f8fafc" stroke-opacity=".75" stroke-width="5"/>'+
'<ellipse cx="800" cy="900" rx="560" ry="240" fill="none" stroke="#f8fafc" stroke-opacity=".35" stroke-width="3" stroke-dasharray="14 12"/>'+
'<polygon points="768,590 832,590 910,900 690,900" fill="#d6b77a"/><polygon points="768,590 832,590 836,606 764,606" fill="#c9a764"/>'+
'<line x1="756" y1="612" x2="844" y2="612" stroke="#fff" stroke-width="3"/><line x1="712" y1="840" x2="888" y2="840" stroke="#fff" stroke-width="4"/>'+
'<g fill="#fef3c7"><rect x="789" y="572" width="4" height="30"/><rect x="798" y="572" width="4" height="30"/><rect x="807" y="572" width="4" height="30"/><rect x="787" y="569" width="26" height="4" rx="2"/></g>'+
'<rect width="1600" height="900" fill="url(#ckVig)"/></svg>';
const STAGE='<div class="ck-stage" style="background-image:url(&quot;data:image/svg+xml,'+encodeURIComponent(STADIUM).replace(/'/g,'%27')+'&quot;)"><i class="ck-gl" style="left:11.875%"></i><i class="ck-gl" style="left:88.125%"></i><i class="ck-wv"></i>'+flashes+'<div class="ck-led"><div class="ck-ledr"><span>'+led.repeat(4)+'</span><span>'+led.repeat(4)+'</span><div class="ck-athletes" aria-hidden="true">'+
'<svg class="ck-player ck-bowler" viewBox="0 0 180 260"><ellipse cx="92" cy="247" rx="44" ry="7" fill="#020617" opacity=".5"/><g class="ck-run"><circle cx="91" cy="35" r="17" fill="#d9a078" stroke="#f8fafc" stroke-width="3"/><path d="M75 28q16-24 34 0l-4-13H81z" fill="#f8fafc"/><path d="M70 56q22-12 44 0l13 79-58 0z" fill="#facc15" stroke="#fff" stroke-width="4"/><path d="M72 67L39 103 25 91M112 68l30 28 12-17" fill="none" stroke="#d9a078" stroke-width="13" stroke-linecap="round"/><path class="ck-arm" d="M142 96l19-48" fill="none" stroke="#d9a078" stroke-width="13" stroke-linecap="round"/><path d="M77 132l-14 58-20 37M112 132l24 53-5 40" fill="none" stroke="#f8fafc" stroke-width="16" stroke-linecap="round"/><path d="M43 229h-17M131 225h18" stroke="#111827" stroke-width="12" stroke-linecap="round"/></g></svg>'+
'<svg class="ck-player ck-batter" viewBox="0 0 180 260"><ellipse cx="90" cy="247" rx="45" ry="7" fill="#020617" opacity=".5"/><g class="ck-batbody"><circle cx="92" cy="35" r="17" fill="#d9a078" stroke="#f8fafc" stroke-width="3"/><path d="M75 29q17-24 35 0l-4-13H81z" fill="#f8fafc"/><path d="M70 56q22-12 44 0l13 79-58 0z" fill="#2563eb" stroke="#bfdbfe" stroke-width="4"/><path d="M72 68L43 96 32 80M112 68l26 25 18-35" fill="none" stroke="#d9a078" stroke-width="13" stroke-linecap="round"/><path d="M78 132l-20 53-8 48M112 132l16 54 21 40" fill="none" stroke="#f8fafc" stroke-width="16" stroke-linecap="round"/><path d="M49 231H31M148 228h18" stroke="#111827" stroke-width="12" stroke-linecap="round"/><g class="ck-batstick" transform="translate(144 45) rotate(25)"><path d="M0 0l-5 104q0 12 10 12t10-12L10 0z" fill="#e8c27a" stroke="#7c4a16" stroke-width="3"/><path d="M0 0h10" stroke="#111827" stroke-width="8"/></g></g></svg>'+
'<svg class="ck-player ck-fielder ck-field1" viewBox="0 0 100 150"><circle cx="50" cy="20" r="10" fill="#d9a078"/><path d="M36 34h28l9 48H27z" fill="#f8fafc" stroke="#2563eb" stroke-width="3"/><path d="M34 42L13 62 8 52M66 42l20 20 6-12M37 80l-9 45M63 80l10 45" fill="none" stroke="#f8fafc" stroke-width="10" stroke-linecap="round"/></svg>'+
'<svg class="ck-player ck-fielder ck-field2" viewBox="0 0 100 150"><circle cx="50" cy="20" r="10" fill="#d9a078"/><path d="M36 34h28l9 48H27z" fill="#facc15" stroke="#fff" stroke-width="3"/><path d="M34 42L13 62 8 52M66 42l20 20 6-12M37 80l-9 45M63 80l10 45" fill="none" stroke="#f8fafc" stroke-width="10" stroke-linecap="round"/></svg>'+
'</div><div class="ck-balltrail"></div><div class="ck-scorebug"><span>LIVE</span><b>CRICKET NIGHT</b><i>●</i></div></div></div></div>';
const BAT='<svg viewBox="0 0 60 300" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="0" width="12" height="95" rx="6" fill="#1f2937"/><g stroke="#ef4444" stroke-width="3">'+[10,22,34,46,58,70,82].map(y=>'<line x1="24" y1="'+y+'" x2="36" y2="'+(y+6)+'"/>').join("")+'</g><path d="M12 96 Q30 86 48 96 L52 280 Q30 300 8 280 Z" fill="#e8c27a" stroke="#a16207" stroke-width="3"/><path d="M30 104 L30 280" stroke="#c99a4a" stroke-width="4"/></svg>';
const BALL='<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="18" fill="#dc2626"/><circle cx="14" cy="13" r="6" fill="#fff" opacity=".28"/><path d="M8 7 Q20 20 8 33 M32 7 Q20 20 32 33" stroke="#fef2f2" stroke-width="1.8" fill="none" stroke-dasharray="2 2.4"/></svg>';

function css(){if(document.getElementById("cvcss"))return;const s=document.createElement("style");s.id="cvcss";s.textContent=`
.cv{position:relative;width:100%;height:100%;container-type:size;overflow:hidden;isolation:isolate;background:#080b22}
.cv::before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;opacity:0;transform:translate3d(0,0,0);mask-image:var(--camera-cutout,none);-webkit-mask-image:var(--camera-cutout,none);mask-mode:luminance;mask-size:100% 100%;mask-repeat:no-repeat;-webkit-mask-size:100% 100%;-webkit-mask-repeat:no-repeat}
.cv::after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;opacity:0;background:repeating-linear-gradient(0deg,#ffffff08 0 1px,transparent 1px 4px);mask-image:var(--camera-cutout,none);-webkit-mask-image:var(--camera-cutout,none);mask-mode:luminance;mask-size:100% 100%;mask-repeat:no-repeat;-webkit-mask-size:100% 100%;-webkit-mask-repeat:no-repeat}
.cv[data-theme="neon"]::before{opacity:1;background:radial-gradient(ellipse at 18% 25%,#00e5ff99 0,transparent 34%),radial-gradient(ellipse at 80% 70%,#7c3aedbb 0,transparent 38%),linear-gradient(130deg,#05091f,#111044,#061b36,#080b22);background-size:180% 180%;animation:bgNeon 12s ease-in-out infinite alternate}
.cv[data-theme="gold"]::before{opacity:1;background:radial-gradient(ellipse at 15% 80%,#f9731699 0,transparent 35%),radial-gradient(ellipse at 85% 15%,#ffd16688 0,transparent 32%),linear-gradient(125deg,#160d08,#49300d,#1c1008);background-size:180% 180%;animation:bgGold 16s ease-in-out infinite alternate}
.cv[data-theme="studio"]::before{opacity:1;background:radial-gradient(ellipse at 10% 20%,#38bdf888 0,transparent 36%),radial-gradient(ellipse at 90% 85%,#2563eb99 0,transparent 40%),linear-gradient(120deg,#041523,#0d3650,#071b2b);background-size:180% 180%;animation:bgStudio 14s ease-in-out infinite alternate}
.cv[data-theme="cosmic"]::before{opacity:1;background:radial-gradient(ellipse at 20% 30%,#a855f799 0,transparent 38%),radial-gradient(ellipse at 80% 70%,#312e8199 0,transparent 42%),linear-gradient(130deg,#10051f,#32105a,#080d2c);background-size:180% 180%;animation:bgCosmic 18s ease-in-out infinite alternate}
.cv[data-theme="minimal"]::before{opacity:1;inset:0;background:linear-gradient(115deg,#101820,#263746,#172b38,#101820);background-size:250% 250%;animation:bgMinimal 20s ease-in-out infinite alternate}
.cv[data-theme="cricket"]{background:#020617}
.ckbg{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;contain:strict;mask-image:var(--camera-cutout,none);-webkit-mask-image:var(--camera-cutout,none);mask-mode:luminance;mask-size:100% 100%;mask-repeat:no-repeat;-webkit-mask-size:100% 100%;-webkit-mask-repeat:no-repeat}
.ck-stage{position:absolute;left:50%;top:50%;width:max(100cqw,177.78cqh);aspect-ratio:16/9;transform:translate(-50%,-50%);background-size:100% 100%;container-type:size}
.ck-gl{position:absolute;top:8%;width:30%;aspect-ratio:1;margin:-15% 0 0 -15%;border-radius:50%;background:radial-gradient(circle,#fffbe6aa 0,#fde68a44 25%,transparent 65%);animation:ckFlick 3.2s ease-in-out infinite alternate}
.ck-wv{position:absolute;left:0;top:30%;width:18%;height:20%;border-radius:50%;background:radial-gradient(ellipse,#ffffff30 0,transparent 70%);animation:ckWave 9s linear infinite}
.ck-flg{position:absolute;inset:0;opacity:0;animation:ckFlash 3s ease-out infinite}.ck-fl{position:absolute;width:.6%;aspect-ratio:1;margin:-.3% 0 0 -.3%;border-radius:50%;background:radial-gradient(circle,#fff 0 45%,#fff0 70%)}
.ck-led{position:absolute;left:0;top:51.33%;width:100%;height:4%;overflow:hidden;white-space:nowrap;display:flex;align-items:center}
.ck-ledr{display:flex;flex:none;animation:ckLed 22s linear infinite}.ck-led span{flex:none;color:#facc15;font:900 2.7cqh/1 Impact,system-ui,sans-serif;padding-right:1em}
.ck-bat{position:absolute;right:5cqw;bottom:-2cqh;height:34cqh;aspect-ratio:1/5;transform-origin:50% 8%;animation:ckSwing 7s ease-in-out infinite}.ck-bat svg,.ck-ball svg{width:100%;height:100%;display:block}
.ck-ball{position:absolute;left:0;top:0;width:3.2cqw;aspect-ratio:1;opacity:0;animation:ckBall 7s linear infinite}
@keyframes ckFlick{0%{opacity:.75}40%{opacity:1}55%{opacity:.85}100%{opacity:1}}
@keyframes ckWave{from{transform:translateX(-120%)}to{transform:translateX(560%)}}
@keyframes ckFlash{0%,82%{opacity:0}85%{opacity:1}100%{opacity:0}}
@keyframes ckLed{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes ckSwing{0%,6%{transform:rotate(38deg)}11%{transform:rotate(-62deg)}17%{transform:rotate(-48deg)}32%,100%{transform:rotate(38deg)}}
@keyframes ckBall{0%{transform:translate(50cqw,40cqh) scale(.25) rotate(0);opacity:0}2%{opacity:1}9%{transform:translate(86cqw,74cqh) scale(1.1) rotate(200deg);opacity:1}24%{transform:translate(62cqw,26cqh) scale(.9) rotate(620deg)}40%{transform:translate(36cqw,8cqh) scale(.6) rotate(1000deg);opacity:1}52%{transform:translate(16cqw,6cqh) scale(.38) rotate(1300deg);opacity:.8}60%,100%{transform:translate(4cqw,12cqh) scale(.25) rotate(1500deg);opacity:0}}
.ck-athletes{position:absolute;inset:0;pointer-events:none;z-index:2;overflow:hidden}
.ck-player{position:absolute;overflow:visible;filter:drop-shadow(0 1cqh 1cqh #02061799)}
.ck-bowler{left:26%;bottom:7%;height:34%;animation:ckBowlerRun 5.8s ease-in-out infinite}
.ck-bowler .ck-run{transform-origin:50% 90%;animation:ckRunBody .55s ease-in-out infinite alternate}
.ck-bowler .ck-arm{transform-origin:142px 96px;animation:ckArmBowl 5.8s ease-in-out infinite}
.ck-batter{left:59%;bottom:5%;height:38%;animation:ckBatterShift 5.8s ease-in-out infinite}
.ck-batter .ck-batbody{transform-origin:50% 85%;animation:ckBatSwing 5.8s ease-in-out infinite}
.ck-fielder{height:14%;bottom:17%;opacity:.9}
.ck-field1{left:12%;animation:ckFieldMove 4.2s ease-in-out infinite alternate}
.ck-field2{right:13%;bottom:20%;animation:ckFieldMove 3.7s ease-in-out infinite alternate-reverse}
.ck-balltrail{position:absolute;left:47%;top:59%;width:1.1cqw;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#ef4444 48%,#7f1d1d 80%);box-shadow:0 0 1.5cqw #fca5a5;opacity:0;animation:ckBallFlight 5.8s linear infinite}
.ck-scorebug{position:absolute;right:2%;top:4%;display:flex;align-items:center;gap:.8cqw;padding:.65cqw 1.2cqw;background:linear-gradient(110deg,#061a2d,#123b52);border:1px solid #facc15;border-left:.5cqw solid #facc15;border-radius:.7cqw;color:#fff;font:900 1.5cqw/1 system-ui;letter-spacing:.12em;box-shadow:0 .4cqw 1.5cqw #020617aa;animation:ckBugPulse 3s ease-in-out infinite}
.ck-scorebug span{background:#dc2626;padding:.35cqw .65cqw;border-radius:.25cqw;animation:ckLiveBlink 1s steps(2) infinite}
.ck-scorebug i{color:#ef4444;font-style:normal;font-size:1.2em}
@keyframes ckBowlerRun{0%,10%{transform:translate(-9cqw,0)}35%{transform:translate(0,0)}43%{transform:translate(1cqw,-1cqh)}55%,100%{transform:translate(0,0)}}
@keyframes ckRunBody{from{transform:rotate(-4deg) translateY(-.4cqh)}to{transform:rotate(5deg) translateY(.4cqh)}}
@keyframes ckArmBowl{0%,36%{transform:rotate(5deg)}43%{transform:rotate(-110deg)}49%{transform:rotate(65deg)}58%,100%{transform:rotate(0)}}
@keyframes ckBatterShift{0%,38%{transform:translateX(0)}48%{transform:translateX(-1cqw)}56%,100%{transform:translateX(0)}}
@keyframes ckBatSwing{0%,43%{transform:rotate(0)}51%{transform:rotate(-78deg)}60%{transform:rotate(22deg)}72%,100%{transform:rotate(0)}}
@keyframes ckFieldMove{from{transform:translateY(0)}to{transform:translateY(-1.3cqh) translateX(1cqw)}}
@keyframes ckBallFlight{0%,39%{opacity:0;transform:translate(0,0) scale(.25)}44%{opacity:1}55%{opacity:1;transform:translate(10cqw,-9cqh) scale(1.1)}70%,100%{opacity:0;transform:translate(23cqw,-17cqh) scale(.45)}}
@keyframes ckBugPulse{0%,100%{filter:brightness(1)}50%{filter:brightness(1.35)}}
@keyframes ckLiveBlink{50%{opacity:.45}}
.cv[data-theme="cricket"] .bx:not(.cam){border:1px solid #facc15!important;border-radius:1.05cqw!important;background:linear-gradient(135deg,#061a2beF,#0b4938dd 58%,#071a2bdd)!important;box-shadow:inset 0 0 0 1px #ffffff20,inset 0 0 1.6cqw #facc1520,0 .45cqw 1.5cqw #020617b8,0 0 1.1cqw #16a34a66!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);padding:1cqw}
.cv[data-theme="cricket"] .bx:not(.cam)::before{content:"";position:absolute;inset:0 0 auto;height:.5cqw;min-height:2px;background:linear-gradient(90deg,#facc15,#fff7bf,#16a34a);opacity:.95;pointer-events:none}
.cv[data-theme="cricket"] .bx[data-b="question"]{border:2px solid #facc15!important;background:linear-gradient(125deg,#071b31f5,#0c3b36ed)!important;box-shadow:inset 0 0 2cqw #38bdf833,0 .6cqw 2cqw #020617cc,0 0 1.8cqw #facc1540!important}
.cv[data-theme="cricket"] .bx[data-b="timer"]{border:2px solid #facc15!important;background:linear-gradient(135deg,#7f1d1d,#dc2626 55%,#450a0a)!important;box-shadow:0 0 2cqw #ef444477,inset 0 0 1cqw #fff5!important;font-variant-numeric:tabular-nums}
.cv[data-theme="cricket"] .op{border:1px solid #facc1588;border-radius:.65em;background:linear-gradient(100deg,#0b2638dd,#0b4938dd);box-shadow:inset 0 1px #ffffff22}
.cv[data-theme="cricket"] .op b{background:linear-gradient(145deg,#facc15,#b45309);color:#111827;box-shadow:0 0 .6em #facc1577}
.cv[data-theme="cricket"] .op.ok{background:linear-gradient(100deg,#15803d,#22c55e)!important;border-color:#bbf7d0}
.cv[data-theme="cricket"] .op.bad{background:linear-gradient(100deg,#991b1b,#ef4444)!important;border-color:#fecaca}
.cv[data-theme="cricket"] .bx{border-color:#facc15!important;box-shadow:0 0 1cqw #16a34a88;text-shadow:0 .15cqw .5cqw #000,0 0 1cqw #000a;animation:ckIn .55s cubic-bezier(.2,.9,.3,1.2) both}.cv[data-theme="cricket"] .bx:not(.cam){background:linear-gradient(135deg,#022c2273,#064e3b40)!important}
@keyframes ckIn{from{opacity:0;transform:translateY(2.5cqw) scale(.97)}to{opacity:1}}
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
.bx[data-b=timer]::after{content:"";position:absolute;left:0;bottom:0;height:7%;width:100%;background:currentColor;opacity:.75;transform-origin:0 50%;transform:scaleX(var(--tp,0));transition:transform .25s linear}
.cv .bx.low{color:#fecaca!important;box-shadow:0 0 2cqw #ef4444!important;animation:tLow .5s ease-in-out infinite alternate!important}
@keyframes tLow{from{transform:scale(1)}to{transform:scale(1.04)}}`;document.head.appendChild(s)}

// सवाल + 4 ऑप्शन अलग-अलग पट्टियों में (ताकि चुना/सही/गलत रंग दिख सके)
function quizEl(q,wide){const w=document.createElement("div");w.className="qz";const h=document.createElement("div");h.className="qq";h.textContent=q.question||"";w.appendChild(h);
const os=q.options||[];if(os.length){const g=document.createElement("div");g.className="qo"+(wide?" two":"");os.forEach((o,i)=>{const r=document.createElement("div");r.className="op";r.dataset.i=i;const k=document.createElement("b");k.textContent=LET[i];const s=document.createElement("span");s.textContent=o;r.append(k,s);g.appendChild(r)});w.appendChild(g)}return w}
function paintOps(e,d){const ops=e.querySelectorAll(".op");if(!ops.length)return;const s=d.show||{},rev=!!s.answer,ci=correctIndex(d.q),sel=d.sel==null||d.sel===""?-1:+d.sel;
ops.forEach(o=>{const i=+o.dataset.i;let c="op";if(rev)c+=i===ci?" ok":i===sel?" bad":" dim";else if(i===sel)c+=" sel";if(o.className!==c)o.className=c})}

function make(b,t,ed,sel,cy,d,wide){const e=document.createElement("div"),cam=b.bind=="camera",al=Math.round(b.bgOpacity*2.55).toString(16).padStart(2,"0"),c1=b.bg+al;e.className="bx"+(b.id===sel?" sel":"")+(cam?" cam":"");e.dataset.id=b.id;if(b.hide)e.style.opacity=.3;Object.assign(e.style,{color:b.color,fontSize:b.fs+"cqw",background:cam&&!ed?"none":b.g2?"linear-gradient(135deg,"+c1+","+b.g2+al+")":c1,fontFamily:b.ff||"system-ui,sans-serif",fontWeight:b.fw||700,letterSpacing:(b.ls||0)+"em",textAlign:b.al||"center",justifyContent:{left:"flex-start",right:"flex-end"}[b.al]||"center",border:b.bw?b.bw+"px solid "+(b.bc||"#fff"):"none",borderRadius:(b.rad||0)+"cqw",boxShadow:b.sh?"0 0 "+b.sh+"px #000c":"none"});if(ed&&!t&&b.bind!="image"&&b.bind!="pdf")t="["+b.bind+"]";
if(b.bind=="image"){const U=Object.values(b.urls||[]),Ls=U.length?U:[b.text||""],sc=(b.sec||5)*1000,k=Math.floor(Date.now()/sc)%Ls.length,i=new Image();i.src=Ls[k];i.style.cssText="width:100%;height:100%;pointer-events:none;object-fit:"+(b.fit||"contain");if(Ls.length>1){i._u=Ls;i._s=sc;i.dataset.sl=1;i.dataset.k=k}e.appendChild(i)}
else if(b.bind=="pdf"){const c=document.createElement("canvas");c.style.cssText="width:100%;height:100%;object-fit:contain;pointer-events:none";e.appendChild(c);pdf(c,b.text,b.page||1)}
else if(b.bind=="timer"){e.dataset.b="timer";e.textContent=t}
else if(b.bind=="question"&&!b.dir&&d&&d.q&&(d.show||{}).question){e.dataset.b="question";e.appendChild(quizEl(d.q,wide))}
else if(b.dir)e.appendChild(mq(b,t));else e.textContent=t;
if(cy){const w=document.createElement("div");w.className="cw";w.style.cssText="display:flex;align-items:center;justify-content:center;flex:none;width:100%;height:"+100/cy+"%;transform:scaleY("+cy+")";while(e.firstChild)w.appendChild(e.firstChild);e.appendChild(w)}if(ed&&b.id===sel){const h=document.createElement("i");h.className="rz";e.appendChild(h)}return e}
function cameraMask(bs){const cams=bs.filter(b=>b.bind=="camera"&&b.w>0&&b.h>0);if(!cams.length)return"none";const holes=cams.map(b=>'<rect x="'+Number(b.x).toFixed(3)+'" y="'+Number(b.y).toFixed(3)+'" width="'+Number(b.w).toFixed(3)+'" height="'+Number(b.h).toFixed(3)+'" fill="black"/>').join("");const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100" style="mask-type:luminance"><rect width="100" height="100" fill="white"/>'+holes+'</mask><rect width="100" height="100" fill="white" mask="url(#m)"/></svg>';return'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")'}
function hole(bs,i,b){if(b.bind=="camera")return"none";const hs=[],p=(v,o,s)=>((v-o)/s*100).toFixed(3)+"%";for(let j=0;j<bs.length;j++){const c=bs[j];if(j==i||c.bind!="camera")continue;const x1=Math.max(b.x,c.x),y1=Math.max(b.y,c.y),x2=Math.min(b.x+b.w,c.x+c.w),y2=Math.min(b.y+b.h,c.y+c.h);if(x2<=x1||y2<=y1)continue;hs.push(p(x1,b.x,b.w)+" "+p(y1,b.y,b.h)+","+p(x2,b.x,b.w)+" "+p(y1,b.y,b.h)+","+p(x2,b.x,b.w)+" "+p(y2,b.y,b.h)+","+p(x1,b.x,b.w)+" "+p(y2,b.y,b.h)+","+p(x1,b.x,b.w)+" "+p(y1,b.y,b.h)+",0 0")}return hs.length?"polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,"+hs.join(",")+")":"none"}

// क्रिकेट थीम की परतें: पीछे स्टेडियम (ckbg), सबसे ऊपर SIX/OUT धमाका (ckfx)। दोनों हमेशा बॉक्सों के बाद रहती हैं।
function cricketLayers(root,on){let bg=root._ckbg,fx=root._ckfx;
if(!on){if(bg){bg.remove();fx.remove();root._ckbg=root._ckfx=null}return null}
if(!bg){bg=document.createElement("div");bg.className="ckbg";bg.innerHTML=STAGE+'<div class="ck-bat">'+BAT+'</div><div class="ck-ball">'+BALL+'</div>';fx=document.createElement("div");fx.className="ckfx";root._ckbg=bg;root._ckfx=fx}
if(root.lastElementChild!==fx||fx.previousElementSibling!==bg){root.appendChild(bg);root.appendChild(fx)}return fx}
function cricketBurst(root,fx,d){const q=d.q,s=d.show||{},qk=q?q.n+"~"+q.question:"",key=qk+"|"+(s.answer?1:0),prev=root._ckKey;root._ckKey=key;
if(!fx||prev===undefined||prev===key||!q||!s.answer||prev.split("|")[0]!==qk)return;
const sel=d.sel==null||d.sel===""?-1:+d.sel;if(sel<0)return;const ok=sel===correctIndex(q);
const cols=ok?["#facc15","#22c55e","#38bdf8","#f472b6","#fff"]:["#ef4444","#f97316","#fff"];let h='<div class="ckb '+(ok?"ok":"bad")+'"><span class="ckt">'+(ok?"SIX!":"OUT!")+'</span><span class="cks">'+(ok?"🏏 सही जवाब!":"☝️ गलत जवाब")+'</span></div>';
for(let i=0;i<(ok?28:12);i++){const a=Math.random()*6.283,r=25+Math.random()*30;h+='<i class="ckc" style="background:'+cols[i%cols.length]+';--dx:'+(Math.cos(a)*r).toFixed(1)+'cqw;--dy:'+(Math.sin(a)*r).toFixed(1)+'cqh;--r:'+Math.round(Math.random()*720-360)+'deg;animation-delay:'+(Math.random()*.15).toFixed(2)+'s"></i>'}
fx.innerHTML=h;clearTimeout(root._ckT);root._ckT=setTimeout(()=>{fx.innerHTML=""},2700)}

export function renderCanvas(root,L,d,ed,sel){css();root.className="cv"+(ed?" ed":"");root.dataset.theme=L.theme||"classic";const M=root._m||(root._m=new Map()),cy=ed?0:+root.dataset.cy||0,seen=new Set(),R=L.ratio=="9:16"?9/16:16/9;const bs=Object.values((L.layouts||{})[L.ratio]||{}).filter(b=>ed||!b.hide);const hasCamera=bs.some(b=>b.bind=="camera"&&b.w>0&&b.h>0);root.style.background=hasCamera?"transparent":"";root.style.setProperty("--camera-cutout",hasCamera?cameraMask(bs):"none");
bs.forEach((b,i)=>{const t=txt(b,d),wide=b.bind=="question"&&b.w*R>b.h*2.2,sg=JSON.stringify({...b,x:0,y:0,w:0,h:0,zoom:0,px:0,py:0,rot:0})+"|"+t+"|"+(b.id===sel)+"|"+cy+"|"+wide;let r=M.get(b.id);if(!r||r.sg!==sg){const e=make(b,t,ed,sel,cy,d,wide);if(r)r.e.replaceWith(e);r={e,sg};M.set(b.id,r)}const e=r.e,s=e.style;s.left=b.x+"%";s.top=b.y+"%";s.width=b.w+"%";s.height=b.h+"%";s.transform=b.rot?"rotate("+b.rot+"deg)":"";s.clipPath=hole(bs,i,b);const z=e.querySelector("img,canvas");if(z)z.style.transform=zt(b);if(b.bind=="question")paintOps(e,d);if(root.children[i]!==e)root.insertBefore(e,root.children[i]||null);seen.add(b.id)});
M.forEach((r,id)=>{if(!seen.has(id)){r.e.remove();M.delete(id)}});
const fx=cricketLayers(root,L.theme=="cricket");cricketBurst(root,fx,d);tick(root,d)}
export const tick=(r,d)=>{r.querySelectorAll("[data-b=timer]").forEach(e=>{const t=d.timer||{},l=left(t),tot=+t.total||0;(e.querySelector(".cw")||e).textContent=fmt(l);e.style.setProperty("--tp",tot?Math.min(1,l/tot).toFixed(3):0);e.classList.toggle("low",!!t.running&&tot>0&&l<=5)});r.querySelectorAll("img[data-sl]").forEach(i=>{const k=Math.floor(Date.now()/i._s)%i._u.length;if(i.dataset.k!=k){i.dataset.k=k;i.src=i._u[k]}})};
