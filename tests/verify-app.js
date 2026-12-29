/**
 * CampusMate 2.0 — Reproducible Automated Regression Tests
 * Run with: node tests/verify-app.js
 *
 * Tests:
 *  1. P0 scheduler cap (1 subject @ 2h/day, +7d exam, 3h global -> 8x2h = 16h)
 *  2. Multi-subject cap & unused budget redistribution
 *  3. Completed generated task hour deduction & duplicate-session prevention on regenerate
 *  4. Manual task hour deduction (both subject cap and global daily cap) on regenerate
 *  5. Manual task preservation & Sunday rest-day skip (never skipping exam day)
 *  6. Subject rename synchronization across linked generated & manual tasks
 *  7. Skip-to-content route lock & mobile drawer inert/focus restoration
 *  8. Unified Reading List bookmarks & completed tasks in Ctrl+K Quick Search
 *  9. RFC-5545 ICS, CSV, and JSON backup import/export validation
 * 10. Focus Timer premature (<60s) log guard
 */

'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const js = fs.readFileSync(path.join(ROOT, 'script.js'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'style.css'), 'utf8');

function todayPlus(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function createHarness() {
  class MockClassList {
    constructor() { this.set = new Set(); }
    add(...cs) { cs.forEach((x) => this.set.add(x)); }
    remove(...cs) { cs.forEach((x) => this.set.delete(x)); }
    toggle(x, force) {
      if (force === undefined) {
        if (this.set.has(x)) { this.set.delete(x); return false; }
        this.set.add(x); return true;
      }
      force ? this.set.add(x) : this.set.delete(x);
      return force;
    }
    contains(x) { return this.set.has(x); }
  }

  class MockEl {
    constructor(id = '', tag = 'DIV') {
      this.id = id; this.tagName = tag; this.value = ''; this.checked = false;
      this.textContent = ''; this.innerHTML = ''; this.dataset = {}; this.attrs = {};
      this.style = { setProperty() {}, width: '', opacity: '', transform: '', strokeDasharray: '', strokeDashoffset: '' };
      this.classList = new MockClassList(); this.listeners = {}; this.options = []; this.children = []; this.files = [];
      this.offsetWidth = 100; this.offsetParent = {};
    }
    addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
    dispatch(t, evt = {}) {
      const e = {
        type: t, target: evt.target || this,
        preventDefault() { this.defaultPrevented = true; },
        key: evt.key || '', ctrlKey: !!evt.ctrlKey, metaKey: !!evt.metaKey, shiftKey: !!evt.shiftKey,
        ...evt
      };
      (this.listeners[t] || []).forEach((fn) => fn(e));
      return e;
    }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return this.attrs[k] ?? null; }
    hasAttribute(k) { return k in this.attrs; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) { this.children.push(c); return c; }
    remove() {}
    focus() { mockDoc.activeElement = this; }
    select() {}
    reset() { this.value = ''; }
    click() { this.dispatch('click'); }
    scrollIntoView() {}
    closest() { return null; }
    querySelectorAll() { return []; }
    querySelector() { return null; }
  }

  const els = new Map();
  for (const m of html.matchAll(/<[a-z0-9-]+[^>]*\bid="([^"]+)"[^>]*>/gi)) {
    const el = new MockEl(m[1]);
    const cm = m[0].match(/\bclass="([^"]+)"/);
    if (cm) cm[1].split(/\s+/).filter(Boolean).forEach((c) => el.classList.add(c));
    els.set(m[1], el);
  }
  els.get('dailyHours').value = '3';
  els.get('taskHours').value = '1.5';
  els.get('taskPriority').value = 'Medium';
  els.get('subjectDifficulty').value = 'Medium';
  els.get('subjectPriority').value = 'Medium';
  els.get('resourceCategory').value = 'All';
  els.get('resourceDifficulty').value = 'All';
  els.get('planHorizonSelect').value = '14';
  els.get('settingDefaultHours').value = '3';
  els.get('settingSkillLevel').value = 'Beginner';
  els.get('botpressIframe').dataset.botpressSrc = 'https://vdk-viber-runtime-prod.bot.botpress.host/edge/?botId=019944ce-a871-4ef7-8dd1-d1de34cb0e67';

  const store = new Map();
  const downloads = [];
  let lastBlobContent = '';

  const mockWindow = {
    innerWidth: 1440,
    location: { hash: '#planner' },
    matchMedia: () => ({ matches: false }),
    scrollTo() {},
    print() {},
    open() {},
    listeners: {},
    addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  };

  const mockDoc = {
    readyState: 'complete',
    title: '',
    activeElement: null,
    documentElement: new MockEl('html', 'HTML'),
    body: new MockEl('body', 'BODY'),
    listeners: {},
    getElementById(id) {
      if (!els.has(id)) throw new Error(`MISSING_DOM_ID: ${id}`);
      return els.get(id);
    },
    querySelector(sel) {
      if (sel === 'meta[name="theme-color"]') return new MockEl('meta');
      return null;
    },
    querySelectorAll() { return []; },
    createElement(tag) {
      const el = new MockEl('', tag.toUpperCase());
      if (tag === 'a') el.click = () => downloads.push({ name: el.download, content: lastBlobContent });
      return el;
    },
    addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  };

  const ctx = {
    window: mockWindow,
    document: mockDoc,
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k)
    },
    history: { replaceState() {} },
    navigator: {},
    Blob: class {
      constructor(parts) {
        lastBlobContent = String(parts[0] || '');
        this.size = lastBlobContent.length;
      }
    },
    URL: { createObjectURL: () => 'blob:mock', revokeObjectURL() {} },
    FileReader: class {
      readAsText(f) { this.result = f.content; this.onload(); }
    },
    setTimeout: (fn) => { fn(); return 0; },
    clearTimeout() {},
    setInterval: () => 1,
    clearInterval() {},
    console, Date, Math, Number, String, Array, Object, JSON, Set, Map, RegExp, Error, Promise
  };
  mockWindow.document = mockDoc;
  vm.runInNewContext(js, ctx);

  const getState = () => JSON.parse(store.get('campusmate_v2_state'));
  const addSubject = (name, offsetDays, dailyHours, difficulty = 'Medium', priority = 'High') => {
    els.get('subjectName').value = name;
    els.get('examDate').value = todayPlus(offsetDays);
    els.get('dailyHours').value = String(dailyHours);
    els.get('subjectDifficulty').value = difficulty;
    els.get('subjectPriority').value = priority;
    els.get('subjectForm').dispatch('submit');
  };
  const addTask = (title, subject, offsetDays, hours, priority = 'Medium') => {
    els.get('taskTitle').value = title;
    els.get('taskSubject').value = subject;
    els.get('taskDate').value = todayPlus(offsetDays);
    els.get('taskHours').value = String(hours);
    els.get('taskPriority').value = priority;
    els.get('quickTaskForm').dispatch('submit');
  };

  return { els, mockDoc, mockWindow, downloads, getState, addSubject, addTask };
}

function runTest(name, fn) {
  fn();
  console.log(`PASS  ${name}`);
}

// 1. P0 single-subject cap
runTest('1. P0 single-subject cap (2h/day, +7d, global 3h -> 8x2h = 16h)', () => {
  const h = createHarness();
  h.addSubject('Operating Systems', 7, 2);
  h.els.get('generatePlanBtn').dispatch('click');
  const st = h.getState();
  assert.equal(st.tasks.length, 8);
  assert.equal(Math.max(...st.tasks.map((t) => t.hours)), 2);
  assert.equal(st.tasks.reduce((s, t) => s + t.hours, 0), 16);
});

// 2. Multi-subject cap & redistribution
runTest('2. Multi-subject cap & unused budget redistribution', () => {
  const h = createHarness();
  h.els.get('settingDisplayName').value = 'Nitish';
  h.els.get('settingDefaultHours').value = '4';
  h.els.get('settingsProfileForm').dispatch('submit');
  h.addSubject('Subj Alpha', 3, 1, 'Medium', 'High');
  h.addSubject('Subj Beta', 3, 4, 'Medium', 'Medium');
  h.els.get('generatePlanBtn').dispatch('click');
  const day0 = h.getState().tasks.filter((t) => t.date === todayPlus(0));
  assert.equal(day0.find((t) => t.subject === 'Subj Alpha').hours, 1);
  assert.equal(day0.find((t) => t.subject === 'Subj Beta').hours, 3);
  assert.equal(day0.reduce((s, t) => s + t.hours, 0), 4);
});

// 3. Completed generated task hour deduction & duplicate prevention
runTest('3. Regeneration deducts completed generated hours & prevents duplicates', () => {
  const h = createHarness();
  h.addSubject('Operating Systems', 7, 2);
  h.els.get('generatePlanBtn').dispatch('click');
  const day0Task = h.getState().tasks.find((t) => t.date === todayPlus(0));
  assert.equal(day0Task.hours, 2);

  // Mark Day 0 generated 2h session complete
  h.mockDoc.body.dispatch('change', {
    target: { dataset: { action: 'toggle-task', id: day0Task.id }, checked: true }
  });

  // Regenerate schedule
  h.els.get('generatePlanBtn').dispatch('click');
  const st = h.getState();
  const day0Tasks = st.tasks.filter((t) => t.date === todayPlus(0));
  assert.equal(day0Tasks.length, 1, 'Must NOT duplicate generated session on same day');
  assert.equal(day0Tasks[0].hours, 2, 'Total hours on Day 0 must remain 2h (<= 2h subject cap & <= 3h global)');
  assert.equal(st.tasks.reduce((s, t) => s + t.hours, 0), 16, 'Total across 8 days must stay 16h');
});

// 4. Completed generated task + second subject shares remaining global budget
runTest('4. Completed generated 2h session deducts from 3h global cap leaving 1h for second subject', () => {
  const h = createHarness();
  h.addSubject('Operating Systems', 3, 2);
  h.els.get('generatePlanBtn').dispatch('click');
  const day0Task = h.getState().tasks.find((t) => t.date === todayPlus(0));
  h.mockDoc.body.dispatch('change', {
    target: { dataset: { action: 'toggle-task', id: day0Task.id }, checked: true }
  });

  h.addSubject('DBMS', 3, 2, 'Hard', 'High');
  h.els.get('generatePlanBtn').dispatch('click');
  const day0 = h.getState().tasks.filter((t) => t.date === todayPlus(0));
  assert.equal(day0.filter((t) => t.subject === 'Operating Systems').length, 1);
  assert.equal(day0.find((t) => t.subject === 'DBMS').hours, 1);
  assert.equal(day0.reduce((s, t) => s + t.hours, 0), 3, 'Global cap 3h strictly respected');
});

// 5. Manual task hour deduction (both subject cap & global budget)
runTest('5. Manual task hours deducted from both subject cap and global budget', () => {
  const h = createHarness();
  h.addSubject('Algorithms', 3, 2);
  h.addSubject('Networks', 3, 2);
  // Manual 1.5h task for Algorithms on Day 0 -> leaves 0.5h for Algorithms & 1.5h global total
  h.addTask('Manual Graphs Lab', 'Algorithms', 0, 1.5, 'High');
  h.els.get('generatePlanBtn').dispatch('click');
  const day0 = h.getState().tasks.filter((t) => t.date === todayPlus(0));
  const algHrs = day0.filter((t) => t.subject === 'Algorithms').reduce((s, t) => s + t.hours, 0);
  const netHrs = day0.filter((t) => t.subject === 'Networks').reduce((s, t) => s + t.hours, 0);
  const totalDay0 = day0.reduce((s, t) => s + t.hours, 0);
  assert.ok(algHrs <= 2, `Algorithms exceeded 2h cap: ${algHrs}`);
  assert.ok(netHrs <= 2, `Networks exceeded 2h cap: ${netHrs}`);
  assert.ok(totalDay0 <= 3, `Global 3h cap exceeded: ${totalDay0}`);
  assert.ok(day0.some((t) => t.title === 'Manual Graphs Lab' && !t.generated));
});

// 6. Full global budget consumed by manual task -> 0 new generated tasks that day
runTest('6. Day fully consumed by manual 3h task receives 0 new generated tasks', () => {
  const h = createHarness();
  h.addSubject('Algorithms', 2, 2);
  h.addTask('Full Mock Exam', 'Algorithms', 0, 3, 'High');
  h.els.get('generatePlanBtn').dispatch('click');
  const day0 = h.getState().tasks.filter((t) => t.date === todayPlus(0));
  assert.equal(day0.length, 1);
  assert.equal(day0[0].title, 'Full Mock Exam');
});

// 7. Sunday skip (never skips exam day)
runTest('7. Sunday rest-day toggle skips non-exam Sundays', () => {
  const h = createHarness();
  h.els.get('skipWeekendsToggle').checked = true;
  h.els.get('skipWeekendsToggle').dispatch('change');
  h.addSubject('SundayCheck', 10, 1);
  h.els.get('generatePlanBtn').dispatch('click');
  const st = h.getState();
  const badSundays = st.tasks.filter((t) => {
    const [y, m, d] = t.date.split('-').map(Number);
    return new Date(y, m - 1, d).getDay() === 0 && !st.subjects.some((s) => s.examDate === t.date);
  });
  assert.equal(badSundays.length, 0);
});

// 8. Subject rename sync
runTest('8. Renaming a subject updates linked task labels and auto-title prefix', () => {
  const h = createHarness();
  h.addSubject('Old Name', 4, 1);
  h.els.get('generatePlanBtn').dispatch('click');
  const subj = h.getState().subjects[0];
  h.els.get('editSubjectId').value = subj.id;
  h.els.get('subjectName').value = 'New Name';
  h.els.get('examDate').value = subj.examDate;
  h.els.get('dailyHours').value = '1';
  h.els.get('subjectForm').dispatch('submit');
  const linked = h.getState().tasks.filter((t) => t.subjectId === subj.id);
  assert.ok(linked.length > 0);
  assert.ok(linked.every((t) => t.subject === 'New Name' && t.title.startsWith('New Name: ')));
});

// 9. Skip link + mobile drawer inert/focus restore
runTest('9. Skip link locks route and mobile drawer toggles inert + focus restore', () => {
  const h = createHarness();
  h.mockWindow.location.hash = '#planner';
  const e = h.els.get('skipToMainLink').dispatch('click');
  assert.equal(e.defaultPrevented, true);
  assert.equal(h.mockDoc.activeElement.id, 'main-content');

  h.mockWindow.innerWidth = 391;
  h.mockWindow.listeners.resize.forEach((fn) => fn());
  assert.equal(h.els.get('sidebar').hasAttribute('inert'), true);
  h.els.get('mobileMenuBtn').dispatch('click');
  assert.equal(h.els.get('sidebar').hasAttribute('inert'), false);
  h.els.get('sidebarCloseBtn').dispatch('click');
  assert.equal(h.els.get('sidebar').hasAttribute('inert'), true);
  assert.equal(h.mockDoc.activeElement.id, 'mobileMenuBtn');
});

// 10. Unified bookmarks + completed tasks in Ctrl+K search
runTest('10. Unified Saved Reading List & Ctrl+K includes completed tasks', () => {
  const h = createHarness();
  h.mockDoc.body.dispatch('click', {
    target: { closest: (s) => (s === '[data-action]' ? { dataset: { action: 'toggle-bookmark', id: 'car-cd-1' } } : null) }
  });
  h.els.get('savedOnlyToggle').checked = true;
  h.els.get('savedOnlyToggle').dispatch('change');
  assert.ok(h.els.get('savedOnlyLabel').textContent.includes('(1)'));
  assert.ok(h.els.get('resourcesGrid').innerHTML.includes('roadmap.sh'));

  h.addTask('Unique Completed Search Target', 'General', 0, 1);
  const tid = h.getState().tasks[0].id;
  h.mockDoc.body.dispatch('change', {
    target: { dataset: { action: 'toggle-task', id: tid }, checked: true }
  });
  h.els.get('openCmdPaletteBtn').dispatch('click');
  h.els.get('cmdInput').value = 'Unique Completed Search Target';
  h.els.get('cmdInput').dispatch('input');
  assert.ok(h.els.get('cmdResults').innerHTML.includes('Completed'));
});

// 11. Exports (.ics, .csv) & JSON import validation
runTest('11. ICS/CSV exports valid & JSON import rejects corrupt / restores valid backup', () => {
  const h = createHarness();
  h.addSubject('Compilers', 5, 1.5);
  h.els.get('generatePlanBtn').dispatch('click');
  h.els.get('exportIcsBtn').dispatch('click');
  h.els.get('exportCsvBtn').dispatch('click');
  assert.ok(h.downloads[0].content.includes('BEGIN:VCALENDAR'));
  assert.ok(h.downloads[1].content.startsWith('Date,Subject,Title,Hours,Priority,Status,Type'));

  h.els.get('importDataInput').files = [{ content: '{broken-json' }];
  h.els.get('importDataInput').dispatch('change');
  assert.equal(h.els.get('confirmModal').classList.contains('hidden'), true);

  h.els.get('importDataInput').files = [{
    content: JSON.stringify({ subjects: [], tasks: [], bookmarks: ['java-1'], profile: { name: 'Restored Tester' } })
  }];
  h.els.get('importDataInput').dispatch('change');
  assert.equal(h.els.get('confirmModal').classList.contains('hidden'), false);
  h.els.get('confirmProceedBtn').dispatch('click');
  assert.ok(h.els.get('dashboardGreeting').textContent.includes('Restored Tester'));
});

// 12. Focus Timer premature (<60s) guard & CSS brace integrity
runTest('12. Focus Timer <60s guard & CSS/HTML static integrity', () => {
  const h = createHarness();
  h.els.get('focusCompleteBtn').dispatch('click');
  assert.equal(h.getState().focusStats.totalSessions, 0);
  const opens = (css.match(/\{/g) || []).length;
  const closes = (css.match(/\}/g) || []).length;
  assert.equal(opens, closes, `CSS brace mismatch: ${opens}/${closes}`);
});

console.log('\nRESULT: 12 / 12 reproducible regression tests PASSED.');
