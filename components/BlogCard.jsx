import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { getBlogCategory } from "@/data/categories";
import { formatDate } from "@/lib/format";

/**
 * post: { slug, title, excerpt, category, date, readingTime, image?, draft? }
 * `draft: true` shows an "Editorial draft" badge (used until an article is fact-checked).
 */
export default function BlogCard({ post }) {
  const category = getBlogCategory(post.category);
  const categoryName = post.categoryName || category?.name || "Guide";
  const href = `/blog/${post.slug}`;
  const date = post.updatedDate || post.date;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line/70 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/9] bg-mist">
        {post.image?.src ? (
          <Image
            src={post.image.src}
            alt={post.image.alt || post.title}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <span className="flex h-full items-end p-5">
            <span className="eyebrow">{categoryName}</span>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="eyebrow">{categoryName}</span>
          {post.draft && (
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
              Editorial draft
            </span>
          )}
        </div>
        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-ink">
          <Link href={href} className="hover:underline hover:underline-offset-4">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-graphite">{post.excerpt}</p>
        <p className="mt-5 flex items-center gap-3 text-xs text-graphite">
          {date && <time dateTime={date}>Updated {formatDate(date)}</time>}
          {post.readingTime && (
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.readingTime} min read
            </span>
          )}
        </p>
      </div>
    </article>
  );
}
