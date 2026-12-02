/**
 * Lesson V, History of Homeopathy: "James Tyler Kent".
 * Builds prisma/curriculum/anw/history-of-homeopathy-05.json. Dossier: design/benchmark/lesson-05-dossier.md
 */
import { letterPart, objectivesPart, DEFAULT_PLAN, lecturePart, twocol, archiveDoc, archivesPart, laboratoryPart, seminarPart, notebookPart, examinationPart, SECTIONS, SLOTS, LEVELS, MASTERY, PRINTED_DEFAULT, writeLesson } from "./_build.mjs";

const letter = letterPart([
  "If you train in classical homeopathy today, much of what you learn will come not directly from Hahnemann but from an American physician born six years after Hahnemann's death. James Tyler Kent's <i>Repertory</i> and his <i>Lectures on Homoeopathic Philosophy</i> shaped how the method has been taught for more than a century, in Britain and India as well as in America.",
  "Kent was a systematiser of genius and a teacher of great force. He was also a man of strong religious convictions, and historians have shown how those convictions entered his account of disease and cure. To study Kent well is to learn to tell a founder's text from a later teacher's reading of it, and a practical tool from the philosophy that surrounds it.",
  "This lesson asks what Kent added, where his ideas came from, and why they proved so durable.",
]);

const objectives = objectivesPart([
  "Outline Kent's career and his principal works: the <i>Repertory</i> (1897) and the <i>Lectures on Homoeopathic Philosophy</i> (1900).",
  "Explain Kent's main teachings: the ranking of symptoms with the mental first, the single remedy, high potencies and the constitutional approach.",
  "Explain what is known of Swedenborg's influence on Kent, and what it shows about the sources of a doctrine.",
  "Compare Kent's school with the approach of Richard Hughes, and with Hahnemann's own texts.",
  "Distinguish a practical tool, the repertory, from the philosophy around it, and assess Kent's legacy.",
], DEFAULT_PLAN);

const lecture = lecturePart("The systematiser", [
  { title: "From eclectic to homeopath", body: `<p>James Tyler Kent was born in 1849 at Woodhull, New York [[D:5]]. He trained first in eclectic medicine, the American botanical school, and practised it in St Louis [[D:5]].</p>
  <p>The story of his conversion is told in homeopathic tradition: his wife Lucy fell seriously ill, orthodox and eclectic treatment failed, and she recovered under a homeopathic physician, Richard Phelan; Kent then studied the method thoroughly and adopted it [[T:5]]. As with Hering's story in Lesson IV, the pattern is familiar, and a record from the time would strengthen it [[C:]].</p>` },
  { title: "A teacher's career", body: `<p>Kent taught at homeopathic colleges in St Louis, Philadelphia and Chicago [[D:5]]. In Philadelphia, in the 1890s, he led a post-graduate school of homeopathics for qualified physicians, where much of his philosophy took the form later printed in his lectures [[D:6]]. He died in 1916 at Stevensville, Montana [[D:5]].</p>
  <p>His teaching was intense and demanding, and his students carried it abroad: to Britain, where Margaret Tyler and John Weir made the London Homoeopathic Hospital a centre of Kentian practice, and to India [[I:7]].</p>` },
  { title: "The Repertory", body: `<p>Kent's most lasting work is a tool. His <i>Repertory of the Homoeopathic Materia Medica</i>, published from 1897, is an index of symptoms arranged by region of the body and by kind, each followed by the remedies in which that symptom had been recorded, graded by how strongly [[D:1]].</p>
  <p>A repertory turns a vast materia medica into something a practitioner can search. Kent's was more complete and more carefully organised than its predecessors, and it remained the standard work for a century; its structure underlies the computer repertories used today [[I:4]]. Even writers critical of Kent's philosophy have praised the scholarship of the <i>Repertory</i> [[I:4]].</p>`, now: "A well-made index can outlast the ideas of the person who made it. Judging a tool and judging its maker's philosophy are separate tasks." },
  { title: "The Lectures, and Kent's method", body: `<p>The <i>Lectures on Homoeopathic Philosophy</i> (1900) set out Kent's account of the method [[D:2]]. Several of its teachings became the core of what is called classical homeopathy:</p>
  <ul>
    <li><b>A ranking of symptoms.</b> The patient's mental and emotional state, and symptoms affecting the whole person, ranked above local complaints [[D:2]].</li>
    <li><b>The single remedy.</b> One remedy at a time, chosen for the whole picture [[D:2]].</li>
    <li><b>High potencies.</b> Kent used and taught very high dilutions, far beyond the range most of Hahnemann's early followers used [[D:2]].</li>
    <li><b>The constitutional approach.</b> Treating the person's whole constitution, not the named disease [[I:2]].</li>
  </ul>
  <p>Kent also gave the “law of cure”, met in Lesson IV, a central place in his teaching [[D:2]].</p>` },
  { title: "Where the ideas came from", body: `<p>Kent was a member of the New Church, which follows the religious writings of the eighteenth-century Swedish scientist and mystic Emanuel Swedenborg [[D:4]]. Historians have shown how Swedenborg's ideas, among them a hierarchy running from the will and the understanding down to the body, and an “influx” of life from a spiritual source, appear in Kent's account of disease, which he held to begin in the will and understanding before it reaches the tissues [[I:4]].</p>
  <p>This matters for a student in two ways. Historically, it shows that a doctrine taught as “homeopathic philosophy” drew on a particular theology, not only on Hahnemann [[I:4]]. And practically, it lets a practitioner see which parts of Kent's teaching rest on observation, which on Hahnemann's texts, and which on Kent's religious convictions [[I:]].</p>`, now: "When a teaching is presented as “the philosophy” of a field, it is worth asking whose philosophy, and where it came from." },
  { title: "Rival schools", body: `<p>Kent's was not the only homeopathy. In Britain the leading figure of the later nineteenth century, Richard Hughes, taught a very different practice: low potencies, close attention to the physiological action of remedies, and prescribing closely tied to the diagnosed disease [[D:3]]. Hughes sought to bring homeopathy closer to the medical science of his day; Kent sought to purify it [[I:3]].</p>
  <p>The two camps argued for decades. In the twentieth century the Kentian school largely prevailed in teaching, especially through its influence in Britain and India [[I:7]]. Students today inherit that outcome, often without knowing that it was an outcome of a debate.</p>` },
  { title: "Kent's legacy", body: `<p>Kent gave homeopathy its most used tool, its most influential textbook of philosophy, and a generation of devoted pupils. He also gave it doctrines, notably on the spiritual origin of disease and the use of very high potencies, that rest more on his convictions than on Hahnemann's texts or on tested evidence [[I:]].</p>` },
], twocol("Kent's lasting contributions", [
  "The <i>Repertory</i> (1897): a meticulous index still at the base of practice.",
  "A clear, teachable system: ranking of symptoms, single remedy, constitutional approach.",
  "Pupils who carried classical homeopathy to Britain and India.",
], "What his authority does not settle", [
  "Whether the order of cure or the ranking of symptoms holds when tested.",
  "Whether very high potencies act as he taught.",
  "Whether disease begins in the will and understanding; that is a theological claim.",
]), "In a few sentences: which part of Kent's teaching would you keep, and which would you want to examine more closely? Give a reason for each.");

const archives = archivesPart([
  archiveDoc({ id: "lectures", year: "1900", title: "Kent's Lectures on Homoeopathic Philosophy", small: "Lancaster, Pa., 1900",
    prov: { source: "Kent 1900 [2]", form: "Summary of the main teachings, by the Academy", status: "The work is in the public domain; quotations are to be taken from the 1900 print" },
    lookFor: ["Which teachings rest on observation.", "Which rest on Hahnemann's texts.", "Which rest on other convictions."],
    body: `<p>In lectures given to post-graduate students, Kent sets out homeopathy as a complete philosophy: the vital force, the ranking of symptoms with the mental and general above the particular, the single remedy, the use of high potencies, the law of cure, and an account of disease as beginning in the will and understanding.</p>
      <p><b>Commentary.</b> The <i>Lectures</i> are clear, forceful and systematic, which is why they became a textbook. Read them as one teacher's synthesis, written a century after Hahnemann, and with his own commitments.</p>` }),
  archiveDoc({ id: "repertory", year: "1897", title: "The Repertory", small: "<i>Repertory of the Homoeopathic Materia Medica</i>",
    prov: { source: "Kent 1897 [1]", form: "Description by the Academy", status: "Public domain; publication dates confirmed (it appeared in parts, 1897–99)" },
    lookFor: ["How the book is organised.", "What the grading of remedies records."],
    body: `<p>The <i>Repertory</i> lists symptoms by region and kind, from the mind to the generalities, each followed by the remedies in whose provings or cures it was recorded, printed in three grades of type according to how strongly the symptom was associated with the remedy.</p>
      <p><b>Commentary.</b> The grades record the strength of an association in the sources Kent used; they are not measurements of effect. The <i>Repertory</i> is an index of a literature, and its value depends on the quality of that literature.</p>` }),
  archiveDoc({ id: "swedenborg", year: "1688–1772", title: "Swedenborg and Kent", small: "The New Church and Kent's account of disease",
    prov: { source: "Treuherz, “The origins of Kent's homeopathy” [4]", form: "Summary of a historian's argument", status: "Scholarly argument; to be read in full" },
    lookFor: ["The parallels the historian draws.", "What kind of evidence each parallel is."],
    body: `<p>Emanuel Swedenborg, a Swedish scientist who turned to theology, taught that life flows into the human being from a spiritual source, and described an order running from the will and understanding to the body. Kent belonged to the church founded on Swedenborg's writings. Historians have traced parallels between this theology and Kent's account of disease beginning in the will and understanding.</p>
      <p><b>Commentary.</b> Membership of the church is documented. Parallels of vocabulary and structure are suggestive, and strongest where Kent's wording echoes Swedenborg's closely. Together they show a likely source; they do not, of course, decide whether either is right.</p>` }),
  archiveDoc({ id: "hughes", year: "1867 · 1902", title: "Richard Hughes: another homeopathy", small: "<i>A Manual of Pharmacodynamics</i>; <i>The Principles and Practice of Homoeopathy</i>",
    prov: { source: "Hughes [3]", form: "Summary by the Academy", status: "Reference; dates to verify" },
    lookFor: ["How Hughes's practice differed from Kent's.", "What each was trying to achieve."],
    body: `<p>Richard Hughes (1836–1902), the leading British homeopath of his generation, favoured low potencies, studied the physiological action of remedies, and prescribed in close relation to diagnosed disease. He hoped to make homeopathy acceptable to scientific medicine.</p>
      <p><b>Commentary.</b> Hughes and Kent show that “homeopathy” was never one thing. Which version a student learns today is the result of a historical contest, not of a final proof.</p>` }),
]);

const EXERCISES = {
  who: { n: 1, tab: "Whose idea?", title: "Hahnemann, Kent or Hughes?", lede: "Whose teaching is each item most associated with: <b>Hahnemann</b>, <b>Kent</b> or <b>Hughes</b>?", cats: ["Hahnemann", "Kent", "Hughes"], items: [
    { s: "Similia similibus: likes cured by likes.", a: 0, w: "The founding principle, set out in 1796." },
    { s: "Disease begins in the will and understanding before it reaches the tissues.", a: 1, w: "Kent's account, with Swedenborgian roots." },
    { s: "Low potencies, and attention to the physiological action of remedies.", a: 2, w: "Hughes's approach, closer to the medicine of his day." },
    { s: "Testing single medicines on healthy people (provings).", a: 0, w: "Hahnemann's method, from the 1790s." },
    { s: "Mental and general symptoms ranked above local ones.", a: 1, w: "Central to Kent's teaching and his <i>Repertory</i>." },
    { s: "Bringing homeopathy closer to scientific medicine.", a: 2, w: "Hughes's aim." },
    { s: "Very high potencies used as standard.", a: 1, w: "Kent taught and used them." },
    { s: "The <i>Organon</i>, first published in 1810.", a: 0, w: "Hahnemann's statement of the method." },
  ] },
  kind: { n: 2, tab: "Tool or doctrine?", title: "Observation, tool or doctrine?", lede: "Is each item an <b>observation</b>, a practical <b>tool</b>, or a <b>doctrine</b>?", cats: ["Observation", "Tool", "Doctrine"], items: [
    { s: "An index of symptoms with the remedies associated with each.", a: 1, w: "The repertory: a tool for searching a literature." },
    { s: "A record of the symptoms a prover reported after taking a substance.", a: 0, w: "An observation, the raw material of the materia medica." },
    { s: "Life flows into the body from a spiritual source.", a: 2, w: "A theological doctrine." },
    { s: "Grading a remedy in bold type for a symptom.", a: 1, w: "A feature of the tool; it records the strength of an association in the sources." },
    { s: "The mental state is the most important part of the case.", a: 2, w: "A doctrine of ranking, taught by Kent." },
    { s: "A note that a patient's headache eased after a remedy.", a: 0, w: "A clinical observation; one case, not a test." },
    { s: "A computer program that searches symptoms across remedies.", a: 1, w: "A modern tool built on the repertory's structure." },
  ] },
  infl: { n: 3, tab: "Evidence of influence", title: "How strong is the evidence of influence?", lede: "Is each item a <b>documented connection</b>, a <b>suggestive parallel</b>, or <b>not evidence</b> of Swedenborg's influence on Kent?", cats: ["Documented connection", "Suggestive parallel", "Not evidence"], items: [
    { s: "Kent was a member of the New Church, founded on Swedenborg's writings.", a: 0, w: "Documented membership is a direct connection." },
    { s: "Kent and Swedenborg both describe an order from the will and understanding to the body.", a: 1, w: "A structural parallel: suggestive, especially if the wording is close." },
    { s: "Kent and Swedenborg both wrote about life.", a: 2, w: "Too general; almost every writer on medicine does." },
    { s: "Kent's language of “influx” echoes Swedenborg's technical term.", a: 1, w: "A close verbal parallel: stronger than a general one, still not proof on its own." },
    { s: "Kent's students praised his religious devotion.", a: 2, w: "It says nothing about the source of particular ideas." },
    { s: "A passage in Kent's own writings naming Swedenborg as a source.", a: 0, w: "Such a citation would be a documented connection. Whether Kent wrote one is a question to check in his texts." },
  ] },
};

const READERS = [
  { who: "A Kentian homeopath, 1920s", says: "Kent saw deeper than Hahnemann into the nature of disease, and his cures prove it.", uses: [0, 3], note: "Leans on the Lectures and on clinical success. Leaves aside where the ideas came from." },
  { who: "A historian of ideas, today", says: "Kent's account of disease is Swedenborg's theology in medical dress.", uses: [0, 1], note: "Leans on the text and on his church. Leaves aside what in Kent stands apart from the theology." },
  { who: "A follower of Hughes, 1900", says: "This is metaphysics, not medicine. Hahnemann asked us to observe; Kent asks us to believe.", uses: [2], note: "Leans on Hahnemann's insistence on observation. Leaves aside the practical value of Kent's tools." },
];
const EVID = ["The text of Kent's Lectures", "His membership of the Swedenborgian church", "Hahnemann's own insistence on observation", "Kent's reported clinical successes", "The meticulous organisation of his Repertory"];
const CASE2 = {
  q: "How should a student approach the teacher's framework?",
  o: ["Separate the useful tools and observations from the teacher's philosophy, and ask what supports each", "Accept it all, since the teacher is the recognised authority", "Reject it all, since it contains a personal philosophy", "Accept whatever most graduates of the programme believe"], a: 0,
  w: "Kent's case shows that a single body of teaching can contain an excellent tool, sound observations and a personal theology. Taking or leaving it whole wastes the distinctions that matter.",
};

const POOL = [
  { id: "q1", kind: "Recall", q: "When did Kent's <i>Repertory of the Homoeopathic Materia Medica</i> first appear?", o: ["1897", "1810", "1879", "1900"], w: "1897 (in parts to 1899). 1900 is the <i>Lectures</i>; 1810 the <i>Organon</i>; 1879 Hering's <i>Guiding Symptoms</i>." },
  { id: "q2", kind: "Recall", q: "In which kind of medicine did Kent first train and practise?", o: ["Eclectic medicine", "Military surgery", "Pharmacy", "Homeopathy, from the start"], w: "He began as an eclectic physician in St Louis." },
  { id: "q14", kind: "Recall", q: "Which British homeopath led the school opposed to Kent's, favouring low potencies?", o: ["Richard Hughes", "Margaret Tyler", "John Weir", "Frederic Quin"], w: "Hughes. Tyler and Weir were Kentians; Quin belongs to an earlier generation." },
  { id: "q3", kind: "Conceptual", q: "In Kent's ranking of symptoms, which ranked highest?", o: ["The mental and emotional state, and symptoms of the whole person", "The local complaint the patient came with", "The named disease", "The patient's age"], w: "Mental and general symptoms first; particular, local symptoms below them." },
  { id: "q4", kind: "Conceptual", q: "What does a repertory do?", o: ["Indexes symptoms, listing the remedies associated with each", "Records a single patient's history", "Explains the philosophy of cure", "Measures the strength of a dilution"], w: "It turns the materia medica into a searchable index." },
  { id: "q16", kind: "Conceptual", q: "What do the grades of type in Kent's <i>Repertory</i> record?", o: ["How strongly a symptom was associated with a remedy in the sources Kent used", "How effective the remedy has been shown to be in trials", "How dangerous the remedy is", "How old the remedy is"], w: "They grade an association in the literature, not a measured effect." },
  { id: "q5", kind: "Interpretation of a source", src: "Kent: disease begins in the will and the understanding before it reaches the tissues.", q: "Which kind of claim is this?", o: ["A doctrine about the origin of disease, with roots in Swedenborg's theology", "An observation recorded in a proving", "A finding from a controlled trial", "A quotation from Hahnemann's Organon"], w: "It is a doctrine; historians trace it to Swedenborg." },
  { id: "q6", kind: "Interpretation of a source", src: "“Kent was a member of the New Church, which follows the writings of Emanuel Swedenborg.”", q: "What does this fact establish on its own?", o: ["A documented connection that makes influence likely, without showing which ideas he took", "That every idea of Kent's came from Swedenborg", "That Kent's ideas are false", "That Hahnemann was also a Swedenborgian"], w: "Membership is a documented connection; particular influences need closer comparison of texts." },
  { id: "q7", kind: "Comparative reasoning", q: "How did Hughes's homeopathy differ from Kent's?", o: ["Low potencies and prescribing tied to diagnosis, aiming at scientific medicine, against Kent's high potencies and constitutional, spiritual emphasis", "Hughes rejected similars; Kent accepted them", "They taught exactly the same", "Hughes used only surgery"], w: "Two schools within homeopathy, with different aims." },
  { id: "q8", kind: "Comparative reasoning", q: "How does Kent's teaching relate to Hahnemann's texts?", o: ["It builds on them, but adds doctrines, such as the spiritual origin of disease, that come from Kent's own convictions", "It repeats Hahnemann word for word", "It rejects the principle of similars", "It predates Hahnemann"], w: "A later teacher's synthesis, not the founder's text." },
  { id: "q9", kind: "Historical judgement", q: "Which statement about Kent's influence is most defensible?", o: ["His Repertory and Lectures shaped classical homeopathy for a century, through teaching in America, Britain and India", "He had no influence outside St Louis", "His ideas were rejected by all homeopaths", "He invented homeopathy"], w: "His tools and teaching spread widely through his pupils." },
  { id: "q13", kind: "Historical judgement", q: "Why does the Kentian school's dominance not show that it was right?", o: ["It prevailed through teaching and influence in a historical contest, not by a test against Hughes's approach", "Because Kent died in 1916", "Because Hughes was British", "Because repertories are unreliable"], w: "Which school wins in teaching is a historical outcome, not a proof." },
  { id: "q10", kind: "Then and now", q: "Today's computer repertories descend from Kent's. What does their usefulness show?", o: ["That an index is useful for searching a literature; not that the literature's claims are true", "That homeopathic remedies are effective", "That Kent's philosophy is correct", "That provings were controlled trials"], w: "A good index of a literature is only as good as what it indexes." },
  { id: "q11", kind: "Case analysis", q: "A popular wellness programme teaches its founder's complete framework as “the philosophy”. What is the most useful approach?", o: ["Separate its tools and observations from its philosophy, and ask what supports each", "Accept it all because the founder is the authority", "Reject it all because it contains a philosophy", "Accept whatever most graduates believe"], w: "The same distinctions that clarify Kent clarify any strong teacher's system." },
  { id: "q12", kind: "Sequence", type: "order", q: "Put these in chronological order, earliest first.", o: ["Hahnemann's <i>Organon</i>", "Hering's <i>Guiding Symptoms</i> begins", "Kent's <i>Repertory</i> begins", "Kent's <i>Lectures on Homoeopathic Philosophy</i>"], w: "1810, 1879, 1897, 1900." },
  { id: "q15", kind: "Vocabulary", q: "In Kent's usage, a “constitutional” remedy is chosen for:", o: ["The whole person, including temperament and general state", "A single local symptom", "The name of the disease", "The patient's body weight"], w: "The constitutional approach treats the whole person." },
];
const OBJ = { q1: [1], q2: [1], q14: [4], q3: [2], q4: [5], q16: [5], q5: [3], q6: [3], q7: [4], q8: [3, 4], q9: [1, 5], q13: [4, 5], q10: [5], q11: [5], q12: [1, 4], q15: [2] };

const WRITTEN = {
  q: "In 150 to 250 words, explain one teaching of Kent's that rests mainly on Hahnemann, one that rests mainly on Kent's own convictions, and how you can tell the difference.",
  levels: LEVELS,
  rubric: [
    ["Accuracy", ["Both teachings stated correctly, with their sources.", "Main points correct.", "Partly correct.", "Largely wrong or missing."]],
    ["Sources of doctrine", ["Shows precisely where each teaching comes from, citing texts or documented connections.", "Identifies the sources.", "Asserts sources without support.", "No attention to sources."]],
    ["Method", ["Explains how to tell a founder's text from a later teacher's synthesis (dates, wording, citations).", "Explains some of how.", "Mentions the difference without method.", "No method."]],
    ["Judgement", ["A balanced assessment of Kent's contribution.", "A balanced assessment.", "One-sided.", "None."]],
  ],
  standard: MASTERY,
};

const REFS = [null,
  { t: "Kent, J. T. <i>Repertory of the Homoeopathic Materia Medica</i>. Lancaster, Pa., 1897–99.", s: "Primary · public domain" },
  { t: "Kent, J. T. <i>Lectures on Homoeopathic Philosophy</i>. Lancaster, Pa., 1900.", s: "Primary · public domain" },
  { t: "Hughes, R. <i>A Manual of Pharmacodynamics</i> (1867); <i>The Principles and Practice of Homoeopathy</i> (1902).", s: "Primary · dates to verify" },
  { t: "Treuherz, F. “The origins of Kent's homeopathy.” <i>Journal of the American Institute of Homeopathy</i> 77 (1984); repr. <i>Arcana</i> (2001).", s: "Historical study · to read in full" },
  { t: "Biographical accounts of Kent (see Winston, <i>The Faces of Homoeopathy</i>, 1999).", s: "Reference" },
  { t: "Winston, J. “The Post Graduate School of Homeopathics.” <i>The American Homeopath</i> (1995).", s: "History · to read" },
  { t: "Nicholls, P. A. <i>Homoeopathy and the Medical Profession</i>. London: Croom Helm, 1988.", s: "Scholarly history" },
];

const VOCAB = {
  repertory: ["Repertory", "An index of symptoms, each listing the remedies associated with it."],
  constitutional: ["Constitutional prescribing", "Choosing a remedy for the whole person, including temperament and general state, not only the disease."],
  potency: ["Potency", "In homeopathy, the degree of dilution and succussion of a remedy; “high” potencies are the most dilute."],
  newchurch: ["New Church", "The church founded on the religious writings of Emanuel Swedenborg (1688–1772)."],
  eclectic: ["Eclectic medicine", "An American school of the nineteenth century using mainly botanical remedies."],
};

const TIMELINE = [
  { y: "1849", t: "Kent born", d: "At Woodhull, New York.", ev: "D", ref: 5, at: "p1" },
  { y: "1870s", t: "Eclectic practice", d: "In St Louis.", ev: "D", ref: 5, at: "p1" },
  { y: "c. 1878", t: "Conversion", d: "By tradition, after his wife's recovery under a homeopath.", ev: "T", ref: 5, at: "p1" },
  { y: "1890s", t: "Philadelphia", d: "The post-graduate school of homeopathics.", ev: "D", ref: 6, at: "p2" },
  { y: "1897", t: "The Repertory", d: "Kent's index begins to appear.", ev: "D", ref: 1, at: "p3", key: true },
  { y: "1900", t: "The Lectures", d: "<i>Lectures on Homoeopathic Philosophy</i>.", ev: "D", ref: 2, at: "p4" },
  { y: "1902", t: "Hughes", d: "Richard Hughes dies; his school wanes.", ev: "D", ref: 3, at: "p6" },
  { y: "1916", t: "Kent dies", d: "At Stevensville, Montana.", ev: "D", ref: 5, at: "p2" },
];

writeLesson("history-of-homeopathy-05.json", {
  meta: { courseLabel: "Course 301.1", lessonNo: "V", school: "School of Homeopathic Studies", title: "James Tyler Kent", subtitle: "The systematiser, his tools, and the sources of his philosophy", plateCaption: "This lesson's plate", mastheadAlt: "Woodcut portrait of Samuel Hahnemann, Světozor, 1835 (public domain)" },
  assets: { masthead: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", hahnemann: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", plate: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg" },
  sections: { letter, objectives, lecture, archives, laboratory: laboratoryPart(EXERCISES), seminar: seminarPart({
    intro: "A strong teacher leaves a body of work that students inherit whole. These cases train one skill: taking such a body of work apart, to see what each piece rests on.",
    c1: { title: "Three readers of Kent's account of disease", reminder: "Kent taught that disease begins in the will and the understanding before it reaches the body. He was a member of the New Church, founded on Swedenborg's writings.", notes: [
      "<b>The Repertory.</b> Kent's most lasting work is a meticulous tool, used by practitioners who reject his metaphysics. All three readers pass over it.",
      "<b>What stands apart from the theology.</b> His ranking of symptoms has roots in Hahnemann as well as Swedenborg.",
      "<b>What would test it.</b> Claims about the order of cure or the ranking of symptoms can be examined in patients; theological claims cannot.",
      "<b>The students.</b> Why a demanding, systematic teacher attracts followers in a contested field.",
    ] },
    c2: { title: "The founder's framework, in 2026", why: "Why it's here: modern wellness programmes are often built around one teacher's complete system, as classical homeopathy was built around Kent's.", scenario: "A well-known wellness programme teaches its founder's “complete philosophy”: a set of practical tools, a method of assessment, and the founder's beliefs about the spiritual causes of illness, presented together as one system.", writePrompt: "How would you take such a system apart? Two or three sentences." },
  }), notebook: notebookPart("V"), examination: examinationPart("V") },
  data: {
    SECTIONS, REFS, VOCAB, TIMELINE, ANNOT: {}, PLATE_NOTES: [], EXERCISES, READERS, EVID, CASE2, WRITTEN,
    PRINTED: { ...PRINTED_DEFAULT, lecture: ["Kent was born six years after Hahnemann died.", "Margaret Tyler taught Kentian homeopathy in London for decades."], archives: ["For each teaching, ask: observation, Hahnemann, or Kent?"] },
    QUIZ_ME: [
      { q: "Name Kent's two principal works and their dates.", a: "<i>Repertory</i> (1897–99) and <i>Lectures on Homoeopathic Philosophy</i> (1900)." },
      { q: "What did Kent rank highest among symptoms?", a: "Mental and emotional symptoms, and those of the whole person." },
      { q: "Which religious tradition did Kent belong to?", a: "The New Church, based on the writings of Emanuel Swedenborg." },
      { q: "Who led the rival British school favouring low potencies?", a: "Richard Hughes." },
    ],
    SCHOLAR_KB: [
      { k: ["repertory", "1897", "index", "grade", "rubric"], a: "Kent's <i>Repertory</i> (1897–99) indexes symptoms by region and kind, each with the remedies associated with it, graded by the strength of the association in his sources. It is a tool for searching a literature, and remains the base of modern repertories.", c: [1] },
      { k: ["lectures", "1900", "philosophy", "ranking", "mental", "single", "potency", "constitutional"], a: "The <i>Lectures</i> (1900) teach a ranking of symptoms with the mental and general first, the single remedy, high potencies, the constitutional approach and the law of cure.", c: [2] },
      { k: ["swedenborg", "new church", "influx", "will", "understanding", "spiritual", "religion"], a: "Kent was a member of the New Church, founded on Swedenborg's writings. Historians trace his account of disease beginning in the will and understanding to Swedenborg's theology. The membership is documented; the parallels are suggestive.", c: [4] },
      { k: ["hughes", "low", "rival", "school", "britain"], a: "Richard Hughes led a rival British school: low potencies, attention to physiological action, prescribing tied to diagnosis. The Kentian school largely prevailed in teaching in the twentieth century, a historical outcome rather than a test.", c: [3, 7] },
      { k: ["conversion", "lucy", "phelan", "eclectic", "career", "born"], a: "Born in 1849, Kent trained in eclectic medicine and practised in St Louis. By tradition he turned to homeopathy after his wife Lucy recovered under the homeopath Richard Phelan. He taught in St Louis, Philadelphia and Chicago, and died in 1916.", c: [5] },
    ],
    SCHOLAR_EXPLAIN: {
      letter: "The letter sets the question: what did Kent add, where did his ideas come from, and why did they last?",
      objectives: "Objectives III and V, the sources of doctrine and the difference between tool and philosophy, carry the most weight.",
      lecture: "The lecture follows Kent from eclectic medicine (I) through his teaching (II), the Repertory (III) and the Lectures (IV), to the sources of his ideas (V), the rival school (VI) and his legacy (VII).",
      archives: "Each document lets you separate observation, Hahnemann's text and Kent's own convictions.",
      laboratory: "The exercises attribute ideas to Hahnemann, Kent or Hughes; separate observation, tool and doctrine; and weigh evidence of influence.",
      seminar: "Case 1 reads Kent's account of disease through three sets of eyes. Case 2 applies the same method to a modern teacher's framework.",
      notebook: "Your notebook gathers your notes, bookmarks and responses. Review it before the examination.",
      examination: "I can explain the lesson's ideas, but not the examination's questions.",
    },
    SCHOLAR_DOCTRINE: "Sort Kent's teaching into three kinds. <b>Tools:</b> the Repertory and its methods. <b>Doctrines from Hahnemann:</b> similars, the single remedy, the importance of the whole picture. <b>Doctrines of Kent's own:</b> the spiritual origin of disease, very high potencies as standard, the law of cure as central.",
    SCHOLAR_COMPARE: "<b>Kent</b> taught high potencies, the constitution and a spiritual account of disease. <b>Hughes</b> taught low potencies and prescribing tied to diagnosis, aiming at scientific medicine. Compare Lecture parts IV and VI.",
    SCHOLAR_FALLBACK: "I don't have a prepared answer to that in this demonstration. Try asking about the Repertory, the Lectures, Swedenborg, Richard Hughes, or Kent's career.",
    SEMINAR_INSIGHT: "Nobody mentioned the Repertory. Kent's most lasting work is a tool of meticulous organisation, used today even by practitioners who reject his metaphysics.",
    REQUIRE: { keyDoc: { id: "swedenborg", label: "Open “Swedenborg and Kent”" }, minDocs: 3, plateNotes: 0, reflectionMin: 25 },
    MINW: 120, PASS: 7, NQ: 9,
  },
  exam: { pool: POOL, slots: SLOTS, objectives: OBJ },
});
