/**
 * Every image on the site lives here. Each entry has a brief (used as the
 * placeholder caption and as the Flow prompt starting point) and an optional
 * `src`. Drop the generated file in /public/images and set `src` to switch the
 * placeholder for the real photo everywhere it's used.
 */
export type Media = { brief: string; src?: string };

export const media = {
  heroCard: { brief: "A laptop showing a rising chart on a boardroom table at dusk", src: "/images/flow/hero-card-office.jpg" } as Media,
  approach: { brief: "A laptop and a hand-drawn financial chart on a desk", src: "/images/flow/approach.jpg" } as Media,
  aboutValues: { brief: "Four plum sticky notes on an office glass wall", src: "/images/flow/about-values.jpg" } as Media,
  contact: { brief: "An open door in a plain wall, warm light spilling through", src: "/images/flow/contact.jpg" } as Media,

  services: {
    "startups-ventures": { brief: "A paper plane lifting off a stack of blank pages", src: "/images/flow/service-startups.jpg" },
    "small-medium-businesses": { brief: "Interlocking brass gears, one softly glowing", src: "/images/flow/service-sme.jpg" },
    "enterprises-corporations": { brief: "A glass boardroom with a data dashboard", src: "/images/flow/service-enterprise.jpg" },
    "government-development-organizations": { brief: "River-delta map with glowing points joined by fine lines", src: "/images/flow/service-government.jpg" },
  } as Record<string, Media>,

  cases: {
    "tipsoi-vision-to-100k-backing": { brief: "A fingerprint drawn in light on frosted glass", src: "/images/flow/tipsoi-cover.jpg" },
    "fitmate-second-wind": { brief: "A single kettlebell under a skylight beam", src: "/images/flow/fitmate-cover.jpg" },
    "lazychat-concept-to-capital": { brief: "Paper speech bubbles floating above an open parcel", src: "/images/flow/lazychat-cover.jpg" },
  } as Record<string, Media>,

  caseExtras: {
    "tipsoi-vision-to-100k-backing": [{ brief: "Sticky notes in a clean grid on a glass wall", src: "/images/flow/tipsoi-team.jpg" }, { brief: "A minimal clock face with hands made of light", src: "/images/flow/tipsoi-product.jpg" }],
    "fitmate-second-wind": [{ brief: "A whiteboard with an upward growth curve", src: "/images/flow/fitmate-team.jpg" }, { brief: "Gym access cards fanned on an office desk", src: "/images/flow/fitmate-product.jpg" }],
    "lazychat-concept-to-capital": [{ brief: "A laptop showing a pitch slide on an office desk", src: "/images/flow/lazychat-team.jpg" }, { brief: "A phone showing a chat on an office desk", src: "/images/flow/lazychat-product.jpg" }],
  } as Record<string, Media[]>,

  posts: {
    "pitch-deck-design-investors-read": { brief: "A presentation screen with a rising chart in a meeting room", src: "/images/flow/post-pitch-deck.jpg" },
    "startup-fundraising-checklist": { brief: "A clipboard checklist on a modern office desk", src: "/images/flow/post-checklist.jpg" },
    "runway-burn-rate-explained": { brief: "An hourglass with sand running, plum light", src: "/images/flow/post-runway.jpg" },
  } as Record<string, Media>,

  industries: [
    { brief: "A developer desk with laptop and monitor", src: "/images/flow/ind-tech.jpg" },
    { brief: "A single coin balanced on its edge, long shadow", src: "/images/flow/ind-fintech.jpg" },
    { brief: "A wellness corner with a yoga mat by the window", src: "/images/flow/ind-health.jpg" },
    { brief: "A tidy packing station with parcels and a tablet", src: "/images/flow/ind-commerce.jpg" },
    { brief: "A white paper architectural model, long shadows", src: "/images/flow/ind-realestate.jpg" },
    { brief: "A spool of thread on a vintage spindle", src: "/images/flow/ind-manufacturing.jpg" },
    { brief: "A research report and regional map on a meeting table", src: "/images/flow/ind-development.jpg" },
  ] as Media[],

  team: {
    "Radin Ahmed": { brief: "Silhouette portrait, Radin Ahmed", src: "/images/flow/team-radin.jpg" },
    "Tanvir Mahmud": { brief: "Silhouette portrait, Tanvir Mahmud", src: "/images/flow/team-tanvir.jpg" },
    "Aysha Sobhan": { brief: "Silhouette portrait, Aysha Sobhan", src: "/images/flow/team-aysha.jpg" },
    "Rabiul Islam": { brief: "Silhouette portrait, Rabiul Islam", src: "/images/flow/team-rabiul.jpg" },
    "Anika Tasnim": { brief: "Silhouette portrait, Anika Tasnim", src: "/images/flow/team-anika.jpg" },
  } as Record<string, Media>,
};

export const postMedia = (slug: string): Media => media.posts[slug] ?? { brief: "Editorial image for the article" };
export const caseMedia = (slug: string): Media => media.cases[slug] ?? { brief: "Client at work" };
export const serviceMedia = (slug: string): Media => media.services[slug] ?? { brief: "Advisory session" };
