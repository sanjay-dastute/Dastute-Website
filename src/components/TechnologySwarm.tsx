import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Blocks,
  Cloud,
  Compass,
  CodeXml,
  ShieldCheck,
  Layers,
  Monitor,
  Smartphone,
  Network,
  Globe,
  Workflow,
  Database,
  Search,
  Activity,
  LockKeyhole,
  BookOpen,
  Pause,
  Play,
  Wifi,
} from "lucide-react";
import "../styles/swarm.css";

const hubs = {
  blockchain: Blocks,
  cloud: Cloud,
  consulting: Compass,
  "custom-software": CodeXml,
  "cyber-security": ShieldCheck,
  erp: Layers,
  "managed-it": Monitor,
  mobile: Smartphone,
  network: Network,
  "web-development": Globe,
};
type Mode = keyof typeof hubs;
function symbol(purpose: string) {
  if (/wireless/i.test(purpose)) return Wifi;
  if (/network|routing|links|connectivity/i.test(purpose)) return Network;
  if (/automation|integration|connections|workflow/i.test(purpose))
    return Workflow;
  if (/monitor|analytics|alert/i.test(purpose)) return Activity;
  if (/storage|backup|collection/i.test(purpose)) return Database;
  if (/governance|guidance|planning|management/i.test(purpose)) return BookOpen;
  if (/testing|assessment|review|analysis|investigation/i.test(purpose))
    return Search;
  if (/development|library|delivery/i.test(purpose)) return CodeXml;
  if (/identity|authentication/i.test(purpose)) return LockKeyhole;
  return ShieldCheck;
}

function layout(n: number, mode: Mode) {
  const rows =
    n === 40
      ? [6, 6, 6, 4, 6, 6, 6]
      : n === 24
        ? [5, 5, 4, 5, 5]
        : [Math.ceil((n - 4) / 2), 4, Math.floor((n - 4) / 2)];
  const mid = Math.floor(rows.length / 2);
  const height = rows.length * 136 + 36;
  const points = rows.flatMap((count, r) =>
    Array.from({ length: count }, (_, j) => {
      const slot =
        r === mid ? [0.085, 0.26, 0.74, 0.915][j] : (j + 0.5) / count;
      const x = slot * 1000;
      const offset = (slot - 0.5) * 2;
      const wave = Math.sin(j * 2 + r);
      const dy = {
        erp: Math.abs(offset) * 24 * Math.sign(mid - r),
        cloud: wave * 19,
        blockchain: j % 2 ? 13 : -13,
        consulting: offset * 25,
        "custom-software": wave * 14,
        "cyber-security": (1 - Math.abs(offset)) * 16,
        "managed-it": j % 2 ? -9 : 9,
        mobile: Math.sign(mid - r) * offset ** 2 * 32,
        network: 0,
        "web-development": offset * (r % 2 ? 22 : -22),
      }[mode];
      return { x: Math.round(x), y: Math.round(86 + 136 * r + dy) };
    }),
  );
  return { points, height };
}

export function TechnologySwarm({
  items,
  mode,
}: {
  items: [string, string, string][];
  mode: Mode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState("");
  const Hub = hubs[mode];
  const { points, height } = layout(items.length, mode);
  const cy = height / 2;
  useEffect(() => {
    const el = root.current!;
    if (!window.IntersectionObserver) return;
    const io = new IntersectionObserver(([entry]) => {
      el.classList.toggle("in-view", entry.isIntersecting);
      if (entry.isIntersecting) el.classList.add("assembled");
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      id="technology-swarm"
      data-no-reveal
      ref={root}
      className={"swarm sw-" + mode + (paused ? " paused" : "")}
      style={{ "--height": height + "px" } as CSSProperties}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setActive("");
          e.currentTarget.classList.add("dismissed");
        }
      }}
    >
      <button
        type="button"
        className="sw-pause"
        aria-label={paused ? "Resume motion" : "Pause motion"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>
      <svg
        className="sw-map"
        aria-hidden="true"
        viewBox={"0 0 1000 " + height}
        preserveAspectRatio="none"
      >
        {[64, 88, 117].map((r) =>
          mode === "cyber-security" ? (
            <path
              key={r}
              transform={"translate(500 " + cy + ") scale(" + r / 120 + ")"}
              d="M0 -92 L90 -60 Q94 65 0 108 Q-94 65 -90 -60Z"
            />
          ) : (
            <ellipse
              key={r}
              cx="500"
              cy={cy}
              rx={r * (mode === "consulting" ? 2.6 : 1.33)}
              ry={r * 0.86}
              transform={
                mode === "consulting" ? "rotate(12 500 " + cy + ")" : undefined
              }
            />
          ),
        )}
        {points.map(({ x, y }, i) => {
          const start =
            mode === "blockchain" && i % 3
              ? points[i - 1]
              : mode === "cyber-security" && Math.abs(y - cy) > 180
                ? points[i + (y < cy ? 6 : -6)]
                : { x: 500, y: cy };
          const route =
            mode === "network" || mode === "managed-it"
              ? "H" + (start.x + x) / 2 + " V" + y + " H" + x
              : mode === "blockchain" ||
                  mode === "custom-software" ||
                  mode === "cyber-security"
                ? "L" + x + " " + y
                : "C" + x + " " + cy + " 500 " + y + " " + x + " " + y;
          const d = "M" + start.x + " " + start.y + " " + route;
          return (
            <g key={i} className={active === items[i][0] ? "lit" : ""}>
              <path d={d} />
              <path
                d={d}
                className="sw-pulse"
                pathLength="100"
                style={{ animationDelay: -i * 0.73 + "s" }}
              />
            </g>
          );
        })}
      </svg>
      <div className="sw-core" aria-hidden="true">
        <Hub size={40} strokeWidth={1.5} />
      </div>
      {items.map(([name, detail, logo], i) => {
        const { x, y } = points[i];
        const Icon = symbol(detail);
        const paper = [
          "oracle",
          "aws",
          "nextjs-icon",
          "vercel-icon",
          "rust",
          "django-icon",
          "solidity",
          "splunk",
          "rails",
          "truffle-icon",
          "helm",
          "java",
          "rest",
          "zabbix",
          "solarwinds",
          "ethereum-color",
        ].includes(logo);
        return (
          <button
            type="button"
            key={name}
            aria-label={name + ", " + detail}
            aria-pressed={active === name}
            className="sw-node"
            style={
              {
                left: x / 10 + "%",
                top: y + "px",
                "--dx": (500 - x) * 0.12 + "px",
                "--dy": (cy - y) * 0.18 + "px",
                "--phase": -i * 1.7 + "s",
                "--delay": (i % 7) * 0.054 + "s",
                "--speed": 4.5 + (i % 5) * 0.6 + "s",
              } as CSSProperties
            }
            onFocus={() => root.current?.classList.remove("dismissed")}
            onPointerEnter={() => root.current?.classList.remove("dismissed")}
            onClick={() => {
              root.current?.classList.remove("dismissed");
              setActive(active === name ? "" : name);
            }}
            onBlur={() => setActive("")}
            onPointerMove={(e) => {
              if (e.pointerType !== "mouse" || paused) return;
              const el = e.currentTarget,
                b = el.getBoundingClientRect();
              el.style.setProperty(
                "--mx",
                (e.clientX - b.left - b.width / 2) * 0.12 + "px",
              );
              el.style.setProperty(
                "--my",
                (e.clientY - b.top - b.height / 2) * 0.12 + "px",
              );
            }}
            onPointerLeave={(e) => {
              e.currentTarget.style.removeProperty("--mx");
              e.currentTarget.style.removeProperty("--my");
            }}
          >
            <span className="sw-float">
              <span className={"sw-icon" + (paper ? " sw-paper" : "")}>
                {logo ? (
                  <img
                    src={"/stack/" + logo + ".svg"}
                    width="42"
                    height="42"
                    loading="lazy"
                    alt=""
                  />
                ) : (
                  <Icon size={32} strokeWidth={1.6} />
                )}
              </span>
              <span className="sw-name">{name}</span>
            </span>
            <span className="sw-detail">{detail}</span>
          </button>
        );
      })}
    </div>
  );
}
