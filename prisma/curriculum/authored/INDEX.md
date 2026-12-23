# ANW Academy · Curriculum index (overnight build, 2026-12-22)

All 48 courses of the six schools are written: the herbal school's eight (101 fixed into a v3, 102 to 104 polished, 105 to 108 new) and all eight courses of each of the other five schools. Every course follows the approved 101 voice and format. Nothing is published, pushed, committed or loaded into the app; loading waits on Orel's yes.

## How to read these files
- **[ORELE: …]** a dose, ratio, measure, time, frequency, duration, potency, temperature, price or worked figure that Orel writes. No number was invented anywhere. Historical dates and published facts (for example the honey-under-one-year rule) are kept as facts and flagged.
- **[F]** needs faculty confirmation before publication. **[V]** means the writer checked that claim against a named published source during this build; it still carries [F].
- **[P]** a placeholder the founder fills (signature, regional crisis lines, fees, policies).
- Each course file ends with a **Faculty review checklist** listing its highest-risk claims, anything unchecked, and every departure from the spec.
- Sources: course specs come from the public repo `goobiegoods/anw-academy`, main branch, `prisma/curriculum/` (copied into `spec/`). The revamp bundle named in the handoff was not reachable, so the main-branch specs were used for every course. Herbal 101 keeps Orel's approved lesson list, which differs from the spec's 101 (Original Pharmacy, Doctrine of Signatures, Energetics, Chamomile, Elder, Nettles).
- Writers' rules: `WRITERS-BRIEF.md`. Raw writer notes: `DECISIONS-DRAFT.md`.

## Rules applied everywhere
- Michelle's voice: calm, plain, warm, every word counts; she is never named in the text (signature stays [P]).
- Referrals go to the person's own naturopath, herbalist (or homeopath, midwife, licensed mental health professional, as fits) or whoever they consider their medical provider. A sweep of all 48 files finds none of the banned words (pharmacist, doctor, pediatrician, clinician, prescriber, western medicine). "Physician" appears only as a historical fact about named people (Hahnemann, Sun Simiao, Osler and others) and in source titles.
- Emergencies say "call your local emergency number". Pregnancy, nursing, children and medication cautions are kept wherever they apply.
- Safety claims were checked against NCCIH, MSK About Herbs, EMA HMPC monographs, MedlinePlus, NIH ODS, LactMed, FDA, CDC and the NHS where possible.
- No health claim stronger than its sources; homeopathy's evidence and TCM's limits are stated plainly; no "detox" promises.

## Herbal 101 v3: every change from the approved v2
- Referral slips fixed: Lesson 03 "your doctor or pharmacist", Lesson 04 "ask your doctor", Lesson 06 "asking a doctor", and the checklist's "with a clinician". All now name the naturopath, herbalist or medical provider (checklist: faculty).
- Emergency wording: "seek medical help" became "call your local emergency number" (Lesson 03).
- Numbers turned into ORELE: dried and fresh herb per cup, steeping time, the observation window after a cup, how long to work with one herb before combining, bitter check times and starting amount, tincture maceration time, observation period and check-back interval, warm and cold oil infusion times, oil-to-wax ratio, patch-test wait.
- "Drink one cup" became "Drink it slowly" (no amount).
- Removed "which is why a few drops can be more than a whole cup of tea" (Lesson 05): at ordinary amounts it often is not true, and the Course 104 writer flagged it.
- "Ask permission of the land" became "Ask the owner's permission if the land is not yours."
- Nothing else in v2 changed.

## Referral slips fixed in 102 to 104
- 102: six bare "provider" referrals (Lessons 02, 03, 05, 06) now carry the full wording. Also fixed: a misdescribed ginkgo trial (it was a large trial with a small warfarin subgroup), a retracted 2013 DNA-barcoding study removed, and Gentian no longer called a narrow-window herb.
- 103: "the person's own provider" (Lessons 02, 06) now names the naturopath, herbalist or medical provider; a wrong cross-reference fixed.
- 104: two bare "provider" referrals fixed; Michelle was named in a heading and is no longer; added the missing infant-honey and garlic-in-oil botulism warnings; honey "best choice for children" limited to children over one year.
- Full change logs sit at the end of each of those three files.

## Decisions for Orel (most important first)
1. **Satchin Panda.** The functional spec makes him the lead figure across Course 104 and names him in 105, 106 and 108. A secondary source reports a 2026 misconduct inquiry and his planned departure from Salk, which he denies. The lessons name him only for published science. Keep featuring him, trim, or drop?
2. **Pregnancy lesson (Herbal 106 L04)** gives no amount or timing for any herb in pregnancy, on purpose, and sends every decision to the person's own midwife, naturopath or medical provider. Confirm.
3. **Homeopathy potency.** The school gives no potency or repetition guidance anywhere (one ORELE in 103 L06 asks for the school's position). Write it, or state that the school gives none.
4. **Spelling and script.** Lessons use British spelling, like the approved 101 (colour, programme, practise; some lesson titles changed: "Fibre", "Practised", "Repertorisation"). Several course titles kept the spec's US spelling. TCM uses traditional characters in 101 and 107, simplified in 102, 104 and 106. Pick one of each for the site, and check the fonts render Chinese.
5. **Regional placeholders [P].** Crisis line, domestic abuse line, eating-disorder helpline, poison control and adverse-reaction reporting body, per region the school enrols from.
6. **Legal examples.** Laws appear only as labelled examples, mostly US (California B&P 2053.5 and 2053.6 and 4937, HIPAA, FTC endorsement guides, CAN-SPAM) with some EU, UK and Australia. Counsel should review Herbal 108 L05, TCM 108 L03, Practice 101, 104, 105, 106, 107 and Entrepreneurship 102 to 107 before launch. Entrepreneurship 104 prints the CAN-SPAM opt-out deadline as a fact of law, and Practice 107 the WCAG contrast ratio as a published standard; keep or move to ORELE.
7. **Titles softened from the spec** so no title states a contested claim as fact or implies diagnosis, for example: Homeopathy 101 "Why a Respected Physician Quit Medicine" and "How Homeopathy Rose in Nineteenth-Century Medicine"; Homeopathy 102 "The Doctrine That Collides with Chemistry"; Homeopathy 108 L04 "Medical Providers" for "Physicians"; TCM 102 L06 "How the Pattern Guides Support"; TCM 105 "Reading the Tongue", "Reading the Pulse", "Asking Like a Classical Practitioner"; Functional 101 "Elimination Diets: A Careful Experiment" and "How the Second Brain Talks to the First"; Entrepreneurship 101 "Why New Wellness Practices Struggle" (the "most fail in year one" statistic is false per BLS data) and "The First Clients: A Repeatable System". The site's course descriptions should change to match. Approve or revert.
8. **School policies the writers set** (approve or change): never call prescribed care "suppressive" to a client (Homeopathy 102); no projecting qi into clients (TCM 107); no published testimonials describing health outcomes (Entrepreneurship 102); only people who asked go on an email list (Entrepreneurship 104); package refund rule (Entrepreneurship 103 L05); the school bars diagnosing or treating disease outright, stricter than California law (Practice 101); basic first aid such as helping someone use their own adrenaline auto-injector (Practice 106 L02).
9. **Sensitive content to confirm:** Homeopathy 107 L06 opens with a real 2009 Sydney manslaughter case (family unnamed); Homeopathy 107 includes the 2024 Australian review's low-certainty signals; Herbal 103 ginger in pregnancy, where NCCIH and MSK/EMA disagree; whether to print EMA children's age limits (Herbal 103).
10. **Herbs and figures writers added beyond the spec** (listed in each checklist), for example marshmallow, milky oat and black tea in Herbal 105, cramp bark and sage in 106, liquorice and milky oat in 107.

## For faculty
- Every [F] claim, starting with each course's checklist. The highest-risk items: red-flag and emergency lists (Herbal 102 L06, 106, 108 L06; Homeopathy 104; Practice 106), drug and herb interactions, pregnancy and children cautions, breathing-practice cautions (Functional 105 L04, unsourced), movement cautions (TCM 107 L03), and the mental health and self-harm paragraphs (Practice 102, 104, 107, 108).
- What each named teacher taught (Wood, Hoffmann, Gladstar, Weed, Moore, Bergner, Kent, Vithoulkas, Sankaran and others) is paraphrased, never invented as a quote, and is the least checked material.
- Classical Chinese citations need a reader of classical Chinese; homeopathy needs one chosen Organon translation.

## Still to do
- Orel fills the ORELE spots below and the [P] placeholders, and settles the decisions above.
- Faculty confirm the [F] claims.
- Load lessons into the app: only after Orel says yes. Nothing goes to main, and no branch is pushed without his approval.

## Course status

Every course below has six full lessons, a verification note and reflection per lesson, and a faculty review checklist at the end of its file. Every one passes the rule check: no banned referral words, no em dashes, every dose, measure, time and amount left as ORELE. Status of all: **Draft for Orel's review, not published, not loaded into the app.**

Totals: 48 courses, 288 lessons, about 312,449 words, 346 ORELE spots in lessons, 1089 [F] flags.


### School of Herbal Medicine

| Course | Title | File | Lessons | Words | ORELE | [F] |
|---|---|---|---|---|---|---|
| 101 | Introduction to Herbal Medicine | courses/herbal-101-introduction-v3.md | 6 | 3,153 | 14 | 12 |
| 102 | Herbal Safety and Responsible Use | courses/herbal-102-safety.md | 6 | 6,831 | 9 | 14 |
| 103 | Materia Medica I: The Foundational Herbs | courses/herbal-103-materia-medica-1.md | 6 | 7,063 | 13 | 14 |
| 104 | Herbal Preparations and the Home Apothecary | courses/herbal-104-apothecary.md | 6 | 6,954 | 23 | 17 |
| 105 | Herbal Energetics and Constitutional Assessment | courses/herbal-105-energetics.md | 6 | 6,143 | 7 | 14 |
| 106 | Herbs for Women's Wellness | courses/herbal-106-womens-wellness.md | 6 | 6,818 | 7 | 13 |
| 107 | Adaptogens & the Stress Response | courses/herbal-107-adaptogens.md | 6 | 6,601 | 9 | 14 |
| 108 | Clinical Herbal Practice | courses/herbal-108-clinical-practice.md | 6 | 5,961 | 11 | 29 |

### School of Homeopathic Studies

| Course | Title | File | Lessons | Words | ORELE | [F] |
|---|---|---|---|---|---|---|
| 101 | History of Homeopathy | courses/homeopathy-101-history.md | 6 | 6,445 | 0 | 14 |
| 102 | Core Homeopathic Philosophy | courses/homeopathy-102-philosophy.md | 6 | 6,282 | 3 | 14 |
| 103 | The Materia Medica Tradition | courses/homeopathy-103-materia-medica.md | 6 | 6,078 | 1 | 14 |
| 104 | The Art of Case-Taking | courses/homeopathy-104-case-taking.md | 6 | 5,874 | 3 | 34 |
| 105 | Repertory & Case Analysis | courses/homeopathy-105-repertory.md | 6 | 5,975 | 5 | 14 |
| 106 | Constitutional Thinking and the Whole Person | courses/homeopathy-106-constitutional.md | 6 | 6,258 | 0 | 13 |
| 107 | Homeopathy, Evidence & the Modern Debate | courses/homeopathy-107-evidence.md | 6 | 6,352 | 2 | 43 |
| 108 | The Homeopathic Tradition in Practice | courses/homeopathy-108-in-practice.md | 6 | 6,463 | 6 | 35 |

### School of Traditional Chinese Medicine

| Course | Title | File | Lessons | Words | ORELE | [F] |
|---|---|---|---|---|---|---|
| 101 | Introduction to TCM | courses/tcm-101-introduction.md | 6 | 6,399 | 2 | 13 |
| 102 | Yin-Yang & The Eight Principles | courses/tcm-102-eight-principles.md | 6 | 6,666 | 8 | 14 |
| 103 | The Five Elements in Depth | courses/tcm-103-five-elements.md | 6 | 7,061 | 10 | 14 |
| 104 | The Organ Systems: Zang Fu in Depth | courses/tcm-104-zang-fu.md | 6 | 7,658 | 5 | 14 |
| 105 | Tongue, Pulse & the Diagnostic Arts | courses/tcm-105-tongue-pulse.md | 6 | 6,988 | 6 | 14 |
| 106 | Food as Medicine: TCM Nutrition | courses/tcm-106-food-as-medicine.md | 6 | 6,835 | 12 | 14 |
| 107 | Qi Gong & the Cultivation Arts | courses/tcm-107-qi-gong.md | 6 | 6,928 | 20 | 13 |
| 108 | TCM in Modern Wellness Practice | courses/tcm-108-modern-practice.md | 6 | 6,521 | 8 | 15 |

### School of Functional Wellness

| Course | Title | File | Lessons | Words | ORELE | [F] |
|---|---|---|---|---|---|---|
| 101 | Foundations of Nutrition | courses/functional-101-nutrition.md | 6 | 7,416 | 7 | 13 |
| 102 | The Gut & the Microbiome | courses/functional-102-gut-microbiome.md | 6 | 6,550 | 8 | 13 |
| 103 | Blood Sugar, Metabolism & Energy | courses/functional-103-blood-sugar.md | 6 | 6,691 | 8 | 13 |
| 104 | Circadian Health & Sleep | courses/functional-104-circadian-sleep.md | 6 | 6,645 | 19 | 14 |
| 105 | Stress, Resilience & the Nervous System | courses/functional-105-stress-resilience.md | 6 | 7,156 | 5 | 14 |
| 106 | Hormonal Health & Rhythms | courses/functional-106-hormonal-health.md | 6 | 6,499 | 4 | 14 |
| 107 | Detoxification & Environmental Health | courses/functional-107-detox-environment.md | 6 | 7,852 | 9 | 14 |
| 108 | Functional Wellness in Practice | courses/functional-108-in-practice.md | 6 | 6,855 | 5 | 13 |

### School of Practice Building

| Course | Title | File | Lessons | Words | ORELE | [F] |
|---|---|---|---|---|---|---|
| 101 | Client Communication | courses/practice-101-client-communication.md | 6 | 6,344 | 6 | 26 |
| 102 | The Therapeutic Relationship | courses/practice-102-therapeutic-relationship.md | 6 | 6,751 | 5 | 44 |
| 103 | Motivational Interviewing & Behavior Change | courses/practice-103-motivational-interviewing.md | 6 | 6,265 | 3 | 13 |
| 104 | Ethics in Wellness Practice | courses/practice-104-ethics.md | 6 | 6,226 | 2 | 42 |
| 105 | Documentation & Professional Standards | courses/practice-105-documentation.md | 6 | 6,280 | 8 | 35 |
| 106 | Scope of Practice & Working with Medicine | courses/practice-106-scope-medicine.md | 6 | 6,193 | 3 | 32 |
| 107 | Cultural Competency & Inclusive Practice | courses/practice-107-cultural-competency.md | 6 | 7,451 | 3 | 72 |
| 108 | Building a Sustainable Practice | courses/practice-108-sustainable-practice.md | 6 | 6,776 | 9 | 47 |

### School of Wellness Entrepreneurship

| Course | Title | File | Lessons | Words | ORELE | [F] |
|---|---|---|---|---|---|---|
| 101 | Building Your Wellness Brand | courses/entrepreneurship-101-brand.md | 6 | 6,476 | 13 | 40 |
| 102 | Marketing for the Reluctant Practitioner | courses/entrepreneurship-102-marketing.md | 6 | 6,282 | 2 | 30 |
| 103 | Offers, Pricing & the Money Conversation | courses/entrepreneurship-103-pricing.md | 6 | 6,548 | 11 | 25 |
| 104 | Content & Audience Building | courses/entrepreneurship-104-content.md | 6 | 6,161 | 7 | 30 |
| 105 | Legal & Financial Foundations | courses/entrepreneurship-105-legal-financial.md | 6 | 6,114 | 8 | 48 |
| 106 | Online Programs & Scaling Your Impact | courses/entrepreneurship-106-online-programs-scaling-your-impact.md | 6 | 5,864 | 6 | 36 |
| 107 | The Wellness Business Model | courses/entrepreneurship-107-the-wellness-business-model.md | 6 | 6,058 | 3 | 29 |
| 108 | Launching and Growing Your Practice | courses/entrepreneurship-108-launching-growing-your-practice.md | 6 | 6,689 | 8 | 13 |

## Every ORELE spot (Orel writes these)

Listed by course and lesson, in the words the writer used. Spots inside faculty checklists are not repeated here.


**HERBAL 101 · Introduction to Herbal Medicine**

- L03 Infusions: amount of dried herb, and of fresh herb, per cup of water
- L03 Infusions: steeping time for leaves and flowers
- L03 Infusions: observation window after a cup
- L03 Infusions: how long to work with one herb before combining or strengthening
- L04 The Bitter Herbs: first and second check times after tasting
- L04 The Bitter Herbs: starting amount of a bitter preparation
- L04 The Bitter Herbs: observation window
- L05 Tinctures: maceration time
- L05 Tinctures: observation period
- L05 Tinctures: check-back interval
- L06 Salves and Oils: warm infusion time and temperature
- L06 Salves and Oils: cold infusion time
- L06 Salves and Oils: oil-to-wax ratio by weight
- L06 Salves and Oils: patch-test waiting time

**HERBAL 102 · Herbal Safety and Responsible Use**

- L02 Drug-Herb Interactions: What Every Practitioner Must Know: how long before planned surgery to pause herbs that affect bleeding, with their provider's agreement
- L03 Pregnancy, Lactation, and Children: Special Populations: observation window for a nursing baby after the mother starts a new herb
- L04 Sourcing and Quality: Why It Changes Everything: how long to keep product and lot records
- L04 Sourcing and Quality: Why It Changes Everything: shelf life of dried leaf and flower, and of dried root and bark
- L05 Dosage Principles: The Art of the Right Amount: typical length of a nourishing tonic course
- L05 Dosage Principles: The Art of the Right Amount: when to review a new herbal plan
- L05 Dosage Principles: The Art of the Right Amount: starting amount relative to the full amount for a new herb
- L05 Dosage Principles: The Art of the Right Amount: food-level amount for the student's chosen herb, from the school's dosing table
- L06 When to Refer: The Most Important Skill: follow-up interval after a referral

**HERBAL 103 · Materia Medica I: The Foundational Herbs**

- L01 Peppermint: The Diplomat of Digestion: amount of fresh and of dried peppermint leaf per cup
- L01 Peppermint: The Diplomat of Digestion: steeping time for peppermint leaf
- L01 Peppermint: The Diplomat of Digestion: check time after drinking peppermint tea
- L02 Calendula: The Sun in the Wound: ratio of dried calendula to oil
- L02 Calendula: The Sun in the Wound: infusion time for calendula oil
- L02 Calendula: The Sun in the Wound: how often to shake the jar
- L02 Calendula: The Sun in the Wound: oil-to-beeswax ratio for calendula salve
- L02 Calendula: The Sun in the Wound: patch-test waiting time
- L03 Yarrow: The Soldier's Herb: length of a yarrow cycle before review
- L05 Garlic: The Oldest Medicine on the Table: resting time for crushed garlic before heating
- L06 Ginger: The Universal Warmer: amount of fresh ginger per cup
- L06 Ginger: The Universal Warmer: steeping time for fresh ginger
- L06 Ginger: The Universal Warmer: check time after drinking ginger tea

**HERBAL 104 · Herbal Preparations and the Home Apothecary**

- L01 Teas Done Properly: Infusion and Decoction: plant-to-water ratio for an infusion, and for a decoction
- L01 Teas Done Properly: Infusion and Decoction: steeping time for leaves and flowers
- L01 Teas Done Properly: Infusion and Decoction: simmering time for roots and barks
- L01 Teas Done Properly: Infusion and Decoction: steeping time for a nourishing infusion
- L01 Teas Done Properly: Infusion and Decoction: how long a made tea keeps in the refrigerator
- L01 Teas Done Properly: Infusion and Decoction: length of daily use that counts as sustained
- L02 Tinctures: Concentration, Shelf Life, and Control: menstruum alcohol strength for each plant studied
- L02 Tinctures: Concentration, Shelf Life, and Control: herb-to-menstruum ratio for fresh and for dried plant
- L02 Tinctures: Concentration, Shelf Life, and Control: how often to shake the jar
- L02 Tinctures: Concentration, Shelf Life, and Control: maceration time
- L02 Tinctures: Concentration, Shelf Life, and Control: review interval for a tincture
- L02 Tinctures: Concentration, Shelf Life, and Control: how a tincture measure is taken and written
- L03 Honey, Vinegar, and Oil: The Forgotten Solvents: temperature for warming honey
- L03 Honey, Vinegar, and Oil: The Forgotten Solvents: honey infusion time
- L03 Honey, Vinegar, and Oil: The Forgotten Solvents: honey-to-vinegar ratio for an oxymel
- L03 Honey, Vinegar, and Oil: The Forgotten Solvents: steeping time for a herbal vinegar
- L03 Honey, Vinegar, and Oil: The Forgotten Solvents: refrigerated use-by window for fresh herb or garlic oil
- L03 Honey, Vinegar, and Oil: The Forgotten Solvents: refrigerated use-by window for dried herb oil
- L04 Salves, Poultices, and Topical Craft: oil-to-beeswax ratio for a soft salve and for a firm one
- L04 Salves, Poultices, and Topical Craft: how long a poultice stays on
- L04 Salves, Poultices, and Topical Craft: when to recheck the skin after first use
- L04 Salves, Poultices, and Topical Craft: patch-test waiting time
- L05 The Organised Apothecary: Labelling, Storage, Shelf Life: review interval for dried herbs, tinctures, infused oils, salves, herbal honeys and vinegars

**HERBAL 105 · Herbal Energetics and Constitutional Assessment**

- L02 Damp and Dry: The Water Balance of Tissue: amount of marshmallow root and water, and steeping time, for a cold infusion
- L03 Tense and Lax: The Forgotten Axis of Tone: long steeping time that brings out tannins
- L04 The Constitutional Interview: Questions That Reveal Pattern: length of a first consultation
- L05 Tongue and Pulse: The Body's Own Report: counting period for pulse rate
- L05 Tongue and Pulse: The Body's Own Report: resting pulse range that calls for referral
- L05 Tongue and Pulse: The Body's Own Report: length of the tongue-observation practice
- L06 Matching Herb to Person: Specific Indications: trial period for one well-matched herb before review

**HERBAL 106 · Herbs for Women's Wellness**

- L01 The Menstrual Cycle as Vital Sign: number of cycles to chart before choosing any herb
- L02 The Cycle Herbs: Raspberry, Vitex, and the Nervines: amount of dried raspberry leaf per cup, and steeping time
- L02 The Cycle Herbs: Raspberry, Vitex, and the Nervines: number of cycles before judging vitex
- L03 Pain, Flow, and Pattern: Energetics of the Cycle: number of cycles to observe before changing the approach
- L05 Birth, Postpartum, and Lactation Support: sitz bath herb amount, steeping time and water temperature
- L05 Birth, Postpartum, and Lactation Support: length of a sitz bath
- L06 Menopause: Herbs for the Transition: longest course of sage for sweating before review

**HERBAL 107 · Adaptogens & the Stress Response**

- L04 The Calming Builders: Ashwagandha and the Nourishing Tonics: amount of ashwagandha root powder per cup of warm milk or milk alternative
- L04 The Calming Builders: Ashwagandha and the Nourishing Tonics: how often, and at what time of day
- L04 The Calming Builders: Ashwagandha and the Nourishing Tonics: liquorice proportion in a tonic formula
- L05 The Stimulating Tonics: Rhodiola, Eleuthero, and Stamina: rhodiola amount and preparation
- L05 The Stimulating Tonics: Rhodiola, Eleuthero, and Stamina: maximum course length per the EMA monograph, to be checked
- L05 The Stimulating Tonics: Rhodiola, Eleuthero, and Stamina: eleuthero amount and preparation
- L06 Building the Protocol: Courses, Cycles, and Honest Review: length of a first tonic course
- L06 Building the Protocol: Courses, Cycles, and Honest Review: length of the break between courses
- L06 Building the Protocol: Courses, Cycles, and Honest Review: when the first review falls

**HERBAL 108 · Clinical Herbal Practice**

- L01 The Architecture of a Consultation: length of a first consultation
- L02 Formulation Strategy: The Reasoned Formula: proportions of chamomile, lemon balm and ginger in this example formula
- L03 Dosing the Plan: Form, Amount, and Real Life: starting amount of the example formula as a tea
- L03 Dosing the Plan: Form, Amount, and Real Life: how often the example tea is taken
- L03 Dosing the Plan: Form, Amount, and Real Life: tincture amount and frequency for the example formula
- L03 Dosing the Plan: Form, Amount, and Real Life: first review interval for a new protocol
- L04 The Follow-Up: Where Practice Actually Happens: rating scale range
- L04 The Follow-Up: Where Practice Actually Happens: interval between first visit and first follow-up
- L04 The Follow-Up: Where Practice Actually Happens: how long to hold a single change before judging it
- L05 Documentation, Consent, and Professional Standards: how soon after a session the note is written
- L06 The Edges of Practice: Referral, Collaboration, and Knowing Your Lane: how soon to follow up after an urgent referral

**HOMEOPATHY 102 · Core Homeopathic Philosophy**

- L05 The Minimum Dose: Less Is More, and Here Is Why: how long classical teaching waits after a remedy before judging the response
- L05 The Minimum Dose: Less Is More, and Here Is Why: infant temperature that calls for the child's medical provider
- L06 Suppression and Cure: Better, or Just Quieter?: span of time over which a trajectory is judged

**HOMEOPATHY 103 · The Materia Medica Tradition**

- L06 Boericke and the Working References: the school's position on potency and dose, or a statement that none is given

**HOMEOPATHY 104 · The Art of Case-Taking**

- L01 The Unprejudiced Observer: Organon §83 and the Discipline of Not Knowing: length of a practice case-taking interview
- L05 The Faithful Record: Writing a Case Another Could Read: how long to keep case records
- L06 The Follow-Up: Reading What Changed: interval before a first follow-up

**HOMEOPATHY 105 · Repertory & Case Analysis**

- L01 The Architecture of the Repertory: time for the repertory walk-through
- L02 Choosing Rubrics: Where the Analysis Actually Happens: number of rubrics in a first classical analysis
- L03 Repertorisation: Structured Narrowing, Not Magic: size of a working shortlist
- L04 Back to the Books: The Differential Comparison: interval between finishing the chart and beginning the differential reading
- L06 Analysis as Discipline: What the Method Is Really For: interval before rereading your own analysis cold

**HOMEOPATHY 107 · Homeopathy, Evidence & the Modern Debate**

- L04 What the Consultation Teaches: The Active Ingredients of Care: typical length of a classical first consultation
- L06 The Referral Line: Where This Subject's Ethics Live: time after which unresolved symptoms need referral

**HOMEOPATHY 108 · The Homeopathic Tradition in Practice**

- L02 The Home Kit Culture: History, Limits, and Safety Rules: how long a minor complaint may last before seeking medical care
- L02 The Home Kit Culture: History, Limits, and Safety Rules: potencies typical of a historical home kit, as description only
- L03 The Transferable Crown Jewels: Interview, Record, Totality: how often to write in the symptom diary
- L04 Working Alongside: Medical Providers, Homeopaths, and the Bounded Role: how often to review a collaboration agreement
- L05 The Case Literature: A Lifetime Gymnasium: how often a study group meets
- L06 Holding a Tradition Honestly: The Graduate's Position: how often to reread the Organon

**TCM 101 · Introduction to TCM**

- L01 Qi: The Force That Moves Everything: number of days for the qi observation practice
- L06 The Art of Observation: Reading the Body's Signs: duration of the tongue observation practice

**TCM 102 · Yin-Yang & The Eight Principles**

- L01 Interior and Exterior: Locating the Pattern: ginger and spring onion amounts for a warming drink
- L01 Interior and Exterior: Locating the Pattern: how long to hold interior-pattern lifestyle changes before reviewing
- L01 Interior and Exterior: Locating the Pattern: how long before a lingering chill needs a provider
- L02 Cold and Heat: The Thermal Axis: serving guidance for cooling foods
- L02 Cold and Heat: The Thermal Axis: how long poor sleep lasts before referral
- L06 From Pattern to Plan: How the Pattern Guides Support: amount of ginger in cooking for a cold pattern
- L06 From Pattern to Plan: How the Pattern Guides Support: length and frequency of daily qi gong practice
- L06 From Pattern to Plan: How the Pattern Guides Support: review interval for a lifestyle plan

**TCM 103 · The Five Elements in Depth**

- L01 Wood and Fire: Rising and Flourishing: length of a spring morning walk
- L01 Wood and Fire: Rising and Flourishing: amount of sour foods in a spring meal
- L01 Wood and Fire: Rising and Flourishing: amount of bitter greens in a summer meal
- L02 Earth, Metal, and Water: Centring, Refining, Storing: length of a daily breathing practice
- L02 Earth, Metal, and Water: Centring, Refining, Storing: how long a cough lasts before referral
- L03 The Cycles of Generation and Control: length of a daily walk for stress
- L03 The Cycles of Generation and Control: observation period before reviewing the plan
- L04 Reading Elemental Patterns in Real People: length of the element observation practice
- L05 Emotions and the Elements: The Inner Climate: number of days to chart emotional weather
- L06 Constitution Without a Cage: Using Types Wisely: interval for revisiting a constitutional picture

**TCM 104 · The Organ Systems: Zang Fu in Depth**

- L01 Liver and Heart: Flow and Spirit: length of a daily walk for stuck Liver qi
- L01 Liver and Heart: Flow and Spirit: wind-down time before bed
- L02 Spleen and Lung: Transformation and Boundary: number of days for the meals-and-breath observation
- L03 Kidney: The Keeper of the Reserves: duration of the rhythm-change practice
- L04 The Fu Organs and the Triple Burner: number of days for the fu signpost log

**TCM 105 · Tongue, Pulse & the Diagnostic Arts**

- L01 Reading the Tongue: The Map on the Body's Surface: persistence window before referring a mouth sore or patch
- L01 Reading the Tongue: The Map on the Body's Surface: length of the daily tongue diary
- L02 Reading the Pulse: Three Positions, Many Qualities: counting period for the pulse rate
- L02 Reading the Pulse: Three Positions, Many Qualities: resting pulse range that calls for referral
- L02 Reading the Pulse: Three Positions, Many Qualities: length of the daily pulse practice
- L05 Weighing the Evidence: From Signs to Pattern: review interval for a pattern and its support plan

**TCM 106 · Food as Medicine: TCM Nutrition**

- L01 Thermal Nature and the Five Flavours: number of days for the food energetics journal
- L02 The Kitchen as Dispensary: Cooking Methods as Medicine: time limit to refrigerate cooked rice, congee and broth
- L02 The Kitchen as Dispensary: Cooking Methods as Medicine: how long cooked leftovers keep in the fridge
- L03 Protecting the Middle: The First Rule of TCM Eating: length of the warm-breakfast trial before review
- L03 Protecting the Middle: The First Rule of TCM Eating: how long digestive symptoms last before referral
- L03 Protecting the Middle: The First Rule of TCM Eating: number of days for the eating-habits record
- L05 Feeding the Pattern: Constitutional Nutrition: amount of warming spice in daily cooking for a cold pattern
- L05 Feeding the Pattern: Constitutional Nutrition: review interval for a constitutional food plan
- L06 Healing Foods: Congee, Broths, and the Gentle Classics: water-to-rice ratio for congee
- L06 Healing Foods: Congee, Broths, and the Gentle Classics: cooking time for congee
- L06 Healing Foods: Congee, Broths, and the Gentle Classics: simmering time for bone and chicken broths
- L06 Healing Foods: Congee, Broths, and the Gentle Classics: steaming time for pears, and amount of honey

**TCM 107 · Qi Gong & the Cultivation Arts**

- L01 The Three Regulations: Body, Breath, Mind: length of the first daily practice
- L01 The Three Regulations: Body, Breath, Mind: number of slow breaths in the first practice
- L01 The Three Regulations: Body, Breath, Mind: number of days for the Lesson 01 practice
- L02 Standing, Breathing, Beginning: The First Practices: starting length of zhan zhuang practice
- L02 Standing, Breathing, Beginning: The First Practices: how to increase standing time, and how often
- L02 Standing, Breathing, Beginning: The First Practices: number of breaths in the lying breath practice
- L02 Standing, Breathing, Beginning: The First Practices: repetitions of the opening movement
- L02 Standing, Breathing, Beginning: The First Practices: number of days for the Lesson 02 practices
- L03 The Eight Brocades: A Thousand-Year Curriculum: repetitions of each brocade
- L03 The Eight Brocades: A Thousand-Year Curriculum: length of a full Eight Brocades session
- L03 The Eight Brocades: A Thousand-Year Curriculum: number of days for the Lesson 03 practice
- L04 Sleep and Rhythm: The Forgotten Pillars: guidance on a regular rising time
- L04 Sleep and Rhythm: The Forgotten Pillars: length of morning light exposure
- L04 Sleep and Rhythm: The Forgotten Pillars: time between the last meal and bed
- L04 Sleep and Rhythm: The Forgotten Pillars: how long before bed to dim lights and stop screens
- L04 Sleep and Rhythm: The Forgotten Pillars: length of the evening winding-down practice
- L04 Sleep and Rhythm: The Forgotten Pillars: number of days for the rhythm log
- L05 Regulating the Inner Climate: Emotion as Practice: number of breaths for the emotion practice
- L06 The Practitioner's Own Practice: Why It Is Not Optional: length of the practitioner's daily practice
- L06 The Practitioner's Own Practice: Why It Is Not Optional: length of the practice commitment period

**TCM 108 · TCM in Modern Wellness Practice**

- L02 The Wellness Consultation, Pattern-Informed: interval before the first follow-up
- L02 The Wellness Consultation, Pattern-Informed: length of a first consultation
- L04 Following Cases: Months, Notes, and Honest Review: standard follow-up interval for lifestyle changes
- L04 Following Cases: Months, Notes, and Honest Review: record retention period, subject to local law
- L04 Following Cases: Months, Notes, and Honest Review: length of the personal case-following exercise
- L05 Teaching the Tradition: Workshops, Clients, and Accuracy: typical length of a community workshop
- L06 The Long Apprenticeship: A Lifetime in the Classics: length of the graduate's daily practice
- L06 The Long Apprenticeship: A Lifetime in the Classics: when the graduate reopens the letter

**FUNCTIONAL 101 · Foundations of Nutrition**

- L01 Macronutrients: The Truth Beyond the Fads: the school's practical guide to sizing protein, fat and carbohydrate on a plate
- L03 Blood Sugar Regulation: The Foundation of Energy and Mood: how long to try one breakfast change before judging it
- L04 The Gut-Brain Axis: How the Second Brain Talks to the First: time over which to build up fibre
- L06 Elimination Diets: A Careful Experiment: length of the baseline journal before any change
- L06 Elimination Diets: A Careful Experiment: length of the elimination phase
- L06 Elimination Diets: A Careful Experiment: amount of a food to eat on its reintroduction day
- L06 Elimination Diets: A Careful Experiment: observation window after each reintroduced food

**FUNCTIONAL 102 · The Gut & the Microbiome**

- L03 The Microbiome as an Organ: number of days for the plant-variety log
- L04 Fibre and Fermentation: The Keystone Nutrient: daily fibre target for adults
- L04 Fibre and Fermentation: The Keystone Nutrient: how gradually to increase fibre, per step and per interval
- L04 Fibre and Fermentation: The Keystone Nutrient: fluid guidance alongside increased fibre
- L04 Fibre and Fermentation: The Keystone Nutrient: spacing between fibre supplements and medications
- L05 Probiotics and Prebiotics: Evidence vs. Marketing: trial length before judging a probiotic
- L05 Probiotics and Prebiotics: Evidence vs. Marketing: starting amount and pace for prebiotic supplements
- L06 The Gut-Brain-Immune Triangle: length of the food, mood and digestion journal

**FUNCTIONAL 103 · Blood Sugar, Metabolism & Energy**

- L01 Glucose and Insulin: The Daily Dance: number of days for the energy journal
- L04 Stability Over Hacks: Building Steady Energy: how long before sleep to stop caffeine
- L04 Stability Over Hacks: Building Steady Energy: length of a one-change experiment
- L05 Movement as Metabolic Medicine: suggested length of a post-meal walk
- L05 Movement as Metabolic Medicine: how soon after eating to begin walking
- L05 Movement as Metabolic Medicine: weekly activity guideline to cite
- L05 Movement as Metabolic Medicine: number of days for the walking practice
- L06 Reading the Signals Without Obsession: length of a bounded monitor trial

**FUNCTIONAL 104 · Circadian Health & Sleep**

- L02 Light: The Master Signal: how soon after waking, and how long outdoors
- L02 Light: The Master Signal: how long before bed to dim the lights
- L03 The Architecture of Sleep: typical sleep duration ranges for adults, teenagers and children
- L03 The Architecture of Sleep: how long insomnia lasts before referral
- L03 The Architecture of Sleep: how long to keep the sleep diary
- L04 Timing Is Medicine: When You Eat and Move: eating window length, if taught
- L04 Timing Is Medicine: When You Eat and Move: gap between the last meal and bedtime
- L04 Timing Is Medicine: When You Eat and Move: how long before bed to finish vigorous exercise
- L05 Building a Sleep-Supportive Life: how much wake time may vary, including weekends
- L05 Building a Sleep-Supportive Life: length of evening wind-down
- L05 Building a Sleep-Supportive Life: bedroom temperature range
- L05 Building a Sleep-Supportive Life: how long before bed for a warm bath or shower
- L05 Building a Sleep-Supportive Life: caffeine cut-off before bed
- L05 Building a Sleep-Supportive Life: nap length and latest time of day
- L05 Building a Sleep-Supportive Life: how long awake in bed before getting up
- L06 Rhythm and Resilience: The Cost of Misalignment: how much wake time may vary at weekends
- L06 Rhythm and Resilience: The Cost of Misalignment: anchor sleep length and timing for shift workers
- L06 Rhythm and Resilience: The Cost of Misalignment: latest caffeine point in a night shift
- L06 Rhythm and Resilience: The Cost of Misalignment: pre-shift nap length

**FUNCTIONAL 105 · Stress, Resilience & the Nervous System**

- L04 Breath: The Remote Control for the Nervous System: breaths per minute for coherent breathing
- L04 Breath: The Remote Control for the Nervous System: inhale and exhale counts for the basic practice
- L04 Breath: The Remote Control for the Nervous System: length of one practice session
- L04 Breath: The Remote Control for the Nervous System: how often to practise each day
- L06 Resilience as a Practised Skill: interval before reviewing the first change

**FUNCTIONAL 106 · Hormonal Health & Rhythms**

- L03 The Cortisol Rhythm: Beyond "Adrenal Fatigue": latest time of day for caffeine
- L05 Lifestyle Foundations for Endocrine Balance: interval before reviewing a single foundational change
- L05 Lifestyle Foundations for Endocrine Balance: any numeric target the school chooses to teach for the foundations, or delete
- L06 Scope, Disruptors, and Working with Medicine: any reference value the school chooses to teach, or delete

**FUNCTIONAL 107 · Detoxification & Environmental Health**

- L02 The Elimination Organs: A Coordinated System: everyday fluid guidance for a healthy adult
- L04 Real Exposures, Real Priorities: the radon level at which your national agency advises fixing a home
- L04 Real Exposures, Real Priorities: how often to service fuel-burning appliances
- L04 Real Exposures, Real Priorities: how long to run the tap
- L05 Supporting the Body's Own Systems: resting time after chopping before cooking
- L05 Supporting the Body's Own Systems: how often to eat cruciferous vegetables, and portion
- L05 Supporting the Body's Own Systems: daily fibre guidance
- L05 Supporting the Body's Own Systems: adult sleep guidance
- L06 Honesty as a Professional Asset: how to price an education session or programme

**FUNCTIONAL 108 · Functional Wellness in Practice**

- L01 Seeing the Web: Root-Cause and Leverage: caffeine cut-off before bed, as taught in Course 103
- L02 The Functional Consultation, Foundations First: length of a first functional consultation
- L02 The Functional Consultation, Foundations First: interval before the first follow-up
- L04 Measurement: Keeping Practice Honest: length of the baseline period before any change
- L04 Measurement: Keeping Practice Honest: length of a one-change trial before review

**PRACTICE 101 · Client Communication**

- L02 The Intake Session: Structure, Flow, and Sacred Space: length of a first consultation
- L04 Documentation: Protecting Your Client and Yourself: how soon after a session notes are written
- L04 Documentation: Protecting Your Client and Yourself: retention period California sets for the signed acknowledgement
- L04 Documentation: Protecting Your Client and Yourself: record-keeping period the school recommends where the law is silent
- L06 When Things Go Wrong: Difficult Conversations Done Well: how soon, for a non-emergency referral of this kind
- L06 When Things Go Wrong: Difficult Conversations Done Well: when to follow up after a referral

**PRACTICE 102 · The Therapeutic Relationship**

- L02 Presence and Attunement: Being With, Not Just Doing To: length of the settling practice before a session
- L05 Dependency and the Rescue Impulse: the reply window you promise for messages between sessions
- L06 The Practitioner as Instrument: Self-Awareness as Skill: length of the post-session reflection
- L06 The Practitioner as Instrument: Self-Awareness as Skill: how often to meet for supervision or peer consultation
- L06 The Practitioner as Instrument: Self-Awareness as Skill: the most clients a week this school suggests for a new practitioner

**PRACTICE 103 · Motivational Interviewing & Behavior Change**

- L03 OARS: The Core Skills in Action: length of a practice conversation
- L03 OARS: The Core Skills in Action: how often to practise OARS each week
- L06 Supporting Change That Lasts: suggested interval before a follow-up conversation

**PRACTICE 104 · Ethics in Wellness Practice**

- L04 Boundaries, Dual Relationships, and Gifts: gift value limit for your written gift policy
- L06 Integrity as a Practice, Not a Trait: how often to meet a supervisor or peer group

**PRACTICE 105 · Documentation & Professional Standards**

- L02 Writing the Note: Structure and Discipline: how soon after a session the note is written
- L02 Writing the Note: Structure and Discipline: target time to write a session note
- L03 Intake and Consent Forms: Getting It Right at the Start: how often to review intake and consent forms
- L04 Confidentiality and Data Security in Practice: retention period for adult client records, per the practitioner's jurisdiction
- L04 Confidentiality and Data Security in Practice: retention period for children's records, per jurisdiction
- L04 Confidentiality and Data Security in Practice: how often to run a security check
- L05 Professional Communication and Presentation: the practice's reply time for client messages
- L06 Standards That Elevate the Field: how often to audit your own records, and how many files to review each time

**PRACTICE 106 · Scope of Practice & Working with Medicine**

- L02 Recognising Red Flags: how long a persistent symptom continues before you insist on medical review
- L03 Safety Netting: Telling Clients What to Watch For: review point for a new sleep routine
- L05 Building a Referral Network: how often to review the referral directory

**PRACTICE 107 · Cultural Competency & Inclusive Practice**

- L05 Designing for Accessibility and Inclusion: minimum print size for large-print handouts
- L05 Designing for Accessibility and Inclusion: extra session time for interpreted sessions
- L05 Designing for Accessibility and Inclusion: sliding-scale fee bands and number of reduced-fee places

**PRACTICE 108 · Building a Sustainable Practice**

- L02 Self-Care and Boundaries as Professional Duties: break between client sessions
- L02 Self-Care and Boundaries as Professional Duties: suggested maximum client sessions a week for a new practitioner
- L02 Self-Care and Boundaries as Professional Duties: message response time stated to clients
- L03 Supervision and Reflective Practice: how often to meet for supervision or peer consultation
- L04 The Professional Portfolio and Continued Growth: continuing education hours a year this school recommends
- L04 The Professional Portfolio and Continued Growth: how often to review the portfolio and development plan
- L05 Integrating the Foundations into One Practice: how soon after a session the note is written
- L06 Professional Identity and the Long Career: notice period given to clients before closing a practice
- L06 Professional Identity and the Long Career: record-keeping period after closing a practice

**ENTREPRENEURSHIP 101 · Building Your Wellness Brand**

- L02 Finding Your Niche: The Power of Being Specific: worked example of the minimum-clients calculation
- L02 Finding Your Niche: The Power of Being Specific: how long to commit to a niche before judging it
- L03 Brand Story: The Most Powerful Marketing Tool You Already Have: target length of the spoken version of your value proposition
- L04 Your Online Presence: What Actually Matters: your fees, or the school's guidance on whether to show them
- L04 Your Online Presence: What Actually Matters: how quickly to answer an inquiry
- L04 Your Online Presence: What Actually Matters: length of a free introductory call
- L05 Content That Converts: Writing Without Sounding Like Everyone Else: suggested publishing frequency for a new practice
- L06 The First Clients: A Repeatable System: number of personal invitations per week
- L06 The First Clients: A Repeatable System: price of a first consultation
- L06 The First Clients: A Repeatable System: length of the introductory call
- L06 The First Clients: A Repeatable System: when to follow up after an invitation
- L06 The First Clients: A Repeatable System: how often to review the system
- L06 The First Clients: A Repeatable System: target number of first clients, and the worked figure behind it

**ENTREPRENEURSHIP 102 · Marketing for the Reluctant Practitioner**

- L04 Ethical Persuasion: The Power and the Line: group size cap
- L05 Social Proof and Testimonials Done Right: how long to keep testimonial consent records

**ENTREPRENEURSHIP 103 · Offers, Pricing & the Money Conversation**

- L01 Knowing Your Numbers: The Maths of a Sustainable Practice: worked example, required annual revenue
- L01 Knowing Your Numbers: The Maths of a Sustainable Practice: worked example, sessions a year after holidays, illness and admin
- L01 Knowing Your Numbers: The Maths of a Sustainable Practice: worked example, resulting price floor per session
- L02 Pricing From Value, Not Fear: share of places or sessions offered at a reduced fee, if any
- L04 Designing Offers Clients Can Say Yes To: number of sessions and length of the sample offer
- L05 Packages, Programmes and Revenue Models: worked example, number of sessions in a package
- L05 Packages, Programmes and Revenue Models: worked example, package price
- L05 Packages, Programmes and Revenue Models: worked example, single-session price
- L05 Packages, Programmes and Revenue Models: period within which package sessions must be used
- L05 Packages, Programmes and Revenue Models: notice period for rescheduling
- L05 Packages, Programmes and Revenue Models: refund terms for unused sessions in a package

**ENTREPRENEURSHIP 104 · Content & Audience Building**

- L01 Content Strategy: Helping Before Selling: suggested ratio of teaching pieces to promotional pieces
- L01 Content Strategy: Helping Before Selling: number of content pillars to start with
- L04 A Sustainable Content Cadence: suggested starting newsletter cadence
- L04 A Sustainable Content Cadence: suggested starting cadence for a second channel
- L04 A Sustainable Content Cadence: suggested number of finished pieces to keep in reserve
- L05 Lead Magnets and List Building: typical share of subscribers who open a solo practitioner's newsletter
- L05 Lead Magnets and List Building: list size at which a solo practitioner can usually fill a small paid offer

**ENTREPRENEURSHIP 105 · Legal & Financial Foundations**

- L04 Bookkeeping and Tax Literacy for Non-Specialists: how often to reconcile the books
- L04 Bookkeeping and Tax Literacy for Non-Specialists: suggested share of each payment to set aside for tax, with a note to confirm with an accountant
- L04 Bookkeeping and Tax Literacy for Non-Specialists: record-retention period, with jurisdiction
- L05 Cash Flow and Staying Solvent: how far ahead to forecast, and in what periods
- L05 Cash Flow and Staying Solvent: target size of a cash reserve, expressed as months of expenses
- L05 Cash Flow and Staying Solvent: how to set the owner's regular draw, as a method
- L06 Knowing When to Hire a Professional: typical fee ranges to expect, or delete
- L06 Knowing When to Hire a Professional: how often to review with each professional

**ENTREPRENEURSHIP 106 · Online Programs & Scaling Your Impact**

- L01 When and Why to Scale Beyond One-to-One: worked example comparing one-to-one hourly income with a programme's true hourly return
- L03 Community and Cohorts: The Multiplier: largest cohort before splitting into small groups
- L05 Quality at Scale: participants per facilitator the programme can support well
- L05 Quality at Scale: how often to review and update evergreen programme content
- L06 Sustainable Growth Over Explosive Hype: worked example of a programme's true hourly return, before and after counting every hour
- L06 Sustainable Growth Over Explosive Hype: number of cohorts per year that fits a sustainable workload

**ENTREPRENEURSHIP 107 · The Wellness Business Model**

- L03 Right-Sizing: The Model That Fits Your Life: how often to review capacity and model
- L04 Client Retention: Cheaper Than Acquisition: interval for checking in with past clients
- L06 Building a Coherent, Sustainable Enterprise: how often to review the whole model

**ENTREPRENEURSHIP 108 · Launching and Growing Your Practice**

- L02 The First Ninety Days: how often to hold the launch review in the first ninety days
- L02 The First Ninety Days: example traction targets for a new practice
- L02 The First Ninety Days: suggested weekly client cap in the first ninety days
- L04 Navigating Growth and Plateaus: worked example of the capacity calculation
- L04 Navigating Growth and Plateaus: how long to run one change before judging it
- L05 Knowing When to Pivot: minimum trial period before judging an offer
- L06 The Integrated, Thriving Practice: example of a right-sized weekly client load
- L06 The Integrated, Thriving Practice: how often to review the one-page plan