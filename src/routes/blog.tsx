import { useEffect } from "react";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { ArticleDirectory } from "@/components/ArticleDirectory";
import posts from "@/content/posts.json";
import { ArrowUpRight } from "lucide-react";
import {
  ArticleStack,
  FeaturedGuides,
  TopicLinks,
} from "@/components/BlogSections";
import { Magnetic, SplitWords } from "@/components/motion";
import {
  buildBreadcrumbJsonLd,
  buildCollectionPageJsonLd,
  buildStandardPageHead,
} from "@/lib/seo";

export const Route = createFileRoute("/blog")({
  beforeLoad: ({ location }) => {
    const slug =
      new URLSearchParams(location.searchStr).get("post") ||
      new URLSearchParams(location.hash).get("post");
    if (slug && posts.some((p) => p.slug === slug))
      throw redirect({ to: "/blog/$slug", params: { slug }, statusCode: 301 });
  },
  head: () => ({
    ...buildStandardPageHead({
      title: "IT Blog: Guides & Industry Updates | Dastute Technologies",
      description:
        "Expert articles on managed IT, cybersecurity, cloud strategy, ERP, AI and digital transformation from the team at Dastute Technologies.",
      path: "/blog",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: posts.map(({ title, slug }, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: title,
            url: "https://dastute.co.uk/blog/" + slug,
          })),
        }).replace(/</g, "\\u003c"),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildCollectionPageJsonLd({
            path: "/blog",
            name: "Dastute Technologies Blog",
            description:
              "Expert blog posts on managed IT services, cybersecurity, cloud strategy, ERP, AI, and digital transformation.",
          }),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ),
      },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  // Static hosting serves the prerendered hub for old Soro query and hash URLs.
  useEffect(() => {
    const slug =
      new URLSearchParams(window.location.search).get("post") ||
      new URLSearchParams(window.location.hash.slice(1)).get("post");
    if (slug && posts.some((post) => post.slug === slug)) {
      window.location.replace("/blog/" + slug);
    }
  }, []);

  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="section-hero-dark">
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-28 grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-400 block mb-6 font-semibold">
              / BLOG
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1] mb-8 text-white">
              <SplitWords text="Insights that drive" />{" "}
              <SplitWords
                className="text-gradient-primary"
                text="smarter decisions."
                delay={0.3}
              />
            </h1>
            <p className="text-lg text-slate-300">
              Explore practical guidance from Dastute Technologies Limited on IT
              operations, security, software and business technology.
            </p>
            <Link className="related-guide" to="/blog" hash="articles">
              Search the article library ↓
            </Link>
          </div>
          <div className="hero-visual mx-auto w-full max-w-md">
            <ArticleStack />
          </div>
        </div>
      </section>

      <ArticleDirectory />
      {/* Topic Tags Section */}
      <section
        className="bg-slate-50 border-b border-slate-200 py-10"
        aria-label="Topics"
      >
        <p className="max-w-7xl mx-auto px-6 mb-5 font-mono text-[10px] uppercase tracking-widest text-slate-500 font-bold">
          TOPICS
        </p>
        <TopicLinks />
      </section>

      {/* Featured guides */}
      <section className="bg-white px-6 py-20 md:py-28">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-blue-600">
                / Start here
              </p>
              <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
                Featured Guides
              </h2>
            </div>
            <Link to="/resources" className="bl-all">
              All guides & resources{" "}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <FeaturedGuides />
        </div>
      </section>

      <section className="ds-wrap pb-20">
        <h2 className="mb-8 text-3xl font-semibold">Buying guides</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            className="block rounded-2xl border border-slate-700 p-7 hover:border-blue-400"
            to="/blog/erp-demo-checklist"
          >
            <div>
              <h3 className="text-xl font-semibold">
                How to test ERP software with one customer order ↗
              </h3>
              <p className="mt-3 text-slate-300">
                Compare ERP systems by following a single order through stock
                allocation, delivery, invoicing and returns.
              </p>
            </div>
          </Link>
          <Link
            className="block rounded-2xl border border-slate-700 p-7 hover:border-blue-400"
            to="/blog/marketing-agency-brief"
          >
            <div>
              <h3 className="text-xl font-semibold">
                What to include in a digital marketing agency brief ↗
              </h3>
              <p className="mt-3 text-slate-300">
                Compare proposals for SEO and paid search with a brief that
                defines qualified enquiries, campaign costs and reporting.
              </p>
            </div>
          </Link>
        </div>
      </section>
      {/* CTA Section */}
      <section className="future-section px-6 py-24 sm:py-28">
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-300 block mb-6 font-semibold">
              / STAY CONNECTED
            </span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.1] mb-6 text-white">
              Want deeper{" "}
              <span className="text-gradient-primary">insights?</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed max-w-xl">
              Our team publishes in-depth technical articles, case studies, and
              strategic guides regularly. Get in touch to discuss how we can
              help transform your technology landscape.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 lg:justify-end">
            <Magnetic>
              <Link
                to="/contact"
                className="btn-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
              >
                Talk to Us <span aria-hidden>↗</span>
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                to="/insights"
                className="btn-glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
              >
                View Insights & FAQs <span aria-hidden>↗</span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
