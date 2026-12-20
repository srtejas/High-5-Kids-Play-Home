import { CAMPUS_PHOTOS, type CampusPhoto } from '../data/schoolData';
import { PhotoFrame } from './PhotoFrame';

interface GallerySectionProps {
  onSelectPhoto: (photo: CampusPhoto) => void;
}

export function GallerySection({ onSelectPhoto }: GallerySectionProps) {
  return (
    <section
      id="gallery"
      className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#64748B]">Campus Moments</p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            Glimpses from celebrations &amp; classroom life.
          </h2>
          <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
            Photographs shared from High 5 Kids Play Home. Tap any image to view its full caption.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-[1020px]">
          {CAMPUS_PHOTOS.map((photo) => (
            <PhotoFrame
              key={photo.id}
              photo={photo}
              aspectClass="aspect-[4/3]"
              showCaption
              onSelect={onSelectPhoto}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
