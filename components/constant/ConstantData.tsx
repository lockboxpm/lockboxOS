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
  howItWorks: string;
  deliverables: string;
  specialistPanel: PanelType;
  specialistLabel: string;
}

export const CONSTANT_SERVICES: ConstantServiceItem[] = [
  {
    icon: 'chart',
    title: 'Financial systems',
    summary:
      'See where cash is tied up. Connect bookkeeping, forecasts and management reports to the decisions you make each month.',
    howItWorks:
      'Start with the last month you closed. Trace an invoice from the source system to the ledger, reconcile discrepancies and build a cash forecast that shows when payments are due.',
    deliverables: 'A monthly close checklist, a rolling cash forecast and a management report.',
    specialistPanel: 'tax',
    specialistLabel: 'View accounting & tax details',
  },
  {
    icon: 'layers',
    title: 'Business operations',
    summary:
      'Follow a job from quote to payment. Find slow approvals, missed handoffs and work that depends on one person.',
    howItWorks:
      'Map one recurring job with the team that does it. Set an owner for each decision, define when a delay needs attention and test the revised process on a live job.',
    deliverables: 'A process map, a list of responsibilities and a weekly operating review.',
    specialistPanel: 'realestate-consulting',
    specialistLabel: 'View property & field operations',
  },
  {
    icon: 'flow',
    title: 'AI & automation',
    summary:
      'Connect the tools your team uses. Automate repeat data entry and route exceptions to someone who can resolve them.',
    howItWorks:
      'Choose a repetitive task with a clear success measure. Test the integration against past examples, define what needs human approval and document how to recover from a failed run.',
    deliverables: 'A working integration, an exception queue and a handover guide.',
    specialistPanel: 'tech-consulting',
    specialistLabel: 'View systems & automation catalog',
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
      <h2 style={{ margin: 0 }}>{heading}</h2>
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
