"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { src: "/images/cable-slide-1.jpg", alt: "QZIIW USB-C cable product photo, slide 1" },
  { src: "/images/cable-slide-2.jpg", alt: "QZIIW USB-C cable product photo, slide 2" },
  { src: "/images/cable-slide-3.jpg", alt: "QZIIW USB-C cable product photo, slide 3" },
];

const amazonUrl = "https://link.amazon/B0hAJp4MS";

export default function BestCables() {
  const [compatibility, setCompatibility] = useState("usb-c");
  const [slide, setSlide] = useState(0);
  const [failedSlides, setFailedSlides] = useState([]);

  function showSlide(nextSlide) {
    setSlide((nextSlide + slides.length) % slides.length);
  }

  return (
    <section id="best-cables" className="container-page py-16 sm:py-20" aria-labelledby="best-cables-title">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow">Find the right connector</p>
        <h2 id="best-cables-title" className="section-title mt-2">Best Cables</h2>
        <p className="mt-4 text-graphite">
          iPhone 15 to 17 use USB-C. iPhone 12 to 14 use Lightning. Choose your iPhone generation to see the matching pick.
        </p>
      </div>

      <div className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-2" role="group" aria-label="Filter cables by iPhone compatibility">
        <button
          type="button"
          onClick={() => setCompatibility("usb-c")}
          aria-pressed={compatibility === "usb-c"}
          className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition-colors ${
            compatibility === "usb-c" ? "border-accent bg-accent text-white" : "border-line bg-white text-ink hover:bg-mist"
          }`}
        >
          iPhone 15 to 17 Series (USB-C)
        </button>
        <button
          type="button"
          onClick={() => setCompatibility("lightning")}
          aria-pressed={compatibility === "lightning"}
          className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition-colors ${
            compatibility === "lightning" ? "border-accent bg-accent text-white" : "border-line bg-white text-ink hover:bg-mist"
          }`}
        >
          iPhone 12 to 14 Series (Lightning)
        </button>
      </div>

      {compatibility === "usb-c" ? (
        <article className="mx-auto mt-8 grid max-w-5xl overflow-hidden rounded-3xl border border-line/70 bg-white shadow-soft lg:grid-cols-[0.95fr_1.05fr]">
          <div className="p-5 sm:p-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mist" aria-roledescription="carousel" aria-label="QZIIW cable product images">
              <div
                className="flex h-full w-[300%] transition-transform duration-500 ease-out motion-reduce:transition-none"
                style={{ transform: `translateX(-${(slide * 100) / slides.length}%)` }}
              >
                {slides.map((item, index) => (
                  <div key={item.src} className="relative flex h-full w-1/3 flex-none items-center justify-center">
                    {!failedSlides.includes(index) ? (
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(min-width: 1024px) 480px, 100vw"
                        className="object-contain p-4"
                        unoptimized
                        onError={() => setFailedSlides((current) => [...current, index])}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-5 text-center text-graphite">
                        <span className="text-sm font-semibold text-ink">Product image placeholder</span>
                        <span className="text-xs">Add your image at public{item.src}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => showSlide(slide - 1)}
                aria-label="Previous product image"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink shadow-soft hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => showSlide(slide + 1)}
                aria-label="Next product image"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink shadow-soft hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-white/90 px-3 py-2" aria-label={`Image ${slide + 1} of ${slides.length}`}>
                {slides.map((item, index) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => showSlide(index)}
                    aria-label={`Show product image ${index + 1}`}
                    aria-current={slide === index ? "true" : undefined}
                    className={`h-2.5 w-2.5 rounded-full transition-colors ${slide === index ? "bg-accent" : "bg-graphite/40 hover:bg-graphite/70"}`}
                  />
                ))}
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-graphite">Image {slide + 1} of {slides.length}</p>
          </div>

          <div className="flex flex-col p-6 pt-2 sm:p-8 lg:pl-3">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900">Amazon&apos;s Choice</span>
              <span className="rounded-full bg-mist px-3 py-1.5 text-xs font-semibold text-ink">4.6★ (3,649+ Reviews)</span>
            </div>
            <span className="mt-4 inline-flex w-fit rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800">
              iPhone 15 / 16 / 17 Series (USB-C)
            </span>
            <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-ink">
              QZIIW 240W USB-C to USB-C Fast Charging Cable (3-Pack: 3FT, 6FT &amp; 10FT)
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-graphite">
              Upgrade your everyday charging setup with this high-output 240W USB-C cable 3-pack, engineered for the iPhone 15, 16, and 17 lineup. Featuring an intelligent E-Marker chip for safe, regulated power delivery, reinforced aluminum alloy connectors, and three versatile lengths (3FT, 6FT, and 10FT), it effortlessly powers everything from your iPhone and iPad Pro to a MacBook—while supporting 480Mbps data syncing.
            </p>

            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink/90">
              {[
                "Up to 240W (48V/5A) PD 3.1 ultra-fast charging support",
                "Built-in E-Marker smart chip protects against overheating and overcharging",
                "Convenient 3-pack combo (3FT desk, 6FT everyday, 10FT bedside/travel)",
                "Durable aluminum alloy housings with 480Mbps data transfer",
                "Color: Classic White | 18-Month Manufacturer Warranty",
              ].map((highlight) => (
                <li key={highlight} className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <a
                href={amazonUrl}
                target="_blank"
                rel="nofollow sponsored noopener"
                className="btn-primary w-full sm:w-auto"
              >
                Check Latest Price on Amazon
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="mt-3 text-xs leading-relaxed text-graphite">
                As an Amazon Associate, we may earn from qualifying purchases at no extra cost to you. Check the listing for current price and specifications.
              </p>
            </div>
          </div>
        </article>
      ) : (
        <div className="mx-auto mt-8 max-w-5xl rounded-3xl border border-dashed border-line bg-mist p-8 text-center">
          <span className="inline-flex rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink">
            iPhone 12 to 14 Series (Lightning)
          </span>
          <h3 className="mt-4 text-xl font-semibold text-ink">Lightning cable pick coming next</h3>
          <p className="mt-2 text-sm text-graphite">This section is ready for the iPhone 12 to 14 recommendation.</p>
        </div>
      )}
    </section>
  );
}

/*
Duplicate card template for the next pick (iPhone 12 to 14 Series / Lightning):
Copy the product article above and replace its title, compatibility tag, slider images,
description, highlights, and Amazon link. Keep the CTA attributes:
target="_blank" rel="nofollow sponsored noopener".
*/
