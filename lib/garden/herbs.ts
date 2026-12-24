/**
 * The physic garden: every herb a student can walk up to, grouped into the
 * rooms of the walk (Your Plot holds no herbs of its own: it shows the
 * student's, see lib/garden/plot.ts) (lib/garden/walk.ts draws them). Pure data, no imports, so
 * the walk, the herbarium list, the herb pages and the Café can all share it.
 *
 * Keys match lib/world/plants.ts where a plant already exists there.
 * `art` is "<form>:<tint>": the plate forms in lib/world/botanical.ts plus the
 * garden forms in lib/garden/forms.ts (tree, weeping, berry, pod, grass,
 * rhizome, bracket, burr, passion).
 * `aka` are the names a lesson might use for the plant (title-cased, matched
 * as whole words). `strict` herbs are matched in lesson prose only by their
 * Latin or unambiguous names (rose, sage, oak... are ordinary words too).
 * `season` is the month numbers (1-12) when the named part is gathered or the
 * plant is in flower in a temperate northern garden.
 */

export type RoomKey = "gate" | "plot" | "kitchen" | "meadow" | "hedgerow" | "moon" | "glasshouse" | "grove" | "locked" | "cafe";

export type Room = {
  key: RoomKey;
  numeral: string;
  name: string;
  line: string;
  /** What stands in the room behind the beds (drawn in lib/garden/walk.ts). */
  landmark: string;
};

export type Herb = {
  key: string;
  common: string;
  latin: string;
  room: RoomKey;
  art: string;
  /** Size in the bed; 1 is a herb, ~1.6 a shrub, ~2.2 a tree. */
  size?: number;
  part: string;
  taste: string;
  nature: string;
  /** How to meet it with your senses, in a sentence or two. */
  meet: string;
  /** How it is most often taken. */
  cup: string;
  /** The one thing to know before you use it. */
  care: string;
  season: { months: number[]; what: string };
  aka?: string[];
  strict?: boolean;
  /** Only to look at: poisonous plants of the locked garden. */
  poison?: boolean;
};

export const ROOMS: Room[] = [
  { key: "gate", numeral: "I", name: "The Wicket Gate", line: "Rosemary for remembrance at the gate, and lavender to walk you in.", landmark: "gate" },
  { key: "plot", numeral: "II", name: "Your Plot", line: "Every student has a bed here. It fills as you finish lessons.", landmark: "plot" },
  { key: "kitchen", numeral: "III", name: "The Kitchen Bed", line: "The herbs that belong in every cup. Start here, and taste everything.", landmark: "kitchen" },
  { key: "meadow", numeral: "IV", name: "The Bee Meadow", line: "Flowers first. The bees found these long before we wrote them down.", landmark: "meadow" },
  { key: "hedgerow", numeral: "V", name: "The Hedgerow", line: "The ones that find you. Most people walk past them and call them weeds.", landmark: "hedgerow" },
  { key: "moon", numeral: "VI", name: "The Moon Garden", line: "Pale flowers that open for the evening, and the herbs that bring it on.", landmark: "moon" },
  { key: "glasshouse", numeral: "VII", name: "The Glasshouse", line: "Warmth carried from far away: beans, barks and roots from the tropics.", landmark: "glasshouse" },
  { key: "grove", numeral: "VIII", name: "The Bark Grove", line: "Bark, root and the slow medicines that take years to grow.", landmark: "grove" },
  { key: "locked", numeral: "IX", name: "The Locked Garden", line: "Look, never pick. The poisons, and the remedies homeopathy makes from them.", landmark: "locked" },
  { key: "cafe", numeral: "X", name: "The Café Terrace", line: "Sit down. Most of what you met can be poured into a cup.", landmark: "cafe" },
];

export const HERBS: Herb[] = [
  /* ---------- I · The Wicket Gate ---------- */
  {
    key: "rosemary", common: "Rosemary", latin: "Salvia rosmarinus", room: "gate", art: "needle:#8aa0c8", size: 1.25,
    part: "Leaf", taste: "Pungent, a little bitter", nature: "Warming, drying",
    meet: "Run your hand up a stem and smell your palm. The scent stays for an hour, which is why it was the herb of memory.",
    cup: "A sprig steeped in just-boiled water, covered, for ten minutes.",
    care: "Generous in food and tea. The essential oil is a different thing: never swallow it, and avoid it in pregnancy and epilepsy.",
    season: { months: [12, 1, 2, 3, 4], what: "In flower" }, aka: ["Rosemary", "Rosmarinus"],
  },
  {
    key: "lavender", common: "Lavender", latin: "Lavandula angustifolia", room: "gate", art: "spike:#8a74b8",
    part: "Flower", taste: "Aromatic, a little bitter", nature: "Cooling, relaxing",
    meet: "Brush the flower spikes as you pass. The oil sits in tiny glands on the calyx, so the scent rises the moment you touch it.",
    cup: "A teaspoon of flowers per cup, steeped five minutes. Longer turns it soapy.",
    care: "Lovely as tea and in the bath. Lavender oil is for the skin and the air, never to swallow.",
    season: { months: [6, 7, 8], what: "In flower" }, aka: ["Lavender", "Lavandula"],
  },

  /* ---------- II · The Kitchen Bed ---------- */
  {
    key: "peppermint", common: "Peppermint", latin: "Mentha × piperita", room: "kitchen", art: "leafy:#4f7a4a",
    part: "Leaf", taste: "Pungent, cool", nature: "Cooling then warming, relaxing",
    meet: "Turn a stem in your fingers. It is square, and the leaves come in pairs. Crush one and breathe in.",
    cup: "A heaped teaspoon of dried leaf per cup, covered so the oil stays in, for five to ten minutes.",
    care: "Can make heartburn worse. Keep strong mint oil away from the faces of babies and small children.",
    season: { months: [6, 7, 8, 9], what: "Leaf picked" }, aka: ["Peppermint", "Mentha", "Mint"],
  },
  {
    key: "chamomile", common: "Chamomile", latin: "Matricaria chamomilla", room: "kitchen", art: "daisy:#ffffff",
    part: "Flower", taste: "Sweet, bitter, aromatic", nature: "Cooling, relaxing",
    meet: "Pinch a flower head in half. The yellow centre is hollow, the quickest way to tell true chamomile from its look-alikes.",
    cup: "One to two teaspoons of flowers per cup, covered, for five to ten minutes. A longer steep brings out the bitter.",
    care: "A daisy-family plant: anyone allergic to ragweed may react. Gentle enough that it is the first herb most families meet.",
    season: { months: [5, 6, 7, 8], what: "In flower" }, aka: ["Chamomile", "Matricaria", "Camomile"],
  },
  {
    key: "melissa", common: "Lemon balm", latin: "Melissa officinalis", room: "kitchen", art: "leafy:#8aa86a",
    part: "Leaf", taste: "Sour, aromatic", nature: "Cooling, relaxing",
    meet: "Rub a leaf: pure lemon, with no lemon in it. Bees crowd it in summer. Melissa is the Greek word for honeybee.",
    cup: "Best fresh: a small handful of leaves, covered, for ten minutes.",
    care: "Mildly calming, so notice it before you drive. People with an underactive thyroid should ask their doctor before taking it daily.",
    season: { months: [6, 7, 8], what: "Leaf picked" }, aka: ["Lemon Balm", "Melissa"],
  },
  {
    key: "thyme", common: "Thyme", latin: "Thymus vulgaris", room: "kitchen", art: "spike:#b88ab0",
    part: "Leaf and flower", taste: "Pungent, aromatic", nature: "Warming, drying",
    meet: "Kneel and press the low bushes with your palm. The tiny leaves are packed with thymol, the oil that makes it bite.",
    cup: "A teaspoon per cup, covered, ten minutes, often with honey.",
    care: "Safe as food and tea. The concentrated oil burns skin and should never be swallowed.",
    season: { months: [5, 6, 7], what: "In flower" }, aka: ["Thyme", "Thymus vulgaris"],
  },
  {
    key: "sage", common: "Sage", latin: "Salvia officinalis", room: "kitchen", art: "leafy:#9aaa8a", strict: true,
    part: "Leaf", taste: "Bitter, astringent, aromatic", nature: "Warming, drying",
    meet: "Feel the leaf: soft and pebbled like felt. Its drying nature is the reason it was the old gargle for a sore throat.",
    cup: "A teaspoon per cup, steeped ten minutes; as a gargle, let it cool.",
    care: "Fine in cooking. Skip medicinal amounts in pregnancy and while breastfeeding, since it can lower milk supply.",
    season: { months: [5, 6, 7], what: "Leaf picked" }, aka: ["Salvia officinalis", "Garden Sage"],
  },
  {
    key: "fennel", common: "Fennel", latin: "Foeniculum vulgare", room: "kitchen", art: "umbel:#d8c040", size: 1.2,
    part: "Seed", taste: "Sweet, aromatic", nature: "Warming",
    meet: "The feathery fronds smell of anise. Chew three seeds after a meal, as people have done for two thousand years.",
    cup: "A teaspoon of seeds, lightly crushed, steeped covered for ten minutes.",
    care: "A kitchen spice, gentle in tea. Large medicinal doses are best avoided in pregnancy.",
    season: { months: [8, 9, 10], what: "Seed gathered" }, aka: ["Fennel", "Foeniculum"],
  },
  {
    key: "lemon-verbena", common: "Lemon verbena", latin: "Aloysia citrodora", room: "kitchen", art: "leafy:#a8c070",
    part: "Leaf", taste: "Sour, sweet, aromatic", nature: "Cooling, relaxing",
    meet: "The brightest lemon scent in the garden. One leaf in a cup of hot water is a whole tea.",
    cup: "Three or four fresh leaves per cup, steeped five minutes.",
    care: "Gentle as an after-dinner tea. People with kidney disease should keep to small amounts.",
    season: { months: [7, 8, 9], what: "Leaf picked" }, aka: ["Lemon Verbena", "Aloysia"],
  },
  {
    key: "garlic", common: "Garlic", latin: "Allium sativum", room: "kitchen", art: "umbel:#e8e0ea",
    part: "Bulb", taste: "Pungent", nature: "Hot, drying",
    meet: "Crush a clove and wait ten minutes before you cook it. The heat-loving compound, allicin, forms only once the clove is broken.",
    cup: "Food first: raw in dressings and honey, or slow-cooked in everything.",
    care: "Thins the blood a little. Stop concentrated garlic before surgery and talk to a doctor if you take blood thinners.",
    season: { months: [7, 8], what: "Bulb lifted" }, aka: ["Garlic", "Allium"],
  },

  /* ---------- III · The Bee Meadow ---------- */
  {
    key: "calendula", common: "Calendula", latin: "Calendula officinalis", room: "meadow", art: "daisy:#d9893a",
    part: "Flower", taste: "Bitter, a little salty, resinous", nature: "Neutral, drying",
    meet: "Pick a flower head and your fingers come away sticky. That resin is the part herbalists want.",
    cup: "Mostly for the skin: flowers infused in oil for a salve. As tea, a teaspoon per cup.",
    care: "A daisy-family plant, so watch for allergy. Not to be taken by mouth in pregnancy.",
    season: { months: [6, 7, 8, 9, 10], what: "In flower" }, aka: ["Calendula", "Pot Marigold"],
  },
  {
    key: "echinacea", common: "Echinacea", latin: "Echinacea purpurea", room: "meadow", art: "daisy:#b8608a", size: 1.15,
    part: "Root and flower", taste: "Pungent, a little bitter", nature: "Cooling",
    meet: "Touch the cone in the centre: spiny, like a hedgehog, which is what its Greek name means. Good root makes the tongue tingle.",
    cup: "Usually as a tincture of the root, or a tea of root and flower at the first sign of a cold.",
    care: "A daisy-family plant. People with autoimmune conditions or on immune-suppressing drugs should ask their doctor first.",
    season: { months: [7, 8, 9], what: "In flower" }, aka: ["Echinacea", "Coneflower"],
  },
  {
    key: "yarrow", common: "Yarrow", latin: "Achillea millefolium", room: "meadow", art: "umbel:#f2ece0",
    part: "Flower and leaf", taste: "Bitter, pungent, astringent", nature: "Cooling and warming, drying",
    meet: "Count the leaf: a thousand tiny feathers, millefolium. Soldiers packed it into wounds, so it carries Achilles' name.",
    cup: "A teaspoon per cup, steeped ten minutes, hot for a feverish chill.",
    care: "Avoid in pregnancy. A daisy-family plant, so it can trigger allergies.",
    season: { months: [6, 7, 8, 9], what: "In flower" }, aka: ["Yarrow", "Achillea"],
  },
  {
    key: "hypericum", common: "St John's wort", latin: "Hypericum perforatum", room: "meadow", art: "fivepetal:#e8c03a",
    part: "Flowering top", taste: "Bitter, astringent", nature: "Cooling, drying",
    meet: "Hold a leaf to the light: it is pricked with tiny windows. Rub a yellow flower and your fingers turn red.",
    cup: "As tea or tincture, but only after checking every medicine you take.",
    care: "It changes how the body clears many drugs, including the Pill, antidepressants and blood thinners. It can make skin burn faster in the sun.",
    season: { months: [6, 7, 8], what: "In flower" }, aka: ["St John's Wort", "St. John's Wort", "Hypericum"],
  },
  {
    key: "arnica", common: "Arnica", latin: "Arnica montana", room: "meadow", art: "daisy:#e8b43a",
    part: "Flower", taste: "Bitter", nature: "Warming",
    meet: "A mountain daisy with ragged golden petals. Found in bruise creams and, far diluted, as one of homeopathy's best-known remedies.",
    cup: "Never as a tea. Used only as a cream or gel on unbroken skin, or as a homeopathic preparation.",
    care: "Poisonous if swallowed as the plant or a tincture. Keep it off broken skin.",
    season: { months: [6, 7, 8], what: "In flower" }, aka: ["Arnica"],
  },
  {
    key: "rose", common: "Rose", latin: "Rosa damascena", room: "meadow", art: "fivepetal:#d88a9a", size: 1.3, strict: true,
    part: "Petal and hip", taste: "Sweet, astringent", nature: "Cooling",
    meet: "Old roses smell strongest in the early morning. The hips that follow in autumn are richer in vitamin C than oranges.",
    cup: "A small handful of unsprayed petals, or crushed hips simmered ten minutes and strained well.",
    care: "Very gentle. Use only roses that were never sprayed, and strain hip tea through cloth to catch the hairs.",
    season: { months: [6, 7, 9, 10], what: "Petals, then hips" }, aka: ["Rosa", "Rose Hip", "Rosehip", "Rose Petal", "Rose Petals"],
  },
  {
    key: "vitex", common: "Chaste tree", latin: "Vitex agnus-castus", room: "meadow", art: "spike:#9a88c8", size: 1.4,
    part: "Berry", taste: "Pungent, a little bitter", nature: "Warming",
    meet: "A shrub of lilac spikes, loud with bees in late summer. The small peppery berries are the medicine.",
    cup: "Usually a tincture or capsule taken each morning for several cycles.",
    care: "Works on hormones slowly. Not for use in pregnancy, or alongside the Pill or fertility treatment without medical advice.",
    season: { months: [9, 10], what: "Berry gathered" }, aka: ["Vitex", "Chaste Tree", "Chasteberry", "Agnus-castus"],
  },

  /* ---------- IV · The Hedgerow ---------- */
  {
    key: "nettle", common: "Nettle", latin: "Urtica dioica", room: "hedgerow", art: "leafy:#5e7a5a",
    part: "Leaf, seed, root", taste: "Salty, green", nature: "Cooling, drying",
    meet: "Grip it firmly from below, the way country children do, and it stings less. Drying or cooking takes the sting away completely.",
    cup: "A long infusion: a handful of dried leaf in a jar of boiling water, left four hours or overnight.",
    care: "Wear gloves to gather it. It moves water, so ask first if you take blood-pressure pills, blood thinners or lithium.",
    season: { months: [3, 4, 5], what: "Young tops picked" }, aka: ["Nettle", "Nettles", "Stinging Nettle", "Urtica"],
  },
  {
    key: "dandelion", common: "Dandelion", latin: "Taraxacum officinale", room: "hedgerow", art: "dandelion:#e8c03a",
    part: "Root and leaf", taste: "Bitter", nature: "Cooling, drying",
    meet: "Snap a stem and the white milk runs out. Every part is edible, from the bitter spring leaves to the roasted root.",
    cup: "Leaves as a salad green or tea; root roasted and simmered fifteen minutes as a coffee-like drink.",
    care: "A daisy-family plant. People with gallbladder trouble, or on water pills or lithium, should ask before using it as medicine.",
    season: { months: [10, 11, 12, 2, 3], what: "Root dug" }, aka: ["Dandelion", "Taraxacum"],
  },
  {
    key: "plantain", common: "Plantain", latin: "Plantago major", room: "hedgerow", art: "leafy:#6a8a5a",
    part: "Leaf", taste: "Salty, a little bitter", nature: "Cooling, moistening",
    meet: "Look down on any path: the ribbed leaves lie flat where feet go. Chewed and pressed onto a bee sting, it is the walker's first aid.",
    cup: "Mostly fresh on the skin; as tea, a teaspoon of dried leaf per cup.",
    care: "Very gentle. Pick it away from roadsides and sprayed lawns.",
    season: { months: [4, 5, 6, 7, 8, 9], what: "Leaf picked" }, aka: ["Plantain", "Plantago"],
  },
  {
    key: "burdock", common: "Burdock", latin: "Arctium lappa", room: "hedgerow", art: "burr:#9a5a8a", size: 1.35,
    part: "Root", taste: "Sweet, a little bitter", nature: "Cooling, moistening",
    meet: "The burrs that cling to your socks inspired Velcro. The long root, gobo, is eaten as a vegetable in Japan.",
    cup: "Sliced dried root simmered fifteen to twenty minutes.",
    care: "A daisy-family plant, so watch for allergy. It may lower blood sugar, so ask first if you take diabetes medicine.",
    season: { months: [9, 10, 11, 12], what: "Root dug" }, aka: ["Burdock", "Arctium"],
  },
  {
    key: "elder", common: "Elder", latin: "Sambucus nigra", room: "hedgerow", art: "umbel:#f4efe2", size: 1.7,
    part: "Flower and berry", taste: "Sweet, sour", nature: "Cooling, then warming",
    meet: "Creamy flower plates in June that smell of muscat, then black berries in September. The country people's medicine chest.",
    cup: "Flowers steeped ten minutes; ripe berries cooked into syrup.",
    care: "Always cook the berries. Raw berries, leaves, stems and unripe fruit can make you sick.",
    season: { months: [6, 9], what: "Flowers, then berries" }, aka: ["Elderberry", "Elderflower", "Elderberries", "Elderflowers", "Sambucus"], strict: true,
  },
  {
    key: "hawthorn", common: "Hawthorn", latin: "Crataegus monogyna", room: "hedgerow", art: "berry:#b83a3a", size: 1.7,
    part: "Leaf, flower, berry", taste: "Sour, sweet, astringent", nature: "Cooling",
    meet: "The May tree of old hedges: white blossom in spring, dark red haws in autumn, thorns all year.",
    cup: "Flowering tops as tea; berries simmered or made into a syrup, taken for months.",
    care: "Traditionally a herb of the heart, which is exactly why anyone on heart medicine must talk to their doctor first.",
    season: { months: [5, 9, 10], what: "Blossom, then haws" }, aka: ["Hawthorn", "Crataegus"],
  },
  {
    key: "raspberry", common: "Raspberry leaf", latin: "Rubus idaeus", room: "hedgerow", art: "berry:#c8406a", size: 1.3,
    part: "Leaf", taste: "Astringent, mild", nature: "Cooling, toning",
    meet: "Pick the leaf, not just the fruit. It tastes like a gentle black tea, with none of the caffeine.",
    cup: "A teaspoon of dried leaf per cup, steeped ten minutes.",
    care: "Traditionally kept for the last weeks of pregnancy, and only with the midwife's blessing.",
    season: { months: [5, 6, 7], what: "Leaf picked" }, aka: ["Raspberry", "Raspberry Leaf", "Rubus"],
  },
  {
    key: "marshmallow", common: "Marshmallow", latin: "Althaea officinalis", room: "hedgerow", art: "fivepetal:#f0d8e0", size: 1.35,
    part: "Root and leaf", taste: "Sweet, slippery", nature: "Cooling, moistening",
    meet: "Grows where the ground stays wet. Soak the root in cold water overnight and it turns the water silky: the original marshmallow.",
    cup: "A cold infusion: a tablespoon of chopped root in a cup of cold water for several hours.",
    care: "It coats the gut, so take other medicines an hour apart from it.",
    season: { months: [10, 11], what: "Root dug" }, aka: ["Marshmallow", "Althaea"],
  },

  {
    key: "chicory", common: "Chicory", latin: "Cichorium intybus", room: "hedgerow", art: "daisy:#7a9ad8", size: 1.2,
    part: "Root", taste: "Bitter", nature: "Cooling",
    meet: "Sky-blue flowers along the lane that open in the morning and close by noon. The roasted root has stood in for coffee for centuries.",
    cup: "Roasted root simmered ten minutes, alone or with dandelion.",
    care: "A daisy-family plant, so watch for allergy. People with gallstones should ask before using it often.",
    season: { months: [9, 10, 11], what: "Root dug" }, aka: ["Chicory", "Cichorium"],
  },
  {
    key: "wild-cherry", common: "Wild cherry", latin: "Prunus serotina", room: "hedgerow", art: "berry:#5a1a2a", size: 1.9,
    part: "Inner bark", taste: "Bitter, astringent, of almond", nature: "Cooling",
    meet: "Scratch a young twig and smell bitter almond. The old cough syrups were built on its inner bark.",
    cup: "Dried inner bark steeped in hot water, never boiled, and most often made into a syrup.",
    care: "Bark, leaves and pits hold compounds that release cyanide. Use only properly dried bark, in small amounts for short spells, and never in pregnancy.",
    season: { months: [9, 10], what: "Bark gathered" }, aka: ["Wild Cherry", "Prunus serotina"],
  },

  /* ---------- V · The Moon Garden ---------- */
  {
    key: "valerian", common: "Valerian", latin: "Valeriana officinalis", room: "moon", art: "umbel:#f0d8e0", size: 1.4,
    part: "Root", taste: "Pungent, bitter", nature: "Warming, relaxing",
    meet: "Sweet pale flowers above, and a root that smells like old socks. Cats find it as thrilling as catnip.",
    cup: "Usually a tincture or capsule; the tea works, but few people love the smell.",
    care: "Makes some people drowsy and a few people wired. Do not drive on it or combine it with sleeping pills or alcohol.",
    season: { months: [9, 10, 11], what: "Root dug" }, aka: ["Valerian", "Valeriana"],
  },
  {
    key: "passionflower", common: "Passionflower", latin: "Passiflora incarnata", room: "moon", art: "passion:#8a74b8", size: 1.3,
    part: "Leaf and vine", taste: "Bitter, a little sweet", nature: "Cooling, relaxing",
    meet: "The strangest flower in the garden: a crown of purple threads, like a clock face. It climbs by curling tendrils.",
    cup: "A teaspoon of dried herb per cup, steeped ten to fifteen minutes in the evening.",
    care: "Can make you sleepy. Avoid in pregnancy and with sedative medicines.",
    season: { months: [7, 8, 9], what: "In flower" }, aka: ["Passionflower", "Passion Flower", "Passiflora"],
  },
  {
    key: "linden", common: "Linden", latin: "Tilia cordata", room: "moon", art: "tree:#e8dc9a", size: 2.1,
    part: "Flower and bract", taste: "Sweet, mucilaginous", nature: "Cooling, relaxing",
    meet: "Stand under it in early summer: the whole tree hums with bees and smells of honey. The flowers hang from a pale leaf-like wing.",
    cup: "A tablespoon of flowers and bracts per cup, steeped ten minutes. A bedtime tea across France.",
    care: "Gentle. Old, stale flowers lose their scent and their worth, so buy them fresh each year.",
    season: { months: [6, 7], what: "In flower" }, aka: ["Linden", "Lime Blossom", "Tilia"],
  },
  {
    key: "oat", common: "Oat", latin: "Avena sativa", room: "moon", art: "grass:#d8c890", size: 1.2,
    part: "Milky seed and straw", taste: "Sweet", nature: "Neutral, moistening",
    meet: "Squeeze a green seed for the few days it is ripe and a drop of white milk comes out. That moment is when it is picked.",
    cup: "Oatstraw as a long overnight infusion; milky oat as a fresh tincture.",
    care: "Very gentle. Oats are often grown beside wheat, so people with coeliac disease should look for certified gluten-free.",
    season: { months: [6, 7], what: "Milky seed picked" }, aka: ["Milky Oat", "Milky Oats", "Oatstraw", "Avena"], strict: true,
  },
  {
    key: "skullcap", common: "Skullcap", latin: "Scutellaria lateriflora", room: "moon", art: "spike:#7a8ac8",
    part: "Flowering top", taste: "Bitter", nature: "Cooling, relaxing",
    meet: "Tiny blue hooded flowers on one side of the stem. Each seed pod looks like a little helmet.",
    cup: "A teaspoon of dried herb per cup; best fresh as a tincture.",
    care: "Buy from a trusted source: cheap skullcap has been found mixed with germander, which harms the liver.",
    season: { months: [7, 8, 9], what: "In flower" }, aka: ["Skullcap", "Scullcap", "Scutellaria"],
  },

  /* ---------- VI · The Glasshouse ---------- */
  {
    key: "cacao", common: "Cacao", latin: "Theobroma cacao", room: "glasshouse", art: "pod:#c8743a", size: 2,
    part: "Bean", taste: "Bitter, rich", nature: "Warming",
    meet: "The pods grow straight out of the trunk. The beans inside are fermented and roasted into cacao, one of the richest food sources of magnesium.",
    cup: "Grated raw cacao whisked into hot water or milk: the simplest elixir in the Café.",
    care: "Contains caffeine and theobromine, so go easy at night. Poisonous to dogs.",
    season: { months: [10, 11, 12, 1, 2, 3], what: "Pods harvested" }, aka: ["Cacao", "Cocoa", "Theobroma"],
  },
  {
    key: "ginger", common: "Ginger", latin: "Zingiber officinale", room: "glasshouse", art: "rhizome:#e0b060", size: 1.2,
    part: "Rhizome", taste: "Pungent", nature: "Hot fresh, hotter dried",
    meet: "The part you buy is not a root but a stem that runs underground. Fresh ginger warms the surface; dried ginger warms deep.",
    cup: "A thumb of fresh ginger sliced thin and simmered ten minutes, with honey and lemon.",
    care: "Safe in food. Large doses add to the effect of blood thinners.",
    season: { months: [11, 12, 1], what: "Rhizome lifted" }, aka: ["Ginger", "Zingiber"],
  },
  {
    key: "cinnamon", common: "Cinnamon", latin: "Cinnamomum verum", room: "glasshouse", art: "tree:#a8603a", size: 1.8,
    part: "Inner bark", taste: "Sweet, pungent", nature: "Warming, drying",
    meet: "True cinnamon is papery and rolls into many thin layers. The thick, single-layer stick is cassia, a cousin.",
    cup: "A broken stick simmered ten minutes, alone or with ginger.",
    care: "Cassia contains coumarin, which strains the liver in large daily amounts. For everyday use, choose Ceylon cinnamon.",
    season: { months: [5, 6, 10, 11], what: "Bark peeled after the rains" }, aka: ["Cinnamon", "Cinnamomum", "Cassia"],
  },
  {
    key: "turmeric", common: "Turmeric", latin: "Curcuma longa", room: "glasshouse", art: "rhizome:#e8a030", size: 1.2,
    part: "Rhizome", taste: "Bitter, pungent", nature: "Warming, drying",
    meet: "Cut a fresh rhizome and it is bright orange inside, and it will stain everything it touches.",
    cup: "Simmered in milk with black pepper and a little fat, which help the body absorb it.",
    care: "Fine as a spice. Concentrated supplements can add to blood thinners and trouble people with gallstones.",
    season: { months: [1, 2, 3], what: "Rhizome lifted" }, aka: ["Turmeric", "Curcuma"],
  },
  {
    key: "tulsi", common: "Tulsi", latin: "Ocimum tenuiflorum", room: "glasshouse", art: "spike:#9a6aa0",
    part: "Leaf", taste: "Pungent, a little sweet", nature: "Warming",
    meet: "Holy basil, grown at the door of Indian homes. It smells of clove and pepper more than the basil you cook with.",
    cup: "A teaspoon of dried leaf per cup, steeped five to ten minutes. A daily tea.",
    care: "May lower blood sugar. Traditionally avoided by people trying to conceive.",
    season: { months: [7, 8, 9], what: "Leaf picked" }, aka: ["Tulsi", "Holy Basil", "Ocimum"],
  },
  {
    key: "hibiscus", common: "Hibiscus", latin: "Hibiscus sabdariffa", room: "glasshouse", art: "fivepetal:#c8304a", size: 1.25,
    part: "Calyx", taste: "Sour", nature: "Cooling",
    meet: "The tea is made not from the petals but from the fleshy red cup behind them. It turns water the colour of rubies.",
    cup: "A teaspoon per cup, hot or cold-steeped overnight. The agua de Jamaica of Mexico.",
    care: "Can lower blood pressure. Avoid in pregnancy, and ask first if you take blood-pressure medicine.",
    season: { months: [10, 11, 12], what: "Calyxes picked" }, aka: ["Hibiscus", "Roselle"],
  },

  {
    key: "cardamom", common: "Cardamom", latin: "Elettaria cardamomum", room: "glasshouse", art: "leafy:#7a9a5a", size: 1.3,
    part: "Seed pod", taste: "Pungent, sweet", nature: "Warming",
    meet: "Crack a green pod: inside are sticky black seeds that smell of lemon and eucalyptus. By weight it is one of the dearest spices on earth.",
    cup: "Two or three pods, crushed, simmered with tea, milk or coffee.",
    care: "Safe as a spice. People with gallstones should keep to food amounts.",
    season: { months: [10, 11, 12, 1, 2], what: "Pods picked" }, aka: ["Cardamom", "Elettaria"],
  },
  {
    key: "clove", common: "Clove", latin: "Syzygium aromaticum", room: "glasshouse", art: "tree:#b0503a", size: 1.8,
    part: "Flower bud", taste: "Pungent, numbing", nature: "Hot",
    meet: "Each clove is a flower bud, picked pink before it opens and dried brown. Bite one and your tongue goes numb: that is eugenol at work.",
    cup: "Two or three cloves in a pot of spiced tea or warm cider.",
    care: "Clove oil can burn the mouth and is never for children. Large amounts add to the effect of blood thinners.",
    season: { months: [9, 10, 11, 12, 1, 2], what: "Buds picked" }, aka: ["Syzygium", "Clove Oil", "Oil of Cloves"], strict: true,
  },
  {
    key: "black-pepper", common: "Black pepper", latin: "Piper nigrum", room: "glasshouse", art: "vine:#5a4a3a", size: 1.3, strict: true,
    part: "Fruit", taste: "Pungent", nature: "Hot, drying",
    meet: "A climbing vine whose green berries dry into peppercorns. Its piperine helps the body take up turmeric.",
    cup: "A few crushed peppercorns in golden milk or a ginger decoction.",
    care: "Fine in food. Large amounts irritate a sensitive stomach.",
    season: { months: [12, 1, 2, 3], what: "Berries picked" }, aka: ["Black Pepper", "Piper nigrum", "Peppercorn", "Peppercorns"],
  },

  /* ---------- VII · The Bark Grove ---------- */
  {
    key: "willow", common: "White willow", latin: "Salix alba", room: "grove", art: "weeping:#a8b878", size: 2.3,
    part: "Bark", taste: "Bitter, astringent", nature: "Cooling, drying",
    meet: "The tree that gave the world aspirin. Its bark holds salicin, which the body turns into a gentler cousin of it.",
    cup: "A teaspoon of bark simmered fifteen minutes.",
    care: "Not for children, anyone allergic to aspirin, or anyone on blood thinners.",
    season: { months: [3, 4], what: "Bark peeled" }, aka: ["Willow", "Salix"],
  },
  {
    key: "oak", common: "Oak", latin: "Quercus robur", room: "grove", art: "tree:#7a8a4a", size: 2.4, strict: true,
    part: "Bark", taste: "Very astringent", nature: "Cooling, drying",
    meet: "Taste a pinch of bark and your mouth puckers. That tightening is tannin, the same that tans leather.",
    cup: "A strong simmered decoction, mostly as a gargle or a compress.",
    care: "Too strong to drink for long. Use it for days, not weeks.",
    season: { months: [3, 4], what: "Bark peeled" }, aka: ["Quercus", "Oak Bark"],
  },
  {
    key: "cramp-bark", common: "Cramp bark", latin: "Viburnum opulus", room: "grove", art: "berry:#c83a3a", size: 1.7,
    part: "Bark", taste: "Bitter, astringent", nature: "Neutral, relaxing",
    meet: "Guelder rose: lace-cap flowers in spring and glassy red berries all winter. The name tells you what the bark was used for.",
    cup: "Bark simmered fifteen minutes, or as a tincture.",
    care: "The raw berries upset the stomach. Ask first if you take blood-pressure medicine.",
    season: { months: [4, 5], what: "Bark peeled" }, aka: ["Cramp Bark", "Viburnum", "Guelder Rose"],
  },
  {
    key: "slippery-elm", common: "Slippery elm", latin: "Ulmus rubra", room: "grove", art: "tree:#8a9a6a", size: 2.2,
    part: "Inner bark", taste: "Sweet, slippery", nature: "Cooling, moistening",
    meet: "The inner bark, powdered and stirred into water, becomes a soothing gruel. Settlers lived on it in lean winters.",
    cup: "A teaspoon of powder whisked into warm water or milk, with honey.",
    care: "The wild trees are at risk, so buy only from responsible, cultivated sources. Take other medicines an hour apart.",
    season: { months: [3, 4], what: "Inner bark peeled" }, aka: ["Slippery Elm", "Ulmus"],
  },
  {
    key: "ginkgo", common: "Ginkgo", latin: "Ginkgo biloba", room: "grove", art: "fan:#c8b040", size: 1.6,
    part: "Leaf", taste: "Bitter, astringent", nature: "Neutral",
    meet: "A living fossil: the same fan-shaped leaves grew in the age of dinosaurs. In autumn every leaf turns gold on the same few days.",
    cup: "Usually a standardised leaf extract; the home tea is weak.",
    care: "Can increase bleeding with blood thinners. Never eat the raw seeds.",
    season: { months: [10, 11], what: "Gold leaf gathered" }, aka: ["Ginkgo"],
  },
  {
    key: "licorice", common: "Licorice", latin: "Glycyrrhiza glabra", room: "grove", art: "rhizome:#c8a060", size: 1.1,
    part: "Root", taste: "Very sweet", nature: "Neutral, moistening",
    meet: "Fifty times sweeter than sugar. A little root rounds out almost any tea blend, which is why it appears in so many.",
    cup: "A small piece of root simmered with other herbs; a little goes a long way.",
    care: "Daily use can raise blood pressure and lower potassium. Avoid in pregnancy and with high blood pressure or heart trouble.",
    season: { months: [10, 11], what: "Root dug" }, aka: ["Licorice", "Liquorice", "Glycyrrhiza", "Gan Cao"],
  },
  {
    key: "ashwagandha", common: "Ashwagandha", latin: "Withania somnifera", room: "grove", art: "berry:#e0603a", size: 1.3,
    part: "Root", taste: "Bitter, a little sweet", nature: "Warming",
    meet: "A nightshade cousin with orange berries wrapped in papery lanterns. Its Sanskrit name means the smell of a horse.",
    cup: "Powdered root simmered in warm milk at night.",
    care: "Avoid in pregnancy and with thyroid conditions unless a doctor agrees. Rare liver problems have been reported.",
    season: { months: [11, 12, 1], what: "Root dug" }, aka: ["Ashwagandha", "Withania"],
  },
  {
    key: "astragalus", common: "Astragalus", latin: "Astragalus membranaceus", room: "grove", art: "rhizome:#e8d8a0", size: 1.1,
    part: "Root", taste: "Sweet", nature: "Warming",
    meet: "Sold as long flat slices like yellow tongue depressors. In Chinese kitchens it goes into winter soups.",
    cup: "A few slices simmered in soup or broth for an hour, then lifted out.",
    care: "People with autoimmune conditions or on immune-suppressing drugs should ask their doctor first.",
    season: { months: [10, 11], what: "Root dug" }, aka: ["Astragalus", "Huang Qi"],
  },
  {
    key: "reishi", common: "Reishi", latin: "Ganoderma lingzhi", room: "grove", art: "bracket:#a83a2a",
    part: "Fruiting body", taste: "Bitter", nature: "Neutral",
    meet: "Not a plant at all: a mushroom with a shine like lacquer, growing as shelves on old logs. Far too woody to eat.",
    cup: "Slices simmered for an hour or more into a dark, bitter tea.",
    care: "Can add to blood thinners and blood-pressure medicine. Rare liver problems have been reported with powders.",
    season: { months: [8, 9, 10], what: "Shelves cut" }, aka: ["Reishi", "Ganoderma", "Ling Zhi"],
  },

  {
    key: "goji", common: "Goji", latin: "Lycium barbarum", room: "grove", art: "berry:#e04a2a", size: 1.4,
    part: "Berry", taste: "Sweet, a little sour", nature: "Neutral",
    meet: "Arching branches hung with small scarlet berries. In Chinese kitchens they are simmered into soups and rice porridge.",
    cup: "A small handful of dried berries soaked or simmered in hot water, then eaten.",
    care: "A nightshade cousin that may add to the effect of warfarin. Ask first if you take blood thinners.",
    season: { months: [8, 9, 10], what: "Berries picked" }, aka: ["Goji", "Wolfberry", "Lycium", "Gou Qi Zi"],
  },

  /* ---------- VIII · The Locked Garden ---------- */
  {
    key: "belladonna", common: "Deadly nightshade", latin: "Atropa belladonna", room: "locked", art: "bell:#6a3a4a", size: 1.35, poison: true,
    part: "Every part", taste: "Do not taste", nature: "Poisonous",
    meet: "Dull purple bells and glossy black berries that look like cherries. Renaissance women dropped it in their eyes to widen the pupils: bella donna.",
    cup: "Never prepared at home. In homeopathy it is diluted until none of the plant is left.",
    care: "A few berries can kill a child. Never pick, taste or handle it.",
    season: { months: [8, 9], what: "Berries ripen" }, aka: ["Belladonna", "Atropa"],
  },
  {
    key: "aconite", common: "Monkshood", latin: "Aconitum napellus", room: "locked", art: "spike:#4a5aa8", size: 1.3, poison: true,
    part: "Every part", taste: "Do not taste", nature: "Poisonous",
    meet: "Tall spires of deep blue hoods. The most poisonous plant in a European garden, and the source of the remedy Aconite.",
    cup: "Never prepared at home.",
    care: "Poison can pass through the skin. Gardeners wear gloves just to weed near it.",
    season: { months: [7, 8], what: "In flower" }, aka: ["Aconite", "Aconitum", "Monkshood"],
  },
  {
    key: "bryonia", common: "White bryony", latin: "Bryonia alba", room: "locked", art: "vine:#c8d0a0", poison: true,
    part: "Every part", taste: "Do not taste", nature: "Poisonous",
    meet: "A climbing vine with curling tendrils and red berries in autumn, over a huge white root. The source of the remedy Bryonia.",
    cup: "Never prepared at home.",
    care: "The berries and root are poisonous. Never pick or taste.",
    season: { months: [9, 10], what: "Berries ripen" }, aka: ["Bryonia", "Bryony"],
  },
  {
    key: "pulsatilla", common: "Pasque flower", latin: "Pulsatilla vulgaris", room: "locked", art: "bell:#7a5aa8", poison: true,
    part: "Every part", taste: "Do not taste", nature: "Poisonous when fresh",
    meet: "Silky purple bells that open around Easter, then feathery seed heads. Homeopathy's Pulsatilla is made from a close cousin.",
    cup: "Never prepared at home.",
    care: "The fresh plant blisters skin and mouth. Look, do not touch.",
    season: { months: [3, 4, 5], what: "In flower" }, aka: ["Pulsatilla", "Pasque Flower"],
  },
  {
    key: "ruta", common: "Rue", latin: "Ruta graveolens", room: "locked", art: "fivepetal:#d8c060", poison: true,
    part: "Every part", taste: "Do not taste", nature: "Poisonous",
    meet: "Blue-green leaves shaped like little paddles, with a strong, strange smell. The source of the remedy Ruta.",
    cup: "Never prepared at home.",
    care: "Sap on skin, then sunlight, leaves blisters that can last weeks. Dangerous in pregnancy.",
    season: { months: [6, 7, 8], what: "In flower" }, aka: ["Ruta", "Rue"], strict: true,
  },
  {
    key: "thuja", common: "Arbor vitae", latin: "Thuja occidentalis", room: "locked", art: "needle:#5e7a5a", size: 1.6, poison: true,
    part: "Leaf", taste: "Do not taste", nature: "Toxic in quantity",
    meet: "The tree of life, a cedar-like evergreen with flat sprays of scale leaves. The source of the remedy Thuja.",
    cup: "Never prepared at home.",
    care: "Its oil, thujone, damages nerves in quantity. Never brewed as a tea.",
    season: { months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], what: "Evergreen" }, aka: ["Thuja", "Arbor Vitae"],
  },
  {
    key: "foxglove", common: "Foxglove", latin: "Digitalis purpurea", room: "locked", art: "spike:#b05a9a", size: 1.5, poison: true,
    part: "Every part", taste: "Do not taste", nature: "Poisonous",
    meet: "Speckled pink bells for bumblebees to crawl into. William Withering's study of it in 1785 gave medicine digoxin, still used for the heart.",
    cup: "Never prepared at home.",
    care: "Stops the heart. Its first-year leaves look like comfrey and borage, so learn them apart before you forage anything.",
    season: { months: [6, 7], what: "In flower" }, aka: ["Foxglove", "Digitalis"],
  },
];

export const HERB_BY_KEY = new Map(HERBS.map((h) => [h.key, h]));

export function herbsIn(room: RoomKey): Herb[] {
  return HERBS.filter((h) => h.room === room);
}

export const ROOM_BY_KEY = new Map(ROOMS.map((r) => [r.key, r]));

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export function monthName(m: number): string {
  return MONTHS[(m - 1 + 12) % 12];
}

/** Herbs whose part is gathered (or which are in flower) in the given month. */
export function inSeason(month: number): Herb[] {
  return HERBS.filter((h) => h.season.months.includes(month) && h.season.months.length < 12);
}
