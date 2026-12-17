/* ================= ربط المنهج بالمنصة الموجودة (بدون ما نكسر إشي) ================= */
KID_VIEWS.push('learn','lesson','brk','day');
Object.assign(TABS,{learn:'play',lesson:'play',brk:'play',day:'home',lwp:'home',lwa:'home'});
['lwpick','lwsel','lwbin','lwcnt','lwfeed','lwflip','lwisay','lwsay','lwinext','lwstep'].forEach(a=>NOSAY.add(a));
/* موافقة الأهل على أي إرسال للمساعد الذكي: كل نوع لحاله، والافتراضي مطفي */
LW.aiOk=k=>!!S.core.settings.aiConsent?.[k];
LW.applyLook=function(){const s=LW.set(),b=document.body;b.classList.toggle('lw-still',LW.still());b.classList.toggle('lw-contrast',!!s.contrast);b.style.setProperty('--lws',s.scale||1);};
LW.leave=function(view){if(view==='lesson')return;clearTimeout(LW.T);if(!['brk','aac'].includes(view)&&LW.R)LW.stop();};
LW.afterRender=function(view,arg,kid){
 LW.applyLook();
 if(view==='lesson'&&LW.R&&!LW.R.done){if(LW.kicked!==LW.R){LW.kicked=LW.R;LW.kick();}if(LW.R.trial?.type==='trace'&&!LW.R.brkAsk)requestAnimationFrame(LW.mountTrace);}
 if(view==='brk')speak(LW.SAYS.brk);
 /* وصول دائم للتواصل والاستراحة بوضع عزيزو */
 if(kid&&!['lesson','learn','brk','day','welcome'].includes(view)){const back=LW.R&&!LW.R.done?`<a href="#lesson" class="lwdk"><span>▶️</span><b>نشاطي</b></a>`:'';
  $('#app').insertAdjacentHTML('beforeend',`<nav class="lwdock" aria-label="وصول سريع">${view==='aac'?'':'<a href="#aac" class="lwdk"><span>🖼️</span><b>بدّي</b></a>'}<a href="#brk" class="lwdk"><span>⛱️</span><b>استراحة</b></a>${back}<a href="#learn" class="lwdk"><span>🏫</span><b>مدرستي</b></a></nav>`);}
};
/* تخصيص كلمات بطاقات التواصل */
LW.aacRename=function(){const a=aacState(),all=aacCards(true);
 return `<div class="card"><h3>✏️ غيّروا كلمة أي بطاقة</h3><p class="muted">مثلًا «بدّي» ← «بدي» أو كلمة بتستعملوها بالبيت.</p><label class="q"><span>البطاقة</span><select id="lwaacid">${all.map(c=>`<option value="${esc(c.id)}">${esc(c.e||'🖼️')} ${esc(c.n)}</option>`).join('')}</select></label>
 <div class="row"><input id="lwaacn" placeholder="الكلمة المكتوبة" maxlength="20"><input id="lwaacs" placeholder="شو تحكي (اختياري)" maxlength="40"></div><div class="row">${btn('احفظوا','lwaacren','','small primary')}${Object.keys(a.rename||{}).length?btn('رجّعوا كل الكلمات الأصلية','lwaacreset','','small ghost'):''}</div></div>`;};
const lwAacSet=V.aacset;V.aacset=()=>lwAacSet()+LW.aacRename();
Object.assign(H,{
 lwaacren(){const id=$('#lwaacid')?.value,n=$('#lwaacn')?.value.trim();if(!id||!n)return toast('اكتبوا الكلمة.');const a=aacState();(a.rename??={})[id]={n:n.slice(0,20),say:($('#lwaacs')?.value.trim()||n).slice(0,40)};saveCore();sfx('save');toast('انحفظت.');rerender();},
 lwaacreset(){delete aacState().rename;saveCore();rerender();}
});
addEventListener('pagehide',()=>{if(LW.R&&!LW.R.done)LW.stop();});
