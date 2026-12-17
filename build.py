#!/usr/bin/env python3
"""يبني dist/index.html من الموقع الأصلي (src/base.html) + وحدات المنهج (src/learn).
كل تعديل على الكود القديم صغير ومحدد هون، وكل تعديل لازم يلاقي مكانه مرة وحدة بالضبط، وإلا البناء بيوقف.
الاستعمال:  python3 build.py [base.html] [out.html]"""
import sys, pathlib, re
ROOT = pathlib.Path(__file__).parent
base = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'src/base.html'
out = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / 'dist/index.html'
s = base.read_text(encoding='utf-8')

PATCHES = [
 # البيانات: حالة التعلّم جزء من الحالة، بتنحفظ وبتنسخ احتياطيًا وبتنستعاد
 ("report:normReport(o?.report)});", "report:normReport(o?.report),learn:o?.learn?lwNorm(o.learn):undefined});"),
 ("report:docs.report||fam.report});", "report:docs.report||fam.report,learn:docs.learn});"),
 ("if(keys.includes('core'))S.core.stamp=Date.now();", "if(keys.includes('core'))S.core.stamp=Date.now();if(keys.includes('learn')&&S.learn)S.learn.stamp=Date.now();"),
 ("docOf(k){if(k==='core')return plain(S.core);", "docOf(k){if(k==='core')return plain(S.core);if(k==='learn')return plain(LW.st());"),
 ("else if(k==='chat'){if(arr(d?.items).length>S.chat.length)", "else if(k==='learn'){if((d?.stamp||0)>(S.learn?.stamp||0)){S.learn=lwNorm(d);keys.push(k);}}\n   else if(k==='chat'){if(arr(d?.items).length>S.chat.length)"),
 (" S.core.consent??=dkey();S.core.intakeDone=true;S.core.schedule=null;\n Store.save('core','chat',...months);",
  " if(n.learn&&(mode==='replace'||!Object.keys(LW.st().f).length))S.learn=lwNorm(n.learn);\n S.core.consent??=dkey();S.core.intakeDone=true;S.core.schedule=null;\n Store.save('core','chat','learn',...months);"),
 # الخصوصية: ولا إرسال للمساعد الذكي بدون موافقة محددة
 ("  if(AI.sample){\n  AI.ctl=new AbortController();", "  if(AI.sample&&LW.aiOk('chat')){\n  AI.ctl=new AbortController();"),
 (" if(AI.sample){\n  AI.ctl=new AbortController();", " if(AI.sample&&LW.aiOk('chat')){\n  AI.ctl=new AbortController();"),
 ("<p class=\"note\">${AI.sample?'🌐", "<p class=\"note\">${AI.sample&&!LW.aiOk('chat')?'🔒 المساعد الذكي متاح، بس ما في موافقة منكم على إرسال أي بيانات، فالرد هون من محتوى المنصة على جهازكم. <a href=\"#lwp-set\">الموافقة من لوحة التعلّم</a>.':AI.sample?'🌐"),
 ("if(!AI.sample){toast('قراءة التقارير مش متاحة بهالنسخة.');return;}", "if(!AI.sample){toast('قراءة التقارير مش متاحة بهالنسخة.');return;}if(!LW.aiOk('report')){toast('قراءة التقارير بترسل الملف لـ Claude، وبدها موافقتكم من «لوحة التعلّم ← العرض والخصوصية».');return;}"),
 ("if(!AI.sample){toast('المساعد مش متاح.');return;}", "if(!AI.sample){toast('المساعد مش متاح.');return;}if(!LW.aiOk('summary')){toast('الملخص بيرسل نص التقرير لـ Claude، وبده موافقتكم من «لوحة التعلّم ← العرض والخصوصية».');return;}"),
 ("(S.report.health||[]).forEach(h=>rep.push(", "LW.aiOk('health')&&(S.report.health||[]).forEach(h=>rep.push("),
 ("filter(q=>!['name','birth'].includes(q.id)&&", "filter(q=>!['name','birth'].includes(q.id)&&(LW.aiOk('health')||!/^f_/.test(q.id))&&"),
 # لوحة التواصل: بطاقات جديدة وكلمات قابلة للتخصيص
 ("CARD('help','🆘','ساعدني','core'),", "CARD('help','🆘','ساعدني','core'),CARD('yes','👍','نعم','core','آه، نعم'),CARD('nowant','🙅‍♂️','ما بدّي','core','لا، ما بدّي'),CARD('finished','🏁','انتهيت','core','أنا انتهيت'),"),
 ("CARD('hug','🤗','حضن','need','بدّي حضن'),", "CARD('hug','🤗','حضن','need','بدّي حضن'),CARD('hungry','😋','جوعان','need','أنا جوعان'),CARD('thirsty','🥵','عطشان','need','أنا عطشان'),"),
 ("CARD('loud','🙉','صوت عالي','feel','الصوت عالي'),", "CARD('loud','🙉','صوت عالي','feel','الصوت عالي'),CARD('upset','😣','متضايق','feel','أنا متضايق'),"),
 ("return [...AAC_BASE,...a.custom,...old].filter(c=>all||!a.hidden.includes(c.id));}", "return [...AAC_BASE,...a.custom,...old].map(c=>a.rename?.[c.id]?{...c,...a.rename[c.id]}:c).filter(c=>all||!a.hidden.includes(c.id));}"),
 # الواجهة: مدخل «مدرستي» للطفل، ولوحة التعلّم للأهل
 ("aria-label=\"ألعابي\"><a class=\"t-play\" href=\"#play\">", "aria-label=\"ألعابي\"><a class=\"t-learn\" href=\"#learn\"><span>🏫</span>مدرستي</a><a class=\"t-play\" href=\"#play\">"),
 ("<h2 class=\"sec\">للأهل</h2><div class=\"tiles\">${[['journey','🗺️','الرحلة'],", "<h2 class=\"sec\">للأهل</h2><div class=\"tiles\">${[['lwp','📊','لوحة التعلّم'],['day','🗓️','رحلتي اليوم'],['journey','🗺️','الرحلة'],"),
 ("V.more=()=>`<h1>المزيد</h1>${[['للأهل',[['journey','🗺️','الرحلة'],", "V.more=()=>`<h1>المزيد</h1>${[['للأهل',[['lwp','📊','لوحة التعلّم'],['lwa','📋','التقييم الأولي'],['journey','🗺️','الرحلة'],"),
 ("['لعزيزو',[['aac','🖼️','بدّي'],", "['لعزيزو',[['learn','🏫','مدرستي'],['day','🗓️','رحلتي اليوم'],['aac','🖼️','بدّي'],"),
 ("function stopIfLeft(view){", "function stopIfLeft(view){LW.leave(view);"),
 (" helloCheck(view);\n muteIcon();", " helloCheck(view);\n muteIcon();\n try{LW.afterRender(view,arg,kid);}catch(e){}"),
]
for old, new in PATCHES:
    n = s.count(old)
    if n == 0 and old.startswith('  if(AI.sample){'):
        continue  # بديل للسطر اللي بعده (اختلاف مسافات بين النسخ)
    if n == 0 and old.startswith(' if(AI.sample){'):
        if "if(AI.sample&&LW.aiOk('chat'))" in s: continue
    if n != 1:
        sys.exit(f'PATCH FAILED ({n} matches): {old[:80]!r}')
    s = s.replace(old, new)

learn = ROOT / 'src/learn'
js = '\n'.join(f'/* ---- {p.name} ---- */\n' + p.read_text(encoding='utf-8') for p in sorted(learn.glob('*.js')))
css = (learn / 'learn.css').read_text(encoding='utf-8')
if '</script>' in js: sys.exit('module contains </script>')
boot = "render();Store.init().then(()=>{render();loadVoice();});initDesign();initCaps();"
if s.count(boot) != 1: sys.exit('bootstrap line not found')
s = s.replace(boot, '/* ===== AZIZO SMART LEARNING ENGINE ===== */\n' + js + '\n' + boot)
s = s.replace('</style></head>', css + '</style></head>', 1)
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(s, encoding='utf-8')
print('built', out, len(s.encode()) // 1024, 'KB')
