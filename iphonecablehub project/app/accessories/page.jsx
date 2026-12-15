import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Best iPhone Accessories for Charging",
  description: "Browse iPhone cables, chargers, MagSafe accessories and power banks. Each pick shows which iPhone models it works with.",
  path: "/accessories",
});

export default function AccessoriesPage() {
  const links = [
    ["iPhone Cables", "/iphone-cables"],
    ["iPhone Chargers", "/iphone-chargers"],
    ["MagSafe Accessories", "/magsafe-accessories"],
    ["Power Banks", "/power-banks"],
  ];
  return (
    <section className="container-page py-16">
      <p className="eyebrow">Accessories</p>
      <h1 className="section-title mt-2">Best iPhone accessories for charging</h1>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {links.map(([title, href]) => (
          <Link key={title} href={href} className="rounded-3xl border border-line/70 p-7 text-xl font-semibold text-ink hover:bg-mist">{title} →</Link>
        ))}
      </div>
    </section>
  );
}
