/**
 * Rungs V to VIII: bark and wood, milks, honeys, vinegars and syrups, broth
 * and congee. Every measure, time and temperature is [ORELE: …] until Orel
 * writes it in Admin › The Café. Nothing here diagnoses or treats disease.
 */
import type { Elixir, SafetyLine } from "../types";
import { C, L } from "../lessons";

const food = (note: string): SafetyLine => ({ level: "food", note });
const ask = (note: string): SafetyLine => ({ level: "ask", note });
const avoid = (note: string): SafetyLine => ({ level: "avoid", note });
const MEDS = "your naturopath, herbalist, or whoever you consider your medical provider";
const HONEY = "Honey is never for babies under one year.";

export const LATE: Elixir[] = [
  /* ---------- V · Bark and Wood ---------- */
  {
    slug: "ceylon-cinnamon-bark", name: "Ceylon cinnamon and orange peel", line: "True cinnamon quills and dried peel, simmered sweet.", rung: "bark-wood",
    herbs: ["cinnamon"], also: ["water", "dried orange peel"], hours: ["day", "dusk"], seasons: ["autumn", "winter"],
    taste: ["sweet", "pungent", "astringent"], temp: 2, moisture: -1,
    why: [
      "The friendliest bark on the menu, and the place to learn how bark behaves. Drop a quill in boiling water and it gives a little. Simmer it under a lid and the pot turns red-brown and sweet.",
      "It is also a lesson in sourcing. The cinnamon in most shops is cassia, a different species with far more coumarin, which can be hard on the liver in large or daily amounts. For a cup you drink often, choose true Ceylon cinnamon.",
    ],
    method: [
      "Break [ORELE: amount of Ceylon cinnamon per pot] into pieces and add [ORELE: amount of dried orange peel per pot].",
      "Put them in a pan with [ORELE: water per pot]. Cover.",
      "Simmer [ORELE: simmering time for cinnamon bark].",
      "Strain. It needs no sweetening.",
    ],
    serve: "Hot on a cold afternoon.", keeps: "In the fridge for [ORELE: how long cinnamon decoction keeps].",
    safety: {
      pregnancy: ask("Cooking amounts are a spice. Ask " + MEDS + " about daily cups in pregnancy."),
      children: ask("A weak cup for older children, using Ceylon cinnamon only."),
      medicines: ask("Ask " + MEDS + " if you take diabetes medicines or blood thinners, or have liver trouble."),
      also: ["Cassia cinnamon in large or daily amounts carries coumarin. Choose Ceylon."],
    },
    lessons: [L(C.energetics, 0, "Heat and Cold: Reading Metabolic Fire"), L(C.herbSafety, 3, "Sourcing and Quality: Why It Changes Everything")],
    pairs: ["masala-chai", "golden-milk"], notice: "Simmer one quill and steep another. Compare the colour before you taste.",
  },
  {
    slug: "slippery-elm-gruel", name: "Slippery elm gruel", line: "Powdered inner bark, stirred into a soft, warm porridge.", rung: "bark-wood",
    herbs: ["slippery-elm", "cinnamon"], also: ["warm water or milk", "honey, optional"], hours: ["dawn", "night"], seasons: ["autumn", "winter", "spring", "summer"],
    taste: ["sweet", "bland"], temp: 0, moisture: 1,
    why: [
      "In old North American herbalism, powdered slippery elm inner bark was stirred into a gruel and given to people who could keep little else down. It is soft, mucilaginous and soothing. Herbalists still use it for its coating, comforting quality.",
      "It is also on our menu because the tree is under pressure in the wild. The United Plant Savers lists it as at risk. Buy only from cultivated or carefully harvested sources, and use it thoughtfully.",
    ],
    method: [
      "Put [ORELE: amount of slippery elm powder per bowl] in a bowl.",
      "Add a little warm liquid and stir to a smooth paste, as you would cacao.",
      "Stir in the rest, [ORELE: liquid per bowl], until it is the thickness of thin porridge.",
      "Dust with cinnamon. A little honey if you like.",
    ],
    serve: "Warm, with a spoon.", keeps: "Make it fresh. Keep the powder dry and sealed.",
    safety: {
      pregnancy: ask("Use inner bark only, and ask " + MEDS + " in pregnancy."),
      children: ask("Ask " + MEDS + " before giving it to a child. " + HONEY),
      medicines: ask("Its gel can slow how the body absorbs medicines. Take it well apart from them, and ask " + MEDS + "."),
      also: ["Buy only from cultivated or responsibly harvested sources."],
    },
    lessons: [L(C.herbSafety, 3, "Sourcing and Quality: Why It Changes Everything"), L(C.energetics, 1, "Damp and Dry")],
    pairs: ["cold-marshmallow", "chamomile-two-ways"], notice: "Compare the texture with the cold marshmallow. Which coats longer?",
  },
  {
    slug: "willow-bark", name: "Willow bark, the aspirin lesson", line: "The bark that led to aspirin. A cup to understand, not to reach for.", rung: "bark-wood",
    herbs: ["willow"], also: ["water"], hours: ["day"], seasons: ["autumn", "winter", "spring", "summer"],
    taste: ["bitter", "astringent"], temp: -1, moisture: -1,
    why: [
      "Willow bark was used for aches and fevers for a very long time. It carries salicin, which the body turns into salicylic acid. In the nineteenth century chemists worked from these compounds toward acetylsalicylic acid, sold as aspirin from 1899.",
      "This cup teaches the most important idea in herbal safety: when a plant works like a drug, it brings that drug's cautions with it. Everyone who should not take aspirin should not take willow bark.",
    ],
    method: [
      "Put [ORELE: amount of willow bark per cup] in a pan with [ORELE: water per cup].",
      "Cover and simmer [ORELE: simmering time for willow bark].",
      "Strain. Taste a small amount, and notice the bitterness and the drying feel on your tongue.",
    ],
    serve: "A tasting cup, once, for study.", keeps: "The dried bark keeps in a sealed jar.",
    safety: {
      pregnancy: avoid("Avoid willow bark in pregnancy and while breastfeeding."),
      children: avoid("Not for children or teenagers, for the same reason aspirin isn't."),
      medicines: avoid("Avoid with blood thinners, aspirin, anti-inflammatory painkillers, methotrexate and other medicines that interact with salicylates."),
      also: ["Avoid with aspirin allergy, asthma triggered by aspirin, stomach ulcers, bleeding problems or kidney trouble, and before surgery."],
    },
    lessons: [L(C.herbSafety, 1, "Drug-Herb Interactions: What Every Practitioner Must Know"), L(C.herbSafety, 2, "Pregnancy, Lactation, and Children: Special Populations")],
    pairs: ["licorice-root", "wild-cherry-bark"], notice: "Write down three people who should never drink this, before you drink it yourself.",
  },
  {
    slug: "cramp-bark", name: "Cramp bark", line: "Guelder rose bark, simmered. Tradition's answer to tight muscles.", rung: "bark-wood",
    herbs: ["cramp-bark", "ginger"], also: ["water"], hours: ["day", "dusk"], seasons: ["autumn", "winter", "spring", "summer"],
    taste: ["bitter", "astringent"], temp: 0, moisture: -1,
    why: [
      "The common name says how herbalists have used it: when muscles feel tight and crampy, including around the monthly cycle. It belongs to the tense and lax axis of energetics, a way of reading tone in the body that many modern students never learn.",
      "A slice of ginger warms the cup and the taste. Tradition holds that cramp bark works best taken early and regularly rather than once the cramp is fierce, and our women's wellness course looks at that honestly.",
    ],
    method: [
      "Put [ORELE: amount of cramp bark per cup] and a slice of ginger in a pan with [ORELE: water per cup].",
      "Cover and simmer [ORELE: simmering time for cramp bark].",
      "Strain and drink it warm.",
    ],
    serve: "Warm, with your feet up.", keeps: "In the fridge for [ORELE: how long cramp bark decoction keeps].",
    safety: {
      pregnancy: ask("Ask " + MEDS + " before any use in pregnancy."),
      children: ask("Ask " + MEDS + " first."),
      medicines: ask("Ask " + MEDS + " if you take blood thinners or blood pressure medicines."),
      also: ["Pain that is severe, sudden or new needs to be checked by " + MEDS + "."],
    },
    lessons: [L(C.women, 2, "Pain, Flow, and Pattern: Energetics of the Cycle"), L(C.energetics, 2, "Tense and Lax: The Forgotten Axis of Tone")],
    pairs: ["ginger-simmered", "evening-blend"], notice: "Notice your shoulders and jaw before and after. Did anything let go?",
  },
  {
    slug: "wild-cherry-bark", name: "Wild cherry bark", line: "A short, careful simmer of an old American bark.", rung: "bark-wood",
    herbs: ["wild-cherry", "thyme"], also: ["water", "honey"], hours: ["dusk", "night"], seasons: ["winter", "autumn"],
    taste: ["bitter", "astringent", "aromatic"], temp: -1, moisture: -1,
    why: [
      "Wild cherry bark is a classic of old American herbalism, made into syrups for the chest in winter. It smells faintly of almonds, and that scent is a warning: the bark carries compounds that the body can turn into cyanide.",
      "Herbalists use it in modest amounts for short periods, and that is the lesson here. Some plants are not dangerous because they are rare or exotic. They are dangerous because they are strong, and the dose is the difference.",
    ],
    method: [
      "Put [ORELE: amount of wild cherry bark per cup] in a pan with [ORELE: water per cup]. Cover.",
      "Simmer gently [ORELE: simmering time for wild cherry bark]. Herbalists keep this one below a hard boil.",
      "Add a sprig of thyme for the last minutes, then strain.",
      "Stir in a little honey once it is warm, not hot.",
    ],
    serve: "A small cup in the evening, for study.", keeps: "Make it fresh. Keep the bark sealed and dry.",
    safety: {
      pregnancy: avoid("Avoid wild cherry bark in pregnancy and while breastfeeding."),
      children: avoid("Not for children. " + HONEY),
      medicines: ask("Ask " + MEDS + " if you take regular medicine, especially sedatives."),
      also: ["Short-term only.", "Never use the leaves, the wilted leaves or the pits."],
    },
    lessons: [L(C.herbSafety, 0, "Why Herbs Are Not Always Safe: The Truth About Toxicity"), L(C.herbSafety, 4, "Dosage Principles: The Art of the Right Amount")],
    pairs: ["thyme-honey", "willow-bark"], notice: "Smell the dry bark. What does the almond scent tell you now?",
  },
  {
    slug: "reishi-long-simmer", name: "Reishi, the long simmer", line: "Lacquered red mushroom, sliced and simmered slowly.", rung: "bark-wood",
    herbs: ["reishi", "cinnamon"], also: ["water", "a few dates, optional"], hours: ["dusk", "night"], seasons: ["autumn", "winter"],
    taste: ["bitter", "sweet"], temp: 0, moisture: 0,
    why: [
      "Reishi grows on wood and is as hard as wood. It cannot be eaten, so it is simmered for a long time. In Chinese tradition, lingzhi has been honoured for a very long time and appears in classical texts and art.",
      "It is bitter, deeply so. A stick of cinnamon or a few dates make it easier. This cup teaches patience: the longest simmer on the menu, and a reminder that the research on mushrooms is still young.",
    ],
    method: [
      "Put [ORELE: amount of sliced reishi per pot] in a pan with [ORELE: water per pot] and a cinnamon stick.",
      "Cover and keep at the lowest simmer [ORELE: simmering time for reishi]. Top up with hot water if it drops too far.",
      "Strain. Add a few chopped dates for the last part of the simmer if you want it sweeter.",
    ],
    serve: "Warm, in the evening.", keeps: "In the fridge for [ORELE: how long reishi decoction keeps].",
    safety: {
      pregnancy: ask("Ask " + MEDS + " before using reishi in pregnancy."),
      children: ask("Ask " + MEDS + " first."),
      medicines: ask("Ask " + MEDS + " if you take blood thinners, blood pressure, diabetes or immune-suppressing medicines, and stop before surgery."),
    },
    lessons: [L(C.adaptogens, 2, "What Adaptogens Are Not: The Hype and the Limits"), L(C.tcmIntro, 0, "Qi: The Force That Moves Everything")],
    pairs: ["forest-cacao", "astragalus-broth"], notice: "Bitterness that lingers: is it pleasant, heavy, or calming to you?",
  },

  /* ---------- VI · Milks and Lattes ---------- */
  {
    slug: "golden-milk", name: "Golden milk", line: "Turmeric, ginger and black pepper, warmed in milk.", rung: "milks",
    herbs: ["turmeric", "ginger", "black-pepper", "cinnamon"], also: ["milk, dairy or plant", "a little fat such as ghee or coconut oil", "honey, optional"], hours: ["dusk", "night"], seasons: ["autumn", "winter"],
    taste: ["pungent", "bitter", "sweet"], temp: 1, moisture: 0,
    why: [
      "Haldi doodh, turmeric milk, is an old Indian household drink. Turmeric's colour belongs to compounds that dissolve in fat rather than water, which is why it travels in milk and why the drink always has a little fat in it.",
      "Black pepper is not there for flavour. Piperine changes how the body absorbs other compounds, turmeric's included. The same property is why pepper matters if you take medicines.",
    ],
    method: [
      "Warm [ORELE: milk per cup] gently in a pan with [ORELE: amount of fat per cup].",
      "Whisk in [ORELE: amount of turmeric per cup], [ORELE: amount of ginger per cup], [ORELE: amount of cinnamon per cup] and [ORELE: amount of black pepper per cup].",
      "Keep it just below a simmer for [ORELE: warming time for golden milk], whisking.",
      "Pour into a cup. Sweeten with a little honey once it is off the heat, if you like.",
    ],
    serve: "Warm, in the evening.", keeps: "Best fresh. Turmeric stains: rinse the pan straight away.",
    safety: {
      pregnancy: ask("Kitchen amounts are a food. Turmeric supplements are different; ask " + MEDS + "."),
      children: ask("A small, mild cup for older children, without extra pepper. " + HONEY),
      medicines: ask("Turmeric and black pepper matter with blood thinners, diabetes medicines and many others. Ask " + MEDS + "."),
      also: ["Avoid with gallbladder trouble unless " + MEDS + " says yes."],
    },
    lessons: [L(C.nutrition, 4, "Anti-Inflammatory Eating: The Evidence and the Practice"), L(C.herbSafety, 1, "Drug-Herb Interactions")],
    pairs: ["ashwagandha-moon-milk", "ceylon-cinnamon-bark"], notice: "Stir turmeric into a glass of water and another of milk. Watch where the colour goes.",
  },
  {
    slug: "ashwagandha-moon-milk", name: "Ashwagandha moon milk", line: "The calming builder, warmed in milk with cinnamon and a grate of nutmeg.", rung: "milks",
    herbs: ["ashwagandha", "cinnamon", "cardamom"], also: ["milk, dairy or plant", "a grate of nutmeg", "honey, optional"], hours: ["night"], seasons: ["autumn", "winter"],
    taste: ["bitter", "sweet", "aromatic"], temp: 1, moisture: 1,
    why: [
      "In Ayurveda, ashwagandha root is traditionally taken in warm milk. Herbalists today place it among the calming adaptogens, plants used for people who are tired and wired at once.",
      "It is also the most hyped herb in this café. Our adaptogens course takes the research seriously and is plain about where it is thin. Drink this as a ritual of winding down, and learn the herb before you trust the label.",
    ],
    method: [
      "Warm [ORELE: milk per cup] gently in a pan.",
      "Whisk in [ORELE: amount of ashwagandha powder per cup], [ORELE: amount of cinnamon per cup] and a crushed cardamom pod.",
      "Keep it warm, not boiling, for [ORELE: warming time for moon milk].",
      "Grate a little nutmeg on top. Sweeten off the heat if you like.",
    ],
    serve: "Warm, as the last thing in the evening.", keeps: "Make it fresh each time.",
    safety: {
      pregnancy: avoid("Avoid ashwagandha in pregnancy."),
      children: avoid("Not for children without " + MEDS + " saying yes."),
      medicines: ask("Ask " + MEDS + " if you take thyroid, immune-suppressing, sedative, diabetes or blood pressure medicines."),
      also: ["Avoid with autoimmune conditions, liver trouble or nightshade sensitivity unless " + MEDS + " says yes.", "Nutmeg is a garnish. Large amounts are not safe."],
    },
    lessons: [L(C.adaptogens, 3, "The Calming Builders: Ashwagandha and the Nourishing Tonics"), L(C.adaptogens, 5, "Building the Protocol: Courses, Cycles, and Honest Review")],
    pairs: ["evening-blend", "golden-milk"], notice: "Keep a note for a week: how did you sleep on the nights you had it, and the nights you didn't?",
  },
  {
    slug: "forest-cacao", name: "Forest cacao", line: "Pure cacao with a long reishi decoction, whisked in warm milk.", rung: "milks",
    herbs: ["cacao", "reishi", "cinnamon"], also: ["milk, dairy or plant", "reishi decoction from the bark rung"], hours: ["day", "dusk"], seasons: ["autumn", "winter"],
    taste: ["bitter", "sweet"], temp: 0, moisture: 0,
    why: [
      "The Café's ladder comes back round. You began with cacao and water. Now you join it to the longest simmer on the menu, and carry both in milk.",
      "This is what herbalists mean by building on a base: two bitter, grounding plants, a fat to carry them, and cinnamon to make them friends.",
    ],
    method: [
      "Make the reishi decoction from the bark rung first, and keep [ORELE: amount of reishi decoction per cup].",
      "Paste [ORELE: amount of cacao powder per cup] with a splash of the decoction.",
      "Warm the rest of the decoction with [ORELE: milk per cup], then whisk in the paste.",
      "Dust with cinnamon and drink slowly.",
    ],
    serve: "Warm and frothy, mid-afternoon.", keeps: "Make it fresh. The reishi decoction keeps in the fridge.",
    safety: {
      pregnancy: ask("Cacao carries caffeine and reishi needs a yes from " + MEDS + " in pregnancy."),
      children: ask("Ask " + MEDS + " first."),
      medicines: ask("Ask " + MEDS + " if you take blood thinners, blood pressure, diabetes, immune-suppressing or heart rhythm medicines, or stimulants."),
      also: ["Keep cacao away from dogs and cats."],
    },
    lessons: [L(C.apothecary, 5, "Choosing the Right Preparation for the Person"), L(C.nutrition, 1, "Micronutrients")],
    pairs: ["cacao-and-water", "reishi-long-simmer"], notice: "Taste the first cup of the ladder again tomorrow. Has your palate changed?",
  },

  /* ---------- VII · Honeys, Vinegars and Syrups ---------- */
  {
    slug: "elderberry-syrup", name: "Elderberry syrup", line: "Ripe berries, simmered and sweetened. A winter shelf staple.", rung: "honey-vinegar",
    herbs: ["elder", "ginger", "cinnamon", "clove"], also: ["water", "honey or sugar"], hours: ["dawn", "day"], seasons: ["autumn", "winter"],
    taste: ["sweet", "sour"], temp: 0, moisture: 0,
    why: [
      "Elderberry syrup is one of the most loved preparations in European and American folk herbalism, kept on the shelf through winter. Herbalists value the dark berries as a food and a tonic for the cold months. It is not a treatment for any illness.",
      "It teaches two things. First, a syrup is a decoction preserved with sugar or honey. Second, elder must be cooked: raw or unripe berries, and the leaves and stems, can make you ill.",
    ],
    method: [
      "Put [ORELE: amount of dried or ripe fresh elderberries per batch] in a pan with [ORELE: water per batch], a few slices of ginger, a cinnamon stick and [ORELE: number of cloves per batch].",
      "Cover and simmer [ORELE: simmering time for elderberries], until the liquid has reduced by [ORELE: how far to reduce the elderberry liquid].",
      "Strain through a sieve, pressing the berries. Throw away the berries, and any stems.",
      "Let it cool until warm, then stir in [ORELE: amount of honey or sugar per batch].",
      "Bottle in clean glass and label it with the date.",
    ],
    serve: "By the spoon, or stirred into warm water. [ORELE: how much syrup and how often].", keeps: "In the fridge for [ORELE: how long elderberry syrup keeps].",
    safety: {
      pregnancy: ask("Ask " + MEDS + " before using elderberry in pregnancy."),
      children: ask(HONEY + " Ask " + MEDS + " before giving elderberry to a child."),
      medicines: ask("Ask " + MEDS + " if you take immune-suppressing or diabetes medicines, or diuretics."),
      also: ["Always cook the berries. Never use raw or unripe berries, leaves, stems or bark."],
    },
    lessons: [L(C.apothecary, 2, "Honey, Vinegar, and Oil: The Forgotten Solvents"), L(C.herbSafety, 0, "Why Herbs Are Not Always Safe"), L(C.apothecary, 4, "Labelling, Storage, Shelf Life")],
    pairs: ["winter-three", "rosehip-syrup"], notice: "Write the label before you bottle it: name, date, ingredients. That habit is half of a good apothecary.",
  },
  {
    slug: "cellar-oxymel", name: "Cellar oxymel", line: "Garlic, ginger, rosemary and thyme in vinegar, finished with honey.", rung: "honey-vinegar",
    herbs: ["garlic", "ginger", "rosemary", "thyme"], also: ["apple cider vinegar", "raw honey", "a jar with a plastic or lined lid"], hours: ["dawn", "day"], seasons: ["autumn", "winter"],
    taste: ["sour", "pungent", "sweet"], temp: 2, moisture: -1,
    why: [
      "An oxymel is vinegar and honey together, a preparation old enough to appear in ancient Greek medical writing. Vinegar pulls flavour and minerals out of plants, honey rounds it, and both help it keep.",
      "This one is a cellar shelf of warming kitchen plants. Herbalists take it by the spoon in cold months, or stir it into hot water. It is a food first, and a lesson in solvents.",
    ],
    method: [
      "Crush the garlic and let it sit a few minutes. Chop the ginger. Bruise the rosemary and thyme.",
      "Fill a clean jar [ORELE: how full to fill the jar with herbs] and cover with vinegar, [ORELE: amount of vinegar per jar].",
      "Use a plastic or lined lid, since vinegar eats metal. Shake daily and leave [ORELE: how long the oxymel steeps].",
      "Strain, then stir in honey: [ORELE: ratio of honey to infused vinegar].",
      "Bottle and label it with the date.",
    ],
    serve: "[ORELE: how much oxymel and how often], by the spoon or in hot water.", keeps: "In a cool, dark cupboard for [ORELE: shelf life of the oxymel].",
    safety: {
      pregnancy: ask("Kitchen ingredients, but strong. Ask " + MEDS + " about regular spoonfuls."),
      children: ask(HONEY + " Ask " + MEDS + " first for older children."),
      medicines: ask("Garlic and ginger in larger amounts may add to blood thinners. Ask " + MEDS + "."),
      also: ["Vinegar is acidic. Dilute it if it bothers your teeth or stomach."],
    },
    lessons: [L(C.apothecary, 2, "Honey, Vinegar, and Oil: The Forgotten Solvents"), L(C.materia, 4, "Garlic: The Oldest Medicine on the Table")],
    pairs: ["thyme-honey", "ginger-simmered"], notice: "Taste the vinegar after the first week and again at the end. What did time add?",
  },
  {
    slug: "thyme-honey", name: "Thyme honey", line: "Fresh thyme steeped in honey for weeks. The slowest recipe on the menu.", rung: "honey-vinegar",
    herbs: ["thyme"], also: ["raw honey", "a clean, dry jar"], hours: ["dusk", "night"], seasons: ["winter", "autumn"],
    taste: ["sweet", "aromatic", "pungent"], temp: 1, moisture: 0,
    why: [
      "Herbal honeys are among the oldest preparations in the kitchen. Honey draws the aromatic oils out of the herb slowly, and keeps well. Thyme honey has long been taken by the spoon for the throat and chest in European folk tradition.",
      "It teaches patience and cleanliness. The herb must be dry on the outside, the jar dry, and the honey left alone to do its work.",
    ],
    method: [
      "Pick thyme on a dry day and let it wilt for [ORELE: wilting time for fresh thyme] so it carries less water.",
      "Fill a clean, completely dry jar [ORELE: how full to fill the jar with thyme].",
      "Pour over raw honey until the herb is covered. Push out the air bubbles with a clean chopstick.",
      "Leave it [ORELE: how long thyme honey steeps], turning the jar now and then.",
      "Warm the jar gently in a pan of water to loosen it, strain, and label.",
    ],
    serve: "[ORELE: how much thyme honey and how often], by the spoon or in warm water.", keeps: "In a cool cupboard for [ORELE: shelf life of thyme honey].",
    safety: {
      pregnancy: food("Thyme in honey is a kitchen food. Ask " + MEDS + " if you want to take it often."),
      children: avoid(HONEY + " For older children, ask " + MEDS + "."),
      medicines: ask("Honey is sugar. Ask " + MEDS + " if you manage your blood sugar with medicine."),
      also: ["If you see mould or bubbles that smell sour, throw it away. Water got in."],
    },
    lessons: [L(C.apothecary, 2, "Honey, Vinegar, and Oil: The Forgotten Solvents"), L(C.apothecary, 4, "The Organised Apothecary: Labelling, Storage, Shelf Life")],
    pairs: ["wild-cherry-bark", "cellar-oxymel"], notice: "Open the jar after the first week and smell it. Is the honey taking the thyme, or the thyme taking the honey?",
  },
  {
    slug: "rosehip-syrup", name: "Rosehip syrup", line: "Hedgerow hips after the frost, simmered, strained twice and sweetened.", rung: "honey-vinegar",
    herbs: ["rosehip"], also: ["water", "sugar or honey", "a jelly bag or fine cloth"], hours: ["dawn", "day"], seasons: ["autumn", "winter"],
    taste: ["sour", "sweet"], temp: -1, moisture: 0,
    why: [
      "Rosehips are rich in vitamin C. During the Second World War, people in Britain gathered hedgerow hips so they could be made into syrup, when fresh fruit was scarce.",
      "Inside each hip are fine, irritating hairs. The double straining through cloth is not optional, and it is a lesson every herbalist learns once.",
    ],
    method: [
      "Chop or mince [ORELE: amount of rosehips per batch] and drop them into [ORELE: water per batch] at a boil.",
      "Bring back to the boil, then take off the heat and let it stand [ORELE: standing time for rosehips].",
      "Strain through a jelly bag or fine cloth. Then strain the liquid a second time through clean cloth.",
      "Simmer the liquid down to [ORELE: how far to reduce rosehip liquid], then stir in [ORELE: amount of sugar or honey per batch].",
      "Bottle hot into clean bottles and label.",
    ],
    serve: "By the spoon, or poured over porridge or yogurt.", keeps: "Unopened in a cool place for [ORELE: shelf life of rosehip syrup]; once open, in the fridge.",
    safety: {
      pregnancy: food("A fruit syrup. Ask " + MEDS + " if you want to take it daily."),
      children: ask(HONEY + " Otherwise a food for older children."),
      medicines: ask("Ask " + MEDS + " if you take blood thinners or iron-related medicines."),
      also: ["Strain twice through cloth. The inner hairs irritate the mouth and gut."],
    },
    lessons: [L(C.nutrition, 1, "Micronutrients: The Spark Plugs of the Body"), L(C.herbIntro, 1, "Gathering and Drying")],
    pairs: ["elderberry-syrup", "cold-hibiscus"], notice: "Hold the cloth up to the light after the first strain. Can you see why there is a second?",
  },

  /* ---------- VIII · Broth and Congee ---------- */
  {
    slug: "astragalus-broth", name: "Astragalus broth", line: "Huang qi slices simmered into a long, golden broth.", rung: "broth",
    herbs: ["astragalus", "ginger", "goji"], also: ["water or stock", "shiitake or other mushrooms", "a few red dates (jujube)", "salt"], hours: ["day", "dusk"], seasons: ["autumn", "winter"],
    taste: ["sweet", "salty"], temp: 1, moisture: 0,
    why: [
      "In Chinese food therapy, huang qi, the yellow leader, is often simmered into soup rather than brewed as tea. It is a sweet, mild root, and the tradition uses it to build and protect through the colder months.",
      "This is the kitchen as dispensary: no special equipment, just a long simmer and a pot of something the whole household can eat. Fish out the astragalus slices before serving; they stay woody.",
    ],
    method: [
      "Put [ORELE: amount of sliced astragalus per pot], a few slices of ginger, the mushrooms and red dates in a pot with [ORELE: water or stock per pot].",
      "Bring to a simmer, cover and cook gently [ORELE: simmering time for astragalus broth].",
      "Add the goji berries for the last [ORELE: time to add goji before the end].",
      "Lift out the astragalus slices. Salt to taste.",
    ],
    serve: "Hot, in a bowl, as a meal or the start of one.", keeps: "In the fridge for [ORELE: how long the broth keeps].",
    safety: {
      pregnancy: ask("Ask " + MEDS + " before using astragalus in pregnancy."),
      children: food("As a family soup, it has been shared by children for generations. Ask " + MEDS + " if you have concerns."),
      medicines: ask("Ask " + MEDS + " if you take immune-suppressing medicines or blood thinners (goji), or have an autoimmune condition."),
    },
    lessons: [L(C.tcmFood, 5, "Healing Foods: Congee, Broths, and the Gentle Classics"), L(C.tcmFood, 3, "Eating with the Seasons: The Su Wen's Oldest Advice")],
    pairs: ["goji-ginger-congee", "reishi-long-simmer"], notice: "How did you feel an hour after the bowl? Warm, heavy, steady, sleepy?",
  },
  {
    slug: "ginger-scallion-broth", name: "Ginger and scallion broth", line: "The quickest classic of the Chinese kitchen for a chilly day.", rung: "broth",
    herbs: ["ginger"], also: ["scallion whites with their roots", "water", "a little salt or soy"], hours: ["dusk", "night"], seasons: ["winter", "autumn"],
    taste: ["pungent", "salty"], temp: 2, moisture: -1,
    why: [
      "In Chinese food therapy, fresh ginger and the white ends of scallions are pungent and warming. Tradition offers this simple broth when someone has been caught in the cold and wind and feels chilled through.",
      "It is a reminder that food therapy is about pattern, not illness. Someone chilled and shivering is a different picture from someone flushed and hot, and the tradition would feed them differently.",
    ],
    method: [
      "Slice [ORELE: amount of fresh ginger per bowl] and the white parts of [ORELE: number of scallions per bowl], roots on, washed.",
      "Simmer them in [ORELE: water per bowl], covered, for [ORELE: simmering time for ginger and scallion broth].",
      "Season with a little salt or soy.",
      "Drink it hot and stay warm afterwards.",
    ],
    serve: "Hot, then straight under a blanket.", keeps: "Make it fresh.",
    safety: {
      pregnancy: ask("Kitchen ingredients. Ask " + MEDS + " about ginger amounts in pregnancy."),
      children: food("A mild family broth, made weaker for children."),
      medicines: ask("Larger amounts of ginger may add to blood thinners. Ask " + MEDS + "."),
      also: ["A high fever, trouble breathing or worsening illness needs care, not soup: call your local emergency number or " + MEDS + "."],
    },
    lessons: [L(C.tcmFood, 1, "The Kitchen as Dispensary: Cooking Methods as Medicine"), L(C.tcmIntro, 4, "Pathogenic Factors: Wind, Cold, Heat, Dampness, Dryness, Fire")],
    pairs: ["winter-three", "ginger-simmered"], notice: "Who in your household is a hot person and who is a cold one? Would this broth suit both?",
  },
  {
    slug: "goji-ginger-congee", name: "Goji and ginger congee", line: "Rice cooked long and soft, with goji and a thread of ginger.", rung: "broth",
    herbs: ["goji", "ginger"], also: ["white rice", "water or stock", "salt", "scallion to finish"], hours: ["dawn"], seasons: ["autumn", "winter", "spring"],
    taste: ["sweet", "bland"], temp: 0, moisture: 1,
    why: [
      "Congee is rice cooked in a great deal of water until it breaks down into a soft porridge. Across East Asia it is the food of mornings, of convalescence and of grandmothers. Chinese food therapy calls it the classic way to protect the middle, the digestion.",
      "It is the top of the Café's ladder because it is the gentlest thing in it. Everything you've learned, from simmering to pattern to seasons, ends in a bowl of rice.",
    ],
    method: [
      "Rinse [ORELE: amount of rice per pot] and put it in a heavy pot with [ORELE: water or stock per pot].",
      "Bring to a boil, then turn down to the lowest simmer, lid slightly open. Cook [ORELE: cooking time for congee], stirring now and then.",
      "Add a few slices of ginger halfway, and the goji for the last [ORELE: time to add goji to congee].",
      "Salt to taste. Finish with sliced scallion.",
    ],
    serve: "Warm, first thing in the morning.", keeps: "In the fridge for [ORELE: how long congee keeps]; loosen with water as you rewarm it.",
    safety: {
      pregnancy: food("A food. Ask " + MEDS + " if you plan to add herbs beyond the kitchen ones."),
      children: food("A classic first food for children in many homes. Leave out the ginger slices for little ones."),
      medicines: ask("Goji may strengthen warfarin. Ask " + MEDS + " if you take blood thinners."),
    },
    lessons: [L(C.tcmFood, 2, "Protecting the Middle: The First Rule of TCM Eating"), L(C.tcmFood, 5, "Healing Foods: Congee, Broths, and the Gentle Classics")],
    pairs: ["astragalus-broth", "cacao-and-water"], notice: "Eat it slowly, with nothing else. What does gentle feel like?",
  },
];
