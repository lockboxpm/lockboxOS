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

        <div className="c-footer-links">
          <a href="/services" onClick={(e) => go(e, 'services')}>
            Services
          </a>
          <a href="/portfolio" onClick={(e) => go(e, 'portfolio')}>
            Operating ventures
          </a>
          <a href="/clients" onClick={(e) => go(e, 'clients')}>
            Clients &amp; partners
          </a>
          <a href="/cv" onClick={(e) => go(e, 'cv')}>
            Nicholas Kraemer / CV
          </a>
          <a href="/notes" onClick={(e) => go(e, 'notes')}>
            The Professor’s Notes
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
              className="c-footer-link"
            >
              Client login
            </button>
          ) : (
            <a href="/my-projects" onClick={(e) => go(e, 'myprojects')}>
              Client portal
            </a>
          )}
        </div>
      </div>

      <div className="c-wrap c-row c-fine">
        <div>© {new Date().getFullYear()} Lockbox Portfolio Management · Wyoming, USA</div>
        <span>π &nbsp; 3.141592653589793</span>
      </div>
    </footer>
  );
};

export default ConstantFooter;
