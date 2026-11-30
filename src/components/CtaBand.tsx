import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";

/** "Let's Work Together" banner with the handshake photo, as on the original site. */
export default function CtaBand() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image src="/images/law-firm-12.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-navy/75" aria-hidden />
      <div className="container-x flex flex-col items-center justify-center gap-8 py-16 text-center md:flex-row md:text-left">
        <div>
          <h2 className="font-display text-3xl text-white sm:text-4xl md:text-5xl">
            Let&rsquo;s Work Together
          </h2>
          <p className="mt-3 text-white/75">Tell us about your situation and we will explain your options.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="btn btn-outline-light">
            Get In Touch
          </Link>
          <a href={site.phoneHref} className="btn btn-solid">
            <Phone className="h-4 w-4" aria-hidden /> {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
