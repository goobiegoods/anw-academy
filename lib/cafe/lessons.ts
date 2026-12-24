/** Course slugs the Café ties into (the authored ANW courses). */
export const C = {
  herbIntro: "introduction-to-herbal-medicine",
  herbSafety: "herbal-safety-responsible-use",
  materia: "materia-medica-i-the-foundational-herbs",
  apothecary: "herbal-preparations-the-home-apothecary",
  energetics: "herbal-energetics-constitutional-assessment",
  women: "herbs-for-women-s-wellness",
  adaptogens: "adaptogens-the-stress-response",
  tcmIntro: "introduction-to-tcm",
  tcmFood: "food-as-medicine-tcm-nutrition",
  nutrition: "foundations-of-nutrition",
  gut: "the-gut-the-microbiome",
  sleep: "circadian-health-sleep",
  stress: "stress-resilience-the-nervous-system",
} as const;

export const L = (course: string, n: number, why: string) => ({ course, n, why });
