import React from 'react';
import type { PanelType } from '../../types';
import { ConstantCtaBand } from './ConstantData';

interface ConstantPortfolioPageProps {
  onNavigate: (panel: PanelType) => void;
}

const OPERATING_VENTURES = [
  {
    sector: 'Construction · Principal & CA Gen B Contractor',
    name: 'Elevated Exterior Elements',
    description:
      'Custom decks, fencing and outdoor living projects in the San Francisco Bay Area.',
    domain: 'elevatedexteriorelements.com',
  },
  {
    sector: 'Hospitality · Technical Director & President',
    name: 'Puma Mala',
    description:
      'A nature reserve and retreat destination in Ojochal, Costa Rica, developed through Selva Oculta de Sueños.',
    domain: 'www.pumamala.com',
  },
  {
    sector: 'Infrastructure · Director of Infrastructure & Finance',
    name: 'Sierra Morena Tower',
    description:
      'Bay Area infrastructure for broadcast, radar, telecommunications and satellite systems.',
    domain: 'www.sierramorenatower.com',
  },
  {
    sector: 'Technology · Chief Executive Officer',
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
          <div className="c-tag">Portfolio</div>
          <h1>Operating ventures</h1>
          <p className="c-lead">
            Explore the businesses and infrastructure Nicholas operates directly across the United States and Costa Rica—kept distinct from advisory client engagements.
          </p>
        </div>
      </section>

      <section className="c-block">
        <div className="c-wrap">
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

      <section className="c-block c-soft relative overflow-hidden">
        <img src="/pi_alpha.png" alt="" aria-hidden="true" className="c-pi-watermark" />
        <div className="c-wrap relative z-10">
          <div className="c-tag">Client work</div>
          <h2>Clients &amp; partners</h2>
          <p className="c-copy">
            Alongside operated ventures, Lockbox Portfolio Management delivers financial systems, trust accounting, and workflow automation for independent client organizations. Each record states Nicholas’s consulting role and engagement scope.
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
