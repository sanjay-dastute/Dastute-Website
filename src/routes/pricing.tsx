import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { buildStandardPageHead, buildFaqJsonLd } from "@/lib/seo";
import { FaqSection } from "@/components/FaqSection";
import {
  AdBudget,
  PlansTable,
  ScopeClarity,
  TermsGrid,
} from "@/components/MarketingProgramme";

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
        "Compare per-user and per-device IT support costs, work through a sample monthly budget and request a tailored UK quote. View digital marketing plans.",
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
            <p className="ds-kicker">Budget example</p>
            <h2>25 people. 40 devices.</h2>
            <p className="text-lg text-slate-600">
              These figures illustrate the calculation only. They are
              hypothetical rates before VAT, licences and setup costs. Ask us
              for a quote for your business.
            </p>
          </div>
          <div className="space-y-8 text-lg">
            <div>
              <h3>Per user</h3>
              <p>
                25 people × £40 = <strong>£1,000 a month</strong>
              </p>
              <p className="text-slate-600 mt-2">
                Useful when colleagues use several devices. Check how many
                devices each user can register.
              </p>
            </div>
            <div>
              <h3>Per device</h3>
              <p>
                40 devices × £30 = <strong>£1,200 a month</strong>
              </p>
              <p className="text-slate-600 mt-2">
                Consider this for shared workstations. With just 15 shared
                devices, the same example rate would come to £450 a month.
              </p>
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
      {/* Digital marketing plans (£ / ₹ by visitor region) */}
      <section className="section-gradient border-y border-border px-6 py-20 md:py-24">
        <div className="max-w-7xl mx-auto">
          <PlansTable heading="Digital marketing plans" />
          <Link
            to="/marketing"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            See the full marketing programme <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      <section className="px-6 py-20 md:py-24 max-w-7xl mx-auto">
        <AdBudget />
      </section>

      <section className="section-gradient border-y border-border px-6 py-20 md:py-24">
        <div className="max-w-7xl mx-auto">
          <ScopeClarity />
        </div>
      </section>

      <section className="px-6 py-20 md:py-24 max-w-7xl mx-auto">
        <TermsGrid />
      </section>
    </SiteLayout>
  );
}
