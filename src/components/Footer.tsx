import { BrandMark } from './BrandMark';
import { NAV_LINKS, SCHOOL_INFO } from '../data/schoolData';

export function Footer() {
  return (
    <footer className="bg-[#F8FAFC] border-t border-[#E2E8F0] py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="max-w-sm">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <BrandMark className="w-6 h-6 shrink-0" />
              <span className="font-display text-base font-bold text-[#0F172A]">
                {SCHOOL_INFO.fullName}
              </span>
            </a>
            <p className="mt-3 text-xs sm:text-sm text-[#475569] leading-relaxed">
              {SCHOOL_INFO.addressLine1}, {SCHOOL_INFO.addressLine2}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#475569]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#0F172A] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <a
              href={SCHOOL_INFO.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#0284C7] transition-colors whitespace-nowrap"
            >
              Google Listing
            </a>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#64748B]">
          <p>{SCHOOL_INFO.fullName} · Bengaluru</p>
          <p>
            Website concept preview · Sample notices &amp; calendar dates await school confirmation
          </p>
        </div>
      </div>
    </footer>
  );
}
