/* Oncology questions — source for the built question bank.

   Add or edit items here, then run `npm run build` to regenerate
   dist/questions.js. `status` controls what ships:
     approved  included in the game
     pending   included only in preview builds
     rejected  excluded from every build

   This file is build-only. Do not add it to index.html. */

const TOPIC_QUESTIONS = [
  {
    id: 63,
    status: 'approved',
    category: 'Oncology',
    question: 'A client undergoing chemotherapy has an absolute neutrophil count of 300/mm³. The nurse recognizes:',
    options: [
      'Severe neutropenia with high infection risk',
      'A normal immune status',
      'Polycythemia',
      'Thrombocytosis'
    ],
    answer: 0,
    rationale: 'An ANC below 500/mm³ indicates severe neutropenia and a markedly increased risk of infection. Protective measures and prompt evaluation of fever are essential.',
    wiki: 'Neutropenia'
  },
  {
    id: 64,
    status: 'approved',
    category: 'Oncology',
    question: 'During IV chemotherapy, the client reports pain and redness at the insertion site. What should the nurse do first?',
    options: [
      'Increase the infusion rate to finish quickly',
      'Stop the infusion and follow the extravasation protocol',
      'Apply a warm pack and continue',
      'Remove the IV and apply pressure only'
    ],
    answer: 1,
    rationale: 'Pain and redness during vesicant chemotherapy suggest extravasation. Stop immediately, leave the catheter in place, and follow the specific extravasation protocol.',
    wiki: 'Chemotherapy'
  },
  {
    id: 65,
    status: 'approved',
    category: 'Oncology',
    question: 'A client with rapidly dividing cancer is at risk for tumor lysis syndrome. The nurse monitors for:',
    options: [
      'Hyperkalemia, hyperphosphatemia, hypocalcemia, and renal failure',
      'Hypokalemia and hypercalcemia',
      'Hyperglycemia and ketoacidosis',
      'Respiratory alkalosis'
    ],
    answer: 0,
    rationale: 'Tumor lysis syndrome releases intracellular contents, causing high potassium and phosphate, low calcium, and uric acid nephropathy. Aggressive hydration and medications are used to prevent it.',
    wiki: 'Tumor_lysis_syndrome'
  },
  {
    id: 167,
    status: 'approved',
    category: 'Oncology',
    testplan: 'Safety and Infection Prevention and Control',
    question: 'A client with neutropenia asks what precautions to follow at home. Which teaching is correct?',
    options: [
      'Avoid crowds and people who have active infections',
      'Use a rectal thermometer to check temperature',
      'Keep fresh flower arrangements in the room',
      'Trim cuticles with scissors to prevent hangnails'
    ],
    answer: 0,
    rationale: 'Neutropenic clients need to avoid infection sources, including crowds and sick contacts. Rectal temperatures, fresh flowers, and cuticle trimming all add infection risk.',
    wiki: 'Neutropenia'
  },
  {
    id: 168,
    status: 'approved',
    category: 'Oncology',
    testplan: 'Basic Care and Comfort',
    question: 'A client receiving radiation to the chest asks how to care for the skin. Which instruction is correct?',
    options: [
      'Wash the area gently with mild soap and water and pat it dry',
      'Apply a lotion containing alcohol to the area',
      'Use a heating pad on the treated area',
      'Scrub the area with a washcloth each day'
    ],
    answer: 0,
    rationale: 'Mild soap, gentle patting, and no added heat or friction protect irradiated skin. Alcohol-based products, heat, and scrubbing can worsen radiation dermatitis.',
    wiki: 'Radiation_dermatitis'
  },
  {
    id: 169,
    status: 'approved',
    category: 'Oncology',
    testplan: 'Reduction of Risk Potential',
    type: 'sata',
    question: 'Which findings in a client receiving chemotherapy need prompt evaluation? Select all that apply.',
    options: [
      'Temperature of 38.3°C (101°F)',
      'Bleeding gums or small red spots on the skin',
      'Mild nausea the day after treatment',
      'Persistent diarrhea with signs of dehydration',
      'Mild fatigue after treatment'
    ],
    answers: [0, 1, 3],
    rationale: 'Fever with neutropenia, bleeding or petechiae from low platelets, and dehydration from diarrhea all need prompt evaluation. Mild nausea and fatigue are common and expected after chemotherapy.',
    wiki: 'Febrile_neutropenia'
  }
];
