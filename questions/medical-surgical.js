/* Medical-Surgical questions — source for the built question bank.

   Add or edit items here, then run `npm run build` to regenerate
   dist/questions.js. `status` controls what ships:
     approved  included in the game
     pending   included only in preview builds
     rejected  excluded from every build

   This file is build-only. Do not add it to index.html. */

const TOPIC_QUESTIONS = [
  {
    id: 11,
    status: 'approved',
    priority: true,
    category: 'Medical-Surgical',
    question: 'A client is 4 hours post-op following a cholecystectomy. Which assessment finding requires immediate intervention?',
    options: [
      'Incisional pain rated 3 out of 10',
      'Temperature of 37.1°C (98.8°F)',
      'Heart rate of 128/min with decreasing blood pressure',
      'Small amount of serous drainage on the dressing'
    ],
    answer: 2,
    rationale: 'Tachycardia accompanied by a dropping blood pressure suggests hemorrhage or shock and must be reported immediately. Mild pain, low-grade temperature, and serous drainage are expected post-op findings.',
    wiki: 'Cholecystectomy'
  },
  {
    id: 12,
    status: 'approved',
    category: 'Medical-Surgical',
    question: 'A client with heart failure is being discharged. Which statement indicates an understanding of the teaching?',
    options: [
      '“I will drink plenty of fluids throughout the day.”',
      '“I will weigh myself daily and report a gain of 2 lb in a day or 5 lb in a week.”',
      '“I will take my diuretic only when I feel short of breath.”',
      '“I will increase my sodium intake to keep my heart strong.”'
    ],
    answer: 1,
    rationale: 'Daily weights are the most reliable indicator of fluid status. A sudden weight gain signals fluid retention and should be reported promptly. Fluid and sodium are usually restricted, and diuretics are taken as prescribed.',
    wiki: 'Heart_failure'
  },
  {
    id: 13,
    status: 'approved',
    category: 'Medical-Surgical',
    question: 'A client is at risk for deep vein thrombosis. Which preventive measure should the nurse implement?',
    options: [
      'Maintain strict bed rest',
      'Apply sequential compression devices and encourage ambulation',
      'Massage the calves every hour',
      'Administer aspirin without a provider order'
    ],
    answer: 1,
    rationale: 'Sequential compression devices and early ambulation promote venous return and prevent stasis. Calf massage is contraindicated because it could dislodge an existing clot.',
    wiki: 'Deep_vein_thrombosis'
  },
  {
    id: 14,
    status: 'approved',
    category: 'Medical-Surgical',
    question: 'A client with COPD is receiving oxygen therapy. Which action demonstrates safe administration?',
    options: [
      'Give high-flow oxygen to correct hypoxia as quickly as possible',
      'Titrate oxygen to the prescribed saturation, usually 88–92%',
      'Withhold oxygen because COPD clients become addicted to it',
      'Increase the flow rate only while the client is sleeping'
    ],
    answer: 1,
    rationale: 'Many clients with COPD rely on a hypoxic respiratory drive; excessive oxygen can suppress breathing. Oxygen should be titrated carefully to the targeted saturation, commonly 88–92%.',
    wiki: 'Chronic_obstructive_pulmonary_disease'
  },
  {
    id: 15,
    status: 'approved',
    priority: true,
    category: 'Medical-Surgical',
    question: 'A client has a chest tube connected to a drainage system. Which finding requires immediate notification of the provider?',
    options: [
      'A small amount of serous drainage',
      'Tidaling in the water-seal chamber',
      'Sudden respiratory distress with absent breath sounds',
      'The drainage chamber being below chest level'
    ],
    answer: 2,
    rationale: 'Sudden respiratory distress with absent or diminished breath sounds suggests a pneumothorax or a blocked/malfunctioning chest tube and is an emergency. Tidaling and small serous drainage are expected findings.',
    wiki: 'Chest_tube'
  },
  {
    id: 37,
    status: 'approved',
    category: 'Medical-Surgical',
    question: 'Twenty minutes into a blood transfusion, a client develops chills, fever, and flank pain. What is the nurse’s first action?',
    options: [
      'Slow the infusion rate and continue monitoring',
      'Stop the transfusion and keep the IV line open with normal saline',
      'Give an antipyretic and continue the transfusion',
      'Complete the transfusion, then notify the provider'
    ],
    answer: 1,
    rationale: 'An acute transfusion reaction is suspected. Stop the transfusion immediately, maintain IV access with normal saline, and notify the provider and blood bank. Never continue the transfusion.',
    wiki: 'Blood_transfusion'
  },
  {
    id: 38,
    status: 'approved',
    category: 'Medical-Surgical',
    question: 'A client has a clean, moist stage 2 pressure injury. Which dressing is most appropriate?',
    options: [
      'Dry gauze changed every 4 hours',
      'A moisture-retentive dressing such as a hydrocolloid or foam',
      'Tightly packed wet-to-dry gauze',
      'No dressing, to allow the wound to air dry'
    ],
    answer: 1,
    rationale: 'Clean, moist wounds heal best with moisture-retentive dressings. Dry gauze and wet-to-dry dressings can damage granulation tissue and dry the wound bed.',
    wiki: 'Pressure_ulcer'
  },
  {
    id: 39,
    status: 'approved',
    category: 'Medical-Surgical',
    type: 'sata',
    question: 'Which findings are consistent with acute kidney injury? Select all that apply.',
    options: [
      'Decreased urine output',
      'Elevated serum creatinine',
      'Peripheral edema',
      'Confusion from uremia',
      'Low serum potassium'
    ],
    answers: [0, 1, 2, 3],
    rationale: 'Acute kidney injury causes oliguria, rising creatinine and BUN, fluid retention, and uremic symptoms such as confusion. Potassium typically rises, not falls.',
    wiki: 'Acute_kidney_injury'
  },
  {
    id: 40,
    status: 'approved',
    category: 'Medical-Surgical',
    question: 'A client with acute pancreatitis has severe abdominal pain. Which position is most likely to provide relief?',
    options: [
      'Flat on the back with legs extended',
      'Sitting upright and leaning forward',
      'Left side-lying with the knees bent tightly to the chest',
      'Prone with a pillow under the abdomen'
    ],
    answer: 1,
    rationale: 'Sitting upright and leaning forward reduces tension on the pancreatic capsule and often lessens pain. Lying flat usually makes the pain worse.',
    wiki: 'Pancreatitis'
  },
  {
    id: 41,
    status: 'approved',
    category: 'Medical-Surgical',
    question: 'A client has a new nasogastric tube ordered for gastric decompression. Which action is correct?',
    options: [
      'Clamp the tube continuously to prevent drainage',
      'Verify placement and connect to low intermittent suction',
      'Instill 100 mL of water every hour without checking the order',
      'Keep the client flat to prevent tube movement'
    ],
    answer: 1,
    rationale: 'Tube placement must be verified, and decompression uses low intermittent suction. The head of the bed is usually elevated to reduce aspiration risk.',
    wiki: 'Nasogastric_tube'
  }
];
