import type { BlogCategory, BlogPost, ContentBlock } from "./types";
import { blog1 } from "./posts/what-is-a-restaurant-pos-system";
import { blog2 } from "./posts/restaurant-inventory-management-reduce-food-waste";
import { blog3 } from "./posts/how-to-choose-restaurant-pos-software";
import { blog4 } from "./posts/pos-software-pricing-guide";
import { retailBlog1 } from "./posts/what-is-retail-pos-software";
import { retailBlog2 } from "./posts/retail-inventory-management-software";
import { retailBlog3 } from "./posts/manual-billing-vs-retail-pos-software";
import { retailBlog4 } from "./posts/how-to-choose-retail-pos-software";
import { snookerBlog1 } from "./posts/what-is-snooker-club-management-software";
import { snookerBlog2 } from "./posts/snooker-table-session-management";
import { snookerBlog3 } from "./posts/snooker-club-sales-expense-tracking";
import { snookerQuickStart } from "./posts/snooker-quick-start-guide";
import type { FaqItem } from "@/lib/seo";

/** Published posts only. Add new approved posts here. */
export const blogPosts: BlogPost[] = [
  blog1,
  blog2,
  blog3,
  blog4,
  retailBlog1,
  retailBlog2,
  retailBlog3,
  retailBlog4,
  snookerBlog1,
  snookerBlog2,
  snookerBlog3,
  snookerQuickStart,
];

export function getAllPosts(): BlogPost[] {
  return [...blogPosts].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getPostSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}

/** Categories that have at least one published post, plus All. */
export function getActiveCategories(): Array<"All" | BlogCategory> {
  const present = new Set(blogPosts.map((post) => post.category));
  const ordered: BlogCategory[] = ["Retail POS", "Restaurant POS", "Snooker Club Software", "Inventory", "POS Pricing"];
  return ["All", ...ordered.filter((category) => present.has(category))];
}

export function formatBlogDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "Asia/Karachi",
  }).format(new Date(iso));
}

function blockPlainText(block: ContentBlock): string {
  switch (block.type) {
    case "lesson":
      return [block.lesson.title, ...block.lesson.instructions, block.lesson.outcome, block.lesson.note].filter(Boolean).join(" ");
    case "paragraphs":
      return block.paragraphs.join(" ");
    case "heading":
      return block.text;
    case "callout":
      return `${block.title} ${block.text}`;
    case "ordered-list":
    case "bullet-list":
      return [block.intro, ...block.items, block.outro].filter(Boolean).join(" ");
    case "image":
      return block.alt;
    case "table":
      return [...block.columns, ...block.rows.flat()].join(" ");
    case "jump-links":
    case "link-list":
      return block.items.map((item) => item.label).join(" ");
    case "faq-section":
      return [
        block.heading,
        ...block.items.flatMap((item) => [item.question, item.answer]),
      ].join(" ");
    case "cta":
      return `${block.title} ${block.body}`;
    default:
      return "";
  }
}

export function estimateReadTime(content: ContentBlock[]): string {
  const words = content
    .map(blockPlainText)
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

export function getPostFaqItems(post: BlogPost): FaqItem[] {
  const items: FaqItem[] = [];
  for (const block of post.content) {
    if (block.type === "faq-section") {
      for (const item of block.items) {
        items.push({ q: item.question, a: item.answer });
      }
    }
  }
  return items;
}

/** Absolute URL for a post's featured image (site path or remote image URL). */
export function blogImageUrl(post: BlogPost, siteUrl: string): string {
  return /^https?:\/\//.test(post.featuredImage) ? post.featuredImage : `${siteUrl}${post.featuredImage}`;
}

export function blogPostingJsonLd(post: BlogPost, siteUrl: string) {
  const url = `${siteUrl}${post.canonicalPath}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: [blogImageUrl(post, siteUrl)],
    datePublished: post.publishedAt,
    dateModified: post.modifiedAt,
    author: {
      "@type": "Organization",
      name: post.author,
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "DigiNizam",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/dn-mark.png`,
        width: 512,
        height: 512,
      },
    },
    inLanguage: "en",
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#software` },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}

export function blogBreadcrumbJsonLd(post: BlogPost, siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${siteUrl}${post.canonicalPath}`,
      },
    ],
  };
}

export type { BlogPost, BlogCategory, ContentBlock };
