/* Fundamentals questions — source for the built question bank.

   Add or edit items here, then run `npm run build` to regenerate
   dist/questions.js. `status` controls what ships:
     approved  included in the game
     pending   included only in preview builds
     rejected  excluded from every build

   This file is build-only. Do not add it to index.html. */

const TOPIC_QUESTIONS = [
  {
    id: 1,
    status: 'approved',
    category: 'Fundamentals',
    question: "A nurse is assessing a client's vital signs. Which blood pressure reading is within the normal range for an adult?",
    options: ['90/60 mm Hg', '118/76 mm Hg', '142/92 mm Hg', '168/104 mm Hg'],
    answer: 1,
    rationale: 'Normal adult blood pressure is less than 120/80 mm Hg, so 118/76 is the normal finding. 142/92 and 168/104 are stage 2 hypertension (180/120 or higher is a hypertensive crisis), and 90/60 may indicate hypotension.',
    wiki: 'Blood_pressure'
  },
  {
    id: 2,
    status: 'approved',
    category: 'Fundamentals',
    question: 'Which action demonstrates correct use of an alcohol-based hand sanitizer?',
    options: [
      'Rub hands together briefly for 5 seconds',
      'Apply sanitizer and rub until dry for about 20 seconds',
      'Rinse hands with water immediately after applying',
      'Use gloves instead of performing hand hygiene'
    ],
    answer: 1,
    rationale: 'Alcohol-based sanitizer should be rubbed over all surfaces of the hands for about 20 seconds until dry. When hands are visibly soiled, wash with soap and water for 40–60 seconds instead.',
    wiki: 'Hand_hygiene'
  },
  {
    id: 3,
    status: 'approved',
    category: 'Fundamentals',
    question: 'Which formula is correct for calculating body mass index (BMI)?',
    options: [
      'weight (kg) ÷ height (m)²',
      'height (m)² ÷ weight (kg)',
      'weight (kg) × height (m)',
      'weight (lb) ÷ height (in)'
    ],
    answer: 0,
    rationale: 'BMI = weight in kilograms divided by height in meters squared (kg/m²). The alternative imperial formula is weight (lb) ÷ height (in)² × 703.',
    wiki: 'Body_mass_index'
  },
  {
    id: 4,
    status: 'approved',
    category: 'Fundamentals',
    question: 'When caring for a client with an indwelling urinary catheter, which action is correct?',
    options: [
      'Empty the drainage bag only when it is completely full',
      'Keep the drainage bag below the level of the bladder',
      'Irrigate the catheter daily with normal saline',
      'Disconnect the catheter so the client can walk freely'
    ],
    answer: 1,
    rationale: 'The drainage bag must remain below bladder level to prevent backflow of urine and reduce infection risk. Routine irrigation is not recommended, and the bag should be emptied per facility policy, typically when it is about half to three-quarters full.',
    wiki: 'Urinary_catheter'
  },
  {
    id: 5,
    status: 'approved',
    category: 'Fundamentals',
    question: 'A client’s temperature is 38.5°C (101.3°F). The nurse documents this finding as:',
    options: ['Normal', 'Low-grade fever', 'Fever', 'Hypothermia'],
    answer: 2,
    rationale: 'A normal temperature is roughly 36–37.5°C (97–99.5°F). A temperature of 38.5°C (101.3°F) is a fever and may warrant further assessment and intervention.',
    wiki: 'Human_body_temperature'
  },
  {
    id: 29,
    status: 'approved',
    category: 'Fundamentals',
    type: 'sata',
    question: 'Which findings are consistent with a surgical site infection? Select all that apply.',
    options: [
      'Redness and warmth around the incision',
      'Purulent drainage from the wound',
      'Temperature of 38.2°C (100.8°F)',
      'A small amount of clear serous drainage on day 1',
      'Increasing pain and tenderness at the site'
    ],
    answers: [0, 1, 2, 4],
    rationale: 'Redness, warmth, purulent drainage, fever, and increasing pain are classic signs of infection. A small amount of clear serous drainage in the first day is a normal healing finding.',
    wiki: 'Surgical_site_infection'
  },
  {
    id: 30,
    status: 'approved',
    category: 'Fundamentals',
    question: 'When transferring a client from a bed to a chair, which action best protects the nurse from injury?',
    options: [
      'Bend at the waist and lift using the back muscles',
      'Use a lift device or extra assistance and keep the load close to the body',
      'Twist the torso while lifting to save time',
      'Lift alone as quickly as possible'
    ],
    answer: 1,
    rationale: 'Use mechanical aids and additional staff when needed, keep the load close, and avoid bending or twisting. Safe patient handling policies exist to prevent caregiver injury.',
    wiki: 'Nursing'
  },
  {
    id: 31,
    status: 'approved',
    category: 'Fundamentals',
    question: 'After administering a medication, when should the nurse document it in the client record?',
    options: [
      'Immediately after giving the medication',
      'At the end of the shift, from memory',
      'Before the medication is administered',
      'Only if the client reports an effect'
    ],
    answer: 0,
    rationale: 'Medication administration should be documented promptly and accurately after it occurs. Charting before administration is inaccurate, and relying on memory risks errors.',
    wiki: 'Electronic_health_record'
  },
  {
    id: 124,
    status: 'approved',
    category: 'Fundamentals',
    question: 'A client is admitted with Clostridioides difficile infection. Which hand hygiene method should the nurse use after providing care?',
    options: [
      'Wash hands with soap and water',
      'Use alcohol-based hand rub because it is faster',
      'Wear gloves only, with no hand hygiene',
      'Sanitize gloves after removing them'
    ],
    answer: 0,
    rationale: 'C. difficile forms spores that alcohol does not kill, so soap-and-water washing is required. Gloves are used for care but do not replace hand hygiene.',
    wiki: 'Clostridioides_difficile_infection',
    testplan: 'Safety and Infection Prevention and Control'
  },
  {
    id: 125,
    status: 'approved',
    category: 'Fundamentals',
    question: 'A client with chronic cough is suspected of having active pulmonary tuberculosis. Which precautions should the nurse implement?',
    options: [
      'Airborne precautions with a fit-tested N95 respirator in a negative-pressure room',
      'Droplet precautions with a surgical mask at 3 feet',
      'Contact precautions with gown and gloves only',
      'Standard precautions only until the diagnosis is confirmed'
    ],
    answer: 0,
    rationale: 'Tuberculosis spreads by droplet nuclei and requires airborne precautions: N95 or PAPR respirators, a negative-pressure room, and a door closed. Droplet or contact precautions alone are insufficient.',
    wiki: 'Airborne_transmission',
    testplan: 'Safety and Infection Prevention and Control'
  },
  {
    id: 126,
    status: 'approved',
    category: 'Fundamentals',
    question: 'A nurse discovers a small trash-can fire in a client’s room. What is the nurse’s first action?',
    options: [
      'Remove the client and others from the immediate area',
      'Open the windows to ventilate the smoke',
      'Retrieve a fire extinguisher from another unit',
      'Call the fire department before leaving the room'
    ],
    answer: 0,
    rationale: 'Following RACE, Rescue comes first: remove people from danger. Then Alarm, Contain (close doors, do not open windows), and Extinguish with an appropriate extinguisher using PASS.',
    wiki: 'Fire_safety',
    testplan: 'Safety and Infection Prevention and Control'
  },
  {
    id: 127,
    status: 'approved',
    category: 'Fundamentals',
    question: 'A nurse sustains a needlestick from a client whose serostatus is unknown. What is the appropriate first action?',
    options: [
      'Wash the site with soap and water, then report it and follow the exposure protocol',
      'Wait for the client’s laboratory results before reporting',
      'Squeeze the wound to express blood and leave it uncovered',
      'Finish the shift and report the injury at handoff'
    ],
    answer: 0,
    rationale: 'Wash the wound (without squeezing aggressively), report immediately, and begin source-patient testing and post-exposure evaluation promptly, because interventions such as HIV prophylaxis are time-sensitive.',
    wiki: 'Needlestick_injury',
    testplan: 'Safety and Infection Prevention and Control'
  },
  {
    id: 128,
    status: 'approved',
    category: 'Fundamentals',
    question: 'A client in wrist restraints reports numbness, and the hand is cool and pale. What should the nurse do first?',
    options: [
      'Remove the restraint, assess circulation and sensation, and notify the provider',
      'Tighten the restraint so the client cannot pull against it',
      'Document that the client is complaining of discomfort',
      'Apply a warm compress while leaving the restraint in place'
    ],
    answer: 0,
    rationale: 'Coolness, pallor, and numbness indicate vascular or nerve compromise. The restraint must be released and circulation assessed at once; CMS requires that a restrained client be released and have range-of-motion and circulation checks at least every 2 hours, and restraints are used only when less restrictive alternatives have failed.',
    wiki: 'Physical_restraint',
    testplan: 'Safety and Infection Prevention and Control'
  },
  {
    id: 146,
    status: 'approved',
    category: 'Fundamentals',
    question: 'Before sending a client for an MRI with contrast, which action is the nurse’s priority?',
    options: [
      'Confirm the client has no MRI-incompatible implants, devices, or metal in the body',
      'Restrict the client’s oral fluids for 12 hours beforehand',
      'Give a test dose of antibiotics',
      'Place the client in the prone position for transport'
    ],
    answer: 0,
    rationale: 'The strong magnetic field can move or heat ferromagnetic objects and disable devices, so screening for pacemakers, clips, joints, and metal fragments is the critical safety check. Contrast studies may also require kidney function review.',
    wiki: 'Magnetic_resonance_imaging',
    testplan: 'Reduction of Risk Potential'
  },
  {
    id: 147,
    status: 'approved',
    category: 'Fundamentals',
    question: 'After a percutaneous kidney biopsy, which finding is most important to report immediately?',
    options: [
      'Bright red blood in the urine with a falling blood pressure',
      'Soreness at the biopsy site',
      'A temperature of 37.2°C (99°F)',
      'Mild tenderness at the flank'
    ],
    answer: 0,
    rationale: 'Gross hematuria with hemodynamic change suggests bleeding from the highly vascular kidney and requires urgent evaluation. Expected findings are mild site soreness and small amounts of microscopic blood.',
    wiki: 'Kidney_biopsy',
    testplan: 'Reduction of Risk Potential'
  },
  {
    id: 148,
    status: 'approved',
    category: 'Fundamentals',
    question: 'A 12-lead ECG shows ST-segment elevation in leads II, III, and aVF. The nurse interprets this as:',
    options: [
      'An inferior wall myocardial infarction',
      'A lateral wall myocardial infarction',
      'A left bundle branch block',
      'A normal variant'
    ],
    answer: 0,
    rationale: 'Leads II, III, and aVF look at the inferior wall, usually supplied by the right coronary artery. Lateral changes appear in I, aVL, V5, and V6; new ST elevation is an emergency.',
    wiki: 'Electrocardiography',
    testplan: 'Reduction of Risk Potential'
  },
  {
    id: 149,
    status: 'approved',
    category: 'Fundamentals',
    testplan: 'Basic Care and Comfort',
    question: 'A bedbound client is at risk for pressure injury. Which repositioning plan is most appropriate?',
    options: [
      'Reposition at least every 2 hours, adjusted to the skin assessment and support surface',
      'Reposition once per shift to limit disturbance',
      'Reposition only when the client asks',
      'Massage bony prominences vigorously instead of repositioning'
    ],
    answer: 0,
    rationale: 'Pressure is relieved by regular repositioning, commonly at least every 2 hours and individualized to the skin assessment and support surface. Massaging bony areas can damage tissue and does not relieve pressure.',
    wiki: 'Pressure_ulcer'
  },
  {
    id: 150,
    status: 'approved',
    category: 'Fundamentals',
    testplan: 'Basic Care and Comfort',
    question: 'A client receiving continuous tube feedings is at risk for aspiration. Which intervention reduces this risk?',
    options: [
      'Keep the head of the bed flat',
      'Elevate the head of the bed to 30 to 45 degrees during feeding and for at least 30 minutes afterward',
      'Lay the client on the right side only',
      'Hold the feeding until the client is fully asleep'
    ],
    answer: 1,
    rationale: 'Elevating the head of the bed reduces reflux and aspiration of feeding material. Lying flat increases the risk, and feeding a sleeping client removes protective swallowing and cough reflexes.',
    wiki: 'Enteral_nutrition'
  },
  {
    id: 151,
    status: 'approved',
    category: 'Fundamentals',
    testplan: 'Basic Care and Comfort',
    question: 'When providing perineal care to a female client, which technique prevents introducing bacteria into the urinary tract?',
    options: [
      'Cleanse from front to back, away from the urinary meatus',
      'Cleanse from back to front, toward the urinary meatus',
      'Scrub the perineum vigorously with a dry washcloth',
      'Use the same wipe repeatedly across the entire area'
    ],
    answer: 0,
    rationale: 'Cleansing from front to back moves contamination away from the urethra and vagina. Wiping back to front carries fecal bacteria toward the urinary meatus.',
    wiki: 'Personal_hygiene'
  },
  {
    id: 152,
    status: 'approved',
    category: 'Fundamentals',
    testplan: 'Basic Care and Comfort',
    question: 'A client has a fever of 39°C (102.2°F) and is shivering. Which comfort measure is most appropriate?',
    options: [
      'Bundle the client in extra blankets to prevent chills',
      'Apply ice packs to the neck and axilla until the temperature drops',
      'Use alcohol rubs over the entire body',
      'Remove excess blankets and provide a light covering'
    ],
    answer: 3,
    rationale: 'Removing excess covers allows heat loss while preventing a chill. Alcohol rubs can be absorbed through the skin, and ice packs can trigger shivering that raises body temperature.',
    wiki: 'Fever'
  },
  {
    id: 153,
    status: 'approved',
    category: 'Fundamentals',
    testplan: 'Basic Care and Comfort',
    question: 'A hospitalized client reports being unable to sleep because of frequent interruptions. Which nursing action best promotes rest?',
    options: [
      'Schedule routine care at night to keep the client active',
      'Cluster care and plan uninterrupted rest periods',
      'Wake the client every hour to check vital signs without exception',
      'Keep room lights bright and the television on throughout the night'
    ],
    answer: 1,
    rationale: 'Clustering care reduces interruptions and supports sleep. Waking clients on a fixed schedule and bright lighting both disrupt the normal sleep cycle.',
    wiki: 'Sleep_hygiene'
  },
  {
    id: 154,
    status: 'approved',
    category: 'Fundamentals',
    testplan: 'Basic Care and Comfort',
    question: 'The nurse must change the linens on an occupied bed. Which technique is correct?',
    options: [
      'Remove all linens at once while the client is still in bed',
      'Move the client to the opposite side in stages, changing one half of the bed at a time',
      'Leave the client on the bed and change only the top sheet',
      'Ask the client to stand while the bed is changed'
    ],
    answer: 1,
    rationale: 'The occupied-bed change keeps the client safe and covered by working one half of the bed at a time, rolling the client across it in stages. Leaving the client to change only the top sheet does not replace the soiled linens.',
    wiki: 'Hospital_bed'
  },
  {
    id: 155,
    status: 'approved',
    category: 'Fundamentals',
    testplan: 'Basic Care and Comfort',
    question: 'A client on bedrest for three days is about to stand for the first time. Which action reduces the risk of orthostatic hypotension?',
    options: [
      'Stand up quickly to test balance',
      'Have the client sit on the edge of the bed for several minutes before standing',
      'Keep the client lying flat for two hours before any mobility',
      'Allow the client to walk unassisted on the first attempt'
    ],
    answer: 1,
    rationale: 'Sitting at the edge of the bed allows blood pressure to adjust before the client stands. Rapid position changes and unassisted first attempts increase the risk of fainting and falls.',
    wiki: 'Orthostatic_hypotension'
  },
  {
    id: 156,
    status: 'approved',
    category: 'Fundamentals',
    testplan: 'Basic Care and Comfort',
    question: 'A client with dysphagia is about to eat. Which positioning is most appropriate?',
    options: [
      'Feed the client lying flat to ease swallowing',
      'Keep the client upright at about 90 degrees during meals and for 30 minutes afterward',
      'Offer thin liquids in large amounts to maintain hydration',
      'Allow the client to talk during the meal to reduce fatigue'
    ],
    answer: 1,
    rationale: 'Upright positioning uses gravity to move food safely toward the stomach and lowers the risk of aspiration. Lying flat and talking during the meal both increase that risk.',
    wiki: 'Dysphagia'
  },
  {
    id: 157,
    status: 'approved',
    category: 'Fundamentals',
    testplan: 'Basic Care and Comfort',
    question: 'A client has dry, itchy skin. Which skin-care action is most effective?',
    options: [
      'Apply lotion to dry skin before bathing',
      'Use hot water and a harsh soap for every bath',
      'Apply an emollient to slightly damp skin after bathing',
      'Rub the skin vigorously with an alcohol-based lotion'
    ],
    answer: 2,
    rationale: 'Emollients applied to slightly damp skin trap moisture and reduce itching. Hot water and harsh soaps strip natural oils, and alcohol-based products further dry the skin.',
    wiki: 'Xerosis'
  },
  {
    id: 158,
    status: 'approved',
    category: 'Fundamentals',
    testplan: 'Basic Care and Comfort',
    question: 'Which foot-care instruction is most appropriate for a client with diabetes?',
    options: [
      'Soak the feet in hot water for 30 minutes daily',
      'Inspect the feet daily and keep the skin dry between the toes',
      'Apply a heating pad at a high setting to relieve numbness',
      'Trim calluses with a razor'
    ],
    answer: 1,
    rationale: 'Daily inspection detects small injuries before they become ulcers, which neuropathy can hide. Heat can cause burns the client cannot feel, and razors can cause injuries that heal slowly.',
    wiki: 'Diabetic_foot'
  },
  {
    id: 48,
    status: 'approved',
    category: 'Fundamentals',
    testplan: 'Safety and Infection Prevention and Control',
    question: 'A client has methicillin-resistant Staphylococcus aureus (MRSA) in a wound. Which intervention is most important to prevent transmission to others?',
    options: [
      'Use contact precautions and perform hand hygiene before and after care',
      'Keep the door closed and wear an N95 respirator at all times',
      'Place the client in a room with a client who has a urinary tract infection',
      'Wear only a gown, because gloves are not needed for wound care'
    ],
    answer: 0,
    rationale: 'MRSA is transmitted by direct and indirect contact, so contact precautions (gloves and gown) plus hand hygiene are standard. An N95 and a closed door are airborne precautions and are not required for MRSA, and gloves are always needed during wound care.',
    wiki: 'Methicillin-resistant_Staphylococcus_aureus'
  }
];
