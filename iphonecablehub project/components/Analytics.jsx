import Script from "next/script";
import { siteConfig } from "@/lib/site";

/**
 * Google Analytics 4. Renders nothing unless NEXT_PUBLIC_GA_ID is set.
 * Note: if you serve visitors in the EU/UK you may need a consent banner before loading analytics.
 */
export default function Analytics() {
  const id = siteConfig.analyticsId;
  if (!id) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
