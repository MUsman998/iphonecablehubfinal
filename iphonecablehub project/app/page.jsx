import Link from "next/link";
import Hero from "@/components/Hero";
import Newsletter from "@/components/Newsletter";
import ProductGrid from "@/components/ProductGrid";
import { getFeaturedProducts } from "@/lib/products";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: undefined,
  description: siteConfig.description,
  path: "/",
});

// Interim homepage for Phase 1-2 so every shared component can be tested.
// Phase 3 replaces this with the full premium homepage (categories, guides, "Why", etc.).
export default function HomePage() {
  const featured = getFeaturedProducts(6);

  return (
    <>
      <Hero />

      <section className="container-page py-16">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Featured</p>
            <h2 className="section-title mt-2">Featured accessories</h2>
          </div>
          <Link href="/shop" className="hidden text-sm font-medium text-accent hover:underline sm:block">
            View all →
          </Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      <section className="container-page py-8">
        <Newsletter source="homepage" />
      </section>
    </>
  );
}
