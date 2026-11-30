import Link from "next/link";
import { Mail, MapPin, Phone, Printer } from "lucide-react";
import { nav, site } from "@/lib/site";
import { practiceAreas } from "@/lib/content";
import Logo from "./Logo";
import Year from "./Year";
import { FacebookIcon, LinkedinIcon } from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white/70">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-5 text-sm leading-6">
            Quality legal advice and representation for individuals, families and businesses across
            California.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Gill Law Firm on Facebook"
              className="flex h-9 w-9 items-center justify-center bg-white/10 hover:bg-gold hover:text-ink"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kamalpreet Kaur Gill on LinkedIn"
              className="flex h-9 w-9 items-center justify-center bg-white/10 hover:bg-gold hover:text-ink"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-display text-lg text-white">Practice Areas</h2>
          <ul className="mt-5 space-y-2 text-sm">
            {practiceAreas.map((p) => (
              <li key={p.slug}>
                <Link href={`/practice-areas/${p.slug}`} className="hover:text-gold">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg text-white">Offices</h2>
          <ul className="mt-5 space-y-4 text-sm">
            {site.offices.map((o) => (
              <li key={o.name} className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <address className="not-italic leading-6">
                  <span className="font-semibold text-white">{o.name}</span>
                  <br />
                  {o.street}
                  <br />
                  {o.city}, {o.region} {o.postal}
                </address>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg text-white">Contact</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex gap-3">
              <Phone className="h-4 w-4 text-gold" aria-hidden />
              <a href={site.phoneHref} className="hover:text-gold">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Printer className="h-4 w-4 text-gold" aria-hidden />
              <span>Fax: {site.fax}</span>
            </li>
            <li className="flex gap-3">
              <Mail className="h-4 w-4 text-gold" aria-hidden />
              <a href={`mailto:${site.email}`} className="break-all hover:text-gold">
                {site.email}
              </a>
            </li>
          </ul>
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {nav.slice(1).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 text-xs leading-5 text-white/50">
          <p>
            Attorney Advertising. The information on this website is for general information only
            and is not legal advice. Contacting us through this website does not create an
            attorney-client relationship. Past results do not guarantee a similar outcome.{" "}
            <Link href="/disclaimer" className="underline hover:text-gold">
              Read the full disclaimer
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row">
            <p>
              &copy; <Year /> {site.legalName}. All rights reserved.
            </p>
            <p>
              Powered by{" "}
              <a href="https://itsinc.ca" target="_blank" rel="noopener" className="hover:text-gold">
                Impeccable Tech Solutions
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
