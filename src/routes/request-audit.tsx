import { TrustLink } from "@/components/Credentials";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useState } from "react";
import { buildStandardPageHead, buildBreadcrumbJsonLd } from "@/lib/seo";
import { useFormSubmit } from "@/lib/useFormSubmit";

export const Route = createFileRoute("/request-audit")({
  head: () => ({
    ...buildStandardPageHead({
      path: "/request-audit",
      title: "Request an IT Audit or Cyber Essentials Review | Dastute",
      description:
        "Request an IT audit, Cyber Essentials readiness review, smart contract audit or brand audit. Agree the scope and receive prioritised recommendations.",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Request Audit", path: "/request-audit" },
          ]),
        ),
      },
    ],
  }),
  component: RequestAuditPage,
});

const audits = {
  it: [
    "IT audit",
    "Review devices, user access, backups and support arrangements. Identify gaps and prioritise fixes.",
    "Tell us about your team, sites and the systems you want reviewed.",
  ],
  "cyber-essentials": [
    "Cyber Essentials readiness",
    "Review the proposed scope and five technical control areas. Receive a gap list and actions before applying for certification. This review does not issue a certificate.",
    "Tell us which devices and cloud services are in scope.",
  ],
  "smart-contract": [
    "Smart contract audit",
    "Agree the codebase and scope for review. Receive findings with severity and remediation guidance.",
    "Describe your project and review goals.",
  ],
  brand: [
    "Brand audit",
    "Review positioning, messaging and visual consistency across your customer journey.",
    "Describe your target audience and brand challenges.",
  ],
} as const;
type AuditType = keyof typeof audits;

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-2"
      >
        {label}
        {required && " *"}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full bg-transparent border-b border-border focus:border-primary outline-none py-3 text-sm transition-colors"
      />
    </div>
  );
}

function RequestAuditPage() {
  const { status, handleSubmit, errorMessage } = useFormSubmit();
  const [auditType, setAuditType] = useState<AuditType>("it");

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="section-hero-dark">
        <div className="relative px-6 py-24 md:py-32 max-w-7xl mx-auto">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-400 block mb-6">
            / Request an Audit
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[0.95] text-balance max-w-4xl mb-12">
            Request an audit
          </h1>
          <p className="max-w-xl text-lg text-slate-300">
            Choose a review and tell us what needs attention. We’ll agree the
            scope, timing and fee with you before work begins.
          </p>
        </div>
      </section>
      <section className="ds-wrap pb-24" data-no-reveal>
        <form
          className="grid md:grid-cols-[1fr_1.5fr] gap-10"
          id="audit-request"
          onSubmit={handleSubmit}
        >
          <div>
            <fieldset className="grid gap-3">
              <legend className="mb-5 text-xl font-semibold">
                Which review do you need?
              </legend>
              {(Object.keys(audits) as AuditType[]).map((key) => (
                <label key={key} className="audit-choice">
                  <input
                    type="radio"
                    name="auditType"
                    value={key}
                    checked={auditType === key}
                    onChange={() => setAuditType(key)}
                  />
                  {audits[key][0]}
                </label>
              ))}
            </fieldset>
            <p className="my-5 text-slate-300" aria-live="polite">
              {audits[auditType][1]}
            </p>
            <TrustLink />
          </div>
          {/* Form Fields */}
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Field label="Name" name="audit-name" required />
              <Field label="Company" name="audit-company" required />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <Field label="Email" name="audit-email" type="email" required />
              <Field label="Phone" name="audit-phone" type="tel" />
            </div>

            {auditType === "smart-contract" ? (
              <>
                <div>
                  <label
                    htmlFor="audit-chain"
                    className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-2"
                  >
                    Target Chain(s) *
                  </label>
                  <input
                    id="audit-chain"
                    name="audit-chain"
                    required
                    placeholder="e.g. Ethereum, Arbitrum, Base"
                    className="w-full bg-transparent border-b border-border focus:border-primary outline-none py-3 text-sm transition-colors"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="audit-loc"
                      className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-2"
                    >
                      Approx. Lines of Code
                    </label>
                    <input
                      id="audit-loc"
                      name="audit-loc"
                      placeholder="e.g. 2,500"
                      className="w-full bg-transparent border-b border-border focus:border-primary outline-none py-3 text-sm transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="audit-repo"
                      className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-2"
                    >
                      Repository URL
                    </label>
                    <input
                      id="audit-repo"
                      name="audit-repo"
                      placeholder="github.com/..."
                      className="w-full bg-transparent border-b border-border focus:border-primary outline-none py-3 text-sm transition-colors"
                    />
                  </div>
                </div>
              </>
            ) : auditType === "brand" ? (
              <>
                <div>
                  <label
                    htmlFor="audit-url"
                    className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-2"
                  >
                    Company Website *
                  </label>
                  <input
                    id="audit-url"
                    name="audit-url"
                    required
                    placeholder="https://yourcompany.com"
                    className="w-full bg-transparent border-b border-border focus:border-primary outline-none py-3 text-sm transition-colors"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="audit-industry"
                      className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-2"
                    >
                      Industry / Sector
                    </label>
                    <input
                      id="audit-industry"
                      name="audit-industry"
                      placeholder="e.g. Fintech, SaaS, DeFi"
                      className="w-full bg-transparent border-b border-border focus:border-primary outline-none py-3 text-sm transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="audit-competitors"
                      className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-2"
                    >
                      Key Competitors
                    </label>
                    <input
                      id="audit-competitors"
                      name="audit-competitors"
                      placeholder="e.g. Acme, Globex"
                      className="w-full bg-transparent border-b border-border focus:border-primary outline-none py-3 text-sm transition-colors"
                    />
                  </div>
                </div>
              </>
            ) : null}

            <div>
              <label
                htmlFor="audit-brief"
                className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-2"
              >
                Additional Context
              </label>
              <textarea
                id="audit-brief"
                name="audit-brief"
                rows={5}
                placeholder={audits[auditType][2]}
                className="w-full bg-transparent border-b border-border focus:border-primary outline-none py-3 text-sm resize-none transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="bg-foreground text-background px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-primary transition-colors disabled:opacity-50"
            >
              {status === "submitting"
                ? "Sending..."
                : "Submit Audit Request →"}
            </button>
            {status === "success" && (
              <div
                role="status"
                className="p-4 bg-green-500/10 border border-green-500/20 text-green-300 rounded-md text-sm mt-4"
              >
                Thanks - our team will review your request and respond within
                one business day.
              </div>
            )}
            {status === "error" && (
              <div
                role="alert"
                className="p-4 bg-red-500/10 border border-red-500/20 text-red-300 rounded-md text-sm mt-4"
              >
                {errorMessage ||
                  "Something went wrong. Please try again or email us directly at contact@dastute.co.uk."}
              </div>
            )}
          </div>
        </form>
      </section>

      {/* Process overview */}
      <section className="px-6 py-24 max-w-7xl mx-auto border-t border-border">
        <div className="flex items-end gap-6 mb-16">
          <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
            Our Detailed Audit Methodology
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>
        <div className="grid md:grid-cols-4 gap-12">
          {[
            {
              n: "01",
              t: "Scoping & Discovery",
              d: "We confirm which systems, accounts or materials you want us to review and who can authorise access.",
            },
            {
              n: "02",
              t: "Deep Analysis",
              d: "We agree a review method and examine the evidence you provide. Please keep passwords and sensitive data out of this form.",
            },
            {
              n: "03",
              t: "Reporting & Presentation",
              d: "We explain each finding, its impact and the next action your team can take.",
            },
            {
              n: "04",
              t: "Remediation and review",
              d: "We can help with changes and check the results in an agreed follow-up review.",
            },
          ].map((p) => (
            <div key={p.n}>
              <span className="font-mono text-xs text-primary">{p.n}</span>
              <h4 className="font-bold text-lg mt-4 mb-3">{p.t}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {p.d}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 p-8 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-border">
          <h3 className="font-bold text-xl mb-4">
            Why Request an Audit from Dastute?
          </h3>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            In an era of rapid technological advancement and fierce market
            competition, operating on assumptions is a liability. Dastute
            Technologies provides enterprise-grade audits designed to eliminate
            blind spots. Whether you are preparing for a critical mainnet
            launch, seeking compliance with stringent data regulations (like ISO
            27001), or planning a global rebranding campaign, our independent
            assessments provide the clarity required for executive
            decision-making. We do not just run automated tools; our audits are
            led by seasoned industry veterans who understand the nuanced context
            of your specific business environment.
          </p>
        </div>
      </section>

      {/* Comprehensive Audit Guide - SEO Text Expansion */}
    </SiteLayout>
  );
}
