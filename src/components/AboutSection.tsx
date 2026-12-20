import { ABOUT_PILLARS, CAMPUS_PHOTOS, SCHOOL_INFO, type CampusPhoto } from '../data/schoolData';
import { PhotoFrame } from './PhotoFrame';

interface AboutSectionProps {
  onSelectPhoto: (photo: CampusPhoto) => void;
}

export function AboutSection({ onSelectPhoto }: AboutSectionProps) {
  const classroomPhoto = CAMPUS_PHOTOS[1];

  return (
    <section
      id="about"
      className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left intro */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#64748B]">About the School</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Everyday care, joyful routines, and strong early foundations.
            </h2>
            <p className="mt-4 max-w-2xl text-base text-[#475569] leading-relaxed">
              {SCHOOL_INFO.fullName} is a neighbourhood preschool and daycare in{' '}
              {SCHOOL_INFO.neighborhood}, Bengaluru. Public parent reviews highlight a supportive,
              welcoming environment where toddlers and young learners feel safe to explore, play,
              and grow at a comfortable pace.
            </p>
            <p className="mt-3 max-w-2xl text-base text-[#475569] leading-relaxed">
              Inside the campus, children learn in bright orange-and-green rooms lined with soft
              interlocking mats and accessible toy shelves, balanced by lively festivals and
              theme-based celebrations outside the school gate.
            </p>

            {/* 3 numbered pillars */}
            <div className="mt-10 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
              {ABOUT_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-2.5">
                    <span
                      className="text-sm font-semibold tabular-nums"
                      style={{ color: pillar.accentHex }}
                    >
                      {pillar.index}
                    </span>
                    <h3 className="font-display text-base font-semibold text-[#0F172A]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-7 text-sm text-[#475569] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right classroom snapshot + quick color legend from campus */}
          <div className="lg:col-span-5 lg:pt-6">
            <div className="max-w-[400px] mx-auto lg:ml-auto lg:mr-0">
              <PhotoFrame
                photo={classroomPhoto}
                aspectClass="aspect-[4/3]"
                showCaption
                onSelect={onSelectPhoto}
              />
              <p className="mt-4 text-xs text-[#64748B] leading-relaxed">
                This website palette takes inspiration directly from the colours seen in the
                school’s classrooms and gate — sky blue, leaf green, marigold yellow, tangerine
                orange, and berry pink.
              </p>
              <div className="mt-3 flex items-center gap-2" aria-label="Brand color swatches">
                {[
                  { name: 'Sky Blue', hex: '#0284C7' },
                  { name: 'Leaf Green', hex: '#65A30D' },
                  { name: 'Marigold', hex: '#EAB308' },
                  { name: 'Tangerine', hex: '#EA580C' },
                  { name: 'Berry Pink', hex: '#DB2777' },
                ].map((swatch) => (
                  <span
                    key={swatch.name}
                    title={swatch.name}
                    className="w-6 h-1.5 rounded-full"
                    style={{ backgroundColor: swatch.hex }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
