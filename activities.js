"use strict";
let bookChoice=null, localPdfUrl="", localPdfName="", puzzle=null;
function activityCards(){
 return '<div class="section-head"><div><h2>حالا دست به کار شو</h2><p>کتاب اصلی را حل کن یا با تمرین فعال ساختار جمله را به خاطر بسپار.</p></div></div><div class="activity-grid"><section class="card activity-card teal"><div class="activity-symbol">B</div><div><h3>کارگاه کتاب TOEFL Kit</h3><p>۴۰ سؤال واقعی با شماره صفحه، کلید بررسی‌شده، تحلیل فارسی و تمرین مشابه.</p>'+btn("حل سؤال‌های کتاب","view","book")+'</div></section><section class="card activity-card indigo"><div class="activity-symbol">Aa</div><div><h3>باشگاه گرامر</h3><p>۴۱ چالش جمله‌چینی و مسابقه پنج‌سؤالی با بازخورد فوری.</p>'+btn("شروع چالش","view","game")+'</div></section></div>';
}
function renderExtended(l){
 const d=l.deep;if(!d)return "";
 return '<article class="card deep-card"><div class="block-title"><span class="tiny-icon">▤</span><div><h2>آموزش تکمیلی و روش حل تست</h2><p class="subtle">قاعده را در جمله تشخیص بده، نه اینکه فقط فرمول را حفظ کنی.</p></div></div><ol class="deep-method">'+d.method.map((x,i)=>'<li><span>'+fa(i+1)+'</span><div>'+esc(x)+'</div></li>').join("")+'</ol><h3 class="example-heading">سه مثال بیشتر با ترجمه و دلیل انتخاب ساختار</h3><div class="examples">'+d.examples.map(e=>'<div class="example expanded-example"><div class="sentence">'+esc(e.sentence)+'</div><p class="translation">'+esc(e.translation)+'</p><p><strong>تحلیل:</strong> '+esc(e.why)+'</p></div>').join("")+'</div></article>';
}
function renderLessonBook(l){
 const related=bookCases.filter(b=>b.lesson===l.id);
 return '<article class="card"><div class="block-title"><span class="tiny-icon">Aa</span><h2>یادگیری فعال</h2></div><p class="subtle">ترتیب کلمات را خودت بساز تا ساختار در ذهنت تثبیت شود.</p>'+btn("جمله‌چینی این درس","puzzle-start",l.id,"soft")+(related.length?'<div class="book-related"><h3>ردپای این مبحث در خود کتاب</h3><p class="subtle">Unit B · Practice Section 2</p><div class="row-buttons">'+related.map(b=>btn("سؤال "+fa(b.n)+" · ص "+fa(b.printed),"book-open",String(b.n),"secondary small")).join("")+'</div></div>':"")+'</article>';
}
function bookItem(){return bookCases.find(x=>x.n===Number(state.bookLast))||bookCases[0]}
function bookCounts(){const done=bookCases.filter(b=>state.bookAnswers[b.n]!=null),right=done.filter(b=>state.bookAnswers[b.n]===b.key).length;return {done:done.length,right}}
function bookStatus(){const {done,right}=bookCounts();return '<div class="book-stats"><div><b>'+fa(done)+' / ۴۰</b><span>حل‌شده از کتاب</span></div><div><b>'+fa(right)+'</b><span>پاسخ درست</span></div><div><b>'+fa(pct(right,done))+'٪</b><span>دقت پاسخ‌ها</span></div></div>'+bar(done,40,"#148477")}
function bookGrid(){const b=bookItem();return '<div class="book-grid">'+bookCases.map(x=>'<button class="book-num '+(state.bookAnswers[x.n]!=null?(state.bookAnswers[x.n]===x.key?"book-right":"book-wrong"):"")+' '+(x.n===b.n?"book-active":"")+'" data-action="book-jump" data-value="'+x.n+'" aria-label="سؤال '+x.n+'" aria-current="'+(x.n===b.n?"true":"false")+'">'+fa(x.n)+'</button>').join("")+'</div>'}
function bookControl(){
 const b=bookItem(),answer=state.bookAnswers[b.n],graded=answer!=null;
 return '<div class="book-ref"><span>UNIT B • PRACTICE SECTION 2</span><b>سؤال '+fa(b.n)+' از ۴۰ · صفحه '+fa(b.printed)+'</b></div><h2>'+(b.n<=15?"تکمیل ساختار جمله":"پیدا کردن خطای دستوری")+'</h2><p class="subtle">'+(b.n<=15?"جمله و چهار گزینه را از فایل کتاب بخوان؛ گزینه‌ای را انتخاب کن که جمله را به‌درستی کامل می‌کند.":"چهار قسمت مشخص‌شده در جمله کتاب را بررسی کن و حرف بخش نادرست را انتخاب کن.")+'</p><div class="book-options">'+["A","B","C","D"].map(x=>'<button class="book-option '+(graded?(x===b.key?"correct":x===answer?"incorrect":""):(x===bookChoice?"selected":""))+'" data-action="book-answer" data-value="'+x+'" '+(graded?"disabled":"")+' aria-pressed="'+(x===(graded?answer:bookChoice))+'">'+x+'</button>').join("")+'</div>'+
 (graded?'<div class="feedback '+(answer!==b.key?"bad":"")+'"><h3>'+(answer===b.key?"✓ درست پاسخ دادی":"پاسخ نیاز به اصلاح دارد")+'</h3><div>کلید کتاب: <b dir="ltr">'+b.key+'</b> · صفحه ۵۴</div><p>'+esc(b.analysis)+'</p><div class="row-buttons">'+btn("مرور درس مرتبط","lesson",b.lesson,"secondary small")+btn("تمرین مشابه تألیفی","book-similar",String(b.n),"soft small")+'</div></div>':'<button class="btn" data-action="book-submit" '+(bookChoice?"":"disabled")+'>ثبت و تحلیل پاسخ</button>')+
 '<div class="book-next row-buttons">'+(b.n>1?btn("سؤال قبلی","book-jump",String(b.n-1),"secondary small"):"")+(b.n<40?btn("سؤال بعدی","book-jump",String(b.n+1),"soft small"):"")+(graded?btn("حل دوباره","book-retry","","secondary small"):"")+'</div>';
}
function bookPdf(){
 const b=bookItem(),link=localPdfUrl?localPdfUrl+"#page="+b.pdfPage+"&view=FitH":"";
 return '<div class="book-file"><label for="bookPdf"><strong>فایل PDF کتاب خودت را باز کن</strong></label><input id="bookPdf" type="file" accept=".pdf,application/pdf"><p class="subtle">فایل فقط در مرورگر خودت باز می‌شود و به سرور ارسال نمی‌شود.</p>'+(localPdfName?'<span class="file-name" dir="auto">'+esc(localPdfName)+'</span>':"")+'</div><div class="pdf-meta">صفحه چاپی '+fa(b.printed)+' · صفحه فایل PDF '+fa(b.pdfPage)+(link?' · <a target="_blank" rel="noopener" href="'+esc(link)+'">باز کردن PDF در برگه جدا</a>':'')+'</div>'+
 (link?'<iframe class="pdf-viewer" title="صفحه کتاب TOEFL Kit" src="'+esc(link)+'"></iframe>':'<div class="pdf-placeholder"><div class="pdf-glyph">PDF</div><h3>سؤال اصلی را در کتاب ببین</h3><p>نسخه TOEFL Test Preparation Kit Workbook را انتخاب کن. اگر فایل دیگری داری، صفحه چاپی بالا را پیدا کن.</p></div>');
}
function renderBook(){
 return pageTitle("کارگاه حل کتاب اصلی","تمرین همان آزمون Unit B، Section 2؛ کلید و تحلیل فارسی برای هر ۴۰ سؤال.")+'<section class="card"><div id="bookScore">'+bookStatus()+'</div><h3 class="book-nav-label">انتخاب سؤال</h3><div id="bookGrid">'+bookGrid()+'</div></section><div class="book-layout"><section class="card book-reader">'+bookPdf()+'</section><section id="bookControl" class="card book-control">'+bookControl()+'</section></div><div class="note"><span class="note-icon">ⓘ</span><div>ارجاع‌ها با نسخه ارسالی کتاب (صفحات چاپی ۴۶، ۴۷، ۴۹ و ۵۰ و کلید ۵۴) تطبیق داده شده‌اند. متن اصل سؤال‌ها در فایل شخصی خودت است؛ تمرین‌های مشابه به‌طور مستقل نوشته شده‌اند.</div></div>';
}
function refreshBook(){const c=document.querySelector("#bookControl"),g=document.querySelector("#bookGrid"),s=document.querySelector("#bookScore");if(c)c.innerHTML=bookControl();if(g)g.innerHTML=bookGrid();if(s)s.innerHTML=bookStatus()}
function bookJump(n,go=false){state.bookLast=Number(n);bookChoice=null;save();if(go)navigate("book");else render()}
function makePuzzle(id){
 const l=lessonById[id]||lessons.find(x=>!state.puzzles[x.id]?.solved)||lessons[0],words=l.deep.challenge.split(/\s+/),indices=words.map((_,i)=>i);
 let order=shuffle(indices);if(order.every((x,i)=>x===i)&&order.length>1)order=[...order.slice(1),order[0]];
 puzzle={id:l.id,words,order,selected:[],status:"ready"};
}
function puzzleBoard(){
 if(!puzzle)makePuzzle();const l=lessonById[puzzle.id],p=puzzle;
 const finished=p.status==="solved"||p.status==="revealed",complete=p.selected.length===p.words.length;
 return '<div class="puzzle-top"><div><span class="quiz-type">SENTENCE BUILDER</span><h2>'+esc(l.title)+'</h2><p class="subtle">'+esc(l.deep.clue)+'</p></div><div class="pill">'+fa(p.selected.length)+' / '+fa(p.words.length)+'</div></div><label class="puzzle-label">کلمات را به ترتیب درست انتخاب کن</label><div class="word-pool" dir="ltr">'+p.order.map(i=>'<button class="word-token '+(p.selected.includes(i)?"used":"")+'" data-action="puzzle-add" data-value="'+i+'" '+(finished||p.selected.includes(i)?"disabled":"")+'>'+esc(p.words[i])+'</button>').join("")+'</div><label class="puzzle-label">جمله‌ای که ساختی</label><div class="sentence-build" dir="ltr">'+(p.selected.length?p.selected.map((i,j)=>'<button class="word-token placed" data-action="puzzle-remove" data-value="'+j+'" '+(finished?"disabled":"")+'>'+esc(p.words[i])+'</button>').join(""):'<span class="subtle" dir="rtl">کلمات انتخاب‌شده اینجا ظاهر می‌شوند.</span>')+'</div>'+
 (p.status==="wrong"?'<div class="feedback bad"><h3>هنوز درست نیست</h3><p>از ابتدا فاعل و فعل را پیدا کن. '+esc(l.deep.clue)+'</p></div>':p.status==="solved"?'<div class="feedback"><h3>✓ جمله درست ساخته شد!</h3><p class="sentence">'+esc(l.deep.challenge)+'</p><p>'+esc(l.deep.clue)+'</p></div>':p.status==="revealed"?'<div class="feedback"><h3>ترتیب صحیح</h3><p class="sentence">'+esc(l.deep.challenge)+'</p><p>'+esc(l.deep.clue)+'</p></div>':"")+
 '<div class="row-buttons">'+(finished?btn("چالش بعدی","puzzle-next")+btn("دوباره بساز","puzzle-start",l.id,"secondary"):('<button class="btn" data-action="puzzle-check" '+(complete?"":"disabled")+'>بررسی جمله</button>'+btn("شروع مجدد","puzzle-reset","","secondary")+btn("دیدن ترتیب صحیح","puzzle-reveal","","soft small")))+'</div>';
}
function renderGame(){
 const solved=lessons.filter(l=>state.puzzles[l.id]?.solved).length;if(!puzzle)makePuzzle();
 return pageTitle("باشگاه گرامر","به جای فقط تست زدن، جمله بساز و در چالش‌های کوتاه مهارتت را بسنج.")+'<div class="activity-grid"><section class="card"><h3>چالش‌های جمله‌چینی</h3><div class="game-score">'+fa(solved)+' / ۴۱ <small>حل‌شده</small></div>'+bar(solved,41,"#148477")+'<p class="subtle">امتیاز تمرین: '+fa(state.puzzlePoints)+' (۱۰ امتیاز برای حل هر درس)</p></section><section class="card"><h3>مسابقه پنج‌سؤالی</h3><p>پنج سؤال تصادفی مشابه مباحث کتاب با توضیح فوری.</p>'+btn("شروع مسابقه","start-challenge")+'</section></div><section class="card game-board"><div class="game-select"><label for="puzzleSelect">انتخاب مبحث</label><select id="puzzleSelect">'+lessons.map(l=>'<option value="'+esc(l.id)+'" '+(l.id===puzzle.id?"selected":"")+'>'+(state.puzzles[l.id]?.solved?"✓ ":"")+esc(l.title)+'</option>').join("")+'</select></div><div id="puzzleBoard">'+puzzleBoard()+'</div></section>';
}
function updatePuzzle(){const el=document.querySelector("#puzzleBoard");if(el)el.innerHTML=puzzleBoard()}
function activityAction(a,v){
 if(a==="book-open")bookJump(v,true);
 else if(a==="book-jump")bookJump(v);
 else if(a==="book-answer"){if(state.bookAnswers[bookItem().n]==null){bookChoice=v;refreshBook()}}
 else if(a==="book-submit"){if(bookChoice&&state.bookAnswers[bookItem().n]==null){state.bookAnswers[bookItem().n]=bookChoice;bookChoice=null;save();refreshBook()}}
 else if(a==="book-retry"){delete state.bookAnswers[bookItem().n];bookChoice=null;save();refreshBook()}
 else if(a==="book-similar"){const b=bookCases.find(x=>x.n===Number(v));if(b)startQuiz([b.variation],"book-similar","تمرین مشابه سؤال "+fa(b.n)+" کتاب")}
 else if(a==="start-challenge")startQuiz(shuffle(bookCases.map(b=>b.variation)).slice(0,5),"challenge","مسابقه پنج‌سؤالی");
 else if(a==="puzzle-start"){makePuzzle(v);if(view.name==="game")render();else navigate("game")}
 else if(a==="puzzle-add"){const i=Number(v);if(!puzzle.selected.includes(i)){puzzle.selected.push(i);puzzle.status="ready";updatePuzzle()}}
 else if(a==="puzzle-remove"){puzzle.selected.splice(Number(v),1);puzzle.status="ready";updatePuzzle()}
 else if(a==="puzzle-reset"){makePuzzle(puzzle.id);updatePuzzle()}
 else if(a==="puzzle-check"&&puzzle.selected.length===puzzle.words.length){
   // Compare words rather than indexes so identical repeated words are interchangeable.
   const correct=puzzle.selected.every((i,j)=>puzzle.words[i]===puzzle.words[j]);puzzle.status=correct?"solved":"wrong";
   if(correct){if(!state.puzzles[puzzle.id]?.solved){state.puzzlePoints+=10;state.puzzles[puzzle.id]={solved:true};save()}render()}else updatePuzzle()
 }
 else if(a==="puzzle-reveal"){puzzle.selected=puzzle.words.map((_,i)=>i);puzzle.status="revealed";updatePuzzle()}
 else if(a==="puzzle-next"){const i=lessons.findIndex(l=>l.id===puzzle.id),rotated=[...lessons.slice(i+1),...lessons.slice(0,i+1)];makePuzzle((rotated.find(l=>!state.puzzles[l.id]?.solved)||rotated[0]).id);render()}
 else return false;
 return true;
}
document.addEventListener("change",e=>{
 if(e.target.id==="bookPdf"&&e.target.files?.[0]){
  const f=e.target.files[0];if(!/\.pdf$/i.test(f.name)&&f.type!=="application/pdf"){alert("لطفاً یک فایل PDF انتخاب کن.");return}
  if(localPdfUrl)URL.revokeObjectURL(localPdfUrl);localPdfUrl=URL.createObjectURL(f);localPdfName=f.name;render();
 }else if(e.target.id==="puzzleSelect"){makePuzzle(e.target.value);updatePuzzle()}
});
