/**
 * PRODUCT DATA: the one place you edit to add or change products.
 *
 * These entries are named, researched product picks. The exact Amazon product URL
 * should be replaced with an Associates-tagged SiteStripe link when one is available.
 *
 * Field guide
 * - slug:              URL segment -> /products/<slug>
 * - category:          must match a slug in data/categories.js
 * - asin:              Amazon product ID. When set, links go to /dp/<asin> with your tag.
 * - affiliateUrl:      optional full link (e.g. an Amazon SiteStripe short link). Overrides asin.
 * - searchTerm:        used for the Amazon search link when neither asin nor affiliateUrl is set.
 * - image:             { src, alt, width, height } or null. Only use images you are permitted to
 *                      use (your own photos, or images from the Product Advertising API).
 *                      Never scrape Amazon.
 * - features / specs:  only facts you can verify from the manufacturer or Amazon listing.
 * - pros / cons:       your own researched observations. Leave empty if you have none.
 *                      Do NOT claim hands-on testing unless you actually tested the product.
 * - updated:           ISO date you last verified the information.
 * - featured:          true to show on the homepage.
 *
 * Do not add prices, star ratings, review counts or "discounts" here. They change constantly
 * and must come from an approved source such as the Product Advertising API.
 */
export const products = [
  {
    slug: "anker-prime-usb-c-240w",
    name: "Anker Prime USB-C to USB-C 240W",
    category: "iphone-cables",
    shortDescription: "Our main USB-C cable pick for iPhone 15 to 17.",
    description: "A high-power USB-C to USB-C cable researched for fast charging, heavy use and USB-C iPhones.",
    features: ["240W rated", "USB-C to USB-C", "Fast-charging iPhone 15 to 17"],
    specs: [
      { label: "Connectors", value: "USB-C to USB-C" },
      { label: "Power rating", value: "240W" },
      { label: "Works with", value: "iPhone 15 to iPhone 17" },
    ],
    pros: ["Rated for fast charging and heavy use", "USB-C iPhones plug in directly", "Useful for phones, tablets and laptops"],
    cons: ["Costs more than basic USB-C cables", "High wattage does not increase iPhone charging beyond the phone's limit"],
    asin: "",
    affiliateUrl: "",
    searchTerm: "Anker Prime USB-C to USB-C 240W cable",
    image: null,
    updated: "2026-12-15",
    featured: true,
  },
  {
    slug: "anker-333-usb-c-10ft",
    name: "Anker 333 USB-C Cable (10 ft)",
    category: "iphone-cables",
    shortDescription: "The easy choice when the charger is far from where you sit.",
    description: "A 10 ft braided USB-C cable researched for charging in bed or on the couch.",
    features: ["10 ft length", "100W Power Delivery", "Braided design"],
    specs: [
      { label: "Connectors", value: "USB-C to USB-C" },
      { label: "Length", value: "10 ft" },
      { label: "Power rating", value: "100W" },
      { label: "Works with", value: "iPhone 15 to iPhone 17" },
    ],
    pros: ["Long reach", "Handles fast charging", "Braided cable resists fraying"],
    cons: ["Slow data transfer, so it is mainly a charging cable"],
    asin: "",
    affiliateUrl: "",
    searchTerm: "Anker 333 USB-C Cable 10 ft",
    image: null,
    updated: "2026-12-15",
    featured: true,
  },
  {
    slug: "anker-641-usb-c-lightning-flow",
    name: "Anker 641 USB-C to Lightning (Flow)",
    category: "iphone-cables",
    shortDescription: "A silicone MFi cable for iPhone 12 to 14.",
    description: "A flexible USB-C to Lightning cable researched for iPhones with a Lightning connector.",
    features: ["MFi certified", "USB-C to Lightning", "Up to 30W fast charging"],
    specs: [
      { label: "Connectors", value: "USB-C to Lightning" },
      { label: "Power rating", value: "Up to 30W" },
      { label: "Works with", value: "iPhone 12 to iPhone 14" },
    ],
    pros: ["MFi certified", "Soft silicone finish", "Available in 3 ft and 6 ft lengths"],
    cons: ["Not for iPhones with USB-C ports", "Silicone can attract dust"],
    asin: "",
    affiliateUrl: "",
    searchTerm: "Anker 641 USB-C to Lightning Flow cable",
    image: null,
    updated: "2026-12-15",
    featured: true,
  },
  {
    slug: "belkin-boostcharge-30w",
    name: "Belkin BoostCharge 30W",
    category: "iphone-chargers",
    shortDescription: "One compact USB-C charger for iPhone 12 to 17.",
    description: "A single-port USB-C wall charger researched for fast charging compatible iPhones.",
    features: ["30W USB-C", "Compact wall adapter", "Use with a USB-C cable"],
    specs: [
      { label: "Port", value: "USB-C" },
      { label: "Output", value: "30W" },
      { label: "Works with", value: "iPhone 12 to iPhone 17" },
    ],
    pros: ["Enough power for fast charging", "Small for a desk or travel bag", "Simple single-port design"],
    cons: ["Only one device can charge at once", "Cable may be sold separately"],
    asin: "",
    affiliateUrl: "",
    searchTerm: "Belkin BoostCharge 30W USB-C wall charger",
    image: null,
    updated: "2026-12-15",
    featured: true,
  },
  {
    slug: "belkin-ultracharge-magnetic-25w",
    name: "Belkin UltraCharge Magnetic Charger Pad 25W",
    category: "magsafe-accessories",
    shortDescription: "A Qi2 magnetic pad for iPhone 12 and newer.",
    description: "A 25W Qi2 magnetic charging pad researched for iPhones with MagSafe or compatible magnetic cases.",
    features: ["Qi2 25W", "Magnetic alignment", "Up to 25W on iPhone 16 and later"],
    specs: [
      { label: "Type", value: "Magnetic wireless charger" },
      { label: "Standard", value: "Qi2 25W" },
      { label: "Works with", value: "iPhone 12 to iPhone 17" },
    ],
    pros: ["Up to 25W on iPhone 16 and later", "Snaps into magnetic alignment", "Still works with iPhone 12 to 15"],
    cons: ["Wireless charging adds heat and is slower than wired charging", "A suitable power adapter may be required"],
    asin: "",
    affiliateUrl: "",
    searchTerm: "Belkin UltraCharge Magnetic Charger Pad 25W",
    image: null,
    updated: "2026-12-15",
    featured: true,
  },
  {
    slug: "satechi-145w-4-port-gan",
    name: "Satechi 145W 4-Port GaN",
    category: "iphone-chargers",
    shortDescription: "A four-port charger for an iPhone, iPad and laptop.",
    description: "A high-output multi-device GaN charger researched for people who want to replace several wall adapters.",
    features: ["145W total output", "Four ports", "GaN design"],
    specs: [
      { label: "Ports", value: "Four" },
      { label: "Output", value: "145W total" },
      { label: "Works with", value: "iPhone 12 to iPhone 17" },
    ],
    pros: ["Charges several devices from one outlet", "GaN design reduces bulk", "Useful for a desk or travel setup"],
    cons: ["Output is shared between ports", "Larger and more expensive than a single-port charger"],
    asin: "",
    affiliateUrl: "",
    searchTerm: "Satechi 145W 4-Port GaN charger",
    image: null,
    updated: "2026-12-15",
    featured: false,
  },
  {
    slug: "anker-maggo-3-in-1-folding-station",
    name: "Anker MagGo 3-in-1 Folding Station",
    category: "magsafe-accessories",
    shortDescription: "A foldable charging station for iPhone, Watch and AirPods.",
    description: "A compact three-device MagSafe charging station researched for a desk or bedside.",
    features: ["Folds for travel", "Charges iPhone, Watch and AirPods", "MagSafe alignment"],
    specs: [
      { label: "Devices", value: "iPhone, Apple Watch and AirPods" },
      { label: "Type", value: "Foldable 3-in-1 wireless station" },
      { label: "Works with", value: "MagSafe-compatible iPhones" },
    ],
    pros: ["Replaces separate chargers", "Folds for travel", "Keeps one bedside setup tidy"],
    cons: ["AirPods charging depends on the exact model", "Costs more than a single wireless pad"],
    asin: "",
    affiliateUrl: "",
    searchTerm: "Anker MagGo 3-in-1 Folding Station",
    image: null,
    updated: "2026-12-15",
    featured: false,
  },
  {
    slug: "anker-maggo-power-bank-10k",
    name: "Anker MagGo Power Bank 10K",
    category: "power-banks",
    shortDescription: "A magnetic 10K power bank for iPhone.",
    description: "A MagSafe-compatible 10K power bank researched for portable phone charging.",
    features: ["10K capacity", "Magnetic charging", "Portable battery"],
    specs: [
      { label: "Capacity", value: "10,000 mAh" },
      { label: "Type", value: "Magnetic power bank" },
      { label: "Works with", value: "MagSafe-compatible iPhones" },
    ],
    pros: ["Snaps onto compatible iPhones", "Useful 10K capacity", "Portable for daily carry"],
    cons: ["Adds weight and heat to the phone while charging", "Wired charging is generally faster"],
    asin: "",
    affiliateUrl: "",
    searchTerm: "Anker MagGo Power Bank 10K",
    image: null,
    updated: "2026-12-15",
    featured: false,
  },
  {
    slug: "belkin-5k-magsafe-power-bank",
    name: "Belkin 5K MagSafe Power Bank with Stand",
    category: "power-banks",
    shortDescription: "A slim magnetic power bank with a built-in stand.",
    description: "A 5K MagSafe power bank researched for light pocket carry and everyday top-ups.",
    features: ["5K capacity", "Magnetic attachment", "Built-in stand"],
    specs: [
      { label: "Capacity", value: "5,000 mAh" },
      { label: "Type", value: "Slim magnetic power bank" },
      { label: "Works with", value: "MagSafe-compatible iPhones" },
    ],
    pros: ["Light for pocket carry", "Built-in stand is convenient", "Magnetic alignment is simple"],
    cons: ["Smaller capacity than a 10K bank", "Heavier phones may make the stand less stable"],
    asin: "",
    affiliateUrl: "",
    searchTerm: "Belkin 5K MagSafe Power Bank with Stand",
    image: null,
    updated: "2026-12-15",
    featured: false,
  },
];
