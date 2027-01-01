'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../dadyar-preview/index.html'),'utf8');
function harness(){
 const handlers={};const elements={};
 const get=id=>elements[id]??=( {value:id==='role'?'وکیل':id==='reviewer-name'?'بازبین آزمون':'',hidden:true,textContent:'',focus(){this.focused=true},contains(node){return node===this},addEventListener(name,fn){const key=id+':'+name,previous=handlers[key];handlers[key]=previous?(...args)=>{previous(...args);fn(...args);}:fn;}});
 const reviewChecklistItems=['review-check-facts','review-check-conflicts','review-check-sources','review-check-privacy'].map(id=>({id,checked:false,addEventListener(name,fn){handlers[id+':'+name]=fn;},closest(){return {textContent:id};}}));
 const evidenceListInputs=[{checked:true,dataset:{stance:'موافق'},value:'تصویر چک نمونه با شماره ساختگی',addEventListener(name,fn){handlers['evidence1:'+name]=fn;}},{checked:false,dataset:{stance:'موافق'},value:'گواهی عدم پرداخت نمونه',addEventListener(name,fn){handlers['evidence2:'+name]=fn;}},{checked:true,dataset:{stance:'مخالف'},value:'ادعای تسویه وجه در پرونده فرضی',addEventListener(name,fn){handlers['evidence3:'+name]=fn;}},{checked:false,dataset:{stance:'نامعلوم'},value:'تاریخ سررسید در پرونده فرضی مشخص نیست',addEventListener(name,fn){handlers['evidence4:'+name]=fn;}}];
 const inputs=evidenceListInputs;
 const selects=[
  {dataset:{question:'تاریخ صدور و سررسید چک چیست؟'},value:'unknown',selectedIndex:0,options:[{textContent:'نامعلوم'},{textContent:'در نمونه درج شده'},{textContent:'در نمونه درج نشده'}],addEventListener(name,fn){handlers['issue-date:'+name]=fn;}},
  {dataset:{question:'گواهی عدم پرداخت موجود است؟'},value:'unknown',selectedIndex:0,options:[{textContent:'نامعلوم'},{textContent:'در نمونه موجود است'},{textContent:'در نمونه موجود نیست'}],addEventListener(name,fn){handlers['certificate:'+name]=fn;}},
  {dataset:{question:'آیا ادعای پرداخت یا دفاع دیگری مطرح است؟'},value:'unknown',selectedIndex:0,options:[{textContent:'نامعلوم'},{textContent:'صرفاً ادعا شده است'},{textContent:'در نمونه مطرح نشده'}],addEventListener(name,fn){handlers['defense:'+name]=fn;}}
 ];
 const document={
  getElementById:get,
  querySelectorAll(selector){
   if(selector==='#interview select') return selects;
   if(selector==='#review-checklist input[type="checkbox"]') return reviewChecklistItems;
   if(selector==='#evidence-list input[type="checkbox"]') return evidenceListInputs;
   if(selector==='#evidence-list input[type="checkbox"]:checked') return evidenceListInputs.filter(input=>input.checked);
   if(selector==='fieldset input[type=checkbox]') return inputs;
   if(selector==='fieldset input[type=checkbox]:checked') return inputs.filter(input=>input.checked);
   throw new Error('Unsupported test selector: '+selector);
  },
  createElement:()=>({click(){}})
 };
 const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
 assert.ok(script,'browser code present');
 vm.runInNewContext(script,{document,URL:{createObjectURL:()=>'',revokeObjectURL(){}},Blob:class{},setTimeout(){}},{timeout:1000});
 return {handlers,elements,inputs,selects,reviewChecklistItems,get};
}
function answerAll(h){
 for(const select of h.selects){select.value='yes';select.selectedIndex=1;}
 // Reconcile the interview answer with the selected synthetic certificate.
 // A selected certificate cannot coexist with an answer that says it is absent.
 const certificateSelected=h.inputs.some(input=>input.checked && input.value==='گواهی عدم پرداخت نمونه');
 h.selects[1].value=certificateSelected?'yes':'no';
 h.selects[1].selectedIndex=certificateSelected?1:2;
 // Mirror real user interaction: the browser updates the interview model only
 // when each select emits its change event. Assigning .value alone is inert.
 ['issue-date','certificate','defense'].forEach(id=>{
  const handler=h.handlers[id+':change'];
  if(typeof handler!=='function') throw new Error('Missing synthetic change handler: '+id);
  handler();
 });
}
function acknowledgeExport(h){
 assert.equal(h.get('download').disabled,true);
 assert.equal(h.get('export-ack').checked,false);
 h.get('review-note').value='بازبینی داده ساختگی و بدون اطلاعات واقعی';
 h.handlers['review-note:input']();
 h.reviewChecklistItems.forEach(item=>{item.checked=true;h.handlers[item.id+':change']();});
 h.get('review-decision').value='approved';h.handlers['review-decision:change']();
 h.get('export-ack').checked=true;h.handlers['export-ack:change']();
 h.handlers['record-review:click']();
 assert.match(h.get('review-status').textContent,/هویت بازبین در این نسخه آفلاین احراز نمی‌شود/);
 assert.equal(h.get('download').disabled,false);
}
test('offline cheque interview generates opposing-evidence review draft',()=>{
 const h=harness();h.handlers['generate:click']();
 assert.match(h.get('report').textContent,/تصویر چک نمونه/);
 assert.match(h.get('report').textContent,/ادعای تسویه/);
 assert.match(h.get('report').textContent,/گواهی عدم پرداخت/);
 assert.match(h.get('report').textContent,/منابع قانونی: تأییدنشده/);
 assert.equal(h.get('result').hidden,false);assert.equal(h.get('result').focused,true);
});
test('changing role updates simulation without official authority',()=>{
 const h=harness();h.get('role').value='قاضی';h.handlers['generate:click']();
 assert.match(h.get('report').textContent,/بدون صدور رأی/);
 assert.match(h.get('report').textContent,/متخصص انسانی/);
});
test('page accepts only bounded free-question intake and makes no network requests',()=>{
 assert.match(html,/<textarea[^>]+id="free-question"[^>]+maxlength="300"/);
 assert.match(html,/<input[^>]+id="reviewer-name"[^>]+readonly/);
 assert.doesNotMatch(html,/<form\b|fetch\s*\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon|navigator\.sendBeacon/i);
 assert.match(html,/connect-src 'none'/);
 assert.match(html,/prefers-reduced-motion/);
 assert.match(html,/aria-live="polite"/);
});

test('changing role or synthetic evidence invalidates stale downloadable draft',()=>{
 const h=harness();h.handlers['generate:click']();
 assert.equal(h.get('result').hidden,false);
 h.get('role').value='قاضی';h.handlers['role:change']();
 assert.equal(h.get('result').hidden,true);assert.equal(h.get('report').textContent,'');
 h.handlers['generate:click']();assert.equal(h.get('result').hidden,false);
 h.inputs[0].checked=false;h.handlers['evidence1:change']();
 assert.equal(h.get('result').hidden,true);assert.equal(h.get('report').textContent,'');
});

test('interview report uses actual line breaks instead of escaped backslash-n',()=>{
 const h=harness();h.handlers['generate:click']();
 const report=h.get('report').textContent;
 assert.match(report,/وضعیت مصاحبه فرضی:\n• /);
 assert.match(report,/پرسش‌های بی‌پاسخ:\n• /);
 assert.doesNotMatch(report,/\\\\n/);
});

test('contradictory synthetic certificate and due-date evidence is explicitly flagged',()=>{
 const h=harness();
 h.inputs.push({checked:true,dataset:{stance:'موافق'},value:'گواهی عدم پرداخت نمونه'});
 h.inputs.push({checked:true,dataset:{stance:'نامعلوم'},value:'تاریخ سررسید در پرونده فرضی مشخص نیست'});
 h.selects[0].value='yes';h.selects[0].selectedIndex=1;
 h.selects[1].value='no';h.selects[1].selectedIndex=2;
 h.handlers['generate:click']();
 const report=h.get('report').textContent;
 assert.match(report,/تعارض‌های داده فرضی/);
 assert.match(report,/گواهی عدم پرداخت در فهرست مدارک انتخاب شده/);
 assert.match(report,/تاریخ سررسید نامعلوم علامت خورده/);
});

test('negative answers are recorded as absent, not mislabelled unanswered',()=>{
 const h=harness();
 h.selects[0].value='no';h.selects[0].selectedIndex=2;
 h.selects[1].value='yes';h.selects[1].selectedIndex=1;
 h.selects[2].value='yes';h.selects[2].selectedIndex=1;
 h.handlers['generate:click']();
 const report=h.get('report').textContent;
 assert.match(report,/پرسش‌های بی‌پاسخ:\nهیچ پرسش بی‌پاسخی/);
 assert.match(report,/موارد اعلام‌شده به‌عنوان ناموجود[^\n]*:\n• تاریخ صدور و سررسید چک چیست؟/);
 assert.doesNotMatch(report,/پرسش‌های بی‌پاسخ:\n• تاریخ صدور/);
});


test('contradictory interview disables export until corrected and regenerated',()=>{
 const h=harness();
 h.inputs.push({checked:true,dataset:{stance:'موافق'},value:'گواهی عدم پرداخت نمونه'});
 h.selects[1].value='no';h.selects[1].selectedIndex=2;
 h.handlers['generate:click']();
 assert.equal(h.get('result').hidden,false);
 assert.equal(h.get('download').disabled,true);
 assert.match(h.get('report').textContent,/تعارض‌های داده فرضی/);
 answerAll(h);
 h.handlers['certificate:change']();
 assert.equal(h.get('result').hidden,true);
 assert.equal(h.get('download').disabled,true);
 h.handlers['generate:click']();
 acknowledgeExport(h);
 assert.equal(h.get('download').disabled,false);
});


test('blocked export explains conflict and clears notice when inputs change',()=>{
 const h=harness();
 h.inputs.push({checked:true,dataset:{stance:'موافق'},value:'گواهی عدم پرداخت نمونه'});
 h.selects[1].value='no';h.selects[1].selectedIndex=2;
 h.handlers['generate:click']();
 assert.equal(h.get('download').disabled,true);
 assert.match(h.get('export-status').textContent,/دریافت گزارش به علت تناقض اطلاعات غیرفعال است/);
 h.handlers['certificate:change']();
 assert.equal(h.get('export-status').textContent,'');
 answerAll(h);
 h.handlers['generate:click']();
 acknowledgeExport(h);
 assert.equal(h.get('download').disabled,false);
 assert.match(h.get('review-status').textContent,/بازبینی انسانی با اظهار بازبین ثبت شد/);
});


test('settlement evidence contradicting denial of any defense blocks draft export',()=>{
 const h=harness();
 h.selects[2].value='no';h.selects[2].selectedIndex=2;
 h.handlers['generate:click']();
 assert.match(h.get('report').textContent,/ادعای تسویه در فهرست ادله مخالف انتخاب شده/);
 assert.equal(h.get('download').disabled,true);
 answerAll(h);
 h.handlers['defense:change']();
 assert.equal(h.get('result').hidden,true);
 h.handlers['generate:click']();
 acknowledgeExport(h);
 assert.equal(h.get('download').disabled,false);
});

test('privacy reset clears synthetic selections, stale draft and restores keyboard focus',()=>{
 const h=harness();
 h.handlers['generate:click']();
 assert.equal(h.get('result').hidden,false);
 h.selects[0].selectedIndex=1;
 h.handlers['reset:click']();
 assert.equal(h.get('role').selectedIndex,0);
 assert.ok(h.selects.every(s=>s.selectedIndex===0));
 assert.ok(h.inputs.every(i=>i.checked===false));
 assert.equal(h.get('result').hidden,true);
 assert.equal(h.get('report').textContent,'');
 assert.equal(h.get('download').disabled,true);
 assert.equal(h.get('role').focused,true);
 assert.match(h.get('reset-status').textContent,/پاک شدند/);
});


test('evidence-free synthetic cheque report remains visible for review but cannot be exported',()=>{
 const h=harness();
 for(const input of h.inputs) input.checked=false;
 h.handlers['generate:click']();
 assert.equal(h.get('result').hidden,false);
 assert.equal(h.get('download').disabled,true);
 assert.match(h.get('report').textContent,/هیچ مدرک فرضی انتخاب نشده است/);
 assert.match(h.get('export-status').textContent,/دریافت گزارش غیرفعال است: هیچ مدرک فرضی انتخاب نشده است/);
 h.inputs[0].checked=true;
 answerAll(h);
 h.handlers['evidence1:change']();
 assert.equal(h.get('result').hidden,true);
 h.handlers['generate:click']();
 acknowledgeExport(h);
 assert.equal(h.get('download').disabled,false);
});

test('each simulated legal role provides distinct non-authoritative review guidance',()=>{
 const expected={
  'وکیل':'تفکیک ادعاهای موکل',
  'قاضی':'خلأهای اثباتی',
  'سردفتر':'بدون تنظیم سند رسمی',
  'دادستان':'پرهیز از انتساب جرم',
  'ضابط':'بدون صدور دستور'
 };
 for(const [role,phrase] of Object.entries(expected)){
  const h=harness();h.get('role').value=role;h.handlers['generate:click']();
  const report=h.get('report').textContent;
  assert.match(report,/گام‌های بررسی متناسب با نقش \(صرفاً آموزشی\):\n• /);
  assert.ok(report.includes(phrase),role+' guidance missing');
  assert.match(report,/این متن رأی، سند رسمی یا دستور انتظامی نیست/);
 }
});

test('case completeness summary exposes unresolved facts without claiming legal readiness',()=>{
 const h=harness();
 h.handlers['generate:click']();
 const summary=h.get('report').textContent;
 assert.match(summary,/وضعیت تکمیل پرونده فرضی: بدون تعارض آشکار/);
 assert.match(summary,/پرسش‌های بی‌پاسخ: 3/);
 assert.match(summary,/مدارک انتخابی: 2/);
 assert.match(summary,/احراز اصالت: صفر/);
 assert.match(summary,/نتیجه: آماده تصمیم حقوقی نیست/);
 h.selects[2].value='no';h.selects[2].selectedIndex=2;
 h.handlers['generate:click']();
 assert.match(h.get('report').textContent,/وضعیت تکمیل پرونده فرضی: متعارض؛ نیازمند اصلاح اطلاعات/);
});


test('synthetic cheque timeline records event order without inventing dates',()=>{
 const h=harness();
 h.selects[0].value='yes';h.selects[0].selectedIndex=1;
 h.selects[1].value='no';h.selects[1].selectedIndex=2;
 h.handlers['generate:click']();
 const report=h.get('report').textContent;
 assert.match(report,/خط زمانی اولیه پرونده فرضی/);
 assert.match(report,/صدور و سررسید: در نمونه درج شده/);
 assert.match(report,/گواهی عدم پرداخت: در نمونه موجود نیست/);
 assert.match(report,/تاریخ صدور و ارتباط با چک بررسی نشده است/);
 assert.doesNotMatch(report,/تاریخ واقعی احراز شده/);
});


test('next action prioritizes conflicts, then unanswered interview questions, without claiming legal readiness',()=>{
 const h=harness();
 h.handlers['generate:click']();
 assert.match(h.get('report').textContent,/اقدام بعدی پیشنهادی[^\n]*:\n• تکمیل پاسخ: تاریخ صدور/);
 h.selects[2].value='no';h.selects[2].selectedIndex=2;
 h.handlers['generate:click']();
 assert.match(h.get('report').textContent,/اقدام بعدی پیشنهادی[^\n]*:\n• رفع تعارض: ادعای تسویه/);
 assert.doesNotMatch(h.get('report').textContent,/اقدام بعدی پیشنهادی[^\n]*:\n• تکمیل پاسخ:/);
 h.selects[0].value='yes';h.selects[0].selectedIndex=1;
 h.selects[1].value='no';h.selects[1].selectedIndex=2;
 h.selects[2].value='yes';h.selects[2].selectedIndex=1;
 h.handlers['generate:click']();
 assert.match(h.get('report').textContent,/تطبیق مدارک با اصل، اعتبار قانونی و بررسی انسانی همچنان انجام نشده است/);
});


test('unanswered synthetic interview remains viewable but cannot be downloaded',()=>{
 const h=harness();h.handlers['generate:click']();
 assert.equal(h.get('result').hidden,false);
 assert.equal(h.get('download').disabled,true);
 assert.match(h.get('export-status').textContent,/۳ پرسش نامعلوم|3 پرسش نامعلوم/);
 answerAll(h);h.handlers['issue-date:change']();
 assert.equal(h.get('result').hidden,true);
 h.handlers['generate:click']();
 acknowledgeExport(h);
 assert.equal(h.get('download').disabled,false);
 assert.match(h.get('review-status').textContent,/بازبینی انسانی با اظهار بازبین ثبت شد/);
});


test('synthetic follow-up checklist changes with interview facts without inventing legal deadlines',()=>{
 const h=harness();
 h.handlers['generate:click']();
 let report=h.get('report').textContent;
 assert.match(report,/فهرست پیگیری متناسب با پاسخ‌های فرضی/);
 assert.match(report,/روشن‌کردن تاریخ صدور و سررسید/);
 assert.match(report,/بررسی وجود و مشخصات گواهی عدم پرداخت/);
 assert.match(report,/درخواست مستندات فرضی ادعای تسویه/);
 h.selects[0].value='yes';h.selects[0].selectedIndex=1;
 h.selects[1].value='no';h.selects[1].selectedIndex=2;
 h.selects[2].value='no';h.selects[2].selectedIndex=2;
 h.inputs[1].checked=false;
 h.handlers['generate:click']();
 report=h.get('report').textContent;
 assert.match(report,/تطبیق تاریخ‌های اعلام‌شده با تصویر و اصل چک/);
 assert.match(report,/آیا ادعای پرداخت یا دفاع دیگری مطرح است؟ در نمونه مطرح نشده/);
 assert.doesNotMatch(report,/مهلت قانونی محاسبه شد/);
});

test('offline preview explicitly labels local review as unauthenticated and denies network egress',()=>{
 const h=harness();
 assert.match(html,/connect-src 'none'/);
 assert.match(html,/هویت احراز نشده/);
 assert.match(html,/اظهار محلی/);
 assert.match(html,/هیچ داده‌ای به سرور ارسال نشد/);
 assert.doesNotMatch(html,/fetch\s*\(|XMLHttpRequest|WebSocket|navigator\.sendBeacon/);
 h.handlers['generate:click']();
 assert.equal(h.get('download').disabled,true);
 assert.match(h.get('export-status').textContent,/دریافت گزارش تا پاسخ‌گویی به 3 پرسش نامعلوم غیرفعال است/);
});

test('offline preview blocks external resource loading and all network-capable primitives',()=>{
 assert.match(html,/default-src 'none'; connect-src 'none'/);
 assert.doesNotMatch(html,/<(?:script|link|img|iframe|source|video|audio)\b[^>]*(?:src|href)\s*=\s*["']https?:/i);
 assert.doesNotMatch(html,/@import\s+(?:url\()?\s*["']?https?:/i);
 assert.doesNotMatch(html,/\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon)\s*(?:\(|\.)/);
 assert.match(html,/form-action 'none'/);
});


test('deployed preview source binds export permission to a recorded local review and all checklist items',()=>{
 const previewHtml=fs.readFileSync(path.join(__dirname,'../dadyar-preview/index.html'),'utf8');
 const start=previewHtml.indexOf('function updateExportPermission(){');
 const end=previewHtml.indexOf('function invalidateHumanReview(',start);
 assert.ok(start>=0 && end>start,'preview review permission function is present');
 const gate=previewHtml.slice(start,end);
 assert.match(gate,/reviewRecord\.decision==='approved'/);
 assert.match(gate,/reviewRecord\.reportSnapshot===report/);
 assert.match(gate,/reviewRecord\.checklist\.length===4/);
 assert.match(gate,/reviewRecord\.checklist\.every\(item=>item\.checked===true\)/);
 assert.match(gate,/!exportAck\.checked/);
 assert.match(gate,/!approvedReview/);
 assert.match(previewHtml,/recordReviewButton\.addEventListener\('click'/);
 assert.match(previewHtml,/reviewRecord=\{reviewer:/);
 assert.match(previewHtml,/reviewRecord=null;\s*exportAck\.checked=false/);
 assert.match(previewHtml,/Consume the approval; a fresh review record is required for another export/);
});


test('downloaded review receipt cannot be mistaken for an authenticated human approval',()=>{
 const previewHtml=fs.readFileSync(path.join(__dirname,'../dadyar-preview/index.html'),'utf8');
 const start=previewHtml.indexOf("document.getElementById('download').addEventListener('click'");
 const end=previewHtml.indexOf("// Clear unsubmitted free text",start);
 assert.ok(start>=0 && end>start,'download handler is present');
 const handler=previewHtml.slice(start,end);
 assert.match(handler,/ثبت بازبینی انسانی \(اظهار محلی؛ هویت احراز نشده\)/);
 assert.match(handler,/این اظهار محلی است و تأیید حقوقی یا احراز هویت محسوب نمی‌شود/);
 assert.match(handler,/مبنای ساعت دستگاه؛ نمایش UTC؛ قابل راستی‌آزمایی مستقل نیست/);
 assert.match(handler,/هیچ داده‌ای به سرور ارسال نشد/);
 assert.doesNotMatch(handler,/verified_by|authenticated_reviewer|identity_verified/);
});

test('deployed preview remains offline and exposes a bounded free-question field',()=>{
 const deployed=fs.readFileSync(path.join(__dirname,'../dadyar-preview/index.html'),'utf8');
 assert.match(deployed,/connect-src 'none'/);
 assert.doesNotMatch(deployed,/fetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon|EventSource|<form\b/i);
 assert.match(deployed,/<textarea[^>]*id="free-question"[^>]*maxlength="300"/);
 assert.match(deployed,/طبقه‌بندی موضوعی فقط به‌صورت محلی و چندموضوعی انجام می‌شود/);
});

test('free-question privacy gate clears raw input before classification and skips sensitive identifiers',()=>{
 const previewHtml=fs.readFileSync(path.join(__dirname,'../dadyar-preview/index.html'),'utf8');
 const script=previewHtml.match(/<script>([\s\S]*?)<\/script>/)?.[1]||'';
 assert.ok(script,'preview script exists');
 const clearAt=script.indexOf("freeQuestionField.value='';");
 const normalizeAt=script.indexOf('freeQuestion.normalize(');
 const sensitiveAt=script.indexOf('const hasSensitiveIdentifier=');
 const classifyAt=script.indexOf('classifyQuestion(freeQuestion)');
 assert.ok(clearAt>=0 && normalizeAt>clearAt,'raw textarea is cleared before normalization');
 assert.ok(sensitiveAt>normalizeAt && classifyAt>sensitiveAt,'sensitive-data detection precedes topic classification');
 assert.match(script,/internalTopicMatches=hasSensitiveIdentifier\?\[\]:classifyQuestion\(freeQuestion\)/);
 assert.match(script,/const topicScopeMessage=hasSensitiveIdentifier\?/);
 const clearDigitsAt=script.indexOf("normalizedQuestionDigits='';");
 const clearCompactAt=script.indexOf("compactIdentifierDigits='';");
 assert.ok(clearDigitsAt>=0 && clearCompactAt>clearDigitsAt,'temporary normalized identifier buffers are cleared');
 assert.match(previewHtml,/احتمال شناسه حساس/);
});

test('free-question topic routing remains local, multi-label and non-authoritative',()=>{
 const previewHtml=fs.readFileSync(path.join(__dirname,'../dadyar-preview/index.html'),'utf8');
 const script=previewHtml.match(/<script>([\s\S]*?)<\/script>/)?.[1]||'';
 assert.match(script,/return topicHints\.flatMap\(domain =>/);
 assert.match(script,/return matches\.length \? \[\{ id: domain\.id, matches \}\] : \[\]/);
 assert.match(script,/questionOutsideChequeScope=Boolean\(freeQuestion\)/);
 assert.match(previewHtml,/طبقه‌بندی موضوعی فقط به‌صورت محلی و چندموضوعی انجام می‌شود/);
 assert.match(previewHtml,/هیچ پاسخ یا استناد حقوقی قطعی ارائه نمی‌شود/);
});

test('unverified 1405 delay indices are absent from the public HTML payload and calculator fails closed',()=>{
 const previewHtml=fs.readFileSync(path.join(__dirname,'../dadyar-preview/index.html'),'utf8');
 const section=previewHtml.match(/<section id="delay-damages-calculator"([^>]*)>/);
 assert.ok(section,'calculator disclosure section remains visible');
 assert.match(section[1],/data-indexes='\{\}'/);
 assert.doesNotMatch(section[1],/2654\.9|2880\.4|3092\.3|3205\.1|3333\.9|3452\.1|3611\.1/);
 assert.match(previewHtml,/مقادیر شاخص ۱۴۰۵ از بسته عمومی حذف شده‌اند/);
 assert.match(previewHtml,/هیچ شاخص یا خروجی عددی در این نسخه قابل استفاده نیست/);
});
