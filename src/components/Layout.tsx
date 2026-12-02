import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Cpu,
  Layers,
  BookOpen,
  Terminal,
  Binary,
  Network,
  Grid2x2,
  Home,
  Menu,
  X,
  Scale,
  ChevronDown,
} from 'lucide-react';

const SILICON_ITEMS = [
  { to: '/cores', label: 'Cores & Pipelines', desc: 'Processor designs, benchmarks and process nodes', icon: Cpu },
  { to: '/architecture', label: 'SoC & Memory', desc: 'How compute, memory and virtual addressing fit together', icon: Layers },
  { to: '/buses', label: 'Buses & Fabric', desc: 'On-chip networks and high-bandwidth memory paths', icon: Network },
  { to: '/chiplets', label: 'Chiplets & T64-XLINK', desc: 'Linking four chiplets on standard organic substrates', icon: Grid2x2 },
];

const ISA_ITEMS = [
  { to: '/isa', label: 'ISA & Profiles', desc: 'How the instruction set stays clean and future-proof', icon: BookOpen },
  { to: '/instructions', label: 'Instruction Explorer', desc: 'Browse and inspect all 156 canonical instructions', icon: Binary },
  { to: '/abi', label: 'ABI & Toolchain', desc: 'Registers, ELF binaries, LLVM 22.1.8 and Linux 7.3.6', icon: Terminal },
];

const ALL_MOBILE = [
  { to: '/', label: 'Overview', icon: Home, end: true },
  ...SILICON_ITEMS.map((i) => ({ ...i, end: false })),
  ...ISA_ITEMS.map((i) => ({ ...i, end: false })),
  { to: '/licensing', label: 'Licensing & Silicon', icon: Scale, end: false },
];

export function OktacelLogo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="36" height="36" rx="8" fill="#0d131f" stroke="#334155" strokeWidth="1.5" />
      <rect x="7" y="7" width="11" height="11" rx="2.5" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" strokeWidth="1.5" />
      <rect x="22" y="7" width="11" height="11" rx="2.5" fill="rgba(34,211,238,0.15)" stroke="#22d3ee" strokeWidth="1.5" />
      <rect x="7" y="22" width="11" height="11" rx="2.5" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="1.5" />
      <rect x="22" y="22" width="11" height="11" rx="2.5" fill="rgba(129,140,248,0.18)" stroke="#818cf8" strokeWidth="1.5" />
      <path d="M18 12.5H22M18 27.5H22M12.5 18V22M27.5 18V22" stroke="#f8fafc" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16.5 16.5L23.5 23.5M23.5 16.5L16.5 23.5" stroke="#fbbf24" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="20" cy="20" r="2.2" fill="#fbbf24" />
    </svg>
  );
}

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'silicon' | 'isa' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isSiliconActive = SILICON_ITEMS.some((i) => location.pathname === i.to);
  const isIsaActive = ISA_ITEMS.some((i) => location.pathname === i.to);

  return (
    <div className="min-h-screen flex flex-col bg-[#07090e] text-slate-100">
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#07090e]/92 backdrop-blur-xl">
        <div
          ref={navRef}
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          <Link to="/" className="flex items-center gap-3 group">
            <OktacelLogo className="h-9 w-9 transition-transform duration-200 group-hover:scale-105" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-base font-bold tracking-tight text-white">
                  OKTACEL-64
                </span>
                <span className="hidden rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300 sm:inline-block">
                  v1.4-RATIFIED
                </span>
              </div>
              <div className="font-mono text-[10px] tracking-wider text-slate-400">
                UNIFIED SILICON ECOSYSTEM
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Main navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/35'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`
              }
            >
              Overview
            </NavLink>

            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu((m) => (m === 'silicon' ? null : 'silicon'))}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  isSiliconActive || openMenu === 'silicon'
                    ? 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/35'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <span>Silicon &amp; SoC</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openMenu === 'silicon' ? 'rotate-180' : ''}`} />
              </button>
              {openMenu === 'silicon' && (
                <div className="absolute left-0 top-full mt-2 w-80 rounded-2xl border border-slate-700/80 bg-[#0b101b]/98 p-2 shadow-2xl shadow-black/70 backdrop-blur-xl">
                  {SILICON_ITEMS.map(({ to, label, desc, icon: Icon }) => (
                    <Link
                      key={to}
                      to={to}
                      className={`flex items-start gap-3 rounded-xl p-3 transition ${
                        location.pathname === to
                          ? 'bg-amber-500/12 text-amber-200'
                          : 'hover:bg-slate-800/70 text-slate-200'
                      }`}
                    >
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900">
                        <Icon className="h-4 w-4 text-amber-300" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{label}</div>
                        <div className="text-xs text-slate-400">{desc}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu((m) => (m === 'isa' ? null : 'isa'))}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  isIsaActive || openMenu === 'isa'
                    ? 'bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/35'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <span>ISA &amp; Software</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openMenu === 'isa' ? 'rotate-180' : ''}`} />
              </button>
              {openMenu === 'isa' && (
                <div className="absolute left-0 top-full mt-2 w-80 rounded-2xl border border-slate-700/80 bg-[#0b101b]/98 p-2 shadow-2xl shadow-black/70 backdrop-blur-xl">
                  {ISA_ITEMS.map(({ to, label, desc, icon: Icon }) => (
                    <Link
                      key={to}
                      to={to}
                      className={`flex items-start gap-3 rounded-xl p-3 transition ${
                        location.pathname === to
                          ? 'bg-cyan-500/12 text-cyan-200'
                          : 'hover:bg-slate-800/70 text-slate-200'
                      }`}
                    >
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900">
                        <Icon className="h-4 w-4 text-cyan-300" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{label}</div>
                        <div className="text-xs text-slate-400">{desc}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/instructions"
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/35'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`
              }
            >
              Instructions
            </NavLink>
            <NavLink
              to="/chiplets"
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/35'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`
              }
            >
              Chiplets
            </NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <NavLink
              to="/licensing"
              className={({ isActive }) =>
                `hidden items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition sm:inline-flex ${
                  isActive
                    ? 'border-amber-400 bg-amber-400 text-slate-950'
                    : 'border-amber-400/45 bg-amber-500/12 text-amber-200 hover:bg-amber-400 hover:text-slate-950'
                }`
              }
            >
              <Scale className="h-3.5 w-3.5" />
              <span>Licensing</span>
            </NavLink>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-300 hover:text-white lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {(isSiliconActive || isIsaActive) && (
          <div className="hidden border-t border-slate-800/70 bg-[#090d16]/95 lg:block">
            <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2 sm:px-6 lg:px-8">
              <span className="mr-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                {isSiliconActive ? 'Silicon & SoC' : 'ISA & Software'}
              </span>
              {(isSiliconActive ? SILICON_ITEMS : ISA_ITEMS).map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `rounded-md px-2.5 py-1 font-mono text-xs transition ${
                      isActive
                        ? 'bg-slate-800 text-amber-300 font-semibold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>
          </div>
        )}

        {mobileOpen && (
          <div className="border-t border-slate-800 bg-[#0a0e17] px-4 py-3 lg:hidden">
            <div className="grid grid-cols-2 gap-1.5">
              {ALL_MOBILE.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                      isActive
                        ? 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/35'
                        : 'text-slate-300 hover:bg-slate-800/70'
                    }`
                  }
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-slate-800/80 bg-[#05070c]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="flex items-center gap-2.5">
                <OktacelLogo className="h-7 w-7" />
                <span className="font-display text-base font-bold text-white">OKTACEL-64</span>
              </div>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
                A clean-sheet 64-bit architecture designed to bring general-purpose computing, graphics
                and AI matrix acceleration together on one coherent chip or multi-chiplet package.
              </p>
              <Link
                to="/licensing"
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-amber-300 transition hover:bg-amber-400 hover:text-slate-950"
              >
                <Scale className="h-3.5 w-3.5" />
                Commercial ASIC &amp; PDK RTL Licensing
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-8">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Silicon &amp; SoC
                </div>
                <ul className="mt-3 space-y-2 text-xs text-slate-400">
                  <li><Link to="/cores" className="hover:text-amber-300">Cores &amp; Pipelines</Link></li>
                  <li><Link to="/architecture" className="hover:text-amber-300">SoC &amp; Memory</Link></li>
                  <li><Link to="/buses" className="hover:text-amber-300">Buses &amp; Fabric</Link></li>
                  <li><Link to="/chiplets" className="hover:text-amber-300">Chiplets &amp; T64-XLINK</Link></li>
                </ul>
              </div>
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  ISA, Software &amp; Licensing
                </div>
                <ul className="mt-3 space-y-2 text-xs text-slate-400">
                  <li><Link to="/isa" className="hover:text-amber-300">ISA &amp; Profiles</Link></li>
                  <li><Link to="/instructions" className="hover:text-amber-300">156 Instruction Explorer</Link></li>
                  <li><Link to="/abi" className="hover:text-amber-300">ABI &amp; LLVM 22.1.8</Link></li>
                  <li><Link to="/licensing" className="hover:text-amber-300">Open-Source &amp; ASIC Licences</Link></li>
                </ul>
              </div>
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Release Summary
                </div>
                <ul className="mt-3 space-y-1.5 font-mono text-[11px] text-slate-400">
                  <li>Ratified: <span className="text-emerald-300">v1.0 · v1.2 · v1.4</span></li>
                  <li>Open Specs: <span className="text-cyan-300">CC-BY-4.0</span></li>
                  <li>Open Code: <span className="text-cyan-300">Apache-2.0 / GPL-2.0 / MIT</span></li>
                  <li>PDK / ASIC RTL: <span className="text-amber-300">Commercial Fee</span></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-800/80 pt-6 font-mono text-[11px] text-slate-500 sm:flex-row sm:items-center">
            <span>Generated directly from canonical OKTACEL-64 specifications</span>
            <span>Open-source ecosystem · Commercial fee applies to ASIC and PDK-approved RTL files</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
