/**
 * Course 301.2, Core Homeopathic Philosophy, Lesson III: "The Single Remedy".
 * Builds prisma/curriculum/anw/core-homeopathic-philosophy-03.json. Dossier: design/benchmark/chp-lesson-03-dossier.md
 */
import { letterPart, objectivesPart, DEFAULT_PLAN, lecturePart, twocol, archiveDoc, archivesPart, laboratoryPart, seminarPart, notebookPart, examinationPart, SECTIONS, SLOTS, LEVELS, MASTERY, PRINTED_DEFAULT, writeLesson } from "./_build.mjs";

const letter = letterPart([
  "A prescription in Hahnemann's youth could contain a dozen ingredients, and the most famous remedy of the age, theriac, many more. Against this he set one of the strictest rules of his system: one medicine at a time.",
  "In this lesson we study that rule: the medicine it reacted against, Hahnemann's reasons for it, the moment when he himself hesitated over it, and the forms of homeopathy that later set it aside. We shall also see that the reasoning behind it, change one thing at a time if you want to know what acted, is a principle that every careful science shares.",
  "The rule is simple to state. Understanding why it matters, and where it applies, is the work of this lesson.",
]);

const objectives = objectivesPart([
  "State the rule of the single remedy in the words of the <i>Organon</i>.",
  "Describe the compound prescribing of eighteenth-century medicine that Hahnemann opposed.",
  "Explain Hahnemann's reasons for the rule, and the episode of the “double remedies” in 1833.",
  "Distinguish classical homeopathy, combination (“complex”) homeopathy, and tested combination therapy in conventional medicine.",
  "Apply the principle of changing one thing at a time to a client's situation, safely and honestly.",
], DEFAULT_PLAN);

const lecture = lecturePart("One medicine at a time", [
  { title: "The rule", body: `<p>In §273 of the <i>Organon</i> Hahnemann wrote that in no case under treatment is it necessary, and therefore not permissible, to give a patient more than one single, simple medicinal substance at one time [[D:1]]. The rule is absolute in its wording, and it became a defining mark of classical homeopathy [[I:]].</p>
  <p>A “simple” medicine, for him, meant one substance, not a mixture, and one whose effects on the healthy had been learned by proving [[D:1]].</p>` },
  { title: "The medicine he opposed", body: `<p>The pharmacy of the eighteenth century prized compounds. Official pharmacopoeias listed recipes of many ingredients, and the most celebrated, {{theriac|theriac}}, an ancient preparation still made in Hahnemann's lifetime, combined several dozen [[D:5]]. Physicians commonly added ingredients to a prescription to correct, support or direct the others [[I:5]].</p>
  <p>In 1797 Hahnemann asked in print whether the obstacles to certainty and simplicity in practical medicine were insurmountable [[D:2]]. His answer was that they were not, if physicians would learn what single medicines do and prescribe them singly [[I:2]].</p>` },
  { title: "Hahnemann's reasons", body: `<p>His argument followed from the proving. A proving tells us what one substance does to a healthy person. Nobody had proved a mixture, and the effects of several substances acting together could not be known in advance [[D:1]]. To prescribe a mixture was therefore to prescribe in ignorance.</p>
  <p>There was a second reason, about observation. If a patient receives several medicines and improves, which one acted? If he worsens, which one harmed? Only a single medicine allows the physician to learn from each case [[I:1]].</p>`, now: "The same logic underlies every controlled experiment: change one thing at a time, or you cannot tell what made the difference." },
  { title: "The double remedies, 1833", body: `<p>The rule was tested from within. In 1833 Karl Julius Aegidi, a physician and follower, proposed giving two well-chosen remedies together, and reported good results [[D:6]]. Hahnemann was at first receptive and is said to have prepared a paragraph allowing {{double|double remedies}} for the fifth edition of the <i>Organon</i> [[T:6]].</p>
  <p>He withdrew it before publication, apparently after objections from colleagues who feared it would undermine the method [[T:6]]. The episode is worth knowing: the rule was not handed down unexamined, and its founder weighed an exception before keeping it [[I:]].</p>` },
  { title: "Combination homeopathy", body: `<p>Later practice divided. Classical homeopaths kept the single remedy. Others, especially in Germany from the early twentieth century, made {{complex|combination}} or “complex” products, several homeopathic substances in one preparation, often sold for a named complaint [[D:6]]. These are now common in pharmacies [[I:]].</p>
  <p>To a classical homeopath they abandon both of Hahnemann's reasons: the mixture has not been proved, and the prescriber cannot learn which part acted. Their makers reply that they are practical for self-care and cover several likely remedies at once [[C:]].</p>` },
  { title: "Combinations in conventional medicine", body: `<p>Conventional medicine also uses combinations, sometimes as the best treatment available: tuberculosis and HIV, for example, are treated with several drugs together [[R:7]]. The difference lies in testing. Each drug is studied alone, and the combination itself is then tested in trials, because drugs can interact [[R:7]].</p>
  <p>Medicine has its own concern with too many medicines at once, known as {{polypharmacy|polypharmacy}}, especially in older people, and a practice of reviewing and reducing them [[R:8]]. Hahnemann's worry about prescribing what has not been studied together has, in this sense, a modern counterpart [[I:]].</p>`, now: "A client's complete list of medicines and supplements matters to their doctor and pharmacist, who can check it for interactions." },
  { title: "What the rule teaches", body: `<p>The single remedy is a rule of the homeopathic system, and should be described as such. Behind it lies a principle with a much wider reach: if you want to know what a treatment does, you must be able to tell its effect apart from everything else that is changing [[I:]].</p>
  <p>A practitioner who has absorbed that principle will be cautious about claims made for many things at once, including their own [[I:]].</p>` },
], twocol("The rule rests on", [
  "The proving: only single substances have known effects.",
  "Observation: only one change at a time shows what acted.",
  "Hahnemann's reaction against the compound prescriptions of his day.",
], "The rule does not mean", [
  "That every combination is harmful: tested combinations are standard medicine.",
  "That one substance is safe because it is single.",
  "That a client should stop prescribed medicines; that is for their doctor.",
]), "In a few sentences: why does changing one thing at a time make it possible to learn from a case? Give an example from everyday life.");

const archives = archivesPart([
  archiveDoc({ id: "s273", year: "1842 · 1921", title: "The Organon, §§273–274: one medicine at a time", small: "Sixth edition, tr. William Boericke, 1921",
    prov: { source: "Hahnemann, <i>Organon</i>, 6th ed. [1]", form: "Short extract and summary", status: "Public domain; wording to be checked against the 1921 printing" },
    lookFor: ["How absolute the rule is.", "The reason Hahnemann gives in §274."],
    body: `<blockquote>In no case under treatment is it necessary and therefore not permissible to administer to a patient more than one single, simple medicinal substance at one time.<cite>§273</cite></blockquote>
      <p>In the next paragraph Hahnemann gives his reason: the simple medicine's effects are known from provings, while the combined action of several cannot be foreseen.</p>
      <p><b>Commentary.</b> “Not permissible” is strong language. It reflects his view that prescribing a mixture is prescribing without knowledge.</p>` }),
  archiveDoc({ id: "essay1797", year: "1797", title: "On the obstacles to certainty and simplicity in medicine", small: "Hufeland's <i>Journal der practischen Arzneykunde</i>",
    prov: { source: "Hahnemann 1797 [2]", form: "Summary by the Academy", status: "Public domain; summarised; publication details to verify" },
    lookFor: ["Which obstacles Hahnemann names."],
    body: `<p>Hahnemann argues that medicine's uncertainty comes partly from compound prescriptions, whose separate effects cannot be distinguished, and that simplicity is possible if single medicines are studied and used singly.</p>
      <p><b>Commentary.</b> The essay comes a year after his statement of the principle of similars, and shows the single remedy growing from the same concern: knowing what medicines do.</p>` }),
  archiveDoc({ id: "theriac", year: "Antiquity–1800s", title: "Theriac and the compound prescription", small: "The pharmacy Hahnemann knew",
    prov: { source: "Histories of pharmacy [5]", form: "Summary by the Academy", status: "Scholarly summary" },
    lookFor: ["Why physicians valued compounds."],
    body: `<p>Theriac, descended from ancient antidotes, combined dozens of ingredients and was prepared publicly in some European cities into the eighteenth century. Ordinary prescriptions also combined several substances, each with a supposed role.</p>
      <p><b>Commentary.</b> Physicians valued compounds as covering many possibilities at once. Hahnemann's objection was that nobody could know what they did.</p>` }),
  archiveDoc({ id: "aegidi", year: "1833", title: "The double remedies", small: "Aegidi's proposal and Hahnemann's withdrawal",
    prov: { source: "Histories of homeopathy [6]", form: "Summary by the Academy", status: "Tradition and secondary accounts; details to verify" },
    lookFor: ["Who objected, and why."],
    body: `<p>Aegidi proposed combining two remedies and reported cures. Hahnemann considered allowing it in the fifth edition, then withdrew the proposal before publication.</p>
      <p><b>Commentary.</b> The details come largely from later accounts. What matters for this lesson is that the rule was debated, and retained, by its founder.</p>` }),
]);

const EXERCISES = {
  kind: { n: 1, tab: "Which practice?", title: "Classical, combination, or conventional?", lede: "Which practice does each describe: <b>classical homeopathy</b>, <b>combination homeopathy</b>, or <b>conventional medicine</b>?", cats: ["Classical homeopathy", "Combination homeopathy", "Conventional medicine"], items: [
    { s: "One proved remedy, chosen for the whole case.", a: 0, w: "Hahnemann's rule, §273." },
    { s: "Several homeopathic substances in one product sold for colds.", a: 1, w: "A combination or “complex” product." },
    { s: "Several drugs for tuberculosis, the combination tested in trials.", a: 2, w: "Tested combination therapy." },
    { s: "A medication review to reduce the number of drugs an older patient takes.", a: 2, w: "Addressing polypharmacy." },
    { s: "A product combining remedies so as to cover several likely matches.", a: 1, w: "The makers' practical argument." },
  ] },
  reason: { n: 2, tab: "Which reason?", title: "Knowledge or observation?", lede: "Does each point concern <b>knowledge</b> of what a medicine does, or <b>observation</b> of what acted in a case?", cats: ["Knowledge", "Observation"], items: [
    { s: "Nobody has proved this mixture on the healthy.", a: 0, w: "The proving gives knowledge of single substances only." },
    { s: "The patient improved, but we gave three things: which helped?", a: 1, w: "Several changes hide the cause." },
    { s: "The combined action of several substances cannot be foreseen.", a: 0, w: "Hahnemann's reason in §274." },
    { s: "If he worsens, we will not know which medicine harmed him.", a: 1, w: "Observation needs one change at a time." },
  ] },
  tell: { n: 3, tab: "Can you tell?", title: "Can you tell what made the difference?", lede: "In each situation, could you <b>tell</b> what made the difference, or <b>not tell</b>?", cats: ["Can tell", "Cannot tell"], items: [
    { s: "A client starts a new diet, two supplements and an exercise plan in the same week, and feels better.", a: 1, w: "Four changes at once." },
    { s: "A gardener changes only the watering of one bed and compares it with an identical bed.", a: 0, w: "One change, with a comparison." },
    { s: "A cold resolves after a week of a combination product.", a: 1, w: "Colds resolve on their own; and which ingredient?" },
    { s: "A trial gives one group a drug and another an identical placebo, blind.", a: 0, w: "The design isolates the drug." },
  ] },
};

const READERS = [
  { who: "A classical homeopath, today", says: "The single remedy is non-negotiable. Combinations are not homeopathy at all.", uses: [0], note: "Stands on §273. Leaves aside that Hahnemann once considered double remedies." },
  { who: "A maker of combination products", says: "People want something that works for their cold. A combination covers the likely remedies at once.", uses: [3], note: "Practical. Leaves aside both of Hahnemann's reasons." },
  { who: "A clinical pharmacologist", says: "Combinations are fine if each part and the whole are tested. Untested mixtures are the problem, in any medicine.", uses: [2, 4], note: "Shifts the question from number to testing." },
];
const EVID = ["Organon §273: one single, simple medicine at a time", "Hahnemann considered allowing double remedies in 1833, then withdrew", "Conventional combination therapy is tested as a combination", "Combination homeopathic products are widely sold for named complaints", "Polypharmacy in older people is a recognised medical concern", "Eighteenth-century prescriptions often combined many ingredients"];
const CASE2 = {
  q: "Which response best applies this lesson?",
  o: ["Explain that with so many changes at once nobody can tell what helped, and suggest she review her full list with her doctor or pharmacist", "Tell her to stop everything at once", "Add another remedy to the list", "Tell her the homeopathic product must be what helped"], a: 0,
  w: "The single-remedy principle, applied honestly: many simultaneous changes hide the cause, and the full list belongs with the professionals who can check it for interactions.",
};

const POOL = [
  { id: "q1", kind: "Recall", q: "Which paragraph of the <i>Organon</i> states the rule of the single remedy?", o: ["§273", "§26", "§9", "§153"], w: "§273." },
  { id: "q2", kind: "Recall", q: "Who proposed “double remedies” in 1833?", o: ["Karl Julius Aegidi", "Constantine Hering", "James Tyler Kent", "Richard Hughes"], w: "Aegidi." },
  { id: "q14", kind: "Recall", q: "What was theriac?", o: ["A celebrated compound preparation of many ingredients", "A single proved remedy", "A homeopathic potency", "A modern combination drug"], w: "An ancient compound, still made in the eighteenth century." },
  { id: "q3", kind: "Conceptual", q: "What did Hahnemann mean by a “simple” medicine?", o: ["A single substance whose effects are known from provings", "A cheap medicine", "A weak dose", "A medicine without side effects"], w: "One substance, proved." },
  { id: "q4", kind: "Conceptual", q: "Why can a physician not learn from a case treated with several medicines at once?", o: ["Because it cannot be told which one acted or harmed", "Because the patient cannot swallow them", "Because mixtures are always toxic", "Because the vital force rejects them"], w: "Several changes hide the cause." },
  { id: "q16", kind: "Conceptual", q: "What distinguishes tested combination therapy from an untested mixture?", o: ["The combination itself has been studied in trials", "It contains fewer ingredients", "It is more expensive", "It is homeopathic"], w: "Testing, not number." },
  { id: "q5", kind: "Interpretation of a source", src: "Organon §273: “In no case under treatment is it necessary and therefore not permissible to administer to a patient more than one single, simple medicinal substance at one time.”", q: "How should the phrase “not permissible” be read?", o: ["As an absolute rule of the method, grounded in Hahnemann's view that mixtures are prescribed without knowledge", "As a suggestion", "As a legal prohibition", "As a rule about dosage"], w: "Strong language for a central principle." },
  { id: "q6", kind: "Interpretation of a source", src: "Hahnemann, 1797: asks whether the obstacles to certainty and simplicity in practical medicine are insurmountable.", q: "What answer does he give?", o: ["They are not, if single medicines are studied and prescribed singly", "They are insurmountable", "Only compounds bring certainty", "Certainty is impossible in medicine"], w: "Simplicity as the road to certainty." },
  { id: "q7", kind: "Comparative reasoning", q: "How does combination homeopathy differ from classical homeopathy?", o: ["It mixes several remedies, often for a named complaint, setting aside the single remedy", "It uses only one remedy", "It uses higher potencies only", "It requires provings of every mixture"], w: "Both of Hahnemann's reasons are set aside." },
  { id: "q8", kind: "Comparative reasoning", q: "How does modern concern about polypharmacy relate to Hahnemann's rule?", o: ["Both worry about giving medicines whose combined effects have not been studied", "They are unrelated", "Polypharmacy is a homeopathic term", "Hahnemann favoured polypharmacy"], w: "A modern counterpart to his concern." },
  { id: "q9", kind: "Historical judgement", q: "What does the double-remedy episode of 1833 show?", o: ["The rule was debated by its founder before being retained", "Hahnemann abandoned the single remedy", "The rule was never questioned", "Aegidi invented homeopathy"], w: "Weighed, then kept." },
  { id: "q13", kind: "Historical judgement", q: "Why did eighteenth-century physicians value compound prescriptions?", o: ["They believed compounds covered many possibilities, with ingredients correcting and supporting each other", "Single medicines were illegal", "Compounds were cheaper", "They had proved each compound"], w: "Coverage and supposed mutual correction." },
  { id: "q10", kind: "Then and now", q: "Which principle behind the single remedy is shared by all careful science?", o: ["Change one thing at a time to know what made the difference", "Use the smallest dose", "Treat like with like", "Never combine treatments"], w: "The logic of the controlled experiment." },
  { id: "q11", kind: "Case analysis", q: "A client takes six supplements and a combination product and asks which one helped. What is the best response?", o: ["Explain that it cannot be told, and suggest a review of the full list with her doctor or pharmacist", "Name the one you think helped", "Advise stopping all of them today", "Add a single remedy"], w: "Honest, and safe." },
  { id: "q12", kind: "Sequence", type: "order", q: "Put these in chronological order, earliest first.", o: ["The essay on certainty and simplicity", "The first <i>Organon</i>", "Aegidi's double remedies", "The sixth <i>Organon</i> published"], w: "1797, 1810, 1833, 1921." },
  { id: "q15", kind: "Vocabulary", q: "“Polypharmacy” means:", o: ["The use of many medicines at once by one patient", "A homeopathic pharmacy", "A single remedy", "A type of proving"], w: "A recognised concern, especially in older people." },
];
const OBJ = { q1: [1], q2: [3], q14: [2], q3: [1], q4: [3, 5], q16: [4], q5: [1], q6: [2, 3], q7: [4], q8: [4], q9: [3], q13: [2], q10: [5], q11: [5], q12: [1, 3], q15: [4] };

const WRITTEN = {
  q: "In 150 to 250 words, state the rule of the single remedy, give Hahnemann's two reasons for it, and explain how it differs from the use of tested combination therapy in conventional medicine.",
  levels: LEVELS,
  rubric: [
    ["Accuracy", ["States the rule and both reasons correctly.", "Mostly correct.", "Partly correct.", "Largely wrong."]],
    ["Context", ["Places the rule against compound prescribing and notes the 1833 episode.", "Some context.", "Little.", "None."]],
    ["Comparison", ["Distinguishes clearly by testing, not number.", "Mostly clear.", "Confused.", "Absent."]],
    ["Judgement", ["Shows the principle's wider reach and its limits.", "Balanced.", "One-sided.", "None."]],
  ],
  standard: MASTERY,
};

const REFS = [null,
  { t: "Hahnemann, S. <i>Organon of Medicine</i>, 6th ed. Tr. William Boericke. Philadelphia: Boericke & Tafel, 1921.", s: "Primary · public domain" },
  { t: "Hahnemann, S. “Sind die Hindernisse der Gewißheit und Einfachheit der practischen Arzneykunde unübersteiglich?” <i>Journal der practischen Arzneykunde</i> 4 (1797).", s: "Primary · public domain" },
  { t: "Hahnemann, S. <i>Organon der Heilkunst</i>, 5th ed. Dresden and Leipzig, 1833.", s: "Primary · public domain" },
  { t: "Hahnemann, S. <i>Organon der rationellen Heilkunde</i>. Dresden, 1810.", s: "Primary · public domain" },
  { t: "Histories of pharmacy on theriac and compound prescriptions.", s: "Secondary · scholarly" },
  { t: "Histories of homeopathy on Aegidi's double remedies and on combination products (e.g. Haehl 1922; later surveys).", s: "Secondary · historical" },
  { t: "World Health Organization treatment guidelines for tuberculosis and HIV.", s: "Research · official guidance" },
  { t: "Clinical literature on polypharmacy and deprescribing in older adults.", s: "Research" },
];

const VOCAB = {
  theriac: ["Theriac", "A celebrated compound preparation, descended from ancient antidotes, containing dozens of ingredients."],
  double: ["Double remedies", "Aegidi's 1833 proposal to give two homeopathic remedies together; considered and withdrawn by Hahnemann."],
  complex: ["Combination homeopathy", "Products combining several homeopathic substances, often sold for a named complaint; also called complex homeopathy."],
  polypharmacy: ["Polypharmacy", "The use of many medicines at once by one patient; a recognised medical concern."],
};

const TIMELINE = [
  { y: "1796", t: "Similars", d: "The essay on a new principle.", ev: "D", ref: 1, at: "p2" },
  { y: "1797", t: "Simplicity", d: "The essay on certainty and simplicity.", ev: "D", ref: 2, at: "p2", key: true },
  { y: "1810", t: "Organon", d: "First edition.", ev: "D", ref: 4, at: "p1" },
  { y: "1833", t: "Double remedies", d: "Aegidi's proposal; fifth edition published without it.", ev: "T", ref: 6, at: "p4" },
  { y: "1900s", t: "Combinations", d: "Combination products spread, especially in Germany.", ev: "D", ref: 6, at: "p5" },
  { y: "1921", t: "Sixth edition", d: "§273 in its final form.", ev: "D", ref: 1, at: "p1" },
];

writeLesson("core-homeopathic-philosophy-03.json", {
  meta: { courseLabel: "Course 301.2", lessonNo: "III", school: "School of Homeopathic Studies", title: "The Single Remedy", subtitle: "One medicine at a time, and why the principle reaches beyond homeopathy", plateCaption: "This lesson's plate", mastheadAlt: "Woodcut portrait of Samuel Hahnemann, Světozor, 1835 (public domain)" },
  assets: { masthead: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", hahnemann: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", plate: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg" },
  sections: { letter, objectives, lecture, archives, laboratory: laboratoryPart(EXERCISES), seminar: seminarPart({
    intro: "The single remedy is a rule of one system and a principle of all careful inquiry. These cases ask you to see both.",
    c1: { title: "Three readers of the rule", reminder: "§273 forbids more than one medicine at a time. Combination products set it aside; conventional medicine tests its combinations.", notes: [
      "<b>Hahnemann's hesitation.</b> He considered double remedies in 1833. None of the readers mentions it.",
      "<b>Testing, not number.</b> The pharmacologist's point applies to every kind of medicine.",
      "<b>Practicality.</b> The makers' argument is about convenience, not knowledge.",
      "<b>Polypharmacy.</b> Medicine's own version of Hahnemann's worry.",
    ] },
    c2: { title: "The long list, in 2026", why: "Why it's here: clients often take many products at once, and ask what is working.", scenario: "A client takes six supplements and a homeopathic combination product for her sleep, began three of them last month, and asks you which one is helping.", writePrompt: "What would you tell her? Two or three sentences." },
  }), notebook: notebookPart("III"), examination: examinationPart("III") },
  data: {
    SECTIONS, REFS, VOCAB, TIMELINE, ANNOT: {}, PLATE_NOTES: [], EXERCISES, READERS, EVID, CASE2, WRITTEN,
    PRINTED: { ...PRINTED_DEFAULT, lecture: ["The rule rests on two reasons: knowledge (provings) and observation (what acted).", "Testing, not the number of ingredients, is what separates a sound combination from an unsound one."], archives: ["Read §273 for its strength of language, and §274 for its reason."] },
    QUIZ_ME: [
      { q: "Give Hahnemann's two reasons for the single remedy.", a: "Only single substances have known effects from provings; and only one change at a time shows what acted." },
      { q: "What happened in 1833?", a: "Aegidi proposed double remedies; Hahnemann considered and then withdrew them." },
      { q: "What is polypharmacy?", a: "Many medicines at once in one patient; a recognised concern." },
      { q: "Why are some conventional combinations standard treatment?", a: "Because the combination itself has been tested." },
    ],
    SCHOLAR_KB: [
      { k: ["§273", "273", "single", "one medicine", "rule"], a: "§273: in no case is it necessary, and therefore not permissible, to give more than one single, simple medicinal substance at a time. §274 gives the reason: single medicines' effects are known from provings; mixtures' are not.", c: [1] },
      { k: ["theriac", "compound", "polypharmac", "eighteenth"], a: "Eighteenth-century pharmacy prized compounds such as theriac, with dozens of ingredients. Hahnemann's 1797 essay argued that simplicity was the road to certainty.", c: [2, 5] },
      { k: ["aegidi", "double", "1833"], a: "In 1833 Aegidi proposed double remedies. Hahnemann considered allowing them in the fifth edition, then withdrew the proposal. The details come largely from later accounts.", c: [6] },
      { k: ["combination", "complex", "product", "cold"], a: "Combination (“complex”) homeopathic products mix several remedies, often for a named complaint. Classical homeopaths reject them; makers argue they are practical.", c: [6] },
      { k: ["conventional", "tuberculosis", "hiv", "tested", "interaction"], a: "Conventional medicine uses tested combinations, for tuberculosis and HIV for example; each drug and the combination are studied because drugs interact. Polypharmacy is a recognised concern.", c: [7, 8] },
      { k: ["which helped", "supplement", "one thing", "experiment", "client"], a: "With many changes at once, nobody can tell what helped. A client's full list belongs with their doctor or pharmacist, who can check it for interactions.", c: [8] },
    ],
    SCHOLAR_EXPLAIN: {
      letter: "The letter sets the rule against the compound prescriptions of Hahnemann's youth.",
      objectives: "Objectives III and V carry the most weight: Hahnemann's reasons, and applying the principle safely.",
      lecture: "The lecture covers the rule (I), the pharmacy it opposed (II), the reasons (III), the double remedies (IV), combination homeopathy (V), conventional combinations (VI) and the wider lesson (VII).",
      archives: "Start with §273; then the 1797 essay and the double remedies.",
      laboratory: "The exercises classify practices, separate the two reasons, and ask whether a cause can be told.",
      seminar: "Case 1 reads the rule three ways. Case 2 applies it to a client with a long list.",
      notebook: "Your notebook gathers your notes, bookmarks and responses. Review it before the examination.",
      examination: "I can explain the lesson's ideas, but not the examination's questions.",
    },
    SCHOLAR_DOCTRINE: "Sort this lesson's claims into three kinds. <b>Rule:</b> one medicine at a time (§273). <b>Reasons:</b> provings give knowledge of single substances; one change at a time shows what acted. <b>Practice:</b> classical, combination and conventional approaches differ.",
    SCHOLAR_COMPARE: "<b>Combination homeopathy</b> mixes untested remedies for convenience. <b>Conventional combination therapy</b> tests the combination itself. The difference is not the number of ingredients but whether the whole has been studied.",
    SCHOLAR_FALLBACK: "I don't have a prepared answer to that in this demonstration. Try asking about §273, theriac, the double remedies, combination products, conventional combinations, or a client with many supplements.",
    SEMINAR_INSIGHT: "Nobody mentioned 1833. Hahnemann himself considered double remedies before keeping the rule. The rule was a reasoned decision, which is the strongest way to teach it.",
    REQUIRE: { keyDoc: { id: "s273", label: "Open “The Organon, §§273–274: one medicine at a time”" }, minDocs: 3, plateNotes: 0, reflectionMin: 25 },
    MINW: 120, PASS: 7, NQ: 9,
  },
  exam: { pool: POOL, slots: SLOTS, objectives: OBJ },
});
