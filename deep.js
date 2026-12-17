/* Extended original instruction, contextual examples, and active sentence building. */
function deepen(id,method,examples,challenge,clue){
 const l=lessons.find(x=>x.id===id);if(!l)throw Error(id);
 l.deep={method,examples:examples.map(([sentence,translation,why])=>({sentence,translation,why})),challenge,clue};
}
deepen("sentence",[
"در سؤال Structure ابتدا جمله را بدون جای خالی بخوان و فعل‌های صرف‌شده را پیدا کن. be, have, do یا یک modal که همراه فعل است، معمولاً نشان می‌دهد آن بند فعل دارد؛ -ing، مصدر و V3 بدون کمکی، عموماً به تنهایی نقش فعل اصلی ندارند.",
"بعد، گروه‌های اضافی (of..., in..., with...) و جمله‌واره‌های وصفی را موقتاً داخل پرانتز بگذار. هسته‌ای که فعل را کنترل می‌کند معمولاً اسم یا ضمیر پیش از آن‌هاست. یک جمله مستقل دست‌کم باید یک بند کامل داشته باشد.",
"اگر فعل موجود است ولی فاعل نیست، گزینه اسمی را بررسی کن. اگر فاعل هست ولی فعل نیست، فعل صرف‌شده لازم است. اگر هر دو حاضرند، گزینه توصیفی، حرف ربط یا متمم را براساس جایگاه انتخاب کن."
],[
["The quality of these products has improved.","کیفیت این محصولات بهتر شده است.","هسته فاعل quality است؛ has improved فعل کامل."],
["The students studying in the library need more time.","دانشجویانی که در کتابخانه درس می‌خوانند به وقت بیشتری نیاز دارند.","studying گروه وصفی است؛ need فعل اصلی."],
["The report that the engineer prepared was accurate.","گزارشی که مهندس تهیه کرد دقیق بود.","prepared در بند وصفی و was در بند اصلی است."]
],"The findings of the study were reliable.","هسته فاعل جمع است؛ بقیه عبارت وابسته به آن است.");
deepen("agreement",[
"توافق را روی هسته فاعل بررسی کن، نه آخرین اسم نزدیک فعل. عبارت‌های اضافه‌ای مثل of the participants و along with the staff تعداد دستوری فاعل را عوض نمی‌کنند.",
"each، every، one of، either و neither در ساختارهای معمول رسمی مفردند؛ در ترکیب either...or یا neither...nor فعل غالباً با نزدیک‌ترین فاعل توافق می‌کند. A number of + plural معمولاً جمع و the number of + plural مفرد است.",
"در there is/are اسم بعد از فعل اهمیت دارد. در فاعل‌های مرکب با and معمولاً فعل جمع، اما نام یک واحد یا مفهوم واحد ممکن است مفرد باشد."
],[
["The list of references is complete.","فهرست منابع کامل است.","list مفرد؛ references گمراه‌کننده است."],
["A number of students have submitted their essays.","تعدادی از دانشجویان مقاله‌هایشان را تحویل داده‌اند.","a number of + plural → have."],
["The number of students has increased.","تعداد دانشجویان بیشتر شده است.","the number به تعداد مفرد اشاره دارد."]
],"Each of the participants has a certificate.","each هسته مفرد است.");
deepen("fragments",[
"بند مستقل می‌تواند به‌تنهایی یک جمله باشد؛ بند وابسته با because، although، when، if و مانند آن به بند اصلی نیاز دارد. وجود فاعل و فعل در بند وابسته به‌تنهایی جمله را کامل نمی‌کند.",
"اگر دو بند مستقل داری، از نقطه‌ویرگول یا حرف ربط هم‌پایه مناسب استفاده کن. قیدهایی مانند however و therefore به‌تنهایی دو بند مستقل را با ویرگول وصل نمی‌کنند.",
"در تست، ابتدا مرز بندها را تعیین کن و سپس حرف ربط را از روی رابطه معنا (علت، زمان، تضاد، نتیجه) انتخاب کن."
],[
["Although the sample was small, the results were useful.","با وجود کوچک بودن نمونه، نتایج مفید بودند.","بند وابسته + بند اصلی."],
["The data were incomplete; therefore, the study was repeated.","داده‌ها ناقص بود؛ بنابراین مطالعه تکرار شد.","دو بند مستقل با نقطه‌ویرگول."],
["When the temperature rose, the pressure increased.","وقتی دما بالا رفت، فشار افزایش یافت.","when بند زمانی وابسته را آغاز می‌کند."]
],"Because the equipment failed, the test was postponed.","because به یک بند اصلی بعد از خود نیاز دارد.");
deepen("wordorder",[
"ترتیب خبری معمولاً Subject + Verb + Object است. قید تکرار پیش از فعل اصلی و پس از be می‌آید؛ قید حالت معمولاً بعد از فعل یا مفعول قرار می‌گیرد.",
"در سؤال مستقیم وارونگی داریم، اما بعد از عباراتی مثل I wonder، Do you know و Could you explain، بخش پرسشیِ غیرمستقیم ترتیب عادی فاعل و فعل را حفظ می‌کند.",
"صفت قبل از اسم می‌آید؛ در گروه اسمی چندجزئی، اسم اصلی معمولاً آخر قرار می‌گیرد. موقعیت هر کلمه را بر اساس نقش آن، نه ترجمه فارسی، مشخص کن."
],[
["The laboratory is usually open on Fridays.","آزمایشگاه معمولاً جمعه‌ها باز است.","usually بعد از be."],
["She explained why the machine stopped.","او توضیح داد چرا دستگاه متوقف شد.","why the machine stopped، بدون وارونگی."],
["The researcher analyzed the results carefully.","پژوهشگر نتایج را با دقت تحلیل کرد.","carefully قید حالت پس از مفعول."]
],"Could you tell me where the library is?","در پرسش غیرمستقیم ترتیب subject + verb است.");
deepen("objects",[
"مفعول مستقیم آن چیزی است که عمل بر آن انجام می‌شود یا منتقل می‌شود. مفعول غیرمستقیم اغلب گیرنده است. give، send، show و offer می‌توانند گیرنده را پیش از شیء بگیرند.",
"همه افعال دو ساختار را نمی‌پذیرند؛ explain، describe و introduce معمولاً ساختار خاص خود را دارند. explain the problem to me درست است، نه explain me the problem.",
"مکمل مفعول اسم یا صفتی است که وضعیت مفعول را توصیف می‌کند: make the process easier. easier ویژگی process است، نه قید فعل make."
],[
["The professor sent us the article.","استاد مقاله را برای ما فرستاد.","us گیرنده و the article مفعول مستقیم."],
["Please describe the procedure to the class.","لطفاً فرایند را برای کلاس توضیح بده.","describe + thing + to + person."],
["The new design made the room brighter.","طراحی جدید اتاق را روشن‌تر کرد.","brighter مکمل مفعول room."]
],"The manager explained the decision to the employees.","explain + شیء + to + گیرنده.");
deepen("present",[
"حال ساده برای واقعیت، عادت، برنامه ثابت و حالت پایدار است. در مثبت فقط سوم‌شخص مفرد -s/-es می‌گیرد؛ در منفی و سوالی does این نشانه را بر عهده می‌گیرد.",
"افعال حالتی مانند know، believe، own و understand اغلب برای معنای حالتی در simple استفاده می‌شوند. برخی افعال بسته به معنا می‌توانند استمراری هم باشند: I think (نظر)، I am thinking (تفکر در حال انجام).",
"قیدهایی مثل usually، every week و generally راهنما هستند، اما معنا مهم‌تر از کلیدواژه است."
],[
["Water freezes at zero degrees Celsius under standard conditions.","آب در شرایط استاندارد در صفر درجه سانتی‌گراد یخ می‌زند.","واقعیت علمی؛ freezes."],
["She does not agree with the conclusion.","او با نتیجه‌گیری موافق نیست.","بعد از does not فعل agree پایه."],
["The class starts at nine every Monday.","کلاس هر دوشنبه ساعت نه شروع می‌شود.","برنامه تکراری."]
],"The machine operates automatically every morning.","سوم شخص مفرد + عمل تکراری.");
deepen("past",[
"گذشته ساده رویداد پایان‌یافته را در یک زمان گذشته بیان می‌کند. منفی و پرسشی با did ساخته می‌شود و فعل دوم پایه می‌ماند.",
"گذشته استمراری فعالیتی در حال انجام در یک نقطه گذشته است. وقتی رویداد کوتاهی فعالیت پس‌زمینه را قطع می‌کند، ترکیب was/were + ing و V2 طبیعی است.",
"زمان‌های گذشته را با خط زمانی حل کن: رویداد در جریان پیش از لحظه قطع آغاز شده؛ رویداد کوتاه در همان لحظه رخ می‌دهد. while و when به تنهایی تعیین‌کننده نیستند."
],[
["The researchers published the results in 2019.","پژوهشگران نتایج را در ۲۰۱۹ منتشر کردند.","زمان گذشته مشخص؛ published."],
["I was reading when the lights went out.","داشتم می‌خواندم که چراغ‌ها خاموش شدند.","پس‌زمینه + رویداد کوتاه."],
["Did they collect enough samples?","آیا نمونه کافی جمع‌آوری کردند؟","did + collect؛ نه collected."]
],"The technicians were working when the alarm sounded.","عمل در جریان + رویداد گذشته.");
deepen("irregular",[
"V1 شکل پایه، V2 گذشته ساده و V3 قسمت سوم فعل است. بسیاری از دام‌های آزمونی در واقع انتخاب میان V2 و V3 هستند، نه انتخاب زمان.",
"وقتی have/has/had قبل از فعل دیدی، V3 را بررسی کن. وقتی be برای مجهول آمده، نیز V3 لازم است. بعد از modal و did، V1 را انتخاب کن.",
"افعال rise و raise، lie و lay را از نظر مفعول هم بشناس: rise بی‌مفعول و raise مفعول‌پذیر است؛ lie (دراز کشیدن) با lay (گذاشتن چیزی) فرق دارد."
],[
["The water rose after the storm.","آب بعد از طوفان بالا آمد.","rise–rose–risen؛ گذشته ساده."],
["The data have been taken from several sources.","داده‌ها از چند منبع گرفته شده‌اند.","take–took–taken؛ perfect passive."],
["She laid the document on the desk.","او سند را روی میز گذاشت.","lay–laid–laid؛ فعل متعدی."]
],"The researchers have chosen a new method.","بعد از have باید V3 فعل choose بیاید.");
deepen("future",[
"will برای پیش‌بینی یا تصمیم لحظه‌ای و be going to برای قصد یا پیش‌بینی بر اساس نشانه فعلی رایج است؛ در بافت واقعی همپوشانی دارند.",
"Future continuous نتیجه یک عمل در حال انجام در زمان آینده و future perfect تکمیل تا نقطه مشخص آینده را نشان می‌دهد. by tomorrow اغلب با future perfect همراه است، ولی معنا را بررسی کن.",
"در بندهای قیدی زمان و شرط واقعی آینده، after، before، until، when و as soon as معمولاً present simple می‌آید؛ will در بند اصلی قرار می‌گیرد."
],[
["By Friday, the team will have finished the analysis.","تا جمعه تیم تحلیل را تمام کرده خواهد بود.","تکمیل تا یک زمان آینده."],
["At noon tomorrow, we will be taking the test.","فردا ظهر در حال آزمون دادن خواهیم بود.","عمل در جریان در زمان آینده."],
["I will call you as soon as I arrive.","به‌محض رسیدنم تماس می‌گیرم.","arrive حال ساده در بند زمانی آینده."]
],"We will leave when the meeting ends.","در بند when مربوط به آینده، present simple.");
deepen("continuous",[
"استمراری توجه را روی فرایند در جریان یا وضعیت موقتی می‌گذارد: be + V-ing. خود be زمان و شخص را نشان می‌دهد.",
"Present continuous برای اکنون/دوره موقت، past continuous برای گذشته در جریان و future continuous برای لحظه آینده در جریان است.",
"در مجهول استمراری یک be دیگر به صورت being می‌آید: is being repaired. مراقب باش فعل ing را با V3 یا شکل پایه اشتباه نگیری."
],[
["The students are preparing for the final exam.","دانشجویان در حال آماده‌شدن برای آزمون‌اند.","حال استمراری."],
["The bridge is being repaired this week.","پل این هفته در حال تعمیر است.","مجهول استمراری."],
["At that time, the river was rising quickly.","آن زمان رودخانه به‌سرعت بالا می‌آمد.","گذشته استمراری."]
],"The engineers are testing the new equipment.","be با فاعل جمع + فعل ing.");
deepen("perfect",[
"حال کامل گذشته را به اکنون مرتبط می‌کند: تجربه، نتیجه فعلی یا بازه ناتمام. گذشته ساده به زمان پایان‌یافته مشخص اشاره دارد؛ last year معمولاً past simple است.",
"گذشته کامل نشان می‌دهد کدام عمل قبل از رویداد گذشته دیگری رخ داده. اگر فقط یک عمل گذشته داری، معمولاً past simple کافی است.",
"since نقطه آغاز و for مدت است. هر دو می‌توانند با بازه تا اکنون به کار بروند؛ توجه کن که perfect با V3 ساخته می‌شود."
],[
["We have completed three chapters so far.","تا اینجا سه فصل را تمام کرده‌ایم.","so far بازه تا حال."],
["She lived there for two years before moving.","او پیش از نقل مکان دو سال آنجا زندگی کرد.","بازه گذشته تمام شده؛ past simple."],
["The class had started before I arrived.","پیش از رسیدن من کلاس شروع شده بود.","عمل قدیمی‌تر past perfect."]
],"The team has completed the first stage.","ارتباط نتیجه گذشته با حال، have/has + V3.");
deepen("perfectcontinuous",[
"perfect continuous طول یا تداوم یک فعالیت را تا نقطه مرجع برجسته می‌کند: have/has/had/will have + been + V-ing.",
"حال کامل استمراری از گذشته تا اکنون؛ گذشته کامل استمراری تا نقطه‌ای در گذشته؛ آینده کامل استمراری تا نقطه‌ای در آینده است.",
"اگر بر تعداد یا نتیجه کامل‌شده تأکید داری، perfect ساده مناسب‌تر است. I have written three pages نتیجه، I have been writing for an hour مدت."
],[
["I have been studying for two hours.","دو ساعت است دارم مطالعه می‌کنم.","تداوم تا حال."],
["They had been waiting for an hour when the bus arrived.","یک ساعت منتظر بودند که اتوبوس رسید.","تداوم تا گذشته."],
["By June she will have been working here for five years.","تا ژوئن پنج سال می‌شود که اینجا کار کرده است.","تداوم تا آینده."]
],"The researchers have been collecting samples since May.","since نقطه شروعِ فعالیت مستمر است.");
deepen("tensecontrast",[
"اول نقطه مرجع را مشخص کن: گذشته پایان‌یافته، اکنون یا آینده. سپس بپرس آیا عمل کامل، در جریان، عادت یا مقدم بر عمل دیگری است. فقط حفظ علامت‌زمان کافی نیست.",
"وقتی تاریخ گذشته صریح داری، present perfect معمولاً انتخاب درست نیست؛ وقتی so far، ever since و up to now بازه ناتمام را می‌سازند، perfect محتمل است.",
"در متن علمی، زمان فعل یک بند ممکن است عوض شود؛ اگر واقعیت عمومی بعد از گزارش گذشته بیان شده، present simple می‌تواند طبیعی باشد."
],[
["The project began in 2020 and has continued ever since.","پروژه در ۲۰۲۰ شروع شد و از آن زمان ادامه داشته.","began رویداد مشخص؛ has continued بازه تا حال."],
["The data had been checked before publication.","داده‌ها پیش از انتشار بررسی شده بودند.","مجهول past perfect."],
["The scientist explained that water expands when it freezes.","دانشمند توضیح داد که آب هنگام یخ‌زدن منبسط می‌شود.","فعل گزارش گذشته، واقعیت علمی حال."]
],"The project began in January and has continued since then.","دو نقطه مرجع متفاوتِ گذشته و تا اکنون.");
deepen("passive",[
"ابتدا تشخیص بده فاعل کار را انجام می‌دهد یا عمل روی آن انجام می‌شود. در مجهول، مفعول فعال به فاعل تبدیل می‌شود و عامل عمل می‌تواند با by بیاید یا حذف شود.",
"زمان را روی be یا فعل کمکی نگه دار، سپس V3 را بیاور: is analyzed، was analyzed، is being analyzed، has been analyzed، had been analyzed، will be analyzed، must be analyzed.",
"فعل لازم مانند arrive و happen معمولاً مفعول مستقیم ندارد، پس به‌طور معمول مجهول نمی‌شود. در تست، وجود by یا عامل انجام‌دهنده نشانه مفید اما ضروری نیست."
],[
["The samples were collected by the technicians.","نمونه‌ها توسط متخصصان جمع‌آوری شدند.","past simple passive."],
["The report has already been submitted.","گزارش قبلاً ارسال شده است.","present perfect passive."],
["The equipment must be inspected regularly.","تجهیزات باید مرتب بازرسی شود.","modal + be + V3."]
],"The results will be published next month.","مجهول آینده: will + be + V3.");
deepen("modals",[
"modalهای مرکزی مانند can، could، may، might، must، should، will و would پس از خود V1 می‌خواهند و برای سوم شخص -s نمی‌گیرند.",
"modal + have + V3 برداشت یا ارزیابی درباره گذشته است: should have done (بهتر بود انجام می‌داد)، might have done (ممکن است انجام داده باشد).",
"در مجهول modal + be + V3 و برای گذشته مجهول modal + have been + V3 استفاده می‌شود."
],[
["She can solve the problem.","او می‌تواند مسئله را حل کند.","can + V1."],
["They might have missed the deadline.","ممکن است مهلت را از دست داده باشند.","might + have + V3."],
["The forms should be signed by all participants.","فرم‌ها باید توسط همه شرکت‌کنندگان امضا شوند.","modal passive."]
],"Every applicant must complete the form.","must هرگز to یا -s نمی‌گیرد.");
deepen("conditionals",[
"نوع صفر واقعیت/قاعده عمومی، نوع اول احتمال واقعی آینده، نوع دوم موقعیت فرضی حال یا آینده، و نوع سوم فرض خلاف واقع گذشته را نشان می‌دهد.",
"ساختارهای رایج: If + present, present/will؛ If + past, would + V1؛ If + had + V3, would have + V3. اگر نتیجه مربوط به حال و شرط مربوط به گذشته است، mixed conditional می‌تواند درست باشد.",
"unless معادل if not است؛ دو منفی غیرضروری نساز. در فرض رسمی با be، were برای همه اشخاص ممکن است به کار رود."
],[
["If the temperature drops below zero, water may freeze.","اگر دما زیر صفر برود آب ممکن است یخ بزند.","شرط محتمل."],
["If I were you, I would review the rules.","اگر جای تو بودم قواعد را مرور می‌کردم.","فرض حال؛ were."],
["If they had tested the device, they would have found the fault.","اگر دستگاه را آزمایش کرده بودند عیب را پیدا کرده بودند.","گذشته خلاف واقع."]
],"If the researchers had collected more data, they would have reached a clearer conclusion.","شرط سوم؛ had + V3 و would have + V3.");
deepen("subjunctive",[
"بعد از افعال پیشنهاد، الزام و درخواست مانند recommend، suggest، demand و insist (در معنای الزام) در انگلیسی رسمی آمریکایی that + subject + V1 رایج است.",
"ساختار It is essential/important/necessary that + subject + V1 نیز وجه التزامی دارد. در مجهول، be + V3 می‌آید؛ زمان فعل قبلی شکل پایه را تغییر نمی‌دهد.",
"همه that-clauseها التزامی نیستند. He said that she works here یک گزارش/واقعیت است، اما He recommended that she work here پیشنهاد است."
],[
["The committee suggested that he apply again.","کمیته پیشنهاد کرد دوباره درخواست بدهد.","apply بدون s."],
["It is vital that the machine be repaired.","ضروری است دستگاه تعمیر شود.","وجه التزامی مجهول."],
["The rules require that each member attend.","قواعد ملزم می‌کنند هر عضو حاضر شود.","attend در شکل پایه."]
],"The doctor recommended that she rest for a week.","پس از recommended that فعل پایه.");
deepen("gerundinf",[
"gerund شکل -ing است که نقش اسمی دارد؛ infinitive با to + V1 ساخته می‌شود. انتخاب آن‌ها به فعل قبل یا جایگاه دستوری وابسته است.",
"بعد از حرف اضافه از noun/gerund استفاده کن: interested in learning، responsible for checking. در look forward to و be accustomed to، to حرف اضافه است، نه نشانه مصدر.",
"برای فعل‌هایی مثل stop، remember و try هر دو الگو با تفاوت معنا ممکن‌اند. stop smoking یعنی ترک سیگار؛ stop to smoke یعنی توقف برای سیگارکشیدن."
],[
["He avoided answering the question.","او از پاسخ‌دادن به سؤال اجتناب کرد.","avoid + gerund."],
["They decided to repeat the experiment.","تصمیم گرفتند آزمایش را تکرار کنند.","decide + infinitive."],
["She is looking forward to meeting the professor.","او مشتاق دیدار استاد است.","to حرف اضافه + meeting."]
],"The team is interested in improving the model.","بعد از حرف اضافه in شکل ing.");
deepen("causative",[
"در make/let/have + person + V1، شخص دوم عمل را انجام می‌دهد. get + person + to V1 لازم دارد. این تفاوت از دام‌های پرکاربرد است.",
"have/get + thing + V3 یعنی ترتیب داده‌ای کاری روی آن چیز انجام شود: have the car repaired. تمرکز روی نتیجه است، نه انجام‌دهنده.",
"در مجهول make، to به ساختار برمی‌گردد: were made to wait. فعل‌های ادراکی see/hear/watch می‌توانند V1 برای عمل کامل یا ing برای فعالیت در جریان بگیرند."
],[
["The teacher let the students use a dictionary.","معلم اجازه داد دانشجویان از فرهنگ استفاده کنند.","let + object + V1."],
["We had the printer repaired.","پرینتر را دادیم تعمیر کنند.","have + thing + V3."],
["The manager got his assistant to call the client.","مدیر از دستیار خواست با مشتری تماس بگیرد.","get + person + to V."]
],"The professor made the students rewrite the essay.","make + مفعول + فعل پایه بدون to.");
deepen("participles",[
"V-ing در ساختار وصفی فعال، عمل یا علت حالت را نشان می‌دهد؛ V3 در ساختار وصفی مجهول اغلب متأثر از عمل است. صفت‌های -ing/-ed نیز همین تفاوت را در احساسات دارند.",
"در reduced phrase مثل students waiting outside، waiting اسم students را توصیف می‌کند. در samples collected yesterday، collected معنای مجهول دارد.",
"در عبارت آغاز جمله، فاعلِ منطقی عبارت وصفی باید با فاعل اصلی سازگار باشد؛ هنگام حل تست بپرس چه کسی عمل ing را انجام می‌دهد."
],[
["The lecture was fascinating.","سخنرانی جذاب بود.","lecture ایجادکننده جذابیت است."],
["The students were fascinated by the lecture.","دانشجویان مجذوب سخنرانی شدند.","students دریافت‌کننده احساس."],
["The equipment manufactured abroad is expensive.","تجهیزاتی که خارج ساخته شده گران است.","V3 عبارت وصفی مجهول."]
],"The students taking the course need to practice daily.","عبارت taking the course فاعل را توصیف می‌کند.");
deepen("nouns",[
"اسم شمارش‌پذیر مفرد معمولاً determiner لازم دارد (a/an/the/my/this) و جمع آن -s یا جمع بی‌قاعده می‌گیرد. اسم غیرشمارش‌پذیر معمولاً article a/an و جمع نمی‌گیرد.",
"برای اندازه‌گیری یا شمارش اسامی غیرشمارش‌پذیر، از واحدها استفاده کن: a piece of advice، two pieces of equipment، a glass of water.",
"برخی اسم‌ها بسته به معنی شمارش‌پذیر/غیرشمارش‌پذیرند (paper، experience، work). در آزمون از بافت جمله کمک بگیر."
],[
["The laboratory needs new equipment.","آزمایشگاه به تجهیزات جدید نیاز دارد.","equipment غیرقابل شمارش."],
["The experiments produced several useful results.","آزمایش‌ها چند نتیجه مفید ایجاد کردند.","results شمارش‌پذیر جمع."],
["The teacher gave me a piece of advice.","معلم یک توصیه به من کرد.","piece واحد شمارش advice."]
],"The equipment is stored in the laboratory.","equipment اسم معمولاً غیرشمارش‌پذیر و مفرد است.");
deepen("articles",[
"اسم مفرد شمارش‌پذیر بدون determiner معمولاً ناقص است. a/an برای مورد نامعین؛ the برای مورد مشخص از متن، یگانه یا پیش‌تر معرفی‌شده.",
"حرف تعریف از روی تلفظ انتخاب می‌شود: a university، an hour. اسم غیرشمارش‌پذیر و جمع عمومی غالباً بدون article می‌آیند؛ the می‌تواند آن‌ها را مشخص کند.",
"ساختارهای first، only، superlative و اسم مکان‌های مشخص ممکن است the لازم داشته باشند، مگر determiner دیگری مثل my یا John's از قبل حاضر باشد."
],[
["He is an honest researcher.","او پژوهشگری صادق است.","honest صدای واکه در ابتدا."],
["The first chapter introduces the problem.","فصل اول مسئله را معرفی می‌کند.","the first."],
["Scientists need reliable information.","دانشمندان به اطلاعات معتبر نیاز دارند.","جمع و اسم غیرشمارش‌پذیر عمومی بدون article."]
],"She is a university student.","university با صدای y آغاز می‌شود.");
deepen("quantifiers",[
"many، several و (a) few با اسم شمارش‌پذیر جمع؛ much، (a) little با اسم غیرشمارش‌پذیر؛ some، any، a lot of و enough با هر دو گروه ممکن‌اند.",
"few/little بار منفی دارند (اندک، ناکافی)، ولی a few/a little مقدار اندک مثبت را نشان می‌دهند. تفاوت معنا در گزینه‌ها مهم است.",
"each و every قبل از اسم مفرد می‌آیند؛ all و both با جمع؛ less برای مقدار غیرشمارش‌پذیر و fewer برای تعداد در زبان رسمی."
],[
["Few students finished the task.","تعداد کمی از دانشجویان تکلیف را تمام کردند.","few مقدار کم با تأکید منفی."],
["There is a little water left.","کمی آب باقی مانده است.","a little با اسم غیرشمارش‌پذیر."],
["Fewer errors were found this time.","این بار خطاهای کمتری پیدا شدند.","fewer + plural count."]
],"There are many useful examples in this lesson.","many با examples جمع.");
deepen("pronouns",[
"ضمیرهای فاعلی (I/he/she/we/they)، مفعولی (me/him/her/us/them)، صفت ملکی (my/his/her/our/their)، ضمیر ملکی مستقل (mine/hers/ours/theirs) و انعکاسی را از نقش جمله تشخیص بده.",
"پس از حرف اضافه از ضمیر مفعولی استفاده کن. قبل از اسم صفت ملکی و به جای گروه ملکی ضمیر ملکی مستقل به کار می‌رود.",
"مرجع ضمیر باید روشن و از نظر تعداد و شخص سازگار باشد. در انگلیسی امروز they مفرد برای شخص با جنسیت نامشخص هم به کار می‌رود؛ به سبک رسمی و مرجع جمله توجه کن."
],[
["The student submitted her assignment.","دانشجو تکلیفش را تحویل داد.","her صفت ملکی."],
["The supervisor spoke to them.","سرپرست با آن‌ها صحبت کرد.","them مفعولی پس از to."],
["We completed the work ourselves.","کار را خودمان تکمیل کردیم.","ourselves انعکاسی/تأکیدی."]
],"The students prepared their reports independently.","their صفت ملکی قبل از reports.");
deepen("adjadverb",[
"صفت اسم یا ضمیر را توصیف می‌کند و بعد از افعال ربطی مانند be، seem، become، appear و feel در نقش مکمل می‌آید.",
"قید می‌تواند فعل، صفت، قید دیگر یا کل جمله را توصیف کند. بسیاری از قیدها -ly دارند، اما fast، hard و well استثناهای مهم هستند.",
"hard و hardly، late و lately، near و nearly معنی‌های متفاوت دارند. ابتدا نقش را تشخیص بده، سپس معنا را آزمایش کن."
],[
["The measurements are accurate.","اندازه‌گیری‌ها دقیق‌اند.","accurate صفت بعد از be."],
["The instrument measures pressure accurately.","ابزار فشار را با دقت اندازه می‌گیرد.","accurately قید فعل measures."],
["The machine hardly works.","دستگاه به‌سختی/تقریباً اصلاً کار نمی‌کند.","hardly به معنای almost not است."]
],"The researcher carefully examined the samples.","carefully قید حالت توصیف examined.");
deepen("wordforms",[
"از جای خالی نقش را تشخیص بده: بعد از determiner اغلب اسم؛ پیش از اسم اغلب صفت؛ بعد از فاعل فعل صرف‌شده؛ برای شیوه انجام عمل قید.",
"پسوندها سرنخ‌اند: -tion/-ment/-ness اسم، -al/-ive/-able صفت، -ly اغلب قید. ولی استثناهایی مانند friendly (صفت) وجود دارند.",
"خانواده کلمه را به صورت چهارگانه یاد بگیر: analyze/analysis/analytical/analytically؛ differ/difference/different/differently."
],[
["The analysis was conducted carefully.","تحلیل با دقت انجام شد.","analysis اسم."],
["The results differ considerably.","نتایج به میزان قابل توجهی متفاوت‌اند.","differ فعل و considerably قید."],
["The method is scientifically valid.","روش از نظر علمی معتبر است.","scientifically قید توصیف valid."]
],"The accuracy of the instrument is essential.","بعد از the و قبل از of به اسم نیاز داریم.");
deepen("comparison",[
"برای مقایسه دو مورد، -er یا more/less + صفت و than؛ برای برترین در مجموعه معمولاً the + -est/most/least. صفت‌های بی‌قاعده good/better/best و bad/worse/worst را بشناس.",
"در as ... as، شکل ساده صفت لازم است. intensifierهایی مثل much، far، slightly می‌توانند comparative را تقویت یا تضعیف کنند.",
"دو طرف مقایسه باید قابل مقایسه باشند. به جای مقایسه climate با city، از that of استفاده کن. more better و less denser دو نشان مقایسه و نادرست‌اند."
],[
["This method is more accurate than the previous one.","این روش از قبلی دقیق‌تر است.","more + adjective + than."],
["The climate here is warmer than that of the north.","اقلیم اینجا گرم‌تر از اقلیم شمال است.","that جایگزین climate."],
["This is one of the most important findings.","این یکی از مهم‌ترین یافته‌هاست.","one of + superlative + plural."]
],"The new model is more efficient than the old one.","مقایسه دو مدل با more ... than.");
deepen("prepositions",[
"حروف اضافه از نظر کاربرد زمانی/مکانی و collocation دسته‌بندی می‌شوند. at نقطه، on روز/سطح، in ماه/سال/فضای بزرگ‌تر؛ from ... to بازه آغاز و پایان.",
"ترکیب‌ها را یکجا یاد بگیر: depend on، consist of، responsible for، capable of، interested in، similar to، related to.",
"بعد از حرف اضافه اسم، ضمیر مفعولی یا gerund می‌آید. because و although بند کامل، because of و despite گروه اسمی می‌گیرند."
],[
["The meeting begins at ten on Monday.","جلسه دوشنبه ساعت ده آغاز می‌شود.","at ساعت، on روز."],
["The results depend on the sample size.","نتایج به اندازه نمونه بستگی دارد.","depend on."],
["The team succeeded in solving the problem.","تیم در حل مسئله موفق شد.","in + V-ing."]
],"The report is based on reliable evidence.","عبارت based on.");
deepen("coordinators",[
"حروف ربط هم‌پایه (for, and, nor, but, or, yet, so) عناصر هم‌سطح یا بندهای مستقل را وصل می‌کنند. نوع رابطه را تعیین کن: and افزودن، but/yet تضاد، so نتیجه، or انتخاب.",
"بعد از دو بند مستقل معمولاً comma + coordinator درست است؛ ویرگول تنها کافی نیست. در عبارت‌های کوتاه هم‌پایه، لزوماً ویرگول لازم نیست.",
"در فهرست هم‌پایه، شکل دستوری اجزا را موازی نگه دار و از رابط‌های دوگانه نامناسب مثل although ... but اجتناب کن."
],[
["The instrument is small but powerful.","ابزار کوچک اما قدرتمند است.","دو صفت هم‌پایه."],
["The data were lost, so we repeated the test.","داده‌ها از بین رفتند، پس آزمایش را تکرار کردیم.","نتیجه با so."],
["You can submit the report today or tomorrow.","می‌توانی گزارش را امروز یا فردا تحویل بدهی.","دو زمان جایگزین."]
],"The experiment was difficult, but the team completed it.","دو بند مستقل با رابطه تضاد.");
deepen("subordinators",[
"حرف ربط وابسته‌ساز مانند because، although، while، when و if یک بند وابسته با subject + verb می‌سازد. بند اصلی برای جمله کامل لازم است.",
"because of، due to، despite و in spite of معمولاً گروه اسمی/gerund می‌خواهند. به ساختار بعد از جای خالی نگاه کن: اگر فعل صرف‌شده دارد، conjunction لازم است.",
"رابط را براساس معنای جمله انتخاب کن: because علت، although تضاد، unless شرط منفی و whereas مقایسه/تضاد."
],[
["Although the weather was cold, the team continued.","با اینکه هوا سرد بود تیم ادامه داد.","although + clause."],
["Despite the cold weather, the team continued.","با وجود هوای سرد تیم ادامه داد.","despite + noun phrase."],
["We will wait until the rain stops.","تا بند آمدن باران صبر می‌کنیم.","until + time clause."]
],"Although the test was difficult, she answered every question.","although نیازمند یک بند وابسته و اصلی است.");
deepen("relative",[
"جمله‌واره وصفی اسم پیشین را تعریف یا توصیف می‌کند. who برای انسان، which برای اشیا، that برای restrictive clause، whose مالکیت، where مکان و when زمان.",
"اگر relative pronoun خودش فاعل بند است، فاعل تکراری نیاور: the person who called، نه who she called (اگر she فاعل اضافی باشد). اگر مفعول است، حذف ضمیر در بند محدودکننده ممکن است.",
"بند nonrestrictive با ویرگول جدا می‌شود و اطلاعات اضافی می‌دهد. در این بند معمولاً that استفاده نمی‌شود."
],[
["The scientist who developed the method won a prize.","دانشمندی که روش را توسعه داد جایزه گرفت.","who فاعل developed."],
["The paper that I read was interesting.","مقاله‌ای که خواندم جالب بود.","that مفعول read."],
["The student whose project won received a certificate.","دانشجویی که پروژه‌اش برنده شد گواهی دریافت کرد.","whose مالکیت."]
],"The researcher who designed the model presented the results.","who نقش فاعل بند وصفی دارد.");
deepen("reduced",[
"برای کاهش بند وصفی، اگر ضمیر نسبی فاعل باشد و معنی فعال داشته باشد، often V-ing ممکن است. اگر مجهول باشد، V3 بدون be می‌تواند اسم را توصیف کند.",
"در بند قیدی کاهش‌یافته، معمولاً فاعل منطقی بند وابسته و بند اصلی یکی است؛ اگر متفاوت باشد کاهش ممکن است dangling modifier بسازد.",
"در آزمون وجود دو فعل صرف‌شده بدون connector را بررسی کن: یکی معمولاً باید به عبارت وصفی تبدیل شود یا relative pronoun بگیرد."
],[
["The students waiting outside need assistance.","دانشجویانی که بیرون منتظرند کمک می‌خواهند.","waiting = who are waiting."],
["The documents signed yesterday are ready.","اسنادی که دیروز امضا شدند آماده‌اند.","signed = that were signed."],
["When heated, water expands.","آب هنگام گرم‌شدن منبسط می‌شود.","reduced passive adverb clause."]
],"The data collected yesterday were analyzed today.","collected وصفی مجهول و were analyzed فعل اصلی.");
deepen("nounclause",[
"جمله‌واره اسمی در نقش اسم قرار می‌گیرد: فاعل، مفعول یا مکمل. that گزاره را معرفی می‌کند؛ what معمولاً خودش نقش دستوری در بند دارد (چیزی که).",
"whether/if برای پرسش بله‌خیر غیرمستقیم؛ wh-word برای پرسش اطلاعاتی. در هر دو نوع، ترتیب جمله خبری حفظ می‌شود.",
"فعل بعد از that و فعل اصلی را جداگانه بررسی کن. That she passed surprised me: کل بند اول فاعل surprised است."
],[
["What she discovered changed the theory.","آنچه او کشف کرد نظریه را تغییر داد.","what-clause فاعل."],
["We know that the test is difficult.","می‌دانیم آزمون دشوار است.","that-clause مفعول know."],
["I wonder whether the data are reliable.","نمی‌دانم آیا داده‌ها معتبرند.","whether + subject + verb."]
],"Nobody knows why the machine stopped.","why-clause نقش مفعول و ترتیب خبری دارد.");
deepen("purpose-result",[
"هدف با to/in order to + فعل یا so that + بند کامل بیان می‌شود. در 'to study' فاعل منطقی غالباً همان فاعل بند اصلی است.",
"نتیجه شدت: so + adjective/adverb + that یا such + noun phrase + that. so قبل از صفت، such قبل از گروه اسمی.",
"علت با because + clause یا because of + noun phrase است. ابتدا مشخص کن جای خالی هدف، علت یا نتیجه می‌سازد."
],[
["She studies every day to improve her grammar.","او هر روز برای بهبود گرامرش درس می‌خواند.","to + V بیان هدف."],
["The lecture was so clear that everyone understood it.","سخنرانی آن‌قدر روشن بود که همه فهمیدند.","so + adjective + that."],
["It was such a useful lecture that we took notes.","سخنرانی آن‌قدر مفید بود که یادداشت برداشتیم.","such + noun phrase."]
],"The students work hard in order to pass the exam.","in order to + فعل پایه.");
deepen("parallel",[
"در خواندن سؤال، عناصر اتصال یافته با and/or، both...and، either...or و not only...but also را مشخص کن.",
"اگر یک جزء gerund، infinitive، noun یا adjective است، اجزای هم‌نقش معمولاً باید همان نوع ساختار را داشته باشند. به جزء نزدیک رابط نگاه کن.",
"تکرار to در فهرست مصدرها می‌تواند حذف شود (to plan, conduct, and report). اما کنار هم گذاشتن شکل‌های ناهم‌سطح اغلب خطاست."
],[
["The course involves reading, writing, and speaking.","دوره شامل خواندن، نوشتن و صحبت‌کردن است.","سه gerund موازی."],
["The device is both reliable and inexpensive.","ابزار هم قابل‌اعتماد و هم ارزان است.","دو صفت موازی."],
["They aim to collect, analyze, and interpret the data.","هدف جمع‌آوری، تحلیل و تفسیر داده‌هاست.","سه فعل پایه زیر یک to."]
],"The project involves planning, testing, and reporting.","هر سه جزء بعد از involves باید gerund باشند.");
deepen("inversion",[
"پس از قیدهای منفی/محدودکننده در ابتدای بند مانند Never، Rarely، Seldom، Not until و Only after، در سبک رسمی وارونگی auxiliary + subject + verb لازم است.",
"اگر auxiliary از قبل وجود دارد همان را جابه‌جا کن (Never have I seen...). اگر نیست do/does/did اضافه می‌شود و فعل بعدی پایه می‌ماند.",
"در شرطی حذف if نیز Had I known، Were I... و Should you need... ممکن‌اند. فقط بند مربوط به وارونگی را تغییر بده."
],[
["Rarely does the river reach this level.","به‌ندرت رودخانه به این سطح می‌رسد.","rarely + does + subject + V."],
["Not until midnight did she finish the report.","تا نیمه‌شب گزارش را تمام نکرد.","وارونگی بند اصلی."],
["Had they prepared earlier, they would have succeeded.","اگر زودتر آماده شده بودند موفق می‌شدند.","Had + subject + V3 = conditional."]
],"Never have I seen such a difficult question.","Never ابتدای بند و وارونگی have + subject.");
deepen("appositives",[
"appositive یا بدل گروه اسمی است که اسم پیشین را توضیح می‌دهد. بین ویرگول‌ها قرار می‌گیرد یا برای شناساندن اسم بدون ویرگول می‌آید.",
"پس از حذف بدل باید جمله اصلی کامل بماند. یک عبارت اسمی بدل به فعل صرف‌شده یا ضمیر فاعلی تکراری نیاز ندارد.",
"اگر توضیح دارای فعل صرف‌شده است، ممکن است relative clause لازم داشته باشی. فرق a scientist (بدل) و who is a scientist (بند وصفی) را تشخیص بده."
],[
["Marie Curie, a pioneering scientist, won two Nobel Prizes.","ماری کوری، دانشمندی پیشگام، دو جایزه نوبل برد.","a pioneering scientist بدل."],
["The machine, designed for fieldwork, is portable.","دستگاه که برای کار میدانی طراحی شده قابل حمل است.","designed عبارت وصفی؛ is فعل اصلی."],
["My colleague Sara teaches English.","همکارم سارا انگلیسی تدریس می‌کند.","Sara بدل مشخص‌کننده."]
],"Tehran, the capital of Iran, is a large city.","گروه بی‌فعل میان دو ویرگول بدل است.");
deepen("there-it",[
"there + be + noun برای معرفی وجود یا حضور چیزی است و توافق فعل معمولاً با گروه اسمی بعدی است: There are many reasons.",
"it صوری برای بیان زمان، هوا، فاصله یا ساختار It is + adjective + to/that کاربرد دارد. این it به شیء مشخصی اشاره نمی‌کند.",
"cleft sentence مانند It was the teacher who explained the rule نیز تأکید روی بخشی از جمله ایجاد می‌کند. در تست، بعد از be را بررسی کن."
],[
["There are three possible solutions.","سه راه‌حل احتمالی وجود دارد.","there + are + plural."],
["It is necessary to check the data.","بررسی داده‌ها ضروری است.","it صوری + adjective + infinitive."],
["It was the new method that improved the results.","این روش جدید بود که نتایج را بهتر کرد.","it-cleft برای تأکید."]
],"There are several reasons for this change.","توافق be با several reasons جمع.");
deepen("ellipsis",[
"برای موافقت با جمله مثبت از so + auxiliary + subject و برای منفی از neither/nor + auxiliary + subject استفاده کن. auxiliary را از زمان و نوع فعل جمله اول انتخاب کن.",
"one/ones جایگزین اسم شمارش‌پذیر مفرد/جمع می‌شود. that/those می‌توانند در مقایسه جایگزین اسم یا گروه اسمی شوند.",
"در حذف تکرار فعل، do/does/did بسته به زمان نخستین بند به کار می‌روند. دقت کن مفهوم موافقت یا مقایسه حفظ شود."
],[
["I enjoy grammar, and so does my friend.","من از گرامر لذت می‌برم و دوستم هم.","so does برای present simple."],
["She did not attend, and neither did I.","او شرکت نکرد و من هم نکردم.","neither did برای گذشته منفی."],
["The red pens are cheaper than the blue ones.","خودکارهای قرمز از آبی‌ها ارزان‌ترند.","ones جایگزین pens."]
],"The teacher likes grammar, and so do the students.","فعل اصلی likes، پس برای فاعل جمع do.");
deepen("degree",[
"too + adjective/adverb + to V یعنی شدت بیش از حد لازم یا ممکن؛ adjective/adverb + enough + to V یعنی درجه کافی؛ enough + noun یعنی مقدار کافی.",
"very فقط شدت را بیان می‌کند و الزاماً نتیجه ناممکن ندارد؛ too به طور معمول مشکل یا حد اضافی ایجاد می‌کند.",
"so/such + that نتیجه را با بند کامل بیان می‌کنند. جای enough را با جای صفت/قید/اسم کنترل کن."
],[
["The box is too heavy to carry.","جعبه سنگین‌تر از آن است که حمل شود.","too + adjective + infinitive."],
["She speaks slowly enough for us to understand.","او آن‌قدر آرام صحبت می‌کند که بفهمیم.","adverb + enough."],
["We have enough time to finish.","وقت کافی برای تمام‌کردن داریم.","enough + noun."]
],"The explanation is clear enough to understand.","enough بعد از adjective.");
deepen("commonerrors",[
"در Written Expression یک روال ثابت دنبال کن: ۱. هسته فاعل و فعل ۲. زمان/وجه/مجهول ۳. نقش واژه ۴. شمارش، article و ضمیر ۵. رابط، ترتیب و موازی‌بودن.",
"با ترجمه محض پیش نرو. اول هر بخش زیرخط‌دار را از نظر جایگاه دستوری ارزیابی کن، بعد معنی کل جمله را بسنج. در آزمون فقط یک بخش باید تغییر کند.",
"اگر در گزینه‌ها چند شکل از یک ریشه می‌بینی، نقش واژه تعیین‌کننده است؛ اگر چند شکل فعل می‌بینی، زمان و auxiliary را بررسی کن. بعد از انتخاب، جمله اصلاح‌شده را دوباره بخوان."
],[
["The findings of the experiment were published.","یافته‌های آزمایش منتشر شدند.","فاعل جمع و مجهول گذشته."],
["The committee decided to postpone the meeting.","کمیته تصمیم گرفت جلسه را به تعویق اندازد.","decide + infinitive."],
["The report includes several important observations.","گزارش شامل چند مشاهده مهم است.","several + plural noun."]
],"The results of the analysis were highly reliable.","فاعل results، were و صفت reliable.");
