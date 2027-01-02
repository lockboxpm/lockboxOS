import React, { useState } from 'react';
import type { PanelType } from '../../types';
import { generateAiText } from '../../services/ai';
import { trackConversion } from '../../services/analytics';

export type OpeningKind = 'gateway' | 'window' | 'door' | 'portal' | 'vault';

export interface FortressChamber {
  id: OpeningKind;
  tier: string;
  openingType: string;
  orgLayer: string;
  ownerRole: string;
  title: string;
  altitude: string;
  coords: { x: number; y: number };
  questions: {
    q: string;
    answer: string;
    actionHint: string;
  }[];
  orgHarness: {
    sources: string[];
    harnessNode: string;
    outputs: string[];
    crmEntities: string[];
  };
  specialistPanel: PanelType;
  specialistLabel: string;
  externalPlatform?: { label: string; url: string };
}

export const FORTRESS_CHAMBERS: FortressChamber[] = [
  {
    id: 'gateway',
    tier: 'LEVEL 01 · OUTER RIDGELINE',
    openingType: 'THE INTAKE GATEWAY',
    orgLayer: 'CRM, Pipeline & Quote-to-Order',
    ownerRole: 'CRO / Sales & Intake Ops',
    title: 'Where revenue enters—or leaks before work starts',
    altitude: 'EL. 11,420 FT',
    coords: { x: 118, y: 252 },
    questions: [
      {
        q: 'Why does our CRM show $1.2M in pipeline while next month’s billing drops?',
        answer:
          'Unweighted stage totals hide stall age. Multiply each stage by empirical conversion and divide by actual days-in-stage: deals sitting 21+ days past median cycle time rarely close on schedule.',
        actionHint: 'Instrument stage-aging alerts and mandatory quote-expiry dates inside your CRM.',
      },
      {
        q: 'Where do inbound leads stall before becoming signed engagements?',
        answer:
          'Most service firms lose 30%–45% of qualified inquiries between initial call and scoped proposal because estimating requires manual data gathering across three people.',
        actionHint: 'Standardize a 4-field structured intake brief that drafts scope and pricing tiers automatically.',
      },
      {
        q: 'How much margin disappears in unbilled scope creep and change orders?',
        answer:
          'When field or advisory teams fulfil verbal requests outside the CRM/PM record, labor hits payroll immediately while billing never updates.',
        actionHint: 'Tie every work-order task ID to an approved quote line or change-order trigger.',
      },
    ],
    orgHarness: {
      sources: ['HubSpot / Salesforce', 'Web Intake & Forms', 'Clio / ServiceTitan'],
      harnessNode: 'CRM Stage & Scope Harness',
      outputs: ['Weighted 90-Day Bookings', 'Auto-Drafted Proposals', 'Zero Unquoted Work'],
      crmEntities: ['Lead → Account', 'Opportunity → Quote', 'Signed SOW → Job ID'],
    },
    specialistPanel: 'tech-consulting',
    specialistLabel: 'Explore CRM & growth automation',
  },
  {
    id: 'window',
    tier: 'LEVEL 02 · WATCHTOWER',
    openingType: 'THE TREASURY WINDOW',
    orgLayer: 'Cash Flow, Job Margin & Working Capital',
    ownerRole: 'Fractional CFO / Controller',
    title: 'Why a profitable job can still drain Friday’s payroll',
    altitude: 'EL. 12,880 FT',
    coords: { x: 252, y: 158 },
    questions: [
      {
        q: 'Why can a profitable job still drain cash and threaten payroll?',
        answer:
          'Accrual margin ignores calendar timing. When labor and materials leave your bank on Day 14 but receivables arrive on Day 60, every new job expands the working-capital trough you must float.',
        actionHint: 'Pair every P&L with a 13-week receipts-vs-disbursements cash floor by due date.',
      },
      {
        q: 'What is our true 13-week cash floor across multiple LLCs or properties?',
        answer:
          'Consolidated bank balances mislead when restricted deposits, payroll reserves and intercompany payables sit in the same view without entity tagging.',
        actionHint: 'Separate operating liquidity from committed obligations and restricted reserves weekly.',
      },
      {
        q: 'Which clients or project types silently consume all our working capital?',
        answer:
          'Rank accounts by Cash Conversion Days (DSO + WIP days − DPO) rather than gross margin alone; a 35%-margin client paying at Net-75 often requires more cash float than a 22%-margin milestone payer.',
        actionHint: 'Restructure mobilization deposits and progress-billing milestones to match payroll cycles.',
      },
    ],
    orgHarness: {
      sources: ['QuickBooks / Xero', 'SAP / NetSuite / Kyriba', 'Stripe & Bank Feeds'],
      harnessNode: '13-Week Treasury & Margin Window',
      outputs: ['Weekly Cash Floor Alert', 'Job-Level Cash Trough', 'Board & Owner P&L Pack'],
      crmEntities: ['Invoice → AR Aging', 'Payroll & Vendor AP', '13-Week Liquidity Forecast'],
    },
    specialistPanel: 'tax',
    specialistLabel: 'View CFO, bookkeeping & accounting packages',
  },
  {
    id: 'door',
    tier: 'LEVEL 03 · INNER BASTION',
    openingType: 'THE OPERATIONS DOORS',
    orgLayer: 'Workflows, Queues & Approval Cadence',
    ownerRole: 'Fractional COO / Operations Lead',
    title: 'Where a five-day operational delay actually starts',
    altitude: 'EL. 10,640 FT',
    coords: { x: 375, y: 214 },
    questions: [
      {
        q: 'Where does a five-day turnaround delay actually start?',
        answer:
          'By Little’s Law (Wait = Queue ÷ Throughput), 100 active files arriving at 20/day guarantees a 5-day average wait. Speeding up the final review meeting does nothing if 70 of those files are waiting on missing intake info.',
        actionHint: 'Split every queue into "Blocked: Missing Info" vs "Ready: Awaiting Approval" with distinct owners.',
      },
      {
        q: 'How do we stop work from depending on one overloaded key person?',
        answer:
          'Single-person bottlenecks happen when exception rules live in someone’s head instead of an explicit threshold table (e.g., auto-route < $2,500 within budget; escalate > $2,500 variances).',
        actionHint: 'Codify approval thresholds and variance tolerances into your operating checklist.',
      },
      {
        q: 'How do we trace a job or work order cleanly from quote to final payment?',
        answer:
          'Assign one immutable Job/Unit key across CRM, field scheduling, purchasing and accounting so handoffs never require re-keying or email archaeology.',
        actionHint: 'Run a 30-minute weekly exception review focused solely on items breaching SLA age.',
      },
    ],
    orgHarness: {
      sources: ['AppFolio / Yardi / Buildium', 'Buildertrend / Jobber', 'Field & Maintenance Ops'],
      harnessNode: 'Queue & SLA Routing Doors',
      outputs: ['Exception-Only Escalation', 'Role Ownership Matrix', 'Predictable Cycle Time'],
      crmEntities: ['Work Order → Owner SLA', 'Missing-Info Hold Queue', 'Approval → Billing Trigger'],
    },
    specialistPanel: 'realestate-consulting',
    specialistLabel: 'Explore property & construction operations',
  },
  {
    id: 'portal',
    tier: 'LEVEL 04 · ENGINE CORE',
    openingType: 'THE AUTOMATION PORTAL',
    orgLayer: 'AI Agents, Playwright & 90+ System Bridges',
    ownerRole: 'Systems / AI CTO',
    title: 'What an hour of automation is truly worth after QA',
    altitude: 'EL. 9,850 FT',
    coords: { x: 512, y: 182 },
    questions: [
      {
        q: 'What is an hour of automation worth once maintenance and error checks are counted?',
        answer:
          'Gross time saved is vanity math. Net value equals (Volume × Manual Time) minus monthly maintenance minus human exception-review hours—multiplied only by what the team productively does with recovered capacity.',
        actionHint: 'Automate deterministic data movement first and route ambiguous 5% edge cases to a clean human queue.',
      },
      {
        q: 'How do we integrate legacy property, government or vendor portals with no API?',
        answer:
          'Containerized Playwright headless-browser workers authenticate, validate DOM state, extract or post structured records, capture audit screenshots, and alert on portal layout changes.',
        actionHint: 'Wrap closed-API portals in deterministic Playwright jobs with idempotent retry logs.',
      },
      {
        q: 'Where should AI agents act autonomously vs require human sign-off?',
        answer:
          'Let LLMs classify documents, extract line items, draft responses and flag anomalies; require deterministic rules or human click-approval before moving money, filing taxes or mutating ledgers.',
        actionHint: 'Deploy human-in-the-loop approval gates on every financial or compliance write action.',
      },
    ],
    orgHarness: {
      sources: ['Closed-API Web Portals', 'ERPNext / Odoo / Postgres', 'PDFs, Emails & Webhooks'],
      harnessNode: 'Playwright & Agentic AI Portal',
      outputs: ['Zero Triple-Entry', 'Structured Exception Queue', 'Audit-Logged Runs'],
      crmEntities: ['Document → Parsed JSON', 'Cross-System Sync Key', 'Confidence Score → Human Gate'],
    },
    specialistPanel: 'integrations',
    specialistLabel: 'Inspect 90+ supported platforms & OSS stack',
  },
  {
    id: 'vault',
    tier: 'LEVEL 05 · BEDROCK VAULT',
    openingType: 'THE [π] LOCKBOX VAULT',
    orgLayer: '3-Way Trust Reconciliation, Tax & Capital Readiness',
    ownerRole: 'Audit, Tax (PTIN) & Capital Desk',
    title: 'Passing surprise 3-way trust, DRE, Bar & IRS scrutiny',
    altitude: 'BEDROCK · 7,200 FT',
    coords: { x: 648, y: 248 },
    questions: [
      {
        q: 'Would our trust or IOLTA accounts pass a surprise 3-way audit tomorrow?',
        answer:
          'A 2-way bank-to-book match is not enough for California DRE or State Bar compliance. Adjusted Bank Balance, Control Book Balance, and the Sum of Every Individual Client/Owner Ledger must tie to $0.00 variance.',
        actionHint: 'Run automated monthly 3-way tie-outs and isolate uncleared or negative owner ledgers immediately.',
      },
      {
        q: 'How do US & cross-border operators structure expat tax, FEIE, FBAR & entities cleanly?',
        answer:
          'Cross-border founders and expats face overlapping 1040, S-Corp/LLC, FBAR (FinCEN 114) and FATCA thresholds where late or mismatched entity elections trigger severe statutory penalties.',
        actionHint: 'Align entity accounting calendars and foreign-account schedules well ahead of filing deadlines.',
      },
      {
        q: 'What makes a real estate or operating deal package fundable by private capital?',
        answer:
          'Independent US and Costa Rica private lenders fund fastest when historical cash flows, cap-ex schedules, lien posture, LTV math and exit assumptions arrive reconciled in one verifiable dossier.',
        actionHint: 'Assemble lender-grade pro-formas and verified collateral schedules before approaching capital.',
      },
    ],
    orgHarness: {
      sources: ['Trust / IOLTA Bank Accounts', 'Owner & Matter Sub-Ledgers', 'US & Cross-Border Entities'],
      harnessNode: '3-Way Audit & Tax Vault [π]',
      outputs: ['$0.00 3-Way Tie-Out', 'DRE / Bar / IRS Defense Pack', 'Lender-Ready Capital Dossier'],
      crmEntities: ['Bank ↔ Book ↔ Sub-Ledger', '1040 / Corp / FBAR / FEIE', 'Asset LTV & Debt Schedule'],
    },
    specialistPanel: 'lending',
    specialistLabel: 'View capital preparation & private lending',
    externalPlatform: {
      label: 'Explore VerityLedger & ExpatTax.pro on FinStack Systems ↗',
      url: 'https://finstacksystems.com',
    },
  },
];

interface MountainFortressNotesProps {
  onNavigate: (panel: PanelType) => void;
  compact?: boolean;
}

const MountainFortressNotes: React.FC<MountainFortressNotesProps> = ({
  onNavigate,
  compact = false,
}) => {
  const [activeId, setActiveId] = useState<OpeningKind>('window');
  const [questionIdx, setQuestionIdx] = useState<number>(0);

  // Interactive Harness Calculators State (1 per Fortress Chamber)
  // 1. Gateway (CRM Pipeline)
  const [monthlyLeads, setMonthlyLeads] = useState(40);
  const [avgDeal, setAvgDeal] = useState(12500);
  const [closeRate, setCloseRate] = useState(24);
  const [quoteDelayDays, setQuoteDelayDays] = useState(9);

  // 2. Window (Cash Trough)
  const [jobBill, setJobBill] = useState(50000);
  const [jobCost, setJobCost] = useState(38000);
  const [arDays, setArDays] = useState(60);
  const [activeJobs, setActiveJobs] = useState(4);

  // 3. Door (Little's Law Queue)
  const [dailyArrivals, setDailyArrivals] = useState(20);
  const [queueSize, setQueueSize] = useState(100);
  const [missingInfoPct, setMissingInfoPct] = useState(60);

  // 4. Portal (Automation ROI)
  const [monthlyOrders, setMonthlyOrders] = useState(120);
  const [minsPerOrder, setMinsPerOrder] = useState(15);
  const [maintAndQaHours, setMaintAndQaHours] = useState(6);
  const [hourlyCost, setHourlyCost] = useState(55);

  // 5. Vault (3-Way Trust Variance)
  const [adjBankBal, setAdjBankBal] = useState(482500);
  const [bookControlBal, setBookControlBal] = useState(482500);
  const [sumSubLedgers, setSumSubLedgers] = useState(479150);

  // Custom AI Question through the Fortress Portal
  const [customQuestion, setCustomQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [askingAi, setAskingAi] = useState(false);

  const activeChamber =
    FORTRESS_CHAMBERS.find((c) => c.id === activeId) || FORTRESS_CHAMBERS[1];
  const currentQ =
    activeChamber.questions[questionIdx] || activeChamber.questions[0];

  const selectChamber = (id: OpeningKind) => {
    trackConversion('fortress_chamber_selected', { chamber_id: id });
    setActiveId(id);
    setQuestionIdx(0);
    setAiAnswer(null);
  };

  // Computed live math per chamber
  const renderLiveHarnessMath = () => {
    if (activeId === 'gateway') {
      const decayFactor = Math.max(0.55, 1 - Math.max(0, quoteDelayDays - 2) * 0.035);
      const currentBooked = Math.round(monthlyLeads * (closeRate / 100) * avgDeal * decayFactor);
      const fastBooked = Math.round(monthlyLeads * (closeRate / 100) * avgDeal);
      const leaked = Math.max(0, fastBooked - currentBooked);

      return {
        summaryLine: `Monthly booked = ${monthlyLeads} leads × ${closeRate}% × $${avgDeal.toLocaleString()} × ${(decayFactor * 100).toFixed(0)}% speed factor = $${currentBooked.toLocaleString()}/mo`,
        highlightMetric: `$${leaked.toLocaleString()}/mo`,
        highlightLabel: 'Estimated pipeline lost to quote delay',
        briefSummary: `CRM Intake Gateway Diagnostic: ${monthlyLeads} leads/mo, $${avgDeal.toLocaleString()} avg deal, ${quoteDelayDays}-day quote turnaround (~$${leaked.toLocaleString()}/mo stall leakage).`,
        controls: (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">Leads / mo</span>
              <input
                type="number"
                min={1}
                value={monthlyLeads}
                onChange={(e) => setMonthlyLeads(Math.max(1, Number(e.target.value) || 0))}
                className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">Avg Deal ($)</span>
              <input
                type="number"
                step={500}
                min={100}
                value={avgDeal}
                onChange={(e) => setAvgDeal(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">Close Rate (%)</span>
              <input
                type="number"
                min={1}
                max={100}
                value={closeRate}
                onChange={(e) => setCloseRate(Math.min(100, Math.max(1, Number(e.target.value) || 0)))}
                className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">Quote Delay (days)</span>
              <input
                type="number"
                min={0}
                max={45}
                value={quoteDelayDays}
                onChange={(e) => setQuoteDelayDays(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
              />
            </label>
          </div>
        ),
      };
    }

    if (activeId === 'window') {
      const grossProfit = jobBill - jobCost;
      const marginPct = jobBill > 0 ? ((grossProfit / jobBill) * 100).toFixed(1) : '0.0';
      const floatGapDays = Math.max(0, arDays - 14);
      const peakCashFloat = Math.round(jobCost * activeJobs * Math.min(1, floatGapDays / 45));

      return {
        summaryLine: `Gross profit = $${jobBill.toLocaleString()} − $${jobCost.toLocaleString()} = $${grossProfit.toLocaleString()} (${marginPct}%)  |  Working-capital trough (${activeJobs} active jobs @ ${arDays}d AR) = −$${peakCashFloat.toLocaleString()}`,
        highlightMetric: `−$${peakCashFloat.toLocaleString()}`,
        highlightLabel: `Cash float required before ${arDays}-day receipts clear`,
        briefSummary: `Treasury Window Diagnostic: $${jobBill.toLocaleString()} billing vs $${jobCost.toLocaleString()} direct cost across ${activeJobs} concurrent jobs at ${arDays}-day AR (~$${peakCashFloat.toLocaleString()} working-capital trough).`,
        controls: (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">Job Billing ($)</span>
              <input
                type="number"
                step={1000}
                value={jobBill}
                onChange={(e) => setJobBill(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">Direct Cost ($)</span>
              <input
                type="number"
                step={1000}
                value={jobCost}
                onChange={(e) => setJobCost(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">AR Days to Collect</span>
              <input
                type="number"
                min={1}
                max={180}
                value={arDays}
                onChange={(e) => setArDays(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">Concurrent Jobs</span>
              <input
                type="number"
                min={1}
                max={100}
                value={activeJobs}
                onChange={(e) => setActiveJobs(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
              />
            </label>
          </div>
        ),
      };
    }

    if (activeId === 'door') {
      const safeArrivals = Math.max(1, dailyArrivals);
      const waitDays = queueSize / safeArrivals;
      const missingFiles = Math.round(queueSize * (missingInfoPct / 100));
      const approvalFiles = queueSize - missingFiles;
      const missingWait = (missingFiles / safeArrivals).toFixed(1);
      const approvalWait = (approvalFiles / safeArrivals).toFixed(1);

      return {
        summaryLine: `Little’s Law: ${queueSize} files ÷ ${safeArrivals}/day = ${waitDays.toFixed(1)} days total wait  (${missingWait}d blocked on missing info  +  ${approvalWait}d awaiting approval)`,
        highlightMetric: `${waitDays.toFixed(1)} days`,
        highlightLabel: `${missingFiles} files missing data · ${approvalFiles} ready for approval`,
        briefSummary: `Operations Doors Diagnostic: ${queueSize} items in queue at ${safeArrivals}/day (${waitDays.toFixed(1)}d average wait; ${missingInfoPct}% blocked on missing intake data).`,
        controls: (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">Files / Day Arriving</span>
              <input
                type="number"
                min={1}
                value={dailyArrivals}
                onChange={(e) => setDailyArrivals(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">Active Queue Backlog</span>
              <input
                type="number"
                min={0}
                value={queueSize}
                onChange={(e) => setQueueSize(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">% Missing Client Data</span>
              <input
                type="number"
                min={0}
                max={100}
                value={missingInfoPct}
                onChange={(e) => setMissingInfoPct(Math.min(100, Math.max(0, Number(e.target.value) || 0)))}
                className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
              />
            </label>
          </div>
        ),
      };
    }

    if (activeId === 'portal') {
      const grossHours = (monthlyOrders * minsPerOrder) / 60;
      const netHours = Math.max(0, grossHours - maintAndQaHours);
      const annualValue = Math.round(netHours * hourlyCost * 12);

      return {
        summaryLine: `Net recovered = (${monthlyOrders} × ${(minsPerOrder / 60).toFixed(2)}h) − ${maintAndQaHours}h QA/maint = ${netHours.toFixed(1)} hrs/mo  →  $${annualValue.toLocaleString()}/yr @ $${hourlyCost}/hr`,
        highlightMetric: `${netHours.toFixed(1)} hrs/mo`,
        highlightLabel: `$${annualValue.toLocaleString()}/yr net capacity recovered`,
        briefSummary: `Automation Portal Diagnostic: ${monthlyOrders} records/mo at ${minsPerOrder} mins each (${netHours.toFixed(1)} net hrs/mo / $${annualValue.toLocaleString()}/yr after ${maintAndQaHours}h QA & maintenance).`,
        controls: (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">Records / Month</span>
              <input
                type="number"
                min={1}
                value={monthlyOrders}
                onChange={(e) => setMonthlyOrders(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">Manual Mins / Item</span>
              <input
                type="number"
                min={1}
                value={minsPerOrder}
                onChange={(e) => setMinsPerOrder(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">QA + Maint (hrs/mo)</span>
              <input
                type="number"
                min={0}
                value={maintAndQaHours}
                onChange={(e) => setMaintAndQaHours(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">Loaded Rate ($/hr)</span>
              <input
                type="number"
                min={10}
                value={hourlyCost}
                onChange={(e) => setHourlyCost(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
              />
            </label>
          </div>
        ),
      };
    }

    // Vault (3-Way Trust Tie-Out)
    const bankVsBook = adjBankBal - bookControlBal;
    const bookVsSub = bookControlBal - sumSubLedgers;
    const totalVariance = Math.abs(bankVsBook) + Math.abs(bookVsSub);

    return {
      summaryLine: `3-Way Check: Bank ($${adjBankBal.toLocaleString()}) ↔ Book ($${bookControlBal.toLocaleString()}) [Δ $${bankVsBook.toLocaleString()}] ↔ Client Sub-Ledgers ($${sumSubLedgers.toLocaleString()}) [Δ $${bookVsSub.toLocaleString()}]`,
      highlightMetric: totalVariance === 0 ? '$0 · AUDIT READY' : `Δ $${totalVariance.toLocaleString()}`,
      highlightLabel:
        totalVariance === 0
          ? '3-way trust balance verified across Bank, Book & Sub-Ledgers'
          : 'Unreconciled 3-way trust discrepancy requiring ledger remediation',
      briefSummary: `Lockbox Vault 3-Way Trust Diagnostic: Adjusted Bank $${adjBankBal.toLocaleString()}, Control Book $${bookControlBal.toLocaleString()}, Sub-Ledgers $${sumSubLedgers.toLocaleString()} (Variance Δ $${totalVariance.toLocaleString()}).`,
      controls: (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="block">
            <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">Adjusted Bank ($)</span>
            <input
              type="number"
              step={500}
              value={adjBankBal}
              onChange={(e) => setAdjBankBal(Number(e.target.value) || 0)}
              className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">Control Book ($)</span>
            <input
              type="number"
              step={500}
              value={bookControlBal}
              onChange={(e) => setBookControlBal(Number(e.target.value) || 0)}
              className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[10px] uppercase text-[#00776e] font-bold">Sum of Sub-Ledgers ($)</span>
            <input
              type="number"
              step={500}
              value={sumSubLedgers}
              onChange={(e) => setSumSubLedgers(Number(e.target.value) || 0)}
              className="mt-1 w-full bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 font-mono text-sm text-[#102238]"
            />
          </label>
        </div>
      ),
    };
  };

  const liveMath = renderLiveHarnessMath();

  const handleLaunchBrief = () => {
    try {
      sessionStorage.setItem(
        'lockbox_fortress_brief',
        JSON.stringify({
          chamber: activeChamber.openingType,
          question: currentQ.q,
          diagnostic: liveMath.briefSummary,
          tools: activeChamber.orgHarness.sources.join(', '),
        })
      );
    } catch {
      // ignore storage quota errors
    }
    onNavigate('intake');
  };

  const handleAskFortress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuestion.trim() || askingAi) return;
    setAskingAi(true);
    setAiAnswer(null);
    try {
      const prompt = `You are Nicholas "The Professor" Kraemer at Lockbox Portfolio Management (a series of FinStack Systems LLC).
A business owner has stepped up to ${activeChamber.openingType} (${activeChamber.orgLayer}) in The Professor's Notes CRM & Diagnostic Harness and asked:
"${customQuestion.trim()}"

Respond in 3 crisp parts (plain text, concise, zero fluff, under 130 words total):
1. FORMULA / METRIC TO CHECK: Give one concrete equation or ledger tie-out to measure first.
2. DATA HARNESS FIX: Name which systems/records must connect and where human approval belongs.
3. FIRST STEP: One practical Monday-morning action.`;

      const reply = await generateAiText({ contents: prompt });
      setAiAnswer(reply.trim());
    } catch {
      setAiAnswer(
        'Could not reach the live diagnostic engine right now—carry your question into Guided Project Intake below and Nicholas will review it directly.'
      );
    } finally {
      setAskingAi(false);
    }
  };

  // Distinct architectural SVG glyph for each opening on the mountain fortress
  const renderOpeningGlyph = (chamber: FortressChamber, isSelected: boolean) => {
    const { x, y } = chamber.coords;
    const stroke = isSelected ? '#06182c' : '#57e2ce';
    const fillBg = isSelected ? '#57e2ce' : '#06182ce6';

    return (
      <g
        key={chamber.id}
        transform={`translate(${x}, ${y})`}
        onClick={() => selectChamber(chamber.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectChamber(chamber.id);
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`${chamber.openingType}: ${chamber.orgLayer}`}
        aria-pressed={isSelected}
        style={{ cursor: 'pointer' }}
      >
        {/* Outer halo pulse when selected */}
        {isSelected && (
          <circle
            cx="0"
            cy="0"
            r="34"
            fill="rgba(87, 226, 206, 0.18)"
            stroke="#57e2ce"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
        )}

        {/* Architectural Plaque */}
        <rect
          x="-24"
          y="-24"
          width="48"
          height="48"
          rx="9"
          fill={fillBg}
          stroke={isSelected ? '#ffffff' : '#57e2ce'}
          strokeWidth={isSelected ? '2' : '1.4'}
        />

        {/* 1. GATEWAY: Arched Fortress Entryway */}
        {chamber.id === 'gateway' && (
          <g stroke={stroke} strokeWidth="2" fill="none">
            <path d="M-12 14 V-2 A12 12 0 0 1 12 -2 V14" />
            <line x1="-16" y1="14" x2="16" y2="14" />
            <path d="M0 -8 V10 M-5 4 L0 10 L5 4" strokeWidth="1.7" />
          </g>
        )}

        {/* 2. WINDOW: 4-Pane Watchtower Casement Window */}
        {chamber.id === 'window' && (
          <g stroke={stroke} strokeWidth="1.9" fill="none">
            <rect x="-12" y="-12" width="24" height="24" rx="2" />
            <line x1="0" y1="-12" x2="0" y2="12" />
            <line x1="-12" y1="0" x2="12" y2="0" />
          </g>
        )}

        {/* 3. DOOR: Double Bastion Doors */}
        {chamber.id === 'door' && (
          <g stroke={stroke} strokeWidth="1.9" fill="none">
            <rect x="-13" y="-13" width="12" height="26" />
            <rect x="1" y="-13" width="12" height="26" />
            <circle cx="-4" cy="0" r="1.2" fill={stroke} />
            <circle cx="4" cy="0" r="1.2" fill={stroke} />
          </g>
        )}

        {/* 4. PORTAL: Luminous Hex / Conduit Portal */}
        {chamber.id === 'portal' && (
          <g stroke={stroke} strokeWidth="1.9" fill="none">
            <polygon points="0,-14 12,-7 12,7 0,14 -12,7 -12,-7" />
            <circle cx="0" cy="0" r="4.5" />
          </g>
        )}

        {/* 5. VAULT: Constant [π] Lockbox Bedrock Vault */}
        {chamber.id === 'vault' && (
          <g stroke={stroke} strokeWidth="2" fill="none">
            <path d="M-9 -12 H-14 V12 H-9 M9 -12 H14 V12 H9" />
            <text
              x="0"
              y="5"
              textAnchor="middle"
              fill={stroke}
              stroke="none"
              fontFamily="Arial, sans-serif"
              fontWeight="700"
              fontSize="15"
            >
              π
            </text>
          </g>
        )}

        {/* Label Pill Below Node */}
        <g transform="translate(0, 38)">
          <rect
            x="-58"
            y="-10"
            width="116"
            height="20"
            rx="4"
            fill={isSelected ? '#57e2ce' : '#06182ceb'}
            stroke={isSelected ? '#57e2ce' : 'rgba(87,226,206,0.45)'}
            strokeWidth="1"
          />
          <text
            x="0"
            y="4"
            textAnchor="middle"
            fill={isSelected ? '#06182c' : '#f1f8f7'}
            fontFamily="Menlo, monospace"
            fontWeight="700"
            fontSize="9.5"
            letterSpacing="0.06em"
          >
            {chamber.id.toUpperCase()} · 0{FORTRESS_CHAMBERS.indexOf(chamber) + 1}
          </text>
        </g>
      </g>
    );
  };

  return (
    <div className="space-y-8">
      {/* Interactive Mountain Fortress & Stacked CRM Data Conduit Map */}
      <div className="rounded-2xl overflow-hidden border border-[#ccd9d9] bg-[#06182c] text-white shadow-xl">
        {/* Top Telemetry Bar */}
        <div className="px-5 py-3.5 bg-[#06182c] border-b border-white/15 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#57e2ce]" />
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#57e2ce] font-semibold">
              Mountain Fortress · Business CRM &amp; Diagnostic Org Harness
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#cedce5]">
            SELECT A GATEWAY, WINDOW, DOOR, PORTAL OR VAULT TO INSPECT
          </span>
        </div>

        {/* Visual Mountain Fortress Interactive SVG Canvas */}
        <div
          className="relative w-full overflow-hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,24,44,0.72) 0%, rgba(6,24,44,0.5) 45%, rgba(6,24,44,0.92) 100%), url(/range.png) center 42% / cover no-repeat',
          }}
        >
          <svg
            viewBox="0 0 760 325"
            className="w-full h-auto block select-none"
            role="group"
            aria-label="Interactive Mountain Fortress business diagnostic map"
          >
            {/* Subtle Engineering Elevation Grid */}
            <g stroke="rgba(135, 255, 238, 0.12)" strokeWidth="0.8" strokeDasharray="3 6">
              <line x1="30" y1="70" x2="730" y2="70" />
              <line x1="30" y1="140" x2="730" y2="140" />
              <line x1="30" y1="210" x2="730" y2="210" />
              <line x1="30" y1="280" x2="730" y2="280" />
              <line x1="118" y1="35" x2="118" y2="295" />
              <line x1="252" y1="35" x2="252" y2="295" />
              <line x1="375" y1="35" x2="375" y2="295" />
              <line x1="512" y1="35" x2="512" y2="295" />
              <line x1="648" y1="35" x2="648" y2="295" />
            </g>

            {/* Architectural Fortress Ridgeline Silhouette */}
            <path
              d="M20 295 L105 205 L165 220 L252 88 L332 170 L375 138 L442 182 L512 108 L590 185 L648 158 L738 295 Z"
              fill="rgba(16, 34, 56, 0.42)"
              stroke="rgba(87, 226, 206, 0.42)"
              strokeWidth="1.4"
            />

            {/* Data Harness Conduit Lines Connecting All 5 Fortress Chambers */}
            <path
              d="M118 252 L252 158 L375 214 L512 182 L648 248"
              fill="none"
              stroke="#57e2ce"
              strokeWidth="2"
              strokeDasharray="6 5"
              opacity="0.75"
            />
            <path
              d="M118 252 Q375 295 648 248"
              fill="none"
              stroke="rgba(87, 226, 206, 0.35)"
              strokeWidth="1.2"
            />

            {/* Telemetry Readout in Sky */}
            <text
              x="40"
              y="42"
              fill="#acf9eb"
              fontFamily="Menlo, monospace"
              fontSize="10.5"
              letterSpacing="0.08em"
            >
              FORTRESS HARNESS // {activeChamber.altitude} // {activeChamber.openingType}
            </text>

            {/* Render All 5 Interactive Openings */}
            {FORTRESS_CHAMBERS.map((chamber) =>
              renderOpeningGlyph(chamber, chamber.id === activeId)
            )}
          </svg>
        </div>

        {/* Stacked 5-Layer CRM Org Harness Selector Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-5 border-t border-white/15 bg-[#102238]">
          {FORTRESS_CHAMBERS.map((chamber, idx) => {
            const selected = chamber.id === activeId;
            return (
              <button
                key={chamber.id}
                type="button"
                onClick={() => selectChamber(chamber.id)}
                className={`text-left p-4 border-b sm:border-b-0 sm:border-r last:border-r-0 border-white/10 transition-colors ${
                  selected
                    ? 'bg-[#57e2ce] text-[#06182c]'
                    : 'bg-[#102238] text-white hover:bg-white/5'
                }`}
              >
                <div
                  className={`font-mono text-[10px] uppercase tracking-wider font-bold ${
                    selected ? 'text-[#06182c]' : 'text-[#57e2ce]'
                  }`}
                >
                  0{idx + 1} · {chamber.id.toUpperCase()}
                </div>
                <div className="font-bold text-sm mt-1 leading-snug">
                  {chamber.orgLayer}
                </div>
                <div
                  className={`font-mono text-[10px] mt-1 ${
                    selected ? 'text-[#102238]/80' : 'text-[#cedce5]/75'
                  }`}
                >
                  {chamber.ownerRole}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Chamber Workspace: CRM Data Topology + Questions + Live Calculator */}
      <div className="bg-white border border-[#ccd9d9] rounded-2xl overflow-hidden shadow-[0_8px_28px_rgba(16,34,56,0.06)]">
        {/* Chamber Header */}
        <div className="px-6 md:px-8 py-6 bg-[#f1f8f7] border-b border-[#ccd9d9] flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#00776e] font-bold">
              {activeChamber.tier} · {activeChamber.openingType}
            </div>
            <h3 className="!text-2xl md:!text-3xl !mt-1.5 !mb-1 text-[#102238]">
              {activeChamber.title}
            </h3>
            <div className="font-mono text-xs text-[#465b69]">
              ORG OWNER: <strong className="text-[#102238]">{activeChamber.ownerRole}</strong> · ENTITIES:{' '}
              {activeChamber.orgHarness.crmEntities.join('  |  ')}
            </div>
          </div>

          <div className="bg-[#06182c] text-white rounded-xl px-4 py-3 text-right shrink-0">
            <div className="font-mono text-lg md:text-xl font-bold text-[#57e2ce]">
              {liveMath.highlightMetric}
            </div>
            <div className="font-mono text-[10px] text-[#cedce5] max-w-[230px]">
              {liveMath.highlightLabel}
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-8">
          {/* 3-Stage Stacked CRM / Systems Data Flow Harness */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#00776e] font-bold mb-3">
              CRM &amp; Systems Data Harness Architecture
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              <div className="bg-[#f1f8f7] border border-[#ccd9d9] rounded-xl p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#465b69] font-bold mb-2">
                  01 / Source Records &amp; Inputs
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeChamber.orgHarness.sources.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 bg-white border border-[#ccd9d9] rounded text-xs font-semibold text-[#102238]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-[#102238] text-white border border-[#102238] rounded-xl p-4 flex flex-col justify-center">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#57e2ce] font-bold mb-1">
                  02 / Lockbox Control Gate →
                </div>
                <div className="font-bold text-base">{activeChamber.orgHarness.harnessNode}</div>
                <div className="font-mono text-[11px] text-[#cedce5] mt-1">
                  {activeChamber.orgHarness.crmEntities.join(' → ')}
                </div>
              </div>

              <div className="bg-[#f1f8f7] border border-[#ccd9d9] rounded-xl p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#00776e] font-bold mb-2">
                  03 / Verified Executive Outputs
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeChamber.orgHarness.outputs.map((o) => (
                    <span
                      key={o}
                      className="px-2.5 py-1 bg-white border border-[#00776e]/40 rounded text-xs font-semibold text-[#00776e]"
                    >
                      ✓ {o}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Business Questions Selector & Worked Answer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#00776e] font-bold mb-2">
                Select a business question at this {activeChamber.id}
              </div>
              {activeChamber.questions.map((item, idx) => {
                const active = idx === questionIdx;
                return (
                  <button
                    key={item.q}
                    type="button"
                    onClick={() => setQuestionIdx(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all text-sm font-bold leading-snug ${
                      active
                        ? 'bg-[#102238] text-white border-[#102238] shadow-sm'
                        : 'bg-[#f1f8f7] text-[#102238] border-[#ccd9d9] hover:border-[#00776e]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] mr-2 ${
                        active ? 'text-[#57e2ce]' : 'text-[#00776e]'
                      }`}
                    >
                      Q{idx + 1}.
                    </span>
                    {item.q}
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-[#f1f8f7] border border-[#ccd9d9] rounded-xl p-5 md:p-6 space-y-5">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#00776e] font-bold">
                  The Professor’s Diagnostic Answer
                </div>
                <p className="text-[#102238] text-base leading-relaxed mt-2 mb-3">
                  {currentQ.answer}
                </p>
                <div className="text-xs font-mono text-[#00776e] bg-white border-l-3 border border-[#ccd9d9] border-l-[#00776e] rounded px-3.5 py-2.5">
                  <strong>HARNESS RULE:</strong> {currentQ.actionHint}
                </div>
              </div>

              {/* Interactive Worked Formula & Live Inputs */}
              <div className="pt-4 border-t border-[#ccd9d9] space-y-3">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#102238] font-bold">
                  Interactive Worked Math — Test Your Own Numbers
                </div>
                {liveMath.controls}
                <div className="c-math !bg-white border border-[#ccd9d9] !text-xs md:!text-sm">
                  {liveMath.summaryLine}
                </div>
              </div>
            </div>
          </div>

          {/* Ask Your Own Business Question Through the Fortress Gateway (Full /notes mode or expandable) */}
          {!compact && (
            <div className="pt-6 border-t border-[#ccd9d9]">
              <div className="bg-[#06182c] text-white rounded-xl p-6">
                <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#57e2ce] font-bold mb-1">
                  Interactive Fortress Inquiry · Ask The Professor
                </div>
                <p className="text-sm text-[#cedce5] mb-4">
                  Have a specific reporting, CRM, trust-accounting or automation bottleneck? Ask through{' '}
                  <strong className="text-white">{activeChamber.openingType}</strong> for an immediate formula &amp; systems diagnosis.
                </p>
                <form onSubmit={handleAskFortress} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={customQuestion}
                    onChange={(e) => setCustomQuestion(e.target.value)}
                    placeholder={`e.g., How should we connect ${activeChamber.orgHarness.sources[0]} to eliminate weekly manual reconciliation?`}
                    className="flex-1 bg-[#102238] border border-white/20 rounded-md px-4 py-3 text-sm text-white placeholder-[#9ab2c2] focus:border-[#57e2ce] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={askingAi || !customQuestion.trim()}
                    className="c-btn shrink-0 disabled:opacity-40"
                  >
                    {askingAi ? 'Analyzing...' : 'Answer through gateway →'}
                  </button>
                </form>

                {aiAnswer && (
                  <div className="mt-4 p-4 rounded-lg bg-[#102238] border border-[#57e2ce]/40 text-sm text-[#f1f8f7] whitespace-pre-wrap leading-relaxed font-mono">
                    {aiAnswer}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Action Gateways Footer */}
          <div className="pt-5 border-t border-[#ccd9d9] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleLaunchBrief}
                className="c-btn c-btn-dark text-sm"
              >
                Carry this diagnostic into a project brief →
              </button>
              <a
                href={`/${activeChamber.specialistPanel}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(activeChamber.specialistPanel);
                }}
                className="c-btn c-btn-ghost text-sm"
              >
                {activeChamber.specialistLabel}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              {activeChamber.externalPlatform && (
                <a
                  href={activeChamber.externalPlatform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="c-link text-sm"
                >
                  {activeChamber.externalPlatform.label}
                </a>
              )}
              {compact && (
                <a
                  href="/notes"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('notes');
                  }}
                  className="c-link text-sm"
                >
                  Open full Fortress Diagnostic &amp; live Q&amp;A →
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MountainFortressNotes;
