import { ProductActions, ProductTrail } from "./ProductFrame";
import { SiteLayout } from "@/components/SiteLayout";
import { FaqSection } from "@/components/FaqSection";
import { Icon } from "@/components/Icon";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildSoftwareAppJsonLd,
  buildStandardPageHead,
} from "@/lib/seo";
import {
  AI_NOTE,
  COMPARISON,
  OPTIONS,
  PROCESS,
  SECURITY,
  SUPPORT,
  getProduct,
  type ProductPage,
} from "@/lib/products";

const ACCENTS = [
  ["accent-top-blue", "text-blue-500"],
  ["accent-top-emerald", "text-emerald-500"],
  ["accent-top-violet", "text-violet-500"],
  ["accent-top-amber", "text-amber-500"],
  ["accent-top-rose", "text-rose-500"],
];

export function productHead(slug: string) {
  const p = getProduct(slug);
  const path = "/products/" + slug;
  return () => ({
    ...buildStandardPageHead({ title: p.seoTitle, description: p.description, path }),
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(path, p.faqs)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildSoftwareAppJsonLd({
            name: p.name,
            description: p.description,
            applicationCategory: "BusinessApplication",
            path,
          }),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: p.name, path },
          ]),
        ),
      },
    ],
  });
}

function Check({ tone, children }: { tone: string; children: string }) {
  return (
    <li className="flex items-start gap-2">
      <Icon name="fa-check" className={tone + " mt-1"} /> <span>{children}</span>
    </li>
  );
}

export function ProductDetail({ slug }: { slug: string }) {
  const p: ProductPage = getProduct(slug);
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="section-hero-dark">
        <div className="relative max-w-7xl mx-auto">
          <ProductTrail name={p.name} />
          <h1 className="ds-title max-w-5xl text-balance text-white">
            {p.headline}
          </h1>
          <p className="ds-intro max-w-3xl">{p.intro}</p>
          <ProductActions />
        </div>
      </section>

      {/* Highlights */}
      <section className="border-b border-border bg-background">
        <div className="product-stats max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4">
          {p.highlights.map((stat) => (
            <div
              key={stat.label}
              className="p-6 md:p-8 border-r border-border last:border-r-0 flex flex-col justify-center"
            >
              <div className="text-xl md:text-2xl font-bold text-slate-900">{stat.value}</div>
              <div className="mt-1 text-sm text-muted-foreground font-mono uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Problems */}
      <section className="section-gradient border-b border-border">
        <div className="max-w-7xl mx-auto p-6 py-16 md:py-24">
          <div className="mb-12 max-w-3xl">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-600 block mb-4">
              / The problem
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              Problems this solves
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {p.problems.map((item, i) => (
              <article
                key={item}
                className={`glass-card-strong rounded-3xl p-8 ${ACCENTS[i % ACCENTS.length][0]}`}
              >
                <p className="text-base font-semibold text-slate-900 leading-relaxed">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto p-6 py-16 md:py-24">
          <div className="mb-12">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-600 block mb-4">
              / Deep dive
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">Features</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            {p.features.map((group, i) => {
              const [accent, tone] = ACCENTS[i % ACCENTS.length];
              return (
                <div key={group.title} className={`glass-card-strong p-8 rounded-3xl ${accent}`}>
                  <h3 className="text-2xl font-bold text-slate-900 mb-6">{group.title}</h3>
                  <ul className="space-y-2 text-sm text-slate-700">
                    {group.items.map((item) => (
                      <Check key={item} tone={tone}>{item}</Check>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI features */}
      <section className="section-dark">
        <div className="max-w-7xl mx-auto p-6 py-16 md:py-24">
          <div className="mb-12 max-w-3xl">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-400 block mb-4">
              / AI built in
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-6">AI features</h2>
            <p className="text-lg text-slate-300 leading-relaxed">{AI_NOTE}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {p.ai.map(([title, desc]) => (
              <div key={title} className="glass-card-dark rounded-3xl p-6 relative overflow-hidden">
                <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto p-6 py-16 md:py-24">
          <div className="mb-12 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">Benefits</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {p.benefits.map((item) => (
              <div key={item} className="glass-card-strong p-6 rounded-2xl">
                <h3 className="font-bold text-slate-900">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Options */}
      <section className="section-gradient border-b border-border">
        <div className="max-w-7xl mx-auto p-6 py-16 md:py-24">
          <div className="mb-12 max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">Options you can choose</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {OPTIONS.map((group) => (
              <div key={group.title} className="bg-white p-6 rounded-2xl border border-border shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-4">{group.title}</h3>
                <ul className="space-y-3 text-sm text-slate-700">
                  {group.items.map(([title, desc]) => (
                    <li key={title}>
                      <strong className="text-slate-900">{title}:</strong> {desc}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Support options</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {SUPPORT.map((item) => (
                  <Check key={item} tone="text-blue-500">{item}</Check>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto p-6 py-16 md:py-24">
          <div className="mb-12 max-w-3xl">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-600 block mb-4">
              / Why switch
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-6">
              Why choose Dastute instead of a traditional enterprise framework?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Large proprietary platforms can be powerful. They can also bring per-user licence growth,
              long implementation cycles, vendor lock-in and heavy cost for every change. Dastute is
              built for businesses that want control, speed and customisation without that licence trap.
            </p>
          </div>
          <div className="glass-card-strong rounded-3xl overflow-x-auto">
            <table className="product-table w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="p-5 font-mono text-xs uppercase tracking-wider text-muted-foreground">Decision point</th>
                  <th scope="col" className="p-5 font-mono text-xs uppercase tracking-wider text-muted-foreground">Traditional enterprise framework</th>
                  <th scope="col" className="p-5 font-mono text-xs uppercase tracking-wider text-blue-600">Dastute platform</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map(([point, old, ours]) => (
                  <tr key={point} className="border-b border-border last:border-b-0">
                    <th scope="row" className="p-5 font-bold text-slate-900">{point}</th>
                    <td data-label="Traditional enterprise framework" className="p-5 text-muted-foreground">{old}</td>
                    <td data-label="Dastute platform" className="p-5 font-medium text-slate-900">{ours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-8 max-w-3xl text-sm text-muted-foreground leading-relaxed">
            <strong className="text-slate-900">Honest fit note:</strong> if you need a very specific
            certified industry module from a large vendor, we will tell you during discovery. Dastute is
            strongest where you want a connected platform, custom workflows, data control and lower
            licence burden.
          </p>
        </div>
      </section>

      {/* Security */}
      <section className="section-gradient border-b border-border">
        <div className="max-w-7xl mx-auto p-6 py-16 md:py-24">
          <div className="mb-12 max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">Security and governance</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {SECURITY.map((item) => (
              <div key={item} className="bg-white p-6 rounded-2xl border border-border shadow-sm text-center">
                <Icon name="fa-shield-alt" className="text-3xl text-blue-500 mb-4" />
                <p className="text-sm font-semibold text-slate-900">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process + sectors */}
      <section id="process" className="section-dark">
        <div className="max-w-7xl mx-auto p-6 py-16 md:py-24">
          <div className="mb-12">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-400 block mb-4">
              / Methodology
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Implementation process</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map((step) => (
              <div key={step.num} className="glass-card-dark rounded-3xl p-6 relative overflow-hidden">
                <div className="font-mono text-sm text-blue-400 mb-4">{step.num}</div>
                <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-20 pt-16 border-t border-white/10 text-center">
            <h3 className="text-2xl font-bold text-white mb-8">Best-fit sectors</h3>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {p.sectors.map((s) => (
                <span
                  key={s}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-slate-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={p.faqs} />

      {/* CTA */}
      <section className="bg-background">
        <div className="max-w-4xl mx-auto p-6 py-24 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6">
            Ready to see it against your workflow?
          </h2>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            Book a demo of {p.name} and bring one real process. We will show the fit, the customisation
            route and the hosting options.
          </p>
          <ProductActions centered />
        </div>
      </section>
    </SiteLayout>
  );
}
