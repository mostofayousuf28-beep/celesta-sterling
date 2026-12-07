/**
 * Every image on the site lives here. Each entry has a brief (used as the
 * placeholder caption and as the Flow prompt starting point) and an optional
 * `src`. Drop the generated file in /public/images and set `src` to switch the
 * placeholder for the real photo everywhere it's used.
 */
export type Media = { brief: string; src?: string };

export const media = {
  heroCard: { brief: "Founders celebrating a closed round, laptop and coffee" } as Media,
  approach: { brief: "Consultant and founder working through a financial model at a desk" } as Media,
  aboutValues: { brief: "Portrait: Celesta consultant, navy blazer, soft blue studio" } as Media,
  contact: { brief: "Portrait: Radin Ahmed in the Gulshan office" } as Media,

  services: {
    "startups-ventures": { brief: "Founder pitching to investors, deck on screen" },
    "small-medium-businesses": { brief: "SME owner reviewing operations on a tablet in a workshop" },
    "enterprises-corporations": { brief: "Leadership team around a live data dashboard" },
    "government-development-organizations": { brief: "Field researcher with a tablet in a Bangladeshi town" },
  } as Record<string, Media>,

  cases: {
    "tipsoi-vision-to-100k-backing": { brief: "Biometric attendance device in a modern office" },
    "fitmate-second-wind": { brief: "Members training in a bright Dhaka gym" },
    "lazychat-concept-to-capital": { brief: "Online seller answering chats on a phone" },
  } as Record<string, Media>,

  caseExtras: {
    "tipsoi-vision-to-100k-backing": [{ brief: "Tipsoi: team working session" }, { brief: "Tipsoi: product in use" }],
    "fitmate-second-wind": [{ brief: "FitMate: team working session" }, { brief: "FitMate: product in use" }],
    "lazychat-concept-to-capital": [{ brief: "LazyChat: team working session" }, { brief: "LazyChat: product in use" }],
  } as Record<string, Media[]>,

  posts: {
    "pitch-deck-design-investors-read": { brief: "Pitch deck slides spread on a table" },
    "startup-fundraising-checklist": { brief: "Founder ticking a checklist beside a laptop" },
    "runway-burn-rate-explained": { brief: "Hourglass beside a cash-flow chart" },
  } as Record<string, Media>,

  industries: [
    { brief: "Developer team in a SaaS office" },
    { brief: "Mobile wallet payment at a tea stall" },
    { brief: "Doctor consulting on a tablet" },
    { brief: "Warehouse with parcels for social commerce" },
    { brief: "Glass façade of a Dhaka commercial tower" },
    { brief: "Factory floor with workers and machinery" },
    { brief: "Community meeting for a development programme" },
  ] as Media[],

  team: {} as Record<string, Media>,
};

export const postMedia = (slug: string): Media => media.posts[slug] ?? { brief: "Editorial image for the article" };
export const caseMedia = (slug: string): Media => media.cases[slug] ?? { brief: "Client at work" };
export const serviceMedia = (slug: string): Media => media.services[slug] ?? { brief: "Advisory session" };
