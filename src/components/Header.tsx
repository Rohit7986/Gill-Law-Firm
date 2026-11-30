"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mail, Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50">
      {/* Top contact bar */}
      <div className="hidden bg-navy-deep text-[13px] text-white/80 md:block">
        <div className="container-x flex h-10 items-center justify-between">
          <p>Serving clients from Valley Springs and Tracy, California</p>
          <div className="flex items-center gap-6">
            <a href={site.phoneHref} className="flex items-center gap-2 hover:text-gold">
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-gold">
              <Mail className="h-3.5 w-3.5 text-gold" aria-hidden /> {site.email}
            </a>
          </div>
        </div>
      </div>

      <div
        className={`bg-white transition-shadow duration-300 ${scrolled ? "shadow-[0_2px_18px_rgba(0,0,0,0.08)]" : ""}`}
      >
        <div className="container-x flex h-20 items-center justify-between">
          <Link href="/" aria-label={`${site.name} home`}>
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`text-[15px] font-semibold transition-colors ${
                  isActive(item.href) ? "text-gold-dark" : "text-ink/70 hover:text-gold-dark"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a href={site.phoneHref} className="btn btn-solid !px-5 !py-2.5">
              <Phone className="h-4 w-4" aria-hidden /> Call Now
            </a>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={site.phoneHref}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-ink"
              aria-label={`Call ${site.phone}`}
            >
              <Phone className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="flex h-11 w-11 items-center justify-center text-ink"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t-2 border-gold bg-white lg:hidden">
            <ul className="container-x py-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block py-3 text-base font-semibold ${
                      isActive(item.href) ? "text-gold-dark" : "text-ink/80"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
