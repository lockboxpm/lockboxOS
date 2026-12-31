import React from 'react';
import type { PanelType } from '../../types';
import {
  ConstantIcon,
  CONSTANT_SERVICES,
  FINSTACK_SOLUTIONS,
  PRACTICE_SOLUTIONS,
  ConstantCtaBand,
} from './ConstantData';
import MountainFortressNotes from './MountainFortressNotes';

interface ConstantHomePageProps {
  onNavigate: (panel: PanelType, subIndex?: number) => void;
}

const STATS = [
  ['time', '20+', 'Years of experience'],
  ['chart', '$500M+', 'Projects delivered'],
  ['building', '500+', 'Companies served'],
  ['globe', 'US & CR', 'Operating footprint'],
] as const;

const EXECUTIVE_ROLES = [
  ['Fractional CFO', 'Treasury, Trust & Tax (PTIN)'],
  ['Fractional COO', 'Process & Field Operations'],
  ['Systems / AI CTO', 'Playwright, ERP & Agents'],
  ['CA Gen B #B382267', 'Licensed General Contractor'],
  ['CA DRE #01887570', 'Retired Real Estate Broker'],
];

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
          <div className="c-tag">Lockbox Portfolio Management · A FinStack Systems Series</div>
          <h1>
            Financial clarity.
            <br />
            <em>Operational control.</em>
          </h1>
          <p className="c-lead">
            We help business owners, property operators and law firms reconcile their numbers, connect complex software and automate recurring work—backed by the FinStack Systems platform suite.
          </p>
          <div className="c-actions">
            <a
              href="/intake"
              onClick={(e) => go(e, 'intake')}
              className="c-btn"
            >
              Start a project
            </a>
            <a
              href="/services"
              onClick={(e) => go(e, 'services')}
              className="c-btn c-btn-outline"
            >
              Explore services &amp; pricing
            </a>
            <a
              href="#finstack-solutions"
              className="c-btn c-btn-outline"
            >
              FinStack Systems solutions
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
          <ConstantIcon name="pin" /> Wyoming, USA · US &amp; Costa Rica Operations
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

      {/* Core 3 Pillars + Concrete Practice Areas */}
      <section className="c-block">
        <div className="c-wrap">
          <div className="c-tag">What we do</div>
          <h2>Advisory, systems &amp; execution</h2>
          <div className="c-grid">
            {CONSTANT_SERVICES.map((svc, idx) => (
              <article key={svc.title}>
                <ConstantIcon name={svc.icon} />
                <h3>{svc.title}</h3>
                <p>{svc.summary}</p>
                <p className="!text-xs font-mono !text-[#00776e] bg-[#f1f8f7] border border-[#ccd9d9] rounded px-3 py-2">
                  {svc.systems}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`/services#${idx}`}
                    onClick={(e) => go(e, 'services', idx)}
                    className="c-link text-sm"
                  >
                    How it works →
                  </a>
                  <a
                    href={`/${svc.specialistPanel}`}
                    onClick={(e) => go(e, svc.specialistPanel)}
                    className="text-sm font-semibold text-[#102238] hover:text-[#00776e] underline underline-offset-4"
                  >
                    {svc.specialistLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* 6 Concrete Practice & Fixed-Fee Solution Tracks */}
          <div className="mt-14 pt-12 border-t border-[#ccd9d9]">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <div className="c-tag">Practice catalogs &amp; transparent pricing</div>
                <h3 className="!text-2xl md:!text-3xl mt-3">Direct solutions &amp; specialist engagements</h3>
              </div>
              <a
                href="/services"
                onClick={(e) => go(e, 'services')}
                className="c-btn c-btn-dark text-sm"
              >
                Compare all service packages
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {PRACTICE_SOLUTIONS.map((sol) => (
                <a
                  key={sol.title}
                  href={`/${sol.panel}`}
                  onClick={(e) => go(e, sol.panel)}
                  className="bg-[#f1f8f7] hover:bg-white border border-[#ccd9d9] hover:border-[#00776e] rounded-xl p-6 flex flex-col justify-between transition-all no-underline group shadow-[0_2px_10px_rgba(16,34,56,0.03)]"
                >
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#00776e] font-semibold">
                      {sol.tag}
                    </div>
                    <h3 className="!text-xl !mt-2 !mb-2 text-[#102238] group-hover:text-[#00776e] transition-colors">
                      {sol.title}
                    </h3>
                    <div className="font-mono text-xs text-[#102238] bg-white border border-[#ccd9d9] rounded px-2.5 py-1.5 mb-3">
                      {sol.pricingHint}
                    </div>
                    <p className="text-sm text-[#465b69] leading-relaxed m-0">
                      {sol.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[#ccd9d9] text-sm font-bold text-[#00776e]">
                    {sol.cta}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FinStack Systems Solutions Suite */}
      <section id="finstack-solutions" className="c-block c-night">
        <div className="c-wrap">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <div className="c-tag">FinStack Systems LLC · Wyoming Series Architecture</div>
              <h2 className="!mb-3">FinStack Systems solutions</h2>
              <p className="c-lead !max-w-3xl">
                Lockbox Portfolio Management operates as an advisory and operational series of{' '}
                <strong className="text-white">FinStack Systems LLC</strong>—alongside purpose-built software platforms for enterprise trust reconciliation, cross-border U.S. tax compliance, senior tax advisory, and private capital structuring.
              </p>
            </div>
            <a
              href="https://finstacksystems.com"
              target="_blank"
              rel="noopener noreferrer"
              className="c-btn"
            >
              Explore FinStackSystems.com ↗
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FINSTACK_SOLUTIONS.slice(1).map((plat) => (
              <article
                key={plat.name}
                className="bg-[#102238] border border-white/15 hover:border-[#57e2ce]/60 rounded-xl p-7 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#57e2ce] font-semibold">
                      {plat.badge}
                    </span>
                    <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-[#57e2ce]/15 text-[#57e2ce] border border-[#57e2ce]/30 font-bold">
                      {plat.status}
                    </span>
                  </div>
                  <h3 className="!text-2xl text-white !mb-1">{plat.name}</h3>
                  <div className="text-sm font-semibold text-[#cedce5] mb-3">
                    {plat.subtitle}
                  </div>
                  <p className="text-sm text-[#cedce5]/90 leading-relaxed mb-5">
                    {plat.description}
                  </p>
                  <ul className="space-y-2 text-xs text-[#dfebf3] mb-6">
                    {plat.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span className="text-[#57e2ce] font-mono font-bold">›</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <a
                    href={plat.url}
                    target={plat.url.startsWith('http') ? '_blank' : undefined}
                    rel={plat.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-2 font-bold text-sm text-[#57e2ce] hover:underline"
                  >
                    {plat.ctaLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-sm text-[#cedce5]">
            <div>
              Also operating brick-and-mortar &amp; infrastructure ventures across California, Nevada and Costa Rica (Elevated Exterior Elements, Puma Mala, Sierra Morena Tower, My Digital Security).
            </div>
            <a
              href="/portfolio"
              onClick={(e) => go(e, 'portfolio')}
              className="font-mono text-xs uppercase tracking-wider text-[#57e2ce] font-bold hover:underline shrink-0"
            >
              View all operating ventures &amp; client directory →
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
                Nicholas leads Lockbox Portfolio Management and FinStack Systems LLC. Bilingual in English and Spanish, his career spans corporate finance (SAP, Oracle, Kyriba, Adaptive Insights), licensed California general contracting, trust accounting, and AI/Playwright systems engineering across the United States and Costa Rica.
              </p>

              {/* Executive Role Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 my-5">
                {EXECUTIVE_ROLES.map(([role, sub]) => (
                  <div
                    key={role}
                    className="bg-white border border-[#ccd9d9] rounded-lg px-3 py-2.5"
                  >
                    <div className="font-bold text-sm text-[#102238] leading-tight">{role}</div>
                    <div className="font-mono text-[10px] text-[#00776e] mt-0.5">{sub}</div>
                  </div>
                ))}
              </div>

              <p className="c-copy !text-sm">
                The career figures above reflect Nicholas’s work across companies—including over $500M in managed capital, construction, and financial systems projects across 500+ organizations, plus 1,000+ logged dives as an SSI scuba instructor and emergency response service at the Golden Gate Bridge.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="/professor"
                  onClick={(e) => go(e, 'professor')}
                  className="c-btn c-btn-dark"
                >
                  View profile
                </a>
                <a
                  href="/cv"
                  onClick={(e) => go(e, 'cv')}
                  className="c-btn c-btn-ghost"
                >
                  Full CV &amp; PDF dossier
                </a>
                <a
                  href="/clients"
                  onClick={(e) => go(e, 'clients')}
                  className="c-btn c-btn-ghost"
                >
                  Client work
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* From the Notebook — Interactive Mountain Fortress CRM & Question Harness */}
      <section className="c-block">
        <div className="c-wrap">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <div className="c-tag">The Professor’s Notes · Diagnostic Harness</div>
              <h2 className="!mb-2">Step through the Mountain Fortress</h2>
              <p className="c-copy !m-0">
                Structured like a live CRM &amp; operating harness: open any gateway, watchtower window, operations door, automation portal or [π] trust vault to test your own numbers and answer where cash or work gets stuck.
              </p>
            </div>
            <a
              href="/notes"
              onClick={(e) => go(e, 'notes')}
              className="c-btn c-btn-dark text-sm"
            >
              Open full Fortress &amp; live Q&amp;A →
            </a>
          </div>

          <MountainFortressNotes onNavigate={(panel) => onNavigate(panel)} compact={true} />
        </div>
      </section>

      <ConstantCtaBand onNavigate={(panel) => onNavigate(panel)} />
    </div>
  );
};

export default ConstantHomePage;
