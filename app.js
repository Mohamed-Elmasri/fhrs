const TDIG_TTF="AAEAAAAOAIAAAwBgR1BPU0R2THUAAAYEAAAAIEdTVUISdCKFAAAGJAAAADBPUy8yppJpoAAAA9wAAABgY21hcAAMBrwAAAQ8AAAANGdhc3AACAATAAAF+AAAAAxnbHlmnaFKXQAAAOwAAAIuaGVhZBoXdCcAAANUAAAANmhoZWEIjwMGAAADuAAAACRobXR4EQMBuwAAA4wAAAAsbG9jYQJxAxIAAAM8AAAAGG1heHAIHACBAAADHAAAACBuYW1lGyIy7QAABHwAAAFacG9zdP//AAMAAAXYAAAAIHByZXA/cRk9AAAEcAAAAAoAAQAoAFkA4AESAAMAADcnNxeFXV1bWV1cXAABAEb/8QCcAjUAAwAAFxEzEUZWDwJE/eoAAAEAQf/xAXQCNQAKAAAXETQ2MzMVIyIVEUFNRKKaQw8Bu0BJUT3+eAABAEb/8QIgAjUAGwAAARUUBiMiJwYjIicRBxEzFRQzMjU1MxUUMzI1NQIgSzw9JiQ7IxhWVjo4UDo4AjV7OEYhIQr+2S4CRHszM11dMzN7AAEAKAAAAXkCNQAgAAAzIicmNTQ3JjU2NjMzFSMiBhUUFjMzFSMiBhUVFBYzMxfhXTQoS0ABZUtcVSs2Nis8Pi88OzBfMTktP1IxKEtCWE4tIyUuQTEnAikyTgAAAgAj//YBoAHsABAAHAAANzQ2NxYXFhUVBgcGIyInJic3BgYVFRQzMjc1NCYjaVZfNCsDNDJVYDMpA780QHRwAz+zWqwzOWFQUApWLy05LkrxJnU6A3x2CDx1AAABABn/8QFMAjUACgAAFxE0IyM1MzIWFRH1QpqiRE0PAbY9UUlA/nMAAQAUAAAB3wI1AAcAADMDMxMzEzMDvKhaiASLWqsCNf4wAdD9ywABABQAAAHfAjUABwAAMxMzEyMDIwMUqHirWosEiAI1/csB0P4wAAIAI//xAWUCPwAPABsAAAU1BiMiJyY1NDc2MzIWFREDNCMiFRQWFzIzMjcBDyUpIR5fMixJSFNWR1IsJAEDJh8P+BcPJ3xcMi1XTf6EAX5Uai04ARsAAAABAAAACwCAABAAAAAAAAEAAAAAAAAAAAgAAAAAAAAAAAAAAAANABoALgBWAIQAsgDGANkA7AEXAAEAAAABszPXJwpiXw889QgDA+gAAAAA1t5wWQAAAADW4A06/6n+iQWYA/gAAAADAAIAAAAAAAAA6QAXAQgAKADiAEYBjQBBAj4ARgGSACgBugAjAY0AGQHzABQB8wAUAaYAIwABAAACg/6bAMgFev+p/uUFmAABAAAAAAAAAAAAAAAAAAAACwADAfwB9AAFAAACigJYAAAASwKKAlgAAAFeAAMBEAAAAAAGAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAxYm91AEAGYAZpAoP+mwDIA/gBdwAAAAEAAAAAAcYCeSAiACAAAgAAAAIAAAADAAAAFAADAAEAAAAUAAQAIAAAAAQABAABAAAGaf//AAAGYP//+aEAAQAAAACxMAC4ASQYhY0dAAAAAAAHAFoAAwABBAkAAABuAAAAAwABBAkAAQAcAG4AAwABBAkAAgAOAIoAAwABBAkAAwAyAJgAAwABBAkABAAcAMoAAwABBAkABQAaAOYAAwABBAkABgAcAMoAKABjACkAIAAyADAAMQA3ACAAYgB5ACAAQgBvAHUAdAByAG8AcwAgAEkAbgB0AGUAcgBuAGEAdABpAG8AbgBhAGwALgAgAEEAbABsACAAcgBpAGcAaAB0AHMAIAByAGUAcwBlAHIAdgBlAGQALgBUAGEAagBhAHcAYQBsACAATQBlAGQAaQB1AG0AUgBlAGcAdQBsAGEAcgAxAC4AMAAwADAAOwAxAEIATwBVADsAVABhAGoAYQB3AGEAbAAtAE0AZQBkAGkAdQBtAFQAYQBqAGEAdwBhAGwALQBNAGUAZABpAHUAbQBWAGUAcgBzAGkAbwBuACAAMQAuADcAMAAwAAAAAwAAAAAAAP/8AAMAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAIACAAC//8ADwABAAAACgAcAB4AAURGTFQACAAEAAAAAP//AAAAAAAAAAEAAAAKACwALgADREZMVAAUYXJhYgAebGF0bgAeAAQAAAAA//8AAAAAAAAAAAAA";

const SVG_FILTER=`<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16l-6.2 7.4V18l-3.6 2v-7.6z"/></svg>`;
const SVG_LINK=`<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L12 5.6"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/></svg>`;

/* ===== أدوات ===== */
const $=id=>document.getElementById(id);
const SM=Object.fromEntries(DATA.S.map(s=>[s.id,s]));
const B=DATA.B, BM=Object.fromEntries(B.map(b=>[b.id,b]));
const TBN={1:"المتقدمون",2:"المتوسطون",3:"المتأخرون"};
const tb=s=>s.d!=null?(s.d<=403?1:(s.d<=884?2:3)):(s.tbx||3);
const KIDS={}; B.forEach(b=>{if(b.b)(KIDS[b.b]=KIDS[b.b]||[]).push(b)});
const kids=id=>KIDS[id]||[];
const KIDS2={}; B.forEach(b=>{if(b.b2&&BM[b.b2])(KIDS2[b.b2]=KIDS2[b.b2]||[]).push(b)});
const kids2=id=>KIDS2[id]||[];
const WORKS={}; B.forEach(b=>(WORKS[b.a]=WORKS[b.a]||[]).push(b));
const worksOf=id=>WORKS[id]||[];
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ar=n=>n==null?"—":String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const norm=s=>(s||"").replace(/[إأآا]/g,"ا").replace(/[ىي]/g,"ي").replace(/ة/g,"ه").replace(/[ً-ْ]/g,"").toLowerCase();
const has=(x,k)=>(x.src||[]).includes(k);
const srcTags=x=>(has(x,"مدارج")?`<span class="src md">مدارج</span>`:"")+(has(x,"المدخل")?`<span class="src mk">المدخل</span>`:"");
const STAGES=["المرحلة الأولى","تتمة المرحلة الأولى","المرحلة الثانية","كتب التصحيح","مراجع مساندة"];
const dstr=s=>s.d?`${ar(s.d)}هـ`:(s.dnote?s.dnote.replace(/\d+/g,ar):"—");
const PAGE=150;
/* سنة مقيّدة في dnote: «بعد X» و«قبل X» تُكتب كما هي، و«كان حياً سنة X» لا تُعرض سنة وفاة */
const dKind=s=>{const n=(s&&s.dnote||"").trim();return !s||!s.d?"":/^كان حي/.test(n)?"alive":/^بعد/.test(n)?"بعد ":/^قبل/.test(n)?"قبل ":""};
const dPfx=s=>dKind(s)==="alive"?"كان حياً ":"ت: ";
const dTxt=s=>{if(!s)return "";const k=dKind(s);return s.d?(k&&k!=="alive"?k:"")+ar(s.d):(approxD(s)||"").replace(/هـ$/,"")};
const bioOf=id=>BIO[id]||{};
/* ===== البيانات الكاملة =====
   القوائم والتصفية والبحث تكفيها نواة البيانات (data_core.js)؛ وبقية التراجم والترجمة الجامعة (data_full.js) تصل بعد ظهور القوائم.
   ما يحتاجها (بطاقة عالم أو كتاب، والفهارس، والطباعة، ونسخ البيانات) ينتظرها ويعرض «جارٍ التحميل…» مكانه ثم يظهر كما هو. */
const FULLP=window.fhrsFull||null;
let FULL_OK=!FULLP||!!FULLP.done;
if(FULLP)FULLP.then(()=>{FULL_OK=true},()=>{});
const FULL_WAIT=`<p class="fwait" role="status"><span class="spin" aria-hidden="true"></span><span>جارٍ التحميل…</span></p>`;
const FULL_ERR="تعذّر تحميل بيانات الموسوعة. تأكد من الاتصال بالإنترنت ثم أعد المحاولة.";
/* f() الآن إن وصلت البيانات، وإلا حين تصل؛ fail(e) إن تعذّر تحميلها */
function whenFull(f,fail){if(FULL_OK){f();return}FULLP.start().then(()=>{FULL_OK=true;f()},e=>{if(fail)fail(e)})}
/* بطاقة طُلبت قبل وصول البيانات: اللوحة تُفتح بـ«جارٍ التحميل…» ثم تُرسم البطاقة نفسها فيها، ما لم تُغلق أو تُطلب بطاقة غيرها */
let FULL_CARD=null;
function cardWait(run){const tok=FULL_CARD={};openDrawer(FULL_WAIT);
  whenFull(()=>{if(FULL_CARD!==tok)return;FULL_CARD=null;if(!drawer.hidden)run()},
    ()=>{if(FULL_CARD!==tok||drawer.hidden)return;FULL_CARD=null;const w=drawer.querySelector(".fwait");if(w){w.classList.add("err");w.lastChild.textContent=FULL_ERR}})}
/* لما يُفتح فوق الصفحة (الطباعة، نسخ البيانات): رسالة «جارٍ التحميل…» حتى تصل البيانات */
function toastWait(f){if(FULL_OK)return f();const tok=toastWait.t={};toast.textContent="جارٍ التحميل…";toast.hidden=false;clearTimeout(say.t);
  whenFull(()=>{if(toastWait.t!==tok)return;toast.hidden=true;f()},()=>{if(toastWait.t===tok)say(FULL_ERR)})}
const EDGES=new Set();Object.entries(BIO).forEach(([k,b])=>(b.t||[]).forEach(t=>t.r&&EDGES.add(k+">"+t.r)));
/* صلات الشيوخ والتلاميذ في الاتجاهين */
const TCH={},STU={};const addE=(t,s)=>{if(!SM[t]||!SM[s]||t===s)return;(TCH[s]=TCH[s]||new Set()).add(t);(STU[t]=STU[t]||new Set()).add(s)};
Object.entries(BIO).forEach(([k,b])=>{(b.t||[]).forEach(t=>t.r&&addE(t.r,k));(b.st||[]).forEach(s=>s.r&&addE(k,s.r))});
const nT=id=>(TCH[id]||new Set()).size, nS=id=>(STU[id]||new Set()).size;

/* القرون */
const CENT={3:"الثالث",4:"الرابع",5:"الخامس",6:"السادس",7:"السابع",8:"الثامن",9:"التاسع",10:"العاشر",11:"الحادي عشر",12:"الثاني عشر",13:"الثالث عشر",14:"الرابع عشر",15:"الخامس عشر"};
const centOf=d=>d?Math.floor((d-1)/100)+1:null;
const centOpts=list=>[...new Set(list.map(centOf).filter(Boolean))].sort((a,b)=>a-b).map(c=>[String(c),`القرن ${CENT[c]||ar(c)}`]);

/* الكتب: الفن والشكل */
const SERV=["شرح","حاشية","مختصر","نظم","تخريج","تصحيح","زوائد","تكملة","غريب","جمع"];
const FORMS=["متن",...SERV,"أحاديث أحكام","مرجع"];
const FANNORDER=["أصول الفقه","القواعد والضوابط","الفروق","الخلاف","المفردات","الاختيارات","فتاوى","جوامع","الألغاز","لغة الفقهاء","كتب مفردة"];
const fannOf=b=>FORMS.includes(b.ty)?"فروع":b.ty;
const isOrph=b=>SERV.includes(b.ty)&&!b.b;

/* البلدان */
const REG=[["العراق",["بغداد","عكبرا","برزبين","الموصل","البصرة","واسط","سامراء","صرصر","بعقوبا","الدجيل","إسكاف","دقوقا","الزبير","سوق الشيوخ"]],
 ["الشام",["دمشق","نابلس","بعلبك","القدس","حلب","حماة","حمص","عكا","غزة","صفد","الخليل","مردا","حوران","البقاع","سفارين","طبرية"]],
 ["الجزيرة الفراتية",["حران","الرها","رأس العين","آمد","سنجار","الجزيرة"]],
 ["مصر",["القاهرة","مصر"]],
 ["الحجاز",["مكة","المدينة","الطائف","واقصة","وادي النظيم"]],
 ["نجد",["العيينة","الدرعية","سدير","عنيزة","ثرمداء","القرائن","الخبراء","القصيم","شقراء","أثيفية"]],
 ["الأحساء والخليج",["الأحساء","البحرين","الزبارة"]],
 ["المشرق",["أصبهان","همذان","قهستان","جيلان","هراة","الري","جرجان"]],["الهند",["الهند"]]];
const CITYREG={};REG.forEach(([r,cs])=>cs.forEach(c=>CITYREG[c]=r));
const cityOf=o=>{const p=o&&(o.place_norm||o.place);if(!p)return null;let c=p.split(/\s*[←(\/؛]\s*/)[0].trim();if(c==="المدينة المنورة")c="المدينة";return c||null};
const SPL={};DATA.S.forEach(s=>{const x=bioOf(s.id).x;if(x)SPL[s.id]={b:cityOf(x.bi),d:cityOf(x.de)}});
const placeOpts=k=>{const cnt={};Object.values(SPL).forEach(p=>{if(p[k])cnt[p[k]]=1});const out=[];
  REG.forEach(([r,cs])=>{const here=cs.filter(c=>cnt[c]);if(!here.length)return;out.push(["r:"+r,`${r} كله`,r]);here.forEach(c=>out.push(["c:"+c,c,r]))});
  const other=Object.keys(cnt).filter(c=>!CITYREG[c]);if(other.length){other.forEach(c=>out.push(["c:"+c,c,"أخرى"]))}return out};
const placeTest=k=>(s,v)=>{const c=SPL[s.id]&&SPL[s.id][k];if(!c)return false;return v.startsWith("r:")?CITYREG[c]===v.slice(2):c===v.slice(2)};
/* القيم التي يجتاز بها العالم placeTest: مدينته وإقليمها */
const placeKeys=k=>s=>{const c=SPL[s.id]&&SPL[s.id][k];if(!c)return [];return CITYREG[c]?["c:"+c,"r:"+CITYREG[c]]:["c:"+c]};


/* ===== رموز الصفوف ===== */
const SVG_STAR=`<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>`;
const SVG_BOOK=`<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/></svg>`;
const STG={"المرحلة الأولى":"١","تتمة المرحلة الأولى":"١+","المرحلة الثانية":"٢","كتب التصحيح":"ت","مراجع مساندة":"م"};
const ic=(cls,title,inner="")=>`<span class="ic ${cls}" role="img" aria-label="${title}" title="${title}">${inner}</span>`;
const srcIcons=x=>(has(x,"مدارج")?ic("dot md","ورد في مدارج"):"")+(has(x,"المدخل")?ic("dot mk","ورد في المدخل المفصل"):"");
const stgIcon=st=>st?ic("stg",st,STG[st]||"؟"):"";
const recIcon=r=>r===1?ic("star","يوصي به القعيمي",SVG_STAR):r===-1?ic("dot no","لا يُبدأ به"):"";
const prIcon=pr=>pr===2?ic("bookic part","طُبع بعضه",SVG_BOOK):pr?ic("bookic","مطبوع",SVG_BOOK):"";

/* ===== محرّك التصفية ===== */
const QINFO={};
const rxTok=t=>t.split("").map(c=>({"ا":"[اأإآ]","ي":"[يى]","ه":"[هة]"}[c]||c.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"))).join("[\u064B-\u0652\u0640]*");
function qSnip(text,toks){if(!text)return "";const rx=new RegExp("("+toks.map(rxTok).join("|")+")","g");const m=text.search(new RegExp(toks.map(rxTok).join("|")));const st=Math.max(0,m-45),en=Math.min(text.length,(m<0?0:m)+90);
  const part=(st>0?"…":"")+text.slice(st,en)+(en<text.length?"…":"");return part.split(rx).map((x,i)=>i%2?`<mark>${esc(x)}</mark>`:esc(x)).join("")}
function qHit(key,it){const Q=QINFO[key];if(!Q||!Q.toks.length)return "";const r=Q.map.get(it);if(!r||r.s<1||!r.f||(key==="books"&&r.f[0]==="المؤلف"))return "";return `<span class="qhit"><span class="ql">${esc(r.f[0])}:</span> ${qSnip(r.f[1],Q.toks)}</span>`}
function qSort(key,list){const Q=QINFO[key];if(!Q||!Q.toks.length)return list;return list.map((x,i)=>[x,i]).sort((a,b)=>((Q.map.get(a[0])||{s:99}).s-(Q.map.get(b[0])||{s:99}).s)||a[1]-b[1]).map(a=>a[0])}
/* البحث: «ابن» و«بن» سواء، و«عبد الله» و«عبدالله» سواء، والكلمة تُطابق من أولها (أو بعد «ال») لا من وسطها */
/* سبب الفشل في رسالة الطباعة: أدوات PDF تُحمَّل من الإنترنت */
const pfFail=e=>navigator.onLine===false||/load|fetch|network|script/i.test(String(e&&(e.message||e)))?"تعذّر إنشاء الملف: أداة PDF تحتاج اتصالاً بالإنترنت أول مرة. تأكد من الاتصال ثم أعد المحاولة، أو اطبع بـ Ctrl+P.":"تعذّر إنشاء الملف";
const qnorm=t=>(" "+norm(t)).replace(/[،,.:؛()«»\[\]\-|]/g," ").replace(/\sابن(?=\s)/g," بن").replace(/عبد\s+/g,"عبد").replace(/\s+/g," ");
const qHas=(h,t)=>h.includes(" "+t)||h.includes(" ال"+t)||h.includes(" و"+t)||h.includes(" بال"+t);
function facet(cfg){
  const qf=cfg.qfields?new Map(cfg.items.map(it=>[it,cfg.qfields(it).filter(f=>f[1]).map(([l,t])=>[l,String(t),qnorm(String(t))])])):null;
  const qt=new Map(cfg.items.map(it=>[it,qf?qf.get(it).map(f=>f[2]).join(" | "):qnorm(cfg.qtext(it))]));
  const qscore=(it,toks)=>{const F=qf&&qf.get(it);if(!F)return {s:0,f:null};for(let i=0;i<F.length;i++){const f=F[i];if(toks.every(t=>qHas(f[2],t))){const H=f[2]+" ";return {s:i+(toks.every(t=>H.includes(" "+t+" "))?0:0.5)+(toks.length>1&&H.includes(" "+toks.join(" ")+" ")?0:0.3)-(cfg.boost?cfg.boost(it):0),f}}}return {s:50,f:null}};
  cfg.dims.forEach(d=>{
    d.el=$(d.id);
    let h=`<option value="">${esc(d.all)}</option>`,g=null;
    d.opts().forEach(([v,l,grp])=>{if(grp!==g){if(g!=null)h+="</optgroup>";if(grp!=null)h+=`<optgroup label="${esc(grp)}">`;g=grp}h+=`<option value="${esc(v)}" data-l="${esc(l)}">${esc(l)}</option>`});
    if(g!=null)h+="</optgroup>";
    d.el.innerHTML=h;
    d.el.addEventListener("change",()=>update(true));
  });
  cfg.q&&cfg.q.addEventListener("input",()=>update(true));
  const qv=()=>cfg.q?qnorm(cfg.q.value).trim():"";
  /* هل يجتاز العنصر البحث (qp: كلماته) وقيم التصفية vs (بترتيب cfg.dims)؟ */
  const passV=(it,vs,qp)=>(!qp||qp.every(t=>qHas(qt.get(it),t)))&&cfg.dims.every((d,i)=>!vs[i]||d.test(it,vs[i]));
  const EMPTY=Object.fromEntries(cfg.dims.map(d=>[d.id,""]));
  const label=d=>{const o=d.el.selectedOptions[0];return o?o.dataset.l||o.textContent:""};
  const setDims=o=>cfg.dims.forEach(d=>{if(d.id in o)d.el.value=o[d.id]});
  /* العدّ في مرور واحد: لكل عنصر يُعرف أي التصفيات النشطة لا يجتازها؛ من لا يفشل في شيء فهو في النتائج وفي أساس كل قائمة،
     ومن يفشل في تصفية واحدة فقط فهو في أساس تلك القائمة وحدها (أي: كل التصفيات الأخرى منطبقة عليه). ثم تُعدّ قيم كل قائمة
     من أساسها مرة واحدة بـ d.keys (القيم التي يجتاز بها العنصر d.test) بدل تصفية الأساس مرة لكل خيار. النتيجة هي نفسها. */
  let ran=false;
  function update(reset){
    ran=true;
    const q=qv(),qp=q?q.split(/\s+/):null,vs=cfg.dims.map(d=>d.el.value),nd=vs.length;
    const rows=[],bases=cfg.dims.map(()=>[]);
    for(const it of cfg.items){
      if(qp&&!qp.every(t=>qHas(qt.get(it),t)))continue;
      let n=0,miss=-1;
      for(let i=0;i<nd;i++){if(vs[i]&&!cfg.dims[i].test(it,vs[i])){miss=i;if(++n>1)break}}
      if(!n){rows.push(it);for(let i=0;i<nd;i++)bases[i].push(it)}else if(n===1)bases[miss].push(it);
    }
    const toks=q?q.split(/\s+/).filter(Boolean):[];QINFO[cfg.key]={toks,map:new Map(toks.length?rows.map(it=>[it,qscore(it,toks)]):[])};
    cfg.render(rows,reset);
    cfg.dims.forEach((d,i)=>{const base=bases[i];let cnt=null;
      if(d.keys){cnt=new Map();for(const it of base)for(const k of d.keys(it))cnt.set(k,(cnt.get(k)||0)+1)}
      for(const o of d.el.options){if(!o.value)continue;
        const t=`${o.dataset.l} (${ar(cnt?cnt.get(o.value)||0:base.filter(it=>d.test(it,o.value)).length)})`;if(o.textContent!==t)o.textContent=t}});
    if(cfg.cards){
      $(cfg.cards).innerHTML=cfg.cardDefs.map((c,i)=>{
        const on=c.reset?cfg.dims.every(d=>!d.el.value):Object.entries(c.set).every(([k,v])=>$(k).value===v);
        const ov=c.reset?EMPTY:c.set,cvs=cfg.dims.map((d,j)=>d.id in ov?ov[d.id]:vs[j]);
        let n=0;for(const it of cfg.items)if(passV(it,cvs,qp))n++;
        return `<button type="button" class="card${c.reset?" all":""}" data-card="${i}" aria-pressed="${on}"><b class="num">${ar(n)}</b><span>${esc(c.l)}</span></button>`}).join("");
    }
    const chips=[];
    if(q)chips.push(`<button type="button" class="achip" data-clr="q">البحث: «${esc(cfg.q.value.trim())}» ✕</button>`);
    cfg.dims.forEach(d=>{if(d.el.value)chips.push(`<button type="button" class="achip" data-clr="${d.id}">${esc(d.el.getAttribute("aria-label"))}: ${esc(label(d))} ✕</button>`)});
    $(cfg.act).innerHTML=chips.length?`<span class="hint">التصفية:</span>${chips.join("")}${chips.length>1?`<button type="button" class="achip clr" data-clr="*">مسح الكل</button>`:""}`:"";
    if(cfg.more){const m=$(cfg.more);if(cfg.dims.some(d=>d.el.value&&m.contains(d.el)))m.open=true}
    try{localStorage.setItem("madarij-f-"+cfg.key,JSON.stringify({q:cfg.q?cfg.q.value:"",d:Object.fromEntries(cfg.dims.map(d=>[d.id,d.el.value]))}))}catch(e){}
  }
  $(cfg.act).addEventListener("click",e=>{const t=e.target.closest("[data-clr]");if(!t)return;const k=t.dataset.clr;
    if(k==="q"||k==="*")cfg.q&&(cfg.q.value="");if(k==="*")setDims(EMPTY);else if(k!=="q")$(k).value="";update(true)});
  cfg.cards&&$(cfg.cards).addEventListener("click",e=>{const t=e.target.closest("[data-card]");if(!t)return;const c=cfg.cardDefs[+t.dataset.card];
    if(c.reset){setDims(EMPTY);cfg.q&&(cfg.q.value="")}
    else if(t.getAttribute("aria-pressed")==="true")setDims(Object.fromEntries(Object.keys(c.set).map(k=>[k,""])));
    else setDims(c.set);
    update(true)});
  try{const s=JSON.parse(localStorage.getItem("madarij-f-"+cfg.key)||"null");if(s){if(cfg.q)cfg.q.value=s.q||"";cfg.dims.forEach(d=>{const v=s.d&&s.d[d.id];if(v&&[...d.el.options].some(o=>o.value===v))d.el.value=v})}}catch(e){}
  /* ensure: يحسب القسم أول مرة يُحتاج إليه (فتح تبويبه أو وقت فراغ بعد ظهور الكتب) */
  const ensure=()=>{if(!ran)update(true)};
  return {update,ensure,setDims:(o)=>{setDims({...EMPTY,...o});cfg.q&&(cfg.q.value="");update(true)}};
}

/* ===== عدادات ===== */
$("counts").innerHTML=
  [[B.length,"كتاباً"],[B.filter(b=>b.b).length,"خدمة على متن"],[DATA.S.length,"عالماً"],[EDGES.size,"صلة شيخ وتلميذ"],[EX.length,"مثالاً فقهياً"]]
  .map(([n,l])=>`<div><b class="num">${ar(n)}</b><span>${l}</span></div>`).join("");
{const TC={books:B.length,tree:B.filter(b=>b.b).length,sch:DATA.S.length,ex:EX.length},TT={books:"كتاباً",tree:"خدمة على متن",sch:"عالماً",ex:"مثالاً فقهياً"};
 document.querySelectorAll("nav.tabs button[data-v]").forEach(b=>{const v=b.dataset.v;if(TC[v]!=null){b.insertAdjacentHTML("beforeend",` <b class="num tcount">${ar(TC[v])}</b>`);b.title=`${ar(TC[v])} ${TT[v]}`}})}

/* ===== التبويب ===== */
const VIEWS=["books","tree","sch","ex","idx"];
const tabs=[...document.querySelectorAll("nav.tabs button")];
function showView(v){
  let toEx=false;if(v==="ex"){v="idx";toEx=true;try{localStorage.setItem("madarij-ix","amthila")}catch(e){}}
  tabs.forEach(t=>t.setAttribute("aria-selected",String(t.dataset.v===v)));
  VIEWS.forEach(x=>$("v-"+x).hidden=x!==v);
  try{localStorage.setItem("madarij-view",v)}catch(e){}
  try{history.replaceState(null,"","#"+v)}catch(e){}
  /* قائمة العلماء تُحسب أول مرة يُفتح تبويبها (إن لم تُحسب في وقت الفراغ بعد البدء) */
  if(v==="sch")try{FS.ensure()}catch(e){if(!(e instanceof ReferenceError))console.error(e)}
  if(v==="idx")setTimeout(()=>{try{if(toEx)IXCUR="amthila";ixOpen()}catch(e){console.error(e)}})
}
tabs.forEach(t=>t.addEventListener("click",()=>showView(t.dataset.v)));

/* ===== الكتب ===== */
const SRCOPTS=[["mdany","في مدارج"],["both","في الكتابين"],["md","مدارج فقط"],["mk","المدخل فقط"]];
const srcOk=(x,v)=>!v||(v==="mdany"?has(x,"مدارج"):v==="both"?has(x,"مدارج")&&has(x,"المدخل"):v==="md"?has(x,"مدارج")&&!has(x,"المدخل"):has(x,"المدخل")&&!has(x,"مدارج"));
function recChip(r){return r===1?`<span class="chip rec">يوصي به القعيمي</span>`:r===-1?`<span class="chip norec">لا يُبدأ به</span>`:""}
const fSort=$("f-bsort");
fSort.innerHTML=[["","الترتيب: مدارج أولاً"],["az","الترتيب: أبجدي"],["d","الترتيب: وفاة المؤلف"],["k","الترتيب: عدد الخدمات"]].map(([v,l])=>`<option value="${v}">${l}</option>`).join("");
try{const v=localStorage.getItem("madarij-bsort");if(v!=null)fSort.value=v}catch(e){}
const nDesc={};function countDesc(id,seen=new Set()){let n=0;for(const k of kids(id)){if(seen.has(k.id))continue;seen.add(k.id);n+=1+countDesc(k.id,seen)}return n}
B.forEach(b=>nDesc[b.id]=countDesc(b.id));
let bLimit=PAGE,bRows=[];
function sortBooks(rows){
  const s=fSort.value,dd=b=>SM[b.a]?.d??9999;
  if(s==="az")return rows.slice().sort((x,y)=>x.t.localeCompare(y.t,"ar"));
  if(s==="d")return rows.slice().sort((x,y)=>dd(x)-dd(y));
  if(s==="k")return rows.slice().sort((x,y)=>nDesc[y.id]-nDesc[x.id]||dd(x)-dd(y));
  const key=b=>[has(b,"مدارج")?0:1,b.st?STAGES.indexOf(b.st):9,dd(b)];
  return rows.slice().sort((x,y)=>{const a=key(x),c=key(y);return a[0]-c[0]||a[1]-c[1]||a[2]-c[2]});
}
function renderBooks(rows,reset){
  if(rows)bRows=rows; if(reset) bLimit=PAGE;
  const list=qSort("books",sortBooks(bRows));
  $("books-hint").textContent=`يظهر ${ar(list.length)} من ${ar(B.length)} كتاباً. اضغط على أي كتاب لعرض مؤلفه وأصله وما بُني عليه.`;
  $("books-list").innerHTML=list.slice(0,bLimit).map(b=>{
    const au=SM[b.a],base=b.b&&BM[b.b],k=nDesc[b.id];
    return `<button class="row" data-b="${b.id}"><span class="t">${esc(b.t)}</span>${qHit("books",b)}
      <span class="side"><span class="chip ty">${esc(b.ty)}</span><span class="ics">${recIcon(b.r)}${prIcon(b.pr)}</span></span>
      <span class="m"><span>${esc(au?.name||"—")}${dT(au)}</span>
      ${base?`<span>على: ${esc(base.t)}</span>`:""}</span></button>`}).join("")||`<p class="hint" style="padding:16px">لا نتائج. جرّب كلمة أقصر أو امسح التصفية.</p>`;
  const more=$("books-more"); more.hidden=list.length<=bLimit;
  more.textContent=`عرض المزيد (${ar(list.length-bLimit)} متبقٍّ)`;
}
const FB=facet({key:"books",items:B,q:$("q-books"),act:"act-books",cards:"cards-books",more:"more-books",
  qtext:b=>b.t+" "+(SM[b.a]?.name||"")+" "+(b.n||""),
  qfields:b=>[["العنوان",b.t],...(b.al||[]).map(x=>["اسم آخر",x]),["المؤلف",SM[b.a]?.name],["اسم المؤلف",(BIO[b.a]||{}).fn],["التعريف",b.df&&b.df.replace(/\s*\[\[.*?\]\]/g,"").replace(/\{s:(\w+)\}/g,(m,i)=>SM[i]?SM[i].name:"").replace(/\{b:(\w+)\}/g,(m,i)=>BM[i]?BM[i].t:"")],["ملاحظة",b.n]],
  dims:[
    {id:"f-fann",all:"كل الفنون",opts:()=>[["فروع","فروع الفقه"],...FANNORDER.filter(f=>B.some(b=>b.ty===f)).map(f=>[f,f])],test:(b,v)=>fannOf(b)===v,keys:b=>[fannOf(b)]},
    {id:"f-type",all:"كل الأشكال",opts:()=>[...FORMS.filter(f=>B.some(b=>b.ty===f)).map(f=>[f,f]),["نظم|مختصر","منظومات ومختصرات معاً"]],test:(b,v)=>v.split("|").includes(b.ty),keys:b=>b.ty==="نظم"||b.ty==="مختصر"?[b.ty,"نظم|مختصر"]:[b.ty]},
    {id:"f-stage",all:"كل مراحل مدارج",opts:()=>STAGES.map(s=>[s,s]),test:(b,v)=>b.st===v,keys:b=>[b.st]},
    {id:"f-bcent",all:"كل القرون",opts:()=>centOpts(B.map(b=>SM[b.a]?.d)),test:(b,v)=>String(centOf(SM[b.a]?.d))===v,keys:b=>[String(centOf(SM[b.a]?.d))]},
    {id:"f-btb",all:"كل الطبقات",opts:()=>[1,2,3].map(i=>[String(i),TBN[i]]),test:(b,v)=>SM[b.a]&&String(tb(SM[b.a]))===v,keys:b=>SM[b.a]?[String(tb(SM[b.a]))]:[]},
    {id:"f-bflag",all:"كل الكتب",opts:()=>[["k","له شروح أو حواشٍ"],["core","متن محوري في المدخل"],["rec","يوصي به القعيمي"],["orph","خدمة بلا أصل معروف"],["pr","مطبوع"],["prpart","طُبع بعضه"],["np","نصّ المدخل على أنه لم يُطبع"]],
      test:(b,v)=>v==="k"?kids(b.id).length>0:v==="core"?!!b.core:v==="rec"?b.r===1:v==="pr"?!!b.pr:v==="prpart"?b.pr===2:v==="np"?!!b.np:isOrph(b)}],
  cardDefs:[{l:"كل الكتب",reset:true},{l:"متون",set:{"f-type":"متن"}},{l:"شروح",set:{"f-type":"شرح"}},{l:"حواشٍ",set:{"f-type":"حاشية"}},{l:"منظومات ومختصرات",set:{"f-type":"نظم|مختصر"}}],
  render:renderBooks});
fSort.addEventListener("change",()=>{try{localStorage.setItem("madarij-bsort",fSort.value)}catch(e){}renderBooks(null,true)});
$("books-more").addEventListener("click",()=>{bLimit+=PAGE;renderBooks()});

/* ===== الشجرة ===== */
const cores=B.filter(b=>b.core).sort((a,b)=>a.core-b.core);
const byD=(x,y)=>(SM[x.a]?.d??9999)-(SM[y.a]?.d??9999);
const SVC=[["شرح","الشروح"],["حاشية","الحواشي"],["مختصر|نظم","المختصرات والمنظومات"],["تخريج|تصحيح|زوائد|غريب|جمع|تكملة","التخريج والتصحيح وغيرها"]];
/* أطول سلسلة */
function deepest(id,seen=new Set([id])){let best=[id];for(const k of kids(id)){if(seen.has(k.id))continue;const s=new Set(seen);s.add(k.id);const p=deepest(k.id,s);if(p.length+1>best.length)best=[id,...p]}return best}
let CHAIN=[];cores.forEach(c=>{const p=deepest(c.id);if(p.length>CHAIN.length)CHAIN=p});
const topCore=cores.slice().sort((a,b)=>nDesc[b.id]-nDesc[a.id])[0];
const tState={hl:false};
const fRoot=$("f-root"),fSvc=$("f-svc"),fDepth=$("f-depth"),fMd=$("f-md");
fRoot.innerHTML=`<option value="">كل المتون (${ar(cores.length)})</option>`+cores.map(b=>`<option value="${b.id}">${esc(b.t)} (${ar(nDesc[b.id])})</option>`).join("");
fSvc.innerHTML=`<option value="">كل الخدمات</option>`+SVC.map(([v,l])=>`<option value="${v}">${l}</option>`).join("");
fDepth.innerHTML=`<option value="">الشجرة كاملة</option><option value="1">المستوى الأول فقط</option>`;
fMd.innerHTML=`<option value="">إبراز ما في مدارج</option><option value="only">ما في مدارج فقط</option><option value="off">بلا إبراز</option>`;
function renderTree(){
  if(TMODE==null){try{TMODE=["l","g","c"].includes(SET.tview)?SET.tview:"l"}catch(e){}}
  const TM=TMODE||"l";
  document.querySelectorAll("#tvmode [data-tv]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.tv===TM)));
  $("v-tree").classList.toggle("tvg",TM!=="l");
  if(TM==="g"){setTimeout(renderTG,0);return}
  if(TM==="c"){setTimeout(renderTC,0);return}
  const root=fRoot.value,svc=fSvc.value,d1=fDepth.value==="1",md=fMd.value,chain=new Set(tState.hl?CHAIN:[]);
  const filt=!!svc||md==="only";
  const ok=b=>(!svc||svc.split("|").includes(b.ty))&&(md!=="only"||has(b,"مدارج"));
  const memo={};const hit=(b,seen)=>{if(b.id in memo)return memo[b.id];let r=ok(b);for(const k of kids(b.id)){if(seen.has(k.id))continue;seen.add(k.id);if(hit(k,seen))r=true}return memo[b.id]=r};
  const cls=b=>(md!=="off"&&has(b,"مدارج")?" md":"")+(chain.has(b.id)?" hl":"");
  let shown=0;
  function node(b,depth,seen){
    if(seen.has(b.id))return "";seen.add(b.id);
    if(filt&&!hit(b,new Set([b.id])))return "";
    if(d1&&!ok(b))return "";
    if(ok(b))shown++;
    const k=d1?[]:kids(b.id).slice().sort(byD),au=SM[b.a];
    const inner=k.map(c=>node(c,depth+1,seen)).join("");
    return `<li><button class="node${cls(b)}${filt&&!ok(b)?" dim":""}" data-b="${b.id}">${esc(b.t)}</button><span class="rel">${esc(b.ty)}</span><span class="who">${esc(au?.name||"")}${dT(au)}</span>${inner?`<ul>${inner}</ul>`:""}</li>`;
  }
  const ixO=tOrd(),html=cores.filter(b=>!root||b.id===root).sort((a,b)=>{const x=ixO(a.id),y=ixO(b.id);return (x>=999&&y>=999)?a.core-b.core:x-y}).map((b,bi)=>{
    const before=shown,seen=new Set([b.id]);
    const body=kids(b.id).slice().sort(byD).map(c=>node(c,1,seen)).join("");
    const n=shown-before; if(filt&&!n)return "";
    const au=SM[b.a],open=!!root||(tState.hl&&b.id===CHAIN[0]);
    return `<details class="root"${open?" open":""}><summary><span class="node${cls(b)}" style="font-family:var(--display);font-size:21px;font-weight:700"><span class="num">${ar(bi+1)}.</span> ${esc(b.t)}</span> <span class="who">${esc(au?.name||"")}${dT(au)}</span><span class="cnt">${ar(filt||d1?n:nDesc[b.id])} خدمة</span></summary>
    <p style="margin:4px 0"><button class="link" data-b="${b.id}">بطاقة المتن</button></p><ul>${body}</ul></details>`}).join("");
  $("tree").innerHTML=html||`<p class="hint" style="padding:16px">لا خدمات بهذه التصفية.</p>`;
  $("tree-hint").textContent=filt||d1||root?`يظهر ${ar(shown)} خدمة مطابقة.`:"";
  const chips=[];[[fRoot,"المتن"],[fSvc,"الخدمة"],[fDepth,"العمق"],[fMd,"مدارج"]].forEach(([el,l])=>{if(el.value)chips.push(`<button type="button" class="achip" data-tclr="${el.id}">${l}: ${esc(el.selectedOptions[0].textContent.replace(/\s*\([٠-٩]+\)$/,""))} ✕</button>`)});
  if(tState.hl)chips.push(`<button type="button" class="achip" data-tclr="hl">إبراز أطول سلسلة ✕</button>`);
  $("act-tree").innerHTML=chips.length?`<span class="hint">التصفية:</span>${chips.join("")}${chips.length>1?`<button type="button" class="achip clr" data-tclr="*">مسح الكل</button>`:""}`:"";
  const mdCount=B.filter(b=>b.b&&has(b,"مدارج")).length;
  const cd=[
    {k:"all",n:cores.length,l:"متناً مخدوماً",on:!root&&!svc&&!d1&&!md&&!tState.hl},
    {k:"top",n:nDesc[topCore.id],l:`أكثر متن خُدم: ${topCore.t}`,on:root===topCore.id&&!tState.hl},
    {k:"chain",n:CHAIN.length,l:`أطول سلسلة (حلقات): ${BM[CHAIN[0]].t}`,on:tState.hl},
    {k:"md",n:mdCount,l:"خدمة مذكورة في مدارج",on:md==="only"},
    {k:"orph",n:B.filter(isOrph).length,l:"خدمة بلا أصل معروف (في الكتب)",on:false}];
  $("cards-tree").innerHTML=cd.map(c=>`<button type="button" class="card${c.k==="all"?" all":""}" data-tcard="${c.k}" aria-pressed="${c.on}"><b class="num">${ar(c.n)}</b><span>${esc(c.l)}</span></button>`).join("");
}
[fRoot,fSvc,fDepth,fMd].forEach(el=>el.addEventListener("change",renderTree));
/* ===== الشجرة التفاعلية (عرض «شجري») — تجربة على المقنع ===== */
let TMODE=null;
const TG={open:new Set(),up:new Set(),lv:{},grp:false},TC={open:new Set(),up:new Set(),lv:{},grp:true,init:false};const TG_ROOTS=(()=>{const K2={};B.forEach(b=>{for(const q of [b.b,b.b2])if(q&&BM[q])K2[q]=1});const sz=id=>{const s=new Set(),st=[id];while(st.length){const x=st.pop();for(const c of kids(x).concat(kids2(x)))if(!s.has(c.id)){s.add(c.id);st.push(c.id)}}return s.size};
  return B.filter(b=>!(b.b&&BM[b.b])&&K2[b.id]).map(b=>({id:b.id,c:b.core||999,n:sz(b.id)})).sort((x,y)=>x.c-y.c||y.n-x.n).map(x=>x.id)})();
const tgKids=id=>{const TO=["متن","شرح","حاشية","مختصر","نظم","تصحيح","تخريج","زوائد","غريب","جمع","تكملة","أحاديث أحكام","مرجع"],o=t=>(TO.indexOf(t)+99)%99;
  return [...new Set(kids(id).concat(kids2(id)))].sort((p,q)=>o(p.ty)-o(q.ty)||byD(p,q))};
const tgNodeBtn=(id,mini)=>{const b=BM[id],a=SM[b.a];return `<button type="button" class="btn-n tgb${mini?" mini":""}" data-tg="${id}" title="${esc(b.t)} — ${esc(b.ty)} (ضغطتان لفتح البطاقة)" style="--c:${tyCol(b.ty)}"><b>${esc(b.t)}</b><small><span class="btty">${esc(b.ty)}</span>${a?" "+esc(a.name)+(a.d?` (${dPfx(a)}${dTxt(a)})`:""):""}</small></button>`};
function tgNode(id,via,depth,pk,S){S=S||TG;const b=BM[id];if(depth>12)return "";pk=(pk?pk+">":"")+id;
  const ups=[b.b,b.b2].filter(p=>p&&BM[p]&&p!==via),ks=tgKids(id),op=S.open.has(pk),uo=S.up.has(pk);
  const upH=ups.length?`<div class="tgup">${uo?`<div class="tgups">${ups.map(p=>`<div class="tgupi${p===b.b2&&b.bj==="add"?" d":""}">${tgNodeBtn(p,true)}<i class="tgl"></i></div>`).join("")}</div>`:""}<button type="button" class="tgt up" data-tgu="${pk}" aria-expanded="${uo}" title="${uo?"إخفاء":"إظهار"} ما فوقه">${uo?"−":"+"}</button></div>`:depth?`<div class="tgup ph" aria-hidden="true"></div>`:"";
  let ch="";if(op&&ks.length){const items=ks.map(k=>tgNode(k.id,id,depth+1,pk,S));
    if(!S.grp){const W=Math.max(320,($("tree").clientWidth||innerWidth)-40);let per=Math.max(2,Math.floor(W/200));if(per%2)per--;
      if(ks.length<=per)ch=`<span class="btarr nohead" aria-hidden="true"></span><div class="btrow${ks.length===1?" one":""}">${items.map(h=>`<div class="btk">${h}</div>`).join("")}</div>`;
      else{const rows=[];for(let i=0;i<items.length;i+=per)rows.push(items.slice(i,i+per));
        ch=`<span class="btarr nohead" aria-hidden="true"></span><div class="tgwrap">${rows.map((r,ri)=>`<div class="btrow tgr${r.length===1?" one":""}">${ri<rows.length-1?`<i class="tgseg"></i>`:""}${r.map(h=>`<div class="btk">${h}</div>`).join("")}</div>`).join("")}</div>`}}
    else{const g={};ks.forEach((k,i)=>(g[k.ty]=g[k.ty]||[]).push(items[i]));
      const TYPL={"متن":"المتون","شرح":"الشروح","حاشية":"الحواشي","مختصر":"المختصرات","نظم":"المنظومات","تصحيح":"كتب التصحيح","تخريج":"التخريجات","زوائد":"الزوائد","غريب":"كتب الغريب","جمع":"الجوامع","تكملة":"التكملات","مرجع":"المراجع"};
      ch=`<span class="btarr" aria-hidden="true"></span><div class="btg2 tgg">${Object.entries(g).map(([t,arr])=>`<section class="btgp" style="--c:${tyCol(t)}"><h5><i></i>${esc(TYPL[t]||t)} <span class="num btc-n">${ar(arr.length)}</span></h5><div class="btgi tgi">${arr.join("")}</div></section>`).join("")}</div>`}}
  const dn=ks.length?`<button type="button" class="tgt" data-tgt="${pk}" aria-expanded="${op}" title="${op?"طيّ":"فتح"} ما تحته">${op?"−":"+"+ar(ks.length)}</button>`:"";
  return `<div class="tgn">${upH}${tgNodeBtn(id).replace('data-tg="',`data-k="${pk}" data-tg="`)}${dn}${ch}</div>`}
/* مستويات الشجرة كلها: + يفتح مستوى، − يطوي مستوى */
const tgPaths=(r,n)=>{const out=[];const go=(id,pk,d,seen)=>{if(d>=n||seen.has(id))return;const ks=tgKids(id);if(!ks.length)return;out.push(pk);seen=new Set(seen).add(id);ks.forEach(k=>go(k.id,pk+">"+k.id,d+1,seen))};go(r,r,0,new Set());return out};
const tgDepth=r=>{let m=0;const go=(id,d,seen)=>{m=Math.max(m,d);if(seen.has(id)||d>12)return;seen=new Set(seen).add(id);tgKids(id).forEach(k=>go(k.id,d+1,seen))};go(r,0,new Set());return m};
const tgSize=r=>{const s=new Set(),st=[r];while(st.length){const x=st.pop();for(const c of tgKids(x))if(!s.has(c.id)){s.add(c.id);st.push(c.id)}}return s};
/* المستوى الظاهر يُحسب من الفروع المفتوحة فعلاً، أياً كانت طريقة فتحها (أزرار الرأس أو علامة + تحت الكتاب) */
const tgLv=(r,S)=>{let m=0;S.open.forEach(k=>{if(k!==r&&!k.startsWith(r+">"))return;const p=k.split(">");for(let i=1;i<p.length;i++)if(!S.open.has(p.slice(0,i).join(">")))return;m=Math.max(m,p.length)});return m};
function tgHead(r,S){const L=tgLv(r,S),D=tgDepth(r),n=tgSize(r).size;
  return `<div class="tghd"><span class="tghn" data-b="${r}">${esc(BM[r].t)}</span><span class="tghc num">${ar(n)} كتاباً</span><span class="tghl"><button type="button" class="tgt" data-lv="-" data-r="${r}" ${L?"":"disabled"} title="طيّ مستوى">−</button><span class="tghlv">المستوى ${ar(L)} من ${ar(D)}</span><button type="button" class="tgt" data-lv="+" data-r="${r}" ${L<D?"":"disabled"} title="فتح مستوى">+</button></span></div>`}
function tgLegend(r){const c={};tgSize(r).forEach(id=>{const t=BM[id].ty;c[t]=(c[t]||0)+1});return `<div class="btl">${Object.entries(c).sort((a,b)=>b[1]-a[1]).map(([t,n])=>`<span class="btli"><span class="num btc-n" style="--c:${tyCol(t)}">${ar(n)}</span>${esc(t)}</span>`).join("")}</div>`}
function renderTG(){$("tree").innerHTML=`<p class="hint tgh">اضغط الكتاب أو علامة <b>+</b> تحته لفتح ما بُني عليه مستوى واحداً، و<b>−</b> لطيّه، و<b>+</b> فوقه لإظهار أصله الآخر. و<b>+ / −</b> بجانب اسم الشجرة تفتحها أو تطويها كلها مستوى مستوى. ضغطتان على الكتاب تفتحان بطاقته.</p>${tgRoots().map(r=>`<div class="tgtree">${tgHead(r,TG)}<div class="btw tgw"><div class="btc">${tgNode(r,null,0,"",TG)}</div></div></div>`).join("")}`;
  $("tree-hint").textContent="";$("act-tree").innerHTML="";requestAnimationFrame(tgPack)}
/* رصّ لوحات الأنواع في الفراغات المتاحة (من الأعمق إلى الأعلى) */
function tgPack(){const boxes=[...$("tree").querySelectorAll(".tgg")].reverse();
  for(const box of boxes){if(!box.offsetParent)continue;box.querySelectorAll(":scope > .tgrow").forEach(r=>{[...r.children].forEach(c=>box.appendChild(c));r.remove()});
    const P=[...box.children].filter(c=>c.classList.contains("btgp"));if(P.length<2)continue;const W=box.clientWidth,GAP=10;
    const ws=P.map(p=>{p.style.width="max-content";const w=Math.min(W,Math.ceil(p.getBoundingClientRect().width)+1);p.style.width="";return w});
    const rows=[];P.forEach((p,i)=>{const r=rows.find(r=>r.w+GAP+ws[i]<=W);if(r){r.i.push(i);r.w+=GAP+ws[i]}else rows.push({i:[i],w:ws[i]})});
    rows.forEach(r=>{const d=document.createElement("div");d.className="tgrow";r.i.forEach(i=>d.appendChild(P[i]));box.appendChild(d)})}}
let tgTm;addEventListener("resize",()=>{if(TMODE==="l")return;clearTimeout(tgTm);tgTm=setTimeout(tgPack,120)});
/* عرض «مجموعات»: لكل شجرة رسمها كما في بطاقة الكتاب (السلسلة ثم ما بُني عليه مجموعاً بالنوع) */
function renderTC(){
  $("tree").innerHTML=`<p class="hint tgh">كل متن وما بُني عليه مجموعاً بحسب النوع، كما في شجرة البطاقة. علامة <b>+</b> تحت الكتاب تفتح ما بُني عليه مستوى واحداً و<b>−</b> تطويه، و<b>+ / −</b> بجانب اسم الشجرة تفتحها أو تطويها كلها مستوى مستوى. ضغطتان على الكتاب تفتحان بطاقته.</p>`+tgRoots().map(r=>`<div class="tgtree tct">${tgHead(r,TC)}${tgLegend(r)}<div class="btw tgw"><div class="btc">${tgNode(r,null,0,"",TC)}</div></div></div>`).join("");
  $("tree-hint").textContent="";$("act-tree").innerHTML="";requestAnimationFrame(tgPack)}
$("tvmode").addEventListener("click",e=>{const t=e.target.closest("[data-tv]");if(!t)return;TMODE=t.dataset.tv;renderTree()});
/* ترتيب رؤوس الشجر حسب الإعدادات */
const tOrd=()=>{let o=[];try{o=SET.torder||[]}catch(e){}const ix=id=>{const i=o.indexOf(id);return i<0?999+TG_ROOTS.indexOf(id):i};return ix};
const tgRoots=()=>{const ix=tOrd();return TG_ROOTS.slice().sort((a,b)=>ix(a)-ix(b))};
$("tree").addEventListener("click",e=>{const S=TMODE==="c"?TC:TG,RR=TMODE==="c"?renderTC:renderTG;
  const lv=e.target.closest("[data-lv]");if(lv){const r=lv.dataset.r,L=tgLv(r,S);if(lv.dataset.lv==="+"){S.lv[r]=L+1;tgPaths(r,L+1).forEach(k=>S.open.add(k))}else{const n=Math.max(0,L-1);S.lv[r]=n;[...S.open].filter(k=>(k===r||k.startsWith(r+">"))&&k.split(">").length>n).forEach(k=>S.open.delete(k))}const y=lv.getBoundingClientRect().top;RR();const h=$("tree").querySelector(`[data-lv="${lv.dataset.lv}"][data-r="${r}"]`);if(h)window.scrollBy(0,h.getBoundingClientRect().top-y);return}
  const hn=e.target.closest(".tghn[data-b]");if(hn){showBook(hn.dataset.b);return}
  const d=e.target.closest("[data-tgt],[data-tg]"),u=e.target.closest("[data-tgu]");
  if(u){const id=u.dataset.tgu;S.up.has(id)?S.up.delete(id):S.up.add(id);RR();return}
  if(!d)return;const k=d.dataset.tgt||d.dataset.k;if(!k||(d.dataset.tg&&!tgKids(d.dataset.tg).length))return;
  clearTimeout(renderTG.t);renderTG.t=setTimeout(()=>{const y=d.getBoundingClientRect().top;S.open.has(k)?S.open.delete(k):S.open.add(k);RR();const n=$("tree").querySelector(`[data-k="${k}"]`);if(n){window.scrollBy(0,n.getBoundingClientRect().top-y);const w=n.closest(".tgw");if(w){const wr=w.getBoundingClientRect(),nr=n.getBoundingClientRect();w.scrollLeft+=nr.left+nr.width/2-(wr.left+wr.width/2)}}},d.dataset.tg?230:0)});
$("tree").addEventListener("dblclick",e=>{const d=e.target.closest("[data-tg]");if(!d)return;clearTimeout(renderTG.t);showBook(d.dataset.tg)});
$("act-tree").addEventListener("click",e=>{const t=e.target.closest("[data-tclr]");if(!t)return;const k=t.dataset.tclr;
  if(k==="*"){[fRoot,fSvc,fDepth,fMd].forEach(el=>el.value="");tState.hl=false}else if(k==="hl")tState.hl=false;else $(k).value="";renderTree()});
$("cards-tree").addEventListener("click",e=>{const t=e.target.closest("[data-tcard]");if(!t)return;const k=t.dataset.tcard,on=t.getAttribute("aria-pressed")==="true";
  if(k==="all"){[fRoot,fSvc,fDepth,fMd].forEach(el=>el.value="");tState.hl=false}
  else if(k==="top"){fRoot.value=on?"":topCore.id;tState.hl=false}
  else if(k==="chain"){tState.hl=!on;fRoot.value=on?"":CHAIN[0];fDepth.value=""}
  else if(k==="md"){fMd.value=on?"":"only"}
  else if(k==="orph"){showView("books");FB.setDims({"f-bflag":"orph"});return}
  renderTree()});

/* ===== العلماء ===== */
const approxD=s=>{if(s.d||!s.dnote)return "";const n=s.dnote.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
  let m=n.match(/^(?:لعله\s*)?(بعد\s*)?(\d{3,4})/);if(m)return (m[1]?"بعد ":"")+ar(m[2])+"هـ";
  m=n.match(/القرن\s+(\S+(?:\s+عشر)?)/);if(m)return "القرن "+m[1];return ""};

let sLimit=PAGE,sRows=[];
const discOf=s=>!!s.dnote||((bioOf(s.id).x||{}).df||[]).some(d=>/وفا/.test(d.field||""));
const famOf=s=>((bioOf(s.id).x||{}).fam||[]).some(f=>f.sc);
const sortKey=s=>s.d??(tb(s)===1?403:tb(s)===2?884:9999);
function renderSch(rows,reset){
  if(rows)sRows=rows; if(reset) sLimit=PAGE;
  const rel=$("f-rel").value;
  const list=qSort("sch",sRows.slice().sort((a,b)=>sortKey(a)-sortKey(b)));
  $("sch-hint").textContent=rel?`شيوخ ${SM[rel].name} وتلاميذه: ${ar(list.length)}، مرتبون بسنة الوفاة.`:`يظهر ${ar(list.length)} من ${ar(DATA.S.length)} عالماً، ${(QINFO.sch||{toks:[]}).toks.length?"مرتبون: من في اسمه المختصر كلمة البحث أولاً، ثم من وردت في كنيته أو اسمه الكامل.":"مرتبون بسنة الوفاة."}`;
  $("sch-list").innerHTML=list.slice(0,sLimit).map(s=>{
    const w=worksOf(s.id),t=nT(s.id),st=nS(s.id);
    const relChip=rel?((TCH[rel]||new Set()).has(s.id)?`<span class="chip rel">شيخه</span>`:"")+((STU[rel]||new Set()).has(s.id)?`<span class="chip rel">تلميذه</span>`:""):"";
    return `<button class="row" data-s="${s.id}"><span class="t">${esc(s.name)}${dT(s)}</span>${qHit("sch",s)}
    <span class="side">${relChip}<span class="chip tb${tb(s)}">${TBN[tb(s)]}</span></span>
</button>`}).join("")||`<p class="hint" style="padding:16px">لا نتائج. جرّب كلمة أقصر أو امسح التصفية.</p>`;
  const more=$("sch-more"); more.hidden=list.length<=sLimit;
  more.textContent=`عرض المزيد (${ar(list.length-sLimit)} متبقٍّ)`;
}
/* القيم التي يجتاز بها العالم تصفية «شيوخ عالم وتلاميذه»: من هو شيخه أو تلميذه (s في TCH[v] ⇔ v في STU[s]) */
const relKeys=s=>{const a=TCH[s.id],b=STU[s.id];if(!a)return b?[...b]:[];if(!b)return [...a];const o=[...a];b.forEach(x=>{if(!a.has(x))o.push(x)});return o};
const relList=DATA.S.filter(s=>nT(s.id)+nS(s.id)>0).sort((a,b)=>sortKey(a)-sortKey(b));
const FS=facet({key:"sch",items:DATA.S,q:$("q-sch"),act:"act-sch",cards:"cards-sch",more:"more-sch",
  qtext:s=>s.name+" "+(s.note||"")+" "+(bioOf(s.id).fn||""),
  boost:s=>Math.min(nS(s.id)+nT(s.id),300)/600,
  qfields:s=>{const b=bioOf(s.id),x=b.x||{};return [["الاسم",s.name],["الكنية واللقب",x.kn],["الاسم الكامل",b.fn],["التعريف",s.note]]},
  dims:[
    {id:"f-tb",all:"كل الطبقات",opts:()=>[1,2,3].map(i=>[String(i),TBN[i]]),test:(s,v)=>String(tb(s))===v,keys:s=>[String(tb(s))]},
    {id:"f-scent",all:"كل القرون",opts:()=>centOpts(DATA.S.map(s=>s.d)),test:(s,v)=>String(centOf(s.d))===v,keys:s=>[String(centOf(s.d))]},
    {id:"f-rel",all:"شيوخ عالم وتلاميذه…",opts:()=>relList.map(s=>[s.id,s.name,TBN[tb(s)]]),test:(s,v)=>(TCH[v]||new Set()).has(s.id)||(STU[v]||new Set()).has(s.id),keys:relKeys},
    {id:"f-bpl",all:"كل بلدان المولد",opts:()=>placeOpts("b"),test:placeTest("b"),keys:placeKeys("b")},
    {id:"f-dpl",all:"كل بلدان الوفاة",opts:()=>placeOpts("d"),test:placeTest("d"),keys:placeKeys("d")},
    {id:"f-bio",all:"كل التراجم",opts:()=>[["x","ترجمة موسّعة"],["short","ترجمة مختصرة"],["none","بلا ترجمة"]],test:(s,v)=>{const b=BIO[s.id];return v==="x"?!!(b&&b.x):v==="short"?!!(b&&!b.x):!b},keys:s=>{const b=BIO[s.id];return [b&&b.x?"x":b?"short":"none"]}},
    {id:"f-sflag",all:"كل العلماء",opts:()=>[["works","له كتب في الموسوعة"],["links","له صلات شيوخ وتلاميذ"],["fam","له أسرة علمية"],["disc","فيه خلاف في سنة الوفاة"],["c","معاصر"]],
      test:(s,v)=>v==="works"?worksOf(s.id).length>0:v==="links"?nT(s.id)+nS(s.id)>0:v==="fam"?famOf(s):v==="disc"?discOf(s):!!s.c},
    {id:"f-ssrc",all:"كل المصادر",opts:()=>SRCOPTS,test:srcOk}],
  cardDefs:[{l:"كل العلماء",reset:true},{l:"بترجمة موسّعة",set:{"f-bio":"x"}},{l:"المتقدمون",set:{"f-tb":"1"}},{l:"المتوسطون",set:{"f-tb":"2"}},{l:"المتأخرون",set:{"f-tb":"3"}},
    {l:"لهم صلات شيوخ وتلاميذ",set:{"f-sflag":"links"}},{l:"فيهم خلاف في الوفاة",set:{"f-sflag":"disc"}}],
  render:renderSch});
$("sch-more").addEventListener("click",()=>{sLimit+=PAGE;renderSch()});

/* ===== خط الطبقات ===== */
(function(){
  const W=900,H=190,L=30,R=870,min=200,max=1450,x=y=>R-(y-min)/(max-min)*(R-L);
  const dated=DATA.S.filter(s=>s.d).sort((a,b)=>a.d-b.d);
  const band=(a,b,cls,label)=>`<rect x="${x(b)}" y="40" width="${x(a)-x(b)}" height="86" fill="var(--${cls}s)"/><text class="lbl" x="${(x(a)+x(b))/2}" y="30" text-anchor="middle" style="fill:var(--${cls})">${label}</text>`;
  let svg=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="توزيع العلماء على الطبقات حسب سنة الوفاة">`;
  svg+=band(241,403,"t1","المتقدمون")+band(403,884,"t2","المتوسطون")+band(885,max,"t3","المتأخرون");
  const lanes={};dated.forEach(s=>{const px=Math.round(x(s.d)/6);lanes[px]=(lanes[px]||0)+1;const cy=120-((lanes[px]-1)%14)*5.6;
    svg+=`<circle cx="${x(s.d)}" cy="${cy}" r="2.5" fill="var(--t${tb(s)})"><title>${esc(s.name)} (${dPfx(s)}${dTxt(s)})</title></circle>`});
  [241,403,620,885,1051,1200,1400].forEach(y=>svg+=`<line x1="${x(y)}" x2="${x(y)}" y1="128" y2="138" stroke="var(--muted)"/><text x="${x(y)}" y="152" text-anchor="middle" class="num">${ar(y)}</text>`);
  svg+=`<text x="${x(885)}" y="176" text-anchor="middle">المرداوي ٨٨٥ رأس المتأخرين</text><text x="${x(241)}" y="176" text-anchor="middle">الإمام أحمد ٢٤١</text></svg>`;
  $("timeline").innerHTML=svg;
})();

/* ===== الأمثلة ===== */
const CATS=["إبهام","تقييد","فرق","نظير","قاعدة"],CATN={"إبهام":"الإبهام","تقييد":"التقييد","فرق":"الفروق","نظير":"النظائر","قاعدة":"القواعد"};
const KT=[["الطهارة",["المياه","الآنية","الاستنجاء","آداب قضاء الحاجة","المسح على الخفين","الغسل","الوضوء","التيمم","إزالة النجاسة","كتاب الطهارة","التسمية"]],
 ["الصلاة",["كتاب الصلاة","شروط الصلاة","ستر العورة","صفة الصلاة","مكروهات الصلاة","سجود السهو","أوقات النهي","صلاة الجماعة","صلاة الجمعة"]],
 ["الجنائز",["الجنائز"]],["الزكاة",["الزكاة","إخراج الزكاة","أهل الزكاة"]],["الصيام والاعتكاف",["سنن الصيام","الاعتكاف"]],["الحج",["كتاب الحج","الإحرام","التلبية"]],
 ["البيوع والمعاملات",["المضاربة","البيوع المنهي عنها","شروط البيع","خيار العيب","الإجارة","الحجر","الوديعة","العارية","الهبة","الضمان"]],
 ["النكاح والطلاق",["النكاح","الحضانة","الطلاق","الشك في الطلاق","الإيلاء"]],["الجنايات والحدود",["القصاص","الحدود","القذف","السرقة","قتال البغاة"]],
 ["الأيمان والكفارات",["الأيمان","الكفارات"]],["القضاء والشهادات",["آداب القاضي","القضاء","الشهادات"]],["قواعد عامة",["عامة","النية"]]];
const SEGK={};KT.forEach(([k,ss],i)=>ss.forEach(s=>SEGK[s]=i));
const kitabsOf=e=>[...new Set(e.bab.split(/\s*\/\s*/).map(s=>SEGK[s]??KT.length-1))].sort((a,b)=>a-b);
const EXK=new Map(EX.map(e=>[e,kitabsOf(e)]));
const EXB={};EX.forEach(e=>e.bk.forEach(k=>(EXB[k]=EXB[k]||[]).push(e)));
function exCard(e,cur){
  return `<article class="ex"><div class="h"><span class="chip cat">${CATN[e.cat]}</span>${e.sub?`<span class="chip ty">${esc(e.sub)}</span>`:""}<span>باب: ${esc(e.bab)}</span>${srcRef("مدارج ص "+e.p)}<button class="excopy" type="button" data-copyex="${e.id}">نسخ</button></div>
  <blockquote>${esc(e.q)}</blockquote><p class="a">${esc(e.a)}</p>
  <div class="bks"><span class="hint">الكتب:</span>${e.bk.filter(k=>k!==cur).map(k=>bLinkX(BM[k])).join("")}</div></article>`;
}
function renderEx(rows){
  const sorted=rows.slice().sort((a,b)=>EXK.get(a)[0]-EXK.get(b)[0]||a.p-b.p);
  $("ex-hint").textContent=`يظهر ${ar(rows.length)} من ${ar(EX.length)} مثالاً، مرتبة على أبواب الفقه.`;
  let last=-1;
  $("ex-list").innerHTML=sorted.map(e=>{const k=EXK.get(e)[0];const h=k!==last?`<h3 class="kh">${KT[k][0]==="قواعد عامة"?"قواعد عامة":"كتاب "+KT[k][0]}</h3>`:"";last=k;return h+exCard(e)}).join("")||`<p class="hint" style="padding:16px">لا نتائج.</p>`;try{linkRefs($("ex-list"))}catch(e){}
}
const FE=facet({key:"ex",items:EX,q:$("q-ex"),act:"act-ex",cards:"cards-ex",
  qtext:e=>e.q+" "+e.a+" "+e.bab+" "+(e.sub||""),
  dims:[
    {id:"f-cat",all:"كل الأصناف",opts:()=>CATS.map(c=>[c,CATN[c]]),test:(e,v)=>e.cat===v},
    {id:"f-kitab",all:"كل أبواب الفقه",opts:()=>KT.map(([k],i)=>[String(i),k]).filter(([i])=>EX.some(e=>EXK.get(e).includes(+i))),test:(e,v)=>EXK.get(e).includes(+v)},
    {id:"f-exst",all:"كل المراحل",opts:()=>[["1","أمثلة المرحلة الأولى"],["2","أمثلة المرحلة الثانية"]],test:(e,v)=>String(e.st)===v},
    {id:"f-exbk",all:"كل الكتب",opts:()=>Object.keys(EXB).sort((x,y)=>EXB[y].length-EXB[x].length).map(k=>[k,BM[k].t]),test:(e,v)=>e.bk.includes(v)}],
  cardDefs:[{l:"كل الأمثلة",reset:true},...CATS.map(c=>({l:CATN[c],set:{"f-cat":c}}))],
  render:renderEx});


/* ===== الإحالات: كل إحالة رابط إلى موضعها في «تراث» ===== */
const TMAP={"طبقات":{"b":1520,"m":{"1/8":108,"1/9":109,"1/10":110,"1/11":111,"1/12":112,"1/13":113,"1/14":114,"1/15":115,"1/16":116,"1/20":120,"1/23":123,"1/24":124,"1/25":125,"1/26":126,"1/27":127,"1/28":128,"1/29":129,"1/30":130,"1/31":131,"1/33":133,"1/34":134,"1/35":135,"1/36":136,"1/40":140,"1/41":141,"1/162":262,"1/163":263,"1/165":265,"1/166":266,"1/173":273,"1/174":274,"1/175":275,"1/176":276,"1/218":318,"1/219":319,"1/220":320,"1/221":321,"1/222":322,"1/223":323,"1/224":324,"1/225":325,"1/226":326,"1/227":327,"1/229":329,"1/230":330,"1/231":331,"1/232":332,"1/234":334,"1/235":335,"1/273":373,"1/274":374,"1/275":375,"2/36":611,"2/37":612,"2/38":613,"2/39":614,"2/40":615,"2/42":617,"2/210":785,"2/211":786,"2/213":788,"2/214":789,"2/215":790,"2/216":791,"2/217":792,"2/218":793,"2/219":794,"2/396":971,"2/397":972,"3/5":1162,"3/6":1163,"3/7":1164,"3/8":1165,"3/10":1167,"3/11":1168,"3/15":1172,"3/16":1173,"3/17":1174,"3/18":1175,"3/19":1176,"3/20":1177,"3/21":1178,"3/22":1179,"3/23":1180,"3/24":1181,"3/25":1182,"3/26":1183,"3/27":1184,"3/91":1248,"3/92":1249,"3/93":1250,"3/94":1251,"3/95":1252,"3/103":1260,"3/104":1261,"3/105":1262,"3/147":1304,"3/148":1305,"3/149":1306,"3/210":1367,"3/213":1370,"3/214":1371,"3/216":1373,"3/217":1374,"3/218":1375,"3/219":1376,"3/220":1377,"3/222":1379,"3/223":1380,"3/224":1381,"3/225":1382,"3/226":1383,"3/227":1384,"3/228":1385,"3/229":1386,"3/239":1396,"3/242":1399,"3/244":1401,"3/245":1402,"3/246":1403,"3/247":1404,"3/248":1405,"3/256":1413,"3/257":1414,"3/258":1415,"3/259":1416,"3/260":1417,"3/261":1418,"3/262":1419,"3/263":1420,"3/271":1428,"3/272":1429,"3/273":1430,"3/274":1431,"3/275":1432,"3/276":1433,"3/291":1448,"3/292":1449,"3/294":1451,"3/296":1453,"3/297":1454,"3/302":1459,"3/305":1462,"3/309":1466,"3/310":1467,"3/311":1468,"3/312":1469,"3/313":1470,"3/314":1471,"3/315":1472,"3/319":1476,"3/320":1477,"3/321":1478,"3/334":1491,"3/335":1492,"3/336":1493,"3/339":1496,"3/340":1497,"3/341":1498,"3/342":1499,"3/343":1500,"3/344":1501,"3/345":1502,"3/355":1512,"3/357":1514,"3/361":1518,"3/362":1519,"3/363":1520,"3/364":1521,"3/365":1522,"3/366":1523,"3/367":1524,"3/368":1525,"3/370":1527,"3/372":1529,"3/373":1530,"3/374":1531,"3/375":1532,"3/376":1533,"3/377":1534,"3/378":1535,"3/379":1536,"3/380":1537,"3/381":1538,"3/382":1539,"3/383":1540,"3/386":1543,"3/392":1549,"3/394":1551,"3/400":1557,"3/402":1559,"3/403":1560,"3/404":1561,"3/409":1566,"3/411":1568,"3/412":1569,"3/413":1570,"3/416":1573,"3/420":1577,"3/433":1590,"3/434":1591,"3/435":1592,"3/439":1596,"3/440":1597,"3/441":1598,"3/443":1600,"3/444":1601,"3/445":1602,"3/446":1603,"3/447":1604,"3/448":1605,"3/449":1606,"3/450":1607,"3/451":1608,"3/452":1609,"3/453":1610,"3/454":1611,"3/456":1613,"3/461":1618,"3/462":1619,"3/463":1620,"3/464":1621,"3/465":1622,"3/466":1623,"3/470":1627,"3/476":1633,"3/477":1634,"3/479":1636,"3/480":1637,"3/482":1639},"a":[[1,3,104],[1,5,105],[1,479,579],[2,5,580],[2,586,1161],[3,5,1162],[3,484,1641],[3,636,1642],[3,643,1649]]},"الذيل":{"b":31366,"m":{"1/11":139,"1/12":140,"1/13":141,"1/14":142,"1/18":146,"1/19":147,"1/20":148,"1/21":149,"1/22":150,"1/29":157,"1/30":158,"1/31":159,"1/32":160,"1/33":161,"1/34":162,"1/35":163,"1/36":164,"1/37":165,"1/39":167,"1/40":168,"1/42":170,"1/43":171,"1/44":172,"1/45":173,"1/46":174,"1/47":175,"1/48":176,"1/50":178,"1/51":179,"1/52":180,"1/53":181,"1/54":182,"1/55":183,"1/56":184,"1/58":186,"1/59":187,"1/60":188,"1/61":189,"1/62":190,"1/63":191,"1/64":192,"1/67":195,"1/68":196,"1/69":197,"1/70":198,"1/71":199,"1/72":200,"1/73":201,"1/75":203,"1/77":205,"1/78":206,"1/79":207,"1/93":221,"1/94":222,"1/95":223,"1/96":224,"1/97":225,"1/98":226,"1/99":227,"1/100":228,"1/153":281,"1/154":282,"1/156":284,"1/157":285,"1/158":286,"1/159":287,"1/160":288,"1/161":289,"1/162":290,"1/164":292,"1/165":293,"1/166":294,"1/167":295,"1/168":296,"1/169":297,"1/170":298,"1/172":300,"1/174":302,"1/176":304,"1/177":305,"1/178":306,"1/179":307,"1/180":308,"1/181":309,"1/182":310,"1/183":311,"1/184":312,"1/188":316,"1/190":318,"1/191":319,"1/193":321,"1/208":336,"1/209":337,"1/220":348,"1/221":349,"1/222":350,"1/223":351,"1/231":359,"1/232":360,"1/233":361,"1/234":362,"1/235":363,"1/236":364,"1/237":365,"1/238":366,"1/239":367,"1/241":369,"1/246":374,"1/247":375,"1/270":398,"1/271":399,"1/272":400,"1/273":401,"1/274":402,"1/276":404,"1/277":405,"1/280":408,"1/285":413,"1/288":416,"1/289":417,"1/316":444,"1/317":445,"1/318":446,"1/319":447,"1/320":448,"1/321":449,"1/322":450,"1/324":452,"1/325":453,"1/326":454,"1/327":455,"1/330":458,"1/331":459,"1/333":461,"1/334":462,"1/335":463,"1/336":464,"1/337":465,"1/338":466,"1/339":467,"1/342":470,"1/343":471,"1/347":475,"1/348":476,"1/354":482,"1/355":483,"1/357":485,"1/359":487,"1/360":488,"1/361":489,"1/362":490,"1/374":502,"1/375":503,"1/376":504,"1/391":519,"1/392":520,"1/393":521,"1/394":522,"1/395":523,"1/401":529,"1/402":530,"1/404":532,"1/405":533,"1/406":534,"1/408":536,"1/409":537,"1/410":538,"1/411":539,"1/412":540,"1/428":556,"1/429":557,"1/430":558,"1/431":559,"1/432":560,"1/433":561,"1/446":574,"1/447":575,"1/448":576,"1/449":577,"1/450":578,"1/451":579,"1/452":580,"2/10":600,"2/30":620,"2/31":621,"2/32":622,"2/34":624,"2/39":629,"2/40":630,"2/41":631,"2/70":660,"2/71":661,"2/82":672,"2/83":673,"2/84":674,"2/85":675,"2/86":676,"2/87":677,"2/90":680,"2/91":681,"2/92":682,"2/93":683,"2/94":684,"2/95":685,"2/96":686,"2/97":687,"2/98":688,"2/99":689,"2/100":690,"2/101":691,"2/103":693,"2/104":694,"2/107":697,"2/108":698,"2/109":699,"2/111":701,"2/112":702,"2/113":703,"2/114":704,"2/115":705,"2/117":707,"2/119":709,"2/120":710,"2/121":711,"2/122":712,"2/123":713,"2/124":714,"2/125":715,"2/126":716,"2/127":717,"2/128":718,"2/129":719,"2/131":721,"2/132":722,"2/133":723,"2/134":724,"2/135":725,"2/136":726,"2/137":727,"2/138":728,"2/139":729,"2/140":730,"2/141":731,"2/155":745,"2/156":746,"2/158":748,"2/159":749,"2/161":751,"2/163":753,"2/166":756,"2/167":757,"2/169":759,"2/170":760,"2/172":762,"2/173":763,"2/176":766,"2/178":768,"2/182":772,"2/183":773,"2/262":852,"2/263":853,"2/270":860,"2/271":861,"2/272":862,"2/273":863,"2/274":864,"2/275":865,"2/276":866,"2/277":867,"2/278":868,"2/292":882,"2/293":883,"2/296":886,"2/297":887,"2/328":918,"2/329":919,"2/345":935,"2/346":936,"2/347":937,"2/348":938,"2/349":939,"2/350":940,"2/351":941,"2/352":942,"2/353":943,"2/354":944,"2/355":945,"2/356":946,"2/357":947,"2/358":948,"2/359":949,"2/360":950,"2/361":951,"2/362":952,"2/363":953,"2/366":956,"2/395":985,"2/396":986,"2/397":987,"2/433":1023,"2/434":1024,"2/435":1025,"2/436":1026,"2/437":1027,"2/439":1029,"2/440":1030,"2/458":1048,"2/459":1049,"2/460":1050,"2/461":1051,"2/462":1052,"2/463":1053,"2/464":1054,"2/465":1055,"2/466":1056,"2/467":1057,"2/468":1058,"2/469":1059,"2/472":1062,"2/473":1063,"2/474":1064,"2/475":1065,"2/476":1066,"2/477":1067,"2/478":1068,"2/479":1069,"2/480":1070,"2/481":1071,"2/482":1072,"2/483":1073,"2/484":1074,"2/485":1075,"2/486":1076,"2/487":1077,"2/488":1078,"2/489":1079,"2/490":1080,"2/496":1086,"2/497":1087,"2/498":1088,"2/499":1089,"2/503":1093,"2/504":1094,"2/505":1095,"2/506":1096,"2/507":1097,"2/509":1099,"2/510":1100,"2/512":1102,"2/538":1128,"2/539":1129,"2/540":1130,"2/550":1140,"2/551":1141,"2/552":1142,"2/553":1143,"2/554":1144,"2/555":1145,"3/1":1146,"3/2":1147,"3/3":1148,"3/4":1149,"3/5":1150,"3/6":1151,"3/7":1152,"3/8":1153,"3/9":1154,"3/10":1155,"3/11":1156,"3/12":1157,"3/13":1158,"3/14":1159,"3/15":1160,"3/16":1161,"3/17":1162,"3/18":1163,"3/19":1164,"3/20":1165,"3/21":1166,"3/22":1167,"3/23":1168,"3/27":1172,"3/28":1173,"3/29":1174,"3/31":1176,"3/32":1177,"3/33":1178,"3/34":1179,"3/36":1181,"3/38":1183,"3/39":1184,"3/40":1185,"3/42":1187,"3/43":1188,"3/44":1189,"3/45":1190,"3/49":1194,"3/53":1198,"3/54":1199,"3/55":1200,"3/74":1219,"3/75":1220,"3/98":1243,"3/99":1244,"3/100":1245,"3/101":1246,"3/102":1247,"3/103":1248,"3/104":1249,"3/140":1285,"3/141":1286,"3/142":1287,"3/143":1288,"3/144":1289,"3/163":1308,"3/164":1309,"3/165":1310,"3/166":1311,"3/167":1312,"3/175":1320,"3/176":1321,"3/177":1322,"3/178":1323,"3/179":1324,"3/180":1325,"3/181":1326,"3/198":1343,"3/199":1344,"3/200":1345,"3/201":1346,"3/202":1347,"3/203":1348,"3/204":1349,"3/205":1350,"3/207":1352,"3/209":1354,"3/212":1357,"3/213":1358,"3/214":1359,"3/215":1360,"3/217":1362,"3/218":1363,"3/229":1374,"3/230":1375,"3/231":1376,"3/232":1377,"3/235":1380,"3/237":1382,"3/238":1383,"3/239":1384,"3/243":1388,"3/248":1393,"3/249":1394,"3/250":1395,"3/251":1396,"3/253":1398,"3/254":1399,"3/256":1401,"3/281":1426,"3/282":1427,"3/283":1428,"3/284":1429,"3/285":1430,"3/286":1431,"3/287":1432,"3/288":1433,"3/289":1434,"3/291":1436,"3/294":1439,"3/295":1440,"3/297":1442,"3/321":1466,"3/322":1467,"3/323":1468,"3/324":1469,"3/325":1470,"3/326":1471,"3/331":1476,"3/332":1477,"3/333":1478,"3/334":1479,"3/335":1480,"3/336":1481,"3/337":1482,"3/359":1504,"3/360":1505,"3/361":1506,"3/371":1516,"3/372":1517,"3/381":1526,"3/382":1527,"3/405":1550,"3/406":1551,"3/407":1552,"3/408":1553,"3/409":1554,"3/411":1556,"3/412":1557,"3/413":1558,"3/414":1559,"3/415":1560,"3/416":1561,"3/417":1562,"3/418":1563,"3/419":1564,"3/420":1565,"3/421":1566,"3/423":1568,"3/424":1569,"3/425":1570,"3/426":1571,"3/427":1572,"3/428":1573,"3/429":1574,"3/430":1575,"3/434":1579,"3/435":1580,"3/436":1581,"3/437":1582,"3/441":1586,"3/442":1587,"3/443":1588,"3/444":1589,"3/480":1625,"3/481":1626,"3/482":1627,"3/483":1628,"3/490":1635,"3/491":1636,"3/492":1637,"3/514":1659,"3/515":1660,"3/516":1661,"3/517":1662,"3/518":1663,"3/519":1664,"3/521":1666,"3/524":1669,"3/525":1670,"3/526":1671,"4/1":1703,"4/2":1704,"4/3":1705,"4/4":1706,"4/5":1707,"4/6":1708,"4/7":1709,"4/8":1710,"4/16":1718,"4/17":1719,"4/18":1720,"4/19":1721,"4/20":1722,"4/21":1723,"4/22":1724,"4/23":1725,"4/24":1726,"4/25":1727,"4/26":1728,"4/27":1729,"4/31":1733,"4/32":1734,"4/33":1735,"4/34":1736,"4/35":1737,"4/36":1738,"4/37":1739,"4/38":1740,"4/39":1741,"4/77":1779,"4/78":1780,"4/79":1781,"4/80":1782,"4/81":1783,"4/82":1784,"4/83":1785,"4/111":1813,"4/131":1833,"4/132":1834,"4/134":1836,"4/149":1851,"4/150":1852,"4/151":1853,"4/152":1854,"4/155":1857,"4/156":1858,"4/162":1864,"4/163":1865,"4/164":1866,"4/165":1867,"4/166":1868,"4/167":1869,"4/168":1870,"4/172":1874,"4/173":1875,"4/174":1876,"4/175":1877,"4/176":1878,"4/177":1879,"4/178":1880,"4/179":1881,"4/180":1882,"4/181":1883,"4/182":1884,"4/183":1885,"4/184":1886,"4/194":1896,"4/195":1897,"4/196":1898,"4/197":1899,"4/198":1900,"4/213":1915,"4/266":1968,"4/267":1969,"4/268":1970,"4/269":1971,"4/271":1973,"4/272":1974,"4/273":1975,"4/274":1976,"4/285":1987,"4/286":1988,"4/287":1989,"4/307":2009,"4/308":2010,"4/309":2011,"4/323":2025,"4/324":2026,"4/372":2074,"4/373":2075,"4/374":2076,"4/380":2082,"4/381":2083,"4/382":2084,"4/383":2085,"4/384":2086,"4/387":2089,"4/388":2090,"4/389":2091,"4/390":2092,"4/398":2100,"4/404":2106,"4/405":2107,"4/406":2108,"4/408":2110,"4/409":2111,"4/412":2114,"4/413":2115,"4/414":2116,"4/415":2117,"4/421":2123,"4/491":2193,"4/493":2195,"4/494":2196,"4/495":2197,"4/496":2198,"4/497":2199,"4/498":2200,"4/500":2202,"4/501":2203,"4/503":2205,"4/504":2206,"4/505":2207,"4/506":2208,"4/507":2209,"4/508":2210,"4/509":2211,"4/510":2212,"4/511":2213,"4/512":2214,"4/513":2215,"4/514":2216,"4/515":2217,"4/516":2218,"4/517":2219,"4/518":2220,"4/519":2221,"4/520":2222,"4/522":2224,"4/523":2225,"4/525":2227,"4/527":2229,"4/528":2230,"4/529":2231,"5/1":2239,"5/2":2240,"5/3":2241,"5/5":2243,"5/6":2244,"5/7":2245,"5/30":2268,"5/31":2269,"5/32":2270,"5/33":2271,"5/50":2288,"5/51":2289,"5/52":2290,"5/77":2315,"5/78":2316,"5/81":2319,"5/82":2320,"5/83":2321,"5/84":2322,"5/85":2323,"5/86":2324,"5/88":2326,"5/104":2342,"5/105":2343,"5/115":2353,"5/116":2354,"5/117":2355,"5/119":2357,"5/123":2361,"5/141":2379,"5/142":2380,"5/160":2398,"5/161":2399,"5/162":2400,"5/170":2408,"5/171":2409,"5/172":2410,"5/173":2411,"5/174":2412,"5/176":2414,"5/177":2415},"a":[[1,11,139],[1,72,200],[1,272,400],[1,452,580],[1,462,590],[2,10,600],[2,210,800],[2,350,940],[2,480,1070],[2,555,1145],[3,1,1146],[3,100,1245],[3,255,1400],[3,420,1565],[3,526,1671],[4,1,1703],[4,150,1852],[4,298,2000],[4,404,2106],[4,529,2231],[5,1,2239],[5,31,2269],[5,62,2300],[5,119,2357],[5,177,2415]]},"السحب":{"b":144222,"m":{"1/11":119,"1/17":125,"1/18":126,"1/19":127,"1/26":134,"1/31":139,"1/40":148,"1/41":149,"1/42":150,"1/43":151,"1/44":152,"1/50":158,"1/51":159,"1/52":160,"1/60":168,"1/61":169,"1/62":170,"1/63":171,"1/67":175,"1/68":176,"1/69":177,"1/85":193,"1/86":194,"1/87":195,"1/88":196,"1/89":197,"1/90":198,"1/91":199,"1/92":200,"1/93":201,"1/97":205,"1/100":208,"1/101":209,"1/102":210,"1/104":212,"1/108":216,"1/109":217,"1/110":218,"1/111":219,"1/112":220,"1/113":221,"1/120":228,"1/121":229,"1/122":230,"1/123":231,"1/126":234,"1/131":239,"1/132":240,"1/133":241,"1/134":242,"1/135":243,"1/156":264,"1/157":265,"1/158":266,"1/159":267,"1/170":278,"1/171":279,"1/172":280,"1/173":281,"1/174":282,"1/175":283,"1/178":286,"1/183":291,"1/184":292,"1/189":297,"1/190":298,"1/191":299,"1/192":300,"1/193":301,"1/215":323,"1/216":324,"1/217":325,"1/239":347,"1/240":348,"1/241":349,"1/252":360,"1/253":361,"1/254":362,"1/260":368,"1/261":369,"1/262":370,"1/263":371,"1/264":372,"1/265":373,"1/266":374,"1/267":375,"1/268":376,"1/269":377,"1/270":378,"1/271":379,"1/274":382,"1/275":383,"1/276":384,"1/277":385,"1/285":393,"1/286":394,"1/287":395,"1/288":396,"1/295":403,"1/296":404,"1/297":405,"1/298":406,"1/300":408,"1/301":409,"1/304":412,"1/305":413,"1/306":414,"1/307":415,"1/308":416,"1/311":419,"1/312":420,"1/334":442,"1/351":459,"1/352":460,"1/359":467,"1/360":468,"1/361":469,"1/362":470,"1/368":476,"1/369":477,"1/370":478,"1/376":484,"1/377":485,"1/378":486,"1/380":488,"1/381":489,"1/382":490,"1/383":491,"1/391":499,"1/1236":1344,"2/407":515,"2/412":520,"2/413":521,"2/414":522,"2/424":532,"2/425":533,"2/426":534,"2/427":535,"2/428":536,"2/440":548,"2/460":568,"2/462":570,"2/463":571,"2/464":572,"2/465":573,"2/474":582,"2/475":583,"2/476":584,"2/479":587,"2/480":588,"2/481":589,"2/486":594,"2/487":595,"2/489":597,"2/490":598,"2/491":599,"2/492":600,"2/494":602,"2/497":605,"2/498":606,"2/499":607,"2/500":608,"2/501":609,"2/502":610,"2/516":624,"2/517":625,"2/518":626,"2/519":627,"2/527":635,"2/528":636,"2/529":637,"2/534":642,"2/536":644,"2/537":645,"2/540":648,"2/541":649,"2/542":650,"2/543":651,"2/544":652,"2/545":653,"2/546":654,"2/547":655,"2/548":656,"2/551":659,"2/563":671,"2/564":672,"2/565":673,"2/566":674,"2/567":675,"2/569":677,"2/570":678,"2/571":679,"2/572":680,"2/573":681,"2/574":682,"2/593":701,"2/603":711,"2/604":712,"2/605":713,"2/606":714,"2/607":715,"2/608":716,"2/609":717,"2/610":718,"2/614":722,"2/615":723,"2/619":727,"2/620":728,"2/621":729,"2/626":734,"2/627":735,"2/628":736,"2/629":737,"2/630":738,"2/631":739,"2/632":740,"2/633":741,"2/641":749,"2/642":750,"2/643":751,"2/644":752,"2/656":764,"2/657":765,"2/673":781,"2/674":782,"2/675":783,"2/677":785,"2/679":787,"2/681":789,"2/682":790,"2/683":791,"2/684":792,"2/685":793,"2/686":794,"2/697":805,"2/698":806,"2/699":807,"2/700":808,"2/701":809,"2/702":810,"2/703":811,"2/705":813,"2/710":818,"2/715":823,"2/726":834,"2/727":835,"2/728":836,"2/729":837,"2/736":844,"2/739":847,"2/740":848,"2/741":849,"2/742":850,"2/743":851,"2/758":866,"2/759":867,"2/760":868,"2/761":869,"2/765":873,"2/766":874,"2/767":875,"2/768":876,"2/772":880,"2/773":881,"2/774":882,"2/775":883,"2/776":884,"2/785":893,"2/790":898,"2/791":899,"2/793":901,"2/794":902,"2/811":919,"2/812":920,"2/821":929,"2/833":941,"2/834":942,"2/835":943,"2/839":947,"2/840":948,"2/841":949,"2/842":950,"2/843":951,"2/844":952,"2/847":955,"2/848":956,"2/854":962,"2/855":963,"2/856":964,"2/857":965,"2/858":966,"2/869":977,"2/870":978,"2/871":979,"2/872":980,"2/874":982,"2/875":983,"2/885":993,"2/902":1010,"2/903":1011,"2/904":1012,"2/905":1013,"2/907":1015,"3/923":1031,"3/924":1032,"3/925":1033,"3/927":1035,"3/928":1036,"3/941":1049,"3/942":1050,"3/943":1051,"3/954":1062,"3/962":1070,"3/963":1071,"3/966":1074,"3/967":1075,"3/968":1076,"3/969":1077,"3/970":1078,"3/971":1079,"3/972":1080,"3/973":1081,"3/974":1082,"3/975":1083,"3/976":1084,"3/977":1085,"3/978":1086,"3/979":1087,"3/980":1088,"3/995":1103,"3/997":1105,"3/998":1106,"3/999":1107,"3/1007":1115,"3/1008":1116,"3/1009":1117,"3/1010":1118,"3/1011":1119,"3/1012":1120,"3/1013":1121,"3/1014":1122,"3/1016":1124,"3/1017":1125,"3/1041":1149,"3/1042":1150,"3/1043":1151,"3/1044":1152,"3/1045":1153,"3/1081":1189,"3/1089":1197,"3/1090":1198,"3/1091":1199,"3/1092":1200,"3/1093":1201,"3/1106":1214,"3/1107":1215,"3/1109":1217,"3/1110":1218,"3/1111":1219,"3/1112":1220,"3/1113":1221,"3/1118":1226,"3/1119":1227,"3/1121":1229,"3/1122":1230,"3/1125":1233,"3/1126":1234,"3/1127":1235,"3/1131":1239,"3/1132":1240,"3/1133":1241,"3/1134":1242,"3/1135":1243,"3/1136":1244,"3/1149":1257,"3/1150":1258,"3/1151":1259,"3/1152":1260,"3/1157":1265,"3/1161":1269,"3/1165":1273,"3/1166":1274,"3/1167":1275,"3/1168":1276,"3/1169":1277,"3/1176":1284,"3/1177":1285,"3/1178":1286,"3/1179":1287,"3/1180":1288,"3/1181":1289,"3/1182":1290,"3/1183":1291,"3/1184":1292,"3/1185":1293,"3/1187":1295,"3/1193":1301,"3/1194":1302,"3/1197":1305,"3/1198":1306},"a":[[1,2,110],[1,400,508],[2,401,509],[2,916,1024],[3,917,1025],[3,1242,1350]]},"المدخل":{"b":23611,"m":{"1/18":30,"1/49":57,"1/66":74,"1/100":108,"1/135":142,"1/149":154,"1/150":155,"1/163":167,"1/174":177,"1/185":187,"1/187":189,"1/188":190,"1/190":192,"1/192":194,"1/193":195,"1/195":197,"1/198":200,"1/199":201,"1/203":205,"1/205":207,"1/209":211,"1/210":212,"1/214":216,"1/215":217,"1/216":218,"1/217":219,"1/218":220,"1/227":228,"1/238":237,"1/261":260,"1/276":274,"1/294":291,"1/295":292,"1/298":295,"1/312":309,"1/319":316,"1/326":322,"1/327":323,"1/328":324,"1/329":325,"1/330":326,"1/331":327,"1/332":328,"1/333":329,"1/334":330,"1/335":331,"1/336":332,"1/337":333,"1/338":334,"1/339":335,"1/340":336,"1/341":337,"1/342":338,"1/343":339,"1/344":340,"1/345":341,"1/346":342,"1/347":343,"1/348":344,"1/349":345,"1/350":346,"1/351":347,"1/354":350,"1/359":355,"1/361":357,"1/386":382,"1/391":387,"1/435":428,"1/436":429,"1/438":431,"1/439":432,"1/440":433,"1/441":434,"1/444":437,"1/445":438,"1/449":442,"1/450":443,"1/457":448,"1/458":449,"1/459":450,"1/460":451,"1/462":453,"1/463":454,"1/464":455,"1/465":456,"1/466":457,"1/467":458,"1/469":460,"1/470":461,"1/472":463,"1/473":464,"1/474":465,"1/482":473,"1/487":478,"1/488":479,"1/491":481,"1/492":482,"1/501":491,"1/503":493,"1/505":495,"1/506":496,"1/508":498,"1/513":503,"1/514":504,"1/516":506,"1/517":507,"1/519":509,"1/520":510,"1/522":512,"1/524":514,"1/525":515,"1/527":517,"1/528":518,"1/529":519,"1/530":520,"1/531":521,"1/532":522,"1/534":524,"1/538":528,"1/539":529,"1/541":531,"1/542":532,"1/543":533,"1/544":534,"1/545":535,"1/546":536,"1/547":537,"1/549":539,"1/550":540,"1/558":548,"1/559":549,"1/562":552,"1/563":553,"1/564":554,"1/567":557,"1/568":558,"1/571":561,"1/573":563,"1/577":567,"1/579":569,"1/582":572,"1/597":587,"1/600":590,"1/602":592,"1/885":872,"2/243":242,"2/370":366,"2/438":431,"2/445":438,"2/449":442,"2/450":443,"2/464":455,"2/465":456,"2/469":460,"2/473":464,"2/495":485,"2/555":545,"2/557":547,"2/579":569,"2/581":571,"2/611":601,"2/627":616,"2/650":639,"2/654":643,"2/667":656,"2/671":660,"2/672":661,"2/673":662,"2/675":664,"2/679":668,"2/680":669,"2/681":670,"2/682":671,"2/683":672,"2/689":678,"2/690":679,"2/691":680,"2/692":681,"2/693":682,"2/694":683,"2/697":686,"2/698":687,"2/699":688,"2/700":689,"2/701":690,"2/702":691,"2/703":692,"2/706":695,"2/709":698,"2/710":699,"2/711":700,"2/712":701,"2/713":702,"2/717":706,"2/719":708,"2/720":709,"2/721":710,"2/723":712,"2/724":713,"2/725":714,"2/726":715,"2/727":716,"2/728":717,"2/729":718,"2/731":720,"2/732":721,"2/733":722,"2/736":725,"2/737":726,"2/741":730,"2/743":732,"2/744":733,"2/746":735,"2/748":737,"2/751":740,"2/752":741,"2/754":743,"2/755":744,"2/758":747,"2/760":749,"2/761":750,"2/762":751,"2/764":753,"2/765":754,"2/767":756,"2/768":757,"2/769":758,"2/771":760,"2/772":761,"2/773":762,"2/774":763,"2/776":765,"2/777":766,"2/779":768,"2/780":769,"2/781":770,"2/782":771,"2/783":772,"2/784":773,"2/785":774,"2/786":775,"2/787":776,"2/788":777,"2/789":778,"2/790":779,"2/792":781,"2/793":782,"2/794":783,"2/795":784,"2/796":785,"2/797":786,"2/798":787,"2/799":788,"2/800":789,"2/801":790,"2/802":791,"2/803":792,"2/807":794,"2/811":798,"2/812":799,"2/816":803,"2/818":805,"2/819":806,"2/821":808,"2/822":809,"2/824":811,"2/825":812,"2/829":816,"2/830":817,"2/832":819,"2/833":820,"2/835":822,"2/836":823,"2/837":824,"2/838":825,"2/840":827,"2/841":828,"2/842":829,"2/843":830,"2/844":831,"2/845":832,"2/846":833,"2/847":834,"2/848":835,"2/849":836,"2/851":838,"2/852":839,"2/853":840,"2/854":841,"2/855":842,"2/856":843,"2/857":844,"2/858":845,"2/859":846,"2/860":847,"2/862":849,"2/863":850,"2/864":851,"2/865":852,"2/868":855,"2/869":856,"2/870":857,"2/871":858,"2/872":859,"2/873":860,"2/875":862,"2/876":863,"2/877":864,"2/879":866,"2/880":867,"2/881":868,"2/882":869,"2/883":870,"2/884":871,"2/885":872,"2/886":873,"2/887":874,"2/889":876,"2/891":878,"2/892":879,"2/893":880,"2/894":881,"2/895":882,"2/900":885,"2/902":887,"2/903":888,"2/904":889,"2/906":891,"2/907":892,"2/911":896,"2/912":897,"2/913":898,"2/914":899,"2/915":900,"2/917":902,"2/920":905,"2/922":907,"2/923":908,"2/926":911,"2/927":912,"2/928":913,"2/933":918,"2/934":919,"2/935":920,"2/936":921,"2/941":926,"2/942":927,"2/943":928,"2/944":929,"2/945":930,"2/946":931,"2/947":932,"2/948":933,"2/949":934,"2/950":935,"2/951":936,"2/953":938,"2/954":939,"2/955":940,"2/964":947,"2/965":948,"2/966":949,"2/967":950,"2/968":951,"2/969":952,"2/970":953,"2/971":954,"2/972":955,"2/973":956,"2/974":957,"2/975":958,"2/976":959,"2/977":960,"2/978":961,"2/979":962,"2/980":963,"2/981":964,"2/982":965,"2/983":966,"2/984":967,"2/985":968,"2/986":969,"2/988":971,"2/989":972,"2/990":973,"2/991":974,"2/992":975,"2/993":976,"2/994":977,"2/995":978,"2/996":979,"2/997":980,"2/998":981,"2/999":982,"2/1000":983,"2/1001":984,"2/1002":985,"2/1003":986,"2/1004":987,"2/1005":988,"2/1006":989,"2/1007":990,"2/1008":991,"2/1009":992,"2/1010":993,"2/1011":994,"2/1012":995,"2/1013":996,"2/1014":997,"2/1015":998,"2/1016":999,"2/1017":1000,"2/1018":1001,"2/1019":1002,"2/1020":1003,"2/1024":1007,"2/1025":1008,"2/1038":1021,"2/1048":1031,"2/1051":1034,"2/1055":1038,"2/1056":1039,"2/1057":1040,"2/1058":1041,"2/1059":1042,"2/1060":1043,"2/1061":1044,"2/1062":1045,"2/1063":1046,"2/1064":1047,"2/1065":1048,"2/1066":1049,"2/1067":1050,"2/1068":1051,"2/1069":1052,"2/1070":1053,"2/1071":1054,"2/1083":1066,"2/1084":1067,"2/1088":1071,"2/1089":1072,"2/1090":1073},"a":[[1,3,15],[1,19,31],[1,40,48],[1,74,82],[1,108,116],[1,125,133],[1,134,141],[1,143,150],[1,149,154],[1,150,155],[1,154,159],[1,163,167],[1,164,168],[1,174,177],[1,185,187],[1,204,206],[1,213,215],[1,214,216],[1,217,219],[1,218,220],[1,224,225],[1,233,234],[1,238,237],[1,239,238],[1,244,243],[1,263,262],[1,273,271],[1,283,281],[1,293,290],[1,303,300],[1,321,318],[1,326,322],[1,331,327],[1,341,337],[1,379,375],[1,416,412],[1,428,421],[1,438,431],[1,447,440],[1,449,442],[1,450,443],[1,455,446],[1,459,450],[1,484,475],[1,487,478],[1,488,479],[1,491,481],[1,497,487],[1,510,500],[1,560,550],[1,585,575],[1,600,590],[1,602,592],[2,605,595],[2,610,600],[2,611,601],[2,623,612],[2,636,625],[2,661,650],[2,711,700],[2,761,750],[2,786,775],[2,798,787],[2,799,788],[2,800,789],[2,803,792],[2,807,794],[2,808,795],[2,813,800],[2,888,875],[2,889,876],[2,893,880],[2,894,881],[2,895,882],[2,899,884],[2,908,893],[2,927,912],[2,946,931],[2,955,940],[2,964,947],[2,965,948],[2,967,950],[2,1057,1040],[2,1082,1065],[2,1087,1070],[2,1090,1073]]},"مدارج":{"b":141,"m":{"1/69":53,"1/70":54,"1/71":55,"1/77":60,"1/87":70,"1/88":71,"1/89":72,"1/124":103,"1/150":128,"1/151":129,"1/169":147,"1/229":202},"a":[[1,44,28],[1,68,52],[1,69,53],[1,70,54],[1,71,55],[1,77,60],[1,78,61],[1,87,70],[1,89,72],[1,97,80],[1,124,103],[1,126,105],[1,150,128],[1,151,129],[1,155,133],[1,167,145],[1,169,147],[1,174,150],[1,227,200],[1,229,202]]},"الأعلام":{"b":12286,"m":{"1/203":542,"5/44":4091,"6/99":5255,"3/316":2864,"4/34":3070,"6/231":5646,"4/67":3167,"6/255":5715,"4/6":2987,"1/144":368,"5/326":4934,"7/107":6254,"8/250":7726,"1/65":138,"4/292":3840,"8/225":7651,"7/320":6890,"6/6":4974,"1/233":627,"7/203":6542,"7/307":6852,"6/51":5110,"6/12":4992,"3/290":2786,"1/34":49,"4/202":3573,"1/240":648,"4/41":3093,"1/162":422,"3/314":2856,"4/186":3523,"6/242":5678,"7/234":6635,"2/209":1547,"4/97":3257,"6/243":5681,"4/35":3074,"4/37":3080,"2/70":1135,"1/72":156,"4/91":3241,"4/99":3263,"3/340":2932,"5/306":4876,"3/336":2922,"7/291":6804,"6/326":5925,"5/176":4487,"1/205":546,"4/118":3320,"1/32":43,"1/206":549,"3/324":2887,"1/107":260,"1/131":332,"3/121":2285,"6/97":5249,"4/15":3013,"4/16":3016,"5/40":4078,"5/38":4072,"4/197":3557,"2/187":1482,"5/314":4898,"2/193":1499,"2/254":1682,"4/328":3948,"3/292":2793,"3/327":2896,"2/180":1465,"4/180":3505,"8/194":7559,"4/177":3496,"3/19":1985,"3/271":2731,"2/121":1287,"6/277":5781,"5/291":4829,"4/313":3904,"7/23":6013,"4/310":3894,"4/184":3517,"1/38":63,"4/315":3910,"7/24":6015,"8/175":7501,"2/181":1467,"6/183":5503,"4/155":3433,"4/198":3560,"4/40":3088,"4/80":3206,"6/330":5935,"6/113":5296,"2/253":1677,"8/24":7051,"1/191":505,"8/236":7683,"8/177":7509,"5/321":4921,"8/173":7497,"3/274":2741,"3/329":2899,"3/319":2873,"1/119":297,"5/52":4115,"6/214":5595,"6/47":5097,"7/216":6581,"1/86":199,"3/127":2304,"2/262":1704,"4/170":3475,"6/56":5123,"2/280":1758,"1/111":273,"2/216":1569,"7/41":6064,"1/324":900,"3/295":2801,"6/211":5586,"5/7":3979,"1/64":134,"1/33":46,"8/29":7067,"6/287":5812,"1/264":720,"4/23":3038,"5/332":4954,"3/300":2816,"1/88":203,"5/58":4132,"1/97":232,"2/63":1116,"5/10":3990,"3/331":2906,"1/270":739,"4/44":3098,"6/325":5923,"6/7":4978,"4/128":3352,"1/237":638,"3/130":2312,"3/190":2491,"6/197":5544,"6/14":4999,"1/50":95,"1/164":428,"6/257":5721,"4/85":3222,"3/129":2309,"4/22":3034,"5/121":4323,"4/131":3360,"4/17":3019,"6/297":5843,"6/93":5237,"4/81":3210,"1/89":206,"6/136":5362,"4/108":3290,"3/84":2176,"3/126":2299,"4/206":3585,"4/139":3383,"5/168":4462,"6/73":5175,"6/246":5691,"6/209":5580}}};
TMAP["السير"]={b:10906,m:{},a:[[18,89,11168]]};TMAP["الشذرات"]={b:12398,m:{},a:[[1, 5, 1], [1, 13, 8], [1, 109, 97], [2, 5, 395], [3, 5, 870], [4, 5, 1291], [5, 5, 1814], [6, 1, 2240], [7, 5, 2807], [8, 5, 3603], [9, 1, 4226], [9, 6, 4232], [9, 11, 4233], [10, 5, 4777], [10, 657, 5428], [11, 1, 5430]]}; /* ط ابن كثير، ت الأرناؤوط: page_id = تسلسل صفحات الشاملة − ٢٠ */TMAP["تاريخ الإسلام"]={b:12397,m:{},a:[[30,453,15004]]};TMAP["العبر"]={b:25841,m:{"2/309":785},a:[]};TMAP["ت. كشاف"]={b:622,m:{"1/5": 2, "1/6": 3, "1/7": 4, "1/8": 5, "1/9": 6, "1/11": 7, "1/12": 8, "1/13": 9, "1/14": 10, "1/15": 11, "1/16": 12, "1/17": 13, "1/18": 14, "1/19": 15, "1/20": 16, "1/21": 17, "1/22": 18, "1/23": 19, "1/25": 20, "1/26": 21, "1/27": 22, "1/28": 23, "1/29": 24, "1/30": 25, "1/31": 26, "1/32": 27, "1/33": 28, "1/34": 29, "1/35": 30, "1/37": 31, "1/38": 32, "1/39": 33, "1/40": 34},a:[]};
Object.assign(TMAP["مدارج"].m,{"1/13":1,"1/15":2,"1/16":3,"1/17":4,"1/18":5,"1/19":6,"1/21":7,"1/23":8,"1/24":9,"1/25":10,"1/26":11,"1/27":12,"1/28":13,"1/29":14,"1/30":15,"1/31":16,"1/33":17,"1/34":18,"1/35":19,"1/36":20,"1/37":21,"1/38":22,"1/39":23,"1/40":24,"1/41":25,"1/42":26,"1/43":27,"1/44":28,"1/45":29,"1/46":30,"1/47":31,"1/48":32,"1/49":33,"1/50":34,"1/51":35,"1/52":36,"1/53":37,"1/54":38,"1/55":39,"1/56":40,"1/57":41,"1/58":42,"1/59":43,"1/60":44,"1/61":45,"1/62":46,"1/63":47,"1/64":48,"1/65":49,"1/66":50,"1/67":51,"1/68":52,"1/69":53,"1/70":54,"1/71":55,"1/72":56,"1/73":57,"1/74":58,"1/75":59,"1/77":60,"1/78":61,"1/79":62,"1/80":63,"1/81":64,"1/82":65,"1/83":66,"1/84":67,"1/85":68,"1/86":69,"1/87":70,"1/88":71,"1/89":72,"1/90":73,"1/91":74,"1/92":75,"1/93":76,"1/94":77,"1/95":78,"1/96":79,"1/97":80,"1/98":81,"1/99":82,"1/101":83,"1/102":84,"1/103":85,"1/104":86,"1/105":87,"1/107":88,"1/108":89,"1/109":90,"1/110":91,"1/111":92,"1/112":93,"1/113":94,"1/114":95,"1/115":96,"1/117":97,"1/119":98,"1/120":99,"1/121":100,"1/122":101,"1/123":102,"1/124":103,"1/125":104,"1/126":105,"1/127":106,"1/128":107,"1/129":108,"1/130":109,"1/131":110,"1/132":111,"1/133":112,"1/134":113,"1/135":114,"1/136":115,"1/137":116,"1/138":117,"1/139":118,"1/140":119,"1/141":120,"1/142":121,"1/143":122,"1/145":123,"1/146":124,"1/147":125,"1/148":126,"1/149":127,"1/150":128,"1/151":129,"1/152":130,"1/153":131,"1/154":132,"1/155":133,"1/156":134,"1/157":135,"1/158":136,"1/159":137,"1/160":138,"1/161":139,"1/162":140,"1/163":141,"1/164":142,"1/165":143,"1/166":144,"1/167":145,"1/168":146,"1/169":147,"1/171":148,"1/173":149,"1/174":150,"1/175":151,"1/176":152,"1/177":153,"1/178":154,"1/179":155,"1/180":156,"1/181":157,"1/182":158,"1/183":159,"1/184":160,"1/185":161,"1/186":162,"1/187":163,"1/188":164,"1/189":165,"1/190":166,"1/191":167,"1/193":168,"1/194":169,"1/195":170,"1/196":171,"1/197":172,"1/198":173,"1/199":174,"1/200":175,"1/201":176,"1/202":177,"1/203":178,"1/204":179,"1/205":180,"1/206":181,"1/207":182,"1/208":183,"1/209":184,"1/210":185,"1/211":186,"1/212":187,"1/213":188,"1/215":189,"1/216":190,"1/217":191,"1/218":192,"1/219":193,"1/220":194,"1/221":195,"1/223":196,"1/224":197,"1/225":198,"1/226":199,"1/227":200,"1/228":201,"1/229":202,"1/230":203,"1/231":204,"1/232":205,"1/233":206,"1/234":207,"1/235":208,"1/237":209,"1/238":210,"1/239":211});
if(typeof TMAPX!=="undefined")for(const k in TMAPX){const bk={"السير":10906,"تاريخ الإسلام":12397,"العبر":25841}[k];if(!TMAP[k]&&bk)TMAP[k]={b:bk,m:{},a:[]};if(TMAP[k])Object.assign(TMAP[k].m,TMAPX[k])}
const TAL={"سير أعلام النبلاء":"السير","ذيل":"الذيل","ذيل الطبقات":"الذيل","طبقات الحنابلة":"طبقات","السحب الوابلة":"السحب","المدخل المفصل":"المدخل","مدارج التفقه":"مدارج","الأعلام للزركلي":"الأعلام","شذرات الذهب":"الشذرات","شذرات":"الشذرات"};
const TRE=/(ت\. كشاف|شذرات الذهب|الشذرات|شذرات|سير أعلام النبلاء|تاريخ الإسلام|السير|العبر|طبقات الحنابلة|ذيل طبقات الحنابلة|ذيل الطبقات|السحب الوابلة|المدخل المفصل|مدارج التفقه|الأعلام للزركلي|طبقات|الذيل|ذيل|السحب|المدخل|الأعلام|مدارج)(\s*(?:ص\s*)?)([0-9٠-٩]+)(?:\s*\/\s*([0-9٠-٩]+))?/g;
const tNum=x=>+String(x).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
const TCONT=new Set(["السحب","المدخل","مدارج"]); /* ترقيم متصل بين المجلدات */
function turathUrl(lab,a,b){lab=TAL[lab]||lab;if(lab==="ذيل طبقات الحنابلة")lab="الذيل";const B=TMAP[lab];if(!B)return null;
  const v=b!=null?tNum(a):1,p=b!=null?tNum(b):tNum(a);let pid=B.m[v+"/"+p]||((b==null||TCONT.has(lab))&&B.m["1/"+p]);if(!pid&&B.a){let best=null;for(const q of B.a)if(q[0]===v&&q[1]<=p&&(!best||q[1]>best[1]))best=q;if(best)pid=best[2]+(p-best[1])}return pid?`https://app.turath.io/book/${B.b}?page=${pid}`:null}
function linkRefs(root){ /* wrap reference text in links (skips text already inside links/buttons); a bare «؛ ٣/٤٠٩» after a labelled ref inherits its label */
  const RX=new RegExp(TRE.source+"|(?<=[؛،]\\s*)([0-9٠-٩]+)\\s*\\/\\s*([0-9٠-٩]+)","g");
  const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&!n.parentElement.closest("a,button,script,style,.h4act")&&/[0-9٠-٩]/.test(n.nodeValue)?1:2});
  const nodes=[];let n;while(n=tw.nextNode())nodes.push(n);
  const mk=(u,x)=>{const a=document.createElement("a");a.className="tref";a.href=u;a.target="_blank";a.rel="noopener";a.title="افتح الموضع في «تراث»";a.textContent=x;return a};
  nodes.forEach(n=>{const t=n.nodeValue;RX.lastIndex=0;let m,last=0,frag=null,lab=null;
    while(m=RX.exec(t)){let url;
      if(m[1]){lab=m[4]!=null?m[1]:null;url=turathUrl(m[1],m[3],m[4])}
      else{if(!lab)continue;url=turathUrl(lab,m[5],m[6])}
      if(!url)continue;if(!frag)frag=document.createDocumentFragment();
      frag.append(t.slice(last,m.index));frag.append(mk(url,m[0]));last=m.index+m[0].length}
    if(frag){frag.append(t.slice(last));n.replaceWith(frag)}});
}

/* ===== اللوحة الجانبية ===== */
const drawer=document.getElementById("drawer"),scrim=document.getElementById("scrim");
let CUR=null,NOPUSH=false;const HIST=[];
function openDrawer(html,entry){
  if(drawer.hidden) HIST.length=0;
  else if(!NOPUSH&&entry&&CUR&&!(CUR.k===entry.k&&CUR.id===entry.id)) HIST.push(CUR);
  CUR=entry||null;
  drawer.innerHTML=`<div class="dbar">${HIST.length?`<button class="close icbtn" id="dback" type="button" title="رجوع" aria-label="رجوع">${SVG_BACK}</button>`:""}<span class="dsp"></span>${entry?`<button class="close icbtn" id="dfind" type="button" title="بحث في البطاقة" aria-label="بحث في البطاقة" aria-expanded="false">${SVG_FIND}</button><button class="close icbtn tgl" id="dtog" type="button" title="إظهار/إخفاء سنوات الوفاة" aria-label="إظهار أو إخفاء سنوات الوفاة" aria-pressed="${SET.dt!==0}"><b>ت</b></button><button class="close icbtn tgl" id="rtog" type="button" title="إظهار/إخفاء الإحالات" aria-label="إظهار أو إخفاء الإحالات" aria-pressed="${!!SET.refs}">${SVG_BOOKC}</button><button class="close icbtn" id="dcopy" type="button" title="نسخ البطاقة" aria-label="نسخ البطاقة">${SVG_COPY}</button><button class="close icbtn" id="dprint" type="button" title="طباعة البطاقة" aria-label="طباعة البطاقة">${SVG_PRINT}</button>`:""}<button class="close icbtn" id="dclose" type="button" title="العودة إلى الموسوعة" aria-label="العودة إلى الموسوعة">✕</button></div>`+html;
  try{linkRefs(drawer)}catch(e){}
  drawer.querySelectorAll("h4 .num").forEach(n=>{const m=n.textContent.trim().match(/^\(([0-9٠-٩]+)\)$/);if(m){n.textContent=m[1];n.classList.add("h4c")}});
  drawer.querySelectorAll("h4").forEach(h=>{[...h.childNodes].forEach(t=>{if(t.nodeType!==3)return;const m=t.nodeValue.match(/^([\s\S]*?)\s*\(([0-9٠-٩]+)\)\s*$/);if(!m)return;const sp=document.createElement("span");sp.className="num h4c";sp.textContent=m[2];t.nodeValue=m[1]+" ";t.after(sp)})});
  drawer.hidden=false;scrim.hidden=false;drawer.scrollTop=0;
  document.getElementById("dclose").onclick=closeDrawer;
  const bk=document.getElementById("dback"); if(bk) bk.onclick=goBack;
  const cp=document.getElementById("dcopy"); if(cp) cp.onclick=copyCard;
  const dp=document.getElementById("dprint"); if(dp) dp.onclick=()=>openCardPrint();
  if(entry) drawer.querySelectorAll(":scope > h4").forEach(h=>h.insertAdjacentHTML("beforeend",`<span class="h4act"><button type="button" class="h4b" data-h4="copy" title="نسخ القسم بالإحالات" aria-label="نسخ القسم بالإحالات">${SVG_COPY}</button><button type="button" class="h4b" data-h4="print" title="طباعة القسم PDF" aria-label="طباعة القسم PDF">${SVG_PRINT}</button></span>`));
  try{applyCardPrefs()}catch(e){}
  drawer.insertAdjacentHTML("beforeend",`<button type="button" class="totop" id="dtop" title="إلى أعلى البطاقة" aria-label="إلى أعلى البطاقة" hidden><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg></button>`);
  document.getElementById("dtop").onclick=()=>drawer.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  (bk||document.getElementById("dclose")).focus();
}
function goBack(){const p=HIST.pop();if(!p)return;NOPUSH=true;p.k==="b"?showBook(p.id):showSch(p.id);NOPUSH=false}
function closeDrawer(){drawer.hidden=true;scrim.hidden=true;HIST.length=0;CUR=null}
function copyText(t){
  const done=()=>say("نُسخت البطاقة");
  if(navigator.clipboard&&window.isSecureContext) navigator.clipboard.writeText(t).then(done).catch(()=>fallback(t));
  else fallback(t);
  function fallback(t){const ta=document.createElement("textarea");ta.value=t;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();
    try{document.execCommand("copy");done()}catch(e){say("تعذّر النسخ")}ta.remove()}
}
function copyCard(){copyEls([...drawer.children])}
function copyEls(els){
  const L=[],tx=el=>el.innerText.replace(/\s+/g," ").trim();
  for(const el of els){
    if(el.classList.contains("dbar")||el.classList.contains("btoc")||el.classList.contains("sfh")||el.hidden) continue;
    const tag=el.tagName;
    if(tag==="H2") L.push(tx(el));
    else if(tag==="DIV"&&el.querySelector(".chip,.src")) L.push([...el.children].map(tx).join(" · "));
    else if(tag==="DL"){const dts=el.querySelectorAll("dt");dts.forEach(dt=>L.push(`${tx(dt)}: ${tx(dt.nextElementSibling)}`))}
    else if(tag==="H4") L.push("",tx(el));
    else if(tag==="H5") L.push("— "+tx(el));
    else if(tag==="UL") [...el.querySelectorAll(":scope>li")].filter(li=>!li.classList.contains("sfh")&&!(el.classList.contains("relonly")&&!li.classList.contains("relk"))).forEach(li=>{const c=li.cloneNode(true);c.querySelectorAll(".chip").forEach(x=>x.textContent=`[${x.textContent}]`);c.querySelectorAll(".qt").forEach(x=>x.textContent=x.textContent+": ");L.push("- "+c.textContent.replace(/\s+/g," ").trim())});
    else if(tag==="ARTICLE"){const e=EX.find(x=>x.id===el.querySelector("[data-copyex]").dataset.copyex);L.push(exText(e),"")}
    else if(tx(el)) L.push(tx(el));
  }
  copyText(L.join("\n").replace(/\n{3,}/g,"\n\n").trim());
}
function exText(e){
  return [`${CATN[e.cat]}${e.sub?" — "+e.sub:""} | باب: ${e.bab} | مدارج التفقه ص ${ar(e.p)}`,`المتن: ${e.q}`,`البيان: ${e.a}`,`الكتب: ${e.bk.map(k=>BM[k].t).join("، ")}`].join("\n");
}
document.addEventListener("click",e=>{const t=e.target.closest("[data-copyex]");if(!t)return;e.stopPropagation();copyText(exText(EX.find(x=>x.id===t.dataset.copyex)))},true);
scrim.addEventListener("click",closeDrawer);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDrawer()});
const bLinkX=b=>`<span class="link" role="link" tabindex="0" data-b="${b.id}">${esc(b.t)}</span>`;
const bLink=b=>`<span class="link" role="link" tabindex="0" data-b="${b.id}">${esc(b.t)}</span>`;
const SVG_MS=`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h8.5L19 8v11c-1.6 1-3.1 1-4.6 0s-3.1-1-4.6 0-2.6.8-3.8.3z"/><path d="M14.5 3.5V8H19"/><path d="M8.6 11h7M8.6 14h7"/><path d="M8.6 8h3"/></svg>`;
const jamTxt=t=>esc(t).replace(/\[\[(.+?)\]\]/g,(m,r)=>`<span class="ref">(${r})</span>`).replace(/\{s:(\w+)\}/g,(m,i)=>SM[i]?sLink(SM[i]):m).replace(/^★\s*/,()=>`<span class="relstar" title="علاقة وثيقة أو شهرة">${SVG_STAR}</span>`);
function jamHtml(id){const J=typeof JAM!=="undefined"&&JAM[id];if(!J)return "";
  return `<h4 id="sx-jamia" class="jamh"><span class="jami">${SVG_MS}</span>الترجمة الجامعة</h4>`+J.map(sec=>{const src=/^مصادر/.test(sec.h)?" jsrc":"";return `<h5 class="jam jh${src}">${esc(sec.h)}</h5>`+sec.p.map(x=>`<p class="jam${/^★/.test(x)?" jst":""}${src}">${jamTxt(x)}</p>`).join("")}).join("")}
const dT=s=>{const t=dTxt(s),ex=s.d&&!dKind(s);return t?` <span class="dt num${ex?"":" approx"}"${ex?"":` title="تاريخ تقريبي؛ التفصيل في بطاقة العالم"`}>(${dPfx(s)}${t})</span>`:""};
const sLink=s=>`<span class="link" role="link" tabindex="0" data-s="${s.id}">${esc(s.name)}</span>${dT(s)}`;

const trLine=t=>{const ed=t.ed?(/^(أشرف|تحقيق|حققه|اعتنى|راجع|دراسة|ضبط|قدم|جمع|إعداد)/.test(t.ed)?t.ed:"بتحقيق "+t.ed):"";
  const parts=[ed,t.pub,t.edn?"الطبعة "+t.edn.replace(/^الطبعة\s*/,""):""].filter(Boolean).map(A).join("، ");
  const sh=t.src==="sh";return `<div class="trl"><span class="trk">${sh?"في الشاملة":"في تراث"}:</span> <a href="${sh?"https://shamela.ws/book/":"https://app.turath.io/book/"}${t.id}" target="_blank" rel="noopener">«${A(t.t)}»</a>${parts?` — ${parts}`:""}${t.w?`<div class="sub">${A(t.w)}</div>`:""}</div>`};
const trUrl=t=>(t.src==="sh"?"https://shamela.ws/book/":"https://app.turath.io/book/")+t.id;
const trEdn=t=>{const e=(t.edn||"").trim();if(!e)return "";return /^(الأولى|الثانية|الثالثة|الرابعة|الخامسة|السادسة|السابعة|الثامنة|التاسعة|العاشرة|الحادية|الثانية عشرة|\d|[٠-٩])/.test(e)?"الطبعة "+e:e};
const trEd=t=>(t.ed||"").replace(/^(تحقيق|حققه|بتحقيق)\s*[:：]?\s*/,"").trim();
const trRows=t=>[["دار النشر",t.pub],["الطبعة",trEdn(t)],["تحقيق",trEd(t)],["إضافات",t.w]].filter(r=>r[1]);
const prNorm=x=>x.replace(/[ً-ْ]/g,'').replace(/^مطبوع/,'طبع').replace(/^طُبع/,'طبع').replace(/[.،\s]+$/,'').trim();
const PRGEN=new Set(['طبع','طبع متداول','طبعت']);
const refKeys=s=>String(s||"").split(/[؛;]/).map(x=>x.replace(/\(.*?\)/g,"").replace(/\s+/g," ").trim()).filter(Boolean);
const dfpNew=(b,have)=>{const H=new Set(have.flatMap(refKeys));return (b.dfp||[]).filter(d=>!refKeys(d.s).some(k=>H.has(k)))};
function prDetails(b){const notes=[],gen=[],seen={};const pub=b.tr&&b.tr.pub?prNorm(b.tr.pub).split(/\s+/).slice(0,2).join(' '):'';
  for(const x of (Array.isArray(b.prn)?b.prn:[]).concat(dfpNew(b,(Array.isArray(b.prn)?b.prn:[]).map(x=>x.s)).map(d=>({n:d.t,s:d.s})))){if(b.pr&&/لم يُ?طبع/.test(x.n))continue;const n=x.n.replace(/^مطبوع[،,]\s*/,'');const k=prNorm(n);
    if(PRGEN.has(k)){gen.push(x.s);continue}
    if(pub&&pub.length>4&&k.includes(pub))continue;
    if(seen[k]!=null){notes[seen[k]].s+='، '+x.s;continue}seen[k]=notes.length;notes.push({n,s:x.s})}
  return {notes,gen}}
const prTip=b=>{if(!b.pr&&!b.np)return "";
  let lines=[];
  if(b.np&&!b.pr)lines=["لم يُطبع","بحسب «المدخل المفصل» (ط١، ١٤١٧هـ)، وقد يكون طُبع بعده."];
  else{const pd=prDetails(b);
    if(b.pr===2)lines.push("طُبع بعضه");
    pd.notes.forEach(x=>lines.push(`• ${x.n} (${pgUniq([x.s]).join("، ")})`));
    if(b.tr){const t=b.tr;lines.unshift(`«${t.t}» — ${t.src==="sh"?"في المكتبة الشاملة":"في تراث"}`,...trRows(t).map(([k,v])=>`${k}: ${v}`),"(اضغط لفتحه)");if(pd.notes.length)lines.splice(lines.length-pd.notes.length,0,"","ما ذُكر عن طباعته:")}
    else if(!pd.notes.length&&b.pr!==2)lines.push(`مطبوع${pd.gen.length?` (${pgUniq(pd.gen).join("، ")})`:""}`)}
  const t=lines.join("\n").replace(/\d+/g,ar);
  const cls=`prtip tip${b.pr===2?" part":""}${b.np&&!b.pr?" np":""}`;
  if(b.tr&&b.pr)return `<a class="${cls}" href="${trUrl(b.tr)}" target="_blank" rel="noopener" aria-label="${esc(t)}" data-tip="${esc(t)}">${SVG_BOOK}</a>`;
  return `<span class="${cls}" tabindex="0" role="img" aria-label="${esc(t)}" data-tip="${esc(t)}">${b.np&&!b.pr?"لم يُطبع":SVG_BOOK}</span>`};
const kqPages=b=>[...new Set((b.kq||[]).map(f=>(f.s.match(/ص\s*([٠-٩]+)/)||[])[1]).filter(Boolean))].sort((x,y)=>AR2N(x)-AR2N(y));
const bookSrcTips=b=>{const tip=(cls,label,t)=>`<span class="src ${cls} tip" tabindex="0" data-tip="${t}" aria-label="${label}: ${t}">${label}</span>`;const kp=kqPages(b),ku=kp.length&&turathUrl("ت. كشاف",kp[0]);const xsc=["علماء نجد","الطريقي"].map(l=>{const ps=[...new Set((b.xs||[]).filter(x=>x.src===l).map(x=>x.s.replace(l,"").trim()))];return ps.length?tip(l==="علماء نجد"?"nj":"tq13",l,`${SRCN[l]} ${pgUniq(ps).join("، ")}`):""}).join("");const kqc=has(b,"ت. كشاف")?(ku?`<a class="srclink" href="${ku}" target="_blank" rel="noopener">${tip("kq","ت. كشاف",`مقدمة تحقيق كشاف القناع (ط وزارة العدل) ص ${kp.join("، ")} — اضغط لفتحها في «تراث»`)}</a>`:tip("kq","ت. كشاف","ورد في مقدمة تحقيق كشاف القناع")):"";
  const mu=b.p&&turathUrl("مدارج",b.p);return (has(b,"مدارج")?(mu?`<a class="srclink" href="${mu}" target="_blank" rel="noopener">${tip("md","مدارج",`مدارج التفقه، ص ${ar(b.p)} — اضغط لفتحها في «تراث»`)}</a>`:tip("md","مدارج",b.p?`مدارج التفقه، ص ${ar(b.p)}`:"ورد في مدارج التفقه")):"")+(has(b,"المدخل")?tip("mk","المدخل",b.core?`المتن المخدوم رقم ${ar(b.core)} في المدخل المفصل`:"ورد في المدخل المفصل"):"")+kqc+xsc};
function xsHtml(b){if(!b.xs||!b.xs.length)return "";return ["علماء نجد","الطريقي"].map(l=>{const a=b.xs.filter(x=>x.src===l);return a.length?`<h4>من «${SRCN[l]}» <span class="num">(${ar(a.length)})</span></h4><ul class="ql">${a.map(f=>`<li>${A(f.t)}${srcRef(f.s)}</li>`).join("")}</ul>`:""}).join("")}
function kqHtml(b){if(!b.kq||!b.kq.length)return "";const g={};b.kq.forEach(f=>{(g[f.k]=g[f.k]||[]).push(f)});
  return `<h4>من مقدمة تحقيق «كشاف القناع» <span class="num">(${ar(b.kq.length)})</span></h4>`+Object.entries(g).sort((x,y)=>KQO.indexOf(x[0])-KQO.indexOf(y[0])).map(([k,arr])=>`<h5>${esc(k)}</h5><ul class="ql">${arr.map(f=>`<li>${A(f.t)}${srcRef(f.s)}</li>`).join("")}</ul>`).join("")}
const KQO=["التعريف به","نسبته","مكانته","ثناء العلماء عليه","منهج مؤلفه","مصادره","نسخه الخطية","طبعاته","شروحه وحواشيه وما بُني عليه","فوائد"];
/* الاسم بعد لام الجر: «لأبي…»، «للحافظ…»، «لابن…» */
const genN=n=>n.replace(/(^|\s)أبو(?=\s)/g,"$1أبي");
const lamN=n=>{n=genN(n);return /^ال/.test(n)?"ل"+n.slice(1):"ل"+n};
const sLinkT=(s,t)=>`<span class="link" role="link" tabindex="0" data-s="${s.id}">${t}</span>${dT(s)}`;
const defTxt=t=>esc(t).replace(/\[\[(.+?)\]\]/g,(m,r)=>`<span class="ref">(${r})</span>`).replace(/لـ\{s:(\w+)\}/g,(m,i)=>SM[i]?sLinkT(SM[i],esc(lamN(SM[i].name))):m).replace(/\{s:(\w+)\|([^}]+)\}/g,(m,i,x)=>SM[i]?sLinkT(SM[i],x):x).replace(/\{s:(\w+)\}/g,(m,i)=>SM[i]?sLink(SM[i]):m).replace(/\{b:(\w+)\}/g,(m,i)=>BM[i]?bLink(BM[i]):m);
function showBook(id){if(!FULL_OK)return cardWait(()=>showBook(id));
  const b=BM[id],au=SM[b.a],base=b.b&&BM[b.b],k=kids(id).concat(kids2(id)),sib=worksOf(b.a).filter(x=>x.id!==id);
  return showBookSec(b,au,base,k,sib);
  openDrawer(`<h2>${esc(b.t)}</h2><div class="hrow"><span class="chip ty">${esc(b.ty)}</span>${b.st?`<span class="chip st">${b.st}</span>`:""}${recChip(b.r)}</div><div class="hrow srow">${bookSrcTips(b)?`<span class="srcic" title="المصادر: اضغط أي مصدر لفتح موضعه" aria-hidden="true">${SVG_LINK}</span>`:""}${bookSrcTips(b)}${prTip(b)}</div>
  <dl><dt>المؤلف</dt><dd>${au?sLink(au):"—"}</dd>${au&&((BIO[au.id]||{}).x||{}).mz?`<dt>مذهب المؤلف</dt><dd>${A(BIO[au.id].x.mz.t)}</dd>`:""}
  ${base?`<dt>مبني على</dt><dd>${b.b2&&BM[b.b2]?(b.bj==="add"?`${bLink(base)}، ومعه زيادات ${bLink(BM[b.b2])}`:`جمعٌ بين ${bLink(BM[b.b2])} و${bLink(base)}`):bLink(base)}</dd>`:""}
  ${b.tr?trRows(b.tr).map(([k,v])=>`<dt>${k}</dt><dd>${A(v)}</dd>`).join(""):""}</dl>
  ${b.df?`<div class="note bdef">${defTxt(b.df)}</div>`:b.n?`<div class="note">${esc(b.n)}</div>`:""}
  ${bookTree(id)}
  ${k.length?`<h4>ما بُني عليه (${ar(k.length)})</h4><ul>${k.map(c=>`<li>${bLink(c)} <span class="chip ty">${esc(c.ty)}</span> — ${esc(SM[c.a]?.name||"")}${dT(SM[c.a])}</li>`).join("")}</ul>`:""}
  ${kqHtml(b)}${xsHtml(b)}
  ${(EXB[id]||[]).length?`<h4>أمثلة فقهية من مدارج (${ar(EXB[id].length)})</h4>${EXB[id].map(e=>exCard(e,id)).join("")}`:""}
  ${sib.length?`<h4>للمؤلف أيضاً (${ar(sib.length)})</h4><ul>${sib.slice(0,40).map(c=>`<li>${bLink(c)}</li>`).join("")}</ul>${sib.length>40?`<p class="hint">و${ar(sib.length-40)} أخرى في بطاقة المؤلف.</p>`:""}`:""}`,{k:"b",id});
}
/* إحالات بلا تكرار: «٥/١٣٢، ٥/١٣٢ (حاشية)» ← «٥/١٣٢ (والحاشية)» */
const pgUniq=a=>{const out=[],idx={};for(const raw of a)for(let s of String(raw).split(/[،؛]\s*/)){s=s.trim();if(!s)continue;const h=/\s*\(حاشية\)\s*$/.test(s),k=s.replace(/\s*\(حاشية\)\s*$/,"");if(k in idx){if(out[idx[k]].h!==h)out[idx[k]].both=true}else{idx[k]=out.length;out.push({k,h})}}return out.map(o=>o.k+(o.both?" (والحاشية)":o.h?" (حاشية)":""))};
const srcRef=x=>x?` <small class="ref">(${esc(x.replace(/\d+/g,ar))})</small>`:"";
const AR2N=x=>String(x).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
const dP=p=>{if(p.r&&SM[p.r])return "";const d=p.dd;if(!d)return "";const t=d.d?ar(d.d):(d.a?A(d.a):"");if(!t)return "";const u=d.b&&d.p?`https://app.turath.io/book/${d.b}?page=${d.p}`:"";return ` <span class="dt" title="${esc(d.r||"")}">(ت: ${u?`<a class="tref" href="${u}" target="_blank" rel="noopener">${t}</a>`:t})</span>`};
const pDeath=p=>{const r=p.r&&SM[p.r];if(r&&r.d)return r.d;if(p.dd&&p.dd.d)return p.dd.d;const m=AR2N(p.w||"").match(/(?:ت|توفي|وفاته|مات)\s*(?:في\s*)?(?:سنة\s*)?(\d{3,4})/);return m?+m[1]:null};
const byDeath=arr=>(arr||[]).map((p,i)=>[p,i]).sort((a,b)=>{const x=pDeath(a[0]),y=pDeath(b[0]);if(x!=null&&y!=null)return x-y||a[1]-b[1];if(x!=null)return -1;if(y!=null)return 1;return a[1]-b[1]}).map(a=>a[0]);
const relBtn=(arr,lbl)=>{const n=(arr||[]).filter(p=>p.k||p.kf).length;return n?`<button type="button" class="relf" aria-pressed="false" data-lbl="${lbl}" title="إظهار ${lbl} فقط">${SVG_STAR}<span>${lbl}</span></button>`:""};
function person(p){
  const r=p.r&&SM[p.r];
  const kt=p.k||(p.kf?"مشهور":"");
  return `<li${kt?' class="relk"':""}>${kt?`<span class="relstar" title="${esc(kt)}" aria-label="من أبرزهم: ${esc(kt)}">${SVG_STAR}</span>`:""}${r?sLink(r):esc(p.n)}${dP(p)}${r&&p.lh?` <span class="chip lh" title="الربط على الاحتمال: في المصدر «لعله»">لعله</span>`:""}${p.w?` — ${esc(p.w)}`:""}${srcRef(p.s)}${p.x?` <small class="ref">[من ترجمته هو]</small>`:""}</li>`;
}
/* الصلة المذكورة في بطاقة الطرف الآخر تظهر هنا أيضاً، مع مصدرها من ترجمته هو */
function recip(id,arr,key){const have=new Set((arr||[]).map(p=>p.r).filter(Boolean)),other=key==="st"?"t":"st",add=[];
  ((key==="st"?STU[id]:TCH[id])||new Set()).forEach(o=>{if(have.has(o)||!SM[o])return;const e=(bioOf(o)[other]||[]).find(q=>q.r===id);add.push({n:SM[o].name,r:o,x:1,...(e&&e.s?{s:e.s}:{}),...(e&&e.lh?{lh:1}:{})})});
  return add.length?(arr||[]).concat(add):arr}
const DFL={fn:"الاسم","bi.year":"سنة المولد"}; /* أسماء حقول قديمة في «اختلاف الروايات» */
function bioHtml(id){
  const b=bioOf(id); if(!Object.keys(b).length) return "";
  const sec=(t,arr,f)=>arr&&arr.length?`<h4>${t} (${ar(arr.length)})</h4><ul>${arr.map(f).join("")}</ul>`:"";
  const linkedFirst=arr=>(arr||[]).slice().sort((x,y)=>(!!y.r)-(!!x.r));
  return `${b.fn?`<dl><dt>الاسم في الترجمة</dt><dd>${esc(b.fn)}</dd>${b.f&&b.f.length?`<dt>مواضع الترجمة</dt><dd>${fpHtml(b.f,b)}</dd>`:""}</dl>`:""}
  ${sec("شيوخه",byDeath(recip(id,b.t,"t")),person).replace("</h4>",relBtn(b.t,"أبرز الشيوخ")+"</h4>")}
  ${sec("تلاميذه",byDeath(recip(id,b.st,"st")),person).replace("</h4>",relBtn(b.st,"أبرز التلاميذ")+"</h4>")}
  ${sec("الكتب التي درسها",b.sd,x=>`<li><b>${esc(x.b)}</b>${x.h?` — ${esc(x.h)}`:""}${x.w?` على ${esc(x.w)}`:""}${srcRef(x.s)}</li>`)}
  ${sec("الكتب التي درّسها",b.tg,x=>`<li><b>${esc(x.b)}</b>${x.w?` — ${esc(x.w)}`:""}${srcRef(x.s)}</li>`)}
  ${sec("المناصب والوظائف",b.po,x=>`<li>${esc(x.t)}${srcRef(x.s)}</li>`)}
  ${b.nt?`<p class="hint">${esc(b.nt)}</p>`:""}`;
}

const worksHtml=w=>`<h4 id="sx-works">كتبه في الموسوعة (${ar(w.length)})</h4>${w.length?`<ul>${w.map(c=>`<li>${bLink(c)} <span class="chip ty">${esc(c.ty)}</span></li>`).join("")}</ul>`:`<p class="hint">ذُكر دون مؤلَّف مفهرس.</p>`}`;
const A=x=>esc(String(x??"")).replace(/\d+/g,ar);
const qli=x=>`<li class="q">${x.t?`<span class="qt">${A(x.t)}</span>`:""}${A(x.q)}${x.by?` <span class="by">— ${A(x.by)}</span>`:""}${srcRef(x.s||x.src)}</li>`;
function placeStr(o){if(!o)return"";if(o.place&&/←|؛|ثم/.test(o.place_norm||""))return o.place;return o.place_norm||o.place||""}
function bioXHtml(id,w){
  const b=bioOf(id),x=b.x,secs=[];
  const sec=(key,t,arr,f,cls="")=>{if(!arr||!arr.length)return"";secs.push([key,t]);return `<h4 id="sx-${key}">${t} <span class="num">(${ar(arr.length)})</span></h4><ul class="${cls}">${arr.map(f).join("")}</ul>`};
  const linkedFirst=arr=>(arr||[]).slice().sort((p,q)=>(!!q.r)-(!!p.r));
  const who=(p)=>{const r=p.r&&SM[p.r];return (r?sLink(r):A(p.n||p.name)+dP(p))+(r&&p.lh?` <span class="chip lh" title="الربط على الاحتمال: في المصدر «لعله»">لعله</span>`:"")};
  const bi=x.bi||{},up=x.up||{},de=x.de||{},DBP=dabtOf(id);
  secs.push(["basic","البيانات الأساسية"]);
  let h=`<h4 id="sx-basic">البيانات الأساسية</h4><dl>
   ${b.fn?`<dt>الاسم</dt><dd>${A(b.fn)}</dd>`:""}${dabtNameRow(DBP)}${x.kn?`<dt>الكنية واللقب</dt><dd>${A(x.kn)}</dd>`:""}${x.mz?`<dt>المذهب</dt><dd>${A(x.mz.t)}${srcRef(x.mz.s)}</dd>`:""}
   ${bi.year||bi.place||bi.place_norm?`<dt>المولد</dt><dd>${bi.year?`<b class="num">${A(bi.year)}هـ</b>`:""}${bi.month_day?`، ${A(bi.month_day)}`:""}${placeStr(bi)?` — ${A(placeStr(bi))}`:""}${srcRef(bi.src)}${dabtPlace(DBP,"bi")}${bi.note?`<div class="sub">${A(bi.note)}</div>`:""}</dd>`:""}
   ${up.place||up.place_norm?`<dt>النشأة</dt><dd>${up.place&&up.place_norm&&(up.place.startsWith(up.place_norm)||/←|؛|ثم/.test(up.place_norm))?A(up.place):A(up.place_norm||up.place)+(up.place&&up.place_norm&&up.place!==up.place_norm?` <span class="sub-i">(${A(up.place)})</span>`:"")}${srcRef(up.src)}${dabtPlace(DBP,"up")}${up.detail?`<div class="sub">${A(up.detail)}</div>`:""}${up.quran?`<div class="sub"><b>القرآن:</b> ${A(up.quran)}</div>`:""}</dd>`:""}
   ${de.year||de.place||de.place_norm?`<dt>الوفاة</dt><dd>${de.year?`<b class="num">${A(de.year)}هـ</b>`:""}${de.month_day?`، ${A(de.month_day)}`:""}${placeStr(de)?` — ${A(placeStr(de))}`:""}${srcRef(de.src)}${dabtPlace(DBP,"de")}${de.burial?`<div class="sub">الدفن: ${A(de.burial)}</div>`:""}</dd>`:""}
   ${b.f&&b.f.length?`<dt>مواضع الترجمة</dt><dd>${fpHtml(b.f,b)}</dd>`:""}</dl>`;
  if(typeof mkSchSec==="function")mkSchSec(id).forEach(([k,t,hh])=>{secs.push([k,t]);h+=`<h4 id="sx-${k}">${t}</h4>${hh}`});
  h+=sec("fam","الأسرة",(x.fam||[]).slice().sort((p,q)=>q.sc-p.sc),f=>`<li><span class="chip ty">${A(f.rel||"")}</span> ${who(f)}${f.sc?` <span class="chip st">من أهل العلم</span>`:""}${f.nt?`<div class="sub">${A(f.nt)}</div>`:""}${srcRef(f.s)}</li>`);
  h+=sec("kh","صفاته الخُلقية",x.kh,qli,"ql");
  h+=sec("kl","صفاته الخِلقية",x.kl,qli,"ql");
  h+=sec("so","علاقاته الاجتماعية",x.so,qli,"ql");
  h+=sec("ib","عبادته وزهده",x.ib,qli,"ql");
  h+=sec("t","شيوخه",byDeath(recip(id,b.t,"t")),person).replace("</h4>",relBtn(b.t,"أبرز الشيوخ")+"</h4>");
  h+=sec("st","تلامذته",byDeath(recip(id,b.st,"st")),person).replace("</h4>",relBtn(b.st,"أبرز التلاميذ")+"</h4>");
  if(w.length){secs.push(["works","كتبه"]);h+=worksHtml(w)}
  else if(x.wk&&x.wk.length){secs.push(["works","كتبه"]);h+=`<h4 id="sx-works">كتبه <span class="num">(${ar(x.wk.length)})</span></h4><ul>${x.wk.map(k=>`<li>«${A(k.title)}»${k.src?` <span class="ref">(${A(k.src)})</span>`:""}</li>`).join("")}</ul><p class="hint">لم تُضف إلى الفهرس بعد.</p>`}
  h+=sec("mem","الكتب التي حفظها",x.mem,m=>`<li><b>${A(m.book)}</b>${m.when?` — ${A(m.when)}`:""}${srcRef(m.src)}</li>`);
  h+=sec("sd","الكتب التي درسها وشيوخه فيها",x.sd,s=>`<li><b>${A(s.book)}</b>${(s.teachers||[]).length?`<div class="sub">${s.teachers.map(t=>`${who(t)}${t.how?` <span class="sub-i">(${A(t.how)})</span>`:""}`).join("، ")}</div>`:""}${s.note?`<div class="sub">${A(s.note)}</div>`:""}${srcRef(s.src)}</li>`);
  h+=sec("tg","الكتب التي درّسها",b.tg,t=>`<li><b>${A(t.b)}</b>${t.w?` — ${A(t.w)}`:""}${srcRef(t.s)}</li>`);
  h+=sec("po","المناصب والوظائف",b.po,p=>p.q?qli(p):`<li>${A(p.t)}${srcRef(p.s)}</li>`,b.po&&b.po.some(p=>p.q)?"ql":"");
  h+=sec("jr","رحلاته",x.jr,j=>`<li><b>${A(j.to)}</b>${j.when?` — ${A(j.when)}`:""}${j.purpose?` — ${A(j.purpose)}`:""}${j.with?` <span class="sub-i">(مع ${A(j.with)})</span>`:""}${srcRef(j.src)}</li>`);
  if(x.mi&&x.mi.length){const g={};x.mi.forEach(m=>(g[m.topic||"أخرى"]=g[m.topic||"أخرى"]||[]).push(m));
    secs.push(["mi","جوانب متنوعة"]);
    h+=`<h4 id="sx-mi">جوانب متنوعة من سيرته <span class="num">(${ar(x.mi.length)})</span></h4>`+Object.entries(g).map(([t,arr])=>`<h5>${A(t)}</h5><ul class="ql">${arr.map(qli).join("")}</ul>`).join("")}
  h+=sec("df","اختلاف الروايات والمصادر",(x.df||[]).filter(d=>SHOW_DDIFF||!/وفا/.test(d.field||"")),d=>`<li>${d.field?`<b>${A(DFL[d.field]||d.field)}:</b> `:""}${A(d.here||"")}${d.here&&d.note?" — ":""}${A(d.note||"")}</li>`);
  if(x.cov) h+=`<h4 id="sx-cov">عن هذه الترجمة</h4><p class="cov">${A(x.cov)}</p>`,secs.push(["cov","عن هذه الترجمة"]);
  const toc=`<nav class="btoc" aria-label="أقسام الترجمة">${secs.map(([k,t])=>`<button type="button" data-jump="sx-${k}">${t}</button>`).join("")}</nav>`;
  return toc+h;
}
document.addEventListener("click",e=>{const j=e.target.closest("[data-jump]");if(!j)return;const el=document.getElementById(j.dataset.jump);if(el){drawer.scrollTo({top:el.offsetTop-60,behavior:"smooth"})}});

/* scholar sources: chips with hover references + agreed death year */
const SHOW_DDIFF=false; /* قاعدة الوفيات: لا يُذكر الخلاف في سنة الوفاة إلا بطلب المستخدم */
const SRCN={"علماء نجد":"علماء نجد خلال ثمانية قرون","الطريقي":"الحنابلة خلال ثلاثة عشر قرناً","ت. كشاف":"مقدمة تحقيق كشاف القناع (ط وزارة العدل)","طبقات":"طبقات الحنابلة","الذيل":"ذيل طبقات الحنابلة","السحب":"السحب الوابلة","المدخل":"المدخل المفصل","الأعلام":"الأعلام للزركلي"};
const sPos=(s,src)=>{if(src==="ت. كشاف"&&(BIO[s.id]||{}).kqp)return BIO[s.id].kqp.map(ar);const out=[];((BIO[s.id]||{}).f||[]).forEach(f=>{if(f.s===src&&f.p)out.push(`${f.v?ar(f.v)+"/":""}${ar(f.p)}`)});if(src==="الأعلام"&&s.al&&s.al.p)out.push(`${ar(s.al.v)}/${ar(s.al.p)}`);return [...new Set(out)]};
const SF_ALL=["مدارج","المدخل","طبقات","الذيل","السحب","الأعلام","ت. كشاف","علماء نجد","الطريقي"];
const schSrcTips=s=>{const tip=(cls,label,t,k)=>`<button type="button" class="src ${cls} tip schf" data-f="${k}" aria-pressed="false" data-tip="${t} — اضغط لحصر البطاقة في هذا المصدر" aria-label="${label}: ${t}. اضغط لحصر البطاقة في هذا المصدر">${label}</button>`;let h="";
  if(has(s,"مدارج")){const p=sPos(s,"مدارج"),tp=((BIO[s.id]||{}).mtop||[]);h+=tip("md","مدارج",p.length>MD_MAX?`مدارج التفقه: ${ar(p.length)} موضعاً (ص ${p[0]}–${p[p.length-1]})${tp.length?`، أكثرها مادة: ص ${tp.map(mdPg).join("، ")}`:""}`:p.length?`مدارج التفقه ص ${p.join("، ")}`:"ورد في مدارج التفقه","مدارج")}
  if(has(s,"المدخل")){const p=sPos(s,"المدخل");h+=tip("mk","المدخل",p.length?`المدخل المفصل ${p.join("، ")}`:"ورد في المدخل المفصل","المدخل")}
  [["طبقات","طبقات","tq"],["الذيل","ذيل","dh"],["السحب","السحب","sh"],["الأعلام","الأعلام","al"],["ت. كشاف","ت. كشاف","kq"],["علماء نجد","علماء نجد","nj"],["الطريقي","الطريقي","tq13"]].forEach(([k,l,c])=>{const p=sPos(s,k);if(p.length)h+=tip(c,l,`${SRCN[k]} ${k==="ت. كشاف"?"ص ":""}${p.join("، ")}`,k)});
  return h};
let SCHF=null;
const MD_MAX=5;
const mdPg=g=>g[0]===g[1]?ar(g[0]):`${ar(g[0])}–${ar(g[1])}`;
function mdSummary(md,b){const ps=md.map(f=>+f.p).sort((x,y)=>x-y);const top=(b&&b.mtop)||[];
  return `<span class="fp" data-src="مدارج">مدارج التفقه: ورد في ${ar(ps.length)} موضعاً (ص ${ar(ps[0])}–${ar(ps[ps.length-1])})${top.length?`، أكثرها مادة: ${top.map(g=>A(`مدارج ص ${mdPg(g)}`)).join("، ")}`:""}</span><details class="mdall"><summary>كل المواضع</summary>${ps.map(p=>`<span class="fp" data-src="مدارج">${A("مدارج ص "+ar(p))}</span>`).join("")}</details>`}
const fpHtml=(arr,b)=>{const md=arr.filter(f=>f.s==="مدارج"&&f.p);if(md.length<=MD_MAX)return fpHtml0(arr);return fpHtml0(arr.filter(f=>!(f.s==="مدارج"&&f.p)))+mdSummary(md,b)};
const fpHtml0=arr=>arr.map(f=>{const k=SF_ALL.find(z=>String(f.s||"").includes(z))||"";return `<span class="fp" data-src="${k}">${A(`${f.s} ${f.s==="ت. كشاف"||f.s==="مدارج"?"ص ":""}${f.v?f.v+"/":""}${f.p||""}${f.pe?"–"+f.pe:""}`)}</span>`}).join("");
function srcOfEl(el){
  if(el.dataset&&el.dataset.src)return [el.dataset.src];
  const fp=[...el.querySelectorAll(".fp:not(.sfh)")];if(fp.length)return fp.map(x=>x.dataset.src);
  const t=[...el.querySelectorAll(".ref")].map(r=>r.textContent);
  return SF_ALL.filter(k=>t.some(x=>x.includes(k)));
}
function applySchFilter(){
  const d=drawer,f=SCHF,kids=[...d.children];
  d.querySelectorAll(".sfh").forEach(e=>e.classList.remove("sfh"));
  d.querySelectorAll(".schf").forEach(b=>{const on=f===b.dataset.f;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false")});
  const bar=d.querySelector("#sfbar"),emp=d.querySelector("#sfempty");
  d.querySelectorAll("h4[data-orig]").forEach(h=>{h.innerHTML=h.dataset.orig});
  if(bar){bar.hidden=!f;if(f)bar.querySelector("b").textContent=f==="الذيل"?"ذيل طبقات الحنابلة":(SRCN[f]||(f==="مدارج"?"مدارج التفقه":f))}
  if(emp)emp.hidden=true;
  d.querySelectorAll(".btoc button").forEach(b=>{b.hidden=false});
  if(!f)return;
  const hide=e=>e.classList.add("sfh");
  d.querySelectorAll(".fp").forEach(p=>{if(p.dataset.src!==f)hide(p)});
  d.querySelectorAll("dl dd").forEach(dd=>{if(!srcOfEl(dd).includes(f)){hide(dd);const t=dd.previousElementSibling;if(t&&t.tagName==="DT")hide(t)}});
  d.querySelectorAll("li").forEach(li=>{if(li.closest(".dbar"))return;if(!srcOfEl(li).includes(f))hide(li)});
  d.querySelectorAll("p.jam").forEach(p=>{if(!srcOfEl(p).includes(f))hide(p)});
  d.querySelectorAll("h5.jh").forEach(h=>{let n=h.nextElementSibling,any=false;while(n&&n.tagName==="P"){if(!n.classList.contains("sfh"))any=true;n=n.nextElementSibling}if(!any)hide(h)});
  d.querySelectorAll(".note,p.hint,.cov").forEach(e=>{if(!e.closest("#sfbar")&&e.id!=="sfempty")hide(e)});
  let any=false;
  const live=e=>!e.classList.contains("sfh");
  kids.forEach((k,i)=>{
    if(k.tagName==="DL"&&!k.querySelector("dd:not(.sfh)"))hide(k);
    if(k.tagName==="UL"&&!k.querySelector("li:not(.sfh)"))hide(k);
  });
  kids.forEach((k,i)=>{
    if(k.tagName==="H5"){const n=k.nextElementSibling;if(!n||!live(n))hide(k)}
    if(k.tagName==="H4"){
      let j=i+1,n=0,vis=false;
      while(j<kids.length&&kids[j].tagName!=="H4"&&!(kids[j].id==="sfempty")){const e=kids[j];if(live(e)&&(e.tagName==="UL"||e.tagName==="DL")){vis=true;n+=e.querySelectorAll("li:not(.sfh),dd:not(.sfh)").length}j++}
      if(!vis)hide(k);else{any=true;if(/\(/.test(k.innerHTML)&&k.tagName==="H4"&&k.querySelector(".num,*")||/\(/.test(k.textContent)){k.dataset.orig=k.dataset.orig||k.innerHTML;if(k.id!=="sx-basic")k.innerHTML=k.innerHTML.replace(/\([٠-٩0-9]+\)/,`(${ar(n)})`)}}
    }
  });
  if(d.querySelector("dl:not(.adl):not(.sfh)"))any=true;
  d.querySelectorAll(".btoc button").forEach(b=>{const t=document.getElementById(b.dataset.jump);if(t&&t.classList.contains("sfh"))b.hidden=true});
  if(emp&&!any)emp.hidden=false;
  d.scrollTo({top:0});
}
document.addEventListener("click",e=>{const b=e.target.closest(".schf,#sfreset");if(!b||!CUR||CUR.k!=="s")return;e.stopPropagation();SCHF=b.id==="sfreset"||SCHF===b.dataset.f?null:b.dataset.f;applySchFilter()},true);
const yNum=x=>{if(x==null)return null;const m=String(x).match(/^\s*(\d{3,4})/);return m?+m[1]:null};
const deathYears=s=>{const ys=[];if(s.d)ys.push(["dsrc",s.d]);const a=s.al&&s.al.dy!=null?s.al.dy:yNum(s.vf&&s.vf.a);if(a)ys.push(["الأعلام",a]);const sh=yNum(s.vf&&s.vf.s);if(sh)ys.push(["السحب",sh]);return ys};
const deathAgree=s=>s.d&&deathYears(s).every(([,y])=>y===s.d);
const deathRefs=s=>{if(s.dref)return [s.dref];const r=[];const src=s.dsrc||"المدخل";const p=sPos(s,src==="مدارج"?"__":src);r.push(src==="مدارج"?"مدارج":`${src} ${p[0]||""}`.trim());
  deathYears(s).forEach(([k,y])=>{if(k!=="dsrc"&&y===s.d){const q=sPos(s,k);r.push(`${k} ${q[0]||""}`.trim())}});return r};
const deathCell=s=>{if(!s.d)return approxD(s)?approxD(s)+(s.dref?srcRef(s.dref):" (تقريبي)"):"غير محددة";
  return `${dqual(s)}${srcRef(deathRefs(s).join("، "))}`};
/* صيغة المصدر مع السنة: «نحو/بعد/كان حياً…» أو قولان؛ وما سواه من ملاحظات داخلية لا يظهر */
function dqual(s){const y=`${ar(s.d)}هـ`,n=(s.dnote||"").trim().replace(/\d+/g,ar);if(!n)return y;
  if(/^تقريب[اًا]*$/.test(n))return y+" تقريباً";
  if(n.startsWith(ar(s.d))||/^(نحو|بعد|قبل|كان حي|في حدود|في عشر|بضع|لعل|بقي|ما بين|قريب)/.test(n))return n.split(/؛|، ورد| \(حاشية/)[0].trim();
  return y}
const deathDiff=s=>{if(s.nodf||!SHOW_DDIFF)return "";if(!s.d||deathAgree(s))return s.vf&&s.vf.n&&!deathAgree(s)?`<dt>تنبيه</dt><dd>${esc(s.vf.n.replace(/\d+/g,ar))}</dd>`:"";
  const rows=deathYears(s).filter(([k,y])=>k!=="dsrc"&&y!==s.d).map(([k,y])=>`في «${SRCN[k]}» ${ar(y)}هـ`);
  const raw=[s.vf&&s.vf.s&&!yNum(s.vf.s)?`السحب الوابلة: ${s.vf.s}`:""].filter(Boolean);
  const all=rows.concat(raw.map(x=>esc(x.replace(/\d+/g,ar))));return all.length?`<dt>اختلاف المصادر</dt><dd>${all.join("؛ ")}</dd>`:""};
/* ضبط الأعلام والبلدان (dabt.js): الضبط المنقول بنصه ومصدره لكلمات اسم العالم وبلدانه */
const DBDI=/[\u064B-\u0652\u0640\u0670]/g;
function dabtPick(L,id){if(!L)return null;return L.find(e=>e.o&&e.o.includes(id))||L.find(e=>!e.o&&!(e.x&&e.x.includes(id)))||null}
function dabtOf(id){if(typeof DABT==="undefined")return {n:{},p:[]};const s=SM[id],b=bioOf(id),x=b.x||{},n={},p=[],seen=new Set();
  ((s.name||"")+" "+(b.fn||"")).replace(DBDI,"").split(/[^\u0621-\u064A]+/).forEach(w=>{if(!w||n[w])return;const e=dabtPick(DABT.n[w],id);if(e)n[w]=e});
  ["bi","de","up"].forEach(k=>{let q=x[k]&&x[k].place_norm;(Array.isArray(q)?q:[q]).forEach(w=>{if(!w||seen.has(w))return;seen.add(w);const e=dabtPick(DABT.p[w.replace(DBDI,"")],id);if(e)p.push([w,e,k])})});
  return {n,p}}
const dabtName=(t,d)=>esc(t).replace(/[\u0621-\u064A\u064B-\u0652\u0640\u0670]+/g,w=>{const e=d.n[w.replace(DBDI,"")];return e?e.v:w});
const dbV=v=>esc(v.replace(/\s*\(.*?\)\s*$/,""));const dabtOne=e=>`<b class="dbv">${dbV(e.v)}</b>: ${esc(e.h)}${e.s?` <span class="ref">(${e.s.u?`<a href="${e.s.u}" target="_blank" rel="noopener">${esc(e.s.t)}</a>`:esc(e.s.t)})</span>`:""}`;
const dabtAlts=e=>(e.a||[]).map(a=>`<div class="sub">وفيه أيضاً: ${dabtOne(a)}</div>`).join("");
function dabtList(d){const rows=Object.values(d.n);if(!rows.length)return "";
  return `<div class="dabt">${rows.map(e=>`<div class="dbi">${dabtOne(e)}${dabtAlts(e)}</div>`).join("")}</div>`}
function dabtHtml(d){const l=dabtList(d);return l?`<div class="dabt dbtop"><span class="dbl">ضبط الاسم</span>${l}</div>`:""}
function dabtNameRow(d){const l=dabtList(d);return l?`<dt>ضبط الاسم</dt><dd>${l}</dd>`:""}
function dabtPlace(d,k){const r=d.p.filter(x=>x[2]===k);if(!r.length)return "";
  return `<div class="dabt dbp">${r.map(([w,e])=>`<div class="dbi">ضبطها: ${dabtOne(e)}${dabtAlts(e)}</div>`).join("")}</div>`}
function showSch(id){if(!FULL_OK)return cardWait(()=>showSch(id));
  const s=SM[id],w=worksOf(id),DB=dabtOf(id);SCHF=null;
  openDrawer(`<h2>${dabtName(s.name,DB)}${dT(s)}${jamHtml(id)?`<button type="button" class="jamb" title="الترجمة الجامعة" aria-label="انتقل إلى الترجمة الجامعة">${SVG_MS}</button>`:""}</h2>${bioOf(id).x?"":dabtHtml(DB)}<div class="hrow"><span class="chip tb${tb(s)}">${TBN[tb(s)]}</span>${s.c?`<span class="chip ty">معاصر</span>`:""}</div><div class="hrow srow">${schSrcTips(s)?`<span class="srcic" title="المصادر: اضغط أي مصدر لحصر البطاقة فيما نُقل عنه" aria-hidden="true">${SVG_FILTER}</span>`:""}${schSrcTips(s)}</div>
  <div id="sfbar" class="sfbar" hidden>المعروض: ما نُقل عن «<b></b>» فقط <button type="button" id="sfreset" class="sfreset">إظهار كل المصادر</button></div>
  <p id="sfempty" class="hint" hidden>لا معلومات في هذه البطاقة منسوبة إلى هذا المصدر سوى ورود اسم العالم فيه.</p>
  <dl><dt>الوفاة</dt><dd class="num">${deathCell(s)}</dd>
  ${s.dnote&&!s.d?`<dt>${s.d?"ملاحظة":"تنبيه"}</dt><dd class="warn">${s.d?"":"سنة الوفاة غير مؤكدة: "}${esc(s.dnote.replace(/\d+/g,ar))}</dd>`:""}
  ${deathDiff(s)}${s.vf&&s.vf.m&&!sPos(s,"السحب").length?`<dt>السحب الوابلة</dt><dd data-src="السحب">${esc(("لم يُترجم فيه، لكن ورد ذكره: "+s.vf.m).replace(/\d+/g,ar))}</dd>`:""}</dl>
  ${s.note?`<div class="note">${esc(s.note)}</div>`:""}
  ${bioOf(id).x?bioXHtml(id,w):bioHtml(id)+worksHtml(w)}${jamHtml(id)}`,{k:"s",id});
}
document.addEventListener("click",e=>{
  const j=e.target.closest(".jamb");if(j){const h=drawer.querySelector("#sx-jamia");if(h)h.scrollIntoView({behavior:"smooth",block:"start"});return}
  const t=e.target.closest("[data-b],[data-s]");if(!t)return;
  if(t.closest("summary")) return;
  const hl=t.dataset.s&&t.closest("#ix-body [data-hl]");
  t.dataset.b?showBook(t.dataset.b):showSch(t.dataset.s);
  if(hl)setTimeout(()=>cardHL(hl.dataset.hl),80);
});
/* الانتقال من الفهرس إلى الموضع نفسه في البطاقة وإبرازه */
function cardHL(txt){const T=norm(String(txt||"")).replace(/[«»"()\[\]،؛.:]/g," ").replace(/\s+/g," ").trim();if(T.length<4)return;
  const keys=[T.slice(0,40),T.slice(0,22),T.split(" ").slice(0,3).join(" ")].filter((k,i,a)=>k.length>=4&&a.indexOf(k)===i);
  const blocks=[...drawer.querySelectorAll("li,p,dd,td,blockquote")].filter(b=>!b.querySelector("li,p,dd,td,blockquote"));
  const clean=b=>norm(b.textContent).replace(/[«»"()\[\]،؛.:]/g," ").replace(/\s+/g," ");
  let hit=null;for(const k of keys){hit=blocks.find(b=>clean(b).includes(k));if(hit)break}
  if(!hit)return;let d=hit.closest("details");while(d){d.open=true;d=d.parentElement&&d.parentElement.closest("details")}
  hit.classList.remove("hlx");void hit.offsetWidth;hit.classList.add("hlx");hit.scrollIntoView({behavior:"smooth",block:"center"});
  setTimeout(()=>hit.classList.remove("hlx"),4200)}
/* روابط الأسماء نصوص عادية (span) لتنكسر مع السطر؛ Enter/Space تفتحها كالأزرار */
document.addEventListener("keydown",e=>{if(e.key!=="Enter"&&e.key!==" ")return;const t=e.target.closest&&e.target.closest('span.link[role="link"]');if(!t)return;e.preventDefault();t.click()});

/* ===== نسخ البيانات ===== */
const toast=document.getElementById("toast");
function say(m){toast.textContent=m;toast.hidden=false;clearTimeout(say.t);say.t=setTimeout(()=>toast.hidden=true,2200)}
document.getElementById("copy-json").addEventListener("click",()=>toastWait(()=>{
  const data=JSON.stringify({sources:["مدارج تفقه الحنبلي — القعيمي، ط2 1437هـ","المدخل المفصل إلى فقه الإمام أحمد — بكر أبو زيد، ط1 1417هـ"],
    tabaqat:{"المتقدمون":"241-403","المتوسطون":"403-884","المتأخرون":"885-"},
    scholars:DATA.S.map(s=>({id:s.id,name:s.name,death_ah:s.d??null,death_source:s.dsrc??null,death_note:s.dnote||null,verified:s.vf?{sahb:s.vf.s||null,sahb_mention:s.vf.m||null,alam:s.vf.a||null,note:s.vf.n||null}:null,alam_entry:s.al?{vol:s.al.v,page:s.al.p,death_ah:s.al.dy}:null,tabaqa:TBN[tb(s)],contemporary:!!s.c,sources:s.src,note:s.note||null,biography:BIO[s.id]?{full_name:BIO[s.id].fn||null,found_in:(BIO[s.id].f||[]).map(f=>({source:f.s,vol:f.v||null,page:f.p||null})),teachers:(BIO[s.id].t||[]).map(t=>({name:t.n,scholar_id:t.r||null,what:t.w||null,src:t.s||null})),students:(BIO[s.id].st||[]).map(t=>({name:t.n,scholar_id:t.r||null,what:t.w||null,src:t.s||null})),books_studied:(BIO[s.id].sd||[]).map(x=>({book:x.b,with:x.w||null,how:x.h||null,src:x.s||null})),books_taught:(BIO[s.id].tg||[]).map(x=>({book:x.b,where:x.w||null,src:x.s||null})),posts:(BIO[s.id].po||[]).map(x=>({title:x.t,src:x.s||null})),note:BIO[s.id].nt||null}:null})),
    books:B.map(b=>({id:b.id,title:b.t,author_id:b.a,type:b.ty,based_on:b.b||null,core_matn_no:b.core||null,madarij_stage:b.st||null,madarij_page:b.p||null,printed:!!b.pr,example_ids:(EXB[b.id]||[]).map(e=>e.id),recommendation:b.r||0,sources:b.src,note:b.n||null})),
    examples:EX.map(e=>({id:e.id,category:CATN[e.cat],subcategory:e.sub||null,bab:e.bab,matn:e.q,bayan:e.a,book_ids:e.bk,madarij_stage:e.st,madarij_page:e.p}))},null,2);
  navigator.clipboard.writeText(data).then(()=>say("نُسخت البيانات")).catch(()=>{
    openDrawer(`<h2>بيانات الفهرس</h2><p class="hint">تعذّر النسخ التلقائي؛ حدّد النص وانسخه يدوياً.</p><textarea id="json-out" style="width:100%;height:60vh;font:12px monospace;direction:ltr" readonly>${esc(data)}</textarea>`);
    document.getElementById("json-out").select();
  });
}));

/* ===== مساعدة ===== */
const aboutEl=$("about");
let ABTAB=(()=>{try{return localStorage.getItem("madarij-abtab")||"start"}catch(e){return "start"}})();
function aboutHtml(){
  const cnt=f=>ar(B.filter(f).length);
  let FN=0;
  const fig=(k,cap)=>{const src=(typeof HIMG!=="undefined"&&HIMG[k])?"data:image/webp;base64,"+HIMG[k]:"";if(!src)return "";FN++;
    return `<figure class="abfig"><button type="button" class="abzoom" data-zoom="${k}" aria-label="تكبير الصورة: ${esc(cap)}"><img src="${src}" alt="${esc(cap)}" loading="lazy" decoding="async"></button><figcaption><b>شكل ${ar(FN)}:</b> ${cap}</figcaption></figure>`};
  const btn=(svg,l)=>`<span class="abtn" aria-label="${l}">${svg}</span>`;
  const steps=a=>`<ol class="absteps">${a.map(([t,d])=>`<li><b>${t}</b><span>${d}</span></li>`).join("")}</ol>`;
  const tip=t=>`<p class="abtip"><b>فائدة:</b> ${t}</p>`;
  const stageRows=STAGES.map(s=>{const bs=B.filter(b=>b.st===s).sort((a,b)=>(a.p||0)-(b.p||0));return `<tr><td>${s}</td><td class="num">${ar(bs.length)}</td><td>${bs.slice(0,3).map(b=>esc(b.t)).join("، ")}${bs.length>3?"…":""}</td></tr>`}).join("");
  const TYD=[["متن","نص مختصر محرر يُحفظ ويُشرح، وعليه يُبنى غيره."],["شرح","كتاب يبيّن متناً: يحل ألفاظه ويذكر أدلته وقيوده."],["حاشية","تعليقات على شرح أو متن، تضبط عبارته وتستدرك عليه."],["مختصر","اختصار لكتاب أكبر منه."],["نظم","صياغة متن أو مسائله شعراً ليسهل حفظه."],["تصحيح","كتاب يبيّن الصحيح من المذهب فيما اختُلف فيه."],["تخريج","تخريج أحاديث كتاب وبيان مواضعها ودرجتها."],["زوائد","ما زاده كتاب على كتاب آخر من المسائل."],["غريب","شرح الألفاظ الغريبة في كتاب."],["جمع","كتاب يجمع بين كتابين أو أكثر."],["تكملة","إتمام لكتاب لم يكمله مؤلفه."]].filter(([t])=>B.some(b=>b.ty===t));
  const nRoots=(typeof TG_ROOTS!=="undefined"?TG_ROOTS.length:0);

  const T=[];
  /* ١ البداية */
  T.push(["start","البداية",`
  <h3 id="ab-what">ما موسوعة الحنابلة؟</h3>
  <p>«موسوعة الحنابلة» قاعدة موحّدة لكتب المذهب الحنبلي وعلمائه. يربط كل كتاب بمؤلفه وبأصله وبما بُني عليه، ويربط كل عالم بأسرته وشيوخه وتلاميذه وكتبه، مع أمثلة فقهية من «مدارج تفقه الحنبلي». وُضع لطالب الفقه الحنبلي الذي يريد أن يعرف ماذا يقرأ، ومن ألّفه، ومتى، وأين يقع من سلسلة المتون وشروحها.</p>
  <div class="anums">${[[B.length,"كتاباً"],[B.filter(b=>b.b).length,"خدمة على متن"],[nRoots,"شجرة متن"],[DATA.S.length,"عالماً"],[typeof JAM!=="undefined"?Object.keys(JAM).length:JAM_N,"ترجمة جامعة"],[EDGES.size,"صلة شيخ وتلميذ"],[EX.length,"مثالاً فقهياً"]].map(([n,l])=>`<div><b class="num">${ar(n)}</b><span>${l}</span></div>`).join("")}</div>
  <h3 id="ab-parts">أجزاء الصفحة</h3>
  ${fig("home","الصفحة الرئيسية: الشريط العلوي بأبوابه، ثم بطاقات الأرقام، ثم البحث والتصفية، ثم القائمة.")}
  <dl class="adl">
   <dt>الشريط العلوي</dt><dd>اسم الموسوعة، وأبوابها الأربعة وبجانب كل باب عدد ما فيه، وفي طرفه ثلاث أيقونات: الإعدادات، والطباعة، والمساعدة. ويبقى ظاهراً أثناء التمرير.</dd>
   <dt>بطاقات الأرقام</dt><dd>أعداد مجملة لما في الباب. والضغط على بطاقة يحصر القائمة فيها (كل المتون، أو الشروح، أو المتقدمون…)، والضغط ثانية يلغي الحصر.</dd>
   <dt>البحث والتصفية</dt><dd>مربع بحث خاص بكل باب، وقوائم تصفية، و«تصفية أكثر» لما زاد عليها. وما فُعّل من التصفية يظهر في شريط تحتها، ولكل منه زر حذف.</dd>
   <dt>القائمة</dt><dd>النتائج، والضغط على أي عنوان أو اسم يفتح بطاقته بملء الشاشة.</dd>
  </dl>
  <h3 id="ab-tabs">أبواب الفهرس</h3>
  <dl class="adl">
   <dt>الكتب</dt><dd>كل الكتب، مع تصفيتها بالفن والشكل ومرحلة «مدارج» وقرن المؤلف وطبقته، وبالموصى به والمطبوع.</dd>
   <dt>شجرة المتون</dt><dd>المتون الأصول وما بُني على كل منها من شروح وحواشٍ ومختصرات ونظم، جيلاً بعد جيل، في ثلاثة أشكال للعرض.</dd>
   <dt>العلماء</dt><dd>كل العلماء مرتبين بسنة الوفاة، مع خط زمني للطبقات، وتصفيتهم بالطبقة والقرن والبلد والمصدر، وعرض شيوخ عالم وتلاميذه.</dd>
   <dt>الفهارس</dt><dd>فهارس موضوعية للعلماء والكتب تُبنى من البطاقات نفسها، فتكبر كلما زادت الموسوعة، ومنها «فهرس الأمثلة الفقهية».</dd>
  </dl>
  <h3 id="ab-quick">البدء في أربع خطوات</h3>
  ${steps([["اختر الباب","الكتب أو العلماء أو شجرة المتون، من الشريط العلوي."],["ابحث أو صفِّ","اكتب جزءاً من الاسم، أو اختر من قوائم التصفية، أو اضغط إحدى بطاقات الأرقام."],["افتح البطاقة","اضغط العنوان أو الاسم لتظهر بطاقته كاملة بأقسامها وإحالاتها."],["تنقّل بين البطاقات","كل اسم أو عنوان مسطّر داخل البطاقة رابط إلى بطاقته، وزر الرجوع يعيدك إلى السابقة."]])}
  ${tip("سهم الصعود في أسفل الصفحة يعيدك إلى أولها، ومفتاح الهروب يغلق البطاقة والنوافذ المفتوحة.")}`]);

  /* ٢ التصفح والبحث */
  T.push(["browse","التصفح والبحث",`
  <h3 id="ab-books">باب الكتب</h3>
  <p>تُعرض الكتب مرتبة بترتيب «مدارج» أولاً، ولكل كتاب سطران: العنوان ونوعه وأيقوناته، ثم المؤلف وسنة وفاته وما بُني عليه الكتاب.</p>
  <ul>
   <li><b>التصفية:</b> الفن (فروع الفقه، أصول الفقه، القواعد…)، والشكل (متن، شرح، حاشية…)، والترتيب. وفي «تصفية أكثر»: المرحلة في «مدارج»، وقرن وفاة المؤلف، وطبقته، وخصائص (يوصي به القعيمي، مطبوع، له خدمات…).</li>
   <li><b>الأيقونات:</b> النجمة لما أوصى به القعيمي، وأيقونة الكتاب للمطبوع (انظر تبويب «الرموز والمصطلحات»).</li>
  </ul>
  <h3 id="ab-search">البحث</h3>
  ${fig("search","البحث عن «زاد المستقنع»: تظهر الكتب التي في عنوانها أو تعريفها الكلمتان، والبحث مثبت في شريط التصفية.")}
  <ul>
   <li>يبحث في العنوان والمؤلف والأسماء الأخرى للكتاب، وفي العلماء: الاسم المختصر والكنية واللقب والاسم الكامل والتعريف. ويُقدَّم من وافق اسمه المختصر.</li>
   <li>لا يفرّق بين المشكول وغيره، ولا بين صور الهمزة، ولا بين التاء المربوطة والهاء، ولا بين الألف المقصورة والياء.</li>
   <li>إذا كُتبت أكثر من كلمة ظهر ما فيه الكلمات كلها، ويظهر تحت النتيجة الموضع الذي وُجدت فيه إن لم يكن العنوان.</li>
  </ul>
  <h3 id="ab-schl">باب العلماء</h3>
  ${fig("sch","باب العلماء: بطاقات الأرقام، ثم خط الطبقات، ثم البحث والتصفية والقائمة.")}
  <ul>
   <li><b>خط الطبقات:</b> كل نقطة عالم في موضع سنة وفاته، ملوّنة بطبقته، والوقوف عليها يُظهر اسمه وسنته.</li>
   <li><b>التصفية:</b> الطبقة، والقرن، و«شيوخ عالم وتلاميذه» (يختار عالماً فيعرض من أخذ عنهم ومن أخذوا عنه). وفي «تصفية أكثر»: بلد المولد، وبلد الوفاة، والترجمة (موسّعة أو مختصرة)، وخصائص، والمصدر.</li>
  </ul>
  <h3 id="ab-exs">الأمثلة الفقهية</h3>
  ${fig("ex","«فهرس الأمثلة الفقهية» في باب الفهارس: أمثلة «مدارج» مجموعة على أبواب الفقه.")}
  <p>أمثلة «مدارج» على الإبهام والتقييد والفروق والنظائر والقواعد في موضعين:</p>
  <ul>
   <li><b>في «الفهارس»:</b> «الفهارس العامة» ← «فهرس الأمثلة الفقهية»، مجموعة على أبواب الفقه، ولها مربع بحث.</li>
   <li><b>في بطاقة الكتاب:</b> قسم «أمثلة فقهية من مدارج» آخر البطاقة، فيه ما ورد من الأمثلة في ذلك الكتاب.</li>
   <li>لكل مثال صنفه وبابه ومتنه وبيانه، ورقم صفحة «مدارج» رابط إلى موضعه، وزر «نسخ» ينسخه بإحالته.</li>
  </ul>`]);

  /* ٣ بطاقة العالم */
  T.push(["sch","بطاقة العالم",`
  <h3 id="ab-sch-top">رأس البطاقة</h3>
  ${fig("sch-card","بطاقة العالم: الاسم وسنة الوفاة، ثم الطبقة والمصادر، ثم أزرار الأقسام، ثم الأقسام نفسها.")}
  <dl class="adl">
   <dt>الاسم</dt><dd>الاسم المشهور وسنة الوفاة «(ت: …)» وهي رابط إلى موضعها في المصدر. وبجانبه أيقونة الورقة ${btn(SVG_MS,"الترجمة الجامعة")} تنقل إلى «الترجمة الجامعة».</dd>
   <dt>الطبقة</dt><dd>المتقدمون أو المتوسطون أو المتأخرون.</dd>
   <dt>المصادر</dt><dd>أسماء المصادر التي ترجمت له، وقبلها أيقونة التصفية ${btn(SVG_FILTER,"تصفية")}. الوقوف على الاسم يُظهر موضع الترجمة، والضغط عليه يحصر البطاقة فيما نُقل عن ذلك المصدر وحده.</dd>
   <dt>أزرار الأقسام</dt><dd>تنقل مباشرة إلى أي قسم في البطاقة.</dd>
  </dl>
  ${fig("sch-srcfilter","بعد الضغط على «السحب»: لا يبقى في البطاقة إلا ما نُقل عنه، مع تنبيه في أعلاها وزر لإظهار كل المصادر.")}
  <h3 id="ab-sch-secs">أقسام البطاقة</h3>
  <p>تظهر الأقسام بهذا الترتيب، ولا يظهر منها إلا ما فيه مادة، ويمكن إخفاء ما لا تحتاجه من «الإعدادات»:</p>
  <ol class="ab-cols">${SET_SCH.map(x=>`<li>${x[1]}</li>`).join("")}</ol>
  <h3 id="ab-jam">الترجمة الجامعة</h3>
  ${fig("sch-jamia","«الترجمة الجامعة»: نص متصل على طريقة الذهبي، بعناوين، وبعد كل فقرة إحالاتها.")}
  <p>تجمع ما في المصادر كلها عن العالم في سياق واحد: النسب والتعريف، والمولد، والنشأة والطلب، والشيوخ، والتلاميذ، والمنزلة العلمية، والمحنة، والولاية، والخُلق، والمصنفات، والوفاة، و«من مات في سنته» من أعلام المذهب، ثم مصادر الترجمة.</p>
  <h3 id="ab-rel">الشيوخ والتلاميذ</h3>
  ${fig("sch-teachers","قائمة الشيوخ مرتبة بالوفاة، والنجمة قبل أصحاب العلاقة الوثيقة والمشهورين، وزر «أبرز الشيوخ» بجانب العنوان.")}
  <ul>
   <li>مرتبون بسنة الوفاة، وبعد كل اسم ما أخذه عنه ومصدر ذلك.</li>
   <li><b>النجمة</b> ${btn(SVG_STAR,"نجمة")}: صاحب علاقة وثيقة (ملازمة، تفقه، تخرّج…) أو عالم مشهور. والوقوف عليها يُظهر السبب.</li>
   <li>زر «أبرز الشيوخ» أو «أبرز التلاميذ» يقصر القائمة على أصحاب النجوم، ويمكن جعله الأصل من «الإعدادات».</li>
   <li>«[من ترجمته هو]»: الصلة مأخوذة من ترجمة الطرف الآخر.</li>
  </ul>
  ${tip("في كل قسم زرّان صغيران على يسار عنوانه: لنسخ القسم وحده أو طباعته وحده.")}`]);

  /* ٤ بطاقة الكتاب */
  T.push(["bk","بطاقة الكتاب",`
  <h3 id="ab-bk-top">رأس البطاقة وبياناتها</h3>
  ${fig("bk-card","بطاقة «منتهى الإرادات»: النوع والمرحلة والتوصية، ثم المصادر، ثم البيانات، ثم أزرار الأقسام والتعريف.")}
  <dl class="adl">
   <dt>الوسوم</dt><dd>نوع الكتاب، ومرحلته في «مدارج»، وتوصية القعيمي.</dd>
   <dt>المصادر</dt><dd>قبلها أيقونة الرابط ${btn(SVG_LINK,"رابط")}، والضغط على المصدر يفتح موضع ذكر الكتاب فيه. وأيقونة الكتاب ${ic("bookic","مطبوع",SVG_BOOK)} للمطبوع: الوقوف عليها يُظهر بيانات الطبعة، والضغط يفتح الكتاب في «تراث» أو «الشاملة».</dd>
   <dt>البيانات</dt><dd>المؤلف، وما بُني عليه الكتاب، ثم الطبعة المتاحة: دار النشر، والطبعة وسنتها، والتحقيق، والإضافات (ما طُبع معه).</dd>
  </dl>
  <h3 id="ab-bk-secs">أقسام البطاقة</h3>
  <p>${SET_BK.map(x=>x[1]).join("، ")}. ولا يظهر منها إلا ما فيه مادة، وتُجمع في كل قسم نقول المصادر كلها بإحالة كل نقل إلى موضعه.</p>
  <h3 id="ab-bktree">شجرة الكتاب</h3>
  ${fig("bk-tree","شجرة «منتهى الإرادات»: أصلاه فوقه، ثم ما بُني عليه مجموعاً بالنوع، والرقم على كل كتاب عدد ما بُني عليه هو.")}
  <ul>
   <li><b>فوق الكتاب:</b> سلسلة أصوله (أصله، ثم أصل أصله…). <b>وتحته:</b> ما بُني عليه مباشرة، مجموعاً في لوحات بحسب النوع إذا كثر.</li>
   <li>لكل نوع لون ثابت يبيّنه المفتاح أعلى الشجرة، والكتاب الحالي بإطار متوهج.</li>
   <li>الرقم في الدائرة على أي كتاب: عدد ما بُني عليه هو، ويظهر تفصيله في بطاقته.</li>
   <li>الضغط على أي كتاب يفتح بطاقته على شجرته مباشرة.</li>
  </ul>
  <h3 id="ab-joint">الكتب الجامعة بين كتابين</h3>
  ${fig("bk-joint","«قصد السبيل» جمعٌ بين «دليل الطالب» أصلاً و«زاد المستقنع» زيادةً: يلتقي الخطان فوقه، والخط المتقطع للزيادات، والأصل المشترك «المقنع» يُرسم مرة واحدة.")}
  <ul>
   <li>الكتاب الذي جمع بين كتابين يُرسم تحت أصليه معاً، ويلتقي الخطان فوقه.</li>
   <li><b>أصل وزيادات:</b> الخط المتصل من الأصل، والمتقطع من الكتاب الذي أُخذت منه الزيادات، وتحت كل منهما كلمة «الأصل» أو «الزيادات».</li>
   <li><b>جمع متساوٍ:</b> الخطان متصلان.</li>
   <li>إذا اشترك الأصلان في أصل أعلى رُسم مرة واحدة، ونزل منه مسار جانبي إلى الأصل الثاني بدل تكراره.</li>
  </ul>`]);

  /* ٥ أدوات البطاقة */
  T.push(["tools","أدوات البطاقة",`
  <h3 id="ab-bar">الشريط الثابت أعلى البطاقة</h3>
  <dl class="adl">
   <dt>${btn(SVG_BACK,"رجوع")}</dt><dd>الرجوع إلى البطاقة السابقة.</dd>
   <dt>${btn(SVG_FIND,"بحث")}</dt><dd>البحث داخل البطاقة.</dd>
   <dt><span class="abtn"><b>ت</b></span></dt><dd>إظهار سنوات الوفاة بعد الأسماء أو إخفاؤها.</dd>
   <dt>${btn(SVG_BOOKC,"الإحالات")}</dt><dd>إظهار الإحالات إلى المصادر أو إخفاؤها.</dd>
   <dt>${btn(SVG_COPY,"نسخ")}</dt><dd>نسخ البطاقة كلها نصاً بإحالاتها.</dd>
   <dt>${btn(SVG_PRINT,"طباعة")}</dt><dd>طباعة البطاقة ملفاً: تُختار أقسامها، وبالإحالات أو بدونها، وكل الشيوخ أو أبرزهم.</dd>
   <dt><span class="abtn">✕</span></dt><dd>إغلاق البطاقة والعودة إلى الموسوعة.</dd>
  </dl>
  <p class="hint">حالة زرّي «ت» والإحالات تُحفظ وتنطبق على كل البطاقات وعلى طباعتها، والزر المطفأ يظهر بخط مائل.</p>
  <h3 id="ab-find">البحث داخل البطاقة</h3>
  ${fig("card-find","البحث عن «الإنصاف» في بطاقة المرداوي: لا يبقى إلا ما فيه الكلمة، مع عنوان قسمه، والكلمة ملوّنة.")}
  ${steps([["افتح المربع","بزر البحث في الشريط."],["اكتب","تُصفّى البطاقة مع كل حرف، ويظهر عدد النتائج."],["أفرغ المربع","أو أغلقه بالزر نفسه لتعود البطاقة كاملة."]])}
  <h3 id="ab-in">أدوات داخل البطاقة</h3>
  <ul>
   <li>أزرار الأقسام في رأس البطاقة تنقل إلى القسم مباشرة.</li>
   <li>زرّا النسخ والطباعة على يسار كل عنوان قسم: لذلك القسم وحده.</li>
   <li>زر «إلى أعلى البطاقة» في أسفل الشاشة.</li>
   <li>كل إحالة إلى كتاب في «تراث» رابط يفتح الصفحة نفسها في نافذة جديدة.</li>
  </ul>`]);

  /* ٦ شجرة المتون */
  T.push(["tree","شجرة المتون",`
  <p>في هذا الباب ${ar(nRoots)} شجرة، رأس كل منها متن لا أصل له وبُني عليه غيره. ولها ثلاثة أشكال للعرض يُبدّل بينها بالأزرار «قائمة | شجري | مجموعات» أعلى الباب، ويُختار الشكل الأصلي من «الإعدادات».</p>
  <h3 id="ab-tl">القائمة</h3>
  ${fig("tree-list","عرض «القائمة»: المتون مرقمة، وتحت كل متن ما بُني عليه متدرجاً، مع عدد خدماته.")}
  <ul><li>تصفية بالمتن الأصل، وبنوع الخدمة، وبعمق الشجرة.</li><li>الضغط على السهم يطوي فروع الكتاب أو يفتحها، والضغط على العنوان يفتح بطاقته.</li></ul>
  <h3 id="ab-tg">العرض الشجري</h3>
  ${fig("tree-graph","العرض الشجري لشجرة «مختصر الخرقي» بعد فتح مستويين: رأس كل شجرة شريط فيه اسمها وعدد كتبها وأزرار المستوى.")}
  <ul>
   <li><b>رأس الشجرة:</b> اسم المتن (يفتح بطاقته)، وعدد كتبها، و«− المستوى ن من م +» لفتح الشجرة كلها أو طيّها مستوى مستوى.</li>
   <li><b>ضغطة واحدة</b> على الكتاب، أو على الزر تحته، تفتح ما بُني عليه مستوى واحداً أو تطويه.</li>
   <li><b>ضغطتان</b> على الكتاب تفتحان بطاقته.</li>
   <li>الزر فوق الكتاب الجامع يُظهر أصله الآخر.</li>
  </ul>
  <h3 id="ab-tc">المجموعات</h3>
  ${fig("tree-groups","عرض «المجموعات»: ما بُني على كل كتاب في لوحات بحسب النوع (المتون، المختصرات، الشروح…)، تتجاور بحسب عرض الشاشة.")}
  <ul><li>تبدأ الأشجار كلها مطوية، وتُفتح بأزرار المستوى في رأسها أو بالزر تحت كل كتاب.</li><li>اللوحات تملأ الأماكن الفارغة بحسب عرض الشاشة، فلا تحتاج إلى تمرير أفقي.</li></ul>
  ${tip("ترتيب الأشجار في الأشكال الثلاثة يُضبط من «الإعدادات» ← «شجرة المتون» بسحب علامة ☰، وتتبعه أرقام القائمة.")}`]);

  /* ٧ الفهارس */
  T.push(["ix","الفهارس",`
  ${fig("ix","باب الفهارس: قائمة الفهارس مجموعة على الجانب، والفهرس المختار بعنوانه ووصفه ومربع بحثه.")}
  <p>تُبنى الفهارس من البطاقات تلقائياً عند فتحها، فتشمل كل ما أُضيف. ولكل فهرس مربع بحث، وكل اسم فيه رابط إلى بطاقته.</p>
  ${IX_GROUPS.map(([g,ks])=>`<h3>${g}</h3><dl class="adl">${ks.filter(k=>IXDEF[k]).map(k=>`<dt>${IXDEF[k].t.replace(/^فهرس /,"")}</dt><dd>${esc(IXDEF[k].d)}</dd>`).join("")}</dl>`).join("")}
  <h3 id="ab-map">خريطة البلدان عبر القرون</h3>
  ${fig("ix-map","الخريطة: دائرة لكل دولة بعدد علمائها، وأزرار القرون فوقها، وأزرار التكبير على جانبها.")}
  <ul>
   <li>تظهر الدول أولاً، وعند التكبير تظهر البلدان، وما تقارب منها يُجمع في دائرة «وما حولها».</li>
   <li>التكبير بالأزرار أو بعجلة الفأرة أو بإصبعين في الجوال، والسحب للتحريك.</li>
   <li>الضغط على الدائرة يعرض علماءها، وأزرار القرون تحصر الخريطة في قرن.</li>
  </ul>
  <h3 id="ab-fam">البيوت العلمية</h3>
  ${fig("ix-fam","فهرس البيوت العلمية: كل بيت بعدد علمائه، ويُفتح فتظهر شجرته.")}
  <p>في شجرة كل بيت: الخط المتصل بين الأب وابنه، والمتقطع بين الجد وحفيده.</p>`]);

  /* ٨ الطباعة */
  T.push(["print","الطباعة",`
  <p>من أيقونة الطابعة أعلى الصفحة. الناتج ملف بمقاس الكتاب المتوسط (١٧٦×٢٥٠ ملم)، نصّه متّجه قابل للتحديد والبحث، وروابطه تعمل.</p>
  ${fig("print","صفحة الطباعة: ١ ماذا تطبع، ٢ اضبط المحتوى، ٣ الملف وملخصه وزر التنزيل.")}
  ${steps([["ماذا تطبع","«الكتاب كاملاً» ملف جاهز يُنزّل فوراً، أو «طباعة مخصصة» تختار فيها ما تريد."],["اضبط المحتوى","أربعة تبويبات: العلماء والكتب، وأقسام البطاقات، والفهارس، وشكل الملف."],["الملف","ملخص ما اخترت، وعدد الصفحات أو المدة المتوقعة، ثم زر التنزيل."]])}
  ${fig("print-secs","تبويب «أقسام البطاقات»: لكل بطاقة أقسامها بمربعات اختيار، وعنوان المجموعة يختارها كلها.")}
  <dl class="adl">
   <dt>العلماء والكتب</dt><dd>العلماء بالطبقة وسنة الوفاة، والكتب بالنوع والتوصية والطبع.</dd>
   <dt>أقسام البطاقات</dt><dd>«الترجمة الجامعة» و«عناصر الترجمة» بفروعها لبطاقة العالم، وأقسام بطاقة الكتاب.</dd>
   <dt>الفهارس</dt><dd>ما يُلحق بآخر الملف منها. والخريطة تُطبع خريطة عامة للدول بمفتاحها، ثم خريطة لكل منطقة.</dd>
   <dt>شكل الملف</dt><dd>بروابط أو بلا روابط للورق، بالإحالات أو مهذبة بلا إحالات، كل الشيوخ والتلاميذ أو أبرزهم، وغلاف، وفهرس محتويات بروابط، وبدء كل بطاقة في صفحة.</dd>
  </dl>
  ${tip("أي تغيير عن الاختيار الأصلي يجعل الملف يُنشأ في المتصفح على دفعات، وتظهر نسبة التقدم أسفل الملخص.")}
  <h3 id="ab-cprint">طباعة بطاقة أو قسم</h3>
  <p>زر الطباعة في شريط البطاقة يطبع البطاقة وحدها بغلاف وفهرس محتويات، مع اختيار أقسامها. وزر الطباعة بجانب عنوان أي قسم يطبع ذلك القسم وحده.</p>`]);

  /* ٩ الإعدادات */
  T.push(["set","الإعدادات",`
  <p>من أيقونة الترس أعلى الصفحة، وتُحفظ في هذا المتصفح، وزر «استعادة الإعدادات الافتراضية» في أسفل كل تبويب يعيدها.</p>
  <h3 id="ab-set-view">العرض العام والصفحة الرئيسية</h3>
  ${fig("set-view","تبويب «العرض العام»: المظهر، والإحالات، وسنوات الوفاة.")}
  <dl class="adl">
   <dt>المظهر</dt><dd>نهاري أو ليلي أو بحسب إعداد الجهاز.</dd>
   <dt>الإحالات</dt><dd>إظهار موضع كل نقل في مصدره أو إخفاؤه في كل مكان.</dd>
   <dt>سنوات الوفاة</dt><dd>إظهار «(ت: …)» بعد اسم كل عالم أو إخفاؤها.</dd>
   <dt>الصفحة الرئيسية</dt><dd>إظهار بطاقات الأرقام، والفلاتر، وخط الطبقات في باب العلماء.</dd>
  </dl>
  <h3 id="ab-set-cards">بطاقة العالم وبطاقة الكتاب</h3>
  ${fig("set-sch","تبويب «بطاقة العالم»: الشيوخ والتلاميذ كلهم أو أبرزهم، ثم مفتاح لكل قسم.")}
  <ul><li>مفتاح لكل قسم يُظهره أو يخفيه في كل البطاقات، مع «إظهار الكل» و«إخفاء الكل».</li><li>في بطاقة العالم: عرض الشيوخ والتلاميذ كلهم أو أبرزهم فقط.</li></ul>
  <h3 id="ab-set-tree">شجرة المتون</h3>
  ${fig("set-tree","تبويب «شجرة المتون»: العرض الأساسي، وترتيب رؤوس الأشجار بالسحب.")}
  <ul><li><b>العرض الأساسي:</b> الشكل الذي يُفتح عليه باب «شجرة المتون» (قائمة، شجري، مجموعات).</li><li><b>ترتيب المتون:</b> اسحب علامة ☰ لتغيير مكان المتن، أو استعمل الأسهم من لوحة المفاتيح. والترتيب يسري على الأشكال الثلاثة، و«الترتيب الأصلي» يعيده.</li></ul>`]);

  /* ١٠ الرموز */
  T.push(["marks","الرموز والمصطلحات",`
  <h3 id="ab-marks">العلامات</h3>
  <dl class="adl">
   <dt>${ic("star","يوصي به القعيمي",SVG_STAR)}</dt><dd>في قائمة الكتب: يوصي به القعيمي. وفي الشيوخ والتلاميذ: علاقة وثيقة أو شهرة.</dd>
   <dt>${ic("dot no","لا يُبدأ به")}</dt><dd>نبّه القعيمي على أنه لا يُبدأ به.</dd>
   <dt>${ic("bookic","مطبوع",SVG_BOOK)} ${ic("bookic part","طُبع بعضه",SVG_BOOK)}</dt><dd>مطبوع كله، أو طُبع بعضه (الباهتة). وغياب الأيقونة لا يعني أن الكتاب مخطوط، بل أن المصادر لم تنص على طباعته.</dd>
   <dt>${btn(SVG_FILTER,"تصفية")} ${btn(SVG_LINK,"رابط")}</dt><dd>قبل أسماء المصادر: التصفية في بطاقة العالم (تحصرها في المصدر)، والرابط في بطاقة الكتاب (يفتح الموضع).</dd>
   <dt>${btn(SVG_MS,"الترجمة الجامعة")}</dt><dd>بجانب اسم العالم: انتقال إلى «الترجمة الجامعة».</dd>
   <dt><span class="chip st">المرحلة الأولى</span></dt><dd>مرحلة الكتاب في «مدارج».</dd>
   <dt><span class="chip tb1">المتقدمون</span> <span class="chip tb2">المتوسطون</span> <span class="chip tb3">المتأخرون</span></dt><dd>طبقة العالم.</dd>
   <dt><span class="src md">مدارج</span> <span class="src mk">المدخل</span></dt><dd>المصادر التي ذكرت الكتاب أو العالم.</dd>
   <dt><span class="h4c num">٣</span></dt><dd>الرقم في دائرة بجانب عنوان القسم أو على كتاب في الشجرة: العدد.</dd>
  </dl>
  <h3 id="ab-abbr">الإحالات والاختصارات</h3>
  <dl class="adl">
   <dt>«السحب ٢/٨٣٣»</dt><dd>اسم المصدر، ثم الجزء/الصفحة من المطبوع. وما كان في «تراث» فهو رابط إلى الصفحة.</dd>
   <dt>طبقات، الذيل، السحب، المدخل، الطريقي، ت. كشاف</dt><dd>«طبقات الحنابلة»، «ذيل طبقات الحنابلة»، «السحب الوابلة»، «المدخل المفصل»، «الحنابلة خلال ثلاثة عشر قرناً»، مقدمة تحقيق «كشاف القناع».</dd>
   <dt>(حاشية)</dt><dd>الكلام من حاشية المحقق لا من كلام المصنف، و«(والحاشية)» من المتن والحاشية معاً.</dd>
   <dt>[من ترجمته هو]</dt><dd>صلة الشيخ أو التلميذ مأخوذة من ترجمة الطرف الآخر.</dd>
   <dt>(ت: ٤٥٨)</dt><dd>سنة الوفاة بالهجري. و«(ت: بعد ١٠٣٠)» سنة تقريبية، وتُرسم بخط متقطع.</dd>
   <dt>﵀ ﷺ ﷿ ﵁ ﵇</dt><dd>رحمه الله، صلى الله عليه وسلم، عز وجل، رضي الله عنه، عليه السلام.</dd>
  </dl>
  <h3 id="ab-ty">أنواع الكتب</h3>
  <p>للكتاب وصفان: <b>الفن</b> وهو موضوعه، و<b>الشكل</b> وهو صلته بغيره. «فروع الفقه» (${cnt(b=>fannOf(b)==="فروع")} كتاباً) هي المتون وما بُني عليها، وبقية الفنون من تقسيم «المدخل»: أصول الفقه، والقواعد والضوابط، والفروق، والخلاف، والمفردات، والاختيارات، والفتاوى، والجوامع، والألغاز، ولغة الفقهاء، والمسائل المفردة. وأشكال الكتب، وكل شكل بلونه في الأشجار:</p>
  <dl class="adl">${TYD.map(([t,d])=>`<dt><span class="chip ty" style="border-color:${tyCol(t)};color:${tyCol(t)}">${t}</span></dt><dd>${d} <span class="hint num">(${cnt(b=>b.ty===t)})</span></dd>`).join("")}</dl>
  <h3 id="ab-tb">الطبقات</h3>
  <p>على تقسيم بكر أبو زيد في «المدخل المفصل»:</p>
  <ul><li><span class="chip tb1">المتقدمون</span> من وفاة الإمام أحمد سنة ٢٤١هـ إلى ٤٠٣هـ.</li><li><span class="chip tb2">المتوسطون</span> من ٤٠٣هـ إلى ٨٨٤هـ.</li><li><span class="chip tb3">المتأخرون</span> من ٨٨٥هـ فما بعد، ورأسهم المرداوي.</li></ul>
  <h3 id="ab-st">مراحل مدارج</h3>
  <p>رتّب القعيمي كتب المذهب على مراحل يتدرج فيها الطالب:</p>
  <div class="tblw"><table class="atbl"><thead><tr><th>المرحلة</th><th>الكتب</th><th>من كتبها</th></tr></thead><tbody>${stageRows}</tbody></table></div>
  <h3 id="ab-ex">أصناف الأمثلة</h3>
  <dl class="adl">
   <dt><span class="chip cat">الإبهام</span></dt><dd>موضع في المتن لم يبيّن حكماً أو أجمل لفظاً، فبيّنه الشراح.</dd>
   <dt><span class="chip cat">التقييد</span></dt><dd>عبارة مطلقة في المتن قيّدها الشراح بقيد لا بد منه.</dd>
   <dt><span class="chip cat">الفروق</span></dt><dd>مسألتان متشابهتان في الصورة مختلفتان في الحكم، مع سبب الفرق.</dd>
   <dt><span class="chip cat">النظائر</span></dt><dd>مسائل من أبواب متفرقة يجمعها حكم واحد.</dd>
   <dt><span class="chip cat">القواعد</span></dt><dd>قواعد فقهية وأصولية تُستعمل في فهم المتن.</dd>
  </dl>`]);

  /* ١١ المصادر والمنهج */
  T.push(["src","المصادر والمنهج",`
  <h3 id="ab-src">مصادر الكتب</h3>
  <ul>
   <li><b>«مدارج تفقه الحنبلي»</b> للقعيمي (ط٢، ١٤٣٧هـ): ترتيب الكتب على مراحل الدراسة، وتوصياته، والأمثلة الفقهية.</li>
   <li><b>«المدخل المفصل إلى فقه الإمام أحمد»</b> لبكر أبي زيد (ط١، ١٤١٧هـ): قوائم المؤلفين وكتبهم، والمتون المخدومة وما بُني عليها، ونصوص الطباعة.</li>
   <li><b>مقدمة تحقيق «كشاف القناع»</b>: التعريف بالكتب وطبعاتها وشروحها.</li>
   <li><b>مكتبة «تراث» و«المكتبة الشاملة»</b>: بيانات الطبعة المتاحة لكل كتاب مطبوع.</li>
   <li><b>«الحنابلة خلال ثلاثة عشر قرناً»</b> للطريقي و<b>«علماء نجد»</b> للبسام: كتب العلماء الذين أُضيفوا منهما.</li>
  </ul>
  <h3 id="ab-src2">مصادر التراجم</h3>
  <ul>
   <li><b>«طبقات الحنابلة»</b> لابن أبي يعلى، و<b>«ذيل طبقات الحنابلة»</b> لابن رجب، بتحقيق عبد الرحمن العثيمين.</li>
   <li><b>«السحب الوابلة على ضرائح الحنابلة»</b> لابن حميد، مع حواشي محققيه.</li>
   <li><b>«علماء نجد خلال ثمانية قرون»</b> لعبد الله البسام.</li>
   <li><b>«الحنابلة خلال ثلاثة عشر قرناً»</b> للطريقي، ومنه تُضاف دفعات العلماء الجدد، وحواشيه دليل إلى مواضع التراجم في الكتب الأخرى.</li>
   <li><b>«المدخل المفصل»</b> لما يذكره عن المؤلفين، و<b>«سير أعلام النبلاء»</b> لمن تقدم من المشهورين.</li>
  </ul>
  <h3 id="ab-death">سنة الوفاة</h3>
  <p>تُؤخذ السنة من أول مصدر يذكرها بهذا الترتيب، ولا يُنظر فيما بعده ولو خالفه:</p>
  <ul>
   <li><b>للحنابلة:</b> «المدخل المفصل»، ثم «طبقات الحنابلة»، ثم «ذيل طبقات الحنابلة»، ثم «السحب الوابلة»، ثم «شذرات الذهب»، ثم «مدارج تفقه الحنبلي»، ثم «الحنابلة خلال ثلاثة عشر قرناً» للطريقي.</li>
   <li><b>لغير الحنابلة</b> (من شيوخهم وتلاميذهم وأقاربهم): «سير أعلام النبلاء»، ثم «تاريخ الإسلام»، ثم «تقريب التهذيب»، ثم «تذكرة الحفاظ»، ثم «تاريخ بغداد»، ثم «وفيات الأعيان»، ثم «الأعلام» للزركلي، ثم «معجم المؤلفين» وتكملته. ولا يُكتب تاريخٌ لاسمٍ لم تتعيّن هويته بيقين، فيبقى بلا سنة.</li>
  </ul>
  <p><b>ضوابط الترتيب:</b></p>
  <ul>
   <li>حاشية المحقق على المصدر تُعدّ من المصدر نفسه، ويُكتفى برأس الحاشية؛ ويُكتب بجوار الإحالة «(حاشية)».</li>
   <li>إذا ذكر المصدر الأول سنتين في موضعين كُتبتا معاً: (ت: ١١٨٨ أو ١١٨٩)؛ وما كان خطأ طباعياً ظاهراً لا يُعتدّ به.</li>
   <li>إذا ذكر المصدر المتقدم سنة تقريبية (قريباً من ٨٦٠) وذكر المتأخر سنة محددة توافقها (٨٦٢)، أُخذت المحددة.</li>
   <li>ما جاء في المصدر بقيد كُتب بقيده: نحو، بعد، قبل، في حدود، كان حياً سنة كذا.</li>
   <li>تحقق الهوية قبل الأخذ: النسب والطبقة والبلد والشيوخ، حتى لا تؤخذ سنة سميّ.</li>
   <li>من لم تُذكر سنة وفاته في هذه المصادر كلها لا تُكتب له سنة، ولا تُخمَّن.</li>
  </ul>
  ${(()=>{const c={};DATA.S.forEach(s=>{if(s.d)c[s.dsrc||"غيره"]=(c[s.dsrc||"غيره"]||0)+1});const o=["المدخل","طبقات","الذيل","السحب","الشذرات","مدارج","الطريقي"];const k=o.filter(x=>c[x]).concat(Object.keys(c).filter(x=>!o.includes(x)));const n=DATA.S.filter(s=>s.d).length;return `<p class="hint">لـ${ar(n)} عالماً من ${ar(DATA.S.length)} سنة وفاة؛ مأخذها: ${k.map(x=>`${x} ${ar(c[x])}`).join("، ")}.</p>`})()}
  <h3 id="ab-meth">طريقة البناء</h3>
  <ul>
   <li><b>من المصادر وحدها:</b> لا تُنقل معلومة إلا من نص المصدر، والأقوال بنصها مع قائلها، ولكل معلومة إحالة بالجزء والصفحة.</li>
   <li><b>الروابط:</b> كل إحالة إلى كتاب في «تراث» رابط يفتح الصفحة نفسها. أما «علماء نجد» و«الطريقي» فقُرئا من نسختين مرفوعتين، فإحالاتهما بلا رابط.</li>
   <li><b>الشيوخ والتلاميذ:</b> لا يُربط عالم بآخر إلا إذا وافق الاسم والعصر، وتُضاف الصلة المقابلة في بطاقة الطرف الآخر.</li>
   <li><b>الكتب التي حفظها ودرّسها:</b> كتب مسمّاة فقط؛ ومجالس التدريس العامة في «المناصب والوظائف».</li>
   <li><b>الفهارس:</b> تُستخرج آلياً من نصوص البطاقات بقواعد لفظية، فقد يقع في تصنيفها ما يحتاج إلى مراجعة.</li>
  </ul>
  <h3 id="ab-lim">حدود الفهرس</h3>
  <ul>
   <li>تراجم الموسوعة هي تراجم «الطريقي» كلها (١–٦٥٦٠)؛ ولم يُضف ملحقاه: من عُدّ من الحنابلة وليس بحنبلي، ومن لم يظهر أنه حنبلي.</li>
   <li>كثير من رواة القرن الثالث لم تُذكر سنة وفاتهم في المصادر، فبطاقاتهم بلا سنة.</li>
   <li>المعاصرون وكثير ممن توفي بعد ١٣٠٠هـ تراجمهم مختصرة لقلة ما في المصادر عنهم.</li>
   <li>الأمثلة الفقهية مقصورة على ما أورده القعيمي في «مدارج».</li>
  </ul>
  <p class="hint">آخر تحديث: رجب ١٤٤٨هـ (ديسمبر ٢٠٢٦م).</p>`]);

  if(!T.some(t=>t[0]===ABTAB))ABTAB="start";
  return `<div class="set-in"><div class="set-top"><h2 id="about-h">مساعدة</h2><button type="button" class="icbtn" id="about-close" title="إغلاق" aria-label="إغلاق">✕</button></div>
  <div class="stabs abtabs" role="tablist" aria-label="أقسام المساعدة">${T.map(([k,t])=>`<button type="button" role="tab" id="abt-${k}" data-abt="${k}" aria-controls="abp-${k}" aria-selected="${k===ABTAB}" tabindex="${k===ABTAB?0:-1}">${t}</button>`).join("")}</div>
  ${T.map(([k,t,h])=>{const heads=[...h.matchAll(/<h3(?: id="([^"]+)")?>([^<]+)<\/h3>/g)];let i=0;const hh=h.replace(/<h3>([^<]+)<\/h3>/g,(m,x)=>`<h3 id="ab-${k}-g${i++}">${x}</h3>`);let j=0;
    const toc=[...hh.matchAll(/<h3 id="([^"]+)">([^<]+)<\/h3>/g)];
    return `<section class="abpanel" role="tabpanel" id="abp-${k}" aria-labelledby="abt-${k}"${k===ABTAB?"":" hidden"}><div class="ab-wrap${toc.length<2?" notoc":""}">${toc.length>=2?`<nav class="ab-toc" aria-label="عناوين ${t}">${toc.map(m=>`<button type="button" data-ajump="${m[1]}">${m[2]}</button>`).join("")}</nav>`:""}<div class="ab-body"><h2 class="abh">${t}</h2>${hh}</div></div></section>`}).join("")}
  </div><div class="ablb" id="ablb" hidden role="dialog" aria-label="الصورة مكبّرة"><img alt=""><button type="button" class="icbtn" aria-label="إغلاق">✕</button></div>`;
}
function abTab(k,focus){ABTAB=k;try{localStorage.setItem("madarij-abtab",k)}catch(e){}
  aboutEl.querySelectorAll("[data-abt]").forEach(b=>{const on=b.dataset.abt===k;b.setAttribute("aria-selected",String(on));b.tabIndex=on?0:-1;if(on&&focus)b.focus();if(on)b.scrollIntoView({block:"nearest",inline:"nearest"})});
  aboutEl.querySelectorAll(".abpanel").forEach(p=>p.hidden=p.id!=="abp-"+k);aboutEl.scrollTop=0}
function openAbout(){aboutEl.innerHTML=aboutHtml();aboutEl.hidden=false;document.body.style.overflow="hidden";$("about-close").onclick=closeAbout;$("about-close").focus();aboutEl.scrollTop=0}
function closeAbout(){aboutEl.hidden=true;document.body.style.overflow=""}
$("about-open").addEventListener("click",openAbout);$("about-open2").addEventListener("click",openAbout);
aboutEl.addEventListener("click",e=>{
  const t=e.target.closest("[data-abt]");if(t){abTab(t.dataset.abt);return}
  const z=e.target.closest("[data-zoom]");if(z){const lb=$("ablb");lb.querySelector("img").src=z.querySelector("img").src;lb.querySelector("img").alt=z.querySelector("img").alt;lb.hidden=false;lb.querySelector("button").focus();return}
  if(e.target.closest("#ablb")){$("ablb").hidden=true;return}
  const j=e.target.closest("[data-ajump]");if(!j)return;const el=$(j.dataset.ajump);if(el){const top=aboutEl.querySelector(".set-top"),tb=aboutEl.querySelector(".abtabs");aboutEl.scrollTo({top:el.getBoundingClientRect().top+aboutEl.scrollTop-(top?top.offsetHeight:60)-(tb?tb.offsetHeight:0)-12,behavior:"smooth"})}});
aboutEl.addEventListener("keydown",e=>{const t=e.target.closest("[data-abt]");if(!t||!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();
  const a=[...aboutEl.querySelectorAll("[data-abt]")],i=a.indexOf(t);const n=e.key==="Home"?0:e.key==="End"?a.length-1:(i+(e.key==="ArrowLeft"?1:-1)+a.length)%a.length;abTab(a[n].dataset.abt,true)});
document.addEventListener("keydown",e=>{if(e.key!=="Escape"||aboutEl.hidden)return;const lb=$("ablb");if(lb&&!lb.hidden){lb.hidden=true;return}closeAbout()});


/* ===== طباعة ===== */
async function savePdf(path,name,btn){
  const old=btn.textContent;btn.disabled=true;btn.textContent="جارٍ التجهيز…";
  try{
    const parts=Array.isArray(path)?path:[path];const bufs=[];
    for(let k=0;k<parts.length;k++){if(parts.length>1)btn.textContent=`جارٍ التنزيل ${ar(k+1)} من ${ar(parts.length)}…`;const r=await fetch(parts[k]);if(!r.ok)throw {code:"fetch"};bufs.push(await r.arrayBuffer())}
    const blob=new Blob(bufs,{type:"application/pdf"});
    const dl=window.claude&&window.claude.use?await window.claude.use("downloads"):null;
    if(dl){try{await dl.save({filename:name,data:blob});say("حُفظ الملف")}catch(e){if(e&&e.code!=="declined")say("تعذّر حفظ الملف")}}
    else{const u=URL.createObjectURL(blob);const a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
  }catch(e){say("تعذّر تحميل الملف")}
  finally{btn.disabled=false;btn.textContent=old}
}
const PRINTS={}; /* ملفات الطباعة الجاهزة تُضاف عند الطباعة النهائية */
const pm=$("pmodal");
/* ===== شاشة الطباعة الكاملة ===== */
const PF_S=[["التعريف"],["الترجمة الجامعة"],["البيانات الأساسية"],["الأسرة"],["صفاته الخُلقية"],["صفاته الخِلقية"],["علاقاته الاجتماعية"],["عبادته وزهده"],["شيوخه"],["تلاميذه","تلامذته"],["كتبه في الموسوعة"],["الكتب التي حفظها"],["الكتب التي درسها","الكتب التي درسها وشيوخه فيها"],["الكتب التي درّسها"],["المناصب والوظائف"],["رحلاته"],["جوانب متنوعة من سيرته"],["اختلاف الروايات والمصادر"],["عن هذه الترجمة"]];
const PF_B=[["التعريف"],["نسبته"],["مكانته وثناء العلماء"],["منهجه ومصادره"],["نسخه الخطية"],["طبعاته"],["شجرة الكتاب وما بُني عليه"],["فوائد"],["للمؤلف أيضاً"],["أمثلة فقهية من مدارج"]];
const pfKeyOf=(list,t)=>{const k=list.findIndex(a=>a.includes(t));return k};
const pfv=n=>{const e=document.querySelector(`input[name="${n}"]:checked`);return e?e.value:""};
const pfJam=()=>{const i=document.querySelector('#pf-sS input[value="1"]');return !!(i&&i.checked)};
const pfIxAll=()=>{const n=pfIxSel().length;return n>0&&n===IX_PRINTABLE.length};
const pfDefault=()=>{const a=[...document.querySelectorAll('#pf-sS input[value]:not([value="1"]),#pf-sB input[value]')];const nx=pfIxSel().length;return a.every(i=>i.checked)&&pfv("pf-rel")!=="top"&&(!nx||(pfIxAll()&&pfJam()&&!!PRINTS[pmKey()]))};
const pmKey=()=>{const m=pfv("pf-m");return [pfv("pf-l"),pfv("pf-r"),m==="s"?"s":"f"].join("-")+(m==="f"&&pfJam()?"-j":"")+(m==="f"&&pfIxAll()?"-x":"")};
let PF_INIT=false,PF_SYNC=null;
function pfInit(){if(PF_INIT)return;PF_INIT=true;
  const tiers=[[1,TBN[1]],[2,TBN[2]],[3,TBN[3]],["c","المعاصرون"]];
  $("pf-fT").innerHTML=tiers.map(([v,l])=>`<label><input type="checkbox" value="${v}" checked>${l}</label>`).join("");
  const tc={};B.forEach(b=>{tc[b.ty]=(tc[b.ty]||0)+1});
  $("pf-fY").innerHTML=Object.entries(tc).sort((a,b)=>b[1]-a[1]).map(([t,n])=>`<label><input type="checkbox" value="${esc(t)}" checked>${esc(t)} <span class="num">${ar(n)}</span></label>`).join("");
  $("pf-sS").innerHTML=`<label class="pf-g"><input type="checkbox" value="1" checked> <b>الترجمة الجامعة</b><small>تُطبع أولاً</small></label>
    <label class="pf-g"><input type="checkbox" id="pf-gE" checked> <b>عناصر الترجمة</b><small>التعريف، البيانات الأساسية، الأسرة…</small></label>
    <div class="pf-secs pf-sub" id="pf-sSub">${PF_S.map((a,i)=>i===1?"":`<label><input type="checkbox" value="${i}" checked>${a[0]}</label>`).join("")}</div>`;
  const gE=$("pf-gE"),sub=$("pf-sSub");const sync=()=>{const all=[...sub.querySelectorAll("input")],n=all.filter(i=>i.checked).length;gE.checked=n>0;gE.indeterminate=n>0&&n<all.length;sub.classList.toggle("off",!n)};
  gE.addEventListener("change",()=>{sub.querySelectorAll("input").forEach(i=>i.checked=gE.checked);sync()});sub.addEventListener("change",sync);PF_SYNC=sync;
  $("pf-sB").innerHTML=PF_B.map((a,i)=>`<label><input type="checkbox" value="${i}" checked>${a[0]}</label>`).join("");
}
function pfAll(){const q=pfSel();q.S=DATA.S.slice().sort((a,b)=>(a.d??9999)-(b.d??9999));q.B=B.slice().sort((x,y)=>x.t.localeCompare(y.t,"ar"));return q}
function pfSel(){
  const T=new Set([...$("pf-fT").querySelectorAll("input:checked")].map(i=>i.value)),d1=+$("pf-d1").value||0,d2=+$("pf-d2").value||1e5;
  const S=$("pf-incS").checked?DATA.S.filter(s=>(s.c?T.has("c"):T.has(String(tb(s))))&&(s.d==null?!(d1||$("pf-d2").value):(s.d>=d1&&s.d<=d2))).sort((a,b)=>(a.d??9999)-(b.d??9999)):[];
  const Y=new Set([...$("pf-fY").querySelectorAll("input:checked")].map(i=>i.value)),rec=$("pf-rec").checked,prn=$("pf-prn").checked;
  const Bs=$("pf-incB").checked?B.filter(b=>Y.has(b.ty)&&(!rec||b.r===1)&&(!prn||b.pr)).sort((x,y)=>x.t.localeCompare(y.t,"ar")):[];
  return {S,B:Bs,sS:new Set([...$("pf-sS").querySelectorAll("input[value]:checked")].map(i=>+i.value)),sB:new Set([...$("pf-sB").querySelectorAll("input:checked")].map(i=>+i.value))};
}
function pmSum(){pmSum0();try{pfDecor()}catch(e){console.error(e)}}
function pmSum0(){const m=pfv("pf-m"),cust=m==="c";$("pf-oC").hidden=!cust;
  const w=$("pf-warn");w.hidden=true;const ready=m==="s"||(m==="f"&&pfDefault());
  $("pf-sechint").textContent=m==="f"?(pfDefault()?"مع كل الأقسام: يُنزَّل الملف الجاهز فوراً"+(pfJam()?" (بالترجمة الجامعة).":"."):"عند إخفاء قسم يُنشأ الكتاب في المتصفح بأقسام العلماء والكتب فقط (بلا شجرة المتون والأمثلة)، وقد يستغرق دقائق."):"";
  if(ready){const x=PRINTS[pmKey()];$("pm-sum").innerHTML=x?`ملف جاهز: <b class="num">${ar(x.pg)}</b> صفحة`:"هذا الاختيار غير متاح ملفاً جاهزاً";$("pm-go").textContent="تنزيل PDF";$("pm-go").disabled=!x;return}
  const q=m==="f"?pfAll():pfSel();$("pf-nS").textContent=`(${ar(q.S.length)})`;$("pf-nB").textContent=`(${ar(q.B.length)})`;
  const fr=(q.sS.size-(q.sS.has(1)?1:0))/(PF_S.length-1);let sp=0;q.S.forEach(s=>{sp+=0.5+JSON.stringify(BIO[s.id]||{}).length/2600*fr+(q.sS.has(1)&&JAM[s.id]?JSON.stringify(JAM[s.id]).length/2400:0)});
  const est=Math.round(sp+q.B.length*0.32*(q.sB.size/PF_B.length*0.7+0.3)+(q.S.length+q.B.length)/30+2+pfIxSel().length*31);
  $("pm-sum").innerHTML=`${ar(q.S.length)} عالماً و${ar(q.B.length)} كتاباً — نحو <b class="num">${ar(Math.max(est,1))}</b> صفحة`;
  $("pm-go").textContent="إنشاء PDF";$("pm-go").disabled=!(q.S.length+q.B.length)||(!q.sS.size&&q.S.length&&!q.B.length);
  if(est>400){w.hidden=false;const mn=Math.ceil(est/300),mt=mn===1?"دقيقة":mn===2?"دقيقتين":mn<=10?`${ar(mn)} دقائق`:`${ar(mn)} دقيقة`;w.textContent=`الملف كبير يُنشأ في المتصفح صفحةً صفحة، وقد يستغرق نحو ${mt}. أبقِ الصفحة مفتوحة حتى يكتمل.`}}
function openPrint(){if(!FULL_OK)return toastWait(openPrint);pfInit();pfIxInit();pfTab(PF_TAB);pm.hidden=false;document.body.style.overflow="hidden";pmSum();$("pm-go").focus()}
function closePrint(){if($("pm-go").dataset.busy)return;pm.hidden=true;document.body.style.overflow=""}
$("print-open").addEventListener("click",openPrint);$("pm-close").addEventListener("click",closePrint);
pm.addEventListener("change",pmSum);pm.addEventListener("input",e=>{if(e.target.type==="number")pmSum()});
pm.addEventListener("click",e=>{const a=e.target.closest("[data-all],[data-none]");if(!a)return;const box=$(a.dataset.all||a.dataset.none);box.querySelectorAll("input").forEach(i=>{i.checked=!!a.dataset.all;i.indeterminate=false});if(PF_SYNC)PF_SYNC();pmSum()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!pm.hidden)closePrint()});
$("pm-go").addEventListener("click",async e=>{const btn=e.currentTarget;
  const mm=pfv("pf-m");if(mm==="s"||(mm==="f"&&pfDefault())){const x=PRINTS[pmKey()];if(x)savePdf(x.p,x.n,btn);return}
  const q=mm==="f"?pfAll():pfSel();const prog=$("pf-prog"),bar=$("pf-barv"),pt=$("pf-progt");prog.hidden=false;btn.disabled=true;btn.dataset.busy="1";
  try{await bpMake(q,{clean:pfv("pf-r")==="c",nolink:pfv("pf-l")==="n",cover:$("pf-cov").checked,toc:$("pf-toc").checked,brk:$("pf-brk").checked,ix:pfIxSel(),title:mm==="f"?"الكتاب كاملاً":undefined,fname:mm==="f"?`موسوعة الحنابلة${pfv("pf-r")==="c"?" - مهذبة":""}${pfv("pf-l")==="n"?" - بدون روابط":""}${pfJam()?" - بالترجمة الجامعة":""}${pfIxAll()?" - بالفهارس":""}.pdf`:undefined},(t,f)=>{pt.textContent=t;if(f!=null)bar.style.width=Math.round(f*100)+"%"})}
  finally{btn.disabled=false;delete btn.dataset.busy;setTimeout(()=>{prog.hidden=true;bar.style.width="0"},4000)}});



const SVG_FIND='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>';
const SVG_BOOKC='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 7h6"/></svg>';
const SVG_COPY='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>';
const SVG_PRINT='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/></svg>';
function secEls(h){const out=[h];let n=h.nextElementSibling;while(n&&n.tagName!=="H4"){out.push(n);n=n.nextElementSibling}return out}
document.addEventListener("click",e=>{const b=e.target.closest(".h4b");if(!b||!drawer.contains(b))return;e.preventDefault();e.stopPropagation();const h=b.closest("h4");
  if(b.dataset.h4==="copy"){const t=drawer.querySelector(":scope > h2");copyEls([...(t?[t]:[]),...secEls(h)]);return}
  if(b.dataset.h4==="link"){lkCopySec(h);return}
  CPS=cpCollect();const idx=CPS.secs.findIndex(x=>x.nodes[0]===h);if(idx<0)return;
  b.disabled=true;cpMake([idx],false,v=>{if(v)say(v)},CPS.secs[idx].t).finally(()=>{b.disabled=false})},true);

document.addEventListener("click",e=>{const b=e.target.closest(".relf");if(!b||!drawer.contains(b))return;e.stopPropagation();const h=b.closest("h4"),ul=h.nextElementSibling;if(!ul||ul.tagName!=="UL")return;
  const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",on);ul.classList.toggle("relonly",on);
  const nm=h.querySelector(".num");if(nm){if(!nm.dataset.all)nm.dataset.all=nm.textContent;nm.textContent=on?`(${ar(ul.querySelectorAll("li.relk:not(.sfh)").length)})`:nm.dataset.all}
  const tn=h.firstChild;if(tn&&tn.nodeType===3){if(!h.dataset.t0)h.dataset.t0=tn.textContent;tn.textContent=on?b.dataset.lbl+" ":h.dataset.t0}},true);
/* ===== محرك PDF متجهي: يرسم صفحات HTML المصفوفة في المتصفح نصاً متجهياً (pdf-lib + fontkit) ===== */
const VP={};
/* توقيت مراحل الرسم (٢٠٢٦-١٠-٢٤) */
const VPT={t:{},hit:0,miss:0,reset(){this.t={};this.hit=0;this.miss=0},add(k,ms){this.t[k]=(this.t[k]||0)+ms}};
const vpNow=()=>performance.now();
const VP_GC=new WeakMap(),VP_CACHE_CAP=30000;
const VP_LIBS=["https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js","https://cdn.jsdelivr.net/npm/@pdf-lib/fontkit@1.1.1/dist/fontkit.umd.min.js"];
const vpLibs=()=>VP.libs||(VP.libs=(async()=>{if(!window.PDFLib)await cpScript(VP_LIBS[0]);if(!window.fontkit)await cpScript(VP_LIBS[1])})().catch(e=>{VP.libs=null;throw e}));
const VP_RE_RTL=/[֐-ࣿיִ-﷿ﹰ-﻿]/,VP_DIG=/[0-9٠-٩۰-۹]/,VP_LAT=/[A-Za-zÀ-ɏ]/;
const VP_MIR={"(":")",")":"(","[":"]","]":"[","{":"}","}":"{","«":"»","»":"«","<":">",">":"<","‹":"›","›":"‹"};
function vpColor(c){const cs=c&&c.match(/color\(srgb ([^)]+)\)/);if(cs){const p=cs[1].split(/[ \/]+/).filter(Boolean).map(Number);if(p.length>3&&p[3]===0)return null;return {r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1}}const m=c&&c.match(/rgba?\(([^)]+)\)/);if(!m)return null;const p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);if(p.length>3&&p[3]===0)return null;return {r:p[0]/255,g:p[1]/255,b:p[2]/255,a:p.length>3?p[3]:1}}
function vpRuns(word){ /* split a word into bidi runs; returns visual-ordered runs [{t,rtl}] for an RTL paragraph */
  const ch=[...word],cls=ch.map(c=>VP_DIG.test(c)||VP_LAT.test(c)?"L":VP_RE_RTL.test(c)?"R":"N");
  for(let i=0;i<ch.length;i++)if(cls[i]==="N"&&i>0&&i<ch.length-1&&cls[i-1]==="L"&&/[\/.,:\-،٫٬]/.test(ch[i])){let j=i+1;while(j<ch.length&&cls[j]==="N")j++;if(j<ch.length&&cls[j]==="L")cls[i]="L"}
  const runs=[];ch.forEach((c,i)=>{const r=cls[i]!=="L";const last=runs[runs.length-1];if(last&&last.rtl===r)last.t+=c;else runs.push({t:c,rtl:r})});
  return runs.reverse();
}
async function vpFonts(doc,pages){ /* embed only the faces the pages use; Amiri whole (its subsetting breaks composite glyphs), Plex subset */
  const fk=window.fontkit;doc.registerFontkit(fk);const F={},need=new Set();
  if(pages===null)CP_FONTS.forEach(([fam,w])=>need.add(fam+"|"+w));else pages.forEach(pg=>{const tw=document.createTreeWalker(pg,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){if(!n.nodeValue.trim()||!n.parentElement)continue;const cs=getComputedStyle(n.parentElement);
    const fam=/Amiri/i.test(cs.fontFamily)?"PAmiri":"PPlex",ws=fam==="PAmiri"?[400,700]:[400,600,700],wt=parseInt(cs.fontWeight)||400;need.add(fam+"|"+ws.reduce((a,b)=>Math.abs(b-wt)<Math.abs(a-wt)?b:a))}});
  for(const [fam,w,id,rng] of CP_FONTS){if(!need.has(fam+"|"+w))continue;const bytes=CPF.bytes&&CPF.bytes[id];if(!bytes)continue;
    const pf=await doc.embedFont(bytes,{subset:fam!=="PAmiri"});if(fam==="PAmiri"){const ft=pf.embedder.font;let all=null;pf.embedder.glyphCache={access:()=>all||(all=Array.from({length:ft.numGlyphs},(_,i)=>ft.getGlyph(i))),invalidate(){}}}F[`${fam}|${w}|${rng===CP_AR?"a":"l"}`]=pf}
  F.sym=[];for(const b of [PSYM_A,PSYM_B])F.sym.push(await doc.embedFont(psymBuf(b),{subset:false}));
  try{F.dig=await doc.embedFont(psymBuf(TDIG_TTF),{subset:false})}catch(e){}
  return F;
}
function vpPick(F,famStr,weight,cp){
  if(F.dig&&((cp>=0x660&&cp<=0x669)||(cp>=0x6F0&&cp<=0x6F9)))return F.dig;
  const fam=/Amiri/i.test(famStr)?"PAmiri":"PPlex";const ws=fam==="PAmiri"?[400,700]:[400,600,700];
  const w=ws.reduce((a,b)=>Math.abs(b-weight)<Math.abs(a-weight)?b:a);
  const a=F[`${fam}|${w}|a`],l=F[`${fam}|${w}|l`];
  const ok=f=>f&&f.embedder.font.hasGlyphForCodePoint(cp);if(F.sym&&!ok(a)&&!ok(l)){const sf=F.sym.find(ok);if(sf)return sf}if(!a&&!l){const any=Object.keys(F).find(k=>k.startsWith(fam+"|"))||Object.keys(F)[0];return F[any]}
  return ok(a)&&(cp>=0x600||!ok(l))?a:ok(l)?l:a;
}
function vpGlyphs(pf,text,rtl){ /* نتيجة التشكيل محفوظة لكل خط وكلمة: الكلمات تتكرر كثيراً */
  let gm=VP_GC.get(pf);if(!gm){gm=new Map();VP_GC.set(pf,gm)}const gk=(rtl?"r":"l")+text,hit=gm.get(gk);if(hit){VPT.hit++;return hit}
  VPT.miss++;const t0=vpNow();const res=vpGlyphs0(pf,text,rtl);gm.set(gk,res);VPT.add("shape",vpNow()-t0);return res}
function vpGlyphs0(pf,text,rtl){
  const em=pf.embedder,font=em.font;const run=font.layout(text,[],rtl?"arab":"latn",undefined,rtl?"rtl":"ltr");
  const ids=em.subset?run.glyphs.map(g=>{const sid=em.subset.includeGlyph(g);em.glyphs[sid-1]=g;em.glyphIdMap.set(g.id,sid);return sid}):run.glyphs.map(g=>g.id);if(em.subset)em.glyphCache.invalidate();
  return {ids,pos:run.positions,upm:font.unitsPerEm,aw:run.glyphs.map(g=>g.advanceWidth)};
}
function vpRoundRect(x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));if(!r)return `M${x},${y}h${w}v${h}h${-w}z`;
  return `M${x+r},${y}h${w-2*r}a${r},${r} 0 0 1 ${r},${r}v${h-2*r}a${r},${r} 0 0 1 ${-r},${r}h${-(w-2*r)}a${r},${r} 0 0 1 ${-r},${-r}v${-(h-2*r)}a${r},${r} 0 0 1 ${r},${-r}z`}
function vpPage(doc,F,pg,pageRefs,col){
  const L=window.PDFLib,{rgb}=L,K=0.75,pr=pg.getBoundingClientRect(),W=pr.width*K,H=pr.height*K;
  const page=doc.addPage([W,H]);const X=x=>(x-pr.left)*K,Y=y=>(y-pr.top)*K; /* svg-style coords (y down) for drawSvgPath with y:H */
  const svg=(d,o)=>page.drawSvgPath(d,Object.assign({x:0,y:H},o));
  const els=[pg,...pg.querySelectorAll("*")];const tb0=vpNow();
  /* 1) boxes: backgrounds, borders, bullets, icons */
  for(const el of els){const cs=getComputedStyle(el);if(cs.display==="none"||cs.visibility==="hidden")continue;
    if(el.closest("svg")&&el.tagName.toLowerCase()!=="svg")continue;
    const b=el.getBoundingClientRect();if(!b.width&&!b.height)continue;
    const x=X(b.left),y=Y(b.top),w=b.width*K,h=b.height*K,rad=parseFloat(cs.borderTopLeftRadius)*K||0;
    const bg=vpColor(cs.backgroundColor);if(bg)svg(vpRoundRect(x,y,w,h,rad),{color:rgb(bg.r,bg.g,bg.b),opacity:bg.a,borderWidth:0});
    const side=s=>({w:parseFloat(cs[`border${s}Width`])*K,st:cs[`border${s}Style`],c:vpColor(cs[`border${s}Color`])});
    const T=side("Top"),R=side("Right"),B=side("Bottom"),Lf=side("Left");
    const vis=s=>s.w>0&&s.st!=="none"&&s.c;
    if([T,R,B,Lf].every(vis)&&T.w===B.w&&T.w===R.w){const c=T.c;svg(vpRoundRect(x+T.w/2,y+T.w/2,w-T.w,h-T.w,Math.max(0,rad-T.w/2)),{borderColor:rgb(c.r,c.g,c.b),borderWidth:T.w,borderOpacity:c.a,borderDashArray:T.st==="dotted"?[T.w,T.w*1.6]:T.st==="dashed"?[T.w*3,T.w*2]:undefined})}
    else for(const [s,x1,y1,x2,y2] of [[T,x,y+T.w/2,x+w,y+T.w/2],[B,x,y+h-B.w/2,x+w,y+h-B.w/2],[R,x+w-R.w/2,y,x+w-R.w/2,y+h],[Lf,x+Lf.w/2,y,x+Lf.w/2,y+h]])
      if(vis(s))page.drawLine({start:{x:x1,y:H-y1},end:{x:x2,y:H-y2},thickness:s.w,color:rgb(s.c.r,s.c.g,s.c.b),opacity:s.c.a,dashArray:s.st==="dotted"?[s.w,s.w*1.6]:s.st==="dashed"?[s.w*3,s.w*2]:undefined});
    if(el.tagName==="LI"&&cs.listStyleType!=="none"&&getComputedStyle(el.parentElement).listStyleType!=="none"){const fs=parseFloat(cs.fontSize),lh=parseFloat(cs.lineHeight)||fs*1.7;const c=vpColor(cs.color)||{r:0,g:0,b:0};
      page.drawCircle({x:X(b.right)+fs*0.75*K,y:H-(y+lh*K/2),size:fs*0.16*K,color:rgb(c.r,c.g,c.b)})}
    if(el.tagName.toLowerCase()==="svg"){const vb=(el.getAttribute("viewBox")||"0 0 24 24").split(/[ ,]+/).map(Number);const sc=w/vb[2];const c=vpColor(cs.color)||{r:0,g:0,b:0};
      const clip=el.closest(".mapprint");if(clip){const P=window.PDFLib;page.pushOperators(P.pushGraphicsState(),P.rectangle(x,H-y-h,w,h),P.clip(),P.endPath())}
      el.querySelectorAll("path,rect,circle").forEach(p=>{let d=p.getAttribute("d");const pcs=getComputedStyle(p);
        if(p.tagName==="rect"){const a=n=>+p.getAttribute(n)||0;d=vpRoundRect(a("x"),a("y"),a("width"),a("height"),a("rx"))}
        if(p.tagName==="circle"){const a=n=>+p.getAttribute(n)||0;const r=a("r"),cx=a("cx"),cy=a("cy");d=`M${cx-r},${cy}a${r},${r} 0 1 0 ${2*r},0a${r},${r} 0 1 0 ${-2*r},0`}
        if(!d)return;const fill=pcs.fill&&pcs.fill!=="none",strokeW=parseFloat(pcs.strokeWidth)||0,stroke=pcs.stroke&&pcs.stroke!=="none";
        const fc=fill&&vpColor(pcs.fill)||c,sc2=stroke&&vpColor(pcs.stroke)||c,op=parseFloat(pcs.opacity)||1,fo=(pcs.fillOpacity!==""?parseFloat(pcs.fillOpacity):1)*op*(fc.a!=null?fc.a:1),so=(pcs.strokeOpacity!==""?parseFloat(pcs.strokeOpacity):1)*op;
        const da=pcs.strokeDasharray&&pcs.strokeDasharray!=="none"?pcs.strokeDasharray.split(/[ ,]+/).map(v=>parseFloat(v)*sc).filter(v=>v>0):undefined;
        page.drawSvgPath(d,{x:x-vb[0]*sc,y:H-y+vb[1]*sc,scale:sc,color:fill?rgb(fc.r,fc.g,fc.b):undefined,opacity:fill?fo:undefined,borderColor:stroke?rgb(sc2.r,sc2.g,sc2.b):undefined,borderOpacity:stroke?so:undefined,borderWidth:stroke?strokeW*sc:0,borderDashArray:da})});
      if(clip)page.pushOperators(window.PDFLib.popGraphicsState())}
  }
  VPT.add("boxes",vpNow()-tb0);const tt0=vpNow();
  /* 2) text: one positioned, shaped run per word */
  const tw=document.createTreeWalker(pg,NodeFilter.SHOW_TEXT);const ops=L;let n;const FK=new Map();
  while(n=tw.nextNode()){const t=n.nodeValue;if(!t.trim())continue;const pe=n.parentElement;if(!pe||pe.closest("svg"))continue;const cs=getComputedStyle(pe);if(cs.visibility==="hidden")continue;
    const size=parseFloat(cs.fontSize),wgt=parseInt(cs.fontWeight)||400,col=vpColor(cs.color)||{r:0,g:0,b:0,a:1};const under=/underline/.test(cs.textDecorationLine);const ucol=vpColor(cs.textDecorationColor)||col;
    const re=/\S+/g;let m;
    while(m=re.exec(t)){
      const ch=[...m[0]],cls=ch.map(c=>VP_DIG.test(c)||VP_LAT.test(c)?"L":VP_RE_RTL.test(c)?"R":"N");
      for(let q=1;q<ch.length-1;q++)if(cls[q]==="N"&&cls[q-1]==="L"&&/[\/.,:\-،٫٬]/.test(ch[q])){let z=q+1;while(z<ch.length&&cls[z]==="N")z++;if(z<ch.length&&cls[z]==="L")cls[q]="L"}
      /* logical runs with UTF-16 offsets; the browser decides where each run sits */
      const runs=[];let off=0;ch.forEach((c,q)=>{const r=cls[q]!=="L";const last=runs[runs.length-1];if(last&&last.rtl===r){last.t+=c;last.e+=c.length}else runs.push({t:c,rtl:r,s:off,e:off+c.length});off+=c.length});
      for(const r of runs){
        const rg=document.createRange();rg.setStart(n,m.index+r.s);rg.setEnd(n,m.index+r.e);const rects=[...rg.getClientRects()].filter(z=>z.width>0);if(!rects.length)continue;
        const rc={left:Math.min(...rects.map(z=>z.left)),right:Math.max(...rects.map(z=>z.right)),top:rects[0].top,height:rects[0].height};
        const txt=r.rtl?[...r.t].map(c=>VP_MIR[c]||c).join(""):r.t;
        const parts=[];let cur=null;for(const c of [...txt]){const f=vpPick(F,cs.fontFamily,wgt,c.codePointAt(0));if(cur&&cur.f===f)cur.t+=c;else{cur={f,t:c};parts.push(cur)}}
        parts.forEach(p=>{p.gl=vpGlyphs(p.f,p.t,r.rtl);p.adv=p.gl.pos.reduce((a,q)=>a+q.xAdvance,0)*size/p.gl.upm});
        if(r.rtl)parts.reverse();
        const total=parts.reduce((a,p)=>a+p.adv,0);
        const f0=vpPick(F,cs.fontFamily,wgt,32).embedder.font,tm=f0["OS/2"]&&f0["OS/2"].fsSelection&&f0["OS/2"].fsSelection.useTypoMetrics,asc=(tm?f0["OS/2"].typoAscender:f0.ascent)/f0.unitsPerEm,desc=-(tm?f0["OS/2"].typoDescender:f0.descent)/f0.unitsPerEm;
        const base=rc.top+(rc.height-(asc+desc)*size)/2+asc*size,by=H-Y(base);
        const x0=r.rtl?rc.right-total:rc.left;let x=x0;
        page.pushOperators(ops.pushGraphicsState(),ops.setFillingRgbColor(col.r,col.g,col.b));
        for(const p of parts){let key=FK.get(p.f.ref);if(!key){key=page.node.newFontDictionary(p.f.name,p.f.ref);FK.set(p.f.ref,key)}const sc=size/p.gl.upm,u=1000/p.gl.upm;
          page.pushOperators(ops.beginText(),ops.setFontAndSize(key,size*K));
          let run=[],rx=0,pend=0;const hx=id=>L.PDFHexString.of(id.toString(16).padStart(4,"0"));
          const fl=()=>{if(!run.length)return;page.pushOperators(ops.setTextMatrix(1,0,0,1,X(rx),by),L.PDFOperator.of("TJ",[doc.context.obj(run)]));run=[]};
          p.gl.ids.forEach((id,gi)=>{const q=p.gl.pos[gi];
            if(q.xOffset||q.yOffset){fl();page.pushOperators(ops.setTextMatrix(1,0,0,1,X(x+q.xOffset*sc),by+q.yOffset*sc*K),ops.showText(hx(id)));x+=q.xAdvance*sc;return}
            if(!run.length)rx=x;else if(Math.abs(pend)>0.01)run.push(Math.round(pend*100)/100);
            run.push(hx(id));pend=(p.gl.aw[gi]-q.xAdvance)*u;x+=q.xAdvance*sc});
          fl();page.pushOperators(ops.endText())}
        page.pushOperators(ops.popGraphicsState());
        if(under)page.drawLine({start:{x:X(x0),y:by-size*0.18*K},end:{x:X(x0+total),y:by-size*0.18*K},thickness:Math.max(.5,size*.06*K),color:rgb(ucol.r,ucol.g,ucol.b)});
      }
    }
  }
  VPT.add("text",vpNow()-tt0);
  /* 3) links: external hrefs + internal targets (data-goto = page number) */
  const ctx=doc.context;
  pg.querySelectorAll("a[href^='http'],[data-goto]").forEach(a=>{if(a.dataset.goto&&!pageRefs[+a.dataset.goto-1])return;[...a.getClientRects()].forEach(r=>{if(!r.width)return;
    const rect=[X(r.left),H-Y(r.bottom),X(r.right),H-Y(r.top)];
    const ann=a.dataset.goto?ctx.obj({Type:"Annot",Subtype:"Link",Rect:rect,Border:[0,0,0],Dest:[pageRefs[+a.dataset.goto-1],"Fit"]})
      :ctx.obj({Type:"Annot",Subtype:"Link",Rect:rect,Border:[0,0,0],A:{Type:"Action",S:"URI",URI:L.PDFString.of(a.getAttribute("href"))}});
    page.node.addAnnot(ctx.register(ann))})});
  /* 4) روابط الأسماء: نجمع مواضع بدايات البطاقات ومواضع الأسماء، وتُربط بعد اكتمال كل الصفحات */
  if(col){pg.querySelectorAll("[data-ek]").forEach(e=>{const k=e.dataset.ek;if(col.anchors[k])return;const b=e.getBoundingClientRect();col.anchors[k]={p:col.page,top:H-Y(b.top)+4}});
    pg.querySelectorAll("[data-s],[data-b]").forEach(e=>{if(e.closest("[data-ek]"))return;const key=e.dataset.s?"s:"+e.dataset.s:"b:"+e.dataset.b;
      const rs=[...e.getClientRects()].filter(r=>r.width>0).map(r=>[X(r.left),H-Y(r.bottom),X(r.right),H-Y(r.top)]);if(rs.length)col.refs.push({p:col.page,key,rs})})}
  return page;
}

/* ===== طباعة البطاقة (PDF: غلاف + فهرس + البطاقة) ===== */
const CPF={libs:null,fonts:null,base:"fonts/"};
const CP_H2I="https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js",CP_PDF="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
const CP_AR="U+0600-06FF,U+0750-077F,U+0870-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FEFC",CP_LA="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-200B,U+2012-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
const CP_FONTS=[["PAmiri",400,"Amiri-Regular.ttf",CP_AR,"Amiri-Regular.ttf"],["PAmiri",700,"Amiri-Bold.ttf",CP_AR,"Amiri-Bold.ttf"],["PAmiri",400,"Amiri-Regular.ttf",CP_LA,"Amiri-Regular.ttf"],["PAmiri",700,"Amiri-Bold.ttf",CP_LA,"Amiri-Bold.ttf"],
 ["PPlex",400,"IBMPlexSansArabic-Regular.ttf",CP_AR,"IBMPlexSansArabic-Regular.ttf"],["PPlex",600,"IBMPlexSansArabic-SemiBold.ttf",CP_AR,"IBMPlexSansArabic-SemiBold.ttf"],["PPlex",700,"IBMPlexSansArabic-Bold.ttf",CP_AR,"IBMPlexSansArabic-Bold.ttf"],["PPlex",400,"IBMPlexSansArabic-Regular.ttf",CP_LA,"IBMPlexSansArabic-Regular.ttf"],["PPlex",600,"IBMPlexSansArabic-SemiBold.ttf",CP_LA,"IBMPlexSansArabic-SemiBold.ttf"],["PPlex",700,"IBMPlexSansArabic-Bold.ttf",CP_LA,"IBMPlexSansArabic-Bold.ttf"]];
const cpScript=src=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=()=>no(new Error("lib"));document.head.appendChild(s)});
const cpLibs=()=>vpLibs();
const cpB64=buf=>{let s="";const u=new Uint8Array(buf);for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
const cpFonts=()=>CPF.fonts||(CPF.fonts=(async()=>{CPF.bytes={};let n=0;
  for(const [fam,w,id,rng] of CP_FONTS){try{const r=await fetch(CPF.base+id);if(!r.ok)throw 0;const buf=await r.arrayBuffer();CPF.bytes[id]=new Uint8Array(buf);
    const ff=new FontFace(fam,buf.slice(0),{weight:String(w),unicodeRange:rng});document.fonts.add(ff);await ff.load();n++}catch(e){}}
  if(n<CP_FONTS.length){CPF.fonts=null;throw new Error("fonts")}return n})());

let CPS=null; /* {title,kind,secs:[{t,nodes}],sub} */
function cpCollect(){
  const kids=[...drawer.children].filter(el=>!el.classList.contains("dbar")&&!el.classList.contains("btoc")&&el.tagName!=="NAV"&&!el.classList.contains("sfh")&&!el.hidden);
  const secs=[{t:"التعريف",nodes:[]}];
  kids.forEach(el=>{if(el.tagName==="H4"){const c=el.cloneNode(true);c.querySelectorAll("button,.h4act,.h4c").forEach(x=>x.remove());secs.push({t:c.textContent.replace(/\s*\([^()]*\)\s*$/,"").trim(),nodes:[el]})}else secs[secs.length-1].nodes.push(el)});
  const h2=drawer.querySelector(":scope > h2");
  const out=secs.filter(s=>s.nodes.length);out.forEach(s=>{s.jam=s.nodes[0].id==="sx-jamia"});
  if(out.some(s=>s.jam)){const h=document.createElement("h3");h.className="cpart";h.textContent="عناصر الترجمة";out.push({t:"عناصر الترجمة",nodes:[h],part:true})}
  return {title:h2?h2.textContent.trim():"",kind:CUR&&CUR.k,id:CUR&&CUR.id,secs:out};
}
const cpm=document.getElementById("cpm");
function openCardPrint(){
  if(!CUR)return;CPS=cpCollect();
  $("cpm-name").textContent=(CPS.kind==="s"?"العالم: ":"الكتاب: ")+CPS.title;
  const lbl=(s,i)=>`<label><input type="checkbox" value="${i}" checked> ${esc(s.t)}</label>`;
  if(CPS.secs.some(s=>s.jam)){
    const ji=CPS.secs.findIndex(s=>s.jam);
    $("cpm-secs").innerHTML=`<label class="cpg"><input type="checkbox" id="cpg-j" checked> <b>الترجمة الجامعة</b><small>تُطبع أولاً</small></label>
      <label class="cpg"><input type="checkbox" id="cpg-e" checked> <b>عناصر الترجمة</b><small>التعريف، البيانات الأساسية، الأسرة…</small></label>
      <div class="cpm-sub" id="cpm-sub">${CPS.secs.map((s,i)=>s.jam||s.part?"":lbl(s,i)).join("")}</div>`;
    const ge=$("cpg-e"),sub=$("cpm-sub");
    const sync=()=>{const all=[...sub.querySelectorAll("input")],n=all.filter(i=>i.checked).length;ge.checked=n>0;ge.indeterminate=n>0&&n<all.length;sub.classList.toggle("off",!n)};
    ge.onchange=()=>{sub.querySelectorAll("input").forEach(i=>i.checked=ge.checked);sync()};
    sub.onchange=sync;CPS.sync=sync;
  } else {$("cpm-secs").innerHTML=CPS.secs.map(lbl).join("");CPS.sync=null}
  {const hasRel=relSecs(drawer).length>0;$("cpm-relf").hidden=!hasRel;const cur=(drawer.querySelector(":scope > h4 .relf[aria-pressed=\"true\"]")||drawer.querySelector(":scope > h4[data-relhid]"))?"top":"all";const r=document.querySelector(`input[name="cpm-rel"][value="${cur}"]`);if(r)r.checked=true}
  $("cpm-sum").textContent="";cpm.hidden=false;scrim.hidden=false;$("cpm-go").focus();
  cpLibs().catch(()=>{});cpFonts();
}
function closeCardPrint(){cpm.hidden=true;if(drawer.hidden)scrim.hidden=true}
$("cpm-close").onclick=closeCardPrint;
$("cpm-sall").onclick=()=>{$("cpm-secs").querySelectorAll("input").forEach(i=>i.checked=true);CPS&&CPS.sync&&CPS.sync()};
$("cpm-snone").onclick=()=>{$("cpm-secs").querySelectorAll("input").forEach(i=>i.checked=false);CPS&&CPS.sync&&CPS.sync()};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!cpm.hidden){e.stopPropagation();closeCardPrint()}},true);

/* شجرة الكتاب في الطباعة: تُعاد بعرض الصفحة، وتُستبدل الخطوط المرسومة بعناصر حقيقية يلتقطها راسم PDF */
const BT_PRINT_W=557;
function btPrintTree(w){const cur=w.querySelector(".btn-n.cur");let out=w;
  if(cur&&cur.dataset.b){bookTree.printW=BT_PRINT_W;try{const t=document.createElement("div");t.innerHTML=bookTree(cur.dataset.b);const nw=t.querySelector(".btw");if(nw){out=document.createElement("div");out.className="btw";const lg=t.querySelector(".btl");if(lg)out.appendChild(lg);out.append(...nw.childNodes)}}finally{bookTree.printW=0}}
  out.querySelectorAll(".btarr:not(.nohead)").forEach(a=>{a.innerHTML='<svg class="btah" viewBox="0 0 10 6" aria-hidden="true"><path d="M0 0H10L5 6z"/></svg>'});
  out.querySelectorAll(".btk").forEach(k=>{k.insertAdjacentHTML("afterbegin",'<i class="btkv"></i><i class="btkh"></i>')});
  out.classList.add("btprint");return out}
function btSplit(node){const g=node.querySelector(".btg2");const h=g.querySelector(".btg2h");const rows=[...g.children].filter(c=>c!==h);g.remove();
  const out=[node];if(h){const hd=document.createElement("div");hd.className="btg2h btsplith";hd.innerHTML=h.innerHTML;out.push(hd)}
  rows.forEach(r=>{const w=document.createElement("div");w.className="btg2 btsplit";w.appendChild(r);out.push(w)});return out}
function cpPrep(node,clean){
  if(node.matches&&node.matches("ul.btind,details.bkl,.btl"))return null;
  let n=node.cloneNode(true);
  if(n.classList&&n.classList.contains("btw"))n=btPrintTree(n);
  n.querySelectorAll(".sfh,[hidden],#sfbar,#sfempty").forEach(x=>x.remove());
  if(n.matches&&n.matches("ul.relonly"))n.querySelectorAll(":scope>li:not(.relk)").forEach(x=>x.remove());
  n.querySelectorAll("ul.relonly>li:not(.relk)").forEach(x=>x.remove());
  n.querySelectorAll("button.src").forEach(b=>{const sp=document.createElement("span");sp.className=b.className.replace(/\b(schf|on)\b/g,"");const t=b.getAttribute("data-tip");if(t)sp.setAttribute("data-tip",t.replace(/ — اضغط.*$/,""));sp.textContent=b.textContent;b.replaceWith(sp)});
  n.querySelectorAll("button:not(.lnk):not(.link):not([data-b]):not([data-s]),.btoc,nav,.dbar").forEach(x=>x.remove());
  n.querySelectorAll("details").forEach(d=>d.setAttribute("open",""));
  n.querySelectorAll(".src.tip,.prtip").forEach(t=>{const tip=t.getAttribute("data-tip");t.classList.remove("tip");t.removeAttribute("tabindex");
    if(tip&&!clean&&t.classList.contains("src")){const sm=document.createElement("small");sm.style.cssText="font-weight:400;margin-inline-start:4px";const m=tip.match(/[٠-٩][٠-٩\/،\s]*$/);if(m){sm.textContent=m[0].trim();t.appendChild(sm)}}
    if(t.classList.contains("prtip")){const sm=document.createElement("small");sm.style.cssText="font-weight:600;margin-inline-start:4px";sm.textContent="مطبوع";t.appendChild(sm)}});
  if(clean){if(n.classList&&n.classList.contains("jsrc"))return null;n.querySelectorAll(".ref,small.ref,.xp,.jsrc").forEach(x=>x.remove());n.querySelectorAll("span.num").forEach(x=>{if(/^مدارج ص/.test(x.textContent.trim()))x.remove()})}
  n.querySelectorAll(".fp").forEach((f,i,a)=>{if(i<a.length-1)f.insertAdjacentText("afterend","، ")});
  if(n.id)n.removeAttribute("id");
  return n;
}
function cpItems(secs,clean){
  const items=[];
  secs.forEach((s,si)=>{s.nodes.forEach(node=>{const n=cpPrep(node,clean);if(!n)return;
    if((n.tagName==="UL"||n.tagName==="OL")&&n.children.length>1){const shell=n.cloneNode(false);[...n.children].forEach(li=>items.push({k:"row",shell,nodes:[li],si}))}
    else if(n.tagName==="DL"&&n.children.length>2){const shell=n.cloneNode(false);const ch=[...n.children];for(let i=0;i<ch.length;){const grp=[ch[i++]];while(i<ch.length&&ch[i].tagName==="DD")grp.push(ch[i++]);items.push({k:"row",shell,nodes:grp,si})}}
    else items.push({k:"blk",node:n,si,head:/^H[2-5]$/.test(n.tagName)})})});
  return items;
}
function cpPage(root,cls,hdr){const p=document.createElement("div");p.className="pp"+(cls?" "+cls:"");
  p.innerHTML=`${hdr?`<div class="ph"><span>موسوعة الحنابلة</span><span>${esc(hdr)}</span></div>`:""}<div class="pc drawer"></div><div class="pf"></div>`;root.appendChild(p);return p}
function cpSplitText(node,pc){ /* split an over-tall plain block at a word boundary */
  if(node.children.length)return null;const words=node.textContent.split(" ");if(words.length<8)return null;
  let lo=1,hi=words.length-1,best=0;while(lo<=hi){const mid=(lo+hi)>>1;node.textContent=words.slice(0,mid).join(" ");if(pc.scrollHeight<=pc.clientHeight+1){best=mid;lo=mid+1}else hi=mid-1}
  if(!best)best=Math.max(1,words.length>>1);node.textContent=words.slice(0,best).join(" ");const rest=node.cloneNode(false);rest.textContent=words.slice(best).join(" ");return rest}
const PDF_FIX=[[/★\s*/g,""]];
function pdfFixText(n){if(!n)return;const tw=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let t;while(t=tw.nextNode()){let v=t.nodeValue,o=v;PDF_FIX.forEach(([r,x])=>v=v.replace(r,x));if(v!==o)t.nodeValue=v}}
function cpPaginate(root,items,hdr){items.forEach(it=>{pdfFixText(it.node);(it.nodes||[]).forEach(pdfFixText)});
  const pages=[];let page,pc,curShell=null,curList=null;const secPage={},secAt={};
  const fits=()=>pc.scrollHeight<=pc.clientHeight+1;
  const next=()=>{page=cpPage(root,"",hdr);pc=page.querySelector(".pc");pages.push(page);curShell=null;curList=null};
  next();
  const putRow=it=>{if(curShell!==it.shell){curList=it.shell.cloneNode(false);pc.appendChild(curList);curShell=it.shell}it.nodes.forEach(x=>curList.appendChild(x))};
  for(let i=0;i<items.length;i++){const it=items[i];const before=pages.length;
    if(it.k==="brk"){if(pc.children.length)next();continue}
    if(it.k==="row"){putRow(it);
      if(!fits()&&pc.children.length+curList.children.length>it.nodes.length+1){it.nodes.forEach(x=>x.remove());if(!curList.children.length)curList.remove();next();putRow(it)}}
    else{curShell=null;pc.appendChild(it.node);if(it.node.querySelector&&it.node.querySelector(".btg2[data-pack]"))packBT(pc);
      if(!fits()&&pc.children.length>1){it.node.remove();next();pc.appendChild(it.node)}
      if(!fits()&&it.node.classList&&it.node.classList.contains("btprint")&&it.node.querySelector(".btg2")){const parts=btSplit(it.node);it.node.remove();if(!pc.children.length){pages.pop();page.remove();const lp=pages[pages.length-1];page=lp;pc=lp.querySelector(".pc")}items.splice(i,1,...parts.map(n=>({k:"blk",node:n,si:it.si})));i--;continue}
      let guard=0;while(!fits()&&guard++<20){const rest=cpSplitText(it.node,pc);if(!rest)break;next();pc.appendChild(rest);it.node=rest}}
    /* keep a heading with what follows it */
    if(pages.length>before&&i>0&&items[i-1].k==="blk"&&items[i-1].head){const prevPc=pages[pages.length-2].querySelector(".pc");const h=items[i-1].node;
      if(prevPc.lastElementChild===h&&prevPc.children.length>1){pc.insertBefore(h,pc.firstChild);if(secAt[items[i-1].si]===i-1)secPage[items[i-1].si]=pages.length}}
    if(secPage[it.si]==null&&!it.nosec){secPage[it.si]=pages.length;secAt[it.si]=i}
  }
  return {pages,secPage};
}
async function cpBuild(){
  const btn=$("cpm-go"),sum=$("cpm-sum");
  let pick=[...$("cpm-secs").querySelectorAll("input[value]:checked")].map(i=>+i.value);
  if(CPS.secs.some(s=>s.jam)){const ji=CPS.secs.findIndex(s=>s.jam),pi=CPS.secs.findIndex(s=>s.part);
    const wantJ=$("cpg-j").checked;pick=pick.filter(i=>i!==ji&&i!==pi);
    if(wantJ)pick=(pick.length?[ji,pi]:[ji]).concat(pick)}
  if(!pick.length){sum.textContent="اختر قسماً واحداً على الأقل";return}
  const clean=document.querySelector('input[name="cpm-r"]:checked').value==="c";
  const relTop=(document.querySelector('input[name="cpm-rel"]:checked')||{}).value==="top";
  relApply(drawer,relTop);
  btn.disabled=true;
  const ok=await cpMake(pick,clean,v=>{sum.textContent=v});btn.disabled=false;if(ok)closeCardPrint();
}
async function cpMake(pick,clean,report,part){
  report("جارٍ التجهيز…");
  let root=null,done=false;
  try{
    await cpLibs();await cpFonts();await document.fonts.ready;
    const secs=pick.map(i=>CPS.secs[i]);
    root=document.createElement("div");root.className="pdfroot";root.setAttribute("dir","rtl");root.setAttribute("lang","ar");document.body.appendChild(root);
    /* cover */
    const isS=CPS.kind==="s",ent=isS?SM[CPS.id]:BM[CPS.id];
    const sub=isS?[TBN[tb(ent)],dTxt(ent)?`(${dPfx(ent)}${dTxt(ent)})`:""].filter(Boolean).join(" · ")
      :[ent.ty,SM[ent.a]?`${SM[ent.a].name}${dTxt(SM[ent.a])?` (${dPfx(SM[ent.a])}${dTxt(SM[ent.a])})`:""}`:""].filter(Boolean).join(" · ");
    let hij="";try{hij=new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura-nu-arab",{year:"numeric",month:"long",day:"numeric"}).format(new Date())}catch(e){}
    const cover=cpPage(root,"cover","");cover.querySelector(".pc").remove();cover.querySelector(".pf").remove();
    cover.insertAdjacentHTML("beforeend",`<div class="cb">${isS?"ترجمة":"كتاب"}</div><div class="ci"><div class="ck">موسوعة الحنابلة</div><h1>${esc(CPS.title)}</h1>${part?`<div class="ck" style="font-size:20px;margin:-4px 0 12px">${esc(part)}</div>`:""}<div class="cs">${esc(sub)}</div><div class="cl">من «موسوعة الحنابلة»: قاعدة موحّدة لكتب الحنابلة وعلمائهم${clean?" · طبعة مهذبة بلا إحالات":""}${hij?` · ${hij}`:""}</div></div>`);
    /* toc (placeholder numbers; one row per section) */
    const toc=cpPage(root,"tocp",CPS.title);const tpc=toc.querySelector(".pc");
    const subs=part?secs[0].nodes.filter(n=>n.tagName==="H5"&&!n.classList.contains("sfh")).map(n=>n.textContent.trim()):[];
    tpc.innerHTML=`<h2><span class="sq"></span>المحتويات</h2>`+secs.map((s,i)=>`<div class="tr" data-i="${i}"><span class="t">${esc(s.t)}</span><span class="d"></span><span class="n num">٠٠</span></div>`).join("")+subs.map((t,j)=>`<div class="tr l2" data-h5="${j}"><span class="t">${esc(t)}</span><span class="d"></span><span class="n num">٠٠</span></div>`).join("");
    /* content */
    const items=cpItems(secs,clean);const {pages,secPage}=cpPaginate(root,items,CPS.title);
    const all=[cover,toc,...pages];
    all.forEach((p,i)=>{const f=p.querySelector(".pf");if(f)f.textContent=ar(i+1)});
    const h5p=[];pages.forEach((pg,pi)=>pg.querySelectorAll(".pc > h5").forEach(()=>h5p.push(pi+1)));
    const tgt=r=>r.dataset.h5!=null?(h5p[+r.dataset.h5]||1)+2:(secPage[+r.dataset.i]||1)+2;
    tpc.querySelectorAll(".tr").forEach(r=>{r.querySelector(".n").textContent=ar(tgt(r))});
    /* render (vector) */
    tpc.querySelectorAll(".tr").forEach(r=>r.dataset.goto=tgt(r));
    const doc=await window.PDFLib.PDFDocument.create();doc.setTitle(CPS.title+(part?" — "+part:""));doc.setAuthor("موسوعة الحنابلة");doc.setLanguage("ar");
    const F=await vpFonts(doc,all);const refs=[];
    /* pages must exist before internal links point to them: two passes */
    const pdfPages=[];for(let i=0;i<all.length;i++){report(`صفحة ${ar(i+1)} من ${ar(all.length)}`);await new Promise(r=>setTimeout(r));pdfPages.push(vpPage(doc,F,all[i],[]))}
    /* internal links (toc) are added after all pages exist */
    const ctx=doc.context,pr=toc.getBoundingClientRect(),tpage=pdfPages[1],TH=tpage.getHeight();
    tpc.querySelectorAll("[data-goto]").forEach(r=>{const b=r.getBoundingClientRect();const g=+r.dataset.goto;if(!pdfPages[g-1])return;
      tpage.node.addAnnot(ctx.register(ctx.obj({Type:"Annot",Subtype:"Link",Rect:[(b.left-pr.left)*.75,TH-(b.bottom-pr.top)*.75,(b.right-pr.left)*.75,TH-(b.top-pr.top)*.75],Border:[0,0,0],Dest:[pdfPages[g-1].ref,"Fit"]})))});
    const fname=`${CPS.title.replace(/[\\/:*?"<>|]/g,"")}${part?" - "+part.replace(/[\\/:*?"<>|]/g,""):""}${clean?" - مهذبة":""}.pdf`;const blob=new Blob([await doc.save()],{type:"application/pdf"});
    const dl=window.claude&&window.claude.use?await window.claude.use("downloads"):null;
    if(dl){try{await dl.save({filename:fname,data:blob});say("حُفظ الملف");done=true}catch(e){if(!e||e.code!=="declined")say("تعذّر حفظ الملف")}}
    else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fname;document.body.appendChild(a);a.click();a.remove();done=true}
    report(`${ar(all.length)} صفحة`);
  }catch(e){console.error(e);report(pfFail(e));}
  finally{if(root)root.remove()}
  return done;
}
$("cpm-go").addEventListener("click",cpBuild);
/* طباعة مخصّصة: بطاقات كثيرة في ملف واحد (نفس محرك الطباعة المتجهي) */
async function bpMake(q,o,report){ /* يُنشأ على دفعات: كل دفعة تُرتَّب وتُرسم ثم تُحذف من الذاكرة */
  const tick=()=>new Promise(r=>setTimeout(r));let root=null,root2=null;const relSaved=SET.rel;VPT.reset();const T0=vpNow();let lastY=0;SET.rel=pfv("pf-rel")==="top"?"top":"all";
  try{
    report("جارٍ تحميل الخطوط…",0);await cpLibs();await cpFonts();await document.fonts.ready;
    const keep=(list,set,t)=>{const k=pfKeyOf(list,t);return k<0?true:set.has(k)};
    NOPUSH=true;const ttl=o.title||"طباعة مخصّصة",title="موسوعة الحنابلة";
    const units=[];
    const partU=(t,key)=>units.push({t,key,l:1,part:1,make:()=>{const h=document.createElement("h3");h.className="cpart";h.textContent=t;h.dataset.ek=key;return [{k:"brk",si:key},{k:"blk",node:h,si:key,head:true}]}});
    const entU=(kind,id)=>{const key=kind+":"+id;units.push({key,l:2,kind,id,body:()=>{kind==="s"?showSch(id):showBook(id);const c=cpCollect();
      let secs=c.secs.filter(x=>!x.part).filter(x=>x.jam?(kind==="s"&&q.sS.has(1)):keep(kind==="s"?PF_S:PF_B,kind==="s"?q.sS:q.sB,x.t));
      if(!secs.length)return [];
      let head;const ta=secs.find(x=>x.t==="التعريف");
      if(ta&&ta.nodes[0]&&ta.nodes[0].tagName==="H2"){head=ta.nodes[0];ta.nodes=ta.nodes.slice(1);if(!ta.nodes.length)secs=secs.filter(x=>x!==ta)}
      else{head=document.createElement("h2");const e=kind==="s"?SM[id]:BM[id];head.textContent=(kind==="s"?e.name:e.t)+(kind==="s"&&dTxt(e)?` (${dPfx(e)}${dTxt(e)})`:"")}
      const jm=secs.filter(x=>x.jam);secs=[{t:"_h",nodes:[head]}].concat(jm,secs.filter(x=>!x.jam));
      const out=[];cpItems(secs,o.clean).forEach(it=>{it.si=key;out.push(it)});if(out[0]&&out[0].node)out[0].node.dataset.ek=key;return out},
      make(first){let b=this.cache;this.cache=null;if(!b){const t0=vpNow();b=this.body();VPT.add("build",vpNow()-t0)}if(!b.length)return [];
        const out=[];if(o.brk)out.push({k:"brk",si:key});else if(!first)out.push({k:"blk",node:Object.assign(document.createElement("div"),{className:"entsep"}),si:key,nosec:1});return out.concat(b)}})};
    const ixU=k=>{const key="x:"+k;units.push({t:IXDEF[k].t,key,l:2,ix:1,make:()=>{const parts=ixPrintNodes(k);parts[0].head.dataset.ek=key;const out=[{k:"brk",si:key},{k:"blk",node:parts[0].head,si:key,head:true}];
      parts.slice(1).forEach(p=>{if(p.blk){out.push({k:"blk",node:p.blk,si:key});return}out.push({k:"blk",node:p.h4,si:key,head:true});const shell=p.ul.cloneNode(false);[...p.ul.children].forEach(li=>out.push({k:"row",shell,nodes:[li],si:key}))});return out}})};
    if(q.S.length){partU("العلماء","PS");q.S.forEach(s=>entU("s",s.id))}
    if(q.B.length){partU("الكتب","PB");q.B.forEach(b=>entU("b",b.id))}
    if((o.ix||[]).length){partU("الفهارس","PX");o.ix.forEach(ixU)}
    /* مرور أول: أي البطاقات لها محتوى، وعنوانها في المحتويات */
    const ents=units.filter(u=>u.kind);let done=0,cachedN=0;
    const probe=u=>{const t0=vpNow();const b=u.body();VPT.add("probe",vpNow()-t0);if(b.length&&cachedN<VP_CACHE_CAP){u.cache=b;cachedN+=b.length}return b.length};
    for(const u of ents){probe(u)?(u.t=(()=>{const h=drawer.querySelector(":scope > h2");return h?h.textContent.trim():""})()):(u.skip=1);if(++done%25===0){report(`فحص البطاقات ${ar(done)} من ${ar(ents.length)}`,done/ents.length*0.1);await tick()}}
    const U=units.filter(u=>!u.skip);
    /* الغلاف والمحتويات أولاً (أرقام مؤقتة) لمعرفة عدد صفحاتها */
    root2=document.createElement("div");root2.className="pdfroot"+(o.nolink?" paper":"");root2.setAttribute("dir","rtl");root2.setAttribute("lang","ar");document.body.appendChild(root2);
    let hij="";try{hij=new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura-nu-arab",{year:"numeric",month:"long",day:"numeric"}).format(new Date())}catch(e){}
    let cover=null;if(o.cover){cover=cpPage(root2,"cover","");cover.querySelector(".pc").remove();cover.querySelector(".pf").remove();
      cover.insertAdjacentHTML("beforeend",`<div class="cb">${o.title?"كتاب":"طباعة"}</div><div class="ci"><div class="ck">موسوعة الحنابلة</div><h1>${esc(ttl)}</h1><div class="cs">${[q.S.length?`${ar(q.S.length)} عالماً`:"",q.B.length?`${ar(q.B.length)} كتاباً`:"",(o.ix||[]).length?`${ar(o.ix.length)} فهرساً`:""].filter(Boolean).join(" و")}</div><div class="cl">من «موسوعة الحنابلة»: قاعدة موحّدة لكتب الحنابلة وعلمائهم${o.clean?" · طبعة مهذبة بلا إحالات":""}${hij?` · ${hij}`:""}</div></div>`)}
    const tocPages=[];if(o.toc){let tp=cpPage(root2,"tocp",title),tpc=tp.querySelector(".pc");tpc.innerHTML=`<h2><span class="sq"></span>المحتويات</h2>`;tocPages.push(tp);
      for(const r of U){const d=document.createElement("div");d.className="tr"+(r.l===2?" l2":"");d.dataset.k=r.key;d.innerHTML=`<span class="t">${esc(r.t)}</span><span class="d"></span><span class="n num">٠٠٠</span>`;tpc.appendChild(d);
        if(tpc.scrollHeight>tpc.clientHeight+1){d.remove();tp=cpPage(root2,"tocp",title);tpc=tp.querySelector(".pc");tocPages.push(tp);tpc.appendChild(d)}}}
    const front=[...(cover?[cover]:[]),...tocPages],off=front.length;
    const doc=await window.PDFLib.PDFDocument.create();doc.setTitle("موسوعة الحنابلة — "+ttl);doc.setAuthor("موسوعة الحنابلة");doc.setLanguage("ar");
    report("تضمين الخطوط…",0.12);const tf0=vpNow();const F=await vpFonts(doc,null);VPT.add("fonts",vpNow()-tf0);
    /* المحتوى على دفعات */
    const secPage={};let pageNo=off,chunk=[],first=true,est=0;const CH=1600;const COL={anchors:{},refs:[],page:0};
    const flush=async()=>{if(!chunk.length)return;root=document.createElement("div");root.className="pdfroot"+(o.nolink?" paper":"");root.setAttribute("dir","rtl");root.setAttribute("lang","ar");document.body.appendChild(root);
      if(chunk[0].k==="brk")chunk.shift();
      const tp0=vpNow();const {pages,secPage:sp}=cpPaginate(root,chunk,ttl);VPT.add("paginate",vpNow()-tp0);chunk=[];
      if(o.nolink)root.querySelectorAll("a").forEach(a=>{const x=document.createElement("span");x.className=a.className;x.innerHTML=a.innerHTML;a.replaceWith(x)});
      for(const k in sp)if(secPage[k]==null)secPage[k]=pageNo+sp[k];
      /* الكتابة كلها أولاً ثم القراءة: لا تعديل على الصفحات أثناء الرسم */
      pages.forEach((pg,i)=>{const f=pg.querySelector(".pf");if(f)f.textContent=ar(pageNo+i+1)});
      for(let i=0;i<pages.length;i++){if(vpNow()-lastY>150){report(`رسم الصفحة ${ar(pageNo+i+1)}`,0.15+0.83*Math.min(1,done2/U.length));await tick();lastY=vpNow()}COL.page=pageNo+i+1;vpPage(doc,F,pages[i],[],COL)}
      pageNo+=pages.length;root.remove();root=null;await tick()};
    let done2=0;
    for(let i=0;i<U.length;i++){const u=U[i];if((u.part||u.ix)&&chunk.length)await flush();
      const its=u.make(first);first=false;chunk.push(...its);done2++;
      if(i%10===0){report(`تجهيز ${ar(done2)} من ${ar(U.length)}`,0.15+0.83*done2/U.length);await tick()}
      if(chunk.length>=CH||u.ix)await flush()}
    await flush();NOPUSH=false;closeDrawer();
    /* أرقام المحتويات ثم رسم الغلاف والمحتويات ونقلها إلى أول الملف */
    front.forEach((p,i)=>{const f=p.querySelector(".pf");if(f)f.textContent=ar(i+1)});
    const links=[];tocPages.forEach(tp=>{const pr=tp.getBoundingClientRect();tp.querySelectorAll(".tr").forEach(r=>{const an=COL.anchors[r.dataset.k],g=an?an.p:secPage[r.dataset.k]||off+1;r.querySelector(".n").textContent=ar(g);const b=r.getBoundingClientRect();links.push({tp:front.indexOf(tp),g,top:an?an.top:null,rect:[(b.left-pr.left)*.75,(b.bottom-pr.top)*.75,(b.right-pr.left)*.75,(b.top-pr.top)*.75]})})});
    const fp=front.map(p=>vpPage(doc,F,p,[]));const nAll=doc.getPageCount();
    for(let i=0;i<fp.length;i++){doc.removePage(nAll-fp.length+i-i);}
    fp.forEach((pg,i)=>doc.insertPage(i,pg));
    const P=doc.getPages(),ctx=doc.context;links.forEach(l=>{const pg=P[l.tp],dst=P[l.g-1];if(!pg||!dst)return;const H=pg.getHeight();pg.node.addAnnot(ctx.register(ctx.obj({Type:"Annot",Subtype:"Link",Rect:[l.rect[0],H-l.rect[1],l.rect[2],H-l.rect[3]],Border:[0,0,0],Dest:l.top!=null?[dst.ref,"XYZ",null,l.top,null]:[dst.ref,"Fit"]})))});
    /* روابط الأسماء إلى بطاقاتها داخل الملف */
    if(!o.nolink)COL.refs.forEach(r=>{const an=COL.anchors[r.key];if(!an)return;const pg=P[r.p-1],dst=P[an.p-1];if(!pg||!dst)return;
      r.rs.forEach(rc=>pg.node.addAnnot(ctx.register(ctx.obj({Type:"Annot",Subtype:"Link",Rect:rc,Border:[0,0,0],Dest:[dst.ref,"XYZ",null,an.top,null]}))))});
    report("حفظ الملف…",0.99);
    const fname=o.fname||`موسوعة الحنابلة - طباعة مخصصة${o.clean?" - مهذبة":""}.pdf`;const ts0=vpNow();const blob=new Blob([await doc.save()],{type:"application/pdf"});VPT.add("save",vpNow()-ts0);const TT=vpNow()-T0;
    const dl=window.claude&&window.claude.use?await window.claude.use("downloads"):null;
    if(dl){try{await dl.save({filename:fname,data:blob});say("حُفظ الملف")}catch(e){if(!e||e.code!=="declined")say("تعذّر حفظ الملف")}}
    else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fname;document.body.appendChild(a);a.click();a.remove()}
    {const t=VPT.t,mm=ms=>{const s=Math.round(ms/1000);return ar(Math.floor(s/60))+":"+ar(s%60).padStart(2,"٠")},
      rows=[["probe","فحص البطاقات"],["build","بناء البطاقات"],["paginate","تقسيم الصفحات"],["fonts","تضمين الخطوط"],["boxes","الخلفيات والحدود"],["text","النصوص"],["shape","منها تشكيل الكلمات"],["save","حفظ الملف"]],
      hr=VPT.hit+VPT.miss?Math.round(100*VPT.hit/(VPT.hit+VPT.miss)):0;
      const tbl={};rows.forEach(([k,n])=>{if(t[k]!=null)tbl[n]=(t[k]/1000).toFixed(1)+" ث"});tbl["المجموع"]=(TT/1000).toFixed(1)+" ث";tbl["إعادة استخدام التشكيل"]=hr+"%";
      console.table(tbl);window.__pdfTimings=Object.assign({total:TT,pages:doc.getPageCount(),hit:VPT.hit,miss:VPT.miss},t);
      report(`تم: ${ar(doc.getPageCount())} صفحة في ${mm(TT)} د — `+rows.filter(([k])=>t[k]>=500).map(([k,n])=>`${n} ${mm(t[k])}`).join("، ")+`، وأُعيد استخدام تشكيل ${ar(hr)}٪ من الكلمات`,1)}
  }catch(e){console.error(e);report(pfFail(e),null)}
  finally{NOPUSH=false;SET.rel=relSaved;if(root)root.remove();if(root2)root2.remove()}
}


/* ===== البدء ===== */
document.querySelectorAll("#lg-star").forEach(e=>e.innerHTML=SVG_STAR);document.querySelectorAll("#lg-book").forEach(e=>e.innerHTML=SVG_BOOK);
/* الكتب أولاً؛ العلماء والأمثلة تُحسب عند فتح تبويبها أو في أول وقت فراغ، حتى لا يطول انتظار الصفحة الأولى */
FB.update(true);renderTree();
(function(){let v=null;try{const h=(location.hash||"").slice(1);if(VIEWS.includes(h))v=h}catch(e){}
  if(!v)try{v=localStorage.getItem("madarij-view")}catch(e){}
  if(v&&VIEWS.includes(v))showView(v)})();
document.body.classList.remove("loading");
/* بقية البيانات تُحمَّل الآن في الخلفية، والقوائم تعمل في أثناء ذلك */
if(FULLP)FULLP.start();
{const idle=window.requestIdleCallback||(f=>setTimeout(f,300));
 idle(()=>{try{FS.ensure()}catch(e){console.error(e)}idle(()=>{try{FE.ensure()}catch(e){console.error(e)}})})}
/* ===== الإعدادات (٢٠٢٦-١٠-٢٢) ===== */
const SVG_BACK=`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>`;
const SET_SCH=[["jamia","الترجمة الجامعة"],["note","التعريف"],["basic","البيانات الأساسية"],["fam","الأسرة"],["kh","صفاته الخُلقية"],["so","علاقاته الاجتماعية"],["ib","عبادته وزهده"],["t","شيوخه"],["st","تلامذته"],["works","كتبه في الموسوعة"],["tg","الكتب التي درّسها"],["po","المناصب والوظائف"],["jr","رحلاته"],["mi","جوانب متنوعة من سيرته"],["df","اختلاف الروايات والمصادر"],["cov","عن هذه الترجمة"]];
const SET_BK=[["def","التعريف"],["nisba","نسبته"],["mak","مكانته وثناء العلماء"],["manhaj","منهجه ومصادره"],["mss","نسخه الخطية"],["tab","طبعاته"],["built","شجرة الكتاب وما بُني عليه"],["faw","فوائد"],["sib","للمؤلف أيضاً"],["ex","أمثلة فقهية من مدارج"]];
const SETDEF={sch:{},bk:{},refs:1,dt:1,theme:"system",cards:1,filters:1,tl:1,rel:"all",tview:"l",torder:[]};
let SET=(()=>{try{return Object.assign({},SETDEF,JSON.parse(localStorage.getItem("madarij-set")||"{}"))}catch(e){return Object.assign({},SETDEF)}})();
const saveSet=()=>{try{localStorage.setItem("madarij-set",JSON.stringify(SET))}catch(e){}};
if(TMODE==null){TMODE=["l","g","c"].includes(SET.tview)?SET.tview:"l";try{renderTree()}catch(e){console.error(e)}}
const showSec=(grp,k)=>SET[grp][k]!==0;
function applyGlobalPrefs(){
  const r=document.documentElement;
  if(SET.theme==="system")r.removeAttribute("data-theme");else r.setAttribute("data-theme",SET.theme);
  document.body.classList.toggle("norefs",!SET.refs);
  document.body.classList.toggle("nodt",SET.dt===0);
  document.body.classList.toggle("nocards",!SET.cards);
  document.body.classList.toggle("nofilters",!SET.filters);
  document.body.classList.toggle("notl",!SET.tl);
}
function relSecs(root){return [...root.querySelectorAll(":scope > h4")].filter(h=>h.id==="sx-t"||h.id==="sx-st"||/^(شيوخه|تلاميذه|تلامذته)/.test(h.textContent.trim()))}
function relApply(root,top){relSecs(root).forEach(h=>{const b=h.querySelector(".relf");
  if(b){if((b.getAttribute("aria-pressed")==="true")!==top)b.click()}
  else if(top){if(!h.hidden){hideFrom(h);h.dataset.relhid="1";root.querySelectorAll(`.btoc [data-jump="${h.id}"]`).forEach(x=>{x.hidden=true;x.dataset.relhid="1"})}}
  else if(h.dataset.relhid){showFrom(h);delete h.dataset.relhid;root.querySelectorAll(`.btoc [data-jump="${h.id}"][data-relhid]`).forEach(x=>{x.hidden=false;delete x.dataset.relhid})}})}
function showFrom(h){h.hidden=false;let n=h.nextElementSibling;while(n&&!(n.tagName==="H4"||n.matches(".h3stop"))){n.hidden=false;n=n.nextElementSibling}}
function hideFrom(h){h.hidden=true;let n=h.nextElementSibling;while(n&&!(n.tagName==="H4"||n.matches(".h3stop"))){n.hidden=true;n=n.nextElementSibling}}
function applyCardPrefs(){
  if(!CUR)return;
  const root=drawer;
  if(CUR.k==="s"){
    if(SET.rel==="top")relApply(root,true);
    SET_SCH.forEach(([k])=>{if(showSec("sch",k))return;
      if(k==="note"){root.querySelectorAll(":scope > .note").forEach(e=>e.hidden=true);return}
      const h=root.querySelector("#sx-"+k);if(h)hideFrom(h);
      root.querySelectorAll(`.btoc [data-jump="sx-${k}"]`).forEach(b=>b.hidden=true);
      if(k==="jamia")root.querySelectorAll(".jamb").forEach(b=>b.hidden=true);
    });
  }else if(CUR.k==="b"){
    SET_BK.forEach(([k])=>{if(showSec("bk",k))return;const h=root.querySelector("#bx-"+k);if(h)hideFrom(h);root.querySelectorAll(`.btoc [data-jump="bx-${k}"]`).forEach(b=>b.hidden=true)});
  }
}
function setUI(){
  const chk=(id,list,grp)=>{$(id).innerHTML=list.map(([k,l])=>`<label class="srow"><span class="stx"><b>${l}</b></span><input type="checkbox" class="sw" data-g="${grp}" data-k="${k}"${showSec(grp,k)?" checked":""}></label>`).join("")};
  chk("set-sch",SET_SCH,"sch");chk("set-bk",SET_BK,"bk");
  $("setp").querySelectorAll("input[data-key]").forEach(c=>{c.checked=c.dataset.key==="dt"?SET.dt!==0:!!SET[c.dataset.key]});
  $("set-torder").innerHTML=tgRoots().map(r=>`<li class="sordi" data-r="${r}"><span class="sordh" tabindex="0" role="button" aria-label="نقل «${esc(BM[r].t)}» (الأسهم أعلى وأسفل)" title="اسحب لتغيير الترتيب">☰</span><span class="sordt">${esc(BM[r].t)}</span><span class="sordn num">${ar(tgSize(r).size)}</span></li>`).join("");
  [["set-theme","theme"],["set-rel","rel"],["set-tview","tview"]].forEach(([id,key])=>{
    $(id).querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v)===String(SET[key])))});
}
let SETTAB=(()=>{try{return localStorage.getItem("madarij-settab")||"view"}catch(e){return "view"}})();
function setTab(t){SETTAB=t;try{localStorage.setItem("madarij-settab",t)}catch(e){}
  $("setp").querySelectorAll(".stabs [role=tab]").forEach(b=>{const on=b.dataset.t===t;b.setAttribute("aria-selected",String(on));b.tabIndex=on?0:-1});
  $("setp").querySelectorAll(".spn").forEach(p=>p.hidden=p.id!=="spn-"+t)}
function rerenderCard(){if(CUR&&!drawer.hidden){NOPUSH=true;CUR.k==="b"?showBook(CUR.id):showSch(CUR.id);NOPUSH=false}}
$("set-open").addEventListener("click",()=>{setUI();setTab(SETTAB);$("setp").hidden=false;document.body.classList.add("noscroll");$("set-close").focus()});
const setClose=()=>{$("setp").hidden=true;document.body.classList.remove("noscroll");$("set-open").focus()};
$("set-close").addEventListener("click",setClose);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("setp").hidden)setClose()});
$("setp").addEventListener("change",e=>{const k=e.target.closest("input[data-key]");if(k){SET[k.dataset.key]=k.checked?1:0;saveSet();applyGlobalPrefs();const d=document.getElementById("dtog"),r=document.getElementById("rtog");if(d)d.setAttribute("aria-pressed",String(SET.dt!==0));if(r)r.setAttribute("aria-pressed",String(!!SET.refs));return}
  const c=e.target.closest("input[data-g]");if(!c)return;SET[c.dataset.g][c.dataset.k]=c.checked?1:0;saveSet();rerenderCard()});
$("setp").querySelector(".stabs").addEventListener("click",e=>{const b=e.target.closest("[role=tab]");if(b)setTab(b.dataset.t)});
$("setp").querySelector(".stabs").addEventListener("keydown",e=>{const L=[...$("setp").querySelectorAll(".stabs [role=tab]")],i=L.findIndex(b=>b.dataset.t===SETTAB);let n=null;if(e.key==="ArrowLeft")n=(i+1)%L.length;else if(e.key==="ArrowRight")n=(i-1+L.length)%L.length;else if(e.key==="Home")n=0;else if(e.key==="End")n=L.length-1;if(n==null)return;e.preventDefault();setTab(L[n].dataset.t);L[n].focus()});
$("set-reset").addEventListener("click",()=>{const th=SET.theme;SET=Object.assign({},SETDEF,{sch:{},bk:{}});saveSet();applyGlobalPrefs();setUI();rerenderCard()});
$("setp").addEventListener("click",e=>{
  const a=e.target.closest("[data-all],[data-none]");
  if(a){const id=a.dataset.all||a.dataset.none,grp=id==="set-sch"?"sch":"bk",on=!!a.dataset.all;(grp==="sch"?SET_SCH:SET_BK).forEach(([k])=>SET[grp][k]=on?1:0);saveSet();setUI();rerenderCard();return}
  const b=e.target.closest(".seg button");if(!b)return;
  const key={"set-theme":"theme","set-rel":"rel","set-tview":"tview"}[b.parentElement.id];if(!key)return;
  SET[key]=(key==="theme"||key==="rel"||key==="tview")?b.dataset.v:+b.dataset.v;saveSet();applyGlobalPrefs();setUI();if(key==="rel")rerenderCard();if(key==="tview"){TMODE=SET.tview;renderTree()}
});
/* سحب وإفلات ترتيب المتون (مؤشر/لمس، ولوحة مفاتيح) */
{const ol=$("set-torder");const saveOrd=()=>{SET.torder=[...ol.children].map(li=>li.dataset.r);saveSet();renderTree()};let drag=null;
  ol.addEventListener("pointerdown",e=>{const h=e.target.closest(".sordh");if(!h)return;e.preventDefault();drag=h.closest("li");drag.classList.add("drag");h.setPointerCapture(e.pointerId)});
  ol.addEventListener("pointermove",e=>{if(!drag)return;const y=e.clientY;const sib=[...ol.children].filter(li=>li!==drag);const nx=sib.find(li=>{const r=li.getBoundingClientRect();return y<r.top+r.height/2});nx?ol.insertBefore(drag,nx):ol.appendChild(drag);
    const sr=$("setp").getBoundingClientRect();if(y<sr.top+70)$("setp").scrollTop-=12;else if(y>sr.bottom-50)$("setp").scrollTop+=12});
  const end=()=>{if(!drag)return;drag.classList.remove("drag");drag=null;saveOrd()};ol.addEventListener("pointerup",end);ol.addEventListener("pointercancel",end);
  ol.addEventListener("keydown",e=>{const h=e.target.closest(".sordh");if(!h||(e.key!=="ArrowUp"&&e.key!=="ArrowDown"))return;e.preventDefault();const li=h.closest("li");if(e.key==="ArrowUp"&&li.previousElementSibling)ol.insertBefore(li,li.previousElementSibling);else if(e.key==="ArrowDown"&&li.nextElementSibling)ol.insertBefore(li.nextElementSibling,li);h.focus();saveOrd()});
  $("set-tord-reset").addEventListener("click",()=>{SET.torder=[];saveSet();setUI();renderTree()})}
applyGlobalPrefs();
{const hdr=document.querySelector("header.top"),nv=hdr.querySelector("nav.tabs"),fit=()=>{hdr.classList.remove("nocount");if(nv.scrollWidth>nv.clientWidth+1)hdr.classList.add("nocount")},setH=()=>{fit();document.documentElement.style.setProperty("--hh",hdr.offsetHeight+"px")};setH();window.addEventListener("resize",setH);try{document.fonts.ready.then(setH)}catch(e){}}
{const pt=document.getElementById("pgtop");window.addEventListener("scroll",()=>{pt.hidden=window.scrollY<500},{passive:true});pt.onclick=()=>window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
drawer.addEventListener("scroll",()=>{const t=document.getElementById("dtop");if(t)t.hidden=drawer.scrollTop<400},{passive:true});


/* ===== الفهارس الموضوعية (٢٠٢٦-١٠-٢٣) ===== */
const IXN=t=>norm(String(t||"")).replace(/^ال/,"");
const IX_GROUPS=[["فهارس العلماء",["alam","kuna","alqab","thana","tabaqat","buldan","kharita","rihal","manasib","madaris","buyut","shuyukh","masail","nisa","sira"]],["فهارس الكتب",["anawin","fnun","mutun","hal","dur","muhaqqiq","talaqqi","salasil","qurun"]],["الفهارس العامة",["amthila","masadir","sinin"]]];
const IXDEF={};let IXCUR=null,IXBUILT={};
const ixRef=x=>x?` <small class="ref">(${A(x)})</small>`:"";
const ixWho=(id,extra,ref)=>{const s=SM[id];return s?`<li${extra?` data-hl="${esc(String(extra).replace(/<[^>]+>/g,"").slice(0,80))}"`:""}>${sLink(s)}${extra?` — ${A(extra)}`:""}${ixRef(ref)}</li>`:""};
const sByD=(a,b)=>((SM[a]?.d??9999)-(SM[b]?.d??9999));
function ixAdd(m,k,v){if(!k)return;(m[k]=m[k]||[]).push(v)}
/* ١ الأعلام */
IXDEF.alam={t:"فهرس الأعلام",d:"العلماء مرتبين ترتيباً هجائياً بالاسم المختصر، وتحت كل اسم اسمه الكامل.",build(){const g={};DATA.S.forEach(s=>{const k=IXN(s.name).charAt(0)||"؟";ixAdd(g,k,s.id)});return Object.keys(g).sort((a,b)=>a.localeCompare(b,"ar")).map(k=>({k,items:g[k].sort((a,b)=>IXN(SM[a].name).localeCompare(IXN(SM[b].name),"ar")).map(id=>({id,x:bioOf(id).fn&&bioOf(id).fn!==SM[id].name?bioOf(id).fn:""}))}))}};
const KUNA_RX=/(?:^|[\s،(«])((?:أبو|أبي|أبا|أم) (?:عبد |بكر|محمد)?[^\s،()»؛.]+)/g, LAQAB_RX=/([^\s،()«»؛.]+ الدين)/g;
function ixKL(rx){const g={};DATA.S.forEach(s=>{const b=bioOf(s.id),x=b.x||{};const txt=[s.name,x.kn,b.fn].filter(Boolean).join("، ");const seen=new Set();let m;rx.lastIndex=0;while((m=rx.exec(txt))){let k=m[1].replace(/^أبي |^أبا /,"أبو ").replace(/\s+$/,"");if(rx===LAQAB_RX&&/^و/.test(k)&&!/^(وجيه|ولي|وحيد|وفي) الدين/.test(k))k=k.slice(1);if(k.split(" ").length<2||seen.has(k)||(rx===LAQAB_RX&&/^(أحمد|محمد|علي|عمر|عثمان|عبد|بن|ابن|حسن|حسين|إبراهيم|يوسف|سليمان)$/.test(k.split(" ")[0])))continue;seen.add(k);ixAdd(g,k,s.id)}});
  return Object.keys(g).sort((a,b)=>IXN(a).localeCompare(IXN(b),"ar")).map(k=>({k,items:g[k].sort(sByD).map(id=>({id}))}))}
IXDEF.kuna={t:"فهرس الكنى",d:"كل كنية وردت للعلماء، ومن كُنّي بها.",build:()=>ixKL(KUNA_RX)};
IXDEF.alqab={t:"فهرس الألقاب",d:"الألقاب المضافة إلى «الدين» (موفق الدين، تقي الدين…)، ومن لُقّب بها.",build:()=>ixKL(LAQAB_RX)};
/* ٢ الطبقات والوفيات */
IXDEF.tabaqat={t:"فهرس الطبقات والوفيات",d:"الطبقات، ثم القرون، ثم سنوات الوفاة ومن مات فيها.",build(){const g={};DATA.S.forEach(s=>{const k=s.d?`${TBN[tb(s)]} — القرن ${ar(Math.floor((s.d-1)/100)+1)}`:"بلا سنة وفاة";ixAdd(g,k,s.id)});
  const order=k=>k==="بلا سنة وفاة"?99999:Math.min(...g[k].map(id=>SM[id].d||99999));return Object.keys(g).sort((a,b)=>order(a)-order(b)).map(k=>({k,items:g[k].sort(sByD).map(id=>({id}))}))}};
/* ٣ البلدان */
const IX_REG=[["العراق",["بغداد","البصرة","الموصل","العراق","الكوفة","سامراء","واسط","عكبرا","الأنبار","صرصر","سوق الشيوخ","دقوقا","دير العاقول","الدجيل","الحلة","تكريت","بعقوبا","المدائن","إسكاف","العسكر","فم الصلح","إربل","سنجار","عانة","الزبير","واقصة","حربي"]],
 ["سوريا",["دمشق","حلب","حمص","حماة","جبلة","حوران","الرقة","الرحبة","رأس العين","صالحية دمشق","دوما"]],
 ["فلسطين",["بيت المقدس","القدس","نابلس","الرملة","الخليل","غزة","صفد","طبرية","عكا","مردا","جماعيل","سفارين","عنبتا"]],
 ["لبنان",["بعلبك","طرابلس","البقاع"]],["الأردن",["عجلون"]],
 ["مصر",["مصر","الإسكندرية","دمياط","الصعيد","قوص","المحلة"]],
 ["السعودية",["مكة","المدينة المنورة","الحجاز","الطائف","الحرمين","فيد","الربذة","جدة","نجد","عنيزة","الأحساء","العيينة","سدير","الدرعية","شقراء","القصيم","ثرمداء","المذنب","الضبط","أثيفية","وادي النظيم","القرائن","الخبراء","الرياض","بريدة","حريملاء","الزلفي","المجمعة","حائل"]],
 ["اليمن",["اليمن","صنعاء","زبيد"]],["الكويت",["الكويت"]],["البحرين",["البحرين"]],["قطر",["قطر","الزبارة"]],
 ["تركيا",["حران","آمد","الرها","طرسوس","المصيصة","أذنة","عين زربة","أنطاكية","بلاد الروم","الثغور"]],
 ["إيران",["أصبهان","الري","همذان","نيسابور","طوس","جرجان","كرمان","فارس","فسا","شيراز","تبريز","أذربيجان","الجبال","جيلان","زنجان","تستر","الكرج","قومس","طبرستان","قهستان","الأهواز","عبادان","سجستان"]],
 ["أفغانستان",["بلخ","هراة","جوزجان","بوشنج","الطالقان","بغلان"]],["تركمانستان",["مرو","نسا","سرخس","فربر"]],["أوزبكستان",["بخارى","سمرقند","دبوسية","نخشب","فرغانة","ترمذ"]],
 ["الهند",["الهند"]],["السودان",["السودان"]],["إثيوبيا",["الحبشة"]],["ليبيا",["برقة"]],["إسبانيا",["قرطبة"]],
 ["أقاليم تاريخية",["الشام","بلاد الشام","خراسان","الجزيرة"]]];
const ixReg=p=>{const n=IXN(p);for(const [r,list] of IX_REG)if(list.some(c=>{const m=IXN(c);return n===m||n.startsWith(m+" ")}))return r;return "بلدان أخرى"};
const PL_ALIAS={"القدس":"بيت المقدس","الأرض المقدسة":"بيت المقدس","المدينة":"المدينة المنورة","المدينة النبوية":"المدينة المنورة","المدينة الشريفة":"المدينة المنورة","مكة المشرفة":"مكة","مكة المكرمة":"مكة","الحج":"مكة","سامرا":"سامراء","سر من رأى":"سامراء","الديار المصرية":"مصر","ديار مصر":"مصر","صنعاء اليمن":"صنعاء","الصالحية":"صالحية دمشق","قلعة تكريت":"تكريت","الروم":"بلاد الروم","أرض الروم":"بلاد الروم","الثغر":"الثغور","العراقين":"العراق","مدن العراق":"العراق","بلدان الجزيرة":"الجزيرة"};
const PL_NOT=/^(الآفاق|البلاد|البلدان|بلدان كثيرة|أقاصي البلاد|غير|نواحي|الأمصار|الأقاليم|طلب|الغزو|سياحة|البحر|البر|البادية|سفر|المشرق|المغرب|كثير|سائر|عدة|بلاده|بلده)/;
const PL_PERSON=/(^|\s)(بن|ابن|ابنه|ابنة|بنت|الشيخ|أبي|أبو|أبا|الإمام|القاضي)(\s|$)|^(أحمد|محمد|عبد|إسحاق|وكيع|علي|عمر|عثمان)(\s|$)/;
const PL_PARENT={"طريق مكة":["مكة","في طريق مكة"],"عرفة":["مكة","عرفة"],"منى":["مكة","منى"],"صالحية دمشق":["دمشق","صالحية دمشق"],"جبل قاسيون":["دمشق","جبل قاسيون"],"قاسيون":["دمشق","جبل قاسيون"],"المزة":["دمشق","المزة"],"دوما":["دمشق","دوما"],"جماعيل":["نابلس","جماعيل"],"مردا":["نابلس","مردا"],"عنبتا":["نابلس","عنبتا"],"كفر لبد":["نابلس","كفر لبد"],"جراع":["نابلس","جراع"],"سفارين":["نابلس","سفارين"],"برزبين":["بغداد","برزبين"],"الحربية":["بغداد","الحربية"],"باب الأزج":["بغداد","باب الأزج"],"الرصافة":["بغداد","الرصافة"],"الكرخ":["بغداد","الكرخ"],"المحلة الكبرى":["مصر","المحلة"],"بغلان":["بلخ","بغلان"],"بابسير":["الأهواز","بابسير"],"مرو الروذ":["مرو","مرو الروذ"],"القاهرة":["مصر","القاهرة"],"الفسطاط":["مصر","الفسطاط"]};
const plTop=c=>PL_PARENT[c]?PL_PARENT[c][0]:c;
const PL_WAW=["واسط","واقصة","وادي","والان"];
function ixPlaces(str){const out=[];String(str||"").replace(/\(.*?\)/g,"").split(/[،,؛/]|\s+ثم\s+|\s+أو\s+|\s+إلى\s+|←/).forEach(seg=>{seg=seg.trim();const ci=seg.indexOf(":");if(ci>=0)seg=seg.slice(ci+1).trim();
  seg.split(/\s+و(?=\S)/).forEach((t,i)=>{t=t.trim();if(i===0&&/^و\S/.test(t)&&!PL_WAW.some(w=>t.startsWith(w)))t=t.slice(1);if(i>0&&PL_WAW.some(w=>("و"+t).startsWith(w)))t="و"+t;
    t=t.replace(/^(في|إلى|ب|قرب|نحو)\s+/,"").replace(/\s+(من بلدان|من أعمال|بين|قرب|بالقرب).*$/,"").replace(/\s+(وغيرها|وغيرهما)$/,"").trim();if(!t||t.length<2||PL_NOT.test(t)||PL_PERSON.test(t))return;out.push(PL_ALIAS[t]||t)})});return [...new Set(out)]}
const ixPlace=p=>String(p||"").split("←")[0].replace(/\(.*?\)/g,"").split(/[،,]| أو /)[0].trim();
IXDEF.buldan={t:"فهرس البلدان",d:"البلدان مرتبة بالدول الحالية، وتحت كل بلد: من وُلد فيه، ومن نشأ فيه، ومن مات فيه، ومن رحل إليه.",build(){const g={};
  const put=(p,id,kind,ref,all)=>{const L=ixPlaces(p);(all?L:[L.slice().reverse().find(c=>plTop(c)===L[0])||L[0]].filter(Boolean)).forEach(c0=>{const c=plTop(c0),x=PL_PARENT[c0]?PL_PARENT[c0][1]:"";(g[c]=g[c]||{reg:ixReg(c),born:[],up:[],died:[],trav:[]})[kind].push({id,ref,x})})};
  DATA.S.forEach(s=>{const x=bioOf(s.id).x||{};if(x.bi)put(x.bi.place_norm||x.bi.place,s.id,"born",x.bi.src);if(x.up)put(x.up.place_norm||x.up.place,s.id,"up",x.up.src);if(x.de)put(x.de.place_norm||x.de.place,s.id,"died",x.de.src);
    (x.jr||[]).forEach(j=>put(j.to,s.id,"trav",j.src,true))});
  const out=[],tot=r=>Object.keys(g).filter(k=>g[k].reg===r).reduce((t,k)=>t+g[k].born.length+g[k].up.length+g[k].died.length+g[k].trav.length,0);IX_REG.map(r=>r[0]).filter(r=>r!=="أقاليم تاريخية").sort((a,b)=>tot(b)-tot(a)).concat(["أقاليم تاريخية","بلدان أخرى"]).forEach(reg=>{Object.keys(g).filter(k=>g[k].reg===reg).sort((a,b)=>{const n=k=>g[k].born.length+g[k].up.length+g[k].died.length+g[k].trav.length;return n(b)-n(a)}).forEach(k=>{const e=g[k];
    out.push({k,grp:reg,sub:[["وُلد فيه",e.born],["نشأ فيه",e.up],["مات فيه",e.died],["رحل إليه",e.trav]].filter(x=>x[1].length).map(([l,a])=>[l,[...new Map(a.map(o=>[o.id,o])).values()].sort((p,q)=>sByD(p.id,q.id))])})})});return out}};
/* ٤ الرحلات */
IXDEF.rihal={t:"فهرس الرحلات",d:"البلدان التي رحل إليها العلماء، ومن رحل إلى كل منها ولأي غرض.",build(){const g={};DATA.S.forEach(s=>{const x=bioOf(s.id).x||{};(x.jr||[]).forEach(j=>ixPlaces(j.to).forEach(c=>ixAdd(g,plTop(c),{id:s.id,x:[PL_PARENT[c]?PL_PARENT[c][1]:"",j.purpose,j.when].filter(Boolean).join("، "),ref:j.src})))});
  return Object.keys(g).sort((a,b)=>g[b].length-g[a].length).map(k=>({k,items:g[k].sort((p,q)=>sByD(p.id,q.id))}))}};
/* ٥ المناصب */
const IX_PO=[["القضاء",/قضا|قاض|القاضي/],["الإفتاء",/فت[يو]|إفتاء|الافتاء/],["التدريس",/تدريس|درّس|درس ب|المدرس/],["الإقراء",/إقراء|اقراء|أقرأ/],["الإمامة",/إمام|امامة|إمامة|أمّ ب/],["الخطابة",/خطاب|خطيب|خطب/],["الحسبة",/حسبة|محتسب/],["التحديث والإملاء",/تحديث|حدّث|إملاء|املاء/],["الشهادة",/الشهادة|شاهد/],["الوزارة والولاية",/وزار|وزير|ولاية|والي|نظر/]];
IXDEF.manasib={t:"فهرس المناصب والوظائف",d:"المناصب التي وليها العلماء، مصنفة، ومن وليها، بنص المصدر.",build(){const g={};DATA.S.forEach(s=>(bioOf(s.id).po||[]).forEach(p=>{const t=p.t||"";let hit=false;IX_PO.forEach(([k,rx])=>{if(rx.test(t)){ixAdd(g,k,{id:s.id,x:t,ref:p.s});hit=true}});if(!hit)ixAdd(g,"مناصب أخرى",{id:s.id,x:t,ref:p.s})}));
  return IX_PO.map(r=>r[0]).concat(["مناصب أخرى"]).filter(k=>g[k]).map(k=>({k,items:g[k].sort((p,q)=>sByD(p.id,q.id))}))}};
/* ٦ المدارس والجوامع */
const MAD_RX=/((?:ال)?(?:مدرسة|جامع|المسجد|مسجد|رباط|دار الحديث)(?:\s+[^\s،.؛()«»:]+){1,5})/g;
const MAD_PART=/^(أبي|أبو|أبا|ابن|بن|بني|بنت|أم|الشيخ|شيخ|الإمام|الحافظ|القاضي|السلطان|الملك|الأمير|الصاحب|عبد|ست|دار|بيت|آل|الست)$/;
const MAD_ALIAS={"جامع دمشق":"الجامع الأموي","المسجد الأموي":"الجامع الأموي","المسجد النبوي الشريف":"المسجد النبوي","جامع عنيزة الكبير":"جامع عنيزة","مدرسة دويحس الدينية":"مدرسة دويحس"};
const madTrim=m=>{const w=m.trim().split(/\s+/);let n=w[0]==="دار"?3:2,kp=false;while(n<w.length&&((MAD_PART.test(w[n-1])&&(kp=true))||(!kp&&/^ال/.test(w[n])&&n<4&&!/^(التي|الذي|الذين|المذكور|المذكورة|المعروفة|المعروف)$/.test(w[n]))))n++;return w.slice(0,Math.min(n,w.length)).join(" ")};
IXDEF.madaris={t:"فهرس المدارس والجوامع",d:"المدارس والجوامع والمساجد التي ذُكر أن العلماء درّسوا فيها أو أمّوا أو خطبوا.",build(){const g={};DATA.S.forEach(s=>{const b=bioOf(s.id);[...(b.po||[]).map(p=>[p.t,p.s]),...(b.tg||[]).map(t=>[t.w,t.s])].forEach(([t,ref])=>{if(!t)return;let m;MAD_RX.lastIndex=0;while((m=MAD_RX.exec(t))){let orig=madTrim(m[1]);MAD_RX.lastIndex=m.index+orig.length;if(MAD_PART.test(orig.split(" ").pop()))continue;
      orig=orig.replace(/\s+(جده|أبيه|أخيه|شيخه|عمه|والده)(?=\s)/g,"").replace(/\s+(الشيخ|الإمام)(?=\s+(أبي|أبو|ابن))/g,"");orig=orig.replace(/^(ال)?(جامع|مسجد|مدرسة|المسجد|المدرسة) ب(?=\S)/,"$2 ").replace(/^مسجد (\S)/,"مسجد $1");orig=MAD_ALIAS[orig]||orig;const w2=orig.split(" ")[orig.startsWith("دار")?2:1]||"";
      if(!w2||/^(و|لل|ل[اإأ])/.test(w2)||/^(في|من|الذي|التي|هو|لهذا|بناها|مقابل|بجوار|كبير|جعلها|حي|جده|أخيه|شيخه|الجهة|المذكور|المذكورة)$/.test(w2))continue;const k=norm(orig).replace(/^ال/,"");ixAdd(g,k,{id:s.id,x:t,ref,o:orig})}})});
  const nm=k=>{const c={};g[k].forEach(o=>c[o.o]=(c[o.o]||0)+1);return Object.keys(c).sort((a,b)=>c[b]-c[a])[0]};
  const E=Object.keys(g).map(k=>({k:nm(k),items:[...new Map(g[k].map(o=>[o.id+o.x,o])).values()].sort((p,q)=>sByD(p.id,q.id))}));const typ=e=>/^(ال)?(مدرسة|دار الحديث|رباط)/.test(e.k)?"المدارس ودور الحديث والأربطة":"الجوامع والمساجد";
    const ak=t=>norm(t).split(" ").map(w=>w.replace(/^ال/,"")).join(" "),cmp=(a,b)=>b.items.length-a.items.length||ak(a.k).localeCompare(ak(b.k),"ar");
    return ["المدارس ودور الحديث والأربطة","الجوامع والمساجد"].flatMap(t=>E.filter(e=>typ(e)===t).sort(cmp).map(e=>({...e,grp:t})))}};
/* ٧ البيوت العلمية */
IXDEF.buyut={t:"فهرس البيوت العلمية",d:"الأسر التي خرج منها أكثر من عالم له بطاقة، وصلة كل فرد بالآخرين.",build(){const adj={};const link=(a,b,rel)=>{if(!SM[a]||!SM[b]||a===b)return;(adj[a]=adj[a]||[]).push([b,rel]);(adj[b]=adj[b]||[]).push([a,""])};
  DATA.S.forEach(s=>((bioOf(s.id).x||{}).fam||[]).forEach(f=>{if(f.r)link(s.id,f.r,f.rel)}));
  const seen=new Set(),out=[];Object.keys(adj).forEach(a=>{if(seen.has(a))return;const comp=[],st=[a];seen.add(a);while(st.length){const v=st.pop();comp.push(v);(adj[v]||[]).forEach(([w])=>{if(!seen.has(w)){seen.add(w);st.push(w)}})}
    if(comp.length<2)return;comp.sort(sByD);const head=SM[comp[0]];out.push({k:`بيت ${head.name}`,items:comp.map(id=>({id,x:(adj[id]||[]).filter(e=>e[1]).map(e=>`${e[1]}: ${SM[e[0]].name}`).slice(0,3).join("؛ ")}))})});
  return out.sort((a,b)=>b.items.length-a.items.length)}};
/* ١٠ العالمات */
IXDEF.nisa={t:"فهرس العالمات الحنبليات",d:"النساء المترجم لهن في الموسوعة.",build(){const ids=DATA.S.filter(s=>/(^|\s)(بنت|أم|ابنة)\s/.test((s.name+" "+(bioOf(s.id).fn||"")).replace(/(ابن|بن|أبو|أبي|ولد|زوج) (بنت|ابنة|أم)\s/g,"").replace(/أم القرى/g,""))).map(s=>s.id).sort(sByD);return ids.length?[{k:"العالمات",items:ids.map(id=>({id,x:bioOf(id).fn||""}))}]:[]}};
/* ١٢ العناوين، ١٣ الفنون، ١٥ حال الكتب */
const ixBk=(b,x)=>`<li>${bLink(b)}${SM[b.a]?` — ${esc(SM[b.a].name)}${dT(SM[b.a])}`:""}${x?` <span class="chip ty">${esc(x)}</span>`:""}</li>`;
IXDEF.anawin={t:"فهرس العناوين",d:"الكتب مرتبة ترتيباً هجائياً بعناوينها.",kind:"b",build(){const g={};B.forEach(b=>ixAdd(g,IXN(b.t).charAt(0)||"؟",b));return Object.keys(g).sort((a,b)=>a.localeCompare(b,"ar")).map(k=>({k,books:g[k].sort((a,b)=>IXN(a.t).localeCompare(IXN(b.t),"ar"))}))}};
const TY_ORDER=["كتب الإمام","مسائل الرواية","الجوامع للرواية","متن","شرح","حاشية","مختصر","نظم","تصحيح","تخريج","زوائد","جمع","تكملة","غريب","أحاديث أحكام","الخلاف","المفردات","الاختيارات","الفروق","القواعد والضوابط","الألغاز","لغة الفقهاء","فتاوى","أصول الفقه","كتب مفردة","جوامع","مرجع","غير مصنف"];
const TY_LABEL={"كتب الإمام":"كتب الإمام أحمد","مسائل الرواية":"كتب مسائل الرواية عن الإمام","الجوامع للرواية":"الكتب الجامعة للرواية عن الإمام","متن":"المتون","شرح":"الشروح","حاشية":"الحواشي","مختصر":"المختصرات","نظم":"المنظومات","جوامع":"الجوامع في الفقه وغيره","كتب مفردة":"المؤلفات المفردة"};
IXDEF.fnun={t:"فهرس الكتب على أنواع التصانيف",d:"الكتب مرتبة بقربها من نص الإمام أحمد على تقسيم «المدخل المفصل»: كتب الإمام، ثم كتب مسائل الرواية عنه، ثم الكتب الجامعة للرواية، ثم المتون وما يتبعها من شروح وحواش ومختصرات، ثم بقية فقه الأصحاب؛ وداخل كل نوع بوفاة المؤلف.",kind:"b",build(){const g={};B.forEach(b=>ixAdd(g,b.ty||"غير مصنف",b));const r=k=>{const i=TY_ORDER.indexOf(k);return i<0?TY_ORDER.length-1:i};return Object.keys(g).sort((a,b)=>r(a)-r(b)||g[b].length-g[a].length).map(k=>({k:TY_LABEL[k]||k,books:g[k].sort((a,b)=>(SM[a.a]?.d??9999)-(SM[b.a]?.d??9999))}))}};
IXDEF.hal={t:"فهرس حال الكتب",d:"الكتب بحسب الطباعة كما نصّت عليها المصادر.",kind:"b",build(){const g={"مطبوع":[],"طُبع بعضه":[],"نُصّ على أنه لم يُطبع":[],"لم يُذكر":[]};B.forEach(b=>g[b.pr===2?"طُبع بعضه":b.pr?"مطبوع":b.np?"نُصّ على أنه لم يُطبع":"لم يُذكر"].push(b));return Object.keys(g).filter(k=>g[k].length).map(k=>({k,books:g[k].sort((a,b)=>(SM[a.a]?.d??9999)-(SM[b.a]?.d??9999))}))}};
/* ١٨ الأمثلة، ٢٠ السنين */
IXDEF.amthila={t:"فهرس الأمثلة الفقهية",d:"أمثلة «مدارج التفقه» على أبواب الفقه، بترتيب ورودها.",kind:"ex",build(){const g={};EX.forEach(e=>ixAdd(g,e.bab||"أخرى",e));return Object.keys(g).map(k=>({k,ex:g[k]}))}};
IXDEF.sinin={t:"فهرس السنين",d:"سنة سنة: من مات فيها من العلماء.",build(){const g={};DATA.S.forEach(s=>{if(s.d)ixAdd(g,s.d,s.id)});return Object.keys(g).map(Number).sort((a,b)=>a-b).map(y=>({k:`سنة ${ar(y)}`,items:g[y].map(id=>({id}))}))}};

/* ٨ الشيوخ والتلاميذ */
IXDEF.shuyukh={t:"فهرس الشيوخ والتلاميذ",d:"العلماء الذين لهم بطاقات، مرتبين بعدد شيوخهم وتلاميذهم ممن لهم بطاقات أيضاً.",build(){const r=k=>DATA.S.map(s=>({id:s.id,n:(k[s.id]||new Set()).size})).filter(o=>o.n).sort((a,b)=>b.n-a.n).slice(0,60);
  return [{k:"أكثرهم تلاميذ",items:r(STU).map(o=>({id:o.id,x:`${ar(o.n)} تلميذاً`}))},{k:"أكثرهم شيوخاً",items:r(TCH).map(o=>({id:o.id,x:`${ar(o.n)} شيخاً`}))}]}};
/* ٩ رواة المسائل */
IXDEF.masail={t:"فهرس رواة مسائل الإمام أحمد",d:"من نقلت المصادر أنه روى عن الإمام أحمد مسائل، مع النص الدال على ذلك.",build(){const items=[];DATA.S.forEach(s=>{const x=bioOf(s.id).x||{};const q=(x.mi||[]).filter(m=>/مسائل|سؤال|سأل|روايته عن/.test((m.topic||"")+" "+(m.t||"")));if(q.length)items.push({id:s.id,x:(q[0].q||q[0].t||"").replace(/[«»]/g,"").slice(0,180),ref:q[0].src})});
  return items.length?[{k:"رواة المسائل",items:items.sort((a,b)=>sByD(a.id,b.id))}]:[]}};
/* ١١ السيرة */
const IX_SIRA=[["ثناء العلماء",/ثناء|منزلت|مكانت|علمه/],["المحن والوقائع",/محن|سجن|فتن|جهاد|ابتلاء/],["الشعر",/شعر/],["المنامات",/منام|رؤيا/],["الكرامات",/كرام/],["المعتقد",/معتقد|عقيد/],["الاختيارات الفقهية",/اختيار/],["الخط والنسخ",/خط|نسخ/]];
IXDEF.sira={t:"فهرس السيرة",d:"جوانب من سير العلماء مصنفة: الثناء، المحن، الشعر، المنامات، الكرامات، المعتقد…، ومعها الأخلاق والعبادة.",build(){const g={};DATA.S.forEach(s=>{const x=bioOf(s.id).x||{};
  (x.mi||[]).forEach(m=>{const tp=(m.topic||"")+" "+(m.t||"");IX_SIRA.forEach(([k,rx])=>{if(rx.test(tp))ixAdd(g,k,{id:s.id,x:m.t||"",ref:m.src})})});
  (x.kh||[]).forEach(m=>ixAdd(g,"الأخلاق",{id:s.id,x:m.t||"",ref:m.src}));(x.ib||[]).forEach(m=>ixAdd(g,"العبادة والزهد",{id:s.id,x:m.t||"",ref:m.src}))});
  return IX_SIRA.map(r=>r[0]).concat(["الأخلاق","العبادة والزهد"]).filter(k=>g[k]).map(k=>({k,items:g[k].sort((p,q)=>sByD(p.id,q.id))}))}};
/* ١٤ المتون المخدومة */
IXDEF.mutun={t:"فهرس المتون المخدومة",d:"المتون المحورية وعدد ما بُني عليها، وكل ما خدمها من شروح وحواشٍ ومختصرات.",kind:"b",build(){return cores.map(c=>({k:c.t,books:kids(c.id).slice().sort((a,b)=>(SM[a.a]?.d??9999)-(SM[b.a]?.d??9999))}))}};
/* ١٦ المحفوظة والمقروءة والمدرّسة */
IXDEF.talaqqi={t:"فهرس الكتب المحفوظة والمقروءة والمدرّسة",d:"كل كتاب ذُكر أن عالماً حفظه أو قرأه على شيخ أو درّسه.",build(){const g={};const K=t=>String(t||"").replace(/[«»]/g,"").split(/[—–(،]/)[0].trim();
  DATA.S.forEach(s=>{const b=bioOf(s.id),x=b.x||{};(x.mem||[]).forEach(m=>ixAdd(g,K(m.book),{id:s.id,x:"حفظه"+(m.when?` (${m.when})`:""),ref:m.src}));
    (x.sd||[]).forEach(m=>ixAdd(g,K(m.book),{id:s.id,x:"قرأه"+((m.teachers||[]).length?" على "+m.teachers.map(t=>t.name).join("، "):""),ref:m.src}));
    (b.tg||[]).forEach(m=>ixAdd(g,K(m.b),{id:s.id,x:"درّسه"+(m.w?` — ${m.w}`:""),ref:m.s}))});
  return Object.keys(g).filter(k=>k.length>1).sort((a,b)=>g[b].length-g[a].length).map(k=>({k,items:g[k].sort((p,q)=>sByD(p.id,q.id))}))}};
/* ١٧ الكتب على القرون */
IXDEF.qurun={t:"فهرس الكتب على القرون",d:"الكتب بحسب قرن وفاة مؤلفيها.",kind:"b",build(){const g={};B.forEach(b=>{const d=SM[b.a]?.d;ixAdd(g,d?Math.floor((d-1)/100)+1:0,b)});return Object.keys(g).map(Number).sort((a,b)=>(a||99)-(b||99)).map(c=>({k:c?`القرن ${ar(c)}`:"مؤلفون بلا سنة وفاة",books:g[c].sort((a,b)=>(SM[a.a]?.d??9999)-(SM[b.a]?.d??9999))}))}};
/* ١٩ المصادر */
IXDEF.masadir={t:"فهرس المصادر",d:"مصادر الموسوعة، وعدد العلماء الذين أُخذت تراجمهم من كل منها.",build(){const g={};DATA.S.forEach(s=>{const fs=new Set(((bioOf(s.id).f)||[]).map(f=>f.s));(s.src||[]).forEach(x=>fs.add(x));fs.forEach(x=>ixAdd(g,x,s.id))});
  return Object.keys(g).sort((a,b)=>g[b].length-g[a].length).map(k=>({k:SRCN[k]||k,items:g[k].sort(sByD).map(id=>({id}))}))}};

/* خريطة البلدان عبر القرون */
const ixPt=p=>{const c0=ixPlaces(p)[0];if(!c0)return null;const c=plTop(c0);const P=IXMAP.pts;if(P[c])return c;const n=IXN(c);return Object.keys(P).find(k=>IXN(k)===n||n.includes(IXN(k)))||null};
let MAPC="all";
IXDEF.kharita={t:"خريطة البلدان عبر القرون",d:"مواضع العلماء على الخريطة بحسب بلد الوفاة (أو المولد إن لم يُذكر)، قرناً قرناً. حجم الدائرة بعدد العلماء، واضغط على الدائرة لعرض أسمائهم.",custom:true,build(){const rows=[];DATA.S.forEach(s=>{const x=bioOf(s.id).x||{};const pl=ixPt((x.de||{}).place_norm||(x.de||{}).place)||ixPt((x.bi||{}).place_norm||(x.bi||{}).place)||ixPt((x.up||{}).place_norm||(x.up||{}).place);if(pl)rows.push({id:s.id,pl,c:s.d?Math.floor((s.d-1)/100)+1:0})});return rows}};
const MAP_COL={"العراق":"#2f7d6b","سوريا":"#d0673f","فلسطين":"#3d6fb6","لبنان":"#b8862b","الأردن":"#8b5ca8","مصر":"#5c9e3a","السعودية":"#c23f6e","اليمن":"#5b7f95","الكويت":"#9a6b3f","البحرين":"#2c9aa3","قطر":"#7a7f2a","تركيا":"#8c5a2b","إيران":"#6a62c4","أفغانستان":"#1f9a8a","تركمانستان":"#d08a1f","أوزبكستان":"#4d7a2a","أقاليم تاريخية":"#a07a9a"};
const mapCol=reg=>MAP_COL[reg]||"#8a8f8c";
let MAPVB=null,MAPSEL=null;
function mapData(rows,q){const sel=rows.filter(r=>(MAPC==="all"||r.c===+MAPC)&&(!q||norm(SM[r.id].name).includes(q)));const g={};sel.forEach(r=>ixAdd(g,r.pl,r.id));
  const P=IXMAP.pts,mx=Math.max(1,...Object.values(g).map(a=>a.length));const pts=Object.entries(g).map(([pl,ids])=>({pl,ids,n:ids.length,x:P[pl][0],y:P[pl][1],reg:ixReg(pl),r:4+Math.sqrt(ids.length/mx)*22})).sort((a,b)=>b.n-a.n);return {sel,pts,mx}}
function mapFit(pts){if(!pts.length)return [0,0,IXMAP.W,IXMAP.H];let x0=Math.min(...pts.map(p=>p.x-p.r)),x1=Math.max(...pts.map(p=>p.x+p.r)),y0=Math.min(...pts.map(p=>p.y-p.r)),y1=Math.max(...pts.map(p=>p.y+p.r));
  const pad=40;x0-=pad;x1+=pad;y0-=pad;y1+=pad;let w=x1-x0,h=y1-y0;const ar=IXMAP.W/IXMAP.H;if(w/h<ar){const nw=h*ar;x0-=(nw-w)/2;w=nw}else{const nh=w/ar;y0-=(nh-h)/2;h=nh}
  if(w>IXMAP.W){w=IXMAP.W;h=IXMAP.H;x0=0;y0=0}return [Math.max(0,Math.min(x0,IXMAP.W-w)),Math.max(0,Math.min(y0,IXMAP.H-h)),w,h]}
function mapLabels(pts,k,fs,two){/* returns Map pl -> {x,y,a} with no overlaps among labels and circles */
  const boxes=pts.map(p=>{const r=p.rr!=null?p.rr:p.r*k;return [p.x-r,p.y-r,2*r,2*r]}),res=new Map();const hit=b=>boxes.some(o=>b[0]<o[0]+o[2]&&b[0]+b[2]>o[0]&&b[1]<o[1]+o[3]&&b[1]+b[3]>o[1]);
  pts.forEach((p,i)=>{const r=p.rr!=null?p.rr:p.r*k,txt=p.lab||(p.pl+" "+ar(p.n)),w=txt.length*fs*0.56+fs*0.3,h=fs*(two?2.3:1.25),g=2*k;
    const c=[["t",p.x-w/2,p.y-r-g-h],["b",p.x-w/2,p.y+r+g],["l",p.x-r-g-w,p.y-h/2],["r",p.x+r+g,p.y-h/2],["tl",p.x-r-w,p.y-r-h],["tr",p.x+r,p.y-r-h],["bl",p.x-r-w,p.y+r],["br",p.x+r,p.y+r]];
    const own=boxes[i];boxes[i]=[0,0,0,0];for(const [a,x,y] of c){const bx=[x,y,w,h];if(!hit(bx)){res.set(p.pl,{a,x,y,w,h});boxes.push(bx);break}}boxes[i]=own});return res}
const MAP_TOP=["أقاليم تاريخية","بلدان أخرى"];
function mapAgg(D){const g={};D.pts.forEach(p=>{if(MAP_TOP.includes(p.reg)){g["@"+p.pl]={...p,agg:false};return}const e=g[p.reg]=g[p.reg]||{pl:p.reg,reg:p.reg,n:0,np:0,sx:0,sy:0,ids:[],agg:true,mem:[]};e.n+=p.n;e.np++;e.sx+=p.x*p.n;e.sy+=p.y*p.n;e.ids.push(...p.ids);e.mem.push(p)});
  const L=Object.values(g).map(e=>e.agg?{...e,x:e.sx/e.n,y:e.sy/e.n}:e),mx=Math.max(1,...L.map(e=>e.n));L.forEach(e=>{e.r=6+Math.sqrt(e.n/mx)*30;e.lab=e.agg?`${e.pl} ${ar(e.n)}`:`${e.pl} ${ar(e.n)}`;e.sub=e.agg?(e.np===1?"موضع واحد":e.np===2?"موضعان":e.np<=10?`${ar(e.np)} مواضع`:`${ar(e.np)} موضعاً`):""});return L.sort((a,b)=>b.n-a.n)}
function mapSpread(P,k){for(let it=0;it<60;it++){let mv=false;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||0.01,need=a.rr+b.rr+3*k;if(d<need){const m=(need-d)/2,ux=dx/d,uy=dy/d,wa=b.rr/(a.rr+b.rr),wb=a.rr/(a.rr+b.rr);a.x-=ux*m*2*wa;a.y-=uy*m*2*wa;b.x+=ux*m*2*wb;b.y+=uy*m*2*wb;mv=true}}if(!mv)break}}
function mapCluster(pts,k,mx){/* merge places whose circles would overlap at this zoom */
  let C=pts.map(p=>({...p,mem:[p],ids:p.ids.slice()}));const R=n=>(4+Math.sqrt(n/mx)*22)*k;C.forEach(c=>c.rr=R(c.n));
  for(let it=0;it<40;it++){let merged=false;C.sort((a,b)=>b.n-a.n);
    for(let i=0;i<C.length&&!merged;i++)for(let j=i+1;j<C.length;j++){const a=C[i],b=C[j];if(Math.hypot(a.x-b.x,a.y-b.y)<a.rr+b.rr+2*k){a.mem.push(...b.mem);a.ids.push(...b.ids);a.n+=b.n;a.rr=R(a.n);C.splice(j,1);merged=true;break}}
    if(!merged)break}
  C.forEach(c=>{if(c.mem.length>1){c.clu=true;c.lab=`${c.pl} وما حولها ${ar(c.n)}`;c.sub=c.mem.length===2?"موضعان":`${ar(c.mem.length)} ${c.mem.length<=10?"مواضع":"موضعاً"}`}});return C}
let MAPCLU={};
let MAPFITW=null,MAPFIT=null;const mapIsAgg=vb=>MAPFITW&&vb[2]>=MAPFITW*0.72;
function mapDots(D,vb){const svg=document.querySelector(".mapw svg");const px=svg?svg.clientWidth||900:900,k=vb[2]/px,fs=12*k;const agg=mapIsAgg(vb);
  let P;if(agg){P=mapAgg(D);P.forEach(p=>p.rr=p.r*k);mapSpread(P,k)}else{P=mapCluster(D.pts,k,D.mx);MAPCLU={};P.forEach(p=>{if(p.clu)MAPCLU[p.pl]=p.mem})}const lab=mapLabels(P,k,fs,agg||P.some(p=>p.clu));
  const anc={t:"middle",b:"middle",l:"end",r:"start",tl:"end",tr:"start",bl:"end",br:"start"};
  return P.map(p=>{const r=p.rr,c=mapCol(p.reg),L=lab.get(p.pl);let t="";if(L){const tx=L.a==="t"||L.a==="b"?p.x:(anc[L.a]==="end"?L.x+L.w:L.x),ty=L.y+fs*0.95;
      t=`<text x="${tx.toFixed(2)}" y="${ty.toFixed(2)}" style="font-size:${fs.toFixed(2)}px;stroke-width:${(3*k).toFixed(2)}px;text-anchor:${anc[L.a]}">${esc(p.lab||p.pl+" "+ar(p.n))}</text>${p.sub?`<text x="${tx.toFixed(2)}" y="${(ty+fs*1.1).toFixed(2)}" class="msub" style="font-size:${(fs*0.85).toFixed(2)}px;stroke-width:${(3*k).toFixed(2)}px;text-anchor:${anc[L.a]}">${esc(p.sub)}</text>`:""}`}
    return `<g class="mdot${p.agg?" magg":""}${MAPSEL===p.pl?" on":""}" data-pl="${esc(p.pl)}"${p.agg?` data-agg="1"`:""}${p.clu?` data-clu="1"`:""} tabindex="0" role="button" aria-label="${esc(p.pl)}: ${ar(p.n)}"><title>${p.clu?esc(p.mem.map(m=>m.pl+" "+ar(m.n)).join("، ")):esc(p.pl)+(p.agg?` — ${ar(p.np)} موضعاً`:` — ${esc(p.reg)}`)+`: ${ar(p.n)} عالماً`}</title><circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="${r.toFixed(2)}" style="fill:${c};stroke:${c};stroke-width:${(1.2*k).toFixed(2)}"/>${t}</g>`}).join("")}
function mapLegend(D,print){const byReg={};D.pts.forEach(p=>{(byReg[p.reg]=byReg[p.reg]||{n:0,pl:[]});byReg[p.reg].n+=p.n;byReg[p.reg].pl.push(p)});
  const regs=Object.keys(byReg).sort((a,b)=>byReg[b].n-byReg[a].n);const mx=D.mx,sz=[mx,Math.max(1,Math.round(mx/4)),1].filter((v,i,a)=>a.indexOf(v)===i);
  const sizeSvg=`<svg class="mlsz" viewBox="0 0 ${sz.length*70} 60" width="${sz.length*70}" height="60">${sz.map((v,i)=>{const r=4+Math.sqrt(v/mx)*22;return `<circle cx="${i*70+35}" cy="${54-r}" r="${r.toFixed(1)}" style="fill:#7a8a82;fill-opacity:.35;stroke:#5a6a62;stroke-width:1"/>`}).join("")}</svg><div class="mlszn">${sz.map(v=>`<span>${ar(v)}</span>`).join("")}</div>`;
  return `<div class="mleg${print?" pr":""}">${print?`<div class="mlsz-w"><b>حجم الدائرة = عدد العلماء</b>${sizeSvg}</div>`:""}<div class="mlregs">${regs.map(r=>`<div class="mlr"><span class="sw" style="background:${mapCol(r)}"></span><b>${esc(r)}</b> <span class="num">(${ar(byReg[r].n)})</span>${print?`<div class="mlpl">${byReg[r].pl.map(p=>`${esc(p.pl)} ${ar(p.n)}`).join("، ")}</div>`:""}</div>`).join("")}</div></div>`}
function ixMapHtml(rows,q){const cs=[...new Set(rows.map(r=>r.c).filter(Boolean))].sort((a,b)=>a-b);const D=mapData(rows,q);const fit=mapFit(D.pts);MAPFITW=fit[2];MAPFIT=fit;MAPVB=MAPVB||fit;
  const btn=(v,l)=>`<button type="button" data-mc="${v}" aria-pressed="${String(MAPC)===String(v)}">${l}</button>`;
  setTimeout(()=>{const g=document.getElementById("mdots");if(g)g.innerHTML=mapDots(D,MAPVB)});
  return `<div class="mapc">${btn("all","كل القرون")}${cs.map(c=>btn(c,"ق "+ar(c))).join("")}</div>
  <div class="mapw"><div class="mapz"><button type="button" data-mz="in" title="تكبير" aria-label="تكبير">+</button><button type="button" data-mz="out" title="تصغير" aria-label="تصغير">−</button><button type="button" data-mz="fit" title="ملاءمة" aria-label="ملاءمة">⤢</button></div>
  <svg viewBox="${MAPVB.join(" ")}" role="img" aria-label="خريطة مواضع العلماء"><rect x="-2000" y="-2000" width="6000" height="6000" class="msea"/><path d="${IXMAP.land}" class="mland"/><path d="${IXMAP.borders}" class="mbord"/><g id="mdots">${mapDots(D,MAPVB)}</g></svg></div>
  ${mapLegend(D,false)}
  <p class="hint">${ar(D.sel.length)} عالماً في ${ar(D.pts.length)} بلداً${MAPC==="all"?"":` في القرن ${ar(+MAPC)}`}. الألوان بحسب الدول الحالية، والحدود الحديثة للتوضيح فقط. عند التكبير تظهر البلدان بدل الدول؛ اضغط على الدولة لتكبيرها، وعلى البلد لعرض أسماء علمائه.</p><div id="mapl"></div>`}
function mapSetVB(vb){const svg=document.querySelector(".mapw svg");if(!svg)return;let [x,y,w,h]=vb;const F=MAPFIT||[0,0,IXMAP.W,IXMAP.H];w=Math.min(F[2],Math.max(60,w));h=w*IXMAP.H/IXMAP.W;if(w>=F[2]-0.5){x=F[0];y=F[1]}else{x=Math.max(F[0]-w*0.2,Math.min(x,F[0]+F[2]-w*0.8));y=Math.max(F[1]-h*0.2,Math.min(y,F[1]+F[3]-h*0.8))}MAPVB=[x,y,w,h];svg.setAttribute("viewBox",MAPVB.join(" "));
  const D=mapData(IXBUILT.kharita,norm($("q-idx").value.trim()));document.getElementById("mdots").innerHTML=mapDots(D,MAPVB)}
function mapZoom(f,cx,cy){const [x,y,w,h]=MAPVB;cx=cx==null?x+w/2:cx;cy=cy==null?y+h/2:cy;const nw=w*f,nh=h*f;mapSetVB([cx-(cx-x)*f,cy-(cy-y)*f,nw,nh])}
const MAP_PRINT_REG=[["العراق",["العراق"]],["بلاد الشام",["سوريا","فلسطين","لبنان","الأردن"]],["مصر",["مصر"]],["جزيرة العرب",["السعودية","اليمن","الكويت","البحرين","قطر"]],["تركيا",["تركيا"]],["إيران وما وراء النهر",["إيران","أفغانستان","تركمانستان","أوزبكستان"]]];
function mapPrintBox(P,vb,fs0,agg,title,spread){const PW=620,k=vb[2]/PW,fs=fs0*k;P.forEach(p=>p.rr=p.r*k*(agg?1:0.85));if(agg||spread)mapSpread(P,k);const lab=mapLabels(P,k,fs,agg);const box=document.createElement("div");box.className="mapprint";
  const tr={t:"translate(-50%,0)",b:"translate(-50%,0)",l:"translate(0,0)",r:"translate(0,0)",tl:"translate(0,0)",tr:"translate(0,0)",bl:"translate(0,0)",br:"translate(0,0)"};
  const miss=P.filter(p=>!lab.has(p.pl));
  box.innerHTML=(title?`<h4 class="mpt">${esc(title)}</h4>`:"")+`<div class="mpw"><svg viewBox="${vb.join(" ")}" preserveAspectRatio="xMidYMid meet"><rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" style="fill:#e9f0f3;stroke:none"/><path d="${IXMAP.land}" style="fill:#f7f5ef;stroke:#b9c2bd;stroke-width:${(0.6*k).toFixed(2)}"/><path d="${IXMAP.borders}" style="fill:none;stroke:#c9cfcb;stroke-width:${(0.5*k).toFixed(2)}"/>${P.map(p=>{const c=mapCol(p.reg);return `<circle cx="${p.x}" cy="${p.y}" r="${p.rr.toFixed(2)}" style="fill:${c};fill-opacity:.6;stroke:${c};stroke-width:${(1*k).toFixed(2)}"/>`}).join("")}</svg>
   ${P.filter(p=>lab.has(p.pl)).map(p=>{const L=lab.get(p.pl);const left=L.a==="t"||L.a==="b"?p.x:L.x;return `<span class="mpl${agg?" agg":""}" style="left:${((left-vb[0])/vb[2]*100).toFixed(2)}%;top:${((L.y-vb[1])/vb[3]*100).toFixed(2)}%;transform:${tr[L.a]};font-size:${fs0}px">${esc(p.lab||p.pl+" "+ar(p.n))}${p.sub?`<small>${esc(p.sub)}</small>`:""}</span>`}).join("")}</div>`+
   (miss.length?`<p class="mpmiss">لم تتسع الخريطة لأسماء: ${miss.map(p=>`${esc(p.pl)} ${ar(p.n)}`).join("، ")}</p>`:"");return box}
function mapPrintNode(){const rows=IXBUILT.kharita||(IXBUILT.kharita=IXDEF.kharita.build());const MC=MAPC;MAPC="all";const D=mapData(rows,"");MAPC=MC;const out=[];
  const A=mapAgg(D);out.push(mapPrintBox(A,mapFit(A),9,true,"الخريطة العامة: الدول"));
  const lg=document.createElement("div");lg.className="mapprint";lg.innerHTML=mapLegend(D,true);out.push(lg);
  MAP_PRINT_REG.forEach(([t,cs])=>{const P=D.pts.filter(p=>cs.includes(p.reg)).map(p=>({...p}));if(!P.length)return;const f=mapFit(P);let w=Math.max(f[2],90),h=w*IXMAP.H/IXMAP.W;const vb=[f[0]+f[2]/2-w/2,f[1]+f[3]/2-h/2,w,h];
    const mx=Math.max(...P.map(p=>p.n));P.forEach(p=>p.r=4+Math.sqrt(p.n/mx)*16);out.push(mapPrintBox(P,vb,8,false,`خريطة ${t}`,true))});
  return out}
function ixMapListReg(reg,m){$("mapl").innerHTML=`<details class="ixe" open><summary><span>${esc(reg)}</span> <span class="num">(${ar(m.reduce((t,p)=>t+p.n,0))})</span></summary><ul>${m.map(p=>`<li class="ixsub"><b>${esc(p.pl)} <span class="num">(${ar(p.n)})</span></b><ul>${p.ids.slice().sort(sByD).map(id=>ixWho(id)).join("")}</ul></li>`).join("")}</ul></details>`}
function ixMapList(pl){const rows=IXBUILT.kharita.filter(r=>r.pl===pl&&(MAPC==="all"||r.c===+MAPC)).map(r=>r.id).sort(sByD);$("mapl").innerHTML=`<details class="ixe" open><summary><span>${esc(pl)}</span> <span class="num">(${ar(rows.length)})</span></summary><ul>${rows.map(id=>ixWho(id)).join("")}</ul></details>`}
/* شجرة البيوت */
function famTree(ids){ids=[...new Set(ids)].filter(i=>SM[i]);if(ids.length<2)return "";const set=new Set(ids),par={},gen={};const up=/^(أبوه|والده|أمه|والدته|جده|جدته|عمه|خاله|جد أبيه|أبو جده)/,down=/^(ابنه|ابنته|بنته|ولده|حفيده|ابن ابنه|بنت ابنه|ابن أخيه|ابن أخته|ابن حفيده|من أحفاده)/,same=/^(أخوه|أخته|ابن عمه|ابن خاله|ابن خالته|زوجه|زوجته|صهره)/,two=/^(جده|جدته|حفيده|ابن ابنه|بنت ابنه)/;
  const E=[];ids.forEach(a=>((bioOf(a).x||{}).fam||[]).forEach(f=>{const b=f.r;if(!set.has(b))return;const r=(f.rel||"").trim();let d=up.test(r)?-1:down.test(r)?1:same.test(r)?0:null;if(d==null)return;if(two.test(r))d*=2;if(/^(عمه|خاله)/.test(r))d=-1;if(/^(ابن أخيه|ابن أخته)/.test(r))d=1;E.push([a,b,d,r])}));
  E.forEach(e=>{const r=e[3];if(/^(جد أبيه|أبو جده)/.test(r))e[2]=-3;else if(/^ابن حفيده/.test(r))e[2]=3;else if(/^من أحفاده/.test(r))e[2]=2});
  const order=ids.slice().sort(sByD);const d0=(SM[order[0]]||{}).d;for(const seed of order){if(gen[seed]!=null)continue;const sd=SM[seed].d;gen[seed]=d0&&sd?Math.round((sd-d0)/33):0;let ch=true,guard=0;while(ch&&guard++<60){ch=false;E.forEach(([a,b,d])=>{if(gen[a]!=null&&gen[b]==null){gen[b]=gen[a]+d;ch=true}else if(gen[b]!=null&&gen[a]==null){gen[a]=gen[b]-d;ch=true}})}}
  ids.forEach(i=>{if(gen[i]==null)gen[i]=0});const gp={};E.forEach(([a,b,d])=>{if(d===1&&!par[b])par[b]=a;if(d===-1&&!par[a])par[a]=b;if(d>=2)gp[b]=a;if(d<=-2)gp[a]=b});
  const g0=Math.min(...ids.map(i=>gen[i])),rows={};ids.forEach(i=>{const k=gen[i]-g0;(rows[k]=rows[k]||[]).push(i)});const R=Object.keys(rows).map(Number).sort((a,b)=>a-b);
  const cv=famTree.cv||(famTree.cv=document.createElement("canvas").getContext("2d"));cv.font=`600 13px ${getComputedStyle(document.body).fontFamily}`;
  const bw={};ids.forEach(id=>bw[id]=Math.ceil(Math.max(cv.measureText(SM[id].name).width,60))+28);
  const GAP=22,RH=78,pos={},anc=id=>par[id]||gp[id]||null;
  R.forEach((r,ri)=>{const y=ri*RH+30;const row=rows[r].slice();
    const un=row.filter(id=>!anc(id)||!pos[anc(id)]).sort((p,q)=>sByD(q,p)),an=row.filter(id=>anc(id)&&pos[anc(id)]);
    const grp=[];an.sort((p,q)=>pos[anc(p)][0]-pos[anc(q)][0]||sByD(q,p)).forEach(id=>{const k=anc(id),g=grp[grp.length-1];if(g&&g.k===k)g.ids.push(id);else grp.push({k,ids:[id]})});
    let right=-Infinity;const put=(list,left)=>{let x=left;list.forEach(id=>{pos[id]=[x+bw[id]/2,y];x+=bw[id]+GAP});right=x-GAP};
    if(un.length)put(un,ri===0?0:-1e5);
    grp.forEach(g=>{const gw=g.ids.reduce((t,id)=>t+bw[id],0)+GAP*(g.ids.length-1);put(g.ids,Math.max(pos[g.k][0]-gw/2,right+GAP))})});
  /* rows of only unanchored nodes placed at -1e5: pull them next to the rest */
  R.forEach((r,ri)=>{const row=rows[r];const far=row.filter(id=>pos[id][0]<-5e4);if(!far.length)return;const near=row.filter(id=>pos[id][0]>=-5e4);
    const minNear=near.length?Math.min(...near.map(id=>pos[id][0]-bw[id]/2)):0;let x=minNear-GAP;far.slice().reverse().forEach(id=>{pos[id][0]=x-bw[id]/2;x-=bw[id]+GAP})});
  const L0=Math.min(...ids.map(id=>pos[id][0]-bw[id]/2));ids.forEach(id=>pos[id][0]+=40-L0);
  const W=Math.max(...ids.map(id=>pos[id][0]+bw[id]/2))+40,H=R.length*RH+6;
  const box=id=>({l:pos[id][0]-bw[id]/2,r:pos[id][0]+bw[id]/2,t:pos[id][1]-18,b:pos[id][1]+18});
  const hitV=(x,y1,y2,skip)=>ids.some(id=>{if(skip.includes(id))return false;const B=box(id);return x>B.l-4&&x<B.r+4&&y2>B.t-2&&y1<B.b+2});
  const hitH=(y,x1,x2,skip)=>ids.some(id=>{if(skip.includes(id))return false;const B=box(id);return y>B.t-2&&y<B.b+2&&Math.max(x1,x2)>B.l-4&&Math.min(x1,x2)<B.r+4});
  const used={};const glines=Object.entries(gp).filter(([c])=>!par[c]&&pos[c]&&pos[gp[c]]).sort((x,y)=>pos[x[0]][1]-pos[y[0]][1]).map(([c,a])=>{if(!pos[c]||!pos[a])return "";const A=box(a),D=box(c),dy=pos[c][1],k=(used[a]=(used[a]||0)+1)-1,sk=[a,c];
    const mid=ids.filter(id=>!sk.includes(id)&&box(id).t<dy&&box(id).b>A.b).map(box),gR=Math.max(A.r,D.r,...mid.map(B=>B.r))+14+k*14,gL=Math.min(A.l,D.l,...mid.map(B=>B.l))-14-k*14;
    const cand=[A.r-14-k*7,A.l+14+k*7,pos[a][0],A.r+10+k*7,A.l-10-k*7,gR,gL];
    for(const xg of cand){if(xg>=D.l&&xg<=D.r){if(!hitV(xg,A.b,D.t,sk))return `<path d="M${xg} ${A.b}V${D.t}" class="fl fg"/>`;continue}
      const ex=xg>D.r?D.r:D.l,out=xg>A.r||xg<A.l,ay=pos[a][1]+8-k*8,st=out?`M${xg>A.r?A.r:A.l} ${ay}H${xg}`:`M${xg} ${A.b}`;if(!hitV(xg,out?ay:A.b,dy,sk)&&!hitH(dy,xg,ex,sk))return `<path d="${st}V${dy}H${ex}" class="fl fg"/>`}
    const xg=cand[0],ex=xg>D.r?D.r:D.l;return `<path d="M${xg} ${A.b}V${dy}H${ex}" class="fl fg"/>`}).join("");
  const lines=glines+Object.entries(par).map(([c,p])=>{if(!pos[c]||!pos[p])return "";const P=box(p),C=box(c),my=(P.b+C.t)/2;return `<path d="M${pos[p][0]} ${P.b}V${my}H${pos[c][0]}V${C.t}" class="fl"/>`}).join("");
  const nodes=ids.map(id=>{const [x,y]=pos[id],s=SM[id],w=bw[id];return `<g class="fn" data-s="${id}" role="button" tabindex="0"><title>${esc(s.name)}</title><rect x="${x-w/2}" y="${y-18}" width="${w}" height="36" rx="8"/><text x="${x}" y="${y-1}">${esc(s.name)}</text><text x="${x}" y="${y+13}" class="fd">${s.d?"ت: "+ar(s.d):""}</text></g>`}).join("");
  return `<div class="famw"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="شجرة البيت">${lines}${nodes}</svg></div>`}
/* سلاسل قراءة المتون */
IXDEF.salasil={t:"سلاسل قراءة المتون",d:"لكل متن: من قرأه على من، متصلاً جيلاً بعد جيل، ممن لهم بطاقات في الموسوعة.",build(){const g={};const K=t=>String(t||"").replace(/[«»]/g,"").split(/[—–(،]/)[0].trim();
  DATA.S.forEach(s=>((bioOf(s.id).x||{}).sd||[]).forEach(m=>(m.teachers||[]).forEach(t=>{const r=t.ref||t.r;if(r&&SM[r]&&r!==s.id)ixAdd(g,K(m.book),[r,s.id])})));
  return Object.keys(g).filter(k=>k.length>1).map(k=>{const E=g[k],nx={},hasP=new Set();E.forEach(([a,b])=>{(nx[a]=nx[a]||new Set()).add(b);hasP.add(b)});const roots=Object.keys(nx).filter(a=>!hasP.has(a));const chains=[];
    const walk=(n,path)=>{const c=[...(nx[n]||[])].filter(x=>!path.includes(x));if(!c.length){chains.push(path);return}c.forEach(x=>walk(x,path.concat(x)))};(roots.length?roots:Object.keys(nx).slice(0,1)).forEach(r=>walk(r,[r]));
    return {k,chains:chains.filter(c=>c.length>1).slice(0,30)}}).filter(e=>e.chains.length).sort((a,b)=>Math.max(...b.chains.map(c=>c.length))-Math.max(...a.chains.map(c=>c.length)))}};
/* ألقاب الثناء */
const THANA=["شيخ الإسلام","شيخ المذهب","شيخ الحنابلة","الإمام","العلامة","الحافظ","المحدث","الفقيه","الأصولي","المفتي","القدوة","الزاهد","العابد","الورع","الحجة","الثقة","ثقة","صدوق","ثبت","المقرئ","النحوي","المفسر","الواعظ","القاضي","المجتهد","الصالح","المسند","الأديب","الشاعر","المؤرخ"];
IXDEF.thana={t:"فهرس ألقاب الثناء والأوصاف",d:"الألقاب والأوصاف التي وُصف بها العلماء في نصوص الثناء والتعريف، ومن وُصف بكل منها.",build(){const g={};DATA.S.forEach(s=>{const x=bioOf(s.id).x||{};const J=(JAM[s.id]||[])[0];
  const srcs=[[s.note,""],...(x.mi||[]).filter(m=>/ثناء|منزلت|مكانت/.test(m.topic||"")).map(m=>[m.q,m.src]),...(x.kh||[]).map(m=>[m.q,m.src]),[J&&J.p[0]&&J.p[0].replace(/\[\[.*?\]\]/g,"").replace(/\{s:(\w+)\}/g,(m,i)=>SM[i]?SM[i].name:"").replace(/(الإمام|الشيخ|الحافظ) \1/g,"$1"),""]];
  const seen=new Set();THANA.forEach(w=>{const rx=new RegExp("(^|[\\s،«(])"+rxTok(norm(w))+"(?=[\\s،.»)؛:]|$)(?![\\s،]*(أحمد|ابن تيمية|ابن حنبل|المبجل))");for(const [t,ref] of srcs){const K=w==="الثقة"?"ثقة":w;if(t&&rx.test(t)&&!seen.has(K)){seen.add(K);ixAdd(g,K,{id:s.id,x:t,ref,w});break}}})});
  return Object.keys(g).sort((a,b)=>g[b].length-g[a].length).map(k=>({k,items:g[k].sort((p,q)=>sByD(p.id,q.id))}))}};

/* دور النشر والمحققون (من بيانات الطبعة b.tr) */
const PUB_SUF=/\s+(للطباعة|للنشر|للتوزيع|للطبع|ناشرون|للدراسات)[^،]*$/,PUB_PL=/^(الكويت|الرياض|بيروت|القاهرة|دمشق|جدة|مصر|لبنان|السعودية|سوريا|مكة المكرمة|المدينة المنورة|عمان|بغداد)$/;
function pubParts(t){t=String(t||"").replace(/[ً-ْ]/g,"").replace(/^توزيع:\s*/,"").replace(/\((وله|وصورت|وصورته|وصورتها|طبع على)[^)]*\)/g,"").replace(/،\s*(وصورتها|وصورته|طبع على)[^،]*/g,"").trim();
  if(!t||/بدون ناشر/.test(t))return [];
  const P=t.split(/\)\s*[،,-]\s*\(|\)\s*-\s*|\s+-\s+(?=(?:دار|مكتبة|مؤسسة|المكتبة|مطبعة|شركة|المطبعة)\s)|،\s*(?=(?:دار|مكتبة|مؤسسة|المكتبة|مطبعة|المطبعة)\s)/);
  const out=[];P.forEach(x=>{x=x.replace(/([^\s(])\s*\(([^()]*)\)?\s*$/,"$1، $2").replace(/[()]/g," ").replace(/\s+/g," ").trim();if(!x)return;if(PUB_PL.test(x)){if(out.length&&!out[out.length-1].pl)out[out.length-1].pl=x;return}
    const m=x.match(/^(.*?)(?:\s*[،]\s*(.*)|\s*-\s*(.*))?$/);let n=(m&&m[1]||x).trim(),pl=(m&&(m[2]||m[3])||"").trim();
    n=n.replace(PUB_SUF,"").replace(/\s+بالقاهرة$/,()=>{pl=pl||"القاهرة";return ""}).replace(/\s+[\d٠-٩]+.*$/,"").trim();
    pl=pl.replace(/،?\s*عام\s.*$/,"").replace(/[.،\s]+$/,"").replace(/\s*-\s*/g,"، ").trim();
    if(n&&!PUB_PL.test(n))out.push({n,pl});else if(n&&out.length)out[out.length-1].pl=out[out.length-1].pl||n});return out}
const pubKey=n=>norm(n).replace(/^(دار|مكتبة|مؤسسة) /,"").replace(/^ال/,"");
const plCity=p=>p.split(/[،]/)[0].trim();
IXDEF.dur={t:"فهرس دور النشر",d:"دور النشر والمطابع التي طُبعت فيها الكتب، كما في بيانات الطبعة المتاحة في «تراث» و«الشاملة»، ومع كل دار مكانها وكتبها.",build(){const g={};
  B.forEach(b=>{if(!b.tr)return;pubParts(b.tr.pub).forEach(p=>{const k=pubKey(p.n);const e=g[k]=g[k]||{names:{},pls:{},bx:[]};e.names[p.n]=(e.names[p.n]||0)+1;if(p.pl){const c=plCity(p.pl);if(!e.pls[c]||p.pl.length>e.pls[c].length)e.pls[c]=p.pl}if(!e.bx.some(o=>o.b===b))e.bx.push({b,x:trEdn(b.tr)})})});
  const ks=Object.keys(g);ks.forEach(k=>{if(!g[k])return;const o=ks.find(j=>j!==k&&g[j]&&j.startsWith(k+" ")&&j.split(" ").length-k.split(" ").length===1);if(o){Object.assign(g[o].names,g[k].names);Object.assign(g[o].pls,g[k].pls);g[k].bx.forEach(x=>{if(!g[o].bx.some(y=>y.b===x.b))g[o].bx.push(x)});delete g[k]}});
  return Object.values(g).map(e=>{const nm=Object.entries(e.names).sort((a,b)=>b[1]-a[1]||b[0].length-a[0].length)[0][0];const pl=Object.values(e.pls).slice(0,1);return {k:nm+(pl.length?` (${pl.slice(0,3).join("؛ ")})`:""),bx:e.bx.sort((a,b)=>IXN(a.b.t).localeCompare(IXN(b.b.t),"ar"))}}).sort((a,b)=>b.bx.length-a.bx.length||IXN(a.k).localeCompare(IXN(b.k),"ar"))}};
const ED_DESC=/^(أستاذ|الأستاذ المشارك|المشارك|القاضي ب|عضو|المدرس|من علماء|سليل|وساعده|المحاضر|رئيس|وكيل)/;
function edParts(t){t=String(t||"").replace(/[ً-ْ]/g,"").replace(/\[ت[^\]]*\]|\(ت\s[^)]*\)/g,"").replace(/-\s*﵀\s*-/g,"").replace(/بإشراف\s*:?\s*/g,"بإشراف: ").replace(/\(جـ[^)]*\)/g,"").replace(/جـ\s*[\d٠-٩\-–،,\s]*:/g,"؛").replace(/جـ\s*[\d٠-٩\-–]+/g,"؛").trim();if(!t)return [];
  const out=[];t.split(/؛/).forEach(seg=>{let role0="";seg=seg.trim();let rm;
    while((rm=seg.match(/^\s*([^:]{2,60}):\s*(.*)$/))&&!/^(د|أ\.?\s*د|الدكتور)\.?$/.test(rm[1].trim())){role0=rm[1].trim().replace(/^لجنة.*بإشراف$/,"إشراف");seg=rm[2]}
    seg.split(/\s*[،,]\s*|\s+-\s*|\s*-\s+|\s+و(?=(?:الدكتور|د\.?\s|أ\.))/).forEach(n=>{let role=role0;n=n.trim();const pm=n.match(/^(تحقيق|تخريج|تعليق|دراسة|ضبط|مراجعة|إشراف)\s*\(([^)]*)\)$/);if(pm){role=pm[1];n=pm[2]}
      const lm=n.match(/^لجنة.*?بإشراف\s+(.*)$/);if(lm){role="إشراف";n=lm[1]}
      n=n.replace(/\([^)]*\)/g,"").replace(/^[\s(]+|[\s)]+$/g,"").replace(/^(الأستاذ الدكتور|الأستاذ|الدكتور|أ\.\s*د\.?|أ\s*د|د\.|د|السيد|الشيخ)\s+/,"").replace(/^(الدكتور|د\.?)\s+/,"").replace(/^أبي\s/,"أبو ").replace(/\s+/g," ").trim();
      if(n.length>2&&!ED_DESC.test(n)&&!/^[\d٠-٩\s]+$/.test(n))out.push({n,role})})});return out}
const edKey=n=>norm(n).replace(/[ؤ]/g,"و").replace(/[ئ]/g,"ي").replace(/(\S)[اوي]+/g,"$1").replace(/^ابو \S+ (?=\S+ \S+)/,"").split(" ").filter(w=>w!=="بن"&&w!=="ال").map(w=>w.replace(/^ال(?=\S{3})/,"").replace(/^آل$/,"")).filter(Boolean).join(" ");
IXDEF.muhaqqiq={t:"فهرس المحققين",d:"محققو الطبعات المتاحة في «تراث» و«الشاملة»، ومن اعتنى بها أو أشرف عليها، ومع كل واحد كتبه.",build(){let g={};
  B.forEach(b=>{if(!b.tr)return;edParts(b.tr.ed).forEach(p=>{const k=edKey(p.n);const e=g[k]=g[k]||{names:{},bx:[]};e.names[p.n]=(e.names[p.n]||0)+1;if(!e.bx.some(o=>o.b===b))e.bx.push({b,x:p.role})})});
  const sub=(a,b)=>{const x=a.split(" "),y=b.split(" ");if(x[0]!==y[0]||x[x.length-1]!==y[y.length-1]||x.length>=y.length)return false;let i=0;for(const w of y)if(w===x[i])i++;return i===x.length};
  const ks=Object.keys(g);ks.forEach(k=>{if(!g[k])return;const o=ks.find(j=>j!==k&&g[j]&&sub(k,j));if(o){Object.assign(g[o].names,g[k].names);g[k].bx.forEach(x=>{if(!g[o].bx.some(y=>y.b===x.b))g[o].bx.push(x)});delete g[k]}});
  return Object.values(g).map(e=>({k:Object.entries(e.names).sort((a,b)=>b[1]-a[1]||b[0].length-a[0].length)[0][0],bx:e.bx.sort((a,b)=>IXN(a.b.t).localeCompare(IXN(b.b.t),"ar"))})).sort((a,b)=>b.bx.length-a.bx.length||IXN(a.k).localeCompare(IXN(b.k),"ar"))}};
/* العرض */
function ixSide(){$("ix-side").innerHTML=IX_GROUPS.map(([gt,ks])=>`<h4>${gt}</h4>`+ks.filter(k=>IXDEF[k]).map(k=>`<button type="button" data-ix="${k}" aria-pressed="${k===IXCUR}">${IXDEF[k].t.replace(/^فهرس /,"")}</button>`).join("")).join("")}
function ixRows(e,q){
  if(e.html)return e.html.filter(o=>!q||norm(o.t||"").includes(q)).map(o=>o.h);
  if(e.bx)return e.bx.filter(o=>!q||norm(o.b.t+" "+(SM[o.b.a]?.name||"")).includes(q)).map(o=>`<li>${bLink(o.b)}${SM[o.b.a]?` — ${esc(SM[o.b.a].name)}${dT(SM[o.b.a])}`:""}${o.x?` <span class="hint">(${esc(o.x)})</span>`:""}</li>`);
  if(e.books)return e.books.filter(b=>!q||norm(b.t+" "+(SM[b.a]?.name||"")).includes(q)).map(b=>ixBk(b,IXCUR==="fnun"?"":b.ty));
  if(e.ex)return e.ex.filter(x=>!q||norm(x.q+" "+(x.a||"")).includes(q)).map(x=>`<li class="ixex">${exCard(x)}</li>`);
  if(e.chains)return e.chains.filter(c=>!q||c.some(id=>norm(SM[id].name).includes(q))).map(c=>`<li class="chain">${c.map(id=>sLink(SM[id])).join(' <span class="arr">←</span> ')}</li>`);
  if(IXCUR==="thana")return e.items.filter(o=>!q||norm(SM[o.id].name).includes(q)).map(o=>`<li>${sLink(SM[o.id])} <span class="qhit">${qSnip(o.x,[norm(o.w)])}</span>${ixRef(o.ref)}</li>`);
  if(e.sub)return e.sub.map(([l,a])=>{const r=a.filter(o=>!q||norm(SM[o.id].name).includes(q));return r.length?`<li class="ixsub"><b>${l} <span class="num">(${ar(r.length)})</span></b><ul>${r.map(o=>ixWho(o.id,o.x||"",o.ref)).join("")}</ul></li>`:""}).filter(Boolean);
  return e.items.filter(o=>!q||norm(SM[o.id]?.name+" "+(o.x||"")).includes(q)).map(o=>ixWho(o.id,o.x,o.ref));
}
function ixRender(){const def=IXDEF[IXCUR];if(!def)return;
  if(!FULL_OK){$("ix-title").textContent=def.t;$("ix-desc").textContent=def.d;$("ix-body").innerHTML=FULL_WAIT;$("ix-count").textContent="";
    if(!ixRender.w){ixRender.w=1;whenFull(()=>{ixRender.w=0;if(!$("v-idx").hidden)ixRender()},()=>{ixRender.w=0;const w=$("ix-body").querySelector(".fwait");if(w){w.classList.add("err");w.lastChild.textContent=FULL_ERR}})}return}
  const data=IXBUILT[IXCUR]||(IXBUILT[IXCUR]=def.build());const q=norm($("q-idx").value.trim());
  $("ix-title").textContent=def.t;$("ix-desc").textContent=def.d;
  if(def.custom){$("ix-body").innerHTML=ixMapHtml(data,q);$("ix-count").textContent="";return}
  let shown=0,lastGrp=null;const html=data.map(e=>{const kq=q&&norm(String(e.k)).includes(q);const rows=ixRows(e,kq?"":q);if(!rows.length)return "";shown++;
    const gh=e.grp&&e.grp!==lastGrp?(lastGrp=e.grp,`<h3 class="ixgrp">${esc(e.grp)}</h3>`):"";
    const n=e.sub?e.sub.reduce((t,x)=>t+x[1].length,0):rows.length;
    const tree=IXCUR==="buyut"&&e.items.length<=40?famTree(e.items.map(o=>o.id)):"";
    return gh+`<details class="ixe"${q||data.length<=3?" open":""}><summary><span>${esc(String(e.k))}</span> <span class="num">(${ar(e.chains?e.chains.length:n)})</span></summary>${tree}<ul>${rows.join("")}</ul></details>`}).join("");
  $("ix-body").innerHTML=html||`<p class="hint" style="padding:16px">لا مداخل مطابقة.</p>`;
  $("ix-count").textContent=`${ar(shown)} مدخلاً`;try{linkRefs($("ix-body"))}catch(e){}}
function ixOpen(){if(!IXCUR)IXCUR=(()=>{try{return localStorage.getItem("madarij-ix")}catch(e){return null}})()||"alam";if(!IXDEF[IXCUR])IXCUR="alam";ixSide();ixRender()}
$("ix-side").addEventListener("click",e=>{const b=e.target.closest("[data-ix]");if(!b)return;IXCUR=b.dataset.ix;try{localStorage.setItem("madarij-ix",IXCUR)}catch(x){}$("q-idx").value="";ixSide();ixRender();const im=$("ix-title");if(im&&matchMedia("(max-width:820px)").matches)im.scrollIntoView({block:"start"});else window.scrollTo({top:0})});
$("q-idx").addEventListener("input",()=>ixRender());
$("ix-body").addEventListener("click",e=>{const z=e.target.closest("[data-mz]");if(z){z.dataset.mz==="fit"?(MAPVB=null,ixRender()):mapZoom(z.dataset.mz==="in"?0.7:1/0.7);return}const c=e.target.closest("[data-mc]");if(c){MAPC=c.dataset.mc;MAPVB=null;MAPSEL=null;ixRender();return}const d=e.target.closest(".mdot");if(d&&d.dataset.agg){if(MAPDRAG&&MAPDRAG.moved)return;const D=mapData(IXBUILT.kharita,norm($("q-idx").value.trim()));const m=D.pts.filter(p=>p.reg===d.dataset.pl);const f=mapFit(m);const w=Math.min(f[2],MAPFITW*0.6);mapSetVB([f[0]+f[2]/2-w/2,f[1]+f[3]/2-w*IXMAP.H/IXMAP.W/2,w,w*IXMAP.H/IXMAP.W]);ixMapListReg(d.dataset.pl,m);return}if(d&&d.dataset.clu){if(MAPDRAG&&MAPDRAG.moved)return;const m=MAPCLU[d.dataset.pl]||[];const f=mapFit(m);const w=Math.min(f[2],MAPVB[2]*0.6);mapSetVB([f[0]+f[2]/2-w/2,f[1]+f[3]/2-w*IXMAP.H/IXMAP.W/2,w,w*IXMAP.H/IXMAP.W]);ixMapListReg(`${d.dataset.pl} وما حولها`,m);return}if(d){if(MAPDRAG&&MAPDRAG.moved)return;MAPSEL=d.dataset.pl;document.querySelectorAll(".mdot.on").forEach(x=>x.classList.remove("on"));d.classList.add("on");ixMapList(d.dataset.pl);return}const f=e.target.closest(".fn[data-s]");if(f){showSch(f.dataset.s)}});
$("ix-body").addEventListener("keydown",e=>{if(e.key!=="Enter"&&e.key!==" ")return;const d=e.target.closest(".mdot,.fn");if(!d)return;e.preventDefault();d.classList.contains("mdot")?d.click():showSch(d.dataset.s)});
let MAPDRAG=null;const mapPt=(svg,ev)=>{const r=svg.getBoundingClientRect();return [MAPVB[0]+(ev.clientX-r.left)/r.width*MAPVB[2],MAPVB[1]+(ev.clientY-r.top)/r.height*MAPVB[3]]};
$("ix-body").addEventListener("wheel",e=>{const svg=e.target.closest(".mapw svg");if(!svg)return;e.preventDefault();const [cx,cy]=mapPt(svg,e);mapZoom(e.deltaY<0?0.8:1.25,cx,cy)},{passive:false});
const MAPPTR=new Map();let MAPPINCH=null;
$("ix-body").addEventListener("pointerdown",e=>{const svg=e.target.closest(".mapw svg");if(!svg)return;MAPPTR.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(MAPPTR.size===2){const [a,b]=[...MAPPTR.values()];MAPPINCH={d:Math.hypot(a.x-b.x,a.y-b.y)||1,vb:MAPVB.slice(),svg};MAPDRAG=MAPDRAG?{...MAPDRAG,moved:true}:null;return}
  MAPDRAG={x:e.clientX,y:e.clientY,vb:MAPVB.slice(),w:svg.getBoundingClientRect().width,moved:false}});
window.addEventListener("pointermove",e=>{if(MAPPTR.has(e.pointerId))MAPPTR.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(MAPPINCH&&MAPPTR.size>=2){e.preventDefault();const [a,b]=[...MAPPTR.values()];const d=Math.hypot(a.x-b.x,a.y-b.y)||1,f=MAPPINCH.d/d,r=MAPPINCH.svg.getBoundingClientRect(),V=MAPPINCH.vb;
    const mx=((a.x+b.x)/2-r.left)/r.width,my=((a.y+b.y)/2-r.top)/r.height,cx=V[0]+mx*V[2],cy=V[1]+my*V[3],nw=V[2]*f,nh=V[3]*f;mapSetVB([cx-mx*nw,cy-my*nh,nw,nh]);return}
  if(!MAPDRAG)return;const dx=e.clientX-MAPDRAG.x,dy=e.clientY-MAPDRAG.y;if(Math.abs(dx)+Math.abs(dy)>4)MAPDRAG.moved=true;if(!MAPDRAG.moved)return;const s=MAPDRAG.vb[2]/MAPDRAG.w;mapSetVB([MAPDRAG.vb[0]-dx*s,MAPDRAG.vb[1]-dy*s,MAPDRAG.vb[2],MAPDRAG.vb[3]])});
const mapUp=e=>{MAPPTR.delete(e.pointerId);if(MAPPTR.size<2)MAPPINCH=null;if(MAPPTR.size===1&&MAPDRAG){const [q]=[...MAPPTR.values()];MAPDRAG={...MAPDRAG,x:q.x,y:q.y,vb:MAPVB.slice(),moved:true};return}if(!MAPPTR.size&&MAPDRAG)setTimeout(()=>{MAPDRAG=null})};
window.addEventListener("pointerup",mapUp);window.addEventListener("pointercancel",mapUp);
/* الفهارس في الطباعة */
const IX_PRINTABLE=IX_GROUPS.flatMap(g=>g[1]).filter(k=>IXDEF[k]);
let PF_IXSYNC=null;
function pfIxInit(){const el=$("pf-ixl");if(!el||el.dataset.done)return;el.dataset.done=1;el.innerHTML=`<div class="pf-ixa"><button type="button" class="link" id="pf-ixall">الكل</button> · <button type="button" class="link" id="pf-ixnone">لا شيء</button></div>`+IX_GROUPS.map(([gt,ks])=>{const L=ks.filter(k=>IXDEF[k]);return L.length?`<div class="pf-ixg"><div class="pf-ixh"><label class="pf-chk pf-ixgl"><input type="checkbox" data-ixgc checked> <b>${gt}</b></label></div><div class="pf-ixc">${L.map(k=>`<label class="pf-chk"><input type="checkbox" data-ixp="${k}" checked> ${IXDEF[k].t.replace(/^فهرس /,"")}</label>`).join("")}</div></div>`:""}).join("");
  const ixSync=()=>el.querySelectorAll(".pf-ixg").forEach(g=>{const a=[...g.querySelectorAll("input[data-ixp]")],n=a.filter(i=>i.checked).length,c=g.querySelector("[data-ixgc]");c.checked=n===a.length;c.indeterminate=n>0&&n<a.length});el.addEventListener("change",e=>{const c=e.target.closest("[data-ixgc]");if(c)c.closest(".pf-ixg").querySelectorAll("input[data-ixp]").forEach(i=>i.checked=c.checked);ixSync()});PF_IXSYNC=ixSync;$("pf-ixall").onclick=()=>{el.querySelectorAll("input").forEach(i=>{i.checked=true;i.indeterminate=false});pmSum()};$("pf-ixnone").onclick=()=>{el.querySelectorAll("input").forEach(i=>{i.checked=false;i.indeterminate=false});pmSum()}}
const pfIxSel=()=>[...document.querySelectorAll("#pf-ixl input[data-ixp]:checked")].map(i=>i.dataset.ixp);
function ixPrintNodes(k){const def=IXDEF[k],data=IXBUILT[k]||(IXBUILT[k]=def.build()),out=[];const h=document.createElement("h3");h.className="cpart";h.textContent=def.t;out.push({head:h,rows:[]});
  if(k==="kharita"){mapPrintNode().forEach(n=>out.push({blk:n}));return out}
  data.forEach(e=>{const h4=document.createElement("h4");h4.textContent=`${e.k} (${ar(e.chains?e.chains.length:e.bx?e.bx.length:e.books?e.books.length:e.ex?e.ex.length:e.sub?e.sub.reduce((t,x)=>t+x[1].length,0):e.items.length)})`;const ul=document.createElement("ul");
    const li=t=>{const l=document.createElement("li");l.textContent=t;ul.appendChild(l)};const nm=id=>SM[id]?SM[id].name+(dTxt(SM[id])?` (${dPfx(SM[id])}${dTxt(SM[id])})`:""):"";
    if(e.chains)e.chains.forEach(c=>li(c.map(nm).join(" ← ")));else if(e.bx)e.bx.forEach(o=>li(o.b.t+(SM[o.b.a]?` — ${nm(o.b.a)}`:"")+(o.x?` (${o.x})`:"")));else if(e.books)e.books.forEach(b=>li(b.t+(SM[b.a]?` — ${nm(b.a)}`:"")));else if(e.ex)e.ex.forEach(x=>li((x.q||"").slice(0,140)));
    else if(e.sub)e.sub.forEach(([l,a])=>li(`${l}: ${a.map(o=>nm(o.id)).join("، ")}`));else e.items.forEach(o=>li(nm(o.id)+(o.x&&k!=="thana"?` — ${String(o.x).slice(0,120)}`:"")));
    out.push({h4,ul})});return out}



/* رموز: ﵀ ﷿ ﷺ ← (خط Scheherazade New وNoto Sans Symbols مقتطع) */
const psymBuf=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
try{document.fonts.add(new FontFace("PSym",psymBuf(PSYM_A).buffer,{unicodeRange:"U+FD40-FD4F,U+FDF0-FDFF"}));document.fonts.add(new FontFace("PSym",psymBuf(PSYM_B).buffer,{unicodeRange:"U+2190-2194"}))}catch(e){}

/* أزرار البطاقة: الوفيات والإحالات */
document.addEventListener("click",e=>{const b=e.target.closest("#dtog,#rtog");if(!b)return;if(b.id==="dtog")SET.dt=SET.dt===0?1:0;else SET.refs=SET.refs?0:1;saveSet();applyGlobalPrefs();
  const d=document.getElementById("dtog"),r=document.getElementById("rtog");if(d)d.setAttribute("aria-pressed",String(SET.dt!==0));if(r)r.setAttribute("aria-pressed",String(!!SET.refs));try{setUI()}catch(x){}});
/* تلميح عائم لا يخرج عن الشاشة */
(()=>{const T=document.createElement("div");T.id="ftip";T.setAttribute("role","tooltip");document.body.appendChild(T);let cur=null;
  const show=el=>{const t=el.getAttribute("data-tip");if(!t)return;cur=el;T.textContent=t;T.classList.add("on");const r=el.getBoundingClientRect(),W=innerWidth,H=innerHeight;T.style.left="0px";T.style.top="0px";
    const w=T.offsetWidth,h=T.offsetHeight;let x=r.right-w;if(x<8)x=Math.min(r.left,W-w-8);x=Math.max(8,Math.min(x,W-w-8));let y=r.bottom+6;if(y+h>H-8&&r.top-h-6>8)y=r.top-h-6;T.style.left=x+"px";T.style.top=y+"px"};
  const hide=()=>{cur=null;T.classList.remove("on")};
  document.addEventListener("pointerover",e=>{const el=e.target.closest(".tip[data-tip]");if(el&&el!==cur)show(el);else if(!el&&cur)hide()});
  document.addEventListener("focusin",e=>{const el=e.target.closest(".tip[data-tip]");if(el)show(el)});document.addEventListener("focusout",hide);
  addEventListener("scroll",hide,true);addEventListener("resize",hide)})();

/* بحث داخل البطاقة: فلتر فوري */
function dfClear(){drawer.classList.remove("dffilter");drawer.querySelectorAll(".dfkeep,.dfhit").forEach(x=>x.classList.remove("dfkeep","dfhit"));drawer.querySelectorAll("mark.dfm").forEach(m=>{const t=document.createTextNode(m.textContent);m.replaceWith(t)});drawer.normalize()}
function dfKeepHead(el){let n=el,first=true;while(n&&n!==drawer){if(!first)n.classList.add("dfkeep");first=false;let p=n.previousElementSibling;
    if(n.tagName==="DD"&&p&&p.tagName==="DT")p.classList.add("dfkeep");
    let sub=false;while(p){if(p.tagName==="H4"||p.tagName==="H2"||p.tagName==="H3"){p.classList.add("dfkeep");break}if(/^H[56]$/.test(p.tagName)&&!sub){p.classList.add("dfkeep");sub=true}p=p.previousElementSibling}
    n=n.parentElement}}
function dfRun(q){dfClear();const info=document.getElementById("dfres");const toks=norm(q.trim()).split(/\s+/).filter(t=>t.length>1);if(!toks.length){if(info)info.textContent="";return}
  const rx=toks.map(t=>new RegExp(rxTok(t)));const units=[...drawer.querySelectorAll("li,p,dd,.note")].filter(el=>!el.closest(".dbar,#dfind-p")&&!el.querySelector("li,p,dd,.note")&&el.offsetParent!==null);
  const hits=units.filter(el=>{const t=el.innerText;return rx.every(r=>r.test(t))});
  drawer.classList.add("dffilter");const h2=drawer.querySelector(":scope>h2");if(h2)h2.classList.add("dfkeep");
  hits.forEach(el=>{el.classList.add("dfhit");dfKeepHead(el);
    const one=new RegExp("("+toks.map(rxTok).join("|")+")","g");const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const ns=[];let n;while(n=tw.nextNode())ns.push(n);
    ns.forEach(t=>{const v=t.nodeValue;one.lastIndex=0;if(!one.test(v))return;const f=document.createDocumentFragment();v.split(one).forEach((x,i)=>{if(!x)return;if(i%2){const m=document.createElement("mark");m.className="dfm";m.textContent=x;f.appendChild(m)}else f.appendChild(document.createTextNode(x))});t.replaceWith(f)})});
  if(info)info.textContent=hits.length?`${ar(hits.length)} ${hits.length===1?"نتيجة":hits.length===2?"نتيجتان":hits.length<=10?"نتائج":"نتيجة"}`:"لا نتائج";drawer.scrollTop=0}
document.addEventListener("click",e=>{const b=e.target.closest("#dfind");if(b){let p=document.getElementById("dfind-p");if(p){dfClear();p.remove();b.setAttribute("aria-expanded","false");return}
    p=document.createElement("div");p.id="dfind-p";p.innerHTML=`<div class="search"><input id="dfq" type="search" placeholder="ابحث في هذه البطاقة…" aria-label="ابحث في هذه البطاقة" autocomplete="off"></div><div id="dfres" class="dfn" aria-live="polite"></div>`;const db=drawer.querySelector(".dbar");db.after(p);p.style.top=(db.offsetHeight-parseFloat(getComputedStyle(drawer).paddingTop))+"px";b.setAttribute("aria-expanded","true");
    p.querySelector("#dfq").addEventListener("input",ev=>dfRun(ev.target.value));p.querySelector("#dfq").focus();return}});

/* شجرة الكتاب: أصله وما تفرع منه، ملوّنة بالنوع */
const TYCOL={"مرجع":"#7d6b5a","أحاديث أحكام":"#2c9aa3","متن":"#2f7d6b","شرح":"#3d6fb6","حاشية":"#8b5ca8","مختصر":"#d0673f","نظم":"#b8862b","تصحيح":"#c23f6e","تخريج":"#1f9a8a","زوائد":"#7a7f2a","غريب":"#5b7f95","جمع":"#9a6b3f","تكملة":"#4d7a2a"};
const tyCol=t=>TYCOL[t]||"#8a8f8c";
let BT_DEPTH=1;
function bookTree(id){const chain=[id];let g=0;while(BM[chain[0]]&&BM[chain[0]].b&&BM[BM[chain[0]].b]&&!chain.includes(BM[chain[0]].b)&&g++<20)chain.unshift(BM[chain[0]].b);const r=chain[0];
  const nodes=[],ch={},seen=new Set();chain.slice(0,-1).forEach((x,i)=>{seen.add(x);nodes.push({id:x,d:i});ch[x]=[chain[i+1]]});
  const D0=chain.length-1,DEP=BT_DEPTH;const more={};const desc=x=>{let n=0;const st=[...kids(x)];const sn=new Set();while(st.length){const c=st.pop();if(sn.has(c.id))continue;sn.add(c.id);n++;st.push(...kids(c.id))}return n};
  const walk=(x,d)=>{if(seen.has(x)||nodes.length>400)return;seen.add(x);nodes.push({id:x,d});const k=(x===id?kids(x).concat(kids2(x)):kids(x)).map(c=>c.id).filter(c=>BM[c]&&!seen.has(c));if(d-D0>=DEP){ch[x]=[];const n=desc(x);if(n)more[x]=n;return}ch[x]=k;k.forEach(c=>walk(c,d+1))};walk(id,D0);
  if(nodes.length<2)return "";
  const types=[...new Set(nodes.map(n=>BM[n.id].ty))];
  const legend=`<div class="btl">${types.map(t=>`<span class="btli"><span class="num btc-n" style="--c:${tyCol(t)}">${ar(nodes.filter(n=>BM[n.id].ty===t).length)}</span>${esc(t)}</span>`).join("")}</div>`;
  /* العرض: سلسلة الأصول عموداً، ثم ما بُني عليه مجموعاً بالنوع في لوحات ملونة (بلا خطوط متقاطعة) */
  const sub=x=>{const a=SM[BM[x].a];return a?a.name+(a.d?` (${dPfx(a)}${dTxt(a)})`:""):""};
  const node=x=>`<button type="button" class="btn-n${x===id?" cur":""}" data-b="${x}" title="${esc(BM[x].t)} — ${esc(BM[x].ty)}" style="--c:${tyCol(BM[x].ty)}"><b>${esc(BM[x].t)}</b><small><span class="btty">${esc(BM[x].ty)}</span>${sub(x)?" "+esc(sub(x)):""}</small>${more[x]?`<em class="btmore" title="بُني عليه ${ar(more[x])}">+${ar(more[x])}</em>`:""}</button>`;
  /* كتب الجمع بين كتابين (b2): الخط المنقّط للزيادات */
  const coOf=x=>{const J=BM[x];if(!J||!J.b2||!BM[J.b2])return null;return x===id?null:(J.b2===id?J.b:J.b===id?J.b2:null)};
  const jlab=(J,isB2)=>J.bj==="add"?`<small class="btjl">${isB2?"الزيادات":"الأصل"}</small>`:"";
  const jd=(J,isB2)=>isB2&&J.bj==="add"?" dash":"";
  const mnode=x=>node(x).replace('class="btn-n','class="btn-n mini');
  const slot=x=>{const co=coOf(x);if(!co)return node(x);const J=BM[x];
    return `<div class="btjc"><div class="btj3"><div></div><div class="c${jd(J,id===J.b2)}"><i class="btjf"></i><i class="btjh"></i></div><div class="s${jd(J,co===J.b2)}">${mnode(co)}${jlab(J,co===J.b2)}<i class="btjf"></i><i class="btjh"></i></div></div><span class="btarr" aria-hidden="true"></span>${node(x)}</div>`};
  const gnode=x=>{const co=coOf(x);if(!co)return node(x);const J=BM[x];return `<span class="btjg">${node(x)}<small class="btjgc${jd(J,co===J.b2)}">${J.bj==="add"?(co===J.b2?"＋ ومعه زيادات":"أصله"):"⇄ جمعٌ مع"} «${esc(BM[co].t)}»</small></span>`};
  const ARR=`<span class="btarr" aria-hidden="true"></span>`,NOH=`<span class="btarr nohead" aria-hidden="true"></span>`;
  const upOf=y=>{const up=[];let u=BM[y],g=0;while(u&&u.b&&BM[u.b]&&!up.includes(u.b)&&g++<20){up.unshift(u.b);u=BM[u.b]}return up};
  /* يرسم chain[a..b]؛ virt: chain[a] مرسوم فوق (يصل منه خط فقط). مسار جانبي يخرج من أصلٍ مشترك بدل تكراره */
  const R=(a,b,virt)=>{let h="",i=a;
    while(i<=b){const x=chain[i],skip=i===a&&virt;let ev=null;
      for(let q=b;q>i&&!ev;q--){const J=BM[chain[q]];if(!J.b2||!BM[J.b2])continue;
        if(J.b2===x&&q>=i+2)ev={q,J,side:null};
        else if(!chain.includes(J.b2)){const up=upOf(J.b2),k=up.lastIndexOf(x);if(k>=0&&!up.slice(k+1).some(y=>chain.includes(y)))ev={q,J,side:up.slice(k+1).concat(J.b2)}}}
      if(ev){const {q,J,side}=ev,d=J.bj==="add"?" d":"";const ci=q-1>i?R(i,q-1,true):"";
        const sc=side?`<i class="btjt"></i><i class="btjf"></i>${ARR}${side.slice(0,-1).map(y=>mnode(y)+ARR).join("")}${node(side[side.length-1])}${jlab(J,true)}<i class="btjs${d}"></i><i class="btjh${d}"></i>`:`<i class="btjt"></i><i class="btjf${d}"></i>${jlab(J,true)}<i class="btjh${d}"></i>`;
        h+=(skip?"":node(x)+NOH)+`<div class="btj3 dia"><div></div><div class="c"><i class="btjt"></i><i class="btjs"></i>${ci}${jlab(J,false)}<i class="btjf"></i><i class="btjh"></i></div><div class="s">${sc}</div></div>`+ARR;i=q;continue}
      const J=i<b?BM[chain[i+1]]:null;
      if(!skip&&J&&J.b2&&BM[J.b2]&&!chain.includes(J.b2)){const d=J.bj==="add"?" d":"";h+=`<div class="btj3"><div></div><div class="c">${node(x)}${jlab(J,false)}<i class="btjf"></i><i class="btjh"></i></div><div class="s">${upOf(J.b2).map(y=>mnode(y)+ARR).join("")}${node(J.b2)}${jlab(J,true)}<i class="btjf${d}"></i><i class="btjh${d}"></i></div></div>`+ARR;i++;continue}
      if(!skip)h+=node(x)+(i<b?ARR:"");i++}
    return h};
  const chainHtml=R(0,chain.length-1,false);
  const TYPL={"متن":"المتون","شرح":"الشروح","حاشية":"الحواشي","مختصر":"المختصرات","نظم":"المنظومات","تصحيح":"كتب التصحيح","تخريج":"التخريجات","زوائد":"الزوائد","غريب":"كتب الغريب","جمع":"الجوامع","تكملة":"التكملات","أحاديث أحكام":"أحاديث الأحكام","مرجع":"المراجع"};
  const TO=["متن","شرح","حاشية","مختصر","نظم","تصحيح","تخريج","زوائد","غريب","جمع","تكملة","أحاديث أحكام","مرجع"];
  const L1=(ch[id]||[]).slice();const gp={};L1.forEach(x=>(gp[BM[x].ty]=gp[BM[x].ty]||[]).push(x));
  const gk=Object.keys(gp).sort((p,q)=>((TO.indexOf(p)+99)%99)-((TO.indexOf(q)+99)%99));
  const groupHtml={};gk.forEach(t=>groupHtml[t]=`<section class="btgp" style="--c:${tyCol(t)}"><h5><i></i>${esc(TYPL[t]||t)} <span class="num btc-n">${ar(gp[t].length)}</span></h5><div class="btgi">${gp[t].sort((p,q)=>((SM[BM[p].a]||{}).d||9999)-((SM[BM[q].a]||{}).d||9999)).map(gnode).join("")}</div></section>`);
  /* إن اتسع صف واحد لكل الفروع: شجرة بخطوط؛ وإلا فلوحات الأنواع */
  const cv=bookTree.cv||(bookTree.cv=document.createElement("canvas").getContext("2d"));const ff=getComputedStyle(document.body).fontFamily;
  const wOf=x=>{cv.font=`600 13.5px ${ff}`;const a=cv.measureText(BM[x].t).width;cv.font=`400 11px ${ff}`;return Math.min(360,Math.max(140,Math.max(a,cv.measureText(BM[x].ty+" · "+sub(x)).width)*1.06+30))};
  const avail=bookTree.printW?bookTree.printW-20:Math.max(260,Math.min(960,innerWidth-32)-20);const L1s=L1.slice().sort((p,q)=>((TO.indexOf(BM[p].ty)+99)%99)-((TO.indexOf(BM[q].ty)+99)%99)||((SM[BM[p].a]||{}).d||9999)-((SM[BM[q].a]||{}).d||9999));
  const gW=t=>Math.min(avail-24,gp[t].reduce((a,x)=>a+Math.min(340,wOf(x))+8,0)+28);
  const packRows=()=>{const rows=[];gk.forEach(t=>{const w=gW(t);const r=rows.find(r=>r.w+w+10<=avail-24);if(r){r.g.push(t);r.w+=w+10}else rows.push({g:[t],w})});
    return rows.map(r=>`<div class="btgr">${r.g.map(t=>groupHtml[t]).join("")}</div>`).join("")};
  const rowFits=L1.length&&L1s.reduce((t,x)=>t+wOf(x)+(coOf(x)?wOf(coOf(x))*1.7+40:0)+14,0)<=avail;
  const below=!L1.length?"":rowFits?`<span class="btarr nohead" aria-hidden="true"></span><div class="btrow${L1s.length===1?" one":""}">${L1s.map(x=>`<div class="btk">${slot(x)}</div>`).join("")}</div>`:`<span class="btarr" aria-hidden="true"></span><div class="btg2" data-pack="1"><div class="btg2h">ما بُني عليه مباشرة <span class="num btc-n" style="--c:var(--muted)">${ar(L1.length)}</span></div>${gk.map(t=>groupHtml[t]).join("")}</div>`;
  const graph=`<div class="btw"><div class="btc">${chainHtml}${below}</div></div>`;
  /* نسخة متدرجة (للطباعة وللشجرة الكبيرة) */
  const li=x=>`<li><span class="bti${x===id?" cur":""}" style="--c:${tyCol(BM[x].ty)}"><i></i>${bLink(BM[x])} <span class="chip ty">${esc(BM[x].ty)}</span>${SM[BM[x].a]?` — ${esc(SM[BM[x].a].name)}${dT(SM[BM[x].a])}`:""}${more[x]?` <span class="hint">(و${ar(more[x])} مما بُني عليه)</span>`:""}</span>${ch[x].length?`<ul>${ch[x].map(li).join("")}</ul>`:""}</li>`;
  const big=false;
  return `<h4>شجرة الكتاب <span class="num">(${ar(nodes.length)})</span></h4>${legend}${big?"":graph}<ul class="btind${big?" show":""}">${li(r)}</ul>`}
document.addEventListener("click",e=>{const n=e.target.closest(".btn-n[data-b]");if(!n)return; /* يفتحها المعالج العام لـ data-b؛ هنا التمرير إلى الشجرة */
  setTimeout(()=>{const h=[...drawer.querySelectorAll(":scope > h4")].find(h=>/^\s*شجرة الكتاب/.test(h.textContent));if(!h)return;const bar=drawer.querySelector(".dbar");drawer.scrollTop+=h.getBoundingClientRect().top-drawer.getBoundingClientRect().top-(bar?bar.offsetHeight:56)-8},60)});
new MutationObserver(()=>{const w=drawer.querySelector(".btw:not([data-sc])");if(!w)return;w.dataset.sc=1;const c=w.querySelector(".btn-n.cur");if(!c)return;const t=c.offsetLeft+c.offsetWidth/2-w.clientWidth/2;w.scrollLeft=getComputedStyle(w).direction==="rtl"?t-(w.scrollWidth-w.clientWidth):t}).observe(drawer,{childList:true});

/* رصّ لوحات الأنواع بحسب عرضها الفعلي على الشاشة (يتغير مع حجم النافذة) */
function packBT(root){(root||document).querySelectorAll(".btg2[data-pack]").forEach(box=>{if(!box.offsetParent)return;const P=[...box.querySelectorAll(".btgp")];if(!P.length)return;
  box.querySelectorAll(":scope > .btgr").forEach(r=>{[...r.children].forEach(c=>box.appendChild(c));r.remove()});
  const cs=getComputedStyle(box),W=box.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),GAP=10;
  const ws=P.map(p=>{p.style.width="max-content";p.style.maxWidth=W+"px";const w=Math.min(W,Math.ceil(p.getBoundingClientRect().width)+1);p.style.width="";p.style.maxWidth="";return w});
  const order=P.map((p,i)=>i).sort((a,b)=>ws[b]-ws[a]);const rows=[];
  order.forEach(i=>{let best=null;rows.forEach(r=>{const rem=W-r.w-GAP;if(ws[i]<=rem&&(!best||rem<W-best.w-GAP))best=r});if(best){best.i.push(i);best.w+=ws[i]+GAP}else rows.push({i:[i],w:ws[i]})});
  const multi=i=>P[i].querySelectorAll(".btn-n").length>1;
  for(let k=rows.length-1;k>=0;k--){const r=rows[k];if(r.i.length!==1||ws[r.i[0]]>W*0.5||rows.length<2)continue;const w=ws[r.i[0]];
    const cand=rows.filter(q=>q!==r&&q.i.some(multi)&&q.w+w+GAP<=W*1.4).sort((a,b)=>a.w-b.w)[0];if(cand){cand.i.push(r.i[0]);cand.w+=w+GAP;rows.splice(k,1)}}
  rows.forEach(r=>{r.i.sort((a,b)=>a-b);r.k=Math.min(...r.i)});rows.sort((a,b)=>a.k-b.k);
  rows.forEach(r=>{const d=document.createElement("div");d.className="btgr";r.i.forEach(i=>d.appendChild(P[i]));box.appendChild(d)})})}
new MutationObserver(()=>requestAnimationFrame(()=>packBT(drawer))).observe(drawer,{childList:true});
let packTm;addEventListener("resize",()=>{clearTimeout(packTm);packTm=setTimeout(()=>packBT(drawer),120)});

/* ===== بطاقة الكتاب بأقسام موحدة (تجربة) ===== */
const BKSEC=new Set(["muntaha"]);
const BK_T=[["def","التعريف"],["nisba","نسبته"],["mak","مكانته وثناء العلماء"],["manhaj","منهجه ومصادره"],["mss","نسخه الخطية"],["tab","طبعاته"],["built","شجرة الكتاب وما بُني عليه"],["faw","فوائد"],["sib","للمؤلف أيضاً"],["ex","أمثلة فقهية من مدارج"]];
const KQ2BK={"التعريف به":"def","نسبته":"nisba","مكانته":"mak","ثناء العلماء عليه":"mak","منهج مؤلفه":"manhaj","مصادره":"manhaj","نسخه الخطية":"mss","طبعاته":"tab","شروحه وحواشيه وما بُني عليه":"faw","فوائد":"faw"};
function showBookSec(b,au,base,k,sib){
  const id=b.id,G={};BK_T.forEach(([x])=>G[x]=[]);
  const li=f=>`<li>${A(f.t)}${srcRef(f.s)}</li>`;
  (b.kq||[]).filter(f=>!f.m).forEach(f=>G[KQ2BK[f.k]||"faw"].push(f));
  (b.xs||[]).forEach(x=>G[x.k&&x.k!=="built"?x.k:"faw"].push(x));
  {const nk=t=>String(t).replace(/[«»().،,:؛\s]/g,"").replace(/^و?(هو|هي)?/,"");const seen=new Set(G.tab.map(f=>nk(f.t)));(Array.isArray(b.prn)?b.prn:[]).map(x=>({t:x.n,s:x.s})).concat(dfpNew(b,(Array.isArray(b.prn)?b.prn:[]).map(x=>x.s).concat((b.kq||[]).map(x=>x.s),(b.xs||[]).map(x=>x.s)))).forEach(x=>{const k=nk(x.t);if(seen.has(k))return;seen.add(k);G.tab.push(x)})}
  const BARE_PR=/^\s*(?:وهو\s+)?(?:مطبوع|مطبوعة|طُبع|طبع|طُبعت|طبعت)(?:\s+(?:مراراً|مرارا|عدة مرات|غير مرة|أكثر من مرة|متداول))?\s*[.،]?\s*$/;const VOL_PR=/^\s*(?:وهو\s+)?(?:مطبوع|مطبوعة|طُبع|طبع|طُبعت|طبعت)\s+في\s+(?:مجلد|مجلدين|جزء|جزأين|جزئين|(?:\S+\s+)?(?:مجلدات|أجزاء|مجلداً|جزءاً)|مجلد واحد|جزء واحد)(?:\s+(?:كبير|ضخم|لطيف|صغير|كبار))?\s*[.،]?\s*$/;const TTL_PR=/^\s*«[^»]+»\s*(?:نظماً\s*)?(?:مطبوع|مطبوعة)\s*[.،]?\s*$/,LAH_PR=/^\s*«?\s*له\s+[^«»]*،\s*مطبوع\s*»?\s*$/,MRR_PR=/^\s*مطبوع\s+طُ?بع\s+مراراً?\s*$/;G.tab=G.tab.filter(f=>{const r=String(f.t),t=r.replace(/[«»]/g,"");return !BARE_PR.test(t)&&!VOL_PR.test(t)&&!TTL_PR.test(r)&&!LAH_PR.test(r)&&!MRR_PR.test(r)});
  const secs=[],body={};
  const put=(key,cnt,html)=>{if(!html)return;const t=BK_T.find(x=>x[0]===key)[1];secs.push([key,t]);body[key]=`<h4 id="bx-${key}">${t}${cnt?` <span class="num">(${ar(cnt)})</span>`:""}</h4>${html}`};
  const ul=a=>a.length?`<ul class="ql">${a.map(li).join("")}</ul>`:"";
  {const dk=new Set((String(b.df||"").match(/\[\[[^\]]*\]\]/g)||[]).flatMap(r=>refKeys(r.slice(2,-2))));const nz=t=>String(t||"").replace(/\{[sb]:\w+\}/g,"").replace(/\(كذا في المصدر\)/g,"").replace(/[«»()\[\].،,:؛\s"]/g,"").replace(/[ىي]/g,"ي").replace(/[أإآ]/g,"ا");const tt=nz(b.t),d0=nz(String(b.df||"").slice(0,240));G.def=G.def.filter(f=>{if(refKeys(f.s).some(k=>dk.has(k)))return false;const x=nz(f.t);if(x.length<=tt.length+12&&(tt.includes(x)||x.includes(tt)||d0.includes(x)))return false;return true})}
  put("def",0,(b.df?`<div class="note bdef">${defTxt(b.df)}</div>`:b.n?`<div class="note">${esc(b.n)}</div>`:"")+ul(G.def));
  if(typeof mkBookSec==="function"){const h=mkBookSec(b);if(h){secs.push(["sifa","صفة الكتاب ومنهجه"]);body.sifa=`<h4 id="bx-sifa">صفة الكتاب ومنهجه</h4>${h}`}}
  ["nisba","mak","manhaj","mss","tab"].forEach(x=>put(x,G[x].length,ul(G[x])));
  if(typeof mkEdSec==="function"){const h=mkEdSec(b);if(h){secs.push(["ed","دليل الطبعات"]);body.ed=`<h4 id="bx-ed">دليل الطبعات: الطبعة الموصى بها ومقدمتها</h4>${h}`}}
  const tr=(bookTree(id)||"").replace(/^<h4>شجرة الكتاب.*?<\/h4>/,""),kl=k.length?`<ul>${k.map(c=>`<li>${bLink(c)} <span class="chip ty">${esc(c.ty)}</span> — ${esc(SM[c.a]?.name||"")}${dT(SM[c.a])}</li>`).join("")}</ul>`:"";
  put("built",k.length+G.built.length,(tr||"")+(G.built.length?ul(G.built):"")+(kl?`<details class="bkl"><summary>قائمة ما بُني عليه (${ar(k.length)})</summary>${kl}</details>`:""));
  put("faw",G.faw.length,ul(G.faw));
  put("sib",sib.length,sib.length?`<ul>${sib.slice(0,40).map(c=>`<li>${bLink(c)}</li>`).join("")}</ul>${sib.length>40?`<p class="hint">و${ar(sib.length-40)} أخرى في بطاقة المؤلف.</p>`:""}`:"");
  const ex=EXB[id]||[];put("ex",ex.length,ex.map(e=>exCard(e,id)).join(""));
  const toc=`<nav class="btoc" aria-label="أقسام الكتاب">${secs.map(([x,t])=>`<button type="button" data-jump="bx-${x}">${t}</button>`).join("")}</nav>`;
  openDrawer(`<h2>${esc(b.t)}</h2><div class="hrow"><span class="chip ty">${esc(b.ty)}</span>${b.st?`<span class="chip st">${b.st}</span>`:""}${recChip(b.r)}</div><div class="hrow srow">${bookSrcTips(b)?`<span class="srcic" title="المصادر: اضغط أي مصدر لفتح موضعه" aria-hidden="true">${SVG_LINK}</span>`:""}${bookSrcTips(b)}${prTip(b)}</div>
  <dl><dt>المؤلف</dt><dd>${au?sLink(au):"—"}</dd>${au&&((BIO[au.id]||{}).x||{}).mz?`<dt>مذهب المؤلف</dt><dd>${A(BIO[au.id].x.mz.t)}</dd>`:""}
  ${base?`<dt>مبني على</dt><dd>${b.b2&&BM[b.b2]?(b.bj==="add"?`${bLink(base)}، ومعه زيادات ${bLink(BM[b.b2])}`:`جمعٌ بين ${bLink(BM[b.b2])} و${bLink(base)}`):bLink(base)}</dd>`:""}
  ${b.tr?trRows(b.tr).map(([x,v])=>`<dt>${x}</dt><dd>${A(v)}</dd>`).join(""):""}</dl>
  ${toc}${secs.map(([x])=>body[x]).join("")}`,{k:"b",id});
}


/* صفحة الطباعة: تبويبات وملخص (٢٠٢٦-١٠-٢٤) */
let PF_TAB="cont";
function pfTab(t){PF_TAB=t;pm.querySelectorAll(".pf-tabs [role=tab]").forEach(b=>{const on=b.dataset.pt===t;b.setAttribute("aria-selected",String(on));b.tabIndex=on?0:-1});pm.querySelectorAll(".pf-panel").forEach(x=>x.hidden=x.id!=="pfp-"+t)}
pm.querySelector(".pf-tabs").addEventListener("click",e=>{const b=e.target.closest("[role=tab]");if(b)pfTab(b.dataset.pt)});
pm.querySelector(".pf-tabs").addEventListener("keydown",e=>{const L=[...pm.querySelectorAll(".pf-tabs [role=tab]")],i=L.findIndex(b=>b.dataset.pt===PF_TAB);let n=null;if(e.key==="ArrowLeft")n=(i+1)%L.length;else if(e.key==="ArrowRight")n=(i-1+L.length)%L.length;if(n==null)return;e.preventDefault();pfTab(L[n].dataset.pt);L[n].focus()});
function pfDecor(){const m=pfv("pf-m"),cust=m==="c";
  const cb=$("pf-custom");cb.hidden=false;cb.classList.toggle("pf-off",!cust);cb.querySelectorAll("input").forEach(i=>i.disabled=!cust);
  const ci=$("pf-cinfo");ci.hidden=cust;ci.innerHTML=m==="f"?`<b>الكتاب كاملاً</b> يشمل كل العلماء (<span class="num">${ar(DATA.S.length)}</span>) وكل الكتب (<span class="num">${ar(DATA.B.length)}</span>)، ومعها شجرة المتون والأمثلة الفقهية. لتحديد علماء أو كتب بعينها اختر «طباعة مخصّصة».`:"";
  const sb=$("pf-secblk");sb.hidden=false;sb.classList.toggle("pf-off",m==="s");sb.querySelectorAll("input").forEach(i=>i.disabled=m==="s");
  const si=$("pf-sinfo");si.hidden=m!=="s";si.textContent=m==="s"?"أقسام البطاقات في العينة ثابتة.":"";
  const nix=pm.querySelectorAll("#pf-ixl input[data-ixp]:checked").length;$("pf-tbix").textContent=nix?ar(nix):"";
  const sS=[...$("pf-sS").querySelectorAll("input")],sB=[...$("pf-sB").querySelectorAll("input")];
  const cnt=a=>`${ar(a.filter(i=>i.checked&&i.id!=="pf-gE").length)} من ${ar(a.filter(i=>i.id!=="pf-gE").length)}`;
  const ready=m==="s"||(m==="f"&&pfDefault());
  let what;if(m==="f")what=`كل العلماء (${ar(DATA.S.length)}) وكل الكتب (${ar(DATA.B.length)})`;else if(m==="s")what="عينة مصغّرة";else{const q=pfSel();what=`${ar(q.S.length)} عالماً، ${ar(q.B.length)} كتاباً`}
  const lab=n=>{const r=pm.querySelector(`input[name="${n}"]:checked`);return r?r.parentElement.textContent.trim():""};
  const rows=[["المحتوى",what],["أقسام العالم",m==="s"?"ثابتة":cnt(sS)],["أقسام الكتاب",m==="s"?"ثابتة":cnt(sB)],["الفهارس",nix?`${ar(nix)} من ${ar(pm.querySelectorAll("#pf-ixl input[data-ixp]").length)}`:"بلا فهارس"],["الإحالات",lab("pf-r")],["الروابط",lab("pf-l")],["الشيوخ والتلاميذ",lab("pf-rel")],["طريقة الإنشاء",ready?"ملف جاهز يُنزَّل فوراً":"يُنشأ في المتصفح"]];
  pfSecSync();
  $("pf-slist").innerHTML=rows.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}

/* أقسام البطاقات: مربع العنوان يختار القسم كله */
pm.addEventListener("change",e=>{const c=e.target.closest("[data-secall]");if(!c)return;const box=$(c.dataset.secall);box.querySelectorAll("input").forEach(i=>{i.checked=c.checked;i.indeterminate=false});if(PF_SYNC)PF_SYNC();pmSum()},true);
function pfSecSync(){pm.querySelectorAll("[data-secall]").forEach(c=>{const a=[...$(c.dataset.secall).querySelectorAll("input")].filter(i=>i.id!=="pf-gE"),n=a.filter(i=>i.checked).length;c.checked=n===a.length;c.indeterminate=n>0&&n<a.length})}

/* ===== روابط العلماء والكتب وأقسامها (٢٠٢٦-١٢-٢٠) =====
   البطاقة المفتوحة تظهر في عنوان المتصفح: ‎#s/<العالم>‎ أو ‎#b/<الكتاب>‎، والقسم بعدها: ‎#s/ahmad/fam‎.
   زر الرابط في شريط البطاقة ينسخ رابطها، وزر الرابط بجانب عنوان القسم ينسخ رابط القسم. */
const lkHash=(k,id,sec)=>"#"+k+"/"+encodeURIComponent(id)+(sec?"/"+encodeURIComponent(sec):"");
/* داخل نسخة المشاركة (إطار claude.ai) يُنسخ رابط الموقع نفسه */
const lkUrl=h=>(/(^|\.)mdarej\.com$|^localhost$|^127\./.test(location.hostname)?location.origin+location.pathname:"https://fhrs.mdarej.com/")+"?"+h.slice(1);
function lkSet(h){try{if(location.hash!==h)history.replaceState(null,"",h)}catch(e){}}
/* فتح بطاقة أو إغلاقها يضيف خطوة في تاريخ المتصفح، فزر «رجوع» يعود إلى البطاقة السابقة ولا يخرج من الموسوعة */
let lkPop=false;function lkPush(h){if(lkPop)return lkSet(h);try{if(location.hash!==h)history.pushState(null,"",h)}catch(e){}}
function lkView(){const t=tabs.find(b=>b.getAttribute("aria-selected")==="true");return t?t.dataset.v:"books"}
const lkSecKey=h=>(h.id||"").replace(/^[sb]x-/,"");
function lkCopy(h,msg){const u=lkUrl(h);const done=()=>say(msg);
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(u).then(done).catch(fb);else fb();
  function fb(){const ta=document.createElement("textarea");ta.value=u;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");done()}catch(e){say("تعذّر النسخ")}ta.remove()}}
function lkCopySec(h){if(!CUR)return;const k=lkSecKey(h);const hh=lkHash(CUR.k,CUR.id,k);lkSet(hh);lkCopy(hh,"نُسخ رابط القسم")}
const lkOpenDrawer=openDrawer;
openDrawer=function(html,entry){
  lkOpenDrawer(html,entry);
  if(!entry)return;
  const pre=entry.k==="b"?"bx-":"sx-";
  drawer.querySelectorAll(":scope > h4").forEach((h,i)=>{if(!h.id)h.id=pre+"q"+(i+1);h.style.scrollMarginTop="64px";
    const a=h.querySelector(".h4act");if(a)a.insertAdjacentHTML("afterbegin",`<button type="button" class="h4b" data-h4="link" title="نسخ رابط القسم" aria-label="نسخ رابط القسم">${SVG_LINK}</button>`)});
  const cp=document.getElementById("dcopy");
  if(cp){cp.insertAdjacentHTML("beforebegin",`<button class="close icbtn" id="dlink" type="button" title="نسخ رابط البطاقة" aria-label="نسخ رابط البطاقة">${SVG_LINK}</button>`);
    document.getElementById("dlink").onclick=()=>{const h=lkHash(CUR.k,CUR.id);lkSet(h);lkCopy(h,"نُسخ رابط البطاقة")};
    cp.insertAdjacentHTML("beforebegin",`<button class="close icbtn" id="dnote" type="button" title="أرسل ملاحظة على هذه البطاقة" aria-label="أرسل ملاحظة على هذه البطاقة">${SVG_NOTE}</button>`);
    document.getElementById("dnote").onclick=()=>fbOpen()}
  lkPush(lkHash(entry.k,entry.id));
};
const lkCloseDrawer=closeDrawer;
closeDrawer=function(){lkCloseDrawer();lkPush("#"+lkView())};
function lkGo(){
  let hs="";try{hs=decodeURIComponent(location.hash||"")}catch(e){hs=location.hash||""}
  let m=hs.match(/^#([sb])\/([^/]+)(?:\/([^/]+))?$/);
  /* رابط بصيغة ?s/… (لا يضيع حين يفتحه برنامج آخر في المتصفح) */
  if(!m){let q="";try{q=decodeURIComponent(location.search||"")}catch(e){}const n=q.match(/^\?([sb])[\/=]([^/&]+)(?:\/([^&]+))?/);
    if(n){m=n;if(/[?&]note=1/.test(q))setTimeout(()=>whenFull(()=>{try{fbOpen()}catch(e){}}),400);try{history.replaceState(null,"",location.pathname+"#"+n[1]+"/"+n[2]+(n[3]?"/"+n[3]:""))}catch(e){}}}
  if(!m)return false;
  const k=m[1],id=decodeURIComponent(m[2]),sec=m[3]?decodeURIComponent(m[3]):"";
  if(k==="s"?!SM[id]:!BM[id])return false;
  if(!FULL_OK){cardWait(()=>{lkPop=true;try{lkGo()}catch(e){console.error(e)}finally{lkPop=false}});return true}
  if(!(CUR&&CUR.k===k&&CUR.id===id&&!drawer.hidden)){k==="b"?showBook(id):showSch(id)}
  if(sec){const h=document.getElementById((k==="b"?"bx-":"sx-")+sec);if(h){h.scrollIntoView({block:"start"});lkSet(lkHash(k,id,sec))}}
  return true}
function lkNav(){lkPop=true;try{if(!lkGo()&&!drawer.hidden)closeDrawer()}catch(e){console.error(e)}finally{lkPop=false}}
window.addEventListener("popstate",lkNav);window.addEventListener("hashchange",lkNav);
/* أول فتح للرابط بعد تشغيل كل ملفات الصفحة (لا ننتظر حدث load، فهو ينتظر data_full.js) */
{const lkFirst=()=>{lkPop=true;try{lkGo()}catch(e){console.error(e)}finally{lkPop=false}};
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",lkFirst);else setTimeout(lkFirst)}


/* ===== أرسل ملاحظة: تُحفظ على خادم الموقع باسم البطاقة ورابطها ===== */
const SVG_NOTE=`<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>`;
function fbOpen(){if(!CUR)return;if(!/(^|\.)mdarej\.com$|^localhost$|^127\./.test(location.hostname)){window.open(lkUrl(lkHash(CUR.k,CUR.id))+"&note=1","_blank","noopener");return}const title=(CUR.k==="s"?SM[CUR.id]?.name:(BM&&BM[CUR.id]?BM[CUR.id].t:""))||"";
  let d=document.getElementById("fbdlg");if(d)d.remove();
  document.body.insertAdjacentHTML("beforeend",`<div id="fbdlg" class="fbdlg" role="dialog" aria-modal="true" aria-labelledby="fbh"><form class="fbin">
   <h3 id="fbh">ملاحظة على: ${esc(title)}</h3>
   <p class="hint">اكتب الخطأ أو النقص أو الاقتراح، ومصدرك إن وُجد. تصل الملاحظة إلى القائمين على الموسوعة.</p>
   <textarea name="t" rows="6" maxlength="3000" required placeholder="الملاحظة"></textarea>
   <input name="n" maxlength="80" placeholder="اسمك (اختياري)"><input name="c" maxlength="120" placeholder="بريدك أو رقمك للتواصل (اختياري)">
   <input name="website" tabindex="-1" autocomplete="off" class="fbhp" aria-hidden="true">
   <div class="fbact"><button type="submit" class="fbsend">إرسال</button><button type="button" class="fbcancel">إلغاء</button></div><p class="fbmsg hint" role="status"></p></form></div>`);
  d=document.getElementById("fbdlg");const f=d.querySelector("form"),msg=d.querySelector(".fbmsg");
  const close=()=>d.remove();d.querySelector(".fbcancel").onclick=close;d.addEventListener("click",e=>{if(e.target===d)close()});
  d.addEventListener("keydown",e=>{if(e.key==="Escape"){e.stopPropagation();close()}});f.t.focus();
  f.onsubmit=async e=>{e.preventDefault();const t=f.t.value.trim();if(t.length<3)return;const b=f.querySelector(".fbsend");b.disabled=true;msg.textContent="جارٍ الإرسال…";
    const body=new URLSearchParams({k:CUR.k,id:CUR.id,title,url:lkUrl(lkHash(CUR.k,CUR.id)),t,n:f.n.value.trim(),c:f.c.value.trim(),website:f.website.value,site:window.FHRS_STAGING?"staging":"main"});
    try{const r=await fetch("feedback.php",{method:"POST",body});const j=await r.json().catch(()=>({}));
      if(r.ok&&j.ok){msg.textContent="وصلت الملاحظة، جزاك الله خيراً.";setTimeout(close,1600)}else{msg.textContent=j.err||"تعذّر الإرسال، أعد المحاولة بعد قليل.";b.disabled=false}}
    catch(x){msg.textContent="تعذّر الإرسال؛ تأكد من الاتصال بالإنترنت.";b.disabled=false}}}

/* ===== قائمة جانبية بجوار البطاقة على الشاشة العريضة (٢٠٢٦-١٢-٢٣) ===== */
(function(){
  const MQ=matchMedia("(min-width:1000px)");
  const side=document.createElement("aside");side.id="dside";side.hidden=true;side.dir="rtl";side.lang="ar";
  side.innerHTML=`<div class="dsh"><div class="dseg" role="group" aria-label="القائمة"><button type="button" data-k="b">الكتب</button><button type="button" data-k="s">العلماء</button></div><input type="search" id="dsq" aria-label="بحث في القائمة"></div><div class="dsl" id="dsl"></div>`;
  document.body.appendChild(side);
  const q=side.querySelector("#dsq"),L=side.querySelector("#dsl");
  let K=null,ROWS=[],N=0;const STEP=150;
  const SB=sortBooks(B.slice()),SS=DATA.S.slice().sort((a,b)=>sortKey(a)-sortKey(b));
  const keyB=b=>norm(b.t+" "+(SM[b.a]?.name||"")),keyS=s=>norm(s.name);
  const IB=new Map(),IS=new Map();
  function filter(){
    const toks=norm(q.value).trim().split(/\s+/).filter(Boolean);
    const src=K==="b"?SB:SS,idx=K==="b"?IB:IS,kf=K==="b"?keyB:keyS;
    ROWS=toks.length?src.filter(x=>{let k=idx.get(x.id);if(k==null){k=kf(x);idx.set(x.id,k)}return toks.every(t=>k.includes(t))}):src;
    N=0;L.innerHTML="";more();
  }
  function row(x){
    const on=CUR&&CUR.k===K&&CUR.id===x.id?" on":"";
    if(K==="b"){const au=SM[x.a];return `<button type="button" class="dsr${on}" data-id="${x.id}"><span class="t">${esc(x.t)}</span><span class="m">${esc(au?.name||"")}${dT(au)}</span></button>`}
    return `<button type="button" class="dsr${on}" data-id="${x.id}"><span class="t">${esc(x.name)}${dT(x)}</span></button>`;
  }
  function more(){
    if(N>=ROWS.length){if(!ROWS.length)L.innerHTML=`<p class="hint" style="padding:12px">لا نتائج.</p>`;return}
    L.insertAdjacentHTML("beforeend",ROWS.slice(N,N+STEP).map(row).join(""));N+=STEP;
  }
  function setK(k,keep){
    if(K!==k){K=k;q.placeholder=k==="b"?"ابحث باسم الكتاب أو المؤلف…":"ابحث باسم العالم…";if(!keep)q.value="";filter()}
    side.querySelectorAll(".dseg button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===K));
  }
  function mark(){
    L.querySelectorAll(".dsr.on").forEach(b=>b.classList.remove("on"));
    if(!CUR||CUR.k!==K)return;
    let el=L.querySelector(`.dsr[data-id="${CUR.id}"]`);
    if(!el){const i=ROWS.findIndex(x=>x.id===CUR.id);if(i<0)return;while(N<=i)more();el=L.querySelector(`.dsr[data-id="${CUR.id}"]`)}
    if(el){el.classList.add("on");const r=el.getBoundingClientRect(),p=L.getBoundingClientRect();if(r.top<p.top||r.bottom>p.bottom)el.scrollIntoView({block:"center"})}
  }
  function sync(){
    const on=MQ.matches&&!drawer.hidden&&!!CUR;
    document.body.classList.toggle("dsplit",on);side.hidden=!on;
    if(on){setK(CUR.k==="b"?"b":"s");mark()}
  }
  side.querySelector(".dseg").onclick=e=>{const b=e.target.closest("button");if(b){setK(b.dataset.k);mark();q.focus()}};
  q.addEventListener("input",()=>{filter();mark()});
  L.addEventListener("scroll",()=>{if(L.scrollTop+L.clientHeight>L.scrollHeight-400)more()});
  L.onclick=e=>{const b=e.target.closest(".dsr");if(!b)return;K==="b"?showBook(b.dataset.id):showSch(b.dataset.id)};
  const od=openDrawer,cd=closeDrawer;
  openDrawer=function(){const r=od.apply(this,arguments);sync();return r};
  closeDrawer=function(){const r=cd.apply(this,arguments);sync();return r};
  MQ.addEventListener("change",sync);
})();
