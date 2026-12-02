import { HardDrive, Shield, CheckCircle2 } from 'lucide-react';
import { PageHero, SectionTitle, BitDiagram, StatusPill, ChapterNav } from '../components/UiPrimitives';

const SOC_SUBSYSTEMS = [
  {
    title: 'Central Scalar CPU Clusters (8 Agents)',
    accent: 'border-amber-500/35 text-amber-300',
    prose:
      'Placed right at the centre of the die around a fast crossbar so every CPU core has the same, predictable six-cycle journey to every memory controller—eliminating uneven latency across the chip.',
  },
  {
    title: 'Perimeter Graphics & AI Clusters (8 Agents)',
    accent: 'border-cyan-500/35 text-cyan-300',
    prose:
      'Positioned along the outer edge directly next to the memory controllers with wide 64-byte links. Heavy matrix and graphics streams stay on the perimeter so they never slow down CPU cache misses.',
  },
  {
    title: 'Eight Coherent Memory Homes & Shared Cache',
    accent: 'border-emerald-500/35 text-emerald-300',
    prose:
      'Each memory home combines a shared cache slice, a coherence directory and a DRAM controller. Atomic updates run directly inside the home unit rather than bouncing data back and forth between cores.',
  },
  {
    title: 'Display, Protected Storage & Ordered Peripherals',
    accent: 'border-indigo-500/35 text-indigo-300',
    prose:
      'High-rate devices such as the dual-5K display engine and storage controllers use protected DMA, while serial ports, timers and interrupt routers sit behind a strictly ordered peripheral bridge.',
  },
];

const SCOPES = [
  { level: '0 · Thread', reach: 'Single hardware thread', fabric: 'Stays completely inside the core (zero network traffic).' },
  { level: '1 · Wave', reach: '32-thread GPU subgroup', fabric: 'Synchronises locally inside the graphics cluster.' },
  { level: '2 · Workgroup', reach: 'Shared cluster scratchpad', fabric: 'Flushes local writes to cluster SRAM; never touches main memory.' },
  { level: '3 · Device', reach: 'All 16 agents on one die', fabric: 'Drains on-die memory homes cleanly with zero inter-chiplet traffic.' },
  { level: '4 · System', reach: 'All 64 agents across 4 chiplets', fabric: 'Coordinates all four chiplets before signalling completion.' },
];

const REF_MEM_MAP = [
  { range: '0x0000_0000_0000 – 0x0000_0200_0000', region: 'Boot ROM & Firmware', notes: 'Initial reset code and platform firmware hand-off' },
  { range: '0x0000_0200_0000 – 0x0000_0201_0000', region: 'Local Core Timers', notes: 'Per-core timer comparison and interrupt delivery' },
  { range: '0x0000_0c00_0000 – 0x0000_1000_0000', region: 'Interrupt Controller', notes: 'Routes external device interrupts across cores cleanly' },
  { range: '0x0000_1000_0000 – 0x0000_1000_1000', region: 'Serial Console (UART)', notes: 'Boot console and interactive terminal I/O' },
  { range: '0x0000_1000_2000 – 0x0000_1000_2008', region: 'v1.4 Platform Interrupts', notes: 'Ratified zero-opcode MMIO IRQ contract (cause 0x80, timer-first priority)' },
  { range: '0x0000_1000_9000 – 0x0000_1000_a000', region: 'SoC PMU & Snoop Counters', notes: 'Hardware performance and RTL B-plane DMA snoop counters exposed in Linux sysfs' },
  { range: '0x0000_1010_0000 – 0x0000_1011_0000', region: 'T64-DPU Display & Audio', notes: 'Control registers for dual 5K60 DisplayPort 2.1 output and IOMMU-backed scanout' },
  { range: '0x0080_0000_0000 – 0x0100_0000_0000', region: '512 GiB Main System Memory', notes: 'Starts at 512 GiB so one large L3 page entry can map the whole coherent bank' },
];

export function ArchitecturePage() {
  return (
    <div>
      <PageHero
        eyebrow="SoC & Memory Architecture"
        title="One Shared Memory Model Across CPUs, Graphics and AI"
        subtitle="An OKTACEL-64 system-on-chip lets general-purpose cores, graphics shaders, matrix accelerators, PCIe/NVMe devices and displays share one coherent address space—verified with full RTL B-plane DMA snooping, dual-hart SMP and live Linux 7.3.6 boot."
        badges={['UNIFIED COHERENT SOC', 'RTL B-PLANE DMA SNOOP', 'LINUX 7.3.6 ON RTL']}
        jumpLinks={[
          { id: 'soc-org', label: 'SoC Layout' },
          { id: 'scoped-memory', label: 'Memory Ordering' },
          { id: 'mmu-rings', label: 'Virtual Memory & Rings' },
          { id: 'mem-map', label: 'System Memory Map' },
        ]}
      />

      {/* 1. SOC ORGANISATION — DIAGRAM + ALL 4 SUBSYSTEMS VISIBLE */}
      <section id="soc-org" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle
          step="01"
          eyebrow="System Organisation"
          title="How a Complete OKTACEL-64 Die Is Organised"
          description="Every block on an OKTACEL-64 die has a clear job and a dedicated communication lane. Latency-sensitive CPU requests travel on the demand network, whilst heavy AI, NVMe and graphics streams travel on a coherent bulk path with hardware DMA snooping."
        />

        <div className="die-card mb-6 rounded-2xl p-5 sm:p-6">
          <svg viewBox="0 0 680 320" className="h-auto w-full" role="img" aria-label="OKTACEL-64 Unified SoC Organisation">
            <rect x="8" y="8" width="664" height="304" rx="14" fill="#080c15" stroke="#1e293b" strokeWidth="1.5" />

            {/* Left Column: Compute */}
            <rect x="28" y="28" width="276" height="92" rx="10" fill="rgba(245,158,11,0.12)" stroke="rgba(245,158,11,0.55)" strokeWidth="1.5" />
            <text x="44" y="54" fill="#fde68a" fontSize="12.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
              8 × SCALAR CPU CLUSTERS
            </text>
            <text x="44" y="75" fill="#cbd5e1" fontSize="10.5" fontFamily="Inter, sans-serif">
              Linux OS, applications &amp; system orchestration
            </text>
            <text x="44" y="98" fill="#fbbf24" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              Private L1/L2 caches · Strict TSO option
            </text>

            <rect x="28" y="138" width="276" height="92" rx="10" fill="rgba(34,211,238,0.11)" stroke="rgba(34,211,238,0.55)" strokeWidth="1.5" />
            <text x="44" y="164" fill="#a5f3fc" fontSize="12.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
              8 × GRAPHICS &amp; AI CLUSTERS
            </text>
            <text x="44" y="185" fill="#cbd5e1" fontSize="10.5" fontFamily="Inter, sans-serif">
              LANE vector waves, TILE matrix engines &amp; local SRAM
            </text>
            <text x="44" y="208" fill="#67e8f9" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              Background 2D tile DMA · 8 barrier tickets
            </text>

            {/* Connecting Lanes */}
            <path d="M304 74 H378" stroke="#f59e0b" strokeWidth="3" className="animate-signal" />
            <text x="341" y="64" textAnchor="middle" fill="#fbbf24" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              Demand Plane
            </text>
            <path d="M304 184 H378" stroke="#10b981" strokeWidth="3" className="animate-signal" />
            <text x="341" y="174" textAnchor="middle" fill="#34d399" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              Bulk Plane
            </text>

            {/* Right Column: Memory Homes & DRAM */}
            <rect x="378" y="28" width="274" height="202" rx="10" fill="rgba(16,185,129,0.11)" stroke="rgba(16,185,129,0.55)" strokeWidth="1.5" />
            <text x="394" y="54" fill="#a7f3d0" fontSize="12.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
              8 × COHERENT MEMORY HOMES
            </text>
            <text x="394" y="75" fill="#cbd5e1" fontSize="10.5" fontFamily="Inter, sans-serif">
              Shared system cache, coherence directory &amp; atomics
            </text>

            <rect x="394" y="92" width="242" height="52" rx="7" fill="#09101d" stroke="rgba(16,185,129,0.35)" />
            <text x="515" y="113" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">
              Priority Scheduler
            </text>
            <text x="515" y="131" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              Page Walks &gt; CPU &gt; Atomics &gt; Display &gt; Bulk AI
            </text>

            <rect x="394" y="156" width="242" height="58" rx="7" fill="#09101d" stroke="rgba(34,211,238,0.35)" />
            <text x="515" y="179" textAnchor="middle" fill="#67e8f9" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">
              External Memory &amp; Chiplet Links
            </text>
            <text x="515" y="198" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              LPDDR6 / HBM4 · T64-XLINK (up to 4 Dies)
            </text>

            {/* Bottom Row: Display & Peripherals */}
            <rect x="28" y="246" width="624" height="48" rx="10" fill="rgba(129,140,248,0.12)" stroke="rgba(129,140,248,0.5)" strokeWidth="1.5" />
            <text x="44" y="274" fill="#c7d2fe" fontSize="11.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
              DISPLAY, STORAGE &amp; PERIPHERALS —
            </text>
            <text x="276" y="274" fill="#cbd5e1" fontSize="10.5" fontFamily="Inter, sans-serif">
              Dual 5K60 DisplayPort 2.1 · Protected Storage DMA · Timers, UART &amp; Interrupt Router
            </text>
          </svg>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {SOC_SUBSYSTEMS.map((s) => (
            <div key={s.title} className={`die-card rounded-2xl border p-5 ${s.accent.split(' ')[0]}`}>
              <h3 className={`text-base font-bold ${s.accent.split(' ')[1]}`}>{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.prose}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. MEMORY ORDERING — PLAIN ENGLISH COMPARISON + SCOPE TABLE */}
      <section id="scoped-memory" className="border-y border-slate-800/80 bg-[#090d16]/75">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionTitle
            step="02"
            eyebrow="Memory Consistency"
            title="One Memory Model That Works for Both CPUs and GPUs"
            description="Historically, CPUs prefer strict memory ordering so operating systems stay bug-free, whilst GPUs need relaxed ordering to keep thousands of threads busy. OKTACEL-64 bridges both worlds cleanly without forcing a compromise."
          />

          <div className="grid gap-6 md:grid-cols-2 mb-8">
            <div className="die-card rounded-2xl border-amber-500/30 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-amber-300">Strict Mode for OS &amp; CPU Code (TSO)</h3>
                <Shield className="h-5 w-5 text-amber-400" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Any thread can enable Total Store Order with a single control bit. Stores become visible in
                a clear global sequence, overlapping loads receive the latest pending value immediately, and
                fences automatically cover the whole system—making kernel and multi-threaded software
                straightforward to write and port.
              </p>
            </div>

            <div className="die-card rounded-2xl border-cyan-500/30 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-cyan-300">Scoped Mode for Parallel Shaders &amp; AI</h3>
                <CheckCircle2 className="h-5 w-5 text-cyan-400" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                By default, parallel workloads state exactly how widely a barrier needs to reach—just a
                graphics wave, a local workgroup, one chip or the whole multi-chiplet system. Keeping local
                barriers off the main network saves energy and frees bandwidth for compute.
              </p>
            </div>
          </div>

          <div className="die-card overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-800 bg-slate-900/70 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="px-5 py-3">Scope Level</th>
                    <th className="px-5 py-3">Who Sees the Update</th>
                    <th className="px-5 py-3">What Happens in Hardware</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {SCOPES.map((s) => (
                    <tr key={s.level} className="transition hover:bg-slate-900/45">
                      <td className="px-5 py-3 font-mono text-xs font-bold text-amber-300">{s.level}</td>
                      <td className="px-5 py-3 font-medium text-slate-100">{s.reach}</td>
                      <td className="px-5 py-3 text-xs text-slate-300">{s.fabric}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VIRTUAL MEMORY & PRIVILEGE RINGS — BOTH MODES SHOWN CLEARLY */}
      <section id="mmu-rings" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle
          step="03"
          eyebrow="Virtual Memory & Security"
          title="Clean 48-Bit and 57-Bit Virtual Addressing with Three Privilege Rings"
          description="OKTACEL-64 uses straightforward 4-level (256 TiB) and 5-level (128 PiB) page tables backed by 52-bit physical addresses (up to 4 PiB of memory). The top seven bits of every pointer are available for software memory tagging without breaking address translation."
        />

        <div className="die-card rounded-2xl p-6 space-y-6">
          <BitDiagram
            title="57-Bit Virtual Address (MMU57 · 128 PiB Space · 4 KiB to 512 GiB Pages)"
            totalBits={64}
            segments={[
              { label: 'Tag', bits: '63:57', width: 7, tone: 'rose', sub: 'Pointer tag' },
              { label: 'L4', bits: '56:48', width: 9, tone: 'indigo', sub: '256 TiB' },
              { label: 'L3', bits: '47:39', width: 9, tone: 'cyan', sub: '512 GiB' },
              { label: 'L2', bits: '38:30', width: 9, tone: 'cyan', sub: '1 GiB' },
              { label: 'L1', bits: '29:21', width: 9, tone: 'emerald', sub: '2 MiB' },
              { label: 'L0', bits: '20:12', width: 9, tone: 'emerald', sub: '4 KiB' },
              { label: 'Page Offset', bits: '11:0', width: 12, tone: 'amber', sub: '4 KiB' },
            ]}
          />

          <BitDiagram
            title="64-Bit Page Table Entry (512 Entries per 4 KiB Table · Enforces Write-XOR-Execute)"
            totalBits={64}
            segments={[
              { label: '0', bits: '63:54', width: 10, tone: 'slate' },
              { label: 'Attr', bits: '53:52', width: 2, tone: 'indigo', sub: 'Cache/Dev' },
              { label: 'Physical Page Number (PA[51:12] · 4 PiB)', bits: '51:12', width: 40, tone: 'cyan' },
              { label: 'SW', bits: '11:10', width: 2, tone: 'slate' },
              { label: 'D/A', bits: '9:8', width: 2, tone: 'emerald', sub: 'Dirty/Acc' },
              { label: 'G/U', bits: '7:6', width: 2, tone: 'amber', sub: 'Glob/User' },
              { label: 'X/W/R', bits: '5:3', width: 3, tone: 'rose', sub: 'Perms' },
              { label: '0', bits: '2:1', width: 2, tone: 'slate' },
              { label: 'V', bits: '0', width: 1, tone: 'emerald' },
            ]}
          />

          <div className="grid gap-4 pt-2 md:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-amber-300">Ring 0 · User</span>
                <StatusPill status="v1.0-RATIFIED" size="xs" />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Runs user applications, AI compute kernels and graphics shaders safely isolated behind hardware page permissions.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-cyan-300">Ring 1 · Supervisor</span>
                <StatusPill status="v1.0-RATIFIED" size="xs" />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Runs Linux 7.3.6 and device schedulers directly from boot—no extra resident firmware proxy layer needed.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-indigo-300">Ring 2 · Hypervisor</span>
                <StatusPill status="PROVISIONAL" size="xs" />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Reserved for future virtualisation and root isolation, replacing legacy four-ring complexity with three clean levels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. REFERENCE PHYSICAL MEMORY MAP */}
      <section id="mem-map" className="border-t border-slate-800/80 bg-[#090d16]/75">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-5 flex items-center gap-2.5">
            <HardDrive className="h-5 w-5 text-amber-400" />
            <h2 className="text-2xl font-bold text-white">Reference 512 GiB System Address Map</h2>
          </div>
          <p className="mb-6 max-w-3xl text-sm leading-relaxed text-slate-300">
            The reference platform places main DRAM cleanly at the 512 GiB boundary so an operating system
            can cover the entire memory bank with a single large L3 page entry when desired, whilst keeping
            boot ROM, timers, display and serial consoles neatly below 4 GiB.
          </p>

          <div className="die-card overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-800 bg-slate-900/70 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="px-4 py-3">Physical Address Range</th>
                    <th className="px-4 py-3">Region</th>
                    <th className="px-4 py-3">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {REF_MEM_MAP.map((row) => (
                    <tr key={row.range} className="transition hover:bg-slate-900/45">
                      <td className="px-4 py-3 font-mono text-xs text-amber-300">{row.range}</td>
                      <td className="px-4 py-3 font-medium text-slate-100">{row.region}</td>
                      <td className="px-4 py-3 text-xs text-slate-300">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <ChapterNav
        prev={{ to: '/cores', label: 'Cores & Pipelines', subtitle: 'Processor designs, benchmarks and process nodes' }}
        next={{ to: '/isa', label: 'ISA & Profiles', subtitle: 'How the instruction set stays clean and extensible' }}
      />
    </div>
  );
}
