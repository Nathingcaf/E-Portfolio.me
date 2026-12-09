import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Download,
  FileText,
  GraduationCap,
  Image as ImageIcon,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  PROJECT_CATEGORIES,
  ProjectCategory,
  ProjectItem,
  STACK_CATEGORIES,
  TECH_STACK,
} from './data/portfolioData';
import { GitHubMark, LinkedInMark, TechIcon } from './components/TechIcon';
import { ProjectWireframe } from './components/ProjectWireframe';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ResumeModal } from './components/ResumeModal';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeProjectCategory, setActiveProjectCategory] = useState<ProjectCategory>('All');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    document.title = `${PROFILE.name} — Software Engineer Portfolio`;
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const filteredProjects =
    activeProjectCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeProjectCategory));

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

  const handleProjectCardKeyDown = (
    e: React.KeyboardEvent<HTMLDivElement>,
    project: ProjectItem
  ) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedCaseStudy(project);
    }
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`;

  return (
    <div className="min-h-screen overflow-x-clip bg-bg-primary text-ink-primary transition-colors duration-150">
      {/* 1. MINIMAL TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-bg-primary/95 backdrop-blur-xs border-b border-line">
        <div className="max-w-[1120px] mx-auto h-14 sm:h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          {/* Left: Monospace Handle */}
          <a
            href="#"
            className="shrink-0 whitespace-nowrap justify-self-start inline-flex items-center font-mono text-sm font-semibold tracking-tight text-ink-primary"
          >
            <span>{PROFILE.handle}</span>
          </a>

          {/* Center: Clean Text Links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex justify-self-center items-center gap-4 lg:gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-ink-secondary hover:text-ink-primary transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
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
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileNavOpen(false)}
                className="block py-2.5 text-sm text-ink-secondary hover:text-ink-primary border-b border-line last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* 2. DYNAMIC RESPONSIVE HERO: PORTRAIT FIRST ON PHONE, SPLIT LEFT/RIGHT ON WEB */}
        <section className="px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:py-12 lg:py-16 border-b border-line">
          <div className="max-w-[1120px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-9 md:gap-8 lg:gap-12 items-center">
            {/* Portrait First in DOM (Top on Phone, Left 5 cols on Tablet/Web) */}
            <aside
              aria-label="Olsen Nathaniel Cafino Portrait"
              className="md:col-span-5 w-full border-b border-line md:border-b-0"
            >
              <div className="hero-portrait-enter relative mx-auto md:mx-0 w-[clamp(200px,56vw,260px)] sm:w-[270px] md:w-full md:max-w-[310px] lg:max-w-[345px] aspect-[4/5] overflow-hidden">
                <img
                  src={PROFILE.portraitUrl}
                  alt="Olsen Nathaniel Cafino — Software Engineer"
                  decoding="async"
                  fetchPriority="high"
                  className="portrait-hq relative z-10 h-full w-full object-contain object-bottom select-none"
                />
              </div>
            </aside>

            {/* Info Below on Phone, Right 7 cols on Tablet/Web */}
            <div className="hero-content-enter md:col-span-7 flex flex-col items-start space-y-5 sm:space-y-6 min-w-0">
              {/* Monochrome Status Pill */}
              <div className="inline-flex items-center gap-2.5 px-2.5 sm:px-3 py-1.5 border border-line bg-bg-surface max-w-full">
                <span className="font-mono text-[10px] sm:text-[11px] leading-snug tracking-wider uppercase text-ink-secondary">
                  {PROFILE.status}
                </span>
              </div>

              <h1 className="text-[clamp(1.85rem,6.8vw,2.75rem)] md:text-[clamp(2.25rem,3.8vw,3.25rem)] font-semibold tracking-[-0.04em] leading-[1.06] text-ink-primary">
                {PROFILE.name}
              </h1>

              {/* Concise Engineering Overview */}
              <p className="text-[15px] sm:text-[17px] text-ink-secondary leading-[1.65] max-w-[610px]">
                {PROFILE.overview}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="pt-0.5 w-full sm:w-auto flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href="#projects"
                  className="flex-1 sm:flex-initial justify-center inline-flex items-center gap-2 h-11 px-4 sm:px-5 bg-cta-bg hover:bg-cta-hover text-cta-text text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                </a>

                <a
                  href="#contact"
                  className="flex-1 sm:flex-initial justify-center inline-flex items-center gap-2 h-11 px-4 sm:px-5 bg-bg-primary hover:bg-bg-surface border border-line text-ink-primary text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>Get in Touch</span>
                </a>
              </div>

              {/* Quick Social & Redirect Links Row */}
              <div className="w-full pt-5 sm:pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 h-9 px-3 border border-line bg-bg-primary hover:bg-bg-surface font-mono text-xs text-ink-primary transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>Email</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 h-9 px-3 border border-line bg-bg-primary hover:bg-bg-surface font-mono text-xs text-ink-primary transition-colors"
                  >
                    <LinkedInMark className="w-3.5 h-3.5 shrink-0" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3 h-3 text-ink-muted shrink-0" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 h-9 px-3 border border-line bg-bg-primary hover:bg-bg-surface font-mono text-xs text-ink-primary transition-colors"
                  >
                    <GitHubMark className="w-3.5 h-3.5 shrink-0" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 text-ink-muted shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. ABOUT ME */}
        <section id="about" className="px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 border-b border-line scroll-mt-16">
          <div className="max-w-[1120px] mx-auto space-y-8 lg:space-y-10">
            <div className="flex items-center justify-between gap-6">
                <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-ink-primary">
                  Background &amp; Focus Areas
                </h2>
                <span className="hidden sm:block shrink-0 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  About Olsen
                </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5 space-y-5 lg:pt-1">
                <div className="w-8 h-px bg-ink-primary" aria-hidden="true" />
                <h3 className="text-2xl sm:text-[27px] font-semibold tracking-[-0.03em] leading-[1.18] text-ink-primary">
                  I build modern web, mobile, and hardware-connected systems that solve real problems.
                </h3>
                <div className="space-y-4 text-[15px] text-ink-secondary leading-[1.7]">
                  <p>
                    Hi, I’m Olsen Nathaniel Cafino—a software engineer based in Cebu City, Philippines. From Mandaue City to Dumaguete City, Negros Oriental, my focus has always been turning rough ideas into practical, resilient tools that people actually use.
                  </p>
                  <p>
                    Most of my work covers web and mobile apps and applied AI, and I co-founded Team DevIn at Foundation University, where we built OvaLens. I also use AI in my daily workflow as a force multiplier—helping me move faster from initial idea to working prototype while keeping full hands-on control over how everything is built.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-[1.15fr_0.85fr] gap-3">
                <article className="sm:col-span-2 border border-line border-l-2 border-l-emerald-500 bg-bg-surface/60 p-5 sm:p-6 space-y-4">
                  <div className="font-mono text-[10px] text-ink-muted uppercase tracking-wider">Current Status</div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5 text-base font-medium tracking-tight text-ink-primary">
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </span>
                      <span>Open to Software Engineering &amp; OJT Opportunities</span>
                    </div>
                    <p className="font-mono text-[11px] leading-relaxed text-ink-secondary">Cebu City &amp; Dumaguete, PH · BSIT @ Foundation University</p>
                  </div>
                </article>

                <article className="border border-line bg-bg-primary p-5 sm:p-6 space-y-4">
                  <div className="font-mono text-[10px] text-ink-muted uppercase tracking-wider">Focus Areas</div>
                  <ol className="space-y-3 font-mono text-[12px] leading-relaxed text-ink-primary">
                    <li><span className="text-ink-muted">01 — </span>Full-Stack Web &amp; Mobile</li>
                    <li><span className="text-ink-muted">02 — </span>Applied AI &amp; Computer Vision</li>
                    <li><span className="text-ink-muted">03 — </span>IoT &amp; Hardware Systems</li>
                  </ol>
                </article>

                <article className="border border-line bg-bg-primary p-5 sm:p-6 flex flex-col justify-between gap-7">
                  <div className="font-mono text-[10px] text-ink-muted uppercase tracking-wider">Daily Workflow</div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold tracking-[-0.025em] leading-tight text-ink-primary">AI as a Force Multiplier</h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      Rapid prototyping and debugging with full hands-on control over architecture and code.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* 4. TECH STACK SECTION */}
        <section
          id="stack"
          className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 border-b border-line scroll-mt-16"
        >
          <div className="max-w-[1200px] mx-auto space-y-8 sm:space-y-10">
            <h2 className="text-center font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] text-ink-primary">
              Tech Stack
            </h2>

            <div className="border border-line rounded-3xl p-5 sm:p-8 lg:p-10">
              {/* Equal-Width Category Blocks with Centered Bottom Row */}
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-10">
                {STACK_CATEGORIES.filter((category) => category !== 'All').map((category) => {
                  const items = TECH_STACK.filter((item) => item.category === category);
                  return (
                    <div
                      key={category}
                      className="w-full md:w-[calc(50%-1rem)] lg:w-[calc((100%-4rem)/3)] space-y-3.5"
                    >
                      <h3 className="font-sans text-sm font-semibold tracking-tight text-ink-primary">
                        {category}
                      </h3>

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

        {/* 5. FEATURED PROJECTS (OVALENS, KASABOT, KAWAYAN COLLECTIVE) */}
        <section id="projects" className="px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 border-b border-line scroll-mt-16">
          <div className="max-w-[1120px] mx-auto space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2">
                <div className="font-mono text-xs text-ink-muted uppercase tracking-wider">
                  03 // FEATURED PROJECTS
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink-primary">
                  Selected systems &amp; product builds.
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter projects by domain"
                className="flex flex-wrap items-center gap-2"
              >
                {PROJECT_CATEGORIES.map((category) => {
                  const isActive = activeProjectCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveProjectCategory(category)}
                      className={`h-9 px-3.5 font-mono text-xs border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-cta-bg text-cta-text border-line-strong'
                          : 'bg-bg-primary text-ink-secondary border-line hover:text-ink-primary hover:bg-bg-surface'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2-Column Project Grid (Flagship OvaLens spans 2 cols when viewing All) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProjects.map((project) => {
                const isFlagshipWide =
                  project.featuredFlagship && activeProjectCategory === 'All';

                if (isFlagshipWide) {
                  return (
                    <article
                      key={project.id}
                      className="md:col-span-2 border border-line bg-bg-primary grid grid-cols-1 lg:grid-cols-12"
                    >
                      {/* Left 6 Cols: Images Placeholder Frame */}
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedCaseStudy(project)}
                        onKeyDown={(e) => handleProjectCardKeyDown(e, project)}
                        className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-line cursor-pointer"
                        title={`Open ${project.title} Case Study`}
                        aria-label={`Open ${project.title} Case Study`}
                      >
                        <ProjectWireframe
                          code={project.code}
                          title={project.title}
                          imageSlots={project.imageSlots}
                          tall
                        />
                      </div>

                      {/* Right 6 Cols: Details, Tech Stack Placeholder & GitHub Repo */}
                      <div className="lg:col-span-6 flex flex-col justify-between">
                        <div className="p-6 space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-[11px] text-ink-muted uppercase tracking-wide">
                              {project.roleTag}
                            </span>
                            <span className="font-mono text-[11px] px-2 py-0.5 border border-line bg-bg-surface text-ink-primary">
                              {project.primaryCategoryLabel}
                            </span>
                          </div>

                          <div>
                            <h3 className="text-2xl font-semibold tracking-tight text-ink-primary">
                              {project.title}
                            </h3>
                            <p className="text-xs font-mono text-ink-muted mt-1">
                              {project.subtitle}
                            </p>
                          </div>

                          {/* Description Placeholder */}
                          <p className="text-sm text-ink-secondary leading-relaxed border-l-2 border-line pl-3.5">
                            {project.summary}
                          </p>

                          {/* TechStack Used Placeholder */}
                          <div className="space-y-2 pt-1">
                            <div className="font-mono text-[10px] text-ink-muted uppercase">
                              TECH STACK USED [PLACEHOLDER]
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {project.techStack.map((tech) => (
                                <span
                                  key={tech.name}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-dashed border-ink-muted bg-bg-surface font-mono text-[11px] text-ink-primary"
                                >
                                  <TechIcon
                                    icon={tech.icon}
                                    className="w-3.5 h-3.5 text-ink-primary"
                                  />
                                  <span>{tech.name}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Card Actions */}
                        <div className="px-6 py-4 bg-bg-surface border-t border-line flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedCaseStudy(project)}
                            className="inline-flex items-center gap-2 px-3.5 py-2 bg-cta-bg hover:bg-cta-hover text-cta-text font-mono text-xs font-medium transition-colors cursor-pointer"
                          >
                            <span>Case Study Preview</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>

                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-line bg-bg-primary hover:bg-bg-subtle font-mono text-xs text-ink-primary transition-colors"
                          >
                            <GitHubMark className="w-3.5 h-3.5" />
                            <span>{project.githubLabel}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" />
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={project.id}
                    className="border border-line bg-bg-primary flex flex-col justify-between"
                  >
                    <div>
                      {/* Images Placeholder Frame */}
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedCaseStudy(project)}
                        onKeyDown={(e) => handleProjectCardKeyDown(e, project)}
                        className="border-b border-line cursor-pointer"
                        title={`Open ${project.title} Case Study`}
                        aria-label={`Open ${project.title} Case Study`}
                      >
                        <ProjectWireframe
                          code={project.code}
                          title={project.title}
                          imageSlots={project.imageSlots}
                        />
                      </div>

                      <div className="p-6 space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-ink-muted uppercase tracking-wide">
                            {project.roleTag}
                          </span>
                          <span className="font-mono text-[11px] px-2 py-0.5 border border-line bg-bg-surface text-ink-secondary">
                            {project.primaryCategoryLabel}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-xl font-semibold tracking-tight text-ink-primary">
                            {project.title}
                          </h3>
                          <p className="text-xs font-mono text-ink-muted mt-0.5">
                            {project.subtitle}
                          </p>
                        </div>

                        {/* Description Placeholder */}
                        <p className="text-sm text-ink-secondary leading-relaxed border-l-2 border-line pl-3.5">
                          {project.summary}
                        </p>

                        {/* TechStack Used Placeholder */}
                        <div className="space-y-2 pt-1">
                          <div className="font-mono text-[10px] text-ink-muted uppercase">
                            TECH STACK USED [PLACEHOLDER]
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech.name}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-dashed border-ink-muted bg-bg-surface font-mono text-[11px] text-ink-primary"
                              >
                                <TechIcon
                                  icon={tech.icon}
                                  className="w-3.5 h-3.5 text-ink-primary"
                                />
                                <span>{tech.name}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Triggers Footer */}
                    <div className="px-6 py-4 bg-bg-surface border-t border-line flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedCaseStudy(project)}
                        className="inline-flex items-center gap-2 px-3.5 py-2 bg-cta-bg hover:bg-cta-hover text-cta-text font-mono text-xs font-medium transition-colors cursor-pointer"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 border border-line bg-bg-primary hover:bg-bg-subtle font-mono text-xs text-ink-primary transition-colors"
                      >
                        <GitHubMark className="w-3.5 h-3.5" />
                        <span>{project.githubLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6A. EXPERIENCES & EDUCATION TIMELINE */}
        <section id="experience" className="px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 border-b border-line scroll-mt-16">
          <div className="max-w-[1120px] mx-auto space-y-12">
            <div className="space-y-2">
              <div className="font-mono text-xs text-ink-muted uppercase tracking-wider">
                04 // EXPERIENCES &amp; ACADEMIC BACKGROUND
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink-primary">
                Leadership, systems engineering &amp; education.
              </h2>
            </div>

            <div className="border-t border-line">
              {EXPERIENCE.map((exp, index) => (
                <div
                  key={exp.organization}
                  className="py-10 border-b border-line grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 relative"
                >
                  {/* Left Column: Monospace Dates, Location & Domain */}
                  <div className="lg:col-span-4 space-y-2">
                    <div className="inline-flex items-center gap-2.5">
                      <span
                        className={`w-2.5 h-2.5 border border-line-strong ${
                          index === 0 ? 'bg-ink-primary' : 'bg-bg-primary'
                        }`}
                      />
                      <span className="font-mono text-xs font-semibold text-ink-primary tracking-wide">
                        {exp.period}
                      </span>
                    </div>
                    <div className="font-mono text-xs text-ink-muted pl-5 flex items-center gap-1.5">
                      {exp.kind === 'education' ? (
                        <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                      ) : exp.kind === 'leadership' ? (
                        <Award className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>{exp.location}</span>
                    </div>
                    <div className="pl-5 pt-1">
                      <span className="font-mono text-[10px] px-2 py-0.5 border border-line bg-bg-surface text-ink-secondary">
                        {exp.domainTag}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Role, Description Placeholder, Images Placeholder, TechStack & GitHub */}
                  <div className="lg:col-span-8 space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold text-ink-primary">
                          {exp.organization}
                          {exp.productHighlight ? ` — ${exp.productHighlight}` : ''}
                        </h3>
                        <div className="font-mono text-xs text-ink-secondary mt-1">
                          {exp.role}
                        </div>
                      </div>

                      {exp.githubUrl && (
                        <a
                          href={exp.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2 border border-line bg-bg-primary hover:bg-bg-surface font-mono text-xs text-ink-primary transition-colors"
                        >
                          <GitHubMark className="w-3.5 h-3.5" />
                          <span>{exp.githubLabel ?? 'GitHub Repo'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" />
                        </a>
                      )}
                    </div>

                    {/* Description & Bullets */}
                    <p
                      className={`text-sm text-ink-secondary leading-relaxed ${
                        exp.isPlaceholder ? 'border-l-2 border-line pl-3.5' : ''
                      }`}
                    >
                      {exp.descriptionPlaceholder}
                    </p>

                    <ul className="space-y-2">
                      {exp.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm text-ink-secondary leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 bg-ink-primary shrink-0 mt-2" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Experience Images Placeholder Strip (for DevIn - OvaLens) */}
                    {exp.imagePlaceholders && exp.imagePlaceholders.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        {exp.imagePlaceholders.map((label) => (
                          <div
                            key={label}
                            className="h-28 border border-dashed border-ink-muted/70 bg-bg-surface p-3 flex flex-col items-center justify-center text-center gap-1.5"
                          >
                            <ImageIcon className="w-4 h-4 text-ink-primary" strokeWidth={1.6} />
                            <span className="font-mono text-[10px] text-ink-secondary">
                              {label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* TechStack Used */}
                    {exp.techStack.length > 0 && (
                      <div className="pt-1 space-y-2">
                        {exp.isPlaceholder && (
                          <div className="font-mono text-[10px] text-ink-muted uppercase">
                            TECH STACK USED [PLACEHOLDER]
                          </div>
                        )}
                        <div className="flex flex-wrap gap-2">
                          {exp.techStack.map((tech) => (
                            <span
                              key={tech.name}
                              className={`inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 border bg-bg-surface text-ink-primary ${
                                tech.isPlaceholder
                                  ? 'border-dashed border-ink-muted'
                                  : 'border-line'
                              }`}
                            >
                              <TechIcon icon={tech.icon} className="w-3.5 h-3.5" />
                              <span>{tech.name}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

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
