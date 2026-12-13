import*as St from"./store.js";import{correctIndex}from"./render.js?v=ck7";import{listenData,setData}from"../firebase.js";
const $=i=>document.getElementById(i)||document.createElement("i");let bank=JSON.parse(localStorage.sq||"[]"),qi=0;
export function parse(t){t=String(t||"").replace(/^\uFEFF/,"");const l0=t.split("\n")[0]||"",cnt=c=>l0.split(c).length-1,d=cnt("\t")>0&&cnt("\t")>=cnt(",")?"\t":cnt(";")>cnt(",")?";":",",RW=[];let r=[],c="",q=false;
for(let i=0;i<t.length;i++){const h=t[i];if(q){if(h=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=h}
else if(h=='"')q=true;else if(h==d){r.push(c);c=""}else if(h=="\n"||h=="\r"){if(h=="\r"&&t[i+1]=="\n")i++;r.push(c);RW.push(r);r=[];c=""}else c+=h}
if(c||r.length){r.push(c);RW.push(r)}
const rows=RW.filter(r=>r.some(x=>String(x).trim()));if(!rows.length)return[];
// कॉलम पहचान: हेडर से (Question/A/B/C/D/Answer/Explanation, हिंदी नाम भी); हेडर न हो तो पहला कॉलम नंबर है या नहीं उससे
const H=rows[0].map(x=>String(x).trim()),f=re=>H.findIndex(x=>re.test(x)),qI=f(/^(question|que|ques|सवाल|प्रश्न)/i),hasH=qI>=0;let m;
if(hasH){const o=l=>f(new RegExp("^(option\\s*|विकल्प\\s*)?"+l+"[\\s.)]*$","i"));m={q:qI,o:[o("a"),o("b"),o("c"),o("d")],a:f(/^(correct\s*)?(answer|ans|उत्तर|जवाब|सही)/i),e:f(/^(explanation|expl|solution|व्याख्या|स्पष्टीकरण|समझाइश)/i)};
if(m.o.some(x=>x<0)){const b=qI+1;m.o=[b,b+1,b+2,b+3]}if(m.a<0)m.a=m.o[3]+1;if(m.e<0)m.e=m.a+1}
else{const k=/^\s*\d+\s*$/.test(rows[0][0]||"")?1:0;m={q:k,o:[k+1,k+2,k+3,k+4],a:k+5,e:k+6}}
return rows.slice(hasH?1:0).map((r,i)=>{const g=x=>String(r[x]==null?"":r[x]);
const o=m.o.map(x=>g(x)).filter(x=>x.trim());let a=g(m.a).trim();if(/^[1-4]$/.test(a))a="ABCD"[+a-1];
const L="ABCD".indexOf(a.toUpperCase());
return{n:i+1,question:g(m.q),options:o,answer:L>=0&&a.length==1&&o[L]?a.toUpperCase()+". "+o[L]:a,explanation:g(m.e)}}).filter(x=>x.question.trim())}

const f2=n=>String(n).padStart(2,"0"),fmt=s=>f2(Math.floor(s/60))+":"+f2(s%60);
// Auto/Manual सेटिंग फ़ोन में याद रहती हैं
const CFG=["secs","autoTimer","autoAns","autoExp","expDelay","autoNext","nextDelay"];

export function startQuestions(redraw){const D=St.S.D;if(D.sel==null)D.sel=-1;D.touchControls=!!D.touchControls;
let cfg={};try{cfg=JSON.parse(localStorage.sqCfg||"{}")}catch(e){}
CFG.forEach(id=>{if(cfg[id]!=null)$(id).value=cfg[id];$(id).addEventListener("change",()=>{cfg[id]=$(id).value;localStorage.sqCfg=JSON.stringify(cfg)})});
const auto=id=>$(id).value==="auto",num=(id,def)=>{const v=$(id).value;return v===""||isNaN(+v)?def:Math.max(0,+v)},secs=()=>Math.max(1,num("secs",30));
let pend=null;const stopPend=()=>{clearTimeout(pend);pend=null;D.act=null},later=(s,fn,k)=>{stopPend();if(k){D.act={k,at:Date.now()+s*1000};St.pubD()}pend=setTimeout(()=>{pend=null;fn()},s*1000)};
const hasExp=()=>!!(D.q&&String(D.q.explanation||"").trim());
const left=()=>{const t=D.timer||{};return t.running?Math.max(0,Math.ceil((t.endsAt-Date.now())/1000)):(t.left||0)};
const OP=["opA","opB","opC","opD"];
const paint=()=>{const q=D.q,os=q&&q.options||[],rev=!!D.show.answer,ci=correctIndex(q);
OP.forEach((id,i)=>{const b=$(id);if(!os[i]){b.style.display="none";return}b.style.display="";b.textContent="ABCD"[i]+". "+os[i];
let bg="#1c2430",bc="#2b3644",col="#f4f7fb";if(rev&&i===ci){bg="#16a34a";bc="#86efac"}else if(rev&&i===D.sel){bg="#dc2626";bc="#fca5a5"}else if(!rev&&i===D.sel){bg="#f59e0b";bc="#fde68a";col="#1c1917"}else if(rev){col="#8a99ad"}
Object.assign(b.style,{background:bg,borderColor:bc,color:col})});
$("liveQ").textContent=q?"Q "+q.n+" / "+bank.length:bank.length?bank.length+" सवाल तैयार":"कोई सवाल नहीं";$("startQuiz").textContent=q?"⟲ Quiz दोबारा शुरू (Q1)":"▶ Quiz शुरू करें";
$("revealBtn").textContent=rev?"🙈 Answer छुपाएँ":"✅ Answer दिखाएँ";
const e=$("expBtn");e.disabled=!hasExp();e.style.opacity=hasExp()?1:.45;e.textContent=D.show.explanation?"🙈 Explanation छुपाएँ":"📖 Explanation दिखाएँ"};
const touchState=()=>{const e=$("touchSelectState");e.textContent=D.touchControls?"ON":"OFF";e.style.color=D.touchControls?"#4ade80":"#f87171"};$("touchSelectToggle").checked=D.touchControls;touchState();
const cfgNow=()=>({secs:secs(),autoTimer:$("autoTimer").value,autoAns:$("autoAns").value,autoExp:$("autoExp").value,expDelay:num("expDelay",2),autoNext:$("autoNext").value,nextDelay:num("nextDelay",5)});
const pubBank=()=>setData("smartOverlay/canvas/bank",JSON.parse(JSON.stringify(bank))).catch(console.error);
let lastLocal=0;const sync=()=>{lastLocal=Date.now();D.rev=(D.rev||0)+1;D.by="c";D.cfg=cfgNow();["Q:question","A:answer","E:explanation"].forEach(p=>{const[i,k]=p.split(":");$("chk"+i).checked=!!D.show[k]});
$("qinfo").textContent=!bank.length?"कोई सवाल नहीं":D.q?"सवाल: "+(qi+1)+" / "+bank.length:bank.length+" सवाल लोड — ▶ Quiz शुरू करें दबाएँ";D.total=bank.length;paint();St.pubD();redraw()};
$("touchSelectToggle").onchange=()=>{D.touchControls=!!$("touchSelectToggle").checked;touchState();sync()};
const startTimer=n=>{D.timer={running:true,endsAt:Date.now()+n*1000,left:0,total:n}};
const stopTimer=()=>{const t=D.timer||{};if(t.running){D.timer={running:false,left:left(),total:t.total||secs()}}};
// अगला सवाल Auto हो तो (आखिरी सवाल पर रुक जाता है)
const queueNext=()=>{if(auto("autoNext")&&qi<bank.length-1)later(num("nextDelay",5),()=>go(qi+1),"next")};
const go=i=>{if(!bank.length)return;stopPend();D.paused=0;D.actLeft=null;D.actK=null;qi=(i+bank.length)%bank.length;D.q=bank[qi];D.sel=-1;D.show={question:1,answer:0,explanation:0};
if(auto("autoTimer"))startTimer(secs());else D.timer={running:false,left:secs(),total:secs()};sync()};
const reveal=()=>{if(!D.q)return;stopPend();stopTimer();D.show.answer=1;sync();
if(hasExp()&&!D.show.explanation){if(auto("autoExp"))later(num("expDelay",2),showExp,"exp")}else queueNext()};
const hideAns=()=>{stopPend();D.show.answer=0;sync()};
const showExp=()=>{if(!D.q)return;stopPend();D.show.explanation=1;sync();if(D.show.answer)queueNext()};
const hideExp=()=>{stopPend();D.show.explanation=0;sync()};
const pick=i=>{if(!D.q||D.show.answer)return;D.sel=D.sel===i?-1:i;sync()};
const load=t=>{bank=parse(t);D.paused=0;D.actLeft=null;D.actK=null;if(!bank.length){alert("इस फ़ाइल से कोई सवाल नहीं पढ़ पाया। कॉलम इस क्रम में चाहिए: No, Question, A, B, C, D, Answer, Explanation (पहली लाइन में नाम)।");return}alert(bank.length+" सवाल लोड हुए ("+(bank.filter(q=>q.options.length<2).length?"कुछ सवालों में विकल्प कम हैं — फ़ाइल जाँचो":"सब ठीक")+")");localStorage.sq=JSON.stringify(bank);pubBank();qi=0;stopPend();D.q=null;D.sel=-1;D.show={question:1,answer:0,explanation:0};D.timer={running:false,left:secs(),total:secs()};sync()};
$("startQuiz").onclick=()=>go(0);
const addOne=()=>{const question=$("newQ").value.trim();if(!question)return alert("सवाल लिखिए");const options=[$("newA").value,$("newB").value,$("newC").value,$("newD").value].map(x=>x.trim());if(options.some(x=>!x))return alert("चारों विकल्प भरें");const key=$("newCorrect").value,answer=key+". "+options["ABCD".indexOf(key)];bank.push({n:bank.length+1,question,options,answer,explanation:$("newExplain").value.trim()});localStorage.sq=JSON.stringify(bank);pubBank();$("newQ").value="";["newA","newB","newC","newD","newExplain"].forEach(id=>$(id).value="");go(bank.length-1);};
$("addQuestion").onclick=addOne;
$("importBtn").onclick=()=>load($("csv").value);
// बिना इंटरनेट/लाइब्रेरी के .xlsx पढ़ना (zip + XML), पहली शीट
const nativeXlsx=async buf=>{const u=new Uint8Array(buf),dv=new DataView(buf),td=new TextDecoder();let e=u.length-22;while(e>=0&&dv.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw new Error("xlsx फ़ाइल नहीं");
const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const F={};
for(let i=0;i<n;i++){const m=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true),nm=td.decode(u.subarray(p+46,p+46+nl));F[nm]={m,cs,lo};p+=46+nl+xl+cl}
const rd=async nm=>{const f=F[nm];if(!f)return null;const l=f.lo,d0=l+30+dv.getUint16(l+26,true)+dv.getUint16(l+28,true),raw=u.subarray(d0,d0+f.cs);if(f.m===0)return td.decode(raw);const ds=new DecompressionStream("deflate-raw"),w=ds.writable.getWriter();w.write(raw);w.close();return td.decode(await new Response(ds.readable).arrayBuffer())};
const X=t=>new DOMParser().parseFromString(t,"application/xml"),sn=Object.keys(F).filter(k=>/^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort((a,b)=>parseInt(a.replace(/\D/g,""))-parseInt(b.replace(/\D/g,"")))[0];if(!sn)throw new Error("शीट नहीं मिली");
const ss=[];const st=await rd("xl/sharedStrings.xml");if(st)[...X(st).getElementsByTagName("si")].forEach(si=>ss.push([...si.getElementsByTagName("t")].map(t=>t.textContent).join("")));
const col=r=>{let c=0;for(const ch of r.replace(/\d/g,""))c=c*26+ch.charCodeAt(0)-64;return c-1};
const rows=[];[...X(await rd(sn)).getElementsByTagName("row")].forEach(r=>{const o=[];[...r.getElementsByTagName("c")].forEach(c=>{const t=c.getAttribute("t"),v=c.getElementsByTagName("v")[0],i=col(c.getAttribute("r")||"A1");let x="";if(t==="s")x=ss[+(v&&v.textContent)]||"";else if(t==="inlineStr")x=[...c.getElementsByTagName("t")].map(q=>q.textContent).join("");else x=v?v.textContent:"";o[i]=x});rows.push(o)});
const q=x=>{x=x==null?"":String(x);return /[\t\n\r"]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x};return rows.map(r=>Array.from(r,q).join("\t")).join("\n")};
const XL=()=>window.XLSX?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";s.onload=ok;s.onerror=()=>no(new Error("Excel लाइब्रेरी लोड नहीं हुई"));document.head.appendChild(s)});
$("file").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(/\.xlsx?$/i.test(f.name)){const ab=await f.arrayBuffer();let t;try{t=await nativeXlsx(ab)}catch(er){await XL();const w=XLSX.read(ab);t=XLSX.utils.sheet_to_csv(w.Sheets[w.SheetNames[0]],{FS:"\t"})}load(t)}else{const u=new Uint8Array(await f.arrayBuffer()),e=u[0]==255&&u[1]==254?"utf-16le":u[0]==254&&u[1]==255?"utf-16be":"utf-8";load(new TextDecoder(e).decode(u))}}catch(x){alert("फ़ाइल एरर: "+x.message)}e.target.value=""};
$("prev").onclick=()=>go(qi-1);$("next").onclick=()=>D.q?go(qi+1):go(0);$("rand").onclick=()=>go(Math.floor(Math.random()*bank.length));
$("goBtn").onclick=()=>go((+$("goto").value||1)-1);
OP.forEach((id,i)=>$(id).onclick=()=>pick(i));
$("revealBtn").onclick=()=>D.show.answer?hideAns():reveal();
$("expBtn").onclick=()=>D.show.explanation?hideExp():showExp();
$("chkQ").onchange=()=>{D.show.question=$("chkQ").checked?1:0;sync()};
$("chkA").onchange=()=>$("chkA").checked?reveal():hideAns();
$("chkE").onchange=()=>$("chkE").checked?showExp():hideExp();
$("tStart").onclick=()=>{const t=D.timer||{};if(t.running)return;const n=t.left>0?t.left:secs();D.timer={running:true,endsAt:Date.now()+n*1000,left:0,total:t.left>0&&t.total?t.total:n};sync()};
$("tPause").onclick=()=>{if((D.timer||{}).running){stopTimer();sync()}};
$("tReset").onclick=()=>{D.timer={running:false,left:secs(),total:secs()};sync()};
const S=D.score;try{if(!localStorage.sqWm0){if(S.wm===.25)S.wm=0;localStorage.sqWm0="1"}}catch(e){}const mark=k=>{S[k]++;sync()};
$("sc").onclick=()=>mark("c");$("sw").onclick=()=>mark("w");$("ss").onclick=()=>mark("s");
$("cm").onchange=()=>{S.cm=+$("cm").value;sync()};$("wm").onchange=()=>{S.wm=+$("wm").value;sync()};
$("scReset").onclick=()=>{S.c=S.w=S.s=0;sync()};$("cm").value=S.cm;$("wm").value=S.wm;
setInterval(()=>{const t=D.timer;$("liveT").textContent=fmt(left());$("liveT").style.color=t&&t.running&&left()<=5?"#f87171":"";
if(t&&t.running&&Date.now()>=t.endsAt){t.running=false;t.left=0;if(auto("autoAns"))reveal();else sync()}},250);
// ओवरले से आया टच-चुनाव: सिर्फ़ तब लो जब वही सवाल चल रहा हो, answer खुला न हो और कंट्रोलर ने अभी-अभी खुद कुछ न बदला हो (पुराना snapshot चुनाव को लौटा न दे)
listenData("smartOverlay/canvas",x=>{const d=x&&x.data;
// ओवरले ने (कंट्रोलर रुका/बैकग्राउंड में था तो) अगला कदम खुद चला दिया — वही स्थिति अपना लो और आगे की ऑटो-चेन फिर से बाँध लो
if(d&&d.by==="o"&&d.rev>(D.rev||0)&&d.q){D.rev=d.rev;D.by="o";D.paused=d.paused?1:0;D.actLeft=d.actLeft==null?null:d.actLeft;D.actK=d.actK||null;D.q=d.q;D.sel=d.sel==null?-1:d.sel;D.show=Object.assign({question:1,answer:0,explanation:0},d.show);D.timer=d.timer||D.timer;stopPend();
const k=bank.findIndex(q=>q.n===d.q.n&&q.question===d.q.question);if(k>=0)qi=k;
paint();$("qinfo").textContent="सवाल: "+(qi+1)+" / "+bank.length;["Q:question","A:answer","E:explanation"].forEach(p=>{const[i,kk]=p.split(":");$("chk"+i).checked=!!D.show[kk]});redraw();
if(d.act&&d.act.at){const f=d.act.k==="exp"?showExp:()=>go(qi+1);later(Math.max(0,(d.act.at-Date.now())/1000),f,d.act.k);D.act=d.act}return}
if(!d||d.sel==null||d.sel===D.sel||!D.touchControls||D.show.answer||Date.now()-lastLocal<400)return;if(!D.q||!d.q||d.q.n!==D.q.n||d.q.question!==D.q.question)return;D.sel=d.sel;sync()});
pubBank();if(D.q){const k=bank.findIndex(q=>q.n===D.q.n&&q.question===D.q.question);if(k>=0)qi=k}sync()}
