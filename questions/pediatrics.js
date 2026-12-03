/* Pediatrics questions — source for the built question bank.

   Add or edit items here, then run `npm run build` to regenerate
   dist/questions.js. `status` controls what ships:
     approved  included in the game
     pending   included only in preview builds
     rejected  excluded from every build

   This file is build-only. Do not add it to index.html. */

const TOPIC_QUESTIONS = [
  {
    id: 21,
    status: 'approved',
    category: 'Pediatrics',
    question: 'A nurse is assessing a 2-year-old child with dehydration. Which finding is most indicative of severe dehydration?',
    options: [
      'Increased thirst',
      'Dry mucous membranes',
      'Sunken fontanelles and lethargy',
      'Slightly decreased urine output'
    ],
    answer: 2,
    rationale: 'Sunken fontanelles, lethargy, and signs of poor perfusion indicate severe dehydration (roughly 10% or more fluid loss). Thirst and dry membranes are earlier, milder signs.',
    wiki: 'Dehydration'
  },
  {
    id: 22,
    status: 'approved',
    category: 'Pediatrics',
    question: 'A parent asks why their child needs the MMR vaccine. The nurse explains that it protects against:',
    options: [
      'Diphtheria, tetanus, and pertussis',
      'Measles, mumps, and rubella',
      'Polio and hepatitis B',
      'Influenza and pneumococcus'
    ],
    answer: 1,
    rationale: 'MMR stands for measles, mumps, and rubella. It is routinely given at 12–15 months with a second dose before school entry. DTaP covers diphtheria, tetanus, and pertussis.',
    wiki: 'Measles,_mumps_and_rubella_vaccine'
  },
  {
    id: 23,
    status: 'approved',
    category: 'Pediatrics',
    question: 'The nurse is teaching parents about immunizations. Which vaccine is routinely administered at 2 months of age?',
    options: ['MMR', 'DTaP', 'HPV', 'Varicella'],
    answer: 1,
    rationale: 'DTaP is given at 2, 4, and 6 months. MMR and varicella are given at 12–15 months, and HPV at 11–12 years.',
    wiki: 'DTaP_vaccine'
  },
  {
    id: 24,
    status: 'approved',
    category: 'Pediatrics',
    question: 'A child with croup has a barking cough and inspiratory stridor. Which nursing intervention is most appropriate?',
    options: [
      'Administer a strong cough suppressant',
      'Keep the child calm and upright, and prepare nebulized epinephrine',
      'Place the child flat and limit all interaction',
      'Have the parent give an oral antihistamine'
    ],
    answer: 1,
    rationale: 'Croup is laryngotracheal swelling. Keeping the child calm and upright reduces airway work of breathing, and nebulized epinephrine is used for moderate to severe stridor. Agitation worsens obstruction; cough suppressants and antihistamines do not treat the edema, and routine cool mist has weak evidence.',
    wiki: 'Croup'
  },
  {
    id: 45,
    status: 'approved',
    category: 'Pediatrics',
    question: 'A child is hospitalized with RSV bronchiolitis. Which nursing intervention is most appropriate?',
    options: [
      'Give antibiotics routinely',
      'Provide supportive care with hydration and nasal suctioning',
      'Administer aspirin for fever',
      'Place the child in a room with other infected children'
    ],
    answer: 1,
    rationale: 'RSV bronchiolitis is viral; treatment is supportive with fluids, suctioning, and respiratory monitoring. Antibiotics are not indicated unless a bacterial infection develops, and aspirin is contraindicated in children.',
    wiki: 'Respiratory_syncytial_virus'
  },
  {
    id: 46,
    status: 'approved',
    category: 'Pediatrics',
    question: 'A toddler has a history of pica and possible lead exposure. Which finding would the nurse expect with lead poisoning?',
    options: [
      'Developmental delays and behavioral changes',
      'Rapid growth and improved appetite',
      'Increased muscle strength',
      'Elevated blood glucose'
    ],
    answer: 0,
    rationale: 'Lead poisoning can cause abdominal pain, anemia, developmental delay, hyperactivity, and cognitive impairment, often from ingestion of lead-based paint or contaminated dust.',
    wiki: 'Lead_poisoning'
  },
  {
    id: 47,
    status: 'approved',
    category: 'Pediatrics',
    type: 'sata',
    question: 'Which safety measures are appropriate for a 2-year-old? Select all that apply.',
    options: [
      'Use a rear-facing car seat until the seat’s height or weight limit is reached',
      'Keep small objects out of reach',
      'Cover electrical outlets',
      'Lock medications and cleaning products away',
      'Allow unsupervised play near water'
    ],
    answers: [0, 1, 2, 3],
    rationale: 'Toddlers need rear-facing car seats, small objects removed, outlets covered, and hazardous substances locked away. Never leave a young child unattended near water.',
    wiki: 'Pediatrics'
  }
];
