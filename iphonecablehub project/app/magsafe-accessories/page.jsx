import ProductGrid from "@/components/ProductGrid";
import { buildMetadata } from "@/lib/seo";
import { getAllProducts } from "@/lib/products";

export const metadata = buildMetadata({
  title: "Best MagSafe & Qi2 Chargers",
  description: "MagSafe and Qi2 chargers explained, with picks for iPhone 12 to iPhone 17.",
  path: "/magsafe-accessories",
});

export default function MagSafePage() {
  return (
    <section className="container-page py-16">
      <p className="eyebrow">MagSafe Accessories</p>
      <h1 className="section-title mt-2">Best MagSafe & Qi2 chargers</h1>
      <p className="mt-4 max-w-2xl text-lg text-graphite">iPhone 16 and later reach up to 25W on a Qi2 25W charger. iPhone 12 to 15 reach up to 15W.</p>
      <div className="mt-10"><ProductGrid products={getAllProducts().filter((p) => p.category === "magsafe-accessories")} /></div>
    </section>
  );
}
