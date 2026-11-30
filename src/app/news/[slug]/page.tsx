import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui";
import { formatDate, getPost, posts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  // Cache Components needs at least one entry; the placeholder slug renders a 404.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "coming-soon" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/news/${post.slug}` },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <PageHero title={post.title} subtitle={`${formatDate(post.date)} · ${post.author}`} image="/images/law-firm-27.jpg" />
      <article className="container-x prose-body max-w-3xl py-20 text-[17px]">
        {post.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <p className="mt-10 text-sm text-body/80">
          This article is general information, not legal advice. Contact us about your specific
          situation.
        </p>
        <Link href="/news" className="btn btn-outline mt-6">
          Back to News
        </Link>
      </article>
    </>
  );
}
