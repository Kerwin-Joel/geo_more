/** Leaf + circuit board logo matching brand identity */
export function LeafIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4C24 4 9 14 9 30C9 39.4 15.7 46 24 46C32.3 46 39 39.4 39 30C39 14 24 4Z"
        stroke="#2E7D32" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 4C24 4 11 15.5 11 30C11 38.3 16.9 45 24 45C31.1 45 37 38.3 37 30C37 15.5 24 4Z"
        stroke="#4CAF50" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.35" />
      <line x1="24" y1="16" x2="24" y2="41" stroke="#2E7D32" strokeWidth="2" strokeLinecap="round" />
      {/* Left branches */}
      <path d="M24 22 L17 19" stroke="#4CAF50" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24 29 L16 26" stroke="#4CAF50" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24 35 L19 33" stroke="#4CAF50" strokeWidth="1.6" strokeLinecap="round" />
      {/* Right branches */}
      <path d="M24 22 L31 19" stroke="#4CAF50" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24 29 L32 26" stroke="#4CAF50" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24 35 L29 33" stroke="#4CAF50" strokeWidth="1.6" strokeLinecap="round" />
      {/* Nodes */}
      <circle cx="17" cy="19" r="2" fill="#A8E63D" />
      <circle cx="16" cy="26" r="2" fill="#A8E63D" />
      <circle cx="19" cy="33" r="1.5" fill="#4CAF50" />
      <circle cx="31" cy="19" r="2" fill="#A8E63D" />
      <circle cx="32" cy="26" r="2" fill="#A8E63D" />
      <circle cx="29" cy="33" r="1.5" fill="#4CAF50" />
      <circle cx="24" cy="16" r="2.2" fill="#2E7D32" />
    </svg>
  );
}

interface LogoProps { size?: number; isDark?: boolean; compact?: boolean; }

export default function Logo({ size = 36, isDark = true, compact = false }: LogoProps) {
  const textColor = isDark ? '#F5F5F0' : '#0D2818';
  const fontSize = Math.max(size * 0.38, 13);
  const subSize = Math.max(size * 0.22, 9);
  return (
    <a href="#" className="flex items-center gap-2 no-underline" style={{ textDecoration: 'none' }}>
      <LeafIcon size={size} />
      {!compact && (
        <div className="flex flex-col leading-none gap-[2px]">
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize, color: textColor, letterSpacing: '-0.02em' }}>
            GUÁMORE
          </span>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: subSize, color: '#4CAF50', letterSpacing: '0.18em' }}>
            ECOTECH
          </span>
        </div>
      )}
    </a>
  );
}
