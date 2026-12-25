import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  LayoutGrid,
  Rows3,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useImagePreloader } from '../hooks/useImagePreloader';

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
    id: 'creative-tour-2026',
    date: 'OCTOBER 2026',
    location: 'Foundation University Main Campus',
    badge: 'CREATIVE TOUR',
    title: (
      <>
        Creative Tour 2026 ·{' '}
        <span className="text-rose-600 dark:text-rose-400">
          DepEd, CHED &amp; TESDA
        </span>
      </>
    ),
    role: 'Co-Founder / Presenter · Team DevIn (OvaLens)',
    description:
      'Foundation University hosted national education leaders from DepEd, CHED, and TESDA—led by Secretary Kiko Benitez—for an interactive tour showcasing art, design, culture, and innovation. We demonstrated OvaLens live to the delegates, showing how a multi-disciplinary learning approach prepares students for real-world impact.',
    images: [
      {
        url: '/images/experience/creative-tour-demo.jpg',
        alt: 'Presenting OvaLens live to DepEd, CHED, and TESDA delegates during Creative Tour 2026',
        className: 'object-cover object-center',
      },
      {
        url: '/images/experience/creative-tour-group.jpg',
        alt: 'Creative Tour 2026 group photo with Secretary Kiko Benitez and delegates at Foundation University',
        className: 'object-cover object-center',
      },
    ],
    postUrl: 'https://www.facebook.com/share/p/1AEWxAPiRT/',
    accent: '#e11d48',
    accentBg: 'rgba(225, 29, 72, 0.13)',
    ambientGlow: 'rgba(245, 158, 11, 0.16)',
    cardHoverShadow: '0 18px 40px -18px rgba(225, 29, 72, 0.42)',
    sectionWash: 'rgba(225, 29, 72, 0.06)',
  },
  {
    id: 'ecsl-induction',
    date: 'OCTOBER 2024',
    location: 'Foundation University',
    badge: 'STUDENT COUNCIL',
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

const TABS: { id: ExperienceTabId; label: string }[] = [
  { id: 'events', label: 'Experience & Events' },
  { id: 'honors', label: 'Honors' },
  { id: 'certificates', label: 'Certificates' },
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

const EventMediaFrame: React.FC<{
  images: FieldEventImage[];
  variant: 'grid' | 'list';
}> = ({ images, variant }) => {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const hasMultiple = images.length > 1;

  useEffect(() => {
    if (!hasMultiple || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % images.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [hasMultiple, paused, images.length]);

  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((prev) => (prev + 1) % images.length);
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={
        variant === 'grid'
          ? 'relative aspect-[16/8.5] w-full overflow-hidden bg-bg-subtle'
          : 'relative md:col-span-5 min-h-[200px] overflow-hidden bg-bg-subtle'
      }
    >
      {images.map((img, i) => {
        const isActive = i === idx;
        return (
          <img
            key={img.url}
            src={img.url}
            alt={img.alt}
            loading={i === 0 ? 'eager' : 'lazy'}
            decoding="async"
            aria-hidden={!isActive}
            className={`${
              variant === 'list' ? 'absolute inset-0' : i === 0 ? 'relative' : 'absolute inset-0'
            } w-full h-full ${img.className ?? 'object-cover object-center'} block transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
              isActive
                ? 'opacity-100 z-[1] group-hover:scale-[1.03]'
                : 'opacity-0 z-0 pointer-events-none'
            }`}
            width={1280}
            height={720}
          />
        );
      })}

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photo"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-black/55 hover:bg-black/75 text-white backdrop-blur-xs flex items-center justify-center transition-[opacity,background-color,transform] duration-150 ease-out active:scale-[0.95] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next photo"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-black/55 hover:bg-black/75 text-white backdrop-blur-xs flex items-center justify-center transition-[opacity,background-color,transform] duration-150 ease-out active:scale-[0.95] cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/45 backdrop-blur-xs">
            {images.map((img, i) => (
              <button
                key={img.url}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIdx(i);
                }}
                aria-label={`View photo ${i + 1}`}
                className={`h-2 rounded-full transition-[width,background-color,opacity] duration-150 ease-out cursor-pointer ${
                  i === idx ? 'w-5 bg-white' : 'w-2 bg-white/55 hover:bg-white/85'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

interface ExperienceSectionProps {
  previewOnly?: boolean;
  onViewMore?: () => void;
  topSlot?: React.ReactNode;
}

const CERTIFICATES_COUNT = 0;
const ALL_EVENT_IMAGE_URLS = FIELD_EVENTS.flatMap((ev) => ev.images.map((img) => img.url));

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  previewOnly = false,
  onViewMore,
  topSlot,
}) => {
  const [activeTab, setActiveTab] = useState<ExperienceTabId>('events');
  const [layoutMode, setLayoutMode] = useState<EventsLayoutMode>('bento');
  const [hoveredEventId, setHoveredEventId] = useState<string | null>(null);

  useImagePreloader(ALL_EVENT_IMAGE_URLS);

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveTab(TABS[(idx + 1) % TABS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTab(TABS[(idx - 1 + TABS.length) % TABS.length].id);
    }
  };

  const visibleEvents = previewOnly ? FIELD_EVENTS.slice(0, 2) : FIELD_EVENTS;
  const effectiveTab: ExperienceTabId = previewOnly ? 'events' : activeTab;
  const activeHeader = TAB_HEADERS[effectiveTab];
  const ambientEvent =
    visibleEvents.find((ev) => ev.id === hoveredEventId) ?? null;

  const counts: Record<ExperienceTabId, number> = {
    events: FIELD_EVENTS.length,
    honors: PROFILE.honors.length,
    certificates: CERTIFICATES_COUNT,
  };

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
          effectiveTab === 'events' && ambientEvent ? ambientEvent.sectionWash : undefined,
        backgroundImage:
          effectiveTab === 'events' && ambientEvent
            ? `radial-gradient(ellipse 70% 55% at 75% 20%, ${ambientEvent.ambientGlow}, transparent 70%)`
            : undefined,
      }}
      className={`px-4 sm:px-6 lg:px-8 ${
        previewOnly ? 'py-12 sm:py-16 lg:py-20' : 'py-8 sm:py-10 lg:py-12'
      } min-h-[calc(100svh-4rem)] flex flex-col justify-center border-b border-line scroll-mt-16 transition-colors duration-500`}
    >
      <div className={`max-w-[1200px] w-full mx-auto ${previewOnly ? 'space-y-6 sm:space-y-7' : 'space-y-4 sm:space-y-5'}`}>
        {topSlot}
        {/* Dynamic Header + Layout Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-center sm:text-left items-center">
          <div key={effectiveTab} className="project-stage-enter space-y-1.5">
            <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-ink-muted">
              {activeHeader.eyebrow}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-ink-primary">
              {activeHeader.title}
            </h2>
            {activeHeader.subtitle && (
              <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-ink-secondary max-w-3xl mx-auto sm:mx-0">
                {activeHeader.subtitle}
              </p>
            )}
          </div>

          {previewOnly && (
            <div className="flex flex-col items-center sm:items-end gap-2 shrink-0 self-center sm:self-end">
              <div className="flex flex-wrap items-center justify-center sm:justify-end gap-1.5 font-sans text-[11px] text-ink-secondary">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-line bg-bg-primary/85">
                  <Calendar className="w-3 h-3 text-ink-muted" aria-hidden="true" />
                  <span>Events</span>
                  <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-bg-subtle text-ink-primary leading-none">
                    {counts.events}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-line bg-bg-primary/85">
                  <Award className="w-3 h-3 text-ink-muted" aria-hidden="true" />
                  <span>Honors &amp; Awards</span>
                  <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-bg-subtle text-ink-primary leading-none">
                    {counts.honors}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-line bg-bg-primary/85">
                  <FileCheck2 className="w-3 h-3 text-ink-muted" aria-hidden="true" />
                  <span>Certificates</span>
                  <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-bg-subtle text-ink-primary leading-none">
                    {counts.certificates}
                  </span>
                </span>
              </div>

              <button
                type="button"
                onClick={onViewMore}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2 rounded-full border border-emerald-500/45 bg-emerald-500/12 hover:bg-emerald-500/20 font-display text-xs sm:text-[13px] font-semibold text-emerald-700 dark:text-emerald-300 shadow-sm transition-[transform,opacity,background-color,border-color] duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                <span>View All Events, Honors &amp; Certificates</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {!previewOnly && activeTab === 'events' && (
            <div
              role="group"
              aria-label="Events layout view"
              className="inline-flex items-center gap-1 p-1 rounded-xl border border-line bg-bg-primary/80 shrink-0 self-center sm:self-end"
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

        {/* 3-Tab Segmented Switcher with Full Names & Live Counts (zero truncation on mobile) */}
        {!previewOnly && (
          <div
            role="tablist"
            aria-label="Experience categories"
            className="flex flex-wrap justify-center sm:grid sm:grid-cols-3 gap-2 lg:gap-3"
          >
            {TABS.map((tab, idx) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative min-h-[44px] rounded-xl border px-3.5 sm:px-4 py-2.5 flex items-center justify-center gap-2 cursor-pointer transition-[transform,opacity,background-color,border-color] duration-150 ease-out active:scale-[0.98] ${
                    active
                      ? 'border-emerald-500/70 bg-emerald-500/10 text-ink-primary shadow-sm'
                      : 'border-line bg-bg-primary/65 opacity-80 hover:opacity-100 text-ink-secondary hover:bg-bg-primary hover:text-ink-primary hover:border-line-strong/30'
                  }`}
                >
                  <span className="font-display text-xs sm:text-sm font-semibold tracking-[-0.01em] whitespace-nowrap">
                    {tab.label}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded-full shrink-0 leading-none ${
                      active
                        ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                        : 'bg-bg-subtle text-ink-muted'
                    }`}
                  >
                    {counts[tab.id]}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Dynamic Tab Stage */}
        <div className="flex flex-col">
          {/* TAB 01: EVENTS — UNIFORM 2x2 GRID (OR FIRST 2 IN PREVIEW) */}
          {effectiveTab === 'events' && (previewOnly || layoutMode === 'bento') && (
            <div
              className={`project-stage-enter grid grid-cols-1 lg:grid-cols-2 ${previewOnly ? 'gap-5' : 'gap-4'} items-stretch`}
              onMouseLeave={() => setHoveredEventId(null)}
            >
              {visibleEvents.map((ev) => (
                <article
                  key={ev.id}
                  onMouseEnter={() => setHoveredEventId(ev.id)}
                  onFocus={() => setHoveredEventId(ev.id)}
                  style={getCardStyle(ev)}
                  className="group rounded-2xl border border-line bg-bg-primary/85 overflow-hidden flex flex-col transition-[transform,opacity,background-color,border-color] duration-150 ease-out hover:-translate-y-0.5"
                >
                  <EventMediaFrame images={ev.images} variant="grid" />

                  <div className={`${previewOnly ? 'p-5 gap-2.5' : 'p-4 gap-2'} flex flex-col flex-1`}>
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
                        rel="noopener noreferrer"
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

          {/* TAB 01: 4 MAJOR EVENTS — COMPACT LIST VIEW */}
          {!previewOnly && activeTab === 'events' && layoutMode === 'list' && (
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
                  className="group rounded-2xl border border-line bg-bg-primary/85 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch transition-[transform,opacity,background-color,border-color] duration-150 ease-out hover:-translate-y-0.5"
                >
                  <EventMediaFrame images={ev.images} variant="list" />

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
                        rel="noopener noreferrer"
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
          {!previewOnly && activeTab === 'honors' && (
            <div className="project-stage-enter py-4 sm:py-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {PROFILE.honors.map((honor, idx) => {
                  const isPresident = idx === 0;
                  const accent = isPresident ? '#f59e0b' : '#3b82f6';
                  const accentSoft = isPresident
                    ? 'rgba(245, 158, 11, 0.14)'
                    : 'rgba(59, 130, 246, 0.14)';
                  const accentBorder = isPresident
                    ? 'rgba(245, 158, 11, 0.45)'
                    : 'rgba(59, 130, 246, 0.45)';
                  const accentTextClass = isPresident
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-blue-600 dark:text-blue-400';

                  return (
                    <div
                      key={honor}
                      style={{
                        backgroundImage: `radial-gradient(circle at 90% 10%, ${accentSoft}, transparent 60%), linear-gradient(155deg, ${accentSoft} 0%, transparent 55%)`,
                      }}
                      className="rounded-2xl border border-line bg-bg-primary/85 p-6 sm:p-7 flex flex-col justify-between gap-5 transition-[transform,opacity,background-color,border-color] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-xl dark:hover:shadow-black/45"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div
                          style={{
                            backgroundColor: accentSoft,
                            borderColor: accentBorder,
                            color: accent,
                          }}
                          className="w-11 h-11 rounded-xl border flex items-center justify-center"
                        >
                          <Award className="w-5 h-5" strokeWidth={1.8} />
                        </div>
                        <span
                          style={{
                            backgroundColor: accentSoft,
                            borderColor: accentBorder,
                          }}
                          className={`font-mono text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full border ${accentTextClass}`}
                        >
                          Academic Honor
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-ink-primary">
                          {honor}
                        </h3>
                        <p className="font-display text-xs sm:text-sm text-ink-secondary leading-relaxed">
                          {PROFILE.school} · College of Computer Studies · Bachelor of Science in Information Technology
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 03: CERTIFICATES */}
          {!previewOnly && activeTab === 'certificates' && (
            <div className="project-stage-enter py-4 sm:py-6">
              <div className="min-h-[260px] rounded-2xl border border-dashed border-line bg-bg-primary/70 p-10 sm:p-14 flex flex-col items-center justify-center text-center gap-3.5">
                <div className="w-12 h-12 rounded-xl border border-line bg-bg-subtle flex items-center justify-center text-ink-secondary">
                  <FileCheck2 className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.015em] text-ink-primary">
                  Certificates
                </h3>
                <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                  Soon · In Progress
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
