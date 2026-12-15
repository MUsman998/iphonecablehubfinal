import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About | Honest iPhone Accessory Advice",
  description: "Who runs iPhoneCableHub, why it exists and how we choose the accessories we recommend.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <section className="container-page max-w-3xl py-16">
      <p className="eyebrow">About</p>
      <h1 className="section-title mt-2">About iPhoneCableHub</h1>
      <p className="mt-6 text-lg leading-relaxed text-graphite">I started iPhoneCableHub because buying an iPhone cable or charger is more confusing than it should be. USB-C or Lightning? 20W or 30W? MagSafe or Qi2? Most pages bury the answer under ads and jargon.</p>
      <p className="mt-4 leading-relaxed text-graphite">This site gives you the short version: which accessory fits your iPhone, who it is for, and who should skip it.</p>
      <h2 className="mt-10 text-2xl font-semibold text-ink">What you will find here</h2>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-graphite">
        <li>Simple buying guides for cables, chargers, MagSafe accessories and power banks</li>
        <li>One clear recommendation per need, with a cheaper option when there is one</li>
        <li>Fixes for common charging problems</li>
      </ul>
      <p className="mt-8 leading-relaxed text-graphite">iPhoneCableHub earns a small commission when you buy through our Amazon links. It costs you nothing extra, and it never decides what we recommend.</p>
      <p className="mt-4 leading-relaxed text-graphite">iPhoneCableHub is independent and is not affiliated with Apple or Amazon.</p>
    </section>
  );
}
