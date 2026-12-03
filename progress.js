/* Progress store and study logic: spaced repetition, daily challenge, weak-spot
   weighting, streaks, leaderboards, and import/export.
   Pure functions where possible so they can be tested in Node (see tests/progress.test.js). */

const PROGRESS_KEY = 'nclexProgress_v2';
const DAY_MS = 86400000;
const LEADERBOARD_SIZE = 5;

function emptyProgress() {
  return {
    items: {},
    areas: {},
    kinds: { whatif: { c: 0, t: 0 }, calc: { c: 0, t: 0 } },
    daily: {},
    activity: {},
    leaderboard: {},
    rounds: 0,
    settings: { theme: 'auto', sound: false, lives: false, weak: false, wager: false }
  };
}

/* Older saves stored a boolean `dark`; map it to the three-way theme setting. */
function normalizeSettings(settings) {
  const src = settings || {};
  const s = Object.assign({}, emptyProgress().settings, src);
  if (!src.theme) s.theme = src.dark === true ? 'dark' : 'auto';
  if (!['auto', 'light', 'dark'].includes(s.theme)) s.theme = 'auto';
  delete s.dark;
  return s;
}

function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function keyToDay(key) {
  const [y, m, d] = key.split('-').map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / DAY_MS);
}

function addDays(key, n) {
  const day = keyToDay(key) + n;
  const dt = new Date(day * DAY_MS);
  return todayKey(new Date(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate()));
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return emptyProgress();
    const p = Object.assign(emptyProgress(), JSON.parse(raw));
    p.settings = normalizeSettings(p.settings);
    return p;
  } catch (e) {
    return emptyProgress();
  }
}

function saveProgress(p) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
  } catch (e) { /* storage unavailable: the round still plays */ }
}

/* ---------- Spaced repetition (simplified SM-2 schedule) ---------- */

function scheduleAfterAnswer(rec, correct, today) {
  const prev = rec || { reps: 0, interval: 0, due: today, seen: 0, correct: 0, wrong: 0 };
  const next = Object.assign({}, prev, { seen: prev.seen + 1 });
  if (correct) {
    next.correct = prev.correct + 1;
    next.reps = prev.reps + 1;
    next.interval = prev.reps === 0 ? 1 : (prev.reps === 1 ? 3 : Math.round(prev.interval * 2.2));
    next.due = addDays(today, next.interval);
  } else {
    next.wrong = prev.wrong + 1;
    next.reps = 0;
    next.interval = 0;
    next.due = today;
  }
  return next;
}

function recordAnswer(p, { id, testplan, kind, correct, today }) {
  p.items[id] = scheduleAfterAnswer(p.items[id], correct, today);
  const area = testplan || 'Management of Care';
  p.areas[area] = p.areas[area] || { c: 0, t: 0 };
  p.areas[area].t += 1;
  if (correct) p.areas[area].c += 1;
  if (kind === 'whatif' || kind === 'calc') {
    p.kinds[kind].t += 1;
    if (correct) p.kinds[kind].c += 1;
  }
  return p;
}

function dueIds(p, today) {
  return Object.keys(p.items).filter(id => p.items[id].due <= today);
}

/* ---------- Seeded randomness (daily set and tests) ---------- */

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(arr, rng) {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function dailySet(bank, dateKey, n = 10) {
  const rng = mulberry32(hashSeed('daily:' + dateKey));
  return seededShuffle(bank.filter(q => !q.hypothetical), rng).slice(0, n);
}

/* ---------- Weak-spot weighting ---------- */

function areaAccuracy(p, area) {
  const a = p.areas[area];
  return a && a.t > 0 ? a.c / a.t : null;
}

function weakWeight(p, q) {
  const acc = areaAccuracy(p, q.testplan || 'Management of Care');
  const miss = acc === null ? 0.5 : 1 - acc;
  return 1 + 3 * miss;
}

/* Weighted order without replacement: sort by an exponential key, so higher weights
   tend to come first while every item still appears. */
function weightedOrder(items, weightFn, rng) {
  return items
    .map(item => ({ item, key: -Math.log(Math.max(rng(), 1e-12)) / weightFn(item) }))
    .sort((a, b) => a.key - b.key)
    .map(x => x.item);
}

/* ---------- Deck dealing ---------- */

/* Deal without replacement from a persistent deck. `deck` holds the ids left
   over from the previous round. When it runs out, `orderPool(pool)` builds a
   fresh ordering of the full pool. Cards already dealt in this call are never
   repeated, even if the deck refills mid-round. */
function dealFromDeck(deck, pool, count, orderPool) {
  const byId = new Map(pool.map(q => [q.id, q]));
  let remaining = Array.isArray(deck) ? deck.slice() : [];
  const cards = [];
  const drawn = new Set();

  while (cards.length < count) {
    if (!remaining.length) remaining = orderPool(pool).map(q => q.id);
    let id = remaining.shift();
    while (id !== undefined && (drawn.has(id) || !byId.has(id))) id = remaining.shift();
    if (id === undefined) break;
    drawn.add(id);
    cards.push(byId.get(id));
  }

  return { cards, deck: remaining };
}

/* ---------- Streaks and leaderboards ---------- */

function currentStreak(p, today) {
  let key = p.daily[today] ? today : addDays(today, -1);
  let n = 0;
  while (p.daily[key]) {
    n++;
    key = addDays(key, -1);
  }
  return n;
}

function addLeaderboardEntry(p, mode, entry) {
  const board = (p.leaderboard[mode] || []).concat([entry]);
  board.sort((a, b) => b.score - a.score || (b.accuracy - a.accuracy));
  p.leaderboard[mode] = board.slice(0, LEADERBOARD_SIZE);
  return p;
}

/* ---------- Import / export ---------- */

function buildExport(stats, progress, customBank) {
  return {
    format: 'nclex-trivia-export',
    version: 2,
    exportedAt: new Date().toISOString(),
    stats,
    progress,
    customBank: Array.isArray(customBank) ? customBank : null
  };
}

function validateImport(obj) {
  if (!obj || typeof obj !== 'object') return { ok: false, error: 'File is not a JSON object.' };
  if (obj.format !== 'nclex-trivia-export') return { ok: false, error: 'This is not an NCLEX Trivia export file.' };
  if (!obj.progress || typeof obj.progress !== 'object' || !obj.progress.items) {
    return { ok: false, error: 'The export is missing progress data.' };
  }
  if (obj.customBank !== null && !Array.isArray(obj.customBank)) {
    return { ok: false, error: 'The custom question bank in the file is malformed.' };
  }
  return { ok: true };
}

const ProgressAPI = {
  PROGRESS_KEY, emptyProgress, todayKey, addDays, loadProgress, saveProgress,
  scheduleAfterAnswer, recordAnswer, dueIds, hashSeed, mulberry32, seededShuffle,
  dailySet, areaAccuracy, weakWeight, weightedOrder, dealFromDeck, currentStreak,
  addLeaderboardEntry, buildExport, validateImport
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ProgressAPI;
}
