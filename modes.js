/* Mode definitions: priority, calculation, and case-study content.
   Priority and calculation modes reuse questions from QUESTION_BANK by id.
   Case-study items are kept here because they share one client scenario per set. */

const PRIORITY_IDS = [11, 15, 16, 25, 42, 52, 53, 56, 101, 102, 119];

const CALC_IDS = [143, 144, 145, 159, 160, 161, 162, 163];

const CASE_BANK = [
  {
    caseId: 'post_op',
    caseTitle: 'Post-op complication',
    caseText: 'Mr. Lee, 66, is post-op day 1 after a colectomy. At 0600: BP 102/64, HR 112, RR 22, temperature 37.9°C (100.2°F). Urine output has been 20 mL/hr for the last 2 hours. He reports abdominal pain rated 6/10 and is unsure what time it is.',
    question: 'Which finding requires immediate notification of the provider?',
    options: [
      'Pain rated 6/10 at the incision',
      'Urine output of 20 mL/hr for 2 hours with HR 112 and BP 102/64',
      'Temperature of 37.9°C (100.2°F)',
      'Pain that is controlled by the current analgesic'
    ],
    answer: 1,
    rationale: 'Falling urine output with tachycardia and a soft blood pressure suggests hypovolemia, bleeding, or early sepsis. This needs prompt notification. The incision pain and the low-grade temperature are expected or minor findings on day 1.',
    wiki: 'Oliguria',
    testplan: 'Physiological Adaptation',
    category: 'Medical-Surgical'
  },
  {
    caseId: 'post_op',
    caseTitle: 'Post-op complication',
    caseText: 'Mr. Lee, 66, is post-op day 1 after a colectomy. At 0600: BP 102/64, HR 112, RR 22, temperature 37.9°C (100.2°F). Urine output has been 20 mL/hr for the last 2 hours. He reports abdominal pain rated 6/10 and is unsure what time it is.',
    question: 'Which actions are appropriate now? Select all that apply.',
    type: 'sata',
    options: [
      'Reassess vital signs and urine output on an hourly basis',
      'Notify the provider using SBAR',
      'Give the next oral opioid without checking blood pressure',
      'Assess the abdomen for distension and bowel sounds',
      'Help the client walk to the bathroom alone'
    ],
    answers: [0, 1, 3],
    rationale: 'Hourly reassessment, prompt SBAR notification, and an abdominal assessment are the right next steps. Giving an opioid without checking blood pressure risks hypotension, and walking unassisted may cause a fall in a client who is already tachycardic and confused.',
    wiki: 'SBAR',
    testplan: 'Physiological Adaptation',
    category: 'Medical-Surgical'
  },
  {
    caseId: 'post_op',
    caseTitle: 'Post-op complication',
    caseText: 'Mr. Lee, 66, is post-op day 1 after a colectomy. At 0600: BP 102/64, HR 112, RR 22, temperature 37.9°C (100.2°F). Urine output has been 20 mL/hr for the last 2 hours. He reports abdominal pain rated 6/10 and is unsure what time it is.',
    question: 'The provider orders a 500 mL normal saline bolus. Which assessment should the nurse complete during and after the bolus?',
    options: [
      'Lung sounds, oxygen saturation, and urine output',
      'Temperature only',
      'The incision only',
      'Nothing until the bolus is finished'
    ],
    answer: 0,
    rationale: 'A fluid bolus can cause fluid overload, so the nurse monitors lung sounds and oxygen saturation, and checks whether urine output improves. Monitoring only one system, or waiting until the bolus ends, misses early signs of harm or response.',
    wiki: 'Intravenous_therapy',
    testplan: 'Physiological Adaptation',
    category: 'Medical-Surgical'
  },
  {
    caseId: 'heart_failure',
    caseTitle: 'Heart failure admission',
    caseText: 'Mrs. Diaz, 74, with heart failure is admitted with shortness of breath. Her weight is 3.2 kg above her dry weight. She has crackles at both lung bases, SpO2 89% on room air, BP 148/88, HR 96, and 2+ pitting edema to the knees.',
    question: 'Which intervention should the nurse prioritize first?',
    options: [
      'Apply oxygen to reach the prescribed saturation and position the client upright',
      'Give IV fluids to correct the blood pressure',
      'Walk the client to the bathroom to promote circulation',
      'Position the client flat to rest the heart'
    ],
    answer: 0,
    rationale: 'Hypoxemia and pulmonary congestion are the immediate problems. Oxygen and upright positioning improve oxygenation and reduce the work of breathing. IV fluids would worsen the overload, and lying flat increases congestion.',
    wiki: 'Heart_failure',
    testplan: 'Physiological Adaptation',
    category: 'Medical-Surgical'
  },
  {
    caseId: 'heart_failure',
    caseTitle: 'Heart failure admission',
    caseText: 'Mrs. Diaz, 74, with heart failure is admitted with shortness of breath. Her weight is 3.2 kg above her dry weight. She has crackles at both lung bases, SpO2 89% on room air, BP 148/88, HR 96, and 2+ pitting edema to the knees.',
    question: 'The provider orders furosemide 40 mg IV. Which assessment best shows the medication is working?',
    options: [
      'Urine output and daily weight',
      'Blood glucose only',
      'Bowel sounds',
      'Temperature'
    ],
    answer: 0,
    rationale: 'Diuretic effect is measured by urine output and a decline in daily weight. Blood glucose, bowel sounds, and temperature do not reflect the drug’s effect on fluid balance.',
    wiki: 'Furosemide',
    testplan: 'Pharmacological and Parenteral Therapies',
    category: 'Pharmacology'
  },
  {
    caseId: 'heart_failure',
    caseTitle: 'Heart failure admission',
    caseText: 'Mrs. Diaz, 74, with heart failure is admitted with shortness of breath. Her weight is 3.2 kg above her dry weight. She has crackles at both lung bases, SpO2 89% on room air, BP 148/88, HR 96, and 2+ pitting edema to the knees.',
    question: 'Which teaching points should the nurse include before discharge? Select all that apply.',
    type: 'sata',
    options: [
      'Weigh daily and report a gain of 2 lb in a day or 5 lb in a week',
      'Limit sodium intake as prescribed',
      'Stop the diuretic on your own when urinating frequently',
      'Report new dizziness or increasing leg swelling',
      'Take extra potassium if you feel weak, without checking your level'
    ],
    answers: [0, 1, 3],
    rationale: 'Daily weights, sodium restriction, and reporting new symptoms are core heart failure teaching. Stopping diuretics on your own and taking extra potassium without a level are unsafe; both must be coordinated with the provider.',
    wiki: 'Heart_failure',
    testplan: 'Health Promotion and Maintenance',
    category: 'Medical-Surgical'
  },
  {
    caseId: 'pediatric_airway',
    caseTitle: 'Child with stridor',
    caseText: 'A 3-year-old boy is brought in with a fever of 39.4°C (103°F), drooling, and stridor at rest. He is sitting upright, leaning forward, with his chin pushed out. He weighs 14 kg. His mother reports a 12-hour history and says he is refusing to swallow.',
    question: 'Which action is the priority?',
    options: [
      'Place a tongue depressor in the mouth to look at the throat',
      'Keep the child calm, let the parent stay close, and notify the provider and airway team immediately',
      'Lay the child flat so the throat can be examined',
      'Offer fluids by mouth until the child refuses'
    ],
    answer: 1,
    rationale: 'Drooling, stridor, and tripod posture suggest a life-threatening airway obstruction, such as epiglottitis. Agitation and examining the throat can cause complete obstruction, so the nurse keeps the child calm and calls for help without examining the throat.',
    wiki: 'Epiglottitis',
    testplan: 'Reduction of Risk Potential',
    category: 'Pediatrics'
  },
  {
    caseId: 'pediatric_airway',
    caseTitle: 'Child with stridor',
    caseText: 'A 3-year-old boy is brought in with a fever of 39.4°C (103°F), drooling, and stridor at rest. He is sitting upright, leaning forward, with his chin pushed out. He weighs 14 kg. His mother reports a 12-hour history and says he is refusing to swallow.',
    question: 'Which equipment should be ready at the bedside?',
    options: [
      'Suction, oxygen, and airway equipment sized for a child',
      'A bed alarm and wrist restraints',
      'A urinary catheter kit only',
      'Adult-size IV catheters only'
    ],
    answer: 0,
    rationale: 'Suction, oxygen, and child-sized airway equipment must be ready for an obstructed airway. Restraints increase agitation, and adult-size equipment or a catheter kit does not address the airway emergency.',
    wiki: 'Epiglottitis',
    testplan: 'Reduction of Risk Potential',
    category: 'Pediatrics'
  },
  {
    caseId: 'pediatric_airway',
    caseTitle: 'Child with stridor',
    caseText: 'A 3-year-old boy is brought in with a fever of 39.4°C (103°F), drooling, and stridor at rest. He is sitting upright, leaning forward, with his chin pushed out. He weighs 14 kg. His mother reports a 12-hour history and says he is refusing to swallow.',
    question: 'The provider orders acetaminophen 15 mg/kg per dose. What is the correct dose for this child?',
    options: ['140 mg', '210 mg', '280 mg', '420 mg'],
    answer: 1,
    rationale: '15 mg/kg × 14 kg = 210 mg. Doses for children are calculated on current weight, and the maximum dose must also be checked against the order.',
    wiki: 'Acetaminophen',
    testplan: 'Pharmacological and Parenteral Therapies',
    category: 'Pharmacology'
  }
];
