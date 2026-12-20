import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { buildStandardPageHead } from "@/lib/seo";
import posts from "@/content/posts.json";

// Only HTML sanitised at import time by scripts/sync-blog.py.
const bodies = import.meta.glob<string>("../content/posts/*.html", {
  query: "?raw",
  import: "default",
});

export const Route = createFileRoute("/blog_/$slug")({
  loader: async ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return {
      post,
      body: await bodies["../content/posts/" + post.slug + ".html"](),
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { post } = loaderData;
    const path = "/blog/" + post.slug;
    return {
      ...buildStandardPageHead({
        title: post.title + " | Dastute",
        description: post.excerpt,
        path,
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            mainEntityOfPage: "https://dastute.co.uk" + path,
            datePublished: post.isoDate,
            author: {
              "@type": "Organization",
              name: "Dastute Technologies Limited",
              url: "https://dastute.co.uk/about",
            },
          }).replace(/</g, "\\u003c"),
        },
      ],
    };
  },
  component: Article,
});
function Article() {
  const { post, body } = Route.useLoaderData();
  return (
    <SiteLayout>
      <article className="reading" data-no-reveal>
        <Link to="/blog">← All articles</Link>
        <h1>{post.title}</h1>
        <p>
          By <Link to="/about">Dastute Technologies Limited</Link> ·{" "}
          <time dateTime={post.isoDate}>{post.date}</time>
        </p>
        <div dangerouslySetInnerHTML={{ __html: body }} />
        <Link to="/blog">Browse more articles ↗</Link>
      </article>
    </SiteLayout>
  );
}
