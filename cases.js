/* Case-study bank: three linked questions per client scenario.
   Loaded directly by index.html (after the built question bank). */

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
  },
  {
    caseId: 'sepsis',
    caseTitle: 'Older adult with suspected sepsis',
    caseText: 'Ms. Patel, 72, is admitted with a urinary infection. She is newly confused, temperature 38.8°C (101.8°F), HR 124, BP 88/52, RR 26, and has produced 15 mL of urine in the past hour. Lactate is 3.8 mmol/L.',
    question: 'Which interpretation of these findings is the priority?',
    options: [
      'The client may have sepsis with impaired perfusion and needs immediate escalation',
      'The findings are expected with a urinary infection and can wait until the next round',
      'The low urine output confirms chronic kidney disease',
      'The client is stable because the respiratory rate is below 30/min'
    ],
    answer: 0,
    rationale: 'Acute confusion, hypotension, tachycardia, oliguria, and elevated lactate are concerning for sepsis with impaired perfusion. Escalate promptly and initiate the facility sepsis response; do not wait for routine rounds.',
    wiki: 'Sepsis',
    testplan: 'Physiological Adaptation',
    category: 'Medical-Surgical'
  },
  {
    caseId: 'sepsis',
    caseTitle: 'Older adult with suspected sepsis',
    caseText: 'Ms. Patel, 72, is admitted with a urinary infection. She is newly confused, temperature 38.8°C (101.8°F), HR 124, BP 88/52, RR 26, and has produced 15 mL of urine in the past hour. Lactate is 3.8 mmol/L.',
    question: 'Which actions should the nurse anticipate as part of the immediate response? Select all that apply.',
    type: 'sata',
    options: [
      'Obtain ordered blood cultures promptly, without delaying time-critical antimicrobial treatment',
      'Establish or confirm IV access and administer prescribed fluid resuscitation with reassessment',
      'Monitor blood pressure, mental status, urine output, and lactate as directed',
      'Wait for the culture results before notifying the provider or starting ordered treatment',
      'Restrict all fluids until the client is afebrile'
    ],
    answers: [0, 1, 2],
    rationale: 'Prompt cultures when feasible, timely prescribed antimicrobials, IV fluid resuscitation for hypotension with repeated reassessment, and monitoring of perfusion are central priorities. Treatment should not be delayed for culture results, and fluid decisions must be individualized to the client’s response.',
    wiki: 'Sepsis',
    testplan: 'Physiological Adaptation',
    category: 'Medical-Surgical'
  },
  {
    caseId: 'sepsis',
    caseTitle: 'Older adult with suspected sepsis',
    caseText: 'Ms. Patel, 72, is admitted with a urinary infection. She is newly confused, temperature 38.8°C (101.8°F), HR 124, BP 88/52, RR 26, and has produced 15 mL of urine in the past hour. Lactate is 3.8 mmol/L.',
    question: 'After prescribed initial fluid resuscitation, which finding best suggests improved tissue perfusion?',
    options: [
      'Mean arterial pressure is at the prescribed goal, mentation improves, and urine output increases',
      'Temperature remains elevated for 15 minutes',
      'The client reports thirst but blood pressure and urine output are unchanged',
      'Heart rate remains elevated and the client becomes harder to arouse'
    ],
    answer: 0,
    rationale: 'Improvement is assessed through hemodynamic response and end-organ perfusion, including blood pressure or MAP, mental status, and urine output. Continue reassessment and escalate if perfusion does not improve; no single measure should be interpreted in isolation.',
    wiki: 'Sepsis',
    testplan: 'Physiological Adaptation',
    category: 'Medical-Surgical'
  },
  {
    caseId: 'dka',
    caseTitle: 'Diabetic ketoacidosis',
    caseText: 'Jordan, 20, with type 1 diabetes has had vomiting and missed insulin during an illness. Assessment: dry mucous membranes, HR 118, deep rapid respirations, glucose 486 mg/dL, potassium 5.4 mEq/L, pH 7.19, and serum bicarbonate 12 mEq/L.',
    question: 'Which intervention should the nurse anticipate first while the team initiates the DKA protocol?',
    options: [
      'Begin prescribed isotonic IV fluid replacement and closely reassess',
      'Give an oral carbohydrate drink',
      'Administer IV bicarbonate routinely before fluids or insulin',
      'Restrict fluids until the glucose is below 250 mg/dL'
    ],
    answer: 0,
    rationale: 'DKA causes substantial fluid loss, so prescribed isotonic IV fluid replacement and assessment of circulation are early priorities. Insulin and electrolyte management follow the protocol; bicarbonate is not routine for most DKA cases, and oral intake is unsafe with active vomiting.',
    wiki: 'Diabetic_ketoacidosis',
    testplan: 'Physiological Adaptation',
    category: 'Medical-Surgical'
  },
  {
    caseId: 'dka',
    caseTitle: 'Diabetic ketoacidosis',
    caseText: 'Jordan, 20, with type 1 diabetes has had vomiting and missed insulin during an illness. Assessment: dry mucous membranes, HR 118, deep rapid respirations, glucose 486 mg/dL, potassium 5.4 mEq/L, pH 7.19, and serum bicarbonate 12 mEq/L.',
    question: 'During IV insulin treatment, which laboratory value requires especially close monitoring?',
    options: [
      'Potassium, because insulin can shift it into cells and lower the serum level',
      'Sodium, because insulin always causes severe hypernatremia',
      'Calcium, because insulin immediately removes it from the blood',
      'Hemoglobin, because insulin causes acute blood loss'
    ],
    answer: 0,
    rationale: 'Although the initial serum potassium may be normal or high, total-body potassium is usually depleted in DKA. Insulin moves potassium into cells and can cause a rapid serum decline, so potassium and cardiac status require close monitoring and protocol-based replacement.',
    wiki: 'Diabetic_ketoacidosis',
    testplan: 'Pharmacological and Parenteral Therapies',
    category: 'Pharmacology'
  },
  {
    caseId: 'dka',
    caseTitle: 'Diabetic ketoacidosis',
    caseText: 'Jordan, 20, with type 1 diabetes has had vomiting and missed insulin during an illness. Assessment: dry mucous membranes, HR 118, deep rapid respirations, glucose 486 mg/dL, potassium 5.4 mEq/L, pH 7.19, and serum bicarbonate 12 mEq/L.',
    question: 'The glucose falls to 240 mg/dL, but acidosis and ketones have not resolved. Which action should the nurse anticipate?',
    options: [
      'Add dextrose to the prescribed IV fluids and continue insulin per protocol',
      'Stop insulin immediately because the glucose is below 250 mg/dL',
      'Give a large dose of long-acting insulin and discontinue monitoring',
      'Withhold all fluids until the ketones clear'
    ],
    answer: 0,
    rationale: 'Glucose may improve before ketoacidosis resolves. Dextrose is commonly added to IV fluids at this point so insulin can continue to suppress ketogenesis while avoiding hypoglycemia; follow the current institutional protocol and continue electrolyte monitoring.',
    wiki: 'Diabetic_ketoacidosis',
    testplan: 'Physiological Adaptation',
    category: 'Medical-Surgical'
  },
  {
    caseId: 'postpartum_hemorrhage',
    caseTitle: 'Postpartum hemorrhage',
    caseText: 'Thirty minutes after a vaginal birth, Morgan has heavy vaginal bleeding. The fundus is boggy and above the umbilicus; HR is 122, BP is 94/58, and the client reports feeling faint.',
    question: 'What is the nurse’s immediate priority action?',
    options: [
      'Massage the uterine fundus while calling for assistance and assessing the bleeding',
      'Leave the client alone to obtain routine discharge paperwork',
      'Apply an ice pack and reassess in one hour',
      'Encourage the client to walk to the bathroom'
    ],
    answer: 0,
    rationale: 'A boggy uterus with heavy bleeding suggests uterine atony, a common cause of postpartum hemorrhage. Begin fundal massage, call for help, and rapidly assess while activating the facility hemorrhage response and following orders or protocol.',
    wiki: 'Postpartum_hemorrhage',
    testplan: 'Physiological Adaptation',
    category: 'Maternal-Newborn'
  },
  {
    caseId: 'postpartum_hemorrhage',
    caseTitle: 'Postpartum hemorrhage',
    caseText: 'Thirty minutes after a vaginal birth, Morgan has heavy vaginal bleeding. The fundus is boggy and above the umbilicus; HR is 122, BP is 94/58, and the client reports feeling faint.',
    question: 'Which additional actions should the nurse anticipate during the hemorrhage response? Select all that apply.',
    type: 'sata',
    options: [
      'Quantify blood loss and trend vital signs and level of consciousness',
      'Maintain or obtain large-bore IV access and administer prescribed fluids or medications',
      'Assess uterine tone and bladder status, and reassess the response to interventions',
      'Delay escalation until a complete blood count results',
      'Give an oral fluid and leave the client unattended'
    ],
    answers: [0, 1, 2],
    rationale: 'Postpartum hemorrhage requires coordinated rapid response, quantification of blood loss, hemodynamic monitoring, IV access, prescribed treatment, and repeated assessment of uterine tone and response. Do not delay escalation for laboratory results or leave an unstable client unattended.',
    wiki: 'Postpartum_hemorrhage',
    testplan: 'Physiological Adaptation',
    category: 'Maternal-Newborn'
  },
  {
    caseId: 'postpartum_hemorrhage',
    caseTitle: 'Postpartum hemorrhage',
    caseText: 'Thirty minutes after a vaginal birth, Morgan has heavy vaginal bleeding. The fundus is boggy and above the umbilicus; HR is 122, BP is 94/58, and the client reports feeling faint.',
    question: 'After fundal massage and prescribed uterotonic treatment, the uterus is firm but heavy bleeding continues. What should the nurse do next?',
    options: [
      'Continue the hemorrhage response and promptly notify the obstetric team to evaluate other causes, such as genital-tract trauma',
      'Stop monitoring because a firm uterus rules out ongoing hemorrhage',
      'Delay further assessment until the next scheduled postpartum check',
      'Encourage ambulation to help the uterus contract'
    ],
    answer: 0,
    rationale: 'Persistent bleeding despite a firm uterus suggests causes other than atony, including genital-tract laceration or retained tissue. Continue emergency monitoring and escalation while the obstetric team evaluates and treats the source.',
    wiki: 'Postpartum_hemorrhage',
    testplan: 'Physiological Adaptation',
    category: 'Maternal-Newborn'
  }
];
