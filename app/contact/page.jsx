import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Contact iPhoneCableHub",
  description: "Get in touch with iPhoneCableHub about iPhone cables, chargers, compatibility or a guide.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="container-page py-20 sm:py-28">
      <div className="mx-auto max-w-2xl">
        <p className="eyebrow">We’re here to help</p>
        <h1 className="section-title mt-3">Let’s talk charging.</h1>
        <p className="mt-5 text-lg leading-8 text-graphite">
          Have a question about a cable, charger or iPhone compatibility? Send us a note and we’ll point you in the right direction.
        </p>
        <a
          href={`mailto:${siteConfig.email}`}
          className="btn-primary mt-8"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          {siteConfig.email}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <p className="mt-8 text-sm text-graphite">
          Looking for a quick answer? Browse our{" "}
          <Link href="/blog" className="font-semibold text-ink underline underline-offset-4">charging guides</Link>.
        </p>
      </div>
    </section>
  );
}
