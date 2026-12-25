import React, { useEffect } from 'react';
import { X, Printer, Download, ArrowUpRight, Mail, MapPin, GraduationCap } from 'lucide-react';
import { PROFILE, EXPERIENCE, PROJECTS, STACK_CATEGORIES, TECH_STACK } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      style={{ backgroundColor: 'var(--overlay-backdrop)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="w-full max-w-[780px] max-h-[90vh] bg-bg-primary border border-line flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar with PDF Download & Open Redirect */}
        <div className="px-4 sm:px-6 py-4 border-b border-line bg-bg-surface flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs text-ink-muted uppercase">
            RESUME / CV (PDF) // {PROFILE.name.toUpperCase()}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PROFILE.resumePdfUrl}
              download="Olsen_Nathaniel_Cafino_CV.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cta-bg hover:bg-cta-hover text-cta-text font-mono text-xs transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </a>
            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-line bg-bg-primary hover:bg-bg-subtle text-ink-primary font-mono text-xs transition-colors"
            >
              Open PDF
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 border border-line bg-bg-primary hover:bg-bg-subtle text-ink-primary font-mono text-xs transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 border border-line bg-bg-primary hover:bg-bg-subtle text-ink-primary flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close resume preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Sheet Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <div className="border-b border-line pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2
                id="resume-modal-title"
                className="text-2xl font-semibold text-ink-primary tracking-tight"
              >
                {PROFILE.name}
              </h2>
              <p className="font-mono text-xs text-ink-secondary mt-1">
                {PROFILE.role} · Age {PROFILE.age} · Full-Stack &amp; Applied AI
              </p>
            </div>
            <div className="space-y-1 font-mono text-xs text-ink-muted">
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                <span>{PROFILE.email}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {PROFILE.bornLocation} · {PROFILE.secondHome}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>
                  {PROFILE.school} ({PROFILE.degree})
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="font-mono text-xs text-ink-muted uppercase">ENGINEERING SUMMARY</div>
            <p className="text-sm text-ink-secondary leading-relaxed">{PROFILE.overview}</p>
          </div>

          <div className="space-y-3">
            <div className="font-mono text-xs text-ink-muted uppercase">
              EXPERIENCE &amp; LEADERSHIP
            </div>
            {EXPERIENCE.filter((item) => item.kind !== 'education').map((item) => (
              <div key={item.organization} className="border border-line p-4 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="font-semibold text-sm text-ink-primary">
                    {item.role} ·{' '}
                    <span className="font-normal text-ink-secondary">
                      {item.organization}
                      {item.productHighlight ? ` — ${item.productHighlight}` : ''}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-ink-muted">{item.period}</span>
                </div>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {item.descriptionPlaceholder}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <div className="font-mono text-xs text-ink-muted uppercase">SELECTED PROJECTS</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="border border-line p-3.5 space-y-1.5">
                  <div className="font-semibold text-sm text-ink-primary">{proj.title}</div>
                  <div className="font-mono text-[10px] text-ink-muted uppercase">
                    {proj.primaryCategoryLabel}
                  </div>
                  <p className="text-xs text-ink-secondary leading-snug">{proj.subtitle}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="font-mono text-xs text-ink-muted uppercase">
              EDUCATION &amp; HONORS
            </div>
            {EXPERIENCE.filter((item) => item.kind === 'education').map((edu) => (
              <div key={edu.organization} className="border border-line p-4 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="font-semibold text-sm text-ink-primary">
                    {edu.organization} —{' '}
                    <span className="font-normal text-ink-secondary">{edu.role}</span>
                  </div>
                  <span className="font-mono text-xs text-ink-muted">{edu.location}</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {PROFILE.honors.map((honor) => (
                    <span
                      key={honor}
                      className="font-mono text-[11px] px-2 py-0.5 border border-line bg-bg-surface text-ink-primary"
                    >
                      {honor}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <div className="font-mono text-xs text-ink-muted uppercase">TECHNICAL STACK</div>
            <div className="border border-line p-4 space-y-2 text-xs">
              {STACK_CATEGORIES.filter((cat) => cat !== 'All').map((category) => {
                const items = TECH_STACK.filter((t) => t.category === category).map((t) => t.name);
                return (
                  <div key={category} className="flex flex-col sm:flex-row sm:gap-3">
                    <span className="font-mono text-[11px] text-ink-muted uppercase sm:w-44 shrink-0">
                      {category}:
                    </span>
                    <span className="text-ink-secondary">{items.join(', ')}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
