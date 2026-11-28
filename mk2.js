/* ===== أفكار «المدخل المفصل» ٢٣–٤٤ (٢٠٢٦-١١-٢٨) ===== */
(function(){
const M2=typeof MK2!=="undefined"?MK2:{B:{},S:{},X:{}};
const XB=M2.B||{},XS=M2.S||{},XX=M2.X||{};
const r2=x=>x&&x.src?srcRef(x.src):"";
const q2=x=>x&&x.q?` <span class="sub-i">«${A(String(x.q).replace(/^«|»$/g,""))}»</span>`:"";
const sl=(id,n)=>id&&SM[id]?sLink(SM[id]):(n?A(n):"");
const bl=(id,n)=>id&&BM[id]?bLink(BM[id]):(n?`«${A(n)}»`:"");
const ul=a=>a.length?`<ul class="ql">${a.join("")}</ul>`:"";
const byD=(a,b)=>(SM[a]?.d??9999)-(SM[b]?.d??9999);
const bByD=(a,b)=>(SM[a.a]?.d??9999)-(SM[b.a]?.d??9999);

/* ٣١ العنوان الواحد لعدة مؤلفين: يُحسب من العناوين */
const TK=t=>IXN(String(t||"").replace(/\(.*?\)/g,"").replace(/[«»"]/g,"")).replace(/\s+/g," ").trim();
const SAME={};B.forEach(b=>{const k=TK(b.t);if(k.length>2)(SAME[k]=SAME[k]||[]).push(b)});
const sameOf=b=>(SAME[TK(b.t)]||[]).filter(x=>x.id!==b.id&&x.a!==b.a);

/* ٣٩ المصاهرة: تُعرض في البطاقتين */
const INV={"تزوج ابنته":"زوج ابنته","زوج ابنته":"تزوج ابنته","تزوج أخته":"زوج أخته","زوج أخته":"تزوج أخته","زوجته":"زوجها","زوجها":"زوجته","زوج أمه":"ابن زوجته"};
const MUS={},MUSK=new Set();const mpush=(a,o)=>{const k=a+"|"+(o.with||o.withn);if(MUSK.has(k))return;MUSK.add(k);(MUS[a]=MUS[a]||[]).push(o)};
Object.entries(XS).forEach(([id,m])=>(m.mus||[]).forEach(x=>mpush(id,x)));Object.entries(XS).forEach(([id,m])=>(m.mus||[]).forEach(x=>{if(x.with&&SM[x.with])mpush(x.with,{with:id,rel:INV[x.rel]||"صهره",src:x.src})}));

/* ٢٦ الأطوار */
const PH=(XX.phases||[]).filter(p=>p.phase&&p.f!=null),PHX=(XX.phases||[]).filter(p=>p.phase&&p.f==null);
const phaseOf=d=>d?PH.find(p=>d>=(+p.f||0)&&d<=(+p.t||9999)):null;

function mk2BookSec(b){const m=XB[b.id]||{};const rows=[];const row=(t,h)=>{if(h)rows.push(`<dt>${t}</dt><dd>${h}</dd>`)};
  (m.aw||[]).forEach(x=>row("أوّليته",`<span class="chip st">${A(x.t)}</span>${r2(x)}`));
  if((m.say||[]).length)row("ما قيل فيه",ul(m.say.map(x=>`<li><b>«${A(x.say)}»</b>${x.by||x.byn?` — ${sl(x.by,x.byn)}`:""}${x.via?` <span class="hint">(نقله ${A(x.via)})</span>`:""}${r2(x)}</li>`)));
  (m.yr||[]).forEach(x=>row("سنة تأليفه",`${A(x.y)}${x.how?` <span class="chip ty">${A(x.how)}</span>`:""}${x.clue?`<div class="sub">${A(x.clue)}</div>`:""}${q2(x)}${r2(x)}`));
  (m.stg||[]).forEach(x=>row("لمن كُتب",`<span class="chip st">${A(x.st)}</span>${x.say?` ${A(x.say)}`:""}${r2(x)}`));
  if((m.nm||[]).length)row("عدد مسائله",m.nm.map(x=>`<div class="m2nm"><b>${A(x.n)}</b>${x.mantuq||x.mafhum?`<span class="m2nmd">${x.mantuq?`<span>منطوقاً: ${A(x.mantuq)}</span>`:""}${x.mafhum?`<span>مفهوماً: ${A(x.mafhum)}</span>`:""}</span>`:""}${x.by?`<span class="hint">عدّها: ${A(x.by)}</span>`:""}${r2(x)}</div>`).join(""));
  if((m.mss||[]).length)row("نسخه الخطية",ul(m.mss.map(x=>`<li>${x.lib?A(x.lib):"ذُكر أن له نسخة خطية، ولم تُسمَّ مكتبتها"}${x.no?`: ${A(x.no)}`:""}${x.part?` <span class="hint">(${A(x.part)})</span>`:""}${r2(x)}</li>`)));
  if((m.th||[]).length)row("تحقيقاته",ul(m.th.map(x=>`<li>${x.kind?`<span class="chip ty">${A(x.kind)}</span> `:""}${A(x.where||"")}${x.y?`، ${A(x.y)}`:""}${x.part?` — ${A(x.part)}`:""}${r2(x)}</li>`)));
  const sm=sameOf(b);if(sm.length)row("بالعنوان نفسه",sm.sort(bByD).map(x=>`${bLink(x)}${SM[x.a]?` لـ${sLink(SM[x.a])}`:""}`).join("، "));
  if((m.wh||[]).length)row("تنبيه على وهم",ul(m.wh.map(x=>`<li>في ${A(x.book||"")}${x.where?` (${A(x.where)})`:""}: ${A(x.err||"")}${x.fix?`، والصواب: ${A(x.fix)}`:""}${r2(x)}</li>`)));
  if((m.lt||[]).length)row("لطائف",ul(m.lt.map(x=>`<li>${A(x.t)}${r2(x)}</li>`)));
  return rows.length?`<dl class="mkdl">${rows.join("")}</dl>`:"";
}
function mk2SchSec(id){const m=XS[id]||{};const s=SM[id];const out=[];const add=(k,t,h)=>{if(h)out.push([k,t,h])};
  if((m.db||[]).length)add("m2db","ضبط اسمه ونسبته",ul(m.db.map(x=>`<li>${x.dabt?`<b>${A(x.dabt)}</b>`:""}${x.nisba?`${x.dabt?" — ":""}${A(x.nisba)}`:""}${r2(x)}</li>`)));
  if((m.lq||[]).length)add("m2lq","معنى لقبه وسببه",ul(m.lq.map(x=>`<li><b>${A(x.laqab||"")}</b>: ${(x.why||[]).map(A).join("، ")}${r2(x)}</li>`)));
  if((m.aw||[]).length)add("m2aw","أوّلياته",ul(m.aw.map(x=>`<li><span class="chip st">${A(x.t)}</span>${r2(x)}</li>`)));
  const mu=MUS[id]||[];if(mu.length)add("m2mu","أصهاره",ul(mu.map(x=>`<li>${sl(x.with,x.withn)} <span class="hint">(${A(x.rel||"صهر")})</span>${r2(x)}</li>`)));
  if((m.ev||[]).length)add("m2ev","حوادث جامعة شهدها",ul(m.ev.map(x=>`<li><b>${A(x.ev)}</b>${x.y?` <span class="num">(${A(x.y)})</span>`:""}${x.role?` <span class="chip ty">${A(x.role)}</span>`:""}${q2(x)}${r2(x)}</li>`)));
  if((m.bur||[]).length)add("m2bur","مدفنه",ul(m.bur.map(x=>`<li>${A([x.cem,x.city].filter(Boolean).join("، "))}${x.near?`، بجوار ${A(x.near)}`:""}${r2(x)}</li>`)));
  const ph=s&&phaseOf(s.d);if(ph)add("m2ph","موضعه من أطوار المذهب",`<p><span class="chip st">طور ${A(ph.phase)}</span> <span class="hint">(${A(ph.f)}–${A(ph.t)} تقريباً)</span>${ph.desc?` ${A(ph.desc)}`:""}${r2(ph)}</p>`);
  if((m.wh||[]).length)add("m2wh","تنبيهات على أوهام المصادر",ul(m.wh.map(x=>`<li>في ${A(x.book||"")}${x.where?` (${A(x.where)})`:""}: ${A(x.err||"")}${x.fix?`، والصواب: ${A(x.fix)}`:""}${r2(x)}</li>`)));
  if((m.lt||[]).length)add("m2lt","لطائف",ul(m.lt.map(x=>`<li>${A(x.t)}${r2(x)}</li>`)));
  return out;
}
/* ربط الأقسام بالبطاقات */
if(typeof mkBookSec==="function"){const f0=mkBookSec;window.mkBookSec=mkBookSec=function(b){return f0(b)+mk2BookSec(b)}}
if(typeof mkSchSec==="function"){const g0=mkSchSec;window.mkSchSec=mkSchSec=function(id){return g0(id).concat(mk2SchSec(id))}}
window.mk2BookSec=mk2BookSec;window.mk2SchSec=mk2SchSec;


/* ===== دليل الطبعات بالشكل الجديد (MK2.ED) ===== */
const EDX=M2.ED||{};
const IC={tg:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.5 4.3 2.9 11.5c-1 .4-1 1.6.1 1.9l4.6 1.5 1.8 5.6c.3.8 1.3 1 1.9.4l2.6-2.5 4.9 3.6c.7.5 1.7.1 1.9-.7L23 5.6c.2-1-.6-1.7-1.5-1.3ZM9.6 14.3l8.6-6.5-6.9 7.8-.3 3.2-1.4-4.5Z" fill="currentColor"/></svg>',
 web:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
 archive:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v4H3zM5 9h14v10H5zM10 13h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
 blog:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h10l4 4v12H5z M14 4v5h5 M8 13h8 M8 16h6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
 page:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z M14 3v5h5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
 warn:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 20h20L12 3Zm0 6v5m0 3v.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" fill="currentColor"/></svg>'};
const kOf=u=>/t\.me\//.test(u)?"tg":/archive\.org/.test(u)?"archive":/blogspot|blog\./.test(u)?"blog":"web";
const lk=(u,t,k)=>u?`<a class="edl" href="${esc(u)}" target="_blank" rel="noopener" title="${esc(t||u)}" aria-label="${esc(t||u)}">${IC[k||kOf(u)]}</a>`:"";
const ST_CLS={"قوية":"ok","متوسطة":"mid","ضعيفة":"weak"};
function edNew(b){const D=EDX[b.id];if(!D)return"";const E={};(D.eds||[]).forEach(e=>E[e.id]=e);const rec=E[D.rec&&D.rec.id]||{};const nmE=e=>e?(e.ed&&e.ed!=="لم يُسمَّ"?e.ed:(e.pub||e.ed||"")):"";
  const pg=e=>(e.pg||[]).map(([n,w])=>`<span class="edpg" ${w?`title="${esc(w)}"`:""}>${A(n)}${w?`<small>${A(w)}</small>`:""}</span>`).join("")||`<span class="hint">—</span>`;
  const links=e=>(e.links||[]).map(l=>lk(l.u,l.t,l.k)).join("");
  const warns=e=>(e.warn||[]).length?`<details class="edw"><summary>${IC.warn}<span>${ar(e.warn.length)}</span></summary><ul>${e.warn.map(w=>`<li>${A(w.t)} ${lk(w.u,"المصدر")}</li>`).join("")}</ul></details>`:"";
  let h=``;
  /* الموصى بها */
  h+=`<div class="edrec"><div class="edrech"><span class="edlab">${IC.star}الطبعة الموصى بها</span><span class="chip edst ed-${ST_CLS[D.rec.st]||"weak"}" title="${esc(D.rec.stwhy||"")}">ترجيح ${A(D.rec.st)}</span></div>
  <div class="edrect">تحقيق ${A(rec.ed||"")}${rec.pub?` <span class="hint">· ${A(rec.pub)}</span>`:""}</div>
  <div class="edmeta">${rec.kind?`<span>${A(rec.kind)}</span>`:""}${rec.yr?`<span>${A(rec.yr)}</span>`:""}${rec.note?`<span>${A(rec.note)}</span>`:""}</div>
  <p>${A(D.rec.why)}</p><div class="edls">${links(rec)}${warns(rec)}</div></div>`;
  /* جدول الطبعات */
  const rows=(D.eds||[]).filter(e=>!e.unk);const unk=(D.eds||[]).filter(e=>e.unk);
  h+=`<h5 class="edh">الطبعات <span class="hint">(${ar(rows.length)})</span></h5><ul class="edlist">${rows.map(e=>`<li><b>${A(nmE(e))}</b>${e.id===D.rec.id?` <span class="edtag rec">الموصى بها</span>`:""}${e.latest?` <span class="edtag new">الأحدث</span>`:""}<div class="edlm">${[e.kind,e.pub,e.yr,(e.pg||[]).map(([n,w])=>A(n)+" ص"+(w?` (${A(w)})`:"")).join("، ")].filter(Boolean).map(x=>`<span>${A(x)}</span>`).join("")}</div>${e.note?`<div>${A(e.note)}</div>`:""}${(e.warn||[]).length?`<ul class="edwl">${e.warn.map(w=>`<li>${IC.warn} ${A(w.t)} ${lk(w.u,"المصدر")}</li>`).join("")}</ul>`:""}${(e.links||[]).length?`<div class="edls">${links(e)}</div>`:""}</li>`).join("")}</ul><div class="edtw"><table class="edt edcards"><thead><tr><th>المحقق</th><th>الناشر</th><th>الطبعة</th><th>الصفحات</th><th>ملحوظة</th><th>الملفات</th></tr></thead><tbody>`+
   rows.map(e=>`<tr class="${e.id===D.rec.id?"isrec":""}"><th>${A(e.ed)}${e.id===D.rec.id?` <span class="edtag rec">الموصى بها</span>`:""}${e.latest?` <span class="edtag new">الأحدث</span>`:""}${e.kind?`<div class="hint">${A(e.kind)}</div>`:""}</th><td data-l="الناشر">${A(e.pub||"—")}</td><td class="nw" data-l="الطبعة">${A(e.yr||"—")}</td><td class="nw" data-l="الصفحات">${pg(e)}</td><td data-l="ملحوظة">${A(e.note||"")}${warns(e)}</td><td class="nw" data-l="الملفات">${links(e)||`<span class="hint">—</span>`}</td></tr>`).join("")+`</tbody></table></div>`;
  if(unk.length)h+=`<p class="edunk"><span class="hint">ذُكرت بلا بيانات:</span> ${unk.map(e=>`<span class="chip">${A(e.ed)}</span>`).join(" ")} <span class="hint">${A(unk[0].note||"")}</span></p>`;
  /* الثناء */
  if((D.pr||[]).length)h+=`<h5 class="edh">الثناء والتوصيات</h5><ul class="edpr">${D.pr.map(p=>`<li class="edq"><blockquote>«${A(p.q)}»</blockquote><div class="edcap"><span class="edtag">${A(p.w||"")}</span> ${A(p.by)} ${lk(p.u,"المصدر")}${(p.eds||[]).length?`<div class="edfor">${p.eds.map(i=>`<span class="chip">${A(nmE(E[i])||i)}</span>`).join(" ")}</div>`:""}</div></li>`).join("")}</ul>`;
  /* المقدمة التحقيقية */
  const I=D.intro;if(I){const ie=E[I.ed]||{};
   h+=`<h5 class="edh">المقدمة التحقيقية</h5><div class="edin edinh"><b>تحقيق ${A(ie.ed||"")}</b>${ie.pub?` <span class="hint">· ${A(ie.pub)}</span>`:""}<span class="chip st">${A(I.tier)}</span><span class="chip" title="درجة الدليل: أ١ قُرئت مباشرة، أ٢ وصفها مصدر صريح، ب رسالة لم توصف، ج لا دليل">دليل ${A(I.gr)}</span></div>
   <dl class="edfacts">${(I.facts||[]).map(([k,v])=>`<div><dt>${A(k)}</dt><dd>${A(v)}</dd></div>`).join("")}</dl>
   <ol class="edparts">${(I.pt||[]).map(([t,p])=>`<li><span>${A(t)}</span>${p&&I.base?`<a class="edpgl" href="${esc(I.base+p)}" target="_blank" rel="noopener" title="افتح الصفحة في «الجامع»">ص ${ar(p)}</a>`:""}</li>`).join("")}</ol>
   ${(I.others||[]).length?`<p class="hint edinot">مقدمات الطبعات الأخرى:</p><ul class="edino">${I.others.map(o=>`<li><b>${A(nmE(E[o.ed])||o.ed)}</b>${o.tier?` <span class="chip">${A(o.tier)}</span>`:""}: ${A(o.t)} ${lk(o.u,"الجامع")}</li>`).join("")}</ul>`:""}
   ${I.nt?`<p class="hint">${A(I.nt)}</p>`:""}`}
  /* التعارضات والنواقص */
  if((D.conf||[]).length)h+=`<h5 class="edh">تعارضات</h5><ul class="edlist">${D.conf.map(c=>`<li><b>${A(c.t)}</b>: ${A(c.a)}، و${A(c.b)}${c.x?` <span class="hint">(${A(c.x)})</span>`:""}</li>`).join("")}</ul><div class="edtw"><table class="edt edc edcards"><thead><tr><th>المسألة</th><th>قول</th><th>وقول</th><th>ملحوظة</th></tr></thead><tbody>${D.conf.map(c=>`<tr><th>${A(c.t)}</th><td data-l="قول">${A(c.a)}</td><td data-l="وقول">${A(c.b)}</td><td class="hint" ${c.x?`data-l="ملحوظة"`:""}>${A(c.x||"")}</td></tr>`).join("")}</tbody></table></div>`;
  if((D.gaps||[]).length)h+=`<h5 class="edh">لم يوقف عليه</h5><div class="edgaps">${D.gaps.map(g=>`<span>${A(g)}</span>`).join("")}</div>`;
  const e0=(typeof MKE!=="undefined"&&MKE[b.id])||{};
  h+=`<p class="hint edsrc">من «دليل طبعات كتب الحنابلة» (الكتاب رقم ${ar(e0.n||"")} من ١٠٤) للشيخ د. أحمد ياسين، بحث أكتوبر ٢٠٢٦ من الويب والفهارس وقنوات تيليجرام ومنصة X، وقُرئت المقدمات من «الجامع» و«الشاملة». بيانات الطبعات منقولة من نتائج البحث ولم يُتحقق منها جميعاً بصفحات العنوان، وما وُسم «استنتاج» فهو استنتاج الباحث.</p>`;
  return h}
if(typeof mkEdSec==="function"){const e0=mkEdSec;window.mkEdSec=mkEdSec=function(b){return EDX[b.id]?edNew(b):e0(b)}}
/* ===== الفهارس ===== */
const li=h=>h;
const bRow=(b,extra)=>`<li>${bLink(b)}${SM[b.a]?` — ${esc(SM[b.a].name)}${dT(SM[b.a])}`:""}${extra||""}</li>`;
const sRow=(id,extra)=>SM[id]?`<li>${sLink(SM[id])}${extra||""}</li>`:"";
const grpB=(key,fmt,order)=>{const g={};Object.entries(XB).forEach(([id,m])=>{const b=BM[id];if(!b)return;(m[key]||[]).forEach(x=>{const k=typeof order==="function"?order(x):(x.__k||"");(g[k]=g[k]||[]).push({b,x})})});return g};

/* ٢٣ جدول المتون المخدومة */
const SVC_T=["شرح","حاشية","مختصر","نظم","تخريج","تصحيح","زوائد","جمع","غريب","تكملة"];
IXDEF.jadwal={t:"جدول المتون المخدومة",d:"المتون المحورية صفوفاً، وأنواع الخدمة أعمدة: في كل خانة عدد ما بُني على المتن مباشرة من ذلك النوع، ولونها بقدره. والعمود الأخير مجموع ما بُني عليه بكل طبقاته. على منوال جدول «المدخل المفصل» ٢/٦٨٤.",build(){
  const rows=cores.map(c=>{const k=kids(c.id),cnt={};SVC_T.forEach(t=>cnt[t]=k.filter(x=>x.ty===t).length);return {c,cnt,tot:nDesc[c.id]||0}});
  const used=SVC_T.filter(t=>rows.some(r=>r.cnt[t]));const mx=Math.max(1,...rows.flatMap(r=>used.map(t=>r.cnt[t])));
  const cell=n=>n?`<td class="num"><span class="hm" style="--h:${(n/mx).toFixed(2)}">${ar(n)}</span></td>`:`<td class="num hint">–</td>`;
  const tot={};used.forEach(t=>tot[t]=rows.reduce((s,r)=>s+r.cnt[t],0));
  const h=`<div class="m2tw"><table class="m2t"><thead><tr><th>المتن</th>${used.map(t=>`<th>${t}</th>`).join("")}<th>كل ما بُني عليه</th></tr></thead><tbody>${rows.sort((a,b)=>b.tot-a.tot).map(r=>`<tr><th>${bLink(r.c)}${SM[r.c.a]?`<div class="hint">${esc(SM[r.c.a].name)}${dT(SM[r.c.a])}</div>`:""}</th>${used.map(t=>cell(r.cnt[t])).join("")}<td class="num"><b>${ar(r.tot)}</b></td></tr>`).join("")}</tbody><tfoot><tr><th>المجموع</th>${used.map(t=>`<td class="num"><b>${ar(tot[t])}</b></td>`).join("")}<td class="num"><b>${ar(rows.reduce((s,r)=>s+r.tot,0))}</b></td></tr></tfoot></table></div>`;
  return [{k:`${ar(rows.length)} متناً مخدوماً`,html:[{t:rows.map(r=>r.c.t).join(" "),h:`<li class="m2wide">${h}</li>`}]}]}};

/* ٢٤ أرقام المذهب على القرون */
IXDEF.arqam={t:"أرقام المذهب على القرون",d:"لكل قرن هجري: عدد العلماء في الموسوعة، ومن له كتب منهم، وعدد الكتب بأنواعها؛ تُحسب من الموسوعة نفسها فتتحدث مع كل إضافة. ومعها أرقام «المدخل المفصل» لكل قرن كما نصّ عليها.",build(){
  const C={};const cOf=d=>d?Math.floor((d-1)/100)+1:0;
  DATA.S.forEach(s=>{const c=cOf(s.d);if(!c)return;(C[c]=C[c]||{s:0,au:new Set(),b:0,ty:{}}).s++});
  B.forEach(b=>{const c=cOf(SM[b.a]?.d);if(!c)return;const o=(C[c]=C[c]||{s:0,au:new Set(),b:0,ty:{}});o.b++;o.au.add(b.a);o.ty[b.ty||"—"]=(o.ty[b.ty||"—"]||0)+1});
  const MKC={};(XX.arqam||[]).filter(x=>x.c).forEach(x=>MKC[x.c]=x);
  const cs=Object.keys(C).map(Number).sort((a,b)=>a-b);const mx=Math.max(1,...cs.map(c=>Math.max(C[c].s,C[c].b)));
  const W=640,H=180,bw=W/cs.length;
  let svg=`<svg class="m2bars" viewBox="0 0 ${W} ${H+30}" role="img" aria-label="العلماء والكتب لكل قرن">`;
  cs.forEach((c,i)=>{const x=W-(i+1)*bw;const hs=C[c].s/mx*H,hb=C[c].b/mx*H;
    svg+=`<rect x="${x+bw*.14}" y="${H-hs}" width="${bw*.34}" height="${hs}" class="bs"><title>القرن ${ar(c)}: ${ar(C[c].s)} عالماً</title></rect><rect x="${x+bw*.52}" y="${H-hb}" width="${bw*.34}" height="${hb}" class="bb"><title>القرن ${ar(c)}: ${ar(C[c].b)} كتاباً</title></rect><text x="${x+bw/2}" y="${H+16}" text-anchor="middle" class="num">${ar(c)}</text>`});
  svg+=`<line x1="0" x2="${W}" y1="${H}" y2="${H}" stroke="var(--line)"/></svg><div class="m2lg"><span><i class="bs"></i>العلماء</span><span><i class="bb"></i>الكتب</span></div>`;
  const tb=`<div class="m2tw"><table class="m2t"><thead><tr><th>القرن</th><th>العلماء</th><th>المؤلفون منهم</th><th>الكتب</th><th>أكثر الأنواع</th><th>في «المدخل»</th></tr></thead><tbody>${cs.map(c=>{const o=C[c],top=Object.entries(o.ty).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([t,n])=>`${esc(t)} ${ar(n)}`).join("، ");const m=MKC[c];return `<tr><th>${ar(c)}</th><td class="num">${ar(o.s)}</td><td class="num">${ar(o.au.size)}</td><td class="num">${ar(o.b)}</td><td>${top}</td><td>${m?`${m.books?`نحو ${A(m.books)} كتاباً`:""}${m.authors?` لـ${A(m.authors)} فقيهاً`:""}${r2(m)}`:""}</td></tr>`}).join("")}</tbody></table></div>`;
  const out=[{k:"العلماء والكتب لكل قرن",html:[{t:"",h:`<li class="m2wide">${svg}${tb}</li>`}]}];
  const tt=(XX.arqam||[]).filter(x=>x.kind==="total"||x.kind==="tier");if(tt.length)out.push({k:"جملة كتب المذهب ومؤلفيه (المدخل)",html:tt.map(x=>({t:x.what||"",h:`<li>${x.tier?`<b>${A(x.tier)}</b>: `:""}${x.books?`${A(x.books)} كتاباً`:""}${x.authors?` لـ${A(x.authors)} مؤلفاً`:""}${x.what?`<div class="sub">${A(x.what)}</div>`:""}${r2(x)}</li>`}))});
  const tbl=(XX.arqam||[]).find(x=>x.kind==="table");if(tbl&&(tbl.rows||[]).length)out.push({k:"جدول «المدخل» الإجمالي للمؤلفين والمؤلفات على القرون",html:[{t:"",h:`<li class="m2wide"><p class="hint">${A(tbl.title||"")}${r2(tbl)}</p><div class="m2tw"><table class="m2t"><thead><tr><th>القرن</th><th>المؤلفون</th><th>الكتب</th></tr></thead><tbody>${tbl.rows.map(r=>`<tr><th>${A(r.c)}</th><td class="num">${A(r.authors||"")}</td><td class="num">${A(r.books||"")}</td></tr>`).join("")}</tbody>${tbl.total||tbl.sum?`<tfoot><tr><th>المجموع</th><td class="num">${A((tbl.total||tbl.sum).authors||"")}</td><td class="num">${A((tbl.total||tbl.sum).books||"")}</td></tr></tfoot>`:""}</table></div></li>`}]});
  const tq=(XX.arqam||[]).filter(x=>x.kind==="tabaqat");if(tq.length)out.push({k:"عدد علماء الحنابلة في كتب طبقاتهم (المدخل)",html:tq.map(x=>({t:x.book,h:`<li>${A(x.book)}: <b>${A(x.count)}</b>${r2(x)}</li>`}))});
  const ty=(XX.arqam||[]).filter(x=>x.kind==="type");if(ty.length)out.push({k:"عدد كتب كل نوع (المدخل)",html:ty.map(x=>({t:x.type,h:`<li>${A(x.type)}: <b>${A(x.count)}</b>${r2(x)}</li>`}))});
  return out}};

/* ٢٥ الأوائل */
IXDEF.awail={t:"فهرس الأوائل",d:"أوّليات المذهب في رجاله وكتبه كما قيّدها «المدخل المفصل»: أول متن، أول شارح، أول من ولي…، مرتبة على الزمن.",build(){
  const R=[],K=[];Object.entries(XS).forEach(([id,m])=>(m.aw||[]).forEach(x=>SM[id]&&R.push({d:SM[id].d||9999,t:x.t+" "+SM[id].name,h:`<li><b>${A(x.t)}</b>: ${sLink(SM[id])}${r2(x)}</li>`})));
  Object.entries(XB).forEach(([id,m])=>(m.aw||[]).forEach(x=>{const b=BM[id];if(b)K.push({d:SM[b.a]?.d||9999,t:x.t+" "+b.t,h:`<li><b>${A(x.t)}</b>: ${bLink(b)}${SM[b.a]?` لـ${sLink(SM[b.a])}`:""}${r2(x)}</li>`})}));
  (XX.awail_un||[]).forEach(x=>(x.cat==="كتب"?K:R).push({d:9998,t:x.t+" "+(x.n||""),h:`<li><b>${A(x.t)}</b>: ${A(x.n||"")} <span class="hint">(لا بطاقة له)</span>${r2(x)}</li>`}));
  const o=[];if(R.length)o.push({k:"أوائل الرجال",html:R.sort((a,b)=>a.d-b.d)});if(K.length)o.push({k:"أوائل الكتب",html:K.sort((a,b)=>a.d-b.d)});return o}};

/* ٢٦ أطوار المذهب */
IXDEF.atwar={t:"أطوار المذهب",d:"أدوار المذهب الأربعة كما قسّمها «المدخل المفصل»، وحدودها تقريبية، وتحت كل دور علماؤه في الموسوعة بحسب سنة الوفاة.",build(){
  return PH.map(p=>{const ids=DATA.S.filter(s=>s.d&&s.d>=+p.f&&s.d<=+p.t).map(s=>s.id).sort(byD);
    return {k:`طور ${p.phase} (${ar(p.f)}–${ar(p.t)})`,html:[{t:p.desc||"",h:`<li class="m2ph"><p>${A(p.desc||"")}${r2(p)}</p><p class="hint">${ar(ids.length)} عالماً في الموسوعة؛ أولهم ${ids[0]?sLink(SM[ids[0]]):""}، وآخرهم ${ids.length?sLink(SM[ids[ids.length-1]]):""}.</p></li>`}].concat(ids.map(id=>({t:SM[id].name,h:sRow(id,"")})))}}).concat(PHX.map(p=>({k:`ومن خصائص العصر: ${p.phase}`,html:[{t:p.desc||"",h:`<li class="m2ph"><p>${A(p.desc||"")}${r2(p)}</p></li>`}]})))}};

/* ٢٧ سجل التصويبات */
IXDEF.taswib={t:"سجل التصويبات",d:"ما صُحّح في بطاقات الموسوعة: ماذا كان، وماذا صار، ولماذا، وبأي مصدر، وتاريخ القرار. على منوال «التنبيه الرابع» في «المدخل المفصل» ٢/١٠٢٢.",build(){const g={};(XX.taswib||[]).forEach(x=>{const who=x.s?sl(x.s):x.b?bl(x.b):A(x.n||"");(g[x.cat||"أخرى"]=g[x.cat||"أخرى"]||[]).push({t:[x.n,x.was,x.now,x.why,SM[x.s]?.name,BM[x.b]?.t].join(" "),h:`<li class="m2tsw"><div>${who}${x.at?` <span class="hint num">${A(x.at)}</span>`:""}</div><div class="m2wn"><span class="was">كان: ${A(x.was)}</span> <span class="arr">←</span> <span class="now">صار: ${A(x.now)}</span></div>${x.why?`<div class="sub">${A(x.why)}${x.src?" "+srcRef(x.src):""}</div>`:""}</li>`})});return Object.keys(g).map(k=>({k,html:g[k]}))}};

/* ٣١ العنوان الواحد */
IXDEF.unwan={t:"فهرس العنوان الواحد لعدة مؤلفين",d:"العناوين التي تحملها كتب متعددة لمؤلفين مختلفين، حتى لا تختلط في الإحالة.",kind:"b",build(){return Object.values(SAME).filter(a=>new Set(a.map(b=>b.a)).size>1).sort((a,b)=>b.length-a.length||a[0].t.localeCompare(b[0].t,"ar")).map(a=>({k:a[0].t,books:a.slice().sort(bByD)}))}};

/* ٣٢ ما قيل في الكتب */
IXDEF.aqwal={t:"فهرس ما قيل في الكتب",d:"الكلمات المحفوظة عن الكتب وألقابها، بقائلها ومصدرها: «مكنسة المذهب»، «معلمة الفقه»…",kind:"b",build(){const out=[];Object.entries(XB).forEach(([id,m])=>{const b=BM[id];if(b)(m.say||[]).forEach(x=>out.push({d:SM[b.a]?.d||9999,t:b.t+" "+x.say+" "+(x.byn||SM[x.by]?.name||""),h:`<li>${bLink(b)}: <b>«${A(x.say)}»</b>${x.by||x.byn?` — ${sl(x.by,x.byn)}`:""}${r2(x)}</li>`}))});return out.length?[{k:"ما قيل في الكتب",html:out.sort((a,b)=>a.d-b.d)}]:[]}};

/* ٣٤ سنة التأليف */
IXDEF.sana={t:"فهرس سنوات التأليف",d:"الكتب التي عُرفت سنة تأليفها أو زمنه، بنصّ مؤلفها أو بقرينة.",kind:"b",build(){const out=[];Object.entries(XB).forEach(([id,m])=>{const b=BM[id];if(b)(m.yr||[]).forEach(x=>out.push({y:parseInt(String(x.y).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)))||SM[b.a]?.d||9999,t:b.t+" "+x.y,h:bRow(b,`: <b>${A(x.y)}</b>${x.how?` <span class="chip ty">${A(x.how)}</span>`:""}${x.clue?` — ${A(x.clue)}`:""}${r2(x)}`)}))});return out.length?[{k:"الكتب بسنوات تأليفها",html:out.sort((a,b)=>a.y-b.y)}]:[]}};

/* ٣٥ مرحلة الطالب */
const STG_O=["مبتدئ","متوسط","منتهٍ","مجتهد"];
IXDEF.marhala={t:"فهرس الكتب بمرحلة الطالب",d:"لمن كُتب الكتاب بنصّ العلماء: المبتدئ، والمتوسط، والمنتهي، ومن يُفتح له باب الاجتهاد.",kind:"b",build(){const g={};Object.entries(XB).forEach(([id,m])=>{const b=BM[id];if(b)(m.stg||[]).forEach(x=>(g[x.st]=g[x.st]||[]).push({t:b.t,h:bRow(b,`${x.say?` — ${A(x.say)}`:""}${r2(x)}`)}))});return Object.keys(g).sort((a,b)=>(STG_O.indexOf(a)+1||9)-(STG_O.indexOf(b)+1||9)).map(k=>({k:{مبتدئ:"للمبتدئ",متوسط:"للمتوسط","منتهٍ":"للمنتهي",منتهي:"للمنتهي",مجتهد:"لمن يُفتح له باب الاجتهاد"}[k]||k,html:g[k]}))}};

/* ٣٦ النسخ الخطية والتحقيقات */
IXDEF.makhtutat={t:"فهرس النسخ الخطية والتحقيقات",d:"ما ذكره «المدخل المفصل» من نسخ الكتب الخطية وأماكنها، ومن رسائل التحقيق وطبعاته المحققة، وما لم يُذكر له تحقيق.",kind:"b",build(){const M=[],T=[],L={};Object.entries(XB).forEach(([id,m])=>{const b=BM[id];if(!b)return;
  if((m.mss||[]).length){M.push({t:b.t+" "+m.mss.map(x=>x.lib).join(" "),h:bRow(b,`<div class="sub">${m.mss.map(x=>x.lib?`${A(x.lib)}${x.no?`: ${A(x.no)}`:""}`:"له نسخة خطية لم تُسمَّ مكتبتها").join("؛ ")}${r2(m.mss[0])}</div>`)});m.mss.forEach(x=>{const k=(x.lib||"").split(/[،(]/)[0].trim();if(k)(L[k]=L[k]||new Set()).add(id)})}
  if((m.th||[]).length)T.push({t:b.t+" "+m.th.map(x=>x.where).join(" "),h:bRow(b,`<div class="sub">${m.th.map(x=>`${x.kind?A(x.kind)+": ":""}${A(x.where||"")}${x.y?`، ${A(x.y)}`:""}${x.part?` (${A(x.part)})`:""}`).join("؛ ")}${r2(m.th[0])}</div>`)})});
  const o=[];if(M.length)o.push({k:"كتب ذُكرت نسخها الخطية",html:M});if(T.length)o.push({k:"كتب ذُكر تحقيقها",html:T});
  const libs=Object.entries(L).sort((a,b)=>b[1].size-a[1].size);if(libs.length)o.push({k:"المكتبات وعدد ما فيها",html:libs.map(([k,s])=>({t:k,h:`<li>${A(k)} <span class="num">(${ar(s.size)})</span></li>`}))});return o}};

/* ٤٣ عدد المسائل */
IXDEF.adad={t:"فهرس عدد مسائل المتون",d:"المتون التي نُقل عدد مسائلها، كما نُقل («نحو») ومع من عدّها.",kind:"b",build(){const out=[];Object.entries(XB).forEach(([id,m])=>{const b=BM[id];if(b)(m.nm||[]).forEach(x=>out.push({t:b.t,h:bRow(b,`: <b>${A(x.n)}</b>${x.mantuq||x.mafhum?` (منطوقاً ${A(x.mantuq||"")}${x.mafhum?`، ومفهوماً ${A(x.mafhum)}`:""})`:""}${x.by?` — عدّها ${A(x.by)}`:""}${r2(x)}`)}))});return out.length?[{k:"المتون وعدد مسائلها",html:out}]:[]}};

/* ٣٧ ضبط الأسماء */
IXDEF.dabt={t:"فهرس ضبط الأسماء والنسب",d:"الأسماء والنسب المضبوطة بالشكل أو بالحروف، ومعنى النسبة، كما في «المدخل المفصل».",build(){const out=[];Object.entries(XS).forEach(([id,m])=>(m.db||[]).forEach(x=>SM[id]&&out.push({t:SM[id].name+" "+(x.dabt||"")+" "+(x.nisba||""),h:sRow(id,`: ${x.dabt?`<b>${A(x.dabt)}</b>`:""}${x.nisba?` — ${A(x.nisba)}`:""}${r2(x)}`)})));(XX.dabt_un||[]).forEach(x=>out.push({t:(x.n||"")+" "+(x.dabt||""),h:`<li>${A(x.n||"")}: <b>${A(x.dabt||"")}</b>${x.nisba?` — ${A(x.nisba)}`:""}${r2(x)}</li>`}));return out.length?[{k:"الأسماء المضبوطة",html:out.sort((a,b)=>a.t.localeCompare(b.t,"ar"))}]:[]}};

/* ٣٨ معنى اللقب */
IXDEF.laqab2={t:"فهرس معاني الألقاب والكنى",d:"الألقاب والكنى التي ذُكر معناها أو سببها، وأقوال العلماء فيها.",build(){const out=[];Object.entries(XS).forEach(([id,m])=>(m.lq||[]).forEach(x=>SM[id]&&out.push({t:(x.laqab||"")+" "+SM[id].name,h:`<li><b>${A(x.laqab||"")}</b>: ${sLink(SM[id])}<div class="sub">${(x.why||[]).map(A).join("، ")}${r2(x)}</div></li>`})));(XX.laqab_un||[]).forEach(x=>out.push({t:(x.laqab||"")+" "+(x.n||""),h:`<li><b>${A(x.laqab||"")}</b>: ${A(x.n||"")}<div class="sub">${(x.why||[]).map(A).join("، ")}${r2(x)}</div></li>`}));return out.length?[{k:"الألقاب والكنى",html:out.sort((a,b)=>a.t.localeCompare(b.t,"ar"))}]:[]}};

/* ٣٩ المصاهرة */
IXDEF.musahara={t:"فهرس المصاهرة بين العلماء",d:"صلات المصاهرة بين العلماء: من تزوج ابنة من، أو أخته، كما في تراجمهم.",build(){const seen=new Set(),out=[];Object.entries(XS).forEach(([id,m])=>(m.mus||[]).forEach(x=>{const k=[id,x.with||x.withn].sort().join("|");if(seen.has(k)||!SM[id])return;seen.add(k);out.push({d:SM[id].d||9999,t:SM[id].name+" "+(SM[x.with]?.name||x.withn||""),h:`<li>${sLink(SM[id])} <span class="arr">⟷</span> ${sl(x.with,x.withn)} <span class="hint">(${A(x.rel||"")})</span>${r2(x)}</li>`})}));return out.length?[{k:"المصاهرات",html:out.sort((a,b)=>a.d-b.d)}]:[]}};

/* ٤٠ الحوادث */
IXDEF.hawadith={t:"فهرس الحوادث الجامعة",d:"الحوادث العامة الكبرى ومن شهدها من العلماء: المحنة، والفتن، ودخول التتار بغداد…، وصلة كل عالم بها.",build(){const g={},yr={};Object.entries(XS).forEach(([id,m])=>(m.ev||[]).forEach(x=>{if(!SM[id])return;(g[x.ev]=g[x.ev]||[]).push({d:SM[id].d||9999,t:SM[id].name+" "+(x.role||""),h:sRow(id,`${x.role?` <span class="chip ty">${A(x.role)}</span>`:""}${r2(x)}`)});const y=parseInt(String(x.y||"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)));if(y&&(!yr[x.ev]||y<yr[x.ev]))yr[x.ev]=y}));(XX.ev_un||[]).forEach(x=>(g[x.ev]=g[x.ev]||[]).push({d:9999,t:x.n||"",h:`<li>${A(x.n||"")} <span class="hint">(لا بطاقة له)</span>${x.role?` <span class="chip ty">${A(x.role)}</span>`:""}${r2(x)}</li>`}));return Object.keys(g).sort((a,b)=>(yr[a]||9999)-(yr[b]||9999)).map(k=>({k:k+(yr[k]?` (${ar(yr[k])})`:""),html:g[k].sort((a,b)=>a.d-b.d)}))}};

/* ٤١ الفوائد واللطائف */
IXDEF.lataif={t:"فهرس الفوائد واللطائف",d:"ما لا يُبحث عنه بعنوان من أخبار وأعداد وأوّليات وضبط وأوهام، على منوال فهرس «فوائد ولطائف» في آخر «المدخل المفصل».",build(){const g={};const push=(c,o)=>(g[c||"أخرى"]=g[c||"أخرى"]||[]).push(o);
  Object.entries(XS).forEach(([id,m])=>(m.lt||[]).forEach(x=>SM[id]&&push(x.cat,{t:x.t+" "+SM[id].name,h:`<li>${A(x.t)} — ${sLink(SM[id])}${r2(x)}</li>`})));
  Object.entries(XB).forEach(([id,m])=>(m.lt||[]).forEach(x=>BM[id]&&push(x.cat,{t:x.t+" "+BM[id].t,h:`<li>${A(x.t)} — ${bLink(BM[id])}${r2(x)}</li>`})));
  (XX.lataif||[]).forEach(x=>push(x.cat,{t:x.t,h:`<li>${A(x.t)}${r2(x)}</li>`}));
  const O=["خبر","عدد","أولية","ضبط","وهم","تعريف","أخرى"];return Object.keys(g).sort((a,b)=>(O.indexOf(a)+1||9)-(O.indexOf(b)+1||9)).map(k=>({k:{خبر:"أخبار",عدد:"أعداد",أولية:"أوّليات",ضبط:"ضبط",وهم:"أوهام وتنبيهات",تعريف:"تعريفات وفروق",أخرى:"فوائد أخرى"}[k]||k,html:g[k]}))}};

/* ٤٢ أوهام المصادر */
IXDEF.awham={t:"فهرس تنبيهات على أوهام المصادر",d:"أوهام وقعت في المصادر نفسها (الأعلام، الدر المنضد…) نبّه عليها «المدخل المفصل»، مع الصواب، حتى لا يُنقل عنها.",build(){const g={};const push=(k,o)=>(g[k||"مصادر أخرى"]=g[k||"مصادر أخرى"]||[]).push(o);
  Object.entries(XS).forEach(([id,m])=>(m.wh||[]).forEach(x=>SM[id]&&push(x.book,{t:x.err+" "+SM[id].name,h:`<li>${sLink(SM[id])}: ${A(x.err||"")}${x.fix?`، والصواب: ${A(x.fix)}`:""}${x.where?` <span class="hint">(${A(x.where)})</span>`:""}${r2(x)}</li>`})));
  Object.entries(XB).forEach(([id,m])=>(m.wh||[]).forEach(x=>BM[id]&&push(x.book,{t:x.err+" "+BM[id].t,h:`<li>${bLink(BM[id])}: ${A(x.err||"")}${x.fix?`، والصواب: ${A(x.fix)}`:""}${x.where?` <span class="hint">(${A(x.where)})</span>`:""}${r2(x)}</li>`})));
  (XX.awham||[]).forEach(x=>push(x.book,{t:x.err||"",h:`<li>${A(x.err||"")}${x.fix?`، والصواب: ${A(x.fix)}`:""}${x.where?` <span class="hint">(${A(x.where)})</span>`:""}${r2(x)}</li>`}));
  return Object.keys(g).sort((a,b)=>g[b].length-g[a].length).map(k=>({k:"في «"+k.replace(/^«|»$/g,"")+"»",html:g[k]}))}};

/* ٤٤ المدافن */
IXDEF.madafin={t:"فهرس المدافن",d:"مقابر العلماء ومن دُفن في كل منها، مجموعة بالبلد؛ ومنها المقابر المشتركة كمقبرة الإمام أحمد والروضة بسفح قاسيون.",build(){const g={};Object.entries(XS).forEach(([id,m])=>(m.bur||[]).forEach(x=>{if(!SM[id])return;const k=x.cem_norm||[x.cem,x.city].filter(Boolean).join("، ");(g[k]=g[k]||[]).push({d:SM[id].d||9999,t:SM[id].name,h:sRow(id,`${x.near?` <span class="hint">(بجوار ${A(x.near)})</span>`:""}${r2(x)}`)})}));return Object.keys(g).sort((a,b)=>g[b].length-g[a].length||a.localeCompare(b,"ar")).map(k=>({k,html:g[k].sort((a,b)=>a.d-b.d)}))}};

/* إدراج الفهارس في مجموعاتها */
{const has=k=>{try{return IXDEF[k]&&IXDEF[k].build().length>0}catch(e){console.error(k,e);return false}};
IX_GROUPS[0][1].push(...["dabt","laqab2","musahara","hawadith","madafin"].filter(has));
IX_GROUPS[1][1].push(...["jadwal","unwan","aqwal","sana","marhala","makhtutat","adad"].filter(has));
IX_GROUPS[2][1].push(...["arqam","atwar","awail","lataif","awham","taswib"].filter(has));}

/* ٢٦ شريط الأطوار تحت خط الطبقات */
try{const tl=$("timeline");if(tl&&PH.length){const W=900,L=30,R=870,min=200,max=1450,x=y=>R-(Math.min(Math.max(y,min),max)-min)/(max-min)*(R-L);const cols=["var(--t1)","var(--t2)","var(--t3)","var(--gold-text,#94641b)"];
  let s=`<svg class="m2phase" viewBox="0 0 ${W} 46" role="img" aria-label="أطوار المذهب">`;PH.forEach((p,i)=>{const a=+p.f,b=Math.min(+p.t,max);s+=`<rect x="${x(b)}" y="6" width="${Math.max(2,x(a)-x(b))}" height="18" rx="3" fill="${cols[i%4]}" opacity=".85"><title>طور ${esc(p.phase)} (${ar(p.f)}–${ar(p.t)})</title></rect><text x="${(x(a)+x(b))/2}" y="19" text-anchor="middle" class="m2pl">${esc(p.phase)}</text>`});
  s+=`<text x="${R}" y="40" text-anchor="start" class="hint m2pn">أطوار المذهب بتقسيم «المدخل المفصل» (تقريبية)</text></svg>`;tl.insertAdjacentHTML("beforeend",s)}}catch(e){console.error(e)}
})();
