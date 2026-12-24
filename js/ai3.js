/* ===================== AI v3: مغز ابری (Cloudflare) + صدا + طرح درس هوشمند + ایده‌های پویا + استودیو اینستاگرام ===================== */
let AIW=null;
async function aiwURL(){ if(AIW!==null) return AIW; try{ const j=await (await fetch("config.json?"+Date.now(),{cache:"no-store"})).json(); AIW=(j.ai||"").replace(/\/$/,""); }catch(e){ AIW=""; } return AIW; }
async function wFetch(path,opt={},ms=100000){ const u=await aiwURL(); if(!u) throw new Error("NOWORKER"); const ctl=new AbortController(); const t=setTimeout(()=>ctl.abort(),ms); try{ const r=await fetch(u+path,{...opt,signal:ctl.signal}); const j=await r.json(); if(!r.ok||j.error) throw new Error(j.error||("HTTP "+r.status)); return j; } finally{ clearTimeout(t); } }
const wPost=(path,body,ms)=>wFetch(path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)},ms);
const _aiAskOld=aiAsk;
aiAsk=async function(prompt,opts={}){
 if(await aiwURL()){ try{
  const images=(opts.images||[]).length? await Promise.all(opts.images.slice(0,3).map(b=>blobToDataURL(b))) : [];
  const r=await wPost("/ai",{system:AI_SYS,prompt:prompt+(opts.json?"\n\nReturn ONLY valid minified JSON, no markdown.":""),json:!!opts.json,temp:opts.temp??0.9,images});
  AI_LAST=r.by||"Cloudflare"; return opts.json?aiRepairJSON(r.text):r.text; }catch(e){ console.warn("worker ai",e); } }
 return _aiAskOld(prompt,opts);
};
const V3CSS=`<style id="v3css">.v3hero{background:linear-gradient(135deg,#7a6ff0,#e86a4f);color:#fff;border-radius:18px;padding:16px;margin-bottom:14px}.v3hero h3{margin:0 0 6px;color:#fff}.v3hero p{margin:0 0 8px;opacity:.95;font-size:14px}.v3hero textarea{width:100%;box-sizing:border-box;border-radius:12px;border:0;padding:10px;font:inherit;min-height:110px}.v3row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.v3row button.go{margin-top:8px}.mic{font:inherit;border:0;border-radius:999px;padding:9px 16px;background:#fff;color:#e86a4f;font-weight:800;cursor:pointer;margin-top:8px}.mic.rec{background:#e53935;color:#fff;animation:v3p 1s infinite}@keyframes v3p{50%{opacity:.6}}.vid{display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid var(--line);border-radius:12px;padding:8px;margin:6px 0}.vid img{width:120px;height:68px;object-fit:cover;border-radius:8px;flex:none;background:#eee}.vid .vt{font-size:14px;font-weight:700;line-height:1.5}.vid .vm{font-size:12px;color:var(--muted)}.vid .vb a,.vid .vb button{font-size:12px;margin:4px 6px 0 0;display:inline-block}.ph{border-right:5px solid var(--brand);background:#fff;border-radius:14px;padding:12px;margin:10px 0;box-shadow:0 2px 8px rgba(0,0,0,.05)}.ph .hd{display:flex;justify-content:space-between;gap:8px;font-weight:800}.ph .tm{background:#fff1e8;color:var(--brand);border-radius:999px;padding:0 10px;font-size:13px;white-space:nowrap}.say2{background:#f4f8ff;border-radius:10px;padding:6px 10px;margin:4px 0}.say2 .en{display:block}.say2 small{color:var(--muted)}.gbox{background:#f6f2ff;border-radius:12px;padding:10px;margin:8px 0}.aig{border-right:5px solid #7a6ff0;background:#fff;border-radius:14px;padding:12px;margin:10px 0}.igs img{width:100%;max-width:340px;display:block;margin:8px auto;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.15)}</style>`;
function v3css(){ return document.getElementById("v3css")?"":V3CSS; }
function noWorkerNote(){ return AIW===""?`<p style="font-size:12px;opacity:.85">⚙️ سرور هوش مصنوعی هنوز راه‌اندازی نشده؛ فعلاً از سرویس‌های رایگان جایگزین استفاده می‌شود.</p>`:""; }

/* ---------- 🎤 ورودی صوتی ---------- */
let REC=null;
function micBtn(target){ return `<button class="mic" data-mic="${target}">🎤 با صدا بگویید</button>`; }
async function micToggle(btn){
 const ta=document.getElementById(btn.dataset.mic); if(!ta) return;
 if(REC&&REC.btn===btn){ REC.stop(); return; }
 if(REC) return;
 const useWorker=!!(await aiwURL());
 if(!useWorker || !window.MediaRecorder){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition; if(!SR){ alertBox("ضبط صدا روی این مرورگر پشتیبانی نمی‌شود."); return; }
  const r=new SR(); r.lang="fa-IR"; r.interimResults=false; r.continuous=true; REC={btn,stop:()=>r.stop()}; btn.classList.add("rec"); btn.textContent="⏹️ تمام شد";
  r.onresult=e=>{ for(let i=e.resultIndex;i<e.results.length;i++) if(e.results[i].isFinal) ta.value=(ta.value?ta.value+" ":"")+e.results[i][0].transcript; ta.dispatchEvent(new Event("input",{bubbles:true})); };
  r.onend=()=>{ REC=null; btn.classList.remove("rec"); btn.textContent="🎤 با صدا بگویید"; }; r.onerror=()=>alertBox("صدا گرفته نشد. اجازه‌ی میکروفون را بدهید و دوباره امتحان کنید."); r.start(); return;
 }
 let stream; try{ stream=await navigator.mediaDevices.getUserMedia({audio:true}); }catch(e){ alertBox("اجازه‌ی میکروفون داده نشد. از تنظیمات مرورگر اجازه بدهید."); return; }
 const mime=["audio/webm;codecs=opus","audio/mp4","audio/webm"].find(m=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m))||"";
 const mr=new MediaRecorder(stream,mime?{mimeType:mime}:{}); const chunks=[];
 mr.ondataavailable=e=>e.data.size&&chunks.push(e.data);
 mr.onstop=async()=>{ stream.getTracks().forEach(t=>t.stop()); btn.classList.remove("rec"); btn.textContent="⏳ در حال تبدیل صدا به متن…"; btn.disabled=true;
  try{ const blob=new Blob(chunks,{type:mr.mimeType||"audio/webm"}); const j=await wFetch("/stt",{method:"POST",headers:{"Content-Type":blob.type},body:blob},90000); if(j.text){ ta.value=(ta.value?ta.value+"\n":"")+j.text; ta.dispatchEvent(new Event("input",{bubbles:true})); } }
  catch(e){ alertBox("تبدیل صدا انجام نشد: "+(e.message||e)); }
  REC=null; btn.disabled=false; btn.textContent="🎤 با صدا بگویید"; };
 REC={btn,stop:()=>mr.state!=="inactive"&&mr.stop()}; mr.start(); btn.classList.add("rec"); btn.textContent="⏹️ ضبط… (برای پایان بزنید)";
 setTimeout(()=>{ if(REC&&REC.btn===btn) REC.stop(); },180000);
}

/* ---------- 🎬 ویدیوهای واقعی ---------- */
const BOT_LINK="https://t.me/miz_moalem_video_bot";
async function ytFind(q,n=2){ try{ const j=await wFetch("/yt?n="+n+"&q="+encodeURIComponent(q),{},25000); return j.items||[]; }catch(e){ return []; } }
function vidHTML(v){ const u="https://youtu.be/"+v.id; const th=AIW?`${AIW}/thumb?id=${v.id}`:"";
 return `<div class="vid">${th?`<img loading="lazy" src="${th}" alt="">`:""}<div><div class="vt">${esc(v.title)}</div><div class="vm">${esc([v.ch,v.len,v.views].filter(Boolean).join(" · "))}</div><div class="vb"><a class="src" href="${u}" target="_blank" rel="noopener">▶️ تماشا</a><button class="ghost" data-dl="${u}">📥 دانلود با ربات</button></div></div></div>`; }
function vidSearchHTML(q){ return `<div class="vb" style="font-size:13px">${linkA("🔎 جستجو در یوتیوب",yt(q))} · ${linkA("🇮🇷 آپارات",aparat(q))}</div>`; }
async function fillVideos(root){ if(!root||!(await aiwURL())) return; const els=[...root.querySelectorAll("[data-vq]")].filter(e=>!e.dataset.done).slice(0,10);
 await Promise.all(els.map(async el=>{ el.dataset.done="1"; const items=await ytFind(el.dataset.vq,+(el.dataset.vn||2)); if(items.length) el.innerHTML=items.map(vidHTML).join("")+vidSearchHTML(el.dataset.vq); })); }
function vq(q,n=2){ return q?`<div data-vq="${esc(q)}" data-vn="${n}">${vidSearchHTML(q)}</div>`:""; }

/* ---------- 🧠 طرح درس هوشمند ---------- */
function smartCtx(c){ syncSize(c); const T=THEMES[c.theme]||{}; const occ=typeof occForClass==="function"?occForClass(c):null;
 const kids=(c.kids||[]).filter(k=>k.name||(k.traits||[]).length).map((k,i)=>`کودک ${i+1}: ${(k.traits||[]).map(t=>TRAITS[t]?TRAITS[t].fa:t).join("، ")||"-"}`);
 return `Class settings chosen in the app: format=${(FORMAT_OPTS.find(f=>f[0]===c.format)||["",c.format])[1]}, number of children=${c.count}, age=${c.age==="mix"?"mixed 3-7":c.age}, duration=${c.dur} minutes, English level=${c.level}, space=${c.space}, approach=${c.approach}, default topic=${T.fa||""} (${(T.vocab||[]).join(", ")}), intelligences to strengthen=${(c.intel||[]).map(k=>INTEL_SHORT[k]).join("، ")||"any"}, class traits=${allTraits(c).map(t=>TRAITS[t].fa).join("، ")||"none"}, children=${kids.join(" | ")||"not specified"}${occ?`, occasion=${occ.fa}`:""}.`; }
function smartPrompt(c,desc){ const hist=AIHIST().plan.slice(0,12);
 const focus=(c.smartIntel||[]).map(k=>(GARDNER.find(g=>g.k===k)||{}).fa).filter(Boolean);
 return `${smartCtx(c)}
INTELLIGENCES THE TEACHER CHOSE TO FOCUS ON: ${focus.join("، ")||"(none chosen — detect them from her description; if none mentioned, balance several)"}.
THE TEACHER'S OWN DESCRIPTION (spoken or written; highest priority — the topic, intelligences, children and wishes she mentions override the settings above):
"""${desc||"(nothing extra)"}"""

You are a senior early-years EFL teacher trainer (Cambridge Pre A1 Starters / CELTA-YL level). Design a professional, ready-to-teach English lesson that FUSES the English topic with the chosen multiple intelligences: every activity must practise the lesson's English (target words + phrases) THROUGH an intelligence (e.g. musical = chant/rhythm with the target words, bodily = TPR/movement game using the words, spatial = picture/colour/build task named in English, logical = sorting/patterns/counting in English, naturalist = classify real objects in English, interpersonal = pair/team game with an English exchange, intrapersonal = choose/reflect/feelings in English, linguistic = story/rhyme). Never a generic MI activity that ignores English — children must hear and use English all the time.
Make it genuinely captivating for this age: a story/character hook running through the lesson, surprise, movement, mystery bag, puppets, real objects, a small "mission"; original games, no clichés; do not repeat: ${JSON.stringify(hist)}.
Professional structure: lesson aims as can-do statements; target language (words with gesture, phrases with Persian meaning); stages Warm-up/Hook → Presentation (meaningful, visual, TPR) → Controlled practice → Freer practice/production → Closure & review; each stage has purpose, timing, interaction pattern (T-Ss, pairs, groups, whole class), exact teacher script in English with Persian meaning, instructions-checking, what children say, transitions with a song/signal, differentiation (easier/harder and for specific children), and which intelligence(s) it develops.
Age pacing (3-4 yrs: seated ≤4 min then movement; 6-7: include phonological awareness). Real well-known songs/videos with precise YouTube search queries (channel names like Super Simple Songs, Dream English Kids, Maple Leaf Learning). Safety: nothing small for under-4s, no food without consent, no diagnosis language.
JSON schema:
{"title":"","summary":"2 sentences: the hook/story and what makes it special","objectives":["can-do statements"],"focus_intelligences":["Persian names"],"words":[{"en":"","fa":"","gesture":""}],"phrases":[{"en":"","fa":""}],"prep":[""],"materials":{"print":[""],"real":[""],"art":[""],"av":[""],"online":[""],"reward":[""]},"phases":[{"min":5,"icon":"emoji","stage":"Warm-up|Presentation|Controlled practice|Freer practice|Closure","title":"","intel":["Persian intelligence names this activity develops"],"interaction":"","purpose":"","steps":[""],"say":[{"en":"","fa":""}],"kids_do":"","game":{"name":"","setup":"","rules":[""],"kids_say":[""],"variations":[""]} or null,"differentiation":[""],"song_query":"","video_query":"","transition":""}],"children":[{"name":"کودک N","plan":[""]}],"behavior":[""],"assessment":[""],"plan_b":"","extension":"","parent_message":"","home_activity":""}
Phase minutes must sum to ${c.dur}. Persian everywhere except English classroom language.`; }
function smartReviseP(c,P,req){ return `${smartCtx(c)}\nHere is the current lesson plan JSON:\n${JSON.stringify(P)}\n\nThe teacher wants these changes:\n"""${req}"""\nApply them thoughtfully (keep what she did not ask to change, keep timing summing to ${c.dur}) and return the full updated plan in the same JSON schema.`; }
const AR=x=>Array.isArray(x)?x.filter(v=>v!=null&&v!==""):(x==null||x===""?[]:(typeof x==="object"?Object.values(x):[x]));
const ST_=x=>x==null?"":(typeof x==="string"?x:(Array.isArray(x)?x.join("، "):(typeof x==="object"?Object.values(x).join(" — "):String(x))));
function normPlan(P){ if(!P||typeof P!=="object") return {phases:[]};
 ["objectives","focus_intelligences","words","phrases","prep","children","behavior","assessment"].forEach(k=>P[k]=AR(P[k]));
 ["title","summary","plan_b","extension","parent_message","home_activity"].forEach(k=>P[k]=ST_(P[k]));
 P.objectives=P.objectives.map(ST_); P.behavior=P.behavior.map(ST_); P.assessment=P.assessment.map(ST_); P.prep=P.prep.map(ST_); P.focus_intelligences=P.focus_intelligences.map(ST_);
 P.words=P.words.map(w=>typeof w==="string"?{en:w,fa:""}:{en:ST_(w.en),fa:ST_(w.fa),gesture:ST_(w.gesture)});
 const M=(P.materials&&typeof P.materials==="object"&&!Array.isArray(P.materials))?P.materials:{real:AR(P.materials)}; Object.keys(M).forEach(k=>M[k]=AR(M[k]).map(ST_)); P.materials=M;
 P.children=P.children.map(k=>typeof k==="string"?{name:"",plan:[k]}:{name:ST_(k.name),plan:AR(k.plan).map(ST_)});
 P.phases=AR(P.phases).filter(x=>x&&typeof x==="object").map(p=>{ ["steps","differentiation","intel"].forEach(k=>p[k]=AR(p[k]).map(ST_)); p.say=AR(p.say); ["title","purpose","kids_do","stage","interaction","transition","song_query","video_query","icon"].forEach(k=>p[k]=ST_(p[k])); p.min=parseFloat(String(p.min).replace(/[^\d.]/g,""))||5;
  if(p.game&&typeof p.game==="object"){ const g=p.game; g.name=ST_(g.name); g.setup=ST_(g.setup); ["rules","kids_say","variations"].forEach(k=>g[k]=AR(g[k]).map(ST_)); if(!g.name) p.game=null; } else p.game=null; return p; });
 return P; }
function smartFix(c,P){ P=normPlan(P); P.phases=(P.phases||[]).filter(Boolean); const tot=P.phases.reduce((s,x)=>s+(+x.min||0),0); if(tot>0&&Math.abs(tot-(+c.dur))>1){ let acc=0; P.phases.forEach((x,i)=>{ x.min=i===P.phases.length-1?Math.max(1,(+c.dur)-acc):Math.max(1,Math.round((+x.min||0)*(+c.dur)/tot)); acc+=x.min; }); } return P; }
const sayL=a=>AR(a).map(x=>typeof x!=="object"?`<div class="say2"><span class="en">${esc(x)}</span></div>`:`<div class="say2"><span class="en">${esc(x.en||"")}</span><small>${esc(x.fa||"")}</small></div>`).join("");
function smartHTML(c,P){ let t=0; const M=P.materials||{}; const cid="sp_"+ST.active+"_"+(String(P.title||"").length);
 const cat=(id,ic,ti,arr)=>arr&&arr.filter(Boolean).length?`<h4>${ic} ${ti}</h4>${checklist(cid+id,arr.filter(Boolean).map(esc))}`:"";
 return `<div class="card" style="background:linear-gradient(135deg,#f3eeff,#fff3ec)"><h3 style="margin-top:0">✨ ${esc(P.title||"طرح درس")}</h3><p style="font-size:12px;color:var(--muted)">${esc(AI_LAST)} · ${faN(c.dur)} دقیقه</p>${P.summary?`<p>${esc(P.summary)}</p>`:""}
 ${(P.focus_intelligences||[]).length?`<p>🌈 <b>هوش‌های محور:</b> ${esc(P.focus_intelligences.join("، "))}</p>`:""}${(P.objectives||[]).length?`<h4>🎯 هدف‌ها</h4><ul class="clean do">${li(P.objectives)}</ul>`:""}
 ${(P.words||[]).length?`<h4>🔤 لغت‌ها</h4><div>${P.words.map(w=>`<span class="phr"><span class="en">${esc(w.en)}</span> = ${esc(w.fa||"")}${w.gesture?` <small>(${esc(w.gesture)})</small>`:""}</span>`).join(" ")}</div>`:""}
 ${(P.phrases||[]).length?`<h4>💬 جمله‌ها</h4>${sayL(P.phrases)}`:""}</div>
 <div class="card"><h3 style="margin-top:0">⏱️ اجرای کلاس دقیقه‌به‌دقیقه</h3>${(P.phases||[]).map(p=>{ const s=t; t+=(+p.min||0); const g=p.game&&p.game.name?p.game:null;
  return `<div class="ph"><div class="hd"><span>${esc(p.icon||"•")} ${esc(p.title||"")}</span><span class="tm">${faN(s)}–${faN(t)}</span></div>${p.stage||(p.intel||[]).length||p.interaction?`<div style="margin:4px 0">${p.stage?`<span class="pill">${esc(p.stage)}</span> `:""}${(p.intel||[]).map(x=>`<span class="pill" style="background:#efe9ff;color:#5b4bc4">🌈 ${esc(x)}</span>`).join(" ")}${p.interaction?` <span class="pill">👥 ${esc(p.interaction)}</span>`:""}</div>`:""}${p.purpose?`<p style="font-size:13px;color:var(--muted);margin:4px 0">🎯 ${esc(p.purpose)}</p>`:""}
  ${(p.steps||[]).length?`<ol style="padding-right:18px;margin:6px 0">${p.steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`:""}${sayL(p.say)}${p.kids_do?`<p>👧 ${esc(p.kids_do)}</p>`:""}
  ${g?`<div class="gbox"><b>🎲 ${esc(g.name)}</b>${g.setup?`<p>🧩 ${esc(g.setup)}</p>`:""}${(g.rules||[]).length?`<ol style="padding-right:18px;margin:4px 0">${g.rules.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`:""}${(g.kids_say||[]).length?`<p>🗣️ <span class="en">${esc(g.kids_say.join(" / "))}</span></p>`:""}${(g.variations||[]).length?`<p style="font-size:14px">🔁 ${esc(g.variations.join(" · "))}</p>`:""}</div>`:""}
  ${(p.differentiation||[]).length?`<p style="font-size:14px">💛 ${esc(p.differentiation.join(" · "))}</p>`:""}
  ${p.song_query?`<p style="margin:6px 0 0"><b>🎵 آهنگ</b></p>${vq(p.song_query,2)}`:""}${p.video_query?`<p style="margin:6px 0 0"><b>🎬 ویدیو</b></p>${vq(p.video_query,2)}`:""}
  ${p.transition?`<p style="font-size:13px;color:var(--muted)">➡️ ${esc(p.transition)}</p>`:""}</div>`; }).join("")}</div>
 <div class="card tint" style="--c:#f0a020"><h3 style="margin-top:0">🗂️ وسایل و آماده‌سازی</h3>${(P.prep||[]).length?`<h4>✅ قبل از کلاس</h4>${checklist(cid+"p",P.prep.map(esc))}`:""}${cat("a","🖨️","چاپی",M.print)}${cat("b","🧸","وسایل واقعی",M.real)}${cat("c","🎨","هنری",M.art)}${cat("d","🔊","صوتی و تصویری",M.av)}${cat("e","💻","آنلاین",M.online)}${cat("f","🏆","تشویقی",M.reward)}</div>
 ${(P.children||[]).length?`<div class="card tint" style="--c:#2fb380"><h3 style="margin-top:0">👧 برنامه‌ی هر کودک</h3>${P.children.map(k=>`<div class="act"><div class="t">${esc(aiRealName(c,k.name||""))}</div><ul class="clean do">${li(k.plan||[])}</ul></div>`).join("")}</div>`:""}
 ${(P.behavior||[]).length?`<div class="card tint" style="--c:#e86a4f"><h3 style="margin-top:0">🧭 مدیریت رفتار</h3><ul class="clean do">${li(P.behavior)}</ul></div>`:""}
 ${(P.assessment||[]).length||P.plan_b||P.extension?`<div class="card tint" style="--c:#3d8bfd"><h3 style="margin-top:0">📝 ارزیابی و برنامه‌ی جایگزین</h3><ul class="clean">${li(P.assessment||[])}</ul>${P.plan_b?`<p>🔋 <b>اگر انرژی کم بود:</b> ${esc(P.plan_b)}</p>`:""}${P.extension?`<p>⏳ <b>اگر وقت اضافه آمد:</b> ${esc(P.extension)}</p>`:""}</div>`:""}
 ${P.parent_message?`<div class="card tint" style="--c:#ffb020"><h3 style="margin-top:0">📩 پیام والدین</h3>${copyBox("spParent",P.parent_message+(P.home_activity?"\n\n🏠 "+P.home_activity:""))}</div>`:""}
 <div class="card" style="background:#f6f2ff"><h3 style="margin-top:0">✏️ تغییر طرح</h3><p style="font-size:14px;margin:0">بنویسید یا بگویید چه چیزی عوض شود؛ مثلاً «بازی دوم حرکتی‌تر باشد» یا «امروز فقط ۳ نفر آمدند».</p><textarea id="spRev" style="min-height:70px"></textarea><div class="v3row">${micBtn("spRev").replace('class="mic"','class="mic" style="background:#7a6ff0;color:#fff"')}<button class="go" id="spRevGo">🔁 اعمال تغییر</button><button class="ghost" id="spNew">✨ یک طرح کاملاً تازه</button><button class="ghost" id="spCopy">📋 کپی</button></div></div>`; }
function smartText(P){ let t=0; return `${P.title}\n${P.summary||""}\n\n`+(P.phases||[]).map(p=>{const s=t;t+=(+p.min||0);return `⏱️ ${s}-${t} ${p.title}\n${(p.steps||[]).map((x,i)=>`${i+1}. ${x}`).join("\n")}${(p.say||[]).length?"\n🗣️ "+p.say.map(x=>x.en||x).join(" / "):""}${p.game&&p.game.name?`\n🎲 ${p.game.name}: ${(p.game.rules||[]).join(" ")}`:""}`}).join("\n\n")+`\n\n🗂️ ${Object.values(P.materials||{}).flat().join("، ")}`; }
let SP_BUSY=false;
async function smartRun(mode){ if(SP_BUSY) return; const c=cur(); const out=document.getElementById("spOut"); if(!out) return; SP_BUSY=true;
 const desc=(document.getElementById("spDesc")||{}).value||c.smartDesc||""; c.smartDesc=desc; save();
 let prompt; if(mode==="rev"){ const r=(document.getElementById("spRev")||{}).value||""; if(!r.trim()||!c.smartPlan){ SP_BUSY=false; return; } prompt=smartReviseP(c,c.smartPlan,r); } else prompt=smartPrompt(c,desc);
 aiBusy(out,mode==="rev"?"در حال اعمال تغییرها…":"در حال طراحی طرح درس مخصوص همین کلاس… (۲۰ تا ۶۰ ثانیه)"); out.scrollIntoView({behavior:"smooth",block:"start"});
 try{ const P=smartFix(c,await aiAsk(prompt,{json:true,temp:mode==="rev"?0.5:0.85,budget:120000})); if(!P.phases.length) throw new Error("پاسخ ناقص بود؛ دوباره بزنید."); c.smartPlan=P; c.smartHist=[{t:P.title,d:iso(todayD()),P},...(c.smartHist||[]).filter(h=>h.t!==P.title)].slice(0,6); save(); aiRemember("plan",P.title||""); const o=document.getElementById("spOut"); if(o){ o.innerHTML=smartHTML(c,P); fillVideos(o); } }
 catch(e){ aiErr(document.getElementById("spOut")||out,e); }
 SP_BUSY=false; }
function smartCard(c){ return `${v3css()}<div class="v3hero"><h3>🧠 طرح درس هوشمند برای همین کلاس</h3><p>کلاس، بچه‌ها، وسایل، هدف و هر خواسته‌ای دارید را بنویسید یا با صدا بگویید. طرح درس، بازی‌های مخصوص، آهنگ‌ها و ویدیوهای واقعی برای همین کلاس طراحی می‌شود. انتخاب‌های پایین صفحه هم در نظر گرفته می‌شوند.</p>
 <p style="margin:6px 0 2px;font-weight:700">🌈 هوش‌هایی که می‌خواهید روی آن‌ها کار کنید (اختیاری؛ می‌توانید با صدا هم بگویید)</p><div class="chips">${GARDNER.map(g=>{const on=(c.smartIntel||[]).includes(g.k);return `<button class="chip" data-spi="${g.k}" style="background:${on?"#fff":"rgba(255,255,255,.2)"};color:${on?"#7a6ff0":"#fff"};border-color:#fff">${g.ic} ${esc(g.fa.replace("هوش ",""))}</button>`;}).join("")}</div><textarea id="spDesc" placeholder="با صدا یا نوشتن کامل توضیح دهید: موضوع درس (مثلاً حیوانات مزرعه)، هوش‌هایی که می‌خواهید تقویت شوند، تعداد و سن بچه‌ها، بچه‌های خاص، وسایلی که دارید و هر خواسته‌ی دیگر…">${esc(c.smartDesc||"")}</textarea>
 <div class="v3row">${micBtn("spDesc")}<button class="go" id="spGo" style="background:#fff;color:#7a6ff0">✨ طراحی طرح درس</button></div>${noWorkerNote()}
 ${(c.smartHist||[]).length>1?`<p style="font-size:13px;margin-top:8px">طرح‌های قبلی: ${c.smartHist.map((h,i)=>`<button class="chip" data-sph="${i}" style="font-size:12px">${esc(h.t)}</button>`).join(" ")}</p>`:""}</div><div id="spOut">${(()=>{ if(!c.smartPlan) return ""; try{ c.smartPlan=normPlan(c.smartPlan); return smartHTML(c,c.smartPlan); }catch(e){ console.warn(e); return `<div class="warn">طرح قبلی نمایش داده نشد؛ دوباره «طراحی طرح درس» را بزنید.</div>`; } })()}</div>`; }

/* ---------- 💡 ایده‌های پویا برای هر صفحه ---------- */
const AIG={
 gardner:{t:"🌈 فعالیت‌های تازه برای هوش‌ها",opts:()=>GARDNER.map(g=>[g.k,g.ic+" "+g.fa.replace("هوش ","")]),ph:"مثلاً: برای ۸ بچه‌ی ۵ ساله، موضوع میوه‌ها، فقط کاغذ و مداد رنگی دارم",
  prompt:(sel,d)=>`Create 5 brand-new, original English-class activities that strengthen these multiple intelligences: ${sel.map(k=>(GARDNER.find(g=>g.k===k)||{}).fa).join("، ")||"a mix of all eight"} (use MI to vary activities, not as learning styles).`},
 needs:{t:"💛 راهکار و بازی تازه برای نیاز ویژه",opts:()=>NEEDS.map(n=>[n.k,n.ic+" "+n.fa]),ph:"رفتار کودک را توصیف کنید (بدون اسم): مثلاً وقتی آهنگ قطع می‌شود گریه می‌کند…",
  prompt:(sel,d)=>`For a child/children in an English preschool class with these needs: ${sel.map(k=>(NEEDS.find(n=>n.k===k)||{}).fa).join("، ")||"various"}, design 5 new inclusive activities and classroom strategies (education, not therapy or diagnosis).`},
 play:{t:"🧸 بازی رابطه‌ساز و هیجانی تازه",opts:()=>Object.entries(PT_GOALS),ph:"شرایط کودک یا گروه را بگویید (بدون اسم): مثلاً بعد از تولد خواهرش پرخاشگر شده…",
  prompt:(sel,d)=>`Design 4 new, original relational/emotional play activities for a preschool teacher (not a therapist), grounded in child-centered play therapy, Theraplay and DIR principles, for goals: ${sel.map(k=>PT_GOALS[k]).join("، ")||"any"}. Max 15 minutes each, no interpretation of play, consent-based touch only, include what to observe and when to refer to a specialist.`},
 ages:{t:"🎂 فعالیت تازه برای سن بچه‌ها",opts:()=>[["3","۳ سال"],["4","۴ سال"],["5","۵ سال"],["6","۶ سال"],["7","۷ سال"]],ph:"موضوع یا شرایط خاص کلاس…",
  prompt:(sel,d)=>`Create 5 new developmentally appropriate English activities for children aged ${sel.join(", ")||"3-7"}.`}
};
function aigKey(p){ return "aig_"+p; }
function aigGet(p){ try{ return JSON.parse(localStorage.getItem(aigKey(p))||"null"); }catch(e){ return null; } }
function aigCard(p){ const A=AIG[p]; const st=aigGet(p)||{sel:[],desc:"",items:[]};
 return `${v3css()}<div class="v3hero" style="background:linear-gradient(135deg,#2fb380,#3d8bfd)"><h3>${A.t}</h3><p>هر بار ایده‌ی تازه با هوش مصنوعی، مخصوص شرایطی که می‌گویید.</p>
 <div class="chips">${A.opts().map(([k,l])=>`<button class="chip ${st.sel.includes(k)?"on":""}" data-aigsel="${p}|${k}" style="background:${st.sel.includes(k)?"#fff":"rgba(255,255,255,.2)"};color:${st.sel.includes(k)?"#2f7d5b":"#fff"};border-color:#fff">${esc(l)}</button>`).join("")}</div>
 <textarea id="aig_${p}" placeholder="${esc(A.ph)}" style="min-height:70px;margin-top:8px">${esc(st.desc||"")}</textarea><div class="v3row">${micBtn("aig_"+p)}<button class="go" data-aiggo="${p}" style="background:#fff;color:#2f7d5b">✨ ایده‌ی تازه بده</button></div>${noWorkerNote()}</div>
 <div id="aigOut_${p}">${(st.items||[]).length?aigItems(st.items,st.when):""}</div>`; }
function aigItems(items,when){ items=AR(items).filter(x=>x&&typeof x==="object").map(x=>{ ["materials","steps","adapt"].forEach(k=>x[k]=AR(x[k]).map(ST_)); x.say=AR(x.say); ["title","for","age","time","goal","watch","caution","video_query"].forEach(k=>x[k]=ST_(x[k])); return x; }); return `${when?`<p style="font-size:12px;color:var(--muted)">ساخته‌شده ${esc(when)}</p>`:""}`+items.map((x,i)=>`<div class="aig"><div class="t" style="font-weight:800">${i+1}. ${esc(x.title||"")} ${x.age?`<span class="pill">${esc(x.age)}</span>`:""} ${x.time?`<span class="pill">${esc(x.time)}</span>`:""}</div>${x.for?`<p style="font-size:13px;color:var(--muted);margin:2px 0">${esc(x.for)}</p>`:""}${x.goal?`<p>🎯 ${esc(x.goal)}</p>`:""}
 ${(x.materials||[]).length?`<p>🧺 ${esc(x.materials.join("، "))}</p>`:""}${(x.steps||[]).length?`<ol style="padding-right:18px">${x.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>`:""}${sayL(x.say)}
 ${(x.adapt||[]).length?`<p style="font-size:14px">💛 ${esc(x.adapt.join(" · "))}</p>`:""}${x.watch?`<p style="font-size:14px">👀 ${esc(x.watch)}</p>`:""}${x.caution?`<p class="warn" style="font-size:13px">⚠️ ${esc(x.caution)}</p>`:""}${x.video_query?vq(x.video_query,1):""}</div>`).join(""); }
async function aigRun(p){ const A=AIG[p]; const st=aigGet(p)||{sel:[],desc:"",items:[]}; st.desc=(document.getElementById("aig_"+p)||{}).value||""; const out=document.getElementById("aigOut_"+p); if(!out) return;
 aiBusy(out,"در حال ساختن ایده‌های تازه…"); const hist=AIHIST()["aig_"+p]||[];
 const prompt=`${A.prompt(st.sel,st.desc)}
Teacher's situation (follow it closely): """${st.desc||"-"}"""
Iranian preschool English class context. Original and specific (not clichés); do not repeat: ${JSON.stringify(hist.slice(0,25))}. Safe materials (nothing <4cm for under-4s).
JSON: {"items":[{"title":"","for":"who/what it is for","age":"","time":"","goal":"","materials":[""],"steps":[""],"say":[{"en":"","fa":""}],"adapt":[""],"watch":"what to observe","caution":"","video_query":"English YouTube search query for a real related song/video or empty"}]}`;
 try{ const R=await aiAsk(prompt,{json:true,temp:0.95}); st.items=(R.items||[]).filter(x=>x&&x.title); if(!st.items.length) throw new Error("پاسخ ناقص بود؛ دوباره بزنید."); st.when=faDate(todayD()); localStorage.setItem(aigKey(p),JSON.stringify(st)); st.items.forEach(x=>aiRemember("aig_"+p,x.title)); out.innerHTML=aigItems(st.items,st.when); fillVideos(out); }
 catch(e){ aiErr(out,e); } }

/* ---------- 🎨 استودیو اینستاگرام ---------- */
const IGS_STYLES={pastel:["پاستلی شاد","soft pastel children's book illustration, warm light, playful, clean composition"],paper:["کاغذی و دست‌ساز","cut-paper collage craft style, textured paper, cheerful colors"],lux:["مینیمال شیک","minimal elegant flat illustration, muted beige and sage palette, lots of negative space"],photo:["عکس‌گونه","bright realistic photo of a cozy preschool classroom, soft daylight, shallow depth of field, no faces visible"]};
const IGS_FMT=[["carousel","کاروسل"],["reel","ریلز"],["post","پست تک"],["story","استوری"]];
function igsGet(){ try{ return JSON.parse(localStorage.getItem("igs3")||"{}"); }catch(e){ return {}; } }
function igsCard(){ const s=igsGet(); s.fmt=s.fmt||"carousel"; s.style=s.style||"pastel";
 return `${v3css()}<div class="v3hero" style="background:linear-gradient(135deg,#d65db1,#ff9671)"><h3>🎨 استودیو محتوای اینستاگرام</h3><p>موضوع یا ایده‌تان را بگویید (یا خالی بگذارید تا هوش مصنوعی ایده بدهد). طراحی تصویر، متن اسلایدها، سناریو، کپشن و زمان انتشار ساخته می‌شود.</p>
 <div class="chips">${IGS_FMT.map(([k,l])=>`<button class="chip ${s.fmt===k?"on":""}" data-igsf="${k}" style="background:${s.fmt===k?"#fff":"rgba(255,255,255,.2)"};color:${s.fmt===k?"#b0407f":"#fff"};border-color:#fff">${l}</button>`).join("")}</div>
 <div class="chips">${Object.entries(IGS_STYLES).map(([k,v])=>`<button class="chip ${s.style===k?"on":""}" data-igss="${k}" style="background:${s.style===k?"#fff":"rgba(255,255,255,.2)"};color:${s.style===k?"#b0407f":"#fff"};border-color:#fff">${v[0]}</button>`).join("")}</div>
 <textarea id="igsDesc" placeholder="مثلاً: نکته برای والدین درباره‌ی تماشای کارتون انگلیسی، یا معرفی کلاس تابستانی" style="min-height:70px;margin-top:8px">${esc(s.desc||"")}</textarea>
 <div class="v3row">${micBtn("igsDesc")}<button class="go" id="igsGo" style="background:#fff;color:#b0407f">✨ بساز</button></div>${noWorkerNote()}</div><div id="igsOut"></div>`; }
function wrapRTL(ctx,text,maxW){ const words=String(text).split(/\s+/); const lines=[]; let line=""; for(const w of words){ const t=line?line+" "+w:w; if(ctx.measureText(t).width>maxW&&line){ lines.push(line); line=w; } else line=t; } if(line) lines.push(line); return lines; }
async function igsCompose(bg,W,H,head,body,foot){ const cv=document.createElement("canvas"); cv.width=W; cv.height=H; const x=cv.getContext("2d");
 try{ await Promise.race([document.fonts.load('800 60px Vazirmatn'),new Promise(r=>setTimeout(r,1500))]); }catch(e){}
 if(bg){ const im=await new Promise(res=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=()=>res(null); i.src=bg; }); if(im){ const sc=Math.max(W/im.width,H/im.height); x.drawImage(im,(W-im.width*sc)/2,(H-im.height*sc)/2,im.width*sc,im.height*sc); } }
 else { const g=x.createLinearGradient(0,0,W,H); g.addColorStop(0,"#ffd6e0"); g.addColorStop(1,"#c9e4ff"); x.fillStyle=g; x.fillRect(0,0,W,H); }
 const pad=70, bw=W-pad*2; x.direction="rtl"; x.textAlign="right";
 x.font=`800 ${W*0.066}px Vazirmatn`; const hl=wrapRTL(x,head||"",bw-60); x.font=`500 ${W*0.04}px Vazirmatn`; const bl=wrapRTL(x,body||"",bw-60).slice(0,9);
 const bh=60+hl.length*W*0.085+(bl.length?20+bl.length*W*0.06:0)+40; const by=H-bh-(foot?140:90);
 x.fillStyle="rgba(255,255,255,.9)"; x.beginPath(); if(x.roundRect) x.roundRect(pad,by,bw,bh,40); else x.rect(pad,by,bw,bh); x.fill();
 x.fillStyle="#2b2340"; x.font=`800 ${W*0.066}px Vazirmatn`; let y=by+50+W*0.06; hl.forEach(l=>{ x.fillText(l,W-pad-30,y); y+=W*0.085; });
 x.fillStyle="#4a4560"; x.font=`500 ${W*0.04}px Vazirmatn`; y+=10; bl.forEach(l=>{ x.fillText(l,W-pad-30,y); y+=W*0.06; });
 if(foot){ x.shadowColor="rgba(0,0,0,.45)"; x.shadowBlur=12; x.fillStyle="rgba(255,255,255,.95)"; x.font=`700 ${W*0.034}px Vazirmatn`; x.textAlign="center"; x.direction="ltr"; x.fillText(foot,W/2,H-60); }
 return cv.toDataURL("image/jpeg",0.9); }
async function igsRun(){ const s=igsGet(); s.desc=(document.getElementById("igsDesc")||{}).value||""; localStorage.setItem("igs3",JSON.stringify(s)); const out=document.getElementById("igsOut"); if(!out) return;
 aiBusy(out,"۱/۲ در حال نوشتن ایده و متن…"); const fmt=(IGS_FMT.find(f=>f[0]===(s.fmt||"carousel"))||[])[1]; const sty=IGS_STYLES[s.style||"pastel"];
 const calm=(()=>{ const o=occasionsOn(todayD()).find(x=>x.calm); return o?`Today is a day of mourning in Iran (${o.fa}): keep it calm, no promotion/music/hashtags.`:""; })();
 const prompt=`Create a premium Instagram ${fmt} for an Iranian preschool English teacher's page (audience: Persian parents of 3-7 year-olds). Topic/idea from the teacher: """${s.desc||"choose the most valuable, shareable topic for this week"}""". Handle: ${igHandle()||"-"}. Date: ${faDate(todayD())}. ${calm}
Make it genuinely useful and saveable, warm and professional, no exaggerated promises, no fake scarcity, no children's faces. Not repeating: ${JSON.stringify(AIHIST().ig.slice(0,20))}.
For each slide write a short Persian headline (max 8 words), a Persian body (max 30 words), and an English image_prompt describing an illustration WITHOUT any text, letters or faces of real children, leaving the bottom third calm for text.
JSON: {"title":"","hook":"","why":"why it works for the algorithm","slides":[{"headline":"","body":"","image_prompt":""}],"reel_script":[{"sec":"0-3","shot":"","on_screen":"","voice":""}],"caption":"","hashtags":[""],"post_time":"HH:MM","story_idea":"","music_idea":""}
${s.fmt==="carousel"?"5-7 slides":s.fmt==="reel"?"1 cover slide + full reel_script of 6-8 shots":"1 slide"}.`;
 try{ const R=await aiAsk(prompt,{json:true,temp:0.95}); aiRemember("ig",R.hook||R.title||""); const slides=(R.slides||[]).filter(x=>x&&(x.headline||x.body)).slice(0,7); const tall=s.fmt==="reel"||s.fmt==="story"; const W=1080,H=tall?1920:1350; const h=igHandle();
  out.innerHTML=`<div class="card"><h3 style="margin-top:0">✨ ${esc(R.title||"")}</h3><p><b>قلاب:</b> ${esc(R.hook||"")}</p>${R.why?`<p style="font-size:14px">📈 ${esc(R.why)}</p>`:""}<p>⏰ بهترین زمان انتشار: <b>${faN(R.post_time||"")}</b></p><div class="igs" id="igsImgs"><p style="font-size:13px;color:var(--muted)">۲/۲ در حال طراحی تصویرها…</p></div>
  ${(R.reel_script||[]).length?`<h4>🎬 سناریوی ریلز</h4><ol style="padding-right:18px">${R.reel_script.map(r=>`<li><b>${esc(r.sec||"")}</b> ${esc(r.shot||"")}${r.on_screen?` — 🖊️ ${esc(r.on_screen)}`:""}${r.voice?` — 🎙️ ${esc(r.voice)}`:""}</li>`).join("")}</ol>`:""}${R.music_idea?`<p>🎵 ${esc(R.music_idea)}</p>`:""}
  <h4>✍️ کپشن</h4>${copyBox("igsCap",(R.caption||"")+"\n\n"+(R.hashtags||[]).join(" "))}${R.story_idea?`<p>📱 <b>ایده‌ی استوری:</b> ${esc(R.story_idea)}</p>`:""}<button class="go" id="igsGo">✨ یکی دیگر</button></div>`;
  const box=document.getElementById("igsImgs"); const imgs=[];
  for(let i=0;i<slides.length;i++){ const sl=slides[i]; let bg=null; if(await aiwURL()){ try{ const j=await wPost("/img",{prompt:`${sl.image_prompt||sl.headline}, ${sty[1]}, no text, no letters, no watermark`},60000); bg=j.image; }catch(e){} }
   const src=await igsCompose(bg,W,H,sl.headline,sl.body,[h,slides.length>1?`${i+1}/${slides.length}`:""].filter(Boolean).join("   ")); imgs.push(src);
   if(i===0) box.innerHTML=""; box.insertAdjacentHTML("beforeend",`<img src="${src}"><div style="text-align:center"><button class="ghost" data-igsdl="${i}">📥 ذخیره‌ی تصویر ${faN(i+1)}</button></div>`); }
  window._igsImgs=imgs; }
 catch(e){ aiErr(out,e); } }
async function igsSave(i){ const src=(window._igsImgs||[])[i]; if(!src) return; const b=await (await fetch(src)).blob(); const f=new File([b],`slide-${i+1}.jpg`,{type:"image/jpeg"});
 try{ if(navigator.canShare&&navigator.canShare({files:[f]})){ await navigator.share({files:[f]}); return; } }catch(e){ if(e.name==="AbortError") return; }
 const a=document.createElement("a"); a.href=src; a.download=f.name; document.body.appendChild(a); a.click(); a.remove(); }

/* ---------- گاردنر: فعالیت تازه هر بار که یک هوش باز می‌شود ---------- */
async function gFresh(det){ const k=det.id.slice(2); const g=GARDNER.find(x=>x.k===k); if(!g) return; const body=det.querySelector("div"); if(!body) return;
 let box=document.getElementById("gf_"+k); if(!box){ box=document.createElement("div"); box.id="gf_"+k; body.prepend(box); }
 box.innerHTML=`<div class="out">⏳ در حال آوردن بازی‌های تازه برای ${esc(g.fa)}…</div>`;
 const c=cur(); const T=THEMES[c.theme]||{}; const hist=AIHIST()["g_"+k]||[];
 const prompt=`Create 4 NEW, original, highly engaging English-class activities that develop ${g.fa} (${g.en}) while children practise English (words and phrases) — preschool EFL in Iran, age ${c.age==="mix"?"3-7":c.age}, ${c.count} children, ${(FORMAT_OPTS.find(f=>f[0]===c.format)||["",""])[1]}. Possible topic: ${T.fa||"any"} (${(T.vocab||[]).join(", ")}) — or vary topics. Each must be practical in a language class, fun (story, mystery, movement, challenge), with the exact English the teacher and children say. Different kinds of activities each time; do not repeat: ${JSON.stringify(hist.slice(0,30))}. Safe materials.
JSON: {"items":[{"title":"","for":"English topic + target words","age":"","time":"","goal":"","materials":[""],"steps":[""],"say":[{"en":"","fa":""}],"adapt":[""],"watch":"","video_query":"English YouTube search for a real related kids song or empty"}]}`;
 try{ const R=await aiAsk(prompt,{json:true,temp:1}); const items=(R.items||[]).filter(x=>x&&x.title); if(!items.length) throw new Error("پاسخ ناقص بود"); items.forEach(x=>aiRemember("g_"+k,x.title));
  box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><h4 style="margin:6px 0">✨ بازی‌های تازه‌ی امروز</h4><button class="ghost" data-gmore="${k}" style="margin:0">🔄 بازی‌های دیگر</button></div>`+aigItems(items)+`<h4>📚 فعالیت‌های پایه</h4>`; fillVideos(box); }
 catch(e){ box.innerHTML=`<p style="font-size:13px;color:var(--muted)">بازی تازه آورده نشد (${esc(e.message||e)}). <button class="ghost" data-gmore="${k}" style="margin:0">دوباره</button></p>`; } }
document.addEventListener("toggle",e=>{ const d=e.target; if(d&&d.tagName==="DETAILS"&&d.open&&/^g-/.test(d.id||"")&&location.hash.startsWith("#gardner")) gFresh(d); },true);

/* ---------- اتصال به صفحه‌ها ---------- */
{ const W=(k,fn)=>{ const o=RENDER[k]; if(!o) return; RENDER[k]=()=>{ const h=o(); setTimeout(()=>{ const r=document.getElementById("app"); fillVideos(r); },60); try{ return fn(h); }catch(e){ console.warn("v3 render",e); return h; } }; };
 const ins=(h,card)=>{ const i=h.indexOf("</h2>"); return i<0?card+h:h.slice(0,i+5)+card+h.slice(i+5); };
 W("class",h=>ins(h,smartCard(cur())));
 W("gardner",h=>ins(h,aigCard("gardner"))); W("needs",h=>ins(h,aigCard("needs"))); W("play",h=>ins(h,aigCard("play"))); W("ages",h=>ins(h,aigCard("ages")));
 W("ig",h=>ins(h,igsCard()));
 aiwURL();
}
document.addEventListener("click",async e=>{
 const m=e.target.closest("[data-mic]"); if(m){ micToggle(m); return; }
 const dl=e.target.closest("[data-dl]"); if(dl){ try{ await navigator.clipboard.writeText(dl.dataset.dl); alertBox("لینک ویدیو کپی شد. در ربات Paste کنید و بفرستید."); }catch(x){ alertBox(dl.dataset.dl); } setTimeout(()=>window.open(BOT_LINK,"_blank"),600); return; }
 const spi=e.target.closest("[data-spi]"); if(spi){ const c=cur(); c.smartIntel=c.smartIntel||[]; const k=spi.dataset.spi; c.smartIntel=c.smartIntel.includes(k)?c.smartIntel.filter(x=>x!==k):[...c.smartIntel,k]; save(); const on=c.smartIntel.includes(k); spi.style.background=on?"#fff":"rgba(255,255,255,.2)"; spi.style.color=on?"#7a6ff0":"#fff"; return; }
 const gm=e.target.closest("[data-gmore]"); if(gm){ const d=document.getElementById("g-"+gm.dataset.gmore); if(d) gFresh(d); return; }
 if(e.target.id==="spGo"){ smartRun("new"); return; }
 if(e.target.id==="spNew"){ smartRun("new"); return; }
 if(e.target.id==="spRevGo"){ smartRun("rev"); return; }
 if(e.target.id==="spCopy"){ try{ await navigator.clipboard.writeText(smartText(cur().smartPlan||{})); e.target.textContent="کپی شد ✓"; }catch(x){} return; }
 const sh=e.target.closest("[data-sph]"); if(sh){ const c=cur(); const h=(c.smartHist||[])[+sh.dataset.sph]; if(h){ c.smartPlan=normPlan(h.P); save(); const o=document.getElementById("spOut"); o.innerHTML=smartHTML(c,h.P); fillVideos(o); o.scrollIntoView({behavior:"smooth"}); } return; }
 const as=e.target.closest("[data-aigsel]"); if(as){ const [p,k]=as.dataset.aigsel.split("|"); const st=aigGet(p)||{sel:[],desc:"",items:[]}; st.desc=(document.getElementById("aig_"+p)||{}).value||st.desc; st.sel=st.sel.includes(k)?st.sel.filter(x=>x!==k):[...st.sel,k]; localStorage.setItem(aigKey(p),JSON.stringify(st)); const on=st.sel.includes(k); as.classList.toggle("on",on); as.style.background=on?"#fff":"rgba(255,255,255,.2)"; as.style.color=on?"#2f7d5b":"#fff"; return; }
 const ag=e.target.closest("[data-aiggo]"); if(ag){ ag.disabled=true; await aigRun(ag.dataset.aiggo); ag.disabled=false; return; }
 const f=e.target.closest("[data-igsf]"); if(f){ const s=igsGet(); s.fmt=f.dataset.igsf; s.desc=(document.getElementById("igsDesc")||{}).value||""; localStorage.setItem("igs3",JSON.stringify(s)); rerender(true); return; }
 const st=e.target.closest("[data-igss]"); if(st){ const s=igsGet(); s.style=st.dataset.igss; s.desc=(document.getElementById("igsDesc")||{}).value||""; localStorage.setItem("igs3",JSON.stringify(s)); rerender(true); return; }
 if(e.target.id==="igsGo"){ e.target.disabled=true; await igsRun(); return; }
 const sv=e.target.closest("[data-igsdl]"); if(sv){ igsSave(+sv.dataset.igsdl); return; }
});
document.addEventListener("input",e=>{ if(e.target.id==="spDesc"){ cur().smartDesc=e.target.value; save(); } });
/* === END AI v3 === */
