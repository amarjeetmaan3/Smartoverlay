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

// बिना इंटरनेट/लाइब्रेरी के .xlsx पढ़ना (zip + XML), पहली शीट
export const nativeXlsx=async buf=>{const u=new Uint8Array(buf),dv=new DataView(buf),td=new TextDecoder();let e=u.length-22;while(e>=0&&dv.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw new Error("xlsx फ़ाइल नहीं");
const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const F={};
for(let i=0;i<n;i++){const m=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true),nm=td.decode(u.subarray(p+46,p+46+nl));F[nm]={m,cs,lo};p+=46+nl+xl+cl}
const rd=async nm=>{const f=F[nm];if(!f)return null;const l=f.lo,d0=l+30+dv.getUint16(l+26,true)+dv.getUint16(l+28,true),raw=u.subarray(d0,d0+f.cs);if(f.m===0)return td.decode(raw);const ds=new DecompressionStream("deflate-raw"),w=ds.writable.getWriter();w.write(raw);w.close();return td.decode(await new Response(ds.readable).arrayBuffer())};
const X=t=>new DOMParser().parseFromString(t,"application/xml"),sn=Object.keys(F).filter(k=>/^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort((a,b)=>parseInt(a.replace(/\D/g,""))-parseInt(b.replace(/\D/g,"")))[0];if(!sn)throw new Error("शीट नहीं मिली");
const ss=[];const st=await rd("xl/sharedStrings.xml");if(st)[...X(st).getElementsByTagName("si")].forEach(si=>ss.push([...si.getElementsByTagName("t")].map(t=>t.textContent).join("")));
const col=r=>{let c=0;for(const ch of r.replace(/\d/g,""))c=c*26+ch.charCodeAt(0)-64;return c-1};
const rows=[];[...X(await rd(sn)).getElementsByTagName("row")].forEach(r=>{const o=[];[...r.getElementsByTagName("c")].forEach(c=>{const t=c.getAttribute("t"),v=c.getElementsByTagName("v")[0],i=col(c.getAttribute("r")||"A1");let x="";if(t==="s")x=ss[+(v&&v.textContent)]||"";else if(t==="inlineStr")x=[...c.getElementsByTagName("t")].map(q=>q.textContent).join("");else x=v?v.textContent:"";o[i]=x});rows.push(o)});
const q=x=>{x=x==null?"":String(x);return /[\t\n\r"]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x};return rows.map(r=>Array.from(r,q).join("\t")).join("\n")};
export const XL=()=>window.XLSX?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";s.onload=ok;s.onerror=()=>no(new Error("Excel लाइब्रेरी लोड नहीं हुई"));document.head.appendChild(s)});
export const readFile=async f=>{const ab=await f.arrayBuffer();if(/\.xlsx?$/i.test(f.name)){try{return await nativeXlsx(ab)}catch(er){await XL();const w=XLSX.read(ab);return XLSX.utils.sheet_to_csv(w.Sheets[w.SheetNames[0]],{FS:"\t"})}}const u=new Uint8Array(ab),e=u[0]==255&&u[1]==254?"utf-16le":u[0]==254&&u[1]==255?"utf-16be":"utf-8";return new TextDecoder(e).decode(u)};
