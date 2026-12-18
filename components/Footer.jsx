import Link from "next/link";
import Logo from "@/components/Logo";
import { AMAZON_ASSOCIATE_STATEMENT, siteConfig } from "@/lib/site";
import { productCategories } from "@/data/categories";

const guideLinks = [
  { label: "All guides", href: "/blog" },
  { label: "USB-C or Lightning?", href: "/blog/usb-c-or-lightning" },
  { label: "iPhone fast charging", href: "/blog/iphone-fast-charging-wattage" },
  { label: "MagSafe vs Qi2", href: "/blog/magsafe-vs-qi2" },
  { label: "Fix slow charging", href: "/blog/fix-slow-iphone-charging" },
];

function categoryLink(slug) {
  if (slug === "iphone-cables") return "/iphone-cables";
  if (slug === "magsafe-accessories") return "/magsafe-accessories";
  return `/shop?category=${slug}`;
}

function FooterColumn({ title, children }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-ink">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm text-graphite">{children}</ul>
    </div>
  );
}

const linkClass = "transition-colors hover:text-ink";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-line bg-mist">
      <div className="container-page py-14">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Link href="/" aria-label="iPhoneCableHub home">
              <Logo />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-graphite">
              Simple, honest advice on iPhone cables, chargers and MagSafe accessories. Independent, and not
              affiliated with Apple or Amazon.
            </p>
            <p className="mt-4 text-sm text-graphite">
              <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                {siteConfig.email}
              </a>
            </p>
            {siteConfig.social.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Social profiles">
                {siteConfig.social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-white"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            <FooterColumn title="Shop accessories">
              {productCategories.map((c) => (
                <li key={c.slug}>
                  <Link href={categoryLink(c.slug)} className={linkClass}>
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/accessories" className={linkClass}>
                  All accessories
                </Link>
              </li>
            </FooterColumn>

            <FooterColumn title="Guides">
              {guideLinks.map((guide) => (
                <li key={guide.href}>
                  <Link href={guide.href} className={linkClass}>
                    {guide.label}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title="Company">
              {[
                { label: "About us", href: "/about" },
                { label: "How we choose", href: "/how-we-choose" },
                { label: "Contact us", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </FooterColumn>
          </div>
        </div>

        <div className="mt-12 space-y-3 border-t border-line pt-8 text-xs leading-relaxed text-graphite">
          <p>
            <strong className="font-semibold text-ink">{AMAZON_ASSOCIATE_STATEMENT}</strong> When you click
            an Amazon link on this site and make a purchase, we may earn a commission at no extra cost to you.
            See our{" "}
            <Link href="/affiliate-disclosure" className="underline underline-offset-2 hover:text-ink">
              affiliate disclosure
            </Link>
            .
          </p>
          <p>
            {siteConfig.name} is an independent website and is not affiliated with, or endorsed by, Apple Inc.
            or Amazon. Apple, iPhone and MagSafe are trademarks of Apple Inc. Amazon and the Amazon logo are
            trademarks of Amazon.com, Inc. or its affiliates.
          </p>
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
