import { useState, useEffect, useCallback } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Award,
  Check,
  Download,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  ProjectItem,
  STACK_CATEGORIES,
  TECH_STACK,
} from './data/portfolioData';
import { GitHubMark, LinkedInMark, TechIcon } from './components/TechIcon';
import { PROJECT_THEMES, ProjectWorkbench } from './components/ProjectWorkbench';
import { ExperienceSection } from './components/ExperienceSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ResumeModal } from './components/ResumeModal';
import { TurnstileWidget } from './components/TurnstileWidget';

const NAV_LINKS = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

type SectionId = 'hero' | (typeof NAV_LINKS)[number]['id'];
type ViewMode = 'home' | (typeof NAV_LINKS)[number]['id'];

const VIEW_ROUTES: Record<ViewMode, string> = {
  home: '/',
  projects: '/projects',
  about: '/about',
  experience: '/experience',
  contact: '/contact',
};

function pathToView(pathname: string): ViewMode {
  const clean = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  switch (clean) {
    case '/projects':
      return 'projects';
    case '/about':
      return 'about';
    case '/experience':
      return 'experience';
    case '/contact':
      return 'contact';
    default:
      return 'home';
  }
}

function getSafeContactEndpoint(): string | null {
  const raw = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

const TURNSTILE_SITE_KEY =
  (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined)?.trim() || '';

const SURFACE_STACK_NAMES = [
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Tailwind CSS',
  'Node.js',
  'Python',
  'FastAPI',
  'PostgreSQL',
  'Vercel',
] as const;

const SURFACE_STACK = SURFACE_STACK_NAMES.map((name) =>
  TECH_STACK.find((item) => item.name.toLowerCase() === name.toLowerCase())
).filter((item): item is (typeof TECH_STACK)[number] => Boolean(item));

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem('portfolio-theme');
      if (saved === 'light') return false;
      if (saved === 'dark') return true;
    } catch {
      // Ignore storage access errors in restricted/private contexts
    }
    return true;
  });
  const [activeView, setActiveView] = useState<ViewMode>(() => {
    try {
      return pathToView(window.location.pathname);
    } catch {
      return 'home';
    }
  });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>(() => {
    try {
      const initial = pathToView(window.location.pathname);
      return initial === 'home' ? 'hero' : initial;
    } catch {
      return 'hero';
    }
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECTS[0]?.id ?? 'ovalens');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
    turnstile?: string;
    submit?: string;
  }>({});
  const [formSubmitted, setFormSubmitted] = useState<'sent' | 'local' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileReset, setTurnstileReset] = useState(0);

  const handleTurnstileVerify = useCallback((token: string) => {
    setTurnstileToken(token);
    setFormErrors((prev) => ({ ...prev, turnstile: undefined }));
  }, []);

  const handleTurnstileExpire = useCallback(() => {
    setTurnstileToken('');
  }, []);

  const pushViewUrl = (view: ViewMode) => {
    try {
      const nextPath = VIEW_ROUTES[view];
      if (window.location.pathname !== nextPath || window.location.hash) {
        window.history.pushState({ view }, '', nextPath);
      }
    } catch {
      // Ignore history API restrictions
    }
  };

  useEffect(() => {
    const onPopState = () => {
      const nextView = pathToView(window.location.pathname);
      setMobileNavOpen(false);
      setActiveView(nextView);
      setActiveSection(nextView === 'home' ? 'hero' : nextView);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openView = (view: ViewMode) => {
    window.scrollTo(0, 0);
    setMobileNavOpen(false);
    pushViewUrl(view);
    setActiveView(view);
    setActiveSection(view === 'home' ? 'hero' : view);
  };

  const scrollToHomeSection = (
    sectionId: 'hero' | 'projects' | 'about' | 'experience' | 'contact',
    instant = false
  ) => {
    setMobileNavOpen(false);
    pushViewUrl('home');
    const go = () => {
      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: instant ? 'auto' : 'smooth' });
        setActiveSection('hero');
      } else {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: instant ? 'auto' : 'smooth' });
        }
        setActiveSection(sectionId);
      }
    };
    if (activeView !== 'home') {
      setActiveView('home');
      window.requestAnimationFrame(() => window.requestAnimationFrame(go));
      return;
    }
    go();
  };

  const handleBackToMain = () => {
    if (activeView === 'contact') {
      scrollToHomeSection('hero', true);
    } else if (activeView !== 'home') {
      scrollToHomeSection(activeView, true);
    } else {
      scrollToHomeSection('hero', true);
    }
  };

  const scrollToProjectsOnHome = (projectId?: string) => {
    if (projectId) {
      setSelectedProjectId(projectId);
    }
    scrollToHomeSection('projects');
  };

  useEffect(() => {
    document.title = `${PROFILE.name} — Software Developer Portfolio`;
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#09090b' : '#ffffff');
    }
    try {
      window.localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors in restricted/private contexts
    }
  }, [isDark]);

  const toggleTheme = () => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (
      typeof doc.startViewTransition === 'function' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      doc.startViewTransition(() => setIsDark((prev) => !prev));
      return;
    }

    const root = document.documentElement;
    root.classList.add('no-transitions');
    setIsDark((prev) => !prev);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        root.classList.remove('no-transitions');
      });
    });
  };

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0
      );

      if (activeView !== 'home') {
        setActiveSection(activeView);
        return;
      }

      const headerHeight = 64;
      const vh = window.innerHeight;

      if (window.scrollY < 80) {
        setActiveSection('hero');
        return;
      }

      if (vh + window.scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveSection('contact');
        return;
      }

      // Pick whichever section occupies the largest visible vertical slice of the viewport
      let bestId: SectionId = 'hero';
      let bestVisible = 0;

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const visibleTop = Math.max(rect.top, headerHeight);
        const visibleBottom = Math.min(rect.bottom, vh);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);
        if (visibleHeight > bestVisible) {
          bestVisible = visibleHeight;
          bestId = link.id;
        }
      }

      setActiveSection(bestId);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [activeView]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const errors: {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
      turnstile?: string;
      submit?: string;
    } = {};

    const trimmedName = contactName.trim();
    const trimmedEmail = contactEmail.trim();
    const trimmedSubject = contactSubject.trim();
    const trimmedMessage = contactMessage.trim();

    if (!trimmedName) {
      errors.name = 'Please enter your name.';
    } else if (trimmedName.length < 2) {
      errors.name = 'Name must be at least 2 characters.';
    }

    if (!trimmedEmail) {
      errors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!trimmedSubject) {
      errors.subject = 'Please enter a subject.';
    } else if (trimmedSubject.length < 3) {
      errors.subject = 'Subject must be at least 3 characters.';
    }

    if (!trimmedMessage) {
      errors.message = 'Please enter your message.';
    } else if (trimmedMessage.length < 10) {
      errors.message = 'Message must be at least 10 characters.';
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      errors.turnstile = 'Please complete the human verification check.';
    }

    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      setFormSubmitted(null);
      return;
    }

    const endpoint = getSafeContactEndpoint();
    if (!endpoint) {
      setFormSubmitted('local');
      setContactName('');
      setContactEmail('');
      setContactSubject('');
      setContactMessage('');
      setTurnstileToken('');
      setTurnstileReset((n) => n + 1);
      return;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);
    setIsSubmitting(true);
    setFormSubmitted(null);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          _replyto: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          ...(turnstileToken ? { 'cf-turnstile-response': turnstileToken } : {}),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let serverDetail = '';
        try {
          const data = (await response.json()) as { error?: string };
          if (typeof data?.error === 'string' && data.error.trim()) {
            serverDetail = ` — ${data.error.trim()}`;
          }
        } catch {
          // Ignore non-JSON error bodies
        }
        throw new Error(`HTTP ${response.status}${serverDetail}`);
      }

      setFormSubmitted('sent');
      setContactName('');
      setContactEmail('');
      setContactSubject('');
      setContactMessage('');
      setTurnstileToken('');
      setTurnstileReset((n) => n + 1);
    } catch (err) {
      const detail = err instanceof Error && err.message.startsWith('HTTP ')
        ? ` (${err.message})`
        : '';
      setFormErrors({
        submit: `Unable to send right now${detail}. Please try again shortly or reach out via the Email link below.`,
      });
      setTurnstileToken('');
      setTurnstileReset((n) => n + 1);
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`;

  return (
    <div className="min-h-screen overflow-x-clip bg-bg-primary text-ink-primary transition-colors duration-150">
      {/* 1. MINIMAL TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 relative bg-bg-primary/95 backdrop-blur-xs border-b border-line">
        <div className="max-w-[1120px] mx-auto h-14 sm:h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          {/* Left: Monospace Handle (Home) or Back to Main Page (Module Pages — always visible, zero overlap) */}
          {activeView === 'home' ? (
            <button
              type="button"
              onClick={() => openView('home')}
              className="shrink-0 whitespace-nowrap justify-self-start inline-flex items-center font-mono text-sm font-semibold tracking-tight text-ink-primary cursor-pointer"
            >
              <span>{PROFILE.handle}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleBackToMain}
              aria-label="Back to Main Page"
              className="group shrink-0 whitespace-nowrap justify-self-start inline-flex items-center gap-1.5 font-mono text-xs sm:text-[13px] font-medium text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span className="hidden sm:inline">Back to Main Page</span>
              <span className="sm:hidden">Back</span>
            </button>
          )}

          {/* Center: Clean Text Links opening independent module pages */}
          <nav aria-label="Primary Navigation" className="hidden md:flex justify-self-center items-center gap-4 lg:gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => openView(link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative text-sm transition-colors py-1 cursor-pointer ${
                    isActive
                      ? 'text-ink-primary font-medium'
                      : 'text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-ink-primary"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Theme toggle + Mobile menu */}
          <div className="shrink-0 justify-self-end flex items-center gap-1">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-11 h-11 md:w-9 md:h-9 shrink-0 rounded-lg hover:bg-bg-surface text-ink-primary flex items-center justify-center transition-[background-color,transform] duration-150 ease-out active:scale-[0.96] cursor-pointer"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
            >
              {isDark ? (
                <Sun className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <Moon className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              className="md:hidden w-11 h-11 shrink-0 rounded-lg hover:bg-bg-surface text-ink-primary flex items-center justify-center transition-[background-color,transform] duration-150 ease-out active:scale-[0.95] cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileNavOpen}
            >
              <span
                className={`inline-flex transition-transform duration-200 ease-out ${
                  mobileNavOpen ? 'rotate-90' : 'rotate-0'
                }`}
              >
                {mobileNavOpen ? (
                  <X className="w-4 h-4" strokeWidth={1.9} />
                ) : (
                  <Menu className="w-4 h-4" strokeWidth={1.9} />
                )}
              </span>
            </button>
          </div>
        </div>

        {/* Floating overlay mobile menu (never pushes hero image down) */}
        <nav
          aria-label="Mobile Navigation"
          aria-hidden={!mobileNavOpen}
          className={`md:hidden absolute top-full left-0 right-0 z-40 border-b border-line bg-bg-primary/95 backdrop-blur-md shadow-xl shadow-black/20 dark:shadow-black/50 px-4 sm:px-6 py-3 space-y-1 origin-top transition-[opacity,transform] duration-200 ease-out ${
            mobileNavOpen
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-2 pointer-events-none'
          }`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                tabIndex={mobileNavOpen ? 0 : -1}
                onClick={() => openView(link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full min-h-[44px] flex items-center justify-between py-2.5 text-sm border-b border-line/70 last:border-b-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-ink-primary font-medium'
                    : 'text-ink-secondary hover:text-ink-primary'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    Active
                  </span>
                )}
              </button>
            );
          })}
        </nav>
        {/* Complementary Scroll Progress Hairline */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] bg-ink-primary/80 transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />
      </header>

      {/* Click-outside dimmed backdrop (sibling of header so fixed spans full viewport) */}
      <div
        onClick={() => setMobileNavOpen(false)}
        aria-hidden="true"
        className={`md:hidden fixed inset-x-0 top-14 sm:top-16 bottom-0 z-30 bg-black/40 backdrop-blur-[2px] transition-opacity duration-250 ease-out ${
          mobileNavOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      <main key={activeView} className="nav-view-enter">
        {/* 2. HERO (MAIN SCROLLABLE PAGE ONLY — EXACT svh VIEWPORT LOCK) */}
        {activeView === 'home' && (
        <section
          style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}
          className="relative px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8 lg:pt-10 min-h-[calc(100svh-64px)] flex flex-col justify-between overflow-hidden"
        >
          <div className="hidden md:block" aria-hidden="true" />
          <div className="max-w-[1080px] w-full mx-auto flex flex-col md:flex-row items-center justify-center gap-5 sm:gap-8 md:gap-12 lg:gap-16 my-auto">
            {/* Portrait First in DOM (Top on Phone, Left on Tablet/Web) */}
            <aside
              aria-label="Olsen Nathaniel Cafino Portrait"
              className="shrink-0 flex justify-center"
            >
              <div
                className="hero-portrait-enter relative flex items-end justify-center overflow-hidden"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                }}
              >
                <img
                  src={PROFILE.portraitUrl}
                  alt="Olsen Nathaniel Cafino — Software Developer"
                  width={360}
                  height={450}
                  decoding="async"
                  fetchPriority="high"
                  className="portrait-hq relative z-10 h-[clamp(220px,34svh,300px)] sm:h-[375px] md:h-[388px] lg:h-[450px] w-auto object-contain object-bottom select-none"
                />
              </div>
            </aside>

            {/* Info Below on Phone, Right on Tablet/Web */}
            <div className="hero-content-enter flex flex-col items-center text-center md:items-start md:text-left space-y-3.5 sm:space-y-5 min-w-0">
              {/* Locked-Height Status Pill (zero layout shift or awkward wrap on mobile) */}
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-line bg-bg-surface/80 max-w-full min-h-[32px]">
                <span className="font-mono text-[10px] sm:text-[11px] leading-tight tracking-wider uppercase text-ink-secondary">
                  {PROFILE.status}
                </span>
              </div>

              <h1 className="text-[clamp(1.75rem,6.4vw,2.75rem)] md:text-[clamp(2.15rem,3.6vw,3.3rem)] font-bold tracking-[-0.04em] leading-[1.06] text-ink-primary md:whitespace-nowrap">
                {PROFILE.name}
              </h1>

              {/* Concise Engineering Overview */}
              <p className="text-[14px] sm:text-[17px] text-ink-secondary leading-[1.58] max-w-[500px]">
                {PROFILE.overview}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="pt-1 w-full sm:w-auto flex flex-wrap items-center justify-center md:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => scrollToProjectsOnHome()}
                  className="flex-1 sm:flex-initial justify-center inline-flex items-center h-11 px-6 rounded-xl bg-cta-bg hover:bg-cta-hover text-cta-text text-sm font-semibold transition-[transform,background-color] duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap cursor-pointer"
                >
                  View Projects
                </button>

                <button
                  type="button"
                  onClick={() => scrollToHomeSection('contact')}
                  className="flex-1 sm:flex-initial justify-center inline-flex items-center h-11 px-6 rounded-xl bg-bg-primary/60 hover:bg-bg-surface border border-line text-ink-primary text-sm font-medium transition-[transform,background-color,border-color] duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap cursor-pointer"
                >
                  Get in Touch
                </button>
              </div>
            </div>
          </div>

          {/* Centered Circular Scroll-Down Indicator */}
          <div className="pt-3 flex justify-center">
            <button
              type="button"
              onClick={() => scrollToProjectsOnHome()}
              aria-label="Scroll to Projects section"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-line-strong/30 bg-bg-primary hover:bg-bg-subtle text-ink-primary shadow-md hover:shadow-lg transition-[transform,background-color,border-color] duration-150 ease-out hover:translate-y-0.5 active:scale-[0.96] cursor-pointer"
            >
              <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
            </button>
          </div>
        </section>
        )}

        {/* 3. FEATURED PROJECTS WORKBENCH (SEAMLESS TOP-DOWN GRADIENT BLEND) */}
        {(activeView === 'home' || activeView === 'projects') && (
        <section
          id="projects"
          style={{
            backgroundImage: `linear-gradient(180deg, var(--bg-primary) 0%, ${(PROJECT_THEMES[selectedProjectId] ?? PROJECT_THEMES.ovalens).sectionBg} 18%, ${(PROJECT_THEMES[selectedProjectId] ?? PROJECT_THEMES.ovalens).sectionBg} 82%, var(--bg-primary) 100%), radial-gradient(ellipse 65% 55% at 15% 15%, ${(PROJECT_THEMES[selectedProjectId] ?? PROJECT_THEMES.ovalens).glowBg}, transparent 70%)`,
          }}
          className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 min-h-[calc(100svh-4rem)] flex flex-col justify-center border-b border-line/60 scroll-mt-16 transition-[background-color,border-color] duration-200"
        >
          <div className="max-w-[1200px] w-full mx-auto space-y-4 sm:space-y-5">
            <div className="space-y-1.5 text-center lg:text-left">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-ink-primary">
                Selected Works
              </h2>
              <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-ink-secondary max-w-3xl mx-auto lg:mx-0">
                Collaborative builds designed to solve real-world challenges - allowing me to step up, deliver practical impact for our beneficiaries, and grow alongside my team.
              </p>
            </div>

            <ProjectWorkbench
              projects={PROJECTS}
              selectedProjectId={selectedProjectId}
              onProjectChange={setSelectedProjectId}
              onOpenCaseStudy={setSelectedCaseStudy}
            />
          </div>
        </section>
        )}

        {/* 4A. JUST THE SURFACE (HOME SCROLL OVERVIEW) */}
        {activeView === 'home' && (
        <section
          id="about"
          className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 min-h-[calc(100svh-4rem)] flex flex-col justify-center border-b border-line scroll-mt-16"
        >
          <div className="max-w-[1100px] w-full mx-auto text-center space-y-7 sm:space-y-8">
            <div className="space-y-3 max-w-2xl mx-auto">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-ink-primary">
                Just the Surface
              </h2>
              <p className="font-display text-[15px] sm:text-[17px] leading-[1.7] text-ink-secondary">
                I&rsquo;m Olsen, an IT student at Foundation University. I got into tech because I love building things that actually solve real problems on the ground.
              </p>
            </div>

            {/* One-liner Awards Strip */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 font-mono text-[11px] font-medium text-amber-600 dark:text-amber-300">
                <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>President Awardee</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-blue-500/40 bg-blue-500/10 font-mono text-[11px] font-medium text-blue-600 dark:text-blue-300">
                <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Dean&rsquo;s Awardee</span>
              </span>
            </div>

            {/* Interactive Focus Area Links (jump directly to matching project tab) */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              {[
                { label: 'Applied AI & Computer Vision', projectId: 'ovalens' },
                { label: 'Desktop & Election Systems', projectId: 'quorum' },
                { label: 'IoT & Hardware Integration', projectId: 'ovalens' },
              ].map((focus) => (
                <button
                  key={focus.label}
                  type="button"
                  onClick={() => scrollToProjectsOnHome(focus.projectId)}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/8 hover:bg-emerald-500/16 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300 transition-[transform,background-color,border-color] duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                >
                  <span>{focus.label}</span>
                  <ArrowUpRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>

            {/* Featured Tech Stacks */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 max-w-3xl mx-auto">
              {SURFACE_STACK.map((item) => (
                <div
                  key={item.id}
                  className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-line bg-bg-primary/80 transition-[transform,border-color] duration-150 ease-out hover:-translate-y-0.5 cursor-default select-none"
                >
                  <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:scale-110">
                    <TechIcon icon={item.icon} colored className="w-4 h-4 shrink-0" />
                  </span>
                  <span className="font-sans text-xs sm:text-[13px] font-medium text-ink-primary whitespace-nowrap">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>

            {/* More to me Button -> Independent About Page */}
            <div>
              <button
                type="button"
                onClick={() => openView('about')}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cta-bg hover:bg-cta-hover text-cta-text font-display text-xs sm:text-sm font-semibold transition-[transform,background-color] duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                <span>More to me</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
        )}

        {/* 4B. FULL ABOUT ME & TECHNICAL STACK MATRIX (INDEPENDENT MODULE PAGE) */}
        {activeView === 'about' && (
        <section id="about" className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 min-h-[calc(100svh-4rem)] flex flex-col justify-center border-b border-line scroll-mt-16">
          <div className="max-w-[1200px] w-full mx-auto space-y-10 lg:space-y-12">
            {/* Section Header (Centered on Mobile, Right-aligned on Desktop opposite Selected Works) */}
            <div className="space-y-1.5 text-center flex flex-col items-center lg:text-right lg:items-end">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-ink-primary">
                About Me
              </h2>
              <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-ink-secondary max-w-3xl">
                {PROFILE.name} · {PROFILE.age} Years Old · Mandaue City, Cebu &amp; Negros Oriental
              </p>
            </div>

            {/* What I Do */}
            <div className="space-y-2.5 max-w-3xl mx-auto text-center lg:ml-auto lg:mr-0 lg:text-right">
              <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-ink-muted">
                What I Do
              </div>
              <p className="font-display text-[15px] sm:text-base font-normal leading-[1.7] text-ink-primary">
                I&apos;m a Software Developer who loves turning everyday problems into practical software - whether that&apos;s a web or mobile app, an AI-powered tool, or a system connected to real hardware. I focus on building things that actually help the people using them, starting with the problem itself and improving through hands-on testing.
              </p>
            </div>

            {/* How I Handle Work */}
            <div className="space-y-4 pt-2">
              <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-ink-muted text-center lg:text-right">
                How I Handle Work
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 lg:gap-4">
                {[
                  {
                    num: '01',
                    title: 'Problem & Scope Obsessed',
                    body: 'I like to really understand the problem first - asking questions, talking to the people who will use it, and getting clear on what actually needs to be built before I start coding.',
                  },
                  {
                    num: '02',
                    title: 'Progress Through Iteration',
                    body: "I don't expect the first version to be perfect. I test early, fix what breaks, learn from what didn't work, and keep improving until it feels right.",
                  },
                  {
                    num: '03',
                    title: 'Growth at Every Level',
                    body: 'I treat every task - big or small, even simple fixes - as a real chance to practice, learn something new, and get better at what I do.',
                  },
                  {
                    num: '04',
                    title: 'Real-World Possibilities',
                    body: "I think about what's actually possible based on real problems and hands-on testing, focusing on building things that are genuinely useful and dependable.",
                  },
                ].map((phase) => (
                  <div
                    key={phase.num}
                    className="rounded-xl border border-line bg-bg-primary/80 p-5 space-y-2.5 transition-[transform,border-color] duration-150 ease-out hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-md bg-bg-subtle text-ink-secondary">
                        {phase.num}
                      </span>
                      <h3 className="font-display text-sm font-semibold tracking-[-0.01em] text-ink-primary">
                        {phase.title}
                      </h3>
                    </div>
                    <p className="font-display text-xs sm:text-[13px] font-normal text-ink-secondary leading-[1.65]">
                      {phase.body}
                    </p>
                  </div>
                ))}
              </div>

              <blockquote className="max-w-3xl mx-auto lg:ml-auto lg:mr-0 pt-2 text-center lg:text-right font-display text-xs sm:text-[13.5px] italic text-ink-secondary leading-[1.7]">
                &ldquo;Driven by deep curiosity and purpose, I focus on mastering the craft of software development not just for the technical challenge, but to build solutions that genuinely improve how people work and live.&rdquo;
              </blockquote>
            </div>

            {/* Technical Stack Matrix (Current Stack Design Integrated) */}
            <div className="space-y-6 pt-2">
              <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-ink-muted text-center lg:text-right">
                Technical Stack Matrix
              </div>

              {/* Equal-Width Category Blocks with Centered Bottom Row */}
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-10">
                {STACK_CATEGORIES.filter((category) => category !== 'All').map((category) => {
                  const items = TECH_STACK.filter((item) => item.category === category);
                  return (
                    <div
                      key={category}
                      className="w-full md:w-[calc(50%-1rem)] lg:w-[calc((100%-4rem)/3)] space-y-3.5"
                    >
                      <h4 className="font-display text-sm font-semibold tracking-tight text-ink-primary text-center lg:text-left">
                        {category}
                      </h4>

                      <div className="grid grid-cols-2 min-[400px]:grid-cols-3 gap-2">
                        {items.map((item) => (
                          <div
                            key={item.id}
                            title={item.name}
                            className="group min-h-[44px] flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-line bg-bg-primary transition-[transform,border-color] duration-150 ease-out hover:-translate-y-0.5 cursor-default select-none min-w-0"
                          >
                            <span className="inline-flex shrink-0 transition-transform duration-200 ease-out group-hover:scale-115 group-hover:-rotate-6">
                              <TechIcon icon={item.icon} colored className="w-3.5 h-3.5 shrink-0" />
                            </span>
                            <span className="font-sans text-[11px] font-medium leading-[1.15] tracking-[-0.015em] text-ink-primary break-words transition-transform duration-200 ease-out group-hover:translate-x-0.5">
                              {item.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
        )}

        {/* 5. EXPERIENCES & FIELD EVENTS (PREVIEW ON HOME, FULL MODULE PAGE WHEN OPENED) */}
        {activeView === 'home' && (
          <ExperienceSection
            previewOnly
            onViewMore={() => openView('experience')}
          />
        )}
        {activeView === 'experience' && <ExperienceSection />}

        {/* 6. CONTACT & CV SECTION (HOME SCROLL + INDEPENDENT MODULE PAGE) */}
        {(activeView === 'home' || activeView === 'contact') && (
        <section
          id="contact"
          className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 min-h-[calc(100svh-4rem)] flex flex-col justify-center bg-bg-surface/60 border-b border-line scroll-mt-16"
        >
          <div className="max-w-[1200px] w-full mx-auto space-y-8 sm:space-y-10">
            {/* Centered Header */}
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-line bg-bg-primary/90 font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                <span>Connect &amp; Collaborate</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-ink-primary">
                Contact &amp; CV
              </h2>
              <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
                Have an idea you want built right? Let&apos;s turn it into fast, reliable software - OJT ready and open for freelance builds, collaborations, or software developer roles.
              </p>
            </div>

            {/* 2-Column Balanced Grid: CV (LEFT on Web, BOTTOM on Mobile) & FORM (RIGHT on Web, TOP on Mobile) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
              {/* Curriculum Vitae Card */}
              <div className="order-2 lg:order-1 lg:col-span-6 rounded-2xl border border-line bg-bg-primary p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-center sm:text-left">
                  <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-ink-primary">
                    Curriculum Vitae
                  </h3>

                  <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
                    <a
                      href={PROFILE.resumePdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-initial justify-center inline-flex items-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-xl bg-cta-bg hover:bg-cta-hover text-cta-text font-mono text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Preview CV</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={PROFILE.resumePdfUrl}
                      download="Olsen_Nathaniel_Cafino_CV.pdf"
                      className="flex-1 sm:flex-initial justify-center inline-flex items-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-xl border border-line bg-bg-surface hover:bg-bg-subtle font-mono text-xs font-medium text-ink-primary transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>

                {/* Live Embedded PDF Preview (Desktop only for cleaner mobile UX) */}
                <div className="hidden lg:block flex-1 min-h-[360px] rounded-xl border border-line bg-bg-surface overflow-hidden">
                  <iframe
                    src={`${PROFILE.resumePdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                    title="Olsen Nathaniel Cafino CV Preview"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full min-h-[360px] border-0 bg-white"
                  />
                </div>

                {/* Centered Colored Social & Email Links */}
                <div className="pt-1 flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-ink-secondary">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 hover:text-ink-primary transition-colors"
                  >
                    <LinkedInMark className="w-4 h-4 text-[#0A66C2] transition-transform duration-200 group-hover:scale-110" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 hover:text-ink-primary transition-colors"
                  >
                    <GitHubMark className="w-4 h-4 text-ink-primary transition-transform duration-200 group-hover:scale-110" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 hover:text-ink-primary transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#EA4335] transition-transform duration-200 group-hover:scale-110" />
                    <span>Email</span>
                  </a>
                </div>
              </div>

              {/* Send a Message Card */}
              <form
                onSubmit={handleSendMessage}
                noValidate
                className="order-1 lg:order-2 lg:col-span-6 rounded-2xl border border-line bg-bg-primary p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm"
              >
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-ink-primary">
                      Send a Message
                    </h3>
                    <p className="font-sans text-xs sm:text-[13px] text-ink-secondary">
                      Have a project, collaboration, or opportunity? Drop me a line directly.
                    </p>
                  </div>

                  {formErrors.submit && (
                    <div
                      role="alert"
                      className="px-3.5 py-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 text-rose-500 font-sans text-xs sm:text-[13px]"
                    >
                      {formErrors.submit}
                    </div>
                  )}

                  {formSubmitted && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-sans text-xs sm:text-[13px]"
                    >
                      <Check className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        {formSubmitted === 'sent'
                          ? "Message sent! Thanks for reaching out — I'll get back to you soon."
                          : 'Message validated locally (no email endpoint configured yet).'}
                      </span>
                    </div>
                  )}

                  <div className="space-y-2.5">
                    <div className="space-y-1">
                      <label htmlFor="contact-name" className="block font-sans text-xs font-medium text-ink-primary">
                        Your Name <span className="text-rose-500" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        aria-invalid={Boolean(formErrors.name)}
                        aria-describedby={formErrors.name ? 'contact-name-error' : undefined}
                        value={contactName}
                        onChange={(e) => {
                          setContactName(e.target.value);
                          if (formErrors.name) setFormErrors((prev) => ({ ...prev, name: undefined }));
                          if (formSubmitted) setFormSubmitted(null);
                        }}
                        className={`w-full h-10 px-3.5 rounded-xl border bg-bg-surface/80 font-sans text-sm text-ink-primary focus:outline-none transition-colors ${
                          formErrors.name
                            ? 'border-rose-500/80 focus:border-rose-500'
                            : 'border-line focus:border-emerald-500/60'
                        }`}
                      />
                      {formErrors.name && (
                        <p id="contact-name-error" role="alert" className="font-sans text-[11px] text-rose-500">
                          {formErrors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="contact-email" className="block font-sans text-xs font-medium text-ink-primary">
                        Your Email <span className="text-rose-500" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        aria-invalid={Boolean(formErrors.email)}
                        aria-describedby={formErrors.email ? 'contact-email-error' : undefined}
                        value={contactEmail}
                        onChange={(e) => {
                          setContactEmail(e.target.value);
                          if (formErrors.email) setFormErrors((prev) => ({ ...prev, email: undefined }));
                          if (formSubmitted) setFormSubmitted(null);
                        }}
                        className={`w-full h-10 px-3.5 rounded-xl border bg-bg-surface/80 font-sans text-sm text-ink-primary focus:outline-none transition-colors ${
                          formErrors.email
                            ? 'border-rose-500/80 focus:border-rose-500'
                            : 'border-line focus:border-emerald-500/60'
                        }`}
                      />
                      {formErrors.email && (
                        <p id="contact-email-error" role="alert" className="font-sans text-[11px] text-rose-500">
                          {formErrors.email}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="contact-subject" className="block font-sans text-xs font-medium text-ink-primary">
                        Subject <span className="text-rose-500" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        aria-invalid={Boolean(formErrors.subject)}
                        aria-describedby={formErrors.subject ? 'contact-subject-error' : undefined}
                        value={contactSubject}
                        onChange={(e) => {
                          setContactSubject(e.target.value);
                          if (formErrors.subject) setFormErrors((prev) => ({ ...prev, subject: undefined }));
                          if (formSubmitted) setFormSubmitted(null);
                        }}
                        className={`w-full h-10 px-3.5 rounded-xl border bg-bg-surface/80 font-sans text-sm text-ink-primary focus:outline-none transition-colors ${
                          formErrors.subject
                            ? 'border-rose-500/80 focus:border-rose-500'
                            : 'border-line focus:border-emerald-500/60'
                        }`}
                      />
                      {formErrors.subject && (
                        <p id="contact-subject-error" role="alert" className="font-sans text-[11px] text-rose-500">
                          {formErrors.subject}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="contact-message" className="block font-sans text-xs font-medium text-ink-primary">
                        Message <span className="text-rose-500" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        aria-invalid={Boolean(formErrors.message)}
                        aria-describedby={formErrors.message ? 'contact-message-error' : undefined}
                        value={contactMessage}
                        onChange={(e) => {
                          setContactMessage(e.target.value);
                          if (formErrors.message) setFormErrors((prev) => ({ ...prev, message: undefined }));
                          if (formSubmitted) setFormSubmitted(null);
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-xl border bg-bg-surface/80 font-sans text-sm text-ink-primary focus:outline-none transition-colors resize-none ${
                          formErrors.message
                            ? 'border-rose-500/80 focus:border-rose-500'
                            : 'border-line focus:border-emerald-500/60'
                        }`}
                      />
                      {formErrors.message && (
                        <p id="contact-message-error" role="alert" className="font-sans text-[11px] text-rose-500">
                          {formErrors.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  {TURNSTILE_SITE_KEY ? (
                    <TurnstileWidget
                      siteKey={TURNSTILE_SITE_KEY}
                      isDark={isDark}
                      resetSignal={turnstileReset}
                      onVerify={handleTurnstileVerify}
                      onExpire={handleTurnstileExpire}
                    />
                  ) : (
                    <div className="w-full max-w-[300px] h-[65px] rounded-xl border border-line bg-bg-surface/80 px-3.5 flex items-center justify-between gap-3 select-none">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-5 h-5 rounded border border-line-strong/30 bg-bg-primary shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-sans text-xs font-medium text-ink-secondary truncate">
                          Verify you are human
                        </span>
                      </div>
                      <div className="text-right shrink-0 leading-tight">
                        <div className="font-display text-[10px] font-semibold tracking-tight text-ink-primary">
                          CLOUDFLARE
                        </div>
                        <div className="font-mono text-[9px] text-ink-muted">
                          Turnstile
                        </div>
                      </div>
                    </div>
                  )}
                  {formErrors.turnstile && (
                    <p role="alert" className="font-sans text-[11px] text-rose-500">
                      {formErrors.turnstile}
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-mono text-xs font-semibold transition-[transform,background-color,opacity] duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                    <Check className="w-3 h-3" />
                    <span>Form ready</span>
                  </span>
                </div>
              </form>
            </div>
          </div>
        </section>
        )}
      </main>

      {/* MINIMAL COLOPHON FOOTER */}
      <footer className="px-4 sm:px-6 lg:px-8 py-8 bg-bg-primary">
        <div className="max-w-[1120px] mx-auto text-center">
          <div className="font-mono text-xs text-ink-muted">
            © {new Date().getFullYear()} {PROFILE.name}
          </div>
        </div>
      </footer>

      {/* Case Study Drawer Modal */}
      <CaseStudyModal
        project={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onSelectProject={(project) => setSelectedCaseStudy(project)}
        allProjects={PROJECTS}
      />

      {/* Resume / CV Sheet Modal */}
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
