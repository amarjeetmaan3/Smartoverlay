import * as St from "./store.js";
// हर थीम सिर्फ़ "शुरुआती डिज़ाइन" है — लगाने के बाद हर बॉक्स की हर चीज़ बदली जा सकती है।
export const presets={
 neon:{name:"Neon Arena",panel:"#11183d",g2:"#7c3aed",bw:2,bc:"#00e5ff",sh:14,shc:"#00e5ffaa",bgo:70,anim:"fade",tag:0,fsx:1.08},
 gold:{name:"Golden Quiz",panel:"#30200d",g2:"#f97316",bw:2,bc:"#ffd166",sh:12,shc:"#f9731688",bgo:70,anim:"slide",tag:0,fsx:1.08},
 studio:{name:"Broadcast Studio",panel:"#12344b",g2:"#2563eb",bw:0,bc:"#38bdf8",sh:10,shc:"#000000aa",bgo:74,anim:"slide",tag:1,tagbg:"#38bdf8",tagfg:"#04111c",bar:.6,barc:"#38bdf8",fsx:1.1},
 minimal:{name:"Clean Minimal",panel:"#263746",g2:"",bw:1,bc:"#94a3b8",sh:0,shc:"#000000cc",bgo:84,anim:"fade",tag:0,fsx:1.08},
 cosmic:{name:"Cosmic Night",panel:"#2b1550",g2:"#a855f7",bw:2,bc:"#d8b4fe",sh:14,shc:"#a855f7aa",bgo:66,anim:"pop",tag:0,fsx:1.08},
 cricket:{name:"🏏 Cricket Stadium",panel:"#071a3e",g2:"#0b3d2e",bw:0,bc:"#facc15",sh:14,shc:"#000000bb",bgo:78,anim:"pop",tag:1,tagbg:"#facc15",tagfg:"#111827",bar:.35,barc:"#facc15",tsh:6,timer:"#facc15",fsx:1.18}
};
const TAG={question:"QUESTION",answer:"ANSWER",explanation:"EXPLANATION",timer:"TIMER",stats:"SCORECARD",qno:"● LIVE"};
const GEO={
 "9:16":[{bind:"qno",x:0,y:0,w:100,h:6,fs:3.4},{bind:"question",x:0,y:6,w:100,h:34,fs:3.7},{bind:"answer",x:0,y:40,w:100,h:5,fs:2.8},{bind:"explanation",x:0,y:62,w:100,h:20,fs:2.5},{bind:"timer",x:0,y:83,w:30,h:17,fs:5},{bind:"stats",x:30,y:83,w:70,h:17,fs:2.2}],
 "16:9":[{bind:"qno",x:0,y:0,w:58,h:9,fs:1.9},{bind:"stats",x:58,y:0,w:42,h:9,fs:1.25},{bind:"question",x:0,y:9,w:100,h:38,fs:3.4},{bind:"answer",x:0,y:80,w:34,h:20,fs:2.8},{bind:"timer",x:34,y:84,w:20,h:16,fs:4.4},{bind:"explanation",x:58,y:78,w:42,h:22,fs:1.9}]};
const CKP=[{bind:"qno",x:0,y:0,w:34,h:5.4,fs:2.2},{bind:"timer",x:34,y:0,w:26,h:5.4,fs:3.7},{bind:"stats",x:60,y:0,w:40,h:5.4,fs:1.45,sf:"c,w,t"},{bind:"question",x:0,y:6.6,w:100,h:35.4,fs:3.7},{bind:"answer",x:0,y:47.6,w:100,h:6,fs:3.1},{bind:"explanation",x:0,y:84.2,w:100,h:15.8,fs:2.4}];
export function layout(id,ratio){
 const p=presets[id];if(!p)return[];
 return (id==="cricket"&&ratio==="9:16"?CKP:GEO[ratio==="9:16"?"9:16":"16:9"]).map(b=>{const t=p.tag&&["question","answer","explanation"].includes(b.bind)&&TAG[b.bind];
  return St.mk({...b,k:b.bind,fs:+(b.fs*p.fsx).toFixed(2),bg:p.panel,g2:p.g2,bgOpacity:p.bgo,color:b.bind==="timer"&&p.timer?p.timer:"#ffffff",fw:800,rad:0,bw:p.bw,bc:p.bc,sh:p.sh,shc:p.shc,tsh:p.tsh||0,anim:p.anim,eh:b.bind==="answer"||b.bind==="explanation"?1:0,tag:t||"",tagbg:b.bind==="qno"&&t?"#dc2626":p.tagbg||"#facc15",tagfg:b.bind==="qno"&&t?"#ffffff":p.tagfg||"#111827",bar:p.bar||0,barc:p.barc||"#facc15"})});
}
// किसी एक बॉक्स का मूल (थीम वाला) रूप: थीम में उसी k / bind का बॉक्स
export function defaultFor(b){const id=St.S.L.theme;if(!presets[id])return null;return layout(id,St.S.L.ratio).find(x=>x.k===(b.k||b.bind))||null}
const NEW=["tag","tagbg","tagfg","bar","barc","shc","anim","eh","tsh","va","pad","lh","tt"];
// पुराने सेव किए लेआउट में नए फ़ील्ड सिर्फ़ तब भरता है जब वे मौजूद ही न हों (बदलाव मिटाए नहीं जाते)
function migrate(){const L=St.S.L;if(!presets[L.theme]||L.mig===3)return;
 Object.keys(L.layouts||{}).forEach(r=>{const defs=layout(L.theme,r);(L.layouts[r]||[]).forEach(b=>{const d=defs.find(x=>x.k===b.bind);if(!d)return;NEW.forEach(k=>{if(b[k]===undefined||(b.k===undefined&&["tag","tagbg","tagfg","bar","barc","shc","anim","eh"].includes(k)))b[k]=d[k]});b.k=b.k||b.bind})});
 L.mig=3;St.pubL()}
export function installThemes(){
 const sec=document.getElementById("themeSec");if(!sec)return;
 const pick=document.getElementById("themePick"),sw=document.getElementById("themeSwatches");if(!pick||!sw)return;
 migrate();
 const redraw=()=>{St.pubL();window.dispatchEvent(new Event("smartoverlay-theme"));if(window.smartOverlayDraw)window.smartOverlayDraw()};
 // सिर्फ़ स्टाइल: बॉक्स, टेक्स्ट, जगह वैसी की वैसी; रंग/किनारा/छाया/बैकग्राउंड थीम के
 const STY=["bg","g2","bgOpacity","color","fw","bw","bc","sh","shc","tsh","anim","bar","barc","rad"];
 const applyStyle=id=>{if(!presets[id])return;St.snap();const L=St.S.L;L.theme=id;L.bgOff=false;L.init=1;
  Object.keys(L.layouts||{}).forEach(r=>{const defs=layout(id,r);(L.layouts[r]||[]).forEach(b=>{if(["camera","image","pdf"].includes(b.bind))return;const d=defs.find(x=>x.k===b.bind)||defs.find(x=>x.k==="question");if(!d)return;STY.forEach(k=>b[k]=d[k]);if(["question","answer","explanation"].includes(b.bind)){b.tag=d.tag;b.tagbg=d.tagbg;b.tagfg=d.tagfg}})});
  pick.value=id;redraw()};
 const apply=id=>{if(!presets[id])return;St.snap();const r=St.S.L.ratio||"16:9";St.S.L.theme=id;St.S.L.mig=3;St.S.L.layouts[r]=layout(id,r);pick.value=id;redraw()};
 if(!sw.dataset.ready){Object.entries(presets).forEach(([id,p])=>{const b=document.createElement("button");b.textContent=p.name;b.style.cssText="border-color:"+p.bc+";background:linear-gradient(120deg,"+p.panel+","+(p.g2||p.panel)+")";b.onclick=()=>{pick.value=id;applyStyle(id)};sw.appendChild(b)});sw.dataset.ready="1"}
 const boxes=()=>St.boxes(),$=i=>document.getElementById(i);
 $("applyTheme").onclick=()=>applyStyle(pick.value);$("applyFull").onclick=()=>{if(confirm("इस सीन के बॉक्स मिटकर थीम का Quiz लेआउट आएगा। ठीक है?"))apply(pick.value)};
 $("resetTheme").onclick=()=>{const id=presets[St.S.L.theme]?St.S.L.theme:pick.value;if(confirm("पूरे लेआउट के रंग, साइज़ और जगह थीम के मूल डिज़ाइन पर लौटेंगे। ठीक है?"))apply(id)};
 $("allOp").oninput=()=>{$("allOpV").textContent=$("allOp").value;boxes().forEach(b=>{if(b.bind!=="camera")b.bgOpacity=+$("allOp").value});redraw()};
 const fs=m=>{St.snap();boxes().forEach(b=>{if(b.fs)b.fs=+(b.fs*m).toFixed(2)});redraw()};
 $("fsUp").onclick=()=>fs(1.08);$("fsDn").onclick=()=>fs(1/1.08);
 const tr=()=>!St.S.L.bgc||St.S.L.bgc==="transparent";$("bgOff").checked=!!St.S.L.bgOff;$("bgTr").checked=tr();$("bgc").value=tr()?"#000000":St.S.L.bgc;
 $("bgOff").onchange=()=>{St.snap();St.S.L.bgOff=$("bgOff").checked;redraw()};
 $("bgc").oninput=()=>{St.S.L.bgc=$("bgc").value;$("bgTr").checked=false;redraw()};$("bgTr").onchange=()=>{St.S.L.bgc=$("bgTr").checked?"transparent":$("bgc").value;redraw()};
 if(presets[St.S.L.theme])pick.value=St.S.L.theme;
}
