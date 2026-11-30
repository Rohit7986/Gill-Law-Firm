import Image from "next/image";
import Link from "next/link";
import { Briefcase, Car, FileText, HeartPulse, ScrollText, Users } from "lucide-react";
import type { PracticeArea } from "@/lib/content";

export function SectionTitle({
  children,
  light = false,
  align = "center",
  as: Tag = "h2",
}: {
  children: React.ReactNode;
  light?: boolean;
  align?: "center" | "left";
  as?: "h1" | "h2";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <Tag
        className={`font-display text-3xl leading-tight sm:text-4xl md:text-[44px] ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {children}
      </Tag>
      <span
        className={`mt-6 block h-[3px] w-16 ${light ? "bg-white" : "bg-gold"} ${
          align === "center" ? "mx-auto" : ""
        }`}
        aria-hidden
      />
    </div>
  );
}

/** Dark photo banner used at the top of inner pages (same look as the original site). */
export function PageHero({
  title,
  subtitle,
  image,
}: {
  title: string;
  subtitle?: string;
  image: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-navy/80" aria-hidden />
      <div className="container-x py-20 text-center sm:py-24">
        <h1 className="font-display text-4xl text-white sm:text-5xl md:text-6xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/85">{subtitle}</p>
        )}
      </div>
    </section>
  );
}

const icons = {
  briefcase: Briefcase,
  users: Users,
  scroll: ScrollText,
  heart: HeartPulse,
  car: Car,
  file: FileText,
};

export function PracticeIcon({ name, className }: { name: PracticeArea["icon"]; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden strokeWidth={1.5} />;
}

export function PracticeCard({ area }: { area: PracticeArea }) {
  return (
    <Link
      href={`/practice-areas/${area.slug}`}
      className="group flex flex-col items-center bg-white px-7 py-10 text-center shadow-[0_8px_30px_rgba(29,61,71,0.08)] transition hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(29,61,71,0.14)]"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold text-gold-dark transition group-hover:bg-gold group-hover:text-ink">
        <PracticeIcon name={area.icon} className="h-7 w-7" />
      </span>
      <h3 className="mt-6 font-slab text-lg text-ink">{area.title}</h3>
      <p className="mt-3 text-sm leading-6">{area.summary}</p>
      <span className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
        Learn more
      </span>
    </Link>
  );
}
