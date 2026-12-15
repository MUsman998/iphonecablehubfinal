import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "How We Choose iPhone Accessories",
  description: "How iPhoneCableHub researches and selects cables, chargers, MagSafe accessories and power banks.",
  path: "/how-we-choose",
});

export default function HowWeChoosePage() {
  return (
    <article className="container-page max-w-3xl py-16">
      <p className="eyebrow">Our process</p>
      <h1 className="section-title mt-2">How we choose what we recommend</h1>
      <ol className="mt-8 space-y-6">
        {[
          "We start with your iPhone. Every pick lists the iPhone models it works with.",
          "We read expert reviews and compare their results with manufacturer specifications.",
          "We check the safety marks, including MFi, USB-IF, e-marked and Qi2 or MagSafe certification where it applies.",
          "We check the real cost. A cheap cable that fails quickly is not a deal.",
          "We tell you the downsides. Every product has a skip-it-if line.",
          "We update our picks and show the date they were last checked.",
        ].map((text, index) => (
          <li key={text} className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">{index + 1}</span>
            <p className="pt-1 leading-relaxed text-graphite">{text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-10 leading-relaxed text-graphite">Where we have personally used a product, we say so. Where we have not, we say the pick is based on expert reviews.</p>
    </article>
  );
}
