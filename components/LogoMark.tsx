/**
 * LogoMark — the Blyth jar on its own (glass jar, silver lid, gold inside),
 * no square behind it (owner, 19 Dec 2026). Same jar as the app icon
 * (financeos/design/brand/blyth-jar-mark.svg); the favicon and iPhone
 * home-screen icon keep the square app icon because those must be square.
 */

interface LogoMarkProps {
  size?: number;
}

export function LogoMark({ size = 32 }: LogoMarkProps) {
  // Per-size ids (no hook, so it also works in server components).
  const id = `blyth-logo-${size}-`;
  const w = Math.round(size * 0.76);
  return (
    <svg
      aria-hidden="true"
      width={w}
      height={size}
      viewBox="38 28 124 172"
      style={{ display: 'inline-block', flexShrink: 0, overflow: 'visible', filter: 'drop-shadow(0 4px 10px rgba(252,211,77,0.35))' }}
    >
      <defs>
        <linearGradient id={`${id}gold`} x1="0" y1="90" x2="0" y2="195" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="0.55" stopColor="#fcd34d" />
          <stop offset="1" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id={`${id}lid`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0" stopColor="#8c8977" />
          <stop offset=".2" stopColor="#e8e4cc" />
          <stop offset=".6" stopColor="#999582" />
          <stop offset="1" stopColor="#d6d2b9" />
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <path d="M45 55 Q45 50 50 50 L150 50 Q155 50 155 55 L155 180 Q155 195 140 195 L60 195 Q45 195 45 180 Z" />
        </clipPath>
      </defs>
      <path d="M45 55 Q45 50 50 50 L150 50 Q155 50 155 55 L155 180 Q155 195 140 195 L60 195 Q45 195 45 180 Z" fill="rgba(255,255,255,0.06)" />
      <g clipPath={`url(#${id}clip)`}>
        <rect x="40" y="92" width="120" height="110" fill={`url(#${id}gold)`} />
        <path d="M40 92 Q60 84 80 92 T120 92 T160 92 V102 H40 Z" fill="#fef3c7" opacity="0.6" />
        <rect x="54" y="60" width="9" height="118" rx="4.5" fill="rgba(255,255,255,0.22)" />
      </g>
      <path d="M45 55 Q45 50 50 50 L150 50 Q155 50 155 55 L155 180 Q155 195 140 195 L60 195 Q45 195 45 180 Z" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="7" />
      <rect x="54" y="32" width="92" height="16" rx="5" fill={`url(#${id}lid)`} />
    </svg>
  );
}
