import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { buildStandardPageHead } from "@/lib/seo";

export const Route = createFileRoute("/insights")({
  head: () =>
    buildStandardPageHead({
      path: "/insights",
      title: "IT Buying Guides and Business Technology Insights | Dastute",
      description:
        "Practical buying checklists for IT support, ERP and marketing. Define your requirements, compare proposals and agree how success will be measured.",
    }),
  component: () => (
    <SiteLayout>
      <section className="ds-wrap pt-24" data-no-reveal>
        <p className="ds-kicker">Business technology insights</p>
        <h1 className="mt-5 text-5xl font-semibold tracking-tight">
          Buying guides for business teams
        </h1>
        <p className="mt-5 text-slate-300">By Dastute Technologies Limited</p>
        <ul className="article-directory">
          <li>
            <Link to="/blog/erp-demo-checklist">
              <h3>Choosing ERP software ↗</h3>
              <p>
                Compare two systems by following the same order from stock
                allocation to a return.
              </p>
            </Link>
          </li>
          <li>
            <Link to="/blog/marketing-agency-brief">
              <h3>Hiring a marketing agency ↗</h3>
              <p>
                Define qualified leads and compare agency fees, ad spend and
                reporting.
              </p>
            </Link>
          </li>
          <li>
            <Link to="/pricing">
              <h3>Comparing IT quotes ↗</h3>
              <p>
                Check user and device coverage, setup costs and contract terms.
              </p>
            </Link>
          </li>
        </ul>
      </section>
      <section className="ds-wrap py-16" data-no-reveal>
        <h2 className="text-3xl font-semibold">Before you request proposals</h2>
        <ol className="mt-8 space-y-6 list-decimal pl-6 text-slate-300">
          <li>
            <h3 className="text-xl font-semibold text-white">
              Define the problem and its impact
            </h3>
            <p>
              List the people, systems and sites affected. Record what is
              failing today and which work is delayed, repeated or put at risk.
            </p>
          </li>
          <li>
            <h3 className="text-xl font-semibold text-white">
              Give each supplier the same brief
            </h3>
            <p>
              Share your requirements, budget range, deadlines and constraints.
              Ask each supplier to separate setup, recurring costs, licences and
              exclusions.
            </p>
          </li>
          <li>
            <h3 className="text-xl font-semibold text-white">
              Agree the acceptance checks
            </h3>
            <p>
              Choose the checks that will demonstrate the work is complete, name
              the person who signs it off and agree what happens if a check
              fails.
            </p>
          </li>
        </ol>
        <div className="ds-actions mt-8">
          <Link className="ds-button" to="/project-estimator">
            Request a scoped quote ↗
          </Link>
          <Link to="/blog">Browse the Blog article library ↗</Link>
        </div>
      </section>
    </SiteLayout>
  ),
});
