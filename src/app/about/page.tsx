import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import { LinkedinIcon } from "@/components/SocialIcons";
import { PageHero, PracticeCard, SectionTitle } from "@/components/ui";
import { practiceAreas, team, whyChooseUs } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the attorneys of Gill Law Firm, Kamalpreet Kaur Gill and Anthony Albert Ferrigno, and learn why California clients choose us.",
  alternates: { canonical: "/about" },
};

function initials(name: string) {
  return name
    .split(" ")
    .filter((_, i, a) => i === 0 || i === a.length - 1)
    .map((w) => w[0])
    .join("");
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="At Gill Law Firm we strive to provide quality legal advice and representation to our clients."
        image="/images/law-firm-30.jpg"
      />

      <section className="bg-mist">
        <div className="container-x py-20 md:py-28">
          <SectionTitle>Our Practice</SectionTitle>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map((area) => (
              <PracticeCard key={area.slug} area={area} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-x py-20 md:py-28">
          <SectionTitle>Our Team</SectionTitle>
          <div className="mt-14 grid gap-14 md:grid-cols-2">
            {team.map((m) => (
              <article key={m.name}>
                <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden bg-navy">
                  {m.image ? (
                    <Image
                      src={m.image}
                      alt={`Portrait of ${m.name}`}
                      fill
                      sizes="320px"
                      className="object-cover object-top"
                    />
                  ) : (
                    // Monogram until a real photo is available (replaces the old "Coming Soon" image)
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="font-display text-7xl text-gold">{initials(m.name)}</span>
                    </div>
                  )}
                </div>
                <h3 className="mt-6 font-slab text-xl text-ink">{m.name}</h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-gold-dark">
                  {m.role}
                </p>
                <div className="prose-body mt-4 text-[15px]">
                  {m.bio.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {m.linkedin && (
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold-dark"
                  >
                    <LinkedinIcon className="h-4 w-4" /> LinkedIn
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="relative min-h-[360px]">
          <Image
            src="/images/law-firm-14.jpg"
            alt="Lawyer checking his phone between appointments"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="bg-gold px-6 py-20 sm:px-14 lg:py-24">
          <SectionTitle light align="left">
            Why Choose Us
          </SectionTitle>
          <div className="mt-10 space-y-9">
            {whyChooseUs.map((w) => (
              <div key={w.title}>
                <h3 className="font-slab text-xl text-ink">{w.title}</h3>
                <p className="mt-2 leading-7 text-ink/80">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
