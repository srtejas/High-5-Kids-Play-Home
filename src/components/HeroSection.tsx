import { ArrowRight } from 'lucide-react';
import {
  CAMPUS_PHOTOS,
  KEY_FACTS,
  SCHOOL_INFO,
  type CampusPhoto,
} from '../data/schoolData';
import { PhotoFrame } from './PhotoFrame';

interface HeroSectionProps {
  onBookVisit: () => void;
  onSelectPhoto: (photo: CampusPhoto) => void;
}

export function HeroSection({ onBookVisit, onSelectPhoto }: HeroSectionProps) {
  const [primaryPhoto, classroomPhoto, vegetablePhoto] = CAMPUS_PHOTOS;

  return (
    <section
      id="top"
      className="bg-white border-b border-[#E2E8F0] pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-18"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#0284C7] tracking-normal">
              {SCHOOL_INFO.neighborhood}
              <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">
                ·
              </span>
              {SCHOOL_INFO.localityLine}
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#0F172A]">
              A joyful neighbourhood start at {SCHOOL_INFO.fullName}.
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-[#475569] leading-relaxed">
              Playgroup, Nursery, LKG, UKG, Daycare, and dance &amp; music activities in a warm,
              caring setting designed for young learners in Nagarbhavi 2nd Stage.
            </p>

            {/* Primary CTA + quiet secondary link */}
            <div className="mt-7 flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={onBookVisit}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
              >
                <span>Schedule a Visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#calendar"
                className="inline-flex items-center min-h-[44px] text-sm font-medium text-[#0F172A] hover:text-[#0284C7] underline decoration-[#CBD5E1] hover:decoration-[#0284C7] underline-offset-4 transition-colors whitespace-nowrap"
              >
                View Academic Calendar
              </a>
            </div>
          </div>

          {/* Right curated 3-photo authentic campus collage (modest scale to preserve real photo sharpness) */}
          <div className="lg:col-span-5">
            <div className="max-w-[440px] mx-auto lg:ml-auto lg:mr-0 space-y-3">
              <PhotoFrame
                photo={primaryPhoto}
                aspectClass="aspect-[4/3]"
                onSelect={onSelectPhoto}
                className="w-full"
              />
              <div className="grid grid-cols-2 gap-3">
                <PhotoFrame
                  photo={classroomPhoto}
                  aspectClass="aspect-[4/3]"
                  onSelect={onSelectPhoto}
                />
                <PhotoFrame
                  photo={vegetablePhoto}
                  aspectClass="aspect-[4/3]"
                  onSelect={onSelectPhoto}
                />
              </div>
              <p className="text-xs text-[#64748B] text-center lg:text-right">
                Real campus moments from High 5 Kids Play Home · Select any photo to view
              </p>
            </div>
          </div>
        </div>

        {/* Verified 4-column key highlights strip */}
        <div className="mt-12 pt-8 border-t border-[#E2E8F0] grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6">
          {KEY_FACTS.map((item) => (
            <div key={item.value} className="min-w-0">
              <p className="font-display text-lg sm:text-xl font-semibold text-[#0F172A] tracking-tight tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#475569] leading-snug">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
