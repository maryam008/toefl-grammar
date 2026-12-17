/* Supplemental original teaching notes and practice; initial question IDs remain stable. */
const coaching={
};
function coach(id,incorrect,correct,steps,qs){
 const l=lessons.find(x=>x.id===id); if(!l)throw Error(id);
 l.coach={incorrect,correct,steps};
 l.questions.push(...qs);
}
const S=(s,a,b,c,d,k,e)=>Q(s,[a,b,c,d],k,e);
const X=(s,k,e)=>Q(s,["A","B","C","D"],k,e,"error");
coach("sentence","The results of the survey surprising.","The results of the survey were surprising.",[
"از عبارت of the survey عبور کن. کلمه results هسته فاعل است و جمع است.",
"surprising صفت است و به‌تنهایی فعل صرف‌شده نیست. جمله به be نیاز دارد.",
"were هم زمان گذشته و هم جمع‌بودن فاعل را نشان می‌دهد."
],[
S("The amount of water stored in the reservoirs ____ every month.","varying","varies","to vary","variation",1,"فاعل amount مفرد است. stored عبارت وصفی و varies فعل اصلی است."),
S("____ in several areas of Iran have affected agricultural production.","Drought conditions","Because of drought","Drought occurs","When drought",0,"have affected فعل اصلی جمع است؛ فقط گزینه A فاعل جمع کامل می‌دهد."),
X("The new [A: system] [B: designed] to reduce costs [C: operate] [D: efficiently].",2,"فاعل system مفرد و فعل اصلی operate است؛ باید operates باشد.")
]);
coach("agreement","One of the experiments are incomplete.","One of the experiments is incomplete.",[
"فاعل اصلی One است نه experiments؛ عبارت of the experiments فقط آن را مشخص می‌کند.",
"One مفرد است، پس فعل هم مفرد.",
"با one of, each of و every one of این آزمایش را انجام بده."
],[
S("The number of participants in the workshop ____ significantly.","have increased","has increased","are increasing","increase",1,"فاعل the number مفرد است؛ has increased."),
S("The professor, along with two assistants, ____ the samples.","examine","have examined","examines","are examining",2,"along with تعداد فاعل professor را تغییر نمی‌دهد."),
X("Neither [A: of the answers] [B: are] [C: correct] [D: according to the key].",1,"Neither of در سبک رسمی آزمون معمولاً مفرد است؛ is correct.")
]);
coach("fragments","Because the samples were contaminated.","Because the samples were contaminated, the experiment was repeated.",[
"because آغاز یک بند وابسته است؛ حتی اگر فاعل و فعل داشته باشد، به جمله اصلی نیاز دارد.",
"جمله اصلی مستقل the experiment was repeated را اضافه کن.",
"در تست، تعداد بندهای مستقل و رابط میان آن‌ها را بشمار."
],[
S("After the researchers completed the investigation, ____ .","the results were published","because the results","the results publishing","and the results",0,"بند وابسته زمانی قبلاً کامل است؛ بند مستقل با فاعل و فعل لازم است."),
S("The first model was inaccurate; ____ , the researchers developed a new one.","although","therefore","because","despite",1,"بعد از نقطه‌ویرگول، therefore قید رابط نتیجه است."),
X("Because [A: the pressure] [B: was high], [C: and] the valve [D: opened automatically].",2,"and اضافی است؛ بند وابسته because و بند اصلی بدون and متصل می‌شوند.")
]);
coach("wordorder","Can you tell me where does the train stop?","Can you tell me where the train stops?",[
"سؤال مستقیم Can you tell me…? است و وارونگی سؤال در بخش اصلی رخ داده.",
"بخش where the train stops نقش مفعول tell را دارد، پس ترتیب خبری می‌خواهد.",
"does حذف می‌شود و stops برای train مفرد صرف می‌شود."
],[
S("It is not clear why ____ during the test.","did the sensor fail","the sensor failed","failed the sensor","the sensor did failed",1,"why-clause غیرمستقیم است؛ subject + finite verb."),
S("The equipment is ____ checked before use.","regularly","regular","regularity","regulate",0,"قید تکرار پس از be و قبل از past participle می‌آید."),
X("The teacher [A: asked] [B: what] [C: did the student mean] [D: by that statement].",2,"سؤال غیرمستقیم: what the student meant.")
]);
coach("objects","The instructor explained us the rule.","The instructor explained the rule to us.",[
"the rule مفعول مستقیم است؛ us گیرنده است.",
"فعل explain در این ساختار مانند give عمل نمی‌کند؛ بعد از مفعول مستقیم to لازم است.",
"ترتیب درست: explain + thing + to + person."
],[
S("The librarian showed ____ the new reference books.","to the students","the students","their","they",1,"show + indirect object + direct object."),
S("The team found the new method ____ .","effectiveness","effectively","effective","effect",2,"مکمل مفعول بعد از found صفت effective است."),
X("The guide [A: introduced] the visitors [B: with] the new exhibit [C: during] [D: the tour].",1,"introduce someone to something؛ with باید to شود.")
]);
coach("present","The laboratory measure temperature daily.","The laboratory measures temperature daily.",[
"daily نشان‌دهنده عمل تکراری است، پس حال ساده.",
"فاعل laboratory مفرد است؛ فعل مثبت باید -s بگیرد.",
"اگر جمله منفی شود: The laboratory does not measure…، -s روی does منتقل می‌شود."
],[
S("The moon ____ around the earth.","orbit","orbits","is orbit","orbiting",1,"واقعیت عمومی و فاعل مفرد؛ orbits."),
S("This software ____ large files efficiently.","process","processes","processing","to process",1,"فاعل سوم شخص مفرد؛ processes."),
X("The research team [A: does] not [B: uses] the equipment [C: on] [D: weekends].",1,"بعد از does not فعل پایه use لازم است.")
]);
coach("past","While she was work, the phone rang.","While she was working, the phone rang.",[
"عمل طولانی در پس‌زمینه working است؛ past continuous با was + V-ing ساخته می‌شود.",
"ring یک رویداد کوتاه در همان زمان است، past simple.",
"به جای حفظ کردن while، مفهوم عمل در جریان و رویداد کوتاه را پیدا کن."
],[
S("The technicians ____ the machine when the alarm sounded.","had repair","were repairing","repair","will repair",1,"فعالیت در جریان در زمان گذشته؛ were repairing."),
S("The university ____ the program in 2005.","establishes","has established","established","establishing",2,"زمان پایان‌یافته گذشته؛ V2."),
X("The researcher [A: did] not [B: recorded] the temperature [C: before] [D: the test].",1,"did not + record.")
]);
coach("irregular","The report has been wrote.","The report has been written.",[
"has been نشانه present perfect passive است.",
"در مجهول به قسمت سوم فعل نیاز داریم؛ write–wrote–written.",
"wrote فقط گذشته ساده است؛ written در perfect و passive."
],[
S("The team has ____ several approaches.","chose","chosen","choose","choosing",1,"choose–chose–chosen؛ has + V3."),
S("A bridge was ____ across the river.","build","built","building","builded",1,"build–built–built؛ مجهول requires V3."),
X("The students [A: had] [B: began] their project [C: before] [D: the deadline].",1,"بعد از had باید begun بیاید.")
]);
coach("future","We will begin when the director will arrive.","We will begin when the director arrives.",[
"بند اصلی درباره آینده است: will begin.",
"when the director arrives بند قیدی زمان است؛ زمان حال ساده در معنای آینده.",
"will در این بند عادی حذف می‌شود؛ arrive با فاعل مفرد به arrives تبدیل می‌شود."
],[
S("By the end of the month, we ____ all the samples.","will have tested","will testing","test","were testing",0,"future perfect برای عمل کامل‌شده تا نقطه آینده."),
S("As soon as the bus ____, we will leave.","will come","comes","coming","would come",1,"بند زمانی آینده؛ present simple."),
X("We will leave [A: before] the storm [B: will reach] [C: the city] [D: tonight].",1,"در بند زمانی: reaches.")
]);
coach("continuous","The technicians repairing the pump now.","The technicians are repairing the pump now.",[
"now عمل جاری را نشان می‌دهد؛ continuous مناسب است.",
"repairing به‌تنهایی فعل صرف‌شده نیست؛ be لازم است.",
"technicians جمع است، پس are repairing."
],[
S("Look! The water ____ rapidly.","rises","is rising","rose","to rise",1,"Look توجه به عمل جاری جلب می‌کند."),
S("At this time next week, I ____ for the conference.","will be preparing","prepared","have preparing","prepare",0,"future continuous."),
X("The students [A: are] [B: study] [C: for] [D: their final exam].",1,"be + V-ing: studying.")
]);
coach("perfect","She has visited the city last year.","She visited the city last year.",[
"last year در این جمله بازه پایان‌یافته و مشخص گذشته است.",
"present perfect با چنین زمان صریح پایان‌یافته معمولاً مناسب نیست.",
"گذشته ساده visited را استفاده کن. بدون زمان مشخص: She has visited the city."
],[
S("The students ____ three grammar units so far.","completed","have completed","completing","had complete",1,"so far = تا حال؛ have completed."),
S("The equipment had been repaired before the technician ____ .","arrived","has arrived","arriving","will arrive",0,"رویداد متأخر گذشته ساده؛ تعمیر پیش از آن."),
X("We [A: have] [B: know] each other [C: for] [D: five years].",1,"have known؛ know–knew–known.")
]);
coach("perfectcontinuous","He has been work here since May.","He has been working here since May.",[
"since May نقطه آغاز و دوره تا اکنون را نشان می‌دهد.",
"برای مدت فعالیت از has been استفاده شده.",
"پس از been در perfect continuous شکل -ing لازم است."
],[
S("The scientists ____ the same problem since last spring.","have been studying","has studied","will study","were study",0,"فاعل جمع و فعالیت ادامه‌دار تا حال."),
S("She ____ for two hours when her friend arrived.","has been waiting","had been waiting","was wait","will wait",1,"مدت قبل از نقطه‌ای در گذشته؛ past perfect continuous."),
X("The machine [A: had] [B: been] [C: runs] for several hours [D: before it stopped].",2,"had been running برای فعالیت ادامه‌دار.")
]);
coach("tensecontrast","The author has published this paper in 2018.","The author published this paper in 2018.",[
"زمان 2018 صریح و پایان‌یافته است.",
"گذشته ساده با این مرجع زمانی تناسب دارد.",
"اگر اثر یا تجربه تا حال مدنظر باشد، سال را حذف کن: has published this paper."
],[
S("The researchers ____ the site in 2015 and have studied it ever since.","discovered","have discovered","discover","are discovering",0,"رویداد کشف در 2015 گذشته ساده؛ ادامه مطالعه تا حال جداست."),
S("So far, nobody ____ the exact cause of the failure.","identified","has identified","had identify","identifies yesterday",1,"so far تا اکنون؛ present perfect."),
X("Since the experiment [A: began], the temperature [B: rises] steadily [C: by] [D: five degrees].",1,"برای تغییر تجمعی از شروع تا حال has risen مناسب است.")
]);
coach("passive","The samples were analyze yesterday.","The samples were analyzed yesterday.",[
"فاعل samples دریافت‌کننده عمل analyze است، پس مجهول.",
"yesterday یعنی گذشته؛ be با فاعل جمع: were.",
"پس از be مجهول، V3: analyzed. عامل انجام‌دهنده ضرورتی ندارد."
],[
S("All applications must ____ by Friday.","be submitted","submit","be submitting","been submitted",0,"modal + be + قسمت سوم."),
S("The old building ____ at the moment.","renovates","is being renovated","has renovate","renovating",1,"عمل مجهول در جریان: is being + V3."),
X("The findings [A: will] [B: be] [C: present] at the conference [D: tomorrow].",2,"will be presented.")
]);
coach("modals","The students should to study harder.","The students should study harder.",[
"should از modalهای مرکزی است.",
"پس از modal، bare infinitive یا فعل پایه بدون to می‌آید.",
"برای گذشته: should have studied، نه should studied."
],[
S("The device might ____ during transport.","have been damaged","has damaged","had damaged","having damaged",0,"modal perfect passive: might have been + V3."),
S("All visitors must ____ the safety rules.","obey","obeys","to obey","obeyed",0,"modal + فعل پایه."),
X("She [A: may] [B: has] completed the work [C: before] [D: the meeting].",1,"may have completed.")
]);
coach("conditionals","If they would study, they would pass.","If they studied, they would pass.",[
"معنای جمله فرضی و غیرواقعی در حال است؛ conditional type 2.",
"بند if: past simple؛ studied.",
"بند نتیجه: would + base verb؛ would pass."
],[
S("If the sample had been larger, the results ____ more reliable.","will be","would have been","are","would being",1,"شرط نوع سوم؛ would have + V3."),
S("Unless the rain stops, we ____ the trip.","will postpone","had postponed","would postponed","postponing",0,"unless = if not؛ شرط واقعی آینده."),
X("If the water [A: had reached] the pump, it [B: would operate] [C: yesterday] [D: without difficulty].",1,"نتیجه خلاف واقع گذشته؛ would have operated.")
]);
coach("subjunctive","They suggested that he goes home.","They suggested that he go home.",[
"suggest در معنای پیشنهاد، در سبک رسمی آمریکایی با that-clause التزامی می‌آید.",
"فعل در شکل پایه قرار می‌گیرد؛ سوم شخص مفرد هم -s ندارد.",
"با that he be… هم همین منطق اجرا می‌شود."
],[
S("It is essential that every student ____ the instructions.","reads","read","reading","has read",1,"وجه التزامی بعد از essential that؛ base verb."),
S("The supervisor requested that the report ____ before noon.","is reviewed","be reviewed","was review","review",1,"مجهول التزامی: be reviewed."),
X("The committee [A: recommended] that the experiment [B: is] [C: repeated] [D: immediately].",1,"در این ساختار رسمی be repeated.")
]);
coach("gerundinf","They decided studying the issue further.","They decided to study the issue further.",[
"decide در الگوی رایج با to-infinitive می‌آید.",
"تو باید الگوی فعل پیشین را بشناسی، نه صرفاً معنی فعل دوم.",
"پس از avoid/consider/enjoy برعکس، -ing متداول و لازم است."
],[
S("She admitted ____ the wrong file.","to send","sending","send","sent",1,"admit + gerund."),
S("The students were capable of ____ the problem.","solve","solving","to solve","solved",1,"of حرف اضافه؛ V-ing."),
X("They [A: hope] [B: obtaining] a better result [C: in] [D: the next test].",1,"hope + to obtain.")
]);
coach("causative","The teacher made him to rewrite the answer.","The teacher made him rewrite the answer.",[
"make در ساختار سببی فعال پس از مفعول، فعل پایه می‌گیرد.",
"him مفعول و rewrite انجام عمل است؛ to حذف می‌شود.",
"در مجهول be made to rewrite درست است؛ تغییرشکل فعل مهم است."
],[
S("The professor had the assistant ____ the documents.","to check","check","checked","checking",1,"have + person + base verb."),
S("She got her colleague ____ the problem.","explain","to explain","explained","explaining",1,"get + person + to-infinitive."),
X("The workers [A: were made] [B: wait] [C: outside] [D: the building].",1,"مجهول make: were made to wait.")
]);
coach("participles","The film was bored, and the audience was boring.","The film was boring, and the audience was bored.",[
"film علت احساس کسالت است؛ صفت -ing.",
"audience احساس کسالت را تجربه می‌کند؛ صفت -ed.",
"جفت‌های interested/interesting، surprised/surprising و excited/exciting مشابه‌اند."
],[
S("The experiment produced ____ results.","surprised","surprising","surprise","surprisingly",1,"نتایج باعث شگفتی می‌شوند؛ surprising."),
S("The students ____ by the lecture asked many questions.","inspiring","inspired","inspire","inspired them",1,"inspired = who were inspired."),
X("The visitors felt [A: exciting] [B: about] [C: their upcoming] [D: trip].",0,"felt excited حالت احساسی بازدیدکنندگان است؛ exciting یعنی ایجادکننده هیجان.")
]);
coach("nouns","The laboratory needs more equipments.","The laboratory needs more equipment.",[
"equipment در کاربرد عمومی noncount است؛ -s نمی‌گیرد.",
"برای شمارش ابزارها از pieces of equipment استفاده کن.",
"more هم با اسم شمارش‌پذیر و هم غیرقابل شمارش می‌آید؛ نوع اسم تعیین‌کننده است."
],[
S("The technician gave us some useful ____ .","advices","advice","an advice","advises",1,"advice غیرقابل شمارش است."),
S("Several ____ of evidence supported the claim.","piece","pieces","equipments","information",1,"pieces of evidence شمارش واحدهای evidence."),
X("The [A: informations] [B: provided] in the report [C: was] [D: accurate].",0,"information غیرقابل شمارش و با was هماهنگ است.")
]);
coach("articles","She is an European researcher.","She is a European researcher.",[
"انتخاب a/an به صدا وابسته است، نه حروف اول نوشتاری.",
"European با صدای /y/ شروع می‌شود و بنابرین a می‌گیرد.",
"hour برعکس با صدای واکه آغاز می‌شود: an hour."
],[
S("It took almost ____ hour to complete the test.","a","an","many","Ø",1,"hour صدای واکه دارد."),
S("____ knowledge is essential for scientific progress. (general)","A","An","Ø (no article)","A few",2,"knowledge در معنای عمومی noncount و بدون article."),
X("He is [A: an] [B: useful] member [C: of] [D: the team].",0,"useful با /y/ آغاز می‌شود؛ a useful.")
]);
coach("quantifiers","Few information was available.","Little information was available.",[
"information غیرقابل شمارش است، پس few نمی‌آید.",
"little یعنی اطلاعات بسیار کم؛ تقریباً ناکافی.",
"a little یعنی مقداری اطلاعات وجود دارد. معنی مثبت/منفی را هم بررسی کن."
],[
S("Only ____ students understood the complex rule.","a few","a little","much","little",0,"students شمارش‌پذیر جمع؛ a few."),
S("The study requires ____ time than expected.","many","more","much many","several",1,"time غیرقابل شمارش، comparative more."),
X("There [A: are] [B: much] [C: problems] [D: with the model].",1,"مشکلات شمارش‌پذیر جمع؛ many problems.")
]);
coach("pronouns","The supervisor gave she a certificate.","The supervisor gave her a certificate.",[
"she ضمیر فاعلی است؛ در اینجا بعد از فعل gave گیرنده مفعول است.",
"her شکل مفعولی she است.",
"ضمیر ملکی her + noun و hers مستقل است؛ نقش هر کدام را بررسی کن."
],[
S("The equipment belongs to ____ .","they","their","them","theirs",2,"بعد از حرف اضافه to ضمیر مفعولی."),
S("These notes are ____, not yours.","my","mine","me","I",1,"mine ضمیر ملکی مستقل."),
X("The researchers [A: collected] the samples [B: by] [C: himself] [D: yesterday].",2,"researchers جمع؛ themselves.")
]);
coach("adjadverb","The results appear accurately.","The results appear accurate.",[
"appear در این معنی linking verb است، یعنی به نظر رسیدن.",
"پس از linking verb مکمل فاعل به صورت adjective می‌آید.",
"accurately قید است و برای چگونگی انجام عمل مناسب است: measure accurately."
],[
S("The students answered the questions ____ .","correct","correction","correctly","correctness",2,"قید برای توصیف answered."),
S("The solution seems ____ .","easily","easy","easiness","ease",1,"seems فعل ربطی؛ صفت."),
X("The engineer [A: carefully] [B: tested] the [C: reliably] [D: equipment].",2,"قبل از اسم equipment صفت reliable لازم است.")
]);
coach("wordforms","The accuracy of the instrument is improvement.","The accuracy of the instrument is important.",[
"پس از is در این جمله صفت مکمل فاعل می‌خواهیم که اهمیت را توصیف کند.",
"important صفت، importance اسم، importantly قید است.",
"همیشه جایگاه کلمه و معنای جمله را با هم بررسی کن."
],[
S("The ____ of this technique was demonstrated.","effective","effectively","effectiveness","effectuate",2,"the ___ of: اسم effectiveness."),
S("The new procedure will ____ the process.","simplification","simplify","simple","simply",1,"will + base verb."),
X("The [A: reliable] equipment [B: measures] the temperature [C: accuracy] [D: every minute].",2,"چگونگی measures: accurately.")
]);
coach("comparison","The new model is more cheaper than the old one.","The new model is cheaper than the old one.",[
"cheap صفت کوتاه است و در comparative به cheaper تبدیل می‌شود.",
"cheaper خود علامت مقایسه دارد؛ more اضافی است.",
"مقایسه دو مدل با than تکمیل می‌شود."
],[
S("This year's rainfall was greater than ____ of last year.","those","that","it","they",1,"that جایگزین rainfall غیرقابل شمارش است."),
S("The new tool is ____ expensive as the old one.","so","more","as","most",2,"as + adjective + as."),
X("This [A: is] the [B: most] [C: easiest] method [D: available].",1,"easiest خودش superlative است؛ most حذف شود.")
]);
coach("prepositions","The results depend of many factors.","The results depend on many factors.",[
"فعل depend یک ترکیب ثابت با on دارد.",
"حرف اضافه را همراه فعل حفظ کن، نه با معنی جداگانه فارسی.",
"بعد از on می‌تواند اسم یا gerund بیاید: depend on collecting data."
],[
S("The new instrument is similar ____ the previous model.","with","to","from","of",1,"similar to."),
S("We are interested ____ studying the process.","at","on","in","for",2,"interested in + gerund."),
X("The project [A: was completed] [B: in] [C: Monday] [D: morning].",1,"روز مشخص: on Monday morning.")
]);
coach("coordinators","The study was difficult, but although the team continued.","The study was difficult, but the team continued.",[
"دو بند مستقل کامل و رابطه تضاد داریم.",
"but رابط هم‌پایه است؛ برای رابطه تضاد میان دو بند مستقل انتخاب مستقیم و روشن است.",
"اگر although انتخاب شود، باید فقط همان رابط به‌صورت Although the study was difficult, the team continued استفاده شود؛ but although اینجا اضافی و ناقص است."
],[
S("The data were incomplete, ____ the study was repeated.","or","so","yet","although",1,"so نتیجه منطقی."),
S("The method is simple ____ expensive.","but","because","despite","so that",0,"دو صفت هم‌رتبه با but."),
X("The data [A: were missing], [B: so therefore] the team [C: repeated] [D: the experiment].",1,"so therefore تکرار رابط نتیجه در این الگو؛ so یا نقطه‌ویرگول + therefore.")
]);
coach("subordinators","Despite it was cold, the team worked.","Although it was cold, the team worked.",[
"it was cold بند کامل فاعل + فعل است.",
"despite حرف اضافه است و گروه اسمی/gerund می‌گیرد: despite the cold.",
"although رابط وابسته‌ساز است و می‌تواند بند کامل را بگیرد."
],[
S("____ the heavy traffic, we arrived on time.","Although","Despite","Because","While",1,"despite + noun phrase."),
S("The research was postponed ____ funding was unavailable.","because of","because","despite","due to",1,"because + clause."),
X("The study continued [A: although] [B: the difficulties] [C: in] [D: collecting data].",0,"اگر بعد از آن فقط گروه اسمی است، despite the difficulties درست است.")
]);
coach("relative","The researcher which published the paper is famous.","The researcher who published the paper is famous.",[
"اسم پیشین researcher انسان است.",
"بند وصفی به فاعل برای published نیاز دارد؛ who این نقش را دارد.",
"which برای چیزها؛ whom برای مفعول رسمی؛ whose مالکیت."
],[
S("The professor ____ lecture was cancelled is ill.","which","whose","whom","where",1,"مالکیت: whose lecture."),
S("The city ____ the conference took place is historic.","where","what","whose","who",0,"where برای مکان."),
X("The building, [A: that] was built in 1900, [B: is] now [C: used] [D: as a museum].",0,"بند وصفی غیرمحدودکننده پس از ویرگول؛ which.")
]);
coach("reduced","The samples were collected yesterday were tested.","The samples collected yesterday were tested.",[
"دو فعل were collected و were tested بدون رابط نمی‌توانند در یک بند مستقل باشند.",
"بند وصفی مجهول that were collected را به collected کاهش بده.",
"were tested فعل اصلی باقی می‌ماند."
],[
S("The students ____ at the library prepared for the exam.","studying","were studying","study","studied them",0,"-ing عبارت وصفی فعال؛ prepared فعل اصلی."),
S("The report ____ by the committee was published.","approved","was approved","approval","approves",0,"reduced relative passive؛ approved."),
X("The bridge [A: was built] in the 18th century [B: attracts] many tourists [C: every] [D: year].",0,"was built بدون relative pronoun اضافه است؛ built یا that was built.")
]);
coach("nounclause","I wonder what did he discover.","I wonder what he discovered.",[
"what-clause مفعول wonder است و سؤال غیرمستقیم محسوب می‌شود.",
"در آن ترتیب خبری subject + verb را حفظ کن.",
"did حذف و discover به شکل گذشته discovered صرف می‌شود."
],[
S("____ we will finish on time depends on the weather.","Whether","Because","Although","Despite",0,"Whether-clause در جایگاه فاعل."),
S("The researchers asked how long ____ .","did the test last","the test lasted","lasted the test","the test did last it",1,"بند اسمی: how long the test lasted."),
X("The students [A: asked] [B: when] [C: would the exam begin] [D: tomorrow].",2,"سؤال غیرمستقیم: when the exam would begin.")
]);
coach("purpose-result","It was so a complicated problem that nobody solved it.","It was such a complicated problem that nobody solved it.",[
"بعد از such گروه اسمی می‌آید: a complicated problem.",
"بعد از so فقط صفت/قید در الگوی so…that می‌آید.",
"معادل: The problem was so complicated that nobody solved it."
],[
S("The sensor was installed ____ collect accurate data.","so that","in order to","because of","such that",1,"in order to + فعل پایه؛ هدف."),
S("The test was ____ difficult that only a few passed.","such","so","too much","enough",1,"so + adjective + that."),
X("They bought the device [A: in order] [B: measuring] the pressure [C: more] [D: accurately].",1,"in order to measure.")
]);
coach("parallel","The project involves collecting data, analyzing results, and to write reports.","The project involves collecting data, analyzing results, and writing reports.",[
"با and آخرین جزء فهرست را به دو جزء اول وصل کرده‌ایم.",
"collecting و analyzing هر دو gerund هستند.",
"جزء سوم هم باید gerund باشد: writing."
],[
S("The course aims to improve reading, writing, and ____ .","to speak","spoke","speaking","speeching",2,"reading, writing, speaking موازی."),
S("She is both intelligent and ____ .","ambition","ambitious","ambitiously","ambitiousness",1,"دو صفت بعد از both…and."),
X("The device [A: is] [B: inexpensive], [C: portable], and [D: efficiency].",3,"سومین جزء باید صفت efficient باشد، نه اسم efficiency.")
]);
coach("inversion","Never I have seen such a result.","Never have I seen such a result.",[
"Never قید منفی تأکیدی در ابتدای بند است.",
"حال کامل قبلاً فعل کمکی have دارد؛ آن را قبل از فاعل بیاور.",
"main verb seen در جای اصلی باقی می‌ماند. بدون auxiliary از do/does/did استفاده کن."
],[
S("Rarely ____ such accurate results.","the team obtains","does the team obtain","the team obtain does","obtains the team does",1,"rarely در آغاز؛ does + subject + base."),
S("Had we known about the delay, we ____ earlier.","would have left","will leave","left","have left",0,"Had we known = If we had known؛ شرط سوم."),
X("Only after the test [A: ended] [B: we realized] [C: the mistake] [D: in the calculation].",1,"وارونگی بند اصلی: did we realize.")
]);
coach("appositives","The city, it is a historic center, attracts tourists.","The city, a historic center, attracts tourists.",[
"فاعل اصلی The city است و attracts فعل اصلی.",
"عبارت a historic center بدل اسمی توضیحی است و فعل جدا نمی‌خواهد.",
"اگر بند وصفی کامل می‌خواهی: which is a historic center."
],[
S("The Amazon, ____ in South America, is a vast river.","a major river","is a major river","it is a major river","a major river is",0,"a major river بدل اسمی."),
S("The device, ____ for laboratory use, is accurate.","designed","designs","is designed","designing it",0,"participial modifier قبل از فعل اصلی is."),
X("The professor, [A: a specialist] [B: in biology], [C: he] [D: teaches] several courses.",2,"فاعل professor دارد؛ he اضافی است.")
]);
coach("there-it","There is important to study regularly.","It is important to study regularly.",[
"در این جمله وجود یک شیء معرفی نشده است.",
"important to study ساختار it صوری + صفت + infinitive است.",
"there is/are برای وجود اسم: There are many reasons."
],[
S("____ is estimated that the lake contains many species.","There","It","They","These are",1,"It is estimated that…"),
S("There ____ several methods for solving this problem.","is","are","was","be",1,"several methods جمع؛ are."),
X("It [A: are] [B: difficult] [C: to predict] [D: the outcome].",0,"It is difficult.")
]);
coach("ellipsis","She likes English, and so am I.","She likes English, and so do I.",[
"فعل اصلی likes در جمله قبلی modal یا be ندارد.",
"برای توافق مثبت از so + do + I استفاده کن.",
"اگر جمله قبلی be داشته باشد، so am I مناسب می‌شود."
],[
S("He did not attend the lecture, and neither ____ I.","did","do","was","have",0,"مطابقت با did not."),
S("The blue pens are new, but the black ____ are older.","one","ones","it","them",1,"pens جمع؛ ones."),
X("She [A: is] interested in linguistics, and [B: so] [C: do] [D: I].",2,"فعل be: so am I.")
]);
coach("degree","The solution is enough strong to clean the surface.","The solution is strong enough to clean the surface.",[
"enough بعد از adjective یا adverb می‌آید.",
"قید enough قبل از noun می‌آید: enough water.",
"too + adjective + to بیان شدت مانع است؛ معنی دو ساختار متفاوت است."
],[
S("The water is ____ cold to swim in.","too","enough","such","many",0,"too + adjective + to."),
S("The team has ____ resources to complete the work.","enough","too","very","such that",0,"enough قبل از اسم."),
X("The scientists [A: worked] [B: enough] [C: carefully] [D: to avoid errors].",1,"enough بعد از قید: carefully enough.")
]);
coach("commonerrors","The results of the study was reliable.","The results of the study were reliable.",[
"مرحله اول: هسته فاعل results را پیدا کن و of the study را کنار بگذار.",
"مرحله دوم: فعل was از نظر تعداد با results هماهنگ نیست.",
"مرحله سوم: سایر بخش‌ها درست‌اند؛ فقط was به were تبدیل می‌شود."
],[
X("The equipment [A: used] in the laboratory [B: are] [C: inspected] [D: daily].",1,"equipment غیرقابل شمارش و مفرد؛ is inspected."),
X("The researcher [A: avoided] [B: to repeat] [C: the same mistake] [D: during the test].",1,"avoid + gerund: repeating."),
X("The new model [A: was] [B: more accurate] [C: and] [D: efficiently] than the old one.",3,"دو صفت موازی: more accurate and efficient.")
]);
