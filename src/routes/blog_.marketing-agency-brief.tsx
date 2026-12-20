import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { buildStandardPageHead } from "@/lib/seo";
const title = "What to include in a digital marketing agency brief";
const description =
  "Compare proposals for SEO and paid search with a brief that defines qualified enquiries, campaign costs and reporting.";
const path = "/blog/marketing-agency-brief";
export const Route = createFileRoute("/blog_/marketing-agency-brief")({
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
          Describe the enquiry you want
        </h2>
        <p className="leading-8 text-slate-300">
          A commercial installer might want site visits from facilities managers
          in London. A homeowner asking about a small repair would fall outside
          that brief. Give the agency one example of each so it can plan search
          terms and landing pages.
        </p>
        <h2 className="mt-10 mb-3 text-2xl font-semibold">
          Show where leads go today
        </h2>
        <p className="leading-8 text-slate-300">
          List the forms, calls and booking links a visitor can use. Explain who
          follows up, how the team records a qualified lead and when a sale is
          marked as won. Tell the agency where tracking currently stops.
        </p>
        <h2 className="mt-10 mb-3 text-2xl font-semibold">
          Separate campaign costs
        </h2>
        <p className="leading-8 text-slate-300">
          Ask suppliers to separate agency fees, advertising spend, creative
          work and website changes. For SEO, ask which technical fixes and
          content changes the team will deliver. For paid search, ask who
          approves the budget and owns the ad account.
        </p>
        <h2 className="mt-10 mb-3 text-2xl font-semibold">
          Agree on the first review
        </h2>
        <p className="leading-8 text-slate-300">
          Ask for a sample report that follows enquiries through to qualified
          opportunities. If clicks rise and bookings stay flat, who checks the
          search terms, landing page and sales follow-up? Put that
          responsibility in the brief.
        </p>
        <Link className="related-guide" to="/marketing">
          Explore digital marketing services ↗
        </Link>
      </article>
    </SiteLayout>
  ),
});
