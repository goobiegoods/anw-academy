/**
 * Lesson VI, History of Homeopathy: "The Modern Masters, and the Evidence".
 * Builds prisma/curriculum/anw/history-of-homeopathy-06.json. Dossier: design/benchmark/lesson-06-dossier.md
 */
import { letterPart, objectivesPart, DEFAULT_PLAN, lecturePart, twocol, archiveDoc, archivesPart, laboratoryPart, seminarPart, notebookPart, examinationPart, SECTIONS, SLOTS, LEVELS, MASTERY, PRINTED_DEFAULT, writeLesson } from "./_build.mjs";

const letter = letterPart([
  "Our history ends in the present, where homeopathy is both renewed and contested. In the second half of the twentieth century three teachers, George Vithoulkas in Greece, Rajan Sankaran in India and Jan Scholten in the Netherlands, gave the method new systems and a new generation of students. In the same years, medical research developed the tools to ask, with more care than ever before, whether homeopathic remedies act beyond the effect of a placebo.",
  "In Lesson II we promised that the question of evidence would have a lesson of its own. This is it. We shall read the four best-known reviews of the research, which reached different conclusions, and learn why careful scientists looking at the same field can disagree, and what that disagreement does and does not mean.",
  "You will meet strong views on both sides in your studies and in your practice. The aim of this lesson is that you can read the evidence for yourself, state accurately what it shows, and explain it honestly to a client.",
]);

const objectives = objectivesPart([
  "Describe the contributions of George Vithoulkas, Rajan Sankaran and Jan Scholten.",
  "Explain how their methods extend, or depart from, the teaching of Hahnemann and Kent.",
  "Summarise what the major reviews of the research (1997, 2005, 2014, 2015) concluded, in their own terms.",
  "Explain why reviews of the same field can reach different conclusions.",
  "State what a systematic review can and cannot settle, and describe homeopathy's position in regulation today.",
], DEFAULT_PLAN);

const lecture = lecturePart("Renewal, and the question of evidence", [
  { title: "George Vithoulkas", body: `<p>George Vithoulkas, born in Athens in 1932, did more than anyone to revive classical, Kentian homeopathy in the late twentieth century [[I:8]]. His book <i>The Science of Homeopathy</i> (1980) set out the method systematically for a modern readership, with an account of the mental, emotional and physical levels of the person and of how a patient's vitality shapes the response to treatment [[D:1]].</p>
  <p>He taught widely in Europe and India, founded an academy of classical homeopathy on the Greek island of Alonissos, and in 1996 received the Right Livelihood Award [[D:8]]. He has also been a firm critic of what he regards as speculative departures from the classical method [[I:8]].</p>` },
  { title: "Rajan Sankaran", body: `<p>Rajan Sankaran, born in Mumbai in 1960, belongs to a family of homeopaths and to India's large homeopathic profession [[D:2]]. In <i>The Spirit of Homoeopathy</i> (1991) and later books he developed an approach centred on the patient's “vital sensation”: a core experience, expressed in the patient's own words and gestures, which he links to the kingdom (plant, animal, mineral) from which a remedy should come [[D:2]].</p>
  <p>Sankaran's method shifts the case-taking further toward the patient's inner experience, extending Kent's emphasis on the mental and general [[I:2]]. It has been widely taught, and also criticised within homeopathy as moving away from the recorded symptoms of provings [[C:8]].</p>` },
  { title: "Jan Scholten", body: `<p>Jan Scholten, a Dutch physician born in 1951, proposed in <i>Homoeopathy and Minerals</i> (1993) and <i>Homoeopathy and the Elements</i> (1996) that remedies made from the chemical elements could be understood through their place in the periodic table: each row and column standing for a theme in human life [[D:3]].</p>
  <p>Scholten's system lets a practitioner reason toward remedies that have never been proved, by their position in the table [[I:3]]. Supporters see a powerful organising idea; critics, within homeopathy as well as outside it, see a step from observation to speculation [[C:8]].</p>`, now: "When a field develops by building systems on systems, it is worth asking at each step what new observation, if any, the new system rests on." },
  { title: "The question of evidence", body: `<p>Since the 1990s, the question of whether homeopathic remedies act beyond placebo has been examined by systematic reviews: studies that gather all the controlled trials on a question, judge their quality, and combine their results [[R:]]. Four reviews are cited most often.</p>
  <ul>
    <li><b>Linde and colleagues, <i>The Lancet</i>, 1997.</b> Pooling 89 placebo-controlled trials, they found results “not compatible with the hypothesis that the clinical effects of homeopathy are completely due to placebo”; but also “insufficient evidence … that homeopathy is clearly efficacious for any single clinical condition” [[R:4]].</li>
    <li><b>Shang and colleagues, <i>The Lancet</i>, 2005.</b> Comparing 110 homeopathy trials with 110 matched trials of conventional medicine, and restricting the analysis to the larger trials of higher quality, they concluded that the effects of homeopathy were compatible with placebo effects, while those of conventional medicine were not [[R:5]].</li>
    <li><b>Mathie and colleagues, <i>Systematic Reviews</i>, 2014.</b> Reviewing trials of individualised homeopathy, they found that its medicines “may have small, specific treatment effects”, while warning that the low or unclear quality of the evidence called for caution [[R:6]].</li>
    <li><b>Australia's National Health and Medical Research Council, 2015.</b> Its review found no health condition for which there was reliable evidence that homeopathy was effective [[R:7]]. Homeopathic organisations disputed its methods [[C:7]].</li>
  </ul>` },
  { title: "Why the reviews differ", body: `<p>These reviews are not simply contradicting one another. They asked different questions, included different sets of trials, and judged quality and bias in different ways [[I:]].</p>
  <p>Linde's review asked whether homeopathy as a whole differed from placebo across many conditions; Shang's asked how its trials compared with conventional ones once smaller and weaker trials were set aside; Mathie's looked only at individualised prescribing; the NHMRC asked, condition by condition, whether reliable evidence existed. Decisions about which trials count as “high quality” can move a conclusion a long way [[I:]].</p>
  <p>Read carefully, they agree on more than their headlines suggest: none found reliable evidence that homeopathy is clearly effective for any single condition, and the most favourable find, at most, small effects in evidence of limited quality [[I:]]. Equally, the reviews cannot show that every patient's experience of homeopathic care is worthless: a consultation, a relationship and the course of time all affect how people feel [[I:]].</p>`, now: "Before you quote a review, read its own conclusion, not the headline written about it." },
  { title: "Regulation today", body: `<p>Homeopathy's legal position varies widely. In India it is a recognised system of medicine, regulated since the Homoeopathy Central Council Act of 1973 and, since 2014, under a government ministry for traditional systems (AYUSH) [[D:8]]. In England, the National Health Service advised in 2017 that homeopathy should not be prescribed in primary care [[D:9]]. In the European Union, homeopathic products may be registered by a simplified procedure that does not require proof of efficacy [[D:8]].</p>
  <p>No public health authority recommends homeopathy in place of effective treatment for serious illness [[I:7]].</p>` },
  { title: "The end of the history, and the start of practice", body: `<p>Across six lessons we have followed a single question, first asked by Hahnemann at his desk in 1790: how can we know what a medicine does? He answered it with provings and the principle of similars; his successors built schools, tools and systems; and modern research has asked his question again with methods he could not have imagined [[I:]].</p>
  <p>A practitioner who knows this history can speak about homeopathy accurately: about its origins, its achievements, its disagreements, and the present state of the evidence. That accuracy is a form of respect, both for the tradition and for the people who come to it for help.</p>` },
], twocol("The reviews support", [
  "That no reliable evidence shows homeopathy clearly effective for any single condition.",
  "That results in favour of homeopathy tend to shrink in larger trials of higher quality.",
  "That the question has been studied seriously, from several angles, for decades.",
], "The reviews do not settle", [
  "Whether patients value homeopathic consultations; that is a different question.",
  "Every individual remedy for every condition; trials are few for many.",
  "The disputes about method between reviewers, which remain live.",
]), "In a few sentences: how would you describe the present state of the evidence to a client who asks you directly, accurately and without either overstating or dismissing it?");

const archives = archivesPart([
  archiveDoc({ id: "reviews", year: "1997–2015", title: "Four reviews, in their own words", small: "Linde 1997; Shang 2005; Mathie 2014; NHMRC 2015",
    prov: { source: "The four publications [4]–[7]", form: "Short quotations and summaries", status: "Conclusions as commonly quoted; the full texts are to be checked for exact wording" },
    lookFor: ["The question each review asked.", "Which trials it included.", "The exact words of its conclusion."],
    body: `<table class="plan"><tbody>
        <tr><td><b>Linde et al., 1997</b> · 89 placebo-controlled trials</td><td>Not compatible with placebo alone; insufficient evidence for any single condition</td></tr>
        <tr><td><b>Shang et al., 2005</b> · 110 homeopathy and 110 conventional trials</td><td>In larger, better trials, effects compatible with placebo</td></tr>
        <tr><td><b>Mathie et al., 2014</b> · trials of individualised homeopathy</td><td>May have small, specific effects; low or unclear quality of evidence</td></tr>
        <tr><td><b>NHMRC, 2015</b> · reviews across 61 conditions</td><td>No condition with reliable evidence of effect</td></tr>
      </tbody></table>
      <p><b>Commentary.</b> Read the second column with the first. The conclusions differ partly because the questions and the included trials differ. Notice how much the most favourable review (1997) and the least favourable (2015) agree on: neither found reliable evidence for any single condition.</p>` }),
  archiveDoc({ id: "vithoulkas", year: "1980", title: "Vithoulkas, The Science of Homeopathy", small: "New York: Grove Press, 1980",
    prov: { source: "Vithoulkas 1980 [1]", form: "Summary by the Academy", status: "In copyright; summarised, not quoted" },
    lookFor: ["How the book presents homeopathy to a modern reader.", "What it takes from Kent."],
    body: `<p>Vithoulkas restates classical homeopathy for the late twentieth century: the totality of symptoms, the single remedy, the ranking of symptoms, and an account of the mental, emotional and physical levels of the person, in which the strength of a patient's vitality shapes the course of treatment.</p>
      <p><b>Commentary.</b> The book is a modern synthesis within the Kentian tradition, clearly written and widely translated. It is a statement of the method, not a test of it.</p>` }),
  archiveDoc({ id: "systems", year: "1991 · 1993–96", title: "Sankaran and Scholten: new systems", small: "<i>The Spirit of Homoeopathy</i>; <i>Homoeopathy and Minerals</i>; <i>Homoeopathy and the Elements</i>",
    prov: { source: "Sankaran [2]; Scholten [3]", form: "Summary by the Academy", status: "In copyright; summarised, not quoted" },
    lookFor: ["What each system organises.", "Where each relies on provings, and where on reasoning."],
    body: `<p>Sankaran organises remedies by kingdom and by the patient's core sensation; Scholten organises the mineral remedies by the rows and columns of the periodic table. Both give the practitioner a way to reason toward a remedy, including remedies for which few or no provings exist.</p>
      <p><b>Commentary.</b> Systems like these are powerful teaching tools. Their value as guides to treatment depends on what observations they rest on, a question each practitioner should ask of each step.</p>` }),
  archiveDoc({ id: "regulation", year: "1973 · 2014 · 2017", title: "Regulation today", small: "India, England and the European Union",
    prov: { source: "Statutes and official guidance [8], [9]", form: "Summary by the Academy", status: "Dates from official sources; to be rechecked before publication, as regulation changes" },
    lookFor: ["What each authority regulates: practitioners, products, or public funding."],
    body: `<p><b>India:</b> the Homoeopathy Central Council Act, 1973, regulates education and practice; the Ministry of AYUSH, created in 2014, oversees traditional systems. <b>England:</b> NHS guidance of 2017 advised that homeopathy should not be prescribed in primary care. <b>European Union:</b> homeopathic products may be registered without proof of efficacy, under a simplified procedure.</p>
      <p><b>Commentary.</b> Regulation answers practical questions of training, safety and funding. It reflects evidence and politics together, and is not itself evidence of effect either way.</p>` }),
]);

const EXERCISES = {
  who: { n: 1, tab: "Whose system?", title: "Vithoulkas, Sankaran or Scholten?", lede: "Whose work is each item most associated with: <b>Vithoulkas</b>, <b>Sankaran</b> or <b>Scholten</b>?", cats: ["Vithoulkas", "Sankaran", "Scholten"], items: [
    { s: "Remedies understood through their place in the periodic table.", a: 2, w: "Scholten's system of the elements." },
    { s: "<i>The Science of Homeopathy</i> (1980).", a: 0, w: "Vithoulkas's modern synthesis of classical homeopathy." },
    { s: "The patient's core “vital sensation”, linked to a kingdom of remedies.", a: 1, w: "Sankaran's sensation method." },
    { s: "An academy of classical homeopathy on Alonissos.", a: 0, w: "Vithoulkas's school in Greece." },
    { s: "<i>Homoeopathy and Minerals</i> (1993).", a: 2, w: "Scholten's first major book." },
    { s: "<i>The Spirit of Homoeopathy</i> (1991).", a: 1, w: "Sankaran's first widely read book." },
    { s: "The Right Livelihood Award, 1996.", a: 0, w: "Awarded to Vithoulkas." },
  ] },
  rev: { n: 2, tab: "Reading a review", title: "Question, method or finding?", lede: "Is each item a review's <b>question</b>, its <b>method</b>, or its <b>finding</b>?", cats: ["Question", "Method", "Finding"], items: [
    { s: "Does homeopathy as a whole differ from placebo across many conditions?", a: 0, w: "Linde's question (1997)." },
    { s: "Comparing homeopathy trials with matched trials of conventional medicine.", a: 1, w: "Shang's design (2005)." },
    { s: "Effects compatible with placebo in the larger, better trials.", a: 2, w: "Shang's finding." },
    { s: "Restricting the analysis to trials judged of higher quality.", a: 1, w: "A method choice that can move a conclusion a long way." },
    { s: "Is there reliable evidence for each condition, one by one?", a: 0, w: "The NHMRC's question (2015)." },
    { s: "Medicines in individualised homeopathy may have small, specific effects.", a: 2, w: "Mathie's finding (2014), with a warning about quality." },
    { s: "Including only trials of individualised prescribing.", a: 1, w: "Mathie's selection of trials." },
    { s: "Insufficient evidence for any single clinical condition.", a: 2, w: "Part of Linde's finding, often left out when the review is quoted." },
  ] },
  scope: { n: 3, tab: "What a review can settle", title: "Within a review's scope, or beyond it?", lede: "Can a systematic review of controlled trials answer this <b>within its scope</b>, or is it <b>beyond its scope</b>?", cats: ["Within its scope", "Beyond its scope"], items: [
    { s: "Whether trials of a remedy for a condition show effects beyond placebo.", a: 0, w: "This is exactly what such reviews are designed to answer." },
    { s: "Whether patients value long, attentive consultations.", a: 1, w: "A different question, needing different research." },
    { s: "Whether results shrink as trials get larger and better.", a: 0, w: "Reviews can examine this directly." },
    { s: "Whether Hahnemann was sincere.", a: 1, w: "A historical question, not a clinical one." },
    { s: "Whether a field's evidence is of high or low quality overall.", a: 0, w: "Judging quality is part of a review's work." },
    { s: "What a particular patient will experience from a particular remedy.", a: 1, w: "Reviews describe averages across trials, not individuals." },
  ] },
};

const READERS = [
  { who: "A homeopath, today", says: "The best-known review found effects beyond placebo, and a later one found specific effects in individualised prescribing. The evidence is on our side.", uses: [0, 3], note: "Leans on Linde 1997 and Mathie 2014. Leaves aside Linde's own caveat and Mathie's warning on quality." },
  { who: "A sceptic, today", says: "When the trials are large and well run, the effects vanish, and a national review found nothing reliable for any condition.", uses: [1, 2], note: "Leans on Shang 2005 and the NHMRC. Leaves aside the disputes about which trials count as high quality." },
  { who: "A methodologist, today", says: "These reviews asked different questions and judged quality differently. Their headlines disagree more than their findings do.", uses: [4], note: "Looks at the questions and methods behind the conclusions." },
];
const EVID = ["Linde 1997: results not compatible with placebo alone", "Shang 2005: in larger, better trials, compatible with placebo", "NHMRC 2015: no reliable evidence for any condition", "Mathie 2014: small specific effects, low-quality evidence", "The reviews asked different questions and judged quality differently", "Linde 1997: insufficient evidence for any single condition"];
const CASE2 = {
  q: "Which response best applies this lesson to the headline?",
  o: ["Find the study and any systematic review, and read what they actually conclude, including their limits", "Share it: a published study is proof", "Ignore it: studies of this kind are always biased", "Believe it if it agrees with your own experience"], a: 0,
  w: "A single study is one piece of evidence; a headline is a summary of a summary. The discipline of this lesson is to go to the review and read its own conclusion, limits included, whichever way the headline points.",
};

const POOL = [
  { id: "q1", kind: "Recall", q: "Who wrote <i>The Science of Homeopathy</i> (1980)?", o: ["George Vithoulkas", "Rajan Sankaran", "Jan Scholten", "James Tyler Kent"], w: "Vithoulkas. Sankaran wrote <i>The Spirit of Homoeopathy</i>; Scholten <i>Homoeopathy and Minerals</i>." },
  { id: "q2", kind: "Recall", q: "Which teacher organised mineral remedies by the periodic table?", o: ["Jan Scholten", "George Vithoulkas", "Rajan Sankaran", "Richard Hughes"], w: "Scholten, in <i>Homoeopathy and Minerals</i> (1993) and <i>Homoeopathy and the Elements</i> (1996)." },
  { id: "q14", kind: "Recall", q: "Which body's 2015 review found no health condition with reliable evidence that homeopathy was effective?", o: ["Australia's National Health and Medical Research Council", "The World Health Organization", "The Lancet", "India's Ministry of AYUSH"], w: "The NHMRC, 2015." },
  { id: "q3", kind: "Conceptual", q: "What is a systematic review?", o: ["A study that gathers all the trials on a question, judges their quality and combines their results", "A single large trial", "A collection of patients' testimonials", "A textbook of materia medica"], w: "It reviews the evidence systematically, rather than selecting studies." },
  { id: "q4", kind: "Conceptual", q: "Why can reviews of the same field reach different conclusions?", o: ["They ask different questions, include different trials, and judge quality differently", "Because one of them is always dishonest", "Because the trials change after publication", "Because reviewers never read the trials"], w: "Questions, inclusion and quality judgements drive conclusions." },
  { id: "q16", kind: "Conceptual", q: "What is central to Sankaran's method?", o: ["The patient's core “vital sensation”, linked to a kingdom of remedies", "The periodic table", "Low potencies chosen by diagnosis", "The order of disappearance of symptoms"], w: "The sensation method." },
  { id: "q5", kind: "Interpretation of a source", src: "Linde et al., 1997: results “not compatible with the hypothesis that the clinical effects of homeopathy are completely due to placebo”, but “insufficient evidence … that homeopathy is clearly efficacious for any single clinical condition”.", q: "What is the most accurate summary of this conclusion?", o: ["Overall results differed from placebo, but no single condition had clear evidence of effect", "Homeopathy was proved effective for most conditions", "Homeopathy was proved to be placebo", "The review found no trials to analyse"], w: "Both halves of the conclusion matter; the second is often left out." },
  { id: "q6", kind: "Interpretation of a source", src: "Mathie et al., 2014: medicines in individualised homeopathy “may have small, specific treatment effects”; the low or unclear quality of the evidence “prompts caution”.", q: "How strong is this finding?", o: ["A possible small effect, in evidence of limited quality", "Strong proof of large effects", "Proof that homeopathy is placebo", "A finding about conventional medicine"], w: "“May”, “small” and “caution” all limit the claim." },
  { id: "q7", kind: "Comparative reasoning", q: "How do Linde (1997) and the NHMRC (2015) agree, despite their different headlines?", o: ["Neither found reliable evidence that homeopathy is clearly effective for any single condition", "Both proved homeopathy effective", "Both proved homeopathy is placebo", "They used the same trials and the same methods"], w: "Read in full, they share this point." },
  { id: "q8", kind: "Comparative reasoning", q: "How does Scholten's system differ from Hahnemann's provings as a source of knowledge about remedies?", o: ["It reasons toward remedies by their place in a system, including remedies never proved; provings observe a substance's effects", "It is identical to proving", "It relies only on controlled trials", "It was used by Hahnemann"], w: "Systematic reasoning versus observation." },
  { id: "q9", kind: "Historical judgement", q: "Which statement about the present state of the evidence is most accurate?", o: ["No review has found reliable evidence of clear effect for any single condition; the most favourable find at most small effects in limited-quality evidence", "Homeopathy has been proved effective for all conditions", "There has been no research on homeopathy", "Every review found exactly the same thing"], w: "This summary is fair to all four reviews." },
  { id: "q13", kind: "Historical judgement", q: "What does a review of controlled trials not settle?", o: ["Whether patients value the experience of homeopathic consultations", "Whether trials show effects beyond placebo", "Whether trial results shrink in better trials", "The overall quality of the trials"], w: "That is a different question, needing different research." },
  { id: "q10", kind: "Then and now", q: "How do modern reviews relate to Hahnemann's own question in 1790?", o: ["They ask his question, how we know what a medicine does, with methods he did not have", "They are unrelated to it", "They prove his provings were controlled trials", "They replace the question entirely"], w: "The question runs through the whole course." },
  { id: "q11", kind: "Case analysis", q: "A client asks whether homeopathy “is proven”. What is the most honest answer?", o: ["Reviews have not found reliable evidence of clear effect for any single condition; some find small effects in limited evidence, and people value the care for other reasons too", "Yes, it is proven by many studies", "No, it has been proved to be nothing at all", "It is too complicated to answer"], w: "Accurate, neither overstated nor dismissive." },
  { id: "q12", kind: "Sequence", type: "order", q: "Put these in chronological order, earliest first.", o: ["Vithoulkas, <i>The Science of Homeopathy</i>", "Linde's review in <i>The Lancet</i>", "Shang's review in <i>The Lancet</i>", "The NHMRC review"], w: "1980, 1997, 2005, 2015." },
  { id: "q15", kind: "Vocabulary", q: "A “placebo-controlled” trial compares a treatment with:", o: ["An indistinguishable inactive preparation", "No treatment and no contact", "Another homeopathic remedy", "The patient's own previous treatment"], w: "The placebo looks identical, so expectation is the same in both groups." },
];
const OBJ = { q1: [1], q2: [1, 2], q14: [3], q3: [4, 5], q4: [4], q16: [1, 2], q5: [3, 4], q6: [3], q7: [3, 4], q8: [2], q9: [3, 5], q13: [5], q10: [2, 5], q11: [5], q12: [1, 3], q15: [4] };

const WRITTEN = {
  q: "In 150 to 250 words, explain why the major reviews of homeopathy reached different conclusions, and write the two or three sentences you would say to a client who asks whether homeopathy “is proven”.",
  levels: LEVELS,
  rubric: [
    ["Accuracy", ["States each review's question and conclusion correctly.", "Mostly correct.", "Partly correct; reviews confused.", "Largely wrong."]],
    ["Why they differ", ["Explains questions, inclusion and quality judgements, with examples.", "Explains some of these.", "Asserts they differ without explaining why.", "No explanation."]],
    ["Honest communication", ["The client statement is accurate, neither overstated nor dismissive, and in plain words.", "Accurate, with minor overstatement or jargon.", "Noticeably overstated or dismissive.", "Inaccurate."]],
    ["Judgement", ["A balanced conclusion that respects both the evidence and the people who seek care.", "A balanced conclusion.", "One-sided.", "None."]],
  ],
  standard: MASTERY,
};

const REFS = [null,
  { t: "Vithoulkas, G. <i>The Science of Homeopathy</i>. New York: Grove Press, 1980.", s: "Primary · in copyright" },
  { t: "Sankaran, R. <i>The Spirit of Homoeopathy</i>. Bombay, 1991; <i>The Sensation in Homoeopathy</i>. Mumbai, 2004.", s: "Primary · in copyright" },
  { t: "Scholten, J. <i>Homoeopathy and Minerals</i>. Utrecht, 1993; <i>Homoeopathy and the Elements</i>. Utrecht, 1996.", s: "Primary · in copyright" },
  { t: "Linde, K., et al. “Are the clinical effects of homoeopathy placebo effects? A meta-analysis of placebo-controlled trials.” <i>The Lancet</i> 350 (1997): 834–843.", s: "Research" },
  { t: "Shang, A., et al. “Are the clinical effects of homoeopathy placebo effects? Comparative study of placebo-controlled trials of homoeopathy and allopathy.” <i>The Lancet</i> 366 (2005): 726–732.", s: "Research" },
  { t: "Mathie, R. T., et al. “Randomised placebo-controlled trials of individualised homeopathic treatment: systematic review and meta-analysis.” <i>Systematic Reviews</i> 3 (2014): 142.", s: "Research" },
  { t: "National Health and Medical Research Council. <i>NHMRC Information Paper: Evidence on the effectiveness of homeopathy for treating health conditions</i>. Canberra, 2015.", s: "Research · official review" },
  { t: "Reference works and official sources on homeopathy's history and regulation (Homoeopathy Central Council Act, 1973; Ministry of AYUSH; EU Directive 2001/83/EC).", s: "Reference" },
  { t: "NHS England. <i>Items which should not routinely be prescribed in primary care</i>. 2017.", s: "Official guidance" },
];

const VOCAB = {
  review: ["Systematic review", "A study that gathers all the trials on a question, judges their quality, and combines their results."],
  meta: ["Meta-analysis", "The statistical combining of results from several trials."],
  placebo: ["Placebo", "An inactive preparation indistinguishable from the treatment being tested."],
  sensation: ["Vital sensation", "In Sankaran's method, the patient's core experience, linked to a kingdom of remedies."],
  ayush: ["AYUSH", "India's government ministry for Ayurveda, Yoga, Unani, Siddha, Sowa-Rigpa and Homoeopathy, created in 2014."],
};

const TIMELINE = [
  { y: "1973", t: "India", d: "The Homoeopathy Central Council Act.", ev: "D", ref: 8, at: "p6" },
  { y: "1980", t: "Vithoulkas", d: "<i>The Science of Homeopathy</i>.", ev: "D", ref: 1, at: "p1" },
  { y: "1991", t: "Sankaran", d: "<i>The Spirit of Homoeopathy</i>.", ev: "D", ref: 2, at: "p2" },
  { y: "1993", t: "Scholten", d: "<i>Homoeopathy and Minerals</i>.", ev: "D", ref: 3, at: "p3" },
  { y: "1996", t: "Recognition", d: "Vithoulkas receives the Right Livelihood Award.", ev: "D", ref: 8, at: "p1" },
  { y: "1997", t: "Linde", d: "Meta-analysis in <i>The Lancet</i>.", ev: "R", ref: 4, at: "p4" },
  { y: "2005", t: "Shang", d: "Comparative study in <i>The Lancet</i>.", ev: "R", ref: 5, at: "p4", key: true },
  { y: "2014", t: "Mathie; AYUSH", d: "Review of individualised homeopathy; India's AYUSH ministry.", ev: "R", ref: 6, at: "p4" },
  { y: "2015", t: "NHMRC", d: "Australia's review.", ev: "R", ref: 7, at: "p4" },
  { y: "2017", t: "NHS England", d: "Advice against prescribing in primary care.", ev: "D", ref: 9, at: "p6" },
];

writeLesson("history-of-homeopathy-06.json", {
  meta: { courseLabel: "Course 301.1", lessonNo: "VI", school: "School of Homeopathic Studies", title: "The Modern Masters, and the Evidence", subtitle: "New systems, and how to read the research fairly", plateCaption: "This lesson's plate", mastheadAlt: "Woodcut portrait of Samuel Hahnemann, Světozor, 1835 (public domain)" },
  assets: { masthead: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", hahnemann: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", plate: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg" },
  sections: { letter, objectives, lecture, archives, laboratory: laboratoryPart(EXERCISES), seminar: seminarPart({
    intro: "When experts disagree, it is tempting to pick a side. These cases train a different skill: reading what each source actually concluded, and why, before deciding what the evidence shows.",
    c1: { title: "Three readers of the evidence", reminder: "Four reviews: Linde (1997), Shang (2005), Mathie (2014) and the NHMRC (2015). They asked different questions and reached different conclusions.", notes: [
      "<b>Linde's own caveat.</b> Even the review most often cited in homeopathy's favour found insufficient evidence for any single condition. All three readers pass over it.",
      "<b>Quality decisions.</b> Which trials count as “high quality” can move a conclusion; ask how each review decided.",
      "<b>What the reviews share.</b> Read in full, they agree more than their headlines do.",
      "<b>The client's question.</b> What a review shows about averages differs from what a person experiences in care.",
    ] },
    c2: { title: "The headline, in 2026", why: "Why it's here: most people meet research through headlines. The skill of this lesson is going behind them.", scenario: "A news site runs the headline: <i>“New study proves homeopathy works!”</i> The article describes a single trial of forty patients.", writePrompt: "What would you check before believing, or dismissing, the headline? Two or three sentences." },
  }), notebook: notebookPart("VI"), examination: examinationPart("VI") },
  data: {
    SECTIONS, REFS, VOCAB, TIMELINE, ANNOT: {}, PLATE_NOTES: [], EXERCISES, READERS, EVID, CASE2, WRITTEN,
    PRINTED: { ...PRINTED_DEFAULT, lecture: ["Linde's 1997 review is the one most often cited in homeopathy's favour. Read both halves of its conclusion.", "Regulation changes: check the current position before advising anyone."], archives: ["For each review, write its question in one line before reading its answer."] },
    QUIZ_ME: [
      { q: "What did Shang and colleagues compare in 2005?", a: "110 homeopathy trials with 110 matched trials of conventional medicine." },
      { q: "State both halves of Linde's 1997 conclusion.", a: "Results not compatible with placebo alone; insufficient evidence of clear efficacy for any single condition." },
      { q: "What did Mathie's 2014 review study?", a: "Placebo-controlled trials of individualised homeopathic treatment." },
      { q: "Name the 1973 Indian law regulating homeopathy.", a: "The Homoeopathy Central Council Act." },
    ],
    SCHOLAR_KB: [
      { k: ["linde", "1997", "meta"], a: "Linde and colleagues (The Lancet, 1997) pooled 89 placebo-controlled trials. Their results were “not compatible” with homeopathy being entirely placebo, but they found “insufficient evidence” of clear efficacy for any single condition. Both halves matter.", c: [4] },
      { k: ["shang", "2005", "lancet", "matched", "conventional"], a: "Shang and colleagues (The Lancet, 2005) compared 110 homeopathy trials with 110 conventional trials. In the larger, higher-quality trials, homeopathy's effects were compatible with placebo; conventional medicine's were not. Critics disputed which trials were selected.", c: [5] },
      { k: ["mathie", "2014", "individualised", "individualized"], a: "Mathie and colleagues (2014) reviewed trials of individualised homeopathy and found that its medicines “may have small, specific treatment effects”, while warning that the low or unclear quality of the evidence called for caution.", c: [6] },
      { k: ["nhmrc", "australia", "2015"], a: "Australia's NHMRC (2015) found no health condition with reliable evidence that homeopathy was effective. Homeopathic organisations disputed its methods.", c: [7] },
      { k: ["proven", "evidence", "work", "works", "effective", "placebo", "client"], a: "Accurately: no review has found reliable evidence that homeopathy is clearly effective for any single condition; the most favourable find at most small effects in evidence of limited quality; and people may value the care for other reasons too. Neither overstate nor dismiss. See Lecture parts IV and V.", c: [4, 5, 6, 7] },
      { k: ["vithoulkas", "science of homeopathy", "alonissos", "1980"], a: "George Vithoulkas (born 1932) revived classical homeopathy with <i>The Science of Homeopathy</i> (1980), taught widely, founded an academy on Alonissos, and received the Right Livelihood Award in 1996.", c: [1] },
      { k: ["sankaran", "sensation", "kingdom", "1991"], a: "Rajan Sankaran (born 1960) developed the sensation method: the patient's core experience, linked to a kingdom of remedies. It has been widely taught and also criticised within homeopathy.", c: [2] },
      { k: ["scholten", "periodic", "elements", "minerals", "1993"], a: "Jan Scholten (born 1951) organised mineral remedies by the periodic table, allowing reasoning toward remedies never proved. Supporters see an organising idea; critics see speculation.", c: [3] },
      { k: ["regulation", "india", "ayush", "nhs", "law", "legal", "eu"], a: "India regulates homeopathy under the Homoeopathy Central Council Act (1973) and the AYUSH ministry (2014). NHS England advised in 2017 against prescribing it in primary care. The EU allows simplified registration of products without proof of efficacy.", c: [8, 9] },
    ],
    SCHOLAR_EXPLAIN: {
      letter: "The letter sets the lesson's two subjects: renewal through new teachers, and the question of evidence.",
      objectives: "Objectives III to V, the reviews, why they differ, and what they can settle, carry the most weight.",
      lecture: "The lecture covers Vithoulkas (I), Sankaran (II) and Scholten (III); the four reviews (IV) and why they differ (V); regulation (VI); and the end of the history (VII).",
      archives: "Read each review's question before its conclusion.",
      laboratory: "The exercises attribute the modern systems, separate a review's question, method and finding, and test what a review can settle.",
      seminar: "Case 1 reads the evidence through three sets of eyes. Case 2 applies the same reading to a headline.",
      notebook: "Your notebook gathers your notes, bookmarks and responses. Review it before the examination.",
      examination: "I can explain the lesson's ideas, but not the examination's questions.",
    },
    SCHOLAR_DOCTRINE: "Sort this lesson's claims into three kinds. <b>Systems:</b> Vithoulkas's, Sankaran's and Scholten's ways of organising practice. <b>Research findings:</b> what the four reviews concluded. <b>Regulation:</b> what governments decided, which reflects evidence and politics together.",
    SCHOLAR_COMPARE: "<b>Linde (1997)</b> asked about homeopathy as a whole against placebo. <b>Shang (2005)</b> compared its trials with conventional ones, restricted to better trials. Different questions, different conclusions, and a shared finding: no clear evidence for any single condition.",
    SCHOLAR_FALLBACK: "I don't have a prepared answer to that in this demonstration. Try asking about Linde, Shang, Mathie, the NHMRC, how to answer a client, Vithoulkas, Sankaran, Scholten, or regulation.",
    SEMINAR_INSIGHT: "Nobody used Linde's own caveat. The review most often cited in homeopathy's favour concluded that there was insufficient evidence for any single condition. Reading a review's own conclusion, not its headline figure, is the discipline.",
    REQUIRE: { keyDoc: { id: "reviews", label: "Open “Four reviews, in their own words”" }, minDocs: 3, plateNotes: 0, reflectionMin: 25 },
    MINW: 120, PASS: 7, NQ: 9,
  },
  exam: { pool: POOL, slots: SLOTS, objectives: OBJ },
});
