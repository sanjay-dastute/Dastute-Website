import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { buildStandardPageHead } from "@/lib/seo";
import { ArticleDirectory } from "@/components/ArticleDirectory";

export const Route = createFileRoute("/insights")({
  head: () =>
    buildStandardPageHead({
      path: "/insights",
      title: "IT Buying Guides and Business Technology Insights | Dastute",
      description:
        "Compare IT support models, plan an ERP demonstration and prepare a marketing brief. Read recent articles from Dastute Technologies Limited.",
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
      <ArticleDirectory latest />
    </SiteLayout>
  ),
});
