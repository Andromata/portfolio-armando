/** Primary navigation. Ids match the section ids on the home page. */
export const navSections = [
  { id: "work", labelKey: "work" },
  { id: "lab", labelKey: "lab" },
  { id: "about", labelKey: "about" },
  { id: "contact", labelKey: "contact" },
] as const;

export type NavSectionId = (typeof navSections)[number]["id"];
