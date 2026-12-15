import { products } from "@/data/products";
import { siteConfig } from "@/lib/site";

export const productHref = (slug) => `/products/${slug}`;

export function getAllProducts() {
  return products;
}

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug) {
  return products.filter((p) => p.category === categorySlug);
}

export function getFeaturedProducts(limit = 6) {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function getRelatedProducts(product, limit = 3) {
  return products
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .concat(products.filter((p) => p.slug !== product.slug && p.category !== product.category))
    .slice(0, limit);
}

export function searchProducts(query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return products;
  return products.filter((p) =>
    [p.name, p.shortDescription, p.description, ...(p.features || [])]
      .join(" ")
      .toLowerCase()
      .includes(q)
  );
}

/**
 * Build the Amazon link for a product.
 * Priority: explicit affiliateUrl -> /dp/<asin> -> Amazon search for `searchTerm`.
 * The Associates tag comes from NEXT_PUBLIC_AMAZON_TAG and is omitted when not configured.
 */
export function buildAffiliateUrl(product) {
  if (product.affiliateUrl) return product.affiliateUrl;

  const { domain, tag } = siteConfig.amazon;
  const base = product.asin
    ? new URL(`https://${domain}/dp/${encodeURIComponent(product.asin)}`)
    : new URL(`https://${domain}/s`);

  if (!product.asin) base.searchParams.set("k", product.searchTerm || product.name);
  if (tag) base.searchParams.set("tag", tag);
  return base.toString();
}
