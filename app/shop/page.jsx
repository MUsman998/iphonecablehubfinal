import ProductGrid from "@/components/ProductGrid";
import { buildMetadata } from "@/lib/seo";
import { getAllProducts } from "@/lib/products";

export const metadata = buildMetadata({
  title: "Shop iPhone Cables, Chargers & Power Banks",
  description: "Our top picks for iPhone cables, wall chargers, MagSafe chargers and power banks, with who each one is for.",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <section className="container-page py-16">
      <p className="eyebrow">Researched picks</p>
      <h1 className="section-title mt-2">Shop iPhone cables and chargers</h1>
      <div className="mt-10"><ProductGrid products={getAllProducts()} /></div>
    </section>
  );
}
