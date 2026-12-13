import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

/** A page-level eyebrow + display headline + lede. */
export function PageIntro({
  eyebrow,
  title,
  lede,
  align = 'left',
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: 'left' | 'center';
}) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <div className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="brass-dot" aria-hidden="true" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h1 className="display-2 mt-5 text-ink-950">{title}</h1>
      {lede && <p className="lede mt-6">{lede}</p>}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  tone = 'dark',
  align = 'left',
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  tone?: 'dark' | 'light';
  align?: 'left' | 'center';
  action?: ReactNode;
}) {
  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${
        align === 'center' ? 'md:flex-col md:items-center md:text-center' : ''
      }`}
    >
      <div className={`max-w-2xl ${align === 'center' ? 'md:mx-auto' : ''}`}>
        {eyebrow && (
          <div className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
            <span className="brass-dot" aria-hidden="true" />
            <span className={`eyebrow ${tone === 'light' ? '!text-linen-100/55' : ''}`}>{eyebrow}</span>
          </div>
        )}
        <h2 className={`display-3 mt-4 ${tone === 'light' ? 'text-linen-50' : 'text-ink-950'}`}>{title}</h2>
        {body && (
          <p className={`mt-4 text-[0.98rem] leading-relaxed ${tone === 'light' ? 'text-linen-100/65' : 'text-ink-500'}`}>
            {body}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** Internal call-to-action that behaves like a link. */
export function Cta({
  to,
  children,
  variant = 'primary',
  className = '',
}: {
  to: string;
  children: ReactNode;
  variant?: 'primary' | 'brass' | 'ghost-light' | 'ghost-dark';
  className?: string;
}) {
  return (
    <Link to={to} className={`btn btn-${variant} ${className}`}>
      {children}
      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
    </Link>
  );
}

/** Outbound link. Always marked as external and opens in a new tab. */
export function ExternalCta({
  href,
  children,
  variant = 'ghost-dark',
  className = '',
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'brass' | 'ghost-light' | 'ghost-dark';
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={`btn btn-${variant} ${className}`}
      title="Opens the property’s official website in a new tab"
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
      <span className="sr-only">(official website, opens in a new tab)</span>
    </a>
  );
}

export function Stat({ value, label, tone = 'dark' }: { value: string; label: string; tone?: 'dark' | 'light' }) {
  return (
    <div>
      <div className={`font-display text-3xl leading-none sm:text-4xl ${tone === 'light' ? 'text-linen-50' : 'text-ink-950'}`}>
        {value}
      </div>
      <div className={`mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] ${tone === 'light' ? 'text-linen-100/45' : 'text-ink-400'}`}>
        {label}
      </div>
    </div>
  );
}

export function Notice({ children, tone = 'linen' }: { children: ReactNode; tone?: 'linen' | 'dark' }) {
  return (
    <div
      className={`flex gap-4 rounded-sm border p-5 text-[0.82rem] leading-relaxed ${
        tone === 'dark'
          ? 'border-linen-50/12 bg-linen-50/[0.04] text-linen-100/60'
          : 'border-linen-200 bg-linen-100/60 text-ink-500'
      }`}
    >
      <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${tone === 'dark' ? 'bg-champagne-400' : 'bg-champagne-500'}`} aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}
