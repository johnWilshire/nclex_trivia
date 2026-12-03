/* Fluids & Electrolytes questions — source for the built question bank.

   Add or edit items here, then run `npm run build` to regenerate
   dist/questions.js. `status` controls what ships:
     approved  included in the game
     pending   included only in preview builds
     rejected  excluded from every build

   This file is build-only. Do not add it to index.html. */

const TOPIC_QUESTIONS = [
  {
    id: 59,
    status: 'approved',
    category: 'Fluids & Electrolytes',
    question: 'A client’s serum potassium is 6.8 mEq/L. Which ECG change is most likely?',
    options: ['Peaked T waves', 'Prominent U waves', 'Flattened T waves', 'No ECG changes'],
    answer: 0,
    rationale: 'Hyperkalemia causes tall, peaked T waves, widening QRS, and can lead to life-threatening arrhythmias. U waves and flattened T waves are more typical of hypokalemia.',
    wiki: 'Hyperkalemia'
  },
  {
    id: 60,
    status: 'approved',
    category: 'Fluids & Electrolytes',
    question: 'A client with severe hyponatremia is at greatest risk for:',
    options: [
      'Cerebral edema and seizures',
      'Hyperglycemia',
      'Respiratory alkalosis',
      'Constipation'
    ],
    answer: 0,
    rationale: 'Low sodium causes water to shift into brain cells, producing cerebral edema, confusion, seizures, and possibly coma. Correction must be gradual to avoid osmotic demyelination.',
    wiki: 'Hyponatremia'
  },
  {
    id: 61,
    status: 'approved',
    category: 'Fluids & Electrolytes',
    type: 'sata',
    question: 'Which clients are at increased risk for hypokalemia? Select all that apply.',
    options: [
      'Clients taking loop diuretics',
      'Clients with prolonged vomiting',
      'Clients with chronic diarrhea',
      'Clients taking potassium-sparing diuretics',
      'Clients with excessive sweating'
    ],
    answers: [0, 1, 2, 4],
    rationale: 'Loop diuretics, vomiting, diarrhea, and heavy sweating all cause potassium loss. Potassium-sparing diuretics retain potassium and can cause hyperkalemia.',
    wiki: 'Hypokalemia'
  },
  {
    id: 62,
    status: 'approved',
    category: 'Fluids & Electrolytes',
    question: 'A client with severe dehydration needs volume expansion. Which IV solution is isotonic?',
    options: [
      '0.9% sodium chloride (normal saline)',
      '0.45% sodium chloride',
      '3% sodium chloride',
      'Dextrose 5% in water after the dextrose is metabolized'
    ],
    answer: 0,
    rationale: '0.9% sodium chloride is isotonic and is used for volume expansion. 0.45% sodium chloride is hypotonic, 3% sodium chloride is hypertonic, and D5W behaves as a hypotonic solution once the dextrose is metabolized.',
    wiki: 'Intravenous_therapy'
  },
  {
    id: 170,
    status: 'approved',
    category: 'Fluids & Electrolytes',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'A client with hypokalemia is to receive an intravenous potassium chloride infusion. Which action is most important?',
    options: [
      'Give the potassium as an IV push for a faster effect',
      'Dilute the potassium as ordered, infuse at the prescribed rate, and monitor the IV site',
      'Give the potassium with an empty stomach at bedtime',
      'Add the potassium to a 50 mL bolus of plain water'
    ],
    answer: 1,
    rationale: 'Concentrated IV potassium can cause severe injury or cardiac arrest if given as a push. It must be diluted, infused at the ordered rate, and the site monitored for irritation or phlebitis. Oral potassium is taken with food to reduce GI upset.',
    wiki: 'Hypokalemia'
  },
  {
    id: 171,
    status: 'approved',
    category: 'Fluids & Electrolytes',
    testplan: 'Physiological Adaptation',
    question: 'Which finding is a manifestation of hypocalcemia?',
    options: [
      'Muscle tetany and a positive Chvostek sign',
      'Bradycardia and flaccid paralysis',
      'Polyuria and excessive thirst',
      'A bounding pulse and flushing'
    ],
    answer: 0,
    rationale: 'Low calcium increases neuromuscular irritability, causing tetany and a positive Chvostek sign. Polyuria and thirst are features of hypercalcemia, and bradycardia with flaccid paralysis is not a typical hypocalcemia pattern.',
    wiki: 'Hypocalcemia'
  },
  {
    id: 172,
    status: 'approved',
    category: 'Fluids & Electrolytes',
    testplan: 'Reduction of Risk Potential',
    type: 'sata',
    question: 'Which clients are at increased risk for fluid volume excess? Select all that apply.',
    options: [
      'A client with heart failure receiving IV fluids',
      'A client with chronic kidney disease who is making very little urine',
      'A client recovering from a diarrheal illness',
      'A client with nephrotic syndrome and peripheral edema',
      'A healthy adult drinking water after exercise'
    ],
    answers: [0, 1, 3],
    rationale: 'Heart failure with IV fluids, oliguric kidney failure, and nephrotic syndrome all cause fluid retention. Recovery from diarrhea risks volume depletion, and a healthy adult regulates water balance.',
    wiki: 'Fluid_overload'
  }
];
