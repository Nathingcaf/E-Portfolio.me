import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, Image as ImageIcon, Lock, Maximize2 } from 'lucide-react';
import { ProjectItem, TECH_STACK } from '../data/portfolioData';
import { TechIcon, TechIconKey } from './TechIcon';
import { useImagePreloader } from '../hooks/useImagePreloader';

const TECH_ICON_BY_NAME = new Map<string, TechIconKey>([
  ...TECH_STACK.map((item): [string, TechIconKey] => [item.name.toLowerCase(), item.icon]),
  ['java swing', 'javaswing'],
  ['jdbc', 'jdbc'],
]);

interface ProjectWorkbenchProps {
  projects: ProjectItem[];
  selectedProjectId?: string;
  onProjectChange?: (projectId: string) => void;
  onOpenCaseStudy?: (project: ProjectItem) => void;
}

interface ShowcaseTab {
  number: string;
  title: string;
  placeholder: string;
  imageUrl?: string;
  imageClassName?: string;
}

export interface ProjectTheme {
  name: string;
  accent: string;
  accentStrong: string;
  sectionBg: string;
  softBg: string;
  panelBg: string;
  glowBg: string;
  swatches: string[];
}

export const PROJECT_THEMES: Record<string, ProjectTheme> = {
  ovalens: {
    name: 'Duck Palette',
    accent: '#668b61',
    accentStrong: '#4c5e40',
    sectionBg: 'rgba(102, 139, 97, 0.08)',
    softBg: 'rgba(102, 139, 97, 0.16)',
    panelBg: 'rgba(102, 139, 97, 0.12)',
    glowBg: 'rgba(102, 139, 97, 0.22)',
    swatches: ['#c7a46e', '#4c5e40', '#668b61', '#51382d', '#45270e'],
  },
  quorum: {
    name: 'Civic Royal Blue',
    accent: '#2563eb',
    accentStrong: '#1d4ed8',
    sectionBg: 'rgba(37, 99, 235, 0.08)',
    softBg: 'rgba(37, 99, 235, 0.14)',
    panelBg: 'rgba(37, 99, 235, 0.11)',
    glowBg: 'rgba(37, 99, 235, 0.20)',
    swatches: ['#0f172a', '#1d4ed8', '#2563eb', '#7dd3fc', '#f8fafc'],
  },
  'kawayan-collective': {
    name: 'Bamboo Palette',
    accent: '#47d666',
    accentStrong: '#2b8a3e',
    sectionBg: 'rgba(71, 214, 102, 0.08)',
    softBg: 'rgba(71, 214, 102, 0.15)',
    panelBg: 'rgba(71, 214, 102, 0.11)',
    glowBg: 'rgba(71, 214, 102, 0.20)',
    swatches: ['#47d666', '#6cd654', '#9ad04c', '#c1df51', '#cbdd6e'],
  },
};

const WORKBENCH_META: Record<
  string,
  {
    eyebrow?: string;
    cardBadge: string;
    cardHook?: string;
    cardDesc: string;
    techLine: string;
    logoUrl?: string;
    locked?: boolean;
    showcaseTabs: ShowcaseTab[];
  }
> = {
  ovalens: {
    cardBadge: 'Applied AI',
    cardHook:
      'What does an edge-AI rig that inspects, classifies, and sorts duck eggs in real time actually look like?',
    cardDesc:
      'Possible and Built with Team DevIn to replace tedious manual egg candling, OvaLens pairs a custom ESP32 conveyor and LED chamber with an ONNX-quantized YOLO model, turning a slow, error-prone hatchery bottleneck into a fast, offline-first sorting and analytics pipeline.',
    techLine: 'YOLOv8 · OpenCV · PyTorch · FastAPI · Expo · React Native · TypeScript',
    logoUrl: '/images/logos/ovalens-logo.png?v=2',
    showcaseTabs: [
      {
        number: '01',
        title: 'Candling & Sorting Rig',
        imageUrl: '/images/Selected_Works/Ovalens/OvaLens_Mechanical.JPG?v=2',
        imageClassName: 'object-cover object-[50%_75%]',
        placeholder:
          'A clean, well-lit photo of the physical candling chamber and 3D-printed conveyor rig showing the NEMA stepper motor, ESP32 setup, and egg cradles in action.',
      },
      {
        number: '02',
        title: 'YOLO-cls Live Inference',
        imageUrl: '/images/Selected_Works/Ovalens/Fertile.png',
        imageClassName: 'object-cover object-center',
        placeholder:
          'A screen capture of the real-time candling camera feed displaying the illuminated duck egg with its YOLO bounding box, fertility classification label (Fertile / Infertile), confidence score, and sub-50ms inference latency overlay.',
      },
      {
        number: '03',
        title: 'Edge Control & Offline Sync',
        imageUrl: '/images/Selected_Works/Ovalens/3.png?v=2',
        imageClassName: 'object-contain object-center bg-[#f3f4f6]',
        placeholder:
          'A screenshot of the native edge application dashboard showing live batch counts, sorting status, and local data persistence and sync indicators.',
      },
      {
        number: '04',
        title: 'Batch Telemetry & Analytics',
        imageUrl: '/images/Selected_Works/Ovalens/4.png?v=3',
        imageClassName: 'object-contain object-center bg-white',
        placeholder:
          'A screenshot of the OvaLens web analytics dashboard displaying recorded scans, fertile versus infertile classifications, and batch-level Day 10 hatchery telemetry.',
      },
    ],
  },
  quorum: {
    cardBadge: 'Full-Stack',
    cardHook:
      'What does a transparent, tamper-resistant student council election look like without relying on paper ballots?',
    cardDesc:
      'Built with Java Swing, JDBC, and MySQL under an MVC/DAO architecture, Quorum streamlines institutional student elections with SHA-256 hashed authentication, admin voter verification, automatic date-driven lifecycle tracking, role-based dashboards, and guided candidacy filing.',
    techLine: 'Java · Java Swing · JDBC · MySQL',
    logoUrl: '/images/logos/quorum-logo.png?v=2',
    showcaseTabs: [
      {
        number: '01',
        title: 'Role-Based Auth Portal',
        imageUrl: '/images/Selected_Works/Quorum/01_quorum_login.png?v=3',
        imageClassName: 'object-cover object-center',
        placeholder:
          'Split login portal for student voters and administrators featuring role-based access, account verification messaging, and live election lifecycle highlights.',
      },
      {
        number: '02',
        title: 'Admin & Election Lifecycle',
        imageUrl: '/images/Selected_Works/Quorum/02_quorum_dashboard.png?v=3',
        imageClassName: 'object-cover object-center',
        placeholder:
          'Admin account management console with voter approval controls paired with a student portal preview displaying Active and Coming elections.',
      },
      {
        number: '03',
        title: 'Ballot Voting & Candidacy',
        imageUrl: '/images/Selected_Works/Quorum/03_quorum_voting_and_apply.png?v=3',
        imageClassName: 'object-cover object-center',
        placeholder:
          'Interactive ballot casting form alongside the candidacy filing panel for students applying to open council positions.',
      },
    ],
  },
  'kawayan-collective': {
    eyebrow: 'Community & Artisan Commerce · MVC + Indexed MySQL',
    cardBadge: 'Full-Stack',
    locked: true,
    cardDesc:
      'Full-stack digital storefront and artisan showcase built to highlight handcrafted Philippine bamboo products.',
    techLine: 'PHP · CodeIgniter · MySQL · JavaScript · AJAX · Bootstrap CSS · HTML5 · CSS3',
    showcaseTabs: [
      {
        number: '01',
        title: 'Storefront & Artisan Catalog',
        placeholder:
          'A clean desktop and mobile view of the Kawayan Collective storefront showcasing featured bamboo crafts, category filtering, and artisan guild highlights.',
      },
      {
        number: '02',
        title: 'Product Detail & Provenance',
        placeholder:
          'A screenshot of a craft product view displaying pricing, live stock status, and artisan guild provenance details.',
      },
      {
        number: '03',
        title: 'Admin Inventory & MySQL Layer',
        placeholder:
          'A screenshot of the CodeIgniter inventory dashboard or database catalog view showing product management and indexed category queries.',
      },
    ],
  },
};

const ALL_PROJECT_MEDIA_URLS = Object.values(WORKBENCH_META).flatMap((m) => [
  ...(m.logoUrl ? [m.logoUrl] : []),
  ...m.showcaseTabs.map((t) => t.imageUrl ?? '').filter(Boolean),
]);

export const ProjectWorkbench: React.FC<ProjectWorkbenchProps> = ({
  projects,
  selectedProjectId,
  onProjectChange,
}) => {
  const [internalSelectedId, setInternalSelectedId] = useState<string>(
    projects[0]?.id ?? 'ovalens'
  );
  const [activeTabIdx, setActiveTabIdx] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const selectedId = selectedProjectId ?? internalSelectedId;

  useImagePreloader(ALL_PROJECT_MEDIA_URLS);

  useEffect(() => {
    setActiveTabIdx(0);
    setLightboxOpen(false);
  }, [selectedId]);

  const activeProject = projects.find((p) => p.id === selectedId) ?? projects[0];
  if (!activeProject) return null;

  const meta = WORKBENCH_META[activeProject.id] ?? WORKBENCH_META.ovalens;
  const theme = PROJECT_THEMES[activeProject.id] ?? PROJECT_THEMES.ovalens;
  const activeTab = meta.showcaseTabs[activeTabIdx] ?? meta.showcaseTabs[0];
  const techItems = meta.techLine.split(' · ').filter(Boolean);
  const allTabsHaveImages =
    meta.showcaseTabs.length > 1 && meta.showcaseTabs.every((t) => Boolean(t.imageUrl));

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowLeft') {
        setActiveTabIdx(
          (prev) => (prev - 1 + meta.showcaseTabs.length) % meta.showcaseTabs.length
        );
      } else if (e.key === 'ArrowRight') {
        setActiveTabIdx((prev) => (prev + 1) % meta.showcaseTabs.length);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, meta.showcaseTabs.length]);

  const handleSelectProject = (id: string) => {
    setInternalSelectedId(id);
    setActiveTabIdx(0);
    setLightboxOpen(false);
    onProjectChange?.(id);
  };

  const handleProjectTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleSelectProject(projects[(idx + 1) % projects.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleSelectProject(projects[(idx - 1 + projects.length) % projects.length].id);
    }
  };

  const handleComponentTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveTabIdx((idx + 1) % meta.showcaseTabs.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTabIdx((idx - 1 + meta.showcaseTabs.length) % meta.showcaseTabs.length);
    }
  };

  const handlePrevTab = () => {
    setActiveTabIdx(
      (prev) => (prev - 1 + meta.showcaseTabs.length) % meta.showcaseTabs.length
    );
  };

  const handleNextTab = () => {
    setActiveTabIdx((prev) => (prev + 1) % meta.showcaseTabs.length);
  };

  const renderShowcase = (isMobileInline: boolean) => (
    <div key={`${activeProject.id}-${isMobileInline ? 'm' : 'd'}`} className="project-stage-enter relative">
      {meta.locked && (
        <div className="absolute inset-0 z-20 flex items-center justify-center p-3 sm:p-4 pointer-events-auto">
          <div
            className="max-w-sm w-full rounded-2xl border px-5 py-5 sm:px-6 sm:py-6 text-center backdrop-blur-md shadow-xl shadow-black/15 dark:shadow-black/50 space-y-3"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--bg-primary) 78%, transparent)',
              borderColor: `${theme.accent}88`,
            }}
          >
            <div
              className="mx-auto w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border flex items-center justify-center shadow-sm"
              style={{
                backgroundColor: theme.softBg,
                borderColor: `${theme.accent}88`,
                color: theme.accentStrong,
              }}
            >
              <Lock className="w-5 h-5 dark:brightness-125" aria-hidden="true" />
            </div>

            <div className="space-y-1">
              <div
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] dark:brightness-125"
                style={{ color: theme.accentStrong }}
              >
                Locked · Not Yet Unlocked
              </div>
              <h4 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink-primary">
                {activeProject.title}
              </h4>
              <p className="font-display text-xs sm:text-[13px] leading-relaxed text-ink-secondary">
                Codebase and screenshots are still being gathered. Check back soon to unlock this project showcase.
              </p>
            </div>
          </div>
        </div>
      )}

      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center transition-[transform,opacity] duration-200 ease-out ${
          meta.locked
            ? 'blur-[7px] opacity-55 select-none pointer-events-none scale-[0.99]'
            : ''
        }`}
        aria-hidden={meta.locked || undefined}
      >
        {/* DETAILS COLUMN: BELOW IMAGE ON MOBILE, LEFT ON DESKTOP */}
        <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col gap-3 min-w-0">
          <div className="space-y-2.5 text-left">
            {meta.eyebrow && (
              <div
                className="font-mono text-[11px] font-medium tracking-wide dark:brightness-125"
                style={{ color: theme.accentStrong }}
              >
                {meta.eyebrow}
              </div>
            )}

            {meta.cardHook && (
              <p className="font-display text-[15px] sm:text-base font-medium leading-[1.45] tracking-[-0.01em] text-ink-primary">
                {meta.cardHook}
              </p>
            )}

            <p className="font-display text-[13px] sm:text-sm font-normal leading-[1.7] text-ink-secondary">
              {meta.cardDesc}
            </p>
          </div>

          {/* Borderless Tech Stack Icons & Labels (compact centered wrap on mobile, single-line on desktop) */}
          <div className="flex flex-wrap justify-center lg:justify-start items-center gap-x-3.5 gap-y-2 lg:gap-x-3 lg:gap-y-1.5">
            {techItems.map((tech) => {
              const iconKey = TECH_ICON_BY_NAME.get(tech.toLowerCase());
              return (
                <div
                  key={tech}
                  className="group shrink-0 inline-flex items-center gap-1 transition-transform duration-200 ease-out hover:-translate-y-0.5 cursor-default select-none"
                >
                  {iconKey && (
                    <span className="inline-flex shrink-0 transition-transform duration-200 ease-out group-hover:scale-115 group-hover:-rotate-6">
                      <TechIcon icon={iconKey} colored className="w-3.5 h-3.5 shrink-0" />
                    </span>
                  )}
                  <span className="font-sans text-[11px] font-medium tracking-[-0.01em] text-ink-primary whitespace-nowrap transition-transform duration-200 ease-out group-hover:translate-x-0.5">
                    {tech}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Dynamic Component Buttons (Desktop only — mobile uses image label + thumbnail filmstrip) */}
          {!isMobileInline && (
            <div className="pt-2 border-t border-line/70 space-y-2.5">
              <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-ink-muted">
                Components
              </div>

              <div
                role="tablist"
                aria-label={`${activeProject.title} showcase views`}
                className="grid grid-cols-2 gap-2"
              >
                {meta.showcaseTabs.map((tab, idx) => {
                  const active = activeTabIdx === idx;
                  const tabId = `workbench-tab-${activeProject.id}-${tab.number}-d`;
                  const panelId = `workbench-panel-${activeProject.id}-${tab.number}-d`;

                  return (
                    <button
                      key={tab.number}
                      id={tabId}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-controls={panelId}
                      tabIndex={active ? 0 : -1}
                      onKeyDown={(e) => handleComponentTabKeyDown(e, idx)}
                      onClick={() => setActiveTabIdx(idx)}
                      style={
                        active
                          ? {
                              backgroundColor: theme.accentStrong,
                              borderColor: theme.accentStrong,
                              color: '#ffffff',
                              boxShadow: `0 8px 18px -10px ${theme.accent}aa`,
                            }
                          : undefined
                      }
                      className={`w-full min-h-[44px] inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-left transition-[transform,opacity,background-color,border-color] duration-150 ease-out active:scale-[0.98] cursor-pointer min-w-0 ${
                        active
                          ? '-translate-y-0.5'
                          : 'border-line bg-bg-primary/80 text-ink-secondary hover:bg-bg-primary hover:text-ink-primary hover:border-line-strong/35'
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] font-semibold shrink-0 ${
                          active ? 'text-white/85' : 'text-ink-muted'
                        }`}
                      >
                        {tab.number}
                      </span>
                      <span className="font-display text-xs font-medium leading-tight truncate">
                        {tab.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Locked Case Study Button */}
          <div className="pt-1">
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Case study layout is being finalized"
              style={{
                borderColor: `${theme.accent}66`,
                backgroundColor: theme.softBg,
                color: theme.accentStrong,
              }}
              className="w-full sm:w-fit justify-center inline-flex items-center gap-2 px-4 py-2.5 sm:py-2 rounded-full border font-display text-xs font-semibold tracking-[-0.01em] opacity-65 cursor-not-allowed select-none"
            >
              <Lock className="w-3.5 h-3.5 dark:text-zinc-200 shrink-0" />
              <span className="dark:text-zinc-200">Read Case Study</span>
            </button>
          </div>
        </div>

        {/* VISUAL STAGE COLUMN: FIRST ON MOBILE, RIGHT ON DESKTOP */}
        <div className="order-1 lg:order-2 lg:col-span-6 min-w-0 space-y-2.5">
          <div
            id={`workbench-panel-${activeProject.id}-${activeTab.number}-${isMobileInline ? 'm' : 'd'}`}
            role="tabpanel"
            aria-labelledby={isMobileInline ? undefined : `workbench-tab-${activeProject.id}-${activeTab.number}-d`}
          >
            {activeTab.imageUrl ? (
              <div
                className="group/stage relative w-full aspect-[16/9] rounded-2xl border bg-bg-primary/85 overflow-hidden shadow-lg shadow-black/10 dark:shadow-black/45"
                style={{ borderColor: theme.accent }}
              >
                {meta.showcaseTabs.map((tab, i) => {
                  if (!tab.imageUrl) return null;
                  const isCurrent = i === activeTabIdx;
                  return (
                    <img
                      key={tab.imageUrl}
                      src={tab.imageUrl}
                      alt={`${activeProject.title} — ${tab.title}`}
                      width={1920}
                      height={1080}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      aria-hidden={!isCurrent}
                      className={`portrait-hq absolute inset-0 w-full h-full ${tab.imageClassName ?? 'object-cover object-center'} block transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                        isCurrent ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
                      }`}
                    />
                  );
                })}

                {allTabsHaveImages && (
                  <>
                    {/* Subtle bottom scrim for clean component label legibility on mobile */}
                    <div
                      className="lg:hidden pointer-events-none absolute inset-x-0 bottom-0 h-12 z-[2] bg-gradient-to-t from-black/70 via-black/30 to-transparent"
                      aria-hidden="true"
                    />
                    <span className="lg:hidden pointer-events-none absolute bottom-2 left-2.5 right-11 z-10 truncate font-display text-[11px] font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] select-none">
                      {activeTab.title}
                    </span>

                    <span className="absolute top-2 right-2 z-10 px-2 py-0.5 rounded-full bg-black/55 text-white font-mono text-[10px] font-medium backdrop-blur-xs select-none">
                      {activeTab.number} / 0{meta.showcaseTabs.length}
                    </span>
                    <button
                      type="button"
                      onClick={handlePrevTab}
                      aria-label="Previous component preview"
                      className="absolute left-1.5 sm:left-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/45 hover:bg-black/75 text-white backdrop-blur-xs flex items-center justify-center opacity-85 lg:opacity-0 lg:group-hover/stage:opacity-100 focus-visible:opacity-100 transition-[opacity,background-color,transform] duration-150 ease-out active:scale-[0.95] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextTab}
                      aria-label="Next component preview"
                      className="absolute right-1.5 sm:right-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/45 hover:bg-black/75 text-white backdrop-blur-xs flex items-center justify-center opacity-85 lg:opacity-0 lg:group-hover/stage:opacity-100 focus-visible:opacity-100 transition-[opacity,background-color,transform] duration-150 ease-out active:scale-[0.95] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                {/* Fullscreen / Expand Preview Button (Both Mobile & Web) */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxOpen(true);
                  }}
                  aria-label={`Expand ${activeProject.title} — ${activeTab.title} fullscreen`}
                  title="Expand image"
                  className="absolute bottom-2 right-2 z-20 w-8 h-8 rounded-lg bg-black/55 hover:bg-black/80 text-white backdrop-blur-xs flex items-center justify-center transition-[background-color,transform,opacity] duration-150 ease-out active:scale-[0.95] cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div
                className="w-full aspect-[16/9] rounded-2xl border border-dashed bg-bg-primary/65 flex flex-col items-center justify-center text-center px-6 sm:px-10 py-6 gap-3.5 shadow-sm transition-colors duration-200 overflow-hidden"
                style={{
                  borderColor: theme.accent,
                  backgroundImage:
                    'linear-gradient(to right, var(--border-hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--border-hairline) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl border flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: theme.softBg,
                    borderColor: theme.accent,
                    color: theme.accentStrong,
                  }}
                >
                  <ImageIcon className="w-5 h-5 dark:brightness-125" aria-hidden="true" />
                </div>

                <div className="space-y-2 max-w-lg">
                  <div
                    className="inline-block font-mono text-[10px] font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded-full border"
                    style={{
                      backgroundColor: theme.softBg,
                      borderColor: theme.accent,
                      color: theme.accentStrong,
                    }}
                  >
                    <span className="dark:brightness-125">Photo Placeholder</span>
                  </div>
                  <h4 className="font-sans text-base sm:text-lg font-semibold tracking-tight text-ink-primary">
                    {activeTab.number} · {activeTab.title}
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {activeTab.placeholder}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Thumbnail Filmstrip */}
          {allTabsHaveImages && (
            <div
              aria-label={`${activeProject.title} component image previews`}
              className={`grid gap-2 ${meta.showcaseTabs.length === 3 ? 'grid-cols-3' : 'grid-cols-4'}`}
            >
              {meta.showcaseTabs.map((tab, idx) => {
                const isActive = activeTabIdx === idx;
                return (
                  <button
                    key={tab.number}
                    type="button"
                    onClick={() => setActiveTabIdx(idx)}
                    aria-label={`Preview ${tab.number} ${tab.title}`}
                    aria-pressed={isActive}
                    style={
                      isActive
                        ? {
                            borderColor: theme.accent,
                            boxShadow: `0 0 0 1px ${theme.accent}`,
                          }
                        : undefined
                    }
                    className={`group/thumb relative h-[50px] sm:h-[58px] rounded-xl overflow-hidden border bg-bg-primary/80 transition-[transform,opacity,background-color,border-color] duration-150 ease-out active:scale-[0.98] cursor-pointer ${
                      isActive
                        ? 'opacity-100 -translate-y-0.5 shadow-sm'
                        : 'border-line opacity-65 hover:opacity-100 hover:-translate-y-0.5'
                    }`}
                  >
                    <img
                      src={tab.imageUrl}
                      alt={`${activeProject.title} ${tab.title} thumbnail`}
                      width={320}
                      height={180}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full ${tab.imageClassName ?? 'object-cover object-center'} block transition-transform duration-200 ease-out group-hover/thumb:scale-105`}
                    />
                    <span
                      className={`absolute bottom-1 left-1 px-1.5 py-0.5 rounded font-mono text-[9px] font-semibold leading-none ${
                        isActive ? 'text-white' : 'bg-black/60 text-white/90'
                      }`}
                      style={isActive ? { backgroundColor: theme.accentStrong } : undefined}
                    >
                      {tab.number}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* 1A. MOBILE COMPACT SELECTOR ROW: ACTIVE = LOGO + FULL NAME BELOW, INACTIVE = FULL NAME */}
      <div className="flex lg:hidden items-stretch gap-2" role="tablist" aria-label="Selected projects">
        {projects.map((project, idx) => {
          const itemMeta = WORKBENCH_META[project.id] ?? WORKBENCH_META.ovalens;
          const itemTheme = PROJECT_THEMES[project.id] ?? PROJECT_THEMES.ovalens;
          const isSelected = project.id === activeProject.id;

          return (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onKeyDown={(e) => handleProjectTabKeyDown(e, idx)}
              onClick={() => handleSelectProject(project.id)}
              style={
                isSelected
                  ? {
                      backgroundColor: itemTheme.softBg,
                      borderColor: itemTheme.accent,
                      boxShadow: `0 8px 20px -12px ${itemTheme.accent}99`,
                    }
                  : undefined
              }
              className={`min-h-[44px] rounded-xl border px-2 py-2 flex items-center justify-center cursor-pointer transition-[transform,opacity,background-color,border-color] duration-150 ease-out active:scale-[0.98] min-w-0 ${
                isSelected
                  ? 'flex-[1.35] flex-col gap-1'
                  : 'flex-1 border-line bg-bg-primary/65 opacity-80 hover:opacity-100'
              }`}
            >
              {isSelected ? (
                <>
                  {itemMeta.logoUrl ? (
                    <img
                      src={itemMeta.logoUrl}
                      alt={`${project.title} logo`}
                      decoding="async"
                      className="h-5 w-auto max-w-[68px] shrink-0 object-contain select-none"
                    />
                  ) : (
                    <Lock
                      className="w-4 h-4 shrink-0 dark:text-zinc-100"
                      style={{ color: itemTheme.accentStrong }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="font-display text-[11px] font-semibold leading-tight text-ink-primary text-center whitespace-normal break-words">
                    {project.title}
                  </span>
                </>
              ) : (
                <span className="inline-flex flex-col items-center justify-center gap-0.5 text-center">
                  {itemMeta.locked && (
                    <Lock className="w-3 h-3 shrink-0 text-ink-muted" aria-hidden="true" />
                  )}
                  <span className="font-display text-[11px] font-medium leading-tight text-ink-secondary whitespace-normal break-words">
                    {project.title}
                  </span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 1B. MOBILE SHOWCASE: IMAGE + LABEL + FILMSTRIP -> INFO -> ONE-LINER STACK -> LOCKED CASE STUDY */}
      <div className="lg:hidden">
        {renderShowcase(true)}
      </div>

      {/* 2A. DESKTOP HORIZONTAL 3-COL SELECTOR */}
      <div className="hidden lg:grid lg:grid-cols-3 gap-4" role="tablist" aria-label="Selected projects">
        {projects.map((project, idx) => {
          const itemMeta = WORKBENCH_META[project.id] ?? WORKBENCH_META.ovalens;
          const itemTheme = PROJECT_THEMES[project.id] ?? PROJECT_THEMES.ovalens;
          const isSelected = project.id === activeProject.id;

          return (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onKeyDown={(e) => handleProjectTabKeyDown(e, idx)}
              onClick={() => handleSelectProject(project.id)}
              style={
                isSelected
                  ? {
                      backgroundColor: itemTheme.softBg,
                      borderColor: itemTheme.accent,
                      boxShadow: `0 12px 26px -16px ${itemTheme.accent}88`,
                    }
                  : undefined
              }
              className={`group relative w-full min-h-[58px] rounded-xl border px-3.5 py-3.5 flex items-center justify-between gap-2.5 cursor-pointer transition-[transform,opacity,background-color,border-color] duration-150 ease-out active:scale-[0.98] min-w-0 ${
                isSelected
                  ? '-translate-y-0.5'
                  : 'border-line bg-bg-primary/75 hover:-translate-y-0.5 hover:border-line-strong/35 hover:bg-bg-primary hover:shadow-md dark:hover:shadow-black/40'
              }`}
            >
              {/* Left: Borderless Logo */}
              {itemMeta.logoUrl ? (
                <div className="w-[82px] h-[30px] shrink-0 flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-105">
                  <img
                    src={itemMeta.logoUrl}
                    alt={`${project.title} logo`}
                    decoding="async"
                    className="portrait-hq w-full h-full object-contain select-none"
                  />
                </div>
              ) : (
                <div
                  className="w-[82px] h-[30px] shrink-0 rounded-md flex items-center justify-center gap-1 font-mono text-[10px] transition-transform duration-300 ease-out group-hover:scale-105"
                  style={{
                    backgroundColor: itemTheme.softBg,
                    color: itemTheme.accentStrong,
                  }}
                >
                  <ImageIcon className="w-3 h-3 shrink-0 dark:brightness-125" aria-hidden="true" />
                  <span className="dark:brightness-125 uppercase tracking-wider">Logo</span>
                </div>
              )}

              {/* Center: Project Name */}
              <h3 className="flex-1 text-center font-display text-[14px] font-semibold tracking-[-0.02em] text-ink-primary whitespace-nowrap truncate">
                {project.title}
              </h3>

              {/* Right: Minimal Class / Category */}
              <span
                className="inline-flex items-center gap-1 font-mono text-[10px] font-medium tracking-wide px-2 py-0.5 rounded-full shrink-0 transition-colors duration-200 whitespace-nowrap"
                style={
                  isSelected
                    ? {
                        backgroundColor: itemTheme.softBg,
                        color: itemTheme.accentStrong,
                      }
                    : undefined
                }
              >
                {itemMeta.locked && (
                  <Lock
                    className={`w-2.5 h-2.5 shrink-0 ${isSelected ? 'dark:text-zinc-100' : 'text-ink-muted'}`}
                    aria-hidden="true"
                  />
                )}
                <span className={isSelected ? 'dark:text-zinc-100' : 'text-ink-muted'}>
                  {itemMeta.locked ? 'Locked' : itemMeta.cardBadge}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* 2B. DESKTOP OPEN-CANVAS DETAILS & DYNAMIC SHOWCASE */}
      <div className="hidden lg:block">
        {renderShowcase(false)}
      </div>

      {/* 3. FULLSCREEN IMAGE LIGHTBOX (PORTALED TO BODY SO PARENT TRANSFORMS NEVER TRAP FIXED POSITION) */}
      {lightboxOpen && activeTab.imageUrl && typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.title} — ${activeTab.title} fullscreen view`}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6 gap-4"
          >
            {/* Top info row */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl flex items-center justify-between gap-3 text-white"
            >
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-widest text-white/65">
                  {activeProject.title}
                </div>
                <div className="font-display text-sm sm:text-base font-semibold truncate">
                  {activeTab.title}
                </div>
              </div>
              <span className="font-mono text-xs text-white/80 shrink-0">
                {activeTab.number} / 0{meta.showcaseTabs.length}
              </span>
            </div>

            {/* Expanded image with prev/next arrows */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl flex items-center justify-center"
            >
              <img
                src={activeTab.imageUrl}
                alt={`${activeProject.title} — ${activeTab.title}`}
                className="max-w-full max-h-[68vh] sm:max-h-[72vh] w-auto h-auto object-contain rounded-xl shadow-2xl"
              />
              {allTabsHaveImages && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevTab}
                    aria-label="Previous image"
                    className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/55 hover:bg-black/80 text-white backdrop-blur-xs flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextTab}
                    aria-label="Next image"
                    className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/55 hover:bg-black/80 text-white backdrop-blur-xs flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Back to Selected Works button */}
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-zinc-900 hover:bg-zinc-200 font-display text-xs sm:text-sm font-semibold shadow-lg transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Selected Works</span>
            </button>
          </div>,
          document.body
        )}
    </div>
  );
};
