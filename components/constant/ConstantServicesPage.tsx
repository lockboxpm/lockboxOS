import React from 'react';
import type { PanelType } from '../../types';
import {
  CONSTANT_SERVICES,
  FINSTACK_SOLUTIONS,
  PRACTICE_SOLUTIONS,
  ConstantCtaBand,
} from './ConstantData';

interface ConstantServicesPageProps {
  onNavigate: (panel: PanelType) => void;
  initialOpenIndex?: number;
}

const RATE_TIERS = [
  ['Global Team Members (GTM)', '$15+ / hr', 'Bilingual global staff for full-time or part-time operational & administrative assignments.'],
  ['Implementation Team', '$50+ / hr', 'Bookkeeping, structured data operations, UX/web implementation and workflow support.'],
  ['Systems Architects', '$100–$250 / hr', 'Senior systems design, Playwright/API automation, database architecture and ERP integrations.'],
  ['Nicholas Kraemer (Direct)', '$400–$1,200 / hr', 'Direct executive partnership for high-stakes financial engineering, audit defense & AI architecture.'],
];

const ConstantServicesPage: React.FC<ConstantServicesPageProps> = ({
  onNavigate,
  initialOpenIndex = 0,
}) => {
  const go = (e: React.MouseEvent, panel: PanelType) => {
    e.preventDefault();
    onNavigate(panel);
  };

  return (
    <div className="c-editorial">
      <section className="c-intro">
        <div className="c-wrap">
          <div className="c-tag">Services &amp; Engagement Models</div>
          <h1>How Lockbox works</h1>
          <p className="c-lead">
            Choose the business problem you want to solve—from fixed-fee bookkeeping repairs, tax filings and IOLTA/DRE trust audits to fractional CFO leadership and custom AI automation.
          </p>
        </div>
      </section>

      {/* Core 3 Service Pillars */}
      <section className="c-block">
        <div className="c-wrap">
          <div className="c-tag">Core disciplines</div>
          <h2>Three operating pillars</h2>
          {CONSTANT_SERVICES.map((svc, idx) => (
            <details
              key={`${svc.title}-${initialOpenIndex}`}
              className="c-details"
              open={idx === initialOpenIndex}
            >
              <summary>{svc.title}</summary>
              <p>{svc.summary}</p>
              <p className="!text-xs font-mono !text-[#00776e] bg-[#f1f8f7] border border-[#ccd9d9] rounded px-3.5 py-2.5">
                PLATFORMS: {svc.systems}
              </p>
              <p>{svc.howItWorks}</p>
              <p>
                <strong className="text-[#102238]">Example deliverables</strong>
                <br />
                {svc.deliverables}
              </p>
              <div className="flex flex-wrap items-center gap-5 mt-5">
                <a
                  href="/intake"
                  onClick={(e) => go(e, 'intake')}
                  className="c-btn"
                >
                  Start a project
                </a>
                <a
                  href={`/${svc.specialistPanel}`}
                  onClick={(e) => go(e, svc.specialistPanel)}
                  className="c-link"
                >
                  {svc.specialistLabel}
                </a>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Full Practice Catalogs & Transparent Pricing */}
      <section className="c-block c-soft relative overflow-hidden">
        <img src="/pi_alpha.png" alt="" aria-hidden="true" className="c-pi-watermark" />
        <div className="c-wrap relative z-10">
          <div className="c-tag">Specialist catalogs &amp; fixed-rate packages</div>
          <h2>Practice areas &amp; transparent pricing</h2>
          <p className="c-copy">
            Every specialist catalog below includes concrete scope breakdowns, fixed-rate packages or indicative terms—including online cart checkout for standard tax, bookkeeping and credit-analysis engagements.
          </p>

          <div className="mt-6">
            {PRACTICE_SOLUTIONS.map((sol) => (
              <div key={sol.title} className="c-item">
                <div>
                  <small>{sol.tag}</small>
                  <h3>{sol.title}</h3>
                  <div className="font-mono text-xs text-[#00776e] mt-2">
                    {sol.pricingHint}
                  </div>
                </div>
                <div>
                  <p>{sol.description}</p>
                  <a
                    href={`/${sol.panel}`}
                    onClick={(e) => go(e, sol.panel)}
                    className="c-link"
                  >
                    {sol.cta}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Hourly & Retainer Delivery Tiers */}
          <div className="mt-12 pt-10 border-t border-[#ccd9d9]">
            <div className="c-tag">Delivery staffing tiers</div>
            <h3 className="!text-2xl mt-3 mb-6">Flexible hourly &amp; blended team rates</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {RATE_TIERS.map(([tier, rate, desc]) => (
                <div
                  key={tier}
                  className="bg-white border border-[#ccd9d9] rounded-xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="font-mono text-xs uppercase tracking-wider text-[#00776e] font-semibold">
                      {tier}
                    </div>
                    <div className="text-2xl font-bold text-[#102238] my-2 tracking-tight">
                      {rate}
                    </div>
                    <p className="text-sm text-[#465b69] m-0 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FinStack Software Solutions Cross-Link */}
      <section className="c-block">
        <div className="c-wrap">
          <div className="c-tag">FinStack Systems LLC · Software Platforms</div>
          <h2>Purpose-built financial &amp; tax platforms</h2>
          <p className="c-copy">
            When an engagement calls for dedicated software rather than custom consulting alone, Lockbox deploys platforms built under our parent Wyoming Series LLC, <strong>FinStack Systems</strong>.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {FINSTACK_SOLUTIONS.slice(1).map((plat) => (
              <div
                key={plat.name}
                className="border border-[#ccd9d9] bg-[#f1f8f7] rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#00776e] font-bold">
                    {plat.status} · {plat.badge}
                  </div>
                  <h3 className="!text-xl !mt-2 !mb-1">{plat.name}</h3>
                  <p className="text-sm text-[#465b69] mb-4">{plat.subtitle}</p>
                </div>
                <a
                  href={plat.url}
                  target={plat.url.startsWith('http') ? '_blank' : undefined}
                  rel={plat.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="c-link text-sm"
                >
                  {plat.ctaLabel}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConstantCtaBand onNavigate={onNavigate} />
    </div>
  );
};

export default ConstantServicesPage;
