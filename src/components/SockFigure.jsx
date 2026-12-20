import { useId } from 'react';

// Siluet kaos kaki dari huruf "l" di logo, dengan tinggi manset per model.
// Dipakai sebagai pengganti foto produk selama foto belum diisi.
const CUFF_TOP = { crew: 0, ankle: 46, cushion: 46, low: 70 };

export function sockPath(top) {
  return `M13 ${top} H33 Q36 ${top} 36 ${top + 3} V80 Q36 86 42 88 L70 96 Q82 100 81 110 Q80 120 68 120 L26 120 Q10 120 10 103 V${top + 3} Q10 ${top} 13 ${top} Z`;
}

export default function SockFigure({ cut = 'crew', fill = 'var(--navy)', height = 64 }) {
  const id = useId();
  const top = CUFF_TOP[cut] ?? 0;
  const width = (height * 84) / 120;
  return (
    <svg width={width} height={height} viewBox="0 0 84 120" aria-hidden="true">
      <defs>
        <clipPath id={id}>
          <path d={sockPath(top)} />
        </clipPath>
      </defs>
      <path d={sockPath(top)} fill={fill} />
      <g clipPath={`url(#${id})`} fill="var(--yellow)">
        <rect x="0" y={top + 6} width="84" height="6" />
        {cut !== 'low' && <rect x="0" y={top + 18} width="84" height="6" />}
        {cut === 'cushion' && <rect x="0" y="108" width="84" height="12" opacity="0.9" />}
      </g>
    </svg>
  );
}
