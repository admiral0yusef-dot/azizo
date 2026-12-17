/* ================= مولّد الجولات: كل لعبة بتبني جولة بهدف واحد ================= */
/* مشتتات: بالبداية حروف/عناصر مختلفة بالشكل، والمتشابه بيدخل بالتدريج */
LW.similarOf=function(it){const g=(it.dom==='ar'?LW.AR_SIMILAR:it.dom==='en'?LW.EN_SIMILAR:[]).find(s=>s.includes(it.ch));return g?[...g].filter(c=>c!==it.ch):[];};
LW.distract=function(it,n,o={}){
 let pool=LW.items(it.dom).filter(x=>x.id!==it.id);
 if(it.dom==='num'){const top=Math.max(5,it.n+2);pool=pool.filter(x=>x.n<=top);}
 if(it.dom==='shp')pool=pool.filter(x=>!!x.flat===!!it.flat);
 if(it.dom==='spa'||it.dom==='siz')pool=LW.items(it.dom).filter(x=>x.id!==it.id);
 if(it.kind==='letter'&&LW.set().mixLang&&o.similar)pool=[...pool,...LW.shuf(LW.items(it.dom==='ar'?'en':'ar')).slice(0,1)];
 const sim=LW.similarOf(it),far=pool.filter(x=>!sim.includes(x.ch)),near=pool.filter(x=>sim.includes(x.ch));
 let out=LW.shuf(far).slice(0,n);
 if(o.similar&&near.length&&n>0)out=[LW.pick(near),...out.slice(0,n-1)];
 /* إذا العناصر قليلة (مثل مهارات الأهل) بنكمّل بصور عامة */
 if(out.length<n)LW.shuf(Object.values(LW.PICS).flat()).filter(p=>p[0]!==it.e).slice(0,n-out.length).forEach((p,i)=>out.push({id:'pic.'+i,kind:'skill',e:p[0],t:p[1],name:p[1],i}));
 return LW.shuf(out);
};
LW.nOpts=(fid,simple)=>simple?2:Math.max(2,Math.min(LW.set().maxOpt,LW.fr(fid).opts));
const LW_ASK={
 match:it=>({t:'حط مثله',say:'حط مثله'}),
 where:it=>({t:`أين ${it.kind==='letter'?'':''}${it.name}؟`,say:it.lang==='en'?'':`وين ${it.kind==='letter'?'حرف '+it.name.replace(/^ال/,''):it.kind==='number'?'رقم '+it.name:it.name}؟`,en:it.lang==='en'?`Where is ${it.ch}?`:''}),
};
LW.askSay=(it)=>it.lang==='en'?{say:`Where is ${it.ch}?`,lang:'en'}:{say:`وين ${it.kind==='letter'?'حرف '+it.name.replace(/^ال/,''):it.kind==='number'?'رقم '+it.name:it.kind==='color'?'اللون '+it.name.replace(/^ال/,''):it.name}؟`};
/* خيارات اختيار عامة */
function lwPickTrial(it,fid,o={}){
 const n=o.n||LW.nOpts(fid,o.simple),ds=LW.distract(it,n-1,{similar:o.similar}),opts=LW.shuf([{it,ok:true},...ds.map(x=>({it:x,ok:false}))]);
 return {type:'pick',opts:opts.map(x=>({h:(o.render||LW.vis)(x.it,o.vo||{}),ok:x.ok,cls:o.cls||''})),...o.extra};
}
LW.mk=function(R){
 const it=R.it,fac=R.fac,fid=LW.fid(it.id,fac),g=R.game,f=LW.fr(fid),r=R.round,as=LW.askSay(it);
 const T=(t)=>({fid,...t});
 if(g==='learn')return T({type:'intro',variant:r%3});
 if(g==='trace')return T({type:'trace',ask:{t:'مشّي إصبعك على الخط',say:'مشّي إصبعك على الخط'},guide:it.kind==='letter'?{ch:it.ch}:it.kind==='number'?{ch:LW.digit(it.n)}:{line:it.id.split('.')[1]}});
 /* ---- الحروف ---- */
 if(it.kind==='letter'||it.kind==='number'||it.kind==='color'||it.kind==='shape'||it.kind==='custom'||it.dom==='mat'&&fac==='match'){
  if(it.dom==='mat'){/* صورة بصورة */
   const all=Object.values(LW.PICS).flat(),t=LW.pick(all),n=LW.nOpts(fid),ds=LW.shuf(all.filter(x=>x!==t)).slice(0,n-1);
   return T({type:'pick',slot:`<span class="lwem">${t[0]}</span>`,ask:{t:'حط مثلها',say:'حط مثلها'},opts:LW.shuf([[t,1],...ds.map(x=>[x,0])]).map(([x,ok])=>({h:`<span class="lwem">${x[0]}</span>`,ok:!!ok}))});}
  if(fac==='match'&&g==='train'){/* قطار الحروف: كل حرف لعربته */
   const n=Math.min(3,LW.nOpts(fid)),others=LW.distract(it,n-1),list=LW.shuf([it,...others]);
   return T({type:'place',train:true,ask:{t:'كل حرف لعربته',say:'حط كل حرف بعربته'},bins:list.map(x=>({h:`<span class="ghost">${esc(LW.disp(x))}</span>`,key:x.id})),pieces:LW.shuf(list.map(x=>({h:LW.vis(x),bin:x.id,main:x.id===it.id})))});}
  if(fac==='match')return T({...lwPickTrial(it,fid),slot:LW.vis(it),ask:{t:'حط مثله',say:'حط مثله'}});
  if(fac==='where'&&g==='hunt'||fac==='where'&&g==='numhunt'){
   const k=2+(f.opts>3?1:0),n=Math.min(9,k+LW.nOpts(fid)+1),ds=LW.distract(it,Math.min(4,LW.nOpts(fid)));
   const cells=LW.shuf([...Array(k).fill(it),...Array.from({length:n-k},(_,i)=>ds[i%ds.length]||ds[0])]);
   return T({type:'pick',need:k,hunt:true,top:LW.vis(it,{cls:'small'}),ask:{t:'اصطاد كل اللي مثله',...as},opts:cells.map(x=>({h:LW.vis(x),ok:x===it,cls:'bubble'}))});}
  if(fac==='where')return T({...lwPickTrial(it,fid,{similar:f.opts>=4}),top:LW.vis(it,{cls:'small'}),ask:{t:'وين هو؟',...as}});
  if(fac==='name')return T({...lwPickTrial(it,fid,{similar:f.opts>=4}),ask:{t:'اسمع واختار',...as,ear:true}});
  if(fac==='case'){const tr=lwPickTrial(it,fid,{vo:{lower:true}});return T({...tr,top:LW.vis(it,{cls:'small'}),ask:{t:'وين الصغير؟',say:`Small ${it.lo}`,lang:'en'}});}
  if(fac==='pic'){const n=LW.nOpts(fid),ds=LW.distract(it,n-1);return T({type:'pick',top:LW.vis(it,{cls:'small'}),ask:{t:'شو بيبدأ فيه؟',say:it.snd+' '+it.word,lang:it.lang},opts:LW.shuf([it,...ds]).map(x=>({h:`<span class="lwem">${x.e}</span><small>${esc(x.word)}</small>`,ok:x===it}))});}
  if(fac==='general'){
   const v=r%3;
   if(v===1&&it.kind==='letter'){/* داخل كلمة مألوفة */
    const n=Math.min(3,LW.nOpts(fid)),pool=(it.dom==='ar'?LW.AR:LW.EN).filter(x=>!x.word.toUpperCase().includes(it.ch.toUpperCase())&&!x.word.includes(it.ch)),ds=LW.shuf(pool).slice(0,n-1);
    return T({type:'pick',top:LW.vis(it,{cls:'small'}),ask:{t:'بأي كلمة؟',say:it.lang==='en'?`Find ${it.ch}`:`وين في ${it.name}؟`,lang:it.lang},opts:LW.shuf([it,...ds]).map(x=>({h:`<span class="lwem s">${x.e}</span><span class="lwword" dir="auto">${it.kind==='letter'&&x===it?LW.markIn(x.word,it.ch):esc(x.word)}</span>`,ok:x===it}))});}
   /* حجم وخط ولون وخلفية مختلفة، ومشتت متشابه */
   const styles=LW.shuf(['g1','g2','g3','g4']);
   const tr=lwPickTrial(it,fid,{similar:v===2});tr.opts.forEach((o,i)=>o.cls='gen '+styles[i%4]);
   return T({...tr,top:LW.vis(it,{cls:'small'}),ask:{t:'لاقيه بشكل جديد',...as}});}
  if(fac==='forms'){
   const kinds=f.n<10?['fin']:f.n<20?['fin','ini']:['fin','ini','mid'],k=LW.pick(kinds),n=LW.nOpts(fid),ds=LW.distract(it,n-1);
   return T({type:'pick',top:LW.vis(it,{cls:'small'}),ask:{t:'نفس الحرف بالكلمة',say:`وين ${it.name}؟`},opts:LW.shuf([it,...ds]).map(x=>({h:LW.glyph(LW.forms(x)[k]),ok:x===it}))});}
  if(fac==='qty'&&g!=='feed'){
   const n=LW.nOpts(fid),ds=LW.distract(it,n-1),e=LW.pick(LW.COUNTERS);
   if(r%2)return T({type:'pick',top:LW.dots(it.n,e),ask:{t:'كم واحد؟',say:'كم واحد؟ اختار الرقم'},opts:LW.shuf([it,...ds]).map(x=>({h:LW.vis(x),ok:x===it}))});
   return T({type:'pick',top:LW.vis(it,{cls:'small'}),ask:{t:'وين '+it.name+'؟',say:`وين ${it.name}؟ اختار الصورة`},opts:LW.shuf([it,...ds]).map(x=>({h:LW.dots(x.n,e),ok:x===it,cls:'dots'}))});}
  if(fac==='count'||fac==='qty'&&g==='feed'){
   if(g==='feed')return T({type:'feed',n:it.n,food:LW.pick(['🍎','🍌','🍓','🍪','🍇']),ask:{t:'أطعم عزيزو',say:`أطعم عزيزو ${it.name}`}});
   const ds=LW.distract(it,LW.nOpts(fid)-1);return T({type:'count',n:it.n,e:LW.pick(LW.COUNTERS),ask:{t:'عدّ معي',say:'يلا نعد'},opts:LW.shuf([it,...ds]).map(x=>({h:LW.vis(x),ok:x===it}))});}
  if(fac==='find'){/* حديقة الألوان */
   const k=2+LW.rand(2),others=LW.distract(it,Math.min(4,LW.nOpts(fid))),cells=LW.shuf([...Array(k).fill(it),...Array.from({length:7-k},(_,i)=>others[i%others.length])]);
   return T({type:'pick',need:k,garden:true,top:LW.vis(it,{cls:'small',label:true}),ask:{t:'لاقي كل '+it.name,...LW.askSay(it)},opts:cells.map(x=>({h:LW.flower(x.hex,LW.set().colorLabels?`<small class="lwlab">${esc(x.name)}</small>`:''),ok:x===it,cls:'flower'}))});}
  if(fac==='sort'){
   const other=LW.distract(it,Math.min(2,LW.nOpts(fid)-1)),bins=[it,...other],pieces=[];
   bins.forEach((b,bi)=>{for(let j=0;j<(bi?2:3);j++)pieces.push({h:it.kind==='color'?`<span class="lwsw sm" style="--c:${b.hex}"><span class="lwobj">${['⚽','🧦','🚗','🎈'][j%4]}</span></span>`:LW.svg(LW.shapeKey(b),['#2a6fdb','#e0413a','#f2b33d','#2f9e5b','#8a4fd0'][(j+bi)%5],j*20),bin:b.id});});
   return T({type:'place',ask:{t:'كل واحد بمكانه',say:it.kind==='color'?'حط كل لون بسلّته':'حط كل شكل بمكانه'},bins:bins.map(b=>({h:it.kind==='color'?`<span class="lwbasket" style="--c:${b.hex}">🧺</span><small>${esc(b.name)}</small>`:LW.svg(LW.shapeKey(b),'#fff',0,'#23324d',true)+`<small>${esc(b.name)}</small>`,key:b.id})),pieces:LW.shuf(pieces)});}
  if(fac==='build'){const B=LW.BUILDS[(R.round+it.i)%LW.BUILDS.length];
   return T({type:'place',build:B,ask:{t:'ركّب '+B.t,say:'يلا نركّب '+B.t},bins:B.parts.map((p,i)=>({key:'p'+i,p})),pieces:LW.shuf(B.parts.map((p,i)=>({h:LW.svg(p[0],p[1],p[5]||0),bin:'p'+i})))});}
 }
 /* ---- المهارات العامة ---- */
 if(fac==='sort'){/* تصنيف حسب النوع */
  const cats=LW.shuf(Object.keys(LW.PICS)).slice(0,f.opts>=3?3:2),pieces=cats.flatMap(c=>LW.shuf(LW.PICS[c]).slice(0,2).map(p=>({h:`<span class="lwem">${p[0]}</span>`,bin:c})));
  return T({type:'place',ask:{t:'كل واحد مع جماعته',say:'حط كل صورة مع جماعتها'},bins:cats.map(c=>({h:`<span class="lwem s">${LW.CATS[c][0]}</span><small>${LW.CATS[c][1]}</small>`,key:c})),pieces:LW.shuf(pieces)});}
 if(fac==='diff'){
  const all=Object.values(LW.PICS).flat(),k=Math.min(5,LW.nOpts(fid)+1),row=LW.shuf(all).slice(0,k),j=LW.rand(k),sw=LW.pick(all.filter(x=>!row.includes(x)));
  return T({type:'pick',diff:true,top:`<div class="lwrow">${row.map(x=>`<span class="lwem s">${x[0]}</span>`).join('')}</div>`,ask:{t:'شو المختلف تحت؟',say:'شو المختلف؟'},opts:row.map((x,i)=>({h:`<span class="lwem">${(i===j?sw:x)[0]}</span>`,ok:i===j}))});}
 if(it.dom==='spa'){const rels=['on','under','in','next'],me=it.id.split('.')[1],n=LW.nOpts(fid),ds=LW.shuf(rels.filter(x=>x!==me)).slice(0,n-1);
  if(fac==='intro')return T({type:'intro',variant:r%3});
  return T({type:'pick',ask:{t:it.t,say:`وين الطابة ${it.t} ${me==='under'?'الطاولة':'الصندوق'}؟`},opts:LW.shuf([me,...ds]).map(x=>({h:LW.spot(x),ok:x===me}))});}
 if(it.dom==='siz'){const me=it.id.split('.')[1],long=/long|short/.test(me),e=LW.pick(['🐘','🍎','⚽','🧸','🚗']);
  if(fac==='intro')return T({type:'intro',variant:r%3});
  const sizes=long?[{s:1,ok:me==='long'},{s:0,ok:me==='short'}]:[{s:1,ok:me==='big'},{s:0,ok:me==='small'}];
  return T({type:'pick',ask:{t:'وين '+it.t+'؟',say:`وين ${it.t}؟`},opts:LW.shuf(sizes).map(x=>({h:long?`<span class="lwlen" style="--w:${x.s?92:38}%"></span>`:`<span class="lwem" style="font-size:${x.s?5.4:2.2}rem">${e}</span>`,ok:x.ok}))});}
 if(it.dom==='cnt'){const max=+it.id.match(/\d+/)[0],lo=max===3?1:max===5?2:4,n=lo+LW.rand(max-lo+1),nIt=LW.item('num.'+n);
  if(fac==='feed')return T({type:'feed',n,food:LW.pick(['🍎','🍌','🍓','🍪','🍇']),ask:{t:'أطعم عزيزو',say:`أطعم عزيزو ${LW.NUM_NAMES[n]}`}});
  const ds=LW.distract(nIt,LW.nOpts(fid)-1);return T({type:'count',n,e:LW.pick(LW.COUNTERS),ask:{t:'عدّ معي',say:'يلا نعد'},opts:LW.shuf([nIt,...ds]).map(x=>({h:LW.vis(x),ok:x===nIt}))});}
 if(it.dom==='seq'){
  if(it.id==='seq.ft'){const p=LW.FIRSTTHEN[r%LW.FIRSTTHEN.length];return T({type:'place',seq:true,ask:{t:'أول… وبعدين…',say:`أول ${p[0][1]}، وبعدين ${p[1][1]}`},bins:[{h:'أول',key:'0'},{h:'بعدين',key:'1'}],pieces:LW.shuf(p.map((x,i)=>({h:`<span class="lwem">${x[0]}</span><small>${esc(x[1])}</small>`,bin:String(i)})))});}
  if(it.id==='seq.num'){const n=Math.min(5,f.opts+1);return T({type:'place',train:true,seq:true,ask:{t:'رتّب القطار',say:'رتّب الأرقام بالقطار'},bins:Array.from({length:n},(_,i)=>({h:`<span class="ghost">${LW.digit(i+1)}</span>`,key:String(i+1)})),pieces:LW.shuf(Array.from({length:n},(_,i)=>({h:`<span class="lwg num">${LW.digit(i+1)}</span>`,bin:String(i+1)})))});}
  if(it.id==='seq.size'){const e=LW.pick(['🧸','🍎','⭐','🐟']),n=3;return T({type:'place',seq:true,ask:{t:'من الصغير للكبير',say:'رتّب من الصغير للكبير'},bins:Array.from({length:n},(_,i)=>({h:LW.digit(i+1),key:String(i)})),pieces:LW.shuf(Array.from({length:n},(_,i)=>({h:`<span class="lwem" style="font-size:${1.6+i*1.4}rem">${e}</span>`,bin:String(i)})))});}
  const p=LW.STORIES[(r+R.ses)%LW.STORIES.length];return T({type:'place',seq:true,ask:{t:'رتّب الصور',say:'شو أول؟ رتّب الصور'},bins:p.map((x,i)=>({h:LW.digit(i+1),key:String(i)})),pieces:LW.shuf(p.map((x,i)=>({h:`<span class="lwem">${x[0]}</span><small>${esc(x[1])}</small>`,bin:String(i)})))});}
 if(it.dom==='mem'){
  const all=LW.shuf(Object.values(LW.PICS).flat());
  if(fac==='pairs'){const k=Math.min(4,f.opts),l=all.slice(0,k);return T({type:'pairs',ask:{t:'لاقي الأزواج',say:'اقلب ولاقي اللي مثل بعض'},cards:LW.shuf([...l,...l].map(x=>({h:`<span class="lwem">${x[0]}</span>`,key:x[0]})))});}
  const k=Math.min(4,f.opts+1),l=all.slice(0,k),j=LW.rand(k),ds=all.slice(k,k+Math.max(1,LW.nOpts(fid)-1));
  return T({type:'pick',pre:{h:`<div class="lwrow">${l.map(x=>`<span class="lwem">${x[0]}</span>`).join('')}</div>`,ms:3500},top:`<div class="lwrow">${l.map((x,i)=>`<span class="lwem s">${i===j?'❔':x[0]}</span>`).join('')}</div>`,ask:{t:'شو اختفى؟',say:'شو اختفى؟'},opts:LW.shuf([[l[j],1],...ds.map(x=>[x,0])]).map(([x,ok])=>({h:`<span class="lwem">${x[0]}</span>`,ok:!!ok}))});}
 return T({type:'intro',variant:0});
};
LW.markIn=(w,ch)=>esc(w).split(ch).join(`<mark>${esc(ch)}</mark>`);
