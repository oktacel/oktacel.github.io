import { Link } from 'react-router-dom';
import { Cpu, Gauge, Layers, Monitor, Zap, CheckCircle2, ArrowRight } from 'lucide-react';
import { PageHero, SectionTitle, StatusPill, MetricTile, ChapterNav } from '../components/UiPrimitives';
import { PDK_PROFILES } from '../data/generated';

const PIPELINE_STAGES = [
  {
    step: 'Stage 1',
    short: 'Fetch',
    title: 'Instruction Fetch & L1 Cache',
    module: 't64_fetch_buffer.sv · t64_icache.sv',
    accent: 'border-amber-500/35 text-amber-300',
    prose:
      'Reads 32-bit standard instructions and 8-byte-aligned 64-bit extended instructions without complex length guessing. Adding a compact 1 KiB instruction cache hits 97.39% of fetches during CoreMark 2K.',
  },
  {
    step: 'Stage 2',
    short: 'Decode',
    title: 'Canonical Decode & Predication',
    module: 't64_decode_stage.sv',
    accent: 'border-cyan-500/35 text-cyan-300',
    prose:
      'Generated straight from the master JSON encoding table. Tracks active PMASK windows of up to four instructions and saves any remaining window automatically if an interrupt arrives mid-block.',
  },
  {
    step: 'Stage 3',
    short: 'Execute',
    title: 'Integer, Bitmanip & Branch Unit',
    module: 't64_pipeline.sv · t64_subunits.sv',
    accent: 'border-emerald-500/35 text-emerald-300',
    prose:
      'Runs 64-bit arithmetic, bit manipulation, conditional selects and direct calls while keeping a single register writeback path—making it much simpler to scale into wide out-of-order designs later.',
  },
  {
    step: 'Stage 4',
    short: 'Memory',
    title: 'Load/Store Unit & Ordering',
    module: 't64_lsu_tso.sv',
    accent: 'border-indigo-500/35 text-indigo-300',
    prose:
      'Buffers pending stores and completes memory loads as soon as data arrives on the bus, cutting memory wait cycles in half. Supports both strict CPU store ordering and relaxed accelerator ordering.',
  },
  {
    step: 'Stage 5',
    short: 'Retire',
    title: 'Precise Commit & Trace Output',
    module: 'Formal Depth-12 Lockstep',
    accent: 'border-amber-500/35 text-amber-300',
    prose:
      'Updates architectural state strictly in programme order so faults and interrupts are always exact. Proven equivalent to the single-cycle reference model under formal verification.',
  },
];

const RTL_COREMARK = [
  { label: '0-cycle memory · standard load · no cache', cycles: 1171072, ipc: 0.3724, cmMhz: 0.8539, extWords: '533,722' },
  { label: '0-cycle memory · fast load · no cache', cycles: 1124201, ipc: 0.3879, cmMhz: 0.8895, extWords: '533,689' },
  { label: '0-cycle memory · fast load · 1 KiB L1I', cycles: 1124201, ipc: 0.3879, cmMhz: 0.8895, extWords: '14,703' },
  { label: '2-cycle memory · standard load · no cache', cycles: 1988398, ipc: 0.2193, cmMhz: 0.5029, extWords: '484,950' },
  { label: '2-cycle memory · standard load · 1 KiB L1I', cycles: 1195333, ipc: 0.3648, cmMhz: 0.8366, extWords: '13,891' },
  { label: '2-cycle memory · fast load · 1 KiB L1I', cycles: 1149667, ipc: 0.3793, cmMhz: 0.8698, extWords: '13,891' },
];

const OOO_COREMARK = [
  { config: '1-wide In-Order (RTL baseline)', spec: 'Matches Verilator RTL exactly (0.0000% difference)', cycles: 1575528, ipc: 0.2921, cmMhz: 0.6347 },
  { config: '4-wide Out-of-Order', spec: '192-entry reorder buffer · 4-cycle L1D', cycles: 285199, ipc: 1.6134, cmMhz: 3.5063 },
  { config: '8-wide Out-of-Order', spec: '512-entry reorder buffer · 3-cycle L1D', cycles: 219513, ipc: 2.0962, cmMhz: 4.5555 },
  { config: '8-wide + Fusion & NOP Folding', spec: 'Adds macro-fusion and zero-cycle alignment folding', cycles: 204663, ipc: 2.0934, cmMhz: 4.8861 },
  { config: '10-wide Workstation Class', spec: '768-entry reorder buffer · 8 ALU · 4 Load pipes', cycles: 180291, ipc: 2.3764, cmMhz: 5.5466 },
];

export function CoresPage() {
  return (
    <div>
      <PageHero
        eyebrow="Cores & Microarchitecture"
        title="Scalable Processor Cores, Accelerators and Foundry Flows"
        subtitle="OKTACEL-64 scales from a compact, formally verified single-issue core for embedded and Linux bring-up to wide workstation-class designs—paired with graphics shader lanes, AI matrix engines and a dual-5K display controller."
        badges={['SYNTHESISABLE RTL', 'FORMALLY VERIFIED', '5/5 COREMARK CRCS']}
        jumpLinks={[
          { id: 'pipeline', label: '5-Stage Core Pipeline' },
          { id: 'rtl-bench', label: 'Hardware RTL Benchmarks' },
          { id: 'wide-bench', label: 'Wide-Core Scaling' },
          { id: 'subunits', label: 'Graphics, AI & Display' },
          { id: 'pdks', label: 'Process Nodes (PDKs)' },
        ]}
      />

      {/* 1. FIVE-STAGE PIPELINE — ALL STAGES VISIBLE AT ONCE */}
      <section id="pipeline" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle
          step="01"
          eyebrow="Scalar Processor Core"
          title="Inside the Five-Stage OKTACEL-64 Pipeline"
          description="Our reference scalar core (t64_pipeline.sv) keeps the instruction path deliberately clean and predictable. Rather than hiding complexity inside microcode, every stage maps directly to a small, formally verified SystemVerilog block."
        />

        {/* Visual Pipeline Flow Banner */}
        <div className="die-card mb-6 rounded-2xl p-5">
          <svg viewBox="0 0 800 110" className="h-auto w-full" role="img" aria-label="Five-stage OKTACEL-64 processor pipeline flow">
            {[
              { x: 12, label: '1. FETCH', sub: '32b / 64b + L1I', stroke: '#f59e0b' },
              { x: 170, label: '2. DECODE', sub: 'JSON Table + PMASK', stroke: '#22d3ee' },
              { x: 328, label: '3. EXECUTE', sub: '64b ALU + Branch', stroke: '#10b981' },
              { x: 486, label: '4. MEMORY', sub: 'TSO / Scoped LSU', stroke: '#818cf8' },
              { x: 644, label: '5. RETIRE', sub: 'Precise Commit', stroke: '#fbbf24' },
            ].map((b, i) => (
              <g key={b.label}>
                <rect x={b.x} y="16" width="138" height="76" rx="10" fill="#0b1120" stroke={b.stroke} strokeWidth="1.6" />
                <text x={b.x + 69} y="47" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
                  {b.label}
                </text>
                <text x={b.x + 69} y="69" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  {b.sub}
                </text>
                {i < 4 && (
                  <path d={`M ${b.x + 138} 54 H ${b.x + 166}`} stroke="#64748b" strokeWidth="2" strokeDasharray="4 4" className="animate-signal" />
                )}
              </g>
            ))}
          </svg>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {PIPELINE_STAGES.map((st) => (
            <div key={st.step} className={`die-card rounded-2xl border p-5 ${st.accent.split(' ')[0]}`}>
              <div className={`font-mono text-xs font-bold ${st.accent.split(' ')[1]}`}>
                {st.step} · {st.short}
              </div>
              <h3 className="mt-2 text-base font-bold text-white">{st.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{st.prose}</p>
              <div className="mt-4 border-t border-slate-800/80 pt-3 font-mono text-[10px] text-slate-400">
                {st.module}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. HARDWARE RTL BENCHMARK CHART (SCROLL DIRECTLY — NO TABS) */}
      <section id="rtl-bench" className="border-y border-slate-800/80 bg-[#090d16]/75">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionTitle
            step="02"
            eyebrow="Measured Hardware Counters"
            title="Real Verilator RTL CoreMark 2K Performance"
            description="Every number below comes directly from hardware cycle counters on our synthesisable single-issue core running native LLVM 22 machine code, verified against all five official CoreMark CRCs. With realistic two-cycle memory, adding our 1 KiB instruction cache and fast load retirement improves throughput by 73%."
          />

          <div className="die-card rounded-2xl p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Gauge className="h-4 w-4 text-amber-400" />
                <span className="font-mono text-xs font-semibold text-white">
                  Verilator RTL · t64v1.0 · 436,052 Retired Instructions
                </span>
              </div>
              <StatusPill status="HARDWARE RTL COUNTERS" />
            </div>

            <div className="space-y-4">
              {RTL_COREMARK.map((row) => (
                <div key={row.label} className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="font-medium text-slate-100">{row.label}</span>
                    <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
                      <span className="text-slate-400">Cycles: <strong className="text-slate-200">{row.cycles.toLocaleString()}</strong></span>
                      <span className="text-slate-400">External fetches: <strong className="text-cyan-300">{row.extWords}</strong></span>
                      <span className="text-slate-400">IPC: <strong className="text-emerald-300">{row.ipc.toFixed(4)}</strong></span>
                      <span className="font-bold text-amber-300">{row.cmMhz.toFixed(4)} CM/MHz</span>
                    </div>
                  </div>
                  <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 to-cyan-400"
                      style={{ width: `${Math.min(100, (row.cmMhz / 0.95) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Engineering benchmark recorded on the single-issue core with flat data RAM and a physical instruction cache. Official CRCs matched for both performance and validation seeds across 1-iteration and 12-iteration runs.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WIDE-CORE SCALING CHART (VISIBLE DIRECTLY AS YOU SCROLL) */}
      <section id="wide-bench" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle
          step="03"
          eyebrow="Performance Modelling"
          title="How OKTACEL-64 Scales to Wide Out-of-Order Cores"
          description="To explore laptop and workstation core targets, we built a cycle-accurate performance model calibrated to match our single-issue Verilator RTL with zero cycle error. Running the same native LLVM 22 CoreMark binary shows smooth scaling up to 5.55 CoreMark/MHz on a 10-wide design."
        />

        <div className="die-card rounded-2xl p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-cyan-400" />
              <span className="font-mono text-xs font-semibold text-white">
                Correlated Cycle Model · Native LLVM 22 Greedy Register Allocation Binary
              </span>
            </div>
            <StatusPill status="CORRELATED CYCLE MODEL" />
          </div>

          <div className="space-y-4">
            {OOO_COREMARK.map((row) => (
              <div key={row.config} className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-sm font-bold text-cyan-200">{row.config}</span>
                    <span className="ml-2.5 text-xs text-slate-400">{row.spec}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
                    <span className="text-slate-400">Cycles: <strong className="text-slate-200">{row.cycles.toLocaleString()}</strong></span>
                    <span className="text-slate-400">IPC: <strong className="text-emerald-300">{row.ipc.toFixed(4)}</strong></span>
                    <span className="font-bold text-amber-300">{row.cmMhz.toFixed(4)} CM/MHz</span>
                  </div>
                </div>
                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-amber-300"
                    style={{ width: `${Math.min(100, (row.cmMhz / 6.0) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            We always distinguish hardware RTL counters from cycle-model sweeps. The wide out-of-order results above guide microarchitectural design and will require dedicated wide RTL validation before any silicon claim.
          </p>
        </div>
      </section>

      {/* 4. GRAPHICS, AI MATRIX & DISPLAY SUBUNITS */}
      <section id="subunits" className="border-y border-slate-800/80 bg-[#090d16]/75">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionTitle
            step="04"
            eyebrow="Specialised Compute & Media"
            title="Graphics Shader Lanes, AI Matrix Engines and Dual-5K Display"
            description="Alongside the scalar CPU, a OKTACEL-64 system brings together modular graphics, matrix and display engines that all read and write the same unified memory."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <div className="die-card rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Cpu className="h-5 w-5 text-cyan-400" />
                  <h3 className="text-lg font-bold text-white">Graphics &amp; Vector Shader Unit</h3>
                </div>
                <span className="font-mono text-xs text-cyan-300">t64_lane_alu.sv</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Processes 32-bit integer and floating-point shader packets alongside perspective divide and
                triangle coverage. Chip designers can choose <strong>1, 2 or 4 physical execution lanes</strong>{' '}
                to balance area against speed—while software always sees a consistent 32-thread Vulkan subgroup.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> 16,748 FP32 pairs verified</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Vulkan 1.4.357 guest loader</span>
              </div>
            </div>

            <div className="die-card rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-5 w-5 text-emerald-400" />
                  <h3 className="text-lg font-bold text-white">AI Matrix Engine &amp; Ticket Queue</h3>
                </div>
                <span className="font-mono text-xs text-emerald-300">t64_mx_dot.sv · t64_ticket_graph.sv</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Dedicated hardware dot-product units handle dense matrix multiplication, modern OCP
                microscaling formats (MXFP8, MXFP6, MXFP4) and 2:4 structured sparsity. Eight hardware
                barrier tickets let independent data transfers finish in parallel while keeping each queue
                strictly ordered.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Scales from 16×16 to 64×64 tiles</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Formal ticket ordering proof</span>
              </div>
            </div>

            <div className="die-card rounded-2xl p-6 md:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Monitor className="h-5 w-5 text-indigo-400" />
                  <h3 className="text-lg font-bold text-white">T64-DPU · Dual 5K60 DisplayPort 2.1 &amp; Spatial Audio</h3>
                </div>
                <StatusPill status="DRAFT PLATFORM BINDING" size="xs" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Two independent display pipelines and two audio packetisers scan framebuffers directly out of
                unified memory with zero CPU copy or detiling overhead. Because it attaches directly to the
                memory controller with dedicated quality-of-service priority, heavy AI traffic never causes
                screen tearing or dropped frames.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-4">
                <MetricTile label="Display Output" value="Dual 5K60" detail="Two 5120×2880 60 Hz 10-bit RGB streams over DisplayPort 2.1." accent="indigo" />
                <MetricTile label="Compositor" value="4 Planes" detail="Primary, video, UI and cursor layers with colour-correction LUTs." accent="cyan" />
                <MetricTile label="Direct Tiles" value="16×16 / 32×32" detail="Reads GPU-rendered framebuffer tiles straight from memory." accent="emerald" />
                <MetricTile label="Zero ISA Bloat" value="0 Opcodes" detail="Controlled cleanly through memory-mapped registers and IOMMU." accent="amber" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MULTI-PDK OPEN-SOURCE ASIC FLOW */}
      <section id="pdks" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle
          step="05"
          eyebrow="Open-Source Silicon Exploration"
          title="Tested Across Four Process-Node Families (180 nm to 55 nm)"
          description="Our automated LibreLane synthesis and layout flow evaluates OKTACEL-64 hardware blocks across open-source 180 nm, 130 nm and 55 nm process design kits. Companies wishing to obtain foundry-qualified, PDK-approved RTL drops for commercial tape-out can license certified packages."
        />

        <div className="die-card overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-900/70 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-4 py-3">Profile</th>
                  <th className="px-4 py-3">Foundry / PDK</th>
                  <th className="px-4 py-3">Process Node</th>
                  <th className="px-4 py-3">Voltage (Core / IO)</th>
                  <th className="px-4 py-3">Standard Cells</th>
                  <th className="px-4 py-3">Checks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {PDK_PROFILES.map((p) => (
                  <tr key={p.id} className="transition hover:bg-slate-900/45">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-amber-300">
                      {p.id}
                      {p.inSweep && (
                        <span className="ml-2 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] text-emerald-300">
                          SWEEP
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-200">{p.vendor} <span className="font-mono text-xs text-slate-400">({p.pdk})</span></td>
                    <td className="px-4 py-3 font-mono text-xs text-cyan-300">{p.nodeNm} nm · {p.tracks}-track</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-300">{p.coreVoltageV}V / {p.ioVoltageV}V</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-300">{p.scl}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-400">{p.drc} · {p.lvs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-amber-500/30 bg-amber-500/8 px-5 py-4">
          <p className="text-xs leading-relaxed text-amber-100">
            <strong>Commercial Silicon Notice:</strong> Open PDK configs above are provided for open-source evaluation. Hardened, foundry PDK-approved RTL files for commercial ASIC tape-out carry a commercial licence fee.
          </p>
          <Link
            to="/licensing"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-2 font-mono text-xs font-bold text-slate-950 transition hover:bg-amber-300"
          >
            Licensing Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      <ChapterNav
        prev={{ to: '/', label: 'Ecosystem Overview', subtitle: 'How all five layers fit together' }}
        next={{ to: '/architecture', label: 'SoC & Memory', subtitle: 'Memory ordering, virtual memory and system map' }}
      />
    </div>
  );
}
