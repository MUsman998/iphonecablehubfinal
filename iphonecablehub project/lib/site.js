/**
 * Central site configuration. Everything environment-specific comes from env vars,
 * so nothing sensitive or account-specific is hard-coded.
 */
export const siteConfig = {
  name: "iPhoneCableHub",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://iphonecablehub.com").replace(/\/$/, ""),
  tagline: "iPhone Cables, Chargers & Accessory Guides",
  description:
    "Expert guides, honest comparisons, and carefully selected accessories to help you get more from your iPhone.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@iphonecablehub.com",
  editorialAuthor: "iPhoneCableHub Editorial Team",
  amazon: {
    tag: process.env.NEXT_PUBLIC_AMAZON_TAG || "",
    domain: process.env.NEXT_PUBLIC_AMAZON_DOMAIN || "www.amazon.com",
  },
  analyticsId: process.env.NEXT_PUBLIC_GA_ID || "",
  searchConsoleVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  social: [
    { label: "X", href: process.env.NEXT_PUBLIC_SOCIAL_X },
    { label: "Facebook", href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK },
    { label: "Instagram", href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM },
    { label: "YouTube", href: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE },
    { label: "Pinterest", href: process.env.NEXT_PUBLIC_SOCIAL_PINTEREST },
  ].filter((s) => Boolean(s.href)),
};

export const AMAZON_ASSOCIATE_STATEMENT = "As an Amazon Associate I earn from qualifying purchases.";
