import React, { useState } from 'react';
import { trackConversion } from '../../services/analytics';
import type { PanelType } from '../../types';

interface CommunicatePanelProps {
  onNavigate?: (panel: PanelType) => void;
}

const CommunicatePanel: React.FC<CommunicatePanelProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'schedule' | 'direct'>('schedule');

  return (
    <div className="c-editorial">
      {/* Intro matching constant-site #contact */}
      <section className="c-intro">
        <div className="c-wrap">
          <div className="c-tag">Contact Lockbox</div>
          <h1>Start a conversation</h1>
          <p className="c-lead">
            Bring a workflow, a reporting problem or a question about your business. Choose how you’d like to begin.
          </p>
        </div>
      </section>

      {/* Two Constant Entry Paths (Guided Intake vs Direct Contact) */}
      <section className="c-block">
        <div className="c-wrap">
          <div className="c-item">
            <div>
              <small>Guided intake</small>
              <h3>Build a project brief</h3>
            </div>
            <div>
              <p>
                Walk through three short sections on your business, the bottleneck and your current tools to receive an immediate draft project plan and scope estimate.
              </p>
              {onNavigate ? (
                <a
                  href="/intake"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('intake');
                  }}
                  className="c-btn c-btn-dark"
                >
                  Open project intake
                </a>
              ) : (
                <a href="/intake" className="c-btn c-btn-dark">
                  Open project intake
                </a>
              )}
            </div>
          </div>

          <div className="c-item">
            <div>
              <small>Direct contact</small>
              <h3>Talk to Nicholas</h3>
            </div>
            <div>
              <p>
                For an introduction, a partnership or a 15-minute discovery call to check fit, book directly on Nicholas’s calendar or use the contact details below. Keep passwords and confidential records out of your initial message.
              </p>
              <div className="inline-flex rounded-lg border border-[#ccd9d9] bg-[#f1f8f7] p-1 gap-1">
                <button
                  type="button"
                  onClick={() => { setActiveTab('schedule'); trackConversion('discovery_contact_tab', { contact_mode: 'schedule_15m' }); }}
                  className={`px-4 py-2 rounded-md text-sm font-bold transition-colors ${
                    activeTab === 'schedule'
                      ? 'bg-[#102238] text-white'
                      : 'text-[#465b69] hover:text-[#102238]'
                  }`}
                >
                  Schedule 15-min call
                </button>
                <button
                  type="button"
                  onClick={() => { setActiveTab('direct'); trackConversion('discovery_contact_tab', { contact_mode: 'direct_channels' }); }}
                  className={`px-4 py-2 rounded-md text-sm font-bold transition-colors ${
                    activeTab === 'direct'
                      ? 'bg-[#102238] text-white'
                      : 'text-[#465b69] hover:text-[#102238]'
                  }`}
                >
                  Email, phone &amp; profiles
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Contact Area */}
      <section className="c-block c-soft">
        <div className="c-wrap">
          {activeTab === 'schedule' ? (
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
                <div>
                  <div className="c-tag">Discovery calendar</div>
                  <h2 className="!text-3xl !mt-2 !mb-1">Book a 15-minute call</h2>
                </div>
                <div className="font-mono text-xs text-[#00776e] font-semibold">
                  TIMEZONE: AMERICA / COSTA_RICA
                </div>
              </div>
              <div className="bg-white border border-[#ccd9d9] rounded-xl overflow-hidden shadow-sm">
                <iframe
                  src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ0ne_A_zPFE3uOvIixVmfjkqeg7q7G1qy0DK1hb7DcZgrNloHeJYeoCdrRPoV_2uxPbfzscreti?gv=true"
                  style={{ border: 0, width: '100%', height: '560px' }}
                  title="Schedule a 15-minute call with Nicholas Kraemer"
                />
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="c-tag">Direct channels</div>
              <h2 className="!text-3xl !mt-2 !mb-4">Reach Nicholas Kraemer</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <a
                  href="mailto:nick+web@lockboxpm.com"
                  className="bg-white border border-[#ccd9d9] hover:border-[#00776e] rounded-xl p-5 transition-colors block no-underline"
                >
                  <div className="font-mono text-xs uppercase tracking-wider text-[#00776e] font-semibold">
                    Email
                  </div>
                  <div className="text-lg font-bold text-[#102238] mt-1">
                    nick+web@lockboxpm.com
                  </div>
                </a>

                <a
                  href="tel:+17027204750"
                  className="bg-white border border-[#ccd9d9] hover:border-[#00776e] rounded-xl p-5 transition-colors block no-underline"
                >
                  <div className="font-mono text-xs uppercase tracking-wider text-[#00776e] font-semibold">
                    Phone (US)
                  </div>
                  <div className="text-lg font-bold text-[#102238] mt-1">
                    +1 (702) 720-4750
                  </div>
                </a>

                <a
                  href="https://linkedin.com/in/njkraemer/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border border-[#ccd9d9] hover:border-[#00776e] rounded-xl p-5 transition-colors block no-underline"
                >
                  <div className="font-mono text-xs uppercase tracking-wider text-[#00776e] font-semibold">
                    LinkedIn
                  </div>
                  <div className="text-lg font-bold text-[#102238] mt-1">
                    linkedin.com/in/njkraemer ↗
                  </div>
                </a>

                <a
                  href="https://github.com/lockboxpm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border border-[#ccd9d9] hover:border-[#00776e] rounded-xl p-5 transition-colors block no-underline"
                >
                  <div className="font-mono text-xs uppercase tracking-wider text-[#00776e] font-semibold">
                    GitHub
                  </div>
                  <div className="text-lg font-bold text-[#102238] mt-1">
                    github.com/lockboxpm ↗
                  </div>
                </a>
              </div>

              <div className="bg-white border border-[#ccd9d9] rounded-xl p-5 text-sm text-[#465b69]">
                <strong className="text-[#102238] block mb-1">
                  Lockbox Portfolio Management · Confidentiality
                </strong>
                Lockbox Portfolio Management is a Wyoming company led by Nicholas Kraemer. All inquiries are handled directly and confidentially; secure transfer folders are provisioned once an engagement begins.
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default CommunicatePanel;
