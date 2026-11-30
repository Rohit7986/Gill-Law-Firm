import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Phone } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import { PageHero, PracticeIcon } from "@/components/ui";
import { practiceAreas } from "@/lib/content";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return practiceAreas.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = practiceAreas.find((p) => p.slug === slug);
  if (!area) return {};
  return {
    title: `${area.title} Attorney in Valley Springs and Tracy, CA`,
    description: area.summary,
    alternates: { canonical: `/practice-areas/${area.slug}` },
  };
}

export default async function PracticeAreaPage({ params }: Props) {
  const { slug } = await params;
  const area = practiceAreas.find((p) => p.slug === slug);
  if (!area) notFound();

  return (
    <>
      <PageHero title={area.title} image="/images/law-firm-27.jpg" />
      <section className="bg-white">
        <div className="container-x grid gap-14 py-20 md:py-24 lg:grid-cols-[1fr_340px]">
          <div>
            <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold text-gold-dark">
              <PracticeIcon name={area.icon} className="h-7 w-7" />
            </span>
            <div className="prose-body mt-8 text-[17px]">
              {area.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <h2 className="mt-10 font-display text-2xl text-ink">How we can help</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {area.covers.map((c) => (
                <li key={c} className="flex items-start gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-gold-dark" aria-hidden />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit space-y-8">
            <div className="bg-navy p-8 text-white">
              <h2 className="font-display text-2xl">Talk to an attorney</h2>
              <p className="mt-3 text-sm leading-6 text-white/75">
                Tell us about your situation and we will explain your options.
              </p>
              <a href={site.phoneHref} className="btn btn-solid mt-6 w-full">
                <Phone className="h-4 w-4" aria-hidden /> {site.phone}
              </a>
              <Link href="/contact" className="btn btn-outline-light mt-3 w-full">
                Send a Message
              </Link>
            </div>
            <nav aria-label="Other practice areas" className="bg-mist p-8">
              <h2 className="font-slab text-lg text-ink">Other Practice Areas</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {practiceAreas
                  .filter((p) => p.slug !== area.slug)
                  .map((p) => (
                    <li key={p.slug}>
                      <Link href={`/practice-areas/${p.slug}`} className="hover:text-gold-dark">
                        {p.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
          </aside>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
