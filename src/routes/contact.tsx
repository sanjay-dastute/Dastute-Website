import { TrustLink } from "@/components/Credentials";
import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import {
  buildBreadcrumbJsonLd,
  buildLocalBusinessJsonLd,
  buildStandardPageHead,
} from "@/lib/seo";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm, ResponseFlow } from "@/components/ContactSections";
import { SplitWords } from "@/components/motion";

// NOTE: Form submissions are sent to info@dastute.co.uk via FormSubmit (src/lib/useFormSubmit.ts)

export const Route = createFileRoute("/contact")({
  head: () => ({
    ...buildStandardPageHead({
      title: "Contact Dastute Technologies | London · India · Singapore",
      description:
        "Contact Dastute Technologies. London office: 128 City Road, EC1V 2NX. Call +44 7423 021644 or email contact@dastute.co.uk. We reply within 1 business day.",
      path: "/contact",
      ogDescription:
        "Contact our London office and global delivery teams in India and Singapore. We respond to all enquiries within one business day.",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildLocalBusinessJsonLd({
            path: "/contact",
            name: "Dastute Technologies Limited",
            description: "Contact page for Dastute Technologies Limited",
            streetAddress: "128 City Road",
            city: "London",
            postalCode: "EC1V 2NX",
            countryCode: "GB",
            telephone: "+44-7423021644",
            email: "contact@dastute.co.uk",
            openingHours: "Mo-Fr 09:00-18:00",
            latitude: 51.5258,
            longitude: -0.0877,
          }),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="section-hero-dark">
        <div className="relative px-6 py-20 md:py-28 max-w-7xl mx-auto grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-400 block mb-6">
              / Contact
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[0.95] text-white mb-8">
              <SplitWords text="Let's talk about your" />{" "}
              <SplitWords
                className="text-gradient-primary"
                text="technology challenges."
                delay={0.3}
              />
            </h1>
            <p className="max-w-2xl text-lg text-slate-300 leading-relaxed mb-10">
              Whether you need a consultation, project estimate, or a technology
              audit, our team is ready to help. We respond to every enquiry
              within one business day.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="mailto:contact@dastute.co.uk" className="ct-pill">
                <Mail className="h-4 w-4" aria-hidden="true" />{" "}
                contact@dastute.co.uk
              </a>
              <a className="ct-pill" href="https://wa.me/447423021644">WhatsApp us ↗</a>
              <a href="tel:+447423021644" className="ct-pill">
                <Phone className="h-4 w-4" aria-hidden="true" /> +44 7423 021644
              </a>
            </div>
          </div>
          <div className="hero-visual mx-auto w-full max-w-md">
            <ResponseFlow />
          </div>
        </div>
      </section>

      {/* Form */}
      <section
        id="enquiry"
        className="section-gradient px-6 py-20 md:py-28 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <aside className="order-last lg:order-first space-y-4 lg:sticky lg:top-28">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-blue-600">
              / Direct lines
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              Prefer to talk directly?
            </h2>
            <a href="mailto:contact@dastute.co.uk" className="ct-line">
              <span className="ct-line-icon">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="ct-line-k">Email</span>
                <span className="ct-line-v">contact@dastute.co.uk</span>
              </span>
            </a>
            <a href="tel:+447423021644" className="ct-line">
              <span className="ct-line-icon">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="ct-line-k">UK Office</span>
                <span className="ct-line-v">+44 7423 021644</span>
              </span>
            </a>
            <div className="ct-line">
              <span className="ct-line-icon">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <address className="not-italic">
                <span className="ct-line-k">London office</span>
                <span className="ct-line-v">
                  Dastute Technologies Limited
                  <br />
                  128 City Road, London EC1V 2NX, United Kingdom
                </span>
              </address>
            </div>
            <div className="ct-line">
              <span className="ct-line-icon">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="ct-line-k">Hours</span>
                <span className="ct-line-v">
                  Mon - Fri · 09:00 - 18:00 (Local Office Time)
                </span>
              </span>
            </div>
          <TrustLink />
          </aside>
          <ContactForm />
        </div>
      </section>
    </SiteLayout>
  );
}
