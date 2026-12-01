import { ShieldCheck } from 'lucide-react';
import { PageHero, SectionTitle, BitDiagram, MetricTile, StatusPill, ChapterNav } from '../components/UiPrimitives';

const TOPOLOGY_COMPARE = [
  { name: 'Single 2D Mesh', hop: '2 to 4 hops (uneven)', summary: 'CPU requests get stuck behind heavy AI transfers sharing the same queues.' },
  { name: 'Full 64-Byte Crossbar', hop: '1 hop', summary: 'Far too wide to meet high-frequency timing cleanly at 3.2 GHz.' },
  { name: 'Single Ring Only', hop: 'Up to 4 hops', summary: 'Bisection bandwidth tops out at ~410 GB/s—less than half the DRAM pin rate.' },
  { name: 'OKTACEL Dual-Plane Radial', hop: '6 cycles everywhere', summary: 'Separates CPU traffic on a fast central crossbar from bulk AI streams on a wide perimeter ring.' },
];

const L_VCS = [
  { vc: 'Channel 0 · ACK', rank: 'Highest Priority', desc: 'Completions, fence acknowledgements and cross-core interrupts. Drains first and never waits behind data or requests.' },
  { vc: 'Channel 1 · RSP / WB', rank: 'Second Priority', desc: 'Cache fills, atomic results and dirty cache writebacks. Always stays ahead of snoops and new requests to prevent deadlock.' },
  { vc: 'Channel 2 · SNP', rank: 'Third Priority', desc: 'Coherence probes and cache invalidations sent from the memory directory.' },
  { vc: 'Channel 3 · REQ', rank: 'Lowest Priority', desc: 'New CPU reads, writes, page-table walks and memory fences.' },
];

const HOME_QOS = [
  { rank: '1st', name: 'Page-Table Walks', color: 'border-rose-500/40 bg-rose-500/10 text-rose-200', detail: 'Address translations for both CPUs and the display IOMMU.' },
  { rank: '2nd', name: 'CPU Demand Requests', color: 'border-amber-500/40 bg-amber-500/10 text-amber-200', detail: 'Keeps interactive operating-system and application latency snappy.' },
  { rank: '3rd', name: 'Atomic Operations', color: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-200', detail: 'Locks and counters executed directly inside the memory home.' },
  { rank: '4th', name: 'Real-Time Display & Audio', color: 'border-indigo-500/40 bg-indigo-500/10 text-indigo-200', detail: 'Guarantees smooth dual-5K60 video output with no dropped frames.' },
  { rank: '5th', name: 'Bulk AI & Graphics Streams', color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200', detail: 'Fills remaining DRAM bandwidth at full speed without starving CPUs.' },
];

export function BusesPage() {
  return (
    <div>
      <PageHero
        eyebrow="On-Chip Interconnect & Memory Fabric"
        title="Two Dedicated Planes: Instant CPU Response Alongside Full-Speed AI Streams"
        subtitle="Standard on-chip buses struggle when a chip must feed huge AI matrices whilst keeping general-purpose CPUs responsive. OKTACEL-64 solves this with a clean-sheet dual-plane network designed natively around our memory scopes and barrier tickets."
        badges={['DUAL-PLANE 3.2 GHz', 'ZERO AXI/CHI OVERHEAD', 'FORMALLY PROVED']}
        jumpLinks={[
          { id: 'floorplan', label: 'Die Floorplan' },
          { id: 'flits', label: 'Native Packet Headers' },
          { id: 'vcs-dram', label: 'Priority & Memory Bandwidth' },
        ]}
      />

      {/* 1. DIE FLOORPLAN — BOTH PLANES SHOWN CLEARLY AT ONCE */}
      <section id="floorplan" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle
          step="01"
          eyebrow="Physical On-Die Layout"
          title="Central Demand Crossbar + Perimeter Bulk Ring"
          description="Think of the die like a well-planned city: express passenger rail (the amber L-Plane) connects the central CPU cores to every memory controller in exactly six clock cycles, whilst heavy freight lorries (the green B-Plane) travel on a wide outer ring road without ever blocking the centre."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="die-card rounded-2xl p-5 lg:col-span-7">
            <svg viewBox="0 0 540 380" className="h-auto w-full" role="img" aria-label="OKTACEL-64 Dual-Plane Radial Memory Fabric Floorplan">
              <rect x="8" y="8" width="524" height="364" rx="14" fill="#080c15" stroke="#1e293b" strokeWidth="1.5" />

              {/* Perimeter B-Plane Ring */}
              <rect x="75" y="54" width="390" height="272" rx="20" fill="none" stroke="#10b981" strokeWidth="3.5" strokeOpacity="0.4" />
              <rect x="75" y="54" width="390" height="272" rx="20" fill="none" stroke="#34d399" strokeWidth="2" className="animate-signal-slow" />
              <line x1="56" y1="126" x2="94" y2="126" stroke="#fb7185" strokeWidth="3" strokeDasharray="3 3" />
              <rect x="14" y="114" width="118" height="22" rx="6" fill="#1e1020" stroke="#fb7185" strokeWidth="1.2" />
              <text x="73" y="128.5" textAnchor="middle" fill="#fda4af" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                RING DATELINE
              </text>

              {/* Radial L-Plane Pipes */}
              {[
                [95, 62],
                [270, 56],
                [445, 62],
                [456, 190],
                [445, 318],
                [270, 324],
                [95, 318],
                [84, 190],
              ].map(([hx, hy], idx) => (
                <g key={idx}>
                  <line x1={hx} y1={hy} x2={270} y2={190} stroke="#f59e0b" strokeWidth="2.4" strokeOpacity="0.35" />
                  <line x1={hx} y1={hy} x2={270} y2={190} stroke="#fbbf24" strokeWidth="1.8" className="animate-signal" />
                </g>
              ))}

              {/* 8 Perimeter Homes */}
              {[
                { id: 'MC0 · Cache', sub: 'AI / Graphics', x: 26, y: 24 },
                { id: 'MC1 · Cache', sub: 'AI / Graphics', x: 204, y: 24 },
                { id: 'MC2 · Cache', sub: 'AI / Graphics', x: 382, y: 24 },
                { id: 'MC3 · Cache', sub: 'Graphics', x: 382, y: 158 },
                { id: 'MC4 · Cache', sub: 'AI / Graphics', x: 382, y: 292 },
                { id: 'MC5 · Cache', sub: 'AI / Graphics', x: 204, y: 292 },
                { id: 'MC6 · Cache', sub: 'AI / Graphics', x: 26, y: 292 },
                { id: 'MC7 · Cache', sub: 'Vector / SIMT', x: 26, y: 158 },
              ].map((h) => (
                <g key={h.id}>
                  <rect x={h.x} y={h.y} width="132" height="62" rx="9" fill="#0d1424" stroke="#334155" strokeWidth="1.4" />
                  <text x={h.x + 66} y={h.y + 26} textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
                    {h.id}
                  </text>
                  <text x={h.x + 66} y={h.y + 45} textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="Inter, sans-serif">
                    {h.sub}
                  </text>
                </g>
              ))}

              {/* Central P-Clusters */}
              <rect x="184" y="136" width="172" height="108" rx="12" fill="#17120a" stroke="#f59e0b" strokeWidth="2" />
              <text x="270" y="164" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
                8 × CPU CLUSTERS
              </text>
              <text x="270" y="184" textAnchor="middle" fill="#fbbf24" fontSize="10" fontFamily="Inter, sans-serif">
                Central Demand Crossbar
              </text>
              <text x="270" y="204" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                6 cycles to every home
              </text>
              <text x="270" y="222" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">
                Zero latency variance
              </text>
            </svg>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="die-card rounded-2xl border-amber-500/30 p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-amber-300">L-PLANE · EXPRESS CPU &amp; COHERENCE</span>
                <StatusPill status="6 CYCLES FIXED" size="xs" />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Eight padded radial pipes connect the central CPU clusters to every memory home in exactly six
                clock cycles, returning the critical 32-byte data half first. Demand traffic never waits for bulk
                credits.
              </p>
            </div>

            <div className="die-card rounded-2xl border-emerald-500/30 p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-emerald-300">B-PLANE · WIDE 64-BYTE BULK RING</span>
                <StatusPill status="204.8 GB/s / HOME" size="xs" />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Each outer graphics or AI cluster plugs straight into its neighbouring memory controller over a
                64-byte link. A single dateline cut between MC7 and MC0 guarantees the perimeter ring can never
                deadlock.
              </p>
            </div>

            <div className="die-card rounded-2xl p-5">
              <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Why We Chose This Over Conventional Networks
              </div>
              <div className="space-y-2">
                {TOPOLOGY_COMPARE.map((t) => (
                  <div
                    key={t.name}
                    className={`rounded-lg border p-2.5 text-xs ${
                      t.name.startsWith('OKTACEL')
                        ? 'border-amber-500/40 bg-amber-500/10 text-amber-100'
                        : 'border-slate-800/80 bg-slate-950/60 text-slate-400'
                    }`}
                  >
                    <div className="flex justify-between font-mono text-[11px] font-bold">
                      <span>{t.name}</span>
                      <span>{t.hop}</span>
                    </div>
                    <div className="mt-1 opacity-90">{t.summary}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BOTH NATIVE FLIT LAYOUTS SHOWN DIRECTLY AS YOU SCROLL */}
      <section id="flits" className="border-y border-slate-800/80 bg-[#090d16]/75">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionTitle
            step="02"
            eyebrow="Zero Protocol Bridging"
            title="Native On-Chip Packet Headers"
            description="Instead of wrapping CPU and AI commands inside third-party bus protocols such as AXI or CHI, OKTACEL-64 carries its own scopes, ordering bits, memory tags and barrier tickets directly on the wires—both inside one chip and across chiplets."
          />

          <div className="space-y-6">
            <div className="die-card space-y-4 rounded-2xl p-6">
              <div>
                <h3 className="text-base font-bold text-amber-300">Demand Plane Sideband Header (16 Bytes / 128 Bits)</h3>
                <p className="mt-1 text-xs text-slate-400">
                  Travels alongside every 32-byte demand transfer with source/destination IDs, ordering scope, ticket number and 52-bit physical address.
                </p>
              </div>
              <BitDiagram
                title="Lower 64 Bits [63:0]"
                totalBits={64}
                segments={[
                  { label: '0', bits: '63:60', width: 4, tone: 'slate' },
                  { label: 'Fail', bits: '59', width: 1, tone: 'rose' },
                  { label: 'Tag', bits: '58:51', width: 8, tone: 'indigo' },
                  { label: 'Ticket', bits: '50:48', width: 3, tone: 'emerald', sub: 'b0–b7' },
                  { label: 'Txn ID', bits: '47:40', width: 8, tone: 'cyan' },
                  { label: 'Dest', bits: '39:34', width: 6, tone: 'amber' },
                  { label: 'Source', bits: '33:28', width: 6, tone: 'amber' },
                  { label: 'Ptr Tag', bits: '27:20', width: 8, tone: 'rose' },
                  { label: 'Op/Size/QoS', bits: '19:10', width: 10, tone: 'cyan' },
                  { label: 'Order/Scope', bits: '9:3', width: 7, tone: 'emerald' },
                  { label: 'VC', bits: '2:0', width: 3, tone: 'amber' },
                ]}
              />
              <BitDiagram
                title="Upper 64 Bits [127:64]"
                totalBits={64}
                segments={[
                  { label: '0', bits: '127:124', width: 4, tone: 'slate' },
                  { label: 'Byte Mask', bits: '123:116', width: 8, tone: 'emerald' },
                  { label: '52-Bit Physical Address (4 PiB Coherent Space)', bits: '115:64', width: 52, tone: 'cyan' },
                ]}
              />
            </div>

            <div className="die-card space-y-4 rounded-2xl p-6">
              <div>
                <h3 className="text-base font-bold text-emerald-300">Bulk Plane DMA Command Header (32 Bytes / 256 Bits)</h3>
                <p className="mt-1 text-xs text-slate-400">
                  Reuses the exact same 16-byte header in bytes 0–15, adding descriptor index, 2D (X, Y) tile coordinates and beat count in bytes 16–31.
                </p>
              </div>
              <BitDiagram
                title="Upper 16 Bytes [255:128] (Bytes 0–15 Match Demand Header Above)"
                totalBits={128}
                segments={[
                  { label: 'Reserved 0', bits: '255:200', width: 56, tone: 'slate' },
                  { label: 'Beats', bits: '199:192', width: 8, tone: 'amber' },
                  { label: 'Bounds/Dim', bits: '191:184', width: 8, tone: 'rose' },
                  { label: 'Y Coordinate', bits: '183:160', width: 24, tone: 'cyan' },
                  { label: 'X Coordinate', bits: '159:136', width: 24, tone: 'cyan' },
                  { label: 'Desc (d0–d7)', bits: '135:128', width: 8, tone: 'emerald' },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. DEADLOCK SAFETY, QOS LADDER & LPDDR6/HBM4 ENVELOPE */}
      <section id="vcs-dram" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionTitle
              step="03"
              eyebrow="Deadlock-Free by Design"
              title="Four Strict Virtual Channels"
              description="Messages may only wait for a higher-priority channel, never a lower one. Because replies and completions always outrank new requests, traffic can never gridlock."
            />
            <div className="space-y-3">
              {L_VCS.map((v) => (
                <div key={v.vc} className="die-card rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-amber-300">{v.vc}</span>
                    <span className="font-mono text-[11px] text-cyan-300">{v.rank}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <SectionTitle
              step="04"
              eyebrow="Predictable Quality of Service"
              title="Memory Home Priority Order"
              description="Each of the eight memory controllers arbitrates memory access in a strict five-tier order so displays stay tear-free and CPUs stay responsive even at full AI load."
            />
            <div className="space-y-3">
              {HOME_QOS.map((q) => (
                <div key={q.name} className={`rounded-xl border p-4 ${q.color}`}>
                  <div className="flex items-center justify-between font-mono text-xs font-bold">
                    <span>{q.name}</span>
                    <span>{q.rank} Priority</span>
                  </div>
                  <p className="mt-1.5 text-xs opacity-90">{q.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14">
          <SectionTitle
            step="05"
            eyebrow="Pluggable External Memory"
            title="LPDDR6 and HBM4 Memory Controller Envelope"
            description="The on-chip fabric speaks to a standard digital memory boundary. Whether a particular silicon SKU mounts power-efficient LPDDR6 or ultra-high-bandwidth HBM4, the CPU cores, caches and software remain completely unchanged."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MetricTile label="Sub-Channels per Die" value="48 Sub-Ch" detail="Eight memory homes driving 24 LPDDR6 dies (two 12-bit sub-channels each)." accent="amber" />
            <MetricTile label="Useful Payload Ratio" value="32 / 36" detail="Every 288-bit burst carries 32 bytes of data plus 16 bits of metadata and protection." accent="cyan" />
            <MetricTile label="12.8 GT/s Pin Ceiling" value="819.2 GB/s" detail="Theoretical peak pin arithmetic across 24 dies (not a measured RTL throughput)." accent="emerald" />
            <MetricTile label="14.4 GT/s Pin Ceiling" value="921.6 GB/s" detail="Theoretical peak pin arithmetic (38.4 GB/s per die across 24 dies)." accent="indigo" />
          </div>
          <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-slate-400">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>Verified with formal crossbar, home coherence, ticket ordering and scheduler proofs under our &lt;1M-variable solver budget.</span>
          </div>
        </div>
      </section>

      <ChapterNav
        prev={{ to: '/abi', label: 'ABI & Toolchain', subtitle: 'Registers, ELF binaries and native LLVM 22' }}
        next={{ to: '/chiplets', label: 'Chiplets & T64-XLINK', subtitle: 'Linking four chiplets cleanly on an organic package' }}
      />
    </div>
  );
}
