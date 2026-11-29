export function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.400c0-.900.400-1.700 1.800-1.700h1.600V3.800S15.600 3.500 14.300 3.500c-2.700 0-4.400 1.600-4.400 4.500v2.500H7.100v3.300h2.800V22z" />
    </svg>
  );
}
export function YouTubeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z" />
    </svg>
  );
}
export function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.200" cy="6.800" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YouTubeLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect width="36" height="36" rx="9" fill="#FF0000" />
      <path
        d="M27.6 13.4a2.7 2.7 0 0 0-1.9-1.9C24 11 18 11 18 11s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C8 15.1 8 18 8 18s0 2.9.4 4.6a2.7 2.7 0 0 0 1.9 1.9C12 25 18 25 18 25s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.6.4-4.6s0-2.9-.4-4.6ZM16 21v-6l5.2 3-5.2 3Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function FacebookLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect width="36" height="36" rx="9" fill="#1877F2" />
      <path
        d="M20.2 28v-8.8h3l.5-3.5h-3.5v-2.2c0-1 .3-1.7 1.8-1.7h1.9V8.7c-.3 0-1.5-.2-2.8-.2-2.7 0-4.6 1.7-4.6 4.7v2.5h-3v3.5h3V28h3.7Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function InstagramLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ig-brand-grad" x1="4" y1="32" x2="32" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEDA75" />
          <stop offset="25%" stopColor="#FA7E1E" />
          <stop offset="55%" stopColor="#D62976" />
          <stop offset="80%" stopColor="#962FBF" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="9" fill="url(#ig-brand-grad)" />
      <rect x="9.5" y="9.5" width="17" height="17" rx="5" stroke="#FFFFFF" strokeWidth="2.1" />
      <circle cx="18" cy="18" r="4" stroke="#FFFFFF" strokeWidth="2.1" />
      <circle cx="23.2" cy="12.8" r="1.2" fill="#FFFFFF" />
    </svg>
  );
}
