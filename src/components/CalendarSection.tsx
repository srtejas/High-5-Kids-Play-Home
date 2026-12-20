import { useState } from 'react';
import { CalendarPlus, Printer } from 'lucide-react';
import {
  buildIcsContent,
  SAMPLE_CALENDAR,
  type AcademicTerm,
  type CalendarEvent,
} from '../data/schoolData';

type TermFilter = 'All' | AcademicTerm;

const TERM_OPTIONS: TermFilter[] = ['All', 'Term 1', 'Term 2', 'Term 3'];

export function CalendarSection() {
  const [selectedTerm, setSelectedTerm] = useState<TermFilter>('All');

  const events =
    selectedTerm === 'All'
      ? SAMPLE_CALENDAR
      : SAMPLE_CALENDAR.filter((item) => item.term === selectedTerm);

  const handleDownloadIcs = (event: CalendarEvent) => {
    const ics = buildIcsContent(event);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${event.id}-high5kids.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="calendar"
      className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#64748B]">Academic Calendar</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Key terms, holidays &amp; school milestones.
            </h2>
            <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed">
              Tentative annual layout prepared for website preview. Exact holidays, reopening
              dates, and celebration days will be synced with the official school calendar.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-3">
            {/* Term segmented control */}
            <div
              role="tablist"
              aria-label="Filter academic calendar by term"
              className="flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg"
            >
              {TERM_OPTIONS.map((term) => {
                const isActive = selectedTerm === term;
                return (
                  <button
                    key={term}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedTerm(term)}
                    className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                      isActive
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {term === 'All' ? 'All Terms' : term}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-xs font-medium text-[#0F172A] bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] hover:bg-[#F8FAFC] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
            >
              <Printer className="w-3.5 h-3.5 text-[#475569]" aria-hidden="true" />
              <span>Print Calendar</span>
            </button>
          </div>
        </div>

        {/* Clean responsive schedule list / table */}
        <div className="mt-8 border-t border-b border-[#E2E8F0] divide-y divide-[#E2E8F0]">
          {events.map((event) => (
            <div
              key={event.id}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start md:items-center"
            >
              {/* Date column */}
              <div className="md:col-span-3 flex items-baseline md:block gap-2">
                <p className="font-display text-base font-semibold text-[#0F172A] tabular-nums">
                  {event.dateRange}
                </p>
                <p className="text-xs text-[#64748B]">
                  {event.term}
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  {event.category}
                </p>
              </div>

              {/* Event details */}
              <div className="md:col-span-7 min-w-0">
                <h3 className="font-display text-base sm:text-lg font-semibold text-[#0F172A]">
                  {event.title}
                </h3>
                <p className="mt-0.5 text-sm text-[#475569] leading-relaxed">
                  {event.note}
                </p>
              </div>

              {/* Working Add to Calendar (.ics) affordance */}
              <div className="md:col-span-2 md:flex md:justify-end no-print">
                <button
                  type="button"
                  onClick={() => handleDownloadIcs(event)}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium text-[#0284C7] hover:text-[#0369A1] hover:bg-[#F0F9FF] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                  aria-label={`Save ${event.title} to calendar`}
                >
                  <CalendarPlus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Save date</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
