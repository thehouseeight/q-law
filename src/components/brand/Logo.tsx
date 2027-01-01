export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="0.5" y="0.5" width="31" height="31" stroke="#1c2a44" />
      <circle cx="15" cy="15" r="8" stroke="#2de1c2" strokeWidth="2" />
      <path d="M19.5 19.5L25 25" stroke="#2de1c2" strokeWidth="2" strokeLinecap="square" />
      <path d="M5 15h20" stroke="#2de1c2" strokeOpacity=".4" />
    </svg>
  );
}
