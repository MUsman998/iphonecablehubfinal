import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CircleCheck,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import BlogCard from "@/components/BlogCard";
import { productCategories } from "@/data/categories";

const categoryRoutes = {
  "iphone-cables": "/iphone-cables",
  "magsafe-accessories": "/magsafe-accessories",
};

const guidePosts = [
  {
    slug: "usb-c-or-lightning",
    title: "Does Your iPhone Use USB-C or Lightning? (Full List)",
    excerpt: "A quick way to identify your iPhone connector and choose a cable that fits.",
    category: "usb-c-cables",
    categoryName: "USB-C Cables",
    updatedDate: "2026-12-18",
    readingTime: 6,
    image: {
      src: "/images/category-iphone-cables.webp",
      alt: "Braided iPhone charging cables in different colors",
    },
  },
  {
    slug: "iphone-fast-charging-wattage",
    title: "What Wattage Charger Does Your iPhone Need?",
    excerpt: "What charger wattage means, and how to choose an adapter without overbuying.",
    category: "iphone-charging",
    categoryName: "iPhone Charging",
    updatedDate: "2026-12-18",
    readingTime: 7,
    image: {
      src: "/images/category-iphone-chargers.webp",
      alt: "Wall charger and USB-C cable charging an iPhone",
    },
  },
  {
    slug: "magsafe-vs-qi2",
    title: "MagSafe vs Qi2: What's the Difference? (iPhone Guide)",
    excerpt: "Understand magnetic alignment, charging speed and compatibility before you buy.",
    category: "magsafe-accessories",
    categoryName: "MagSafe Accessories",
    updatedDate: "2026-12-18",
    readingTime: 7,
    image: {
      src: "/images/category-magsafe.webp",
      alt: "MagSafe stand and magnetic charging accessories",
    },
  },
];

export function ShopByCategory() {
  return (
    <section className="container-page py-20 sm:py-24" aria-labelledby="category-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Start with what you need</p>
          <h2 id="category-title" className="section-title mt-3">Shop by category</h2>
        </div>
        <Link href="/accessories" className="text-link hidden sm:inline-flex">
          All accessories <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        {productCategories.map((category, index) => {
          const href = categoryRoutes[category.slug] || `/shop?category=${category.slug}`;
          return (
            <Link
              key={category.slug}
              href={href}
              className={`category-tile group relative isolate min-h-[230px] overflow-hidden rounded-2xl bg-ink text-white sm:min-h-[280px] lg:min-h-[300px] ${
                index === productCategories.length - 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              {category.image && (
                <Image
                  src={category.image.src}
                  alt={category.image.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="absolute inset-0 -z-20 object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
              )}
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/15 to-black/5" />
              <span className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">
                  {category.shortName}
                </span>
                <span className="mt-2 flex items-center justify-between gap-3 text-lg font-semibold tracking-tight sm:text-xl">
                  {category.name}
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 transition-all group-hover:border-white group-hover:bg-white group-hover:text-ink">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function ChargingTechnology() {
  return (
    <section className="container-page py-12 sm:py-16" aria-labelledby="technology-title">
      <div className="technology-panel grid overflow-hidden rounded-[2rem] bg-mist lg:grid-cols-[1fr_0.92fr]">
        <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-16">
          <p className="eyebrow">Charging, made understandable</p>
          <h2 id="technology-title" className="section-title mt-3 max-w-lg">
            Better power starts with the right details.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-graphite">
            USB Power Delivery, GaN and Qi2 can sound like a lot. We translate the technology into
            practical advice, so you can find a setup that works with your iPhone and the way you use it.
          </p>
          <ul className="mt-7 grid gap-3 text-sm text-ink sm:grid-cols-2">
            {[
              "Connector and model compatibility",
              "Charging speed without the jargon",
              "Wireless and magnetic standards",
              "Clear trade-offs before you buy",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link href="/blog" className="text-link mt-8 w-fit">
            Explore charging guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="relative min-h-[300px] overflow-hidden sm:min-h-[400px] lg:min-h-[500px]">
          <Image
            src="/images/featured-accessories.webp"
            alt="A selection of USB-C cables, charging adapters and a wireless charger"
            fill
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl border border-white/25 bg-black/35 p-4 text-white backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ink">
              <Zap className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-semibold">The right wattage. The right fit.</span>
              <span className="mt-1 block text-xs text-white/75">Understand what matters for your model.</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EditorialPromos() {
  return (
    <section className="container-page py-16 sm:py-20" aria-label="Featured collections">
      <div className="grid gap-5 lg:grid-cols-2">
        <Link href="/iphone-cables" className="editorial-card group relative isolate flex min-h-[330px] items-end overflow-hidden rounded-3xl bg-ink text-white sm:min-h-[390px]">
          <Image
            src="/images/featured-accessories.webp"
            alt="A collection of braided charging cables"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="absolute inset-0 -z-20 object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <span className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
          <span className="max-w-lg p-7 sm:p-10">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">A cable that fits</span>
            <span className="mt-3 block text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">USB-C or Lightning? Start here.</span>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
              Find your connector <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </span>
        </Link>
        <Link href="/magsafe-accessories" className="editorial-card group relative isolate flex min-h-[330px] items-end overflow-hidden rounded-3xl bg-ink text-white sm:min-h-[390px]">
          <Image
            src="https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=1400&q=85"
            alt="A smartphone in a clean, modern studio"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="absolute inset-0 -z-20 object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <span className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
          <span className="max-w-lg p-7 sm:p-10">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">The magnetic way</span>
            <span className="mt-3 block text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Meet your next MagSafe setup.</span>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
              Explore MagSafe &amp; Qi2 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  const reasons = [
    {
      icon: CircleCheck,
      title: "Compatibility comes first",
      body: "Every recommendation tells you which iPhone generations and connector types it fits.",
    },
    {
      icon: ShieldCheck,
      title: "Independent, transparent picks",
      body: "We explain who a product is for, who may want to skip it, and how affiliate links work.",
    },
    {
      icon: Sparkles,
      title: "The useful details, not the noise",
      body: "We translate charging standards and specs into plain-language buying advice.",
    },
  ];

  return (
    <section className="bg-mist py-20 sm:py-24" aria-labelledby="why-title">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">A better kind of buying guide</p>
          <h2 id="why-title" className="section-title mt-3">Good advice should feel simple.</h2>
          <p className="mt-4 text-base leading-7 text-graphite">
            We help you get to the right answer with care, clarity and your iPhone model in mind.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {reasons.map(({ icon: Icon, title, body }, index) => (
            <article key={title} className="rounded-3xl border border-line/60 bg-white p-7 sm:p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mist text-ink">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-graphite">0{index + 1}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-graphite">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LatestGuides() {
  return (
    <section className="container-page py-20 sm:py-24" aria-labelledby="guides-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Learn a little, choose confidently</p>
          <h2 id="guides-title" className="section-title mt-3">The latest from our guides</h2>
        </div>
        <Link href="/blog" className="text-link hidden sm:inline-flex">
          Browse all guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-9 grid gap-5 md:grid-cols-3">
        {guidePosts.map((post) => <BlogCard key={post.slug} post={post} />)}
      </div>
    </section>
  );
}
