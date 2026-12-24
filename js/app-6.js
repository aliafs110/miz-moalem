const MP_FRAMES = [["none","بدون قاب"],["band","نوار پایین با آیدی"],["title","قاب رنگی با عنوان"]];
let MP = {files:[], topic:"craft", theme:"", note:"", title:"", fmt:"post", frame:"band", v:0, out:false};
function mpCaptions(){
 const T = MP.theme && THEMES[MP.theme] ? THEMES[MP.theme] : null;
 const h=igHandle(); const sign=h?`\n\n📩 ثبت‌نام و مشاوره: دایرکت یا ${h}`:"\n\n📩 برای ثبت‌نام و مشاوره دایرکت بدهید.";
 const note = MP.note ? `\n\n${MP.note}` : "";
 const words = T ? `\n🔤 کلمه‌های این جلسه: ${T.vocab.slice(0,5).join("، ")}` : "";
 const th = T ? `«${T.fa}»` : "امروز";
 const C = {
  craft:[`🎨 کاردستی این هفته‌ی بچه‌ها با موضوع ${th}!${note}\nهر کاردستی برای ما یعنی چند کلمه‌ی جدید انگلیسی که با دست ساخته و با دل یاد گرفته می‌شود 💛${words}`,`دست‌های کوچک، ایده‌های بزرگ ✂️🎨${note}\nبچه‌ها در کلاس ما زبان را با ساختن، رنگ زدن و بازی یاد می‌گیرند.${words}`,`این کار بچه‌های ماست 😍 کدامش را بیشتر دوست دارید؟${note}${words}\n\nدر کامنت بگویید 👇`],
  room:[`کلاس امروز آماده‌ی بچه‌هاست ✨${note}\nکارت‌ها، عروسک‌ها و کلی بازی برای یاد گرفتن ${th} 🌈${words}`,`پشت صحنه‌ی یک کلاس بازی‌محور 🧸${note}\nهر وسیله‌ای که می‌بینید، یک بازی و چند کلمه‌ی انگلیسی است.${words}`,`حدس بزنید امروز با این وسایل چه بازی‌ای داریم؟ 🤔${note}\nجواب را در کامنت بنویسید 👇${words}`],
  game:[`🎲 بازی امروز کلاس!${note}\nوقتی یادگیری بازی باشد، بچه‌ها خودشان دنبالش می‌روند 🌈${words}`,`یاد گرفتن ${th} با بازی، خنده و حرکت 🤸${note}\nاین بازی را در خانه هم می‌توانید با کودکتان انجام دهید.${words}`,`در کلاس ما هیچ‌کس پشت میز نمی‌نشیند 😄${note}\nبازی و حرکت قلب آموزش زبان کودک است.${words}`],
  story:[`📖 قصه‌ی امروز کلاس${note}\nقصه‌گویی یکی از بهترین راه‌های یاد گرفتن زبان برای بچه‌هاست.${words}`,`یک کتاب، یک عروسک و کلی کلمه‌ی جدید 📚🧸${note}\nهفته‌ای یکی دو قصه‌ی کوتاه انگلیسی در خانه خیلی کمک می‌کند.${words}`,`کتاب مورد علاقه‌ی بچه‌های ما این روزها 📖💛${note}\nشما هم پیشنهادی دارید؟ کامنت کنید 👇`],
  music:[`🎵 آهنگ این هفته‌ی کلاس!${note}\nآهنگ و حرکت، کلمه‌ها را در ذهن بچه‌ها ماندگار می‌کند.${words}`,`با آهنگ یاد بگیر، با حرکت به خاطر بسپار 🎶${note}${words}`,`آهنگی که بچه‌ها در خانه هم زمزمه می‌کنند 😍🎵${note}\nاگر کودکتان هم می‌خواند، ویدیویش را برایم بفرستید 💌`],
  teacher:[`سلام! من معلم زبان انگلیسی کودک هستم 👩‍🏫🌈${note}\nکلاس‌های من بازی‌محور است و هر کلمه را با آهنگ، حرکت، قصه و بازی تمرین می‌کنیم تا همه‌ی بچه‌ها با شادی شرکت کنند.`,`چرا آموزش زبان به کودک را دوست دارم؟ 💛${note}\nچون هیچ چیز قشنگ‌تر از لحظه‌ای نیست که یک کودک اولین کلمه‌ی انگلیسی‌اش را با خنده می‌گوید.`,`پشت هر کلاس شاد، ساعت‌ها آماده‌سازی است ✨${note}\nاز آماده کردن کارت‌ها تا طراحی بازی‌ها، همه برای یک لبخند.`],
  occasion:[`🎉 جشن امروز کلاس ما!${note}\nمناسبت‌ها بهترین فرصت برای یاد گرفتن کلمه‌های تازه‌اند.${words}`,`یک روز خاص، یک کلاس خاص 💛${note}${words}`,`بچه‌ها امروز حسابی شاد بودند 🥳${note}\nشما این مناسبت را چطور با بچه‌ها جشن می‌گیرید؟ 👇`],
  progress:[`⭐ پیشرفت بچه‌های ما!${note}\nهر کلمه‌ی جدید یک قدم بزرگ است و ما به همه‌ی قدم‌ها افتخار می‌کنیم 💛`,`از «سکوت» تا «Hello!» 😍${note}\nیادگیری زبان در کودکی قدم‌به‌قدم و با صبر اتفاق می‌افتد.`,`این نتیجه‌ی چند هفته بازی و آهنگ است 🌈${note}\nبه بچه‌ها افتخار می‌کنیم!`],
  online:[`💻 کلاس آنلاین هم می‌تواند پر از بازی و حرکت باشد!${note}\nکلاس‌های آنلاین ما کوتاه، شاد و تعاملی است.${words}`,`از خانه، با خنده، به انگلیسی 🏠🎈${note}${words}`,`بازی «Bring me!» در کلاس آنلاین امروز 😄${note}\nبچه‌ها از خانه وسیله می‌آورند و به انگلیسی معرفی می‌کنند.`],
  kids:[`لحظه‌های شاد کلاس ما 💛${note}\nبچه‌ها زبان را با بازی، آهنگ و دوستی یاد می‌گیرند.${words}`,`یاد گرفتن با هم، قشنگ‌تر است 🤝${note}${words}`,`این‌جا هر کودک دیده می‌شود 🌈${note}\nکلاس‌های کم‌جمعیت یعنی توجه بیشتر به هر کودک.`]
 };
 const tagsExtra = {craft:["#کاردستی_کودک"],room:["#کلاس_زبان_کودک"],game:["#بازی_آموزشی"],story:["#قصه_کودک"],music:["#آهنگ_کودکانه"],teacher:["#معلم_زبان"],occasion:["#جشن_کلاس"],progress:["#پیشرفت_کودک"],online:["#کلاس_آنلاین_کودک"],kids:["#کلاس_زبان_کودک"]}[MP.topic]||[];
 const arr=C[MP.topic]||C.craft; const i=MP.v%arr.length;
 const caps=[0,1,2].map(k=>arr[(i+k)%arr.length]+`\n\n💌 برای دوستانی که کودک دارند بفرستید.`+sign+`\n\n`+igTags(tagsExtra));
 const story={text: MP.title || ({craft:"کاردستی امروز 🎨",room:"کلاس آماده‌ست ✨",game:"بازی امروز 🎲",story:"قصه‌ی امروز 📖",music:"آهنگ این هفته 🎵",teacher:"سلام! 👋",occasion:"جشن کلاس 🎉",progress:"افتخار می‌کنیم ⭐",online:"کلاس آنلاین 💻",kids:"لحظه‌های شاد 💛"}[MP.topic]),
  sticker:({craft:"استیکر Emoji slider: «چقدر دوستش داشتید؟ 😍»",room:"استیکر Quiz: «حدس بزنید امروز چه بازی‌ای داریم؟»",game:"استیکر Poll: «در خانه امتحانش می‌کنید؟ بله / حتماً!»",story:"استیکر Questions: «کتاب مورد علاقه‌ی کودکتان؟»",music:"استیکر Music (همان آهنگ) + Poll",teacher:"استیکر Questions: «هر سؤالی دارید بپرسید»",occasion:"استیکر Emoji slider 🎉",progress:"استیکر Emoji slider 👏",online:"استیکر Poll: «حضوری یا آنلاین؟»",kids:"استیکر Emoji slider 💛"}[MP.topic])};
 const wd=todayD().getDay(); const time = wd===5?"۱۱:۰۰ (جمعه صبح)":"۲۰:۳۰ تا ۲۲:۰۰";
 return {caps, story, time};
}
function mpDraw(img){
 const W=1080, H=MP.fmt==="story"?1920:1350; const cv=document.createElement("canvas"); cv.width=W; cv.height=H; cv.setAttribute("dir","rtl"); cv.style.display="none"; document.body.appendChild(cv);
 const ctx=cv.getContext("2d"); try{ctx.direction="rtl";}catch(e){}
 const st=igSettings().style; const P=PAL[st]||PAL.pastel;
 const pad = MP.frame==="title" ? 50 : 0; const top = MP.frame==="title" ? 190 : 0; const bot = MP.frame==="none" ? 0 : 130;
 if(MP.frame!=="none"){ const g=ctx.createLinearGradient(0,0,W,H); g.addColorStop(0,P.bg[0]); g.addColorStop(1,P.bg[1]); ctx.fillStyle=g; ctx.fillRect(0,0,W,H); }
 const bx=pad, by=pad+top, bw=W-2*pad, bh=H-by-pad-bot;
 const s=Math.max(bw/img.width, bh/img.height); const sw=bw/s, sh=bh/s; const sx=(img.width-sw)/2, sy=(img.height-sh)/2;
 ctx.save(); if(MP.frame==="title"){ rr(ctx,bx,by,bw,bh,40); ctx.clip(); } ctx.drawImage(img,sx,sy,sw,sh,bx,by,bw,bh); ctx.restore();
 ctx.textAlign="center"; ctx.textBaseline="middle";
 if(MP.frame==="title"){ ctx.fillStyle=st==="chic"?"#fff":P.ink; ctx.font=`900 64px ${PFONT}`; const t=MP.title||mpCaptions().story.text; wrapLines(ctx,t,W-120).slice(0,2).forEach((l,i,a)=>ctx.fillText(l,W/2,top/2+pad/2+(i-(a.length-1)/2)*72)); [["A",0.08,"#e8505b"],["B",0.92,"#3d8bfd"]].forEach(([l,x,c])=>{ ctx.font=`900 60px Nunito, ${PFONT}`; ctx.fillStyle=st==="chic"?"#fff":c; ctx.fillText(l,W*x,top/2+pad/2); }); }
 if(MP.frame!=="none"){ ctx.fillStyle=st==="chic"?P.acc:P.ink; ctx.fillRect(0,H-bot,W,bot); ctx.fillStyle=st==="chic"?P.ink:"#fff"; ctx.font=`700 42px Nunito, ${PFONT}`; ctx.save(); try{ctx.direction="ltr";}catch(e){} ctx.fillText((igHandle()||"English for Kids")+"  🌈",W/2,H-bot/2); ctx.restore(); }
 cv.remove(); return cv.toDataURL("image/jpeg",0.92);
}
function mpLoad(file){ return new Promise((res,rej)=>{ const u=URL.createObjectURL(file); const im=new Image(); im.onload=()=>res(im); im.onerror=rej; im.src=u; }); }
function viewMP(){
 const chipsM=(k,opts)=>`<div class="chips">${opts.map(([v,l])=>`<button class="chip ${MP[k]===v?"on":""}" data-mp="${k}" data-v="${v}">${l}</button>`).join("")}</div>`;
 return `<div class="card tint" style="--c:#f0a020" id="mpCard"><h3 style="margin-top:0">📤 عکس‌های خودم</h3>
 <p style="font-size:14px;margin-top:0">عکس خودتان را بارگذاری کنید تا در اندازه‌ی پست یا استوری با قاب و آیدی آماده شود و کپشن و متن استوری پیشنهادی بگیرید. برای کاروسل می‌توانید چند عکس را با هم انتخاب کنید.</p>
 <label>انتخاب عکس</label><input type="file" id="mpFile" accept="image/*" multiple>
 <p style="font-size:13px;color:var(--muted);margin:4px 0">${MP.files.length?`✅ ${faN(MP.files.length)} عکس انتخاب شده`:"هنوز عکسی انتخاب نشده"}</p>
 <label>این عکس درباره‌ی چیست؟</label>${chipsM("topic",MP_TOPICS)}
 <label>موضوع درس (اختیاری)</label><div class="chips"><button class="chip ${!MP.theme?"on":""}" data-mp="theme" data-v="">هیچ‌کدام</button>${Object.entries(THEMES).map(([k,t])=>`<button class="chip ${MP.theme===k?"on":""}" data-mp="theme" data-v="${k}">${t.ic} ${t.fa}</button>`).join("")}</div>
 <label>یک توضیح کوتاه از خودتان (اختیاری)</label><input type="text" id="mpNote" value="${esc(MP.note)}" placeholder="مثلاً: بچه‌ها امروز با برگ‌های پاییزی تاج ساختند">
 <label>قالب</label>${chipsM("fmt",[["post","📷 پست (۴:۵)"],["story","📱 استوری (۹:۱۶)"]])}
 <label>قاب</label>${chipsM("frame",MP_FRAMES)}
 ${MP.frame==="title"?`<label>عنوان روی عکس</label><input type="text" id="mpTitle" value="${esc(MP.title)}" placeholder="مثلاً: کاردستی پاییزی 🍂">`:""}
 ${MP.topic==="kids"?`<div class="warn" style="margin-top:8px">⚠️ قبل از انتشار عکس بچه‌ها، اجازه‌ی کتبی والدین را بگیرید. بهتر است چهره‌ها با استیکر یا ایموجی پوشانده شوند.</div>`:""}
 <button class="go" id="mpGo">✨ آماده کن</button>
 <div id="mpOut"></div></div>`;
}
async function mpRun(){
 const out=document.getElementById("mpOut"); if(!out) return;
 if(!MP.files.length){ out.innerHTML=`<p class="warn">اول عکس را انتخاب کنید.</p>`; return; }
 out.innerHTML=`<div class="out">در حال آماده‌سازی…</div>`;
 const R=mpCaptions(); let imgs=[];
 for(const f of MP.files.slice(0,10)){ try{ const im=await mpLoad(f); imgs.push(mpDraw(im)); }catch(e){} }
 const imgHTML=src=>`<img src="${src}" style="width:100%;max-width:320px;border-radius:12px;margin:6px auto;display:block;box-shadow:0 3px 12px rgba(0,0,0,.12)">`;
 out.innerHTML=`<h4>🖼️ عکس‌های آماده (${faN(imgs.length)})</h4>${imgs.map(imgHTML).join("")}<p style="font-size:13px;color:var(--muted)">برای ذخیره انگشتتان را روی هر عکس نگه دارید.${imgs.length>1?" برای کاروسل به همین ترتیب بارگذاری کنید.":""}</p>
 <p><b>⏰ ساعت پیشنهادی انتشار امروز:</b> ${R.time}</p>
 ${R.caps.map((c,i)=>`<h4>✍️ کپشن پیشنهادی ${faN(i+1)}</h4>${copyBox("mpc"+i,c)}`).join("")}
 <button class="ghost" id="mpMore">🔄 کپشن‌های دیگر</button>
 <h4>📱 اگر استوری می‌کنید</h4><p>متن روی استوری: <b>${esc(R.story.text)}</b></p><p style="font-size:14px">🏷️ ${esc(R.story.sticker)}</p>
 <label style="font-weight:400;margin-top:10px"><input type="checkbox" id="mpConsent"> چهره‌ی هیچ کودکی در عکس دیده نمی‌شود (یا اجازه‌ی کتبی والدین را دارم)</label><button class="go" id="mpAI">🤖 کپشن اختصاصی با دیدن عکس (هوش مصنوعی)</button><p style="font-size:12px;color:var(--muted)">عکس فقط برای Gemini (با کلید خودتان) یا Claude فرستاده می‌شود.</p><div class="out" id="mpAIOut" style="display:none"></div>`;
}
async function mpAI(){
 const out=document.getElementById("mpAIOut"); if(!out) return; const cb=document.getElementById("mpConsent"); if(cb && !cb.checked){ out.style.display="block"; out.textContent="لطفاً اول تیک «چهره‌ی هیچ کودکی دیده نمی‌شود» را بزنید."; return; } out.style.display="block"; out.textContent="⏳ هوش مصنوعی در حال دیدن عکس و نوشتن است…";
 try{ const t=await aiAsk(`Look at the attached photo(s) from a preschool English class. Write in Persian: 1) a one-line description of what you see, 2) three different engaging Instagram captions for parents (emojis, CTA to share/DM, 5 relevant hashtags), 3) one on-image story text, 4) a story sticker idea. If children's faces are visible, remind gently to get written parental consent or cover faces. Teacher's note: ${MP.note||"-"}. Topic: ${(MP_TOPICS.find(t=>t[0]===MP.topic)||["",""])[1]}. Handle: ${igHandle()||"-"}.`,{images:MP.files.slice(0,3)}); out.textContent=t+`\n\n(${AI_LAST})`; }
 catch(err){ out.textContent=(err&&err.message)||"انجام نشد."; }
}


/* ===================== هوش مصنوعی رایگان ===================== */
const AIK = ()=>{ try{ return JSON.parse(localStorage.getItem("aikeys")||"{}"); }catch(e){ return {}; } };
const AIKsave = k=>{ try{ localStorage.setItem("aikeys",JSON.stringify(k)); }catch(e){} };
const AIHIST = ()=>{ try{ return JSON.parse(localStorage.getItem("aihist")||'{"plan":[],"ig":[],"pt":[]}'); }catch(e){ return {plan:[],ig:[],pt:[]}; } };
function aiRemember(kind,title){ const h=AIHIST(); h[kind]=[title,...(h[kind]||[])].slice(0,40); try{ localStorage.setItem("aihist",JSON.stringify(h)); }catch(e){} }
let AI_LAST="";
function aiExtractJSON(t){ if(!t) throw new Error("empty"); t=String(t).replace(/```json|```/g,""); const a=t.indexOf("{"), b=t.lastIndexOf("}"); if(a<0||b<0) throw new Error("nojson"); return JSON.parse(t.slice(a,b+1)); }
function withTimeout(p,ms){ return Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(new Error("timeout")),ms))]); }
async function blobToDataURL(b,max=900){ const u=URL.createObjectURL(b); const im=await new Promise((res,rej)=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=rej; i.src=u; }); const s=Math.min(1,max/Math.max(im.width,im.height)); const c=document.createElement("canvas"); c.width=Math.round(im.width*s); c.height=Math.round(im.height*s); c.getContext("2d").drawImage(im,0,0,c.width,c.height); return c.toDataURL("image/jpeg",0.85); }
const AI_SYS = "You are an expert, creative early-childhood English teacher trainer and Persian social-media strategist helping an Iranian preschool English teacher (kids 3-7, play-based, multiple intelligences used to vary activities, not as learning styles). Always write in fluent Persian (Farsi); keep English phrases the teacher says to children in English. Be specific, practical, warm and evidence-based. SAFETY RULES: Never diagnose or suggest a child 'has' a condition; describe behaviours and, when needed, recommend assessment by a child psychologist, speech therapist or occupational therapist. Never advise medication, restraint, isolation, withholding food or physical punishment. For any hint of abuse, self-harm or danger, tell the teacher to calmly document, inform the principal the same day and call Iran's social emergency line 123. Activities must not include adults pressing on a child's body, blindfolds, breath-holding or rapid breathing, objects smaller than 4 cm for under-4s, food or latex without an allergy check, fire or candles, unsupervised water play, or eliciting trauma memories. Never invent statistics, 'research shows' claims without a well-known basis, testimonials or links. Respect Iranian cultural and religious norms.";
let AI_BUSY=false;
async function fetchT(url,opt,ms,ctl){ const t=setTimeout(()=>ctl.abort(),ms); try{ return await fetch(url,{...opt,signal:ctl.signal}); } finally{ clearTimeout(t); } }
function aiRepairJSON(t){ try{ return aiExtractJSON(t); }catch(e){ let s=String(t).replace(/```json|```/g,""); const a=s.indexOf("{"); if(a<0) throw e; s=s.slice(a); let st=[],q=false,esc_=false,out=""; for(const ch of s){ out+=ch; if(esc_){esc_=false;continue;} if(ch==="\\"){esc_=true;continue;} if(ch==='"'){q=!q;continue;} if(q) continue; if(ch==="{"||ch==="[") st.push(ch==="{"?"}":"]"); else if(ch==="}"||ch==="]") st.pop(); } if(q) out+='"'; out=out.replace(/,\s*$/,""); while(st.length) out+=st.pop(); return JSON.parse(out); } }
async function aiAsk(prompt,opts={}){
 const want=opts.json; const temp=opts.temp??0.9; const full = prompt + (want?"\n\nReturn ONLY valid minified JSON, no markdown, no explanations.":"");
 const errs=[]; const K=AIK(); const imgs=opts.images||[]; const deadline=Date.now()+(opts.budget||80000);
 const left=()=>Math.max(5000,deadline-Date.now());
 const parse=t=>want?aiRepairJSON(t):t;
 // 1) Claude (inside Claude only)
 try{ const s=await getSample(); if(s){ const o={modelTier:"default",cache:false}; if(imgs.length){ const lim=s.limits?await s.limits():null; if(lim&&lim.images) o.images=imgs; } const rr=await s(AI_SYS+"\n\n"+full,o); AI_LAST="Claude"; return parse(rr.text); } }catch(e){ errs.push("Claude"); }
 const dataImgs = imgs.length ? await Promise.all(imgs.slice(0,3).map(b=>blobToDataURL(b))) : [];
 // 2) Gemini (free key) — the only external provider allowed to receive photos
 if(K.gemini && Date.now()<deadline){ for(const model of [K.geminiModel||"gemini-flash-latest","gemini-flash-lite-latest"]){ try{
   const parts=[{text:full}, ...dataImgs.map(d=>({inline_data:{mime_type:"image/jpeg",data:d.split(",")[1]}}))];
   const res=await fetchT(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(K.gemini)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({systemInstruction:{parts:[{text:AI_SYS}]},contents:[{role:"user",parts}],generationConfig:{temperature:temp,...(want?{responseMimeType:"application/json"}:{})}})},left(),new AbortController());
   if(res.status===429){ errs.push("Gemini: سقف درخواست رایگان پر شده، چند دقیقه صبر کنید"); break; }
   if(res.status===400||res.status===403){ errs.push("Gemini: کلید نامعتبر است یا از این منطقه مجاز نیست"); break; }
   const j=await res.json(); const t=j.candidates&&j.candidates[0]&&j.candidates[0].content.parts.map(x=>x.text||"").join(""); if(!t) throw new Error("empty"); AI_LAST="Gemini"; return parse(t); }catch(e){ errs.push("Gemini"); } } }
 if(imgs.length && !opts.allowThirdPartyImages){ throw new Error("برای حفظ حریم خصوصی، عکس فقط برای Gemini (با کلید خودتان) یا Claude فرستاده می‌شود. "+(K.gemini?"Gemini پاسخ نداد؛ دوباره امتحان کنید.":"در «تنظیمات هوش مصنوعی» کلید رایگان Gemini را وارد کنید.")); }
 const oaMsgs=[{role:"system",content:AI_SYS},{role:"user",content:full}];
 const oaBody=(model,extra={})=>JSON.stringify({model,messages:oaMsgs,temperature:temp,...(want?{response_format:{type:"json_object"}}:{}),...extra});
 // 3) OpenRouter (free models)
 if(K.openrouter && Date.now()<deadline){ try{ const res=await fetchT("https://openrouter.ai/api/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+K.openrouter},body:oaBody(K.orModel||"openrouter/free")},left(),new AbortController()); if(res.status===429) throw new Error("429"); const j=await res.json(); const t=j.choices&&j.choices[0].message.content; if(!t) throw new Error("empty"); AI_LAST="OpenRouter"; return parse(t); }catch(e){ errs.push(String(e.message)==="429"?"OpenRouter: سقف روزانه پر شده":"OpenRouter"); } }
 // 4) Pollinations (free, no key needed)
 const pollTries = K.pollinations ? [["https://gen.pollinations.ai/v1/chat/completions",{"Authorization":"Bearer "+K.pollinations}]] : [];
 pollTries.push(["https://text.pollinations.ai/openai",{}]);
 for(const [url,h] of pollTries){ if(Date.now()>=deadline) break; try{ const res=await fetchT(url,{method:"POST",headers:{"Content-Type":"application/json",...h},body:oaBody("openai",{seed:Math.floor(Math.random()*1e6)})},left(),new AbortController()); if(res.status===429){ errs.push("Pollinations: لطفاً ۱۵ ثانیه صبر کنید و دوباره بزنید"); continue; } const ct=res.headers.get("content-type")||""; let t; if(ct.includes("json")){ const j=await res.json(); t=j.choices?j.choices[0].message.content:(j.content||JSON.stringify(j)); } else t=await res.text(); if(!t||!res.ok) throw new Error("poll "+res.status); AI_LAST="Pollinations"; return parse(t); }catch(e){ if(!errs.some(x=>x.startsWith("Pollinations"))) errs.push("Pollinations"); } }
 throw new Error("هوش مصنوعی پاسخ نداد: "+errs.join(" · ")+". اتصال اینترنت یا فیلترشکن را چک کنید و دوباره امتحان کنید.");
}
async function aiGuard(fn){ if(AI_BUSY) return; AI_BUSY=true; document.querySelectorAll("#aiPlanBtn,#aiPlanAgain,#aiIG,#aiPT,#chatSend,#mpAI,#adAI,#aiTest").forEach(b=>b.disabled=true); try{ await fn(); } finally{ AI_BUSY=false; document.querySelectorAll("#aiPlanBtn,#aiPlanAgain,#aiIG,#aiPT,#chatSend,#mpAI,#adAI,#aiTest").forEach(b=>b.disabled=false); } }
function aiBusy(el,msg){ if(el) el.innerHTML=`<div class="out">⏳ ${esc(msg||"هوش مصنوعی در حال فکر کردن است… (معمولاً کمتر از یک دقیقه)")}</div>`; }
function aiErr(el,e){ if(el) el.innerHTML=`<div class="warn">${esc(e&&e.message||String(e))}</div>`; }
function mediaLinks(q,label){ return `${linkA("▶️ یوتیوب: "+label,yt(q))} · ${linkA("🇮🇷 آپارات",aparat(q))}`; }

/* ---- تنظیمات هوش مصنوعی ---- */
function viewAISet(){
 const K=AIK();
 return `<h2>🤖 هوش مصنوعی رایگان</h2><p class="lead">اپ بدون هیچ تنظیمی با هوش مصنوعی رایگان کار می‌کند. اگر کلیدهای رایگان زیر را بگیرید، سریع‌تر و باکیفیت‌تر می‌شود. هیچ‌کدام پولی نیست.</p>
 <div class="card"><h3 style="margin-top:0">وضعیت</h3><p>آخرین سرویس استفاده‌شده: <b>${esc(AI_LAST||"هنوز استفاده نشده")}</b></p><button class="go" id="aiTest">🔌 تست اتصال</button><div id="aiTestOut"></div>
 <p style="font-size:13px;color:var(--muted)">روی تبلتِ بدون فیلترشکن، ممکن است این سرویس‌ها باز نشوند. ولی «ایده‌های امروز» که هر صبح روی سرور ساخته می‌شود، روی تبلت هم می‌رسد.</p></div>
 <div class="card"><h3 style="margin-top:0">۱. بدون کلید (پیش‌فرض)</h3><p>سرویس رایگان <b>Pollinations</b>. نیازی به کاری نیست. محدودیتش این است که بین هر درخواست باید چند ثانیه فاصله باشد.</p>
 <label>کلید رایگان Pollinations (اختیاری، برای سرعت بیشتر)</label><input type="text" class="ltr" data-aik="pollinations" value="${esc(K.pollinations||"")}" placeholder="sk_...">
 <p style="font-size:13px">گرفتن کلید رایگان: ${linkA("enter.pollinations.ai","https://enter.pollinations.ai")}</p></div>
 <div class="card"><h3 style="margin-top:0">۲. کلید رایگان Gemini گوگل (پیشنهادی)</h3><p>بهترین کیفیت فارسی، و می‌تواند عکس هم ببیند. با فیلترشکن روی گوشی کار می‌کند.</p>
 <ol style="padding-right:20px"><li>با فیلترشکن به ${linkA("aistudio.google.com/apikey","https://aistudio.google.com/apikey")} بروید و با جیمیل وارد شوید.</li><li>دکمه‌ی <b>Create API key</b> را بزنید.</li><li>کلید را کپی کنید و اینجا Paste کنید.</li></ol>
 <input type="text" class="ltr" data-aik="gemini" value="${esc(K.gemini||"")}" placeholder="AIza..."></div>
 <div class="card"><h3 style="margin-top:0">۳. کلید رایگان OpenRouter (اختیاری)</h3><p>دسترسی به مدل‌های رایگان مختلف، حدود ۵۰ درخواست در روز.</p>
 <ol style="padding-right:20px"><li>به ${linkA("openrouter.ai/keys","https://openrouter.ai/keys")} بروید و با جیمیل ثبت‌نام کنید.</li><li><b>Create Key</b> را بزنید، کلید را کپی کنید و اینجا Paste کنید.</li></ol>
 <input type="text" class="ltr" data-aik="openrouter" value="${esc(K.openrouter||"")}" placeholder="sk-or-..."></div>
 <div class="card tint" style="--c:#2fb380"><h3 style="margin-top:0">💾 پشتیبان‌گیری از اطلاعات</h3><p style="font-size:14px;margin-top:0">کلاس‌ها، یادداشت‌ها، رشد حرفه‌ای و تنظیمات فقط روی همین دستگاه و همین آدرس ذخیره می‌شوند. اگر آدرس دیگری (مثلاً نسخه‌ی تبلت) باز کنید یا حافظه‌ی مرورگر پاک شود، اطلاعات آنجا نیست. ماهی یک بار پشتیبان بگیرید و در تلگرام برای خودتان (Saved Messages) بفرستید.</p>
 <button class="go" id="bkExport">📤 گرفتن پشتیبان</button> <button class="ghost" id="bkImportBtn">📥 بازگرداندن پشتیبان</button><input type="file" id="bkFile" accept=".json,application/json,text/plain" style="display:none"><div id="bkOut"></div>
 <p style="font-size:13px;color:var(--muted)">کلیدهای هوش مصنوعی در پشتیبان ذخیره نمی‌شوند.</p></div>
 <div class="card"><h3 style="margin-top:0">🌙 تنظیم تاریخ قمری</h3><p style="font-size:14px;margin-top:0">تاریخ قمری ایران گاهی یک روز با تقویم محاسباتی فرق دارد. اگر مناسبت‌های قمری یک روز جلو یا عقب بودند، اینجا اصلاح کنید.</p><div class="chips">${[[-1,"یک روز عقب‌تر"],[0,"بدون تغییر"],[1,"یک روز جلوتر"]].map(([v,l])=>`<button class="chip ${hOff()===v?"on":""}" data-hoff="${v}">${l}</button>`).join("")}</div><p style="font-size:14px">امروز: ${esc(hDate(todayD()))}</p></div>
 ${/githack|statically/.test(location.host)?`<div class="warn" style="font-size:13px">⚠️ این نسخه از آدرس کمکی (برای تبلت بدون فیلترشکن) باز شده. این آدرس بین سایت‌های زیادی مشترک است؛ اینجا کلید هوش مصنوعی یا اسم واقعی بچه‌ها را ذخیره نکنید.</div>`:""}
 <div class="warn" style="font-size:13px">کلیدها فقط روی همین دستگاه ذخیره می‌شوند. برای اینکه هوش مصنوعی هر صبح روی سرور هم محتوا بسازد، می‌توانید همین کلیدها را در GitHub هم بگذارید (راهنما در پیام Claude).</div>`;
}

/* ---- محتوای روزانه‌ی سرور (daily.json) ---- */
let DAILY=null, DAILY_ERR=false;
function loadDaily(){ if(DAILY||DAILY_ERR) return; fetch("news.json",{cache:"no-store"}).then(r=>{ if(!r.ok) throw 0; return r.json(); }).then(j=>{ DAILY=j.daily||null; if(!DAILY){ DAILY_ERR=true; return; } if(["#home","","#ig","#class"].includes(location.hash)) rerender(true); }).catch(()=>{ DAILY_ERR=true; }); }
function dailyCard(){ loadDaily(); if(!DAILY||!DAILY.items) return ""; const d=DAILY.items;
 return `<div class="card tint" style="--c:#7a6ff0;margin-bottom:14px">${(()=>{ const dd=DAILY.date?fromIso(DAILY.date):null; const stale=dd && iso(dd)!==iso(todayD()); return `<h3 style="margin-top:0">✨ ${stale?"ایده‌های تازه":"ایده‌های تازه‌ی امروز"} <span class="pill">${esc(dd?faDate(dd):(DAILY.updated_fa||""))}</span></h3>${stale?`<p style="font-size:13px;color:var(--muted);margin:0 0 6px">این ایده‌ها مال ${esc(faDate(dd))} است. برای نسخه‌ی تازه، اپ را با اینترنت دوباره باز کنید.</p>`:""}`; })()}
 ${d.tip?`<div class="act"><div class="t">💡 نکته‌ی امروز</div><p>${esc(d.tip)}</p></div>`:""}
 ${(d.lessons||[]).map(l=>`<div class="act"><div class="t">🎲 ${esc(l.title||"")} <span class="pill">${esc(l.age||"")}</span></div><p>${esc(l.idea||"")}</p>${(l.say||[]).map(x=>`<div class="phr en">${esc(x)}</div>`).join(" ")}</div>`).join("")}
 ${d.game?`<div class="act"><div class="t">🧸 بازی درمانی تازه: ${esc(d.game.title||"")}</div><p>${esc(d.game.how||"")}</p></div>`:""}
 ${d.ig?`<div class="act"><div class="t">📷 ایده‌ی اینستاگرام امروز: ${esc(d.ig.title||"")}</div><p>${esc(d.ig.hook||"")}</p><a class="src" href="#ig">برو به اینستاگرام ←</a></div>`:""}</div>`; }

/* ---- طرح درس با هوش مصنوعی ---- */
function aiPlanPrompt(c){
 syncSize(c); const T=THEMES[c.theme]; const occ=occForClass(c); const tr=allTraits(c).map(t=>TRAITS[t].fa);
 const kids=(c.kids||[]).filter(k=>k.name||(k.traits||[]).length).map((k,i)=>`کودک ${i+1}: ${(k.traits||[]).map(t=>TRAITS[t]?TRAITS[t].fa:t).join("، ")}`);
 const hist=AIHIST().plan.slice(0,15);
 return `Design a highly creative, NEW and detailed English lesson plan for this class. Avoid generic/cliché activities and do NOT repeat these previous ideas: ${JSON.stringify(hist)}.
Class: format=${(FORMAT_OPTS.find(f=>f[0]===c.format)||["",""])[1]}, children=${c.count}, age=${c.age==="mix"?"mixed 3-7":c.age}, duration=${c.dur} minutes, English level=${c.level}, space=${c.space}, approach=${c.approach}, topic=${T.fa} (${T.vocab.join(", ")}), dominant intelligences=${(c.intel||[]).map(k=>INTEL_SHORT[k]).join("، ")||"all"}, class traits=${tr.join("، ")||"none"}, individual children=${kids.join(" | ")||"none"}, date=${faDate(fromIso(c.date))}${occ?`, occasion=${occ.fa}`:""}.
Requirements: music at start, middle and end; one short video; 2 detailed original games with step-by-step rules; story; creative craft or exploration; adaptations for each trait and child; materials grouped; online-specific advice if online; evidence-based behavioral and psychological guidance.
JSON schema: {"title":"","creative_twist":"one sentence about what makes this lesson special","goal":"","words":[{"en":"","fa":""}],"phrases":[""],"prep":[""],"materials":{"print":[""],"real":[""],"art":[""],"av":[""],"online":[""],"reward":[""]},"phases":[{"min":0,"title":"","icon":"emoji","what":"","steps":[""],"say":[""],"song":"exact English song title or empty","video":"short English YouTube search query or empty","adapt":[""]}],"science":[""],"behavior":[""],"psych":[""],"kids":[{"name":"","tips":[""]}],"parent_message":"","home_activity":""}
Phase minutes must sum to ${c.dur}.`;
}
function aiRealName(c,label){ const m=String(label).match(/(\d+|[۰-۹]+)/); if(!m) return label; const n=parseInt(m[1].replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d)),10); const ks=(c.kids||[]).filter(k=>k.name||(k.traits||[]).length); return (ks[n-1]&&ks[n-1].name)||label; }
function aiPlanHTML(c,P){
 let t=0; const M=P.materials||{}; const hsh=s=>{let h=0;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))|0;return Math.abs(h).toString(36);}; const cid=`ai_${ST.active}_${hsh(P.title||"")}`;
 const tot=(P.phases||[]).reduce((s,x)=>s+(+x.min||0),0); if(tot>0 && Math.abs(tot-(+c.dur))>2){ let acc=0; P.phases.forEach((x,i)=>{ x.min=i===P.phases.length-1?(+c.dur)-acc:Math.max(1,Math.round((+x.min||0)*(+c.dur)/tot)); acc+=x.min; }); }
 const cat=(id,ic,ti,arr)=>arr&&arr.length?`<h4>${ic} ${ti}</h4>${checklist(cid+"_"+id,arr.map(esc))}`:"";
 return `<div class="card" style="margin-top:16px;background:linear-gradient(135deg,#f3eeff,#eef4ff)"><h3 style="margin-top:0">✨ ${esc(P.title||"طرح درس")}</h3><p style="font-size:13px;color:var(--muted)">ساخته‌شده با هوش مصنوعی (${esc(AI_LAST)}) · ${esc(faDate(fromIso(c.date)))}</p>
 ${P.creative_twist?`<p>🌟 <b>${esc(P.creative_twist)}</b></p>`:""}${P.goal?`<p>🎯 ${esc(P.goal)}</p>`:""}
 ${(P.words||[]).length?`<p>${(P.words||[]).map(w=>`<span class="phr"><span class="en">${esc(w.en)}</span> = ${esc(w.fa)}</span>`).join(" ")}</p>`:""}${(P.phrases||[]).map(x=>`<div class="phr en">${esc(x)}</div>`).join(" ")}</div>
 ${(P.prep||[]).length?`<div class="card tint" style="--c:#7a6ff0"><h3 style="margin-top:0">✅ قبل از کلاس</h3>${checklist(cid+"p",P.prep.map(esc))}</div>`:""}
 <div class="card tint" style="--c:#f0a020"><h3 style="margin-top:0">🗂️ وسایل لازم</h3>${cat("print","🖨️","چاپی",M.print)}${cat("real","🧸","وسایل واقعی",M.real)}${cat("art","🎨","هنری",M.art)}${cat("av","🔊","صوتی و تصویری",M.av)}${cat("online","💻","آنلاین",M.online)}${cat("reward","🏆","تشویقی",M.reward)}</div>
 <div class="card tint" style="--c:#e86a4f"><h3 style="margin-top:0">📋 اجرای کلاس</h3>${(P.phases||[]).map(p=>{ const s=t; t+=(+p.min||0); return `<div class="act"><div class="t">${esc(p.icon||"•")} دقیقه‌ی ${faN(s)} تا ${faN(t)} · ${esc(p.title||"")}</div><p>${esc(p.what||"")}</p>${(p.steps||[]).length?`<ol style="padding-right:18px;margin:4px 0">${p.steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`:""}${(p.say||[]).map(x=>`<div class="phr en">${esc(x)}</div>`).join(" ")}${p.song?`<p>🎵 ${mediaLinks(p.song+" song for kids",p.song)}</p>`:""}${p.video?`<p>🎬 ${mediaLinks(p.video,p.video)}</p>`:""}${(p.adapt||[]).length?`<p style="font-size:14px;color:#2f7a4a">🔧 ${esc(p.adapt.join(" | "))}</p>`:""}</div>`; }).join("")}</div>
 ${(P.science||[]).length?`<div class="card tint" style="--c:#3d8bfd"><h3 style="margin-top:0">🔬 تحلیل علمی</h3><ul class="clean">${li(P.science)}</ul></div>`:""}
 ${(P.behavior||[]).length?`<div class="card tint" style="--c:#e86a4f"><h3 style="margin-top:0">🧭 راهکار برخوردی</h3><ul class="clean do">${li(P.behavior)}</ul></div>`:""}
 ${(P.psych||[]).length?`<div class="card tint" style="--c:#d65db1"><h3 style="margin-top:0">💛 نکات روانشناختی</h3><ul class="clean">${li(P.psych)}</ul></div>`:""}
 ${(P.kids||[]).length?`<div class="card tint" style="--c:#2fb380"><h3 style="margin-top:0">👧 برای هر کودک</h3>${P.kids.map(k=>`<div class="act"><div class="t">${esc(aiRealName(c,k.name||""))}</div><ul class="clean do">${li(k.tips||[])}</ul></div>`).join("")}</div>`:""}
 ${P.parent_message?`<div class="card tint" style="--c:#ffb020"><h3 style="margin-top:0">📩 پیام والدین</h3>${copyBox("aiParent",P.parent_message+(P.home_activity?"\n\n🏠 "+P.home_activity:""))}</div>`:""}
 <button class="go" id="aiPlanAgain">✨ یک طرح کاملاً متفاوت</button> <button class="ghost" id="aiPlanCopy">📋 کپی طرح</button> <button class="ghost" id="aiPlanOff">طرح آفلاین</button>`;
}
function aiPlanText(P){ let t=0; return `${P.title}\n${P.creative_twist||""}\n\nلغت‌ها: ${(P.words||[]).map(w=>w.en+"="+w.fa).join("، ")}\n\n`+(P.phases||[]).map(p=>{const s=t;t+=(+p.min||0);return `⏱️ ${s}-${t}: ${p.title}\n${p.what}\n${(p.steps||[]).map((x,i)=>`${i+1}. ${x}`).join("\n")}${(p.say||[]).length?"\n🗣️ "+p.say.join(" / "):""}${p.song?"\n🎵 "+p.song:""}`}).join("\n\n")+`\n\n🗂️ وسایل: ${Object.values(P.materials||{}).flat().join("، ")}\n\n📩 ${P.parent_message||""}`; }
async function aiPlanRun(){
 let out=document.getElementById("planOut"); const c=cur(); aiBusy(out,"در حال طراحی یک طرح درس تازه و خلاقانه… (۲۰ تا ۶۰ ثانیه)"); out.scrollIntoView({behavior:"smooth",block:"start"});
 try{ const P=await aiAsk(aiPlanPrompt(c),{json:true,temp:0.85}); if(!P.phases||!P.phases.length) throw new Error("پاسخ ناقص بود. دوباره امتحان کنید."); c.aiPlan=P; save(); aiRemember("plan",(P.title||"")+" | "+(P.phases||[]).map(p=>p.title).join(", ").slice(0,160)); const o2=document.getElementById("planOut"); if(o2) o2.innerHTML=aiPlanHTML(c,P); }
 catch(e){ const o2=document.getElementById("planOut")||out; aiErr(o2,e); out=o2; out.insertAdjacentHTML("beforeend",`<p>فعلاً می‌توانید از <button class="ghost" id="aiPlanOff">طرح آفلاین</button> استفاده کنید.</p>`); }
}

/* ---- اینستاگرام با هوش مصنوعی ---- */
async function aiIGRun(){
 const out=document.getElementById("aiIGOut"); if(!out) return; aiBusy(out,"در حال ساختن محتوای تازه‌ی اینستاگرام…");
 const d=fromIso(igSel); const up=upcoming(d,10).map(x=>`${x.o.fa} (${relDay(x.d)})`).slice(0,4); const ad=adGet(); const hist=AIHIST().ig.slice(0,30);
 const prompt=`Create today's Instagram content for a Persian preschool English teacher's business page (audience: Iranian parents of 3-7 year-olds). Date: ${faDate(d)}. Upcoming occasions: ${up.join("، ")||"none"}. ${ad.start?`Her own class registration starts ${adStartFa(ad)} (${ad.title}, ${fmtFa(ad.format)}${ad.place?", "+ad.place:""}).`:""} Handle: ${igHandle()||"-"}.
${(()=>{const o=occasionsOn(d).find(x=>x.calm); return o?`IMPORTANT: today is a religious day of mourning in Iran (${o.fa}). Content must be calm and respectful: no polls, quizzes, countdowns, promotions, sales CTAs, music or hashtags; a gentle single post about kindness is enough.`:"";})()}
Rules: no exaggerated or guaranteed results (no "miracle", no "fluent in X weeks"), no fake scarcity or invented testimonials/statistics, no children's faces without written parental consent, no diagnosis claims, avoid Halloween/Christmas unless asked, respect Iranian cultural norms. Learning styles are a myth: do not claim each child learns best in one sense.
Be genuinely fresh and creative; do NOT repeat these previous hooks: ${JSON.stringify(hist)}. Optimize for watch time, DM sends and saves (useful, shareable, original). Choose the best format for today (Reel, Carousel or single post).
JSON: {"format":"ریلز|کاروسل|پست تک‌عکس","title":"","hook":"","why":"why this works with the algorithm, one sentence","script":["shot-by-shot lines for reels, empty for others"],"slides":[["slide title","slide body"]],"caption":"full Persian caption with emojis, CTA to share/DM","hashtags":["#..."],"post_time":"HH:MM","stories":[{"time":"HH:MM","title":"","img":["line1","line2","line3"],"sticker":""}]}
Give 4 stories. 1-6 slides.`;
 try{ const R=await aiAsk(prompt,{json:true}); aiRemember("ig",R.hook||R.title||""); const set=igSettings();
  const imgHTML=src=>`<img src="${src}" style="width:100%;max-width:320px;border-radius:12px;margin:6px auto;display:block;box-shadow:0 3px 12px rgba(0,0,0,.12)">`;
  const reel=/ریلز/.test(R.format||""); const slides=(R.slides||[]).filter(s=>s&&s.length);
  out.innerHTML=`<div class="card tint" style="--c:#7a6ff0"><h3 style="margin-top:0">✨ ${esc(R.format||"")}: ${esc(R.title||"")}</h3><p style="font-size:13px;color:var(--muted)">ساخته‌شده با هوش مصنوعی (${esc(AI_LAST)}) · ⏰ پیشنهاد انتشار: ${faN(R.post_time||"")}</p>
  <p><b>قلاب:</b> ${esc(R.hook||"")}</p>${R.why?`<p style="font-size:14px">📈 ${esc(R.why)}</p>`:""}
  ${(R.script||[]).filter(Boolean).length?`<h4>🎬 سناریو</h4><ol style="padding-right:20px">${R.script.filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`:""}
  ${slides.map((s,i)=>imgHTML(drawCard(1080,reel?1920:1350,s.map(String),set.style,slides.length>1?`${faN(i+1)} / ${faN(slides.length)}`:""))).join("")}
  <h4>✍️ کپشن</h4>${copyBox("aiigcap",(R.caption||"")+"\n\n"+(R.hashtags||[]).join(" "))}
  <h4>📱 استوری‌ها</h4>${(R.stories||[]).map(s=>`<div class="act"><div class="t">⏰ ${faN(s.time||"")} · ${esc(s.title||"")}</div>${imgHTML(drawCard(1080,1920,(s.img||[]).map(String),set.style,""))}<p style="font-size:14px">🏷️ ${esc(s.sticker||"")}</p></div>`).join("")}
  <button class="go" id="aiIG">✨ یک ایده‌ی دیگر</button></div>`; }
 catch(e){ aiErr(out,e); }
}

/* ---- بازی‌درمانی با هوش مصنوعی ---- */
function ptAIList(){ try{ return JSON.parse(localStorage.getItem("ptai")||"[]"); }catch(e){ return []; } }
async function aiPTRun(){
 const out=document.getElementById("aiPTOut"); if(!out) return; aiBusy(out,"در حال طراحی یک بازی درمانی تازه…");
 const prompt=`Design ONE new, original therapeutic play activity for a preschool teacher (not a licensed therapist), grounded in child-centered play therapy, Theraplay or DIR/Floortime principles. Goal: ${ptGoal?PT_GOALS[ptGoal]:"any"}. For a child with: ${ptNeed?PT_NEEDS[ptNeed]:"any child"}. Avoid these existing games: ${JSON.stringify([...PT_GAMES.map(g=>g.t),...AIHIST().pt.slice(0,20)])}. Include safety and consent notes. This is classroom relational/emotional play by a teacher, NOT therapy: max 15 minutes, no interpretation of play, no touch-based pressure.
JSON: {"t":"name","base":"theoretical basis","fmt":"فردی|دونفره|گروهی","age":"۳–۷","time":"","g":["goal keys from: ${Object.keys(PT_GOALS).join(",")}"],"n":["need keys from: ${Object.keys(PT_NEEDS).join(",")}"],"mats":[""],"steps":[""],"say":["English teacher phrases"],"watch":"","caution":""}`;
 try{ const g=await aiAsk(prompt,{json:true,temp:0.6}); g.k="ai"+Date.now(); g.g=(g.g||[]).filter(k=>PT_GOALS[k]); g.n=(g.n||[]).filter(k=>PT_NEEDS[k]); ["mats","steps","say"].forEach(k=>g[k]=g[k]||[]); const L=ptAIList(); L.unshift(g); try{ localStorage.setItem("ptai",JSON.stringify(L.slice(0,30))); }catch(e){} aiRemember("pt",g.t); out.innerHTML=`<p style="font-size:13px;color:var(--muted)">ساخته‌شده با هوش مصنوعی (${esc(AI_LAST)}) و در فهرست «بازی‌های ساخته‌شده‌ی من» ذخیره شد.</p>`+ptCard(g); }
 catch(e){ aiErr(out,e); }
}

/* ---- مشاور (گفتگو) ---- */
let CHAT=[]; try{ CHAT=JSON.parse(localStorage.getItem("aichat")||"[]"); }catch(e){ CHAT=[]; }
function viewChat(){
 return `<h2>💬 مشاور هوشمند</h2><p class="lead">هر سؤالی درباره‌ی کلاس، بچه‌ها، طرح درس، رفتار یک کودک خاص، تبلیغات یا اینستاگرام دارید، اینجا بپرسید. رایگان است.</p>
 <div class="chips">${["برای بچه‌ای که وسط کلاس گریه می‌کند چه کنم؟","یک بازی جدید برای یاد دادن رنگ‌ها بگو","چطور والدین را به ثبت‌نام ترغیب کنم؟","۵ ایده‌ی ریلز برای این هفته"].map(q=>`<button class="chip" data-chatq="${esc(q)}">${esc(q)}</button>`).join("")}</div>
 <div id="chatLog">${CHAT.map(m=>`<div class="card" style="${m.role==="user"?"background:#eef4ff":""}"><b>${m.role==="user"?"👩‍🏫 شما":"🤖 مشاور"}</b><div style="white-space:pre-wrap">${esc(m.content)}</div></div>`).join("")}</div>
 <textarea id="chatIn" placeholder="سؤالتان را بنویسید…" style="min-height:80px"></textarea>
 <button class="go" id="chatSend">ارسال</button> <button class="ghost" id="chatClear">پاک کردن گفتگو</button>`;
}
async function chatSend(q){
 if(!q) return; CHAT.push({role:"user",content:q}); const log=document.getElementById("chatLog"); log.insertAdjacentHTML("beforeend",`<div class="card" style="background:#eef4ff"><b>👩‍🏫 شما</b><div style="white-space:pre-wrap">${esc(q)}</div></div><div class="card" id="chatWait">⏳ در حال فکر کردن…</div>`);
 document.getElementById("chatIn").value=""; document.getElementById("chatWait").scrollIntoView({behavior:"smooth"});
 const ctx=CHAT.slice(-8).map(m=>(m.role==="user"?"Teacher: ":"Advisor: ")+m.content).join("\n\n");
 try{ const a=await aiAsk(`Conversation so far (children are never named; do not ask for real names or diagnoses):\n${ctx}\n\nReply to the teacher's last message as her expert advisor. Practical, specific, warm; short headings/bullets; Persian. Follow all safety rules.`,{temp:0.6}); CHAT.push({role:"assistant",content:a}); }
 catch(e){ CHAT.push({role:"assistant",content:"⚠️ "+(e.message||e)}); }
 try{ localStorage.setItem("aichat",JSON.stringify(CHAT.slice(-30))); }catch(e){} if(location.hash!=="#chat") return; rerender(); setTimeout(()=>{ const l=document.querySelector("#chatLog .card:last-child"); if(l) l.scrollIntoView({behavior:"smooth"}); },50);
}

/* ---------- wiring ---------- */
RENDER.class = viewClass; RENDER.songs = viewSongs; RENDER.news = viewNews; RENDER.growth = viewGrowth; RENDER.calendar = viewCalendar; RENDER.play = viewPlay; RENDER.chat = viewChat; RENDER.aiset = viewAISet; RENDER.ig = ()=>{ setTimeout(()=>{ igRenderImages(); if(MP.out) mpRun(); },30); return viewIG(); }; RENDER.ad = ()=>{ if(adOut) setTimeout(adRender,30); return viewAd(); };
const _home = RENDER.home;
RENDER.home = ()=> (()=>{ const u=PF?upcoming(todayD(),14):[]; return u.length?`<div class="ok" style="margin-bottom:12px">📅 امروز: ${esc(faDate(todayD()))}<br><b>${u[0].o.ic} مناسبت پیش رو: ${esc(u[0].o.fa)} (${esc(relDay(u[0].d))})</b> <button class="ghost" style="margin:6px 0 0" data-planfor="${iso(u[0].d)}" data-planocc="${u[0].o.id}">طرح درس این مناسبت</button></div>`:(PF?`<div class="ok" style="margin-bottom:12px">📅 امروز: ${esc(faDate(todayD()))}</div>`:""); })() + `<a class="tile" href="#class" style="background:linear-gradient(135deg,#fff1e8,#eef4ff);margin-bottom:14px"><div class="ic">🧑‍🏫</div><b>کلاس من: طرح درس امروز</b><span>شرایط کلاس و بچه‌ها را انتخاب کنید تا تحلیل علمی، راهکار رفتاری و طرح درس کامل بگیرید.</span></a>` + _home().replace('<div class="grid">', `<div class="grid"><a class="tile" href="#ig"><div class="ic">📷</div><b>محتوای روزانه‌ی اینستاگرام</b><span>پست، ریلز و استوری آماده‌ی هر روز + ساعت انتشار</span></a><a class="tile" href="#ad"><div class="ic">📣</div><b>تبلیغات کلاس من</b><span>پوستر و متن برای اینستاگرام، واتساپ و تلگرام</span></a><a class="tile" href="#play"><div class="ic">🧸</div><b>بازی‌درمانی</b><span>بازی‌های درمانی، جعبه‌ابزار، فرم مشاهده</span></a><a class="tile" href="#calendar"><div class="ic">📅</div><b>تقویم و مناسبت‌ها</b><span>شمسی، میلادی، قمری + طرح درس مناسبتی</span></a><a class="tile" href="#growth"><div class="ic">🎓</div><b>رشد حرفه‌ای من</b><span>برنامه‌ی ۱۲ هفته‌ای، روزی ۳۰ دقیقه</span></a><a class="tile" href="#news"><div class="ic">🗞️</div><b>اخبار روز</b><span>تازه‌ترین مقاله‌های دنیا، هر روز</span></a><a class="tile" href="#songs"><div class="ic">🎵</div><b>آهنگ‌ها</b><span>آهنگ‌های کلاس با لینک</span></a>`);
const vi = k=>VIEWS.findIndex(v=>v[0]===k);
VIEWS.splice(vi("home")+1,0,["class","🧑‍🏫 کلاس من"],["chat","💬 مشاور"],["growth","🎓 رشد من"],["calendar","📅 تقویم"],["ad","📣 تبلیغات"],["ig","📷 اینستاگرام"]);
VIEWS.splice(vi("finland")+1,0,["songs","🎵 آهنگ‌ها"],["news","🗞️ اخبار روز"]);
VIEWS.splice(vi("needs")+1,0,["play","🧸 بازی‌های هیجانی"]);
VIEWS.push(["aiset","🤖 تنظیمات هوش مصنوعی"]);
const ai = vi("articles"); if(ai>=0) VIEWS[ai][1]="📚 دانش و رشد";
{ const _hh=RENDER.home; RENDER.home=()=>dailyCard()+_hh(); }
const KNOW = ["ages","gardner","needs","approaches","finland","articles","songs","news","assistant"].filter(k=>vi(k)>=0); window.KNOW_K=KNOW;
