import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { buildStandardPageHead, buildBreadcrumbJsonLd } from "@/lib/seo";

const measures = [
  "Tickets raised, resolved and reopened",
  "Users and devices brought under management",
  "Multi-factor authentication coverage",
  "Patching and endpoint protection coverage",
  "Backup completion and restore-test results",
  "Security gaps opened and closed",
  "Evidence completed for compliance review",
  "Forms, calls and enquiries tracked by source",
  "Delivery milestones completed and accepted",
];

const outcomes = [
  {
    title: "Repeated IT issues",
    client: "UK SME, single-site or multi-site",
    problem:
      "Staff lose time when the same email, access, device or network issues keep returning.",
    delivery:
      "Ticket review, root-cause analysis, configuration correction, user guidance, documentation and monitoring where required.",
    outcome:
      "Related ticket volume, reopen rate and unresolved issues are reviewed before and after the fix. The work is closed only when the agreed checks pass.",
  },
  {
    title: "Cyber Essentials readiness",
    client:
      "UK business preparing for customer, insurer or supply-chain security questions",
    problem:
      "Devices, users, patching, malware protection, access control and boundary settings are not evidenced clearly.",
    delivery:
      "Gap review, remediation plan, control fixes, evidence pack and pre-assessment checks.",
    outcome:
      "Gaps closed, devices in scope, users reviewed and evidence completed by control area. Certification is decided by the certification body.",
  },
  {
    title: "Email and account security",
    client:
      "Professional services, healthcare, finance, retail, manufacturing or other UK SME",
    problem:
      "Weak account controls increase the risk of phishing, account takeover and invoice fraud.",
    delivery:
      "Admin account review, multi-factor authentication rollout, mailbox rule checks, email protection review and staff reporting process.",
    outcome:
      "Multi-factor authentication coverage, admin accounts reviewed, risky rules removed and reporting process tested.",
  },
  {
    title: "Backup and recovery",
    client:
      "Growing business dependent on cloud files, finance systems or operational applications",
    problem: "Backups may be running, but recovery is unproven.",
    delivery:
      "Backup review, retention correction, restore testing, recovery priorities and a plain-English recovery runbook.",
    outcome:
      "Restore test completed, recovery time recorded, failed items corrected and responsibilities agreed.",
  },
  {
    title: "New team or office setup",
    client: "Growing UK team, new site or hybrid workforce",
    problem:
      "New starters need devices, accounts, email, file access and security controls ready without delays.",
    delivery:
      "Device preparation, account creation, access permissions, endpoint protection, email setup, onboarding checklist and support handover.",
    outcome:
      "Users ready on day one, devices enrolled, access tested and open setup issues closed.",
  },
  {
    title: "Website enquiry tracking",
    client: "UK business investing in website, search or campaign activity",
    problem:
      "Enquiries arrive, but the business cannot see which pages or channels produced them.",
    delivery:
      "Analytics review, form and call tracking checks, campaign naming structure and reporting format.",
    outcome:
      "Key actions tracked, enquiry source visibility improved and reporting agreed for ongoing review.",
  },
];

const exclusions = [
  "Client company names or logos without written permission",
  "Staff names or personal data",
  "Security weaknesses that could identify or expose a client",
  "Screenshots showing private systems or customer data",
  "Results that cannot be supported by tickets, reports, tests or sign-off",
];

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    ...buildStandardPageHead({
      path: "/case-studies",
      title: "Client Outcomes & Delivery Evidence | Dastute",
      description:
        "See how Dastute measures IT support, security, recovery and website outcomes while protecting client confidentiality. Request references privately.",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Client outcomes", path: "/case-studies" },
          ]),
        ),
      },
    ],
  }),
  component: OutcomesPage,
});

function OutcomesPage() {
  return (
    <SiteLayout>
      <div className="ds-home">
        <section className="ds-feature">
          <div className="ds-wrap ds-block">
            <p className="ds-kicker">Client outcomes</p>
            <h1>Real problems solved. Client names kept private.</h1>
            <p>
              Client names, logos and identifying details are not published.
              Instead, we describe the type of organisation, the problem, the
              work delivered and the measurable checks used to confirm the
              outcome.
            </p>
            <p>
              This protects client confidentiality while showing how Dastute
              works in practice.
            </p>
          </div>
        </section>
        <section
          className="ds-wrap ds-block ds-split"
          aria-labelledby="outcome-checks"
        >
          <div>
            <h2 id="outcome-checks">How outcomes are measured</h2>
            <p>Every engagement is measured against agreed checks, such as:</p>
          </div>
          <ul className="list-disc pl-6 space-y-3 text-lg text-slate-600">
            {measures.map((measure) => (
              <li key={measure}>{measure}</li>
            ))}
          </ul>
        </section>
        {outcomes.map(
          ({ title, client, problem, delivery, outcome }, index) => (
            <section key={title} className="ds-wrap ds-block ds-split border-b">
              <div>
                <p className="ds-kicker">Outcome area {index + 1}</p>
                <h2>{title}</h2>
                <p className="mt-4 text-slate-600">
                  <strong>Client type:</strong> {client}
                </p>
              </div>
              <dl className="space-y-6 text-lg text-slate-600">
                <div>
                  <dt className="font-semibold text-white">Problem</dt>
                  <dd>{problem}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">
                    What Dastute delivers
                  </dt>
                  <dd>{delivery}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Measured outcome</dt>
                  <dd>{outcome}</dd>
                </div>
              </dl>
            </section>
          ),
        )}
        <section
          className="ds-wrap ds-block ds-split"
          aria-labelledby="client-references"
        >
          <h2 id="client-references">Client feedback and references</h2>
          <div className="space-y-6 text-lg text-slate-600">
            <p>
              Client feedback is shared privately where permission has been
              given. Public examples remain anonymised to protect
              confidentiality, security and commercial privacy.
            </p>
            <p>
              During procurement, references can be requested. Where a client
              agrees, Dastute will arrange an introduction. Where a client
              cannot be named, we can share anonymised delivery evidence, scope
              summaries and outcome checks.
            </p>
          </div>
        </section>
        <section
          className="ds-wrap ds-block ds-split"
          aria-labelledby="private-details"
        >
          <h2 id="private-details">What we do not publish</h2>
          <ul className="list-disc pl-6 space-y-3 text-lg text-slate-600">
            {exclusions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
      <section className="ds-wrap py-24" aria-labelledby="similar-problem">
        <h2 id="similar-problem" className="text-3xl font-semibold">
          Have a similar problem?
        </h2>
        <p className="mt-4 text-slate-300">
          Tell us what is not working. We will review the scope, explain the
          options and quote for your requirement and budget.
        </p>
        <div className="ds-actions mt-8">
          <Link className="ds-button" to="/project-estimator">
            Request a scoped quote ↗
          </Link>
          <Link to="/trust-centre">View Trust Centre ↗</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
