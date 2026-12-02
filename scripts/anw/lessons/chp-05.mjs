/**
 * Course 301.2, Core Homeopathic Philosophy, Lesson V: "The Minimum Dose".
 * Builds prisma/curriculum/anw/core-homeopathic-philosophy-05.json. Dossier: design/benchmark/chp-lesson-05-dossier.md
 */
import { letterPart, objectivesPart, DEFAULT_PLAN, lecturePart, twocol, archiveDoc, archivesPart, laboratoryPart, seminarPart, notebookPart, examinationPart, SECTIONS, SLOTS, LEVELS, MASTERY, PRINTED_DEFAULT, writeLesson } from "./_build.mjs";

const letter = letterPart([
  "In the last lesson you studied how remedies are prepared. In this one we study how much of a remedy Hahnemann gave, how often, and why: the doctrine of the minimum dose.",
  "It is easy to misunderstand this doctrine as a slogan, “less is more”. Hahnemann meant something more precise, and he changed his practice more than once. We shall read what he wrote, set it against the “heroic” medicine of his time, follow the later Kentian rule of a single dose followed by waiting, and compare all of this with how modern pharmacology thinks about dose.",
  "The lesson ends with a point that matters for every practitioner: knowing when a change in a client's condition is a question for theory, and when it is a question for a doctor.",
]);

const objectives = objectivesPart([
  "State Hahnemann's doctrine of the minimum dose, in the words of the <i>Organon</i>.",
  "Explain the doctrine against the “heroic” medicine of Hahnemann's time.",
  "Describe how Hahnemann's practice of repeating doses changed, and how it differs from the later rule of a single dose and waiting.",
  "Compare the homeopathic minimum dose with the pharmacological idea of a minimum effective dose.",
  "Recognise when a worsening of symptoms requires medical assessment, whatever the theory of aggravation suggests.",
], DEFAULT_PLAN);

const lecture = lecturePart("The minimum dose", [
  { title: "The doctrine", body: `<p>In §275 of the <i>Organon</i> Hahnemann wrote that the suitability of a medicine for a case depends not only on its accurate selection but equally on the proper size, or rather smallness, of the dose [[D:1]]. In the paragraphs that follow he argues that the dose should be the smallest that will produce a gentle cure, because a sick person is far more sensitive to the similar remedy than a healthy one [[D:1]].</p>
  <p>The doctrine is about sufficiency, not smallness for its own sake: enough to act, and no more [[I:1]].</p>` },
  { title: "Heroic medicine", body: `<p>The doctrine makes most sense against what it opposed. Medicine around 1800 was often “heroic”: large bleedings, strong purges, emetics, and mercury in the form of calomel, given until the patient salivated [[D:4]]. In the United States, Benjamin Rush championed heavy bleeding in the yellow fever epidemic of 1793 [[D:4]].</p>
  <p>Such treatment could do great harm. Historians have suggested that homeopathy's reputation in the nineteenth century owed something to the fact that its small doses did little harm, while heroic treatment did a great deal [[I:5]].</p>`, now: "“First, do no harm” is older than Hahnemann. The minimum dose was one way of taking it seriously." },
  { title: "Aggravation", body: `<p>Hahnemann observed that a well-chosen remedy in too large a dose could produce a temporary worsening of the patient's symptoms, which he called the homeopathic {{aggravation|aggravation}} [[D:1]]. He took it as a sign that the remedy was similar, and the dose too strong; his response was to reduce the dose further [[D:1]].</p>
  <p>Later homeopaths sometimes treated aggravation as a welcome sign of healing [[C:6]]. Hahnemann's own aim was to avoid it [[I:1]].</p>` },
  { title: "Repeating the dose", body: `<p>How often to give a remedy was a question Hahnemann answered differently over time. In much of his practice and in the fifth edition, he advised letting a single dose act undisturbed while improvement continued [[D:1]]. In the sixth edition he moved to giving the remedy dissolved in water, in repeated doses, each slightly changed by succussion, so that the body did not meet exactly the same stimulus twice [[D:1]].</p>
  <p>Kent and his school made the single dose followed by patient waiting a cardinal rule; the sixth edition, published only in 1921, reached them late [[I:7]]. Students should know that “one dose and wait” is one tradition within homeopathy, not Hahnemann's final word [[I:]].</p>` },
  { title: "Dose in pharmacology", body: `<p>Modern pharmacology also seeks the smallest dose that works. A {{mineff|minimum effective dose}} is found by studying how response changes with dose, and the range between an effective and a harmful dose is called the therapeutic window [[R:8]]. In older people, prescribers are taught to “start low and go slow”, because sensitivity to drugs changes with age [[R:8]].</p>
  <p>The resemblance to Hahnemann's doctrine is real in spirit. The difference is in method: pharmacology measures dose and response in trials; the homeopathic minimum dose is set by potency and repetition, guided by the practitioner's judgement [[I:]].</p>` },
  { title: "When worsening is not aggravation", body: `<p>The idea of aggravation carries a real risk. A worsening after a remedy may be the illness itself progressing, or a new illness, and calling it an aggravation can delay care [[I:]]. No theory of the remedy's action can tell the difference from a distance.</p>
  <p>Some changes always call for medical assessment: a rising or persistent fever, especially in a baby or a frail person; difficulty breathing; chest pain; confusion; signs of dehydration; a spreading rash with fever [[R:9]].</p>`, now: "When a client's symptoms worsen, the first question is not “is this an aggravation?” but “does this need a doctor?”" },
  { title: "What the doctrine teaches", body: `<p>Read in its time, the minimum dose was a protest against harm done in the name of treatment, and a demand that every dose be justified [[I:]]. That demand has lasted, in homeopathy and well beyond it.</p>
  <p>Read today, it should be taught with two cautions: that the homeopathic minimum dose is a principle of the system, not a measured quantity, and that “doing less” is never a reason to withhold care that a person needs [[I:]].</p>` },
], twocol("The doctrine rightly stresses", [
  "That every dose should be justified, and no larger than needed.",
  "That treatment itself can do harm.",
  "That patients differ in their sensitivity.",
], "The doctrine does not mean", [
  "That a worsening after a remedy is always a good sign.",
  "That less treatment is always better for serious illness.",
  "That “one dose and wait” was Hahnemann's final teaching.",
]), "In a few sentences: what does the history of heroic medicine teach about the risks of treatment, and how should that lesson apply today?");

const archives = archivesPart([
  archiveDoc({ id: "s275", year: "1842 · 1921", title: "The Organon, §§275–279: the smallness of the dose", small: "Sixth edition, tr. William Boericke, 1921",
    prov: { source: "Hahnemann, <i>Organon</i>, 6th ed. [1]", form: "Short extract and summary", status: "Public domain; wording to be checked" },
    lookFor: ["Why the sick are said to be more sensitive.", "What “minimum” is measured against."],
    body: `<blockquote>The suitability of a medicine for any given case of disease does not depend solely upon its accurate homoeopathic selection, but likewise upon the proper size, or rather smallness, of the dose.<cite>§275</cite></blockquote>
      <p>Hahnemann argues that a dose too large, even of the right remedy, harms, and that the sick are especially sensitive to the remedy similar to their illness.</p>
      <p><b>Commentary.</b> “Proper size, or rather smallness”: the doctrine is about the right dose, which Hahnemann believed was always small.</p>` }),
  archiveDoc({ id: "repetition", year: "1833 · 1842", title: "Repeating the dose: fifth and sixth editions", small: "<i>Organon</i>, §§246–248",
    prov: { source: "Hahnemann, <i>Organon</i>, 5th and 6th eds. [1], [2]", form: "Summary by the Academy", status: "Public domain; summarised" },
    lookFor: ["What changed between the editions."],
    body: `<table class="plan"><tbody>
        <tr><td><b>Fifth edition</b> (1833)</td><td>Let a single dose act while improvement continues</td></tr>
        <tr><td><b>Sixth edition</b> (1842; published 1921)</td><td>Repeated doses in water, each slightly changed by succussion</td></tr>
        <tr><td><b>Kent's school</b> (from the 1880s)</td><td>A single dose, then wait: a cardinal rule</td></tr>
      </tbody></table>
      <p><b>Commentary.</b> The tradition contains more than one answer. Knowing which edition a rule comes from is part of reading homeopathy accurately.</p>` }),
  archiveDoc({ id: "heroic", year: "1793–1840s", title: "Heroic medicine", small: "Bleeding, purging and calomel",
    prov: { source: "Histories of medicine [4], [5]", form: "Summary by the Academy", status: "Scholarly summary" },
    lookFor: ["What a patient might receive for a fever around 1800."],
    body: `<p>Treatment for fever might include repeated bleeding, purges, emetics and calomel. Benjamin Rush's heavy bleeding in Philadelphia in 1793 became a famous, and contested, example.</p>
      <p><b>Commentary.</b> Against this background a small dose was a radical, and often safer, choice. That historical point does not by itself show that the small dose cured.</p>` }),
  archiveDoc({ id: "kent2", year: "1900", title: "Kent on the second prescription", small: "<i>Lectures on Homoeopathic Philosophy</i>",
    prov: { source: "Kent 1900 [7]", form: "Summary by the Academy", status: "Public domain; summarised" },
    lookFor: ["What Kent advises when the patient improves."],
    body: `<p>Kent devotes several lectures to what to do after the first remedy: above all, not to interfere while improvement continues, and to repeat or change the remedy only when the case clearly calls for it.</p>
      <p><b>Commentary.</b> Kent's rule follows the fifth edition. It became the classical norm in the English-speaking world.</p>` }),
]);

const EXERCISES = {
  era: { n: 1, tab: "Heroic or minimum?", title: "Heroic medicine or minimum dose?", lede: "Does each belong to <b>heroic medicine</b> or to the <b>minimum dose</b>?", cats: ["Heroic medicine", "Minimum dose"], items: [
    { s: "Bleeding a feverish patient repeatedly.", a: 0, w: "A standard heroic treatment." },
    { s: "The smallest dose that will produce a gentle cure.", a: 1, w: "§§275–279." },
    { s: "Calomel given until the patient salivates.", a: 0, w: "Mercury in heroic doses." },
    { s: "Reducing the dose further after an aggravation.", a: 1, w: "Hahnemann's response to aggravation." },
    { s: "Strong purges and emetics for most complaints.", a: 0, w: "Depletion, the heroic method." },
  ] },
  doctor: { n: 2, tab: "Does this need a doctor?", title: "Medical assessment needed?", lede: "Does each situation call for <b>medical assessment</b>, or is it <b>not urgent</b> on its own?", cats: ["Needs medical assessment", "Not urgent on its own"], items: [
    { s: "A baby's fever rising over a day.", a: 0, w: "Always assessed by a doctor." },
    { s: "Difficulty breathing after any treatment.", a: 0, w: "An urgent sign." },
    { s: "A mild, familiar headache that passes in an hour.", a: 1, w: "Not urgent on its own; persistent or unusual headaches are different." },
    { s: "A spreading rash with fever.", a: 0, w: "Needs prompt assessment." },
    { s: "New confusion in an older person.", a: 0, w: "Needs prompt assessment." },
    { s: "Feeling a little tired on a busy week.", a: 1, w: "Not urgent on its own." },
  ] },
  which: { n: 3, tab: "Which idea of dose?", title: "Homeopathic or pharmacological?", lede: "Does each describe the <b>homeopathic</b> minimum dose or the <b>pharmacological</b> minimum effective dose?", cats: ["Homeopathic", "Pharmacological"], items: [
    { s: "Found by measuring response at different doses in trials.", a: 1, w: "Dose-response studies." },
    { s: "Set by potency and the practitioner's judgement of the case.", a: 0, w: "Hahnemann's doctrine in practice." },
    { s: "The therapeutic window between effective and harmful doses.", a: 1, w: "A pharmacological concept." },
    { s: "Repeated doses, each slightly changed by succussion.", a: 0, w: "The sixth edition's method." },
    { s: "“Start low and go slow” in older patients.", a: 1, w: "Geriatric prescribing practice." },
  ] },
};

const READERS = [
  { who: "A classical homeopath, today", says: "One dose, then wait. A worsening shows the remedy is working.", uses: [3], note: "Follows Kent. Leaves aside the sixth edition and Hahnemann's aim of avoiding aggravation." },
  { who: "A historian of medicine", says: "The minimum dose did less harm than heroic medicine. That alone explains much of homeopathy's early success.", uses: [1], note: "A strong historical argument. Says nothing about whether the remedies acted." },
  { who: "A physician, today", says: "We also seek the minimum effective dose, but we measure it. And a worsening needs assessment, not interpretation.", uses: [2, 4], note: "A modern and safety-minded view." },
];
const EVID = ["Organon §275: the proper size, or rather smallness, of the dose", "Heroic medicine used bleeding, purging and calomel", "Pharmacology finds minimum effective doses by measuring response", "Kent taught a single dose followed by waiting", "A worsening may be the illness progressing", "The sixth edition moved to repeated, slightly changed doses"];
const CASE2 = {
  q: "Which response best applies this lesson?",
  o: ["Advise that a rising fever needs medical assessment now, whatever the theory of aggravation suggests", "Reassure her that it is a healing aggravation", "Suggest a higher potency", "Suggest she waits another week"], a: 0,
  w: "Aggravation is a concept of the system, not a diagnosis. A rising fever over three days needs a doctor.",
};

const POOL = [
  { id: "q1", kind: "Recall", q: "Which paragraph of the <i>Organon</i> opens the discussion of “the proper size, or rather smallness, of the dose”?", o: ["§275", "§26", "§9", "§273"], w: "§275." },
  { id: "q2", kind: "Recall", q: "Who championed heavy bleeding in the Philadelphia yellow fever epidemic of 1793?", o: ["Benjamin Rush", "Constantine Hering", "Samuel Hahnemann", "James Tyler Kent"], w: "Rush." },
  { id: "q14", kind: "Recall", q: "What does “start low and go slow” refer to?", o: ["Cautious prescribing in older people", "A homeopathic potency rule", "Kent's second prescription", "Heroic medicine"], w: "Geriatric prescribing practice." },
  { id: "q3", kind: "Conceptual", q: "What is the minimum dose, in Hahnemann's sense?", o: ["The smallest dose that will produce a gentle cure", "Any very small dose", "The same dose for every patient", "No dose at all"], w: "Sufficiency, not smallness for its own sake." },
  { id: "q4", kind: "Conceptual", q: "What was Hahnemann's response to a homeopathic aggravation?", o: ["To reduce the dose further", "To increase the dose", "To welcome it as a cure", "To stop treating"], w: "He aimed to avoid it." },
  { id: "q16", kind: "Conceptual", q: "What is the therapeutic window?", o: ["The range between an effective and a harmful dose", "The time between doses", "A homeopathic potency", "The period of aggravation"], w: "A pharmacological concept." },
  { id: "q5", kind: "Interpretation of a source", src: "Organon §275: suitability depends “not solely upon its accurate homoeopathic selection, but likewise upon the proper size, or rather smallness, of the dose”.", q: "What does this paragraph add to the law of similars?", o: ["That the right remedy in the wrong dose is not a right prescription", "That selection does not matter", "That any dose will do", "That dose is more important than selection"], w: "Selection and dose together." },
  { id: "q6", kind: "Interpretation of a source", src: "Sixth edition: doses given in water, repeated, each slightly changed by succussion.", q: "How does this differ from Kent's rule?", o: ["It repeats the remedy; Kent's rule gives one dose and waits", "It is identical", "Kent repeated more often", "Neither repeats"], w: "Two traditions within homeopathy." },
  { id: "q7", kind: "Comparative reasoning", q: "How does the homeopathic minimum dose differ from the pharmacological minimum effective dose?", o: ["The pharmacological dose is measured in trials; the homeopathic is set by potency and judgement", "They are the same", "The homeopathic dose is measured in trials", "Pharmacology has no idea of minimum dose"], w: "A resemblance in spirit, a difference in method." },
  { id: "q8", kind: "Comparative reasoning", q: "How did the minimum dose differ from heroic medicine?", o: ["It sought the smallest effective dose; heroic medicine used large depleting treatments", "Both used bleeding", "Heroic medicine used smaller doses", "There was no difference"], w: "A protest against harm." },
  { id: "q9", kind: "Historical judgement", q: "What can the comparison with heroic medicine show, and not show?", o: ["That homeopathy did less harm; not that its remedies cured", "That homeopathic remedies cured", "That heroic medicine was safer", "Nothing at all"], w: "Less harm is not the same as cure." },
  { id: "q13", kind: "Historical judgement", q: "Why did Kent's school not follow the sixth edition's method of repetition?", o: ["The sixth edition was published only in 1921", "Kent rejected Hahnemann entirely", "The sixth edition forbade repetition", "Kent wrote the sixth edition"], w: "It reached them late." },
  { id: "q10", kind: "Then and now", q: "What lasting principle does the minimum dose express?", o: ["Every dose should be justified, and treatment itself can harm", "Less treatment is always better", "Doses never matter", "Worsening is always good"], w: "A demand that lasts beyond homeopathy." },
  { id: "q11", kind: "Case analysis", q: "A client's fever has risen for three days after a remedy; she was told it is an aggravation. What should you advise?", o: ["Medical assessment now", "Wait and watch", "A higher potency", "A second remedy"], w: "A rising fever needs a doctor." },
  { id: "q12", kind: "Sequence", type: "order", q: "Put these in chronological order, earliest first.", o: ["Rush's bleeding in Philadelphia", "The fifth <i>Organon</i>", "Kent's <i>Lectures on Homoeopathic Philosophy</i>", "The sixth <i>Organon</i> published"], w: "1793, 1833, 1900, 1921." },
  { id: "q15", kind: "Vocabulary", q: "In homeopathy, an “aggravation” is:", o: ["A temporary worsening of symptoms after a remedy", "A type of potency", "A proving", "A heroic treatment"], w: "Hahnemann sought to avoid it." },
];
const OBJ = { q1: [1], q2: [2], q14: [4], q3: [1], q4: [3], q16: [4], q5: [1], q6: [3], q7: [4], q8: [2], q9: [2], q13: [3], q10: [2, 5], q11: [5], q12: [2, 3], q15: [5] };

const WRITTEN = {
  q: "In 150 to 250 words, explain Hahnemann's doctrine of the minimum dose and the medicine it opposed, and explain why a worsening after a remedy should never be assumed to be an aggravation.",
  levels: LEVELS,
  rubric: [
    ["Accuracy", ["States the doctrine correctly, with its sources.", "Mostly correct.", "Partly correct.", "Largely wrong."]],
    ["Context", ["Explains heroic medicine and its harms.", "Some context.", "Little.", "None."]],
    ["Safety", ["Explains clearly when medical assessment is needed.", "Mentions it.", "Vague.", "Absent."]],
    ["Judgement", ["Distinguishes doing less harm from curing.", "Mostly.", "Blurs them.", "No."]],
  ],
  standard: MASTERY,
};

const REFS = [null,
  { t: "Hahnemann, S. <i>Organon of Medicine</i>, 6th ed. Tr. William Boericke. Philadelphia: Boericke & Tafel, 1921.", s: "Primary · public domain" },
  { t: "Hahnemann, S. <i>Organon der Heilkunst</i>, 5th ed. Dresden and Leipzig, 1833; tr. R. E. Dudgeon, 1849.", s: "Primary · public domain" },
  { t: "Hahnemann, S. <i>Die chronischen Krankheiten</i>. Dresden and Leipzig, 1828–30.", s: "Primary · public domain" },
  { t: "Histories of medicine on heroic therapy and on Benjamin Rush in 1793.", s: "Secondary · scholarly" },
  { t: "Histories of homeopathy in the nineteenth century (e.g. Rothstein, <i>American Physicians in the Nineteenth Century</i>, 1972).", s: "Secondary · scholarly" },
  { t: "Later homeopathic writing on aggravation as a sign of cure.", s: "Secondary · homeopathic" },
  { t: "Kent, J. T. <i>Lectures on Homoeopathic Philosophy</i>. Lancaster, PA, 1900.", s: "Primary · public domain" },
  { t: "Pharmacology and geriatric prescribing references (dose-response, therapeutic window, “start low, go slow”).", s: "Research · reference" },
  { t: "Public health guidance on symptoms needing urgent medical assessment (for example, NHS 111 guidance).", s: "Official guidance" },
];

const VOCAB = {
  aggravation: ["Aggravation", "In homeopathy, a temporary worsening of symptoms after a remedy; Hahnemann reduced the dose to avoid it."],
  mineff: ["Minimum effective dose", "In pharmacology, the smallest dose that produces the intended effect, found by measuring response."],
  heroic: ["Heroic medicine", "Medicine of around 1800 relying on bleeding, purging, emetics and calomel in large doses."],
};

const TIMELINE = [
  { y: "1793", t: "Rush", d: "Heavy bleeding in the Philadelphia yellow fever epidemic.", ev: "D", ref: 4, at: "p2" },
  { y: "1810", t: "Organon", d: "First edition.", ev: "D", ref: 1, at: "p1" },
  { y: "1833", t: "Fifth edition", d: "A single dose, left to act.", ev: "D", ref: 2, at: "p4" },
  { y: "1842", t: "Sixth edition", d: "Repeated, slightly changed doses.", ev: "D", ref: 1, at: "p4", key: true },
  { y: "1900", t: "Kent", d: "<i>Lectures</i>: one dose, then wait.", ev: "D", ref: 7, at: "p4" },
  { y: "1921", t: "Published", d: "The sixth edition reaches the profession.", ev: "D", ref: 1, at: "p4" },
];

writeLesson("core-homeopathic-philosophy-05.json", {
  meta: { courseLabel: "Course 301.2", lessonNo: "V", school: "School of Homeopathic Studies", title: "The Minimum Dose", subtitle: "How much, how often, and when a worsening needs a doctor", plateCaption: "This lesson's plate", mastheadAlt: "Woodcut portrait of Samuel Hahnemann, Světozor, 1835 (public domain)" },
  assets: { masthead: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", hahnemann: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", plate: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg" },
  sections: { letter, objectives, lecture, archives, laboratory: laboratoryPart(EXERCISES), seminar: seminarPart({
    intro: "A doctrine about dose is also a doctrine about harm. These cases ask you to read it in its time, and to apply it safely in ours.",
    c1: { title: "Three readers of the minimum dose", reminder: "Hahnemann sought the smallest dose that would cure gently, against heroic medicine. His method of repetition changed; Kent kept the single dose.", notes: [
      "<b>The sixth edition.</b> Hahnemann's last method repeated the dose. None of the readers mentions it.",
      "<b>Aggravation.</b> Hahnemann tried to avoid it; he did not treat it as a goal.",
      "<b>Less harm.</b> A strong historical point, which is not the same as cure.",
      "<b>Worsening.</b> Always a question for assessment first.",
    ] },
    c2: { title: "The “aggravation”, in 2026", why: "Why it's here: this is where a theory can delay care.", scenario: "A client tells you her fever has risen for three days since she took a remedy. Her previous homeopath told her it was a healing aggravation and to wait.", writePrompt: "What would you advise her, and why? Two or three sentences." },
  }), notebook: notebookPart("V"), examination: examinationPart("V") },
  data: {
    SECTIONS, REFS, VOCAB, TIMELINE, ANNOT: {}, PLATE_NOTES: [], EXERCISES, READERS, EVID, CASE2, WRITTEN,
    PRINTED: { ...PRINTED_DEFAULT, lecture: ["“One dose and wait” is Kent's rule and the fifth edition's, not the sixth's.", "A worsening is a question for assessment before it is a question for theory."], archives: ["Compare the fifth and sixth editions on repetition."] },
    QUIZ_ME: [
      { q: "What did Hahnemann do after an aggravation?", a: "Reduced the dose further." },
      { q: "How did the sixth edition change dose repetition?", a: "Repeated doses in water, each slightly changed by succussion." },
      { q: "Name three treatments of heroic medicine.", a: "Bleeding, purging, calomel (also emetics)." },
      { q: "Name three signs that always need medical assessment.", a: "For example: rising fever in a baby, difficulty breathing, chest pain, confusion, spreading rash with fever." },
    ],
    SCHOLAR_KB: [
      { k: ["§275", "275", "minimum", "smallness", "dose"], a: "§275: suitability depends not only on selection but on “the proper size, or rather smallness, of the dose”. The aim is the smallest dose that will cure gently: sufficiency, not smallness for its own sake.", c: [1] },
      { k: ["heroic", "rush", "bleed", "calomel", "purg"], a: "Heroic medicine around 1800 used bleeding, purging, emetics and calomel. Rush's heavy bleeding in 1793 is a famous example. Homeopathy's small doses did less harm, which is not the same as curing.", c: [4, 5] },
      { k: ["aggravation", "worse", "worsening", "healing crisis"], a: "Hahnemann saw aggravation as a sign of too large a dose and reduced it. A worsening may be the illness progressing; a rising fever, breathing difficulty, chest pain or confusion needs medical assessment.", c: [1, 9] },
      { k: ["repeat", "repetition", "sixth", "kent", "wait", "single dose"], a: "The fifth edition and Kent: one dose, then wait. The sixth edition (published 1921): repeated doses in water, each slightly changed by succussion.", c: [1, 2, 7] },
      { k: ["pharmacolog", "therapeutic window", "minimum effective", "start low"], a: "Pharmacology finds the minimum effective dose by measuring response; the therapeutic window lies between effective and harmful doses; older patients: “start low and go slow”.", c: [8] },
    ],
    SCHOLAR_EXPLAIN: {
      letter: "The letter warns against reading the doctrine as a slogan, and points to the safety question at the end.",
      objectives: "Objectives III and V carry the most weight: how repetition changed, and when worsening needs a doctor.",
      lecture: "The lecture covers the doctrine (I), heroic medicine (II), aggravation (III), repetition (IV), pharmacology (V), worsening and safety (VI) and what the doctrine teaches (VII).",
      archives: "Start with §275; then compare the editions on repetition.",
      laboratory: "The exercises separate heroic from minimum dose, practise recognising when a doctor is needed, and compare two ideas of dose.",
      seminar: "Case 1 reads the doctrine three ways. Case 2 applies the safety point.",
      notebook: "Your notebook gathers your notes, bookmarks and responses. Review it before the examination.",
      examination: "I can explain the lesson's ideas, but not the examination's questions.",
    },
    SCHOLAR_DOCTRINE: "Sort this lesson's claims into three kinds. <b>Doctrine:</b> the smallest dose that cures gently. <b>History:</b> heroic medicine and its harms. <b>Safety:</b> when a worsening needs medical assessment.",
    SCHOLAR_COMPARE: "<b>Kent</b> gave one dose and waited. <b>Hahnemann's sixth edition</b> repeated slightly changed doses. Both claim Hahnemann's authority; they reflect different stages of his thinking.",
    SCHOLAR_FALLBACK: "I don't have a prepared answer to that in this demonstration. Try asking about §275, heroic medicine, aggravation, repeating the dose, pharmacology, or when worsening needs a doctor.",
    SEMINAR_INSIGHT: "Nobody mentioned the sixth edition. Hahnemann's final method repeated the dose, so “one dose and wait” is a tradition, not his last word. And none of the readers who praised the doctrine said what to do when a client gets worse.",
    REQUIRE: { keyDoc: { id: "s275", label: "Open “The Organon, §§275–279: the smallness of the dose”" }, minDocs: 3, plateNotes: 0, reflectionMin: 25 },
    MINW: 120, PASS: 7, NQ: 9,
  },
  exam: { pool: POOL, slots: SLOTS, objectives: OBJ },
});
