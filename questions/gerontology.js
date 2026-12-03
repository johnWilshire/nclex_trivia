/* Gerontology questions — source for the built question bank.

   Add or edit items here, then run `npm run build` to regenerate
   dist/questions.js. `status` controls what ships:
     approved  included in the game
     pending   included only in preview builds
     rejected  excluded from every build

   This file is build-only. Do not add it to index.html. */

const TOPIC_QUESTIONS = [
  {
    id: 66,
    status: 'approved',
    category: 'Gerontology',
    question: 'An older adult is prescribed several new medications. Which intervention best reduces the risk of adverse drug events?',
    options: [
      'Give all medications at bedtime',
      'Perform medication reconciliation and review for interactions',
      'Stop all medications until the next visit',
      'Double a dose if one is missed'
    ],
    answer: 1,
    rationale: 'Medication reconciliation, review by a pharmacist or provider, and simplifying the regimen reduce polypharmacy-related adverse events in older adults.',
    wiki: 'Polypharmacy'
  },
  {
    id: 67,
    status: 'approved',
    category: 'Gerontology',
    question: 'Which feature is most characteristic of delirium rather than dementia?',
    options: [
      'Gradual memory decline over years',
      'Sudden onset with fluctuating level of consciousness',
      'Stable, slowly progressive cognitive impairment',
      'No change in attention'
    ],
    answer: 1,
    rationale: 'Delirium has an abrupt onset, fluctuating course, and disturbed attention and consciousness. Dementia is typically gradual, progressive, and stable from day to day.',
    wiki: 'Delirium'
  },
  {
    id: 68,
    status: 'approved',
    category: 'Gerontology',
    type: 'sata',
    question: 'Which interventions help prevent falls in an older adult? Select all that apply.',
    options: [
      'Ensure adequate lighting',
      'Remove loose rugs and clutter',
      'Review medications that cause dizziness',
      'Encourage use of assistive devices',
      'Keep the bed at its highest position when unattended'
    ],
    answers: [0, 1, 2, 3],
    rationale: 'Good lighting, a clear environment, medication review, and assistive devices reduce fall risk. The bed should be in its lowest, safest position when the client is unattended.',
    wiki: 'Gerontology',
    testplan: 'Safety and Infection Prevention and Control'
  },
  {
    id: 177,
    status: 'approved',
    category: 'Gerontology',
    testplan: 'Safety and Infection Prevention and Control',
    type: 'sata',
    question: 'Which factors increase an older adult’s risk for falls? Select all that apply.',
    options: [
      'Orthostatic hypotension',
      'Taking several medications that cause dizziness or sedation',
      'Using a properly fitted walker',
      'Poor lighting and loose rugs in the home',
      'Routine vision screening'
    ],
    answers: [0, 1, 3],
    rationale: 'Orthostatic hypotension, medications that cause dizziness or sedation, and home hazards such as poor lighting and loose rugs all increase fall risk. A properly fitted assistive device and regular vision screening are protective.',
    wiki: 'Fall_prevention'
  }
];
