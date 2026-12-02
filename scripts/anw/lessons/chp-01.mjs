/**
 * Course 301.2, Core Homeopathic Philosophy, Lesson I: "The Vital Force".
 * Builds prisma/curriculum/anw/core-homeopathic-philosophy-01.json. Dossier: design/benchmark/chp-lesson-01-dossier.md
 */
import { letterPart, objectivesPart, DEFAULT_PLAN, lecturePart, twocol, archiveDoc, archivesPart, laboratoryPart, seminarPart, notebookPart, examinationPart, SECTIONS, SLOTS, LEVELS, MASTERY, PRINTED_DEFAULT, writeLesson } from "./_build.mjs";

const letter = letterPart([
  "Welcome to the second course of the School of Homeopathic Studies. In the History of Homeopathy you followed people: Hahnemann, Hering, Kent and their successors. In this course you will study their ideas, one at a time, as Hahnemann set them out in the <i>Organon</i>, the book he revised through six editions between 1810 and 1842.",
  "For each idea we shall ask four questions. What exactly did Hahnemann say? Why did he say it, in the medicine of his day? How was it received? And what is known about it now? You will find that some ideas have aged better than others, and that the clearest way to respect a tradition is to describe it accurately.",
  "We begin with the idea beneath all the others: the vital force, which Hahnemann believed animates the living body and is disturbed in disease.",
]);

const objectives = objectivesPart([
  "State what Hahnemann meant by the vital force, in the words of the <i>Organon</i>.",
  "Place the idea among the vitalist physicians and physiologists of the eighteenth century.",
  "Explain why, for Hahnemann, disease is known only through its symptoms.",
  "Describe how nineteenth- and twentieth-century physiology came to explain the body's self-regulation without a separate vital force.",
  "Speak about the vital force accurately: as a historical concept central to homeopathy, not as a measured entity.",
], DEFAULT_PLAN);

const lecture = lecturePart("The vital force", [
  { title: "What makes the living body different?", body: `<p>Every medicine rests on an answer, stated or not, to a simple question: what is the difference between a living body and a dead one? Hahnemann's answer was the {{vital|vital force}}. In the sixth edition of the <i>Organon</i> he describes it as the “spiritual vital force”, the “dynamis” that animates the material body and, in health, keeps all its parts in “harmonious, vital operation” [[D:1]].</p>
  <p>When a person falls ill, he continues, it is this vital force that is “primarily deranged” by a harmful influence; the sensations and changes we call disease are its disordered expression [[D:1]]. Health is the vital force in order; disease is the vital force “untuned”.</p>` },
  { title: "An idea of its age", body: `<p>Hahnemann did not invent the idea. In 1708 Georg Ernst Stahl, professor at Halle, taught that the living body is governed by a soul, the <i>anima</i>, which chemistry and mechanics cannot account for [[D:5]]. In Montpellier, Paul-Joseph Barthez wrote in 1778 of a “vital principle”, distinct from both body and mind [[D:4]]. In 1795 Johann Christian Reil published an essay entitled, simply, <i>On the Vital Force</i> [[D:3]].</p>
  <p>By the time the first <i>Organon</i> appeared in 1810, “vital force” (<i>Lebenskraft</i>) was a common term in German medicine [[I:8]]. What was distinctive was the use Hahnemann made of it: as the thing a medicine must act upon, and as the reason a very small dose could act at all [[I:8]].</p>` },
  { title: "Known only by its symptoms", body: `<p>Hahnemann insisted that the inner nature of disease cannot be seen. The physician, as an “unprejudiced observer”, perceives only the changes in body and mind that the senses can detect: the symptoms [[D:1]]. Their {{totality|totality}}, he wrote, is the outwardly reflected image of the disease within, and the only guide to the remedy [[D:1]].</p>
  <p>This is the practical consequence of the vital force in his system. Because the disturbance itself is invisible, the physician must not speculate about hidden causes; he must observe and record the patient's whole picture [[I:1]].</p>`, now: "Hahnemann forbade speculation about the hidden essence of disease, and yet posited a hidden force. Students of his text have noticed the tension ever since." },
  { title: "The sixth edition", body: `<p>The word appears throughout the <i>Organon</i>'s history, but its fullest account is in the sixth edition, which Hahnemann completed in Paris in 1842, a year before his death [[D:9]]. That edition remained unpublished until 1921, when Richard Haehl brought it out in German and William Boericke in English [[D:9]].</p>
  <p>The delay matters for students. Most nineteenth-century homeopaths, including Hering and Kent in their formative years, read the fourth or fifth editions; the sixth edition's developed language of “dynamis” and “autocracy” reached the profession only in the twentieth century [[I:9]].</p>` },
  { title: "The decline of vitalism in science", body: `<p>In the decades after Hahnemann's death, physiology moved away from vital forces. A familiar story says that Friedrich Wöhler ended vitalism in 1828, when he made urea, an organic compound, from inorganic materials. Historians now regard that story as much simplified: the change was gradual, and Wöhler's contemporaries did not see it that way [[I:8]].</p>
  <p>More decisive was a programme. In the 1840s a group of young German physiologists, among them Emil du Bois-Reymond, Ernst Brücke, Hermann von Helmholtz and Carl Ludwig, set out to explain life through physical and chemical forces alone [[I:8]]. Claude Bernard in France described the body's “internal environment”, kept stable by its own mechanisms [[D:7]], and in the twentieth century Walter Cannon named that self-regulation {{homeo|homeostasis}} [[D:6]].</p>` },
  { title: "The vital force today", body: `<p>In homeopathy the vital force remains central. It explains, within the system, why remedies are individualised, why the whole person is treated, and why symptoms are read as the body's response rather than as the disease itself [[I:]].</p>
  <p>In science it has no place. No instrument detects it, and the self-regulation Hahnemann attributed to it is now explained by physiology: the immune system, hormones, the nervous system and the repair of tissue [[R:6]]. The body's capacity to heal is real; what is not established is a separate force that does the healing [[I:]].</p>`, now: "Devices are sold that claim to measure a person's “vital energy”. None has been shown to measure anything Hahnemann described." },
  { title: "Speaking of it honestly", body: `<p>A practitioner trained in this Academy should be able to explain the vital force in Hahnemann's own terms, place it in the history of medicine, and say plainly that it is a concept of the homeopathic system, not a measured part of the body [[I:]].</p>
  <p>That is not a dismissal. Many ideas in the history of medicine organised careful observation before they were replaced. The vital force taught generations of physicians to attend to the whole patient; that lesson does not depend on the force being real [[I:]].</p>` },
], twocol("What the idea did well", [
  "It directed attention to the whole patient, not a single organ.",
  "It made careful observation of symptoms the basis of practice.",
  "It gave a coherent account, within the system, of individualised treatment.",
], "What it cannot claim", [
  "To be a measured or measurable part of the body.",
  "To have survived the physiology of the nineteenth century as a scientific idea.",
  "To be confirmed by devices sold to “measure” it.",
]), "In a few sentences: how would you explain the vital force to a client who asks what it is, accurately and in plain words?");

const archives = archivesPart([
  archiveDoc({ id: "organon9", year: "1842 · 1921", title: "The Organon, §§9–11: the vital force", small: "Sixth edition, tr. William Boericke, 1921",
    prov: { source: "Hahnemann, <i>Organon</i>, 6th ed. [1]", form: "Short extracts in English translation", status: "Public domain; wording to be checked against the 1921 printing" },
    lookFor: ["The words Hahnemann uses for the force.", "What happens to it in disease.", "What, in his account, the symptoms are."],
    body: `<blockquote>In the healthy condition of man, the spiritual vital force (autocracy), the dynamis that animates the material body (organism), rules with unbounded sway, and retains all the parts of the organism in admirable, harmonious, vital operation.<cite>§9</cite></blockquote>
      <blockquote>When a person falls ill, it is only this spiritual, self-acting (automatic) vital force, everywhere present in his organism, that is primarily deranged.<cite>§11</cite></blockquote>
      <p><b>Commentary.</b> Notice the vocabulary: “spiritual”, “dynamis”, “autocracy”. This is the language of the sixth edition, completed in 1842 and published in 1921. It describes, it does not demonstrate: these paragraphs state the doctrine on which the rest of the book is built.</p>` }),
  archiveDoc({ id: "totality", year: "1842 · 1921", title: "The Organon, §§6–7: the totality of symptoms", small: "Sixth edition, tr. William Boericke, 1921",
    prov: { source: "Hahnemann, <i>Organon</i>, 6th ed. [1]", form: "Short extracts and summary", status: "Public domain; wording to be checked" },
    lookFor: ["What the physician can perceive.", "Why Hahnemann rejects speculation."],
    body: `<p>The “unprejudiced observer”, Hahnemann writes, perceives in each illness only the changes in the health of body and mind that the senses can detect. The totality of these symptoms is the outwardly reflected picture of the inner disease, and the physician's only guide.</p>
      <p><b>Commentary.</b> This is the methodological heart of the <i>Organon</i>, and it can be read on its own terms: a rule of disciplined observation. It sits alongside the doctrine of the vital force without depending on it.</p>` }),
  archiveDoc({ id: "vitalists", year: "1708 · 1778 · 1795", title: "Before Hahnemann: Stahl, Barthez, Reil", small: "Three versions of the vital principle",
    prov: { source: "Stahl [5]; Barthez [4]; Reil [3]", form: "Summary by the Academy", status: "Dates confirmed in reference works; texts not quoted" },
    lookFor: ["What each thought the living body needed beyond chemistry and mechanics."],
    body: `<table class="plan"><tbody>
        <tr><td><b>Stahl</b> · Halle, 1708</td><td>A governing soul (<i>anima</i>) directs the body's processes</td></tr>
        <tr><td><b>Barthez</b> · Montpellier, 1778</td><td>A “vital principle”, distinct from body and from mind</td></tr>
        <tr><td><b>Reil</b> · Halle, 1795</td><td><i>On the Vital Force</i>: life as a force arising from the body's organisation</td></tr>
      </tbody></table>
      <p><b>Commentary.</b> Hahnemann's vital force belongs to this family. Reil's version, which tied the force to the body's material organisation, is closer to later physiology than Hahnemann's “spiritual” dynamis.</p>` }),
  archiveDoc({ id: "physiology", year: "1840s–1932", title: "After Hahnemann: physiology without a vital force", small: "Bernard, Cannon and the Berlin physiologists",
    prov: { source: "Bernard [7]; Cannon [6]; secondary histories [8]", form: "Summary by the Academy", status: "Scholarly summary" },
    lookFor: ["How self-regulation came to be explained."],
    body: `<p>From the 1840s, physiologists sought to explain the body by physical and chemical forces alone. Claude Bernard described an internal environment held stable by the body's own mechanisms; Walter Cannon, in <i>The Wisdom of the Body</i> (1932), called this self-regulation homeostasis.</p>
      <p><b>Commentary.</b> These explanations account for much that the vital force was invoked to explain, and they can be tested. That is why physiology adopted them.</p>` }),
]);

const EXERCISES = {
  who: { n: 1, tab: "Whose vital principle?", title: "Stahl, Barthez, Reil or Hahnemann?", lede: "Whose idea is each item most associated with?", cats: ["Stahl", "Barthez", "Reil", "Hahnemann"], items: [
    { s: "A governing soul, the <i>anima</i>, directs the body.", a: 0, w: "Stahl, <i>Theoria medica vera</i>, 1708." },
    { s: "The “spiritual vital force (autocracy)”.", a: 3, w: "Hahnemann, <i>Organon</i>, 6th edition, §9." },
    { s: "An essay entitled <i>On the Vital Force</i>, 1795.", a: 2, w: "Reil, in his <i>Archiv für die Physiologie</i>." },
    { s: "A vital principle distinct from both body and mind, taught at Montpellier.", a: 1, w: "Barthez, 1778." },
    { s: "The totality of symptoms as the image of the disease within.", a: 3, w: "<i>Organon</i>, §§6–7." },
  ] },
  kind: { n: 2, tab: "Observation or doctrine?", title: "Observation or doctrine?", lede: "Is each statement a rule about <b>observation</b>, or a <b>doctrine</b> about what lies behind it?", cats: ["Observation", "Doctrine"], items: [
    { s: "The physician perceives only the changes the senses can detect.", a: 0, w: "A rule of method, §6." },
    { s: "In health a spiritual force rules the body.", a: 1, w: "A doctrine, §9." },
    { s: "Record the patient's whole picture before choosing a remedy.", a: 0, w: "A practical rule that follows from §§6–7." },
    { s: "In disease, the vital force is primarily deranged.", a: 1, w: "A doctrine, §11." },
    { s: "Do not speculate about hidden causes.", a: 0, w: "Hahnemann's rule against speculation." },
    { s: "Symptoms are the vital force's disordered expression.", a: 1, w: "A doctrine about what symptoms are." },
  ] },
  test: { n: 3, tab: "What can be tested?", title: "Testable or not testable?", lede: "Could this claim be <b>tested</b> by observation or experiment, or is it <b>not testable</b> as stated?", cats: ["Testable", "Not testable as stated"], items: [
    { s: "Body temperature returns to its normal range after exercise.", a: 0, w: "Measured routinely: an instance of homeostasis." },
    { s: "A spiritual force animates the body.", a: 1, w: "No observation is specified that could show it wrong." },
    { s: "A device measures a person's vital energy.", a: 0, w: "Testable: does the reading track anything, reproducibly? None has been shown to." },
    { s: "Wounds heal by the action of cells and tissues.", a: 0, w: "Observed and studied in detail." },
    { s: "Disease is, at root, an untuning of the vital force.", a: 1, w: "As stated, it predicts no particular observation." },
  ] },
};

const READERS = [
  { who: "A classical homeopath, today", says: "The vital force is the foundation of our practice. The body heals itself; we treat the force that does the healing.", uses: [0, 3], note: "Draws on §9 and the observed fact of self-healing. Leaves aside the physiological explanation of that healing." },
  { who: "A historian of medicine", says: "Vital force was the common language of Hahnemann's time. He shared it with Stahl, Barthez and Reil.", uses: [1], note: "Places the idea in its period. Says little about its use in practice." },
  { who: "A physiologist", says: "Self-regulation is explained by mechanisms we can measure. There is no need for a separate force.", uses: [2, 3], note: "Draws on Bernard and Cannon. Leaves aside what the idea did for clinical attention." },
];
const EVID = ["Organon §9: a spiritual vital force animates the body in health", "Stahl, Barthez and Reil all wrote of a vital principle before 1810", "Bernard and Cannon explained self-regulation by physiological mechanisms", "The body does heal itself: wounds close, fevers pass", "Organon §6: the inner nature of disease cannot be perceived, only its symptoms", "The sixth edition was published only in 1921"];
const CASE2 = {
  q: "Which response best applies this lesson?",
  o: ["Explain that the vital force is a concept of the homeopathic system, that no device has been shown to measure it, and decline to use the reading", "Use the device: it confirms the vital force exists", "Tell the client homeopathy is nonsense", "Say the device measures the vital force only sometimes"], a: 0,
  w: "The honest course describes the concept accurately and refuses a measurement that has not been shown to measure anything. It neither oversells homeopathy nor dismisses the client.",
};

const POOL = [
  { id: "q1", kind: "Recall", q: "In which edition of the <i>Organon</i> is the vital force given its fullest account, as “dynamis” and “autocracy”?", o: ["The sixth", "The first", "The third", "The fourth"], w: "The sixth, completed in 1842 and published in 1921." },
  { id: "q2", kind: "Recall", q: "Who published an essay entitled <i>On the Vital Force</i> in 1795?", o: ["Johann Christian Reil", "Samuel Hahnemann", "Claude Bernard", "Walter Cannon"], w: "Reil, at Halle." },
  { id: "q14", kind: "Recall", q: "Who named the body's self-regulation “homeostasis”?", o: ["Walter Cannon", "Georg Ernst Stahl", "Friedrich Wöhler", "Paul-Joseph Barthez"], w: "Cannon, in the 1920s; popularised in <i>The Wisdom of the Body</i> (1932)." },
  { id: "q3", kind: "Conceptual", q: "In Hahnemann's account, what is disease?", o: ["A derangement of the vital force, expressed in symptoms", "A local lesion of one organ", "An invading organism only", "A purely mental state"], w: "§11: the vital force is primarily deranged." },
  { id: "q4", kind: "Conceptual", q: "Why, for Hahnemann, is the totality of symptoms the physician's guide?", o: ["Because the inner disturbance cannot be perceived, only its outward expression", "Because symptoms are the disease itself", "Because diagnosis by name is enough", "Because the vital force can be measured"], w: "§§6–7." },
  { id: "q16", kind: "Conceptual", q: "What distinguishes a testable claim from one that is not testable as stated?", o: ["A testable claim specifies an observation that could show it wrong", "A testable claim is always true", "A testable claim is made by a scientist", "A testable claim uses numbers"], w: "Testability is about what observations would count against it." },
  { id: "q5", kind: "Interpretation of a source", src: "Organon §9: “the spiritual vital force (autocracy), the dynamis that animates the material body (organism), rules with unbounded sway”.", q: "What kind of statement is this?", o: ["A statement of doctrine, describing rather than demonstrating", "A report of an experiment", "A description of a symptom", "A rule for dosing"], w: "It states the foundation of the system." },
  { id: "q6", kind: "Interpretation of a source", src: "Organon §6: the unprejudiced observer perceives only the changes in health that “can be perceived externally by means of the senses”.", q: "What does this rule require of the physician?", o: ["To observe and record, not to speculate about hidden causes", "To measure the vital force", "To diagnose by disease name", "To prescribe the same remedy to all"], w: "A rule of disciplined observation." },
  { id: "q7", kind: "Comparative reasoning", q: "How does Hahnemann's vital force differ from Reil's?", o: ["Hahnemann's is “spiritual”; Reil tied the force to the body's material organisation", "They are identical", "Reil's was spiritual and Hahnemann's material", "Neither used the term"], w: "Reil's version is closer to later physiology." },
  { id: "q8", kind: "Comparative reasoning", q: "How does homeostasis differ from the vital force as an explanation?", o: ["Homeostasis names measurable mechanisms; the vital force is a single unobserved agent", "They are the same idea", "Homeostasis is older", "The vital force can be measured, homeostasis cannot"], w: "Mechanisms can be tested; that is why physiology adopted them." },
  { id: "q9", kind: "Historical judgement", q: "What is the best view of the story that Wöhler's urea synthesis (1828) ended vitalism?", o: ["Much simplified: the change was gradual and his contemporaries did not see it so", "Entirely accurate", "Invented by homeopaths", "Wöhler was a vitalist who proved the vital force"], w: "Historians regard the story as a later simplification." },
  { id: "q13", kind: "Historical judgement", q: "Why does the late publication of the sixth edition matter?", o: ["Most nineteenth-century homeopaths read earlier editions without its developed language of dynamis", "It was never published", "It contained no account of the vital force", "Kent wrote it"], w: "It reached the profession only in 1921." },
  { id: "q10", kind: "Then and now", q: "How should a practitioner today describe the vital force?", o: ["As a central concept of the homeopathic system, not a measured part of the body", "As a proven physical energy", "As a meaningless word", "As identical to the immune system"], w: "Accurate, neither overstated nor dismissive." },
  { id: "q11", kind: "Case analysis", q: "A colleague offers a device that “measures vital force”. What is the right response?", o: ["Decline: no device has been shown to measure it", "Use it on every client", "Use it only for children", "Use it if clients like it"], w: "A measurement that measures nothing misleads the client." },
  { id: "q12", kind: "Sequence", type: "order", q: "Put these in chronological order, earliest first.", o: ["Stahl, <i>Theoria medica vera</i>", "Reil, <i>On the Vital Force</i>", "The first <i>Organon</i>", "The sixth <i>Organon</i> published"], w: "1708, 1795, 1810, 1921." },
  { id: "q15", kind: "Vocabulary", q: "“Homeostasis” means:", o: ["The body's maintenance of stable internal conditions by its own mechanisms", "A homeopathic remedy", "The vital force", "A type of fever"], w: "Cannon's term." },
];
const OBJ = { q1: [1], q2: [2], q14: [4], q3: [1], q4: [3], q16: [4, 5], q5: [1], q6: [3], q7: [2], q8: [4], q9: [4], q13: [1, 2], q10: [5], q11: [5], q12: [1, 2], q15: [4] };

const WRITTEN = {
  q: "In 150 to 250 words, explain what Hahnemann meant by the vital force, where the idea came from, and how you would describe it to a client today.",
  levels: LEVELS,
  rubric: [
    ["Accuracy", ["States the doctrine correctly, with reference to the <i>Organon</i>.", "Mostly correct.", "Partly correct.", "Largely wrong."]],
    ["Context", ["Places the idea among earlier vitalists and later physiology.", "Some context.", "Little context.", "None."]],
    ["Honest communication", ["Describes it as a concept, not a measured entity, in plain words.", "Mostly accurate.", "Overstated or dismissive.", "Inaccurate."]],
    ["Judgement", ["Recognises what the idea did well and what it cannot claim.", "A balanced view.", "One-sided.", "None."]],
  ],
  standard: MASTERY,
};

const REFS = [null,
  { t: "Hahnemann, S. <i>Organon of Medicine</i>, 6th ed. Tr. William Boericke. Philadelphia: Boericke & Tafel, 1921.", s: "Primary · public domain" },
  { t: "Hahnemann, S. <i>Organon der rationellen Heilkunde</i>. Dresden: Arnold, 1810.", s: "Primary · public domain" },
  { t: "Reil, J. C. “Von der Lebenskraft.” <i>Archiv für die Physiologie</i> 1 (1795–96).", s: "Primary · public domain" },
  { t: "Barthez, P.-J. <i>Nouveaux éléments de la science de l'homme</i>. Montpellier, 1778.", s: "Primary · public domain" },
  { t: "Stahl, G. E. <i>Theoria medica vera</i>. Halle, 1708.", s: "Primary · public domain" },
  { t: "Cannon, W. B. <i>The Wisdom of the Body</i>. New York: Norton, 1932.", s: "Primary · scientific" },
  { t: "Bernard, C. <i>Introduction à l'étude de la médecine expérimentale</i>. Paris, 1865.", s: "Primary · public domain" },
  { t: "Histories of vitalism and of nineteenth-century physiology; on Wöhler, Ramberg, P. J. “The death of vitalism and the birth of organic chemistry.” <i>Ambix</i> 47 (2000).", s: "Secondary · scholarly" },
  { t: "Haehl, R. <i>Samuel Hahnemann: His Life and Work</i>. London, 1922.", s: "Secondary · historical" },
];

const VOCAB = {
  vital: ["Vital force", "In Hahnemann's system, the spirit-like power that animates the body, keeps it in health, and is disturbed in disease."],
  totality: ["Totality of symptoms", "All the changes in body and mind that can be observed in a patient, taken together as the picture of the disease."],
  homeo: ["Homeostasis", "The body's maintenance of stable internal conditions by its own mechanisms; Walter Cannon's term."],
  vitalism: ["Vitalism", "The view that living things are governed by a principle not reducible to physics and chemistry."],
};

const TIMELINE = [
  { y: "1708", t: "Stahl", d: "<i>Theoria medica vera</i>: the governing soul.", ev: "D", ref: 5, at: "p2" },
  { y: "1778", t: "Barthez", d: "The vital principle, at Montpellier.", ev: "D", ref: 4, at: "p2" },
  { y: "1795", t: "Reil", d: "<i>On the Vital Force</i>.", ev: "D", ref: 3, at: "p2" },
  { y: "1810", t: "Organon", d: "First edition.", ev: "D", ref: 2, at: "p1" },
  { y: "1828", t: "Wöhler", d: "Urea synthesised; later told as the end of vitalism.", ev: "I", ref: 8, at: "p5" },
  { y: "1842", t: "Sixth edition", d: "Completed by Hahnemann in Paris.", ev: "D", ref: 9, at: "p4", key: true },
  { y: "1865", t: "Bernard", d: "The internal environment.", ev: "D", ref: 7, at: "p5" },
  { y: "1921", t: "Published", d: "The sixth edition, in German and English.", ev: "D", ref: 1, at: "p4" },
  { y: "1932", t: "Cannon", d: "<i>The Wisdom of the Body</i>: homeostasis.", ev: "D", ref: 6, at: "p5" },
];

writeLesson("core-homeopathic-philosophy-01.json", {
  meta: { courseLabel: "Course 301.2", lessonNo: "I", school: "School of Homeopathic Studies", title: "The Vital Force", subtitle: "Hahnemann's foundation, its history, and how to speak of it", plateCaption: "This lesson's plate", mastheadAlt: "Woodcut portrait of Samuel Hahnemann, Světozor, 1835 (public domain)" },
  assets: { masthead: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", hahnemann: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", plate: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg" },
  sections: { letter, objectives, lecture, archives, laboratory: laboratoryPart(EXERCISES), seminar: seminarPart({
    intro: "An idea can be read as doctrine, as history, or as science. These cases ask you to read the vital force all three ways, and then to apply what you have learned to a client.",
    c1: { title: "Three readers of the vital force", reminder: "Hahnemann's vital force animates the body in health and is deranged in disease. Similar ideas came before him; physiology later explained self-regulation without it.", notes: [
      "<b>Hahnemann's own caution.</b> §6 says the inner nature of disease cannot be perceived. None of the three readers uses it.",
      "<b>Self-healing is real.</b> What is in question is the explanation, not the fact.",
      "<b>The term's history.</b> It was common language in 1810, which says nothing either way about whether it is true.",
      "<b>What it did for practice.</b> It turned attention to the whole patient.",
    ] },
    c2: { title: "The device, in 2026", why: "Why it's here: devices claiming to measure “vital energy” are sold to practitioners. This lesson prepares you to answer.", scenario: "A supplier offers your practice a device that “measures the client's vital force” and prints a score.", writePrompt: "What would you say to the supplier, and to a client who asks for the test? Two or three sentences." },
  }), notebook: notebookPart("I"), examination: examinationPart("I") },
  data: {
    SECTIONS, REFS, VOCAB, TIMELINE, ANNOT: {}, PLATE_NOTES: [], EXERCISES, READERS, EVID, CASE2, WRITTEN,
    PRINTED: { ...PRINTED_DEFAULT, lecture: ["The vital force is fully described only in the sixth edition, which most nineteenth-century homeopaths never read.", "Distinguish the observed fact of self-healing from the explanation offered for it."], archives: ["Read §6 and §9 side by side: one a rule of observation, the other a doctrine."] },
    QUIZ_ME: [
      { q: "Name three vitalists before Hahnemann.", a: "Stahl (1708), Barthez (1778), Reil (1795)." },
      { q: "When was the sixth edition of the Organon completed, and when published?", a: "Completed 1842; published 1921." },
      { q: "What does §6 say the physician can perceive?", a: "Only the changes in health that the senses can detect: the symptoms." },
      { q: "Who coined “homeostasis”?", a: "Walter Cannon." },
    ],
    SCHOLAR_KB: [
      { k: ["vital force", "dynamis", "autocracy", "lebenskraft", "what is"], a: "In the sixth edition of the Organon (§§9–11), the vital force is the spirit-like “dynamis” that animates the body in health and is “primarily deranged” in disease. It is a concept of the homeopathic system, not a measured part of the body.", c: [1] },
      { k: ["stahl", "barthez", "reil", "vitalism", "before"], a: "The idea came before Hahnemann: Stahl's governing soul (1708), Barthez's vital principle (1778) and Reil's essay On the Vital Force (1795).", c: [3, 4, 5] },
      { k: ["symptom", "totality", "observer", "§6", "speculat"], a: "§§6–7: the physician perceives only the symptoms; their totality is the outward image of the inner disease and the only guide to the remedy. Hahnemann forbade speculation about hidden causes.", c: [1] },
      { k: ["sixth", "1842", "1921", "edition", "haehl", "boericke"], a: "The sixth edition was completed in Paris in 1842 and published only in 1921, by Haehl in German and Boericke in English.", c: [1, 9] },
      { k: ["wöhler", "wohler", "urea", "1828"], a: "Wöhler's urea synthesis (1828) is often said to have ended vitalism. Historians regard that as a later simplification; the change was gradual.", c: [8] },
      { k: ["homeostasis", "cannon", "bernard", "physiology", "science", "real", "measure", "device"], a: "Physiology explains the body's self-regulation by measurable mechanisms (Bernard's internal environment; Cannon's homeostasis). No instrument detects a vital force, and no device has been shown to measure one.", c: [6, 7] },
    ],
    SCHOLAR_EXPLAIN: {
      letter: "The letter opens the course and sets its four questions: what Hahnemann said, why, how it was received, and what is known now.",
      objectives: "Objectives III and V carry the most weight: the reliance on symptoms, and speaking of the idea honestly.",
      lecture: "The lecture covers the doctrine (I), its predecessors (II), the totality of symptoms (III), the sixth edition (IV), physiology's alternative (V), the idea today (VI) and how to speak of it (VII).",
      archives: "Read §6 and §9 side by side.",
      laboratory: "The exercises attribute the vitalist ideas, separate observation from doctrine, and ask what can be tested.",
      seminar: "Case 1 reads the vital force three ways. Case 2 applies the lesson to a device.",
      notebook: "Your notebook gathers your notes, bookmarks and responses. Review it before the examination.",
      examination: "I can explain the lesson's ideas, but not the examination's questions.",
    },
    SCHOLAR_DOCTRINE: "Sort this lesson's claims into three kinds. <b>Doctrine:</b> the vital force animates and governs the body. <b>Method:</b> observe the totality of symptoms, without speculation. <b>Science:</b> physiology explains self-regulation by mechanisms that can be measured.",
    SCHOLAR_COMPARE: "<b>Hahnemann</b> explained health and disease by a single spirit-like force. <b>Cannon</b> explained self-regulation by many measurable mechanisms. Both noticed the same fact: the body maintains and restores itself.",
    SCHOLAR_FALLBACK: "I don't have a prepared answer to that in this demonstration. Try asking about the vital force, Stahl, Barthez or Reil, the totality of symptoms, the sixth edition, Wöhler, or homeostasis.",
    SEMINAR_INSIGHT: "Nobody used §6. Hahnemann himself wrote that the inner nature of disease cannot be perceived, only its symptoms. His method of observation stands on its own, whatever one thinks of the force he believed lay behind it.",
    REQUIRE: { keyDoc: { id: "organon9", label: "Open “The Organon, §§9–11: the vital force”" }, minDocs: 3, plateNotes: 0, reflectionMin: 25 },
    MINW: 120, PASS: 7, NQ: 9,
  },
  exam: { pool: POOL, slots: SLOTS, objectives: OBJ },
});
