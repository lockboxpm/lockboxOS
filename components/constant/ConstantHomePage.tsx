import React from 'react';
import type { PanelType } from '../../types';
import {
  ConstantIcon,
  CONSTANT_SERVICES,
  PROFESSOR_NOTES,
  ConstantCtaBand,
} from './ConstantData';

interface ConstantHomePageProps {
  onNavigate: (panel: PanelType, subIndex?: number) => void;
}

const STATS = [
  ['time', '20+', 'Years of experience'],
  ['chart', '$500M+', 'Projects delivered'],
  ['building', '500+', 'Companies served'],
  ['globe', 'US & CR', 'Operating footprint'],
] as const;

const ConstantHomePage: React.FC<ConstantHomePageProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, panel: PanelType, subIndex?: number) => {
    e.preventDefault();
    onNavigate(panel, subIndex);
  };

  return (
    <div className="c-editorial">
      {/* Hero */}
      <section className="c-hero">
        <div className="c-wrap">
          <div className="c-tag">Lockbox Portfolio Management</div>
          <h1>
            Financial clarity.
            <br />
            <em>Operational control.</em>
          </h1>
          <p className="c-lead">
            We help business owners understand their numbers, improve day-to-day operations and automate repetitive work.
          </p>
          <div className="c-actions">
            <a
              href="/services"
              onClick={(e) => go(e, 'services')}
              className="c-btn"
            >
              Explore services
            </a>
            <a
              href="/professor"
              onClick={(e) => go(e, 'professor')}
              className="c-btn c-btn-outline"
            >
              Meet The Professor
            </a>
          </div>
        </div>

        <svg
          className="c-map"
          aria-hidden="true"
          viewBox="0 0 500 400"
          fill="none"
          stroke="#87ffee"
          strokeWidth=".8"
        >
          <g opacity=".46">
            <circle cx="249" cy="168" r="126" strokeDasharray="3 6" />
            <path d="M249 12V323M90 168H417" strokeDasharray="4 7" />
            <path d="M23 304Q198 12 249 66T460 234" />
          </g>
          <g fill="#57e2ce">
            <circle cx="249" cy="66" r="4" />
            <circle cx="99" cy="191" r="3" />
          </g>
          <text
            stroke="none"
            fill="#acf9eb"
            x="269"
            y="49"
            fontFamily="Menlo, monospace"
            fontSize="13"
          >
            π ≈ 3.14159
          </text>
        </svg>

        <div className="c-caption">
          <ConstantIcon name="pin" /> Wyoming, USA
        </div>
      </section>

      {/* Stats Strip */}
      <div className="c-stats">
        <div className="c-wrap">
          {STATS.map(([iconKey, num, label]) => (
            <div key={label} className="c-stat">
              <ConstantIcon name={iconKey} />
              <div>
                <b>{num}</b>
                <small>{label}</small>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Services Block */}
      <section className="c-block">
        <div className="c-wrap">
          <div className="c-tag">What we do</div>
          <h2>Our services</h2>
          <div className="c-grid">
            {CONSTANT_SERVICES.map((svc, idx) => (
              <article key={svc.title}>
                <ConstantIcon name={svc.icon} />
                <h3>{svc.title}</h3>
                <p>{svc.summary}</p>
                <a
                  href={`/services#${idx}`}
                  onClick={(e) => go(e, 'services', idx)}
                  className="c-link"
                >
                  Explore {svc.title.toLowerCase()}
                </a>
              </article>
            ))}
          </div>
          <div className="mt-4">
            <a
              href="/portfolio"
              onClick={(e) => go(e, 'portfolio')}
              className="c-btn c-btn-dark"
            >
              View the operating portfolio
            </a>
          </div>
        </div>
      </section>

      {/* The Professor Bio Block */}
      <section className="c-block c-soft relative overflow-hidden">
        <img src="/pi_alpha.png" alt="" aria-hidden="true" className="c-pi-watermark" />
        <div className="c-wrap relative z-10">
          <div className="c-pair">
            <div className="c-photo">
              <img src="/nick.png" alt="Nicholas Kraemer" />
            </div>
            <div>
              <div className="c-tag">The Professor</div>
              <h2>Nicholas Kraemer</h2>
              <p className="c-copy">
                Nicholas leads Lockbox Portfolio Management, a Wyoming company. His career spans finance, construction and technology in the United States and Costa Rica.
              </p>
              <p className="c-copy">
                The figures above reflect Nicholas’s career across companies—including over $500M in managed capital, construction, and financial systems projects across 500+ organizations. His CV shows where that experience comes from.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="/professor"
                  onClick={(e) => go(e, 'professor')}
                  className="c-btn c-btn-dark"
                >
                  View profile and CV
                </a>
                <a
                  href="/cv"
                  onClick={(e) => go(e, 'cv')}
                  className="c-btn c-btn-ghost"
                >
                  Full CV &amp; PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* From the Notebook */}
      <section className="c-block">
        <div className="c-wrap">
          <div className="c-tag">From the notebook</div>
          <h2>The Professor’s Notes</h2>
          {PROFESSOR_NOTES.map((note, idx) => (
            <details key={note.title} className="c-details" open={idx === 0}>
              <summary>{note.title}</summary>
              <p>{note.scenario}</p>
              <p className="c-math">{note.formula}</p>
              <p>{note.takeaway}</p>
            </details>
          ))}
          <div className="mt-4">
            <a
              href="/notes"
              onClick={(e) => go(e, 'notes')}
              className="c-link"
            >
              Visit the notebook
            </a>
          </div>
        </div>
      </section>

      <ConstantCtaBand onNavigate={(panel) => onNavigate(panel)} />
    </div>
  );
};

export default ConstantHomePage;
