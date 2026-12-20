import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { buildStandardPageHead, buildBreadcrumbJsonLd } from "@/lib/seo";

const examples = [
  [
    "A clinic with shared computers",
    "Healthcare",
    "Reception staff change shifts, but each person needs individual access to patient systems.",
    "Map roles, configure individual sign-in on shared devices and run a handover with two shifts before rolling out.",
    "Can a new shift start work without sharing passwords or seeing a previous session?",
    "/industries/healthcare",
  ],
  [
    "A growing cloud bill",
    "Fintech",
    "The finance team can see the monthly total but cannot tell which product caused a spike.",
    "Tag workloads by owner, separate test environments from production and set alerts for unexpected changes.",
    "Can finance explain each material change in spend and identify an owner?",
    "/services/cloud",
  ],
  [
    "A warehouse losing orders",
    "Manufacturing",
    "Warehouse staff retype orders from email into a stock system. Corrections can leave two conflicting versions.",
    "Connect order intake to stock records, route exceptions for human review and trial the workflow on one product line.",
    "How many orders need manual corrections before and after the trial?",
    "/services/custom-software",
  ],
  [
    "A second office",
    "Managed IT",
    "A growing business needs to open another site without interrupting work at its first location.",
    "Survey the site, arrange connectivity, configure laptops and rehearse a working day with a small pilot team.",
    "Can each role sign in, access its files and contact support on the first morning?",
    "/services/managed-it",
  ],
] as const;

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    ...buildStandardPageHead({
      path: "/case-studies",
      title: "IT Project Examples for UK Businesses | Dastute",
      description:
        "Explore example IT projects for clinics, finance teams, warehouses and new offices. See the problem, proposed work and how to measure success.",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Project examples", path: "/case-studies" },
          ]),
        ),
      },
    ],
  }),
  component: Examples,
});

function Examples() {
  return (
    <SiteLayout>
      <div className="ds-home">
        <section className="ds-feature">
          <div className="ds-wrap ds-block">
            <p className="ds-kicker">Our work</p>
            <h1>IT projects in practice</h1>
            <p>
              These illustrative scenarios show how we would approach a brief
              and check the results. They describe hypothetical projects.
            </p>
          </div>
        </section>
        {examples.map(([title, sector, problem, plan, test, path]) => (
          <section key={title} className="ds-wrap ds-block ds-split border-b">
            <div>
              <p className="ds-kicker">{sector}</p>
              <h2>{title}</h2>
              <Link className="ds-text" to={path}>
                Explore{" "}
                {sector === "Manufacturing"
                  ? "custom software"
                  : sector === "Fintech"
                    ? "cloud services"
                    : sector.toLowerCase()}{" "}
                →
              </Link>
            </div>
            <div className="space-y-6 text-lg text-slate-700">
              <p>{problem}</p>
              <div>
                <h3>Proposed work</h3>
                <p>{plan}</p>
              </div>
              <div>
                <h3>How to check the outcome</h3>
                <p>{test}</p>
              </div>
            </div>
          </section>
        ))}
      </div>
    </SiteLayout>
  );
}
