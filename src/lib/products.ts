export type FeatureGroup = { title: string; items: string[] };
export type ProductFaqItem = { question: string; answer: string };

export interface ProductPage {
  slug: string;
  name: string;
  seoTitle: string;
  description: string;
  headline: string;
  intro: string;
  problems: string[];
  features: FeatureGroup[];
  ai: [string, string][];
  benefits: string[];
  sectors: string[];
  faqs: ProductFaqItem[];
  highlights: { value: string; label: string }[];
}

export const HIGHLIGHTS = [
  { value: "7", label: "Connected modules" },
  { value: "0", label: "Per-user licence lock-in" },
  { value: "Fully", label: "Customisable" },
  { value: "Your cloud", label: "Or managed cloud" },
];

export const AI_NOTE =
  "AI is built into this product, not added as a separate experiment. Sensitive actions can require human approval, and every AI workflow can be limited by role, record type and audit rules.";

export const OPTIONS: { title: string; items: [string, string][] }[] = [
  {
    title: "Deployment options",
    items: [
      ["Your cloud", "Run the platform in a cloud account you control."],
      ["Dastute managed cloud", "We host, monitor, back up and update the platform for you."],
      ["Private server", "Deploy inside your network where data control or regulation requires it."],
      ["Pilot first", "Start with one module, one team or one location, then expand after proof."],
    ],
  },
  {
    title: "Customisation options",
    items: [
      ["Configuration", "Fields, forms, roles, approvals, reports and templates."],
      ["Workflow design", "Routing, alerts, checks and automation around your process."],
      ["Custom modules", "New features built as separate modules, so core upgrades stay cleaner."],
      ["Integrations", "APIs, webhooks, file exchange and scheduled data sync with your existing tools."],
      ["Mobile and portal access", "Customer, employee, supplier or partner views where needed."],
    ],
  },
];

export const SUPPORT = [
  "Implementation and data migration",
  "User training and admin training",
  "Hypercare after go-live",
  "Managed support, updates, backups and monitoring",
  "Ongoing optimisation and new module rollout",
];

export const COMPARISON: [string, string, string][] = [
  ["Software licence", "Per-user or per-module fees that grow with the team", "Dastute-built platform with no per-user software licence lock-in"],
  ["Customisation", "Often vendor-led, slow and expensive", "Fields, workflows, reports, APIs and modules customised by Dastute"],
  ["Rollout", "Big programme before value is seen", "Start with one module and expand in phases"],
  ["Data control", "Hosting and exit terms can be restrictive", "Your cloud, private server or Dastute managed cloud"],
  ["Integration", "Connectors may need extra licences", "API-first integration across Dastute modules and your tools"],
  ["Support", "Ticket queues and partner layers", "Direct Dastute team for setup, training and optimisation"],
  ["Change speed", "Roadmap depends on the vendor", "Your priority features can be scoped and built as modules"],
  ["Total cost", "Licence, implementation, hosting and change cost stack up", "Pay for setup, hosting, support and custom work you choose"],
];

export const SECURITY = [
  "Role-based access by team, location and record type",
  "Approval workflows for sensitive actions",
  "Audit history for key record changes",
  "Backup and restore planning before go-live",
  "Hosting choice for data control and compliance needs",
  "Human approval controls for AI-assisted actions",
];

export const PROCESS = [
  { num: "01", title: "Discovery and blueprint", desc: "We map your current process, data, roles, approvals and reports. You get a written blueprint before build work starts." },
  { num: "02", title: "Configuration and integration", desc: "We configure modules, custom fields, workflows, roles, templates and integrations. Data migration is prepared and tested." },
  { num: "03", title: "Testing and training", desc: "Your team tests real scenarios. We train users and admins by role, fix issues and prepare go-live checks." },
  { num: "04", title: "Go-live and support", desc: "We manage cutover, hypercare, backups, monitoring and ongoing optimisation. New modules can be added in later phases." },
];

const COMMON_FAQS: ProductFaqItem[] = [
  {
    question: "Is the software licence really free?",
    answer:
      "Dastute does not charge a per-user software licence fee for the platform. You pay for setup, migration, customisation, hosting, support and training that you choose. We scope those costs clearly before work starts.",
  },
  {
    question: "Can we add features later?",
    answer:
      "Yes. New fields, workflows, reports, integrations and modules can be added in phases. That is the point of the platform. Your process can grow without replacing the system.",
  },
];

const tail =
  "Built and customised by Dastute for your business sector, with no per-user software licence lock-in.";

export const PRODUCTS: ProductPage[] = [
  {
    slug: "erp",
    highlights: [{ value: "24", label: "Finance to production features" }, { value: "6", label: "AI features built in" }, { value: "Multi", label: "Company, currency, warehouse" }, { value: "0", label: "Per-user licence lock-in" }],
    name: "Dastute Textile-ERP",
    seoTitle: "ERP Software UK | Finance, Inventory and Operations | Dastute",
    description: `Dastute ERP connects finance, purchasing, sales, inventory, manufacturing and projects. ${tail}`,
    headline: "From fibre to dispatch, one record for the whole textile business",
    intro:
      "Stop running orders in one place, stock in another, production on paper and accounts at month-end. Dastute Textile-ERP connects demand, production, job work, dispatch, GST, people and finance in one system, from enquiry to invoice and from bale to packed carton.",
    problems: [
      "Finance cannot see stock or purchase commitments in real time",
      "Approvals sit in inboxes with no audit trail",
      "Invoices do not match receipts and orders",
      "Reports take days because data lives in spreadsheets",
      "Every new user adds another software licence bill",
    ],
    features: [
      { title: "Finance and accounting", items: ["General ledger, journals and chart of accounts", "Accounts payable and accounts receivable", "Bank reconciliation and payment workflows", "Tax, VAT and multi-currency transactions", "Multi-company and cost centre reporting", "Budgets, assets, depreciation and financial statements"] },
      { title: "Sales and purchasing", items: ["Quotations, sales orders and invoicing", "Price lists, discounts and credit control", "Purchase requisitions and approval routes", "Supplier quotations and purchase orders", "Goods receipt and invoice matching", "Supplier and customer record management"] },
      { title: "Inventory and manufacturing", items: ["Multi-warehouse stock visibility", "Batch, serial number and expiry tracking", "Reorder levels and stock valuation", "Bill of materials and work orders", "Production planning and job cards", "Quality checks and subcontracting workflows"] },
      { title: "Projects, POS and reporting", items: ["Projects, tasks, timesheets and billing", "Point of sale connected to stock and accounts", "Custom dashboards and scheduled reports", "Role-based access and approval history", "Document attachments and audit records", "API and webhook integrations"] },
    ],
    ai: [
      ["AI invoice capture", "Read supplier invoices and prepare payable entries for approval"],
      ["AI approval assistant", "Summarise purchase requests, budget impact and supplier history"],
      ["AI cash-flow insight", "Highlight overdue receivables, upcoming payables and unusual spend"],
      ["AI stock and demand signals", "Flag slow-moving items, shortage risk and reorder suggestions"],
      ["AI report assistant", "Ask finance and operations questions in plain language"],
      ["AI anomaly checks", "Spot duplicate invoices, price changes and mismatched receipts"],
    ],
    benefits: [
      "One version of the truth across sales, merchandising, production, warehouse, quality and finance",
      "Order cost known before commitment, and actual cost known after dispatch",
      "Lot traceability from fibre to carton for buyer compliance",
      "Approval control without slowing the team down",
      "Add users without a per-user software licence penalty",
      "Change fields, workflows and reports as the business changes",
    ],
    sectors: ["Manufacturing and engineering", "Distribution and wholesale", "Retail and e-commerce", "Healthcare operations", "Construction and project businesses", "Professional services"],
    faqs: [
      { question: "Can Dastute ERP replace our spreadsheets and accounting package?", answer: "Yes, in most SME and mid-market cases. We map your chart of accounts, tax rules, approval routes and reports first. Then we migrate opening balances, customers, suppliers, items and stock with validation checks." },
      { question: "Can we start with finance only?", answer: "Yes. Start with finance and purchasing, then add inventory, manufacturing, projects or POS when the team is ready. Modular rollout keeps risk and cost under control." },
      { question: "Can it handle more than one company or currency?", answer: "Yes. Multi-company, multi-currency, cost centre and warehouse structures can be configured during setup. Reporting rules are agreed with your finance team before go-live." },
      ...COMMON_FAQS,
    ],
  },
  {
    slug: "hrms",
    highlights: [{ value: "Hire to exit", label: "One employee record" }, { value: "6", label: "AI features built in" }, { value: "Payroll", label: "Included with approvals" }, { value: "0", label: "Licence cost per head" }],
    name: "Dastute HRMS",
    seoTitle: "HRMS Software UK | HR, Attendance, Leave and Payroll | Dastute",
    description: `Dastute HRMS manages employee records, recruitment, attendance, leave, payroll, expenses and performance. ${tail}`,
    headline: "People, attendance, leave and payroll in one place",
    intro:
      "HR should not depend on scattered files and last-minute payroll corrections. Dastute HRMS keeps the full employee lifecycle together, with approvals and access control built in.",
    problems: [
      "Employee data is split across files, inboxes and payroll sheets",
      "Leave and attendance approvals are hard to trace",
      "Pay changes reach payroll without clear approval",
      "Managers cannot see team availability quickly",
      "Sensitive HR data is visible to too many people",
    ],
    features: [
      { title: "Employee lifecycle", items: ["Employee records and organisation structure", "Recruitment, applicants and interview stages", "Onboarding tasks and document collection", "Role changes, transfers and promotions", "Employee self-service portal", "Offboarding checklists and exit records"] },
      { title: "Attendance and leave", items: ["Shift planning and attendance capture", "Leave types, balances and accrual rules", "Holiday calendars by location", "Manager approval workflows", "Overtime and absence reporting", "Timesheets for project and client work"] },
      { title: "Payroll and expenses", items: ["Salary structures and pay components", "Payroll runs, payslips and payroll reports", "Tax and deduction configuration by country rules", "Expense claims with receipt upload", "Loans, advances and adjustments", "Payroll approval and audit history"] },
      { title: "Performance and growth", items: ["Goals, appraisals and review cycles", "Training records and skill tracking", "Asset issue and return tracking", "HR letters and document templates", "Custom HR reports and dashboards", "API integration with ERP and finance"] },
    ],
    ai: [
      ["AI recruitment screening", "Summarise applicants against the role requirements for HR review"],
      ["AI onboarding assistant", "Prepare task lists, document reminders and first-week guidance"],
      ["AI leave and attendance insight", "Flag absence patterns, missing approvals and coverage risk"],
      ["AI payroll checks", "Highlight unusual pay changes, missing inputs and deduction errors before approval"],
      ["AI HR helpdesk", "Answer routine policy questions from approved company documents"],
      ["AI workforce insight", "Summarise attrition risk signals, training gaps and team capacity"],
    ],
    benefits: [
      "One employee record from hiring to exit",
      "Cleaner payroll inputs with accountable approvals",
      "Less manual chasing for leave and attendance",
      "Stronger privacy control for sensitive people data",
      "Managers get team visibility without HR spreadsheets",
      "Add employees and managers without licence cost per head",
    ],
    sectors: ["Professional services", "Healthcare and care providers", "Manufacturing and logistics", "Retail and hospitality", "Education and non-profit", "Multi-location SMEs"],
    faqs: [
      { question: "Does Dastute HRMS include payroll?", answer: "Yes. Salary structures, payroll runs, payslips, deductions and reports are included. Country tax and statutory rules are configured and tested for your location before go-live." },
      { question: "Can employees apply for leave themselves?", answer: "Yes. Employees can view balances, apply for leave, submit expenses and update permitted details. Managers approve in the system, so HR keeps a clear record." },
      { question: "Can we control who sees salary data?", answer: "Yes. Role-based access can separate HR, payroll, managers and employees. Sensitive fields and reports can be restricted by role." },
      ...COMMON_FAQS,
    ],
  },
  {
    slug: "crm",
    highlights: [{ value: "Lead to renewal", label: "One customer record" }, { value: "6", label: "AI features built in" }, { value: "SLA", label: "Service tickets included" }, { value: "0", label: "Per-seat licence growth" }],
    name: "Dastute CRM",
    seoTitle: "CRM Software UK | Sales Pipeline and Customer Service | Dastute",
    description: `Dastute CRM manages leads, opportunities, customer records, service tickets and follow-ups. ${tail}`,
    headline: "Sales, service and customer relationships without the licence trap",
    intro:
      "A customer should not have to repeat their story to every department. Dastute CRM keeps enquiries, conversations, opportunities, orders and support in one customer record.",
    problems: [
      "Leads arrive by email, phone and web with no owner",
      "Sales pipeline updates depend on memory",
      "Service teams cannot see sales history",
      "Follow-ups are missed after quotations",
      "Customer data is copied between tools",
    ],
    features: [
      { title: "Leads and opportunities", items: ["Lead capture from web forms and manual entry", "Lead assignment, scoring and follow-up tasks", "Accounts, contacts and customer history", "Opportunity stages and pipeline views", "Quotation and proposal tracking", "Win, loss and competitor reason reporting"] },
      { title: "Customer communication", items: ["Activity timeline for calls, meetings and notes", "Email and message history against the record", "Consent and communication preferences", "Campaign lists and audience segments", "Templates for common customer updates", "Reminder rules so follow-ups do not slip"] },
      { title: "Service and support", items: ["Support tickets with priority and SLA rules", "Assignment, escalation and resolution tracking", "Customer portal for ticket updates", "Knowledge base for common answers", "Service history linked to orders and contracts", "Satisfaction and response-time reporting"] },
      { title: "Automation and insight", items: ["Workflow automation for assignment and alerts", "Custom fields for your sales process", "Dashboards by team, region and product", "Forecast and conversion reporting", "API integration with ERP, Commerce and AI Agents", "Role-based access to customer data"] },
    ],
    ai: [
      ["AI lead scoring", "Rank enquiries by fit, urgency and buying signals"],
      ["AI follow-up assistant", "Draft emails, call notes and next actions for salesperson review"],
      ["AI customer summary", "Condense history, open issues, orders and renewal risk in one view"],
      ["AI ticket triage", "Classify support requests, suggest priority and route to the right team"],
      ["AI reply drafting", "Prepare service responses from approved knowledge and customer context"],
      ["AI pipeline insight", "Flag stalled deals, forecast risk and accounts needing attention"],
    ],
    benefits: [
      "Every lead has an owner and a next action",
      "Sales and service work from the same customer record",
      "Better forecast visibility for management",
      "Faster support with full customer context",
      "Consent and privacy controls built into workflows",
      "Grow the sales team without per-seat licence growth",
    ],
    sectors: ["B2B services", "Manufacturing and distribution", "Healthcare and clinics", "Financial services", "Retail and e-commerce", "Hospitality and membership businesses"],
    faqs: [
      { question: "Can Dastute CRM connect to ERP and Commerce?", answer: "Yes. Customer, quotation, order, invoice and support records can be connected so sales, finance and service see the same account history." },
      { question: "Can we customise the sales pipeline?", answer: "Yes. Stages, fields, mandatory checks, approval rules, reports and automations can match your sales process instead of forcing a generic template." },
      { question: "Does it include support tickets?", answer: "Yes. Service tickets, SLA rules, assignment, escalation, customer portal updates and knowledge base content can sit inside the same customer record." },
      ...COMMON_FAQS,
    ],
  },
  {
    slug: "wms",
    highlights: [{ value: "Goods-in", label: "To dispatch tracked" }, { value: "6", label: "AI features built in" }, { value: "Batch", label: "Serial and expiry traced" }, { value: "0", label: "Licence cost per scanner" }],
    name: "Dastute WMS",
    seoTitle: "Warehouse Management Software UK | WMS and Inventory | Dastute",
    description: `Dastute WMS controls receiving, putaway, locations, picking, packing, dispatch and stock accuracy. ${tail}`,
    headline: "Warehouse control from goods-in to dispatch",
    intro:
      "Stock errors become customer problems fast. Dastute WMS tracks every movement from arrival to dispatch, so warehouse, sales and finance work from the same stock record.",
    problems: [
      "Staff cannot find items quickly",
      "Stock counts do not match the system",
      "Expiry, batch and serial items are hard to trace",
      "Picking errors create returns and refunds",
      "Sales promises stock that is not available",
    ],
    features: [
      { title: "Inbound and putaway", items: ["Goods receipt against purchase orders", "Quality checks and quarantine locations", "Putaway rules by item, zone and location", "Barcode label printing and scanning", "Supplier delivery discrepancy recording", "Batch, serial and expiry capture at receipt"] },
      { title: "Stock and locations", items: ["Multi-warehouse and multi-location control", "Bin, rack, zone and aisle locations", "Available, reserved and damaged stock states", "Cycle counting and stock reconciliation", "Reorder levels and replenishment alerts", "Full movement history for audit"] },
      { title: "Picking and dispatch", items: ["Pick lists from sales, production and transfer orders", "Barcode-guided picking to reduce errors", "Packing checks and shipment records", "Delivery notes and dispatch confirmation", "Returns, repairs and reverse logistics", "Carrier and fulfilment integration options"] },
      { title: "Control and reporting", items: ["FEFO and expiry-based picking rules", "Lot and serial traceability", "Warehouse productivity reporting", "Stock ageing and slow-moving item reports", "Role-based access by warehouse and task", "API integration with ERP and Commerce"] },
    ],
    ai: [
      ["AI demand and replenishment signals", "Suggest reorder points from sales and stock movement"],
      ["AI putaway guidance", "Recommend locations by item type, velocity, expiry and space"],
      ["AI pick optimisation", "Sequence pick work to reduce travel and errors"],
      ["AI discrepancy detection", "Flag count differences, unusual movements and shrinkage patterns"],
      ["AI expiry risk alerts", "Highlight batches that need FEFO picking or promotion before expiry"],
      ["AI warehouse assistant", "Answer stock, location and order-status questions in plain language"],
    ],
    benefits: [
      "Higher stock accuracy across locations",
      "Faster picking with fewer errors",
      "Clear traceability for regulated and expiry-led goods",
      "Sales sees available stock before promising delivery",
      "Warehouse work is measured and auditable",
      "Add warehouse users and scanners without licence cost per user",
    ],
    sectors: ["Distribution and wholesale", "Retail and e-commerce fulfilment", "Manufacturing stores", "Healthcare and pharmacy supply", "Food and beverage", "Third-party logistics"],
    faqs: [
      { question: "Does Dastute WMS support barcode scanning?", answer: "Yes. Barcode labels, item scanning, location scanning and pick confirmation can be configured for your warehouse process and devices." },
      { question: "Can it track batch, serial and expiry dates?", answer: "Yes. Batch, serial, lot and expiry details can be captured at receipt and followed through storage, picking, dispatch and returns." },
      { question: "Can it connect to online orders?", answer: "Yes. Commerce orders can reserve stock, create pick work and update order status after packing and dispatch." },
      ...COMMON_FAQS,
    ],
  },
  {
    slug: "commerce",
    highlights: [{ value: "B2B + B2C", label: "Selling in one backend" }, { value: "6", label: "AI features built in" }, { value: "API-first", label: "Web, mobile, partners" }, { value: "0", label: "Platform licence penalty" }],
    name: "Dastute Commerce",
    seoTitle: "E-commerce Platform UK | Online Store and Commerce Backend | Dastute",
    description: `Dastute Commerce powers products, pricing, cart, checkout, payments, orders and fulfilment. ${tail}`,
    headline: "E-commerce backend, online store and order operations",
    intro:
      "Your online store should not be a rented shopfront with rules you cannot change. Dastute Commerce gives you a custom storefront and a backend engine you control, connected to ERP, CRM and warehouse operations.",
    problems: [
      "Store platform fees grow with sales and users",
      "Product, price and stock data are copied by hand",
      "Checkout rules cannot match how you sell",
      "B2B pricing and approval flows do not fit",
      "Orders reach the warehouse late or incomplete",
    ],
    features: [
      { title: "Catalogue and pricing", items: ["Products, variants, bundles and digital goods", "Categories, attributes and search filters", "Price lists by customer, region and channel", "Promotions, coupons and campaign rules", "Tax rules and multi-currency pricing", "Product content for web and mobile"] },
      { title: "Cart and checkout", items: ["Custom web storefront and mobile experience", "Guest and account checkout", "Payment gateway integration", "Shipping methods, zones and delivery rules", "Address, tax and order validation", "Abandoned cart and recovery workflows"] },
      { title: "Orders and fulfilment", items: ["Order management and status tracking", "Stock reservation and warehouse pick release", "Packing, dispatch and delivery updates", "Returns, refunds and exchanges", "Customer order history and notifications", "B2B order approval and credit workflows"] },
      { title: "Growth and customisation", items: ["Custom modules for loyalty, subscriptions or bundles", "API-first backend for web, mobile and partners", "Analytics events and conversion reporting", "Multi-region and multi-channel selling", "Admin roles for merchandising and support", "Integration with ERP, CRM, WMS and AI Agents"] },
    ],
    ai: [
      ["AI product content assistant", "Draft titles, descriptions, attributes and search keywords for review"],
      ["AI shopping assistant", "Help customers find products, compare options and track orders"],
      ["AI personalised recommendations", "Suggest relevant products by basket, history and segment"],
      ["AI pricing and promotion insight", "Flag margin risk, slow sellers and campaign opportunities"],
      ["AI abandoned cart recovery", "Prepare timely reminders and offers within your rules"],
      ["AI order and returns triage", "Classify customer requests and draft responses for approval"],
    ],
    benefits: [
      "Own your store rules, data and customer journey",
      "Live stock and order flow into warehouse and finance",
      "Custom B2B and B2C selling in one backend",
      "No platform licence penalty as the team grows",
      "Add features as modules instead of rebuilding the store",
      "Faster fulfilment with fewer manual order steps",
    ],
    sectors: ["Retail and direct-to-consumer brands", "Wholesale and B2B distribution", "Manufacturing spare parts", "Healthcare and wellness products", "Food and beverage", "Hospitality retail and gift shops"],
    faqs: [
      { question: "Is Dastute Commerce only a website?", answer: "No. It is a commerce backend engine with admin, APIs, orders, payments and fulfilment, plus a custom storefront for web and mobile." },
      { question: "Can it connect to stock and accounts?", answer: "Yes. Products, stock, orders, invoices and customer records can connect with Dastute ERP, WMS and CRM so teams stop re-keying data." },
      { question: "Can we add subscriptions, loyalty or B2B pricing?", answer: "Yes. Custom modules and workflows can be added for subscriptions, loyalty, bundles, customer-specific pricing, approvals and other selling rules." },
      ...COMMON_FAQS,
    ],
  },
  {
    slug: "ai-agents",
    highlights: [{ value: "5", label: "Module connectors" }, { value: "Human", label: "Approval on sensitive actions" }, { value: "Full", label: "Prompt and action audit logs" }, { value: "1", label: "Workflow at a time to start" }],
    name: "Dastute AI Agents",
    seoTitle: "AI Agents for Business UK | Workflow Automation | Dastute",
    description:
      "Dastute AI Agents sort requests, retrieve records, draft responses and automate workflows with access control and human approval for sensitive actions.",
    headline: "Controlled AI workflows with human approval",
    intro:
      "AI is useful when it is controlled. Dastute AI Agents help teams handle requests, documents and repetitive workflow steps, while your people keep approval over sensitive actions.",
    problems: [
      "Teams spend hours sorting requests and searching records",
      "Customer replies wait for manual drafting",
      "Documents arrive in different formats",
      "AI tools are used without access control",
      "Nobody can audit what the AI read or changed",
    ],
    features: [
      { title: "Request handling", items: ["Inbox and ticket triage by topic and urgency", "Customer enquiry classification and routing", "Draft replies for human review", "Summary of long threads and documents", "Next-action suggestions for sales and service", "Escalation rules for sensitive cases"] },
      { title: "Knowledge and documents", items: ["Search across approved business documents", "Policy and procedure question answering", "Document data extraction and validation", "Contract, invoice and form field capture", "Source-linked answers for review", "Knowledge base updates with approval"] },
      { title: "Workflow automation", items: ["ERP, CRM, HRMS, WMS and Commerce connectors", "Approval preparation and reminder workflows", "Data checks before records are updated", "Report drafting and exception alerts", "Scheduled agent tasks with logs", "Human approval before sensitive changes"] },
      { title: "Governance and safety", items: ["Role-based access to data sources", "Prompt, output and action audit logs", "Limits on what each agent can read or change", "Evaluation tests before go-live", "Monitoring for errors and drift", "Deployment options for private data control"] },
    ],
    ai: [
      ["AI agents for every Dastute module", "ERP, HRMS, CRM, WMS, Commerce and Hospitality"],
      ["AI document intelligence", "Extract, validate and summarise business documents"],
      ["AI knowledge search", "Answer from approved policies, manuals and customer records"],
      ["AI workflow agents", "Prepare approvals, reminders, reports and exception alerts"],
      ["AI customer and employee assistants", "Draft responses with human approval for sensitive actions"],
      ["AI governance", "Access limits, audit logs, evaluation tests and monitoring for every agent"],
    ],
    benefits: [
      "Faster response times without losing human control",
      "Less manual sorting, searching and drafting",
      "Consistent answers from approved company knowledge",
      "Clear audit trail for AI actions",
      "Safer adoption in regulated workflows",
      "Automate one workflow at a time and prove value first",
    ],
    sectors: ["Customer service and support", "Finance and operations", "HR and internal helpdesk", "Healthcare administration", "Financial services", "Retail, logistics and hospitality"],
    faqs: [
      { question: "Will AI agents act without approval?", answer: "Only where you allow it. Low-risk tasks can run automatically. Sensitive actions, customer commitments and record changes can require human approval." },
      { question: "Can agents use our company documents?", answer: "Yes. Approved documents and records can be connected with access rules, so answers are based on your knowledge and users only see what they are allowed to see." },
      { question: "How do we start safely?", answer: "Start with one workflow, such as ticket triage or document extraction. We set access limits, test outputs, review logs and expand only after the results are trusted." },
      ...COMMON_FAQS,
    ],
  },
  {
    slug: "hospitality",
    highlights: [{ value: "Booking", label: "To final bill connected" }, { value: "6", label: "AI features built in" }, { value: "Multi", label: "Property options" }, { value: "0", label: "Licence cost per user" }],
    name: "Dastute Hospitality",
    seoTitle: "Hotel Management Software UK | PMS, Booking and POS | Dastute",
    description: `Dastute Hospitality connects reservations, rooms, guest records, housekeeping, POS and billing. ${tail}`,
    headline: "Reservations, guest operations, POS and billing",
    intro:
      "Guest experience breaks when reservations, housekeeping, POS and billing do not talk to each other. Dastute Hospitality connects the stay from booking to final bill.",
    problems: [
      "Reservations and room status are updated by hand",
      "Housekeeping does not see arrivals and departures clearly",
      "Guest preferences are lost between visits",
      "POS charges are reconciled late",
      "Direct bookings are hard to grow",
    ],
    features: [
      { title: "Reservations and booking", items: ["Room types, rates, packages and availability", "Direct booking website and booking engine", "Reservation, modification and cancellation flows", "Group bookings and corporate rates", "Payment, deposit and refund workflows", "Channel integration built around your sales routes"] },
      { title: "Front desk and guests", items: ["Check-in, check-out and room assignment", "Guest profiles, preferences and stay history", "Housekeeping status and task lists", "Maintenance requests and room blocks", "Guest communication and service requests", "Role-based access for front desk and managers"] },
      { title: "POS and billing", items: ["Restaurant, bar and retail point of sale", "Charges posted to guest folios", "Split bills, packages and add-on services", "Invoice, receipt and payment records", "Daily revenue and occupancy reporting", "Integration with ERP finance and inventory"] },
      { title: "Management and growth", items: ["Occupancy, revenue and channel reporting", "Offers, promotions and loyalty options", "Multi-property configuration options", "Custom workflows for your guest journey", "API integration with CRM and AI Agents", "Audit records for billing and rate changes"] },
    ],
    ai: [
      ["AI guest assistant", "Answer booking, amenity and stay questions from approved property information"],
      ["AI reservation insight", "Highlight demand patterns, cancellation risk and rate opportunities"],
      ["AI housekeeping planning", "Prioritise rooms by arrivals, departures, VIP status and stayovers"],
      ["AI guest preference summary", "Surface preferences, requests and service history before arrival"],
      ["AI review and feedback analysis", "Group guest comments into service improvement themes"],
      ["AI billing checks", "Flag missing charges, duplicate postings and unusual discounts before check-out"],
    ],
    benefits: [
      "Smoother check-in and room readiness",
      "Better guest recognition across visits",
      "Cleaner billing from booking to final invoice",
      "More direct booking control",
      "Housekeeping, front desk and finance stay in sync",
      "Add properties, users and services without licence cost per user",
    ],
    sectors: ["Hotels and resorts", "Serviced apartments", "Guest houses and boutique stays", "Restaurants with rooms", "Hospitality groups", "Corporate accommodation"],
    faqs: [
      { question: "Does Dastute Hospitality include a booking engine?", answer: "Yes. A direct booking website and booking flow can be configured with your rooms, rates, packages, payments and cancellation rules." },
      { question: "Can POS charges go to the guest bill?", answer: "Yes. Restaurant, bar and retail charges can be posted to the guest folio and settled at check-out, with finance records connected to ERP." },
      { question: "Can it support more than one property?", answer: "Yes. Multi-property structures, roles, rates and reporting can be configured where the operating model needs it." },
      ...COMMON_FAQS,
    ],
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug)!;
