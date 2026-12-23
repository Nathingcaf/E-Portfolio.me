import React, { useState } from 'react';
import { ArrowUpRight, Award, FileCheck2, LayoutGrid, Rows3 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

type ExperienceTabId = 'events' | 'honors' | 'certificates';
type EventsLayoutMode = 'bento' | 'list';

interface FieldEventImage {
  url: string;
  alt: string;
  className?: string;
}

interface FieldEvent {
  id: string;
  date: string;
  location: string;
  badge: string;
  title: React.ReactNode;
  titleText: string;
  role: string;
  description: string;
  images: FieldEventImage[];
  postUrl: string;
  accent: string;
  accentBg: string;
  ambientGlow: string;
  cardHoverShadow: string;
  sectionWash: string;
}

const FIELD_EVENTS: FieldEvent[] = [
  {
    id: 'utp-exhibit',
    date: 'DECEMBER 2026',
    location: 'Foundation University Paws Place',
    badge: 'EXHIBITION',
    titleText: 'UTP Innovation Exhibit · Universiti Teknologi PETRONAS (Malaysia)',
    title: (
      <>
        UTP Innovation Exhibit ·{' '}
        <span className="text-emerald-600 dark:text-emerald-400">
          Universiti Teknologi PETRONAS (Malaysia)
        </span>
      </>
    ),
    role: 'Co-Founder / Lead Tech · Team DevIn',
    description:
      'Presented OvaLens during the Capstone 2 mock presentation and received strong, positive feedback from both technical panelists—Dr. Halimaton Saadiah Hakimi of Universiti Teknologi PETRONAS (Malaysia) and Assoc. Prof. Adrian Forca of Guimaras State University. Their constructive technical insights helped refine our prototype and elevate our research output alongside CCS faculty collaboration talks.',
    images: [
      {
        url: '/images/experience/utp-exhibit.jpg',
        alt: 'UTP Innovation Exhibit & OvaLens Mock Presentation at Foundation University',
        className: 'object-cover object-center',
      },
    ],
    postUrl: 'https://www.facebook.com/share/p/1AS6iNvxhe/',
    accent: '#10b981',
    accentBg: 'rgba(16, 185, 129, 0.14)',
    ambientGlow: 'rgba(245, 158, 11, 0.16)',
    cardHoverShadow: '0 18px 40px -18px rgba(16, 185, 129, 0.45)',
    sectionWash: 'rgba(16, 185, 129, 0.07)',
  },
  {
    id: 'ecsl-induction',
    date: 'OCTOBER 2024',
    location: 'Foundation University',
    badge: 'STUDENT COUNCIL',
    titleText: 'ECSL Executive Council Induction & Election',
    title: 'ECSL Executive Council Induction & Election',
    role: 'Elected Secretary · 1-Year Term · College of Computer Studies',
    description:
      'Honored to be elected Secretary of the Executive Council of Student Leaders (ECSL), the College of Computer Studies student council at Foundation University. Collaborating with fellow officers to lead documentation, coordination, and student-centered initiatives for the academic year.',
    images: [
      {
        url: '/images/experience/ecsl-induction.jpg',
        alt: 'ECSL Executive Council Induction & Election poster',
        className: 'object-cover object-center',
      },
    ],
    postUrl: 'https://www.facebook.com/share/p/1FsQxzv6Rq/',
    accent: '#f59e0b',
    accentBg: 'rgba(245, 158, 11, 0.15)',
    ambientGlow: 'rgba(217, 119, 6, 0.18)',
    cardHoverShadow: '0 18px 40px -18px rgba(245, 158, 11, 0.48)',
    sectionWash: 'rgba(245, 158, 11, 0.07)',
  },
  {
    id: 'ccs-yearend',
    date: 'MAY 2025',
    location: 'Foundation University',
    badge: 'LEADERSHIP & HONORS',
    titleText: 'CCS Year-End Party 2025: Leadership Report & Honors Ceremony',
    title: 'CCS Year-End Party 2025: Leadership Report & Honors Ceremony',
    role: 'Secretary (ECSL) · College of Computer Studies',
    description:
      'Stepping down after a fulfilling term as ECSL Secretary—closing the academic year by welcoming the incoming student leaders, celebrating our graduating CCS peers, and honoring fellow academic awardees. Bittersweet to wrap up the chapter, but proud of what our team accomplished together.',
    images: [
      {
        url: '/images/experience/ccs-assembly.jpg',
        alt: 'CCS Academic Year-End Assembly & Leadership Report',
        className: 'object-cover object-[50%_58%]',
      },
      {
        url: '/images/experience/ccs-honors.jpg',
        alt: 'CCS Academic Recognition & Honors Ceremony',
        className: 'object-cover object-[50%_68%]',
      },
    ],
    postUrl: 'https://www.facebook.com/share/p/1bK23p4diK/',
    accent: '#3b82f6',
    accentBg: 'rgba(59, 130, 246, 0.14)',
    ambientGlow: 'rgba(180, 83, 9, 0.16)',
    cardHoverShadow: '0 18px 40px -18px rgba(59, 130, 246, 0.45)',
    sectionWash: 'rgba(59, 130, 246, 0.07)',
  },
];

const TABS: { id: ExperienceTabId; num: string; label: string }[] = [
  { id: 'events', num: '01', label: 'Experience & Events' },
  { id: 'honors', num: '02', label: 'Honors' },
  { id: 'certificates', num: '03', label: 'Certificates' },
];

const TAB_HEADERS: Record<
  ExperienceTabId,
  { eyebrow: string; title: string; subtitle?: string }
> = {
  events: {
    eyebrow: 'Credibility & Proof',
    title: 'Experiences & Field Events',
    subtitle:
      'Beyond the codebase - pitching our prototypes to technical panels, stepping up in student leadership, and growing alongside my peers and mentors.',
  },
  honors: {
    eyebrow: 'Academic Recognition',
    title: 'Honors & Distinctions',
  },
  certificates: {
    eyebrow: 'Verified Credentials',
    title: 'Certificates & Seminars',
  },
};

export const ExperienceSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ExperienceTabId>('events');
  const [layoutMode, setLayoutMode] = useState<EventsLayoutMode>('bento');
  const [hoveredEventId, setHoveredEventId] = useState<string | null>(null);

  const activeHeader = TAB_HEADERS[activeTab];

  const ambientEvent =
    FIELD_EVENTS.find((ev) => ev.id === hoveredEventId) ?? null;

  const utpEvent = FIELD_EVENTS[0];
  const inductionEvent = FIELD_EVENTS[1];
  const yearEndEvent = FIELD_EVENTS[2];

  const getCardStyle = (ev: FieldEvent): React.CSSProperties => {
    const isHovered = hoveredEventId === ev.id;
    return {
      backgroundImage: `radial-gradient(circle at 88% 92%, ${ev.ambientGlow}, transparent 62%), linear-gradient(155deg, ${ev.accentBg} 0%, transparent 55%)`,
      borderColor: isHovered ? `${ev.accent}99` : undefined,
      boxShadow: isHovered ? ev.cardHoverShadow : undefined,
    };
  };

  return (
    <section
      id="experience"
      style={{
        backgroundColor:
          activeTab === 'events' && ambientEvent ? ambientEvent.sectionWash : undefined,
        backgroundImage:
          activeTab === 'events' && ambientEvent
            ? `radial-gradient(ellipse 70% 55% at 75% 20%, ${ambientEvent.ambientGlow}, transparent 70%)`
            : undefined,
      }}
      className="px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 border-b border-line scroll-mt-16 transition-colors duration-500"
    >
      <div className="max-w-[1200px] mx-auto space-y-6 sm:space-y-7">
        {/* Dynamic Header + Layout Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div key={activeTab} className="project-stage-enter space-y-1.5">
            <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-ink-muted">
              {activeHeader.eyebrow}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-ink-primary">
              {activeHeader.title}
            </h2>
            {activeHeader.subtitle && (
              <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-ink-secondary max-w-3xl">
                {activeHeader.subtitle}
              </p>
            )}
          </div>

          {activeTab === 'events' && (
            <div
              role="group"
              aria-label="Events layout view"
              className="inline-flex items-center gap-1 p-1 rounded-xl border border-line bg-bg-primary/80 shrink-0 self-start sm:self-end"
            >
              <button
                type="button"
                onClick={() => setLayoutMode('bento')}
                aria-pressed={layoutMode === 'bento'}
                title="Grid layout"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                  layoutMode === 'bento'
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40'
                    : 'text-ink-secondary hover:text-ink-primary border border-transparent'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode('list')}
                aria-pressed={layoutMode === 'list'}
                title="List layout"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                  layoutMode === 'list'
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40'
                    : 'text-ink-secondary hover:text-ink-primary border border-transparent'
                }`}
              >
                <Rows3 className="w-3.5 h-3.5" />
                <span>List</span>
              </button>
            </div>
          )}
        </div>

        {/* 3-Tab Segmented Switcher */}
        <div
          role="tablist"
          aria-label="Experience categories"
          className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 lg:gap-3"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative rounded-xl border px-4 py-3 flex items-center justify-center gap-2.5 cursor-pointer transition-all duration-200 ${
                  active
                    ? 'border-emerald-500/70 bg-emerald-500/10 text-ink-primary shadow-sm'
                    : 'border-line bg-bg-primary/70 text-ink-secondary hover:bg-bg-primary hover:text-ink-primary hover:border-line-strong/30'
                }`}
              >
                <span className="font-display text-xs sm:text-sm font-semibold tracking-[-0.01em]">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* TAB 01: 3 MAJOR EVENTS — BENTO GRID */}
        {activeTab === 'events' && layoutMode === 'bento' && (
          <div
            className="project-stage-enter space-y-4"
            onMouseLeave={() => setHoveredEventId(null)}
          >
            {/* Row 1: UTP (7 cols) + ECSL Induction (5 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              {[
                { ev: utpEvent, col: 'lg:col-span-7', aspect: 'aspect-[16/9]' },
                { ev: inductionEvent, col: 'lg:col-span-5', aspect: 'aspect-[4/3] lg:aspect-[1/0.78]' },
              ].map(({ ev, col, aspect }) => (
                <article
                  key={ev.id}
                  onMouseEnter={() => setHoveredEventId(ev.id)}
                  onFocus={() => setHoveredEventId(ev.id)}
                  style={getCardStyle(ev)}
                  className={`${col} group rounded-2xl border border-line bg-bg-primary/85 overflow-hidden flex flex-col transition-all duration-300 ease-out hover:-translate-y-0.5`}
                >
                  <div className={`${aspect} w-full overflow-hidden bg-bg-subtle`}>
                    <img
                      src={ev.images[0].url}
                      alt={ev.images[0].alt}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full ${ev.images[0].className ?? 'object-cover object-center'} block transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                    />
                  </div>

                  <div className="p-4 sm:p-5 flex flex-col gap-2.5 flex-1">
                    <div className="flex items-center justify-between gap-2 min-w-0">
                      <span className="font-mono text-[10px] text-ink-muted truncate">
                        {ev.date} · {ev.location}
                      </span>
                      <span
                        className="font-mono text-[9.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border shrink-0 whitespace-nowrap"
                        style={{
                          borderColor: `${ev.accent}66`,
                          backgroundColor: ev.accentBg,
                          color: ev.accent,
                        }}
                      >
                        {ev.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-base sm:text-[17px] font-semibold tracking-[-0.015em] text-ink-primary leading-snug">
                      {ev.title}
                    </h3>

                    <div className="font-sans text-xs font-medium text-ink-secondary">
                      {ev.role}
                    </div>

                    <p className="font-display text-xs sm:text-[13px] text-ink-secondary leading-[1.6]">
                      {ev.description}
                    </p>

                    <div className="mt-auto pt-2 flex items-center">
                      <a
                        href={ev.postUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 font-sans text-xs font-medium text-emerald-700 dark:text-emerald-300 transition-colors"
                      >
                        <span>View Post</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Row 2: CCS Year-End Party (Merged Dual-Photo Showcase) */}
            <article
              onMouseEnter={() => setHoveredEventId(yearEndEvent.id)}
              onFocus={() => setHoveredEventId(yearEndEvent.id)}
              style={getCardStyle(yearEndEvent)}
              className="group rounded-2xl border border-line bg-bg-primary/85 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch transition-all duration-300 ease-out hover:-translate-y-0.5"
            >
              <div className="lg:col-span-7 grid grid-cols-2 gap-1 bg-bg-subtle min-h-[220px]">
                {yearEndEvent.images.map((img) => (
                  <div key={img.url} className="relative overflow-hidden min-h-[220px]">
                    <img
                      src={img.url}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      className={`lg:absolute lg:inset-0 w-full h-full ${img.className ?? 'object-cover object-center'} block transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                    />
                  </div>
                ))}
              </div>

              <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-center gap-2.5">
                <div className="flex items-center justify-between gap-2 min-w-0">
                  <span className="font-mono text-[10px] text-ink-muted truncate">
                    {yearEndEvent.date} · {yearEndEvent.location}
                  </span>
                  <span
                    className="font-mono text-[9.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border shrink-0 whitespace-nowrap"
                    style={{
                      borderColor: `${yearEndEvent.accent}66`,
                      backgroundColor: yearEndEvent.accentBg,
                      color: yearEndEvent.accent,
                    }}
                  >
                    {yearEndEvent.badge}
                  </span>
                </div>

                <h3 className="font-display text-base sm:text-[17px] font-semibold tracking-[-0.015em] text-ink-primary leading-snug">
                  {yearEndEvent.title}
                </h3>

                <div className="font-sans text-xs font-medium text-ink-secondary">
                  {yearEndEvent.role}
                </div>

                <p className="font-display text-xs sm:text-[13px] text-ink-secondary leading-[1.6]">
                  {yearEndEvent.description}
                </p>

                <div className="pt-1 flex items-center">
                  <a
                    href={yearEndEvent.postUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 font-sans text-xs font-medium text-emerald-700 dark:text-emerald-300 transition-colors"
                  >
                    <span>View Post</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* TAB 01: 3 MAJOR EVENTS — COMPACT LIST VIEW */}
        {activeTab === 'events' && layoutMode === 'list' && (
          <div
            className="project-stage-enter space-y-4"
            onMouseLeave={() => setHoveredEventId(null)}
          >
            {FIELD_EVENTS.map((ev) => (
              <article
                key={ev.id}
                onMouseEnter={() => setHoveredEventId(ev.id)}
                onFocus={() => setHoveredEventId(ev.id)}
                style={getCardStyle(ev)}
                className="group rounded-2xl border border-line bg-bg-primary/85 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch transition-all duration-300 ease-out hover:-translate-y-0.5"
              >
                <div
                  className={`md:col-span-5 bg-bg-subtle min-h-[200px] ${
                    ev.images.length > 1 ? 'grid grid-cols-2 gap-1' : 'relative overflow-hidden'
                  }`}
                >
                  {ev.images.map((img) => (
                    <div
                      key={img.url}
                      className="relative overflow-hidden min-h-[200px] w-full h-full"
                    >
                      <img
                        src={img.url}
                        alt={img.alt}
                        loading="lazy"
                        decoding="async"
                        className={`md:absolute md:inset-0 w-full h-full ${img.className ?? 'object-cover object-center'} block transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                      />
                    </div>
                  ))}
                </div>

                <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-center gap-2">
                  <div className="flex items-center justify-between gap-2 min-w-0">
                    <span className="font-mono text-[10px] text-ink-muted truncate">
                      {ev.date} · {ev.location}
                    </span>
                    <span
                      className="font-mono text-[9.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border shrink-0 whitespace-nowrap"
                      style={{
                        borderColor: `${ev.accent}66`,
                        backgroundColor: ev.accentBg,
                        color: ev.accent,
                      }}
                    >
                      {ev.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-semibold tracking-[-0.015em] text-ink-primary leading-snug">
                    {ev.title}
                  </h3>

                  <div className="font-sans text-xs font-medium text-ink-secondary">
                    {ev.role}
                  </div>

                  <p className="font-display text-xs sm:text-[13px] text-ink-secondary leading-[1.6]">
                    {ev.description}
                  </p>

                  <div className="pt-1 flex items-center">
                    <a
                      href={ev.postUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 font-sans text-xs font-medium text-emerald-700 dark:text-emerald-300 transition-colors"
                    >
                      <span>View Post</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* TAB 02: HONORS */}
        {activeTab === 'honors' && (
          <div className="project-stage-enter grid grid-cols-1 md:grid-cols-2 gap-4">
            {PROFILE.honors.map((honor, idx) => (
              <div
                key={honor}
                style={{
                  backgroundImage:
                    idx === 0
                      ? 'radial-gradient(circle at 90% 10%, rgba(245, 158, 11, 0.14), transparent 60%)'
                      : 'radial-gradient(circle at 90% 10%, rgba(16, 185, 129, 0.14), transparent 60%)',
                }}
                className="rounded-2xl border border-line bg-bg-primary/85 p-5 space-y-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="w-10 h-10 rounded-xl border border-line bg-bg-subtle flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Award className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  Academic Honor · 0{idx + 1}
                </div>
                <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-ink-primary">
                  {honor}
                </h3>
                <p className="font-display text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {PROFILE.school} · College of Computer Studies ({PROFILE.degree})
                </p>
              </div>
            ))}
          </div>
        )}

        {/* TAB 03: CERTIFICATES */}
        {activeTab === 'certificates' && (
          <div className="project-stage-enter rounded-2xl border border-dashed border-line bg-bg-primary/70 p-10 sm:p-14 flex flex-col items-center justify-center text-center gap-3">
            <div className="w-12 h-12 rounded-xl border border-line bg-bg-subtle flex items-center justify-center text-ink-secondary">
              <FileCheck2 className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <h3 className="font-display text-base sm:text-lg font-semibold text-ink-primary">
              Certificates
            </h3>
            <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Soon · In Progress
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
