import { useMemo, useState } from 'react';
import { Search, Binary, Filter, Lock, Cpu } from 'lucide-react';
import { PageHero, StatusPill, BitDiagram, ChapterNav, type BitSegment } from '../components/UiPrimitives';
import { INSTRUCTIONS, ISA_VERSION, type InstructionRow } from '../data/generated';

const PROFILES = ['ALL', 'BASE', 'LANE', 'TILE', 'BASE_PERF', 'LANE_COMPUTE', 'GFX_PROVISIONAL', 'IC_RANGE'] as const;

function buildWordSegments(insn: InstructionRow, wordIndex: 0 | 1): BitSegment[] {
  const baseBit = wordIndex * 32;
  const topBit = baseBit + 31;

  const inWord = insn.fields
    .filter((f) => f.start >= baseBit && f.start <= topBit)
    .sort((a, b) => b.start - a.start);

  const segments: BitSegment[] = [];
  let cursor = topBit;

  for (const f of inWord) {
    const hi = f.start + f.width - 1;
    if (cursor > hi) {
      const gapWidth = cursor - hi;
      segments.push({
        label: '0 (rsvd)',
        bits: gapWidth === 1 ? `${cursor}` : `${cursor}:${hi + 1}`,
        width: gapWidth,
        tone: 'slate',
      });
    }

    let tone: BitSegment['tone'] = 'cyan';
    if (f.kind === 'fixed') tone = f.name === 'ext_tag' ? 'indigo' : 'amber';
    else if (f.kind === 'selector') tone = 'emerald';
    else if (f.name === 'ps' || f.name === 'pd' || f.name === 'pt') tone = 'rose';
    else if (f.name.includes('imm') || f.name.includes('disp') || f.name.includes('offset')) tone = 'emerald';
    else if (f.name === 'fmt' || f.name === 'src_fmt' || f.name === 'ticket' || f.name === 'desc') tone = 'indigo';

    segments.push({
      label: f.name,
      bits: f.width === 1 ? `${f.start}` : `${hi}:${f.start}`,
      width: f.width,
      tone,
      sub: f.value ?? (f.signed ? 'signed' : undefined),
    });

    cursor = f.start - 1;
  }

  if (cursor >= baseBit) {
    const gapWidth = cursor - baseBit + 1;
    segments.push({
      label: '0 (rsvd)',
      bits: gapWidth === 1 ? `${cursor}` : `${cursor}:${baseBit}`,
      width: gapWidth,
      tone: 'slate',
    });
  }

  return segments;
}

export function InstructionsPage() {
  const [query, setQuery] = useState('');
  const [profileFilter, setProfileFilter] = useState<string>('ALL');
  const [widthFilter, setWidthFilter] = useState<'ALL' | 32 | 64>('ALL');
  const [selectedIdx, setSelectedIdx] = useState<number>(
    INSTRUCTIONS.find((i) => i.mnemonic === 'PMASK')?.index ?? 0
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INSTRUCTIONS.filter((row) => {
      if (profileFilter !== 'ALL' && row.profile !== profileFilter) return false;
      if (widthFilter !== 'ALL' && row.width !== widthFilter) return false;
      if (!q) return true;
      return (
        row.mnemonic.toLowerCase().includes(q) ||
        row.category.toLowerCase().includes(q) ||
        row.layout.toLowerCase().includes(q) ||
        row.summary.toLowerCase().includes(q) ||
        String(row.index) === q
      );
    });
  }, [query, profileFilter, widthFilter]);

  const selected = useMemo(
    () => INSTRUCTIONS.find((r) => r.index === selectedIdx) ?? filtered[0] ?? INSTRUCTIONS[0],
    [selectedIdx, filtered]
  );

  const profileCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: INSTRUCTIONS.length };
    for (const r of INSTRUCTIONS) {
      counts[r.profile] = (counts[r.profile] || 0) + 1;
    }
    return counts;
  }, []);

  return (
    <div>
      <PageHero
        eyebrow={`Master Encoding Table · ${ISA_VERSION}`}
        title={`Complete ${INSTRUCTIONS.length}-Instruction Reference & Bit Inspector`}
        subtitle="Every instruction below is generated directly from the canonical OKTACEL-64 encoding table—the exact same source that builds our hardware decoders and LLVM 22.1.8 TableGen backends. Filter by profile or search by name, then select any row to inspect its bit layout."
        badges={[`${INSTRUCTIONS.length} CANONICAL ROWS`, '0..110 v1.0 FROZEN', '111..133 v1.2 RATIFIED']}
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Search & Filters */}
        <div className="die-card mb-6 rounded-2xl p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by instruction name, group or description (e.g. PMASK, TMMA, ADDI.X, WAVE, CLMUL)..."
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/90 py-2.5 pl-10 pr-4 font-mono text-xs text-white placeholder:text-slate-500 focus:border-amber-400/60 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center rounded-xl border border-slate-800 bg-slate-950 p-1 font-mono text-xs">
                {(['ALL', 32, 64] as const).map((w) => (
                  <button
                    key={String(w)}
                    type="button"
                    onClick={() => setWidthFilter(w)}
                    className={`rounded-lg px-2.5 py-1 transition ${
                      widthFilter === w ? 'bg-amber-400 font-bold text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {w === 'ALL' ? 'All widths' : `${w}-bit`}
                  </button>
                ))}
              </div>
              <span className="px-2 font-mono text-xs text-slate-400">
                Showing <strong className="text-white">{filtered.length}</strong> of {INSTRUCTIONS.length}
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <Filter className="mr-1 h-3.5 w-3.5 text-slate-500" />
            {PROFILES.map((prof) => (
              <button
                key={prof}
                type="button"
                onClick={() => setProfileFilter(prof)}
                className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition ${
                  profileFilter === prof
                    ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                    : 'border-slate-800 bg-slate-950/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {prof === 'GFX_PROVISIONAL' ? 'GFX' : prof}{' '}
                <span className="opacity-65">({profileCounts[prof] ?? 0})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Bit-Accurate Packet Inspector */}
        <div className="die-card mb-6 rounded-2xl border-amber-500/30 p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs text-slate-400">Row #{selected.index}</span>
                <h2 className="font-mono text-2xl font-bold text-amber-300 sm:text-3xl">{selected.mnemonic}</h2>
                <StatusPill status={selected.status} />
                <StatusPill status={selected.profile === 'GFX_PROVISIONAL' ? 'GFX' : selected.profile} />
                <span className="rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-xs text-slate-200">
                  {selected.width}-bit {selected.width === 64 ? 'Extended (8B aligned)' : 'Standard'}
                </span>
              </div>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-200">{selected.summary}</p>
            </div>

            <div className="grid grid-cols-3 gap-2 font-mono text-xs">
              <div className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-center">
                <div className="text-[10px] text-slate-500">CLASS</div>
                <div className="mt-0.5 font-bold text-amber-300">0b{selected.cls.toString(2).padStart(2, '0')}</div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-center">
                <div className="text-[10px] text-slate-500">OPCODE</div>
                <div className="mt-0.5 font-bold text-cyan-300">0x{selected.opcode.toString(16).padStart(2, '0')}</div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-center">
                <div className="text-[10px] text-slate-500">LAYOUT</div>
                <div className="mt-0.5 font-bold text-emerald-300">
                  {selected.selector !== null ? `s${selected.selector} · ` : ''}
                  {selected.layout}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <BitDiagram title="Word 0 · Bits [31:0]" totalBits={32} segments={buildWordSegments(selected, 0)} />
            {selected.width === 64 && (
              <BitDiagram title="Word 1 · Extended Payload Bits [63:32]" totalBits={32} segments={buildWordSegments(selected, 1)} />
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4 font-mono text-[11px] text-slate-400">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-amber-400" />
                {selected.index <= 106
                  ? 'Frozen in ratified v1.0 block (rows 0–110)'
                  : selected.index <= 110
                    ? 'Reserved provisional GFX slot in v1.0 block (rows 107–110)'
                    : selected.index <= 133
                      ? 'Ratified v1.2 BASE_PERF extension row (rows 111–133)'
                      : 'Provisional LANE_COMPUTE extension row (rows 134–155)'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-cyan-400" />
                Group: <strong className="text-slate-200">{selected.category}</strong>
              </span>
            </div>
            <span>Unused bits must be zero · Little-endian byte order</span>
          </div>
        </div>

        {/* Full Instruction Table */}
        <div className="die-card overflow-hidden rounded-2xl">
          <div className="max-h-[600px] overflow-auto">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 z-10 border-b border-slate-800 bg-[#0c111d] font-mono text-[11px] uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="w-14 px-4 py-3">#</th>
                  <th className="px-4 py-3">Instruction</th>
                  <th className="px-4 py-3">Profile</th>
                  <th className="px-4 py-3">Width</th>
                  <th className="px-4 py-3">Encoding</th>
                  <th className="px-4 py-3">Layout</th>
                  <th className="px-4 py-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filtered.map((row) => {
                  const isSel = row.index === selected.index;
                  return (
                    <tr
                      key={row.index}
                      onClick={() => setSelectedIdx(row.index)}
                      className={`cursor-pointer transition ${isSel ? 'bg-amber-500/15' : 'hover:bg-slate-900/60'}`}
                    >
                      <td className="px-4 py-2.5 font-mono text-xs text-slate-500">{row.index}</td>
                      <td className="px-4 py-2.5 font-mono text-xs font-bold text-amber-300">
                        <span className="inline-flex items-center gap-1.5">
                          <Binary className="h-3 w-3 opacity-60" />
                          {row.mnemonic}
                        </span>
                      </td>
                      <td className="px-4 py-2.5">
                        <StatusPill status={row.profile === 'GFX_PROVISIONAL' ? 'GFX' : row.profile} size="xs" />
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs text-slate-300">
                        {row.width === 64 ? <span className="text-indigo-300">64-bit</span> : <span>32-bit</span>}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs text-slate-300">
                        c{row.cls} · 0x{row.opcode.toString(16).padStart(2, '0')}
                        {row.selector !== null ? ` · s${row.selector}` : ''}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs text-cyan-300">{row.layout}</td>
                      <td className="max-w-md truncate px-4 py-2.5 text-xs text-slate-300">{row.summary}</td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center font-mono text-xs text-slate-500">
                      No instructions match “{query}”. Try clearing the filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ChapterNav
        prev={{ to: '/isa', label: 'ISA & Profiles', subtitle: 'Instruction packets, PMASK and format tables' }}
        next={{ to: '/abi', label: 'ABI & Toolchain', subtitle: 'Registers, ELF binaries, LLVM 22 and Linux 7.3.6' }}
      />
    </div>
  );
}
