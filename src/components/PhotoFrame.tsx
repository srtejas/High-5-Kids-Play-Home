import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { CampusPhoto } from '../data/schoolData';

interface PhotoFrameProps {
  photo: CampusPhoto;
  className?: string;
  aspectClass?: string;
  showCaption?: boolean;
  onSelect?: (photo: CampusPhoto) => void;
}

/**
 * Framed campus photo component keeping real uploaded thumbnails at crisp,
 * well-proportioned sizes with graceful fallback if loading fails.
 */
export function PhotoFrame({
  photo,
  className = '',
  aspectClass = 'aspect-[4/3]',
  showCaption = false,
  onSelect,
}: PhotoFrameProps) {
  const [hasError, setHasError] = useState(false);

  const imageContent = hasError ? (
    <div
      className={`${aspectClass} w-full rounded-lg bg-[#F1F5F9] border border-[#E2E8F0] flex flex-col items-center justify-center gap-2 p-4 text-center text-[#64748B]`}
    >
      <ImageOff className="w-5 h-5" aria-hidden="true" />
      <span className="text-xs font-medium text-[#475569]">{photo.title}</span>
    </div>
  ) : (
    <div className={`${aspectClass} w-full overflow-hidden rounded-lg bg-[#E2E8F0]`}>
      <img
        src={photo.src}
        alt={photo.alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        style={{ objectPosition: photo.objectPosition || '50% 35%' }}
        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={() => onSelect(photo)}
        className={`group text-left bg-white p-2 border border-[#E2E8F0] rounded-xl transition-colors duration-200 hover:border-[#0284C7]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2 ${className}`}
        aria-label={`View photo: ${photo.title}`}
      >
        {imageContent}
        {showCaption && (
          <div className="px-1.5 pt-2.5 pb-1">
            <p className="text-sm font-semibold text-[#0F172A] leading-snug">
              {photo.title}
            </p>
            <p className="mt-0.5 text-xs text-[#64748B] line-clamp-2 leading-relaxed">
              {photo.caption}
            </p>
          </div>
        )}
      </button>
    );
  }

  return (
    <figure className={`bg-white p-2 border border-[#E2E8F0] rounded-xl ${className}`}>
      {imageContent}
      {showCaption && (
        <figcaption className="px-1.5 pt-2.5 pb-1">
          <p className="text-sm font-semibold text-[#0F172A] leading-snug">
            {photo.title}
          </p>
          <p className="mt-0.5 text-xs text-[#64748B] leading-relaxed">
            {photo.caption}
          </p>
        </figcaption>
      )}
    </figure>
  );
}
