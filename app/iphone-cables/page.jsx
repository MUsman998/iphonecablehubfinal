import ProductGrid from "@/components/ProductGrid";
import { buildMetadata } from "@/lib/seo";
import { getAllProducts } from "@/lib/products";

export const metadata = buildMetadata({
  title: "Best iPhone Cables",
  description: "Which cable does your iPhone need? Picks for USB-C to USB-C and USB-C to Lightning cables.",
  path: "/iphone-cables",
});

export default function CablesPage() {
  return (
    <section className="container-page py-16">
      <p className="eyebrow">iPhone Cables</p>
      <h1 className="section-title mt-2">Best iPhone cables</h1>
      <p className="mt-4 max-w-2xl text-lg text-graphite">iPhone 15 to 17 use USB-C. iPhone 12 to 14 use Lightning.</p>
      <div className="mt-10"><ProductGrid products={getAllProducts().filter((p) => p.category === "iphone-cables")} /></div>
    </section>
  );
}
