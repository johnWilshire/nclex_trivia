/* What-If (hypothetical) question bank.
   Each item revisits a topic from QUESTION_BANK with a changed client condition, so the
   correct action changes. `baseId` links back to the original question it was derived from. */

const HYPOTHETICAL_BANK = [
  {
    id: 'H16',
    baseId: 16,
    hypothetical: true,
    category: 'Maternal-Newborn',
    testplan: 'Physiological Adaptation',
    question: 'A postpartum client’s fundus is firm and midline, but bright red blood is soaking a pad every 15 minutes. The perineum appears lacerated. What is the nurse’s priority action?',
    options: [
      'Massage the uterine fundus',
      'Apply direct pressure to the bleeding perineum and notify the provider',
      'Insert a urinary catheter for bladder drainage only',
      'Give oxygen at 10 L/min and wait for the provider'
    ],
    answer: 1,
    rationale: 'With a firm, well-contracted uterus, the bleeding source is more likely a laceration than atony. Direct pressure controls the bleeding while the provider is notified for repair. Fundal massage adds little when the fundus is already firm.',
    wiki: 'Postpartum_hemorrhage'
  },
  {
    id: 'H6',
    baseId: 6,
    hypothetical: true,
    category: 'Pharmacology',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'A client taking warfarin has an INR of 6.2 and new bleeding from the gums. What is the nurse’s first action?',
    options: [
      'Continue warfarin and recheck the INR in one week',
      'Notify the provider immediately and anticipate holding warfarin and a reversal agent per order',
      'Give heparin to counteract the warfarin',
      'Increase the warfarin dose to stabilize the INR'
    ],
    answer: 1,
    rationale: 'An INR this high with active bleeding is an emergency. The provider is notified immediately; warfarin is held and a reversal agent such as vitamin K or prothrombin complex concentrate is given per order. Heparin and dose increases would add to bleeding risk.',
    wiki: 'Warfarin'
  },
  {
    id: 'H7',
    baseId: 7,
    hypothetical: true,
    category: 'Pharmacology',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'A client on a heparin infusion has an aPTT 2.8 times the control value and no bleeding. What is the nurse’s priority action?',
    options: [
      'Stop the infusion permanently without informing the provider',
      'Notify the provider and anticipate a protocol-based rate adjustment',
      'Give an extra bolus of heparin to reach the target',
      'Continue the infusion and recheck in 24 hours'
    ],
    answer: 1,
    rationale: 'An aPTT well above the target range raises bleeding risk even without visible bleeding. The provider is notified and the infusion is adjusted, typically held or reduced, according to the heparin protocol. Extra boluses or unmonitored continuation are unsafe.',
    wiki: 'Heparin'
  },
  {
    id: 'H8',
    baseId: 8,
    hypothetical: true,
    category: 'Pharmacology',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'A client who took regular insulin before breakfast has not eaten. The client is diaphoretic and alert, with a blood glucose of 52 mg/dL. What is the nurse’s first action?',
    options: [
      'Administer the next scheduled insulin dose',
      'Give 15 grams of fast-acting carbohydrate and recheck the glucose per protocol',
      'Give a high-protein snack and wait two hours',
      'Notify the family and observe'
    ],
    answer: 1,
    rationale: 'An alert client with hypoglycemia is treated with about 15 grams of fast-acting carbohydrate, and glucose is rechecked per protocol. Insulin is never given during hypoglycemia, and protein acts too slowly to correct it quickly.',
    wiki: 'Hypoglycemia'
  },
  {
    id: 'H13',
    baseId: 13,
    hypothetical: true,
    category: 'Medical-Surgical',
    testplan: 'Physiological Adaptation',
    question: 'A client has been confirmed to have a deep vein thrombosis in the left calf and is on anticoagulation. Which action is appropriate now?',
    options: [
      'Massage the left calf to improve circulation',
      'Elevate the leg and monitor for signs of pulmonary embolism',
      'Apply heat to the calf for comfort',
      'Apply sequential compression devices to the left leg'
    ],
    answer: 1,
    rationale: 'Elevation and monitoring for chest pain, dyspnea, or hypoxia address the main dangers of embolization and pulmonary embolism. Massage can dislodge a clot, and heat increases vasodilation and swelling. Compression on an acutely affected limb is avoided unless the provider orders it.',
    wiki: 'Deep_vein_thrombosis'
  },
  {
    id: 'H17',
    baseId: 17,
    hypothetical: true,
    category: 'Maternal-Newborn',
    testplan: 'Physiological Adaptation',
    question: 'A client with preeclampsia has a generalized tonic-clonic seizure. What is the nurse’s priority action?',
    options: [
      'Restrain the arms to prevent injury',
      'Place the client on her side, protect her from injury, maintain the airway, and call for help',
      'Insert a tongue depressor between the teeth',
      'Give oral fluids once the seizure stops'
    ],
    answer: 1,
    rationale: 'Side-lying protects the airway, padding and protection prevent injury, and the team is called for magnesium sulfate per order and emergency care. Restraint can cause injury, objects in the mouth can break teeth or obstruct the airway, and oral intake is withheld until the client is alert.',
    wiki: 'Eclampsia'
  },
  {
    id: 'H22',
    baseId: 22,
    hypothetical: true,
    category: 'Pediatrics',
    testplan: 'Health Promotion and Maintenance',
    question: 'A 12-month-old child is scheduled for the MMR vaccine. The family reports the child has a severe immunodeficiency. What is the nurse’s best action?',
    options: [
      'Give the MMR as scheduled',
      'Defer the live MMR vaccine and consult the provider about the immunodeficiency',
      'Give DTaP in place of the MMR',
      'Give the MMR subcutaneously in the thigh'
    ],
    answer: 1,
    rationale: 'Live attenuated vaccines such as MMR are contraindicated in severe immunodeficiency because the vaccine virus can cause disease. The provider decides on alternatives and timing. Substituting another vaccine or changing the route does not address the contraindication.',
    wiki: 'Live_vaccine'
  },
  {
    id: 'H26',
    baseId: 26,
    hypothetical: true,
    category: 'Mental Health',
    testplan: 'Reduction of Risk Potential',
    question: 'A client with a history of anxiety reports sudden chest pain, palpitations, and shortness of breath. The client says, “It’s just a panic attack.” What is the nurse’s priority action?',
    options: [
      'Teach breathing techniques and assume a panic attack',
      'Assess for a cardiac cause, obtain an ECG, and notify the provider',
      'Give a sedative and reassess in one hour',
      'Document the client’s self-diagnosis'
    ],
    answer: 1,
    rationale: 'New chest pain can signal a myocardial infarction, and the nurse should not accept a self-diagnosis. Cardiac causes are ruled out with an ECG and provider evaluation before panic is considered. Breathing techniques are appropriate after the cause is ruled out.',
    wiki: 'Chest_pain'
  },
  {
    id: 'H27',
    baseId: 27,
    hypothetical: true,
    category: 'Mental Health',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'A client on lithium has a serum level of 2.0 mEq/L with new coarse tremor and vomiting. What is the nurse’s priority action?',
    options: [
      'Give the next lithium dose as scheduled',
      'Hold the lithium and notify the provider immediately',
      'Increase fluid intake to 1 liter and continue the dose',
      'Document the findings and recheck the level next week'
    ],
    answer: 1,
    rationale: 'A level above the usual toxicity threshold with coarse tremor and vomiting indicates lithium toxicity, which can progress to seizures and arrhythmia. The dose is held and the provider is notified immediately. Scheduled dosing or a delayed recheck risks serious harm.',
    wiki: 'Lithium_(medication)'
  },
  {
    id: 'H56',
    baseId: 56,
    hypothetical: true,
    category: 'Emergency Care',
    testplan: 'Physiological Adaptation',
    question: 'A client with anaphylaxis received an intramuscular dose of epinephrine 5 minutes ago. Blood pressure remains low and wheezing persists. What is the nurse’s next action?',
    options: [
      'Stop epinephrine because the client is no longer in immediate danger',
      'Anticipate a repeat epinephrine dose and IV fluids per protocol, and notify the provider',
      'Give oral diphenhydramine as the only treatment',
      'Wait 30 minutes to see whether the symptoms resolve on their own'
    ],
    answer: 1,
    rationale: 'Persistent anaphylaxis may need repeat epinephrine doses at intervals of about 5 to 15 minutes, along with fluid resuscitation and close monitoring. Antihistamines are adjuncts and do not treat hypotension or airway swelling. Waiting risks airway obstruction and shock.',
    wiki: 'Anaphylaxis'
  },
  {
    id: 'H63',
    baseId: 63,
    hypothetical: true,
    category: 'Oncology',
    testplan: 'Reduction of Risk Potential',
    question: 'A client with an absolute neutrophil count of 300/mm³ develops a temperature of 38.3°C (101°F). What is the nurse’s priority action?',
    options: [
      'Recheck the temperature in four hours',
      'Notify the provider immediately, because febrile neutropenia is an emergency that needs prompt antibiotics',
      'Apply a cooling blanket and wait for the next scheduled vital signs',
      'Give an antipyretic and discharge the client home'
    ],
    answer: 1,
    rationale: 'Fever with severe neutropenia is treated as an emergency. Cultures are drawn and empiric broad-spectrum antibiotics are usually started promptly, often within about an hour, per oncology protocol. Antipyretics can mask fever, and discharge without evaluation is unsafe.',
    wiki: 'Febrile_neutropenia'
  },
  {
    id: 'H127',
    baseId: 127,
    hypothetical: true,
    category: 'Fundamentals',
    testplan: 'Safety and Infection Prevention and Control',
    question: 'A nurse sustains a needlestick from a client who is known to be HIV-positive. The nurse has not started any prophylaxis. What is the most time-sensitive action?',
    options: [
      'Wait until the next business day to start evaluation',
      'Start post-exposure prophylaxis as soon as possible, ideally within 2 hours',
      'Repeat HIV testing in six months only',
      'Document the injury and take no medication'
    ],
    answer: 1,
    rationale: 'HIV post-exposure prophylaxis works best when started as soon as possible, ideally within 2 hours and no later than 72 hours. Waiting, testing only later, or taking no medication risks infection.',
    wiki: 'Needlestick_injury'
  },
  {
    id: 'H35',
    baseId: 35,
    hypothetical: true,
    category: 'Pharmacology',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'A client taking metformin has an estimated GFR of 25 mL/min and a contrast CT scheduled. What should the nurse do?',
    options: [
      'Give metformin as usual',
      'Notify the provider so metformin can be held around the contrast study',
      'Double the metformin dose before the scan',
      'Give the scan without informing the provider'
    ],
    answer: 1,
    rationale: 'Metformin is not recommended with significantly reduced kidney function, and iodinated contrast can further reduce kidney function, raising the risk of lactic acidosis. The provider decides on holding metformin and rechecking renal function. Increasing the dose is unsafe.',
    wiki: 'Metformin'
  },
  {
    id: 'H60',
    baseId: 60,
    hypothetical: true,
    category: 'Fluids & Electrolytes',
    testplan: 'Physiological Adaptation',
    question: 'A client with severe hyponatremia has a sodium level that rose 10 mEq/L in the first 24 hours of treatment. What is the nurse’s priority action?',
    options: [
      'Continue the current rate because the level is improving',
      'Notify the provider, because the correction is faster than the recommended limit',
      'Give a hypotonic fluid to lower sodium further',
      'Stop monitoring sodium levels'
    ],
    answer: 1,
    rationale: 'Sodium is corrected gradually. A commonly cited limit is about 8 mEq/L in 24 hours, because too rapid correction can cause osmotic demyelination. The nurse notifies the provider so the fluid and monitoring plan can be adjusted. Hypotonic fluids would lower sodium further.',
    wiki: 'Hyponatremia'
  }
];
