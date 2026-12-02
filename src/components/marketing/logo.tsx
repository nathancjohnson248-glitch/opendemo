export function Logo({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden className="od-logo">
      <defs>
        <linearGradient id="odg" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3a68ff" />
          <stop offset="0.55" stopColor="#2550f2" />
          <stop offset="1" stopColor="#4a82ff" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#odg)" />
      <rect width="32" height="32" rx="9" fill="#fff" opacity="0.14" style={{ mixBlendMode: "overlay" }} />
      {/* hotspot: center dot + ring */}
      <circle cx="16" cy="16" r="3.4" fill="#fff" />
      <circle cx="16" cy="16" r="7.6" stroke="#fff" strokeWidth="1.7" opacity="0.85" fill="none" />
      <circle cx="16" cy="16" r="11.4" stroke="#fff" strokeWidth="1.2" opacity="0.4" fill="none" />
    </svg>
  );
}
