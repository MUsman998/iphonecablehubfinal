import Link from "next/link";
import AffiliateButton from "@/components/AffiliateButton";
import { buildMetadata } from "@/lib/seo";
import { getAllProducts, getProductBySlug } from "@/lib/products";

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }) {
  const product = getProductBySlug(params.slug);
  return buildMetadata({
    title: product ? `${product.name} for iPhone` : "iPhone Accessory",
    description: product?.shortDescription || "A researched iPhone accessory pick.",
    path: `/products/${params.slug}`,
  });
}

export default function ProductPage({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) return null;

  return (
    <article className="container-page max-w-4xl py-16">
      <p className="eyebrow">{product.category.replaceAll("-", " ")}</p>
      <h1 className="mt-2 text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
        {product.name} for iPhone
      </h1>
      <p className="mt-5 text-xl leading-relaxed text-graphite">{product.shortDescription}</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl border border-line/70 p-7">
          <h2 className="text-xl font-semibold text-ink">Who it is for</h2>
          <p className="mt-3 text-sm leading-relaxed text-graphite">One clear pick for buyers who need the connector or charging type listed below.</p>
        </section>
        <section className="rounded-3xl border border-line/70 p-7">
          <h2 className="text-xl font-semibold text-ink">Who should skip it</h2>
          <p className="mt-3 text-sm leading-relaxed text-graphite">{product.cons?.[0] || "Choose a different form factor if this does not match your iPhone or devices."}</p>
        </section>
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-ink">Key facts</h2>
        <dl className="mt-4 grid gap-px overflow-hidden rounded-3xl border border-line/70 bg-line/70 sm:grid-cols-2">
          {product.specs.map((spec) => (
            <div key={spec.label} className="bg-white p-5">
              <dt className="text-xs font-semibold uppercase tracking-wide text-graphite">{spec.label}</dt>
              <dd className="mt-2 font-medium text-ink">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold text-ink">Pros</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-graphite">
            {product.pros.map((pro) => <li key={pro}>{pro}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-ink">Cons</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-graphite">
            {product.cons.map((con) => <li key={con}>{con}</li>)}
          </ul>
        </div>
      </section>

      <section className="mt-10 rounded-3xl bg-mist p-7">
        <h2 className="text-2xl font-semibold text-ink">What to know before buying</h2>
        <p className="mt-3 leading-relaxed text-graphite">{product.description} A cable or charger does not set every limit alone; your iPhone model and the rest of the charging setup matter too.</p>
      </section>

      <div className="mt-10">
        <AffiliateButton product={product} />
        <p className="mt-3 text-xs text-graphite">As an Amazon Associate, iPhoneCableHub may earn a commission from qualifying purchases at no extra cost to you.</p>
        <Link href="/how-we-choose" className="mt-4 inline-block text-sm font-medium text-accent hover:underline">How we choose</Link>
      </div>
    </article>
  );
}
