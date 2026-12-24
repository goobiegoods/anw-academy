// Starter intake forms for each school. Practitioners copy one into their own
// forms and change it. Questions describe; they never ask a client to self-diagnose.

export type IntakeQuestion = {
  id: string;
  label: string;
  kind: "text" | "long" | "yesno" | "scale" | "choice";
  options?: string[];
  required?: boolean;
  help?: string;
};

export type IntakeTemplate = {
  key: string;
  title: string;
  modality: "general" | "herbal" | "homeopathy" | "tcm" | "functional";
  blurb: string;
  questions: IntakeQuestion[];
};

const BASICS: IntakeQuestion[] = [
  { id: "goals", label: "What would you most like help with? In your own words.", kind: "long", required: true },
  { id: "since", label: "How long has this been going on, and what was happening in your life when it began?", kind: "long" },
  { id: "medications", label: "Please list every medicine, supplement, herb and remedy you take now, with how much and how often.", kind: "long", required: true, help: "Include anything prescribed, bought over the counter, or taken now and then." },
  { id: "allergies", label: "Any allergies or reactions to foods, plants or medicines?", kind: "text" },
  { id: "pregnant", label: "Are you pregnant, trying to conceive, or breastfeeding?", kind: "choice", options: ["No", "Pregnant", "Trying to conceive", "Breastfeeding", "Prefer to discuss"], required: true },
  { id: "provider", label: "Who is your medical provider, and are you under their care for anything now?", kind: "long" },
  { id: "sleep", label: "How is your sleep? (1 is very poor, 10 is excellent)", kind: "scale" },
  { id: "energy", label: "How is your energy through the day? (1 to 10)", kind: "scale" },
  { id: "digestion", label: "How is your digestion? (1 to 10)", kind: "scale" },
  { id: "stress", label: "How heavy does stress feel right now? (1 is light, 10 is crushing)", kind: "scale" },
];

export const INTAKE_TEMPLATES: IntakeTemplate[] = [
  {
    key: "general",
    title: "First visit: general wellness intake",
    modality: "general",
    blurb: "A calm first intake that works for any practice.",
    questions: [
      ...BASICS,
      { id: "food", label: "Walk me through a typical day of eating and drinking.", kind: "long" },
      { id: "movement", label: "What movement or time outdoors fits into your week?", kind: "text" },
      { id: "hopes", label: "If our work together went well, what would be different in three months?", kind: "long" },
    ],
  },
  {
    key: "herbal",
    title: "Herbal consultation intake",
    modality: "herbal",
    blurb: "Built on the School of Herbal Medicine's intake and safety lessons.",
    questions: [
      ...BASICS,
      { id: "warmcool", label: "Do you tend to run warm or cold? Do you like hot drinks or cold ones?", kind: "text" },
      { id: "drymoist", label: "Do you tend toward dryness (skin, mouth, stools) or dampness (congestion, heaviness)?", kind: "text" },
      { id: "herbsbefore", label: "Have you used herbs before? Which ones, and how did they suit you?", kind: "long" },
      { id: "forms", label: "Which forms would you happily take?", kind: "choice", options: ["Teas", "Tinctures", "Capsules", "Food and kitchen herbs", "Any"] },
    ],
  },
  {
    key: "homeopathy",
    title: "Homeopathic case-taking intake",
    modality: "homeopathy",
    blurb: "Follows The Art of Case-Taking: the whole person, modalities and the strange, rare and peculiar.",
    questions: [
      ...BASICS,
      { id: "better", label: "What makes you feel better? (time of day, weather, warmth, company, movement, rest)", kind: "long" },
      { id: "worse", label: "What makes you feel worse?", kind: "long" },
      { id: "cravings", label: "Any strong food cravings or aversions? Thirst for cold or warm drinks?", kind: "text" },
      { id: "dreams", label: "Any recurring dreams or fears?", kind: "long" },
      { id: "peculiar", label: "Is there anything about how you feel that seems odd or hard to explain? Those details matter here.", kind: "long" },
    ],
  },
  {
    key: "tcm",
    title: "Traditional Chinese Medicine intake",
    modality: "tcm",
    blurb: "The ten questions, ready for your tongue and pulse notes in session.",
    questions: [
      ...BASICS,
      { id: "hotcold", label: "Do you feel hot, cold, or alternate between them?", kind: "text" },
      { id: "sweat", label: "Do you sweat easily, at night, or hardly at all?", kind: "text" },
      { id: "thirst", label: "How thirsty are you, and do you prefer warm or cold drinks?", kind: "text" },
      { id: "bowels", label: "How are your bowels and urination?", kind: "long" },
      { id: "head", label: "Any headaches, dizziness, ringing in the ears or changes in vision?", kind: "long" },
      { id: "emotion", label: "Which feeling visits you most: worry, anger, sadness, fear or restless joy?", kind: "choice", options: ["Worry", "Anger or frustration", "Sadness or grief", "Fear", "Restlessness", "Not sure"] },
      { id: "season", label: "Which season do you feel best and worst in?", kind: "text" },
    ],
  },
  {
    key: "functional",
    title: "Functional wellness intake",
    modality: "functional",
    blurb: "Food, gut, blood sugar, sleep, stress and hormones, in plain language.",
    questions: [
      ...BASICS,
      { id: "meals", label: "When do you eat your first and last meal, and what do they usually look like?", kind: "long" },
      { id: "crash", label: "Do you get shaky, irritable or sleepy when meals are late or after eating?", kind: "yesno" },
      { id: "gut", label: "Any bloating, reflux, constipation or loose stools? How often?", kind: "long" },
      { id: "light", label: "How much daylight do you get in the morning, and screen time at night?", kind: "text" },
      { id: "cycle", label: "If you have a cycle, how is it? (regularity, pain, mood)", kind: "long" },
      { id: "labs", label: "Have you had any recent lab work you would like to share with me?", kind: "yesno" },
    ],
  },
];

export const DEFAULT_CONSENT = `I understand that my practitioner offers traditional wellness education and support, and does not diagnose, treat or cure disease or replace my medical provider. I will keep my medical provider informed and will not stop or change any prescribed medicine without speaking to them. I have listed every medicine, supplement and herb I take, and I will tell my practitioner about any changes. I understand my information is kept private and is only shared with my permission.`;

/** Words in an intake that mean the practitioner should look at once and consider referral. */
const RED_FLAGS: [RegExp, string][] = [
  [/chest pain|pain in (my|the) chest|crushing/i, "Chest pain"],
  [/suicid|kill myself|end my life|self[- ]harm|don'?t want to (live|be here)/i, "Thoughts of self-harm"],
  [/bleed(ing)? (in|during) pregnan|pregnan\w* .*bleed/i, "Bleeding in pregnancy"],
  [/short(ness)? of breath|can'?t breathe|trouble breathing/i, "Trouble breathing"],
  [/faint(ed|ing)|passed out|lost consciousness/i, "Fainting"],
  [/blood in (my )?(stool|urine|vomit)|vomiting blood|coughing (up )?blood/i, "Blood in stool, urine, vomit or cough"],
  [/sudden (severe|worst) headache|worst headache/i, "Sudden severe headache"],
  [/numb(ness)? (on|in) one side|face drooping|slurred speech/i, "Possible stroke signs"],
  [/unexplained weight loss|losing weight without/i, "Unexplained weight loss"],
  [/warfarin|blood thinner|chemo|immunosuppress|transplant|lithium|insulin/i, "High-interaction medicine listed"],
];

export function findRedFlags(text: string): string[] {
  const found = new Set<string>();
  for (const [re, label] of RED_FLAGS) if (re.test(text)) found.add(label);
  return [...found];
}
