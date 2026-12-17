/* ================= رسومات وأصوات المنهج (أصلية، بدون ملفات ولا إنترنت) ================= */
LW.shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
LW.rand=n=>Math.random()*n|0;
LW.pick=a=>a[LW.rand(a.length)];
/* الأشكال المسطحة كـ SVG. rot بالدرجات */
LW.svg=function(k,fill='#2a6fdb',rot=0,stroke='#23324d',dash=false){
 const st=`fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"${dash?' stroke-dasharray="6 6" fill-opacity=".12"':''}`;
 const body={circle:`<circle cx="50" cy="50" r="38" ${st}/>`,square:`<rect x="14" y="14" width="72" height="72" rx="4" ${st}/>`,
  triangle:`<path d="M50 10 90 86H10z" ${st}/>`,rect:`<rect x="6" y="28" width="88" height="44" rx="4" ${st}/>`,
  star:`<path d="m50 6 12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 37l30-3z" ${st}/>`,oval:`<ellipse cx="50" cy="50" rx="42" ry="28" ${st}/>`}[k];
 if(body)return `<svg class="lwshape" viewBox="0 0 100 100" aria-hidden="true" style="transform:rotate(${rot}deg)">${body}</svg>`;
 const s=(typeof SHP!=='undefined'?SHP:[]).find(x=>x.k===k);return s?s.e:'';
};
LW.shapeKey=it=>it.k||it.id.split('.')[1];
/* زهرة ملوّنة لحديقة الألوان */
LW.flower=(hex,lab='')=>`<svg class="lwflower" viewBox="0 0 100 120" aria-hidden="true"><path d="M50 60v55" stroke="#2f9e5b" stroke-width="6"/><path d="M50 95q-22-4-26-20 20 0 26 20z" fill="#3fb36b"/>${[0,72,144,216,288].map(a=>`<ellipse cx="50" cy="30" rx="14" ry="22" fill="${hex}" stroke="#23324d" stroke-width="2" transform="rotate(${a} 50 52)"/>`).join('')}<circle cx="50" cy="52" r="11" fill="#ffd25e" stroke="#23324d" stroke-width="2"/></svg>${lab}`;
/* مشهد مكاني: صندوق وطابة */
LW.spot=function(rel){
 const box='<rect x="30" y="52" width="40" height="34" rx="3" fill="#d9a066" stroke="#23324d" stroke-width="2.5"/><path d="M30 52h40" stroke="#23324d" stroke-width="2.5"/>';
 const open='<rect x="30" y="52" width="40" height="34" rx="3" fill="#d9a066" stroke="#23324d" stroke-width="2.5"/><path d="M30 52 22 44M70 52l8-8" stroke="#23324d" stroke-width="2.5"/>';
 const ball=(x,y)=>`<circle cx="${x}" cy="${y}" r="10" fill="#e0413a" stroke="#23324d" stroke-width="2.5"/><path d="M${x-10} ${y}h20" stroke="#fff" stroke-width="2"/>`;
 const table='<rect x="18" y="40" width="64" height="8" rx="2" fill="#8b5a2b" stroke="#23324d" stroke-width="2"/><path d="M24 48v38M76 48v38" stroke="#23324d" stroke-width="4"/>';
 const g={on:box+ball(50,41),under:table+ball(50,76),in:ball(50,58)+open.replace('fill="#d9a066"','fill="#d9a066" fill-opacity=".92"'),next:box+ball(84,75)}[rel]||box;
 return `<svg class="lwscene" viewBox="0 0 100 92" aria-hidden="true"><path d="M0 87h100" stroke="#b9c7da" stroke-width="2"/>${g}</svg>`;
};
/* رسم العنصر حسب نوعه */
LW.glyph=(ch,cls='')=>`<span class="lwg ${cls}" dir="auto">${esc(ch)}</span>`;
LW.vis=function(it,o={}){
 if(!it)return '';
 if(it.kind==='letter')return LW.glyph(o.lower?it.lo:it.ch,o.cls||'');
 if(it.kind==='number')return `<span class="lwg num ${o.cls||''}">${esc(LW.digit(it.n,o.alt))}</span>`;
 if(it.kind==='color')return `<span class="lwsw ${it.id==='col.white'?'white':''}" style="--c:${it.hex}"><span class="lwobj">${it.obj}</span></span>${(LW.set().colorLabels||o.label)&&!o.nolab?`<small class="lwlab">${esc(it.name)}</small>`:''}`;
 if(it.kind==='shape')return LW.svg(LW.shapeKey(it),o.fill||(it.flat?['#2a6fdb','#e0413a','#f2b33d','#2f9e5b','#8a4fd0','#f28a1c'][it.i%6]:''),o.rot||0)+(o.label?`<small class="lwlab">${esc(it.name)}</small>`:'');
 if(it.kind==='custom')return it.photo!=null&&photo(it.photo)?`<img class="lwph" src="${esc(photo(it.photo))}" alt="">`:`<span class="lwem">${esc(it.e||'⭐')}</span>`;
 return `<span class="lwem">${esc(it.e||'⭐')}</span>`;
};
LW.dots=(n,e='⭐')=>`<span class="lwdots n${n}">${Array.from({length:n},()=>`<i>${e}</i>`).join('')}</span>`;
LW.forms=function(it){const c=it.ch,T='ـ';return it.nc?{iso:c,ini:c,mid:T+c,fin:T+c}:{iso:c,ini:c+T,mid:T+c+T,fin:T+c};};
/* ---------- الصوت ---------- */
LW.enVoice=()=>{try{return speechSynthesis.getVoices().find(v=>/^en[-_](US|GB)/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/^en/i.test(v.lang));}catch(e){return null;}};
LW.say=function(t,lang){
 if(!t)return;
 if(lang==='en'){if(!S.core.settings.sound||!AM.unlocked||!AM.vol())return;try{hush();const u=new SpeechSynthesisUtterance(t),v=LW.enVoice();if(v)u.voice=v;u.lang=v?.lang||'en-US';u.rate=.8;u.volume=AM.vol();speechSynthesis.speak(u);}catch(e){}return;}
 speak(t);
};
LW.sayItem=(it,what='say')=>LW.say(it[what]||it.say||it.name,it.lang);
LW.praise=()=>{const k=LW.pick(['w0','w1','p0','p1','p2']);if(clipOf(k))say(k);else speak(LW.SAYS.bravo);};
