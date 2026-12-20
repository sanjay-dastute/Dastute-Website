import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { ModuleShowcase } from "@/components/ModuleShowcase";
import {
  CompeteSplit,
  FutureRoadmap,
  IndustryPanels,
  ProductFaq,
} from "@/components/ProductSections";
import { OfferingMap } from "@/components/OfferingMap";
import {
  Boxes,
  Gauge,
  Layers,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import {
  BarChart3,
  Bot,
  Handshake,
  Hotel,
  PackageOpen,
  Users,
} from "lucide-react";
import {
  buildBreadcrumbJsonLd,
  buildCollectionPageJsonLd,
  buildStandardPageHead,
  buildSoftwareAppJsonLd,
  buildFaqJsonLd,
} from "@/lib/seo";

const MODULES = [
  {
    name: "Dastute ERP",
    eyebrow: "Finance and inventory",
    text: "Follow a purchase from requisition to payment. Check available stock before ordering, route approvals to the right person and match invoices to receipts.",
    benefits: [
      "Centralized financial and procurement workflows",
      "Better inventory accuracy and supply-chain visibility",
      "Improved traceability for regulated operations",
    ],
  },
  {
    name: "Dastute HRMS",
    eyebrow: "People and payroll",
    text: "Keep employee records, changes to pay and manager approvals together. Control who can access sensitive information and see what changed before payroll runs.",
    benefits: [
      "Centralized employee data with role-based access controls",
      "Payroll integrity and accountable approval workflows",
      "Better audit readiness for HR and compliance teams",
    ],
  },
  {
    name: "Dastute CRM",
    eyebrow: "Sales and customer relationships",
    text: "See a customer’s enquiries, conversations and next action in one record. Assign each opportunity to a colleague and track progress from first contact to renewal.",
    benefits: [
      "Unified customer records across sales and service functions",
      "Consent-aware workflows and stronger privacy management",
      "Better lifecycle visibility from lead to account growth",
    ],
  },
  {
    name: "Dastute WMS",
    eyebrow: "Warehouse operations",
    text: "Track stock from arrival through storage, picking and dispatch. Check discrepancies against movement records and help staff find the right items.",
    benefits: [
      "Multi-location inventory visibility and control",
      "Traceable stock movements with auditable records",
      "Better fulfilment coordination and warehouse execution",
    ],
  },
  {
    name: "Dastute AI Agents",
    eyebrow: "AI workflow automation",
    text: "Use AI agents to sort incoming requests, retrieve relevant records and prepare a response. Route exceptions to your team for review.",
    benefits: [
      "Controlled AI usage within enterprise-defined boundaries",
      "Better governance for prompts, outputs, and access",
      "Safer adoption of AI for regulated workflows",
    ],
  },
  {
    name: "Dastute Hospitality",
    eyebrow: "Guest and hotel operations",
    text: "Connect reservations, guest records and point of sale activity. Help reception and service teams coordinate a stay from check-in to the final bill.",
    benefits: [
      "Connected PMS and POS operations",
      "Better guest profile visibility and service coordination",
      "Secure revenue workflows and transaction oversight",
    ],
  },
];

export const Route = createFileRoute("/products")({
  head: () => ({
    ...buildStandardPageHead({
      title: "Secure, Scalable Enterprise Software Platform | Dastute",
      description:
        "A secure, enterprise-grade platform with ERP, HRMS, CRM, WMS, AI Agents and Hospitality modules, built to replace legacy systems and scale with your business.",
      path: "/products",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(buildFaqJsonLd("/products#faq", FAQ_ITEMS)),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildCollectionPageJsonLd({
            path: "/products",
            name: "Enterprise Software Products - Dastute Technologies",
            description:
              "Security-first enterprise software modules including ERP, HRMS, CRM, WMS, AI Agents, and Hospitality.",
          }),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
          ]),
        ),
      },
      ...MODULES.map((mod) => ({
        type: "application/ld+json",
        children: JSON.stringify(
          buildSoftwareAppJsonLd({
            name: mod.name,
            description: mod.text,
            applicationCategory: "BusinessApplication",
            path: `/products#${mod.name.toLowerCase().replace(/\s+/g, "-")}`,
          }),
        ),
      })),
    ],
  }),
  component: ProductsPage,
});

const INDUSTRY_SOLUTIONS = [
  {
    title: "Manufacturing",
    description:
      "Manufacturing organizations need systems that support supplier integrity, production visibility, and traceable execution across procurement, inventory, warehousing, and production-linked workflows.",
  },
  {
    title: "Healthcare",
    description:
      "Healthcare organizations require software that protects sensitive information while enabling efficient workflows, accountable access, and governance-ready data handling.",
  },
  {
    title: "Financial Services",
    description:
      "Financial services businesses need technology that balances speed, control, resilience, and policy enforcement across transaction-sensitive operations.",
  },
];

const FAQ_ITEMS = [
  {
    question:
      "What makes the Dastute Enterprise Platform different from traditional business systems?",
    answer:
      "The Dastute Enterprise Platform is different because it unifies ERP, HRMS, CRM, WMS, and AI Agents into a single, natively secure ecosystem. Unlike traditional systems that rely on fragile third-party integrations, our unified architecture actively eliminates data silos, enforces consistent governance policies, and reduces total licensing costs.",
  },
  {
    question:
      "Is Dastute Enterprise Platform suitable for regulated industries?",
    answer:
      "Yes, the Dastute Enterprise Platform is highly suitable for regulated industries like healthcare and finance. It is engineered with security-first principles, providing immutable audit trails, granular privacy controls, and policy-driven role-based access. This ensures compliance with stringent regulations like GDPR, HIPAA, and PCI-DSS while maintaining efficient operational workflows.",
  },
  {
    question: "Can businesses start with one module and expand later?",
    answer:
      "Yes, businesses can start with a single module, such as the CRM or HRMS, and seamlessly expand later. Our modular architecture allows organizations to solve immediate operational bottlenecks today, while providing a frictionless path to activate additional enterprise workflows as their technical requirements and business models evolve.",
  },
  {
    question: "How does the Dastute platform address customer pain points?",
    answer:
      "The Dastute Enterprise Platform addresses customer pain points by eliminating disconnected systems, breaking down data silos, and replacing manual compliance checks with automated governance. By providing a single source of truth across all departments, it directly resolves issues related to poor interoperability, weak operational visibility, and rigid vendor lock-in.",
  },
  {
    question: "Is Dastute AI Agents safe for enterprise use?",
    answer:
      "Yes, Dastute AI Agents is completely safe for enterprise use because it operates within a private, controlled environment. Unlike public generative AI tools, our module enforces strict prompt governance, utilizes bounded data access, and ensures sensitive intellectual property never leaves your organization's managed infrastructure.",
  },
];

function ProductsPage() {
  return (
    <SiteLayout>
      <section className="section-hero-dark">
        <div className="relative px-6 py-24 md:py-28 max-w-7xl mx-auto grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <span className="ds-kicker">Enterprise software</span>
            <h1 className="ds-title">
              <em>Six products.</em>
              <br />
              One platform.
            </h1>
            <p className="ds-intro">
              Connect finance, people, sales and stock. Start with one module
              and add AI workflows or hospitality tools as your business grows.
            </p>
            <div className="ds-actions">
              <a className="ds-button" href="#modules">
                Explore products ↓
              </a>
              <Link to="/contact" hash="enquiry">
                Request a demo ↗
              </Link>
            </div>
          </div>
          <div className="hero-visual mx-auto w-full max-w-xl min-w-0">
            <OfferingMap mode="products" />
          </div>
        </div>
      </section>

      <ModuleShowcase
        kind="modules"
        items={MODULES.map((item, i) => ({
          ...item,
          icon: [BarChart3, Users, Handshake, PackageOpen, Bot, Hotel][i],
        }))}
      />
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
          Why use one platform?
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[
            "Unified architecture that eliminates data silos across departments.",
            "Security-first design with strong data boundaries, access controls, and auditable workflows.",
            "Modular deployment that lets organizations start with one function and expand over time.",
            "Future-adaptable foundation built for workflow automation, AI integration, and policy-driven governance.",
            "Lower complexity compared with managing multiple disconnected enterprise vendors.",
            "Faster decision-making through centralized data visibility and cross-functional reporting.",
          ].map((item, i) => {
            const icons = [
              Layers,
              ShieldCheck,
              Boxes,
              Sparkles,
              Workflow,
              Gauge,
            ];
            const hues = [
              "#3b82f6",
              "#8b5cf6",
              "#10b981",
              "#06b6d4",
              "#f59e0b",
              "#f43f5e",
            ];
            const FeatureIcon = icons[i];
            return (
              <article
                key={item}
                className="feature-card group"
                style={{ "--hue": hues[i] } as CSSProperties}
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty(
                    "--mx",
                    `${e.clientX - r.left}px`,
                  );
                  e.currentTarget.style.setProperty(
                    "--my",
                    `${e.clientY - r.top}px`,
                  );
                }}
              >
                <div className="flex items-start justify-between">
                  <span className="feature-icon">
                    <FeatureIcon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <span aria-hidden="true" className="feature-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-6 text-[15px] font-medium leading-relaxed text-slate-700">
                  {item}
                </p>
                <span aria-hidden="true" className="feature-bar" />
              </article>
            );
          })}
        </div>
      </section>

      <section className="section-dark px-6 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-blue-400">
                / Sectors
              </p>
              <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-white">
                Industry Solutions
              </h2>
            </div>
            <p className="max-w-md text-slate-400">
              Hover or tap a sector to see how the platform adapts to its
              controls and workflows.
            </p>
          </div>
          <IndustryPanels items={INDUSTRY_SOLUTIONS} />
        </div>
      </section>

      <section className="px-6 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-blue-600">
              / Why switch
            </p>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight">
              Built to Compete with Top Enterprise Software Players
            </h2>
            <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
              Many top-tier enterprise platforms offer strong functionality, but
              customers often face high total cost of ownership, slow
              implementation cycles, vendor lock-in, excessive customization
              dependency, poor module interoperability, and complex user
              experiences. The Dastute Enterprise Platform is built to challenge
              those limitations with a more connected, security-focused, and
              adaptable product strategy.
            </p>
          </div>
          <CompeteSplit
            points={[
              "Built as a practical alternative to legacy and top-market enterprise vendors.",
              "Focused on customer pain points, not just feature parity.",
              "Designed for adaptability, faster evolution, and long-term platform relevance.",
              "Combines operational depth with stronger data security and governance.",
            ]}
          />
        </div>
      </section>

      <section className="future-section px-6 py-24 sm:py-32">
        <div className="relative max-w-5xl mx-auto text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-blue-300">
            / The road ahead
          </p>
          <h2 className="mt-4 text-4xl md:text-6xl font-black tracking-tight text-white">
            Designed for What Your Business{" "}
            <span className="text-gradient-primary">Becomes Next</span>
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-lg text-slate-300 leading-relaxed">
            Enterprise software should not only solve current issues; it should
            also support future expansion, AI adoption, compliance changes, new
            business models, and deeper automation. The Dastute Enterprise
            Platform is built with that long-term view in mind, helping
            organizations evolve without being trapped by static systems.
          </p>
          <FutureRoadmap />
        </div>
      </section>

      <section id="faq" className="px-6 py-20 sm:py-24 max-w-7xl mx-auto">
        <ProductFaq items={FAQ_ITEMS} />
      </section>
    </SiteLayout>
  );
}
