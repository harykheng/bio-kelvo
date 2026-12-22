const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.2,
  'aria-hidden': true,
};

export function BagIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

export function TikTokIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeLinecap="round">
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 3c.5 2.8 2.4 4.6 5 5" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeLinejoin="round">
      <path d="M4 20l1.3-4A8 8 0 1 1 8.5 19z" />
    </svg>
  );
}

// Huruf "l" berbentuk kaos kaki di logo Kelvo
export function SockL({ width = 18, height = 25 }) {
  return (
    <svg className="logo__sock" width={width} height={height} viewBox="0 0 84 120" aria-hidden="true">
      <path
        d="M13 0 H33 Q36 0 36 3 V80 Q36 86 42 88 L70 96 Q82 100 81 110 Q80 120 68 120 L26 120 Q10 120 10 103 V3 Q10 0 13 0 Z"
        fill="#F6F0E6"
      />
      <rect x="10" y="12" width="26" height="7" fill="#FFD23F" />
      <rect x="10" y="25" width="26" height="7" fill="#FFD23F" />
    </svg>
  );
}

export function ArrowIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export function PlusIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeLinecap="round">
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}
