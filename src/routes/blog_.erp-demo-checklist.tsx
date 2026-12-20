import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { buildStandardPageHead } from "@/lib/seo";
const title = "How to test ERP software with one customer order";
const description =
  "Compare ERP systems by following a single order through stock allocation, delivery, invoicing and returns.";
const path = "/blog/erp-demo-checklist";
export const Route = createFileRoute("/blog_/erp-demo-checklist")({
  head: () => ({
    ...buildStandardPageHead({
      title: title + " | Dastute",
      description,
      path,
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: title,
          description,
          mainEntityOfPage: "https://dastute.co.uk" + path,
          author: {
            "@type": "Organization",
            name: "Dastute Technologies Limited",
            url: "https://dastute.co.uk/about",
          },
        }),
      },
    ],
  }),
  component: () => (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-6 py-32" data-no-reveal>
        <Link to="/blog" className="text-blue-400">
          ← Blog
        </Link>
        <h1 className="mt-8 text-4xl md:text-6xl font-semibold tracking-tight">
          {title}
        </h1>
        <p className="mt-5 text-slate-300">
          By <Link to="/about">Dastute Technologies Limited</Link>
        </p>
        <p className="mt-6 text-xl text-slate-300">{description}</p>
        <h2 className="mt-10 mb-3 text-2xl font-semibold">
          Prepare a realistic order
        </h2>
        <p className="leading-8 text-slate-300">
          Bring a sample order with two products, one delivery address and a
          discount. Use fictional customer details. Set the available quantity
          of one product below the ordered amount so the demo has to cover a
          shortage.
        </p>
        <h2 className="mt-10 mb-3 text-2xl font-semibold">
          Follow the shortage through the warehouse
        </h2>
        <p className="leading-8 text-slate-300">
          Ask sales to reserve the available stock. Can the warehouse see which
          items to pick? Ask the demonstrator to split the shipment, show the
          remaining quantity and give the customer a revised delivery date.
          Record each step that needs a spreadsheet or a second system.
        </p>
        <h2 className="mt-10 mb-3 text-2xl font-semibold">
          Trace the invoice and a return
        </h2>
        <p className="leading-8 text-slate-300">
          Have finance invoice the dispatched items. Then return one item and
          issue a credit. Check that sales, stock and finance agree on the order
          balance. Ask who can approve the credit and where the approval
          appears.
        </p>
        <h2 className="mt-10 mb-3 text-2xl font-semibold">Compare suppliers</h2>
        <p className="leading-8 text-slate-300">
          Mark each step as included, configurable, custom work or unavailable.
          Ask for a separate estimate for integrations and data migration. Use
          the same order to test the proposed configuration during a pilot.
        </p>
        <Link className="related-guide" to="/services/erp">
          Discuss ERP implementation ↗
        </Link>
      </article>
    </SiteLayout>
  ),
});
