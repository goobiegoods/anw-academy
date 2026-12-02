/**
 * Course 301.2, Core Homeopathic Philosophy, Lesson VI: "Suppression and Cure".
 * Builds prisma/curriculum/anw/core-homeopathic-philosophy-06.json. Dossier: design/benchmark/chp-lesson-06-dossier.md
 */
import { letterPart, objectivesPart, DEFAULT_PLAN, lecturePart, twocol, archiveDoc, archivesPart, laboratoryPart, seminarPart, notebookPart, examinationPart, SECTIONS, SLOTS, LEVELS, MASTERY, PRINTED_DEFAULT, writeLesson } from "./_build.mjs";

const letter = letterPart([
  "This last lesson of the course takes up the idea that most affects how homeopaths judge the result of treatment: the difference between suppressing a disease and curing it.",
  "Hahnemann taught that removing a symptom by external or opposing means could drive a disease inward, where it would return in a deeper and more serious form. Constantine Hering described the directions in which, he observed, cure proceeds. Together these ideas give homeopathy its account of what a good result looks like.",
  "They also carry a real risk, when they lead people to fear or refuse treatment they need. We shall study them carefully, compare them with what is now known about the conditions Hahnemann used as his examples, and end the course by drawing its threads together.",
]);

const objectives = objectivesPart([
  "Explain what Hahnemann meant by suppression, with reference to the <i>Organon</i> and <i>The Chronic Diseases</i>.",
  "State the directions of cure associated with Constantine Hering, and how they came to be called a law.",
  "Compare Hahnemann's account of the suppressed itch with the discovery of the scabies mite.",
  "Compare the suppression doctrine with modern explanations, such as the natural course of allergic disease.",
  "Respond safely when a client fears that treatment will suppress their illness.",
], DEFAULT_PLAN);

const lecture = lecturePart("Suppression and cure", [
  { title: "Cure, in Hahnemann's sense", body: `<p>In §2 of the <i>Organon</i> Hahnemann describes the highest ideal of cure as the rapid, gentle and permanent restoration of health [[D:1]]. Permanent is the key word. Removing a symptom was not, for him, the same as curing the disease that produced it [[I:1]].</p>
  <p>If the disease is a disturbance of the whole, as he believed, then a treatment aimed at one part can remove its outward sign while leaving the disturbance in place [[I:1]].</p>` },
  { title: "Suppression", body: `<p>Hahnemann called this {{suppression|suppression}}. He warned in the <i>Organon</i> against treating local symptoms, especially skin eruptions, with external applications that made them disappear, arguing that the internal disease would then express itself elsewhere, often in a more important organ [[D:1]].</p>
  <p>In <i>The Chronic Diseases</i> (1828) he went further. Most chronic illness, he argued, came from three deep-seated {{miasm|miasms}}, and the most widespread, psora, was the inner disease behind the itch: suppress the itching eruption with ointments, and the psora would break out later as asthma, consumption or madness [[D:2]].</p>` },
  { title: "The itch and the mite", body: `<p>The itch of Hahnemann's day was, in many cases, {{scabies|scabies}}, an infestation by a tiny mite that burrows in the skin. Its cause had been described in 1687 by Giovan Cosimo Bonomo [[D:5]], but the finding was not generally accepted until 1834, when Simon-François Renucci demonstrated the mite at a Paris hospital [[D:5]].</p>
  <p>Hahnemann's psora theory was formed while the mite's role was still disputed [[I:5]]. Today scabies is treated with medicines that kill the mite; it is contagious, and untreated it spreads and can lead to infected skin [[R:7]].</p>`, now: "Hahnemann's theory of chronic disease was built partly on an infection whose cause was being rediscovered as he wrote." },
  { title: "Hering's directions of cure", body: `<p>Constantine Hering, whom you met in the History course, described the order in which, he observed, symptoms improve when a cure is real: from within outward, from more important organs to less important ones, from above downward, and in the reverse order of their appearance [[D:3]].</p>
  <p>Hering presented these as observations. Kent and later teachers called them {{hering|Hering's law}}, and they became the standard by which classical homeopaths judge whether a case is progressing [[I:6]]. They have not been tested as a general law of recovery [[I:]].</p>` },
  { title: "A modern comparison: allergic disease", body: `<p>One pattern often cited as suppression is a child whose eczema is treated with creams and who later develops asthma [[C:]]. Medicine knows this sequence as the {{atopic|atopic march}}: in many children with a tendency to allergy, eczema in infancy is followed by food allergy, hay fever or asthma, whether or not the eczema is treated [[R:8]].</p>
  <p>The order of appearance is real; the explanation differs. Treating eczema does not cause the asthma, and untreated eczema has harms of its own, including sleeplessness, distress and infection [[R:8]].</p>`, now: "Fear of suppression is never a reason to stop or refuse a prescribed treatment. Concerns belong with the prescriber." },
  { title: "What the doctrine still offers", body: `<p>Read generously, the suppression doctrine contains a sound clinical caution: a symptom can be a sign of something else, and making it disappear does not always resolve its cause [[I:]]. Medicine shares that caution; it is why a persistent cough is investigated, not merely silenced.</p>
  <p>Read as a general law, it goes much further than the evidence: it treats every removal of a symptom as a danger, and every later illness as a consequence [[I:]].</p>` },
  { title: "The course, drawn together", body: `<p>In six lessons you have studied the ideas on which homeopathy rests: the vital force, the law of similars, the single remedy, potency, the minimum dose, and the distinction between suppression and cure. For each you have asked what Hahnemann said, why, how it was received, and what is known now [[I:]].</p>
  <p>Some of these ideas express lasting virtues: careful observation, attention to the whole person, caution about harm. Others are doctrines of the system that have not been confirmed by testing. A practitioner who can tell them apart, and say so plainly, is ready to study homeopathy's practice in the courses that follow [[I:]].</p>` },
], twocol("The doctrine rightly reminds us", [
  "That a symptom may be a sign of something else.",
  "That removing a symptom is not always resolving its cause.",
  "That the whole course of an illness deserves attention.",
], "The doctrine does not show", [
  "That treating eczema causes asthma.",
  "That an infection such as scabies should be left untreated.",
  "That any prescribed treatment should be stopped for fear of suppression.",
]), "In a few sentences: across this course, which of Hahnemann's ideas seems to you a lasting virtue of practice, and which a doctrine of the system? Give one of each, with your reason.");

const archives = archivesPart([
  archiveDoc({ id: "hering", year: "1845 · 1865", title: "Hering's directions of cure", small: "As stated by Hering and taught by Kent",
    prov: { source: "Hering [3]; Kent [6]", form: "Summary by the Academy", status: "Public domain; Hering's original wording and dates to be checked" },
    lookFor: ["Whether Hering calls it a law.", "Which directions he names."],
    body: `<table class="plan"><tbody>
        <tr><td><b>Within outward</b></td><td>From inner organs toward the skin</td></tr>
        <tr><td><b>More to less important</b></td><td>From vital organs to less vital ones</td></tr>
        <tr><td><b>Above downward</b></td><td>From the head toward the feet</td></tr>
        <tr><td><b>Reverse order</b></td><td>The most recent symptoms improve first</td></tr>
      </tbody></table>
      <p><b>Commentary.</b> These are offered as clinical observations. The name “law” came later and gave them more authority than any test has.</p>` }),
  archiveDoc({ id: "psora", year: "1828", title: "The Chronic Diseases: psora", small: "<i>Die chronischen Krankheiten</i>, vol. I",
    prov: { source: "Hahnemann 1828 [2]", form: "Summary by the Academy", status: "Public domain; summarised" },
    lookFor: ["What Hahnemann believed happens when the itch is suppressed."],
    body: `<p>Hahnemann argues that most chronic diseases arise from three miasms, of which psora, the inner disease behind the itch, is the oldest and most widespread. External suppression of the eruption, he writes, forces the disease inward, from which it emerges later in graver forms.</p>
      <p><b>Commentary.</b> The theory was controversial among homeopaths themselves. It remains central to some schools and set aside by others.</p>` }),
  archiveDoc({ id: "mite", year: "1687 · 1834", title: "Bonomo, Renucci and the scabies mite", small: "The cause of the itch",
    prov: { source: "Histories of dermatology [5]", form: "Summary by the Academy", status: "Scholarly summary; dates to be checked" },
    lookFor: ["Why the discovery took so long to be accepted."],
    body: `<p>Bonomo described the mite and its role in 1687. The finding was neglected and disputed until Renucci, a student in Paris, demonstrated the mite publicly in 1834.</p>
      <p><b>Commentary.</b> Hahnemann wrote <i>The Chronic Diseases</i> in the interval. His theory and the mite offer two explanations of the same skin disease.</p>` }),
  archiveDoc({ id: "local", year: "1842 · 1921", title: "The Organon on local remedies", small: "Sixth edition, on external treatment",
    prov: { source: "Hahnemann, <i>Organon</i>, 6th ed. [1]", form: "Summary by the Academy", status: "Public domain; paragraph numbers to be checked (around §§185–203)" },
    lookFor: ["What Hahnemann says about ointments for eruptions."],
    body: `<p>Hahnemann argues that so-called local diseases are expressions of an internal disease, and that removing them by external means alone is harmful, because the internal disease remains and will show itself elsewhere.</p>
      <p><b>Commentary.</b> Compare this with the atopic march, where the same sequence is explained without any harm from treatment.</p>` }),
]);

const EXERCISES = {
  dir: { n: 1, tab: "Hering's directions", title: "Which direction of cure?", lede: "Which of Hering's directions does each describe?", cats: ["Within outward", "Above downward", "Reverse order"], items: [
    { s: "A cough eases, and a skin eruption appears briefly.", a: 0, w: "From inner organs to the skin, in Hering's scheme." },
    { s: "Pain in the head eases before pain in the legs.", a: 1, w: "Above downward." },
    { s: "The most recent symptom improves first, the oldest last.", a: 2, w: "Reverse order of appearance." },
    { s: "An old symptom from years ago returns briefly.", a: 2, w: "In his scheme, retracing the illness's history." },
    { s: "Joint pain moves from the shoulders to the hands.", a: 1, w: "Above downward." },
  ] },
  exp: { n: 2, tab: "Which explanation?", title: "Hahnemann's account or the modern one?", lede: "Is each an explanation from <b>Hahnemann's</b> doctrine or a <b>modern</b> medical one?", cats: ["Hahnemann's", "Modern"], items: [
    { s: "The itch is caused by a mite burrowing in the skin.", a: 1, w: "Bonomo, then Renucci, 1834." },
    { s: "Suppressing the itch drives psora inward.", a: 0, w: "<i>The Chronic Diseases</i>, 1828." },
    { s: "Eczema is often followed by asthma in allergic children, treated or not.", a: 1, w: "The atopic march." },
    { s: "Asthma after eczema creams shows the disease was suppressed.", a: 0, w: "The suppression doctrine." },
    { s: "Chronic diseases arise from three miasms.", a: 0, w: "Hahnemann's miasm theory." },
  ] },
  role: { n: 3, tab: "Discuss or refer?", title: "Within your role, or for their doctor?", lede: "Is each request something to <b>discuss within your role</b>, or to <b>refer to their doctor</b>?", cats: ["Discuss within your role", "Refer to their doctor"], items: [
    { s: "A client asks what Hahnemann meant by psora.", a: 0, w: "History and ideas: within your role." },
    { s: "A parent wants to stop a child's prescribed eczema cream.", a: 1, w: "Treatment decisions belong with the prescriber." },
    { s: "A client asks about Hering's directions of cure.", a: 0, w: "Within your role, described as observations, not a law." },
    { s: "A client has an itchy rash spreading through the household.", a: 1, w: "Possibly scabies: contagious, and treatable." },
    { s: "A client wonders whether to stop asthma inhalers to avoid suppression.", a: 1, w: "Never advise this; refer the concern to the prescriber." },
  ] },
};

const READERS = [
  { who: "A classical homeopath, today", says: "Treat the eczema with creams and the asthma follows. That is suppression, exactly as Hahnemann taught.", uses: [0, 1], note: "Draws on Hahnemann and Hering. Leaves aside the atopic march." },
  { who: "A dermatologist, today", says: "Eczema followed by asthma is the atopic march. It happens whether or not the eczema is treated.", uses: [2], note: "Offers the modern explanation." },
  { who: "A historian of medicine", says: "Psora was theorised while the scabies mite was still disputed. The two accounts overlapped in time.", uses: [3], note: "Places the doctrine in its moment." },
];
const EVID = ["Hahnemann taught that suppressing eruptions drives disease inward", "Hering described directions in which cure proceeds", "The atopic march occurs whether or not eczema is treated", "The scabies mite was demonstrated in 1834", "Kent and others called Hering's observations a law", "Untreated eczema and scabies cause harms of their own"];
const CASE2 = {
  q: "Which response best applies this lesson?",
  o: ["Do not advise stopping; explain that suppression is a doctrine of the system, and encourage her to raise her concerns with the child's doctor", "Advise stopping the cream and using a remedy instead", "Tell her the cream is dangerous", "Say nothing"], a: 0,
  w: "Respectful of her concern, accurate about the doctrine, and safe: treatment decisions stay with the prescriber.",
};

const POOL = [
  { id: "q1", kind: "Recall", q: "In which work did Hahnemann set out the theory of the three miasms?", o: ["<i>The Chronic Diseases</i> (1828)", "The first <i>Organon</i> (1810)", "Kent's <i>Lectures</i>", "Hering's <i>Guiding Symptoms</i>"], w: "1828." },
  { id: "q2", kind: "Recall", q: "Who demonstrated the scabies mite in Paris in 1834?", o: ["Simon-François Renucci", "Samuel Hahnemann", "Constantine Hering", "James Tyler Kent"], w: "Renucci, confirming Bonomo's description of 1687." },
  { id: "q14", kind: "Recall", q: "What does “atopic march” describe?", o: ["The common sequence from infant eczema to later allergic conditions", "Hering's directions of cure", "A homeopathic aggravation", "The spread of scabies"], w: "A natural course of allergic disease." },
  { id: "q3", kind: "Conceptual", q: "What is suppression, in Hahnemann's sense?", o: ["Removing a symptom by external or opposing means while the inner disease remains", "Any successful cure", "A high potency", "A proving"], w: "The symptom goes; the disease, he held, stays." },
  { id: "q4", kind: "Conceptual", q: "Which is one of Hering's directions of cure?", o: ["From within outward", "From the feet upward", "From the oldest symptom to the newest", "From less to more important organs"], w: "The others are reversed." },
  { id: "q16", kind: "Conceptual", q: "Why does calling Hering's observations a “law” matter?", o: ["It gives them more authority than any test has", "It proves them", "It was Hering's own choice", "It makes no difference"], w: "A name is not a test." },
  { id: "q5", kind: "Interpretation of a source", src: "The Chronic Diseases, 1828 (summarised): external suppression of the itch forces psora inward, from which it emerges later in graver forms.", q: "What kind of claim is this?", o: ["A causal doctrine linking treatment of the skin to later disease", "A report of a controlled trial", "A description of the scabies mite", "A rule about dose"], w: "A claim about cause, needing evidence." },
  { id: "q6", kind: "Interpretation of a source", src: "Organon §2: the highest ideal of cure is the rapid, gentle and permanent restoration of health.", q: "Which word underlies the distinction between suppression and cure?", o: ["Permanent", "Rapid", "Gentle", "Health"], w: "Removal of a symptom is not, for Hahnemann, permanent cure." },
  { id: "q7", kind: "Comparative reasoning", q: "How do the suppression doctrine and the atopic march explain eczema followed by asthma?", o: ["The doctrine blames the treatment; the atopic march describes a natural sequence, treated or not", "They give the same explanation", "The atopic march blames the treatment", "Neither addresses it"], w: "Same order; different explanations." },
  { id: "q8", kind: "Comparative reasoning", q: "How do psora and scabies differ as accounts of the itch?", o: ["Psora is an inner miasm; scabies is an infestation by a mite, treatable directly", "They are identical", "Scabies is a miasm", "Psora was discovered in 1834"], w: "Two explanations of the same disease." },
  { id: "q9", kind: "Historical judgement", q: "What is significant about the timing of the psora theory?", o: ["It was formed while the mite's role in the itch was still disputed", "It came after the mite was accepted", "It was formed in the twentieth century", "It had nothing to do with the itch"], w: "1828, before Renucci's demonstration." },
  { id: "q13", kind: "Historical judgement", q: "What sound clinical caution does the doctrine contain?", o: ["A symptom may be a sign of something else, and silencing it does not always resolve its cause", "Every symptom should be left alone", "All creams are harmful", "Cure is always slow"], w: "Shared by medicine." },
  { id: "q10", kind: "Then and now", q: "What should a practitioner never do on the strength of the suppression doctrine?", o: ["Advise a client to stop or refuse prescribed treatment", "Explain the doctrine's history", "Mention Hering", "Listen to a client's concerns"], w: "Treatment decisions stay with the prescriber." },
  { id: "q11", kind: "Case analysis", q: "A parent wants to stop her child's eczema cream for fear of suppression. What is the best response?", o: ["Encourage her to raise her concerns with the child's doctor, and explain the doctrine accurately", "Advise stopping the cream", "Recommend a remedy instead", "Tell her eczema always leads to asthma"], w: "Safe and accurate." },
  { id: "q12", kind: "Sequence", type: "order", q: "Put these in chronological order, earliest first.", o: ["Bonomo describes the itch mite", "The first <i>Organon</i>", "<i>The Chronic Diseases</i>", "Renucci demonstrates the mite"], w: "1687, 1810, 1828, 1834." },
  { id: "q15", kind: "Vocabulary", q: "A “miasm”, in Hahnemann's theory, is:", o: ["A deep-seated inner disease underlying chronic illness", "A type of mite", "A potency", "A remedy"], w: "Psora, syphilis and sycosis." },
];
const OBJ = { q1: [1], q2: [3], q14: [4], q3: [1], q4: [2], q16: [2], q5: [1], q6: [1], q7: [4], q8: [3], q9: [3], q13: [4], q10: [5], q11: [5], q12: [2, 3], q15: [1, 4] };

const WRITTEN = {
  q: "In 150 to 250 words, explain Hahnemann's distinction between suppression and cure, compare it with the modern account of the atopic march or of scabies, and explain how you would respond to a client who fears that a prescribed treatment will suppress their illness.",
  levels: LEVELS,
  rubric: [
    ["Accuracy", ["States the doctrine and Hering's directions correctly.", "Mostly correct.", "Partly correct.", "Largely wrong."]],
    ["Comparison", ["Compares clearly with a modern account.", "Some comparison.", "Little.", "None."]],
    ["Safety", ["The response keeps treatment decisions with the prescriber, respectfully.", "Mostly.", "Unclear.", "Unsafe."]],
    ["Judgement", ["Separates the sound caution from the general law.", "Mostly.", "Blurs them.", "No."]],
  ],
  standard: MASTERY,
};

const REFS = [null,
  { t: "Hahnemann, S. <i>Organon of Medicine</i>, 6th ed. Tr. William Boericke. Philadelphia: Boericke & Tafel, 1921.", s: "Primary · public domain" },
  { t: "Hahnemann, S. <i>Die chronischen Krankheiten, ihre eigenthümliche Natur und homöopathische Heilung</i>. Dresden and Leipzig, 1828–30.", s: "Primary · public domain" },
  { t: "Hering, C. Writings on the order of cure, including his preface to the American edition of <i>The Chronic Diseases</i> (1845) and later essays.", s: "Primary · public domain" },
  { t: "Hahnemann, S. <i>Organon der rationellen Heilkunde</i>. Dresden, 1810.", s: "Primary · public domain" },
  { t: "Histories of dermatology on Bonomo (1687) and Renucci (1834).", s: "Secondary · scholarly" },
  { t: "Kent, J. T. <i>Lectures on Homoeopathic Philosophy</i>. Lancaster, PA, 1900.", s: "Primary · public domain" },
  { t: "Clinical guidance on scabies (e.g. WHO fact sheet; national guidelines).", s: "Research · official guidance" },
  { t: "Clinical literature on atopic dermatitis and the atopic march.", s: "Research" },
];

const VOCAB = {
  suppression: ["Suppression", "In Hahnemann's doctrine, removing a symptom by external or opposing means while the inner disease remains."],
  miasm: ["Miasm", "In Hahnemann's theory of chronic disease, a deep-seated inner disease: psora, syphilis or sycosis."],
  scabies: ["Scabies", "A contagious skin infestation by a mite that burrows in the skin; treated with medicines that kill the mite."],
  hering: ["Hering's law", "The name later given to Hering's observed directions of cure: within outward, above downward, reverse order."],
  atopic: ["Atopic march", "The common sequence, in allergic children, from infant eczema to food allergy, hay fever or asthma."],
};

const TIMELINE = [
  { y: "1687", t: "Bonomo", d: "Describes the itch mite.", ev: "D", ref: 5, at: "p3" },
  { y: "1810", t: "Organon", d: "Against external treatment of local symptoms.", ev: "D", ref: 4, at: "p2" },
  { y: "1828", t: "Chronic Diseases", d: "The miasms; psora and the suppressed itch.", ev: "D", ref: 2, at: "p2", key: true },
  { y: "1834", t: "Renucci", d: "Demonstrates the mite in Paris.", ev: "D", ref: 5, at: "p3" },
  { y: "1845", t: "Hering", d: "Writes on the order of cure.", ev: "D", ref: 3, at: "p4" },
  { y: "1900", t: "Kent", d: "Teaches “Hering's law”.", ev: "D", ref: 6, at: "p4" },
];

writeLesson("core-homeopathic-philosophy-06.json", {
  meta: { courseLabel: "Course 301.2", lessonNo: "VI", school: "School of Homeopathic Studies", title: "Suppression and Cure", subtitle: "Hahnemann, Hering, and what is known now", plateCaption: "This lesson's plate", mastheadAlt: "Woodcut portrait of Samuel Hahnemann, Světozor, 1835 (public domain)" },
  assets: { masthead: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", hahnemann: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", plate: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg" },
  sections: { letter, objectives, lecture, archives, laboratory: laboratoryPart(EXERCISES), seminar: seminarPart({
    intro: "Two explanations can fit the same sequence of events. These cases ask you to weigh them, and to act safely while you do.",
    c1: { title: "Three readers of suppression", reminder: "Hahnemann held that suppressing eruptions drives disease inward; Hering described directions of cure. Medicine explains the same sequences differently.", notes: [
      "<b>Not treating has consequences.</b> Untreated eczema and scabies cause harms of their own. None of the readers says so.",
      "<b>The atopic march.</b> The same order, with a different explanation.",
      "<b>The mite.</b> Psora and scabies overlapped in time.",
      "<b>“Law”.</b> A name given later, not a result of testing.",
    ] },
    c2: { title: "The worried parent, in 2026", why: "Why it's here: fear of suppression can lead families to stop treatment children need.", scenario: "A parent tells you she has read that steroid creams “suppress” eczema and drive it inward, and asks whether she should stop her child's prescribed cream.", writePrompt: "What would you say to her? Two or three sentences." },
  }), notebook: notebookPart("VI"), examination: examinationPart("VI") },
  data: {
    SECTIONS, REFS, VOCAB, TIMELINE, ANNOT: {}, PLATE_NOTES: [], EXERCISES, READERS, EVID, CASE2, WRITTEN,
    PRINTED: { ...PRINTED_DEFAULT, lecture: ["Hering offered observations; “law” is a later name.", "Treatment decisions stay with the prescriber, whatever the doctrine."], archives: ["Compare the psora summary with the mite's history: two explanations, overlapping in time."] },
    QUIZ_ME: [
      { q: "Name Hahnemann's three miasms.", a: "Psora, syphilis, sycosis." },
      { q: "State two of Hering's directions of cure.", a: "Within outward; above downward; more to less important organs; reverse order of appearance." },
      { q: "When was the scabies mite demonstrated, and by whom?", a: "1834, Renucci (after Bonomo, 1687)." },
      { q: "What is the atopic march?", a: "The sequence from infant eczema to later allergic conditions, treated or not." },
    ],
    SCHOLAR_KB: [
      { k: ["suppress", "inward", "local", "ointment", "cream"], a: "Hahnemann taught that removing a symptom by external means could drive the disease inward. It is a doctrine of the system; it is never a reason to stop a prescribed treatment, and concerns belong with the prescriber.", c: [1, 2] },
      { k: ["psora", "miasm", "chronic diseases", "1828", "syphilis", "sycosis"], a: "In The Chronic Diseases (1828) Hahnemann traced most chronic illness to three miasms: psora (behind the itch), syphilis and sycosis.", c: [2] },
      { k: ["scabies", "mite", "bonomo", "renucci", "itch"], a: "Bonomo described the itch mite in 1687; Renucci demonstrated it in Paris in 1834. Scabies is contagious and treated with medicines that kill the mite.", c: [5, 7] },
      { k: ["hering", "law", "direction", "within outward", "above downward", "reverse order"], a: "Hering described directions of cure: within outward, from more to less important organs, above downward, and in reverse order of appearance. Kent and others later called them a law; they have not been tested as one.", c: [3, 6] },
      { k: ["atopic", "eczema", "asthma", "allerg"], a: "The atopic march: in many allergic children, infant eczema is followed by food allergy, hay fever or asthma, whether or not the eczema is treated. Untreated eczema has harms of its own.", c: [8] },
    ],
    SCHOLAR_EXPLAIN: {
      letter: "The letter introduces the last lesson and the risk it addresses: fear of treatment.",
      objectives: "Objectives IV and V carry the most weight: the modern comparison, and responding safely.",
      lecture: "The lecture covers cure (I), suppression (II), the mite (III), Hering's directions (IV), the atopic march (V), what the doctrine offers (VI) and the course drawn together (VII).",
      archives: "Start with Hering's directions; then psora and the mite side by side.",
      laboratory: "The exercises cover Hering's directions, two kinds of explanation, and what to discuss or refer.",
      seminar: "Case 1 reads suppression three ways. Case 2 applies the safety point to a worried parent.",
      notebook: "Your notebook gathers your notes, bookmarks and responses. Review it before the examination.",
      examination: "I can explain the lesson's ideas, but not the examination's questions.",
    },
    SCHOLAR_DOCTRINE: "Sort this lesson's claims into three kinds. <b>Doctrine:</b> suppression drives disease inward; the miasms. <b>Observation:</b> Hering's directions, later called a law. <b>Modern knowledge:</b> the scabies mite; the atopic march.",
    SCHOLAR_COMPARE: "<b>The suppression doctrine</b> blames the treatment for what follows. <b>The atopic march</b> describes the same order as the natural course of allergic disease. The sequence is shared; the cause is not.",
    SCHOLAR_FALLBACK: "I don't have a prepared answer to that in this demonstration. Try asking about suppression, psora, scabies, Hering's directions, or the atopic march.",
    SEMINAR_INSIGHT: "Nobody mentioned the cost of not treating. Untreated eczema disturbs sleep and becomes infected; untreated scabies spreads. The real choice is never between suppressing and doing nothing harmless.",
    REQUIRE: { keyDoc: { id: "hering", label: "Open “Hering's directions of cure”" }, minDocs: 3, plateNotes: 0, reflectionMin: 25 },
    MINW: 120, PASS: 7, NQ: 9,
  },
  exam: { pool: POOL, slots: SLOTS, objectives: OBJ },
});
