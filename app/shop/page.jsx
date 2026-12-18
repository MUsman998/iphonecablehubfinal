import ProductGrid from "@/components/ProductGrid";
import { getProductCategory } from "@/data/categories";
import { buildMetadata } from "@/lib/seo";
import { getAllProducts, getProductsByCategory, searchProducts } from "@/lib/products";

export const metadata = buildMetadata({
  title: "Shop iPhone Cables, Chargers & Power Banks",
  description: "Our top picks for iPhone cables, wall chargers, MagSafe chargers and power banks, with who each one is for.",
  path: "/shop",
});

export default async function ShopPage({ searchParams }) {
  const params = await searchParams;
  const category = typeof params?.category === "string" ? params.category : "";
  const query = typeof params?.q === "string" ? params.q : "";
  const selectedCategory = getProductCategory(category);
  const products = category
    ? getProductsByCategory(category)
    : query
      ? searchProducts(query)
      : getAllProducts();

  return (
    <section className="container-page py-16">
      <p className="eyebrow">Researched picks</p>
      <h1 className="section-title mt-2">
        {selectedCategory?.name || (query ? `Results for “${query}”` : "Shop iPhone cables and chargers")}
      </h1>
      <div className="mt-10"><ProductGrid products={products} emptyMessage="No picks match that search yet. Try another term or browse all accessories." /></div>
    </section>
  );
}
