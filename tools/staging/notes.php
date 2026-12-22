<?php
// صفحة الملاحظات: في مجلد Staging المحمي بكلمة السر وحده.
header('X-Robots-Tag: noindex');
$DIR=dirname(dirname(__DIR__)).'/fhrs-feedback';$F=$DIR.'/notes.jsonl';$S=$DIR.'/status.json';
$st=@json_decode(@file_get_contents($S),true)?:[];
if($_SERVER['REQUEST_METHOD']==='POST'&&isset($_POST['id'])){$st[$_POST['id']]=$_POST['s']==='done'?'done':'open';@file_put_contents($S,json_encode($st),LOCK_EX);header('Location: notes.php'.(isset($_GET['all'])?'?all':''));exit;}
$rows=[];if(is_file($F))foreach(file($F,FILE_IGNORE_NEW_LINES|FILE_SKIP_EMPTY_LINES) as $l){$r=json_decode($l,true);if($r)$rows[]=$r;}
$rows=array_reverse($rows);$all=isset($_GET['all']);
$open=count(array_filter($rows,function($r)use($st){return($st[$r['id']]??'open')!=='done';}));
$e=function($s){return htmlspecialchars((string)$s,ENT_QUOTES,'UTF-8');};
$ar=function($s){return strtr((string)$s,['0'=>'٠','1'=>'١','2'=>'٢','3'=>'٣','4'=>'٤','5'=>'٥','6'=>'٦','7'=>'٧','8'=>'٨','9'=>'٩']);};
?><!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>ملاحظات موسوعة الحنابلة</title><style>body{font:15px/1.8 system-ui,'Segoe UI',Tahoma,sans-serif;margin:0;background:#f6f5f1;color:#222}main{max-width:900px;margin:auto;padding:16px}
h1{font-size:1.3em;margin:0 0 4px}.top{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:12px}.n{background:#fff;border:1px solid #ddd;border-radius:12px;padding:12px 14px;margin:10px 0}
.n.done{opacity:.55}.m{font-size:.85em;color:#666}.t{white-space:pre-wrap;margin:6px 0}a{color:#2f7d6b}button{font:inherit;padding:4px 12px;border-radius:8px;border:1px solid #bbb;background:#fff;cursor:pointer}
.tag{font-size:.75em;background:#eee;border-radius:6px;padding:1px 6px;margin-inline-start:6px}</style></head><body><main>
<div class="top"><h1>ملاحظات موسوعة الحنابلة</h1><span><?=$ar($open)?> مفتوحة من <?=$ar(count($rows))?></span>
<a href="notes.php<?=$all?'':'?all'?>"><?=$all?'المفتوحة فقط':'عرض الكل'?></a></div>
<?php if(!$rows):?><p>لا ملاحظات بعد.</p><?php endif;
foreach($rows as $r){$s=$st[$r['id']]??'open';if(!$all&&$s==='done')continue;?>
<div class="n <?=$s?>"><div><b><a href="<?=$e($r['url'])?>" target="_blank" rel="noopener"><?=$e($r['title']?:$r['card'])?></a></b><?=$r['site']==='staging'?'<span class="tag">Staging</span>':''?></div>
<div class="t"><?=$e($r['text'])?></div>
<div class="m"><?=$ar(gmdate('Y-m-d H:i',strtotime($r['at'])+7200))?> (القاهرة)<?=$r['name']?' · '.$e($r['name']):''?><?=$r['contact']?' · '.$e($r['contact']):''?></div>
<form method="post"><input type="hidden" name="id" value="<?=$e($r['id'])?>"><input type="hidden" name="s" value="<?=$s==='done'?'open':'done'?>"><button><?=$s==='done'?'أعد فتحها':'تمت'?></button></form></div>
<?php }?></main></body></html>
