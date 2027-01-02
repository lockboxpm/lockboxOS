import React, { useState } from 'react';
import { trackConversion } from '../../services/analytics';
import { openCvInfographicPrintWindow } from '../../services/cvPdfGenerator';
import { useData } from '../../contexts/DataContext';
import type { PanelType } from '../../types';
import { ConstantCtaBand } from '../constant/ConstantData';

interface CvPanelProps {
  onNavigate?: (panel: PanelType) => void;
}

const HIGHLIGHTS = [
  'Bilingual (English & Spanish)',
  '20+ Years Experience',
  'BS Mathematics (USF)',
  'CA Gen B Contractor (B382267)',
  'Retired CA Real Estate Broker',
  'SSI Scuba Instructor (1,000+ Dives)',
  'Golden Gate Bridge First Responder',
];

const LICENSES = [
  ['General B Contractor', 'California CSLB License #B382267'],
  ['California Real Estate Broker (Retired)', 'DRE License #01887570'],
  ['SSI Open Water Scuba Instructor', 'Scuba Schools International · 1,000+ dives'],
  ['EMT & First Responder', 'CPR, First Aid, Extrication & Crisis Negotiation'],
  ['FAA Student Pilot', 'Certificate #FF-0219426'],
  ['Commercial Driver Endorsements', 'CA Class C, M1 (Commercial A, TN, P, AB)'],
];

const CvPanel: React.FC<CvPanelProps> = ({ onNavigate }) => {
  const {
    cvExperiences,
    addCvExperience,
    deleteCvExperience,
    cvEducation,
    addCvEducation,
    deleteCvEducation,
    cvSkills,
    addCvSkillCategory,
    deleteCvSkillCategory,
    integrationCategories,
    isAdmin,
  } = useData();

  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [emailStatus, setEmailStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleDownloadPdf = () => {
    trackConversion('cv_pdf_download', { format: 'print_pdf' });
    openCvInfographicPrintWindow({ theme: 'light' });
  };

  const handleEmailForward = async () => {
    if (!emailInput.trim() || !emailInput.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }
    setEmailStatus('sending');
    try {
      const response = await fetch('/api/send-cv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailInput }),
      });
      if (!response.ok) throw new Error('Failed to send email');
      trackConversion('cv_email_sent', { delivery: 'api_send_cv' });
      setEmailStatus('sent');
      setTimeout(() => {
        setShowEmailModal(false);
        setEmailInput('');
        setEmailStatus('idle');
      }, 2000);
    } catch (err) {
      console.error('Email error:', err);
      setEmailStatus('error');
    }
  };

  const handleAddExperience = () => {
    const role = prompt('Role Title:');
    if (!role) return;
    const company = prompt('Company Name:');
    const period = prompt('Period (e.g., 2020–Present):');
    const respString = prompt('Responsibilities (semicolon separated):');
    addCvExperience({
      id: `exp_${Date.now()}`,
      role,
      company: company || '',
      period: period || '',
      responsibilities: respString ? respString.split(';').map((s) => s.trim()) : [],
    });
  };

  const handleAddSkillCat = () => {
    const title = prompt('Category Title:');
    if (!title) return;
    const skillsStr = prompt('Skills (comma separated):');
    addCvSkillCategory({
      id: `sk_${Date.now()}`,
      title,
      skills: skillsStr ? skillsStr.split(',').map((s) => s.trim()) : [],
    });
  };

  const handleAddEducation = () => {
    const degree = prompt('Degree:');
    if (!degree) return;
    const school = prompt('School:');
    const year = prompt('Year:');
    const details = prompt('Details:');
    addCvEducation({
      id: `edu_${Date.now()}`,
      degree,
      school: school || '',
      year: year || '',
      details: details || '',
    });
  };

  return (
    <div className="c-editorial">
      {/* Editorial Intro Header */}
      <section className="c-intro">
        <div className="c-wrap">
          <div className="c-tag">The Professor · Curriculum Vitae</div>
          <h1>Nicholas J. Kraemer</h1>
          <p className="c-lead">
            Bilingual financial executive, mathematical modeler and field operations builder leading Lockbox Portfolio Management across the US and Costa Rica.
          </p>
          <div className="c-actions print:hidden">
            <button type="button" onClick={handleDownloadPdf} className="c-btn">
              Download CV (PDF)
            </button>
            <button
              type="button"
              onClick={() => setShowEmailModal(true)}
              className="c-btn c-btn-outline"
            >
              Forward CV by email
            </button>
            {onNavigate && (
              <a
                href="/professor"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('professor');
                }}
                className="c-btn c-btn-outline"
              >
                ← Profile overview
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Email Forward Modal */}
      {showEmailModal && (
        <div
          className="fixed inset-0 bg-[#06182c]/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 print:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowEmailModal(false);
              setEmailInput('');
              setEmailStatus('idle');
            }
          }}
        >
          <div className="bg-white border border-[#ccd9d9] rounded-xl p-6 w-full max-w-md shadow-2xl text-[#102238]">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-[#00776e] font-semibold">
                  Lockbox Portfolio Management
                </div>
                <h3 className="text-xl font-bold mt-1" style={{ margin: '4px 0 0' }}>
                  Send CV to Email
                </h3>
                <p className="text-xs text-[#465b69] mt-1">
                  Delivers Nicholas Kraemer’s CV PDF and cover summary.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowEmailModal(false);
                  setEmailInput('');
                  setEmailStatus('idle');
                }}
                className="text-[#465b69] hover:text-[#102238]"
              >
                ✕
              </button>
            </div>
            <div className="flex gap-2">
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="colleague@company.com"
                className="flex-1 bg-[#f1f8f7] border border-[#ccd9d9] rounded-md px-3.5 py-2.5 text-sm text-[#102238] focus:border-[#00776e] focus:outline-none"
                disabled={emailStatus === 'sending' || emailStatus === 'sent'}
                autoFocus
              />
              <button
                type="button"
                onClick={handleEmailForward}
                disabled={
                  emailStatus === 'sending' || emailStatus === 'sent' || !emailInput.trim()
                }
                className="px-5 py-2.5 rounded-md bg-[#102238] hover:bg-[#00776e] text-white text-sm font-bold disabled:opacity-50"
              >
                {emailStatus === 'idle' && 'Send'}
                {emailStatus === 'sending' && 'Sending...'}
                {emailStatus === 'sent' && 'Sent ✓'}
                {emailStatus === 'error' && 'Retry'}
              </button>
            </div>
            {emailStatus === 'error' && (
              <p className="mt-2 text-xs text-red-700 font-mono">
                Delivery failed. Please verify the address and try again.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Executive Summary */}
      <section className="c-block c-soft relative overflow-hidden">
        <img src="/pi_alpha.png" alt="" aria-hidden="true" className="c-pi-watermark" />
        <div className="c-wrap relative z-10">
          <div className="c-pair" style={{ alignItems: 'flex-start' }}>
            <div className="c-photo" style={{ maxWidth: '300px' }}>
              <img src="/nick.png" alt="Nicholas Kraemer" />
            </div>
            <div>
              <div className="c-tag">Executive summary</div>
              <h2>Operator &amp; systems architect</h2>
              <div className="flex flex-wrap gap-2 my-5">
                {HIGHLIGHTS.map((chip) => (
                  <span
                    key={chip}
                    className="px-3 py-1 bg-white border border-[#ccd9d9] rounded-full text-xs font-mono text-[#00776e] font-semibold"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <p className="c-copy">
                Bilingual (English/Spanish) financial executive with over two decades of experience across financial modeling, corporate treasury, property operations, construction management and software automation in the United States and Costa Rica.
              </p>
              <p className="c-copy">
                Experienced across SAP, Oracle Financials, Adaptive Insights, Tableau, Kyriba, QuickBooks, Yardi and AppFolio—paired with hands-on Python/TypeScript workflow engineering, linear programming optimization, and Value-at-Risk analysis.
              </p>
              <p className="c-copy">
                Grounded in field leadership: licensed California General B Contractor, certified SSI scuba instructor with 1,000+ dives, and long-serving emergency responder and crisis negotiator at the Golden Gate Bridge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Experience */}
      <section className="c-block">
        <div className="c-wrap">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="c-tag">Career record</div>
              <h2>Professional experience</h2>
            </div>
            {isAdmin && (
              <button
                type="button"
                onClick={handleAddExperience}
                className="c-btn c-btn-dark text-xs py-2.5 px-4"
              >
                + Add experience
              </button>
            )}
          </div>

          <div className="mt-4">
            {cvExperiences.map((exp) => (
              <div key={exp.id} className="c-item relative group">
                <div>
                  <small>{exp.period}</small>
                  <h3>{exp.company}</h3>
                  <div className="text-sm font-bold text-[#00776e] mt-1">{exp.role}</div>
                </div>
                <div>
                  <ul className="space-y-2 text-[#465b69] list-disc pl-5">
                    {exp.responsibilities.map((res, i) => (
                      <li key={i}>{res}</li>
                    ))}
                  </ul>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => deleteCvExperience(exp.id)}
                      className="mt-3 text-xs font-mono text-red-700 border border-red-300 bg-red-50 px-2.5 py-1 rounded"
                    >
                      Delete entry
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills, Licenses & Education */}
      <section className="c-block c-soft">
        <div className="c-wrap">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="c-tag">Capabilities</div>
              <h2>Skills &amp; disciplines</h2>
            </div>
            {isAdmin && (
              <button
                type="button"
                onClick={handleAddSkillCat}
                className="c-btn c-btn-dark text-xs py-2.5 px-4"
              >
                + Add skill group
              </button>
            )}
          </div>

          <div className="c-grid">
            {cvSkills.map((cat) => (
              <article key={cat.id} className="relative">
                <div className="font-mono text-xs uppercase tracking-wider text-[#00776e] font-semibold">
                  {cat.title}
                </div>
                <ul className="mt-4 space-y-2 text-[#102238] text-sm list-disc pl-5">
                  {cat.skills.map((skill, i) => (
                    <li key={i}>{skill}</li>
                  ))}
                </ul>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => deleteCvSkillCategory(cat.id)}
                    className="mt-3 text-xs font-mono text-red-700 underline"
                  >
                    Remove group
                  </button>
                )}
              </article>
            ))}
          </div>

          {/* Education & Licenses */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-16 pt-12 border-t border-[#ccd9d9]">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="c-tag">Education</div>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={handleAddEducation}
                    className="text-xs font-mono text-[#00776e] underline"
                  >
                    + Add degree
                  </button>
                )}
              </div>
              <div className="space-y-6 mt-4">
                {cvEducation.map((edu) => (
                  <div key={edu.id} className="bg-white border border-[#ccd9d9] rounded-lg p-5">
                    <div className="flex justify-between items-baseline gap-3">
                      <h3 className="!text-xl">{edu.degree}</h3>
                      <span className="font-mono text-xs text-[#00776e] font-semibold">
                        {edu.year}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-[#102238] mt-1">{edu.school}</div>
                    {edu.details && (
                      <p className="text-sm text-[#465b69] mt-2 mb-0">{edu.details}</p>
                    )}
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => deleteCvEducation(edu.id)}
                        className="mt-2 text-xs font-mono text-red-700 underline"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="c-tag">Credentials</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                {LICENSES.map(([title, sub]) => (
                  <div key={title} className="bg-white border border-[#ccd9d9] rounded-lg p-4">
                    <div className="font-bold text-sm text-[#102238]">{title}</div>
                    <div className="font-mono text-xs text-[#465b69] mt-1">{sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platforms & Integrations */}
      <section className="c-block">
        <div className="c-wrap">
          <div className="c-tag">Systems fluency</div>
          <h2>Platforms &amp; integrations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {integrationCategories.map((cat) => (
              <div key={cat.id} className="border-t border-[#ccd9d9] pt-5">
                <div className="font-mono text-xs uppercase tracking-wider text-[#00776e] font-semibold mb-3">
                  {cat.title}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.tools.map((tool, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-[#f1f8f7] border border-[#ccd9d9] rounded text-xs text-[#102238]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {onNavigate && <ConstantCtaBand onNavigate={onNavigate} />}
    </div>
  );
};

export default CvPanel;
