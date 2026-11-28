/**
 * PRODUCT DATA: the one place you edit to add or change products.
 *
 * These six entries are STARTER LISTINGS. They describe product types in general terms and
 * link to an Amazon search for that type. Replace them with the specific products you have
 * researched, one object per product.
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
    slug: "usb-c-to-lightning-cable",
    name: "USB-C to Lightning Cable",
    category: "iphone-cables",
    shortDescription:
      "For iPhones with a Lightning port. Pair it with a USB-C charger for faster charging.",
    description:
      "A USB-C to Lightning cable connects an iPhone that has a Lightning port to a USB-C wall charger, power bank or computer. When used with a suitable USB Power Delivery adapter, it supports fast charging on compatible iPhones.",
    features: [
      "USB-C to Lightning connection",
      "Works with USB-C wall chargers, power banks and computers",
      "Supports fast charging on compatible iPhones with a suitable USB-C power adapter",
    ],
    specs: [
      { label: "Connectors", value: "USB-C to Lightning" },
      { label: "Works with", value: "iPhones with a Lightning port" },
      { label: "Length", value: "Varies by listing" },
    ],
    pros: [],
    cons: [],
    asin: "",
    affiliateUrl: "",
    searchTerm: "USB-C to Lightning cable",
    image: null,
    updated: "2026-11-28",
    featured: true,
  },
  {
    slug: "usb-c-to-usb-c-cable",
    name: "USB-C to USB-C Cable for iPhone 15 and Later",
    category: "iphone-cables",
    shortDescription:
      "The direct cable for iPhones with a USB-C port, also handy for iPad and Mac.",
    description:
      "iPhone 15 and later models use USB-C, so a USB-C to USB-C cable plugs straight into a USB-C charger. Look for a cable that supports USB Power Delivery if you want fast charging.",
    features: [
      "Direct USB-C connection for USB-C iPhones",
      "Also suitable for iPad, Mac and other USB-C devices",
      "Look for USB Power Delivery support for fast charging",
    ],
    specs: [
      { label: "Connectors", value: "USB-C to USB-C" },
      { label: "Works with", value: "iPhone 15 and later, and other USB-C devices" },
      { label: "Length", value: "Varies by listing" },
    ],
    pros: [],
    cons: [],
    asin: "",
    affiliateUrl: "",
    searchTerm: "USB-C to USB-C cable 60W",
    image: null,
    updated: "2026-11-28",
    featured: true,
  },
  {
    slug: "usb-c-wall-charger",
    name: "USB-C Wall Charger (USB Power Delivery)",
    category: "iphone-chargers",
    shortDescription:
      "A compact USB Power Delivery adapter for charging your iPhone quickly at home or on the road.",
    description:
      "A USB-C wall charger with USB Power Delivery is the usual way to fast-charge an iPhone. Combine it with a USB-C cable that suits your iPhone's port.",
    features: [
      "USB Power Delivery for fast charging compatible iPhones",
      "Compact wall adapter format",
      "20W or higher is commonly recommended for fast-charging iPhones",
    ],
    specs: [
      { label: "Port", value: "USB-C" },
      { label: "Standard", value: "USB Power Delivery" },
      { label: "Output", value: "Varies by listing" },
    ],
    pros: [],
    cons: [],
    asin: "",
    affiliateUrl: "",
    searchTerm: "USB-C wall charger 20W power delivery",
    image: null,
    updated: "2026-11-28",
    featured: true,
  },
  {
    slug: "magsafe-charger",
    name: "MagSafe Magnetic Charger",
    category: "magsafe-accessories",
    shortDescription:
      "A magnetic wireless charger that snaps into alignment on MagSafe-compatible iPhones.",
    description:
      "MagSafe chargers use magnets to line up with the back of compatible iPhones, so wireless charging starts without fiddling with placement. Check that your iPhone model supports MagSafe before buying.",
    features: [
      "Magnetic alignment for MagSafe-compatible iPhones",
      "Wireless charging without plugging a cable into the phone",
      "Needs a suitable USB-C power adapter",
    ],
    specs: [
      { label: "Type", value: "Magnetic wireless charger" },
      { label: "Works with", value: "iPhone models with MagSafe" },
      { label: "Power adapter", value: "Sold separately in many cases" },
    ],
    pros: [],
    cons: [],
    asin: "",
    affiliateUrl: "",
    searchTerm: "MagSafe charger iPhone",
    image: null,
    updated: "2026-11-28",
    featured: true,
  },
  {
    slug: "portable-power-bank",
    name: "Portable Power Bank for iPhone",
    category: "power-banks",
    shortDescription:
      "A portable battery for topping up your iPhone when you are away from an outlet.",
    description:
      "A power bank gives your iPhone extra charge on the go. Check the capacity (mAh), the output wattage and the ports so it suits both your phone and your cable.",
    features: [
      "Portable battery for charging on the go",
      "USB-C output for use with a USB-C cable",
      "Check capacity (mAh) and output wattage before buying",
    ],
    specs: [
      { label: "Type", value: "Portable battery pack" },
      { label: "Capacity", value: "Varies by listing" },
      { label: "Ports", value: "Varies by listing" },
    ],
    pros: [],
    cons: [],
    asin: "",
    affiliateUrl: "",
    searchTerm: "USB-C power bank iPhone",
    image: null,
    updated: "2026-11-28",
    featured: true,
  },
  {
    slug: "qi-wireless-charging-pad",
    name: "Qi Wireless Charging Pad",
    category: "wireless-charging",
    shortDescription:
      "A flat Qi pad for charging compatible iPhones without plugging in a cable.",
    description:
      "Qi is the wireless charging standard supported by iPhone 8 and later. A pad is a simple desk or bedside option; charging speed depends on the pad, the power adapter and your iPhone model.",
    features: [
      "Qi wireless charging, supported by iPhone 8 and later",
      "Flat pad design for desks and bedside tables",
      "Case compatibility varies; thin cases generally work",
    ],
    specs: [
      { label: "Standard", value: "Qi" },
      { label: "Works with", value: "iPhone 8 and later" },
      { label: "Power adapter", value: "Varies by listing" },
    ],
    pros: [],
    cons: [],
    asin: "",
    affiliateUrl: "",
    searchTerm: "Qi wireless charging pad iPhone",
    image: null,
    updated: "2026-11-28",
    featured: false,
  },
];
