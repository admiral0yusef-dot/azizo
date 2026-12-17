/* ================= AZIZO SMART LEARNING ENGINE — قاعدة المهارات التعليمية =================
   هاد الملف بيانات بس. كل مجال (domain) إله عناصر (items) وكل عنصر إله أوجه مهارة (facets) بمعرّف ثابت:
   معرّف الوجه = "<item id>:<facet>"  مثل  "ar.b:match"  أو  "num.3:qty".
   لإضافة حرف أو لون أو مهارة: ضيفوا سطر بالقائمة المناسبة بس. المحرك والألعاب بيقرأوا من هون.
   ممنوع تغيير معرّف موجود: التقدم المحفوظ مربوط فيه. */
const LW={};
LW.V=1;
/* الأوجه: ترتيب المراحل، وشو بتعني. gate:false يعني اختياري وما بيوقّف الانتقال */
LW.FACETS={
 intro:{t:'تعرّف وتعليم',st:'A',scored:false},
 match:{t:'مطابقة',st:'B'},
 where:{t:'تمييز: أين هو؟',st:'C'},
 name:{t:'الاسم المسموع',st:'C'},
 general:{t:'تعميم',st:'D'},
 forms:{t:'أشكال الحرف',st:'E'},
 case:{t:'كبير وصغير',st:'E'},
 qty:{t:'الرقم والكمية',st:'D'},
 count:{t:'العد',st:'C'},
 feed:{t:'تكوين مجموعة',st:'D'},
 find:{t:'إيجاد بالمشهد',st:'D'},
 sort:{t:'تصنيف وفرز',st:'D'},
 build:{t:'تركيب',st:'D'},
 order:{t:'ترتيب',st:'C'},
 pairs:{t:'ذاكرة الأزواج',st:'C'},
 missing:{t:'شو اختفى؟',st:'C'},
 diff:{t:'اكتشاف الاختلاف',st:'C'},
 trace:{t:'تتبّع بالإصبع (اختياري)',st:'T',gate:false},
 pic:{t:'الحرف والصورة (اختياري)',st:'T',gate:false}
};
const lwAr=(id,ch,name,snd,word,e)=>({id:'ar.'+id,ch,name,say:'حرف '+name,snd,word,e,nc:'اءدذرزو'.includes(ch)});
LW.AR=[lwAr('a','ا','الألف','أَ','أرنب','🐇'),lwAr('b','ب','الباء','بَ','بطة','🦆'),lwAr('t','ت','التاء','تَ','تفاحة','🍎'),lwAr('th','ث','الثاء','ثَ','ثعلب','🦊'),
 lwAr('j','ج','الجيم','جَ','جمل','🐫'),lwAr('h','ح','الحاء','حَ','حصان','🐴'),lwAr('kh','خ','الخاء','خَ','خروف','🐑'),lwAr('d','د','الدال','دَ','دب','🐻'),
 lwAr('dh','ذ','الذال','ذَ','ذرة','🌽'),lwAr('r','ر','الراء','رَ','رز','🍚'),lwAr('z','ز','الزاي','زَ','زرافة','🦒'),lwAr('s','س','السين','سَ','سمكة','🐟'),
 lwAr('sh','ش','الشين','شَ','شمس','☀️'),lwAr('ss','ص','الصاد','صَ','صوص','🐤'),lwAr('dd','ض','الضاد','ضَ','ضفدع','🐸'),lwAr('tt','ط','الطاء','طَ','طيارة','✈️'),
 lwAr('zz','ظ','الظاء','ظَ','ظرف','✉️'),lwAr('ay','ع','العين','عَ','عنب','🍇'),lwAr('gh','غ','الغين','غَ','غيمة','☁️'),lwAr('f','ف','الفاء','فَ','فيل','🐘'),
 lwAr('q','ق','القاف','قَ','قمر','🌙'),lwAr('k','ك','الكاف','كَ','كتاب','📖'),lwAr('l','ل','اللام','لَ','ليمون','🍋'),lwAr('m','م','الميم','مَ','موز','🍌'),
 lwAr('n','ن','النون','نَ','نحلة','🐝'),lwAr('hh','ه','الهاء','هَ','هدية','🎁'),lwAr('w','و','الواو','وَ','وردة','🌹'),lwAr('y','ي','الياء','يَ','يد','✋')];
/* حروف بتتشابه بالشكل: التمييز بينها بيجي متأخر وبالتدريج */
LW.AR_SIMILAR=['بتثني','جحخ','دذ','رز','سش','صض','طظ','عغ','فق','كل'];
const lwEn=(ch,word,e)=>({id:'en.'+ch.toLowerCase(),ch,lo:ch.toLowerCase(),name:ch,say:'Letter '+ch,snd:ch.toLowerCase()+', '+word,word,e,lang:'en'});
LW.EN=[lwEn('A','apple','🍎'),lwEn('B','ball','⚽'),lwEn('C','cat','🐱'),lwEn('D','dog','🐶'),lwEn('E','egg','🥚'),lwEn('F','fish','🐟'),lwEn('G','grapes','🍇'),
 lwEn('H','hat','🎩'),lwEn('I','ice cream','🍦'),lwEn('J','juice','🧃'),lwEn('K','kite','🪁'),lwEn('L','lion','🦁'),lwEn('M','moon','🌙'),lwEn('N','nose','👃'),
 lwEn('O','orange','🍊'),lwEn('P','pig','🐷'),lwEn('Q','queen','👸'),lwEn('R','rabbit','🐇'),lwEn('S','sun','☀️'),lwEn('T','tree','🌳'),lwEn('U','umbrella','☂️'),
 lwEn('V','van','🚐'),lwEn('W','watch','⌚'),lwEn('X','box','📦'),lwEn('Y','yo-yo','🪀'),lwEn('Z','zebra','🦓')];
LW.EN_SIMILAR=['BPR','CGO','EF','MNW','IJL','UV','bdpq','mn'];
LW.NUM_NAMES=['صفر','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة'];
LW.HINDI='٠١٢٣٤٥٦٧٨٩';
LW.NUM=Array.from({length:10},(_,i)=>({id:'num.'+(i+1),n:i+1,name:LW.NUM_NAMES[i+1],say:'رقم '+LW.NUM_NAMES[i+1]}));
LW.COUNTERS=['🍎','🍌','🍊','🍓','🐟','⭐','🚗','⚽','🧸','🍇'];
/* اللون مش لحاله: إله اسم ورمز وشيء معروف بلونه */
const lwC=(id,name,hex,obj,ink='#fff')=>({id:'col.'+id,name,hex,obj,ink,say:'اللون '+name});
LW.COL=[lwC('red','الأحمر','#e0413a','🍓'),lwC('blue','الأزرق','#2a6fdb','💧'),lwC('yellow','الأصفر','#f7c81e','🍌','#23324d'),lwC('green','الأخضر','#2f9e5b','🐸'),
 lwC('orange','البرتقالي','#f28a1c','🍊'),lwC('purple','البنفسجي','#8a4fd0','🍇'),lwC('pink','الوردي','#f48fb8','🌸','#23324d'),lwC('black','الأسود','#222','🐈‍⬛'),
 lwC('white','الأبيض','#ffffff','🥛','#23324d'),lwC('brown','البني','#8b5a2b','🐻')];
LW.SHAPES=[{id:'shp.circle',name:'الدائرة',flat:1},{id:'shp.square',name:'المربع',flat:1},{id:'shp.triangle',name:'المثلث',flat:1},{id:'shp.rect',name:'المستطيل',flat:1},
 {id:'shp.star',name:'النجمة',flat:1},{id:'shp.oval',name:'البيضاوي',flat:1},{id:'shp.cube',name:'المكعب',k:'cube'},{id:'shp.sphere',name:'الكرة',k:'ball'},
 {id:'shp.cyl',name:'الأسطوانة',k:'tube'},{id:'shp.cone',name:'المخروط',k:'cone'}].map(s=>({...s,say:s.name}));
/* المجالات: facets = ترتيب المراحل. maxNew = كم عنصر جديد بيتعلمه بنفس الوقت */
LW.DOMAINS=[
 {id:'ar',t:'الحروف العربية',e:'🔤',kind:'letter',facets:['intro','match','where','name','general','forms'],extra:['trace','pic'],maxNew:2,start:['ar.a','ar.b','ar.m']},
 {id:'en',t:'الحروف الإنجليزية',e:'🔠',kind:'letter',facets:['intro','match','where','name','general','case'],extra:['trace','pic'],maxNew:2,start:['en.a','en.b','en.m'],off:true},
 {id:'num',t:'الأرقام',e:'🔢',kind:'number',facets:['intro','match','where','name','count','qty'],extra:['trace'],maxNew:2,start:['num.1','num.2','num.3']},
 {id:'col',t:'الألوان',e:'🎨',kind:'color',facets:['intro','match','where','find','sort'],maxNew:2,start:['col.red','col.blue','col.yellow']},
 {id:'shp',t:'الأشكال',e:'🔷',kind:'shape',facets:['intro','match','where','sort','build'],maxNew:2,start:['shp.circle','shp.square','shp.triangle']},
 {id:'mat',t:'المطابقة والتصنيف',e:'🧩',kind:'skill',maxNew:2},
 {id:'spa',t:'المفاهيم المكانية',e:'📦',kind:'skill',maxNew:1},
 {id:'siz',t:'الأحجام والمقارنة',e:'🐘',kind:'skill',maxNew:1},
 {id:'cnt',t:'العد والكميات',e:'🍎',kind:'skill',maxNew:1},
 {id:'seq',t:'التسلسل والترتيب',e:'🚂',kind:'skill',maxNew:1},
 {id:'mem',t:'الذاكرة والإدراك',e:'🧠',kind:'skill',maxNew:1},
 {id:'pre',t:'مهارات ما قبل الكتابة',e:'✏️',kind:'skill',maxNew:1},
 {id:'my',t:'مهاراتي الخاصة (من الأهل)',e:'⭐',kind:'custom',facets:['intro','match','where','name'],maxNew:2}
];
/* مهارات المجالات العامة: كل عنصر بوجه واحد أو أكثر، بالترتيب من الأسهل */
const lwS=(id,t,e,facets,o={})=>({id,t,e,facets,...o});
LW.SKILLS=[
 lwS('mat.same','مطابقة صورة بصورة مثلها','🖼️',['match']),
 lwS('mat.cat','تصنيف حسب النوع (أكل/حيوانات/مواصلات)','🗂️',['sort'],{after:'mat.same'}),
 lwS('mat.diff','اكتشاف الصورة المختلفة','🔍',['diff'],{after:'mat.same'}),
 lwS('spa.on','فوق','⬆️',['intro','where']),lwS('spa.under','تحت','⬇️',['intro','where']),
 lwS('spa.in','جوّا','📥',['intro','where'],{after:'spa.on'}),lwS('spa.next','جنب','↔️',['intro','where'],{after:'spa.under'}),
 lwS('siz.big','الكبير','🐘',['intro','where']),lwS('siz.small','الصغير','🐭',['intro','where']),
 lwS('siz.long','الطويل','📏',['intro','where'],{after:'siz.big'}),lwS('siz.short','القصير','✂️',['intro','where'],{after:'siz.small'}),
 lwS('cnt.c3','العد حتى 3','🍎',['count','feed']),lwS('cnt.c5','العد حتى 5','🍊',['count','feed'],{after:'cnt.c3'}),lwS('cnt.c10','العد حتى 10','🍓',['count','feed'],{after:'cnt.c5'}),
 lwS('seq.ft','أول… ثم…','➡️',['order']),lwS('seq.story','ترتيب 3 صور','🌱',['order'],{after:'seq.ft'}),
 lwS('seq.num','ترتيب الأرقام بالقطار','🚂',['order'],{after:'seq.ft'}),lwS('seq.size','ترتيب من الصغير للكبير','📶',['order'],{after:'seq.story'}),
 lwS('mem.pairs','ذاكرة الأزواج','🃏',['pairs']),lwS('mem.missing','شو اختفى؟','🫥',['missing'],{after:'mem.pairs'}),
 lwS('pre.v','خط نازل','⬇️',['trace']),lwS('pre.h','خط نايم','➡️',['trace']),lwS('pre.c','دائرة','⭕',['trace'],{after:'pre.v'}),
 lwS('pre.x','إشارة زائد','➕',['trace'],{after:'pre.h'}),lwS('pre.d','خط مايل','↘️',['trace'],{after:'pre.v'}),lwS('pre.z','خط متعرّج','〰️',['trace'],{after:'pre.d'})
];
/* بنك صور عامة للمطابقة والتصنيف والذاكرة */
LW.PICS={food:[['🍎','تفاحة'],['🍌','موزة'],['🍞','خبزة'],['🥛','حليب'],['🍇','عنب'],['🍊','برتقالة']],
 animals:[['🐶','كلب'],['🐱','قطة'],['🐟','سمكة'],['🐦','عصفور'],['🐴','حصان'],['🐑','خروف']],
 vehicles:[['🚗','سيارة'],['🚌','باص'],['✈️','طيارة'],['🚲','بسكليت'],['🚂','قطار'],['🚑','إسعاف']]};
LW.CATS={food:['🍽️','أكل'],animals:['🐾','حيوانات'],vehicles:['🚦','مواصلات']};
LW.STORIES=[[['🌱','بذرة'],['🌿','نبتة'],['🌻','وردة']],[['🥚','بيضة'],['🐣','صوص بيطلع'],['🐥','صوص']],[['🧼','صابون'],['🚿','نشطف'],['🧻','ننشف']],
 [['👕','نلبس القميص'],['👖','البنطلون'],['👟','البوط']],[['🛁','حمّام'],['🪥','نفرّش'],['🛏️','ننام']]];
LW.FIRSTTHEN=[[['🧦','الجرابات'],['👟','البوط']],[['🧼','نغسل'],['🍽️','ناكل']],[['🍌','نقشّر'],['😋','ناكل']],[['🚪','نفتح الباب'],['🌳','نطلع برّا']],[['🪣','نعبّي'],['💦','نسقي']]];
/* ألعاب المنهج (16 لعبة) — هدف تعليمي واحد لكل جولة */
LW.GAMES={
 hunt:{t:'صائد الحروف',e:'🫧',fac:['where'],kinds:['letter']},
 where:{t:'أين الحرف؟',e:'👀',fac:['where','general'],kinds:['letter']},
 match:{t:'مطابقة الحروف',e:'🃏',fac:['match'],kinds:['letter']},
 picword:{t:'الحرف والصورة',e:'🖼️',fac:['pic'],kinds:['letter']},
 train:{t:'قطار الحروف',e:'🚂',fac:['match','order'],kinds:['letter','skill']},
 numgame:{t:'لعبة الأرقام',e:'🔢',fac:['where','name','match'],kinds:['number']},
 numhunt:{t:'صائد الرقم',e:'🎯',fac:['where'],kinds:['number']},
 count:{t:'عد الفواكه',e:'🍓',fac:['count','qty'],kinds:['number','skill']},
 feed:{t:'إطعام عزيزو',e:'😋',fac:['feed'],kinds:['skill']},
 garden:{t:'حديقة الألوان',e:'🌷',fac:['find'],kinds:['color']},
 sort:{t:'فرز الأشكال',e:'🗃️',fac:['sort'],kinds:['shape','color','skill']},
 build:{t:'تركيب الأشكال',e:'🏠',fac:['build'],kinds:['shape']},
 memory:{t:'لعبة الذاكرة',e:'🧠',fac:['pairs'],kinds:['skill']},
 diff:{t:'اكتشف الاختلاف',e:'🔍',fac:['diff'],kinds:['skill']},
 order:{t:'ترتيب الصور',e:'🌱',fac:['order'],kinds:['skill']},
 firstthen:{t:'أول ثم بعدين',e:'➡️',fac:['order'],kinds:['skill']}
};
/* تركيبات للعبة «تركيب الأشكال»: أجزاء وأماكنها (نسب مئوية) */
LW.BUILDS=[{t:'بيت',parts:[['triangle','#e0564f',50,28,56],['square','#f2b33d',50,66,44]]},
 {t:'شجرة',parts:[['circle','#3a9d6a',50,32,52],['rect','#8b5a2b',50,74,18]]},
 {t:'صاروخ',parts:[['triangle','#e0564f',50,18,30],['rect','#2a6fdb',50,52,26],['square','#f2b33d',50,82,22]]},
 {t:'آيس كريم',parts:[['circle','#f48fb8',50,32,40],['triangle','#d9a066',50,68,40,180]]}];
/* التقييم الأولي: أسئلة ملاحظة للأهل + تجربة قصيرة اختيارية. ولا سؤال بيصير تشخيص */
LW.PROBES=[
 {id:'pics',t:'بيتعرّف على صور أشياء مألوفة (لما نقول «وين الطابة؟» بيأشّر أو بيلمس)',dom:['mat'],try:'mat.same:match'},
 {id:'same',t:'بيطابق شيئين متشابهين (يحط الكاسة جنب الكاسة)',dom:['mat'],try:'mat.same:match'},
 {id:'diff',t:'بيلاحظ إذا في إشي مختلف أو ناقص',dom:['mem','mat'],try:'mat.diff:diff'},
 {id:'instr',t:'بيفهم تعليمة قصيرة من كلمة أو كلمتين (مع إشارة أو بدونها)',dom:['spa']},
 {id:'colors',t:'بيعرف لون أو أكثر (يطابق الألوان أو يختار لما نسمّي)',dom:['col'],try:'col.red:match'},
 {id:'shapes',t:'بيطابق الأشكال (دائرة، مربع، مثلث)',dom:['shp'],try:'shp.circle:match'},
 {id:'letters',t:'بيعرف حروف (بيطابقها أو بيختارها)',dom:['ar','en'],try:'ar.a:match'},
 {id:'numbers',t:'بيعرف أرقام أو بيعد أشياء قليلة',dom:['num','cnt'],try:'num.1:match'},
 {id:'two',t:'بيختار بين صورتين لما نعرضهم عليه',dom:['mat']},
 {id:'touch',t:'بيلمس الشاشة بإصبع واحد ويسحب',dom:['pre']},
 {id:'attn',t:'بيتابع نشاط قصير على الشاشة لما يكون مهتم (دقيقة أو أكثر)',dom:[]},
 {id:'comm',t:'شو بيستعمل ليتواصل؟ (تأشير، صور، صوت، كلمات، شد الإيد…)',dom:[],multi:['تأشير','شد الإيد','صور وبطاقات','أصوات','كلمات','جهاز تواصل','غير ذلك']}
];
LW.PROBE_ANS=[['yes','بيعملها لحاله'],['help','بمساعدة أو أحيانًا'],['not','لسا ما لاحظناها'],['skip','مش متأكدين / تجاوز']];
/* الجدول اليومي: أنواع الخطوات */
LW.STEPS={hello:{t:'استقبال وترحيب',e:'👋'},learn:{t:'نشاط تعليمي قصير',e:'📚'},brk:{t:'استراحة',e:'⛱️'},match:{t:'لعبة مطابقة',e:'🃏'},
 comm:{t:'نشاط تواصل',e:'🖼️'},choice:{t:'لعبة بيختارها',e:'🎈'},move:{t:'حركة ولعب',e:'🤸'},snack:{t:'أكل وشرب',e:'🍎'},end:{t:'نهاية وتشجيع',e:'🌟'}};
LW.STEPS_DEFAULT=['hello','learn','brk','match','comm','choice','end'];
LW.STATUS=[['none','لم يبدأ','#c9d3e3'],['intro','تم تقديمه','#b5dcff'],['match','يتعلم المطابقة','#ffe08a'],['discr','يتعلم التمييز','#ffc27a'],
 ['helped','يتعرف عليه بمساعدة','#a9cfff'],['indep','يتعرف عليه باستقلالية','#7fd6a8'],['review','يحتاج إلى مراجعة','#f4b6a6']];
LW.SAYS={bravo:'أحسنت',nice:'محاولة جميلة',together:'يلا نجرب مع بعض',done:'ممتاز، خلصنا',brk:'استراحة صغيرة',look:'شوف',here:'هون',again:'كمان مرة'};
