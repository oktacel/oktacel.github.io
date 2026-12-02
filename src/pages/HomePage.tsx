import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Cpu,
  Binary,
  Terminal,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Scale,
  Compass,
} from 'lucide-react';
import { MetricTile, SectionTitle, StatusPill } from '../components/UiPrimitives';

const FOUR_PILLARS = [
  {
    tag: 'BASE · Scalar Computing',
    badge: 'v1.0 / v1.2 / v1.4 RATIFIED',
    accent: 'text-amber-300',
    border: 'border-amber-500/30',
    title: 'Fast, Predictable General-Purpose Cores',
    prose:
      'Every OKTACEL-64 chip starts with a clean 64-bit scalar core built to run operating systems such as Linux smoothly. Explicit predicate registers, aligned 32-bit/64-bit packets, ratified v1.2 BASE_PERF extensions, and v1.4 platform interrupts eliminate legacy flags bottlenecks.',
    facts: [
      'Configurable 5-stage / 7-stage (PIPE7=1) scalar RTL (5.69 CM/MHz) and 4-wide OoO RTL (7.84 CM/MHz)',
      'Boots Linux 7.3.6 to BusyBox on threaded Verilated RTL (t64_soc_top & two-die t64_duo_top)',
      'Native Clang/LLVM 22.1.8 compiler, LLD linker, musl 1.2.5 and depth-12 Bitwuzla lockstep proof',
    ],
    to: '/cores',
    cta: 'Explore Cores & Performance',
  },
  {
    tag: 'LANE · Vector & Graphics',
    badge: 'v1.0-RATIFIED + EXT',
    accent: 'text-cyan-300',
    border: 'border-cyan-500/30',
    title: 'Scalable Parallelism for Graphics and Media',
    prose:
      'Instead of bolting a separate GPU architecture onto the side of a CPU, LANE brings vector computing and GPU-style parallel waves into the same instruction set. Software writes once and scales cleanly across narrow low-power chips or wide workstation accelerators.',
    facts: [
      '200 MHz 55 nm pipelined LANE/MAC datapath (PIPE_DATAPATH=1) with 20/20 formal equivalence proofs',
      'Vector registers adapt from 128-bit to 4096-bit widths; scalar FP shares lane 0 to save die area',
      'Native Vulkan 1.4.363.1 ICD, SPIR-V lowering, 386/386 OCP-MX CTS passes & live Linux Cornell Box',
    ],
    to: '/isa',
    cta: 'Read About the ISA',
  },
  {
    tag: 'TILE · AI & Matrix Acceleration',
    badge: 'v1.0-RATIFIED',
    accent: 'text-emerald-300',
    border: 'border-emerald-500/30',
    title: 'Built-In Matrix Maths and Background Data Movement',
    prose:
      'Modern AI workloads spend most of their energy waiting on memory. TILE pairs 2D matrix engines with background data transfers tracked by simple hardware tickets, so the chip can calculate one block of data while fetching the next without stalling.',
    facts: [
      'Supports dense matrices, 2:4 structured sparsity and modern OCP microscaling formats (MXFP8/6/4)',
      'Numeric formats live in a 64-entry look-up table, leaving 37 slots open for future AI formats',
      'Background transfers travel on a dedicated coherent B-plane with hardware DMA snooping',
    ],
    to: '/architecture',
    cta: 'Explore SoC & Memory',
  },
  {
    tag: 'T64-XLINK · Multi-Chiplet Scaling',
    badge: 'VERIFIED RTL',
    accent: 'text-indigo-300',
    border: 'border-indigo-500/30',
    title: 'Four Chiplets Acting as One Coherent Computer',
    prose:
      'When a single piece of silicon is no longer enough, T64-XLINK links four OKTACEL-64 chiplets directly together on a standard organic package—without expensive silicon interposers or slow protocol bridges. Every chiplet reaches its neighbours in a single hop.',
    facts: [
      'Scales smoothly from 16 agents on one die to 64 coherent agents across four chiplets',
      'Live Linux 7.3.6 boot on two-die t64_duo_top with MMIO, DMA and IRQs crossing XLINK',
      '556,056 bit-exact stress packets with 8,975 CRC faults recovered and 53.66% wire power savings',
    ],
    to: '/chiplets',
    cta: 'Explore Chiplets & T64-XLINK',
  },
];

const VISITOR_PATHS = [
  {
    icon: Cpu,
    accent: 'text-amber-300',
    title: 'Silicon & SoC Designers',
    prose:
      'Inspect the 5/7-stage scalar and 4-wide OoO RTL cores, dual-plane radial memory fabric, T64-XLINK chiplets, and 55 nm ics55 worst-corner timing signoff alongside 130 nm and 180 nm open-PDK flows.',
    links: [
      { label: 'Cores & Pipelines', to: '/cores' },
      { label: 'Buses & Fabric', to: '/buses' },
      { label: 'Chiplets & T64-XLINK', to: '/chiplets' },
    ],
  },
  {
    icon: Terminal,
    accent: 'text-cyan-300',
    title: 'Software, Compiler & OS Teams',
    prose:
      'Understand the instruction formats, inspect all 156 canonical instructions across v1.0, v1.2 BASE_PERF and LANE_COMPUTE, and see how LLVM 22.1.8, musl 1.2.5 and Linux 7.3.6 target OKTACEL-64.',
    links: [
      { label: 'ISA & Profiles', to: '/isa' },
      { label: 'Instruction Explorer', to: '/instructions' },
      { label: 'ABI & Toolchain', to: '/abi' },
    ],
  },
  {
    icon: Scale,
    accent: 'text-emerald-300',
    title: 'Commercial Tape-Out & Licensing',
    prose:
      'OKTACEL-64 is open source to study, simulate and build software on across its 11-repository ecosystem. Companies manufacturing chips with ASIC or foundry PDK-approved RTL files license certified packages.',
    links: [
      { label: 'Licensing & Commercial Fees', to: '/licensing' },
      { label: 'SoC & Memory Architecture', to: '/architecture' },
    ],
  },
];

const ECOSYSTEM_STACK = [
  {
    layer: 'Layer 5',
    name: 'Operating Systems, Graphics & Applications',
    tone: 'border-indigo-500/35 bg-indigo-500/8',
    badge: 'text-indigo-300',
    licence: 'GPL-2.0 / Apache-2.0 / MIT',
    prose: 'Boots Linux 7.3.6 + BusyBox 1.37.0 on Verilated RTL (t64_soc_top & t64_duo_top), runs Vulkan 1.4.363.1 (386/386 OCP-MX CTS), OKTACEL RISE, Pathways Cornell Box and CoreMark 2K.',
    to: '/abi',
    cta: 'Software Stack',
  },
  {
    layer: 'Layer 4',
    name: 'Native Compiler, Linker & C Standard Library',
    tone: 'border-cyan-500/35 bg-cyan-500/8',
    badge: 'text-cyan-300',
    licence: 'LLVM-Exception / MIT',
    prose: 'A native Clang/LLVM 22.1.8 toolchain, LLD linker, compiler-rt builtins and musl 1.2.5 port emit standard ELF64 (0x7464) binaries directly—zero translation from another ISA.',
    to: '/abi',
    cta: 'ABI & LLVM 22.1.8',
  },
  {
    layer: 'Layer 3',
    name: 'Unified 64-Bit Instruction Set (v1.0 / v1.2 / v1.4)',
    tone: 'border-amber-500/35 bg-amber-500/8',
    badge: 'text-amber-300',
    licence: 'Open Spec (CC-BY-4.0)',
    prose: 'One canonical JSON table (oktacel-isa) defines all 156 instructions across ratified v1.0, v1.2 BASE_PERF, and LANE_COMPUTE profiles, generating hardware decoders and LLVM TableGen.',
    to: '/instructions',
    cta: '156 Instructions',
  },
  {
    layer: 'Layer 2',
    name: 'Coherent SoC Cores, Memory Fabric & Chiplets',
    tone: 'border-emerald-500/35 bg-emerald-500/8',
    badge: 'text-emerald-300',
    licence: 'Open Reference · Commercial ASIC Fee',
    prose: 'Synthesizable SystemVerilog 5/7-stage scalar and 4-wide OoO cores, 200 MHz LANE shader/MAC units, dual-plane memory fabric with RTL B-plane DMA snooping, dual-5K DPU and T64-XLINK.',
    to: '/architecture',
    cta: 'SoC Architecture',
  },
  {
    layer: 'Layer 1',
    name: 'Formal Proofs, 55 nm Hardening & Commercial Silicon',
    tone: 'border-amber-400/45 bg-amber-400/10',
    badge: 'text-amber-200',
    licence: 'Commercial PDK / ASIC Licence',
    prose: 'Bitwuzla <1M-variable proofs paired with 55 nm ics55 signoff (rpc1-phy-lane at 204.7 MHz worst-corner, 0 DRC/LVS across 9 corners), open-PDK macros and commercial foundry RTL drops.',
    to: '/licensing',
    cta: 'View Licensing',
  },
];

export function HomePage() {
  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-[#070a11]">
        <div className="wafer-grid pointer-events-none absolute inset-0 opacity-65" />
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(245,158,11,0.12) 0%, rgba(34,211,238,0.07) 45%, transparent 72%)',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <StatusPill status="v1.0 · v1.2 · v1.4 RATIFIED" />
                <span className="inline-flex items-center gap-1 rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                  <Sparkles className="h-3 w-3 text-amber-400" />
                  11-Repo Open Ecosystem · Commercial Silicon
                </span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.09]">
                One Clean Architecture for{' '}
                <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-cyan-300 bg-clip-text text-transparent">
                  CPU, Graphics &amp; AI
                </span>{' '}
                Silicon.
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                OKTACEL-64 is a clean-sheet 64-bit chip architecture built for the next 25 years. Rather
                than splitting general-purpose computing, graphics and AI across incompatible chips and
                compilers, it brings them together under one coherent instruction set—from a single
                embedded core up to a four-chiplet workstation package.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                The specifications, compiler and reference models are open source so anyone can learn,
                simulate and build software freely. Companies taking hardened, foundry PDK-approved RTL
                into commercial silicon do so under a straightforward commercial licence.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#ecosystem-pillars"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('ecosystem-pillars')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300"
                >
                  <Compass className="h-4 w-4" />
                  Explore the Ecosystem
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/instructions"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/85 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:text-cyan-200"
                >
                  <Binary className="h-4 w-4 text-cyan-400" />
                  Browse 156 Instructions
                </Link>
                <Link
                  to="/licensing"
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-sm font-medium text-amber-200 transition hover:border-amber-400 hover:bg-amber-400 hover:text-slate-950"
                >
                  <Scale className="h-4 w-4" />
                  Licensing
                </Link>
              </div>
            </div>

            {/* Clean Visual Quad-Chiplet Silicon Reticle SVG */}
            <div className="lg:col-span-6">
              <div className="die-card relative overflow-hidden rounded-2xl p-5 sm:p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    OKTACEL-64 QUAD-CHIPLET PACKAGE OVERVIEW
                  </span>
                  <span className="font-mono text-[11px] text-emerald-300">4 Coherent Dies</span>
                </div>

                <svg viewBox="0 0 480 340" className="h-auto w-full" role="img" aria-label="OKTACEL-64 Quad-Chiplet Package Overview">
                  <defs>
                    <pattern id="smallGrid" width="16" height="16" patternUnits="userSpaceOnUse">
                      <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(148,163,184,0.07)" strokeWidth="0.7" />
                    </pattern>
                    <linearGradient id="amberGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="rgba(245,158,11,0.26)" />
                      <stop offset="100%" stopColor="rgba(245,158,11,0.05)" />
                    </linearGradient>
                    <linearGradient id="cyanGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="rgba(34,211,238,0.24)" />
                      <stop offset="100%" stopColor="rgba(34,211,238,0.05)" />
                    </linearGradient>
                    <linearGradient id="emeraldGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="rgba(16,185,129,0.24)" />
                      <stop offset="100%" stopColor="rgba(16,185,129,0.05)" />
                    </linearGradient>
                    <linearGradient id="indigoGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="rgba(129,140,248,0.26)" />
                      <stop offset="100%" stopColor="rgba(129,140,248,0.05)" />
                    </linearGradient>
                  </defs>

                  <rect x="12" y="12" width="456" height="316" rx="16" fill="#090d16" stroke="#1e293b" strokeWidth="1.5" />
                  <rect x="12" y="12" width="456" height="316" rx="16" fill="url(#smallGrid)" />
                  <text x="240" y="30" textAnchor="middle" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                    STANDARD ORGANIC PACKAGE · NO SILICON INTERPOSER REQUIRED
                  </text>

                  {/* Interconnect Traces */}
                  <line x1="204" y1="102" x2="276" y2="102" stroke="#818cf8" strokeWidth="2.5" strokeOpacity="0.4" />
                  <line x1="204" y1="102" x2="276" y2="102" stroke="#a5b4fc" strokeWidth="2" className="animate-signal" />
                  <line x1="204" y1="242" x2="276" y2="242" stroke="#818cf8" strokeWidth="2.5" strokeOpacity="0.4" />
                  <line x1="204" y1="242" x2="276" y2="242" stroke="#a5b4fc" strokeWidth="2" className="animate-signal" />
                  <line x1="120" y1="154" x2="120" y2="190" stroke="#818cf8" strokeWidth="2.5" strokeOpacity="0.4" />
                  <line x1="120" y1="154" x2="120" y2="190" stroke="#a5b4fc" strokeWidth="2" className="animate-signal" />
                  <line x1="360" y1="154" x2="360" y2="190" stroke="#818cf8" strokeWidth="2.5" strokeOpacity="0.4" />
                  <line x1="360" y1="154" x2="360" y2="190" stroke="#a5b4fc" strokeWidth="2" className="animate-signal" />
                  <line x1="196" y1="146" x2="284" y2="198" stroke="#f59e0b" strokeWidth="2.5" strokeOpacity="0.38" />
                  <line x1="196" y1="146" x2="284" y2="198" stroke="#fbbf24" strokeWidth="2" className="animate-signal" />
                  <line x1="284" y1="146" x2="196" y2="198" stroke="#22d3ee" strokeWidth="2.5" strokeOpacity="0.38" />
                  <line x1="284" y1="146" x2="196" y2="198" stroke="#67e8f9" strokeWidth="2" className="animate-signal-slow" />
                  <rect x="200" y="159" width="80" height="24" rx="12" fill="#0f172a" stroke="#475569" strokeWidth="1.4" />
                  <text x="240" y="174.5" textAnchor="middle" fill="#c7d2fe" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
                    1-HOP XLINK
                  </text>

                  {/* 4 Dies */}
                  <rect x="38" y="50" width="166" height="104" rx="10" fill="url(#amberGrad)" stroke="rgba(245,158,11,0.55)" strokeWidth="1.5" />
                  <text x="52" y="72" fill="#fde68a" fontSize="11.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">DIE 00 · BASE CORES</text>
                  <text x="52" y="90" fill="#cbd5e1" fontSize="9.5" fontFamily="Inter, sans-serif">General-purpose 64-bit CPUs</text>
                  <text x="52" y="108" fill="#cbd5e1" fontSize="9.5" fontFamily="Inter, sans-serif">Linux OS &amp; system control</text>
                  <text x="52" y="138" fill="#fbbf24" fontSize="9" fontFamily="JetBrains Mono, monospace">16 Agents · 8 Memory Homes</text>

                  <rect x="276" y="50" width="166" height="104" rx="10" fill="url(#cyanGrad)" stroke="rgba(34,211,238,0.55)" strokeWidth="1.5" />
                  <text x="290" y="72" fill="#a5f3fc" fontSize="11.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">DIE 01 · LANE GRAPHICS</text>
                  <text x="290" y="90" fill="#cbd5e1" fontSize="9.5" fontFamily="Inter, sans-serif">Scalable vector &amp; shader waves</text>
                  <text x="290" y="108" fill="#cbd5e1" fontSize="9.5" fontFamily="Inter, sans-serif">Vulkan 1.4 &amp; floating-point</text>
                  <text x="290" y="138" fill="#67e8f9" fontSize="9" fontFamily="JetBrains Mono, monospace">128-bit to 4096-bit Vectors</text>

                  <rect x="38" y="190" width="166" height="104" rx="10" fill="url(#emeraldGrad)" stroke="rgba(16,185,129,0.55)" strokeWidth="1.5" />
                  <text x="52" y="212" fill="#a7f3d0" fontSize="11.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">DIE 10 · TILE AI MATRIX</text>
                  <text x="52" y="230" fill="#cbd5e1" fontSize="9.5" fontFamily="Inter, sans-serif">Dense &amp; sparse matrix engines</text>
                  <text x="52" y="248" fill="#cbd5e1" fontSize="9.5" fontFamily="Inter, sans-serif">Background 2D tile transfers</text>
                  <text x="52" y="278" fill="#6ee7b7" fontSize="9" fontFamily="JetBrains Mono, monospace">OCP Microscaling · 8 Tickets</text>

                  <rect x="276" y="190" width="166" height="104" rx="10" fill="url(#indigoGrad)" stroke="rgba(129,140,248,0.55)" strokeWidth="1.5" />
                  <text x="290" y="212" fill="#c7d2fe" fontSize="11.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">DIE 11 · DISPLAY &amp; I/O</text>
                  <text x="290" y="230" fill="#cbd5e1" fontSize="9.5" fontFamily="Inter, sans-serif">Dual 5K60 DisplayPort 2.1</text>
                  <text x="290" y="248" fill="#cbd5e1" fontSize="9.5" fontFamily="Inter, sans-serif">Royalty-free OCP BoW 2.0 links</text>
                  <text x="290" y="278" fill="#a5b4fc" fontSize="9" fontFamily="JetBrains Mono, monospace">Direct 1-Hop Chiplet Links</text>

                  <text x="240" y="315" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono, monospace">
                    OUTER EDGES REMAIN FREE FOR LPDDR6 / HBM4 MEMORY, STORAGE &amp; DISPLAYS
                  </text>
                </svg>

                <p className="mt-3 text-xs leading-relaxed text-slate-400">
                  Each chiplet is identical and carries all compute domains. Shown above are the four architectural
                  capabilities working together across a single coherent four-die package.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MetricTile label="Instruction Set" value="156 Opcodes" detail="111 frozen v1.0 rows, 23 ratified v1.2 BASE_PERF rows, plus 22 LANE_COMPUTE extensions." accent="amber" />
            <MetricTile label="Verified RTL" value="7.84 CM/MHz" detail="4-wide OoO RTL (5.69 scalar, PIPE7=1) & 55 nm rpc1-phy-lane closed at 204.7 MHz worst-corner." accent="cyan" />
            <MetricTile label="Chiplet Scale" value="64 Agents" detail="Four identical chiplets on an organic package, plus live Linux boot on two-die t64_duo_top." accent="indigo" />
            <MetricTile label="Working Software" value="Linux 7.3.6" detail="Native LLVM 22.1.8, musl 1.2.5, BusyBox, Vulkan 1.4.363.1 & 386/386 OCP-MX CTS." accent="emerald" />
          </div>
        </div>
      </section>

      {/* 2. FOUR PILLARS — ALL VISIBLE ON SCROLL (ZERO TABS NEEDED) */}
      <section id="ecosystem-pillars" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle
          step="01"
          eyebrow="Inside the Architecture"
          title="Four Building Blocks, One Coherent System"
          description="Modern systems often struggle because the CPU, GPU and AI accelerator speak different languages and copy data back and forth. OKTACEL-64 solves this by uniting four clean building blocks under a single memory model and compiler."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {FOUR_PILLARS.map((pillar) => (
            <div key={pillar.tag} className={`die-card flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${pillar.border}`}>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`font-mono text-xs font-bold ${pillar.accent}`}>{pillar.tag}</span>
                  <StatusPill status={pillar.badge} size="xs" />
                </div>
                <h3 className="mt-3 text-xl font-bold text-white">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{pillar.prose}</p>
                <ul className="mt-4 space-y-2 border-t border-slate-800/80 pt-4">
                  {pillar.facts.map((fact) => (
                    <li key={fact} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 pt-2">
                <Link
                  to={pillar.to}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-amber-300 transition hover:text-amber-200"
                >
                  <span>{pillar.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. HOW THE ECOSYSTEM FITS TOGETHER — VERTICAL STACK */}
      <section className="border-y border-slate-800/80 bg-[#090d16]/75">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionTitle
            step="02"
            eyebrow="From Software Down to Silicon"
            title="How the OKTACEL-64 Ecosystem Fits Together"
            description="Follow the stack from top to bottom to see how operating systems, compilers, the instruction set, hardware blocks and commercial foundry packages connect—with a clear line between open-source layers and commercial silicon licensing."
          />

          <div className="space-y-3">
            {ECOSYSTEM_STACK.map((row) => (
              <div key={row.layer} className={`rounded-2xl border p-5 sm:p-6 ${row.tone}`}>
                <div className="grid items-center gap-4 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`font-mono text-xs font-bold ${row.badge}`}>{row.layer}</span>
                      <StatusPill status={row.licence} size="xs" />
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-white">{row.name}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-300 lg:col-span-6">{row.prose}</p>
                  <div className="flex lg:col-span-2 lg:justify-end">
                    <Link
                      to={row.to}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-950/90 px-3.5 py-2 font-mono text-xs font-semibold text-white transition hover:border-amber-400/60 hover:text-amber-200"
                    >
                      {row.cta}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHERE TO GO NEXT — ALL 3 AUDIENCES VISIBLE AT ONCE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle
          step="03"
          eyebrow="Explore by Interest"
          title="Jump Straight to What Matters to Your Team"
          description="Whether you are designing custom chips, porting compilers and Linux, or evaluating commercial silicon licensing, every guide below is laid out to read smoothly from top to bottom."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {VISITOR_PATHS.map((path) => {
            const Icon = path.icon;
            return (
              <div key={path.title} className="die-card flex flex-col justify-between rounded-2xl p-6">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900">
                    <Icon className={`h-5 w-5 ${path.accent}`} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">{path.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{path.prose}</p>
                </div>
                <div className="mt-5 flex flex-col gap-2 border-t border-slate-800/80 pt-4">
                  {path.links.map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      className="group flex items-center justify-between rounded-lg border border-slate-800/80 bg-slate-950/60 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-amber-400/50 hover:text-amber-200"
                    >
                      <span>{l.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-amber-400 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. OPEN ECOSYSTEM + COMMERCIAL SILICON CALLOUT */}
      <section className="border-t border-slate-800/80 bg-[#090d16]/75">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="die-card overflow-hidden rounded-2xl border-amber-500/35 p-6 sm:p-8 lg:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <StatusPill status="OPEN-SOURCE ECOSYSTEM" />
                  <StatusPill status="COMMERCIAL ASIC & PDK RTL FEE" />
                </div>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Open to Study and Build On. Commercially Licensed for Silicon Production.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Universities, independent developers and software teams can freely use the OKTACEL-64
                  specifications, compiler, simulators and open reference code. Companies that wish to
                  manufacture chips using hardened, ASIC-ready or foundry PDK-approved RTL files pay a
                  commercial licence fee that includes signoff collateral and engineering support.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <Link
                  to="/licensing"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300 lg:w-auto"
                >
                  <Scale className="h-4 w-4" />
                  Read Licensing Details
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Transparent path from research to foundry tape-out</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
