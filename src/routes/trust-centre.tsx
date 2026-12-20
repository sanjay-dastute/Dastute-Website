import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Credentials } from "@/components/Credentials";
import {
  buildStandardPageHead,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from "@/lib/seo";

const questions = [
  {
    question: "Is Dastute Cyber Essentials certified?",
    answer:
      "Yes. Dastute Technologies Limited holds Cyber Essentials at the basic level. You can check the certification by company name using the IASME search above.",
  },
  {
    question: "What is Dastute’s ICO registration number?",
    answer:
      "Dastute Technologies Limited is registered with the Information Commissioner’s Office under reference ZC180642.",
  },
  {
    question: "Where is Dastute registered?",
    answer:
      "Dastute Technologies Limited is registered in England and Wales under company number 17019407.",
  },
  {
    question: "Is Dastute ISO 27001 certified?",
    answer:
      "We do not claim ISO 27001 certification. We map relevant controls to ISO 27001 themes and use ISO 27002 guidance to inform implementation.",
  },
  {
    question: "Can Dastute help us prepare for Cyber Essentials?",
    answer:
      "Yes. We can review your systems against the requirements, identify gaps and help your team implement fixes. The certification decision rests with the certification body.",
  },
];
const sections = [
  {
    id: "security",
    heading: "Cybersecurity and risk",
    to: "/services/cyber-security",
    label: "Cybersecurity services",
    items: [
      [
        "NCSC 10 Steps to Cyber Security",
        "We use this UK guidance to review risk management, staff engagement and training, assets, architecture, vulnerabilities, identity and access, data security, logging, incident management and supply chains.",
      ],
      [
        "NIST Cybersecurity Framework 2.0",
        "We use the six NIST CSF functions to organise a security review. Govern and Identify establish ownership and risks. Protect and Detect cover safeguards and monitoring. Respond and Recover guide incident handling and restoration.",
      ],
      [
        "CIS Controls v8.1 and NCSC CAF",
        "We use CIS Critical Security Controls for self-assessment and prioritising safeguards. Where relevant, we map work to the NCSC Cyber Assessment Framework for clients in regulated or critical sectors.",
      ],
      [
        "ISO 27001, ISO 27002 and SOC 2",
        "We map controls to ISO 27001 themes using ISO 27002 guidance. Where a client requires it, the SOC 2 security, availability and confidentiality criteria inform control design.",
      ],
      [
        "Zero Trust and MITRE ATT&CK",
        "We use identity and device checks to limit access. MITRE ATT&CK helps us relate detection and testing to threat behaviours.",
      ],
    ],
  },
  {
    id: "engineering",
    heading: "Secure software development",
    to: "/services/custom-software",
    label: "Custom software development",
    items: [
      [
        "OWASP Top 10 and ASVS",
        "We use the OWASP Top 10 to raise awareness of common web risks. The Application Security Verification Standard provides requirements for reviewing and testing web applications and APIs.",
      ],
      [
        "OWASP SAMM and NIST SSDF",
        "We use these frameworks to review development practices, from design and code review to release checks and vulnerability handling.",
      ],
      [
        "WCAG 2.2 AA",
        "We design with WCAG 2.2 Level AA guidance in mind. We agree testing coverage with each client, including keyboard access, focus, contrast and screen reader support. A conformance assessment requires a separate review.",
      ],
    ],
  },
  {
    id: "operations",
    heading: "Cloud and managed IT",
    to: "/services/managed-it",
    label: "Managed IT support",
    items: [
      [
        "AWS, Microsoft Azure and Google Cloud",
        "These are platforms we work with. We use their Well-Architected guidance to review reliability, security and cost. CIS Benchmarks inform secure configuration where relevant.",
      ],
      [
        "ITIL 4 practices",
        "Incident management helps restore service. Problem management addresses recurring faults. Change enablement helps teams review risks and plan how to roll back a change.",
      ],
    ],
  },
  {
    id: "privacy",
    heading: "Privacy and data protection",
    to: "/privacy-policy",
    label: "Read our privacy policy",
    items: [
      [
        "UK GDPR and Data Protection Act 2018",
        "Our privacy policy explains how we use personal information, why we process it and how to exercise your rights.",
      ],
      [
        "PECR",
        "The Privacy and Electronic Communications Regulations inform our approach to cookies and electronic marketing consent. Read the cookie policy for details of optional analytics.",
      ],
    ],
  },
  {
    id: "sectors",
    heading: "Client readiness and sector requirements",
    to: "/contact",
    label: "Discuss your project scope",
    items: [
      [
        "Healthcare and NHS DSPT",
        "We help healthcare clients prepare for the NHS Data Security and Protection Toolkit by identifying technical gaps and organising evidence.",
      ],
      [
        "Payments and PCI DSS",
        "We help clients identify payment systems in scope and prepare access controls, logging and evidence for assessment.",
      ],
      [
        "Financial services, FCA and DORA",
        "Where relevant, we help financial services clients address operational resilience, recovery testing and supplier risk in line with their FCA or DORA project requirements. Clients retain responsibility for regulatory decisions and submissions.",
      ],
    ],
  },
] as const;

export const Route = createFileRoute("/trust-centre")({
  head: () => ({
    ...buildStandardPageHead({
      path: "/trust-centre",
      title: "Cyber Essentials, ICO Registration & Trust Centre | Dastute",
      description:
        "Check Dastute Technologies Limited’s Cyber Essentials certification, ICO registration ZC180642 and company number 17019407. Review our security practices.",
    }),
    scripts: [
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Trust Centre", path: "/trust-centre" },
      ]),
      buildFaqJsonLd("/trust-centre#faq", questions),
    ].map((data) => ({
      type: "application/ld+json",
      children: JSON.stringify(data),
    })),
  }),
  component: TrustCentre,
});

function TrustCentre() {
  return (
    <SiteLayout>
      <div className="trust-page" data-no-reveal>
        <header className="ds-wrap">
          <p className="ds-kicker">Trust Centre</p>
          <h1>
            Security, privacy and <em>company credentials</em>
          </h1>
          <p>
            Dastute Technologies Limited is a Cyber Essentials certified IT
            services company in the UK. We hold the basic certification and
            provide managed IT support, cybersecurity, cloud services and
            software development.
          </p>
        </header>
        <Credentials full />
        <div className="ds-wrap trust-body">
          <nav aria-label="Trust Centre sections">
            <a href="#credentials">Credentials</a>
            {sections.map((s) => (
              <a href={"#" + s.id} key={s.id}>
                {s.heading}
              </a>
            ))}
            <a href="#faq">Common questions</a>
          </nav>
          <div>
            <p className="trust-note">
              The following frameworks describe how we approach project work.
              They are guidance, obligations or client requirements, separate
              from the credentials listed above.
            </p>
            {sections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2>{section.heading}</h2>
                {section.items.map(([name, description]) => (
                  <div key={name}>
                    <h3>{name}</h3>
                    <p>{description}</p>
                  </div>
                ))}
                <Link to={section.to}>{section.label} ↗</Link>
                {section.id === "privacy" && (
                  <Link to="/cookie-policy">Cookie policy ↗</Link>
                )}
              </section>
            ))}
            <section id="faq">
              <h2>Common questions</h2>
              {questions.map(({ question, answer }) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </section>
            <section>
              <h2>Reviewing Dastute as a supplier?</h2>
              <p>
                Tell us which services you are evaluating and what evidence your
                procurement team needs. Please leave confidential information
                out of the enquiry form.
              </p>
              <Link to="/contact" hash="enquiry">
                Request a supplier review ↗
              </Link>
            </section>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
