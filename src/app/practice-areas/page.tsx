import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import { PageHero, PracticeCard } from "@/components/ui";
import { practiceAreas } from "@/lib/content";

export const metadata: Metadata = {
  title: "Practice Areas",
  description:
    "Civil litigation, family law, probate and trust, personal injury and wrongful death, DUI defense and breach of contract. Offices in Valley Springs and Tracy, CA.",
  alternates: { canonical: "/practice-areas" },
};

export default function PracticeAreasPage() {
  return (
    <>
      <PageHero
        title="Practice Areas"
        subtitle="Experienced help across the legal matters that affect individuals, families and businesses in California."
        image="/images/law-firm-27.jpg"
      />
      <section className="bg-mist">
        <div className="container-x grid gap-8 py-20 sm:grid-cols-2 md:py-28 lg:grid-cols-3">
          {practiceAreas.map((area) => (
            <PracticeCard key={area.slug} area={area} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
