import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const blogDirectory = path.join(process.cwd(), "content", "blog");

export const blogCategorySlugs = {
  "USB-C Cables": "usb-c-cables",
  "iPhone Charging": "iphone-charging",
  "MagSafe Accessories": "magsafe-accessories",
};

export function toIsoDate(date) {
  if (!date) return "";
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toISOString().slice(0, 10);
}

export function readBlogPost(slug) {
  const filePath = path.join(blogDirectory, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const file = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(file);
  const readTime = Number.parseInt(String(data.readTime || "").match(/\d+/)?.[0] || "1", 10);

  return {
    data: {
      ...data,
      categorySlug: blogCategorySlugs[data.category] || "buying-guides",
      readTime,
      publishedDateIso: toIsoDate(data.publishedDate),
      updatedDateIso: toIsoDate(data.updatedDate),
    },
    content,
  };
}

export function getAllBlogPosts() {
  if (!fs.existsSync(blogDirectory)) return [];
  return fs
    .readdirSync(blogDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => readBlogPost(file.replace(/\.md$/, "")))
    .filter(Boolean)
    .sort((a, b) => b.data.publishedDateIso.localeCompare(a.data.publishedDateIso));
}

export function splitArticleSections(content) {
  const withoutTitle = content.replace(/^# .+\n+/u, "");
  const faqMatch = withoutTitle.match(/\n## Frequently asked questions\s*\n/iu);
  const sourcesMatch = faqMatch
    ? withoutTitle.match(/\n## Sources\s*\n/iu)
    : null;

  if (!faqMatch) {
    return { main: withoutTitle, faq: [], sources: "" };
  }

  const faqStart = faqMatch.index + faqMatch[0].length;
  const sourcesIndex = sourcesMatch?.index;
  const faqEnd = typeof sourcesIndex === "number" ? sourcesIndex : withoutTitle.length;
  const faqText = withoutTitle.slice(faqStart, faqEnd);
  const sources = typeof sourcesIndex === "number"
    ? withoutTitle.slice(sourcesIndex + sourcesMatch[0].length)
    : "";

  const faq = [];
  const entries = faqText.matchAll(/\*\*([^*]+\?)\*\*\s*\n([^\n]+)/gu);
  for (const entry of entries) {
    faq.push({ question: entry[1].trim(), answer: entry[2].trim() });
  }

  return {
    main: withoutTitle.slice(0, faqMatch.index),
    faq,
    sources,
  };
}
