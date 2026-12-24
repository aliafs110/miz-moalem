/* ===================== AI v4: طرح درس دقیق‌تر + سطح زبان معلم + چکیده‌ی اخبار ===================== */

/* ---------- ۱. طرح درس: اول خواسته‌ی معلم استخراج می‌شود، بعد طرح با همان موضوع ساخته و چک می‌شود ---------- */
const GKEYS = GARDNER.map(g=>`${g.k}=${g.fa}`).join(", ");
smartCtx = function(c, hasDesc){ syncSize(c); const T=THEMES[c.theme]||{}; const occ=(!hasDesc&&typeof occForClass==="function")?occForClass(c):null;
 const kids=(c.kids||[]).filter(k=>k.name||(k.traits||[]).length).map((k,i)=>`کودک ${i+1}: ${(k.traits||[]).map(t=>TRAITS[t]?TRAITS[t].fa:t).join("، ")||"-"}`);
 return `Background settings from the app (use ONLY where the teacher's request says nothing): format=${(FORMAT_OPTS.find(f=>f[0]===c.format)||["",c.format])[1]}, children=${c.count}, age=${c.age==="mix"?"mixed 3-7":c.age}, duration=${c.dur} minutes, English level=${c.level}, space=${c.space}, approach=${c.approach}${hasDesc?"":`, default topic=${T.fa||""} (${(T.vocab||[]).join(", ")})`}, class traits=${allTraits(c).map(t=>TRAITS[t].fa).join("، ")||"none"}, children=${kids.join(" | ")||"not specified"}${occ?`, occasion=${occ.fa}`:""}.`; };
async function smartExtract(desc){
 const R=await aiAsk(`Read this Persian description from a preschool English teacher and extract exactly what she asked for. Do not invent anything.
"""${desc}"""
Intelligence keys: ${GKEYS}.
JSON: {"topic_fa":"the lesson topic in Persian, exactly as she said","topic_en":"the topic in English (e.g. seasons)","intelligences":["keys she mentioned"],"children":"number/ages if mentioned","special_needs":["e.g. ADHD — as she said"],"approach":"","materials":[""],"wishes":["every other request"]}`,{json:true,temp:0.1});
 return R||{}; }
function smartPrompt2(c,desc,X){ const hist=AIHIST().plan.slice(0,12);
 const focusK=uniq([...(c.smartIntel||[]),...((X.intelligences||[]).filter(k=>GARDNER.find(g=>g.k===k)))]);
 const focus=focusK.map(k=>(GARDNER.find(g=>g.k===k)||{}).fa).filter(Boolean);
 const topic=X.topic_fa||X.topic_en?`${X.topic_fa||""} (${X.topic_en||""})`:"";
 return `HARD REQUIREMENTS FROM THE TEACHER — the plan is WRONG if it breaks any of these:
1. LESSON TOPIC: ${topic||"(not given — choose a suitable topic)"}. Title, target words, phrases, songs, videos and EVERY activity must be about this topic. ${topic?"Do NOT use any other topic, holiday or occasion (e.g. no Yalda, no fruits) unless it is part of this topic.":""}
2. INTELLIGENCES TO DEVELOP: ${focus.join("، ")||"choose a balanced mix"}. Most activities must clearly develop these intelligences while practising the topic's English.
3. CHILDREN / NEEDS: ${[X.children,(X.special_needs||[]).join("، ")].filter(Boolean).join(" — ")||"as in settings"}. Give concrete adaptations for these children inside each activity.
4. OTHER WISHES: ${[(X.wishes||[]).join("؛ "),X.approach,(X.materials||[]).join("، ")].filter(Boolean).join(" | ")||"-"}.
Teacher's full words: """${desc}"""

${smartCtx(c,true)}

You are a senior early-years EFL teacher trainer (Cambridge Pre A1 / CELTA-YL level). Design a professional, ready-to-teach lesson that FUSES the topic's English with the chosen intelligences: every activity practises the target words/phrases THROUGH an intelligence (e.g. spatial = draw/build/arrange pictures and name them in English; linguistic = story, rhyme, word games; musical = chant with the words; bodily = TPR game; logical = sort/sequence/count in English; naturalist = classify real objects; interpersonal = pair/team exchange; intrapersonal = choose/feel/reflect in English). Never an MI activity without English.
Captivating: a story/character hook through the whole lesson, surprise, mystery bag, puppets, real objects, a small mission. Original games; do not repeat: ${JSON.stringify(hist)}.
Stages Warm-up/Hook → Presentation → Controlled practice → Freer practice → Closure; each with purpose, interaction pattern, exact English teacher script with Persian meaning, what children say, transition, differentiation, and which intelligences it develops. Age pacing (3-4 yrs: seated ≤4 min). Real well-known kids songs/videos on THIS topic with precise YouTube search queries (Super Simple Songs, Dream English Kids, Maple Leaf Learning…). Safety: nothing small for under-4s.
JSON schema:
{"title":"","summary":"","objectives":[""],"focus_intelligences":[""],"words":[{"en":"","fa":"","gesture":""}],"phrases":[{"en":"","fa":""}],"prep":[""],"materials":{"print":[""],"real":[""],"art":[""],"av":[""],"online":[""],"reward":[""]},"phases":[{"min":5,"icon":"emoji","stage":"","title":"","intel":[""],"interaction":"","purpose":"","steps":[""],"say":[{"en":"","fa":""}],"kids_do":"","game":{"name":"","setup":"","rules":[""],"kids_say":[""],"variations":[""]},"differentiation":[""],"song_query":"","video_query":"","transition":""}],"children":[{"name":"","plan":[""]}],"behavior":[""],"assessment":[""],"plan_b":"","extension":"","parent_message":"","home_activity":""}
Minutes sum to ${c.dur}. Write all explanations in fluent Persian (Farsi script), English only for classroom language.`; }
function onTopic(P,X){ const t=[X.topic_en,X.topic_fa].filter(Boolean); if(!t.length) return true; const blob=JSON.stringify([P.title,P.summary,P.words,P.phases&&P.phases.map(p=>p.title)]).toLowerCase();
 return t.some(x=>String(x).toLowerCase().split(/[\s,،()]+/).filter(w=>w.length>2).some(w=>blob.includes(w.replace(/s$/,"")))); }
const _smartRunOld = smartRun;
smartRun = async function(mode){ const desc=((document.getElementById("spDesc")||{}).value||"").trim(); if(mode==="rev"||!desc) return _smartRunOld(mode);
 if(SP_BUSY) return; const c=cur(); const out=document.getElementById("spOut"); if(!out) return; SP_BUSY=true; c.smartDesc=desc; save();
 aiBusy(out,"۱/۲ در حال فهمیدن خواسته‌ی شما…"); out.scrollIntoView({behavior:"smooth",block:"start"});
 try{ let X={}; try{ X=await smartExtract(desc); }catch(e){ X={}; }
  const o1=document.getElementById("spOut"); aiBusy(o1,`۲/۲ در حال طراحی طرح درس${X.topic_fa?` «${X.topic_fa}»`:""}… (۲۰ تا ۶۰ ثانیه)`);
  let P=smartFix(c,await aiAsk(smartPrompt2(c,desc,X),{json:true,temp:0.8,budget:120000}));
  if(!onTopic(P,X)){ aiBusy(document.getElementById("spOut"),"طرح اول از موضوع شما دور بود؛ در حال اصلاح…"); P=smartFix(c,await aiAsk(smartPrompt2(c,desc,X)+`\n\nWARNING: your previous answer ignored the topic "${X.topic_en||X.topic_fa}". The whole lesson MUST be about it.`,{json:true,temp:0.6,budget:120000})); }
  if(!P.phases.length) throw new Error("پاسخ ناقص بود؛ دوباره بزنید.");
  c.smartPlan=P; c.smartHist=[{t:P.title,d:iso(todayD()),P},...(c.smartHist||[]).filter(h=>h.t!==P.title)].slice(0,6); save(); aiRemember("plan",P.title||"");
  const o=document.getElementById("spOut"); if(o){ o.innerHTML=smartHTML(c,P); fillVideos(o); } }
 catch(e){ aiErr(document.getElementById("spOut")||out,e); }
 SP_BUSY=false; };

/* ---------- ۲. سطح زبان معلم و برنامه‌ی روزانه‌ی ۴۰ دقیقه‌ای ---------- */
const TQ=[ // [سطح، سؤال، گزینه‌ها، شماره‌ی جواب درست]
["A1","She ___ a teacher.",["am","is","are","be"],1],["A1","I have two ___.",["child","childs","children","childrens"],2],["A1","___ you like apples?",["Does","Are","Do","Is"],2],["A1","The book is ___ the table.",["on","at","in to","of"],0],["A1","Yesterday we ___ to the park.",["go","goes","went","gone"],2],
["A2","She has lived here ___ 2019.",["for","since","from","ago"],1],["A2","This bag is ___ than that one.",["heavy","heavyer","heavier","more heavy"],2],["A2","If it rains, we ___ inside.",["stay","will stay","stayed","would stay"],1],["A2","I'm not used to ___ up early.",["get","getting","got","be getting"],1],["A2","Choose the closest meaning: 'shy'",["confident","timid","angry","lazy"],1],
["B1","By the time we arrived, the class ___.",["already started","has already started","had already started","was already start"],2],["B1","The children were asked ___ quietly.",["sit","to sit","sitting","sat"],1],["B1","I wish I ___ more time to prepare.",["have","had","will have","am having"],1],["B1","She suggested ___ a song first.",["to sing","singing","sing","we singing"],1],["B1","'Hand in' your homework means:",["submit it","hide it","copy it","repeat it"],0],["B1","Neither the kids ___ the teacher knew the answer.",["or","and","nor","but"],2],
["B2","Had I known about the activity, I ___ the materials.",["would prepare","would have prepared","had prepared","will prepare"],1],["B2","The lesson was cancelled, ___ was disappointing.",["that","what","which","it"],2],["B2","She's the teacher ___ methods inspired me.",["who","whose","whom","which"],1],["B2","Choose the best word: The new rules will ___ next term.",["take effect","make effect","give effect","do effect"],0],["B2","It's high time we ___ the curriculum.",["update","updated","will update","have updated"],1],["B2","'To scaffold' learning means to:",["test students strictly","give temporary support","remove all help","punish mistakes"],1],["B2","Not only ___ late, but he also forgot his book.",["he was","was he","he is","did he"],1],
["C1","The findings, ___ preliminary, suggest a clear trend.",["despite","albeit","although being","however"],1],["C1","Seldom ___ such engaged learners.",["I have seen","have I seen","I saw","did I saw"],1],["C1","Choose the most natural: She ___ a strong rapport with parents.",["has built up","has made up","has set off","has put on"],0],["C1","'Tacit' knowledge is knowledge that is:",["written in books","unspoken / implied","outdated","false"],1],["C1","The workshop was ___ informative; I learned a lot.",["highly","greatly","strongly","deeply"],0],["C1","Were the policy ___, many schools would benefit.",["to implement","implemented","implementing","be implemented"],1],["C1","Which sentence is correct?",["The data shows that…","The datas show that…","The data showing that…","The data are shows…"],0]];
const TLEV=["A1","A2","B1","B2","C1","C2"];
function tsGet(){ try{ return JSON.parse(localStorage.getItem("tenglish")||"{}"); }catch(e){ return {}; } }
function tsSet(s){ try{ localStorage.setItem("tenglish",JSON.stringify(s)); }catch(e){} }
function tsLevelFromMCQ(ans){ const by={}; TQ.forEach((q,i)=>{ by[q[0]]=by[q[0]]||[0,0]; by[q[0]][1]++; if(ans[i]===q[3]) by[q[0]][0]++; });
 let lev="A1"; for(const L of ["A1","A2","B1","B2","C1"]){ const [ok,n]=by[L]||[0,1]; if(ok/n>=0.6) lev=L==="C1"?"C1":TLEV[TLEV.indexOf(L)+1]; else break; }
 const total=TQ.reduce((s,q,i)=>s+(ans[i]===q[3]?1:0),0); return {lev,total,by}; }
function teacherCard(){ const s=tsGet();
 if(s.testing) return `${v3css()}<div class="card" style="border:2px solid #7a6ff0"><h3 style="margin-top:0">📝 آزمون سطح زبان انگلیسی</h3><p style="font-size:14px">۳۰ سؤال، حدود ۱۵ دقیقه. اگر جوابی را نمی‌دانید، حدس نزنید و رد شوید تا سطح دقیق‌تر سنجیده شود.</p>
 ${TQ.map((q,i)=>`<div class="act"><div class="t" style="direction:ltr;text-align:left">${i+1}. ${esc(q[1])}</div><div class="chips" style="direction:ltr">${q[2].map((o,j)=>`<button class="chip ${s.ans&&s.ans[i]===j?"on":""}" data-tq="${i}_${j}">${esc(o)}</button>`).join("")}</div></div>`).join("")}
 <h4>✍️ بخش نوشتن</h4><p style="font-size:14px">در ۶ تا ۱۰ جمله به انگلیسی بنویسید یا بگویید: «یک روز معمولی در کلاس شما چطور است و چه چیزی را در تدریس دوست دارید؟»</p>
 <textarea id="tsWrite" style="min-height:120px;direction:ltr;text-align:left">${esc(s.write||"")}</textarea>${micBtn("tsWrite").replace('class="mic"','class="mic" style="background:#7a6ff0;color:#fff"')}
 <p style="font-size:12px;color:var(--muted)">(صحبت کردن هم سنجیده می‌شود: اگر با صدا بگویید، تلفظ و روانی تقریبی هم در نظر گرفته می‌شود.)</p>
 <button class="go" id="tsDone">✅ پایان آزمون و دیدن سطح</button> <button class="ghost" id="tsCancel">انصراف</button><div id="tsOut"></div></div>`;
 if(!s.level) return `${v3css()}<div class="v3hero" style="background:linear-gradient(135deg,#3d8bfd,#7a6ff0)"><h3>🇬🇧 رشد زبان انگلیسی خودم</h3><p>یک آزمون کوتاه سطح زبان (حدود ۱۵ دقیقه) بدهید تا سطحتان سنجیده شود. بعد هر روز یک برنامه‌ی <b>۴۰ دقیقه‌ای</b> مخصوص سطح و کار شما (معلم زبان کودک) ساخته می‌شود.</p><button class="go" id="tsStart" style="background:#fff;color:#3d8bfd">📝 شروع آزمون</button></div>`;
 const today=iso(todayD()); const d=(s.days||{})[today]||{}; const streak=tsStreak(s);
 return `${v3css()}<div class="v3hero" style="background:linear-gradient(135deg,#3d8bfd,#7a6ff0)"><h3>🇬🇧 رشد زبان انگلیسی خودم</h3>
 <p>سطح فعلی: <b style="font-size:20px">${esc(s.level)}</b> · آزمون: ${esc(s.testDate||"")} · 🔥 ${faN(streak)} روز پشت سر هم</p>
 ${s.report?`<details style="background:rgba(255,255,255,.15);border:0;color:#fff"><summary style="color:#fff">📊 گزارش سطح من</summary><div style="color:#fff;font-size:14px;white-space:pre-wrap">${esc(s.report)}</div></details>`:""}
 <button class="ghost" id="tsRetest" style="font-size:13px">آزمون دوباره</button></div>
 <div class="card tint" style="--c:#3d8bfd"><h3 style="margin-top:0">⏱️ برنامه‌ی ۴۰ دقیقه‌ای امروز</h3><div id="tsDay">${d.plan?tsDayHTML(d):`<div class="out">⏳ در حال ساختن برنامه‌ی امروز…</div>`}</div></div>`; }
function tsStreak(s){ let n=0; let d=todayD(); for(let i=0;i<365;i++){ const k=iso(d); const x=(s.days||{})[k]; if(x&&x.plan&&x.done&&x.done.length>=Math.max(1,(x.plan.blocks||[]).length-1)) n++; else if(i>0) break; d=addDays(d,-1); } return n; }
function tsDayHTML(d){ const P=d.plan; const done=d.done||[];
 return `${P.focus?`<p>🎯 <b>تمرکز امروز:</b> ${esc(P.focus)}</p>`:""}${(P.blocks||[]).map((b,i)=>`<div class="act" style="${done.includes(i)?"opacity:.55":""}"><label style="display:flex;gap:8px;align-items:flex-start;font-weight:400"><input type="checkbox" data-tsb="${i}" ${done.includes(i)?"checked":""} style="margin-top:6px"><span><b>${esc(b.title||"")}</b> <span class="pill">${faN(b.min||"")} دقیقه</span><br>${esc(b.how||"")}${b.example?`<div class="say2"><span class="en">${esc(b.example)}</span></div>`:""}${b.query?`<div class="vb" style="font-size:13px">${linkA("▶️ یوتیوب",yt(b.query))} · ${linkA("🇮🇷 آپارات",aparat(b.query))}</div>`:""}</span></label></div>`).join("")}
 ${P.words&&P.words.length?`<h4>🔤 کلمه‌ها و عبارت‌های امروز</h4>${sayL(P.words)}`:""}${P.tip?`<p style="font-size:14px">💡 ${esc(P.tip)}</p>`:""}<button class="ghost" id="tsNewDay">🔄 برنامه‌ی دیگری برای امروز</button>`; }
async function tsMakeDay(force){ const s=tsGet(); if(!s.level) return; const today=iso(todayD()); s.days=s.days||{}; if(s.days[today]&&s.days[today].plan&&!force) return;
 const box=document.getElementById("tsDay"); if(box) box.innerHTML=`<div class="out">⏳ در حال ساختن برنامه‌ی امروز…</div>`;
 const dayN=Object.keys(s.days).length+1; const wd=FA_WD?FA_WD[new Date().getDay()]:"";
 const prev=Object.values(s.days).slice(-6).map(x=>x.plan&&x.plan.focus).filter(Boolean);
 try{ const P=await aiAsk(`Create today's 40-minute English self-study session for an Iranian preschool English teacher. Her level: ${s.level} (test notes: ${(s.report||"").slice(0,400)}). Day ${dayN} of her programme, weekday ${wd}. Balance over the week: listening, speaking & pronunciation, vocabulary, grammar in use, reading, writing, and classroom language/storytelling for young learners. Recent focuses (vary them): ${JSON.stringify(prev)}.
Use free resources reachable from Iran (YouTube search queries, podcasts like 6 Minute English / ESL Pod, BBC Learning English, Cambridge "Teaching English" ideas) and active practice (shadowing, speaking to the phone, writing a short paragraph, recording herself telling a children's story). Each block concrete and doable alone on a phone.
JSON: {"focus":"Persian","blocks":[{"min":10,"title":"Persian","how":"Persian step-by-step instructions","example":"English sample sentence(s) or empty","query":"English YouTube search query or empty"}],"words":[{"en":"","fa":""}],"tip":"Persian"} — blocks must total exactly 40 minutes, 4-5 blocks, 6 useful words/expressions at her level.`,{json:true,temp:0.8});
  P.blocks=AR(P.blocks).filter(b=>b&&typeof b==="object").map(b=>({min:+b.min||10,title:ST_(b.title),how:ST_(b.how),example:ST_(b.example),query:ST_(b.query)})); P.words=AR(P.words); P.focus=ST_(P.focus); P.tip=ST_(P.tip);
  if(!P.blocks.length) throw new Error("پاسخ ناقص بود");
  const s2=tsGet(); s2.days=s2.days||{}; s2.days[today]={plan:P,done:[]}; tsSet(s2); const b2=document.getElementById("tsDay"); if(b2) b2.innerHTML=tsDayHTML(s2.days[today]); }
 catch(e){ const b2=document.getElementById("tsDay"); if(b2) b2.innerHTML=`<div class="warn">برنامه‌ی امروز ساخته نشد (${esc(e.message||e)}). <button class="ghost" id="tsNewDay">دوباره</button></div>`; } }
async function tsFinish(){ const s=tsGet(); s.ans=s.ans||{}; s.write=(document.getElementById("tsWrite")||{}).value||""; const out=document.getElementById("tsOut");
 const m=tsLevelFromMCQ(s.ans); aiBusy(out,"در حال بررسی جواب‌ها و نوشته‌ی شما…");
 let level=m.lev, report=`بخش چندگزینه‌ای: ${m.total} از ${TQ.length} درست. ${Object.entries(m.by).map(([L,[a,b]])=>`${L}: ${a}/${b}`).join(" · ")}`;
 if(s.write.trim().split(/\s+/).length>=15){ try{ const R=await aiAsk(`Assess this English text (written or speech-transcribed) by an Iranian preschool English teacher. Multiple-choice result suggests ${m.lev}. Give a CEFR level for her productive English and concise feedback.
Text: """${s.write}"""
JSON: {"level":"A1|A2|B1|B2|C1|C2","strengths":["Persian"],"improve":["Persian, specific"],"corrected":"a corrected version of her text in English"}`,{json:true,temp:0.2});
  const L=String(R.level||"").toUpperCase(); if(TLEV.includes(L)){ const a=TLEV.indexOf(m.lev), b=TLEV.indexOf(L); level=TLEV[Math.round((a+b)/2-0.01)]||m.lev; }
  report+=`\n\nنوشتن/صحبت: ${L}\n✅ نقاط قوت: ${AR(R.strengths).map(ST_).join("؛ ")}\n🎯 برای بهتر شدن: ${AR(R.improve).map(ST_).join("؛ ")}\n\n✍️ نسخه‌ی اصلاح‌شده:\n${ST_(R.corrected)}`; }catch(e){} }
 s.level=level; s.report=report; s.testDate=faDate(todayD()); s.testing=false; tsSet(s); rerender(true); setTimeout(()=>tsMakeDay(true),200); }

/* ---------- ۳. چکیده‌ی هوشمند اخبار ---------- */
function ndGet(){ try{ return JSON.parse(localStorage.getItem("newsdigest")||"null"); }catch(e){ return null; } }
function newsDigestHTML(D){ const stars=n=>"⭐".repeat(Math.max(1,Math.min(3,+n||1)));
 const items=AR(D.items).filter(x=>x&&typeof x==="object").sort((a,b)=>(+b.importance||0)-(+a.importance||0));
 return `${D.summary?`<p>${esc(ST_(D.summary))}</p>`:""}${items.map(x=>`<div class="act"><div class="t">${stars(x.importance)} ${esc(ST_(x.title))}</div>${x.why?`<p style="font-size:14px;margin:2px 0">${esc(ST_(x.why))}</p>`:""}${x.action?`<p style="font-size:14px;margin:2px 0">👉 <b>برای شما:</b> ${esc(ST_(x.action))}</p>`:""}</div>`).join("")}
 ${AR(D.today).length?`<h4>✅ کارهای پیشنهادی امروز</h4><ul class="clean do">${li(AR(D.today).map(ST_))}</ul>`:""}<button class="ghost" id="ndAgain">🔄 چکیده‌ی دوباره</button>`; }
async function newsDigestRun(force){ const box=document.getElementById("ndBox"); if(!box||!NEWS||!(NEWS.items||[]).length) return;
 const key=String(NEWS.updated||NEWS.updated_fa||""); const old=ndGet(); if(old&&old.key===key&&!force){ box.innerHTML=newsDigestHTML(old.D); return; }
 box.innerHTML=`<div class="out">⏳ در حال خلاصه کردن خبرهای امروز…</div>`;
 const list=NEWS.items.slice(0,24).map((i,n)=>`${n+1}. [${i.topic||""}] ${i.fa_title||i.title}${i.summary?" — "+String(i.summary).slice(0,160):""}`).join("\n");
 try{ const D=await aiAsk(`These are today's news items/articles for an Iranian preschool English teacher (play-based, multiple intelligences, special needs). Write a short Persian digest: what happened today and what matters for her own professional growth and her classes. Rate importance 1-3 for her (3 = act on it now). Give a concrete action she can take in class or for her growth. Ignore items that are irrelevant to her.
${list}
JSON: {"summary":"2-3 Persian sentences: the big picture today","items":[{"title":"Persian","importance":3,"why":"Persian, 1 sentence","action":"Persian, concrete"}],"today":["2-4 short Persian action items for today"]} — max 7 items, most important first.`,{json:true,temp:0.4});
  try{ localStorage.setItem("newsdigest",JSON.stringify({key,D})); }catch(e){} const b2=document.getElementById("ndBox"); if(b2) b2.innerHTML=newsDigestHTML(D); }
 catch(e){ const b2=document.getElementById("ndBox"); if(b2) b2.innerHTML=`<div class="warn">چکیده ساخته نشد (${esc(e.message||e)}). <button class="ghost" id="ndAgain">دوباره</button></div>`; } }

/* ---------- اتصال ---------- */
{ const og=RENDER.growth; RENDER.growth=()=>{ const h=og(); setTimeout(()=>{ if(document.getElementById("tsDay")) tsMakeDay(false); },80); try{ const i=h.indexOf("</h2>"); const card=teacherCard(); return i<0?card+h:h.slice(0,i+5)+card+h.slice(i+5); }catch(e){ console.warn(e); return h; } };
  const on=RENDER.news; RENDER.news=()=>{ const h=on(); setTimeout(()=>newsDigestRun(false),80); try{ const i=h.indexOf("</h2>"); const card=`${v3css()}<div class="card" style="border:2px solid #f0a020;background:#fffaf0"><h3 style="margin-top:0">🧭 چکیده‌ی امروز برای شما</h3><div id="ndBox">${NEWS?"":(NEWS_ERR?`<div class="warn">خبرها نرسید؛ اینترنت را چک کنید.</div>`:`<div class="out">⏳ منتظر رسیدن خبرها…</div>`)}</div></div>`; return i<0?card+h:h.slice(0,i+5)+card+h.slice(i+5); }catch(e){ return h; } }; }
document.addEventListener("click",async e=>{
 const id=e.target.id;
 if(id==="tsStart"||id==="tsRetest"){ const s=tsGet(); s.testing=true; s.ans={}; s.write=""; tsSet(s); rerender(); return; }
 if(id==="tsCancel"){ const s=tsGet(); s.testing=false; tsSet(s); rerender(); return; }
 const q=e.target.closest("[data-tq]"); if(q){ const [i,j]=q.dataset.tq.split("_").map(Number); const s=tsGet(); s.ans=s.ans||{}; s.ans[i]=j; s.write=(document.getElementById("tsWrite")||{}).value||s.write; tsSet(s); q.parentElement.querySelectorAll(".chip").forEach(b=>b.classList.toggle("on",b===q)); return; }
 if(id==="tsDone"){ e.target.disabled=true; await tsFinish(); return; }
 if(id==="tsNewDay"){ tsMakeDay(true); return; }
 const tb=e.target.closest("[data-tsb]"); if(tb){ const s=tsGet(); const t=iso(todayD()); const d=(s.days||{})[t]; if(!d) return; const i=+tb.dataset.tsb; d.done=d.done||[]; d.done=d.done.includes(i)?d.done.filter(x=>x!==i):[...d.done,i]; tsSet(s); tb.closest(".act").style.opacity=d.done.includes(i)?".55":"1"; return; }
 if(id==="ndAgain"){ newsDigestRun(true); return; }
});
document.addEventListener("input",e=>{ if(e.target.id==="tsWrite"){ const s=tsGet(); s.write=e.target.value; tsSet(s); } });
/* === END AI v4 === */
