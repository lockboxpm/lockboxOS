import React, { useState, useEffect } from 'react';
import { PanelType } from '../../types';
import { useData } from '../../contexts/DataContext';
import { SERVICES } from '../../constants';
import AuthModal from '../AuthModal';
import { generateAiText } from '../../services/ai';
import { trackConversion } from '../../services/analytics';

interface IntakePanelProps {
  setActivePanel: (panel: PanelType) => void;
}

type Step = 'identity' | 'discovery' | 'upload' | 'analysis' | 'result';

const IntakePanel: React.FC<IntakePanelProps> = ({ setActivePanel }) => {
  const { user, addProjectRequest } = useData();
  const [step, setStep] = useState<Step>('identity');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    problem: '',
    tools: '',
    goals: '',
  });
  const [file, setFile] = useState<File | null>(null);
  const [fileContent, setFileContent] = useState<string | null>(null);
  const [fileType, setFileType] = useState<string>('');
  const [playbookHtml, setPlaybookHtml] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [emailSent, setEmailSent] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [fortressOrigin, setFortressOrigin] = useState<string | null>(null);

  useEffect(() => {
    trackConversion('project_intake_start', { entry_panel: 'intake' });
    try {
      const raw = sessionStorage.getItem('lockbox_fortress_brief');
      if (raw) {
        const parsed = JSON.parse(raw);
        sessionStorage.removeItem('lockbox_fortress_brief');
        setFortressOrigin(parsed.chamber || 'Mountain Fortress Diagnostic');
        setFormData((prev) => ({
          ...prev,
          problem:
            prev.problem ||
            `${parsed.diagnostic || ''}${parsed.question ? `\nKey question: ${parsed.question}` : ''}`.trim(),
          tools: prev.tools || parsed.tools || '',
        }));
      }
    } catch {
      // ignore invalid session payload
    }
  }, []);

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: prev.name || user.username || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);

      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const result = event.target.result as string;
          if (selectedFile.type.startsWith('image/')) {
            setFileContent(result.split(',')[1]);
            setFileType('image');
          } else {
            setFileContent(result);
            setFileType('text');
          }
        }
      };

      if (selectedFile.type.startsWith('image/')) {
        reader.readAsDataURL(selectedFile);
      } else {
        reader.readAsText(selectedFile);
      }
    }
  };

  const generatePlaybook = async () => {
    if (isProcessing) return;
    setGenerationError(null);
    setStep('analysis');
    setIsProcessing(true);

    try {
      const servicesContext = SERVICES.map(
        (s) => `- ${s.title}: ${s.forWho} | Engagement: ${s.engagement}`
      ).join('\n');

      const prompt = `
      You are Nicholas Kraemer, principal of Lockbox Portfolio Management, a Wyoming company specializing in financial systems, business operations, and workflow automation.
      Prepare a clear, practical "Draft Project Plan" for the following prospective client.

      CLIENT IDENTITY:
      Name: ${formData.name}
      Company: ${formData.company}
      Desired Outcome: ${formData.goals || 'Improve financial clarity and operational speed'}

      CHALLENGES & SYSTEMS:
      Core Bottleneck: ${formData.problem}
      Current Software Stack: ${formData.tools || 'Not specified'}

      AVAILABLE LOCKBOX SERVICES:
      ${servicesContext}

      INDICATIVE INVESTMENT RANGES:
      - Hourly Advisory: $175–$275/hr based on complexity
      - Focused Diagnostic / Cleanup (10–20 hrs): $1,750 – $5,500
      - Systems Build / Integration (40–80 hrs): $7,000 – $22,000
      - Fractional Leadership / Retainer (100+ hrs): Custom scope

      INSTRUCTIONS:
      Return clean HTML only (<h2>, <h3>, <p>, <ul>, <li>, <hr>) without <html> or <body> tags.
      Keep the prose direct, concrete, and free of buzzwords.

      Sections:
      1. REQUEST SUMMARY
      2. OPERATIONAL & FINANCIAL DIAGNOSIS
      3. RECOMMENDED APPROACH & DELIVERABLES
      4. SYSTEM INTEGRATION & EXCEPTION HANDLING
      5. INDICATIVE SCOPE & INVESTMENT RANGE
      6. SUGGESTED FIRST STEP
      `;

      const parts: any[] = [{ text: prompt }];

      if (file && fileContent) {
        if (fileType === 'image') {
          parts.push({
            inlineData: {
              mimeType: file.type,
              data: fileContent,
            },
          });
          parts.push({
            text: 'Also review the attached non-confidential screenshot/diagram for workflow or reporting context.',
          });
        } else {
          parts.push({
            text: `\n\nAdditional Context from Uploaded File (${file.name}):\n${fileContent.substring(0, 10000)}`,
          });
        }
      }

      const responseText = await generateAiText({
        contents: { parts },
      });

      const cleanHtml = responseText.replace(/```html/g, '').replace(/```/g, '');
      setPlaybookHtml(cleanHtml);

      if (user) {
        addProjectRequest({
          title: `${formData.company} — Project Brief`,
          description: formData.problem,
          type: 'consulting',
          status: 'submitted',
          budget: 'TBD',
          timeline: formData.goals,
          notes: `Tools: ${formData.tools}\n\nDraft Plan:\n${cleanHtml.substring(0, 500)}...`,
        });
      }

      trackConversion('project_intake_complete', { has_attachment: Boolean(file), from_fortress: Boolean(fortressOrigin) });
      setStep('result');
    } catch (error) {
      console.error('Generation failed', error);
      setGenerationError(
        'We could not generate the draft plan right now. Your inputs have been preserved—you can retry below or contact Nicholas directly.'
      );
      setStep('upload');
    } finally {
      setIsProcessing(false);
    }
  };

  const sendPlaybookEmail = async () => {
    const emailToUse = user?.email || formData.email;
    if (!emailToUse) {
      alert('Please enter an email address first so we know where to send your copy.');
      return;
    }
    if (sendingEmail) return;

    setSendingEmail(true);
    try {
      const response = await fetch('/api/send-intake-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailToUse,
          name: formData.name,
          company: formData.company,
          playbookHtml,
        }),
      });

      if (response.ok) {
        setEmailSent(true);
      } else {
        alert('Could not send email right now. You can still print or save as PDF.');
      }
    } catch (error) {
      console.error('Email send error:', error);
      alert('Could not send email right now. You can still print or save as PDF.');
    } finally {
      setSendingEmail(false);
    }
  };

  const handlePrint = () => {
    const origin = window.location.origin;
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!doctype html>
        <html lang="en">
        <head>
          <meta charset="utf-8">
          <title>Draft Project Plan — ${formData.company} | Lockbox Portfolio Management</title>
          <style>
            body { font-family: Arial, Helvetica, sans-serif; color: #102238; line-height: 1.6; padding: 44px; max-width: 820px; margin: 0 auto; }
            .brand-bar { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #102238; padding-bottom: 18px; margin-bottom: 32px; }
            .brand-bar img { height: 46px; width: auto; }
            .meta { font-family: Menlo, monospace; font-size: 11px; color: #00776e; text-transform: uppercase; letter-spacing: 0.08em; text-align: right; }
            h1 { font-size: 28px; letter-spacing: -0.03em; margin: 0 0 8px; color: #102238; }
            h2 { margin-top: 28px; font-size: 18px; color: #00776e; border-bottom: 1px solid #ccd9d9; padding-bottom: 6px; }
            h3 { color: #102238; font-size: 15px; }
            hr { border: 0; border-top: 1px solid #ccd9d9; margin: 24px 0; }
            ul { margin-bottom: 18px; }
            li { margin-bottom: 6px; }
            .footer { margin-top: 48px; font-size: 12px; color: #465b69; border-top: 1px solid #ccd9d9; padding-top: 18px; display: flex; justify-content: space-between; }
          </style>
        </head>
        <body>
          <div class="brand-bar">
            <img src="${origin}/logo-on-light.svg" alt="Lockbox Portfolio Management" />
            <div class="meta">Draft Project Plan<br>${new Date().toLocaleDateString()}</div>
          </div>
          <h1>${formData.company}</h1>
          <p style="color:#465b69;margin-top:0">Prepared for ${formData.name} by Lockbox Portfolio Management</p>
          ${playbookHtml}
          <div class="footer">
            <div><strong>Lockbox Portfolio Management</strong> · A Wyoming company led by Nicholas Kraemer</div>
            <div>nick+web@lockboxpm.com · lockboxpm.com</div>
          </div>
        </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const stepsMeta: { id: Step; num: string; label: string }[] = [
    { id: 'identity', num: '01', label: 'Your business' },
    { id: 'discovery', num: '02', label: 'The bottleneck' },
    { id: 'upload', num: '03', label: 'Optional context' },
    { id: 'result', num: '04', label: 'Draft project plan' },
  ];

  return (
    <div className="c-editorial">
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />

      {/* Intro Banner */}
      <section className="c-intro">
        <div className="c-wrap">
          <div className="c-tag">Start a project</div>
          <h1>Build a project brief</h1>
          <p className="c-lead">
            Answer three short sections to receive a draft project plan, deliverables checklist and indicative investment range.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-6 text-sm">
            <button
              type="button"
              onClick={() => setActivePanel('communicate')}
              className="font-mono text-[#57e2ce] hover:underline"
            >
              Prefer a conversation first? Talk to Nicholas →
            </button>
            {!user && (
              <button
                type="button"
                onClick={() => setShowAuthModal(true)}
                className="font-mono text-[#dfebf3] hover:text-[#57e2ce] hover:underline"
              >
                Returning client? Sign in to save to your portal
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="c-block c-soft relative overflow-hidden">
        <img src="/pi_alpha.png" alt="" aria-hidden="true" className="c-pi-watermark" />
        <div className="c-wrap relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* What you receive + Privacy callout */}
            <div className="bg-white border border-[#ccd9d9] rounded-xl p-5 mb-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-[#00776e] font-semibold">
                  What you receive
                </div>
                <p className="text-[#465b69] mt-1 mb-0">
                  An immediate draft project plan with suggested deliverables and scope tiers—printable or emailed to you.
                </p>
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-[#00776e] font-semibold">
                  Who sees it
                </div>
                <p className="text-[#465b69] mt-1 mb-0">
                  Shared only with Nicholas Kraemer at Lockbox Portfolio Management when you email or save your brief.
                </p>
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-[#102238] font-semibold">
                  Data safety notice
                </div>
                <p className="text-[#465b69] mt-1 mb-0">
                  Keep passwords, API keys, and unredacted bank or tax records out of this initial request.
                </p>
              </div>
            </div>

            {/* Step Indicator */}
            {fortressOrigin && (
              <div className="mb-6 bg-[#06182c] text-white border border-[#57e2ce]/40 rounded-xl p-4 flex items-center justify-between gap-3 text-sm">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#57e2ce] font-bold block">
                    Loaded from {fortressOrigin}
                  </span>
                  <span>
                    Your diagnostic metrics and connected systems have been pre-filled into Section 02.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setFortressOrigin(null)}
                  className="text-xs font-mono text-[#cedce5] hover:text-white"
                >
                  Dismiss
                </button>
              </div>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              {stepsMeta.map((s) => {
                const isCurrent =
                  step === s.id || (step === 'analysis' && s.id === 'result');
                return (
                  <div
                    key={s.id}
                    className={`px-4 py-3 rounded-lg border font-mono text-xs transition-colors ${
                      isCurrent
                        ? 'bg-[#102238] text-white border-[#102238]'
                        : 'bg-white text-[#465b69] border-[#ccd9d9]'
                    }`}
                  >
                    <span className={isCurrent ? 'text-[#57e2ce] font-bold' : 'text-[#00776e]'}>
                      {s.num}
                    </span>{' '}
                    / {s.label}
                  </div>
                );
              })}
            </div>

            {/* Form Card */}
            <div className="bg-white border border-[#ccd9d9] rounded-xl p-6 md:p-10 shadow-sm">
              {step === 'identity' && (
                <div className="space-y-6">
                  <div>
                    <div className="c-tag">Section 01</div>
                    <h2 className="!text-3xl !mt-3 !mb-2">About you &amp; your company</h2>
                    <p className="text-[#465b69] m-0">
                      Fields marked with * are required to tailor the draft plan.
                    </p>
                  </div>

                  {user && (
                    <div className="bg-[#f1f8f7] border border-[#ccd9d9] rounded-lg p-3.5 text-sm flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full bg-[#00776e] text-white font-mono text-xs font-bold flex items-center justify-center">
                        {user.username.charAt(0).toUpperCase()}
                      </span>
                      <span>
                        Signed in as <strong>{user.username}</strong> — your brief will be saved to your client portal.
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#00776e] font-semibold mb-1.5">
                        Your name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Jane Smith"
                        className="w-full bg-[#f1f8f7] border border-[#ccd9d9] rounded-md p-3 text-[#102238] focus:border-[#00776e] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#00776e] font-semibold mb-1.5">
                        Company or organization *
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Acme Builders LLC"
                        className="w-full bg-[#f1f8f7] border border-[#ccd9d9] rounded-md p-3 text-[#102238] focus:border-[#00776e] focus:outline-none"
                      />
                    </div>
                  </div>

                  {!user && (
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#465b69] font-semibold mb-1.5">
                        Email address <span className="font-normal">(optional — used only if you email yourself a copy)</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="jane@acmebuilders.com"
                        className="w-full bg-[#f1f8f7] border border-[#ccd9d9] rounded-md p-3 text-[#102238] focus:border-[#00776e] focus:outline-none"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-[#ccd9d9]">
                    <button
                      type="button"
                      onClick={() => setActivePanel('communicate')}
                      className="text-sm text-[#465b69] hover:text-[#102238] underline underline-offset-4"
                    >
                      Skip intake &amp; contact directly
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep('discovery')}
                      disabled={!formData.name.trim() || !formData.company.trim()}
                      className="c-btn c-btn-dark disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Continue to bottleneck →
                    </button>
                  </div>
                </div>
              )}

              {step === 'discovery' && (
                <div className="space-y-6">
                  <div>
                    <div className="c-tag">Section 02</div>
                    <h2 className="!text-3xl !mt-3 !mb-2">What needs fixing?</h2>
                    <p className="text-[#465b69] m-0">
                      Describe where reporting stalls, approvals get stuck, or data is entered more than once.
                    </p>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#00776e] font-semibold mb-1.5">
                        Primary problem or bottleneck *
                      </label>
                      <textarea
                        name="problem"
                        value={formData.problem}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="e.g., Monthly close takes three weeks because job costs in Buildertrend don’t match QuickBooks..."
                        className="w-full bg-[#f1f8f7] border border-[#ccd9d9] rounded-md p-3 text-[#102238] focus:border-[#00776e] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#465b69] font-semibold mb-1.5">
                        Current software &amp; spreadsheets <span className="font-normal">(optional)</span>
                      </label>
                      <textarea
                        name="tools"
                        value={formData.tools}
                        onChange={handleInputChange}
                        rows={2}
                        placeholder="e.g., QuickBooks Online, AppFolio, Excel, Google Sheets, HubSpot..."
                        className="w-full bg-[#f1f8f7] border border-[#ccd9d9] rounded-md p-3 text-[#102238] focus:border-[#00776e] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#465b69] font-semibold mb-1.5">
                        Target outcome or timeline <span className="font-normal">(optional)</span>
                      </label>
                      <input
                        type="text"
                        name="goals"
                        value={formData.goals}
                        onChange={handleInputChange}
                        placeholder="e.g., Close each month by the 10th with an accurate 13-week cash forecast"
                        className="w-full bg-[#f1f8f7] border border-[#ccd9d9] rounded-md p-3 text-[#102238] focus:border-[#00776e] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#ccd9d9]">
                    <button
                      type="button"
                      onClick={() => setStep('identity')}
                      className="c-btn c-btn-ghost"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep('upload')}
                      disabled={!formData.problem.trim()}
                      className="c-btn c-btn-dark disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Continue →
                    </button>
                  </div>
                </div>
              )}

              {step === 'upload' && (
                <div className="space-y-6">
                  <div>
                    <div className="c-tag">Section 03 · Optional</div>
                    <h2 className="!text-3xl !mt-3 !mb-2">Supporting diagram or sample</h2>
                    <p className="text-[#465b69] m-0">
                      Optional: attach a non-confidential workflow diagram, column header sample, or dashboard screenshot. Do not upload passwords, SSNs/EINs, or raw bank statements.
                    </p>
                  </div>

                  {generationError && (
                    <div className="p-4 rounded-lg border border-red-300 bg-red-50 text-red-800 text-sm">
                      <strong className="block mb-1">Draft generation interrupted</strong>
                      {generationError}
                    </div>
                  )}

                  <div className="border-2 border-dashed border-[#ccd9d9] rounded-xl p-8 text-center bg-[#f1f8f7] hover:border-[#00776e] transition-colors">
                    <input
                      type="file"
                      id="file-upload"
                      className="hidden"
                      onChange={handleFileChange}
                      accept=".csv,.txt,.json,.png,.jpg,.jpeg"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#00776e] font-semibold mb-2">
                        {file ? 'Selected file' : 'Optional attachment'}
                      </span>
                      <span className="text-lg font-bold text-[#102238] mb-1">
                        {file ? file.name : 'Click to attach a sample file'}
                      </span>
                      <span className="text-xs text-[#465b69]">
                        CSV, TXT, JSON, PNG or JPG
                      </span>
                    </label>
                    {file && (
                      <button
                        type="button"
                        onClick={() => {
                          setFile(null);
                          setFileContent(null);
                        }}
                        className="mt-3 text-xs font-mono text-red-700 underline"
                      >
                        Remove attachment
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#ccd9d9]">
                    <button
                      type="button"
                      onClick={() => setStep('discovery')}
                      className="c-btn c-btn-ghost"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={generatePlaybook}
                      disabled={isProcessing}
                      className="c-btn disabled:opacity-50"
                    >
                      {generationError ? 'Retry draft project plan' : 'Prepare draft project plan →'}
                    </button>
                  </div>
                </div>
              )}

              {step === 'analysis' && (
                <div className="py-16 text-center space-y-4">
                  <div className="w-12 h-12 mx-auto border-4 border-[#00776e] border-t-transparent rounded-full animate-spin" />
                  <div className="font-mono text-xs uppercase tracking-wider text-[#00776e] font-semibold">
                    Lockbox Portfolio Management
                  </div>
                  <h3 className="!text-2xl">Preparing your draft project plan...</h3>
                  <p className="text-sm text-[#465b69] max-w-md mx-auto">
                    Reviewing your workflow description{formData.tools ? ` and stack (${formData.tools})` : ''} to outline deliverables and scope ranges.
                  </p>
                </div>
              )}

              {step === 'result' && (
                <div className="space-y-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#ccd9d9]">
                    <div>
                      <div className="font-mono text-xs uppercase tracking-wider text-[#00776e] font-semibold">
                        Lockbox Portfolio Management · Draft Plan Ready
                      </div>
                      <h2 className="!text-3xl !mt-1 !mb-1">{formData.company}</h2>
                      <p className="text-sm text-[#465b69] m-0">
                        Prepared for {formData.name} · Next step: schedule a 15-minute review with Nicholas Kraemer.
                      </p>
                      {emailSent && (
                        <p className="text-xs font-mono text-[#00776e] font-semibold mt-2 mb-0">
                          ✓ Copy sent to {user?.email || formData.email} (and logged with Lockbox Portfolio Management)
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActivePanel('communicate')}
                        className="c-btn"
                      >
                        Schedule review call
                      </button>
                      <button
                        type="button"
                        onClick={handlePrint}
                        className="c-btn c-btn-dark"
                      >
                        Print / Save PDF
                      </button>
                    </div>
                  </div>

                  {/* Email copy bar if not yet sent */}
                  {!emailSent && (
                    <div className="bg-[#f1f8f7] border border-[#ccd9d9] rounded-lg p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <div className="text-sm">
                        <strong className="text-[#102238]">Email this brief to yourself &amp; Nicholas</strong>
                        <p className="text-xs text-[#465b69] m-0">
                          Sends a copy of this draft plan to your inbox and notifies Nicholas Kraemer.
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {!user && (
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="your@email.com"
                            className="bg-white border border-[#ccd9d9] rounded-md px-3 py-2 text-sm text-[#102238]"
                          />
                        )}
                        <button
                          type="button"
                          onClick={sendPlaybookEmail}
                          disabled={sendingEmail || !(user?.email || formData.email)}
                          className="px-4 py-2 rounded-md bg-[#00776e] hover:bg-[#102238] text-white text-sm font-bold disabled:opacity-40 whitespace-nowrap"
                        >
                          {sendingEmail ? 'Sending...' : 'Send copy'}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Rendered HTML Plan */}
                  <div className="prose max-w-none text-[#102238] border border-[#ccd9d9] rounded-xl p-6 md:p-8 bg-white">
                    <div dangerouslySetInnerHTML={{ __html: playbookHtml }} />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#ccd9d9]">
                    <button
                      type="button"
                      onClick={() => setStep('discovery')}
                      className="text-sm font-semibold text-[#00776e] hover:underline"
                    >
                      ← Edit inputs and regenerate
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStep('identity');
                        setEmailSent(false);
                      }}
                      className="text-sm text-[#465b69] hover:text-[#102238] underline"
                    >
                      Start a new brief
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IntakePanel;
