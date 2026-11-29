'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script, 'offline preview script must exist');

function extractFunction(signature) {
  const start = script.indexOf(signature);
  assert.ok(start >= 0, 'missing function: ' + signature);
  const end = script.indexOf('\n}', start);
  assert.ok(end > start, 'function boundary missing: ' + signature);
  return script.slice(start, end + 2);
}

function fixture() {
  const elements = new Map();
  const makeElement = () => ({ value: '', textContent: '', selectedIndex: 0, checked: false, hidden: false, focus() {} });
  for (const id of ['free-question', 'event-date', 'reset-status', 'generate']) elements.set(id, makeElement());

  const interviewAnswers = [makeElement(), makeElement(), makeElement()];
  interviewAnswers.forEach(answer => { answer.selectedIndex = 2; });
  const allCheckboxes = Array.from({ length: 9 }, () => ({ checked: true }));
  const reviewChecklistItems = allCheckboxes.slice(4, 8);
  const exportAck = allCheckboxes[8];
  const role = { selectedIndex: 2 };
  const box = { hidden: false, contains: () => false };
  const document = {
    activeElement: {},
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, makeElement());
      return elements.get(id);
    },
    querySelectorAll(selector) {
      if (selector === '#interview select') return interviewAnswers;
      if (selector === 'fieldset input[type=checkbox]') return allCheckboxes;
      throw new Error('Unexpected selector in privacy-reset test: ' + selector);
    }
  };

  const sandbox = {
    document,
    role,
    freeQuestionCounter: { textContent: '۲۵ از ۳۰۰ نویسه' },
    reviewAttempt: 7,
    reviewDigestPending: true,
    box,
    report: 'پرونده ساختگی محرمانه',
    internalTopicMatches: ['instruments', 'property'],
    topicScopeStatus: { textContent: 'طبقه‌بندی محلی' },
    out: { textContent: 'گزارش ساختگی' },
    exportStatus: { textContent: 'آماده دریافت' },
    reviewRecord: { decision: 'approved' },
    reviewChecklistItems,
    reviewerName: { value: 'نام واردشده در آزمون' },
    reviewDecision: { value: 'approved' },
    reviewNote: { value: 'یادداشت ساختگی بازبین' },
    reviewStatus: { textContent: 'تأیید ثبت شد' },
    exportEligible: true,
    exportAck,
    SYNTHETIC_REVIEWER_LABEL: 'بازبین آزمون',
    updateExportPermission() {}
  };

  vm.runInNewContext(
    extractFunction('function invalidateDraft(){') + '\n' +
    extractFunction('function clearInterviewState(){'),
    sandbox,
    { timeout: 1000 }
  );

  return { sandbox, elements, interviewAnswers, allCheckboxes, reviewChecklistItems, exportAck, role, box };
}

function assertCleared(f) {
  const { sandbox, elements, interviewAnswers, allCheckboxes, reviewChecklistItems, exportAck, role, box } = f;
  assert.equal(role.selectedIndex, 0);
  assert.ok(interviewAnswers.every(answer => answer.selectedIndex === 0));
  assert.equal(elements.get('free-question').value, '');
  assert.equal(elements.get('event-date').value, '');
  assert.equal(sandbox.freeQuestionCounter.textContent, '۰ از ۳۰۰ نویسه');
  assert.ok(allCheckboxes.every(item => item.checked === false));
  assert.ok(reviewChecklistItems.every(item => item.checked === false));
  assert.equal(exportAck.checked, false);
  assert.equal(sandbox.report, '');
  assert.equal(sandbox.reviewRecord, null);
  assert.equal(sandbox.out.textContent, '');
  assert.equal(sandbox.topicScopeStatus.textContent, '');
  assert.equal(sandbox.exportStatus.textContent, '');
  assert.equal(sandbox.reviewStatus.textContent, '');
  assert.equal(sandbox.reviewerName.value, 'بازبین آزمون');
  assert.equal(sandbox.reviewDecision.value, 'pending');
  assert.equal(sandbox.reviewNote.value, '');
  assert.equal(box.hidden, true);
  assert.equal(sandbox.exportEligible, false);
  assert.equal(sandbox.reviewDigestPending, false);
  assert.ok(sandbox.reviewAttempt > 7, 'pending asynchronous review hashes must be invalidated');
}

function dirtyAgain(f) {
  const { sandbox, elements, interviewAnswers, allCheckboxes, exportAck, role, box } = f;
  role.selectedIndex = 2;
  interviewAnswers.forEach(answer => { answer.selectedIndex = 2; });
  elements.get('free-question').value = 'پرسش ساختگی حاوی اطلاعات پرونده';
  elements.get('event-date').value = '1405-09-03';
  allCheckboxes.forEach(item => { item.checked = true; });
  sandbox.report = 'گزارش ساختگی تازه';
  sandbox.reviewRecord = { decision: 'approved' };
  sandbox.out.textContent = 'گزارش ساختگی تازه';
  sandbox.topicScopeStatus.textContent = 'طبقه‌بندی';
  sandbox.exportStatus.textContent = 'قابل دریافت';
  sandbox.reviewStatus.textContent = 'ثبت شد';
  sandbox.reviewerName.value = 'برچسب دستکاری‌شده';
  sandbox.reviewDecision.value = 'approved';
  sandbox.reviewNote.value = 'یادداشت تازه ساختگی';
  sandbox.exportEligible = true;
  sandbox.reviewDigestPending = true;
  exportAck.checked = true;
  box.hidden = false;
}

test('clearInterviewState removes case, free-text, review and export state', () => {
  const f = fixture();
  f.sandbox.clearInterviewState();
  assertCleared(f);
  assert.match(f.elements.get('reset-status').textContent, /پیش‌نویس قبلی و تأیید بازبینی پاک شد/);
});

test('pagehide and BFCache pageshow handlers clear sensitive in-memory state', () => {
  const f = fixture();
  let pagehide;
  let pageshow;
  const pagehideBlockStart = script.indexOf("if (typeof window !== 'undefined' && typeof window.addEventListener === 'function')");
  assert.ok(pagehideBlockStart >= 0, 'page lifecycle cleanup registration must exist');
  const pagehideBlock = script.slice(pagehideBlockStart);
  vm.runInNewContext(pagehideBlock, {
    window: {
      addEventListener(name, handler) {
        if (name === 'pagehide') pagehide = handler;
        if (name === 'pageshow') pageshow = handler;
      }
    },
    clearInterviewState: f.sandbox.clearInterviewState
  }, { timeout: 1000 });

  assert.equal(typeof pagehide, 'function', 'pagehide cleanup must be registered');
  assert.equal(typeof pageshow, 'function', 'pageshow cleanup must be registered');
  dirtyAgain(f);
  pagehide();
  assertCleared(f);

  dirtyAgain(f);
  pageshow({ persisted: false });
  assert.equal(f.sandbox.report, 'گزارش ساختگی تازه', 'ordinary initial pageshow must not unexpectedly discard an active page');
  pageshow({ persisted: true });
  assertCleared(f);
});
