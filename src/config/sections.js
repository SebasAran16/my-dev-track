// Home page sections, in page order. Each id doubles as the URL hash, the
// translation key under `sections.*` and the source of the section number.
const SECTION_IDS = [
  "about",
  "experience",
  "projects",
  "stack",
  "certifications",
  "courses",
  "contact",
];

export const NAV_SECTION_IDS = [
  "about",
  "experience",
  "projects",
  "certifications",
  "contact",
];

// Everything the header tracks to highlight the current section.
export const TRACKED_SECTION_IDS = ["home", ...SECTION_IDS];

export const sectionNumber = (id) =>
  String(SECTION_IDS.indexOf(id) + 1).padStart(2, "0");
