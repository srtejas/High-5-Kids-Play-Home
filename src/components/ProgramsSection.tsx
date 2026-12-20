import { useState, useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROGRAMS, type ProgramItem } from '../data/schoolData';

interface ProgramsSectionProps {
  onEnquireProgram: (programName: string) => void;
}

export function ProgramsSection({ onEnquireProgram }: ProgramsSectionProps) {
  const [activeProgram, setActiveProgram] = useState<ProgramItem | null>(null);

  useEffect(() => {
    if (!activeProgram) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveProgram(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProgram]);

  return (
    <section
      id="programs"
      className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#64748B]">Programs &amp; Activities</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Learning stages from toddler care to kindergarten.
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              Programs publicly listed for High 5 Kids Play Home. Exact age brackets, batch
              timings, and fee details can be confirmed during a campus visit.
            </p>
          </div>
        </div>

        {/* Asymmetric Bento Grid matching domain best practices */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {PROGRAMS.map((program) => (
            <button
              key={program.id}
              type="button"
              onClick={() => setActiveProgram(program)}
              className={`group text-left bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-xl p-6 transition-colors duration-200 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2 ${
                program.span === 'wide' ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-[#64748B]">
                    <span
                      className="font-semibold tabular-nums"
                      style={{ color: program.accentHex }}
                    >
                      {program.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{program.shortNote}</span>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#94A3B8] group-hover:text-[#0284C7] transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-[#0F172A] tracking-tight">
                  {program.name}
                </h3>

                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed max-w-xl">
                  {program.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#0284C7] group-hover:text-[#0369A1]">
                  View details &amp; enquire
                </span>
                <span
                  className="h-1 w-8 rounded-full"
                  style={{ backgroundColor: program.accentHex }}
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Program detail modal */}
      {activeProgram && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-modal-title"
          onClick={() => setActiveProgram(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#64748B]">
                  <span
                    className="font-semibold tabular-nums"
                    style={{ color: activeProgram.accentHex }}
                  >
                    {activeProgram.index}
                  </span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{activeProgram.shortNote}</span>
                </p>
                <h3
                  id="program-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-[#0F172A] tracking-tight"
                >
                  {activeProgram.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProgram(null)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] transition-colors shrink-0"
                aria-label="Close program details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed">
              {activeProgram.description}
            </p>

            <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
              <p className="text-xs font-semibold text-[#0F172A]">Typical focus areas</p>
              <ul className="mt-3 space-y-2.5">
                {activeProgram.highlights.map((item) => (
                  <li key={item} className="text-sm text-[#475569] flex items-start gap-2.5">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: activeProgram.accentHex }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveProgram(null)}
                className="min-h-[44px] px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] rounded-lg hover:bg-[#F1F5F9] transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const selectedName = activeProgram.name;
                  setActiveProgram(null);
                  onEnquireProgram(selectedName);
                }}
                className="min-h-[44px] px-5 py-2 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors whitespace-nowrap"
              >
                Enquire About This Program
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
