import { useState, useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import {
  SAMPLE_ANNOUNCEMENTS,
  type AnnouncementItem,
  type NoticeCategory,
} from '../data/schoolData';

type FilterValue = 'All' | NoticeCategory;

const FILTER_OPTIONS: FilterValue[] = ['All', 'Admissions', 'Events', 'Parent Notices'];

export function AnnouncementsSection() {
  const [filter, setFilter] = useState<FilterValue>('All');
  const [activeNotice, setActiveNotice] = useState<AnnouncementItem | null>(null);

  useEffect(() => {
    if (!activeNotice) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveNotice(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeNotice]);

  const filtered =
    filter === 'All'
      ? SAMPLE_ANNOUNCEMENTS
      : SAMPLE_ANNOUNCEMENTS.filter((item) => item.category === filter);

  return (
    <section
      id="announcements"
      className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#64748B]">Announcements</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Parent noticeboard &amp; school updates.
            </h2>
            <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed">
              Sample preview entries showing how circulars, event reminders, and admission updates
              will appear once shared by the school office.
            </p>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter announcements"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#E2E8F0]/70 rounded-lg self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option)}
                  className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                    isActive
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean hairline-divided notice list */}
        <div className="mt-8 bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0] overflow-hidden">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#64748B]">
              No notices in this category yet.
            </div>
          ) : (
            filtered.map((notice) => (
              <button
                key={notice.id}
                type="button"
                onClick={() => setActiveNotice(notice)}
                className="group w-full text-left p-5 sm:p-6 hover:bg-[#F8FAFC] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0284C7]"
              >
                <div className="min-w-0 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                    <span className="font-medium text-[#0284C7]">{notice.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{notice.dateLabel}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#0F172A] group-hover:text-[#0284C7] transition-colors leading-snug">
                    {notice.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                    {notice.summary}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F172A] group-hover:text-[#0284C7] whitespace-nowrap shrink-0">
                  Read notice
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Notice detail modal */}
      {activeNotice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="notice-modal-title"
          onClick={() => setActiveNotice(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#64748B]">
                  <span className="font-medium text-[#0284C7]">{activeNotice.category}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{activeNotice.dateLabel}</span>
                </p>
                <h3
                  id="notice-modal-title"
                  className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-[#0F172A] leading-snug"
                >
                  {activeNotice.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveNotice(null)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] transition-colors shrink-0"
                aria-label="Close notice"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              {activeNotice.details.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 pt-5 border-t border-[#E2E8F0] flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveNotice(null)}
                className="min-h-[44px] px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] rounded-lg hover:bg-[#F1F5F9] transition-colors"
              >
                Close
              </button>
              <a
                href={activeNotice.actionTarget}
                onClick={() => setActiveNotice(null)}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors whitespace-nowrap"
              >
                {activeNotice.actionLabel}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
