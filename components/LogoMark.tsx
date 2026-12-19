/**
 * LogoMark — the Blyth app icon (glass jar, silver lid, gold inside, on a
 * dark gold glow), used in the nav and footer. Same artwork as the iOS app
 * icon: financeos/design/brand/blyth-app-icon.svg (owner decision 10 Dec 2026,
 * landing switched over 19 Dec 2026).
 */

interface LogoMarkProps {
  size?: number;
}

export function LogoMark({ size = 32 }: LogoMarkProps) {
  // Per-size ids (no hook, so it also works in server components). Copies
  // that share a size share identical gradients, which is harmless.
  const id = `blyth-logo-${size}-`;
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 1024 1024"
      style={{
        display: 'inline-block',
        flexShrink: 0,
        borderRadius: size * 0.225,
        boxShadow: '0 6px 18px rgba(212,175,55,0.22), 0 0 0 1px rgba(255,255,255,0.08)',
      }}
    >
      <defs>
        <radialGradient id={`${id}glow`} cx="50%" cy="56%" r="50%">
          <stop offset="0" stopColor="#3a2a06" />
          <stop offset="0.55" stopColor="#140f04" />
          <stop offset="1" stopColor="#050505" />
        </radialGradient>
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
      <rect width="1024" height="1024" fill={`url(#${id}glow)`} />
      <svg x="262" y="178" width="500" height="667" viewBox="34 28 132 176">
        <path d="M45 55 Q45 50 50 50 L150 50 Q155 50 155 55 L155 180 Q155 195 140 195 L60 195 Q45 195 45 180 Z" fill="rgba(255,255,255,0.06)" />
        <g clipPath={`url(#${id}clip)`}>
          <rect x="40" y="96" width="120" height="110" fill={`url(#${id}gold)`} />
          <path d="M40 96 Q60 88 80 96 T120 96 T160 96 V106 H40 Z" fill="#fef3c7" opacity="0.6" />
          <rect x="54" y="60" width="9" height="118" rx="4.5" fill="rgba(255,255,255,0.22)" />
        </g>
        <path d="M45 55 Q45 50 50 50 L150 50 Q155 50 155 55 L155 180 Q155 195 140 195 L60 195 Q45 195 45 180 Z" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="7" />
        <rect x="54" y="32" width="92" height="16" rx="5" fill={`url(#${id}lid)`} />
      </svg>
    </svg>
  );
}
