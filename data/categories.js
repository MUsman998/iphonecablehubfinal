/**
 * Product categories (shop). `icon` is a string key resolved by <CategoryIcon />,
 * which keeps this file serialisable and safe to pass to client components.
 */
export const productCategories = [
  {
    slug: "iphone-cables",
    name: "iPhone Cables",
    shortName: "Charging Cables",
    icon: "cable",
    image: {
      src: "/images/featured-accessories.webp",
      alt: "USB-C cables arranged with charging accessories",
    },
    description:
      "USB-C and Lightning charging cables for iPhone, and what to look for in length, charging speed and durability.",
  },
  {
    slug: "iphone-chargers",
    name: "iPhone Chargers",
    shortName: "Wall Chargers",
    icon: "plug",
    image: {
      src: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=960&q=80",
      alt: "A smartphone in a clean studio setting",
    },
    description:
      "Wall chargers and power adapters for iPhone, with a focus on USB Power Delivery and everyday practicality.",
  },
  {
    slug: "magsafe-accessories",
    name: "MagSafe Accessories",
    shortName: "MagSafe Accessories",
    icon: "magnet",
    image: {
      src: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=960&q=80",
      alt: "A modern smartphone shown from the back",
    },
    description:
      "Magnetic chargers, cases and mounts designed to snap onto iPhone models that support MagSafe.",
  },
  {
    slug: "power-banks",
    name: "Power Banks",
    shortName: "Power Banks",
    icon: "battery",
    image: {
      src: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=960&q=80",
      alt: "A smartphone shown in a product photograph",
    },
    description:
      "Portable batteries for topping up your iPhone away from a wall outlet, and how to judge capacity and output.",
  },
  {
    slug: "wireless-charging",
    name: "Wireless Charging",
    shortName: "Wireless Charging",
    icon: "zap",
    image: {
      src: "/images/featured-accessories.webp",
      alt: "USB-C cables, wall adapters and a wireless charger",
    },
    description:
      "Qi wireless charging pads and stands for a cable-free way to charge compatible iPhones.",
  },
];

/** Editorial categories for the blog. */
export const blogCategories = [
  {
    slug: "iphone-charging",
    name: "iPhone Charging",
    description: "How iPhone charging works, how to charge faster, and how to look after your battery.",
  },
  {
    slug: "usb-c-cables",
    name: "USB-C Cables",
    description: "Guides to choosing USB-C cables for iPhone, iPad and everything else that charges.",
  },
  {
    slug: "magsafe-accessories",
    name: "MagSafe Accessories",
    description: "Everything about magnetic charging and accessories for MagSafe-compatible iPhones.",
  },
  {
    slug: "iphone-troubleshooting",
    name: "iPhone Troubleshooting",
    description: "Practical fixes for slow charging, connection problems and other common iPhone issues.",
  },
  {
    slug: "buying-guides",
    name: "Buying Guides",
    description: "Clear, research-based guides to help you choose the right iPhone accessories.",
  },
  {
    slug: "iphone-tips-and-tricks",
    name: "iPhone Tips and Tricks",
    description: "Useful iPhone tips that save time and help you get more from your device.",
  },
];

export const categoryHref = (slug) => `/accessories/${slug}`;
export const blogCategoryHref = (slug) => `/blog/category/${slug}`;

export function getProductCategory(slug) {
  return productCategories.find((c) => c.slug === slug);
}

export function getBlogCategory(slug) {
  return blogCategories.find((c) => c.slug === slug);
}
