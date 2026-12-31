import React from 'react';
import type { PanelType } from '../../types';
import { FINSTACK_SOLUTIONS, ConstantCtaBand } from './ConstantData';

interface ConstantPortfolioPageProps {
  onNavigate: (panel: PanelType) => void;
}

const OPERATING_VENTURES = [
  {
    sector: 'Construction · Principal & CA Gen B Contractor (#B382267)',
    name: 'Elevated Exterior Elements',
    description:
      'Custom decks, fencing and outdoor living construction projects in the San Francisco Bay Area.',
    domain: 'elevatedexteriorelements.com',
  },
  {
    sector: 'Hospitality · Technical Director & President (Selva Oculta de Sueños)',
    name: 'Puma Mala & Costa Tortuga',
    description:
      'Nature reserve, oceanfront villa and executive retreat destination in Ojochal, Costa Rica.',
    domain: 'www.pumamala.com',
  },
  {
    sector: 'Infrastructure · Director of Infrastructure & Finance',
    name: 'Sierra Morena Tower',
    description:
      'Bay Area communications hub for broadcast, radar, telecommunications and satellite systems.',
    domain: 'www.sierramorenatower.com',
  },
  {
    sector: 'Security Technology · Chief Executive Officer',
    name: 'My Digital Security',
    description:
      'Remote monitoring, self-install security hardware and technical support across California and Nevada.',
    domain: 'mydigitalsecurity.pro',
  },
];

const ConstantPortfolioPage: React.FC<ConstantPortfolioPageProps> = ({ onNavigate }) => {
  return (
    <div className="c-editorial">
      <section className="c-intro">
        <div className="c-wrap">
          <div className="c-tag">Portfolio &amp; Brand Architecture</div>
          <h1>Software platforms &amp; operating ventures</h1>
          <p className="c-lead">
            Explore the FinStack Systems LLC financial software series alongside the real-world construction, hospitality, infrastructure and security businesses Nicholas operates directly across the US and Costa Rica.
          </p>
        </div>
      </section>

      {/* FinStack Systems LLC Series Architecture */}
      <section className="c-block">
        <div className="c-wrap">
          <div className="c-tag">FinStack Systems LLC · Wyoming Series Portfolio</div>
          <h2>Financial, tax &amp; reconciliation platforms</h2>
          <p className="c-copy">
            FinStack Systems LLC is a master Wyoming Series LLC operating distinct software and advisory series—providing structural isolation while sharing financial engineering and compliance DNA. Qualified private equity and partnership inquiries are coordinated with <strong>Lend Architect, LLC</strong>.
          </p>

          <div className="mt-4">
            {FINSTACK_SOLUTIONS.map((plat) => (
              <div key={plat.name} className="c-item">
                <div>
                  <small>
                    {plat.status} · {plat.badge}
                  </small>
                  <h3>{plat.name}</h3>
                  <div className="text-sm font-semibold text-[#00776e] mt-1">
                    {plat.subtitle}
                  </div>
                </div>
                <div>
                  <p>{plat.description}</p>
                  <ul className="space-y-1.5 text-sm text-[#465b69] mb-4 list-disc pl-5">
                    {plat.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <a
                    href={plat.url}
                    target={plat.url.startsWith('http') ? '_blank' : undefined}
                    rel={plat.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="c-link"
                  >
                    {plat.ctaLabel}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operated Brick-and-Mortar & Infrastructure Ventures */}
      <section className="c-block c-soft">
        <div className="c-wrap">
          <div className="c-tag">Direct operations</div>
          <h2>Operated businesses &amp; infrastructure</h2>
          <p className="c-copy">
            Real-world operating companies led by Nicholas Kraemer—kept distinct from advisory client engagements.
          </p>
          {OPERATING_VENTURES.map((v) => (
            <div key={v.name} className="c-item">
              <div>
                <small>{v.sector}</small>
                <h3>{v.name}</h3>
              </div>
              <div>
                <p>{v.description}</p>
                <a
                  href={`https://${v.domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="c-link"
                >
                  Visit {v.name} ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Client Work Directory Link */}
      <section className="c-block relative overflow-hidden">
        <img src="/pi_alpha.png" alt="" aria-hidden="true" className="c-pi-watermark" />
        <div className="c-wrap relative z-10">
          <div className="c-tag">Client work</div>
          <h2>Clients &amp; partners</h2>
          <p className="c-copy">
            Alongside FinStack platforms and operated ventures, Lockbox Portfolio Management delivers financial systems, trust accounting, and workflow automation for independent client organizations—including Structure Properties, ShellCatch, GivePower, Rapido, Etheric Networks, L3Harris Technologies and the FAA.
          </p>
          <a
            href="/clients"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('clients');
            }}
            className="c-btn c-btn-dark"
          >
            Open the Lockbox client directory
          </a>
        </div>
      </section>

      <ConstantCtaBand onNavigate={onNavigate} />
    </div>
  );
};

export default ConstantPortfolioPage;
