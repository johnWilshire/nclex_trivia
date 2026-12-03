/* Emergency Care questions — source for the built question bank.

   Add or edit items here, then run `npm run build` to regenerate
   dist/questions.js. `status` controls what ships:
     approved  included in the game
     pending   included only in preview builds
     rejected  excluded from every build

   This file is build-only. Do not add it to index.html. */

const TOPIC_QUESTIONS = [
  {
    id: 56,
    status: 'approved',
    priority: true,
    category: 'Emergency Care',
    question: 'A client develops facial swelling, wheezing, and hypotension after a bee sting. The priority intervention is:',
    options: [
      'Give an oral antihistamine',
      'Administer intramuscular epinephrine',
      'Apply ice to the sting site',
      'Give aspirin'
    ],
    answer: 1,
    rationale: 'Anaphylaxis requires immediate epinephrine. Antihistamines are adjuncts only and do not reverse airway swelling or hypotension.',
    wiki: 'Anaphylaxis'
  },
  {
    id: 57,
    status: 'approved',
    category: 'Emergency Care',
    question: 'In a mass casualty event, a walking, alert client with minor lacerations would most likely be triaged as:',
    options: ['Red — immediate', 'Yellow — delayed', 'Green — minor', 'Black — expectant'],
    answer: 2,
    rationale: 'Clients who can walk and have minor injuries are categorized as green (minor). Red indicates life-threatening injuries needing immediate care; black indicates expectant or deceased.',
    wiki: 'Triage'
  },
  {
    id: 58,
    status: 'approved',
    category: 'Emergency Care',
    question: 'A client has ingested an unknown poison. What should the nurse do first?',
    options: [
      'Induce vomiting',
      'Contact poison control and follow their instructions',
      'Give activated charcoal routinely',
      'Give milk to coat the stomach'
    ],
    answer: 1,
    rationale: 'Poison control provides substance-specific guidance. Inducing vomiting is dangerous for corrosives and hydrocarbons, and charcoal is not appropriate for every ingestion.',
    wiki: 'Poisoning'
  },
  {
    id: 164,
    status: 'approved',
    category: 'Emergency Care',
    testplan: 'Reduction of Risk Potential',
    question: 'A client reports chest pressure, diaphoresis, and nausea. What is the nurse’s priority action?',
    options: [
      'Ask the client to walk to the bathroom to see if the pain changes',
      'Obtain a 12-lead ECG and notify the provider immediately',
      'Give an antacid and reassess in one hour',
      'Document the complaint and recheck in 30 minutes'
    ],
    answer: 1,
    rationale: 'Chest pressure with diaphoresis and nausea may be an acute coronary syndrome. A 12-lead ECG is obtained promptly and the provider is notified at once. Activity worsens myocardial oxygen demand, and delayed reassessment can cost the myocardium.',
    wiki: 'Myocardial_infarction'
  },
  {
    id: 165,
    status: 'approved',
    category: 'Emergency Care',
    testplan: 'Physiological Adaptation',
    question: 'A client has sudden right-sided weakness and slurred speech. What is the nurse’s priority action?',
    options: [
      'Note the time the client was last known well and notify the provider for stroke evaluation',
      'Give oral aspirin immediately without a provider order',
      'Allow the client to eat to maintain blood sugar',
      'Wait 24 hours to see whether the symptoms resolve'
    ],
    answer: 0,
    rationale: 'Stroke treatment depends on the time of onset, so the last-known-well time is the first thing to establish. Oral intake waits for a swallow screen, and aspirin is given only as ordered. Waiting risks permanent deficit.',
    wiki: 'Ischemic_stroke'
  },
  {
    id: 166,
    status: 'approved',
    category: 'Emergency Care',
    testplan: 'Reduction of Risk Potential',
    question: 'A client with diabetes is unresponsive with a blood glucose of 38 mg/dL. Which action is first?',
    options: [
      'Give orange juice by mouth',
      'Establish IV access or give glucagon per protocol, and maintain the airway',
      'Give regular insulin to lower the glucose safely',
      'Place the client in high-Fowler’s position and wait for the glucose to rise'
    ],
    answer: 1,
    rationale: 'An unresponsive client cannot safely swallow, so oral carbohydrate is dangerous. Glucose is restored with IV dextrose or glucagon per protocol, and the airway is protected. Insulin lowers glucose further and is never given in this situation.',
    wiki: 'Hypoglycemia'
  },
  {
    id: 176,
    status: 'approved',
    category: 'Emergency Care',
    testplan: 'Reduction of Risk Potential',
    question: 'During a mass casualty event, which client should the nurse triage as red (immediate)?',
    options: [
      'A client with a major limb hemorrhage and a respiratory rate of 30/min',
      'A client who is walking, alert, and has a small abrasion',
      'A client who is apneic and has no respirations after the airway is opened',
      'A client with a closed forearm fracture who follows commands'
    ],
    answer: 0,
    rationale: 'Red (immediate) clients have life-threatening injuries with a chance of survival if treated quickly, such as major hemorrhage with rapid respirations. Walking minor injuries are green, apneic clients after airway opening are black (expectant), and a stable closed fracture is yellow (delayed).',
    wiki: 'Simple_triage_and_rapid_treatment'
  },
  {
    id: 185,
    status: 'approved',
    category: 'Emergency Care',
    testplan: 'Reduction of Risk Potential',
    question: 'Using the START mass-casualty triage algorithm, an adult is not walking, has a respiratory rate of 34/min, and can follow commands. Which triage category is indicated?',
    options: ['Red — immediate', 'Yellow — delayed', 'Green — minor', 'Black — expectant'],
    answer: 0,
    rationale: 'In START, an adult respiratory rate greater than 30/min indicates red (immediate) triage, even when the client can follow commands. The client needs rapid assessment and treatment.',
    wiki: 'Simple_triage_and_rapid_treatment'
  },
  {
    id: 186,
    status: 'approved',
    category: 'Emergency Care',
    testplan: 'Reduction of Risk Potential',
    question: 'During START triage, a nonambulatory client with an isolated closed lower-leg fracture has a respiratory rate of 24/min, a palpable radial pulse, and follows commands. Which category is most appropriate?',
    options: ['Red — immediate', 'Yellow — delayed', 'Green — minor', 'Black — expectant'],
    answer: 1,
    rationale: 'The client is not walking but does not meet the START red criteria for respirations, perfusion, or mental status. A stable injury can be categorized yellow (delayed), with reassessment as conditions change.',
    wiki: 'Simple_triage_and_rapid_treatment'
  },
  {
    id: 187,
    status: 'approved',
    category: 'Emergency Care',
    testplan: 'Reduction of Risk Potential',
    question: 'At a mass-casualty scene, an adult is apneic. After the airway is repositioned, the client remains without spontaneous respirations. Under START, what is the triage category?',
    options: ['Red — immediate', 'Yellow — delayed', 'Green — minor', 'Black — expectant'],
    answer: 3,
    rationale: 'In the START algorithm, if an apneic adult does not begin breathing after airway repositioning, the client is categorized black (expectant/deceased) for purposes of immediate mass-casualty triage. Follow the incident command system and local protocol.',
    wiki: 'Simple_triage_and_rapid_treatment'
  },
  {
    id: 188,
    status: 'approved',
    category: 'Emergency Care',
    testplan: 'Reduction of Risk Potential',
    question: 'A nonambulatory adult in a mass-casualty incident has a respiratory rate of 28/min, capillary refill of 3 seconds, and follows commands. Using START, which category is indicated?',
    options: ['Red — immediate', 'Yellow — delayed', 'Green — minor', 'Black — expectant'],
    answer: 0,
    rationale: 'In START, capillary refill greater than 2 seconds indicates inadequate perfusion and a red (immediate) category, even if respirations are below 30/min and the client follows commands. Use local triage protocol if it specifies an alternative perfusion assessment.',
    wiki: 'Simple_triage_and_rapid_treatment'
  }
];
