/* منصة نجران — منطق النموذج الأولي (كل البيانات محتوى توضيحي محلي) */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.hidden=false; setTimeout(()=>t.hidden=true,3200); }
function speak(text, btn){
  if(!('speechSynthesis' in window)){ toast('المتصفح لا يدعم النطق الصوتي'); return; }
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text); u.lang='ar-SA'; u.rate=0.95;
  const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.startsWith('ar'));
  if(v) u.voice=v;
  if(btn){ const old=btn.textContent; btn.textContent='⏸ إيقاف'; u.onend=()=>btn.textContent=old; btn.onclick=()=>{speechSynthesis.cancel();btn.textContent=old;btn.onclick=()=>speak(text,btn);}; }
  speechSynthesis.speak(u);
}

/* ---------- بيانات البحث ---------- */
const INDEX=[
 {t:'قصر الإمارة في نجران',d:'قصر تاريخي من الطين في قلب مدينة نجران، من أبرز معالم العمارة النجرانية التقليدية.',tags:['عمارة','معالم','قصر الإمارة'],src:'موسوعة التراث — عمارة',k:'قصر امارة طين عمارة تاريخ'},
 {t:'قرية الأخدود الأثرية',d:'موقع أثري عريق جنوب نجران، ارتبط بقصة أصحاب الأخدود، وتضم نقوشاً وآثاراً قديمة.',tags:['آثار','الأخدود','تاريخ'],src:'موسوعة التراث — آثار',k:'اخدود آثار تاريخ قديم نقش'},
 {t:'سد وادي نجران',d:'سد على وادي نجران، من معالم المنطقة الطبيعية ومقصد للنزهات ومشاهدة المياه والطبيعة.',tags:['طبيعة','وادي','سد'],src:'المعالم — طبيعة نجران',k:'سد وادي ماء طبيعة نزهة'},
 {t:'المرقوق النجراني',d:'من أشهر أطباق نجران: عجين يُرقّ ويُطهى مع اللحم والخضار في مرق غني بالبهارات.',tags:['أكل','مطبخ نجراني'],src:'موسوعة التراث — أكل',k:'مرقوق اكل طبخ مطبخ لحم عجين'},
 {t:'القهوة العربية والدلة',d:'الدلة رمز الضيافة النجرانية؛ قهوة عربية بالهيل تُقدم في المجالس مع التمر.',tags:['أكل','ضيافة','قهوة'],src:'موسوعة التراث — ضيافة',k:'قهوة دلة هيل ضيافة تمر مجلس'},
 {t:'كلمة «أبشر»',d:'من كلمات اللهجة النجرانية: تُقال بمعنى «حاضر» و«سأفعل»، وتدل على الكرم والاستجابة.',tags:['لهجة','كلمات'],src:'قاموس اللهجة',k:'ابشر حاضر لهجة كلمة'},
 {t:'مهرجان نجران التراثي',d:'مهرجان سنوي يجمع الحِرف اليدوية والأكلات الشعبية والشعر والفنون النجرانية.',tags:['مهرجانات','فعاليات'],src:'روزنامة المهرجانات',k:'مهرجان احتفال تراث فعالية'},
 {t:'ديوان نجران الشعري',d:'قصائد على الطريقة النجرانية عن الوادي والنخيل والكرم والديار — نصوص عيّنة في هذا النموذج.',tags:['شعر','ديوان'],src:'ديوان نجران الشعري',k:'شعر قصيدة ديوان وادي نخيل'},
 {t:'جولة قصور الطين',d:'جولة سياحية بمرشد محلي بين قصور الطين والقرى القديمة في نجران.',tags:['جولات','سياحة'],src:'تجربة نجران — جولات',k:'جولة سياحة قصر طين مرشد'},
 {t:'عسل السدر النجراني',d:'من منتجات نجران المحلية المشهورة: عسل سدر طبيعي من مناحل الوادي.',tags:['متجر','عسل','منتجات محلية'],src:'متجر منتجات نجران',k:'عسل سدر منتج محلي نحل'},
 {t:'بودكاست «سوالف نجران»',d:'حلقات صوتية يروي فيها كبار السن حكايات نجران القديمة، وتقاليدها وأسواقها.',tags:['بودكاست','حكايات'],src:'بودكاست نجراني',k:'بودكاست سوالف حكاية صوت حلقة'},
 {t:'مجلة «نجران الصغيرة»',d:'مجلة أطفال بقصص وألعاب تعرّف الصغار بتراث نجران ومعالمها ولهجتها.',tags:['أطفال','مجلة','قصص'],src:'مجلة الأطفال',k:'اطفال مجلة قصة لعبة صغار'},
];
const CHIPS=['الأخدود','قصر الإمارة','المرقوق','أبشر','مهرجان','عسل','شعر','جولة'];
function renderChips(){
  $('#searchChips').innerHTML=CHIPS.map(c=>`<button class="chip-btn" onclick="doSearch('${c}')">${c}</button>`).join('');
}
function doSearch(q){
  const query=(q??$('#searchInput').value).trim();
  if(!query){ $('#searchResults').innerHTML=''; $('#searchMeta').textContent='اكتب كلمة للبحث…'; return; }
  const ql=query.toLowerCase();
  const hits=INDEX.filter(it=>(it.t+' '+it.d+' '+it.tags.join(' ')+' '+it.k).includes(query)||(it.t+' '+it.d).toLowerCase().includes(ql));
  $('#searchMeta').textContent=hits.length?`وجدنا ${hits.length} نتيجة عن «${query}» — نتائج تجريبية من الفهرس المحلي.`:`لا توجد نتائج عن «${query}» في الفهرس التجريبي. جرّب: الأخدود، قصر الإمارة، المرقوق.`;
  $('#searchResults').innerHTML=hits.map(h=>`
    <div class="result-card"><h3>${h.t}</h3><p>${h.d}</p>
    <div class="result-tags">${h.tags.map(t=>`<span>${t}</span>`).join('')}</div>
    <p class="result-src">المصدر: ${h.src}</p></div>`).join('');
}
$('#searchBtn').onclick=()=>doSearch();
$('#searchInput').addEventListener('keydown',e=>{if(e.key==='Enter')doSearch();});
renderChips();

/* ---------- المقالات ---------- */
const ARTICLES=[
 {tag:'عمارة تراثية',title:'قصر الإمارة في نجران: طينٌ يحكي قرناً من التاريخ',meta:'فريق التحرير • 8 ديسمبر 2026 • 6 دقائق قراءة',img:'https://upload.wikimedia.org/wikipedia/commons/1/11/Imarah_Palace.jpg',body:['في قلب نجران يقف قصر الإمارة شاهداً على عمارة الطين النجرانية؛ جدران سميكة تحفظ برودة الصيف ودفء الشتاء، ونوافذ خشبية مزيّنة، وأبراج تراقب الوادي منذ عقود.','بُني القصر بالطين والجص والحجر المحلي، على الطراز النجراني الذي يمزج بين الحصانة والجمال: فتحات صغيرة للتهوية، وزخارف جصية بيضاء تزين الواجهات، وأسقف من جذوع النخيل.','اليوم صار القصر وجهة للزوار والباحثين، ومثالاً حياً على أن العمارة التقليدية ليست ماضياً فحسب، بل درسٌ في الاستدامة والتكيّف مع البيئة الصحراوية.','(مقال توضيحي لأغراض النموذج الأولي — التفاصيل التاريخية الدقيقة تُوثَّق في النسخة الكاملة مع المصادر.)']},
 {tag:'آثار',title:'الأخدود: قرية أثرية تحكي قصة أصحاب الأخدود',meta:'فريق التحرير • 7 ديسمبر 2026 • 5 دقائق قراءة',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/AlUkhdood_Village_01.jpg/1280px-AlUkhdood_Village_01.jpg',body:['جنوب نجران تقع قرية الأخدود الأثرية، موقع ارتبط بقصة أصحاب الأخدود، وتضم بقايا مبانٍ ونقوشاً تعود لقرون خلت.','المشي بين أطلالها رحلة في الزمن: حجارة مرصوصة، وأسوار، ونقوش تحكي عن حضارات مرت على هذا الوادي.','في النسخة الكاملة: جولة صوتية تفاعلية داخل الموقع، وخريطة للنقوش، وروايات موثقة من الباحثين.']},
 {tag:'مطبخ نجراني',title:'المرقوق والجريش: مائدة نجران في الشتاء',meta:'فريق التحرير • 6 ديسمبر 2026 • 4 دقائق قراءة',img:'https://upload.wikimedia.org/wikipedia/commons/4/49/A_dallah_a_traditional_Arabic_coffee_pot_with_cups_and_coffee_beans.jpg',body:['حين يبرد الجو في نجران، تشتعل مواقد المرقوق: عجين يُرقّ رقيقاً، ويُغمس في مرق اللحم والخضار حتى يتشرب النكهة.','وإلى جانبه الجريش، والقهوة العربية بالهيل في الدلة، والتمر النجراني — مائدة لا تكتمل إلا بالمجلس والضيوف.','في قسم «مطبخ نجران» قريباً: وصفات مصورة بالفيديو من مطابخ أهل نجران.']},
 {tag:'طبيعة',title:'وادي نجران: شريان الحياة الأخضر',meta:'فريق التحرير • 5 ديسمبر 2026 • 5 دقائق قراءة',img:'https://upload.wikimedia.org/wikipedia/commons/c/c6/Wadi_najran_dam.jpg',body:['يمتد وادي نجران أخضرَ بين الجبال، حاملاً مياه السد إلى النخيل والمزارع، ومقصداً للعائلات في عطلات نهاية الأسبوع.','على ضفافه تتجاور القرى القديمة والمزارع، وفي موسم الأمطار يتحول الوادي إلى مشهد لا يُنسى.','جولة «وادي نجران» في قسم الجولات تأخذك إلى أفضل نقاط المشاهدة والنزهة.']},
];
function openArticle(i){
  const a=ARTICLES[i];
  $('#readerTitle').textContent=a.title;
  $('#readerBody').innerHTML=a.body.map(p=>`<p>${p}</p>`).join('');
  $('#articleReader').hidden=false;
  $('#articleReader').scrollIntoView({behavior:'smooth'});
}
function closeArticle(){ $('#articleReader').hidden=true; }
$('#articleList').innerHTML=ARTICLES.slice(1).map((a,i)=>`
 <article class="card"><img src="${a.img}" alt="${a.title}" loading="lazy" onerror="this.style.display='none'">
 <div class="card-body"><span class="tag">${a.tag}</span><h3>${a.title}</h3><p class="muted">${a.meta}</p>
 <div class="card-actions"><button class="btn btn-outline btn-sm" onclick="openArticle(${i+1})">اقرأ المقال</button></div></div></article>`).join('');
$('#newsletterForm').addEventListener('submit',e=>{
  e.preventDefault();
  const em=$('#newsEmail').value.trim();
  const list=JSON.parse(localStorage.getItem('najran_news')||'[]');
  if(!list.includes(em)) list.push(em);
  localStorage.setItem('najran_news',JSON.stringify(list));
  const m=$('#newsMsg'); m.textContent='✅ تم اشتراكك في البريد اليومي (حُفظ محلياً في هذا النموذج). أهلاً بك!'; m.className='form-msg ok';
  $('#newsEmail').value='';
});

/* ---------- البودكاست ---------- */
const EPISODES=[
 {n:'الحلقة 1',title:'سوق نجران قديماً: حين كان السوق مجلساً',dur:'18 دقيقة',desc:'كيف كان سوق نجران قبل عقود؟ حكايات عن الدكاكين والدلالين وأيام السوق الأسبوعي.',summary:'في هذه الحلقة نعود إلى سوق نجران القديم: رائحة البهارات، وصوت الدلالين، ومجالس التجار التي كانت قلب المدينة النابض.'},
 {n:'الحلقة 2',title:'العمارة الطينية: بيوت من تراب الوادي',dur:'22 دقيقة',desc:'لماذا بنى أهل نجران بيوتهم من الطين؟ أسرار التهوية الطبيعية والزخارف الجصية.',summary:'بيوت الطين في نجران ليست فقراً بل حكمة: جدران سميكة تبرد الصيف وتدفئ الشتاء، وزخارف بيضاء تروي ذوق أهل الوادي.'},
 {n:'الحلقة 3',title:'من لهجة الوادي: كلمات لا تُنسى',dur:'15 دقيقة',desc:'جولة صوتية في كلمات نجرانية جميلة، ومعانيها، ومواقفها الطريفة في المجالس.',summary:'أبشر، ومرحبا، وكلمات أخرى من لهجة نجران: نتعلم نطقها ومعناها، ونحكي مواقف طريفة من مجالس الوادي.'},
];
let podTimer=null;
$('#podcastList').innerHTML=EPISODES.map((e,i)=>`
 <div class="pod-card"><span class="pod-meta">🎙️ ${e.n} • ${e.dur}</span><h3>${e.title}</h3><p>${e.desc}</p>
 <div class="pod-player"><button class="play-btn" id="play${i}" onclick="playEpisode(${i},this)">▶</button>
 <div class="pod-progress"><i id="prog${i}"></i></div><span class="pod-time" id="time${i}">${e.dur}</span></div>
 <button class="btn btn-ghost btn-sm" onclick="toast('ملخص الحلقة: ${e.summary.slice(0,60)}…')">📝 اقرأ ملخص الحلقة</button></div>`).join('');
function playEpisode(i,btn){
  if(podTimer){clearInterval(podTimer);podTimer=null;speechSynthesis.cancel();$$('.play-btn').forEach(b=>b.textContent='▶');}
  speak(EPISODES[i].summary+' '+EPISODES[i].title);
  btn.textContent='⏸';
  let p=0; const bar=$('#prog'+i);
  podTimer=setInterval(()=>{p+=2; if(p>=100){clearInterval(podTimer);podTimer=null;btn.textContent='▶';} bar.style.width=p+'%';},300);
}

/* ---------- التراث ---------- */
const HERITAGE=[
 {cat:'عمارة',title:'قصر الإمارة',img:'https://upload.wikimedia.org/wikipedia/commons/1/11/Imarah_Palace.jpg',d:'قصر طيني تاريخي في قلب نجران، واجهاته مزينة بالجص الأبيض، ونموذج للعمارة النجرانية الأصيلة.'},
 {cat:'عمارة',title:'قرية الأخدود الأثرية',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/AlUkhdood_Village_01.jpg/1280px-AlUkhdood_Village_01.jpg',d:'موقع أثري عريق جنوب نجران، ارتبط بقصة أصحاب الأخدود، ويضم نقوشاً وبقايا مبانٍ قديمة.'},
 {cat:'عمارة',title:'قلعة نجران',img:'https://upload.wikimedia.org/wikipedia/commons/1/1e/Najran_Fort%2C_Saudi_Arabia.jpg',d:'قلعة تاريخية تشرف على المدينة، كانت حصناً ومركزاً للحماية ومراقبة طرق القوافل.'},
 {cat:'لبس',title:'الزي النجراني التقليدي',img:'https://upload.wikimedia.org/wikipedia/commons/6/60/Najd_Traditional_Dress.jpg',d:'ثوب وغترة وعقال للرجال، وأثواب مطرزة للنساء؛ الزي يعكس هوية المنطقة ومناخها. (الصورة: زي سعودي تقليدي — نموذج توضيحي.)'},
 {cat:'أكل',title:'المرقوق النجراني',img:'https://upload.wikimedia.org/wikipedia/commons/4/49/A_dallah_a_traditional_Arabic_coffee_pot_with_cups_and_coffee_beans.jpg',d:'طبق نجراني شهير من العجين المرقوق مع مرق اللحم والخضار، ويُقدم في المناسبات والعزائم.'},
 {cat:'أكل',title:'القهوة العربية والتمر',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Dates_%28Dobino%29.jpg/960px-Dates_%28Dobino%29.jpg',d:'الدلة والهيل والتمر: ثالوث الضيافة النجرانية الذي لا يغيب عن أي مجلس.'},
 {cat:'حرف',title:'الخوص والسدو',img:'https://images.unsplash.com/photo-1547234935-80c7145ec969?w=1200&q=80',d:'حِرف يدوية من سعف النخيل والصوف: سلال ومفارش وأغطية تُنسج بأيدي نساء نجران. (صورة تعبيرية لطبيعة صحراوية.)'},
 {cat:'حرف',title:'البناء بالطين',img:'https://upload.wikimedia.org/wikipedia/commons/4/4b/Village_near_Najran_by_Tom_And_Linda_Anderson_3752537845.jpg',d:'حِرفة بناء القرى الطينية: خلط الطين والتبن وبناء الجدران السميكة التي تتحدى الزمن.'},
];
function renderHeritage(f='all'){
  $('#heritageList').innerHTML=HERITAGE.filter(h=>f==='all'||h.cat===f).map(h=>`
   <div class="card"><img src="${h.img}" alt="${h.title}" loading="lazy" onerror="this.style.display='none'">
   <div class="card-body"><span class="tag">${h.cat}</span><h3>${h.title}</h3><p>${h.d}</p></div></div>`).join('');
}
renderHeritage();
$$('#heritageFilters .chip-btn').forEach(b=>b.onclick=()=>{
  $$('#heritageFilters .chip-btn').forEach(x=>x.classList.remove('active')); b.classList.add('active');
  renderHeritage(b.dataset.f);
});

/* ---------- اللهجة ---------- */
const WORDS=[
 {w:'أبشر',m:'حاضر، سأفعل',ex:'أبشر، بجيك الحين.'},
 {w:'مرحبا',m:'أهلاً وسهلاً (ترحيب حار)',ex:'مرحبا بك في نجران.'},
 {w:'وش علومك؟',m:'كيف حالك؟ ما أخبارك؟',ex:'وش علومك يا صاحبي؟'},
 {w:'ديرة',m:'البلد / المنطقة / الوطن',ex:'ديرتنا نجران غالية.'},
 {w:'مجلس',m:'مكان استقبال الضيوف',ex:'تعال المجلس، القهوة جاهزة.'},
 {w:'سوالف',m:'أحاديث وقصص',ex:'سوالف المجلس ما تخلص.'},
 {w:'عزبة',m:'جلسة البر أو الرحلة',ex:'نطلع عزبة في الوادي.'},
 {w:'هبّ',m:'جاء / أقبل بسرعة',ex:'هبّ علينا الضيف فجأة.'},
 {w:'زين',m:'جميل / حسن',ex:'الجو اليوم زين.'},
 {w:'وايد',m:'كثير جداً',ex:'الناس وايد في السوق.'},
 {w:'تم',m:'حسناً / اتفقنا',ex:'تم، نلتقي بكرا.'},
 {w:'يا هلا',m:'ترحيب: يا أهلاً',ex:'يا هلا بالضيوف.'},
 {w:'شلونك؟',m:'كيف حالك؟',ex:'شلونك اليوم؟'},
 {w:'درب',m:'طريق',ex:'درب الوادي جميل.'},
];
function renderWords(q=''){
  const list=WORDS.filter(x=>(x.w+x.m+x.ex).includes(q));
  $('#dialectList').innerHTML=list.length?list.map(x=>`
   <div class="word-card"><div class="w">${x.w}</div><div class="m">📖 ${x.m}</div><div class="ex">«${x.ex}»</div>
   <button class="listen-btn" onclick="speak('${x.w}. ${x.ex}',this)">🔊 استمع</button></div>`).join('')
   :'<p class="muted">لا توجد كلمة مطابقة في القاموس التجريبي.</p>';
}
renderWords();
$('#dialectFilter').addEventListener('input',e=>renderWords(e.target.value.trim()));
const QUIZ=[
 {q:'ما معنى كلمة «أبشر»؟',opts:['حاضر، سأفعل','وداعاً','لا أعرف'],a:0},
 {q:'ما معنى «ديرة»؟',opts:['الطعام','البلد والمنطقة','السوق'],a:1},
 {q:'ما معنى «سوالف»؟',opts:['أحاديث وقصص','أغاني','أكلات'],a:0},
 {q:'ما معنى «عزبة»؟',opts:['البيت الكبير','جلسة البر والرحلة','المزرعة'],a:1},
 {q:'ما معنى «زين»؟',opts:['سيئ','جميل وحسن','سريع'],a:1},
];
let qi=0,qs=0;
function startQuiz(){
  qi=0;qs=0;$('#quizScore').textContent=''; showQ();
}
function showQ(){
  const box=$('#quizBox');
  if(qi>=QUIZ.length){ box.innerHTML=`<h3>🎉 انتهى الاختبار!</h3><p>نتيجتك: <b>${qs} من ${QUIZ.length}</b> — ${qs>=4?'ممتاز! أنت نجراني أصيل 🏆':qs>=2?'جيد جداً، واصل التعلم 👏':'بداية جميلة، جرّب قاموس اللهجة 👆'}</p>`; return; }
  const q=QUIZ[qi];
  box.innerHTML=`<p><b>سؤال ${qi+1} من ${QUIZ.length}:</b> ${q.q}</p>`+q.opts.map((o,i)=>`<button class="q-opt" onclick="answerQ(${i},this)">${o}</button>`).join('');
}
function answerQ(i,btn){
  const q=QUIZ[qi];
  $$('#quizBox .q-opt').forEach(b=>b.disabled=true);
  if(i===q.a){qs++;btn.classList.add('correct');}else{btn.classList.add('wrong');$$('#quizBox .q-opt')[q.a].classList.add('correct');}
  $('#quizScore').textContent=`النتيجة: ${qs} / ${QUIZ.length}`;
  qi++;
  setTimeout(showQ,1200);
}
$('#quizStart').onclick=startQuiz;

/* ---------- مجلة الأطفال ---------- */
const STORY=[
 'كان يا ما كان، في مدينة نجران الجميلة، ولدٌ صغير اسمه سعيد يحب أن يسأل عن كل شيء. وفي يومٍ مشمس قال لجده: «يا جدي، لماذا بيوتنا من الطين؟»',
 'ضحك الجد وقال: «تعال معي يا سعيد». ومشيا معاً حتى وصلا إلى قصرٍ كبير من الطين، واجهته بيضاء جميلة. قال الجد: «هذا قصر الإمارة، بُني من طين الوادي قبل زمن طويل».',
 'لمس سعيد الجدار وقال: «بارد في الصيف!». قال الجد: «نعم، الطين يحفظ البيت بارداً في الحر، ودافئاً في البرد. أجدادنا كانوا أذكياء!».',
 'وفي طريق العودة مرّا بالسوق، وشمّ سعيد رائحة القهوة العربية والهيل، وأكل تمراً حلواً. قال: «نجران أجمل مدينة!».',
 'وفي المساء جلس سعيد في المجلس، وسمع جده يحكي حكاية الأخدود، ونام وهو يحلم بقصر الطين والنخيل والوادي. والآن… ما رأيك أن تزور نجران مع أهلك؟ 🌴',
];
let sp=0;
function renderStory(){
  $('#storyPages').innerHTML=`<p>${STORY[sp]}</p>`;
  $('#storyCounter').textContent=`صفحة ${sp+1} من ${STORY.length}`;
  $('#storyPrev').disabled=sp===0; $('#storyNext').disabled=sp===STORY.length-1;
}
renderStory();
$('#storyPrev').onclick=()=>{if(sp>0){sp--;renderStory();}};
$('#storyNext').onclick=()=>{if(sp<STORY.length-1){sp++;renderStory();}};
$('#storyListen').onclick=e=>speak(STORY.join(' '),e.target);
const KIDS_QUIZ=[
 {q:'ما اسم المدينة التي نتحدث عنها؟',opts:['نجران','جدة','الدمام'],a:0},
 {q:'من ماذا تُبنى قصور نجران القديمة؟',opts:['الحديد','الطين','الزجاج'],a:1},
 {q:'ما اسم القرية الأثرية في نجران؟',opts:['الأخدود','العلا','الدرعية'],a:0},
 {q:'ماذا يُقدم مع القهوة العربية؟',opts:['التمر','الشوكولاتة','البطاطس'],a:0},
];
let kqi=0,kqs=0;
function startKidsQuiz(){kqi=0;kqs=0;$('#kidsQuizScore').textContent='';showKidsQ();}
function showKidsQ(){
  const box=$('#kidsQuizBox');
  if(kqi>=KIDS_QUIZ.length){
    box.innerHTML=`<h3>🎉 أحسنت يا بطل!</h3><p>جمعت <b>${kqs} من ${KIDS_QUIZ.length}</b></p><p class="stars">${'⭐'.repeat(kqs)||'⭐ حاول مرة أخرى!'}</p>`;
    return;
  }
  const q=KIDS_QUIZ[kqi];
  box.innerHTML=`<p><b>سؤال ${kqi+1}:</b> ${q.q}</p>`+q.opts.map((o,i)=>`<button class="q-opt" onclick="answerKidsQ(${i},this)">${o}</button>`).join('');
}
function answerKidsQ(i,btn){
  const q=KIDS_QUIZ[kqi];
  $$('#kidsQuizBox .q-opt').forEach(b=>b.disabled=true);
  if(i===q.a){kqs++;btn.classList.add('correct');}else{btn.classList.add('wrong');$$('#kidsQuizBox .q-opt')[q.a].classList.add('correct');}
  $('#kidsQuizScore').textContent=`⭐ ${kqs} / ${KIDS_QUIZ.length}`;
  kqi++; setTimeout(showKidsQ,1100);
}
$('#kidsQuizStart').onclick=startKidsQuiz;

/* ---------- الديوان ---------- */
const POEMS=[
 {title:'وادي نجران',note:'قصيدة عيّنة أصلية لهذا النموذج',verses:'يا وادي نجران يا دار الكرم والجود\nيا نخيلك ظلال ويا ترابك عود\nمن الأخدود حكاية ومن القصر شاهد\nيا نجران يا ديرة العز والجود'},
 {title:'قصر الطين',note:'قصيدة عيّنة أصلية لهذا النموذج',verses:'يا قصر الطين يا عالي البنيان\nجدرانك تحكي عن زمانٍ ومكان\nمن طين الوادي بنوك الأجداد\nوصرت رمزاً لنجران عبر الأزمان'},
 {title:'قهوة المجلس',note:'قصيدة عيّنة أصلية لهذا النموذج',verses:'دلة القهوة على النار تفوح\nوهيلها يعطّر مجلسنا كل يوم\nوالتمر النجراني حلو المذاق\nوضيوفنا أهل الكرم والعلوم'},
];
function renderPoems(){
  $('#poemTabs').innerHTML=POEMS.map((p,i)=>`<button class="chip-btn ${i===0?'active':''}" onclick="showPoem(${i},this)">${p.title}</button>`).join('');
  showPoem(0);
}
function showPoem(i,btn){
  $$('#poemTabs .chip-btn').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active'); else $$('#poemTabs .chip-btn')[0]?.classList.add('active');
  const p=POEMS[i];
  $('#poemCard').innerHTML=`<h3>✒️ ${p.title}</h3><div class="verses">${p.verses}</div>
  <p class="poem-note">${p.note} — وليست منسوبة لأي شاعر.</p>
  <button class="btn btn-ghost btn-sm" onclick="speak('${p.verses.replace(/\n/g,' ')}',this)">🔊 استمع للقصيدة</button>`;
}
renderPoems();

/* ---------- المهرجانات ---------- */
const EVENTS=[
 {name:'مهرجان نجران التراثي',date:'2027-02-15',d:'حِرف يدوية، أكلات شعبية، شعر وفنون — أكبر تجمع تراثي في المنطقة.',place:'متنزه الملك فهد — نجران'},
 {name:'موسم التمور النجرانية',date:'2027-08-20',d:'احتفال بموسم التمر: معارض للمنتجين ومسابقات وتذوق.',place:'سوق التمور — نجران'},
 {name:'ليالي الوادي الشتوية',date:'2026-12-20',d:'أمسيات شعرية وعروض فنية في أجواء شتاء نجران.',place:'وادي نجران'},
 {name:'مهرجان العسل والسدر',date:'2027-05-10',d:'معرض عسل السدر ومنتجات النحل المحلية مع ورش للأطفال.',place:'قصر الإمارة — الساحة الخارجية'},
];
function renderEvents(){
  const sorted=[...EVENTS].sort((a,b)=>a.date.localeCompare(b.date));
  $('#festivalList').innerHTML=sorted.map(e=>`
   <div class="card"><div class="card-body"><span class="tag">🎉 فعالية</span><h3>${e.name}</h3>
   <p class="ev-date">📅 ${new Date(e.date+'T00:00:00').toLocaleDateString('ar-SA',{year:'numeric',month:'long',day:'numeric'})}</p>
   <p>${e.d}</p><p class="muted">📍 ${e.place}</p>
   <div class="card-actions"><button class="btn btn-outline btn-sm" onclick="remindEvent('${e.name}')">🔔 ذكّرني قبلها</button></div></div></div>`).join('');
  const now=new Date();
  const next=sorted.find(e=>new Date(e.date+'T09:00:00')>now)||sorted[0];
  $('#nextEventName').textContent=next.name+' — '+new Date(next.date+'T00:00:00').toLocaleDateString('ar-SA',{month:'long',day:'numeric'});
  window.__nextEvent=new Date(next.date+'T09:00:00');
}
function remindEvent(name){
  const r=JSON.parse(localStorage.getItem('najran_reminders')||'[]');
  if(!r.includes(name)) r.push(name);
  localStorage.setItem('najran_reminders',JSON.stringify(r));
  toast('🔔 سنذكّرك بفعالية «'+name+'» (حُفظ محلياً في هذا النموذج)');
}
function tick(){
  const t=window.__nextEvent; if(!t) return;
  let diff=Math.max(0,t-new Date());
  const d=Math.floor(diff/86400000); diff%=86400000;
  const h=Math.floor(diff/3600000); diff%=3600000;
  const m=Math.floor(diff/60000); const s=Math.floor(diff%60000/1000);
  $('#cdD').textContent=d; $('#cdH').textContent=h; $('#cdM').textContent=m; $('#cdS').textContent=s;
}
renderEvents(); tick(); setInterval(tick,1000);

/* ---------- الجولات ---------- */
const TOURS=[
 {name:'جولة قصور الطين',img:'https://upload.wikimedia.org/wikipedia/commons/1/11/Imarah_Palace.jpg',price:120,dur:'4 ساعات',d:'قصر الإمارة والقرى الطينية القديمة مع مرشد محلي يروي الحكايات.',group:'حتى 10 أشخاص'},
 {name:'جولة الأخدود والوادي',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/AlUkhdood_Village_01.jpg/1280px-AlUkhdood_Village_01.jpg',price:150,dur:'5 ساعات',d:'قرية الأخدود الأثرية ثم نزهة على ضفاف وادي نجران والسد.',group:'حتى 8 أشخاص'},
 {name:'تجربة الضيافة النجرانية',img:'https://upload.wikimedia.org/wikipedia/commons/4/49/A_dallah_a_traditional_Arabic_coffee_pot_with_cups_and_coffee_beans.jpg',price:90,dur:'3 ساعات',d:'مجلس نجراني أصيل: قهوة عربية، تمر، مرقوق، وسوالف مع أهل الديرة.',group:'حتى 12 شخصاً'},
];
let currentTour=null;
$('#tourList').innerHTML=TOURS.map((t,i)=>`
 <div class="card"><img src="${t.img}" alt="${t.name}" loading="lazy" onerror="this.style.display='none'">
 <div class="card-body"><span class="tag">🧭 ${t.dur} • ${t.group}</span><h3>${t.name}</h3><p>${t.d}</p>
 <div class="shop-price"><span class="price">${t.price} ر.س <small class="muted">/ للشخص</small></span>
 <button class="btn btn-primary btn-sm" onclick="openBooking(${i})">احجز الآن</button></div></div></div>`).join('');
function openBooking(i){
  currentTour=TOURS[i];
  $('#bookingTitle').textContent='احجز: '+currentTour.name+' — '+currentTour.price+' ر.س/شخص';
  $('#bookingCard').hidden=false;
  $('#bookingCard').scrollIntoView({behavior:'smooth'});
}
function closeBooking(){ $('#bookingCard').hidden=true; }
$('#bookingForm').addEventListener('submit',e=>{
  e.preventDefault();
  const b={tour:currentTour.name,name:$('#bkName').value,date:$('#bkDate').value,guests:$('#bkGuests').value,phone:$('#bkPhone').value};
  const list=JSON.parse(localStorage.getItem('najran_bookings')||'[]'); list.push(b);
  localStorage.setItem('najran_bookings',JSON.stringify(list));
  const m=$('#bkMsg'); m.textContent='✅ تم استلام طلب حجزك التجريبي لجولة «'+b.tour+'» بتاريخ '+b.date+' — حُفظ على جهازك فقط، وسيتواصل معك المرشد (في النسخة الحقيقية).'; m.className='form-msg ok';
  e.target.reset();
});

/* ---------- المعالم ---------- */
const LANDMARKS=[
 {name:'قصر الإمارة',cat:'عمارة تاريخية',lat:17.4924,lon:44.1277,d:'قصر طيني تاريخي في قلب نجران، أبرز معالم العمارة النجرانية.'},
 {name:'قرية الأخدود الأثرية',cat:'موقع أثري',lat:17.4531,lon:44.0797,d:'موقع أثري عريق جنوب المدينة، ارتبط بقصة أصحاب الأخدود.'},
 {name:'قلعة نجران',cat:'قلعة تاريخية',lat:17.4930,lon:44.1340,d:'قلعة تشرف على المدينة، كانت حصناً لمراقبة طرق القوافل.'},
 {name:'سد وادي نجران',cat:'طبيعة',lat:17.4200,lon:44.0500,d:'سد على الوادي، مقصد للنزهات ومشاهدة الطبيعة والمياه.'},
 {name:'سوق نجران الشعبي',cat:'سوق تراثي',lat:17.4900,lon:44.1200,d:'سوق تقليدي للحِرف والبهارات والمنتجات المحلية.'},
 {name:'حديقة نجران النباتية',cat:'طبيعة',lat:17.5200,lon:44.1500,d:'حديقة نباتية تعرض نباتات المنطقة الصحراوية.'},
];
$('#landmarkList').innerHTML=LANDMARKS.map((l,i)=>`
 <button class="landmark-item" onclick="showLandmark(${i})"><span><b>${l.name}</b><br><span>${l.cat}</span></span><span>←</span></button>`).join('');
function showLandmark(i){
  const l=LANDMARKS[i];
  $('#lmTitle').textContent=l.name+' — '+l.cat;
  $('#lmBody').textContent=l.d;
  $('#lmMap').href=`https://www.google.com/maps?q=${l.lat},${l.lon}`;
  $('#landmarkDetail').hidden=false;
  $('#landmarkDetail').scrollIntoView({behavior:'smooth'});
}

/* ---------- المتجر ---------- */
const PRODUCTS=[
 {name:'عسل سدر نجراني — 500غ',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Selection_of_creamed_honey_jars_from_Europe.jpg/960px-Selection_of_creamed_honey_jars_from_Europe.jpg',price:180,old:220,d:'عسل سدر طبيعي من مناحل وادي نجران. (صورة توضيحية لعبوات عسل.)'},
 {name:'تمر نجراني فاخر — 1كغ',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Dates_%28Dobino%29.jpg/960px-Dates_%28Dobino%29.jpg',price:65,old:null,d:'تمر بلدي من نخيل نجران، مثالي مع القهوة العربية.'},
 {name:'دلة قهوة عربية تقليدية',img:'https://upload.wikimedia.org/wikipedia/commons/4/49/A_dallah_a_traditional_Arabic_coffee_pot_with_cups_and_coffee_beans.jpg',price:240,old:290,d:'دلة نحاسية تقليدية مع فناجين — رمز الضيافة النجرانية.'},
 {name:'سلة خوص نجرانية يدوية',img:'https://images.unsplash.com/photo-1547234935-80c7145ec969?w=1200&q=80',price:95,old:null,d:'سلة من سعف النخيل منسوجة يدوياً. (صورة تعبيرية.)'},
 {name:'مفرش سدو نجراني',img:'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?w=1200&q=80',price:150,old:null,d:'مفرش صوف منسوج على الطريقة التقليدية. (صورة تعبيرية لطبيعة صحراوية.)'},
 {name:'بهارات نجرانية مشكلة',img:'https://upload.wikimedia.org/wikipedia/commons/7/79/Botanical_garden_in_Najran_KSA.jpg',price:45,old:null,d:'خلطة بهارات المرقوق والجريش من أسواق نجران. (صورة توضيحية.)'},
];
let cart=JSON.parse(localStorage.getItem('najran_cart')||'[]');
$('#shopList').innerHTML=PRODUCTS.map((p,i)=>`
 <div class="card"><img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'">
 <div class="card-body"><h3>${p.name}</h3><p>${p.d}</p>
 <div class="shop-price"><span class="price">${p.price} ر.س ${p.old?`<small style="text-decoration:line-through;color:#999;font-size:.85rem">${p.old} ر.س</small>`:''}</span>
 ${p.old?'<span class="badge-sale">خصم</span>':''}</div>
 <div class="card-actions"><button class="btn btn-primary btn-sm" onclick="addToCart(${i})">🛒 أضف للسلة</button></div></div></div>`).join('');
function addToCart(i){
  cart.push(PRODUCTS[i].name);
  localStorage.setItem('najran_cart',JSON.stringify(cart));
  renderCart(); toast('✅ أُضيف «'+PRODUCTS[i].name+'» إلى السلة');
}
function renderCart(){
  $('#cartCount').textContent=cart.length;
  const counts={}; cart.forEach(n=>counts[n]=(counts[n]||0)+1);
  let total=0;
  $('#cartItems').innerHTML=Object.keys(counts).length?Object.keys(counts).map(n=>{
    const p=PRODUCTS.find(x=>x.name===n); total+=p.price*counts[n];
    return `<div class="cart-line"><span>${n} × ${counts[n]}</span><span>${p.price*counts[n]} ر.س <button onclick="removeFromCart('${n.replace(/'/g,"")}')" aria-label="حذف">🗑️</button></span></div>`;
  }).join(''):'<p class="muted">السلة فارغة.</p>';
  $('#cartTotal').textContent=total+' ر.س';
}
function removeFromCart(n){
  const idx=cart.indexOf(n); if(idx>-1) cart.splice(idx,1);
  localStorage.setItem('najran_cart',JSON.stringify(cart)); renderCart();
}
renderCart();
$('#cartBtn').onclick=()=>{$('#cartDrawer').hidden=false;};
$('#cartClose').onclick=()=>{$('#cartDrawer').hidden=true;};
$('#cartDrawer').addEventListener('click',e=>{if(e.target.id==='cartDrawer')e.target.hidden=true;});
$('#checkoutBtn').onclick=()=>{
  if(!cart.length){toast('السلة فارغة');return;}
  const m=$('#cartMsg'); m.textContent='✅ تم استلام طلبك التجريبي — حُفظ على جهازك فقط، ولا يوجد أي دفع حقيقي.'; m.className='form-msg ok';
  cart=[]; localStorage.setItem('najran_cart','[]'); renderCart();
};

/* ---------- المجتمع ---------- */
const ORAL=[
 {t:'«كيف كان سوق نجران قبل خمسين عاماً؟»',who:'رواية شفوية — مثال توضيحي',d:'حكاية عن الدكاكين الطينية، والدلالين، وأيام السوق الأسبوعي حين كان السوق مجلس المدينة.'},
 {t:'«بيوت الطين في الشتاء»',who:'رواية شفوية — مثال توضيحي',d:'ذكريات عن دفء بيوت الطين في ليالي الشتاء، واجتماع العائلة حول الموقد.'},
 {t:'«أول رحلة إلى الوادي»',who:'رواية شفوية — مثال توضيحي',d:'قصة عائلة نجرانية في نزهتها الأولى إلى وادي نجران بعد موسم المطر.'},
];
$('#oralList').innerHTML=ORAL.map(o=>`
 <div class="card"><div class="card-body"><span class="tag">🎙️ تاريخ شفوي</span><h3>${o.t}</h3><p>${o.d}</p><p class="muted">${o.who}</p>
 <div class="card-actions"><button class="btn btn-outline btn-sm" onclick="speak('${o.t} ${o.d}',this)">🔊 استمع للملخص</button></div></div></div>`).join('');
function renderUserStories(){
  const list=JSON.parse(localStorage.getItem('najran_stories')||'[]');
  $('#userStories').innerHTML=list.map(s=>`<div class="story-item"><b>${s.title}</b> <span class="muted">— ${s.name||'زائر'}</span><p>${s.text}</p></div>`).join('');
}
renderUserStories();
$('#storyForm').addEventListener('submit',e=>{
  e.preventDefault();
  const s={name:$('#stName').value.trim(),title:$('#stTitle').value.trim(),text:$('#stText').value.trim()};
  const list=JSON.parse(localStorage.getItem('najran_stories')||'[]'); list.unshift(s);
  localStorage.setItem('najran_stories',JSON.stringify(list));
  renderUserStories();
  const m=$('#stMsg'); m.textContent='✅ شكراً! حُفظت قصتك محلياً في هذا النموذج وظهرت أدناه.'; m.className='form-msg ok';
  e.target.reset();
});

/* ---------- القائمة ---------- */
$('#menuBtn').onclick=()=>$('#nav').classList.toggle('open');
$$('#nav a').forEach(a=>a.onclick=()=>$('#nav').classList.remove('open'));
