
/* ===================== EXTRA: کلاس من، آهنگ‌ها، اخبار روز ===================== */
(function(){
const faN = n => String(n).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
const yt = q => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
const aparat = q => "https://www.aparat.com/search/"+encodeURIComponent(q);

const SONGS = {
 hello:{t:"Hello Song",use:"شروع هر جلسه",age:"۳–۷",q:"hello song for kids super simple songs"},
 goodbye:{t:"Goodbye Song",use:"پایان هر جلسه",age:"۳–۷",q:"goodbye song for kids super simple songs"},
 cleanup:{t:"Clean Up Song",use:"جمع کردن وسایل",age:"۳–۶",q:"clean up song for kids"},
 colors:{t:"Colors Song",use:"رنگ‌ها",age:"۳–۵",q:"colors song for kids"},
 rainbow:{t:"I Can Sing a Rainbow",use:"رنگ‌ها",age:"۳–۶",q:"I can sing a rainbow song for kids"},
 oldmac:{t:"Old MacDonald Had a Farm",use:"حیوانات و صداها",age:"۳–۶",q:"old macdonald had a farm song for kids"},
 fivemonkeys:{t:"Five Little Monkeys",use:"اعداد و حرکت",age:"۳–۶",q:"five little monkeys jumping on the bed song"},
 walking:{t:"Walking Walking",use:"فعل‌های حرکتی",age:"۳–۶",q:"walking walking song super simple songs"},
 applesbananas:{t:"Apples and Bananas",use:"میوه‌ها و صداهای حروف",age:"۴–۷",q:"apples and bananas song for kids"},
 doyoulike:{t:"Do You Like Broccoli Ice Cream?",use:"غذاها، Yes/No",age:"۴–۷",q:"do you like broccoli ice cream super simple songs"},
 fingerfamily:{t:"Finger Family",use:"اعضای خانواده",age:"۳–۵",q:"finger family song for kids"},
 headshoulders:{t:"Head, Shoulders, Knees and Toes",use:"اعضای بدن",age:"۳–۶",q:"head shoulders knees and toes song for kids"},
 hokeypokey:{t:"Hokey Pokey",use:"بدن و چپ و راست",age:"۴–۷",q:"hokey pokey song for kids"},
 tenbed:{t:"Ten in the Bed",use:"شمردن معکوس",age:"۴–۷",q:"ten in the bed song for kids"},
 onetwo:{t:"One, Two, Buckle My Shoe",use:"اعداد و قافیه",age:"۴–۷",q:"one two buckle my shoe song"},
 sevensteps:{t:"Seven Steps",use:"اعداد ۱ تا ۷",age:"۳–۶",q:"seven steps song super simple"},
 weather:{t:"How's the Weather?",use:"هوا",age:"۳–۶",q:"how's the weather song super simple songs"},
 rainrain:{t:"Rain, Rain, Go Away",use:"هوا",age:"۳–۵",q:"rain rain go away song for kids"},
 putonshoes:{t:"Put On Your Shoes",use:"لباس‌ها",age:"۳–۶",q:"put on your shoes song super simple songs"},
 ifhappy:{t:"If You're Happy and You Know It",use:"احساسات و حرکت",age:"۳–۶",q:"if you're happy and you know it song for kids"},
 wheelsbus:{t:"The Wheels on the Bus",use:"وسایل نقلیه، حرکت",age:"۳–۵",q:"wheels on the bus song for kids"},
 rowboat:{t:"Row, Row, Row Your Boat",use:"قایق، آرام‌سازی",age:"۳–۵",q:"row row row your boat song for kids"},
 shapes:{t:"Shapes Song",use:"شکل‌ها",age:"۳–۶",q:"shapes song for kids"},
 twinkle:{t:"Twinkle Twinkle Little Star",use:"آرام کردن، ستاره",age:"۳–۵",q:"twinkle twinkle little star song for kids"},
 abc:{t:"ABC / Phonics Song",use:"حروف و صداها",age:"۴–۷",q:"phonics song for kids"},
 days:{t:"Days of the Week",use:"روزهای هفته",age:"۵–۷",q:"days of the week song for kids"},
 itsy:{t:"Itsy Bitsy Spider",use:"حرکت انگشت، داستان",age:"۳–۵",q:"itsy bitsy spider song for kids"},
 openshut:{t:"Open Shut Them",use:"حرکت دست، آرام‌سازی",age:"۳–۴",q:"open shut them song for kids"},
 freeze:{t:"Freeze Dance",use:"خودکنترلی، حرکت",age:"۳–۷",q:"freeze dance song for kids"},
 babyshark:{t:"Baby Shark",use:"خانواده، حرکت",age:"۳–۵",q:"baby shark dance"}
};

const THEMES = {
 colors:{fa:"رنگ‌ها",ic:"🎨",vocab:["red","blue","yellow","green","orange","purple","pink","black","white"],say:["What color is it?","It's red!","Touch something blue!","I like green."],songs:["colors","rainbow"],story:"قصه‌ی آفتاب‌پرستی که هر جا می‌رود رنگش عوض می‌شود. بچه‌ها هر بار رنگ جدید را با هم می‌گویند.",game:"شکار رنگ: Touch something red! بچه‌ها روی نوک پا (نه دویدن)، در گروه‌های کوچک، چیزی به آن رنگ را لمس می‌کنند.",craft:"مخلوط کردن رنگ با انگشت: Red and yellow make…? orange!",science:"رنگین‌کمان با لیوان آب و نور خورشید یا چراغ‌قوه.",sensory:"ماکارونی درشت رنگی در سینی؛ پیدا کردن اسباب‌بازی‌های هم‌رنگ (با نظارت).",mat:["فلش‌کارت رنگ‌ها","رنگ انگشتی","اشیای رنگی کلاس"]},
 animals:{fa:"حیوانات",ic:"🦁",vocab:["cat","dog","cow","duck","sheep","lion","elephant","monkey","bird"],say:["What's this? It's a lion!","The cow says moo!","Walk like an elephant!","I like monkeys."],songs:["oldmac","fivemonkeys","walking"],story:"قصه‌ی جوجه‌ای که مادرش را گم کرده و از هر حیوان می‌پرسد: Are you my mom?",game:"ادای حیوانات: Show me a monkey! و برعکس، یک بچه ادا درمی‌آورد و بقیه حدس می‌زنند.",craft:"ماسک حیوان با بشقاب کاغذی.",science:"دسته‌بندی کارت‌ها: Farm or jungle? Land or water?",sensory:"جای پای حیوانات اسباب‌بازی روی خمیر.",mat:["فلش‌کارت یا مینیاتور حیوانات","خمیر"]},
 fruits:{fa:"میوه‌ها و غذا",ic:"🍎",vocab:["apple","banana","orange","grapes","watermelon","strawberry","pear","bread","milk"],say:["I like apples.","Can I have a banana, please?","Here you are!","Yummy!"],songs:["applesbananas","doyoulike"],story:"قصه‌ی کرم کوچولویی که هر روز یک میوه‌ی تازه می‌خورد و آخرش پروانه می‌شود.",game:"مغازه‌ی میوه‌فروشی: Can I have…, please? – Here you are!",craft:"سبد میوه با کاغذ رنگی و چسب.",science:"مزه کردن: Sweet or sour? (با هماهنگی والدین درباره‌ی حساسیت غذایی)",sensory:"کیسه‌ی رازآلود: میوه را لمس کن و حدس بزن.",mat:["میوه‌ی واقعی یا پلاستیکی","سبد","کیسه‌ی پارچه‌ای"]},
 family:{fa:"خانواده",ic:"👨‍👩‍👧",vocab:["mom","dad","sister","brother","baby","grandma","grandpa","family"],say:["This is my mom.","Who is this?","I love my family.","He's my brother."],songs:["fingerfamily","babyshark"],story:"قصه‌ی خانواده‌ی خرس‌ها که برای پیک‌نیک آماده می‌شوند.",game:"عروسک‌های انگشتی خانواده؛ هر بچه یک عضو را معرفی می‌کند.",craft:"درخت خانواده با نقاشی یا عکس.",science:"بزرگ و کوچک: Who is big? Who is small?",sensory:"عروسک‌های پارچه‌ای خانواده در جعبه.",mat:["عروسک انگشتی","کاغذ و مداد رنگی","عکس خانواده (اختیاری)"]},
 body:{fa:"اعضای بدن",ic:"🧍",vocab:["head","shoulders","knees","toes","eyes","ears","nose","mouth","hands","feet"],say:["Touch your nose!","I have two eyes.","Clap your hands!","My head hurts."],songs:["headshoulders","hokeypokey","ifhappy"],story:"قصه‌ی آدم‌برفی که هر روز یک عضو صورتش را پیدا می‌کند.",game:"Simon says touch your…",craft:"کشیدن دور بدن یک بچه روی کاغذ بزرگ و چسباندن برچسب اعضا.",science:"پنج حس: I see with my eyes. I hear with my ears.",sensory:"جعبه‌ی لمسی: نرم و زبر.",mat:["کاغذ بزرگ","ماژیک","برچسب کلمه"]},
 numbers:{fa:"اعداد",ic:"🔢",vocab:["one","two","three","four","five","six","seven","eight","nine","ten"],say:["How many?","Let's count!","Three apples!","Show me five fingers!"],songs:["fivemonkeys","sevensteps","tenbed","onetwo"],story:"قصه‌ی میمون‌هایی که یکی‌یکی از روی تخت می‌افتند.",game:"لی‌لی اعداد: Jump on number five!",craft:"کرم اعداد: هر دایره یک عدد.",science:"شمردن برگ و سنگ در حیاط.",sensory:"شمردن پمپون‌های بزرگ یا مکعب‌ها در سبد.",mat:["کارت اعداد","گچ یا نوار چسب برای زمین","مهره"]},
 weather:{fa:"هوا و فصل‌ها",ic:"🌦️",vocab:["sunny","rainy","cloudy","windy","snowy","hot","cold","umbrella"],say:["How's the weather today?","It's sunny!","Put on your coat. It's cold!"],songs:["weather","rainrain"],story:"قصه‌ی ابر کوچکی که می‌خواهد باران ببارد.",game:"ادای هوا: It's windy! (همه تکان می‌خورند) It's cold! (همه می‌لرزند)",craft:"جدول هوای کلاس با نماد.",science:"ابر در شیشه: آب و فوم اصلاح و رنگ.",sensory:"لمس پنبه (ابر) و یخ (سرما).",mat:["تصاویر هوا","چتر","شیشه و پنبه"]},
 clothes:{fa:"لباس‌ها",ic:"👕",vocab:["shirt","pants","dress","shoes","hat","socks","coat","skirt"],say:["Put on your hat!","I'm wearing a red shirt.","Take off your shoes."],songs:["putonshoes"],story:"قصه‌ی خرسی که برای هر هوا لباس اشتباه می‌پوشد.",game:"جعبه‌ی لباس: Put on the hat! همه با هم به یک عروسک لباس می‌پوشانند؛ هر کس یک تکه.",craft:"عروسک کاغذی و لباس‌هایش.",science:"لباس برای هر هوا: Hot or cold?",sensory:"لمس پارچه‌های مختلف.",mat:["جعبه‌ی لباس و کلاه","عروسک","پارچه"]},
 feelings:{fa:"احساسات",ic:"😊",vocab:["happy","sad","angry","scared","tired","surprised","excited"],say:["How are you?","I'm happy!","Are you sad?","It's OK to be angry."],songs:["ifhappy"],story:"قصه‌ی هیولای کوچکی که احساساتش قاطی شده و یکی‌یکی آن‌ها را مرتب می‌کند.",game:"حدس احساس از روی چهره و ادا.",craft:"بشقاب دوطرفه: یک طرف شاد، یک طرف غمگین.",science:"آینه: احساس را در صورتت ببین.",sensory:"توپ فشاری برای عصبانیت، نفس عمیق.",mat:["کارت صورتک","آینه","بشقاب کاغذی"]},
 transport:{fa:"وسایل نقلیه",ic:"🚌",vocab:["car","bus","train","plane","boat","bike","truck","helicopter"],say:["Beep beep! Here comes the bus!","Go! Stop!","I go to school by car."],songs:["wheelsbus","rowboat"],story:"قصه‌ی قطار کوچکی که از تپه بالا می‌رود: I think I can!",game:"قطار کلاس: بچه‌ها پشت هم، با Green light: go! Red light: stop!",craft:"ماشین یا قطار با جعبه و درِ بطری.",science:"غرق یا شناور: کدام قایق شناور می‌ماند؟",sensory:"ماشین‌بازی در سینی شن، با نظارت.",mat:["ماشین اسباب‌بازی","جعبه","ظرف آب"]},
 shapes:{fa:"شکل‌ها",ic:"🔺",vocab:["circle","square","triangle","rectangle","star","heart"],say:["It's a circle!","Find a square!","How many triangles?"],songs:["shapes","twinkle"],story:"قصه‌ی شکل‌هایی که با هم یک خانه می‌سازند.",game:"کارآگاه شکل: در کلاس بگرد و پیدا کن.",craft:"تصویر خانه و آدم فقط با شکل‌های کاغذی.",science:"شکل‌ها در طبیعت: برگ، سنگ، گل.",sensory:"کشیدن شکل روی سینی شن.",mat:["شکل‌های کاغذی رنگی","چسب","سینی شن"]},
 toys:{fa:"اسباب‌بازی‌ها",ic:"🧸",vocab:["ball","doll","teddy","car","blocks","kite","puzzle","balloon"],say:["Can I play with the ball?","My turn, your turn.","Where's teddy?"],songs:["hello","cleanup"],story:"قصه‌ی خرس عروسکی که در کلاس گم شده.",game:"کیسه‌ی رازآلود اسباب‌بازی + قایم‌باشک تدی: Is it under the chair?",craft:"بادبادک کاغذی کوچک.",science:"کدام توپ بیشتر می‌پرد؟ پیش‌بینی و آزمایش.",sensory:"لمس اسباب‌بازی‌ها با چشم بسته.",mat:["اسباب‌بازی‌ها","کیسه‌ی پارچه‌ای","کاغذ رنگی"]}
};

const EXTRA_TRAITS = {
 shy:{fa:"خجالتی و کم‌حرف",ic:"🙈",
  sci:"خجالت یک ویژگی مزاجی است نه اختلال. این بچه‌ها معمولاً اول تماشا می‌کنند و بعد شرکت می‌کنند.",
  behave:["برچسب «خجالتی» را جلوی خودش نزنید","فرصت گرم شدن بدهید: اول نقش‌های بی‌کلام","کنار یک دوست مهربان بنشیند"],
  psych:"امنیت پیش‌شرط مشارکت است. وقتی بالاخره شرکت کرد، تحسین را آرام و خصوصی کنید.",
  adapt:["نقش کم‌فشار مثل نگه داشتن کارت","پاسخ گروهی به‌جای فردی"]},
 energetic:{fa:"پرانرژی و پرتحرک",ic:"🏃",
  sci:"نیاز به حرکت در این سن طبیعی است، چون بدن در حال رشد سیستم حرکتی است.",
  behave:["انرژی را هدایت کنید، نه سرکوب","نقش‌های حرکتی بدهید: آوردن و پخش وسایل","قبل از فعالیت آرام، یک بازی پرتحرک"],
  psych:"اگر مدام «ساکت باش» بشنود، کلاس برایش ناخوشایند می‌شود.",
  adapt:["TPR ایستاده و طولانی‌تر","اجازه‌ی ایستادن در فعالیت‌ها"]},
 aggressive:{fa:"رفتار پرخاشگرانه",ic:"😤",
  sci:"پرخاشگری در ۳ تا ۵ سالگی اغلب به‌خاطر ضعف در بیان احساس با کلمه و مهار تکانه است و با رشد زبان کم می‌شود.",
  behave:["امنیت اول: آرام و قاطع بچه‌ها را جدا کنید","احساس را نام ببرید: You're angry. You wanted the ball.","مرز روشن: I won't let you hit.","بعد از آرام شدن، جایگزین را تمرین کنید: My turn, please!"],
  psych:"پشت پرخاش معمولاً ناکامی، خستگی یا ترس است. اگر شدید و مداوم بود، با والدین و مشاور صحبت کنید.",
  adapt:["در بازی‌های رقابتی کنار معلم","آموزش واژگان احساس در همین جلسه"]},
 separation:{fa:"گریه هنگام جدایی از والدین",ic:"👋",
  sci:"اضطراب جدایی در ۳ تا ۴ سالگی بخشی طبیعی از رشد دلبستگی است.",
  behave:["خداحافظی کوتاه و ثابت با والد","یک وسیله‌ی امن (عروسک) مجاز است","یک کار جذاب از لحظه‌ی ورود"],
  psych:"اطمینان بدهید والد برمی‌گردد: Mommy comes back after the goodbye song.",
  adapt:["کار ثابت ورود: چسباندن استیکر اسم","شروع جلسه با فعالیت آرام"]},
 newcomer:{fa:"تازه‌وارد",ic:"🌱",
  sci:"در محیط جدید، تا امنیت ایجاد نشده یادگیری محدود است.",
  behave:["یک «دوست راهنما» برایش تعیین کنید","روتین کلاس را تصویری نشانش دهید"],
  psych:"دوره‌ی سکوت طبیعی است. انتظار گفتن نداشته باشید.",
  adapt:["معرفی گرم در حلقه‌ی سلام","نقش ساده در بازی"]},
 fast:{fa:"سریع و پیشرو",ic:"🚀",
  sci:"این بچه‌ها با تکرار زیاد حوصله‌شان سر می‌رود. سطح چالش مناسبشان بالاتر است.",
  behave:["کار تکمیلی آماده داشته باشید","نقش «معلم کوچک»","سؤال باز بپرسید: Why? What if?"],
  psych:"برچسب «باهوش» ممکن است ترس از اشتباه بسازد. تلاش را تحسین کنید، نه هوش را.",
  adapt:["نسخه‌ی سخت‌تر بازی: جمله به‌جای کلمه","کمک به هم‌کلاسی‌ها"]},
 otherl1:{fa:"زبان مادری غیرفارسی",ic:"🗣️",
  sci:"دوزبانگی ضرری ندارد و زبان مادری قوی پایه‌ی یادگیری زبان‌های بعدی است.",
  behave:["زبان مادری‌اش را ارزشمند نشان دهید: How do you say 'apple' at home?","تصویر و حرکت بیشتر، چون ممکن است فارسی را هم کامل نفهمد"],
  psych:"وقتی زبان و فرهنگ خانه‌اش پذیرفته شود، انگیزه پیدا می‌کند.",
  adapt:["دستورها با حرکت، نه با توضیح فارسی","اجازه‌ی گفتن کلمه به زبان خودش در بازی"]},
 bored:{fa:"بی‌حوصله یا بی‌انگیزه",ic:"😑",
  sci:"بی‌حوصلگی معمولاً یعنی فعالیت خیلی آسان، خیلی سخت یا خیلی طولانی است.",
  behave:["حق انتخاب بدهید: This game or that game?","فعالیت‌ها کوتاه‌تر و متنوع‌تر","از علایقش در موضوع درس استفاده کنید"],
  psych:"خستگی، کم‌خوابی یا مسائل خانه را هم در نظر بگیرید.",
  adapt:["نقش رهبری در یک بازی","موضوع مورد علاقه‌اش در بازی اصلی"]},
 perfectionist:{fa:"ترس از اشتباه",ic:"🎯",
  sci:"ترس از اشتباه سیستم استرس را فعال می‌کند و یادگیری را کند می‌کند.",
  behave:["اشتباه خودتان را با خنده نشان دهید: Oops! I made a mistake!","تلاش را تحسین کنید: You tried so hard!"],
  psych:"پیام کلیدی کلاس: اشتباه بخشی از یادگیری است.",
  adapt:["فعالیت‌هایی که جواب غلط ندارند: نقاشی، نقش‌بازی"]},
 attention:{fa:"رفتار برای جلب توجه",ic:"📣",
  sci:"این رفتار اغلب برای گرفتن توجه است و برای کودک توجه منفی هم پاداش حساب می‌شود.",
  behave:["رفتار خوب را پررنگ ببینید و رفتار بد جزئی را نادیده بگیرید","مسئولیتی بدهید که دیده شود","اول کلاس توجه مثبت برنامه‌ریزی‌شده"],
  psych:"نیاز به دیده شدن واقعی است. راه مثبتش را به او بدهید.",
  adapt:["نقش معلم کوچک در TPR","فرصت Show and Tell"]}
};

const NEED_EXTRA = {
 adhd:{sci:"مغز این بچه‌ها به تحریک، حرکت و پاداش فوری نیاز بیشتری دارد و کارکردهای اجرایی (توجه، حافظه‌ی کاری، مهار) دیرتر بالغ می‌شوند.",
  behave:["قبل از دستور اسمش را صدا بزنید و توجهش را جلب کنید (نگاه اجباری نیست)","دستور یک‌مرحله‌ای بدهید و بخواهید تکرار کند","رفتار خوب را همان لحظه ببینید: Great sitting!","به‌جای «نکن» بگویید چه کند: Feet on the floor, please"],
  psych:"این بچه‌ها روزانه تذکر زیادی می‌شنوند و ممکن است خودشان را «بچه‌ی بد» ببینند. هدف: ۵ تحسین در برابر ۱ تذکر.",
  adapt:["نقش دستیار معلم","بعد از هر بخش نشسته، ۱ دقیقه حرکت","تایمر دیداری"]},
 impulse:{sci:"مهار تکانه یک مهارت در حال رشد مغز است، نه انتخاب آگاهانه‌ی رفتار بد.",
  behave:["قانون بازی را قبل از شروع تمرین کنید، نه بعد از خطا","کلمه‌ی ثابت توقف: Stop, breathe, think","پیامد کوتاه، آرام و مرتبط، و فوراً فرصت دوباره"],
  psych:"بعد از انفجار هیجانی، کودک اغلب پشیمان و شرمنده است. ارتباط را زود ترمیم کنید.",
  adapt:["نوبت اول یا دوم را به او بدهید تا انتظارش کوتاه شود","گوشه‌ی آرام شدن در دسترس"]},
 autism:{sci:"پردازش حسی و اجتماعی متفاوت است. پیش‌بینی‌پذیری اضطراب را کم و ظرفیت یادگیری را زیاد می‌کند.",
  behave:["قبل از تغییر هشدار بدهید: Two more minutes, then song","زبان کوتاه و ثابت همراه کارت تصویر","درخواست عینی: «روی فرش آبی بنشین» به‌جای «آرام باش»"],
  psych:"رفتار چالشی اغلب نشانه‌ی فشار حسی یا اضطراب است. اول دنبال علت حسی بگردید.",
  adapt:["برنامه‌ی تصویری همین جلسه کنار دستش","حق استفاده از گوشه‌ی آرام بدون پیامد","علاقه‌ی خاصش در بازی اصلی"]},
 ld:{sci:"مشکل در پردازش صداها و نمادهاست، نه در هوش. آموزش چندحسی مسیرهای جایگزین در مغز می‌سازد.",
  behave:["هرگز خواندن بلند اجباری جلوی جمع","زمان بیشتر و قدم‌های کوچک","اشتباه را با الگو دادن درست کنید"],
  psych:"این بچه‌ها زود احساس «من نمی‌توانم» پیدا می‌کنند. موفقیت‌های کوچک پشت سر هم بسازید.",
  adapt:["لغت جدید را با خمیر یا شن هم بسازد","کارت‌ها با تصویر بزرگ‌تر و کلمه‌ی کمتر"]},
 dd:{sci:"مسیر رشد همان است ولی کندتر. فعالیت باید با سطح رشدی جور باشد، نه با سن.",
  behave:["اول الگو، بعد با هم، بعد خودش","تقویت شاد برای هر قدم کوچک","دستور همراه اشاره و حرکت"],
  psych:"مقایسه با همسالان به اعتمادبه‌نفسش آسیب می‌زند. پیشرفت را با خودش مقایسه کنید.",
  adapt:["هدف این جلسه برای او: فهمیدن ۲ یا ۳ کلمه","نسخه‌ی ساده‌ی هر بازی"]},
 speech:{sci:"درک معمولاً جلوتر از گفتار است. فرصت‌های بی‌فشار برای گفتن، بیان را جلو می‌برد.",
  behave:["مستقیم اصلاح نکنید. شکل درست را با لبخند تکرار کنید","بعد از سؤال ۵ ثانیه صبر کنید","انتخاب دوگزینه‌ای: Apple or banana?"],
  psych:"خجالت از تلفظ رایج است. خنده‌ی جمعی به تلفظ را فوراً مدیریت کنید.",
  adapt:["پاسخ با اشاره یا کارت قبول است","آهنگ با جای خالی برای کلمه‌ی آخر"]},
 sensory:{sci:"سیستم عصبی ورودی‌های حسی را بیش از حد یا کمتر از حد ثبت می‌کند. رفتار کودک راه تنظیم خودش است.",
  behave:["قبل از صدای بلند هشدار بدهید","قبل از نشستن یک فعالیت «کار سنگین»","اجازه‌ی هدفون یا جای خلوت"],
  psych:"ممکن است برچسب «لوس» یا «شلوغ» بخورد. نیاز حسی را برای والدین توضیح دهید.",
  adapt:["برای حساس‌ها: صدای آرام‌تر و جای کنار دیوار","برای جستجوگرها: نقش حمل وسایل"]},
 anxiety:{sci:"سیستم ترس بیش‌فعال است و فشار برای حرف زدن آن را بدتر می‌کند. امنیت پیش‌شرط یادگیری است.",
  behave:["هرگز برای حرف زدن فشار نیاورید","پاسخ غیرکلامی کاملاً قبول است","تحسین آرام و خصوصی"],
  psych:"پله‌پله جلو بروید: اشاره، صدای حیوان، زمزمه، کلمه. هر پله یک موفقیت است.",
  adapt:["همخوانی گروهی به‌جای گفتن فردی","عروسک واسطه"]},
 down:{sci:"یادگیرنده‌ی دیداری قوی، ولی حافظه‌ی شنیداری کوتاه‌مدت ضعیف‌تر. شنوایی را جدی بگیرید.",
  behave:["هر دستور با تصویر و اشاره","جمله‌ی کوتاه و آهسته","الگودهی و تقلید"],
  psych:"بسیاری از این بچه‌ها از الگوبرداری اجتماعی خوب یاد می‌گیرند. از نقش‌های اجتماعی کلاس برای انگیزه استفاده کنید.",
  adapt:["نشستن جلوی کلاس","اشاره‌ی دست ثابت برای کلمه‌های کلیدی این جلسه"]}
};

const TRAITS = {};
NEEDS.forEach(n=>{ TRAITS[n.k] = Object.assign({fa:n.fa, ic:n.ic, need:true}, NEED_EXTRA[n.k]||{}); });
Object.assign(TRAITS, EXTRA_TRAITS);

const PHASE_ADAPT = {
 adhd:{story:"یک توپ نرم در دستش باشد",game:"نقش فعال و حرکتی در بازی",hello:"نقش پخش استیکر اسم‌ها",video:"کنار شما بنشیند و دکمه‌ی توقف را بزند",review:"کارت‌ها را او بالا بگیرد",vocab:"نگه‌دارنده‌ی کارت‌ها"},
 impulse:{game:"قانون بازی را قبلش با هم تمرین کنید"},
 autism:{hello:"برنامه‌ی تصویری جلسه را نشان دهید",move:"اگر صدا اذیتش می‌کند، صدای کم یا فقط تماشا",game:"قبل از قطع موسیقی هشدار بدهید؛ می‌تواند DJ باشد"},
 anxiety:{vocab:"پاسخ گروهی، نه فردی"},
 shy:{vocab:"پاسخ گروهی، نه فردی",game:"اجازه‌ی «پاس» یا جواب با یک دوست یا عروسک",review:"می‌تواند فقط اشاره کند"},
 speech:{story:"قبل از کلمه‌ی تکراری مکث کنید تا کامل کند"},
 sensory:{create:"برای حساس‌ها: کار با قاشق یا دستکش"},
 energetic:{vocab:"TPR ایستاده"},
 fast:{game:"نسخه‌ی سخت‌تر: جمله‌ی کامل بگوید"},
 separation:{hello:"کار ثابت ورود قبل از آهنگ",game:"نزدیک معلم با عروسک امنش",story:"والد می‌تواند ۵ دقیقه‌ی اول بماند"},
 aggressive:{game:"کنار معلم بایستد؛ قانون «دست‌ها برای خودم»",move:"جای مخصوص خودش (دایره یا حلقه)"},
 dd:{vocab:"فقط ۲ یا ۳ کلمه‌ی اصلی برای او"},
 down:{vocab:"هر کلمه با یک حرکت دست ثابت"},
 ld:{create:"کلمه را با خمیر هم بسازد"},
 otherl1:{vocab:"بپرسید این کلمه در زبان خودش چه می‌شود",game:"جواب با اشاره هم قبول است"}
};

const APPROACH_OPTS = [["mix","ترکیبی (پیشنهادی)"],["tpr","TPR"],["dap","DAP"],["montessori","مونته‌سوری"],["highscope","های‌اسکوپ"],["reggio","رجیو امیلیا"],["waldorf","والدورف"],["clil","CLIL"]];
const INTEL_SHORT = {ling:"کلامی",logic:"منطقی",spatial:"دیداری",body:"بدنی",music:"موسیقیایی",inter:"میان‌فردی",intra:"درون‌فردی",nature:"طبیعت‌گرا"};

/* ---------- state ---------- */
function newClass(){return {name:"کلاس من",format:"group",count:"5-8",notes:"",age:"4",size:"mid",dur:"45",level:"beg",space:"room",approach:"mix",theme:"animals",intel:[],traits:[],kids:[],seed:1};}
let ST;
try{ ST = JSON.parse(localStorage.getItem("myclasses")||"null"); }catch(e){ ST=null; }
if(!ST || !Array.isArray(ST.classes) || !ST.classes.length) ST={classes:[newClass()],active:0};
function save(){ try{ localStorage.setItem("myclasses", JSON.stringify(ST)); }catch(e){} }
const cur = ()=>{ const c = ST.classes[ST.active] || ST.classes[0]; if(!c.format) c.format="group"; if(!c.count) c.count=({small:"2-4",mid:"5-8",large:"13-20"})[c.size]||"5-8"; if(!c.kids) c.kids=[]; return c; };
let showPlan = false;

/* ---------- helpers ---------- */
function chips(field, options, multi, val){
 return `<div class="chips">${options.map(([v,l])=>{
   const on = multi ? (val||[]).includes(v) : String(val)===String(v);
   return `<button class="chip ${on?"on":""}" data-f="${field}" data-v="${esc(v)}" ${multi?'data-m="1"':''}>${l}</button>`;
 }).join("")}</div>`;
}
function rng(seed){ let a = seed>>>0; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const uniq = a=>[...new Set(a)];
function songLink(k){ const s=SONGS[k]; if(!s) return ""; return `<a class="src" href="${aparat(s.q)}" target="_blank" rel="noopener">🎵 ${esc(s.t)}</a> <a href="${yt(s.q)}" target="_blank" rel="noopener" style="font-size:12px;color:var(--muted)">(یوتیوب)</a>`; }
function allTraits(c){ return uniq([...(c.traits||[]), ...(c.kids||[]).flatMap(k=>k.traits||[])]).filter(t=>TRAITS[t]); }

/* ---------- view: کلاس من ---------- */
function viewClass(){
 const c = cur();
 const traitOpts = Object.entries(TRAITS).map(([k,t])=>[k,`${t.ic} ${t.fa}`]);
 return `<h2>🧑‍🏫 کلاس من</h2>
 <p class="lead">شرایط کلاس و بچه‌ها را انتخاب کنید تا تحلیل علمی، راهکار رفتاری و روانشناختی و طرح درس کامل برای همین کلاس ساخته شود. انتخاب‌ها روی همین گوشی ذخیره می‌شوند.</p>
 <div class="card">
  <div class="two"><div><label>کلاس</label><select id="clsSel">${ST.classes.map((k,i)=>`<option value="${i}" ${i===ST.active?"selected":""}>${esc(k.name)}</option>`).join("")}</select></div>
  <div><label>اسم کلاس</label><input type="text" id="clsName" value="${esc(c.name)}"></div></div>
  <button class="ghost" id="clsNew">➕ کلاس جدید</button>${ST.classes.length>1?`<button class="ghost" id="clsDel">🗑️ حذف این کلاس</button>`:""}
 </div>
 <div class="card">
  <h3 style="margin-top:0">📋 شرایط کلاس</h3>
  <label>سن بچه‌ها</label>${chips("age",[["3","۳ سال"],["4","۴ سال"],["5","۵ سال"],["6","۶ سال"],["7","۷ سال"],["mix","سنین مختلط"]],false,c.age)}
  <label>نوع کلاس</label>${chips("format",FORMAT_OPTS,false,c.format)}
  <label>تعداد بچه‌ها</label>${chips("count",COUNT_OPTS,false,c.count)}
  <label>مدت جلسه</label>${chips("dur",[["30","۳۰ دقیقه"],["45","۴۵ دقیقه"],["60","۶۰ دقیقه"],["90","۹۰ دقیقه"]],false,c.dur)}
  <label>سطح انگلیسی بچه‌ها</label>${chips("level",[["zero","کاملاً مبتدی"],["beg","کمی آشنا"],["mid","چند جمله بلدند"]],false,c.level)}
  <label>فضا</label>${chips("space",[["small","کلاس کوچک"],["room","کلاس معمولی"],["yard","حیاط یا فضای باز دارد"]],false,c.space)}
  <label>رویکرد</label>${chips("approach",APPROACH_OPTS,false,c.approach)}
  ${classDateBlock(c)}
  <label>موضوع درس این جلسه</label>${chips("theme",Object.entries(THEMES).map(([k,t])=>[k,`${t.ic} ${t.fa}`]),false,c.theme)}
  <label>هوش‌هایی که می‌خواهم تقویت کنم <span class="pill">اختیاری، چندتایی</span></label>${chips("intel",GARDNER.map(g=>[g.k,`${g.ic} ${INTEL_SHORT[g.k]}`]),true,c.intel)}
 </div>
 <div class="card">
  <h3 style="margin-top:0">👧 ویژگی‌های بچه‌های کلاس</h3>
  <p class="warn" style="font-size:13px;margin:6px 0">ویژگی‌های تشخیصی (مثل اوتیسم یا ADHD) را فقط وقتی انتخاب کنید که متخصص تشخیص داده باشد. در غیر این صورت، رفتار را انتخاب کنید. برای حفظ حریم خصوصی، اسم بچه‌ها هرگز برای هوش مصنوعی فرستاده نمی‌شود.</p>
  <label>ویژگی‌هایی که در کلاس دیده می‌شود <span class="pill">چندتایی</span></label>${chips("traits",traitOpts,true,c.traits)}
  <h4>بچه‌ها به‌صورت جداگانه <span class="pill">اختیاری</span></h4>
  <p style="font-size:14px;color:var(--muted);margin:0">برای بچه‌ای که نیاز خاص دارد، اسمش را بنویسید و ویژگی‌هایش را انتخاب کنید تا راهکار مخصوص او را هم بگیرید.</p>
  ${(c.kids||[]).map((k,i)=>`<div class="card" style="background:#fffdf8"><div style="display:flex;gap:8px;align-items:center"><input type="text" data-kidname="${i}" value="${esc(k.name)}" placeholder="اسم کودک"><button class="ghost" style="margin:0" data-kiddel="${i}">✕</button></div>
   <div class="chips">${traitOpts.map(([v,l])=>`<button class="chip ${(k.traits||[]).includes(v)?"on":""}" data-kid="${i}" data-v="${v}">${l}</button>`).join("")}</div></div>`).join("")}
  <button class="ghost" id="kidAdd">➕ افزودن کودک</button>
 </div>
 <button class="go" id="aiPlanBtn" style="width:100%;font-size:17px">✨ طرح درس خلاقانه با هوش مصنوعی</button>
 <button class="ghost" id="planBtn" style="width:100%">📋 طرح درس سریع (بدون اینترنت)</button>
 <div id="planOut">${showPlan?planHTML(c):(c.aiPlan?`<p style="font-size:13px;color:var(--muted);margin:12px 0 0">آخرین طرح درس هوش مصنوعی این کلاس:</p>`+aiPlanHTML(c,c.aiPlan):"")}</div>`;
}

function analysis(c){
 syncSize(c);
 const ageN = c.age==="mix" ? 4 : +c.age;
 const d = DEV[Math.min(Math.max(ageN-3,0),4)];
 const span = c.age==="mix" ? "۵ تا ۱۰" : ({3:"۳ تا ۶",4:"۵ تا ۱۰",5:"۱۰ تا ۱۵",6:"۱۵ تا ۲۰",7:"حدود ۲۰"})[ageN];
 const tr = allTraits(c);
 const sci = [
  `<b>رشد شناختی ${c.age==="mix"?"(سنین مختلط)":d.age}:</b> ${esc(d.mind)}`,
  `<b>رشد زبانی:</b> ${esc(d.lang)}`,
  `<b>مدت تمرکز:</b> بچه‌های این سن معمولاً ${span} دقیقه روی یک فعالیت تمرکز دارند. برای جلسه‌ی ${faN(c.dur)} دقیقه‌ای، فعالیت‌ها را کوتاه و متنوع نگه دارید.`,
  ageN<=6 ? "<b>پیاژه:</b> در مرحله‌ی پیش‌عملیاتی‌اند و با نماد و بازی وانمودی فکر می‌کنند. همه‌چیز را عینی، با وسیله‌ی واقعی و حرکت آموزش دهید." : "<b>پیاژه:</b> در آستانه‌ی عملیات عینی‌اند. منطق با اشیای واقعی، آزمایش و دسته‌بندی را دوست دارند.",
  "<b>ویگوتسکی:</b> فعالیت کمی بالاتر از سطح فعلی بچه‌ها باشد و شما داربست بزنید: اول الگو بدهید، بعد با هم، بعد خودشان.",
  ({zero:"<b>سطح زبان:</b> کاملاً مبتدی‌اند. دوره‌ی سکوت طبیعی است. روی درک شنیداری و پاسخ حرکتی (TPR) تمرکز کنید، نه گفتن.",beg:"<b>سطح زبان:</b> کمی آشنا هستند. عبارت‌های آماده و تکراری (chunks) مثل I like… را تمرین کنید.",mid:"<b>سطح زبان:</b> چند جمله بلدند. سؤال و جواب، قصه‌گویی و جمله‌سازی ساده را شروع کنید."})[c.level]
 ];
 if(c.age==="mix") sci.push("<b>کلاس مختلط:</b> فعالیت‌ها را پله‌ای طراحی کنید. کوچک‌ترها با حرکت و اشاره پاسخ می‌دهند و بزرگ‌ترها با کلمه و جمله. بزرگ‌ترها را «معلم کوچک» کنید.");
 tr.forEach(t=>{ if(TRAITS[t].sci) sci.push(`<b>${TRAITS[t].ic} ${esc(TRAITS[t].fa)}:</b> ${esc(TRAITS[t].sci)}`); });

 let behave = [];
 if(c.size==="large") behave.push("کلاس شلوغ: نشانه‌ی ثابت سکوت داشته باشید، مثل Class, class! – Yes, yes! یا دست بالا. پاسخ گروهی و کر بیشتر، ایستگاه‌های چرخشی در گروه‌های ۴ تا ۶ نفره، و یک دستیار کوچک برای هر گروه.");
 if(c.size==="small") behave.push("کلاس کوچک: هر بچه نوبت بیشتری دارد. از فرصت برای گفتگوی فردی و فعالیت شخصی‌شده استفاده کنید.");
 if(c.size==="mid") behave.push("کلاس متوسط: ترکیب فعالیت‌های کل کلاس با کار دوتایی و گروه‌های ۳ تا ۴ نفره بهترین نتیجه را می‌دهد.");
 behave.push("قانون‌های کلاس کم (۳ یا ۴ قانون) و تصویری باشد و هر جلسه با حرکت مرورشان کنید: Listen, Hands to myself, Be kind.");
 behave.push("رفتار خوب را با جمله‌ی مشخص ببینید (Great listening, Sara!) تا بیشتر تکرار شود.");
 tr.forEach(t=>{ (TRAITS[t].behave||[]).forEach(b=>behave.push(`${TRAITS[t].ic} ${b}`)); });
 behave = uniq(behave);

 const psych = [`<b>نیازهای عاطفی این سن:</b> ${esc(d.needs)}`, `<b>رشد اجتماعی:</b> ${esc(d.social)}`,
  ageN<=5 ? "<b>اریکسون (ابتکار در برابر گناه):</b> به ابتکار بچه‌ها میدان بدهید و سؤال‌های پیاپی را نشانه‌ی رشد ببینید. سرزنش زیاد ترس از امتحان کردن می‌سازد." : "<b>اریکسون (سخت‌کوشی در برابر حقارت):</b> کارهای قابل‌انجام بدهید تا موفقیت را تجربه کنند. مقایسه نکنید و تلاش را تحسین کنید."];
 tr.forEach(t=>{ if(TRAITS[t].psych) psych.push(`<b>${TRAITS[t].ic} ${esc(TRAITS[t].fa)}:</b> ${esc(TRAITS[t].psych)}`); });
 return {sci,behave,psych,ageN};
}

const THEME_META = {
 colors:{en:"colors",book:"Brown Bear, Brown Bear, What Do You See?",bookFa:"خرس قهوه‌ای، خرس قهوه‌ای، چه می‌بینی؟"},
 animals:{en:"animals",book:"Dear Zoo",bookFa:"باغ‌وحش عزیز"},
 fruits:{en:"fruits and food",book:"The Very Hungry Caterpillar",bookFa:"کرم ابریشم خیلی گرسنه"},
 family:{en:"family members",book:"The Family Book (Todd Parr)",bookFa:"کتاب خانواده"},
 body:{en:"body parts",book:"From Head to Toe (Eric Carle)",bookFa:"از سر تا پا"},
 numbers:{en:"numbers 1 to 10",book:"Five Little Monkeys Jumping on the Bed",bookFa:"پنج میمون کوچولو"},
 weather:{en:"weather",book:"Little Cloud (Eric Carle)",bookFa:"ابر کوچولو"},
 clothes:{en:"clothes",book:"Froggy Gets Dressed",bookFa:"قورباغه لباس می‌پوشد"},
 feelings:{en:"feelings and emotions",book:"The Color Monster",bookFa:"هیولای رنگ‌ها"},
 transport:{en:"transportation vehicles",book:"The Little Engine That Could",bookFa:"قطار کوچولویی که توانست"},
 shapes:{en:"shapes",book:"Mouse Shapes",bookFa:"شکل‌های موش"},
 toys:{en:"toys",book:"Where's Spot?",bookFa:"اسپات کجاست؟"}
};
const gsearch = q => "https://www.google.com/search?q=" + encodeURIComponent(q);
const LINKS = {
 mesFlash:["MES English ـ فلش‌کارت چاپی رایگان","https://mes-english.com/flashcards.php"],
 mesOnline:["MES English ـ فلش‌کارت آنلاین (برای کلاس آنلاین)","https://mes-english.com/flashcards/flashcards-online.php"],
 wordwall:["Wordwall ـ ساخت بازی آنلاین","https://wordwall.net/"]
};
const FORMAT_OPTS = [["group","🏫 حضوری گروهی"],["semi","👥 نیمه‌خصوصی"],["private","👤 خصوصی"],["online1","💻 آنلاین خصوصی"],["onlineg","💻 آنلاین گروهی"]];
const COUNT_OPTS = [["1","۱ نفر"],["2-4","۲ تا ۴ نفر"],["5-8","۵ تا ۸ نفر"],["9-12","۹ تا ۱۲ نفر"],["13-20","۱۳ تا ۲۰ نفر"],["20+","بیش از ۲۰ نفر"]];
const isOnline = c => c.format==="online1"||c.format==="onlineg";
const isSolo = c => c.format==="private"||c.format==="online1"||c.count==="1";
function syncSize(c){ const m={"1":"small","2-4":"small","5-8":"mid","9-12":"mid","13-20":"large","20+":"large"}; c.size = m[c.count]||c.size||"mid"; if(isSolo(c)) c.size="small"; }

/* f: کلاس‌هایی که بازی در آن‌ها اجرا می‌شود: g=گروهی، s=نیمه‌خصوصی، p=خصوصی، o=آنلاین */
const GAMES = [
 {k:"swat",t:"مگس‌کش لغت (Swat it!)",f:"gs",age:4,mi:"بدنی",steps:["کارت‌های لغت را روی زمین یا دیوار بچسبانید.","دو بچه با مگس‌کش (یا دست) آماده می‌ایستند.","شما می‌گویید: Swat the…! اولین کسی که کارت درست را بزند، برنده‌ی آن دور است.","نوبت دو نفر بعدی."],vary:"برای کوچک‌ترها رقابت را حذف کنید: همه با هم کارت را پیدا کنند.",mats:["۲ مگس‌کش پلاستیکی تمیز","فلش‌کارت‌ها"]},
 {k:"missing",t:"چی کم شده؟ (What's missing?)",f:"gspo",age:4,mi:"حافظه، دیداری",steps:["۴ تا ۶ کارت را جلوی بچه‌ها بچینید و اسمشان را با هم بگویید.","Close your eyes! یک کارت را بردارید.","Open your eyes! What's missing?","هر بار یک کارت بیشتر کنید."],vary:"آنلاین: کارت‌ها را جلوی دوربین بگیرید یا اسلاید را عوض کنید.",mats:["فلش‌کارت‌ها"]},
 {k:"runtouch",t:"بدو و لمس کن (Run and touch)",f:"gsp",age:3,mi:"بدنی",steps:["کارت‌ها را دور کلاس روی دیوار بچسبانید.","بگویید: Run to the…! / Hop to the…! / Tiptoe to the…!","بچه‌ها به سمت کارت می‌روند و اسمش را بلند می‌گویند.","شکل حرکت را عوض کنید تا هیجان بماند."],vary:"خصوصی: کودک می‌دود و شما با عروسک مسابقه می‌دهید.",mats:["فلش‌کارت‌ها","چسب کاغذی"]},
 {k:"potato",t:"سیب‌زمینی داغ (Hot potato)",f:"g",age:4,mi:"موسیقیایی، میان‌فردی",steps:["بچه‌ها دایره‌وار بنشینند.","یک توپ یا عروسک را با پخش آهنگ دست‌به‌دست کنند.","وقتی آهنگ قطع شد، کسی که توپ دستش است یک کارت برمی‌دارد و اسمش را می‌گوید.","بقیه با هم تکرار کنند."],vary:"برای بچه‌های خجالتی: می‌تواند با یک دوست با هم جواب بدهند.",mats:["توپ نرم یا عروسک","پخش‌کننده‌ی آهنگ","فلش‌کارت‌ها"]},
 {k:"bag",t:"کیسه‌ی رازآلود (Mystery bag)",f:"gspo",age:3,mi:"حسی، کلامی",steps:["وسایل واقعی مربوط به درس را در کیسه‌ی پارچه‌ای بگذارید.","یک بچه دست می‌برد و بدون نگاه لمس می‌کند.","What is it? حدس می‌زند.","درمی‌آورد و همه با هم اسمش را می‌گویند."],vary:"آنلاین: معلم لمس می‌کند و با کلمه‌ی وصفی سرنخ می‌دهد (It's round, it's red…).",mats:["کیسه‌ی پارچه‌ای","۵ تا ۸ وسیله‌ی واقعی مربوط به موضوع"]},
 {k:"bingo",t:"بینگوی تصویری (Picture bingo)",f:"gso",age:5,mi:"منطقی، دیداری",steps:["به هر بچه یک کارت بینگوی ۳ در ۳ تصویری بدهید.","شما اسم یک لغت را می‌گویید و بچه‌ها روی تصویرش مهره می‌گذارند.","اولین کسی که یک ردیف را کامل کرد می‌گوید Bingo!","برنده نقش معلم را می‌گیرد و دور بعد لغت‌ها را می‌گوید."],vary:"برای ۴ ساله‌ها کارت ۲ در ۲.",mats:["کارت بینگو (چاپی)","مهره یا درِ بطری"]},
 {k:"simon",t:"سایمون میگه (Simon says)",f:"gspo",age:4,mi:"بدنی، خودکنترلی",steps:["Simon says touch something…! / Simon says show me a…!","فقط وقتی Simon says گفته شد عمل کنند.","کسی حذف نمی‌شود. اشتباه با خنده.","بعد یک بچه سایمون شود."],vary:"آنلاین: Simon says show me something red from your room!",mats:["هیچ"]},
 {k:"memory",t:"بازی حافظه‌ی جفت‌ها (Memory pairs)",f:"spo",age:5,mi:"منطقی، حافظه",steps:["۴ تا ۶ جفت کارت را پشت‌ورو بچینید.","هر نفر دو کارت برمی‌گرداند و اسمشان را می‌گوید.","اگر جفت بود برمی‌دارد.","نوبت نفر بعد (خصوصی: نوبت عروسک)."],vary:"آنلاین: از Wordwall با الگوی Matching pairs استفاده کنید.",mats:["کارت‌های جفت (دو نسخه چاپ)"]},
 {k:"chairs",t:"صندلی موزیکال لغت",f:"g",age:4,mi:"موسیقیایی، بدنی",steps:["روی هر صندلی یک کارت لغت بگذارید.","با آهنگ دور صندلی‌ها راه بروند.","آهنگ قطع شد: بنشینند و اسم کارت صندلی‌شان را بگویند.","کسی حذف نمی‌شود، فقط کارت‌ها جابه‌جا می‌شود."],vary:"برای بچه‌های پرخاشگر یا تکانشی، قانون «آرام بنشین» را قبلش تمرین کنید.",mats:["صندلی به تعداد بچه‌ها","فلش‌کارت‌ها","آهنگ"]},
 {k:"puppet",t:"عروسک سؤال‌پیچ (Puppet asks)",f:"spo",age:3,mi:"کلامی، میان‌فردی",steps:["عروسک «فقط انگلیسی بلد است» و همه‌چیز را اشتباه می‌گوید: Is this a banana? (در حالی که سیب است)","کودک درستش می‌کند: No! It's an apple!","عروسک تشکر می‌کند و دوباره اشتباه می‌کند.","کودک به عروسک یاد می‌دهد."],vary:"بهترین بازی برای کلاس خصوصی، چون عروسک نقش هم‌کلاسی را بازی می‌کند.",mats:["عروسک دستی"]},
 {k:"hunt",t:"گنج‌یابی (Treasure hunt)",f:"gsp",age:4,mi:"فضایی، بدنی",steps:["کارت‌ها یا وسایل را در کلاس قایم کنید.","Find the…! بچه‌ها می‌گردند.","وقتی پیدا کردند، می‌گویند: I found the…!","سخت‌ترش کنید: It's under / on / in the…"],vary:"گروهی: تیم‌های دو نفره.",mats:["وسایل یا کارت‌ها برای قایم کردن"]},
 {k:"freeze",t:"رقص و ایست با لغت (Freeze and name)",f:"gspo",age:3,mi:"موسیقیایی، خودکنترلی",steps:["آهنگ پخش کنید تا برقصند.","آهنگ را قطع کنید و یک کارت نشان دهید: Freeze! What's this?","همه با هم اسمش را می‌گویند.","دوباره آهنگ."],vary:"آنلاین هم عالی کار می‌کند.",mats:["آهنگ","فلش‌کارت‌ها"]},
 {k:"mime",t:"ادا و حدس (Mime and guess)",f:"gspo",age:4,mi:"بدنی، میان‌فردی",steps:["یک بچه کارتی را مخفیانه می‌بیند.","بدون حرف ادایش را درمی‌آورد.","بقیه حدس می‌زنند: Is it a…?","حدس‌زننده‌ی درست، نفر بعدی است."],vary:"خصوصی: نوبتی با معلم.",mats:["فلش‌کارت‌ها"]},
 {k:"ball",t:"توپ را بینداز و جواب بده (Ball toss)",f:"gs",age:4,mi:"بدنی، کلامی",steps:["دایره بایستند.","توپ را با یک سؤال بیندازید: Do you like…? / What's this?","گیرنده جواب می‌دهد و توپ را با همان سؤال برای نفر بعد می‌اندازد."],vary:"برای کوچک‌ترها توپ را بغلتانید.",mats:["توپ نرم"]},
 {k:"homehunt",t:"گنج‌یابی در خانه (Bring me!)",f:"o",age:3,mi:"بدنی، طبیعت‌گرا",steps:["بگویید: Bring me something red! / Find a toy!","بچه‌ها ۳۰ ثانیه وقت دارند از خانه چیزی بیاورند.","جلوی دوربین نشان می‌دهند: It's a…!","همه تحسینش می‌کنند."],vary:"محبوب‌ترین بازی کلاس آنلاین؛ پیش از کلاس به والدین خبر بدهید.",mats:["هیچ (وسایل خانه‌ی بچه‌ها)"]}
];

const MULTI = ["swat","potato","chairs","ball","bingo"];

function formatAdvice(c){
 const a=[];
 if(isOnline(c)){
  a.push("کلاس آنلاین را کوتاه‌تر بگیرید: برای ۳ تا ۵ ساله‌ها ۲۰ تا ۳۰ دقیقه کافی است و بیشتر از آن تمرکز را از دست می‌دهند.");
  a.push("برای ۳ و ۴ ساله‌ها یکی از والدین کنار بچه بنشیند، ولی جواب ندهد.");
  a.push("قبل از کلاس فهرست وسایل خانگی لازم را برای والدین بفرستید (در بخش «پیام برای والدین» آماده است).");
