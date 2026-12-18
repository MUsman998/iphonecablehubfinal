import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import AffiliateButton from "@/components/AffiliateButton";
import CategoryIcon from "@/components/CategoryIcon";
import { getProductCategory } from "@/data/categories";
import { productHref } from "@/lib/products";

export default function ProductCard({ product }) {
  const category = getProductCategory(product.category);
  const href = productHref(product.slug);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line/70 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[4/3] overflow-hidden bg-mist"
      >
        {product.image?.src || category?.image?.src ? (
          <Image
            src={product.image?.src || category.image.src}
            alt={product.image?.alt || (category?.image ? `${category.image.alt} (illustrative)` : product.name)}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className={`transition-transform duration-500 group-hover:scale-[1.03] ${
              product.image?.src ? "object-contain p-6" : "object-cover"
            }`}
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-graphite/60">
            <CategoryIcon name={category?.icon} className="h-14 w-14" />
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        {category && <p className="eyebrow">{category.name}</p>}
        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-ink">
          <Link href={href} className="hover:underline hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-graphite">{product.shortDescription}</p>

        {product.features?.length > 0 && (
          <ul className="mt-4 space-y-2 text-sm text-ink/90">
            {product.features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-graphite" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-6">
          <AffiliateButton product={product} className="w-full" />
        </div>
      </div>
    </article>
  );
}
