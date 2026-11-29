import * as St from "./store.js";
const presets={
 neon:{name:"Neon Arena",bg:"#080b22",panel:"#11183d",accent:"#00e5ff",glow:"#7c3aed",anim:"neon"},
 gold:{name:"Golden Quiz",bg:"#17100a",panel:"#30200d",accent:"#ffd166",glow:"#f97316",anim:"gold"},
 studio:{name:"Broadcast Studio",bg:"#071b2b",panel:"#12344b",accent:"#38bdf8",glow:"#2563eb",anim:"studio"},
 minimal:{name:"Clean Minimal",bg:"#101820",panel:"#263746",accent:"#f8fafc",glow:"#64748b",anim:"minimal"},
 cosmic:{name:"Cosmic Night",bg:"#160b2e",panel:"#2b1550",accent:"#d8b4fe",glow:"#a855f7",anim:"cosmic"}
};
const mk=(o)=>St.mk(o);
function layout(id,ratio){
 const tall=ratio==="9:16";
 const base=tall?
  [{bind:"qno",x:5,y:3,w:90,h:7,fs:3.2},{bind:"question",x:5,y:13,w:90,h:23,fs:3.1},{bind:"answer",x:5,y:41,w:90,h:13,fs:3.1},{bind:"explanation",x:5,y:57,w:90,h:19,fs:2.1},{bind:"timer",x:5,y:80,w:25,h:8,fs:4},{bind:"stats",x:35,y:80,w:60,h:15,fs:1.8}]:
  [{bind:"qno",x:3,y:4,w:15,h:10,fs:2.2},{bind:"question",x:21,y:4,w:76,h:30,fs:3.2},{bind:"answer",x:3,y:39,w:45,h:19,fs:2.8},{bind:"explanation",x:51,y:39,w:46,h:32,fs:2.0},{bind:"timer",x:3,y:76,w:18,h:15,fs:4.2},{bind:"stats",x:24,y:76,w:73,h:15,fs:1.8}];
 const p=presets[id];return base.map((b,i)=>mk({...b,bg:p.panel,color:"#ffffff",bgOpacity:b.bind==="qno"?96:88,rad:1.2,bw:b.bind==="question"?2:1,bc:p.accent,sh: id==="minimal"?0:18,g2:i%2===0?p.glow:"",fw:800}));
}
export function installThemes(){
 const panel=document.getElementById("sec1");if(!panel||document.getElementById("themeSec"))return;
 const sec=document.createElement("div");sec.className="sec";sec.id="themeSec";
 sec.innerHTML='<h3>🎨 Theme Presets</h3><div class="row"><select id="themePick" style="flex:1"><option value="neon">Neon Arena</option><option value="gold">Golden Quiz</option><option value="studio">Broadcast Studio</option><option value="minimal">Clean Minimal</option><option value="cosmic">Cosmic Night</option></select><button id="applyTheme">Apply Theme</button></div><small>थीम चुनकर Apply करें। यही डिजाइन लाइव Overlay पर भी लागू होगा।</small><div id="themeSwatches" class="row"></div>';
 panel.parentNode.insertBefore(sec,panel.nextSibling);
 const sw=document.getElementById("themeSwatches");Object.entries(presets).forEach(([id,p])=>{const b=document.createElement("button");b.textContent=p.name;b.style.cssText="border-color:"+p.accent+";background:linear-gradient(120deg,"+p.bg+","+p.panel+")";b.onclick=()=>{document.getElementById("themePick").value=id;apply(id)};sw.appendChild(b)});
 function apply(id){const p=presets[id];if(!p)return;St.snap();const ratio=St.S.L.ratio||"16:9";St.S.L.theme=id;St.S.L.layouts[ratio]=layout(id,ratio);St.pubL();document.documentElement.style.setProperty("--theme-bg",p.bg);document.getElementById("themePick").value=id;window.dispatchEvent(new Event("smartoverlay-theme"));if(window.smartOverlayDraw)window.smartOverlayDraw();else document.getElementById("cv")&&document.getElementById("cv").dispatchEvent(new Event("themechange"));}
 document.getElementById("applyTheme").onclick=()=>apply(document.getElementById("themePick").value);
 if(presets[St.S.L.theme])document.getElementById("themePick").value=St.S.L.theme;
}
