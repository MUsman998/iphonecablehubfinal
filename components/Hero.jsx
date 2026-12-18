import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero-panel overflow-hidden bg-ink text-white">
      <div className="container-page grid items-center gap-8 py-10 sm:gap-10 sm:py-16 lg:min-h-[670px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:py-12">
        <div className="max-w-2xl lg:py-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85 backdrop-blur-sm">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            A clearer way to charge
          </p>
          <h1 className="mt-6 max-w-none text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[0.99] tracking-[-0.055em] sm:mt-7">
            Power your iPhone.
            <span className="mt-2 block text-white/70">Lose the guesswork.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-white/75 sm:mt-6 sm:text-lg sm:leading-8">
            Find the cable, charger or MagSafe setup that fits your iPhone. Clear advice, carefully
            researched picks, and no spec-sheet rabbit holes.
          </p>
          <div className="mt-7 flex flex-col gap-2 sm:mt-9 sm:flex-row sm:gap-3">
            <Link href="/shop" className="btn btn-white">
              Explore our top picks
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/iphone-cables" className="btn border border-white/40 bg-white/5 text-white hover:bg-white/15">
              Find your cable
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-white/70 sm:mt-12 sm:text-sm">
            <span>For iPhone 12 through 17</span>
            <span className="hidden h-1 w-1 rounded-full bg-white/50 sm:block" aria-hidden="true" />
            <span>Independent recommendations</span>
          </div>
        </div>
        <div className="relative mx-auto aspect-[1.5] w-full max-w-[700px] overflow-hidden rounded-[1.75rem] bg-[#2c2d30] shadow-lift sm:aspect-[1.4] lg:my-10 lg:aspect-[1.25] lg:max-w-none">
          <Image
            src="/images/featured-accessories.webp"
            alt="A considered collection of charging cables and compact power adapters"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/5" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-2xl border border-white/20 bg-black/35 px-4 py-3 text-white backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-5">
            <span className="text-xs font-medium sm:text-sm">The essentials, thoughtfully chosen.</span>
            <span className="shrink-0 rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-ink">
              iPhone 12–17
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
