 ${[{t:"آهنگ ورود",en:"Good morning, good morning, how are you?",d:"همیشه همان آهنگ، تا بچه‌ها بدانند «زمان انگلیسی» شروع شد."},
   {t:"بازی حرکتی در حیاط یا کلاس",en:"Let's be animals! Hop like a rabbit!",d:"حرکت و زبان با هم. اگر حیاط دارید، بیرون بروید."},
   {t:"گشت طبیعت کوتاه",en:"What can you find? A stone! A leaf!",d:"بچه‌ها چیزهایی پیدا می‌کنند و شما اسمش را به انگلیسی می‌گویید."},
   {t:"قصه‌ی کوتاه با عروسک",en:"Teddy went to the park…",d:"قصه‌ی کوتاه با تکرار زیاد."},
   {t:"آهنگ خداحافظی",en:"Goodbye, see you soon!",d:"پایان ثابت و شاد."}].map(actHTML).join("")}
 <p style="font-size:14px;color:var(--muted)">در دوش زبانی بچه‌ها را مجبور به گفتن نمی‌کنید. فقط زبان را پیرامونشان جاری می‌کنید.</p></div>
 <div class="card"><h3 style="margin-top:0">🇮🇷 کدام بخش‌ها را می‌شود همین حالا در ایران اجرا کرد؟</h3><ul class="clean do">
 <li>حذف یا کم کردن برگه‌ی تمرین برای ۳ تا ۵ سال و جایگزینی با بازی و زبان شفاهی.</li>
 <li>هر جلسه حداقل یک فعالیت در حیاط یا کنار پنجره با موضوع طبیعت.</li>
 <li>یک «پرونده‌ی رشد» ساده برای هر کودک: عکس کارها و یادداشت پیشرفت. والدین خیلی دوستش دارند.</li>
 <li>پرسیدن نظر بچه‌ها: امروز کدام بازی را انجام دهیم؟</li>
 <li>کارهای روزمره به انگلیسی: شستن دست، جمع کردن وسایل، خوردن میان‌وعده.</li>
 <li>دوش زبانی ۲۰ دقیقه‌ای برای مهدهایی که فقط زمان کوتاهی برای زبان دارند.</li></ul>
 <div class="warn" style="margin-top:8px">چالش در ایران: والدین گاهی پیشرفت را با تعداد لغت و برگه می‌سنجند. راه‌حل: پیشرفت را با فیلم کوتاه، آهنگ‌هایی که بچه‌ها یاد گرفته‌اند و پرونده‌ی رشد به والدین نشان دهید.</div></div>`;
}

function viewArticles(){
 return `<h2>📰 دانش روز</h2>
 <div class="warn"><b>خبرهای روزانه:</b> تازه‌ترین مقاله‌های دنیا هر روز خودکار در بخش <a class="src" href="#news">🗞️ اخبار روز</a> می‌آید. اینجا دانش پایه‌ی علمی و رشد کودک است.</div>
 <h3>💡 نکته‌های کلیدی</h3>
 ${ARTICLES.map(a=>`<div class="card"><div class="bi"><div class="enbox">${esc(a.en)}</div><div class="fabox">${esc(a.fa)}</div></div><p style="margin:10px 0 0;font-size:14px">👉 ${esc(a.use)}</p></div>`).join("")}
  <h3>🧠 رشد کودک: نظریه‌ها و مراحل</h3>
 <p class="lead">کودک چطور فکر می‌کند و رشد می‌کند، و این برای کلاس انگلیسی شما چه معنایی دارد.</p>
 ${THEORIES.map(t=>`<details><summary>${t.ic} ${esc(t.fa)}</summary><div><p style="margin-top:0">${en(t.en)}</p><p>${esc(t.what)}</p><h4>👉 در کلاس</h4><ul class="clean do">${li(t.cls)}</ul></div></details>`).join("")}
 <h3>📈 مراحل رشد از ۳ تا ۷ سال و نیازهای هر مرحله</h3>
 <div class="chips" id="devChips">${DEV.map((d,i)=>`<button class="chip ${i===0?"on":""}" data-dev="${i}">${d.age}</button>`).join("")}</div>
 <div id="devBox">${devCard(0)}</div>
 <div class="warn" style="margin-top:10px"><b>یادتان باشد:</b> هر کودک سرعت خودش را دارد و این‌ها میانگین‌اند، نه مسابقه. ولی اگر کودکی مهارتی را که قبلاً داشته از دست داد، یا در چند حوزه از همسالانش خیلی عقب است، به والدین پیشنهاد کنید با پزشک یا متخصص رشد مشورت کنند.</div>
 <h3>🔗 منابع رشد و مراحل رشد کودک</h3>
 <div class="card">${DEV_SOURCES.map(s=>`<div class="act"><a class="src" href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a><p style="font-size:14px;color:var(--muted)">${esc(s[2])}</p></div>`).join("")}</div>
 <h3>🔗 منابع آموزشی برای دنبال کردن</h3>
 <div class="card">${SOURCES.map(s=>`<div class="act"><a class="src" href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a><p style="font-size:14px;color:var(--muted)">${esc(s[2])}</p></div>`).join("")}</div>`;
}

function devCard(i){const d=DEV[i];return `<div class="card tint" style="--c:${d.c}"><h3 style="margin-top:0">کودک ${d.age}</h3>
 <div class="facts"><div class="fact"><b>🏃 رشد جسمی و حرکتی</b>${esc(d.body)}</div><div class="fact"><b>🧩 رشد شناختی</b>${esc(d.mind)}</div><div class="fact"><b>💬 رشد زبانی</b>${esc(d.lang)}</div><div class="fact"><b>🤝 رشد اجتماعی ـ عاطفی</b>${esc(d.social)}</div></div>
 <h4>💛 نیازهای این مرحله</h4><p>${esc(d.needs)}</p><h4>🇬🇧 یعنی در کلاس انگلیسی</h4><p>${esc(d.eng)}</p></div>`}
function opts(arr){return arr.map(x=>`<option>${esc(x)}</option>`).join("")}
function viewAssistant(){
 return `<h2>✨ دستیار هوشمند</h2><p class="lead">با یک کلیک یک طرح درس یا بازی تازه بسازید، یا یک مقاله‌ی انگلیسی را ترجمه کنید.</p>
 <div class="card"><h3 style="margin-top:0">🎲 ساخت طرح درس یا بازی</h3>
 <div class="two">
  <div><label>سن</label><select id="sAge">${opts(["۳ سال","۴ سال","۵ سال","۶ سال","۷ سال","ترکیبی ۳ تا ۶"])}</select></div>
  <div><label>موضوع یا لغت‌ها</label><input type="text" id="sTopic" placeholder="مثلاً: میوه‌ها، رنگ‌ها، حیوانات مزرعه"></div>
  <div><label>هوش گاردنر</label><select id="sInt">${opts(["همه‌ی هوش‌ها (ترکیبی)",...GARDNER.map(g=>g.fa)])}</select></div>
  <div><label>رویکرد</label><select id="sApp">${opts(["آزاد / ترکیبی",...APPROACHES.map(a=>a.fa)])}</select></div>
  <div><label>نیاز ویژه در کلاس</label><select id="sNeed">${opts(["ندارد",...NEEDS.map(n=>n.fa)])}</select></div>
  <div><label>نوع خروجی</label><select id="sType">${opts(["طرح درس کامل یک جلسه","یک بازی جدید","۵ فعالیت کوتاه","آهنگ یا چانت ساده"])}</select></div>
 </div>
 <button class="go" id="genBtn">بساز ✨</button> <button class="ghost" id="copyGen" style="display:none">کپی</button>
 <div class="out" id="genOut" style="display:none"></div></div>
 <div class="card"><h3 style="margin-top:0">🌐 ترجمه‌ی مقاله (انگلیسی و فارسی کنار هم)</h3>
 <label>متن انگلیسی مقاله را اینجا بچسبانید</label><textarea id="trIn" class="ltr" placeholder="Paste the English article text here…"></textarea>
 <label><input type="checkbox" id="trSum" checked> یک خلاصه و «کاربرد در کلاس» هم اضافه کن</label>
 <button class="go" id="trBtn">ترجمه کن 🌐</button>
 <div id="trOut"></div></div>
 <p id="noAI" class="warn" style="display:none">این ابزارها فقط وقتی سایت داخل Claude باز شده کار می‌کنند.</p>`;
}

const RENDER = {home:viewHome,ages:viewAges,gardner:viewGardner,needs:viewNeeds,approaches:viewApproaches,finland:viewFinland,articles:viewArticles,assistant:viewAssistant};

function route(){
 let h=(location.hash||"#home").slice(1);
 let anchor=null;
 if(h.startsWith("g-")){anchor=h;h="gardner"}
 else if(h.startsWith("n-")){anchor=h;h="needs"}
 else if(h.startsWith("a-")){anchor=h;h="approaches"}
 if(!RENDER[h]) h="home";
 document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.dataset.k===h||(!!window.KNOW_K&&window.KNOW_K.includes(h)&&a.dataset.k==="knowledge")));
 const on=document.querySelector("nav a.on"); if(on) on.scrollIntoView({inline:"center",block:"nearest"});
 $("#app").innerHTML=`<section class="view on">${RENDER[h]()}</section>`;
 if(h==="assistant") wireAssistant();
 if(anchor){const el=document.getElementById(anchor); if(el){el.open=true; setTimeout(()=>el.scrollIntoView({behavior:"smooth",block:"start"}),50);} }
 else window.scrollTo(0,0);
}
document.addEventListener("click",e=>{
 const dv=e.target.closest("[data-dev]");
 if(dv){document.querySelectorAll("[data-dev]").forEach(x=>x.classList.toggle("on",x===dv)); document.getElementById("devBox").innerHTML=devCard(+dv.dataset.dev); return;}
 const b=e.target.closest("[data-age]");
 if(b){store("age",b.dataset.age); route();}
});
window.addEventListener("hashchange",route);
route();

/* ============================ AI (sample capability) ============================ */
let samplePromise = (window.claude && window.claude.use) ? window.claude.use("sample") : Promise.resolve(null);
async function getSample(){ try{ return await samplePromise; }catch(e){ return null; } }

async function wireAssistant(){
 const sample = await getSample();
 if(!sample){ const n=$("#noAI"); if(n) n.style.display="block"; ["#genBtn","#trBtn"].forEach(s=>{const x=$(s); if(x) x.disabled=true}); return; }
 const genBtn=$("#genBtn"); if(!genBtn) return;
 genBtn.onclick=async()=>{
  const out=$("#genOut"); out.style.display="block"; out.textContent="در حال فکر کردن…"; genBtn.disabled=true;
  const p=`You are an expert early-childhood English teacher trainer. Write ONLY in Persian (Farsi), but put every English phrase the teacher will say to children in English.
Create: ${$("#sType").value}
Children's age: ${$("#sAge").value}
Topic / vocabulary: ${$("#sTopic").value||"به انتخاب خودت، یک موضوع مناسب"}
Gardner intelligence focus: ${$("#sInt").value}
Teaching approach: ${$("#sApp").value}
Special need present in class: ${$("#sNeed").value}
Requirements: play-based, practical for an Iranian preschool classroom with limited budget, give timings, materials list, exact English teacher phrases, and if a special need is present include specific adaptations for that child. Use short headings and bullet points. Plain text, no markdown tables.`;
  try{
   const r=await sample(p,{modelTier:"default",cache:false,onText:({text})=>{out.textContent=text}});
   out.textContent=r.text; $("#copyGen").style.display="inline-block";
  }catch(err){ out.textContent = err && err.code==="rate_limited" ? "کمی صبر کنید و دوباره امتحان کنید." : "متأسفانه ساخته نشد. دوباره امتحان کنید."; }
  genBtn.disabled=false;
 };
 $("#copyGen").onclick=async()=>{try{await navigator.clipboard.writeText($("#genOut").textContent); $("#copyGen").textContent="کپی شد ✓"}catch(e){$("#copyGen").textContent="کپی نشد"}};
 const trBtn=$("#trBtn");
 trBtn.onclick=async()=>{
  const txt=$("#trIn").value.trim(); const out=$("#trOut");
  if(!txt){out.innerHTML=`<p class="warn">اول متن انگلیسی را بچسبانید.</p>`;return;}
  trBtn.disabled=true; out.innerHTML=`<div class="out">در حال ترجمه…</div>`;
  const p=`Translate the following English text into fluent, natural Persian (Farsi) for an Iranian preschool English teacher. Split the text into paragraphs. Return ONLY JSON of the form {"pairs":[{"en":"original paragraph","fa":"Persian translation"}]${$("#trSum").checked?',"summary":"a 3-4 sentence Persian summary","classroom":"2-4 practical Persian tips for applying this in a 3-7 year-old English class"':''}}.
TEXT:
${txt.slice(0,12000)}`;
  try{
   const j=await sample.json(p,{modelTier:"default"});
   let html=(j.pairs||[]).map(x=>`<div class="bi" style="margin-top:10px"><div class="enbox">${esc(x.en)}</div><div class="fabox">${esc(x.fa)}</div></div>`).join("");
   if(j.summary) html=`<div class="ok" style="margin-top:12px"><b>خلاصه:</b> ${esc(j.summary)}</div>`+html;
   if(j.classroom) html+=`<div class="card" style="margin-top:12px"><b>👉 کاربرد در کلاس:</b><div style="white-space:pre-wrap">${esc(Array.isArray(j.classroom)?j.classroom.join("\n"):j.classroom)}</div></div>`;
   out.innerHTML=html||`<p class="warn">ترجمه خالی بود. دوباره امتحان کنید.</p>`;
  }catch(err){ out.innerHTML=`<p class="warn">${err && err.code==="rate_limited"?"کمی صبر کنید و دوباره امتحان کنید.":"ترجمه انجام نشد. دوباره امتحان کنید."}</p>`; }
  trBtn.disabled=false;
 };
}
