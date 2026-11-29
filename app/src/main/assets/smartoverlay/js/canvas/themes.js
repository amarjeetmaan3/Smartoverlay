import * as St from "./store.js";
const presets={
 neon:{name:"Neon Arena",bg:"#080b22",panel:"#11183d",accent:"#00e5ff",glow:"#7c3aed"},
 gold:{name:"Golden Quiz",bg:"#17100a",panel:"#30200d",accent:"#ffd166",glow:"#f97316"},
 studio:{name:"Broadcast Studio",bg:"#071b2b",panel:"#12344b",accent:"#38bdf8",glow:"#2563eb"},
 minimal:{name:"Clean Minimal",bg:"#101820",panel:"#263746",accent:"#f8fafc",glow:"#64748b"},
 cosmic:{name:"Cosmic Night",bg:"#160b2e",panel:"#2b1550",accent:"#d8b4fe",glow:"#a855f7"},
 cricket:{name:"🏏 Cricket Stadium",bg:"#041b12",panel:"#073b25",accent:"#facc15",glow:"#16a34a"}
};
const mk=o=>St.mk(o);
function layout(id,ratio){
 const tall=ratio==="9:16",p=presets[id];
 // हर बॉक्स किनारे से किनारे तक जुड़ा है: बीच में खाली पट्टी नहीं।
 const base=tall?[
  {bind:"qno",x:0,y:0,w:100,h:8,fs:3.1},
  {bind:"question",x:0,y:8,w:100,h:32,fs:3.0},
  {bind:"answer",x:0,y:40,w:100,h:18,fs:2.8},
  {bind:"explanation",x:0,y:58,w:100,h:25,fs:2.0},
  {bind:"timer",x:0,y:83,w:30,h:17,fs:4},
  {bind:"stats",x:30,y:83,w:70,h:17,fs:1.7}
 ]:[
  {bind:"qno",x:0,y:0,w:100,h:10,fs:2.1},
  {bind:"question",x:0,y:10,w:100,h:40,fs:3.0},
  {bind:"answer",x:0,y:50,w:60,h:25,fs:2.7},
  {bind:"explanation",x:60,y:50,w:40,h:50,fs:1.9},
  {bind:"timer",x:0,y:75,w:20,h:25,fs:4},
  {bind:"stats",x:20,y:75,w:40,h:25,fs:1.7}
 ];
 return base.map((b,i)=>mk({...b,bg:p.panel,color:"#fff",bgOpacity: id==="minimal"?84:id==="cricket"?55:68,rad:0,bw:id==="minimal"?1:2,bc:p.accent,sh:id==="minimal"?0:16,g2:p.glow,fw:800}));
}
export function installThemes(){
 const panel=document.getElementById("sec1");if(!panel)return;
 let sec=document.getElementById("themeSec");
 if(!sec){
  sec=document.createElement("div");sec.className="sec";sec.id="themeSec";
  sec.innerHTML='<h3>🏏 Theme Presets</h3><div class="row"><select id="themePick" style="flex:1"><option value="neon">Neon Arena</option><option value="gold">Golden Quiz</option><option value="studio">Broadcast Studio</option><option value="minimal">Clean Minimal</option><option value="cosmic">Cosmic Night</option><option value="cricket">🏏 Cricket Stadium</option></select><button id="applyTheme">Apply Theme</button></div><small>थीम लगाने पर पूरा लेआउट और बैकग्राउंड Controller व Live Overlay पर लागू होगा।</small><div id="themeSwatches" class="row"></div>';
  panel.parentNode.insertBefore(sec,panel);
 }
 const pick=document.getElementById("themePick"),sw=document.getElementById("themeSwatches");
 if(!pick||!sw)return;
 if(!sw.dataset.ready){
  Object.entries(presets).forEach(([id,p])=>{const b=document.createElement("button");b.textContent=p.name;b.style.cssText="border-color:"+p.accent+";background:linear-gradient(120deg,"+p.bg+","+p.panel+")";b.onclick=()=>{pick.value=id;apply(id)};sw.appendChild(b)});
  sw.dataset.ready="1";
 }
 function apply(id){const p=presets[id];if(!p)return;St.snap();const ratio=St.S.L.ratio||"16:9";St.S.L.theme=id;St.S.L.layouts[ratio]=layout(id,ratio);St.pubL();document.getElementById("themePick").value=id;window.dispatchEvent(new Event("smartoverlay-theme"));if(window.smartOverlayDraw)window.smartOverlayDraw();}
 document.getElementById("applyTheme").onclick=()=>apply(document.getElementById("themePick").value);
 if(presets[St.S.L.theme])document.getElementById("themePick").value=St.S.L.theme;
}
