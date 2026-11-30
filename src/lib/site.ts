// Central place for all firm details. Update here and it changes across the site.

export const site = {
  name: "Gill Law Firm",
  legalName: "Gill Law Firm, A Professional Law Corporation",
  tagline: "Justice. Equality. Trust.",
  url: "https://gilllawfirm.net",
  description:
    "Gill Law Firm is a California law corporation serving clients from offices in Valley Springs and Tracy. Civil litigation, family law, probate and trust, personal injury, DUI and contract matters.",
  phone: "209-640-2197",
  phoneHref: "tel:+12096402197",
  fax: "209-772-7201",
  // TODO: switch to a domain email (for example info@gilllawfirm.net) once it is set up
  email: "attorney_gill@yahoo.com",
  // TODO: add real office hours (for example "Mon to Fri, 9:00 AM to 5:00 PM"). Hidden while empty.
  hours: "",
  social: {
    facebook: "https://www.facebook.com/gilllawfirmcalifornia/",
    linkedin: "https://www.linkedin.com/in/kamal-gill-92793326/",
  },
  offices: [
    {
      name: "Valley Springs Office",
      street: "313 Vista Del Lago Drive, Suite B",
      city: "Valley Springs",
      region: "CA",
      postal: "95252",
      mapQuery: "313 Vista Del Lago Drive Suite B, Valley Springs, CA 95252",
    },
    {
      name: "Tracy Office",
      street: "672 W 11th Street",
      city: "Tracy",
      region: "CA",
      postal: "95377",
      mapQuery: "672 W 11th Street, Tracy, CA 95377",
    },
  ],
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact Us" },
];
