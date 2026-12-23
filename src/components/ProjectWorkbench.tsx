import React, { useState } from 'react';
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { ProjectItem, TECH_STACK } from '../data/portfolioData';
import { TechIcon } from './TechIcon';

const TECH_ICON_BY_NAME = new Map<string, (typeof TECH_STACK)[number]['icon']>(
  TECH_STACK.map((item) => [item.name.toLowerCase(), item.icon])
);

interface ProjectWorkbenchProps {
  projects: ProjectItem[];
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
  kasabot: {
    name: 'KasaBot Rose',
    accent: '#d93870',
    accentStrong: '#be185d',
    sectionBg: 'rgba(217, 56, 112, 0.07)',
    softBg: 'rgba(217, 56, 112, 0.14)',
    panelBg: 'rgba(217, 56, 112, 0.10)',
    glowBg: 'rgba(217, 56, 112, 0.19)',
    swatches: ['#be185d', '#d93870', '#f472b6', '#fda4af', '#fff1f2'],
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
        imageUrl: '/images/Selected_Works/Ovalens/OvaLens_Mechanical.JPG',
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
  kasabot: {
    eyebrow: 'Independent Build · 100% Typed Routes',
    cardBadge: 'Systems & Bot',
    cardDesc:
      'Deterministic slash-command router and AI-assisted workflow dispatcher engineered for reliable team automation.',
    techLine: 'TypeScript · Node.js · Python · OAuth · SQLite · JWT',
    logoUrl: '/images/logos/kasabot-logo.png?v=4',
    showcaseTabs: [
      {
        number: '01',
        title: 'Mobile Translation & Speech UI',
        placeholder:
          'A clean side-by-side mobile mockup of the React Native app showing the KasaBot mascot welcome screen next to an active Cebuano–English translation screen with speech-to-text (STT) input and text-to-speech (TTS) playback controls.',
      },
      {
        number: '02',
        title: 'PyTorch Transformer & Metrics',
        placeholder:
          'A clean visual of the training and evaluation output—such as a loss curve, attention visualization, or benchmark card highlighting BLEU and chrF scores and the subword tokenization pipeline.',
      },
      {
        number: '03',
        title: 'Beam-Search & Flask API',
        placeholder:
          'A terminal or API response preview (such as Postman, curl, or a clean JSON card) showing a live request to the Flask inference endpoint returning autoregressive beam-search decoded Cebuano–English output.',
      },
    ],
  },
  'kawayan-collective': {
    eyebrow: 'Community & Artisan Commerce · MVC + Indexed MySQL',
    cardBadge: 'Full-Stack',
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

export const ProjectWorkbench: React.FC<ProjectWorkbenchProps> = ({
  projects,
  onProjectChange,
  onOpenCaseStudy,
}) => {
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id ?? 'ovalens');
  const [activeTabIdx, setActiveTabIdx] = useState<number>(0);

  const activeProject = projects.find((p) => p.id === selectedId) ?? projects[0];
  if (!activeProject) return null;

  const meta = WORKBENCH_META[activeProject.id] ?? WORKBENCH_META.ovalens;
  const theme = PROJECT_THEMES[activeProject.id] ?? PROJECT_THEMES.ovalens;
  const activeTab = meta.showcaseTabs[activeTabIdx] ?? meta.showcaseTabs[0];
  const techItems = meta.techLine.split(' · ').filter(Boolean);

  const handleSelectProject = (id: string) => {
    setSelectedId(id);
    setActiveTabIdx(0);
    onProjectChange?.(id);
  };

  return (
    <div className="space-y-5 lg:space-y-6">
      {/* 1. CLEAN HORIZONTAL SELECTOR: LOGO — NAME (CENTER) — CLASS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-4">
        {projects.map((project) => {
          const itemMeta = WORKBENCH_META[project.id] ?? WORKBENCH_META.ovalens;
          const itemTheme = PROJECT_THEMES[project.id] ?? PROJECT_THEMES.ovalens;
          const isSelected = project.id === activeProject.id;

          return (
            <button
              key={project.id}
              type="button"
              onClick={() => handleSelectProject(project.id)}
              aria-pressed={isSelected}
              style={
                isSelected
                  ? {
                      backgroundColor: itemTheme.softBg,
                      borderColor: itemTheme.accent,
                      boxShadow: `0 12px 26px -16px ${itemTheme.accent}88`,
                    }
                  : undefined
              }
              className={`group relative rounded-xl border px-3 sm:px-3.5 py-3.5 flex items-center justify-between gap-2.5 cursor-pointer transition-all duration-300 ease-out min-w-0 ${
                isSelected
                  ? '-translate-y-0.5'
                  : 'border-line bg-bg-primary/75 hover:-translate-y-0.5 hover:border-line-strong/35 hover:bg-bg-primary hover:shadow-md dark:hover:shadow-black/40'
              }`}
            >
              {/* Left: Borderless Logo */}
              {itemMeta.logoUrl ? (
                <div className="w-[74px] sm:w-[82px] h-[30px] shrink-0 flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-105">
                  <img
                    src={itemMeta.logoUrl}
                    alt={`${project.title} logo`}
                    decoding="async"
                    className="portrait-hq w-full h-full object-contain select-none"
                  />
                </div>
              ) : (
                <div
                  className="w-[74px] sm:w-[82px] h-[30px] shrink-0 rounded-md flex items-center justify-center gap-1 font-mono text-[10px] transition-transform duration-300 ease-out group-hover:scale-105"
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
              <h3 className="flex-1 text-center font-display text-xs sm:text-[14px] font-semibold tracking-[-0.02em] text-ink-primary whitespace-nowrap truncate">
                {project.title}
              </h3>

              {/* Right: Minimal Class / Category */}
              <span
                className="font-mono text-[10px] font-medium tracking-wide px-2 py-0.5 rounded-full shrink-0 transition-colors duration-200 whitespace-nowrap"
                style={
                  isSelected
                    ? {
                        backgroundColor: itemTheme.softBg,
                        color: itemTheme.accentStrong,
                      }
                    : undefined
                }
              >
                <span className={isSelected ? 'dark:text-zinc-100' : 'text-ink-muted'}>
                  {itemMeta.cardBadge}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* 2. OPEN-CANVAS DETAILS & DYNAMIC SHOWCASE (NO OUTER BOX) */}
      <div
        key={activeProject.id}
        className="project-stage-enter grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
      >
        {/* LEFT COLUMN: DESCRIPTION, TECH STACK, DYNAMIC COMPONENT BUTTONS */}
        <div className="lg:col-span-6 flex flex-col gap-3 min-w-0">
          <div className="space-y-2.5">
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

          {/* Borderless Tech Stack Icons & Labels (single-line friendly) */}
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-x-3 gap-y-1.5">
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

          {/* Dynamic Auto-Sized Component Buttons */}
          <div className="pt-2 border-t border-line/70 space-y-2.5">
            <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-ink-muted">
              Components
            </div>

            <div
              role="tablist"
              aria-label={`${activeProject.title} showcase views`}
              className="grid grid-cols-1 sm:grid-cols-2 gap-2"
            >
              {meta.showcaseTabs.map((tab, idx) => {
                const active = activeTabIdx === idx;
                const tabId = `workbench-tab-${activeProject.id}-${tab.number}`;
                const panelId = `workbench-panel-${activeProject.id}-${tab.number}`;

                return (
                  <button
                    key={tab.number}
                    id={tabId}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={panelId}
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
                    className={`w-full inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-left transition-all duration-200 cursor-pointer min-w-0 ${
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

          {/* Theme-Complementary Case Study Action */}
          {onOpenCaseStudy && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onOpenCaseStudy(activeProject)}
                style={{
                  borderColor: theme.accent,
                  backgroundColor: theme.softBg,
                  color: theme.accentStrong,
                }}
                className="group/cta w-fit inline-flex items-center gap-2 px-4 py-2 rounded-full border font-display text-xs font-semibold tracking-[-0.01em] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
              >
                <span className="dark:text-zinc-100">Read Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5 dark:text-zinc-100 transition-transform duration-200 ease-out group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
              </button>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: STABLE FIXED-RATIO 16:9 VISUAL STAGE */}
        <div
          key={`${activeProject.id}-${activeTab.number}`}
          id={`workbench-panel-${activeProject.id}-${activeTab.number}`}
          role="tabpanel"
          aria-labelledby={`workbench-tab-${activeProject.id}-${activeTab.number}`}
          className="project-stage-enter lg:col-span-6 min-w-0"
        >
          {activeTab.imageUrl ? (
            <div
              className="w-full aspect-[16/9] rounded-2xl border bg-bg-primary/85 overflow-hidden shadow-lg shadow-black/10 dark:shadow-black/45"
              style={{ borderColor: theme.accent }}
            >
              <img
                src={activeTab.imageUrl}
                alt={`${activeProject.title} — ${activeTab.title}`}
                decoding="async"
                className={`portrait-hq w-full h-full ${activeTab.imageClassName ?? 'object-cover object-center'} block`}
              />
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
      </div>
    </div>
  );
};
