<?php
// يستقبل «أرسل ملاحظة» من بطاقات الموسوعة ويحفظها خارج مجلد الموقع.
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');
function out($ok,$err=''){echo json_encode($ok?['ok'=>true]:['ok'=>false,'err'=>$err],JSON_UNESCAPED_UNICODE);exit;}
if($_SERVER['REQUEST_METHOD']!=='POST'){http_response_code(405);out(false,'');}
if(!empty($_POST['website']))out(true); // فخ الروبوتات
$DIR=dirname(__DIR__).'/fhrs-feedback';
if(basename(__DIR__)==='staging')$DIR=dirname(dirname(__DIR__)).'/fhrs-feedback';
if(!is_dir($DIR))@mkdir($DIR,0700,true);
$f=function($k,$n){$v=isset($_POST[$k])?trim((string)$_POST[$k]):'';return mb_substr(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/u','',$v),0,$n);};
$t=$f('t',3000);if(mb_strlen($t)<3){http_response_code(400);out(false,'اكتب الملاحظة.');}
$ip=$_SERVER['REMOTE_ADDR']??'';$h=substr(hash('sha256',$ip.'fhrs'),0,12);
// حد بسيط: ٢٠ ملاحظة في الساعة لكل جهاز
$rl=$DIR.'/rate.json';$R=@json_decode(@file_get_contents($rl),true)?:[];$now=time();
$R=array_filter($R,function($a)use($now){return $a[1]>$now-3600;});
$cnt=count(array_filter($R,function($a)use($h){return $a[0]===$h;}));
if($cnt>=20){http_response_code(429);out(false,'أرسلت ملاحظات كثيرة؛ أعد المحاولة بعد ساعة.');}
$R[]=[$h,$now];@file_put_contents($rl,json_encode(array_values($R)),LOCK_EX);
$row=['id'=>bin2hex(random_bytes(6)),'at'=>gmdate('c'),'site'=>$f('site',10),'k'=>$f('k',2),'card'=>$f('id',60),'title'=>$f('title',200),
 'url'=>$f('url',300),'text'=>$t,'name'=>$f('n',80),'contact'=>$f('c',120),'who'=>$h,'ua'=>mb_substr($_SERVER['HTTP_USER_AGENT']??'',0,160)];
$ok=@file_put_contents($DIR.'/notes.jsonl',json_encode($row,JSON_UNESCAPED_UNICODE)."\n",FILE_APPEND|LOCK_EX);
if($ok===false){http_response_code(500);out(false,'تعذّر الحفظ على الخادم.');}
out(true);
