import { Grid2x2, Zap, ShieldCheck, Activity, ArrowRightLeft } from 'lucide-react';
import { PageHero, SectionTitle, MetricTile, StatusPill, ChapterNav } from '../components/UiPrimitives';

const COMPACT_FORMATS = [
  { fmt: '00', name: 'Single-Beat Request or Snoop', desc: 'Compresses the upper 32 bits of the physical address using a 4-entry page dictionary, leaving room for a piggybacked urgent ACK and inline error check.' },
  { fmt: '00', name: 'Compressed Data Reply', desc: 'Packs all-zero, sparse-half or delta-compressed cache lines into a single wire beat—cutting average data traffic dramatically.' },
  { fmt: '01 / 10', name: 'Two-Beat Raw Data Reply', desc: 'Sends incompressible 256-bit data across two atomic back-to-back beats whilst still letting urgent express ACKs piggyback with zero delay.' },
  { fmt: '11', name: 'Express Control Beat', desc: 'Standalone high-priority channel for cross-chiplet interrupts, Linux TLB shootdowns and AI ticket completions whenever the data wire is idle.' },
];

const FORMAL_TABLE = [
  { module: 't64_xlink_sam.sv', vars: '2,286', contract: 'Proves address decoding keeps local OS memory on-die whilst evenly striping shared AI pools across all 4 chiplets.' },
  { module: 't64_xlink_router.sv', vars: '1,083', contract: 'Proves direct 1-hop routing in K4 mode with zero transit turns, zero packet loss and strict express-channel priority.' },
  { module: 't64_xlink_link.sv', vars: '172,902', contract: 'Proves any wire bit error is caught by inline CRC-8 and replayed cleanly in exact order with no duplicates.' },
  { module: 't64_xlink_dir_proxy.sv', vars: '540,437', contract: 'Proves 4-die cache coherence compresses remote invalidations to at most 1 message per remote chiplet.' },
  { module: 't64_xlink_elastic_ctrl.sv', vars: '62,211', contract: 'Proves reversible bulk data lanes never suffer driver contention and wake receiver termination safely.' },
  { module: 't64_xlink_sleep_ctrl.sv', vars: '29,981', contract: 'Proves deep link sleep never drops credits or replies and aborts cleanly if new traffic arrives.' },
  { module: 't64_quad_coherent_soc.sv', vars: '970,537', contract: 'Full end-to-end 4-chiplet coherence proof with injected diagonal wire errors and multi-die invalidations.' },
];

export function ChipletsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Multi-Chiplet Scaling · T64-XLINK"
        title="Four Chiplets, One Hop Everywhere, No Silicon Interposer"
        subtitle="Conventional chiplet links rely on expensive silicon interposers and slow PCIe or CXL protocol bridges. T64-XLINK connects four OKTACEL-64 chiplets directly across a standard organic substrate—quadrupling compute and memory with zero instruction-set changes."
        badges={['1-HOP K4 DEFAULT', 'ROYALTY-FREE OCP BoW 2.0', '20/20 FORMAL PROOFS']}
        jumpLinks={[
          { id: 'topology', label: 'K4 vs 2×2 Comparison' },
          { id: 'compact-power', label: 'Compact Wires & Power Saving' },
          { id: 'stress-formal', label: '50,000-Cycle Stress & Proofs' },
        ]}
      />

      {/* 1. SIDE-BY-SIDE TOPOLOGY COMPARISON (ZERO CLICKS REQUIRED) */}
      <section id="topology" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle
          step="01"
          eyebrow="Two Packaging Options"
          title="Direct All-to-All (K4) Compared With a Standard 2×2 Mesh"
          description="By placing a compact diagonal link at the interior corner of each chiplet, all four dies connect directly to every neighbour on adjacent organic substrate layers—leaving the outer edges completely open for DRAM, displays and storage. For ultra-low-cost boards, the diagonal links can be turned off to fall back to a 2×2 XY mesh."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left: K4 All-to-All */}
          <div className="die-card rounded-2xl border-amber-500/35 p-5 sm:p-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-amber-300">K4 DIRECT ALL-TO-ALL (DEFAULT)</span>
              <StatusPill status="1 HOP EVERYWHERE" size="xs" />
            </div>

            <svg viewBox="0 0 440 280" className="h-auto w-full" role="img" aria-label="K4 All-to-All Quad Chiplet Topology">
              <rect x="6" y="6" width="428" height="268" rx="12" fill="#080c15" stroke="#1e293b" strokeWidth="1.4" />
              {/* 6 Links: X0, X1, Y0, Y1, D0, D1 */}
              <line x1="168" y1="76" x2="272" y2="76" stroke="#fbbf24" strokeWidth="2.5" />
              <line x1="168" y1="204" x2="272" y2="204" stroke="#fbbf24" strokeWidth="2.5" />
              <line x1="106" y1="112" x2="106" y2="168" stroke="#fbbf24" strokeWidth="2.5" />
              <line x1="334" y1="112" x2="334" y2="168" stroke="#fbbf24" strokeWidth="2.5" />
              {/* Highlighted Diagonals */}
              <line x1="158" y1="108" x2="282" y2="172" stroke="#22d3ee" strokeWidth="3.5" />
              <line x1="158" y1="108" x2="282" y2="172" stroke="#cffafe" strokeWidth="2" className="animate-signal" />
              <line x1="282" y1="108" x2="158" y2="172" stroke="#818cf8" strokeWidth="3" />
              <line x1="282" y1="108" x2="158" y2="172" stroke="#c7d2fe" strokeWidth="1.8" className="animate-signal-slow" />

              {[
                { label: 'Die 00', x: 44, y: 40, border: '#fbbf24' },
                { label: 'Die 01', x: 272, y: 40, border: '#475569' },
                { label: 'Die 10', x: 44, y: 168, border: '#475569' },
                { label: 'Die 11', x: 272, y: 168, border: '#22d3ee' },
              ].map((d) => (
                <g key={d.label}>
                  <rect x={d.x} y={d.y} width="124" height="72" rx="10" fill="#0d1424" stroke={d.border} strokeWidth="1.8" />
                  <text x={d.x + 62} y={d.y + 32} textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
                    {d.label}
                  </text>
                  <text x={d.x + 62} y={d.y + 51} textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                    16 Agents · 8 Homes
                  </text>
                </g>
              ))}

              <rect x="178" y="129" width="84" height="22" rx="11" fill="#0d1322" stroke="#22d3ee" strokeWidth="1.2" />
              <text x="220" y="143.5" textAnchor="middle" fill="#a5f3fc" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                DIRECT DIAGONAL
              </text>
              <text x="220" y="261" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="Inter, sans-serif">
                6 full-duplex links · 0.3125 ns wire flight · 1.5× bisection bandwidth
              </text>
            </svg>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Every chiplet reaches all three peers in a single clock cycle (0.3125 ns at 3.2 GHz). Because no
              packet ever has to pass through a middle chiplet, routing deadlock is impossible by construction
              and bisection bandwidth increases by 50%.
            </p>
          </div>

          {/* Right: 2x2 XY Fallback */}
          <div className="die-card rounded-2xl border-slate-700/80 p-5 sm:p-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-cyan-300">2×2 MESH FALLBACK (LOW-COST PACKAGES)</span>
              <StatusPill status="UP TO 2 HOPS" size="xs" />
            </div>

            <svg viewBox="0 0 440 280" className="h-auto w-full" role="img" aria-label="2x2 XY Mesh Quad Chiplet Fallback Topology">
              <rect x="6" y="6" width="428" height="268" rx="12" fill="#080c15" stroke="#1e293b" strokeWidth="1.4" />
              {/* 4 Links: X0, X1, Y0, Y1 */}
              <line x1="168" y1="76" x2="272" y2="76" stroke="#fbbf24" strokeWidth="3.5" />
              <line x1="168" y1="76" x2="272" y2="76" stroke="#fef08a" strokeWidth="2" className="animate-signal" />
              <line x1="168" y1="204" x2="272" y2="204" stroke="#334155" strokeWidth="2" />
              <line x1="106" y1="112" x2="106" y2="168" stroke="#334155" strokeWidth="2" />
              <line x1="334" y1="112" x2="334" y2="168" stroke="#fbbf24" strokeWidth="3.5" />
              <line x1="334" y1="112" x2="334" y2="168" stroke="#fef08a" strokeWidth="2" className="animate-signal" />

              {[
                { label: 'Die 00', sub: 'Source', x: 44, y: 40, border: '#fbbf24' },
                { label: 'Die 01', sub: 'Hop 1 Transit', x: 272, y: 40, border: '#fbbf24' },
                { label: 'Die 10', sub: '16 Agents', x: 44, y: 168, border: '#475569' },
                { label: 'Die 11', sub: 'Hop 2 Dest', x: 272, y: 168, border: '#10b981' },
              ].map((d) => (
                <g key={d.label}>
                  <rect x={d.x} y={d.y} width="124" height="72" rx="10" fill="#0d1424" stroke={d.border} strokeWidth="1.8" />
                  <text x={d.x + 62} y={d.y + 32} textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
                    {d.label}
                  </text>
                  <text x={d.x + 62} y={d.y + 51} textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                    {d.sub}
                  </text>
                </g>
              ))}

              <text x="220" y="143" textAnchor="middle" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                NO DIAGONAL TRACES
              </text>
              <text x="220" y="261" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="Inter, sans-serif">
                4 full-duplex links · 0.625 ns diagonal flight · fewer substrate layers
              </text>
            </svg>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              For ultra-low-layer-count substrates where diagonal traces are omitted, the exact same RTL turns
              off diagonal ports and routes packets horizontally first, then vertically—staying deadlock-free
              within the same four virtual channels.
            </p>
          </div>
        </div>
      </section>

      {/* 2. COMPACT WIRES & THREE POWER-SAVING HORIZONS */}
      <section id="compact-power" className="border-y border-slate-800/80 bg-[#090d16]/75">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionTitle
            step="02"
            eyebrow="OCP Bunch of Wires 2.0 · Low Bump Count"
            title="Compact Wire Encoding and Three-Stage Power Saving"
            description="To cut die-edge pin count by up to half (just 108 signal bumps per link, or 324 per chiplet across all three K4 links), T64-XLINK packs headers and compressed data into sleek 240-bit beats with an inline 8-bit error check and automatic fast replay."
          />

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="die-card rounded-2xl p-6 lg:col-span-7">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ArrowRightLeft className="h-4 w-4 text-amber-400" />
                  <h3 className="text-lg font-bold text-white">Adaptive 240-Bit Wire Beats</h3>
                </div>
                <StatusPill status="108 SIGNAL BUMPS / LINK" size="xs" />
              </div>
              <div className="space-y-3">
                {COMPACT_FORMATS.map((f) => (
                  <div key={f.name} className="rounded-xl border border-slate-800/80 bg-slate-950/70 p-4">
                    <div className="flex items-center gap-2.5">
                      <span className="rounded border border-amber-500/30 bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                        fmt {f.fmt}
                      </span>
                      <span className="text-sm font-bold text-white">{f.name}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="die-card rounded-2xl border-amber-500/30 p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-amber-300">STAGE 1 · QUIET UNUSED WIRES</span>
                  <Zap className="h-4 w-4 text-amber-400" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Whenever part of a beat is unused—such as zero data or repeated upper address bits—the link
                  holds the previous wire values steady instead of toggling them to zero, saving switching
                  energy every cycle whilst gating internal clocks.
                </p>
              </div>

              <div className="die-card rounded-2xl border-cyan-500/30 p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-cyan-300">STAGE 2 · PARK IDLE BULK LANES</span>
                  <Grid2x2 className="h-4 w-4 text-cyan-400" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  The express lane stays awake permanently for zero-delay CPU coherence, whilst reversible bulk
                  data lanes power down during quiet spells and wake receiver termination safely before driving
                  new data.
                </p>
              </div>

              <div className="die-card rounded-2xl border-emerald-500/30 p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-emerald-300">STAGE 3 · DEEP LINK SLEEP</span>
                  <Activity className="h-4 w-4 text-emerald-400" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  When both chiplets are completely idle and all credits have returned, the link enters deep
                  sleep cleanly—aborting instantly if new work arrives and retraining deterministically on wake.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VERIFIED STRESS TEST & FORMAL PROOF EVIDENCE */}
      <section id="stress-formal" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle
          step="03"
          eyebrow="Stress-Tested & Mathematically Verified"
          title="50,000-Cycle Hardware Stress Test & 20/20 Formal Proofs"
          description="Rather than trusting paper estimates, we hammered a full silicon-width four-chiplet K4 fabric in Verilator with deliberate 2% random wire bit errors and all three power-saving stages active at once—delivering more than half a million packets bit-exact with zero drops."
        />

        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricTile label="Bit-Exact Packets" value="556,056" detail="Delivered across 50,000 cycles with zero drops and zero duplicates (1.10-cycle express latency)." accent="emerald" />
          <MetricTile label="Wire Power Savings" value="53.66%" detail="Measured reduction in actual wire transitions alongside 50.65% fewer bits sent." accent="amber" />
          <MetricTile label="Errors Recovered" value="8,975" detail="Deliberate wire bit-flips caught by inline CRC-8 and replayed cleanly in order." accent="cyan" />
          <MetricTile label="Live Sleep / Wake" value="500 Cycles" detail="500 diagonal deep-sleep wakes and 5,734 bulk reversals with zero electrical races." accent="indigo" />
        </div>

        <div className="die-card overflow-hidden rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/60 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span className="font-mono text-xs font-bold text-white">
                Key Mathematical Proofs Passed (20/20 Total · All Under 1M Solver Variables)
              </span>
            </div>
            <StatusPill status="20/20 PASSED" size="xs" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-950/60 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-4 py-3">Hardware Block</th>
                  <th className="px-4 py-3 text-right">Solver Size</th>
                  <th className="px-4 py-3">What Is Proven</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {FORMAL_TABLE.map((row) => (
                  <tr key={row.module} className="transition hover:bg-slate-900/45">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-cyan-300">{row.module}</td>
                    <td className="px-4 py-3 text-right font-mono text-xs text-emerald-300">{row.vars} vars</td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-slate-300">{row.contract}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ChapterNav
        prev={{ to: '/buses', label: 'Buses & Fabric', subtitle: 'On-chip dual-plane network and memory paths' }}
        next={{ to: '/licensing', label: 'Licensing & Commercial Silicon', subtitle: 'Open-source software vs commercial ASIC RTL' }}
      />
    </div>
  );
}
