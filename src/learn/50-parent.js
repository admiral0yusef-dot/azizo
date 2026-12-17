/* ================= لوحة التعلّم للأهل (PARENT DASHBOARD) =================
   بتنفتح من وضع الأهل بس. وضع عزيزو بيحوّل أي رابط إلها لشاشة الطفل. */
const LW_TABS=[['','🧒','الملف'],['ar','🔤','العربية'],['en','🔠','الإنجليزية'],['num','🔢','الأرقام'],['cs','🎨','الألوان والأشكال'],['oth','🧩','مهارات أخرى'],['rep','📝','التقارير'],['curr','🛠️','المنهج'],['set','⚙️','العرض والخصوصية']];
LW.tabs=cur=>`<nav class="chips lwtabs" aria-label="أقسام لوحة التعلم">${LW_TABS.map(([k,i,t])=>`<a class="chip ${cur===k?'on':''}" href="#lwp${k?'-'+k:''}">${i} ${t}</a>`).join('')}</nav>`;
LW.badge=k=>{const s=LW.statusInfo(k);return `<span class="lwst" style="--c:${s[2]}">${s[1]}</span>`;};
LW.legend=()=>`<div class="lwlegend">${LW.STATUS.map(s=>`<span><i style="background:${s[2]}"></i>${s[1]}</span>`).join('')}</div>`;
LW.facetDots=it=>`<span class="lwfd">${LW.facetsOf(it).map(fac=>{const fid=LW.fid(it.id,fac),f=LW.peek(fid),d=LW.facetDone(it,fac),cur=LW.current(it)===fac;return `<i class="${d?'d':cur?'c':f?.n?'p':''}" title="${esc(LW.FACETS[fac].t)}">${LW.FACETS[fac].st}</i>`;}).join('')}</span>`;
LW.grid=dom=>`<div class="lwgrid">${LW.items(dom).map(it=>{const k=LW.status(it),s=LW.statusInfo(k),c=LW.st().items[it.id]||{};
 return `<a class="lwcell" href="#lwp-item-${esc(it.id)}" style="--c:${s[2]}"><b dir="auto">${it.kind==='color'?`<span class="lwsw sm" style="--c:${it.hex}"></span>`:it.kind==='shape'?LW.vis(it):esc(LW.disp(it))}</b><small>${s[1]}${c.paused?' · ⏸️':''}</small>${LW.facetDots(it)}</a>`;}).join('')}</div>`;
LW.facRow=(it,fac)=>{const fid=LW.fid(it.id,fac),f=LW.peek(fid),w=LW.window(fid),r=LW.indRate(fid);
 return `<tr><td>${esc(LW.FACETS[fac].t)}${LW.FACETS[fac].gate===false?' <small>(اختياري)</small>':''}</td><td>${f?.n||0}</td><td>${f?f.i:0}</td><td>${f?f.v+f.m+f.e:0}</td><td>${f?.nr||0}</td>
 <td>${w.length?`${Math.round(r*100)}٪ من ${w.length}`:'—'}</td><td class="lwlast">${(f?.last||[]).slice(-10).map(x=>`<i class="c${x[1]}" title="${x[4]}"></i>`).join('')}</td>
 <td>${f?.mastered?`✅ ${f.mastered}${f.need?' · بدها مراجعة':f.rev?' · مراجعة '+f.rev:''}`:LW.facetDone(it,fac)?'✅ (بقرار الأهل)':LW.current(it)===fac?'⏳ الحالية':''}</td></tr>`;};
V.lwp=a=>{
 a=a||'';if(a.startsWith('item-'))return LW.itemView(a.slice(5));
 const st=LW.st(),head=`<a class="back" href="#learn">‹ مدرستي</a><h1>📊 لوحة التعلّم</h1>${LW.tabs(a)}`;
 if(a==='ar'||a==='en')return head+(a==='en'&&!LW.set().dom.en?`<div class="alert soon"><p>الإنجليزية مطفية هسا.</p>${btn('شغّلوها','lwdom','en|1','small')}</div>`:'')+`<p class="muted">كل حرف لحاله. الأحرف (A B C D E) تحت كل حرف هي مراحله: تعرّف، مطابقة، تمييز، الاسم المسموع، تعميم${a==='ar'?'، أشكال الحرف':'، كبير وصغير'}. اكبسوا على أي حرف للتفاصيل والتحكم.</p>${LW.legend()}${LW.grid(a)}`;
 if(a==='num')return head+`<p class="muted">لكل رقم: التعرف على شكله والاسم، والعد، وربطه بالكمية — كل واحد محسوب لحاله.</p>${LW.legend()}${LW.grid('num')}
  <div class="card"><table class="lwtable"><tr><th>الرقم</th><th>الحالة</th><th>التعرّف (مستقل)</th><th>الكمية والعد (مستقل)</th></tr>${LW.items('num').map(it=>{const p=f=>{const r=LW.indRate(LW.fid(it.id,f));return r==null?'—':Math.round(r*100)+'٪';};return `<tr><td><a href="#lwp-item-${it.id}">${esc(LW.digits(it.n))}</a></td><td>${LW.badge(LW.status(it))}</td><td>${p('where')} · اسم ${p('name')}</td><td>عد ${p('count')} · كمية ${p('qty')}</td></tr>`;}).join('')}</table></div>`;
 if(a==='cs')return head+`<h2 class="sec">🎨 الألوان</h2>${LW.grid('col')}<h2 class="sec">🔷 الأشكال</h2><p class="muted">المجسّمات (مكعب، كرة، أسطوانة، مخروط) بتنفتح بعد ما يتمكّن من 3 أشكال مسطحة.</p>${LW.grid('shp')}${LW.legend()}`;
 if(a==='oth')return head+LW.DOMAINS.filter(d=>d.kind==='skill'||d.kind==='custom').map(d=>`<h2 class="sec">${d.e} ${esc(d.t)} ${LW.set().dom[d.id]?'':'<small>(مطفي)</small>'}</h2>${LW.items(d.id).length?LW.grid(d.id):'<p class="muted">ما في عناصر. ضيفوا من «المنهج».</p>'}`).join('')+LW.legend();
 if(a==='rep')return head+LW.reportView();
 if(a==='curr')return head+LW.currView();
 if(a==='set')return head+LW.setView();
 /* الملف التعليمي */
 const all=LW.items(),learning=all.filter(it=>LW.started(it)&&!LW.complete(it)&&LW.unlocked(it)),got=all.filter(it=>LW.status(it)==='indep'),rev=all.filter(it=>LW.due(it).length),next=LW.plan(3),pr=st.profile;
 return head+`${st.assess.done?'':`<div class="card suggest"><b>📋 التقييم الأولي (مش امتحان)</b><p>أسئلة قصيرة عن اللي لاحظتوه، وبتقدروا تتجاوزوا أي سؤال. بتساعد المنصة تختار نقطة البداية.</p>${link('ابدأوا التقييم','lwa','primary')}</div>`}
 <div class="card"><h3>⏳ قيد التعلّم (${learning.length})</h3>${learning.length?`<ul class="lwlist">${learning.map(it=>`<li><a href="#lwp-item-${esc(it.id)}">${LW.dom(it.dom).e} <b dir="auto">${esc(LW.disp(it))}</b></a> — ${esc(LW.FACETS[LW.current(it)]?.t||'')} ${LW.badge(LW.status(it))}</li>`).join('')}</ul>`:'<p class="muted">لسا ما بلّش. افتحوا «مدرستي» من وضع عزيزو.</p>'}</div>
 <div class="card"><h3>✅ يتعرّف عليها باستقلالية (${got.length})</h3>${got.length?`<p>${got.map(it=>`<a class="lwpill" href="#lwp-item-${esc(it.id)}">${esc(LW.disp(it))}</a>`).join(' ')}</p>`:'<p class="muted">الإتقان بيحتاج أدلة من أكثر من جلسة وأكثر من يوم.</p>'}</div>
 ${rev.length?`<div class="card"><h3>🔁 بدها مراجعة (${rev.length})</h3><p>${rev.map(it=>`<a class="lwpill" href="#lwp-item-${esc(it.id)}">${esc(LW.disp(it))}</a>`).join(' ')}</p></div>`:''}
 <div class="card"><h3>➡️ المقترح الجاي</h3>${next.length?`<ul class="lwlist">${next.map(c=>`<li>${esc(LW.fname(LW.fid(c.iid,c.fac)))} — ${esc(LW.GAMES[c.game]?.t||(c.game==='learn'?'عرض تعليمي':'تتبّع'))}${c.review?' (مراجعة)':''}</li>`).join('')}</ul>`:'<p class="muted">ما في مقترح. شغّلوا مجالات من «المنهج».</p>'}</div>
 <div class="card"><h3>🎯 الأهداف الجديدة</h3>${(pr.goals||[]).map((g,i)=>`<div class="line"><span>${esc(g)}</span>${btn('امسح','lwpdel','goals|'+i,'small ghost confirm')}</div>`).join('')||'<p class="muted">مثلًا: يطابق 5 ألوان باستقلالية.</p>'}<div class="row"><input id="lwgoal" placeholder="هدف جديد" maxlength="120">${btn('ضيفوا','lwpadd','goals','small')}</div></div>
 <div class="card"><h3>💛 اهتماماته</h3><p>${(pr.interests||[]).map((g,i)=>`<span class="lwpill">${esc(g)} <button type="button" class="lwx" data-act="lwpdel" data-arg="interests|${i}" aria-label="امسح">×</button></span>`).join(' ')||'<span class="muted">سيارات؟ قطارات؟ فقاقيع؟</span>'}</p><div class="row"><input id="lwint" placeholder="اهتمام" maxlength="40">${btn('ضيفوا','lwpadd','interests','small')}</div></div>
 <div class="card"><h3>⭐ الأنشطة المفضّلة</h3><p class="muted">المنصة بتختارها أكثر لما تناسب الهدف.</p><div class="chips">${Object.entries(LW.GAMES).map(([k,g])=>`<button type="button" class="chip ${LW.set().favGames.includes(k)?'on':''}" data-act="lwfav" data-arg="${k}">${g.e} ${esc(g.t)}</button>`).join('')}</div></div>
 <div class="card"><h3>📝 ملاحظات الأهل</h3>${(pr.notes||[]).slice().reverse().slice(0,20).map((n,i)=>`<p><small>${esc(n.d)}</small> ${esc(n.t)}</p>`).join('')}<div class="row"><textarea id="lwnote" rows="2" placeholder="شو لاحظتوا اليوم؟" maxlength="600"></textarea>${btn('احفظوا','lwpnote','','small primary')}</div></div>
 <div class="card"><h3>💬 كيف بيتواصل</h3><p>${(st.assess.comm||[]).map(esc).join('، ')||'<span class="muted">من التقييم الأولي.</span>'}</p>${link('🖼️ لوحة التواصل','aac','small')}</div>`;
};
LW.itemView=function(id){
 const it=LW.item(id);if(!it)return empty('ما لقينا هالمهارة.',link('رجوع','lwp',''));
 const c=LW.st().items[id]||{},d=LW.dom(it.dom),facs=[...LW.facetsOf(it),...(it.extra||[])],tab=it.dom==='ar'||it.dom==='en'||it.dom==='num'?it.dom:it.dom==='col'||it.dom==='shp'?'cs':'oth';
 return `<a class="back" href="#lwp-${tab}">‹ رجوع</a><h1>${d.e} <span dir="auto">${esc(LW.disp(it))}</span> ${it.kind==='letter'?'· '+esc(it.name):it.kind==='number'?'· '+esc(it.name):''}</h1>
 <div class="card"><div class="lwmini">${LW.vis(it,{label:true})}</div><p>الحالة: ${LW.badge(LW.status(it))} ${c.paused?'· ⏸️ موقوفة مؤقتًا':''} ${LW.unlocked(it)?'':'· 🔒 لسا مش مفتوحة للطفل'}</p>
 <div class="lwscroll"><table class="lwtable"><tr><th>المرحلة</th><th>محاولات</th><th>لحاله</th><th>بمساعدة</th><th>ما في استجابة</th><th>آخر نافذة (لحاله)</th><th>آخر 10</th><th>الوضع</th></tr>${facs.map(f=>LW.facRow(it,f)).join('')}</table></div>
 <p class="lwkey"><i class="ci"></i> لحاله <i class="cv"></i> تلميح بصري <i class="cm"></i> نموذج <i class="ce"></i> مع بعض <i class="cn"></i> ما في استجابة</p>
 <small>الإتقان: ${LW.set().mastery.pct}٪ «لحاله» من آخر ${LW.set().mastery.min} محاولات، على ${LW.set().mastery.ses} جلسات و${LW.set().mastery.days} أيام على الأقل. الإجابة بعد مساعدة ما بتنحسب مستقلة.</small></div>
 <div class="card"><h3>🛠️ تحكّم الأهل</h3><div class="row">${btn(c.paused?'▶️ رجّعوها':'⏸️ وقّفوها مؤقتًا','lwipause',id,'small')}${LW.unlocked(it)?'':btn('🔓 افتحوها هسا','lwion',id,'small')}${btn('👀 جرّبوها معه هسا','lwitry',id,'small primary')}</div>
 <label class="q"><span>المرحلة (تغيير يدوي)</span><select data-lwstage="${esc(id)}"><option value="">تلقائي حسب الأداء</option>${LW.facetsOf(it).map(f=>`<option value="${f}" ${c.stage===f?'selected':''}>${LW.FACETS[f].st} — ${esc(LW.FACETS[f].t)}</option>`).join('')}</select></label>
 <div class="row">${btn('🔁 أعيدوا الدرس من مرحلة سابقة','lwiredo',id,'small ghost confirm')}${btn('📌 علّموها للمراجعة','lwirev',id,'small ghost')}</div>
 <small>تغيير المرحلة يدويًا ما بيمسح المحاولات السابقة. «أعيدوا الدرس» بيرجّعها للمرحلة اللي قبل الحالية وبيحافظ على السجل.</small></div>`;
};
/* ---------- التقارير ---------- */
LW.reportView=function(){
 const p=UI.lwper||7,r=LW.report(p),rows=Object.entries(r.per).filter(([,v])=>v[0]).sort((a,b)=>b[1][0]-a[1][0]),G=r.games;
 return `<div class="chips">${[[1,'اليوم'],[7,'أسبوعي'],[30,'شهري']].map(([d,t])=>`<button type="button" class="chip ${p===d?'on':''}" data-act="lwper" data-arg="${d}">${t}</button>`).join('')}</div>
 <div id="lwrep">${LW.reportHtml(r,p)}</div><div class="row">${btn('⬇️ نزّلوا التقرير','lwrepdl','','small')}${btn('🖨️ طباعة','print','','small ghost')}</div>`;
};
LW.reportHtml=function(r,p){
 const rows=Object.entries(r.per).filter(([,v])=>v[0]).sort((a,b)=>b[1][0]-a[1][0]),G=r.games,min=Object.entries(LW.st().days).filter(([d])=>d>=r.from&&d<=r.to).reduce((a,[,v])=>a+(v._min||0),0),brk=Object.entries(LW.st().days).filter(([d])=>d>=r.from&&d<=r.to).reduce((a,[,v])=>a+(v._brk||0),0);
 return `<div class="card"><h3>📅 ${p===1?'تقرير اليوم':p===7?'تقرير أسبوعي':'تقرير شهري'} <small>${r.from} ← ${r.to}</small></h3>
 <div class="lwkpis"><div><b>${r.actDays}</b><small>أيام فيها نشاط</small></div><div><b>${r.sessions}</b><small>أنشطة (جلسات)</small></div><div><b>${r.n}</b><small>محاولات مسجّلة</small></div><div><b>${r.ind}</b><small>إجابات مستقلة</small></div><div><b>${r.help}</b><small>احتاجت تلميح أو نموذج</small></div><div><b>${r.nr}</b><small>ما في استجابة (مش فشل)</small></div><div><b>${Math.round(min/60)}</b><small>دقيقة تقريبًا</small></div><div><b>${brk}</b><small>استراحات</small></div></div>
 <small>ما في «نسبة نجاح عامة». كل مهارة إلها نتيجتها لحالها تحت.</small></div>
 ${Object.keys(G).length?`<div class="card"><h3>🎮 الأنشطة اللي تمت <small>(عدد المحاولات بكل لعبة)</small></h3><p>${Object.entries(G).sort((a,b)=>b[1]-a[1]).map(([g,n])=>`${LW.GAMES[g]?.e||'📚'} ${esc(LW.GAMES[g]?.t||(g==='learn'?'عرض تعليمي':g==='trace'?'تتبّع':g))}: ${n}`).join(' · ')}</p></div>`:''}
 <div class="card"><h3>📊 كل مهارة لحالها</h3>${rows.length?`<div class="lwscroll"><table class="lwtable"><tr><th>المهارة</th><th>محاولات</th><th>مستقلة</th><th>بمساعدة</th><th>نسبة المستقلة</th><th>ما في استجابة</th></tr>${rows.map(([fid,v])=>{const sc=v[1]+v[2]+v[3]+v[4];return `<tr><td>${esc(LW.fname(fid))}</td><td>${v[0]}</td><td>${v[1]}</td><td>${v[2]+v[3]+v[4]}</td><td>${sc?Math.round(v[1]/sc*100)+'٪ <small>من '+sc+'</small>':'—'}</td><td>${v[5]}</td></tr>`;}).join('')}</table></div>`:'<p class="muted">ما في محاولات بهالفترة.</p>'}</div>
 <div class="card"><h3>🌟 مهارات جديدة اتقنها</h3>${r.newM.length?`<ul>${r.newM.map(f=>`<li>${esc(LW.fname(f))}</li>`).join('')}</ul>`:'<p class="muted">لسا. الإتقان بده أدلة من أكثر من يوم.</p>'}</div>
 <div class="card"><h3>🔁 بحاجة لمراجعة</h3>${r.review.length?`<p>${r.review.map(id=>esc(LW.disp(LW.item(id)))).join('، ')}</p>`:'<p class="muted">ولا إشي.</p>'}</div>
 <div class="card"><h3>🌍 التعميم (أشكال جديدة، مشاهد، كلمات، كميات)</h3>${r.gen.length?`<ul>${r.gen.map(([fid,v])=>{const sc=v[1]+v[2]+v[3]+v[4];return `<li>${esc(LW.fname(fid))}: ${v[1]} مستقلة من ${sc}</li>`;}).join('')}</ul>`:'<p class="muted">لسا ما وصل لمرحلة التعميم.</p>'}</div>
 <div class="card suggest"><h3>➡️ اقتراح للنشاط الجاي</h3><p>${r.next?esc(LW.fname(LW.fid(r.next.iid,r.next.fac)))+' — '+esc(LW.GAMES[r.next.game]?.t||'عرض تعليمي'):'ما في اقتراح.'}</p><small>واربطوها بموقف يومي: مثلًا لون الكاسة وقت الأكل، أو عد الدرجات.</small></div>`;
};
/* ---------- المنهج ---------- */
LW.currView=function(){
 const s=LW.set(),ch=(id,on,arg,t)=>`<button type="button" class="chip ${on?'on':''}" data-act="${id}" data-arg="${esc(arg)}">${t}</button>`;
 return `<div class="card"><h3>📚 المجالات</h3><p class="muted">المجال المطفي ما بيظهر للطفل. «كم جديد سوا» = كم عنصر جديد بيتعلمه بنفس الوقت.</p>
 ${LW.DOMAINS.map(d=>`<div class="line"><label class="check"><input type="checkbox" data-lwdom="${d.id}" ${s.dom[d.id]?'checked':''}> ${d.e} ${esc(d.t)}</label><select data-lwmaxnew="${d.id}" aria-label="كم جديد سوا">${[1,2,3,4].map(n=>`<option ${LW.maxNew(d)==n?'selected':''}>${n}</option>`).join('')}</select></div>`).join('')}</div>
 ${['ar','en','num','col','shp'].map(dm=>{const tg=s.targets[dm]||[];return `<details class="card"><summary>🎯 اختيار ${esc(LW.dom(dm).t)} المستهدفة ${tg.length?`(${tg.length})`:'(تلقائي بالترتيب)'}</summary><p class="muted">إذا اخترتوا، بيتعلّم هدول بس وبالترتيب اللي اخترتوه. بدون اختيار: المنصة بتبلّش بـ ${esc((LW.dom(dm).start||[]).map(id=>LW.disp(LW.item(id))).join('، '))}.</p><div class="chips">${LW.items(dm).map(it=>ch('lwtg',tg.includes(it.id),dm+'|'+it.id,`<span dir="auto">${it.kind==='color'?esc(it.name):esc(LW.disp(it))}</span>${tg.includes(it.id)?' '+(tg.indexOf(it.id)+1):''}`)).join('')}</div>${tg.length?btn('رجّعوا للتلقائي','lwtgclear',dm,'small ghost'):''}</details>`;}).join('')}
 <div class="card"><h3>⏱️ الجلسة والصعوبة</h3>
 <label class="q"><span>جولات بكل نشاط</span><select data-lwset="rounds">${[3,4,5,6,8].map(n=>`<option ${s.rounds==n?'selected':''}>${n}</option>`).join('')}</select></label>
 <label class="q"><span>مدة النشاط المقترحة قبل ما نعرض استراحة (دقايق)</span><select data-lwset="sessionMin">${[3,4,6,8,10,15].map(n=>`<option ${s.sessionMin==n?'selected':''}>${n}</option>`).join('')}</select></label>
 <label class="q"><span>كم ثانية نستنى قبل التلميح</span><select data-lwset="waitSec">${[3,4,5,6,8,10,12].map(n=>`<option ${s.waitSec==n?'selected':''}>${n}</option>`).join('')}</select></label>
 <label class="q"><span>أكثر عدد خيارات</span><select data-lwset="maxOpt">${[2,3,4,5,6].map(n=>`<option ${s.maxOpt==n?'selected':''}>${n}</option>`).join('')}</select></label>
 <label class="q"><span>عرض الأرقام</span><select data-lwset="numerals">${[['west','1 2 3'],['hindi','١ ٢ ٣'],['both','الاثنين']].map(([v,t])=>`<option value="${v}" ${s.numerals===v?'selected':''}>${t}</option>`).join('')}</select></label>
 <label class="check"><input type="checkbox" data-lwchk="mixLang" ${s.mixLang?'checked':''}> اسمحوا بخلط العربية والإنجليزية (حرف من اللغة التانية كمشتت بمرحلة التعميم بس)</label></div>
 <div class="card"><h3>✅ معيار الإتقان</h3><p class="muted">جلسة وحدة مش كفاية. الإجابات بعد مساعدة ما بتنحسب.</p>
 <label class="q"><span>نسبة «لحاله»</span><select data-lwm="pct">${[70,75,80,85,90,100].map(n=>`<option ${s.mastery.pct==n?'selected':''}>${n}</option>`).join('')}</select></label>
 <label class="q"><span>من آخر كم محاولة</span><select data-lwm="min">${[5,6,8,10,12,15].map(n=>`<option ${s.mastery.min==n?'selected':''}>${n}</option>`).join('')}</select></label>
 <label class="q"><span>على الأقل كم جلسة</span><select data-lwm="ses">${[2,3,4,5].map(n=>`<option ${s.mastery.ses==n?'selected':''}>${n}</option>`).join('')}</select></label>
 <label class="q"><span>على الأقل كم يوم</span><select data-lwm="days">${[2,3,4,5].map(n=>`<option ${s.mastery.days==n?'selected':''}>${n}</option>`).join('')}</select></label></div>
 <div class="card"><h3>🗓️ خطوات «رحلتي اليوم»</h3><p class="muted">بتنعرض بالترتيب. مش إلزامية.</p>${LW.journey().steps.map((x,i)=>`<div class="line"><span>${LW.STEPS[x.k].e} ${esc(LW.STEPS[x.k].t)}</span><span>${i?btn('⬆️','lwstepmv',i+'|-1','small ghost'):''}${btn('امسح','lwstepdel',i,'small ghost')}</span></div>`).join('')}<div class="chips">${Object.entries(LW.STEPS).map(([k,v])=>btn(`➕ ${v.e} ${esc(v.t)}`,'lwstepadd',k,'small ghost')).join('')}</div>${btn('رجّعوا الافتراضي','lwstepreset','','small ghost')}</div>
 <div class="card"><h3>⭐ مهارة جديدة من عندكم</h3><p class="muted">مثلًا: صورة تيتا، الكاسة تبعته… بتنتعلّم بنفس المراحل: تعرّف، مطابقة، تمييز، اسم. الصورة من صور العيلة الموجودة بس (ما في رفع جديد).</p>
 <div class="row"><input id="lwmyn" placeholder="الاسم" maxlength="24"><input id="lwmys" placeholder="شو نحكي (اختياري)" maxlength="40"></div>
 <div class="chips">${['⭐','🚗','🐱','🧃','🍪','🎈','🚂','🦆','🌙','🏠','👵','👴'].map(e=>`<button type="button" class="chip ${UI.lwmye===e?'on':''}" data-act="lwmye" data-arg="${e}">${e}</button>`).join('')}</div>
 ${photos().length?`<div class="photopick">${photos().map((u,i)=>`<button type="button" class="${UI.lwmyp===i?'on':''}" data-act="lwmyp" data-arg="${i}" aria-label="صورة ${i+1}"><img src="${esc(u)}" alt=""></button>`).join('')}</div>`:''}
 ${btn('ضيفوا المهارة','lwmyadd','','primary')}
 ${LW.st().custom.map(c=>`<div class="line"><span>${c.photo!=null?'🖼️':esc(c.e||'⭐')} ${esc(c.name)}</span>${btn('امسح','lwmydel',c.id,'small ghost confirm')}</div>`).join('')}</div>
 <div class="card"><h3>⏸️ الموقوف مؤقتًا</h3>${LW.items().filter(it=>LW.st().items[it.id]?.paused).map(it=>`<div class="line"><span>${esc(LW.fname(LW.fid(it.id,LW.facetsOf(it)[0])))}</span>${btn('▶️ رجّعوها','lwipause',it.id,'small')}</div>`).join('')||'<p class="muted">ولا إشي.</p>'}</div>`;
};
/* ---------- العرض والخصوصية ---------- */
LW.setView=function(){
 const s=LW.set(),c=S.core.settings.aiConsent||{};
 return `<div class="card"><h3>👁️ شاشة الطفل</h3>
 <label class="q"><span>الحركة والمؤثرات</span><select data-lwset="motion"><option value="calm" ${s.motion==='calm'?'selected':''}>هادية</option><option value="off" ${s.motion==='off'?'selected':''}>بدون حركة</option></select></label>
 <label class="q"><span>حجم الصور والأزرار</span><select data-lwset="scale">${[[1,'عادي'],[1.15,'كبير'],[1.3,'كبير كثير']].map(([v,t])=>`<option value="${v}" ${s.scale==v?'selected':''}>${t}</option>`).join('')}</select></label>
 <label class="check"><input type="checkbox" data-lwchk="contrast" ${s.contrast?'checked':''}> تباين أعلى (خلفيات سادة وحدود أوضح)</label>
 <label class="check"><input type="checkbox" data-lwchk="colorLabels" ${s.colorLabels?'checked':''}> اسم اللون مكتوب تحته (اللون مش لحاله)</label>
 <label class="check"><input type="checkbox" data-lwchk="stars" ${s.stars?'checked':''}> نجمة بلوحة الجوائز بعد كل نشاط</label>
 <p class="muted">الصوت: زر 🔊 فوق، أو من ${link('الإعدادات والصوت','prefs','small ghost')}. ما في وميض ولا أصوات مفاجئة، والخطأ ما إله صوت مزعج ولا لون أحمر.</p></div>
 <div class="card"><h3>🔒 وين بتروح بيانات التعلّم؟</h3><ul>
 <li><b>نتائج الألعاب والتقدّم بتنحسب على هالجهاز.</b> بتنحفظ ${Store.mode==='cloud'?'بمساحتكم الخاصة على حساب Claude (مش مشتركة مع العيلة)':'بمتصفح هالجهاز بس'}.</li>
 <li>ولا بيانات تعلّم بتنبعت لأي ذكاء اصطناعي، وما بتنستعمل لتدريب نماذج.</li>
 <li>ما في تحليلات ولا إعلانات ولا روابط خارجية بشاشة الطفل.</li>
 <li>الصور والتسجيلات ما بتنرفع تلقائيًا. مهارات الأهل بتستعمل صور العيلة الموجودة بس.</li>
 <li>لوحة الأهل ما بتنفتح من وضع عزيزو (بدها ضغطة مطوّلة على زر الأهل).</li></ul></div>
 <div class="card" id="aiconsent"><h3>🤖 المساعد الذكي (Claude): موافقة واضحة</h3><p class="muted">${AI.sample?'المساعد متاح بهالنسخة.':'بهالنسخة المساعد بيرد من محتوى المنصة على جهازكم، وما بيبعت إشي.'} كل خيار مطفي إلا إذا شغّلتوه:</p>
 <label class="check"><input type="checkbox" data-lwai="chat" ${c.chat?'checked':''}> المحادثة: نبعت رسالتكم + ملخص من الملف (بدون الاسم المسجّل) لخدمة Claude</label>
 <label class="check"><input type="checkbox" data-lwai="health" ${c.health?'checked':''}> ضمّنوا التنبيهات الصحية بالملخص (مثل نقص G6PD)</label>
 <label class="check"><input type="checkbox" data-lwai="report" ${c.report?'checked':''}> قراءة تقرير مختص ترفعوه (الملف كله بيروح لـ Claude)</label>
 <label class="check"><input type="checkbox" data-lwai="summary" ${c.summary?'checked':''}> ملخص التقرير الشهري (نص التقرير بدون الاسم بيروح لـ Claude)</label>
 <small>${c.date?'آخر تعديل للموافقة: '+esc(c.date)+'. ':''}بدون موافقة: المساعد بيرد من محتوى المنصة على الجهاز.</small></div>
 <div class="card"><h3>💾 بيانات التعلّم</h3><p>${Object.keys(LW.st().f).length} مهارة فيها محاولات · ${Object.keys(LW.st().days).length} يوم مسجّل.</p><div class="row">${btn('⬇️ صدّروا بيانات التعلّم','lwexport','','small')}${link('النسخة الاحتياطية الكاملة','data','small ghost')}</div>
 <p>${UI.lwwipe?btn('آه، امسحوا بيانات التعلّم نهائيًا','lwwipe','yes','danger small')+btn('تراجع','lwwipe','no','ghost small'):btn('🗑️ امسحوا بيانات التعلّم بس','lwwipe','ask','danger ghost small')}</p><small>المسح ما بيلمس سجل المتابعة ولا الصور ولا لوحة التواصل. نزّلوا نسخة قبل.</small></div>`;
};
/* ---------- التقييم الأولي ---------- */
V.lwa=()=>{
 const a=LW.st().assess;
 return `<a class="back" href="#lwp">‹ لوحة التعلّم</a><h1>📋 التقييم الأولي</h1><div class="card"><p>هاد مش امتحان ولا تشخيص ولا قياس ذكاء. جاوبوا من اللي لاحظتوه بالبيت، وتجاوزوا أي سؤال. إذا ما استجاب بالتجربة، هاد ما بيعني إنه ما بيقدر: ممكن مش مهتم هسا، أو تعبان، أو الطريقة مش مناسبة.</p></div>
 ${LW.PROBES.map(p=>`<div class="card"><p><b>${esc(p.t)}</b></p>${p.multi?`<div class="chips">${p.multi.map(m=>`<button type="button" class="chip ${(a.comm||[]).includes(m)?'on':''}" data-act="lwacomm" data-arg="${esc(m)}">${esc(m)}</button>`).join('')}</div>`:`<div class="chips">${LW.PROBE_ANS.map(([k,t])=>`<button type="button" class="chip ${a.answers[p.id]===k?'on':''}" data-act="lwaans" data-arg="${p.id}|${k}">${t}</button>`).join('')}</div>${p.try?btn('👀 جرّبوا معه (3 جولات، مش محسوبة عليه)','lwatry',p.try,'small ghost'):''}`}</div>`).join('')}
 ${btn('✅ خلصنا — جهّزوا نقطة البداية','lwadone','','primary big')}<small>بعد التقييم بتقدروا تغيّروا كل إشي من «المنهج». المنصة ما بتنقل لمحتوى أصعب إلا بأدلة كافية.</small>`;
};
/* ---------- أفعال الأهل ---------- */
Object.assign(H,Object.fromEntries(Object.entries({
 lwper(d){UI.lwper=+d;rerender();},
 lwrepdl(){const p=UI.lwper||7,r=LW.report(p);saveFile(`azizo-learning-${p===1?'day':p===7?'week':'month'}-${dkey()}.html`,`<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>تقرير التعلّم</title><style>body{font-family:Tahoma,sans-serif;max-width:760px;margin:auto;padding:16px;color:#23324d}.card{border:1px solid #d9e6f6;border-radius:12px;padding:10px 14px;margin:10px 0}table{border-collapse:collapse;width:100%}td,th{border:1px solid #d9e6f6;padding:4px 6px;text-align:start}.lwkpis{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.lwkpis div{display:flex;flex-direction:column}small{color:#566684}</style><body><h1>تقرير التعلّم المنزلي</h1>${LW.reportHtml(r,p)}<p><small>تقرير منزلي للمتابعة، مش تقييم طبي ولا تشخيص.</small></p></body></html>`);},
 lwfav(g){const s=LW.set();s.favGames=s.favGames.includes(g)?s.favGames.filter(x=>x!==g):[...s.favGames,g];LW.save();rerender();},
 lwpadd(k){const el=$(k==='goals'?'#lwgoal':'#lwint'),v=el?.value.trim();if(!v)return;(LW.st().profile[k]??=[]).push(v.slice(0,120));LW.save();rerender();},
 lwpdel(a){const [k,i]=a.split('|');LW.st().profile[k].splice(+i,1);LW.save();rerender();},
 lwpnote(){const v=$('#lwnote')?.value.trim();if(!v)return;LW.st().profile.notes.push({d:dkey(),t:v.slice(0,600)});checkSafety(v).forEach(h=>addAlert(h.id,'ملاحظات التعلّم'));LW.save();sfx('save');rerender();},
 lwipause(id){const c=LW.itemSet(id);c.paused=!c.paused;LW.save();rerender();},
 lwion(id){LW.itemSet(id).on=true;LW.save();toast('انفتحت للطفل.');rerender();},
 lwitry(id){const it=LW.item(id);LW.start(id,LW.due(it)[0]||LW.current(it)||LW.facetsOf(it)[0]);},
 lwiredo(id){const it=LW.item(id),L=LW.facetsOf(it),cur=LW.current(it),i=Math.max(0,(cur?L.indexOf(cur):L.length)-1),c=LW.itemSet(id);
  L.slice(i).forEach(f=>{const r=LW.peek(LW.fid(id,f));if(r){delete r.mastered;delete r.rev;delete r.need;}});c.stage=L[i];LW.save();toast('رجعت لمرحلة: '+LW.FACETS[L[i]].t);rerender();},
 lwirev(id){const it=LW.item(id);LW.facetsOf(it).forEach(f=>{const r=LW.peek(LW.fid(id,f));if(r?.mastered)r.need=true;});LW.save();toast('انعلّمت للمراجعة.');rerender();},
 lwdom(a){const [d,v]=a.split('|');LW.set().dom[d]=v==='1';LW.save();rerender();},
 lwtg(a){const [d,id]=a.split('|'),s=LW.set(),l=s.targets[d]||[];s.targets[d]=l.includes(id)?l.filter(x=>x!==id):[...l,id];LW.save();rerender();},
 lwtgclear(d){delete LW.set().targets[d];LW.save();rerender();},
 lwstepadd(k){LW.journey().steps.push({k});LW.save();rerender();},lwstepdel(i){const j=LW.journey();j.steps.splice(+i,1);j.done=[];j.skip=[];LW.save();rerender();},
 lwstepreset(){LW.st().journey={};LW.journey();LW.save();rerender();},
 lwmye(e){UI.lwmye=e;UI.lwmyp=null;rerender();},lwmyp(i){UI.lwmyp=+i;rerender();},
 lwmyadd(){const n=$('#lwmyn')?.value.trim();if(!n)return toast('اكتبوا الاسم.');const st=LW.st();if(st.custom.length>=60)return toast('الحد 60.');
  st.custom.push({id:'my.'+uid().replace(/\W/g,''),name:n.slice(0,24),say:($('#lwmys')?.value.trim()||n).slice(0,40),...(UI.lwmyp!=null?{photo:UI.lwmyp}:{e:UI.lwmye||'⭐'})});UI.lwmyp=null;LW.save();sfx('save');toast('انضافت.');rerender();},
 lwmydel(id){const st=LW.st();st.custom=st.custom.filter(c=>c.id!==id);LW.save();rerender();},
 lwexport(){saveFile(`azizo-learning-data-${dkey()}.json`,JSON.stringify({kind:'azizo-learning',exported:new Date().toISOString(),learn:LW.st()}));},
 lwwipe(a){if(a==='ask'){UI.lwwipe=true;return rerender();}UI.lwwipe=false;if(a==='yes'){LW.stop();S.learn=lwNorm();LW.save();toast('انمسحت بيانات التعلّم.');}rerender();},
 lwaans(a){const [id,k]=a.split('|');LW.st().assess.answers[id]=k;LW.save();rerender();},
 lwacomm(m){const a=LW.st().assess;a.comm=(a.comm||[]).includes(m)?a.comm.filter(x=>x!==m):[...(a.comm||[]),m];LW.save();rerender();},
 lwatry(fid){const [iid,fac]=fid.split(':');LW.start(iid,fac,null,true);},
 lwadone(){LW.applyAssess();sfx('save');toast('تجهّزت نقطة البداية. كل إشي بيتعدّل من «المنهج».');go('lwp');}
}).map(([k,f])=>[k,LW.safe(f)])));
/* التقييم بيحدد نقطة البداية بس. «بيعملها» بتتخطى العرض الأولي للعناصر الأولى، وما بتعطي إتقان */
LW.applyAssess=function(){
 const st=LW.st(),a=st.assess.answers,s=st.settings;st.assess.done=true;st.assess.date=dkey();
 const skipIntro=(dom)=>(LW.dom(dom).start||[]).forEach(id=>{const c=LW.itemSet(id);if(!c.stage)c.stage='match';});
 if(a.colors==='yes')skipIntro('col');if(a.shapes==='yes')skipIntro('shp');if(a.letters==='yes')skipIntro('ar');if(a.numbers==='yes')skipIntro('num');
 if(a.attn==='not'||a.attn==='help'){s.rounds=Math.min(s.rounds,3);s.sessionMin=Math.min(s.sessionMin,4);}
 if(a.two==='not'||a.two==='help')s.maxOpt=Math.min(s.maxOpt,3);
 if(a.touch==='not')s.dom.pre=false;
 LW.save();
};
document.addEventListener('change',e=>{const t=e.target,s=LW.st().settings;let hit=true;
 if(t.dataset.lwset){const k=t.dataset.lwset;s[k]=['motion','numerals'].includes(k)?t.value:+t.value;}
 else if(t.dataset.lwchk)s[t.dataset.lwchk]=t.checked;
 else if(t.dataset.lwm)s.mastery[t.dataset.lwm]=+t.value;
 else if(t.dataset.lwdom)s.dom[t.dataset.lwdom]=t.checked;
 else if(t.dataset.lwmaxnew)s.maxNew[t.dataset.lwmaxnew]=+t.value;
 else if(t.dataset.lwstage!=null){const c=LW.itemSet(t.dataset.lwstage);if(t.value)c.stage=t.value;else delete c.stage;}
 else if(t.dataset.lwai){const c=(S.core.settings.aiConsent??={});c[t.dataset.lwai]=t.checked;c.date=dkey();saveCore();hit=false;}
 else hit=false;
 if(hit){LW.save();LW.applyLook();}
});
