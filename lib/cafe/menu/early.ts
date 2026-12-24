/**
 * Rungs I to IV: the first cup, leaf and flower, the cold pot, seed and root.
 * Every measure, time and temperature is [ORELE: …] until Orel writes it in
 * Admin › The Café. Nothing here diagnoses or treats disease.
 */
import type { Elixir, SafetyLine } from "../types";
import { C, L } from "../lessons";

const food = (note: string): SafetyLine => ({ level: "food", note });
const ask = (note: string): SafetyLine => ({ level: "ask", note });
const avoid = (note: string): SafetyLine => ({ level: "avoid", note });
const MEDS = "your naturopath, herbalist, or whoever you consider your medical provider";

export const EARLY: Elixir[] = [
  /* ---------- I · The First Cup ---------- */
  {
    slug: "cacao-and-water", name: "Cacao and water", line: "The first cup. Pure cacao, warm water, nothing else.", rung: "first-cup",
    herbs: ["cacao"], also: ["warm water", "a pinch of salt, if you like"], hours: ["dawn", "day"], seasons: ["autumn", "winter", "spring", "summer"],
    taste: ["bitter", "sweet"], temp: 0, moisture: 0,
    why: [
      "This is where the Café begins, because it is a drink almost everyone already trusts. Pure cacao, with no sugar or milk in it, is a food. It is also one of the richer plant sources of magnesium, a mineral the body uses quietly in hundreds of everyday tasks.",
      "Before cacao was a sweet, it was a drink. In Mesoamerica it was whisked with water, often with spices, and taken seriously. Tasting it plain teaches you something you will use for every herb that follows: bitterness is not a fault. It is information.",
    ],
    method: [
      "Warm the water until it is hot but not boiling: [ORELE: water temperature for cacao].",
      "Put [ORELE: amount of cacao powder per cup] in the cup, add a splash of the water and stir to a smooth paste first. This stops it clumping.",
      "Pour in the rest of the water, [ORELE: water per cup], stirring as you go.",
      "Add a few grains of salt if you like. It softens the bitterness more than sugar would.",
      "Drink it slowly, and notice where you feel it.",
    ],
    serve: "Plain, in a small cup. Whisk it frothy if you have a whisk.", keeps: "Make it fresh each time. Keep the powder dry, dark and sealed.",
    safety: {
      pregnancy: ask("Cacao carries caffeine. Keep an eye on your total caffeine for the day and talk it over with " + MEDS + "."),
      children: ask("Cacao is mildly stimulating. A small, weak cup earlier in the day, if at all."),
      medicines: ask("Caffeine and theobromine can matter with stimulants, some antidepressants and heart rhythm medicines. Ask " + MEDS + "."),
      also: ["Cacao is poisonous to dogs and cats. Keep your cup out of reach."],
    },
    lessons: [L(C.nutrition, 1, "Micronutrients: magnesium and the minerals"), L(C.herbIntro, 3, "Why bitterness matters")],
    pairs: ["forest-cacao", "garden-water"], notice: "Where did the bitterness land: front of the tongue, back of the throat, or nowhere?",
  },
  {
    slug: "garden-water", name: "Garden water", line: "Water, sea salt, citrus and a sprig of mint.", rung: "first-cup",
    herbs: ["peppermint"], also: ["water", "unrefined sea salt", "lemon or lime"], hours: ["dawn", "day"], seasons: ["summer", "spring"],
    taste: ["salty", "sour", "aromatic"], temp: -1, moisture: 0,
    why: [
      "The simplest drink in the garden, and a lesson in the salty taste. Unrefined salt carries a little of the minerals that refined salt has had taken out, and citrus makes the water pleasant enough to actually drink.",
      "Herbalists often say the first remedy is the one nobody bothers with: enough water, taken through the day. This cup is how you start that habit with something you'll enjoy.",
    ],
    method: [
      "Fill a jug with [ORELE: water for the jug], cool or room temperature.",
      "Stir in [ORELE: amount of sea salt for the jug] until it disappears. It should taste barely salty, never like the sea.",
      "Add [ORELE: amount of citrus juice for the jug] and a sprig of peppermint, lightly bruised.",
      "Let it sit while you do something else, then pour.",
    ],
    serve: "Cool, over ice in summer, with the mint left in.", keeps: "In the fridge for [ORELE: how long garden water keeps in the fridge]. Take the mint out once it goes dark.",
    safety: {
      pregnancy: food("A kitchen drink. If you have been told to watch your salt, follow that advice."),
      children: food("Fine as a weak version. Skip the mint sprig for babies."),
      medicines: ask("If you are on a salt-restricted diet, blood pressure medicines, or lithium, ask " + MEDS + " before adding salt to your water."),
    },
    lessons: [L(C.nutrition, 1, "Minerals and the salty taste"), L(C.tcmFood, 0, "The salty flavour")],
    pairs: ["peppermint-tea", "cold-hibiscus"], notice: "Did it taste better or worse than plain water? Your thirst is information too.",
  },
  {
    slug: "cacao-husk-tea", name: "Cacao husk tea", line: "The shell of the bean, steeped. Chocolate scent, very little weight.", rung: "first-cup",
    herbs: ["cacao"], also: ["boiling water"], hours: ["day", "dusk"], seasons: ["autumn", "winter"],
    taste: ["aromatic", "bitter"], temp: 0, moisture: 0,
    why: [
      "The papery shells that are winnowed away from roasted cacao beans make a cup that smells like a chocolate shop and drinks like a light tea. It carries much less than the bean itself.",
      "It is here to teach you that the same plant gives different medicines from different parts. You will meet that idea again with elder, with rose, and with every root.",
    ],
    method: [
      "Put [ORELE: amount of cacao husk per cup] in a pot or cup.",
      "Pour over freshly boiled water, [ORELE: water per cup], and cover.",
      "Steep [ORELE: steeping time for cacao husk].",
      "Strain and taste it before you decide whether it wants a drop of milk.",
    ],
    serve: "Hot, plain, or with a splash of milk.", keeps: "The dry husk keeps in a sealed jar away from light.",
    safety: {
      pregnancy: ask("Lighter than the bean but not caffeine-free. Count it in your day."),
      children: ask("A weak cup, early in the day."),
      medicines: ask("As for cacao: ask " + MEDS + " if you take stimulants or heart rhythm medicines."),
      also: ["Keep it away from dogs and cats."],
    },
    lessons: [L(C.herbIntro, 2, "Infusions"), L(C.herbIntro, 1, "Plant parts and how they're gathered")],
    pairs: ["cacao-and-water"], notice: "Did the smell promise more than the taste gave? Write down the gap.",
  },

  /* ---------- II · Leaf and Flower ---------- */
  {
    slug: "peppermint-tea", name: "Peppermint, steeped properly", line: "The tea everyone has made, made with a lid on.", rung: "leaf-flower",
    herbs: ["peppermint"], also: ["boiling water"], hours: ["day", "dusk"], seasons: ["summer", "spring", "autumn"],
    taste: ["pungent", "aromatic"], temp: -1, moisture: -1,
    why: [
      "Peppermint is the diplomat of digestion. Herbalists have long given it after a heavy meal for its relaxing, settling feel, and its cooling, opening scent comes from oils that rise with the steam.",
      "That is why the lid matters. Lift it at the end and the drops of water on its underside smell stronger than the tea. Those drops are what you just saved.",
    ],
    method: [
      "Put [ORELE: amount of dried peppermint per cup] in a cup or pot. If it's fresh, use [ORELE: amount of fresh peppermint per cup].",
      "Pour freshly boiled water over it: [ORELE: water per cup].",
      "Cover it straight away. Steep [ORELE: steeping time for peppermint].",
      "Lift the lid over the cup so the drops fall back in. Strain.",
    ],
    serve: "Hot after a meal, or cooled over ice.", keeps: "Dried leaf keeps its scent for [ORELE: shelf life of dried peppermint] in a dark, sealed jar.",
    safety: {
      pregnancy: food("Peppermint tea is commonly drunk in pregnancy. If it gives you heartburn, stop."),
      children: ask("A weak cup suits older children. Keep peppermint oil and strong mint well away from babies' and toddlers' faces."),
      medicines: ask("Peppermint can make reflux worse. Peppermint oil capsules interact with some medicines; the tea is milder. Ask " + MEDS + " if you take regular medicine."),
    },
    lessons: [L(C.materia, 0, "Peppermint: The Diplomat of Digestion"), L(C.apothecary, 0, "Teas Done Properly: Infusion and Decoction")],
    pairs: ["after-supper-blend", "winter-three"], notice: "Open the lid and smell it before you strain. Then smell it again after. What changed?",
  },
  {
    slug: "chamomile-two-ways", name: "Chamomile, two ways", line: "One flower, a short steep and a long one. Two different cups.", rung: "leaf-flower",
    herbs: ["chamomile"], also: ["boiling water", "two cups"], hours: ["dusk", "night"], seasons: ["summer", "autumn", "winter", "spring"],
    taste: ["sweet", "bitter", "aromatic"], temp: 0, moisture: 0,
    why: [
      "Chamomile is the tea people reach for at bedtime, and for children, in many countries. Herbalists value it as a gentle relaxant and as a bitter for digestion.",
      "Make it twice, side by side. The short steep is sweet and floral. The long steep turns bitter, because the bitter compounds come out more slowly than the scent. You are not making a stronger tea. You are making a different one.",
    ],
    method: [
      "Put [ORELE: amount of dried chamomile per cup] in each of two cups.",
      "Pour freshly boiled water over both, [ORELE: water per cup], and cover both.",
      "Strain the first cup after [ORELE: short steeping time for chamomile].",
      "Strain the second after [ORELE: long steeping time for chamomile].",
      "Taste the first, then the second, then the first again.",
    ],
    serve: "The short cup at bedtime; the long cup after a meal.", keeps: "Dried flowers keep in a sealed, dark jar. They should still smell of apples.",
    safety: {
      pregnancy: ask("Commonly drunk as a tea. Keep to everyday cups, not strong or frequent ones, and talk it over with " + MEDS + "."),
      children: ask("Long given to children as a weak tea. Watch for any reaction the first time, and avoid it with ragweed or daisy allergy."),
      medicines: ask("Ask " + MEDS + " if you take blood thinners, sedatives or sleep medicines."),
      also: ["Avoid it if you react to ragweed, daisies, marigolds or chrysanthemums."],
    },
    lessons: [L(C.herbIntro, 2, "Infusions"), L(C.herbIntro, 3, "The Bitter Herbs")],
    pairs: ["evening-blend", "moon-milk"], notice: "Where does the bitter cup sit in your body compared with the sweet one?",
  },
  {
    slug: "lemon-balm-tea", name: "Fresh lemon balm", line: "A handful from the bed, a lid, and a quiet afternoon.", rung: "leaf-flower",
    herbs: ["melissa"], also: ["boiling water"], hours: ["day", "dusk"], seasons: ["summer", "spring"],
    taste: ["sour", "aromatic"], temp: -1, moisture: 0,
    why: [
      "Lemon balm is a gentle nervine, a plant herbalists turn to when someone is tense, scattered or low in spirits. Its lemon scent is the whole point, and it fades fast once the leaf is dried.",
      "Make this one fresh when the plant is growing, and you will understand why some herbs are kept as living plants rather than jars.",
    ],
    method: [
      "Pick [ORELE: amount of fresh lemon balm per cup] just before you brew. Tear the leaves.",
      "Pour over water that has just come off the boil: [ORELE: water per cup].",
      "Cover and steep [ORELE: steeping time for lemon balm].",
      "Strain. Taste it before deciding it needs honey; it often doesn't.",
    ],
    serve: "Warm, or chilled with a slice of lemon.", keeps: "Fresh is best. Dried lemon balm loses its scent within [ORELE: shelf life of dried lemon balm].",
    safety: {
      pregnancy: ask("A gentle herb, but ask " + MEDS + " before using it often in pregnancy."),
      children: ask("Traditionally given to children as a weak tea. Start with a small cup."),
      medicines: ask("Ask " + MEDS + " if you take thyroid medicine, sedatives or sleep medicines."),
    },
    lessons: [L(C.stress, 1, "The Autonomic Nervous System: Two Branches, One Balance"), L(C.herbIntro, 1, "Gathering and Drying")],
    pairs: ["evening-blend", "cold-hibiscus"], notice: "Make it once with fresh leaf and once with dried. Describe the difference in one word each.",
  },
  {
    slug: "nettle-overnight", name: "Nettle overnight", line: "A long, dark green infusion. More food than tea.", rung: "leaf-flower",
    herbs: ["nettle"], also: ["boiling water", "a jar with a lid"], hours: ["dawn", "day"], seasons: ["spring", "summer"],
    taste: ["salty", "bland", "astringent"], temp: -1, moisture: -1,
    why: [
      "Some herbalists make what they call a nourishing infusion: a generous amount of dried nettle left in hot water for hours, until the liquid turns deep green. It tastes of spinach and hay.",
      "Nettle leaf is a food plant, eaten as a spring green across Europe. This cup is about minerals and steadiness, not quick effects. Drying or steeping takes the sting away.",
    ],
    method: [
      "Put [ORELE: amount of dried nettle for the jar] in a heatproof jar.",
      "Fill it with freshly boiled water, [ORELE: water for the jar], and put the lid on.",
      "Leave it [ORELE: overnight steeping time for nettle].",
      "In the morning, strain through a sieve, pressing the leaves to get the last of it.",
    ],
    serve: "Cool or gently rewarmed, with a squeeze of lemon.", keeps: "In the fridge for [ORELE: how long nettle infusion keeps in the fridge].",
    safety: {
      pregnancy: ask("Nettle leaf is a common food, but ask " + MEDS + " before drinking a strong infusion in pregnancy."),
      children: ask("A small, weaker cup for older children. Not for babies."),
      medicines: ask("Nettle is rich in vitamin K and acts on fluid balance. Ask " + MEDS + " if you take blood thinners, diuretics, lithium, or blood pressure or diabetes medicines."),
      also: ["Gather fresh nettle with gloves, away from roads and sprayed fields."],
    },
    lessons: [L(C.nutrition, 1, "Micronutrients: The Spark Plugs of the Body"), L(C.apothecary, 0, "Long infusions")],
    pairs: ["cacao-and-water", "garden-water"], notice: "How does it compare with a short cup of nettle? Taste both if you can.",
  },
  {
    slug: "evening-blend", name: "The evening blend", line: "Chamomile, lemon balm and a few lavender buds.", rung: "leaf-flower",
    herbs: ["chamomile", "melissa", "lavender"], also: ["boiling water"], hours: ["dusk", "night"], seasons: ["autumn", "winter", "spring", "summer"],
    taste: ["sweet", "aromatic", "bitter"], temp: -1, moisture: 0,
    why: [
      "Your first real blend. Chamomile is the base, soft and familiar. Lemon balm lifts it. Lavender is the accent, used sparingly, because too much makes a cup taste of soap.",
      "Herbalists build a blend the way a cook builds a sauce: a main herb, a supporting herb, and something that ties them together. This is the lesson in a cup. Take it at the start of a wind-down, not as a switch.",
    ],
    method: [
      "Mix the dried herbs in these parts: chamomile [ORELE: parts chamomile], lemon balm [ORELE: parts lemon balm], lavender [ORELE: parts lavender].",
      "Put [ORELE: amount of blend per cup] in a cup.",
      "Pour over freshly boiled water, [ORELE: water per cup], and cover.",
      "Steep [ORELE: steeping time for the evening blend], then strain.",
    ],
    serve: "Warm, in low light, away from screens.", keeps: "Mix small batches. A blend loses scent faster than single herbs.",
    safety: {
      pregnancy: ask("Gentle herbs, but ask " + MEDS + " before drinking it every night in pregnancy."),
      children: ask("A weak version for older children. Leave out the lavender for little ones, and avoid with daisy-family allergy."),
      medicines: ask("All three can add to sedatives and sleep medicines. Ask " + MEDS + " if you take those, blood thinners or thyroid medicine."),
      also: ["Avoid with ragweed or daisy-family allergy (the chamomile)."],
    },
    lessons: [L(C.sleep, 4, "Building a Sleep-Supportive Life"), L(C.apothecary, 5, "Choosing the Right Preparation for the Person")],
    pairs: ["moon-milk", "chamomile-two-ways"], notice: "Can you pick out all three herbs by taste? Which one is loudest?",
  },
  {
    slug: "after-supper-blend", name: "After-supper blend", line: "Peppermint, crushed fennel and chamomile, for the table's end.", rung: "leaf-flower",
    herbs: ["peppermint", "fennel", "chamomile"], also: ["boiling water", "a pestle or the back of a spoon"], hours: ["dusk"], seasons: ["autumn", "winter", "spring", "summer"],
    taste: ["aromatic", "sweet", "pungent"], temp: 0, moisture: -1,
    why: [
      "Many kitchens end a meal with something aromatic: fennel seeds in India, mint tea in North Africa, chamomile in much of Europe. This cup puts three of those habits together.",
      "Notice the fennel. It is a seed, so on its own it would want a simmer. Crushing it first opens it enough to give its sweetness to a steep. That small step is how herbalists bend the rules sensibly.",
    ],
    method: [
      "Crush [ORELE: amount of fennel seed per cup] lightly, just until it smells sweet.",
      "Add [ORELE: amount of dried peppermint per cup] and [ORELE: amount of dried chamomile per cup].",
      "Pour over freshly boiled water, [ORELE: water per cup], and cover.",
      "Steep [ORELE: steeping time for the after-supper blend]. Strain.",
    ],
    serve: "Warm, at the table, once the plates are cleared.", keeps: "Crush the fennel fresh each time; keep the rest of the blend ready in a jar.",
    safety: {
      pregnancy: ask("Fennel needs care in pregnancy. Ask " + MEDS + " first."),
      children: avoid("Fennel is not for babies, and peppermint is not for little ones' faces. Choose a single gentle herb for children instead."),
      medicines: ask("Ask " + MEDS + " if you take hormone-related medicines, blood thinners or sedatives, or if you have reflux."),
      also: ["Avoid with daisy-family allergy (the chamomile)."],
    },
    lessons: [L(C.gut, 0, "The Digestive Sequence: From Mouth to Microbe"), L(C.materia, 0, "Peppermint")],
    pairs: ["peppermint-tea", "ginger-simmered"], notice: "Crush the fennel and smell it, then smell the finished cup. Did the seed survive the steep?",
  },
  {
    slug: "winter-three", name: "The winter three", line: "Yarrow, elder flower and peppermint: an old blend for the first shiver.", rung: "leaf-flower",
    herbs: ["yarrow", "elder", "peppermint"], also: ["boiling water", "a blanket"], hours: ["dusk", "night"], seasons: ["winter", "autumn"],
    taste: ["bitter", "aromatic", "sweet"], temp: 0, moisture: -1,
    why: [
      "This is one of the best-known blends in British and European folk herbalism. Herbalists have given it hot, under a blanket, at the first shiver of a chill, to warm the person through and open a gentle sweat. That is the tradition; it is not a treatment for any illness.",
      "It teaches something important about energetics. Yarrow is bitter and opening, elder flower light and relaxing, peppermint cooling at the surface. Together they do something none of them does alone.",
    ],
    method: [
      "Mix the three dried herbs: yarrow [ORELE: parts yarrow], elder flower [ORELE: parts elder flower], peppermint [ORELE: parts peppermint].",
      "Put [ORELE: amount of blend per cup] in a cup.",
      "Pour over freshly boiled water, [ORELE: water per cup], and cover.",
      "Steep [ORELE: steeping time for the winter three]. Strain and drink it hot.",
    ],
    serve: "As hot as is comfortable, wrapped up warm, then rest.", keeps: "Keep the dried blend in a sealed jar through the cold months.",
    safety: {
      pregnancy: avoid("Yarrow is avoided in pregnancy. Choose a different cup."),
      children: ask("Ask " + MEDS + " before giving it to a child."),
      medicines: ask("Yarrow may add to blood thinners. Ask " + MEDS + " if you take regular medicine."),
      also: ["Avoid with daisy-family allergy (the yarrow).", "A high fever, trouble breathing or a child who is unusually drowsy needs care, not tea: call your local emergency number or " + MEDS + "."],
    },
    lessons: [L(C.materia, 2, "Yarrow: The Soldier's Herb"), L(C.energetics, 0, "Heat and Cold: Reading Metabolic Fire")],
    pairs: ["elderberry-syrup", "ginger-scallion-broth"], notice: "Did you feel warmer at the skin, or deeper inside? Note how soon.",
  },
  {
    slug: "tulsi-and-rose", name: "Tulsi and rose", line: "Holy basil and unsprayed rose petals. A morning cup.", rung: "leaf-flower",
    herbs: ["tulsi", "rose"], also: ["boiling water"], hours: ["dawn", "day"], seasons: ["spring", "summer"],
    taste: ["aromatic", "pungent", "sweet"], temp: 0, moisture: -1,
    why: [
      "In Indian households, tulsi is grown by the door and greeted in the morning. In Ayurveda it is held in high regard, and western herbalists place it among the adaptogens. Our adaptogens course is honest about what that word can and cannot claim.",
      "Rose softens tulsi's peppery edge and adds a gentle astringency. A cup to begin a day slowly.",
    ],
    method: [
      "Put [ORELE: amount of dried tulsi per cup] and [ORELE: amount of dried rose petals per cup] in a cup.",
      "Pour over freshly boiled water, [ORELE: water per cup], and cover.",
      "Steep [ORELE: steeping time for tulsi and rose]. Strain.",
    ],
    serve: "Warm, first thing, before the day gets loud.", keeps: "Store the herbs separately and mix as you go.",
    safety: {
      pregnancy: avoid("Avoid tulsi in pregnancy and while trying to conceive."),
      children: ask("Ask " + MEDS + " before giving tulsi to a child."),
      medicines: ask("Ask " + MEDS + " if you take blood thinners or diabetes medicines."),
      also: ["Use only roses grown for eating, never sprayed garden roses."],
    },
    lessons: [L(C.adaptogens, 2, "What Adaptogens Are Not: The Hype and the Limits"), L(C.herbSafety, 3, "Sourcing and Quality")],
    pairs: ["ashwagandha-moon-milk", "cold-hibiscus"], notice: "Does tulsi feel lifting or settling to you? Herbalists disagree; you decide.",
  },

  /* ---------- III · The Cold Pot ---------- */
  {
    slug: "cold-hibiscus", name: "Cold hibiscus", line: "Garnet red, sour, steeped in cold water overnight.", rung: "cold-pot",
    herbs: ["hibiscus", "peppermint"], also: ["cold water", "a jar", "honey or nothing"], hours: ["day"], seasons: ["summer"],
    taste: ["sour", "aromatic"], temp: -1, moisture: 0,
    why: [
      "Agua de jamaica in Mexico, bissap in West Africa, sorrel at a Caribbean Christmas. Hibiscus is drunk cold in many hot countries, and it is a perfect first lesson in the sour taste and in cooling plants.",
      "Steeped cold, it is bright and clean. Steeped hot and long, it turns harsh. Same flower, different water.",
    ],
    method: [
      "Put [ORELE: amount of dried hibiscus for the jar] and a few mint leaves in a jar.",
      "Fill with cold water, [ORELE: water for the jar].",
      "Close it and leave it in the fridge [ORELE: cold steeping time for hibiscus].",
      "Strain. Sweeten only if you must.",
    ],
    serve: "Over ice, in a glass so you can see the colour.", keeps: "In the fridge for [ORELE: how long cold hibiscus keeps].",
    safety: {
      pregnancy: avoid("Avoid hibiscus in pregnancy."),
      children: ask("A small, diluted glass for older children."),
      medicines: ask("Hibiscus may lower blood pressure and blood sugar. Ask " + MEDS + " if you take blood pressure or diabetes medicines, or regular paracetamol (acetaminophen)."),
    },
    lessons: [L(C.energetics, 0, "Heat and Cold: Reading Metabolic Fire"), L(C.tcmFood, 0, "Thermal Nature and the Five Flavours")],
    pairs: ["garden-water", "lemon-balm-tea"], notice: "Hold it in your mouth before swallowing. What does sour do to your mouth?",
  },
  {
    slug: "cold-marshmallow", name: "Cold marshmallow root", line: "A slippery, soothing cup that heat would ruin.", rung: "cold-pot",
    herbs: ["marshmallow"], also: ["cold water", "a jar"], hours: ["dawn", "day", "night"], seasons: ["autumn", "winter", "summer"],
    taste: ["sweet", "bland"], temp: -1, moisture: 1,
    why: [
      "Marshmallow root is full of mucilage, a gel that swells in water. Herbalists use it for its soothing, coating quality when tissues feel dry or irritated. It is the classic moistening herb.",
      "Mucilage comes out best cold and slowly, and heat breaks it down. When you lift the jar in the morning, the liquid will be faintly thick. That texture is the medicine.",
    ],
    method: [
      "Put [ORELE: amount of cut marshmallow root for the jar] in a jar.",
      "Cover with cold water, [ORELE: water for the jar].",
      "Leave it [ORELE: cold steeping time for marshmallow root], stirring once if you remember.",
      "Strain through a fine sieve. Don't squeeze too hard or it turns gluey.",
    ],
    serve: "Cool or at room temperature, sipped slowly.", keeps: "In the fridge for [ORELE: how long marshmallow infusion keeps]. It spoils faster than most teas.",
    safety: {
      pregnancy: ask("Generally considered gentle; ask " + MEDS + " before regular use in pregnancy."),
      children: ask("Ask " + MEDS + " before giving it to a child."),
      medicines: ask("Its gel can slow how the body absorbs medicines taken at the same time. Take it well apart from them, and ask " + MEDS + ", especially with diabetes medicines."),
    },
    lessons: [L(C.energetics, 1, "Damp and Dry: The Water Balance of Tissue"), L(C.apothecary, 0, "Cold infusion")],
    pairs: ["slippery-elm-gruel", "chamomile-two-ways"], notice: "Rub a drop between finger and thumb. That slip is mucilage. How long does it last in your mouth?",
  },

  /* ---------- IV · Seed and Root ---------- */
  {
    slug: "ginger-simmered", name: "Ginger, simmered", line: "Fresh root, a lid and a slow simmer. The universal warmer.", rung: "seed-root",
    herbs: ["ginger"], also: ["water", "honey and lemon, if you like"], hours: ["dawn", "day"], seasons: ["autumn", "winter", "spring"],
    taste: ["pungent", "sweet"], temp: 2, moisture: -1,
    why: [
      "Put ginger in a cup with boiling water and it barely starts. Simmer it and the pot turns golden and fiery. This cup is the clearest lesson in why roots want a decoction.",
      "Ginger is used warming and settling across nearly every tradition in this Academy. Herbalists distinguish fresh, which spreads warmth outward, from dried, which sits deeper and hotter.",
    ],
    method: [
      "Slice [ORELE: amount of fresh ginger per cup] thinly. No need to peel it.",
      "Put it in a small pan with [ORELE: water per cup] cold water. Cover.",
      "Bring to a simmer, not a boil, and keep it there [ORELE: simmering time for ginger].",
      "Strain. Add honey and lemon once it has cooled a little, if you like.",
    ],
    serve: "Hot, in the morning or whenever you feel chilled.", keeps: "In the fridge for [ORELE: how long ginger decoction keeps]; rewarm gently.",
    safety: {
      pregnancy: ask("Ginger is widely used in pregnancy, but the amount matters. Ask " + MEDS + "."),
      children: ask("A weak, mild cup for older children. Honey is never for babies under one year."),
      medicines: ask("Large amounts may add to blood thinners and diabetes medicines. Ask " + MEDS + ", and if you have gallstones."),
    },
    lessons: [L(C.materia, 5, "Ginger: The Universal Warmer"), L(C.apothecary, 0, "Teas Done Properly: Infusion and Decoction")],
    pairs: ["masala-chai", "ginger-scallion-broth"], notice: "Steep one slice in a cup beside the pan. Taste both. That is the difference a simmer makes.",
  },
  {
    slug: "masala-chai", name: "Masala chai from the spices", line: "Cinnamon, cardamom, ginger, clove and pepper, simmered.", rung: "seed-root",
    herbs: ["ginger", "cinnamon", "cardamom", "clove", "black-pepper"], also: ["water", "milk", "black tea, optional", "sweetener, optional"], hours: ["dawn", "day"], seasons: ["autumn", "winter"],
    taste: ["pungent", "sweet", "aromatic"], temp: 2, moisture: -1,
    why: [
      "Chai is a decoction most people have tasted without knowing the word. Every spice in it is hard: bark, seed, bud, root and dried fruit. They need a simmer, which is why real chai is made on the stove.",
      "In energetic terms it is a cup of warming, pungent plants. Notice how each spice arrives at a different moment: ginger first, pepper last.",
    ],
    method: [
      "Lightly crush the spices: [ORELE: amount of each spice per pot: cinnamon, cardamom, clove, black pepper] and slice [ORELE: amount of fresh ginger per pot].",
      "Put them in a pan with [ORELE: water per pot]. Cover and simmer [ORELE: simmering time for chai spices].",
      "Add black tea now if you use it, and simmer [ORELE: simmering time once the tea goes in].",
      "Pour in [ORELE: milk per pot], bring it just to the edge of a boil, and strain.",
    ],
    serve: "Hot, in small glasses, the way it is poured at a street stall.", keeps: "Best fresh. The spice mix keeps in a jar for the season.",
    safety: {
      pregnancy: ask("Kitchen spices in normal amounts. Black tea adds caffeine. Ask " + MEDS + " about strong or frequent cups."),
      children: ask("A weak, milky version without black tea for older children."),
      medicines: ask("Pepper changes how some medicines are absorbed, and large amounts of cinnamon and clove matter with blood thinners and diabetes medicines. Ask " + MEDS + "."),
      also: ["Use Ceylon cinnamon if you drink chai often."],
    },
    lessons: [L(C.tcmFood, 0, "Thermal Nature and the Five Flavours"), L(C.energetics, 0, "Warming herbs")],
    pairs: ["ginger-simmered", "ceylon-cinnamon-bark"], notice: "List the spices in the order you taste them.",
  },
  {
    slug: "roasted-root-coffee", name: "Roasted root coffee", line: "Dandelion, chicory and burdock roots, roasted dark and simmered.", rung: "seed-root",
    herbs: ["dandelion", "chicory", "burdock"], also: ["water", "milk, optional"], hours: ["dawn", "day"], seasons: ["autumn", "winter", "spring"],
    taste: ["bitter", "sweet"], temp: -1, moisture: -1,
    why: [
      "Roasted chicory stood in for coffee across Europe in hard times and is still poured in New Orleans. Dandelion and burdock roots roast the same way, turning their raw bitterness dark, sweet and toasty.",
      "These are the classic bitter roots of western herbalism, the ones you'll meet as the weed that feeds the liver. Here they teach you that bitterness can be a pleasure, and that roasting changes a root's character.",
    ],
    method: [
      "Mix the roasted roots: dandelion [ORELE: parts dandelion], chicory [ORELE: parts chicory], burdock [ORELE: parts burdock].",
      "Put [ORELE: amount of root mix per cup] in a pan with [ORELE: water per cup]. Cover.",
      "Simmer [ORELE: simmering time for roasted roots].",
      "Strain into a cup. Add warm milk if you like it like a latte.",
    ],
    serve: "Hot, in a coffee cup, in the morning.", keeps: "Roasted roots keep in a sealed tin for [ORELE: shelf life of roasted roots].",
    safety: {
      pregnancy: ask("Ask " + MEDS + " before using dandelion and burdock roots regularly in pregnancy."),
      children: ask("Ask " + MEDS + " first."),
      medicines: ask("Dandelion acts on fluid balance and burdock on blood sugar. Ask " + MEDS + " if you take diuretics, lithium, diabetes medicines, blood thinners or some antibiotics."),
      also: ["Avoid with daisy-family allergy, gallstones or a blocked bile duct."],
    },
    lessons: [L(C.materia, 3, "Dandelion: The Weed That Feeds the Liver"), L(C.herbIntro, 3, "The Bitter Herbs"), L(C.gut, 3, "Fibre and Fermentation")],
    pairs: ["cacao-and-water", "masala-chai"], notice: "How long does the bitterness stay after you swallow? Time it.",
  },
  {
    slug: "licorice-root", name: "Licorice root, a teaching cup", line: "Sweeter than sugar, and a lesson in respect.", rung: "seed-root",
    herbs: ["licorice"], also: ["water"], hours: ["day"], seasons: ["winter", "autumn"],
    taste: ["sweet"], temp: 0, moisture: 1,
    why: [
      "Licorice root is many times sweeter than sugar, and herbalists use a little of it to soften and harmonise a blend. In Chinese medicine it appears in a great many formulas for that reason.",
      "It is on this menu to teach respect. Taken in larger amounts or for long stretches, licorice can raise blood pressure and lower potassium. A sweet, pleasant taste tells you nothing about how strong a plant is.",
    ],
    method: [
      "Put [ORELE: amount of licorice root per cup] in a pan with [ORELE: water per cup].",
      "Cover and simmer [ORELE: simmering time for licorice root].",
      "Strain. Taste it on its own once, then learn to use it as a pinch in other blends.",
    ],
    serve: "A small cup, once, for tasting. After that, as a pinch in a blend.", keeps: "The dried root keeps for a long time in a sealed jar.",
    safety: {
      pregnancy: avoid("Avoid licorice in pregnancy."),
      children: avoid("Not for children as a drink."),
      medicines: avoid("Licorice interacts with many medicines, including blood pressure medicines, diuretics, heart medicines and steroids. Avoid it unless " + MEDS + " has said yes."),
      also: ["Avoid with high blood pressure, heart or kidney conditions, or low potassium.", "Short courses only. Deglycyrrhizinated licorice (DGL) is a different preparation."],
    },
    lessons: [L(C.herbSafety, 1, "Drug-Herb Interactions: What Every Practitioner Must Know"), L(C.herbSafety, 0, "Why Herbs Are Not Always Safe")],
    pairs: ["ginger-simmered"], notice: "Sweet can still be strong. Write one sentence about what this cup taught you.",
  },
];
