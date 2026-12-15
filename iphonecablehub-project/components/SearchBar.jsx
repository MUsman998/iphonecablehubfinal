"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

/** Site search. Sends the visitor to /shop?q=... where products are filtered server-side. */
export default function SearchBar({ className = "", autoFocus = false, onDone }) {
  const router = useRouter();
  const id = useId();
  const [query, setQuery] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const term = query.trim();
    if (!term) return;
    router.push(`/shop?q=${encodeURIComponent(term)}`);
    onDone?.();
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={className}>
      <label htmlFor={id} className="sr-only">
        Search accessories
      </label>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite"
          aria-hidden="true"
        />
        <input
          id={id}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus={autoFocus}
          placeholder="Search cables, chargers, MagSafe…"
          autoComplete="off"
          className="w-full rounded-full border border-line bg-mist py-3 pl-11 pr-4 text-sm text-ink placeholder:text-graphite focus:border-ink focus:bg-white focus:outline-none"
        />
      </div>
    </form>
  );
}
