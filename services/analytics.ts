/**
 * Privacy-Safe Analytics & Conversion Telemetry Service for LockboxPM (The Constant)
 *
 * Connects directly to the Auto Dashboard FinStack Telemetry Bridge
 * (`window.FinStackTelemetry` provided by `finstack-social-footer.js`, which auto-boots
 * `gtag.js` / GTM from `https://dash.pumasmalas.com/api/public/merch/catalog/lockboxpm`)
 * with direct fallback to `window.gtag` / `window.dataLayer`.
 *
 * STRICT PRIVACY GUARDRAIL:
 * Never pass names, emails, phone numbers, freeform chat/question prompts,
 * uploaded file contents, or client dollar/financial amounts into analytics events.
 */

export type LockboxConversionEvent =
  | 'project_intake_start'
  | 'project_intake_complete'
  | 'cv_pdf_download'
  | 'cv_email_sent'
  | 'discovery_contact_tab'
  | 'fortress_chamber_selected';

interface FinStackTelemetryBridge {
  track: (eventName: string, safeParams?: Record<string, string | number | boolean>) => boolean;
  trackPageView: (pathname?: string) => void;
}

declare global {
  interface Window {
    FinStackTelemetry?: FinStackTelemetryBridge;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

const FORBIDDEN_KEY_RE =
  /(email|mail|name|phone|tel|ssn|tin|ein|message|chat|prompt|notes|text|address|income|balance|amount|company)/i;

function scrubMetadata(
  meta?: Record<string, string | number | boolean | undefined>
): Record<string, string | number | boolean> {
  const safe: Record<string, string | number | boolean> = {};
  if (!meta) return safe;
  for (const [k, v] of Object.entries(meta)) {
    if (v === undefined || v === null || FORBIDDEN_KEY_RE.test(k)) continue;
    if (typeof v === 'string') {
      if (v.includes('@') || v.length > 64) continue;
      safe[k] = v;
    } else if (typeof v === 'number' || typeof v === 'boolean') {
      safe[k] = v;
    }
  }
  return safe;
}

export function trackPageView(pathname?: string, title?: string): void {
  if (typeof window === 'undefined') return;
  const cleanPath = (pathname || window.location.pathname || '/').split('?')[0].split('#')[0] || '/';

  if (window.FinStackTelemetry && typeof window.FinStackTelemetry.trackPageView === 'function') {
    window.FinStackTelemetry.trackPageView(cleanPath);
    return;
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: cleanPath,
      page_location: `${window.location.origin}${cleanPath}`,
      page_title: title || document.title || 'Lockbox Portfolio Management',
    });
  }
}

export function trackConversion(
  event: LockboxConversionEvent,
  metadata?: Record<string, string | number | boolean | undefined>
): void {
  if (typeof window === 'undefined') return;
  const clean = scrubMetadata(metadata);

  if (window.FinStackTelemetry && typeof window.FinStackTelemetry.track === 'function') {
    window.FinStackTelemetry.track(event, clean);
    return;
  }

  const cleanPath = (window.location.pathname || '/').split('?')[0];
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, { ...clean, brand_id: 'lockboxpm', page_path: cleanPath });
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event, ...clean, brand_id: 'lockboxpm', page_path: cleanPath });
  }
}
