import Link from "next/link";
import BestCables from "@/components/BestCables";
import Hero from "@/components/Hero";
import Newsletter from "@/components/Newsletter";
import ProductGrid from "@/components/ProductGrid";
import { getFeaturedProducts } from "@/lib/products";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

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

      <section className="border-y border-line/70 bg-mist">
        <div className="container-page grid gap-px bg-line/70 md:grid-cols-3">
          {[
            ["Fits your exact iPhone.", "Every pick says which models it works with, from iPhone 12 to iPhone 17."],
            ["One clear recommendation.", "We say who a product is for and who should skip it."],
            ["Honest about the money.", "We earn a small commission from Amazon links at no extra cost to you, and we never rank by commission."],
          ].map(([title, text]) => (
            <article key={title} className="bg-mist px-0 py-8 md:px-8 md:first:pl-0 md:last:pr-0">
              <h2 className="text-base font-semibold text-ink">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-graphite">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">Choose by iPhone model</p>
          <h2 className="section-title mt-2">Which iPhone do you have?</h2>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "iPhone 15 to 17 (USB-C)",
              text: "You need a USB-C to USB-C cable and a 30W or higher charger.",
              href: "/iphone-cables",
              label: "See USB-C picks",
              icon: "USB-C",
            },
            {
              title: "iPhone 12 to 14 (Lightning)",
              text: "You need a USB-C to Lightning cable and a 20W or higher charger.",
              href: "/iphone-cables",
              label: "See Lightning picks",
              icon: "Lightning",
            },
            {
              title: "Want wireless?",
              text: "MagSafe and Qi2 chargers snap on magnetically.",
              href: "/magsafe-accessories",
              label: "See MagSafe picks",
              icon: "MagSafe",
            },
          ].map((card) => (
            <article key={card.title} className="flex min-h-64 flex-col rounded-3xl border border-line/70 bg-white p-7 shadow-soft">
              <span className="inline-flex w-fit rounded-full bg-mist px-3 py-1.5 text-xs font-semibold text-ink">
                {card.icon}
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">{card.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-graphite">{card.text}</p>
              <Link href={card.href} className="mt-6 inline-flex text-sm font-semibold text-accent hover:underline">
                {card.label} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <BestCables />

      <section id="featured" className="container-page py-16">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Researched picks</p>
            <h2 className="section-title mt-2">More top picks right now</h2>
          </div>
          <Link href="/shop" className="hidden text-sm font-medium text-accent hover:underline sm:block">
            View all →
          </Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      <section className="container-page py-16">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Plain-English guides</p>
            <h2 className="section-title mt-2">Start here</h2>
          </div>
          <Link href="/blog" className="hidden text-sm font-medium text-accent hover:underline sm:block">
            Browse all guides →
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["USB-C or Lightning?", "Match the cable connector to your iPhone model.", "/blog/usb-c-or-lightning"],
            ["How fast can iPhone charge?", "Understand 20W, 30W and 40W charging.", "/blog/iphone-fast-charging-wattage"],
            ["MagSafe vs Qi2", "Compare magnetic and wireless charging speeds.", "/blog/magsafe-vs-qi2"],
            ["Fix slow iPhone charging", "Check the cable, adapter and charging setup.", "/blog/fix-slow-iphone-charging"],
          ].map(([title, text, href]) => (
            <Link key={title} href={href} className="group rounded-3xl border border-line/70 p-6 transition-colors hover:bg-mist">
              <h3 className="text-lg font-semibold text-ink group-hover:underline">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-graphite">{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page py-8">
        <Newsletter source="homepage" />
      </section>
    </>
  );
}
