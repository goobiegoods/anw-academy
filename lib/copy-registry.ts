/**
 * Every passage of site copy Orel can edit in Admin › Words on the site.
 * The default is what the site shows until it is edited. "[PLACEHOLDER: …]"
 * text is shown as-is (visibly) until replaced. Dependency-free.
 *
 * kind: "line" (one line), "text" (a paragraph or more), "placeholder"
 * (a fact the Academy still has to supply).
 */
export type CopyKind = "line" | "text" | "placeholder";
export type CopyEntry = { group: string; label: string; kind: CopyKind; default: string; help?: string };

export const COPY = {
  /* ---------- Homepage ---------- */
  "home.eyebrow": { group: "Homepage", label: "Line above the headline", kind: "line", default: "A school of traditional medicine" },
  "home.headline": { group: "Homepage", label: "Headline (the part in gold is after the |)", kind: "line", default: "Learn to see|the whole person." },
  "home.lede": { group: "Homepage", label: "Opening paragraph", kind: "text", default: "Homeopathy, herbal medicine and the healing traditions, taught the way they always have been: patiently, in full, by people who have practiced for years." },
  "home.facts": { group: "Homepage", label: "The four short facts (one per line)", kind: "text", default: "Six schools\nLectures given in full\nA mentor who writes back\nDiplomas in a public register" },
  "home.cta.primary": { group: "Homepage", label: "Gold button", kind: "line", default: "Read the first lesson" },
  "home.cta.secondary": { group: "Homepage", label: "Second button", kind: "line", default: "The prospectus" },
  "home.hour.dawn": { group: "Homepage", label: "Line under the garden at dawn", kind: "line", default: "Early morning at the Academy. The mist hasn't lifted yet." },
  "home.hour.day": { group: "Homepage", label: "Line under the garden by day", kind: "line", default: "Daytime at the Academy. The glasshouse doors are open." },
  "home.hour.dusk": { group: "Homepage", label: "Line under the garden at dusk", kind: "line", default: "Evening at the Academy. The lanterns are being lit." },
  "home.hour.night": { group: "Homepage", label: "Line under the garden at night", kind: "line", default: "Night at the Academy. The Reading Room is still open." },
  "home.heart.title": { group: "Homepage", label: "Homeopathy section title (gold after |)", kind: "line", default: "Homeopathy,|taught properly." },
  "home.heart.lede": { group: "Homepage", label: "Homeopathy section, first paragraph", kind: "text", default: "Most people come to us for homeopathy, so we teach it the way it deserves: from the sources. You read Hahnemann's Organon yourself, then Kent, Hering and the modern teachers, and you learn to take a case the careful way." },
  "home.heart.honest": { group: "Homepage", label: "Homeopathy section, the honest stance", kind: "text", default: "We are honest about it, too. You will learn what Hahnemann wrote, what his followers built, what the critics say and what the evidence shows. A good practitioner can hold all four." },
  "home.heart.margin": { group: "Homepage", label: "Handwritten note on the course list", kind: "line", default: "Start with the Organon, and read it slowly. The second time through, it starts to make sense." },
  "home.schools.title": { group: "Homepage", label: "Schools section title (gold after |)", kind: "line", default: "Six schools,|one garden." },
  "home.schools.lede": { group: "Homepage", label: "Schools section line", kind: "text", default: "Most students come for one tradition. Many find the others belong to the same understanding." },
  "home.method.title": { group: "Homepage", label: "How we teach title (gold after |)", kind: "line", default: "The way it was taught|before everything got rushed." },
  "home.method.lede": { group: "Homepage", label: "How we teach line", kind: "text", default: "Nothing here is a ten-minute clip. Every course comes the same way, one lesson at a time." },
  "home.method.steps": { group: "Homepage", label: "The six steps (Title: text, one per line)", kind: "text", default: "You apply: Tell us who you are and why you've come. A person reads every application.\nYour lesson arrives: A lesson letter with its readings, and the lecture in full.\nYou write back: Case notes, preparations and questions, in your own words.\nYour mentor replies: Your work comes back with notes in the margin, not a score from a machine.\nThe examination: When the course is done, you sit a proper examination for your school.\nInto the register: Your diploma is entered under its own number, for anyone to look up." },
  "home.mentor.title": { group: "Homepage", label: "Mentor section title (gold after |)", kind: "line", default: "Someone reads your work|and writes back." },
  "home.mentor.lede": { group: "Homepage", label: "Mentor section paragraph", kind: "text", default: "Your mentor has practiced for years. They read what you send, mark the places that matter, and tell you plainly what to do next. That is how this knowledge has always been passed on." },
  "home.mentor.sample": { group: "Homepage", label: "Example letter (student's words)", kind: "text", default: "She told me about the headaches first, and I wanted to ask straight away whether they were worse in the morning. I didn't. I waited, and after a long pause she said that they come on the day after she has had to be cheerful for other people. I would never have thought to ask that.\n\nI've written it down in her own words, as you said. I still don't know what it means." },
  "home.mentor.note": { group: "Homepage", label: "Example letter (mentor's margin note)", kind: "line", default: "This is the case. You didn't need to know what it meant. You only needed not to get in its way." },
  "home.register.title": { group: "Homepage", label: "Register section title (gold after |)", kind: "line", default: "Every diploma is|on the record." },
  "home.register.lede": { group: "Homepage", label: "Register section paragraph", kind: "text", default: "When you pass your examination, your diploma is entered in the Academy's register under its own number. A client, an employer or another school can look it up at any time." },
  "home.close.title": { group: "Homepage", label: "Closing title (gold after |)", kind: "line", default: "When you're ready,|begin." },
  "home.close.lede": { group: "Homepage", label: "Closing line", kind: "text", default: "Applications are open for every school. A person reads each one and writes back." },

  /* ---------- Founder ---------- */
  "founder.status": { group: "The founder's letter", label: "Stamp (leave DRAFT until it's final, or clear it)", kind: "line", default: "" },
  "founder.date": { group: "The founder's letter", label: "Date", kind: "placeholder", default: "December 2026" },
  "founder.title": { group: "The founder's letter", label: "Title", kind: "line", default: "Why this school exists" },
  "founder.body": { group: "The founder's letter", label: "The letter", kind: "text", default: "I learned this work from a teacher who never hurried. She would read a case twice before she said a word, and she expected the same of me.\n\nHer name was Michelle. She practiced homeopathy for many years, and she taught it the way it had always been taught: from the sources, patiently, one person at a time. She taught me to listen before deciding anything, to read the books for myself, and to respect the person in front of me more than any theory.\n\nMichelle has passed away. What she gave me did not go with her, and this Academy is how I pass it on.\n\nSo we teach the way she taught. Each lesson comes as a letter, written in full, and you read it at your own pace. A mentor reads what you send and writes back. You learn what Hahnemann wrote, what the herbalists and the old traditions know, what the critics say and what the evidence shows, so that you can think for yourself. Nothing here is rushed, and nothing is watered down.\n\nThis is an education, not a shortcut. It asks for your time and your attention, and it gives you something that lasts.\n\nIf that is the kind of education you have been looking for, you are welcome here." },
  "founder.signature": { group: "The founder's letter", label: "Signature", kind: "placeholder", default: "Orel Aaron Fitch" },

  /* ---------- Admissions & tuition ---------- */
  "tuition.summary": { group: "Admissions & tuition", label: "Tuition, as shown on the homepage and admissions", kind: "placeholder", default: "$395 a course, or $2,750 for all eight courses in a school, paid when you enrol. To pay in parts, write to the Registrar." },
  "tuition.course": { group: "Admissions & tuition", label: "Tuition for one course (the price only, e.g. $395), shown in the tuition table", kind: "line", default: "$395" },
  "tuition.school": { group: "Admissions & tuition", label: "Tuition for a whole school of eight courses (the price only, e.g. $2,750)", kind: "line", default: "$2,750" },
  "tuition.pay": { group: "Admissions & tuition", label: "How tuition is paid, shown under the tuition table", kind: "text", default: "Paid when you enrol. To pay in parts, write to the Registrar and we'll set it up with you." },
  "tuition.refunds": { group: "Admissions & tuition", label: "Refunds, shown after the tuition line", kind: "text", default: "Refund requests are reviewed by the Academy one at a time; refunds are not usually given." },
  "tuition.notOpen": { group: "Admissions & tuition", label: "When online payment isn't switched on", kind: "text", default: "Online payment for this course isn't open yet. Write to the Registrar and we will enrol you by hand." },
  "admissions.intro": { group: "Admissions & tuition", label: "Admissions introduction", kind: "text", default: "Tell us who you are and why you've come. A person reads every application and writes back, usually within [PLACEHOLDER: days] days." },
  "admissions.thanks": { group: "Admissions & tuition", label: "After someone applies", kind: "text", default: "Thank you. Your application has arrived and a person will read it. We'll write to you at the address you gave." },
  "welcome.founderNote": { group: "Arrival (new students)", label: "The founder's welcome, shown on a new student's first screen", kind: "text", default: "You're here. That already says something about you.\n\nTake the next two minutes slowly. Choose your school, tell us how you like to study, and read the opening of your first letter. Everything after that, we'll do together." },
  "welcome.founderVideo": { group: "Arrival (new students)", label: "Founder's welcome video (an https link to a video file; leave empty to show the written welcome)", kind: "line", default: "" },
  "welcome.founderPhoto": { group: "Arrival (new students)", label: "Your photo for the welcome screen (an https link to a JPG or PNG; leave empty to show the letter alone)", kind: "line", default: "" },
  "welcome.founderName": { group: "Arrival (new students)", label: "The name signed under the welcome, in handwriting", kind: "line", default: "Orel Aaron Fitch" },
  "welcome.registrarLine": { group: "Arrival (new students)", label: "What happens after a student asks for their first course", kind: "text", default: "The Registrar opens your first course by hand. You'll find it on your desk in the Study the moment it's open." },
  "admissions.accepted": { group: "Admissions & tuition", label: "Acceptance letter (sent by you; {name} and {link} are filled in)", kind: "text", default: "Dear {name},\n\nWe're glad to offer you a place at the Academy of Natural Wellness. When you're ready, create your account here and your Study will be waiting for you:\n\n{link}\n\nTake your time with it.\n\nThe Registrar" },
  "registrar.email": { group: "Admissions & tuition", label: "Registrar's email address", kind: "placeholder", default: "[PLACEHOLDER: registrar email]" },

  /* ---------- Study, letters, lectures ---------- */
  "mentor.replyDays": { group: "Study & letters", label: "How long mentors usually take to reply", kind: "placeholder", default: "[N] days" },
  "lecture.defaultTime": { group: "Study & letters", label: "Evening lecture time, when none is scheduled", kind: "placeholder", default: "[time]" },
  "readingRoom.caption": { group: "Study & letters", label: "Reading Room, line under the scene", kind: "line", default: "Come in and sit down. Nobody here will hurry you." },
  "readingRoom.drawn": { group: "Study & letters", label: "Reading Room, while presence is off", kind: "text", default: "For now the people at the tables are drawn. Once live presence is switched on, each figure will be a student studying when you are." },
  "lesson.scope": { group: "Study & letters", label: "Scope note at the foot of every lesson", kind: "text", default: "A note on scope: this course teaches a way of seeing and listening. It doesn't train you to diagnose or treat illness. If someone you're working with is unwell, the first thing to say is \"see a doctor,\" and to say it early." },
  "discovery.note": { group: "Study & letters", label: "The note tucked in the Reading Room book", kind: "line", default: "Read this one twice." },
  "discovery.signed": { group: "Study & letters", label: "Who signed it", kind: "line", default: "M." },

  /* ---------- The garden ---------- */
  "garden.title": { group: "The garden", label: "Page title", kind: "line", default: "The Garden" },
  "garden.readingRoom": { group: "The garden", label: "The Reading Room, as described in the garden", kind: "text", default: "The library cottage under the old oak. The books the courses refer to are kept here, and there is always a seat." },
  "garden.commons": { group: "The garden", label: "The Commons (kept for later)", kind: "text", default: "The meadow is kept for the Commons, where study circles and evening talks will meet. It isn't open yet." },
  "garden.caption": { group: "The garden", label: "Line under the garden", kind: "text", default: "A lamp is lit in your school's windows for each lesson you finish. The garden looks different at every hour. It keeps the same time you do." },
  "garden.hour.dawn": { group: "The garden", label: "At dawn", kind: "line", default: "Early morning. Mist on the pond, and the first lamp lit in the library cottage." },
  "garden.hour.day": { group: "The garden", label: "By day", kind: "line", default: "Daytime in the garden. The glasshouse is warm and the paths are dry." },
  "garden.hour.dusk": { group: "The garden", label: "At dusk", kind: "line", default: "Evening is coming in. The lanterns along the paths are being lit." },
  "garden.hour.night": { group: "The garden", label: "At night", kind: "line", default: "Night in the garden. The Reading Room stays open, and there is always a lamp on." },

  /* ---------- The Academy's standing ---------- */
  "standing.intro": { group: "The Academy's standing", label: "Standing page, opening paragraph", kind: "text", default: "A school asks for your trust before you've read a word of it. So here is everything about this one that you can check for yourself, and a plain account of what it is and what it isn't." },
  "standing.whatWeAre": { group: "The Academy's standing", label: "What the Academy is (and isn't)", kind: "text", default: "The Academy of Natural Wellness is an independent school of traditional medicine. It teaches online, and it was founded in 2026.\n\nIt is not accredited by an agency recognised by the U.S. Department of Education, and it doesn't claim to be. Its diplomas are the Academy's own: they record that you completed a course of study and passed its examination, and they are entered in a public register so that anyone can confirm them.\n\nA diploma here is education. It does not license anyone to diagnose or treat disease. Where you live may have its own rules about practicing, and those are yours to check." },
  "standing.memberships": { group: "The Academy's standing", label: "Memberships and outside listings (one per line: Name | what it means | https://link to check it). Only list ones the Academy really holds.", kind: "text", default: "" },
  "standing.reviews": { group: "The Academy's standing", label: "Students' own words (one per line: their words | their name as they agreed to show it | school). Only real students, with their permission.", kind: "text", default: "" },
  "standing.road": { group: "The Academy's standing", label: "What the Academy is working toward (optional; leave empty to hide)", kind: "text", default: "" },

  /* ---------- Footer & legal ---------- */
  "footer.motto": { group: "Footer", label: "Motto", kind: "line", default: "Natura Sanat · Sapientia Docet" },
  "footer.mottoEnglish": { group: "Footer", label: "Motto in English", kind: "line", default: "Nature heals · Wisdom teaches" },
  "footer.disclaimer": { group: "Footer", label: "Educational disclaimer", kind: "text", default: "The Academy of Natural Wellness teaches traditional and natural health practices. Its courses are education. They do not train or license anyone to diagnose or treat disease, and nothing here replaces care from a qualified medical professional." },
  "footer.established": { group: "Footer", label: "Established", kind: "line", default: "Est. MMXXVI" },
} satisfies Record<string, CopyEntry>;

export type CopyKey = keyof typeof COPY;
export const COPY_KEYS = Object.keys(COPY) as CopyKey[];
