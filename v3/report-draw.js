/* 三才眼科遊戲：寫實眼科報告繪製（全部由程式畫，不用任何真實病人影像）
   drawFundus(canvas, opt)   眼底攝影
   drawOCT(canvas, opt, fundusCanvas)  黃斑部 OCT（左邊紅外線眼底、右邊斷層），回傳厚度
   drawETDRS(canvas, thick)  黃斑厚度地圖
   drawRNFL(canvas, od, os)  視神經纖維層與視神經盤分析（雙眼）
   drawVF(canvas, opt)       視野 24-2 列印報告
   病例參數集中在 CASES。 */

function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const angD=a=>Math.atan2(Math.sin(a),Math.cos(a));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ───────── 眼底攝影 ───────── */
const FG={W:800,H:800,C:{x:400,y:400},RAD:370,M:{x:345,y:408},D:{x:592,y:392},DR:54};

/* ───────── 混合法底圖（2026-12-16）─────────
   真實正常眼底與 OCT（公開資料集 CC BY 4.0，見 報告底圖.js）當底圖，病變由程式疊上。
   頁面要先載入 報告底圖.js；底圖解碼是非同步的，畫圖前請等 REPORT_READY。
   opt.base：數字＝指定第幾張底圖；false＝用舊的全程式繪製；不填＝依 seed 挑。 */
const RB={fundus:[],oct:[],named:{},ready:false};   // named：指定名稱才會用到的底圖（近視），不進 seed 挑圖
const REPORT_READY=(async()=>{
  const D=window.REPORT_BASE_DATA; if(!D) return false;
  const load=src=>new Promise(r=>{const im=new Image(); im.onload=()=>r(im); im.onerror=()=>r(null); im.src=src;});
  for(const f of [...D.fundus,...Object.entries(D.named||{}).map(([key,v])=>({...v,key}))]){const im=await load(f.src); if(!im) continue;
    const mk=document.createElement('canvas'); mk.width=FG.W; mk.height=FG.H; const mg=mk.getContext('2d'); mg.drawImage(im,0,0,FG.W,FG.H);
    const md=mg.getImageData(0,0,FG.W,FG.H); for(let i=0;i<md.data.length;i+=4){const on=md.data[i]+md.data[i+1]+md.data[i+2]>45; md.data[i+3]=on?255:0;} mg.putImageData(md,0,0);
    const e={id:f.id,img:im,disc:f.disc,mask:mk}; if(f.key) RB.named[f.key]=e; else RB.fundus.push(e);}
  for(const o of D.oct){const im=await load(o.src); if(!im) continue;
    const c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const g=c.getContext('2d'); g.drawImage(im,0,0);
    const px=g.getImageData(0,0,c.width,c.height).data, gray=new Uint8Array(c.width*c.height);
    for(let i=0;i<gray.length;i++) gray[i]=px[i*4];
    RB.oct.push({id:o.id,w:c.width,h:c.height,gray,ilm:o.ilm,rpe:o.rpe,vs:o.vs});}
  RB.ready=true; return true;
})();
const NOISE={};
function fbm(seed){ // 平滑雜訊（0..1），讓病變邊緣不規則、內部深淺不均
  if(NOISE[seed]) return NOISE[seed]; const W=FG.W,H=FG.H,out=new Float32Array(W*H),R=rng(seed); let amp=1,tot=0;
  for(const sc of [40,20,10,5,2.5]){ const gw=Math.ceil(W/sc)+2, g=new Float32Array(gw*(Math.ceil(H/sc)+2)); for(let i=0;i<g.length;i++) g[i]=R();
    for(let y=0;y<H;y++){ const fy=y/sc,y0=fy|0,ty=fy-y0,sy=ty*ty*(3-2*ty), r0=y0*gw, r1=r0+gw;
      for(let xx=0;xx<W;xx++){ const fx=xx/sc,x0=fx|0,tx=fx-x0,sx=tx*tx*(3-2*tx);
        out[y*W+xx]+=amp*((g[r0+x0]*(1-sx)+g[r0+x0+1]*sx)*(1-sy)+(g[r1+x0]*(1-sx)+g[r1+x0+1]*sx)*sy); } }
    tot+=amp; amp*=.6; }
  for(let i=0;i<out.length;i++) out[i]/=tot; return NOISE[seed]=out;
}
function pickBase(kind,o){
  if(o.base===false||!RB.ready) return null; const L=RB[kind]; if(!L.length) return null; if(kind==='fundus'&&typeof o.base==='string') return RB.named[o.base]||L[0];
  return L[(typeof o.base==='number'?o.base:(o.seed||0))%L.length];
}

function drawFundusBase(cv,o,b){
  const oD=FG.D, oDR=FG.DR; // 暫時換成這張底圖的真實視盤位置
  if(b.disc){ FG.D={x:b.disc[0],y:b.disc[1]}; FG.DR=b.disc[2]; }
  try{ fundusOnBase(cv,o,b); } finally { FG.D=oD; FG.DR=oDR; }
}
function fundusOnBase(cv,o,b){
  const {W,H,M,D,DR}=FG; cv.width=W; cv.height=H;
  const x=cv.getContext('2d'); const R=rng(o.seed||11);
  x.fillStyle='#000'; x.fillRect(0,0,W,H);
  x.save();
  if(o.eye==='OS'){x.translate(W,0); x.scale(-1,1);}
  x.drawImage(b.img,0,0,W,H);
  if(o.rnflDef){ // 顳下方神經纖維層楔形缺損：真圖上用色彩加深
    x.save(); x.filter='blur(8px)'; x.globalCompositeOperation='multiply'; x.fillStyle='rgba(175,120,100,.45)'; x.beginPath(); x.moveTo(D.x-20,D.y+DR*.9);
    const a1=2.02,a2=2.42; x.lineTo(D.x+Math.cos(a1)*300,D.y+Math.sin(a1)*300); x.lineTo(D.x+Math.cos(a2)*290,D.y+Math.sin(a2)*290); x.closePath(); x.fill(); x.restore();
  }
  if(o.swell){ // 視盤水腫：邊界模糊
    x.save(); x.beginPath(); x.arc(D.x,D.y,DR*1.7,0,7); x.clip(); x.filter='blur(5px)'; x.drawImage(cv,0,0); x.restore();
  }
  if(o.pale){ // 視盤蒼白：去飽和再提亮
    x.save(); let g=x.createRadialGradient(D.x,D.y,DR*.2,D.x,D.y,DR*1.75);
    g.addColorStop(0,'rgba(128,128,128,.8)'); g.addColorStop(.55,'rgba(128,128,128,.68)'); g.addColorStop(.78,'rgba(128,128,128,.35)'); g.addColorStop(1,'rgba(128,128,128,0)');
    x.globalCompositeOperation='saturation'; x.fillStyle=g; x.fillRect(D.x-DR*2,D.y-DR*2,DR*4,DR*4);
    g=x.createRadialGradient(D.x,D.y,DR*.2,D.x,D.y,DR*1.1); g.addColorStop(0,'rgba(235,215,185,.3)'); g.addColorStop(.85,'rgba(235,215,185,.2)'); g.addColorStop(1,'rgba(235,215,185,0)');
    x.globalCompositeOperation='screen'; x.fillStyle=g; x.fillRect(D.x-DR*2,D.y-DR*2,DR*4,DR*4); x.restore();
  }
  const cd=o.cd||.3, cdv=o.cdv||cd;
  if(Math.max(cd,cdv)>.4){ // 杯盤比變大：在真實視盤上把中央淡區擴大（screen 混色，血管仍看得到）
    const cy=D.y+(o.notch?DR*.14:0), rx=DR*.9*cd*1.05, ry=DR*1.05*cdv*1.05;
    x.save(); x.translate(D.x-3,cy); x.scale(1,ry/rx);
    const g=x.createRadialGradient(0,0,1,0,0,rx); g.addColorStop(0,'rgba(250,230,200,.48)'); g.addColorStop(.8,'rgba(245,218,180,.42)'); g.addColorStop(.9,'rgba(240,195,150,.12)'); g.addColorStop(1,'rgba(245,205,165,0)');
    x.globalCompositeOperation='screen'; x.fillStyle=g; x.beginPath(); x.arc(0,0,rx,0,7); x.fill(); x.restore();
  }
  if(o.reflex===false){ // 蓋掉真圖的中心凹反光
    x.save(); x.filter='blur(3px)'; x.fillStyle='rgba(80,28,8,.35)'; x.beginPath(); x.arc(M.x,M.y,4.5,0,7); x.fill(); x.restore();}
  x.restore();
  { // 病變另畫一層，再用雜訊逐點混色：邊緣不規則、內部深淺不均、底下的眼底紋理透得出來
    const L=document.createElement('canvas'); L.width=W; L.height=H; const lx=L.getContext('2d');
    const S=document.createElement('canvas'); S.width=W; S.height=H; const sx=S.getContext('2d');
    const E=document.createElement('canvas'); E.width=W; E.height=H; const ex=E.getContext('2d');
    if(o.ppa) drawPPA(ex,1);
    if(o.dh){ // 視盤出血：盤緣一條放射狀、羽毛狀的火焰形出血
      sx.save(); sx.filter='blur(1.2px)'; const a0=1.95, DR2=rng(41);
      for(let k=0;k<9;k++){ const r=DR*(.85+DR2()*.5), aa=a0+(DR2()-.5)*.12;
        sx.fillStyle=`rgba(${85+DR2()*30|0},10,4,${.35+DR2()*.3})`; sx.beginPath(); sx.ellipse(D.x+Math.cos(aa)*r,D.y+Math.sin(aa)*r,1.3+DR2()*1.6,5+DR2()*6,aa-Math.PI/2,0,7); sx.fill(); }
      sx.restore(); }
    fundusLesions(lx,R,o,sx,ex);
    const id=x.getImageData(0,0,W,H);
    lesionComposite(id.data,E,b.mask,4,false,o);
    lesionComposite(id.data,L,b.mask,1.1,false,o);
    lesionComposite(id.data,S,b.mask,2,true,o);
    x.putImageData(id,0,0);
  }
  if(o.stg) fundusStg(x,o,b.mask);
  if(o.rp) fundusRP(x,o,b.mask);
  if(o.wan) fundusWan(x,o);
  if(o.pallor) fundusPallor(x,o,b.mask);
  if(o.vh) fundusVitreous(x,o,b.mask);
  if(o.rrd) fundusRrd(x,o,b.mask);
  if(o.tear) fundusTear(x,o,b.mask);
  if(o.gas) fundusGas(x,o,b.mask);
  // 統一顆粒，讓疊上去的病變和照片質感一致
  const id=x.getImageData(0,0,W,H),d=id.data;
  for(let i=0;i<d.length;i+=4){ if(d[i]+d[i+1]+d[i+2]<20) continue; const n=(R()-.5)*7; d[i]+=n; d[i+1]+=n*.8; d[i+2]+=n*.6; }
  x.putImageData(id,0,0);
  fundusText(x,o);
}

/* OCT：真實正常斷層逐欄重新取樣，做出增厚、變薄、積液、隆起，再疊囊腫與高反射點 */
function octBaseScan(o,b,R,BW,BH){
  const cx=BW/2, VS=b.vs, P=um=>um/VS, G=b.gray, mir=o.eye==='OS';
  const ci=i=>mir?BW-1-i:i;
  const at=(i,y)=>{ if(y<0) y=0; if(y>BH-1.001) y=BH-1.001; const y0=y|0,f=y-y0,k=ci(i); return G[y0*BW+k]*(1-f)+G[(y0+1)*BW+k]*f; };
  const fl=(i,y)=>G[((8+((y*7+i*13)%60))|0)*BW+ci((i*7+y*3)%BW)]; // 玻璃體的暗雜訊當積液
  const drus=[]; if(o.drusenOCT){for(let k=0;k<o.drusenOCT;k++) drus.push({x:cx+(R()-.5)*420,h:P(20+R()*45),w:16+R()*24});}
  const ga=o.gaOCT?{x:cx-10,w:o.gaOCT.w||85}:null;
  const gq=clamp(1-((1-(o.gcl||1))*.85+(1-(o.rnfl||1))*.35),.25,1), NZ=fbm(123), nz=(i,y)=>NZ[(y|0)*FG.W+i];
  const cols=[], th=[];
  for(let i=0;i<BW;i++){
    const k=ci(i), dx=i-cx, fov=1-Math.exp(-((dx/72)**2));
    const ilm0=b.ilm[k], rpe0=b.rpe[k], S2=rpe0-4, S3=rpe0+5, inner=(S2-ilm0)*.42*fov, S1=ilm0+inner;
    let elev=0; for(const d of drus) elev=Math.max(elev,d.h*Math.max(0,1-((i-d.x)/d.w)**2));
    if(o.ped) elev=Math.max(elev,P(o.ped*3.9)*Math.pow(Math.max(0,1-((dx-8)/140)**2),1.15));
    const srf=o.srf?P(o.srf*3.9)*Math.pow(Math.max(0,1-((dx+6)/(o.srfW||125))**2),o.srfSm?1.05:1.3)*(o.srfSm?1:.75+.5*nz(i,40)):0;
    const ed=(o.edema||0)*Math.exp(-((dx/170)**2)), edOut=P(ed*150), edIn=P(ed*120)*fov;
    const gaK=ga?clamp((ga.w+18-Math.abs(i-ga.x))/36,0,1):0;
    let oK=0; if(o.outer){ const u=clamp((Math.abs(dx+4)-o.outer.w)/(o.outer.f||45)+.5,0,1), sm=u*u*(3-2*u); oK=(o.outer.mid?1-sm:sm); }   // 外層視網膜（感光層）消失：mid＝中央壞，否則周邊壞
    const T2=S2-elev-srf, T1=T2-(S2-S1)*(1-Math.min(.62,.5*gaK+.52*oK))-edOut, T0=T1-inner*gq-edIn;
    cols.push({S1,S2,S3,T0,T1,T2,elev,srf,gaK,ilm0,oK});
    th.push((S3-1-T0)*VS);
  }
  const cysts=[]; if(o.cyst){for(let k=0;k<o.cyst;k++){const xk=clamp(cx+(R()-.5)*320|0,0,BW-1), c=cols[xk];
    const inINL=R()<.45; const top=inINL?c.T0+(c.T1-c.T0)*.55:c.T1, bot=inINL?c.T1:c.T2-P(40);
    const ry=Math.max(2,Math.min((bot-top)*.42,3+R()*11)), rx=5+R()*14, cy0=(top+bot)/2; cysts.push({x:xk,y:cy0,rx,ry});
    const extra=R()*3|0; for(let e=0;e<extra;e++) cysts.push({x:xk+(R()-.5)*rx*1.6,y:cy0+(R()-.5)*ry*.8,rx:rx*(.4+R()*.4),ry:ry*(.5+R()*.4)});}}
  const hrf=[]; if(o.hrf){for(let k=0;k<o.hrf;k++){const hx=clamp(cx+(R()-.5)*360|0,0,BW-1),c=cols[hx]; hrf.push({x:hx,y:c.T0+(c.T1-c.T0)*.5+R()*(c.T2-c.T1)});}}
  const out=new Uint8ClampedArray(BW*BH*4);
  for(let i=0;i<BW;i++){
    const c=cols[i];
    for(let y=0;y<BH;y++){
      let v;
      if(y<c.T0) v=at(i,y-c.T0+c.ilm0);
      else if(y<c.T1) v=at(i,c.ilm0+(y-c.T0)/Math.max(.5,c.T1-c.T0)*(c.S1-c.ilm0));
      else if(y<c.T2) v=at(i,c.S1+(y-c.T1)/Math.max(.5,c.T2-c.T1)*(c.S2-c.S1)*(1-.42*c.oK));
      else if(y<c.S2-c.elev){ v=fl(i,y); if(o.shrm&&y<c.T2+c.srf*.35*(.6+.8*nz(i,y))) v=v*.4+(95+R()*60)*(.6+.6*nz(i,y));
        const ed=Math.min(y-c.T2,c.S2-c.elev-y); if(ed<5){ const k=Math.pow(1-ed/5,1.5)*(.3+.7*R()); v=v*(1-k)+at(i,ed===y-c.T2?c.T2-1:c.S2-c.elev+1)*k*.8; } }
      else if(y<c.S3-c.elev){ v=at(i,y+c.elev); if(c.gaK) v*=1-.6*c.gaK; }
      else if(y<c.S3){ v=o.ped?fl(i,y)*.4+(40+75*nz(i,y))*(.25+.75*R()):fl(i,y)*.5+at(i,c.S2)*.32; } // PED 內容：纖維血管性，中低反射、不均勻
      else if(o.chThin){ // 脈絡膜變薄、血管變少：深度壓縮，暗的管腔大多填平，底下接較亮的鞏膜
        const yy=y-c.S3, D=P(250*o.chThin)*(1+.18*(nz(i,60)-.5)), src=c.S3+yy/o.chThin;
        const mean=(at(i,src-6)+at(i,src+6)+at(Math.max(0,i-9),src)+at(Math.min(BW-1,i+9),src))/4, fill=70*Math.exp(-yy/60)+22;
        const ch=mean*.3+at(i,Math.min(src,BH-2))*.62+fill*.3*(.8+.4*R()), sc=(58*Math.exp(-(yy-D)/34)+9)*(.8+.4*R());
        const m=clamp((yy-D)/9+.5,0,1); v=ch*(1-m)+sc*m; }
      else { v=at(i,y); if(c.gaK) v=Math.min(255,v*(1+.9*c.gaK*Math.exp(-(y-c.S3)/110))); }
      for(const q of cysts){ const e=(((i-q.x)/q.rx)**2+((y-q.y)/q.ry)**2)*(.6+.9*nz(i,y)); if(e<1.15){ const m=clamp((1.15-e)/.95+(R()-.5)*.45,0,1); v=v*(1-m)+(fl(i,y)+10*R())*m; if(m>.9) break; } }
      for(const h of hrf){ const e2=(i-h.x)**2+(y-h.y)**2; if(e2<3) v=Math.max(v,175+R()*35-e2*15); }
      const p=(y*BW+i)*4; out[p]=out[p+1]=out[p+2]=v; out[p+3]=255;
    }
  }
  return {data:out,th};
}

function drawFundus(cv,o){
  const base=pickBase('fundus',o); if(base) return drawFundusBase(cv,o,base);
  const {W,H,C,RAD,M,D,DR}=FG; cv.width=W; cv.height=H;
  const x=cv.getContext('2d'); const R=rng(o.seed||11);
  x.fillStyle='#000'; x.fillRect(0,0,W,H);
  x.save();
  if(o.eye==='OS'){x.translate(W,0); x.scale(-1,1);}
  x.beginPath(); x.arc(C.x,C.y,RAD,0,Math.PI*2); x.clip();
  let g=x.createRadialGradient(480,395,10,410,400,RAD);
  const tone=o.tone||0; // 色素深淺
  // v2：對照 RFMiD 真圖，改成偏棕、低飽和
  g.addColorStop(0,tone?'#9e5424':'#b8672e'); g.addColorStop(.35,tone?'#8a4519':'#a2551f');
  g.addColorStop(.72,tone?'#6a3010':'#7e3d15'); g.addColorStop(1,'#341205');
  x.fillStyle=g; x.fillRect(0,0,W,H);
  // 脈絡膜斑駁紋理
  for(let i=0;i<3400;i++){const px=R()*W,py=R()*H,r=3+R()*13;
    x.fillStyle=R()<.55?`rgba(90,30,8,${.012+R()*.025})`:`rgba(220,140,80,${.01+R()*.02})`;
    x.beginPath(); x.ellipse(px,py,r,r*(.4+R()*.6),R()*3.14,0,6.29); x.fill();}
  // 黃斑較暗
  g=x.createRadialGradient(M.x,M.y,0,M.x,M.y,125);
  g.addColorStop(0,'rgba(50,14,2,.66)'); g.addColorStop(.3,'rgba(70,24,6,.42)'); g.addColorStop(1,'rgba(70,24,6,0)');
  x.fillStyle=g; x.fillRect(0,0,W,H);
  // 照明不均（真照片常見）
  for(let i=0;i<4;i++){const bx=C.x+(R()-.5)*RAD*1.4,by=C.y+(R()-.5)*RAD*1.4,br=RAD*(.4+R()*.5);
    g=x.createRadialGradient(bx,by,0,bx,by,br); const lt=R()<.5; g.addColorStop(0,lt?'rgba(230,150,90,.10)':'rgba(30,8,0,.14)'); g.addColorStop(1,'rgba(0,0,0,0)');
    x.fillStyle=g; x.fillRect(0,0,W,H);}
  fundusStriations(x,R,o);
  if(o.rnflDef){ // 顳下方神經纖維層楔形缺損
    x.save(); x.filter='blur(6px)'; x.fillStyle='rgba(70,12,2,.22)'; x.beginPath(); x.moveTo(D.x-20,D.y+DR*.9);
    const a1=2.02,a2=2.42; x.lineTo(D.x+Math.cos(a1)*300,D.y+Math.sin(a1)*300); x.lineTo(D.x+Math.cos(a2)*290,D.y+Math.sin(a2)*290); x.closePath(); x.fill(); x.restore();
  }
  drawDiscBody(x,o);
  drawCup(x,o);
  const segs=buildVessels(R,o);
  fundusSheen(x,R,o,segs);
  paintVessels(x,segs,o);
  if(o.dh){ // 視盤出血（條狀）
    x.save(); x.filter='blur(1px)'; x.fillStyle='rgba(150,12,6,.85)'; x.beginPath(); x.ellipse(D.x-18,D.y+DR*1.02,3,10,.5,0,7); x.fill(); x.restore();}
  fundusLesions(x,R,o);
  x.save(); x.filter='blur(5px)'; x.fillStyle='rgba(35,6,0,.45)'; x.beginPath(); x.arc(M.x,M.y,13,0,7); x.fill(); x.restore();
  if(o.reflex!==false){ // 中心凹反光
    x.fillStyle='rgba(255,236,200,.65)'; x.beginPath(); x.arc(M.x,M.y,2.4,0,7); x.fill();
    x.save(); x.filter='blur(3px)'; x.strokeStyle='rgba(255,220,180,.07)'; x.lineWidth=5; x.beginPath(); x.ellipse(M.x,M.y,40,32,0,0,7); x.stroke(); x.restore();}
  g=x.createRadialGradient(C.x,C.y,RAD*.5,C.x,C.y,RAD);
  g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(.86,'rgba(20,4,0,.18)'); g.addColorStop(1,'rgba(0,0,0,.6)');
  x.fillStyle=g; x.fillRect(0,0,W,H);
  g=x.createLinearGradient(0,C.y,0,C.y+RAD); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,'rgba(10,2,0,.35)');
  x.fillStyle=g; x.fillRect(0,0,W,H);
  x.restore();
  // 柔焦與顆粒
  x.filter='blur(0.7px)'; x.drawImage(cv,0,0); x.filter='none';
  const id=x.getImageData(0,0,W,H),d=id.data;
  for(let i=0;i<d.length;i+=4){ if(d[i]+d[i+1]+d[i+2]<8) continue; const n=(R()-.5)*13; d[i]+=n; d[i+1]+=n*.8; d[i+2]+=n*.6; }
  x.putImageData(id,0,0);
  fundusText(x,o);
}

function fundusRP(x,o,mask){ // 中周邊骨針狀色素、小動脈變細、視神經盤蠟黃；o.rp 控制多寡
  const {W,H,M,D,DR}=FG, V=rng(515+(o.seed||0)), N=fbm(333), mir=o.eye==='OS', X=px=>mir?W-px:px, dx0=X(D.x), mx0=X(M.x);
  const id=x.getImageData(0,0,W,H), d=id.data, src=new Uint8ClampedArray(d), off=[]; for(let a=-3;a<=3;a++) for(let b=-3;b<=3;b++) if(a*a+b*b<=8) off.push((b*W+a)*4);
  // 血管變細：亮部往內擴一圈，再把整體明暗校回來
  const di=new Uint8ClampedArray(src); for(let py=4;py<H-4;py++) for(let px=4;px<W-4;px++){ const p=(py*W+px)*4; if(src[p]+src[p+1]+src[p+2]<45||Math.hypot(px-dx0,py-D.y)<DR*.8) continue; for(let c=0;c<3;c++){ let m=0; for(const q of off) if(src[p+q+c]>m) m=src[p+q+c]; di[p+c]=m; } }
  const mk=a=>{ const c=document.createElement('canvas'); c.width=W; c.height=H; c.getContext('2d').putImageData(new ImageData(a,W,H),0,0); const e=document.createElement('canvas'); e.width=W; e.height=H; const g=e.getContext('2d'); g.filter='blur(14px)'; g.drawImage(c,0,0); return g.getImageData(0,0,W,H).data; };
  const b0=mk(src), b1=mk(di);
  for(let py=0;py<H;py++) for(let px=0;px<W;px++){ const p=(py*W+px)*4; if(src[p]+src[p+1]+src[p+2]<45) continue;
    const e=Math.hypot((px-mx0)/1.15,py-M.y), k=clamp((e-120)/110,0,1)*(.55+.7*N[py*W+px]);   // 中周邊色素上皮萎縮：偏灰、斑駁
    for(let c=0;c<3;c++) d[p+c]=di[p+c]-(b1[p+c]-b0[p+c]);
    const l=.3*d[p]+.59*d[p+1]+.11*d[p+2], g=k*.5; d[p]=d[p]*(1-g)+(l*1.02+8)*g; d[p+1]=d[p+1]*(1-g)+(l*.93+3)*g; d[p+2]=d[p+2]*(1-g)+l*.72*g; }
  x.putImageData(id,0,0);
  x.save(); if(mir){ x.translate(W,0); x.scale(-1,1); }
  let g=x.createRadialGradient(D.x,D.y,DR*.1,D.x,D.y,DR*1.12); g.addColorStop(0,'rgba(224,190,132,.62)'); g.addColorStop(.86,'rgba(206,160,104,.6)'); g.addColorStop(1,'rgba(218,180,116,0)');
  x.fillStyle=g; x.beginPath(); x.arc(D.x,D.y,DR*1.12,0,7); x.fill(); x.restore();   // 視神經盤蠟黃
  const L=document.createElement('canvas'); L.width=W; L.height=H; const q=L.getContext('2d'); if(mir){ q.translate(W,0); q.scale(-1,1); } q.lineCap='round'; q.lineJoin='round';
  const spic=(cx,cy,s,dir)=>{ const n=3+V()*3|0; for(let k=0;k<n;k++){ let a=dir+k*6.283/n+(V()-.5)*.9, px=cx, py=cy, w=s*(.15+V()*.12); const m=3+V()*4|0;
      for(let j=0;j<m;j++){ const l=s*(.28+V()*.3); a+=(V()-.5)*.8; const nx=px+Math.cos(a)*l, ny=py+Math.sin(a)*l; q.strokeStyle=`rgba(${44+V()*22|0},${27+V()*12|0},20,${.4+V()*.35})`; q.lineWidth=Math.max(.7,w); q.beginPath(); q.moveTo(px,py); q.lineTo(nx,ny); q.stroke();
        if(V()<.35){ const b=a+(V()<.5?1:-1)*(.6+V()*.6); q.lineWidth=Math.max(.6,w*.6); q.beginPath(); q.moveTo(nx,ny); q.lineTo(nx+Math.cos(b)*l*.7,ny+Math.sin(b)*l*.7); q.stroke(); } px=nx; py=ny; w*=.72; } }
    q.fillStyle='rgba(44,26,18,.55)'; q.beginPath(); q.ellipse(cx,cy,s*.2,s*.15,dir,0,7); q.fill(); };
  const cl=[]; for(let i=0;i<13;i++) cl.push([V()*6.283,238+V()*95]);   // 成群分布，疏密不均
  for(let i=0,t=0;i<175*o.rp&&t<5000;t++){ const c=cl[V()*cl.length|0], fr=V()<.3, a=fr?V()*6.283:c[0]+(V()-.5)*.62, r=fr?215+V()*140:c[1]+(V()-.5)*80, px=400+Math.cos(a)*r, py=400+Math.sin(a)*r;
    if(r>356||Math.hypot((px-M.x)/1.15,py-M.y)<175||Math.hypot(px-D.x,py-D.y)<DR+34) continue; spic(px,py,3.5+V()*V()*10,a+V()); i++; }
  q.setTransform(1,0,0,1,0,0); q.globalCompositeOperation='destination-in'; q.drawImage(mask,0,0);
  x.save(); x.globalCompositeOperation='multiply'; x.filter='blur(1.3px)'; x.drawImage(L,0,0); x.restore();
}
function stgGrain(W,H,R){ // 2 到 6 像素的細碎雜訊（0..1）
  const out=new Float32Array(W*H); for(const [sc,am] of [[7,.45],[3.2,.55]]){ const gw=Math.ceil(W/sc)+2, g=new Float32Array(gw*(Math.ceil(H/sc)+2)); for(let i=0;i<g.length;i++) g[i]=R();
    for(let y=0;y<H;y++){ const fy=y/sc,y0=fy|0,sy=fy-y0; for(let q=0;q<W;q++){ const fx=q/sc,x0=fx|0,tx=fx-x0,a=y0*gw+x0; out[y*W+q]+=am*((g[a]*(1-tx)+g[a+1]*tx)*(1-sy)+(g[a+gw]*(1-tx)+g[a+gw+1]*tx)*sy); } } }
  return out;
}
function fundusStg(x,o,mask){ // 黃斑地圖狀萎縮：露出脈絡膜大血管與金黃斑駁底，夾黑色色素團，外圍淡黃斑點；o.stg＝{rx,ry,pig:[[x,y,大小]]}
  const {W,H,M,D,DR}=FG, s=o.stg, seed=o.seed||0, V=rng(733+seed), N=fbm(340+seed), N2=fbm(520+seed), H1=stgGrain(W,H,rng(88+seed)), mir=o.eye==='OS';
  const cv=()=>{ const c=document.createElement('canvas'); c.width=W; c.height=H; return c; }, fl=g=>{ if(mir){ g.translate(W,0); g.scale(-1,1); } };
  const src=x.getImageData(0,0,W,H), d=src.data, bl=cv(), bg=bl.getContext('2d'); bg.filter='blur(11px)'; bg.drawImage(x.canvas,0,0); const B=bg.getImageData(0,0,W,H).data;
  // 脈絡膜血管：橘紅色寬帶，彎曲、交錯
  const ch=cv(), cg=ch.getContext('2d'); fl(cg); cg.lineCap='round'; cg.lineJoin='round';
  for(let i=0;i<62;i++){ let a=V()*6.283, px=M.x+(V()-.5)*s.rx*2.3, py=M.y+(V()-.5)*s.ry*2.3; const w=2+V()*V()*6.5, L=11+V()*18|0, bend=(V()-.5)*.34;
    cg.filter=`blur(${.8+V()*1.4}px)`; cg.strokeStyle=`rgba(${184+V()*40|0},${62+V()*32|0},${30+V()*16|0},${.45+V()*.45})`; cg.lineWidth=w; cg.beginPath(); cg.moveTo(px,py);
    for(let k=0;k<L;k++){ a+=bend+(V()-.5)*.35; px+=Math.cos(a)*7; py+=Math.sin(a)*7; cg.lineTo(px,py); } cg.stroke(); }
  const C=cg.getImageData(0,0,W,H).data;
  // 黃色斑點：外圍稀疏，淡而小
  const fk=cv(), fg=fk.getContext('2d'); fl(fg); fg.lineCap='round';
  for(let i=0;i<(s.fleck||70);i++){ const a=V()*6.283, r=1.12+V()*V()*1.15, px=M.x+Math.cos(a)*s.rx*r*1.05, py=M.y+Math.sin(a)*s.ry*r*1.1, t=V()*3.14, l=2+V()*4.5;
    if(Math.hypot(px-D.x,py-D.y)<DR+16) continue; fg.filter=`blur(${1.5+V()*1.3}px)`; fg.strokeStyle=`rgba(214,172,98,${.16+V()*.26})`; fg.lineWidth=2.4+V()*3;
    fg.beginPath(); fg.moveTo(px-Math.cos(t)*l,py-Math.sin(t)*l); fg.quadraticCurveTo(px+(V()-.5)*4,py+(V()-.5)*4,px+Math.cos(t)*l,py+Math.sin(t)*l); fg.stroke(); }
  const F=fg.getImageData(0,0,W,H).data;
  for(let py=0;py<H;py++) for(let q=0;q<W;q++){ const p=(py*W+q)*4; if(B[p]+B[p+1]+B[p+2]<45) continue;
    const lx=mir?W-1-q:q, i=py*W+lx, dx=(lx-M.x)/s.rx, dy=(py-M.y)/s.ry, e=Math.hypot(dx,dy)+(N[i]-.5)*.46; if(e>3) continue;
    const vs=1+(clamp((d[p+1]+6)/(B[p+1]+6),.45,1.25)-1)*clamp((Math.hypot(lx-M.x,py-M.y)-34)/22,0,1);   // 視網膜血管相對暗度，壓回萎縮區上
    const halo=clamp((1.75-e)/.75,0,1)*.32; let r=d[p]*(1-halo*.42), g=d[p+1]*(1-halo*.1), b=d[p+2]*(1-halo*.05)+halo*9;
    const fa=F[p+3]/255; r+=(F[p]*fa+r*(1-fa)-r); g=F[p+1]*fa+g*(1-fa); b=F[p+2]*fa+b*(1-fa);
    const ew=.2+.42*clamp((N[(py*W+((lx+260)%W))]-.35)*2.6,0,1), m0=clamp((1.06-e)/ew,0,1), m=m0*m0*(3-2*m0)*.94; if(m>0){
      // 中心金黃斑駁、外圈偏橘紅；細碎亮點取高頻雜訊，不用均勻顆粒
      const t=clamp((N2[i]-.5)*3+.5,0,1), hf=clamp((H1[i]-.5)*3.4+.5,0,1), cen=clamp(1.25-e*.95,0,1), y=clamp(cen*.75+t*.55-.25,0,1), k2=(hf-.5)*(.34+.4*y);
      let ar=152+52*y+58*k2, ag=78+68*y+66*k2, ab=38+34*y+34*k2;
      const ca=C[p+3]/255*(1-.38*y*(.4+.6*hf)); ar=ar*(1-ca)+C[p]*ca; ag=ag*(1-ca)+C[p+1]*ca; ab=ab*(1-ca)+C[p+2]*ca;
      const vv=vs<.96?Math.pow(vs,1.5):1; ar*=.5+.5*vv; ag*=vv; ab*=vv;
      r=r*(1-m)+ar*m; g=g*(1-m)+ag*m; b=b*(1-m)+ab*m; }
    for(const z of s.pig){ const zx=(lx-M.x-z[0])/z[2], zy=(py-M.y-z[1])/(z[2]*(z[3]||.75)), zd=Math.hypot(zx,zy); if(zd>2.6) continue;
      const ze=zd+(H1[i]-.5)*3.1+(N2[i]-.5)*2.4, k=clamp((1.02-ze)/.42,0,1)*(.72+.2*H1[i]); if(k>0){ r=r*(1-k)+38*k; g=g*(1-k)+30*k; b=b*(1-k)+22*k; } }
    d[p]=r; d[p+1]=g; d[p+2]=b; }
  const out=cv(); out.getContext('2d').putImageData(src,0,0); x.save(); x.setTransform(1,0,0,1,0,0); x.filter='blur(.7px)'; x.drawImage(out,0,0); x.restore();
}
function fundusWan(x,o){ // 整體視網膜偏蒼白：降飽和、紅色退掉、略提亮；o.wan＝0 到 1
  const {W,H}=FG, k=o.wan, id=x.getImageData(0,0,W,H), d=id.data;
  for(let p=0;p<d.length;p+=4){ const s=d[p]+d[p+1]+d[p+2]; if(s<36) continue; const f=clamp((s-36)/60,0,1)*k, l=.4*d[p]+.5*d[p+1]+.1*d[p+2];
    const v=clamp(l*1.36+18,0,226); d[p]=d[p]*(1-f)+Math.min(238,v*1.2)*f; d[p+1]=d[p+1]*(1-f)+v*.92*f; d[p+2]=d[p+2]*(1-f)+v*.68*f; }
  x.putImageData(id,0,0);
}
function fundusPallor(x,o,mask){ // 後極部視網膜缺血變白，中心凹仍透紅
  const {W,H,M,D,DR}=FG; const L=document.createElement('canvas'); L.width=W; L.height=H; const g=L.getContext('2d');
  if(o.eye==='OS'){g.translate(W,0); g.scale(-1,1);}
  g.filter='blur(60px)'; g.fillStyle='rgba(226,206,172,.72)'; g.beginPath(); g.ellipse(M.x+45,M.y,265,225,0,0,7); g.fill();
  g.filter='blur(30px)'; g.fillStyle='rgba(238,224,196,.55)'; g.beginPath(); g.ellipse(M.x,M.y,105,90,0,0,7); g.fill();
  g.globalCompositeOperation='destination-out'; g.filter='blur(5px)'; g.fillStyle='#000'; g.beginPath(); g.ellipse(M.x,M.y,21,18,0,0,7); g.fill();
  g.filter='blur(9px)'; g.fillStyle='rgba(0,0,0,.75)'; g.beginPath(); g.arc(D.x,D.y,DR,0,7); g.fill();
  g.globalCompositeOperation='destination-in'; g.filter='none'; g.drawImage(mask,0,0);
  const src=document.createElement('canvas'); src.width=W; src.height=H; src.getContext('2d').drawImage(x.canvas,0,0);
  x.save(); x.setTransform(1,0,0,1,0,0); x.drawImage(L,0,0);
  x.globalCompositeOperation='multiply'; x.globalAlpha=.6; x.drawImage(src,0,0); x.globalAlpha=1; // 血管壓回來
  x.globalCompositeOperation='screen'; x.globalAlpha=.42; x.drawImage(src,0,0); x.globalAlpha=1; x.globalCompositeOperation='source-over';
  x.filter='blur(7px)'; x.fillStyle='rgba(150,30,14,.75)'; const mx=o.eye==='OS'?W-M.x:M.x; x.beginPath(); x.ellipse(mx,M.y,17,15,0,0,7); x.fill(); x.restore();
}
function fundusVitreous(x,o,mask){ // 玻璃體混濁：整體模糊變暗，紅褐色團塊與絲狀影，下方較濃
  const {W,H}=FG, V=rng(919), N=fbm(717), N2=fbm(231), K=o.vh===true?1:o.vh; // vh：true＝濃，0 到 1＝較淡
  const c=document.createElement('canvas'); c.width=W; c.height=H; const g=c.getContext('2d'); g.filter=`blur(${6*K}px)`; g.drawImage(x.canvas,0,0);
  const id=g.getImageData(0,0,W,H), d=id.data;
  for(let py=0;py<H;py++) for(let px=0;px<W;px++){ const q=py*W+px,p=q*4;
    const low=clamp((py-H*.3)/(H*.6),0,1), a=clamp(.5+.36*low+(N[q]-.5)*1.05,.3,.96)*K, t=.55+.8*N2[q];
    d[p]=d[p]*(1-a)+74*t*a; d[p+1]=d[p+1]*(1-a)+19*t*a; d[p+2]=d[p+2]*(1-a)+9*t*a; }
  g.filter='none'; g.putImageData(id,0,0);
  for(let i=0;i<4;i++){ let px=W*(.3+V()*.4),py=H*(.36+V()*.2),a=.9+V()*1.3; // 由細粒聚成的絲狀血絮，粗細不一、慢慢彎
    for(let k=0;k<46;k++){ a+=(V()-.5)*.55; px+=Math.cos(a)*7; py+=Math.sin(a)*6; g.filter=`blur(${7+V()*7}px)`; g.fillStyle=`rgba(30,4,2,${(.1+V()*.16)*K})`; g.beginPath(); g.ellipse(px+(V()-.5)*16,py+(V()-.5)*16,8+V()*20,6+V()*13,V()*3,0,7); g.fill(); } }
  g.filter='blur(30px)'; g.fillStyle=`rgba(38,5,2,${.55*K})`; g.beginPath(); g.ellipse(W*.5,H*.86,W*.36,H*.16,0,0,7); g.fill();
  g.filter='none'; g.globalCompositeOperation='destination-in'; if(o.eye==='OS'){g.translate(W,0); g.scale(-1,1);} g.drawImage(mask,0,0);
  x.save(); x.setTransform(1,0,0,1,0,0); x.fillStyle='#000'; x.fillRect(0,0,W,H); x.drawImage(c,0,0); x.restore();
}
/* 第 16 章：剝離、裂孔、雷射、氣泡。座標以右眼為準（左眼自動鏡像） */
function fundusRrd(x,o,mask){ // 上方視網膜剝離：灰白、不透明、有皺褶，血管彎曲變暗；o.rrd＝{y,sag}（下緣位置）
  const {W,H}=FG, s=o.rrd, mir=o.eye==='OS', N=fbm(611), K=mask.getContext('2d').getImageData(0,0,W,H).data, id=x.getImageData(0,0,W,H), d=id.data, c=document.createElement('canvas'); c.width=W; c.height=H;
  const cg=c.getContext('2d'); cg.filter='blur(1.6px)'; cg.drawImage(x.canvas,0,0); const B=cg.getImageData(0,0,W,H).data;
  const b2=document.createElement('canvas'); b2.width=W; b2.height=H; const bg=b2.getContext('2d'); bg.filter='blur(16px)'; bg.drawImage(x.canvas,0,0); const S=bg.getImageData(0,0,W,H).data;
  const sm=(a,b)=>Math.sin(a/61+1.3+1.1*Math.sin(b/83))+.7*Math.sin(b/47+2.1+.9*Math.sin(a/71))+.45*Math.sin((a+b)/37+.6);   // 平滑起伏，不用細雜訊
  const wave=(a,b)=>{ const t=b*1.05+a*.28+26*sm(a,b); return .62*Math.pow(.5+.5*Math.sin(t/19),1.6)-.3+.16*Math.sin(t/8.6+a/70)*(.5+.5*Math.sin(a/90+b/60))+.14*sm(b*1.3,a*.9); };
  for(let py=0;py<H;py++) for(let q=0;q<W;q++){ const p=(py*W+q)*4, lx=mir?W-1-q:q; if(!K[(py*W+lx)*4+3]) continue;
    const edge=s.y+s.sag*Math.sin((lx-60)/680*Math.PI)+26*Math.sin(lx/88+.7)+(N[py*W+lx]-.5)*18, k=clamp((edge-py)/44,0,1), m=k*k*(3-2*k);
    const sh=clamp(1-Math.abs(py-edge-7)/14,0,1)*.2;                               // 下緣一道淡影
    if(m<=0){ if(sh>0){ d[p]*=1-sh; d[p+1]*=1-sh; d[p+2]*=1-sh; } continue; }
    const w=wave(lx,py), dx=Math.round(Math.sin(py/23+sm(lx,py))*8*m), dy=Math.round(Math.sin(lx/27+sm(py,lx))*7*m);
    const sp=(clamp(py+dy,0,H-1)*W+clamp(q+dx,0,W-1))*4, v=clamp((B[sp+1]+5)/(S[sp+1]+5),.42,1.2), vv=v<.95?Math.pow(v,1.15):1;
    const rg=Math.exp(-(((edge-py-30-10*sm(lx,40))/13)**2))*(.16+.14*Math.sin(lx/52+2)); const L=(.3*S[p]+.59*S[p+1]+.11*S[p+2]), lum=clamp(L*.62+66,58,150)*(1+.52*w+rg)*(.96+.08*N[py*W+lx]);
    const r=lum*1.24*(.35+.65*vv), g=lum*.93*vv, b=lum*.68*vv, a=m*.86;
    d[p]=d[p]*(1-a)+r*a; d[p+1]=d[p+1]*(1-a)+g*a; d[p+2]=d[p+2]*(1-a)+b*a; }
  x.putImageData(id,0,0);
}
function fundusTear(x,o,mask){ // 馬蹄形裂孔：瓣連在周邊側，圓弧朝後極部；o.tear＝{x,y,r}；o.laser＝'new' 新鮮光斑、'old' 色素疤
  const {W,H,M}=FG, t=o.tear, V=rng(1601), N=fbm(77), mk=()=>{ const c=document.createElement('canvas'); c.width=W; c.height=H; const g=c.getContext('2d'); if(o.eye==='OS'){ g.translate(W,0); g.scale(-1,1); } return [c,g]; };
  const ang=Math.atan2(M.y-t.y,M.x-t.x)-Math.PI/2, put=(g,f)=>{ g.save(); g.translate(t.x,t.y); g.rotate(ang); f(g); g.restore(); };  // +y 朝黃斑
  const [c,g]=mk(), r=t.r;
  if(o.laser){ const rows=o.laser==='old'?[1.75,2.25]:[1.7,2.2,2.72];
    put(g,g=>{ rows.forEach((k,i)=>{ const n=Math.round(k*r*6.283/(r*.62)); for(let j=0;j<n;j++){ const a=j/n*6.283+i*.2+(V()-.5)*.2, rr=r*k*(1+(V()-.5)*.13), px=Math.cos(a)*rr, py=Math.sin(a)*rr*1.12, z=r*(.13+V()*.11); g.globalAlpha=.45+V()*.5; g.filter='blur('+(.8+V()*1.4)+'px)';
      const G=g.createRadialGradient(px,py,0,px,py,z*1.35);
      if(o.laser==='old'){ if(V()<.12) continue; const dk=V()<.45; G.addColorStop(0,dk?'rgba(44,28,18,.8)':'rgba(222,180,124,.62)'); G.addColorStop(.45,dk?'rgba(74,42,24,.6)':'rgba(214,168,112,.55)'); G.addColorStop(.75,'rgba(206,158,104,.3)'); G.addColorStop(1,'rgba(214,172,120,0)'); }
      else { G.addColorStop(0,'rgba(244,234,208,.9)'); G.addColorStop(.6,'rgba(232,214,178,.7)'); G.addColorStop(1,'rgba(222,196,150,0)'); }
      g.fillStyle=G; g.beginPath(); g.arc(px,py,z*1.35,0,7); g.fill(); } }); }); }
  if(o.laser!=='old'){
    put(g,g=>{ g.filter='blur(4px)'; g.fillStyle='rgba(196,176,148,.55)'; g.beginPath(); g.ellipse(0,0,r*1.28,r*1.3,0,0,7); g.fill();   // 裂孔邊緣一圈灰白
      g.filter='blur(1.4px)'; g.fillStyle='rgb(176,58,28)'; g.beginPath(); g.moveTo(-r*.92,-r*.75); g.bezierCurveTo(-r*1.05,r*.55,-r*.5,r*1.02,0,r); g.bezierCurveTo(r*.55,r*.98,r*1.02,r*.5,r*.9,-r*.75); g.quadraticCurveTo(0,-r*.35,-r*.92,-r*.75); g.fill();
      g.filter='blur(3px)'; for(let i=0;i<9;i++){ g.strokeStyle=`rgba(${V()<.5?'214,104,52':'128,32,14'},.4)`; g.lineWidth=2+V()*4; g.beginPath(); const a=(V()-.5)*r*1.3,b=(V()-.2)*r; g.moveTo(a-r*.3,b); g.quadraticCurveTo(a,b+(V()-.5)*r*.6,a+r*.3,b+(V()-.5)*r*.3); g.stroke(); }
      g.filter='blur(3px)'; g.fillStyle='rgba(40,14,6,.5)'; g.beginPath(); g.ellipse(r*.08,-r*.12,r*.5,r*.52,0,0,7); g.fill();            // 瓣的影子
      g.filter='blur(1.2px)'; const G=g.createLinearGradient(0,-r,0,r*.35); G.addColorStop(0,'rgb(172,150,122)'); G.addColorStop(.7,'rgb(206,186,156)'); G.addColorStop(1,'rgb(226,210,184)'); g.fillStyle=G;
      g.beginPath(); g.moveTo(-r*.62,-r*.95); g.bezierCurveTo(-r*.55,-r*.2,-r*.34,r*.3,-r*.02,r*.3); g.bezierCurveTo(r*.32,r*.3,r*.5,-r*.2,r*.6,-r*.95); g.closePath(); g.fill(); }); }
  g.setTransform(1,0,0,1,0,0); g.filter='none'; g.globalCompositeOperation='destination-in'; if(o.eye==='OS'){ g.translate(W,0); g.scale(-1,1); } g.drawImage(mask,0,0);
  // 用雜訊微調深淺，邊緣才不會像貼上去
  const id=c.getContext('2d').getImageData(0,0,W,H), d=id.data; for(let i=0;i<W*H;i++){ if(!d[i*4+3]) continue; const f=.86+.3*N[i]; d[i*4]*=f; d[i*4+1]*=f; d[i*4+2]*=f; d[i*4+3]*=.94; }
  const c2=document.createElement('canvas'); c2.width=W; c2.height=H; c2.getContext('2d').putImageData(id,0,0);
  x.save(); x.setTransform(1,0,0,1,0,0); x.filter='blur(.7px)'; x.drawImage(c2,0,0); x.restore();
}
function fundusGas(x,o,mask){ // 眼內剩下的小氣泡：浮在最上面，下緣一道弧形反光
  const {W,H}=FG, [cx,cy,r]=o.gas, L=document.createElement('canvas'); L.width=W; L.height=H; const g=L.getContext('2d');
  g.save(); g.beginPath(); g.arc(cx,cy,r,0,7); g.clip(); g.filter='blur(5px) brightness(.72) saturate(.7)'; g.drawImage(x.canvas,0,0); g.filter='none';
  const G=g.createRadialGradient(cx,cy,r*.72,cx,cy,r); G.addColorStop(0,'rgba(20,12,8,0)'); G.addColorStop(.8,'rgba(20,10,6,.45)'); G.addColorStop(.93,'rgba(232,222,204,.5)'); G.addColorStop(1,'rgba(30,14,8,.55)'); g.fillStyle=G; g.fillRect(0,0,W,H); g.restore();
  g.filter='blur(2.5px)'; g.lineCap='round'; g.strokeStyle='rgba(255,250,238,.75)'; g.lineWidth=5; g.beginPath(); g.arc(cx,cy,r*.88,1.05,1.5); g.stroke(); g.filter='none';
  g.globalCompositeOperation='destination-in'; if(o.eye==='OS'){ g.translate(W,0); g.scale(-1,1); } g.drawImage(mask,0,0);
  x.save(); x.setTransform(1,0,0,1,0,0); x.filter='blur(1px)'; x.drawImage(L,0,0); x.restore();
}
function fundusText(x,o){
  if(o.noText) return; const {W,H}=FG;
  x.fillStyle='#e8e8e8'; x.font='bold 30px Arial'; x.fillText(o.eye,28,54);
  x.font='15px Consolas,monospace'; x.fillStyle='#aaa';
  x.fillText(o.date||'2026/12/06  10:42',W-205,40);
  x.fillText('45°  FLASH 50  ISO 200',24,H-26);
  x.textAlign='right'; x.fillText('免散瞳眼底攝影（模擬）',W-24,H-26); x.textAlign='left';
}

function fundusSheen(x,R,o,segs){ // 年輕眼底的視網膜反光：沿血管弧旁的白色絲光與黃斑周圍反光環
  const k=o.sheen!=null?o.sheen:.6; if(k<=0) return;
  const {M,DR}=FG; x.save(); x.lineCap='round'; x.filter='blur(4px)';
  for(const s of segs){ if(s.depth>1) continue; const p=s.pts;
    for(const side of [-1,1]){ let on=R()<.6;
      for(let i=6;i<p.length;i+=2){ if(R()<.05) on=!on; if(!on) continue;
        const [x0,y0,w0]=p[i-2],[x1,y1]=p[i]; const a=Math.atan2(y1-y0,x1-x0)+side*Math.PI/2, off=w0+4+R()*5;
        x.strokeStyle=`rgba(225,210,185,${(.05+R()*.08)*k})`; x.lineWidth=5+R()*7;
        x.beginPath(); x.moveTo(x0+Math.cos(a)*off,y0+Math.sin(a)*off); x.lineTo(x1+Math.cos(a)*off,y1+Math.sin(a)*off); x.stroke(); } } }
  x.lineWidth=7; for(let i=0;i<7;i++){ const a0=R()*6.283, r=DR*2.6+R()*14;
    x.strokeStyle=`rgba(225,205,175,${(.05+R()*.07)*k})`; x.beginPath(); x.ellipse(M.x,M.y,r*1.1,r*.95,0,a0,a0+.5+R()*.9); x.stroke(); }
  x.restore();
}

function fundusStriations(x,R,o){
  const {M,D}=FG; x.save(); x.lineCap='round'; x.filter='blur(1.5px)';
  for(let i=0;i<240;i++){
    const a0=R()*Math.PI*2; const sup=Math.sin(a0)<0, temporal=Math.cos(a0)<-.05;
    if(o.rnflDef && !sup && a0>1.95 && a0<2.5) continue;
    if(o.pale && R()<.6) continue;
    let px=FG.D.x+Math.cos(a0)*FG.DR*1.25, py=FG.D.y+Math.sin(a0)*FG.DR*1.35, a=a0;
    x.beginPath(); x.moveTo(px,py);
    for(let s=0;s<55;s++){
      if(temporal){const vx=px-M.x,vy=py-M.y,dd=Math.hypot(vx,vy)||1,dir=sup?1:-1; a+=angD(Math.atan2(-dir*vx/dd,dir*vy/dd)-a)*.07;}
      a+=(R()-.5)*.05; px+=Math.cos(a)*4; py+=Math.sin(a)*4; x.lineTo(px,py);
      if(Math.hypot(px-M.x,py-M.y)<70) break;
    }
    x.strokeStyle=`rgba(255,215,170,${.006+R()*.012})`; x.lineWidth=1.5+R()*2.2; x.stroke();
  }
  x.restore();
}

function drawDiscBody(x,o){
  const {D,DR}=FG;
  let g=x.createRadialGradient(D.x,D.y,DR*.9,D.x,D.y,DR*1.7);
  g.addColorStop(0,'rgba(235,120,80,.38)'); g.addColorStop(1,'rgba(235,120,80,0)');
  x.fillStyle=g; x.beginPath(); x.arc(D.x,D.y,DR*1.7,0,7); x.fill();
  if(o.ppa) drawPPA(x);
  const rim=o.pale?['#f3e4cc','#e6cba8']:['#f6a27a','#df7048'];
  if(o.swell) x.filter='blur(4px)';
  g=x.createRadialGradient(D.x,D.y,2,D.x,D.y,DR*1.05);
  g.addColorStop(0,rim[0]); g.addColorStop(.82,rim[1]); g.addColorStop(1,'rgba(190,85,45,.9)');
  x.fillStyle=g; x.beginPath(); x.ellipse(D.x,D.y,DR*.9,DR*1.05,0,0,7); x.fill(); x.filter='none';
  x.strokeStyle='rgba(110,35,12,.35)'; x.lineWidth=2; x.beginPath(); x.ellipse(D.x,D.y,DR*.9,DR*1.05,0,0,7); x.stroke();
}

function drawPPA(x,k=1){ // 顳側視盤旁萎縮：外緣不規則、寬窄不一，夾著色素
  const {D,DR}=FG, PR=rng(77);
  const ph=[PR()*6,PR()*6,PR()*6], wob=t=>.5+.25*Math.sin(t*3+ph[0])+.15*Math.sin(t*7+ph[1])+.1*Math.sin(t*13+ph[2]);
  x.save(); x.filter='blur(1.5px)'; x.beginPath();
  const t0=Math.PI*.58, t1=Math.PI*1.42;
  for(let t=t0;t<=t1;t+=.04){ const taper=Math.sin((t-t0)/(t1-t0)*Math.PI), r=DR*(.98+(.08+.22*wob(t))*taper); x.lineTo(D.x+Math.cos(t)*r*.95,D.y+Math.sin(t)*r*1.08); }
  for(let t=t1;t>=t0;t-=.04){ x.lineTo(D.x+Math.cos(t)*DR*.9,D.y+Math.sin(t)*DR*1.02); }
  x.closePath(); x.fillStyle=`rgba(200,165,125,${.42*k})`; x.fill(); x.restore();
  for(let i=0;i<20;i++){const t=t0+PR()*(t1-t0), r=DR*(1.0+PR()*.25);
    x.fillStyle=`rgba(${55+PR()*40|0},${28+PR()*20|0},14,${(.2+PR()*.3)*k})`; x.beginPath(); x.arc(D.x+Math.cos(t)*r*.95,D.y+Math.sin(t)*r*1.08,.8+PR()*1.8,0,7); x.fill();}
}

function drawCup(x,o){
  const {D,DR}=FG; const cd=o.cd||.3, cv=o.cdv||cd; const cy=D.y+(o.notch?DR*.14:0);
  const g=x.createRadialGradient(D.x-3,cy,1,D.x-3,cy,DR*Math.max(cd,cv)*1.08);
  g.addColorStop(0,'rgba(255,248,232,.97)'); g.addColorStop(.72,'rgba(252,230,198,.9)'); g.addColorStop(1,'rgba(250,215,175,0)');
  x.fillStyle=g; x.beginPath(); x.ellipse(D.x-3,cy,DR*.9*cd*1.08,DR*1.05*cv*1.08,0,0,7); x.fill();
}

function buildVessels(R,o){
  const {M,D,C,RAD}=FG; const A=o.attn||1, V=o.vdil||1; const segs=[],q=[];
  const base=[ // 種類, 角度, 粗細, 模式, 方向, 弧半徑, dx, dy
    ['v',-1.95,6.2,'arc',1,150,-3,-8],['a',-1.72,4.3,'arc',1,138,4,-9],
    ['v',1.95,6.4,'arc',-1,155,-3,8],['a',1.72,4.3,'arc',-1,142,4,9],
    ['v',-0.78,4.2,'free',0,0,4,-6],['a',-0.52,3.1,'free',0,0,6,-3],
    ['v',0.82,4.2,'free',0,0,4,6],['a',0.56,3.1,'free',0,0,6,3],
    ['a',3.02,1.6,'free',0,0,-8,-2],['v',3.26,1.8,'free',0,0,-8,3]];
  for(const b of base){
    q.push({kind:b[0],x:D.x+b[6],y:D.y+b[7],a:b[1],w:b[2]*(b[0]==='a'?A:V),mode:b[3],dir:b[4],r0:b[5],
      max:b[3]==="arc"?680:520,wig:.07,decay:.9975,bp:.03,minb:36,depth:0,
      bv:!!(o.brvo&&b[0]==='v'&&b[4]===1)});
  }
  let guard=0;
  while(q.length&&guard++<700){
    const s=q.shift(); let px=s.x,py=s.y,a=s.a,w=s.w; const pts=[[px,py,w]]; let trav=0;
    while(w>.5&&trav<s.max){
      let da=(R()-.5)*s.wig*(s.bv&&trav>60?3.2:1)*(o.tort||1);
      const out=Math.atan2(py-D.y,px-D.x);
      if(s.mode==='free'&&trav>20) da+=angD(out-a)*.025;
      if(s.mode==='arc'){const vx=px-M.x,vy=py-M.y,d=Math.hypot(vx,vy);let tx=s.dir*vy/d,ty=-s.dir*vx/d;const Rt=s.r0+trav*.2;const k=1.5*(Rt-d)/Rt;tx+=k*vx/d;ty+=k*vy/d;da+=angD(Math.atan2(ty,tx)-a)*.06*Math.min(1,trav/60);}
      const fx=px-M.x,fy=py-M.y,fd=Math.hypot(fx,fy);
      if(fd<85) da+=angD(Math.atan2(fy,fx)-a)*.12*(85-fd)/85;
      if(fd<34) break;
      a+=da; px+=Math.cos(a)*3.5; py+=Math.sin(a)*3.5; trav+=3.5; w*=s.decay;
      if(Math.hypot(px-C.x,py-C.y)>RAD+8) break;
      pts.push([px,py,w*(s.bv&&trav>60?1.45:1)]);
      if(trav>s.minb&&R()<s.bp&&w>1.1&&s.depth<4){
        const side=R()<.5?-1:1;
        let ca=a+side*(.45+R()*.5); if(Math.abs(angD(ca-out))>1.15) ca=a-side*(.45+R()*.5);
        q.push({kind:s.kind,x:px,y:py,a:ca,w:w*(.5+R()*.2),mode:'free',max:160+R()*260,wig:.07,decay:.994,bp:.022,minb:34,depth:s.depth+1,bv:s.bv&&trav>60});
        w*=.9;
      }
    }
    segs.push({kind:s.kind,pts,bv:s.bv,depth:s.depth,mode:s.mode});
  }
  return segs;
}

function paintVessels(x,segs,o){
  x.save(); x.lineCap='round'; x.lineJoin='round';
  const order=[...segs.filter(s=>s.kind==='v'),...segs.filter(s=>s.kind==='a')];
  for(const s of order){
    const p=s.pts; if(p.length<2) continue;
    const body=s.kind==='v'?(s.bv?'rgba(62,8,3,.94)':'rgba(88,18,8,.92)'):(o.pale?'rgba(170,62,38,.85)':'rgba(148,36,18,.9)');
    for(const pass of [0,1,2]){
      for(let i=1;i<p.length;i++){
        const w=p[i][2];
        if(pass===0){x.strokeStyle='rgba(60,8,2,.10)'; x.lineWidth=w+1.2;}
        else if(pass===1){x.strokeStyle=body; x.lineWidth=w;}
        else { if(w<1.6) continue; x.strokeStyle=s.kind==='a'?'rgba(255,200,165,.35)':'rgba(255,170,140,.14)'; x.lineWidth=w*.25;}
        x.beginPath(); x.moveTo(p[i-1][0],p[i-1][1]); x.lineTo(p[i][0],p[i][1]); x.stroke();
      }
    }
  }
  x.restore();
}

function lesionComposite(d,L,mask,blur,soft,o){ // 把病變層逐點混進照片
  const {W,H}=FG; const lx=L.getContext('2d'); lx.globalCompositeOperation='destination-in'; lx.drawImage(mask,0,0);
  const L2=document.createElement('canvas'); L2.width=W; L2.height=H; const l2=L2.getContext('2d'); l2.filter=`blur(${blur}px)`; l2.drawImage(L,0,0);
  const ld=l2.getImageData(0,0,W,H).data, N=fbm(91+(o.seed||0)%7), N2=fbm(57), mir=o.eye==='OS';
  for(let py=0;py<H;py++) for(let px=0;px<W;px++){
    const q=py*W+(mir?W-1-px:px), la=ld[q*4+3]/255; if(la<.02) continue;
    const lr=ld[q*4],lg=ld[q*4+1],lb=ld[q*4+2], mx=Math.max(lr,lg,lb), sat=mx?(mx-Math.min(lr,lg,lb))/mx:0, lum=.3*lr+.59*lg+.11*lb;
    // 小病變：邊緣依雜訊不規則；大片或柔軟的（火焰狀出血、棉絮斑）：只做深淺不均，不切硬邊
    const a=soft?clamp(la*(.35+1.1*N[q]),0,1):clamp((la-.2+.6*(N[q]-.5))*2.1,0,1)*(.72+.28*N2[q]); if(a<=0) continue;
    const p=(py*W+px)*4, br=d[p],bg=d[p+1],bb=d[p+2];
    let r,g,bl;
    if(lum<130&&sat>.5){ r=Math.min(br,br*lr/255*2.6); g=bg*lg/255*1.75; bl=bb*lb/255*1.75; }           // 出血、色素：相乘，保留紋理
    else if(lum>=130){ r=255-(255-br)*(255-lr)/255; g=255-(255-bg)*(255-lg)/255; bl=255-(255-bb)*(255-lb)/255; // 滲出、萎縮：濾色
      r=r*.6+lr*.4; g=g*.6+lg*.4; bl=bl*.6+lb*.4; }
    else { r=lr; g=lg; bl=lb; }                                                              // 灰綠色新生血管膜：直接疊
    d[p]=br+(r-br)*a; d[p+1]=bg+(g-bg)*a; d[p+2]=bb+(bl-bb)*a;
  }
}
function fundusLesions(x,R,o,xs,xe){
  xs=xs||x; xe=xe||x; // xe：較大、邊緣要不規則的病變（萎縮區、視盤旁萎縮） // xs：柔軟、大片的病變另畫一層
  const {M,D}=FG;
  const dot=(px,py,r,c)=>{x.fillStyle=c; x.beginPath(); x.arc(px,py,r,0,7); x.fill();};
  const pole=rmax=>{const t=R()*6.283,r=Math.sqrt(R())*rmax; return [M.x+Math.cos(t)*r*1.15,M.y+Math.sin(t)*r];};
  const blot=(px,py,r,c)=>{const n=2+R()*4|0; x.fillStyle=c; for(let k=0;k<n;k++){x.beginPath(); x.ellipse(px+(R()-.5)*r*1.1,py+(R()-.5)*r*1.1,r*(.35+R()*.5),r*(.25+R()*.45),R()*3,0,7); x.fill();}};
  const fluffy=(cx,cy,rx,ry,c)=>{const x=xs; x.fillStyle=c; for(let k=0;k<11;k++){const t=R()*6.283,q=Math.sqrt(R()); x.beginPath(); x.ellipse(cx+Math.cos(t)*rx*q*.8,cy+Math.sin(t)*ry*q*.8,rx*(.3+R()*.35),ry*(.3+R()*.35),R()*3,0,7); x.fill();}};
  x.save();
  if(o.dr){
    const n=o.dr;
    for(let i=0;i<45*n;i++){const [px,py]=pole(270); if(Math.hypot(px-M.x,py-M.y)<22) continue; dot(px,py,1.1+R()*1.3,'rgba(88,10,4,.9)');}
    x.filter='blur(1.1px)';
    for(let i=0;i<14*n;i++){const [px,py]=pole(310); blot(px,py,3+R()*5,`rgba(${70+R()*25|0},9,3,${.6+R()*.3})`);}
    x.filter='none';
    const ex={x:M.x+58,y:M.y-42};
    for(let i=0;i<40*n;i++){const t=R()*6.283,r=24+R()*15, px=ex.x+Math.cos(t)*r*1.25, py=ex.y+Math.sin(t)*r, c=`rgba(238,${198+R()*20|0},${100+R()*40|0},${.6+R()*.3})`; if(R()<.35) blot(px,py,2+R()*3,c); else dot(px,py,.8+R()*1.8,c);}
    for(let i=0;i<35;i++){const [px,py]=pole(105); dot(px,py,.8+R()*1.5,`rgba(235,200,115,${.55+R()*.3})`);}
    x.filter='blur(7px)';
    xs.filter='blur(5px)'; for(let i=0;i<(n>1?6:2);i++){const t=R()*6.283; fluffy(M.x+30+Math.cos(t)*190,M.y+Math.sin(t)*150,12+R()*9,8+R()*5,'rgba(236,222,205,.14)');}
    x.filter='none';
  }
  if(o.npdr){ // 散在微血管瘤、點片狀出血，少量滲出；n 控制多寡
    const n=o.npdr;
    for(let i=0;i<34*n;i++){const [px,py]=pole(285); if(Math.hypot(px-M.x,py-M.y)<45||Math.hypot(px-D.x,py-D.y)<FG.DR+8) continue; dot(px,py,1.1+R()*1.4,'rgba(88,10,4,.9)');}
    x.filter='blur(1.1px)';
    for(let i=0;i<15*n;i++){const [px,py]=pole(310); if(Math.hypot(px-M.x,py-M.y)<60||Math.hypot(px-D.x,py-D.y)<FG.DR+12) continue; blot(px,py,3+R()*5,`rgba(${70+R()*25|0},9,3,${.6+R()*.3})`);}
    x.filter='none';
    for(let i=0;i<16*n;i++){const px=M.x-40+(R()-.5)*62,py=M.y-128+(R()-.5)*40,c=`rgba(238,${198+R()*20|0},${100+R()*40|0},${.55+R()*.3})`; R()<.4?blot(px,py,2+R()*2.5,c):dot(px,py,.8+R()*1.7,c);}
    xs.filter='blur(4px)'; fluffy(M.x+70,M.y+135,13,8,'rgba(236,222,205,.2)'); if(n>1) fluffy(M.x+120,M.y-150,14,9,'rgba(236,222,205,.2)'); xs.filter='none';
  }
  if(o.brvoOld){ // 顳上方扇形區：轉暗、量減少的火焰狀出血，滲出增多
    xs.save(); xs.filter='blur(24px)'; xs.fillStyle='rgba(50,12,4,.3)'; xs.beginPath(); xs.moveTo(D.x-30,D.y-30);
    for(let t=-2.9;t<=-1.9;t+=.1){xs.lineTo(D.x+Math.cos(t)*340,D.y+Math.sin(t)*300);} xs.closePath(); xs.fill(); xs.restore();
    xs.save(); xs.filter='blur(1.8px)';
    for(let i=0;i<330;i++){ const th=-2.92+R()*1.08, r=70+Math.pow(R(),.8)*290, px=D.x+Math.cos(th)*r, py=D.y+Math.sin(th)*r*.9;
      if(py>M.y-30||Math.hypot(px-M.x,py-M.y)<55) continue;
      const ori=Math.atan2(py-M.y,px-M.x)+Math.PI/2+(R()-.5)*.4;
      xs.fillStyle=`rgba(${48+R()*22|0},10,4,${.25+R()*.4})`; xs.beginPath(); xs.ellipse(px,py,4+R()*9,1.4+R()*2.4,ori,0,7); xs.fill(); }
    xs.restore();
    xs.filter='blur(5px)'; for(let i=0;i<3;i++) fluffy(M.x+30+R()*150,M.y-85-R()*85,11+R()*6,7+R()*4,'rgba(236,222,205,.17)'); xs.filter='none';
    for(let i=0;i<75;i++){const t=-Math.PI*(.08+.84*R()), r=44+R()*34; dot(M.x+Math.cos(t)*r*1.2,M.y+Math.sin(t)*r*.85,1+R()*1.8,`rgba(238,204,118,${.55+R()*.35})`);}
  }
  if(o.nv){ // 視盤上與血管旁細小彎曲的新生血管網
    const NR=rng(808), tuft=(cx,cy,rad,n)=>{ xs.save(); xs.lineCap='round'; xs.filter='blur(.5px)';
      for(let i=0;i<n;i++){ let a=NR()*6.283, px=cx+(NR()-.5)*rad*.5, py=cy+(NR()-.5)*rad*.5; xs.strokeStyle=`rgba(${118+NR()*30|0},14,8,${.6+NR()*.3})`; xs.lineWidth=1.1+NR()*1.1; xs.beginPath(); xs.moveTo(px,py);
        for(let k=0;k<16;k++){ a+=(NR()-.5)*1.7; px+=Math.cos(a)*rad*.13; py+=Math.sin(a)*rad*.13; const d=Math.hypot(px-cx,py-cy); if(d>rad) a=Math.atan2(cy-py,cx-px); xs.lineTo(px,py);} xs.stroke(); } xs.restore(); };
    tuft(D.x-6,D.y-20,62,22); tuft(D.x-120,D.y-185,58,11); tuft(D.x-150,D.y+190,52,9);
  }
  if(o.brvo){
    // v2：對照真圖，出血為大片、暗紅、沿神經纖維走向的扇形區
    xs.save(); xs.filter='blur(22px)'; xs.fillStyle='rgba(50,8,2,.55)'; xs.beginPath(); xs.moveTo(D.x-30,D.y-30);
    for(let t=-2.95;t<=-1.75;t+=.1){xs.lineTo(D.x+Math.cos(t)*360,D.y+Math.sin(t)*320);} xs.closePath(); xs.fill(); xs.restore();
    xs.save(); xs.filter='blur(2px)';
    for(let i=0;i<760;i++){
      const th=-2.95+R()*1.2, r=45+Math.pow(R(),.7)*330;
      const px=D.x+Math.cos(th)*r, py=D.y+Math.sin(th)*r*.9;
      if(py>M.y-18||Math.hypot(px-M.x,py-M.y)<40) continue;
      const ori=Math.atan2(py-M.y,px-M.x)+Math.PI/2+(R()-.5)*.35;
      xs.fillStyle=`rgba(${58+R()*30|0},8,3,${.28+R()*.38})`;
      xs.beginPath(); xs.ellipse(px,py,5+R()*11,1.5+R()*2.5,ori,0,7); xs.fill();
    }
    xs.restore();
    x.filter='blur(7px)';
    xs.filter='blur(5px)'; for(let i=0;i<4;i++){fluffy(M.x+20+R()*160,M.y-80-R()*90,11+R()*7,7+R()*4,'rgba(236,222,205,.14)');}
    x.filter='none';
    for(let i=0;i<30;i++){const t=-Math.PI*R(), r=40+R()*25; dot(M.x+Math.cos(t)*r*1.2,M.y+Math.sin(t)*r*.8,1+R()*1.6,`rgba(235,200,115,${.55+R()*.3})`);}
  }
  if(o.wamd){
    x.filter='blur(2.2px)';
    for(let i=0;i<10;i++){blot(M.x+(R()-.5)*75,M.y+(R()-.5)*55,26+R()*22,`rgba(${65+R()*30|0},8,4,.4)`);}
    xs.save(); xs.filter='blur(3px)'; xs.fillStyle='rgba(84,90,62,.38)'; for(let k=0;k<5;k++){xs.beginPath(); xs.ellipse(M.x+6+(R()-.5)*16,M.y+3+(R()-.5)*12,12+R()*10,9+R()*7,R()*3,0,7); xs.fill();} xs.restore();
    x.filter='none';
    for(let i=0;i<45;i++){const t=R()*6.283,r=70+R()*22; dot(M.x+Math.cos(t)*r*1.15,M.y+Math.sin(t)*r,1+R()*1.8,'rgba(245,212,120,.9)');}
  }
  if(o.wetTx){ // 濕性、打針治療中：小片灰綠色膜，少量殘留出血與滲出
    xs.save(); xs.filter='blur(4px)'; xs.fillStyle='rgba(84,90,62,.42)'; for(let k=0;k<5;k++){xs.beginPath(); xs.ellipse(M.x+8+(R()-.5)*22,M.y+4+(R()-.5)*16,13+R()*10,9+R()*7,R()*3,0,7); xs.fill();} xs.restore();
    x.filter='blur(1.6px)'; for(let i=0;i<4;i++){const t=R()*6.283; blot(M.x+8+Math.cos(t)*34,M.y+4+Math.sin(t)*25,6+R()*6,`rgba(${70+R()*25|0},9,4,.55)`);}
    x.filter='none'; for(let i=0;i<34;i++){const t=.4+R()*2.6,r=58+R()*22; dot(M.x+Math.cos(t)*r*1.15,M.y+Math.sin(t)*r,1+R()*1.7,'rgba(245,212,120,.8)');}
  }
  if(o.mhem){ // 黃斑下大片新鮮出血
    const HR=rng(515); xs.save(); xs.filter='blur(7px)'; xs.fillStyle='rgba(72,7,3,.8)';
    for(let k=0;k<13;k++){const t=HR()*6.283,q=Math.sqrt(HR()); xs.beginPath(); xs.ellipse(M.x+12+Math.cos(t)*62*q,M.y+8+Math.sin(t)*46*q,34+HR()*24,26+HR()*20,HR()*3,0,7); xs.fill();} xs.restore();
    x.filter='blur(2px)'; for(let i=0;i<12;i++){const t=HR()*6.283; blot(M.x+12+Math.cos(t)*78,M.y+8+Math.sin(t)*58,12+HR()*14,`rgba(${74+HR()*24|0},8,4,.6)`);} x.filter='none';
  }
  if(o.csc){ // 中漿：圓盤狀漿液性隆起，色稍暗，邊緣一圈淡淡反光
    const cx=M.x+5, cy=M.y-3, r=82; xs.save(); let g=xs.createRadialGradient(cx,cy,4,cx,cy,r);
    g.addColorStop(0,'rgba(120,58,28,.55)'); g.addColorStop(.75,'rgba(120,58,28,.42)'); g.addColorStop(1,'rgba(120,58,28,0)'); xs.fillStyle=g; xs.beginPath(); xs.ellipse(cx,cy,r*1.08,r,0,0,7); xs.fill();
    xs.filter='blur(3px)'; xs.lineWidth=5; for(const [a,b,c] of [[2.7,4.3,.22],[5.3,6.3,.16],[.8,1.7,.14]]){xs.strokeStyle=`rgba(236,206,165,${c})`; xs.beginPath(); xs.ellipse(cx,cy,r*1.06,r*.98,0,a,b); xs.stroke();} xs.restore();
    for(let i=0;i<14;i++){const [px,py]=pole(60); dot(px,py,.8+R()*1.1,'rgba(238,212,150,.55)');}
  }
  if(o.drusen){
    x.filter='blur(1.6px)';
    for(let i=0;i<o.drusen;i++){const [px,py]=pole(100); (R()<.3?blot:dot)(px,py,1.5+R()*R()*5,`rgba(236,${195+R()*20|0},${115+R()*30|0},${.4+R()*.3})`);}
    x.filter='none';
  }
  if(o.ga){ // 地圖狀萎縮：數個橢圓合成不規則邊界，透出脈絡膜大血管
    const gx=M.x-8,gy=M.y+6, GR=rng(303);
    const blobs=[[0,0,36,28,.2]]; for(let i=0;i<5;i++){const t=GR()*6.283; blobs.push([Math.cos(t)*22,Math.sin(t)*16,14+GR()*12,11+GR()*9,GR()*3]);}
    xe.save(); xe.beginPath(); for(const [bx,by,rx,ry,ro] of blobs){xe.moveTo(gx+bx+rx,gy+by); xe.ellipse(gx+bx,gy+by,rx,ry,ro,0,7);} xe.fillStyle='rgba(212,140,92,.75)'; xe.fill(); xe.restore();
    xs.save(); xs.beginPath(); for(const [bx,by,rx,ry,ro] of blobs){xs.moveTo(gx+bx+rx,gy+by); xs.ellipse(gx+bx,gy+by,rx,ry,ro,0,7);} xs.clip(); xs.lineCap='round'; xs.filter='blur(2.5px)';
    for(let i=0;i<6;i++){ // 透出的脈絡膜大血管：方向不一、彎曲、分叉
      xs.strokeStyle=`rgba(165,70,35,${.35+GR()*.25})`; xs.lineWidth=5+GR()*6; let a0=GR()*6.283, px=gx+(GR()-.5)*70, py=gy+(GR()-.5)*50;
      xs.beginPath(); xs.moveTo(px-Math.cos(a0)*60,py-Math.sin(a0)*60);
      for(let k=0;k<8;k++){a0+=(GR()-.5)*.7; px+=Math.cos(a0)*14; py+=Math.sin(a0)*14; xs.lineTo(px,py);} xs.stroke();}
    xs.restore();
    for(let i=0;i<10;i++){const [bx,by,rx,ry]=blobs[GR()*blobs.length|0], t=GR()*6.283; dot(gx+bx+Math.cos(t)*rx,gy+by+Math.sin(t)*ry,.8+GR()*1.5,'rgba(50,22,10,.45)');}
  }
  x.restore();
}

/* ───────── OCT 黃斑部 ───────── */
function drawOCT(cv,o,fundusCv){
  const IRW=330,GAP=14,BW=780,BH=380,TOP=34; cv.width=IRW+GAP+BW; cv.height=TOP+BH+26;
  const x=cv.getContext('2d'); x.fillStyle='#000'; x.fillRect(0,0,cv.width,cv.height);
  x.font='13px Arial'; x.fillStyle='#cfcfcf';
  if(fundusCv){
    x.save(); x.filter=o.ir||(pickBase('fundus',o)?'grayscale(1) brightness(1.9) contrast(1.45)':'grayscale(1) contrast(1.7) brightness(1.1)');
    const mx=o.eye==='OS'?FG.W-FG.M.x:FG.M.x;
    x.drawImage(fundusCv,mx-185,FG.M.y-185,370,370,0,TOP,IRW,IRW); x.restore();
    const ly=TOP+IRW/2;
    x.strokeStyle='#38f26a'; x.lineWidth=1.6; x.beginPath(); x.moveTo(IRW*.1,ly); x.lineTo(IRW*.9,ly); x.stroke();
    x.beginPath(); x.moveTo(IRW*.9,ly); x.lineTo(IRW*.9-9,ly-5); x.lineTo(IRW*.9-9,ly+5); x.closePath(); x.fillStyle='#38f26a'; x.fill();
    x.fillStyle='#cfcfcf'; x.fillText('IR 30°  ART [HS]',4,22);
    x.fillText(o.eye,IRW-26,22);
  }
  // v2（2026-12-14 對照 OCTDL 真圖修正）：碗狀弧度、µm 換算、平滑中心凹、柔和層次、脈絡膜管腔、細顆粒雜訊
  const R=rng(o.seed||5), cx=BW/2; let VS=3.9; // 每像素 3.9 µm（縱向），每毫米 130 像素（橫向）
  const nas=i=>(o.eye==='OS'?-(i-cx):(i-cx));
  const P=um=>um/VS;
  const tilt=o.tilt!=null?o.tilt:(R()-.5)*30, bowl=o.bowl!=null?o.bowl:48+R()*22;
  // 隱結、囊腫、血管影、高反射點
  const drus=[]; if(o.drusenOCT){for(let k=0;k<o.drusenOCT;k++) drus.push({x:cx+(R()-.5)*420,h:5+R()*11,w:16+R()*24});}
  const vessels=[]; for(let k=0;k<8;k++){let vx; do{vx=R()*BW;}while(Math.abs(vx-cx)<95); vessels.push({x:vx,w:2+R()*2.5,s:.35+R()*.3});}
  const ga=o.gaOCT?{x:cx-10,w:85}:null;
  // 逐欄算各層界線
  const cols=[];
  for(let i=0;i<BW;i++){
    const dx=i-cx,u=dx/(BW/2);
    const fov=1-Math.exp(-((dx/72)**2)), cen=Math.exp(-((dx/52)**2));
    const bruch=282-bowl*u*u+tilt*u;
    let elev=0; for(const d of drus) elev=Math.max(elev,d.h*Math.max(0,1-((i-d.x)/d.w)**2));
    if(o.ped) elev=Math.max(elev,o.ped*Math.pow(Math.max(0,1-((dx-8)/115)**2),.55));
    const rpeTop=bruch-P(18)-elev;
    const srf=o.srf?o.srf*Math.pow(Math.max(0,1-((dx+6)/(o.srfW||125))**2),.75):0;
    const ed=(o.edema||0)*Math.exp(-((dx/170)**2));
    const inGA=ga&&Math.abs(i-ga.x)<ga.w;
    const gaK=ga?clamp((ga.w+18-Math.abs(i-ga.x))/36,0,1):0;
    const photo=rpeTop-srf, iz=photo-P(14), ez=photo-P(34)*(1+.15*cen), elm=photo-P(62+30*cen)*(1-.5*gaK);
    const onl=P(62+75*cen+ed*150)*(1-.55*gaK);
    const onlTop=elm-onl, opl=P(24)*fov+1, inl=P(32+ed*120)*fov+1;
    const g=o.gcl||1;
    const ipl=P(34)*fov*(.7+.3*g), gcl=P(34)*fov*(1+.6*Math.exp(-(((Math.abs(dx)-125)/70)**2)))*g;
    const rn=P((10+34/(1+Math.exp(-(nas(i)-110)/65)))*(o.rnfl||1)+4)*fov;
    const oplTop=onlTop-opl, inlTop=oplTop-inl, iplTop=inlTop-ipl, gclTop=iplTop-gcl, ilm=gclTop-rn;
    const chT=P(250+40*cen)*(1+.12*Math.sin(i/37+R()*.2));
    cols.push({bruch,rpeTop,elev,srf,photo,iz,ez,elm,onlTop,oplTop,inlTop,iplTop,gclTop,ilm,inGA,chT});
  }
  const cysts=[]; if(o.cyst){for(let k=0;k<o.cyst;k++){const cxk=cx+(R()-.5)*320|0; const c=cols[clamp(cxk,0,BW-1)];
    const inINL=R()<.45; const top=inINL?c.inlTop:c.onlTop, bot=inINL?c.oplTop:c.elm;
    const ry=Math.min((bot-top)*.42,3+R()*11); cysts.push({x:cxk,y:(top+bot)/2,rx:5+R()*14,ry});}}
  const hrf=[]; if(o.hrf){for(let k=0;k<o.hrf;k++){const hx=cx+(R()-.5)*360|0,c=cols[clamp(hx,0,BW-1)]; hrf.push({x:hx,y:c.inlTop+R()*(c.elm-c.inlTop)});}}
  // 脈絡膜紋理（以 Bruch 膜為 0 的展平座標）：淺層小管腔、深層大管腔
  const CH=160, ch=document.createElement('canvas'); ch.width=BW; ch.height=CH; const c2=ch.getContext('2d');
  c2.fillStyle='rgb(255,255,255)'; c2.fillRect(0,0,BW,CH);
  c2.filter='blur(1.4px)';
  for(let k=0;k<300;k++){const px=R()*BW,py=6+R()*80,deep=py/80,r=1.5+deep*deep*9+R()*2;
    c2.fillStyle=`rgba(0,0,0,${.22+R()*.3})`; c2.beginPath(); c2.ellipse(px,py,r*(1.6+R()),r*.75,(R()-.5)*.25,0,7); c2.fill();}
  c2.filter='none';
  const chd=c2.getImageData(0,0,BW,CH).data;
  // 每欄的直條紋（深層常見）
  const colF=[]; let cf=1; for(let i=0;i<BW;i++){cf+=(1+(R()-.5)*.5-cf)*.35; colF.push(cf);}
  const ob=pickBase('oct',o); let baseTh=null;
  const img=x.createImageData(BW,BH),d=img.data;
  if(ob){ const r=octBaseScan(o,ob,rng((o.seed||5)+99),BW,BH); d.set(r.data); baseTh=r.th; } else
  for(let i=0;i<BW;i++){
    const c=cols[i]; let shadow=1, vTop=-1, vH=0;
    for(const v of vessels){ if(Math.abs(i-v.x)<v.w){shadow=v.s; vH=v.w*1.6; vTop=c.gclTop+(c.iplTop-c.gclTop)*.3;} }
    for(let y=0;y<BH;y++){
      let I;
      if(y<c.ilm) I=.02;
      else if(y<c.gclTop) I=.74;
      else if(y<c.iplTop) I=.42;
      else if(y<c.inlTop) I=.54;
      else if(y<c.oplTop) I=.2;
      else if(y<c.onlTop) I=.5;
      else if(y<c.elm) I=.15;
      else if(c.inGA&&y<c.rpeTop) I=.12;
      else if(y<c.elm+1.5) I=.42;
      else if(y<c.ez) I=.2;
      else if(y<c.ez+2.5) I=.82;
      else if(y<c.iz) I=.3;
      else if(y<c.iz+2) I=.6;
      else if(y<c.photo) I=.3;
      else if(y<c.rpeTop) I=(o.shrm&&y<c.photo+c.srf*.35)?.45:.03;
      else if(y<c.rpeTop+P(18)) I=c.inGA?.35:.92;
      else if(y<c.bruch) I=o.ped?.1:.62;
      else { // 脈絡膜與鞏膜
        const yy=y-c.bruch, inCh=yy<c.chT;
        const t=chd[(Math.min(CH-1,yy|0)*BW+i)*4]/255;
        const fall=Math.exp(-yy/170)*(c.inGA?1.7:1);
        I=inCh? (.1+.36*t*t)*fall : (.2*Math.exp(-(yy-c.chT)/140))*Math.exp(-yy/260);
        I*=colF[i];
      }
      if(vTop>0){ if(y>vTop&&y<vTop+vH) I=Math.max(I,.7); else if(y>=vTop+vH) I*=shadow; }
      for(const cy of cysts){ if(((i-cy.x)/cy.rx)**2+((y-cy.y)/cy.ry)**2<1){I=.03; break;} }
      for(const h of hrf){ if((i-h.x)**2+(y-h.y)**2<4){I=.9;} }
      let sp=0; for(let q=0;q<4;q++) sp-=Math.log(1-R()*.999);
      const v=I*sp*.25+.008*R();
      const gch=255*Math.pow(Math.min(1,v),.9);
      const k=(y*BW+i)*4; d[k]=d[k+1]=d[k+2]=gch; d[k+3]=255;
    }
  }
  const off=document.createElement('canvas'); off.width=BW; off.height=BH; off.getContext('2d').putImageData(img,0,0);
  x.save(); x.filter=ob?'blur(0.3px)':'blur(0.8px)'; x.drawImage(off,IRW+GAP,TOP); x.restore(); if(ob) VS=ob.vs;
  if(o.dim){ x.fillStyle=`rgba(0,0,0,${1-o.dim})`; x.fillRect(IRW+GAP,TOP,BW,BH); } // 屈光介質混濁：訊號變弱
  if(o.ast){ const A=rng(77); x.save(); x.beginPath(); x.rect(IRW+GAP,TOP,BW,BH); x.clip(); x.filter='blur(0.6px)'; // 星狀玻璃體：視網膜上方懸浮的高反射點
    for(let k=0;k<o.ast;k++){ x.fillStyle=`rgba(235,235,235,${.45+A()*.5})`; x.beginPath(); x.ellipse(IRW+GAP+20+A()*(BW-40),TOP+8+Math.pow(A(),1.2)*118,1.6+A()*3.2,1.2+A()*1.8,0,0,7); x.fill(); } x.restore(); }
  x.fillStyle='#cfcfcf'; x.font='13px Arial';
  x.fillText('OCT 20° (6.0 mm)  ART (25)  Q: 33 [HS]',IRW+GAP+4,22);
  if(!o.noText){
  const sx=IRW+GAP+18, sy=TOP+BH-14;
  x.strokeStyle='#fff'; x.lineWidth=1.5; x.beginPath(); x.moveTo(sx,sy-P(200)); x.lineTo(sx,sy); x.lineTo(sx+26,sy); x.stroke();
  x.fillStyle='#fff'; x.fillText('200 µm',sx+32,sy);
  }
  // 厚度（µm）：ILM 到 Bruch 膜
  const th=baseTh||cols.map(c=>(c.bruch-c.ilm)*VS);
  return {th,cx,pxmm:130};
}

/* 第 17 章：B 型超音波（程式模擬）。o＝{eye,blood:0到1 積血多寡,pvd:後玻璃體膜}；探頭在左，後極在右 */
function drawBScan(cv,o){
  const W=900,H=620; cv.width=W; cv.height=H; const x=cv.getContext('2d'); x.fillStyle='#000'; x.fillRect(0,0,W,H);
  const R=rng(o.seed||61), NA=420, ND=620, N=fbm(o.seed2||404), bl=o.blood||0;
  const AX=-250, AY=H/2, D0=262, D1=1030, AM=.40;                    // 虛擬扇形頂點、深度範圍、半角
  const GX=395, GY=H/2, GA=292, GB=262;                             // 眼球橢圓
  const gauss=()=>{let s=0; for(let q=0;q<3;q++) s-=Math.log(1-R()*.999); return s/3;};
  let sp=new Float32Array(NA*ND); for(let i=0;i<sp.length;i++) sp[i]=gauss();
  const t=new Float32Array(NA*ND);                                  // 斑點沿角度方向拉長，越深越長
  for(let a=0;a<NA;a++) for(let d=0;d<ND;d++){ const w=2+Math.round(d/ND*3); let s=0,n=0; for(let k=-w;k<=w;k++){const b=a+k; if(b<0||b>=NA) continue; s+=sp[b*ND+d]; n++;} t[a*ND+d]=s/n; }
  const MEM=[ // [從眼球中心看的角度（負＝上方）, 離視網膜多遠]；第 1 組初診，第 2 組兩週後
    [[-74,0],[-60,.035],[-46,.10],[-33,.075],[-18,.17],[-5,.145],[8,.24],[20,.255],[33,.32],[46,.29],[58,.16],[70,0]],
    [[-78,0],[-62,.08],[-48,.19],[-34,.14],[-20,.26],[-6,.22],[9,.31],[22,.35],[36,.41],[50,.33],[62,.17],[74,0]]];
  const wall=[]; for(let a=0;a<NA;a++) wall.push((N[((a*2)%800)*800+90]-.5)*7);
  const B=new Float32Array(NA*ND);
  for(let a=0;a<NA;a++){ const th=(a/(NA-1)*2-1)*AM, ct=Math.cos(th), st=Math.sin(th); let shade=1;
    for(let d=0;d<ND;d++){ const r=D0+(D1-D0)*d/ND, px=AX+r*ct, py=AY+r*st, ex=(px-GX)/GA, ey=(py-GY)/GB, e=Math.hypot(ex,ey);
      const q=clamp(py|0,0,799)*800+clamp(px|0,0,799), n=N[q]; let I=0;
      if(d<16) I=.95-d*.03;                                          // 探頭與眼瞼
      else if(px<GX-120&&e>=.985) I=.42*Math.exp(-(d-16)/40);
      else if(e<.985){ I=.012;                                       // 玻璃體腔
        const lz=Math.hypot((px-178)/20,(py-GY)/74); if(Math.abs(lz-1)<.13&&px>172) I=.5;   // 水晶體後囊
        const lx=(px-(178+Math.sqrt(Math.max(0,1-((py-GY)/200)**2))*34)); if(bl&&lx>0){ const m=clamp((n-.36)*2.6,0,1), low=clamp((py-GY)/GB*.5+.5,0,1); I+=bl*(.05+.44*m*m)*(.55+.6*low)*clamp(lx/110,0,1); }
        if(o.pvd){ const dx=px-GX, dy=py-GY, ph=Math.atan2(dy,dx)*180/Math.PI, K=MEM[o.pvd===2?1:0]; // 後玻璃體膜：各段離視網膜遠近不一、粗細不均、有斷續
          if(ph>K[0][0]&&ph<K[K.length-1][0]){ let k=0; while(K[k+1][0]<ph) k++; const u=(ph-K[k][0])/(K[k+1][0]-K[k][0]), v=u*u*(3-2*u), sep=K[k][1]+(K[k+1][1]-K[k][1])*v;
            const q2=o.pvd===2?1.7:0, wav=.020*Math.sin(ph*.115+1+q2)+.013*Math.sin(ph*.24+2.3+q2)+.006*Math.sin(ph*.47+q2), near=clamp(sep/.08,0,1);
            const thk=.0045+.0055*(.5+.5*Math.sin(ph*.19+.6+q2)), br=.34+.30*Math.sin(ph*.13+2.1+q2)+.16*Math.sin(ph*.37+.4), b=clamp(br+.25,.10,1);
            const g=Math.abs(e-(1-sep-wav*near)); if(g<thk) I=Math.max(I,.06+.46*b); else if(g<thk*2.2) I=Math.max(I,.16*b*(1-(g-thk)/(thk*1.2))+I*.7); } } }
      else { const depth=(e-1)*GA-wall[a]*.25, side=clamp((px-(GX-120))/210,0,1);                      // 球壁與眼眶
        const nerve=Math.abs(py-(GY-34)-(px-GX-GA)*.10)<15+Math.max(0,px-GX-GA)*.03&&px>GX+GA*.9;
        if(depth<13) I=nerve?.7:1; else if(depth<17) I=.62; else I=(nerve?.06:.62*Math.exp(-(depth-17)/85)*(.35+1.2*n)); I*=.12+.88*side; }
      B[a*ND+d]=I*shade; } }
  const im=x.createImageData(W,H), p=im.data;
  for(let py=0;py<H;py++) for(let px=0;px<W;px++){ const dx=px-AX, dy=py-AY, r=Math.hypot(dx,dy), th=Math.atan2(dy,dx), k=(py*W+px)*4; p[k+3]=255;
    if(Math.abs(th)>AM||r<D0||r>=D1-2) continue;
    const a=(th/AM+1)/2*(NA-1), d=(r-D0)/(D1-D0)*ND, a0=a|0, a1=Math.min(NA-1,a0+1), fa=a-a0, d0=Math.min(ND-1,d|0);
    const v=(B[a0*ND+d0]*t[a0*ND+d0])*(1-fa)+(B[a1*ND+d0]*t[a1*ND+d0])*fa;
    const g=255*Math.min(1,Math.pow(v*1.05,.72)); p[k]=g; p[k+1]=g; p[k+2]=g*1.02; }
  const off=document.createElement('canvas'); off.width=W; off.height=H; off.getContext('2d').putImageData(im,0,0);
  x.filter='blur(0.9px)'; x.drawImage(off,0,0); x.filter='none';
  x.fillStyle='#d8d8d8'; x.font='15px Arial'; x.fillText('B-SCAN  10 MHz',16,26); x.fillText(o.eye||'OD',W-44,26); x.fillText('Gain 80 dB',16,H-18);
  x.strokeStyle='#9a9a9a'; x.lineWidth=1; for(let k=0;k<=10;k++){ const yy=60+k*50; x.beginPath(); x.moveTo(W-(k%5?10:18),yy); x.lineTo(W-2,yy); x.stroke(); }
}

/* 黃斑厚度地圖（ETDRS 9 區） */
function drawETDRS(cv,t,eye){
  const S=300; cv.width=S; cv.height=S+40; const x=cv.getContext('2d');
  x.fillStyle='#000'; x.fillRect(0,0,S,S+40);
  const at=mm=>{const i=clamp(Math.round(t.cx+mm*t.pxmm),0,t.th.length-1); return t.th[i];};
  const col=v=>{const st=[[180,[20,20,60]],[230,[30,70,190]],[270,[40,160,210]],[310,[60,185,80]],[350,[235,220,60]],[400,[240,130,40]],[480,[220,30,30]],[560,[255,255,255]]];
    if(v<=st[0][0]) return st[0][1]; for(let k=1;k<st.length;k++){ if(v<=st[k][0]){const [a,ca]=st[k-1],[b,cb]=st[k]; const f=(v-a)/(b-a); return ca.map((c,j)=>c+(cb[j]-c)*f);} } return st[st.length-1][1];};
  const img=x.createImageData(S,S),d=img.data,c0=S/2,pxPerMm=S/6;
  for(let yy=0;yy<S;yy++) for(let xx=0;xx<S;xx++){
    const dx=(xx-c0)/pxPerMm, dy=(yy-c0)/pxPerMm, r=Math.hypot(dx,dy); const k=(yy*S+xx)*4;
    if(r>3){d[k+3]=0; continue;}
    const nasal=(eye==='OS'?-dx:dx)>=0;
    const v=at(nasal?r:-r)*(Math.abs(dy)>Math.abs(dx)?1.02:1);
    const cc=col(v); d[k]=cc[0]; d[k+1]=cc[1]; d[k+2]=cc[2]; d[k+3]=255;
  }
  x.putImageData(img,0,0);
  x.strokeStyle='rgba(255,255,255,.85)'; x.lineWidth=1.2;
  for(const r of [.5,1.5,3]){x.beginPath(); x.arc(c0,c0,r*pxPerMm,0,7); x.stroke();}
  for(const a of [45,135,225,315]){const ra=a*Math.PI/180; x.beginPath(); x.moveTo(c0+Math.cos(ra)*.5*pxPerMm,c0+Math.sin(ra)*.5*pxPerMm); x.lineTo(c0+Math.cos(ra)*3*pxPerMm,c0+Math.sin(ra)*3*pxPerMm); x.stroke();}
  const cst=Math.round(at(0)), inner=[1,-1].map(s=>Math.round(at(s*1))), outer=[1,-1].map(s=>Math.round(at(s*2.25)));
  x.font='bold 15px Arial'; x.textAlign='center'; x.textBaseline='middle';
  const lab=(v,px,py)=>{x.fillStyle='rgba(0,0,0,.55)'; x.fillRect(px-17,py-10,34,20); x.fillStyle='#fff'; x.fillText(v,px,py);};
  const nX=eye==='OS'?-1:1;
  lab(cst,c0,c0);
  lab(inner[0],c0+nX*1*pxPerMm,c0); lab(inner[1],c0-nX*1*pxPerMm,c0);
  lab(Math.round((inner[0]+inner[1])/2+6),c0,c0-1*pxPerMm); lab(Math.round((inner[0]+inner[1])/2+4),c0,c0+1*pxPerMm);
  lab(outer[0],c0+nX*2.25*pxPerMm,c0); lab(outer[1],c0-nX*2.25*pxPerMm,c0);
  lab(Math.round((outer[0]+outer[1])/2+8),c0,c0-2.25*pxPerMm); lab(Math.round((outer[0]+outer[1])/2+5),c0,c0+2.25*pxPerMm);
  x.textAlign='left'; x.textBaseline='alphabetic'; x.font='13px Arial'; x.fillStyle='#ddd';
  x.fillText(`中央子區厚度 ${cst} µm`,8,S+18); x.fillText('ETDRS 1 / 3 / 6 mm',8,S+35);
  return cst;
}

/* ───────── 視神經纖維層（RNFL）雙眼報告 ───────── */
function rnflNorm(t){ // t：TSNIT 角度 0=T 90=S 180=N 270=I
  const gg=(c,w)=>Math.exp(-((angD((t-c)*Math.PI/180)*180/Math.PI/w)**2));
  return 60+78*gg(95,36)+84*gg(265,36)+16*gg(180,30);
}
function rnflPat(t,p){ // p.loss: [[中心角, 寬, 比例], ...]，p.all 整體比例
  let f=p.all||1; const gg=(c,w)=>Math.exp(-((angD((t-c)*Math.PI/180)*180/Math.PI/w)**2));
  for(const [c,w,k] of (p.loss||[])) f-=k*gg(c,w);
  return rnflNorm(t)*f;
}
const RN_COL={white:'#ffffff',green:'#7fd07f',yellow:'#f2e15b',red:'#ef5f5f'};
function rnflClass(v,n){ if(v>n*1.22) return 'white'; if(v>=n*.8) return 'green'; if(v>=n*.7) return 'yellow'; return 'red'; }
function rnflStats(p){
  let s=0; const prof=[]; for(let t=0;t<360;t++){const v=rnflPat(t,p); prof.push(v); s+=v;}
  const avg=s/360; const sec=(a,b)=>{let ss=0,nn=0,ns=0;for(let t=a;t<b;t++){ss+=prof[(t+360)%360]; ns+=rnflNorm((t+360)%360); nn++;} return [ss/nn,ns/nn];};
  const quad={T:sec(-45,45),S:sec(45,135),N:sec(135,225),I:sec(225,315)};
  return {prof,avg,quad,sec};
}
function drawRNFL(cv,od,os){
  const W=1180,H=760; cv.width=W; cv.height=H; const x=cv.getContext('2d');
  x.fillStyle='#fff'; x.fillRect(0,0,W,H);
  x.fillStyle='#222'; x.font='bold 18px "Microsoft JhengHei",Arial'; x.fillText('視神經盤與神經纖維層分析：視盤立方 200×200（模擬）',20,30);
  x.font='13px "Microsoft JhengHei",Arial'; x.fillStyle='#555';
  const PT=reportPt(); x.fillText(`病人：${PT.name}（虛構）　性別：${PT.sex}　出生：${PT.born}　檢查日：2026/12/06　訊號強度 OD 8/10　OS 9/10`,20,52);
  x.fillStyle='#2b4f8c'; x.font='bold 22px Arial'; x.fillText('OD ●',300,92); x.fillText('● OS',820,92);
  const S=[rnflStats(od),rnflStats(os)];
  // 厚度地圖
  const heat=(p,ox,oy,eye)=>{
    const s=200,img=x.createImageData(s,s),d=img.data,c=s/2,mm=s/6;
    for(let yy=0;yy<s;yy++)for(let xx=0;xx<s;xx++){
      const dx=(xx-c)/mm, dy=(yy-c)/mm, r=Math.hypot(dx,dy), k=(yy*s+xx)*4;
      const psi=Math.atan2(-dy,dx)*180/Math.PI; const t=eye==='OD'?((180-psi)+360)%360:(psi+360)%360;
      let v;
      if(r<.85) v=-1; else { const arc=(t>40&&t<140)||(t>220&&t<320)?1.35:1; v=rnflPat(t,p)*Math.exp(-(((r-1.25)/(.75*arc))**2))*1.25; }
      let cc;
      if(v<0) cc=[60,60,60]; else { const f=clamp(v/170,0,1); const st=[[0,[20,30,120]],[.25,[30,120,220]],[.5,[60,200,90]],[.7,[240,230,60]],[.85,[240,120,40]],[1,[255,255,255]]];
        let j=1; while(j<st.length-1&&f>st[j][0]) j++; const [a,ca]=st[j-1],[b,cb]=st[j]; const q=(f-a)/(b-a); cc=ca.map((cv0,ii)=>cv0+(cb[ii]-cv0)*clamp(q,0,1)); }
      d[k]=cc[0]; d[k+1]=cc[1]; d[k+2]=cc[2]; d[k+3]=255;
    }
    x.putImageData(img,ox,oy);
    x.strokeStyle='#000'; x.lineWidth=1.5; x.beginPath(); x.ellipse(ox+c,oy+c,.85*mm,.95*mm,0,0,7); x.stroke();
    x.strokeStyle='#e33'; x.beginPath(); x.ellipse(ox+c+(eye==='OD'?-2:2),oy+c+(p.notch?4:0),.85*mm*(p.cd||.4),.95*mm*(p.cdv||p.cd||.4),0,0,7); x.stroke();
    x.strokeStyle='#333'; x.setLineDash([4,3]); x.beginPath(); x.arc(ox+c,oy+c,1.73*mm,0,7); x.stroke(); x.setLineDash([]);
    x.fillStyle='#444'; x.font='12px Arial'; x.fillText('RNFL 厚度地圖',ox,oy+s+16);
  };
  heat(od,40,110,'OD'); heat(os,W-240,110,'OS');
  // 中間表格
  const rows=[['平均 RNFL 厚度',Math.round(S[0].avg)+' µm',Math.round(S[1].avg)+' µm',rnflClass(S[0].avg,95.5),rnflClass(S[1].avg,95.5)],
    ['RNFL 對稱性',(od.sym||'88%'),'',(od.symC||'green'),'white'],
    ['盤緣面積',od.rim+' mm²',os.rim+' mm²',od.rimC||'green',os.rimC||'green'],
    ['視盤面積',(od.disc||'1.92')+' mm²',(os.disc||'1.90')+' mm²','white','white'],
    ['平均杯盤比',od.cd.toFixed(2),os.cd.toFixed(2),od.cdC||'green',os.cdC||'green'],
    ['垂直杯盤比',(od.cdv||od.cd).toFixed(2),(os.cdv||os.cd).toFixed(2),od.cdvC||'green',os.cdvC||'green'],
    ['視杯容積',od.cup+' mm³',os.cup+' mm³','white','white']];
  const tx=330,ty=110,rw=[200,130,130],rh=28;
  x.font='14px "Microsoft JhengHei",Arial';
  x.fillStyle='#e9eef5'; x.fillRect(tx,ty,rw[0]+rw[1]+rw[2],rh); x.fillStyle='#222'; x.fillText('',tx+8,ty+19); x.fillText('OD',tx+rw[0]+50,ty+19); x.fillText('OS',tx+rw[0]+rw[1]+50,ty+19);
  rows.forEach((r,i)=>{const y=ty+rh*(i+1);
    x.fillStyle='#fafafa'; x.fillRect(tx,y,rw[0],rh);
    x.fillStyle=RN_COL[r[3]]; x.fillRect(tx+rw[0],y,rw[1],rh);
    x.fillStyle=RN_COL[r[4]]; if(r[2]) x.fillRect(tx+rw[0]+rw[1],y,rw[2],rh);
    x.strokeStyle='#bbb'; x.strokeRect(tx,y,rw[0]+rw[1]+rw[2],rh);
    x.fillStyle='#222'; x.fillText(r[0],tx+8,y+19); x.fillText(r[1],tx+rw[0]+30,y+19); x.fillText(r[2],tx+rw[0]+rw[1]+30,y+19);
    if(i===1){x.clearRect(tx+rw[0]+rw[1]+1,y+1,rw[2]-2,rh-2); x.fillStyle='#fff'; x.fillRect(tx+rw[0]+rw[1]+1,y+1,rw[2]-2,rh-2);}
  });
  // TSNIT 曲線（每眼一張）
  const tsnit=(st,ox,oy,eye,line)=>{
    const w=520,h=170; x.strokeStyle='#999'; x.strokeRect(ox,oy,w,h);
    const X=t=>ox+t/360*w, Y=v=>oy+h-v/200*h;
    const band=(f1,f2,c)=>{x.fillStyle=c; x.beginPath(); for(let t=0;t<=360;t+=3) x.lineTo(X(t),Y(rnflNorm(t)*f1)); for(let t=360;t>=0;t-=3) x.lineTo(X(t),Y(rnflNorm(t)*f2)); x.closePath(); x.fill();};
    band(1.6,1.22,RN_COL.white); band(1.22,.8,RN_COL.green); band(.8,.7,RN_COL.yellow); band(.7,0,RN_COL.red);
    x.strokeStyle='#ccc'; x.lineWidth=1; for(let v=50;v<200;v+=50){x.beginPath(); x.moveTo(ox,Y(v)); x.lineTo(ox+w,Y(v)); x.stroke();}
    x.strokeStyle='#000'; x.lineWidth=2.2; x.setLineDash(line); x.beginPath(); st.prof.forEach((v,t)=>x.lineTo(X(t),Y(v))); x.stroke(); x.setLineDash([]); x.lineWidth=1;
    x.fillStyle='#333'; x.font='12px Arial'; ['TEMP','SUP','NAS','INF','TEMP'].forEach((s,i)=>x.fillText(s,X(i*90)-(i===4?34:i?14:0),oy+h+15));
    for(const v of [0,100,200]) x.fillText(v,ox-26,Y(v)+4);
    x.font='bold 13px Arial'; x.fillText(eye+' RNFL 厚度（µm）',ox,oy-6);
  };
  tsnit(S[0],50,380,'OD',[]); tsnit(S[1],620,380,'OS',[6,4]);
  // 象限與鐘點圓
  const pie=(st,ox,oy,eye)=>{
    const r1=62,r2=62; const quadOrder=eye==='OD'?{T:180,S:270,N:0,I:90}:{T:0,S:270,N:180,I:90};
    for(const q of ['T','S','N','I']){const [v,n]=st.quad[q]; const c=quadOrder[q]*Math.PI/180;
      x.fillStyle=RN_COL[rnflClass(v,n)]; x.beginPath(); x.moveTo(ox,oy); x.arc(ox,oy,r1,c-Math.PI/4,c+Math.PI/4); x.closePath(); x.fill(); x.strokeStyle='#666'; x.stroke();
      x.fillStyle='#000'; x.font='bold 14px Arial'; x.textAlign='center'; x.fillText(Math.round(v),ox+Math.cos(c)*r1*.6,oy+Math.sin(c)*r1*.6+5); x.fillText(q,ox+Math.cos(c)*(r1+12),oy+Math.sin(c)*(r1+12)+5);}
    const cx=ox+175;
    for(let h=1;h<=12;h++){
      const t=eye==='OD'?(((h-9)*30)%360+360)%360:(((3-h)*30)%360+360)%360;
      const [v,n]=st.sec(t-15,t+15); const c=(h*30-90)*Math.PI/180;
      x.fillStyle=RN_COL[rnflClass(v,n)]; x.beginPath(); x.moveTo(cx,oy); x.arc(cx,oy,r2,c-Math.PI/12,c+Math.PI/12); x.closePath(); x.fill(); x.strokeStyle='#666'; x.stroke();
      x.fillStyle='#000'; x.font='12px Arial'; x.fillText(Math.round(v),cx+Math.cos(c)*r2*.72,oy+Math.sin(c)*r2*.72+4);
    }
    x.fillStyle='#fff'; x.beginPath(); x.arc(cx,oy,20,0,7); x.fill(); x.strokeStyle='#666'; x.stroke();
    x.textAlign='left'; x.fillStyle='#444'; x.font='12px Arial'; x.fillText('象限',ox-14,oy+r1+30); x.fillText('鐘點',cx-14,oy+r1+30);
  };
  pie(S[0],140,660,'OD'); pie(S[1],720,660,'OS');
  x.fillStyle='#555'; x.font='12px "Microsoft JhengHei",Arial';
  const lg=[['white','>95%'],['green','5–95%'],['yellow','1–5%'],['red','<1%']];
  lg.forEach(([c,t],i)=>{x.fillStyle=RN_COL[c]; x.fillRect(470,600+i*22,22,16); x.strokeStyle='#888'; x.strokeRect(470,600+i*22,22,16); x.fillStyle='#333'; x.fillText('正常人分布 '+t,498,613+i*22);});
}

/* ───────── 視野 24-2 ───────── */
const VF_PTS=(()=>{const rows={21:[-9,-3,3,9],15:[-15,-9,-3,3,9,15],9:[-21,-15,-9,-3,3,9,15,21],3:[-27,-21,-15,-9,-3,3,9,15,21],'-3':[-27,-21,-15,-9,-3,3,9,15,21],'-9':[-21,-15,-9,-3,3,9,15,21],'-15':[-15,-9,-3,3,9,15],'-21':[-9,-3,3,9]};
  const p=[]; for(const y of [21,15,9,3,-3,-9,-15,-21]) for(const xx of rows[y]) p.push([xx,y]); return p;})();

function vfCompute(o){
  const R=rng(o.seed||3), eye=o.eye;
  const pts=VF_PTS.map(([px,py])=>{
    const xs=eye==='OD'?px:-px; // OD 盲點在右（顳側），OS 鏡像；24-2 的 27° 點在鼻側
    return [xs,py];});
  const out=pts.map(([px,py])=>{
    const ecc=Math.hypot(px,py), xn=eye==='OD'?-px:px; // xn>0 為鼻側
    const N=32.8-.17*ecc-(py>0?.5:0);
    const bs=(xn===-15&&(py===3||py===-3));
    let dep=(o.vfDep?o.vfDep(xn,py,ecc,R):0);
    let m=N-dep+(R()-.5)*2.4;
    if(bs) m=py===-3?2+R()*3:16+R()*6;
    m=Math.round(m);
    return {x:px,y:py,ecc,N,m,bs};
  });
  const valid=out.filter(p=>!p.bs);
  valid.forEach(p=>{p.td=Math.round(Math.max(p.m,-1)-p.N);});
  const tds=valid.map(p=>p.td).sort((a,b)=>b-a); const GH=tds[6];
  valid.forEach(p=>{p.pd=p.td-GH; p.sd=1.6+.07*p.ecc;});
  const pcat=z=>z<-2.58?4:z<-2.33?3:z<-2.05?2:z<-1.65?1:0;
  valid.forEach(p=>{p.ptd=pcat(p.td/p.sd); p.ppd=pcat(p.pd/p.sd);});
  const MD=valid.reduce((s,p)=>s+p.td,0)/valid.length;
  const mean=MD; const PSD=Math.sqrt(valid.reduce((s,p)=>s+(p.td-mean)**2,0)/valid.length);
  let wsum=0,vs=0; valid.forEach(p=>{const w=p.ecc<10?3:p.ecc<20?2:1; const pct=p.ppd>=1?clamp(100*(1+p.td/p.N),0,100):100; wsum+=w; vs+=w*pct;});
  const VFI=Math.round(vs/wsum);
  const sup=valid.filter(p=>p.y>0&&p.ecc>8).reduce((s,p)=>s+p.pd,0), inf=valid.filter(p=>p.y<0&&p.ecc>8).reduce((s,p)=>s+p.pd,0);
  const asym=Math.abs(sup-inf), anyBad=valid.some(p=>p.ppd>=3);
  let GHT='在正常範圍內';
  if((asym>28&&anyBad)||MD<-20) GHT='超出正常範圍'; else if(MD<-5&&PSD<3) GHT='整體敏感度下降'; else if(asym>16||valid.filter(p=>p.ppd>=1).length>8) GHT='邊緣';
  const pMD=MD<-5.5?'P < 0.5%':MD<-3.5?'P < 1%':MD<-2.6?'P < 2%':MD<-2?'P < 5%':'';
  const pPSD=PSD>6?'P < 0.5%':PSD>4?'P < 1%':PSD>3?'P < 2%':PSD>2.5?'P < 5%':'';
  return {out,valid,MD,PSD,VFI,GHT,pMD,pPSD,fovea:o.fovea||34};
}

// 報告表頭的病人資料：o.pt 優先，其次病例檔的 CASE.pt
const reportPt=o=>(o&&o.pt)||(typeof CASE!=='undefined'&&CASE.pt)||{name:'○○○',sex:'',born:'',age:''};
function drawVF(cv,o){
  const PT=reportPt(o);
  const W=1000,H=1240; cv.width=W; cv.height=H; const x=cv.getContext('2d');
  x.fillStyle='#fdfdfb'; x.fillRect(0,0,W,H);
  const r=vfCompute(o), eye=o.eye;
  x.fillStyle='#111'; x.font='bold 20px "Microsoft JhengHei",Arial';
  x.fillText('中央 24-2 閾值測試（模擬）',30,40);
  x.textAlign='right'; x.fillText(eye==='OD'?'右眼 OD':'左眼 OS',W-30,40); x.textAlign='left';
  x.font='14px "Microsoft JhengHei",Consolas,monospace'; x.fillStyle='#222';
  const L=[['固視監測：盲點','刺激：III，白色',`病人：${PT.name}（虛構）`],
           ['固視目標：中央','背景：31.5 ASB',`出生：${PT.born}`],
           [`固視丟失：${o.fl||'1/16'}`,'策略：快速閾值',`日期：${o.day||'2026/12/06'}`],
           [`偽陽性錯誤：${o.fp||'2%'}`,'瞳孔直徑：3.6 mm','時間：10:18'],
           [`偽陰性錯誤：${o.fn||'3%'}`,`視力：${o.va||'1.0'}`,`年齡：${PT.age}`],
           [`測試時間：${o.time||'05:06'}`,`中心凹：${r.fovea} dB`,'']];
  L.forEach((row,i)=>row.forEach((t,j)=>x.fillText(t,30+j*320,74+i*22)));
  x.strokeStyle='#999'; x.beginPath(); x.moveTo(30,212); x.lineTo(W-30,212); x.stroke();
  const cell=27;
  const axes=(ox,oy,n)=>{x.strokeStyle='#444'; x.lineWidth=1; x.beginPath(); x.moveTo(ox-n*cell,oy); x.lineTo(ox+n*cell,oy); x.moveTo(ox,oy-4.2*cell); x.lineTo(ox,oy+4.2*cell); x.stroke();
    for(let k=-n;k<=n;k++){ x.beginPath(); x.moveTo(ox+k*cell,oy-3); x.lineTo(ox+k*cell,oy+3); x.stroke(); }};
  const pos=(ox,oy,p)=>[ox+(p.x/6)*cell,oy-(p.y/6)*cell];
  // 1. 閾值數字
  let ox=230,oy=360; axes(ox,oy,5);
  x.font='14px Consolas,monospace'; x.textAlign='center'; x.fillStyle='#111';
  r.out.forEach(p=>{const [px,py]=pos(ox,oy,p); x.fillText(p.m<0?'<0':String(p.m),px,py+(p.y>0?-7:16));});
  // 2. 灰階圖
  const gx=730,gy=360,gs=6; // 每度 gs 像素
  const bay=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
  const img=x.createImageData(60*gs,60*gs),d=img.data;
  for(let yy=0;yy<60*gs;yy++) for(let xx=0;xx<60*gs;xx++){
    const dgx=(xx/gs)-30, dgy=30-(yy/gs); const k=(yy*60*gs+xx)*4; d[k]=d[k+1]=d[k+2]=253; d[k+3]=255;
    if(Math.abs(dgy)>24||Math.abs(dgx)>(Math.abs(dgy)<6?30:24)||Math.hypot(dgx,dgy)>29) continue;
    let sw=0,sv=0; for(const p of r.out){const dd=(p.x-dgx)**2+(p.y-dgy)**2+.5; const w=1/(dd*dd); sw+=w; sv+=w*Math.max(-1,p.m);}
    const v=sv/sw, dark=clamp((33-v)/34,0,1);
    const bx=(xx>>1)&3, by=(yy>>1)&3;
    if(dark*16>bay[by][bx]+.5){d[k]=d[k+1]=d[k+2]=25;}
  }
  x.putImageData(img,gx-30*gs,gy-30*gs);
  axes(gx,gy,0); x.strokeStyle='#444'; x.beginPath(); x.moveTo(gx-30*gs,gy); x.lineTo(gx+30*gs,gy); x.stroke();
  // 3、4. 總偏差、模式偏差（數字＋機率符號）
  const sym=(px,py,c)=>{ const s=10; if(c===0){x.fillStyle='#222'; x.fillRect(px-1,py-1,2,2); return;}
    if(c===4){x.fillStyle='#111'; x.fillRect(px-s/2,py-s/2,s,s); return;}
    x.fillStyle='#111'; const step=c===1?4:c===2?3:2;
    for(let a=0;a<s;a+=step) for(let b=0;b<s;b+=step){ if(c===3&&((a+b)/step)%2) continue; x.fillRect(px-s/2+a,py-s/2+b,1.6,1.6);} };
  const block=(ox,oy,key,pk,title)=>{
    axes(ox,oy,5); x.font='13px Consolas,monospace'; x.fillStyle='#111';
    r.valid.forEach(p=>{const [px,py]=pos(ox,oy,p); x.fillText(String(p[key]),px,py+(p.y>0?-7:16));});
    const sy=oy+270; axes(ox,sy,5);
    r.valid.forEach(p=>{const [px,py]=pos(ox,sy,p); sym(px,py+(p.y>0?-8:8),p[pk]);});
    x.font='bold 14px "Microsoft JhengHei",Arial'; x.fillText(title,ox,oy-128);
  };
  block(230,690,'td','ptd','總偏差'); block(590,690,'pd','ppd','模式偏差');
  x.textAlign='left'; x.fillStyle='#111'; x.font='15px "Microsoft JhengHei",Arial';
  const iy=600;
  x.fillText('青光眼半視野檢驗（GHT）',800,iy); x.font='bold 15px "Microsoft JhengHei",Arial'; x.fillText(r.GHT,800,iy+24);
  x.font='15px "Microsoft JhengHei",Arial';
  x.fillText(`VFI　${r.VFI}%`,800,iy+64);
  x.fillText(`MD　${r.MD.toFixed(2)} dB　${r.pMD}`,800,iy+90);
  x.fillText(`PSD　${r.PSD.toFixed(2)} dB　${r.pPSD}`,800,iy+116);
  x.font='13px "Microsoft JhengHei",Arial'; const lgy=iy+170;
  ['正常','P < 5%','P < 2%','P < 1%','P < 0.5%'].forEach((t,i)=>{sym(812,lgy+i*22-4,i); x.fillStyle='#111'; x.fillText(t,830,lgy+i*22);});
  x.fillStyle='#777'; x.font='12px "Microsoft JhengHei",Arial';
  x.fillText('本報告由程式模擬產生，數值為教學示意，不是真實病人資料。',30,H-22);
  x.textAlign='left';
  return r;
}

/* ───────── 示範病例 ───────── */
const glcDep=(xn,y,ecc)=>{ // 右眼：上方弓形暗點＋鼻側階梯
  let d=0; if(y>0&&ecc>=8&&ecc<=27) d=7+17*clamp((xn+6)/27,0,1);
  if(y===3&&xn>=21) d=Math.max(d,24); if(y===9&&xn>=15) d=Math.max(d,20);
  if(y>0&&ecc<6) d=2; return d; };
// 偽陰性高的苜蓿葉：最先測的四個點（各象限 9 度）和旁邊還有反應，十字方向與最外圈越後面測越沒反應
// ntg 範本用的視野深度
const ntgDep=(xn,y)=>y===3&&xn>=3&&xn<=15?19:y===9&&xn>=-3&&xn<=15?15:y===15&&xn>=3&&xn<=15?6:y===3&&xn===-3?4:0;
const cloverDep=(xn,y,ecc,R)=>{ const a=Math.abs(xn),b=Math.abs(y),lo=Math.min(a,b),hi=Math.max(a,b);
  const d=lo===3?(hi===3?15:hi===9?17:hi===15?22:28):hi===9?0:hi===15?(lo===9?4:11):17;
  return Math.max(0,d+(R()-.5)*(d?7:2)); };
const tubeDep=(xn,y,ecc,R)=>ecc<5?1+R()*2:ecc<10?15+R()*7:ecc<14?26+R()*4:34;   // 管狀視野：只剩中央
const CASES={
  normal:{name:'正常',
    fu:{cd:.3},fuOS:{cd:.3},oct:{},octOS:{},
    vf:{},vfOS:{},
    rn:{od:{cd:.32,rim:'1.45',cup:'0.06'},os:{cd:.3,rim:'1.48',cup:'0.05'}},
    his:{va:'1.0 / 1.0',iop:'15 / 16',note:'無異常'},
    note:'先看熟正常：視神經盤橘粉色、邊緣清楚，杯盤比約 0.3；黃斑中央有一點反光；動脈較細較亮、靜脈較粗較暗，比例約 2:3。OCT 中央有平滑凹陷，各層清楚；視野整片淺色、各指數在正常範圍。'},
  vfFN:{name:'視野不可靠（偽陰性高）',
    fu:{cd:.32},fuOS:{cd:.3},oct:{},octOS:{},
    vf:{vfDep:cloverDep,fn:'38%',fp:'1%',fl:'5/18 XX',time:'08:47',fovea:31,va:'1.0'},vfOS:{vfDep:cloverDep,fn:'42%',fp:'2%',fl:'6/19 XX',time:'09:12',fovea:30,va:'1.0'},
    rn:{od:{cd:.33,rim:'1.42',cup:'0.07'},os:{cd:.31,rim:'1.45',cup:'0.06'}},
    his:{va:'1.0 / 1.0',iop:'15 / 14',note:'示範用'},
    note:'偽陰性高的視野範本，灰階圖像苜蓿葉。'},
  glaucoma:{name:'青光眼',
    fu:{cd:.7,cdv:.82,notch:true,ppa:true,rnflDef:true,dh:true},fuOS:{cd:.55,cdv:.6,ppa:true},
    oct:{gcl:.62,rnfl:.6},octOS:{gcl:.86,rnfl:.88},
    vf:{vfDep:glcDep,va:'0.9'},vfOS:{vfDep:(xn,y)=>(y===3&&xn>=15?7:y===9&&xn>=15?4:0),va:'1.0'},
    rn:{od:{cd:.7,cdv:.82,notch:true,rim:'0.78',cup:'0.48',rimC:'red',cdC:'red',cdvC:'red',sym:'71%',symC:'red',loss:[[268,30,.55],[98,30,.18]]},
        os:{cd:.55,cdv:.6,rim:'1.12',cup:'0.24',cdC:'yellow',cdvC:'yellow',loss:[[270,22,.2]]}},
    his:{va:'0.9 / 1.0',iop:'24 / 19',note:'右眼隅角開放性青光眼待確認；左眼疑似'},
    note:'右眼：杯盤比變大（垂直約 0.8），下方盤緣變窄有切跡，旁邊一條視盤出血；顳下方神經纖維層楔形變暗。RNFL 報告下方紅色、平均厚度變薄；黃斑 OCT 的神經節細胞層變薄。視野是上方弓形缺損加鼻側階梯。結構（下方）和功能（上方）上下顛倒、互相吻合，這是確認青光眼的關鍵。'},
  ntg:{name:'報告範本 ntg',
    fu:{cd:.62,cdv:.75,notch:true,rnflDef:true,dh:true},fuOS:{cd:.52,cdv:.6},
    oct:{gcl:.78,rnfl:.75},octOS:{gcl:.95,rnfl:.95},
    vf:{vfDep:ntgDep,fovea:33,va:'0.9'},vfOS:{vfDep:(xn,y)=>(y===9&&xn>=9&&xn<=15?3:0),va:'1.0'},
    rn:{od:{cd:.62,cdv:.75,notch:true,rim:'0.86',cup:'0.40',rimC:'red',cdC:'yellow',cdvC:'red',sym:'76%',symC:'yellow',loss:[[272,24,.5]]},
        os:{cd:.52,cdv:.6,rim:'1.14',cup:'0.22',cdvC:'yellow',loss:[[270,20,.12]]}},
    his:{va:'0.9 / 1.0',iop:'15 / 14',note:'示範用'},
    note:'報告範本。'},
  apac:{name:'報告範本 apac',
    fu:{cd:.45},fuOS:{cd:.35},oct:{gcl:.9,rnfl:.88},octOS:{},
    vf:{vfDep:(xn,y,ecc,R)=>2+R()*2.5,fovea:31,va:'0.6'},vfOS:{va:'0.8'},
    rn:{od:{cd:.45,rim:'1.22',cup:'0.14',sym:'82%',loss:[[270,30,.24],[90,28,.2]]},os:{cd:.35,rim:'1.42',cup:'0.07'}},
    his:{va:'0.6 / 0.8',iop:'16 / 15',note:'示範用'},
    note:'報告範本。'},
  dr:{name:'糖尿病視網膜病變',
    fu:{cd:.3,dr:2,reflex:false},fuOS:{cd:.3,dr:1},
    oct:{edema:1,cyst:16,hrf:22,srf:10},octOS:{edema:.3,cyst:4,hrf:8},
    vf:{vfDep:(xn,y,ecc,R)=>2+(R()<.35?3+R()*5:0),va:'0.5'},vfOS:{vfDep:(xn,y,ecc,R)=>1+(R()<.2?2+R()*3:0),va:'0.8'},
    rn:{od:{cd:.3,rim:'1.42',cup:'0.07'},os:{cd:.3,rim:'1.44',cup:'0.06'}},
    his:{va:'0.5 / 0.8',iop:'16 / 15',note:'第二型糖尿病 12 年，HbA1c 8.4%'},
    note:'微血管瘤（小紅點）、點狀與斑狀出血、黃色硬性滲出排成環狀、白色棉絮斑；OCT 黃斑增厚，有多個囊狀暗腔與高反射小點，中央有少量視網膜下液。辨證線索：水腫多屬濕，滲出與水腫並見可對照痰瘀互結。血糖控制與眼科治療不能中斷。'},
  brvo:{name:'視網膜分支靜脈阻塞',
    fu:{cd:.3,brvo:true,reflex:false},fuOS:{cd:.3},
    oct:{edema:.8,cyst:12,hrf:10},octOS:{},
    vf:{vfDep:(xn,y,ecc)=>(y<0&&xn>-6?8+8*clamp((xn+6)/24,0,1):0),va:'0.4'},vfOS:{},
    rn:{od:{cd:.3,rim:'1.46',cup:'0.06',loss:[[95,30,-.12]]},os:{cd:.3,rim:'1.45',cup:'0.06'}},
    his:{va:'0.4 / 1.0',iop:'17 / 16',note:'高血壓 8 年，血壓控制不穩'},
    note:'顳上方一個扇形區域布滿火焰狀出血，該區靜脈變粗、彎曲，夾雜棉絮斑；黃斑上半有滲出。OCT 黃斑囊狀水腫。視網膜和視野上下左右顛倒，所以視野缺的是下鼻側。高血壓是常見誘因；Kanski 整理的證型以氣滯血瘀最常見。'},
  npdr:{name:'報告範本 npdr',
    fu:{cd:.3,npdr:1.6,reflex:false},fuOS:{cd:.3,npdr:1.1,reflex:false},
    oct:{hrf:5},octOS:{hrf:3},
    vf:{vfDep:(xn,y,ecc,R)=>R()<.14?2+R()*3:0,va:'0.8'},vfOS:{vfDep:(xn,y,ecc,R)=>R()<.1?2+R()*2:0,va:'0.8'},
    rn:{od:{cd:.3,rim:'1.42',cup:'0.07'},os:{cd:.3,rim:'1.44',cup:'0.06'}},
    his:{va:'0.8 / 0.8',iop:'15 / 16',note:'示範用'},note:'報告範本。'},
  brvoTx:{name:'報告範本 brvoTx',
    fu:{cd:.3,brvoOld:true,reflex:false},fuOS:{cd:.3},
    oct:{edema:.42,cyst:8,hrf:14},octOS:{},
    vf:{vfDep:(xn,y,ecc)=>(y<0&&xn>-4?5+7*clamp((xn+4)/24,0,1):0),fovea:28,va:'0.5'},vfOS:{va:'1.0'},
    rn:{od:{cd:.3,rim:'1.46',cup:'0.06',loss:[[95,30,-.08]]},os:{cd:.3,rim:'1.45',cup:'0.06'}},
    his:{va:'0.5 / 1.0',iop:'16 / 16',note:'示範用'},note:'報告範本。'},
  pdrVh:{name:'報告範本 pdrVh',
    fu:{cd:.3,npdr:1.5,vh:true,reflex:false},fuOS:{cd:.3,npdr:2.6,nv:true,reflex:false},
    oct:{},octOS:{hrf:10,edema:.05},
    vf:{},vfOS:{vfDep:(xn,y,ecc,R)=>1+(R()<.3?2+R()*4:0),va:'0.6'},
    rn:{od:{cd:.3},os:{cd:.3}},
    his:{va:'HM / 0.6',iop:'15 / 15',note:'示範用'},note:'報告範本。'},
  crao:{name:'報告範本 crao',
    fu:{cd:.3,pallor:true,reflex:false},fuOS:{cd:.3},
    oct:{},octOS:{},vf:{vfDep:()=>27,fovea:4,va:'0.02'},vfOS:{},
    rn:{od:{cd:.3},os:{cd:.3}},
    his:{va:'0.02 / 0.8',iop:'14 / 14',note:'示範用'},note:'報告範本。'},
  tmb:{name:'報告範本 tmb',
    fu:{cd:.35,reflex:false},fuOS:{cd:.35,reflex:false},
    oct:{chThin:.75},octOS:{chThin:.75},
    vf:{vfDep:(xn,y,ecc,R)=>1+R()*1.5,va:'0.8'},vfOS:{vfDep:(xn,y,ecc,R)=>1+R()*1.5,va:'0.8'},
    rn:{od:{cd:.35,rim:'1.36',cup:'0.08'},os:{cd:.35,rim:'1.35',cup:'0.08'}},
    his:{va:'0.8 / 0.8',iop:'14 / 14',note:'示範用'},note:'報告範本。'},
  rp:{name:'報告範本 rp',
    fu:{cd:.3,rp:1,reflex:false},fuOS:{cd:.3,rp:.95,reflex:false},
    oct:{outer:{w:120,f:120}},octOS:{outer:{w:130,f:120}},
    vf:{vfDep:tubeDep,fovea:32,va:'0.7'},vfOS:{vfDep:tubeDep,fovea:32,va:'0.7'},
    rn:{od:{cd:.3,rim:'1.40',cup:'0.07'},os:{cd:.3,rim:'1.42',cup:'0.06'}},
    his:{va:'0.7 / 0.7',iop:'14 / 14',note:'示範用'},note:'報告範本。'},
  rpCme:{name:'報告範本 rpCme',
    fu:{cd:.3,rp:1.35,wan:.62,reflex:false},fuOS:{cd:.3,rp:1.25,wan:.62,reflex:false},
    oct:{outer:{w:110,f:110},edema:1.05,cyst:20},octOS:{outer:{w:112,f:110}},
    vf:{vfDep:(xn,y,ecc,R)=>ecc<5?8+R()*3:tubeDep(xn,y,ecc,R),fovea:23,va:'0.3'},vfOS:{vfDep:tubeDep,fovea:32,va:'0.7'},
    rn:{od:{cd:.3,rim:'1.38',cup:'0.07'},os:{cd:.3,rim:'1.40',cup:'0.07'}},
    his:{va:'0.3 / 0.7',iop:'15 / 15',note:'示範用'},note:'報告範本。'},
  stgd:{name:'報告範本 stgd',
    fu:{cd:.3,stg:{rx:122,ry:96,pig:[[-12,42,20,.75],[24,50,11,.5],[56,-46,12,.45]]},reflex:false},fuOS:{cd:.3,stg:{rx:110,ry:88,pig:[[20,32,17,.7],[4,44,9,.6],[-44,-38,9,.6]]},reflex:false},
    oct:{outer:{w:228,f:130,mid:true},gaOCT:{w:212},ir:'grayscale(1) brightness(1.25) contrast(1.25)'},octOS:{outer:{w:206,f:130,mid:true},gaOCT:{w:190},ir:'grayscale(1) brightness(1.25) contrast(1.25)'},
    vf:{vfDep:(xn,y,ecc,R)=>ecc<5?17+R()*5:ecc<10?9+R()*5:R(),fovea:12,va:'0.1'},vfOS:{vfDep:(xn,y,ecc,R)=>ecc<5?15+R()*5:ecc<10?7+R()*5:R(),fovea:14,va:'0.15'},
    rn:{od:{cd:.3,rim:'1.45',cup:'0.06'},os:{cd:.3,rim:'1.46',cup:'0.06'}},
    his:{va:'0.1 / 0.15',iop:'14 / 15',note:'示範用'},note:'報告範本。'},
  rrd:{name:'報告範本 rrd',
    fu:{cd:.3,base:'myHighR',rrd:{y:262,sag:20},tear:{x:225,y:208,r:27}},fuOS:{cd:.3,base:'myHighL'},
    oct:{ir:'grayscale(1) brightness(1.05) contrast(1.35)',chThin:.7},octOS:{chThin:.7},vf:{va:'0.9'},vfOS:{va:'1.0'},
    rn:{od:{cd:.35},os:{cd:.35}},
    his:{va:'0.9 / 1.0',iop:'11 / 16',note:'示範用'},note:'報告範本。'},
  tearLaser:{name:'報告範本 tearLaser',
    fu:{cd:.3,base:'myLowR'},fuOS:{cd:.3,base:'myLowL',tear:{x:205,y:232,r:23},laser:'new'},
    oct:{},octOS:{},vf:{va:'0.8'},vfOS:{va:'0.8'},
    rn:{od:{cd:.3},os:{cd:.3}},
    his:{va:'0.8 / 0.8',iop:'15 / 14',note:'示範用'},note:'報告範本。'},
  ppvSrf:{name:'報告範本 ppvSrf',
    fu:{cd:.3},fuOS:{cd:.3,tear:{x:190,y:205,r:27},laser:'old',gas:[400,-32,140],reflex:false},
    oct:{},octOS:{srf:46,srfW:170,srfSm:true,edema:.06},
    vf:{va:'1.0'},vfOS:{vfDep:(xn,y,ecc,R)=>(ecc<5?10+R()*2:ecc<10?5+R()*2:y<0?2+R()*3:R()*1.5),fovea:22,va:'0.3'},
    rn:{od:{cd:.3,rim:'1.44',cup:'0.06'},os:{cd:.3,rim:'1.42',cup:'0.07'}},
    his:{va:'1.0 / 0.3',iop:'15 / 17',note:'示範用'},note:'報告範本。'},
  ppvSrf2:{name:'報告範本 ppvSrf2',
    fu:{cd:.3},fuOS:{cd:.3,tear:{x:190,y:205,r:27},laser:'old',reflex:false},
    oct:{},octOS:{srf:25,srfW:138,srfSm:true},
    vf:{va:'1.0'},vfOS:{vfDep:(xn,y,ecc,R)=>(ecc<5?7+R()*2:ecc<10?3+R()*2:y<0?2+R()*2:R()*1.5),fovea:26,va:'0.4'},
    rn:{od:{cd:.3,rim:'1.44',cup:'0.06'},os:{cd:.3,rim:'1.42',cup:'0.07'}},
    his:{va:'1.0 / 0.4',iop:'15 / 16',note:'示範用'},note:'報告範本。'},
  vhPvd:{name:'報告範本 vhPvd',
    fu:{cd:.3,vh:.86,reflex:false},fuOS:{cd:.3,reflex:false},bs:{blood:1,pvd:true},
    oct:{},octOS:{},vf:{},vfOS:{va:'0.9'},rn:{od:{cd:.3},os:{cd:.3}},
    his:{va:'0.1 / 0.9',iop:'15 / 16',note:'示範用'},note:'報告範本。'},
  vhPvd2:{name:'報告範本 vhPvd2',
    fu:{cd:.3,vh:.4,reflex:false},fuOS:{cd:.3,reflex:false},bs:{blood:.38,pvd:2},
    oct:{},octOS:{},vf:{va:'0.4'},vfOS:{va:'0.9'},rn:{od:{cd:.3},os:{cd:.3}},
    his:{va:'0.4 / 0.9',iop:'15 / 16',note:'示範用'},note:'報告範本。'},
  aster:{name:'報告範本 aster',
    fu:{cd:.3,base:'aster'},fuOS:{cd:.35,reflex:false},
    oct:{dim:.58,ast:46,ir:'grayscale(1) brightness(1.5) contrast(1.15)'},octOS:{},vf:{va:'0.3'},vfOS:{va:'0.8'},rn:{od:{cd:.35},os:{cd:.35}},
    his:{va:'0.3 / 0.8',iop:'15 / 14',note:'示範用'},note:'報告範本。'},
  wamd:{name:'濕性黃斑部病變',
    fu:{cd:.3,wamd:true,reflex:false},fuOS:{cd:.3,drusen:60},
    oct:{ped:62,srf:30,srfW:150,shrm:true,edema:.3,cyst:5},octOS:{drusenOCT:6},
    vf:{vfDep:(xn,y,ecc)=>(ecc<5?20:ecc<10?6:0),fovea:9,va:'0.15'},vfOS:{vfDep:(xn,y,ecc)=>(ecc<5?2:0),va:'0.8'},
    rn:{od:{cd:.3,rim:'1.43',cup:'0.06'},os:{cd:.3,rim:'1.45',cup:'0.06'}},
    his:{va:'0.15 / 0.8',iop:'14 / 15',note:'右眼看直線變彎一週'},
    note:'黃斑一團視網膜下出血，中間灰綠色的新生血管膜，周圍有滲出；OCT 看到色素上皮層被頂起（PED）、上方黑色的視網膜下液和灰色高反射物質。中央暗點、中心凹閾值很低。這是急症：要盡快轉眼科打針治療，中醫並治。'},
  damd:{name:'乾性黃斑部病變',
    fu:{cd:.3,drusen:150,ga:true,reflex:false},fuOS:{cd:.3,drusen:110},
    oct:{drusenOCT:9,gaOCT:true},octOS:{drusenOCT:7},
    vf:{vfDep:(xn,y,ecc)=>(ecc<5?7:ecc<10?2:0),fovea:24,va:'0.4'},vfOS:{vfDep:(xn,y,ecc)=>(ecc<5?3:0),fovea:29,va:'0.7'},
    rn:{od:{cd:.3,rim:'1.44',cup:'0.06'},os:{cd:.3,rim:'1.45',cup:'0.05'}},
    his:{va:'0.4 / 0.7',iop:'15 / 15',note:'雙眼漸進模糊數年'},
    note:'黃斑周圍很多黃色隱結（drusen），右眼中央一塊邊界清楚的萎縮區，可以直接看到下面的脈絡膜大血管。OCT 色素上皮層有一串小丘狀隆起；萎縮區的感光層消失、下方訊號反而變亮（穿透增強）。屬慢性；要教病人每天用阿姆斯勒方格自我檢查，出現扭曲就是可能轉成濕性的警訊。'},
  damdMid:{name:'乾性黃斑部病變（中期）',
    fu:{cd:.3,drusen:70,reflex:false},fuOS:{cd:.3,drusen:45},
    oct:{chThin:.42},octOS:{chThin:.55},
    vf:{vfDep:(xn,y,ecc)=>(ecc<5?4:ecc<10?1:0),fovea:29,va:'0.6'},vfOS:{vfDep:(xn,y,ecc)=>(ecc<5?2:0),fovea:31,va:'0.8'},
    rn:{od:{cd:.3,rim:'1.44',cup:'0.06'},os:{cd:.3,rim:'1.45',cup:'0.05'}},
    his:{va:'0.6 / 0.8',iop:'14 / 15',note:'雙眼漸進模糊約兩年'},
    note:'黃斑周圍有許多大小不一的黃色隱結，還沒有萎縮、出血。OCT 的色素上皮層大致平整，沒有明顯隆起，也沒有積液；下方的脈絡膜變薄、血管變少，是這一型的重點。屬慢性，要定期追蹤，每天看方格表。'},
  wamdTx:{name:'濕性黃斑部病變（打針治療中）',
    fu:{cd:.3,wetTx:true,drusen:35,reflex:false},fuOS:{cd:.3,drusen:70},
    oct:{ped:34,srf:22,srfW:95,hrf:7,cyst:2,edema:.12},octOS:{drusenOCT:6},
    vf:{vfDep:(xn,y,ecc)=>(ecc<5?13:ecc<10?4:0),fovea:19,va:'0.3'},vfOS:{vfDep:(xn,y,ecc)=>(ecc<5?2:0),va:'0.7'},
    rn:{od:{cd:.3,rim:'1.43',cup:'0.06'},os:{cd:.3,rim:'1.45',cup:'0.06'}},
    his:{va:'0.3 / 0.7',iop:'15 / 15',note:'右眼抗血管新生注射三次後'},
    note:'黃斑一小片灰綠色新生血管膜，旁邊有少量殘留出血與黃色滲出。OCT 色素上皮層仍稍微隆起，上方還有薄薄一層視網膜下液：治療有效但還沒全乾，注射要照計畫繼續。'},
  mhem:{name:'濕性黃斑部病變（黃斑出血）',
    fu:{cd:.3,mhem:true,drusen:30,reflex:false},fuOS:{cd:.3,drusen:55},
    oct:{ped:78,srf:34,srfW:175,shrm:true,edema:.2},octOS:{drusenOCT:5},
    vf:{vfDep:(xn,y,ecc)=>(ecc<5?28:ecc<10?16:0),fovea:0,va:'0.05'},vfOS:{vfDep:(xn,y,ecc)=>(ecc<5?1:0),va:'0.8'},
    rn:{od:{cd:.3,rim:'1.43',cup:'0.06'},os:{cd:.3,rim:'1.45',cup:'0.06'}},
    his:{va:'0.05 / 0.8',iop:'15 / 16',note:'右眼突然中央黑影'},
    note:'黃斑一大片暗紅色出血，蓋住中央。OCT 色素上皮層高高頂起，視網膜下有中高反射的血液與液體。這是急症，要當天看眼科。'},
  csc:{name:'中心性漿液性脈絡膜視網膜病變',
    fu:{cd:.3,csc:true,reflex:false},fuOS:{cd:.3},
    oct:{srf:66,srfW:185,srfSm:true},octOS:{},
    vf:{vfDep:(xn,y,ecc)=>(ecc<5?6:ecc<10?2:0),fovea:27,va:'0.6'},vfOS:{va:'1.0'},
    rn:{od:{cd:.3,rim:'1.46',cup:'0.06'},os:{cd:.3,rim:'1.45',cup:'0.06'}},
    his:{va:'0.6 / 1.0',iop:'15 / 15',note:'右眼變暗、變小、變形兩週'},
    note:'黃斑一塊圓盤狀的漿液性隆起，邊緣有淡淡的反光暈輪，沒有出血。OCT 視網膜下一個清楚的圓頂狀積液，色素上皮層大致平整。'},
  oa:{name:'視神經萎縮',
    fu:{cd:.35,pale:true,attn:.62},fuOS:{cd:.33,pale:true,attn:.75},
    oct:{gcl:.42,rnfl:.45},octOS:{gcl:.6,rnfl:.65},
    vf:{vfDep:(xn,y,ecc)=>12+(ecc<10?8:0),fovea:18,va:'0.2'},vfOS:{vfDep:(xn,y,ecc)=>6+(ecc<10?4:0),fovea:27,va:'0.5'},
    rn:{od:{cd:.35,all:.6,loss:[[0,40,.18]],rim:'1.02',cup:'0.09',rimC:'yellow'},os:{cd:.33,all:.75,loss:[[0,40,.12]],rim:'1.20',cup:'0.08'}},
    his:{va:'0.2 / 0.5',iop:'14 / 14',note:'一年前右眼視神經炎'},
    note:'視神經盤蒼白、邊界清楚，動脈變細；神經纖維層的亮紋變少。RNFL 全面變薄，顳側最明顯；黃斑神經節細胞層也薄。視野整體下降、中央更差。中醫稱青盲。'}
};
