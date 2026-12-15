import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="eyebrow">iPhone cables, chargers and MagSafe</p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            The right cable for your iPhone, picked for you.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-graphite">
            Not sure which cable, charger or MagSafe accessory fits your iPhone? We compare the options and
            give you one clear pick, so you do not waste money.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/accessories" className="btn-primary">
              Find my accessory
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/blog" className="btn-secondary">
              Start with the guides
            </Link>
          </div>
        </div>

        <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-[32px] bg-mist shadow-lift lg:max-w-none">
          <Image
            src="/images/featured-accessories.webp"
            alt="iPhone charging cables and wall chargers arranged on a dark desk"
            fill
            sizes="(min-width: 1024px) 480px, 100vw"
            priority
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
