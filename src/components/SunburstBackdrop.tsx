import React, { useMemo } from 'react';

interface SunburstBackdropProps {
  /** Slightly speed up rotation on celebratory finale */
  energetic?: boolean;
}

export const SunburstBackdrop: React.FC<SunburstBackdropProps> = ({ energetic = false }) => {
  // Build crisp 48 alternating crimson/cream sunburst rays (24 crimson + 24 cream)
  const rays = useMemo(() => {
    const count = 44;
    const step = 360 / count;
    const paths: string[] = [];
    for (let i = 0; i < count; i += 2) {
      const a0 = (i * step * Math.PI) / 180;
      const a1 = ((i + 1) * step * Math.PI) / 180;
      const r = 1000;
      const x1 = 500 + r * Math.cos(a0);
      const y1 = 500 + r * Math.sin(a0);
      const x2 = 500 + r * Math.cos(a1);
      const y2 = 500 + r * Math.sin(a1);
      paths.push(`M500,500 L${x1.toFixed(2)},${y1.toFixed(2)} L${x2.toFixed(2)},${y2.toFixed(2)} Z`);
    }
    return paths;
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden bg-[#f4ecd6]"
    >
      {/* Flexbox centering guarantees zero CSS translate conflicts with rotation */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="sunburst-spin shrink-0"
          style={{
            width: '210vmax',
            height: '210vmax',
            animationDuration: energetic ? '58s' : '110s',
          }}
        >
          <svg viewBox="0 0 1000 1000" className="h-full w-full block">
            <rect width="1000" height="1000" fill="#f4ecd6" />
            <g fill="#c93b3b">
              {rays.map((d, idx) => (
                <path key={idx} d={d} />
              ))}
            </g>
          </svg>
        </div>
      </div>

      {/* Distressed vintage print speckles and subtle paper fiber grain */}
      <div className="paper-grain absolute inset-0 opacity-35 mix-blend-multiply" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, transparent 42%, rgba(90, 14, 14, 0.16) 100%)',
        }}
      />
    </div>
  );
};
