import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { buildStandardPageHead, buildFaqJsonLd } from "@/lib/seo";
import { FaqSection } from "@/components/FaqSection";
const questions = [
  {
    question: "How much does managed IT cost?",
    answer:
      "Dastute quotes for your team, equipment and support hours. To compare annual costs, multiply the monthly charge by 12, add setup and project costs, then check whether VAT and licences are included.",
  },
  {
    question: "Which costs should I ask about separately?",
    answer:
      "Check whether the quote includes hardware, software licences, onsite visits, out-of-hours incidents, backup storage and onboarding. Ask for each exclusion in writing.",
  },
  {
    question: "What contract terms should I compare?",
    answer:
      "Check the minimum term, renewal date, cancellation notice, support hours and response targets. Ask how the bill changes when a colleague joins or leaves.",
  },
];

export const Route = createFileRoute("/pricing")({
  head: () => ({
    ...buildStandardPageHead({
      path: "/pricing",
      title: "Managed IT Pricing & UK Support Cost Guide | Dastute",
      description:
        "Compare per-user and per-device IT support costs, check project scope and request a tailored UK quote. View digital marketing plans.",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(buildFaqJsonLd("/pricing#faq", questions)),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout>
      <div className="ds-home">
        <section className="ds-feature">
          <div className="ds-wrap ds-block">
            <p className="ds-kicker">UK pricing guide</p>
            <h1>What will IT support cost?</h1>
            <p>
              We quote for the people, devices and hours you need covered. Tell
              us how your team works and which systems you rely on.
            </p>
            <div className="ds-actions">
              <Link className="ds-button" to="/project-estimator">
                Request an estimate ↗
              </Link>
              <a href="#pricing-models">Compare models ↓</a>
            </div>
          </div>
        </section>
        <section id="pricing-models" className="ds-wrap ds-block ds-split">
          <div>
            <p className="ds-kicker">Choosing a pricing model</p>
            <h2>What should your quote cover?</h2>
            <p className="text-lg text-slate-600">
              Start with the people who need support, the equipment they use and the hours they work. Ask for setup, licences, ongoing support and VAT to be shown separately.
            </p>
          </div>
          <div className="space-y-8 text-lg">
            <div>
              <h3>Per user</h3>
              <p>For colleagues who use a laptop and a phone, check how many devices each person can register and which apps are covered.</p>
            </div>
            <div>
              <h3>Per device</h3>
              <p>For shared workstations, list each terminal and the shifts it supports. Check whether individual account issues are covered too.</p>
            </div>
            <div>
              <h3>Fixed project</h3>
              <p>
                For a migration or application build, compare deliverables,
                milestones, acceptance tests and the cost of changes.
              </p>
            </div>
          </div>
        </section>
      </div>
      <div id="faq">
        <FaqSection items={questions} title="Comparing IT quotes" />
      </div>
      <section className="ds-wrap pb-24"><h2 className="text-3xl font-semibold">Planning a marketing campaign?</h2><p className="mt-4 text-slate-300">Compare deliverables and see how campaign spend is agreed separately from agency fees.</p><Link className="related-guide" to="/marketing" hash="plans">Compare digital marketing plans ↗</Link></section>
    </SiteLayout>
  );
}
