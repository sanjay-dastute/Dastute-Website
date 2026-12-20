import { Link } from "@tanstack/react-router";
import { useState } from "react";
import posts from "@/content/posts.json";

export function ArticleDirectory({ latest = false }: { latest?: boolean }) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().trim().split(/\s+/);
  const matches = latest
    ? posts.slice(0, 6)
    : posts.filter((p) =>
        words.every((w) =>
          (p.title + " " + p.excerpt).toLowerCase().includes(w),
        ),
      );
  return (
    <section className="ds-wrap py-16" id="articles" data-no-reveal>
      <h2 className="text-3xl font-semibold">
        {latest ? "Recent articles" : "Article library"}
      </h2>
      <p className="mt-3 text-slate-300">By Dastute Technologies Limited</p>
      {!latest && (
        <label className="block mt-8">
          Search articles
          <input
            className="block w-full max-w-xl p-4 mt-2 border border-slate-600 rounded-xl bg-transparent"
            type="search"
            placeholder="Try ERP, cloud or cybersecurity"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <span role="status" className="block mt-3 text-slate-300">
            {matches.length} articles
          </span>
        </label>
      )}
      <ul className="article-directory">
        {matches.map((p) => (
          <li key={p.slug}>
            <Link to="/blog/$slug" params={{ slug: p.slug }}>
              <time dateTime={p.isoDate}>{p.date}</time>
              <h3>{p.title} ↗</h3>
              <p>{p.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
      {latest && (
        <Link className="related-guide" to="/blog" hash="articles">
          Search all articles ↗
        </Link>
      )}
    </section>
  );
}
