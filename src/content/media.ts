/**
 * Every image on the site lives here. Each entry has a brief (used as the
 * placeholder caption and as the Flow prompt starting point) and an optional
 * `src`. Drop the generated file in /public/images and set `src` to switch the
 * placeholder for the real photo everywhere it's used.
 */
export type Media = { brief: string; src?: string };

export const media = {
  heroCard: { brief: "A brass key upright on a stone plinth, amber glow behind" } as Media,
  approach: { brief: "A compass resting on a blank folded map" } as Media,
  aboutValues: { brief: "Four smooth stones in a row, each a different shade" } as Media,
  contact: { brief: "An open door in a plain wall, warm light spilling through" } as Media,

  services: {
    "startups-ventures": { brief: "A paper plane lifting off a stack of blank pages" },
    "small-medium-businesses": { brief: "Interlocking brass gears, one softly glowing" },
    "enterprises-corporations": { brief: "A glass prism splitting a beam of light" },
    "government-development-organizations": { brief: "River-delta map with glowing points joined by fine lines" },
  } as Record<string, Media>,

  cases: {
    "tipsoi-vision-to-100k-backing": { brief: "A fingerprint drawn in light on frosted glass" },
    "fitmate-second-wind": { brief: "A single kettlebell under a skylight beam" },
    "lazychat-concept-to-capital": { brief: "Paper speech bubbles floating above an open parcel" },
  } as Record<string, Media>,

  caseExtras: {
    "tipsoi-vision-to-100k-backing": [{ brief: "Sticky notes in a clean grid on a glass wall" }, { brief: "A minimal clock face with hands made of light" }],
    "fitmate-second-wind": [{ brief: "A whiteboard arrow curving upward, marker resting" }, { brief: "A phone on a bench showing a check mark, towel beside" }],
    "lazychat-concept-to-capital": [{ brief: "A single spotlight on an empty stage" }, { brief: "A phone resting on kraft parcels, chat-bubble glow" }],
  } as Record<string, Media[]>,

  posts: {
    "pitch-deck-design-investors-read": { brief: "Blank cards fanned like a deck, one card lit" },
    "startup-fundraising-checklist": { brief: "A paper checklist with three ticks and a pencil" },
    "runway-burn-rate-explained": { brief: "An hourglass with sand running, plum light" },
  } as Record<string, Media>,

  industries: [
    { brief: "Translucent cubes stacked into a staircase" },
    { brief: "A single coin balanced on its edge, long shadow" },
    { brief: "A balanced stone cairn beside still water" },
    { brief: "A neat stack of kraft parcels tied with string" },
    { brief: "A white paper architectural model, long shadows" },
    { brief: "A spool of thread on a vintage spindle" },
    { brief: "Rice seedlings in a flooded paddy at dusk" },
  ] as Media[],

  team: {} as Record<string, Media>,
};

export const postMedia = (slug: string): Media => media.posts[slug] ?? { brief: "Editorial image for the article" };
export const caseMedia = (slug: string): Media => media.cases[slug] ?? { brief: "Client at work" };
export const serviceMedia = (slug: string): Media => media.services[slug] ?? { brief: "Advisory session" };
