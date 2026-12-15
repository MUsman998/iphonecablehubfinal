import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "iPhone Charging Guides & Tips",
  description: "Plain-English guides on iPhone charging, USB-C cables, MagSafe and fixing common charging problems.",
  path: "/blog",
});

const guides = [
  ["USB-C or Lightning?", "USB-C or Lightning", "/blog/usb-c-or-lightning"],
  ["How fast can iPhone charge?", "iPhone Fast Charging Wattage", "/blog/iphone-fast-charging-wattage"],
  ["MagSafe vs Qi2", "Wireless Charging Options", "/blog/magsafe-vs-qi2"],
  ["Fix slow iPhone charging", "Charging Troubleshooting", "/blog/fix-slow-iphone-charging"],
];

export default function BlogPage() {
  return (
    <section className="container-page py-16">
      <p className="eyebrow">Guides</p>
      <h1 className="section-title mt-2">iPhone Charging Guides & Tips</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-graphite">Plain-English answers for cables, chargers and wireless charging.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {guides.map(([title, category, href]) => (
          <Link key={href} href={href} className="rounded-3xl border border-line/70 p-7 hover:bg-mist">
            <p className="eyebrow">{category}</p>
            <h2 className="mt-3 text-xl font-semibold text-ink">{title}</h2>
          </Link>
        ))}
      </div>
    </section>
  );
}
