/**
 * Every switch (feature flag) the Academy knows about. Dependency-free so the
 * seed and the admin can import it. Values live in the FeatureFlag table;
 * a key missing from the table uses its default. Admin › Switches.
 */
export type FlagKey =
  | "world.explore" | "world.3d" | "presence.live" | "collection"
  | "credentials.portable" | "mentor.queue" | "mentor.margin"
  | "community.circles" | "community.commons" | "lectures.live"
  | "lectures.archive" | "i18n.es" | "arrival.freeFirstLetter" | "cafe";

export const FLAG_DEFAULTS: Record<FlagKey, { default: boolean; title: string; description: string; hinge: number; ready: boolean }> = {
  "world.explore": { default: true, hinge: 1, ready: true, title: "The garden", description: "The Campus garden and the public garden page. Places are chosen from the scene or the list." },
  "world.3d": { default: false, hinge: 1, ready: false, title: "Walk the garden in 3D", description: "A later, explorable version of the garden. Not built yet; switching it on changes nothing today." },
  "presence.live": { default: false, hinge: 2, ready: true, title: "Live presence", description: "Show real students in the Reading Room instead of drawn figures. Needs Supabase Realtime on the live project." },
  "collection": { default: true, hinge: 3, ready: true, title: "Plates and seals", description: "A pressed plate for each finished lesson and a wax seal for each module, kept on the student's shelf." },
  "credentials.portable": { default: true, hinge: 4, ready: true, title: "Portable diplomas", description: "Graduates can download a signed copy of their diploma that other systems can verify." },
  "mentor.queue": { default: true, hinge: 5, ready: true, title: "Mentor queue", description: "Mentors read and return their students' letters in the Mentor's desk." },
  "mentor.margin": { default: true, hinge: 5, ready: true, title: "Notes in the margin", description: "Mentors can mark a passage and write beside it. Students see the notes in their margin." },
  "community.circles": { default: true, hinge: 6, ready: true, title: "Study circles", description: "Small groups that meet on a schedule. Students can ask to join from their Study." },
  "community.commons": { default: false, hinge: 6, ready: false, title: "The Commons", description: "The meadow kept for a shared space. The plot is reserved in the garden; the place itself comes later." },
  "lectures.live": { default: true, hinge: 7, ready: true, title: "Evening lectures", description: "Scheduled live lectures on the calendar and noticeboard. They join the archive afterwards." },
  "lectures.archive": { default: true, hinge: 7, ready: true, title: "Lecture archive", description: "Every lecture in one place, with the student's place saved." },
  "arrival.freeFirstLetter": { default: true, hinge: 1, ready: true, title: "Letter 1 free for accepted students", description: "An accepted student can read and finish Letter 1 of their school's first course before enrolling, straight from their arrival. Turn off to keep every lesson behind enrolment." },
  "cafe": { default: true, hinge: 1, ready: true, title: "The Café", description: "Herbs learned as drinks: the Café page, its pantry, the blending table and each cup's recipe card. Measures come from Admin › The Café." },
  "i18n.es": { default: false, hinge: 8, ready: false, title: "Spanish", description: "Offer Spanish where translations exist. Translations are added per lesson, course and school." },
};

export const FLAG_KEYS = Object.keys(FLAG_DEFAULTS) as FlagKey[];
