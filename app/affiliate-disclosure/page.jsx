import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { AMAZON_ASSOCIATE_STATEMENT, siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Affiliate Disclosure",
  description: "How affiliate links work on iPhoneCableHub and how recommendations are selected.",
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  return (
    <article className="container-page max-w-3xl py-16 sm:py-20">
      <p className="eyebrow">Transparency</p>
      <h1 className="section-title mt-3">Affiliate disclosure</h1>
      <div className="mt-7 space-y-5 text-base leading-7 text-graphite">
        <p>
          Some links on {siteConfig.name} are affiliate links. If you click an Amazon link and make a
          purchase, we may earn a commission at no extra cost to you.
        </p>
        <p className="font-semibold text-ink">{AMAZON_ASSOCIATE_STATEMENT}</p>
        <p>
          Affiliate commissions do not determine which products we recommend or how we rank them. We
          prioritize iPhone compatibility, product specifications, independent research and clear trade-offs.
          Read more about our process on{" "}
          <Link href="/how-we-choose" className="font-semibold text-ink underline underline-offset-4">
            How We Choose
          </Link>
          .
        </p>
        <p>
          Product details are provided as general guidance. Prices, availability and specifications can change,
          so check the retailer listing before purchasing.
        </p>
        <p>
          {siteConfig.name} is independent and is not affiliated with or endorsed by Apple Inc. or Amazon.
          Apple, iPhone and MagSafe are trademarks of Apple Inc. Amazon and the Amazon logo are trademarks of
          Amazon.com, Inc. or its affiliates.
        </p>
      </div>
    </article>
  );
}
