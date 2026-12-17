/* ================= المحرك: الحالة، التسجيل، الإتقان، الاختيار التالي =================
   رموز المحاولة: i لحاله · v بعد تلميح بصري · m بعد نموذج · e مع بعض (بدون خطأ) · n ما في استجابة (ما بتنحسب ضده) · s عرض تعليمي
   «مستقلة» = i بس. أي إجابة بعد مساعدة ما بتنحسب مستقلة. */
const LW_DEF_SET=()=>({numerals:'west',mixLang:false,rounds:5,waitSec:6,mastery:{pct:80,min:8,ses:2,days:2},maxOpt:4,sessionMin:6,
 motion:'calm',scale:1,contrast:false,colorLabels:true,stars:true,dom:{ar:true,en:false,num:true,col:true,shp:true,mat:true,spa:true,siz:true,cnt:true,seq:true,mem:true,pre:true,my:true},
 targets:{},maxNew:{},favGames:[],pin:''});
/* أي بيانات تعلّم جاية من تخزين أو نسخة احتياطية بتمر من هون. الحقول الجديدة بتنضاف بس، والقديم ما بيتغير */
function lwNorm(raw){
 const o=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{},ob=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},ar=v=>Array.isArray(v)?v:[];
 const d=LW_DEF_SET(),s=Object.assign(d,ob(o.settings));
 s.mastery=Object.assign(LW_DEF_SET().mastery,ob(s.mastery));s.dom=Object.assign(LW_DEF_SET().dom,ob(s.dom));s.targets=ob(s.targets);s.maxNew=ob(s.maxNew);s.favGames=ar(s.favGames).filter(g=>LW.GAMES[g]);
 ['rounds','waitSec','maxOpt','sessionMin','scale'].forEach(k=>{if(!Number.isFinite(+s[k]))s[k]=d[k];else s[k]=+s[k];});
 const f={};for(const [k,v] of Object.entries(ob(o.f))){if(!/^[\w.]+:\w+$/.test(k)||!v||typeof v!=='object')continue;
  f[k]={n:+v.n||0,i:+v.i||0,v:+v.v||0,m:+v.m||0,e:+v.e||0,nr:+v.nr||0,s:+v.s||0,err:+v.err||0,opts:Math.min(6,Math.max(2,+v.opts||2)),fade:Math.min(3,Math.max(0,+v.fade||0)),
   last:ar(v.last).filter(Array.isArray).slice(-24),ses:ar(v.ses).slice(-12),days:ar(v.days).filter(x=>typeof x==='string').slice(-12),
   ...(v.mastered?{mastered:String(v.mastered).slice(0,10),rev:String(v.rev||'').slice(0,10),ivl:+v.ivl||3}:{}),...(v.need?{need:true}:{}),...(v.first?{first:String(v.first).slice(0,10)}:{})};}
 const days={};Object.entries(ob(o.days)).filter(([k])=>/^\d{4}-\d\d-\d\d$/.test(k)).sort().slice(-400).forEach(([k,v])=>days[k]=ob(v));
 return {v:LW.V||1,settings:s,f,days,items:ob(o.items),custom:ar(o.custom).filter(c=>c&&/^my\.\w+$/.test(c.id)).slice(0,60),
  assess:Object.assign({done:false,answers:{},comm:[]},ob(o.assess)),profile:Object.assign({interests:[],favActs:[],notes:[],goals:[]},ob(o.profile)),
  journey:ob(o.journey),ses:+o.ses||0,log:ar(o.log).slice(-300)};
}
LW.st=()=>(S.learn??=lwNorm());
LW.set=()=>LW.st().settings;
LW.save=()=>{try{Store.save('learn');}catch(e){}};
LW.today=()=>dkey();
/* ---------- فهرس العناصر ---------- */
LW.dom=id=>LW.DOMAINS.find(d=>d.id===id);
LW._items=null;
LW.items=function(dom){
 const st=LW.st(),all=[];
 const push=(d,list,map)=>list.forEach((x,i)=>all.push({...map(x),dom:d.id,i,facets:map(x).facets||d.facets,extra:d.extra||[]}));
 for(const d of LW.DOMAINS){
  if(d.id==='ar')push(d,LW.AR,x=>({...x,t:x.ch,kind:'letter'}));
  else if(d.id==='en')push(d,LW.EN,x=>({...x,t:x.ch,kind:'letter'}));
  else if(d.id==='num')push(d,LW.NUM,x=>({...x,t:String(x.n),kind:'number'}));
  else if(d.id==='col')push(d,LW.COL,x=>({...x,t:x.name,kind:'color'}));
  else if(d.id==='shp')push(d,LW.SHAPES,x=>({...x,t:x.name,kind:'shape'}));
  else if(d.id==='my')push(d,st.custom,x=>({...x,kind:'custom',say:x.say||x.name,t:x.name}));
  else push(d,LW.SKILLS.filter(s=>s.id.startsWith(d.id+'.')),x=>({...x,name:x.t,say:x.t,kind:'skill'}));
 }
 return dom?all.filter(x=>x.dom===dom):all;
};
LW.item=id=>LW.items().find(x=>x.id===id);
LW.fid=(iid,fac)=>iid+':'+fac;
LW.fr=fid=>{const st=LW.st();return st.f[fid]??={n:0,i:0,v:0,m:0,e:0,nr:0,s:0,err:0,opts:2,fade:0,last:[],ses:[],days:[]};};
LW.peek=fid=>LW.st().f[fid];
/* ---------- الإتقان ---------- */
const LW_SCORED=c=>'ivmex'.includes(c);
LW.window=fid=>{const f=LW.peek(fid);if(!f)return [];const m=LW.set().mastery;return f.last.filter(x=>LW_SCORED(x[1])).slice(-Math.max(3,m.min));};
LW.indRate=fid=>{const w=LW.window(fid);return w.length?w.filter(x=>x[1]==='i').length/w.length:null;};
function lwMasteredNow(fid){
 const [iid,fac]=fid.split(':'),f=LW.peek(fid);if(!f)return false;
 if(fac==='intro')return f.ses.length>=2;
 const m=LW.set().mastery,w=LW.window(fid);if(w.length<m.min)return false;
 const ind=w.filter(x=>x[1]==='i').length/w.length,ses=new Set(w.map(x=>x[3])).size,days=new Set(w.map(x=>x[4])).size;
 const needOpts=LW_OPTS_FAC.includes(fac)?Math.min(3,LW.set().maxOpt):0;
 return ind*100>=m.pct&&ses>=m.ses&&days>=m.days&&(!needOpts||w.slice(-4).every(x=>(x[2]||2)>=needOpts));
}
const LW_OPTS_FAC=['match','where','name','general','forms','case','qty','pic','diff','missing'];
LW.done=fid=>{const f=LW.peek(fid);return !!f?.mastered;};
LW.record=function(fid,code,meta={}){
 const st=LW.st(),f=LW.fr(fid),day=LW.today(),ses=meta.ses??st.ses,now=Date.now();
 f.n++;f.first??=day;
 if(code==='s')f.s++;else if(code==='n')f.nr++;else if(f[code]!=null)f[code]++;
 if(meta.err)f.err++;
 f.last.push([now,code,meta.opts||0,ses,day]);if(f.last.length>24)f.last.shift();
 if(!f.ses.includes(ses)){f.ses.push(ses);if(f.ses.length>12)f.ses.shift();}
 if(!f.days.includes(day)){f.days.push(day);if(f.days.length>12)f.days.shift();}
 const D=(st.days[day]??={}),row=(D[fid]??=[0,0,0,0,0,0,0]);/* n,i,v,m,e,nr,err */
 row[0]++;row['ivmen'.indexOf(code)+1]+=code==='s'?0:1;if(code==='s')row[0]--;if(meta.err)row[6]++;
 if(meta.game){(D._g??={})[meta.game]=(D._g[meta.game]||0)+1;}
 /* الصعوبة: الخيارات بتزيد بس بعد 4 من آخر 5 لحاله، وبتقل إذا احتاج مساعدة كثير */
 if(LW_SCORED(code)){const r=f.last.filter(x=>LW_SCORED(x[1])&&(x[2]||2)===f.opts).slice(-5);
  if(r.length>=5&&r.filter(x=>x[1]==='i').length>=4&&f.opts<LW.set().maxOpt)f.opts++;
  else if(r.length>=3&&r.slice(-3).every(x=>'me'.includes(x[1]))&&f.opts>2)f.opts--;
  /* التلميح بيخف تدريجيًا: نجاح بأقل مساعدة ← انتظار أطول قبل التلميح الجاي */
  if(code==='i'||code==='v'&&meta.pro)f.fade=Math.min(3,f.fade+1);else if('me'.includes(code))f.fade=Math.max(0,f.fade-1);}
 /* المراجعة بعد الإتقان */
 if(f.mastered){
  if(code==='i'){const r=f.last.slice(-3);if(f.need&&r.length===3&&r.every(x=>x[1]==='i'))delete f.need;if(!f.need&&f.rev&&f.rev<=day){f.ivl=Math.min(60,(f.ivl||3)*2);f.rev=dkey(addDays(f.ivl));}}
  else if(LW_SCORED(code)){const r=f.last.filter(x=>LW_SCORED(x[1])).slice(-3);if(r.length>=2&&r.slice(-2).every(x=>x[1]!=='i'))f.need=true;}
 }else if(lwMasteredNow(fid)){f.mastered=day;f.ivl=3;f.rev=dkey(addDays(3));(st.log??=[]).push([day,fid,'mastered']);LW._newMastery=fid;}
 LW.save();return f;
};
/* ---------- المراحل والإتاحة ---------- */
LW.facetsOf=it=>it.facets||[];
LW.itemSet=id=>LW.st().items[id]??={};
LW.facetDone=(it,fac)=>{const o=LW.st().items[it.id]?.stage;if(o){const L=LW.facetsOf(it);if(L.indexOf(fac)<L.indexOf(o))return true;}const f=LW.peek(LW.fid(it.id,fac));if(f?.mastered||fac==='intro'&&lwMasteredNow(LW.fid(it.id,fac)))return true;
 /* إذا مرحلة أصعب انتقنت فالأسهل منها مفهومة ضمنًا */
 const L=LW.facetsOf(it);return L.slice(L.indexOf(fac)+1).some(x=>LW.peek(LW.fid(it.id,x))?.mastered);};
/* الوجه الحالي: أول مرحلة ما خلصت. الاسم المسموع بيشتغل بعد التمييز، والتعميم كمان */
LW.current=it=>{for(const fac of LW.facetsOf(it))if(!LW.facetDone(it,fac))return fac;return null;};
LW.started=it=>LW.facetsOf(it).some(fac=>(LW.peek(LW.fid(it.id,fac))?.n||0)>0)||!!LW.st().items[it.id]?.stage;
LW.complete=it=>LW.current(it)===null;
LW.due=it=>{const day=LW.today();return [...LW.facetsOf(it),...(it.extra||[])].filter(fac=>{const f=LW.peek(LW.fid(it.id,fac));return f?.mastered&&(f.need||f.rev&&f.rev<=day);});};
LW.domOn=id=>{const s=LW.set();return !!s.dom[id]&&(id!=='en'||true);};
LW.maxNew=d=>+LW.set().maxNew[d.id]||d.maxNew||2;
LW.unlocked=function(it){
 const s=LW.set(),cfg=LW.st().items[it.id]||{};if(cfg.paused||!LW.domOn(it.dom))return false;
 if(cfg.on)return true;/* الأهل فتحوه يدويًا */
 const tg=s.targets[it.dom];if(Array.isArray(tg)&&tg.length&&!tg.includes(it.id))return false;
 if(it.after){const a=LW.item(it.after);if(a&&!LW.facetsOf(a).some(fac=>LW.done(LW.fid(a.id,fac))))return false;}
 if(it.dom==='shp'&&!it.flat){const flat=LW.items('shp').filter(x=>x.flat&&LW.done(LW.fid(x.id,'where'))).length;if(flat<3)return false;}
 if(it.dom==='en'&&!s.dom.en)return false;
 return true;
};
/* العناصر المتاحة هسا: اللي بلّشت + جداد لحد الحد المسموح. ما بنفتح كل الدروس دفعة وحدة */
LW.active=function(domId){
 const d=LW.dom(domId),list=LW.items(domId).filter(LW.unlocked);if(!list.length)return [];
 const tg=LW.set().targets[domId],order=Array.isArray(tg)&&tg.length?tg.map(id=>list.find(x=>x.id===id)).filter(Boolean):
  [...(d.start||[]).map(id=>list.find(x=>x.id===id)).filter(Boolean),...list.filter(x=>!(d.start||[]).includes(x.id))];
 const learning=order.filter(it=>LW.started(it)&&!LW.complete(it)),out=[...learning];
 for(const it of order){if(out.length>=LW.maxNew(d))break;if(!LW.started(it))out.push(it);}
 /* المتقن بيرجع بس للمراجعة */
 order.filter(it=>LW.complete(it)&&LW.due(it).length).forEach(it=>out.push(it));
 return [...new Set(out)];
};
/* ---------- اختيار النشاط التالي ---------- */
LW.gameFor=function(it,fac){
 const fav=LW.set().favGames,pick=l=>{const f=l.filter(g=>fav.includes(g));const L=f.length?f:l;return L[(LW.st().ses+it.i)%L.length];};
 const k=it.kind;
 if(fac==='intro')return 'learn';
 if(fac==='trace')return 'trace';
 if(k==='letter'){if(fac==='match')return pick(['match','train']);if(fac==='where')return pick(['where','hunt']);if(fac==='pic')return 'picword';return 'where';}
 if(k==='number'){if(fac==='where')return pick(['numgame','numhunt']);if(fac==='count')return 'count';if(fac==='qty')return pick(['count','feed']);return 'numgame';}
 if(k==='color'){if(fac==='find')return 'garden';if(fac==='sort')return 'sort';return 'where';}
 if(k==='shape'){if(fac==='sort')return 'sort';if(fac==='build')return 'build';return 'where';}
 if(it.dom==='mat')return fac==='sort'?'sort':fac==='diff'?'diff':'match';
 if(it.dom==='cnt')return fac==='feed'?'feed':'count';
 if(it.dom==='seq')return it.id==='seq.ft'?'firstthen':it.id==='seq.num'?'train':'order';
 if(it.dom==='mem')return fac==='pairs'?'memory':'missing';
 return 'where';
};
LW.plan=function(n=4){
 const st=LW.st(),day=LW.today(),D=st.days[day]||{},cand=[];
 for(const d of LW.DOMAINS){if(!LW.domOn(d.id))continue;
  for(const it of LW.active(d.id)){
   const due=LW.due(it),fac=due[0]||LW.current(it);if(!fac)continue;
   const fid=LW.fid(it.id,fac),f=LW.peek(fid),todayN=(D[fid]||[0])[0];
   let sc=due.length?3:f?.n?2:1;
   if(todayN>=8)sc-=3;else if(todayN>=4)sc-=1;
   if(['ar','num','col','shp'].includes(d.id))sc+=.5;
   sc+=((st.ses*7+it.i*3+d.id.length)%5)/10;/* تنويع هادي بين المجالات */
   cand.push({iid:it.id,fac,game:LW.gameFor(it,fac),sc,review:!!due.length,dom:d.id});
  }}
 cand.sort((a,b)=>b.sc-a.sc);
 /* ما نعرض مجالين من نفس النوع ورا بعض إذا في غيرهم */
 const out=[],used=new Set();for(const c of cand){if(out.length>=n)break;if(used.has(c.dom)&&cand.some(x=>!used.has(x.dom)&&!out.includes(x)))continue;out.push(c);used.add(c.dom);}
 for(const c of cand){if(out.length>=n)break;if(!out.includes(c))out.push(c);}
 return out;
};
/* ---------- حالة العنصر للأهل (7 حالات) ---------- */
LW.status=function(it){
 const facs=LW.facetsOf(it),get=fac=>LW.peek(LW.fid(it.id,fac));
 if(!LW.started(it))return 'none';
 if(LW.due(it).length)return 'review';
 const recog=['where','name'].filter(x=>facs.includes(x));
 if(recog.length&&recog.some(x=>LW.done(LW.fid(it.id,x))))return 'indep';
 if(!recog.length&&LW.complete(it))return 'indep';
 const cur=LW.current(it);
 if(cur==='intro')return 'intro';
 if(cur==='match')return 'match';
 const w=recog.map(get).filter(Boolean),helped=w.some(f=>f.v+f.m+f.e>0);
 const rate=recog.map(x=>LW.indRate(LW.fid(it.id,x))).filter(x=>x!=null);
 if(helped&&(!rate.length||Math.max(...rate)<.5))return 'helped';
 return 'discr';
};
LW.statusInfo=k=>LW.STATUS.find(x=>x[0]===k)||LW.STATUS[0];
/* ---------- التقارير: كل مهارة لحالها، بدون نسبة عامة ---------- */
LW.range=function(days){const to=LW.today(),from=dkey(addDays(-(days-1)));return {from,to};};
LW.report=function(days){
 const st=LW.st(),{from,to}=LW.range(days),per={},games={};let n=0,ind=0,help=0,nr=0,actDays=0,acts=0;
 for(const [d,row] of Object.entries(st.days)){if(d<from||d>to)continue;let any=false;acts+=(row._n||0)+(row._left||0);
  for(const [fid,r] of Object.entries(row)){if(fid==='_g'){for(const [g,c] of Object.entries(r))games[g]=(games[g]||0)+c;continue;}if(fid.startsWith('_'))continue;
   const p=(per[fid]??=[0,0,0,0,0,0,0]);r.forEach((v,i)=>p[i]+=v||0);n+=r[0];ind+=r[1];help+=r[2]+r[3]+r[4];nr+=r[5];if(r[0])any=true;}
  if(any)actDays++;}
 const newM=st.log.filter(x=>x[2]==='mastered'&&x[0]>=from&&x[0]<=to).map(x=>x[1]);
 const review=LW.items().filter(it=>LW.due(it).length).map(it=>it.id);
 const gen=Object.entries(per).filter(([fid])=>/:(general|find|forms|case|qty)$/.test(fid));
 const next=LW.plan(1)[0];
 return {from,to,per,games,n,ind,help,nr,actDays,newM,review,gen,next,sessions:acts};
};
LW.fname=fid=>{const [iid,fac]=fid.split(':'),it=LW.item(iid);return `${it?(LW.dom(it.dom).e+' '+(it.kind==='letter'||it.kind==='number'?LW.disp(it):it.t)):iid} · ${LW.FACETS[fac]?.t||fac}`;};
/* عرض الرقم حسب اختيار الأهل */
LW.digits=n=>{const s=LW.set().numerals,w=String(n),h=w.replace(/\d/g,d=>LW.HINDI[d]);return s==='hindi'?h:s==='both'?w+' / '+h:w;};
LW.digit=(n,alt)=>{const s=LW.set().numerals;return (s==='hindi'||(s==='both'&&alt))?String(n).replace(/\d/g,d=>LW.HINDI[d]):String(n);};
LW.disp=it=>it.kind==='number'?LW.digits(it.n):it.kind==='letter'?it.ch:it.t;
