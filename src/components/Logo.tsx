import { Link } from 'react-router-dom';

/**
 * The wordmark stacks SKY / LOFTS between two rules, with the property line
 * beneath — a small architectural device rather than a decorative flourish.
 */
export function Logo({
  tone = 'dark',
  compact = false,
}: {
  tone?: 'dark' | 'light';
  compact?: boolean;
}) {
  const ink = tone === 'light' ? 'text-linen-50' : 'text-ink-950';
  const sub = tone === 'light' ? 'text-linen-50/55' : 'text-ink-400';
  const rule = tone === 'light' ? 'bg-linen-50/30' : 'bg-ink-900/25';

  return (
    <Link
      to="/"
      aria-label="SKYLOFTS at MGM Grand — home"
      className={`group inline-flex flex-col ${ink}`}
    >
      <span className={`mb-1 h-px w-full ${rule} transition-all duration-500 group-hover:opacity-60`} />
      <span className="flex items-baseline gap-[0.32em] font-display leading-none">
        <span className="text-[0.95rem] tracking-[0.34em]">SKY</span>
        <span className="text-[0.95rem] tracking-[0.34em]">LOFTS</span>
      </span>
      <span className={`mt-1.5 flex items-center justify-between gap-3 text-[0.5rem] font-medium uppercase tracking-[0.28em] ${sub}`}>
        <span className={`hidden h-px flex-1 sm:block ${rule}`} aria-hidden="true" />
        {!compact && <span>at MGM Grand</span>}
      </span>
    </Link>
  );
}
