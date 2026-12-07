/**
 * Every image on the site lives here. Each entry has a brief (used as the
 * placeholder caption and as the Flow prompt starting point) and an optional
 * `src`. Drop the generated file in /public/images and set `src` to switch the
 * placeholder for the real photo everywhere it's used.
 */
export type Media = { brief: string; src?: string };

export const media = {
  heroCard: { brief: "A brass key upright on a stone plinth, amber glow behind", src: "/images/flow/hero-card.jpg" } as Media,
  approach: { brief: "A compass resting on a blank folded map", src: "/images/flow/approach.jpg" } as Media,
  aboutValues: { brief: "Four smooth stones in a row, each a different shade", src: "/images/flow/about-values.jpg" } as Media,
  contact: { brief: "An open door in a plain wall, warm light spilling through", src: "/images/flow/contact.jpg" } as Media,

  services: {
    "startups-ventures": { brief: "A paper plane lifting off a stack of blank pages", src: "/images/flow/service-startups.jpg" },
    "small-medium-businesses": { brief: "Interlocking brass gears, one softly glowing", src: "/images/flow/service-sme.jpg" },
    "enterprises-corporations": { brief: "A glass prism splitting a beam of light", src: "/images/flow/service-enterprise.jpg" },
    "government-development-organizations": { brief: "River-delta map with glowing points joined by fine lines", src: "/images/flow/service-government.jpg" },
  } as Record<string, Media>,

  cases: {
    "tipsoi-vision-to-100k-backing": { brief: "A fingerprint drawn in light on frosted glass", src: "/images/flow/tipsoi-cover.jpg" },
    "fitmate-second-wind": { brief: "A single kettlebell under a skylight beam", src: "/images/flow/fitmate-cover.jpg" },
    "lazychat-concept-to-capital": { brief: "Paper speech bubbles floating above an open parcel", src: "/images/flow/lazychat-cover.jpg" },
  } as Record<string, Media>,

  caseExtras: {
    "tipsoi-vision-to-100k-backing": [{ brief: "Sticky notes in a clean grid on a glass wall", src: "/images/flow/tipsoi-team.jpg" }, { brief: "A minimal clock face with hands made of light", src: "/images/flow/tipsoi-product.jpg" }],
    "fitmate-second-wind": [{ brief: "A whiteboard arrow curving upward, marker resting", src: "/images/flow/fitmate-team.jpg" }, { brief: "A phone on a bench showing a check mark, towel beside", src: "/images/flow/fitmate-product.jpg" }],
    "lazychat-concept-to-capital": [{ brief: "A single spotlight on an empty stage", src: "/images/flow/lazychat-team.jpg" }, { brief: "A phone resting on kraft parcels, chat-bubble glow", src: "/images/flow/lazychat-product.jpg" }],
  } as Record<string, Media[]>,

  posts: {
    "pitch-deck-design-investors-read": { brief: "Blank cards fanned like a deck, one card lit", src: "/images/flow/post-pitch-deck.jpg" },
    "startup-fundraising-checklist": { brief: "A paper checklist with three ticks and a pencil", src: "/images/flow/post-checklist.jpg" },
    "runway-burn-rate-explained": { brief: "An hourglass with sand running, plum light", src: "/images/flow/post-runway.jpg" },
  } as Record<string, Media>,

  industries: [
    { brief: "Translucent cubes stacked into a staircase", src: "/images/flow/ind-tech.jpg" },
    { brief: "A single coin balanced on its edge, long shadow", src: "/images/flow/ind-fintech.jpg" },
    { brief: "A balanced stone cairn beside still water", src: "/images/flow/ind-health.jpg" },
    { brief: "A neat stack of kraft parcels tied with string", src: "/images/flow/ind-commerce.jpg" },
    { brief: "A white paper architectural model, long shadows", src: "/images/flow/ind-realestate.jpg" },
    { brief: "A spool of thread on a vintage spindle", src: "/images/flow/ind-manufacturing.jpg" },
    { brief: "Rice seedlings in a flooded paddy at dusk", src: "/images/flow/ind-development.jpg" },
  ] as Media[],

  team: {} as Record<string, Media>,
};

export const postMedia = (slug: string): Media => media.posts[slug] ?? { brief: "Editorial image for the article" };
export const caseMedia = (slug: string): Media => media.cases[slug] ?? { brief: "Client at work" };
export const serviceMedia = (slug: string): Media => media.services[slug] ?? { brief: "Advisory session" };
