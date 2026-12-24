RENDER.knowledge = ()=>`<h2>📚 دانش و منابع</h2><p class="lead">همه‌ی بخش‌های علمی و مرجع اپ اینجا جمع شده‌اند.</p><div class="grid">${KNOW.map(k=>{ const v=VIEWS[vi(k)]; const ic=v[1].split(" ")[0]; return `<a class="tile" href="#${k}"><div class="ic">${ic}</div><b>${esc(v[1].split(" ").slice(1).join(" "))}</b></a>`; }).join("")}</div>`;
const NAV = VIEWS.filter(v=>!KNOW.includes(v[0]));
NAV.splice(NAV.findIndex(v=>v[0]==="aiset"),0,["knowledge","📚 دانش و منابع"]);
document.getElementById("navbar").innerHTML = NAV.map(([k,l])=>`<a href="#${k}" data-k="${k}">${l}</a>`).join("");

function rerender(keepScroll){ const y=window.scrollY||document.documentElement.scrollTop||0; route(); if(keepScroll){ window.scrollTo({top:y,left:0,behavior:"instant"}); requestAnimationFrame(()=>window.scrollTo({top:y,left:0,behavior:"instant"})); } }
function refreshPlan(){ if(!showPlan) return; const o=document.getElementById("planOut"); if(o) o.innerHTML=planHTML(cur()); }
document.addEventListener("click", async e=>{
 const tp = e.target.closest("[data-topic]"); if(tp){ newsTopic=tp.dataset.topic; rerender(true); return; }
 const f = e.target.closest("[data-f]");
 if(f){ const c=cur(), k=f.dataset.f, v=f.dataset.v;
  if(f.dataset.m){ c[k]=c[k]||[]; c[k]=c[k].includes(v)?c[k].filter(x=>x!==v):[...c[k],v]; f.classList.toggle("on"); }
  else { c[k]=v; f.parentElement.querySelectorAll("[data-f]").forEach(x=>x.classList.toggle("on", x===f)); }
  save(); refreshPlan(); return; }
 const kd = e.target.closest("[data-kid]");
 if(kd){ const k=cur().kids[+kd.dataset.kid]; const v=kd.dataset.v; k.traits=k.traits||[]; k.traits=k.traits.includes(v)?k.traits.filter(x=>x!==v):[...k.traits,v]; kd.classList.toggle("on"); save(); refreshPlan(); return; }
 const kdel = e.target.closest("[data-kiddel]"); if(kdel){ cur().kids.splice(+kdel.dataset.kiddel,1); save(); rerender(true); return; }
 if(e.target.id==="aiPlanBtn"){ showPlan=false; aiGuard(aiPlanRun); return; }
 if(e.target.id==="aiPlanAgain"){ aiGuard(aiPlanRun); return; }
 if(e.target.id==="aiPlanOff"){ showPlan=true; refreshPlan(); return; }
 if(e.target.id==="aiPlanCopy"){ try{ await navigator.clipboard.writeText(aiPlanText(cur().aiPlan||{})); e.target.textContent="کپی شد ✓"; }catch(err){ e.target.textContent="کپی نشد"; } return; }
 if(e.target.id==="aiIG"){ aiGuard(aiIGRun); return; }
 if(e.target.id==="aiPT"){ aiGuard(aiPTRun); return; }
 if(e.target.id==="chatSend"){ const q=document.getElementById("chatIn").value.trim(); aiGuard(()=>chatSend(q)); return; }
 if(e.target.id==="chatClear"){ CHAT=[]; try{ localStorage.removeItem("aichat"); }catch(x){} rerender(); return; }
 const cq=e.target.closest("[data-chatq]"); if(cq){ aiGuard(()=>chatSend(cq.dataset.chatq)); return; }
 if(e.target.id==="aiTest"){ const o=document.getElementById("aiTestOut"); aiBusy(o,"در حال تست…"); try{ const t=await aiAsk("در یک جمله‌ی کوتاه فارسی سلام کن و بگو آماده‌ی کمک هستی."); o.innerHTML=`<div class="ok">✅ وصل شد (${esc(AI_LAST)}): ${esc(t.slice(0,200))}</div>`; }catch(err){ aiErr(o,err); } return; }
 const mpc = e.target.closest("[data-mp]"); if(mpc){ const k=mpc.dataset.mp; MP[k]=mpc.dataset.v; if(k==="topic"||k==="frame"){ rerender(true); } else { mpc.parentElement.querySelectorAll("[data-mp]").forEach(x=>x.classList.toggle("on",x===mpc)); if(MP.out) mpRun(); } return; }
 if(e.target.id==="mpGo"){ MP.out=true; mpRun(); return; }
 if(e.target.id==="mpMore"){ MP.v++; mpRun(); return; }
 if(e.target.id==="mpAI"){ aiGuard(mpAI); return; }
 const igd = e.target.closest("[data-igday]"); if(igd){ igSel=igd.dataset.igday; rerender(true); return; }
 if(e.target.id==="igIntl"){ const s=igSettings(); s.intl=e.target.checked; igSetSave(s); rerender(true); return; }
 const igs = e.target.closest("[data-igstyle]"); if(igs){ const s=igSettings(); s.style=igs.dataset.igstyle; igSetSave(s); rerender(true); return; }
 const af = e.target.closest("[data-adf]");
 if(af){ const d=adGet(), k=af.dataset.adf, v=af.dataset.v;
  if(af.dataset.m){ d[k]=d[k]||[]; d[k]=d[k].includes(v)?d[k].filter(x=>x!==v):[...d[k],v]; af.classList.toggle("on"); }
  else { d[k]=v; af.parentElement.querySelectorAll("[data-adf]").forEach(x=>x.classList.toggle("on",x===af)); }
  adSet(d); if(adOut){ document.getElementById("adOut").innerHTML=adOutHTML(d); adRender(); } return; }
 const cp = e.target.closest("[data-copy]"); if(cp){ const el=document.getElementById(cp.dataset.copy); try{ await navigator.clipboard.writeText(el.textContent); cp.textContent="کپی شد ✓"; }catch(err){ const r=document.createRange(); r.selectNodeContents(el); const s=window.getSelection(); s.removeAllRanges(); s.addRange(r); cp.textContent="متن انتخاب شد؛ Copy را بزنید"; } return; }
 if(e.target.id==="adGo"){ const _d=adGet(); if(!_d.phone && !_d.telegram && !_d.instagram){ alertBox("اول حداقل یک راه تماس (تلفن، تلگرام یا اینستاگرام) وارد کنید تا در متن‌ها و پوستر بیاید."); return; } adOut=true; document.getElementById("adOut").innerHTML=adOutHTML(adGet()); adRender(); setTimeout(()=>document.getElementById("adOut").scrollIntoView({behavior:"smooth",block:"start"}),80); return; }
 if(e.target.id==="adAgain"||e.target.id==="adAgain2"){ const d=adGet(); d.v=(d.v||0)+1; adSet(d); const y=window.scrollY; document.getElementById("adOut").innerHTML=adOutHTML(d); adRender(); window.scrollTo({top:y,behavior:"instant"}); return; }
 if(e.target.id==="adShare"){ const btn=e.target; try{ const blob = adBlob || await (await fetch(document.getElementById("adImg").src)).blob(); const file=new File([blob],"poster.png",{type:"image/png"}); if(navigator.canShare && navigator.canShare({files:[file]})){ await navigator.share({files:[file],title:"پوستر کلاس"}); } else { btn.textContent="انگشتتان را روی پوستر نگه دارید و ذخیره را بزنید"; } }catch(err){ if(!(err && err.name==="AbortError")) btn.textContent="انگشتتان را روی پوستر نگه دارید و ذخیره را بزنید"; } return; }
 if(e.target.id==="adAI"){ const out=document.getElementById("adAIOut"); out.style.display="block"; out.textContent="⏳ در حال نوشتن…"; const d=adGet();
  try{ const t=await aiAsk(`Write fresh Persian marketing content for this children's English class: ${JSON.stringify(d)}. Give: 3 different catchy Instagram captions (emojis, hashtags), 3 short WhatsApp/Telegram broadcast messages, 5 reel hook lines, 3 poster headline ideas, 1 short Divar ad. Warm, trustworthy, parent-focused; no exaggerated claims or fake testimonials.`); out.textContent=t+`\n\n(${AI_LAST})`; }catch(err){ out.textContent=(err&&err.message)||"انجام نشد."; } return; }
 const pg = e.target.closest("[data-ptgoal]"); if(pg){ ptGoal=pg.dataset.ptgoal; rerender(true); return; }
 const pn = e.target.closest("[data-ptneed]"); if(pn){ ptNeed=pn.dataset.ptneed; rerender(true); return; }
 const pd = e.target.closest("[data-ptdel]"); if(pd){ const n=ptNotes(); n.splice(+pd.dataset.ptdel,1); try{localStorage.setItem("ptnotes",JSON.stringify(n));}catch(x){} rerender(true); return; }
 if(e.target.id==="ptSave"){ const note=document.getElementById("ptNote").value.trim(); if(!note){ document.getElementById("ptNote").focus(); return; } const n=ptNotes(); n.push({name:document.getElementById("ptName").value.trim(),game:document.getElementById("ptGame").value,theme:document.getElementById("ptTheme").value.trim(),note,date:faDate(todayD())}); try{localStorage.setItem("ptnotes",JSON.stringify(n));}catch(x){} rerender(true); return; }
 const dt = e.target.closest("[data-date]"); if(dt){ const c=cur(); c.date=dt.dataset.date; c.occ=""; save(); rerender(true); return; }
 const oc = e.target.closest("[data-occ]"); if(oc){ const c=cur(); c.occ = c.occ===oc.dataset.occ ? "" : oc.dataset.occ; if(c.occ && OCC_BY_ID[c.occ] && THEMES[OCC_BY_ID[c.occ].theme] && c.theme!==OCC_BY_ID[c.occ].theme){ c.theme=OCC_BY_ID[c.occ].theme; save(); rerender(true); return; } oc.parentElement.querySelectorAll("[data-occ]").forEach(x=>x.classList.toggle("on", x.dataset.occ===c.occ)); save(); refreshPlan(); return; }
 const cd = e.target.closest("[data-calday]"); if(cd){ calSel=cd.dataset.calday; rerender(true); return; }
 const pf = e.target.closest("[data-planfor]"); if(pf){ const c=cur(); c.date=pf.dataset.planfor; c.occ=pf.dataset.planocc||""; if(c.occ && OCC_BY_ID[c.occ] && THEMES[OCC_BY_ID[c.occ].theme]) c.theme=OCC_BY_ID[c.occ].theme; showPlan=true; save(); if(location.hash==="#class") rerender(); else location.hash="#class"; setTimeout(()=>{const o=document.getElementById("planOut"); if(o) o.scrollIntoView({behavior:"smooth",block:"start"});},250); return; }
 const id = e.target.id;
 if(id==="calPrev"||id==="calNext"){ let [y,m]=calYM; m+= id==="calNext"?1:-1; if(m>12){m=1;y++;} if(m<1){m=12;y--;} calYM=[y,m]; rerender(true); return; }
 if(id==="kidAdd"){ cur().kids.push({name:"",traits:[]}); save(); rerender(true); return; }
 if(id==="clsNew"){ ST.classes.push(Object.assign(newClass(),{name:"کلاس "+(ST.classes.length+1)})); ST.active=ST.classes.length-1; showPlan=false; save(); rerender(); return; }
 if(id==="clsDel"){ if(e.target.dataset.arm!=="1"){ e.target.dataset.arm="1"; const o=e.target.textContent; e.target.textContent="⚠️ برای حذف دوباره بزنید"; setTimeout(()=>{ e.target.dataset.arm=""; e.target.textContent=o; },3000); return; } ST.classes.splice(ST.active,1); ST.active=0; showPlan=false; save(); rerender(); return; }
 if(id==="planBtn"){ showPlan=true; refreshPlan(); setTimeout(()=>{const o=document.getElementById("planOut"); if(o) o.scrollIntoView({behavior:"smooth",block:"start"});},60); return; }
 if(id==="planAgain"){ cur().seed=(cur().seed||1)+1; save(); refreshPlan(); const o=document.getElementById("planOut"); if(o) o.scrollIntoView({behavior:"smooth",block:"start"}); return; }
 if(id==="copyParent"){ try{ await navigator.clipboard.writeText(document.getElementById("parentMsg").textContent); e.target.textContent="کپی شد ✓"; }catch(err){ e.target.textContent="کپی نشد"; } return; }
 if(e.target.dataset && e.target.dataset.pdrub){ const [i,n]=e.target.dataset.pdrub.split("_").map(Number); const s=pdState(); s.rub=s.rub||{}; s.rub[s.week]=s.rub[s.week]||{}; s.rub[s.week][i]=n; pdSave(s); e.target.parentNode.querySelectorAll(".chip").forEach(b=>b.classList.toggle("on",b===e.target)); return; }
 if(id==="pdExport"){ const s=pdState(); const L=["🎓 پورتفولیوی رشد حرفه‌ای من",""]; PD_WEEKS.forEach((w,i)=>{ const f=(s.port||{})[i]||{}; const rb=(s.rub||{})[i]; if(!f.pre&&!f.output&&!f.evidence&&!f.post&&!rb) return; L.push(`— هفته‌ی ${i+1}: ${w.t}`); [["pre","قبل"],["output","خروجی"],["evidence","شاهد"],["post","بعد"]].forEach(([k,l])=>{ if(f[k]) L.push(`${l}: ${f[k]}`); }); if(rb) L.push(`چک‌لیست I can: ${Object.values(rb).reduce((a,b)=>a+b,0)} از 24`); L.push(""); }); if(s.journal) L.push("📝 دفتر بازتاب:\n"+s.journal); const txt=L.join("\n"); try{ await navigator.clipboard.writeText(txt); e.target.textContent="کپی شد ✓"; }catch(err){ try{ await navigator.share({text:txt}); }catch(x){ e.target.textContent="کپی نشد"; } } return; }
 if(e.target.dataset && e.target.dataset.hoff!==undefined){ try{ localStorage.setItem("hoff",e.target.dataset.hoff); }catch(x){} rerender(true); return; }
 if(id==="bkExport"){ const o={app:"miz-moalem",v:1,date:new Date().toISOString(),data:{}}; try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k==="aikeys") continue; o.data[k]=localStorage.getItem(k); } }catch(x){} try{ navigator.storage&&navigator.storage.persist&&navigator.storage.persist(); }catch(x){} const txt=JSON.stringify(o); const name=`miz-moalem-backup-${iso(todayD())}.json`; const out=document.getElementById("bkOut"); try{ const f=new File([txt],name,{type:"application/json"}); if(navigator.canShare&&navigator.canShare({files:[f]})){ await navigator.share({files:[f],title:name}); out.innerHTML=`<p class="ok">پشتیبان آماده شد ✓</p>`; return; } }catch(x){ if(x&&x.name==="AbortError") return; } try{ const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([txt],{type:"application/json"})); a.download=name; document.body.appendChild(a); a.click(); a.remove(); out.innerHTML=`<p class="ok">فایل پشتیبان دانلود شد ✓</p>`; }catch(x){ out.innerHTML=`<p>این متن را کپی و جایی ذخیره کنید:</p><textarea style="min-height:100px">${esc(txt)}</textarea>`; } return; }
 if(id==="bkImportBtn"){ document.getElementById("bkFile").click(); return; }
 if(id==="pdPrev"||id==="pdNext"){ const s=pdState(); s.week=Math.max(0,Math.min(11,s.week+(id==="pdNext"?1:-1))); pdSave(s); rerender(); return; }
 if(id==="planCopy"){ try{ await navigator.clipboard.writeText(planText(cur())); e.target.textContent="کپی شد ✓"; }catch(err){ e.target.textContent="کپی نشد"; } return; }
 if(id==="planAI"){ const s=await getSample(); const out=document.getElementById("planAIOut"); if(!s||!out) return; out.style.display="block"; out.textContent="در حال فکر کردن…"; e.target.disabled=true;
  const c=cur(); const prof = `نوع کلاس: ${c.format}، سن: ${c.age}، تعداد: ${c.count}، مدت: ${c.dur} دقیقه، سطح: ${c.level}، فضا: ${c.space}، رویکرد: ${c.approach}، موضوع: ${THEMES[c.theme].fa}، هوش‌ها: ${(c.intel||[]).map(k=>INTEL_SHORT[k]).join("، ")||"همه"}، ویژگی‌های کلاس: ${allTraits(c).map(t=>TRAITS[t].fa).join("، ")||"ندارد"}، بچه‌ها: ${(c.kids||[]).map(k=>`${k.name||"کودک"} (${(k.traits||[]).map(t=>TRAITS[t]?TRAITS[t].fa:t).join("، ")})`).join("؛ ")||"-"}`;
  try{ const r=await s(`You are an expert early-childhood English teacher trainer and child psychologist. Write ONLY in Persian, with English teacher phrases in English. Class profile: ${prof}\nDraft plan:\n${planText(c)}\n\nImprove this into a richer, practical lesson plan for an Iranian preschool classroom, with evidence-based behavioral and psychological guidance for this class and for each named child, exact English phrases, and differentiation. Short headings and bullets, plain text.`,{modelTier:"default",cache:false,onText:({text})=>{out.textContent=text}}); out.textContent=r.text; }
  catch(err){ out.textContent="انجام نشد. کمی بعد دوباره امتحان کنید."; }
  e.target.disabled=false; return; }
});
document.addEventListener("change", e=>{
 if(e.target.id==="bkFile"){ const f=e.target.files&&e.target.files[0]; if(!f) return; const out=document.getElementById("bkOut"); f.text().then(t=>{ const o=JSON.parse(t); if(!o||o.app!=="miz-moalem"||!o.data) throw 0; Object.entries(o.data).forEach(([k,v])=>{ if(k!=="aikeys") localStorage.setItem(k,v); }); out.innerHTML=`<p class="ok">اطلاعات بازگردانده شد ✓ اپ دوباره بارگذاری می‌شود…</p>`; setTimeout(()=>location.reload(),1200); }).catch(()=>{ out.innerHTML=`<p class="warn">این فایل پشتیبانِ همین اپ نیست.</p>`; }); return; }
 if(e.target.id==="mpFile"){ MP.files=[...(e.target.files||[])]; MP.out=false; rerender(true); return; }
 if(e.target.dataset && e.target.dataset.igdone){ let dn={}; try{ dn=JSON.parse(localStorage.getItem("igdone")||"{}"); }catch(x){} dn[e.target.dataset.igdone]=e.target.checked; try{ localStorage.setItem("igdone",JSON.stringify(dn)); }catch(x){} return; }
 if(e.target.id==="igHandle"){ const s=igSettings(); s.handle=e.target.value; igSetSave(s); igRenderImages(); return; }
 if(e.target.dataset && e.target.dataset.adi!==undefined){ const d=adGet(); d[e.target.dataset.adi]=e.target.value; adSet(d); return; }
 if(e.target.id==="clsDate"){ const c=cur(); if(e.target.value){ c.date=e.target.value; c.occ=""; save(); rerender(true); } return; }
 const d=e.target.dataset||{};
 if(d.chk){ let st={}; try{ st=JSON.parse(localStorage.getItem("chk_"+d.chk)||"{}"); }catch(x){} st[d.i]=e.target.checked; try{ localStorage.setItem("chk_"+d.chk,JSON.stringify(st)); }catch(x){} return; }
 if(d.pdday!==undefined){ const s=pdState(); const k=todayKey(); s.days[k]=s.days[k]||{}; s.days[k][d.pdday]=e.target.checked; pdSave(s); return; }
 if(d.pdweek!==undefined){ const s=pdState(); s.done[d.pdweek]=e.target.checked; if(e.target.checked && s.week<11){ s.week++; } pdSave(s); rerender(); return; }
 if(e.target.id==="clsSel"){ ST.active=+e.target.value; showPlan=false; save(); rerender(); }
});
document.addEventListener("input", e=>{
 if(e.target.dataset && e.target.dataset.aik){ const k=AIK(); k[e.target.dataset.aik]=e.target.value.trim(); AIKsave(k); return; }
 if(e.target.id==="mpNote"){ MP.note=e.target.value; return; }
 if(e.target.id==="mpTitle"){ MP.title=e.target.value; return; }
 if(e.target.dataset && e.target.dataset.adi!==undefined){ const d=adGet(); d[e.target.dataset.adi]=e.target.value; adSet(d); return; }
 if(e.target.id==="pdJournal"){ const s=pdState(); s.journal=e.target.value; pdSave(s); return; }
 if(e.target.dataset && e.target.dataset.pdport){ const s=pdState(); s.port=s.port||{}; s.port[s.week]=s.port[s.week]||{}; s.port[s.week][e.target.dataset.pdport]=e.target.value; pdSave(s); return; }
 if(e.target.dataset && e.target.dataset.note!==undefined){ cur().notes=e.target.value; save(); return; }
 if(e.target.id==="clsName"){ cur().name=e.target.value; save(); const o=document.querySelector(`#clsSel option[value="${ST.active}"]`); if(o) o.textContent=e.target.value; }
 if(e.target.dataset && e.target.dataset.kidname!==undefined){ cur().kids[+e.target.dataset.kidname].name=e.target.value; save(); }
});
// AI button visibility (only inside Claude)
new MutationObserver(async()=>{ const b=document.getElementById("planAI"); if(b && b.style.display==="none"){ const s=await getSample(); if(s) b.style.display="inline-block"; } }).observe(document.getElementById("app"),{childList:true,subtree:true});
