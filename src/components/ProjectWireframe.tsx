import React from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ProjectWireframeProps {
  code: string;
  title: string;
  imageSlots: string[];
  tall?: boolean;
}

export const ProjectWireframe: React.FC<ProjectWireframeProps> = ({
  code,
  title,
  imageSlots,
  tall = false,
}) => {
  return (
    <div
      className={`relative w-full ${
        tall ? 'h-56 sm:h-full min-h-[240px]' : 'h-52'
      } bg-bg-surface overflow-hidden select-none`}
    >
      {/* Subtle 24px architectural grid pattern in strict monochrome */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border-hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--border-hairline) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Structured Monochrome Image Placeholder Frame */}
      <div className="relative z-10 h-full p-4 flex flex-col justify-between gap-2.5">
        {/* Top Chrome Bar */}
        <div className="flex items-center justify-between bg-bg-primary border border-line px-2.5 py-1">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-ink-primary inline-block" />
            <span className="w-1.5 h-1.5 border border-ink-muted inline-block" />
            <span className="font-mono text-[10px] tracking-wider text-ink-muted uppercase ml-1">
              {code} // {title.toUpperCase()}
            </span>
          </div>
          <span className="font-mono text-[10px] text-ink-secondary uppercase">
            [IMAGES PLACEHOLDER]
          </span>
        </div>

        {/* Center Architectural Dropzone Frame */}
        <div className="flex-1 bg-bg-primary/90 border border-dashed border-ink-muted/70 p-4 flex flex-col items-center justify-center text-center relative">
          {/* Corner Crosshairs */}
          <span className="absolute top-1.5 left-1.5 w-2 h-2 border-t border-l border-ink-primary" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 border-t border-r border-ink-primary" />
          <span className="absolute bottom-1.5 left-1.5 w-2 h-2 border-b border-l border-ink-primary" />
          <span className="absolute bottom-1.5 right-1.5 w-2 h-2 border-b border-r border-ink-primary" />

          <div className="w-8 h-8 border border-line bg-bg-surface flex items-center justify-center mb-2">
            <ImageIcon className="w-4 h-4 text-ink-primary" strokeWidth={1.6} />
          </div>
          <div className="font-mono text-[11px] font-medium text-ink-primary">
            {imageSlots[0]}
          </div>
          <div className="font-mono text-[10px] text-ink-muted mt-0.5">
            Placeholder for {title} UI screenshots &amp; demo visuals ({imageSlots.length} slots)
          </div>
        </div>

        {/* Bottom Slot Strip */}
        <div className="flex items-center justify-between gap-1.5">
          {imageSlots.map((slot, i) => (
            <div
              key={slot}
              className={`flex-1 px-2 py-0.5 border font-mono text-[9px] truncate ${
                i === 0
                  ? 'border-line-strong bg-bg-primary text-ink-primary'
                  : 'border-line bg-bg-primary text-ink-muted'
              }`}
            >
              IMG_0{i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
