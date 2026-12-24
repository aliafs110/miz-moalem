  a.push("صورتتان نزدیک دوربین و پرانرژی باشد. حرکت‌های TPR را بزرگ‌تر از کلاس حضوری انجام دهید.");
  a.push("اسم بچه‌ها را زیاد صدا بزنید و برای جواب‌ها از علامت شست بالا و نشان دادن جلوی دوربین استفاده کنید.");
  if(c.format==="onlineg") a.push("میکروفون‌ها را خودتان مدیریت کنید و فقط کسی که نوبتش است میکروفونش باز باشد. پاسخ گروهی را با «همه نشان بدهید» بگیرید.");
 }
 if(c.format==="private"||c.format==="online1"){
  a.push("در کلاس خصوصی شما هم‌بازی کودکید. یک عروسک نقش «هم‌کلاسی» را بازی کند تا بازی‌های نوبتی ممکن شود.");
  a.push("کودک فرصت حرف زدن خیلی بیشتری دارد. از علایق شخصی‌اش (کارتون، اسباب‌بازی) برای موضوع درس استفاده کنید.");
  a.push("بازی‌ها کوتاه‌تر و تعدادشان بیشتر باشد، چون تنها بازی کردن زودتر خسته‌کننده می‌شود.");
 }
 if(c.format==="semi"){
  a.push("نیمه‌خصوصی بهترین فرصت برای بازی‌های دوتایی و نوبتی است. جفت‌ها را هر جلسه عوض کنید.");
  a.push("به هر بچه یک نقش بدهید (پخش کارت، نگه داشتن عروسک) تا کسی منتظر نماند.");
 }
 if(c.format==="group") a.push("در کلاس حضوری گروهی، نشانه‌ی ثابت سکوت و ایستگاه‌های چرخشی مدیریت کلاس را خیلی راحت‌تر می‌کند.");
 return a;
}

const THEME_EXTRA = {
 animals:{tpr:{cat:"سبیل با انگشت + Meow",dog:"دست‌ها مثل گوش + Woof",cow:"دو انگشت مثل شاخ + Moo",duck:"دست‌ها بال + Quack",sheep:"دست‌ها روی سر مثل پشم + Baa",lion:"پنجه + Roar",elephant:"دست مثل خرطوم",monkey:"خاراندن سر",bird:"بال زدن"},story4:["Are you my mom?","No! I'm a cow. Moo!","Are you my mom?","Yes! I'm your mom! Hug!"],craftMats:["بشقاب کاغذی","کش یا چوب بستنی","مداد شمعی","چشم‌های بشقاب از قبل بریده شود"]},
 colors:{find:w=>`Find something ${w}!`,craftMats:["رنگ انگشتی قابل شستشو","کاغذ سفید بزرگ","پیش‌بند یا لباس کهنه","دستمال مرطوب"]},
 fruits:{tpr:{apple:"گاز زدن",banana:"پوست کندن موز",orange:"دو دست مثل توپ",grapes:"چیدن از خوشه",watermelon:"دست‌ها خیلی باز",strawberry:"انگشت کوچک",pear:"دست‌ها مثل گلابی",bread:"گاز زدن",milk:"نوشیدن"},craftMats:["کاغذ رنگی","چسب ماتیکی","سبد کاغذی آماده"]},
 family:{craftMats:["کاغذ","مداد رنگی","چسب"]},
 body:{find:w=>`Touch your ${w}!`,craftMats:["کاغذ بزرگ (رول)","ماژیک","برچسب کلمه"]},
 numbers:{find:w=>`Show me ${w} fingers!`,craftMats:["کاغذ رنگی دایره‌ای از قبل بریده","چسب","ماژیک"]},
 weather:{find:w=>`Show me ${w}!`,tpr:{sunny:"دست‌ها مثل خورشید باز",rainy:"انگشت‌ها مثل باران",cloudy:"دست‌ها گرد بالای سر",windy:"تاب خوردن",snowy:"دانه‌ی برف با انگشت",hot:"باد زدن صورت",cold:"لرزیدن",umbrella:"چتر گرفتن"},craftMats:["مقوای جدول هوا","تصاویر هوا","چسب"]},
 clothes:{tpr:{shirt:"پوشیدن پیراهن",pants:"پوشیدن شلوار",dress:"چرخیدن",shoes:"بستن بند کفش",hat:"گذاشتن کلاه",socks:"پوشیدن جوراب",coat:"پوشیدن پالتو",skirt:"چرخیدن"},craftMats:["عروسک کاغذی آماده","لباس‌های کاغذی","چسب"]},
 feelings:{find:w=>`Show me ${w}!`,tpr:{happy:"لبخند بزرگ",sad:"اخم و گریه‌ی نمایشی",angry:"دست به کمر",scared:"پوشاندن صورت",tired:"خمیازه",surprised:"دهان باز و دست‌ها بالا",excited:"بالا پریدن"},craftMats:["بشقاب کاغذی","مداد شمعی","چوب بستنی"]},
 transport:{tpr:{car:"گرفتن فرمان + Beep beep",bus:"فرمان بزرگ",train:"چرخاندن دست‌ها + Choo choo",plane:"دست‌ها باز مثل بال",boat:"پارو زدن",bike:"رکاب زدن با دست",truck:"فرمان سنگین",helicopter:"چرخاندن انگشت بالای سر"},craftMats:["جعبه‌ی کوچک","درِ بطری","چسب","ماژیک"]},
 shapes:{find:w=>`Find a ${w}!`,craftMats:["شکل‌های کاغذی از قبل بریده","چسب","کاغذ"]},
 toys:{craftMats:["کاغذ رنگی","چوب بستنی","نخ","چسب"]}
};
const GAME_EXTRA = {
 swat:{say:["Swat the…!","Good job!"]},
 missing:{say:["Close your eyes!","Open your eyes! What's missing?"],solo:["۴ کارت را جلوی دوربین یا کودک بچینید.","Close your eyes! یکی را بردارید.","Open! What's missing? کودک حدس می‌زند.","جایتان را عوض کنید: کودک کارت برمی‌دارد و شما حدس بزنید."]},
 runtouch:{say:["Tiptoe to the…!","Hop to the…!"],solo:["کارت‌ها را دور اتاق بچسبانید.","Hop to the…! کودک می‌رود و اسمش را می‌گوید.","شما و عروسک هم مسابقه بدهید و عمداً اشتباه کنید."]},
 potato:{say:["Pass the ball!","Stop! What's this?"]},
 bag:{say:["What's in the bag?","Touch it… What is it?"],solo:["آنلاین: کودک یک اسباب‌بازی را در خانه پشت سرش قایم می‌کند.","شما سؤال می‌پرسید: Is it big? Is it red?","حدس می‌زنید و کودک می‌گوید Yes / No.","بعد نوبت شماست که چیزی قایم کنید."]},
 bingo:{say:["Do you have a…?","Bingo, everybody!"]},
 simon:{say:["Simon says touch your…!","Oops! Again!"]},
 memory:{say:["Turn over two cards.","Is it a match?"]},
 chairs:{say:["Walk, walk… Stop! Sit down!","What's on your chair?"]},
 puppet:{say:["Is this a banana?","No! It's an apple!"]},
 hunt:{say:["Find the…!","I found the…!"]},
 freeze:{say:["Dance… Freeze!","What's this?"]},
 mime:{say:["Is it a…?","Yes! / No, try again!"],solo:["معلم ادا درمی‌آورد و کودک حدس می‌زند: Is it a…?","کودک از ۳ کارتی که نشان می‌دهید یکی را انتخاب و ادا می‌کند.","عروسک هم نوبت می‌گیرد."]},
 ball:{say:["Catch! What's this?","It's a…!"]},
 homehunt:{say:["Bring me something…!","Show me! What is it?"]}
};
GAMES.forEach(g=>{ const x=GAME_EXTRA[g.k]; if(x) Object.assign(g,x); });
(function(){ const b=GAMES.find(g=>g.k==="bingo"); if(b){ b.steps=["به هر بچه یک کارت بینگوی ۳ در ۳ تصویری بدهید.","شما اسم یک لغت را می‌گویید و همه روی تصویرش مهره می‌گذارند.","بازی تا وقتی ادامه دارد که کارت همه پر شود. آخرش همه با هم می‌گویند Bingo!","نقش «معلم» که لغت‌ها را می‌گوید به نوبت می‌چرخد، نه به برنده."]; }
 const r=GAMES.find(g=>g.k==="runtouch"); if(r){ r.steps[1]="بگویید: Tiptoe to the…! / Hop to the…! (نه دویدن؛ گروه‌های ۴ نفره به نوبت)"; } })();
const GARDNER_SKIP_SMALL = ["کتاب کلاسی مشترک","جمله‌های پیچ‌درپیچ ساده","کیسه‌ی قصه","مصاحبه با دوست","بشنو و بکش","رنگ‌آمیزی با کلمه"];
const GARDNER_SKIP_ALL = ["حلقه‌ی صبحگاهی"];
function gameOK(g,c){ if(isSolo(c) && MULTI.includes(g.k)) return false; const code = isOnline(c)?"o":(c.format==="private"?"p":(c.format==="semi"?"s":"g")); const ageN=c.age==="mix"?3:+c.age; if(ageN<=3 && ["chairs","potato","ball","bingo","swat"].includes(g.k)) return false; return g.f.includes(code) && ageN>=g.age-(ageN>=5?1:0); }

function buildPlan(c){
 syncSize(c);
 const r = rng((c.seed||1)*7919 + c.theme.length*31 + (+c.dur) + c.format.length*13 + String(c.age).length*7);
 const pick = a => a[Math.floor(r()*a.length)];
 const T = THEMES[c.theme] || THEMES.animals, TM = THEME_META[c.theme] || THEME_META.animals, TX = THEME_EXTRA[c.theme]||{};
 const tr = allTraits(c), on = isOnline(c), solo = isSolo(c);
 const ageN = c.age==="mix"?4:+c.age, D=+c.dur;
 const band = (c.age==="mix"||ageN<=4) ? "small" : (ageN===5?"mid":"big");
 const K = solo?"کودک":"بچه‌ها", Kone = solo?"کودک":"هر بچه";
 const cap = c.level==="zero"?5:(c.level==="beg"?7:T.vocab.length);
 const nW = Math.min(cap, ageN<=3?4:(ageN===4?5:(ageN===5?6:7)), (D<=30||on)?5:9);
 const words = T.vocab.slice(0, nW);
 const findP = w => (TX.find?TX.find(w):`Find the ${w}!`);
 const ap = c.approach;
 const pool = GAMES.filter(g=>gameOK(g,c));
 let g1 = c.format==="online1" ? (GAMES.find(g=>g.k==="homehunt")) : pick(pool);
 if(!g1) g1=pick(pool)||GAMES[0];
 const g2 = pick(pool.filter(g=>g.k!==g1.k)) || g1;
 const intelPool = (c.intel&&c.intel.length? c.intel : GARDNER.map(g=>g.k));
 const gk = pick(intelPool); const gI = GARDNER.find(g=>g.k===gk) || GARDNER[0];
 const actPool = gI.acts.filter(a=>!GARDNER_SKIP_ALL.includes(a.t) && !(band==="small" && GARDNER_SKIP_SMALL.includes(a.t)));
 const gAct = pick(actPool.length?actPool:gI.acts);
 const midSong = T.songs[0];
 const moveSong = band==="big" ? pick(["freeze","sevensteps","days"].filter(s=>s!==midSong)) : pick(["freeze","walking","ifhappy","headshoulders"].filter(s=>s!==midSong));
 const helloSong = band==="big" ? "hello" : "hello";
 const vids = [
  {t:`ویدیوی آموزش لغت: ${TM.en}`, u:yt(`${TM.en} vocabulary for kids`), q:`${TM.en} vocabulary for kids`},
  {t:`ویدیوی آهنگ: ${SONGS[midSong].t}`, u:yt(SONGS[midSong].q), q:SONGS[midSong].q},
  {t:`قصه‌خوانی: ${TM.book}`, u:yt(`${TM.book} read aloud`), q:`${TM.book} read aloud`}
 ];
 let ph;
 if(band==="small") ph=[["arrive",2],["hello",3],["vocab",4],["move",3],["game1",5],["story",4],["song",3],["create",5],["review",2],["bye",2]];
 else ph=[["arrive",2],["hello",3],["warm",2],["video",3],["vocab",6],...(band==="big"?[["phonics",4]]:[]),["song",3],["game1",8],["story",6],["move",3],["game2",7],["create",10],["clean",2],["review",3],["bye",2]];
 if(band==="small" && D>=60) ph.splice(6,0,["game2",5],["move2",3]);
 if(band!=="small"){ if(D<60) ph=ph.filter(p=>p[0]!=="game2"); if(D<=30) ph=ph.filter(p=>!["warm","create","clean","phonics"].includes(p[0])); }
 else if(D<=30) ph=ph.filter(p=>!["create"].includes(p[0]));
 if(on) ph=ph.filter(p=>!["clean","video"].includes(p[0]));
 if(tr.includes("adhd") && ph.some(p=>p[0]==="song") && ph.some(p=>p[0]==="move")) ph=ph.filter(p=>p[0]!=="move");
 const W = ph.reduce((s,p)=>s+p[1],0);
 let mins = ph.map(([k,w])=>[k,Math.max(1,Math.floor(w*D/W)),w*D/W-Math.floor(w*D/W)]);
 let diff = D - mins.reduce((s,x)=>s+x[1],0); const gi=mins.findIndex(m=>m[0]==="game1");
 [...mins].sort((a,b)=>b[2]-a[2]).forEach(m=>{ if(diff>0){ m[1]++; diff--; } }); mins[gi][1]+=diff; mins=mins.map(m=>[m[0],m[1]]);
 if(band==="small"){ mins.forEach(m=>{ if(["vocab","story"].includes(m[0]) && m[1]>5){ mins[gi][1]+=m[1]-5; m[1]=5; } }); }
 const P = [];
 const add = (k,o)=>{ const m=mins.find(x=>x[0]===k); if(!m) return; P.push(Object.assign({k,min:m[1],adapt:[]},o)); };
 const has = k=>mins.some(m=>m[0]===k);
 add("arrive",{ic:"🚪",t:on?"ورود و چک صدا و تصویر":"ورود و خوشامد",mi:"میان‌فردی",
  what: on ? `۵ دقیقه زودتر وارد کلاس شوید. با ${solo?"کودک":"هر بچه‌ای که وارد می‌شود"} سلام کنید و صدا و تصویر را چک کنید. یک تصویر رنگی مربوط به درس جلوی دوربین داشته باشید تا کنجکاو شود.` : `جلوی در با هر بچه با اسم سلام کنید. هر بچه استیکر اسمش را می‌چسباند یا عکسش را روی تابلوی «امروز آمدم» می‌گذارد.${tr.includes("separation")?" برای بچه‌ای که از والدینش جدا نمی‌شود، این کار ورود ثابت خیلی کمک می‌کند.":""}`,
  say: on?["Hello! Can you see me?","Can you hear me? Thumbs up!"]:["Good morning!","Give me a high five!"]});
 add("hello",{ic:"🎵",t:band==="big"?"🎵 موسیقی شروع: سلام و چانت":"🎵 موسیقی شروع: آهنگ سلام",mi:"موسیقیایی",what:band==="big"?"آهنگ یا چانت سلام کوتاه، بعد یک دور «How are you? – I'm…» سریع. برای ۷ ساله‌ها آهنگ‌های خیلی کودکانه را کوتاه کنید.":"آهنگ سلام همیشگی را با حرکت بخوانید. همیشه همان آهنگ را بخوانید تا بدانند «وقت انگلیسی» شروع شده.",songs:[helloSong],say:[solo?"Hello, [اسم کودک]!":"Hello, everyone!"]});
 add("warm",{ic:"☀️",t:"مرور جلسه‌ی قبل و معرفی موضوع",mi:"کلامی",what:`۳ کارت از جلسه‌ی قبل را سریع مرور کنید. بعد کیسه‌ی رازآلود را نشان دهید و بگویید امروز درباره‌ی «${T.fa}» است.`,say:["Do you remember…?","What's in the bag?"]});
 add("video",{ic:"🎬",t:"ویدیوی کوتاه",mi:"دیداری، شنیداری",what:`یک ویدیوی حداکثر ۲ دقیقه‌ای آموزش لغت «${T.fa}» پخش کنید (از قبل دانلود شده). قبل از پخش یک مأموریت بدهید: ${findP(words[0]).replace("Find","Look for")} وسط ویدیو مکث کنید و بپرسید: What's this?`,videos:[vids[0]],say:["Look and listen!","Stop! What's this?"]});
 let vt,vw;
 const tprList = TX.tpr ? words.filter(w=>TX.tpr[w]).map(w=>`${w}: ${TX.tpr[w]}`) : [];
 if(ap==="montessori"){vt="درس سه‌مرحله‌ای مونته‌سوری";vw=`با شیء واقعی: ۱) This is a ${words[0]}. ۲) Show me the ${words[0]}. ۳) What is this? هر بار ۳ کلمه.`;}
 else if(ap==="reggio"){vt="میز کشف";vw=`وسایل «${T.fa}» را روی میز بچینید تا ${K} کشف کنند. شما کنارشان کلمه‌ها را بگویید و سؤال باز بپرسید: What do you notice?`;}
 else {vt=band==="small"?"معرفی لغت ایستاده با حرکت (TPR)":"معرفی لغت با فلش‌کارت و TPR";vw=`${band==="small"?"همه ایستاده باشند. ":""}هر کلمه: ۱) کارت را نشان دهید و با هیجان بگویید، ۲) حرکتش را انجام دهید${tprList.length?" (حرکت‌های پیشنهادی پایین)":""}، ۳) ${K} حرکت را انجام دهند و تکرار کنند، ۴) کلمه را با صدای بلند، آهسته و ریز تکرار کنید.`;}
 add("vocab",{ic:"🃏",t:vt,mi:"بدنی، دیداری",what:vw+(on?" آنلاین: کارت را نزدیک دوربین بگیرید.":"")+(tprList.length?`\nحرکت‌ها: ${tprList.join(" | ")}`:""),words,say:T.say.slice(0,3)});
 add("phonics",{ic:"🔤",t:"بازی صداها (فونیکس)",mi:"کلامی، منطقی",what:`I spy با صدای اول: «I spy something beginning with /${words[0][0]}/!» بعد ۲ یا ۳ کارت کلمه را نشان دهید و صدای اولشان را با هم بگویید. خواندن و نوشتن اختیاری است و تمرکز روی شنیدن صداست.`,say:[`I spy something beginning with /${words[0][0]}/!`,`/${words[0][0]}/ /${words[0][0]}/ ${words[0]}!`]});
 add("song",{ic:"🎵",t:`🎵 موسیقی وسط: ${SONGS[midSong].t}`,mi:"موسیقیایی، بدنی",what:`آهنگ موضوع درس را با حرکت پخش کنید. بار اول فقط گوش و حرکت، بار دوم با هم بخوانید.${tr.includes("adhd")?" (با حرکت زیاد، به‌جای استراحت حرکتی جداگانه)":""} ${midSong==="oldmac"?"نسخه‌ای انتخاب کنید که حیوان‌هایش با لغت‌های امروز جور باشد.":""}`,songs:[midSong]});
 const steps = g => (solo && g.solo) ? g.solo : g.steps;
 const gHTML = g=>({what:`<ol style="margin:4px 0;padding-right:18px">${steps(g).map(s=>`<li>${esc(s)}</li>`).join("")}</ol><p style="font-size:14px">💡 ${esc(g.vary)}</p>`,raw:steps(g).join(" ")+" — "+g.vary,mats:g.mats});
 const G1 = gHTML(g1);
 add("game1",{ic:"🎲",t:`بازی اصلی: ${g1.t}`,mi:g1.mi,html:G1.what,what:G1.raw,mats:g1.mats,say:[findP(words[1]||words[0]),...(g1.say||["Well done!"])]});
 const storyLines = TX.story4 ? ` جمله‌های قصه: ${TX.story4.join(" / ")}` : "";
 add("story",{ic:"📖",t:"قصه",mi:"کلامی",what:`کتاب پیشنهادی: «${TM.book}» (${TM.bookFa}). اگر کتاب را ندارید، این قصه را با عروسک بگویید: ${T.story}${storyLines} ${band!=="small"?"بعد از قصه ۳ یا ۴ تصویر را به ترتیب بچینند: First… then… finally…":"جمله‌ی تکراری قصه را با شما بگویند."}`,videos:[vids[2]],say:["Once upon a time…","What happens next?","Can you say it with me?"]});
 const moveObj={ic:"🤸",t:`استراحت حرکتی: ${SONGS[moveSong].t}`,mi:"بدنی",what:`${K} بلند شوند و با آهنگ حرکت کنند تا انرژی تخلیه شود و تمرکز برگردد.${on?" جلوی دوربین، در جای خودشان.":" هر بچه جای خودش (روی یک دایره یا برچسب) حرکت کند."}`,songs:[moveSong]};
 add("move",moveObj); add("move2",Object.assign({},moveObj,{t:"حرکت دوم: Simon says",songs:[],what:"Simon says با کلمه‌های امروز. هیچ‌کس حذف نمی‌شود.",say:["Simon says…!"]}));
 if(has("game2")){ const useMI = r()<0.5; if(useMI){ add("game2",{ic:"🎲",t:`بازی دوم: ${gAct.t} (${gI.fa})`,mi:gI.fa.replace("هوش ",""),what:`${gAct.d} با لغت‌های امروز: ${words.slice(0,4).join(", ")}.`,say:[gAct.en]}); } else { const G2=gHTML(g2); add("game2",{ic:"🎲",t:`بازی دوم: ${g2.t}`,mi:g2.mi,html:G2.what,what:G2.raw,mats:g2.mats,say:g2.say||["Ready, steady, go!"]}); } }
 if(has("create")){
  let ct,cw,cm=(TX.craftMats||["کاغذ رنگی","مداد شمعی","چسب ماتیکی"]).slice();
  if(ageN<=3) cm=cm.filter(x=>!x.includes("قیچی")).concat(["همه‌ی برش‌ها را از قبل خودتان انجام دهید"]); else if(!cm.some(x=>x.includes("قیچی"))&&band==="big") cm.push("قیچی کودک");
  if(on){ ct="ساخت در خانه و نمایش"; cw=`${T.craft} وسایل را از قبل به والدین اطلاع بدهید. آخر کار کودک کارش را جلوی دوربین نشان می‌دهد: This is my…!`; }
  else if(band==="small"){ ct="فعالیت دستی ساده"; cw=(tr.includes("sensory")||tr.includes("autism"))?T.sensory+" با نظارت دائم و اشیای بزرگ‌تر از ۴ سانت.":`${T.craft} نسخه‌ی خیلی ساده: همه‌ی برش‌ها آماده باشد و ${K} فقط رنگ کنند یا بچسبانند.`; }
  else if(ap==="highscope"){ ct="برنامه‌ریزی، انجام، مرور"; cw=`ایستگاه هنر (${T.craft}) و ایستگاه کشف (${T.science}). می‌گویند I want to…، کار می‌کنند و آخر می‌گویند I made…`; }
  else if(ap==="clil"){ ct="علوم به انگلیسی"; cw=T.science+" اول پیش‌بینی کنند (I think…) و بعد ببینند."; }
  else if(tr.includes("sensory")||tr.includes("autism")){ ct="فعالیت حسی"; cw=T.sensory+" با نظارت دائم؛ کسی که به لمس حساس است با قاشق یا دستکش کار کند."; }
  else { ct="کاردستی"; cw=T.craft+" هنگام کار، کلمه‌ها را در گفتگو تکرار کنید: What color is your…?"; }
  add("create",{ic:"🎨",t:ct,mi:"دیداری، درون‌فردی",what:cw,mats:cm,say:["What are you making?","Beautiful!","Show me!"]});
 }
 add("clean",{ic:"🧹",t:"آهنگ جمع کردن",mi:"موسیقیایی، میان‌فردی",what:"با آهنگ جمع کردن، همه با هم وسایل را سر جایشان می‌گذارند.",songs:["cleanup"],say:["Clean up, everybody!"]});
 const pointOnly = band==="small" || c.level==="zero";
 add("review",{ic:"⭐",t:"مرور کوتاه",mi:"درون‌فردی",what:`کارت‌ها را یکی‌یکی نشان دهید. ${pointOnly?`${K} به کارت درست اشاره کنند یا نشان بدهند (لازم نیست بگویند).`:`${solo?"کودک":"همه با هم"} بگویند، بعد ${solo?"کودک کلمه‌ی مورد علاقه‌اش را می‌گوید":"هر کس دوست داشت یک کلمه بگوید"}.`} ${on?"به‌جای برچسب، یک ستاره جلوی دوربین نشان دهید یا روی صفحه بکشید.":"برچسب «I can…» بدهید."} (یادداشت کنید چه کسی کدام کلمه‌ها را می‌فهمد.)`,say:pointOnly?["Show me the…!","Point to the…!","Great job!"]:["What did we learn today?","I can say…!","Great job!"]});
 add("bye",{ic:"🎵",t:"🎵 موسیقی پایان: آهنگ خداحافظی",mi:"موسیقیایی",what:`آهنگ خداحافظی ثابت. بعد با ${solo?"کودک":"هر بچه"} با اسم خداحافظی کنید.`,songs:["goodbye"],say:["Goodbye! See you next time!"]});
 P.sort((a,b)=>ph.findIndex(x=>x[0]===a.k)-ph.findIndex(x=>x[0]===b.k));
 if(c.space==="yard" && !on){ const g=P.find(p=>p.k==="game1"); g.what+=" اگر هوا خوب است، بازی را در حیاط انجام دهید."; if(g.html) g.html+=`<p style="font-size:14px">🌳 اگر هوا خوب است، در حیاط اجرا کنید.</p>`; }
 const PK = {arrive:"hello",warm:"hello",video:"video",song:"move",move2:"move",game1:"game",game2:"game",clean:"create",bye:"review",phonics:"vocab"};
 P.forEach(p=>{ tr.forEach(t=>{ const m=PHASE_ADAPT[t]; if(!m) return; const a=m[p.k]||m[PK[p.k]]; if(a && !p.adapt.includes(`${TRAITS[t].ic} ${a}`)) p.adapt.push(`${TRAITS[t].ic} ${a}`); }); });
 const usedMats = P.flatMap(p=>(p.k==="create")?[]:(p.mats||[])).filter(m=>m!=="هیچ"&&!m.includes("فلش‌کارت")&&!m.includes("آهنگ")&&!m.includes("بینگو")&&!m.includes("جفت")&&!m.includes("چاپ"));
 const M = {
  print:[`فلش‌کارت لغت‌ها (${words.join(", ")})`, ...(P.some(p=>p.mats&&p.mats.includes("کارت بینگو (چاپی)"))?["کارت بینگو برای هر بچه"]:[]), ...(P.some(p=>p.mats&&p.mats.some(m=>m.includes("جفت")))?["دو نسخه از کارت‌ها برای بازی حافظه"]:[]), ...(band!=="small"&&has("story")?["۳ یا ۴ کارت تصویری ترتیب قصه"]:[]), ...(on?[]:["برچسب «I can…» یا مهر تشویقی"]), ...(tr.some(t=>["adhd","autism","impulse"].includes(t))?["برنامه‌ی تصویری جلسه (کارت مراحل کلاس)"]:[]), ...(on?[]:["استیکر اسم یا تابلوی «امروز آمدم»"])],
  real:uniq([...usedMats, "عروسک دستی (برای قصه)", ...(has("warm")?["کیسه‌ی پارچه‌ای"]:[]), ...(TM.book?[`کتاب «${TM.book}» (اختیاری)`]:[])]),
  art: has("create") ? uniq(P.find(p=>p.k==="create").mats||[]) : [],
  av:[ on?"لپ‌تاپ یا تبلت با اینترنت پایدار، هدست و دوربین":"اسپیکر و گوشی یا لپ‌تاپ", "آهنگ‌ها و ویدیوها از قبل دانلود شده باشند", ...(on?[]:has("video")?["تلویزیون یا لپ‌تاپ برای ویدیو"]:[])],
  online: on ? ["لینک کلاس (مثلاً Skyroom یا Google Meet) از قبل برای والدین فرستاده شود", "کارت‌ها چاپ‌شده و آماده برای نشان دادن جلوی دوربین", "فهرست وسایل خانگی برای والدین: کاغذ، مداد رنگی و یک اسباب‌بازی"] : [],
  reward: on ? ["ستاره یا استیکر مجازی روی صفحه","تشویق کلامی: Super! Well done! Great listening!"] : ["استیکر یا مهر","تشویق کلامی: Super! Well done! Great listening!"],
  calm: tr.some(t=>["autism","sensory","adhd","anxiety","impulse"].includes(t)) && !on ? ["گوشه‌ی آرام (کوسن و کتاب)","تایمر دیداری","توپ فشاری"] : []
 };
 const songs = uniq(P.flatMap(p=>p.songs||[]));
 const videos = uniq([...P.flatMap(p=>p.videos||[]).map(v=>JSON.stringify(v)), JSON.stringify(vids[1])]).map(s=>JSON.parse(s));
 const prep = [
  "طرح درس را یک بار بخوانید و جمله‌های انگلیسی را با صدای بلند تمرین کنید",
  "آهنگ‌ها و ویدیوها را دانلود و یک بار امتحان کنید",
  "فلش‌کارت‌ها را چاپ کنید (اگر ممکن است لمینیت کنید)",
  `وسایل بازی «${g1.t}» را آماده کنید`,
  ...(has("create")?["وسایل کاردستی را به تعداد بچه‌ها آماده کنید، برش‌ها را از قبل انجام دهید و یک نمونه‌ی آماده بسازید"]:[]),
  ...(on?["۱۰ دقیقه قبل از کلاس لینک، صدا و تصویر را تست کنید","فهرست وسایل خانگی را برای والدین بفرستید"]:["چیدمان کلاس: فضای خالی برای حرکت، کارت‌ها روی دیوار"]),
  ...(tr.length?["تطبیق‌های بچه‌های خاص را مرور کنید"]:[])
 ];
 const parent = `سلام، وقت بخیر 🌷\nامروز در کلاس انگلیسی درباره‌ی «${T.fa}» یاد گرفتیم.\nکلمه‌های امروز: ${words.join("، ")}\nجمله‌ی امروز: ${T.say[0]}\n⭐ [اسم کودک] امروز …\n\n🎵 آهنگ تمرین در خانه: ${SONGS[midSong].t}\n(فایل آهنگ و تلفظ کلمه‌ها را جداگانه می‌فرستم.)\nلینک آپارات: ${aparat(SONGS[midSong].q)}\n\n🏠 بازی پیشنهادی در خانه: چند وسیله‌ی مربوط به «${T.fa}» را نشان دهید و بپرسید What's this? یا «Bring me…!» بازی کنید. فقط ۵ دقیقه و با شادی، بدون اجبار.\n${on?`\n📦 برای جلسه‌ی بعد لطفاً آماده کنید: کاغذ، مداد رنگی و یک اسباب‌بازی.\n`:""}\nممنون از همراهی‌تان 🙏`;
 return applyOccasion(c,{P, M, songs, videos, prep, parent, T, TM, words, g1});
}

function linkA(t,u){ return `<a class="src" href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`; }
function checklist(id, items){ let st={}; try{ st=JSON.parse(localStorage.getItem("chk_"+id)||"{}"); }catch(e){}
 return items.map((x,i)=>`<label style="display:flex;gap:8px;align-items:flex-start;font-weight:400;margin:6px 0"><input type="checkbox" data-chk="${id}" data-i="${i}" ${st[i]?"checked":""} style="margin-top:7px"> <span>${x}</span></label>`).join(""); }

function planHTML(c){
 syncSize(c);
 const A = analysis(c), R = buildPlan(c), tr = allTraits(c);
 const F = formatAdvice(c);
 const kids = (c.kids||[]).filter(k=>k.name||(k.traits||[]).length);
 const fmtName = (FORMAT_OPTS.find(f=>f[0]===c.format)||["",""])[1];
 const cid = `${ST.active}_${c.seed}_${c.theme}`;
 let t=0;
 const cat = (ic,title,arr)=> arr.length?`<h4>${ic} ${title}</h4>${checklist(cid+"_"+title.length+ic.codePointAt(0), arr.map(esc))}`:"";
 return `
 <div class="card" style="margin-top:16px;background:linear-gradient(135deg,#fff1e8,#eef4ff)"><h3 style="margin-top:0">${R.T.ic} طرح درس: ${esc(R.T.fa)}</h3>
 <div class="facts" style="grid-template-columns:repeat(3,1fr)"><div class="fact"><b>نوع کلاس</b>${fmtName}</div><div class="fact"><b>تعداد</b>${esc((COUNT_OPTS.find(x=>x[0]===c.count)||["",c.count])[1])}</div><div class="fact"><b>سن</b>${c.age==="mix"?"مختلط":faN(c.age)+" سال"}</div><div class="fact"><b>مدت</b>${faN(c.dur)} دقیقه</div><div class="fact"><b>تاریخ</b>${esc(faDate(fromIso(c.date)))}</div></div>
 <p style="margin:6px 0 0">لغت‌ها: ${en(R.words.join(" · "))}</p><p style="margin:0">جمله‌ها: ${en(R.T.say.slice(0,3).join(" · "))}</p>
 <p style="font-size:14px;margin:6px 0 0">🎯 هدف جلسه: بچه‌ها در پایان کلاس ${c.level==="zero"?"لغت‌های امروز را بفهمند و با حرکت یا اشاره نشان دهند":"لغت‌های امروز را بفهمند و بگویند و جمله‌ی اصلی را در بازی به کار ببرند"}.</p></div>

 ${R.occ?`<div class="ok" style="margin:12px 0"><b>${R.occ.ic} این جلسه به مناسبت «${esc(R.occ.fa)}» است.</b> فعالیت ویژه‌ی مناسبت در طرح درس آمده (🎉).${R.occ.note?`<br>⚠️ ${esc(R.occ.note)}`:""}</div>`:""}
 <div class="card tint" style="--c:#e86a4f"><h3 style="margin-top:0">📋 اجرای کلاس، دقیقه‌به‌دقیقه</h3>
 ${R.P.map(p=>{const s=t; t+=p.min; return `<div class="act"><div class="t">${p.ic} دقیقه‌ی ${faN(s)} تا ${faN(t)} · ${esc(p.t)} <span class="pill">${esc(p.mi)}</span></div>${p.html?p.html:`<p>${esc(p.what)}</p>`}${p.words?`<div class="phr en">${esc(p.words.join(", "))}</div>`:""}${(p.say||[]).map(x=>`<div class="phr en">${esc(x)}</div>`).join(" ")}${(p.songs||[]).length?`<p>${p.songs.map(songLink).join(" · ")}</p>`:""}${(p.videos||[]).length?`<p>${p.videos.map(v=>linkA("🎬 "+v.t,v.u)).join(" · ")}</p>`:""}${p.mats&&p.mats.length&&p.mats[0]!=="هیچ"?`<p style="font-size:13px;color:var(--muted)">🧰 ${esc(p.mats.join("، "))}</p>`:""}${p.adapt.length?`<p style="font-size:14px;color:#2f7a4a">🔧 تطبیق: ${esc(p.adapt.join(" | "))}</p>`:""}</div>`}).join("")}</div>

 <div class="card tint" style="--c:#7a6ff0"><h3 style="margin-top:0">✅ قبل از کلاس آماده کنید</h3>${checklist(cid+"_prep", R.prep.map(esc))}</div>

 <div class="card tint" style="--c:#f0a020"><h3 style="margin-top:0">🗂️ وسایل لازم (دسته‌بندی‌شده)</h3>
 ${cat("🖨️","چاپی",R.M.print)}${cat("🧸","وسایل واقعی و اسباب‌بازی",R.M.real)}${cat("🎨","وسایل هنری",R.M.art)}${cat("🔊","صوتی و تصویری",R.M.av)}${cat("💻","مخصوص کلاس آنلاین",R.M.online)}${cat("🏆","تشویقی",R.M.reward)}${cat("🧘","آرام‌سازی",R.M.calm)}
 <h4>🔗 منابع آماده</h4><div class="act">${linkA("🖨️ "+LINKS.mesFlash[0],LINKS.mesFlash[1])}</div>${isOnline(c)?`<div class="act">${linkA("💻 "+LINKS.mesOnline[0],LINKS.mesOnline[1])}</div><div class="act">${linkA("🎮 "+LINKS.wordwall[0],LINKS.wordwall[1])}</div>`:""}<div class="act">${linkA("🔎 جستجوی فلش‌کارت چاپی «"+R.TM.en+"»",gsearch(R.TM.en+" flashcards printable free"))}</div><div class="act">${linkA("🔎 جستجوی برگه‌ی رنگ‌آمیزی «"+R.TM.en+"»",gsearch(R.TM.en+" coloring pages for kids free"))}</div></div>

 <div class="card tint" style="--c:#3d8bfd"><h3 style="margin-top:0">🎵🎬 آهنگ‌ها و ویدیوهای این جلسه</h3>
 ${R.songs.map(k=>`<div class="act">${songLink(k)} <span style="font-size:13px;color:var(--muted)">${esc(SONGS[k].use)}</span></div>`).join("")}
 ${R.videos.map(v=>`<div class="act">${linkA("🎬 "+v.t,v.u)}</div>`).join("")}
 <p style="font-size:13px;color:var(--muted);margin:6px 0 0">لینک‌ها جستجوی یوتیوب را باز می‌کنند. یک نسخه‌ی کوتاه و باکیفیت انتخاب کنید و از قبل ذخیره کنید. یوتیوب در ایران فیلتر است؛ اگر فیلترشکن ندارید، همان اسم را در آپارات جستجو کنید.</p></div>

 <details class="card" style="padding:12px 14px"><summary style="font-weight:700;cursor:pointer">🔬 تحلیل کلاس، مدیریت رفتار، نکات روانشناختی و راهکار هر کودک (برای مطالعه قبل از کلاس)</summary>
 ${F.length?`<div class="card tint" style="--c:#2fb380"><h3 style="margin-top:0">${isOnline(c)?"💻":"🏫"} نکته‌های مخصوص این نوع کلاس</h3><ul class="clean do">${li(F)}</ul></div>`:""}
 <div class="card tint" style="--c:#3d8bfd"><h3 style="margin-top:0">🔬 تحلیل علمی کلاس</h3><ul class="clean">${A.sci.map(x=>`<li>${x}</li>`).join("")}</ul></div>
 <div class="card tint" style="--c:#e86a4f"><h3 style="margin-top:0">🧭 راهکارهای برخوردی و مدیریت کلاس</h3><ul class="clean do">${A.behave.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
 <div class="card tint" style="--c:#d65db1"><h3 style="margin-top:0">💛 نکات روانشناختی</h3><ul class="clean">${A.psych.map(x=>`<li>${x}</li>`).join("")}</ul></div>
 ${kids.length?`<div class="card tint" style="--c:#2fb380"><h3 style="margin-top:0">👧 راهکار برای هر کودک</h3>${kids.map(k=>{const ts=(k.traits||[]).filter(x=>TRAITS[x]);return `<div class="act"><div class="t">${esc(k.name||"کودک")} ${ts.map(x=>`<span class="pill">${TRAITS[x].ic} ${esc(TRAITS[x].fa)}</span>`).join("")}</div>${ts.length?`<ul class="clean do">${uniq(ts.flatMap(x=>[...(TRAITS[x].adapt||[]),...(TRAITS[x].behave||[]).slice(0,2)])).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:`<p>ویژگی‌ای انتخاب نشده.</p>`}</div>`}).join("")}</div>`:""}

 ${(()=>{ const g=ptForTraits(tr); return g.length?`<div class="card tint" style="--c:#7a6ff0"><h3 style="margin-top:0">🧸 بازی‌های درمانی پیشنهادی برای بچه‌های این کلاس</h3>${g.map(x=>`<div class="act"><div class="t">${esc(x.t)} <span class="pill">${esc(x.time)}</span></div><p style="font-size:14px">${esc(x.steps[0])}</p></div>`).join("")}<a class="src" href="#play">جزئیات کامل در بخش بازی‌درمانی ←</a></div>`:""; })()}
 </details>
 <div class="card tint" style="--c:#ffb020"><h3 style="margin-top:0">📩 پیام آماده برای والدین (بعد از کلاس)</h3><div class="out" id="parentMsg">${esc(R.parent)}</div><button class="ghost" id="copyParent">📋 کپی پیام</button></div>
 <div class="card"><h3 style="margin-top:0">📝 یادداشت بعد از کلاس</h3><p style="font-size:14px;color:var(--muted);margin:0">چه چیزی خوب پیش رفت؟ کدام بچه به توجه بیشتری نیاز داشت؟ جلسه‌ی بعد چه چیزی را تغییر می‌دهم؟</p><textarea data-note="${ST.active}" placeholder="یادداشت شما روی همین گوشی ذخیره می‌شود…">${esc((cur().notes||""))}</textarea></div>

 <div class="ok" style="font-size:13px">این طرح درس و تحلیل از محتوای علمی همین اپ ساخته شده و جای ارزیابی متخصص را نمی‌گیرد.</div>
 <button class="go" id="planAgain">🔄 پیشنهاد دیگر</button> <button class="ghost" id="planCopy">📋 کپی کل طرح درس</button> <button class="ghost" id="aiPlanBtn">✨ نسخه‌ی خلاقانه با هوش مصنوعی</button>
 <div class="out" id="planAIOut" style="display:none"></div>`;
}

function planText(c){
 syncSize(c);
 const R=buildPlan(c), A=analysis(c); let t=0;
 const strip=h=>h.replace(/<[^>]+>/g,"");
 const L=(title,arr)=>arr.length?`\n${title}:\n- ${arr.join("\n- ")}`:"";
 return `طرح درس: ${R.T.fa} | ${(FORMAT_OPTS.find(f=>f[0]===c.format)||["",""])[1]} | ${c.age==="mix"?"سنین مختلط":c.age+" سال"} | ${c.dur} دقیقه\nتاریخ: ${faDate(fromIso(c.date))}${R.occ?"\n🎉 مناسبت: "+R.occ.fa:""}\nلغت‌ها: ${R.words.join(", ")}\n`+
 L("✅ قبل از کلاس",R.prep)+L("🖨️ چاپی",R.M.print)+L("🧸 وسایل",R.M.real)+L("🎨 هنری",R.M.art)+L("🔊 صوتی تصویری",R.M.av)+L("💻 آنلاین",R.M.online)+
 `\n\n🎵 آهنگ‌ها:\n${R.songs.map(k=>`- ${SONGS[k].t}: ${yt(SONGS[k].q)}`).join("\n")}\n🎬 ویدیوها:\n${R.videos.map(v=>`- ${v.t}: ${v.u}`).join("\n")}\n\n📋 اجرا:\n`+
 R.P.map(p=>{const s=t;t+=p.min;return `⏱️ ${s}-${t}: ${p.t}\n${strip(p.what)}${(p.say||[]).length?"\n🗣️ "+p.say.join(" / "):""}${(p.songs||[]).length?"\n🎵 "+p.songs.map(k=>SONGS[k].t).join("، "):""}${p.adapt.length?"\n🔧 "+p.adapt.join(" | "):""}`}).join("\n\n")+
 L("\n🧭 راهکارها",A.behave.slice(0,8))+L("\n🔬 نکات علمی",A.sci.slice(0,6).map(strip))+`\n\n📩 پیام والدین:\n${R.parent}`;
}

/* ===================== رشد حرفه‌ای من ===================== */
const PD_WEEKS = [
 {t:"نقطه‌ی شروع: فیلم گرفتن از کلاس خودم",goal:"ببینم الان کجا هستم: ۱۰ دقیقه از کلاسم را (بدون چهره‌ی بچه‌ها یا با رضایت والدین) ضبط کنم و با چک‌لیست «I can» خودم را بسنجم.",
  links:[["British Council ـ رشد حرفه‌ای و خودارزیابی معلم","https://www.teachingenglish.org.uk/professional-development/teachers"],["ویدیو: reflective teaching with video",yt("reflective teaching recording your own lesson ESL")],["آپارات: کلاس زبان کودک (نمونه‌ی تدریس)",aparat("تدریس زبان انگلیسی کودکان")]],
  practice:"۱۰ دقیقه از یک جلسه را صوتی یا تصویری ضبط کنید. بشمارید: چند درصد حرف‌ها انگلیسی بود؟ چند بار بچه‌ها حرف زدند؟",
  reflect:"در فیلم چه چیزی مرا غافلگیر کرد؟ کدام مورد چک‌لیست را می‌خواهم تا هفته‌ی ۶ بهتر کنم؟",rubric:true},
 {t:"کودک چطور زبان دوم یاد می‌گیرد",goal:"ورودی قابل‌فهم، دوره‌ی سکوت، تعامل معنادار و نقش زبان مادری (فارسی) به‌عنوان پل، نه دشمن.",
  links:[["British Council ـ منابع آموزش کودکان","https://www.teachingenglish.org.uk/professional-development/teachers"],["ویدیو: Krashen و ورودی قابل‌فهم",yt("Stephen Krashen comprehensible input explained")],["آپارات: یادگیری زبان دوم در کودکی",aparat("یادگیری زبان دوم کودک")]],
  practice:"معنی را با تصویر، حرکت و وسیله برسانید. فارسی را فقط برای آرام کردن، قانون‌های ایمنی و توضیح بازی‌های جدید و کوتاه استفاده کنید.",
  reflect:"بچه‌ها بیشتر کجا حرف زدند: وقتی من سؤال پرسیدم یا وقتی با هم بازی کردند؟"},
 {t:"روتین‌ها و مدیریت مثبت کلاس",goal:"مدیریت کلاس بدون تنبیه: روتین ثابت، قانون‌های کم و تصویری، تحسین مشخص، پیامد منطقی.",
  links:[["Positive Discipline (تربیت مثبت)","https://www.positivediscipline.com/"],["ویدیو: classroom management for young learners",yt("classroom management tips for young learners ESL")],["آپارات: مدیریت کلاس کودک",aparat("مدیریت کلاس پیش دبستانی")]],
  practice:"یک نشانه‌ی ثابت سکوت و آهنگ‌های ثابت برای تغییر فعالیت بسازید. نسبت ۵ تحسین مشخص به ۱ تذکر را امتحان کنید.",
  reflect:"بیشترین بی‌نظمی کجاست: شروع، تغییر فعالیت یا پایان؟"},
 {t:"کارکردهای اجرایی: تمرکز، حافظه، خودکنترلی",goal:"بفهمم این مهارت‌ها در ۳ تا ۷ سالگی چطور رشد می‌کنند و با بازی‌های کلاس زبان تقویتشان کنم.",
  links:[["هاروارد: مرکز رشد کودک (کارکردهای اجرایی)","https://developingchild.harvard.edu/"],["ویدیو: Executive function in early childhood",yt("Harvard Center on the Developing Child executive function")]],
  practice:"هر جلسه یک بازی خودکنترلی (Freeze، Simon says بدون حذف) و یک بازی حافظه (What's missing?).",
  reflect:"کدام بچه‌ها در صبر کردن و توقف مشکل دارند؟ بعد از یک هفته بازی تغییری دیدم؟"},
 {t:"آگاهی واجی: گوش دادن به صداها",goal:"قافیه، هجا و صدای اول؛ مهارت‌های شنیداری که پایه‌ی خواندن هستند (برای همه‌ی سنین، به‌صورت بازی).",
  links:[["Reading Rockets ـ آگاهی واجی","https://www.readingrockets.org/"],["ویدیو: phonemic awareness activities",yt("phonemic awareness activities preschool")]],
  practice:"هر جلسه ۳ دقیقه بازی صدا: قافیه، دست زدن برای هجا، I spy با صدای اول.",
  reflect:"بچه‌ها قافیه را تشخیص می‌دهند؟ کدام بچه به تمرین بیشتر نیاز دارد؟"},
 {t:"فونیکس و سواد اولیه (۵ تا ۷ سال)",goal:"شروع بازی‌وار ارتباط صدا و حرف برای ۵ تا ۷ ساله‌ها؛ برای کوچک‌ترها فقط گوش دادن و کتاب تصویری.",
  links:[["MES English ـ منابع فونیکس","https://mes-english.com/"],["ویدیو: jolly phonics style actions",yt("phonics actions song for kids")],["آپارات: آموزش فونیکس",aparat("آموزش فونیکس کودکان")]],
  practice:"با ۵ تا ۷ ساله‌ها هر جلسه یک صدا با حرکت و ۳ کلمه. با چک‌لیست «I can» دوباره خودتان را بسنجید.",
  reflect:"نسبت به هفته‌ی ۱ کدام مورد چک‌لیست بهتر شد؟",rubric:true},
 {t:"هنر قصه‌گویی تعاملی",goal:"قصه‌گویی با صدا، عروسک، مکث، تکرار و مشارکت بچه‌ها.",
  links:[["جستجو: storytelling with young learners",gsearch("site:teachingenglish.org.uk storytelling young learners")],["ویدیو: interactive read aloud techniques",yt("interactive read aloud techniques preschool")]],
  practice:"یک قصه را ۳ جلسه پشت سر هم بگویید و هر بار نقش بچه‌ها را بیشتر کنید.",
  reflect:"در جلسه‌ی سوم بچه‌ها چه بخشی از قصه را خودشان گفتند؟"},
 {t:"مشاهده و ارزیابی بدون آزمون",goal:"ارزیابی با مشاهده، چک‌لیست «Can do» سطح Pre A1 و پرونده‌ی رشد هر کودک.",
  links:[["Cambridge ـ Pre A1 Starters (توانایی‌های سطح کودک)","https://www.cambridgeenglish.org/exams-and-tests/qualifications/schools/young-learners/"],["CDC ـ مراحل رشد (برای مشاهده)","https://www.cdc.gov/act-early/milestones/index.html"]],
  practice:"برای هر بچه یک برگه‌ی مشاهده: کلمه‌هایی که می‌فهمد، کلمه‌هایی که می‌گوید، جمله‌هایی که در بازی به کار می‌برد.",
  reflect:"چه چیزی درباره‌ی بچه‌ها فهمیدم که قبلاً نمی‌دانستم؟"},
 {t:"آموزش فراگیر و نیازهای ویژه (UDL)",goal:"طراحی فعالیتی که همه‌ی بچه‌ها، با هر توانایی، بتوانند در آن شرکت کنند.",
  links:[["CAST ـ راهنمای طراحی جهانی یادگیری (UDL)","https://udlguidelines.cast.org/"],["Understood ـ تفاوت‌های یادگیری و توجه","https://www.understood.org/"],["CHADD ـ ADHD برای معلمان","https://chadd.org/for-educators/overview/"]],
  practice:"برای فعالیت اصلی سه سطح پاسخ بگذارید: اشاره، کلمه، جمله.",
  reflect:"کدام کودک امروز موفقیتی داشت که قبلاً نداشت؟"},
 {t:"تدریس آنلاین به کودک در ایران",goal:"کلاس آنلاین کوتاه، حرکتی و تعاملی با ابزارهای در دسترس در ایران (اسکای‌روم، BigBlueButton، Google Meet).",
  links:[["Wordwall ـ ساخت بازی آنلاین (نسخه‌ی رایگان: ۵ فعالیت)","https://wordwall.net/"],["Skyroom ـ کلاس آنلاین ایرانی","https://www.skyroom.online/"],["ویدیو: online ESL games for kids",yt("online ESL games for young learners no materials")]],
  practice:"بازی «Bring me!» و یک بازی Wordwall را امتحان کنید. کلاس آنلاین برای ۳ تا ۵ ساله‌ها حداکثر ۲۵ تا ۳۰ دقیقه.",
  reflect:"در کلاس آنلاین کدام لحظه توجه بچه‌ها از دست رفت؟"},
 {t:"همکاری با والدین و پژوهش در کلاس خودم",goal:"گزارش پیشرفت و همکاری در خانه؛ یک «پژوهش عملی» کوچک: یک تغییر، دو هفته، نتیجه.",
  links:[["NAEYC ـ منابع خانواده‌ها","https://www.naeyc.org/our-work/families"],["British Council ـ Action research","https://www.teachingenglish.org.uk/professional-development/teachers"]],
  practice:"یک سؤال کوچک انتخاب کنید (مثلاً: آهنگ ثابت تغییر فعالیت، بی‌نظمی را کم می‌کند؟) و دو هفته یادداشت کنید.",
  reflect:"والدین بعد از پیام‌ها چه بازخوردی دادند؟ پژوهش کوچکم چه نشان داد؟"},
 {t:"پرونده‌ی کاری و قدم بعدی حرفه‌ای",goal:"جمع‌بندی ۱۲ هفته، ساخت پورتفولیو و آشنایی با آزمون TKT Young Learners.",
  links:[["Cambridge TKT (معرفی آزمون)","https://www.cambridgeenglish.org/teaching-english/teaching-qualifications/tkt/"],["مکتب‌خونه ـ دوره‌های فارسی آموزش کودک","https://maktabkhooneh.org/"],["فرادرس ـ دوره‌های فارسی","https://faradars.org/"]],
  practice:"۳ طرح درس موفق را با عکس وسایل و یادداشت در یک پوشه جمع کنید و یک بار دیگر ۱۰ دقیقه از کلاس فیلم بگیرید. چک‌لیست «I can» را برای بار سوم پر کنید.",
  reflect:"بزرگ‌ترین تغییری که در تدریسم دادم چه بود؟ هدف ۳ ماه بعدم چیست؟",rubric:true}
];
const PD_RUBRIC = ["بیشتر حرف‌های کلاس را به انگلیسی ساده می‌زنم","معنی را با تصویر، حرکت و وسیله می‌رسانم","هر ۵ تا ۷ دقیقه نوع فعالیت را عوض می‌کنم","بچه‌ها بیشتر از من حرف می‌زنند یا حرکت می‌کنند","تحسینم مشخص است (نه فقط Good)","روتین‌های ثابت شروع، تغییر و پایان دارم","برای بچه‌های متفاوت سطح‌های مختلف پاسخ می‌گذارم","پیشرفت هر کودک را با مشاهده یادداشت می‌کنم"];
const PD_DAYS_BY_WD = {
 6:[["📖","۱۵ دقیقه","منبع اصلی این هفته را بخوانید یا ویدیویش را ببینید"],["✏️","۱۰ دقیقه","تمرین این هفته را در طرح درس جلسه‌ی بعد بگذارید"],["📝","۵ دقیقه","انتظارتان از این هفته را در «قبل» بنویسید"]],
 0:[["📖","۱۵ دقیقه","منبع دوم این هفته"],["🎧","۱۰ دقیقه","یک ویدیوی تدریس واقعی ببینید و یک تکنیک یادداشت کنید"],["📝","۵ دقیقه","یادداشت روزانه"]],
 1:[["🧪","در کلاس","تمرین این هفته را در کلاس اجرا کنید"],["📝","۱۰ دقیقه","بعد از کلاس: چه شد؟ در «خروجی» بنویسید"],["📰","۵ دقیقه","اخبار روز را در اپ مرور کنید"]],
 2:[["💬","۱۰ دقیقه","با یک همکار یا گروه معلمان درباره‌ی موضوع هفته حرف بزنید"],["📖","۱۵ دقیقه","یک منبع فارسی (کتاب در طاقچه یا فیدیبو، یا دوره‌ی مکتب‌خونه) درباره‌ی موضوع هفته"],["📝","۵ دقیقه","یادداشت روزانه"]],
 3:[["🧪","در کلاس","تمرین هفته را دوباره، با یک تغییر، اجرا کنید"],["📸","۵ دقیقه","یک شاهد جمع کنید: عکس وسایل، کار بچه‌ها (بدون چهره) یا یادداشت"],["📝","۵ دقیقه","یادداشت روزانه"]],
 4:[["🪞","۱۵ دقیقه","به سؤال بازتاب هفته جواب بدهید و «بعد» را پر کنید"],["🗂️","۱۰ دقیقه","پورتفولیوی هفته را کامل کنید"],["🌱","۵ دقیقه","هفته‌ی بعد را باز کنید و ببینید چه لازم دارید"]],
 5:[["☕","استراحت","امروز روز استراحت است. فقط اگر دوست داشتید، یک قصه‌ی انگلیسی برای خودتان بخوانید."]]
};
const PD_DAYS = PD_DAYS_BY_WD[6];
const PD_BOOKS = [
 ["Teaching Languages to Young Learners","Lynne Cameron، انتشارات کمبریج (۲۰۰۱)","پایه‌ای‌ترین کتاب علمی آموزش زبان به کودک"],
