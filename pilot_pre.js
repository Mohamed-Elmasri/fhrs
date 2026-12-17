/* ===== تعديلات اجتماع ١٦ ديسمبر ٢٠٢٦ — تجربة على «زاد المستقنع» (قبل app.js) =====
   «السلسبيل في معرفة الدليل» و«السلسبيل على الزاد» للبليهي كتاب واحد، وهو حاشية على الزاد:
   يُعتمد الأول (k165) ويُطوى فيه الثاني (k983) عند العرض. البيانات في data.js لا تُمسّ. */
(function(){if(typeof DATA==="undefined")return;
  const keep=DATA.B.find(b=>b.id==="k165"),drop=DATA.B.find(b=>b.id==="k983");if(!keep||!drop)return;
  keep.ty="حاشية";keep.alt=(keep.alt||[]).concat(drop.t);
  (drop.src||[]).forEach(s=>{if(!(keep.src||[]).includes(s))(keep.src=keep.src||[]).push(s)});
  if(keep.df&&!/السلسبيل على الزاد/.test(keep.df))keep.df=keep.df.replace(/^«السلسبيل في معرفة الدليل»/,"«السلسبيل في معرفة الدليل» ويسمى «السلسبيل على الزاد»");
  DATA.B.forEach(b=>{if(b.b===drop.id)b.b=keep.id;if(b.b2===drop.id)b.b2=keep.id});
  DATA.B.splice(DATA.B.indexOf(drop),1);
  window.PILOT_MERGED={k983:"k165"};
})();
