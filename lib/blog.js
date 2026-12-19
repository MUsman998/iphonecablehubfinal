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
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toISOString().slice(0, 10);
}

function formatPost(data, content) {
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

export function readBlogPost(slug) {
  if (!/^[a-z0-9-]+$/u.test(slug)) return null;
  const filePath = path.join(blogDirectory, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const file = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(file);
  if (data.slug !== slug) return null;
  return formatPost(data, content);
}

export function getAllBlogPosts() {
  if (!fs.existsSync(blogDirectory)) return [];
  return fs
    .readdirSync(blogDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(blogDirectory, file), "utf8"));
      return formatPost(data, content);
    })
    .filter(Boolean)
    .sort((a, b) => {
      const updatedOrder = b.data.updatedDateIso.localeCompare(a.data.updatedDateIso);
      if (updatedOrder) return updatedOrder;
      return b.data.publishedDateIso.localeCompare(a.data.publishedDateIso);
    });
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
