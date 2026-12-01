import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy, Compass } from 'lucide-react';

export function StatusPill({
  status,
  size = 'sm',
}: {
  status: string;
  size?: 'xs' | 'sm';
}) {
  const normalized = status.toUpperCase();
  let styles = 'border-slate-700/80 bg-slate-800/70 text-slate-300';

  if (
    normalized.includes('RATIFIED') ||
    normalized.includes('PASSED') ||
    normalized.includes('VERIFIED') ||
    normalized.includes('APACHE') ||
    normalized.includes('OPEN')
  ) {
    styles = 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300';
  } else if (
    normalized.includes('COMMERCIAL') ||
    normalized.includes('LICENCE') ||
    normalized.includes('LICENSE') ||
    normalized.includes('FEE')
  ) {
    styles = 'border-amber-400/45 bg-amber-400/15 text-amber-200';
  } else if (normalized.includes('PROVISIONAL') || normalized.includes('DRAFT')) {
    styles = 'border-amber-500/35 bg-amber-500/10 text-amber-300';
  } else if (normalized.includes('BASE')) {
    styles = 'border-amber-500/35 bg-amber-500/10 text-amber-300';
  } else if (normalized.includes('LANE')) {
    styles = 'border-cyan-500/35 bg-cyan-500/10 text-cyan-300';
  } else if (normalized.includes('TILE')) {
    styles = 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300';
  } else if (normalized.includes('GFX') || normalized.includes('XLINK')) {
    styles = 'border-indigo-500/35 bg-indigo-500/10 text-indigo-300';
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-mono font-medium tracking-wide ${
        size === 'xs' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-[11px]'
      } ${styles}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
      {status}
    </span>
  );
}

export interface JumpLink {
  id: string;
  label: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  badges = [],
  jumpLinks = [],
  rightSlot,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  badges?: string[];
  jumpLinks?: JumpLink[];
  rightSlot?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800/80 bg-[#080b12]">
      <div className="wafer-grid pointer-events-none absolute inset-0 opacity-50" />
      <div
        className="pointer-events-none absolute -top-36 right-0 h-[420px] w-[520px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(245,158,11,0.12) 0%, rgba(6,182,212,0.06) 55%, transparent 75%)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 lg:px-8 lg:pt-16 lg:pb-12">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className={rightSlot ? 'lg:col-span-7' : 'lg:col-span-10'}>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
                {eyebrow}
              </span>
              {badges.map((b) => (
                <StatusPill key={b} status={b} size="xs" />
              ))}
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.14]">
              {title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {subtitle}
            </p>
          </div>
          {rightSlot && <div className="lg:col-span-5">{rightSlot}</div>}
        </div>

        {jumpLinks.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-5">
            <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
              <Compass className="h-3.5 w-3.5 text-amber-400/80" />
              On this page:
            </span>
            {jumpLinks.map((link, idx) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/75 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-amber-400/50 hover:text-amber-200"
              >
                <span className="text-[10px] text-slate-500">0{idx + 1}</span>
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  step,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  step?: string;
}) {
  return (
    <div className="mb-8">
      <div className="mb-2 flex items-center gap-2.5">
        {step && (
          <span className="inline-flex h-6 items-center rounded-md border border-amber-500/35 bg-amber-500/12 px-2 font-mono text-[11px] font-bold text-amber-300">
            {step}
          </span>
        )}
        {eyebrow && (
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-400/90">
            {eyebrow}
          </span>
        )}
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h2>
      {description && (
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300/90">
          {description}
        </p>
      )}
    </div>
  );
}

export function MetricTile({
  label,
  value,
  detail,
  accent = 'amber',
}: {
  label: string;
  value: string;
  detail: string;
  accent?: 'amber' | 'cyan' | 'emerald' | 'indigo';
}) {
  const colorMap = {
    amber: 'text-amber-300 border-amber-500/20',
    cyan: 'text-cyan-300 border-cyan-500/20',
    emerald: 'text-emerald-300 border-emerald-500/20',
    indigo: 'text-indigo-300 border-indigo-500/20',
  };
  return (
    <div className={`die-card rounded-xl border p-5 ${colorMap[accent]}`}>
      <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">{label}</div>
      <div className={`mt-2 font-display text-2xl font-bold sm:text-3xl ${colorMap[accent].split(' ')[0]}`}>
        {value}
      </div>
      <div className="mt-2 text-xs leading-relaxed text-slate-300/85">{detail}</div>
    </div>
  );
}

export function CodeBlock({
  code,
  label,
}: {
  code: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#05070c]">
      {label && (
        <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/50 px-4 py-2">
          <span className="font-mono text-[11px] font-medium text-slate-400">{label}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[11px] text-slate-400 transition hover:bg-slate-800 hover:text-amber-300"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      )}
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200 sm:text-[13px]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export interface BitSegment {
  label: string;
  bits: string;
  width: number;
  tone: 'amber' | 'cyan' | 'emerald' | 'indigo' | 'rose' | 'slate';
  sub?: string;
}

export function BitDiagram({
  segments,
  title,
  totalBits,
}: {
  segments: BitSegment[];
  title?: string;
  totalBits: number;
}) {
  const [hovered, setHovered] = useState<BitSegment | null>(null);

  const toneClasses: Record<BitSegment['tone'], string> = {
    amber: 'bg-amber-500/15 border-amber-400/45 text-amber-200',
    cyan: 'bg-cyan-500/15 border-cyan-400/45 text-cyan-200',
    emerald: 'bg-emerald-500/15 border-emerald-400/45 text-emerald-200',
    indigo: 'bg-indigo-500/15 border-indigo-400/45 text-indigo-200',
    rose: 'bg-rose-500/15 border-rose-400/45 text-rose-200',
    slate: 'bg-slate-800/60 border-slate-700/80 text-slate-400',
  };

  return (
    <div>
      {title && (
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold text-slate-300">{title}</span>
          <span className="font-mono text-[11px] text-slate-500">
            {hovered
              ? `${hovered.label} · bits [${hovered.bits}] (${hovered.width}b)${hovered.sub ? ` · ${hovered.sub}` : ''}`
              : `${totalBits}-bit layout`}
          </span>
        </div>
      )}
      <div className="overflow-x-auto pb-1">
        <div className="flex min-w-[640px] w-full gap-1">
          {segments.map((seg, i) => {
            const compactLabel = seg.label === '0 (rsvd)' ? '0' : seg.label.replace('_minus_one', '-1');
            return (
              <div
                key={`${seg.label}-${i}`}
                title={`${seg.label} [${seg.bits}] (${seg.width} bit${seg.width === 1 ? '' : 's'})${seg.sub ? ` — ${seg.sub}` : ''}`}
                onMouseEnter={() => setHovered(seg)}
                onMouseLeave={() => setHovered(null)}
                style={{ flexGrow: Math.max(seg.width, 3), flexBasis: `${Math.max((seg.width / totalBits) * 100, 7)}%` }}
                className={`min-w-[66px] rounded-md border px-2 py-2 text-center transition hover:brightness-125 ${toneClasses[seg.tone]}`}
              >
                <div className="font-mono text-[10px] opacity-75">[{seg.bits}]</div>
                <div className="mt-0.5 truncate font-mono text-xs font-semibold">{compactLabel}</div>
                {seg.sub && <div className="mt-0.5 truncate font-mono text-[10px] opacity-75">{seg.sub}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ChapterNav({
  prev,
  next,
}: {
  prev?: { to: string; label: string; subtitle: string };
  next?: { to: string; label: string; subtitle: string };
}) {
  return (
    <section className="border-t border-slate-800/80 bg-[#060911]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
          Keep Reading Through the OKTACEL-64 Ecosystem
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {prev ? (
            <Link
              to={prev.to}
              className="die-card die-card-hover group flex items-center justify-between rounded-xl p-5"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 group-hover:border-amber-400/40 group-hover:text-amber-300">
                  <ArrowLeft className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Previous</div>
                  <div className="font-display text-base font-bold text-white group-hover:text-amber-200">{prev.label}</div>
                  <div className="text-xs text-slate-400">{prev.subtitle}</div>
                </div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {next && (
            <Link
              to={next.to}
              className="die-card die-card-hover group flex items-center justify-between rounded-xl p-5 text-right sm:flex-row-reverse"
            >
              <div className="flex items-center gap-3.5 sm:flex-row-reverse">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-300">
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-amber-400/80">Next</div>
                  <div className="font-display text-base font-bold text-white group-hover:text-amber-200">{next.label}</div>
                  <div className="text-xs text-slate-400">{next.subtitle}</div>
                </div>
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
