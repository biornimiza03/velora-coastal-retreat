export const siteConfig = {
  name: "VELORA",
  fullName: "VELORA — Coastal Retreat",
  tagline: "Where the sea meets serenity.",
  secondaryTagline: "The Art of Escape",

  description:
    "An intimate Mediterranean retreat, inspired by the rhythm of the coast.",

  studio: "THURFORM",
  projectId: "001",

  defaultLocale: "en",

  location: {
    region: "Albanian Riviera",
    country: "Albania",
    coastline: "Ionian Sea",
  },

  isConceptProject: true,

  repository:
    "https://github.com/biornimiza03/velora-coastal-retreat",
} as const;

export const routes = {
  home: "/",
  stay: "/stay",
  dining: "/dining",
  experiences: "/experiences",
  gallery: "/gallery",
  about: "/about",
  contact: "/contact",
  reserve: "/reserve",
  confirmation: "/reserve/confirmation",
  privacy: "/privacy",
  terms: "/terms",

  accommodations: {
    coastal: "/stay/coastal-room",
    horizon: "/stay/horizon-suite",
    serenity: "/stay/serenity-villa",
  },

  admin: {
    login: "/admin/login",
    dashboard: "/admin",
    reservations: "/admin/reservations",
    accommodations: "/admin/accommodations",
    availability: "/admin/availability",
    pricing: "/admin/pricing",
    content: "/admin/content",
    media: "/admin/media",
    inquiries: "/admin/inquiries",
    settings: "/admin/settings",
  },
} as const;