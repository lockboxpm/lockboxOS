// Constant Branded CV Dossier & Print/PDF Generator for Nicholas J. Kraemer

export interface CvPrintOptions {
  theme?: 'dark' | 'light';
  autoPrint?: boolean;
}

export function openCvInfographicPrintWindow(options: CvPrintOptions = {}) {
  const theme = options.theme || 'light';
  const autoPrint = options.autoPrint !== false;

  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://lockboxpm.com';
  const headshotUrl = `${origin}/nick.png`;

  const printWindow = window.open('', '_blank', 'width=1100,height=900,scrollbars=yes');
  if (!printWindow) {
    alert('Please allow popups to open the CV Print & PDF view.');
    return;
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Nicholas J. Kraemer | CV | Lockbox Portfolio Management</title>
  <style>
    :root {
      --bg: #06182c;
      --card-bg: #102238;
      --card-border: rgba(255, 255, 255, 0.14);
      --text-main: #f1f8f7;
      --text-muted: #cedce5;
      --text-dim: #9ab2c2;
      --accent: #57e2ce;
      --surface-sub: rgba(6, 24, 44, 0.55);
    }

    body.theme-light {
      --bg: #f1f8f7;
      --card-bg: #ffffff;
      --card-border: #ccd9d9;
      --text-main: #102238;
      --text-muted: #465b69;
      --text-dim: #5c7282;
      --accent: #00776e;
      --surface-sub: #f1f8f7;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body {
      font-family: Arial, Helvetica, sans-serif;
      background-color: var(--bg);
      color: var(--text-main);
      line-height: 1.45;
      font-size: 13px;
      padding-bottom: 40px;
    }

    .toolbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: #06182c;
      border-bottom: 1px solid rgba(255, 255, 255, 0.15);
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .toolbar-brand {
      display: flex;
      align-items: center;
      gap: 14px;
      color: #f1f8f7;
      font-weight: 700;
      font-size: 14px;
    }
    .toolbar-brand img {
      height: 30px;
      width: auto;
    }
    .toolbar-actions {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .btn {
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 9px 16px;
      font-size: 12.5px;
      font-weight: 700;
      border-radius: 6px;
      border: 1px solid transparent;
      font-family: Arial, sans-serif;
    }
    .btn-primary {
      background: #57e2ce;
      color: #06182c;
    }
    .btn-primary:hover {
      background: #8cf6e5;
    }
    .btn-secondary {
      background: #102238;
      color: #f1f8f7;
      border-color: rgba(255, 255, 255, 0.25);
    }

    .sheet-container {
      max-width: 960px;
      margin: 24px auto;
      padding: 0 16px;
    }

    .sheet {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 12px;
      padding: 34px 38px;
      position: relative;
      overflow: hidden;
    }

    .sheet::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: var(--accent);
    }

    .pi-watermark {
      position: absolute;
      right: 24px;
      bottom: 36px;
      width: 340px;
      height: auto;
      opacity: 0.035;
      pointer-events: none;
    }

    .top-brand-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 18px;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--card-border);
    }
    .top-brand-row img.logo-light { display: none; height: 34px; }
    .top-brand-row img.logo-dark { display: block; height: 34px; }
    body.theme-light .top-brand-row img.logo-light { display: block; }
    body.theme-light .top-brand-row img.logo-dark { display: none; }

    .mono-tag {
      font-family: Menlo, Monaco, Consolas, monospace;
      font-size: 10.5px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--accent);
      font-weight: 600;
    }

    .header-grid {
      display: grid;
      grid-template-columns: 106px 1fr;
      gap: 22px;
      align-items: center;
      padding-bottom: 18px;
      border-bottom: 1px solid var(--card-border);
      margin-bottom: 18px;
    }
    .headshot-wrap {
      width: 106px;
      height: 106px;
      border-radius: 14px;
      overflow: hidden;
      border: 1.5px solid var(--card-border);
      background: #ffffff;
      position: relative;
    }
    .headshot-img {
      width: 170%;
      position: absolute;
      left: -35%;
      top: -29%;
    }
    .header-details h1 {
      font-size: 28px;
      font-weight: 700;
      letter-spacing: -0.04em;
      color: var(--text-main);
      margin-bottom: 3px;
    }
    .header-details .subtitle {
      font-size: 13px;
      font-weight: 700;
      color: var(--accent);
      margin-bottom: 10px;
    }
    .contact-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      font-size: 11px;
      color: var(--text-muted);
    }
    .contact-chip {
      background: var(--surface-sub);
      padding: 3px 8px;
      border-radius: 4px;
      border: 1px solid var(--card-border);
      font-family: Menlo, monospace;
      font-size: 10.5px;
    }

    .stat-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-bottom: 20px;
    }
    .stat-card {
      background: var(--surface-sub);
      border: 1px solid var(--card-border);
      border-radius: 8px;
      padding: 11px;
      text-align: center;
    }
    .stat-number {
      font-size: 22px;
      font-weight: 700;
      letter-spacing: -0.04em;
      color: var(--accent);
      line-height: 1.1;
      margin-bottom: 3px;
    }
    .stat-label {
      font-size: 9.5px;
      font-family: Menlo, monospace;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text-dim);
      font-weight: 600;
    }

    .sec-title {
      font-family: Menlo, monospace;
      font-size: 11px;
      font-weight: 700;
      color: var(--accent);
      margin-bottom: 11px;
      display: flex;
      align-items: center;
      gap: 10px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }
    .sec-title::before {
      content: '';
      width: 22px;
      height: 2px;
      background: currentColor;
    }
    .sec-title::after {
      content: '';
      flex: 1;
      height: 1px;
      background: var(--card-border);
    }

    .badge-matrix {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 9px;
      margin-bottom: 20px;
    }
    .lic-badge {
      padding: 9px 11px;
      border-radius: 6px;
      background: var(--surface-sub);
      border: 1px solid var(--card-border);
    }
    .lic-title {
      font-weight: 700;
      font-size: 11.5px;
      color: var(--text-main);
    }
    .lic-sub {
      font-size: 9.5px;
      color: var(--text-dim);
      font-family: Menlo, monospace;
      margin-top: 2px;
    }

    .body-grid {
      display: grid;
      grid-template-columns: 295px 1fr;
      gap: 24px;
    }

    .skill-group { margin-bottom: 12px; }
    .skill-name {
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      font-weight: 700;
      margin-bottom: 4px;
      color: var(--text-main);
    }
    .meter-bar {
      width: 100%;
      height: 5px;
      background: var(--card-border);
      border-radius: 99px;
      overflow: hidden;
    }
    .meter-fill {
      height: 100%;
      background: var(--accent);
    }

    .edu-card {
      padding: 10px;
      border-radius: 6px;
      background: var(--surface-sub);
      border: 1px solid var(--card-border);
      margin-bottom: 9px;
    }
    .edu-degree { font-weight: 700; font-size: 12px; color: var(--text-main); }
    .edu-school { font-size: 11px; color: var(--accent); font-weight: 700; }
    .edu-year { font-size: 10px; color: var(--text-dim); font-family: Menlo, monospace; }

    .timeline { position: relative; padding-left: 16px; }
    .timeline::before {
      content: '';
      position: absolute;
      top: 5px;
      bottom: 5px;
      left: 3px;
      width: 1.5px;
      background: var(--card-border);
    }
    .tl-item { position: relative; margin-bottom: 13px; page-break-inside: avoid; }
    .tl-dot {
      position: absolute;
      left: -16px;
      top: 4px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--accent);
    }
    .tl-role {
      font-size: 12.5px;
      font-weight: 700;
      color: var(--text-main);
      display: flex;
      justify-content: space-between;
      align-items: baseline;
    }
    .tl-period {
      font-size: 9.5px;
      font-family: Menlo, monospace;
      color: var(--text-dim);
    }
    .tl-company {
      font-size: 11px;
      font-weight: 700;
      color: var(--accent);
      margin-bottom: 3px;
    }
    .tl-bullets {
      list-style: none;
      font-size: 11px;
      color: var(--text-muted);
      line-height: 1.36;
    }
    .tl-bullets li {
      position: relative;
      padding-left: 11px;
      margin-bottom: 2px;
    }
    .tl-bullets li::before {
      content: '–';
      position: absolute;
      left: 0;
      color: var(--accent);
    }

    .tag-cloud { display: flex; flex-wrap: wrap; gap: 5px; }
    .tag {
      font-size: 9.5px;
      font-family: Menlo, monospace;
      padding: 3px 6px;
      border-radius: 4px;
      background: var(--surface-sub);
      border: 1px solid var(--card-border);
      color: var(--text-main);
    }

    .dossier-footer {
      margin-top: 20px;
      padding-top: 12px;
      border-top: 1px solid var(--card-border);
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 9.5px;
      color: var(--text-dim);
      font-family: Menlo, monospace;
    }

    @media print {
      .toolbar { display: none !important; }
      body { background: #ffffff !important; color: #102238 !important; padding: 0 !important; }
      .sheet-container { max-width: 100% !important; margin: 0 !important; padding: 0 !important; }
      .sheet { background: #ffffff !important; border: none !important; padding: 0 !important; }
      .sheet::before { display: none !important; }
      .top-brand-row img.logo-light { display: block !important; }
      .top-brand-row img.logo-dark { display: none !important; }
    }
  </style>
</head>
<body class="${theme === 'light' ? 'theme-light' : ''}">
  <div class="toolbar">
    <div class="toolbar-brand">
      <img src="${origin}/logo-on-dark.svg" alt="Lockbox Portfolio Management" />
      <span>Nicholas J. Kraemer · Curriculum Vitae</span>
    </div>
    <div class="toolbar-actions">
      <button class="btn btn-secondary" onclick="toggleTheme()">
        <span id="themeLabel">${theme === 'light' ? 'Switch to Dark Dossier' : 'Switch to Light Paper'}</span>
      </button>
      <button class="btn btn-primary" onclick="window.print()">Print / Save PDF</button>
      <button class="btn btn-secondary" onclick="window.close()">Close</button>
    </div>
  </div>

  <div class="sheet-container">
    <div class="sheet">
      <img src="${origin}/pi_alpha.png" alt="" class="pi-watermark" />

      <div class="top-brand-row">
        <img src="${origin}/logo-on-light.svg" alt="Lockbox Portfolio Management" class="logo-light" />
        <img src="${origin}/logo-on-dark.svg" alt="Lockbox Portfolio Management" class="logo-dark" />
        <span class="mono-tag">The Professor · Curriculum Vitae · π 3.141592653589793</span>
      </div>

      <div class="header-grid">
        <div class="headshot-wrap">
          <img src="${headshotUrl}" alt="Nicholas J. Kraemer" class="headshot-img" />
        </div>
        <div class="header-details">
          <h1>Nicholas J. Kraemer</h1>
          <div class="subtitle">Principal, Lockbox Portfolio Management · Financial Systems, Operations &amp; Automation</div>
          <div class="contact-chips">
            <div class="contact-chip">United States &amp; Costa Rica</div>
            <div class="contact-chip">nick@lockboxpm.com</div>
            <div class="contact-chip">lockboxpm.com</div>
            <div class="contact-chip">+1 (702) 720-4750</div>
            <div class="contact-chip">English &amp; Spanish</div>
          </div>
        </div>
      </div>

      <div class="stat-strip">
        <div class="stat-card">
          <div class="stat-number">20+</div>
          <div class="stat-label">Years Experience</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">$500M+</div>
          <div class="stat-label">Projects Delivered</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">500+</div>
          <div class="stat-label">Companies Served</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">1,000+</div>
          <div class="stat-label">Certified Dives</div>
        </div>
      </div>

      <div class="sec-title">Licensure &amp; Credentials</div>
      <div class="badge-matrix">
        <div class="lic-badge">
          <div class="lic-title">General B Contractor</div>
          <div class="lic-sub">CA CSLB #B382267</div>
        </div>
        <div class="lic-badge">
          <div class="lic-title">California Broker (Retired)</div>
          <div class="lic-sub">CA DRE #01887570</div>
        </div>
        <div class="lic-badge">
          <div class="lic-title">SSI Scuba Instructor</div>
          <div class="lic-sub">1,000+ Logged Dives</div>
        </div>
        <div class="lic-badge">
          <div class="lic-title">EMT &amp; First Responder</div>
          <div class="lic-sub">Golden Gate Bridge District</div>
        </div>
        <div class="lic-badge">
          <div class="lic-title">FAA Student Pilot</div>
          <div class="lic-sub">Cert #FF-0219426</div>
        </div>
        <div class="lic-badge">
          <div class="lic-title">BS Mathematics</div>
          <div class="lic-sub">Univ. of San Francisco</div>
        </div>
      </div>

      <div class="body-grid">
        <div>
          <div class="sec-title">Core Disciplines</div>
          <div class="skill-group">
            <div class="skill-name"><span>Financial Modeling &amp; Forecasting (VaR, ARIMA)</span><span>98%</span></div>
            <div class="meter-bar"><div class="meter-fill" style="width:98%"></div></div>
          </div>
          <div class="skill-group">
            <div class="skill-name"><span>Enterprise ERP (SAP, Oracle, Kyriba, Adaptive)</span><span>96%</span></div>
            <div class="meter-bar"><div class="meter-fill" style="width:96%"></div></div>
          </div>
          <div class="skill-group">
            <div class="skill-name"><span>Workflow &amp; AI Automation (Python, TypeScript)</span><span>95%</span></div>
            <div class="meter-bar"><div class="meter-fill" style="width:95%"></div></div>
          </div>
          <div class="skill-group">
            <div class="skill-name"><span>Construction &amp; Property Systems</span><span>94%</span></div>
            <div class="meter-bar"><div class="meter-fill" style="width:94%"></div></div>
          </div>
          <div class="skill-group">
            <div class="skill-name"><span>Emergency Response &amp; Crisis Negotiation</span><span>92%</span></div>
            <div class="meter-bar"><div class="meter-fill" style="width:92%"></div></div>
          </div>

          <div class="sec-title" style="margin-top:18px">Education</div>
          <div class="edu-card">
            <div class="edu-degree">BS Mathematics</div>
            <div class="edu-school">University of San Francisco</div>
            <div class="edu-year">2002 – 2005</div>
            <div style="font-size:10.5px;color:var(--text-muted);margin-top:3px">Mathematical modeling, statistical analysis and linear optimization.</div>
          </div>
          <div class="edu-card">
            <div class="edu-degree">AA Economics</div>
            <div class="edu-school">Santa Barbara City College</div>
            <div class="edu-year">2000 – 2002</div>
            <div style="font-size:10.5px;color:var(--text-muted);margin-top:3px">Microeconomics, macroeconomics and market dynamics.</div>
          </div>

          <div class="sec-title" style="margin-top:18px">Systems Stack</div>
          <div class="tag-cloud">
            <span class="tag">SAP</span>
            <span class="tag">Oracle Financials</span>
            <span class="tag">Adaptive Insights</span>
            <span class="tag">Kyriba</span>
            <span class="tag">Tableau</span>
            <span class="tag">QuickBooks</span>
            <span class="tag">Yardi Voyager</span>
            <span class="tag">AppFolio</span>
            <span class="tag">Python</span>
            <span class="tag">TypeScript</span>
            <span class="tag">Playwright</span>
            <span class="tag">Docker</span>
            <span class="tag">Stripe API</span>
            <span class="tag">Merlin PM</span>
          </div>
        </div>

        <div>
          <div class="sec-title">Career Timeline</div>
          <div class="timeline">
            <div class="tl-item">
              <div class="tl-dot"></div>
              <div class="tl-role"><span>Principal &amp; Business Engineer</span><span class="tl-period">PRESENT</span></div>
              <div class="tl-company">Lockbox Portfolio Management · Wyoming, USA</div>
              <ul class="tl-bullets">
                <li>Lead financial reporting cleanups, operational process mapping and software integrations for business owners.</li>
              </ul>
            </div>

            <div class="tl-item">
              <div class="tl-dot"></div>
              <div class="tl-role"><span>Technical Director &amp; President</span><span class="tl-period">2020 – PRESENT</span></div>
              <div class="tl-company">Selva Oculta de Sueños, SRL · Costa Rica</div>
              <ul class="tl-bullets">
                <li>Led development of the Puma Mala nature reserve and retreat destination in Ojochal, Costa Rica.</li>
                <li>Direct cross-border financial governance, infrastructure planning and field operations.</li>
              </ul>
            </div>

            <div class="tl-item">
              <div class="tl-dot"></div>
              <div class="tl-role"><span>Brokerage Director &amp; VP</span><span class="tl-period">2022 – 2024</span></div>
              <div class="tl-company">Martello Group · California</div>
              <ul class="tl-bullets">
                <li>Applied SAP financial analysis, forecasting and Kyriba treasury management to project profitability and liquidity.</li>
                <li>Constructed Value-at-Risk and cash-flow stress models across real estate operations.</li>
              </ul>
            </div>

            <div class="tl-item">
              <div class="tl-dot"></div>
              <div class="tl-role"><span>CEO &amp; Founder</span><span class="tl-period">2019 – PRESENT</span></div>
              <div class="tl-company">My Digital Security Pro, LLC · Nevada &amp; California</div>
              <ul class="tl-bullets">
                <li>Direct product development, remote monitoring hardware, operations and bookkeeping.</li>
              </ul>
            </div>

            <div class="tl-item">
              <div class="tl-dot"></div>
              <div class="tl-role"><span>Partner</span><span class="tl-period">2010 – PRESENT</span></div>
              <div class="tl-company">Doorman Property Management · San Francisco, CA</div>
              <ul class="tl-bullets">
                <li>Execute property management and construction contracts; oversee accounting, payroll and capital expenditure budgets.</li>
              </ul>
            </div>

            <div class="tl-item">
              <div class="tl-dot"></div>
              <div class="tl-role"><span>CEO</span><span class="tl-period">2010 – 2022</span></div>
              <div class="tl-company">Onsite Property Systems · California</div>
              <ul class="tl-bullets">
                <li>Guided 150% revenue expansion using corporate financial models in Adaptive Insights and Tableau.</li>
              </ul>
            </div>

            <div class="tl-item">
              <div class="tl-dot"></div>
              <div class="tl-role"><span>CTO</span><span class="tl-period">2014 – 2019</span></div>
              <div class="tl-company">Prism Projects · Worldwide</div>
              <ul class="tl-bullets">
                <li>Architected business automation workflows and full-stack web applications for client teams.</li>
              </ul>
            </div>

            <div class="tl-item">
              <div class="tl-dot"></div>
              <div class="tl-role"><span>First Responder &amp; Crisis Negotiator</span><span class="tl-period">2005 – PRESENT</span></div>
              <div class="tl-company">Golden Gate Bridge Highway &amp; Transportation District</div>
              <ul class="tl-bullets">
                <li>Emergency medical response, crisis intervention, vehicle extrication and incident command.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="dossier-footer">
        <span>LOCKBOX PORTFOLIO MANAGEMENT · A WYOMING COMPANY</span>
        <span>CA CSLB #B382267 · CA DRE #01887570 (RETIRED)</span>
        <span>LOCKBOXPM.COM</span>
      </div>
    </div>
  </div>

  <script>
    function toggleTheme() {
      document.body.classList.toggle('theme-light');
      const isLight = document.body.classList.contains('theme-light');
      document.getElementById('themeLabel').innerText = isLight ? 'Switch to Dark Dossier' : 'Switch to Light Paper';
    }
    ${
      autoPrint
        ? `window.addEventListener('load', () => { setTimeout(() => { window.print(); }, 650); });`
        : ''
    }
  </script>
</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}
