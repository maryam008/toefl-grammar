const groups=[
{id:"foundation",title:"پایه‌های ساختار جمله",en:"Sentence foundations",color:"#2563eb"},
{id:"tense",title:"فعل‌ها و زمان‌ها",en:"Verb tenses",color:"#0d9488"},
{id:"verb",title:"ساختارهای پیشرفته فعل",en:"Verb patterns",color:"#7c3aed"},
{id:"nominal",title:"اسم، صفت و قید",en:"Noun & modifier patterns",color:"#c06b21"},
{id:"clause",title:"جمله‌واره و اتصال جمله",en:"Clauses & connectors",color:"#4f46e5"},
{id:"advanced",title:"نکات پرتکرار و دام‌ها",en:"Advanced structures",color:"#db2777"}
];
const Q=(stem,options,answer,explain,type="structure")=>({stem,options,answer,explain,type});
const E=(sentence,reason)=>({sentence,reason});
const L=(id,group,title,en,summary,formula,rules,examples,trap,questions)=>({id,group,title,en,summary,formula,rules,examples,trap,questions});
const lessons=[
L("sentence","foundation","ارکان جمله و تشخیص فعل","Subject & verb","قبل از انتخاب پاسخ، اسکلت جمله را پیدا کن. جمله مستقل معمولاً باید فاعل و فعل صرف‌شده داشته باشد.","Subject + finite verb (+ object/complement)",[
"فاعل (Subject) کسی یا چیزی است که جمله درباره آن است. فعل صرف‌شده (Finite verb) زمان یا توافق با فاعل دارد.",
"هر گروه حرف اضافه مانند in the laboratory یا of the students را موقتاً کنار بگذار؛ معمولاً فاعل اصلی در آن گروه نیست.",
"مصدر، -ing و اسم مفعول به‌تنهایی فعل صرف‌شده نیستند؛ برای جمله مستقل باید فعل اصلی یا فعل کمکی داشته باشیم."
],[E("The results of the experiment were surprising.","فاعل اصلی results است؛ were فعل صرف‌شده است."),E("A researcher working in the laboratory discovered the error.","working توصیف researcher است، اما discovered فعل اصلی است.")],"روبه‌روی گزینه‌های مشابه، ابتدا بررسی کن آیا جمله فاعل دارد؟ آیا فعل دارد؟ سپس نوع واژه را بررسی کن.",[
Q("The effects of air pollution on human health ____ widely documented.",["is","are","being","to be"],1,"effects جمع است؛ are فعل کامل می‌سازد."),
Q("____ discovered a new method for measuring water quality.",["In the laboratory","The scientist","Working carefully","After the conference"],1,"جمله فعل discovered دارد اما فاعل ندارد؛ The scientist تنها گروه اسمی مناسب است."),
Q("Identify the incorrect part: The samples [A: collected] from the river [B: yesterday] [C: contains] high levels of [D: salt].",["A","B","C","D"],2,"samples جمع است و فعل باید contain باشد.","error")
]),
L("agreement","foundation","تطابق فاعل و فعل","Subject–verb agreement","تعداد فاعل را با فعل هماهنگ کن؛ نزدیک‌ترین اسم همیشه فاعل نیست.","Singular subject + is/has/V-s | Plural + are/have/V",[
"عبارت‌هایی مانند together with, as well as و along with تعداد فاعل را تغییر نمی‌دهند.",
"Each, every, everyone و neither/either به‌تنهایی معمولاً فعل مفرد می‌گیرند؛ a number of + plural noun معمولاً فعل جمع و the number of + plural noun فعل مفرد می‌گیرد.",
"با either...or و neither...nor، در الگوی استاندارد فعل با فاعل نزدیک‌تر هماهنگ می‌شود. در جملات there is/are به اسم پس از فعل نگاه کن."
],[E("The quality of these products is excellent.","فاعل quality مفرد است؛ products بخشی از of-phrase است."),E("A number of students have completed the survey.","a number of = تعدادی از؛ جمع"),E("The number of students has increased.","the number = تعداد؛ مفرد")],"گزینه is/are را بر اساس اسم اصلی انتخاب کن نه آخرین اسم قبل از فعل.",[
Q("Each of the laboratory instruments ____ calibrated regularly.",["are","is","have","were"],1,"Each مفرد است؛ is calibrated."),
Q("Neither the students nor their teacher ____ available.",["are","have been","is","be"],2,"teacher نزدیک‌ترین فاعل و مفرد است."),
Q("The list [A: of required materials] [B: are] [C: attached] [D: to the report].",["A","B","C","D"],1,"فاعل list مفرد است؛ is attached.","error")
]),
L("fragments","foundation","جمله ناقص و جمله‌های به‌هم‌چسبیده","Fragments & run-ons","جمله باید کامل باشد؛ دو جمله مستقل نمی‌توانند بدون اتصال مناسب کنار هم قرار بگیرند.","Independent clause + , + FANBOYS + Independent clause",[
"بعد از because, although, when و if یک جمله‌واره وابسته می‌آید؛ به‌تنهایی جمله مستقل کامل نیست.",
"دو جمله مستقل را با and, but, or, so یا نقطه‌ویرگول جدا کن. however یک قید رابط است، نه conjunction هم‌پایه.",
"در فهرست گزینه‌ها به شمار فعل‌ها و رابط‌ها توجه کن."
],[E("Although it was raining, the team continued its work.","جمله‌واره Although وابسته است و جمله اصلی کامل است."),E("The data were incomplete; therefore, the study was repeated.","دو جمله مستقل با نقطه‌ویرگول و قید رابط درست وصل شده‌اند.")],"Because the equipment was damaged. ناقص است؛ باید جمله اصلی داشته باشد.",[
Q("Although the experiment failed, ____.",["because of the temperature","the team learned valuable lessons","the temperature being high","and the team"],1,"پس از بند وابسته، بند مستقل کامل لازم است."),
Q("The report was accurate; ____, it lacked important details.",["but","however","although","because"],1,"however قید رابط است و در این ساختار درست قرار گرفته."),
Q("The water level dropped [A: during summer], [B: because of] the farmers [C: had used] [D: too much water].",["A","B","C","D"],1,"because of نمی‌تواند بند کامل the farmers had used را بگیرد؛ because لازم است.","error")
]),
L("wordorder","foundation","ترتیب کلمات و سؤال","Word order","جایگاه فاعل، فعل، مفعول و قیدها را تشخیص بده. ترتیب پرسشی مستقیم با جمله خبری و سؤال غیرمستقیم متفاوت است.","S + V + O | Direct question: auxiliary + S + V",[
"در جمله خبری ترتیب معمول Subject + Verb + Object است.",
"در سؤال مستقیم معمولاً فعل کمکی قبل از فاعل می‌آید؛ در سؤال غیرمستقیم ترتیب عادی جمله خبری حفظ می‌شود.",
"قید تکرار عموماً قبل از فعل اصلی و پس از be قرار می‌گیرد."
],[E("She often conducts experiments.","often قبل از فعل اصلی"),E("Do you know where the library is?","where the library is سؤال غیرمستقیم است؛ نه where is the library.")],"در noun clause بعد از where/how/why وارونگی سؤال مستقیم نگذار.",[
Q("Could you explain how ____?",["does the system work","the system works","works the system","the system does work it"],1,"در سؤال غیرمستقیم ترتیب فاعل + فعل."),
Q("The researchers ____ record their observations carefully.",["regularly","regular","regularity","regulate"],0,"قید تکرار قبل از فعل اصلی."),
Q("The manager asked [A: why] [B: was the machine] [C: making] [D: unusual noises].",["A","B","C","D"],1,"چون سؤال غیرمستقیم است، باید the machine was باشد.","error")
]),
L("present","tense","زمان حال ساده","Present simple","برای عادت‌ها، واقعیت‌های عمومی و وضعیت‌های پایدار استفاده می‌شود.","I/you/we/they + V | he/she/it + V-s",[
"برای سوم شخص مفرد فعل مثبت -s یا -es می‌گیرد؛ در منفی و سؤالی does می‌آید و فعل پایه می‌ماند.",
"افعال حالتی مانند know, believe, belong معمولاً در مفهوم حالتی ساده می‌آیند، نه استمراری.",
"قیدهای often, usually, every day و generally نشانه‌های رایج‌اند، نه قانون قطعی."
],[E("The earth revolves around the sun.","واقعیت علمی؛ revolves با فاعل مفرد."),E("Researchers do not rely on a single measurement.","بعد از do فعل پایه rely می‌آید.")],"Does the instrument works? غلط؛ Does the instrument work? درست.",[
Q("Water ____ at 100°C at standard atmospheric pressure.",["boil","boils","is boil","boiling"],1,"واقعیت عمومی؛ water مفرد است."),
Q("The machine does not ____ without electricity.",["works","worked","work","working"],2,"بعد از does not فعل پایه."),
Q("She [A: does not] [B: understands] [C: the meaning] [D: of the term].",["A","B","C","D"],1,"understands باید understand شود.","error")
]),
L("past","tense","گذشته ساده و گذشته استمراری","Past simple & continuous","برای عمل پایان‌یافته یا عملی که در زمان مشخص گذشته در جریان بود.","V2 | was/were + V-ing",[
"Past simple با زمان پایان‌یافته مثل yesterday یا in 2010 معمول است.",
"Past continuous تصویری از عمل در حال انجام در گذشته می‌دهد؛ عمل کوتاه ممکن است آن را قطع کند.",
"پس از did و didn't شکل پایه فعل می‌آید."
],[E("The team collected samples yesterday.","عمل پایان‌یافته."),E("While the team was collecting samples, it began to rain.","عمل در جریان + عمل کوتاه.")],"When لزوماً past simple و while لزوماً continuous نیست؛ معنی جمله تعیین‌کننده است.",[
Q("While I ____ the report, the power went out.",["write","was writing","have written","had write"],1,"نوشتن در جریان بود."),
Q("The scientist ____ the findings in 2019.",["publishes","published","has published","is publishing"],1,"زمان گذشته پایان‌یافته."),
Q("They [A: did not] [B: visited] [C: the site] [D: last week].",["A","B","C","D"],1,"بعد از did not باید visit بیاید.","error")
]),
L("future","tense","زمان آینده و بندهای زمانی","Future forms","برای پیش‌بینی، تصمیم، برنامه و آینده نسبت به زمان مرجع.","will + V | be going to + V | will have + p.p.",[
"will برای پیش‌بینی یا تصمیم لحظه‌ای رایج است؛ be going to می‌تواند قصد قبلی یا پیش‌بینی بر پایه شواهد را نشان دهد.",
"پس از when, once, as soon as, before در بند زمانی عادی درباره آینده، غالباً present simple می‌آید.",
"Future perfect برای عملی است که تا یک نقطه آینده کامل خواهد شد."
],[E("The seminar will begin at nine.","پیش‌بینی/برنامه آینده."),E("We will leave as soon as the meeting ends.","در بند زمانی آینده، ends می‌آید."),E("By Friday, they will have finished the project.","تکمیل تا مهلت آینده.")],"Will در بند زمانی عادی آینده نگذار؛ اگر when سؤال غیرمستقیم باشد، will ممکن است درست باشد.",[
Q("We will start the test when the supervisor ____.",["will arrive","arrives","arriving","arrived"],1,"بند زمانی آینده؛ حال ساده."),
Q("By next June, she ____ her degree.",["finishes","will have completed","has completing","was finishing"],1,"تکمیل پیش از نقطه‌ای در آینده."),
Q("I will call you [A: as soon as] [B: I will receive] [C: the results] [D: tomorrow].",["A","B","C","D"],1,"در بند زمانی باید I receive باشد.","error")
]),
L("continuous","tense","زمان‌های استمراری","Continuous forms","برای عمل در جریان یا وضعیت موقت در زمان مشخص.","am/is/are + V-ing | was/were + V-ing | will be + V-ing",[
"be صرف می‌شود و شکل -ing ثابت می‌ماند. زمان فعل کمکی را با زمان جمله هماهنگ کن.",
"در حال استمراری بر موقتی بودن یا در جریان بودن تأکید است؛ در گذشته استمراری عمل در نقطه‌ای گذشته جریان داشت.",
"افعال حالت را مطابق معنی انتخاب کن: I think (نظر)، I am thinking about (فرایند فکر کردن)."
],[E("The students are preparing for the exam.","عمل در جریان اکنون."),E("At this time tomorrow, we will be traveling.","عمل در جریان در زمان آینده.")],"حذف be اشتباه مهم است: The students studying. جمله مستقل کامل نیست.",[
Q("At the moment, the engineers ____ the equipment.",["test","are testing","tested","testing"],1,"at the moment، عمل در جریان."),
Q("At 8 tomorrow, the team ____ the equipment.",["will be installing","installed","installs","having installed"],0,"عمل در جریان در ساعت مشخص آینده."),
Q("The researchers [A: currently] [B: analyzing] [C: the samples] [D: in the laboratory].",["A","B","C","D"],1,"فعل اصلی ناقص است؛ are analyzing.","error")
]),
L("perfect","tense","حال کامل و گذشته کامل","Present & past perfect","ارتباط میان یک عمل و زمان مرجع را نشان می‌دهد.","have/has + p.p. | had + p.p.",[
"Present perfect برای تجربه، نتیجه مرتبط با حال یا بازه زمانی تا حال است؛ با yesterday یا last year به‌عنوان زمان پایان‌یافته معمولاً past simple می‌آید.",
"since نقطه شروع و for طول مدت است. Past perfect نشان می‌دهد عمل پیش از عمل/زمان گذشته رخ داده.",
"قسمت سوم فعل را درست به کار ببر: write–wrote–written; go–went–gone."
],[E("The university has offered this course since 2015.","بازه از ۲۰۱۵ تا حال."),E("The team had left before the storm began.","ترک محل پیش از شروع طوفان در گذشته.")],"since 2020 و for three years را با هم جابه‌جا نکن.",[
Q("The laboratory ____ three major projects since January.",["completed","has completed","completes","will completed"],1,"since January تا حال؛ present perfect."),
Q("By the time the professor arrived, the students ____ the test.",["had finished","finish","have finish","are finishing"],0,"عملی قبل از گذشته دیگر."),
Q("The rain [A: has] [B: fell] [C: steadily] [D: since dawn].",["A","B","C","D"],1,"بعد از has قسمت سوم fallen لازم است.","error")
]),
L("perfectcontinuous","tense","زمان‌های کامل استمراری","Perfect continuous","مدت و تداوم یک فعالیت تا زمان مرجع را برجسته می‌کند.","have/has been + V-ing | had been + V-ing | will have been + V-ing",[
"حال کامل استمراری: فعالیتی از گذشته تا حال، یا فعالیتی که اخیراً پایان یافته و اثرش باقی است.",
"گذشته کامل استمراری: فعالیت در حال تداوم قبل از یک نقطه گذشته.",
"آینده کامل استمراری: مدت فعالیت تا زمان آینده؛ بسته به فعل و معنی ممکن است perfect simple طبیعی‌تر باشد."
],[E("She has been studying for three hours.","تأکید بر مدت مطالعه."),E("They had been working for hours before the power failed.","مدت فعالیت پیش از نقطه مرجع گذشته.")],"Been را با being یا شکل گذشته اصلی جایگزین نکن.",[
Q("The researchers ____ the lake for the past two years.",["have been monitoring","are monitored","has monitoring","had monitor"],0,"تأکید بر مدت تا حال؛ have been monitoring."),
Q("Before the pump broke down, it ____ continuously for a week.",["has been operating","had been operating","will operate","operates"],1,"تداوم تا نقطه‌ای در گذشته."),
Q("By next year, she [A: will have] [B: being] [C: teaching] [D: for a decade].",["A","B","C","D"],1,"ساختار درست will have been teaching.","error")
]),
L("tensecontrast","tense","انتخاب زمان مناسب","Tense contrast","زمان را بر اساس خط زمانی و رابطه رویدادها انتخاب کن، نه صرفاً یک کلمه کلیدی.","past time → past | up to now → present perfect | before past → past perfect",[
"تفاوت Past simple و Present perfect: زمان تمام‌شده در گذشته در برابر تجربه یا نتیجه مرتبط با حال.",
"در نقل قول غیرمستقیم، تغییر زمان متداول است اما وقتی واقعیت هنوز برقرار است ممکن است تغییر ضروری نباشد.",
"در یک پاراگراف علمی، زمان فعل ممکن است به‌دلیل تغییر مرجع زمان عوض شود؛ هماهنگی به معنی یکسان‌بودن همه فعل‌ها نیست."
],[E("The team tested the model last year and has since improved it.","گذشته پایان‌یافته سپس تا حال."),E("He explained that the data had been collected earlier.","جمع‌آوری قبل از توضیح.")],"فقط به since/for تکیه نکن؛ زمان مرجع را بررسی کن.",[
Q("I ____ that article last night.",["have read","read","have been reading","am reading"],1,"last night زمان گذشته پایان‌یافته."),
Q("The committee has not made a decision ____.",["yesterday","last Monday","yet","in 1990"],2,"yet با present perfect در منفی رایج است."),
Q("The experiment [A: began] [B: in 2010] [C: and has ended] [D: in 2012].",["A","B","C","D"],2,"in 2012 پایان‌یافته است؛ ended.","error")
]),
L("passive","verb","افعال مجهول","Passive voice","وقتی دریافت‌کننده عمل یا نتیجه مهم‌تر از انجام‌دهنده باشد، از مجهول استفاده می‌کنیم.","Object → subject + be (correct tense) + past participle (+ by agent)",[
"Simple: is/are + p.p. / was/were + p.p.؛ Continuous: is/are being + p.p.؛ Perfect: has/have been + p.p.",
"Modal passive: modal + be + p.p.؛ Future: will be + p.p.  زمان را روی be یا فعل کمکی نشان بده.",
"تنها افعال متعدی (دارای مفعول در ساختار مربوط) معمولاً مجهول می‌شوند. فعل intransitive مانند arrive را نمی‌توان در معنای عادی مجهول کرد."
],[E("The samples are analyzed every morning.","present simple passive"),E("The building was designed by an architect.","past simple passive"),E("The results have been verified.","present perfect passive"),E("The data must be checked before publication.","modal passive")],"گزینه -ed را بدون auxiliary کافی انتخاب نکن. 'was gave' غلط است؛ was given.",[
Q("The data ____ by the research team yesterday.",["analyzed","were analyzed","are analyzing","have analyze"],1,"فاعل دریافت‌کننده عمل، زمان گذشته؛ were + p.p."),
Q("The reports must ____ before noon.",["submit","be submitted","be submitting","been submitted"],1,"modal + be + p.p."),
Q("The experiment [A: has] [B: been] [C: perform] [D: several times].",["A","B","C","D"],2,"بعد از been در مجهول قسمت سوم performed می‌آید.","error")
]),
L("modals","verb","افعال کمکی وجهی","Modal verbs","توانایی، احتمال، الزام، توصیه و استنتاج را با modal بیان کن.","modal + base verb | modal + have + p.p.",[
"can/could, may/might, must, should, will/would مستقیماً با فعل پایه می‌آیند.",
"Modal perfect برای استنتاج یا احتمال/توصیه درباره گذشته: must have done، might have done، should have done.",
"mustn't ممنوعیت است؛ don't have to نبود الزام. should با must تفاوت درجه الزام دارد."
],[E("The device can measure temperature.","can + فعل پایه."),E("They must have forgotten the deadline.","استنتاج قوی درباره گذشته."),E("You should review your mistakes.","توصیه.")],"بعد از modal فعل -s یا to-infinitive نگذار؛ ought to استثنای شناخته‌شده است.",[
Q("The results may ____ different under other conditions.",["be","are","been","being"],0,"may + فعل پایه."),
Q("She should have ____ the instructions more carefully.",["reads","read","reading","to read"],1,"modal + have + p.p. (read)."),
Q("The new method [A: may] [B: reduces] [C: the cost] [D: significantly].",["A","B","C","D"],1,"بعد از may باید reduce باشد.","error")
]),
L("conditionals","verb","جمله‌های شرطی","Conditionals","بین شرط واقعی، احتمالی و خلاف واقع تفاوت بگذار.","0: if + present, present | 1: if + present, will + V | 2: if + past, would + V | 3: if + had p.p., would have p.p.",[
"نوع صفر برای روابط عمومی؛ نوع یک برای احتمال واقعی آینده؛ نوع دو برای فرض غیرواقعی یا بعید در حال/آینده.",
"نوع سه برای گذشته خلاف واقع است؛ mixed conditional زمان شرط و نتیجه را با مفهوم جمله تنظیم می‌کند.",
"unless یعنی if...not؛ در بند if عادی نوع اول غالباً will استفاده نمی‌شود."
],[E("If water freezes, it expands.","شرط عمومی."),E("If I had more time, I would review every lesson.","فرض حال."),E("If they had tested the pump, they would have found the fault.","شرط خلاف واقع گذشته.")],"در ساختار استاندارد نوع دوم، would را در بند نتیجه بگذار، نه پس از if.",[
Q("If the temperature rises, the pressure ____.",["will increase","would increased","had increased","increasing"],0,"شرط نوع اول."),
Q("If she had attended the lecture, she ____ the topic better.",["will understand","would have understood","understands","would understood"],1,"شرط نوع سوم."),
Q("If I [A: would have] [B: more time], I [C: would study] [D: every day].",["A","B","C","D"],0,"شرط نوع دوم: If I had more time.","error")
]),
L("subjunctive","verb","وجه التزامی و ساختارهای پیشنهادی","Subjunctive","بعد از بعضی افعال و صفات توصیه، ضرورت و درخواست، شکل پایه فعل می‌آید.","suggest/recommend/insist/demand + that + S + base verb",[
"در سبک رسمی انگلیسی آمریکایی بعد از demand, recommend, suggest و insist در معنای درخواست، فعل پایه می‌آید؛ حتی با سوم شخص مفرد.",
"پس از It is essential/important/necessary that نیز این الگو رایج است. شکل مجهول: be + p.p.",
"در شرط فرضی، were با فاعل مفرد هم در سبک رسمی رایج است."
],[E("The doctor recommended that he rest.","rest بدون -s"),E("It is essential that every sample be labeled.","be labeled: مجهول التزامی.")],"معنای insist مهم است: اگر به معنی تأکید بر یک واقعیت باشد، ممکن است فعل عادی به کار رود.",[
Q("The committee recommends that each applicant ____ the form.",["submits","submit","submitted","submitting"],1,"بعد از recommends that در معنای پیشنهاد، فعل پایه."),
Q("It is vital that the documents ____ signed.",["are","be","were","being"],1,"مجهول التزامی be signed."),
Q("The supervisor [A: demanded] [B: that] the employee [C: arrives] [D: on time].",["A","B","C","D"],2,"فعل پایه arrive لازم است.","error")
]),
L("gerundinf","verb","اسم مصدر و مصدر با to","Gerunds & infinitives","بعضی افعال gerund می‌گیرند، بعضی to-infinitive؛ تفاوت می‌تواند معنایی باشد.","enjoy/avoid/consider + V-ing | decide/plan/hope + to + V",[
"بعد از preposition معمولاً V-ing می‌آید: interested in learning, good at solving.",
"افعالی مانند enjoy, avoid, finish, consider با gerund و decide, expect, hope, refuse با to-infinitive می‌آیند.",
"stop doing یعنی ترک فعالیت؛ stop to do یعنی توقف برای انجام کار دیگر. remember doing یادآوری گذشته، remember to do به‌خاطر آوردن وظیفه."
],[E("She avoided making the same mistake.","avoid + gerund"),E("They decided to repeat the experiment.","decide + infinitive"),E("He is interested in learning grammar.","in حرف اضافه است.")],"look forward to + V-ing؛ to در اینجا حرف اضافه است نه نشانه مصدر.",[
Q("They considered ____ a different approach.",["use","to use","using","used"],2,"consider + gerund."),
Q("We agreed ____ the data again.",["analyzing","to analyze","analyze","analyzed"],1,"agree + to-infinitive."),
Q("She is looking forward [A: to] [B: meet] [C: her new] [D: classmates].",["A","B","C","D"],1,"look forward to meeting.","error")
]),
L("causative","verb","ساختار سببی و افعال حسی","Causatives & perception","ساختارهای make, let, have و get برای واداشتن یا ترتیب دادن یک عمل.","make/let/have + person + V | get + person + to V | have/get + thing + p.p.",[
"make/let/have + object + bare infinitive در کاربرد سببی فعال؛ get + object + to-infinitive.",
"have/get something done یعنی کاری را می‌سپاریم یا انجام شدن آن را ترتیب می‌دهیم.",
"see/hear/watch + object + bare infinitive برای رویداد کامل، یا -ing برای عمل در جریان. مجهول make: be made to do."
],[E("The teacher made us rewrite the answer.","make + object + base verb"),E("We had the instrument repaired.","سپردن تعمیر ابزار."),E("They were made to wait.","در مجهول make، to لازم است.")],"پس از let/make فعال، to نگذار؛ get to می‌گیرد.",[
Q("The supervisor made the workers ____ the procedure.",["follow","to follow","following","followed"],0,"make + object + فعل پایه."),
Q("She had her computer ____ yesterday.",["repair","repairing","repaired","to repair"],2,"have something done."),
Q("I [A: heard] the student [B: to explain] [C: the problem] [D: clearly].",["A","B","C","D"],1,"heard + object + explain/explaining، بدون to.","error")
]),
L("participles","verb","اسم فاعل و اسم مفعول","Participles & -ed/-ing","تشخیص بده توصیف فاعلی (فعال) است یا مفعولی (تأثیرپذیر).","V-ing = active/causing | p.p. = passive/affected",[
"صفت -ing معمولاً علت احساس یا عمل فعال را بیان می‌کند؛ -ed حالت فرد تأثیرپذیر را.",
"Present participle می‌تواند اسم را توصیف کند؛ past participle اغلب معنای مجهول یا نتیجه‌ای دارد.",
"عبارت participial در ابتدای جمله باید از نظر منطقی به فاعل جمله اصلی مربوط باشد."
],[E("The lecture was interesting; the students were interested.","lecture ایجادکننده علاقه، students تأثیرپذیر."),E("The samples collected yesterday were tested.","collected = that were collected."),E("Walking home, she noticed the rain.","she در حال راه رفتن است.")],"Dangling modifier: Walking home, the rain started. یعنی انگار rain راه می‌رفت.",[
Q("The students were ____ by the unexpected results.",["surprising","surprised","surprise","to surprise"],1,"دانشجویان تأثیرپذیرند."),
Q("Equipment ____ in the warehouse must be inspected.",["storing","stored","stores","is stored"],1,"عبارت توصیفی مجهول reduced."),
Q("After [A: reviewing] the report, [B: several errors] [C: were found] [D: in the table].",["A","B","C","D"],1,"فاعل منطقی reviewing باید انسان باشد؛ several errors نمی‌تواند بررسی کند.","error")
]),
L("nouns","nominal","اسم قابل شمارش و غیرقابل شمارش","Count & noncount nouns","برای انتخاب حرف تعریف، جمع، کمیت و فعل ابتدا نوع اسم را مشخص کن.","many/few + plural count | much/little + noncount",[
"اسم شمارش‌پذیر مفرد معمولاً determiner می‌خواهد: a/an/the/my/this.",
"information, equipment, advice, furniture, research (در معنای عمومی) غالباً غیرقابل شمارش‌اند؛ plural -s نمی‌گیرند.",
"برای مقدار مشخص از a piece of advice، a piece of equipment یا a study استفاده کن."
],[E("The equipment is expensive.","equipment غیرقابل شمارش، فعل مفرد."),E("Many experiments were conducted.","experiments شمارش‌پذیر جمع."),E("Some information was missing.","information جمع بسته نمی‌شود.")],"informations و advices در معنای معمول اشتباه‌اند.",[
Q("The report provides useful ____ about climate change.",["informations","information","an information","many information"],1,"information غیرقابل شمارش."),
Q("The laboratory purchased several pieces of ____.",["equipments","equipment","an equipment","equipmentes"],1,"equipment بدون -s."),
Q("The scientist [A: collected] [B: many] [C: evidence] [D: during the trial].",["A","B","C","D"],1,"evidence غیرقابل شمارش است؛ much/a lot of evidence.","error")
]),
L("articles","nominal","حروف تعریف","Articles & determiners","a/an برای مورد نامعین؛ the برای مورد مشخص؛ گاهی هیچ article لازم نیست.","a/an + singular count | the + specific noun | Ø + general plural/noncount",[
"قبل از صدای واکه an می‌آید، نه صرفاً حرف واکه: an hour، a university.",
"وقتی اسم برای خواننده مشخص است یا یگانه است، the مناسب است.",
"اسم جمع و غیرقابل شمارش در معنای کلی معمولاً article نمی‌گیرند."
],[E("A researcher published an article.","مورد نامعین و نخستین اشاره."),E("The article received many citations.","اشاره دوم به همان مقاله."),E("Water is essential for life.","معنای عمومی.")],"a water برای آب به معنای عمومی اشتباه است؛ a glass of water درست است.",[
Q("The project requires ____ hour of work.",["a","an","the","many"],1,"hour صدای واکه دارد."),
Q("____ computers are widely used in education. (general)",["A","An","The","Ø (no article)"],3,"اسم جمع کلی بدون article."),
Q("She is [A: an] [B: university] [C: professor] [D: in Tabriz].",["A","B","C","D"],0,"university با صدای /y/ آغاز می‌شود؛ a university.","error")
]),
L("quantifiers","nominal","کمیت‌نماها","Quantifiers","با نوع اسم و معنای مثبت/منفی مقدار درست را انتخاب کن.","many/several/few + plural | much/little + noncount | some/a lot of + both",[
"a few / a little یعنی مقداری وجود دارد؛ few / little غالباً بر ناکافی بودن تأکید دارد.",
"each/every + singular noun؛ all/both + plural noun (در مورد count noun).",
"another + singular count؛ other + plural/noncount؛ the other می‌تواند به مورد باقی‌مانده مشخص اشاره کند."
],[E("A few students passed the test.","تعدادی قبول شدند."),E("Little information was available.","اطلاعات بسیار کم، تأکید منفی."),E("Each participant received a certificate.","each + اسم مفرد.")],"Much students غلط؛ many students. few information غلط؛ little information.",[
Q("There is ____ evidence to support the claim.",["few","several","little","many"],2,"evidence غیرقابل شمارش؛ little."),
Q("Every ____ must submit a report.",["students","student","of students","student are"],1,"every + اسم شمارش‌پذیر مفرد."),
Q("The team collected [A: a few] [B: useful] [C: information] [D: from interviews].",["A","B","C","D"],0,"a little/some information.","error")
]),
L("pronouns","nominal","ضمیرها و مرجع ضمیر","Pronouns & reference","ضمیر باید با نقش دستوری و مرجع خود هماهنگ باشد.","Subject: I/he/she/they | Object: me/him/her/them | Possessive: my/mine",[
"ضمیر فاعلی در جایگاه فاعل، ضمیر مفعولی پس از فعل یا حرف اضافه؛ possessive adjective پیش از اسم و possessive pronoun مستقل می‌آید.",
"reflexive ضمیری مانند himself/themselves است که به فاعل برمی‌گردد یا برای تأکید می‌آید.",
"مرجع ضمیر باید واضح و از نظر تعداد هماهنگ باشد؛ they مفرد برای شخص با جنسیت نامشخص هم در انگلیسی معاصر به کار می‌رود."
],[E("They gave us the report.","they فاعل، us مفعول."),E("This is my book; that one is yours.","my همراه اسم، yours مستقل."),E("The students prepared themselves.","بازگشت به فاعل جمع.")],"between you and I در آزمون رسمی غلط؛ between you and me.",[
Q("The supervisor explained the procedure to ____.",["we","ours","us","our"],2,"مفعول حرف اضافه to."),
Q("This calculator is not mine; it is ____.",["her","hers","she","herself"],1,"ضمیر ملکی مستقل."),
Q("The scientists [A: prepared] [B: himself] [C: for the investigation] [D: carefully].",["A","B","C","D"],1,"فاعل جمع است؛ themselves.","error")
]),
L("adjadverb","nominal","صفت و قید","Adjectives & adverbs","صفت اسم یا فاعل بعد از linking verb را توصیف می‌کند؛ قید فعل، صفت یا قید دیگر را.","adjective + noun | linking verb + adjective | verb + adverb",[
"پس از seem, become, feel, look در معنای ربطی معمولاً صفت می‌آید: seem accurate.",
"قید می‌تواند عمل را توصیف کند: work efficiently. همه قیدها -ly ندارند (fast, hard, well).",
"Hard یعنی سخت/با تلاش؛ hardly یعنی تقریباً نه؛ late و lately نیز معنی متفاوت دارند."
],[E("The results are accurate.","accurate پس از be صفت است."),E("The researchers worked accurately.","accurately چگونگی عمل را بیان می‌کند."),E("She works hard but hardly sleeps.","دو معنی متفاوت.")],"در very ___ واژه می‌تواند صفت یا قید باشد؛ نقش کل عبارت را بررسی کن.",[
Q("The method appears ____ under controlled conditions.",["reliability","reliably","reliable","rely"],2,"appears فعل ربطی؛ صفت reliable."),
Q("The engine operates ____.",["smooth","smoothly","smoothness","smoothing"],1,"قید چگونگی عمل."),
Q("The researcher [A: carefully] [B: examined] the [C: accurately] [D: measurements].",["A","B","C","D"],2,"قبل از measurements صفت accurate لازم است.","error")
]),
L("wordforms","nominal","خانواده کلمات","Word forms","وقتی گزینه‌ها از یک ریشه‌اند، جایگاه دستوری پاسخ را تعیین می‌کند.","noun / verb / adjective / adverb",[
"پس از article/determiner، اسم یا adjective + noun؛ قبل از اسم صفت؛ پس از فاعل معمولاً فعل لازم است.",
"پسوندهای -tion/-ment/-ness اسم، -able/-ive/-al صفت، و -ly اغلب قید می‌سازند؛ استثناها را هم یاد بگیر.",
"بعد از modal فعل پایه و پس از preposition اسم/ضمیر/gerund می‌آید."
],[E("The analysis was accurate.","analysis اسم."),E("They analyzed the samples accurately.","analyzed فعل، accurately قید."),E("The accurate measurement improved reliability.","accurate صفت، reliability اسم.")],"پسوند به‌تنهایی کافی نیست؛ جایگاه در جمله معیار اصلی است.",[
Q("The ____ of the model is important.",["accurate","accurately","accuracy","accurateize"],2,"the ___ of: اسم accuracy."),
Q("The method can ____ the process.",["simple","simplify","simplicity","simply"],1,"can + فعل پایه."),
Q("The team achieved [A: significant] [B: improve] [C: in accuracy] [D: last year].",["A","B","C","D"],1,"improvement(s) اسم لازم است.","error")
]),
L("comparison","nominal","مقایسه‌ای و عالی","Comparatives & superlatives","مقایسه‌ها باید هم از نظر فرم و هم از نظر معنا موازی باشند.","as + adj/adv + as | adj-er/more adj + than | the + adj-est/most adj",[
"صفت‌های کوتاه غالباً -er/-est؛ صفت‌های بلند more/most. good → better → best و bad → worse → worst.",
"با comparative از than استفاده کن؛ as...as برای برابری؛ much/far برای شدت مقایسه.",
"چیزهای هم‌نوع را مقایسه کن: The climate of X is warmer than that of Y."
],[E("This method is more efficient than the previous one.","مقایسه دو روش."),E("The new instrument is as accurate as the old one.","برابری."),E("The rainfall in the north is greater than that in the south.","مقایسه بارش با بارش.")],"more better یا most fastest دو علامت مقایسه و غلط‌اند.",[
Q("This model is ____ reliable than the earlier model.",["more","most","as","much as"],0,"more reliable than."),
Q("The cost of this project is higher than ____ of the other project.",["those","that","it is","they"],1,"that جایگزین cost مفرد."),
Q("The new process is [A: more] [B: faster] [C: than] [D: the original one].",["A","B","C","D"],0,"faster خودش comparative است؛ more را حذف کن.","error")
]),
L("prepositions","nominal","حروف اضافه و ترکیب‌ها","Prepositions & collocations","حروف اضافه نقش رابطه زمانی، مکانی و وابستگی واژگانی دارند.","preposition + noun/pronoun/V-ing",[
"at برای نقطه زمانی/مکانی؛ on برای روز/سطح؛ in برای بازه بزرگ‌تر، ماه، سال یا محیط.",
"because of/despite/in spite of + noun یا gerund؛ unlike because/although که بند می‌گیرند.",
"ترکیب‌های رایج: depend on, consist of, responsible for, capable of, interested in, similar to."
],[E("The experiment began at 9 a.m. on Monday.","at ساعت، on روز."),E("The result depends on several factors.","depend on"),E("They continued despite the rain.","despite + noun.")],"despite of غلط است؛ despite یا in spite of.",[
Q("The device consists ____ three major components.",["in","of","on","at"],1,"consist of."),
Q("The team was responsible ____ collecting data.",["for","of","to","with"],0,"responsible for + V-ing."),
Q("They continued [A: despite of] [B: the heavy rain] [C: during] [D: the experiment].",["A","B","C","D"],0,"despite بدون of است.","error")
]),
L("coordinators","clause","حروف ربط هم‌پایه","Coordinating conjunctions","عناصر هم‌رتبه را با رابط درست وصل کن.","FANBOYS: for, and, nor, but, or, yet, so",[
"and افزودن؛ but/yet تضاد؛ or انتخاب؛ so نتیجه؛ for دلیل (در کاربرد هم‌پایه رسمی)؛ nor منفی.",
"دو جمله مستقل با ویرگول + رابط هم‌پایه متصل می‌شوند؛ برای کلمات/عبارت‌های کوتاه ویرگول معمولاً لازم نیست.",
"رابط باید از نظر معنایی مناسب باشد؛ اتصال دستوری به‌تنهایی کافی نیست."
],[E("The method is simple, but it is expensive.","تضاد دو بند مستقل."),E("The sample was lost, so the test was repeated.","نتیجه."),E("The device measures temperature and pressure.","عناصر هم‌رتبه.")],"اگر دو فعل صرف‌شده با دو فاعل جدا داری، اتصال درست را بررسی کن.",[
Q("The test was difficult, ____ most students passed.",["so","yet","because","although"],1,"در اینجا تضاد؛ yet."),
Q("The instrument failed, ____ the team stopped the test.",["so","or","but","although"],0,"نتیجه؛ so."),
Q("The equipment was damaged [A: during transport], [B: so because] the experiment [C: was delayed] [D: for a week].",["A","B","C","D"],1,"دو رابط so و because در این ساختار کنار هم نمی‌آیند؛ فقط so لازم است.","error")
]),
L("subordinators","clause","حروف ربط وابسته‌ساز","Adverb clauses","بند وابسته زمان، دلیل، شرط یا تضاد را به جمله اصلی اضافه می‌کند.","because/although/when/if + subject + verb",[
"because دلیل، although/even though تضاد، when/while زمان، if/unless شرط را بیان می‌کنند.",
"because of/despite + noun phrase در برابر because/although + clause.",
"در ساختار استاندارد یک رابط کافی است: Although X, Y؛ Although X, but Y معمولاً غلط."
],[E("Although the sample was small, the findings were useful.","although + بند کامل."),E("The project was delayed because the equipment failed.","دلیل."),E("Despite the delay, they completed the work.","despite + گروه اسمی.")],"because of the rain درست؛ because of it rained غلط.",[
Q("____ the experiment was expensive, it produced valuable results.",["Despite","Although","Because of","In spite of"],1,"بند کامل تضاد."),
Q("The match was canceled ____ heavy rain.",["because","although","because of","even though"],2,"heavy rain گروه اسمی؛ because of."),
Q("Although [A: the project] was challenging, [B: but] the students [C: completed] [D: it].",["A","B","C","D"],1,"but اضافه است.","error")
]),
L("relative","clause","جمله‌واره وصفی","Relative clauses","برای توصیف اسم از who, whom, which, that, whose, where استفاده کن.","noun + relative pronoun + clause",[
"who برای انسان در نقش فاعل، whom در نقش مفعولی رسمی؛ which برای اشیا؛ that در restrictive clauses برای انسان/اشیا.",
"whose مالکیت؛ where مکان و when زمان را در بند نسبی نشان می‌دهد.",
"در nonrestrictive clause که با ویرگول جدا شده، that معمولاً نمی‌آید و حذف ضمیر نسبی هم مجاز نیست."
],[E("The scientist who developed the method won an award.","who فاعل developed."),E("The equipment that we bought is reliable.","that مفعول bought."),E("The student whose project won received a prize.","whose مالکیت.")],"بعد از who/which که خودش فاعل است، ضمیر فاعلی اضافه نکن.",[
Q("The researcher ____ wrote the report works here.",["whom","whose","who","which"],2,"انسان و نقش فاعل."),
Q("The building, ____ was constructed in 1900, is now a museum.",["that","which","where","what"],1,"nonrestrictive؛ which."),
Q("The device [A: which] [B: it] measures pressure [C: is] [D: expensive].",["A","B","C","D"],1,"which فاعل بند نسبی است؛ it اضافی است.","error")
]),
L("reduced","clause","کاهش جمله‌واره‌ها","Reduced relative & adverb clauses","بند وصفی را تنها زمانی کاهش بده که معنا و مرجع فاعل حفظ شود.","who/which + be + V-ing → V-ing | who/which + be + p.p. → p.p.",[
"Relative active: researchers who are working → researchers working. Relative passive: samples that were collected → samples collected.",
"در بسیاری از بندهای وصفی فعال، relative pronoun و فعل صرف‌شده به -ing تبدیل می‌شوند؛ معنی باید حفظ شود.",
"در بند قیدی کاهش‌یافته، معمولاً فاعل منطقی همان فاعل جمله اصلی است."
],[E("The students attending the lecture took notes.","attending = who were attending."),E("The papers published last year are online.","published = that were published."),E("When heated, water expands.","فاعل water دریافت‌کننده عمل گرمایش.")],"در ساختار کاهش‌یافته، یک فعل مستقل دیگر برای جمله اصلی لازم است.",[
Q("The samples ____ from the river were analyzed.",["collect","collected","were collected","collects"],1,"reduced relative passive؛ collected."),
Q("Students ____ in the competition should register early.",["participate","participating","are participate","participated"],1,"reduced active؛ participating."),
Q("The bridge [A: built] [B: in 1990] [C: crossing] the river [D: near the city].",["A","B","C","D"],2,"این جمله فعل صرف‌شده ندارد؛ crosses لازم است.","error")
]),
L("nounclause","clause","جمله‌واره اسمی","Noun clauses","یک بند کامل می‌تواند در جایگاه اسم، فاعل، مفعول یا مکمل عمل کند.","that/what/whether/if/wh-word + subject + verb",[
"that-clause گزاره کامل می‌دهد؛ what در معنی چیزی که، می‌تواند نقش فاعل/مفعول در بند داشته باشد.",
"whether/if برای پرسش بله‌خیر غیرمستقیم؛ whether در برخی موقعیت‌های رسمی (مثل بعد از حرف اضافه) ارجح است.",
"ترتیب سؤال مستقیم را در بند اسمی استفاده نکن."
],[E("What she discovered surprised the team.","کل what-clause فاعل است."),E("They believe that the results are valid.","that-clause مفعول believe."),E("I wonder whether the data are accurate.","سؤال غیرمستقیم.")],"Do you know where are the keys? غلط؛ where the keys are.",[
Q("____ the device failed remains unclear.",["Why","Because","Although","Despite"],0,"Why-clause فاعل جمله."),
Q("The manager wants to know ____.",["when will the test begin","when the test will begin","when begins the test","when the test"],1,"ترتیب خبری در بند اسمی."),
Q("Nobody knows [A: where] [B: did she go] [C: after] [D: the meeting].",["A","B","C","D"],1,"where she went، بدون وارونگی سؤال مستقیم.","error")
]),
L("purpose-result","clause","هدف، نتیجه و علت","Purpose, result & reason","تشخیص تفاوت ساختارهای معنایی و نوع متمم.","to/in order to + V | so that + clause | so + adj + that | such + (adj) noun + that",[
"برای هدف از to/in order to + فعل یا so that + بند استفاده کن.",
"so + adjective/adverb + that برای شدت؛ such + noun phrase + that برای شدت یک گروه اسمی.",
"because + clause؛ because of + noun phrase. Therefore قید رابط است و به اتصال درست نیاز دارد."
],[E("They repeated the test to confirm the results.","هدف."),E("The problem was so complex that nobody solved it.","so + adjective + that."),E("It was such a difficult test that many students failed.","such + noun phrase.")],"so a difficult test غلط؛ such a difficult test.",[
Q("The team installed sensors ____ measure moisture accurately.",["so that","to","because","such"],1,"to + فعل هدف."),
Q("It was ____ useful method that many researchers adopted it.",["so a","such a","as","too"],1,"such + گروه اسمی."),
Q("The lecture was [A: such] [B: interesting] [C: that] everyone [D: listened].",["A","B","C","D"],0,"so interesting that؛ such قبل از گروه اسمی می‌آید.","error")
]),
L("parallel","advanced","ساختار موازی","Parallel structure","عناصر فهرست و بخش‌های رابط‌های دوتایی باید از یک نوع دستوری باشند.","A and B and C | both A and B | either A or B | not only A but also B",[
"اگر اولین جزء gerund است، جزءهای هم‌رتبه معمولاً gerund باشند؛ اگر مصدر است، اجزای دیگر به همان الگو.",
"both...and, either...or, neither...nor و not only...but also باید ساختار موازی داشته باشند.",
"موازی‌بودن علاوه بر شکل، معنا را هم شامل می‌شود."
],[E("The course teaches reading, writing, and speaking.","هر سه gerund."),E("The system is both efficient and reliable.","دو صفت موازی."),E("They aim to collect data, analyze results, and publish findings.","سه فعل پایه.")],"در گزینه‌ها اگر فقط یک جزء از فهرست شکل متفاوت دارد، آن را بررسی کن.",[
Q("The study involves collecting samples, analyzing data, and ____ results.",["report","reporting","to report","reported"],1,"سه gerund موازی."),
Q("The software is not only affordable but also ____.",["reliably","reliability","reliable","rely"],2,"affordable صفت؛ reliable صفت."),
Q("She enjoys [A: reading], [B: swimming], and [C: to travel] [D: during holidays].",["A","B","C","D"],2,"traveling با reading/swimming موازی است.","error")
]),
L("inversion","advanced","وارونگی","Inversion","در برخی ساختارهای تأکیدی و شرطی جای فعل کمکی و فاعل عوض می‌شود.","Negative adverb + auxiliary + subject + main verb",[
"پس از never, rarely, seldom, hardly, not until در ابتدای بند، وارونگی معمولاً لازم است: Never have I seen...",
"Only after/Only when در ابتدای جمله و Not only در آغاز بند می‌تواند وارونگی در بند اصلی ایجاد کند.",
"شرطی رسمی بدون if: Had I known... / Were I... / Should you need..."
],[E("Rarely do researchers obtain perfect results.","rarely + do + فاعل + فعل پایه."),E("Not until the test ended did we leave.","وارونگی در بند اصلی."),E("Had I known, I would have helped.","معادل If I had known.")],"اگر جمله کمکی ندارد، do/does/did را مطابق زمان اضافه کن؛ فعل اصلی پایه شود.",[
Q("Never ____ such a complex problem before.",["I have seen","have I seen","I saw","seen I have"],1,"پس از Never در آغاز، وارونگی."),
Q("Only after the meeting ____ the decision.",["they announced","did they announce","did announced they","they did announced"],1,"وارونگی بعد از Only after."),
Q("Seldom [A: the students] [B: arrive] [C: late] [D: for class].",["A","B","C","D"],0,"Seldom do the students arrive ...","error")
]),
L("appositives","advanced","بدل و عبارت‌های توصیفی","Appositives & modifiers","گروه اسمی توضیحی را از اسکلت اصلی جمله متمایز کن.","noun, appositive noun phrase, + verb",[
"Appositive اسم یا عبارت اسمی است که اسم پیشین را تعریف می‌کند: Tabriz, a historic city, ...",
"بدل اضافی معمولاً میان ویرگول‌ها قرار می‌گیرد؛ فاعل اصلی پیش از بدل می‌ماند.",
"عبارت توصیفی را نزدیک اسم مورد توصیف قرار بده تا ابهام و misplaced modifier ایجاد نشود."
],[E("Marie Curie, a famous scientist, received two Nobel Prizes.","a famous scientist بدل است."),E("The instrument, designed for field studies, is portable.","designed عبارت توصیفی است؛ is فعل اصلی.")],"بدل را با فاعل جدید اشتباه نگیر یا برایش فعل جدا بدون رابط نگذار.",[
Q("Tabriz, ____ in northwestern Iran, has a rich history.",["a city","is a city","a city is","there is a city"],0,"a city بدل اسمی."),
Q("The pump, ____ for deep wells, operates efficiently.",["design","designs","designed","is designed"],2,"عبارت participial توصیفی."),
Q("The professor, [A: an expert] [B: in linguistics], [C: she] [D: teaches] grammar.",["A","B","C","D"],2,"فاعل The professor کافی است؛ she اضافی است.","error")
]),
L("there-it","advanced","فاعل صوری it و there","Dummy subjects","در ساختارهای وجودی و غیرشخصی از فاعل صوری استفاده می‌کنیم.","There + be + noun | It + be + adjective + to V/that clause",[
"there is/are وجود چیزی را معرفی می‌کند؛ در سبک رسمی، فعل با اسم بعد از خود هماهنگ می‌شود.",
"it برای زمان، هوا و فاصله یا عقب انداختن فاعل طولانی کاربرد دارد: It is important to study.",
"there و it نقش متفاوت دارند؛ there وجودی را نباید برای بیان هوای محیط جایگزین it کرد."
],[E("There are several reasons for the change.","reasons جمع؛ are."),E("It is difficult to predict the results.","it فاعل صوری و to predict فاعل منطقی."),E("It was raining heavily.","بیان هوا.")],"There have been many changes درست؛ There has been many changes در سبک رسمی آزمون غلط است.",[
Q("____ are several factors that affect water quality.",["It","There","They","These is"],1,"there وجودی."),
Q("____ is necessary to review the grammar rules.",["There","That","It","This are"],2,"it فاعل صوری."),
Q("There [A: is] [B: many reasons] [C: for the delay] [D: today].",["A","B","C","D"],0,"reasons جمع؛ there are.","error")
]),
L("ellipsis","advanced","حذف و جانشینی","Ellipsis & substitution","برای پرهیز از تکرار، عناصر حذف‌شده باید به‌درستی قابل بازسازی باشند.","so + auxiliary + S | neither + auxiliary + S | one/ones | do/does/did",[
"برای موافقت مثبت: So do I؛ برای موافقت منفی: Neither do I / Nor do I؛ فعل کمکی مطابق جمله قبلی.",
"one/ones جایگزین اسم شمارش‌پذیر مفرد/جمع می‌شود؛ that/those برای مقایسه هم کاربرد دارند.",
"do/does/did می‌تواند جای فعل قبلی را بگیرد؛ هماهنگی زمان و فاعل را حفظ کن."
],[E("She likes grammar, and so do I.","موافقت مثبت."),E("He cannot swim, and neither can I.","موافقت منفی."),E("I prefer the blue one.","one جایگزین اسم شمارش‌پذیر مفرد.")],"So am I برای جمله با فعل اصلی like غلط است؛ So do I.",[
Q("They have finished the report, and so ____ we.",["do","have","are","did"],1,"جمله قبلی have finished؛ so have we."),
Q("I don't understand this rule, and neither ____ she.",["is","has","does","do"],2,"does با she و فعل اصلی understand."),
Q("The first model is [A: efficient], but the new [B: ones] is [C: more] [D: accurate].",["A","B","C","D"],1,"new one مفرد چون فعل is.","error")
]),
L("degree","advanced","Too, enough و ساختارهای درجه","Degree & emphasis","در آزمون جای صفت، قید و اسم را بعد از too/enough بررسی کن.","too + adj/adv + to V | adj/adv + enough + to V | enough + noun",[
"too + صفت/قید + to-infinitive: شدت بیش از حد لازم یا ممکن؛ enough بعد از صفت/قید و قبل از اسم می‌آید.",
"very فقط شدت را بیان می‌کند و الزاماً نتیجه منع ندارد.",
"too much + noncount، too many + count plural؛ much too + adjective."
],[E("The box is too heavy to lift.","شدت مانع عمل."),E("The equipment is accurate enough to use.","enough پس از صفت."),E("We have enough time to finish.","enough قبل از اسم.")],"enough accurate ترتیب غلط است؛ accurate enough.",[
Q("The solution is ____ concentrated to use safely.",["enough","too","such","many"],1,"too + adjective + to."),
Q("The sample was large ____ to analyze.",["very","too","enough","so that"],2,"large enough + to."),
Q("The researchers were [A: enough careful] [B: to avoid] [C: errors] [D: during the test].",["A","B","C","D"],0,"enough بعد از صفت می‌آید؛ careful enough.","error")
]),
L("commonerrors","advanced","استراتژی Written Expression","Error recognition","برای تشخیص خطا از یک چک‌لیست ثابت استفاده کن؛ صرفاً بر ترجمه تکیه نکن.","1. Verb  2. Agreement  3. Word form  4. Connector  5. Parallelism",[
"ابتدا فاعل و فعل صرف‌شده را پیدا کن؛ توافق، زمان و مجهول را کنترل کن.",
"سپس اسم، article، quantifier، ضمیر و شکل کلمه را بررسی کن.",
"در پایان رابط‌ها، موازی‌بودن، مقایسه و عبارت‌های کاهش‌یافته را بررسی کن؛ گزینه غلط را انتخاب کن، نه اصلاح کامل جمله."
],[E("The results of the analysis are reliable.","نتیجه‌ها جمع؛ نه اسم نزدیک analysis."),E("The method was developed to improve accuracy.","passive + هدف."),E("The study compares the rates of growth in two regions.","مقایسه هم‌نوع.")],"خواندن جمله با ترجمه فارسی ممکن است خطای دستوری را پنهان کند؛ ساختار انگلیسی را مرحله‌ای بررسی کن.",[
Q("The findings [A: of the study] [B: was] [C: published] [D: last month].",["A","B","C","D"],1,"findings جمع است؛ were published.","error"),
Q("Because of [A: the weather], the team [B: decided] [C: postponing] [D: the test].",["A","B","C","D"],2,"decide + to-infinitive؛ to postpone.","error"),
Q("The new device is [A: smaller], [B: lighter], and [C: more efficiently] [D: than the old one].",["A","B","C","D"],2,"ساختار موازی سه صفت؛ more efficient.","error")
])
];
const extraObject=L("objects","foundation","مفعول مستقیم و غیرمستقیم","Direct & indirect objects","مفعول مستقیم معمولاً چیز دریافت‌شده و مفعول غیرمستقیم گیرنده آن است؛ ترتیب آن‌ها به فعل بستگی دارد.","S + V + indirect object + direct object | S + V + direct object + to/for + receiver",[
"افعالی مانند give, send, show و tell معمولاً دو ساختار دارند: give someone something یا give something to someone.",
"افعالی مانند explain, describe و introduce معمولاً به گیرنده با to نیاز دارند: explain something to someone؛ نه explain someone something.",
"در جملات با مفعول و مکمل مفعول، مکمل وضعیت یا ویژگی مفعول را بیان می‌کند: They found the test difficult."
],[E("The professor gave the students a quiz.","students گیرنده؛ a quiz مفعول مستقیم."),E("She explained the rule to her classmates.","explain + direct object + to + receiver."),E("They found the results surprising.","surprising مکمل مفعول results است.")],"ترتیب مفعول‌ها را فقط بر اساس ترجمه انتخاب نکن؛ الگوی خود فعل مهم است.",[
Q("The instructor explained the answer ____ the students.",["for","to","with","of"],1,"explain something to someone."),
Q("He gave ____ a copy of the report.",["to them","them","their","they"],1,"give + گیرنده مفعولی + مفعول مستقیم."),
Q("The supervisor [A: described] [B: us] [C: the process] [D: in detail].",["A","B","C","D"],1,"describe the process to us درست است؛ describe us the process غلط است.","error")
]);
const extraIrregular=L("irregular","tense","افعال بی‌قاعده و قسمت سوم فعل","Irregular verbs","برای زمان‌های گذشته، کامل و مجهول، شکل‌های V2 و V3 را جداگانه تشخیص بده.","Base (V1) — past (V2) — past participle (V3)",[
"گروه یکسان: cut–cut–cut, put–put–put, set–set–set, cost–cost–cost, let–let–let.",
"گروه V2=V3: bring–brought–brought, buy–bought–bought, find–found–found, teach–taught–taught, make–made–made, build–built–built, think–thought–thought, keep–kept–kept, leave–left–left, lose–lost–lost, meet–met–met, feel–felt–felt, sell–sold–sold.",
"گروه سه شکل متفاوت: begin–began–begun, break–broke–broken, choose–chose–chosen, drink–drank–drunk, drive–drove–driven, eat–ate–eaten, fall–fell–fallen, give–gave–given, go–went–gone, know–knew–known, see–saw–seen, speak–spoke–spoken, take–took–taken, write–wrote–written, rise–rose–risen.",
"در گذشته ساده V2؛ پس از have/has/had و در مجهول V3؛ پس از did و modal شکل پایه می‌آید. افعال lay–laid–laid (چیزی را گذاشتن) و lie–lay–lain (دراز کشیدن) را اشتباه نکن."
],[E("The professor wrote the article last year.","past simple؛ wrote."),E("The professor has written three articles.","present perfect؛ written."),E("The article was written in English.","passive؛ written."),E("The water level rose after heavy rain.","rise بی‌مفعول؛ V2 rose.")],"writed و has wrote غلط‌اند. The amount has risen، اما They have raised the amount.",[
Q("The data were ____ from several sources.",["took","take","taken","taking"],2,"مجهول؛ قسمت سوم take = taken."),
Q("The groundwater level has ____ significantly.",["rose","risen","raise","rising"],1,"بعد از has قسمت سوم rise = risen."),
Q("The team [A: has] [B: wrote] [C: a detailed] [D: report].",["A","B","C","D"],1,"بعد از has قسمت سوم written لازم است.","error")
]);
lessons.splice(lessons.findIndex(l=>l.id==="present"),0,extraObject);
lessons.splice(lessons.findIndex(l=>l.id==="future"),0,extraIrregular);
