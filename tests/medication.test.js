'use strict';

/* Medication content tests.
   Run with:  node --test tests/
   Uses only Node's built-in test runner, so no install is needed. */

const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');

function loadContent() {
  const ctx = {};
  vm.createContext(ctx);
  for (const file of ['dist/questions.js', 'hypotheticals.js', 'cases.js']) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), ctx);
  }
  return {
    bank: vm.runInContext('QUESTION_BANK', ctx),
    hypos: vm.runInContext('HYPOTHETICAL_BANK', ctx),
    cases: vm.runInContext('CASE_BANK', ctx),
    calcIds: vm.runInContext('CALC_IDS', ctx),
    priorityIds: vm.runInContext('PRIORITY_IDS', ctx)
  };
}

const { bank, hypos, cases, calcIds, priorityIds } = loadContent();

function correctTexts(q) {
  const idx = Array.isArray(q.answers) ? q.answers : [q.answer];
  return idx.map(i => q.options[i]);
}

function byId(list, id) {
  const item = list.find(q => q.id === id);
  assert.ok(item, `expected item ${id} to exist`);
  return item;
}

/* ---------- Independent dosage formulas (do not reuse the question text) ---------- */

const formulas = {
  // Volume to give = (desired dose / stock dose) x stock volume
  volumeMl: (desired, stockDose, stockVolume) => desired / stockDose * stockVolume,
  // Pump rate in mL/hr for a units-based infusion = desired units/hr / (units per mL)
  unitsPerHourToMlPerHr: (unitsPerHour, totalUnits, totalMl) => unitsPerHour / (totalUnits / totalMl),
  // Drip rate in gtt/min = (volume mL / minutes) x drop factor
  dripRate: (volumeMl, minutes, dropFactor) => Math.round(volumeMl / minutes * dropFactor),
  // Weight-based dose = mg/kg x kg
  weightDoseMg: (mgPerKg, kg) => mgPerKg * kg,
  lbToKg: lb => lb / 2.2
};

function numericOf(text) {
  const m = String(text).match(/-?\d+(\.\d+)?/);
  assert.ok(m, `no number in "${text}"`);
  return Number(m[0]);
}

describe('answer keys are well formed', () => {
  test('every main-bank item has four options and in-range answers', () => {
    for (const q of bank) {
      assert.ok(q.options.length >= 4 && q.options.length <= 5, `item ${q.id} should have 4 or 5 options`);
      const idx = Array.isArray(q.answers) ? q.answers : [q.answer];
      assert.ok(idx.length >= 1, `item ${q.id} has no answer`);
      for (const i of idx) {
        assert.ok(Number.isInteger(i) && i >= 0 && i < q.options.length, `item ${q.id} answer index ${i} out of range`);
      }
    }
  });

  test('no item has duplicate options', () => {
    for (const q of [...bank, ...hypos, ...cases]) {
      assert.equal(new Set(q.options).size, q.options.length, `item ${q.id} has duplicate options`);
    }
  });

  test('every item has a rationale and a Wikipedia reference', () => {
    for (const q of [...bank, ...hypos, ...cases]) {
      assert.ok(q.rationale && q.rationale.trim().length > 20, `item ${q.id} rationale too short`);
      assert.ok(q.wiki && !/\s/.test(q.wiki), `item ${q.id} wiki title missing or has spaces`);
    }
  });
});

describe('dosage calculations', () => {
  // Each entry: item id, the inputs, and the formula that must produce the keyed answer.
  test('cefazolin 1 g from 500 mg/2 mL is 4 mL (item 143)', () => {
    const q = byId(bank, 143);
    const expected = formulas.volumeMl(1000, 500, 2);
    assert.equal(numericOf(correctTexts(q)[0]), expected);
  });

  test('pediatric weight conversion: 44 lb is 20 kg; 10 mg/kg gives 200 mg (item 144)', () => {
    const q = byId(bank, 144);
    const kg = Math.round(formulas.lbToKg(44));
    assert.equal(kg, 20);
    assert.equal(numericOf(correctTexts(q)[0]), formulas.weightDoseMg(10, kg));
  });

  test('IV drip rate: 1000 mL over 8 h at 20 gtt/mL is 42 gtt/min (item 145)', () => {
    const q = byId(bank, 145);
    assert.equal(numericOf(correctTexts(q)[0]), formulas.dripRate(1000, 8 * 60, 20));
  });

  test('digoxin 0.25 mg with 125 mcg tablets is 2 tablets (item 159)', () => {
    const q = byId(bank, 159);
    const tablets = (0.25 * 1000) / 125;
    assert.equal(numericOf(correctTexts(q)[0]), tablets);
  });

  test('amoxicillin 500 mg from 250 mg/5 mL is 10 mL (item 160)', () => {
    const q = byId(bank, 160);
    assert.equal(numericOf(correctTexts(q)[0]), formulas.volumeMl(500, 250, 5));
  });

  test('heparin 1,200 units/hr from 25,000 units in 500 mL is 24 mL/hr (item 161)', () => {
    const q = byId(bank, 161);
    assert.equal(numericOf(correctTexts(q)[0]), formulas.unitsPerHourToMlPerHr(1200, 25000, 500));
  });

  test('250 mL over 90 min at 15 gtt/mL is 42 gtt/min (item 162)', () => {
    const q = byId(bank, 162);
    assert.equal(numericOf(correctTexts(q)[0]), formulas.dripRate(250, 90, 15));
  });

  test('22 kg at 15 mg/kg from 100 mg/mL is 3.3 mL (item 163)', () => {
    const q = byId(bank, 163);
    const mg = formulas.weightDoseMg(15, 22);
    assert.equal(numericOf(correctTexts(q)[0]), Number((mg / 100).toFixed(1)));
  });

  test('acetaminophen 15 mg/kg for 14 kg is 210 mg (case study)', () => {
    const q = cases.find(c => c.options.includes('210 mg'));
    assert.ok(q, 'expected the acetaminophen case item');
    assert.equal(correctTexts(q)[0], '210 mg');
    assert.equal(formulas.weightDoseMg(15, 14), 210);
  });

  test('every calculation id is a real bank item', () => {
    for (const id of calcIds) byId(bank, id);
  });

  test('every priority id is a real bank item', () => {
    for (const id of priorityIds) byId(bank, id);
  });
});

describe('high-risk medication answers stay on the safe side', () => {
  // Regression guard: if someone edits an answer, these keyed phrases must still be the correct option.
  const expectations = [
    [6, 'PT/INR'],
    [7, 'aPTT'],
    [8, '30 minutes'],
    [10, 'Ventrogluteal'.toLowerCase()],
    [14, 'Titrate'],
    [27, 'Serum lithium level'],
    [32, 'Digoxin toxicity'],
    [34, 'separately'],
    [35, 'Reducing hepatic'],
    [36, 'Gentamicin'],
    [62, '0.9% sodium chloride'],
    [142, 'Insulin, heparin'],
    [26, 'Deep, slow breathing'],
    [178, 'Grapefruit can increase simvastatin exposure'],
    [179, 'withhold nitroglycerin'],
    [180, 'Avoid alcoholic beverages'],
    [181, 'raise lithium levels'],
    [182, 'potassium loss can increase susceptibility'],
    [183, 'Serum potassium'],
    [184, 'at least 4 hours']
  ];
  for (const [id, phrase] of expectations) {
    test(`item ${id} keys "${phrase}"`, () => {
      const q = byId(bank, id);
      const text = correctTexts(q).join(' | ').toLowerCase();
      assert.ok(text.includes(phrase.toLowerCase()), `item ${id} correct answer is "${text}"`);
    });
  }

  const hypoExpectations = [
    ['H6', 'notify the provider'],
    ['H7', 'notify the provider'],
    ['H8', '15 grams'],
    ['H27', 'hold the lithium'],
    ['H35', 'notify the provider'],
    ['H56', 'repeat epinephrine'],
    ['H22', 'defer']
  ];
  for (const [hid, phrase] of hypoExpectations) {
    test(`what-if ${hid} keys "${phrase}"`, () => {
      const q = hypos.find(h => h.id === hid);
      assert.ok(q, `missing ${hid}`);
      assert.ok(correctTexts(q)[0].toLowerCase().includes(phrase), `${hid} correct answer is "${correctTexts(q)[0]}"`);
    });
  }

  test('no answer ever says to give insulin during hypoglycemia', () => {
    for (const q of [...bank, ...hypos]) {
      const text = correctTexts(q).join(' ').toLowerCase();
      assert.ok(!(text.includes('insulin') && text.includes('hypoglycemi') && text.includes('give')),
        `item ${q.id} may give insulin during hypoglycemia`);
    }
  });
});

describe('new triage and case-study content', () => {
  test('new START questions cover immediate, delayed, expectant, and perfusion criteria', () => {
    const triage = [185, 186, 187, 188].map(id => byId(bank, id));
    assert.deepEqual(triage.map(q => q.options[q.answer]), [
      'Red — immediate',
      'Yellow — delayed',
      'Black — expectant',
      'Red — immediate'
    ]);
  });

  test('each case study has three linked questions with consistent scenario details', () => {
    const addedCaseIds = ['sepsis', 'dka', 'postpartum_hemorrhage'];
    for (const caseId of addedCaseIds) {
      const group = cases.filter(item => item.caseId === caseId);
      assert.equal(group.length, 3, `${caseId} should have three linked questions`);
      assert.equal(new Set(group.map(item => item.caseTitle)).size, 1);
      assert.equal(new Set(group.map(item => item.caseText)).size, 1);
      assert.ok(group.every(item => item.options.length >= 4));
      assert.ok(group.every(item =>
        (Array.isArray(item.answers) ? item.answers : [item.answer])
          .every(index => Number.isInteger(index) && index >= 0 && index < item.options.length)
      ));
    }
  });
});

describe('what-if items link to real base questions', () => {
  test('every hypothetical points at an existing base item', () => {
    for (const h of hypos) {
      assert.ok(bank.some(q => q.id === h.baseId), `${h.id} base ${h.baseId} missing`);
    }
  });
  test('what-if ids are unique', () => {
    const ids = hypos.map(h => h.id);
    assert.equal(new Set(ids).size, ids.length);
  });
});

describe('disclaimers are visible to users', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

  test('footer disclaimer is present on the main page', () => {
    assert.match(html, /class="disclaimer"/);
  });

  test('disclaimer says the content is for study only, not medical advice', () => {
    assert.match(html, /not medical advice/i);
    assert.match(html, /study/i);
  });

  test('disclaimer says NCLEX is a trademark of NCSBN and the app is not affiliated', () => {
    assert.match(html, /NCSBN/);
    assert.match(html, /not affiliated/i);
  });

  test('disclaimer tells users to verify doses with current labels and facility policy', () => {
    assert.match(html, /drug label|facility policy/i);
  });
});
