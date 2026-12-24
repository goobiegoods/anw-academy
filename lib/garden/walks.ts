/**
 * Guided walks through the garden: themed routes from plant to plant, each
 * stop with one line on why it belongs on this walk, ending at a Café cup or
 * a lesson. Tradition and taste only, never a claim about treating anything.
 * Keys are garden herb keys (lib/garden/herbs.ts); ends are Café slugs
 * (lib/cafe) or garden lesson links.
 */
export type WalkStop = { herb: string; note: string };
export type GuidedWalk = { key: string; name: string; line: string; stops: WalkStop[]; end?: { name: string; href: string; cafe?: boolean } };

export const WALKS: GuidedWalk[] = [
  {
    key: "first-cups", name: "The first cups", line: "Where every student starts: the gentlest drinks in the garden.",
    stops: [
      { herb: "cacao", note: "The first cup in the Café is grated cacao and warm water, nothing else." },
      { herb: "peppermint", note: "The tea everyone has made. Here you learn to make it with a lid on." },
      { herb: "chamomile", note: "A short steep tastes sweet, a long one bitter. Same flower, two lessons." },
      { herb: "melissa", note: "Best fresh from the bed. The lemon scent fades fast once it is dried." },
      { herb: "nettle", note: "Steeped overnight, it is closer to a food than a tea." },
      { herb: "rose", note: "Petals in summer, hips in autumn: one shrub, two kinds of cup." },
      { herb: "hibiscus", note: "Sour and ruby red. It steeps well in cold water overnight." },
      { herb: "tulsi", note: "Clove and pepper in a leaf. Grown at the door of Indian homes for a daily cup." },
    ],
    end: { name: "Cacao and water", href: "/cafe/cacao-and-water", cafe: true },
  },
  {
    key: "evening", name: "The evening walk", line: "The herbs traditionally poured at the end of the day.",
    stops: [
      { herb: "chamomile", note: "The bedtime cup of half of Europe, gentle enough for most families." },
      { herb: "melissa", note: "Its old name in English was simply balm." },
      { herb: "lavender", note: "A few buds go a long way. Too many and the cup tastes of soap." },
      { herb: "linden", note: "In France, tilleul after dinner is as ordinary as coffee." },
      { herb: "passionflower", note: "A climber with a clock-face flower, taken in the evening in American herbalism." },
      { herb: "oat", note: "The milky seed is picked on the few days it is ripe." },
      { herb: "skullcap", note: "Little blue hoods on one side of the stem. Buy it from a source you trust." },
      { herb: "valerian", note: "Sweet flowers, pungent root. Never with sleeping pills or before driving." },
    ],
    end: { name: "The evening blend", href: "/cafe/evening-blend", cafe: true },
  },
  {
    key: "table", name: "The after-supper walk", line: "The aromatic and bitter herbs kept close to the table.",
    stops: [
      { herb: "peppermint", note: "The diplomat of digestion, in the words of your materia medica lesson." },
      { herb: "fennel", note: "Three seeds chewed after a meal, as people have done for two thousand years." },
      { herb: "cardamom", note: "Cracked into coffee and tea across the Middle East and India." },
      { herb: "ginger", note: "Fresh warms the surface, dried warms deep." },
      { herb: "dandelion", note: "Bitter leaves in spring, a roasted root in winter." },
      { herb: "chicory", note: "The bitter blue roadside flower whose root became a coffee." },
      { herb: "marshmallow", note: "The slippery one, steeped cold to keep its silk." },
    ],
    end: { name: "After-supper blend", href: "/cafe/after-supper-blend", cafe: true },
  },
  {
    key: "winter", name: "The winter warmers", line: "Pungent, warming plants for the cold months.",
    stops: [
      { herb: "garlic", note: "Crush it and wait ten minutes before it meets the heat." },
      { herb: "thyme", note: "The old chest-warming honeys and syrups of Europe start here." },
      { herb: "ginger", note: "Simmered ten minutes with honey and lemon." },
      { herb: "cinnamon", note: "True cinnamon rolls into many thin layers. Choose it for everyday use." },
      { herb: "clove", note: "A dried flower bud that numbs the tongue." },
      { herb: "black-pepper", note: "It helps the body take up turmeric in golden milk." },
      { herb: "elder", note: "The berries are always cooked, usually into a syrup." },
      { herb: "rose", note: "Autumn hips, simmered and strained through cloth." },
    ],
    end: { name: "Masala chai from the spices", href: "/cafe/masala-chai", cafe: true },
  },
  {
    key: "roots", name: "Under the ground", line: "Roots and rhizomes, dug when the plant's strength has gone down for winter.",
    stops: [
      { herb: "dandelion", note: "Dug in autumn, when the root is at its sweetest." },
      { herb: "chicory", note: "Roasted, it stood in for coffee in lean years." },
      { herb: "burdock", note: "The long root is eaten as a vegetable in Japan." },
      { herb: "marshmallow", note: "Soaked cold overnight, the root turns the water to silk." },
      { herb: "licorice", note: "Fifty times sweeter than sugar, and a teaching in moderation." },
      { herb: "ashwagandha", note: "Simmered in warm milk at night in Ayurvedic kitchens." },
      { herb: "astragalus", note: "Sliced like yellow tongue depressors, simmered into winter soups." },
      { herb: "turmeric", note: "Orange inside, and it stains everything it touches." },
      { herb: "valerian", note: "The root you smell before you see it." },
    ],
    end: { name: "Roasted root coffee", href: "/cafe/roasted-root-coffee", cafe: true },
  },
  {
    key: "bark", name: "The bark trail", line: "From the gentlest inner bark to the strongest tannin.",
    stops: [
      { herb: "slippery-elm", note: "Stirred into warm water, the inner bark becomes a soft gruel." },
      { herb: "cinnamon", note: "The bark you already keep in the kitchen." },
      { herb: "wild-cherry", note: "Steeped, never boiled, and only properly dried." },
      { herb: "cramp-bark", note: "Guelder rose: lace-cap flowers and glassy red berries." },
      { herb: "willow", note: "The tree that led chemists to aspirin." },
      { herb: "oak", note: "So much tannin that it once tanned leather. Taste a pinch and your mouth puckers." },
    ],
    end: { name: "Willow bark, the aspirin lesson", href: "/cafe/willow-bark", cafe: true },
  },
  {
    key: "remedies", name: "Homeopathy's sources", line: "The plants behind remedies you will meet in the School of Homeopathic Studies.",
    stops: [
      { herb: "arnica", note: "A mountain daisy, in bruise creams and as one of the best-known remedies." },
      { herb: "hypericum", note: "Hold a leaf to the light and you will see its tiny windows." },
      { herb: "calendula", note: "Sticky with resin, used on the skin and as a remedy." },
      { herb: "pulsatilla", note: "Silky bells around Easter, then feathery seed heads." },
      { herb: "belladonna", note: "A poison in the garden, diluted past chemistry in the remedy." },
      { herb: "aconite", note: "The most poisonous plant in a European garden." },
      { herb: "bryonia", note: "A climbing vine over a huge white root." },
      { herb: "ruta", note: "Sap and sunlight together blister the skin." },
      { herb: "thuja", note: "The tree of life, an evergreen of flat scale-leaf sprays." },
    ],
    end: { name: "The School of Homeopathic Studies", href: "/schools/homeopathic-studies" },
  },
  {
    key: "lookalikes", name: "The safety walk", line: "Learn the dangerous ones by sight, and the safe ones that need care.",
    stops: [
      { herb: "foxglove", note: "Its first-year leaves look like comfrey and borage. Learn them apart before you forage." },
      { herb: "belladonna", note: "Black berries that look like cherries. A few can kill a child." },
      { herb: "aconite", note: "Poison can pass through the skin. Gardeners wear gloves to weed near it." },
      { herb: "elder", note: "A kind plant with a rule: cook the berries, leave the leaves and stems." },
      { herb: "wild-cherry", note: "Bark, leaves and pits release cyanide unless properly dried." },
      { herb: "arnica", note: "Safe on unbroken skin, poisonous if swallowed." },
      { herb: "hypericum", note: "It changes how the body clears many medicines, the Pill among them." },
      { herb: "licorice", note: "A daily habit can raise blood pressure." },
    ],
    end: { name: "Why herbs are not always safe", href: "/garden/lesson/herbal-safety-responsible-use/0" },
  },
];

export const WALK_BY_KEY = new Map(WALKS.map((w) => [w.key, w]));
