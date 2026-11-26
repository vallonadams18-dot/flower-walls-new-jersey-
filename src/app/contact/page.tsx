import Script from "next/script";
import { pageMeta } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import { LEAD_FORM_PROPS, LEAD_FORM_SCRIPT } from "@/lib/leadForm";

export const metadata = pageMeta({
  title: "Contact & Booking",
  description:
    "Request a quote for flower wall and photo booth rentals in New Jersey. Tell us your date and venue and we'll check availability.",
  path: "/contact/",
});

export default function Contact() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="font-[family-name:var(--font-display)] text-4xl">
        Check your date
      </h1>
      <p className="mt-4 text-lg text-ink/75">
        Tell us the date, the venue and roughly what you have in mind. We reply
        with real availability and a real number.
      </p>

      {/* Check Cherry lead form 8683, embedded so a submitted lead can be
          counted (see src/lib/leadForm.ts). Every "request a quote" button on
          the site links here. */}
      <section id="quote" className="mt-8 scroll-mt-24 rounded-2xl border border-line bg-white p-5 sm:p-8">
        <h2 className="font-[family-name:var(--font-display)] text-2xl">Request a quote</h2>
        <div className="checkcherry__widget__contact-form mt-4" data-props={LEAD_FORM_PROPS} />
        <noscript>
          <p className="mt-4">
            <a className="text-heritage underline underline-offset-4" href={SITE.booking.contactHosted}>
              Open the quote form
            </a>
          </p>
        </noscript>
      </section>
      <Script id="lead-form" strategy="afterInteractive">
        {LEAD_FORM_SCRIPT}
      </Script>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={SITE.booking.collection}
          className="rounded-full border border-heritage/40 px-6 py-3 font-medium hover:bg-white transition-colors"
        >
          Check availability and book online
        </a>
        <a
          href={SITE.booking.contactHosted}
          className="rounded-full px-6 py-3 font-medium text-heritage underline underline-offset-4"
        >
          Form not loading? Open it here
        </a>
      </div>

      {SITE.phone ? (
        <p className="mt-8 text-ink/80">
          Prefer to talk? Call <a className="text-heritage underline underline-offset-4" href={SITE.phoneHref}>{SITE.phone}</a>.
        </p>
      ) : null}
    </article>
  );
}
