import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, type LucideIcon } from "lucide-react";

interface Chapter {
  name: string;
  text: string;
  benefits: string[];
  icon: LucideIcon;
  href?: string;
  eyebrow?: string;
  summary?: string;
}

export function ModuleShowcase({
  items,
  kind,
}: {
  items: Chapter[];
  kind: "modules" | "disciplines";
}) {
  const panels = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const id = (i: number) =>
    kind === "modules" ? "module-panel-" + i : "discipline-" + i;
  useEffect(() => {
    const chapters = Array.from(panels.current!.children);
    let frame = 0;
    function update() {
      frame = 0;
      let current = 0;
      for (const [i, chapter] of chapters.entries()) {
        if (chapter.getBoundingClientRect().top > innerHeight * 0.45) break;
        current = i;
      }
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  const title = kind === "modules" ? "Product modules" : "Service disciplines";
  return (
    <section id={kind} className="ds-flow" data-no-reveal>
      <div className="ds-wrap ds-flow-layout">
        <aside>
          <h2>{title}</h2>
          <div className="ds-meter" aria-hidden="true">
            <i
              style={{
                transform: "scaleX(" + (active + 1) / items.length + ")",
              }}
            />
          </div>
          <nav aria-label={title}>
            {items.map(({ name, icon: Icon }, i) => (
              <a
                key={name}
                href={"#" + id(i)}
                aria-current={i === active ? "location" : undefined}
              >
                <Icon size={18} aria-hidden="true" />
                {name.replace(/^Dastute /, "")}
              </a>
            ))}
          </nav>
          <span className="ds-counter">
            {active + 1} / {items.length}
          </span>
        </aside>
        <div ref={panels}>
          {items.map(
            (
              { name, text, benefits, href, icon: Icon, eyebrow, summary },
              i,
            ) => (
              <article
                key={name}
                id={id(i)}
                tabIndex={-1}
                data-current={active === i}
              >
                <div className="ds-chapter">
                  <div className="ds-chapter-top">
                    <div>
                      <Icon size={32} strokeWidth={1.5} />
                    </div>
                    <span>
                      {String(i + 1).padStart(2, "0")} /{" "}
                      {String(items.length).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{name}</h3>
                  <p className="ds-lead">{summary ?? eyebrow}</p>
                  <p>{text}</p>
                  <ul>
                    {benefits.map((b) => (
                      <li key={b}>
                        <Check size={17} aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link
                    className="ds-text"
                    to={href ?? "/contact"}
                    hash={href ? undefined : "enquiry"}
                  >
                    {href ? "Explore " + name : "Request a demo"}{" "}
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
