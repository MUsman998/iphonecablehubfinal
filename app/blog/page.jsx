import { buildMetadata } from "@/lib/seo";
import BlogCard from "@/components/BlogCard";
import { getAllBlogPosts } from "@/lib/blog";

export const metadata = buildMetadata({
  title: "iPhone Charging Guides & Tips",
  description: "Plain-English guides on iPhone charging, USB-C cables, MagSafe and fixing common charging problems.",
  path: "/blog",
});

export default function BlogPage() {
  const guides = getAllBlogPosts().map(({ data }) => ({
    slug: data.slug,
    title: data.title,
    excerpt: data.excerpt,
    category: data.categorySlug,
    categoryName: data.category,
    updatedDate: data.updatedDateIso,
    readingTime: data.readTime,
  }));
  guides.push({
    slug: "fix-slow-iphone-charging",
    title: "Fix slow iPhone charging",
    excerpt: "Check the cable, wall adapter, socket and charging temperature.",
    category: "iphone-troubleshooting",
    categoryName: "iPhone Troubleshooting",
  });

  return (
    <section className="container-page py-16">
      <p className="eyebrow">Guides</p>
      <h1 className="section-title mt-2">iPhone Charging Guides & Tips</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-graphite">Plain-English answers for cables, chargers and wireless charging.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {guides.map((post) => <BlogCard key={post.slug} post={post} />)}
      </div>
    </section>
  );
}
