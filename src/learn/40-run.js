/* ================= تشغيل الدرس + محرك المساعدة المتدرجة =================
   1) التعليمة مرة وحدة واضحة  2) ننتظر  3) تلميح بصري خفيف  4) نموذج يفرجيه  5) نسخة أبسط مع بعض
   التلميح بيخف تلقائيًا لما الأداء يصير مستقل. ولا إجابة بعد مساعدة بتنحسب مستقلة. ولا صوت مزعج ولا أحمر عند الخطأ. */
LW.R=null;LW.T=0;LW.tap0=0;
const LW_ROUNDS={learn:3,trace:3,memory:2,sort:3,build:3,order:3,train:3,firstthen:3,hunt:3,garden:3,feed:4,count:4};
LW.still=()=>LW.set().motion==='off'||matchMedia?.('(prefers-reduced-motion: reduce)').matches;
LW.start=function(iid,fac,game,probe){
 const it=LW.item(iid);if(!it)return go('learn');
 const st=LW.st();st.ses++;
 LW.R={iid,fac,game:game||LW.gameFor(it,fac),it,ses:st.ses,round:0,t0:Date.now(),probe:!!probe,nr:0};
 LW.R.total=probe?3:LW_ROUNDS[LW.R.game]||LW.set().rounds;
 (LW.sesT0??=Date.now());
 LW.newTrial();LW.save();go('lesson');
};
LW.newTrial=function(){
 const R=LW.R;R.trial=LW.mk(R);const t=R.trial,f=LW.fr(t.fid);
 Object.assign(R,{lvl:0,err:0,pro:false,hits:new Set(),wrong:new Set(),placed:{},sel:null,counted:new Set(),fed:0,flipped:[],matched:new Set(),moves:0,lock:false,phase:t.type==='count'?'count':'go',pre:!!t.pre,cov:0,act:0});
 /* تأخير زمني متدرج: مهارة جديدة بتبلّش بتلميح فوري، وبعدين التلميح بيستنى أكثر */
 if(t.type!=='intro'&&f.fade===0&&!R.probe){R.lvl=1;R.pro=true;}
};
LW.delay=()=>{const R=LW.R,f=LW.fr(R.trial.fid),w=LW.set().waitSec*1000;return R.lvl===0?[w*.45,w*.45,w,w*1.5][f.fade]:w;};
LW.arm=function(){
 clearTimeout(LW.T);const R=LW.R;if(!R||R.done||R.lock||R.pre||R.trial.type==='intro'||R.brkAsk)return;
 LW.T=setTimeout(()=>{const R=LW.R;if(!R||R.done||R.lock)return;
  if(R.lvl<3){R.lvl++;if(R.lvl===2)LW.model();LW.paint();LW.arm();return;}
  /* ما في استجابة: مش فشل. بنسجلها كـ«ما في استجابة» وبنكمل بهدوء */
  if(!R.act){LW.record(R.trial.fid,'n',{game:R.game,ses:R.ses});R.nr++;}
  else LW.record(R.trial.fid,'e',{err:1,game:R.game,ses:R.ses,opts:LW.optCount()});
  if(R.nr>=2){R.brkAsk=true;LW.paint();speak('نرتاح شوي؟');return;}
  LW.next();
 },R.lvl===3?LW.set().waitSec*1500:LW.delay());
};
LW.optCount=()=>{const t=LW.R?.trial;return t?.opts?t.opts.length:t?.pieces?t.pieces.length:0;};
LW.instr=function(){const t=LW.R?.trial;if(!t)return;if(t.type==='intro')return LW.sayItem(LW.R.it);if(t.ask?.say)LW.say(t.ask.say,t.ask.lang);};
LW.model=function(){/* نموذج: بنسمّي المطلوب وبنأشّر عليه */const R=LW.R,it=R.it;speak(LW.SAYS.look);setTimeout(()=>{if(R.trial.type==='pick'&&['letter','number','color','shape','custom'].includes(it.kind))LW.sayItem(it);},700);};
/* ---------- نجاح / خطأ ---------- */
LW.success=function(){
 const R=LW.R;if(R.lock)return;R.lock=true;clearTimeout(LW.T);
 const code=R.lvl===0&&!R.err?'i':R.lvl<=1?'v':R.lvl===2?'m':'e';
 LW.record(R.trial.fid,code,{err:R.err?1:0,opts:LW.optCount(),game:R.game,ses:R.ses,pro:R.pro&&!R.err});
 R.nr=0;sfx('ok');LW.praise();if(!LW.still())celebrate('');
 LW.paint();setTimeout(()=>{if(LW.R===R&&!R.done)LW.next();},1400);
};
LW.oops=function(key){
 const R=LW.R;R.act=1;R.err++;sfx('retry');
 speak(R.err>1?LW.SAYS.together:LW.SAYS.nice);
 R.lvl=Math.max(R.lvl,R.err>1?2:1);if(R.lvl===2&&R.err===2)LW.model();
 R.flash=key;LW.paint();setTimeout(()=>{if(LW.R===R){R.flash=null;LW.paint();}},700);LW.arm();
};
LW.next=function(){const R=LW.R;R.round++;R.brkAsk=false;if(R.round>=R.total)return LW.finish();LW.newTrial();LW.paint();LW.kick();};
LW.kick=function(){const R=LW.R;if(!R)return;
 if(R.pre){setTimeout(()=>{if(LW.R===R){R.pre=false;LW.paint();LW.instr();LW.arm();}},R.trial.pre.ms);speak(LW.SAYS.look);return;}
 setTimeout(()=>LW.instr(),250);LW.arm();};
LW.finish=function(stopped){
 const R=LW.R;if(!R||R.done)return;R.done=true;R.stopped=!!stopped;clearTimeout(LW.T);
 const st=LW.st(),D=(st.days[LW.today()]??={});D._min=(D._min||0)+Math.round((Date.now()-R.t0)/1000);D._n=(D._n||0)+1;if(stopped)D._stop=(D._stop||0)+1;
 if(!stopped){speak(LW.SAYS.done);if(LW.set().stars&&!R.probe)addStar();LW.markStep();}
 LW.save();LW.paint();
};
LW.stop=function(){clearTimeout(LW.T);const R=LW.R;if(R&&!R.done){const st=LW.st(),D=(st.days[LW.today()]??={});D._min=(D._min||0)+Math.round((Date.now()-R.t0)/1000);D._left=(D._left||0)+1;LW.save();}LW.R=null;};
/* ---------- أفعال الطفل ---------- */
LW.ok=()=>{const now=Date.now(),R=LW.R;if(!R||R.done||R.lock||R.pre||R.brkAsk)return false;if(now-LW.tap0<280)return false;LW.tap0=now;return true;};
LW.choose=function(i){
 if(!LW.ok())return;const R=LW.R,t=R.trial,o=t.opts?.[i];if(!o)return;
 if(t.type==='count'&&R.phase==='count')return;
 if(R.hits.has(i))return;
 if(o.ok){R.act=1;R.hits.add(i);const need=t.need||1;if(R.hits.size>=need)return LW.success();sfx('pop');LW.paint();LW.arm();return;}
 if(R.wrong.has(i)&&Date.now()-(R.wt||0)<1500)return;R.wrong.add(i);R.wt=Date.now();LW.oops('o'+i);
};
LW.selPiece=function(i){if(!LW.ok())return;const R=LW.R;if(R.placed[i]!=null)return;R.sel=R.sel===i?null:i;R.act=1;sfx('flip');LW.paint();};
LW.place=function(i,key){
 const R=LW.R,t=R.trial,p=t.pieces?.[i];if(!p||R.placed[i]!=null)return;
 if(t.type==='pick'){return LW.choose(i);}
 /* خانة فيها قطعة صح ما بتاخد غيرها */
 const taken=Object.values(R.placed).includes(key)&&(t.bins.find(b=>b.key===key)&&(t.seq||t.train||t.build));
 if(p.bin===key&&!taken){R.placed[i]=key;R.sel=null;R.act=1;sfx('clack');
  if(Object.keys(R.placed).length>=t.pieces.length)return LW.success();
  speak(LW.pick(['حلو','تمام','أيوه']));LW.paint();LW.arm();return;}
 R.sel=null;LW.oops('p'+i);
};
LW.bin=function(key){if(!LW.ok())return;const R=LW.R;if(R.sel==null){/* بدون اختيار قطعة: نلمّح للقطعة */R.act=1;LW.paint();return;}LW.place(R.sel,key);};
LW.countObj=function(i){
 if(!LW.ok())return;const R=LW.R;if(R.phase!=='count'||R.counted.has(i))return;R.act=1;R.counted.add(i);
 const n=R.counted.size;sfx('tick',n);speak(LW.NUM_NAMES[n]||String(n));
 if(n>=R.trial.n){R.phase='go';setTimeout(()=>{if(LW.R===R){speak('كم واحد؟');LW.paint();}},800);}LW.paint();LW.arm();
};
LW.feed=function(d){
 if(!LW.ok())return;const R=LW.R,t=R.trial;R.act=1;
 if(d==='done'){if(R.fed===t.n)return LW.success();
  if(R.fed>t.n){speak('كثير شوي، يلا نشيل');}else speak('كمان');R.err++;R.lvl=Math.max(R.lvl,1);LW.paint();LW.arm();return;}
 if(d==='back'){if(R.fed>0)R.fed--;sfx('flip');LW.paint();return;}
 if(R.fed>=10)return;R.fed++;sfx('pop');speak(LW.NUM_NAMES[R.fed]);LW.paint();LW.arm();
};
LW.flip=function(i){
 if(!LW.ok())return;const R=LW.R,c=R.trial.cards;if(R.matched.has(i)||R.flipped.includes(i)||R.flipped.length>=2)return;R.act=1;
 R.flipped.push(i);sfx('flip');R.moves++;
 if(R.flipped.length===2){const [a,b]=R.flipped;
  if(c[a].key===c[b].key){R.matched.add(a);R.matched.add(b);R.flipped=[];sfx('pop');if(R.matched.size===c.length)return LW.success();}
  else setTimeout(()=>{if(LW.R===R){R.flipped=[];LW.paint();}},1100);}
 LW.paint();LW.arm();
};
LW.introNext=function(){const R=LW.R;if(!R||R.done)return;LW.record(R.trial.fid,'s',{game:'learn',ses:R.ses});LW.next();};
/* ---------- السحب والإفلات (مع بديل اللمس دايمًا) ---------- */
LW.drag=null;
document.addEventListener('pointerdown',e=>{
 const el=e.target.closest?.('[data-lwdrag]');if(!el||!LW.R||LW.R.lock)return;
 const r=el.getBoundingClientRect();LW.drag={el,i:+el.dataset.lwdrag,x0:e.clientX,y0:e.clientY,dx:e.clientX-r.left,dy:e.clientY-r.top,moved:false,ghost:null,id:e.pointerId};
},{passive:true});
document.addEventListener('pointermove',e=>{
 const d=LW.drag;if(!d||e.pointerId!==d.id)return;
 if(!d.moved&&Math.hypot(e.clientX-d.x0,e.clientY-d.y0)<10)return;
 if(!d.moved){d.moved=true;const g=d.el.cloneNode(true);g.className+=' lwghost';g.removeAttribute('data-act');const r=d.el.getBoundingClientRect();g.style.width=r.width+'px';g.style.height=r.height+'px';document.body.append(g);d.ghost=g;d.el.classList.add('lwlift');}
 d.ghost.style.transform=`translate(${e.clientX-d.dx}px,${e.clientY-d.dy}px)`;
 $$('[data-lwdrop]').forEach(z=>z.classList.remove('lwover'));const z=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-lwdrop]');z?.classList.add('lwover');
},{passive:true});
const lwDragEnd=e=>{
 const d=LW.drag;if(!d||e.pointerId!==d.id)return;LW.drag=null;$$('[data-lwdrop]').forEach(z=>z.classList.remove('lwover'));
 if(!d.moved)return;d.ghost?.remove();d.el.classList.remove('lwlift');LW.suppress=Date.now();
 const z=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-lwdrop]');
 if(z&&LW.ok()){const t=LW.R.trial;if(t.type==='pick')LW.choose(d.i);else if(t.type==='feed')LW.feed('add');else LW.place(d.i,z.dataset.lwdrop);}
};
document.addEventListener('pointerup',lwDragEnd);document.addEventListener('pointercancel',e=>{const d=LW.drag;if(d){d.ghost?.remove();d.el.classList.remove('lwlift');LW.drag=null;}});
/* بعد السحب ما بدنا الكبسة تنحسب كمان مرة */
document.addEventListener('click',e=>{if(Date.now()-(LW.suppress||0)<350&&e.target.closest?.('[data-lwdrag]')){e.stopImmediatePropagation();e.preventDefault();}},true);
/* ---------- التتبّع بالإصبع ---------- */
LW.trace=null;
LW.mountTrace=function(){
 const c=$('#lwtrace');if(!c||!LW.R)return;const R=LW.R,g=R.trial.guide,W=c.clientWidth,Hh=c.clientHeight,dpr=Math.min(2,devicePixelRatio||1);
 c.width=W*dpr;c.height=Hh*dpr;const x=c.getContext('2d');x.scale(dpr,dpr);
 const off=document.createElement('canvas');off.width=W;off.height=Hh;const o=off.getContext('2d');o.lineCap=o.lineJoin='round';
 const L=Math.min(W,Hh),cx=W/2,cy=Hh/2,lw=R.lvl>=3?L*.16:L*.11;
 const path=()=>{o.beginPath();const s=L*.36;
  if(g.ch){o.font=`900 ${L*.78}px Cairo,Tahoma,sans-serif`;o.textAlign='center';o.textBaseline='middle';o.fillText(g.ch,cx,cy+L*.04);return 'fill';}
  ({v:()=>{o.moveTo(cx,cy-s);o.lineTo(cx,cy+s);},h:()=>{o.moveTo(cx+s,cy);o.lineTo(cx-s,cy);},c:()=>{o.arc(cx,cy,s,0,Math.PI*2);},x:()=>{o.moveTo(cx,cy-s);o.lineTo(cx,cy+s);o.moveTo(cx+s,cy);o.lineTo(cx-s,cy);},
   d:()=>{o.moveTo(cx+s,cy-s);o.lineTo(cx-s,cy+s);},z:()=>{o.moveTo(cx+s,cy-s*.6);for(let i=1;i<=4;i++)o.lineTo(cx+s-i*s/2,cy+(i%2?s*.6:-s*.6));}}[g.line]||(()=>{}))();return 'stroke';};
 o.strokeStyle=o.fillStyle='#000';o.lineWidth=lw;(path()==='fill'?o.fill():o.stroke());
 const img=o.getImageData(0,0,W,Hh).data,pts=[],step=Math.max(6,L/40|0);
 for(let yy=0;yy<Hh;yy+=step)for(let xx=0;xx<W;xx+=step)if(img[(yy*W+xx)*4+3]>100)pts.push([xx,yy]);
 const T={c,x,pts,hit:new Uint8Array(pts.length),r:lw*.9,down:false,last:null,W,H:Hh,off};LW.trace=T;
 const draw=()=>{x.clearRect(0,0,W,Hh);x.globalAlpha=.22;x.drawImage(off,0,0);x.globalAlpha=1;x.fillStyle='#2a6fdb';pts.forEach((p,i)=>{if(T.hit[i]){x.beginPath();x.arc(p[0],p[1],step*.55,0,7);x.fill();}});
  if(R.lvl>=1&&pts.length){const p=pts.find((q,i)=>!T.hit[i]);if(p){x.fillStyle='#f2b33d';x.beginPath();x.arc(p[0],p[1],L*.05,0,7);x.fill();}}};
 T.draw=draw;draw();
 const mark=(px,py)=>{let n=0;pts.forEach((p,i)=>{if(!T.hit[i]&&(p[0]-px)**2+(p[1]-py)**2<T.r*T.r){T.hit[i]=1;n++;}});if(n){R.act=1;const cov=T.hit.reduce((a,b)=>a+b,0)/pts.length;draw();if(cov>=(R.lvl>=3?.55:.75))LW.success();else LW.arm();}};
 const pos=e=>{const r=c.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};
 c.onpointerdown=e=>{if(!LW.ok())return;T.down=true;c.setPointerCapture(e.pointerId);mark(...pos(e));};
 c.onpointermove=e=>{if(T.down&&!LW.R?.lock){const [a,b]=pos(e);if(T.last){const [px,py]=T.last,d=Math.hypot(a-px,b-py);for(let k=0;k<d;k+=4)mark(px+(a-px)*k/d,py+(b-py)*k/d);}mark(a,b);T.last=[a,b];}};
 c.onpointerup=c.onpointercancel=()=>{T.down=false;T.last=null;};
};
