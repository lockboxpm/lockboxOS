import React from 'react';
import type { PanelType } from '../types';
import { useData } from '../contexts/DataContext';

interface ConstantFooterProps {
  onNavigate: (panel: PanelType) => void;
  onOpenAuth: () => void;
}

const ConstantFooter: React.FC<ConstantFooterProps> = ({ onNavigate, onOpenAuth }) => {
  const { user } = useData();

  const go = (e: React.MouseEvent, panel: PanelType) => {
    e.preventDefault();
    onNavigate(panel);
  };

  return (
    <footer className="c-footer print:hidden">
      <div className="c-wrap c-row">
        <div>
          <a
            href="/"
            onClick={(e) => go(e, 'home')}
            aria-label="Lockbox Portfolio Management — Home"
          >
            <img
              className="c-logo"
              src="/logo-on-dark.svg"
              alt="Lockbox Portfolio Management"
            />
          </a>
          <p className="text-xs text-[#bfcfdf] mt-3 max-w-md leading-relaxed">
            A series of{' '}
            <a
              href="https://finstacksystems.com"
              target="_blank"
              rel="noopener noreferrer"
              className="!text-[#57e2ce] underline underline-offset-4"
            >
              FinStack Systems LLC
            </a>
            , a Wyoming Series LLC. Sister platforms:{' '}
            <a
              href="https://finstacksystems.com/#products"
              target="_blank"
              rel="noopener noreferrer"
            >
              VerityLedger
            </a>
            {' · '}
            <a href="https://expattax.pro" target="_blank" rel="noopener noreferrer">
              ExpatTax.pro
            </a>
            {' · '}
            <a href="https://elderlytax.pro" target="_blank" rel="noopener noreferrer">
              ElderlyTax.pro
            </a>
            {' · '}
            <a href="https://lendarchitect.com" target="_blank" rel="noopener noreferrer">
              LendArchitect.com
            </a>
          </p>
        </div>

        <div className="c-footer-links">
          <a href="/services" onClick={(e) => go(e, 'services')}>
            Services &amp; pricing
          </a>
          <a href="/accounting" onClick={(e) => go(e, 'tax')}>
            Tax &amp; accounting
          </a>
          <a href="/integrations" onClick={(e) => go(e, 'integrations')}>
            Integrations
          </a>
          <a href="/lending" onClick={(e) => go(e, 'lending')}>
            Private capital
          </a>
          <a href="/portfolio" onClick={(e) => go(e, 'portfolio')}>
            FinStack &amp; ventures
          </a>
          <a href="/clients" onClick={(e) => go(e, 'clients')}>
            Clients
          </a>
          <a href="/cv" onClick={(e) => go(e, 'cv')}>
            Nicholas / CV
          </a>
          <a href="/notes" onClick={(e) => go(e, 'notes')}>
            Notes
          </a>
          <a href="/merch" onClick={(e) => go(e, 'store')}>
            Merchandise
          </a>
          <a href="/contact" onClick={(e) => go(e, 'communicate')}>
            Contact
          </a>
          {!user ? (
            <button
              type="button"
              onClick={onOpenAuth}
              className="c-footer-link !text-[#57e2ce]"
            >
              Client login
            </button>
          ) : (
            <a href="/my-projects" onClick={(e) => go(e, 'myprojects')} className="!text-[#57e2ce]">
              Client portal
            </a>
          )}
        </div>
      </div>

      <div className="c-wrap c-row c-fine">
        <div>
          © {new Date().getFullYear()} Lockbox Portfolio Management, a series of FinStack Systems LLC (Wyoming, USA)
        </div>
        <span>π &nbsp; 3.141592653589793</span>
      </div>
    </footer>
  );
};

export default ConstantFooter;
