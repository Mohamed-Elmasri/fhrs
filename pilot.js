/* ===== تعديلات اجتماع ١٦ ديسمبر ٢٠٢٦ — تجربة على «زاد المستقنع» فقط =====
   - دليل الطبعات قائمة منسدلة مطوية، ولا يدخل في طباعة البطاقة إلا باختياره.
   - يُخفى من العرض (ويبقى في البيانات MK_ED وMK2.ED): «الموصى بها» ومستوى الترجيح وسببه، و«ضمن متون طالب العلم»،
     والأوصاف المطولة، وكلمة «البائع»، وملخصات الروابط، و«لم يتحقق»، والمقدمة التحقيقية وفهارسها، والتعارضات والنواقص،
     والثناء والتوصيات (مؤجلة حتى تُرتب)، وقسم الأمثلة.
   - يبقى: الطبعة، والمحقق في خانة، والناشر، وسنة الطبع (آخر طبعة وآخر سنة)، والصفحات، والوصف، والمعلومة المهمة،
     ورقمية أو مطبوعة، ونسخ التحقيق. الطبعة الأرجح رقم ١ دائماً. الروابط كلها معاً بأيقونة نوعها، بلا تلخيص.
   - نسخة المطور: في الـ artifact (غير fhrs.mdarej.com) زر يُظهر الدليل كاملاً كما كان.
   لتعميمه على كتاب آخر: أضف بياناته إلى PILOT_ED ومعرّفه إلى PILOT. */
(function(){
const IS_SITE=/(^|\.)fhrs\.mdarej\.com$/.test(location.hostname);
/* «نسخة المطور» زر في هيدر Staging فقط (tools/staging/staging.js يعرّف fhrsDev)؛ النسخة العامة بلا زر */
const DEV=()=>typeof window.fhrsDev==="function"&&!!window.fhrsDev();

/* بيانات العرض الجديدة (نسخة المستخدم). المصدر بجانب كل معلومة في title يظهر عند الوقوف عليها. */
const PILOT_ED={zad:{eds:[
 {ed:"عبد المحسن بن محمد القاسم",pub:"الرياض",no:"الثانية",yr:"١٤٤٥هـ / ٢٠٢٤م",yrs:"صفحة الحقوق في ملف نسخة الحفظ على موقع المحقق (ص ٤)",
  pg:"٣٩٩",pgs:"نسخة الحفظ، بحسب صفحة الحقوق",form:"مطبوعة ورقمية",mss:"محقق على تسع نسخ خطية، منها نسخة مقروءة على المصنف",
  desc:"نسختان: نسخة بحواشي التحقيق، ونسخة مجردة للحفظ",
  links:[["web","موقع المحقق","https://a-alqasim.com/books/0602zaad/"],["pdf","ملف نسخة الحفظ","https://files.a-alqasim.com/books/mutoon/060201Zaad.pdf"],["archive","أرشيف الإنترنت","https://archive.org/details/0502ZaadAlMustagniaAlQasim"],["review","ملحوظات على الطبعة الثانية","https://t.me/KutubHanbalia/328"]]},
 {ed:"عبد الرحمن بن علي العسكر",pub:"مدار الوطن، الرياض",no:"الثانية",yr:"",pg:"٣٠٣",pgs:"ملف المكتبة العلمية",form:"مطبوعة",
  desc:"ويليه للمحقق «فصول مهمة على زاد المستقنع»",
  links:[["tg","المكتبة الوقفية","https://t.me/waqfeya_pdf/27866"],["tg","المكتبة العلمية","https://t.me/ilmiya_pdf/192675"],["shamela","المكتبة الشاملة","https://shamela.ws/book/11230"],["review","ملتقى أهل الحديث","https://al-maktaba.org/book/31617/27797"]]},
 {ed:"عبد الرحمن بن علي العسكر",pub:"دار الصميعي",no:"",yr:"",pg:"٢٤٩ (غلاف)، ٣١٠ (مجلد مع الفصول)",form:"مطبوعة",
  mss:"مصححة على عشر نسخ بين مخطوطة ومطبوعة",links:[]},
 {ed:"محمد بن عبد الله الهبدان",pub:"دار ابن الجوزي، الدمام",no:"الثانية",yr:"",yrs:"",pg:"٤٢٠",pgs:"ملف الطبعة الأولى (صفر ١٤٢٧هـ) في «الجامع»",form:"مطبوعة",
  mss:"محقق على أربع نسخ خطية",note:"وطبعته الأولى في صفر ١٤٢٧هـ",
  links:[["jam","الجامع (الطبعة الأولى)","https://aljam3.com/ar/34998"],["tg","المكتبة العلمية","https://t.me/ilmiya_pdf/192714"],["tg","الباحث العلمي","https://t.me/Ba7ith2/280564"],["review","ملاحظات علي بن أمير المالكي","http://ali-almaliki.blogspot.com/2015/12/blog-post_87.html"]]},
 {ed:"سليم الهلالي",pub:"دار ابن حزم",no:"الأولى",yr:"١٤٣٣هـ / ٢٠١٢م",pg:"٤١٦ أو ٤٢١",form:"مطبوعة",
  desc:"وبذيله حاشية السعدي",links:[]},
 {ed:"",pub:"إثراء المتون",no:"",yr:"١٤٤٦هـ / ٢٠٢٥م",pg:"",form:"رقمية ومطبوعة",
  mss:"محقق على سبع نسخ خطية مع الرجوع إلى ١١ نسخة",links:[]},
 {ed:"عبد الله بن عبد العزيز بن عقيل",pub:"مدار الوطن",no:"",yr:"١٤٢٥هـ / ٢٠٠٤م",pg:"٤٢",form:"مطبوعة",
  desc:"«زيادات الزاد على المقنع»",links:[]}
]}};
/* بقية الكتب من pilot_ed.js (مستخرجة من دليل الطبعات)، وبيانات الزاد أعلاه مراجعة يدويًّا فتتقدم عليها */
Object.keys(window.PILOT_ED_ALL||{}).forEach(k=>{if(!PILOT_ED[k])PILOT_ED[k]=window.PILOT_ED_ALL[k]});
const PILOT=new Set(Object.keys(PILOT_ED));

const IC={web:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
 tg:'<svg viewBox="0 0 24 24"><path d="M21.5 4.3 2.9 11.5c-1 .4-1 1.6.1 1.9l4.6 1.5 1.8 5.6c.3.8 1.3 1 1.9.4l2.6-2.5 4.9 3.6c.7.5 1.7.1 1.9-.7L23 5.6c.2-1-.6-1.7-1.5-1.3ZM9.6 14.3l8.6-6.5-6.9 7.8-.3 3.2-1.4-4.5Z" fill="currentColor"/></svg>',
 archive:'<svg viewBox="0 0 24 24"><path d="M3 5h18v4H3zM5 9h14v10H5zM10 13h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
 pdf:'<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z M14 3v5h5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 11v6m-3-3 3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 review:'<svg viewBox="0 0 24 24"><path d="M4 20l1-4L16 5l3 3L8 19z M14 7l3 3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
 shamela:'<svg viewBox="0 0 24 24"><path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
 jam:'<svg viewBox="0 0 24 24"><path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>'};
const KIND_T={web:"موقع",tg:"تيليجرام",archive:"أرشيف",pdf:"ملف PDF",review:"مقال أو تقييم للطبعة",shamela:"الشاملة",jam:"الجامع"};
const E=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const T=(v,src)=>src?`<span title="${E(src)}">${E(v)}</span>`:E(v);

const ORD=["","الأولى","الثانية","الثالثة","الرابعة","الخامسة","السادسة","السابعة","الثامنة","التاسعة","العاشرة","الحادية عشرة"];
const noTxt=v=>{const m=String(v||"").match(/^ط\s?([0-9٠-٩]+)$/);if(!m)return v;const n=+m[1].replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));return ORD[n]||v};
function splitPg(pg){let s=String(pg||"").trim(),pages="",vol=null,extra="";if(!s)return{vol,pages,extra};
  const pm=s.match(/\(([^)]*\dص[^)]*|[^)]*[٠-٩]ص[^)]*)\)/);
  if(pm){pages=pm[1];s=s.replace(pm[0],"")}
  else{const parts=s.split(/،\s*/);const i=parts.findIndex(p=>/[٠-٩]\s*ص|ص\s*[٠-٩]/.test(p));if(i>=0){pages=parts[i];parts.splice(i,1);s=parts.join("، ")}}
  let m=s.match(/(مجلد|جزء)\s+واحد/);if(m){vol=1;s=s.replace(m[0],"")}
  else if((m=s.match(/مجلدان|جزآن|جزءان|مجلدين|جزأين/))&&s.indexOf(m[0])<3){vol=2;s=s.replace(m[0],"")}
  else if(m=s.match(/([٠-٩]+)\s*(مجلدات|مجلدًا|مجلداً|أجزاء|جزءًا|جزءاً)/)){vol=+m[1].replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));s=s.replace(m[0],"")}
  extra=s.replace(/[()]/g,"").replace(/^[\s،,]+|[\s،,]+$/g,"").trim();
  if(vol==null){pages=String(pg).trim();extra=""}
  pages=pages.replace(/(^|\s)(نحو|تقريبًا|تقريباً|تقريبا)(\s|$)/g," ").replace(/([٠-٩])\s*ص/g,"$1").replace(/ص\s*([٠-٩])/g,"$1").trim();
  {const nums=(pages.match(/[٠-٩]+(?:[–-][٠-٩]+)?/g)||[]);if(nums.length>1&&!nums.some(x=>/[–-]/.test(x))){const v=nums.map(x=>+x.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)));const r=/\+/.test(pages)?v.reduce((a,b)=>a+b,0):Math.min(...v);pages=String(r).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d])}}
  return{vol,pages,extra}}
/* أسماء الكتب والحواشي المذكورة في الملاحظات بين علامتي تنصيص */
const QT={"muqni": [["مع الشرح الكبير والإنصاف", "مع «الشرح الكبير» و«الإنصاف»"]], "mughni": [["مع الشرح الكبير،", "مع «الشرح الكبير»،"], ["يليه الشرح الكبير ومعجم الفقه الحنبلي", "يليه «الشرح الكبير» و«معجم الفقه الحنبلي»"]], "muharrar": [["مع حاشية ابن قندس", "مع «حاشية ابن قندس»"], ["مع النكت والفوائد السنية", "مع «النكت والفوائد السنية»"]], "sharh_kabir": [["مع المغني", "مع «المغني»"]], "furu": [["وحاشية ابن قندس", "و«حاشية ابن قندس»"], ["مع تصحيح الفروع", "مع «تصحيح الفروع»"]], "k146": [["مع الفروع وتصحيحه", "مع «الفروع» وتصحيحه"]], "insaf": [["مع المقنع والشرح الكبير", "مع «المقنع» و«الشرح الكبير»"]], "tashih_furu": [["بذيل الفروع", "بذيل «الفروع»"]], "tanqih": [["حاشية الحجاوي", "«حاشية الحجاوي»"]], "hawashi_tanqih": [["حاشية الحجاوي", "«حاشية الحجاوي»"], ["حاشية المرداوي", "«حاشية المرداوي»"], ["حاشية التنقيح", "«حاشية التنقيح»"]], "muntaha": [["مع حاشية عثمان النجدي ابن قائد", "مع «حاشية ابن قائد» لعثمان النجدي"]], "sharh_muntaha": [["بهامش كشاف القناع", "بهامش «كشاف القناع»"]], "kashshaf": [["بهامشها شرح المنتهى", "بهامشها «شرح المنتهى»"]], "akhsar": [["معه حاشية ابن بدران", "معه «حاشية ابن بدران»"], ["مع تعليقات ابن بدران", "مع «تعليقات ابن بدران»"]], "nayl": [["بهامشه الروض المربع", "بهامشه «الروض المربع»"]], "labadi_nayl": [["مع نيل المآرب وحاشية ابن بدران", "مع «نيل المآرب» و«حاشية ابن بدران»"]], "k42": [["مع البدرانية", "مع «البدرانية»"]], "k167": [["مع تتمة ابن سحمان", "مع «تتمة ابن سحمان»"]], "anqari_rawd": [["مع متن الروض", "مع متن «الروض المربع»"]], "k161": [["يليها منهج السالكين", "يليها «منهج السالكين»"], ["المناظرات الفقهية", "«المناظرات الفقهية»"]], "zad": [["بذيله حاشية السعدي", "بذيله «حاشية السعدي»"]], "rawd": [["معها حاشية ابن عثيمين وتعليقات السعدي", "معها «حاشية ابن عثيمين» و«تعليقات السعدي»"]], "umda_fiqh": [["بمخالفات المنتهى", "بمخالفات «المنتهى»"]]};
function edPilot(b){const D=PILOT_ED[b.id];if(!D)return"";
  const th=((typeof MK2!=="undefined"&&MK2.B&&MK2.B[b.id])||{}).th||[];
  const eds=(D.eds||[]).concat(th.filter(x=>x.kind==="رسالة"&&!/طُ?بع/.test(x.part||"")).map(x=>({ed:"",pub:x.where||"",yr:x.y||"",desc:["رسالة جامعية",x.part?(x.part.startsWith("التتمة")?"تتمة الكتاب بعد أوله المطبوع":x.part):"","غير مطبوعة"].filter(Boolean).join("، "),ref:x.src})));
  if(!eds.length)return `<p class="hint pe-none">${E(D.none||"لم يوقف له على طبعة.")}</p>`;
  const lnk=e=>{const seen=new Set();return (e.links||[]).filter(([,,u])=>!seen.has(u)&&seen.add(u)).map(([k,t,u])=>`<a class="edl" href="${E(u)}" target="_blank" rel="noopener" title="${E(t)} — ${KIND_T[k]||""}" aria-label="${E(t)}">${IC[k]||IC.web}</a>`).join("")};
  const C=[["المحقق",e=>e.ed?E(e.ed):`<span class="hint">لم يُسمَّ</span>`,e=>1],["الناشر",e=>E(e.pub)],["الطبعة",e=>E(noTxt(e.no))],["سنة الطبع",e=>/^\s*(?:بلا|بدون|دون) تاريخ\s*$/.test(e.yr||"")?"":T(e.yr,e.yrs)],["الأجزاء",e=>{const v=splitPg(e.pg);return v.vol?ar(v.vol)+(v.extra?` <small class="hint">(${E(v.extra)})</small>`:""):""},null,null,eds=>eds.some(e=>(splitPg(e.pg).vol||0)>1)],["الصفحات",e=>{const v=splitPg(e.pg);return v.pages?T(v.pages,e.pgs):""}],["رقمية أو مطبوعة",e=>E(e.form)],["نسخ التحقيق",e=>E(e.mss)],["ملاحظات",e=>[e.desc,e.note].filter(Boolean).map(x=>(QT[b.id]||[]).reduce((t,[a,c])=>t.includes("«"+a.replace(/^(مع|معه|معها|بهامشه|بهامشها|بهامش|بذيل|بذيله|يليه|يليها|بمخالفات|و) /,""))?t:t.split(a).join(c),String(x)).replace(/(^|،\s*)(?:النشرة القديمة|نشرة قديمة)(?=$|\s*[،؛])/g,"$1قديمة").replace(/(^|،\s*)طبعة قديمة/g,"$1قديمة").replace(/^و(?=(?:منها|منه|أعادت|أعاد|طبعة|طبعته|طبعتها|بذيل|معه|معها|عليه|عليها|يليه|يليها|له|لها|به|بها|بهامش|ط[٠-٩]|هي|هو|فيه|فيها|ال|أعيد|أُعيد|قد|لم|كان|كانت|صوّر|صور|تُ|يُ|ت|ي))/,"")).map(E).join("، ")+(e.ref?srcRef(e.ref):""),null,"pe-d"],["الروابط",e=>lnk(e)?`<div>${lnk(e)}</div>`:"",null,"pe-l"]];
  const cols=C.filter(c=>c[0]==="المحقق"||(c[4]?c[4](eds):eds.some(e=>c[1](e))));
  const tr=(e,i)=>`<tr class="${i===0?"first":""}"><td><span class="pe-n num">${ar(i+1)}</span></td>${cols.map(c=>`<td${c[3]?` class="${c[3]}"`:""}>${c[1](e)}</td>`).join("")}</tr>`;
  return `<div class="pe-plain">
  <div class="pe-wrap"><table class="pe-t" data-table="off"><thead><tr><th>#</th>${cols.map(c=>`<th>${c[0]}</th>`).join("")}</tr></thead><tbody>${eds.map(tr).join("")}</tbody></table></div>
  </div>`}

/* القسم: نسخة المستخدم للكتب المجرَّبة، والدليل كاملاً في نسخة المطور */
const prevEd=window.mkEdSec;
const devBtn=b=>"";
window.mkEdSec=mkEdSec=function(b){if(!PILOT.has(b.id))return prevEd(b);
  return devBtn(b)+(DEV()?`<details class="pe-fold" open><summary>الدليل كاملاً (نسخة المطور)</summary>${prevEd(b)}</details>`:edPilot(b))};
document.addEventListener("change",e=>{const c=e.target.closest("[data-pedev]");if(!c)return;localStorage.setItem("fhrs-dev",c.checked?"1":"0");const y=drawer.scrollTop;showBook(c.dataset.pedev);requestAnimationFrame(()=>drawer.scrollTop=y)});

/* البطاقة: عنوان القسم «دليل الطبعات»، ونقل إحالات «طبعاته» إلى صفوف الجدول (الإحالة وحدها لأن الصف فيه المعلومة) (ما لم يُعرف صفه يُحذف)، وإخفاء الأمثلة (تبقى في الفهارس وفي البيانات) */
const SRC_IN={"mustawib": {"طُبع منه أربعة مجلدات إل": 4, "طُبع منه أربعة أجزاء من ": 4}, "muharrar": {"مطبوع ومعه النكت والفوائ": 4}, "k89": {"مطبوع، وله طبعة بمقدمة ا": 1}, "k118": {"مطبوع مع المحرر، بمطبعة ": 2}, "iqna": {"طبع في المطبعة المصرية ب": 4}, "hawashi_tanqih": {"طبعت بتحقيق ودراسة يحيى ": 4}, "maunah": {"طُبع بإخراج عبد الملك بن": 2}, "ghaya": {"طبع في دمشق بمطبعة دار ا": 3}, "sharh_muntaha": {"طبع في المطبعة العامرة ا": 4, "طبع في مطبعة أنصار السنة": 5, "طُبع بتحقيق عبد الله الت": 2}, "kashshaf": {"طبعة مقبل الذكير سنة ١٣١": 9, "مصر، المطبعة العامرة الش": 9, "مصر، مطبعة أنصار السنة ا": 8, "الرياض، مكتبة النصر الحد": 5, "الرياض، مكتبة نزار مصطفى": 2, "بيروت، دار الكتب العلمية": 4, "طبعة وزارة العدل بالمملك": 1}, "akhsar": {"طُبع بالمطبعة الماجدية ب": 3, "طُبع بحاشية عبد القادر ب": 4, "طُبع بالمكتبة السلفية بم": 5}, "khalwati_muntaha": {"طُبعت سنة ١٤٣٣هـ بتحقيق ": 1}, "maqdisi_dalil": {"طُبع سنة ١٤٣٦هـ في ثلاثة": 1}, "maslak": {"طُبع سنة ١٤٣٤هـ في مجلدي": 1}, "rawd_nadi": {"طُبع في مجلد واحد بمصر ب": 4, "له طبعة في دار النوادر (": 1}, "kashf": {"طُبع بتحقيق عبد الرحمن ب": 2}, "k894": {"مطبوع من خط المؤلف (المد": 2}, "matalib": {"طبعه المكتب الإسلامي في ": 1}, "minha": {"طُبع بهامش «مطالب أولي ا": 2, "طُبع في حاشية مطالب أولي": 2, "طُبع مع مطالب أولي النهى": 2}, "humaid_sharh": {"طُبع سنة ١٤٣٣هـ (دار غرا": 1}, "labadi_nayl": {"الحاشية على شرح التغلبي:": 1}, "k42": {"طُبع مع «البدرانية» سنة ": 2}, "khuqir_mukh": {"طُبع عام ١٣٤٩ هـ بالمطبع": 3}, "anqari_rawd": {"طُبع مع الروض المربع في ": 2}, "qasim_rawd": {"طُبع مع الروض المربع في ": 1}, "mumti": {"طُبع منه سبعة مجلدات من ": 2}, "bassam_umda": {"طُبع في أربعة أجزاء في م": 2}, "umdat": {"طبع بتحقيق أحمد بن صالح ": 3}};
const prevSec=showBookSec;
showBookSec=function(b,au,base,k,sib){if(!PILOT.has(b.id)||DEV())return prevSec(b,au,base,k,sib);
  const ex=EXB[b.id];delete EXB[b.id];
  try{prevSec(b,au,base,k,sib)}finally{if(ex)EXB[b.id]=ex}
  {const ht=document.getElementById("bx-tab"),he=document.getElementById("bx-ed");if(ht){const lis=[];let n=ht.nextElementSibling;while(n&&n.tagName!=="H4"){lis.push(...n.querySelectorAll("li"));const x=n;n=n.nextElementSibling;x.remove()}ht.remove();document.querySelectorAll('[data-jump="bx-tab"]').forEach(x=>x.remove());
    const tb=he&&he.parentElement.querySelector("table.pe-t"),map=SRC_IN[b.id]||{};if(tb)lis.forEach(li=>{const r=map[li.textContent.replace(/\s+/g," ").trim().slice(0,24)];if(!r)return;const tr=tb.tBodies[0].rows[r-1];if(!tr)return;
      const ths=[...tb.tHead.rows[0].cells];let ci=ths.findIndex(t=>t.textContent==="ملاحظات");if(ci<0){const li2=ths.findIndex(t=>t.textContent==="الروابط");ci=li2<0?ths.length:li2;const th=document.createElement("th");th.textContent="ملاحظات";tb.tHead.rows[0].insertBefore(th,ths[ci]||null);[...tb.tBodies[0].rows].forEach(row=>{const td=document.createElement("td");td.className="pe-d";row.insertBefore(td,row.cells[ci]||null)})}
      const rf=[...li.querySelectorAll("small.ref")].pop();if(!rf)return;const c=tr.cells[ci];if(c.textContent.includes(rf.textContent))return;c.appendChild(document.createTextNode(" "));c.appendChild(rf)})}}
  if(document.querySelector("table.pe-t"))document.querySelectorAll("#drawer dl.mkdl dt").forEach(dt=>{if(dt.textContent==="تحقيقاته"){const dd=dt.nextElementSibling;if(dd&&dd.tagName==="DD")dd.remove();const dl=dt.parentElement;dt.remove();if(dl&&!dl.children.length)dl.remove()}});
  const h=document.getElementById("bx-ed");if(h){const t=[...h.childNodes].find(n=>n.nodeType===3);if(t){t.textContent="الطبعات ";document.querySelectorAll('[data-jump="bx-ed"]').forEach(x=>x.textContent="الطبعات");const n=h.parentElement.querySelectorAll("table.pe-t tbody tr").length||(PILOT_ED[b.id]?.eds||[]).length;if(n&&!h.querySelector(".h4c")){const sp=document.createElement("span");sp.className="num h4c";sp.textContent=ar(n);t.after(sp)}}}};

/* طباعة البطاقة: الدليل غير محدد إلا باختياره */
const prevPrint=openCardPrint;
openCardPrint=function(){prevPrint();if(!CUR||!PILOT.has(CUR.id))return;
  document.querySelectorAll("#cpm-secs label").forEach(l=>{if(/^\s*(دليل )?الطبعات/.test(l.textContent)){const i=l.querySelector("input");if(i){i.checked=false;i.dispatchEvent(new Event("change",{bubbles:true}))}}})};

const css=document.createElement("style");css.textContent=`

.pe-fold{border:1px solid var(--line);border-radius:12px;background:var(--surface);margin:6px 0 12px}
.pe-fold>.pe-h,.pe-fold>summary{padding:10px 14px;font-weight:700;color:var(--accent);display:flex;align-items:center;gap:8px;flex-wrap:wrap;list-style:none}
.pe-fold>.pe-h{border-bottom:1px solid var(--line)}.pe-fold>summary{cursor:pointer}
.pe-fold>summary::-webkit-details-marker{display:none}
.pe-fold>summary::before{content:"◂";font-size:.9em;transition:transform .15s;display:inline-block}
.pe-fold[open]>summary::before{transform:rotate(-90deg)}
.pe-fold[open]>summary{border-bottom:1px solid var(--line)}
.pe-c{background:var(--sunk);border-radius:20px;padding:0 9px;font-size:.9em}.pe-s{font-weight:400;font-size:.85em;margin-inline-start:auto}
.pe-plain{margin:4px 0 12px}.pe-plain .pe-s{margin:0 0 6px;font-size:.88em}
.pe-wrap{overflow-x:auto;padding:0}
.pe-t{width:100%;border-collapse:collapse;font-size:.92em;min-width:640px}
.pe-t th{background:var(--sunk);color:var(--muted);font-weight:600;font-size:.85em;text-align:start;padding:7px 8px;border-bottom:1px solid var(--line);white-space:nowrap;position:sticky;top:0}
.pe-t td{padding:8px;border-bottom:1px solid var(--line);vertical-align:top;font-weight:500;line-height:1.5}
.pe-t td.pe-d{font-weight:400;min-width:180px}
.pe-t tr.first td{background:color-mix(in srgb,var(--gold) 9%,transparent)}
.pe-t tr.first td:first-child{box-shadow:inset -4px 0 0 var(--gold)}
.pe-n{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:var(--sunk);font-weight:700;color:var(--accent)}
.pe-t tr.first .pe-n{background:var(--gold);color:#fff}
.pe-t span[title]{border-bottom:1px dotted var(--muted);cursor:help}
.pe-l{width:76px}.pe-l>div{display:grid;grid-template-columns:repeat(2,30px);gap:4px}.pe-l .edl{margin:0}
.pe-links{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:4px 12px 10px}
.pe-src{padding:0 12px 10px;margin:0;font-size:.82em}
.pe-dev{display:inline-flex;align-items:center;gap:6px;font-size:.82em;color:var(--muted);margin:2px 0 4px;cursor:pointer}
@media (max-width:560px){.pe-s{margin-inline-start:0;width:100%}}
@media print{.pe-dev{display:none}.pe-t{min-width:0}}`;
document.head.appendChild(css);
})();
