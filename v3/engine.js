/* 從眼看人．看診引擎（病例內容不在這裡，由課程單元的貼上碼提供） */
if(typeof CASE==="undefined"){document.body.innerHTML="<p style=\"padding:2em;font-size:18px\">請從線上課程的單元頁面進入。</p>";throw new Error("no case");}
document.body.insertAdjacentHTML("afterbegin","\n<header>\n  <h1>從眼看人．完整看診試玩</h1>\n  <button id=\"btnCall\"></button>\n  <button id=\"btnReset\">重來</button><button id=\"btnTut\" hidden>打開教學</button>\n  <span class=\"tip\">主角：</span><button id=\"gM\" class=\"on\">男醫師</button><button id=\"gF\">女醫師</button>\n  <label class=\"tip\"><input type=\"checkbox\" id=\"easy\" checked> 入門提示</label>\n</header>\n<p class=\"rotate-tip\">手機橫放，畫面會大一些。</p>\n\n<div class=\"stage\" id=\"stage\">\n  <div class=\"fig\" id=\"pat\"><img id=\"patImg\" src=\"\" alt=\"\" title=\"望神：看病人的神情\"></div>\n  <div class=\"fig\" id=\"doc\"><img id=\"docImg\" src=\"img/doc-m-a.webp\" alt=\"醫師\"></div>\n\n  <svg class=\"desk\" viewBox=\"0 0 1280 238\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n    <defs>\n      <filter id=\"wc\" x=\"-5%\" y=\"-5%\" width=\"110%\" height=\"110%\">\n        <feTurbulence type=\"fractalNoise\" baseFrequency=\".035\" numOctaves=\"3\" seed=\"4\" result=\"n\"/>\n        <feDisplacementMap in=\"SourceGraphic\" in2=\"n\" scale=\"3\"/>\n      </filter>\n      <filter id=\"grain\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".9\" numOctaves=\"2\" seed=\"2\"/><feColorMatrix values=\"0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .15 0 0 0 .18 0\"/><feComposite in2=\"SourceGraphic\" operator=\"in\"/></filter>\n      <linearGradient id=\"top\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c79c6a\"/><stop offset=\"1\" stop-color=\"#b48756\"/></linearGradient>\n      <linearGradient id=\"front\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8e6740\"/><stop offset=\"1\" stop-color=\"#6c4c2e\"/></linearGradient>\n    </defs>\n    <g filter=\"url(#wc)\">\n      <path d=\"M20 8 L1260 8 L1280 46 L0 46 Z\" fill=\"url(#top)\" stroke=\"#5e4429\" stroke-width=\"2\"/>\n      <rect x=\"0\" y=\"46\" width=\"1280\" height=\"192\" fill=\"url(#front)\" stroke=\"#5e4429\" stroke-width=\"2\"/>\n      <path d=\"M0 46 L1280 46\" stroke=\"#e0bf90\" stroke-width=\"3\" opacity=\".6\"/>\n      <rect x=\"0\" y=\"0\" width=\"1280\" height=\"238\" fill=\"#000\" filter=\"url(#grain)\" opacity=\".55\"/>\n      <path d=\"M560 22 L760 22 L770 36 L552 36 Z\" fill=\"#e8e6e1\" stroke=\"#77736b\" stroke-width=\"1.5\"/>\n      <path d=\"M565 26 L757 26 M562 30 L762 30\" stroke=\"#b5b1a8\" stroke-width=\"1\"/>\n      <path d=\"M940 10 L964 10 L961 34 L943 34 Z\" fill=\"#dfe7e3\" stroke=\"#6f7f78\" stroke-width=\"1.5\"/>\n      <rect x=\"250\" y=\"4\" width=\"20\" height=\"28\" rx=\"3\" fill=\"#7a5a3a\" stroke=\"#4d3824\"/>\n      <path d=\"M255 4 L252 -14 M262 4 L265 -16\" stroke=\"#2f2a24\" stroke-width=\"2\"/>\n    </g>\n  </svg>\n\n  <!-- 脈診包 -->\n  <button class=\"prop\" id=\"propPulse\" aria-label=\"脈診包\"><span class=\"lbl\">脈診包</span>\n    <svg viewBox=\"0 0 130 40\" preserveAspectRatio=\"none\">\n      <ellipse cx=\"65\" cy=\"35\" rx=\"62\" ry=\"5\" fill=\"#000\" opacity=\".22\"/>\n      <path d=\"M6 30 Q4 12 20 9 L110 9 Q126 12 124 30 Q122 37 108 37 L22 37 Q8 37 6 30Z\" fill=\"#3e5a8a\" stroke=\"#22365a\" stroke-width=\"2\"/>\n      <path d=\"M14 14 Q65 4 116 14\" fill=\"none\" stroke=\"#6f8fc0\" stroke-width=\"3\" opacity=\".7\"/>\n      <path d=\"M12 31 L118 31\" stroke=\"#a9bfe0\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\" opacity=\".8\"/>\n      <rect x=\"54\" y=\"17\" width=\"22\" height=\"9\" rx=\"2\" fill=\"#c9a25a\" opacity=\".85\"/>\n    </svg>\n  </button>\n  <!-- 筆燈 -->\n  <button class=\"prop\" id=\"propLight\" aria-label=\"筆燈\"><span class=\"lbl\">筆燈</span>\n    <svg viewBox=\"0 0 120 14\" preserveAspectRatio=\"none\">\n      <g transform=\"rotate(-4 60 7)\">\n        <ellipse cx=\"60\" cy=\"12\" rx=\"56\" ry=\"2.4\" fill=\"#000\" opacity=\".25\"/>\n        <rect x=\"8\" y=\"3\" width=\"98\" height=\"7\" rx=\"3.5\" fill=\"#cfd5da\" stroke=\"#6c757d\" stroke-width=\"1\"/>\n        <rect x=\"8\" y=\"3\" width=\"98\" height=\"2.4\" rx=\"1.2\" fill=\"#fff\" opacity=\".7\"/>\n        <rect x=\"96\" y=\"2.4\" width=\"12\" height=\"8.2\" rx=\"2\" fill=\"#8b949c\" stroke=\"#5a6168\" stroke-width=\".8\"/>\n        <circle cx=\"110\" cy=\"6.5\" r=\"2.4\" fill=\"#fff6c8\" stroke=\"#c9b55a\" stroke-width=\".8\"/>\n        <rect x=\"20\" y=\"1\" width=\"34\" height=\"2.2\" rx=\"1\" fill=\"#9aa3aa\"/>\n      </g>\n    </svg>\n  </button>\n\n  <div class=\"mon\" id=\"monF\" title=\"門診系統：病歷、四診紀錄、診斷、開處方\">\n    <div class=\"scr\" id=\"monFscr\"><div class=\"his-mini off\" id=\"hisMini\"><div class=\"bar\">門診系統</div>等待叫號</div></div>\n    <div class=\"stand n\"></div><div class=\"stand b\"></div>\n  </div>\n  <div class=\"mon\" id=\"monV\" title=\"影像報告\">\n    <div class=\"scr\" id=\"monVscr\"><div class=\"img-mini off\" id=\"imgMini\"><canvas id=\"miniFundus\" width=\"800\" height=\"800\"></canvas><span>影像 0 份</span></div></div>\n    <div class=\"stand n\"></div><div class=\"stand b\"></div>\n  </div>\n\n  <div class=\"hud\" id=\"hud\"></div>\n\n  <div class=\"qmenu\" id=\"qmenu\"></div>\n  <div class=\"dlg\" id=\"dlg\"><span class=\"who sys\" id=\"who\">系統</span><span id=\"line\"></span>\n    <div class=\"acts\" id=\"acts\" hidden></div><span class=\"more\" id=\"more\" hidden>點一下繼續 ▸</span></div>\n\n  <div class=\"fade\" id=\"fade\"></div>\n\n  <!-- 門診系統 -->\n  <div class=\"ovl\" id=\"ovlHIS\">\n    <div class=\"top\"><b>門診系統</b><span>｜看診中：<span id=\"caseWho\"></span></span>\n      <button data-his=\"rec\" class=\"on\">病歷</button><button data-his=\"sz\">四診紀錄</button><button data-his=\"bj\">病機板</button><button data-his=\"dx\">診斷</button><button data-his=\"rx\">處方</button>\n      <button class=\"x\" data-close>關閉 ✕</button></div>\n    <div class=\"body\"><div class=\"his\" id=\"hisFull\"></div></div>\n  </div>\n  <!-- 影像報告 -->\n  <div class=\"ovl\" id=\"ovlIMG\">\n    <div class=\"top\">\n      <b>影像報告</b>\n      <button data-tab=\"ext\" hidden>外眼照片</button><button data-tab=\"bs\" hidden>超音波</button><button data-tab=\"fundus\" class=\"on\">眼底攝影</button><button data-tab=\"oct\">黃斑部 OCT</button><button data-tab=\"rnfl\">神經纖維層</button><button data-tab=\"vf\">視野</button>\n      <span id=\"eyeSel\" style=\"margin-left:10px\">眼別</span><button data-eye=\"OD\" class=\"on\">右 OD</button><button data-eye=\"OS\">左 OS</button>\n      <button class=\"x\" data-close>關閉 ✕</button>\n    </div>\n    <div class=\"body\" id=\"imgBody\"></div>\n  </div>\n  <!-- 外眼照片（現場檢查時放大看） -->\n  <div class=\"ovl\" id=\"ovlPhoto\"><div class=\"top\"><b id=\"photoTitle\">外眼照片</b><button class=\"x\" data-close>關閉 ✕</button></div><div class=\"body\" id=\"photoBody\"></div></div>\n  <!-- 脈診 -->\n  <div class=\"ovl paper\" id=\"ovlPulse\">\n    <div class=\"top\"><b>脈診包</b>\n      <button data-pt=\"pulse\" class=\"on\">把脈</button><button data-pt=\"neck\">觸診</button>\n      <button class=\"x\" data-close>關閉 ✕</button></div>\n    <div class=\"body\" id=\"pulseBody\"></div>\n  </div>\n  <!-- 筆燈 -->\n  <div class=\"ovl paper\" id=\"ovlLight\">\n    <div class=\"top\"><b>筆燈</b>\n      <button data-lt=\"tongue\" class=\"on\">看舌頭</button><button data-lt=\"eye\">看眼睛外觀</button>\n      <button class=\"x\" data-close>關閉 ✕</button></div>\n    <div class=\"body\" id=\"lightBody\"></div>\n  </div>\n  <!-- 望神 -->\n  <div class=\"ovl paper\" id=\"ovlShen\">\n    <div class=\"top\"><b>望神</b><button class=\"x\" data-close>關閉 ✕</button></div>\n    <div class=\"body\" id=\"shenBody\"></div>\n  </div>\n  <!-- 治療作戰 -->\n  <div class=\"ovl paper\" id=\"ovlBT\">\n    <div class=\"top\"><b>治療作戰：關卡路徑</b></div>\n    <div class=\"body\" id=\"btBody\"></div>\n  </div>\n  <!-- 師父講評 -->\n  <div class=\"ovl paper\" id=\"ovlReview\">\n    <div class=\"top\"><b>下班後．病歷室：師父講評</b><button id=\"again\">再看一次</button><button class=\"x\" data-close>關閉 ✕</button></div>\n    <div class=\"body\" id=\"reviewBody\"></div>\n  </div>\n</div>\n\n");
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const TUT_MSG='師父有話說，請看畫面最上方。';
let tutStop=()=>false, tutHeight=()=>0;   // 教學引導.js 會換成真的
const IMG='img/';
const OLDIMG='';
const EXTIMG='img/';   // 外眼圖（AI 產生或在電腦上修改，不是真實病人）   // 舊版立繪（素材/立繪/）相對 IMG 的位置；上架版是空字串
function faceSrc(f){ return IMG+(f[0]==='@'?OLDIMG+f.slice(1):f)+'.webp'; }
const AVOID_MAX=()=>Object.fromEntries(Object.entries(AVOID).map(([k,a])=>[k,a.max]));
let AVOID0=null; function resetAvoid(){ Object.entries(AVOID0).forEach(([k,m])=>AVOID[k].max=m); }
const SVGNS='http://www.w3.org/2000/svg';
let gender='m';


const LNAME={tian:'天',di:'地',ren:'人'};



/* =================== 狀態 =================== */
let S;
function fresh(){
  S={phase:'idle',asked:[],rec:[],clues:new Set(),
     pulse:{tried:new Set(),hand:'L',pos:'關',depth:'中',pick:[],done:false},
     neck:new Set(),
     tongue:{view:'up',seenUnder:false,ans:{},done:false},
     eye:{side:'OD',zones:new Set(),light:false,oblique:false,wheel:null},
     shen:null, va:{seen:false,pin:false,done:false}, reports:new Set(),
     dx:{wm:'',name:'',zx:'',fa:''},
     bj:{place:{},sel:null,key:'',xing:[],wei:[],shi:''}, bt:null,
     rx:{items:[],days:CASE.days?CASE.days.def:7,acu:new Set(),orders:new Set()},
     hisTab:'rec', imgTab:CASE.repTabs[0], imgEye:'OD', lt:'tongue', pt:'pulse', result:null};
}
fresh();
function addRec(cat,text,clue,draft){
  if(S.rec.some(r=>r.text===text)) return;
  S.rec.push({cat,text,clue,draft}); if(clue) S.clues.add(clue); hud();
}

/* =================== 主角 =================== */
function setG(g){gender=g; $('#docImg').src=IMG+(g==='m'?'doc-m-a.webp':'doc-f-a.webp'); $('#gM').classList.toggle('on',g==='m'); $('#gF').classList.toggle('on',g==='f');}
$('#gM').onclick=()=>setG('m'); $('#gF').onclick=()=>setG('f');

/* =================== 進度列 =================== */
function hud(){
  if(S.day2){ dayHud(); return; }
  if(S.urg){ urgHud(); return; }
  if(S.phase==='idle'){ $('#hud').innerHTML=''; return; }
  const w=(S.shen?1:0)+(S.tongue.done?1:0)+(S.eye.wheel?1:0);
  const items=[
    ['望 '+w+'/3', w===3],
    ['聞', S.rec.some(r=>r.cat==='聞')],
    ['問 '+S.asked.filter(id=>!QS.find(q=>q.id===id).free).length+'/'+BUDGET, S.asked.length>=5],
    ['切', S.pulse.done && S.neck.size>0],
    ...(CASE.va?[['視力',S.va.done]]:[]),
    ['報告 '+S.reports.size+'/'+CASE.repTabs.length, S.reports.size===CASE.repTabs.length],
    ['病機板', bjDone()],
    ['作戰', !!(S.bt&&S.bt.done)],
    ['處方', !!S.result]];
  $('#hud').innerHTML=items.map(([t,ok])=>`<span class="${ok?'ok':''}">${t}</span>`).join('');
  $('#propPulse').classList.toggle('done',S.pulse.done);
  $('#propLight').classList.toggle('done',S.tongue.done&&!!S.eye.wheel);
}

/* =================== 對話 =================== */
let queue=[], onDone=null;
function talk(lines,done){ queue=lines.slice(); onDone=done||null; $('#acts').hidden=true; $('#qmenu').classList.remove('show'); nextLine(); }
function nextLine(){
  if(!queue.length){ $('#more').hidden=true; const f=onDone; onDone=null; if(f) f(); return; }
  const s=queue.shift();
  const w=$('#who'); w.className='who '+({pat:'pat',sys:'sys',mas:'mas'}[s.who]||'');
  w.textContent={pat:S.patName||CASE.alt,sys:'系統',mas:'師父',doc:'你'}[s.who];
  $('#line').innerHTML=(s.q?`<span class="q">你：「${s.q}」</span>`:'')+s.t;
  if(s.face) $('#patImg').src=faceSrc(s.face);
  if(s.act) s.act();
  $('#more').hidden=false;
}
$('#dlg').onclick=e=>{ if(e.target.closest('button')) return; if(!$('#more').hidden) nextLine(); };

function freeMode(msg){
  S.phase='free'; $('#stage').classList.add('free'); $('#pat').classList.add('free');
  const w=$('#who'); w.className='who sys'; w.textContent='系統';
  $('#line').innerHTML=msg||'你想先做什麼？問話、把脈、看舌看眼、看報告，順序自己決定。問完到前方螢幕開處方。';
  $('#more').hidden=true;
  $('#acts').innerHTML=`<button class="go" data-a="ask">問診（剩 ${BUDGET-S.asked.filter(id=>!QS.find(q=>q.id===id).free).length} 題）</button>
    <button data-a="pulse">把脈、${CASE.neck.tab}</button><button data-a="light">筆燈：看舌、看眼</button><button data-a="shen">望神</button>
    ${CASE.va?'<button data-a="va">測視力</button>':''}<button data-a="img">看影像報告</button><button data-a="his">門診系統．開處方</button>`;
  $('#acts').hidden=false; hud();
}
$('#acts').onclick=e=>{ const b=e.target.closest('button'); if(!b||!b.dataset.a) return;
  ({ask:openQ,pulse:openPulse,light:openLight,shen:openShen,va:openVA,img:openImg,his:openHIS})[b.dataset.a](); };

/* 診間視力：先戴現在的眼鏡測，再決定要不要加針孔片（病例檔 CASE.va） */
function openVA(){
  if(!canAct()) return; const V=CASE.va, w=$('#who'); w.className='who sys'; w.textContent='系統'; $('#qmenu').classList.remove('show');
  if(S.va.done&&S.va.pin) return freeMode(V.sum);
  if(!S.va.seen){ S.va.seen=true; addRec('報告',V.rec0); }
  $('#line').innerHTML=V.first; $('#more').hidden=true;
  $('#acts').innerHTML=`<button class="go" data-va="1">${V.pinBtn}</button><button data-va="0">${V.skipBtn}</button>`;
  $$('#acts [data-va]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); S.va.done=true;
    if(b.dataset.va==='1'){ S.va.pin=true; addRec('報告',CLUES[V.clue].t,V.clue); freeMode(V.sum); } else { hud(); freeMode(); } });
}
/* 問診選單 */
function openQ(){
  const left=BUDGET-S.asked.filter(id=>!QS.find(q=>q.id===id).free).length;
  const groups=['主訴','人','地','天','聞'];
  const cls={人:'ren',地:'di',天:'tian'};
  $('#qmenu').innerHTML=`<h4><span>問診：還能問 ${left} 題（看診時間有限，挑重點問）</span><button id="qx" style="font-size:13px;padding:2px 10px">收起</button></h4>`+
    groups.map(g=>`<div class="qgrp"><b class="${cls[g]||''}">${g}</b>${QS.filter(q=>q.g===g).map(q=>{
      const asked=S.asked.includes(q.id), dis=asked||(!q.free&&left<=0);
      return `<button data-q="${q.id}" class="${asked?'asked':''}" ${dis?'disabled':''}>${q.q}</button>`;}).join('')}</div>`).join('');
  $('#qmenu').classList.add('show');
  $('#qx').onclick=()=>$('#qmenu').classList.remove('show');
  $$('#qmenu [data-q]').forEach(b=>b.onclick=()=>ask(b.dataset.q));
}
function ask(id){
  const q=QS.find(x=>x.id===id); S.asked.push(id);
  if(q.clue) addRec('問',CLUES[q.clue].t,q.clue); else addRec(q.rec,q.note,null,q.draft);
  if(CASE.askExtra&&CASE.askExtra[id]) addRec('問',CASE.askExtra[id],null);
  const face = CASE.faces.calmQ.includes(id)?CASE.faces.calm:CASE.faces.talk;
  talk([{who:q.free?'sys':'pat',q:q.free?null:q.q,t:q.a+(q.draft?'<span class="aid" style="font-size:.7em;color:#a9822f">（AI草稿）</span>':''),face}],()=>{ freeMode(); openQ(); });
}

/* =================== 叫號與開場 =================== */

$('#btnCall').onclick=()=>{
  if(S.phase!=='idle') return;
  if(CASE.urgent) return startUrgent();
  S.phase='walk'; const p=$('#pat'); p.className='fig walk'; $('#patImg').src=faceSrc(CASE.faces.calm);
  talk([OPEN[0]]); $('#more').hidden=true;
  setTimeout(()=>{ p.className='fig seated'; talk(OPEN.slice(1),()=>{ freeMode(); $('#propPulse svg').classList.add('hintglow'); $('#propLight svg').classList.add('hintglow'); }); },2700);
};
$('#btnReset').onclick=()=>{
  fresh(); $('#pat').className='fig'; $('#stage').classList.remove('free');
  $('#hisMini').classList.add('off'); $('#imgMini').classList.add('off');
  $('#hisMini').innerHTML='<div class="bar">門診系統</div>等待叫號'; $('#imgMini span').textContent='影像 0 份';
  $('#monFscr').classList.remove('glow'); $('#monVscr').classList.remove('glow');
  $$('.ovl').forEach(o=>o.classList.remove('show')); $('#qmenu').classList.remove('show');
  $$('.prop svg').forEach(s=>s.classList.remove('hintglow'));
  queue=[]; onDone=null; $('#acts').hidden=true; $('#more').hidden=true; NEED=NEED1; resetAvoid(); S.fire=false; $('#patImg').src=faceSrc(CASE.faces.calm);
  $('#who').className='who sys'; $('#who').textContent='系統'; $('#line').textContent='上午門診。按上方「'+CASE.call+'」。'; hud();
};
/* 外眼圖：CASE.photo＝[{f:檔名,t:說明}]；回診的新照片放 REV[組].rep.photo */
const EXT_NOTE='外眼照片是 AI 產生或在電腦上修改的，不是真實病人。';
function photoFigs(a){ return `<div class="photos">${a.map(p=>`<figure><img src="${EXTIMG+p.f}.webp" alt="${p.t}"><figcaption>${p.t}</figcaption></figure>`).join('')}</div>`; }
function showPhoto(a,title){ $('#photoTitle').textContent=title||'外眼照片'; $('#photoBody').innerHTML=photoFigs(a)+`<div class="note"><small>${EXT_NOTE}</small></div>`; $('#ovlPhoto').classList.add('show'); }
/* 右側螢幕的小圖：有外眼照片就放照片，不然畫眼底 */
function miniPic(k,eye,ph){ const cv=$('#miniFundus'); ph=ph||(CASE.photo&&!k?CASE.photo:null);
  if(ph){ const im=new Image(); im.onload=()=>{ const w=cv.width=400,h=cv.height=400,s=Math.max(w/im.width,h/im.height); cv.getContext('2d').drawImage(im,(w-im.width*s)/2,(h-im.height*s)/2,im.width*s,im.height*s); }; im.src=EXTIMG+ph[0].f+'.webp'; return; }
  const c=CASES[k||CASE.rep], os=eye==='OS'; REPORT_READY.then(()=>drawFundus(cv,{...((os&&c.fuOS)||c.fu),eye:eye||'OD',seed:os?34:21})); }
function lightUp(){
  const c=CASES[CASE.rep];
  $('#hisMini').classList.remove('off');
  $('#hisMini').innerHTML=`<div class="bar">門診系統．看診中</div>${CASE.mini}<br>視力 ${CASE.vaTxt||c.his.va}<br>${CASE.iopTxt===''?'':`眼壓 ${CASE.iopHigh?`<b style="color:#ff9d8f">${c.his.iop}</b>`:CASE.iopTxt||c.his.iop} mmHg`}`;
  $('#imgMini').classList.remove('off'); $('#imgMini span').textContent='影像 '+CASE.repTabs.length+' 份';
  miniPic();
  $('#monFscr').classList.add('glow'); $('#monVscr').classList.add('glow');
}
function canAct(){ return S.phase==='free'; }
$$('[data-close]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); b.closest('.ovl').classList.remove('show'); stopPulse(); hud(); if(S.phase==='free'&&!queue.length&&$('#more').hidden) freeMode(); });

/* =================== 影像報告 =================== */

const fundusCache={};
/* 回診看新報告：REV 那一組設 rep:{k:報告範本, tabs, eye, note:{分頁:文字}} */
function revRep(){ return S.visit===2&&S.day2&&S.day2.wen&&typeof REV==='object'&&REV[S.day2.wen.g]?REV[S.day2.wen.g].rep||null:null; }
function repKey(){ const r=revRep(); return r?r.k:CASE.rep; }
function caseOpt(part){const c=CASES[repKey()]; return S.imgEye==='OD'?c[part]:(c[part+'OS']||c[part]);}
function repDate(){ const r=revRep(); return r?r.date:CASE.repDate; }   // 報告上的檢查日期；不填＝報告繪製的預設
function getFundus(){ const k=S.imgEye, ck=repKey()+k; if(fundusCache[ck]) return fundusCache[ck];
  const cv=document.createElement('canvas'); drawFundus(cv,{...caseOpt('fu'),date:repDate(),eye:k,seed:k==='OD'?21:34}); return fundusCache[ck]=cv; }
function renderImg(){
  const b=$('#imgBody'); b.innerHTML=''; const c=CASES[repKey()], tab=S.imgTab, eye=S.imgEye, rr=revRep();
  if(!rr){ S.reports.add(tab); addRec('報告',REP_NOTE[tab]); }
  const wrap=document.createElement('div'); wrap.style.cssText='display:flex;flex-direction:column;gap:10px;align-items:center';
  $$('#eyeSel,[data-eye]').forEach(z=>z.hidden=tab==='ext');
  if(tab==='ext') wrap.innerHTML=photoFigs((rr&&rr.photo)||CASE.photo);
  if(tab==='bs'){ const cv=document.createElement('canvas'), o=c['bs'+(eye==='OD'?'':'OS')]||{}; drawBScan(cv,{...o,eye}); cv.style.width='min(760px,100%)'; wrap.appendChild(cv); }   // 超音波：左眼沒設就是乾淨的玻璃體
  if(tab==='fundus'){ const f=getFundus(); const cv=document.createElement('canvas'); cv.width=800; cv.height=800; cv.getContext('2d').drawImage(f,0,0); cv.style.width='min(560px,100%)'; wrap.appendChild(cv); }
  if(tab==='oct'){ const cv=document.createElement('canvas'); const t=drawOCT(cv,{...caseOpt('oct'),eye,seed:eye==='OD'?7:9},getFundus()); cv.style.width='min(1000px,100%)'; wrap.appendChild(cv);
    const m=document.createElement('canvas'); drawETDRS(m,t,eye); m.style.width='240px'; wrap.appendChild(m); }
  if(tab==='rnfl'){ const cv=document.createElement('canvas'); drawRNFL(cv,c.rn.od,c.rn.os); cv.style.width='min(1000px,100%)'; cv.style.background='#fff'; wrap.appendChild(cv); }
  if(tab==='vf'){ const cv=document.createElement('canvas'); drawVF(cv,{...caseOpt('vf'),eye,seed:eye==='OD'?3:4}); cv.style.width='min(760px,100%)'; cv.style.background='#fff'; wrap.appendChild(cv); }
  const mk=(CASE.marks||{})[tab], mc=mk&&wrap.querySelector('canvas');
  if(mc){ const h=document.createElement('div'); h.style.cssText='position:relative;width:'+mc.style.width; mc.replaceWith(h); mc.style.width='100%'; mc.style.display='block'; h.appendChild(mc);
    h.insertAdjacentHTML('beforeend',`<div class="mark" style="left:${mk[0]}%;top:${mk[1]}%;width:${mk[2]}%;height:${mk[3]}%"></div>`); }
  b.appendChild(wrap);
  const n=document.createElement('div'); n.className='note';
  n.innerHTML=`<b>${CASE.consult||rr?"這份報告的內容":"這份報告記進四診紀錄"}：</b><br>${rr?rr.note[tab]:REP_NOTE[tab]}<br><br><small>完整判讀重點在講評時由師父說明。病例是虛構的；${tab==='ext'?EXT_NOTE:'影像底圖取自公開資料集（CC BY 4.0），病變由程式加上。'}</small>`;
  b.appendChild(n); hud();
}
$$('[data-tab]').forEach(bt=>bt.onclick=()=>{S.imgTab=bt.dataset.tab; $$('[data-tab]').forEach(z=>z.classList.toggle('on',z===bt)); renderImg();});
$$('[data-eye]').forEach(bt=>bt.onclick=()=>{S.imgEye=bt.dataset.eye; $$('[data-eye]').forEach(z=>z.classList.toggle('on',z===bt)); renderImg();});
function openImg(){ if($('#imgMini').classList.contains('off')) return; $('#ovlIMG').classList.add('show'); renderImg(); $('#monVscr').classList.remove('glow'); }
$('#monV').onclick=openImg;

/* =================== 望神 =================== */
const SG=[
  {k:'ming',t:'神光明亮',sub:'眼神堅定有神、精神好'},
  {k:'piao',t:'神光飄浮',sub:'眼神閃爍、注意力分散、心浮氣躁'},
  {k:'huan',t:'神光渙散',sub:'眼神空洞、無神、容易脫力'},
  {k:'suo',t:'神光內縮',sub:'視線閃避、思慮過重、把情緒壓著'},
  {k:'sheng',t:'神光過盛',sub:'眼神逼人、易怒、強勢'}];
function openShen(){ if(!canAct()) return; $('#ovlShen').classList.add('show'); renderShen(); }
function renderShen(){
  const done=!!S.shen;
  $('#shenBody').innerHTML=`<div class="pane">
   <div class="card"><h3>你仔細看${CASE.ta}</h3><img src="${faceSrc(CASE.faces.calm)}" style="width:100%;max-width:360px;display:block;margin:0 auto;background:#efe6d6;border-radius:8px">
     <p>${CASE.shen.desc}</p></div>
   <div class="card"><h3>${CASE.ta}的神光屬於哪一種？</h3>
     ${SG.map(o=>`<button class="opt ${done?(o.k===CASE.shen.right?'right':(S.shen===o.k?'wrong':'')):''}" data-sg="${o.k}" ${done?'disabled':''}>${o.t}<small>${o.sub}</small></button>`).join('')}
     ${done?`<div class="fb ${S.shen===CASE.shen.right?'ok':'no'}">${CASE.shen.fb}</div><p class="tip">神光五態出自〈林佑彥醫師．神光觀點〉整理筆記</p>`:''}
   </div></div>`;
  $$('#shenBody [data-sg]').forEach(b=>b.onclick=()=>{ S.shen=b.dataset.sg; CASE.shen.clue?(addRec('望',CLUES[CASE.shen.clue].t,CASE.shen.clue),(CASE.shen.also||[]).forEach(k=>addRec('望',CLUES[k].t,k))):addRec('望',CASE.shen.rec,null,true); renderShen(); hud(); });
}
$('#patImg').onclick=()=>{ if($('#pat').classList.contains('free')) openShen(); };

/* =================== 脈診包 =================== */



const PNAMES=['浮','沉','遲','數','緩','滑','澀','弦','細','弱','濡'];
let raf=null, t0=0;
function openPulse(){ if(!canAct()) return; $('#propPulse svg').classList.remove('hintglow'); $('#ovlPulse').classList.add('show'); renderPulse(); }
$('#propPulse').onclick=openPulse;
$$('[data-pt]').forEach(b=>b.onclick=()=>{ S.pt=b.dataset.pt; $$('[data-pt]').forEach(z=>z.classList.toggle('on',z===b)); renderPulse(); });
function wristSVG(){
  const P=S.pulse, mir=P.hand==='R';
  const X={寸:205,關:265,尺:325};
  const fr=r=>({浮:9,中:13,沉:17}[P.depth]);
  return `<svg viewBox="0 0 600 260" style="width:100%;background:#efe6d6;border-radius:8px">
   <g ${mir?'transform="translate(600,0) scale(-1,1)"':''}>
    <rect x="150" y="170" width="300" height="56" rx="18" fill="#3e5a8a" stroke="#22365a" stroke-width="3"/>
    <path d="M160 214 L440 214" stroke="#a9bfe0" stroke-dasharray="6 4" stroke-width="2"/>
    <path d="M140 120 L600 110 L600 196 L140 190 Z" fill="#e8c4a2" stroke="#b98d68" stroke-width="2"/>
    <path d="M40 112 Q30 150 44 196 L150 194 L150 116 Z" fill="#e8c4a2" stroke="#b98d68" stroke-width="2"/>
    ${[0,1,2,3].map(i=>`<rect x="${-8+i*0}" y="${118+i*19}" width="58" height="16" rx="8" fill="#e8c4a2" stroke="#b98d68" stroke-width="2"/>`).join('')}
    <path d="M150 128 Q156 155 150 186" fill="none" stroke="#c89c78" stroke-width="2"/>
    <path d="M250 122 Q268 112 290 121" fill="none" stroke="#c89c78" stroke-width="2"/>
    <path d="M180 150 C260 146 380 150 600 146" fill="none" stroke="#b07a8a" stroke-width="3" opacity=".35"/>
    ${Object.entries(X).map(([k,x])=>`<g class="posdot" data-pos="${k}">
       <circle cx="${x}" cy="150" r="22" fill="${P.pos===k?'rgba(79,130,121,.25)':'rgba(255,255,255,.01)'}" stroke="${P.pos===k?'#4f8279':'#9a8a76'}" stroke-width="2" stroke-dasharray="${P.pos===k?'0':'4 3'}"/>
       ${P.pos===k?`<circle class="finger" id="fing" cx="${x}" cy="150" r="${fr()}" fill="#f3dcc6" stroke="#8a6a50" stroke-width="2"/>`:''}
     </g>`).join('')}
   </g>
   ${Object.entries(X).map(([k,x])=>`<text x="${mir?600-x:x}" y="100" text-anchor="middle" font-size="18" fill="#2f2a24">${k}</text>`).join('')}
   <text x="${mir?560:40}" y="40" text-anchor="${mir?'end':'start'}" font-size="16" fill="#6b6157">${mir?'右手（掌心向上）':'左手（掌心向上）'}</text>
  </svg>`;
}
function renderPulse(){
  stopPulse();
  if(S.pt==='neck'){ renderNeck(); return; }
  const P=S.pulse; P.tried.add(P.hand+P.pos+P.depth);
  $('#pulseBody').innerHTML=`<div class="pane">
   <div class="card">
     <div class="row" style="margin-bottom:6px"><b>手：</b><button data-hand="L" class="${P.hand==='L'?'on':''}">左手</button><button data-hand="R" class="${P.hand==='R'?'on':''}">右手</button>
       <b style="margin-left:10px">指力：</b>${['浮','中','沉'].map(d=>`<button data-dep="${d}" class="${P.depth===d?'on':''}">${d}（${{浮:'輕按',中:'中按',沉:'重按'}[d]}）</button>`).join('')}</div>
     ${wristSVG()}
     <canvas id="pulseCv" width="640" height="150"></canvas>
     <p id="feel" style="margin:6px 0 0"></p>
     <p class="tip">點手腕上的寸、關、尺換位置，再換指力。左右手、三部、三種指力都摸摸看。</p>
   </div>
   <div class="card"><h3>你摸到的是什麼脈？（最多選兩個）</h3>
     <div class="row">${PNAMES.map(n=>`<button data-pn="${n}" class="${P.pick.includes(n)?'on':''}" ${P.done?'disabled':''}>${n}</button>`).join('')}</div>
     <div class="row" style="margin-top:8px"><button id="pOK" ${P.done||!P.pick.length?'disabled':''}>記進病歷</button><span class="tip">已摸 ${P.tried.size} 處</span></div>
     ${P.done?pulseFB():''}
     <div class="teach">脈診在遊戲裡用「波形＋觸感描述」表現，實際手感只能在臨床練。${CASE.pulse.teach}</div>
     <p class="draft aid">${CASE.pulse.note}</p>
   </div></div>`;
  $$('#pulseBody [data-hand]').forEach(b=>b.onclick=()=>{P.hand=b.dataset.hand; renderPulse();});
  $$('#pulseBody [data-dep]').forEach(b=>b.onclick=()=>{P.depth=b.dataset.dep; renderPulse();});
  $$('#pulseBody [data-pos]').forEach(g=>g.onclick=()=>{P.pos=g.dataset.pos; renderPulse();});
  $$('#pulseBody [data-pn]').forEach(b=>b.onclick=()=>{ const n=b.dataset.pn; const i=P.pick.indexOf(n);
    if(i>=0) P.pick.splice(i,1); else { if(P.pick.length>=2) P.pick.shift(); P.pick.push(n); } renderPulse(); });
  $('#pOK').onclick=()=>{ P.done=true; const hit=pulseHit(); addRec('切','脈：'+P.pick.join('、')+(hit?'':'（你的判斷）'), hit?CASE.pulse.clue:null); renderPulse(); hud(); };
  $('#feel').textContent=POS_FEEL[P.hand][P.pos]+PULSE_FEEL[P.depth];
  startPulse();
}
function pulseHit(){ const p=S.pulse.pick; return p.some(x=>CASE.pulse.right.includes(x)); }
function pulseFB(){
  const p=S.pulse.pick, r=CASE.pulse.right, ok=p.length===r.length&&p.every(x=>r.includes(x)), part=!ok&&pulseHit();
  return `<div class="fb ${ok?'ok':part?'info':'no'}">${ok?'對，脈'+r.join('')+'。':part?r.join('')+'裡你抓到一部分；另一個不太準。':'不是。'}${CASE.pulse.fb}${p.map(x=>(CASE.pulse.extra||{})[x]||'').join('')}</div>`;
}
function wave(ph){ return CASE.pulse.wave==='weak'?waveWeak(ph):CASE.pulse.wave==='hua'?waveHua(ph):waveXian(ph); }
function waveHua(ph){ // 滑脈：起落圓滑，前後相接
  return ph<.3?Math.pow(Math.sin(ph/.3*Math.PI/2),1.4):ph<.75?.5+.5*Math.cos((ph-.3)/.45*Math.PI):.07*Math.sin((ph-.75)/.25*Math.PI);
}
function waveWeak(ph){ // 細弱：上升慢、頂端圓而低、很快落下
  if(ph<.18) return Math.sin(ph/.18*Math.PI/2);
  if(ph<.5) return Math.cos((ph-.18)/.32*Math.PI/2)*.9+.1*(1-(ph-.18)/.32);
  return .06*(1-(ph-.5)/.5);
}
function waveXian(ph){ // 弦脈：上升快、頂部寬而平、重搏波不明顯
  if(ph<.1) return Math.sin(ph/.1*Math.PI/2);
  if(ph<.42) return 1-(ph-.1)*.55;
  if(ph<.62) return (1-.32*.55)*(1-(ph-.42)/.2)+.08*((ph-.42)/.2);
  if(ph<.7) return .08+.04*Math.sin((ph-.62)/.08*Math.PI);
  return .08*(1-(ph-.7)/.3);
}
function startPulse(){
  const cv=$('#pulseCv'); if(!cv) return; const g=cv.getContext('2d'), P=S.pulse;
  const amp=AMP[P.depth]*PAMP[P.pos]*HAMP[P.hand]*(CASE.pulse.amp||1), per=60/(CASE.pulse.bpm||74); t0=performance.now();
  const W=cv.width,H=cv.height, pxs=110; // 每秒 110 px
  function fr(now){
    const t=(now-t0)/1000; g.clearRect(0,0,W,H);
    g.strokeStyle='#e6dccb'; g.lineWidth=1; for(let x=0;x<W;x+=40){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}
    g.beginPath(); g.strokeStyle='#b5523b'; g.lineWidth=2.4;
    for(let x=0;x<W;x++){ const tt=t-(W-x)/pxs; const ph=((tt%per)+per)%per/per; const y=H-18-wave(ph)*amp*(H-40)+Math.sin(tt*31)*.6;
      x?g.lineTo(x,y):g.moveTo(x,y); }
    g.stroke();
    const ph=(t%per)/per, f=document.getElementById('fing');
    if(f) f.setAttribute('transform',`translate(0,${-wave(ph)*amp*3})`);
    raf=requestAnimationFrame(fr);
  }
  raf=requestAnimationFrame(fr);
}
function stopPulse(){ if(raf) cancelAnimationFrame(raf); raf=null; }

function renderNeck(){
  $('#pulseBody').innerHTML=`<div class="pane"><div class="card"><h3>${CASE.neck.title}</h3>
    <div class="row">${NECK.map(n=>`<button data-nk="${n.k}" class="${S.neck.has(n.k)?'on':''}">${n.n}</button>`).join('')}</div>
    <div id="neckOut" style="margin-top:10px">${[...S.neck].map(k=>'<p>・'+NECK.find(n=>n.k===k).t+'</p>').join('')||'<p class="tip">點上面的按鈕。</p>'}</div>
    <p class="draft aid">${CASE.neck.note}</p></div>
    <div class="card"><div class="teach">${CASE.neck.teach}</div></div></div>`;
  $$('#pulseBody [data-nk]').forEach(b=>b.onclick=()=>{ S.neck.add(b.dataset.nk); CASE.neck.clue?addRec('切',CLUES[CASE.neck.clue].t,CASE.neck.clue):addRec('切',CASE.neck.rec,null,true); renderNeck(); hud(); });
}

/* =================== 筆燈：舌與眼 =================== */
function openLight(){ if(!canAct()) return; $('#propLight svg').classList.remove('hintglow'); $('#ovlLight').classList.add('show'); renderLight(); }
$('#propLight').onclick=openLight;
$$('[data-lt]').forEach(b=>b.onclick=()=>{ S.lt=b.dataset.lt; $$('[data-lt]').forEach(z=>z.classList.toggle('on',z===b)); renderLight(); });
function bindTorch(view){
  const mv=e=>{ const r=view.getBoundingClientRect(); const p=e.touches?e.touches[0]:e;
    view.style.setProperty('--x',((p.clientX-r.left)/r.width*100)+'%'); view.style.setProperty('--y',((p.clientY-r.top)/r.height*100)+'%'); };
  view.addEventListener('mousemove',mv); view.addEventListener('touchmove',mv,{passive:true}); view.addEventListener('mousedown',mv);
}
function renderLight(){ S.lt==='tongue'?renderTongue():renderEye(); }

function tongueSVG(under){
  const L=CASE.tongue.look;
  const pap=(()=>{ let s=7,o=''; const r=()=>(s=(s*9301+49297)%233280)/233280;
    for(let i=0;i<260;i++){ const x=125+r()*150, y=112+r()*140; const dx=(x-200)/80, dy=(y-180)/90; if(dx*dx+dy*dy>1) continue;
      o+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1+r()*1.3).toFixed(1)}" fill="${r()<.15?(L.pap||['#7d3550','#c27884'])[0]:(L.pap||['#7d3550','#c27884'])[1]}" opacity=".55"/>`; } return o; })();
  const face=`<rect width="400" height="300" fill="#dcb595"/><ellipse cx="200" cy="40" rx="120" ry="40" fill="#cfa585" opacity=".6"/>`;
  if(!under) return `<svg viewBox="0 0 400 300">${face}
    <defs><radialGradient id="tg" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="${L.body[0]}"/><stop offset=".7" stop-color="${L.body[1]}"/><stop offset="1" stop-color="${L.body[2]}"/></radialGradient>
    <filter id="bl"><feGaussianBlur stdDeviation="5"/></filter></defs>
    <ellipse cx="200" cy="100" rx="128" ry="46" fill="#2a0f10"/>
    <path d="M76 96 Q200 40 324 96 Q200 70 76 96Z" fill="#b86a62"/>
    <rect x="128" y="62" width="144" height="16" rx="6" fill="#f4efe4"/>
    <path class="zone" data-tz="body" d="${L.fat?'M104 106 C104 66 296 66 296 106 C302 204 258 274 200 278 C142 274 98 204 104 106Z':'M112 108 C112 70 288 70 288 108 C292 200 252 268 200 272 C148 268 108 200 112 108Z'}" fill="url(#tg)"/>
    ${L.teeth?[[106,122],[107,146],[111,170],[119,194],[131,216]].map(([x,y])=>`<path d="M${x+1} ${y} a6 8 0 0 1 0 16 M${399-x} ${y} a6 8 0 0 0 0 16" stroke="#a46d6c" stroke-width="2.6" fill="none" opacity=".75" pointer-events="none"/>`).join(''):''}
    <g pointer-events="none">${pap}</g>
    <g class="zone" data-tz="coat" filter="url(#bl)" opacity="${L.coat}"><ellipse cx="200" cy="140" rx="52" ry="32" fill="#f6f1ea"/><ellipse cx="200" cy="176" rx="34" ry="26" fill="#f6f1ea"/>${L.thick?`<ellipse cx="200" cy="168" rx="70" ry="74" fill="${L.thick}"/><ellipse cx="200" cy="140" rx="60" ry="40" fill="${L.thick}"/>`:''}</g>
    ${L.crack?'<path d="M200 128 L196 150 L203 172 L198 200 M182 142 L190 152 M220 146 L209 158 M176 176 L190 182 M224 184 L210 190 M186 212 L196 206" stroke="#7a2f38" stroke-width="2" fill="none" opacity=".6" pointer-events="none"/>':''}
    <path d="M200 100 L200 236" stroke="#6e2f45" stroke-width="2" opacity=".45" pointer-events="none"/>
    <path d="M70 104 Q200 156 330 104 Q330 128 300 132 Q200 120 100 132 Q70 128 70 104Z" fill="#b86a62" opacity=".0"/>
    <path d="M80 112 Q66 140 92 150 Q118 124 112 108" fill="#b86a62"/><path d="M320 112 Q334 140 308 150 Q282 124 288 108" fill="#b86a62"/>
  </svg>`;
  return `<svg viewBox="0 0 400 300">${face}
    <defs><linearGradient id="ug" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L.under[0]}"/><stop offset="1" stop-color="${L.under[1]}"/></linearGradient>
    <filter id="bl2"><feGaussianBlur stdDeviation="1.2"/></filter></defs>
    <ellipse cx="200" cy="150" rx="140" ry="100" fill="#2a0f10"/>
    <path d="M60 140 Q200 40 340 140 Q200 70 60 140Z" fill="#b86a62"/>
    <path class="zone" data-tz="under" d="M120 92 Q200 56 280 92 Q292 150 262 196 Q200 214 138 196 Q108 150 120 92Z" fill="url(#ug)"/>
    <path d="M138 200 Q200 226 262 200 Q250 238 200 244 Q150 238 138 200Z" fill="#c9857c"/>
    <path d="M200 112 L200 204" stroke="#d98fa0" stroke-width="4" opacity=".55" pointer-events="none"/>
    <g class="zone" data-tz="veins" fill="none" stroke-linecap="round" filter="url(#bl2)">
      ${L.veins==='thin'?`<path d="M180 198 C178 176 182 150 178 104" stroke="${L.veinC||'#8a6a9a'}" stroke-width="${L.veinW||4}" opacity=".7"/>
      <path d="M220 198 C222 176 218 150 222 104" stroke="${L.veinC||'#8a6a9a'}" stroke-width="${L.veinW||4}" opacity=".7"/>`:`<path d="M178 200 C170 180 182 166 172 148 C164 132 176 118 168 100" stroke="#3d2350" stroke-width="11"/>
      <path d="M222 200 C230 180 218 166 228 148 C236 132 224 118 232 100" stroke="#3d2350" stroke-width="11"/>
      <path d="M172 160 q-16 -6 -22 -20 M230 150 q16 -4 24 -18 M176 120 q-12 -2 -18 -12" stroke="#4a2a5c" stroke-width="4"/>
      <path d="M176 198 C168 180 180 166 170 148" stroke="#6b4a80" stroke-width="3" opacity=".6"/>`}
    </g>
    <path d="M60 160 Q200 270 340 160 Q200 236 60 160Z" fill="#b86a62"/>
  </svg>`;
}


function renderTongue(){
  const T=S.tongue, under=T.view==='under'; if(under) T.seenUnder=true;
  $('#lightBody').innerHTML=`<div class="pane">
   <div class="card">
     <div class="row" style="margin-bottom:8px"><button data-tv="up" class="${!under?'on':''}">請他伸舌頭</button><button data-tv="under" class="${under?'on':''}">請他舌尖頂上顎（看舌下）</button></div>
     <div class="view" id="tview">${tongueSVG(under)}<div class="torch"></div></div>
     <p class="tip">移動滑鼠（手機用手指）就是筆燈的光。點舌頭各處看看。</p>
     <div id="tz" class="fb info" style="display:none"></div>
   </div>
   <div class="card"><h3>你看到的舌象</h3>
     ${Object.entries(TQ).map(([k,q])=>`<div style="margin:6px 0"><b>${q.n}</b><div class="row">${q.opts.map(o=>{
        const cls=T.done?(o===q.right?'right':(T.ans[k]===o?'wrong':'')):(T.ans[k]===o?'on':'');
        return `<button class="${cls}" data-tq="${k}" data-v="${o}" ${T.done?'disabled':''} style="font-size:13px">${o}</button>`;}).join('')}</div></div>`).join('')}
     <button id="tOK" ${T.done||Object.keys(T.ans).length<3||!T.seenUnder?'disabled':''}>記進病歷</button>
     ${!T.seenUnder&&!T.done?'<span class="tip">　記得也看舌下</span>':''}
     ${T.done?`<div class="fb ${['se','tai','xia'].every(k=>T.ans[k]===TQ[k].right)?'ok':'no'}">${CASE.tongue.fb}</div>`:''}
     <div class="teach">舌象在螢幕上會受顏色顯示影響，遊戲裡的顏色只是示意。看舌要在自然光或固定色溫的燈下。</div>
   </div></div>`;
  bindTorch($('#tview'));
  if(under) T.seenUnder=true;
  $$('#lightBody [data-tv]').forEach(b=>b.onclick=()=>{T.view=b.dataset.tv; renderTongue();});
  $$('#lightBody [data-tz]').forEach(z=>z.addEventListener('click',()=>{ const o=$('#tz'); o.style.display='block'; o.textContent=TZ[z.dataset.tz]; }));
  $$('#lightBody [data-tq]').forEach(b=>b.onclick=()=>{T.ans[b.dataset.tq]=b.dataset.v; renderTongue();});
  const ok=$('#tOK'); if(ok) ok.onclick=()=>{ T.done=true;
    const right=['se','tai','xia'].every(k=>T.ans[k]===TQ[k].right);
    addRec('望','舌：'+T.ans.se+'，苔'+T.ans.tai+'，舌下'+T.ans.xia, right?CASE.tongue.clue:null);
    renderTongue(); hud(); };
}


const WHEELS=[['rou','肉輪'],['xue','血輪'],['qi','氣輪'],['feng','風輪'],['shui','水輪']];
const pupilR=()=>((CASE.eye.pr||{})[S.eye.side])||[16,9,'.28s']; // 瞳孔半徑、照光後、速度
function eyeSVG(){
  const ves=['M40,118 Q80,112 120,120','M44,140 Q86,136 128,128','M360,120 Q320,112 282,118','M356,138 Q318,140 276,130','M70,100 q20,8 40,6','M330,104 q-22,6 -40,4'];
  const iris=[...Array(36)].map((_,i)=>{const a=i/36*Math.PI*2; return `<line x1="${200+Math.cos(a)*21}" y1="${125+Math.sin(a)*21}" x2="${200+Math.cos(a)*52}" y2="${125+Math.sin(a)*52}"/>`;}).join('');
  return `<svg viewBox="0 0 400 250">
   <defs><clipPath id="ec"><path d="M40,125 Q200,8 360,125 Q200,235 40,125Z"/></clipPath>
    <radialGradient id="ig" cx="200" cy="125" r="56" gradientUnits="userSpaceOnUse"><stop offset=".35" stop-color="#5a3b22"/><stop offset=".8" stop-color="#3b2614"/><stop offset="1" stop-color="#22160b"/></radialGradient></defs>
   <rect class="zone" data-ez="lid" width="400" height="250" fill="#e9cdb5"/>
   <path d="M60,98 Q200,-10 340,98" fill="none" stroke="#a9775d" stroke-width="2" opacity=".6"/>
   <g clip-path="url(#ec)">
     <rect class="zone" data-ez="sclera" width="400" height="250" fill="#f8efe9"/>
     <g fill="none" stroke="#c0392b" stroke-width="1.1" opacity=".5" pointer-events="none">${ves.map(d=>`<path d="${d}"/>`).join('')}</g>
     <circle class="zone" data-ez="iris" cx="200" cy="125" r="56" fill="url(#ig)"/>
     <g stroke="#7b5a3a" stroke-width="1" opacity=".55" pointer-events="none">${iris}</g>
     <circle class="zone" data-ez="pupil" id="pupilC" cx="200" cy="125" r="${pupilR()[0]}" fill="#0d0b0a" style="transition:r ${pupilR()[2]}"/>
     <ellipse id="glareE" cx="184" cy="108" rx="9" ry="6" fill="#fff" opacity=".85" pointer-events="none"/>
     <path d="M40,125 Q200,8 360,125 L360,125 Q200,36 40,125Z" fill="#000" opacity=".12" pointer-events="none"/>
     <ellipse id="shadowN" cx="${S.eye.side==='OD'?168:232}" cy="125" rx="30" ry="50" fill="#000" opacity="0" pointer-events="none"/>
   </g>
   <path class="zone" data-ez="lowerMargin" d="M44,127 Q200,238 356,127" fill="none" stroke="#d99f8e" stroke-width="7" stroke-linecap="round"/>
   <ellipse class="zone" data-ez="canthus" cx="${S.eye.side==='OD'?348:52}" cy="128" rx="13" ry="9" fill="#e7a6a0"/>
   <path d="M40,125 Q200,8 360,125" fill="none" stroke="#2b201a" stroke-width="2.2" pointer-events="none"/>
   ${CASE.eye.draw?`<g pointer-events="none">${CASE.eye.draw(S.eye.side)}</g>`:''}
  </svg>`;
}
/* 翻眼瞼：CASE.eye.lid={side:'OD'|'OS'|'both', low:{f,t,rec,clue}, up:{f,t,rec,clue,stop}}。
   沒有病的那一眼、或沒給圖的，放正常對照圖；stop＝師父攔下，不翻。 */
const LIDN={low:'下眼瞼',up:'上眼瞼'}, LID_OK='結膜淡粉紅，平滑，看得到細細的血管。';
function flipLid(k){
  const E=S.eye, L=CASE.eye.lid, d=L[k], nm=(E.side==='OD'?'右':'左')+LIDN[k], sick=L.side==='both'||L.side===E.side, n={f:'x-norm-'+k,t:'正常的'+LIDN[k]+'（對照）'};
  if(d.stop&&(sick||d.stopBoth)) { S.lidStop=k; return renderEyeKeep(`<b>翻${LIDN[k]}</b>：<span class="warn">${d.stop}</span>`); }
  E['lid_'+k]=true;
  if(!sick||!d.f){ const t=sick&&d.t||'翻開來是正常的：'+LID_OK; addRec('望','翻'+nm+'：'+(sick&&d.rec||'正常')); return renderEyeKeep(`<b>翻${nm}</b>：${t}${photoFigs([n])}`); }
  addRec('望',d.clue?CLUES[d.clue].t:'翻'+nm+'：'+d.rec,d.clue); hud();
  renderEyeKeep(`<b>翻${nm}</b>：${d.t}${photoFigs([{f:d.f,t:'這位病人的'+LIDN[k]},n])}<small>${EXT_NOTE}</small>`);
}
function renderEye(){
  const E=S.eye, enough=E.zones.size>=3&&E.light;
  $('#lightBody').innerHTML=`<div class="pane">
   <div class="card">
     <div class="row" style="margin-bottom:8px"><button data-es="OD" class="${E.side==='OD'?'on':''}">右眼 OD</button><button data-es="OS" class="${E.side==='OS'?'on':''}">左眼 OS</button>
       <button id="obl">從顳側斜照（看前房深度）</button>${CASE.eye.lid?'<button data-lid="low">翻下眼瞼</button><button data-lid="up">翻上眼瞼</button>':''}</div>
     <div class="view" id="eview">${eyeSVG()}<div class="torch"></div></div>
     <p class="tip">移動滑鼠就是筆燈的光。點眼睛各部位；點瞳孔＝把光照進去。</p>
     <div id="ez" class="fb info" style="display:none"></div>
   </div>
   <div class="card"><h3>望目：五輪</h3>
     <p id="eyeCount">已看 ${E.zones.size} 處${E.light?'，做過對光反應':''}${E.oblique?'，看過前房':''}。</p>
     ${enough?`<p><b>外觀看下來，病在哪一輪？</b></p><div class="row">${WHEELS.map(([k,n])=>`<button data-wh="${k}" class="${E.wheel?(k===CASE.eye.right?'right':(E.wheel===k?'wrong':'')):''}" ${E.wheel?'disabled':''}>${n}</button>`).join('')}</div>
       ${E.wheel?`<div class="fb ${E.wheel===CASE.eye.right?'ok':'no'}">${CASE.eye.fb}</div>`:''}`
       :'<p class="tip">至少看三個部位，並做一次對光反應。</p>'}
     <div class="teach">筆燈在中醫診間就能做：看五輪、瞳孔對光反應、斜照估前房深淺。細的病變（角膜、水晶體、眼底）還是要靠裂隙燈與眼底檢查。</div>
   </div></div>`;
  const v=$('#eview'); bindTorch(v);
  $$('#lightBody [data-es]').forEach(b=>b.onclick=()=>{E.side=b.dataset.es; renderEye();});
  $$('#lightBody [data-ez]').forEach(z=>z.addEventListener('click',()=>{
    const k=z.dataset.ez, d=EZ[k], o=$('#ez'); E.zones.add(k);
    let t=`<b>${d.n}</b>（${d.w}）：${d.t}`;
    if(k==='pupil'){ E.light=true; v.classList.add('lit'); const p=$('#pupilC'); const pr=pupilR(); p.style.r=pr[1]+'px'; setTimeout(()=>{p.style.r=pr[0]+'px'; v.classList.remove('lit');},1600);
      t=`<b>瞳孔（瞳神）</b>（水輪・屬腎）：${CASE.eye.pupil}`;
      addRec('望',CASE.eye.pupilRec); }
    if(d.draft) t+='<span class="draft aid">（AI草稿）</span>';
    o.style.display='block'; o.innerHTML=t;
    const n=$('#eyeCount'); if(n) n.textContent=`已看 ${E.zones.size} 處${E.light?'，做過對光反應':''}${E.oblique?'，看過前房':''}。`;
    if(E.zones.size>=3&&E.light&&!$('[data-wh]')) setTimeout(()=>renderEyeKeep(t),k==='pupil'?1700:0);
  }));
  $$('#lightBody [data-lid]').forEach(b=>b.onclick=()=>flipLid(b.dataset.lid));
  $('#obl').onclick=()=>{ E.oblique=true; const o=$('#ez'); o.style.display='block';
    v.style.setProperty('--x',E.side==='OD'?'88%':'12%'); v.style.setProperty('--y','50%');
    o.innerHTML='<b>斜照法</b>：'+CASE.eye.oblique+'<div class="teach">如果鼻側有一大半在陰影裡，前房偏淺，隅角可能窄，要想到隅角閉鎖的風險，請眼科做隅角檢查。</div><span class="draft aid">（AI草稿）</span>';
    addRec('望',CASE.eye.obliqueRec,null,true); };
  $$('#lightBody [data-wh]').forEach(b=>b.onclick=()=>{E.wheel=b.dataset.wh; renderEye(); hud();});
}
function renderEyeKeep(html){ renderEye(); const o=$('#ez'); o.style.display='block'; o.innerHTML=html; if(html.includes('<img')) setTimeout(()=>o.scrollIntoView({block:'nearest'}),60); }

/* =================== 門診系統 =================== */
function openHIS(){ if($('#hisMini').classList.contains('off')) return; $('#ovlHIS').classList.add('show'); $('#monFscr').classList.remove('glow'); renderHIS(); }
$('#monF').onclick=openHIS;
$$('[data-his]').forEach(b=>b.onclick=()=>{ S.hisTab=b.dataset.his; renderHIS(); });
function hisHead(){ return `<div class="hd"><span>${CASE.hisHead}</span><span>${S.visit===2?'回診（第 2 次）':'初診'}</span></div>`; }
function renderHIS(){
  $$('[data-his]').forEach(z=>z.classList.toggle('on',z.dataset.his===S.hisTab));
  $$('[data-his]').forEach(z=>z.hidden=S.visit===2?!['rv','rx'].includes(z.dataset.his):z.dataset.his==='rv');
  const f={rec:hisRec,sz:hisSZ,bj:hisBJ,dx:hisDX,rx:hisRX,rv:typeof hisRV==='function'?hisRV:hisRec}[S.hisTab];
  $('#hisFull').innerHTML=hisHead()+f(); bindHIS();
}
function hisRec(){ return CASE.hisRec; }
function hisSZ(){
  const cats=['望','聞','問','切','報告'];
  return `<div class="grid">${cats.map(c=>{ const r=S.rec.filter(x=>x.cat===c);
    return `<div><h4>${c}</h4>${r.length?'<ul class="rec">'+r.map(x=>`<li>${x.text}${x.draft?' <span class="tag d aid">AI草稿</span>':''}</li>`).join('')+'</ul>':'<span class="blank">還沒有紀錄</span>'}</div>`;}).join('')}
   <div><h4>說明</h4>你問到、看到、摸到的，系統自動記在這裡。下一步到「病機板」，把線索歸進四要素。</div></div>`;
}

function hisDX(){
  return `<div class="grid"><div>${Object.entries(DXO).map(([k,d])=>`<label><b>${d.n}</b><br><select data-dx="${k}"><option value="">（請選擇）</option>${d.o.map(o=>`<option ${S.dx[k]===o?'selected':''}>${o}</option>`).join('')}</select></label>`).join('')}</div>
    <div><h4>四診摘要</h4><ul class="rec">${S.rec.slice(-12).map(x=>`<li><span class="tag">${x.cat}</span>${x.text}</li>`).join('')||'<span class="blank">還沒有紀錄</span>'}</ul>
    ${bjSummary()}<p>選好後到「處方」。對錯在回診與講評時揭曉。</p></div></div>`;
}

/* =================== 病機板：把線索歸進四要素 =================== */
// 卡片的正確欄位取自病例庫「線索」分頁的「四要素」欄（Claude 補的歸類，待佑彥看）。
// 各欄結論的答案取自證型分頁 K11-2-1 右側四要素（起草，待審）。

const BJK=Object.keys(BJ);
function bjVal(c){ const v=S.bj[BJ[c].ck]; return Array.isArray(v)?v:(v?[v]:[]); }
function bjDone(){ return BJK.every(c=>bjVal(c).length); }
function bjCard(k){ const c=CLUES[k], at=S.bj.place[k], easy=$('#easy').checked;
  const mark=at&&easy?(at===c.F?' good':' bad'):'';
  return `<button class="card${S.bj.sel===k?' sel':''}${mark}" draggable="true" data-card="${k}">${c.t}${c.L&&at==='yin'?`<span class="L ${c.L}">${LNAME[c.L]}</span>`:''}</button>`; }
function hisBJ(){
  const found=Object.keys(CLUES).filter(k=>S.clues.has(k));
  const pool=found.filter(k=>!S.bj.place[k]);
  return `<div class="bj">
    <div class="intro">把找到的線索卡分進四個要素：先點卡片，再點欄位（電腦上也可以直接拖）。點已放好的卡片可以拿回來。每一欄最後下一個結論。${$('#easy').checked?'<b>入門提示：</b>放錯的卡片會變紅。':''}</div>
    <div class="pool" data-zone="pool">${pool.map(bjCard).join('')||`<span class="blank">${found.length?'線索都分好了。':'還沒有線索：先問診、把脈、看舌、望神。'}</span>`}</div>
    <div class="cols">${BJK.map(c=>{ const b=BJ[c], v=bjVal(c);
      return `<div class="col ${c}" data-col="${c}"><h5>${b.n}</h5><div class="d">${b.d}</div>
        <div class="zone">${found.filter(k=>S.bj.place[k]===c).map(bjCard).join('')}</div>
        <div class="concl"><b>${b.ct}</b><div class="chips">${b.o.map(o=>`<button data-bjo="${c}" data-v="${o}" class="${v.includes(o)?'on':''}">${o}</button>`).join('')}</div></div></div>`; }).join('')}</div>
    <p class="tip" style="margin-top:8px"><span class="aid">卡片的歸類與各欄答案是 AI 草稿，待佑彥審。</span>找到 ${found.length}／${Object.keys(CLUES).length} 條線索。</p></div>`;
}
function bindBJ(){
  const root=$('#hisFull .bj'); if(!root) return;
  const put=(k,c)=>{ if(c==='pool') delete S.bj.place[k]; else S.bj.place[k]=c; S.bj.sel=null; renderHIS(); hud(); };
  $$('#hisFull [data-card]').forEach(b=>{
    b.onclick=e=>{ e.stopPropagation(); const k=b.dataset.card;
      if(S.bj.place[k]){ put(k,'pool'); return; }
      S.bj.sel=S.bj.sel===k?null:k; renderHIS(); };
    b.ondragstart=e=>{ e.dataTransfer.setData('text/plain',b.dataset.card); };
  });
  $$('#hisFull [data-col],#hisFull [data-zone=pool]').forEach(z=>{
    const c=z.dataset.col||'pool';
    z.onclick=e=>{ if(e.target.closest('[data-bjo]')) return; if(S.bj.sel&&c!=='pool') put(S.bj.sel,c); };
    z.ondragover=e=>{ e.preventDefault(); z.classList.add('drop'); };
    z.ondragleave=()=>z.classList.remove('drop');
    z.ondrop=e=>{ e.preventDefault(); z.classList.remove('drop'); const k=e.dataTransfer.getData('text/plain'); if(CLUES[k]) put(k,c); };
  });
  $$('#hisFull [data-bjo]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); const c=b.dataset.bjo, d=BJ[c], v=b.dataset.v;
    if(d.one) S.bj[d.ck]=S.bj[d.ck]===v?'':v;
    else { const a=S.bj[d.ck]; const i=a.indexOf(v); i<0?a.push(v):a.splice(i,1); }
    renderHIS(); hud(); });
}
function bjSummary(){
  return `<div class="bjsum"><b>病機板</b>　${BJK.map(c=>`${BJ[c].n}：${bjVal(c).join('、')||'<span class="blank">未填</span>'}`).join('　｜　')}</div>`;
}
function bjScore(){
  const placed=Object.keys(S.bj.place), right=placed.filter(k=>S.bj.place[k]===CLUES[k].F);
  const concl={};
  BJK.forEach(c=>{ const r=BJ[c].r, v=bjVal(c), hit=v.filter(x=>r.includes(x)).length, wrong=v.length-hit;
    concl[c]=Math.max(0,(hit-wrong*.5)/r.length); });
  const pts=right.length*1.5+Object.values(concl).reduce((a,b)=>a+b,0)*4;
  return {placed,right,concl,pts};
}

function bjReview(B){
  const wrongCards=B.placed.filter(k=>S.bj.place[k]!==CLUES[k].F);
  return `<div class="sec"><h3>二之二、病機板：卡片放對 ${B.right.length}／${B.placed.length}</h3>
    ${wrongCards.length?'<ul>'+wrongCards.map(k=>`<li class="no-t">「${CLUES[k].t}」你放在${BJ[S.bj.place[k]].n}，應歸${BJ[CLUES[k].F].n}</li>`).join('')+'</ul>':''}
    <ul>${BJK.map(c=>{ const v=bjVal(c), ok=B.concl[c]>=.99;
      return `<li class="${ok?'ok-t':B.concl[c]>0?'':'no-t'}">${BJ[c].n}：你填「${v.join('、')||'（空）'}」${ok?' ✓':'，參考答案「'+BJ[c].r.join('、')+'」'}</li>`; }).join('')}</ul>
    ${BJK.filter(c=>B.concl[c]<.99).map(c=>`<p>師父（${BJ[c].n}）：${BJTALK[c]}</p>`).join('')}
    <p class="tip aid">（四要素歸類與師父的話是 AI 草稿，待審）</p></div>`;
}
/* ---- 藥櫃：科學中藥（複方、單方），數值為 AI 草稿 ---- */
// e：每「標準日量」提供的作用強度。heat：寒熱（-2 寒 … +2 熱）。gui：歸經。
const DRUGS=[
  {k:'xys',n:'逍遙散',f:1,std:6,cat:'複方',xw:'平',heat:0,gui:['肝','脾'],e:{疏肝:3,行氣:1,養血:1.5,健脾:1.5,升提:.3},z:'柴胡、當歸、白芍、白朮、茯苓、甘草、薄荷、煨薑'},
  {k:'dzxys',n:'加味逍遙散',f:1,std:6,cat:'複方',xw:'偏涼',heat:-.6,gui:['肝','脾'],e:{疏肝:3,行氣:1,清熱:1.5,養血:1,健脾:1,升提:.3},z:'逍遙散加牡丹皮、梔子（又名丹梔逍遙散）'},
  {k:'xfzy',n:'血府逐瘀湯',f:1,std:6,cat:'複方',xw:'平',heat:0,gui:['肝','心'],e:{活血:3,行氣:2,疏肝:1},z:'桃仁、紅花、當歸、生地黃、川芎、赤芍、牛膝、桔梗、柴胡、枳殼、甘草'},
  {k:'qjdh',n:'杞菊地黃丸',f:1,std:6,cat:'複方',xw:'平偏涼',heat:-.3,gui:['肝','腎'],e:{滋陰:3,明目:1.5,滋膩:2},z:'熟地黃、山茱萸、山藥、澤瀉、牡丹皮、茯苓、枸杞子、菊花'},
  {k:'wd',n:'溫膽湯',f:1,std:5,cat:'複方',xw:'偏涼',heat:-.3,gui:['膽','胃'],e:{化痰:2.5,和胃:1.5,行氣:1,安神:.5},z:'半夏、竹茹、枳實、陳皮、茯苓、甘草、生薑、大棗'},
  {k:'wl',n:'五苓散',f:1,std:4,cat:'複方',xw:'偏溫',heat:.5,gui:['膀胱','脾'],e:{利水:3,健脾:.5},z:'澤瀉、豬苓、茯苓、白朮、桂枝'},
  {k:'bzyq',n:'補中益氣湯',f:1,std:6,cat:'複方',xw:'溫',heat:1.2,gui:['脾','肺'],e:{補氣:3,升提:3,健脾:1},z:'黃耆、人參、白朮、當歸、陳皮、升麻、柴胡、甘草'},
  {k:'ldxg',n:'龍膽瀉肝湯',f:1,std:5,cat:'複方',xw:'寒',heat:-1.8,gui:['肝','膽'],e:{清熱:3.5,利水:1},z:'龍膽草、黃芩、梔子、澤瀉、木通、車前子、當歸、生地黃、柴胡、甘草'},
  {k:'xiangfu',n:'香附',std:1.2,cat:'疏肝理氣',xw:'辛微苦微甘，平',heat:0,gui:['肝','脾','三焦'],e:{疏肝:2,行氣:1.5}},
  {k:'chaihu',n:'柴胡',std:1,cat:'疏肝理氣',xw:'苦辛，微寒',heat:-.6,gui:['肝','膽'],e:{疏肝:2,升提:.7}},
  {k:'yujin',n:'鬱金',std:1,cat:'疏肝理氣',xw:'辛苦，寒',heat:-1,gui:['肝','心','肺'],e:{疏肝:1,活血:1,清熱:.5}},
  {k:'hehuan',n:'合歡皮',std:1.2,cat:'安神',xw:'甘，平',heat:0,gui:['心','肝','肺'],e:{安神:1.5,疏肝:1}},
  {k:'zaoren',n:'酸棗仁',std:1.2,cat:'安神',xw:'甘酸，平',heat:0,gui:['肝','膽','心'],e:{安神:2,養血:.5}},
  {k:'danshen',n:'丹參',std:1.5,cat:'活血',xw:'苦，微寒',heat:-.6,gui:['心','肝'],e:{活血:2.5}},
  {k:'chishao',n:'赤芍',std:1.2,cat:'活血',xw:'苦，微寒',heat:-.6,gui:['肝'],e:{活血:1.5,清熱:1}},
  {k:'chuanxiong',n:'川芎',std:1,cat:'活血',xw:'辛，溫',heat:1,gui:['肝','膽','心包'],e:{活血:1.5,行氣:1,升提:.3}},
  {k:'sanqi',n:'三七',std:.6,cat:'活血',xw:'甘微苦，溫',heat:.6,gui:['肝','胃'],e:{活血:2}},
  {k:'cheqian',n:'車前子',std:1.5,cat:'利水',xw:'甘，寒',heat:-1,gui:['肝','腎','肺','小腸'],e:{利水:2,明目:1}},
  {k:'zexie',n:'澤瀉',std:1.2,cat:'利水',xw:'甘淡，寒',heat:-1,gui:['腎','膀胱'],e:{利水:2}},
  {k:'fuling',n:'茯苓',std:1.5,cat:'利水',xw:'甘淡，平',heat:0,gui:['心','肺','脾','腎'],e:{利水:1.5,健脾:1,安神:.5}},
  {k:'xiakucao',n:'夏枯草',std:1.2,cat:'清熱',xw:'辛苦，寒',heat:-1.2,gui:['肝','膽'],e:{清熱:2,明目:.5}},
  {k:'longdan',n:'龍膽草',std:.8,cat:'清熱',xw:'苦，寒',heat:-1.8,gui:['肝','膽'],e:{清熱:2.5}},
  {k:'juhua',n:'菊花',std:1,cat:'平肝明目',xw:'甘苦，微寒',heat:-.6,gui:['肺','肝'],e:{明目:1.5,清熱:.5,平肝:.5}},
  {k:'jueming',n:'決明子',std:1.2,cat:'平肝明目',xw:'甘苦鹹，微寒',heat:-.6,gui:['肝','大腸'],e:{明目:1.5,清熱:.5}},
  {k:'shijueming',n:'石決明',std:1.5,cat:'平肝明目',xw:'鹹，寒',heat:-1,gui:['肝'],e:{平肝:2.5,明目:1}},
  {k:'gegen',n:'葛根',std:1.2,cat:'解肌',xw:'甘辛，涼',heat:-.6,gui:['脾','胃'],e:{通頸:2,升提:.8}},
  {k:'huangqi',n:'黃耆',std:1.5,cat:'補益',xw:'甘，微溫',heat:.8,gui:['脾','肺'],e:{補氣:2.5,升提:2}},
  {k:'gouqi',n:'枸杞子',std:1.2,cat:'補益',xw:'甘，平',heat:0,gui:['肝','腎'],e:{滋陰:1.5,明目:1.5,滋膩:.5}},
  {k:'shudi',n:'熟地黃',std:1.5,cat:'補益',xw:'甘，微溫',heat:.6,gui:['肝','腎'],e:{滋陰:2,養血:1.5,滋膩:2}}
];

const NEED1=NEED;

// ---- 加入藥櫃的單味藥（作用分數 AI 草稿）----
DRUGS.push(
  {k:'muzei',n:'木賊',std:1,cat:'平肝明目',xw:'甘苦，平',heat:0,gui:['肺','肝'],e:{明目:1.5,清熱:.5}},
  {k:'chantui',n:'蟬蛻',std:1,cat:'平肝明目',xw:'甘，寒',heat:-1,gui:['肺','肝'],e:{明目:1,清熱:.5}},
  {k:'mimeng',n:'密蒙花',std:1,cat:'平肝明目',xw:'甘，微寒',heat:-.6,gui:['肝'],e:{明目:2,清熱:.5}},
  {k:'sangye',n:'桑葉',std:1,cat:'平肝明目',xw:'甘苦，寒',heat:-1,gui:['肺','肝'],e:{清熱:1,明目:1,平肝:.5}},
  {k:'tianma',n:'天麻',std:1.2,cat:'平肝明目',xw:'甘，平',heat:0,gui:['肝'],e:{平肝:2}},
  {k:'gouteng',n:'鉤藤',std:1.2,cat:'平肝明目',xw:'甘，涼',heat:-.6,gui:['肝','心包'],e:{平肝:2,清熱:.5}},
  {k:'chuanlian',n:'川楝子',std:1,cat:'疏肝理氣',xw:'苦，寒',heat:-1,gui:['肝','胃','小腸','膀胱'],e:{疏肝:1.5,行氣:1,清熱:1}},
  {k:'chenpi',n:'陳皮',std:1,cat:'疏肝理氣',xw:'辛苦，溫',heat:.8,gui:['脾','肺'],e:{行氣:1.5,和胃:1,化痰:1}},
  {k:'chongwei',n:'茺蔚子',std:1.2,cat:'活血',xw:'辛苦，微寒',heat:-.6,gui:['心包','肝'],e:{活血:1.5,明目:1,利水:.5}},
  {k:'yimu',n:'益母草',std:1.5,cat:'活血',xw:'苦辛，微寒',heat:-.6,gui:['肝','心包','膀胱'],e:{活血:1.5,利水:1.5}},
  {k:'danpi',n:'牡丹皮',std:1,cat:'清熱',xw:'苦辛，微寒',heat:-.6,gui:['心','肝','腎'],e:{清熱:1.5,活血:1}},
  {k:'zhizi',n:'梔子',std:1,cat:'清熱',xw:'苦，寒',heat:-1.5,gui:['心','肺','三焦'],e:{清熱:2}},
  {k:'changpu',n:'石菖蒲',std:1,cat:'化痰',xw:'辛苦，溫',heat:1,gui:['心','胃'],e:{化痰:1.5,安神:1,行氣:.5}},
  {k:'baishao',n:'白芍',std:1.2,cat:'補益',xw:'苦酸，微寒',heat:-.6,gui:['肝','脾'],e:{養血:1.5,平肝:1,滋陰:.5}},
  {k:'danggui',n:'當歸',std:1.2,cat:'補益',xw:'甘辛，溫',heat:1,gui:['肝','心','脾'],e:{養血:2,活血:1}}
);
// ---- 注音字首：每個字取注音的第一個符號（藥材讀音照藥典習慣，例：參 ㄕㄣ、芎 ㄒㄩㄥ、瀉 ㄒㄧㄝˋ）----
const ZY={xys:'ㄒㄧㄙ',dzxys:['ㄐㄨㄒㄧㄙ','ㄉㄓㄒㄧㄙ'],xfzy:'ㄒㄈㄓㄩㄊ',qjdh:'ㄑㄐㄉㄏㄨ',wd:'ㄨㄉㄊ',wl:'ㄨㄌㄙ',bzyq:'ㄅㄓㄧㄑㄊ',ldxg:'ㄌㄉㄒㄍㄊ',
  xiangfu:'ㄒㄈ',chaihu:'ㄔㄏ',yujin:'ㄩㄐ',hehuan:'ㄏㄏㄆ',zaoren:'ㄙㄗㄖ',danshen:'ㄉㄕ',chishao:'ㄔㄕ',chuanxiong:'ㄔㄒ',sanqi:'ㄙㄑ',
  cheqian:'ㄔㄑㄗ',zexie:'ㄗㄒ',fuling:'ㄈㄌ',xiakucao:'ㄒㄎㄘ',longdan:'ㄌㄉㄘ',juhua:'ㄐㄏ',jueming:'ㄐㄇㄗ',shijueming:'ㄕㄐㄇ',gegen:'ㄍㄍ',
  huangqi:'ㄏㄑ',gouqi:'ㄍㄑㄗ',shudi:'ㄕㄉㄏ',muzei:'ㄇㄗ',chantui:'ㄔㄊ',mimeng:'ㄇㄇㄏ',sangye:'ㄙㄧ',tianma:'ㄊㄇ',gouteng:'ㄍㄊ',
  chuanlian:'ㄔㄌㄗ',chenpi:'ㄔㄆ',chongwei:'ㄔㄨㄗ',yimu:'ㄧㄇㄘ',danpi:'ㄇㄉㄆ',zhizi:'ㄓㄗ',changpu:'ㄕㄔㄆ',baishao:'ㄅㄕ',danggui:'ㄉㄍ'};
// ---- 2026-12-21 擴充：臨床常用方劑與單味藥（作用分數、性味寒熱都是 AI 草稿，待佑彥審）----
// 分類重整：複方也掛在功能分類下，點分類時複方排上面、單味藥接著。
const RECAT={xys:'疏肝理氣',dzxys:'疏肝理氣',xfzy:'活血',qjdh:'滋陰補腎',wd:'化痰',wl:'利水',bzyq:'補氣',ldxg:'清熱',
  huangqi:'補氣',gouqi:'滋陰補腎',shudi:'養血',baishao:'養血',danggui:'養血',gegen:'解表'};
DRUGS.forEach(d=>{ if(RECAT[d.k]) d.cat=RECAT[d.k]; });
const F_=(k,n,std,cat,xw,heat,gui,e,z)=>({k,n,f:1,std,cat,xw,heat,gui,e,z});
const D_=(k,n,std,cat,xw,heat,gui,e)=>({k,n,std,cat,xw,heat,gui,e});
DRUGS.push(
  // 疏肝理氣
  F_('cfsg','柴胡疏肝散',6,'疏肝理氣','平',0,['肝','膽'],{疏肝:3,行氣:2,活血:.8,升提:.3},'柴胡、陳皮、川芎、香附、枳殼、芍藥、甘草'),
  F_('sns','四逆散',5,'疏肝理氣','平',-.2,['肝','脾'],{疏肝:2.5,行氣:1.5,養血:.5},'柴胡、枳實、芍藥、甘草'),
  F_('xch','小柴胡湯',6,'疏肝理氣','平',-.2,['肝','膽'],{疏肝:2,和胃:1.5,清熱:1,補氣:.5,升提:.3},'柴胡、黃芩、半夏、人參、甘草、生薑、大棗'),
  F_('dch','大柴胡湯',6,'疏肝理氣','偏涼',-.8,['肝','膽','胃'],{疏肝:2,清熱:2,行氣:1.5},'柴胡、黃芩、芍藥、半夏、枳實、大黃、生薑、大棗'),
  F_('yjw','越鞠丸',5,'疏肝理氣','平',0,['肝','脾'],{行氣:2,疏肝:1.5,活血:.8,化痰:.8,清熱:.5},'香附、川芎、蒼朮、梔子、神麴'),
  F_('bxhp','半夏厚朴湯',5,'疏肝理氣','偏溫',.5,['肺','胃'],{行氣:2,化痰:2,和胃:1},'半夏、厚朴、茯苓、生薑、紫蘇葉'),
  F_('ygs','抑肝散',5,'疏肝理氣','平',0,['肝'],{平肝:2,疏肝:1,養血:1,安神:1.5,健脾:.5},'柴胡、當歸、川芎、白朮、茯苓、鉤藤、甘草'),
  F_('chlg','柴胡加龍骨牡蠣湯',6,'疏肝理氣','平',0,['肝','膽','心'],{疏肝:2,安神:2.5,平肝:1.5,清熱:.5},'柴胡、黃芩、半夏、人參、桂枝、茯苓、龍骨、牡蠣、大黃、生薑、大棗'),
  // 活血
  F_('thsw','桃紅四物湯',6,'活血','平',0,['肝','心'],{活血:2.5,養血:2,滋膩:.8},'桃仁、紅花、當歸、川芎、白芍、熟地黃'),
  F_('tqhx','通竅活血湯',5,'活血','偏溫',.5,['肝','心'],{活血:3,行氣:.8},'赤芍、川芎、桃仁、紅花、老蔥、生薑、大棗、麝香'),
  F_('byhw','補陽還五湯',6,'活血','偏溫',.6,['肝','脾'],{補氣:3,活血:2,升提:1.5},'黃耆（重用）、當歸尾、赤芍、地龍、川芎、紅花、桃仁'),
  // 利水
  F_('zlt','豬苓湯',5,'利水','偏涼',-.5,['腎','膀胱'],{利水:2.5,滋陰:.8,清熱:.5},'豬苓、茯苓、澤瀉、阿膠、滑石'),
  F_('zwt','真武湯',5,'利水','溫',1.5,['腎','脾'],{利水:2,溫陽:2.5},'附子、茯苓、白朮、白芍、生薑'),
  F_('lgzg','苓桂朮甘湯',5,'利水','偏溫',.6,['脾','心'],{利水:2,化痰:1,健脾:1,溫陽:1},'茯苓、桂枝、白朮、甘草'),
  // 清熱
  F_('hljd','黃連解毒湯',4,'清熱','寒',-2,['心','肝','胃'],{清熱:3.5},'黃連、黃芩、黃柏、梔子'),
  F_('xzcl','新製柴連湯',5,'清熱','寒',-1.2,['肝','肺'],{清熱:2.5,解表:1.5,明目:1,疏肝:.5},'柴胡、黃連、黃芩、赤芍、蔓荊子、梔子、龍膽草、木通、荊芥、防風、甘草'),
  F_('gly','甘露飲',5,'清熱','涼',-.6,['胃','腎'],{滋陰:2,清熱:1.5,滋膩:.8},'生地黃、熟地黃、天門冬、麥門冬、石斛、黃芩、茵陳、枳殼、枇杷葉、甘草'),
  // 平肝明目
  F_('tmgt','天麻鉤藤飲',6,'平肝明目','偏涼',-.5,['肝'],{平肝:3,清熱:1,安神:1,活血:.5},'天麻、鉤藤、石決明、梔子、黃芩、川牛膝、杜仲、益母草、桑寄生、夜交藤、茯神'),
  F_('zgxf','鎮肝熄風湯',6,'平肝明目','偏涼',-.6,['肝','腎'],{平肝:3.5,滋陰:1.5},'懷牛膝、代赭石、龍骨、牡蠣、龜板、白芍、玄參、天門冬、川楝子、麥芽、茵陳、甘草'),
  // 化痰
  F_('ect','二陳湯',5,'化痰','偏溫',.4,['脾','肺'],{化痰:2.5,和胃:1,行氣:.8},'半夏、陳皮、茯苓、甘草（加生薑、烏梅）'),
  F_('bxbz','半夏白朮天麻湯',6,'化痰','偏溫',.3,['脾','胃','肝'],{化痰:2.5,平肝:1.5,健脾:1},'半夏、白朮、天麻、陳皮、茯苓、甘草、生薑、大棗'),
  F_('pws','平胃散',5,'化痰','溫',.8,['脾','胃'],{化痰:1.5,和胃:2,行氣:1},'蒼朮、厚朴、陳皮、甘草'),
  // 安神
  F_('szrt','酸棗仁湯',5,'安神','平',0,['肝','心'],{安神:3,養血:1,清熱:.5},'酸棗仁、知母、茯苓、川芎、甘草'),
  F_('twbx','天王補心丹',6,'安神','偏涼',-.4,['心','腎'],{安神:2.5,滋陰:2,養血:1,滋膩:1},'生地黃、玄參、天門冬、麥門冬、丹參、當歸、人參、茯苓、柏子仁、酸棗仁、遠志、五味子、桔梗'),
  F_('gmdz','甘麥大棗湯',5,'安神','平',0,['心','脾'],{安神:2,養血:.5,健脾:.5},'甘草、小麥、大棗'),
  // 解表
  F_('ggt','葛根湯',5,'解表','溫',.8,['膀胱','胃'],{解表:2.5,通頸:2.5,升提:1},'葛根、麻黃、桂枝、芍藥、甘草、生薑、大棗'),
  F_('cxct','川芎茶調散',5,'解表','偏溫',.4,['肝','膽'],{解表:2.5,活血:1,通頸:.8,升提:.8},'川芎、荊芥、白芷、羌活、細辛、防風、薄荷、甘草、清茶'),
  F_('yqs','銀翹散',5,'解表','涼',-.8,['肺'],{解表:2,清熱:2},'金銀花、連翹、桔梗、薄荷、竹葉、甘草、荊芥、淡豆豉、牛蒡子、蘆根'),
  F_('sjy','桑菊飲',5,'解表','涼',-.6,['肺','肝'],{解表:1.5,清熱:1.5,明目:1},'桑葉、菊花、杏仁、連翹、薄荷、桔梗、甘草、蘆根'),
  F_('ffts','防風通聖散',5,'解表','寒',-.8,['肺','胃','大腸'],{解表:2,清熱:2,利水:.5},'防風、荊芥、連翹、麻黃、薄荷、川芎、當歸、白芍、白朮、梔子、大黃、芒硝、石膏、黃芩、桔梗、甘草、滑石'),
  // 補氣
  F_('sjzt','四君子湯',5,'補氣','溫',.5,['脾','胃'],{補氣:2.5,健脾:2},'人參、白朮、茯苓、甘草'),
  F_('ljzt','六君子湯',5,'補氣','溫',.5,['脾','胃'],{補氣:2,健脾:2,化痰:1.5},'人參、白朮、茯苓、甘草、陳皮、半夏'),
  F_('xslj','香砂六君子湯',5,'補氣','溫',.6,['脾','胃'],{補氣:2,健脾:2,化痰:1.2,行氣:1,和胃:1},'六君子湯加木香、砂仁'),
  F_('slbz','參苓白朮散',6,'補氣','平',.3,['脾','胃','肺'],{補氣:2,健脾:2.5,利水:1},'人參、白朮、茯苓、甘草、山藥、白扁豆、蓮子、薏苡仁、砂仁、桔梗'),
  F_('sms','生脈散',4,'補氣','平',0,['心','肺'],{補氣:2,滋陰:1.5},'人參、麥門冬、五味子'),
  // 養血
  F_('swt','四物湯',6,'養血','平',.2,['肝','心'],{養血:3,活血:.8,滋膩:1.2},'當歸、川芎、白芍、熟地黃'),
  F_('sygc','芍藥甘草湯',4,'養血','平',-.1,['肝','脾'],{養血:1.5,舒筋:2.5},'白芍、甘草'),
  F_('bzt','八珍湯',6,'養血','溫',.6,['脾','肝'],{補氣:2,養血:2.5,健脾:1,滋膩:1},'四君子湯合四物湯'),
  F_('gpt','歸脾湯',6,'養血','溫',.8,['心','脾'],{補氣:2,養血:2,安神:2,健脾:1.5,升提:.3},'黃耆、人參、白朮、茯神、酸棗仁、龍眼肉、木香、當歸、遠志、甘草、生薑、大棗'),
  // 滋陰補腎
  F_('lwdh','六味地黃丸',6,'滋陰補腎','平',-.2,['肝','腎','脾'],{滋陰:3,滋膩:2},'熟地黃、山茱萸、山藥、澤瀉、牡丹皮、茯苓'),
  F_('zbdh','知柏地黃丸',6,'滋陰補腎','偏涼',-.8,['肝','腎'],{滋陰:3,清熱:1.5,滋膩:2},'六味地黃丸加知母、黃柏'),
  F_('mmdh','明目地黃丸',6,'滋陰補腎','平',-.2,['肝','腎'],{滋陰:2.5,明目:2,養血:.8,滋膩:1.5},'熟地黃、山茱萸、山藥、澤瀉、牡丹皮、茯苓、枸杞子、菊花、當歸、白芍、蒺藜、石決明'),
  F_('shyg','石斛夜光丸',6,'滋陰補腎','平偏涼',-.3,['肝','腎'],{滋陰:2.5,明目:2,平肝:1,清熱:.8,滋膩:1.5},'石斛、天門冬、麥門冬、生地黃、熟地黃、人參、茯苓、菟絲子、枸杞子、菊花、決明子、青葙子、牛膝、五味子、蒺藜、川芎、防風、黃連、羚羊角等'),
  F_('zjw','駐景丸',6,'滋陰補腎','平',.2,['肝','腎'],{滋陰:2,溫陽:1,明目:1.5,滋膩:1},'菟絲子、熟地黃、車前子（局方）'),
  F_('jgsq','金匱腎氣丸',6,'滋陰補腎','溫',1.2,['腎'],{溫陽:2.5,滋陰:1.5,利水:.8,滋膩:1.5},'六味地黃丸加桂枝、附子'),
  F_('zgw','左歸丸',6,'滋陰補腎','平',0,['肝','腎'],{滋陰:3,養血:1,滋膩:2.5},'熟地黃、山藥、山茱萸、枸杞子、菟絲子、鹿角膠、龜板膠、川牛膝'),
  F_('ygw','右歸丸',6,'滋陰補腎','溫',1.5,['腎'],{溫陽:3,滋陰:1,滋膩:2},'熟地黃、山藥、山茱萸、枸杞子、菟絲子、鹿角膠、杜仲、當歸、肉桂、附子'),
  // ---- 單味藥 ----
  D_('zhike','枳殼',1,'疏肝理氣','苦辛酸，微寒',-.4,['脾','胃'],{行氣:2}),
  D_('zhishi','枳實',1,'疏肝理氣','苦辛酸，微寒',-.4,['脾','胃'],{行氣:2.5}),
  D_('qingpi','青皮',1,'疏肝理氣','苦辛，溫',.8,['肝','膽','胃'],{疏肝:1.5,行氣:1.5}),
  D_('foshou','佛手',1,'疏肝理氣','辛苦酸，溫',.6,['肝','脾','肺'],{疏肝:1.2,行氣:1,和胃:.5}),
  D_('meigui','玫瑰花',1,'疏肝理氣','甘微苦，溫',.6,['肝','脾'],{疏肝:1.2,活血:.5}),
  D_('bohe','薄荷',.8,'解表','辛，涼',-.6,['肺','肝'],{解表:1.5,疏肝:.5,清熱:.5}),
  D_('fangfeng','防風',1,'解表','辛甘，微溫',.5,['膀胱','肝','脾'],{解表:1.5}),
  D_('baizhi','白芷',1,'解表','辛，溫',1,['胃','大腸','肺'],{解表:1.5,升提:.3}),
  D_('manjing','蔓荊子',1,'解表','辛苦，微寒',-.5,['膀胱','肝','胃'],{解表:1,明目:1,清熱:.5}),
  D_('guizhi','桂枝',1,'解表','辛甘，溫',1.2,['心','肺','膀胱'],{解表:1,溫陽:1.5}),
  D_('shengma','升麻',.8,'解表','辛微甘，微寒',-.4,['肺','脾','胃','大腸'],{升提:2,清熱:.5}),
  D_('taoren','桃仁',1,'活血','苦甘，平',0,['心','肝','大腸'],{活血:2}),
  D_('honghua','紅花',1,'活血','辛，溫',.8,['心','肝'],{活血:2}),
  D_('niuxi','牛膝',1.2,'活血','苦甘酸，平',0,['肝','腎'],{活血:1.5,平肝:.5}),
  D_('dilong','地龍',1,'活血','鹹，寒',-1,['肝','脾','膀胱'],{活血:1.5,平肝:1,利水:.5}),
  D_('puhuang','蒲黃',1,'活血','甘，平',0,['肝','心包'],{止血:1,活血:.8}),
  D_('zelan','澤蘭',1,'活血','苦辛，微溫',.4,['肝','脾'],{活血:1.5,利水:1}),
  D_('zhuling','豬苓',1.2,'利水','甘淡，平',0,['腎','膀胱'],{利水:2}),
  D_('yiyiren','薏苡仁',2,'利水','甘淡，涼',-.4,['脾','胃','肺'],{利水:1.5,健脾:1}),
  D_('banxia','半夏',1,'化痰','辛，溫',1,['脾','胃','肺'],{化痰:2,和胃:1}),
  D_('zhuru','竹茹',1,'化痰','甘，微寒',-.6,['肺','胃','膽'],{化痰:1.2,清熱:.8,和胃:.8}),
  D_('zhebei','浙貝母',1,'化痰','苦，寒',-1,['肺','心'],{化痰:1.5,清熱:1}),
  D_('huangqin','黃芩',1,'清熱','苦，寒',-1.5,['肺','膽','脾','大腸'],{清熱:2}),
  D_('huanglian','黃連',.6,'清熱','苦，寒',-1.8,['心','脾','胃','肝'],{清熱:2.5}),
  D_('zhimu','知母',1,'清熱','苦甘，寒',-1.2,['肺','胃','腎'],{清熱:1.5,滋陰:1}),
  D_('huangbo','黃柏',1,'清熱','苦，寒',-1.5,['腎','膀胱'],{清熱:2}),
  D_('shengdi','生地黃',1.5,'清熱','甘，寒',-1,['心','肝','腎'],{清熱:1.5,滋陰:1.5,滋膩:.8}),
  D_('xuanshen','玄參',1.2,'清熱','甘苦鹹，微寒',-.8,['肺','胃','腎'],{清熱:1.2,滋陰:1.2}),
  D_('qingxiang','青葙子',1,'平肝明目','苦，微寒',-.8,['肝'],{清熱:1,明目:1.5}),
  D_('gujing','穀精草',1,'平肝明目','辛甘，平',0,['肝','肺'],{明目:1.5,解表:.5}),
  D_('zhenzhumu','珍珠母',1.5,'平肝明目','鹹，寒',-.8,['肝','心'],{平肝:2,安神:1,明目:.5}),
  D_('maidong','麥門冬',1.2,'滋陰補腎','甘微苦，微寒',-.6,['心','肺','胃'],{滋陰:2}),
  D_('shihu','石斛',1.2,'滋陰補腎','甘，微寒',-.6,['胃','腎'],{滋陰:2,明目:.5}),
  D_('nvzhen','女貞子',1.2,'滋陰補腎','甘苦，涼',-.4,['肝','腎'],{滋陰:2,明目:.8}),
  D_('hanlian','墨旱蓮',1.2,'滋陰補腎','甘酸，寒',-.8,['肝','腎'],{滋陰:1.5}),
  D_('tusi','菟絲子',1.2,'滋陰補腎','辛甘，平',.2,['肝','腎','脾'],{溫陽:1,滋陰:1,明目:1}),
  D_('shanzhuyu','山茱萸',1,'滋陰補腎','酸澀，微溫',.4,['肝','腎'],{滋陰:1.5,溫陽:.5}),
  D_('dangshen','黨參',1.5,'補氣','甘，平',.2,['脾','肺'],{補氣:2,健脾:1}),
  D_('baizhu','白朮',1.2,'補氣','甘苦，溫',.6,['脾','胃'],{健脾:2,補氣:1,利水:.5}),
  D_('shanyao','山藥',1.5,'補氣','甘，平',0,['脾','肺','腎'],{健脾:1.5,補氣:1,滋陰:.5}),
  D_('gancao','甘草',.6,'補氣','甘，平',0,['心','肺','脾','胃'],{補氣:.5,和胃:.5}),
  D_('yuanzhi','遠志',1,'安神','苦辛，溫',.5,['心','腎','肺'],{安神:1.5,化痰:.8}),
  D_('yejiao','夜交藤',1.5,'安神','甘，平',0,['心','肝'],{安神:1.5,養血:.5}),
  D_('longgu','龍骨',1.5,'安神','甘澀，平',0,['心','肝','腎'],{安神:2,平肝:1.5}),
  D_('muli','牡蠣',1.5,'安神','鹹，微寒',-.4,['肝','膽','腎'],{平肝:2,安神:1,化痰:.5})
);
Object.assign(ZY,{
  cfsg:'ㄔㄏㄕㄍㄙ',sns:'ㄙㄋㄙ',xch:'ㄒㄔㄏㄊ',dch:'ㄉㄔㄏㄊ',yjw:'ㄩㄐㄨ',bxhp:'ㄅㄒㄏㄆㄊ',ygs:'ㄧㄍㄙ',chlg:'ㄔㄏㄐㄌㄍㄇㄌㄊ',
  thsw:'ㄊㄏㄙㄨㄊ',tqhx:'ㄊㄑㄏㄒㄊ',byhw:'ㄅㄧㄏㄨㄊ',zlt:'ㄓㄌㄊ',zwt:'ㄓㄨㄊ',lgzg:'ㄌㄍㄓㄍㄊ',hljd:'ㄏㄌㄐㄉㄊ',xzcl:'ㄒㄓㄔㄌㄊ',gly:'ㄍㄌㄧ',
  tmgt:'ㄊㄇㄍㄊㄧ',zgxf:'ㄓㄍㄒㄈㄊ',ect:'ㄦㄔㄊ',bxbz:'ㄅㄒㄅㄓㄊㄇㄊ',pws:'ㄆㄨㄙ',szrt:'ㄙㄗㄖㄊ',twbx:'ㄊㄨㄅㄒㄉ',gmdz:'ㄍㄇㄉㄗㄊ',
  ggt:'ㄍㄍㄊ',cxct:'ㄔㄒㄔㄊㄙ',yqs:'ㄧㄑㄙ',sjy:'ㄙㄐㄧ',ffts:'ㄈㄈㄊㄕㄙ',sjzt:'ㄙㄐㄗㄊ',ljzt:'ㄌㄐㄗㄊ',xslj:'ㄒㄕㄌㄐㄗㄊ',slbz:'ㄕㄌㄅㄓㄙ',sms:'ㄕㄇㄙ',
  swt:'ㄙㄨㄊ',bzt:'ㄅㄓㄊ',gpt:'ㄍㄆㄊ',lwdh:'ㄌㄨㄉㄏㄨ',zbdh:'ㄓㄅㄉㄏㄨ',mmdh:'ㄇㄇㄉㄏㄨ',shyg:'ㄕㄏㄧㄍㄨ',zjw:'ㄓㄐㄨ',jgsq:'ㄐㄍㄕㄑㄨ',zgw:'ㄗㄍㄨ',ygw:'ㄧㄍㄨ',
  zhike:['ㄓㄎ','ㄓㄑ'],zhishi:'ㄓㄕ',qingpi:'ㄑㄆ',foshou:'ㄈㄕ',meigui:'ㄇㄍㄏ',bohe:'ㄅㄏ',fangfeng:'ㄈㄈ',baizhi:'ㄅㄓ',manjing:'ㄇㄐㄗ',guizhi:'ㄍㄓ',shengma:'ㄕㄇ',
  taoren:'ㄊㄖ',honghua:'ㄏㄏ',niuxi:'ㄋㄒ',dilong:'ㄉㄌ',puhuang:'ㄆㄏ',zelan:'ㄗㄌ',zhuling:'ㄓㄌ',yiyiren:'ㄧㄧㄖ',banxia:'ㄅㄒ',zhuru:'ㄓㄖ',zhebei:'ㄓㄅㄇ',
  huangqin:'ㄏㄑ',huanglian:'ㄏㄌ',zhimu:'ㄓㄇ',huangbo:'ㄏㄅ',shengdi:'ㄕㄉㄏ',xuanshen:'ㄒㄕ',qingxiang:'ㄑㄒㄗ',gujing:'ㄍㄐㄘ',zhenzhumu:'ㄓㄓㄇ',
  maidong:['ㄇㄇㄉ','ㄇㄉ'],shihu:'ㄕㄏ',nvzhen:'ㄋㄓㄗ',hanlian:['ㄇㄏㄌ','ㄏㄌㄘ'],tusi:'ㄊㄙㄗ',shanzhuyu:'ㄕㄓㄩ',dangshen:'ㄉㄕ',baizhu:'ㄅㄓ',shanyao:'ㄕㄧ',gancao:'ㄍㄘ',
  yuanzhi:'ㄩㄓ',yejiao:['ㄧㄐㄊ','ㄕㄨㄊ'],longgu:'ㄌㄍ',muli:'ㄇㄌ'});
// ---- 2026-12-21 第二批：再加常用方劑與單味藥，新增「止血」「溫裡」兩類（作用分數、性味 AI 草稿）----
DRUGS.push(
  // 眼科常用
  F_('xgmm','洗肝明目散',5,'清熱','寒',-1.2,['肝'],{清熱:2,明目:2,解表:1,活血:.5},'當歸尾、川芎、赤芍、生地黃、黃連、黃芩、梔子、石膏、連翹、防風、荊芥、薄荷、羌活、蔓荊子、菊花、桔梗、蒺藜、決明子、甘草'),
  F_('byty','撥雲退翳散',5,'平肝明目','平偏涼',-.4,['肝','肺'],{明目:2.5,解表:1,清熱:1},'密蒙花、木賊、蟬蛻、菊花、蔓荊子、川芎、荊芥、白芷、黃連、當歸等'),
  F_('zsmm','滋腎明目湯',6,'滋陰補腎','平',0,['肝','腎'],{滋陰:2,養血:1.5,明目:1.5,滋膩:1},'當歸、川芎、白芍、生地黃、熟地黃、人參、桔梗、梔子、黃連、白芷、蔓荊子、菊花、甘草'),
  F_('yqcm','益氣聰明湯',5,'補氣','平偏溫',.4,['脾','胃'],{補氣:2.5,升提:2,明目:1,清熱:.5},'黃耆、人參、葛根、蔓荊子、白芍、黃柏、升麻、甘草'),
  F_('dzw','定志丸',5,'安神','平',.2,['心','腎'],{安神:2,化痰:1,補氣:1},'遠志、石菖蒲、人參、茯苓'),
  F_('bgt','補肝湯',6,'養血','平',.2,['肝'],{養血:2.5,滋陰:1,舒筋:.8,明目:.5,滋膩:.8},'當歸、川芎、白芍、熟地黃、酸棗仁、木瓜、甘草'),
  F_('ljgt','羚角鉤藤湯',6,'平肝明目','寒',-1.2,['肝'],{平肝:3,清熱:2,安神:.5},'羚羊角（多以替代品）、鉤藤、桑葉、川貝母、竹茹、生地黃、菊花、白芍、茯神、甘草'),
  // 疏肝理氣
  F_('txyf','痛瀉要方',5,'疏肝理氣','平',.2,['肝','脾'],{疏肝:1.5,健脾:1.5},'白朮、白芍、陳皮、防風'),
  // 活血
  F_('gxzy','膈下逐瘀湯',6,'活血','平',.2,['肝'],{活血:3,行氣:1.5},'五靈脂、當歸、川芎、桃仁、牡丹皮、赤芍、烏藥、延胡索、甘草、香附、紅花、枳殼'),
  F_('gzfl','桂枝茯苓丸',5,'活血','平偏溫',.4,['肝'],{活血:2,利水:.5},'桂枝、茯苓、牡丹皮、桃仁、芍藥'),
  F_('sxs','失笑散',4,'活血','平',0,['肝'],{活血:2,止血:1},'五靈脂、蒲黃'),
  // 止血
  F_('sqtw','生蒲黃湯',5,'止血','涼',-.6,['肝','心'],{止血:2.5,活血:1,清熱:1},'生蒲黃、墨旱蓮、丹參、荊芥炭、鬱金、生地黃、川芎、牡丹皮（眼科出血常用）'),
  F_('nxdh','寧血湯',5,'止血','涼',-.8,['肝'],{止血:2.5,清熱:1.5,滋陰:.5},'仙鶴草、墨旱蓮、生地黃、梔子炭、白茅根、側柏葉、白及、白芍、阿膠'),
  F_('xjyz','小薊飲子',5,'止血','涼',-1,['心','小腸'],{止血:2,清熱:1.5,利水:1},'小薊、生地黃、滑石、木通、蒲黃、藕節、淡竹葉、當歸、梔子、甘草'),
  // 利水
  F_('fjhq','防己黃耆湯',5,'利水','平',.3,['脾','肺'],{利水:2,補氣:1.5,升提:.5},'防己、黃耆、白朮、甘草、生薑、大棗'),
  F_('wpy','五皮飲',5,'利水','平',0,['脾','肺'],{利水:2.5,行氣:.5},'桑白皮、陳皮、生薑皮、大腹皮、茯苓皮'),
  F_('srt','三仁湯',5,'利水','偏涼',-.3,['脾','肺'],{化痰:2,利水:2,行氣:.5},'杏仁、白蔻仁、薏苡仁、厚朴、半夏、通草、滑石、竹葉'),
  // 清熱
  F_('xbs','瀉白散',4,'清熱','涼',-1,['肺'],{清熱:2},'桑白皮、地骨皮、甘草、粳米'),
  F_('qws','清胃散',4,'清熱','寒',-1.2,['胃'],{清熱:2.5,活血:.3},'黃連、升麻、生地黃、牡丹皮、當歸'),
  F_('lgs','涼膈散',5,'清熱','寒',-1.5,['心','胃','大腸'],{清熱:3,行氣:.5},'大黃、芒硝、甘草、梔子、薄荷、黃芩、連翹、竹葉'),
  F_('pjxd','普濟消毒飲',5,'清熱','寒',-1.5,['肺','胃'],{清熱:3,解表:1},'黃芩、黃連、陳皮、甘草、玄參、柴胡、桔梗、連翹、板藍根、馬勃、牛蒡子、薄荷、僵蠶、升麻'),
  F_('wwxd','五味消毒飲',5,'清熱','寒',-1.6,['心','肝'],{清熱:3},'金銀花、野菊花、蒲公英、紫花地丁、天葵子'),
  F_('xfhm','仙方活命飲',5,'清熱','涼',-.6,['肝','胃'],{清熱:2,活血:1.5},'金銀花、白芷、貝母、防風、赤芍、當歸尾、甘草、皂角刺、穿山甲（多以替代品）、天花粉、乳香、沒藥、陳皮'),
  F_('glxd','甘露消毒丹',5,'清熱','涼',-.8,['脾','胃','肝'],{清熱:2,利水:1.5,化痰:1},'滑石、茵陳、黃芩、石菖蒲、川貝母、木通、藿香、連翹、白蔻仁、薄荷、射干'),
  F_('xfs','消風散',5,'解表','偏涼',-.4,['肺','胃','脾'],{解表:2,清熱:1.5,利水:.5,養血:.5},'荊芥、防風、牛蒡子、蟬蛻、蒼朮、苦參、石膏、知母、當歸、胡麻仁、生地黃、木通、甘草'),
  F_('chqg','柴胡清肝湯',5,'清熱','涼',-.8,['肝','膽'],{清熱:2,疏肝:1,養血:1},'柴胡、黃芩、黃連、黃柏、梔子、連翹、當歸、川芎、芍藥、生地黃、桔梗、牛蒡子、天花粉、薄荷、甘草'),
  F_('jjlq','荊芥連翹湯',5,'清熱','涼',-.7,['肺','胃'],{清熱:2,解表:1.5,養血:.8},'荊芥、連翹、防風、當歸、川芎、芍藥、柴胡、枳殼、黃芩、梔子、白芷、桔梗、甘草'),
  F_('tlxd','托裏消毒飲',5,'補氣','平',.2,['脾','胃'],{補氣:2,清熱:1,養血:1},'人參、黃耆、當歸、川芎、芍藥、白朮、茯苓、金銀花、白芷、桔梗、皂角刺、甘草'),
  F_('wqy','溫清飲',5,'清熱','涼',-1,['肝','心'],{清熱:2,養血:2,滋膩:.6},'黃連解毒湯合四物湯'),
  F_('shxx','三黃瀉心湯',4,'清熱','寒',-2,['心','胃','大腸'],{清熱:3.5,止血:.5},'大黃、黃連、黃芩'),
  F_('dcs','導赤散',4,'清熱','涼',-.8,['心','小腸'],{清熱:1.5,利水:1.5},'生地黃、木通、淡竹葉、甘草'),
  F_('ycwl','茵陳五苓散',5,'利水','平偏涼',-.2,['脾','膀胱'],{利水:2.5,清熱:.8,健脾:.5},'五苓散加茵陳'),
  F_('wlt','胃苓湯',5,'利水','偏溫',.5,['脾','胃'],{利水:2,和胃:1.5,化痰:1},'平胃散合五苓散'),
  F_('bhw','保和丸',5,'化痰','平',.1,['脾','胃'],{和胃:2.5,化痰:1,行氣:.5},'山楂、神麴、半夏、茯苓、陳皮、萊菔子、連翹'),
  F_('xjz','小建中湯',6,'補氣','溫',.8,['脾','胃'],{溫陽:1.5,補氣:1,和胃:1,舒筋:.8},'桂枝、芍藥、甘草、生薑、大棗、飴糖'),
  F_('fzlz','附子理中湯',5,'溫裡','溫',1.6,['脾','胃','腎'],{溫陽:3,健脾:2,補氣:1.5},'附子、人參、白朮、乾薑、甘草'),
  F_('mwdh','麥味地黃丸',6,'滋陰補腎','平偏涼',-.3,['肺','腎'],{滋陰:3,滋膩:1.8},'六味地黃丸加麥門冬、五味子'),
  F_('jssq','濟生腎氣丸',6,'滋陰補腎','溫',1,['腎'],{溫陽:2,利水:1.5,滋陰:1.2,滋膩:1.3},'金匱腎氣丸加川牛膝、車前子'),
  F_('gts','鈎藤散',5,'平肝明目','平偏涼',-.4,['肝'],{平肝:2.5,清熱:.8,化痰:.8,明目:.5},'鉤藤、菊花、石膏、人參、麥門冬、茯苓、半夏、陳皮、防風、甘草'),
  F_('dgyz','當歸飲子',5,'養血','平',.2,['肝'],{養血:2,解表:1.2,補氣:.5,滋膩:.6},'當歸、芍藥、川芎、生地黃、防風、荊芥、刺蒺藜、何首烏、黃耆、甘草'),
  F_('mxgs','麻杏甘石湯',5,'清熱','涼',-.8,['肺'],{清熱:2,解表:1.5},'麻黃、杏仁、甘草、石膏'),
  // 化痰
  F_('hlwd','黃連溫膽湯',5,'化痰','偏涼',-.6,['膽','胃'],{化痰:2.5,清熱:1.5,安神:.5,和胃:1},'溫膽湯加黃連'),
  F_('dtt','滌痰湯',5,'化痰','平',.2,['脾','心'],{化痰:3,補氣:.5},'半夏、膽南星、橘紅、枳實、茯苓、人參、石菖蒲、竹茹、甘草、生薑、大棗'),
  F_('hxzq','藿香正氣散',5,'化痰','溫',.6,['脾','胃','肺'],{化痰:2,和胃:2,解表:1},'藿香、紫蘇、白芷、大腹皮、茯苓、白朮、半夏、陳皮、厚朴、桔梗、甘草、生薑、大棗'),
  F_('bxxx','半夏瀉心湯',5,'化痰','平',0,['脾','胃'],{和胃:2.5,清熱:1,化痰:.5},'半夏、黃芩、乾薑、人參、甘草、黃連、大棗'),
  // 安神
  F_('hlej','黃連阿膠湯',5,'安神','涼',-.8,['心','腎'],{安神:2.5,滋陰:1.5,清熱:1.5},'黃連、黃芩、芍藥、雞子黃、阿膠'),
  F_('bzyx','柏子養心丸',5,'安神','平',.2,['心','腎'],{安神:2,養血:1.5,補氣:.5},'柏子仁、枸杞子、玄參、熟地黃、麥門冬、當歸、茯神、石菖蒲、甘草'),
  // 解表
  F_('jfbd','荊防敗毒散',5,'解表','偏溫',.4,['肺','膀胱'],{解表:3},'荊芥、防風、羌活、獨活、柴胡、前胡、川芎、枳殼、茯苓、桔梗、甘草'),
  F_('jwqh','九味羌活湯',5,'解表','溫',.6,['膀胱','肺'],{解表:2.5,清熱:.5},'羌活、防風、蒼朮、細辛、川芎、白芷、生地黃、黃芩、甘草'),
  F_('gzt','桂枝湯',5,'解表','溫',.8,['肺','膀胱'],{解表:2,溫陽:.5},'桂枝、芍藥、甘草、生薑、大棗'),
  // 補氣、養血、滋陰
  F_('ypfs','玉屏風散',4,'補氣','溫',.6,['肺','脾'],{補氣:2,解表:1},'黃耆、白朮、防風'),
  F_('dgsy','當歸芍藥散',5,'養血','平',.2,['肝','脾'],{養血:2,利水:1.5,活血:1,健脾:1},'當歸、芍藥、川芎、茯苓、白朮、澤瀉'),
  F_('sqdb','十全大補湯',6,'養血','溫',1,['脾','肝','腎'],{補氣:2,養血:2.5,溫陽:1,滋膩:1},'八珍湯加黃耆、肉桂'),
  F_('rsyr','人參養榮湯',6,'養血','溫',.8,['心','脾'],{補氣:2,養血:2,安神:1,溫陽:.5},'人參、黃耆、白朮、茯苓、甘草、當歸、白芍、熟地黃、肉桂、五味子、遠志、陳皮'),
  F_('ygj','一貫煎',5,'滋陰補腎','偏涼',-.4,['肝','腎'],{滋陰:2.5,疏肝:1,養血:1},'北沙參、麥門冬、當歸、生地黃、枸杞子、川楝子'),
  F_('dbyw','大補陰丸',5,'滋陰補腎','偏涼',-.8,['肝','腎'],{滋陰:2.5,清熱:1.5,滋膩:1.5},'熟地黃、龜板、黃柏、知母'),
  F_('ezw','二至丸',4,'滋陰補腎','偏涼',-.4,['肝','腎'],{滋陰:2,明目:.5,止血:.5},'女貞子、墨旱蓮'),
  F_('zyt','增液湯',5,'滋陰補腎','涼',-.6,['肺','胃','腎'],{滋陰:2,清熱:1},'玄參、麥門冬、生地黃'),
  F_('yyqf','養陰清肺湯',5,'滋陰補腎','涼',-.6,['肺','腎'],{滋陰:2,清熱:1.5},'生地黃、麥門冬、玄參、牡丹皮、貝母、白芍、薄荷、甘草'),
  // 溫裡
  F_('lzt','理中湯',5,'溫裡','溫',1.5,['脾','胃'],{溫陽:2.5,健脾:2,補氣:1},'人參、乾薑、白朮、甘草'),
  F_('wzyt','吳茱萸湯',5,'溫裡','溫',1.5,['肝','胃'],{溫陽:2.5,和胃:1.5},'吳茱萸、人參、生薑、大棗'),
  // ---- 單味藥 ----
  D_('muxiang','木香',1,'疏肝理氣','辛苦，溫',.8,['脾','胃','大腸','膽'],{行氣:2,和胃:.5}),
  D_('wuyao','烏藥',1,'疏肝理氣','辛，溫',1,['肺','脾','腎','膀胱'],{行氣:1.5,溫陽:.5}),
  D_('yanhusuo','延胡索',1,'疏肝理氣','辛苦，溫',.6,['肝','脾','心'],{行氣:1.5,活血:1.5}),
  D_('houpo','厚朴',1,'疏肝理氣','苦辛，溫',.8,['脾','胃','肺','大腸'],{行氣:1.5,化痰:1,和胃:.5}),
  D_('sharen','砂仁',.8,'疏肝理氣','辛，溫',.8,['脾','胃'],{行氣:1,和胃:1.5}),
  D_('jixueteng','雞血藤',1.5,'活血','苦甘，溫',.6,['肝','腎'],{活血:1.5,養血:1}),
  D_('ezhu','莪朮',1,'活血','辛苦，溫',.6,['肝','脾'],{活血:2.5,行氣:1}),
  D_('ruxiang','乳香',.8,'活血','辛苦，溫',.6,['心','肝','脾'],{活血:1.5,行氣:.5}),
  D_('moyao','沒藥',.8,'活血','辛苦，平',0,['心','肝','脾'],{活血:1.5}),
  D_('jianghuang','薑黃',1,'活血','辛苦，溫',.8,['脾','肝'],{活血:1.5,行氣:1}),
  D_('xianhe','仙鶴草',1.5,'止血','苦澀，平',0,['心','肝'],{止血:2,補氣:.3}),
  D_('baimaogen','白茅根',1.5,'止血','甘，寒',-1,['肺','胃','膀胱'],{止血:1.5,清熱:1,利水:.5}),
  D_('cebai','側柏葉',1,'止血','苦澀，寒',-1,['肺','肝','脾'],{止血:2,清熱:.5}),
  D_('oujie','藕節',1.5,'止血','甘澀，平',0,['肝','肺','胃'],{止血:1.5,活血:.3}),
  D_('xiaoji','小薊',1.2,'止血','甘苦，涼',-.6,['心','肝'],{止血:2,清熱:1}),
  D_('baiji','白及',1,'止血','苦甘澀，微寒',-.4,['肺','肝','胃'],{止血:2}),
  D_('huashi','滑石',1.5,'利水','甘淡，寒',-1,['膀胱','肺','胃'],{利水:2,清熱:.5}),
  D_('tongcao','通草',1,'利水','甘淡，微寒',-.4,['肺','胃'],{利水:1.5}),
  D_('yinchen','茵陳',1.2,'利水','苦辛，微寒',-.6,['脾','胃','肝','膽'],{利水:1.5,清熱:1}),
  D_('difuzi','地膚子',1,'利水','辛苦，寒',-.8,['腎','膀胱'],{利水:1,清熱:.5}),
  D_('jinyinhua','金銀花',1.2,'清熱','甘，寒',-1,['肺','心','胃'],{清熱:2,解表:.5}),
  D_('lianqiao','連翹',1.2,'清熱','苦，微寒',-.8,['肺','心','小腸'],{清熱:2,解表:.5}),
  D_('pugongying','蒲公英',1.5,'清熱','苦甘，寒',-1,['肝','胃'],{清熱:2}),
  D_('banlangen','板藍根',1.5,'清熱','苦，寒',-1.2,['心','胃'],{清熱:2}),
  D_('shigao','石膏',2,'清熱','甘辛，大寒',-2,['肺','胃'],{清熱:2.5}),
  D_('tianhuafen','天花粉',1.2,'清熱','甘微苦，微寒',-.6,['肺','胃'],{清熱:1,滋陰:1}),
  D_('lugen','蘆根',1.5,'清熱','甘，寒',-1,['肺','胃'],{清熱:1.5,滋陰:.5}),
  D_('digupi','地骨皮',1.2,'清熱','甘，寒',-1,['肺','肝','腎'],{清熱:1.5,滋陰:.5}),
  D_('qinpi','秦皮',1,'清熱','苦澀，寒',-1,['肝','膽','大腸'],{清熱:1.5,明目:1}),
  D_('yejuhua','野菊花',1,'清熱','苦辛，微寒',-.8,['肝','心'],{清熱:2,明目:.5}),
  D_('dahuang','大黃',.6,'清熱','苦，寒',-1.8,['脾','胃','大腸','肝'],{清熱:2.5,活血:1}),
  D_('jili','刺蒺藜',1,'平肝明目','辛苦，微溫',.3,['肝'],{平肝:1.5,明目:1,疏肝:.5}),
  D_('daizheshi','代赭石',1.5,'平肝明目','苦，寒',-1,['肝','心'],{平肝:2.5}),
  D_('gualou','瓜蔞',1.5,'化痰','甘微苦，寒',-1,['肺','胃','大腸'],{化痰:2,行氣:.5,清熱:.5}),
  D_('jiegeng','桔梗',1,'化痰','苦辛，平',0,['肺'],{化痰:1.5,升提:.3}),
  D_('kunbu','昆布',1.2,'化痰','鹹，寒',-.8,['肝','胃','腎'],{化痰:1.5,利水:.5}),
  D_('haizao','海藻',1.2,'化痰','苦鹹，寒',-.8,['肝','胃','腎'],{化痰:1.5,利水:.5}),
  D_('baiziren','柏子仁',1.2,'安神','甘，平',0,['心','腎','大腸'],{安神:1.5,養血:.5}),
  D_('fushen','茯神',1.5,'安神','甘淡，平',0,['心','脾'],{安神:1.5,利水:.5}),
  D_('wuweizi','五味子',.8,'安神','酸甘，溫',.4,['肺','心','腎'],{安神:1,滋陰:1}),
  D_('jingjie','荊芥',1,'解表','辛，微溫',.4,['肺','肝'],{解表:1.5}),
  D_('qianghuo','羌活',1,'解表','辛苦，溫',1,['膀胱','腎'],{解表:1.5,通頸:.8}),
  D_('xixin','細辛',.3,'解表','辛，溫',1.2,['心','肺','腎'],{解表:1.5,溫陽:.5}),
  D_('zisuye','紫蘇葉',1,'解表','辛，溫',.8,['肺','脾'],{解表:1.5,行氣:.5}),
  D_('mahuang','麻黃',.6,'解表','辛微苦，溫',1.2,['肺','膀胱'],{解表:2,利水:.5}),
  D_('renshen','人參',1,'補氣','甘微苦，微溫',.6,['脾','肺','心'],{補氣:3,安神:.5}),
  D_('xiyangshen','西洋參',1,'補氣','甘微苦，涼',-.4,['心','肺','腎'],{補氣:1.5,滋陰:1.5}),
  D_('dazao','大棗',1,'補氣','甘，溫',.4,['脾','胃'],{補氣:.8,養血:.5}),
  D_('heshouwu','何首烏',1.5,'養血','苦甘澀，微溫',.3,['肝','腎'],{養血:2,滋陰:1,滋膩:.8}),
  D_('ejiao','阿膠',1,'養血','甘，平',0,['肺','肝','腎'],{養血:2,止血:1,滋膩:1}),
  D_('longyanrou','龍眼肉',1.2,'養血','甘，溫',.6,['心','脾'],{養血:1.5,安神:1}),
  D_('huangjing','黃精',1.5,'滋陰補腎','甘，平',0,['脾','肺','腎'],{滋陰:1.5,補氣:1}),
  D_('yuzhu','玉竹',1.2,'滋陰補腎','甘，微寒',-.4,['肺','胃'],{滋陰:1.5}),
  D_('shashen','沙參',1.2,'滋陰補腎','甘微苦，微寒',-.6,['肺','胃'],{滋陰:1.5,清熱:.5}),
  D_('guiban','龜板',1.5,'滋陰補腎','鹹甘，微寒',-.6,['肝','腎','心'],{滋陰:2,平肝:1,滋膩:.8}),
  D_('duzhong','杜仲',1.2,'滋陰補腎','甘，溫',.6,['肝','腎'],{溫陽:1.5,平肝:.3}),
  D_('sangjisheng','桑寄生',1.5,'滋陰補腎','苦甘，平',0,['肝','腎'],{滋陰:1,通頸:.3}),
  D_('fupenzi','覆盆子',1.2,'滋陰補腎','甘酸，微溫',.4,['肝','腎'],{溫陽:1,明目:1}),
  D_('chushizi','楮實子',1.2,'滋陰補腎','甘，寒',-.6,['肝','腎'],{滋陰:1.5,明目:1,利水:.5}),
  D_('roucongrong','肉蓯蓉',1.2,'滋陰補腎','甘鹹，溫',.8,['腎','大腸'],{溫陽:2}),
  D_('yinyanghuo','淫羊藿',1,'滋陰補腎','辛甘，溫',1,['肝','腎'],{溫陽:2}),
  D_('buguzhi','補骨脂',1,'滋陰補腎','辛苦，溫',1.2,['腎','脾'],{溫陽:2}),
  D_('fuzi','附子',.6,'溫裡','辛甘，大熱',2,['心','腎','脾'],{溫陽:3}),
  D_('rougui','肉桂',.6,'溫裡','辛甘，大熱',1.8,['腎','脾','心','肝'],{溫陽:2.5,活血:.5}),
  D_('mugua','木瓜',1.2,'養血','酸，溫',.4,['肝','脾'],{舒筋:1.5,和胃:.5}),
  D_('ganjiang','乾薑',.8,'溫裡','辛，熱',1.6,['脾','胃','心','肺'],{溫陽:2.5,和胃:.5}),
  D_('wuzhuyu','吳茱萸',.5,'溫裡','辛苦，熱',1.6,['肝','脾','胃'],{溫陽:2,和胃:1})
);
Object.assign(ZY,{
  xgmm:'ㄒㄍㄇㄇㄙ',byty:'ㄅㄩㄊㄧㄙ',zsmm:'ㄗㄕㄇㄇㄊ',yqcm:'ㄧㄑㄘㄇㄊ',dzw:'ㄉㄓㄨ',bgt:'ㄅㄍㄊ',ljgt:'ㄌㄐㄍㄊㄊ',txyf:'ㄊㄒㄧㄈ',
  xfs:'ㄒㄈㄙ',chqg:'ㄔㄏㄑㄍㄊ',jjlq:'ㄐㄐㄌㄑㄊ',tlxd:'ㄊㄌㄒㄉㄧ',wqy:'ㄨㄑㄧ',shxx:'ㄙㄏㄒㄒㄊ',dcs:'ㄉㄔㄙ',ycwl:'ㄧㄔㄨㄌㄙ',wlt:'ㄨㄌㄊ',bhw:'ㄅㄏㄨ',xjz:'ㄒㄐㄓㄊ',fzlz:'ㄈㄗㄌㄓㄊ',mwdh:'ㄇㄨㄉㄏㄨ',jssq:'ㄐㄕㄕㄑㄨ',gts:'ㄍㄊㄙ',dgyz:'ㄉㄍㄧㄗ',
  gxzy:'ㄍㄒㄓㄩㄊ',gzfl:'ㄍㄓㄈㄌㄨ',sxs:'ㄕㄒㄙ',sqtw:'ㄕㄆㄏㄊ',nxdh:'ㄋㄒㄊ',xjyz:'ㄒㄐㄧㄗ',fjhq:'ㄈㄐㄏㄑㄊ',wpy:'ㄨㄆㄧ',srt:'ㄙㄖㄊ',
  xbs:'ㄒㄅㄙ',qws:'ㄑㄨㄙ',lgs:'ㄌㄍㄙ',pjxd:'ㄆㄐㄒㄉㄧ',wwxd:'ㄨㄨㄒㄉㄧ',xfhm:'ㄒㄈㄏㄇㄧ',glxd:'ㄍㄌㄒㄉㄉ',mxgs:'ㄇㄒㄍㄕㄊ',
  hlwd:'ㄏㄌㄨㄉㄊ',dtt:'ㄉㄊㄊ',hxzq:'ㄏㄒㄓㄑㄙ',bxxx:'ㄅㄒㄒㄒㄊ',hlej:['ㄏㄌㄜㄐㄊ','ㄏㄌㄚㄐㄊ'],bzyx:'ㄅㄗㄧㄒㄨ',
  jfbd:'ㄐㄈㄅㄉㄙ',jwqh:'ㄐㄨㄑㄏㄊ',gzt:'ㄍㄓㄊ',ypfs:'ㄩㄆㄈㄙ',dgsy:'ㄉㄍㄕㄧㄙ',sqdb:'ㄕㄑㄉㄅㄊ',rsyr:'ㄖㄕㄧㄖㄊ',ygj:'ㄧㄍㄐ',dbyw:'ㄉㄅㄧㄨ',
  ezw:'ㄦㄓㄨ',zyt:'ㄗㄧㄊ',yyqf:'ㄧㄧㄑㄈㄊ',lzt:'ㄌㄓㄊ',wzyt:'ㄨㄓㄩㄊ',
  muxiang:'ㄇㄒ',wuyao:'ㄨㄧ',yanhusuo:'ㄧㄏㄙ',houpo:'ㄏㄆ',sharen:'ㄕㄖ',jixueteng:'ㄐㄒㄊ',ezhu:'ㄜㄓ',ruxiang:'ㄖㄒ',moyao:'ㄇㄧ',jianghuang:'ㄐㄏ',
  xianhe:'ㄒㄏㄘ',baimaogen:'ㄅㄇㄍ',cebai:'ㄘㄅㄧ',oujie:'ㄡㄐ',xiaoji:'ㄒㄐ',baiji:'ㄅㄐ',huashi:'ㄏㄕ',tongcao:'ㄊㄘ',yinchen:'ㄧㄔ',difuzi:'ㄉㄈㄗ',
  jinyinhua:'ㄐㄧㄏ',lianqiao:'ㄌㄑ',pugongying:'ㄆㄍㄧ',banlangen:'ㄅㄌㄍ',shigao:'ㄕㄍ',tianhuafen:'ㄊㄏㄈ',lugen:'ㄌㄍ',digupi:'ㄉㄍㄆ',qinpi:'ㄑㄆ',
  yejuhua:'ㄧㄐㄏ',dahuang:'ㄉㄏ',jili:['ㄘㄐㄌ','ㄐㄌ'],daizheshi:'ㄉㄓㄕ',gualou:'ㄍㄌ',jiegeng:'ㄐㄍ',kunbu:'ㄎㄅ',haizao:'ㄏㄗ',baiziren:'ㄅㄗㄖ',fushen:'ㄈㄕ',
  wuweizi:'ㄨㄨㄗ',jingjie:'ㄐㄐ',qianghuo:'ㄑㄏ',xixin:'ㄒㄒ',zisuye:'ㄗㄙㄧ',mahuang:'ㄇㄏ',renshen:'ㄖㄕ',xiyangshen:'ㄒㄧㄕ',dazao:'ㄉㄗ',
  heshouwu:'ㄏㄕㄨ',ejiao:['ㄜㄐ','ㄚㄐ'],longyanrou:'ㄌㄧㄖ',huangjing:'ㄏㄐ',yuzhu:'ㄩㄓ',shashen:'ㄕㄕ',guiban:'ㄍㄅ',duzhong:'ㄉㄓ',sangjisheng:'ㄙㄐㄕ',
  fupenzi:'ㄈㄆㄗ',chushizi:'ㄔㄕㄗ',roucongrong:'ㄖㄘㄖ',yinyanghuo:'ㄧㄧㄏ',buguzhi:'ㄅㄍㄓ',fuzi:'ㄈㄗ',rougui:'ㄖㄍ',sygc:'ㄕㄧㄍㄘㄊ',mugua:'ㄇㄍ',ganjiang:'ㄍㄐ',wuzhuyu:'ㄨㄓㄩ'});
DRUGS.forEach(d=>{ const z=ZY[d.k]; d.zy=z?[].concat(z):[]; });
// 大千鍵盤：英數模式下直接按注音鍵也可以
const DAQIAN={'1':'ㄅ','q':'ㄆ','a':'ㄇ','z':'ㄈ','2':'ㄉ','w':'ㄊ','s':'ㄋ','x':'ㄌ','e':'ㄍ','d':'ㄎ','c':'ㄏ','r':'ㄐ','f':'ㄑ','v':'ㄒ',
  '5':'ㄓ','t':'ㄔ','g':'ㄕ','b':'ㄖ','y':'ㄗ','h':'ㄘ','n':'ㄙ','u':'ㄧ','j':'ㄨ','m':'ㄩ','8':'ㄚ','i':'ㄛ','k':'ㄜ',',':'ㄝ','9':'ㄞ','o':'ㄟ',
  'l':'ㄠ','.':'ㄡ','0':'ㄢ','p':'ㄣ',';':'ㄤ','/':'ㄥ','-':'ㄦ','3':'','4':'','6':'','7':''};
function zyNorm(v){ return [...v].map(c=>{ const l=c.toLowerCase(); return l in DAQIAN?DAQIAN[l]:c==='一'?'ㄧ':c; }).join('').replace(/[\sˇˋˊ˙]/g,''); }
const isZY=q=>/^[\u3105-\u3129]+$/.test(q);
let cabCat='全部', cabQ='', cabHi=0;
/* 藥櫃只放查得到根據的方（佑彥 2026-12-26）：下面這些不在衛福部基準方 200 方名單，健保署「中藥複方」品項表（115.12.01 版）也查不到，先收起來。
   定義保留，因為已上線的病例還在用；載入的病例自己的示範處方與提示有提到的，才會出現在那一案的藥櫃。確認有藥證就從這裡刪掉。 */
const NOLIC=new Set('新製柴連湯 鎮肝熄風湯 明目地黃丸 石斛夜光丸 撥雲退翳散 補肝湯 羚角鉤藤湯 失笑散 生蒲黃湯 寧血湯 黃連溫膽湯 滌痰湯 二至丸 增液湯'.split(' '));
let cabKeep=null;
function cabShow(d){ if(!NOLIC.has(d.n)) return true;
  if(!cabKeep){ const t=JSON.stringify([typeof DEMO==='object'?DEMO.rx:'',TIPS,typeof REV==='object'?Object.values(REV).map(c=>[c.demo,c.tipExtra]):''])+String(BT0.tips||'')+JSON.stringify(Object.values(AVOID).map(a=>a.why))+JSON.stringify(ORDERS);
    cabKeep=new Set([...NOLIC].filter(n=>t.replace(n==='理中湯'?/附子理中湯/g:n==='溫膽湯'?/黃連溫膽湯/g:/$^/,'').includes(n))); }
  return cabKeep.has(d.n); }
function cabList(){
  const q=cabQ, zy=isZY(q);
  let list=DRUGS.filter(d=>cabShow(d)&&(cabCat==='全部'||(cabCat==='複方'?d.f:d.cat===cabCat)));
  if(q) list=list.filter(d=>zy?d.zy.some(z=>z.startsWith(q)):d.n.includes(q));
  if(q&&zy) list.sort((a,b)=>(b.zy.some(z=>z===q)-a.zy.some(z=>z===q)));
  return list.filter(d=>d.f).concat(list.filter(d=>!d.f));
}
function cabExact(){ const L=cabList(), i=L.findIndex(d=>d.zy.includes(cabQ)||d.n===cabQ); return i<0?0:i; }
function cabHTML(){
  const L=cabList(), F=L.filter(d=>d.f), N=L.filter(d=>!d.f); cabHi=Math.min(cabHi,Math.max(0,L.length-1));
  const btn=(d,i)=>`<button data-add="${d.k}" class="${d.f?'fx':''} ${i===cabHi&&cabQ?'hi':''}" title="${d.z||''}"><b>${d.n}</b> <small>${d.zy[0]||''}｜${d.f?'複方｜':''}${d.xw}｜${d.gui.join('')}</small></button>`;
  return (F.length?`<div class="cabg"><span>複方</span>${F.map((d,i)=>btn(d,i)).join('')}</div>`:'')+
         (N.length?`<div class="cabg"><span>單味藥</span>${N.map((d,i)=>btn(d,i+F.length)).join('')}</div>`:'')+
         (L.length?'':'<span class="blank">找不到符合的藥</span>');
}
function rxAdd(k){ const d=DRUGS.find(x=>x.k===k); if(!d||S.rx.items.some(i=>i.k===k)) return;
  const it={k,dose:d.std};
  if(d.f){ const at=S.rx.items.findIndex(i=>!DRUGS.find(x=>x.k===i.k).f); at<0?S.rx.items.push(it):S.rx.items.splice(at,0,it); }
  else S.rx.items.push(it); }
// ---- 針灸：依經絡分類，含五輸穴、原穴、絡穴、郄穴、募穴、背俞與眼科常用穴（作用分數 AI 草稿）----
// 每列：經｜穴名｜注音字首｜類別（空白分隔）｜作用
const MERID=['手太陰肺經','手陽明大腸經','足陽明胃經','足太陰脾經','手少陰心經','手太陽小腸經','足太陽膀胱經','足少陰腎經','手厥陰心包經','手少陽三焦經','足少陽膽經','足厥陰肝經','督脈','任脈','經外奇穴'];
const ACU_SRC=`
手太陰肺經|少商|ㄕㄕ|井|清熱:1
手太陰肺經|魚際|ㄩㄐ|滎|清熱:.8
手太陰肺經|太淵|ㄊㄩ|輸 原|補氣:.5
手太陰肺經|經渠|ㄐㄑ|經|解表:.3
手太陰肺經|尺澤|ㄔㄗ|合|清熱:.8
手太陰肺經|列缺|ㄌㄑ|絡|解表:.8,通頸:.5
手太陰肺經|孔最|ㄎㄗ|郄|清熱:.5
手陽明大腸經|商陽|ㄕㄧ|井|清熱:.8
手陽明大腸經|二間|ㄦㄐ|滎|清熱:.5
手陽明大腸經|三間|ㄙㄐ|輸|清熱:.5
手陽明大腸經|合谷|ㄏㄍ|原|行氣:.5,解表:.5
手陽明大腸經|陽谿|ㄧㄒ|經|清熱:.3
手陽明大腸經|曲池|ㄑㄔ|合|清熱:1
手陽明大腸經|偏歷|ㄆㄌ|絡|利水:.5
手陽明大腸經|溫溜|ㄨㄌ|郄|清熱:.5
手陽明大腸經|迎香|ㄧㄒ||解表:.5
足陽明胃經|承泣|ㄔㄑ|眼周|明目:.8
足陽明胃經|四白|ㄙㄅ|眼周|明目:.5
足陽明胃經|頭維|ㄊㄨ||平肝:.3,明目:.3
足陽明胃經|天樞|ㄊㄕ|募|行氣:.5,和胃:.5
足陽明胃經|梁丘|ㄌㄑ|郄|和胃:.8
足陽明胃經|足三里|ㄗㄙㄌ|合|補氣:.8,健脾:.5
足陽明胃經|豐隆|ㄈㄌ|絡|化痰:1
足陽明胃經|解谿|ㄐㄒ|經|清熱:.3
足陽明胃經|衝陽|ㄔㄧ|原|健脾:.5
足陽明胃經|陷谷|ㄒㄍ|輸|利水:.5
足陽明胃經|內庭|ㄋㄊ|滎|清熱:1
足陽明胃經|厲兌|ㄌㄉ|井|清熱:.5,安神:.3
足太陰脾經|隱白|ㄧㄅ|井|健脾:.3
足太陰脾經|大都|ㄉㄉ|滎|健脾:.3
足太陰脾經|太白|ㄊㄅ|輸 原|健脾:.8
足太陰脾經|公孫|ㄍㄙ|絡|和胃:.8,健脾:.3
足太陰脾經|商丘|ㄕㄑ|經|健脾:.5,利水:.3
足太陰脾經|三陰交|ㄙㄧㄐ||滋陰:.5,活血:.5
足太陰脾經|地機|ㄉㄐ|郄|活血:.8
足太陰脾經|陰陵泉|ㄧㄌㄑ|合|利水:1
足太陰脾經|血海|ㄒㄏ||活血:1
足太陰脾經|大包|ㄉㄅ|絡|行氣:.3
手少陰心經|少海|ㄕㄏ|合|安神:.5
手少陰心經|靈道|ㄌㄉ|經|安神:.5
手少陰心經|通里|ㄊㄌ|絡|安神:.5
手少陰心經|陰郄|ㄧㄒ|郄|滋陰:.5,安神:.3
手少陰心經|神門|ㄕㄇ|輸 原|安神:1
手少陰心經|少府|ㄕㄈ|滎|清熱:.5,安神:.3
手少陰心經|少衝|ㄕㄔ|井|清熱:.8
手太陽小腸經|少澤|ㄕㄗ|井|清熱:.5
手太陽小腸經|前谷|ㄑㄍ|滎|清熱:.3
手太陽小腸經|後谿|ㄏㄒ|輸|通頸:1
手太陽小腸經|腕骨|ㄨㄍ|原|利水:.3
手太陽小腸經|陽谷|ㄧㄍ|經|清熱:.3
手太陽小腸經|養老|ㄧㄌ|郄|明目:1
手太陽小腸經|支正|ㄓㄓ|絡|安神:.3,通頸:.3
手太陽小腸經|小海|ㄒㄏ|合|通頸:.3
足太陽膀胱經|睛明|ㄐㄇ|眼周|明目:1
足太陽膀胱經|攢竹|ㄘㄓ|眼周|明目:.8
足太陽膀胱經|天柱|ㄊㄓ||通頸:1.2
足太陽膀胱經|心俞|ㄒㄕ|背俞|安神:.5
足太陽膀胱經|膈俞|ㄍㄕ|背俞|活血:.8
足太陽膀胱經|肝俞|ㄍㄕ|背俞|疏肝:.5,養血:.3
足太陽膀胱經|膽俞|ㄉㄕ|背俞|疏肝:.3,清熱:.3
足太陽膀胱經|脾俞|ㄆㄕ|背俞|健脾:.8
足太陽膀胱經|腎俞|ㄕㄕ|背俞|滋陰:.5,補氣:.3
足太陽膀胱經|委中|ㄨㄓ|合|活血:.8
足太陽膀胱經|飛揚|ㄈㄧ|絡|通頸:.3
足太陽膀胱經|跗陽|ㄈㄧ|郄|通頸:.3
足太陽膀胱經|崑崙|ㄎㄌ|經|通頸:.8
足太陽膀胱經|金門|ㄐㄇ|郄|安神:.3
足太陽膀胱經|京骨|ㄐㄍ|原|通頸:.3
足太陽膀胱經|束骨|ㄕㄍ|輸|通頸:.5
足太陽膀胱經|足通谷|ㄗㄊㄍ|滎|通頸:.3
足太陽膀胱經|至陰|ㄓㄧ|井|解表:.3
足少陰腎經|湧泉|ㄩㄑ|井|平肝:.8
足少陰腎經|然谷|ㄖㄍ|滎|清熱:.5,滋陰:.3
足少陰腎經|太谿|ㄊㄒ|輸 原|滋陰:.8
足少陰腎經|大鐘|ㄉㄓ|絡|安神:.3,滋陰:.3
足少陰腎經|水泉|ㄕㄑ|郄|利水:.5
足少陰腎經|照海|ㄓㄏ||滋陰:.8,安神:.3
足少陰腎經|復溜|ㄈㄌ|經|滋陰:.5,利水:.3
足少陰腎經|交信|ㄐㄒ|郄|活血:.3
足少陰腎經|築賓|ㄓㄅ|郄|安神:.3
足少陰腎經|陰谷|ㄧㄍ|合|滋陰:.3
手厥陰心包經|曲澤|ㄑㄗ|合|清熱:.5
手厥陰心包經|郄門|ㄒㄇ|郄|安神:.3,活血:.3
手厥陰心包經|間使|ㄐㄕ|經|安神:.3,化痰:.3
手厥陰心包經|內關|ㄋㄍ|絡|行氣:.5,安神:.5,和胃:.5
手厥陰心包經|大陵|ㄉㄌ|輸 原|安神:.8
手厥陰心包經|勞宮|ㄌㄍ|滎|清熱:.5,安神:.3
手厥陰心包經|中衝|ㄓㄔ|井|清熱:.5
手少陽三焦經|關衝|ㄍㄔ|井|清熱:.5
手少陽三焦經|液門|ㄧㄇ|滎|清熱:.3
手少陽三焦經|中渚|ㄓㄓ|輸|通頸:.3,明目:.3
手少陽三焦經|陽池|ㄧㄔ|原|利水:.3
手少陽三焦經|外關|ㄨㄍ|絡|解表:.5,通頸:.3
手少陽三焦經|支溝|ㄓㄍ|經|行氣:.8
手少陽三焦經|會宗|ㄏㄗ|郄|通頸:.2
手少陽三焦經|天井|ㄊㄐ|合|化痰:.3
手少陽三焦經|翳風|ㄧㄈ||解表:.3
手少陽三焦經|絲竹空|ㄙㄓㄎ|眼周|明目:.8
足少陽膽經|瞳子髎|ㄊㄗㄌ|眼周|明目:.8
足少陽膽經|陽白|ㄧㄅ|眼周|明目:.5
足少陽膽經|頭臨泣|ㄊㄌㄑ||明目:.5
足少陽膽經|目窗|ㄇㄔ||明目:.5
足少陽膽經|風池|ㄈㄔ||通頸:1.5
足少陽膽經|肩井|ㄐㄐ||通頸:1
足少陽膽經|陽陵泉|ㄧㄌㄑ|合|疏肝:.8
足少陽膽經|陽交|ㄧㄐ|郄|安神:.3
足少陽膽經|外丘|ㄨㄑ|郄|通頸:.3
足少陽膽經|光明|ㄍㄇ|絡|明目:.5
足少陽膽經|陽輔|ㄧㄈ|經|清熱:.3
足少陽膽經|丘墟|ㄑㄒ|原|疏肝:.5
足少陽膽經|足臨泣|ㄗㄌㄑ|輸|疏肝:.5
足少陽膽經|俠谿|ㄒㄒ|滎|清熱:.5,平肝:.3
足少陽膽經|足竅陰|ㄗㄑㄧ|井|清熱:.3
足厥陰肝經|大敦|ㄉㄉ|井|疏肝:.3
足厥陰肝經|行間|ㄒㄐ|滎|疏肝:.5,清熱:.5
足厥陰肝經|太衝|ㄊㄔ|輸 原|疏肝:1
足厥陰肝經|中封|ㄓㄈ|經|疏肝:.3
足厥陰肝經|蠡溝|ㄌㄍ|絡|疏肝:.5
足厥陰肝經|中都|ㄓㄉ|郄|疏肝:.3,活血:.3
足厥陰肝經|曲泉|ㄑㄑ|合|養血:.5,滋陰:.3
足厥陰肝經|章門|ㄓㄇ|募|健脾:.5,疏肝:.3
足厥陰肝經|期門|ㄑㄇ|募|疏肝:.8,行氣:.5
督脈|長強|ㄔㄑ|絡|安神:.2
督脈|命門|ㄇㄇ||溫陽:1
督脈|大椎|ㄉㄓ||清熱:.8,通頸:.5
督脈|風府|ㄈㄈ||通頸:.8
督脈|百會|ㄅㄏ||升提:1
督脈|上星|ㄕㄒ||明目:.5,清熱:.3
督脈|神庭|ㄕㄊ||安神:.8
任脈|關元|ㄍㄩ|募|補氣:.8,溫陽:.8
任脈|氣海|ㄑㄏ||補氣:1
任脈|中脘|ㄓㄨ|募|和胃:1,化痰:.5
任脈|鳩尾|ㄐㄨ|絡|安神:.5
任脈|膻中|ㄉㄓ ㄕㄓ|募|行氣:1
經外奇穴|印堂|ㄧㄊ||安神:.8,明目:.3
經外奇穴|太陽|ㄊㄧ|眼周|明目:.5
經外奇穴|魚腰|ㄩㄧ|眼周|明目:.5
經外奇穴|球後|ㄑㄏ|眼周|明目:1
經外奇穴|四神聰|ㄙㄕㄘ||安神:1
經外奇穴|翳明|ㄧㄇ||明目:.8,安神:.3
經外奇穴|安眠|ㄢㄇ||安神:1`;
const ACU=ACU_SRC.trim().split('\n').map(l=>{ const [j,n,zy,t,e]=l.split('|'), ef={};
  (e||'').split(',').filter(Boolean).forEach(x=>{ const [a,b]=x.split(':'); ef[a]=+b; });
  return {k:n,n,j,zy:zy.split(' ').filter(Boolean),t:t.split(' ').filter(Boolean),e:ef}; });
const ACU_F=[['全部',()=>true],['五輸穴',a=>a.t.some(x=>'井滎輸經合'.includes(x))],['原穴',a=>a.t.includes('原')],['絡穴',a=>a.t.includes('絡')],['郄穴',a=>a.t.includes('郄')],['募穴',a=>a.t.includes('募')],['背俞',a=>a.t.includes('背俞')],['眼周',a=>a.t.includes('眼周')]];
let acuF='全部', acuQ='', acuHi=0;
function acuList(){ const f=ACU_F.find(x=>x[0]===acuF)[1], q=acuQ, zy=isZY(q);
  return MERID.flatMap(m=>ACU.filter(a=>a.j===m&&f(a)&&(!q||(zy?a.zy.some(z=>z.startsWith(q)):a.n.includes(q))))); }
function acuExact(){ const L=acuList(), i=L.findIndex(a=>a.zy.includes(acuQ)||a.n===acuQ); return i<0?0:i; }
function acuHTML(){
  const L=acuList(); acuHi=Math.min(acuHi,Math.max(0,L.length-1));
  const chip=a=>`<button data-acu="${a.k}" class="${S.rx.acu.has(a.k)?'on':''} ${acuQ&&L[acuHi]===a?'hi':''}" title="${a.t.join('、')}">${a.n}${a.t.length?`<sup>${a.t.filter(x=>x!=='眼周').join('')}</sup>`:''}</button>`;
  const html=(acuMsg?`<p class="warn" id="acuMsg">${acuMsg}</p>`:'')+MERID.filter(m=>L.some(a=>a.j===m)).map(m=>`<div class="mer"><b>${m}</b><span class="chips">${L.filter(a=>a.j===m).map(chip).join('')}</span></div>`).join('');
  return html||'<span class="blank">找不到符合的穴位</span>';
}
let acuMsg='';   // 病例檔可設 CASE.lockAcu(穴)：回傳文字＝師父攔下，不能取
function acuToggle(k){ acuMsg=!S.rx.acu.has(k)&&CASE.lockAcu&&CASE.lockAcu(ACU.find(a=>a.k===k))||''; if(acuMsg) return; S.rx.acu.has(k)?S.rx.acu.delete(k):S.rx.acu.add(k); }
function bindAcu(){ $$('#hisFull [data-acu]').forEach(b=>b.onclick=()=>{ acuToggle(b.dataset.acu); renderHIS(); }); }
function bindAcuQ(){
  const q=$('#acuQ'); if(!q) return;
  const redraw=()=>{ $('#acuList').innerHTML=acuHTML(); bindAcu(); };
  q.oninput=e=>{ if(e.isComposing) return; const v=zyNorm(q.value); if(v!==q.value) q.value=v; acuQ=v; acuHi=acuExact(); redraw(); };
  q.addEventListener('compositionend',()=>{ acuQ=zyNorm(q.value); q.value=acuQ; acuHi=acuExact(); redraw(); });
  q.onkeydown=e=>{ const L=acuList();
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); acuHi=Math.max(0,Math.min(L.length-1,acuHi+(e.key==='ArrowDown'?1:-1))); redraw(); }
    else if(e.key==='Enter'&&!e.isComposing){ e.preventDefault(); if(acuQ&&L[acuHi]){ acuToggle(L[acuHi].k); acuQ=''; acuHi=0; renderHIS(); $('#acuQ').focus(); } }
    else if(e.key==='Escape'){ acuQ=''; acuHi=0; q.value=''; redraw(); } };
}
function ordersNow(){ return ORDERS.filter(o=>(!o.v2||S.visit===2)&&(!o.show||o.show())); }
function hisRX(){
  const cats=['全部','複方','疏肝理氣','活血','利水','清熱','平肝明目','化痰','安神','解表','補氣','養血','滋陰補腎','止血','溫裡'];
  const tot=S.rx.items.reduce((a,i)=>a+(+i.dose||0),0);
  return `<div class="grid">
   <div>
     <h4>藥櫃（科學中藥）</h4>
     <div style="margin:0 0 6px"><input type="search" id="cabQ" autocomplete="off" placeholder="注音字首（ㄒㄧㄙ＝逍遙散）或藥名，按 Enter 加入" value="${cabQ}" style="width:100%;font-size:16px"></div>
     <div class="tip" style="margin-bottom:6px">輸入每個字注音的第一個符號。英數模式下直接按大千注音鍵即可（例：v u n ＝ ㄒㄧㄙ）。↑↓ 選擇，Enter 加入，Esc 清除。</div>
     <div class="chips">${cats.map(c=>`<button data-cat="${c}" class="${cabCat===c?'on':''}">${c}</button>`).join('')}</div>
     <div class="cab" id="cabList">${cabHTML()}</div>
     <h4 style="margin-top:10px">針灸（依經絡）</h4>
     <div style="margin:0 0 6px"><input type="search" id="acuQ" autocomplete="off" placeholder="穴位注音字首（ㄊㄔ＝太衝）或穴名，Enter 下針／取消" value="${acuQ}" style="width:100%;font-size:16px"></div>
     <div class="chips" style="margin-bottom:4px">${ACU_F.map(([f])=>`<button data-af="${f}" class="${acuF===f?'on':''}">${f}</button>`).join('')}</div>
     <div class="acus" id="acuList">${acuHTML()}</div>
     <div class="tip">右上小字：井滎輸經合＝五輸穴，原、絡、郄、募、背俞。共 ${ACU.length} 穴。</div>
     <h4 style="margin-top:10px">醫囑與衛教</h4>
     ${ordersNow().map(o=>`<label><input type="checkbox" data-ord="${o.k}" ${S.rx.orders.has(o.k)?'checked':''}> ${o.t}</label>`).join('')}
   </div>
   <div>
     <h4>處方（每日量，分三次飯後服）</h4>${S.visit===2?'<div class="tip" style="margin-bottom:4px">已帶入上次處方。依這次的變化增刪、改劑量。</div>':''}
     <table class="rxt"><tr><th>品項</th><th>每日 g</th><th></th></tr>
       ${S.rx.items.map((it,i)=>{const d=DRUGS.find(x=>x.k===it.k); return `<tr class="${d.f?'fxrow':''}"><td>${d.n}${d.f?' <span class="tag">複方</span>':''}</td><td><input type="number" min="0.2" max="12" step="0.1" value="${it.dose}" data-dose="${i}"></td><td><button data-del="${i}" style="font-size:12px;padding:1px 8px">刪</button></td></tr>`;}).join('')||'<tr><td colspan="3" class="blank">從左邊藥櫃點藥或輸入注音加入（複方排上面，單味藥依序往下）</td></tr>'}
       <tr><th>合計</th><th>${tot.toFixed(1)} g／日</th><th></th></tr></table>
     ${S.rx.acu.size?`<div style="margin:6px 0">針：${ACU.filter(a=>S.rx.acu.has(a.k)).map(a=>a.n).join('、')}</div>`:''}
     <div style="margin:6px 0">天數 <select id="days">${(CASE.days?CASE.days.opt:[7,14]).map(d=>`<option ${S.rx.days===d?'selected':''}>${d}</option>`).join('')}</select> 天</div>
     ${$('#easy').checked?`<h4 style="margin-top:8px">藥力分析 <span class="tag d">入門提示．AI草稿</span></h4>${analysisHTML(analyze())}`:''}
     <div style="margin-top:12px;text-align:right"><button class="btn2 big" id="send">${S.visit===2?'回診處方開好，進入治療作戰':'處方開好，進入治療作戰'}</button></div>
     ${S.visit===2&&Object.values(REV).some(c=>c.noRx)?'<p class="tip">如果覺得今天不該開方，可以把處方和穴位都拿掉再送出。</p>':''}
     <p id="sendMsg" class="warn"></p>
   </div></div>`;
}
function bindCab(){ $$('#hisFull [data-add]').forEach(b=>b.onclick=()=>{ rxAdd(b.dataset.add); renderHIS(); }); }
function bindCabQ(){
  const q=$('#cabQ'); if(!q) return;
  q.oninput=e=>{ if(e.isComposing) return; const v=zyNorm(q.value); if(v!==q.value) q.value=v; cabQ=v; cabHi=cabExact(); $('#cabList').innerHTML=cabHTML(); bindCab(); };
  q.addEventListener('compositionend',()=>{ cabQ=zyNorm(q.value); q.value=cabQ; cabHi=cabExact(); $('#cabList').innerHTML=cabHTML(); bindCab(); });
  q.onkeydown=e=>{ const L=cabList();
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); cabHi=Math.max(0,Math.min(L.length-1,cabHi+(e.key==='ArrowDown'?1:-1))); $('#cabList').innerHTML=cabHTML(); bindCab(); }
    else if(e.key==='Enter'&&!e.isComposing){ e.preventDefault(); if(cabQ&&L[cabHi]){ rxAdd(L[cabHi].k); cabQ=''; cabHi=0; renderHIS(); $('#cabQ').focus(); } }
    else if(e.key==='Escape'){ cabQ=''; cabHi=0; q.value=''; $('#cabList').innerHTML=cabHTML(); bindCab(); } };
}
function analyze(only){
  const p={}, gui={}; let hw=0, hs=0;
  const items=only?S.rx.items.filter(i=>only.includes('d:'+i.k)):S.rx.items, acus=only?[...S.rx.acu].filter(k=>only.includes('a:'+k)):[...S.rx.acu];
  items.forEach(it=>{ const d=DRUGS.find(x=>x.k===it.k); const w=Math.min((+it.dose||0)/d.std,1.6);
    Object.entries(d.e).forEach(([k,v])=>p[k]=(p[k]||0)+v*w);
    d.gui.forEach(g=>gui[g]=(gui[g]||0)+w); hw+=w; hs+=d.heat*w; });
  acus.forEach(k=>{ const a=ACU.find(x=>x.k===k); Object.entries(a.e).forEach(([t,v])=>p[t]=(p[t]||0)+v); });
  const cov={}; let num=0, den=0;
  Object.entries(NEED).forEach(([k,n])=>{ cov[k]=(p[k]||0)/n; num+=n*Math.min(cov[k],1); den+=n; });
  const flags=Object.entries(AVOID).filter(([k,a])=>(p[k]||0)>a.max).map(([k])=>k);
  const tot=items.reduce((a,i)=>a+(+i.dose||0),0);
  return {p,cov,score:den?num/den:0,flags,heat:hw?hs/hw:0,gui,tot};
}
function analysisHTML(A){
  const row=(k,v,need,bad)=>{ const max=Math.max(need*1.6,3.5), w=Math.min(v/max*100,100);
    return `<div class="r"><span>${k}</span><div class="track"><div class="fill ${bad?'bad':''}" style="width:${w}%"></div>${need?`<div class="need" style="left:${need/max*100}%"></div>`:''}</div><span>${v.toFixed(1)}${need?'／'+need:''}</span></div>`; };
  const g=Object.entries(A.gui).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([k])=>k).join('、')||'無';
  const hx=Math.max(-2,Math.min(2,A.heat));
  return `<div class="bars">
    ${Object.entries(NEED).map(([k,n])=>row(k,A.p[k]||0,n,false)).join('')}
    <div style="margin:6px 0 2px;color:#a8302a">要避開</div>
    ${Object.entries(AVOID).map(([k,a])=>row(k,A.p[k]||0,a.max,(A.p[k]||0)>a.max)).join('')}
    <div style="margin-top:6px">整張方的寒熱：${hx<-.8?'偏寒':hx<-.2?'微涼':hx<=.3?'平':hx<=.8?'微溫':'偏熱'}</div><div class="meter"><i style="left:calc(${(hx+2)/4*100}% - 2px)"></i></div>
    <div style="margin-top:6px">歸經集中在：${g}</div>
    <div style="margin-top:4px">病機吻合度：<b>${Math.round(A.score*100)}%</b>　合計 ${A.tot.toFixed(1)} g／日${A.tot>20?'<span class="warn">（偏重）</span>':''}</div>
    <div class="blank" style="margin-top:4px">黑線是這位病人需要的量。作用分數是 AI 草稿，要佑彥定。</div></div>`;
}
function bindHIS(){
  bindBJ();
  $$('#hisFull [data-dx]').forEach(s=>s.onchange=()=>{ S.dx[s.dataset.dx]=s.value; });
  $$('#hisFull [data-cat]').forEach(b=>b.onclick=()=>{ cabCat=b.dataset.cat; renderHIS(); });
  bindCabQ(); bindCab();
  $$('#hisFull [data-del]').forEach(b=>b.onclick=()=>{ S.rx.items.splice(+b.dataset.del,1); renderHIS(); });
  $$('#hisFull [data-dose]').forEach(inp=>inp.onchange=()=>{ S.rx.items[+inp.dataset.dose].dose=Math.max(.2,+inp.value||.5); renderHIS(); });
  bindAcuQ(); bindAcu(); $$('#hisFull [data-af]').forEach(b=>b.onclick=()=>{ acuF=b.dataset.af; renderHIS(); });
  $$('#hisFull [data-ord]').forEach(c=>c.onchange=()=>{ c.checked?S.rx.orders.add(c.dataset.ord):S.rx.orders.delete(c.dataset.ord); });
  const d=$('#days'); if(d) d.onchange=()=>{ S.rx.days=+d.value; };
  const s=$('#send'); if(s) s.onclick=send;
}
$('#easy').onchange=()=>{ if($('#ovlHIS').classList.contains('show')) renderHIS(); };

/* =================== 治療作戰：處方裡的每味藥、每一針都是一支部隊 =================== */
// 規則取自佑彥講座（用藥就是用兵；清、通、補；關卡路徑；先病性再病位；先通再補；往上壅忌升提；主攻先後）。處方裡的藥與針全部上場，玩家決定出兵順序。
// 係數與初始狀態是 AI 草稿，待佑彥審。

const EFX_TXT0={疏肝:'鬆全身鬱滯',舒筋:'柔筋',行氣:'通胸口',通頸:'開頸部',活血:'化瘀，通顱底與眼',利水:'消眼脹',安神:'安神',
  升提:'往上提',滋膩:'滋膩',補氣:'補',養血:'補',滋陰:'補',健脾:'健脾',明目:'明目',清熱:'清熱',平肝:'平肝',化痰:'化痰',和胃:'和胃',解表:'解表散風',溫陽:'溫陽',止血:'止血'};
const EFX_TXT=Object.assign({},EFX_TXT0,BT0.efx||{});
function btUnits(){
  const u=[];
  S.rx.items.forEach(it=>{ const d=DRUGS.find(x=>x.k===it.k), w=Math.min((+it.dose||0)/d.std,1.6), e={};
    Object.entries(d.e).forEach(([k,v])=>e[k]=v*w);
    u.push({id:'d:'+d.k,n:d.n,cost:d.f?2:1,tag:d.f?'主方':'藥',e}); });
  S.rx.acu.forEach(k=>{ const a=ACU.find(x=>x.k===k), e={}; Object.entries(a.e).forEach(([t,v])=>e[t]=v*1.5);
    u.push({id:'a:'+k,n:a.n,cost:1,tag:'針',e}); });
  u.forEach(x=>{ const e=x.e, tong=(e.疏肝||0)+(e.行氣||0)+(e.通頸||0)+(e.活血||0)+(e.舒筋||0)+(e.安神||0)*.5,
      qing=(e.利水||0)+(e.清熱||0)+(e.化痰||0), bu=(e.補氣||0)+(e.養血||0)+(e.滋陰||0)+(e.健脾||0)+(e.溫陽||0);
    x.type=(e.升提||0)>=1.5?'sheng':[['tong',tong],['qing',qing],['bu',bu]].sort((a,b)=>b[1]-a[1])[0][0];
    x.d=Object.entries(e).filter(([k,v])=>v>=.5).sort((a,b)=>b[1]-a[1]).map(([k])=>EFX_TXT[k]||k).filter((t,i,a)=>a.indexOf(t)===i).slice(0,4).join('、'); });
  return u;
}
function btFresh(){ const st=S.btStart||BT0; S.bt={yu:st.yu,ap:BT0.ap,nodes:st.nodes.map(n=>({...n,jam:false})),units:btUnits(),played:[],log:[],bad:new Set(),fl:[],early:[]}; }
function btN(k){ return S.bt.nodes.find(n=>n.k===k); }
function btPlay(u){
  // 通用作戰規則；每位病人的關卡、全身病性、特殊規則寫在病例檔的 BT0。
  const B=S.bt, e=u.e, m=[], G=BT0.glob, low=BT0.discIf?BT0.discIf(B):B.yu>=(BT0.discAt||2), disc=low?.5:1;
  const dec=(k,amt,f)=>{ f=f||'du'; const n=btN(k); if(!n) return false; const b=n[f]; n[f]=Math.max(0,n[f]-amt); if(b-n[f]>.05){ if(f==='du') n.jam=false; B.fl.push(k); return true; } return false; };
  const sum=ks=>ks.reduce((a,k)=>a+(e[k]||0),0);
  const local=sum(BT0.localKeys||[])>=.8;
  if(local&&low&&!((G.main?(e[G.main]||0):sum(Object.keys(G.keys)))>=(G.mainMin||1.5))) B.early.push(u.n);
  const yuA=Object.entries(G.keys).reduce((a,[k,w])=>a+(e[k]||0)*w,0);
  if(yuA>=.1){ B.yu=Math.max(0,B.yu-yuA); m.push(G.msg); }
  (BT0.eff||[]).forEach(r=>{ if((e[r.k]||0)<r.min) return;
    let any=false; r.dec.forEach(([nk,f,fld,useDisc])=>{ if(dec(nk,e[r.k]*f*(useDisc?disc:1),fld)) any=true; });
    if(r.msg&&(r.always||any)) m.push(r.msg); });
  if(local&&disc<1&&BT0.discMsg) m.push(`<span class="warn">${BT0.discMsg}</span>`);
  const below=B.nodes.filter(n=>n.k!=='eye'&&n.du>=1.5);
  if((e.升提||0)>=.5&&BT0.up!=='none'){
    if(BT0.up==='block'&&below.length){ below.forEach(n=>{ n.du=Math.min(3,n.du+.5); n.jam=true; B.fl.push(n.k); }); const ey=btN('eye'); ey.du=Math.min(3,ey.du+.6); B.fl.push('eye'); B.bad.add('up');
      m.push(`<span class="warn">氣血被往上提，卻卡在${below.map(n=>n.n).join('、')}，那一關塞住了，眼更脹。${BT0.upWhy||''}</span>`); }
    else { dec('eye',e.升提*.3,'xu'); m.push(BT0.upOk||'路已經開了，往上提的力量把氣血送到眼睛。'); }
  }
  const bu=(e.補氣||0)+(e.養血||0)+(e.滋陰||0)+(e.溫陽||0);
  const gz=BT0.greasy||{}, gBlock=gz.when==='glob'?B.yu>=(gz.at||2):below.length>0, gNode=gz.node?btN(gz.node):below[0];
  if((e.滋膩||0)>=(gz.min||.5)&&gBlock&&gNode){ gNode.jam=true; gNode.du=Math.min(3,gNode.du+.5); B.fl.push(gNode.k); B.bad.add('greasy');
    m.push(`<span class="warn">${(gz.msg||'路還沒開就補，滋膩的藥堵在{n}。先通再補。').replace('{n}',gNode.n)}</span>`); }
  else if(bu>=1&&bu>(e.疏肝||0)+(e.行氣||0)+(e.活血||0)&&!((e.升提||0)>=.5&&below.length&&BT0.up==='block')){ if(below.length&&!BT0.buThrough) m.push('路還沒開，補的力量送不上去。'); else if(dec('eye',bu*(BT0.buEye||.2),'xu')) m.push(BT0.buMsg||'路通了，補進去的送到了眼睛。'); }
  if(S.fire&&(e.清熱||0)>=.8){ B.yu=Math.max(0,B.yu-e.清熱*.12); m.push(BT0.fireMsg||'鬱久化出的火清掉一些'); }
  else if((e.清熱||0)>=(BT0.cold?BT0.cold.min:1.5)){ if(BT0.cold&&BT0.cold.glob){ B.yu=Math.min(3,B.yu+BT0.cold.glob); B.bad.add('coldhit'); } m.push(BT0.cold?`<span class="warn">${BT0.cold.msg}</span>`:'清熱的藥使不上力。'); }
  if(BT0.after) BT0.after(u,B,m,{dec,below,disc});
  if(!m.length) m.push('這一兵在這條路上用不上力。');
  B.ap-=u.cost; B.played.push(u.id); B.log.push(`<b>${u.n}</b>：${m.join('；')}`);
}
function pips2(v,cls){ return `<span class="pips ${cls}">`+[0,1,2].map(i=>`<i class="${v>=i+.5?'on':''}"></i>`).join('')+'</span>'; }
function openBattle(){ btFresh(); $('#ovlBT').classList.add('show'); renderBT(); hud(); }
function renderBT(){
  const B=S.bt, easy=$('#easy').checked;
  $('#btBody').innerHTML=`<div class="bt">
   <div class="lead">${S.visit===2?'<b>回診作戰</b>：上次結束時的關卡狀態，過了'+(CASE.gap||'一週')+'有些又回堵了一點。':''}${BT0.lead}黑點是「堵」，黃點是「虛」。你處方裡的每一味藥、每一針都是一支部隊，全部都會上場；你要決定的是<b>出兵的先後</b>（先攻哪裡、後補哪裡），順序會影響效果。</div>
   <div class="grid2">
    <div>
     <div class="btm">${BT0.yuName}${pips2(B.yu,BT0.glob.kind||'du')}</div>
     <div class="path">${B.nodes.map(n=>`<div class="node ${n.k==='eye'?'eye':''} ${n.jam?'jam':''}" data-k="${n.k}"><div class="dot">${n.n}</div>
       <div class="st">堵${pips2(n.du,'du')}　虛${pips2(n.xu,'xu')}${n.jam?'　<b class="warn">塞住</b>':''}</div></div>`).join('')}</div>
    </div>
    <div>
     <div class="units">${B.units.map(u=>{ const used=B.played.includes(u.id);
       return `<button class="unit ${u.type}" data-u="${u.id}" ${used||B.done?'disabled':''}><b><span class="tag">${u.tag}</span>${u.n}${used?`<span class="cost">${B.played.indexOf(u.id)+1}</span>`:''}</b>${u.d||'（作用不明顯）'}${used?'<span class="used">已出兵</span>':''}</button>`; }).join('')||'<p class="blank">處方是空的。</p>'}</div>
     <ul class="rules">${easy?BT0.rules.map(r=>`<li>${r}</li>`).join(''):'<li>規則要自己摸索；開「入門提示」會列出規則。</li>'}</ul>
     <div class="log">${B.log.length?B.log.map(t=>`<p>・${t}</p>`).join(''):(S.visit===2?`<p>${CASE.alt}又坐上診療椅。這次的處方，你要怎麼排？</p>`:`<p>${BT0.log0}</p>`)}</div>
     <div class="row"><button id="btBack" ${B.played.length?'disabled':''}>回處方修改</button><button id="btUndo" ${B.played.length?'':'disabled'}>全部重排</button><button class="go" id="btEnd" ${B.played.length<B.units.length?'disabled':''}>${B.played.length<B.units.length?'還有 '+(B.units.length-B.played.length)+' 支部隊沒出兵':'結束這次門診，等回診'}</button></div>
     <p class="tip aid">作戰規則與係數是 AI 草稿，待佑彥審。</p>
    </div></div></div>`;
  B.fl.forEach(k=>{ const el=$(`#btBody .node[data-k="${k}"] .st`); if(el) el.classList.add('flash'); }); B.fl=[];
  $$('#btBody [data-u]').forEach(b=>b.onclick=()=>{ const u=B.units.find(x=>x.id===b.dataset.u); btPlay(u); renderBT(); const l=$('#btBody .log'); l.scrollTop=1e5; });
  $('#btBack').onclick=()=>{ $('#ovlBT').classList.remove('show'); S.bt=null; S.hisTab='rx'; openHIS(); };
  $('#btUndo').onclick=()=>{ btFresh(); renderBT(); };
  $('#btEnd').onclick=()=>{ if(B.played.length<B.units.length||tutStop('battle')) return; B.done=true; $('#ovlBT').classList.remove('show'); S.visit===2?finishVisit2():finishVisit(); };
}
function btReview(R){
  const B=S.bt, order=B.played.map(id=>B.units.find(u=>u.id===id).n), skip=B.units.filter(u=>!B.played.includes(u.id)).map(u=>u.n);
  const st=B.nodes.map(n=>`${n.n} 堵 ${n.du.toFixed(1)}${n.jam?'（塞住）':''}${n.xu>=.5?'、虛 '+n.xu.toFixed(1):''}`).join('、');
  const tips=BT0.tips(B);
  return `<div class="sec"><h3>四之二、治療作戰</h3>
    <p>出兵順序：${order.join(' → ')||'（沒有出兵）'}${skip.length?'；這次沒用：'+skip.join('、'):''}</p>
    <p>結束時：${BT0.glob.short} ${B.yu.toFixed(1)}／3；${st}</p>
    ${tips.length?'<ul>'+tips.map(t=>`<li class="no-t">${t}</li>`).join('')+'</ul>':`<p class="ok-t">${BT0.okMsg}</p>`}
    <p>師父：${BT0.master}</p>
    <p class="tip aid">（作戰規則與師父的話是 AI 草稿，待審）</p></div>`;
}
/* =================== 送出、回診、講評 =================== */
function send(){
  if(S.visit===2) return send2();
  const miss=Object.keys(DXO).filter(k=>!S.dx[k]);
  if(miss.length){ $('#sendMsg').textContent='「診斷」還有沒選的：'+miss.map(k=>DXO[k].n).join('、'); return; }
  if(!bjDone()){ $('#sendMsg').textContent='「病機板」四個要素的結論還沒填完。'; return; }
  if(!S.rx.items.length&&!S.rx.acu.size){ $('#sendMsg').textContent='處方是空的：至少開一味藥或一個穴位。'; return; }
  if(S.phase!=='free') return;
  if(tutStop('send')){ $('#sendMsg').textContent=TUT_MSG; return; }
  $('#ovlHIS').classList.remove('show'); openBattle();
}
function finishVisit(){
  S.result=judge(); $('#ovlHIS').classList.remove('show'); S.phase='leave'; $('#stage').classList.remove('free'); $('#pat').classList.remove('free'); hud();
  const er=ORDERS.some(o=>o.er&&S.rx.orders.has(o.k)), L=er?CASE.leave.er:CASE.leave.ok;
  const now=ORDERS.filter(o=>o.now&&S.rx.orders.has(o.k)).flatMap(o=>o.now);   // 說錯的話：師父當場說明
  talk([...now,{who:'doc',t:L[0].replace('{days}',S.rx.days)},{who:'pat',face:CASE.faces.talk,t:L[1]}],()=>{
    const p=$('#pat'); p.className='fig leave'; $('#more').hidden=true; $('#acts').hidden=true;
    setTimeout(()=>{ $('#fade').textContent=[...(CASE.gap||'一週')+'後'].join(' '); $('#fade').classList.add('show');
      setTimeout(()=>{ p.className='fig'; $('#fade').classList.remove('show'); startDay2(); },1800); },2300);
  });
}
function judge(){
  const B=S.bt, A=analyze(B.played), O=S.rx.orders, R={A,notes:[]};
  R.stop=ORDERS.some(o=>o.fatal&&O.has(o.k)); R.er=ORDERS.some(o=>o.er&&O.has(o.k));
  R.mustMiss=ORDERS.filter(o=>o.must&&!O.has(o.k));
  R.good=ORDERS.filter(o=>o.good&&O.has(o.k)).length; R.badO=ORDERS.filter(o=>o.bad&&!o.fatal&&!o.er&&O.has(o.k));
  R.dxOk={}; Object.entries(DXO).forEach(([k,d])=>R.dxOk[k]=S.dx[k]===d.r?1:(d.half&&S.dx[k]===d.half?.5:0));
  R.up=B.bad.has('up'); R.greasy=B.bad.has('greasy'); R.cold=A.flags.includes('清熱');
  const jam=B.nodes.some(n=>n.jam);
  R.heavy=A.tot>20; R.bj=bjScore();
  const fo=ORDERS.find(o=>o.fatal&&O.has(o.k)), pre=CASE.preOut&&CASE.preOut(R,B,A);   // 致命醫囑可指定自己的結果（out）；病例檔可設優先判定的結果
  if(R.stop) R.out=fo.out||'stop'; else if(pre) R.out=pre; else if(R.er) R.out='er'; else if(R.up) R.out='up'; else if(R.greasy) R.out='greasy'; else if(R.cold||B.bad.has('coldhit')) R.out='cold';
  else { R.pen=CASE.pen?CASE.pen(R,B,A):null; R.out=CASE.judgeOut(R,B,A,jam); }
  if(CASE.pen&&!R.pen) R.pen=CASE.pen(R,B,A);   // 病例檔可設額外扣分（例如沒問用藥就開活血藥）
  return R;
}

/* =================== 病歷室：你的病歷與師父的示範病歷並排 =================== */
// 示範病歷的四診、報告、四要素、診斷、加減取自病例庫已審內容與上面的答案；處方劑量、作戰順序、師父的話是 AI 草稿。

function gradeDiv(g){ return CASE.tutor?'<div class="grade tutg">完成教學</div>':`<div class="grade">${g}</div>`; }
function rvList(a){ return a.length?'<ul>'+a.map(t=>`<li>${t}</li>`).join('')+'</ul>':'<span class="blank">（空白）</span>'; }
function rvStat(v){ return v>=.99?'ok':v>0.4?'half':'no'; }
function chartRows(R){
  const A=R.A, B=S.bt, rows=[];
  const found=Object.keys(CLUES).filter(k=>S.clues.has(k)), miss=Object.keys(CLUES).filter(k=>!S.clues.has(k));
  const nC=Object.keys(CLUES).length;
  rows.push({n:'四診',st:found.length>=nC-1?'ok':found.length>=nC/2?'half':'no',
    mine:['望','聞','問','切'].map(c=>{ const r=S.rec.filter(x=>x.cat===c); return `<p><b>${c}</b>　${r.map(x=>x.text).join('；')||'<span class="blank">沒有紀錄</span>'}</p>`; }).join(''),
    demo:Object.entries(DEMO.sz).map(([c,t])=>`<p><b>${c}</b>　${t}</p>`).join(''),
    say:miss.length?`線索找到 ${found.length}／${nC}。漏了：${miss.map(k=>CLUES[k].t).join('；')}。${CASE.rv.clueMiss}`:CASE.rv.clueAll});
  const seen=[...S.reports];
  const nR=CASE.repTabs.length;
  rows.push({n:'報告',st:seen.length===nR?'ok':seen.length>=nR/2?'half':'no',
    mine:rvList(seen.map(k=>REP_NOTE[k])), demo:DEMO.rep,
    say:seen.length===nR?CASE.rv.repAll:`只看了 ${seen.length} 份。${CASE.rv.repPart}`});
  const bv=BJK.map(c=>R.bj.concl[c]), bavg=bv.reduce((a,b)=>a+b,0)/bv.length, bbad=BJK.find(c=>R.bj.concl[c]<.99);
  rows.push({n:'病機四要素',st:rvStat(bavg),
    mine:BJK.map(c=>`<p><b>${BJ[c].n}</b>　${bjVal(c).join('、')||'<span class="blank">未填</span>'}</p>`).join(''),
    demo:BJK.map(c=>`<p><b>${BJ[c].n}</b>　${BJ[c].r.join('、')}</p>`).join(''),
    say:bbad?BJTALK[bbad]:CASE.rv.bjAll});
  const dv=Object.values(R.dxOk), davg=dv.reduce((a,b)=>a+b,0)/dv.length;
  rows.push({n:'診斷',st:rvStat(davg),
    mine:Object.keys(DXO).map(k=>`<p><b>${DXO[k].n}</b>　${S.dx[k]||'—'}${R.dxOk[k]===1?'':' ✗'}</p>`).join(''),
    demo:Object.keys(DXO).map(k=>`<p><b>${DXO[k].n}</b>　${DXO[k].r}</p>`).join(''),
    say:davg>=.99?CASE.rv.dxOk:CASE.rv.dxNo});
  const tips=Object.keys(NEED).filter(k=>(A.cov[k]||0)<.6).map(k=>TIPS[k]), flags=A.flags.map(k=>AVOID[k].why);
  rows.push({n:'處方',st:flags.length||R.pen?'no':A.score>=.7?'ok':A.score>=.4?'half':'no',
    mine:`<p>${S.rx.items.map(i=>DRUGS.find(d=>d.k===i.k).n+' '+i.dose+'g').join('、')||'（沒開藥）'}</p><p>針：${[...S.rx.acu].map(k=>ACU.find(a=>a.k===k).n).join('、')||'（無）'}</p><p class="tip">病機吻合度 ${Math.round(A.score*100)}%</p>`,
    demo:`<p>${DEMO.rx.join('、')}（${CASE.days?CASE.days.def:7} 天）</p><p>針：${DEMO.acu.join('、')||'（不扎針）'}</p><p class="tip">${DEMO.rxNote}</p>`,
    say:(R.pen?R.pen.t:'')+(flags[0]||(R.pen?'':tips[0]||CASE.rv.rxOk))});
  const order=B.played.map(id=>B.units.find(u=>u.id===id).n);
  rows.push({n:'治療作戰',st:R.out==='best'?'ok':R.out==='mid'?'half':'no',
    mine:`<p>${order.join(' → ')||'（沒有出兵）'}</p>`, demo:`<p>${DEMO.order.join(' → ')}</p>`,
    say:BT0.tips(B)[0]||(R.out==='best'?CASE.rv.btBest:CASE.rv.btMid)});
  const O=S.rx.orders;
  rows.push({n:'醫囑衛教',st:(R.stop||R.er||R.mustMiss.length||R.badO.length)?'no':R.good>=2?'ok':'half',
    mine:rvList(ORDERS.filter(o=>O.has(o.k)).map(o=>o.t)), demo:rvList(DEMO.orders.map(k=>ORDERS.find(o=>o.k===k).t)),
    say:R.stop?CASE.rv.stop:R.er?CASE.rv.er:R.mustMiss.length?'沒交代：'+R.mustMiss.map(o=>o.t).join('；')+'。安全的話一定要說。':R.badO.length?R.badO.map(o=>o.why||'這一項不該交代：'+o.t).join(''):CASE.rv.orderOk});
  return rows;
}
function chartWrap(R,grade,hdr,pts,detail,day){
  const rows=chartRows(R), ic={ok:'✓',half:'△',no:'✗'};
  const chart=`<div class="review rv">
    ${gradeDiv(grade)}<h2>${hdr}</h2>
    <p class="tip">左邊是你今天寫的病歷，右邊是師父的示範病歷。不一樣的地方，師父逐項講。</p>
    <table class="cmp"><tr><th></th><th>你的病歷</th><th>師父的示範病歷</th></tr>
    ${rows.map(r=>`<tr class="${r.st}"><th><span class="ic">${ic[r.st]}</span>${r.n}</th><td>${r.mine}</td><td class="demo">${r.demo}</td></tr>
      <tr class="say ${r.st}"><td colspan="3"><b>師父</b>${r.say}</td></tr>`).join('')}</table>
    <p class="tip"><span class="aid">示範病歷的處方劑量、作戰順序與師父的話是 AI 草稿，待佑彥審。</span>${CASE.tutor?'':`總分 ${pts}。`}</p></div>`;
  return `<div class="rvtabs">${day?'<button data-rv="day" class="on">門診一日</button>':''}<button data-rv="chart" class="${day?'':'on'}">${day?'初診．':''}並排病歷</button><button data-rv="detail">${day?'初診．':''}逐項細節</button></div>
    ${day?`<div id="rvDay">${day}</div>`:''}<div id="rvChart" ${day?'hidden':''}>${chart}</div><div id="rvDetail" hidden>${detail}</div>`;
}
function bindRV(){ const pane={day:'#rvDay',chart:'#rvChart',detail:'#rvDetail'};
  $$('#reviewBody [data-rv]').forEach(b=>b.onclick=()=>{ $$('#reviewBody [data-rv]').forEach(x=>{ x.classList.toggle('on',x===b); const el=$(pane[x.dataset.rv]); if(el) el.hidden=x!==b; }); $('#reviewBody').scrollTop=0; }); }
function openReview(){
  const day=S.day2&&S.day2.wen.r2?dayReviewHTML():'';
  const keep=S.day2?{rx:S.rx,bt:S.bt}:null; if(keep){ S.rx=S.v1.rx; S.bt=S.v1.bt; }
  const R=S.result, A=R.A;
  const found=Object.keys(CLUES).filter(k=>S.clues.has(k)), miss=Object.keys(CLUES).filter(k=>!S.clues.has(k));
  const dxPts=Object.values(R.dxOk).reduce((a,b)=>a+b,0);
  let pts=found.length*2 + S.reports.size*2 + R.bj.pts + dxPts*5 + A.score*25 + R.good*2 - R.mustMiss.length*6 - (R.up||R.greasy||R.cold||R.out==='blood'||R.out==='hot'?10:0) - (R.stop?40:0) - (R.er?10:0) - R.badO.length*4 - (R.pen?R.pen.pts:0);
  pts+=(R.out==='best'?8:R.out==='mid'?3:0); pts=Math.max(0,Math.round(pts)); let grade=R.stop?'丁':pts>=85?'甲':pts>=65?'乙':pts>=45?'丙':'丁'; const cap=CASE.cap&&CASE.cap(R); if(cap&&'甲乙丙丁'.indexOf(cap)>'甲乙丙丁'.indexOf(grade)) grade=cap;   // 病例檔可設評等上限（安全沒過關）
  const hdr=CASE.rv.hdr[R.out];
  const dxRow=k=>{ const d=DXO[k], v=R.dxOk[k]; return `<li class="${v===1?'ok-t':v?'':'no-t'}">${d.n}：你選「${S.dx[k]}」${v===1?' ✓':v?'（接近）':'，應為「'+d.r+'」'}</li>`; };
  const tips=Object.keys(NEED).filter(k=>(A.cov[k]||0)<.6).map(k=>TIPS[k]);
  const flagTxt=A.flags.map(k=>AVOID[k].why);
  const detail=`<div class="review">
   ${gradeDiv(grade)}<h2>${hdr}</h2>
   <div class="sec"><h3>一、四診：找到 ${found.length}／${Object.keys(CLUES).length} 條線索</h3>
     <ul>${found.map(k=>`<li class="ok-t">${CLUES[k].t}${CLUES[k].L?'（'+LNAME[CLUES[k].L]+'）':''}</li>`).join('')}</ul>
     ${miss.length?`<p>漏掉的：</p><ul>${miss.map(k=>`<li class="no-t">${CLUES[k].t}${CLUES[k].L?'（'+LNAME[CLUES[k].L]+'）':''}</li>`).join('')}</ul>`:''}
     <p>師父：${CASE.rv.clueTalk}</p></div>
   <div class="sec"><h3>二、報告：看了 ${S.reports.size}／${CASE.repTabs.length} 份</h3>
     <p>${CASE.repNote||CASES[CASE.rep].note}</p><p class="tip aid">（AI 草稿，待審）</p></div>
   ${bjReview(R.bj)}
   <div class="sec"><h3>三、辨證</h3><ul>${Object.keys(DXO).map(dxRow).join('')}</ul>
     <p>師父：${CASE.rv.dxTalk}</p></div>
   <div class="sec"><h3>四、處方：病機吻合度 ${Math.round(A.score*100)}%</h3>
     <p>你開的：${S.rx.items.map(i=>DRUGS.find(d=>d.k===i.k).n+' '+i.dose+'g').join('、')||'（沒開藥）'}${S.rx.acu.size?'；針：'+[...S.rx.acu].map(k=>ACU.find(a=>a.k===k).n).join('、'):''}</p>
     ${analysisHTML(A)}
     ${flagTxt.length?'<ul>'+flagTxt.map(t=>`<li class="no-t">${t}</li>`).join('')+'</ul>':''}
     ${tips.length?'<ul>'+tips.map(t=>`<li>${t}</li>`).join('')+'</ul>':'<p class="ok-t">該照顧的方向都照顧到了。</p>'}
     <p class="tip">${CASE.rv.rxRef}</p></div>
   ${btReview(R)}
   <div class="sec"><h3>五、安全與衛教</h3><ul>
     ${R.stop?`<li class="no-t">${CASE.rv.stop}</li>`:''}
     ${R.er?`<li class="no-t">${CASE.rv.er}</li>`:''}
     ${R.pen?`<li class="no-t">${R.pen.t}</li>`:''}
     ${R.mustMiss.map(o=>`<li class="no-t">沒交代：${o.t}</li>`).join('')}
     ${R.badO.map(o=>`<li class="no-t">${o.t}：${o.why||'這一項不該交代。'}</li>`).join('')}
     ${ORDERS.filter(o=>o.good&&S.rx.orders.has(o.k)).map(o=>`<li class="ok-t">${o.t}</li>`).join('')}
     ${[].concat(CASE.rv.warnQ).every(q=>S.asked.includes(q))?`<li class="ok-t">${CASE.rv.warnOk}</li>`:`<li class="no-t">${CASE.rv.warnNo}</li>`}
   </ul><p>師父：衛教的話，要說到他做得到的地方。</p></div>
   ${CASE.tutor?'':`<p class="tip">分數規則與藥力分析都是試玩用的 AI 草稿。總分 ${pts}。</p>`}
  </div>`;
  $('#reviewBody').innerHTML=chartWrap(R,grade,hdr,pts,detail,day); bindRV();
  if(keep){ S.rx=keep.rx; S.bt=keep.bt; }
  $('#ovlReview').classList.add('show'); $('#reviewBody').scrollTop=0;
}
$('#again').onclick=()=>{ $('#btnReset').click(); };


/* ===== 版面：量頂列高度；手機直向時把進度列、對話框、問診選單移到舞台外 ===== */
$$('#stage > .ovl').forEach(o=>document.body.append(o));   // 全螢幕面板移出舞台，不受舞台縮放影響
function fitLayout(){
  const narrow=innerWidth<700&&innerHeight>innerWidth, short=!narrow&&innerHeight<520&&innerWidth>innerHeight, st=$('#stage');
  document.body.classList.toggle('narrow',narrow); document.body.classList.toggle('short',short);
  const hud=$('#hud'), dlg=$('#dlg'), qm=$('#qmenu'), R=document.documentElement.style;
  if(narrow){ if(hud.parentNode===st){ st.before(hud); st.after(dlg); dlg.after(qm); } else if(dlg.parentNode===st){ st.after(dlg); dlg.after(qm); } }
  else if(short){ if(hud.parentNode!==st) $('#fade').before(hud); if(dlg.parentNode===st||dlg.previousElementSibling!==st){ st.after(dlg); dlg.after(qm); } }
  else if(hud.parentNode!==st||dlg.parentNode!==st){ $('#fade').before(hud,qm,dlg); }
  const TH=tutHeight(); R.setProperty('--tut',TH+'px'); R.setProperty('--hh',$('header').offsetHeight+TH+'px');
  if(short){ R.setProperty('--sw',Math.min(innerWidth*.74,(innerHeight-$('header').offsetHeight-TH-10)*16/9)+'px'); }
}
addEventListener('resize',fitLayout); addEventListener('orientationchange',()=>setTimeout(fitLayout,200)); fitLayout();
/* =================== 套用病例 =================== */
function applyCase(){
  document.title='從眼看人：'+CASE.alt; document.body.classList.toggle('rvd',!!CASE.reviewed); $('#btnCall').textContent=CASE.call; $('#patImg').src=faceSrc(CASE.faces.calm); $('#patImg').alt=CASE.alt;
  $('#line').textContent='上午門診。按上方「'+CASE.call+'」。'; $('#caseWho').textContent=CASE.who;
  $$('[data-tab]').forEach(b=>{ b.hidden=!CASE.repTabs.includes(b.dataset.tab); b.classList.toggle('on',b.dataset.tab===CASE.repTabs[0]); });
  $('[data-pt="neck"]').textContent=CASE.neck.tab; AVOID0=AVOID_MAX();
}
applyCase();
/* =================== 初始化 =================== */
hud();
if(location.hash==='#free'){ S.phase='walk'; $('#pat').className='fig seated'; lightUp(); freeMode(); }

/* =================== 門診一日（通用引擎）：一週後的上午門診 ===================
   病人回診（依症狀變化守方或改方，再打一次治療作戰），加上同一天的其他病人。
   每位病人的回診內容、同一天還有誰、評分細節，寫在病例檔「名字-回診.js」的 DAY、REV、REVQ_BASE、OUT2。
   主檔 看診流程.html 要先載入；病例的回診檔最後載入。 */
const DAY_START=9*60;
const COST={walk:3,q:2,look:2,rx:5,treat:10,exam:2,ref:3};
function hm(m){ const t=DAY_START+Math.round(m); return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0'); }
function tick(n){ S.day2.clock+=n; hud(); }

/* ---------- 樣式 ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
#ovlDay .body{padding:14px 18px}
.slip{max-width:760px;margin:0 auto}
.slip table{width:100%;border-collapse:collapse;font-size:15px}
.slip td,.slip th{border-bottom:1px solid #d8d2c4;padding:8px 6px;text-align:left;vertical-align:top}
.slip tr.pick{cursor:pointer} .slip tr.pick:hover td{background:#f4ecd9}
.slip tr.done td{color:#8b8576;text-decoration:line-through}
.slip tr.off td{color:#a39d8e}
.slip .urg{color:#b5523b;font-weight:bold}
.slip h3{margin:6px 0 10px}
.refform fieldset{border:1px solid #cfc6b2;border-radius:6px;margin:0 0 10px;padding:6px 10px}
.refform legend{font-weight:bold;padding:0 4px}
.refform label{display:block;margin:3px 0}
.letter{background:#fffdf6;border:1px solid #d8cfb8;border-radius:6px;padding:12px 14px;margin:8px 0;line-height:1.7}
.dayhud b{font-weight:normal;background:#2c5d57;color:#fff;border-radius:4px;padding:0 6px;margin-right:4px}
.rvq{display:flex;flex-direction:column;gap:6px}
.dirs label{display:block;margin:4px 0}
</style>`);

/* ---------- 版面：掛號單／轉診單用的覆蓋層、回診紀錄分頁 ---------- */
$('#ovlBT').insertAdjacentHTML('afterend',`<div class="ovl paper" id="ovlDay"><div class="top"><b id="dayTitle">今日掛號單</b></div><div class="body" id="dayBody"></div></div>`);
$('#ovlHIS [data-his="rx"]').insertAdjacentHTML('beforebegin','<button data-his="rv" hidden>回診紀錄</button>');
$('#ovlHIS [data-his="rv"]').onclick=()=>{ S.hisTab='rv'; renderHIS(); };

const DIRS=[['守方','原方不動'],['守方加減','主軸不變，依新症狀加減'],['改方','主軸要換，重新組方']];
function revGroup(out){ return DAY.group[out]||'mid'; }
function dayP(k){ return k==='self'?S.day2.wen:S.day2[k]; }
const AI_TAG=CASE.reviewed?'':'<span style="font-size:.7em;color:#a9822f">（AI草稿）</span>';

/* =================== 開始門診一日 =================== */
function startDay2(){
  S.v1={rx:{items:S.rx.items.map(i=>({...i})),days:S.rx.days,acu:new Set(S.rx.acu),orders:new Set(S.rx.orders)},bt:S.bt,result:S.result};
  S.day2={clock:0,cur:null,order:[],
    wen:{g:revGroup(S.result.out),start:null,asked:[],look:[],dir:'',done:false,r2:null,time:0}};
  DAY.rows.forEach(r=>{ if(r.k!=='self') S.day2[r.k]=DAY.extra[r.k].init(); });
  S.phase='day'; S.patName=null; $('#pat').className='fig'; $('#stage').classList.remove('free');
  $('#hisMini').classList.add('off'); $('#imgMini').classList.add('off');
  $('#hisMini').innerHTML='<div class="bar">門診系統</div>等待叫號';
  $('#acts').hidden=true; $('#more').hidden=true;
  hud(); talk([{who:'sys',t:DAY.intro}],()=>{ showSlip(true); });
}
function dayHud(){
  const D=S.day2, st=p=>p.done?'看完':D.cur===p?'看診中':'候診';
  $('#hud').innerHTML=`<span class="dayhud"><b>${hm(D.clock)}</b>門診一日</span>`+
    DAY.rows.map(r=>{ const p=dayP(r.k); return `<span class="${p.done?'ok':''}">${r.name} ${st(p)}</span>`; }).join('')+(DAY.hudExtra||'');
}
function showSlip(first){
  const D=S.day2;
  $('#dayTitle').textContent='今日掛號單';
  $('#dayBody').innerHTML=`<div class="slip">
    <h3>上午診．${hm(D.clock)}</h3>
    ${first&&DAY.nurse?`<p class="letter">${DAY.nurse}</p>`:''}
    <table><tr><th>預約</th><th>病人</th><th>掛號原因</th><th>狀態</th></tr>
    ${DAY.rows.map(r=>{ const p=dayP(r.k); return `<tr class="${p.done?'done':'pick'}" data-pick="${p.done?'':r.k}"><td>${r.t}</td><td>${r.who}</td><td>${r.what}</td><td>${p.done?'看完':'候診'}</td></tr>`; }).join('')}
    ${DAY.slipExtra||''}</table>
    <p class="tip">${DAY.rows.some(r=>dayP(r.k).done)?'點下一位病人叫號。':DAY.rows.length>1?'點一位病人叫號。誰先看，你決定。每位病人的看診都會花時間，時鐘在上方。':'點病人叫號。'}</p></div>`;
  $('#ovlDay').classList.add('show');
  $$('#dayBody [data-pick]').forEach(r=>{ if(r.dataset.pick) r.onclick=()=>{ $('#ovlDay').classList.remove('show'); D.order.push(r.dataset.pick); (r.dataset.pick==='self'?startWen:DAY.extra[r.dataset.pick].start)(); }; });
  if(first&&DAY.nurse){ const w=$('#who'); w.className='who sys'; w.textContent='系統'; $('#line').innerHTML=DAY.nurse; $('#more').hidden=true; }
}
function endPatient(){
  const D=S.day2; D.cur=null; S.patName=null; S.phase='day';
  $('#hisMini').classList.add('off'); $('#imgMini').classList.add('off'); $('#stage').classList.remove('free'); $('#pat').classList.remove('free');
  hud();
  if(DAY.rows.every(r=>dayP(r.k).done)) return endDay();
  showSlip(false);
}

/* =================== 病人自己的回診 =================== */
function startWen(){
  const D=S.day2, W=D.wen, R=S.result, o=OUT[R.out], C=REV[W.g];
  D.cur=W; W.start=D.clock; S.patName=CASE.alt; S.phase='wen'; S.visit=2; S.fire=!!C.fire;
  NEED=C.need; resetAvoid(); if(C.avoid) Object.entries(C.avoid).forEach(([k,m])=>AVOID[k].max=m);
  S.rx={items:S.v1.rx.items.map(i=>({...i})),days:CASE.days?CASE.days.def:7,acu:new Set(S.v1.rx.acu),orders:new Set(S.v1.rx.orders)}; S.bt=null; S.hisTab='rv';
  // 作戰起點：上次結束時的關卡，過了一週回堵三成
  const e=S.v1.bt, back=.3;
  S.btStart={yu:Math.min(3,e.yu+(BT0.yu-e.yu)*back),nodes:e.nodes.map(n=>{ const b0=BT0.nodes.find(x=>x.k===n.k);
    return {...n,jam:false,du:Math.max(0,n.du+(b0.du-n.du)*back),xu:Math.max(0,n.xu+(b0.xu-n.xu)*back)}; })};
  if(C.start) S.btStart=C.start(S.btStart);   // 病例檔可改回診作戰的起點（例如治法換了，關卡名稱跟著換）
  // o.absent＝病人今天沒有來（家人打電話來）；C.noRx＝今天不該開方，處方可以空著送出
  const p=$('#pat'); $('#patImg').src=faceSrc(CASE.faces.calm); p.className=o.absent?'fig':'fig walk'; if(o.absent) S.patName=o.absent; hud();
  talk([{who:'sys',t:o.absent?`護理師：「${CASE.alt}今天沒有來。電話是${o.absent}打來的。」`:`護理師：「${CASE.alt}，回診。」`}]); $('#more').hidden=true;
  const wait=D.clock;
  setTimeout(()=>{ if(S.day2!==D) return; if(!o.absent) p.className='fig seated'; tick(COST.walk);
    const L=[];
    if(wait>=10&&DAY.waitLine) L.push({who:'pat',face:CASE.faces.talk,t:DAY.waitLine(D,wait)});
    L.push({who:'pat',face:o.face,t:o.lines[0]},{who:'sys',t:o.lines[1]});
    talk(L,()=>{ wenLight(); wenActs(); }); },2600);
}
const wenAway=()=>!!OUT[S.result.out].absent;   // 病人今天沒有來，只能從電話裡問
function wenLight(){
  const o=OUT[S.result.out];
  $('#hisMini').classList.remove('off');
  $('#hisMini').innerHTML=`<div class="bar">門診系統．回診</div>${DAY.revMini(o)}`;
  $('#monFscr').classList.add('glow');
  const rr=revRep(); if(rr){ $('#imgMini').classList.remove('off'); $('#imgMini span').textContent='新影像 '+rr.tabs.length+' 份'; $('#monVscr').classList.add('glow');
    miniPic(rr.k,rr.eye,rr.photo); }
}
function revTabs(t){ $$('[data-tab]').forEach(b=>b.hidden=!t.includes(b.dataset.tab)); }
function openRevImg(){ const rr=revRep(); if(!rr) return; revTabs(rr.tabs); S.imgTab=rr.tabs[0]; S.imgEye=rr.eye||'OD';
  $$('[data-tab]').forEach(z=>z.classList.toggle('on',z.dataset.tab===S.imgTab)); $$('[data-eye]').forEach(z=>z.classList.toggle('on',z.dataset.eye===S.imgEye)); openImg(); }
const REV_BUDGET=4;
function wenActs(msg){
  const W=S.day2.wen, left=REV_BUDGET-W.asked.length, w=$('#who'); w.className='who sys'; w.textContent='系統';
  $('#line').innerHTML=msg||'回診要看的是「變了什麼」。問幾個關鍵，'+(wenAway()?'':'再看舌把脈，')+'然後到門診系統決定守方還是改方。';
  $('#more').hidden=true;
  $('#acts').innerHTML=`<button class="go" data-wa="q">問變化（剩 ${left} 題）</button>${wenAway()?'':`<button data-wa="tongue" ${W.look.includes('tongue')?'disabled':''}>看舌</button><button data-wa="pulse" ${W.look.includes('pulse')?'disabled':''}>把脈</button>`}${revRep()?'<button data-wa="img">看新的報告</button>':''}<button data-wa="his">門診系統．回診改方</button>`;
  $('#acts').hidden=false;
  $$('#acts [data-wa]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); const a=b.dataset.wa, C=REV[W.g];
    if(a==='q') return wenQ();
    if(a==='his') return openHIS();
    if(a==='img') return openRevImg();
    W.look.push(a); tick(COST.look);
    wenActs(`<b>${a==='tongue'?C.tongue:C.pulse}</b>${AI_TAG}`); });
}
function wenQ(){
  const W=S.day2.wen, C=REV[W.g], left=REV_BUDGET-W.asked.length;
  $('#qmenu').innerHTML=`<h4><span>回診問診：還能問 ${left} 題</span><button id="qx" style="font-size:13px;padding:2px 10px">收起</button></h4><div class="qgrp rvq">`+
    REVQ_BASE.map(q=>{ const asked=W.asked.includes(q.id); return `<button data-rq="${q.id}" class="${asked?'asked':''}" ${asked||left<=0?'disabled':''}>${q.q}</button>`; }).join('')+'</div>';
  $('#qmenu').classList.add('show');
  $('#qx').onclick=()=>$('#qmenu').classList.remove('show');
  $$('#qmenu [data-rq]').forEach(b=>b.onclick=()=>{ const q=REVQ_BASE.find(x=>x.id===b.dataset.rq); W.asked.push(q.id); tick(COST.q);
    talk([{who:'pat',q:q.q,t:C.a[q.id]+AI_TAG,face:CASE.faces.talk}],()=>{ wenActs(); wenQ(); }); });
}
// 門診系統：回診紀錄分頁
function hisRV(){
  const W=S.day2.wen, C=REV[W.g], R=S.result, o=OUT[R.out], v=S.v1;
  const rxTxt=v.rx.items.map(i=>DRUGS.find(d=>d.k===i.k).n+' '+i.dose+'g').join('、')||'（沒開藥）';
  const acuTxt=[...v.rx.acu].map(k=>ACU.find(a=>a.k===k).n).join('、')||'（無）';
  const ord=v.bt.played.map(id=>v.bt.units.find(u=>u.id===id).n).join(' → ');
  return `<div class="grid">
    <div><h4>上次（初診）處置</h4><p>${rxTxt}</p><p>針：${acuTxt}</p><p class="blank">出兵順序：${ord||'（無）'}</p>
      ${DAY.revStatus(o,R)}</div>
    <div><h4>這次回診問到、看到的</h4>
      ${W.asked.length||W.look.length?'<ul class="rec">'+W.asked.map(id=>`<li>${REVQ_BASE.find(q=>q.id===id).q.replace(/？.*$/,'')}：${C.a[id]}</li>`).join('')+
        W.look.map(k=>`<li>${k==='tongue'?'舌：'+C.tongue:'脈：'+C.pulse}</li>`).join('')+'</ul>':'<span class="blank">還沒問。回到診間問變化'+(wenAway()?'':'、看舌把脈')+'。</span>'}
      <p class="tip aid">回診問答與舌脈是 AI 草稿。</p></div>
    <div class="dirs"><h4>這次的處置方向</h4>${DIRS.map(([d,s])=>`<label><input type="radio" name="rvdir" value="${d}" ${W.dir===d?'checked':''}> <b>${d}</b>　<span class="blank">${s}</span></label>`).join('')}
      <p class="tip">選好後到「處方」分頁修改。處方已帶入上次的內容，可以直接增刪、改劑量。</p></div>
    <div><h4>提醒</h4>${DAY.revTip||'證型不變的話主軸不用換；變的是症狀，就照症狀加減。誤治或完全沒效，才要回頭重新對證。'}</div></div>`;
}
document.addEventListener('change',e=>{ if(e.target.name==='rvdir'&&S.day2) S.day2.wen.dir=e.target.value; });
function send2(){
  const W=S.day2.wen;
  if(!W.dir){ $('#sendMsg').textContent='到「回診紀錄」分頁選這次的處置方向（守方、守方加減、改方）。'; return; }
  if(!S.rx.items.length&&!S.rx.acu.size&&!REV[W.g].noRx){ $('#sendMsg').textContent='處方是空的：至少開一味藥或一個穴位。'; return; }
  if(tutStop('send2')){ $('#sendMsg').textContent=TUT_MSG; return; }
  tick(COST.rx); $('#ovlHIS').classList.remove('show');
  if(!S.rx.items.length&&!S.rx.acu.size){ btFresh(); S.bt.done=true; return finishVisit2(); } // 今天不開方：沒有作戰
  openBattle();
}
function offending(rx,R){ // 上次誤治的那幾味（還留在處方裡就算沒改到）
  return rx.items.filter(i=>{ const d=DRUGS.find(x=>x.k===i.k), e=d.e; return (R.up&&(e.升提||0)>=1)||(R.greasy&&(e.滋膩||0)>=1)||(R.cold&&(e.清熱||0)>=2); }).map(i=>i.k)
    .concat([...rx.acu].filter(k=>R.up&&(ACU.find(a=>a.k===k).e.升提||0)>=1));
}
function judge2(){
  const W=S.day2.wen, C=REV[W.g], B=S.bt, A=analyze(B.played), O=S.rx.orders, R1=S.result;
  const R2={A,O,g:W.g,dir:W.dir,dirOk:W.dir===C.dir?1:C.dirHalf.includes(W.dir)?.5:0};
  R2.up=B.bad.has('up'); R2.greasy=B.bad.has('greasy'); R2.coldhit=B.bad.has('coldhit');
  R2.stop=ORDERS.some(o=>o.fatal&&O.has(o.k));
  R2.mustMiss=ORDERS.filter(o=>o.must&&!O.has(o.k)); R2.er=ORDERS.some(o=>o.er&&O.has(o.k));
  R2.keyQ=C.key.filter(k=>W.asked.includes(k)); R2.look=W.look.length;
  R2.mustCov=C.must.filter(k=>(A.cov[k]||0)<.6);
  const k1=new Set(S.v1.rx.items.map(i=>i.k)), k2=new Set(S.rx.items.map(i=>i.k));
  R2.added=[...k2].filter(k=>!k1.has(k)).map(k=>DRUGS.find(d=>d.k===k).n).concat([...S.rx.acu].filter(k=>!S.v1.rx.acu.has(k)).map(k=>'針'+k));
  R2.removed=[...k1].filter(k=>!k2.has(k)).map(k=>DRUGS.find(d=>d.k===k).n).concat([...S.v1.rx.acu].filter(k=>!S.rx.acu.has(k)).map(k=>'針'+k));
  R2.keptBad=W.g==='wrong'?offending(S.rx,R1).map(k=>(DRUGS.find(d=>d.k===k)||{n:k}).n):[];
  const jam=B.nodes.some(n=>n.jam);
  if(C.noRx){ const e=!S.rx.items.length&&!S.rx.acu.size; A.score=e?1:0; R2.mustCov=[]; R2.noRxOk=e; }
  R2.out=DAY.judge2Out(R2,B,A,jam,W);
  return R2;
}
const C_empty=()=>!S.rx.items.length&&!S.rx.acu.size;
function finishVisit2(){
  const W=S.day2.wen; W.r2=judge2(); if(!C_empty()) tick(COST.treat);
  talk([{who:'doc',t:DAY.leave2(W,W.r2)},{who:'pat',face:CASE.faces.talk,t:'好，謝謝醫師。'}],()=>{
    W.done=true; W.time=S.day2.clock-W.start; S.visit=1; NEED=NEED1; resetAvoid(); S.fire=false; S.btStart=null; revTabs(CASE.repTabs); $('#imgMini').classList.add('off');
    const p=$('#pat'); p.className=OUT[S.result.out].absent?'fig':'fig leave'; const d0=S.day2; setTimeout(()=>{ if(S.day2!==d0) return; p.className='fig'; endPatient(); },1600); });
}

/* =================== 下班：回信、講評 =================== */
function endDay(){
  const D=S.day2, L=[{who:'sys',t:`${hm(D.clock)}，上午診結束。`},{who:'sys',t:'下班前，櫃台把今天的回信放到你桌上。'}];
  DAY.rows.forEach(r=>{ if(r.k!=='self'&&DAY.extra[r.k].letter){ const t=DAY.extra[r.k].letter(); if(t) L.push({who:'sys',t:t+AI_TAG}); } });
  L.push({who:'sys',t:OUT2[D.wen.r2.out]+AI_TAG},{who:'sys',t:'師父在病歷室等你。'});
  $('#line').innerHTML='上午診結束。';
  talk(L,()=>{
    S.phase='done'; $('#line').innerHTML='今天的門診結束。';
    $('#acts').innerHTML='<button class="go" id="toRev">到病歷室聽師父講評</button>'; $('#acts').hidden=false;
    $('#toRev').onclick=openReview; });
}
function urgentWait(){ const u=DAY.urgent&&S.day2[DAY.urgent]; return u?u.wait:0; }
function dayScore(){
  const D=S.day2, R2=D.wen.r2; let p=0;
  if(DAY.urgent){ p+=D.order[0]===DAY.urgent?10:0; const w=urgentWait(); p-=w>=15?15:w>=8?6:0; }   // 急症先看；在候診室等太久扣分
  DAY.rows.forEach(r=>{ if(r.k!=='self'&&DAY.extra[r.k].score) p+=DAY.extra[r.k].score(); });
  p+=R2.dirOk*10+R2.keyQ.length*3+(R2.look||wenAway()?3:0)+R2.A.score*20+({best:12,mid:5,low:0,bad:-8,stop:-25}[R2.out]);
  if(!DAY.urgent&&DAY.rows.length===1) p=p*100/54;   // 只有自己一位時換算成百分
  return Math.max(0,Math.min(100,Math.round(p)));
}
const CN='一二三四五六七八九';
function dayReviewHTML(){
  const D=S.day2, R2=D.wen.r2, C=REV[D.wen.g], pts=dayScore(), A=R2.A;
  const mine=S.rx.items.map(i=>DRUGS.find(d=>d.k===i.k).n+' '+i.dose+'g').join('、')||'（沒開藥）';
  const acu=[...S.rx.acu].map(k=>ACU.find(a=>a.k===k).n).join('、')||'（無）';
  const ord=S.bt.played.map(id=>S.bt.units.find(u=>u.id===id).n).join(' → ');
  const tips=Object.keys(C.need).filter(k=>(A.cov[k]||0)<.6).map(k=>TIPS[k]||(C.tipExtra||{})[k]||'');
  const outT={best:'穩住了',mid:'有進步，還不夠',low:'沒有變化',bad:'誤治',stop:'安全未過關'}[R2.out];
  const name=k=>(DAY.rows.find(r=>r.k===k)||{}).name;
  let n=0; const sec=(t,b)=>`<div class="sec"><h3>${CN[n++]}、${t}</h3>${b}</div>`;
  let html='';
  if(DAY.urgent){ const ok=D.order[0]===DAY.urgent;
    html+=sec('先看誰',`<p class="${ok?'ok-t':'no-t'}">叫號順序：${D.order.map(name).join(' → ')}${ok?'。急症先看，對。':`。${name(DAY.urgent)}在候診室等了 ${Math.round(urgentWait())} 分鐘。`}</p><p>師父：${DAY.triageTalk}</p>`); }
  DAY.rows.forEach(r=>{ if(r.k!=='self'&&DAY.extra[r.k].review) html+=sec(DAY.extra[r.k].reviewTitle,DAY.extra[r.k].review()); });
  html+=sec(`${CASE.alt}回診：守方還是改方`,`
     <p>${CASE.gap?'上次':'上週'}的結果：${{good:'有感',mid:'動了一點',low:'沒變化',wrong:'誤治',stop:DAY.stopName||'安全出問題',...(DAY.groupName||{})}[D.wen.g]}。${C.sum}</p>
     <p>你問了：${D.wen.asked.map(id=>REVQ_BASE.find(q=>q.id===id).q).join('；')||'（沒問）'}${wenAway()?'；病人沒有來，看不到舌脈':R2.look?'；也看了舌脈':'；沒有看舌把脈'}</p>
     ${C.key.filter(k=>!D.wen.asked.includes(k)).length?`<p class="no-t">漏問的關鍵：${C.key.filter(k=>!D.wen.asked.includes(k)).map(k=>REVQ_BASE.find(q=>q.id===k).q).join('；')}</p>`:'<p class="ok-t">關鍵的變化都問到了。</p>'}
     <p class="${R2.dirOk>=1?'ok-t':R2.dirOk?'':'no-t'}">處置方向：你選「${R2.dir}」，這次應為「${C.dir}」。</p>
     <table class="cmp"><tr><th></th><th>你的回診處方</th><th>師父的示範</th></tr>
       <tr><th>處方</th><td><p>${mine}</p><p>針：${acu}</p><p class="tip">加：${R2.added.join('、')||'無'}；減：${R2.removed.join('、')||'無'}</p></td>
           <td class="demo"><p>${C.demo.rx.join('、')||'今天不開方'}</p><p>針：${C.demo.acu.join('、')||'（不扎針）'}</p><p class="tip">${C.demo.note}</p></td></tr>
       <tr><th>作戰</th><td>${ord||'（無）'}</td><td class="demo">${C.noRx?'（今天不開方，不用作戰）':DAY.btDemo}</td></tr></table>
     ${C.noRx?`<p class="${R2.noRxOk?'ok-t':'no-t'}">${R2.noRxOk?'今天沒有開藥，對。':'今天不該開藥、扎針，要先處理安全的事。'}</p>`:''}
     ${R2.keptBad.length?`<p class="no-t">上次誤治的「${R2.keptBad.join('、')}」還留在處方裡。</p>`:''}
     ${A.flags.length?'<ul>'+A.flags.map(k=>`<li class="no-t">${AVOID[k].why}</li>`).join('')+'</ul>':''}
     ${tips.filter(Boolean).length?'<ul>'+tips.filter(Boolean).map(t=>`<li>${t}</li>`).join('')+'</ul>':''}
     ${DAY.safetyLine?DAY.safetyLine(D,R2):''}
     <p>結果（${outT}）：${OUT2[R2.out]}</p>
     <p>師父：${DAY.revTalk}</p>
     <p class="tip"><span class="aid">回診問答、需要量、示範處方與師父的話是 AI 草稿，待佑彥審。</span>病機吻合度 ${Math.round(A.score*100)}%。</p>`);
  const times=DAY.rows.map(r=>`${r.name} ${Math.round(dayP(r.k).time)} 分鐘`).join('、');
  html+=sec('時間',`<p>${times}${C_empty()?'':`（含針灸治療 ${COST.treat} 分鐘）`}。時間成本是 AI 草稿。</p>`);
  return `<div class="review">
   ${gradeDiv(pts>=75?'甲':pts>=55?'乙':pts>=35?'丙':'丁')}<h2>門診一日．${hm(D.clock)} 下診</h2>
   ${html}
   <p class="tip">${CASE.tutor?'':`門診一日分數 ${pts}（規則是 AI 草稿）。`}${DAY.footNote||''}</p></div>`;
}

/* =================== 轉診型病人（通用）：現場檢查 → 處置 → 轉診單 → 當天的眼科回信 → 講評 ===================
   病例檔設 CASE.urgent:true，內容寫在「名字-回診.js」的 URG。這一型不開方、不打作戰。 */
/* 字樣可由病例檔 URG.L 改掉；不急的「報告判讀型」（CASE.consult）先給看報告，檢查可以連到影像（exams 的 look）。 */
const UL=()=>Object.assign({tag:'加掛',ex:'檢查',tri:'處置',triBtn:'決定怎麼處理',back:'再查一下',ref:'轉診單',refTitle:'轉診單（給眼科醫師）',to:'轉往',go:'怎麼去',goWord:'怎麼去',
  find:'寫進轉診單的發現（只能寫你查到的）',ord:'出門前交代病人和家屬',send:'轉診單寫好，送他出門',fadeOk:'當 天 下 午',fadeNo:'三 天 後',img:'眼科把影像也附來了。',imgBtn:'看眼科附來的影像',
  sEx:'現場檢查',sRef:'轉診單與交代',noRef:'沒有當天轉，也沒有完整的轉診單。應該寫：',imgNo:'眼科後來把影像附來了。',sLet:'眼科回信與影像',sT:'體質與病機',bjH:['四要素','答案','為什麼'],dxH:['','內容','說明'],noSee:'轉診單寫了，人卻沒有馬上到眼科。',dxTip:'初步判斷如果寫上懷疑的眼病，分流會更快。'},URG.L||{});
function urgHud(){ const U=S.urg;
  $('#hud').innerHTML=`<span class="dayhud"><b>${hm(U.t)}</b>${UL().tag}</span><span class="${U.ex.length?'ok':''}">${UL().ex} ${U.ex.length} 項</span><span class="${U.tri!==null?'ok':''}">${UL().tri}</span><span class="${U.ref?'ok':''}">${UL().ref}</span>`; }
function startUrgent(){
  S.urg={ex:[],tri:null,ref:null,t:0}; S.phase='urg';
  const p=$('#pat'); p.className='fig walk'; $('#patImg').src=faceSrc(CASE.faces.calm); hud();
  talk([OPEN[0]]); $('#more').hidden=true;
  setTimeout(()=>{ if(!S.urg) return; p.className='fig seated'; S.urg.t+=COST.walk; hud(); talk(OPEN.slice(1),()=>{ if(CASE.consult) urgImgOn(); urgActs(); }); },2700);
}
function urgImgOn(){ $('#imgMini').classList.remove('off'); $('#imgMini span').textContent='影像 '+CASE.repTabs.length+' 份'; miniPic(); }
function urgActs(msg){
  const U=S.urg, w=$('#who'); w.className='who sys'; w.textContent='系統';
  $('#line').innerHTML=msg||URG.lead; $('#more').hidden=true;
  $('#acts').innerHTML=URG.exams.map(x=>`<button data-ux="${x.k}" ${U.ex.includes(x.k)?'disabled':''}>${x.b}</button>`).join('')+'<button class="go" data-ut="1">'+UL().triBtn+'</button>';
  $('#acts').hidden=false; hud();
  $$('#acts [data-ux]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); const x=URG.exams.find(y=>y.k===b.dataset.ux); U.ex.push(x.k); U.t+=x.min||COST.exam;
    urgActs(`<b>${x.b}：${x.t}</b><br><span class="blank">已查 ${U.ex.length} 項，這一項花 ${x.min||COST.exam} 分鐘</span>`);
    if(x.photo) showPhoto(x.photo,x.b);
    if(x.look){ S.imgTab=x.look; S.imgEye='OD'; $$('[data-tab]').forEach(z=>z.classList.toggle('on',z.dataset.tab===x.look)); $$('[data-eye]').forEach(z=>z.classList.toggle('on',z.dataset.eye==='OD')); openImg(); }
    tutStop('exam',x); });
  $('#acts [data-ut]').onclick=e=>{ e.stopPropagation(); if(!tutStop('toTri')) urgTri(); };
}
function urgTri(){
  const U=S.urg; $('#line').innerHTML=URG.triAsk;
  $('#acts').innerHTML=URG.tri.map((o,i)=>`<button data-tri="${i}">${o.t}</button>`).join('')+'<button data-back="1">'+UL().back+'</button>';
  $$('#acts [data-tri]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); if(tutStop('tri',URG.tri[+b.dataset.tri])) return; U.tri=+b.dataset.tri; const o=URG.tri[U.tri]; hud();
    talk(o.talk.map(l=>({...l,face:l.who==='pat'?CASE.faces.talk:undefined})),()=>o.ok?urgRef():urgLeave()); });
  $('#acts [data-back]').onclick=e=>{ e.stopPropagation(); urgActs(); };
}
function urgRef(){
  const U=S.urg, found=URG.exams.filter(x=>U.ex.includes(x.k)&&!x.noRef), F=URG.ref;
  const rad=(n,a)=>((F.order||{})[n]||a.map((_,k)=>k)).map(i=>{ const t=a[i]; return `<label><input type="radio" name="${n}" value="${i}"> ${t}</label>`; }).join('');
  const T=UL(); $('#dayTitle').textContent=T.refTitle;
  $('#dayBody').innerHTML=`<div class="slip refform">
    <fieldset><legend>${T.to}</legend>${rad('uto',F.to)}</fieldset><fieldset><legend>${T.go}</legend>${rad('ugo',F.go)}</fieldset>
    <fieldset><legend>${T.find}</legend>${found.map(x=>`<label><input type="checkbox" data-rf="${x.k}"> ${x.b}：${x.t}</label>`).join('')||'<span class="blank">你還沒做任何檢查。</span>'}</fieldset>
    <fieldset><legend>初步判斷</legend>${rad('udx',F.dx)}</fieldset>
    <fieldset><legend>${T.ord}</legend>${URG.orders.map(o=>`<label><input type="checkbox" data-uo="${o.k}"> ${o.t}</label>`).join('')}</fieldset>
    <p id="refMsg" class="warn"></p><div style="text-align:right"><button class="btn2 big" id="refSend">${T.send}</button></div></div>`;
  $('#ovlDay').classList.add('show'); $('#dayBody').scrollTop=0;
  $('#refSend').onclick=()=>{ const v=n=>{ const r=$(`#dayBody input[name="${n}"]:checked`); return r?+r.value:null; };
    const to=v('uto'),go=v('ugo'),dx=v('udx');
    if(to===null||go===null||dx===null){ $('#refMsg').textContent=`轉往、${T.goWord}、初步判斷都要選。`; return; }
    const pick={to,go,dx,ord:$$('#dayBody [data-uo]:checked').map(c=>c.dataset.uo),find:$$('#dayBody [data-rf]:checked').map(c=>c.dataset.rf)};
    if(tutStop('ref',pick)){ $('#refMsg').textContent=TUT_MSG; return; }
    U.ref={to,go,dx,find:$$('#dayBody [data-rf]:checked').map(c=>c.dataset.rf),ord:$$('#dayBody [data-uo]:checked').map(c=>c.dataset.uo)}; U.t+=COST.ref;
    $('#ovlDay').classList.remove('show'); hud(); talk([{who:'sys',t:F.goTxt[go]}],()=>urgLeave()); };
}
function urgOk(){ const U=S.urg, r=U.ref; return !!(r&&r.to===0&&r.go===0&&!r.ord.some(k=>URG.orders.find(o=>o.k===k).fatal)); }
function urgLetter(){
  const U=S.urg, r=U.ref, o=URG.tri[U.tri]; if(!urgOk()) return (o.ok?UL().noSee:'')+(o.late||URG.late);
  const miss=URG.exams.filter(x=>x.key&&!r.find.includes(x.k)).map(x=>x.s||x.b);
  return URG.letter+(miss.length?`${UL().ref}上沒寫：${miss.join('、')}，我們重新問、重新查。`:URG.letterOk)+(r.dx?UL().dxTip:'');
}
function urgLeave(){
  const p=$('#pat'); p.className='fig leave'; $('#acts').hidden=true; $('#more').hidden=true; const U=S.urg;
  setTimeout(()=>{ if(S.urg!==U) return; $('#fade').textContent=urgOk()?UL().fadeOk:UL().fadeNo; $('#fade').classList.add('show');
    setTimeout(()=>{ if(S.urg!==U) return; p.className='fig'; $('#fade').classList.remove('show'); S.phase='done';
      talk([{who:'sys',t:urgLetter()},{who:'sys',t:'師父在病歷室等你。'}],()=>{ if(CASE.noFig){ $('#line').innerHTML='這位病人看完了。'; $('#acts').innerHTML='<button class="go" id="uRev">到病歷室聽師父講評</button>'; $('#acts').hidden=false; $('#uRev').onclick=urgReview; return; }
        $('#line').innerHTML=!urgOk()&&URG.L&&URG.L.imgNo||UL().img;
        $('#imgMini').classList.remove('off'); $('#imgMini span').textContent='影像 '+CASE.repTabs.length+' 份'; miniPic();
        $('#acts').innerHTML='<button id="uImg">'+UL().imgBtn+'</button><button class="go" id="uRev">到病歷室聽師父講評</button>'; $('#acts').hidden=false;
        $('#uImg').onclick=openImg; $('#uRev').onclick=urgReview; }); },1800); },2000);
}
function urgScore(){
  const U=S.urg, o=URG.tri[U.tri], keys=URG.exams.filter(x=>x.key), r=U.ref; let p=U.ex.filter(k=>keys.some(x=>x.k===k)).length/keys.length*25+(o.ok?33:o.slow?12:0);
  p-=U.ex.filter(k=>URG.exams.find(x=>x.k===k).waste).length*4;
  p-=o.over||0;   // 太急：方向對，但動用了用不到的資源，扣一點分
  if(r){ p+=(r.to===0?7:0)+(r.go===0?7:0)+(r.dx===0?6:0)+r.find.filter(k=>keys.some(x=>x.k===k)).length/keys.length*10;
    const M=URG.orders.filter(x=>x.must), G=URG.orders.filter(x=>x.good); p+=r.ord.filter(k=>M.some(x=>x.k===k)).length/M.length*8+r.ord.filter(k=>G.some(x=>x.k===k)).length/Math.max(1,G.length)*4;
    if(r.ord.some(k=>URG.orders.find(x=>x.k===k).fatal)) p-=30; p-=r.ord.filter(k=>URG.orders.find(x=>x.k===k).bad).length*6; }
  return Math.max(0,Math.min(100,Math.round(p)));
}
function urgReview(){
  const U=S.urg, r=U.ref, o=URG.tri[U.tri], pts=urgScore(), got=k=>U.ex.includes(k), T=URG.after, TL=UL(); let n=0;
  const sec=(t,b)=>`<div class="sec"><h3>${CN[n++]}、${t}</h3>${b}</div>`, li=(c,t)=>`<li class="${c}">${t}</li>`, tb=(h,a)=>`<table class="cmp"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${a.map(q=>`<tr><th>${q[0]}</th>${q.slice(1).map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  const waste=URG.exams.filter(x=>x.waste&&got(x.k)), miss=URG.exams.filter(x=>x.key&&!got(x.k));
  let h=sec(TL.sEx,`<ul>${URG.exams.filter(x=>got(x.k)).map(x=>li(x.key?'ok-t':'',`${x.b}：${x.t}`)).join('')}</ul>${miss.length?`<p class="no-t">漏了關鍵的：${miss.map(x=>x.b).join('、')}</p>`:'<p class="ok-t">關鍵的檢查都做了。</p>'}${waste.map(x=>`<p class="no-t">${x.b}花了 ${x.min||COST.exam} 分鐘。${x.why||''}</p>`).join('')}`);
  h+=sec('處置',`<p class="${o.over?'':o.ok?'ok-t':'no-t'}">你選：${o.t}${o.over?`（太急了一點，扣 ${o.over} 分）`:''}</p><p>${o.fb}</p>${o.ok&&!o.over?'':`<p>${o.over?'這樣就夠了':'應該是'}：${URG.tri.find(x=>x.ok&&!x.over).t}。${URG.tri.find(x=>x.ok&&!x.over).fb}</p>`}`);
  const okO=r?URG.orders.filter(x=>r.ord.includes(x.k)):[];
  h+=sec(TL.sRef,r?`<ul>${li(r.to===0?'ok-t':'no-t',TL.to+'：'+URG.ref.to[r.to])}${li(r.go===0?'ok-t':'no-t',TL.go+'：'+URG.ref.go[r.go])}${li(r.dx===0?'ok-t':'no-t','初步判斷：'+URG.ref.dx[r.dx]+(r.dx?`，應為「${URG.ref.dx[0]}」`:''))}
    ${okO.map(x=>li(x.fatal||x.bad?'no-t':'ok-t',x.t+(x.why?'：'+x.why:''))).join('')}${URG.orders.filter(x=>x.must&&!r.ord.includes(x.k)).map(x=>li('no-t','沒交代：'+x.t)).join('')}</ul>`
    :`<p class="no-t">${TL.noRef}</p><ul>${li('',TL.to+'：'+URG.ref.to[0])}${li('',TL.go+'：'+URG.ref.go[0])}${li('','初步判斷：'+URG.ref.dx[0])}${URG.orders.filter(x=>x.must).map(x=>li('',x.t)).join('')}</ul>`);
  h+=sec(TL.sLet,`<div class="letter">${urgLetter()}</div><div id="urgFig" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px"></div>${!urgOk()&&URG.figNo?`<p class="no-t">${URG.figNo}</p>`:''}<p>${URG.repTxt}</p>`);
  h+=sec(TL.sT,`<p>${T.lead}</p>${tb(TL.bjH,T.bj)}${tb(TL.dxH,T.dx)}`);
  if(T.note) h+=sec(T.note[0],`<ul>${T.note[1].map(t=>li('',t)).join('')}</ul>`);
  if(T.rx) h+=sec('眼科處理後的中醫接手（講解用，當天不開）',`<p><b>中藥</b>　${T.rx.join('、')}</p><p><b>針灸</b>　${T.acu.join('、')}</p><ul>${T.why.map(t=>li('',t)).join('')}</ul>${tb(['不適合的藥','會怎樣'],T.avoid)}`);
  h+=sec('師父的話',`<ul>${URG.master.map(t=>li('',t)).join('')}</ul>`);
  $('#reviewBody').innerHTML=`<div class="review">${gradeDiv(!o.ok&&!o.slow?'丁':!urgOk()?(pts>=45?'丙':'丁'):pts>=85?'甲':pts>=65?'乙':'丙')}<h2>${urgOk()?URG.hdr.ok:URG.hdr.no}</h2>${h}<p class="tip">${CASE.tutor?'':`總分 ${pts}，`}看診 ${Math.round(U.t)} 分鐘。${CASE.tutor?'':'分數與'}時間規則是遊戲用的設定。</p></div>`;
  if(URG.photos){ $('#urgFig').outerHTML=photoFigs(URG.photos); }
  else REPORT_READY.then(()=>{ const c=CASES[CASE.rep], box=$('#urgFig'); if(!box||(CASE.noFig&&!URG.figs)) return; const mk=t=>{ const f=document.createElement('figure'), v=document.createElement('canvas'); f.style.margin='0'; v.style.cssText='width:100%;border-radius:6px;background:#fff'; f.append(v); f.insertAdjacentHTML('beforeend',`<figcaption class="tip">${t}</figcaption>`); box.append(f); return v; };
    if(URG.figs){ const bf=document.createElement('canvas'); URG.figs.forEach(g=>{ if(g.ok&&!urgOk()) return; const k=CASES[g.rep||CASE.rep], v=mk(g.t), os=g.eye==='OS', q=(n,sd)=>({...((os&&k[n+'OS'])||k[n]),...(g.o||{}),eye:g.eye,seed:sd});
      if(g.p==='fundus') drawFundus(v,q('fu',os?34:21)); if(g.p==='vf') drawVF(v,q('vf',os?4:3)); if(g.p==='rnfl') drawRNFL(v,k.rn.od,k.rn.os);
      if(g.p==='oct'){ drawFundus(bf,q('fu',os?34:21)); drawOCT(v,q('oct',os?9:7),bf); } }); return; }
    const f=mk('右眼眼底'); drawFundus(f,{...c.fu,eye:'OD',seed:21}); drawOCT(mk('右眼黃斑 OCT'),{...c.oct,eye:'OD',seed:7},f); drawVF(mk('右眼視野'),{...c.vf,eye:'OD',seed:3}); });
  $('#ovlReview').classList.add('show'); $('#reviewBody').scrollTop=0;
}

/* 測試入口（網址加 #day2）的通用版：用示範處方跑完初診，直接進回診 */
function demoFill(D){ S.rx.items=[]; S.rx.acu=new Set();
  D.rx.forEach(t=>{ const [n,g]=t.split(' '); const k=DRUGS.find(x=>x.n===n).k; rxAdd(k); S.rx.items.find(i=>i.k===k).dose=parseFloat(g); });
  D.acu.forEach(k=>S.rx.acu.add(k)); }
function demoDay2Std(){
  Object.keys(CLUES).forEach(k=>S.clues.add(k)); demoFill(DEMO); DEMO.orders.forEach(k=>S.rx.orders.add(k));
  const pick=(location.search.match(/out=(\w+)/)||[])[1];
  btFresh(); DEMO.order.forEach(n=>{ const u=S.bt.units.find(u=>u.n===n&&!S.bt.played.includes(u.id)); if(u) btPlay(u); }); S.bt.done=true;
  S.result=judge(); if(pick&&OUT[pick]) S.result.out=pick;
  S.phase='leave'; startDay2();
}

/* =================== 教學引導（通用引擎）：師父一步一步帶 ===================
   只有病例檔設了 CASE.tutor 的病人會啟動，其他病人完全不受影響。
   CASE.tutor={
     steps:[[步驟代號, 師父的話], ...]     步驟代號對應下面 TSTEP，決定亮哪裡、做到什麼算完成
     stops:[{at:'send', when:()=>條件, say:文字或函式}, ...]   做錯時師父當場說明；每一條只攔一次，再按一次就放行
   }
   教學不評等，講評顯示「完成教學」（gradeDiv）。引擎裡不放任何病人的內容。 */
(function(){
if(!CASE.tutor) return;
const T=CASE.tutor, bar=document.createElement('div'); bar.id='tut'; document.body.append(bar);
let on=true, idx=0, stop=null, used=new Set(), seen=new Set(), lastS=S, html='', lit=[];
const shown=id=>$('#'+id).classList.contains('show');
const openOvl=()=>$$('.ovl.show')[0]||null;
// 看診進行到哪一段：0 還沒叫號 1 開場 2 看診中 3 作戰 4 離開、等回診 5 回診 6 等講評 7 講評
function stage(){ if(shown('ovlReview')) return 7; const p=S.phase;
  return p==='idle'?0:p==='walk'?1:p==='free'?(shown('ovlBT')?3:2):p==='urg'?2:p==='done'?6:p==='wen'?5:4; }
const nAsk=()=>S.asked.filter(id=>!QS.find(q=>q.id===id).free).length;
const his=t=>shown('ovlHIS')?(S.hisTab===t?null:[`#ovlHIS [data-his="${t}"]`,'按上面的分頁。']):['#monF, #acts [data-a="his"], #acts [data-wa="his"]','點前方的螢幕。'];
const xs=()=>S.urg?S.urg.ex:[];
const xq=ks=>ks.filter(k=>!xs().includes(k)).map(k=>`#acts [data-ux="${k}"]`).join(',');
/* at 回傳 [要亮起的東西, 操作提示]；done 做完了沒；st 這一步屬於哪一段（已經過了就自動跳下一步）；ovl 這一步用到的面板 */
const TSTEP={
  open:{st:0,next:'知道了'},
  call:{st:0,done:()=>stage()>=1&&S.phase!=='walk',at:()=>S.phase==='idle'?['#btnCall','按上方的叫號。']:null},
  shen:{st:2,ovl:'ovlShen',done:()=>!!S.shen&&!shown('ovlShen'),at:()=>shown('ovlShen')?(S.shen?['#ovlShen [data-close]','看完按「關閉」。']:['#shenBody .card:last-child','選一種神光。']):['#acts [data-a="shen"]','點病人，或按「望神」。']},
  ask:{st:2,q:true,done:()=>nAsk()>=Math.min(T.minAsk||6,BUDGET)&&!queue.length&&$('#more').hidden,at:()=>$('#qmenu').classList.contains('show')?['#qmenu',`已問 ${nAsk()} 題，至少問 ${Math.min(T.minAsk||6,BUDGET)} 題。`]:['#acts [data-a="ask"]','按「問診」。']},
  va:{st:2,done:()=>S.va.done,at:()=>S.va.seen?['#acts [data-va]','選下一步。']:['#acts [data-a="va"]','按「測視力」。']},
  pulse:{st:2,ovl:'ovlPulse',done:()=>S.pulse.done&&S.neck.size>0&&!shown('ovlPulse'),at:()=>!shown('ovlPulse')?['#propPulse, #acts [data-a="pulse"]','點桌上的脈診包。']:
    !S.pulse.done?(S.pt!=='pulse'?['#ovlPulse [data-pt="pulse"]','先把脈。']:S.pulse.pick.length?['#pOK','選好了，按「記進病歷」。']:['#pulseBody .card:last-child','摸幾個位置，再選你摸到的脈。']):
    !S.neck.size?(S.pt==='neck'?['#pulseBody [data-nk]','點一個地方按按看。']:['#ovlPulse [data-pt="neck"]','接著按另一個分頁。']):['#ovlPulse [data-close]','好了，按「關閉」。']},
  light:{st:2,ovl:'ovlLight',done:()=>S.tongue.done&&!!S.eye.wheel&&!shown('ovlLight'),at:()=>!shown('ovlLight')?['#propLight, #acts [data-a="light"]','點桌上的筆燈。']:
    !S.tongue.done?(S.lt!=='tongue'?['#ovlLight [data-lt="tongue"]','先看舌頭。']:$('#tOK')&&!$('#tOK').disabled?['#tOK','都選好了，記進病歷。']:['#lightBody .card:last-child','舌面、舌下都看，再選答案。']):
    !S.eye.wheel?(S.lt==='eye'?($('#lightBody [data-wh]')?['#lightBody [data-wh]','選病在哪一輪。']:['#lightBody .view','點眼睛三個以上的地方，也要照瞳孔。']):['#ovlLight [data-lt="eye"]','接著看眼睛外觀。']):['#ovlLight [data-close]','好了，按「關閉」。']},
  img:{st:2,ovl:'ovlIMG',done:()=>S.reports.size===CASE.repTabs.length&&!shown('ovlIMG'),at:()=>!shown('ovlIMG')?['#monV, #acts [data-a="img"]','點右邊的螢幕。']:
    S.reports.size<CASE.repTabs.length?[CASE.repTabs.filter(t=>!S.reports.has(t)).map(t=>`#ovlIMG [data-tab="${t}"]`).join(','),`還有 ${CASE.repTabs.length-S.reports.size} 份沒看。`]:['#ovlIMG [data-close]','都看過了，按「關閉」。']},
  bj:{st:2,ovl:'ovlHIS',done:()=>bjDone(),at:()=>his('bj')||(S.bj.sel?['#hisFull .bj .col .zone','放進你覺得對的那一欄。']:Object.keys(CLUES).some(k=>S.clues.has(k)&&!S.bj.place[k])?['#hisFull .bj .pool','先點一張卡片。']:['#hisFull .bj .concl','每一欄最下面選一個結論。'])},
  dx:{st:2,ovl:'ovlHIS',done:()=>Object.keys(DXO).every(k=>S.dx[k]),at:()=>his('dx')||[Object.keys(DXO).filter(k=>!S.dx[k]).map(k=>`#hisFull [data-dx="${k}"]`).join(','),'每一格都選。']},
  rx:{st:2,ovl:'ovlHIS',demo:true,at:()=>his('rx')||(!S.rx.items.length?['#cabQ, #cabList','輸入注音字首，或直接點藥。']:!S.rx.acu.size?['#acuQ, #acuList','再選穴位。']:!S.rx.orders.size?['#hisFull [data-ord]','勾選要交代的事。']:['#send','開好了，進入治療作戰。'])},
  battle:{st:3,ovl:'ovlBT',at:()=>S.bt&&S.bt.played.length<S.bt.units.length?['#btBody .units','依你的順序，一張一張點。']:['#btEnd','全部出兵了，結束門診。']},
  revisit:{st:5,from:4,ovls:['ovlDay','ovlHIS','ovlBT'],q:true,at:()=>{ const W=S.day2&&S.day2.wen; if(!W) return null;
    if(shown('ovlDay')) return ['#dayBody [data-pick]','點病人叫號。']; if(S.phase!=='wen') return null;
    if(shown('ovlBT')) return TSTEP.battle.at();
    if(!shown('ovlHIS')){ if($('#qmenu').classList.contains('show')) return W.asked.length<REV_BUDGET?['#qmenu',`還能問 ${REV_BUDGET-W.asked.length} 題。${W.asked.length>=2?'問夠了就按「收起」。':''}`]:['#qx','問完了，先收起問診。'];
      return W.asked.length<2?['#acts [data-wa="q"]','先問哪裡變了。']:W.look.length<2?['#acts [data-wa="tongue"]:not(:disabled), #acts [data-wa="pulse"]:not(:disabled)','再看舌把脈。']:['#acts [data-wa="his"], #monF','到門診系統改方。']; }
    return !W.dir?(his('rv')||['#hisFull .dirs','選守方、加減，還是改方。']):(his('rx')||['#send','上次的處方已經帶進來。改好就送出。']); }},
  review:{st:7,from:6,ovl:'ovlReview',at:()=>shown('ovlReview')?null:['#toRev, #uRev','到病歷室。'],next:'完成教學'},
  /* 報告判讀型 */
  uvf:{st:2,ovl:'ovlIMG',done:()=>T.look1.every(k=>xs().includes(k))&&!shown('ovlIMG'),at:()=>shown('ovlIMG')?(S.imgTab==='vf'&&!seen.has('vfOS')?['#ovlIMG [data-eye="OS"]','看完右眼，再看左眼。']:['#ovlIMG [data-close]','看完按「關閉」。']):[xq(T.look1),'按亮起來的按鈕。']},
  uother:{st:2,ovl:'ovlIMG',done:()=>T.look2.every(k=>xs().includes(k))&&!shown('ovlIMG'),at:()=>shown('ovlIMG')?(['fundus','rnfl'].some(t=>!seen.has(t))?[['fundus','rnfl'].filter(t=>!seen.has(t)).map(t=>`#ovlIMG [data-tab="${t}"]`).join(','),'眼底看完，再看神經纖維層。']:['#ovlIMG [data-close]','兩份都看過了，按「關閉」。']):[xq(T.look2),'按亮起來的按鈕。']},
  uexam:{st:2,ovl:'ovlIMG',done:()=>URG.exams.filter(x=>x.key).every(x=>xs().includes(x.k))||!!$('#acts [data-tri]'),at:()=>[URG.exams.filter(x=>!x.waste&&!xs().includes(x.k)).map(x=>`#acts [data-ux="${x.k}"]`).join(','),'自己選。查夠了就決定怎麼處理。']},
  utri:{st:2,done:()=>!!S.urg&&S.urg.tri!==null,at:()=>$('#acts [data-tri]')?['#acts [data-tri]','選一個。']:['#acts [data-ut]','按「'+UL().triBtn+'」。']},
  uref:{st:2,ovl:'ovlDay',done:()=>!!S.urg&&!!S.urg.ref,at:()=>shown('ovlDay')?['#refSend','每一欄都選好，再送出。']:null},
};
const cur=()=>T.steps[idx];
function glow(sel){ const want=sel?$$(sel).filter(e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed'):[];
  lit.filter(e=>!want.includes(e)).forEach(e=>e.classList.remove('tutglow')); want.forEach(e=>e.classList.add('tutglow'));
  if(want.length&&!lit.includes(want[0])){ const out=e=>{ const r=e.getBoundingClientRect(); return r.top>innerHeight-20||r.bottom<tutHeight()+10; }; if(want.every(out)) want[0].scrollIntoView({block:'center'}); }   // 全都在畫面外才捲過去
  lit=want; }
function draw(h,cls){ if(h===html) return; html=h; bar.className=cls||''; bar.innerHTML=h; bar.hidden=!h;
  const b=n=>bar.querySelector(`[data-t="${n}"]`);
  if(b('ok')) b('ok').onclick=()=>{ stop=null; tick(); };
  if(b('next')) b('next').onclick=()=>{ if(idx>=T.steps.length-1) on=false; else idx++; tick(); };
  if(b('skip')) b('skip').onclick=()=>{ on=false; tick(); };
  if(b('demo')) b('demo').onclick=()=>{ demoFill(DEMO); renderHIS(); hud(); tick(); };
  fitLayout(); }
function tick(){
  if(S!==lastS){ lastS=S; idx=0; stop=null; used=new Set(); seen=new Set(); }
  if(shown('ovlIMG')){ seen.add(S.imgTab); if(S.imgTab==='vf') seen.add('vf'+S.imgEye); }
  $('#btnTut').hidden=on;
  if(stop){ glow(null); return draw(`<div class="in"><span class="n">師父</span><span class="tx">${stop}</span><span class="tbtn"><button class="go" data-t="ok">知道了</button></span></div>`,'stop'); }
  if(!on){ glow(null); return draw(''); }
  let k,D; const st=stage();
  for(;;){ k=cur(); D=TSTEP[k[0]]; if(idx<T.steps.length-1&&(st>D.st||(D.done&&D.done()))) idx++; else break; }
  const early=st<(D.from||D.st);   // 還沒走到這一步的畫面（例如病人正在說話、轉場中）
  let a=null; const o=openOvl(), mine=[].concat(D.ovl||[],D.ovls||[]);
  if(o&&(!mine.includes(o.id)||([4,6].includes(st)&&o.id==='ovlHIS'))&&o.querySelector('[data-close]')) a=['#'+o.id+' [data-close]','先關掉這一頁。'];
  else if(!o&&!$('#more').hidden) a=['#dlg','點對話框，聽他說完。'];
  else if(!o&&!D.q&&$('#qmenu').classList.contains('show')) a=['#qx','先收起問診。'];
  else if(!early&&D.at) a=D.at();
  glow(a&&a[0]); if(!lit.length) a=null;   // 要按的東西還沒出現，先不提示
  draw(`<div class="in"><span class="n">師父 ${idx+1}/${T.steps.length}</span><span class="tx">${k[1]}${a&&a[1]?`<i>${a[1]}</i>`:''}</span><span class="tbtn">${D.demo&&shown('ovlHIS')&&S.hisTab==='rx'?'<button class="go" data-t="demo">先照師父的方子開</button>':''}${D.next&&(idx===0||shown('ovlReview'))?`<button class="go" data-t="next">${D.next}</button>`:''}<button class="sk" data-t="skip">跳過教學</button></span></div>`);
}
/* 做錯當場說明：第一次攔下來，再按一次就放行，讓他看到後果 */
tutStop=(at,x)=>{ if(stop) stop=null;
  for(let i=0;i<(T.stops||[]).length;i++){ const s=T.stops[i]; if(s.at!==at||used.has(i)||!s.when(x)) continue;
    used.add(i); stop=typeof s.say==='function'?s.say(x):s.say; tick(); return true; }
  return false; };
tutHeight=()=>bar.hidden?0:bar.offsetHeight;
$('#btnTut').onclick=()=>{ on=true; html=''; tick(); };
let n=0; setInterval(()=>{ tick(); if(++n%10===0) fitLayout(); },250); tick();
window.tutState=()=>({on,step:cur()[0],idx,stop,lit:lit.length});
})();
