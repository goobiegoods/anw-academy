/**
 * Lesson I, History of Homeopathy: "Hahnemann's Dissatisfaction".
 * Builds prisma/curriculum/anw/history-of-homeopathy-01.json (format anw-lesson/1).
 *   node scripts/anw/lessons/hoh-01.mjs
 * Research and verification status: design/benchmark/lesson-01-dossier.md
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", "..", "..");
const P1808 = "https://www.digitale-sammlungen.de/en/view/bsb10084575?page=95";

/* ---------------- Parts ---------------- */
const letter = `<div class="sechead"><span class="typed">The Professor's Letter</span></div>
  <h2 class="sr" id="h-letter">The Professor's Letter</h2>
  <p class="salute">Dear Student,</p>
  <p class="lead">Every medical tradition has a beginning. Homeopathy's begins not with the discovery of a remedy, but with a physician's growing dissatisfaction with the medicine of his time. To understand Samuel Hahnemann, we must first enter the world in which he practised — a world in which medical authority was considerable, yet the means of treating disease were often limited and dangerous. It is here, at the intersection of observation, conscience and intellectual curiosity, that our study begins.</p>
  <p>Hahnemann was born in 1755 in Meissen, in Saxony, the son of a painter at the porcelain manufactory. He studied medicine at Leipzig and Vienna and took his degree at Erlangen in 1779. Over the following decade he practised in a succession of small towns, and supported himself increasingly by translating chemical and medical books from English, French and Italian. By the late 1780s he had come to doubt that the treatments he had been taught (bloodletting, purging, and compound prescriptions of uncertain action) did his patients more good than harm. He withdrew from practice and lived by his pen.</p>
  <p>In this lesson we follow that decision. We shall look at the medicine he rejected and the reasons he gave for rejecting it, and we shall find that some of the most respected physicians of his day shared his doubts. The death of the Emperor Leopold II in 1792, after repeated bleeding, will serve as our case: it shows the treatment Hahnemann criticised, and the public argument he entered when he said so in print.</p>
  <p>Our main witness is Hahnemann himself, in a letter he published in 1808. A witness who explains his own past is valuable and partial at once, and learning to read him well is the skill this lesson asks of you.</p>
  <p class="sign">With every good wish for your studies,<span>Orel · Founder, Academy of Natural Wellness</span></p>
  <div class="sentinel" data-for="letter"></div>`;

const objectives = `<div class="sechead"><span class="typed">Learning Objectives</span></div>
  <h2 class="st" id="h-obj">What you will be able to do</h2>
  <p>By the end of this lesson you should be able to:</p>
  <ol class="obj">
    <li>Describe the medicine Hahnemann rejected in the 1780s: its treatments, and the systems that justified them.</li>
    <li>Give Hahnemann's own reasons for leaving practice, from his letter of 1808, and say what kind of source that letter is.</li>
    <li>Explain the controversy over the treatment of the Emperor Leopold II in 1792, and what Hahnemann objected to.</li>
    <li>Place the stages of Hahnemann's early career in order, from Meissen to the translator's desk.</li>
    <li>Distinguish a person's own account of events from facts that other evidence confirms.</li>
  </ol>
  <div class="panel">
    <h4>How the lesson is arranged</h4>
    <table class="plan"><tbody>
      <tr><td>The Professor's Letter and these objectives</td><td>10 min</td></tr>
      <tr><td>The Lecture, in seven parts (and the filmed lecture, when available)</td><td>40 min</td></tr>
      <tr><td>Academy Archives: the documents</td><td>25 min</td></tr>
      <tr><td>Study Laboratory: practice exercises, not graded</td><td>25 min</td></tr>
      <tr><td>Case Seminar</td><td>20 min</td></tr>
      <tr><td>The Examination: nine questions, and a written answer for your mentor</td><td>40 min</td></tr>
    </tbody></table>
  </div>
  <p>Five marks beside a statement tell you what kind of claim it is. [[D:]] <b>Documented</b>: a primary source records it, which shows that it was said, not that it was true. [[R:]] <b>Research</b>: supported by identifiable research. [[T:]] <b>Tradition</b>: handed down, not recorded at the time. [[I:]] <b>Interpretation</b>: a historian's reading. [[C:]] <b>Contested</b>: the evidence is disputed or incomplete. Select a mark to see its source. Words with a dotted underline open a short definition.</p>
  <div class="sentinel" data-for="objectives"></div>`;

const lecture = `<div class="sechead"><span class="typed">The Lecture</span></div>
  <h2 class="st" id="h-lec">Why a physician stopped practising</h2>
  <div class="video" role="img" aria-label="Placeholder for the filmed lecture">
    <div><div class="play" aria-hidden="true"><svg width="22" height="24" viewBox="0 0 22 24"><path d="M3 2l17 10L3 22z" fill="none" stroke="#d8bd84" stroke-width="1.6"/></svg></div>
    <p>The filmed lecture is in production.</p>
    <small>About 20 minutes · with captions and transcript · the written lecture below is complete</small></div>
  </div>
  <p class="ed">The written lecture is the authoritative text. The film follows its structure.</p>

  <h3 id="p1"><span class="num">I</span>A physician's education</h3>
  <p>Samuel Hahnemann was born at Meissen in Saxony in 1755, the son of a painter at the porcelain manufactory [[D:2]]. He went to Leipzig to study medicine in 1775, moved to Vienna in 1777 to gain clinical experience under Joseph von Quarin, and then spent nearly two years in Hermannstadt in Transylvania as physician and librarian to Baron von Brukenthal [[D:2]]. He took his doctorate at Erlangen in 1779 [[D:2]].</p>
  <p>The education was a good one by the standards of the day. Quarin was a leading Viennese physician, and Hahnemann later named him among the authorities whose methods he had followed in practice [[D:1]]. Hahnemann was also a gifted linguist: his translations from English, French and Italian would later support his family [[D:2]].</p>

  <h3 id="p2"><span class="num">II</span>Medicine in the 1780s</h3>
  <p>A physician of the 1780s inherited two things: a range of treatments, and a choice of {{system|systems}} to explain them. The treatments were old. {{venesection|Bloodletting}}, purging with {{aperient|aperients}} and clysters, sweating, blistering, and {{polypharmacy|compound prescriptions}} of many ingredients were standard practice across Europe [[I:7]]. The systems were newer. Boerhaave in Leiden, Cullen in Edinburgh and, from the 1780s, John Brown each offered a general theory of disease from which treatment could be reasoned [[I:7]].</p>
  <p>The weakness Hahnemann came to see was in the link between the two. A theory told the physician what a disease was; a {{materia|materia medica}} told him what each medicine was believed to do. But the effects of most medicines had never been observed systematically, and the definitions of disease differed from one system to the next [[D:1]]. Treatment was reasoned from theory, not tested against outcome.</p>
  <p>Haehl, Hahnemann's biographer, quotes him summing up ordinary German practice around 1790 as a circle of "lowering drinks, weakening diet, blood cleansing and everlasting aperients and clysters" [[D:2]].</p>

  <h3 id="p3"><span class="num">III</span>Leaving the bedside</h3>
  <p>Our fullest account of why Hahnemann stopped practising is his own. In 1808 he published, in the <i>Allgemeiner Anzeiger der Deutschen</i>, an extract of a letter "to a physician of high rank, on the most necessary rebirth of medicine" [[D:1]]. He writes that he had left "the ordinary path in medicine" eighteen years earlier, that is, around 1790 [[D:1]].</p>
  <p>His reason, as he gives it, is one of conscience. To treat unknown states of illness in his "suffering brothers" with medicines whose effects were equally unknown, he writes, might easily turn life into death or create new and chronic complaints. "To become in this way a murderer or a worsener of the life of my fellow men was for me the most terrible thought" [[D:1]]. So, he says, in the first years of his marriage he gave up practice almost entirely and occupied himself with chemistry and writing [[D:1]].</p>
  <p>Then his own children fell ill, and the scruple turned the other way: he could not help them with any certainty either [[D:1]]. He had, he says, learned the failures of the ordinary methods "in an eight-year practice", following the best authorities: Sydenham and Friedrich Hoffmann, Boerhaave and Gaubius, Stoll, Quarin, Cullen and de Haen [[D:1]]. The rejection, in other words, was of the best medicine of his time, not of its worst practitioners.</p>
  <p class="now"><span>In our time</span>When someone explains why they left a profession, they usually tell the story as it looks from where they now stand. That makes their account indispensable, and also something to be read with care.</p>

  <h3 id="p4"><span class="num">IV</span>Reading the letter as a source</h3>
  <p>The letter of 1808 is a primary source, and a precious one. It is also a particular kind of source: a retrospective account, written eighteen years after the decision it describes, by a man who had since founded a new method of medicine and was arguing for it in public [[I:]].</p>
  <p>Three things follow. First, it tells us reliably how Hahnemann wished his decision to be understood in 1808. Second, it is a strong witness to his state of mind, and to the medicine he believed he was rejecting, because he names it so precisely. Third, it cannot by itself establish exactly when, or how completely, he withdrew from practice. For that a historian looks for other records: appointments, addresses, accounts, letters by others [[I:4]].</p>
  <p>None of this makes the letter suspect. It makes it a document with a purpose, as nearly every document is. Reading for purpose is not distrust; it is attention.</p>

  <h3 id="p5"><span class="num">V</span>A case in public: Leopold II, 1792</h3>
  <p>On 1 March 1792 the Emperor Leopold II died suddenly in Vienna, two years into his reign. A bulletin of his illness was published to quiet rumours. It recorded that his physician-in-ordinary, Lagusius (Johann Georg Hasenöhrl), had found a high fever and a distended abdomen, and had treated him by {{venesection|venesection}}, repeating it when the first brought no relief [[D:2]].</p>
  <p>On 31 March, in the <i>Anzeiger</i> published at Gotha, Hahnemann attacked the bulletin under his own name [[D:3]]. His objection was not to medicine as such but to reasoning: on what principle, he asked, does one order a second bleeding when the first has failed, then a third and a fourth within twenty-four hours, in a patient already weakened by illness? "Science pales before this!" [[D:2]]. He also asked what had shown the fever to be "rheumatic", and why no specific diagnosis was given that would have justified such bleeding [[D:2]].</p>
  <p>Notice what the article could and could not show. It showed that the treatment was given without a stated rationale for repeating it. It could not show that the bleeding caused the Emperor's death; the bulletin alone does not allow that conclusion [[I:]]. The exchange that followed with the court physicians was public and sharp, and it made Hahnemann's name as a critic [[I:4]].</p>

  <h3 id="p6"><span class="num">VI</span>From dissatisfaction to inquiry</h3>
  <p>What Hahnemann did with his doubt matters as much as the doubt itself. He did not simply turn away from medicine. In 1790, translating Cullen's <i>Treatise of the Materia Medica</i>, he tested one of Cullen's explanations against a fact and against an experiment on himself; that footnote is the subject of Lesson II [[D:5]].</p>
  <p>In the essays of the following years he kept returning to the question of certainty. The very title of one, from 1797, states it: "Are the obstacles to certainty and simplicity in practical medicine insurmountable?" [[D:6]]. He also wrote critical remarks on John Brown's system, and in 1805 a short work, "Aesculapius in the Balance", on the state of medicine [[D:6]].</p>
  <p>The dissatisfaction of the 1780s became, in other words, a research question: how can the effects of medicines be known, rather than supposed?</p>

  <h3 id="p7"><span class="num">VII</span>Was he right?</h3>
  <p>On the central point of his complaint, later medicine came to agree with him. In 1835 the Paris physician Pierre Louis used careful counts of patients to show that bloodletting did far less for pneumonia and other inflammations than physicians believed [[R:8]]. Over the nineteenth century, routine bloodletting was largely abandoned. The method that settled the question, comparing outcomes in groups of patients, was not Hahnemann's; but the demand behind it, that treatments be shown to work rather than reasoned to work, was one he had pressed half a century earlier [[I:]].</p>
  <div class="twocol">
    <div class="yes"><h4>His critique established</h4><ul>
      <li>That the effects of the medicines in use were largely unknown, and that treatment was reasoned from theory.</li>
      <li>That the repeated bleeding of Leopold II was given without any stated rationale.</li>
      <li>That a physician could reject the best authorities of his day on grounds of conscience and evidence.</li></ul></div>
    <div class="no"><h4>It did not establish</h4><ul>
      <li>That the bleeding killed the Emperor.</li>
      <li>Exactly when, or how completely, he gave up practice; that rests largely on his own later account.</li>
      <li>That the method he went on to found was the right answer to the question he asked. That is the subject of the lessons that follow.</li></ul></div>
  </div>
  <p class="now"><span>In our time</span>Asking how we know a treatment works, rather than why it ought to, remains the most important question in medicine. It is a question to put to every tradition, this one included.</p>
  <div class="panel">
    <h4>Your reflection</h4>
    <label for="refl-lecture" class="sr">Your reflection on the lecture</label>
    <p style="font-size:17px;margin:0 0 8px">In a few sentences: what do you find most convincing in Hahnemann's account of why he left practice, and what would you want to check before accepting it?</p>
    <textarea id="refl-lecture" data-reflect="lecture"></textarea><span class="saved" data-saved="lecture"></span>
  </div>
  <div class="sentinel" data-for="lecture"></div>`;

const doc = (id, yr, title, small, body) => `
  <div class="doc" data-doc="${id}"><button aria-expanded="false"><span class="yr">${yr}</span><span class="dt">${title}<small>${small}</small></span><span class="chev" aria-hidden="true">›</span></button>
    <div class="body" hidden>${body}
    </div></div>`;

const archives = `<div class="sechead"><span class="typed">Academy Archives</span></div>
  <h2 class="st" id="h-arc">The documents</h2>
  <p>Each item carries its provenance: where it comes from, its status, and what you may do with it. Open each in turn. "What to look for" tells you what the document can teach you; the commentary follows the text, so read the text first.</p>
${doc("letter1808", "1808", "Why he left practice", "Hahnemann, letter “to a physician of high rank”, <i>Allgemeiner Anzeiger der Deutschen</i>", `
      <dl class="prov"><dt>Source</dt><dd>Hahnemann 1808 [1], reprinted in <i>Kleine medicinische Schriften</i> (1829), vol. 1, pp. 79–81 [6]. <a href="${P1808}" target="_blank" rel="noopener">See the page</a></dd><dt>Form here</dt><dd>German extract, with the Academy's translation</dd><dt>Status</dt><dd>Checked against the 1829 reprint (Bavarian State Library, Med.g. 205 t-1). The 1808 newspaper itself is still to be compared. Public domain; the library's scan is linked, not reproduced.</dd></dl>
      <p><b>What to look for</b></p>
      <ul class="look"><li>The reason he gives, and the words he chooses for it.</li><li>What he says he did instead of practising.</li><li>Which authorities he says he followed.</li><li>When the letter was written, and what he had done by then.</li></ul>
      <p style="font-size:16px;color:var(--muted)">Select a highlighted phrase for a note on it.</p>
      <div class="de" lang="de">Ich bin seit 18 Jahren von dem gewöhnlichen Wege in der Heilkunde abgegangen. «piaculum|Es war mir ein Piaculum, so fort mit unsern Büchern bei Behandlung der Kranken im Finstern zu tappen», … ich machte mir ein empfindliches Gewissen daraus, unbekannte Krankheitszustände bei «brothers|meinen leidenden Brüdern» mit diesen unbekannten Arzneien zu behandeln, … «murderer|Auf diese Art ein Mörder oder Verschlimmerer des Lebens meiner Menschenbrüder zu werden, war mir der fürchterlichste Gedanke», so fürchterlich und ruhestörend für mich, daß ich «marriage|in den ersten Jahren meines Ehestandes die Praxis ganz aufgab» und fast keinen Menschen mehr ärztlich behandelte, um ihm nicht noch mehr zu schaden und bloß … mich mit Chemie und Schriftstellerei beschäftigte. «children|Aber ich bekam Kinder, mehrere Kinder», und da fielen dann nach und nach schwere Krankheiten vor … Ich hatte die Täuschungen der gewöhnlichen Heilarten schon «eight|in einer achtjährigen Praxis» unter gewissenhafter Aufmerksamkeit erfahren, und wußte aus trauriger Erfahrung recht gut, was sich «authorities|nach Sydenham und Fr. Hoffmann, was sich nach Boerhaave und Gaubius, was sich nach Stoll, Quarin, Cullen und de Haen» erheilen lasse.</div>
      <div id="annNote" class="annnote" hidden aria-live="polite"></div>
      <p><b>Translation</b></p>
      <div class="en"><p>For eighteen years I have departed from the ordinary path in medicine. It was an offence to my conscience to go on groping in the dark with our books in treating the sick … I made it a matter of tender conscience to treat unknown states of disease in my suffering brothers with these unknown medicines … To become in this way a murderer or a worsener of the life of my fellow men was for me the most terrible thought, so terrible and disturbing that in the first years of my marriage I gave up practice entirely, treated hardly anyone any longer, so as not to harm them further, and occupied myself only … with chemistry and writing. But I had children, several children, and in time serious illnesses came … I had already learned the failures of the ordinary methods of cure in an eight-year practice, with conscientious attention, and knew from sad experience very well what could be cured by following Sydenham and Friedrich Hoffmann, Boerhaave and Gaubius, Stoll, Quarin, Cullen and de Haen.</p></div>
      <p><b>Commentary.</b> The passage gives a reason (conscience), a remedy (withdrawal into chemistry and writing), a turn (his children's illnesses) and a target (the leading authorities, not quacks). It was written in 1808, after he had published his new method, to persuade a colleague. Read it as Hahnemann's own account of his motives: authoritative for how he understood himself, and in need of other evidence for dates and degrees.</p>`)}
${doc("leopold1792", "1792", "On the Emperor's bleeding", "Hahnemann in the <i>Anzeiger</i> (Gotha), no. 78, 31 March 1792", `
      <dl class="prov"><dt>Source</dt><dd>Hahnemann 1792 [3], as quoted and translated in Haehl 1922, vol. 1 [2]</dd><dt>Form here</dt><dd>Haehl's English rendering (1922), shortened</dd><dt>Status</dt><dd>The 1792 newspaper is still to be compared; the text here rests on Haehl.</dd></dl>
      <p><b>What to look for</b></p>
      <ul class="look"><li>Which facts Hahnemann takes from the official bulletin.</li><li>The question he asks of each step of the treatment.</li><li>What he does not claim.</li></ul>
      <blockquote>He tried to fight the condition by venesection, and as this failed to give relief, he repeated the process three times more, without any better result. We ask, from a scientific point of view, according to what principles has anyone the right to order a second venesection when the first has failed to bring relief? … To abstract the fluid of life four times in twenty-four hours from a man who has lost flesh from mental overwork combined with a long-continued diarrhoea, without procuring any relief for him! Science pales before this!<cite>Hahnemann, 1792, in Haehl's translation (1922).</cite></blockquote>
      <p><b>Commentary.</b> The argument is about method: each further bleeding should have had a reason, and none was given. Hahnemann works from the published bulletin, and he does not claim to know what killed the Emperor. That restraint is easy to miss, and it is the strongest feature of the piece.</p>`)}
${doc("authorities", "1660–1790", "The authorities he names", "From the letter of 1808", `
      <dl class="prov"><dt>Source</dt><dd>Names from Hahnemann 1808 [1]; dates from standard reference works</dd><dt>Form here</dt><dd>A table made by the Academy</dd><dt>Status</dt><dd>Names checked; dates to be confirmed against a biographical dictionary</dd></dl>
      <p><b>What to look for</b></p>
      <ul class="look"><li>Where and when these physicians worked.</li><li>What it tells you that Hahnemann chose these names.</li></ul>
      <table class="plan"><tbody>
        <tr><td>Thomas Sydenham, London</td><td>1624–1689</td></tr>
        <tr><td>Friedrich Hoffmann, Halle</td><td>1660–1742</td></tr>
        <tr><td>Herman Boerhaave, Leiden</td><td>1668–1738</td></tr>
        <tr><td>Hieronymus David Gaubius, Leiden</td><td>1705–1780</td></tr>
        <tr><td>Anton de Haen, Vienna</td><td>1704–1776</td></tr>
        <tr><td>William Cullen, Edinburgh</td><td>1710–1790</td></tr>
        <tr><td>Joseph von Quarin, Vienna</td><td>1733–1814</td></tr>
        <tr><td>Maximilian Stoll, Vienna</td><td>1742–1787</td></tr>
      </tbody></table>
      <p><b>Commentary.</b> This is a list of the most respected clinical teachers of the eighteenth century, from England, Holland, Germany, Austria and Scotland. Hahnemann is saying that he followed the best medicine available, and that it still failed his patients.</p>`)}
${doc("portrait", "1835", "A portrait of Hahnemann", "Woodcut from the Prague magazine <i>Světozor</i>", `
      <div class="portrait" style="margin-top:16px"><img data-img="hahnemann" alt="Woodcut portrait of Samuel Hahnemann in old age, captioned in black-letter type." width="623" height="692" loading="lazy">
      <div><dl class="prov" style="margin-top:0"><dt>Source</dt><dd><i>Světozor</i> (Prague), 1835, no. 45; via Wikimedia Commons</dd><dt>Licence</dt><dd>Public domain</dd></dl>
      <p style="font-size:17px;margin:0">Made when Hahnemann was about eighty. The young physician of this lesson, in his twenties and thirties, is not pictured in any portrait we can reproduce.</p></div></div>`)}
  <div class="sentinel" data-for="archives"></div>`;

const laboratory = `<div class="sechead"><span class="typed">Study Laboratory</span></div>
  <h2 class="st" id="h-lab">Working with the evidence</h2>
  <p>Practice, not graded. Five cards at a time; each answer explains itself.</p>
  <div class="seg" role="tablist" aria-label="Exercises" id="labTabs">
    <button role="tab" data-lab="obj" aria-selected="true"><span class="n">1</span>What he objected to<span class="sc" data-sc="obj"></span></button>
    <button role="tab" data-lab="src" aria-selected="false"><span class="n">2</span>What the letter shows<span class="sc" data-sc="src"></span></button>
    <button role="tab" data-lab="pub" aria-selected="false"><span class="n">3</span>The Emperor's case<span class="sc" data-sc="pub"></span></button>
  </div>
  <div class="labpane" id="lab-obj" role="tabpanel"></div>
  <div class="labpane" id="lab-src" role="tabpanel" hidden></div>
  <div class="labpane" id="lab-pub" role="tabpanel" hidden></div>
  <div class="sentinel" data-for="laboratory"></div>`;

const seminar = `<div class="sechead"><span class="typed">Case Seminar</span></div>
  <h2 class="st" id="h-sem">Two cases</h2>
  <p class="intro">A person's account of their own life is one of the richest sources a historian has, and one of the easiest to misread. These cases train one skill: reading a first-person account for what it shows and for what it cannot show on its own.</p>

  <div class="casecard">
    <p class="kicker">Case 1 · about 10 minutes</p>
    <h3>Three readers of one letter</h3>
    <div class="remind"><b>Quick reminder</b>In 1808 Hahnemann published a letter saying he had given up practice, in the first years of his marriage, for fear of harming patients with medicines whose effects nobody knew. He names the authorities he had followed, from Sydenham to Cullen. <button class="linkbtn" data-go="archives">Reread it in the Archives</button></div>
    <ol class="steps">
      <li><b>Match.</b> Three people read the same letter. Under each, tap the evidence that person leans on, then check.</li>
      <li><b>Write.</b> Add your own reading in a sentence or two.</li>
    </ol>
    <p class="hintline" style="margin-top:8px">The three voices are composites written for this seminar, not quotations.</p>
    <div id="readers"></div>
    <div style="margin-top:22px">
      <p class="kicker">Step 2</p>
      <p style="margin:0 0 8px">Now you are the fourth reader. What would you point out that none of them does?</p>
      <label for="sem1" class="sr">Your reading</label>
      <textarea id="sem1" data-reflect="seminar1" placeholder="As a fourth reader, I would point out that…"></textarea><span class="saved" data-saved="seminar1"></span>
      <div class="row"><button class="btn ghost" id="sem1show" aria-expanded="false" aria-controls="sem1notes">Compare with the seminar notes</button></div>
      <div class="notes-reveal" id="sem1notes" hidden>
        <b>Strong fourth readings often take one of these angles</b>
        <ul>
          <li><b>The authorities he names.</b> He rejected the best medicine of his day, not its worst; all three readers pass over this.</li>
          <li><b>The children.</b> His account turns on a second scruple, not being able to help his own family. That is what sent him back to the question.</li>
          <li><b>Corroboration.</b> Which other records (addresses, appointments, letters by others) would confirm when and how far he withdrew?</li>
          <li><b>The patients' side.</b> What a family in the 1780s could expect from a physician, and what they lost or gained when one stopped treating.</li>
        </ul>
      </div>
    </div>
  </div>

  <div class="casecard">
  <p class="kicker">Case 2 · about 5 minutes</p>
  <h3>The origin story, in 2026</h3>
  <p class="why-here">Why it's here: a modern founder's story and Hahnemann's letter are the same kind of source. Reading one well teaches you to read the other.</p>
  <div class="panel" style="margin-top:8px">
    <p style="margin:0">The "About" page of a well-known wellness clinic says: <i>“After twelve years in hospital medicine I realised I was treating symptoms, not people. I walked away to find a better way.”</i> The clinic's courses are built around this story.</p>
  </div>
  <div id="case2"></div>
  <label for="sem2" class="sr">Your response to Case 2</label>
  <p style="margin:18px 0 8px"><b>In your own words.</b> What would you want to know before relying on this story? Two or three sentences.</p>
  <textarea id="sem2" data-reflect="seminar2" placeholder="Saved as you type."></textarea><span class="saved" data-saved="seminar2"></span>
  </div>
  <div class="sentinel" data-for="seminar"></div>`;

const notebook = `<div class="sechead"><span class="typed">Student's Notebook</span></div>
  <h2 class="st" id="h-nb">Your notebook for Lesson I</h2>
  <p>Everything you've written and marked in this lesson.</p>
  <div id="nb"></div>
  <div class="nbactions"><button class="linkbtn" id="nbExport">Download as text</button><button class="linkbtn" id="nbClear" style="color:var(--muted)">Clear my data for this lesson</button></div>`;

const examination = `<div class="sechead"><span class="typed">The Examination</span></div>
  <h2 class="st" id="h-exam">Lesson I examination</h2>
  <div id="exam"></div>`;

/* ---------------- Data ---------------- */
const REFS = [null,
  { t: "Hahnemann, S. “Auszug eines Briefs an einen Arzt von hohem Range, über die höchst nöthige Wiedergeburt der Heilkunde.” <i>Allgemeiner Anzeiger der Deutschen</i> no. 343 (1808).", s: "Primary · checked in the 1829 reprint" },
  { t: "Haehl, R. <i>Samuel Hahnemann: His Life and Work</i>. 2 vols. London, 1922.", s: "Biography · read on the Internet Archive" },
  { t: "Hahnemann, S. On the treatment of the Emperor Leopold II. <i>Anzeiger</i> (Gotha) no. 78, 31 March 1792.", s: "Primary · to be compared; quoted via Haehl" },
  { t: "Jütte, R. <i>Samuel Hahnemann: Begründer der Homöopathie</i>. München: dtv, 2005.", s: "Scholarly biography" },
  { t: "Cullen, W. <i>Abhandlung über die Materia medika</i>, trans. S. Hahnemann. 2 vols. Leipzig, 1790.", s: "Primary · see Lesson II" },
  { t: "Hahnemann, S. <i>Kleine medicinische Schriften</i>, ed. E. Stapf. 2 vols. Dresden and Leipzig: Arnold, 1829. Bavarian State Library, Med.g. 205 t.", s: "Primary · contents checked" },
  { t: "Porter, R. <i>The Greatest Benefit to Mankind</i>. London: HarperCollins, 1997.", s: "History of medicine" },
  { t: "Louis, P. C. A. <i>Recherches sur les effets de la saignée dans quelques maladies inflammatoires</i>. Paris, 1835.", s: "Primary · scholarly citation" },
  { t: "Dudgeon, R. E., trans. <i>The Lesser Writings of Samuel Hahnemann</i>. London, 1851.", s: "Translation · public domain" },
];

const VOCAB = {
  venesection: ["Venesection (bloodletting)", "Opening a vein to let blood. One of the commonest treatments of the eighteenth century, used for fevers, inflammations and much else."],
  aperient: ["Aperients and clysters", "Laxatives taken by mouth, and enemas. Purging the bowels was a routine part of treatment."],
  polypharmacy: ["Compound prescriptions", "Medicines of many ingredients mixed together, so that the effect of any one of them could not be known."],
  system: ["Medical system", "A general theory of disease, such as Boerhaave's, Cullen's or Brown's, from which treatment was reasoned."],
  materia: ["Materia medica", "The body of knowledge about the substances used as medicines, or a book that sets it out."],
  inordinary: ["Physician-in-ordinary", "A court physician permanently attached to a ruler (German: Leibarzt)."],
  retrospective: ["Retrospective account", "A description of past events written later by someone who took part in them."],
};

const TIMELINE = [
  { y: "1755", t: "Born at Meissen", d: "Son of a painter at the Meissen porcelain manufactory.", ev: "D", ref: 2, at: "p1" },
  { y: "1775", t: "Medical studies at Leipzig", d: "He supports himself in part by translation.", ev: "D", ref: 2, at: "p1" },
  { y: "1777", t: "Vienna, under Quarin", d: "Clinical training with Joseph von Quarin, later named among his authorities.", ev: "D", ref: 2, at: "p1" },
  { y: "1777–79", t: "Hermannstadt", d: "Physician and librarian to Baron von Brukenthal in Transylvania.", ev: "D", ref: 2, at: "p1" },
  { y: "1779", t: "Doctorate at Erlangen", d: "He takes his medical degree.", ev: "D", ref: 2, at: "p1" },
  { y: "1780s", t: "Practice and doubt", d: "Practice in small towns; by his later account, about eight years of it.", ev: "D", ref: 1, at: "p3" },
  { y: "c. 1790", t: "Leaves the ordinary path", d: "Dated by his letter of 1808 (“eighteen years”).", ev: "D", ref: 1, at: "p3" },
  { y: "1790", t: "Translates Cullen", d: "The footnote on Peruvian bark. Lesson II.", ev: "D", ref: 5, at: "p6" },
  { y: "1792", t: "Leopold II", d: "The Emperor dies after repeated bleeding; Hahnemann questions the treatment in print.", ev: "D", ref: 2, at: "p5", key: true },
  { y: "1797", t: "On certainty in medicine", d: "“Are the obstacles to certainty and simplicity in practical medicine insurmountable?”", ev: "D", ref: 6, at: "p6" },
  { y: "1808", t: "The letter", d: "His public account of why he left practice.", ev: "D", ref: 1, at: "p3" },
  { y: "1835", t: "Louis on bloodletting", d: "Pierre Louis counts outcomes and finds bloodletting of little use in pneumonia.", ev: "R", ref: 8, at: "p7" },
];

const ANNOT = {
  piaculum: "“It was an offence to my conscience to go on groping in the dark with our books.” A piaculum is a Latin word for a wrong that needs atoning for. Hahnemann frames his decision in moral terms from the first sentence.",
  brothers: "“My suffering brothers.” Patients as brothers: the language of duty, not of trade.",
  murderer: "“To become in this way a murderer or a worsener of the life of my fellow men was for me the most terrible thought.” The central reason he gives, in his own words.",
  marriage: "“In the first years of my marriage I gave up practice entirely.” A claim about timing and extent, which other records would need to confirm. He married in 1782.",
  children: "“But I had children, several children.” The turn in the story: the same doubt now prevents him from helping his own family.",
  eight: "“In an eight-year practice.” His own estimate of his years in practice.",
  authorities: "The physicians he says he followed: the leading clinical teachers of the century. He rejects the best medicine of his time, not its worst.",
};

const EXERCISES = {
  obj: { n: 1, title: "What did he object to?", lede: "Sort each item by what it is: a <b>treatment</b>, a <b>theory</b>, or a gap in the <b>knowledge of medicines</b>.", cats: ["Treatment", "Theory", "Knowledge of medicines"], items: [
    { s: "Bleeding a feverish patient four times in a day.", a: 0, w: "A treatment. Hahnemann's 1792 complaint was that each repetition lacked a stated reason." },
    { s: "Defining a disease by the principles of a system, such as Cullen's or Brown's.", a: 1, w: "A theory. The definitions differed from one system to the next." },
    { s: "Not knowing what a medicine actually does in the body.", a: 2, w: "The gap he thought most dangerous: “unknown medicines” given for “unknown states of disease”." },
    { s: "Purging with aperients and clysters as routine.", a: 0, w: "A treatment, part of the “circle” Haehl quotes him describing." },
    { s: "Prescriptions mixing many ingredients at once.", a: 2, w: "Compound prescriptions made it impossible to learn what any single ingredient did." },
    { s: "Explaining all disease by a single principle, such as excess or deficiency of stimulation.", a: 1, w: "A theory: Brown's system, on which Hahnemann wrote critical remarks." },
    { s: "Recording only the virtues claimed for a medicine in earlier books.", a: 2, w: "Repeating reputations, not observations: what the letter calls assurances that stand “in a hundred books”." },
    { s: "Calling a fever “rheumatic” without stating the symptoms that showed it.", a: 1, w: "A diagnosis reasoned from a category; Hahnemann asked what had shown it." },
  ] },
  src: { n: 2, title: "What does the 1808 letter show?", lede: "Is each statement <b>shown by the letter</b> itself, or does it <b>need other evidence</b>?", cats: ["Shown by the letter", "Needs other evidence"], items: [
    { s: "In 1808, Hahnemann said he had left the ordinary path of medicine eighteen years earlier.", a: 0, w: "The letter is the evidence that he said it." },
    { s: "He gave up practice completely in the first years of his marriage.", a: 1, w: "He claims it; when and how completely is a question other records must answer." },
    { s: "He feared harming patients with medicines of unknown effect.", a: 0, w: "As his stated motive, yes. The letter is our best evidence for how he understood himself." },
    { s: "He treated no patients at all between 1782 and 1790.", a: 1, w: "Stronger than anything the letter says (“hardly anyone”), and it would need independent records." },
    { s: "He named Sydenham, Boerhaave and Cullen among the authorities he had followed.", a: 0, w: "The names are in the text." },
    { s: "Other physicians of the time blamed deaths on the illness rather than on their treatment.", a: 1, w: "This is his characterisation of colleagues; it would need their own writings to confirm." },
    { s: "He supported himself through chemistry and writing.", a: 1, w: "He says so, and Haehl's biography supports it with his publications; the letter alone is his own claim." },
    { s: "His children's illnesses troubled him.", a: 0, w: "As his own account of his feelings, the letter is the direct evidence." },
  ] },
  pub: { n: 3, title: "The Emperor's case", lede: "Did Hahnemann's 1792 article <b>establish</b> it, or <b>not</b>?", cats: ["Established", "Not established"], items: [
    { s: "The published bulletin recorded repeated bleeding within about a day.", a: 0, w: "He takes this from the official bulletin, which he quotes." },
    { s: "The bleeding caused the Emperor's death.", a: 1, w: "He does not claim this, and the bulletin alone could not show it." },
    { s: "No reason was given for repeating the bleeding after it failed.", a: 0, w: "This is the core of his objection, and it rests on what the bulletin left out." },
    { s: "The Emperor's fever was rheumatic.", a: 1, w: "Hahnemann asked what symptoms had shown this; the bulletin did not say." },
    { s: "Bloodletting is useless in every illness.", a: 1, w: "He argued about this case and its reasoning, not a universal rule." },
    { s: "A physician could question the treatment of an emperor in print, under his own name.", a: 0, w: "He did, and the exchange that followed was public." },
  ] },
};

const READERS = [
  { who: "An admirer, about 1850", says: "Here is the founder's conscience: he would rather lose his income than harm a patient. Everything that followed came from that refusal.", uses: [0, 4], note: "Leans on his stated fear and on the 1792 protest. Leaves aside when the letter was written, and why." },
  { who: "A sceptical historian, today", says: "A founder's story, written eighteen years later to justify a new method. We should not take it at its word.", uses: [1], note: "Leans on the date and purpose of the letter. Leaves aside what the letter does reliably show: his stated motives and his precise target." },
  { who: "A social historian, today", says: "A young father, earning his living by chemistry and translation, in a profession that paid badly outside the courts. Conscience and circumstance went together.", uses: [2], note: "Leans on how he supported his family. Uses the letter as evidence of circumstance, not only of motive." },
];
const EVID = ["His fear of harming patients, in his words", "Written in 1808, after he had founded his method", "He lived by chemistry and translation", "The authorities he names, from Sydenham to Cullen", "His public protest over the Emperor in 1792"];

const CASE2 = {
  q: "Which way of reading the clinic's story best applies this lesson?",
  o: ["As the founder's own account, written later: good evidence of motive and outlook, with the facts to be checked against other records", "As the best possible evidence, since nobody knows the founder's career better", "As marketing, and therefore worthless", "As confirmed, because many satisfied clients repeat it"], a: 0,
  w: "This is Hahnemann's letter with a website. A first-person account written later is the best witness to how its author understands the past, and a weak witness to dates, degrees and outcomes. Dismissing it is as careless as accepting it; and the repetition of a story by others adds no independent evidence.",
};

const POOL = [
  { id: "q1", kind: "Recall", q: "Where, and in which year, did Hahnemann take his medical degree?", o: ["Erlangen, 1779", "Leipzig, 1777", "Vienna, 1779", "Halle, 1781"], w: "He took his doctorate at Erlangen in 1779, after study at Leipzig and Vienna." },
  { id: "q2", kind: "Recall", q: "In his letter of 1808, Hahnemann says he had left “the ordinary path in medicine” how long before?", o: ["Eighteen years", "Eight years", "Twenty-five years", "Twelve years"], w: "Eighteen years, so around 1790. The eight years is his estimate of his time in practice." },
  { id: "q14", kind: "Recall", q: "Whose death in 1792 led Hahnemann to criticise the use of repeated bleeding in print?", o: ["The Emperor Leopold II", "The Emperor Joseph II", "Frederick the Great of Prussia", "The Elector of Saxony"], w: "Leopold II died on 1 March 1792. Joseph II died in 1790 and Frederick the Great in 1786." },
  { id: "q3", kind: "Conceptual", q: "According to the 1808 letter, what was the chief danger in the medicine of his day?", o: ["Medicines whose specific effects were unknown were given for diseases defined by theory", "Medicines were too weak to have any effect", "Medicines were too costly for most patients", "Medicines had to be imported from abroad"], w: "“Unknown medicines” for “unknown states of disease”: the effects were unknown, so no medicine could be matched to an illness with certainty." },
  { id: "q4", kind: "Conceptual", q: "Why did Hahnemann distrust treatment reasoned from a medical system?", o: ["The system defined the disease, but nobody had observed what the chosen medicine actually did", "Systems forbade bloodletting", "Systems allowed only plant medicines", "Systems were written in Latin and misread"], w: "The link between theory and medicine was supposition, not observation." },
  { id: "q16", kind: "Conceptual", q: "By his own account, how did Hahnemann occupy himself after giving up most of his practice?", o: ["With chemistry and writing, including translation", "As an apothecary in Dessau", "As a lecturer at Leipzig University", "As an army surgeon"], w: "“Chemistry and writing”, in the letter's words; his translations supported the family." },
  { id: "q5", kind: "Interpretation of a source", src: "“Auf diese Art ein Mörder oder Verschlimmerer des Lebens meiner Menschenbrüder zu werden, war mir der fürchterlichste Gedanke.”", q: "What does this sentence give as his reason?", o: ["Fear that treating with medicines of unknown effect would make him a killer or worsener of his patients' lives", "That he had been dismissed after a patient's death", "That he wished to spend more time with his family", "That he believed illness should be left entirely to nature"], w: "“To become in this way a murderer or a worsener of the life of my fellow men was for me the most terrible thought.”" },
  { id: "q6", kind: "Interpretation of a source", src: "“Ich hatte die Täuschungen der gewöhnlichen Heilarten schon in einer achtjährigen Praxis … erfahren.”", q: "What does this sentence claim?", o: ["That eight years of practice had shown him the failures of the ordinary methods", "That he had trained for eight years before practising", "That the ordinary methods had worked well for eight years", "That he practised for eight years without a failure"], w: "“I had already learned the failures of the ordinary methods of cure in an eight-year practice.”" },
  { id: "q7", kind: "Comparative reasoning", q: "How does the 1808 letter differ from the 1792 newspaper article as a source?", o: ["The letter is a later account of his own motives; the article is a contemporary criticism of a particular case", "Both were written at the time of the events they describe", "The 1792 article was private, and the 1808 letter was never published", "There is no difference that matters to a historian"], w: "Retrospective and contemporary sources answer different questions. The 1792 article shows what he argued at the time; the 1808 letter shows how he later explained himself." },
  { id: "q8", kind: "Comparative reasoning", q: "Compared with the physicians he criticised, what did Hahnemann say medicine needed?", o: ["Certain knowledge of what each medicine does, before it is used", "More frequent and earlier bloodletting", "A return to the authority of Galen", "Fewer patients for each physician"], w: "His demand was for knowledge of the effects of medicines, in place of supposition." },
  { id: "q9", kind: "Historical judgement", q: "Which statement about why Hahnemann left practice is most defensible?", o: ["His own later account says he left for fear of harming patients; other records are needed to confirm when and how fully he withdrew", "It is proven that he treated no patient after 1782", "He left because he was banned from practising", "Historians agree that he left for money alone"], w: "The letter is strong evidence of his stated motive, and weaker evidence of dates and degrees." },
  { id: "q13", kind: "Historical judgement", q: "Which is the most accurate account of Hahnemann's 1792 criticism?", o: ["He questioned four bleedings in a day of a weakened patient, without claiming to know that they caused the death", "He proved that the bleeding killed the Emperor", "He was one of the Emperor's own physicians", "He defended the treatment against its critics"], w: "His argument was about the reasoning of the treatment, and he kept to what the bulletin showed." },
  { id: "q10", kind: "Then and now", q: "Routine bloodletting was largely abandoned in the nineteenth century. What best explains why?", o: ["Counts of patients' outcomes, such as Louis's in 1835, showed it did far less good than physicians believed", "It was banned by law across Europe in 1792", "Hahnemann's article persuaded the profession at once", "Patients refused to pay for it"], w: "Pierre Louis's numerical studies (1835) are the classic example: comparing outcomes, not reasoning from theory." },
  { id: "q11", kind: "Case analysis", q: "A clinic's website says its founder left hospital medicine “to find a better way”. Applying this lesson, how should you treat the story?", o: ["As the founder's later account: good evidence of motive, with the facts to be checked elsewhere", "As the most reliable evidence available, since it is first-hand", "As worthless, because it appears in advertising", "As confirmed, because satisfied clients repeat it"], w: "A first-person account written later is the best witness to how its author sees the past, and a weak witness to dates and outcomes." },
  { id: "q12", kind: "Sequence", type: "order", q: "Put these events in chronological order, earliest first.", o: ["Hahnemann takes his degree at Erlangen", "He translates Cullen's Materia Medica", "Leopold II dies after repeated bleeding", "His letter on the “rebirth of medicine” is published"], w: "1779, 1790, 1792, 1808." },
  { id: "q15", kind: "Vocabulary", q: "“Venesection” means:", o: ["Opening a vein to let blood", "Applying leeches to the skin", "Purging the bowels", "Cutting a nerve to relieve pain"], w: "Venesection is bloodletting through an opened vein. Leeches were another, separate way of drawing blood." },
];
const OBJ = { q1: [4], q2: [2], q14: [3], q3: [1, 2], q4: [1], q16: [4], q5: [2], q6: [2, 5], q7: [5], q8: [1], q9: [5], q13: [3, 5], q10: [1], q11: [5], q12: [4], q15: [1] };
const SLOTS = [["q12"], ["q5", "q6"], ["q11"], ["q7", "q8"], ["q9", "q13"], ["q10"], ["q3", "q4", "q16"], ["q1", "q2", "q14"], ["q15"]];

const WRITTEN = {
  q: "In 150 to 250 words, explain why Hahnemann gave up most of his practice, using his letter of 1808, and say what other evidence a historian would want before accepting his account in full.",
  levels: ["Distinction", "Secure", "Developing", "Not yet"],
  rubric: [
    ["Accuracy", ["States his stated reasons, the authorities he names and the dates correctly, with the source.", "The main facts correct; one detail missing.", "Partly correct; reasons or dates confused.", "The facts are largely missing or wrong."]],
    ["Reading the source", ["Identifies the letter as a later, purposeful account, and says precisely what it can and cannot show.", "Recognises that it is a later account.", "Uses the letter, but without considering what kind of source it is.", "Treats the letter as simple fact."]],
    ["Corroboration", ["Names specific other evidence (records, publications, others' letters) and says what each would settle.", "Names some other evidence.", "Mentions checking, without saying how.", "No other evidence proposed."]],
    ["Judgement", ["Reaches a balanced conclusion about his motives and the limits of what we know.", "Reaches a balanced conclusion.", "The conclusion is one-sided or simply asserted.", "No conclusion."]],
  ],
  standard: "Mastery is “Secure” or better on all four criteria.",
};

const data = {
  SECTIONS: [{ id: "letter", title: "The Professor's Letter" }, { id: "objectives", title: "Learning Objectives" }, { id: "lecture", title: "The Lecture" }, { id: "archives", title: "Academy Archives" }, { id: "laboratory", title: "Study Laboratory" }, { id: "seminar", title: "Case Seminar" }, { id: "notebook", title: "Student's Notebook", noProgress: true }, { id: "examination", title: "The Examination" }],
  REFS, VOCAB, TIMELINE, ANNOT, EXERCISES, READERS, EVID, CASE2, WRITTEN,
  PLATE_NOTES: [],
  PRINTED: {
    letter: ["The letter sets the question. Read it again after the Examination."],
    objectives: ["Objectives II and V carry the most weight in the Examination."],
    lecture: ["Hahnemann was twenty-four when he took his degree.", "Quarin is both his teacher and one of the authorities he later says failed him."],
    archives: ["Read the German aloud, even if you have no German. The rhythm of the letter is part of its argument."],
    laboratory: ["Getting a practice answer wrong costs nothing. Read the explanation."],
    seminar: ["A good seminar answer names the evidence each position uses."],
    examination: ["Every paper covers all five objectives. A retake gives you a different paper."],
  },
  QUIZ_ME: [
    { q: "Which physician did Hahnemann train under in Vienna?", a: "Joseph von Quarin." },
    { q: "In which newspaper, and when, did Hahnemann criticise the treatment of Leopold II?", a: "The Anzeiger, published at Gotha, no. 78, 31 March 1792." },
    { q: "Name three of the authorities Hahnemann says he followed in practice.", a: "Any three of: Sydenham, Friedrich Hoffmann, Boerhaave, Gaubius, Stoll, Quarin, Cullen, de Haen." },
    { q: "What did Pierre Louis show in 1835?", a: "By counting outcomes, that bloodletting did far less for pneumonia and other inflammations than believed." },
  ],
  SCHOLAR_KB: [
    { k: ["why", "leave", "left", "quit", "gave up", "stop", "conscience", "1808", "letter"], a: "In his letter of 1808 Hahnemann says he gave up practice, in the first years of his marriage, because he feared that treating unknown states of disease with medicines of unknown effect would make him “a murderer or a worsener” of his patients' lives. It is his own later account: strong evidence of his stated motive, and in need of other records for dates and degrees. See Lecture part III and the Archives.", c: [1] },
    { k: ["leopold", "emperor", "1792", "bleed", "bloodletting", "venesection", "lagusius", "hasen"], a: "Leopold II died on 1 March 1792. The bulletin recorded that his physician, Lagusius (Hasenöhrl), bled him and repeated the bleeding when it failed. On 31 March Hahnemann asked in the Gotha Anzeiger on what principle a second, third and fourth bleeding could be ordered within a day. He did not claim to know what killed the Emperor. See Lecture part V.", c: [2, 3] },
    { k: ["authorities", "sydenham", "boerhaave", "cullen", "quarin", "hoffmann", "stoll", "haen", "gaubius"], a: "Hahnemann names the authorities he had followed in practice: Sydenham, Friedrich Hoffmann, Boerhaave, Gaubius, Stoll, Quarin, Cullen and de Haen. They were the leading clinical teachers of the century, which shows that he rejected the best medicine of his time, not its worst.", c: [1] },
    { k: ["education", "born", "meissen", "leipzig", "vienna", "erlangen", "hermannstadt", "brukenthal", "degree"], a: "Born at Meissen in 1755, Hahnemann studied at Leipzig from 1775, trained in Vienna under Quarin from 1777, served Baron von Brukenthal at Hermannstadt, and took his doctorate at Erlangen in 1779.", c: [2] },
    { k: ["louis", "1835", "numerical", "right", "abandoned", "later"], a: "In 1835 Pierre Louis compared outcomes in groups of patients and found bloodletting did far less good than believed. Routine bleeding was largely abandoned over the century. Louis's method was not Hahnemann's, but it answered the demand Hahnemann had made: that treatments be shown to work.", c: [8] },
    { k: ["system", "brown", "theory", "treatment", "1780s", "purging", "aperient"], a: "Physicians of the 1780s reasoned treatment from systems such as Boerhaave's, Cullen's or Brown's, using bleeding, purging and compound prescriptions. Hahnemann's objection was that the effects of the medicines had never been observed, so the link between theory and treatment was supposition.", c: [7, 1] },
    { k: ["source", "reliable", "trust", "retrospective", "account", "bias"], a: "The 1808 letter is a retrospective account written to persuade a colleague, after Hahnemann had founded his method. It reliably shows how he understood his decision, and names his target precisely; it needs other records to confirm when and how fully he withdrew. Reading for purpose is attention, not distrust.", c: [1] },
  ],
  SCHOLAR_EXPLAIN: {
    letter: "The letter sets the lesson's question: why did a trained physician stop practising, and how far can we take his own word for it?",
    objectives: "Objectives II and V are the heart of the lesson: Hahnemann's own reasons, and how to read a first-person account.",
    lecture: "The lecture moves from his education (I) and the medicine of the 1780s (II), to his own account (III) and how to read it (IV), a public case (V), what his doubt led to (VI), and a verdict (VII).",
    archives: "Read the 1808 letter in German alongside the translation. The highlighted phrases carry the argument: the moral language, the timing, the children, and the authorities he names.",
    laboratory: "The exercises practise three distinctions: treatment, theory and knowledge of medicines; what a letter shows and what needs other evidence; and what a public argument establishes.",
    seminar: "Case 1 reads one letter through three sets of eyes. Case 2 applies the same reading to a modern founder's story.",
    notebook: "Your notebook gathers your notes, bookmarks and responses. Review it before the examination.",
    examination: "I can explain the lesson's ideas, but not the examination's questions. Ask me about any topic in the lecture instead.",
  },
  SCHOLAR_DOCTRINE: "Sort this lesson's claims into three kinds. <b>Hahnemann's own account:</b> his reasons for leaving practice, documented in his letter of 1808. <b>The historical record:</b> his education, the 1792 bulletin and his article, which other sources confirm. <b>Later evidence about the treatments:</b> such as Louis's counts on bloodletting. The marks D, R, T, I and C help you keep them apart.",
  SCHOLAR_COMPARE: "<b>The physicians he criticised</b> reasoned from systems to treatments and trusted the reputations of medicines handed down in books. <b>Hahnemann</b> asked what each medicine actually did, and on what principle each step of a treatment was taken. Compare: Lecture parts II and V.",
  SCHOLAR_FALLBACK: "I don't have a prepared answer to that in this demonstration. Try asking about why Hahnemann left practice, the 1808 letter, Leopold II, the authorities he names, his education, medical systems, or Pierre Louis.",
  SEMINAR_INSIGHT: "Nobody used the authorities he names. Hahnemann tells us exactly which medicine he rejected: the best of his century, from Sydenham to Cullen. That single detail changes the story from a rebel against bad practice to a critic of the profession's leaders.",
  REQUIRE: { keyDoc: { id: "letter1808", label: "Open Hahnemann's 1808 letter" }, minDocs: 3, plateNotes: 0, reflectionMin: 25 },
  MINW: 120, PASS: 7, NQ: 9,
};

const out = {
  format: "anw-lesson/1",
  meta: {
    courseLabel: "Course 301.1", lessonNo: "I", school: "School of Homeopathic Studies",
    title: "Hahnemann's Dissatisfaction",
    subtitle: "Why a physician stopped practising, and how far to trust his own account",
    plateCaption: "This lesson's plate",
    mastheadAlt: "Woodcut portrait of Samuel Hahnemann, Světozor, 1835 (public domain)",
  },
  assets: {
    masthead: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg",
    hahnemann: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg",
    plate: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg",
  },
  sections: { letter, objectives, lecture, archives, laboratory, seminar, notebook, examination },
  data,
  exam: { pool: POOL, slots: SLOTS, objectives: OBJ },
};
const file = path.join(root, "prisma", "curriculum", "anw", "history-of-homeopathy-01.json");
fs.writeFileSync(file, JSON.stringify(out, null, 1));
console.log("written", path.relative(root, file));
