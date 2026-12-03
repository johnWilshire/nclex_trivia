/* Mental Health questions — source for the built question bank.

   Add or edit items here, then run `npm run build` to regenerate
   dist/questions.js. `status` controls what ships:
     approved  included in the game
     pending   included only in preview builds
     rejected  excluded from every build

   This file is build-only. Do not add it to index.html. */

const TOPIC_QUESTIONS = [
  {
    id: 25,
    status: 'approved',
    priority: true,
    category: 'Mental Health',
    question: 'A client expresses thoughts of suicide to the nurse. Which action is the priority?',
    options: [
      'Encourage the client to discuss feelings',
      'Initiate suicide precautions and ensure a safe environment',
      'Administer the prescribed antidepressant',
      'Notify the client’s family'
    ],
    answer: 1,
    rationale: 'Safety is always the priority. The nurse should initiate one-to-one observation, remove potentially harmful objects, and create a secure environment before any therapeutic discussion.',
    wiki: 'Suicide'
  },
  {
    id: 26,
    status: 'approved',
    category: 'Mental Health',
    question: 'A client with generalized anxiety disorder asks for a technique to reduce anxiety quickly. Which intervention should the nurse teach?',
    options: [
      'Deep, slow breathing exercises',
      'Avoiding all situations that cause stress',
      'Drinking caffeinated beverages for focus',
      'Suppressing anxious thoughts entirely'
    ],
    answer: 0,
    rationale: 'Deep breathing activates the parasympathetic response and provides a quick, portable way to reduce anxiety. Avoidance and suppression are maladaptive, and caffeine can worsen anxiety.',
    wiki: 'Generalized_anxiety_disorder'
  },
  {
    id: 27,
    status: 'approved',
    category: 'Mental Health',
    question: 'A client with bipolar disorder is started on lithium. The nurse should closely monitor which value?',
    options: [
      'Serum lithium level',
      'Fasting blood glucose',
      'Serum creatinine only if symptoms appear',
      'Liver enzymes only'
    ],
    answer: 0,
    rationale: 'Lithium has a narrow therapeutic range. Acute treatment targets are commonly about 0.8–1.2 mEq/L (up to 1.5), while maintenance is often 0.6–1.0 mEq/L, and toxicity risk rises above 1.5 mEq/L. Levels must be monitored along with renal and thyroid function.',
    wiki: 'Lithium_(medication)'
  },
  {
    id: 28,
    status: 'approved',
    category: 'Mental Health',
    question: 'A client with schizophrenia is prescribed a typical antipsychotic. The nurse monitors for which serious long-term side effect?',
    options: ['Tardive dyskinesia', 'Weight loss', 'Hypertension', 'Increased appetite'],
    answer: 0,
    rationale: 'Tardive dyskinesia involves involuntary, repetitive movements of the face and tongue and can be irreversible. Early recognition is essential when long-term antipsychotic therapy is used.',
    wiki: 'Tardive_dyskinesia'
  },
  {
    id: 49,
    status: 'approved',
    category: 'Mental Health',
    question: 'Three days after his last drink, a client becomes confused and diaphoretic, has a heart rate of 118/min, and reports seeing insects on the wall. The nurse recognizes these findings as:',
    options: [
      'Delirium tremens',
      'Alcoholic hallucinosis',
      'Wernicke-Korsakoff syndrome',
      'Hepatic encephalopathy'
    ],
    answer: 0,
    rationale: 'Delirium tremens occurs roughly 48–96 hours after the last drink and combines confusion, hallucinations, and autonomic instability (tachycardia, diaphoresis, hypertension). Alcoholic hallucinosis features hallucinations with a clear sensorium and stable vital signs. Delirium tremens is a medical emergency.',
    wiki: 'Delirium_tremens'
  },
  {
    id: 50,
    status: 'approved',
    category: 'Mental Health',
    question: 'A client repeatedly calls the nurse after hours for nonurgent matters. Which response maintains a therapeutic boundary?',
    options: [
      '“You can call me any time, day or night.”',
      '“Calls are best directed to the on-call team; I am available during my shift.”',
      'Ignore the calls completely',
      'Tell other staff not to answer the phone'
    ],
    answer: 1,
    rationale: 'Consistent, clearly communicated limits are therapeutic. The nurse should be caring but consistent about availability and direct the client to appropriate resources.',
    wiki: 'Nursing'
  },
  {
    id: 51,
    status: 'approved',
    category: 'Mental Health',
    type: 'sata',
    question: 'Which statements by a client with depression suggest improvement? Select all that apply.',
    options: [
      '“I am sleeping better at night.”',
      '“I started taking a short walk each day.”',
      '“I feel hopeless about the future.”',
      '“I am eating regular meals again.”',
      '“I still have thoughts that life is not worth living.”'
    ],
    answers: [0, 1, 3],
    rationale: 'Improved sleep, increased activity, and regular eating indicate improvement. Persistent hopelessness or suicidal thoughts require continued assessment and intervention.',
    wiki: 'Major_depressive_disorder'
  },
  {
    id: 137,
    status: 'approved',
    category: 'Mental Health',
    question: 'A client begins to cry while describing the recent death of a spouse. Which nurse response is most therapeutic?',
    options: [
      'Sit quietly, offer a tissue, and remain present with the client',
      'Tell the client that time heals all wounds',
      'Change the subject so the client stops crying',
      'Ask the client why they are crying'
    ],
    answer: 0,
    rationale: 'Silence and presence allow the client to express emotion. Reassuring clichés, subject changes, and “why” questions block communication or sound accusatory.',
    wiki: 'Therapeutic_relationship',
    testplan: 'Psychosocial Integrity'
  },
  {
    id: 138,
    status: 'approved',
    category: 'Mental Health',
    question: 'A client says the television is speaking directly to them. Which response by the nurse is best?',
    options: [
      '“I don’t hear the television speaking, but I understand that it feels real to you.”',
      'Turn off the television and say nothing about it',
      '“The television cannot speak; you are mistaken.”',
      'Agree and ask what the television is saying'
    ],
    answer: 0,
    rationale: 'The nurse should not reinforce a hallucination nor argue with it. Stating that the nurse does not perceive the stimulus while acknowledging the client’s experience reduces anxiety and builds trust.',
    wiki: 'Hallucination',
    testplan: 'Psychosocial Integrity'
  },
  {
    id: 139,
    status: 'approved',
    category: 'Mental Health',
    question: 'A client from a culture in which direct eye contact is considered disrespectful avoids looking at the nurse during teaching. The nurse should:',
    options: [
      'Accept the behavior as a cultural difference and continue the teaching',
      'Ask the client to look at the nurse while speaking',
      'Document the client as uncooperative',
      'Refer the client for a mental health evaluation'
    ],
    answer: 0,
    rationale: 'Cultural competence requires recognizing that communication norms differ and not pathologizing them. Understanding can be verified by teach-back rather than by eye contact.',
    wiki: 'Cultural_competence',
    testplan: 'Psychosocial Integrity'
  },
  {
    id: 140,
    status: 'approved',
    category: 'Mental Health',
    question: 'Three months after her husband died, a client reports sleeping poorly and missing him every day, but is eating, attending appointments, and functioning at work. The nurse recognizes this as:',
    options: [
      'An expected grief response',
      'Complicated grief requiring immediate referral',
      'Major depressive disorder',
      'The denial stage of dying'
    ],
    answer: 0,
    rationale: 'Yearning, sleep disturbance, and sadness with preserved function are typical grief. Persistent inability to function, worthlessness, or suicidal thoughts would raise concern for depression or complicated grief.',
    wiki: 'Grief',
    testplan: 'Psychosocial Integrity'
  },
  {
    id: 141,
    status: 'approved',
    category: 'Mental Health',
    question: 'A client admitted with pancreatitis says, “I only have a couple of beers on weekends; the pain must be from something else.” The nurse recognizes this as:',
    options: [
      'Denial, a common defense in alcohol use disorder',
      'An accurate history that needs no follow-up',
      'A delusion requiring antipsychotic therapy',
      'Somatic symptom disorder'
    ],
    answer: 0,
    rationale: 'Minimization and denial are characteristic defenses in substance use disorders and are frequently seen during withdrawal assessment. The nurse documents the history objectively and assesses for withdrawal.',
    wiki: 'Denial_(psychology)',
    testplan: 'Psychosocial Integrity'
  }
];
