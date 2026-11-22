/**
 * Herbarium plants for plates. `art` is the drawing form and ink tint used by
 * lib/world/botanical.ts. Admin › Plates & seals offers these as choices; any
 * plate can also use a form directly ("daisy:#c98a3a").
 */
export type PlantForm =
  | "daisy" | "bell" | "spike" | "umbel" | "leafy" | "needle" | "fivepetal"
  | "dandelion" | "fan" | "vine" | "seal";

export type Plant = { key: string; common: string; latin: string; art: string };

export const PLANTS: Plant[] = [
  { key: "calendula", common: "Calendula", latin: "Calendula officinalis", art: "daisy:#d9893a" },
  { key: "chamomile", common: "Chamomile", latin: "Matricaria chamomilla", art: "daisy:#ffffff" },
  { key: "pulsatilla", common: "Pasque flower", latin: "Pulsatilla nigricans", art: "bell:#7a5aa8" },
  { key: "arnica", common: "Arnica", latin: "Arnica montana", art: "daisy:#e8b43a" },
  { key: "hypericum", common: "St John's wort", latin: "Hypericum perforatum", art: "fivepetal:#e8c03a" },
  { key: "lavender", common: "Lavender", latin: "Lavandula angustifolia", art: "spike:#8a74b8" },
  { key: "yarrow", common: "Yarrow", latin: "Achillea millefolium", art: "umbel:#f2ece0" },
  { key: "nettle", common: "Nettle", latin: "Urtica dioica", art: "leafy:#5e7a5a" },
  { key: "rosemary", common: "Rosemary", latin: "Rosmarinus officinalis", art: "needle:#8aa0c8" },
  { key: "sage", common: "Sage", latin: "Salvia officinalis", art: "leafy:#9aaa8a" },
  { key: "peppermint", common: "Peppermint", latin: "Mentha × piperita", art: "leafy:#4f7a4a" },
  { key: "dandelion", common: "Dandelion", latin: "Taraxacum officinale", art: "dandelion:#e8c03a" },
  { key: "belladonna", common: "Deadly nightshade", latin: "Atropa belladonna", art: "bell:#6a3a4a" },
  { key: "aconite", common: "Monkshood", latin: "Aconitum napellus", art: "spike:#4a5aa8" },
  { key: "bryonia", common: "White bryony", latin: "Bryonia alba", art: "vine:#c8d0a0" },
  { key: "ruta", common: "Rue", latin: "Ruta graveolens", art: "fivepetal:#d8c060" },
  { key: "thuja", common: "Arbor vitae", latin: "Thuja occidentalis", art: "needle:#5e7a5a" },
  { key: "echinacea", common: "Coneflower", latin: "Echinacea purpurea", art: "daisy:#b8608a" },
  { key: "ginkgo", common: "Ginkgo", latin: "Ginkgo biloba", art: "fan:#c8b040" },
  { key: "plantain", common: "Plantain", latin: "Plantago major", art: "leafy:#6a8a5a" },
  { key: "melissa", common: "Lemon balm", latin: "Melissa officinalis", art: "leafy:#8aa86a" },
  { key: "elder", common: "Elder", latin: "Sambucus nigra", art: "umbel:#f4efe2" },
  { key: "thyme", common: "Thyme", latin: "Thymus vulgaris", art: "spike:#b88ab0" },
  { key: "valerian", common: "Valerian", latin: "Valeriana officinalis", art: "umbel:#f0d8e0" },
];

export const PLANT_BY_KEY = new Map(PLANTS.map((p) => [p.key, p]));
