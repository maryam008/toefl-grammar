"use strict";
const KEY="grammar-lab-course-v1";
const app=document.querySelector("#app"), courseNav=document.querySelector("#courseNav"), crumb=document.querySelector("#crumb");
const fa=n=>Number(n).toLocaleString("fa-IR");
const pct=(n,d)=>d?Math.round(n/d*100):0;
const lessonById=Object.fromEntries(lessons.map(l=>[l.id,l]));
const allQuestions=[...lessons.flatMap(l=>l.questions.map((q,i)=>({...q,id:l.id+"-"+i,lessonId:l.id}))),...bookCases.map(b=>b.variation)];
const byQ=Object.fromEntries(allQuestions.map(q=>[q.id,q]));
const groupIcons=["Sv","T","V","Aa","C","↻"];
function safeLoad(){
 const fresh={scores:{},read:{},mistakes:{},answered:0,correct:0,last:"sentence",tests:[],topicStats:{},deck:{},days:{},diagnostic:null,daily:{},attempted:{},bookAnswers:{},bookLast:1,puzzles:{},puzzlePoints:0};
 try{
  const x=JSON.parse(localStorage.getItem(KEY)||"{}"), out={...fresh,...x};
  for(const [id,v] of Object.entries(out.scores||{})){if(!v.total)out.scores[id]={...v,total:3,legacyBest:v.best};}
  return out;
 }catch{return fresh}
}
let state=safeLoad(),view={name:"home"},quiz=null,quizTimer=null,expanded=new Set(["foundation"]),filterText="",groupFilter=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){console.warn("Local progress could not be saved",e)}};
const esc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const mastered=l=>{const s=state.scores[l.id];return !!s&&s.total===l.questions.length&&s.best>=Math.ceil(l.questions.length*.8)};
const masteredCount=()=>lessons.filter(mastered).length;
const wrongCount=()=>Object.keys(state.mistakes).filter(k=>byQ[k]).length;
const nextLesson=()=>recommendedLessons(1)[0]||lessonById[state.last]||lessons[0];
function dateKey(d=new Date()){const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,"0"),n=String(d.getDate()).padStart(2,"0");return y+"-"+m+"-"+n}
function addDays(n){const d=new Date();d.setDate(d.getDate()+n);return dateKey(d)}
function dueQuestions(){const today=dateKey(),ids=new Set(Object.keys(state.mistakes));for(const [id,d] of Object.entries(state.deck))if(d.due<=today)ids.add(id);return Array.from(ids).map(id=>byQ[id]).filter(Boolean)}
function topicRate(gid){const t=state.topicStats[gid];return t?.total?pct(t.correct,t.total):null}
function weakness(g){const d=state.diagnostic?.groups?.[g.id],t=state.topicStats[g.id];return t?.total>=5? t.correct/t.total : d?.total?d.correct/d.total:null}
function recommendedLessons(n=2){
 const candidates=lessons.filter(l=>!mastered(l));
 if(!state.diagnostic&&!Object.values(state.topicStats).some(t=>t.total>=5))return candidates.slice(0,n);
 return candidates.sort((a,b)=>{const sa=weakness(groupOf(a)),sb=weakness(groupOf(b));return (sa??.62)-(sb??.62)||lessons.indexOf(a)-lessons.indexOf(b)}).slice(0,n)
}
function todayCount(){return state.days[dateKey()]||0}
function streak(){let d=new Date(),count=0;if(!state.days[dateKey(d)])d.setDate(d.getDate()-1);while(state.days[dateKey(d)]){count++;d.setDate(d.getDate()-1)}return count}
function adaptiveQuestions(limit=12){
 const due=shuffle(dueQuestions()).slice(0,Math.min(6,limit));
 const chosen=new Set(due.map(q=>q.id));
 const sorted=shuffle(allQuestions.filter(q=>!chosen.has(q.id))).sort((a,b)=>{const w1=weakness(groupOf(lessonById[a.lessonId]))??.6,w2=weakness(groupOf(lessonById[b.lessonId]))??.6;return w1-w2||((state.attempted[a.id]||0)-(state.attempted[b.id]||0))});
 return [...due,...sorted.slice(0,limit-due.length)]
}
function groupOf(l){return groups.find(g=>g.id===l.group)}
function courseProgress(g){const ls=lessons.filter(l=>l.group===g.id);return [ls.filter(mastered).length,ls.length]}
function stemHTML(s){return esc(s).replace(/\[([A-D]):([^\]]+)\]/g,'<span class="err-part">[$1: $2]</span>')}
function btn(label,action,value="",cls=""){return '<button class="btn '+cls+'" data-action="'+action+'"'+(value?' data-value="'+esc(value)+'"':'')+'>'+label+'</button>'}
function bar(n,d,accent=""){return '<div class="bar" '+(accent?'style="--accent:'+accent+'"':'')+' role="progressbar" aria-valuenow="'+pct(n,d)+'" aria-valuemin="0" aria-valuemax="100"><span style="width:'+pct(n,d)+'%"></span></div>'}
function stats(){return '<div class="stats"><div class="stat"><div class="stat-icon">▤</div><div><b>'+fa(masteredCount())+' / '+fa(lessons.length)+'</b><span>درس‌های مسلط‌شده</span></div></div><div class="stat"><div class="stat-icon">✓</div><div><b>'+fa(pct(state.correct,state.answered))+'٪</b><span>دقت پاسخ‌ها</span></div></div><div class="stat"><div class="stat-icon">↻</div><div><b>'+fa(wrongCount())+'</b><span>سؤال برای مرور</span></div></div></div>'}
function moduleCard(g,i){const [done,total]=courseProgress(g);return '<button class="module-card" style="--accent:'+g.color+'" data-action="group" data-value="'+g.id+'"><div class="module-top"><div class="module-icon">'+groupIcons[i]+'</div><div><h3>'+g.title+'</h3><div class="en">'+g.en+'</div></div></div><p>'+fa(total)+' درس آموزشی و '+fa(lessons.filter(l=>l.group===g.id).reduce((a,l)=>a+l.questions.length,0))+' تمرین</p>'+bar(done,total,g.color)+'<div class="module-footer"><span>'+fa(done)+' از '+fa(total)+' درس</span><strong>مشاهده درس‌ها</strong></div></button>'}
function renderNav(){
 const s=filterText.trim().toLowerCase();
 courseNav.innerHTML=groups.map((g,i)=>{let ls=lessons.filter(l=>l.group===g.id&&(!s||(l.title+" "+l.en+" "+l.summary+" "+g.title).toLowerCase().includes(s)));if(!ls.length)return "";const [done,total]=courseProgress(g);let open=expanded.has(g.id)||!!s;return '<div><button class="group-toggle" data-action="toggle-group" data-value="'+g.id+'" aria-expanded="'+open+'"><span class="gmark" style="background:'+g.color+'"></span><span>'+g.title+'</span><span class="gcount">'+fa(done)+'/'+fa(total)+'</span><span class="chevron">'+(open?'−':'+')+'</span></button><div class="group-lessons '+(open?'open':'')+'">'+ls.map(l=>'<button class="lesson-nav '+(view.name==="lesson"&&view.id===l.id?"active":"")+'" data-action="lesson" data-value="'+l.id+'"><span class="check">'+(mastered(l)?'✓':'○')+'</span><span>'+l.title+'</span></button>').join("")+'</div></div>'}).join("")||'<div style="font-size:13px;color:#b8c5d9;padding:12px">مبحثی پیدا نشد.</div>';
 document.querySelectorAll(".nav").forEach(n=>{const target=view.name==="lesson"||view.name==="course"?"course":view.name==="quiz"?(quiz?.mode==="mock"?"mock":quiz?.mode==="diagnostic"?"analysis":quiz?.mode==="daily"||quiz?.mode==="spaced"?"plan":quiz?.mode==="review"?"review":quiz?.mode==="book-similar"?"book":quiz?.mode==="challenge"?"game":"course"):view.name;n.classList.toggle("current",n.dataset.view===target)});
 document.querySelector("#wrongBadge").textContent=wrongCount()?fa(wrongCount()):"";
}
function pageTitle(title,description,extra=""){return '<div class="heading"><div><h1>'+title+'</h1><p>'+description+'</p></div>'+extra+'</div>'}
function renderHome(){
 const next=nextLesson(),done=masteredCount(),total=lessons.length;
 return pageTitle("مسیر یادگیری گرامر","از تشخیص ساختار جمله تا پاسخ‌گویی به سؤال‌های دشوار تافل و MSRT.")+
 '<section class="hero"><div class="hero-main"><span class="eyebrow">YOUR NEXT LESSON</span><h2>'+esc(next.title)+'</h2><p>'+esc(next.summary)+'</p>'+btn(done===total?"مرور دوباره درس":"شروع / ادامه یادگیری","lesson",next.id)+'</div><div class="hero-progress"><div class="ring" style="--progress:'+pct(done,total)+'%"><div class="ring-inner">'+fa(pct(done,total))+'٪<small>پیشرفت دوره</small></div></div><span>'+fa(done)+' از '+fa(total)+' درس مسلط‌شده</span></div></section>'+stats()+
 renderDailyCard(true)+activityCards()+
 '<div class="section-head"><div><h2>سرفصل‌های دوره</h2><p>از سطح پایه تا ساختارهای پیشرفته، به ترتیب پیشنهادی مطالعه.</p></div><button class="text-button" data-view="course">همه درس‌ها</button></div><div class="module-grid">'+groups.map(moduleCard).join("")+'</div>'+
 '<div class="section-head"><div><h2>ارزیابی و مرور</h2><p>بعد از یادگیری، اشتباه‌ها را به تمرین‌های هدفمند تبدیل کن.</p></div></div><div class="mock-grid"><section class="card mock-card"><h3>آزمون شبیه‌سازی Structure</h3><p>۴۰ سؤال در ۲۵ دقیقه؛ تکمیل جمله و تشخیص خطای دستوری.</p>'+btn("ورود به آزمون","view","mock","soft")+'</section><section class="card mock-card"><h3>دفترچه اشتباهات</h3><p>'+fa(wrongCount())+' سؤال برای مرور هدفمند. با پاسخ درست، سؤال از دفترچه اشتباهات خارج و برای مرور بعدی برنامه‌ریزی می‌شود.</p>'+btn("مرور اشتباهات","view","review","secondary")+'</section></div>'+
 '<div class="note"><span class="note-icon">ⓘ</span><div>منبع جهت‌گیری دوره: <b dir="ltr">TOEFL Test Preparation Kit Workbook (ETS, 2002)</b>، بخش <span dir="ltr">Structure and Written Expression</span>. این درس‌نامه و سؤال‌ها تألیفی‌اند، نه نسخه بازنشر کتاب یا آزمون رسمی ETS.</div></div>';
}
function lessonList(g,search=""){
 let ls=lessons.filter(l=>l.group===g.id&&(!search||(l.title+" "+l.en+" "+l.summary).toLowerCase().includes(search.toLowerCase())));
 if(!ls.length)return "";
 return '<div class="catalog-group"><div class="card"><div class="catalog-title" style="--accent:'+g.color+'"><div class="module-icon">'+groupIcons[groups.indexOf(g)]+'</div><div><h2>'+g.title+'</h2><div class="en">'+g.en+'</div></div></div>'+ls.map(l=>'<button class="lesson-list-item" data-action="lesson" data-value="'+l.id+'"><span class="num">'+String(lessons.indexOf(l)+1).padStart(2,"0")+'</span><span class="text"><b>'+l.title+'</b><span class="en" style="display:block">'+l.en+'</span></span><span class="state '+(mastered(l)?"done":"")+'">'+(mastered(l)?"✓ مسلط‌شده":state.read[l.id]?"مطالعه‌شده":fa(l.questions.length)+" تمرین")+'</span></button>').join("")+'</div></div>';
}
function renderCourse(){const gs=groupFilter?groups.filter(g=>g.id===groupFilter):groups;return pageTitle(groupFilter?gs[0].title:"تمام درس‌های گرامر","۴۱ درس با آموزش تکمیلی، ۲۴۶ سؤال درسی و ۴۰ سؤال مشابه مباحث کتاب.",'<input class="search-big" id="catalogSearch" placeholder="جستجوی درس یا عنوان انگلیسی..." aria-label="جستجوی درس‌ها">')+(groupFilter?'<div style="margin-bottom:13px">'+btn("نمایش همه مباحث","clear-group","","secondary small")+'</div>':"")+'<div id="catalogList">'+gs.map(g=>lessonList(g)).join("")+'</div>'}
function renderLesson(l){
 const g=groupOf(l),i=lessons.indexOf(l),next=lessons[i+1],prev=lessons[i-1];
 const mark=!!state.read[l.id],score=state.scores[l.id];
 return '<div class="lesson-layout"><section class="lesson-main"><article class="card"><div class="lesson-header"><div><span class="chapter-tag" style="--accent:'+g.color+'">'+g.title+'</span><h1>'+l.title+'</h1><div class="en" style="font-size:16px;margin-top:3px">'+l.en+'</div></div>'+btn(mark?"✓ مطالعه شده":"علامت مطالعه","mark",l.id,mark?"secondary small":"soft small")+'</div><p class="lesson-summary">'+l.summary+'</p><div class="formula">'+esc(l.formula)+'</div></article>'+
 '<article class="card"><div class="block-title"><span class="tiny-icon">▤</span><h2>قاعده را یاد بگیر</h2></div><ul class="rule-list">'+l.rules.map(r=>'<li>'+esc(r)+'</li>').join("")+'</ul></article>'+renderExtended(l)+
 (l.coach?'<article class="card coach-card"><div class="block-title"><span class="tiny-icon">◎</span><div><h2>کارگاه حل قدم‌به‌قدم</h2><p class="subtle">همان خطا را مثل یک مدرس تحلیل می‌کنیم.</p></div></div><div class="compare-pairs"><div class="compare wrong"><b>✕ جمله نادرست</b><div class="sentence">'+esc(l.coach.incorrect)+'</div></div><div class="compare right"><b>✓ جمله درست</b><div class="sentence">'+esc(l.coach.correct)+'</div></div></div><ol class="coach-steps">'+l.coach.steps.map((step,i)=>'<li><span>'+fa(i+1)+'</span><div>'+esc(step)+'</div></li>').join("")+'</ol></article>':"")+
 '<article class="card"><div class="block-title"><span class="tiny-icon">Aa</span><h2>مثال‌های تحلیل‌شده</h2></div><div class="examples">'+l.examples.map(e=>'<div class="example"><div class="sentence">'+esc(e.sentence)+'</div><p>'+esc(e.reason)+'</p></div>').join("")+'</div></article>'+
 '<article class="card trap"><div class="block-title"><span class="tiny-icon">!</span><h2>دام رایج آزمون</h2></div><p>'+esc(l.trap)+'</p></article>'+
 '<article class="card"><div class="block-title"><span class="tiny-icon">✓</span><h2>تمرین این درس</h2></div><p class="lesson-summary">شش سؤال در سطح پایه و آزمونی: تکمیل جمله و تشخیص خطا. در صورت نیاز می‌توانی از راهنمای حل استفاده کنی.</p>'+btn("شروع تمرین درس","start-lesson",l.id)+'</article>'+
 renderLessonBook(l)+'<div class="lesson-bottom">'+(prev?btn("درس قبلی","lesson",prev.id,"secondary"):'<span></span>')+(next?btn("درس بعدی","lesson",next.id,"secondary"):btn("تمام درس‌ها","view","course","secondary"))+'</div></section>'+
 '<aside class="lesson-aside"><div class="card"><h3>پیشرفت این درس</h3><div class="inline-progress"><span>بهترین نمره</span><b>'+fa(score?.best??0)+' از '+fa(score?.total??l.questions.length)+'</b></div>'+bar(score?.best??0,score?.total??l.questions.length)+'<div class="status-line '+(mastered(l)?"success-color":"")+'">'+(mastered(l)?"✓ تسلط اولیه ثبت شد":score?.total===3?"این نمره مربوط به تمرین‌های نسخه قبلی است. تمرین جدید ۶ سؤالی را انجام بده.":"برای ثبت تسلط اولیه، حداقل ۵ سؤال از ۶ سؤال را درست پاسخ بده.")+'</div>'+btn(score?"تمرین مجدد":"تمرین درس","start-lesson",l.id,"soft")+'</div><div class="card"><h3>روش مطالعه پیشنهادی</h3><div class="aside-list"><span>۱. فرمول را بخوان.</span><span>۲. مثال‌ها را تحلیل کن.</span><span>۳. بدون نگاه به درس تمرین بزن.</span><span>۴. تحلیل خطاها را مرور کن.</span></div></div></aside></div>';
}
function renderDailyCard(compact=false){
 const ls=recommendedLessons(2),due=dueQuestions().length,today=state.daily[dateKey()],done=!!today;
 const lessonHtml=ls.length?ls.map((l,i)=>'<button class="plan-lesson" data-action="lesson" data-value="'+l.id+'"><div class="plan-num">'+fa(i+1)+'</div><div><strong>'+l.title+'</strong><div class="en">'+l.en+'</div></div><span class="plan-status">'+(mastered(l)?"✓":"مطالعه")+'</span></button>').join(""):'<p class="subtle">تمام درس‌ها با موفقیت تمرین شده‌اند؛ روی مرور تمرکز کن.</p>';
 return '<section class="daily-panel"><div class="daily-head"><div><span class="eyebrow">DAILY STUDY</span><h2>برنامه امروز</h2><p>مطالعه، تمرین و مرور؛ با اولویت نقاط ضعف.</p></div><div class="daily-count"><strong>'+fa(todayCount())+'</strong><span>پاسخ امروز</span></div></div><div class="daily-grid"><div class="daily-item"><div class="daily-icon">▤</div><div class="daily-info"><h3>درس‌های پیشنهادی</h3>'+lessonHtml+'</div></div><div class="daily-item"><div class="daily-icon teal">✓</div><div class="daily-info"><h3>تمرین هوشمند</h3><p>۱۲ سؤال، از مطالب دشوارتر و مرورهای امروز.</p>'+btn(done?"تکرار تمرین روزانه":"شروع تمرین روزانه","start-daily","","small")+(today?'<p class="subtle">آخرین نتیجه امروز: '+fa(today.correct)+' از '+fa(today.total)+'</p>':"")+'</div></div><div class="daily-item"><div class="daily-icon orange">↻</div><div class="daily-info"><h3>مرور فاصله‌دار</h3><p>'+fa(due)+' سؤال برای مرور امروز</p>'+(due?btn("مرور امروز","start-spaced","","soft small"):'<span class="subtle">مرور سررسیدشده‌ای نداری.</span>')+'</div></div></div>'+(compact?'<button class="text-button" data-view="plan">صفحه مطالعه روزانه</button>':'')+'</section>';
}
function renderPlan(){
 const due=dueQuestions().length,upcoming=Object.values(state.deck).filter(d=>d.due>dateKey()).length;
 const activeDays=Object.keys(state.days).filter(k=>state.days[k]>0).length;
 return pageTitle("مسیر مطالعه روزانه","با یک برنامه کوتاه و مستمر، گرامر را به مهارت آزمونی تبدیل کن.")+
 '<div class="stats"><div class="stat"><div class="stat-icon">▣</div><div><b>'+fa(streak())+'</b><span>روز متوالی مطالعه</span></div></div><div class="stat"><div class="stat-icon">✓</div><div><b>'+fa(activeDays)+'</b><span>روز دارای تمرین</span></div></div><div class="stat"><div class="stat-icon">↻</div><div><b>'+fa(upcoming)+'</b><span>مرور برنامه‌ریزی‌شده آینده</span></div></div></div>'+renderDailyCard()+
 '<div class="section-head"><h2>تقویم فعالیت هفته اخیر</h2></div><div class="card activity-grid">'+Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-(6-i));const k=dateKey(d),n=state.days[k]||0;return '<div class="activity-day"><span>'+d.toLocaleDateString("fa-IR",{weekday:"short"})+'</span><div class="activity-dot '+(n?"filled":"")+'">'+(n?fa(n):"—")+'</div><span>'+d.toLocaleDateString("fa-IR",{month:"numeric",day:"numeric"})+'</span></div>'}).join("")+'</div><div class="note"><span class="note-icon">ⓘ</span><div>بعد از پاسخ درست، سؤال برای مرور بعدی با فاصله‌های ۱، ۳، ۷، ۱۴ و ۳۰ روز برنامه‌ریزی می‌شود. پاسخ اشتباه زودتر به دفترچه مرور برمی‌گردد.</div></div>';
}
function renderTopicRows(data){
 return groups.map(g=>{const t=data?.[g.id],ratio=t?.total?pct(t.correct,t.total):null;return '<div class="skill-row"><div class="skill-title"><span class="gmark" style="background:'+g.color+'"></span><strong>'+g.title+'</strong></div><div class="skill-track">'+bar(t?.correct||0,t?.total||0,g.color)+'</div><div class="skill-rate">'+(ratio===null?"هنوز داده نیست":fa(ratio)+"٪ · "+fa(t.correct)+"/"+fa(t.total))+'</div></div>'}).join("");
}
function renderAnalysis(){
 const diag=state.diagnostic, weakest=groups.filter(g=>state.topicStats[g.id]?.total>=3).sort((a,b)=>(topicRate(a.id)??100)-(topicRate(b.id)??100))[0];
 const next=nextLesson();
 return pageTitle("تعیین سطح و تحلیل عملکرد","ارزیابی جداگانه مهارت‌ها و پیشنهاد تمرین بر اساس اشتباهات.")+
 '<div class="diagnostic-banner"><div><span class="eyebrow">GRAMMAR DIAGNOSTIC</span><h2>از کدام بخش باید شروع کنی؟</h2><p>۲۴ سؤال، چهار سؤال از هر سرفصل. پاسخ‌ها در پایان تحلیل می‌شوند تا نقطه شروع مناسب مشخص شود.</p>'+btn(diag?"تعیین سطح مجدد":"شروع آزمون تعیین سطح","start-diagnostic")+'</div><div class="diagnostic-score"><span>آخرین تعیین سطح</span><strong>'+ (diag?fa(pct(diag.correct,diag.total))+"٪":"—")+'</strong><span>'+(diag?fa(diag.correct)+" از "+fa(diag.total):"هنوز انجام نشده")+'</span></div></div>'+
 (diag?'<div class="section-head"><h2>نتیجه آخرین تعیین سطح</h2></div><section class="card skill-card">'+renderTopicRows(diag.groups)+'</section>':"")+
 '<div class="section-head"><h2>دقت پاسخ‌ها در هر مهارت</h2></div><section class="card skill-card">'+renderTopicRows(state.topicStats)+'</section>'+
 '<div class="section-head"><h2>اولویت مطالعه پیشنهادی</h2></div><section class="card"><p class="subtle">'+(weakest?"کمترین دقت ثبت‌شده: "+weakest.title+". ":"پس از چند پاسخ، تحلیل دقیق‌تر می‌شود. ")+'پیشنهاد فعلی مدرس: '+next.title+'</p><div style="margin-top:14px">'+btn("شروع درس پیشنهادی","lesson",next.id)+'</div></section>'+
 '<p class="subtle" style="margin-top:18px">این درصدها شاخص داخلی تمرین هستند و مستقیماً نمره رسمی MSRT یا TOEFL را پیش‌بینی نمی‌کنند.</p>';
}
function renderMock(){return pageTitle("آزمون جامع گرامر","مهارت Structure and Written Expression را در شرایط آزمون تمرین کن.")+'<div class="mock-grid"><section class="card mock-card"><div class="module-icon" style="--accent:#354ac4">40</div><h2>آزمون شبیه‌سازی کامل</h2><div class="mock-line"><span class="pill">۴۰ سؤال</span><span class="pill">۲۵ دقیقه</span><span class="pill">بدون بازخورد حین آزمون</span></div><p>۱۵ سؤال تکمیل جمله و ۲۵ سؤال تشخیص خطا از مجموعه درس‌ها به‌صورت تصادفی انتخاب می‌شود. در پایان نمره و توضیح تک‌تک سؤال‌ها را می‌بینی.</p>'+btn("شروع آزمون زمان‌دار","start-mock")+'</section><section class="card mock-card"><div class="module-icon" style="--accent:#0d9488">15</div><h2>تمرین ترکیبی سریع</h2><div class="mock-line"><span class="pill">۱۵ سؤال</span><span class="pill">بدون محدودیت زمانی</span><span class="pill">بازخورد فوری</span></div><p>مرور تصادفی از تمام مباحث. برای تمرین روزانه قبل از آزمون مناسب است.</p>'+btn("شروع تمرین ترکیبی","start-mixed","","soft")+'</section></div>'+
 '<div class="section-head"><h2>سوابق آزمون جامع</h2></div><section class="card">'+(state.tests.length?state.tests.slice().reverse().map(t=>'<div class="lesson-list-item"><div class="text"><b>'+esc(t.date)+'</b><span class="en" style="display:block">Practice Test</span></div><span class="state">'+fa(t.correct)+' / '+fa(t.total)+' · '+fa(pct(t.correct,t.total))+'٪</span></div>').join(""):'<p style="font-size:14px;color:var(--muted)">هنوز آزمون جامعی ثبت نشده است.</p>')+'</section>';
}
function renderReview(){
 const entries=Object.entries(state.mistakes).filter(([id])=>byQ[id]);
 return pageTitle("دفترچه اشتباهات","سؤال‌هایی که اشتباه پاسخ دادی؛ پس از تمرین مجدد و پاسخ درست، از فهرست اشتباهات حذف اما برای مرور فاصله‌دار برنامه‌ریزی می‌شوند.",entries.length?btn("تمرین همه اشتباهات","start-review"):"")+(entries.length?entries.map(([id,m])=>{const q=byQ[id],l=lessonById[q.lessonId];return '<article class="card review-card"><div class="review-top"><span class="chapter-tag" style="--accent:'+groupOf(l).color+'">'+l.title+'</span><span class="pill">'+fa(m.count||1)+' بار خطا</span></div><div class="stem">'+stemHTML(q.stem)+'</div><div class="answer-line">Correct: '+esc(q.options[q.answer])+'</div><p>'+q.explain+'</p><div class="row-buttons" style="margin-top:12px">'+btn("مرور درس","lesson",l.id,"secondary small")+btn("تمرین دوباره","retry",id,"soft small")+'</div></article>'}).join(""):'<div class="card empty"><div class="empty-icon">✓</div><h2>هنوز اشتباهی ثبت نشده است</h2><p>با پاسخ به تمرین‌های درس یا آزمون، سؤال‌های اشتباه به‌صورت خودکار اینجا ذخیره می‌شوند.</p>'+btn("شروع نخستین درس","lesson",nextLesson().id)+'</div>');
}
function shuffle(a){let b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function questionsFor(l){return allQuestions.filter(q=>q.lessonId===l.id&&!q.bookRef)}
function startQuiz(questions,mode,title,lessonId=null){
 if(!questions.length)return;
 stopTimer();
 quiz={questions:questions.map(shuffledQuestion),mode,title,lessonId,i:0,answers:Array(questions.length).fill(null),committed:Array(questions.length).fill(false),hints:{},finished:false,start:Date.now(),end:mode==="mock"?Date.now()+25*60000:null};
 view={name:"quiz"};render();window.scrollTo(0,0);
 if(mode==="mock")quizTimer=setInterval(updateTimer,1000);
}
function stopTimer(){if(quizTimer){clearInterval(quizTimer);quizTimer=null}}
function updateTimer(){if(!quiz||quiz.finished||quiz.mode!=="mock")return;const left=Math.max(0,Math.ceil((quiz.end-Date.now())/1000));const el=document.querySelector("#timer");if(el)el.textContent=String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");if(left<=0)finishQuiz()}
function record(q,ans){
 state.answered++;const correct=ans===q.answer, gid=lessonById[q.lessonId].group;
 const ts=state.topicStats[gid]||{correct:0,total:0};ts.total++;if(correct)ts.correct++;state.topicStats[gid]=ts;
 if(ans!==null)state.days[dateKey()]=(state.days[dateKey()]||0)+1;
 state.attempted[q.id]=(state.attempted[q.id]||0)+1;
 const old=state.deck[q.id],intervals=[1,3,7,14,30];
 if(correct){
  state.correct++;delete state.mistakes[q.id];
  const level=old?(old.due<=dateKey()?Math.min((old.level??-1)+1,intervals.length-1):Math.max(0,old.level??0)):0;
  state.deck[q.id]={level,due:old&&old.due>dateKey()?old.due:addDays(intervals[level])};
 }else{
  state.mistakes[q.id]={count:(state.mistakes[q.id]?.count||0)+1,last:ans,date:new Date().toISOString()};
  state.deck[q.id]={level:-1,due:dateKey()};
 }
 save();
}
function shuffledQuestion(q){
 if(q.type==="error")return {...q};
 const choices=shuffle(q.options.map((o,i)=>({o,i})));
 return {...q,options:choices.map(c=>c.o),answer:choices.findIndex(c=>c.i===q.answer)}
}

function renderQuiz(){
 if(!quiz)return renderHome();
 if(quiz.finished)return renderResult();
 const q=quiz.questions[quiz.i],mock=quiz.mode==="mock"||quiz.mode==="diagnostic",chosen=quiz.answers[quiz.i],committed=quiz.committed[quiz.i],progress=quiz.answers.filter(x=>x!==null).length;
 const title=pageTitle(quiz.title,mock?"پاسخ‌های خود را انتخاب کن؛ تحلیل‌ها پس از ثبت آزمون نمایش داده می‌شوند.":"هر سؤال را حل کن، پاسخ را ثبت کن و توضیح را بخوان.",btn("خروج از تمرین","cancel-quiz","","secondary small"));
 const timer=quiz.mode==="mock"?'<span class="pill" dir="ltr" id="timer">25:00</span>':"";
 const letters=["A","B","C","D"];
 return title+'<div class="quiz-layout"><div class="quiz-top"><span class="meta">سؤال '+fa(quiz.i+1)+' از '+fa(quiz.questions.length)+'</span><div class="row-buttons">'+timer+'<span class="meta">'+fa(progress)+' پاسخ انتخاب‌شده</span></div></div><div class="quiz-progress">'+bar(mock?progress:quiz.i+(committed?1:0),quiz.questions.length)+'</div><article class="card quiz-question"><span class="quiz-type">'+(q.type==="error"?"WRITTEN EXPRESSION":"STRUCTURE")+'</span>'+(q.bookRef?'<div class="source-tag">تمرین تألیفی مشابه سؤال '+fa(q.bookRef)+' کتاب</div>':'')+'<div class="stem">'+stemHTML(q.stem)+'</div><div class="options">'+q.options.map((o,i)=>'<button class="option '+(committed?(i===q.answer?"correct":i===chosen?"incorrect":""):(i===chosen?"selected":""))+'" data-action="answer" data-value="'+i+'" '+(committed?"disabled":"")+' aria-pressed="'+(i===chosen)+'"><span class="letter">'+(q.type==="error"?o:letters[i])+'</span><span>'+(q.type==="error"?"Part "+o:esc(o))+'</span></button>').join("")+'</div>'+
 (!mock&&!committed?'<div class="hint-area">'+btn(quiz.hints[quiz.i]?"بستن راهنما":"راهنمای حل","hint","","secondary small")+(quiz.hints[quiz.i]?'<div class="hint-box"><strong>'+lessonById[q.lessonId].title+'</strong><div class="formula">'+esc(lessonById[q.lessonId].formula)+'</div><p>'+esc(lessonById[q.lessonId].trap)+'</p></div>':"")+'</div>':"")+
 (committed?'<div class="feedback '+(chosen!==q.answer?"bad":"")+'"><h3>'+(chosen===q.answer?"پاسخ درست":"پاسخ نادرست")+'</h3><p>'+esc(q.explain)+'</p><p style="font-size:12px;margin-top:6px">پاسخ صحیح: <span dir="ltr">'+esc(q.options[q.answer])+'</span></p></div>':"")+
 '<div class="quiz-actions">'+(mock?'<div class="row-buttons">'+(quiz.i>0?btn("قبلی","quiz-prev","","secondary"):"")+(quiz.i<quiz.questions.length-1?btn("بعدی","quiz-next","","soft"):"")+'</div>'+btn("ثبت نهایی آزمون","finish-quiz"):(committed?btn(quiz.i===quiz.questions.length-1?"مشاهده نتیجه":"سؤال بعدی","quiz-next"):'<button class="btn" data-action="commit-answer" '+(chosen===null?"disabled":"")+'>بررسی پاسخ</button>'))+(mock?'<span class="hint">می‌توانی پاسخ‌ها را قبل از ثبت نهایی تغییر دهی.</span>':'<span class="hint">پس از ثبت، پاسخ و دلیل آن نمایش داده می‌شود.</span>')+'</div></article>'+(mock?'<div class="card" style="display:flex;flex-wrap:wrap;gap:6px"><h3 style="width:100%">برگه پاسخ</h3>'+quiz.questions.map((_,i)=>'<button class="btn small '+(i===quiz.i?"":quiz.answers[i]!==null?"soft":"secondary")+'" data-action="jump" data-value="'+i+'" aria-label="سؤال '+(i+1)+'">'+fa(i+1)+'</button>').join("")+'</div>':"")+'</div>';
}
function finishQuiz(){
 if(!quiz||quiz.finished)return;
 stopTimer();
 if(quiz.mode==="mock"||quiz.mode==="diagnostic"){quiz.questions.forEach((q,i)=>{record(q,quiz.answers[i]);quiz.committed[i]=true})}
 const n=quiz.questions.filter((q,i)=>q.answer===quiz.answers[i]).length;
 if(quiz.lessonId){const old=state.scores[quiz.lessonId]||{best:0,attempts:0};state.scores[quiz.lessonId]={best:Math.max(old.total===quiz.questions.length?old.best:0,n),last:n,total:quiz.questions.length,attempts:(old.attempts||0)+1,legacyBest:old.legacyBest??(old.total===3?old.best:undefined)};state.read[quiz.lessonId]=true}
 if(quiz.mode==="daily")state.daily[dateKey()]={correct:n,total:quiz.questions.length};
 if(quiz.mode==="diagnostic"){const gs={};for(const g of groups)gs[g.id]={correct:0,total:0};quiz.questions.forEach((q,i)=>{const gid=lessonById[q.lessonId].group;gs[gid].total++;if(q.answer===quiz.answers[i])gs[gid].correct++});state.diagnostic={date:dateKey(),correct:n,total:quiz.questions.length,groups:gs}}
 if(quiz.mode==="mock")state.tests.push({date:new Date().toLocaleDateString("fa-IR"),correct:n,total:quiz.questions.length});
 quiz.finished=true;save();render();window.scrollTo(0,0)
}
function renderResult(){
 let n=quiz.questions.filter((q,i)=>q.answer===quiz.answers[i]).length,total=quiz.questions.length,lesson=quiz.lessonId&&lessonById[quiz.lessonId];
 const next=lesson&&lessons[lessons.indexOf(lesson)+1];const diagnostic=quiz.mode==="diagnostic";
 return pageTitle("نتیجه تمرین","نتیجه ثبت شد؛ پاسخ‌های نادرست را به دفترچه مرور اضافه کردم.")+'<div class="quiz-layout"><div class="card result-card"><h2>'+((n/total>=.8)?"آفرین؛ عملکرد خوب":n/total>=.5?"پیشرفت خوب؛ به مرور نیاز داری":"این مباحث را دوباره مطالعه کن")+'</h2><div class="result-score">'+fa(pct(n,total))+'٪<small>'+fa(n)+' از '+fa(total)+'</small></div><p>پاسخ درست: '+fa(n)+' · اشتباه یا بی‌پاسخ: '+fa(total-n)+'</p><div class="row-buttons">'+(next?btn("درس بعدی","lesson",next.id):"")+(lesson?btn("مرور درس","lesson",lesson.id,"secondary"):"")+(diagnostic?btn("تحلیل نقاط ضعف","view","analysis"):"")+(quiz.mode==="book-similar"?btn("بازگشت به کتاب","view","book"):"")+(quiz.mode==="challenge"?btn("بازگشت به باشگاه","view","game"):"")+btn("تکرار تمرین","restart","","soft")+btn("دفترچه اشتباهات","view","review","secondary")+'</div></div>'+
 (diagnostic?'<section class="card skill-card"><h2>تحلیل بر اساس سرفصل</h2>'+renderTopicRows(state.diagnostic.groups)+'</section>':"")+
 quiz.questions.map((q,i)=>{const a=quiz.answers[i],ok=a===q.answer;return '<article class="card review-card"><div class="review-top"><span class="quiz-type">'+fa(i+1)+' · '+(q.type==="error"?"WRITTEN EXPRESSION":"STRUCTURE")+'</span><span class="pill" style="color:'+(ok?"#107d61":"#c1414c")+'">'+(ok?"✓ درست":a===null?"بی‌پاسخ":"✕ نادرست")+'</span></div><div class="stem">'+stemHTML(q.stem)+'</div><div class="answer-line">Your answer: '+(a===null?"—":esc(q.options[a]))+'<br>Correct: '+esc(q.options[q.answer])+'</div><p>'+esc(q.explain)+'</p><button class="text-button" data-action="lesson" data-value="'+q.lessonId+'">مطالعه مبحث: '+lessonById[q.lessonId].title+'</button></article>'}).join("")+'</div>'
}
function closeMenu(){document.querySelector("#sidebar").classList.remove("show");document.querySelector("#overlay").classList.remove("show")}
function openMenu(){document.querySelector("#sidebar").classList.add("show");document.querySelector("#overlay").classList.add("show")}
function render(){
 let content,heading;
 if(view.name==="home"){heading="داشبورد";content=renderHome()}
 else if(view.name==="course"){heading="دوره گرامر";content=renderCourse()}
 else if(view.name==="plan"){heading="مطالعه روزانه";content=renderPlan()}
 else if(view.name==="analysis"){heading="تعیین سطح و تحلیل";content=renderAnalysis()}
 else if(view.name==="lesson"){const l=lessonById[view.id]||lessons[0];heading=l.title;content=renderLesson(l)}
 else if(view.name==="mock"){heading="آزمون جامع";content=renderMock()}
 else if(view.name==="review"){heading="مرور اشتباهات";content=renderReview()}
 else if(view.name==="book"){heading="کارگاه کتاب";content=renderBook()}
 else if(view.name==="game"){heading="باشگاه گرامر";content=renderGame()}
 else {heading=quiz?.finished?"نتیجه تمرین":"تمرین";content=renderQuiz()}
 crumb.textContent=heading;app.innerHTML=content;renderNav();
 if(view.name==="quiz"&&quiz?.mode==="mock")updateTimer();
 const cs=document.querySelector("#catalogSearch");if(cs)cs.addEventListener("input",()=>{const gs=groupFilter?groups.filter(g=>g.id===groupFilter):groups;document.querySelector("#catalogList").innerHTML=gs.map(g=>lessonList(g,cs.value.trim())).join("")||'<div class="card empty">درسی یافت نشد.</div>'});
}
function navigate(name,id=null,{force=false}={}){
 if(view.name==="quiz"&&quiz&&!quiz.finished&&!force){if(!confirm("از تمرین فعلی خارج می‌شوی. پاسخ‌های ثبت‌نشده از دست می‌روند. ادامه می‌دهی؟"))return}
 stopTimer();
 view={name,id};if(name==="lesson"){const l=lessonById[id]||lessons[0];view.id=l.id;state.last=l.id;expanded.add(l.group);save()}
 if(name==="course"&&!id)groupFilter=null;
 render();closeMenu();window.scrollTo(0,0)
}
document.addEventListener("click",e=>{
 const target=e.target.closest("[data-view],[data-action]");if(!target)return;
 if(target.dataset.view){navigate(target.dataset.view);return}
 const a=target.dataset.action,v=target.dataset.value;
 if(activityAction(a,v))return;
 if(a==="view")navigate(v);
 else if(a==="lesson")navigate("lesson",v);
 else if(a==="group"){groupFilter=v;navigate("course",v)}
 else if(a==="clear-group"){groupFilter=null;render()}
 else if(a==="toggle-group"){expanded.has(v)?expanded.delete(v):expanded.add(v);renderNav()}
 else if(a==="mark"){state.read[v]=!state.read[v];save();render()}
 else if(a==="start-lesson"){const l=lessonById[v];startQuiz(questionsFor(l),"lesson","تمرین: "+l.title,l.id)}
 else if(a==="start-mock"){const structure=shuffle(allQuestions.filter(q=>q.type!=="error")).slice(0,15),errors=shuffle(allQuestions.filter(q=>q.type==="error")).slice(0,25);startQuiz([...structure,...errors],"mock","آزمون جامع گرامر")}
 else if(a==="start-diagnostic"){const qs=groups.flatMap(g=>{const pool=allQuestions.filter(q=>lessonById[q.lessonId].group===g.id);return [...shuffle(pool.filter(q=>q.type!=="error")).slice(0,2),...shuffle(pool.filter(q=>q.type==="error")).slice(0,2)]});startQuiz(shuffle(qs),"diagnostic","آزمون تعیین سطح")}
 else if(a==="start-daily")startQuiz(adaptiveQuestions(12),"daily","تمرین هوشمند روزانه");
 else if(a==="start-spaced")startQuiz(shuffle(dueQuestions()).slice(0,30),"spaced","مرور فاصله‌دار امروز");
 else if(a==="hint"){quiz.hints[quiz.i]=!quiz.hints[quiz.i];render()}
 else if(a==="start-mixed")startQuiz(shuffle(allQuestions).slice(0,15),"mixed","تمرین ترکیبی گرامر")
 else if(a==="start-review")startQuiz(shuffle(Object.keys(state.mistakes).map(k=>byQ[k]).filter(Boolean)),"review","مرور اشتباهات")
 else if(a==="retry")startQuiz([byQ[v]],"review","تمرین دوباره")
 else if(a==="answer"){if(!quiz||quiz.committed[quiz.i])return;quiz.answers[quiz.i]=Number(v);render()}
 else if(a==="commit-answer"){const chosen=quiz.answers[quiz.i];if(chosen===null||quiz.committed[quiz.i])return;quiz.committed[quiz.i]=true;record(quiz.questions[quiz.i],chosen);render()}
 else if(a==="quiz-next"){if(quiz.i<quiz.questions.length-1){quiz.i++;render();window.scrollTo({top:0,behavior:"smooth"})}else if(quiz.mode!=="mock"&&quiz.mode!=="diagnostic"){finishQuiz()}}
 else if(a==="quiz-prev"){if(quiz.i>0){quiz.i--;render()}}
 else if(a==="jump"){quiz.i=Number(v);render()}
 else if(a==="finish-quiz"){if(confirm("آزمون ثبت شود؟ پاسخ‌های خالی نیز نادرست محسوب می‌شوند."))finishQuiz()}
 else if(a==="cancel-quiz")navigate(quiz?.mode==="mock"?"mock":quiz?.mode==="diagnostic"?"analysis":quiz?.mode==="daily"||quiz?.mode==="spaced"?"plan":quiz?.mode==="review"?"review":quiz?.mode==="book-similar"?"book":quiz?.mode==="challenge"?"game":quiz?.lessonId?"lesson":"home",quiz?.lessonId);
 else if(a==="restart"){const {questions,mode,title,lessonId}=quiz;startQuiz(questions,mode,title,lessonId)}
});
document.querySelector("#lessonSearch").addEventListener("input",e=>{filterText=e.target.value;renderNav()});
document.querySelector("#menuToggle").addEventListener("click",openMenu);
document.querySelector("#overlay").addEventListener("click",closeMenu);
render();
