/* لوحة إدارة منصة نجران — لصاحب المنصة فقط.
   كل البيانات هنا محلية: تُقرأ من تخزين متصفح صاحب المنصة نفسه.
   لا خادم، ولا حسابات، ولا مصادقة من خادم — الرمز حماية محلية بسيطة على هذا الجهاز فقط. */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function read(k,def){try{const v=localStorage.getItem(k);return v?JSON.parse(v):def;}catch(e){return def;}}
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function toast(msg){const t=$('#toast');t.textContent=msg;t.hidden=false;setTimeout(()=>{t.hidden=true;},3200);}

/* ---------- الرمز (حماية محلية بسيطة) ---------- */
const PASS_KEY='najran_admin_pass_hash';
function hashPass(s){
  let h=5381;const str='najran-wadi|'+s;
  for(let i=0;i<str.length;i++){h=((h<<5)+h+str.charCodeAt(i))>>>0;}
  return 'h'+h.toString(16);
}
function sessionOn(){try{return sessionStorage.getItem('najran_admin_unlocked')==='1';}catch(e){return false;}}
function sessionSet(v){try{if(v){sessionStorage.setItem('najran_admin_unlocked','1');}else{sessionStorage.removeItem('najran_admin_unlocked');}}catch(e){}}

function showGate(){
  $('#dash').hidden=true;$('#gate').hidden=false;
  const has=!!localStorage.getItem(PASS_KEY);
  $('#setPassBox').hidden=has;
  $('#enterPassBox').hidden=!has;
}
function showDash(){
  $('#gate').hidden=true;$('#dash').hidden=false;
  renderAll();
}
$('#setPassForm').addEventListener('submit',e=>{
  e.preventDefault();
  const a=$('#newPass').value,b=$('#newPass2').value;
  if(a.length<4){$('#setPassMsg').textContent='الرمز قصير — اختر 4 أحرف أو أرقام على الأقل.';return;}
  if(a!==b){$('#setPassMsg').textContent='الرمزان غير متطابقين — أعد كتابتهما.';return;}
  localStorage.setItem(PASS_KEY,hashPass(a));
  sessionSet(true);
  toast('تم حفظ رمزك — أهلاً بك في لوحتك.');
  showDash();
});
$('#enterPassForm').addEventListener('submit',e=>{
  e.preventDefault();
  if(hashPass($('#passInput').value)===localStorage.getItem(PASS_KEY)){
    sessionSet(true);showDash();
  }else{
    $('#passMsg').textContent='الرمز غير صحيح — حاول مرة أخرى.';
  }
});
$('#resetPassBtn').addEventListener('click',()=>{
  if(!confirm('سيمسح هذا الرمز الحالي فقط، وستعيّن رمزاً جديداً. بيانات اللوحة تبقى كما هي. متابعة؟'))return;
  localStorage.removeItem(PASS_KEY);sessionSet(false);location.reload();
});
$('#logoutBtn').addEventListener('click',()=>{sessionSet(false);location.reload();});

/* ---------- المحتوى الأساسي (نسخة من بيانات الموقع العام، للعرض والإدارة) ---------- */
const IMARAH='https://upload.wikimedia.org/wikipedia/commons/1/11/Imarah_Palace.jpg';
const DALLAH='https://upload.wikimedia.org/wikipedia/commons/4/49/A_dallah_a_traditional_Arabic_coffee_pot_with_cups_and_coffee_beans.jpg';
const ERAS=[
 {id:'ancient',label:'من التاريخ القديم'},
 {id:'scholars',label:'العلماء والمشايخ'},
 {id:'poets',label:'الشعراء والأدباء'},
 {id:'leaders',label:'رواد وقادة'},
 {id:'modern',label:'شخصيات معاصرة'},
];
const BASE={
 articles:[
  {title:'قصر الإمارة في نجران: طينٌ يحكي حكاية الوادي',tag:'عمارة تراثية'},
  {title:'الأخدود: قرية أثرية تحكي قصة أصحاب الأخدود',tag:'آثار'},
  {title:'المرقوق والجريش: مائدة نجران في الشتاء',tag:'مطبخ نجراني'},
  {title:'وادي نجران: شريان الحياة الأخضر',tag:'طبيعة'},
 ],
 persons:[
  {name:'قس بن ساعدة الإيادي',era:'ancient',role:'حكيم وخطيب الجاهلية'},
  {name:'الحارث بن كعب (أريثاس)',era:'ancient',role:'زعيم أهل نجران في القرن السادس'},
  {name:'عبد يغوث بن الحارث الحارثي',era:'poets',role:'شاعر وفارس جاهلي'},
  {name:'بنيان بن مهذل الصقور',era:'poets',role:'شاعر شعبي نجراني'},
  {name:'حسين بن دوحان آل سالم',era:'poets',role:'شاعر شعبي نجراني'},
  {name:'الحسن اليامي',era:'modern',role:'مهاجم كرة القدم'},
  {name:'علي البليهي',era:'modern',role:'مدافع كرة القدم'},
  {name:'يوسف مسرحي',era:'modern',role:'عدّاء'},
 ],
 words:[
  {w:'أبشر',m:'حاضر، سأفعل'},{w:'مرحبا',m:'أهلاً وسهلاً (ترحيب حار)'},
  {w:'وش علومك؟',m:'كيف حالك؟ ما أخبارك؟'},{w:'ديرة',m:'البلد / المنطقة / الوطن'},
  {w:'مجلس',m:'مكان استقبال الضيوف'},{w:'سوالف',m:'أحاديث وقصص'},
  {w:'عزبة',m:'جلسة البر أو الرحلة'},{w:'هبّ',m:'جاء / أقبل بسرعة'},
  {w:'زين',m:'جميل / حسن'},{w:'تم',m:'حسناً / اتفقنا'},
  {w:'يا هلا',m:'ترحيب: يا أهلاً'},{w:'درب',m:'طريق'},
 ],
 tours:[
  {name:'جولة قصور الطين',price:120,dur:'4 ساعات'},
  {name:'جولة الأخدود والوادي',price:150,dur:'5 ساعات'},
  {name:'تجربة الضيافة النجرانية',price:90,dur:'3 ساعات'},
 ],
 products:[
  {name:'عسل سدر نجراني — 500غ',price:180},
  {name:'تمر نجراني فاخر — 1كغ',price:65},
  {name:'دلة قهوة عربية تقليدية',price:240},
 ],
};

/* ---------- أدوات إدارة المحتوى ---------- */
function added(key){return read(key,[]);}
function deleted(key){return read(key,[]);}
function listItems(cfg){
  const base=cfg.base.filter(x=>!deleted(cfg.delKey).includes(x[cfg.match]));
  return base.concat(added(cfg.addKey));
}
function countItems(cfg){return listItems(cfg).length;}
function removeItem(cfg,matchValue){
  const add=added(cfg.addKey).filter(x=>x[cfg.match]!==matchValue);
  if(add.length!==added(cfg.addKey).length){store(cfg.addKey,add);return;}
  const del=deleted(cfg.delKey);
  if(!del.includes(matchValue)){del.push(matchValue);store(cfg.delKey,del);}
}
function addItem(cfg,item){
  const add=added(cfg.addKey);
  if(add.some(x=>x[cfg.match]===item[cfg.match])){toast('هذا العنصر موجود بالفعل.');return false;}
  add.push(item);store(cfg.addKey,add);return true;
}

const SECTIONS=[
 {key:'articles',addKey:'najran_added_articles',delKey:'najran_deleted_articles',match:'title',base:BASE.articles,
  label:x=>esc(x.title),sub:x=>esc(x.tag||''),
  build:()=>({title:$('#f-articles-title').value.trim(),tag:$('#f-articles-tag').value.trim()||'عام',
    meta:$('#f-articles-meta').value.trim()||'فريق التحرير',
    img:$('#f-articles-img').value.trim()||IMARAH,
    body:$('#f-articles-body').value.split('\n').map(s=>s.trim()).filter(Boolean)}),
  valid:item=>!!item.title&&item.body.length>0,validMsg:'اكتب عنوان المقال وفقرة واحدة على الأقل.'},
 {key:'persons',addKey:'najran_added_persons',delKey:'najran_deleted_persons',match:'name',base:BASE.persons,
  label:x=>esc(x.name),sub:x=>esc((ERAS.find(e=>e.id===x.era)||{}).label||x.era)+' — '+esc(x.role||''),
  build:()=>({era:$('#f-persons-era').value,name:$('#f-persons-name').value.trim(),
    role:$('#f-persons-role').value.trim()||'شخصية نجرانية',
    initial:$('#f-persons-name').value.trim().charAt(0),
    src:$('#f-persons-src').value.trim()||'إضافة صاحب المنصة — بانتظار التوثيق الكامل',
    bio:$('#f-persons-bio').value.trim()||'بانتظار النبذة الموثقة.'}),
  valid:item=>!!item.name,validMsg:'اكتب اسم الشخصية.'},
 {key:'words',addKey:'najran_added_words',delKey:'najran_deleted_words',match:'w',base:BASE.words,
  label:x=>esc(x.w),sub:x=>esc(x.m||''),
  build:()=>({w:$('#f-words-w').value.trim(),m:$('#f-words-m').value.trim(),ex:$('#f-words-ex').value.trim()||''}),
  valid:item=>!!item.w&&!!item.m,validMsg:'اكتب الكلمة ومعناها.'},
 {key:'tours',addKey:'najran_added_tours',delKey:'najran_deleted_tours',match:'name',base:BASE.tours,
  label:x=>esc(x.name),sub:x=>esc('تبدأ من '+x.price+' ر.س — '+esc(x.dur||'')),
  build:()=>({name:$('#f-tours-name').value.trim(),price:Number($('#f-tours-price').value)||0,
    dur:$('#f-tours-dur').value.trim()||'',group:$('#f-tours-group').value.trim()||'حسب الاتفاق',
    d:$('#f-tours-d').value.trim()||'',img:IMARAH}),
  valid:item=>!!item.name,validMsg:'اكتب اسم الجولة.'},
 {key:'products',addKey:'najran_added_products',delKey:'najran_deleted_products',match:'name',base:BASE.products,
  label:x=>esc(x.name),sub:x=>esc(x.price+' ر.س'),
  build:()=>({name:$('#f-products-name').value.trim(),price:Number($('#f-products-price').value)||0,
    img:$('#f-products-img').value.trim()||DALLAH,old:null,d:$('#f-products-d').value.trim()||''}),
  valid:item=>!!item.name,validMsg:'اكتب اسم المنتج.'},
];
const editing={}; /* key -> matchValue being edited */

function renderContent(){
  SECTIONS.forEach(cfg=>{
    const box=$('#list-'+cfg.key);
    const items=listItems(cfg);
    box.innerHTML=items.length?items.map(x=>`
      <div class="admin-row"><div><b>${cfg.label(x)}</b><span class="muted"> ${cfg.sub(x)}</span></div>
      <div class="row-btns">
        <button class="btn btn-outline btn-sm" data-edit="${esc(x[cfg.match])}" data-sec="${cfg.key}">تعديل</button>
        <button class="btn btn-outline btn-sm" data-del="${esc(x[cfg.match])}" data-sec="${cfg.key}">حذف</button>
      </div></div>`).join(''):'<p class="muted">لا عناصر بعد.</p>';
  });
  $$('#dash [data-del]').forEach(b=>b.onclick=()=>{
    const cfg=SECTIONS.find(s=>s.key===b.dataset.sec);
    if(!confirm('حذف «'+b.dataset.del+'» من العرض في الموقع؟'))return;
    removeItem(cfg,b.dataset.del);renderAll();toast('تم الحذف.');
  });
  $$('#dash [data-edit]').forEach(b=>b.onclick=()=>{
    const cfg=SECTIONS.find(s=>s.key===b.dataset.sec);
    const item=listItems(cfg).find(x=>x[cfg.match]===b.dataset.edit);
    if(!item)return;
    editing[cfg.key]=b.dataset.edit;
    fillForm(cfg,item);
    $('#form-'+cfg.key).scrollIntoView({behavior:'smooth'});
    toast('عدّل الحقول ثم اضغط «حفظ» — سيُستبدل العنصر القديم بالجديد.');
  });
}
function fillForm(cfg,item){
  const map={
    articles:()=>{$('#f-articles-title').value=item.title||'';$('#f-articles-tag').value=item.tag||'';$('#f-articles-meta').value=item.meta||'';$('#f-articles-img').value=item.img||'';$('#f-articles-body').value=(item.body||[]).join('\n');},
    persons:()=>{$('#f-persons-name').value=item.name||'';$('#f-persons-era').value=item.era||'modern';$('#f-persons-role').value=item.role||'';$('#f-persons-src').value=item.src||'';$('#f-persons-bio').value=item.bio||'';},
    words:()=>{$('#f-words-w').value=item.w||'';$('#f-words-m').value=item.m||'';$('#f-words-ex').value=item.ex||'';},
    tours:()=>{$('#f-tours-name').value=item.name||'';$('#f-tours-price').value=item.price||'';$('#f-tours-dur').value=item.dur||'';$('#f-tours-group').value=item.group||'';$('#f-tours-d').value=item.d||'';},
    products:()=>{$('#f-products-name').value=item.name||'';$('#f-products-price').value=item.price||'';$('#f-products-img').value=item.img||'';$('#f-products-d').value=item.d||'';},
  };
  (map[cfg.key]||(()=>{}))();
}
SECTIONS.forEach(cfg=>{
  $('#form-'+cfg.key).addEventListener('submit',e=>{
    e.preventDefault();
    const item=cfg.build();
    if(!cfg.valid(item)){ $('#msg-'+cfg.key).textContent=cfg.validMsg; return; }
    if(editing[cfg.key]){ removeItem(cfg,editing[cfg.key]); delete editing[cfg.key]; }
    if(!addItem(cfg,item))return;
    $('#msg-'+cfg.key).textContent='تم الحفظ — يظهر الآن في الموقع العام على هذا الجهاز.';
    $('#msg-'+cfg.key).className='form-msg ok';
    e.target.reset();
    renderAll();
  });
});

/* ---------- نظرة عامة ---------- */
function renderStats(){
  const s=[
   {n:countItems(SECTIONS[0]),l:'مقالات منشورة',s:'في الموقع العام'},
   {n:countItems(SECTIONS[1]),l:'شخصيات نجران',s:'موثقة + مضافة منك'},
   {n:read('najran_nominations',[]).length,l:'ترشيحات بانتظارك',s:'شخصيات يرشحها الناس'},
   {n:read('najran_news',[]).length,l:'مشتركو البريد اليومي',s:'بريد إلكتروني'},
   {n:read('najran_bookings',[]).length,l:'طلبات حجز الجولات',s:'من نموذج الحجز'},
   {n:read('najran_orders',[]).length,l:'طلبات المتجر',s:'من إتمام الطلب'},
   {n:read('najran_stories',[]).length,l:'قصص المجتمع',s:'شاركها أهل نجران'},
   {n:countItems(SECTIONS[3])+countItems(SECTIONS[4]),l:'جولات + منتجات',s:'عروضك الحالية'},
  ];
  $('#statGrid').innerHTML=s.map(x=>`
    <div class="stat-card"><b>${x.n}</b><span>${x.l}</span><small>${x.s}</small></div>`).join('');
}

/* ---------- قائمة ما تملأ بعد ---------- */
const CHECKLIST=[
 {id:'pod1',t:'سجّل الحلقة 1 من بودكاست «سوالف نجران» بصوت بشري'},
 {id:'pod2',t:'سجّل الحلقة 2 — العمارة الطينية'},
 {id:'pod3',t:'سجّل الحلقة 3 — من لهجة الوادي'},
 {id:'words',t:'سجّل كلمات اللهجة (12 كلمة) بصوت نجراني'},
 {id:'scholars',t:'وثّق شخصية من فئة العلماء والمشايخ'},
 {id:'leaders',t:'وثّق شخصية من فئة رواد وقادة'},
 {id:'tourprice',t:'حدّد الأسعار النهائية للجولات مع المرشدين'},
 {id:'shopprice',t:'حدّد أسعار المنتجات النهائية مع المنتجين'},
 {id:'family',t:'أضف صفحة عائلة من عوائل الوادي'},
];
function renderChecklist(){
  const done=read('najran_admin_checklist',{});
  $('#checklist').innerHTML=CHECKLIST.map(c=>`
    <li><label><input type="checkbox" data-check="${c.id}" ${done[c.id]?'checked':''}> <span>${c.t}</span></label></li>`).join('');
  $$('#checklist [data-check]').forEach(cb=>cb.onchange=()=>{
    const d=read('najran_admin_checklist',{}); d[cb.dataset.check]=cb.checked; store('najran_admin_checklist',d);
  });
}

/* ---------- بريد الترشيحات ---------- */
function renderNominations(){
  const list=read('najran_nominations',[]);
  $('#nomInbox').innerHTML=list.length?list.map((n,i)=>`
    <div class="nom-item admin-nom"><div>
      <b>${esc(n.name)}</b> <span class="badge-pending">بانتظار التوثيق</span>
      <p>${esc(n.why)}</p>
      <p class="muted">الفئة: ${esc((ERAS.find(e=>e.id===n.era)||{}).label||n.era)} — رشّحها: ${esc(n.by||'زائر')}${n.contact?' — للتواصل: '+esc(n.contact):''}</p>
    </div>
    <div class="row-btns">
      <button class="btn btn-primary btn-sm" data-approve="${i}">قبول ونشر</button>
      <button class="btn btn-outline btn-sm" data-reject="${i}">رفض</button>
    </div></div>`).join(''):'<p class="muted">لا ترشيحات بانتظارك الآن — حين يرشّح أحد شخصية من الموقع، تظهر هنا.</p>';
  $$('#nomInbox [data-approve]').forEach(b=>b.onclick=()=>{
    const n=read('najran_nominations',[])[Number(b.dataset.approve)];
    if(!n)return;
    const person={era:n.era,name:n.name,role:'شخصية مرشحة من المجتمع',
      initial:n.name.trim().charAt(0),
      src:'ترشيح مجتمع — بانتظار التوثيق الكامل',
      bio:n.why,pending:true};
    const add=added('najran_added_persons');
    if(!add.some(x=>x.name===person.name)){add.push(person);store('najran_added_persons',add);}
    const approved=read('najran_nominations_approved',[]);
    approved.unshift({name:n.name,era:n.era,by:n.by,date:new Date().toISOString().slice(0,10)});
    store('najran_nominations_approved',approved);
    const rest=read('najran_nominations',[]).filter((_,i)=>i!==Number(b.dataset.approve));
    store('najran_nominations',rest);
    renderAll();
    toast('قُبل ترشيح «'+n.name+'» — ظهر الآن في الموقع العام بشارة «بانتظار التوثيق» حتى تُوثَّق.');
  });
  $$('#nomInbox [data-reject]').forEach(b=>b.onclick=()=>{
    const list2=read('najran_nominations',[]);
    const n=list2[Number(b.dataset.reject)];
    if(!n)return;
    if(!confirm('رفض ترشيح «'+n.name+'» وحذفه نهائياً؟'))return;
    list2.splice(Number(b.dataset.reject),1);store('najran_nominations',list2);renderAll();toast('تم رفض الترشيح وحذفه.');
  });
  const ap=read('najran_nominations_approved',[]);
  $('#approvedList').innerHTML=ap.length?ap.map(a=>`
    <div class="nom-item"><b>${esc(a.name)}</b> <span class="badge-verified">منشورة — بانتظار التوثيق</span>
    <p class="muted">الفئة: ${esc((ERAS.find(e=>e.id===a.era)||{}).label||a.era)} — رشّحها: ${esc(a.by||'زائر')} — قُبلت بتاريخ ${esc(a.date||'')}</p></div>`).join('')
    :'<p class="muted">لم تقبل أي ترشيحات بعد.</p>';
}

/* ---------- صناديق الوارد ---------- */
function tableHTML(headers,rows,emptyMsg){
  if(!rows.length)return '<p class="muted">'+emptyMsg+'</p>';
  return '<div class="demo-table-wrap"><table class="admin-table"><thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function renderInbox(){
  const bookings=read('najran_bookings',[]);
  $('#bookingsBox').innerHTML=tableHTML(['الجولة','الاسم','التاريخ','الضيوف','الجوال'],
    bookings.map(b=>[esc(b.tour),esc(b.name),esc(b.date),esc(b.guests),esc(b.phone||'—')]),
    'لا طلبات حجز بعد — حين يحجز زائر جولة من الموقع، يظهر طلبه هنا.')+
    (bookings.length?'<button class="btn btn-outline btn-sm" id="clearBookings">مسح الحجوزات</button>':'');
  const cb=$('#clearBookings'); if(cb)cb.onclick=()=>{if(confirm('مسح كل الحجوزات من هذا المتصفح؟')){store('najran_bookings',[]);renderAll();}};

  const orders=read('najran_orders',[]);
  $('#ordersBox').innerHTML=tableHTML(['الطلب','الإجمالي','التاريخ','الحالة'],
    orders.map(o=>[esc((o.items||[]).join('، ')),esc(o.total+' ر.س'),esc(o.date||''),esc(o.status||'جديد')]),
    'لا طلبات متجر بعد — حين يتم زائر طلباً من السلة، يظهر هنا.')+
    (orders.length?'<button class="btn btn-outline btn-sm" id="clearOrders">مسح الطلبات</button>':'');
  const co=$('#clearOrders'); if(co)co.onclick=()=>{if(confirm('مسح كل طلبات المتجر من هذا المتصفح؟')){store('najran_orders',[]);renderAll();}};

  const news=read('najran_news',[]);
  $('#newsBox').innerHTML=tableHTML(['البريد الإلكتروني'],
    news.map(e=>[esc(e)]),'لا مشتركين بعد.')+
    (news.length?'<button class="btn btn-outline btn-sm" id="clearNews">مسح المشتركين</button>':'');
  const cn=$('#clearNews'); if(cn)cn.onclick=()=>{if(confirm('مسح كل مشتركي البريد من هذا المتصفح؟')){store('najran_news',[]);renderAll();}};

  const stories=read('najran_stories',[]);
  $('#storiesBox').innerHTML=tableHTML(['العنوان','الكاتب','القصة'],
    stories.map(s=>[esc(s.title),esc(s.name||'زائر'),esc(s.text)]),
    'لا قصص مشاركة بعد.')+
    (stories.length?'<button class="btn btn-outline btn-sm" id="clearStories">مسح القصص</button>':'');
  const cs=$('#clearStories'); if(cs)cs.onclick=()=>{if(confirm('مسح كل قصص المجتمع من هذا المتصفح؟')){store('najran_stories',[]);renderAll();}};

  const rem=read('najran_reminders',[]);
  $('#remindersBox').innerHTML=rem.length?'<p>'+rem.map(r=>'• '+esc(r)).join('<br>')+'</p>':'<p class="muted">لا تذكيرات بعد — حين يطلب زائر التذكير بفعالية، يظهر اسمه هنا.</p>';
}

/* ---------- تصدير ومسح ---------- */
$('#exportBtn').addEventListener('click',()=>{
  const data={};
  for(let i=0;i<localStorage.length;i++){
    const k=localStorage.key(i);
    if(k&&k.indexOf('najran_')===0&&k!==PASS_KEY){data[k]=read(k,null);}
  }
  data._note='بيانات لوحة إدارة منصة نجران — تصدير من متصفح صاحب المنصة.';
  data._exported_at=new Date().toISOString();
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download='najran-admin-data.json';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  toast('تم تصدير البيانات كملف JSON.');
});
$('#clearAllBtn').addEventListener('click',()=>{
  if(!confirm('سيُمسح كل شيء من اللوحة في هذا المتصفح: الترشيحات والحجوزات والطلبات والقصص والمشتركون وإضافاتك وقائمتك. متابعة؟'))return;
  const keys=[];
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.indexOf('najran_')===0&&k!==PASS_KEY)keys.push(k);}
  keys.forEach(k=>localStorage.removeItem(k));
  renderAll();toast('تم مسح كل بيانات اللوحة من هذا المتصفح.');
});

/* ---------- تشغيل ---------- */
function renderAll(){
  renderStats();renderChecklist();renderNominations();renderContent();renderInbox();
}
if(sessionOn()){showDash();}else{showGate();}
