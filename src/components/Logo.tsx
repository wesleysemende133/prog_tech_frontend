import { STORE_NAME } from '../lib/config';

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#2340F0" />
      <path d="M10 23V9h6.5a4.5 4.5 0 0 1 0 9H10" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="22" cy="23" r="2.6" fill="#FFC72C" />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo${light ? ' light' : ''}`} aria-label={STORE_NAME}>
      <LogoMark />
      <span className="logo-text">
        Prog Tech Solution<span>Store</span>
      </span>
    </span>
  );
}
