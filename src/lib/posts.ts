// Blog post types and helpers shared by the site and the build step in
// vite.config.ts, so this file uses no path aliases or runtime dependencies.

export type PostMeta = {
  slug: string;
  title: string;
  /** Optional shorter <title> prefix (before " | Garvata Labs") for SERPs */
  seoTitle?: string;
  description: string;
  /** Optional 145–160 char meta description for SERPs */
  metaDescription?: string;
  /** Optional social / article image path or URL */
  image?: string;
  imageAlt?: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  updated?: string;
  category: string;
  author: string;
  keywords: string[];
  draft: boolean;
  readingMinutes: number;
};

export type Heading = { id: string; text: string };

export type Post = PostMeta & { html: string; headings: Heading[] };

// Newest first; drafts are left out of the site and the build.
export const publishedPosts = (posts: Post[]) =>
  posts
    .filter((post) => !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

const resolveImage = (image: string | undefined, siteUrl: string) =>
  !image
    ? `${siteUrl}/garvata-labs-og.png`
    : /^https?:\/\//.test(image)
      ? image
      : `${siteUrl}${image.startsWith("/") ? "" : "/"}${image}`;

// schema.org BlogPosting for a post's JSON-LD script.
export const postJsonLd = (post: PostMeta, siteUrl: string) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.metaDescription || post.description,
  datePublished: post.date,
  dateModified: post.updated ?? post.date,
  keywords: post.keywords.join(", "),
  articleSection: post.category,
  url: `${siteUrl}/blog/${post.slug}`,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${siteUrl}/blog/${post.slug}`,
  },
  image: resolveImage(post.image, siteUrl),
  author:
    post.author === "Garvata Labs"
      ? { "@type": "Organization", name: post.author, url: `${siteUrl}/` }
      : { "@type": "Person", name: post.author },
  publisher: {
    "@type": "Organization",
    name: "Garvata Labs",
    url: `${siteUrl}/`,
    logo: { "@type": "ImageObject", url: `${siteUrl}/logo.png` },
  },
});

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
