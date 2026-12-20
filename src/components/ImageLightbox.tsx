import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { CampusPhoto } from '../data/schoolData';

interface ImageLightboxProps {
  photo: CampusPhoto | null;
  onClose: () => void;
}

export function ImageLightbox({ photo, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (!photo) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-5 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 pb-3">
          <h3 id="lightbox-title" className="font-display text-lg font-semibold text-[#0F172A]">
            {photo.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] transition-colors shrink-0"
            aria-label="Close photo"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E2E8F0]">
          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            style={{ objectPosition: photo.objectPosition || '50% 35%' }}
            className="w-full h-full object-cover"
          />
        </div>

        <p className="mt-3 text-sm text-[#475569] leading-relaxed">{photo.caption}</p>
      </div>
    </div>
  );
}
