// 🏏 Cricket Stadium थीम — स्टेडियम, खिलाड़ी, मैच एनिमेशन और ब्रॉडकास्ट ग्राफिक्स
// भारी चीज़ें (स्टेडियम, खिलाड़ियों के चित्र) एक बार image बनकर रहती हैं;
// हिलने वाली चीज़ें सिर्फ transform/opacity से चलती हैं (MB Live Studio / WebView में हल्का)।

const enc=s=>'url("data:image/svg+xml,'+encodeURIComponent(s).replace(/'/g,"%27")+'")';
const SK="#c98a5e";

// ---------- खिलाड़ी (40x100 का चित्र, पैर नीचे बीच में) ----------
function fig(o){
 const{jer="#1d4ed8",trim="#facc15",tro="#f8fafc",cap,helmet,pads,gloves,hat,arms=true,hold,back,num,bat}=o;
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 100">';
 s+='<ellipse cx="20" cy="97" rx="13" ry="2.6" fill="#000" opacity=".4"/>';
 const leg=pads?"#ffffff":tro;
 s+='<rect x="12.5" y="57" width="6.5" height="36" rx="3" fill="'+leg+'"/><rect x="21" y="57" width="6.5" height="36" rx="3" fill="'+leg+'"/>';
 if(pads)s+='<g stroke="#94a3b8" stroke-width=".8">'+[64,71,78,85].map(y=>'<line x1="13.5" y1="'+y+'" x2="18" y2="'+y+'"/><line x1="22" y1="'+y+'" x2="26.5" y2="'+y+'"/>').join("")+'</g>';
 s+='<rect x="11.5" y="91.5" width="8" height="4.5" rx="2" fill="#111827"/><rect x="20.5" y="91.5" width="8" height="4.5" rx="2" fill="#111827"/>';
 if(bat)s+='<rect x="29.5" y="52" width="4.5" height="40" rx="1.5" fill="#e8c27a" stroke="#a16207" stroke-width=".8" transform="rotate(8 31 52)"/>';
 s+='<rect x="10" y="27" width="20" height="33" rx="6" fill="'+jer+'"/><rect x="10" y="41" width="20" height="2.6" fill="'+trim+'"/><rect x="10" y="27" width="20" height="4" rx="2" fill="'+trim+'" opacity=".55"/>';
 if(num)s+='<text x="20" y="38.5" font-size="8" font-weight="900" text-anchor="middle" fill="'+trim+'" font-family="Arial,sans-serif">'+num+'</text>';
 if(arms)s+='<rect x="5.5" y="29" width="5.5" height="24" rx="2.75" fill="'+jer+'"/><rect x="29" y="29" width="5.5" height="24" rx="2.75" fill="'+jer+'"/><circle cx="8.2" cy="54" r="3" fill="'+(gloves||SK)+'"/><circle cx="31.8" cy="54" r="3" fill="'+(gloves||SK)+'"/>';
 if(hold)s+='<path d="M11.5 31 L19 49 M28.5 31 L22 49" stroke="'+jer+'" stroke-width="5.5" stroke-linecap="round"/><circle cx="20.5" cy="50" r="3.4" fill="'+(gloves||"#f8fafc")+'"/>';
 s+='<rect x="17.5" y="21.5" width="5" height="6.5" fill="'+SK+'"/><circle cx="20" cy="16" r="7.5" fill="'+(back?"#1f2937":SK)+'"/>';
 if(helmet)s+='<path d="M11.8 16.5 A8.2 8.2 0 0 1 28.2 16.5 L28.8 18.4 L11.2 18.4 Z" fill="'+helmet+'"/><g stroke="#e2e8f0" stroke-width=".9"><line x1="13" y1="20" x2="27" y2="20"/><line x1="13.6" y1="22.4" x2="26.4" y2="22.4"/><line x1="20" y1="18.4" x2="20" y2="23.5"/></g>';
 else if(hat)s+='<ellipse cx="20" cy="11.6" rx="12" ry="2.6" fill="#f8fafc"/><path d="M14 11.8 Q20 3 26 11.8 Z" fill="#f1f5f9"/>';
 else if(cap)s+='<path d="M12.6 13.6 Q20 4 27.4 13.6 Z" fill="'+cap+'"/><rect x="'+(back?11:19.5)+'" y="12.4" width="9.5" height="2.3" rx="1.1" fill="'+cap+'"/>';
 return s+'</svg>'}
const IMG={
 f:fig({jer:"#1d4ed8",trim:"#facc15",cap:"#1e3a8a"}),
 fb:fig({jer:"#1d4ed8",trim:"#facc15",cap:"#1e3a8a",back:true,num:"10"}),
 kp:fig({jer:"#1d4ed8",trim:"#facc15",cap:"#1e3a8a",pads:true,gloves:"#b45309"}),
 bt:fig({jer:"#f97316",trim:"#1e3a8a",helmet:"#1e3a8a",pads:true,arms:false,hold:true}),
 ns:fig({jer:"#f97316",trim:"#1e3a8a",helmet:"#1e3a8a",pads:true,bat:true,gloves:"#f8fafc"}),
 um:fig({jer:"#f1f5f9",trim:"#cbd5e1",tro:"#111827",hat:true,arms:false}),
 bw:fig({jer:"#1d4ed8",trim:"#facc15",back:true,num:"7",arms:false})
};
const BATSVG='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 60"><rect x="3.6" y="0" width="2.8" height="18" rx="1.2" fill="#1f2937"/><path d="M1.5 18 Q5 16 8.5 18 L9 56 Q5 60 1 56 Z" fill="#e8c27a" stroke="#a16207" stroke-width=".8"/></svg>';
const BALLSVG='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#dc2626"/><circle cx="14" cy="13" r="6" fill="#fff" opacity=".3"/><path d="M8 7 Q20 20 8 33 M32 7 Q20 20 32 33" stroke="#fef2f2" stroke-width="2" fill="none" stroke-dasharray="2 2.4"/></svg>';

// ---------- स्टेडियम (स्थिर चित्र) ----------
const defs='<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#020617"/><stop offset=".55" stop-color="#0b2545"/><stop offset="1" stop-color="#0f3d3a"/></linearGradient>'+
'<radialGradient id="gl"><stop offset="0" stop-color="#fffbe6" stop-opacity=".9"/><stop offset=".22" stop-color="#fde68a" stop-opacity=".4"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></radialGradient>'+
'<linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7d6" stop-opacity=".26"/><stop offset="1" stop-color="#fff7d6" stop-opacity="0"/></linearGradient>'+
'<pattern id="c1" width="30" height="24" patternUnits="userSpaceOnUse"><rect width="30" height="24" fill="#0b1324"/><circle cx="6" cy="7" r="4.5" fill="#1d4ed8"/><circle cx="19" cy="6" r="4.5" fill="#f59e0b"/><circle cx="12" cy="18" r="4.5" fill="#be123c"/><circle cx="26" cy="17" r="4.5" fill="#e2e8f0"/></pattern>'+
'<pattern id="c2" width="26" height="22" patternUnits="userSpaceOnUse"><rect width="26" height="22" fill="#0a1120"/><circle cx="5" cy="6" r="4" fill="#f97316"/><circle cx="17" cy="5" r="4" fill="#22c55e"/><circle cx="11" cy="16" r="4" fill="#e2e8f0"/><circle cx="23" cy="15" r="4" fill="#1d4ed8"/></pattern>'+
'<pattern id="mw" width="140" height="10" patternUnits="userSpaceOnUse"><rect width="70" height="10" fill="#15803d"/><rect x="70" width="70" height="10" fill="#166534"/></pattern>'+
'<radialGradient id="vg" cx=".5" cy=".55" r=".75"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>';
const tower=(x,s)=>'<g transform="translate('+x+' 0) scale('+s+')"><polygon points="-10,400 10,400 6,95 -6,95" fill="#1e293b"/><rect x="-62" y="40" width="124" height="62" rx="6" fill="#0f172a" stroke="#475569" stroke-width="3"/><g fill="#fffbe6">'+[0,1,2,3].map(c=>[0,1].map(r=>'<rect x="'+(-54+c*28)+'" y="'+(48+r*26)+'" width="22" height="20" rx="3"/>').join("")).join("")+'</g><circle cx="0" cy="72" r="200" fill="url(#gl)"/></g>';
const stumps=(cx,yb,h,w,gap)=>'<g fill="#fef3c7">'+[-1,0,1].map(k=>'<rect x="'+(cx+k*gap-w/2)+'" y="'+(yb-h)+'" width="'+w+'" height="'+h+'" rx="'+w/3+'"/>').join("")+'<rect x="'+(cx-gap-w/2-1)+'" y="'+(yb-h-w*.9)+'" width="'+(gap*2+w+2)+'" height="'+(w*.9)+'" rx="'+w/3+'"/></g>';
const star=(W,H,n)=>{let s="";for(let i=0;i<n;i++){s+='<circle cx="'+((i*373)%W)+'" cy="'+((i*151)%(H*.16))+'" r="'+(1.4+(i%3)*.5)+'" fill="#e2e8f0" opacity="'+(.35+(i%4)*.15)+'"/>'}return s};

function stadiumL(){ // 1600x900
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="none">'+defs+
 '<rect width="1600" height="900" fill="url(#sk)"/>'+star(1600,900,22)+
 '<polygon points="150,80 230,80 640,900 -220,900" fill="url(#bm)"/><polygon points="1370,80 1450,80 1820,900 960,900" fill="url(#bm)"/>'+
 '<path d="M0 300 Q800 175 1600 300 L1600 382 Q800 268 0 382 Z" fill="url(#c1)"/><path d="M0 382 Q800 268 1600 382" stroke="#0b1324" stroke-width="9" fill="none"/>'+
 '<path d="M0 388 Q800 276 1600 388 L1600 466 Q800 360 0 466 Z" fill="url(#c2)"/>'+
 '<path d="M0 300 Q800 175 1600 300" stroke="#475569" stroke-width="12" fill="none"/>'+
 tower(190,1)+tower(1410,1)+
 '<rect x="735" y="414" width="130" height="48" fill="#e5e7eb"/><rect x="0" y="462" width="1600" height="36" fill="#020617"/>'+
 '<ellipse cx="800" cy="930" rx="1150" ry="430" fill="url(#mw)"/>'+
 '<ellipse cx="800" cy="930" rx="1132" ry="420" fill="none" stroke="#dc2626" stroke-width="12" stroke-dasharray="60 60"/><ellipse cx="800" cy="930" rx="1132" ry="420" fill="none" stroke="#1d4ed8" stroke-width="12" stroke-dasharray="60 60" stroke-dashoffset="60"/>'+
 '<ellipse cx="800" cy="930" rx="1105" ry="404" fill="none" stroke="#f8fafc" stroke-opacity=".8" stroke-width="4"/>'+
 '<ellipse cx="800" cy="900" rx="560" ry="240" fill="none" stroke="#f8fafc" stroke-opacity=".35" stroke-width="3" stroke-dasharray="14 12"/>'+
 '<polygon points="768,590 832,590 910,900 690,900" fill="#d6b77a"/><polygon points="768,590 832,590 838,620 762,620" fill="#c9a764"/>'+
 '<line x1="754" y1="612" x2="846" y2="612" stroke="#fff" stroke-width="3"/><line x1="722" y1="745" x2="878" y2="745" stroke="#fff" stroke-width="4"/>'+
 stumps(798,602,30,4,9)+stumps(798,745,55,6,12)+
 '<rect width="1600" height="900" fill="url(#vg)"/></svg>'}

function stadiumP(){ // 900x1600
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1600" preserveAspectRatio="none">'+defs+
 '<rect width="900" height="1600" fill="url(#sk)"/>'+star(900,1600,18)+
 '<polygon points="80,90 140,90 520,1150 -260,1150" fill="url(#bm)"/><polygon points="760,90 820,90 1160,1150 380,1150" fill="url(#bm)"/>'+
 '<path d="M0 300 Q450 220 900 300 L900 500 Q450 440 0 500 Z" fill="url(#c1)"/><path d="M0 500 Q450 440 900 500" stroke="#0b1324" stroke-width="10" fill="none"/>'+
 '<path d="M0 506 Q450 446 900 506 L900 700 Q450 650 0 700 Z" fill="url(#c2)"/>'+
 '<path d="M0 300 Q450 220 900 300" stroke="#475569" stroke-width="12" fill="none"/>'+
 tower(110,.8)+tower(790,.8)+
 '<rect x="385" y="640" width="130" height="60" fill="#e5e7eb"/><rect x="0" y="700" width="900" height="40" fill="#020617"/>'+
 '<ellipse cx="450" cy="1650" rx="900" ry="910" fill="url(#mw)"/>'+
 '<ellipse cx="450" cy="1650" rx="884" ry="896" fill="none" stroke="#dc2626" stroke-width="14" stroke-dasharray="50 50"/><ellipse cx="450" cy="1650" rx="884" ry="896" fill="none" stroke="#1d4ed8" stroke-width="14" stroke-dasharray="50 50" stroke-dashoffset="50"/>'+
 '<ellipse cx="450" cy="1650" rx="855" ry="872" fill="none" stroke="#f8fafc" stroke-opacity=".8" stroke-width="4"/>'+
 '<ellipse cx="450" cy="1240" rx="400" ry="330" fill="none" stroke="#f8fafc" stroke-opacity=".35" stroke-width="3" stroke-dasharray="14 12"/>'+
 '<polygon points="400,880 500,880 650,1600 250,1600" fill="#d6b77a"/><polygon points="400,880 500,880 510,930 390,930" fill="#c9a764"/>'+
 '<line x1="380" y1="930" x2="520" y2="930" stroke="#fff" stroke-width="3"/><line x1="296" y1="1310" x2="604" y2="1310" stroke="#fff" stroke-width="5"/>'+
 stumps(450,930,42,4,10)+stumps(450,1310,95,9,21)+
 '<rect width="900" height="1600" fill="url(#vg)"/></svg>'}

// ---------- जगहें (स्टेज के % में): [x, पैर y, ऊँचाई] ----------
const POS={
 l:{fld:[[54.6,64,5.4],[57.6,64.2,5.4],[63,65.8,5.8,1],[75,70,7,1],[66,76.5,8.4,1],[60,80,9.5],[40,80,9.5,1],[30,74,8],[22,67.2,6.4],[34,61.5,4.8,1],[11,70,6.4]],
  kp:[50,63.8,5.4],bt:[50,68.6,9.4],ns:[56.5,83,15],um:[43.5,83,16],bw:[51.5,81,16],bwFrom:[5,18,1.18],ch:[95,55.5,4.6],chFrom:[-10,4],
  ball:[[51.2,67.5,1],[50.4,64.6,.6],[50.5,62.3,.45],[60,42,.55],[76,24,.38],[86,16,.25]],bs:2.2,
  fw:[[27,14,3.4],[50,8,4],[74,15,3.4]],pc:[[15,45,"SIX!"],[31,41.5,"6"],[68,41.5,"4"],[85,45,"🏏"]],
  fl:[6,20,36,64,80,94],roof:f=>(300-250*f*(1-f))/9,led:[51.33,4],gl:[[11.875,8,30],[88.125,8,30]],wv:[30,20],
  fx:[[140,350],[330,300],[520,268],[700,250],[900,252],[1080,262],[1270,290],[1460,340],[240,420],[610,330],[1010,330],[1380,420]],W:1600,H:900},
 p:{fld:[[55.6,54.6,4.6],[60.6,54.9,4.6],[69,57,5,1],[87,62,6,1],[76,69,7.4,1],[66,76,8.4],[33,76,8.4,1],[22,68,7],[12,60,5.4],[30,52.4,4,1],[8,74,7.4]],
  kp:[50,54.6,4.6],bt:[50,59,8.4],ns:[62,82.5,15],um:[37,82.5,15.5],bw:[52,80.5,16],bwFrom:[6,17,1.2],ch:[99,47.5,4],chFrom:[-10,3.5],
  ball:[[51.5,66.5,1],[50.4,61.5,.6],[50.5,55.5,.42],[62,40,.5],[80,25,.36],[90,17,.25]],bs:1.8,
  fw:[[22,9,3.2],[78,11,3.2],[50,30,3.8]],pc:[[12,41,"SIX!"],[35,39,"6"],[65,39,"4"],[88,41,"🏏"]],
  fl:[5,20,35,65,80,95],roof:f=>(300-160*f*(1-f))/16,led:[43.75,2.5],gl:[[12.2,4.5,34],[87.8,4.5,34]],wv:[24,14],
  fx:[[80,380],[230,350],[400,330],[560,335],[720,355],[850,390],[150,560],[330,530],[520,540],[700,560],[260,640],[640,640]],W:900,H:1600}
};
const SPD={l:[3,57.5],p:[3,49.5]};
const LED='🏏 LIVE CRICKET QUIZ  •  जवाब दीजिए  •  SIX या OUT?  •  ';

// आतिशबाज़ी के बिंदु (एक box-shadow = एक परत)
const fwShadow=c=>{const a=[];for(let k=0;k<16;k++){const t=k/16*6.283,r=k%2?1:.62;a.push((Math.cos(t)*r).toFixed(2)+"em "+(Math.sin(t)*r).toFixed(2)+"em 0 .06em "+c[k%c.length])}return a.join(",")};

const P=(x,y,h,cls,extra="",inner="",flip)=>'<div class="ckp '+cls+'" style="left:'+x+'%;top:'+y+'%;height:'+h+'%'+(flip?";--fx:-1":"")+extra+'">'+inner+'</div>';

export function buildScene(o,fill){
 const Q=POS[o],ballKF=(()=>{const st=[34,40,44,52,60,67];return"@keyframes ckBall_"+o+"{0%,33%{opacity:0;transform:translate("+Q.ball[0][0]+"cqw,"+Q.ball[0][1]+"cqh) translate(-50%,-50%) scale(1)}"+Q.ball.map((b,i)=>st[i]+"%{opacity:"+(i==5?0:1)+";transform:translate("+b[0]+"cqw,"+b[1]+"cqh) translate(-50%,-50%) scale("+b[2]+") rotate("+i*240+"deg)}").join("")+"100%{opacity:0;transform:translate("+Q.ball[5][0]+"cqw,"+Q.ball[5][1]+"cqh) translate(-50%,-50%) scale(.2)}}"})();
 const bf=Q.bwFrom,cf=Q.chFrom;
 let h='<style>'+ballKF+
 '@keyframes ckRun_'+o+'{0%{opacity:0;transform:translate('+bf[0]+'cqw,'+bf[1]+'cqh) scale('+bf[2]+')}4%{opacity:1}'+[8,12,16,20,24].map((p,i)=>p+'%{transform:translate('+(bf[0]*(1-p/30)).toFixed(2)+'cqw,'+(bf[1]*(1-p/30)+(i%2?-.6:.6)).toFixed(2)+'cqh) scale('+(1+(bf[2]-1)*(1-p/30)).toFixed(3)+')}').join("")+'30%{transform:translate(0,0) scale(1)}36%{transform:translate(0,-1cqh) scale(1)}46%{opacity:1;transform:translate(-1.5cqw,.5cqh) scale(1)}56%,100%{opacity:0;transform:translate(-2cqw,1cqh) scale(1)}}'+
 '@keyframes ckChase_'+o+'{0%,46%{transform:translate('+cf[0]+'cqw,'+cf[1]+'cqh)}'+[52,58,64,70].map((p,i)=>p+'%{transform:translate('+(cf[0]*(1-(p-46)/30)).toFixed(2)+'cqw,'+(cf[1]*(1-(p-46)/30)-(i%2?.5:0)).toFixed(2)+'cqh)}').join("")+'76%,90%{opacity:1;transform:translate(0,0)}96%{opacity:0;transform:translate(0,0)}97%{opacity:0;transform:translate('+cf[0]+'cqw,'+cf[1]+'cqh)}100%{opacity:1;transform:translate('+cf[0]+'cqw,'+cf[1]+'cqh)}}'+
 '</style>';
 h+='<div class="ck-stage '+o+(fill?" fill":"")+'">';
 h+=Q.gl.map(g=>'<i class="ck-gl" style="left:'+g[0]+'%;top:'+g[1]+'%;width:'+g[2]+'%"></i>').join("");
 h+='<i class="ck-wv" style="top:'+Q.wv[0]+'%;height:'+Q.wv[1]+'%"></i>';
 h+=[0,1,2].map(g=>'<div class="ck-flg" style="animation-delay:'+g+'s">'+Q.fx.filter((_,k)=>k%3==g).map(([x,y])=>'<i class="ck-fl" style="left:'+(x/Q.W*100).toFixed(2)+'%;top:'+(y/Q.H*100).toFixed(2)+'%"></i>').join("")+'</div>').join("");
 const fcol=["#f97316","#1d4ed8","#facc15","#22c55e","#dc2626","#f8fafc"];
 h+=Q.fl.map((x,i)=>'<i class="ck-flag" style="left:'+x+'%;top:'+Q.roof(x/100).toFixed(2)+'%;--c:'+fcol[i%6]+';animation-delay:-'+(i*.37).toFixed(2)+'s"></i>').join("");
 h+=Q.fw.map((f,i)=>'<i class="ck-fw" style="left:'+f[0]+'%;top:'+f[1]+'%;font-size:'+f[2]+'cqh;animation-delay:'+(i*.18).toFixed(2)+'s;box-shadow:'+fwShadow(i%2?["#facc15","#f97316","#fff"]:["#38bdf8","#22c55e","#f472b6","#fff"])+'"></i>').join("");
 h+=Q.pc.map((p,i)=>'<span class="ck-pc" style="left:'+p[0]+'%;top:'+p[1]+'%;--r:'+(i%2?6:-6)+'deg;animation-delay:'+(i*.08).toFixed(2)+'s">'+p[2]+'</span>').join("");
 h+='<div class="ck-led" style="top:'+Q.led[0]+'%;height:'+Q.led[1]+'%"><div class="ck-ledr"><span>'+LED.repeat(4)+'</span><span>'+LED.repeat(4)+'</span></div></div>';
 // फील्डर (एक साथ बॉलर के साथ अंदर चलते हैं — एक परत)
 h+='<div class="ck-flds">'+Q.fld.map(f=>P(f[0],f[1],f[2],"f","","",f[3])).join("")+'</div>';
 h+=P(Q.kp[0],Q.kp[1],Q.kp[2],"kp-o","",'<i class="ckp kp"></i>');
 h+=P(Q.ch[0],Q.ch[1],Q.ch[2],"ch-o","",'<i class="ckp chs" style="animation-name:ckChase_'+o+'"></i>');
 h+=P(Q.bt[0],Q.bt[1],Q.bt[2],"bt","",'<i class="ck-mbat"></i>');
 h+=P(Q.ns[0],Q.ns[1],Q.ns[2],"ns");
 h+=P(Q.um[0],Q.um[1],Q.um[2],"um","",'<i class="ck-ua l"></i><i class="ck-ua r"></i>');
 h+=P(Q.bw[0],Q.bw[1],Q.bw[2],"bw-o","",'<i class="ckp bw" style="animation-name:ckRun_'+o+'"><i class="ck-barm"></i></i>');
 h+='<div class="ck-spd" style="left:'+SPD[o][0]+'%;top:'+SPD[o][1]+'%"><b>138</b><span>km/h<br>FAST</span></div><div class="ck-ev"><i></i><span>BOUNDARY</span></div>';
 h+='<i class="ck-mball" style="width:'+Q.bs+'cqh;animation-name:ckBall_'+o+'"></i>';
 h+='</div>';
 return h}

const SL=enc(stadiumL()),SP=enc(stadiumP());
export const CK_CSS=`
.cv[data-theme="cricket"]{background:#020617}
.ckbg{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;contain:strict}
.ck-stage{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background-size:100% 100%;container-type:size;overflow:hidden}
.ck-stage.l{width:max(100cqw,177.78cqh);aspect-ratio:16/9;background-image:${SL}}
.ck-stage.p{width:max(100cqw,56.25cqh);aspect-ratio:9/16;background-image:${SP}}
.ck-stage.fill{width:100cqw;height:100cqh;aspect-ratio:auto}
.ck-gl{position:absolute;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,#fffbe6aa 0,#fde68a44 25%,transparent 65%);animation:ckFlick 3.2s ease-in-out infinite alternate}
.ck-wv{position:absolute;left:0;width:18%;border-radius:50%;background:radial-gradient(ellipse,#ffffff30 0,transparent 70%);animation:ckWave 9s linear infinite}
.ck-flg{position:absolute;inset:0;opacity:0;animation:ckFlash 3s ease-out infinite}.ck-fl{position:absolute;width:.7cqh;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,#fff 0 45%,#fff0 70%)}
.ck-flag{position:absolute;width:3.2cqh;height:2cqh;margin:-4.4cqh 0 0 0;background:linear-gradient(90deg,#334155 0 .25cqh,var(--c) .25cqh);border-radius:0 .3cqh .3cqh 0;transform-origin:0 50%;animation:ckFlagW 1.4s ease-in-out infinite alternate}
.ck-flag::after{content:"";position:absolute;left:0;top:0;width:.25cqh;height:4.4cqh;background:#334155}
.ck-fw{position:absolute;width:.22em;height:.22em;margin:-.11em 0 0 -.11em;border-radius:50%;opacity:0;animation:ckFw 7s ease-out infinite}
.ck-pc{position:absolute;transform:translate(-50%,0);padding:.3cqh .9cqh;border-radius:.4cqh;background:#facc15;color:#111827;font:900 2.4cqh/1 Impact,system-ui,sans-serif;box-shadow:0 .3cqh .8cqh #000a;opacity:0;animation:ckPc 7s ease-out infinite}
.ck-pc:nth-of-type(even){background:#f8fafc}
.ck-led{position:absolute;left:0;width:100%;overflow:hidden;white-space:nowrap;display:flex;align-items:center}
.ck-ledr{display:flex;flex:none;animation:ckLed 22s linear infinite}.ck-led span{flex:none;color:#facc15;font:900 2.7cqh/1 Impact,system-ui,sans-serif;padding-right:1em}
.ck-stage.p .ck-led span{font-size:1.9cqh}
.ckp{position:absolute;aspect-ratio:2/5;background:center/100% 100% no-repeat;transform:translate(-50%,-100%) scaleX(var(--fx,1))}
.ckp>.ckp,.ckp>i{position:absolute}
.ckp.f{background-image:${enc(IMG.f)}}
.ck-flds{position:absolute;inset:0;transform-origin:50% 62%;animation:ckWalk 7s ease-in-out infinite}
.kp-o,.ch-o,.bw-o{background:none}
.ckp.kp{left:0;top:0;width:100%;height:100%;transform:none;background-image:${enc(IMG.kp)};transform-origin:50% 100%;animation:ckKeep 7s ease-in-out infinite}
.ckp.chs{left:0;top:0;width:100%;height:100%;transform:none;background-image:${enc(IMG.fb)};animation:7s linear infinite}
.ckp.bt{background-image:${enc(IMG.bt)}}
.ck-mbat{left:47%;top:48%;width:24%;height:52%;background:center/100% 100% no-repeat ${enc(BATSVG)};transform-origin:50% 4%;animation:ckBat 7s ease-in-out infinite}
.ckp.ns{background-image:${enc(IMG.ns)}}
.ckp.um{background-image:${enc(IMG.um)}}
.ck-ua{top:29%;width:14%;height:26%;border-radius:1cqh;background:linear-gradient(#f1f5f9 82%,${SK} 82%);transform-origin:50% 6%;animation:7s ease-in-out infinite}
.ck-ua.l{left:13%;animation-name:ckUmpL}.ck-ua.r{left:73%;animation-name:ckUmpR}
.ckp.bw{left:0;top:0;width:100%;height:100%;transform:none;background-image:${enc(IMG.bw)};transform-origin:50% 100%;animation:7s linear infinite}
.ck-barm{left:70%;top:29%;width:14%;height:26%;border-radius:1cqh;background:linear-gradient(#1d4ed8 82%,${SK} 82%);transform-origin:50% 6%;animation:ckArm 7s linear infinite}
.ck-mball{position:absolute;left:0;top:0;aspect-ratio:1;background:center/100% 100% no-repeat ${enc(BALLSVG)};opacity:0;animation:7s linear infinite}
.ck-spd{position:absolute;display:flex;align-items:center;gap:.8cqh;padding:.5cqh 1.3cqh;border-radius:.6cqh;background:linear-gradient(90deg,#0b1f4a,#123a85);border-left:.6cqh solid #facc15;color:#fff;font:900 1.7cqh/1 system-ui,sans-serif;box-shadow:0 .4cqh 1cqh #000a;opacity:0;animation:ckSpd 7s ease-out infinite}.ck-spd b{font-size:3.6cqh;color:#facc15;font-variant-numeric:tabular-nums}.ck-spd span{font-size:1.2cqh;letter-spacing:.1em;line-height:1.2}
.ck-ev{position:absolute;left:0;right:0;top:34%;height:9%;overflow:hidden;opacity:0;animation:ckEv 7s ease-out infinite;pointer-events:none}.ck-ev i{position:absolute;inset:0;background:linear-gradient(100deg,transparent 0,#facc15 18%,#f59e0b 50%,#facc15 82%,transparent 100%);opacity:.92}.ck-ev span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:900 4.4cqh/1 Impact,system-ui,sans-serif;letter-spacing:.3em;color:#111827}
@keyframes ckSpd{0%,36%{opacity:0;transform:translateX(-120%)}40%{opacity:1;transform:translateX(0)}56%{opacity:1;transform:translateX(0)}60%,100%{opacity:0;transform:translateX(-120%)}}
@keyframes ckEv{0%,64%{opacity:0;transform:scaleX(.1)}68%{opacity:1;transform:scaleX(1)}82%{opacity:1;transform:scaleX(1)}88%,100%{opacity:0;transform:scaleX(1.1)}}
@keyframes ckFlick{0%{opacity:.75}40%{opacity:1}55%{opacity:.85}100%{opacity:1}}
@keyframes ckWave{from{transform:translateX(-120%)}to{transform:translateX(560%)}}
@keyframes ckFlash{0%,82%{opacity:0}85%{opacity:1}100%{opacity:0}}
@keyframes ckLed{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes ckFlagW{from{transform:skewY(-12deg) scaleX(.9)}to{transform:skewY(10deg) scaleX(1)}}
@keyframes ckFw{0%,64%{opacity:0;transform:scale(.15)}68%{opacity:1;transform:scale(.7)}84%{opacity:.9;transform:scale(1.15)}93%,100%{opacity:0;transform:scale(1.25)}}
@keyframes ckPc{0%,62%{opacity:0;transform:translate(-50%,120%) rotate(0)}68%{opacity:1;transform:translate(-50%,0) rotate(var(--r))}74%{transform:translate(-50%,-25%) rotate(calc(var(--r)*-1))}80%{transform:translate(-50%,0) rotate(var(--r))}88%{opacity:1;transform:translate(-50%,-20%) rotate(0)}95%,100%{opacity:0;transform:translate(-50%,120%)}}
@keyframes ckWalk{0%,6%{transform:scale(1)}30%{transform:scale(1.015) translateY(-.4%)}44%{transform:scale(1.018) translateY(-.5%)}70%,100%{transform:scale(1)}}
@keyframes ckKeep{0%,36%{transform:scaleY(.86)}44%{transform:translateY(-8%) scaleY(1)}56%{transform:translateY(-2%) scaleY(1)}66%,100%{transform:scaleY(.86)}}
@keyframes ckBat{0%,34%{transform:rotate(18deg)}40%{transform:rotate(150deg)}44%{transform:rotate(-115deg)}50%{transform:rotate(-140deg)}64%,100%{transform:rotate(18deg)}}
@keyframes ckArm{0%,24%{transform:rotate(12deg)}29%{transform:rotate(-150deg)}33%{transform:rotate(-345deg)}40%,100%{transform:rotate(-360deg)}}
@keyframes ckUmpL{0%,62%{transform:rotate(0)}68%,88%{transform:rotate(168deg)}94%,100%{transform:rotate(0)}}
@keyframes ckUmpR{0%,62%{transform:rotate(0)}68%,88%{transform:rotate(-168deg)}94%,100%{transform:rotate(0)}}

/* ---------- ब्रॉडकास्ट-स्टाइल बॉक्स ---------- */
.cv[data-theme="cricket"] .bx:not(.cam){border-top:.35cqmin solid #facc15;box-shadow:inset 0 -.55cqmin 0 #f59e0b,inset 0 .1cqmin 0 #ffffff22,0 .5cqmin 1.4cqmin #000b;text-shadow:0 .15cqmin .45cqmin #000;animation:ckIn .5s cubic-bezier(.2,.9,.3,1.1) both;padding-top:3.4cqmin}
.cv[data-theme="cricket"] .bx[data-lbl]::before{content:attr(data-lbl);position:absolute;left:0;top:0;z-index:2;padding:.55cqmin 2.4cqmin .55cqmin 1.4cqmin;font:900 1.7cqmin/1 system-ui,sans-serif;letter-spacing:.14em;color:#111827;background:linear-gradient(90deg,#facc15,#f59e0b);clip-path:polygon(0 0,100% 0,calc(100% - 1.4cqmin) 100%,0 100%);text-shadow:none}
.cv[data-theme="cricket"] .bx[data-lbl="● LIVE"]::before{background:linear-gradient(90deg,#dc2626,#991b1b);color:#fff;animation:ckLive 1.2s steps(2) infinite}
.cv[data-theme="cricket"] .bx[data-b=timer]{font-variant-numeric:tabular-nums}
.cv[data-theme="cricket"] .bx[data-b=timer]::after{background:linear-gradient(90deg,#22c55e,#facc15,#ef4444);opacity:1;height:9%}
.cv[data-theme="cricket"] .bx.empty{background:none!important;border:none!important;box-shadow:none!important}
.cv[data-theme="cricket"] .bx.empty::before{display:none}
.cv[data-theme="cricket"] .op{background:linear-gradient(90deg,#0f2f6bee,#0f2f6b99);border:none;border-left:.35em solid #facc15;border-radius:.25em;box-shadow:0 .1em .4em #0008}
.cv[data-theme="cricket"] .op b{background:#facc15;color:#111827;border-radius:.2em;text-shadow:none}
.cv[data-theme="cricket"] .op.sel{background:linear-gradient(90deg,#f59e0b,#fbbf24);border-left-color:#fff;color:#1c1917;text-shadow:none}
.cv[data-theme="cricket"] .op.ok{background:linear-gradient(90deg,#15803d,#22c55e);border-left-color:#bbf7d0}
.cv[data-theme="cricket"] .op.bad{background:linear-gradient(90deg,#991b1b,#ef4444);border-left-color:#fecaca}
.cv[data-theme="cricket"] .op.sel b,.cv[data-theme="cricket"] .op.ok b,.cv[data-theme="cricket"] .op.bad b{background:#fff}
@keyframes ckIn{from{opacity:0;transform:translateX(-3cqw)}to{opacity:1}}
@keyframes ckLive{50%{opacity:.55}}
`;
