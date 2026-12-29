import React, { useState, useEffect, useRef } from 'react';
import type { PanelType } from '../types';
import { useData } from '../contexts/DataContext';
import { openCvInfographicPrintWindow } from '../services/cvPdfGenerator';
import type { AdminTabType } from './panels/AdminPanel';

interface ConstantHeaderProps {
  activePanel: PanelType;
  onNavigate: (panel: PanelType, subIndex?: number) => void;
  onOpenAuth: () => void;
  adminTab: AdminTabType;
  setAdminTab: (tab: AdminTabType) => void;
  adminPreviewMode: boolean;
  setAdminPreviewMode: (preview: boolean) => void;
}

const SERVICE_PANELS: PanelType[] = [
  'services',
  'tech-consulting',
  'realestate-consulting',
  'tax',
  'lending',
  'retreats',
  'integrations',
];

const PORTFOLIO_PANELS: PanelType[] = ['portfolio', 'clients'];
const PROFESSOR_PANELS: PanelType[] = ['professor', 'cv'];

const ConstantHeader: React.FC<ConstantHeaderProps> = ({
  activePanel,
  onNavigate,
  onOpenAuth,
  adminTab,
  setAdminTab,
  adminPreviewMode,
  setAdminPreviewMode,
}) => {
  const { user, logout, isAdmin } = useData();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const go = (e: React.MouseEvent, panel: PanelType) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(panel);
  };

  const navItems: { label: string; href: string; panel: PanelType; active: boolean }[] = [
    {
      label: 'Overview',
      href: '/',
      panel: 'home',
      active: activePanel === 'home',
    },
    {
      label: 'Services',
      href: '/services',
      panel: 'services',
      active: SERVICE_PANELS.includes(activePanel),
    },
    {
      label: 'Portfolio',
      href: '/portfolio',
      panel: 'portfolio',
      active: PORTFOLIO_PANELS.includes(activePanel),
    },
    {
      label: 'The Professor',
      href: '/professor',
      panel: 'professor',
      active: PROFESSOR_PANELS.includes(activePanel),
    },
    {
      label: 'Notes',
      href: '/notes',
      panel: 'notes',
      active: activePanel === 'notes',
    },
    {
      label: 'Contact',
      href: '/contact',
      panel: 'communicate',
      active: activePanel === 'communicate',
    },
  ];

  const showAdminBar = isAdmin && !adminPreviewMode;

  return (
    <>
      <header className="c-header print:hidden">
        <div className="c-wrap c-row">
          <a
            href="/"
            onClick={(e) => go(e, 'home')}
            aria-label="Lockbox Portfolio Management — Home"
            className="shrink-0"
          >
            <img
              className="c-logo"
              src="/logo-on-dark.svg"
              alt="Lockbox Portfolio Management"
            />
            <img
              className="c-mark-mobile"
              src="/mark-on-dark.svg"
              alt="Lockbox Portfolio Management"
            />
          </a>

          <nav
            id="constant-nav"
            aria-label="Primary"
            className={`c-nav ${menuOpen ? 'open' : ''}`}
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => go(e, item.panel)}
                aria-current={item.active ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}

            {/* Mobile-only utility links */}
            <div className="lg:hidden flex flex-col items-start gap-2 pt-3 mt-2 border-t border-white/15 w-full">
              <a href="/cv" onClick={(e) => go(e, 'cv')} className="text-sm text-[#cedce5]">
                Full CV &amp; PDF
              </a>
              <a href="/clients" onClick={(e) => go(e, 'clients')} className="text-sm text-[#cedce5]">
                Client directory
              </a>
              {!user ? (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenAuth();
                  }}
                  className="c-nav-link text-sm !text-[#57e2ce]"
                >
                  Client login
                </button>
              ) : (
                <>
                  {!isAdmin && (
                    <>
                      <a href="/my-projects" onClick={(e) => go(e, 'myprojects')}>
                        My projects
                      </a>
                      <a href="/my-purchases" onClick={(e) => go(e, 'mypurchases')}>
                        My orders
                      </a>
                      <a href="/my-profile" onClick={(e) => go(e, 'profile')}>
                        Account profile
                      </a>
                    </>
                  )}
                  {isAdmin && (
                    <a
                      href="/admin"
                      onClick={(e) => {
                        e.preventDefault();
                        setAdminPreviewMode(false);
                        setMenuOpen(false);
                        onNavigate('admin');
                      }}
                      className="!text-[#57e2ce]"
                    >
                      Admin console
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      logout();
                    }}
                    className="c-nav-link text-sm !text-[#cedce5]"
                  >
                    Sign out ({user.username})
                  </button>
                </>
              )}
            </div>
          </nav>

          <div className="c-header-right">
            {!user ? (
              <button
                type="button"
                onClick={onOpenAuth}
                className="c-utility-link c-utility-desktop"
              >
                Client login
              </button>
            ) : (
              <div className="c-utility-desktop flex items-center gap-3">
                {isAdmin ? (
                  <button
                    type="button"
                    onClick={() => {
                      setAdminPreviewMode(false);
                      onNavigate('admin');
                    }}
                    className="c-utility-link !text-[#57e2ce]"
                  >
                    Admin console
                  </button>
                ) : (
                  <>
                    <a
                      href="/my-projects"
                      onClick={(e) => go(e, 'myprojects')}
                      className="c-utility-link"
                    >
                      My projects
                    </a>
                    <a
                      href="/my-profile"
                      onClick={(e) => go(e, 'profile')}
                      className="c-utility-link"
                    >
                      {user.username}
                    </a>
                  </>
                )}
                <button
                  type="button"
                  onClick={logout}
                  className="c-utility-link opacity-80"
                  title="Sign out"
                >
                  Sign out
                </button>
              </div>
            )}

            <a
              href="/intake"
              onClick={(e) => go(e, 'intake')}
              className="c-btn"
            >
              Start a project
            </a>

            <button
              ref={menuBtnRef}
              type="button"
              className="c-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="constant-nav"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      {/* Admin Console Toolbar */}
      {showAdminBar && (
        <div className="bg-[#102238] border-b border-white/15 text-white px-4 py-2.5 print:hidden">
          <div className="c-wrap flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#57e2ce]/15 text-[#57e2ce] font-bold mr-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#57e2ce]" />
                ADMIN
              </span>
              {(
                [
                  ['overview', 'Overview'],
                  ['users', 'Client Logins'],
                  ['projects', 'Project Requests'],
                  ['orders', 'Store Orders'],
                  ['chats', 'Comms & Leads'],
                ] as [AdminTabType, string][]
              ).map(([tabId, label]) => (
                <button
                  key={tabId}
                  type="button"
                  onClick={() => {
                    setAdminTab(tabId);
                    onNavigate('admin');
                  }}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    activePanel === 'admin' && adminTab === tabId
                      ? 'bg-[#57e2ce] text-[#06182c] font-bold'
                      : 'text-[#dfebf3] hover:bg-white/10'
                  }`}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => onNavigate('clients')}
                className={`px-2.5 py-1 rounded transition-colors ${
                  activePanel === 'clients'
                    ? 'bg-[#57e2ce] text-[#06182c] font-bold'
                    : 'text-[#dfebf3] hover:bg-white/10'
                }`}
              >
                Clients Directory
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openCvInfographicPrintWindow({ theme: 'light' })}
                className="px-2.5 py-1 rounded border border-white/20 text-[#dfebf3] hover:bg-white/10"
              >
                CV PDF
              </button>
              <button
                type="button"
                onClick={() => {
                  setAdminPreviewMode(true);
                  if (activePanel === 'admin') onNavigate('home');
                }}
                className="px-2.5 py-1 rounded border border-[#57e2ce]/50 text-[#57e2ce] hover:bg-[#57e2ce]/15"
              >
                Visitor Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {isAdmin && adminPreviewMode && (
        <div className="bg-[#102238] border-b border-[#57e2ce]/40 px-4 py-2 text-xs font-mono text-white print:hidden">
          <div className="c-wrap flex items-center justify-between gap-3">
            <span className="text-[#dfebf3]">
              Viewing public site as visitor (Admin controls hidden)
            </span>
            <button
              type="button"
              onClick={() => {
                setAdminPreviewMode(false);
                onNavigate('admin');
              }}
              className="px-3 py-1 rounded bg-[#57e2ce] text-[#06182c] font-bold"
            >
              Return to Admin Console
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ConstantHeader;
