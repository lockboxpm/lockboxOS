import React from 'react';
import type { PanelType } from '../../types';
import { CONSTANT_SERVICES, ConstantCtaBand } from './ConstantData';

interface ConstantServicesPageProps {
  onNavigate: (panel: PanelType) => void;
  initialOpenIndex?: number;
}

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
          <div className="c-tag">Services</div>
          <h1>How Lockbox works</h1>
          <p className="c-lead">
            Choose the business problem you want to solve. Each example shows what a project might deliver.
          </p>
        </div>
      </section>

      <section className="c-block">
        <div className="c-wrap">
          {CONSTANT_SERVICES.map((svc, idx) => (
            <details
              key={`${svc.title}-${initialOpenIndex}`}
              className="c-details"
              open={idx === initialOpenIndex}
            >
              <summary>{svc.title}</summary>
              <p>{svc.summary}</p>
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

      <section className="c-block c-soft relative overflow-hidden">
        <img src="/pi_alpha.png" alt="" aria-hidden="true" className="c-pi-watermark" />
        <div className="c-wrap relative z-10">
          <div className="c-tag">Specialist work</div>
          <h2>Beyond the back office</h2>

          <div className="c-item">
            <div>
              <small>Property</small>
              <h3>Real estate operations</h3>
            </div>
            <div>
              <p>
                Connect property reporting, trust accounting, maintenance workflows and project budgets across residential and commercial portfolios.
              </p>
              <a
                href="/real-estate"
                onClick={(e) => go(e, 'realestate-consulting')}
                className="c-link"
              >
                Explore real estate advisory
              </a>
            </div>
          </div>

          <div className="c-item">
            <div>
              <small>Accounting &amp; Tax</small>
              <h3>Multi-entity close &amp; tax readiness</h3>
            </div>
            <div>
              <p>
                Clean historical ledgers, reconcile intercompany balances and prepare structured schedules for year-end tax filings.
              </p>
              <a
                href="/accounting"
                onClick={(e) => go(e, 'tax')}
                className="c-link"
              >
                Explore accounting &amp; tax systems
              </a>
            </div>
          </div>

          <div className="c-item">
            <div>
              <small>Capital</small>
              <h3>Financing preparation</h3>
            </div>
            <div>
              <p>
                Organize forecasts and supporting documents for independent lenders. Lockbox provides advisory support and does not issue loans.
              </p>
              <a
                href="/lending"
                onClick={(e) => go(e, 'lending')}
                className="c-link"
              >
                Prepare a capital inquiry
              </a>
            </div>
          </div>

          <div className="c-item">
            <div>
              <small>Engineering</small>
              <h3>Software integrations &amp; agents</h3>
            </div>
            <div>
              <p>
                Custom browser automation, ERP/CRM bridges and supported platforms across property, field operations and finance.
              </p>
              <div className="flex flex-wrap gap-6">
                <a
                  href="/consulting"
                  onClick={(e) => go(e, 'tech-consulting')}
                  className="c-link"
                >
                  Advisory &amp; engagement tiers
                </a>
                <a
                  href="/integrations"
                  onClick={(e) => go(e, 'integrations')}
                  className="c-link"
                >
                  View supported platforms
                </a>
              </div>
            </div>
          </div>

          <div className="c-item">
            <div>
              <small>Leadership</small>
              <h3>Corporate retreats</h3>
            </div>
            <div>
              <p>
                Explore a working retreat in Costa Rica for your leadership team at Puma Mala in Ojochal.
              </p>
              <div className="flex flex-wrap gap-6">
                <a
                  href="/retreats"
                  onClick={(e) => go(e, 'retreats')}
                  className="c-link"
                >
                  Explore leadership retreats
                </a>
                <a
                  href="https://www.pumamala.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="c-link"
                >
                  Visit Puma Mala ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConstantCtaBand onNavigate={onNavigate} />
    </div>
  );
};

export default ConstantServicesPage;
