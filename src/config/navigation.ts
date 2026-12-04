import { routes } from "./site";

export type NavigationItem = {
  label: string;
  href: string;
};

export const primaryNavigation = [
  {
    label: "Stay",
    href: routes.stay,
  },
  {
    label: "Dining",
    href: routes.dining,
  },
  {
    label: "Experiences",
    href: routes.experiences,
  },
  {
    label: "Gallery",
    href: routes.gallery,
  },
  {
    label: "About",
    href: routes.about,
  },
] as const satisfies readonly NavigationItem[];

export const mobileNavigation = [
  {
    label: "Home",
    href: routes.home,
  },
  ...primaryNavigation,
  {
    label: "Contact",
    href: routes.contact,
  },
] as const satisfies readonly NavigationItem[];

export const reservationNavigation = {
  label: "Reserve your stay",
  href: routes.reserve,
} as const;

export const footerNavigation = {
  discover: [
    {
      label: "Stay",
      href: routes.stay,
    },
    {
      label: "Dining",
      href: routes.dining,
    },
    {
      label: "Experiences",
      href: routes.experiences,
    },
    {
      label: "Gallery",
      href: routes.gallery,
    },
  ],

  information: [
    {
      label: "About VELORA",
      href: routes.about,
    },
    {
      label: "Contact",
      href: routes.contact,
    },
    {
      label: "Reservations",
      href: routes.reserve,
    },
  ],

  legal: [
    {
      label: "Privacy Policy",
      href: routes.privacy,
    },
    {
      label: "Terms & Conditions",
      href: routes.terms,
    },
  ],
} as const;

export const adminNavigation = [
  {
    label: "Overview",
    href: routes.admin.dashboard,
  },
  {
    label: "Reservations",
    href: routes.admin.reservations,
  },
  {
    label: "Accommodations",
    href: routes.admin.accommodations,
  },
  {
    label: "Availability",
    href: routes.admin.availability,
  },
  {
    label: "Pricing",
    href: routes.admin.pricing,
  },
  {
    label: "Content",
    href: routes.admin.content,
  },
  {
    label: "Media Library",
    href: routes.admin.media,
  },
  {
    label: "Guest Inquiries",
    href: routes.admin.inquiries,
  },
  {
    label: "Settings",
    href: routes.admin.settings,
  },
] as const satisfies readonly NavigationItem[];