import { ProductActions, ProductTrail } from "./ProductFrame";
import { SiteLayout } from "@/components/SiteLayout";
import { FaqSection } from "@/components/FaqSection";
import { Icon } from "@/components/Icon";

const ACCENTS = [
  ["accent-top-blue", "text-blue-500"],
  ["accent-top-emerald", "text-emerald-500"],
  ["accent-top-violet", "text-violet-500"],
  ["accent-top-amber", "text-amber-500"],
  ["accent-top-rose", "text-rose-500"],
];

export const TEXTILE_TITLE =
  "Dastute Textile-ERP | Fibre-to-Dispatch ERP for Textile & Garment Businesses";
export const TEXTILE_DESCRIPTION =
  "Dastute Textile-ERP connects demand, merchandising, purchasing, warehouse, spinning to garmenting, job work, dispatch, GST, payroll, finance and compliance in 67 modules on one always-on core. No per-user licence lock-in.";

const HIGHLIGHTS = [
  ["67", "Product modules"],
  ["8", "Always-on core modules"],
  ["5", "End-to-end stages: Demand → Product & Plan → Supply → Make → Deliver"],
  ["1", "Stock, GST and books posting core"],
  ["0", "Per-user licence lock-in"],
];

const PROBLEMS = [
  "Sales promises delivery without seeing yarn, fabric, capacity or job-work status.",
  "Merchandisers track styles, samples, approvals and time-and-action dates in spreadsheets.",
  "Purchase, stores and production keep different stock truths, so shortages appear too late.",
  "Lots lose identity between spinning, weaving, dyeing, finishing, cutting and packing.",
  "Job workers hold material that finance cannot value and production cannot trace.",
  "Quality failures are found after value has been added, not at the process that caused them.",
  "GST, e-invoice, e-way bill, export documents and accounts are reconciled after dispatch.",
  "Payroll, piece rates, attendance, energy and machine cost never meet the order cost.",
  "Approvals sit in inboxes and messaging apps with no audit trail.",
  "Every new user adds another software licence bill.",
];

const FLOW = [
  ["Demand", "Capture orders from buyers, agents, shops and online stores by style, size and colour."],
  ["Product and plan", "Approve samples, cost materials and labour, then schedule production against delivery dates."],
  ["Supply", "Raise purchase orders, check incoming materials and record stock by warehouse and bin."],
  ["Make", "Track spinning, weaving, dyeing and garment production across your factory and outside workshops."],
  ["Deliver", "Pack and dispatch orders, prepare export documents and GST invoices, then track payments."],
];

type Group = { title: string; items: [string, string][]; note?: string };

const FEATURES: Group[] = [
  {
    title: "Demand: win and book the order",
    items: [
      ["CRM, leads and field visits", "Enquiries, buyer history, follow-ups, visit reports and conversion tracking, so no enquiry dies in a notebook."],
      ["Sales orders, size-colour", "Orders by style, size, colour, quantity, rate, delivery date and tolerance, with order status visible to merchandising, planning and finance."],
      ["Agents, brokers and schemes", "Agent commission, broker terms, incentive schemes and settlement linked to the orders they actually brought."],
      ["Export sales and LC", "Export orders, letter-of-credit terms, shipment windows and document requirements tracked before the goods are ready, not after."],
      ["Customer and buyer portal", "Buyers see order status, approvals and documents in a controlled portal instead of chasing email threads."],
      ["Retail POS", "Point of sale connected to the same stock and accounts, for factory outlets and retail counters."],
      ["E-commerce and marketplaces", "Online orders, listings and channel stock connected to warehouse and dispatch."],
    ],
  },
  {
    title: "Product and plan: know the cost before you commit",
    items: [
      ["Style and BOM", "Styles, variants, bill of materials, consumption, wastage and version control. One approved BOM drives costing, purchase and production."],
      ["Sampling and PLM", "Sample requests, developments, approvals, comments and cost of sampling, from first proto to production-ready style."],
      ["Time-and-action calendar", "Every order milestone - lab dip, fit, trims, fabric, cutting, sewing, inspection, shipment - with owners, due dates and delay alerts."],
      ["Production planning", "Capacity-aware planning across processes, lines and job workers, with material requirement planning from confirmed orders."],
      ["Costing", "Pre-costing and post-costing by style and order: yarn, fabric, trims, process, job work, labour, energy, wastage and overhead, compared with the price actually booked."],
    ],
  },
  {
    title: "Supply: buy right, receive right, store right",
    items: [
      ["Procurement", "Requisitions, supplier quotations, comparison, purchase orders, approval routes and delivery follow-up."],
      ["Gate pass and security", "Inward and outward gate entries linked to purchase orders, job-work challans and dispatch, so nothing enters or leaves unrecorded."],
      ["Warehouse and bins", "Multi-warehouse, bin-level stock with lot, batch, shade, roll and carton identity; put-away, picking, transfer and cycle counting."],
      ["Quality, AQL and CAPA", "Incoming, in-process and final inspection; AQL sampling; defect recording; corrective and preventive action that closes the loop."],
      ["Barcode warehouse", "Barcode-driven receipt, movement and dispatch to cut manual entry errors."],
      ["Dead stock", "Ageing, slow-moving and dead-stock visibility with clearance routes, so blocked working capital is seen early."],
    ],
  },
  {
    title: "Make: yarn, fabric, garment and job work",
    items: [
      ["Fibre and bales", "Bale receipt, mixing, lot identity and consumption from the first process."],
      ["Spinning", "Production by count and lot, realisation, waste and machine performance."],
      ["Yarn QC", "Yarn quality results linked to the lots that production will actually consume."],
      ["Warping and sizing", "Beam planning, sizing recipes, set length and consumption."],
      ["Weaving", "Loom allocation, production, efficiency, defects and fabric roll identity."],
      ["Knitting", "Machine, gauge, diameter, production and fabric quality by lot."],
      ["Dyeing and wet processing", "Recipes, shade matching, re-dye tracking, chemical consumption and process cost."],
      ["Printing", "Print orders, screens and repeats, colourways and production tracking."],
      ["Finishing", "Finishing routes, width, GSM, shrinkage and final fabric quality."],
      ["Cutting and markers", "Marker planning, lay and cut orders, fabric utilisation and cut-piece tracking."],
      ["Embroidery and trims", "Embroidery orders, stitch counts, trims issue and consumption."],
      ["Sewing lines", "Line loading, bundle tracking, piece rates, efficiency and output by style and operation."],
      ["Washing and finishing", "Wash recipes, batches, effects, rewash and garment finishing."],
      ["Packing and cartons", "Packing lists, carton identity, size-colour assortment and dispatch-ready stock."],
      ["Job work", "Material issued to job workers, process tracking, receipt, shortage, rate and payment - with stock and value visible while material is outside your gate."],
      ["Job-worker app", "Job workers confirm receipt, progress and dispatch from a simple mobile view."],
      ["Lot traceability", "Trace a lot forward to customers and backward to fibre, process and job worker for buyer compliance and recall response."],
    ],
  },
  {
    title: "Deliver: dispatch, export and get paid",
    items: [
      ["Dispatch", "Picking, packing, vehicle, transporter, delivery challan and proof of delivery."],
      ["Export documents", "Commercial invoice, packing list, shipping instructions and export documentation from the same order and packing data."],
      ["GST invoicing core", "Tax invoice, e-invoice IRN and e-way bill generated from dispatch data, not re-typed."],
    ],
  },
  {
    title: "People: attendance to payroll",
    items: [
      ["HR and attendance", "Employee records, attendance, shifts, leave and statutory registers."],
      ["Payroll and labour law", "Salary, piece-rate earnings, overtime, PF, ESI, professional tax, TDS and payslips, with labour cost flowing back to production."],
      ["Worker app", "Workers see attendance, earnings and notices in a simple mobile experience."],
      ["Self-service and expenses", "Leave, expense claims, approvals and employee documents without paper forms."],
    ],
    note: "English-only print: HR letters, payslips and statutory print outputs are produced in clean English layouts designed for audit and employee records.",
  },
  {
    title: "Plant: machines, energy and transport",
    items: [
      ["Maintenance", "Preventive and breakdown maintenance, spares, work orders and machine history."],
      ["Utilities and energy", "Power, steam, water and fuel recording, with energy cost visible by process."],
      ["Fleet and own transport", "Vehicles, trips, fuel, maintenance and delivery cost."],
    ],
  },
  {
    title: "Finance and tax: books that match operations",
    items: [
      ["GST invoicing", "GST-compliant invoicing, credit and debit notes, e-invoice and e-way bill workflows."],
      ["GST returns and 2B match", "GSTR preparation, input-credit matching and exception lists before filing."],
      ["Accounts and banking", "General ledger, journals, receivables, payables, bank reconciliation, payments, receipts and financial statements."],
      ["Assets, budgets and consolidation", "Fixed assets, depreciation, budgets, cost centres and multi-company consolidation."],
      ["Tally sync", "Keep Tally in step during transition or for CA workflows, with controlled, auditable synchronisation."],
      ["Insurance and claims", "Policies, renewals, claims and document tracking."],
    ],
    note: "Multi-company, multi-currency, multi-warehouse and cost-centre reporting are part of the core design, not add-ons.",
  },
  {
    title: "Compliance: buyer-ready, audit-ready",
    items: [
      ["ESG, buyer compliance and DPP", "Buyer compliance requirements, sustainability data and digital product passport."],
      ["Safety and Factories Act", "Safety checks, incidents, statutory registers and compliance calendars."],
      ["Internal audit", "Audit plans, observations, supporting documents and closure tracking."],
      ["Integration hub", "A controlled hub for external integrations, APIs, webhooks and scheduled data exchange with your existing tools."],
    ],
  },
  {
    title: "Insight and tools",
    items: [
      ["Analytics", "Dashboards for orders, production, stock, quality, cost, receivables and delivery performance."],
      ["AI copilot", "Ask questions in plain language, summarise records and surface exceptions, with human approval for sensitive actions."],
      ["No-code studio", "Fields, forms, workflows, print templates and reports configured without waiting for a vendor release."],
      ["Migration", "Structured import of masters, opening stock, balances and history with validation checks."],
      ["CA portal", "Controlled access for your chartered accountant to books, GST and audit documents."],
      ["Licensing", "Module entitlements and licence control by company and user role."],
      ["Helpdesk", "Internal support tickets linked to users, modules and records."],
    ],
  },
];

const CORE: [string, string][] = [
  ["Platform and entitlements", "Companies, modules on/off, configuration and upgrade control."],
  ["Masters", "Items, styles, customers, suppliers, processes, taxes and every shared master."],
  ["Stock ledger", "One stock truth: quantity, lot, location, valuation and movement history."],
  ["GST invoicing", "Tax documents generated from operations."],
  ["Accounts and banking", "Journals posted from operations, not re-entered."],
  ["Users, roles and audit", "Role-based access, MFA, approval limits and a full audit trail."],
  ["WhatsApp and alerts", "Approvals, alerts and notifications where your team already works."],
  ["Approvals and tasks", "Approval routes, task inbox and escalation for sensitive actions."],
];

const PREMIUM = [
  "Permission- and entitlement-filtered navigation: users see only what their role and licence allow.",
  "Command search, notifications, company switcher and profile in one consistent header.",
  "Clear empty states and live KPI dashboards for every role.",
  "Accessible, responsive screens for office, floor, warehouse and management.",
  "English-only print and HR letters with clean, audit-ready layouts.",
];

const AI: [string, string][] = [
  ["AI invoice capture", "Read supplier invoices and prepare payable entries for approval."],
  ["AI approval assistant", "Summarise purchase requests, budget impact and supplier history before approval."],
  ["AI cash-flow insight", "Highlight overdue receivables, upcoming payables and unusual spend."],
  ["AI stock and demand signals", "Flag slow-moving stock, shortage risk and reorder suggestions."],
  ["AI report assistant", "Ask finance and operations questions in plain language."],
  ["AI anomaly checks", "Spot duplicate invoices, price changes, mismatched receipts and unusual postings."],
];

const BENEFITS = [
  "One version of the truth across sales, merchandising, production, warehouse, quality and finance.",
  "Order cost known before commitment, and actual cost known after dispatch.",
  "Lot traceability from fibre to carton for buyer compliance and faster root-cause analysis.",
  "Stock accuracy before you buy, promise delivery or start a process.",
  "Job-work material and value visible outside your gate.",
  "GST, e-invoice and e-way bill from dispatch data, with returns matched before filing.",
  "Payroll and piece-rate cost connected to the orders that created it.",
  "Approval control without slowing the team down.",
  "Add users without a per-user software licence penalty.",
  "Change fields, workflows, print formats and reports as the business changes.",
];

const OPTIONS: [string, [string, string][]][] = [
  ["Deployment options", [
    ["Your cloud", "Run the platform in a cloud account you control."],
    ["Dastute managed cloud", "We host, monitor, back up and update the platform for you."],
    ["Private server", "Deploy inside your network where data control or regulation requires it."],
    ["Pilot first", "Start with one module, one team or one location, then expand across teams and locations."],
  ]],
  ["Customisation options", [
    ["Configuration", "Fields, forms, roles, approvals, reports and print templates."],
    ["Workflow design", "Routing, alerts, checks and automation around your process."],
    ["Custom modules", "New features built as separate modules, so core upgrades stay cleaner."],
    ["Integrations", "APIs, webhooks, file exchange and scheduled data sync with your existing tools."],
    ["Mobile and portal access", "Customer, employee, supplier, job-worker or partner views where needed."],
  ]],
];

const SUPPORT = [
  "Implementation and data migration",
  "User training and admin training",
  "Hypercare after go-live",
  "Managed support, updates, backups and monitoring",
  "Ongoing optimisation and new module rollout",
];

const COMPARISON: [string, string, string][] = [
  ["Software licence", "Per-user or per-module fees that grow with the team", "No per-user software licence lock-in"],
  ["Textile fit", "Generic manufacturing, textile needs customised at cost", "Built for fibre-to-garment flow, lots, shades, job work and piece rates"],
  ["Customisation", "Often vendor-led, slow and expensive", "Fields, workflows, reports, APIs and modules customised by Dastute"],
  ["Rollout", "Big programme before value is seen", "Start with one module and expand in phases"],
  ["Data control", "Hosting and exit terms can be restrictive", "Your cloud, private server or Dastute managed cloud"],
  ["Integration", "Connectors may need extra licences", "API-first integration across Dastute modules and your tools"],
  ["Support", "Ticket queues and partner layers", "Direct Dastute team for setup, training and optimisation"],
  ["Change speed", "Priorities depend on the vendor", "Your priority features scoped and built as modules"],
  ["Total cost", "Licence, implementation, hosting and change cost stack up", "Pay for setup, hosting, support and custom work you choose"],
];

const SECURITY = [
  "Role-based access by team, location, module and record type",
  "Mandatory multi-factor authentication and tenant isolation",
  "Approval workflows and limits for sensitive actions",
  "Audit history for key record changes and postings",
  "IP allow-listing, idle logout and single sign-on options",
  "Encrypted secrets, secure credential storage and redacted structured logging",
  "Upload scanning and refusal of infected or unscanned files",
  "Backup and restore planning for go-live",
  "Hosting choice for data control and compliance needs",
  "Human approval controls for AI-assisted actions",
];

const PROCESS = [
  ["01", "Discovery and blueprint", "We map your current process, data, roles, approvals and reports: order flow, process routes, job work, costing, GST and payroll. You get a written blueprint before build work starts."],
  ["02", "Configuration and integration", "We configure modules, custom fields, workflows, roles, print templates and integrations. Data migration is prepared and tested."],
  ["03", "Testing and training", "Your team tests real scenarios - a live order from enquiry to dispatch. We train users and admins by role, fix issues and prepare go-live checks."],
  ["04", "Go-live and support", "We manage cutover, hypercare, backups, monitoring and ongoing optimisation. New modules can be added in phases."],
];

const SECTORS = [
  "Spinning, weaving, knitting and processing mills",
  "Garment manufacturers and exporters",
  "Home textiles and made-ups",
  "Job-work and processing units",
  "Textile traders, distributors and wholesalers",
  "Retail and e-commerce textile brands",
  "Integrated textile groups with multiple companies and locations",
];

export const TEXTILE_FAQS = [
  { question: "Can Dastute Textile-ERP replace our spreadsheets and accounting package?", answer: "Yes, in most SME and mid-market cases. We map your chart of accounts, tax rules, approval routes, process routes and reports first. Then we migrate opening balances, customers, suppliers, items, lots and stock with validation checks." },
  { question: "Can we start with one area only?", answer: "Yes. Start with sales and warehouse, production and job work, or finance and GST - then add modules when the team is ready. The always-on core keeps posting correct as you expand." },
  { question: "Does it handle job work properly?", answer: "Yes. Material issued, process progress, receipt, shortage, rate and payment are tracked with stock and value visible while material is with the job worker, and job workers can confirm from a mobile app." },
  { question: "Can it trace a lot from fibre to dispatch?", answer: "Yes. Lot identity is carried through processes, warehouse, cutting, packing and dispatch, so buyer compliance, quality investigation and recall response start from data, not memory." },
  { question: "Can we start with finance only?", answer: "Yes. Start with finance, GST and purchasing, then add inventory, manufacturing, people or POS when the team is ready. Modular rollout keeps risk and cost under control." },
  { question: "Can it handle more than one company or currency?", answer: "Yes. Multi-company, multi-currency, cost centre and warehouse structures can be configured during setup. Reporting rules are agreed with your finance team for go-live." },
  { question: "Is the software licence really free?", answer: "Dastute does not charge a per-user software licence fee for the platform. You pay for setup, migration, customisation, hosting, support and training that you choose. We scope those costs clearly before work starts." },
  { question: "Can we add features later?", answer: "Yes. New fields, workflows, reports, integrations and modules can be added in phases. That is the point of the platform. Your process can grow without replacing the system." },
  { question: "What languages does print support?", answer: "Print and HR letters are English-only, with clean layouts designed for audit, buyer and employee records." },
];

function Kicker({ dark, children }: { dark?: boolean; children: string }) {
  return (
    <span className={`font-mono text-[10px] uppercase tracking-[0.2em] block mb-4 ${dark ? "text-blue-400" : "text-blue-600"}`}>
      {children}
    </span>
  );
}

function Check({ tone, children }: { tone: string; children: string }) {
  return (
    <li className="flex items-start gap-2">
      <Icon name="fa-check" className={tone + " mt-1 shrink-0"} /> <span>{children}</span>
    </li>
  );
}

export function TextileErp() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="section-hero-dark">
        <div className="relative max-w-7xl mx-auto">
          <ProductTrail name="Dastute Textile-ERP" />
          <h1 className="ds-title max-w-5xl text-balance text-white">
            From fibre to dispatch, one record for the whole textile business
          </h1>
          <p className="ds-intro max-w-3xl">
            Stop running orders in one place, stock in another, production on paper and accounts at
            month-end. Dastute Textile-ERP connects demand, product development, purchasing, warehouse,
            spinning, weaving, knitting, dyeing, printing, finishing, garmenting, job work, dispatch,
            export, people, plant, finance, GST, compliance and insight in one system - so every
            department works from the same live record, from enquiry to invoice and from bale to
            packed carton.
          </p>
          <ProductActions flow />
        </div>
      </section>

      {/* Highlights */}
      <section className="border-b border-border bg-background">
        <div className="product-stats max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5">
          {HIGHLIGHTS.map(([value, label]) => (
            <div key={label} className="p-6 md:p-8 border-r border-border last:border-r-0 flex flex-col justify-center">
              <div className="text-xl md:text-2xl font-bold text-slate-900">{value}</div>
              <div className="mt-1 text-sm text-muted-foreground font-mono uppercase tracking-wider">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Problems */}
      <section className="section-gradient border-b border-border">
        <div className="max-w-7xl mx-auto p-6 py-16 md:py-24">
          <div className="mb-12 max-w-3xl">
            <Kicker>/ The problem</Kicker>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">Problems this solves</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROBLEMS.map((item, i) => (
              <article key={item} className={`glass-card-strong rounded-3xl p-8 ${ACCENTS[i % ACCENTS.length][0]}`}>
                <p className="text-base font-semibold text-slate-900 leading-relaxed">{item}</p>
              </article>
            ))}
          </div>
          <p className="mt-12 max-w-4xl text-lg text-muted-foreground leading-relaxed">
            Dastute Textile-ERP is built around the way textile businesses actually flow: work moves
            left to right from order to delivery, every module sits on an always-on core, and stock,
            GST and journals post through that core in one transaction.
          </p>
        </div>
      </section>

      {/* Product flow */}
      <section id="flow" className="section-dark">
        <div className="max-w-7xl mx-auto p-6 py-16 md:py-24">
          <div className="mb-12 max-w-3xl">
            <Kicker dark>/ Product flow</Kicker>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">One flow, every department</h2>
          </div>
          <ol className="textile-steps">
            {FLOW.map(([title, description], i) => (
              <li key={title} className="glass-card-dark rounded-2xl">
                <span className="font-mono text-sm text-blue-400" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <p className="text-sm text-slate-300">{description}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-lg text-slate-300 leading-relaxed max-w-4xl">
            Around that flow sit People (HR, attendance, payroll, worker app, self-service), Plant
            (maintenance, utilities and energy, fleet), Finance and tax (GST returns, assets, Tally sync,
            insurance), Compliance (ESG and buyer compliance, safety, internal audit) and Insight and
            tools (analytics, AI copilot, no-code studio, migration, CA portal, licensing, helpdesk).
          </p>
          <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-4xl">
            Under everything is the always-on core: platform and entitlements, masters, stock ledger,
            GST invoicing, accounts and banking, users, roles and audit, WhatsApp and alerts, approvals
            and tasks. Every module depends on the core; no core table points back to an optional
            module. Switch a module off and the rest of the business keeps posting correctly.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto p-6 py-16 md:py-24">
          <div className="mb-12">
            <Kicker>/ Deep dive</Kicker>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">Features</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            {FEATURES.map((group, i) => {
              const [accent, tone] = ACCENTS[i % ACCENTS.length];
              return (
                <div key={group.title} className={`glass-card-strong p-8 rounded-3xl ${accent}`}>
                  <h3 className="text-2xl font-bold text-slate-900 mb-6">{group.title}</h3>
                  <ul className="space-y-4 text-sm text-slate-700">
                    {group.items.map(([name, desc]) => (
                      <li key={name}>
                        <strong className="text-slate-900">{name}</strong>
                        <p className="mt-1 text-muted-foreground leading-relaxed">{desc}</p>
                      </li>
                    ))}
                  </ul>
                  {group.note && (
                    <p className="mt-6 text-sm font-medium text-slate-900 leading-relaxed">{group.note}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core */}
      <section className="section-gradient border-b border-border">
        <div className="max-w-7xl mx-auto p-6 py-16 md:py-24">
          <div className="mb-12 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">The always-on core</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE.map(([name, desc]) => (
              <div key={name} className="bg-white p-6 rounded-2xl border border-border shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{name}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 max-w-3xl mx-auto text-center text-lg text-muted-foreground leading-relaxed">
            The posting core writes stock, GST and journals in one transaction. Approvals reach the
            owner on WhatsApp, with tasks and escalation in the approvals inbox. That is the difference
            between an ERP and a collection of screens.
          </p>
        </div>
      </section>

      {/* Premium experience */}
      <section className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto p-6 py-16 md:py-24">
          <div className="mb-12 max-w-3xl">
            <Kicker>/ Premium experience</Kicker>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-6">
              A premium SaaS look, across the whole application
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Dastute Textile-ERP is designed as a modern premium SaaS product: deep-navy navigation,
              violet accent, light workspace, KPI cards, production and inventory charts, and fabric
              imagery on the main dashboard - with the same look carried through every module, mobile
              view, portal and print output.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PREMIUM.map((item) => (
              <div key={item} className="glass-card-strong p-6 rounded-2xl">
                <p className="text-sm font-semibold text-slate-900 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI */}
      <section className="section-dark">
        <div className="max-w-7xl mx-auto p-6 py-16 md:py-24">
          <div className="mb-12 max-w-3xl">
            <Kicker dark>/ AI built in</Kicker>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-6">AI features</h2>
            <p className="text-lg text-slate-300 leading-relaxed">
              AI is built into this product, not added as a separate experiment. Sensitive actions can
              require human approval, and every AI workflow can be limited by role, record type and audit
              rules.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AI.map(([title, desc]) => (
              <div key={title} className="glass-card-dark rounded-3xl p-6 relative overflow-hidden">
                <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center font-semibold text-white">
            AI never posts silently: it prepares, summarises and flags - your people approve.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto p-6 py-16 md:py-24">
          <div className="mb-12 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">Benefits</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BENEFITS.map((item) => (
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
            {OPTIONS.map(([title, items]) => (
              <div key={title} className="bg-white p-6 rounded-2xl border border-border shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-4">{title}</h3>
                <ul className="space-y-3 text-sm text-slate-700">
                  {items.map(([t, d]) => (
                    <li key={t}>
                      <strong className="text-slate-900">{t}:</strong> {d}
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
            <Kicker>/ Why switch</Kicker>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-6">
              Why choose Dastute instead of a traditional enterprise framework?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Large proprietary platforms can be powerful. They can also bring per-user licence growth,
              long implementation cycles, vendor lock-in and heavy cost for every change. Generic ERPs
              also struggle with textile reality: size-colour orders, lots and shades, process routes,
              job work, piece rates and buyer compliance become expensive customisation. Dastute
              Textile-ERP starts from textile flow and gives businesses control, speed and customisation
              without the licence trap.
            </p>
          </div>
          <div className="glass-card-strong rounded-3xl overflow-x-auto">
            <table className="product-table w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="p-5 font-mono text-xs uppercase tracking-wider text-muted-foreground">Decision point</th>
                  <th scope="col" className="p-5 font-mono text-xs uppercase tracking-wider text-muted-foreground">Traditional enterprise framework</th>
                  <th scope="col" className="p-5 font-mono text-xs uppercase tracking-wider text-blue-600">Dastute Textile-ERP</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map(([point, old, ours]) => (
                  <tr key={point} className="border-b border-border last:border-b-0">
                    <th scope="row" className="p-5 font-bold text-slate-900">{point}</th>
                    <td data-label="Traditional enterprise framework" className="p-5 text-muted-foreground">{old}</td>
                    <td data-label="Dastute Textile-ERP" className="p-5 font-medium text-slate-900">{ours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-8 max-w-3xl text-sm text-muted-foreground leading-relaxed">
            <strong className="text-slate-900">Fit note:</strong> if you need a very specific
            certified industry module from a large vendor, we will tell you during discovery. Dastute is
            strongest where you want a connected textile platform, custom workflows, data control and
            lower licence burden.
          </p>
        </div>
      </section>

      {/* Security */}
      <section className="section-gradient border-b border-border">
        <div className="max-w-7xl mx-auto p-6 py-16 md:py-24">
          <div className="mb-12 max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">Security and governance</h2>
          </div>
          <div className="grid product-flow gap-6">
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
            <Kicker dark>/ Methodology</Kicker>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Implementation process</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map(([num, title, desc]) => (
              <div key={num} className="glass-card-dark rounded-3xl p-6 relative overflow-hidden">
                <div className="font-mono text-sm text-blue-400 mb-4">{num}</div>
                <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-20 pt-16 border-t border-white/10 text-center">
            <h3 className="text-2xl font-bold text-white mb-8">Best-fit sectors</h3>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {SECTORS.map((s) => (
                <span key={s} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-slate-300">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqSection title="Frequently asked questions" items={TEXTILE_FAQS} />

      {/* CTA */}
      <section className="bg-background">
        <div className="max-w-4xl mx-auto p-6 py-24 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6">
            See your order flow in one system
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Bring one real order - enquiry, style, BOM, purchase, production, job work, quality,
            dispatch, invoice - and we will walk it through Dastute Textile-ERP end to end.
          </p>
          <ProductActions centered />
        </div>
      </section>
    </SiteLayout>
  );
}
