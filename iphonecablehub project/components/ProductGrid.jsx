import ProductCard from "@/components/ProductCard";
import { AMAZON_ASSOCIATE_STATEMENT } from "@/lib/site";

/** Responsive grid of ProductCards with the Amazon disclosure shown beneath it. */
export default function ProductGrid({ products = [], showDisclosure = true, emptyMessage }) {
  if (products.length === 0) {
    return (
      <p className="rounded-2xl bg-mist p-8 text-center text-sm text-graphite">
        {emptyMessage || "No products to show yet."}
      </p>
    );
  }

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
      {showDisclosure && (
        <p className="mt-6 text-xs text-graphite">
          {AMAZON_ASSOCIATE_STATEMENT} Product details are for general guidance; check the Amazon listing for
          current price, availability and specifications.
        </p>
      )}
    </div>
  );
}
