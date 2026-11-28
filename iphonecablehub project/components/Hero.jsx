import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Original illustration (no stock or third-party imagery): a phone with a charging cable. */
function HeroArt() {
  return (
    <svg viewBox="0 0 480 480" role="img" aria-label="Illustration of an iPhone with a charging cable" className="h-full w-full">
      <rect width="480" height="480" rx="48" fill="#f5f5f7" />
      <rect x="150" y="60" width="180" height="340" rx="36" fill="#fff" stroke="#1d1d1f" strokeWidth="6" />
      <rect x="212" y="76" width="56" height="14" rx="7" fill="#1d1d1f" />
      <rect x="176" y="120" width="128" height="200" rx="16" fill="#f5f5f7" />
      <path d="M240 160v70m-22-26 22 26 22-26" fill="none" stroke="#1d1d1f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
      <path d="M240 400c0 40 -60 30 -60 60M240 400c0 40 80 20 120 50" fill="none" stroke="#1d1d1f" strokeWidth="8" strokeLinecap="round" />
      <rect x="222" y="392" width="36" height="22" rx="6" fill="#1d1d1f" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="eyebrow">iPhone cables · chargers · MagSafe</p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Find the Right Accessories for Your iPhone.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-graphite">
            Expert guides, honest comparisons, and carefully selected accessories to help you get more from
            your iPhone.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/accessories" className="btn-primary">
              Explore Accessories
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/blog" className="btn-secondary">
              Read Latest Guides
            </Link>
          </div>
        </div>

        <div className="mx-auto aspect-square w-full max-w-md lg:max-w-none">
          <HeroArt />
        </div>
      </div>
    </section>
  );
}
