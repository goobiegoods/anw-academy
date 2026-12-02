/**
 * Course 301.2, Core Homeopathic Philosophy, Lesson IV: "Potency".
 * Builds prisma/curriculum/anw/core-homeopathic-philosophy-04.json. Dossier: design/benchmark/chp-lesson-04-dossier.md
 */
import { letterPart, objectivesPart, DEFAULT_PLAN, lecturePart, twocol, archiveDoc, archivesPart, laboratoryPart, seminarPart, notebookPart, examinationPart, SECTIONS, SLOTS, LEVELS, MASTERY, PRINTED_DEFAULT, writeLesson } from "./_build.mjs";

const letter = letterPart([
  "No idea in homeopathy has been more debated than potency: the preparation of remedies by repeated dilution and shaking, and Hahnemann's claim that this process makes them stronger, not weaker.",
  "In this lesson we shall describe the method precisely, follow Hahnemann's reasons for it, and do the arithmetic that has been at the centre of the debate since his own lifetime. We shall also look at the attempts to explain or test how highly diluted remedies might act, and at the practical safety point that low potencies are not always as dilute as people assume.",
  "You will need to explain this subject to clients who have heard that remedies are “just water”, and to others who believe they are powerful medicines. Accuracy serves both.",
]);

const objectives = objectivesPart([
  "Describe how homeopathic potencies are prepared, and the decimal, centesimal and fifty-millesimal scales.",
  "Explain why Hahnemann began to dilute medicines, and his claim that dilution with succussion increases their power.",
  "Calculate the dilution at common potencies and explain the significance of Avogadro's number.",
  "Summarise the attempts to explain or test the action of high dilutions, including Benveniste's experiments of 1988.",
  "Explain potency accurately to a client, including the safety point about low potencies.",
], DEFAULT_PLAN);

const lecture = lecturePart("Potency", [
  { title: "The method", body: `<p>A homeopathic remedy is prepared in steps. One part of the starting substance is mixed with ninety-nine parts of water and alcohol (or ground with milk sugar, if insoluble) and shaken vigorously by striking the vial, which Hahnemann called {{succussion|succussion}}. One part of the result is diluted again in ninety-nine, and shaken again, and so on [[D:1]].</p>
  <p>Each step is one degree on the {{centesimal|centesimal}} scale, written C: 6C is six steps of one in a hundred, 30C thirty steps [[D:1]]. On the decimal scale (X, or D in Europe) each step is one in ten [[D:6]]. In the sixth edition of the <i>Organon</i> Hahnemann described a further scale, one in fifty thousand, now called LM or Q potencies [[D:1]].</p>` },
  { title: "Why Hahnemann diluted", body: `<p>Hahnemann's early remedies included poisons: arsenic, mercury, belladonna. Given in the doses of the day, by the principle of similars, they often made patients worse before better, an effect he called {{aggravation|aggravation}} [[D:1]]. He reduced the doses, and found, he reported, that the remedies still acted while the aggravations lessened [[D:1]].</p>
  <p>The first reason for dilution was therefore caution, and it was a reasonable one: the medicine of his time harmed patients with large doses of toxic substances [[I:]].</p>` },
  { title: "Dynamisation", body: `<p>Hahnemann went further. He came to believe that dilution combined with succussion did not merely weaken the substance but released or developed a medicinal power within it, acting on the vital force rather than chemically [[D:1]]. He called the process {{potentisation|potentisation}}, or dynamisation, and in later years favoured high potencies such as the 30C for most purposes [[D:5]].</p>
  <p>This is a different kind of claim from the first. Reducing a dose to avoid harm is ordinary prudence; asserting that dilution increases power is a new hypothesis about nature, and one that needs evidence of its own [[I:]].</p>` },
  { title: "The arithmetic", body: `<p>Each centesimal step divides the concentration by a hundred. At 6C the starting substance is diluted one in a million million (10<sup>12</sup>); at 12C one in 10<sup>24</sup>; at 30C one in 10<sup>60</sup> [[I:]].</p>
  <p>Matter is not infinitely divisible. A standard amount of a substance, a mole, contains about 6 × 10<sup>23</sup> molecules, a figure known as {{avogadro|Avogadro's number}} [[R:7]]. Beyond about 12C, therefore, it is unlikely that a dose contains even one molecule of the starting substance [[R:7]]. Critics made arithmetical objections of this kind in Hahnemann's own lifetime, before the number itself was known [[C:6]].</p>`, now: "A 30C remedy is diluted far beyond the point at which any of the original substance is likely to remain. Homeopaths do not dispute the arithmetic; they dispute what follows from it." },
  { title: "Explaining or testing high dilutions", body: `<p>Homeopaths have proposed that water retains a structural “memory” of substances diluted in it [[C:]]. In 1988 the French immunologist Jacques Benveniste and colleagues published in <i>Nature</i> results suggesting that extremely dilute antibody solutions still had biological effects [[R:3]]. <i>Nature</i> published the paper with an editorial reservation, and an investigation at Benveniste's laboratory found that the results were not reproduced under blinded conditions [[R:4]].</p>
  <p>Proposals of this kind are not accepted in physics or chemistry, where the structures formed in liquid water are known to last for tiny fractions of a second [[R:7]]. Whether remedies act beyond placebo in patients is a separate question, addressed by the clinical reviews you studied in the History course [[I:]].</p>` },
  { title: "Low potencies and safety", body: `<p>The arithmetic cuts both ways. Low potencies, such as 1X to 6X, and the undiluted {{tincture|mother tincture}}, can contain measurable amounts of the starting substance [[R:7]]. When that substance is toxic, the product can be too.</p>
  <p>In 2016 and 2017 the United States Food and Drug Administration warned against homeopathic teething products after finding inconsistent amounts of belladonna in some of them [[D:8]]. This is why such products are regulated, and why “homeopathic” on a label does not by itself mean “without substance” [[I:]].</p>`, now: "A label's potency tells you how dilute a product is. Low potencies of toxic plants or metals deserve the same caution as the substances themselves." },
  { title: "Explaining potency to a client", body: `<p>An accurate account has three parts. High potencies are diluted beyond the point at which any molecule of the starting substance is likely to remain; homeopaths hold that they act nonetheless, which is the claim in dispute. Low potencies may contain real amounts of the substance. And whether remedies act beyond placebo is a question for clinical research, whose reviews you can describe [[I:]].</p>
  <p>Neither “it's just water” nor “it's a powerful medicine” is the whole truth. A practitioner who can give the whole truth is more trustworthy for it [[I:]].</p>` },
], twocol("Agreed by all sides", [
  "How potencies are prepared, and the scales used.",
  "The arithmetic: beyond about 12C, no molecule is likely to remain.",
  "That low potencies can contain measurable substance.",
], "In dispute", [
  "Whether succussion and dilution create a medicinal power.",
  "Whether water retains any lasting “memory”: physics and chemistry say not.",
  "Whether high potencies act beyond placebo in patients.",
]), "In a few sentences: how would you answer a client who says homeopathic remedies are “just water”? Make your answer accurate for both high and low potencies.");

const archives = archivesPart([
  archiveDoc({ id: "s270", year: "1842 · 1921", title: "The Organon, §§269–270: potentisation", small: "Sixth edition, tr. William Boericke, 1921",
    prov: { source: "Hahnemann, <i>Organon</i>, 6th ed. [1]", form: "Summary with brief phrases", status: "Public domain; paragraph details to be checked" },
    lookFor: ["What Hahnemann says succussion does.", "The new scale of the sixth edition."],
    body: `<p>Hahnemann describes how the medicinal powers of crude substances are “developed” by trituration and succussion, so that even substances inert in the crude state become, in his account, powerfully medicinal. §270 sets out in detail the preparation of the fifty-millesimal potencies.</p>
      <p><b>Commentary.</b> These paragraphs state the doctrine of dynamisation. They describe a method precisely and assert an effect; the effect is the part that requires evidence.</p>` }),
  archiveDoc({ id: "arithmetic", year: "1811 · 1909", title: "Avogadro's number and the dilution table", small: "The arithmetic of potency",
    prov: { source: "Chemistry references [7]", form: "Table prepared by the Academy", status: "Standard science" },
    lookFor: ["Where the line falls."],
    body: `<table class="plan"><tbody>
        <tr><td><b>3C</b> = 6X</td><td>1 in 10<sup>6</sup>: substance measurable</td></tr>
        <tr><td><b>6C</b> = 12X</td><td>1 in 10<sup>12</sup>: traces</td></tr>
        <tr><td><b>12C</b> = 24X</td><td>1 in 10<sup>24</sup>: about the limit set by Avogadro's number</td></tr>
        <tr><td><b>30C</b></td><td>1 in 10<sup>60</sup>: no molecule likely to remain</td></tr>
      </tbody></table>
      <p><b>Commentary.</b> Avogadro proposed his hypothesis in 1811; the size of the number was estimated later in the century and measured more precisely by Jean Perrin around 1909. The table follows from it directly.</p>` }),
  archiveDoc({ id: "benveniste", year: "1988", title: "Benveniste in Nature, and the investigation", small: "Davenas et al., <i>Nature</i> 333 (1988)",
    prov: { source: "Davenas et al. [3]; Maddox, Randi and Stewart [4]", form: "Summary by the Academy", status: "Research; in copyright, summarised" },
    lookFor: ["What the investigators changed in the procedure."],
    body: `<p>The paper reported biological effects from antibody solutions diluted beyond any likely molecule. <i>Nature</i> sent a team, including its editor John Maddox, to observe repetitions. Under blinded conditions the effect did not appear.</p>
      <p><b>Commentary.</b> Blinding matters: when experimenters know which sample is which, unintended bias can enter the results. This episode is a standard example in teaching scientific method.</p>` }),
  archiveDoc({ id: "fda", year: "2016–2017", title: "The FDA and homeopathic teething products", small: "A safety warning about low potencies",
    prov: { source: "US Food and Drug Administration [8]", form: "Summary by the Academy", status: "Official; details to be rechecked" },
    lookFor: ["Why a homeopathic product could contain a harmful amount."],
    body: `<p>The FDA warned parents not to use homeopathic teething tablets and gels, and reported finding inconsistent and sometimes elevated amounts of belladonna in some products.</p>
      <p><b>Commentary.</b> Belladonna is toxic. Products made at low potencies, or made inconsistently, can contain real amounts of what the label names.</p>` }),
]);

const EXERCISES = {
  scale: { n: 1, tab: "Which scale?", title: "Decimal, centesimal or fifty-millesimal?", lede: "Which scale does each describe?", cats: ["Decimal (X or D)", "Centesimal (C)", "Fifty-millesimal (LM or Q)"], items: [
    { s: "Each step dilutes one in a hundred.", a: 1, w: "The centesimal scale, Hahnemann's main one." },
    { s: "Each step dilutes one in ten.", a: 0, w: "The decimal scale." },
    { s: "Described in the sixth edition of the <i>Organon</i>.", a: 2, w: "The LM potencies, one in fifty thousand." },
    { s: "A remedy labelled 30C.", a: 1, w: "Thirty centesimal steps." },
    { s: "A remedy labelled D6 in a German pharmacy.", a: 0, w: "D is the European notation for decimal." },
  ] },
  mol: { n: 2, tab: "Any molecules left?", title: "Measurable substance, or none likely?", lede: "Does each preparation likely contain <b>measurable substance</b>, or is <b>no molecule likely</b> to remain?", cats: ["Measurable substance", "No molecule likely"], items: [
    { s: "A mother tincture.", a: 0, w: "Undiluted plant extract." },
    { s: "30C.", a: 1, w: "1 in 10<sup>60</sup>." },
    { s: "3X.", a: 0, w: "1 in a thousand." },
    { s: "200C.", a: 1, w: "Far beyond Avogadro's limit." },
    { s: "6X.", a: 0, w: "1 in a million: measurable for many substances." },
    { s: "1M (1000C).", a: 1, w: "Far beyond Avogadro's limit." },
  ] },
  status: { n: 3, tab: "What is the status?", title: "Agreed, or in dispute?", lede: "Is each statement <b>agreed</b> by all sides, or <b>in dispute</b>?", cats: ["Agreed", "In dispute"], items: [
    { s: "Beyond about 12C, no molecule of the starting substance is likely to remain.", a: 0, w: "Arithmetic." },
    { s: "Succussion releases a medicinal power.", a: 1, w: "Hahnemann's doctrine; not established." },
    { s: "Low potencies can contain toxic amounts of a substance.", a: 0, w: "Shown, for example, by the FDA's findings." },
    { s: "Water keeps a lasting memory of what was dissolved in it.", a: 1, w: "Not accepted in physics or chemistry." },
    { s: "Hahnemann first diluted to reduce aggravations.", a: 0, w: "His own account." },
  ] },
};

const READERS = [
  { who: "A homeopath, today", says: "Potentisation releases the medicine's power. Benveniste showed dilutions can act.", uses: [1, 3], note: "Draws on Hahnemann's doctrine and the 1988 paper. Leaves aside the failed blinded repetition." },
  { who: "A chemist, today", says: "Beyond 12C there is nothing there. Water does not remember.", uses: [0], note: "The arithmetic is right. Says nothing about low potencies." },
  { who: "A regulator, today", says: "My concern is the products that do contain something: low potencies of toxic substances.", uses: [2], note: "A safety view, often missing from the debate." },
];
const EVID = ["Beyond about 12C no molecule is likely to remain", "Hahnemann held that succussion develops medicinal power", "The FDA found inconsistent belladonna in teething products", "Davenas et al., 1988, reported effects of extreme dilutions", "The 1988 results were not reproduced under blinded conditions", "Hahnemann first diluted to reduce aggravations from toxic doses"];
const CASE2 = {
  q: "Which response best applies this lesson?",
  o: ["High potencies are unlikely to contain any of the substance and whether they act is disputed; low potencies can contain real amounts", "Yes, all homeopathic remedies are just water", "No, every remedy contains a strong dose of the substance", "It depends only on the brand"], a: 0,
  w: "Accurate for both ends of the scale, and clear about what is disputed.",
};

const POOL = [
  { id: "q1", kind: "Recall", q: "What did Hahnemann call the vigorous shaking of the vial between dilutions?", o: ["Succussion", "Trituration", "Proving", "Aggravation"], w: "Succussion; trituration is grinding." },
  { id: "q2", kind: "Recall", q: "In which edition of the <i>Organon</i> did Hahnemann describe the fifty-millesimal (LM) potencies?", o: ["The sixth", "The first", "The third", "The fifth"], w: "The sixth, published 1921." },
  { id: "q14", kind: "Recall", q: "In which journal did Benveniste's group publish in 1988?", o: ["<i>Nature</i>", "<i>The Lancet</i>", "<i>Science</i>", "The <i>British Homoeopathic Journal</i>"], w: "<i>Nature</i> 333." },
  { id: "q3", kind: "Conceptual", q: "What was Hahnemann's first reason for diluting medicines?", o: ["To reduce aggravations from toxic doses", "To make remedies cheaper", "To prove Avogadro wrong", "To make them taste better"], w: "Caution, in an age of toxic doses." },
  { id: "q4", kind: "Conceptual", q: "What is the difference between dilution for caution and dynamisation?", o: ["One reduces harm; the other claims dilution increases power, a new hypothesis needing evidence", "They are the same", "Dynamisation reduces harm", "Caution requires succussion"], w: "Two different kinds of claim." },
  { id: "q16", kind: "Conceptual", q: "Why does Avogadro's number matter for potency?", o: ["It sets the limit beyond which no molecule of the substance is likely to remain", "It measures the vital force", "It defines the centesimal scale", "It proves potentisation"], w: "About 6 × 10<sup>23</sup> per mole." },
  { id: "q5", kind: "Interpretation of a source", src: "Organon, §269 (summarised): the medicinal powers of crude substances are “developed” by trituration and succussion.", q: "What kind of claim is this?", o: ["A doctrine asserting an effect, which requires evidence", "A measured result", "A safety warning", "A definition of the decimal scale"], w: "Method described; effect asserted." },
  { id: "q6", kind: "Interpretation of a source", src: "Nature's investigation, 1988: under blinded conditions, the effect reported by Benveniste's laboratory did not appear.", q: "What does this suggest?", o: ["The earlier results may have reflected bias that blinding removed", "Water memory was proved", "Nature refused to publish", "The dilutions were too weak"], w: "Blinding is a test of bias." },
  { id: "q7", kind: "Comparative reasoning", q: "How do 6X and 30C differ?", o: ["6X is one in a million and can contain measurable substance; 30C is beyond any likely molecule", "They are equally dilute", "6X is more dilute", "30C contains more substance"], w: "10<sup>-6</sup> against 10<sup>-60</sup>." },
  { id: "q8", kind: "Comparative reasoning", q: "How does the chemist's view differ from the regulator's?", o: ["The chemist focuses on high potencies containing nothing; the regulator on low potencies containing something", "They agree on everything", "The regulator says all remedies are water", "The chemist focuses on safety"], w: "Both are right about their part." },
  { id: "q9", kind: "Historical judgement", q: "When were arithmetical objections to high dilutions first raised?", o: ["In Hahnemann's own lifetime, before Avogadro's number was known", "Only after 1988", "Only in the twenty-first century", "Never"], w: "The debate is as old as the method." },
  { id: "q13", kind: "Historical judgement", q: "Why was Hahnemann's caution about dose reasonable in his time?", o: ["Medicine then gave large doses of toxic substances", "Medicines were all harmless", "Doses were already tiny", "He had no patients"], w: "Arsenic, mercury and the like." },
  { id: "q10", kind: "Then and now", q: "What does the FDA's teething-product warning teach a practitioner?", o: ["“Homeopathic” does not by itself mean “without substance”; low potencies need caution", "All homeopathic products are dangerous", "Teething is never treated", "Labels are always accurate"], w: "Read the potency, and the substance." },
  { id: "q11", kind: "Case analysis", q: "A client says remedies are “just water”. What is the most accurate reply?", o: ["High potencies likely contain none of the substance, and whether they act is disputed; low potencies can contain real amounts", "Agree entirely", "Disagree entirely", "Say it's a secret"], w: "Accurate at both ends." },
  { id: "q12", kind: "Sequence", type: "order", q: "Put these in chronological order, earliest first.", o: ["Avogadro's hypothesis", "The sixth <i>Organon</i> completed", "Benveniste's paper in <i>Nature</i>", "The FDA teething warning"], w: "1811, 1842, 1988, 2016." },
  { id: "q15", kind: "Vocabulary", q: "A “mother tincture” is:", o: ["The undiluted starting extract", "A 30C remedy", "A placebo", "A fifty-millesimal potency"], w: "The starting point of the dilutions." },
];
const OBJ = { q1: [1], q2: [1], q14: [4], q3: [2], q4: [2], q16: [3], q5: [2], q6: [4], q7: [3], q8: [5], q9: [3], q13: [2], q10: [5], q11: [5], q12: [1, 4], q15: [1] };

const WRITTEN = {
  q: "In 150 to 250 words, explain how potencies are prepared, why Hahnemann diluted, what Avogadro's number implies for high potencies, and what a client should know about low potencies.",
  levels: LEVELS,
  rubric: [
    ["Accuracy", ["Method, scales and arithmetic correct.", "Mostly correct.", "Partly correct.", "Largely wrong."]],
    ["Hahnemann's reasoning", ["Distinguishes caution from dynamisation.", "Mentions both.", "Only one.", "Absent."]],
    ["Safety", ["Explains the low-potency point clearly and without alarm.", "Mentions it.", "Vague.", "Absent."]],
    ["Judgement", ["Separates what is agreed from what is disputed.", "Mostly.", "Blurs them.", "No."]],
  ],
  standard: MASTERY,
};

const REFS = [null,
  { t: "Hahnemann, S. <i>Organon of Medicine</i>, 6th ed. Tr. William Boericke. Philadelphia: Boericke & Tafel, 1921.", s: "Primary · public domain" },
  { t: "Hahnemann, S. <i>Die chronischen Krankheiten</i>. Dresden and Leipzig, 1828–30.", s: "Primary · public domain" },
  { t: "Davenas, E., et al. “Human basophil degranulation triggered by very dilute antiserum against IgE.” <i>Nature</i> 333 (1988): 816–818.", s: "Research" },
  { t: "Maddox, J., Randi, J., and Stewart, W. W. “‘High-dilution’ experiments a delusion.” <i>Nature</i> 334 (1988): 287–290.", s: "Research" },
  { t: "Hahnemann's later practice with the 30C, as recorded in his correspondence and case books (secondary accounts).", s: "Secondary · historical" },
  { t: "Histories of homeopathy on the decimal scale and on early critics.", s: "Secondary · historical" },
  { t: "Standard chemistry and physical chemistry references (Avogadro constant; hydrogen-bond lifetimes in liquid water).", s: "Research · reference" },
  { t: "US Food and Drug Administration. Statements on homeopathic teething tablets and gels, 2016 and 2017.", s: "Official" },
];

const VOCAB = {
  succussion: ["Succussion", "Vigorous shaking of the vial, by striking it, at each step of dilution."],
  centesimal: ["Centesimal scale", "Dilution by one in a hundred at each step, written C."],
  aggravation: ["Aggravation", "In homeopathy, a temporary worsening of symptoms after a remedy."],
  potentisation: ["Potentisation", "Hahnemann's term for dilution with succussion, which he believed developed a medicine's power; also dynamisation."],
  avogadro: ["Avogadro's number", "About 6 × 10<sup>23</sup>: the number of molecules in a mole of a substance."],
  tincture: ["Mother tincture", "The undiluted starting extract from which potencies are made."],
};

const TIMELINE = [
  { y: "1790s", t: "Smaller doses", d: "Hahnemann reduces doses to lessen aggravations.", ev: "D", ref: 1, at: "p2" },
  { y: "1811", t: "Avogadro", d: "His hypothesis on molecules in gases.", ev: "R", ref: 7, at: "p4" },
  { y: "1828", t: "Chronic Diseases", d: "High potencies increasingly used.", ev: "D", ref: 2, at: "p3" },
  { y: "1842", t: "LM potencies", d: "Described in the sixth edition.", ev: "D", ref: 1, at: "p1" },
  { y: "c. 1909", t: "Perrin", d: "Avogadro's number measured precisely.", ev: "R", ref: 7, at: "p4" },
  { y: "1988", t: "Benveniste", d: "The <i>Nature</i> paper and the investigation.", ev: "R", ref: 3, at: "p5", key: true },
  { y: "2016", t: "FDA", d: "Warning on homeopathic teething products.", ev: "D", ref: 8, at: "p6" },
];

writeLesson("core-homeopathic-philosophy-04.json", {
  meta: { courseLabel: "Course 301.2", lessonNo: "IV", school: "School of Homeopathic Studies", title: "Potency", subtitle: "Dilution, the arithmetic, and how to explain it honestly", plateCaption: "This lesson's plate", mastheadAlt: "Woodcut portrait of Samuel Hahnemann, Světozor, 1835 (public domain)" },
  assets: { masthead: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", hahnemann: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", plate: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg" },
  sections: { letter, objectives, lecture, archives, laboratory: laboratoryPart(EXERCISES), seminar: seminarPart({
    intro: "Potency is debated loudly, and usually by people looking at one end of the scale. These cases ask you to look at both.",
    c1: { title: "Three readers of potency", reminder: "Remedies are diluted in steps with succussion. Beyond about 12C no molecule is likely to remain; low potencies may contain real amounts.", notes: [
      "<b>Hahnemann's first reason.</b> He began diluting to reduce harm. None of the readers mentions it.",
      "<b>The blinded repetition.</b> The 1988 results did not survive it.",
      "<b>Both ends of the scale.</b> “Nothing there” is true only of high potencies.",
      "<b>Safety.</b> The regulator's view is the one most often missing.",
    ] },
    c2: { title: "“Just water”, in 2026", why: "Why it's here: this is the question clients most often ask about potency.", scenario: "A client says: “My friend told me homeopathic remedies are just water. Is that true?”", writePrompt: "Answer her accurately, for both high and low potencies. Two or three sentences." },
  }), notebook: notebookPart("IV"), examination: examinationPart("IV") },
  data: {
    SECTIONS, REFS, VOCAB, TIMELINE, ANNOT: {}, PLATE_NOTES: [], EXERCISES, READERS, EVID, CASE2, WRITTEN,
    PRINTED: { ...PRINTED_DEFAULT, lecture: ["Each C step divides by a hundred: 12C is 1 in 10<sup>24</sup>.", "“Homeopathic” does not mean “without substance” at low potencies."], archives: ["Work through the dilution table before reading the Benveniste summary."] },
    QUIZ_ME: [
      { q: "How dilute is 12C?", a: "One in 10<sup>24</sup>: about the limit set by Avogadro's number." },
      { q: "Why did Hahnemann first dilute?", a: "To reduce aggravations from toxic doses." },
      { q: "What happened to Benveniste's results under blinding?", a: "They were not reproduced." },
      { q: "Why did the FDA warn about teething products?", a: "Inconsistent, sometimes elevated, amounts of belladonna." },
    ],
    SCHOLAR_KB: [
      { k: ["prepar", "succussion", "scale", "centesimal", "decimal", "lm", "q potenc"], a: "Potencies are made by repeated dilution with succussion: one in a hundred per step (C), one in ten (X or D), or one in fifty thousand (LM or Q, from the sixth edition).", c: [1] },
      { k: ["why dilut", "aggravation", "caution", "dose"], a: "Hahnemann first diluted to reduce aggravations from toxic substances. He later held that dilution with succussion develops medicinal power (dynamisation), a separate hypothesis.", c: [1] },
      { k: ["avogadro", "molecule", "12c", "30c", "arithmetic", "water"], a: "A mole contains about 6 × 10<sup>23</sup> molecules. Beyond about 12C (1 in 10<sup>24</sup>) no molecule of the starting substance is likely to remain. Homeopaths accept the arithmetic but dispute what follows.", c: [7] },
      { k: ["benveniste", "memory", "nature", "1988"], a: "Benveniste's group reported effects of extreme dilutions in Nature (1988); under blinded conditions the effect was not reproduced. “Water memory” is not accepted in physics or chemistry.", c: [3, 4] },
      { k: ["safety", "low potenc", "tincture", "fda", "teething", "belladonna", "toxic"], a: "Low potencies and mother tinctures can contain real amounts of the starting substance. The FDA warned in 2016–17 about inconsistent belladonna in homeopathic teething products.", c: [8] },
    ],
    SCHOLAR_EXPLAIN: {
      letter: "The letter sets the lesson's aim: accuracy about potency, at both ends of the scale.",
      objectives: "Objectives III and V carry the most weight: the arithmetic, and explaining potency safely.",
      lecture: "The lecture covers the method (I), why Hahnemann diluted (II), dynamisation (III), the arithmetic (IV), water memory and Benveniste (V), low potencies and safety (VI), and explaining potency (VII).",
      archives: "Start with §§269–270; then the dilution table.",
      laboratory: "The exercises cover the scales, which potencies contain measurable substance, and what is agreed or disputed.",
      seminar: "Case 1 reads potency three ways. Case 2 applies the lesson to the “just water” question.",
      notebook: "Your notebook gathers your notes, bookmarks and responses. Review it before the examination.",
      examination: "I can explain the lesson's ideas, but not the examination's questions.",
    },
    SCHOLAR_DOCTRINE: "Sort this lesson's claims into three kinds. <b>Method:</b> how potencies are prepared. <b>Arithmetic:</b> what remains at each dilution. <b>Doctrine and hypothesis:</b> dynamisation and water memory, which are disputed.",
    SCHOLAR_COMPARE: "<b>Low potencies</b> can contain the starting substance, with its effects and risks. <b>High potencies</b> are unlikely to contain any; homeopaths hold that they act nonetheless. The debate about “just water” concerns only the second.",
    SCHOLAR_FALLBACK: "I don't have a prepared answer to that in this demonstration. Try asking about how potencies are made, why Hahnemann diluted, Avogadro's number, Benveniste, or low potencies and safety.",
    SEMINAR_INSIGHT: "Nobody mentioned why Hahnemann began. He diluted first to protect patients from toxic doses, a reasonable caution. The later claim that dilution adds power is the part that needs evidence.",
    REQUIRE: { keyDoc: { id: "arithmetic", label: "Open “Avogadro's number and the dilution table”" }, minDocs: 3, plateNotes: 0, reflectionMin: 25 },
    MINW: 120, PASS: 7, NQ: 9,
  },
  exam: { pool: POOL, slots: SLOTS, objectives: OBJ },
});
