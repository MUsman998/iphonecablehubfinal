import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

const guides = {
  "usb-c-or-lightning": { title: "USB-C or Lightning?", description: "iPhone 15 to 17 use USB-C. iPhone 12 to 14 use Lightning." },
  "iphone-fast-charging-wattage": { title: "How fast can iPhone charge?", description: "Match your iPhone to a suitable USB-C charger and cable." },
  "magsafe-vs-qi2": { title: "MagSafe vs Qi2", description: "Compare magnetic charging speeds and iPhone compatibility." },
  "fix-slow-iphone-charging": { title: "Fix slow iPhone charging", description: "Check the cable, wall adapter, socket and charging temperature." },
};

export function generateMetadata({ params }) {
  const guide = guides[params.slug];
  return buildMetadata({
    title: guide ? `${guide.title} | iPhone Charging Guide` : "iPhone Charging Guide",
    description: guide?.description || "A plain-English iPhone charging guide.",
    path: `/blog/${params.slug}`,
  });
}

export function generateStaticParams() {
  return Object.keys(guides).map((slug) => ({ slug }));
}

export default function GuidePage({ params }) {
  const guide = guides[params.slug];
  if (!guide) return null;
  return (
    <article className="container-page max-w-3xl py-16">
      <p className="eyebrow">iPhone charging guide</p>
      <h1 className="section-title mt-2">{guide.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-graphite">{guide.description}</p>
      <div className="mt-10 rounded-3xl bg-mist p-7">
        <h2 className="text-xl font-semibold text-ink">The short answer</h2>
        <p className="mt-3 leading-relaxed text-graphite">Choose the connector that matches your iPhone, use a compatible USB-C charger, and avoid damaged or uncertified cables.</p>
      </div>
      <Link href="/shop" className="btn-primary mt-8">See researched picks</Link>
    </article>
  );
}
