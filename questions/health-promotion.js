/* Health Promotion questions — source for the built question bank.

   Add or edit items here, then run `npm run build` to regenerate
   dist/questions.js. `status` controls what ships:
     approved  included in the game
     pending   included only in preview builds
     rejected  excluded from every build

   This file is build-only. Do not add it to index.html. */

const TOPIC_QUESTIONS = [
  {
    id: 129,
    status: 'approved',
    category: 'Health Promotion',
    question: 'At what age should colorectal cancer screening begin for an adult at average risk?',
    options: ['40', '45', '50', '55'],
    answer: 1,
    rationale: 'Current guidance recommends starting colorectal cancer screening at age 45 for average-risk adults and continuing until 75. Earlier screening is advised for higher-risk clients.',
    wiki: 'Colorectal_cancer_screening',
    testplan: 'Health Promotion and Maintenance'
  },
  {
    id: 130,
    status: 'approved',
    category: 'Health Promotion',
    question: 'A woman planning pregnancy is advised to take 400 micrograms of folic acid daily. The nurse explains this reduces the risk of:',
    options: [
      'Neural tube defects in the developing embryo',
      'Gestational diabetes',
      'Rh incompatibility',
      'Postpartum hemorrhage'
    ],
    answer: 0,
    rationale: 'Adequate folate before conception and in early pregnancy reduces neural tube defects such as spina bifida, which form in the first weeks after conception — often before pregnancy is recognized.',
    wiki: 'Neural_tube_defect',
    testplan: 'Health Promotion and Maintenance'
  },
  {
    id: 131,
    status: 'approved',
    category: 'Health Promotion',
    question: 'For general health benefits, how much moderate-intensity aerobic activity per week is recommended for adults?',
    options: ['30 minutes', '75 minutes', '150 minutes', '400 minutes'],
    answer: 2,
    rationale: 'Guidelines recommend at least 150 minutes of moderate-intensity aerobic activity per week (or 75 minutes of vigorous activity), plus muscle-strengthening activities twice weekly.',
    wiki: 'Physical_activity',
    testplan: 'Health Promotion and Maintenance'
  },
  {
    id: 132,
    status: 'approved',
    category: 'Health Promotion',
    question: 'In which client should a live attenuated vaccine such as MMR be deferred?',
    options: [
      'A client who is currently pregnant',
      'A healthy 13-month-old infant',
      'An adult with a shellfish allergy',
      'A client who takes a daily multivitamin'
    ],
    answer: 0,
    rationale: 'Live vaccines are contraindicated in pregnancy because of theoretical fetal risk; pregnancy is also the reason rubella immunity is checked postpartum instead. Shellfish allergy is not a contraindication for MMR.',
    wiki: 'Live_vaccine',
    testplan: 'Health Promotion and Maintenance'
  },
  {
    id: 133,
    status: 'approved',
    category: 'Health Promotion',
    question: 'A 2-year-old says “no” to most requests and insists on dressing alone. The nurse should explain this behavior as:',
    options: [
      'A normal striving for autonomy at this developmental stage',
      'Oppositional defiant disorder',
      'A sign of delayed cognitive development',
      'Evidence of neglect at home'
    ],
    answer: 0,
    rationale: 'Toddlers are in the autonomy-versus-shame-and-doubt stage, where negativism and “me do it” are expected. Offering limited choices supports autonomy safely.',
    wiki: "Erikson's_stages_of_psychosocial_development",
    testplan: 'Health Promotion and Maintenance'
  },
  {
    id: 134,
    status: 'approved',
    category: 'Health Promotion',
    question: 'A client with iron-deficiency anemia is prescribed oral ferrous sulfate. Which instruction improves absorption?',
    options: [
      'Take the supplement with a glass of orange juice',
      'Take the supplement with milk or an antacid',
      'Take the supplement with coffee or tea',
      'Take the supplement at the same time as calcium'
    ],
    answer: 0,
    rationale: 'Ascorbic acid enhances iron absorption, while calcium, milk, coffee, tea, and antacids inhibit it. Clients should also be told stools will darken and that constipation is common.',
    wiki: 'Iron_supplement',
    testplan: 'Health Promotion and Maintenance'
  },
  {
    id: 135,
    status: 'approved',
    category: 'Health Promotion',
    question: 'Which finding in an older adult is NOT an expected part of aging and requires further evaluation?',
    options: [
      'Chest pain brought on by exertion',
      'Needing reading glasses for close work',
      'Decreased ability to see in dim light',
      'Some slowing of short-term recall'
    ],
    answer: 0,
    rationale: 'Exertional chest pain suggests cardiac disease and is never a normal aging change. Presbyopia, reduced dark adaptation, and mild recall changes are typical age-related findings.',
    wiki: 'Old_age',
    testplan: 'Health Promotion and Maintenance'
  },
  {
    id: 136,
    status: 'approved',
    category: 'Health Promotion',
    question: 'An average-risk 40-year-old woman asks when routine screening mammography should begin. The nurse’s best response is that current U.S. guidance recommends starting at age:',
    options: ['40', '45', '50', '55'],
    answer: 0,
    rationale: 'Updated U.S. Preventive Services Task Force guidance recommends starting routine mammography at 40 and continuing every two years through 74. Some organizations phase screening in between 40 and 50, so the client should also be told to discuss her own risk factors.',
    wiki: 'Breast_cancer_screening',
    testplan: 'Health Promotion and Maintenance'
  }
];
