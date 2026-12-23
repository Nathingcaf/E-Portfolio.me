import { useState, useEffect, useRef } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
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
import { TechIcon } from './components/TechIcon';
import { PROJECT_THEMES, ProjectWorkbench } from './components/ProjectWorkbench';
import { ExperienceSection } from './components/ExperienceSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ResumeModal } from './components/ResumeModal';

const NAV_LINKS = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

type SectionId = 'hero' | (typeof NAV_LINKS)[number]['id'];

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECTS[0]?.id ?? 'ovalens');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const copyTimeoutRef = useRef<number | null>(null);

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
  }, [isDark]);

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0
      );

      if (window.scrollY < 80) {
        setActiveSection('hero');
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveSection('contact');
        return;
      }

      // Track whichever section crosses the upper-third viewport probe line
      const probeY = Math.max(110, Math.min(window.innerHeight * 0.35, 280));
      let current: SectionId = 'hero';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= probeY) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      setEmailCopied(false);
    }
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`;

  return (
    <div className="min-h-screen overflow-x-clip bg-bg-primary text-ink-primary transition-colors duration-150">
      {/* 1. MINIMAL TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 relative bg-bg-primary/95 backdrop-blur-xs border-b border-line">
        <div className="max-w-[1120px] mx-auto h-14 sm:h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          {/* Left: Monospace Handle */}
          <a
            href="#"
            className="shrink-0 whitespace-nowrap justify-self-start inline-flex items-center font-mono text-sm font-semibold tracking-tight text-ink-primary"
          >
            <span>{PROFILE.handle}</span>
          </a>

          {/* Center: Clean Text Links with Active Indicator */}
          <nav aria-label="Primary Navigation" className="hidden md:flex justify-self-center items-center gap-4 lg:gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative text-sm transition-colors py-1 ${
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
                </a>
              );
            })}
          </nav>

          {/* Right: Theme toggle + Mobile menu */}
          <div className="shrink-0 justify-self-end flex items-center gap-1">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              className="w-9 h-9 shrink-0 hover:bg-bg-surface text-ink-primary flex items-center justify-center transition-colors cursor-pointer"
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
              className="md:hidden w-9 h-9 shrink-0 border border-line bg-bg-primary hover:bg-bg-surface text-ink-primary flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileNavOpen}
            >
              {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="md:hidden border-t border-line bg-bg-primary px-4 sm:px-6 py-3 space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileNavOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex items-center justify-between py-2.5 text-sm border-b border-line last:border-b-0 ${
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
                </a>
              );
            })}
          </div>
        )}
        {/* Complementary Scroll Progress Hairline */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] bg-ink-primary/80 transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />
      </header>

      <main>
        {/* 2. DYNAMIC RESPONSIVE HERO: PORTRAIT FIRST ON PHONE, CENTERED SPLIT ON WEB */}
        <section className="relative px-4 sm:px-6 lg:px-8 pt-6 pb-20 sm:py-14 lg:py-16 md:min-h-[calc(100svh-4rem)] flex flex-col justify-center border-b border-line overflow-hidden">
          <div className="max-w-[1080px] w-full mx-auto flex flex-col md:flex-row items-center justify-center gap-7 sm:gap-9 md:gap-12 lg:gap-16">
            {/* Portrait First in DOM (Top on Phone, Left on Tablet/Web) */}
            <aside
              aria-label="Olsen Nathaniel Cafino Portrait"
              className="shrink-0 flex justify-center"
            >
              <div
                className="hero-portrait-enter relative w-[clamp(220px,60vw,280px)] sm:w-[300px] md:w-[310px] lg:w-[360px] aspect-[4/5] overflow-hidden"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                }}
              >
                <img
                  src={PROFILE.portraitUrl}
                  alt="Olsen Nathaniel Cafino — Software Developer"
                  decoding="async"
                  fetchPriority="high"
                  className="portrait-hq relative z-10 h-full w-full object-contain object-bottom select-none"
                />
              </div>
            </aside>

            {/* Info Below on Phone, Right on Tablet/Web */}
            <div className="hero-content-enter flex flex-col items-center text-center md:items-start md:text-left space-y-5 sm:space-y-6 min-w-0">
              {/* Rounded Status Pill */}
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-line bg-bg-surface/80 max-w-full">
                <span className="font-mono text-[10px] sm:text-[11px] leading-snug tracking-wider uppercase text-ink-secondary">
                  {PROFILE.status}
                </span>
              </div>

              <h1 className="text-[clamp(1.85rem,6.6vw,2.75rem)] md:text-[clamp(2.15rem,3.6vw,3.3rem)] font-bold tracking-[-0.04em] leading-[1.06] text-ink-primary md:whitespace-nowrap">
                {PROFILE.name}
              </h1>

              {/* Concise Engineering Overview */}
              <p className="text-[15px] sm:text-[17px] text-ink-secondary leading-[1.6] max-w-[500px]">
                {PROFILE.overview}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="pt-1 w-full sm:w-auto flex flex-wrap items-center justify-center md:justify-start gap-3">
                <a
                  href="#projects"
                  className="flex-1 sm:flex-initial justify-center inline-flex items-center h-11 px-6 rounded-xl bg-cta-bg hover:bg-cta-hover text-cta-text text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  View Projects
                </a>

                <a
                  href="#contact"
                  className="flex-1 sm:flex-initial justify-center inline-flex items-center h-11 px-6 rounded-xl bg-bg-primary/60 hover:bg-bg-surface border border-line text-ink-primary text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Get in Touch
                </a>
              </div>

              {/* Minimal Inline Social Links */}
              <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-3 font-mono text-xs text-ink-secondary">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-ink-primary transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 shrink-0" />
                </a>
                <span className="text-ink-muted/60" aria-hidden="true">·</span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-ink-primary transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          {/* Centered Circular Scroll-Down Indicator */}
          <a
            href="#projects"
            aria-label="Scroll to Projects section"
            className="inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-line-strong/30 bg-bg-primary hover:bg-bg-subtle text-ink-primary shadow-md hover:shadow-lg transition-all duration-200 hover:translate-y-1 absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2"
          >
            <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
          </a>
        </section>

        {/* 3. FEATURED PROJECTS WORKBENCH (OVALENS, KASABOT, KAWAYAN COLLECTIVE) */}
        <section
          id="projects"
          style={{
            backgroundColor: (PROJECT_THEMES[selectedProjectId] ?? PROJECT_THEMES.ovalens).sectionBg,
            backgroundImage: `radial-gradient(ellipse 65% 55% at 15% 15%, ${(PROJECT_THEMES[selectedProjectId] ?? PROJECT_THEMES.ovalens).glowBg}, transparent 70%)`,
          }}
          className="px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-10 lg:min-h-[calc(100svh-4rem)] flex flex-col justify-center border-b border-line scroll-mt-16 transition-colors duration-300"
        >
          <div className="max-w-[1200px] w-full mx-auto space-y-4 sm:space-y-5">
            <div className="space-y-1.5">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-ink-primary">
                Selected Works
              </h2>
              <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-ink-secondary max-w-3xl">
                Collaborative builds designed to solve real-world challenges - allowing me to step up, deliver practical impact for our beneficiaries, and grow alongside my team.
              </p>
            </div>

            <ProjectWorkbench
              projects={PROJECTS}
              onProjectChange={setSelectedProjectId}
              onOpenCaseStudy={setSelectedCaseStudy}
            />
          </div>
        </section>

        {/* 4. ABOUT ME & TECHNICAL STACK MATRIX */}
        <section id="about" className="px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 border-b border-line scroll-mt-16">
          <div className="max-w-[1200px] mx-auto space-y-10 lg:space-y-12">
            {/* Section Header (Right-aligned opposite Selected Works) */}
            <div className="space-y-1.5 text-right flex flex-col items-end">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-ink-primary">
                About Me
              </h2>
              <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-ink-secondary max-w-3xl">
                {PROFILE.name} · {PROFILE.age} Years Old · Mandaue City, Cebu &amp; Negros Oriental
              </p>
            </div>

            {/* What I Do */}
            <div className="space-y-2.5 max-w-3xl ml-auto text-right">
              <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-ink-muted">
                What I Do
              </div>
              <p className="font-display text-[15px] sm:text-base font-normal leading-[1.7] text-ink-primary">
                I bridge software, applied AI, and connected hardware. I develop scalable full-stack applications, build practical machine learning and computer vision pipelines, and integrate real-world systems that turn complex problems into reliable, everyday tools.
              </p>
            </div>

            {/* How I Handle Work */}
            <div className="space-y-4 pt-2">
              <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-ink-muted text-right">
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
                    className="rounded-xl border border-line bg-bg-primary/80 p-5 space-y-2.5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md dark:hover:shadow-black/40"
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

              <blockquote className="max-w-3xl ml-auto pt-2 text-right font-display text-xs sm:text-[13.5px] italic text-ink-secondary leading-[1.7]">
                &ldquo;Driven by deep curiosity and purpose, I focus on mastering the craft of software development not just for the technical challenge, but to build solutions that genuinely improve how people work and live.&rdquo;
              </blockquote>
            </div>

            {/* Technical Stack Matrix (Current Stack Design Integrated) */}
            <div className="space-y-6 pt-2">
              <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-ink-muted text-right">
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
                      <h4 className="font-display text-sm font-semibold tracking-tight text-ink-primary">
                        {category}
                      </h4>

                      <div className="grid grid-cols-2 min-[400px]:grid-cols-3 gap-2">
                        {items.map((item) => (
                          <div
                            key={item.id}
                            title={item.name}
                            className="group min-h-[44px] flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-line bg-bg-primary transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.03] hover:shadow-md dark:hover:shadow-black/40 cursor-default select-none min-w-0"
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

        {/* 5. EXPERIENCES & FIELD EVENTS */}
        <ExperienceSection />

        {/* 6B. CONTACT, PROFILES & PDF CV SECTION */}
        <section
          id="contact"
          className="px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 bg-bg-surface border-b border-line scroll-mt-16"
        >
          <div className="max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Direct Gmail Redirect & Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink-primary">
                  Let&apos;s build practical software together.
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  Open to software engineering roles, OJT/internships, full-stack collaborations,
                  and applied AI projects. Reach out directly via Gmail below.
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="font-mono text-[11px] text-ink-muted uppercase">
                  DIRECT GMAIL COMPOSE
                </div>
                <div className="flex flex-col sm:flex-row items-stretch border border-line bg-bg-primary">
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 px-3.5 py-3 font-mono text-xs text-ink-primary hover:underline truncate inline-flex items-center gap-2"
                    title="Open Gmail compose"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{PROFILE.email}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted shrink-0 ml-auto" />
                  </a>
                  <div className="flex border-t sm:border-t-0 sm:border-l border-line shrink-0">
                    <a
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 sm:flex-initial justify-center px-4 py-2.5 sm:py-0 bg-cta-bg hover:bg-cta-hover text-cta-text font-mono text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Open Gmail</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="px-4 py-2.5 sm:py-0 border-l border-line bg-bg-primary hover:bg-bg-subtle text-ink-primary font-mono text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {emailCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Resume PDF */}
            <div className="lg:col-span-6 space-y-4 lg:self-end">
              <div className="font-mono text-[11px] text-ink-muted uppercase">
                CURRICULUM VITAE
              </div>

              {/* Resume in PDF Format (CV) Block */}
              <div className="p-4 border border-line bg-bg-primary flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 shrink-0 border border-line bg-bg-surface flex items-center justify-center">
                    <FileText className="w-4 h-4 text-ink-primary" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-xs font-semibold text-ink-primary truncate">
                      Resume / Curriculum Vitae
                    </div>
                    <div className="font-mono text-[10px] text-ink-muted truncate">
                      PDF FORMAT · OLSEN_NATHANIEL_CAFINO_CV.PDF
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="px-3 py-1.5 border border-line bg-bg-surface hover:bg-bg-subtle font-mono text-xs text-ink-primary transition-colors cursor-pointer"
                  >
                    Preview
                  </button>
                  <a
                    href={PROFILE.resumePdfUrl}
                    download="Olsen_Nathaniel_Cafino_CV.pdf"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cta-bg hover:bg-cta-hover text-cta-text font-mono text-xs transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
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
