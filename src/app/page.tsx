import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Star } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import { PracticeCard, SectionTitle } from "@/components/ui";
import { practiceAreas, testimonials } from "@/lib/content";
import { formatDate, posts } from "@/lib/posts";
import { site } from "@/lib/site";

export default function HomePage() {
  const latest = posts.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[78vh] items-center overflow-hidden bg-navy">
        <Image
          src="/images/law-firm-18.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/80" aria-hidden />
        <div className="absolute inset-y-0 left-0 -z-10 hidden w-[10%] bg-navy-deep/60 lg:block" aria-hidden />
        <div className="container-x py-24 text-center">
          <Image
            src="/images/logo-square-transparent.png"
            alt=""
            width={512}
            height={512}
            priority
            className="mx-auto mb-4 h-36 w-36 sm:h-44 sm:w-44"
          />
          <h1 className="font-display text-5xl text-white sm:text-6xl md:text-7xl">Gill Law Firm</h1>
          <p className="mt-6 text-sm font-bold uppercase tracking-[0.35em] text-white">
            Justice <span className="text-gold">&middot;</span> Equality{" "}
            <span className="text-gold">&middot;</span> Trust
          </p>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/80">
            California attorneys for civil litigation, family law, probate and trust, personal
            injury, DUI and contract matters.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn btn-solid">
              Open A Case
            </Link>
            <a href={site.phoneHref} className="btn btn-outline-light">
              <Phone className="h-4 w-4" aria-hidden /> {site.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Quote, with the orange side stripe from the original design */}
      <section className="relative bg-white">
        <div className="absolute inset-y-0 right-0 hidden w-[8%] bg-gold-soft lg:block" aria-hidden />
        <div className="container-x py-20 md:py-28">
          <figure className="mx-auto max-w-2xl">
            <blockquote className="border-l-[6px] border-navy pl-6 font-serif text-xl leading-9 text-body sm:text-2xl sm:leading-10">
              &ldquo;Lord, grant that I may be able in argument, accurate in analysis, strict in
              study, candid with clients and honest with adversaries. Sit with me at my desk and
              listen with me to my client&rsquo;s plaints, read with me in my library, and stand
              beside me in court, so that today I shall not, in order to win a point, lose my
              soul.&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">
              St. Thomas More
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Your Justice Is Our Priority */}
      <section className="relative bg-mist">
        <div className="absolute inset-y-0 right-0 hidden w-[8%] bg-gold lg:block" aria-hidden />
        <div className="container-x py-20 md:py-28">
          <SectionTitle>Your Justice Is Our Priority</SectionTitle>
          <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:pr-[8%]">
            <div className="bg-white p-4 shadow-[0_20px_60px_rgba(29,61,71,0.15)] sm:p-6">
              <Image
                src="/images/law-firm-02.jpg"
                alt="Attorney reviewing case documents at a desk"
                width={800}
                height={905}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-auto w-full"
              />
            </div>
            <div className="max-w-md">
              <p className="leading-7">
                At Gill Law Firm we strive to provide quality legal advice and representation to
                our clients. We communicate closely with each client to understand their case and
                position. Only then, through careful research and our years of experience, do we
                build a strategy to best represent you.
              </p>
              <Link href="/contact" className="btn btn-outline mt-8">
                Do You Have a Case?
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Practice areas (new: the old home page never said what the firm does) */}
      <section className="bg-white">
        <div className="container-x py-20 md:py-28">
          <SectionTitle>How We Can Help</SectionTitle>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map((area) => (
              <PracticeCard key={area.slug} area={area} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-mist">
        <div className="container-x py-20 md:py-28">
          <h2 className="font-serif text-3xl text-ink sm:text-4xl">From Our Clients</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {testimonials.map((t) => (
              <figure key={t.name} className="bg-white p-8 shadow-[0_8px_30px_rgba(29,61,71,0.06)]">
                <div className="flex gap-1 text-gold-dark" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-6 w-6 fill-current" aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-6 leading-7">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 font-bold text-ink">{t.name}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-8 text-xs text-body/80">
            Testimonials reflect individual client experiences. Every case is different and these
            statements are not a guarantee, warranty or prediction of the outcome of any matter.
          </p>
        </div>
      </section>

      {/* Recent news, only shown once there are posts */}
      {latest.length > 0 && (
        <section className="bg-white">
          <div className="container-x py-20 md:py-28">
            <SectionTitle>Recent News</SectionTitle>
            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {latest.map((p) => (
                <article key={p.slug} className="border-t-4 border-gold bg-mist p-7">
                  <p className="text-xs uppercase tracking-widest text-body/70">
                    {formatDate(p.date)}
                  </p>
                  <h3 className="mt-3 font-slab text-lg text-ink">
                    <Link href={`/news/${p.slug}`} className="hover:text-gold-dark">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-6">{p.excerpt}</p>
                </article>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link href="/news" className="btn btn-outline">
                Read More
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Offices */}
      <section className={latest.length > 0 ? "bg-mist" : "bg-white"}>
        <div className="container-x py-20 md:py-24">
          <SectionTitle>Our Offices</SectionTitle>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {site.offices.map((o) => (
              <div key={o.name} className="flex gap-5 border border-black/5 bg-white p-8">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-dark">
                  <MapPin className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <h3 className="font-slab text-lg text-ink">{o.name}</h3>
                  <address className="mt-2 not-italic leading-7">
                    {o.street}
                    <br />
                    {o.city}, {o.region} {o.postal}
                  </address>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(o.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-sm font-semibold text-gold-dark hover:underline"
                  >
                    Get directions
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
