/**
 * PILOT · Course 301.1, History of Homeopathy, rewritten story-first.
 *
 * Voice: Michelle's calm, plain warmth carrying Robert Greene's way of
 * teaching: open on a scene with a real person under pressure, let the
 * lesson come out of the story, name the principle, then show where it
 * still applies. Quotes from historical figures are public-domain
 * translations; modern voices are paraphrased with the book and year, so
 * they can be checked and linked. Every claim that is contested says so.
 *
 * For Orel's review. Edit freely here or in the Office.
 */
import type { LessonCard } from "../../../lib/lesson-types";

export type PilotLesson = {
  module: number; // 1-based module order in the course
  order: number; // 1-based lesson order in the module
  letterIntro: string;
  printedNotes: string[];
  cards: LessonCard[];
};

const q = (q: string, opts: string[], correct: "a" | "b" | "c" | "d", explanation: string) => ({ q, opts, correct, explanation });

export const HISTORY_OF_HOMEOPATHY: PilotLesson[] = [
  /* ───────────────────────────── Letter 1 ───────────────────────────── */
  {
    module: 1,
    order: 1,
    letterIntro: "This is the first letter of the history course, and I want to begin with a man walking away from everything he had worked for. Read it slowly. The whole tradition starts here, with one physician who decided he would rather earn nothing than keep doing harm.",
    printedNotes: [
      "Notice that the story starts with a refusal, not a discovery.",
      "Hold this question for the whole course: what did they stop doing?",
    ],
    cards: [
      {
        type: "hook",
        title: "The physician who stopped",
        subtitle: "",
        body: `In the last days of February 1792, the Emperor of Austria, Leopold II, fell ill in Vienna with a fever and a swelling of the belly. His physicians did what the best physicians in Europe did for a fever. They opened his veins and let his blood run into a basin. When he did not improve they bled him again, and then again. On the first of March he died. He was forty-four.

In Saxony, a doctor with no position at court read the reports and could not keep quiet. He wrote a public notice asking a plain question: on what grounds had a feverish man, already weakened, been bled again and again? It was not a polite question. It said, in effect, that the most respected physicians in the empire may have helped to kill their patient.

The man who asked it was Samuel Hahnemann. He was not a crank on the edge of medicine. He was the son of a porcelain painter from Meissen who had studied at Leipzig and Vienna, taken his medical degree at Erlangen in 1779, and could read and translate from half a dozen languages. By any measure he was one of the most learned physicians of his generation. And by the time he wrote that notice, he had already done something far stranger than criticise an emperor's doctors. He had stopped practising medicine.

He had a wife and a growing family. He had a practice, and with it an income and a name. What he could not find was a reason to believe that what he did at the bedside helped more than it harmed. The medicine of his day bled, purged and blistered. It gave mercury until the gums bled and the teeth loosened. It was confident, it was busy, and in Hahnemann's judgement it was making people worse.

So he left. For years he earned his bread by translating other men's books on chemistry and medicine, moving his family from town to town, often poor. Later he wrote that it had been agony to keep walking in darkness, treating the sick by guesses he could not defend.

This is where the whole tradition begins. Not with a remedy, and not with a theory. With a refusal.`,
      },
      {
        type: "teaching",
        title: "What he walked away from",
        part: 1,
        body: `To understand why a gifted physician would give up his practice, you have to see the medicine of the 1780s as its patients saw it.

It is usually called heroic medicine, and the name fits. Its idea was that illness came from an imbalance or excess in the body, so the physician's job was to remove the excess by force. Blood was let, sometimes by the pint. Purgatives emptied the bowels; emetics emptied the stomach; blisters were raised on the skin to draw out disease. Calomel, a mercury compound, was given until the patient salivated, which was taken as a sign it was working.

It persisted for reasons that are worth understanding, because they have not gone away. The treatments did something you could see and feel. The patient and the family felt that action was being taken. The theory explained every outcome: if the patient recovered, the treatment worked; if the patient died, the disease had been too strong. And the physicians giving it were sincere, educated people who had been trained to do it.

Hahnemann's break was not that he had a better theory. At first he had none. His break was that he looked at what was actually happening to patients and was honest about it. That habit, watching closely and refusing to explain away what you see, is the oldest thing in this school. It is older than any remedy.`,
      },
      {
        type: "principle",
        text: "When everyone around you is certain, the first act of courage is to stop doing harm.",
      },
      {
        type: "quote",
        title: "A voice from further back",
        quote: "As to diseases, make a habit of two things: to help, or at least to do no harm.",
        source: "Hippocrates, Epidemics, Book I (translated by W. H. S. Jones, 1923)",
        context: `Hahnemann did not invent the idea that a physician's first duty is not to injure. It is two thousand years older than him. What he did was take it seriously at a moment when the whole profession had quietly set it aside.

Notice the order of the sentence. Helping comes first, and it is the aim. But when you cannot be sure you are helping, you can at least be sure you are not making things worse. Most of the mistakes in the history of medicine, in every tradition including this one, come from forgetting the second half.`,
      },
      {
        type: "teaching",
        title: "Why this still matters to you",
        part: 2,
        body: `You will meet heroic medicine in modern clothes. A person comes to you taking eleven supplements and asks which twelfth to add. A plan grows more complicated every week because each new symptom earns a new remedy. A practitioner feels that a consultation without a recommendation is a consultation wasted.

The instinct underneath is the same one that bled Leopold: the belief that doing something is always better than doing nothing, and that the practitioner's worth is measured by how much they do.

Hahnemann's lesson is quieter and harder. Before you add anything, ask what you could take away. Before you act, be sure you are not adding harm. And be willing, when you do not know, to say so plainly. He did, and it cost him years of poverty. It also gave him the clear head that everything else in this course grew from.`,
      },
      {
        type: "clinical",
        title: "A case to think about",
        scenario: "A woman in her fifties comes to you tired and unwell. She is already taking nine different supplements, two of them suggested by three different practitioners, and she asks what she should add.",
        body: `Before you think about what to add, list what she is already taking and why each was started. Notice how many were started for a symptom and never stopped. Ask what has changed since each began.

Then do the harder thing: consider what could come away, and say honestly what you do not know. If her tiredness is new, persistent or unexplained, the first recommendation is that she sees her doctor, and you say it early and without embarrassment. Restraint is not doing nothing. It is the decision not to add harm while you find out what is really going on.`,
      },
      {
        type: "objectives",
        title: "What to carry away",
        items: [
          "Why Hahnemann left a successful practice in the 1780s, and what the medicine of his day actually did to patients.",
          "Why harmful treatments persist when they are visible, confident and explained by theory.",
          "The habit at the root of this school: watch closely, be honest about what you see, and stop doing harm first.",
        ],
      },
      {
        type: "vocabulary",
        title: "Words to know",
        terms: [
          { name: "Heroic medicine", definition: "The forceful treatments of the 18th and early 19th centuries: bloodletting, purging, vomiting, blistering and mercury." },
          { name: "Calomel", definition: "Mercurous chloride, a mercury compound given as a purgative; it caused salivation and, over time, poisoning." },
          { name: "Bloodletting", definition: "Deliberately removing blood, by opening a vein or with leeches, to restore a supposed balance in the body." },
          { name: "First, do no harm", definition: "The principle, traced to the Hippocratic writings, that a healer's first duty is not to injure." },
        ],
      },
      {
        type: "reflection",
        prompt: "Think of a time you, or someone you cared for, received more treatment than was needed. What made more feel safer than less? Write it plainly, then write what Hahnemann would have asked.",
        quizQuestions: [
          q("Why did Hahnemann leave his medical practice?", ["He judged that the medicine of his day was doing more harm than good", "He was expelled from the medical profession", "He had already discovered homeopathy and wanted to teach it", "He moved to Paris to work at court"], "a", "He left before he had any new system. He left because he could no longer defend treatments like bloodletting and mercury."),
          q("What happened to Emperor Leopold II in 1792?", ["He was bled repeatedly during a fever and died within days", "He was cured by a homeopathic remedy", "He banned bloodletting in Austria", "He appointed Hahnemann as court physician"], "a", "Leopold II was bled repeatedly and died on 1 March 1792. Hahnemann publicly questioned the treatment."),
          q("How did Hahnemann support his family after leaving practice?", ["By translating books on chemistry and medicine", "By selling remedies", "By teaching at Leipzig", "By working in the Meissen porcelain factory"], "a", "He translated scientific and medical works, often for little money, and moved his family many times."),
          q("Why did heroic medicine persist for so long?", ["Its effects were visible, it felt like action, and its theory explained every outcome", "It had been proven effective in trials", "It was cheap and patients preferred it to rest", "It was required by law"], "a", "Visible action, sincere practitioners, and a theory that explained away failures kept it in use."),
          q("What is the habit this letter says lies at the root of the school?", ["Watching closely and being honest about what you see", "Always giving a remedy at the first visit", "Trusting the established authorities", "Using the strongest treatment available"], "a", "Hahnemann's break began with honest observation, before he had any theory."),
          q("A client is taking nine supplements and asks what to add. What does this letter suggest first?", ["Ask what each is for, consider what could come away, and refer to a doctor if symptoms are unexplained", "Add a tenth that targets fatigue", "Replace all of them with one remedy", "Tell her supplements never work"], "a", "Restraint means not adding harm while you find out what is really happening, and referring early when needed."),
        ],
      },
    ],
  },

  /* ───────────────────────────── Letter 2 ───────────────────────────── */
  {
    module: 1,
    order: 2,
    letterIntro: "Last time we left Hahnemann translating other men's books to feed his family. This letter is about the night one of those books made him so irritated that he swallowed the medicine it described. It is the strangest experiment in the history of medicine, and you should be both moved by it and careful with it.",
    printedNotes: [
      "Write down the date: 1790. Everything else follows from it.",
      "Notice he tested it on himself before anyone else.",
    ],
    cards: [
      {
        type: "hook",
        title: "The bark",
        subtitle: "",
        body: `In 1790 Hahnemann was translating a materia medica by William Cullen, the great Scottish professor whose lectures in Edinburgh were famous across Europe. It was steady work, and Hahnemann was good at it. But he had a habit that made him a difficult translator: when he thought the author was wrong, he said so in a footnote.

He came to the chapter on cinchona, the Peruvian bark. Cinchona was one of the few medicines of the age that plainly worked. It stopped the shaking fevers that came and went in cycles, which we now know as malaria. Cullen explained its power by its bitterness and its strengthening effect on the stomach.

Hahnemann did not believe it. Plenty of things were bitter, and they did not stop fevers. So he did something no translator was asked to do. He took the bark himself, a strong dose twice a day, for several days, and he watched what happened to his own body.

What happened, he wrote, was this: his feet and fingertips went cold; he grew languid and drowsy; his heart began to pound; he felt anxious and trembled; his head felt heavy, his cheeks flushed, he was thirsty. Each spell lasted a few hours and came back each time he repeated the dose. When he stopped, it stopped. To Hahnemann it looked like the very fever the bark was famous for curing.

He put it in a footnote. A drug that cures a fever had produced, in a healthy man, something like that fever. Six years later he published the idea in full, in a medical journal in 1796: that a medicine may cure in the sick the kind of symptoms it can produce in the healthy. The old Latin phrase for it became the name of a tradition. Similia similibus curentur. Let like be cured by like.`,
      },
      {
        type: "teaching",
        title: "From one footnote to a method",
        part: 1,
        body: `The idea that like may cure like was not new. You can find versions of it in the Hippocratic writings and in Paracelsus. What Hahnemann added was a method, and that is the part to admire.

If medicines are known by what they do to healthy people, then you need to find that out carefully. So he began the work he called proving: giving a single substance to healthy volunteers, starting with himself, his family and his students, and recording every change in body, sleep, mood and appetite, in their own words, in great detail. Over the next decades these records became his Materia Medica Pura, published between 1811 and 1821, and the method was set out in the Organon of Medicine, first published in 1810. He kept revising it for the rest of his life.

Two habits run through all of it. Test one substance at a time, so you know what caused what. And record what is actually observed, not what you expected to see.`,
      },
      {
        type: "principle",
        text: "Test it on yourself, write down exactly what happens, and do not ask anyone to take what you would not take yourself.",
      },
      {
        type: "teaching",
        title: "What you must be honest about",
        part: 2,
        body: `Here is the part this school will not hide. No one has reliably repeated Hahnemann's cinchona reaction. Most people who take cinchona or quinine do not develop anything like a fever. The likeliest explanation is that Hahnemann was unusually sensitive to it, which happens with many substances.

That does not make the night of 1790 unimportant. It makes it human. The method he built from it, careful self-observation, one substance at a time, faithful records, is a real contribution to how medicine learned to test things. And the conclusion he drew from it is the claim that the rest of this school will examine closely and honestly, including what modern evidence says.

Hold both at once. That is what an educated practitioner does.`,
      },
      {
        type: "quote",
        title: "A voice from further back",
        quote: "All things are poison, and nothing is without poison; the dosage alone makes it so a thing is not a poison.",
        source: "Paracelsus, Third Defence (1538), commonly rendered as \"the dose makes the poison\"",
        context: `Paracelsus, the restless Swiss physician of the 1500s, understood something Hahnemann would build on: what a substance does depends on how much is given. The same plant can heal or harm.

Hahnemann learned this the hard way. When he gave remedies chosen by likeness in ordinary doses, his patients often got worse before they got better. So he reduced the doses, and reduced them again. Where that led, to the dilutions homeopathy is now known for, is one of the most debated ideas in medicine, and we will come to it with care in a later course.`,
      },
      {
        type: "clinical",
        title: "A case to think about",
        scenario: "A keen student tells you she has started taking a strong herbal tincture every day for a week \"to see what it does to her\", the way Hahnemann did.",
        body: `Admire the curiosity, then slow her down. Hahnemann's provings were made with care and records, and even so he took real risks. Some plants are toxic, and some interact with medicines she may be taking.

Ask what she is taking, how much, and what else she takes. Make sure the plant is safe at that dose, and that she would stop at once and see a doctor if anything worrying appeared. Then teach her the useful part: keep a plain written record of what she notices, in her own words, before she reads anything about what she is supposed to feel.`,
      },
      {
        type: "objectives",
        title: "What to carry away",
        items: [
          "What happened in Hahnemann's cinchona experiment of 1790, and the principle he drew from it.",
          "What a proving is, and the two habits behind it: one substance at a time, faithful records.",
          "Why his reaction has not been reliably repeated, and how to hold that honestly.",
        ],
      },
      {
        type: "vocabulary",
        title: "Words to know",
        terms: [
          { name: "Cinchona", definition: "Peruvian bark, the source of quinine, used for intermittent fevers (malaria)." },
          { name: "Similia similibus curentur", definition: "\"Let like be cured by like\": the principle that a medicine may cure symptoms like those it produces in the healthy." },
          { name: "Proving", definition: "Giving a single substance to healthy volunteers and recording every change they notice, to learn what it does." },
          { name: "Materia Medica Pura", definition: "Hahnemann's collection of proving records, published 1811–1821." },
          { name: "Organon of Medicine", definition: "Hahnemann's statement of his method, first published in 1810 and revised through six editions." },
        ],
      },
      {
        type: "reflection",
        prompt: "Hahnemann noticed something in himself that others did not. Write about a time your own body reacted to something differently from what you expected. What did you learn, and what would you need before drawing a general rule from it?",
        quizQuestions: [
          q("What was Hahnemann translating when he tested cinchona on himself?", ["A materia medica by William Cullen", "The Hippocratic writings", "Paracelsus's collected works", "A French pharmacy manual"], "a", "He was translating Cullen's materia medica in 1790 and disagreed with Cullen's explanation of cinchona."),
          q("What did cinchona produce in Hahnemann, by his own account?", ["Symptoms resembling the intermittent fever it was used to treat", "Complete relief from a chronic illness", "No effect at all", "A severe skin rash"], "a", "He reported cold extremities, palpitations, anxiety and other fever-like symptoms that recurred with each dose."),
          q("When did Hahnemann publish the principle of similars in full?", ["1796", "1790", "1810", "1843"], "a", "The footnote was in 1790; the full essay appeared in a medical journal in 1796. The Organon followed in 1810."),
          q("What is a proving?", ["Giving one substance to healthy volunteers and recording every change", "A trial comparing a remedy with a placebo", "A test of a remedy on a sick patient", "A chemical analysis of a plant"], "a", "Provings test single substances on healthy people and record the effects in detail."),
          q("How does this school treat the cinchona experiment?", ["As important for its method, while being honest that the reaction has not been reliably repeated", "As proof that homeopathy works", "As a hoax", "As irrelevant to modern practice"], "a", "We admire the method and are honest that most people do not react to cinchona as Hahnemann did."),
          q("What is the safest advice for a student who wants to self-test a strong tincture?", ["Check the plant's safety and her medicines, keep careful records, and stop and see a doctor if anything worrying appears", "Take double the dose to see clearer effects", "Never study any plant on yourself", "Do it secretly so others aren't influenced"], "a", "Curiosity is good, but safety, interactions and honest records come first."),
        ],
      },
    ],
  },

  /* ───────────────────────────── Letter 3 ───────────────────────────── */
  {
    module: 1,
    order: 3,
    letterIntro: "This letter is about how homeopathy went from one stubborn man's idea to hospitals, colleges and royal patients across two continents, and how it lost most of that again. It is a story about why people choose one medicine over another, and it has more to teach you than any single statistic in it.",
    printedNotes: [
      "Ask of every number in this letter: compared with what?",
      "Popular is not the same as proven. Keep both in view.",
    ],
    cards: [
      {
        type: "hook",
        title: "Golden Square",
        subtitle: "",
        body: `In the late summer of 1854, cholera came to Soho. In a few streets around Broad Street, people fell ill in the morning and were dead by night. Hundreds died in little more than a week. A doctor named John Snow mapped the deaths, traced them to a single water pump, and had its handle removed, and the story of how he did it is now told in every course on public health.

A few streets away, in Golden Square, stood the London Homoeopathic Hospital. It had opened only a few years earlier, and it took in cholera patients too. When the epidemic was over, its figures were striking. It reported that a little over one in six of its cholera patients had died. In other London hospitals the reported death rate was around one in two.

The government's Medical Council left the homeopathic figures out of its report. They came to light only when the matter was raised in Parliament. To homeopathy's supporters this looked like proof, and proof suppressed. Their numbers spread across Britain and America and were repeated for a century.

Here is what you need to see that they mostly did not. The homeopathic hospital did not bleed its patients, purge them or dose them with mercury and opium. It kept them warm, rested and drinking. The other hospitals, still doing heroic medicine, often made dehydrated patients worse. The patients in each hospital were not chosen alike, and no one checked the diagnoses the same way. So the honest reading of Golden Square is not that the remedies cured cholera. It is that a medicine which did less harm was competing against a medicine which did more.

That is not nothing. In 1854 it may have been the difference between living and dying.`,
      },
      {
        type: "teaching",
        title: "The rise",
        part: 1,
        body: `By the time of the cholera years, homeopathy had spread far from Saxony. Hahnemann himself, past eighty, had married again and moved to Paris in 1835, where his practice was fashionable and full. He died there in 1843.

In Britain, Frederic Quin founded the British Homoeopathic Society in 1844. In the United States the growth was even faster. The first homeopathic medical college in America opened in Philadelphia in 1848. By around 1900 there were some twenty-two homeopathic medical colleges in the country and well over a hundred homeopathic hospitals, and perhaps one American physician in eight practised homeopathy.

Why did it spread? Partly because of results like Golden Square, and partly because people could feel the difference. A homeopathic consultation was long and careful. The doctor asked about your sleep, your moods, your fears and what made you feel better or worse. Then you were given a small, pleasant dose instead of a bleeding or a purge. For people who had seen what heroic medicine did, that was reason enough.`,
      },
      {
        type: "quote",
        title: "Even the critics agreed on this",
        quote: "I firmly believe that if the whole materia medica, as now used, could be sunk to the bottom of the sea, it would be all the better for mankind, and all the worse for the fishes.",
        source: "Oliver Wendell Holmes Sr., address to the Massachusetts Medical Society, 1860",
        context: `Holmes was one of homeopathy's fiercest critics. In 1842 he had written a famous essay attacking it. Yet here, eighteen years later, he is saying something homeopaths had been saying all along: much of the ordinary medicine of the day did more harm than good.

This is the honest centre of the golden age. Homeopathy's strongest argument was often not what it did, but what it refused to do.`,
      },
      {
        type: "principle",
        text: "Popularity is evidence of a need, not proof of a cure.",
      },
      {
        type: "teaching",
        title: "The fall",
        part: 2,
        body: `Then the ground moved. In the second half of the century, ordinary medicine began to change. Bloodletting faded. Germ theory, anaesthesia, antiseptic surgery and later vaccines and better public health gave it results that homeopathy could not match on its own terms.

In 1910 Abraham Flexner published a report on medical education in North America that judged schools by their laboratories, science teaching and clinical training. Many small colleges of every kind closed, including most of the homeopathic ones, which also lost funding and students as the profession reorganised. Homeopaths were divided among themselves as well, between those who used low dilutions alongside ordinary medicine and those who kept strictly to Hahnemann. Within a few decades the golden age was over.

What should you take from the whole arc? People came to homeopathy because they wanted to be listened to and not harmed. Those needs did not go away when the colleges closed. The practitioner who meets them, honestly and within the limits of what they can claim, still has something to offer.`,
      },
      {
        type: "clinical",
        title: "A case to think about",
        scenario: "A client tells you, with real conviction, that homeopathy \"was proven\" in the cholera epidemics, and asks whether she can use remedies instead of seeing a doctor for a stomach illness with vomiting and diarrhoea.",
        body: `First, the immediate answer: vomiting and diarrhoea can dehydrate a person quickly, and she should see a doctor, today if she is unwell. Say it clearly and early.

Then, when it is safe to talk, share the history honestly. The cholera figures are real and moving, but they compare a gentle hospital with harmful ones, not remedies with good modern care. Respect what drew her to homeopathy, which is often being listened to, and do not let that respect become a reason for her to go without care she needs.`,
      },
      {
        type: "objectives",
        title: "What to carry away",
        items: [
          "What happened at the London Homoeopathic Hospital in 1854, and the honest way to read its figures.",
          "How and why homeopathy spread so widely in the 19th century.",
          "Why it declined after 1900, and which needs it met that have not gone away.",
        ],
      },
      {
        type: "vocabulary",
        title: "Words to know",
        terms: [
          { name: "Golden age", definition: "Homeopathy's period of widest influence, roughly 1840–1900, especially in the United States and Britain." },
          { name: "Flexner Report", definition: "Abraham Flexner's 1910 report on North American medical education, which led many medical schools to close." },
          { name: "Confounding", definition: "When something other than the treatment, such as avoiding harmful care, explains a difference in outcomes." },
        ],
      },
      {
        type: "reflection",
        prompt: "Golden Square looked like proof to one side and like a fluke to the other. Write about a statistic you once believed without asking \"compared with what?\" How would you read it now?",
        quizQuestions: [
          q("What did the London Homoeopathic Hospital report in the 1854 cholera epidemic?", ["A much lower death rate among its cholera patients than other hospitals reported", "That it had found a cure for cholera", "That it refused cholera patients", "The same death rate as other hospitals"], "a", "It reported roughly one in six deaths against about one in two elsewhere."),
          q("What is the most honest explanation of that difference?", ["The homeopathic hospital avoided harmful treatments like bleeding and purging, and the comparison was not controlled", "The remedies cured cholera", "The figures were invented", "Homeopathic patients were all wealthy"], "a", "A gentler hospital was competing with harmful heroic medicine; the comparison does not show the remedies cured cholera."),
          q("Where did Hahnemann spend his last years?", ["Paris", "Leipzig", "London", "Philadelphia"], "a", "He moved to Paris in 1835 and died there in 1843."),
          q("Roughly how many homeopathic medical colleges were there in the United States around 1900?", ["About twenty-two", "Two", "About two hundred", "None"], "a", "There were some twenty-two colleges and over a hundred hospitals."),
          q("What did the 1910 Flexner Report lead to?", ["The closure of many medical schools, including most homeopathic colleges", "The official adoption of homeopathy", "The founding of the first homeopathic college", "A ban on bloodletting"], "a", "Flexner judged schools by their science and training; many closed."),
          q("What does this letter say is the lasting lesson of the golden age?", ["People wanted to be listened to and not harmed, and those needs remain", "Homeopathy was scientifically proven", "Popular treatments are always effective", "Modern medicine has nothing to learn from history"], "a", "Popularity showed a real need; it did not prove a cure."),
        ],
      },
    ],
  },

  /* ───────────────────────────── Letter 4 ───────────────────────────── */
  {
    module: 2,
    order: 1,
    letterIntro: "The second part of this course follows the people who carried the tradition after Hahnemann. We begin with a young man who was paid to destroy homeopathy and ended up bringing it to America. Whether his conversion persuades you or not, he is a lesson in what it means to take an opponent seriously.",
    printedNotes: [
      "He was asked to refute it. Notice that he read it first.",
      "Kent named the 'law' after him later. Hering called them observations.",
    ],
    cards: [
      {
        type: "hook",
        title: "The commission",
        subtitle: "",
        body: `Around 1821, a Leipzig publisher wanted a book that would finish homeopathy off. Hahnemann's ideas were causing a stir, and a clear, learned refutation would sell. The work was passed to a young medical student named Constantine Hering, who was bright, ambitious and glad of the money.

Hering did what a serious critic should do. Before attacking Hahnemann, he read him. Then, because the books claimed that remedies could be tested, he tested them. The book he was paid to write was never finished. The more carefully he looked, the less he could dismiss.

The story he told later has a second turn. During his studies he cut his finger while dissecting a body, and the wound became badly infected. In those days that could cost a finger, a hand or a life, and amputation was discussed. A homeopathic doctor treated him with a remedy, and he recovered. We cannot know now what healed that wound. What we know is what Hering made of it: he became one of the most devoted homeopaths of the century.

He was not a man to sit still. In 1827 he went to Suriname in South America, and there, in 1828, he made one of the tradition's most famous provings, of the venom of the bushmaster snake, which homeopaths still know as Lachesis. In 1833 he sailed for Philadelphia. Two years later he helped found, in Allentown, Pennsylvania, the first school of homeopathy in the world. In 1848 he helped found the homeopathic medical college in Philadelphia that later carried Hahnemann's name. He worked until his death in 1880.

The man hired to bury homeopathy became the person who planted it in a new continent.`,
      },
      {
        type: "teaching",
        title: "Direction of cure",
        part: 1,
        body: `Hering's most lasting idea is about how healing tends to unfold. From long observation he described a pattern he believed he saw in patients who were truly getting better: that improvement moves from within outward, from the more vital organs to the less vital, from the upper body downward, and that old symptoms may briefly return, in the reverse order of their first appearance, as a person recovers.

James Tyler Kent, whom you will meet next, later called this Hering's Law, and the name stuck. It has guided generations of homeopaths in judging whether a patient is truly improving or only shifting their trouble from one place to another.

Treat it as Hering seems to have offered it: as a set of careful clinical observations, not a law of nature. It has never been tested the way a modern study would test it. And it must never be used to explain away a worrying new symptom.`,
      },
      {
        type: "principle",
        text: "If you mean to oppose an idea, first understand it better than its defenders do.",
      },
      {
        type: "quote",
        title: "An echo, much later",
        quote: "Hering read Hahnemann before he attacked him, and ended up changing his mind.",
        source: "This school's paraphrase. On the same habit, see Robert Greene, Mastery (2012), on apprenticeship to a field before you master it",
        context: `Robert Greene writes about the long apprenticeship that comes before mastery: years of patient, humble immersion in a subject, done before you have the right to judge it. Hering's story is that apprenticeship in its purest form. He came to destroy and stayed to learn.

You do not have to end where Hering ended. Plenty of careful people have studied homeopathy closely and remained unconvinced. What you must do is what he did first: study the thing itself, not what others say about it.`,
      },
      {
        type: "clinical",
        title: "A case to think about",
        scenario: "A client's eczema flares during a period when her long-standing asthma is easing. A friend has told her this is \"Hering's Law\" and the sign of a deep cure, so she does not want to tell her doctor.",
        body: `Respect her hope, and be clear: a skin flare and a change in asthma are both things her doctor needs to know about, whatever the explanation. Eczema can become infected, and asthma can change for many reasons.

Direction of cure is a way of observing, not a reason to keep anything from her doctor. Encourage her to tell them both, and to keep a simple written record of what changed and when. That record is useful to everyone who cares for her, including you.`,
      },
      {
        type: "objectives",
        title: "What to carry away",
        items: [
          "How Constantine Hering came to homeopathy, and how he carried it to America.",
          "What his observations on direction of cure describe, and why they are not a law of nature.",
          "The habit of understanding an idea thoroughly before you judge it.",
        ],
      },
      {
        type: "vocabulary",
        title: "Words to know",
        terms: [
          { name: "Direction of cure", definition: "Hering's observations on how improvement tends to unfold: from within outward, from above downward, from more to less vital organs, and in reverse order of appearance." },
          { name: "Lachesis", definition: "A remedy made from the venom of the bushmaster snake, first proved by Hering in Suriname in 1828." },
          { name: "Allentown Academy", definition: "The first school of homeopathy in the world, founded in Allentown, Pennsylvania, in 1835." },
        ],
      },
      {
        type: "reflection",
        prompt: "Choose an idea you have dismissed without studying it closely. Write down what you would need to read or try before you could judge it fairly.",
        quizQuestions: [
          q("What was Constantine Hering first asked to do?", ["Write a book refuting homeopathy", "Translate the Organon into English", "Run a homeopathic hospital", "Prove the venom of a snake"], "a", "He was commissioned to refute homeopathy, studied it, and became a homeopath instead."),
          q("Which proving is Hering famous for?", ["Lachesis, the venom of the bushmaster snake", "Cinchona bark", "Arnica", "Calendula"], "a", "He proved Lachesis in Suriname in 1828."),
          q("What did Hering help found in Allentown in 1835?", ["The first school of homeopathy in the world", "The first homeopathic hospital in Britain", "The American Medical Association", "A pharmacy"], "a", "The Allentown academy was the first school of homeopathy anywhere."),
          q("Who gave the name \"Hering's Law\" to his observations?", ["James Tyler Kent", "Hahnemann", "Hering himself", "Abraham Flexner"], "a", "Kent later called them a law; Hering offered them as observations."),
          q("How should a practitioner use direction of cure?", ["As a way of observing, never as a reason to keep a new symptom from a doctor", "As proof that a cure is happening", "To decide when to stop all medication", "To diagnose disease"], "a", "It is an observation, not a law, and must not override medical care."),
          q("What habit does Hering's story illustrate?", ["Studying an idea thoroughly before judging it", "Always agreeing with critics", "Avoiding ideas you dislike", "Trusting personal experience over all else"], "a", "He read Hahnemann before attacking him; that is the lesson, whatever you conclude."),
        ],
      },
    ],
  },

  /* ───────────────────────────── Letter 5 ───────────────────────────── */
  {
    module: 2,
    order: 2,
    letterIntro: "This letter is about the man who arranged homeopathy's knowledge into the shape most practitioners still use. He came to it, as so many did, through someone he loved who was ill. Pay attention to what he put first, because it is the reason people say a homeopathic consultation feels like being truly heard.",
    printedNotes: [
      "Whoever writes the index decides what people look for.",
      "Mind first, then the whole person, then the part. Remember the order.",
    ],
    cards: [
      {
        type: "hook",
        title: "Lucy",
        subtitle: "",
        body: `James Tyler Kent was not looking for homeopathy. In the 1870s he was an Eclectic physician in St. Louis, from a school of American medicine that used plant remedies, and he had a good opinion of himself and a poor one of homeopaths.

Then his wife, Lucy, fell ill. The account that has come down to us says she was weak and wasting, and that nothing Kent or his colleagues tried did any good. At last, against his own judgement, he allowed a homeopath named Richard Phelan to see her. The homeopath asked questions Kent had never thought to ask, gave a remedy, and she recovered.

Kent could have called it luck. Instead he did what Hering had done half a century before. He sat down with Hahnemann's Organon and read it properly. By the late 1870s he had changed sides, and he spent the rest of his life teaching and writing homeopathy, in St. Louis, in Philadelphia and in Chicago.

His great work was not a discovery. It was an act of organisation. In 1897 he began publishing his Repertory, an enormous index of symptoms, each pointing to the remedies that had produced it in provings. In 1900 came his Lectures on Homoeopathic Philosophy. For more than a century, most homeopaths in the world learned to think through the shape Kent gave their knowledge.

And that shape had a particular order. Kent taught that the most important things about a person are their mind and feelings: their fears, their desires, how they meet the world. After that come the general features of the whole person, such as how they sleep, whether they are always cold or always warm, what the weather does to them. Last of all come the particular complaints of a single part. The headache matters least. The person who has it matters most.`,
      },
      {
        type: "teaching",
        title: "What Kent gave, and what he added",
        part: 1,
        body: `Kent's order of importance is why a classical homeopathic consultation can last an hour and a half. The practitioner asks about dreams, about grief, about what makes you angry, about whether you crave salt or sweets, before asking much about the complaint you came with. Many people say it is the first time anyone has listened to their whole story. That experience is real, and it is something any careful practitioner can offer.

Kent also added things that later homeopaths have argued about. He was deeply influenced by the religious writings of Emanuel Swedenborg, and his philosophy carried a moral tone: disease, for Kent, began in disorder of the will and the understanding. He favoured very high dilutions given rarely, and he shaped what is called constitutional prescribing, treating the whole person's type rather than the complaint.

Critics, including some homeopaths, have said that Kent moved the tradition away from Hahnemann's careful observation toward something closer to metaphysics. Admirers say he gave it depth. You will read him in a later course and judge for yourself. For now, notice the power of the person who builds the index: he decides what everyone after him looks for first.`,
      },
      {
        type: "principle",
        text: "Whoever organises the knowledge decides what everyone after them will look for first.",
      },
      {
        type: "quote",
        title: "An echo, much later",
        quote: "Our thoughts and feelings shape how we experience our bodies, and changing them is part of healing.",
        source: "This school's paraphrase of the central idea of Louise Hay, You Can Heal Your Life (1984)",
        context: `A century after Kent, Louise Hay reached millions of people with a simple, warm idea: that the way we think and feel about ourselves is bound up with how we experience our health, and that kindness toward ourselves is part of getting well.

Kent and Hay are very different. Kent studied the mind to understand the person and choose a remedy. Hay taught people to change their thought patterns themselves. What they share is the conviction that you cannot care for a body while ignoring the person living in it. Be honest about the limit, too: neither showed that thoughts alone cure disease, and a good practitioner never lets that idea make anyone feel to blame for their illness.`,
      },
      {
        type: "clinical",
        title: "A case to think about",
        scenario: "During an intake, a man who came about indigestion begins to talk about his father's death a year ago, and about not sleeping since. He becomes tearful.",
        body: `Kent would say you have just heard the most important part of the case. Let him speak, do not hurry him back to his stomach, and write down what he says in his own words.

Then remember your scope. Grief that has stopped someone sleeping for a year may need more support than you can give. Ask gently whether he has anyone to talk to, and encourage him to see his doctor about the sleeplessness and the indigestion both. Listening deeply and referring wisely are not opposites. They belong together.`,
      },
      {
        type: "objectives",
        title: "What to carry away",
        items: [
          "How James Tyler Kent came to homeopathy, and why his Repertory shaped the tradition for a century.",
          "Kent's order of importance: mind and feelings, then the whole person, then the particular complaint.",
          "What Kent added to Hahnemann's method, and why that is still debated.",
        ],
      },
      {
        type: "vocabulary",
        title: "Words to know",
        terms: [
          { name: "Repertory", definition: "An index of symptoms, each listing the remedies that produced it in provings. Kent's, from 1897, became the standard." },
          { name: "Mentals", definition: "The mental and emotional symptoms of a case, which Kent placed first." },
          { name: "Generals", definition: "Features of the whole person, such as sleep, temperature and appetite, rather than of one part." },
          { name: "Constitutional prescribing", definition: "Choosing a remedy for the whole person's type and temperament rather than for a single complaint." },
        ],
      },
      {
        type: "reflection",
        prompt: "Think of the last time someone asked about your whole life rather than one complaint. How did it change what you told them? Write about what you would want a practitioner to ask you first.",
        quizQuestions: [
          q("How did James Tyler Kent come to homeopathy?", ["His wife recovered under a homeopath after other treatment had failed", "He was trained in homeopathy from the start", "He was commissioned to refute it", "He read about it in Paris"], "a", "The usual account is that his wife Lucy recovered under a homeopath, and Kent then studied the Organon."),
          q("What is Kent's Repertory?", ["An index of symptoms pointing to the remedies that produced them", "A collection of case histories", "A book of philosophy", "A list of plant medicines"], "a", "His Repertory, published from 1897, organised symptoms and remedies for a century of practice."),
          q("In Kent's order of importance, what comes first?", ["The mind and feelings", "The particular complaint", "The family history", "The diet"], "a", "Mind and feelings first, then generals, then particulars."),
          q("Which thinker influenced Kent's philosophy?", ["Emanuel Swedenborg", "Abraham Flexner", "John Snow", "Paracelsus"], "a", "Swedenborg's religious writings shaped Kent's moral view of disease."),
          q("What do Kent and Louise Hay share, according to this letter?", ["The conviction that you cannot care for a body while ignoring the person in it", "The same method of choosing remedies", "Proof that thoughts alone cure disease", "A belief in high dilutions"], "a", "Both put the whole person at the centre, in very different ways; neither proved that thoughts alone cure."),
          q("A client becomes tearful about grief during an intake for indigestion. What does this letter suggest?", ["Listen fully, record it in his words, and gently encourage him to see his doctor too", "Steer him back to his stomach", "Tell him grief causes indigestion", "Prescribe for the grief only"], "a", "Deep listening and wise referral belong together."),
        ],
      },
    ],
  },

  /* ───────────────────────────── Letter 6 ───────────────────────────── */
  {
    module: 2,
    order: 3,
    letterIntro: "The last letter of this course brings the story to our own lifetimes: three living teachers who each tried to rethink homeopathy from the inside, and the evidence debate that surrounds all of them. You will finish this course knowing where the tradition stands today, which is more than most people who argue about it can say.",
    printedNotes: [
      "Three teachers, three different answers to the same question.",
      "Read the evidence section twice. It is part of the tradition now.",
    ],
    cards: [
      {
        type: "hook",
        title: "The engineer on the island",
        subtitle: "",
        body: `In the 1950s a young Greek man named George Vithoulkas was working in South Africa as a civil engineer. He came across a book on homeopathy, started reading, and never really stopped. He went home to Greece, studied it for years, and began to teach.

In 1978 he published The Science of Homeopathy, which tried to put the old method into the language of the twentieth century. He taught that health could be understood in levels, from the physical through the emotional to the mental, and that each remedy had an essence, a central theme running through everything it produced. Practitioners came from all over the world to learn from him. In 1995 he opened an academy on the small island of Alonissos in the Aegean, and in 1996 he received the Right Livelihood Award, sometimes called the alternative Nobel Prize.

Vithoulkas was not the only one rethinking the tradition. In Mumbai, Rajan Sankaran, the son of a well-known homeopath, began to look past symptoms toward something he called sensation: the particular way a person experiences their suffering, which he believed pointed toward the kingdom, plant, mineral or animal, from which their remedy should come. In the Netherlands, Jan Scholten, a physician, studied the remedies made from minerals and elements and arranged them by their place in the periodic table, so that a remedy might be understood from its row and column.

Each of them took Hahnemann's question, how do I find the right remedy for this person, and gave a new answer. Each has devoted followers and serious critics, including other homeopaths who think they have moved too far from the founder's careful observation.`,
      },
      {
        type: "teaching",
        title: "The evidence, plainly",
        part: 1,
        body: `This school promised to tell you what the evidence shows, so here it is.

Over the last few decades, many clinical trials of homeopathy have been run, and they have been gathered together in large reviews. In 2005 a widely discussed analysis in The Lancet compared trials of homeopathy with trials of conventional medicine and concluded that the effects of homeopathy were compatible with placebo. In 2015, Australia's National Health and Medical Research Council reviewed the evidence and concluded that there were no health conditions for which there was reliable evidence that homeopathy was effective. Homeopaths have challenged both, on their methods and on which trials they included, and that argument continues.

There is also the question of dilution. Many homeopathic remedies are diluted so far that, by ordinary chemistry, no molecule of the original substance is likely to remain. Homeopaths have proposed explanations; most scientists do not accept them.

You need to know all of this, not to give up the tradition, but to practise it honestly. A practitioner who knows the evidence can never mislead a client, never promise what cannot be promised, and never stand between a person and the medical care they need.`,
      },
      {
        type: "principle",
        text: "A living tradition argues with itself, and an honest practitioner can hold the argument without needing it to end.",
      },
      {
        type: "teaching",
        title: "What survives",
        part: 2,
        body: `So what is left that is worth your years of study? More than its critics think, and different from what its loudest defenders claim.

The art of taking a case: listening to a whole person, in their own words, without leading them. The discipline of observing before interpreting. The respect for the person over the diagnosis. The willingness to do less harm. The long history of people who took both suffering and evidence seriously, and argued about it in good faith.

That is what you carry from this course into the next: a tradition you understand from its roots, can speak about honestly, and can practise within its proper limits.`,
      },
      {
        type: "clinical",
        title: "A case to think about",
        scenario: "At a dinner, a doctor tells you, not unkindly, that homeopathy has been \"completely disproven\". The table goes quiet and turns to you.",
        body: `You do not need to win. Agree with what is true: the large reviews have not found reliable evidence that remedies work beyond placebo, and you say so plainly. Then say what you actually value: the careful history, the long consultation, the discipline of listening, and a practice that always refers people to medical care when they need it.

An honest answer that concedes what deserves conceding earns more respect than any defence. It is also the only answer this school will teach you to give.`,
      },
      {
        type: "objectives",
        title: "What to carry away",
        items: [
          "Who George Vithoulkas, Rajan Sankaran and Jan Scholten are, and how each rethought the search for the right remedy.",
          "What the major evidence reviews concluded, and why the debate continues.",
          "What survives of the tradition that is worth practising, honestly and within limits.",
        ],
      },
      {
        type: "vocabulary",
        title: "Words to know",
        terms: [
          { name: "Essence", definition: "Vithoulkas's term for the central theme running through everything a remedy produces." },
          { name: "Sensation", definition: "Sankaran's term for the particular way a person experiences their suffering, used to find the remedy's source." },
          { name: "Placebo", definition: "A response to treatment that comes from the context of care and expectation rather than the substance given." },
          { name: "Systematic review", definition: "A study that gathers and weighs all the trials on a question, rather than relying on one." },
        ],
      },
      {
        type: "reflection",
        prompt: "Write the answer you would give, in four or five plain sentences, if a sceptical friend asked why you are studying homeopathy. Include something you concede and something you value.",
        quizQuestions: [
          q("What did George Vithoulkas do before homeopathy?", ["He worked as a civil engineer in South Africa", "He was a pharmacist in Athens", "He was a surgeon in London", "He taught chemistry"], "a", "He discovered homeopathy while working as an engineer in South Africa."),
          q("What is Rajan Sankaran known for?", ["His approach through 'sensation' and the kingdoms of nature", "Arranging remedies by the periodic table", "Founding the first homeopathic school", "The 1854 cholera figures"], "a", "Sankaran looks for the sensation underlying a person's suffering."),
          q("What is Jan Scholten known for?", ["Arranging mineral and element remedies by the periodic table", "The Repertory", "Proving Lachesis", "The Organon"], "a", "Scholten organised remedies from elements by their place in the periodic table."),
          q("What did Australia's NHMRC conclude in 2015?", ["There were no health conditions with reliable evidence that homeopathy was effective", "Homeopathy was proven effective for most conditions", "Homeopathy should be taught in all medical schools", "More dilution increases effect"], "a", "Its review found no reliable evidence of effectiveness for any condition; homeopaths dispute its methods."),
          q("What does this school say about the evidence debate?", ["Know it, say it plainly, never mislead a client, and always refer when care is needed", "Ignore it", "Tell clients the evidence is strong", "Stop practising until it is settled"], "a", "Honesty about the evidence is part of practising the tradition well."),
          q("Which of these does the letter say survives as worth practising?", ["Careful case-taking, observing before interpreting, and doing less harm", "Promising cures for serious disease", "Avoiding all medical care", "Using only the strongest dilutions"], "a", "The art of listening and the discipline of observation are what survive."),
        ],
      },
    ],
  },
];
