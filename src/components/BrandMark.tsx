interface BrandMarkProps {
  className?: string;
}

/**
 * Minimal geometric "High 5" emblem built from five radiating petals/fingers
 * echoing the real colors photographed inside High 5 Kids Play Home's campus:
 * sky blue, leaf green, marigold yellow, tangerine orange, and berry pink.
 */
export function BrandMark({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Thumb — orange */}
      <rect
        x="4.5"
        y="21"
        width="6.2"
        height="11.5"
        rx="3.1"
        transform="rotate(-38 4.5 21)"
        fill="#EA580C"
      />
      {/* Index — sky blue */}
      <rect
        x="11"
        y="7.5"
        width="5.6"
        height="16.5"
        rx="2.8"
        transform="rotate(-14 11 7.5)"
        fill="#0284C7"
      />
      {/* Middle — leaf green */}
      <rect x="18.2" y="4.5" width="5.6" height="19" rx="2.8" fill="#65A30D" />
      {/* Ring — marigold yellow */}
      <rect
        x="25.8"
        y="6.8"
        width="5.6"
        height="17"
        rx="2.8"
        transform="rotate(14 25.8 6.8)"
        fill="#EAB308"
      />
      {/* Pinky — berry pink */}
      <rect
        x="32.2"
        y="14"
        width="5"
        height="12.8"
        rx="2.5"
        transform="rotate(28 32.2 14)"
        fill="#DB2777"
      />
      {/* Palm base — deep slate blue */}
      <path
        d="M12.5 23.5C12.5 21.567 14.067 20 16 20H25.5C27.433 20 29 21.567 29 23.5V27.5C29 31.6421 25.6421 35 21.5 35H20C15.8579 35 12.5 31.6421 12.5 27.5V23.5Z"
        fill="#0284C7"
      />
    </svg>
  );
}
