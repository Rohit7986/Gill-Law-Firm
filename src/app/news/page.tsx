import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import { formatDate, posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "News",
  description: "Legal news and updates from Gill Law Firm.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return (
    <>
      <PageHero title="News" image="/images/law-firm-27.jpg" />
      <section className="bg-mist">
        <div className="container-x py-20 md:py-24">
          {posts.length === 0 ? (
            <div className="mx-auto max-w-xl bg-white p-10 text-center">
              <h2 className="font-display text-2xl text-ink">New articles coming soon</h2>
              <p className="mt-4 leading-7">
                We are preparing helpful articles on California law. In the meantime, if you have a
                question about your situation, we are happy to talk.
              </p>
              <Link href="/contact" className="btn btn-solid mt-8">
                Contact Us
              </Link>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <article key={p.slug} className="border-t-4 border-gold bg-white p-7">
                  <p className="text-xs uppercase tracking-widest text-body/70">
                    {formatDate(p.date)} &middot; {p.author}
                  </p>
                  <h2 className="mt-3 font-slab text-xl text-ink">
                    <Link href={`/news/${p.slug}`} className="hover:text-gold-dark">
                      {p.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-6">{p.excerpt}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
