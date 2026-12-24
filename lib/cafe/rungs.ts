/**
 * The Café's eight rungs: a ladder of extraction from the gentlest cup to the
 * hardest bark. Each rung teaches one way water (or milk, honey, vinegar,
 * broth) opens a plant, and why that way suits that part of the plant.
 */
import type { Rung } from "./types";

export const RUNGS: Rung[] = [
  {
    key: "first-cup", numeral: "I", title: "The First Cup", method: "Stirred, not steeped",
    lede: "Start with what you already know how to make. A food powder stirred into warm water, a pinch of salt and a squeeze of citrus. Nothing to strain, nothing to time.",
    why: "When the plant is already ground fine, there is nothing for the water to open. It simply carries what you stir into it. These cups teach you to taste before you think, and to notice a drink in your body.",
  },
  {
    key: "leaf-flower", numeral: "II", title: "Leaf and Flower", method: "Infusion, covered",
    lede: "Hot water poured over the delicate parts of the plant, a lid on, and a short wait. The way most people first meet herbs, and the one most people rush.",
    why: "Leaves and flowers keep much of their character in volatile oils that rise with the steam. A covered cup catches them. A long boil drives them off and leaves a flat, tired tea.",
  },
  {
    key: "cold-pot", numeral: "III", title: "The Cold Pot", method: "Cold infusion, overnight",
    lede: "Some plants give their best to cold water and patience. Set them steeping at night and strain them in the morning.",
    why: "Mucilage, the soothing gel in marshmallow root, and the bright acids of hibiscus come out well in cold water, while heat would break the gel down and pull harsh tannins out with the colour.",
  },
  {
    key: "seed-root", numeral: "IV", title: "Seed and Root", method: "Decoction, a gentle simmer",
    lede: "Dense things in a pot with a lid, at a simmer rather than a boil. The kitchen begins to smell of the plant.",
    why: "Roots and seeds are tough. What they have to give is held inside thick cell walls that need heat and time to open. Steep them like a leaf and most of it stays behind.",
  },
  {
    key: "bark-wood", numeral: "V", title: "Bark and Wood", method: "Long decoction",
    lede: "The hardest material in the apothecary. Barks and woody mushrooms ask for the longest simmer and the most respect, because several of them act strongly.",
    why: "Bark is the plant's armour, built to keep things in. A long, lidded simmer is the only way water gets through it. This is also the rung where you meet herbs that behave like medicines, so their cautions matter most.",
  },
  {
    key: "milks", numeral: "VI", title: "Milks and Lattes", method: "Simmered in milk, with fat",
    lede: "Warm milk, dairy or plant, carries what water can't. Spices and roots that love fat travel better here.",
    why: "Some of a plant's compounds dissolve in fat rather than water. Turmeric's colour is the easy example: watch it streak in water and spread evenly in milk.",
  },
  {
    key: "honey-vinegar", numeral: "VII", title: "Honeys, Vinegars and Syrups", method: "The forgotten solvents",
    lede: "Before tinctures were common in every home, there were honeys, vinegars and syrups. They keep, they taste good, and they were made in ordinary kitchens.",
    why: "Honey draws out and preserves. Vinegar's acid pulls minerals and flavour from plants. Sugar in a syrup keeps a decoction from spoiling. Each solvent takes different things from the same plant.",
  },
  {
    key: "broth", numeral: "VIII", title: "Broth and Congee", method: "The kitchen as dispensary",
    lede: "The top of the ladder is the bottom of the soup pot. In Chinese food therapy, the gentlest medicine is a meal.",
    why: "Long, slow cooking with roots and grains makes something easy to digest and deeply warming. The tradition calls this protecting the middle: feeding the digestion before asking anything else of it.",
  },
];

export const RUNG = new Map(RUNGS.map((r) => [r.key, r]));
