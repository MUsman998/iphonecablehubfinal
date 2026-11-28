import { ArrowUpRight } from "lucide-react";
import { buildAffiliateUrl } from "@/lib/products";

/**
 * The single place that renders an Amazon affiliate link, so compliance rules live here:
 * rel="sponsored nofollow", opens in a new tab, neutral wording, no price claims.
 */
export default function AffiliateButton({ product, variant = "primary", className = "", children }) {
  const style = variant === "primary" ? "btn-primary" : "btn-secondary";

  return (
    <a
      href={buildAffiliateUrl(product)}
      target="_blank"
      rel="sponsored nofollow noopener"
      className={`${style} ${className}`}
      data-affiliate="amazon"
      data-product={product.slug}
    >
      {children || "Check Price on Amazon"}
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}
