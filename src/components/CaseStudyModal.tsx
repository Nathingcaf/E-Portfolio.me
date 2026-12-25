import React, { useEffect } from 'react';
import { X, ArrowUpRight, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { TechIcon, GitHubMark } from './TechIcon';
import { ProjectWireframe } from './ProjectWireframe';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  allProjects: ProjectItem[];
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onSelectProject,
  allProjects,
}) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project || allProjects.length === 0) return null;

  const foundIndex = allProjects.findIndex((p) => p.id === project.id);
  const currentIndex = foundIndex >= 0 ? foundIndex : 0;
  const prevProject =
    allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      style={{ backgroundColor: 'var(--overlay-backdrop)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      {/* Right-hand Monochrome Case Study Drawer */}
      <div
        className="w-full max-w-[720px] h-full bg-bg-primary border-l border-line flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Drawer Top Bar */}
        <div className="px-4 sm:px-6 py-4 border-b border-line bg-bg-surface flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-xs px-2 py-0.5 border border-line bg-bg-primary text-ink-primary shrink-0">
              {project.code}
            </span>
            <span className="font-mono text-xs text-ink-muted uppercase truncate">
              CASE STUDY // {project.primaryCategoryLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 shrink-0 border border-line bg-bg-primary hover:bg-bg-subtle text-ink-primary flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close case study"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Case Study Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
          {/* Title & Metadata Block */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted tracking-wide uppercase">
              <span>{project.roleTag}</span>
              {project.isPlaceholderContent && (
                <span className="px-2 py-0.5 border border-dashed border-ink-muted text-[10px] text-ink-secondary">
                  PLACEHOLDER SCAFFOLD
                </span>
              )}
            </div>

            <div>
              <h2
                id="case-study-title"
                className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink-primary"
              >
                {project.title}
              </h2>
              <p className="text-sm text-ink-muted mt-1">{project.subtitle}</p>
            </div>

            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed border-l-2 border-line-strong pl-4">
              {project.summary}
            </p>

            {/* Tech Stack Used + GitHub Repo Redirect */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech.name}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 border font-mono text-xs text-ink-primary ${
                      tech.isPlaceholder
                        ? 'border-dashed border-ink-muted bg-bg-surface'
                        : 'border-line bg-bg-surface'
                    }`}
                  >
                    <TechIcon icon={tech.icon} className="w-3.5 h-3.5 text-ink-primary" />
                    {tech.name}
                  </span>
                ))}
              </div>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-cta-bg hover:bg-cta-hover text-cta-text font-mono text-xs transition-colors"
              >
                <GitHubMark className="w-3.5 h-3.5" />
                <span>{project.githubLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Images Placeholder Frame */}
          <div className="border border-line">
            <ProjectWireframe
              code={project.code}
              title={project.title}
              imageSlots={project.imageSlots}
            />
          </div>

          {/* 01 // PROBLEM & CONSTRAINTS */}
          <section className="space-y-4 pt-2 border-t border-line">
            <div className="font-mono text-xs text-ink-muted uppercase tracking-wider">
              01 // PROBLEM &amp; DESIGN GOALS
            </div>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {project.caseStudy.problem}
            </p>
            <div className="bg-bg-surface border border-line p-4 space-y-2">
              <div className="font-mono text-[11px] text-ink-muted uppercase">
                KEY REQUIREMENTS [PLACEHOLDER]
              </div>
              <ul className="space-y-2">
                {project.caseStudy.constraints.map((constraint) => (
                  <li
                    key={constraint}
                    className="flex items-start gap-2.5 text-sm text-ink-primary"
                  >
                    <Check className="w-4 h-4 text-ink-primary shrink-0 mt-0.5" />
                    <span>{constraint}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 02 // ARCHITECTURE */}
          <section className="space-y-4 pt-6 border-t border-line">
            <div className="font-mono text-xs text-ink-muted uppercase tracking-wider">
              02 // SYSTEM ARCHITECTURE
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.caseStudy.architectureNodes.map((node) => (
                <div
                  key={node.stage}
                  className="border border-line bg-bg-primary p-4 flex flex-col justify-between gap-2"
                >
                  <span className="font-mono text-[11px] text-ink-muted">
                    {node.stage}
                  </span>
                  <div className="font-medium text-sm text-ink-primary">
                    {node.title}
                  </div>
                  <div className="font-mono text-xs text-ink-secondary pt-2 border-t border-line">
                    {node.spec}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed">
              {project.caseStudy.architectureSummary}
            </p>
          </section>

          {/* 03 // KEY TRADE-OFFS */}
          <section className="space-y-4 pt-6 border-t border-line">
            <div className="font-mono text-xs text-ink-muted uppercase tracking-wider">
              03 // KEY ENGINEERING TRADE-OFFS
            </div>
            <div className="space-y-3">
              {project.caseStudy.tradeoffs.map((item) => (
                <div
                  key={item.decision}
                  className="border border-line bg-bg-surface p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-ink-primary">
                      {item.decision}
                    </h4>
                    <span className="font-mono text-[11px] text-ink-muted">
                      ALT: {item.alternative}
                    </span>
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {item.rationale}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 04 // MEASURABLE OUTCOME */}
          <section className="space-y-4 pt-6 border-t border-line">
            <div className="font-mono text-xs text-ink-muted uppercase tracking-wider">
              04 // MEASURABLE OUTCOME
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.caseStudy.outcomes.map((metric) => (
                <div
                  key={metric.label}
                  className="border border-dashed border-ink-muted bg-bg-primary p-4 space-y-1.5"
                >
                  <div className="font-mono text-xl font-semibold text-ink-primary tracking-tight">
                    {metric.value}
                  </div>
                  <div className="text-xs font-semibold text-ink-primary uppercase tracking-wide">
                    {metric.label}
                  </div>
                  <p className="text-xs text-ink-muted leading-snug">{metric.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky Drawer Footer Navigation */}
        <div className="px-6 py-4 border-t border-line bg-bg-surface flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Prev: {prevProject.title}
          </button>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
          >
            Next: {nextProject.title}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
