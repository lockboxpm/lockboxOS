import React from 'react';
import type { PanelType } from '../../types';

export const ICON_PATHS = {
  time: 'M3 11a9 9 0 1 1 2 7 M3 5v6h6 M12 7v5l3 2',
  chart: 'M3 20V10m6 10V8m6 12v-6m6 6V5M3 6l6-3 6 6 6-7',
  building: 'M3 21V4l11-2v19m0-13h7v13M1 21h22M7 7h3M7 11h3M7 15h3m7-3h1m-1 4h1',
  globe: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18',
  pin: 'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
  layers: 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  flow: 'M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4H5v4m7-4h7v4',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',
} as const;

export type ConstantIconKey = keyof typeof ICON_PATHS;

export const ConstantIcon: React.FC<{ name: ConstantIconKey; className?: string }> = ({
  name,
  className,
}) => (
  <svg
    aria-hidden="true"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.55"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d={ICON_PATHS[name]} />
  </svg>
);

export interface ConstantServiceItem {
  icon: ConstantIconKey;
  title: string;
  summary: string;
  systems: string;
  howItWorks: string;
  deliverables: string;
  specialistPanel: PanelType;
  specialistLabel: string;
}

export const CONSTANT_SERVICES: ConstantServiceItem[] = [
  {
    icon: 'chart',
    title: 'Financial systems & CFO oversight',
    summary:
      'See where cash is tied up. Connect bookkeeping repair, 3-way trust/IOLTA reconciliation, tax readiness and fractional CFO/Controller oversight to monthly decisions.',
    systems: 'QuickBooks · Xero · SAP · NetSuite · Kyriba · Adaptive Insights · AppFolio · Yardi',
    howItWorks:
      'Start with the last month you closed. Trace transactions from source sub-ledgers to bank statements, clean historical discrepancies, verify DRE / State Bar / IRS audit readiness, and establish a rolling 13-week cash forecast.',
    deliverables:
      'A reconciled ledger & chart-of-accounts repair plan, monthly close & 3-way trust checklist, rolling cash forecast, and executive P&L reporting.',
    specialistPanel: 'tax',
    specialistLabel: 'View accounting, tax & audit packages',
  },
  {
    icon: 'layers',
    title: 'Business & property operations',
    summary:
      'Follow a job or lease from quote to payment. Eliminate slow approvals, missed handoffs and single-person bottlenecks across property, construction and service teams.',
    systems: 'AppFolio · Yardi · Buildium · RealPage · ServiceTitan · Buildertrend · Clio · Merlin PM',
    howItWorks:
      'Map one recurring operational cycle with the team running it—work orders, owner distributions, construction draws or legal intake. Assign clear ownership, instrument SLA thresholds and validate on live operations.',
    deliverables:
      'An end-to-end operational process map, role accountability matrix, exception dashboard and weekly operating cadence.',
    specialistPanel: 'realestate-consulting',
    specialistLabel: 'View real estate & construction advisory',
  },
  {
    icon: 'flow',
    title: 'AI, browser automation & integrations',
    summary:
      'Connect closed-API platforms and open-source infrastructure. Automate repeat data entry with Playwright and agentic workflows while routing exceptions to human review.',
    systems: 'Playwright · Python · n8n · Temporal · ERPNext · Odoo · PostgreSQL · Gemini / Claude / OpenAI',
    howItWorks:
      'Select a high-volume workflow with a measurable error or labor cost. Build deterministic API or headless-browser bridges, test against historical edge cases, enforce human-in-the-loop approvals and document recovery runbooks.',
    deliverables:
      'A containerized integration or agentic pipeline across 90+ supported platforms, an exception queue and full handover documentation.',
    specialistPanel: 'integrations',
    specialistLabel: 'Explore 90+ enterprise & open-source integrations',
  },
];

export interface FinStackSolution {
  badge: string;
  status: 'LIVE' | 'EARLY ACCESS' | 'PARTNER PORTAL';
  name: string;
  subtitle: string;
  description: string;
  highlights: string[];
  url: string;
  ctaLabel: string;
  isInternal?: boolean;
}

export const FINSTACK_SOLUTIONS: FinStackSolution[] = [
  {
    badge: 'Parent Platform · Wyoming Series LLC',
    status: 'LIVE',
    name: 'FinStack Systems',
    subtitle: 'Precision software for complex operators',
    description:
      'The master Wyoming Series LLC behind Lockbox Portfolio Management—engineering institutional trust accounting, tax compliance, and operational workflow platforms.',
    highlights: [
      'Series-isolated financial & compliance software architecture',
      'Built for property managers, law firms, tax practices & cross-border operators',
      'Audit-ready discipline combining human oversight with deterministic automation',
    ],
    url: 'https://finstacksystems.com',
    ctaLabel: 'Visit FinStackSystems.com ↗',
  },
  {
    badge: 'Enterprise AI Reconciliation & ERP',
    status: 'EARLY ACCESS',
    name: 'VerityLedger',
    subtitle: 'High-volume bank & 3-way trust reconciliation engine',
    description:
      'AI-enhanced ERP and reconciliation platform engineered for scaled property management groups and law firms managing thousands of trust/IOLTA accounts and millions of transactions.',
    highlights: [
      'Automated 3-way trust & IOLTA reconciliation for DRE and State Bar compliance',
      'Mass-scale bulk journal entries, exception triage & collections workflows',
      'Agentic CFO diagnostics, liquidity stress testing & audit-trail exports',
    ],
    url: 'mailto:hello@finstacksystems.com?subject=VerityLedger%20Early%20Access',
    ctaLabel: 'Request VerityLedger early access ↗',
  },
  {
    badge: 'Cross-Border U.S. Tax Platform',
    status: 'LIVE',
    name: 'ExpatTax Pro',
    subtitle: 'U.S. tax filing & compliance for expats and global founders',
    description:
      'White-glove U.S. tax preparation, Foreign Earned Income Exclusion (FEIE), Foreign Tax Credit strategy, and FBAR/FATCA reporting for Americans and remote operators abroad.',
    highlights: [
      'Personal 1040, complex expat (> $200k foreign assets) & multi-entity filings',
      'FBAR, FATCA & cross-border LLC / S-Corp / C-Corp structuring',
      'IRS PTIN-backed preparation with structured document intake',
    ],
    url: 'https://expattax.pro',
    ctaLabel: 'Visit ExpatTax.pro ↗',
  },
  {
    badge: 'Senior & Caregiver Tax Advisory',
    status: 'LIVE',
    name: 'ElderlyTax Pro',
    subtitle: 'Dedicated tax filing & retirement-income coordination',
    description:
      'Clear, dependable tax preparation and credit-recovery workflows purpose-built for seniors, retirees, and supporting family caregivers.',
    highlights: [
      'Senior-focused 1040 filing, pension/RMD & Social Security coordination',
      'Caregiver-friendly document collection & 3-year prior-return rebate reviews',
      'Plain-language guidance and audit-defensible recordkeeping',
    ],
    url: 'https://elderlytax.pro',
    ctaLabel: 'Visit ElderlyTax.pro ↗',
  },
  {
    badge: 'Private Capital & Investor Relations',
    status: 'PARTNER PORTAL',
    name: 'Lend Architect',
    subtitle: 'Asset-backed debt structuring & qualified investor portal',
    description:
      'Strategic Wyoming partner supporting non-bank commercial real estate & bridge debt structuring alongside private equity and qualified investor inquiries for FinStack Systems series.',
    highlights: [
      'US commercial & bridge financing prep (7.5%–12% indicative, up to 75%–85% LTV)',
      'Costa Rica 1st-lien asset-backed private capital structuring',
      'Dedicated portal for qualified investors & FinStack series partnerships',
    ],
    url: 'https://lendarchitect.com',
    ctaLabel: 'Visit LendArchitect.com ↗',
  },
];

export interface PracticeSolutionCard {
  tag: string;
  title: string;
  pricingHint: string;
  description: string;
  panel: PanelType;
  cta: string;
}

export const PRACTICE_SOLUTIONS: PracticeSolutionCard[] = [
  {
    tag: 'Advisory & Engineering',
    title: 'Fractional CFO, Controller & Technical Consulting',
    pricingHint: 'From $5,000/yr annual review · $3,000–$5,000/mo retainers · GTM to Executive tiers',
    description:
      'Ongoing financial leadership, AI insights dashboards, law-firm IOLTA trust audit prep ($2,500), custom software/AI quotes, and flexible staffing from $15+/hr global ops to direct executive advisory.',
    panel: 'tech-consulting',
    cta: 'View packages & engagement rates →',
  },
  {
    tag: 'Tax, Bookkeeping & Audits',
    title: 'Accounting, Expat Tax, Audit Defense & Credit Strategy',
    pricingHint: '1040 from $800 · Corp/LLC $2,500+ · Bookkeeping repair from $1,000 · PTIN holder',
    description:
      'US & expat tax filings, 3-year prior rebate reviews ($0 if rebate < $250), bookkeeping cleanups (<$1M to $10M+), IRS & CA DRE audit defense, and certified 3-bureau credit/debt analysis.',
    panel: 'tax',
    cta: 'Browse fixed-fee accounting & tax services →',
  },
  {
    tag: 'Property & Construction',
    title: 'Real Estate Operations & General Contracting Advisory',
    pricingHint: 'CA Gen B #B382267 · Retired CA RE Broker #01887570 · US & Costa Rica',
    description:
      'Commercial & multifamily due diligence, 1031 exchange strategy, development pro-formas, construction feasibility, GC oversight, and Latin America / Asia building-materials import logistics.',
    panel: 'realestate-consulting',
    cta: 'Explore real estate & construction →',
  },
  {
    tag: '90+ Connected Platforms',
    title: 'Enterprise & Open-Source Systems Integrations',
    pricingHint: 'ERPNext · Odoo · SAP · NetSuite · AppFolio · Yardi · n8n · Playwright · Clio',
    description:
      'Self-hostable open-source stacks and commercial ERP/CRM/property bridges—unifying data pipelines, headless browser automations, and self-hosted AI agents without vendor lock-in.',
    panel: 'integrations',
    cta: 'Inspect full 10-category systems matrix →',
  },
  {
    tag: 'US & Costa Rica Capital',
    title: 'Private Lending & Debt Packaging Advisory',
    pricingHint: 'US Bridge/CRE (7.5%–12% APR) · Costa Rica 1st-Lien Titled Assets (10%–14%)',
    description:
      'Financial modeling, asset dossiers, and lender-ready deal structuring with independent private capital partners across the United States and Costa Rica.',
    panel: 'lending',
    cta: 'Review terms & submit capital inquiry →',
  },
  {
    tag: 'Ojochal, Costa Rica',
    title: 'Executive Working Retreats at Puma Mala',
    pricingHint: '$15,000 (3-day) · $35,000 (5-day) · Custom 7+ day immersions',
    description:
      'Starlink-equipped jungle & oceanfront boardroom sprints at Puma Mala and Costa Tortuga—combining operational workflow repair, financial restructuring, and executive recovery.',
    panel: 'retreats',
    cta: 'Explore Costa Rica leadership retreats →',
  },
];

export interface WorkedNote {
  title: string;
  scenario: string;
  formula: string;
  takeaway: string;
  nextStepLabel: string;
  nextStepPanel: PanelType;
}

export const PROFESSOR_NOTES: WorkedNote[] = [
  {
    title: 'Why a profitable job can drain cash',
    scenario:
      'A contractor bills $50,000 and pays $38,000 in labor and materials. The invoice is due in 60 days. Payroll is due on Friday.',
    formula: 'Gross profit = $50,000 − $38,000 = $12,000',
    takeaway:
      'Until the customer pays, the contractor has to cover $38,000. Put the dates of receipts and payments side by side. The lowest balance tells you more about the next payroll than the margin does.',
    nextStepLabel: 'Scope a rolling 13-week cash forecast →',
    nextStepPanel: 'intake',
  },
  {
    title: 'What is an hour of automation worth?',
    scenario:
      'Suppose a team spends 15 minutes retyping each of 80 orders a month. An integration removes that step but needs two hours of monthly maintenance.',
    formula: 'Time recovered = 80 × 0.25 hours − 2 hours = 18 hours per month',
    takeaway:
      'Count the time spent checking errors too. If those checks take six hours, only twelve remain for other work. Ask what the team will actually do with those hours before assigning a dollar value.',
    nextStepLabel: 'Evaluate an integration candidate →',
    nextStepPanel: 'intake',
  },
  {
    title: 'Where does a five-day delay start?',
    scenario:
      'A team receives 20 files per day and has 100 files waiting on average. Assume the queue is stable over time and the team finishes as many files as it receives.',
    formula: 'Average wait = 100 files ÷ 20 files per day = 5 days',
    takeaway:
      'This is Little’s law applied to the waiting queue. Track how many files are waiting for missing information versus approval. A faster review meeting only helps the second group.',
    nextStepLabel: 'Trace a bottleneck in your workflow →',
    nextStepPanel: 'intake',
  },
];

export const ConstantCtaBand: React.FC<{
  onNavigate: (panel: PanelType) => void;
  heading?: string;
}> = ({ onNavigate, heading = 'What needs fixing?' }) => (
  <section className="c-block c-night">
    <div className="c-wrap c-row" style={{ flexWrap: 'wrap' }}>
      <div>
        <div className="c-tag" style={{ marginBottom: '10px' }}>
          Lockbox Portfolio Management · A FinStack Systems Series
        </div>
        <h2 style={{ margin: 0 }}>{heading}</h2>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <a
          href="/intake"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('intake');
          }}
          className="c-btn"
        >
          Start a project
        </a>
        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('communicate');
          }}
          className="c-btn c-btn-outline"
        >
          Talk to Nicholas
        </a>
      </div>
    </div>
  </section>
);
