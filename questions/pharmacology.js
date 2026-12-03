/* Pharmacology questions — source for the built question bank.

   Add or edit items here, then run `npm run build` to regenerate
   dist/questions.js. `status` controls what ships:
     approved  included in the game
     pending   included only in preview builds
     rejected  excluded from every build

   This file is build-only. Do not add it to index.html. */

const TOPIC_QUESTIONS = [
  {
    id: 6,
    status: 'approved',
    category: 'Pharmacology',
    question: 'Before administering warfarin (Coumadin), the nurse reviews the client’s lab results. Which laboratory test evaluates the effect of this medication?',
    options: ['PT/INR', 'aPTT', 'White blood cell count', 'Serum creatinine'],
    answer: 0,
    rationale: 'Warfarin prolongs the prothrombin time, so PT and INR are used to monitor its effect (target INR is generally 2.0–3.0). The aPTT monitors heparin therapy.',
    wiki: 'Warfarin'
  },
  {
    id: 7,
    status: 'approved',
    category: 'Pharmacology',
    question: 'A client is receiving an IV infusion of heparin. Which laboratory value is used to monitor this therapy?',
    options: ['PT/INR', 'aPTT', 'Hemoglobin A1c', 'Serum potassium'],
    answer: 1,
    rationale: 'Heparin is monitored with the activated partial thromboplastin time (aPTT), typically maintained at 1.5–2.5 times the control value. PT/INR monitors warfarin.',
    wiki: 'Heparin'
  },
  {
    id: 8,
    status: 'approved',
    category: 'Pharmacology',
    question: 'A client with diabetes asks when regular insulin (Humulin R) begins to work. The nurse correctly replies that its onset is approximately:',
    options: ['30 minutes', '2 hours', '4 to 6 hours', '12 hours'],
    answer: 0,
    rationale: 'Regular insulin is short-acting: onset about 30 minutes, peak 2–4 hours, and duration about 5–8 hours. It is typically given 30 minutes before a meal.',
    wiki: 'Insulin'
  },
  {
    id: 9,
    status: 'approved',
    category: 'Pharmacology',
    question: 'A client is prescribed an antibiotic. The nurse emphasizes completing the entire course even after symptoms improve primarily to:',
    options: [
      'Prevent the development of resistant bacteria',
      'Reduce the overall cost of therapy',
      'Avoid all possible side effects',
      'Make the medication taste better'
    ],
    answer: 0,
    rationale: 'Stopping an antibiotic early can allow resistant organisms to survive and multiply. Completing the full course ensures the infection is fully eradicated.',
    wiki: 'Antibiotic'
  },
  {
    id: 10,
    status: 'approved',
    category: 'Pharmacology',
    question: 'Which site is preferred for an intramuscular injection in an adult client?',
    options: ['Dorsogluteal', 'Ventrogluteal', 'Outer thigh in all adults', 'Abdomen'],
    answer: 1,
    rationale: 'The ventrogluteal site is preferred for adults because it has reliable muscle mass and is away from major nerves and vessels. The dorsogluteal site is no longer recommended due to sciatic nerve risk.',
    wiki: 'Intramuscular_injection'
  },
  {
    id: 32,
    status: 'approved',
    category: 'Pharmacology',
    question: 'A client taking digoxin reports nausea and seeing yellow-green halos around objects. The nurse recognizes these as possible signs of:',
    options: ['Digoxin toxicity', 'A therapeutic effect', 'An allergic reaction', 'Hypoglycemia'],
    answer: 0,
    rationale: 'Anorexia, nausea, visual disturbances (yellow-green halos), and bradycardia are classic signs of digoxin toxicity, especially when potassium levels are low.',
    wiki: 'Digoxin'
  },
  {
    id: 33,
    status: 'approved',
    category: 'Pharmacology',
    type: 'sata',
    question: 'Before giving an opioid analgesic, which assessments should the nurse complete? Select all that apply.',
    options: [
      'Respiratory rate and depth',
      'Pain intensity rating',
      'Blood pressure',
      'Level of consciousness',
      'Serum potassium level'
    ],
    answers: [0, 1, 2, 3],
    rationale: 'Opioids can cause respiratory depression, hypotension, and sedation, so respiratory status, pain score, blood pressure, and level of consciousness are key baseline assessments. Potassium is not directly relevant.',
    wiki: 'Opioid'
  },
  {
    id: 34,
    status: 'approved',
    category: 'Pharmacology',
    question: 'Two prescribed IV medications are incompatible. Which action by the nurse is correct?',
    options: [
      'Mix them in the same syringe to save time',
      'Administer them separately with a flush between doses',
      'Give both at the same time in the same line',
      'Omit the second medication'
    ],
    answer: 1,
    rationale: 'Incompatible medications must be given separately, with the line flushed between doses or a separate site used, to prevent precipitation or inactivation.',
    wiki: 'Drug_interaction'
  },
  {
    id: 35,
    status: 'approved',
    category: 'Pharmacology',
    question: 'A client with type 2 diabetes is prescribed metformin. The nurse explains that metformin works primarily by:',
    options: [
      'Stimulating the pancreas to release more insulin',
      'Reducing hepatic glucose production and improving insulin sensitivity',
      'Replacing the body’s insulin',
      'Blocking absorption of all carbohydrates'
    ],
    answer: 1,
    rationale: 'Metformin is a biguanide that decreases hepatic gluconeogenesis and improves peripheral insulin sensitivity. It does not stimulate insulin secretion, so hypoglycemia is less likely.',
    wiki: 'Metformin'
  },
  {
    id: 36,
    status: 'approved',
    category: 'Pharmacology',
    question: 'Long-term use of which medication requires monitoring for ototoxicity?',
    options: ['Gentamicin', 'Ibuprofen', 'Acetaminophen', 'Amoxicillin'],
    answer: 0,
    rationale: 'Aminoglycosides such as gentamicin can damage the inner ear and kidneys. Hearing, balance, and renal function should be monitored during therapy.',
    wiki: 'Gentamicin'
  },
  {
    id: 142,
    status: 'approved',
    category: 'Pharmacology',
    question: 'Which medication group is classified as high-alert and typically requires an independent double check before administration?',
    options: [
      'Insulin, heparin, and opioid analgesics',
      'Multivitamins',
      'Stool softeners',
      'Oral antihistamines'
    ],
    answer: 0,
    rationale: 'High-alert medications carry a heightened risk of causing significant harm when used incorrectly — insulin, anticoagulants, opioids, and concentrated electrolytes are classic examples and warrant independent verification.',
    wiki: 'Institute_for_Safe_Medication_Practices',
    testplan: 'Pharmacological and Parenteral Therapies'
  },
  {
    id: 143,
    status: 'approved',
    calc: true,
    category: 'Pharmacology',
    question: 'The provider orders cefazolin 1 g IM. The vial label reads 500 mg per 2 mL. How many milliliters should the nurse administer?',
    options: ['2 mL', '4 mL', '5 mL', '8 mL'],
    answer: 1,
    rationale: '1 g = 1000 mg. With 500 mg in 2 mL, the client needs 1000 ÷ 500 = 2 doses of 2 mL, which is 4 mL. Always verify that the concentration on the label matches the calculation.',
    wiki: 'Cefazolin',
    testplan: 'Pharmacological and Parenteral Therapies'
  },
  {
    id: 144,
    status: 'approved',
    calc: true,
    category: 'Pharmacology',
    question: 'A child weighing 44 lb is prescribed an antibiotic dosed at 10 mg/kg per dose. Which dose is correct?',
    options: ['100 mg', '200 mg', '440 mg', '880 mg'],
    answer: 1,
    rationale: 'Convert pounds to kilograms: 44 ÷ 2.2 = 20 kg. Then 20 kg × 10 mg/kg = 200 mg. Doses are always calculated on the metric weight.',
    wiki: 'Mass',
    testplan: 'Pharmacological and Parenteral Therapies'
  },
  {
    id: 145,
    status: 'approved',
    calc: true,
    category: 'Pharmacology',
    question: 'An infusion of 1000 mL is ordered to run over 8 hours with a drop factor of 20 gtt/mL. What rate should the nurse set, rounded to the nearest whole number?',
    options: ['21 gtt/min', '42 gtt/min', '60 gtt/min', '83 gtt/min'],
    answer: 1,
    rationale: '1000 mL ÷ 8 hr = 125 mL/hr. Then 125 mL/hr × 20 gtt/mL ÷ 60 min/hr ≈ 41.7, which rounds to 42 gtt/min.',
    wiki: 'Intravenous_therapy',
    testplan: 'Pharmacological and Parenteral Therapies'
  },
  {
    id: 159,
    status: 'approved',
    calc: true,
    category: 'Pharmacology',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'The provider orders digoxin 0.25 mg PO. The tablets on hand are 125 mcg each. How many tablets should the nurse give?',
    options: ['1 tablet', '2 tablets', '3 tablets', '4 tablets'],
    answer: 1,
    rationale: '0.25 mg = 250 mcg. 250 mcg ÷ 125 mcg per tablet = 2 tablets. Convert units before calculating.',
    wiki: 'Digoxin'
  },
  {
    id: 160,
    status: 'approved',
    calc: true,
    category: 'Pharmacology',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'The provider orders amoxicillin 500 mg PO. The label reads 250 mg per 5 mL. How many mL should the nurse give?',
    options: ['5 mL', '10 mL', '15 mL', '20 mL'],
    answer: 1,
    rationale: '500 mg ÷ 250 mg = 2 doses of the stock amount. 2 × 5 mL = 10 mL.',
    wiki: 'Amoxicillin'
  },
  {
    id: 161,
    status: 'approved',
    calc: true,
    category: 'Pharmacology',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'A heparin infusion contains 25,000 units in 500 mL. The provider orders 1,200 units per hour. What is the pump rate in mL/hr?',
    options: ['12 mL/hr', '24 mL/hr', '30 mL/hr', '48 mL/hr'],
    answer: 1,
    rationale: 'The concentration is 25,000 units ÷ 500 mL = 50 units/mL. 1,200 units/hr ÷ 50 units/mL = 24 mL/hr.',
    wiki: 'Heparin'
  },
  {
    id: 162,
    status: 'approved',
    calc: true,
    category: 'Pharmacology',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'A 250 mL IV bag is to infuse over 90 minutes using tubing with a drop factor of 15 gtt/mL. What is the drip rate in gtt/min, rounded to the nearest whole number?',
    options: ['28 gtt/min', '42 gtt/min', '56 gtt/min', '67 gtt/min'],
    answer: 1,
    rationale: '250 mL ÷ 90 min = 2.78 mL/min. 2.78 mL/min × 15 gtt/mL = 41.7, which rounds to 42 gtt/min.',
    wiki: 'Intravenous_therapy'
  },
  {
    id: 163,
    status: 'approved',
    calc: true,
    category: 'Pharmacology',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'A child weighing 22 kg is ordered a medication at 15 mg/kg per dose. The available concentration is 100 mg/mL. How many mL should the nurse give?',
    options: ['1.5 mL', '2.2 mL', '3.3 mL', '4.4 mL'],
    answer: 2,
    rationale: '22 kg × 15 mg/kg = 330 mg. 330 mg ÷ 100 mg/mL = 3.3 mL.',
    wiki: 'Dose_(biochemistry)'
  },
  {
    id: 178,
    status: 'approved',
    category: 'Pharmacology',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'A client taking simvastatin says they regularly drink grapefruit juice. Which response by the nurse is best?',
    options: [
      'Explain that grapefruit can increase simvastatin exposure; ask the client to avoid it and discuss the interaction with the prescriber or pharmacist',
      'Recommend taking an extra simvastatin dose on days grapefruit is consumed',
      'Explain that grapefruit lowers simvastatin exposure, so the client should take the medication with juice',
      'Tell the client to stop simvastatin permanently without consulting the prescriber'
    ],
    answer: 0,
    rationale: 'Grapefruit can inhibit intestinal CYP3A4 and increase exposure to simvastatin, raising the risk of muscle toxicity. The effect varies with the amount and product, so the client should avoid grapefruit unless the prescriber or pharmacist confirms a safe plan; do not change the prescription independently.',
    wiki: 'Simvastatin'
  },
  {
    id: 179,
    status: 'approved',
    category: 'Pharmacology',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'A client who recently took sildenafil reports chest pain and asks for prescribed sublingual nitroglycerin. What is the nurse’s priority response?',
    options: [
      'Give nitroglycerin because the medications treat different conditions',
      'Withhold nitroglycerin and urgently notify the provider because the combination can cause profound hypotension',
      'Give half the nitroglycerin dose and recheck blood pressure in an hour',
      'Ask the client to take another sildenafil dose first'
    ],
    answer: 1,
    rationale: 'Sildenafil and other PDE-5 inhibitors can markedly amplify the blood-pressure-lowering effect of nitrates. The combination is contraindicated; withhold the nitrate, promptly alert the provider, and follow emergency chest-pain protocol. The client should not self-adjust either medication.',
    wiki: 'Sildenafil'
  },
  {
    id: 180,
    status: 'approved',
    category: 'Pharmacology',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'A client prescribed metronidazole asks whether it is safe to drink alcohol during the course. Which response best reflects product-label guidance?',
    options: [
      'Avoid alcoholic beverages and products containing alcohol during treatment and for at least 3 days after the last dose',
      'Alcohol is safe as long as it is consumed with food',
      'Avoid alcohol only on the day the first dose is taken',
      'Drink alcohol with each dose to reduce nausea'
    ],
    answer: 0,
    rationale: 'Metronidazole product labeling advises avoiding alcohol and propylene-glycol-containing products during treatment and for at least 3 days afterward because a reaction may occur. Evidence for the classic disulfiram-like mechanism is debated, so teaching should follow current product labeling and local guidance.',
    wiki: 'Metronidazole'
  },
  {
    id: 181,
    status: 'approved',
    category: 'Pharmacology',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'A client stable on lithium begins taking over-the-counter ibuprofen for several days and develops a worsening hand tremor and nausea. What should the nurse do?',
    options: [
      'Recognize a possible interaction that can raise lithium levels, hold further doses pending direction, and promptly notify the prescriber',
      'Reassure the client that ibuprofen lowers lithium levels and continue both medications',
      'Recommend doubling the lithium dose until the pain resolves',
      'Tell the client to restrict fluids and wait for the next routine appointment'
    ],
    answer: 0,
    rationale: 'NSAIDs such as ibuprofen can reduce renal lithium clearance and increase serum lithium concentrations; tremor and nausea may signal toxicity. Promptly contact the prescriber for assessment and instructions, including whether to hold lithium and check a level. The client should not adjust doses or fluid intake independently.',
    wiki: 'Lithium_(medication)'
  },
  {
    id: 182,
    status: 'approved',
    category: 'Pharmacology',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'A client taking digoxin and furosemide has a potassium level of 3.0 mEq/L and reports nausea. Which concern should the nurse prioritize?',
    options: [
      'Furosemide-associated potassium loss can increase susceptibility to digoxin toxicity; promptly notify the prescriber and anticipate further assessment',
      'Low potassium prevents digoxin from having any effect, so the client needs an extra dose',
      'The combination routinely causes high potassium, so no follow-up is needed',
      'Nausea confirms the digoxin is working as intended'
    ],
    answer: 0,
    rationale: 'Furosemide can cause potassium loss, and hypokalemia increases myocardial sensitivity to digoxin and the risk of toxicity. Nausea may be a toxicity symptom. Notify the prescriber promptly and anticipate review of the digoxin dose, potassium replacement, ECG, and relevant levels; do not give an extra dose.',
    wiki: 'Digoxin'
  },
  {
    id: 183,
    status: 'approved',
    category: 'Pharmacology',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'A client taking lisinopril is prescribed spironolactone. Which laboratory value is especially important to monitor?',
    options: [
      'Serum potassium, because both medications can increase the risk of hyperkalemia',
      'Serum calcium, because both medications consistently cause hypocalcemia',
      'Amylase, because the combination causes pancreatitis in most clients',
      'Platelet count, because both medications suppress bone marrow'
    ],
    answer: 0,
    rationale: 'Lisinopril can increase potassium, and spironolactone is potassium-sparing. Together they increase hyperkalemia risk, particularly with impaired renal function, so potassium and kidney function should be monitored as ordered. The client should not start potassium supplements or salt substitutes without checking with the care team.',
    wiki: 'Spironolactone'
  },
  {
    id: 184,
    status: 'approved',
    category: 'Pharmacology',
    testplan: 'Pharmacological and Parenteral Therapies',
    question: 'A client takes levothyroxine each morning and has just been prescribed an oral iron supplement. Which instruction should the nurse give?',
    options: [
      'Take the iron and levothyroxine together to improve absorption',
      'Separate the iron and levothyroxine by at least 4 hours',
      'Stop levothyroxine on days when iron is taken',
      'Crush both medications and mix them into the same drink'
    ],
    answer: 1,
    rationale: 'Iron can bind levothyroxine in the gastrointestinal tract and reduce its absorption. Separate the doses by at least 4 hours, follow the product instructions for levothyroxine administration, and ask the prescriber whether thyroid-function monitoring is needed after the medication change.',
    wiki: 'Levothyroxine'
  }
];
