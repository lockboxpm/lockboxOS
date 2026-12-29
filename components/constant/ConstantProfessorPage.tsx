import React from 'react';
import type { PanelType } from '../../types';
import { openCvInfographicPrintWindow } from '../../services/cvPdfGenerator';
import { ConstantCtaBand } from './ConstantData';

interface ConstantProfessorPageProps {
  onNavigate: (panel: PanelType) => void;
}

const SELECTED_EXPERIENCE = [
  {
    period: '2022 – 2024',
    company: 'Martello Group',
    role: 'Brokerage Director & VP · California',
    summary:
      'Applied SAP financial analysis, forecasting and treasury management to project profitability and cash flow.',
  },
  {
    period: '2020 – present',
    company: 'Selva Oculta de Sueños',
    role: 'Technical Director & President · Costa Rica',
    summary:
      'Led development of the Puma Mala wellness center and managed operations and infrastructure planning.',
  },
  {
    period: '2019 – present',
    company: 'My Digital Security Pro',
    role: 'CEO · Nevada & California',
    summary:
      'Managed product development, sales, business operations and bookkeeping.',
  },
  {
    period: '2010 – 2022',
    company: 'Onsite Property Systems',
    role: 'CEO · California',
    summary:
      'Used financial models to guide growth in a property systems business.',
  },
];

const ConstantProfessorPage: React.FC<ConstantProfessorPageProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, panel: PanelType) => {
    e.preventDefault();
    onNavigate(panel);
  };

  return (
    <div className="c-editorial">
      {/* Dark Hero Profile */}
      <section className="c-block c-night">
        <div className="c-wrap">
          <div className="c-pair">
            <div className="c-photo">
              <img src="/nick.png" alt="Nicholas Kraemer" />
            </div>
            <div>
              <div className="c-tag">The Professor</div>
              <h1>
                Nicholas
                <br />
                Kraemer
              </h1>
              <p className="c-lead">
                Business engineer, financial executive and operator at Lockbox Portfolio Management.
              </p>
              <p className="c-copy">
                I work in English and Spanish across the US and Costa Rica. My work ranges from building financial models to managing construction projects and developing software.
              </p>
              <div className="c-actions">
                <a
                  href="/cv"
                  onClick={(e) => go(e, 'cv')}
                  className="c-btn"
                >
                  Full CV and PDF options
                </a>
                <button
                  type="button"
                  onClick={() => openCvInfographicPrintWindow({ theme: 'light' })}
                  className="c-btn c-btn-outline"
                >
                  Download CV (PDF)
                </button>
                <a
                  href="/notes"
                  onClick={(e) => go(e, 'notes')}
                  className="c-btn c-btn-outline"
                >
                  Read my notes
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Experience */}
      <section className="c-block">
        <div className="c-wrap">
          <div className="c-tag">Selected experience</div>
          <h2>Professional CV</h2>
          {SELECTED_EXPERIENCE.map((exp) => (
            <div key={exp.company} className="c-item">
              <div>
                <small>{exp.period}</small>
                <h3>{exp.company}</h3>
              </div>
              <div>
                <p>
                  <strong className="text-[#102238]">{exp.role}</strong>
                  <br />
                  {exp.summary}
                </p>
              </div>
            </div>
          ))}
          <div className="mt-4">
            <a
              href="/cv"
              onClick={(e) => go(e, 'cv')}
              className="c-btn c-btn-dark"
            >
              View complete employment history
            </a>
          </div>
        </div>
      </section>

      {/* Field Experience + Studio Gear Link */}
      <section className="c-block c-soft relative overflow-hidden">
        <img src="/pi_alpha.png" alt="" aria-hidden="true" className="c-pi-watermark" />
        <div className="c-wrap relative z-10">
          <div className="c-tag">Beyond the spreadsheet</div>
          <h2>Field experience</h2>
          <p className="c-copy">
            Nicholas is a California general building contractor (B382267), retired real estate broker, BS Mathematics graduate (University of San Francisco) and SSI scuba instructor with more than 1,000 dives. His field experience includes emergency response and crisis intervention at the Golden Gate Bridge.
          </p>
          <div className="flex flex-wrap items-center gap-6 mt-6">
            <a
              href="/cv"
              onClick={(e) => go(e, 'cv')}
              className="c-link"
            >
              View licenses, education &amp; technical stack
            </a>
            <a
              href="/merch"
              onClick={(e) => go(e, 'store')}
              className="c-link"
            >
              The Professor’s studio &amp; field merchandise
            </a>
          </div>
        </div>
      </section>

      <ConstantCtaBand onNavigate={onNavigate} />
    </div>
  );
};

export default ConstantProfessorPage;
