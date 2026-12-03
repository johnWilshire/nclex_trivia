/* NCLEX-RN test-plan coverage metadata.

   Build-only source: scripts/build-bank.js copies this into dist/questions.js.
   TESTPLAN_MAP maps older item ids that do not carry an inline `testplan` field. */

/* ---------- Test plan coverage metadata ---------- */

/* NCLEX-RN 2026 test plan (effective April 2026), "Distribution of Content" table.
   Source: NCSBN 2026 NCLEX-RN Test Plan, docs/2026_RN_Test Plan_English-F.pdf.
   Eight subcategories across two Client Needs groups. Ranges are the official min/max. */
const TESTPLAN_TARGETS = [
  { id: 'MOC', name: 'Management of Care', min: 15, max: 21 },
  { id: 'SIC', name: 'Safety and Infection Prevention and Control', min: 10, max: 16 },
  { id: 'HPM', name: 'Health Promotion and Maintenance', min: 6, max: 12 },
  { id: 'PSI', name: 'Psychosocial Integrity', min: 6, max: 12 },
  { id: 'BCC', name: 'Basic Care and Comfort', min: 6, max: 12 },
  { id: 'PPT', name: 'Pharmacological and Parenteral Therapies', min: 13, max: 19 },
  { id: 'RRP', name: 'Reduction of Risk Potential', min: 9, max: 15 },
  { id: 'PA', name: 'Physiological Adaptation', min: 11, max: 17 }
];

/* Category mapping for the original bank. Newer questions carry `testplan` inline. */
const TESTPLAN_MAP = {};
[
  ['Management of Care', [31, 57, 66]],
  ['Safety and Infection Prevention and Control', [2, 4, 29, 30, 44, 46, 47, 58, 68]],
  ['Health Promotion and Maintenance', [3, 22, 23]],
  ['Psychosocial Integrity', [25, 26, 43, 49, 50, 51]],
  ['Pharmacological and Parenteral Therapies', [6, 7, 8, 9, 10, 27, 28, 32, 33, 34, 35, 36, 62, 64]],
  ['Reduction of Risk Potential', [1, 5, 11, 13, 15, 18, 37, 41, 52, 53, 67]],
  ['Physiological Adaptation', [12, 14, 16, 17, 19, 20, 21, 24, 38, 39, 40, 42, 45, 54, 55, 56, 59, 60, 61, 63, 65]]
].forEach(([name, ids]) => ids.forEach(id => { TESTPLAN_MAP[id] = name; }));

const TESTPLAN_WIKI = {
  'Management of Care': 'Patient_safety',
  'Safety and Infection Prevention and Control': 'Infection_prevention_and_control',
  'Health Promotion and Maintenance': 'Preventive_medicine',
  'Psychosocial Integrity': 'Mental_health',
  'Pharmacological and Parenteral Therapies': 'Pharmacology',
  'Reduction of Risk Potential': 'Nursing_assessment',
  'Physiological Adaptation': 'Pathology',
  'Basic Care and Comfort': 'Comfort'
};
