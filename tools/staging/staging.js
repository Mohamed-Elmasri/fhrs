/* نسخة Staging فقط (fhrs.mdarej.com/staging): شارة «نسخة المراجعة» وزر «نسخة المطور» بجانب زر المساعدة.
   الحالة في localStorage «fhrs-dev» = "1" | "0". أي كود يريد إظهار الحقول المخفية يقرأ window.fhrsDev()
   ويستمع لحدث «fhrs-dev» على document. الموقع العام لا يحمّل هذا الملف، فلا زر فيه. */
(function(){
window.FHRS_STAGING=true;
const on=()=>localStorage.getItem("fhrs-dev")==="1";
window.fhrsDev=on;
const help=document.getElementById("about-open");if(!help)return;
const ICON='<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>';
const btn=document.createElement("button");
btn.type="button";btn.className="gearbtn stg-dev";btn.id="dev-toggle";btn.innerHTML=ICON;
const badge=document.createElement("span");badge.className="stg-badge";badge.textContent="نسخة المراجعة";
help.before(badge,btn);
function paint(){const v=on();btn.setAttribute("aria-pressed",v?"true":"false");
  btn.title=v?"نسخة المطور: الحقول المخفية ظاهرة (اضغط لإخفائها)":"نسخة المطور: أظهر الحقول المخفية";
  btn.setAttribute("aria-label",btn.title);document.documentElement.classList.toggle("fhrs-dev",v)}
btn.addEventListener("click",()=>{localStorage.setItem("fhrs-dev",on()?"0":"1");paint();
  document.dispatchEvent(new CustomEvent("fhrs-dev",{detail:on()}));
  // إعادة رسم البطاقة المفتوحة حتى يظهر الفرق فوراً
  try{if(!drawer.hidden&&CUR){const y=drawer.scrollTop;NOPUSH=true;CUR.k==="b"?showBook(CUR.id):showSch(CUR.id);NOPUSH=false;requestAnimationFrame(()=>drawer.scrollTop=y)}}catch(e){}});
paint();
const css=document.createElement("style");css.textContent=`
.stg-badge{font-size:.72em;font-weight:700;padding:3px 9px;border-radius:999px;background:#b45309;color:#fff;white-space:nowrap;align-self:center}
.stg-dev[aria-pressed="true"]{background:var(--accent,#7a4b1e);color:#fff;border-color:transparent}
@media (max-width:560px){.stg-badge{display:none}}
@media print{.stg-badge,.stg-dev{display:none}}`;
document.head.appendChild(css);
})();
