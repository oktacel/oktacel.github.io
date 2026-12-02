import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { PageHero, SectionTitle, BitDiagram, StatusPill, ChapterNav } from '../components/UiPrimitives';
import { FMT_REGISTRY, SYS_INFO_QUERIES, DESCRIPTOR_LAYOUT } from '../data/generated';

const PROFILES = [
  { name: 'BASE', status: 'v1.0-RATIFIED', req: 'None', scope: 'Core 64-bit integer computing, predicates, PMASK, memory access, scoped atomics, traps and SYS.INFO discovery (rows 0–75).' },
  { name: 'LANE', status: 'v1.0-RATIFIED', req: 'BASE', scope: 'Scalable vector computing, IEEE scalar floating-point (shared in lane 0), structured SIMT waves and workgroup scratchpad SRAM.' },
  { name: 'TILE', status: 'v1.0-RATIFIED', req: 'BASE + LANE', scope: '2D matrix maths, 128-bit memory descriptors, background 1D/2D transfers, barrier tickets, OCP microscaling and 2:4 sparsity.' },
  { name: 'BASE_PERF (v1.2)', status: 'v1.2-RATIFIED', req: 'BASE', scope: '23 ratified performance packets (rows 111–133, PROFILE_BITS[4]): LDP.D/STP.D, CSINC, MIN/MAX/MINU/MAXU, CMP.*.{AND,OR}, MADD/MSUB and CLMUL/CLMULH.' },
  { name: 'Platform IRQs (v1.4)', status: 'v1.4-RATIFIED', req: 'BASE', scope: 'Zero-opcode single-hart MMIO interrupt contract (0x10002000–0x10002008), cause 0x80, timer-first priority and exact CSR_TRAP_PMASK ERET restore.' },
  { name: 'LANE_COMPUTE', status: 'EXT-DRAFT', req: 'BASE + LANE', scope: '22 SIMT wave & compute extensions (rows 134–155): WAVE.BALLOT, WAVE.SCAN.ADD, WAVE.MATCH, VPOPCNT_LT, VRSQRT/VEXP2/VLOG2 and 64-bit vector memory/atomics.' },
  { name: 'GFX', status: 'v1.1-PROVISIONAL', req: 'TILE', scope: 'Dedicated texture sampling, triangle interpolation and hardware ray-intersection instructions (rows 107–110).' },
  { name: 'Ring 2', status: 'v1.1-PROVISIONAL', req: 'BASE', scope: 'Hypervisor and root virtualisation privilege ring.' },
];

const OPCODE_RANGES = [
  { range: '0x00 – 0x0F', domain: 'BASE', desc: 'Scalar integer maths, bit manipulation, predicates, atomics and branches', tone: 'border-amber-500/35 bg-amber-500/10 text-amber-200' },
  { range: '0x10 – 0x17', domain: 'BASE', desc: 'Synchronous loads, stores, indexed addressing and cache control', tone: 'border-amber-500/35 bg-amber-500/10 text-amber-200' },
  { range: '0x18 – 0x1F', domain: 'TILE', desc: 'Background 1D/2D tile DMA, barrier ticket waits and descriptors', tone: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200' },
  { range: '0x20 – 0x2B', domain: 'LANE', desc: 'Vector maths, floating-point, shuffles and cross-lane reductions', tone: 'border-cyan-500/35 bg-cyan-500/10 text-cyan-200' },
  { range: '0x2C – 0x2F', domain: 'GFX', desc: 'Provisional graphics: textures, barycentrics and ray intersection', tone: 'border-indigo-500/35 bg-indigo-500/10 text-indigo-200' },
  { range: '0x30 – 0x37', domain: 'TILE', desc: 'AI matrix multiplication, sparsity and format conversions', tone: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200' },
  { range: '0x38 – 0x3B', domain: 'FUTURE', desc: 'Reserved cleanly for future standard extensions (2030–2050+)', tone: 'border-slate-700 bg-slate-900/80 text-slate-300' },
  { range: '0x3C – 0x3F', domain: 'CUSTOM', desc: 'Open space for vendor or research custom instructions', tone: 'border-rose-500/30 bg-rose-500/10 text-rose-200' },
];

const DESIGN_DECISIONS = [
  {
    question: 'Won’t combining CPU, GPU and AI registers slow down operating-system context switches?',
    answer:
      'No. Hardware tracks which domains a programme has actually touched. If a standard Linux process only uses scalar BASE registers, the vector and matrix register files stay untouched and take zero cycles to save or restore.',
  },
  {
    question: 'Don’t 64-bit instructions make fetching and cache lines complicated?',
    answer:
      'OKTACEL-64 requires every 64-bit instruction to sit on an 8-byte boundary, so it can never split across a cache line. Wide fetch units also fold any 32-bit alignment padding away in zero cycles.',
  },
  {
    question: 'What happens when new AI number formats replace FP8 and MXFP4 in ten years?',
    answer:
      'Rather than burning new opcodes for every data type, matrix and vector instructions reference a compact 6-bit format look-up table. More than half of the table remains reserved for 2030s and 2040s formats.',
  },
  {
    question: 'Why remove the traditional flags register?',
    answer:
      'A single shared flags register creates hidden dependencies between nearby instructions. Eight explicit predicate registers let compilers schedule branchless code cleanly and run small if/else blocks with PMASK.',
  },
];

export function IsaPage() {
  return (
    <div>
      <PageHero
        eyebrow="Instruction Set Architecture · v1.0 / v1.2 / v1.4 RATIFIED"
        title="A Clean-Sheet 64-Bit Instruction Set Built to Last 25 Years"
        subtitle="Ratified unanimously across v1.0 BASE/LANE/TILE (5–0), v1.2 BASE_PERF (5–0), and v1.4 Platform Interrupts (3–0) in November 2026, OKTACEL-64 replaces legacy encoding clutter with aligned 32-bit/64-bit packets, explicit predicates and future-proof numeric format tables."
        badges={['v1.0 · v1.2 · v1.4 RATIFIED', '2026–2051 HORIZON', 'SINGLE SOURCE OF TRUTH']}
        jumpLinks={[
          { id: 'packets', label: 'Instruction Packets' },
          { id: 'pmask', label: 'Branchless PMASK' },
          { id: 'opcodes-fmt', label: 'Opcodes & Formats' },
          { id: 'profiles', label: 'Profiles & Design Choices' },
        ]}
      />

      {/* 1. PACKET FORMATS */}
      <section id="packets" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-400">
              01 · Predictable Decoding
            </div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Simple 32-Bit and 64-Bit Instruction Packets</h2>
            <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-slate-300">
              An OKTACEL-64 decoder never has to scan variable-length prefixes. Just looking at the top two
              bits tells the hardware immediately whether an instruction is 32 bits wide or an 8-byte-aligned
              64-bit extended instruction.
            </p>
          </div>
          <Link
            to="/instructions"
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-amber-300"
          >
            Browse All 156 Instructions
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="die-card space-y-6 rounded-2xl p-6">
          <BitDiagram
            title="Format R (32-bit) · Three-Register Arithmetic & Logic"
            totalBits={32}
            segments={[
              { label: '00', bits: '31:30', width: 2, tone: 'amber', sub: '32b' },
              { label: 'OPCODE', bits: '29:24', width: 6, tone: 'amber' },
              { label: 'RD', bits: '23:19', width: 5, tone: 'cyan' },
              { label: 'RS1', bits: '18:14', width: 5, tone: 'cyan' },
              { label: 'RS2', bits: '13:9', width: 5, tone: 'cyan' },
              { label: 'FUNC', bits: '8:4', width: 5, tone: 'emerald' },
              { label: 'FMT', bits: '3:0', width: 4, tone: 'indigo' },
            ]}
          />
          <BitDiagram
            title="Format I (32-bit) · Register Plus 14-Bit Signed Constant"
            totalBits={32}
            segments={[
              { label: '01', bits: '31:30', width: 2, tone: 'amber', sub: '32b' },
              { label: 'OPCODE', bits: '29:24', width: 6, tone: 'amber' },
              { label: 'RD', bits: '23:19', width: 5, tone: 'cyan' },
              { label: 'RS1', bits: '18:14', width: 5, tone: 'cyan' },
              { label: 'Signed Immediate (14 bits)', bits: '13:0', width: 14, tone: 'emerald' },
            ]}
          />
          <BitDiagram
            title="Format M (32-bit) · Predicated Memory Access or Short Branch"
            totalBits={32}
            segments={[
              { label: '10', bits: '31:30', width: 2, tone: 'amber', sub: '32b' },
              { label: 'OPCODE', bits: '29:24', width: 6, tone: 'amber' },
              { label: 'PRED', bits: '23:21', width: 3, tone: 'rose', sub: 'p0–p7' },
              { label: 'RD', bits: '20:16', width: 5, tone: 'cyan' },
              { label: 'RS1', bits: '15:11', width: 5, tone: 'cyan' },
              { label: 'Offset (11 bits)', bits: '10:0', width: 11, tone: 'emerald' },
            ]}
          />
          <div className="space-y-4 rounded-xl border border-indigo-500/30 bg-indigo-950/15 p-4">
            <div className="font-mono text-xs font-bold text-indigo-300">
              Format EXT (64-bit · 8-Byte Aligned) · Wide Constants, Matrix Ops &amp; Long Branches
            </div>
            <BitDiagram
              title="Word 0 (Low 32 bits)"
              totalBits={32}
              segments={[
                { label: '11', bits: '31:30', width: 2, tone: 'indigo', sub: 'EXT' },
                { label: 'OPCODE', bits: '29:24', width: 6, tone: 'amber' },
                { label: 'PRED', bits: '23:21', width: 3, tone: 'rose' },
                { label: 'RD / TD', bits: '20:16', width: 5, tone: 'cyan' },
                { label: 'RS1', bits: '15:11', width: 5, tone: 'cyan' },
                { label: 'RS2', bits: '10:6', width: 5, tone: 'cyan' },
                { label: 'FMT / Top Imm', bits: '5:0', width: 6, tone: 'emerald' },
              ]}
            />
            <BitDiagram
              title="Word 1 (High 32 bits)"
              totalBits={32}
              segments={[
                { label: '11', bits: '63:62', width: 2, tone: 'indigo', sub: 'Tag' },
                { label: '30-Bit Extended Payload (Large Constant, 4th Operand or Ticket)', bits: '61:32', width: 30, tone: 'emerald' },
              ]}
            />
          </div>
        </div>
      </section>

      {/* 2. BRANCHLESS PMASK — SIDE-BY-SIDE VISUAL EXAMPLE (ZERO CLICKS NEEDED) */}
      <section id="pmask" className="border-y border-slate-800/80 bg-[#090d16]/75">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionTitle
            step="02"
            eyebrow="Branchless Execution"
            title="How PMASK Eliminates Short Mispredicted Branches"
            description="Instead of spending precious encoding bits putting a predicate on every single instruction, a compact PMASK instruction reads one predicate register and guards the next one to four instructions—handling both the 'if' and 'else' arms in straight-line code. If an interrupt arrives halfway through, hardware saves the remaining mask automatically."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <div className="die-card rounded-2xl border-emerald-500/30 p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-emerald-300">Example A · When Predicate p1 Is TRUE (1)</span>
                <StatusPill status="IF-BRANCH ACTIVE" size="xs" />
              </div>
              <div className="space-y-2.5 font-mono text-xs">
                <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-amber-200">
                  PMASK p1, inv=0b1010, count=4
                </div>
                <div className="flex items-center justify-between rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-emerald-200">
                  <span>1. ADD r4, r5, r6</span>
                  <span className="font-bold">RUNS (if)</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/50 px-3 py-2 text-slate-500">
                  <span>2. SUB r4, r5, r6</span>
                  <span>SKIPPED (else)</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-emerald-200">
                  <span>3. ADDI r7, r7, 8</span>
                  <span className="font-bold">RUNS (if)</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/50 px-3 py-2 text-slate-500">
                  <span>4. LD.D r8, [r9 + 0]</span>
                  <span>SKIPPED (no fault)</span>
                </div>
              </div>
            </div>

            <div className="die-card rounded-2xl border-cyan-500/30 p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-cyan-300">Example B · When Predicate p1 Is FALSE (0)</span>
                <StatusPill status="ELSE-BRANCH ACTIVE" size="xs" />
              </div>
              <div className="space-y-2.5 font-mono text-xs">
                <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-amber-200">
                  PMASK p1, inv=0b1010, count=4
                </div>
                <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/50 px-3 py-2 text-slate-500">
                  <span>1. ADD r4, r5, r6</span>
                  <span>SKIPPED (if)</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 text-cyan-200">
                  <span>2. SUB r4, r5, r6</span>
                  <span className="font-bold">RUNS (else)</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/50 px-3 py-2 text-slate-500">
                  <span>3. ADDI r7, r7, 8</span>
                  <span>SKIPPED (if)</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 text-cyan-200">
                  <span>4. LD.D r8, [r9 + 0]</span>
                  <span className="font-bold">RUNS (else)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OPCODE MAP, FORMAT REGISTRY & TILE DESCRIPTOR */}
      <section id="opcodes-fmt" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle
          step="03"
          eyebrow="Room to Grow"
          title="Opcode Map, 64-Entry Format Table and Tile Descriptors"
          description="Keeping numeric data types inside a look-up table and reserving clean blocks of opcode space prevents the instruction set from running out of room as AI and graphics workloads evolve."
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {OPCODE_RANGES.map((r) => (
            <div key={r.range} className={`rounded-xl border p-4 ${r.tone}`}>
              <div className="flex items-center justify-between font-mono text-xs font-bold">
                <span>{r.range}</span>
                <span className="opacity-85">{r.domain}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed opacity-90">{r.desc}</p>
            </div>
          ))}
        </div>

        <div className="die-card mt-8 rounded-2xl p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-white">64-Entry Numeric Format Registry (FMT)</h3>
              <p className="text-xs text-slate-400">
                27 slots cover today&apos;s IEEE floating-point, integer, FP8, OCP microscaling and graphics formats; 37 slots remain open for future formats.
              </p>
            </div>
            <span className="font-mono text-xs text-emerald-300">27 Assigned · 37 Reserved</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
            {FMT_REGISTRY.map((fmt, idx) => {
              const isRfsa = fmt === 'RFSA';
              const isMx = fmt.startsWith('MX');
              const isFp = fmt.startsWith('FP') || fmt === 'BF16';
              return (
                <div
                  key={idx}
                  className={`rounded-lg border px-2 py-1.5 font-mono text-[10px] ${
                    isRfsa
                      ? 'border-slate-800/70 bg-slate-950/40 text-slate-600'
                      : isMx
                        ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                        : isFp
                          ? 'border-cyan-500/35 bg-cyan-500/10 text-cyan-200'
                          : 'border-amber-500/35 bg-amber-500/10 text-amber-200'
                  }`}
                >
                  <div className="opacity-60">0x{idx.toString(16).padStart(2, '0')}</div>
                  <div className="truncate font-semibold">{isRfsa ? 'Open' : fmt}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="die-card mt-6 space-y-6 rounded-2xl p-6">
          <BitDiagram
            title="128-Bit Hardware Tile Descriptor (d0–d7 · Describes 1D/2D Tensor Bounds, Stride & Format)"
            totalBits={128}
            segments={Object.entries(DESCRIPTOR_LAYOUT)
              .sort((a, b) => b[1][0] - a[1][0])
              .map(([name, [start, width]]) => ({
                label: name.replace('_minus_one', '-1'),
                bits: `${start + width - 1}:${start}`,
                width,
                tone:
                  name === 'base'
                    ? 'amber'
                    : name === 'fmt' || name === 'dim'
                      ? 'emerald'
                      : name === 'mem_policy' || name === 'oob'
                        ? 'indigo'
                        : 'cyan',
              }))}
          />

          <div>
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                Built-In Hardware Discovery Queries (SYS.INFO)
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(SYS_INFO_QUERIES).map(([name, id]) => (
                <span key={name} className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1 font-mono text-[11px] text-slate-300">
                  <span className="text-amber-300">{id}</span> · {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROFILES & KEY DESIGN DECISIONS */}
      <section id="profiles" className="border-t border-slate-800/80 bg-[#090d16]/75">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionTitle
            step="04"
            eyebrow="Profiles & Architectural Rationale"
            title="Ratified Profiles and Key Design Decisions"
            description="Every major choice in OKTACEL-64 was stress-tested against chip area, compiler complexity and long-term maintenance before the v1.0 ballot closed."
          />

          <div className="die-card mb-10 overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-800 bg-slate-900/70 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="px-4 py-3">Profile</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Requires</th>
                    <th className="px-4 py-3">What It Covers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {PROFILES.map((p) => (
                    <tr key={p.name} className="transition hover:bg-slate-900/45">
                      <td className="px-4 py-3 font-mono text-xs font-bold text-white">{p.name}</td>
                      <td className="px-4 py-3"><StatusPill status={p.status} size="xs" /></td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-400">{p.req}</td>
                      <td className="px-4 py-3 text-xs leading-relaxed text-slate-300">{p.scope}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {DESIGN_DECISIONS.map((item) => (
              <div key={item.question} className="die-card rounded-2xl p-6">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <h3 className="text-base font-bold text-white">{item.question}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ChapterNav
        prev={{ to: '/architecture', label: 'SoC & Memory', subtitle: 'Shared memory model and virtual addressing' }}
        next={{ to: '/instructions', label: 'Instruction Explorer', subtitle: 'Browse all 156 canonical opcodes' }}
      />
    </div>
  );
}
