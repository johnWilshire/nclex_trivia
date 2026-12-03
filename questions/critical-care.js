/* Critical Care questions — source for the built question bank.

   Add or edit items here, then run `npm run build` to regenerate
   dist/questions.js. `status` controls what ships:
     approved  included in the game
     pending   included only in preview builds
     rejected  excluded from every build

   This file is build-only. Do not add it to index.html. */

const TOPIC_QUESTIONS = [
  {
    id: 52,
    status: 'approved',
    priority: true,
    category: 'Critical Care',
    question: 'A client on a mechanical ventilator triggers a high-pressure alarm. Which cause should the nurse assess first?',
    options: [
      'A loose connection in the ventilator circuit',
      'Secretions or a kinked airway',
      'A leak in the cuff',
      'The client breathing above the set rate'
    ],
    answer: 1,
    rationale: 'High-pressure alarms commonly result from increased resistance: secretions, biting the tube, or a kinked airway. Loose connections and cuff leaks cause low-pressure alarms.',
    wiki: 'Mechanical_ventilation'
  },
  {
    id: 53,
    status: 'approved',
    priority: true,
    category: 'Critical Care',
    question: 'An arterial line waveform becomes dampened and the displayed blood pressure drops suddenly. What should the nurse do first?',
    options: [
      'Administer a vasopressor immediately',
      'Check the tubing for kinks or bubbles and flush the line',
      'Increase the IV infusion rate',
      'Remove the arterial line'
    ],
    answer: 1,
    rationale: 'A dampened waveform often reflects a technical problem such as a kink, air bubble, or clot. Assess and troubleshoot the system before treating a false reading.',
    wiki: 'Arterial_line'
  },
  {
    id: 54,
    status: 'approved',
    category: 'Critical Care',
    type: 'sata',
    question: 'Which findings suggest increasing intracranial pressure? Select all that apply.',
    options: [
      'Severe headache',
      'Projectile vomiting',
      'Decreased level of consciousness',
      'Bradycardia with widening pulse pressure',
      'Profuse sweating with low blood pressure'
    ],
    answers: [0, 1, 2, 3],
    rationale: 'Headache, vomiting, and declining consciousness signal rising ICP. Cushing triad — hypertension with bradycardia and irregular respirations — is a late, ominous sign.',
    wiki: 'Intracranial_pressure'
  },
  {
    id: 55,
    status: 'approved',
    category: 'Critical Care',
    question: 'A client in shock has a mean arterial pressure (MAP) of 60 mm Hg. The nurse knows the usual minimum goal is:',
    options: ['50 mm Hg', '65 mm Hg', '80 mm Hg', '95 mm Hg'],
    answer: 1,
    rationale: 'A MAP of at least 65 mm Hg is generally required to perfuse vital organs. Vasopressors and fluids are titrated to achieve this target in shock.',
    wiki: 'Mean_arterial_pressure'
  }
];
