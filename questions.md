# Question Bank — Coverage Assessment & Answer Review

Two things live here:

1. **Coverage** — how the bank maps to the NCLEX-RN test plan, what the targets are, and what was added to hit them.
2. **Answer review** — existing questions whose stated correct answer or rationale I disagree with (or that are defensible but fragile), with the reasoning and the action taken.

Source for the targets: the NCLEX-RN test plan client-needs categories (percentages of the exam).
Reference: <https://en.wikipedia.org/wiki/National_Council_Licensure_Examination>

---

## 1. Coverage targets

> **Correction (this pass):** the ranges in the earlier version of this section were wrong. They were not taken from any NCSBN plan and I labeled them "official" without checking. The targets below come from the 2026 NCLEX-RN Test Plan, effective April 2026 (`docs/2026_RN_Test Plan_English-F.pdf`, "Distribution of Content" table). Eight subcategories, not seven: Physiological Integrity is split into Basic Care and Comfort and the other categories.

The eight subcategories and the share of the exam each carries (2026 plan):

| NCLEX-RN 2026 area | Target range |
|---|---|
| Management of Care | 15–21% |
| Safety and Infection Prevention and Control | 10–16% |
| Health Promotion and Maintenance | 6–12% |
| Psychosocial Integrity | 6–12% |
| Basic Care and Comfort | 6–12% |
| Pharmacological and Parenteral Therapies | 13–19% |
| Reduction of Risk Potential | 9–15% |
| Physiological Adaptation | 11–17% |

Secondary targets I set for the bank itself:

- **Item type mix** — at least 8% select-all-that-apply (SATA), since SATA is a signature NCLEX format.
- **Every question** carries a rationale and a Wikipedia reference.
- **≥3 questions per content category** so a category is never a one-question cameo.
- **Bank size** large enough that a 10-question round can sample several areas.

---

## 2. Coverage before and after

Before: **67 questions**. After adding **48**: **115 questions**, **13 content categories**, **11 SATA (9.6%)**.

| Area | Before | Before % | Status | Added | After | After % | Target |
|---|---|---|---|---|---|---|---|
| Management of Care | 3 | 4.5% | **under** | +23 | 26 | 22.6% | 17–23 ✓ |
| Safety and Infection Control | 9 | 13.4% | ok | +5 | 14 | 12.2% | 9–15 ✓ |
| Health Promotion and Maintenance | 3 | 4.5% | **under** | +8 | 11 | 9.6% | 6–12 ✓ |
| Psychosocial Integrity | 6 | 9.0% | ok | +5 | 11 | 9.6% | 6–12 ✓ |
| Pharmacological and Parenteral Therapies | 14 | 20.9% | **over** | +4 | 18 | 15.7% | 12–18 ✓ |
| Reduction of Risk Potential | 11 | 16.4% | **over** | +3 | 14 | 12.2% | 9–15 ✓ |
| Physiological Adaptation | 21 | 31.3% | **over** | +0 | 21 | 18.3% | 11–19 ✓ |

All seven areas are now inside their official ranges. The live view of this table is the **"NCLEX-RN Test Plan Coverage"** card in the admin panel — the shaded band is the target range, the marker is the bank's actual share, and the chip reads `In range`, `Under target`, or `Over target`. It updates as you add or delete questions.

### What the gaps were

- **Management of Care was the headline problem.** It is the single largest block on the real exam (17–23%) and the bank had 3 questions (4.5%) — prioritization, delegation, scope of practice, handoff, documentation, consent, advance directives, ethics, and quality improvement were essentially untested. Added 23 questions (ids 101–123), including a new **Management of Care** category so it is also selectable as a study focus.
- **Health Promotion and Maintenance** had 3 questions (4.5%): screening, growth and development, nutrition, exercise, and preconception care were missing. Added 8 (ids 129–136) plus a **Health Promotion** category.
- **Physiological Adaptation was 31.3%** — nearly double its ceiling. Rather than delete good questions, this was corrected by dilution: the new items elsewhere pull it to 18.3%.
- **Pharmacology and Reduction of Risk Potential** were modestly over; both are back inside their bands.
- **SATA** went from 9 to 11 items (9.6%), clearing the 8% floor.

### Where the new questions came from

Management of Care (23): prioritization/airway, UAP and LPN delegation, float-nurse assignment, chain of command, SBAR, informed consent, durable power of attorney, advance-directive conflict, medication-error response, incident report vs. chart, impaired-provider escalation, mandatory abuse reporting, refusal of blood products, nursing-process planning and evaluation, post-thyroidectomy airway, CLABSI bundle audit, discharge readiness, and standardized handoff.
Safety and Infection Control (5): C. difficile hand hygiene, TB airborne precautions, RACE fire response, needlestick management, restraint circulatory compromise.
Health Promotion (8): colorectal and breast screening ages, folic acid, activity guidelines, live-vaccine contraindication, toddler autonomy, iron absorption, non-expected aging findings.
Psychosocial Integrity (5): therapeutic communication with grief, responding to hallucinations, cultural eye contact, expected grief vs. depression, denial in alcohol use disorder.
Pharmacology (4): high-alert double checks, two dosage calculations, IV drip-rate calculation.
Reduction of Risk Potential (3): MRI safety screening, post–renal biopsy bleeding, ECG lead localization.

---

## 3. Answer review — where I disagree with existing questions

Legend: **Fixed** = I changed the bank. **Kept (noted)** = I believe the answer is right but the item is fragile; flagged for awareness.

### Fixed

**Q1 — "Which blood pressure reading is normal?" → answer was 120/80.**
Disagree as written. Current ACC/AHA guidance defines normal as *less than* 120/80, so 120/80 is the boundary, not a normal value, and 140/90 was labeled wrong while being stage 2 rather than stage 1 in the rationale.
**Fixed:** options are now 90/60, **118/76**, 142/92, 168/104, and the rationale uses the correct stage boundaries.

**Q20 — Early deceleration.**
The stem said the rate "returns to baseline once the contraction ends," which is the textbook description of a *late* deceleration; an early deceleration returns to baseline *with* the end of the contraction. As written, the item could be argued both ways.
**Fixed:** the stem now describes the mirroring pattern explicitly (falls with onset, nadir at peak, returns as the contraction ends).

**Q49 — "Hallucinations and seizures" labeled delirium tremens.**
Disagree. DT requires **altered sensorium plus autonomic instability**; hallucinations with a clear sensorium is alcoholic hallucinosis, and withdrawal seizures can occur without DT. The original option set also made "Wernicke encephalopathy" a throwaway.
**Fixed:** the stem now places the client 72 hours out with confusion, diaphoresis, and tachycardia, and the distractors include alcoholic hallucinosis so the discrimination is the real teaching point.

**Q62 — "Which IV solution is isotonic?" with D5W as a wrong answer.**
Technically ambiguous. D5W *is* isotonic in the bag; it only behaves as hypotonic after the dextrose is metabolized, and the original option ("5% dextrose in water after metabolism") telegraphed the exception mid-answer.
**Fixed:** options are 0.9% NaCl, 0.45% NaCl, 3% NaCl, and D5W-after-metabolism, with a rationale that states both the container and physiologic distinctions.

**Q42 — Late decelerations: first action included "administer oxygen."**
Outdated. Maternal hyperoxia is no longer routinely recommended for nonreassuring FHR patterns; repositioning off the back, stopping oxytocin, and an IV fluid bolus are the evidence-based first steps.
**Fixed:** the answer is now "reposition to a lateral position, discontinue any oxytocin, notify the provider," and the rationale explains why oxygen is not routine.

**Q24 — Croup: "provide humidified oxygen."**
Routine cool mist/humidified oxygen has weak supporting evidence and can agitate the child; the effective measures are calm upright positioning, minimizing distress, and nebulized epinephrine for moderate-to-severe stridor.
**Fixed:** rewritten around keeping the child calm and upright and preparing nebulized epinephrine, with the evidence note in the rationale.

**Q27 — Lithium "therapeutic range approximately 0.5–1.5 mEq/L."**
Too coarse. Acute mania is commonly 0.8–1.2 (up to 1.5), maintenance is often 0.6–1.0, and toxicity risk climbs above 1.5 — quoting one wide band invites a client being run too hot.
**Fixed:** rationale now gives acute, maintenance, and toxicity thresholds, plus renal and thyroid monitoring.

**Q47 — "Use a rear-facing car seat" for a 2-year-old.**
Correct in spirit but stated as an absolute; current guidance is rear-facing *until the seat's own height/weight limit*, which for many 2-year-olds is still rear-facing but is not a flat rule.
**Fixed:** option now reads "until the seat's height or weight limit is reached."

**Q31 — typo** ("Only if the client reports **a** effect") — corrected to "an effect."

### Kept, but flagged

**Q16 — Boggy, right-displaced fundus with heavy bleeding: answer is fundal massage.**
Many test banks argue the priority is emptying the bladder, since a *displaced* fundus specifically signals distention. I kept massage: with a pad saturated in 30 minutes, atony is the immediate threat, and the rationale now notes the bladder should also be emptied. **If your prep source teaches "assist to void" first, expect a discrepancy here.**

**Q9 — "Complete the entire antibiotic course to prevent resistance."**
Genuinely contested in the literature (Llewelyn et al., *BMJ* 2017 argue the longest tolerated course drives resistance). NCLEX-style exams still test adherence, so it stays — but it is a good example of a "right for the test, debated in practice" item.

**Q10 — Ventrogluteal as preferred IM site in adults.**
Correct as "preferred," but the deltoid is acceptable for small volumes (vaccines ≤1 mL) and vastus lateralis is preferred in infants. The distractor wording ("outer thigh in **all** adults") is what makes it defensible.

**Q38 — Moisture-retentive dressing for a stage 2 pressure injury.**
Right principle, product-dependent in practice (foam vs. hydrocolloid hinges on exudate). Kept because the alternatives given are clearly wrong.

**Q44 — Newborn cord care, "keep clean and dry."**
Correct for high-resource settings; WHO recommends chlorhexidine cord care where neonatal mortality is high. Context-dependent, so noted rather than changed.

**Q55 — MAP goal ≥65 mm Hg in shock.**
Standard sepsis target, but clients with chronic hypertension may perfuse poorly at 65. Kept as the exam answer.

**Q61 — Excessive sweating listed as a hypokalemia risk.**
Sweat potassium losses are real but usually modest compared with diuretics, vomiting, and diarrhea. Kept because it is directionally correct and the distractor (potassium-sparing diuretics) is the actual concept.

### Guideline-version sensitivities

These are correct as written but move if the source guideline changes — worth re-checking periodically:

- **Q129** colorectal screening start age 45 (USPSTF 2021).
- **Q136** mammography start age 40 (USPSTF 2024); the ACS schedule differs, which is why the rationale tells the client to discuss personal risk.
- **Q132** live-attenuated vaccines deferred in pregnancy.

---

## 4. Integrity checks run on the bank

Scripted over all 115 questions:

- No duplicate question text; no duplicate ids.
- Every `answer`/`answers` index is within its option range.
- Every question has a category, rationale, Wikipedia title, and test-plan area.
- All 115 map to exactly one of the seven test-plan categories (sum = 100%).
- Dosage-calculation items re-verified by hand: Q143 → 4 mL, Q144 → 20 kg × 10 mg/kg = 200 mg, Q145 → 125 mL/hr × 20 gtt/mL ÷ 60 ≈ 42 gtt/min.

## 5. Remaining gaps / next coverage work

- **Fluid & Electrolytes and Oncology** have 4 and 3 items apiece; they are covered but thin under Physiological Adaptation.
- **Emergency Care** has 3 items; triage has only one question — consider a second mass-casualty triage item and a stroke/code-chest-pain activation item.
- **No priority-setting items using the four-client format** beyond Q101/Q119 — this format is heavily tested and worth 3–4 more.
- **Dosage calculation** is now 3 items; NCLEX includes a notable calculation load, so 6–8 would be a better target.
- **Item difficulty** is not yet tracked; adding a `difficulty` field would let the admin panel report easy/moderate/hard balance alongside the test-plan coverage.

---

## 6. Full accuracy review (all 115 items)

Every item was read against standard nursing and pharmacology references (ACC/AHA, USPSTF, CDC/ACIP, ACOG, ISMP, CMS restraint rules, AAP, and standard NCLEX-style content). I did not have live access to the guidelines themselves, so items that depend on a recent guideline version are marked **verify**.

### 6.1 Corrections made in this pass

| Item | Problem | Change |
|---|---|---|
| Q8 (regular insulin) | Rationale gave duration as 4–6 h. Humulin R is usually cited as about 5–8 h. | Rationale now says about 5–8 h. Options unchanged. |
| Q4 (catheter bag) | Rationale said empty "when about half full," which is stricter than most facility policies. | Rationale now says per facility policy, typically at half to three-quarters full. |
| Q121 (UAP delegation, select all) | "Apply warm compresses to a client’s hand as ordered" depends on state scope-of-practice rules, so it is not a safe "correct" item. | Option replaced with "Help a stable client with a meal tray." Answers unchanged. |
| Q128 (wrist restraints) | Rationale said restraints are "removed at least every 2 hours." CMS requires release and range-of-motion/circulation checks at least every 2 hours, which is not the same as removing the restraint. | Rationale reworded to match the CMS requirement. |
| Q137 (grief response) | Typo in rationale: "Silence and-presence." | Fixed. |
| Q37 (transfusion reaction) | Typo in rationale: "A acute." | Fixed. |
| Q144 (weight-based dose) | Wikipedia link "Mass_(mathematics)" is not a useful reference for body-weight conversion. | Link now points to "Mass." |
| 10 Wikipedia links | Checked live. These returned 404: Airborne_precautions, Central_line-associated_infection, Diphtheria,_tetanus,_and_pertussis_vaccine, Discharge_(nursing), Handoff_(healthcare), Institute_for_Safe_Medicine_Practices, Mass_(mathematics), Refusal_of_medical_treatment, SBAR_(communication), Therapeutic_communication. | Repointed to working articles: Airborne_transmission, Central_line-associated_bloodstream_infection, DTaP_vaccine, Hospital_discharge, Handoff, Institute_for_Safe_Medication_Practices, Mass, Informed_refusal, SBAR, Therapeutic_relationship. |

**Correction to my earlier review:** the Q1 entry in section 3 said 140/90 was "labeled wrong while being stage 2 rather than stage 1." That sentence was muddled. The accurate point is that 140/90 is stage 2 under current ACC/AHA categories, which the rationale now states.

### 6.2 Open issues: judgment calls I have not changed

These are items where I have a concern but the answer is defensible, or where changing it would be a content decision for you.

**Q62 — "Which IV solution is isotonic?"** *(ambiguous)*
D5W is isotonic in the bag. It becomes hypotonic only after the dextrose is metabolized. The distractor "Dextrose 5% in water after the dextrose is metabolized" is therefore an exception the question does not clearly rule out. Keeping the item as-is, but a sharper version would ask which solution stays in the intravascular space.

**Q23 — "Which vaccine is routinely administered at 2 months?"** *(stem too narrow)*
DTaP is correct, but several other vaccines are also given at 2 months (Hib, IPV, PCV, hepatitis B, rotavirus). The item stays correct because none of those are offered as options. A stem reading "Which of these vaccines is given at 2 months?" would be more precise.

**Q42 — Late decelerations: first action.** *(guidance varies)*
The rationale says routine maternal oxygen is no longer recommended unless the mother is hypoxemic. That reflects ACOG's position, but some institutional protocols still use oxygen as a first-line step. The correct answer (reposition, stop oxytocin, notify) holds either way. **Verify** against the facility's policy.

**Q111 — DNR with family requesting "do everything."** *(stem assumes incapacity)*
The answer depends on the client having made a valid advance directive. The stem says the client is "documented" as DNR but does not say whether the client is competent or has an advance directive. Adding "while the client is unresponsive" would remove the ambiguity.

**Q132 — Live vaccine deferral.** *(awkward rationale)*
The answer (pregnancy) is correct. The rationale line "pregnancy is also the reason rubella immunity is checked postpartum instead" is accurate but reads oddly. Suggest rewording to: "Rubella immunity is checked postpartum for women who were not already immune, and MMR is given after delivery."

**Q129 and Q136 — Screening start ages.** *(verify)*
Q129 (colorectal screening at 45) reflects USPSTF 2021. Q136 (mammography at 40) reflects USPSTF 2024. Both are current as of this review, but ACS and other bodies differ. Re-check the source every 2–3 years.

**Q16, Q9, Q10, Q44, Q55, Q61, Q38** — carried over from the section 3 "kept but flagged" list. No new issues beyond those already noted.

### 6.3 Items I checked and found correct

No change needed, with the calculation items re-derived by hand:

- **Dosage calculations:** Q143 (cefazolin 1 g from 500 mg/2 mL = 4 mL), Q144 (44 lb ÷ 2.2 = 20 kg × 10 mg/kg = 200 mg), Q145 (1000 mL ÷ 8 h = 125 mL/h × 20 gtt/mL ÷ 60 ≈ 42 gtt/min).
- **Test plan and SATA items:** SATA answer sets were checked so that every listed correct option is independently true and every distractor is independently false (e.g., Q33, Q39, Q51, Q54, Q61, Q68, Q121, Q122).
- **Core facts:** Q6 (warfarin/INR), Q7 (heparin/aPTT), Q14 (COPD O2 target 88–92%), Q15 (chest tube tidaling is expected), Q22 (MMR at 12–15 months), Q49 (delirium tremens timing and features), Q56 (anaphylaxis: IM epinephrine first), Q59 (peaked T waves in hyperkalemia), Q63 (ANC under 500 = severe neutropenia), Q125 (TB airborne precautions), Q126 (RACE: rescue first), Q128 (restraint neurovascular compromise).

### 6.3a Test plan realignment to the 2026 plan

- Targets updated to the 2026 ranges above. Section 2 of this file (the earlier before/after table) used the superseded ranges and is kept for history only.
- Added 10 Basic Care and Comfort items (ids 149–158): repositioning, tube-feeding positioning, perineal hygiene, fever comfort, sleep, occupied-bed change, orthostatic precautions, dysphagia positioning, dry skin, diabetic foot care.
- Renamed the subcategory "Safety and Infection Control" to "Safety and Infection Prevention and Control" to match the 2026 plan.
- Result (125 items): every area is inside its 2026 range. Management of Care 20.8%, Safety and Infection Prevention and Control 11.2%, Health Promotion and Maintenance 8.8%, Psychosocial Integrity 8.8%, Basic Care and Comfort 8.0%, Pharmacological and Parenteral Therapies 14.4%, Reduction of Risk Potential 11.2%, Physiological Adaptation 16.8%.
- Wikipedia links for the new items were checked live. One title (Bed making) was replaced with Hospital bed because the original returned 404.

### 6.4 Structural checks (scripted, after this pass)

- 115 items, no duplicate ids, no duplicate stems, no duplicate options within an item.
- Every answer index is in range; every SATA item has more than one correct answer; every single-answer item has exactly one.
- Every item has a rationale and a Wikipedia reference, and all references were checked live and resolve (200).
- Test-plan distribution still inside all seven official ranges.
- Note: question id 48 is not used. It is a gap, not an error, but the next item added should use it or the sequence can be renumbered.

### 6.5 Recommended next steps

1. Decide on Q62 and Q23 wording (small edits, but they change what a student is taught).
2. Verify the guideline-dependent items (Q42, Q129, Q136) against your preferred source before sharing widely.
3. Have a second clinician read the four-client priority items (Q101, Q102, Q119) and the delegation items (Q103–Q105, Q121), since those are the most judgment-dependent.

---

## 7. New content for game modes (this pass)

Items added for the Priority, Calculation, and Case Study modes, and for the Exam Simulator's coverage weighting. These are my own writing against standard references and have **not yet been reviewed by a clinician**.

| Ids / source | Used by | What was added |
|---|---|---|
| 159–163 (in `QUESTION_BANK`) | Calculation mode, coverage | Digoxin tablets (2 tablets), amoxicillin volume (10 mL), heparin pump rate (24 mL/hr), IV drip rate (42 gtt/min), weight-based pediatric dose (3.3 mL). Each answer was recomputed by hand. |
| `CASE_BANK` in `cases.js` | Case Study mode | Three client scenarios with three linked questions each: post-op hypovolemia or sepsis (`post_op`), heart failure admission (`heart_failure`), and a child with suspected epiglottitis (`pediatric_airway`). |
| `priority: true` flags in `questions/` | Priority mode | Derived into `PRIORITY_IDS` at build time from existing "first" or "immediate" items. |

Coverage after adding the five calculation items (130 items total): all eight 2026 areas remain inside their ranges. Pharmacological and Parenteral Therapies is 17.7% (range 13–19%).

**Limits to know about:**
- Priority mode is a filter over single-answer "first" items, not a true ranking task. A real ranking interaction would need a new item type.
- Exam Simulator draws 50 items from the main bank, weighted to the midpoint of each 2026 range, and excludes What-If items. Per-area accuracy is based on a small number of items.
- Case Study items are not in the main bank, so they don't count toward the coverage card.
- Confidence wager is off in the Exam Simulator, since that mode gives no feedback.

---

## 8. Review metadata (for the clinician review pass)

Each item carries a `status` field. The build uses it to decide what ships, and the admin panel can filter and flag items.

```js
status: 'approved'           // 'approved' (ships) | 'pending' (preview only) | 'rejected' (excluded)
```

- `approved` is the default when the field is omitted, so existing items keep working.
- `pending` appears in `npm run build:preview`, not in the normal build.
- `rejected` is dropped from every build.
- An optional `review` object can still record the clinician sign-off details:

```js
review: {
  reviewer: 'Name, RN, MSN',   // who checked the item
  date: '2026-06-01',          // when it was checked
  source: 'ACC/AHA 2025 hypertension guideline, section 4'
}
```

- Hypothetical and case-study items live in their own files (`hypotheticals.js`, `cases.js`). They do not use the `status` build filter.

### Status as of this pass

- 0 of 145 main-bank items are marked reviewed (all 145 are `status: 'approved'` but none has a clinician `review` record).
- 0 of 14 What-If items and 0 of 9 case-study items are marked reviewed.
- Items added in this pass (id 48 and ids 173–177, plus the earlier 159–172, the case study items, and the What-If items) are my own writing and need a clinician's check first.

## 9. Coverage changes in this pass

- Added nine items (ids 164–172) to the thin areas: Emergency Care (3), Oncology (3), and Fluids & Electrolytes (3, including two select-all items).
- Moved three items to keep Physiological Adaptation within its 2026 band (17% maximum): radiation skin care (168) to Basic Care and Comfort, and hypoglycemia (166) and fluid volume excess (172) to Reduction of Risk Potential.
- Result (139 items): every area is inside its 2026 range.

## 10. Coverage changes in this pass (priority, triage, safety additions)

Closed the remaining gaps flagged in §5 and the unused-id note in §6.4, without pushing any 2026 area out of range. Six items added:

| Id | Category | Test plan | Type | Topic |
|---|---|---|---|---|
| 48 | Fundamentals | Safety and Infection Prevention and Control | single | MRSA contact precautions (fills the unused-id gap) |
| 173 | Management of Care | Management of Care | single | Four-client priority — post–AAA-repair hemorrhage |
| 174 | Management of Care | Management of Care | single | Four-client priority — tracheostomy airway |
| 175 | Management of Care | Management of Care | single | Assignment — RN vs. LPN (unstable client + blood transfusion) |
| 176 | Emergency Care | Reduction of Risk Potential | single | Mass-casualty triage — red (immediate) |
| 177 | Gerontology | Safety and Infection Prevention and Control | SATA | Older-adult fall-risk factors |

- Items 173 and 174 are marked `priority: true`, so the build includes them in `PRIORITY_IDS` and the new four-client items appear in Priority mode. The assignment item (175) and triage item (176) are kept out to match the existing convention (only single-answer "first"/"immediate" items are listed there).
- Four-client priority items go from two (Q101, Q119) to four (adding Q173, Q174) — still short of the "3–4 more" goal, but the assignment item (175) also exercises prioritization.
- Mass-casualty triage now has two items: green (Q57) and red (Q176).

**Result (145 items):** all eight 2026 areas remain inside their ranges at this point in the bank history.

| Area | Items | Share | 2026 range |
|---|---|---|---|
| Management of Care | 29 | 20.0% | 15–21% ✓ |
| Safety and Infection Prevention and Control | 17 | 11.7% | 10–16% ✓ |
| Health Promotion and Maintenance | 11 | 7.6% | 6–12% ✓ |
| Psychosocial Integrity | 11 | 7.6% | 6–12% ✓ |
| Basic Care and Comfort | 11 | 7.6% | 6–12% ✓ |
| Pharmacological and Parenteral Therapies | 24 | 16.6% | 13–19% ✓ |
| Reduction of Risk Potential | 19 | 13.1% | 9–15% ✓ |
| Physiological Adaptation | 23 | 15.9% | 11–17% ✓ |

SATA is 14 of 145 (9.7%), clearing the 8% floor at this point in the bank history. `npm test` passes (79/79), and the scripted integrity checks (no duplicate ids, no duplicate options, in-range answers, rationale > 20 chars, wiki present) report zero issues.

## 11. Repeat reduction

Standard, What-If, Mixed, Priority, and Calculation modes now deal from a shuffled deck instead of re-shuffling the full pool every round. Consecutive rounds consume the next cards, and the deck reshuffles only after it is exhausted, so an item normally does not reappear until every item in that mode/category has been seen. The deck is tracked per mode, category, and weak-spot setting, and it resets when the bank changes. A round set to **All** still deals the whole pool, and a category smaller than the round length still repeats within the round.

## 12. Drug-interaction additions

Added seven Pharmacology items (178–184) covering grapefruit with simvastatin, sildenafil with nitrates, metronidazole and alcohol, NSAIDs with lithium, furosemide-associated hypokalemia with digoxin, lisinopril with spironolactone, and iron with levothyroxine. The items emphasize assessment, monitoring, and contacting the prescriber rather than independently changing therapy. Metronidazole teaching is explicitly framed as current product-label guidance because evidence for the classic disulfiram-like mechanism is debated.

The bank had 152 questions at this point. As requested, coverage of topics takes precedence over matching every official percentage range: Pharmacological and Parenteral Therapies was 31/152 (20.4%), above its 13–19% reference range; all eight client-needs areas had questions.

## 13. Case studies and triage

Added three linked case studies (nine questions total): suspected sepsis in an older adult, diabetic ketoacidosis, and postpartum hemorrhage. Added four mass-casualty START triage items (185–188) covering respiratory rate, perfusion, mental status, and the apneic-client airway-reposition step. Triage content is protocol-specific; follow local incident command and facility guidance.
