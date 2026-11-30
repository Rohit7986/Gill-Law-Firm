import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Legal disclaimer for the Gill Law Firm website.",
  alternates: { canonical: "/disclaimer" },
};

// Standard website disclaimer. Have the firm's attorney review this wording before launch.
export default function DisclaimerPage() {
  return (
    <>
      <PageHero title="Disclaimer" image="/images/law-firm-27.jpg" />
      <section className="container-x prose-body max-w-3xl py-20 text-[16px]">
        <p>
          This website is maintained by {site.legalName} and may be considered attorney
          advertising. The information on this website is provided for general information only and
          is not legal advice. You should not act or rely on any information on this website
          without seeking the advice of a qualified attorney about your specific situation.
        </p>
        <p>
          Using this website, or contacting the firm through it by email, phone or the contact form,
          does not create an attorney-client relationship. An attorney-client relationship is only
          formed after the firm has agreed to represent you, usually in a signed written agreement.
          Please do not send confidential or time-sensitive information until such a relationship
          exists.
        </p>
        <p>
          Client testimonials describe individual experiences. Every case is different, and past
          results do not guarantee, warrant or predict a similar outcome in any future matter.
        </p>
        <p>
          The attorneys of {site.name} are licensed to practice law in California. This website is
          not intended to solicit clients in any jurisdiction where the firm&rsquo;s attorneys are
          not authorized to practice.
        </p>
      </section>
    </>
  );
}
