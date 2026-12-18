"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowDown, ArrowRight, Menu, Search, X } from "lucide-react";
import Logo from "@/components/Logo";
import SearchBar from "@/components/SearchBar";

const shopLinks = [
  { label: "All accessories", detail: "Browse every researched pick", href: "/accessories" },
  { label: "iPhone cables", detail: "USB-C and Lightning", href: "/iphone-cables" },
  { label: "Chargers", detail: "Wall adapters and multi-port", href: "/shop?category=iphone-chargers" },
  { label: "MagSafe & Qi2", detail: "Magnetic charging, made clear", href: "/magsafe-accessories" },
  { label: "Power banks", detail: "Power for wherever you go", href: "/shop?category=power-banks" },
];

const guideLinks = [
  { label: "All guides", detail: "Straightforward answers, all in one place", href: "/blog" },
  { label: "USB-C or Lightning?", detail: "Find the right connector", href: "/blog/usb-c-or-lightning" },
  { label: "iPhone fast charging", detail: "Understand watts and charging speed", href: "/blog/iphone-fast-charging-wattage" },
  { label: "MagSafe vs Qi2", detail: "Compare wireless charging options", href: "/blog/magsafe-vs-qi2" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Close panels whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Escape closes panels; lock page scroll while the mobile menu is open.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-ink text-white">
        <div className="container-page flex min-h-9 items-center justify-center gap-2 text-center text-[11px] font-medium tracking-wide sm:text-xs">
          <span>Good charging starts with the right fit.</span>
          <Link href="/accessories" className="inline-flex items-center gap-1 text-white/75 transition-colors hover:text-white">
            Find your setup <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="border-b border-line/60 bg-white/95 backdrop-blur-md">
        <div className="container-page flex h-[68px] items-center justify-between gap-4">
          <Link href="/" aria-label="iPhoneCableHub home" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden h-full lg:block">
            <ul className="flex h-full items-center gap-1">
              {[
                { label: "Shop", key: "shop", links: shopLinks },
                { label: "Guides", key: "guides", links: guideLinks },
              ].map((item) => (
                <li
                  key={item.key}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => setActiveDropdown(item.key)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={activeDropdown === item.key}
                    aria-controls={`nav-${item.key}`}
                    onFocus={() => setActiveDropdown(item.key)}
                    onClick={() => setActiveDropdown(item.key)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      activeDropdown === item.key ? "bg-mist text-ink" : "text-graphite hover:text-ink"
                    }`}
                  >
                    {item.label}
                    <ArrowDown className={`h-3.5 w-3.5 transition-transform ${activeDropdown === item.key ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                  {activeDropdown === item.key && (
                    <div
                      id={`nav-${item.key}`}
                      className="nav-dropdown absolute left-1/2 top-[calc(100%-1px)] w-[min(90vw,540px)] -translate-x-1/2 rounded-b-2xl border border-line/70 bg-white p-3 shadow-lift"
                    >
                      <div className="grid gap-1 sm:grid-cols-2">
                        {item.links.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            className="group rounded-xl px-4 py-3 transition-colors hover:bg-mist"
                          >
                            <span className="block text-sm font-semibold text-ink">{link.label}</span>
                            <span className="mt-1 block text-xs text-graphite">{link.detail}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ))}
              <li>
                <Link href="/about" className="rounded-full px-4 py-2 text-sm font-medium text-graphite transition-colors hover:text-ink">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="rounded-full px-4 py-2 text-sm font-medium text-graphite transition-colors hover:text-ink">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((v) => !v);
              setMenuOpen(false);
              setActiveDropdown(null);
            }}
            aria-expanded={searchOpen}
            aria-controls="header-search"
            aria-label={searchOpen ? "Close search" : "Open search"}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-mist"
          >
            {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setMenuOpen((v) => !v);
              setSearchOpen(false);
              setActiveDropdown(null);
            }}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-mist lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <Link href="/shop" className="btn btn-compact hidden sm:inline-flex">
            Shop picks
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          </div>
        </div>
      </div>

      {searchOpen && (
        <div id="header-search" className="border-t border-line/70 bg-white">
          <div className="container-page py-4">
            <SearchBar autoFocus onDone={() => setSearchOpen(false)} className="mx-auto max-w-2xl" />
          </div>
        </div>
      )}

      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[104px] overflow-y-auto border-t border-line/70 bg-white lg:hidden"
        >
          <nav aria-label="Mobile" className="container-page py-5">
            <Link href="/shop" className="mb-5 flex items-center justify-between rounded-2xl bg-ink px-5 py-4 text-base font-semibold text-white">
              Shop our top picks <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div className="divide-y divide-line/70">
              {[
                { title: "Shop accessories", links: shopLinks },
                { title: "Charging guides", links: guideLinks },
              ].map((section) => (
                <details key={section.title} className="group py-4" open={section.title === "Shop accessories"}>
                  <summary className="flex cursor-pointer list-none items-center justify-between py-1 text-lg font-semibold tracking-tight text-ink">
                    {section.title}
                    <ArrowDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <ul className="mt-2 grid gap-1 pb-1">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="block rounded-xl py-3 pl-3 transition-colors hover:bg-mist">
                          <span className="block text-sm font-medium text-ink">{link.label}</span>
                          <span className="mt-0.5 block text-xs text-graphite">{link.detail}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
              <div className="grid grid-cols-2 gap-4 py-5">
                <Link href="/about" className="text-lg font-semibold text-ink">About us</Link>
                <Link href="/contact" className="text-lg font-semibold text-ink">Contact</Link>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
