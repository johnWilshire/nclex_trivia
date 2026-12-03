/* Maternal-Newborn questions — source for the built question bank.

   Add or edit items here, then run `npm run build` to regenerate
   dist/questions.js. `status` controls what ships:
     approved  included in the game
     pending   included only in preview builds
     rejected  excluded from every build

   This file is build-only. Do not add it to index.html. */

const TOPIC_QUESTIONS = [
  {
    id: 16,
    status: 'approved',
    priority: true,
    category: 'Maternal-Newborn',
    question: 'A postpartum client has a boggy fundus displaced to the right and is saturating a perineal pad with bright red blood in 30 minutes. What is the nurse’s priority action?',
    options: [
      'Notify the provider immediately',
      'Massage the uterine fundus',
      'Administer oxygen at 10 L/min',
      'Obtain a bladder scan'
    ],
    answer: 1,
    rationale: 'Uterine atony is the most common cause of postpartum hemorrhage. Immediate fundal massage stimulates contraction and controls bleeding; a full bladder (which displaces the uterus) should also be emptied, but massage comes first.',
    wiki: 'Postpartum_hemorrhage'
  },
  {
    id: 17,
    status: 'approved',
    category: 'Maternal-Newborn',
    question: 'A pregnant client at 32 weeks has a blood pressure of 160/110, proteinuria, and a severe headache. The nurse recognizes these findings as signs of:',
    options: ['Gestational diabetes', 'Preeclampsia', 'Placenta previa', 'Eclampsia'],
    answer: 1,
    rationale: 'Preeclampsia is defined by new-onset hypertension and proteinuria, often with headache or visual changes. Eclampsia is preeclampsia that has progressed to include seizures.',
    wiki: 'Preeclampsia'
  },
  {
    id: 18,
    status: 'approved',
    category: 'Maternal-Newborn',
    question: 'A newborn is delivered at term. Which Apgar score indicates an infant in good condition?',
    options: ['1', '3', '5', '8'],
    answer: 3,
    rationale: 'Apgar scores of 7–10 are considered normal. A score of 8 reflects good condition; 4–6 is moderately depressed and 0–3 is severely depressed, requiring immediate intervention.',
    wiki: 'Apgar_score'
  },
  {
    id: 19,
    status: 'approved',
    category: 'Maternal-Newborn',
    question: 'A newborn develops yellowing of the skin and sclera on day 2 of life. The nurse recognizes this as:',
    options: ['Physiologic jaundice', 'Neonatal sepsis', 'Hemorrhagic disease', 'Hypoglycemia'],
    answer: 0,
    rationale: 'Physiologic jaundice appears after the first 24 hours and results from an immature liver and normal breakdown of fetal red blood cells. Jaundice within the first 24 hours is considered pathologic.',
    wiki: 'Neonatal_jaundice'
  },
  {
    id: 20,
    status: 'approved',
    category: 'Maternal-Newborn',
    question: 'During a contraction, the fetal heart rate falls gradually, reaches its lowest point at the peak of the contraction, and returns to baseline as the contraction ends. The nurse identifies this pattern as:',
    options: ['Early deceleration', 'Variable deceleration', 'Late deceleration', 'Acceleration'],
    answer: 0,
    rationale: 'Early decelerations mirror the contraction — they begin with its onset, nadir at the peak, and return to baseline by the end. They are generally benign, caused by fetal head compression. Late decelerations begin after the contraction has started and return to baseline after it ends, suggesting uteroplacental insufficiency.',
    wiki: 'Cardiotocography'
  },
  {
    id: 42,
    status: 'approved',
    priority: true,
    category: 'Maternal-Newborn',
    question: 'The fetal heart rate shows minimal variability with late decelerations. What should the nurse do first?',
    options: [
      'Reposition the client to a lateral position, discontinue any oxytocin infusion, and notify the provider',
      'Prepare for immediate discharge',
      'Increase the oxytocin infusion rate',
      'Document the finding and continue to observe'
    ],
    answer: 0,
    rationale: 'Late decelerations with reduced variability are nonreassuring. First-line intrauterine resuscitation is repositioning the client, stopping oxytocin, and an IV fluid bolus, with prompt provider notification. Routine oxygen is no longer recommended unless the mother is hypoxemic, and continuing or increasing oxytocin would worsen uteroplacental insufficiency.',
    wiki: 'Cardiotocography'
  },
  {
    id: 43,
    status: 'approved',
    category: 'Maternal-Newborn',
    question: 'A client reports persistent sadness, tearfulness, and difficulty sleeping 6 weeks after giving birth. The nurse recognizes possible:',
    options: [
      'Postpartum depression',
      'Normal postpartum blues, which last 6 weeks',
      'Acute psychosis',
      'Thyroid storm'
    ],
    answer: 0,
    rationale: 'Postpartum blues typically resolve within about 2 weeks. Persistent symptoms beyond that, especially with sleep and mood changes, suggest postpartum depression and require assessment and referral.',
    wiki: 'Postpartum_depression'
  },
  {
    id: 44,
    status: 'approved',
    category: 'Maternal-Newborn',
    type: 'sata',
    question: 'Which newborn care practices reduce the risk of infection? Select all that apply.',
    options: [
      'Perform hand hygiene before handling the newborn',
      'Keep the umbilical cord clean and dry',
      'Limit unnecessary handling and visitors',
      'Apply antibiotic ointment to the cord routinely',
      'Share pacifiers among infants'
    ],
    answers: [0, 1, 2],
    rationale: 'Hand hygiene, proper cord care, and limiting exposure reduce infection risk. Routine antibiotic ointment and sharing pacifiers are not recommended.',
    wiki: 'Infant'
  }
];
