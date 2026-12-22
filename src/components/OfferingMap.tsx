import { Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import {
  Headset,
  ShieldCheck,
  Cloud,
  Compass,
  Network,
  PanelsTopLeft,
  Smartphone,
  Blocks,
  Database,
  CodeXml,
  Megaphone,
  UserRoundSearch,
  ChartNoAxesCombined,
  ContactRound,
  Handshake,
  Warehouse,
  Bot,
  Hotel,
  type LucideIcon,
} from "lucide-react";

type Offering = { label: string; icon: LucideIcon; to: string; hash?: string };
const services: Offering[] = [
  { label: "Managed IT", icon: Headset, to: "/services/managed-it" },
  { label: "Security", icon: ShieldCheck, to: "/services/cyber-security" },
  { label: "Cloud", icon: Cloud, to: "/services/cloud" },
  { label: "Consulting", icon: Compass, to: "/services/consulting" },
  { label: "Networks", icon: Network, to: "/services/network" },
  { label: "Web apps", icon: PanelsTopLeft, to: "/services/web-development" },
  { label: "Mobile apps", icon: Smartphone, to: "/services/mobile" },
  { label: "Blockchain", icon: Blocks, to: "/services/blockchain" },
  { label: "ERP services", icon: Database, to: "/services/erp" },
  { label: "Software", icon: CodeXml, to: "/services/custom-software" },
  { label: "Marketing", icon: Megaphone, to: "/marketing" },
  { label: "IT staffing", icon: UserRoundSearch, to: "/services/it-staffing" },
];
const products: Offering[] = [
  { label: "ERP", icon: ChartNoAxesCombined },
  { label: "HRMS", icon: ContactRound },
  { label: "CRM", icon: Handshake },
  { label: "WMS", icon: Warehouse },
  { label: "AI agents", icon: Bot },
  { label: "Hospitality", icon: Hotel },
].map((item) => ({ ...item, to: "/products/" + item.label.toLowerCase().replace(" ", "-") }));

const colours = [
  "#1265d5",
  "#087d78",
  "#7048c7",
  "#c46710",
  "#1670bb",
  "#b03c70",
];

function Platform({ core = false }: { core?: boolean }) {
  return (
    <svg className="platform" aria-hidden="true" viewBox="0 0 120 110">
      <path d="M3 77 60 46 117 77 117 83 60 109 3 83Z" fill="#a6c5ec" />
      <path d="M3 76 60 48 117 76 60 104Z" fill="#fff" stroke="#a9ceff" />
      <path d="M14 72 60 48 106 72 106 79 60 101 14 79Z" fill="#85abdb" />
      <path d="M14 72 60 49 106 72 60 94Z" fill="#e8f4ff" stroke="#579bfe" />
      <path d="M24 68 60 50 96 68 96 75 60 93 24 75Z" fill="#d2e2f6" />
      <path d="M24 68 60 50 96 68 60 86Z" fill="#fff" />
      {core && (
        <g stroke="#71afff" strokeWidth=".7">
          <path fill="#d0e8ff" d="M20 23 60 2 100 23 60 44Z" />
          <path fill="#f5fbff" d="M20 23 60 44 60 88 20 67Z" />
          <path fill="#bedeff" d="M100 23 60 44 60 88 100 67Z" />
        </g>
      )}
    </svg>
  );
}

function Wing({ items, side }: { items: Offering[]; side: number }) {
  return (
    <div className="map-wing">
      {items.map(({ label, icon: Icon, to, hash }, i) => (
        <Link
          key={label}
          to={to}
          hash={hash}
          activeOptions={{ includeHash: !!hash }}
          className="map-node"
          style={
            {
              "--accent": colours[(i + side * 3) % 6],
            } as CSSProperties
          }
        >
          <div className="map-tile">
            <Platform />
            <span>
              <Icon strokeWidth={1.8} aria-hidden="true" />
            </span>
          </div>
          <span className="map-caption">{label}</span>
        </Link>
      ))}
    </div>
  );
}

export function OfferingMap({
  mode = "all",
}: {
  mode?: "services" | "products" | "all";
}) {
  const items = mode === "products" ? products : services;
  const split = items.length / 2;
  const extras = mode === "all" ? products : [];
  return (
    <div className="map-container" data-no-reveal>
      <nav
        className="offering-map"
        data-mode={mode}
        aria-label={
          mode === "all"
            ? "Services and products"
            : mode === "products"
              ? "Product modules"
              : "Services"
        }
      >
        <Wing
          side={0}
          items={[...items.slice(0, split), ...extras.slice(0, 3)]}
        />
        <div className="map-core" aria-hidden="true">
          <svg
            className="map-wires"
            viewBox="0 0 300 120"
            preserveAspectRatio="none"
            fill="none"
          >
            {[
              "M0 0V28L68 60H232L300 28V0",
              "M0 120V92L68 60H232L300 92V120",
              "M150 0V120",
            ].map((d, i) => (
              <g key={i}>
                <path
                  d={d}
                  stroke="#70afff"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  className="map-flow"
                  d={d}
                  pathLength="100"
                  stroke="#006cff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="5 95"
                  vectorEffect="non-scaling-stroke"
                  style={{ animationDelay: -i * 1.2 + "s" }}
                />
              </g>
            ))}
          </svg>
          <div className="map-logo">
            <Platform core />
            <svg className="map-mark" viewBox="0 0 36 36">
              <path
                fill="#0069e8"
                d="M2 2h14a16 16 0 0 1 0 32H2l6-8h8a8 8 0 1 0 0-16H8Z"
              />
              <path fill="#32b5ff" d="M2 12h10l5 6-5 6H2l5-6Z" />
            </svg>
            <img
              className="map-wordmark"
              src="/logo.png"
              width="600"
              height="160"
              alt=""
            />
          </div>
        </div>
        <Wing side={1} items={[...items.slice(split), ...extras.slice(3)]} />
      </nav>
    </div>
  );
}
