import React from 'react';
import type { PanelType } from '../../types';
import { ConstantCtaBand } from './ConstantData';
import MountainFortressNotes, { FORTRESS_CHAMBERS } from './MountainFortressNotes';

interface ConstantNotesPageProps {
  onNavigate: (panel: PanelType) => void;
}

const ConstantNotesPage: React.FC<ConstantNotesPageProps> = ({ onNavigate }) => {
  return (
    <div className="c-editorial">
      <section className="c-intro">
        <div className="c-wrap">
          <div className="c-tag">The Professor’s Notes · Mountain Fortress Harness</div>
          <h1>Business data &amp; question portals</h1>
          <p className="c-lead !max-w-3xl">
            Every company runs through five connected chambers—from CRM intake gateways and watchtower cash windows to operations doors, AI automation portals and the bedrock [π] trust vault. Click any opening to trace how data moves, test your own numbers, or ask a question directly through the fortress.
          </p>
        </div>
      </section>

      <section className="c-block c-soft relative overflow-hidden">
        <img src="/pi_alpha.png" alt="" aria-hidden="true" className="c-pi-watermark" />
        <div className="c-wrap relative z-10">
          <MountainFortressNotes onNavigate={onNavigate} compact={false} />
        </div>
      </section>

      {/* Stacked Full-Org Ledger Index */}
      <section className="c-block">
        <div className="c-wrap">
          <div className="c-tag">Complete Org Topology</div>
          <h2>Five-layer CRM &amp; ledger stack at a glance</h2>
          <p className="c-copy">
            Use this reference stack when auditing why reports disagree across sales, operations, and accounting. Each layer hands a verified key to the next.
          </p>

          <div className="mt-6">
            {FORTRESS_CHAMBERS.map((c, idx) => (
              <div key={c.id} className="c-item">
                <div>
                  <small>
                    0{idx + 1} · {c.openingType}
                  </small>
                  <h3>{c.orgLayer}</h3>
                  <div className="font-mono text-xs text-[#465b69] mt-1">
                    Owner: {c.ownerRole}
                  </div>
                </div>
                <div>
                  <p className="!mb-2">
                    <strong className="text-[#102238]">Control Harness:</strong> {c.orgHarness.harnessNode} ({c.orgHarness.crmEntities.join(' → ')})
                  </p>
                  <p className="!text-sm !mb-3">
                    <strong className="text-[#00776e]">Key Question:</strong> {c.questions[0].q} — {c.questions[0].actionHint}
                  </p>
                  <a
                    href={`/${c.specialistPanel}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(c.specialistPanel);
                    }}
                    className="c-link text-sm"
                  >
                    {c.specialistLabel} →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConstantCtaBand onNavigate={onNavigate} />
    </div>
  );
};

export default ConstantNotesPage;
