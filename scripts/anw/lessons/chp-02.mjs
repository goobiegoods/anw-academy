/**
 * Course 301.2, Core Homeopathic Philosophy, Lesson II: "The Law of Similars".
 * Builds prisma/curriculum/anw/core-homeopathic-philosophy-02.json. Dossier: design/benchmark/chp-lesson-02-dossier.md
 */
import { letterPart, objectivesPart, DEFAULT_PLAN, lecturePart, twocol, archiveDoc, archivesPart, laboratoryPart, seminarPart, notebookPart, examinationPart, SECTIONS, SLOTS, LEVELS, MASTERY, PRINTED_DEFAULT, writeLesson } from "./_build.mjs";

const letter = letterPart([
  "In the History of Homeopathy you watched Hahnemann take cinchona bark and record what followed. In this lesson we study the principle he drew from that experiment and set at the centre of his system: that a medicine can cure in the sick the kind of symptoms it produces in the healthy.",
  "Hahnemann called it a law of nature. We shall read his statement of it, look at the much older sources he drew on, follow his argument against the two other ways of treating that he saw around him, and ask what modern pharmacology and immunology have to say about the examples he gave.",
  "Your aim is to understand the principle exactly as he stated it, and to know the difference between an analogy that supports a principle and a test that confirms it.",
]);

const objectives = objectivesPart([
  "State the principle of similars as Hahnemann formulated it in 1796 and in the <i>Organon</i>.",
  "Identify older statements of the idea, from the Hippocratic writings onward.",
  "Distinguish the homeopathic, antipathic and allopathic ways of treating, in Hahnemann's terms.",
  "Explain Hahnemann's account of primary and secondary action, and its relation to modern rebound effects.",
  "Distinguish analogies offered for the principle, such as vaccination, from tests of it.",
], DEFAULT_PLAN);

const lecture = lecturePart("The law of similars", [
  { title: "The principle", body: `<p><i>Similia similibus curentur</i>: let likes be cured by likes. In its plain form, the principle says that a substance able to produce certain symptoms in a healthy person can cure similar symptoms in a sick one [[D:1]].</p>
  <p>Hahnemann first set it out in 1796, in an essay in Hufeland's medical journal, <i>On a New Principle for Ascertaining the Curative Powers of Drugs</i> [[D:2]]. Fourteen years later it became the foundation of the <i>Organon</i>, where he called it a law of nature [[D:1]].</p>` },
  { title: "Older than Hahnemann", body: `<p>The idea is ancient. A Hippocratic treatise, <i>Places in Man</i>, states that disease can be produced by similar things, and cured by the application of similar things [[D:4]]. In the sixteenth century Paracelsus wrote in a similar spirit, and Hahnemann himself gathered earlier physicians' remarks on cures by similars in the introduction to the <i>Organon</i> [[D:1]].</p>
  <p>What was new was not the thought but the method: Hahnemann made similarity a rule for every prescription, and required that a medicine's effects first be learned by proving it on the healthy [[I:1]].</p>` },
  { title: "The law in the Organon", body: `<p>In §26 Hahnemann states the law in its fullest form: a weaker {{dynamic|dynamic}} affection is permanently extinguished in the living organism by a stronger one, if the stronger, while differing in kind, is very similar to the weaker in its manifestations [[D:1]].</p>
  <p>The law has two parts: similarity of symptoms, and greater strength in the medicinal disease. Together they explain, in his system, why the remedy must be well matched, and why it is given in a form strong enough to act but no stronger than needed [[I:1]].</p>` },
  { title: "Three ways of treating", body: `<p>Hahnemann saw three ways of treating disease [[D:1]]. The {{homeopathic|homeopathic}}: a medicine producing similar symptoms. The {{antipathic|antipathic}}: a medicine producing the opposite, such as opium for pain or a purgative for constipation. And the {{allopathic|allopathic}}: a medicine producing effects unrelated to the disease, such as bleeding or blistering to draw illness elsewhere.</p>
  <p>He coined the word “allopathy” for the medicine around him [[D:1]]. It has since come to be used, loosely and often with an edge, for conventional medicine as a whole, which is not what he meant and not how modern medicine works [[I:]].</p>`, now: "Few physicians today would describe themselves as allopaths. The word is Hahnemann's, and it was a polemical one." },
  { title: "Primary and secondary action", body: `<p>Hahnemann's argument against antipathic treatment rested on an observation. A medicine's first effect, its {{primary|primary action}}, is followed by the body's counter-reaction, its secondary action, often in the opposite direction [[D:1]]. So opium first brings sleep, then sleeplessness; a laxative relieves, then constipates [[D:1]]. Palliation by opposites, he concluded, gives relief at the price of a later relapse.</p>
  <p>Modern pharmacology recognises something comparable in “rebound” effects: congestion returning worse after prolonged use of decongestant nasal sprays, or sleeplessness after stopping some sleeping medicines [[R:7]]. The resemblance is real, but it is a resemblance in a limited set of cases, not a confirmation of the law of similars [[I:]].</p>` },
  { title: "Vaccination and other analogies", body: `<p>Hahnemann pointed to Edward Jenner's cowpox inoculation, published in 1798, as an instance of one disease protecting against a similar one [[D:1]]. Homeopaths have cited vaccination ever since, and in recent decades also {{hormesis|hormesis}}, the observation that some substances have opposite effects at low and high doses [[C:]].</p>
  <p>Neither is evidence for the law. Vaccines work because the immune system learns to recognise specific molecules, and they are tested in controlled trials; hormesis concerns dose, not similarity of symptoms [[R:6]]. An analogy can make a principle easier to understand. Only a test can show that it holds [[I:]].</p>` },
  { title: "Reading the law today", body: `<p>For a student, the law of similars should be understood exactly: what Hahnemann claimed, the observations he drew on, and the requirement, essential to him, that similarity be established from careful provings, not from guesswork [[I:]].</p>
  <p>Whether medicines chosen this way act beyond placebo is the question the research reviews of the History course addressed. The law itself remains a principle of the homeopathic system, and should be described as one [[I:]].</p>`, now: "When someone says “that's just like a vaccine”, ask whether they mean an analogy or a test." },
], twocol("The law rests on", [
  "Observations of medicines' effects on the healthy, recorded in provings.",
  "Older medical writing, from the Hippocratic corpus onward.",
  "Hahnemann's reasoning about primary and secondary action.",
], "The law is not shown by", [
  "Vaccination, which works by a different, tested mechanism.",
  "Hormesis, which concerns dose rather than similarity.",
  "Its age: an idea can be ancient and still untested.",
]), "In a few sentences: what is the difference between an analogy that makes a principle plausible and a test that confirms it? Use the law of similars as your example.");

const archives = archivesPart([
  archiveDoc({ id: "law26", year: "1842 · 1921", title: "The Organon, §26: the law stated", small: "Sixth edition, tr. William Boericke, 1921",
    prov: { source: "Hahnemann, <i>Organon</i>, 6th ed. [1]", form: "Short extract in English translation", status: "Public domain; wording to be checked against the 1921 printing" },
    lookFor: ["The two conditions the law sets.", "The word “dynamic”."],
    body: `<blockquote>A weaker dynamic affection is permanently extinguished in the living organism by a stronger one, if the latter (whilst differing in kind) is very similar to the former in its manifestations.<cite>§26</cite></blockquote>
      <p><b>Commentary.</b> Hahnemann calls this a law of nature. Read as a historian, it is his generalisation from provings, clinical experience and older medical writing. It states the principle; it does not test it.</p>` }),
  archiveDoc({ id: "essay1796", year: "1796", title: "On a New Principle for Ascertaining the Curative Powers of Drugs", small: "Hufeland's <i>Journal der practischen Arzneykunde</i>",
    prov: { source: "Hahnemann 1796 [2]", form: "Summary by the Academy", status: "Public domain; summarised" },
    lookFor: ["How Hahnemann frames the problem: knowing what drugs do."],
    body: `<p>Hahnemann argues that the curative powers of medicines can be learned only by observing their effects, and proposes the rule that a medicine producing a set of symptoms should be used against a disease with similar symptoms. He surveys known medicines in that light.</p>
      <p><b>Commentary.</b> The essay is the first public statement of the principle, six years after the cinchona experiment and fourteen before the <i>Organon</i>.</p>` }),
  archiveDoc({ id: "places", year: "5th–4th c. BCE", title: "The Hippocratic Places in Man", small: "A precedent for cure by similars",
    prov: { source: "Hippocratic corpus [4]", form: "Summary by the Academy", status: "Modern translations exist (Loeb); wording here is a paraphrase" },
    lookFor: ["That the same text also describes cure by opposites."],
    body: `<p>The treatise says that disease may arise through similar things, and that similar things applied can cure it. It also describes cure by opposites, in the same work.</p>
      <p><b>Commentary.</b> Ancient medicine held both principles side by side. Hahnemann chose one and made it a universal rule.</p>` }),
  archiveDoc({ id: "action", year: "1842 · 1921", title: "The Organon on primary and secondary action", small: "Sixth edition, §§63–64, with examples",
    prov: { source: "Hahnemann, <i>Organon</i> [1]", form: "Summary by the Academy", status: "Public domain; paragraph numbers to be checked" },
    lookFor: ["The examples Hahnemann gives.", "His conclusion about palliation."],
    body: `<p>Every medicine first alters the vital force (primary action); the body then reacts (secondary action), often in the opposite direction. Hahnemann gives examples of palliatives whose relief is followed by a return, sometimes worse, of the complaint.</p>
      <p><b>Commentary.</b> Some of his examples correspond to what pharmacology now calls rebound effects. The correspondence is partial: rebound is well documented for some drugs and absent for many others.</p>` }),
]);

const EXERCISES = {
  kind: { n: 1, tab: "Which way of treating?", title: "Homeopathic, antipathic or allopathic?", lede: "In Hahnemann's terms, which way of treating does each describe?", cats: ["Homeopathic", "Antipathic", "Allopathic"], items: [
    { s: "Opium given for pain.", a: 1, w: "An opposite effect: antipathic, in his terms." },
    { s: "A medicine that produces fever and chills in the healthy, given for a fever with chills.", a: 0, w: "Similar symptoms." },
    { s: "Bleeding a patient to draw the illness away.", a: 2, w: "An effect unrelated to the disease." },
    { s: "A purgative given for constipation.", a: 1, w: "The opposite of the complaint." },
    { s: "A blister raised on the skin for an internal complaint.", a: 2, w: "A derivative method, “allopathic” in his sense." },
    { s: "Cinchona, which produced fever-like symptoms in Hahnemann, given for intermittent fever.", a: 0, w: "The founding example." },
  ] },
  pa: { n: 2, tab: "Primary or secondary?", title: "Primary or secondary action?", lede: "In Hahnemann's account, is each the medicine's <b>primary</b> action or the body's <b>secondary</b> action?", cats: ["Primary", "Secondary"], items: [
    { s: "Drowsiness soon after opium.", a: 0, w: "The medicine's first effect." },
    { s: "Wakefulness after the opium wears off.", a: 1, w: "The counter-reaction." },
    { s: "Relief of constipation after a laxative.", a: 0, w: "The first effect." },
    { s: "Constipation returning, worse, after repeated laxatives.", a: 1, w: "The secondary action he warned of." },
    { s: "Congestion returning after a decongestant spray is stopped.", a: 1, w: "A modern rebound effect, comparable to his secondary action." },
  ] },
  test: { n: 3, tab: "Analogy or test?", title: "Analogy or test?", lede: "Is each an <b>analogy</b> that makes the principle plausible, or a <b>test</b> that could confirm or refute it?", cats: ["Analogy", "Test"], items: [
    { s: "Vaccination: one disease protecting against a similar one.", a: 0, w: "An analogy; vaccines work by immune recognition." },
    { s: "A placebo-controlled trial of remedies chosen by similarity.", a: 1, w: "A test of whether the chosen remedies act." },
    { s: "Hormesis: low and high doses with opposite effects.", a: 0, w: "An analogy about dose, not similarity." },
    { s: "The Hippocratic statement that similars cure.", a: 0, w: "A precedent, not a test." },
    { s: "Comparing outcomes of matched and unmatched remedies, blind.", a: 1, w: "This would test the role of similarity itself." },
  ] },
};

const READERS = [
  { who: "A homeopath, today", says: "Vaccination is the law of similars in action. Medicine adopted our principle without admitting it.", uses: [2], note: "Uses Hahnemann's own cowpox example. Leaves aside how vaccines are now known to work." },
  { who: "A pharmacologist, today", says: "Rebound effects are real, and so is hormesis. But neither has anything to do with matching symptoms.", uses: [3, 4], note: "Separates mechanisms. Says little about why the principle persuaded Hahnemann." },
  { who: "A historian of medicine", says: "Cure by similars is as old as the Hippocratic writings. So is cure by opposites.", uses: [0], note: "Places the idea in its long history." },
];
const EVID = ["The Hippocratic Places in Man describes cure by similars, and by opposites", "Organon §26 states the law as a law of nature", "Hahnemann cited Jenner's cowpox inoculation as cure by a similar disease", "Rebound effects are documented for some drugs", "Hormesis concerns opposite effects at different doses", "Hahnemann required similarity to be established from provings on the healthy"];
const CASE2 = {
  q: "Which response best applies this lesson?",
  o: ["Explain that vaccination is an analogy Hahnemann used, but vaccines work by immune recognition and are tested in trials, so the comparison does not confirm the law", "Agree: vaccines prove homeopathy", "Say vaccines and homeopathy are both unproven", "Avoid the question"], a: 0,
  w: "Accurate on both counts: fair to Hahnemann's use of the example, and clear about what it does and does not show.",
};

const POOL = [
  { id: "q1", kind: "Recall", q: "Where did Hahnemann first publish the principle of similars, in 1796?", o: ["In an essay in Hufeland's medical journal", "In the first <i>Organon</i>", "In <i>The Chronic Diseases</i>", "In a letter to Hering"], w: "<i>On a New Principle for Ascertaining the Curative Powers of Drugs</i>." },
  { id: "q2", kind: "Recall", q: "Which word did Hahnemann coin for treatment by medicines unrelated to the disease?", o: ["Allopathy", "Antipathy", "Homeostasis", "Hormesis"], w: "“Allopathy”, a polemical term." },
  { id: "q14", kind: "Recall", q: "Whose inoculation did Hahnemann cite as an instance of cure by a similar disease?", o: ["Edward Jenner's cowpox inoculation", "Louis Pasteur's rabies vaccine", "Robert Koch's tuberculin", "William Harvey's circulation"], w: "Jenner, 1798." },
  { id: "q3", kind: "Conceptual", q: "What two conditions does §26 set for one affection to extinguish another?", o: ["The second must be similar in its manifestations and stronger", "The second must be opposite and weaker", "Both must be identical", "The second must be chemical"], w: "Similarity and greater strength." },
  { id: "q4", kind: "Conceptual", q: "What is antipathic treatment, in Hahnemann's terms?", o: ["Treating with a medicine that produces the opposite of the symptoms", "Treating with similar symptoms", "Treating by bleeding", "Treating with no medicine"], w: "Contraria contrariis: palliation by opposites." },
  { id: "q16", kind: "Conceptual", q: "Why, for Hahnemann, must a medicine be proved on the healthy before use?", o: ["Because similarity can only be established if the medicine's own effects are known", "Because healthy people recover faster", "Because the law forbids treating the sick", "Because provings measure the vital force"], w: "The law needs knowledge of drug effects." },
  { id: "q5", kind: "Interpretation of a source", src: "Organon §26: “A weaker dynamic affection is permanently extinguished in the living organism by a stronger one, if the latter (whilst differing in kind) is very similar to the former in its manifestations.”", q: "What kind of statement is this?", o: ["A general law asserted by Hahnemann, not a report of a test", "The result of a controlled trial", "A definition of allopathy", "A rule for potency"], w: "He states the law; it remains to be tested." },
  { id: "q6", kind: "Interpretation of a source", src: "The Hippocratic <i>Places in Man</i> describes disease cured by similars; the same work also describes cure by opposites.", q: "What does this suggest about ancient medicine?", o: ["It held both principles side by side; Hahnemann chose one as universal", "It was entirely homeopathic", "It rejected cure by similars", "It used potencies"], w: "Hahnemann's novelty was making one rule universal." },
  { id: "q7", kind: "Comparative reasoning", q: "How does a rebound effect differ from the law of similars?", o: ["Rebound is a documented counter-reaction to some drugs; it does not show that similar remedies cure", "They are the same thing", "Rebound proves the law", "Rebound applies only to homeopathic remedies"], w: "A resemblance in limited cases is not a confirmation." },
  { id: "q8", kind: "Comparative reasoning", q: "Why is vaccination not evidence for the law of similars?", o: ["Vaccines work through immune recognition of specific molecules, and are tested in trials", "Vaccines do not work", "Vaccines are homeopathic remedies", "Hahnemann invented vaccination"], w: "A different, tested mechanism." },
  { id: "q9", kind: "Historical judgement", q: "What was new in Hahnemann's use of the principle?", o: ["He made similarity a rule for every prescription, grounded in provings", "He was the first to think of it", "He abandoned it later", "He took it from Kent"], w: "The method, not the thought, was new." },
  { id: "q13", kind: "Historical judgement", q: "How should the word “allopathy” be understood?", o: ["As Hahnemann's polemical term for the medicine of his time", "As the official name of modern medicine", "As a kind of homeopathy", "As a neutral scientific term"], w: "It describes bleeding, blistering and the like, in his usage." },
  { id: "q10", kind: "Then and now", q: "How should the law of similars be described today?", o: ["As the central principle of the homeopathic system, whose clinical value is a matter for testing", "As a proven law of nature", "As a principle adopted by modern pharmacology", "As identical to vaccination"], w: "Accurate, neither overstated nor dismissive." },
  { id: "q11", kind: "Case analysis", q: "A client says: “Like cures like: that's how vaccines work.” What is the best response?", o: ["Explain that it is an analogy, but vaccines work differently and are tested in trials", "Agree completely", "Tell them vaccines are dangerous", "Change the subject"], w: "Accurate and respectful." },
  { id: "q12", kind: "Sequence", type: "order", q: "Put these in chronological order, earliest first.", o: ["The Hippocratic <i>Places in Man</i>", "Hahnemann's essay on a new principle", "Jenner's cowpox inoculation published", "The first <i>Organon</i>"], w: "Antiquity, 1796, 1798, 1810." },
  { id: "q15", kind: "Vocabulary", q: "“Hormesis” refers to:", o: ["Opposite effects of a substance at low and high doses", "Cure by similars", "A homeopathic potency", "The vital force"], w: "A dose-response phenomenon." },
];
const OBJ = { q1: [1], q2: [3], q14: [5], q3: [1], q4: [3], q16: [1], q5: [1, 5], q6: [2], q7: [4], q8: [5], q9: [2], q13: [3], q10: [5], q11: [5], q12: [1, 2], q15: [4] };

const WRITTEN = {
  q: "In 150 to 250 words, state the law of similars as Hahnemann formulated it, explain his argument against antipathic treatment, and explain why vaccination is an analogy for the law rather than evidence for it.",
  levels: LEVELS,
  rubric: [
    ["Accuracy", ["States the law and its two conditions correctly.", "Mostly correct.", "Partly correct.", "Largely wrong."]],
    ["Hahnemann's argument", ["Explains primary and secondary action and his case against palliation.", "Explains most of it.", "Mentions it without explanation.", "Absent."]],
    ["Analogy and test", ["Distinguishes clearly, with the vaccine example.", "Distinguishes with minor confusion.", "Confuses them.", "Absent."]],
    ["Judgement", ["Fair to the tradition and clear about evidence.", "Balanced.", "One-sided.", "None."]],
  ],
  standard: MASTERY,
};

const REFS = [null,
  { t: "Hahnemann, S. <i>Organon of Medicine</i>, 6th ed. Tr. William Boericke. Philadelphia: Boericke & Tafel, 1921.", s: "Primary · public domain" },
  { t: "Hahnemann, S. “Versuch über ein neues Princip zur Auffindung der Heilkräfte der Arzneisubstanzen.” <i>Journal der practischen Arzneykunde</i> 2 (1796).", s: "Primary · public domain" },
  { t: "Jenner, E. <i>An Inquiry into the Causes and Effects of the Variolae Vaccinae</i>. London, 1798.", s: "Primary · public domain" },
  { t: "Hippocrates. <i>Places in Man</i>. In <i>Hippocrates</i>, vol. VIII, ed. and tr. P. Potter. Loeb Classical Library. Cambridge, MA, 1995.", s: "Primary · ancient text, modern translation" },
  { t: "Paracelsus. Writings, sixteenth century; as summarised in histories of medicine.", s: "Primary · summarised" },
  { t: "Textbooks of immunology and toxicology on vaccine mechanisms and on hormesis.", s: "Research · reference" },
  { t: "Pharmacology references on rebound effects (for example, rebound congestion after topical decongestants).", s: "Research · reference" },
];

const VOCAB = {
  dynamic: ["Dynamic", "In Hahnemann's usage, acting on the vital force rather than mechanically or chemically."],
  homeopathic: ["Homeopathic", "Treating with a medicine able to produce symptoms similar to the disease."],
  antipathic: ["Antipathic", "Treating with a medicine that produces the opposite of the symptoms; palliation by opposites."],
  allopathic: ["Allopathic", "Hahnemann's term for treatment by effects unrelated to the disease, such as bleeding."],
  primary: ["Primary action", "In Hahnemann's account, a medicine's first effect, followed by the body's counter-reaction (secondary action)."],
  hormesis: ["Hormesis", "A dose-response pattern in which a substance has opposite effects at low and high doses."],
};

const TIMELINE = [
  { y: "c. 400 BCE", t: "Places in Man", d: "A Hippocratic precedent.", ev: "D", ref: 4, at: "p2" },
  { y: "1500s", t: "Paracelsus", d: "Writes in a similar spirit.", ev: "D", ref: 5, at: "p2" },
  { y: "1790", t: "Cinchona", d: "Hahnemann's experiment.", ev: "D", ref: 1, at: "p1" },
  { y: "1796", t: "New principle", d: "The essay in Hufeland's journal.", ev: "D", ref: 2, at: "p1", key: true },
  { y: "1798", t: "Jenner", d: "Cowpox inoculation published.", ev: "D", ref: 3, at: "p6" },
  { y: "1810", t: "Organon", d: "The law at the centre of the system.", ev: "D", ref: 1, at: "p3" },
];

writeLesson("core-homeopathic-philosophy-02.json", {
  meta: { courseLabel: "Course 301.2", lessonNo: "II", school: "School of Homeopathic Studies", title: "The Law of Similars", subtitle: "The principle, its sources, and the difference between analogy and test", plateCaption: "This lesson's plate", mastheadAlt: "Woodcut portrait of Samuel Hahnemann, Světozor, 1835 (public domain)" },
  assets: { masthead: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", hahnemann: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", plate: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg" },
  sections: { letter, objectives, lecture, archives, laboratory: laboratoryPart(EXERCISES), seminar: seminarPart({
    intro: "A principle can be supported by examples, by history and by tests. These cases ask you to tell them apart.",
    c1: { title: "Three readers of the law", reminder: "Hahnemann stated the law in 1796 and in §26 of the Organon, cited older writers and Jenner's cowpox, and argued against palliation by opposites.", notes: [
      "<b>Hahnemann's own condition.</b> Similarity must be established from provings on the healthy. None of the three readers mentions it.",
      "<b>Vaccination.</b> Hahnemann's example, but explained today by immunology.",
      "<b>Rebound.</b> A real effect for some drugs, comparable to his secondary action.",
      "<b>Ancient medicine.</b> Held similars and opposites side by side.",
    ] },
    c2: { title: "The vaccine comparison, in 2026", why: "Why it's here: clients often meet the law of similars through this comparison.", scenario: "A client tells you: “Like cures like. That's exactly how vaccines work, so homeopathy must be proven.”", writePrompt: "How would you answer, accurately and respectfully? Two or three sentences." },
  }), notebook: notebookPart("II"), examination: examinationPart("II") },
  data: {
    SECTIONS, REFS, VOCAB, TIMELINE, ANNOT: {}, PLATE_NOTES: [], EXERCISES, READERS, EVID, CASE2, WRITTEN,
    PRINTED: { ...PRINTED_DEFAULT, lecture: ["“Allopathy” is Hahnemann's word, and it was polemical.", "An analogy can make a principle plausible; only a test can confirm it."], archives: ["Read §26 for its two conditions: similarity and strength."] },
    QUIZ_ME: [
      { q: "What are the two conditions of §26?", a: "The stronger affection must be similar in manifestations, and stronger." },
      { q: "Name Hahnemann's three ways of treating.", a: "Homeopathic, antipathic, allopathic." },
      { q: "What is secondary action?", a: "The body's counter-reaction after a medicine's first effect." },
      { q: "When and where did Hahnemann first publish the principle?", a: "1796, in Hufeland's journal." },
    ],
    SCHOLAR_KB: [
      { k: ["similars", "similia", "like cures like", "principle", "law"], a: "The principle of similars: a substance that produces symptoms in the healthy can cure similar symptoms in the sick. Hahnemann first published it in 1796 and called it a law of nature in the Organon (§26).", c: [1, 2] },
      { k: ["§26", "26", "stronger", "weaker"], a: "§26: a weaker dynamic affection is permanently extinguished by a stronger one, if the stronger is very similar in its manifestations. Two conditions: similarity and strength.", c: [1] },
      { k: ["hippocrat", "places in man", "paracelsus", "older", "ancient"], a: "The Hippocratic Places in Man describes cure by similars, and also by opposites. Paracelsus wrote in a similar spirit. Hahnemann's novelty was making similarity a universal rule grounded in provings.", c: [4, 5] },
      { k: ["allopath", "antipath", "opposite", "palliat", "three ways"], a: "Hahnemann distinguished homeopathic (similar), antipathic (opposite) and allopathic (unrelated) treatment. He coined “allopathy” as a polemical term for the medicine of his time.", c: [1] },
      { k: ["primary", "secondary", "rebound"], a: "Primary action is a medicine's first effect; secondary action is the body's counter-reaction. Some modern rebound effects resemble it, but that is a resemblance in limited cases, not a confirmation of the law.", c: [1, 7] },
      { k: ["vaccin", "jenner", "cowpox", "hormesis", "proof", "proven"], a: "Hahnemann cited Jenner's cowpox inoculation. Vaccines work through immune recognition and are tested in trials; hormesis concerns dose. Both are analogies, not evidence for the law.", c: [3, 6] },
    ],
    SCHOLAR_EXPLAIN: {
      letter: "The letter connects this lesson to the cinchona experiment and sets its aim: telling analogy from test.",
      objectives: "Objectives IV and V carry the most weight: primary and secondary action, and analogy versus test.",
      lecture: "The lecture covers the principle (I), its precedents (II), §26 (III), the three ways of treating (IV), primary and secondary action (V), the analogies (VI) and reading the law today (VII).",
      archives: "Start with §26; then read the 1796 essay summary and the Hippocratic precedent.",
      laboratory: "The exercises classify ways of treating, primary and secondary action, and analogies versus tests.",
      seminar: "Case 1 reads the law three ways. Case 2 applies the lesson to the vaccine comparison.",
      notebook: "Your notebook gathers your notes, bookmarks and responses. Review it before the examination.",
      examination: "I can explain the lesson's ideas, but not the examination's questions.",
    },
    SCHOLAR_DOCTRINE: "Sort this lesson's claims into three kinds. <b>Principle:</b> likes cure likes (§26). <b>Observation:</b> medicines have primary and secondary actions; some drugs show rebound. <b>Analogy:</b> vaccination and hormesis, offered in support but working by other mechanisms.",
    SCHOLAR_COMPARE: "<b>Antipathic</b> treatment opposes the symptom and, Hahnemann argued, invites a rebound. <b>Homeopathic</b> treatment matches the symptom, aiming at a lasting cure. The first is palliation; the second is his ideal.",
    SCHOLAR_FALLBACK: "I don't have a prepared answer to that in this demonstration. Try asking about the principle, §26, the Hippocratic precedent, allopathy, primary and secondary action, or vaccination.",
    SEMINAR_INSIGHT: "Nobody used Hahnemann's own condition. For him, similarity had to be established from careful provings on the healthy, not assumed. That requirement is the most rigorous part of the principle, and the most often forgotten.",
    REQUIRE: { keyDoc: { id: "law26", label: "Open “The Organon, §26: the law stated”" }, minDocs: 3, plateNotes: 0, reflectionMin: 25 },
    MINW: 120, PASS: 7, NQ: 9,
  },
  exam: { pool: POOL, slots: SLOTS, objectives: OBJ },
});
