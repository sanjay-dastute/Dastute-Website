import { Credentials } from "@/components/Credentials";
import { IndustryScenes } from "@/components/ServiceScenes";
﻿import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Headset,
  ShieldCheck,
  CodeXml,
  Network,
  Compass,
} from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { FAQS } from "@/lib/faqs";
import {
  buildStandardPageHead,
  buildServiceListJsonLd,
  buildFaqJsonLd,
} from "@/lib/seo";

const services = [
  {
    name: "Managed IT support",
    path: "/services/managed-it",
    icon: Headset,
    description:
      "Give your team one place to report problems. We handle devices, updates and everyday support.",
  },
  {
    name: "Cybersecurity",
    path: "/services/cyber-security",
    icon: ShieldCheck,
    description:
      "Identify weaknesses in access, email and endpoints, then prioritise fixes and plan for incidents.",
  },
  {
    name: "Cloud services",
    path: "/services/cloud",
    icon: Cloud,
    description:
      "Move workloads in stages, test recovery and see which services account for your monthly spend.",
  },
  {
    name: "Custom software",
    path: "/services/custom-software",
    icon: CodeXml,
    description:
      "Connect your existing systems and replace repetitive tasks with software built around your workflow.",
  },
  {
    name: "Networks",
    path: "/services/network",
    icon: Network,
    description:
      "Connect offices, warehouses and remote teams with managed WiFi and secure access.",
  },
  {
    name: "IT consulting",
    path: "/services/consulting",
    icon: Compass,
    description:
      "Compare suppliers, plan upgrades and build an IT budget around the needs of your business.",
  },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    ...buildStandardPageHead({
      path: "/",
      title: "Managed IT Support in London & Cybersecurity | Dastute",
      description:
        "Dastute provides managed IT support, cybersecurity and cloud services for UK businesses. Explore support options, compare costs and request a consultation.",
      ogImage: "https://dastute.co.uk/images/og-home.jpg",
    }),
    scripts: [
      buildServiceListJsonLd("/", [...services]),
      buildFaqJsonLd("/#faq", FAQS.home),
    ].map((data) => ({
      type: "application/ld+json",
      children: JSON.stringify(data),
    })),
  }),
  component: Home,
});

const connections = [
  {
    icon: Network,
    x: 96,
    y: 45,
    label: "Networks",
    color: "#74d99d",
    path: "M96 45 V109 Q96 120 107 120 H219 Q230 120 230 131 V257",
  },
  {
    icon: ShieldCheck,
    x: 433,
    y: 130,
    label: "Security",
    color: "#9a7bff",
    path: "M433 130 H361 Q350 130 350 141 V186 Q350 197 339 197 H295 L230 257",
  },
  {
    icon: Cloud,
    x: 36,
    y: 389,
    label: "Cloud",
    color: "#70baff",
    path: "M36 389 H79 Q90 389 90 378 V335 Q90 324 101 324 H230 V257",
  },
  {
    icon: CodeXml,
    x: 352,
    y: 410,
    label: "Software",
    color: "#ffa550",
    path: "M352 410 H241 Q230 410 230 399 V257",
  },
];

function ServiceNetwork() {
  return (
    <div className="ds-art" aria-hidden="true">
      <svg viewBox="0 0 460 514" fill="none">
        <path
          stroke="#25282e"
          d="M0 141 H90 Q101 141 101 152 V201 Q101 212 112 212 H230 M0 237 H80 Q91 237 91 248 V324 M230 257 H386 Q397 257 397 268 V308 Q397 319 408 319 H460 M230 514 V410 M0 478 H128 Q139 478 139 467 V458 Q139 447 150 447 H230 M230 130 V79 Q230 68 241 68 H356 Q367 68 367 57 V0 M352 410 V448 Q352 459 363 459 H460"
        />
        {connections.map(({ path, color, label }, i) => (
          <g key={label}>
            <path d={path} stroke="#34373f" />
            <path
              className="ds-pulse"
              pathLength="100"
              d={path}
              stroke={color}
              strokeWidth="1.6"
              style={{ animationDelay: -i * 1.1 + "s" }}
            />
          </g>
        ))}
      </svg>
      <div className="ds-hub">
        <div>
          <svg viewBox="0 0 36 36">
            <path
              fill="#087bea"
              d="M2 2h14a16 16 0 0 1 0 32H2l6-8h8a8 8 0 1 0 0-16H8Z"
            />
            <path fill="#4bb7ff" d="M2 12h10l5 6-5 6H2l5-6Z" />
          </svg>
        </div>
      </div>
      {connections.map(({ icon: Icon, x, y, label, color }) => (
        <div
          className="ds-node"
          key={label}
          style={{ left: (x / 460) * 100 + "%", top: (y / 514) * 100 + "%" }}
        >
          <Icon strokeWidth={1.6} color={color} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function Home() {
  return (
    <SiteLayout>
      <div className="ds-home" data-no-reveal>
        <section className="ds-hero">
          <div className="ds-wrap ds-stage">
            <div className="ds-copy">
              <p className="ds-kicker">Managed IT services</p>
              <h1>
                <em>Business</em> IT support{" "}
                <br />
                and cybersecurity
              </h1>
              <p>
                Dastute brings IT support, cloud infrastructure and security
                together for UK businesses. Give your team one place to get
                help, from daily requests to complex migrations.
              </p>
              <div className="ds-actions">
                <Link className="ds-button" to="/contact" hash="enquiry">
                  Request a call <span aria-hidden="true">▸</span>
                </Link>
              </div>
            </div>
            <ServiceNetwork />
          </div>
        </section>
      <Credentials />
        <IndustryScenes />
        <section className="ds-orbit">
          <div className="ds-wrap ds-horizon">
            <div className="ds-earth" aria-hidden="true">
              <div />
            </div>
            <p className="ds-kicker">How we work</p>
            <ol>
              {[
                ["01", "Assess", "Map your systems"],
                ["02", "Plan", "Agree priorities"],
                ["03", "Deliver", "Roll out in stages"],
                ["04", "Support", "Review and improve"],
              ].map(([num, step, detail]) => (
                <li key={num}>
                  Step {num}
                  <ArrowRight aria-hidden="true" className="ds-step-arrow" />
                  <strong>{step}</strong>
                  <span>{detail}</span>
                </li>
              ))}
            </ol>
            <h2>
              One team for your
              <br />
              technology needs
            </h2>
            <Link className="ds-button" to="/process">
              See our process <span aria-hidden="true">▸</span>
            </Link>
          </div>
        </section>
        <section className="ds-wrap ds-block" id="services">
          <p className="ds-kicker">Our services</p>
          <h2>What does your team need?</h2>
          <div className="ds-grid">
            {services.map(({ name, path, description, icon: Icon }) => (
              <Link to={path} key={path}>
                <Icon size={31} strokeWidth={1.6} />
                <h3>
                  {name} <ArrowUpRight size={21} />
                </h3>
                <p>{description}</p>
              </Link>
            ))}
          </div>
          <Link className="ds-text" to="/technology">
            All technology services <ArrowRight size={17} />
          </Link>
        </section>
        <section className="ds-feature">
          <div className="ds-wrap ds-block ds-split">
            <div>
              <p className="ds-kicker">Project example</p>
              <h2>Opening a second office?</h2>
              <p>
                Your first hire at the new site needs a working laptop, secure
                files and a reliable connection on day one. Here is how we would
                plan the move.
              </p>
              <Link className="ds-text" to="/case-studies">
                More project examples <ArrowRight size={18} />
              </Link>
              <a className="ds-text" href="mailto:contact@dastute.co.uk?subject=UK%20supplier%20reference%20request">Ask about UK client references <ArrowRight size={18} /></a>
            </div>
            <ol>
              {[
                [
                  "Map the site",
                  "Check connectivity lead times, floor plans and which applications each team needs.",
                ],
                [
                  "Rehearse the move",
                  "Configure devices, test sign-in and try a video call from each meeting room.",
                ],
                [
                  "Support launch day",
                  "Give staff a clear support contact, log problems and check that backups run.",
                ],
              ].map(([title, text], i) => (
                <li key={title}>
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="ds-wrap ds-block ds-split" id="faq">
          <div>
            <p className="ds-kicker">Before you decide</p>
            <h2>Questions about IT support</h2>
            <Link className="ds-text" to="/pricing">
              Compare pricing models <ArrowRight size={18} />
            </Link>
          </div>
          <div>
            {FAQS.home.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
