import Link from "next/link";
import { Clock } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import JsonLd from "@/components/JsonLd";
import { getAllBlogPosts, readBlogPost, splitArticleSections } from "@/lib/blog";
import { formatDate } from "@/lib/format";
import { articleSchema, buildMetadata } from "@/lib/seo";

export function generateMetadata({ params }) {
  const post = readBlogPost(params.slug);
  if (!post) {
    return buildMetadata({
      title: "iPhone Charging Guide",
      description: "A plain-English iPhone charging guide.",
      path: `/blog/${params.slug}`,
    });
  }

  return buildMetadata({
    title: post.data.metaTitle,
    description: post.data.metaDescription,
    path: `/blog/${params.slug}`,
    type: "article",
    publishedTime: post.data.publishedDateIso,
    modifiedTime: post.data.updatedDateIso,
  });
}

export function generateStaticParams() {
  return [
    ...getAllBlogPosts().map(({ data }) => ({ slug: data.slug })),
    { slug: "fix-slow-iphone-charging" },
  ];
}

export default function GuidePage({ params }) {
  const post = readBlogPost(params.slug);
  if (!post) {
    if (params.slug === "fix-slow-iphone-charging") {
      return (
        <article className="container-page max-w-3xl py-16">
          <p className="eyebrow">Charging Troubleshooting</p>
          <h1 className="section-title mt-2">Fix slow iPhone charging</h1>
          <p className="mt-5 text-lg leading-relaxed text-graphite">Check the cable, wall adapter, socket and charging temperature.</p>
        </article>
      );
    }
    return null;
  }

  const { data, content } = post;
  const sections = splitArticleSections(content);
  const article = articleSchema({
    title: data.metaTitle,
    description: data.metaDescription,
    path: `/blog/${data.slug}`,
    datePublished: data.publishedDateIso,
    dateModified: data.updatedDateIso,
  });
  const faqSchema = sections.faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: sections.faq.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      }
    : null;

  const markdownComponents = {
    a: ({ href, children }) => {
      if (href?.startsWith("/")) {
        return <Link href={href} className="markdown-link">{children}</Link>;
      }
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="markdown-link">
          {children}
        </a>
      );
    },
    table: ({ children }) => (
      <div className="markdown-table-wrap">
        <table>{children}</table>
      </div>
    ),
  };

  return (
    <>
      <JsonLd data={article} />
      {faqSchema && <JsonLd data={faqSchema} />}
      <article className="container-page max-w-3xl py-16">
        <p className="eyebrow">{data.category}</p>
        <h1 className="section-title mt-3">{data.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-graphite">{data.excerpt}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-graphite">
          <time dateTime={data.updatedDateIso}>Updated {formatDate(data.updatedDateIso)}</time>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {data.readTime} min read
          </span>
        </div>

        <div className="markdown-body mt-10">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {sections.main}
          </ReactMarkdown>
        </div>

        {sections.faq.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">Frequently asked questions</h2>
            <div className="mt-5 divide-y divide-line/70 rounded-3xl border border-line/70 bg-white">
              {sections.faq.map(({ question, answer }) => (
                <div key={question} className="p-6">
                  <h3 className="text-base font-semibold text-ink">{question}</h3>
                  <p className="mt-2 text-sm leading-7 text-graphite">{answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {sections.sources && (
          <section className="mt-12 rounded-3xl bg-mist p-6 sm:p-7">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">Sources</h2>
            <div className="markdown-body mt-4">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {sections.sources}
              </ReactMarkdown>
            </div>
          </section>
        )}

        <Link href="/blog" className="text-link mt-10">
          Back to all guides
        </Link>
      </article>
    </>
  );
}
