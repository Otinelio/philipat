export function OliveBranch({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 56 C 18 40, 32 30, 56 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="20" cy="42" rx="5" ry="2.5" transform="rotate(-25 20 42)" fill="currentColor" opacity="0.85" />
      <ellipse cx="30" cy="34" rx="5" ry="2.5" transform="rotate(-25 30 34)" fill="currentColor" opacity="0.85" />
      <ellipse cx="40" cy="26" rx="5" ry="2.5" transform="rotate(-25 40 26)" fill="currentColor" opacity="0.85" />
      <ellipse cx="48" cy="20" rx="4" ry="2" transform="rotate(-25 48 20)" fill="currentColor" opacity="0.85" />
      <circle cx="14" cy="48" r="2" fill="currentColor" />
      <circle cx="24" cy="38" r="2" fill="currentColor" />
      <circle cx="36" cy="30" r="2" fill="currentColor" />
    </svg>
  );
}
