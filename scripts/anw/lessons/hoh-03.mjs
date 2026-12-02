/**
 * Lesson III, History of Homeopathy: "Homeopathy's Golden Age".
 * Builds prisma/curriculum/anw/history-of-homeopathy-03.json. Dossier: design/benchmark/lesson-03-dossier.md
 */
import { letterPart, objectivesPart, DEFAULT_PLAN, lecturePart, twocol, archiveDoc, archivesPart, laboratoryPart, seminarPart, notebookPart, examinationPart, SECTIONS, SLOTS, LEVELS, MASTERY, PRINTED_DEFAULT, writeLesson } from "./_build.mjs";

const DEAN = "https://www.jameslindlibrary.org/articles/selective-suppression-by-the-medical-establishment-of-unwelcome-research-findings-the-cholera-treatment-evaluation-by-the-general-board-of-health-london-1854/";

const letter = letterPart([
  "Within thirty years of the essay of 1796, homeopathy had physicians, journals and patients across Germany. Within sixty, it had hospitals in London, colleges in Philadelphia and New York, a national association in the United States older than the American Medical Association, and a following in India. No other new system of medicine in the nineteenth century spread so far, so quickly.",
  "This lesson asks how that happened, and what it can and cannot tell us. A movement's growth is a historical fact. Whether its remedies worked is a different question, and the most famous evidence of the period, the death rates in the London cholera of 1854, turns out to answer it less clearly than either side claimed.",
  "You will find a scandal in this lesson, and it is real: the official report on that epidemic left out the homeopathic hospital's returns. You will also find that the figures themselves could not have settled the matter. Seeing why both are true is the work of this lesson.",
]);

const objectives = objectivesPart([
  "Trace homeopathy's spread between 1830 and 1860 in Germany, Britain, the United States and India.",
  "Explain what happened to the homeopathic returns in the London cholera epidemic of 1854.",
  "Assess what hospital death rates can and cannot show, and why a fair comparison is hard to make.",
  "Describe the professional conflict of the period, including the American Medical Association's code of 1847 and the criticism of Oliver Wendell Holmes.",
  "Explain homeopathy's decline after 1910, and distinguish evidence of popularity from evidence of effect.",
], DEFAULT_PLAN);

const lecture = lecturePart("How homeopathy spread, and what its success shows", [
  { title: "The founder's later years", body: `<p>Hahnemann lived for nearly fifty years after the essay of 1796, and he kept revising his method. From 1821 he practised in Köthen, in Anhalt, under the protection of the Duke; in 1828 he published <i>The Chronic Diseases</i>, with its theory of deep-seated causes he called miasms; and in 1835, after his first wife's death, he married Mélanie d'Hervilly and moved with her to Paris, where he had a large and fashionable practice until his death in 1843 [[D:2]].</p>
  <p>By then the method no longer depended on him. It had pupils, journals and institutions of its own, and they did not always agree with the founder, or with each other [[I:2]].</p>` },
  { title: "Spreading across the world", body: `<p>In Germany, physicians who had studied with Hahnemann founded journals and societies from the 1830s [[I:2]]. In Britain, Frederic Quin, who had met Hahnemann, began practising homeopathy in London in the early 1830s, and founded the British Homoeopathic Society in 1844 [[D:8]]. The London Homoeopathic Hospital was founded in 1849 and opened in Golden Square, Soho, in 1850 [[D:1]].</p>
  <p>In the United States the method arrived in the 1820s, and grew fastest of all. Constantine Hering, the subject of Lesson IV, founded a homeopathic academy at Allentown, Pennsylvania, in 1835, and the Homoeopathic Medical College of Pennsylvania followed in 1848 [[D:8]]. The American Institute of Homoeopathy, founded in 1844, was the first national medical society in the country, three years older than the American Medical Association [[D:8]].</p>
  <p>In India, the Transylvanian physician Johann Martin Honigberger treated Maharaja Ranjit Singh at Lahore in the 1830s; in 1867 the Calcutta physician Mahendralal Sircar declared for homeopathy, at some cost to his standing in orthodox medicine [[I:8]]. India later became the country where homeopathy is most widely practised [[I:8]].</p>` },
  { title: "Cholera", body: `<p>Cholera reached Europe in 1830–32, and it is in cholera that homeopathy made its reputation. Hahnemann published advice on the disease in 1831, recommending camphor in its first stage [[D:2]]. In the London epidemic of 1854, the year of John Snow's Broad Street pump, the London Homoeopathic Hospital gave over its thirty beds to the poor of the district and waived its usual letters of referral [[D:1]].</p>
  <p>The General Board of Health's Medical Council collected returns from the hospitals to compare treatments. The homeopathic hospital sent its returns, which reported a markedly lower death rate than the averages in the report. The Council left them out [[D:1]]. Its stated reason was that including them "would not only compromise the value and utility of their averages of cure", and that "none of these communications have been used in the construction of the report" [[D:1]]. When this became known, the omission was raised in Parliament and became a lasting grievance [[I:1]].</p>`, now: "When a body that collects evidence leaves out what does not suit it, the omission becomes evidence of its own, about the collector rather than about the question." },
  { title: "Reading the cholera figures", body: `<p>Two things are true here.</p>
  <p>The first is that the omission was wrong by the standards the Council itself claimed. It had asked for returns, received them, and set them aside because of what they showed [[I:1]]. A historian today can call that a suppression of unwelcome data.</p>
  <p>The second is that the returns, had they been printed, could not have settled whether homeopathic treatment saved lives [[C:]]. A death rate depends first on who is admitted: at what stage of the disease, how certainly diagnosed as cholera, how old and how weak. A small hospital that waived its admission rules may have taken a very different mix of patients from a large one. Nobody allocated patients by chance between the treatments, and the numbers in a thirty-bed hospital were small [[I:]].</p>
  <p>There is a third point, which historians often make: in 1854 the orthodox treatments for cholera included bleeding, purging and large doses of calomel, a mercury compound. A method that did none of these things may have had better results simply by doing less harm [[I:7]].</p>` },
  { title: "A profession divided", body: `<p>Homeopathy's success brought open conflict. In 1842 the Boston physician and writer Oliver Wendell Holmes lectured on "Homoeopathy and its Kindred Delusions" [[D:5]]. In 1847 the new American Medical Association adopted a code of ethics that forbade its members to consult with practitioners of "exclusive dogmas", a clause aimed squarely at homeopaths [[D:8]].</p>
  <p>Holmes was no simple defender of the orthodox either. In an address of 1860 he said that if most of the materia medica then in use could be sunk in the sea, it would be "all the better for mankind, — and all the worse for the fishes" [[D:5]]. His target there was the overuse of drugs by his own colleagues. Read together, his two attacks make the same demand Hahnemann had made: show that a treatment works [[I:]].</p>` },
  { title: "Why patients came", body: `<p>Why did homeopathy attract so many patients, many of them educated and wealthy? Historians point to several reasons together [[I:7]]. Its doses were gentle where orthodox treatment was often harsh. Its consultations were long and attentive, and asked about the whole patient. It offered a clear, consistent theory at a time when orthodox medicine offered many conflicting ones. And it had prominent supporters, which in the nineteenth century, as now, gave a method credibility.</p>
  <p>None of these reasons is evidence that the remedies themselves acted as homeopaths believed. Each is a reason a sensible person might have chosen homeopathy in 1850 [[I:]]. That distinction, between why people chose a medicine and whether it worked, runs through the rest of this course.</p>`, now: "Popularity is evidence of appeal. It becomes evidence of effect only when the comparison behind it is fair." },
  { title: "Decline", body: `<p>The golden age ended in the early twentieth century. In 1910 Abraham Flexner's report on medical education in the United States and Canada, for the Carnegie Foundation, judged most medical schools by the standards of laboratory science and clinical training; many schools of every kind closed or merged in the years that followed, the homeopathic colleges among them [[D:9]]. Orthodox medicine itself had changed: bleeding had been abandoned, and new sciences of bacteriology and physiology were producing treatments that could be tested [[I:7]].</p>
  <p>Homeopathy survived, especially in Britain, Germany, France and India, and the London Homoeopathic Hospital continued under the National Health Service [[I:8]]. But the period in which it could claim to be a rival to orthodox medicine on equal terms was over.</p>` },
], twocol("The golden age shows", [
  "That homeopathy spread fast and widely, with institutions on three continents.",
  "That the 1854 Medical Council set aside the homeopathic returns because of what they showed.",
  "That patients had sound reasons, in their time, to prefer a gentler method.",
], "It does not show", [
  "That homeopathic treatment lowered cholera deaths; the comparison could not be fair.",
  "That the remedies acted as homeopaths believed; popularity is not a test of effect.",
  "That the decline after 1910 was only the work of opponents; medicine itself had changed.",
]), "In a few sentences: what do you think best explains homeopathy's rapid growth, and what evidence would you want before deciding whether its cholera results were real?");

const archives = archivesPart([
  archiveDoc({ id: "report1854", year: "1854–55", title: "The omitted returns", small: "General Board of Health, Medical Council report on the cholera treatments",
    prov: { source: `The Medical Council's report, as quoted in Dean 2016 [1]. <a href="${DEAN}" target="_blank" rel="noopener">Read the article</a>`, form: "Two sentences of the report, quoted via a peer-reviewed article", status: "Quoted via Dean 2016; the original report is to verify" },
    lookFor: ["The reason the Council gives.", "What the reason assumes about the returns.", "What the Council does not say."],
    body: `<blockquote>None of these communications have been used in the construction of the report … [they] would not only compromise the value and utility of their averages of cure …<cite>Medical Council of the General Board of Health, 1855, as quoted in Dean (2016).</cite></blockquote>
      <p><b>Commentary.</b> The Council does not say the returns were false or badly kept. It says they would spoil its averages. That is a reason about the result, not about the evidence. At the same time, notice that an average across hospitals with different patients is itself a weak instrument; the Council's averages were never a fair test of any treatment, its own included.</p>` }),
  archiveDoc({ id: "holmes", year: "1842 · 1860", title: "Holmes, on both sides", small: "Oliver Wendell Holmes, two addresses",
    prov: { source: "Holmes, <i>Homoeopathy and its Kindred Delusions</i> (1842); “Currents and Counter-Currents in Medical Science” (1860), in <i>Medical Essays</i> [5]", form: "Titles, and a phrase from the 1860 address", status: "Titles confirmed; the exact wording of the 1860 sentence is to verify against the 1860 print" },
    lookFor: ["Whom Holmes criticises in each.", "What the two addresses have in common."],
    body: `<p>In 1842 Holmes attacked homeopathy by name, as one of several "kindred delusions". In 1860, addressing the Massachusetts Medical Society, he turned on his own profession's habit of prescribing too much, and said that sinking most of the drugs then in use would be "all the better for mankind, — and all the worse for the fishes".</p>
      <p><b>Commentary.</b> Holmes is often quoted by one side or the other. Read together, the two addresses are consistent: both demand that a treatment earn its place. That demand is the thread of this whole course.</p>` }),
  archiveDoc({ id: "aih1844", year: "1844 · 1847", title: "Two national societies", small: "The American Institute of Homoeopathy and the American Medical Association",
    prov: { source: "Standard histories of American medicine [8]", form: "Summary by the Academy", status: "Dates from reference works; the 1847 code's wording is to verify" },
    lookFor: ["The order in which the two societies were founded.", "What the 1847 code forbade."],
    body: `<p>The American Institute of Homoeopathy was founded in 1844. The American Medical Association followed in 1847, and its first code of ethics forbade consultation with practitioners whose practice was based on "an exclusive dogma". For decades the clause divided American medicine, and it was used against physicians who consulted with homeopaths.</p>
      <p><b>Commentary.</b> A rule against consultation regulates people, not evidence. It tells us how strongly the profession felt, and how established homeopathy had become; it tells us nothing about whether its remedies worked.</p>` }),
  archiveDoc({ id: "flexner1910", year: "1910", title: "The Flexner Report", small: "Abraham Flexner, <i>Medical Education in the United States and Canada</i>, Carnegie Foundation Bulletin no. 4",
    prov: { source: "Flexner 1910 [9]", form: "Summary by the Academy", status: "Publication confirmed; any quotation is to be taken from the 1910 print" },
    lookFor: ["The standards Flexner applied.", "Which schools they affected."],
    body: `<p>Flexner visited every medical school in the United States and Canada and judged them by the standards of laboratory science, hospital teaching and entrance requirements. His report recommended that many schools close or merge. Over the following years the number of medical schools of every kind fell sharply, and the homeopathic colleges were among those that closed or became conventional schools.</p>
      <p><b>Commentary.</b> The report applied the same standards to all schools; homeopathic and orthodox schools alike closed. Whether those standards were fair to homeopathy is debated, but the decline also had causes within medicine itself.</p>` }),
]);

const EXERCISES = {
  kind: { n: 1, tab: "What kind of evidence?", title: "Popularity, effect or conflict?", lede: "Does each item show the method's <b>popularity</b>, bear on its <b>effectiveness</b>, or show <b>professional conflict</b>?", cats: ["Popularity", "Effectiveness", "Conflict"], items: [
    { s: "The American Institute of Homoeopathy was founded in 1844.", a: 0, w: "An institution shows a following and organisation, not whether the remedies worked." },
    { s: "The AMA's code of 1847 forbade consulting with homeopaths.", a: 2, w: "A rule about people, showing the strength of the conflict." },
    { s: "A hospital reported fewer deaths among its cholera patients.", a: 1, w: "It bears on effectiveness, though weakly: the patients were not comparable." },
    { s: "Homeopathic colleges were founded in Philadelphia and New York.", a: 0, w: "Institutions again: evidence of growth." },
    { s: "Holmes called homeopathy one of several “kindred delusions”.", a: 2, w: "A public attack from within the profession." },
    { s: "A trial allocated patients by chance to two treatments and compared outcomes.", a: 1, w: "This is the kind of comparison that bears most directly on effect." },
    { s: "Prominent and wealthy patients chose homeopathic physicians.", a: 0, w: "Evidence of appeal and standing, not of effect." },
    { s: "The Medical Council left the homeopathic returns out of its report.", a: 2, w: "An act of the conflict; it tells us about the Council more than about the remedies." },
  ] },
  fair: { n: 2, tab: "A fair comparison?", title: "Would it make the cholera comparison fairer?", lede: "Is each point a <b>threat</b> to a fair comparison of death rates, or something that <b>would make it fairer</b>?", cats: ["A threat to fairness", "Would make it fairer"], items: [
    { s: "Patients arrived at different stages of the disease.", a: 0, w: "Stage on admission strongly affects the chance of death." },
    { s: "Patients were allocated by chance between the treatments.", a: 1, w: "Random allocation balances the unknown differences between groups." },
    { s: "One hospital waived its usual admission rules.", a: 0, w: "It changes who is admitted, and so the death rate, before any treatment." },
    { s: "The same diagnostic rule for cholera was used in every hospital.", a: 1, w: "Without it, one hospital's “cholera” may include milder illness." },
    { s: "One hospital had thirty beds and another several hundred.", a: 0, w: "Small numbers make a death rate unstable." },
    { s: "Every case and every outcome was counted, including deaths after discharge.", a: 1, w: "Complete counting prevents a better-looking rate from missing cases." },
    { s: "The people comparing the figures knew which hospital was which, and had a stake in the result.", a: 0, w: "Both sides in 1854 had strong interests in the outcome." },
    { s: "The comparison was planned before the epidemic, not assembled afterwards.", a: 1, w: "Planning in advance protects against choosing comparisons after seeing the results." },
  ] },
  rec: { n: 3, tab: "Record or reading?", title: "Documented event, or interpretation?", lede: "Is each statement a <b>documented event</b>, or an <b>interpretation</b> of events?", cats: ["Documented event", "Interpretation"], items: [
    { s: "The Medical Council left the homeopathic returns out of its 1855 report.", a: 0, w: "Documented, and acknowledged in the report itself." },
    { s: "The Council left them out to hide homeopathy's success.", a: 1, w: "An interpretation of its motive. Its stated reason was its averages." },
    { s: "Flexner's report was published in 1910.", a: 0, w: "A documented publication." },
    { s: "Flexner's report destroyed American homeopathy.", a: 1, w: "An interpretation; other causes were at work." },
    { s: "Orthodox cholera treatment in 1854 included bleeding and calomel.", a: 0, w: "Documented practice of the time." },
    { s: "Homeopathy's better results came from avoiding harmful treatments.", a: 1, w: "A plausible interpretation, often made by historians; it cannot be proved from the returns." },
    { s: "The AMA adopted a code of ethics in 1847.", a: 0, w: "Documented." },
  ] },
};

const READERS = [
  { who: "A homeopath, 1855", says: "Our returns proved our treatment saved lives, and the Council buried them because they did.", uses: [0, 1], note: "Leans on the reported death rate and on the omission. Leaves aside whether the patients could be compared." },
  { who: "A member of the Council, 1855", says: "Returns from a small, irregular hospital, with patients nobody could compare, would only have spoiled our averages.", uses: [2, 3], note: "Leans on the stated reason and on the differences between patients. Leaves aside that its own averages had the same weakness." },
  { who: "A historian, today", says: "A real act of suppression, and a comparison that could never have settled the question. Both are true.", uses: [1, 3], note: "Separates the conduct of the Council from the strength of the evidence." },
];
const EVID = ["The hospital's reported lower death rate", "The Council left the returns out", "The Council's stated reason: its averages", "Patients differed in stage and diagnosis", "The hospital waived its admission rules for the district's poor"];
const CASE2 = {
  q: "Which question best applies this lesson to the clinic's claim?",
  o: ["Who was counted, compared with whom, and how was improvement measured?", "How many patients does the clinic treat each year?", "Is the clinic's founder qualified?", "Do the patients recommend the clinic to their friends?"], a: 0,
  w: "A rate means little until you know who is in it and what it is compared with. The cholera returns of 1854 and a clinic's satisfaction figure share the same weakness: the people counted may differ from those in any comparison, and the measure may favour the result. Size, qualifications and recommendations are signs of standing, not of effect.",
};

const POOL = [
  { id: "q1", kind: "Recall", q: "In which year was the American Institute of Homoeopathy founded?", o: ["1844", "1847", "1835", "1910"], w: "1844, three years before the American Medical Association (1847)." },
  { id: "q2", kind: "Recall", q: "Where did the London Homoeopathic Hospital open in 1850?", o: ["Golden Square, Soho", "Broad Street, Soho", "Great Ormond Street", "Harley Street"], w: "Golden Square. Broad Street was the site of John Snow's pump in the same epidemic." },
  { id: "q14", kind: "Recall", q: "Whose report of 1910 on medical education was followed by the closure of many medical schools, homeopathic colleges among them?", o: ["Abraham Flexner's", "Oliver Wendell Holmes's", "William Osler's", "John Snow's"], w: "Flexner's report for the Carnegie Foundation, 1910." },
  { id: "q3", kind: "Conceptual", q: "Why could the 1854 cholera returns not settle whether homeopathic treatment saved lives?", o: ["The hospitals' patients could not be compared: stage, diagnosis and numbers differed, and nobody was allocated by chance", "The returns were lost in a fire before anyone read them", "Cholera was not yet known to be a disease", "Homeopaths treated no cholera patients in 1854"], w: "A fair comparison needs comparable patients; these returns could not provide them." },
  { id: "q4", kind: "Conceptual", q: "What reason did the Medical Council give for leaving out the homeopathic returns?", o: ["They would compromise the value and utility of its averages of cure", "They had arrived after the deadline", "They were written in German", "They had been shown to be forged"], w: "In its own words, the returns “would not only compromise the value and utility of their averages of cure”." },
  { id: "q16", kind: "Conceptual", q: "Which explanation of homeopathy's better reported results in 1854 do historians often offer?", o: ["It avoided harmful treatments such as bleeding and calomel", "Its remedies killed the cholera organism", "Its patients were all wealthy", "Its physicians were better trained"], w: "Doing less harm is a plausible explanation that the returns cannot prove or disprove." },
  { id: "q5", kind: "Interpretation of a source", src: "“… would not only compromise the value and utility of their averages of cure …”", q: "What does this phrase reveal about the Council's reasoning?", o: ["It judged the returns by their effect on its results, not by their reliability", "It had found errors in the homeopathic records", "It doubted that the patients had cholera", "It planned to publish the returns separately"], w: "The objection is to what the figures would do to the averages, which is a reason about the result." },
  { id: "q6", kind: "Interpretation of a source", src: "“… all the better for mankind, — and all the worse for the fishes.” (Holmes, 1860)", q: "Whom was Holmes criticising in this line?", o: ["His own profession, for prescribing too many drugs", "Homeopaths, for their small doses", "Fishermen, for polluting the sea", "Patients, for demanding medicine"], w: "The 1860 address criticised orthodox overprescribing; his attack on homeopathy came in 1842." },
  { id: "q7", kind: "Comparative reasoning", q: "How do Holmes's addresses of 1842 and 1860 relate to each other?", o: ["Both demand that a treatment earn its place; one targets homeopathy, the other orthodox overprescribing", "The second retracts the first", "Both defend orthodox practice without criticism", "Both were written by homeopaths"], w: "Read together, they apply one standard to both sides." },
  { id: "q8", kind: "Comparative reasoning", q: "How does a rule against consultation, like the AMA's in 1847, differ from a comparison of outcomes?", o: ["The rule regulates people; only a comparison of outcomes bears on whether a treatment works", "Both are tests of effectiveness", "The rule was a form of clinical trial", "A comparison of outcomes regulates who may practise"], w: "Professional rules show conflict and standing, not effect." },
  { id: "q9", kind: "Historical judgement", q: "Which statement about the 1854 episode is most defensible?", o: ["The Council suppressed returns it had requested, and those returns could not have settled the question anyway", "The returns proved that homeopathy cures cholera", "The Council was right because the returns were fraudulent", "Nothing was left out of the report"], w: "Both the suppression and the weakness of the comparison are true." },
  { id: "q13", kind: "Historical judgement", q: "What best explains homeopathy's decline in the United States after 1910?", o: ["New standards for medical education, applied to all schools, together with changes in orthodox medicine itself", "A law banning homeopathy in 1910", "The death of Hahnemann", "The cholera epidemic of 1854"], w: "Flexner's standards and the transformation of medicine worked together." },
  { id: "q10", kind: "Then and now", q: "A treatment is popular with many satisfied patients. What does this show on its own?", o: ["That it appeals to patients; not that it works better than an alternative", "That it is effective", "That it is safe in every case", "That it has been tested by trial"], w: "Popularity is evidence of appeal; effect needs a fair comparison." },
  { id: "q11", kind: "Case analysis", q: "A clinic reports that “95% of our patients improved”. Which question matters most?", o: ["Who was counted, compared with whom, and how improvement was measured", "How long the clinic has been open", "Whether the founder has a degree", "How many reviews it has online"], w: "The same questions decide what the 1854 returns could show." },
  { id: "q12", kind: "Sequence", type: "order", q: "Put these events in chronological order, earliest first.", o: ["The American Institute of Homoeopathy is founded", "The American Medical Association is founded", "The London cholera epidemic and the Golden Square returns", "The Flexner Report"], w: "1844, 1847, 1854, 1910." },
  { id: "q15", kind: "Vocabulary", q: "“Calomel”, a standard treatment in 1854, was:", o: ["A mercury compound given as a purgative", "A homeopathic remedy made from camphor", "A method of bloodletting", "A disinfectant for drinking water"], w: "Calomel (mercurous chloride) was widely given as a purge, and could poison." },
];
const OBJ = { q1: [1, 4], q2: [1, 2], q14: [5], q3: [3], q4: [2], q16: [3], q5: [2, 3], q6: [4], q7: [4], q8: [4, 5], q9: [2, 3], q13: [5], q10: [5], q11: [3, 5], q12: [1, 4, 5], q15: [3] };

const WRITTEN = {
  q: "In 150 to 250 words, explain what happened to the homeopathic returns in the 1854 cholera epidemic, and why those returns could not, on their own, show whether homeopathic treatment saved lives.",
  levels: LEVELS,
  rubric: [
    ["Accuracy", ["States the facts of the omission and the Council's stated reason correctly, with the source.", "The main facts correct; one detail missing.", "Partly correct; the reason or the events confused.", "The facts are largely missing or wrong."]],
    ["Fair comparison", ["Names several specific threats (selection, stage, diagnosis, numbers, allocation) and explains each.", "Names some threats with explanation.", "Mentions that comparison is hard, without saying why.", "Treats the figures as proof either way."]],
    ["Two truths", ["Holds the suppression and the weakness of the evidence together, without letting one cancel the other.", "Recognises both.", "Emphasises one and neglects the other.", "Sees only one side."]],
    ["Judgement", ["Reaches a balanced, well-argued conclusion.", "Reaches a balanced conclusion.", "The conclusion is one-sided or simply asserted.", "No conclusion."]],
  ],
  standard: MASTERY,
};

const REFS = [null,
  { t: "Dean, M. E. “Selective suppression by the medical establishment of unwelcome research findings: the cholera treatment evaluation by the General Board of Health, London 1854.” <i>Journal of the Royal Society of Medicine</i> 109 (2016): 200–205.", s: "Peer-reviewed history · read via the James Lind Library" },
  { t: "Haehl, R. <i>Samuel Hahnemann: His Life and Work</i>. 2 vols. London, 1922.", s: "Biography" },
  { t: "Hahnemann, S. <i>Die chronischen Krankheiten</i>. Dresden and Leipzig: Arnold, 1828.", s: "Primary" },
  { t: "Leary, B. “Cholera 1854: update.” <i>British Homoeopathic Journal</i> 83 (1994): 117–121.", s: "Homeopathic history · to read" },
  { t: "Holmes, O. W. <i>Homoeopathy and its Kindred Delusions</i> (Boston, 1842); “Currents and Counter-Currents in Medical Science” (1860), in <i>Medical Essays, 1842–1882</i>.", s: "Primary · titles confirmed" },
  { t: "Coulter, H. L. <i>Divided Legacy</i>, vol. 3. Washington, 1973.", s: "History of American homeopathy · to read" },
  { t: "Porter, R. <i>The Greatest Benefit to Mankind</i>. London, 1997.", s: "History of medicine" },
  { t: "Kaufman, M. <i>Homeopathy in America: The Rise and Fall of a Medical Heresy</i>. Baltimore: Johns Hopkins University Press, 1971.", s: "Scholarly history" },
  { t: "Flexner, A. <i>Medical Education in the United States and Canada</i>. Carnegie Foundation, Bulletin no. 4. New York, 1910.", s: "Primary" },
];

const VOCAB = {
  miasm: ["Miasm", "In Hahnemann's later theory (1828), a deep-seated cause underlying chronic disease. Lesson-level detail comes later in the programme."],
  returns: ["Returns", "Reports of cases and outcomes sent by hospitals to an authority."],
  calomel: ["Calomel", "Mercurous chloride, a mercury compound widely given as a purge in the nineteenth century; it could poison."],
  consultation: ["Consultation clause", "The rule in the American Medical Association's 1847 code forbidding members to consult with practitioners of “an exclusive dogma”."],
  allocation: ["Random allocation", "Assigning patients to treatments by chance, so that unknown differences between them are balanced."],
};

const TIMELINE = [
  { y: "1821", t: "Köthen", d: "Hahnemann practises in Köthen under the Duke's protection.", ev: "D", ref: 2, at: "p1" },
  { y: "1828", t: "The Chronic Diseases", d: "His theory of miasms.", ev: "D", ref: 3, at: "p1" },
  { y: "1831", t: "Cholera in Europe", d: "Hahnemann advises camphor in its first stage.", ev: "D", ref: 2, at: "p3" },
  { y: "1835", t: "Paris", d: "Hahnemann marries Mélanie d'Hervilly and moves to Paris.", ev: "D", ref: 2, at: "p1" },
  { y: "1842", t: "Holmes's lectures", d: "“Homoeopathy and its Kindred Delusions”.", ev: "D", ref: 5, at: "p5" },
  { y: "1843", t: "Hahnemann dies", d: "In Paris, aged eighty-eight.", ev: "D", ref: 2, at: "p1" },
  { y: "1844", t: "Two societies", d: "The American Institute of Homoeopathy; the British Homoeopathic Society.", ev: "D", ref: 8, at: "p2" },
  { y: "1847", t: "The AMA's code", d: "Consultation with homeopaths forbidden.", ev: "D", ref: 8, at: "p5" },
  { y: "1850", t: "Golden Square", d: "The London Homoeopathic Hospital opens.", ev: "D", ref: 1, at: "p2" },
  { y: "1854", t: "Cholera in London", d: "The homeopathic returns are left out of the official report.", ev: "D", ref: 1, at: "p3", key: true },
  { y: "1867", t: "Sircar in Calcutta", d: "Mahendralal Sircar declares for homeopathy.", ev: "I", ref: 8, at: "p2" },
  { y: "1910", t: "Flexner", d: "The report on medical education.", ev: "D", ref: 9, at: "p7" },
];

writeLesson("history-of-homeopathy-03.json", {
  meta: { courseLabel: "Course 301.1", lessonNo: "III", school: "School of Homeopathic Studies", title: "Homeopathy's Golden Age", subtitle: "How a new medicine spread, and what its successes really show", plateCaption: "This lesson's plate", mastheadAlt: "Woodcut portrait of Samuel Hahnemann, Světozor, 1835 (public domain)" },
  assets: { masthead: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", hahnemann: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg", plate: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg" },
  sections: { letter, objectives, lecture, archives, laboratory: laboratoryPart(EXERCISES), seminar: seminarPart({
    intro: "Numbers feel like the end of an argument. In history they are usually the start of one. These cases train one skill: asking who was counted, and compared with whom, before deciding what a figure shows.",
    c1: { title: "Three readers of the 1854 returns", reminder: "In 1854 the London Homoeopathic Hospital sent cholera returns showing a lower death rate. The Board of Health's Medical Council left them out of its report, saying they would compromise its averages.", notes: [
      "<b>Who was admitted.</b> The hospital waived its admission rules for the district's poor; the mix of patients decides a death rate before any treatment. All three readers pass over it.",
      "<b>The orthodox treatments.</b> Bleeding, purging and calomel may have raised deaths elsewhere; a gentler method could look better by doing less harm.",
      "<b>The Council's own averages.</b> They suffered from the same weakness as the returns it rejected.",
      "<b>What a fair test would have needed.</b> Agreed diagnosis, complete counting, comparable patients, and ideally allocation by chance.",
    ] },
    c2: { title: "The satisfaction figure, in 2026", why: "Why it's here: a clinic's percentage and the 1854 returns raise the same question. Who was counted, and compared with whom?", scenario: "A wellness clinic's website says: <i>“95% of our patients report feeling better after their first month.”</i> The figure is printed in large type above the booking button.", writePrompt: "What would you need to know before the figure meant anything? Two or three sentences." },
  }), notebook: notebookPart("III"), examination: examinationPart("III") },
  data: {
    SECTIONS, REFS, VOCAB, TIMELINE, ANNOT: {}, PLATE_NOTES: [], EXERCISES, READERS, EVID, CASE2, WRITTEN,
    PRINTED: { ...PRINTED_DEFAULT, lecture: ["Snow's map of the Broad Street pump dates from the same epidemic.", "Hahnemann was eighty when he moved to Paris."], archives: ["Read what each source says it is doing, then what it actually does."] },
    QUIZ_ME: [
      { q: "In which year was the London Homoeopathic Hospital founded, and where did it open?", a: "Founded in 1849; opened in Golden Square, Soho, in 1850." },
      { q: "What did the AMA's 1847 code forbid?", a: "Consultation with practitioners of “an exclusive dogma”, aimed at homeopaths." },
      { q: "Name two reasons the 1854 returns could not settle the question.", a: "Any two of: patients at different stages; differing diagnosis; small numbers; no allocation by chance; different admission rules." },
      { q: "What did Flexner's report of 1910 judge?", a: "Medical education in the United States and Canada, by the standards of laboratory science and clinical teaching." },
    ],
    SCHOLAR_KB: [
      { k: ["1854", "cholera", "returns", "omitted", "suppress", "golden square", "board of health", "council"], a: "In the London cholera of 1854 the London Homoeopathic Hospital sent returns showing a lower death rate. The Medical Council left them out of its report, saying they would compromise its averages of cure. The omission was wrong by the Council's own standards; and the returns could not have settled the question, because the patients could not be fairly compared. See Lecture parts III and IV.", c: [1] },
      { k: ["fair", "compare", "comparison", "death rate", "statistics", "figures", "selection"], a: "A death rate depends first on who is admitted: stage of illness, diagnosis, age and numbers. Without comparable patients, and ideally allocation by chance, two hospitals' rates cannot show which treatment was better. See the exercise “A fair comparison?”.", c: [1] },
      { k: ["holmes", "fishes", "delusions", "1842", "1860"], a: "Holmes attacked homeopathy in 1842 (“Homoeopathy and its Kindred Delusions”) and his own profession's overprescribing in 1860 (“all the worse for the fishes”). Both demand that a treatment earn its place.", c: [5] },
      { k: ["ama", "1847", "consultation", "aih", "1844", "institute"], a: "The American Institute of Homoeopathy was founded in 1844; the American Medical Association in 1847, with a code forbidding consultation with practitioners of “an exclusive dogma”. The rule regulated people, not evidence.", c: [8] },
      { k: ["flexner", "1910", "decline", "closed", "colleges"], a: "Flexner's report of 1910 applied laboratory and clinical standards to all medical schools; many closed or merged, homeopathic colleges among them. Orthodox medicine was also changing, which removed one of homeopathy's advantages.", c: [9, 7] },
      { k: ["why", "popular", "patients", "appeal", "attract"], a: "Historians point to gentle doses, long and attentive consultations, a consistent theory, and prominent supporters. Each is a reason a sensible person might have chosen homeopathy; none is evidence that the remedies worked as believed.", c: [7] },
      { k: ["india", "honigberger", "sircar", "calcutta", "lahore"], a: "Honigberger treated Maharaja Ranjit Singh at Lahore in the 1830s; Mahendralal Sircar declared for homeopathy in Calcutta in 1867. India later became the country where homeopathy is most widely practised.", c: [8] },
    ],
    SCHOLAR_EXPLAIN: {
      letter: "The letter sets the lesson's question: how did homeopathy spread so fast, and what do its successes really show?",
      objectives: "Objectives II and III, the cholera returns and fair comparison, carry the most weight.",
      lecture: "The lecture moves from Hahnemann's last years (I) and the spread of the method (II), through cholera (III) and how to read its figures (IV), to conflict (V), patients' reasons (VI) and decline (VII).",
      archives: "Read the Council's stated reason closely: it is a reason about the result, not about the evidence.",
      laboratory: "The exercises separate popularity, effect and conflict; threats to a fair comparison; and documented events from interpretations.",
      seminar: "Case 1 reads the 1854 returns through three sets of eyes. Case 2 applies the same questions to a modern satisfaction figure.",
      notebook: "Your notebook gathers your notes, bookmarks and responses. Review it before the examination.",
      examination: "I can explain the lesson's ideas, but not the examination's questions.",
    },
    SCHOLAR_DOCTRINE: "Sort this lesson's claims into three kinds. <b>Facts of growth:</b> societies, hospitals and colleges, which are well documented. <b>Facts of conflict:</b> the omitted returns, the AMA's code, Holmes's attacks. <b>Claims about effect:</b> whether the remedies saved lives, which the evidence of the period cannot settle.",
    SCHOLAR_COMPARE: "<b>The Medical Council</b> set aside returns that would have spoiled its averages. <b>The homeopaths</b> treated the same returns as proof. Neither had a comparison that could show which treatment was better. Compare Lecture parts III and IV.",
    SCHOLAR_FALLBACK: "I don't have a prepared answer to that in this demonstration. Try asking about the 1854 cholera returns, fair comparison, Holmes, the AMA's code, Flexner, why patients chose homeopathy, or India.",
    SEMINAR_INSIGHT: "Nobody asked who the patients were. The hospital waived its admission rules and took in the district's poor; whom a hospital admits decides its death rate before any treatment is given.",
    REQUIRE: { keyDoc: { id: "report1854", label: "Open the 1854 report on the omitted returns" }, minDocs: 3, plateNotes: 0, reflectionMin: 25 },
    MINW: 120, PASS: 7, NQ: 9,
  },
  exam: { pool: POOL, slots: SLOTS, objectives: OBJ },
});
