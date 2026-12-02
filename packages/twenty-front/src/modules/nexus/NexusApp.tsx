import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { InteractiveCrmPreview } from './components/InteractiveCrmPreview';
import { FeatureBento } from './components/FeatureBento';
import { WorkflowSection } from './components/WorkflowSection';
import { McpAiSection } from './components/McpAiSection';
import { ComparisonTable } from './components/ComparisonTable';
import { SelfHostDocker } from './components/SelfHostDocker';
import { Pricing } from './components/Pricing';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';

import { DocsPage } from './components/pages/DocsPage';
import { ChangelogPage } from './components/pages/ChangelogPage';
import { StatusPage } from './components/pages/StatusPage';
import { LegalPage } from './components/pages/LegalPage';

export type AppView =
  | 'home'
  | 'workspace'
  | 'login'
  | 'docs'
  | 'changelog'
  | 'status'
  | 'legal';

type AuthMode = 'login' | 'register';
const getAuthUrl = (mode: AuthMode) => {
  return `http://app.localhost:3001/welcome?nexusMode=${mode}`;
};

const openAuth = (mode: AuthMode) => {
  window.location.assign(getAuthUrl(mode));
};

export default function App() {
  const [currentView, setCurrentView] =
    useState<AppView>('home');

  const [legalTab, setLegalTab] = useState<
    'license' | 'security' | 'soc2' | 'privacy' | 'terms'
  >('license');

  const [isCommandOpen, setIsCommandOpen] =
    useState(false);

  const [isDark, setIsDark] = useState(
    () => localStorage.getItem('nexus_theme') === 'dark',
  );

  const toggleTheme = () => {
    setIsDark((current) => {
      const next = !current;

      localStorage.setItem(
        'nexus_theme',
        next ? 'dark' : 'light',
      );

      return next;
    });
  };

  // Handle legacy authentication URLs.

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');

      if (hash === 'login' || hash === 'workspace') {
        window.location.replace(getAuthUrl('login'));
        return;
      }

      if (hash === 'signup' || hash === 'register') {
        window.location.replace(getAuthUrl('register'));
        return;
      }

      if (
        ['docs', 'changelog', 'status', 'legal'].includes(hash)
      ) {
        setCurrentView(hash as AppView);
      } else {
        setCurrentView('home');
      }
    };

    window.addEventListener(
      'hashchange',
      handleHashChange,
    );

    handleHashChange();

    return () =>
      window.removeEventListener(
        'hashchange',
        handleHashChange,
      );
  }, []);

  // Global keyboard shortcut.

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () =>
      window.removeEventListener(
        'keydown',
        handleKeyDown,
      );
  }, []);

  // Main navigation.

  const navigateTo = (view: AppView, extra?: string) => {
    if (view === 'login' || view === 'workspace') {
      openAuth('login');
      return;
    }

    if (extra && view === 'legal') {
      setLegalTab(extra as typeof legalTab);
    }

    setCurrentView(view);

    window.location.hash =
      view === 'home' ? '' : view;

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const scrollToDemo = () => {
    if (currentView !== 'home') {
      setCurrentView('home');
      window.location.hash = '';

      setTimeout(() => {
        const el = document.getElementById(
          'product-tour',
        );

        el?.scrollIntoView({
          behavior: 'smooth',
        });
      }, 100);
    } else {
      const el = document.getElementById(
        'product-tour',
      );

      el?.scrollIntoView({
        behavior: 'smooth',
      });
    }
  };

  // Pricing buttons open workspace registration.

  const handleSelectPlan = (_plan: string) => {
    openAuth('register');
  };

  const handleCommandAction = (actionType: string) => {
    if (actionType === 'scroll_product') {
      scrollToDemo();
    } else if (actionType === 'open_cmd') {
      setIsCommandOpen(true);
    }
  };

  // Documentation.

  if (currentView === 'docs') {
    return (
      <DocsPage
        onBackToHome={() => navigateTo('home')}
        isDark={isDark}
      />
    );
  }

  // Changelog.

  if (currentView === 'changelog') {
    return (
      <ChangelogPage
        onBackToHome={() => navigateTo('home')}
        isDark={isDark}
      />
    );
  }

  // System status.

  if (currentView === 'status') {
    return (
      <StatusPage
        onBackToHome={() => navigateTo('home')}
        isDark={isDark}
      />
    );
  }

  // Legal and security.

  if (currentView === 'legal') {
    return (
      <LegalPage
        initialTab={legalTab}
        onBackToHome={() => navigateTo('home')}
        isDark={isDark}
      />
    );
  }

  // Nexus marketing website.

  return (
    <div
      className={`min-h-screen font-sans antialiased transition-colors duration-200 ${
        isDark
          ? 'dark bg-[#090a0b] text-[#ededed] selection:bg-white/20 selection:text-white'
          : 'bg-[#faf9f6] text-[#141518] selection:bg-black/10 selection:text-black'
      }`}
    >
      <Navbar
        onOpenDemo={() => openAuth('register')}
        onOpenCommand={() => setIsCommandOpen(true)}
        onNavigate={navigateTo}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero
          onScrollToDemo={scrollToDemo}
          onOpenQuickStart={() => {
            const el = document.getElementById(
              'self-host',
            );

            el?.scrollIntoView({
              behavior: 'smooth',
            });
          }}
        />

        <div id="problem">
          <ProblemSection isDark={isDark} />
        </div>

        <InteractiveCrmPreview
          onOpenCommand={() => setIsCommandOpen(true)}
        />

        <FeatureBento />

        <div id="workflows">
          <WorkflowSection />
        </div>

        <div id="mcp-ai">
          <McpAiSection />
        </div>

        <ComparisonTable />

        <SelfHostDocker />

        <Pricing
          onSelectPlan={handleSelectPlan}
        />

        <Faq />
      </main>

      <Footer
        onNavigate={navigateTo}
      />

      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onSelectAction={handleCommandAction}
      />
    </div>
  );
}
