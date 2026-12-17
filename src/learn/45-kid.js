/* ================= واجهة الطفل: مدرستي التعليمية، الدرس، الاستراحة، رحلتي اليوم =================
   أزرار ثابتة بنفس المكان بكل الأنشطة: البداية · رجوع · إعادة الصوت · استراحة · إنهاء · بدّي */
LW.bar=(extra='')=>`<nav class="lwbar" aria-label="أزرار ثابتة">
 <button type="button" data-act="lwhome" aria-label="البداية"><span aria-hidden="true">🏠</span><b>البداية</b></button>
 <button type="button" data-act="lwback" aria-label="رجوع"><span aria-hidden="true">↩️</span><b>رجوع</b></button>
 <button type="button" data-act="lwsay" aria-label="إعادة الصوت"><span aria-hidden="true">🔊</span><b>اسمع</b></button>
 <button type="button" data-act="lwbrk" aria-label="استراحة"><span aria-hidden="true">⛱️</span><b>استراحة</b></button>
 <button type="button" data-act="lwend" aria-label="إنهاء النشاط"><span aria-hidden="true">✅</span><b>خلصت</b></button>
 <a href="#aac" class="lwaac" aria-label="بدّي"><span aria-hidden="true">🖼️</span><b>بدّي</b></a>${extra}</nav>`;
const lwTileVis=c=>{const it=LW.item(c.iid);return it?`<span class="lwtv">${LW.vis(it,{cls:'small',nolab:true})}</span>`:'';};
LW.tile=(c,big)=>{const it=LW.item(c.iid),g=LW.GAMES[c.game]||{t:c.game==='learn'?'نتعرّف':c.game==='trace'?'نرسم بإصبعنا':'نلعب',e:c.game==='learn'?'👀':'✏️'};
 return `<button type="button" class="lwtile ${big?'big':''}" data-act="lwgo" data-arg="${esc(c.iid+'|'+c.fac+'|'+c.game)}">${lwTileVis(c)}<span class="lwge" aria-hidden="true">${g.e}</span><b>${esc(g.t)}</b></button>`;};
V.learn=()=>{
 const st=LW.st(),plan=LW.plan(4),kid=S.core.settings.kid;LW.dayStep=null;
 const mascot=`<span class="lwmascot">${typeof dsnOr==='function'?dsnOr('mascot',2,MASCOT):MASCOT}</span>`;
 return `<section class="lwworld">${mascot}<h1>مدرستي</h1></section>
 ${plan.length?`<div class="lwtiles">${LW.tile(plan[0],true)}${plan.slice(1,4).map(c=>LW.tile(c)).join('')}</div>`:`<div class="card center"><p>ما في نشاط مفتوح هسا.</p>${kid?'':link('افتحوا مجالات من لوحة التعلم','lwp-curr','primary')}</div>`}
 <div class="lwtiles two"><a class="lwtile" href="#day"><span class="lwge">🗓️</span><b>رحلتي اليوم</b></a><button type="button" class="lwtile" data-act="lwbrk"><span class="lwge">⛱️</span><b>استراحة</b></button></div>
 ${kid?'':`<p class="center">${link('📊 لوحة التعلّم للأهل','lwp','small')}</p>`}${LW.bar()}`;
};
V.lesson=()=>{const R=LW.R;if(!R)return V.learn();return `<div class="lwlesson ${R.done?'fin':''}"><div id="lwstage">${LW.stage()}</div></div>${LW.bar()}`;};
LW.paint=function(){
 const s=$('#lwstage');if(!s){if(location.hash.startsWith('#lesson'))rerender();return;}
 const R=LW.R;if(R&&R.trial?.type==='trace'&&!R.done&&!R.brkAsk&&LW.trace?.c?.isConnected){LW.trace.draw();$('#lwhint')&&($('#lwhint').hidden=R.lvl<2);return;}
 s.innerHTML=LW.stage();if(R?.trial?.type==='trace'&&!R.done&&!R.brkAsk)requestAnimationFrame(LW.mountTrace);
};
LW.cls=(R,ok,i,done)=>{let c='';if(done)return ' lwhit';if(ok&&R.lvl>=1)c+=' lwhint';if(R.flash==='o'+i||R.flash==='p'+i)c+=' lwno';return c;};
LW.hand=(R,ok)=>ok&&R.lvl>=2?'<i class="lwhand" aria-hidden="true">👆</i>':'';
LW.stage=function(){
 const R=LW.R;if(!R)return '';const t=R.trial,it=R.it;
 const tired=R.done&&Date.now()-(LW.sesT0||Date.now())>LW.set().sessionMin*60000;
 if(R.done)return `<div class="lwfinish">${kidFace(3,'xl')}<h2>${R.stopped?'تمام، وقّفنا':'ممتاز، خلصنا!'}</h2>${tired?`<button type="button" class="lwtile big" data-act="lwbrk"><span class="lwge">⛱️</span><b>وقت استراحة صغيرة</b></button>`:''}<div class="lwtiles">
  ${R.stopped?'':`<button type="button" class="lwtile" data-act="lwagain"><span class="lwge">🔁</span><b>كمان</b></button>`}<button type="button" class="lwtile" data-act="lwhome"><span class="lwge">🎈</span><b>نشاط تاني</b></button><button type="button" class="lwtile" data-act="lwbrk"><span class="lwge">⛱️</span><b>استراحة</b></button></div>
  ${LW.dayStep!=null?`<p class="center">${link('🗓️ رحلتي اليوم','day','big')}</p>`:''}${R.probe&&!S.core.settings.kid?`<p class="center">${link('‹ رجوع للتقييم','lwa','')}</p>`:''}</div>`;
 if(R.brkAsk)return `<div class="lwfinish"><h2>نرتاح شوي؟</h2><div class="lwtiles"><button type="button" class="lwtile" data-act="lwbrk"><span class="lwge">⛱️</span><b>استراحة</b></button><button type="button" class="lwtile" data-act="lwgoon"><span class="lwge">▶️</span><b>نكمل</b></button><button type="button" class="lwtile" data-act="lwend"><span class="lwge">✅</span><b>خلصنا</b></button></div></div>`;
 const dots=`<div class="lwprog" aria-hidden="true">${Array.from({length:R.total},(_,i)=>`<i class="${i<R.round?'on':i===R.round?'now':''}"></i>`).join('')}</div>`;
 const ask=t.ask?`<div class="lwask"><button type="button" class="lwear" data-act="lwsay" aria-label="اسمع">🔊</button>${t.top?`<div class="lwtop">${t.top}</div>`:''}<b class="lwaskt">${esc(t.ask.t)}</b></div>`:'';
 if(t.type==='intro')return dots+LW.introHtml(R);
 if(R.pre)return dots+`<div class="lwask"><b class="lwaskt">👀 شوف</b></div><div class="lwpre">${t.pre.h}</div>`;
 if(t.type==='pick'||t.type==='count'){
  let h='';
  if(t.type==='count'){const n=t.n;h+=`<div class="lwcount">${Array.from({length:n},(_,i)=>{const c=R.counted.has(i),nx=!c&&R.lvl>=1&&[...Array(n).keys()].find(j=>!R.counted.has(j))===i;return `<button type="button" class="lwco ${c?'on':''}${nx?' lwhint':''}" data-act="lwcnt" data-arg="${i}">${t.e}${c?`<i>${esc(LW.digit([...R.counted].indexOf(i)+1))}</i>`:''}${nx&&R.lvl>=2?'<i class="lwhand">👆</i>':''}</button>`;}).join('')}</div>`;
   if(R.phase==='count')return dots+ask+h;}
  const keep=R.lvl>=3?t.opts.findIndex(o=>!o.ok):-1;
  const slot=t.slot?`<div class="lwslot" data-lwdrop="slot">${t.slot}</div>`:'';
  const cls=t.hunt?'hunt':t.garden?'garden':t.diff?'diffr':'';
  return dots+ask+h+slot+`<div class="lwopts n${t.opts.length} ${cls} ${LW.still()?'':'move'}">${t.opts.map((o,i)=>{
   const gone=R.lvl>=3&&!o.ok&&i!==keep&&!t.hunt?' lwgone':R.lvl>=3&&!o.ok&&t.hunt?' lwgone':'';
   return `<button type="button" class="lwopt ${o.cls||''}${LW.cls(R,o.ok,i,R.hits.has(i))}${gone}" data-act="lwpick" data-arg="${i}" ${t.slot?`data-lwdrag="${i}"`:''} style="--d:${i}">${o.h}${R.hits.has(i)?'':LW.hand(R,o.ok)}</button>`;}).join('')}</div>`;}
 if(t.type==='place'){
  const unplaced=t.pieces.map((p,i)=>i).filter(i=>R.placed[i]==null),focus=R.lvl>=1?(R.sel!=null&&R.placed[R.sel]==null?R.sel:unplaced[0]):null,focusBin=focus!=null?t.pieces[focus].bin:null;
  const inBin=k=>t.pieces.map((p,i)=>R.placed[i]===k?`<span class="lwin">${p.h}</span>`:'').join('');
  let bins;
  if(t.build)bins=`<div class="lwbuild" aria-label="${esc(t.build.t)}">${t.bins.map(b=>{const p=b.p,full=Object.values(R.placed).includes(b.key);return `<button type="button" class="lwbslot ${b.key===focusBin?'lwhint':''} ${full?'full':''}" data-act="lwbin" data-arg="${b.key}" data-lwdrop="${b.key}" style="left:${p[2]}%;top:${p[3]}%;--s:${p[4]}%">${full?LW.svg(p[0],p[1],p[5]||0):LW.svg(p[0],'#fff',p[5]||0,'#8796ad',true)}</button>`;}).join('')}</div>`;
  else bins=`<div class="lwbins ${t.train?'train':''} ${t.seq?'seq':''} n${t.bins.length}">${t.train?'<span class="lwengine" aria-hidden="true">🚂</span>':''}${t.bins.map(b=>`<button type="button" class="lwbin ${b.key===focusBin?'lwhint':''}" data-act="lwbin" data-arg="${esc(b.key)}" data-lwdrop="${esc(b.key)}"><span class="lwbh">${b.h}</span>${inBin(b.key)}${b.key===focusBin&&R.lvl>=2?'<i class="lwhand">👇</i>':''}</button>`).join('')}</div>`;
  const tray=`<div class="lwtray">${t.pieces.map((p,i)=>R.placed[i]!=null?'':`<button type="button" class="lwpiece ${R.sel===i?'sel':''}${i===focus?' lwhint':''}${R.lvl>=3&&i!==focus?' lwdim':''}${R.flash==='p'+i?' lwno':''}" data-act="lwsel" data-arg="${i}" data-lwdrag="${i}">${p.h}${i===focus&&R.lvl>=2?'<i class="lwhand">👆</i>':''}</button>`).join('')}</div>`;
  return dots+ask+bins+tray;}
 if(t.type==='feed'){const plate=Array.from({length:R.fed},()=>t.food).join('');
  return dots+`<div class="lwask"><button type="button" class="lwear" data-act="lwsay" aria-label="اسمع">🔊</button><div class="lwtop"><span class="lwg num small">${esc(LW.digit(t.n))}</span>${R.lvl>=1?LW.dots(t.n,'⚪'):''}</div><b class="lwaskt">${esc(t.ask.t)}</b></div>
  <div class="lwfeed"><span class="lwmascot hungry">${MASCOT}</span><div class="lwplate" data-lwdrop="plate">${plate||'<small>🍽️</small>'}</div></div>
  <div class="lwrow"><button type="button" class="lwfood ${R.lvl>=1&&R.fed<t.n?'lwhint':''}" data-act="lwfeed" data-arg="add" data-lwdrag="0">${t.food}${R.lvl>=2&&R.fed<t.n?'<i class="lwhand">👆</i>':''}</button>
  <button type="button" class="lwdone ${R.lvl>=1&&R.fed===t.n?'lwhint':''}" data-act="lwfeed" data-arg="done">✅<b>خلص</b></button><button type="button" class="lwundo" data-act="lwfeed" data-arg="back" aria-label="شيل واحد">↩️</button></div>`;}
 if(t.type==='pairs'){const un=t.cards.map((c,i)=>i).filter(i=>!R.matched.has(i)),a=un[0],b=un.find(j=>j!==a&&t.cards[j].key===t.cards[a]?.key);
  return dots+ask+`<div class="lwpairs n${t.cards.length}">${t.cards.map((c,i)=>{const open=R.matched.has(i)||R.flipped.includes(i)||(R.lvl>=2&&(i===a||i===b)),h=R.lvl>=1&&(i===a||i===b)&&!R.matched.has(i);
   return `<button type="button" class="lwcard ${open?'open':''} ${R.matched.has(i)?'lwhit':''}${h?' lwhint':''}" data-act="lwflip" data-arg="${i}">${open?c.h:'<span class="lwback">⭐</span>'}</button>`;}).join('')}</div>`;}
 if(t.type==='trace')return dots+ask+`<div class="lwtracebox"><canvas id="lwtrace" aria-label="مساحة الرسم"></canvas><span id="lwhint" class="lwhand big" ${R.lvl>=2?'':'hidden'}>👆</span></div>`;
 return '';
};
LW.introHtml=function(R){
 const it=R.it,v=R.trial.variant;let big='',extra='';
 if(it.kind==='letter'){big=LW.vis(it,{cls:'huge'+(v===2?' alt':'')});if(v>=1)extra=`<div class="lwword"><span class="lwem">${it.e}</span><b dir="auto">${it.lang==='en'?esc(it.word):LW.markIn(it.word,it.ch)}</b></div>`;}
 else if(it.kind==='number'){big=LW.vis(it,{cls:'huge',alt:v===2});extra=LW.dots(it.n,LW.COUNTERS[(it.n+v)%LW.COUNTERS.length]);}
 else if(it.kind==='color'){big=`<div class="lwcolbig" style="--c:${it.hex}"><span class="lwobj">${it.obj}</span></div><b class="lwname">${esc(it.name)}</b>`;}
 else if(it.kind==='shape'){big=LW.vis(it,{fill:['#2a6fdb','#e0413a','#2f9e5b'][v]});extra=`<b class="lwname">${esc(it.name)}</b>`;}
 else if(it.dom==='spa'){big=LW.spot(it.id.split('.')[1]);extra=`<b class="lwname">${esc(it.t)}</b>`;}
 else if(it.dom==='siz'){const me=it.id.split('.')[1],long=/long|short/.test(me),on=/big|long/.test(me);big=`<div class="lwrow">${long?`<span class="lwlen" style="--w:${on?92:38}%"></span>`:`<span class="lwem" style="font-size:${on?6:2.4}rem">🐘</span>`}</div>`;extra=`<b class="lwname">${esc(it.t)}</b>`;}
 else {big=LW.vis(it);extra=`<b class="lwname">${esc(it.t)}</b>`;}
 return `<button type="button" class="lwintro" data-act="lwisay" data-arg="say" aria-label="اسمع">${big}</button>${extra}
 <div class="lwrow">${btn('🔊 الاسم','lwisay','say','lwbig')}${it.snd?btn('🔉 الصوت','lwisay','snd','lwbig'):''}</div>
 <button type="button" class="lwnext" data-act="lwinext" aria-label="التالي">➡️</button>`;
};
/* ---------- الاستراحة ---------- */
V.brk=()=>`<div class="lwbreak ${LW.still()?'':'move'}"><div class="lwbreath" aria-hidden="true"></div><h1>استراحة صغيرة</h1>
 <div class="lwtiles"><button type="button" class="lwtile" data-act="lwresume"><span class="lwge">▶️</span><b>رجعت</b></button><a class="lwtile" href="#aac"><span class="lwge">🖼️</span><b>بدّي</b></a><button type="button" class="lwtile" data-act="lwquit"><span class="lwge">✅</span><b>خلصنا</b></button></div></div>`;
/* ---------- رحلتي اليوم: أولًا ← ثم ← انتهينا ---------- */
LW.journey=function(){const st=LW.st(),j=st.journey;if(!Array.isArray(j.steps)||!j.steps.length)j.steps=LW.STEPS_DEFAULT.map(k=>({k}));j.steps=j.steps.filter(s=>LW.STEPS[s?.k]);if(j.date!==LW.today()){j.date=LW.today();j.done=[];j.skip=[];}j.done??=[];j.skip??=[];return j;};
V.day=()=>{
 const j=LW.journey(),kid=S.core.settings.kid,cur=j.steps.findIndex((s,i)=>!j.done.includes(i)&&!j.skip.includes(i)),nx=cur<0?-1:j.steps.findIndex((s,i)=>i>cur&&!j.done.includes(i)&&!j.skip.includes(i));
 const S_=i=>LW.STEPS[j.steps[i].k];
 return `<h1 class="center">🗓️ رحلتي اليوم</h1>
 ${cur<0?`<div class="lwfinish"><h2>🌟 انتهينا!</h2></div>`:`<div class="lwft"><div class="lwfirst"><small>أولًا</small><button type="button" class="lwtile big" data-act="lwstep" data-arg="${cur}"><span class="lwge">${S_(cur).e}</span><b>${esc(S_(cur).t)}</b></button></div><span class="lwarrow" aria-hidden="true">⬅️</span>
 <div class="lwthen"><small>ثم</small>${nx>=0?`<div class="lwtile"><span class="lwge">${S_(nx).e}</span><b>${esc(S_(nx).t)}</b></div>`:`<div class="lwtile"><span class="lwge">🌟</span><b>انتهينا</b></div>`}</div></div>`}
 <ol class="lwsteps">${j.steps.map((s,i)=>{const d=j.done.includes(i),k=j.skip.includes(i);return `<li class="${d?'done':''} ${k?'skip':''} ${i===cur?'now':''}"><span aria-hidden="true">${LW.STEPS[s.k].e}</span><b>${esc(LW.STEPS[s.k].t)}</b>${d?'✔️':''}${!kid?`<span class="lwmv">${i?btn('⬆️','lwstepmv',i+'|-1','small ghost'):''}${i<j.steps.length-1?btn('⬇️','lwstepmv',i+'|1','small ghost'):''}</span>`:''}${!d&&!k?btn('⏭️','lwstepskip',i,'small ghost'):''}</li>`;}).join('')}</ol>
 <p class="muted center">${kid?'':'الجدول مرن ومش إلزامي: تخطّوا أو بدّلوا حسب يومه. تعديل الخطوات من لوحة التعلّم.'}</p>${LW.bar()}`;
};
/* ---------- الأفعال ---------- */
LW.safe=fn=>function(...a){try{return fn.apply(this,a);}catch(e){LW.R=null;clearTimeout(LW.T);if(S.core.settings.kid){go('learn');}else toast('صار خلل بسيط، رجعنا للبداية.');}};
Object.assign(H,Object.fromEntries(Object.entries({
 lwgo(a){const [iid,fac,game]=a.split('|');LW.start(iid,fac,game);},
 lwpick(i){LW.choose(+i);},lwsel(i){LW.selPiece(+i);},lwbin(k){LW.bin(k);},lwcnt(i){LW.countObj(+i);},lwfeed(d){LW.feed(d);},lwflip(i){LW.flip(+i);},
 lwinext(){LW.introNext();},lwisay(w){const it=LW.R?.it;if(!it)return;sfx('tap');if(w==='snd'&&it.snd)LW.say(it.snd+(it.lang==='en'?'':'، '+it.word),it.lang);else LW.sayItem(it);},
 lwsay(){if(LW.R&&!LW.R.done)LW.instr();else speak(location.hash==='#day'?'رحلتي اليوم':'مدرستي');},
 lwhome(){LW.stop();go(S.core.settings.kid?'learn':'learn');},
 lwback(){if(location.hash.startsWith('#lesson')){LW.stop();go(LW.dayStep!=null?'day':'learn');}else if(location.hash==='#learn')go(S.core.settings.kid?'kid':'home');else history.length>1?history.back():go('learn');},
 lwbrk(){LW.sesT0=Date.now();clearTimeout(LW.T);const D=(LW.st().days[LW.today()]??={});D._brk=(D._brk||0)+1;LW.save();speak(LW.SAYS.brk);go('brk');},
 lwresume(){if(LW.R&&!LW.R.done){LW.R.brkAsk=false;LW.R.nr=0;go('lesson');setTimeout(LW.kick,300);}else go(LW.dayStep!=null?'day':'learn');},
 lwquit(){if(LW.R&&!LW.R.done)LW.finish(true);LW.stop();sfx('close');go(S.core.settings.kid?'kid':'learn');},
 lwend(){if(LW.R&&!LW.R.done){LW.finish(true);LW.markStep();}else{LW.stop();go(LW.dayStep!=null?'day':'learn');}},
 lwgoon(){const R=LW.R;if(!R)return;R.brkAsk=false;R.nr=0;LW.next();},
 lwagain(){const R=LW.R;if(R)LW.start(R.iid,R.fac,R.game,R.probe);},
 lwstep(i){const j=LW.journey(),s=j.steps[+i];if(!s)return;LW.dayStep=+i;sfx('go');
  const plan=LW.plan(6),k=s.k;
  if(k==='learn'){const c=plan[0];if(c)return LW.start(c.iid,c.fac,c.game);}
  if(k==='match'){const c=plan.find(x=>['match','train','memory'].includes(x.game))||{iid:'mat.same',fac:'match',game:'match'};if(LW.unlocked(LW.item(c.iid))||c.iid==='mat.same')return LW.start(c.iid,c.fac,c.game);}
  if(k==='brk'){LW.markStep();return go('brk');}
  if(k==='comm'){LW.markStep();return go('aac');}
  if(k==='choice'){LW.markStep();return go('play');}
  speak(LW.STEPS[k].t);if(k==='end'||k==='hello'){celebrate(k==='end'?'🌟':'👋');praise();}LW.markStep();rerender();},
 lwstepskip(i){const j=LW.journey();j.skip.push(+i);LW.save();rerender();},
 lwstepmv(a){const [i,d]=a.split('|').map(Number),j=LW.journey(),k=i+d;if(k<0||k>=j.steps.length)return;[j.steps[i],j.steps[k]]=[j.steps[k],j.steps[i]];j.done=[];j.skip=[];LW.save();rerender();}
}).map(([k,f])=>[k,LW.safe(f)])));
LW.markStep=function(){if(LW.dayStep==null)return;const j=LW.journey();if(!j.done.includes(LW.dayStep))j.done.push(LW.dayStep);LW.save();};
