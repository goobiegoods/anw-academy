/**
 * Lesson IV, History of Homeopathy: "Constantine Hering".
 * Builds prisma/curriculum/anw/history-of-homeopathy-04.json. Dossier: design/benchmark/lesson-04-dossier.md
 */
import { letterPart, objectivesPart, DEFAULT_PLAN, lecturePart, twocol, archiveDoc, archivesPart, laboratoryPart, seminarPart, notebookPart, examinationPart, SECTIONS, SLOTS, LEVELS, MASTERY, PRINTED_DEFAULT, writeLesson } from "./_build.mjs";

const letter = letterPart([
  "Every movement has a second founder: the person who carries it into a new country and makes it last. For homeopathy in America that person was Constantine Hering. He arrived in Philadelphia in 1833 with a reputation already made, and in the next half-century he founded a school, helped to found a national society and a college, and compiled one of the largest works of homeopathic materia medica ever written.",
  "Hering's life also comes to us wrapped in stories: a young sceptic hired to refute homeopathy and converted when it healed his own wound; a naturalist in the jungle of Suriname, experimenting on himself with the venom of a deadly snake; a “law” of healing that still bears his name. Some of these are well documented. Some are tradition. One of them was largely shaped after his death.",
  "This lesson asks you to sort them, and to notice how a name attached to an idea can give it an authority the evidence alone may not.",
]);

const objectives = objectivesPart([
  "Outline Hering's career, from Leipzig and Suriname to Philadelphia, Allentown and the college of 1848.",
  "Distinguish the documented events of Hering's life from the traditions told about him.",
  "Explain how Hering came to introduce Lachesis, and what his snake-venom experiments were.",
  "State the principle known as “Hering's Law”, and explain what is known of how it came to bear his name.",
  "Assess how naming an idea after an authority affects how it is received.",
], DEFAULT_PLAN);

const lecture = lecturePart("A second founder, and the stories around him", [
  { title: "A student in Leipzig", body: `<p>Constantine Hering was born in 1800 at Oschatz in Saxony and studied medicine at Leipzig; he took his doctorate at Würzburg in 1826 [[D:1]]. Homeopathy was then a live controversy in Leipzig, where Hahnemann had taught and where his pupils were active [[I:1]].</p>
  <p>A well-known story holds that, as a student, Hering was engaged to write a book against homeopathy, studied it in order to refute it, and was won over when a homeopathic remedy healed an infected wound on his hand that his teachers could not cure [[T:1]]. No record from the time has yet been traced to confirm it [[C:]]. We come back to this story in the Seminar.</p>` },
  { title: "Suriname, and the snake", body: `<p>From 1827 to 1833 Hering lived at Paramaribo in Suriname, as a naturalist on a scientific commission for the King of Saxony, and practised homeopathy there [[D:2]].</p>
  <p>In 1828 he began experiments with the venom of the bushmaster, the large South American pit viper <i>Lachesis muta</i>, diluting it in the homeopathic way and recording its effects; he published on the venom in 1831 [[D:2]]. Homeopathic tradition adds that he took effects of the venom himself while preparing it, and the remedy he called Lachesis became one of the best known in homeopathic practice [[T:2]].</p>
  <p class="ed">Snake venom is extremely dangerous. These experiments are studied as history only.</p>` },
  { title: "To Philadelphia", body: `<p>In 1833 Hering settled in Philadelphia, which became the centre of American homeopathy [[D:1]]. In 1835 he and German colleagues founded at Allentown, Pennsylvania, the North American Academy of the Homoeopathic Healing Art, the first homeopathic school in the world; it taught in German and closed within a few years [[D:1]].</p>
  <p>In 1844 he was among the founders of the American Institute of Homoeopathy, and in 1848 among the founders of the Homoeopathic Medical College of Pennsylvania, later Hahnemann Medical College [[D:1]]. He taught there for many years [[D:1]].</p>` },
  { title: "The work of a lifetime", body: `<p>Hering's great project was a materia medica built from provings and clinical observation. His <i>Guiding Symptoms of our Materia Medica</i>, in ten volumes, began to appear in 1879; he died in Philadelphia in 1880, and colleagues completed it [[D:1]]. He introduced a number of remedies, Lachesis, Psorinum and Glonoinum among them [[D:2]].</p>
  <p>What made Hering important, in other words, was not a single story but an institution-builder's career: schools, societies, journals, and a lifelong collection of observations [[I:]].</p>`, now: "Institutions outlast stories. When you judge a figure's importance, look first at what they built and what still stands." },
  { title: "“Hering's Law”", body: `<p>In homeopathic teaching, “Hering's Law” (also called the law of cure, or the direction of cure) holds that healing proceeds from within outward, from the more important organs to the less important, from above downward, and in the reverse order in which the symptoms appeared [[T:]].</p>
  <p>The history of the “law” is less simple than its name. Hering wrote about the order in which symptoms disappear during cure, and these observations are cited as its source [[D:1]]. But the four-part formula, and the title “law”, are generally traced to later writers, and James Tyler Kent, the subject of Lesson V, did most to make it a central doctrine [[C:]].</p>
  <p>Notice two separate questions. One is historical: what did Hering himself observe and write? The other is about evidence: does healing actually follow this order, in a way that can be tested? A name cannot answer either [[I:]].</p>`, now: "A rule called a law, and named after an authority, sounds settled. Ask who named it, when, and what would show it to be true." },
  { title: "Founder stories", body: `<p>Movements tell stories about their founders, and the stories often follow a pattern: a sceptic sets out to disprove, and is converted by personal experience. The pattern appears in religion, science and medicine alike [[I:]].</p>
  <p>Recognising the pattern does not prove a story false. Hering may well have been healed as the story says. It means the story's shape is not evidence for its truth, and it asks us to look for a record from the time [[I:]].</p>` },
  { title: "What his life shows", body: `<p>Hering's documented achievements are substantial: the first homeopathic school, a founding role in the American Institute and the college of 1848, and a vast materia medica. His snake-venom experiments are documented in his own publications. The conversion story is tradition, and “Hering's Law” in its familiar form owes more to his successors than to him [[I:]].</p>` },
], twocol("Documented", [
  "Born 1800 at Oschatz; doctorate at Würzburg, 1826; Suriname 1827–33.",
  "Snake-venom experiments from 1828, published 1831; the remedy Lachesis.",
  "The Allentown academy (1835), the American Institute (1844), the college (1848), <i>Guiding Symptoms</i> (from 1879).",
], "Tradition or later construction", [
  "The conversion through a healed dissection wound.",
  "The four-part “Hering's Law”, its name and its status as a law.",
  "Any claim that the direction of cure has been shown by testing.",
]), "In a few sentences: which part of Hering's story do you find best supported, and which would you most want to check against a record from the time?");

const archives = archivesPart([
  archiveDoc({ id: "venom", year: "1828 · 1831", title: "The snake-venom experiments", small: "Hering in Suriname; his article on the venom",
    prov: { source: "Hering's 1831 article in the <i>Archiv für die homöopathische Heilkunst</i>, as cited in later histories [2]", form: "Summary by the Academy", status: "Dates confirmed in secondary sources; the 1831 article is to verify" },
    lookFor: ["What is dated, and by whom.", "Which details come from later tradition."],
    body: `<p>Hering was in Paramaribo from 1827 to 1833 on a commission for the King of Saxony. From 1828 he experimented with the venom of the bushmaster (<i>Lachesis muta</i>), diluting it by the homeopathic method and recording its effects, and in 1831 he published on it. Later homeopathic accounts add that he took effects of the venom himself while preparing it.</p>
      <p><b>Commentary.</b> The experiments and the publication are documented; the vivid details of how he was affected come mostly from later retellings. This is a common pattern in the history of remedies: a documented core, and a tradition that grows around it.</p>` }),
  archiveDoc({ id: "conversion", year: "c. 1820s", title: "The conversion story", small: "As told in homeopathic biographies",
    prov: { source: "Later biographies of Hering [1]", form: "The story as commonly told, summarised", status: "Tradition; no record from the time traced" },
    lookFor: ["Who tells the story, and when.", "What a record from the time would look like."],
    body: `<p>As a student in Leipzig, the story goes, Hering was asked by a publisher to write a refutation of homeopathy. While studying it he cut his hand at a dissection, and the wound became infected; a homeopathic physician treated it successfully when his teachers had failed, and Hering became a convert.</p>
      <p><b>Commentary.</b> The story is plausible, and it may be true. It is also a familiar kind of story. A letter, a diary or a contemporary account of the wound would turn it from tradition into record.</p>` }),
  archiveDoc({ id: "allentown", year: "1835 · 1848", title: "Two foundations", small: "The Allentown academy and the Homoeopathic Medical College of Pennsylvania",
    prov: { source: "Histories of American homeopathy [1], [3]", form: "Summary by the Academy", status: "Scholarly / reference; founding documents to verify" },
    lookFor: ["What each institution was for.", "What lasted, and what did not."],
    body: `<p>The North American Academy of the Homoeopathic Healing Art opened at Allentown in 1835, teaching in German. It was the first school of homeopathy anywhere, and it closed within a few years. In 1848 Hering and colleagues founded the Homoeopathic Medical College of Pennsylvania in Philadelphia; renamed Hahnemann Medical College, it later became a conventional medical school.</p>
      <p><b>Commentary.</b> The first foundation failed and the second lasted. Institution-building is often like that, and it is the second foundation that made Philadelphia the centre of American homeopathy.</p>` }),
  archiveDoc({ id: "lawtext", year: "19th–20th c.", title: "The “law of cure” as taught", small: "Its four-part form in homeopathic teaching",
    prov: { source: "Homeopathic teaching texts; Kent's lectures (see Lesson V)", form: "The principle as commonly stated", status: "Doctrine; its attribution to Hering is contested" },
    lookFor: ["The four parts.", "Which of them could be tested, and how."],
    body: `<p>Healing proceeds (1) from within outward, (2) from more important organs to less important ones, (3) from above downward, and (4) in the reverse order of the symptoms' appearance.</p>
      <p><b>Commentary.</b> Each part is a claim about the order of events in recovery, and each could in principle be observed and counted. The name “Hering's Law” tells you who is credited with it, not whether it holds.</p>` }),
]);

const EXERCISES = {
  rec: { n: 1, tab: "Record or tradition?", title: "Documented, tradition, or interpretation?", lede: "Is each statement <b>documented</b>, held by <b>tradition</b>, or an <b>interpretation</b>?", cats: ["Documented", "Tradition", "Interpretation"], items: [
    { s: "Hering lived in Suriname from 1827 to 1833.", a: 0, w: "Documented in the record of his career." },
    { s: "A homeopathic remedy healed Hering's infected dissection wound and converted him.", a: 1, w: "A story told in later biographies; no record from the time has been traced." },
    { s: "Hering published on snake venom in 1831.", a: 0, w: "A documented publication." },
    { s: "Hering was the most important figure in American homeopathy.", a: 2, w: "A judgement, though a widely shared one." },
    { s: "Hering co-founded the Homoeopathic Medical College of Pennsylvania in 1848.", a: 0, w: "Documented." },
    { s: "The conversion story follows a familiar pattern of founder stories.", a: 2, w: "An interpretation of the story's shape." },
    { s: "Hering felt the effects of the venom himself while preparing it.", a: 1, w: "Part of the tradition around the documented experiments." },
    { s: "<i>Guiding Symptoms</i> was completed by colleagues after his death.", a: 0, w: "Documented: he died in 1880, and the work appeared until 1891." },
  ] },
  law: { n: 2, tab: "The “law”", title: "Observation, naming, or test?", lede: "Is each item an <b>observation</b>, an act of <b>naming or authority</b>, or a <b>test</b> of the idea?", cats: ["Observation", "Naming or authority", "Test"], items: [
    { s: "Recording, in many patients, the order in which symptoms disappear.", a: 0, w: "An observation, the raw material of any rule." },
    { s: "Calling the principle “Hering's Law”.", a: 1, w: "A name. It confers authority; it is not evidence." },
    { s: "Comparing, with agreed measures, the order of recovery in treated and untreated patients.", a: 2, w: "This would test whether the order is real and whether treatment affects it." },
    { s: "Kent teaching the principle as a central doctrine.", a: 1, w: "Authority and transmission, important historically, not a test." },
    { s: "A physician noting that a rash appeared as an internal complaint improved.", a: 0, w: "A single observation, consistent with the principle but not a test of it." },
    { s: "Checking whether the order is predicted before treatment, rather than described after.", a: 2, w: "Prediction before the fact is what distinguishes a test from a description." },
    { s: "Quoting the law in a textbook as settled.", a: 1, w: "Repetition increases familiarity, not evidence." },
  ] },
  place: { n: 3, tab: "Where and when", title: "Germany, Suriname or America?", lede: "Where did each part of Hering's life take place: <b>Germany</b>, <b>Suriname</b> or <b>America</b>?", cats: ["Germany", "Suriname", "America"], items: [
    { s: "His medical studies and doctorate.", a: 0, w: "Leipzig and Würzburg." },
    { s: "His first experiments with bushmaster venom.", a: 1, w: "Paramaribo, from 1828." },
    { s: "The academy at Allentown.", a: 2, w: "Pennsylvania, 1835." },
    { s: "The story of the dissection wound.", a: 0, w: "Set in his student years in Leipzig." },
    { s: "The founding of the American Institute of Homoeopathy.", a: 2, w: "1844." },
    { s: "His service on a scientific commission for the King of Saxony.", a: 1, w: "1827–33." },
    { s: "His death, in 1880.", a: 2, w: "In Philadelphia." },
  ] },
};

const READERS = [
  { who: "A homeopathic biographer, 1890s", says: "Hering set out to destroy homeopathy, and it healed him. Few conversions were ever so complete, or so fruitful.", uses: [0, 2], note: "Leans on the story and the commission to refute. Leaves aside the absence of a record from the time." },
  { who: "A sceptic, today", says: "There is no record of the wound from the time. It is a story told afterwards, and stories like it are told about many founders.", uses: [1, 4], note: "Leans on the missing record and the pattern. Leaves aside what Hering went on to do." },
  { who: "A historian, today", says: "Perhaps it happened, perhaps it was improved in the telling. Either way, it became part of how American homeopathy understood itself.", uses: [1, 4], note: "Treats the story as evidence of the movement's self-image, whatever its truth." },
];
const EVID = ["The story of the healed wound", "No record from the time has been traced", "He had been asked to write against homeopathy", "What he built: school, college, societies, materia medica", "Conversion stories follow a common pattern"];
const CASE2 = {
  q: "How should you weigh the “converted sceptic” in the podcast?",
  o: ["As a moving personal story: it shows what persuaded one person, not whether the treatment works", "As strong evidence, because a former sceptic has no reason to be biased", "As worthless, because personal stories never matter", "As proof, if the doctor has a medical degree"], a: 0,
  w: "A converted sceptic is persuasive because we assume they were hard to convince. But one person's recovery cannot separate the treatment from time, expectation and chance, and a convert has every reason to tell the story well. Hering's story has the same shape.",
};

const POOL = [
  { id: "q1", kind: "Recall", q: "Where did Hering live from 1827 to 1833?", o: ["Paramaribo, Suriname", "Philadelphia", "Leipzig", "Allentown"], w: "In Suriname, on a commission for the King of Saxony." },
  { id: "q2", kind: "Recall", q: "In which year did Hering and colleagues found the first homeopathic school, at Allentown?", o: ["1835", "1833", "1848", "1844"], w: "1835. He arrived in Philadelphia in 1833; the college came in 1848 and the Institute in 1844." },
  { id: "q14", kind: "Recall", q: "Which large work of materia medica did Hering begin publishing in 1879?", o: ["<i>Guiding Symptoms of our Materia Medica</i>", "<i>Materia Medica Pura</i>", "<i>The Chronic Diseases</i>", "<i>Repertory of the Homoeopathic Materia Medica</i>"], w: "<i>Guiding Symptoms</i>, completed by colleagues after his death. The others are by Hahnemann and Kent." },
  { id: "q3", kind: "Conceptual", q: "What does the principle called “Hering's Law” claim?", o: ["That healing proceeds from within outward, from more to less important organs, from above downward, and in reverse order of appearance", "That like cures like", "That the smallest dose acts best", "That every chronic disease has a single cause"], w: "These four directions are the usual statement of the “law of cure”." },
  { id: "q4", kind: "Conceptual", q: "Why is the name “Hering's Law” not evidence that the principle is true?", o: ["A name records who is credited, not whether the claim has been tested", "Because Hering never practised homeopathy", "Because laws cannot be named after people", "Because the principle was disproved in 1880"], w: "Naming confers authority; only observation and testing bear on truth." },
  { id: "q16", kind: "Conceptual", q: "What was Lachesis, as a remedy?", o: ["A preparation from the venom of the bushmaster snake", "A plant from Suriname", "A mineral salt", "A preparation of camphor"], w: "Lachesis muta, the bushmaster, a South American pit viper." },
  { id: "q5", kind: "Interpretation of a source", src: "“No record from the time has yet been traced to confirm it.”", q: "What does this statement imply about the conversion story?", o: ["It is tradition: it may be true, but it is not yet documented", "It has been proved false", "It was invented by Hering's opponents", "It is documented in his student records"], w: "Absence of a record means the story is unconfirmed, not that it is false." },
  { id: "q6", kind: "Interpretation of a source", src: "“Healing proceeds from within outward … and in the reverse order of the symptoms' appearance.”", q: "Which part of this statement could most easily be tested by observation?", o: ["Whether symptoms disappear in the reverse order of their appearance, recorded in many patients", "Whether it deserves to be called a law", "Whether Hering approved of it", "Whether Kent taught it"], w: "An order of events can be recorded and counted; a name or an authority cannot be tested that way." },
  { id: "q7", kind: "Comparative reasoning", q: "How does the documented record of Hering's career compare with the traditions about him?", o: ["The institutions and publications are well documented; the conversion and some details of the venom experiments rest on later telling", "Everything about him is legend", "Everything about him is documented in his own diaries", "The traditions are better documented than his career"], w: "A documented core, with traditions around it." },
  { id: "q8", kind: "Comparative reasoning", q: "How did Kent's role in “Hering's Law” differ from Hering's?", o: ["Hering made observations on the order of recovery; Kent did most to make the four-part law a central doctrine", "Kent made the observations, and Hering named them", "They wrote it together in 1845", "Neither had anything to do with it"], w: "The attribution is to Hering, the systematisation largely to later writers, Kent above all." },
  { id: "q9", kind: "Historical judgement", q: "Which statement about Hering's importance is most defensible?", o: ["It rests mainly on documented institutions and publications, whatever the truth of the stories about him", "It rests entirely on his conversion story", "It rests on proof of the law of cure", "It is impossible to judge"], w: "What he built is documented; the stories are secondary." },
  { id: "q13", kind: "Historical judgement", q: "How should a historian treat the conversion story?", o: ["As tradition that may be true, to be checked against any record from the time, and as evidence of how the movement saw itself", "As proven fact", "As a deliberate lie", "As irrelevant to history"], w: "A story can be uncertain as fact and still revealing as self-image." },
  { id: "q10", kind: "Then and now", q: "A principle in a modern textbook is named after a famous practitioner. What should you ask first?", o: ["Who named it, when, and what evidence tests it", "How famous the practitioner was", "How many textbooks repeat it", "Whether it has a memorable name"], w: "Authority and repetition are not evidence." },
  { id: "q11", kind: "Case analysis", q: "On a podcast, a doctor says she was a sceptic until a remedy cured her own illness. How should you weigh this?", o: ["As a personal story that shows what persuaded her, not whether the remedy works", "As strong evidence, since a sceptic would not be biased", "As worthless, since personal stories never matter", "As proof, because she is a doctor"], w: "One recovery cannot separate the remedy from time, expectation and chance." },
  { id: "q12", kind: "Sequence", type: "order", q: "Put these events in chronological order, earliest first.", o: ["Hering begins his experiments with snake venom", "He founds the academy at Allentown", "He helps found the American Institute of Homoeopathy", "He helps found the Homoeopathic Medical College of Pennsylvania"], w: "1828, 1835, 1844, 1848." },
  { id: "q15", kind: "Vocabulary", q: "In homeopathic usage, a “direction of cure” is:", o: ["An expected order in which symptoms improve during healing", "The route by which a remedy is taken", "The written prescription", "The dilution of a remedy"], w: "The direction of cure is the “law of cure”, often called Hering's Law." },
];
const OBJ = { q1: [1], q2: [1], q14: [1], q3: [4], q4: [4, 5], q16: [3], q5: [2], q6: [4], q7: [2], q8: [4, 5], q9: [1, 2], q13: [2, 5], q10: [5], q11: [5], q12: [1, 3], q15: [4] };

const WRITTEN = {
  q: "In 150 to 250 words, separate what is documented about Constantine Hering from what is tradition, using two examples, and explain what would turn one of the traditions into a documented fact.",
  levels: LEVELS,
  rubric: [
    ["Accuracy", ["Documented facts of his career correct, with dates.", "Main facts correct; one detail missing.", "Partly correct; dates or places confused.", "Facts largely missing or wrong."]],
    ["Record and tradition", ["Classifies both examples precisely and explains why.", "Classifies both correctly.", "Classifies one correctly.", "Does not distinguish record from tradition."]],
    ["What would settle it", ["Names a specific kind of record from the time and what it would show.", "Names a kind of record.", "Says it should be checked, without saying how.", "No proposal."]],
    ["Judgement", ["A balanced conclusion about Hering's importance and the role of stories.", "A balanced conclusion.", "One-sided or asserted.", "No conclusion."]],
  ],
  standard: MASTERY,
};

const REFS = [null,
  { t: "Knerr, C. B. <i>Life of Hering</i>. Philadelphia: Magee Press, 1940.", s: "Biography · to read" },
  { t: "Leonard, W. E. “Lachesis: its origin and pathogenetic effects.” 1896; reprinted, see PMC9725511.", s: "Homeopathic history · read in summary" },
  { t: "Kaufman, M. <i>Homeopathy in America: The Rise and Fall of a Medical Heresy</i>. Baltimore, 1971.", s: "Scholarly history" },
  { t: "Kent, J. T. <i>Lectures on Homoeopathic Philosophy</i>. Lancaster, Pa., 1900.", s: "Primary · see Lesson V" },
  { t: "Hering, C. <i>The Guiding Symptoms of our Materia Medica</i>. 10 vols. Philadelphia, 1879–1891.", s: "Primary" },
];

const VOCAB = {
  lachesis: ["Lachesis", "A homeopathic remedy prepared from the venom of the bushmaster, <i>Lachesis muta</i>, introduced by Hering."],
  direction: ["Direction of cure", "The expected order of improvement in healing; in its four-part form, “Hering's Law”."],
  materia: ["Materia medica", "A collection of the observed effects of medicines; in homeopathy, compiled from provings and clinical records."],
  tradition: ["Tradition", "A story handed down, but not recorded at the time it describes."],
};

const TIMELINE = [
  { y: "1800", t: "Born at Oschatz", d: "In Saxony.", ev: "D", ref: 1, at: "p1" },
  { y: "1826", t: "Doctorate", d: "At Würzburg, after study at Leipzig.", ev: "D", ref: 1, at: "p1" },
  { y: "1827", t: "To Suriname", d: "On a commission for the King of Saxony.", ev: "D", ref: 2, at: "p2" },
  { y: "1828", t: "The venom", d: "Experiments with bushmaster venom begin.", ev: "D", ref: 2, at: "p2", key: true },
  { y: "1831", t: "Publication", d: "On the venom, in a homeopathic journal.", ev: "D", ref: 2, at: "p2" },
  { y: "1833", t: "Philadelphia", d: "He settles in Philadelphia.", ev: "D", ref: 1, at: "p3" },
  { y: "1835", t: "Allentown", d: "The first homeopathic school.", ev: "D", ref: 1, at: "p3" },
  { y: "1844", t: "The Institute", d: "Among the founders of the American Institute of Homoeopathy.", ev: "D", ref: 3, at: "p3" },
  { y: "1848", t: "The college", d: "The Homoeopathic Medical College of Pennsylvania.", ev: "D", ref: 1, at: "p3" },
  { y: "1879", t: "Guiding Symptoms", d: "The first volume appears.", ev: "D", ref: 5, at: "p4" },
  { y: "1880", t: "Hering dies", d: "In Philadelphia.", ev: "D", ref: 1, at: "p4" },
  { y: "1900", t: "Kent's lectures", d: "The “law of cure” taught as doctrine.", ev: "D", ref: 4, at: "p5" },
];

writeLesson("history-of-homeopathy-04.json", {
  meta: { courseLabel: "Course 301.1", lessonNo: "IV", school: "School of Homeopathic Studies", title: "Constantine Hering", subtitle: "A second founder, and the stories around him", plateCaption: "This lesson's plate", mastheadAlt: "Woodcut portrait of Samuel Hahnemann, Světozor, 1835 (public domain)" },
  assets: { masthead: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", hahnemann: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", plate: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg" },
  sections: { letter, objectives, lecture, archives, laboratory: laboratoryPart(EXERCISES), seminar: seminarPart({
    intro: "Every movement remembers its founders through stories. These cases train one skill: telling what a story shows about the people who tell it from what it shows about what happened.",
    c1: { title: "Three readers of the conversion story", reminder: "The story: as a student, Hering was asked to write against homeopathy, and was converted when a homeopathic remedy healed his infected wound. No record from the time has yet been traced.", notes: [
      "<b>What he built.</b> Whatever the truth of the story, his school, college, societies and materia medica are documented, and they are what made him important. All three readers pass over it.",
      "<b>What a record would be.</b> A letter, a diary, a physician's note from the time.",
      "<b>Who first told it.</b> Tracing the earliest version of a story often shows how it grew.",
      "<b>What the story did.</b> It gave American homeopathy a founder who had been won by evidence, a powerful image for a contested movement.",
    ] },
    c2: { title: "The converted sceptic, in 2026", why: "Why it's here: the modern “I was a sceptic until it cured me” story has the same shape as Hering's, and the same strengths and limits.", scenario: "On a popular podcast, a doctor says: <i>“I was the biggest sceptic in my hospital. Then it cured my migraines, and I've never looked back.”</i> The episode is shared widely.", writePrompt: "What does her story show, and what can it not show? Two or three sentences." },
  }), notebook: notebookPart("IV"), examination: examinationPart("IV") },
  data: {
    SECTIONS, REFS, VOCAB, TIMELINE, ANNOT: {}, PLATE_NOTES: [], EXERCISES, READERS, EVID, CASE2, WRITTEN,
    PRINTED: { ...PRINTED_DEFAULT, lecture: ["Hering was twenty-six when he took his doctorate.", "Allentown taught in German: most of its students were German immigrants."], archives: ["Ask of each document: who wrote it, and how long after the events?"] },
    QUIZ_ME: [
      { q: "Where and when did Hering begin his snake-venom experiments?", a: "Paramaribo, Suriname, in 1828." },
      { q: "What was the first homeopathic school, and when was it founded?", a: "The North American Academy of the Homoeopathic Healing Art, Allentown, 1835." },
      { q: "State the four parts of the “law of cure”.", a: "Within outward; more important to less important organs; above downward; reverse order of appearance." },
      { q: "Who did most to make the “law of cure” a central doctrine?", a: "James Tyler Kent." },
    ],
    SCHOLAR_KB: [
      { k: ["conversion", "wound", "dissection", "sceptic", "refute", "story"], a: "The story holds that Hering, asked to write against homeopathy, was converted when a homeopathic remedy healed his infected dissection wound. No record from the time has been traced, so the lesson marks it as tradition. It may be true; its familiar shape is not evidence either way.", c: [1] },
      { k: ["venom", "snake", "lachesis", "bushmaster", "suriname", "paramaribo"], a: "From 1828, in Suriname, Hering experimented with bushmaster venom and published on it in 1831; the remedy Lachesis came from this work. Details of how he was affected come largely from later tradition. Snake venom is extremely dangerous; this is history only.", c: [2] },
      { k: ["law", "direction", "cure", "hering's law", "within outward"], a: "“Hering's Law” holds that healing proceeds from within outward, from more to less important organs, from above downward, and in reverse order of appearance. Hering wrote observations on the order of recovery; the four-part law and its name owe much to later writers, especially Kent.", c: [4] },
      { k: ["allentown", "college", "1848", "1835", "institute", "1844", "philadelphia"], a: "Hering founded the first homeopathic school at Allentown in 1835, helped found the American Institute of Homoeopathy in 1844 and the Homoeopathic Medical College of Pennsylvania in 1848, and taught in Philadelphia for many years.", c: [1, 3] },
      { k: ["guiding", "symptoms", "materia", "1879"], a: "His <i>Guiding Symptoms of our Materia Medica</i> began in 1879 and was completed in ten volumes by colleagues after his death in 1880.", c: [5] },
    ],
    SCHOLAR_EXPLAIN: {
      letter: "The letter sets the question: which parts of Hering's story are record, which are tradition, and which were shaped later?",
      objectives: "Objectives II and IV, record versus tradition and the history of the “law”, carry the most weight.",
      lecture: "The lecture follows Hering from Leipzig (I) and Suriname (II) to Philadelphia (III) and his life's work (IV), then examines “Hering's Law” (V), founder stories (VI) and what his life shows (VII).",
      archives: "Each document separates a documented core from what was added later.",
      laboratory: "The exercises sort record from tradition, observation from naming and testing, and place his life in Germany, Suriname and America.",
      seminar: "Case 1 reads the conversion story through three sets of eyes. Case 2 applies the same reading to a modern converted sceptic.",
      notebook: "Your notebook gathers your notes, bookmarks and responses. Review it before the examination.",
      examination: "I can explain the lesson's ideas, but not the examination's questions.",
    },
    SCHOLAR_DOCTRINE: "Sort this lesson's claims into three kinds. <b>Record:</b> his career, institutions and publications. <b>Tradition:</b> the conversion story and some details of the venom experiments. <b>Doctrine:</b> the “law of cure”, whose name records an attribution, not a test.",
    SCHOLAR_COMPARE: "<b>Hering</b> observed the order in which symptoms disappeared. <b>Kent</b> taught the four-part law of cure as a central doctrine. The name joins them. Compare Lecture part V and Lesson V.",
    SCHOLAR_FALLBACK: "I don't have a prepared answer to that in this demonstration. Try asking about the conversion story, the snake venom, Hering's Law, Allentown and the college, or Guiding Symptoms.",
    SEMINAR_INSIGHT: "Nobody used what he built. Whatever the truth of the story, Hering's school, college, societies and materia medica are documented, and they, not the story, are what made him important.",
    REQUIRE: { keyDoc: { id: "conversion", label: "Open the conversion story" }, minDocs: 3, plateNotes: 0, reflectionMin: 25 },
    MINW: 120, PASS: 7, NQ: 9,
  },
  exam: { pool: POOL, slots: SLOTS, objectives: OBJ },
});
