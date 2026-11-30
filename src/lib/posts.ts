export type Post = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  author: string;
  excerpt: string;
  body: string[]; // one entry per paragraph
};

// Add firm-written articles here, newest first. While this list is empty the
// News page shows a "coming soon" message and the home page hides the news block.
// Old 2018 to 2020 reposted news articles were intentionally not carried over.
export const posts: Post[] = [];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(d: string) {
  return new Date(d + "T12:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
