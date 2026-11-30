import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { PageHero, SectionTitle } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Gill Law Firm in Valley Springs or Tracy, California. Call 209-640-2197 or send us a message.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" image="/images/law-firm-27.jpg" />

      <section className="relative bg-mist">
        <div className="absolute inset-y-0 right-0 hidden w-[8%] bg-gold-soft lg:block" aria-hidden />
        <div className="container-x py-16 md:py-20 lg:pr-[10%]">
          {/* Call / Email cards */}
          <div className="grid gap-8 md:grid-cols-2">
            <div className="bg-white p-10 text-center shadow-[0_8px_30px_rgba(29,61,71,0.08)]">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold text-gold-dark">
                <Phone className="h-7 w-7" aria-hidden strokeWidth={1.5} />
              </span>
              <h2 className="mt-5 font-slab text-xl text-ink">Call Us</h2>
              <p className="mt-3">
                Phone:{" "}
                <a href={site.phoneHref} className="font-semibold text-ink hover:text-gold-dark">
                  {site.phone}
                </a>
              </p>
              <p className="mt-1">Fax: {site.fax}</p>
              {site.hours && <p className="mt-3 text-sm">{site.hours}</p>}
            </div>
            <div className="bg-white p-10 text-center shadow-[0_8px_30px_rgba(29,61,71,0.08)]">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold text-gold-dark">
                <Mail className="h-7 w-7" aria-hidden strokeWidth={1.5} />
              </span>
              <h2 className="mt-5 font-slab text-xl text-ink">Email Us</h2>
              <p className="mt-3">
                <a href={`mailto:${site.email}`} className="break-all font-semibold text-ink hover:text-gold-dark">
                  {site.email}
                </a>
              </p>
              <p className="mt-1 text-sm">Appointments by phone or video are available.</p>
            </div>
          </div>

          {/* Offices with maps (keyless embeds, the old maps were broken) */}
          <div className="mt-16">
            <SectionTitle align="left">Our Offices</SectionTitle>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {site.offices.map((o) => (
                <div key={o.name} className="bg-white shadow-[0_8px_30px_rgba(29,61,71,0.08)]">
                  <iframe
                    title={`Map of ${site.name} ${o.name}`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(o.mapQuery)}&z=15&output=embed`}
                    className="h-64 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="flex gap-4 p-6">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-dark" aria-hidden />
                    <div>
                      <h3 className="font-slab text-lg text-ink">{o.name}</h3>
                      <address className="mt-1 not-italic leading-7">
                        {o.street}
                        <br />
                        {o.city}, {o.region} {o.postal}
                      </address>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="mt-20">
            <h2 className="font-display text-3xl text-ink sm:text-4xl">Send a Message</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
