import React, { useState, useEffect, useRef } from 'react';
import { PanelType } from './types';
import ConstantHeader from './components/ConstantHeader';
import ConstantFooter from './components/ConstantFooter';
import ConstantHomePage from './components/constant/ConstantHomePage';
import ConstantServicesPage from './components/constant/ConstantServicesPage';
import ConstantPortfolioPage from './components/constant/ConstantPortfolioPage';
import ConstantProfessorPage from './components/constant/ConstantProfessorPage';
import ConstantNotesPage from './components/constant/ConstantNotesPage';
import CvPanel from './components/panels/CvPanel';
import ProfilePanel from './components/panels/ProfilePanel';
import ClientProjectsPanel from './components/panels/ClientProjectsPanel';
import AdminPanel, { AdminTabType } from './components/panels/AdminPanel';
import TechConsultingPanel from './components/panels/TechConsultingPanel';
import RealEstateConsultingPanel from './components/panels/RealEstateConsultingPanel';
import TaxPanel from './components/panels/TaxPanel';
import CommunicatePanel from './components/panels/CommunicatePanel';
import IntegrationsPanel from './components/panels/IntegrationsPanel';
import ClientsPanel from './components/panels/ClientsPanel';
import IntakePanel from './components/panels/IntakePanel';
import StorePanel from './components/panels/StorePanel';
import RetreatsPanel from './components/panels/RetreatsPanel';
import LendingPanel from './components/panels/LendingPanel';
import MyPurchasesPanel from './components/panels/MyPurchasesPanel';
import AuthModal from './components/AuthModal';
import FloatingCart from './components/FloatingCart';
import { DataProvider } from './contexts/DataContext';
import { CartProvider } from './contexts/CartContext';
import { trackPageView } from './services/analytics';

const URL_TO_PANEL: Record<string, PanelType> = {
  '': 'home',
  'home': 'home',
  'overview': 'home',
  'services': 'services',
  'portfolio': 'portfolio',
  'ventures': 'portfolio',
  'professor': 'professor',
  'nicholas': 'professor',
  'about': 'professor',
  'notes': 'notes',
  'notebook': 'notes',
  'intake': 'intake',
  'start': 'intake',
  'merch': 'store',
  'store': 'store',
  'cv': 'cv',
  'profile': 'cv',
  'clients': 'clients',
  'projects': 'clients',
  'tech': 'tech-consulting',
  'consulting': 'tech-consulting',
  'realestate': 'realestate-consulting',
  'real-estate': 'realestate-consulting',
  'tax': 'tax',
  'accounting': 'tax',
  'retreats': 'retreats',
  'lending': 'lending',
  'integrations': 'integrations',
  'contact': 'communicate',
  'communicate': 'communicate',
  'schedule': 'communicate',
  'my-profile': 'profile',
  'my-projects': 'myprojects',
  'admin': 'admin',
  'purchases': 'mypurchases',
  'my-purchases': 'mypurchases',
  'orders': 'mypurchases',
};

const PANEL_TO_URL: Record<PanelType, string> = {
  'home': '',
  'services': 'services',
  'portfolio': 'portfolio',
  'professor': 'professor',
  'notes': 'notes',
  'intake': 'intake',
  'store': 'merch',
  'cv': 'cv',
  'clients': 'clients',
  'tech-consulting': 'consulting',
  'realestate-consulting': 'real-estate',
  'tax': 'accounting',
  'retreats': 'retreats',
  'lending': 'lending',
  'communicate': 'contact',
  'integrations': 'integrations',
  'profile': 'my-profile',
  'myprojects': 'my-projects',
  'mypurchases': 'my-purchases',
  'admin': 'admin',
};

const PAGE_TITLES: Record<PanelType, string> = {
  'home': 'Lockbox Portfolio Management',
  'services': 'Services | Lockbox Portfolio Management',
  'portfolio': 'Operating Ventures | Lockbox Portfolio Management',
  'professor': 'Nicholas Kraemer | The Professor | Lockbox Portfolio Management',
  'notes': 'The Professor’s Notes | Lockbox Portfolio Management',
  'cv': 'Nicholas Kraemer | CV | Lockbox Portfolio Management',
  'clients': 'Clients & Partners | Lockbox Portfolio Management',
  'intake': 'Start a Project | Lockbox Portfolio Management',
  'communicate': 'Contact | Lockbox Portfolio Management',
  'store': 'Merchandise | Lockbox Portfolio Management',
  'tech-consulting': 'Technical & Systems Advisory | Lockbox Portfolio Management',
  'realestate-consulting': 'Real Estate Operations | Lockbox Portfolio Management',
  'tax': 'Tax & Accounting Systems | Lockbox Portfolio Management',
  'lending': 'Financing Preparation | Lockbox Portfolio Management',
  'retreats': 'Leadership Retreats | Lockbox Portfolio Management',
  'integrations': 'Software Integrations | Lockbox Portfolio Management',
  'profile': 'Account Profile | Lockbox Portfolio Management',
  'myprojects': 'My Projects | Lockbox Portfolio Management',
  'mypurchases': 'My Orders | Lockbox Portfolio Management',
  'admin': 'Admin Console | Lockbox Portfolio Management',
};

function resolveLocationRoute(): { panel: PanelType; serviceIndex: number } {
  const hashRaw = window.location.hash.replace(/^#\/?/, '').trim();
  if (hashRaw && hashRaw !== 'main-content' && hashRaw !== 'main') {
    const [hashSlug, hashSub] = hashRaw.split('/');
    if (hashSlug && URL_TO_PANEL[hashSlug.toLowerCase()]) {
      const idx = hashSub !== undefined && !Number.isNaN(Number(hashSub)) ? Number(hashSub) : 0;
      return { panel: URL_TO_PANEL[hashSlug.toLowerCase()], serviceIndex: idx };
    }
  }

  const pathClean = window.location.pathname.replace(/^\/+|\/+$/g, '');
  const [slug, sub] = pathClean.split('/');
  const panel = URL_TO_PANEL[(slug || '').toLowerCase()] || 'home';
  const serviceIndex = sub !== undefined && !Number.isNaN(Number(sub)) ? Number(sub) : 0;
  return { panel, serviceIndex };
}

const SPECIALIST_HEADERS: Partial<
  Record<PanelType, { tag: string; title: string; lead: string; backLabel?: string; backPanel?: PanelType }>
> = {
  'tech-consulting': {
    tag: 'Specialist Work · Technology',
    title: 'Systems & technical advisory',
    lead: 'Custom integrations, browser automation, and fractional operational engineering for teams connecting complex software.',
    backLabel: '← Back to all services',
    backPanel: 'services',
  },
  'realestate-consulting': {
    tag: 'Specialist Work · Property',
    title: 'Real estate operations',
    lead: 'Connect property reporting, trust accounting, maintenance workflows, and construction budgets across residential and commercial portfolios.',
    backLabel: '← Back to all services',
    backPanel: 'services',
  },
  'tax': {
    tag: 'Specialist Work · Finance & Tax',
    title: 'Accounting & tax systems',
    lead: 'Clean ledgers, monthly close checklists, and proactive multi-entity tax preparation support.',
    backLabel: '← Back to all services',
    backPanel: 'services',
  },
  'lending': {
    tag: 'Specialist Work · Capital',
    title: 'Financing preparation',
    lead: 'Organize forecasts, asset schedules, and supporting dossiers for independent lenders. Lockbox provides advisory support and does not issue loans.',
    backLabel: '← Back to all services',
    backPanel: 'services',
  },
  'retreats': {
    tag: 'Specialist Work · Leadership',
    title: 'Working retreats in Costa Rica',
    lead: 'Focused off-site planning and operational resets for leadership teams at Puma Mala in Ojochal, Costa Rica.',
    backLabel: '← Back to all services',
    backPanel: 'services',
  },
  'integrations': {
    tag: 'Systems Catalog',
    title: 'Supported platforms & tools',
    lead: 'Property, accounting, field-service, CRM, and automation platforms connected across Lockbox engagements.',
    backLabel: '← Back to all services',
    backPanel: 'services',
  },
  'profile': {
    tag: 'Client Portal',
    title: 'Account profile',
    lead: 'Manage your contact details and linked business entities.',
  },
  'myprojects': {
    tag: 'Client Portal',
    title: 'Project requests',
    lead: 'Track submitted project briefs, scope notes, and engagement status.',
  },
  'mypurchases': {
    tag: 'Client Portal',
    title: 'Order history',
    lead: 'Review receipts and fulfillment tracking for Lockbox orders.',
  },
};

const FULL_BLEED_PANELS: PanelType[] = [
  'home',
  'services',
  'portfolio',
  'professor',
  'notes',
  'cv',
  'clients',
  'intake',
  'communicate',
  'store',
];

const AppContent: React.FC = () => {
  const initial = resolveLocationRoute();
  const [activePanel, setActivePanelState] = useState<PanelType>(initial.panel);
  const [selectedServiceIdx, setSelectedServiceIdx] = useState<number>(initial.serviceIndex);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [adminTab, setAdminTab] = useState<AdminTabType>('overview');
  const [adminPreviewMode, setAdminPreviewMode] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  const navigate = (panel: PanelType, subIndex?: number) => {
    if (typeof subIndex === 'number') {
      setSelectedServiceIdx(subIndex);
    } else if (panel === 'services') {
      setSelectedServiceIdx(0);
    }
    setActivePanelState(panel);

    const slug = PANEL_TO_URL[panel] ?? '';
    const nextPath = slug ? `/${slug}` : '/';
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState({ panel, subIndex }, '', nextPath);
    }
  };

  useEffect(() => {
    const onPopOrHash = () => {
      const next = resolveLocationRoute();
      setActivePanelState(next.panel);
      setSelectedServiceIdx(next.serviceIndex);
    };
    window.addEventListener('popstate', onPopOrHash);
    window.addEventListener('hashchange', onPopOrHash);
    return () => {
      window.removeEventListener('popstate', onPopOrHash);
      window.removeEventListener('hashchange', onPopOrHash);
    };
  }, []);

  useEffect(() => {
    const title = PAGE_TITLES[activePanel] || 'Lockbox Portfolio Management';
    document.title = title;
    const slug = PANEL_TO_URL[activePanel] ?? '';
    trackPageView(slug ? `/${slug}` : '/', title);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activePanel]);

  const setActivePanel = (panel: PanelType) => navigate(panel);

  const renderFullBleedOrPanel = () => {
    switch (activePanel) {
      case 'home':
        return <ConstantHomePage onNavigate={navigate} />;
      case 'services':
        return (
          <ConstantServicesPage
            onNavigate={navigate}
            initialOpenIndex={selectedServiceIdx}
          />
        );
      case 'portfolio':
        return <ConstantPortfolioPage onNavigate={navigate} />;
      case 'professor':
        return <ConstantProfessorPage onNavigate={navigate} />;
      case 'notes':
        return <ConstantNotesPage onNavigate={navigate} />;
      case 'cv':
        return <CvPanel onNavigate={navigate} />;
      case 'clients':
        return <ClientsPanel onNavigate={navigate} />;
      case 'intake':
        return <IntakePanel setActivePanel={setActivePanel} />;
      case 'communicate':
        return <CommunicatePanel onNavigate={navigate} />;
      case 'store':
        return <StorePanel />;
      case 'admin':
        return (
          <div className="bg-[#06182c] text-slate-200 min-h-[75vh] py-10">
            <div className="c-wrap">
              <AdminPanel activeTab={adminTab} setActiveTab={setAdminTab} />
            </div>
          </div>
        );
      case 'tech-consulting':
        return <TechConsultingPanel setActivePanel={setActivePanel} />;
      case 'realestate-consulting':
        return <RealEstateConsultingPanel setActivePanel={setActivePanel} />;
      case 'tax':
        return <TaxPanel setActivePanel={setActivePanel} />;
      case 'retreats':
        return <RetreatsPanel setActivePanel={setActivePanel} />;
      case 'lending':
        return <LendingPanel setActivePanel={setActivePanel} />;
      case 'integrations':
        return <IntegrationsPanel />;
      case 'profile':
        return <ProfilePanel />;
      case 'myprojects':
        return <ClientProjectsPanel />;
      case 'mypurchases':
        return <MyPurchasesPanel />;
      default:
        return <ConstantHomePage onNavigate={navigate} />;
    }
  };

  const isFullBleed = FULL_BLEED_PANELS.includes(activePanel) || activePanel === 'admin';
  const specialistMeta = SPECIALIST_HEADERS[activePanel];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#102238] selection:bg-[#57e2ce]/35 selection:text-[#06182c]">
      <a href="#main-content" className="c-skip">
        Skip to content
      </a>

      <ConstantHeader
        activePanel={activePanel}
        onNavigate={navigate}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        adminTab={adminTab}
        setAdminTab={setAdminTab}
        adminPreviewMode={adminPreviewMode}
        setAdminPreviewMode={setAdminPreviewMode}
      />

      <main
        ref={mainRef}
        id="main-content"
        tabIndex={-1}
        className="flex-1 focus:outline-none"
      >
        {isFullBleed ? (
          renderFullBleedOrPanel()
        ) : (
          <div className="c-editorial">
            {specialistMeta && (
              <section className="c-intro">
                <div className="c-wrap">
                  <div className="c-tag">{specialistMeta.tag}</div>
                  <h1>{specialistMeta.title}</h1>
                  <p className="c-lead">{specialistMeta.lead}</p>
                  {specialistMeta.backPanel && specialistMeta.backLabel && (
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => navigate(specialistMeta.backPanel!)}
                        className="text-sm font-mono text-[#57e2ce] hover:underline"
                      >
                        {specialistMeta.backLabel}
                      </button>
                    </div>
                  )}
                </div>
              </section>
            )}
            <section className="c-block c-soft c-light-panel relative overflow-hidden">
              <img src="/pi_alpha.png" alt="" aria-hidden="true" className="c-pi-watermark" />
              <div className="c-wrap relative z-10">{renderFullBleedOrPanel()}</div>
            </section>
          </div>
        )}
      </main>

      <ConstantFooter
        onNavigate={(panel) => navigate(panel)}
        onOpenAuth={() => setIsAuthModalOpen(true)}
      />

      <FloatingCart onNavigate={(panel) => navigate(panel as PanelType)} />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <CartProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </CartProvider>
  );
};

export default App;
