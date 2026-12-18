import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BestCables from "@/components/BestCables";
import Hero from "@/components/Hero";
import {
  ChargingTechnology,
  EditorialPromos,
  LatestGuides,
  ShopByCategory,
  WhyChooseUs,
} from "@/components/HomeSections";
import Newsletter from "@/components/Newsletter";
import ProductGrid from "@/components/ProductGrid";
import { getFeaturedProducts } from "@/lib/products";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "iPhone Cables, Chargers & MagSafe Guides",
  description: "Find the right cable, charger or MagSafe accessory for your iPhone. Simple guides and one clear pick for every model, iPhone 12 to 17.",
  path: "/",
  image: "/images/iphonecablehub-share.svg",
});

export default function HomePage() {
  const featured = getFeaturedProducts(5).filter((product) => product.category !== "iphone-cables");

  return (
    <>
      <Hero />

      <section className="border-b border-line/60 bg-white">
        <div className="container-page grid gap-5 py-5 sm:grid-cols-3 sm:gap-8 sm:py-6">
          {[
            ["Model-specific picks", "For iPhone 12 through 17"],
            ["Clear, independent advice", "Know what fits before you buy"],
            ["Affiliate links, disclosed", "No extra cost to you"],
          ].map(([title, text]) => (
            <div key={title} className="flex items-center gap-3 sm:justify-center">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist text-ink">
                <span className="text-sm font-semibold" aria-hidden="true">✓</span>
              </span>
              <p className="text-xs leading-5 text-graphite sm:text-sm">
                <span className="block font-semibold text-ink">{title}</span>
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ShopByCategory />

      <BestCables />

      <section id="featured" className="bg-mist py-20 sm:py-24">
        <div className="container-page">
          <div className="section-heading">
          <div>
            <p className="eyebrow">Researched picks for your everyday</p>
            <h2 className="section-title mt-3">Our top picks right now</h2>
          </div>
          <Link href="/shop" className="text-link hidden sm:inline-flex">
            View all picks <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ProductGrid products={featured} />
        </div>
      </section>

      <ChargingTechnology />
      <EditorialPromos />
      <WhyChooseUs />
      <LatestGuides />

      <section className="container-page py-8">
        <Newsletter source="homepage" />
      </section>
    </>
  );
}
