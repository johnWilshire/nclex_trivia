'use strict';

/* ============================================================
   NCLEX Nursing Trivia — game logic
   ============================================================ */

const STORAGE_KEY = 'nclexTriviaStats_v1';
const BANK_KEY = 'nclexCustomQuestions_v1';
const WIKI_BASE = 'https://en.wikipedia.org/wiki/';

const CATEGORY_WIKI = {
  'Fundamentals': 'Nursing',
  'Pharmacology': 'Pharmacology',
  'Medical-Surgical': 'Surgery',
  'Maternal-Newborn': 'Obstetrics',
  'Pediatrics': 'Pediatrics',
  'Mental Health': 'Mental_health',
  'Critical Care': 'Intensive_care_medicine',
  'Emergency Care': 'Emergency_medicine',
  'Fluids & Electrolytes': 'Electrolyte',
  'Oncology': 'Oncology',
  'Gerontology': 'Gerontology'
};

const BADGES = [
  { id: 'first_correct', icon: '🌟', name: 'First Steps', desc: 'Answer your first question correctly', finalOnly: false,
    test: c => c.roundCorrect >= 1 },
  { id: 'streak5', icon: '🔥', name: 'On a Roll', desc: 'Get 5 correct answers in a row', finalOnly: false,
    test: c => c.maxStreak >= 5 },
  { id: 'streak10', icon: '⚡', name: 'Unstoppable', desc: 'Get 10 correct answers in a row', finalOnly: false,
    test: c => c.maxStreak >= 10 },
  { id: 'speed', icon: '🚀', name: 'Quick Thinker', desc: 'Answer correctly in under 5 seconds', finalOnly: false,
    test: c => c.fastestCorrect <= 5 },
  { id: 'comeback', icon: '💪', name: 'Comeback Kid', desc: 'Answer correctly right after a wrong answer', finalOnly: false,
    test: c => c.comeback },
  { id: 'century', icon: '💯', name: 'Century Club', desc: 'Score 100+ points in one round', finalOnly: false,
    test: c => c.roundScore >= 100 },
  { id: 'perfect', icon: '🎯', name: 'Flawless', desc: 'Finish a round with 100% accuracy', finalOnly: true,
    test: c => c.accuracy === 100 && c.roundTotal > 0 },
  { id: 'specialist', icon: '🩺', name: 'Specialist', desc: 'Answer every question in a category correctly', finalOnly: true,
    test: c => c.perfectCategory },
  { id: 'scholar', icon: '📚', name: 'Scholar', desc: 'Answer 50 questions correctly in total', finalOnly: false,
    test: c => c.totalCorrect >= 50 },
  { id: 'veteran', icon: '🏅', name: 'Veteran', desc: 'Complete 5 rounds', finalOnly: false,
    test: c => c.roundsPlayed >= 5 },
  { id: 'scenario', icon: '🔮', name: 'Scenario Thinker', desc: 'Answer 5 What-If questions correctly', finalOnly: false,
    test: c => c.whatifCorrect >= 5 },
  { id: 'dose', icon: '🧮', name: 'Dose Checker', desc: 'Answer 5 calculation questions correctly', finalOnly: false,
    test: c => c.calcCorrect >= 5 },
  { id: 'case_closed', icon: '🩺', name: 'Case Closed', desc: 'Answer every question in a case study set correctly', finalOnly: true,
    test: c => c.caseFull },
  { id: 'lifesaver', icon: '❤️', name: 'Lifesaver', desc: 'Finish a lives run with at least one life left', finalOnly: true,
    test: c => c.livesRun }
];

/* ---------- Persistent stats ---------- */
function defaultStats() {
  return { highScore: 0, totalCorrect: 0, totalAnswered: 0, roundsPlayed: 0, badges: {} };
}

function loadStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultStats();
    const parsed = JSON.parse(raw);
    return Object.assign(defaultStats(), parsed, { badges: parsed.badges || {} });
  } catch (e) {
    return defaultStats();
  }
}

let stats = loadStats();

function saveStats() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch (e) { /* storage unavailable — game still works in memory */ }
}

/* ---------- Question bank (admin edits override the built-in bank) ---------- */
function applySavedBank() {
  try {
    const raw = localStorage.getItem(BANK_KEY);
    if (raw === null) return;
    const custom = JSON.parse(raw);
    if (Array.isArray(custom)) {
      const usable = custom.filter(q => q && q.status !== 'rejected');
      QUESTION_BANK.splice(0, QUESTION_BANK.length, ...usable);
    }
  } catch (e) { /* corrupt saved bank — fall back to built-in questions */ }
}

function allCategories() {
  return Array.from(new Set(QUESTION_BANK.map(q => q.category)));
}

/* ---------- Round state ---------- */
let selectedCategory = 'All';
let selectedCount = 10;
let selectedMode = 'standard';
let selectedWager = false;
let progress = loadProgress();
let audioCtx = null;

const MODE_HINTS = {
  standard: 'Original NCLEX-style questions.',
  whatif: 'Same topics, changed client conditions. The correct action changes.',
  mixed: 'Original and What-If questions shuffled together.',
  case: 'Three linked questions per client scenario. Each set is kept together.',
  priority: 'Questions where the order of actions decides the outcome.',
  calc: 'Dosage and infusion-rate problems. Work each one on paper first.',
  review: 'Questions due for spaced review. Missed questions come back sooner.',
  daily: 'Today’s shared set of ten questions. The same set for everyone, once a day.',
  exam: '50 questions weighted to the 2026 NCLEX-RN areas. No feedback until the end. The category filter is ignored.'
};

const state = {
  queue: [], index: 0, score: 0, streak: 0, maxStreak: 0,
  correct: 0, answeredCount: 0, fastestCorrect: Infinity,
  comeback: false, previousWrong: false, categoryStats: {},
  currentOptions: [], selected: new Set(), isSata: false,
  questionStartTime: 0, timerId: null, answered: false,
  newBadges: [], results: []
};

/* ---------- DOM / text helpers ---------- */
const $ = id => document.getElementById(id);

const DARK_QUERY = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

const ROUTE_TO_SCREEN = { home: 'screen-home', settings: 'screen-settings', admin: 'screen-admin', progress: 'screen-dash' };
const SCREEN_TO_ROUTE = { 'screen-home': 'home', 'screen-settings': 'settings', 'screen-admin': 'admin', 'screen-dash': 'progress' };

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
  document.querySelector('.app').classList.toggle('wide', id === 'screen-admin');
  const route = SCREEN_TO_ROUTE[id];
  if (route && location.hash !== '#' + route) location.hash = route;
  if (id === 'screen-home') renderHome();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderHome() {
  const today = todayKey();
  const done = progress.daily[today];
  const streak = currentStreak(progress, today);
  $('daily-status').textContent = done
    ? `Done today: ${done.correct}/${done.total} correct · ${done.score} pts`
    : 'Not played yet today';
  $('daily-streak').textContent = `🔥 ${streak}-day streak`;
  $('daily-start').textContent = done ? 'Play again for practice →' : 'Start today’s challenge →';
  const due = dueIds(progress, today).length;
  $('review-count').textContent = due
    ? `${due} question${due === 1 ? '' : 's'} due now`
    : 'Nothing due right now';
  $('review-start').disabled = due === 0;
}

function shuffle(array) {
  const arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ---------- Deck sampling ----------
   Keep a shuffled deck per mode/category/pool so consecutive rounds deal new
   cards instead of re-rolling the same bank each time. A deck only reshuffles
   after it has been exhausted. */
const questionDecks = new Map();

function deckSignature(pool) {
  const ids = pool.map(q => String(q.id)).sort();
  return `${pool.length}:${hashSeed(ids.join(','))}`;
}

function dealQuestions(mode, pool, count, orderPool) {
  const ordering = progress.settings.weak ? 'weak' : 'shuffle';
  const key = `${mode}|${selectedCategory}|${ordering}|${deckSignature(pool)}`;
  const remaining = questionDecks.get(key) || [];
  const result = dealFromDeck(remaining, pool, count, orderPool);
  questionDecks.set(key, result.deck);
  return result.cards;
}

function letter(i) { return String.fromCharCode(65 + i); }

function escapeHtml(str) {
  return String(str === undefined || str === null ? '' : str).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function wikiUrl(title) {
  return WIKI_BASE + encodeURIComponent(String(title || '').trim().replace(/ /g, '_'));
}

function wikiLink(title, label, cls) {
  if (!title) return '';
  return `<a class="${cls || 'wiki-link'}" href="${escapeHtml(wikiUrl(title))}" target="_blank" rel="noopener noreferrer">${escapeHtml(label || 'Wikipedia')} ↗</a>`;
}

function categoryWiki(cat) {
  return CATEGORY_WIKI[cat] || 'Nursing';
}

/* ---------- Header / home stats ---------- */
function formatBadgeCount() {
  return `${Object.keys(stats.badges).length}/${BADGES.length}`;
}

function updateStatsDisplay() {
  $('header-high').textContent = stats.highScore;
  $('header-badges').textContent = formatBadgeCount();
  $('stat-high').textContent = stats.highScore;
  $('stat-correct').textContent = stats.totalCorrect;
  $('stat-rounds').textContent = stats.roundsPlayed;
  $('stat-badges').textContent = formatBadgeCount();
}

/* ---------- Setup controls ---------- */
function renderCategoryButtons() {
  const catWrap = $('category-options');
  catWrap.innerHTML = '';
  const cats = ['All', ...allCategories()];
  if (!cats.includes(selectedCategory)) selectedCategory = 'All';
  cats.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'seg-btn' + (cat === selectedCategory ? ' selected' : '');
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      selectedCategory = cat;
      catWrap.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
    catWrap.appendChild(btn);
  });
}

function routeFromHash() {
  const screen = ROUTE_TO_SCREEN[location.hash.slice(1)];
  if (screen) showScreen(screen);
  else if (!document.querySelector('.screen.active') || document.querySelector('.screen.active').id !== 'screen-quiz') showScreen('screen-home');
}

function buildSetup() {
  renderCategoryButtons();

  $('count-options').querySelectorAll('.seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedCount = btn.dataset.count === 'all' ? 'all' : parseInt(btn.dataset.count, 10);
      $('count-options').querySelectorAll('.seg-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });

  $('mode-options').querySelectorAll('.seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedMode = btn.dataset.mode;
      $('mode-options').querySelectorAll('.seg-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      $('mode-hint').textContent = MODE_HINTS[selectedMode];
    });
  });

  $('start-btn').addEventListener('click', () => startGame());
  $('quick-start').addEventListener('click', () => startGame());
  $('daily-start').addEventListener('click', () => startGame('daily'));
  $('review-start').addEventListener('click', () => startGame('review'));
  $('brand-home').addEventListener('click', () => showScreen('screen-home'));
  $('admin-link').addEventListener('click', e => { e.preventDefault(); showScreen('screen-admin'); });
  $('btn-settings').addEventListener('click', e => { e.preventDefault(); showScreen('screen-settings'); });
  $('settings-back').addEventListener('click', () => showScreen('screen-home'));
  window.addEventListener('hashchange', routeFromHash);
  routeFromHash();
  $('quiz-home').addEventListener('click', () => { stopTimer(); showScreen('screen-home'); });
  $('reset-btn').addEventListener('click', () => {
    if (confirm('Reset your high score, stats, and all unlocked badges? This cannot be undone.')) {
      stats = defaultStats();
      saveStats();
      updateStatsDisplay();
      renderBadgeGrid($('home-badges'));
      showToast({ icon: '🧹', name: 'Progress reset', desc: 'A fresh start awaits.' }, true);
    }
  });
}

/* ---------- Badges ---------- */
function renderBadgeGrid(container, newIds = []) {
  container.innerHTML = '';
  BADGES.forEach(badge => {
    const earnedAt = stats.badges[badge.id];
    const unlocked = Boolean(earnedAt);
    const el = document.createElement('div');
    el.className = 'badge' + (unlocked ? ' unlocked' : '') + (newIds.includes(badge.id) ? ' new' : '');
    el.title = badge.desc + (unlocked ? ` — earned ${new Date(earnedAt).toLocaleDateString()}` : '');
    el.innerHTML = `
      <div class="badge-icon">${badge.icon}</div>
      <div class="badge-name">${badge.name}</div>
      <div class="badge-desc">${unlocked ? 'Unlocked ✓' : escapeHtml(badge.desc)}</div>
      ${unlocked ? '<div class="badge-check">✅</div>' : ''}`;
    container.appendChild(el);
  });
}

function badgeContext(final) {
  const perfectCategory = Object.values(state.categoryStats)
    .some(s => s.total >= 2 && s.correct === s.total);
  return {
    roundCorrect: state.correct,
    roundTotal: state.answeredCount,
    roundScore: state.score,
    maxStreak: state.maxStreak,
    fastestCorrect: state.fastestCorrect,
    comeback: state.comeback,
    accuracy: state.answeredCount > 0 ? Math.round(state.correct / state.answeredCount * 100) : 0,
    totalCorrect: stats.totalCorrect,
    roundsPlayed: stats.roundsPlayed,
    perfectCategory, final,
    whatifCorrect: progress.kinds.whatif.c,
    calcCorrect: progress.kinds.calc.c,
    caseFull: state.caseFull === true,
    livesRun: state.livesRun === true
  };
}

function evaluateBadges(final) {
  const ctx = badgeContext(final);
  BADGES.forEach(badge => {
    if (stats.badges[badge.id]) return;
    if (badge.finalOnly && !final) return;
    if (badge.test(ctx)) unlockBadge(badge);
  });
}

function unlockBadge(badge) {
  stats.badges[badge.id] = Date.now();
  state.newBadges.push(badge.id);
  saveStats();
  showToast(badge);
  updateStatsDisplay();
}

function showToast(badge, plain = false) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <div class="icon">${badge.icon}</div>
    <div>
      <div class="title">${plain ? 'Notice' : 'Badge Unlocked'}</div>
      <div class="name">${escapeHtml(badge.name)}</div>
      <div class="desc">${escapeHtml(badge.desc)}</div>
    </div>`;
  const container = $('toast-container');
  while (container.children.length >= 2) container.firstElementChild.remove();
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('leaving');
    setTimeout(() => toast.remove(), 400);
  }, 3800);
}

/* ---------- Game flow ---------- */
function buildCasePool() {
  const cases = {};
  CASE_BANK.forEach(item => { (cases[item.caseId] = cases[item.caseId] || []).push(item); });
  const usable = shuffle(Object.keys(cases)).filter(id =>
    selectedCategory === 'All' || cases[id][0].category === selectedCategory);
  const wanted = selectedCount === 'all' ? usable.length : Math.max(1, Math.round(selectedCount / 3));
  return usable.slice(0, wanted)
    .flatMap(id => cases[id].map((item, k) => Object.assign({}, item, { id: id + '_' + k })));
}

function buildExamPool(total = 50) {
  const pool = shuffle(QUESTION_BANK.filter(q => !q.hypothetical));
  const exact = TESTPLAN_TARGETS.map(t => {
    const share = (t.min + t.max) / 2 / 100 * total;
    return { name: t.name, n: Math.floor(share), rem: share - Math.floor(share) };
  });
  let remaining = total - exact.reduce((sum, e) => sum + e.n, 0);
  exact.slice().sort((a, b) => b.rem - a.rem).forEach(e => {
    if (remaining > 0) { e.n++; remaining--; }
  });
  const picked = [];
  const used = new Set();
  exact.forEach(e => {
    pool.filter(q => q.testplan === e.name && !used.has(q.id)).slice(0, e.n).forEach(q => {
      picked.push(q);
      used.add(q.id);
    });
  });
  pool.forEach(q => {
    if (picked.length < total && !used.has(q.id)) { picked.push(q); used.add(q.id); }
  });
  return shuffle(picked.slice(0, total));
}

function buildReviewPool() {
  const due = new Set(dueIds(progress, todayKey()));
  const source = QUESTION_BANK.concat(HYPOTHETICAL_BANK).filter(q => due.has(String(q.id)));
  source.sort((a, b) =>
    progress.items[a.id].due.localeCompare(progress.items[b.id].due) ||
    progress.items[b.id].wrong - progress.items[a.id].wrong);
  const count = selectedCount === 'all' ? source.length : Math.min(selectedCount, source.length);
  return source.slice(0, count);
}

function startGame(modeOverride) {
  const mode = modeOverride || selectedMode;
  const examMode = mode === 'exam';
  let queue;

  if (mode === 'case') {
    queue = buildCasePool();
  } else if (mode === 'exam') {
    queue = buildExamPool();
  } else if (mode === 'daily') {
    queue = dailySet(QUESTION_BANK, todayKey(), 10);
  } else if (mode === 'review') {
    queue = buildReviewPool();
  } else {
    let source;
    if (mode === 'priority') source = QUESTION_BANK.filter(q => PRIORITY_IDS.includes(q.id));
    else if (mode === 'calc') source = QUESTION_BANK.filter(q => CALC_IDS.includes(q.id));
    else if (mode === 'whatif') source = HYPOTHETICAL_BANK;
    else if (mode === 'mixed') source = QUESTION_BANK.concat(HYPOTHETICAL_BANK);
    else source = QUESTION_BANK;
    const pool = selectedCategory === 'All'
      ? source.slice()
      : source.filter(q => q.category === selectedCategory);
    const count = selectedCount === 'all' ? pool.length : Math.min(selectedCount, pool.length);
    const orderPool = progress.settings.weak
      ? items => weightedOrder(items, q => weakWeight(progress, q), Math.random)
      : items => shuffle(items);
    queue = dealQuestions(mode, pool, count, orderPool);
  }

  if (!queue.length) {
    alert(mode === 'review'
      ? 'Nothing is due for review yet. Play a few rounds first, then come back.'
      : 'No questions available for this mode and category. Try "All" categories.');
    return;
  }

  Object.assign(state, {
    queue, index: 0, score: 0, streak: 0, maxStreak: 0,
    correct: 0, answeredCount: 0, fastestCorrect: Infinity,
    comeback: false, previousWrong: false, categoryStats: {},
    answered: false, newBadges: [], results: [],
    mode, examMode, wager: selectedWager && !examMode, bet: null,
    lives: progress.settings.lives && !examMode ? 3 : null,
    fiftyLeft: 2, skipLeft: 1, eliminated: new Set(),
    caseFull: false, livesRun: false
  });

  $('next-btn').style.display = 'none';
  $('feedback').className = 'feedback';
  showScreen('screen-quiz');
  renderQuestion();
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function renderQuestion() {
  stopTimer();
  state.answered = false;
  state.selected = new Set();
  const q = state.queue[state.index];
  state.isSata = q.type === 'sata';

  const opts = q.options.map((text, i) => ({ text, correct: isCorrect(q, i) }));
  state.currentOptions = shuffle(opts);

  $('progress-label').textContent = `Question ${state.index + 1} of ${state.queue.length}`;
  $('progress-fill').style.width = `${(state.index / state.queue.length) * 100}%`;
  $('q-category').innerHTML = wikiLink(categoryWiki(q.category), q.category, 'q-tag wiki-link');
  $('q-twist').style.display = q.hypothetical ? 'block' : 'none';
  if (q.caseText) {
    $('q-case').innerHTML = `<strong>${escapeHtml(q.caseTitle)}</strong> — ${escapeHtml(q.caseText)}`;
    $('q-case').style.display = 'block';
  } else {
    $('q-case').style.display = 'none';
  }
  $('quiz-score').style.display = state.examMode ? 'none' : '';
  $('quiz-streak').style.display = state.examMode ? 'none' : '';
  state.bet = null;
  document.querySelectorAll('.wager-btn').forEach(b => b.classList.remove('selected'));
  $('wager-row').style.display = state.wager ? 'flex' : 'none';
  state.eliminated = new Set();
  renderPowerups();
  $('q-text').textContent = q.question;
  $('quiz-score').textContent = `Score ${state.score}`;
  $('quiz-streak').textContent = `🔥 ${state.streak}`;
  $('quiz-timer').textContent = '⏱ 0s';

  const optionsEl = $('options');
  optionsEl.innerHTML = '';
  state.currentOptions.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option' + (state.isSata ? ' multi' : '');
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = `<span class="letter">${state.isSata ? '☐' : letter(i)}</span><span>${escapeHtml(opt.text)}</span>`;
    btn.addEventListener('click', () => state.isSata ? toggleOption(i) : submitAnswer([i]));
    optionsEl.appendChild(btn);
  });

  $('submit-btn').style.display = state.isSata ? 'inline-block' : 'none';
  $('submit-btn').disabled = true;
  $('feedback').className = 'feedback';
  $('next-btn').style.display = 'none';

  state.questionStartTime = Date.now();
  state.timerId = setInterval(() => {
    const secs = Math.floor((Date.now() - state.questionStartTime) / 1000);
    $('quiz-timer').textContent = `⏱ ${secs}s`;
  }, 250);
}

function isCorrect(q, originalIndex) {
  if (Array.isArray(q.answers)) return q.answers.includes(originalIndex);
  return q.answer === originalIndex;
}

function flashBetNeeded() {
  const row = $('wager-row');
  row.classList.remove('needs-bet');
  void row.offsetWidth;
  row.classList.add('needs-bet');
}

function chooseBet(bet) {
  if (state.answered || !state.wager) return;
  state.bet = bet;
  document.querySelectorAll('.wager-btn').forEach(b =>
    b.classList.toggle('selected', Number(b.dataset.bet) === bet));
}

function toggleOption(i) {
  if (state.answered) return;
  if (state.wager && !state.bet) { flashBetNeeded(); return; }
  if (state.eliminated.has(i)) return;
  if (state.selected.has(i)) state.selected.delete(i);
  else state.selected.add(i);
  const btn = document.querySelectorAll('#options .option')[i];
  btn.classList.toggle('selected', state.selected.has(i));
  btn.setAttribute('aria-pressed', String(state.selected.has(i)));
  btn.querySelector('.letter').textContent = state.selected.has(i) ? '☑' : '☐';
  $('submit-btn').disabled = state.selected.size === 0;
}

function submitAnswer(indices) {
  if (state.answered || indices.length === 0) return;
  if (state.wager && !state.bet) { flashBetNeeded(); return; }
  if (indices.some(i => state.eliminated.has(i))) return;
  state.answered = true;
  stopTimer();

  const elapsed = (Date.now() - state.questionStartTime) / 1000;
  const q = state.queue[state.index];
  const chosen = indices.slice();
  const correctIndices = state.currentOptions.map((o, i) => o.correct ? i : -1).filter(i => i >= 0);
  const correct = correctIndices.length === chosen.length && chosen.every(i => correctIndices.includes(i));
  const correctTexts = correctIndices.map(i => `${letter(i)}. ${state.currentOptions[i].text}`);
  const chosenTexts = chosen.map(i => `${letter(i)}. ${state.currentOptions[i].text}`);

  state.answeredCount++;
  const cat = q.category;
  state.categoryStats[cat] = state.categoryStats[cat] || { correct: 0, total: 0 };
  state.categoryStats[cat].total++;

  const multiplier = state.wager ? state.bet : 1;
  let gained = 0;
  let lost = 0;
  if (correct) {
    const speedBonus = elapsed <= 5 ? 10 : (elapsed <= 10 ? 5 : 0);
    state.streak++;
    state.maxStreak = Math.max(state.maxStreak, state.streak);
    gained = (10 + Math.min(state.streak, 5) * 2 + speedBonus) * multiplier;
    state.score += gained;
    state.correct++;
    state.categoryStats[cat].correct++;
    state.fastestCorrect = Math.min(state.fastestCorrect, elapsed);
    if (state.previousWrong) state.comeback = true;
    state.previousWrong = false;
  } else {
    state.streak = 0;
    state.previousWrong = true;
    if (state.lives !== null) {
      state.lives = Math.max(0, state.lives - 1);
    }
    if (state.wager) {
      lost = 5 * state.bet;
      state.score = Math.max(0, state.score - lost);
    }
  }

  stats.totalAnswered++;
  if (correct) stats.totalCorrect++;
  saveStats();

  state.results.push({ q, correct, chosen: chosenTexts, correctTexts, elapsed, gained, lost, bet: multiplier });

  const kind = q.hypothetical ? 'whatif' : (CALC_IDS.includes(q.id) ? 'calc' : 'base');
  recordAnswer(progress, { id: q.id, testplan: q.testplan, kind, correct, today: todayKey() });
  recordActivity(correct);
  saveProgress(progress);
  playFeedbackTone(correct);
  renderPowerups();

  $('quiz-score').textContent = `Score ${state.score}`;
  $('quiz-streak').textContent = `🔥 ${state.streak}`;
  $('progress-fill').style.width = `${((state.index + 1) / state.queue.length) * 100}%`;
  $('submit-btn').style.display = 'none';
  $('next-btn').textContent = state.index === state.queue.length - 1
    ? (state.examMode ? 'Finish Exam →' : 'See Results →') : 'Next Question →';
  $('next-btn').style.display = 'inline-block';

  if (state.examMode) {
    document.querySelectorAll('#options .option').forEach((btn, i) => {
      btn.disabled = true;
      if (chosen.includes(i)) btn.classList.add('selected');
    });
    return;
  }

  document.querySelectorAll('#options .option').forEach((btn, i) => {
    btn.disabled = true;
    const opt = state.currentOptions[i];
    if (opt.correct) btn.classList.add('correct');
    if (chosen.includes(i) && !opt.correct) btn.classList.add('wrong');
    if (!opt.correct && !chosen.includes(i)) btn.classList.add('dimmed');
  });

  const fb = $('feedback');
  fb.className = 'feedback show ' + (correct ? 'correct' : 'wrong');
  let title = correct
    ? `Correct! +${gained} points${speedBonusText(elapsed)}`
    : (state.isSata ? 'Not quite — check the selections below.' : 'Not quite — keep going!');
  if (state.wager) {
    title += correct ? ` (${state.bet}× bet)` : ` — −${lost} points (${state.bet}× bet)`;
  }
  $('feedback-title').textContent = title;

  if (state.isSata) {
    $('feedback-answer').innerHTML =
      `<div>Correct selections: <strong class="ans-ok">${escapeHtml(correctTexts.join('  ·  '))}</strong></div>` +
      `<div>Your selections: <strong class="${correct ? 'ans-ok' : 'ans-no'}">${escapeHtml(chosenTexts.join('  ·  ') || 'None')}</strong></div>`;
  } else {
    $('feedback-answer').innerHTML = correct
      ? 'Nice work. Here is why:'
      : `Correct answer: <strong>${escapeHtml(correctTexts[0])}</strong>`;
  }

  $('feedback-rationale').innerHTML =
    `<strong>Rationale:</strong> ${escapeHtml(q.rationale)}` +
    `<div class="wiki-row">📖 Read more: ${wikiLink(q.wiki || categoryWiki(q.category), 'Wikipedia article')}` +
    `<span class="tp-tag">NCLEX area: ${escapeHtml(q.testplan || 'Management of Care')}</span></div>`;

  evaluateBadges(false);
}

function speedBonusText(elapsed) {
  if (elapsed <= 5) return ' ⚡ Speed bonus!';
  if (elapsed <= 10) return ' + Speed bonus';
  return '';
}

function nextQuestion() {
  if (state.lives !== null && state.lives <= 0) {
    finishRound();
    return;
  }
  if (state.index < state.queue.length - 1) {
    state.index++;
    renderQuestion();
  } else {
    finishRound();
  }
}

function finishRound() {
  stopTimer();
  const isHigh = state.score > stats.highScore;
  if (isHigh) stats.highScore = state.score;
  stats.roundsPlayed++;
  saveStats();

  const today = todayKey();
  progress.rounds++;
  if (state.mode === 'daily' && !progress.daily[today] && state.answeredCount > 0) {
    progress.daily[today] = { score: state.score, correct: state.correct, total: state.answeredCount };
  }
  if (!state.examMode && state.answeredCount > 0) {
    addLeaderboardEntry(progress, state.mode, {
      score: state.score,
      accuracy: Math.round(state.correct / state.answeredCount * 100),
      date: today
    });
  }
  state.caseFull = computeCaseFull();
  state.livesRun = state.lives !== null && state.lives > 0 && state.index === state.queue.length - 1;
  saveProgress(progress);

  evaluateBadges(true);
  renderResults(isHigh);
  showScreen('screen-results');
}

function computeCaseFull() {
  const groups = {};
  state.results.forEach(r => {
    if (!r.q.caseId) return;
    (groups[r.q.caseId] = groups[r.q.caseId] || []).push(r.correct);
  });
  const ids = Object.keys(groups);
  return ids.length > 0 && ids.every(id =>
    groups[id].length === CASE_BANK.filter(c => c.caseId === id).length && groups[id].every(Boolean));
}

function recordActivity(correct) {
  const today = todayKey();
  progress.activity = progress.activity || {};
  const a = progress.activity[today] || { c: 0, t: 0 };
  a.t++;
  if (correct) a.c++;
  progress.activity[today] = a;
}

function renderPowerups() {
  const row = $('powerups');
  row.style.display = state.examMode ? 'none' : 'flex';
  $('pw-fifty').textContent = `50/50 · ${state.fiftyLeft}`;
  $('pw-fifty').disabled = state.fiftyLeft <= 0 || state.isSata || state.answered;
  $('pw-skip').textContent = `Skip · ${state.skipLeft}`;
  $('pw-skip').disabled = state.skipLeft <= 0 || state.answered;
  const pill = $('quiz-lives');
  pill.style.display = state.lives === null || state.examMode ? 'none' : '';
  pill.textContent = `❤️ ${state.lives}`;
}

function useFiftyFifty() {
  if (state.answered || state.fiftyLeft <= 0 || state.isSata) return;
  const candidates = state.currentOptions
    .map((o, i) => (!o.correct && !state.eliminated.has(i) ? i : -1))
    .filter(i => i >= 0);
  if (candidates.length < 2) return;
  shuffle(candidates).slice(0, 2).forEach(i => state.eliminated.add(i));
  state.fiftyLeft--;
  document.querySelectorAll('#options .option').forEach((btn, i) => {
    if (state.eliminated.has(i)) {
      btn.classList.add('eliminated');
      btn.disabled = true;
    }
  });
  renderPowerups();
}

function skipQuestion() {
  if (state.answered || state.skipLeft <= 0) return;
  state.skipLeft--;
  state.queue.push(state.queue[state.index]);
  state.index++;
  renderQuestion();
}

function playFeedbackTone(correct) {
  if (!progress.settings.sound) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) {
      audioCtx = audioCtx || new Ctx();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.value = correct ? 880 : 220;
      gain.gain.value = 0.06;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + (correct ? 0.12 : 0.22));
    }
  } catch (e) { /* audio unavailable */ }
  if (!correct && navigator.vibrate) navigator.vibrate(60);
}

function readCustomBank() {
  try {
    const raw = localStorage.getItem(BANK_KEY);
    return raw === null ? null : JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

function resolveDarkTheme(pref) {
  if (pref === 'dark') return true;
  if (pref === 'light') return false;
  return !!(DARK_QUERY && DARK_QUERY.matches);
}

function applyTheme() {
  const dark = resolveDarkTheme(progress.settings.theme);
  document.body.classList.toggle('dark', dark);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', dark ? '#0f172a' : '#0d9488');
}

function applySettings() {
  const s = progress.settings;
  applyTheme();
  setSegment('theme-options', s.theme, 'data-theme');
  $('btn-sound').textContent = s.sound ? 'On' : 'Off';
  $('btn-sound').setAttribute('aria-pressed', String(s.sound));
  setSegment('lives-options', s.lives ? 'on' : 'off', 'data-setting');
  setSegment('weak-options', s.weak ? 'on' : 'off', 'data-setting');
  setSegment('wager-options', s.wager ? 'on' : 'off', 'data-wager');
  selectedWager = s.wager === true;
}

function setSegment(containerId, value, attr) {
  $(containerId).querySelectorAll('.seg-btn').forEach(b =>
    b.classList.toggle('selected', b.getAttribute(attr) === value));
}

/* ---------- Results ---------- */
function renderResults(isHigh) {
  const accuracy = state.answeredCount > 0
    ? Math.round(state.correct / state.answeredCount * 100) : 0;

  $('result-trophy').textContent = accuracy === 100 ? '🏆' : (accuracy >= 70 ? '🎉' : '💪');
  $('result-title').textContent = accuracy === 100 ? 'Perfect Round!' : 'Round Complete!';
  $('result-sub').textContent = `${state.correct} correct out of ${state.answeredCount} question${state.answeredCount === 1 ? '' : 's'}`;
  $('high-badge').innerHTML = isHigh ? '<div class="new-high">🌟 New High Score!</div>' : '';

  $('res-score').textContent = state.score;
  $('res-accuracy').textContent = `${accuracy}%`;
  $('res-correct').textContent = `${state.correct}/${state.answeredCount}`;
  $('res-streak').textContent = state.maxStreak;

  const examWrap = $('exam-report');
  if (state.examMode) {
    $('result-title').textContent = 'Exam Complete';
    examWrap.style.display = 'block';
    $('exam-rows').innerHTML = TESTPLAN_TARGETS.map(t => {
      const items = state.results.filter(r => r.q.testplan === t.name);
      const total = items.length;
      const right = items.filter(r => r.correct).length;
      const share = state.results.length ? total / state.results.length * 100 : 0;
      const pct = total ? Math.round(right / total * 100) : null;
      const inBand = share >= t.min && share <= t.max;
      return `
        <div class="exam-row">
          <span class="exam-name">${escapeHtml(t.name)}</span>
          <span class="exam-items">${total} items · ${share.toFixed(0)}%</span>
          <span class="exam-target">target ${t.min}–${t.max}%</span>
          <span class="exam-acc">${pct === null ? '—' : pct + '% correct'}</span>
          <span class="cov-status ${inBand ? 'ok' : 'under'}">${inBand ? 'In band' : 'Off band'}</span>
        </div>`;
    }).join('');
  } else {
    examWrap.style.display = 'none';
  }

  const areaWrap = $('area-breakdown');
  const areas = {};
  state.results.forEach(r => {
    const key = r.q.testplan || 'Management of Care';
    areas[key] = areas[key] || { correct: 0, total: 0, points: 0 };
    areas[key].total++;
    if (r.correct) { areas[key].correct++; areas[key].points += r.gained; }
  });
  const areaEntries = Object.entries(areas).sort((a, b) => b[1].points - a[1].points);
  if (areaEntries.length > 1 && !state.examMode) {
    areaWrap.style.display = 'block';
    $('area-rows').innerHTML = areaEntries.map(([name, a]) => `
      <div class="area-row">
        <span class="area-name">${escapeHtml(name)} — ${a.correct}/${a.total} correct</span>
        <span class="area-score">${a.points} pts</span>
      </div>`).join('');
  } else {
    areaWrap.style.display = 'none';
  }

  const earnedSection = $('earned-section');
  const earnedList = $('earned-list');
  earnedList.innerHTML = '';
  if (state.newBadges.length) {
    earnedSection.style.display = 'block';
    state.newBadges.forEach(id => {
      const badge = BADGES.find(b => b.id === id);
      if (!badge) return;
      const item = document.createElement('div');
      item.className = 'earned-item';
      item.innerHTML = `<div class="icon">${badge.icon}</div><div><div class="name">${badge.name}</div><div class="desc">${escapeHtml(badge.desc)}</div></div>`;
      earnedList.appendChild(item);
    });
  } else {
    earnedSection.style.display = 'none';
  }

  const reviewList = $('review-list');
  reviewList.innerHTML = '';
  state.results.forEach((r, i) => {
    const details = document.createElement('details');
    details.className = 'review-item';
    details.innerHTML = `
      <summary>
        <span class="review-mark ${r.correct ? 'ok' : 'no'}">${r.correct ? '✓' : '✗'}</span>
        <span>${i + 1}. ${escapeHtml(r.q.question)}</span>
      </summary>
      <div class="review-body">
        <div class="ans">Your answer${r.chosen.length > 1 ? 's' : ''}: <strong class="${r.correct ? 'ok' : 'no'}">${escapeHtml(r.chosen.join('  ·  ') || 'None')}</strong></div>
        ${r.correct ? '' : `<div class="ans">Correct answer${r.correctTexts.length > 1 ? 's' : ''}: <strong class="ok">${escapeHtml(r.correctTexts.join('  ·  '))}</strong></div>`}
        <div><strong>Rationale:</strong> ${escapeHtml(r.q.rationale)}</div>
        <div class="wiki-row">📖 ${wikiLink(r.q.wiki || categoryWiki(r.q.category), 'Wikipedia article')}` +
        `<span class="tp-tag">NCLEX area: ${escapeHtml(r.q.testplan || 'Management of Care')}</span></div>
      </div>`;
    reviewList.appendChild(details);
  });

  renderBadgeGrid($('home-badges'), state.newBadges);
  updateStatsDisplay();
}

/* ---------- Wiring ---------- */
$('next-btn').addEventListener('click', nextQuestion);
$('pw-fifty').addEventListener('click', useFiftyFifty);
$('pw-skip').addEventListener('click', skipQuestion);
$('btn-dash').addEventListener('click', () => {
  renderDashboard(progress, stats);
  showScreen('screen-dash');
});
$('dash-back').addEventListener('click', () => showScreen('screen-home'));
document.querySelectorAll('#theme-options .seg-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    progress.settings.theme = btn.dataset.theme;
    saveProgress(progress);
    applySettings();
  });
});
if (DARK_QUERY) {
  const onSchemeChange = () => {
    if (progress.settings.theme === 'auto') applyTheme();
  };
  if (DARK_QUERY.addEventListener) DARK_QUERY.addEventListener('change', onSchemeChange);
  else if (DARK_QUERY.addListener) DARK_QUERY.addListener(onSchemeChange);
}
$('btn-sound').addEventListener('click', () => {
  progress.settings.sound = !progress.settings.sound;
  saveProgress(progress);
  applySettings();
  if (progress.settings.sound) playFeedbackTone(true);
});
document.querySelectorAll('#lives-options .seg-btn, #weak-options .seg-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.parentElement.id === 'lives-options' ? 'lives' : 'weak';
    progress.settings[key] = btn.getAttribute('data-setting') === 'on';
    saveProgress(progress);
    applySettings();
  });
});
document.querySelectorAll('#wager-options .seg-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    progress.settings.wager = btn.dataset.wager === 'on';
    saveProgress(progress);
    applySettings();
  });
});
$('dash-export').addEventListener('click', () => exportProgressFile(stats, progress, readCustomBank()));
$('dash-import-file').addEventListener('change', e => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  file.text().then(text => {
    const data = JSON.parse(text);
    const check = validateImport(data);
    if (!check.ok) { alert(check.error); return; }
    if (!confirm('Replace this browser’s progress with the file’s contents?')) return;
    stats = Object.assign(defaultStats(), data.stats || {});
    progress = Object.assign(emptyProgress(), data.progress);
    progress.settings = normalizeSettings(progress.settings);
    saveStats();
    saveProgress(progress);
    if (data.customBank) localStorage.setItem(BANK_KEY, JSON.stringify(data.customBank));
    location.reload();
  }).catch(() => alert('That file could not be read as JSON.'));
});
$('dash-reset').addEventListener('click', () => {
  if (!confirm('Reset all progress, including spaced review, the daily streak, leaderboards, and badges?')) return;
  stats = defaultStats();
  progress = emptyProgress();
  progress.settings = Object.assign(emptyProgress().settings, { theme: 'auto', sound: false, lives: false, weak: false });
  saveStats();
  saveProgress(progress);
  location.reload();
});
document.querySelectorAll('.wager-btn').forEach(btn =>
  btn.addEventListener('click', () => chooseBet(Number(btn.dataset.bet))));
$('submit-btn').addEventListener('click', () => submitAnswer(Array.from(state.selected)));
$('play-again').addEventListener('click', () => startGame());
$('results-home').addEventListener('click', () => {
  updateStatsDisplay();
  renderBadgeGrid($('home-badges'));
  showScreen('screen-home');
});

document.addEventListener('keydown', e => {
  if (!$('screen-quiz').classList.contains('active')) return;
  const map = { a: 0, b: 1, c: 2, d: 3, e: 4, '1': 0, '2': 1, '3': 2, '4': 3, '5': 4 };
  const key = e.key.toLowerCase();
  if (!state.answered) {
    if (key in map && map[key] < state.currentOptions.length) {
      if (state.isSata) toggleOption(map[key]);
      else submitAnswer([map[key]]);
    }
  } else if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    nextQuestion();
  }
});

/* ---------- Called by the admin editor after it saves changes ---------- */
window.refreshQuestionBank = function () {
  applySavedBank();
  questionDecks.clear();
  renderCategoryButtons();
  updateStatsDisplay();
};

/* ---------- Init ---------- */
applySavedBank();
buildSetup();
applySettings();
updateStatsDisplay();
renderBadgeGrid($('home-badges'));
