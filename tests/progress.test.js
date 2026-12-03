'use strict';

/* Progress and study-logic tests. Run with: npm test */

const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const P = require('../progress.js');

function loadBank() {
  const ctx = {};
  vm.createContext(ctx);
  for (const file of ['dist/questions.js', 'hypotheticals.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), ctx);
  }
  return {
    bank: vm.runInContext('QUESTION_BANK', ctx),
    hypos: vm.runInContext('HYPOTHETICAL_BANK', ctx)
  };
}

describe('dates', () => {
  test('addDays moves across month and year boundaries', () => {
    assert.equal(P.addDays('2026-01-31', 1), '2026-02-01');
    assert.equal(P.addDays('2026-12-31', 1), '2027-01-01');
    assert.equal(P.addDays('2026-03-01', -1), '2026-02-28');
  });

  test('todayKey uses local calendar date', () => {
    assert.equal(P.todayKey(new Date(2026, 4, 9, 23, 59)), '2026-05-09');
  });
});

describe('spaced repetition schedule', () => {
  const today = '2026-05-01';

  test('a wrong answer makes the item due again today', () => {
    const rec = P.scheduleAfterAnswer(undefined, false, today);
    assert.equal(rec.due, today);
    assert.equal(rec.reps, 0);
    assert.equal(rec.wrong, 1);
  });

  test('correct answers space out: 1 day, then 3 days, then growing intervals', () => {
    let rec = P.scheduleAfterAnswer(undefined, true, today);
    assert.equal(rec.interval, 1);
    assert.equal(rec.due, '2026-05-02');
    rec = P.scheduleAfterAnswer(rec, true, '2026-05-02');
    assert.equal(rec.interval, 3);
    rec = P.scheduleAfterAnswer(rec, true, '2026-05-05');
    assert.ok(rec.interval > 3, 'interval should grow after the third correct answer');
  });

  test('a miss resets the interval after a long run of correct answers', () => {
    let rec = { reps: 4, interval: 20, due: today, seen: 4, correct: 4, wrong: 0 };
    rec = P.scheduleAfterAnswer(rec, false, today);
    assert.equal(rec.interval, 0);
    assert.equal(rec.reps, 0);
    assert.equal(rec.due, today);
  });

  test('seen, correct, and wrong counters stay consistent', () => {
    let rec;
    [true, false, true, true].forEach(c => { rec = P.scheduleAfterAnswer(rec, c, today); });
    assert.equal(rec.seen, 4);
    assert.equal(rec.correct, 3);
    assert.equal(rec.wrong, 1);
  });

  test('dueIds returns only items due on or before today', () => {
    const p = P.emptyProgress();
    p.items.a = { due: '2026-05-01' };
    p.items.b = { due: '2026-05-03' };
    p.items.c = { due: '2026-04-30' };
    assert.deepEqual(P.dueIds(p, '2026-05-01').sort(), ['a', 'c']);
  });
});

describe('recording answers', () => {
  test('updates area totals and what-if / calculation counters', () => {
    const p = P.emptyProgress();
    P.recordAnswer(p, { id: 1, testplan: 'Pharmacological and Parenteral Therapies', kind: 'calc', correct: true, today: '2026-05-01' });
    P.recordAnswer(p, { id: 2, testplan: 'Pharmacological and Parenteral Therapies', kind: 'calc', correct: false, today: '2026-05-01' });
    P.recordAnswer(p, { id: 3, testplan: 'Psychosocial Integrity', kind: 'whatif', correct: true, today: '2026-05-01' });
    assert.deepEqual(p.areas['Pharmacological and Parenteral Therapies'], { c: 1, t: 2 });
    assert.deepEqual(p.kinds.calc, { c: 1, t: 2 });
    assert.deepEqual(p.kinds.whatif, { c: 1, t: 1 });
  });

  test('base questions do not touch the what-if or calculation counters', () => {
    const p = P.emptyProgress();
    P.recordAnswer(p, { id: 9, testplan: 'Management of Care', kind: 'base', correct: true, today: '2026-05-01' });
    assert.deepEqual(p.kinds.calc, { c: 0, t: 0 });
    assert.deepEqual(p.kinds.whatif, { c: 0, t: 0 });
  });
});

describe('daily challenge', () => {
  const { bank, hypos } = loadBank();

  test('the same date always produces the same ten questions', () => {
    const a = P.dailySet(bank, '2026-05-09').map(q => q.id);
    const b = P.dailySet(bank, '2026-05-09').map(q => q.id);
    assert.equal(a.length, 10);
    assert.deepEqual(a, b);
  });

  test('different dates produce different sets', () => {
    const a = P.dailySet(bank, '2026-05-09').map(q => q.id).join(',');
    const b = P.dailySet(bank, '2026-05-10').map(q => q.id).join(',');
    assert.notEqual(a, b);
  });

  test('the daily set never includes What-If items', () => {
    const mixed = bank.concat(hypos);
    for (let d = 1; d <= 20; d++) {
      const key = `2026-05-${String(d).padStart(2, '0')}`;
      assert.ok(P.dailySet(mixed, key).every(q => !q.hypothetical), `hypothetical on ${key}`);
    }
  });

  test('the daily set has no duplicates', () => {
    const ids = P.dailySet(bank, '2026-06-01').map(q => q.id);
    assert.equal(new Set(ids).size, ids.length);
  });
});

describe('streaks', () => {
  test('counts consecutive days ending today', () => {
    const p = P.emptyProgress();
    p.daily = { '2026-05-07': {}, '2026-05-08': {}, '2026-05-09': {} };
    assert.equal(P.currentStreak(p, '2026-05-09'), 3);
  });

  test('a day not yet played keeps yesterday’s streak alive', () => {
    const p = P.emptyProgress();
    p.daily = { '2026-05-07': {}, '2026-05-08': {} };
    assert.equal(P.currentStreak(p, '2026-05-09'), 2);
  });

  test('a gap resets the streak', () => {
    const p = P.emptyProgress();
    p.daily = { '2026-05-05': {}, '2026-05-08': {} };
    assert.equal(P.currentStreak(p, '2026-05-08'), 1);
  });
});

describe('weak-spot weighting', () => {
  test('an area with no history gets a middle weight', () => {
    const p = P.emptyProgress();
    assert.equal(P.weakWeight(p, { testplan: 'Basic Care and Comfort' }), 2.5);
  });

  test('a weaker area gets a higher weight than a strong one', () => {
    const p = P.emptyProgress();
    p.areas['Pharmacological and Parenteral Therapies'] = { c: 2, t: 10 };
    p.areas['Psychosocial Integrity'] = { c: 9, t: 10 };
    const weak = P.weakWeight(p, { testplan: 'Pharmacological and Parenteral Therapies' });
    const strong = P.weakWeight(p, { testplan: 'Psychosocial Integrity' });
    assert.ok(weak > strong);
  });

  test('weighted order keeps every item and favors heavy items', () => {
    const items = Array.from({ length: 40 }, (_, i) => ({ id: i, w: i < 20 ? 10 : 1 }));
    const rng = P.mulberry32(42);
    const order = P.weightedOrder(items, x => x.w, rng);
    assert.equal(order.length, 40);
    assert.equal(new Set(order.map(x => x.id)).size, 40);
    const firstHalfHeavy = order.slice(0, 20).filter(x => x.w === 10).length;
    assert.ok(firstHalfHeavy > 14, `expected heavy items first, got ${firstHalfHeavy}/20`);
  });
});

describe('deck dealing', () => {
  const pool = Array.from({ length: 25 }, (_, i) => ({ id: i + 1 }));
  const inOrder = items => items.slice();

  test('consecutive rounds deal new cards until the deck is exhausted', () => {
    let deck = [];
    const first = P.dealFromDeck(deck, pool, 10, inOrder);
    deck = first.deck;
    const second = P.dealFromDeck(deck, pool, 10, inOrder);
    deck = second.deck;
    const third = P.dealFromDeck(deck, pool, 5, inOrder);

    const ids = [...first.cards, ...second.cards, ...third.cards].map(q => q.id);
    assert.equal(ids.length, 25);
    assert.equal(new Set(ids).size, 25);
  });

  test('a deck only reshuffles after it runs out', () => {
    let calls = 0;
    const order = items => { calls++; return items.slice(); };
    const first = P.dealFromDeck([], pool, 3, order);
    assert.equal(calls, 1);
    const second = P.dealFromDeck(first.deck, pool, 3, order);
    assert.equal(calls, 1);
    assert.notDeepEqual(first.cards.map(q => q.id), second.cards.map(q => q.id));
  });

  test('refilling mid-round never repeats a card within that round', () => {
    const small = Array.from({ length: 12 }, (_, i) => ({ id: i + 1 }));
    const first = P.dealFromDeck([], small, 10, inOrder);
    const second = P.dealFromDeck(first.deck, small, 10, inOrder);
    const ids = second.cards.map(q => q.id);
    assert.equal(ids.length, 10);
    assert.equal(new Set(ids).size, 10);
  });

  test('stale ids left by a changed bank are skipped', () => {
    const result = P.dealFromDeck([999, 1, 2], [{ id: 1 }, { id: 2 }, { id: 3 }], 3, inOrder);
    assert.deepEqual(result.cards.map(q => q.id), [1, 2, 3]);
  });

  test('an empty pool deals no cards', () => {
    const result = P.dealFromDeck([], [], 10, inOrder);
    assert.deepEqual(result.cards, []);
    assert.deepEqual(result.deck, []);
  });
});

describe('leaderboard', () => {
  test('keeps the top five scores in order', () => {
    const p = P.emptyProgress();
    [30, 80, 10, 60, 90, 20, 70].forEach((score, i) => {
      P.addLeaderboardEntry(p, 'standard', { score, accuracy: 50, date: '2026-05-0' + (i + 1) });
    });
    const scores = p.leaderboard.standard.map(e => e.score);
    assert.deepEqual(scores, [90, 80, 70, 60, 30]);
  });
});

describe('import and export', () => {
  test('an export validates and survives a round trip', () => {
    const p = P.emptyProgress();
    P.recordAnswer(p, { id: 1, testplan: 'Management of Care', kind: 'base', correct: true, today: '2026-05-01' });
    const out = P.buildExport({ highScore: 40 }, p, null);
    const text = JSON.stringify(out);
    const back = JSON.parse(text);
    assert.equal(P.validateImport(back).ok, true);
    assert.equal(back.progress.items['1'].correct, 1);
  });

  test('rejects files that are not NCLEX Trivia exports', () => {
    assert.equal(P.validateImport({ hello: 'world' }).ok, false);
    assert.equal(P.validateImport(null).ok, false);
  });

  test('rejects an export with missing progress data', () => {
    const bad = { format: 'nclex-trivia-export', version: 2, stats: {}, customBank: null };
    assert.equal(P.validateImport(bad).ok, false);
  });

  test('rejects a malformed custom bank', () => {
    const bad = { format: 'nclex-trivia-export', progress: { items: {} }, customBank: 'nope' };
    assert.equal(P.validateImport(bad).ok, false);
  });
});

describe('seeded randomness', () => {
  test('the same seed gives the same sequence', () => {
    const a = P.mulberry32(P.hashSeed('x'));
    const b = P.mulberry32(P.hashSeed('x'));
    for (let i = 0; i < 20; i++) assert.equal(a(), b());
  });

  test('values are in [0, 1)', () => {
    const r = P.mulberry32(7);
    for (let i = 0; i < 1000; i++) {
      const v = r();
      assert.ok(v >= 0 && v < 1);
    }
  });
});
