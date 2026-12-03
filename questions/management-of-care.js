/* Management of Care questions — source for the built question bank.

   Add or edit items here, then run `npm run build` to regenerate
   dist/questions.js. `status` controls what ships:
     approved  included in the game
     pending   included only in preview builds
     rejected  excluded from every build

   This file is build-only. Do not add it to index.html. */

const TOPIC_QUESTIONS = [
  {
    id: 101,
    status: 'approved',
    priority: true,
    category: 'Management of Care',
    question: 'A nurse is receiving report on four clients. Which client should the nurse assess first?',
    options: [
      'A client with heart failure who gained 1.5 kg overnight and has new crackles at the lung bases',
      'A client 1 day after hip replacement who reports incisional pain rated 6/10',
      'A client who is NPO and scheduled for a cholecystectomy in 2 hours',
      'A client with COPD whose oxygen saturation is 90% on 2 L, unchanged from baseline'
    ],
    answer: 0,
    rationale: 'New crackles with rapid weight gain signal fluid overload and possible worsening heart failure — an actual circulatory change needing prompt assessment. The other clients have expected or stable findings.',
    wiki: 'Heart_failure',
    testplan: 'Management of Care'
  },
  {
    id: 102,
    status: 'approved',
    priority: true,
    category: 'Management of Care',
    question: 'Which client finding requires the nurse’s immediate action?',
    options: [
      'A client with sudden onset of stridor and increasing work of breathing',
      'A client reporting incisional pain rated 8/10',
      'A client with a blood glucose of 340 mg/dL who is alert and oriented',
      'A client waiting to receive discharge teaching'
    ],
    answer: 0,
    rationale: 'Stridor with increased work of breathing indicates airway obstruction. Airway always takes priority over pain, hyperglycemia in an alert client, or routine teaching.',
    wiki: 'Airway_management',
    testplan: 'Management of Care'
  },
  {
    id: 103,
    status: 'approved',
    category: 'Management of Care',
    question: 'Which task is most appropriate to delegate to an experienced unlicensed assistive personnel (UAP)?',
    options: [
      'Assisting a client who is 1 day post-op knee replacement to ambulate with a steady gait',
      'Performing a sterile dressing change on a new surgical wound',
      'Teaching a newly diagnosed client to self-administer insulin',
      'Completing the admission assessment of a client with chest pain'
    ],
    answer: 0,
    rationale: 'Ambulating a client with an established, steady gait is a routine task appropriate for UAP. Assessment, teaching, and sterile/invasive procedures must remain with licensed nurses.',
    wiki: 'Nurse_aide',
    testplan: 'Management of Care'
  },
  {
    id: 104,
    status: 'approved',
    category: 'Management of Care',
    question: 'Which task should the nurse avoid delegating to unlicensed assistive personnel?',
    options: [
      'Obtaining vital signs on a stable preoperative client',
      'Measuring and recording intake and output',
      'Assessing wound healing at a pressure injury site',
      'Transporting a stable client to the radiology department'
    ],
    answer: 2,
    rationale: 'Assessment is a nursing judgment that cannot be delegated. Collecting vital signs, measuring output, and transport are appropriate UAP tasks for stable clients.',
    wiki: 'Delegation',
    testplan: 'Management of Care'
  },
  {
    id: 105,
    status: 'approved',
    category: 'Management of Care',
    question: 'Which client is most appropriate to assign to an LPN/LVN?',
    options: [
      'A client with pneumonia who is stable and receiving oral antibiotics',
      'A client 1 hour post-op with unstable vital signs',
      'A client receiving a titrated IV vasopressor infusion',
      'A newly admitted client who requires the initial assessment'
    ],
    answer: 0,
    rationale: 'LPN/LVNs care for stable clients with predictable outcomes, including administering oral medications. Unstable clients, titrated IV vasoactive drugs, and initial assessments belong with the RN.',
    wiki: 'Licensed_practical_nurse',
    testplan: 'Management of Care'
  },
  {
    id: 106,
    status: 'approved',
    category: 'Management of Care',
    question: 'A float nurse from the post-anesthesia care unit is being assigned clients. Which client should the charge nurse avoid assigning to the float nurse?',
    options: [
      'A client receiving a first dose of a vesicant IV chemotherapy agent',
      'A client who is 3 days post-op total hip replacement and progressing well',
      'A client with cellulitis receiving oral antibiotics',
      'A client with stable COPD on home oxygen at 2 L/min'
    ],
    answer: 0,
    rationale: 'First-dose vesicant chemotherapy requires specialized knowledge of administration, extravasation management, and dose limits. Stable clients with predictable needs are appropriate float assignments.',
    wiki: 'Chemotherapy',
    testplan: 'Management of Care'
  },
  {
    id: 107,
    status: 'approved',
    category: 'Management of Care',
    question: 'A nurse believes a prescribed medication dose is unsafe, but the provider refuses to change it. What should the nurse do next?',
    options: [
      'Notify the nursing supervisor and follow the facility’s chain of command',
      'Administer the dose as written to avoid conflict',
      'Ask the client whether they want the medication',
      'Document that the client refused the medication'
    ],
    answer: 0,
    rationale: 'The nurse has a duty to question unsafe orders and must escalate through the chain of command rather than carry out a potentially harmful order or misdocument it as a client refusal.',
    wiki: 'Chain_of_command',
    testplan: 'Management of Care'
  },
  {
    id: 108,
    status: 'approved',
    category: 'Management of Care',
    question: 'During an SBAR handoff, which statement belongs in the “A” (Assessment) section?',
    options: [
      '“I believe you should come and evaluate the client now.”',
      '“The blood pressure has fallen from 128/76 to 92/54 over two hours and the client is cool and clammy.”',
      '“Mr. Lee is a 68-year-old admitted two days ago for pneumonia.”',
      '“The chest x-ray on admission showed a right lower lobe infiltrate.”'
    ],
    answer: 1,
    rationale: 'Assessment contains current clinical findings and interpretation. The first statement is the Recommendation, the second background data, and the third is the Situation.',
    wiki: 'SBAR',
    testplan: 'Management of Care'
  },
  {
    id: 109,
    status: 'approved',
    category: 'Management of Care',
    question: 'A client signs an informed consent for surgery but states that they do not understand the procedure. What is the nurse’s best action?',
    options: [
      'Notify the provider and hold the consent until the provider explains the procedure',
      'Have a family member sign as a witness and proceed',
      'Reassure the client that the surgeon will explain everything after sedation',
      'Ask the client to sign because the surgery is already scheduled'
    ],
    answer: 0,
    rationale: 'Explaining the procedure and obtaining informed consent is the provider’s responsibility. The nurse witnesses the signature and must ensure understanding, so the consent is held and the provider is notified.',
    wiki: 'Informed_consent',
    testplan: 'Management of Care'
  },
  {
    id: 110,
    status: 'approved',
    category: 'Management of Care',
    question: 'Which document identifies the person authorized to make health care decisions if the client becomes incapacitated?',
    options: [
      'Durable power of attorney for health care',
      'Living will',
      'HIPAA release form',
      'Do-not-resuscitate order'
    ],
    answer: 0,
    rationale: 'A durable power of attorney for health care designates a surrogate decision-maker. A living will states treatment preferences, a HIPAA release governs information sharing, and a DNR addresses resuscitation only.',
    wiki: 'Advance_health_care_directive',
    testplan: 'Management of Care'
  },
  {
    id: 111,
    status: 'approved',
    category: 'Management of Care',
    question: 'A client has a documented do-not-resuscitate order, but family members arrive and ask the team to “do everything.” What should the nurse do?',
    options: [
      'Support the client’s advance directive and involve the provider to discuss it with the family',
      'Follow the family’s request because they are the next of kin',
      'Cancel the DNR order until the provider arrives',
      'Tell the family that only the client can decide, even though the client is unresponsive'
    ],
    answer: 0,
    rationale: 'A valid advance directive made by a competent client governs care. The nurse advocates for the client’s wishes while the provider and team address the family’s concerns.',
    wiki: 'Do_not_resuscitate',
    testplan: 'Management of Care'
  },
  {
    id: 112,
    status: 'approved',
    category: 'Management of Care',
    question: 'A nurse gives a client the wrong dose of an opioid. The client is drowsy but breathing 14/min. What should the nurse do first?',
    options: [
      'Assess the client’s vital signs and level of consciousness and notify the provider',
      'Complete an incident report and file it in the client’s chart',
      'Wait to see whether symptoms develop before acting',
      'Ask a coworker to document the error for accuracy'
    ],
    answer: 0,
    rationale: 'Client safety comes first: assess the client and notify the provider. Incident reports are internal quality documents and are never placed in the medical record, and another person should not document your error.',
    wiki: 'Patient_safety',
    testplan: 'Management of Care'
  },
  {
    id: 113,
    status: 'approved',
    category: 'Management of Care',
    question: 'After a client falls and sustains an injury, which documentation is correct?',
    options: [
      'A factual account of the fall, the assessment findings, and the actions taken, recorded in the client’s chart',
      'A copy of the completed incident report filed in the medical record',
      'A note stating the client was clumsy and not following instructions',
      'A statement identifying which staff member was at fault'
    ],
    answer: 0,
    rationale: 'The medical record contains objective facts, findings, and interventions. Incident reports are separate internal documents used for quality review and should not be charted or placed in the record, and records must never assign blame.',
    wiki: 'Electronic_health_record',
    testplan: 'Management of Care'
  },
  {
    id: 114,
    status: 'approved',
    category: 'Management of Care',
    question: 'A nurse suspects that a covering provider is impaired while on call. What is the appropriate action?',
    options: [
      'Notify the nursing supervisor and follow facility policy',
      'Confront the provider in front of clients',
      'Refuse to accept orders from all providers on the unit',
      'Document the suspicion in the client’s medical record'
    ],
    answer: 0,
    rationale: 'The nurse must protect clients by escalating through the chain of command so that a licensed provider can cover. The concern belongs in an incident or employee report, not the client chart.',
    wiki: 'Occupational_safety_and_health',
    testplan: 'Management of Care'
  },
  {
    id: 115,
    status: 'approved',
    category: 'Management of Care',
    question: 'An older client has bruises in several stages of healing and says, “It’s nothing, I just bump into things.” What is the nurse’s obligation?',
    options: [
      'Report the suspected elder abuse under mandatory reporting law',
      'Document the findings and revisit the topic at the next visit',
      'Wait until there is definitive proof before reporting',
      'Ask the accompanying family member to confirm the story'
    ],
    answer: 0,
    rationale: 'Nurses are mandated reporters. Suspicion of abuse is enough to trigger a report — proof is the investigator’s responsibility, and asking a possible abuser to confirm can endanger the client.',
    wiki: 'Elder_abuse',
    testplan: 'Management of Care'
  },
  {
    id: 116,
    status: 'approved',
    category: 'Management of Care',
    question: 'A client whose religious beliefs prohibit transfusions has a hemoglobin of 6.8 g/dL and refuses blood products. What should the nurse do?',
    options: [
      'Respect the refusal, notify the provider, and help explore alternatives such as blood conservation strategies',
      'Ask the charge nurse to obtain consent on the client’s behalf',
      'Administer packed red cells because the hemoglobin is critically low',
      'Require the client to sign a refusal form before discussing options with the family'
    ],
    answer: 0,
    rationale: 'A competent client has the right to refuse treatment even when clinicians disagree. The nurse advocates for the client, notifies the provider, and supports alternatives such as erythropoietic agents and minimal-sampling practices.',
    wiki: 'Informed_refusal',
    testplan: 'Management of Care'
  },
  {
    id: 117,
    status: 'approved',
    category: 'Management of Care',
    question: 'A care plan goal stated the client would ambulate 50 feet by discharge, and the client ambulates 60 feet. Which phase of the nursing process is the nurse using?',
    options: ['Evaluation', 'Planning', 'Implementation', 'Assessment'],
    answer: 0,
    rationale: 'Evaluation compares client outcomes with the established goals to determine whether they were met, partially met, or not met, and guides revision of the plan.',
    wiki: 'Nursing_process',
    testplan: 'Management of Care'
  },
  {
    id: 118,
    status: 'approved',
    category: 'Management of Care',
    question: 'Which action represents the planning phase of the nursing process?',
    options: [
      'Recording that the client’s pain is currently 7 out of 10',
      'Setting measurable, client-centered goals and expected outcomes',
      'Administering a prescribed analgesic',
      'Reviewing the client’s health history on admission'
    ],
    answer: 1,
    rationale: 'Planning establishes priorities and measurable goals with the client. Collecting history and pain scores is assessment; giving medication is implementation.',
    wiki: 'Nursing_process',
    testplan: 'Management of Care'
  },
  {
    id: 119,
    status: 'approved',
    priority: true,
    category: 'Management of Care',
    question: 'A nurse has four clients. Which client should the nurse assess first?',
    options: [
      'A client 6 hours after a thyroidectomy who has inspiratory stridor',
      'A client who reports incisional pain of 7/10 after an appendectomy',
      'A client who wants discharge teaching about an inhaler',
      'A client scheduled for a colonoscopy at noon'
    ],
    answer: 0,
    rationale: 'Stridor after thyroidectomy suggests airway compromise from edema, hemorrhage, or hypocalcemia and is an emergency. Pain and teaching are important but lower priority than a threatened airway.',
    wiki: 'Thyroidectomy',
    testplan: 'Management of Care'
  },
  {
    id: 120,
    status: 'approved',
    category: 'Management of Care',
    question: 'The unit’s central line-associated bloodstream infection rate has doubled over three months. What is the best first action?',
    options: [
      'Review staff compliance with the evidence-based insertion and maintenance bundle',
      'Remove central lines from all clients on the unit',
      'Start prophylactic antibiotics for every client with a central line',
      'Ask staff to chart line days more carefully'
    ],
    answer: 0,
    rationale: 'Quality improvement begins by auditing adherence to proven practices (hand hygiene, maximal sterile barriers, chlorhexidine, hub disinfection, dressing integrity). Removing all lines or routine antibiotics are unsafe and inappropriate.',
    wiki: 'Central_line-associated_bloodstream_infection',
    testplan: 'Management of Care'
  },
  {
    id: 121,
    status: 'approved',
    category: 'Management of Care',
    type: 'sata',
    question: 'Which tasks may be delegated to an experienced UAP? Select all that apply.',
    options: [
      'Measure and record intake and output for a stable client',
      'Help a stable client with a meal tray',
      'Obtain a routine blood pressure on a stable preoperative client',
      'Teach a client about a new low-sodium diet',
      'Assess wound healing at a surgical site'
    ],
    answers: [0, 1, 2],
    rationale: 'UAP can perform routine, standardized tasks on stable clients. Teaching and assessment require licensed nursing judgment and cannot be delegated.',
    wiki: 'Nurse_aide',
    testplan: 'Management of Care'
  },
  {
    id: 122,
    status: 'approved',
    category: 'Management of Care',
    type: 'sata',
    question: 'Which findings indicate a client is ready for discharge after a hip replacement? Select all that apply.',
    options: [
      'Pain is controlled with oral analgesics',
      'The client demonstrates correct use of the assistive device',
      'The client has been afebrile for 24 hours and is voiding independently',
      'The client states that family will manage all medications without teaching',
      'The client still requires intravenous opioids every 4 hours'
    ],
    answers: [0, 1, 2],
    rationale: 'Discharge readiness includes pain controlled on oral medication, safe mobility, stable vital signs and elimination, and understanding of the regimen. Dependence on IV opioids or lack of medication teaching indicates the client is not ready.',
    wiki: 'Hospital_discharge',
    testplan: 'Management of Care'
  },
  {
    id: 123,
    status: 'approved',
    category: 'Management of Care',
    question: 'Which practice best reduces errors during transitions of care?',
    options: [
      'Using a standardized handoff tool with read-back of verbal orders',
      'Assembling a binder of the client’s paperwork for the receiving nurse',
      'Relying on the receiving nurse to review the chart after arrival',
      'Giving handoff at the nurses’ station so others can overhear'
    ],
    answer: 0,
    rationale: 'Standardized formats (such as SBAR), opportunity to ask questions, and read-back of verbal orders reduce miscommunication. Paper-heavy handoffs, interruptions, and passive chart review are associated with more errors.',
    wiki: 'Handoff',
    testplan: 'Management of Care'
  },
  {
    id: 173,
    status: 'approved',
    priority: true,
    category: 'Management of Care',
    testplan: 'Management of Care',
    question: 'A nurse is caring for four clients. Which client should the nurse assess first?',
    options: [
      'A client 2 hours after repair of an abdominal aortic aneurysm whose blood pressure has fallen to 88/54 mm Hg and pulse is 118/min',
      'A client with pneumonia who asks for a glass of water after coughing',
      'A client scheduled for discharge who still needs teaching on a new anticoagulant',
      'A client with diabetes whose blood glucose is 180 mg/dL before lunch'
    ],
    answer: 0,
    rationale: 'Falling blood pressure with tachycardia after major vascular surgery suggests hemorrhage or a leaking graft and is life-threatening. Coughing, routine teaching, and a mildly elevated glucose are lower-priority needs.',
    wiki: 'Abdominal_aortic_aneurysm'
  },
  {
    id: 174,
    status: 'approved',
    priority: true,
    category: 'Management of Care',
    testplan: 'Management of Care',
    question: 'A nurse on a medical-surgical unit has four clients. Which client should the nurse see first?',
    options: [
      'A client with a tracheostomy whose oxygen saturation is falling and whose secretions have increased',
      'A client who rates a headache 5/10 and requests an analgesic',
      'A client who needs assistance ambulating to the bathroom',
      'A client whose family is waiting for an update on the plan of care'
    ],
    answer: 0,
    rationale: 'A falling oxygen saturation in a client with a tracheostomy indicates a threatened airway, which is the highest priority. Pain, toileting, and family updates can wait.',
    wiki: 'Tracheotomy'
  },
  {
    id: 175,
    status: 'approved',
    category: 'Management of Care',
    testplan: 'Management of Care',
    question: 'A registered nurse is assigning care for four clients. Which client should the RN care for personally rather than assign to the licensed practical nurse (LPN)?',
    options: [
      'A client whose condition is unstable and who is receiving a newly started blood transfusion',
      'A client with stable vital signs who needs oral medications administered',
      'A client who needs a scheduled dressing change on a healing wound',
      'A client who needs assistance with a morning bath'
    ],
    answer: 0,
    rationale: 'The RN retains the unstable client and the initiation of blood products, which require ongoing assessment and monitoring beyond the LPN scope. Routine oral medications, a stable dressing change, and bathing can be assigned to the LPN or assistive personnel.',
    wiki: 'Licensed_practical_nurse'
  }
];
