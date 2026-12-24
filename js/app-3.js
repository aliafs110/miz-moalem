 ["Teaching Young Language Learners","Annamaria Pinter، انتشارات آکسفورد","نظریه و عمل، بسیار کاربردی"],
 ["The Routledge Handbook of Teaching English to Young Learners","Garton و Copland (۲۰۱۹)","مرجع پژوهشی جامع و به‌روز"],
 ["The TKT Course: Young Learners Module","Kate Gregson، کمبریج","آمادگی آزمون TKT کودکان"],
 ["Multiple Intelligences in the Classroom","Thomas Armstrong","کاربرد عملی هوش‌های چندگانه در کلاس"],
 ["Frames of Mind","Howard Gardner","کتاب اصلی نظریه‌ی هوش‌های چندگانه"],
 ["The Whole-Brain Child","Daniel Siegel و Tina Payne Bryson","مغز و هیجان کودک به زبان ساده"],
 ["The Absorbent Mind","Maria Montessori","فلسفه‌ی مونته‌سوری از زبان خودش"]
];

function pdState(){ try{ return JSON.parse(localStorage.getItem("pd")||"null")||{week:0,done:{},days:{},journal:""}; }catch(e){ return {week:0,done:{},days:{},journal:""}; } }
function pdSave(s){ try{ localStorage.setItem("pd",JSON.stringify(s)); }catch(e){} }
function todayKey(){ const d=new Date(); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); }
function viewGrowth(){
 const s = pdState(); s.port=s.port||{}; s.rub=s.rub||{}; const w = PD_WEEKS[s.week]||PD_WEEKS[0]; const tk=todayKey(); const td=s.days[tk]||{}; const DAYS=PD_DAYS_BY_WD[new Date().getDay()]||PD_DAYS; const pf=s.port[s.week]||{};
 const streak = Object.keys(s.days).filter(k=>Object.values(s.days[k]).filter(Boolean).length>=3).length;
 const doneW = Object.values(s.done).filter(Boolean).length;
 return `<h2>🎓 رشد حرفه‌ای من</h2><p class="lead">برنامه‌ی ۱۲ هفته‌ای برای معلمی با ۴ تا ۵ سال تجربه: روزی ۳۰ دقیقه مطالعه، تمرین در کلاس و بازتاب. پیشرفت شما روی همین گوشی ذخیره می‌شود.</p>
 <div class="facts"><div class="fact"><b>هفته‌ی فعلی</b>${faN(s.week+1)} از ۱۲</div><div class="fact"><b>هفته‌های کامل‌شده</b>${faN(doneW)}</div><div class="fact"><b>روزهای فعال</b>${faN(streak)} روز</div></div>
 <div class="card tint" style="--c:#e86a4f"><h3 style="margin-top:0">☀️ ۳۰ دقیقه‌ی امروز</h3>
<p style="font-size:13px;color:var(--muted);margin:0">کارهای امروز (${FA_WD[new Date().getDay()]}) هر روز هفته فرق می‌کند.</p>
 ${DAYS.map((d,i)=>`<label style="display:flex;gap:8px;align-items:flex-start;font-weight:400;margin:8px 0"><input type="checkbox" data-pdday="${i}" ${td[i]?"checked":""} style="margin-top:7px"><span>${d[0]} <b>${d[1]}:</b> ${esc(d[2])}${/اخبار/.test(d[2])?` · <a class="src" href="#news">برو به اخبار روز</a>`:""}${/طرح درس/.test(d[2])?` · <a class="src" href="#class">برو به کلاس من</a>`:""}</span></label>`).join("")}</div>
 <div class="card tint" style="--c:#3d8bfd"><h3 style="margin-top:0">📅 هفته‌ی ${faN(s.week+1)}: ${esc(w.t)}</h3><p><b>🎯 هدف:</b> ${esc(w.goal)}</p>
 <h4>📖 منابع این هفته</h4>${w.links.map(l=>`<div class="act">${linkA(l[0],l[1])}</div>`).join("")}
 <h4>🧪 تمرین در کلاس</h4><p>${esc(w.practice)}</p><h4>🪞 سؤال بازتاب</h4><p>${esc(w.reflect)}</p>
 <h4>🗂️ پورتفولیوی این هفته</h4>
 ${[["pre","قبل: الان درباره‌ی این موضوع چه می‌دانم و انتظارم چیست؟"],["output","خروجی: در کلاس چه کردم و چه شد؟"],["evidence","شاهد: چه چیزی جمع کردم؟ (عکس وسایل، کار بچه‌ها بدون چهره، یادداشت مشاهده)"],["post","بعد: حالا چه می‌دانم؟ جواب سؤال بازتاب"]].map(([k,l])=>`<label style="font-weight:400;font-size:14px">${l}</label><textarea data-pdport="${k}" style="min-height:60px">${esc(pf[k]||"")}</textarea>`).join("")}
 ${w.rubric?`<h4>✅ چک‌لیست «I can» (هفته‌ی ${faN(s.week+1)})</h4><p style="font-size:13px;color:var(--muted);margin:0">به هر جمله از ۱ (هنوز نه) تا ۳ (بیشتر وقت‌ها) نمره بدهید. هفته‌های ۱، ۶ و ۱۲ تکرار می‌شود تا پیشرفتتان را ببینید.</p>${PD_RUBRIC.map((q,i)=>{const v=(s.rub[s.week]||{})[i]||0;return `<div class="act"><div style="font-size:14px">${esc(q)}</div><div class="chips">${[1,2,3].map(n=>`<button class="chip ${v===n?"on":""}" data-pdrub="${i}_${n}">${faN(n)}</button>`).join("")}</div></div>`;}).join("")}${[0,5,11].filter(x=>s.rub[x]).length>1?`<p style="font-size:14px">📈 مجموع: ${[0,5,11].filter(x=>s.rub[x]).map(x=>`هفته‌ی ${faN(x+1)}: ${faN(Object.values(s.rub[x]).reduce((a,b)=>a+b,0))} از ${faN(24)}`).join(" · ")}</p>`:""}`:""}
 <label style="font-weight:400"><input type="checkbox" data-pdweek="${s.week}" ${s.done[s.week]?"checked":""}> این هفته را کامل کردم</label>
 <div><button class="ghost" id="pdPrev" ${s.week===0?"disabled":""}>→ هفته‌ی قبل</button><button class="ghost" id="pdNext" ${s.week===11?"disabled":""}>هفته‌ی بعد ←</button></div></div>
 <div class="card"><h3 style="margin-top:0">📝 دفتر بازتاب من</h3><textarea id="pdJournal" placeholder="هر روز یکی دو خط بنویسید…">${esc(s.journal||"")}</textarea><button class="ghost" id="pdExport">📤 خروجی کل پورتفولیو (کپی متن)</button></div>
 <div class="card tint" style="--c:#2fb380"><h3 style="margin-top:0">👭 تنها نباشید</h3><p style="font-size:14px;margin:0">یک یا دو همکار پیدا کنید (گروه تلگرامی یا واتساپی معلمان زبان کودک) و هفته‌ای یک بار تجربه‌ی تمرین هفته را با هم در میان بگذارید. یادگیری با همکار خیلی ماندگارتر است.</p></div>
 <h3>🗺️ کل مسیر ۱۲ هفته</h3>
 ${PD_WEEKS.map((x,i)=>`<details ${i===s.week?"open":""}><summary>${s.done[i]?"✅":"⬜"} هفته‌ی ${faN(i+1)}: ${esc(x.t)}</summary><div><p>${esc(x.goal)}</p>${x.links.map(l=>`<div class="act">${linkA(l[0],l[1])}</div>`).join("")}<p style="font-size:14px"><b>تمرین:</b> ${esc(x.practice)}</p><p style="font-size:14px"><b>بازتاب:</b> ${esc(x.reflect)}</p></div></details>`).join("")}
 <h3>📚 کتابخانه‌ی حرفه‌ای</h3>
 <div class="card"><h4 style="margin-top:0">📕 کتاب‌های کلیدی</h4>${PD_BOOKS.map(b=>`<div class="act"><div class="t en" style="text-align:left">${esc(b[0])}</div><p style="font-size:14px">${esc(b[1])} · ${esc(b[2])}</p></div>`).join("")}</div>
 <div class="card"><h4 style="margin-top:0">🎓 دوره‌ها و مدرک‌ها</h4>
 <div class="act">${linkA("British Council TeachingEnglish ـ دوره‌های رایگان آنلاین معلم","https://www.teachingenglish.org.uk/professional-development/teachers")}<p style="font-size:14px">دوره‌های خودآموز ۹ تا ۱۲ ساعته، وبینار و مقاله.</p></div>
 <div class="act">${linkA("Cambridge TKT (شامل ماژول Young Learners)","https://www.cambridgeenglish.org/teaching-english/teaching-qualifications/tkt/")}<p style="font-size:14px">مدرک تخصصی کمبریج. ماژول کودکان برای سنین ۶ تا ۱۲ سال طراحی شده؛ برای پیش‌دبستانی هم مفید است ولی همه‌اش مستقیم به کلاس ۳ تا ۵ ساله‌ها مربوط نیست.</p></div>
 <div class="act">${linkA("مکتب‌خونه ـ دوره‌های فارسی","https://maktabkhooneh.org/")}<p style="font-size:14px">بدون فیلترشکن باز می‌شود. «آموزش زبان کودک» یا «روانشناسی کودک» را جستجو کنید.</p></div>
 <div class="act">${linkA("فرادرس ـ دوره‌های فارسی","https://faradars.org/")}</div>
 <div class="act">${linkA("آپارات ـ نمونه‌ی تدریس زبان کودک",aparat("تدریس زبان انگلیسی کودکان"))}</div></div>
 <p style="font-size:13px;color:var(--muted)">📕 ترجمه‌ی فارسی کتاب‌های بالا را در طاقچه یا فیدیبو جستجو کنید؛ بعضی‌شان ترجمه شده‌اند.</p>
 <div class="card"><h4 style="margin-top:0">🌐 سایت‌هایی که مرتب سر بزنید</h4>
 ${[["Harvard ـ مرکز رشد کودک","https://developingchild.harvard.edu/"],["NAEYC","https://www.naeyc.org/"],["Edutopia","https://www.edutopia.org/"],["British Council TeachingEnglish","https://www.teachingenglish.org.uk/"],["Project Zero ـ هاروارد (گاردنر)","https://pz.harvard.edu/"],["MES English ـ منابع چاپی رایگان","https://mes-english.com/"]].map(l=>`<div class="act">${linkA(l[0],l[1])}</div>`).join("")}</div>`;
}


/* ---------- view: آهنگ‌ها ---------- */
function viewSongs(){
 const byTheme = Object.entries(THEMES).map(([k,t])=>`<div class="act"><div class="t">${t.ic} ${esc(t.fa)}</div><p>${t.songs.map(songLink).join(" · ")}</p></div>`).join("");
 return `<h2>🎵 آهنگ‌ها</h2><p class="lead">آهنگ‌های کلاسیک و پرکاربرد کلاس زبان کودک. روی هر کدام بزنید تا نسخه‌های آن در یوتیوب باز شود.</p>
 <div class="warn">برای استفاده‌ی بدون اینترنت در کلاس، آهنگ‌ها را از راه‌های قانونی ذخیره کنید، مثل امکان دانلود داخل اپ یوتیوب یا اپ‌های رسمی کانال‌های آهنگ کودک. یوتیوب در ایران فیلتر است و برای باز شدن لینک‌ها ممکن است فیلترشکن لازم باشد.</div>
 <div class="card"><h3 style="margin-top:0">⭐ روتین هر جلسه</h3>${["hello","cleanup","goodbye"].map(k=>`<div class="act">${songLink(k)} <span style="font-size:13px;color:var(--muted)">${esc(SONGS[k].use)}</span></div>`).join("")}</div>
 <div class="card"><h3 style="margin-top:0">📚 همه‌ی آهنگ‌ها</h3><div class="tablewrap"><table><tr><th>آهنگ</th><th>کاربرد</th><th>سن</th></tr>${Object.keys(SONGS).map(k=>`<tr><td>${songLink(k)}</td><td>${esc(SONGS[k].use)}</td><td>${SONGS[k].age}</td></tr>`).join("")}</table></div></div>
 <div class="card"><h3 style="margin-top:0">🗂️ بر اساس موضوع درس</h3>${byTheme}</div>
 <div class="card"><h3 style="margin-top:0">💡 نکته‌های استفاده از آهنگ</h3><ul class="clean do"><li>هر آهنگ را چند جلسه پشت سر هم تکرار کنید. بچه‌ها با تکرار حفظ می‌کنند.</li><li>همیشه با حرکت بخوانید (هوش بدنی و موسیقیایی با هم).</li><li>اول آهسته بخوانید، بعد تند کنید تا هیجان بیشتر شود.</li><li>آهنگ‌های ثابت سلام و خداحافظی به بچه‌های اوتیسم و مضطرب امنیت می‌دهد.</li><li>برای بچه‌های حساس به صدا، صدای پخش را کم نگه دارید.</li></ul></div>`;
}

/* ---------- view: اخبار روز ---------- */
let NEWS = null, NEWS_ERR = false, newsTopic = "all";
function loadNews(){
 if(NEWS || NEWS_ERR) return;
 fetch("news.json",{cache:"no-store"}).then(r=>{ if(!r.ok) throw 0; return r.json(); }).then(j=>{ NEWS=j; if(location.hash==="#news") route(); }).catch(()=>{ NEWS_ERR=true; if(location.hash==="#news") route(); });
}
function viewNews(){
 loadNews();
 const head = `<h2>🗞️ اخبار و مقاله‌های روز</h2><p class="lead">هر روز صبح به‌طور خودکار تازه‌ترین خبرها و مقاله‌های دنیا درباره‌ی آموزش کودک، گاردنر، رویکردهای آموزشی و نیازهای ویژه اینجا جمع می‌شود.</p>`;
 if(NEWS_ERR) return head + `<div class="warn">اخبار روز در نسخه‌ی نصب‌شده روی گوشی نمایش داده می‌شود (بعد از راه‌اندازی به‌روزرسانی خودکار). در این پیش‌نمایش، فایل اخبار هنوز وجود ندارد.</div>`;
 if(!NEWS) return head + `<div class="out">در حال بارگذاری…</div>`;
 const items = (NEWS.items||[]);
 if(!items.length) return head + `<div class="warn">هنوز اولین به‌روزرسانی انجام نشده. فردا صبح دوباره سر بزنید.</div>`;
 const topics = uniq(items.map(i=>i.topic).filter(Boolean));
 const list = items.filter(i=>newsTopic==="all"||i.topic===newsTopic);
 const tr = u=>"https://translate.google.com/translate?sl=en&tl=fa&u="+encodeURIComponent(u);
 return head + `<p style="font-size:13px;color:var(--muted)">آخرین به‌روزرسانی: ${esc(NEWS.updated_fa||NEWS.updated||"")}</p>
 <div class="chips"><button class="chip ${newsTopic==="all"?"on":""}" data-topic="all">همه</button>${topics.map(t=>`<button class="chip ${newsTopic===t?"on":""}" data-topic="${esc(t)}">${esc(t)}</button>`).join("")}</div>
 ${list.map(i=>`<div class="card"><div class="bi"><div class="enbox"><b>${esc(i.title)}</b>${i.summary?`<div style="font-weight:400;margin-top:6px;font-size:14px">${esc(i.summary)}</div>`:""}</div><div class="fabox">${i.fa_title?`<b>${esc(i.fa_title)}</b>${i.fa_summary?`<div style="margin-top:6px;font-size:14px">${esc(i.fa_summary)}</div>`:""}`:`<span style="color:var(--muted);font-size:14px">برای خواندن ترجمه‌ی فارسی کامل، دکمه‌ی «ترجمه‌ی فارسی» را بزنید.</span>`}</div></div>
 <p style="font-size:13px;color:var(--muted);margin:8px 0 0">${esc(i.source||"")} · ${esc(i.date||"")} ${i.topic?`<span class="pill">${esc(i.topic)}</span>`:""}</p>
 <a class="src" href="${esc(i.link)}" target="_blank" rel="noopener">📖 متن اصلی</a> &nbsp; <a class="src" href="${tr(i.link)}" target="_blank" rel="noopener">🌐 ترجمه‌ی فارسی</a></div>`).join("")}`;
}

/* ===================== تقویم و مناسبت‌ها ===================== */
const FA_MONTHS = ["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور","مهر","آبان","آذر","دی","بهمن","اسفند"];
const H_MONTHS = ["محرم","صفر","ربیع‌الاول","ربیع‌الثانی","جمادی‌الاول","جمادی‌الثانی","رجب","شعبان","رمضان","شوال","ذی‌القعده","ذی‌الحجه"];
const G_MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const FA_WD = ["یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنجشنبه","جمعه","شنبه"];
let PF=null, HF=null;
try{ PF=new Intl.DateTimeFormat("en-u-ca-persian",{year:"numeric",month:"numeric",day:"numeric"}); if(PF.resolvedOptions().calendar!=="persian") PF=null; }catch(e){ PF=null; }
try{ HF=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{year:"numeric",month:"numeric",day:"numeric"}); if(!/islamic/.test(HF.resolvedOptions().calendar)) HF=null; }catch(e){ HF=null; }
function parts(f,d){ const o={}; f.formatToParts(d).forEach(p=>{ if(p.type==="year"||p.type==="month"||p.type==="day") o[p.type[0]]=parseInt(p.value.replace(/[^\d]/g,""),10); }); return o; }
const J = d => PF ? parts(PF,d) : null;
const hOff = ()=>{ try{ return +(localStorage.getItem("hoff")||0)||0; }catch(e){ return 0; } };
const H = d => HF ? parts(HF, new Date(d.getTime()+hOff()*86400000)) : null;
const mkDate = (y,m,d)=> new Date(y,m,d,12);
const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const fromIso = s => { const [y,m,d]=(s||"").split("-").map(Number); return y?mkDate(y,m-1,d):mkDate(new Date().getFullYear(),new Date().getMonth(),new Date().getDate()); };
const addDays = (d,n)=> mkDate(d.getFullYear(),d.getMonth(),d.getDate()+n);
const todayD = ()=>{ const t=new Date(); return mkDate(t.getFullYear(),t.getMonth(),t.getDate()); };
function faDate(d){ const j=J(d); const wd=FA_WD[d.getDay()]; return j?`${wd} ${faN(j.d)} ${FA_MONTHS[j.m-1]} ${faN(j.y)}`:wd; }
function gDate(d){ return `${d.getDate()} ${G_MONTHS[d.getMonth()]} ${d.getFullYear()}`; }
function hDate(d){ const h=H(d); return h?`${faN(h.d)} ${H_MONTHS[h.m-1]} ${faN(h.y)}`:""; }

/* type: J = شمسی، G = میلادی، H = قمری (ماه-روز) ؛ calm = روز سوگواری/آرام */
const OCCASIONS = [
 {id:"nowruz",on:["J:1-1","J:1-2","J:1-3","J:1-4"],fa:"نوروز",en:"Nowruz (Persian New Year)",ic:"🌱",theme:"family",words:["spring","flower","fish","egg","grass","gift","family","new year"],say:["Happy Nowruz!","Happy New Year!","This is a goldfish."],act:"سفره‌ی هفت‌سین به انگلیسی: وسایل هفت‌سین (یا تصویرشان) را بچینید و هر کدام را به انگلیسی معرفی کنید: This is an apple. This is a fish.",craft:"رنگ کردن تخم‌مرغ (کاغذی یا واقعی) و کارت تبریک Happy Nowruz.",mats:["تخم‌مرغ کاغذی یا آب‌پز","رنگ و قلم‌مو","وسایل یا تصویر هفت‌سین"],q:"spring song for kids",note:"معمولاً تعطیل است. این طرح را برای هفته‌ی آخر اسفند استفاده کنید."},
 {id:"sizdah",on:["J:1-13"],fa:"سیزده‌بدر (روز طبیعت)",en:"Nature Day",ic:"🌳",theme:"weather",words:["picnic","tree","grass","sun","flower","bird","park"],say:["Let's go on a picnic!","I see a tree.","Make a wish!"],act:"پیک‌نیک بازی در حیاط یا روی فرش کلاس: پهن کردن زیرانداز، تعارف کردن میوه و نام بردن چیزهای طبیعت.",craft:"گره زدن سبزه‌ی کاغذی و گفتن آرزو به انگلیسی: I wish…",mats:["زیرانداز","میوه‌ی پلاستیکی","کاغذ سبز"],q:"going on a picnic song for kids"},
 {id:"teacherIR",on:["J:2-12"],fa:"روز معلم (ایران)",en:"Teacher's Day",ic:"🍎",theme:"family",words:["teacher","school","thank you","friend","book","pencil"],say:["Thank you, teacher!","I love my school.","Who is your teacher?"],act:"بازی «من معلمم»: هر بچه یک دقیقه معلم کلاس می‌شود و یک دستور TPR می‌دهد.",craft:"کارت تشکر Thank you با دست‌های رنگی بچه‌ها.",mats:["مقوا","رنگ انگشتی"],q:"thank you song for kids"},
 {id:"summer",on:["J:4-1"],fa:"شروع تابستان",en:"First day of summer",ic:"☀️",theme:"weather",words:["summer","sun","hot","beach","ice cream","swim","sunglasses"],say:["It's summer!","It's hot!","I like ice cream."],act:"ساک سفر تابستانی: بچه‌ها وسایل تابستانی را در ساک می‌گذارند و نام می‌برند: Put the sunglasses in the bag!",craft:"بستنی کاغذی با رنگ‌های مختلف.",mats:["ساک","عینک آفتابی و کلاه","کاغذ رنگی"],q:"summer song for kids"},
 {id:"mehr",on:["J:7-1"],fa:"شروع سال تحصیلی و پاییز",en:"Back to school / Autumn",ic:"🎒",theme:"toys",words:["school","bag","pencil","book","friend","teacher","autumn","leaf"],say:["Hello, friend!","This is my bag.","Welcome back to school!"],act:"بازی معرفی با توپ: What's your name? – I'm…؛ بعد کیف‌های بچه‌ها: What's in your bag?",craft:"تاج برگ پاییزی یا برچسب اسم با رنگ مورد علاقه.",mats:["توپ نرم","برگ‌های واقعی یا کاغذی","کاغذ و چسب"],q:"back to school song for kids"},
 {id:"childIR",on:["J:7-16"],fa:"روز ملی کودک و جشن مهرگان",en:"National Children's Day",ic:"🧒",theme:"feelings",words:["child","happy","play","friend","autumn","leaf","party"],say:["Happy Children's Day!","Let's play!","I'm happy!"],act:"جشن کوچک کلاس با بازی‌های مورد علاقه‌ی بچه‌ها. هر بچه می‌گوید: I like to play…",craft:"تاج برگ پاییزی یا کارت «من بزرگ می‌شوم».",mats:["برگ‌های پاییزی","مقوا","چسب"],q:"let's play song for kids"},
 {id:"yalda",on:["J:9-30"],fa:"شب یلدا",en:"Yalda Night",ic:"🍉",theme:"fruits",note:"اتاق را کاملاً تاریک نکنید؛ برای بچه‌هایی که از تاریکی می‌ترسند یک چراغ کوچک روشن بماند و نور چراغ‌قوه را به صورت کسی نتابانید.",words:["night","long","dark","watermelon","pomegranate","story","red","winter"],say:["It's Yalda night!","It's a long night.","I like pomegranates."],act:"شب قصه: نور اتاق را کم کنید و با چراغ‌قوه قصه بگویید. بعد با میوه‌های یلدا (یا تصویرشان) بازی مغازه کنید.",craft:"انار و هندوانه‌ی کاغذی با دانه‌های رنگی.",mats:["چراغ‌قوه","انار و هندوانه (یا تصویر)","کاغذ قرمز و سبز"],q:"winter night song for kids"},
 {id:"winter",on:["J:10-1"],fa:"شروع زمستان",en:"First day of winter",ic:"❄️",theme:"clothes",words:["winter","snow","cold","coat","hat","scarf","snowman"],say:["It's cold!","Put on your coat.","Let's make a snowman!"],act:"لباس پوشاندن عروسک برای زمستان: Put on the scarf!",craft:"آدم‌برفی با پنبه و کاغذ.",mats:["پنبه","کاغذ آبی","لباس عروسک"],q:"winter song for kids"},
 {id:"chaharshanbe",fa:"چهارشنبه‌سوری",en:"Chaharshanbe Suri",ic:"🔥",theme:"body",words:["fire","jump","light","safe","careful","hot"],say:["Jump over!","Be careful!","Fire is hot!"],act:"بازی پریدن از آتش کاغذی (نوار قرمز روی زمین): Jump! Hop! همراه با گفتگوی کوتاه درباره‌ی ایمنی: Fire is hot. Be careful!",craft:"شعله‌ی کاغذی با دست‌های رنگ‌شده.",mats:["نوار کاغذی قرمز و زرد","رنگ"],q:"jump song for kids",rule:"lastTueEsfand",note:"فقط آتش کاغذی؛ با والدین درباره‌ی خطر ترقه و آتش واقعی صحبت کنید و هیچ‌وقت آتش یا شمع واقعی در کلاس استفاده نکنید."},
 {id:"motherIR",on:["H:6-20"],fa:"روز مادر",en:"Mother's Day",ic:"💐",theme:"family",words:["mom","love","flower","heart","hug","kiss","gift"],say:["I love you, Mom!","This is for you.","Happy Mother's Day!"],act:"هر بچه درباره‌ی مادرش یک جمله می‌گوید: My mom is… / My mom likes… بعد تمرین تقدیم هدیه: This is for you!",craft:"کارت گل با اثر دست: I love you, Mom.",mats:["مقوا","رنگ انگشتی","کاغذ رنگی برای گل"],q:"I love you mommy song for kids"},
 {id:"fatherIR",on:["H:7-13"],fa:"روز پدر",en:"Father's Day",ic:"👔",theme:"family",words:["dad","strong","help","love","tie","hug"],say:["I love you, Dad!","My dad is strong.","Happy Father's Day!"],act:"بازی «بابا چه کار می‌کند؟»: ادای کارهای پدر: Dad drives the car. Dad cooks.",craft:"کارت کراوات کاغذی.",mats:["مقوا","کاغذ رنگی","چسب"],q:"daddy finger song for kids"},
 {id:"mabath",on:["H:7-27"],fa:"عید مبعث",en:"Mab'ath",ic:"✨",theme:"feelings",words:["happy","light","kind","friend"],say:["Be kind!","I'm happy!"],act:"بازی مهربانی: هر بچه یک کار مهربانانه را ادا می‌کند و بقیه حدس می‌زنند: Help, share, hug.",craft:"ستاره‌ی کاغذی نورانی.",mats:["کاغذ زرد","چسب اکلیلی (اختیاری)"],q:"be kind song for kids"},
 {id:"shaban",on:["H:8-15"],fa:"نیمه‌ی شعبان",en:"Mid-Sha'ban celebration",ic:"🏮",theme:"shapes",words:["light","lantern","star","moon","night","party"],say:["Look at the lights!","It's a star.","It's a moon."],act:"جشن نور: شکل‌های ستاره و ماه را در کلاس پیدا کنید و چراغ‌قوه را روی آن‌ها بیندازید.",craft:"فانوس کاغذی.",mats:["کاغذ رنگی","قیچی کودک","چراغ‌قوه"],q:"lantern song for kids"},
 {id:"ramadan",on:["H:9-1"],fa:"شروع ماه رمضان",en:"Ramadan begins",ic:"🌙",theme:"shapes",words:["moon","night","star","share","kind"],say:["Look at the moon!","Let's share."],act:"قصه‌ی ماه و ستاره‌ها و بازی تقسیم کردن: Let's share!",craft:"هلال ماه کاغذی.",mats:["کاغذ زرد و آبی"],q:"moon song for kids",note:"ممکن است بعضی خانواده‌ها روزه باشند. فعالیت خوراکی را با هماهنگی انجام دهید."},
 {id:"fitr",on:["H:10-1"],fa:"عید فطر",en:"Eid al-Fitr",ic:"🎉",theme:"feelings",words:["happy","gift","party","family","sweet"],say:["Happy Eid!","This is a gift for you."],act:"بازی هدیه: جعبه‌ی هدیه‌ی رازآلود دست‌به‌دست می‌شود و هر کس باز می‌کند، اسم وسیله‌ی داخلش را می‌گوید.",craft:"کارت تبریک عید.",mats:["جعبه‌ی هدیه","وسایل کوچک برای داخل جعبه"],q:"celebration song for kids"},
 {id:"ghadir",on:["H:12-18"],fa:"عید غدیر",en:"Eid al-Ghadir",ic:"🎊",theme:"feelings",words:["happy","party","friend","gift"],say:["Happy Eid!","Let's celebrate!"],act:"جشن کوچک کلاس با بازی‌های شاد و تبریک به هم: Happy Eid!",craft:"پرچم کاغذی جشن.",mats:["کاغذ رنگی","نخ"],q:"party song for kids"},
 {id:"arbaeen",on:["H:2-20"],fa:"اربعین",en:"Arbaeen",ic:"🕊️",calm:true,theme:"feelings",words:["kind","help","share","friend"],say:["Let's help.","Be kind."],act:"روز آرام: قصه‌ی آرام درباره‌ی کمک کردن و مهربانی. آهنگ شاد و رقص را حذف کنید.",craft:"",mats:["کاغذ","مداد رنگی"],q:"kindness story for kids",note:"تعطیل رسمی است. اگر کلاس دارید، فضای آرام و محترمانه داشته باشید."},
 {id:"safar28",on:["H:2-28"],fa:"رحلت پیامبر (ص) و شهادت امام حسن (ع)",en:"Day of mourning",ic:"🕊️",calm:true,theme:"feelings",words:["kind","calm","quiet","friend"],say:["Be kind.","Let's be calm."],act:"روز آرام: فعالیت‌های بی‌صدا و قصه‌ی آرام. آهنگ شاد و رقص را حذف کنید.",craft:"",mats:["کاغذ","مداد رنگی"],q:"calm story for kids",note:"تعطیل رسمی است."},
 {id:"fatemiyeh",on:["H:6-3"],fa:"شهادت حضرت فاطمه (س)",en:"Day of mourning",ic:"🕊️",calm:true,theme:"family",words:["mother","family","love","kind"],say:["I love my family.","Be kind."],act:"روز آرام: قصه‌ی آرام درباره‌ی خانواده و مهربانی. آهنگ شاد و رقص را حذف کنید.",craft:"",mats:["کاغذ","مداد رنگی"],q:"family story for kids",note:"تعطیل رسمی است."},
 {id:"ramadan21",on:["H:9-21"],fa:"شهادت امام علی (ع)",en:"Day of mourning",ic:"🕊️",calm:true,theme:"feelings",words:["kind","help","share","calm"],say:["Let's share.","Be kind."],act:"روز آرام: قصه‌ی آرام درباره‌ی کمک به دیگران. آهنگ شاد و رقص را حذف کنید.",craft:"",mats:["کاغذ","مداد رنگی"],q:"kindness story for kids",note:"تعطیل رسمی است."},
 {id:"tasua",on:["H:1-9","H:1-10"],fa:"تاسوعا و عاشورا",en:"Tasua & Ashura",ic:"🕊️",calm:true,theme:"feelings",words:["kind","share","water","help","friend"],say:["Let's share.","Be kind."],act:"روز آرام: فعالیت‌های بی‌صدا، قصه‌ی آرام درباره‌ی مهربانی و تقسیم کردن (مثلاً تقسیم آب و خوراکی). آهنگ شاد و رقص را حذف کنید.",craft:"کاشتن دانه یا نقاشی آرام.",mats:["لیوان و خاک و دانه"],q:"kindness story for kids",note:"تعطیل رسمی است. اگر کلاس دارید، فضای آرام و محترمانه داشته باشید."},
 {id:"newyear",on:["G:1-1"],fa:"سال نو میلادی",en:"New Year's Day",ic:"🎆",theme:"numbers",words:["new year","calendar","clock","party","numbers"],say:["Happy New Year!","Let's count down: 5, 4, 3, 2, 1!"],act:"شمارش معکوس شاد: ۱۰ تا ۱ با هم بشمارید و آخرش همه بگویند Happy New Year!",craft:"کلاه جشن کاغذی.",mats:["مقوا","اکلیل یا برچسب"],q:"happy new year song for kids"},
 {id:"motherlang",on:["G:2-21"],fa:"روز جهانی زبان مادری",en:"International Mother Language Day",ic:"🗣️",theme:"feelings",words:["hello","language","friend","world"],say:["How do you say 'hello'?","Hello! Salam! Bonjour!"],act:"«سلام» به زبان‌های مختلف: هر بچه «سلام» را به زبان خانه‌اش (فارسی، ترکی، کردی، عربی…) می‌گوید و بقیه تکرار می‌کنند.",craft:"دایره‌ی دوستی: دست‌های رنگی بچه‌ها دور یک کره‌ی زمین کاغذی.",mats:["تصویر کره‌ی زمین","رنگ انگشتی"],q:"hello song different languages for kids"},
 {id:"happiness",on:["G:3-20"],fa:"روز جهانی شادی",en:"International Day of Happiness",ic:"😊",theme:"feelings",words:["happy","smile","laugh","fun"],say:["I'm happy!","Smile!"],act:"بازی «چه چیزی خوشحالت می‌کند؟»: I'm happy when…",craft:"صورتک خندان.",mats:["بشقاب کاغذی","مداد شمعی"],q:"if you're happy and you know it"},
 {id:"water",on:["G:3-22"],fa:"روز جهانی آب",en:"World Water Day",ic:"💧",theme:"weather",words:["water","drink","rain","river","sea","save"],say:["Drink water!","Save water!"],act:"آزمایش غرق یا شناور و صحبت درباره‌ی صرفه‌جویی در آب: Turn off the tap!",craft:"قطره‌ی آب کاغذی.",mats:["ظرف آب","وسایل سبک و سنگین"],q:"water song for kids"},
 {id:"bookday",on:["G:4-2","G:4-23"],fa:"روز جهانی کتاب کودک / روز جهانی کتاب",en:"Children's Book Day / World Book Day",ic:"📚",theme:"toys",words:["book","read","story","page","picture"],say:["Let's read a book!","This is my favorite book."],act:"هر بچه کتاب مورد علاقه‌اش را می‌آورد و با یک جمله معرفی می‌کند: This is my book. It's about…",craft:"کتابچه‌ی کوچک دست‌ساز.",mats:["کتاب‌های بچه‌ها","کاغذ تاشده"],q:"reading song for kids"},
 {id:"autism",on:["G:4-2"],fa:"روز جهانی آگاهی از اوتیسم",en:"World Autism Awareness Day",ic:"🧩",theme:"feelings",words:["friend","different","kind","together"],say:["We are all different.","We are friends."],act:"بازی «همه با هم»: پازل گروهی که هر بچه یک تکه‌اش را دارد. پیام: همه متفاوتیم و همه با هم کامل می‌شویم.",craft:"پازل رنگی گروهی.",mats:["پازل مقوایی بزرگ"],q:"we are all different song for kids"},
 {id:"earth",on:["G:4-22"],fa:"روز زمین",en:"Earth Day",ic:"🌍",theme:"weather",words:["earth","tree","water","recycle","clean","plant"],say:["Love the Earth!","Put it in the bin."],act:"بازی دسته‌بندی بازیافت: کاغذ و پلاستیک را در سطل‌های جدا بیندازند: Paper here! Plastic here!",craft:"کره‌ی زمین با کاغذ آبی و سبز.",mats:["دو سطل کوچک","کاغذ و پلاستیک تمیز"],q:"earth day song for kids"},
 {id:"environment",on:["G:6-5"],fa:"روز جهانی محیط زیست",en:"World Environment Day",ic:"🌿",theme:"animals",words:["tree","animal","clean","plant","green"],say:["Plant a tree!","Keep it clean!"],act:"کاشتن دانه در لیوان و قول دادن برای مراقبت: I water my plant.",craft:"کاشتن لوبیا.",mats:["لیوان","خاک","دانه‌ی لوبیا"],q:"plant a seed song for kids"},
 {id:"music",on:["G:6-21"],fa:"روز جهانی موسیقی",en:"World Music Day",ic:"🎵",theme:"toys",words:["music","drum","sing","dance","loud","quiet"],say:["Let's sing!","Play the drum!"],act:"ارکستر کلاس با سازهای دست‌ساز: Loud! Quiet! Fast! Slow!",craft:"ساختن ماراکاس با بطری و برنج.",mats:["بطری کوچک","برنج یا عدس"],q:"music instruments song for kids"},
 {id:"friendship",on:["G:7-30"],fa:"روز جهانی دوستی",en:"International Friendship Day",ic:"🤝",theme:"feelings",words:["friend","share","help","play","together"],say:["You are my friend!","Let's play together!"],act:"بازی «دوستم را معرفی می‌کنم»: This is my friend. Her name is…",craft:"دستبند دوستی با نخ و مهره.",mats:["نخ","مهره‌ی درشت"],q:"friendship song for kids"},
 {id:"dotday",on:["G:9-15"],fa:"روز جهانی نقطه (خلاقیت)",en:"International Dot Day",ic:"🔵",theme:"colors",words:["dot","circle","color","big","small","art"],say:["Make a dot!","What color is your dot?"],act:"هر بچه یک نقطه می‌کشد و به آن چیزی اضافه می‌کند تا به یک تصویر تبدیل شود. بعد درباره‌اش حرف می‌زند.",craft:"نقاشی با نقطه‌های رنگی.",mats:["کاغذ","ماژیک و مداد رنگی"],q:"the dot story read aloud"},
 {id:"animalday",on:["G:10-4"],fa:"روز جهانی حیوانات",en:"World Animal Day",ic:"🐾",theme:"animals",words:["animal","pet","cat","dog","care","love"],say:["I love animals!","My favorite animal is…"],act:"هر بچه حیوان مورد علاقه‌اش را ادا می‌کند و بقیه حدس می‌زنند.",craft:"ماسک حیوان.",mats:["بشقاب کاغذی","کش"],q:"animal song for kids"},
 {id:"teacherWorld",on:["G:10-5"],fa:"روز جهانی معلم",en:"World Teachers' Day",ic:"🍎",theme:"toys",words:["teacher","thank you","school","learn"],say:["Thank you, teacher!"],act:"بچه‌ها به نوبت معلم می‌شوند و یک کلمه را به کلاس یاد می‌دهند.",craft:"کارت تشکر.",mats:["مقوا","مداد رنگی"],q:"thank you teacher song for kids"},
 {id:"smile",fa:"روز جهانی لبخند",en:"World Smile Day",ic:"😃",theme:"feelings",words:["smile","happy","face","laugh"],say:["Smile!","I'm happy!"],act:"بازی آینه و حالت‌های صورت: Show me a big smile!",craft:"صورتک لبخند.",mats:["آینه","بشقاب کاغذی"],q:"smile song for kids",rule:"firstFriOct"},
 {id:"halloween",on:["G:10-31"],fa:"هالووین (آشنایی فرهنگی)",en:"Halloween (cultural)",ic:"🎃",theme:"colors",words:["pumpkin","orange","black","moon"],say:["It's a pumpkin!","It's orange!"],act:"آشنایی با یک جشن کشورهای انگلیسی‌زبان، بدون ترس: رنگ‌ها و بازی What's in the pumpkin?",craft:"کدوی کاغذی نارنجی با صورت خندان.",mats:["کاغذ نارنجی و مشکی"],q:"not scary halloween song for kids",note:"اختیاری است. فقط جنبه‌ی آشنایی با فرهنگ و بدون محتوای ترسناک."},
 {id:"kindness",on:["G:11-13"],fa:"روز جهانی مهربانی",en:"World Kindness Day",ic:"💛",theme:"feelings",words:["kind","help","share","please","thank you"],say:["Can I help you?","Let's share!"],act:"درخت مهربانی: هر کار مهربانانه‌ای که بچه‌ها انجام می‌دهند یک برگ روی درخت می‌شود.",craft:"قلب‌های کاغذی مهربانی.",mats:["مقوای بزرگ درخت","برگ کاغذی"],q:"kindness song for kids"},
 {id:"childWorld",on:["G:11-20"],fa:"روز جهانی کودک",en:"World Children's Day",ic:"🧸",theme:"toys",words:["child","play","happy","friend","world"],say:["Happy Children's Day!","Let's play!"],act:"روز بازی‌های انتخابی: بچه‌ها به رأی خودشان بازی‌های کلاس را انتخاب می‌کنند.",craft:"زنجیره‌ی دست‌های رنگی بچه‌ها دور کره‌ی زمین.",mats:["کاغذ رنگی","قیچی کودک"],q:"children of the world song for kids"},
 {id:"hello",on:["G:11-21"],fa:"روز جهانی سلام",en:"World Hello Day",ic:"👋",theme:"feelings",words:["hello","hi","good morning","friend","wave"],say:["Hello! How are you?","Wave hello!"],act:"به هر کس در مدرسه یا مهد برخوردید، به انگلیسی سلام کنید و بشمارید چند نفر.",craft:"دست تکان‌دهنده‌ی کاغذی.",mats:["مقوا","چوب بستنی"],q:"hello song for kids"},
 {id:"disability",on:["G:12-3"],fa:"روز جهانی افراد دارای معلولیت",en:"International Day of Persons with Disabilities",ic:"♿",theme:"body",words:["help","friend","different","together","kind"],say:["Can I help you?","We are friends."],act:"قصه‌ی دوستی بچه‌هایی با توانایی‌های مختلف و بازی‌های همه‌شمول.",craft:"دایره‌ی دوستی.",mats:["مقوا","رنگ"],q:"inclusion song for kids"},
 {id:"christmas",on:["G:12-25"],fa:"کریسمس (آشنایی فرهنگی)",en:"Christmas (cultural)",ic:"🎄",theme:"weather",words:["tree","star","gift","snow","bell"],say:["Look at the star!","Count the stars!"],act:"آشنایی با یک جشن کشورهای انگلیسی‌زبان: تزیین درخت کاغذی و شمردن ستاره‌ها.",craft:"درخت کاغذی با برچسب‌های رنگی.",mats:["مقوای سبز","برچسب"],q:"jingle bells song for kids",note:"اختیاری؛ فقط جنبه‌ی آشنایی فرهنگی."}
];
const OCC_BY_ID = Object.fromEntries(OCCASIONS.map(o=>[o.id,o]));

function occasionsOn(d){
 const j=J(d), h=H(d), out=[];
 const keys=[`G:${d.getMonth()+1}-${d.getDate()}`]; if(j) keys.push(`J:${j.m}-${j.d}`); if(h) keys.push(`H:${h.m}-${h.d}`);
 OCCASIONS.forEach(o=>{
  if(o.on && o.on.some(k=>keys.includes(k))) out.push(o);
  if(o.rule==="lastTueEsfand" && j && j.m===12 && d.getDay()===2){ const n=J(addDays(d,7)); if(n && n.m===1) out.push(o); }
  if(o.rule==="firstFriOct" && d.getMonth()===9 && d.getDay()===5 && d.getDate()<=7) out.push(o);
 });
 return out;
}
function upcoming(from,days){ const res=[]; for(let i=0;i<days;i++){ const d=addDays(from,i); occasionsOn(d).forEach(o=>res.push({d,o})); } return res; }
function relDay(d){ const n=Math.round((d-todayD())/86400000); return n===0?"امروز":n===1?"فردا":n===2?"پس‌فردا":n<0?`${faN(-n)} روز پیش`:`${faN(n)} روز دیگر`; }

/* ---- اتصال مناسبت به طرح درس ---- */
function occForClass(c){ if(!c.occ) return null; return OCC_BY_ID[c.occ]||null; }
function applyOccasion(c,R){
 const o=occForClass(c); if(!o) return R;
 const ph={k:"occ",ic:"🎉",t:`فعالیت مناسبت: ${o.fa}`,mi:"میان‌فردی، دیداری",what:`${o.act}${o.craft?` (کاردستی اختیاری اگر وقت ماند: ${o.craft})`:""}`,words:o.words,say:o.say,videos:[{t:`آهنگ یا قصه‌ی مناسبت: ${o.en}`,u:yt(o.q)}],mats:o.mats,adapt:[]};
 const ci=R.P.findIndex(p=>p.k==="create");
 if(ci>=0){ ph.min=R.P[ci].min; R.P[ci]=ph; }
 else { const g=R.P.find(p=>p.k==="game1"); const take=Math.min(5,Math.max(0,g.min-3)); g.min-=take; ph.min=take||3; const si=R.P.findIndex(p=>p.k==="story"); R.P.splice(si+1,0,ph); }
 if(o.calm){ R.P=R.P.filter(p=>p.k!=="move"); R.P.forEach(p=>{ if(p.k==="song"){ p.t="🎵 آهنگ آرام وسط"; p.what="به احترام این روز، به‌جای آهنگ شاد و رقص یک آهنگ آرام یا قصه‌ی کوتاه پخش کنید."; } }); }
 R.M.art = uniq([...(R.M.art||[]), ...o.mats]);
 R.prep.push(`وسایل فعالیت مناسبت «${o.fa}» را آماده کنید: ${o.mats.join("، ")}`);
 R.videos.push({t:`مناسبت ${o.fa}: ${o.en}`,u:yt(o.q)});
 R.parent = R.parent.replace("یاد گرفتیم.",`یاد گرفتیم و به مناسبت «${o.fa}» یک فعالیت ویژه داشتیم ${o.ic}`);
 R.occ=o; return R;
}

/* ---- بخش تاریخ کلاس در فرم ---- */
function classDateBlock(c){
 if(!c.date) c.date=iso(todayD());
 const d=fromIso(c.date), t=todayD();
 const near=[]; for(let i=-1;i<=6;i++){ const x=addDays(d,i); occasionsOn(x).forEach(o=>near.push({d:x,o})); }
 const opt=(n,l)=>{ const v=iso(addDays(t,n)); return `<button class="chip ${c.date===v?"on":""}" data-date="${v}">${l}</button>`; };
 return `<label>📅 تاریخ کلاس</label><div class="chips">${opt(0,"امروز")}${opt(1,"فردا")}${opt(2,"پس‌فردا")}</div>
 <input type="date" id="clsDate" value="${esc(c.date||iso(t))}" style="max-width:220px">
 <p style="font-size:14px;margin:6px 0">${esc(faDate(d))} · <span class="en">${esc(gDate(d))}</span>${hDate(d)?` · ${esc(hDate(d))}`:""}</p>
 ${near.length?`<div class="ok" style="margin:6px 0"><b>🎉 مناسبت‌های نزدیک این تاریخ:</b> برای اضافه شدن به طرح درس، رویش بزنید.<div class="chips" style="margin:8px 0 0">${near.map(x=>`<button class="chip ${c.occ===x.o.id?"on":""}" data-occ="${x.o.id}">${x.o.ic} ${esc(x.o.fa)} · ${esc(faDate(x.d).split(" ").slice(1,3).join(" "))}</button>`).join("")}</div></div>`:`<p style="font-size:13px;color:var(--muted);margin:4px 0">مناسبت خاصی در روزهای نزدیک این تاریخ نیست.</p>`}`;
}

/* ---- صفحه‌ی تقویم ---- */
let calSel=null, calYM=null;
function monthStart(jy,jm){ let d=mkDate(jy+621,2,21); d=addDays(d,(jm-1)*30.5|0); for(let k=0;k<40;k++){ const j=J(d); if(j.y===jy&&j.m===jm&&j.d===1) return d; const diff=(j.y-jy)*365+(j.m-jm)*30+(j.d-1); d=addDays(d,-Math.sign(diff)*Math.max(1,Math.min(Math.abs(diff),20))); } return d; }
function viewCalendar(){
 if(!PF) return `<h2>📅 تقویم</h2><div class="warn">مرورگر این دستگاه تقویم شمسی را پشتیبانی نمی‌کند. لطفاً مرورگر را به‌روز کنید.</div>`;
 const t=todayD(); if(!calYM){ const j=J(t); calYM=[j.y,j.m]; } if(!calSel) calSel=iso(t);
 const [jy,jm]=calYM; const s=monthStart(jy,jm);
 const days=[]; for(let i=0;i<31;i++){ const d=addDays(s,i); const j=J(d); if(j.m!==jm) break; days.push(d); }
 const lead=(s.getDay()+1)%7; // شنبه = ستون اول
 const e=days[days.length-1];
 const cells=[...Array(lead).fill(null),...days].map(d=>{ if(!d) return `<div></div>`; const os=occasionsOn(d); const isT=iso(d)===iso(t), isS=iso(d)===calSel; const j=J(d);
  return `<button class="calc ${isT?"today":""} ${isS?"sel":""} ${os.some(o=>o.calm)?"calm":os.length?"occ":""}" data-calday="${iso(d)}"><b>${faN(j.d)}</b><small>${d.getDate()}</small>${os.length?`<i>${os[0].ic}</i>`:""}</button>`; }).join("");
 const sd=fromIso(calSel), sOcc=occasionsOn(sd);
 const up=upcoming(t,60);
 return `<h2>📅 تقویم و مناسبت‌ها</h2><p class="lead">تقویم شمسی، میلادی و قمری با مناسبت‌های ایرانی و جهانی. روی هر روز بزنید تا طرح درس همان روز با مناسبتش ساخته شود.</p>
 <div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><button class="ghost" style="margin:0" id="calPrev">→</button><div style="text-align:center"><b style="font-size:18px">${FA_MONTHS[jm-1]} ${faN(jy)}</b><br><span class="en" style="font-size:13px">${G_MONTHS[s.getMonth()]}${s.getMonth()!==e.getMonth()?" – "+G_MONTHS[e.getMonth()]:""} ${e.getFullYear()}</span></div><button class="ghost" style="margin:0" id="calNext">←</button></div>
 <div class="calg">${["ش","ی","د","س","چ","پ","ج"].map(x=>`<div class="calh">${x}</div>`).join("")}${cells}</div>
 <p style="font-size:12px;color:var(--muted);margin:6px 0 0">عدد بزرگ: شمسی · عدد کوچک: میلادی · 🟩 مناسبت · 🟪 روز آرام</p></div>
 <div class="card tint" style="--c:#3d8bfd"><h3 style="margin-top:0">${esc(faDate(sd))}</h3><p style="margin:0"><span class="en">${esc(gDate(sd))}</span>${hDate(sd)?` · ${esc(hDate(sd))}`:""}</p>
 ${sOcc.length?sOcc.map(o=>occCard(o,sd)).join(""):`<p style="color:var(--muted)">مناسبت خاصی ثبت نشده.</p>`}
 <button class="go" data-planfor="${calSel}" data-planocc="${sOcc[0]?sOcc[0].id:""}">✨ طرح درس برای این روز</button></div>
 <h3>🗓️ مناسبت‌های ۶۰ روز آینده</h3>
 ${up.length?up.map(x=>`<div class="act"><div class="t">${x.o.ic} ${esc(x.o.fa)} <span class="pill">${esc(relDay(x.d))}</span></div><p style="font-size:14px;margin:2px 0">${esc(faDate(x.d))} · <span class="en">${esc(gDate(x.d))}</span></p><button class="ghost" style="margin:4px 0" data-planfor="${iso(x.d)}" data-planocc="${x.o.id}">طرح درس این مناسبت</button></div>`).join(""):`<p>مناسبتی در ۶۰ روز آینده نیست.</p>`}
 ${HF?`<p style="font-size:12px;color:var(--muted)">تاریخ مناسبت‌های قمری ممکن است با تقویم رسمی ایران یک روز فرق داشته باشد.</p>`:`<p class="warn">مناسبت‌های قمری روی این دستگاه نمایش داده نمی‌شوند.</p>`}`;
}
function occCard(o,d){ return `<div class="act"><div class="t">${o.ic} ${esc(o.fa)} · <span class="en">${esc(o.en)}</span></div>${o.note?`<p style="font-size:13px;color:#a06000">⚠️ ${esc(o.note)}</p>`:""}<p>${esc(o.act)}</p><p style="font-size:14px">🎨 ${esc(o.craft)}</p><div class="phr en">${esc(o.words.join(", "))}</div> ${o.say.map(x=>`<div class="phr en">${esc(x)}</div>`).join(" ")}<p>${linkA("🎵 آهنگ یا قصه‌ی مناسبت",yt(o.q))}</p></div>`; }

/* ===================== بازی‌درمانی ===================== */
const PT_GOALS = {reg:"🧘 خودتنظیمی و تمرکز",emo:"💛 بیان احساسات",soc:"🤝 مهارت اجتماعی",brave:"🦁 اعتمادبه‌نفس و کاهش اضطراب",bond:"🫶 رابطه و دلبستگی",sens:"✋ تنظیم حسی",lang:"🗣️ ارتباط و زبان",anger:"🌋 مدیریت خشم"};
const PT_NEEDS = {all:"همه‌ی بچه‌ها",adhd:"ADHD",impulse:"کنترل تکانه",autism:"اوتیسم",ld:"اختلال یادگیری",dd:"تأخیر رشدی",speech:"تأخیر گفتار",sensory:"پردازش حسی",anxiety:"اضطراب و سکوت انتخابی",down:"سندرم داون",aggressive:"پرخاشگری",shy:"خجالتی",separation:"اضطراب جدایی"};
const PT_GAMES = [
 {k:"special",t:"زمان بازی ویژه (بازی کودک‌محور)",g:["bond","emo","brave"],n:["all","anxiety","shy","aggressive","separation","autism"],fmt:"فردی",age:"۳–۷",time:"۱۰ تا ۱۵ دقیقه، در دل کلاس و با اطلاع والدین",base:"الهام از آموزش رابطه‌ی معلم و کودک (CTRT)؛ این جلسه‌ی درمان نیست",
  mats:["جعبه‌ی اسباب‌بازی کامل (بخش جعبه‌ابزار)","تایمر","جای آرام و ثابت"],
  steps:["شروع: «این زمان بازی ویژه‌ی ماست. اینجا می‌تونی با اسباب‌بازی‌ها تقریباً هر کاری که دوست داری بکنی.»","کودک رهبری می‌کند. شما کنارش، هم‌قد او بنشینید و فقط دنبالش بروید.","کارهایش را بلند توصیف کنید (ردیابی): «داری ماشین‌ها رو ردیف می‌کنی.»","احساسش را منعکس کنید: «از اینکه برج بلند شد خیلی خوشحالی!»","سؤال نپرسید، آموزش ندهید، پیشنهاد ندهید و قضاوت نکنید.","اگر لازم شد مرز بگذارید (روش ACT در بخش مهارت‌ها).","۵ دقیقه مانده هشدار بدهید: «پنج دقیقه دیگه وقت بازی ویژه تموم می‌شه.» و با یک جمله‌ی ثابت تمام کنید."],
  say:["You're building something.","You look happy!","You decided to…","Our special playtime is over for today."],
  watch:"لذت کودک، آرام‌تر شدن و نزدیک‌تر شدن رابطه‌اش با شما. بازی کودک را تفسیر نکنید.",
  caution:"هدف رابطه است، نه آموزش. در این زمان انگلیسی را اجبار نکنید؛ اگر کودک خواست، با او همراه شوید."},
 {k:"bubble",t:"نفس حبابی",g:["reg","anger","brave"],n:["all","adhd","impulse","anxiety","aggressive","sensory"],fmt:"فردی یا گروهی",age:"۳–۷",time:"۵ دقیقه",base:"تنظیم هیجان با تنفس عمیق بازی‌گونه",
