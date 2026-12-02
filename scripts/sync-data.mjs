import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const portalRoot = path.resolve(__dirname, '..');
const resolveFirst = (candidates) => {
  for (const p of candidates) {
    if (p && fs.existsSync(p)) return p;
  }
  throw new Error(`Could not locate canonical data file in: ${candidates.join(', ')}`);
};
const isaPath = resolveFirst([
  process.env.OKTACEL_ISA_JSON,
  path.join(portalRoot, 'data/full-encoding.json'),
  path.resolve(portalRoot, '../oktacel-isa/isa/full-encoding.json'),
  path.resolve(portalRoot, '../isa/full-encoding.json'),
]);
const pdksPath = resolveFirst([
  process.env.OKTACEL_PDKS_JSON,
  path.join(portalRoot, 'data/pdks.json'),
  path.resolve(portalRoot, '../oktacel-soc/asic/pdks.json'),
  path.resolve(portalRoot, '../asic/pdks.json'),
]);
const outPath = path.join(__dirname, '../src/data/generated.ts');

const isa = JSON.parse(fs.readFileSync(isaPath, 'utf8'));
const pdks = JSON.parse(fs.readFileSync(pdksPath, 'utf8'));

const CATEGORY_MAP = (mnemonic, profile) => {
  if (profile === 'BASE_PERF') {
    if (mnemonic.startsWith('CMP.')) return 'Predicated Compare';
    if (mnemonic.startsWith('LDP') || mnemonic.startsWith('STP')) return 'Pair Load/Store';
    return 'Scalar Perf ALU';
  }
  if (profile === 'TILE') {
    if (mnemonic.startsWith('TMMA') || mnemonic.startsWith('TCVT') || mnemonic === 'TZERO') return 'Matrix & Format';
    return 'Async DMA & Tickets';
  }
  if (profile === 'LANE_COMPUTE') {
    if (mnemonic.startsWith('WAVE.')) return 'SIMT Wave & Reduction';
    if (mnemonic.startsWith('VLD') || mnemonic.startsWith('VST') || mnemonic.startsWith('VAMO')) {
      return 'Vector Memory & Atomics';
    }
    if (mnemonic.startsWith('VCMP.') || mnemonic === 'VSEL') return 'Vector Compare & Select';
    return 'Vector Compute & Math';
  }
  if (profile === 'LANE') {
    if (mnemonic.startsWith('WAVE.')) return 'SIMT Wave & Reduction';
    if (mnemonic.startsWith('F')) return 'Scalar FP (Lane 0)';
    return 'Vector ALU & Load';
  }
  if (profile === 'GFX_PROVISIONAL') return 'Graphics & Ray';
  if (profile === 'IC_RANGE') return 'Cache Maintenance';
  if (mnemonic.startsWith('LD') || mnemonic.startsWith('ST')) return 'Load / Store';
  if (mnemonic.startsWith('AMO.')) return 'Scoped Atomics';
  if (mnemonic.startsWith('CBO.') || mnemonic.startsWith('FENCE')) return 'Fence & Cache Ops';
  if (mnemonic.startsWith('CMP.') || mnemonic.startsWith('P') || mnemonic === 'SEL') return 'Predicates & Select';
  if (['BR', 'BR.X', 'CALL', 'CALL.X', 'RET', 'JMP', 'ECALL', 'ERET'].includes(mnemonic)) return 'Control Flow & Traps';
  if (mnemonic.startsWith('CSR') || mnemonic.startsWith('SYS.') || mnemonic.startsWith('DOM.')) return 'System & Domains';
  return 'Scalar Integer ALU';
};

const SUMMARY_MAP = {
  NOP: 'Canonical 32-bit no-operation (also used for EXT 8-byte alignment padding).',
  ADD: '64-bit integer addition: rd = rs1 + rs2.',
  SUB: '64-bit integer subtraction: rd = rs1 - rs2.',
  MUL: '64-bit low multiply: rd = (rs1 * rs2)[63:0].',
  MULH: '64-bit signed high multiply: rd = (rs1 * rs2)[127:64].',
  DIV: '64-bit signed integer division.',
  REM: '64-bit signed integer remainder.',
  AND: 'Bitwise AND: rd = rs1 & rs2.',
  OR: 'Bitwise OR: rd = rs1 | rs2.',
  XOR: 'Bitwise XOR: rd = rs1 ^ rs2.',
  SHL: 'Logical shift left by rs2[5:0].',
  SHR: 'Logical shift right by rs2[5:0].',
  SAR: 'Arithmetic shift right by rs2[5:0].',
  CLZ: 'Count leading zeros in 64-bit rs1.',
  CTZ: 'Count trailing zeros in 64-bit rs1.',
  POPCNT: 'Population count (number of set bits in rs1).',
  BDEP: 'Parallel bit deposit from rs1 under mask rs2.',
  BEXT: 'Parallel bit extract from rs1 under mask rs2.',
  ADDI: 'Add sign-extended 14-bit immediate: rd = rs1 + sext(imm14).',
  'ADDI.X': '64-bit EXT add with signed 32-bit immediate (also anchors BASE medany symbol materialization with CALL.X).',
  'LI.X': '64-bit EXT load immediate with 32-bit relocated/extended immediate.',
  SEL: 'Branchless predicated select: rd = ps ? rs1 : rs2.',
  PMASK: 'Sample predicate ps once and conditionally execute next 1..4 instructions using 4-bit inv_mask; saved in CSR_TRAP_PMASK on trap.',
  BR: 'Predicated PC-relative short branch (signed 11-bit word displacement).',
  'BR.X': '64-bit EXT predicated PC-relative long branch (signed 32-bit word displacement).',
  CALL: 'PC-relative short call writing return address to r1 (signed 21-bit word displacement).',
  'CALL.X': '64-bit EXT PC-relative long call (signed 32-bit word displacement; disp=2 anchors BASE medany).',
  RET: 'Return from subroutine via link register r1 (RAS-friendly).',
  ECALL: 'Synchronous environment call / system call trap (syscall # in r11, args r4-r9, return r4).',
  ERET: 'Supervisor exception return restoring PC, privilege, and CSR_TRAP_PMASK.',
  'SYS.INFO': 'Native architectural discovery query (ABI_VERSION, PROFILE_BITS, VLEN, TLEN, CACHE_LINE_BYTES, WG_SRAM_BYTES, etc.).',
  CSRRW: 'Atomic Control & Status Register read/write (MCTL, SATP, STVEC, CSR_TRAP_*).',
  'FENCE': 'Scoped memory ordering fence (RLX/ACQ/REL/ACQ_REL/SEQ_CST across THREAD/WAVE/WG/DEV/SYS).',
  'FENCE.I': 'Instruction fetch synchronization draining prior stores and invalidating L1I.',
  'CBO.CLEAN': 'Cache block clean by virtual address (strips VA[63:57] tag).',
  'CBO.INV': 'Cache block invalidate by virtual address (respects MCTL.CBO_INV_UPGRADE).',
  'CBO.FLUSH': 'Cache block clean and invalidate by virtual address.',
  'CBO.ZERO': 'Zero full 64-byte cache line without fetching prior DRAM contents.',
  'DOM.SAVE': 'Byte-exact lazy state-domain save for BASE, LANE, or TILE.',
  'DOM.RESTORE': 'Byte-exact lazy state-domain restore for BASE, LANE, or TILE.',
  'DMA.QUIESCE': 'Drain all active asynchronous TILE DMA transfers and verify completion.',
  'TLOAD.2D': 'Asynchronous 1D/2D tile load via 128-bit descriptor d0-d7 at (rx, ry), incrementing barrier ticket b0-b7.',
  'TSTORE.2D': 'Asynchronous 1D/2D tile store via 128-bit descriptor d0-d7 at (rx, ry), incrementing barrier ticket b0-b7.',
  BWAIT: 'Stall until barrier ticket b_ticket <= threshold, enabling double-buffered compute/DMA overlap.',
  DSET: 'Load 128-bit hardware descriptor d0-d7 from register pair (lo, hi).',
  TZERO: 'Zero 2D matrix accumulator tile register td (TLEN x TLEN bytes).',
  TMMA: 'Dense 2D matrix multiply-accumulate into tile td using 6-bit indirect format FMT[5:0].',
  'TMMA.MX': 'OCP Microscaling (MXFP8/MXFP6/MXFP4/MXINT8) block-floating-point matrix multiply-accumulate.',
  'TMMA.SP24': '2:4 structured-sparse matrix multiply-accumulate with compressed metadata register.',
  TCVT: 'Convert and extract a row from tile ts into vector register vd across source/dest FMT[5:0].',
  'TCVT.SR': 'Stochastic-rounding tile-to-vector conversion using hardware PRNG state CSR_SR_STATE.',
  SETVL: 'Configure Vector-Length-Agnostic active lane count VL (up to hardware VLEN).',
  'PSET.LO': 'Write low bits of predicate register from scalar register.',
  VADD: 'Vector-length-agnostic add across active lanes under FMT.',
  VSUB: 'Vector-length-agnostic subtract across active lanes under FMT.',
  VMUL: 'Vector-length-agnostic multiply across active lanes under FMT.',
  'FADD.S': 'IEEE scalar floating-point add operating on lane 0 of vector registers v0-v31.',
  'FSUB.S': 'IEEE scalar floating-point subtract operating on lane 0 of vector registers v0-v31.',
  'FMUL.S': 'IEEE scalar floating-point multiply operating on lane 0 of vector registers v0-v31.',
  VFMA: '64-bit EXT fused multiply-add across active vector lanes.',
  VLD: '64-bit EXT predicated vector load with stride/gather semantics.',
  'WAVE.BRANCH': 'Structured SIMT divergent branch pushing active mask onto hardware reconvergence stack.',
  'WAVE.JOIN': 'Structured SIMT reconvergence point popping hardware wave stack.',
  'WAVE.REDUCE.ADD': 'Cross-lane adjacent pairwise tree reduction sum.',
  'WAVE.REDUCE.OADD': 'Ordered left-fold cross-lane floating-point reduction sum.',
  'WAVE.SHFL': 'Cross-lane register shuffle within a SIMT wave/subgroup.',
  'TEX.SAMPLE': 'Provisional GFX filtered texture sample returning via asynchronous ticket.',
  'BARY.INTERP': 'Provisional GFX barycentric attribute interpolation.',
  'RAY.AABB': 'Provisional GFX hardware ray-vs-AABB bounding volume intersection.',
  'RAY.TRI': 'Provisional GFX hardware ray-vs-triangle Möller–Trumbore intersection.',
  MADD: 'Ratified v1.2 (BASE_PERF) 64-bit integer multiply-add: rd = rs1 * rs2 + rs3.',
  MSUB: 'Ratified v1.2 (BASE_PERF) 64-bit integer multiply-subtract: rd = rs3 - rs1 * rs2.',
  CLMUL: 'Ratified v1.2 (BASE_PERF) carry-less multiply low (CRC / AES-GCM / polynomial arithmetic).',
  CLMULH: 'Ratified v1.2 (BASE_PERF) carry-less multiply high.',
  CSINC: 'Ratified v1.2 (BASE_PERF) conditional select-increment: rd = ps ? rs1 : rs2 + 1.',
  'LDP.D': 'Ratified v1.2 (BASE_PERF) predicated 64-bit register-pair load (aligned even pair).',
  'STP.D': 'Ratified v1.2 (BASE_PERF) predicated 64-bit register-pair store (aligned even pair).',
  'WAVE.BALLOT': 'LANE_COMPUTE subgroup ballot collecting per-lane predicate bits across active SIMT lanes into a bitmask.',
  VPOPCNT_LT: 'LANE_COMPUTE exclusive prefix population count of active lanes below each lane index (for stream compaction).',
  'WAVE.SCAN.ADD': 'LANE_COMPUTE cross-lane subgroup prefix-sum scan across active SIMT lanes.',
  'WAVE.MATCH': 'LANE_COMPUTE subgroup value-match mask returning lanes with equal operand values.',
  VBDEP: 'LANE_COMPUTE per-lane parallel bit deposit under lane mask.',
  VMIN: 'LANE_COMPUTE per-lane vector minimum across active SIMT lanes.',
  VMAX: 'LANE_COMPUTE per-lane vector maximum across active SIMT lanes.',
  'VCMP.EQ': 'LANE_COMPUTE per-lane equality comparison producing vector/predicate mask.',
  'VCMP.NE': 'LANE_COMPUTE per-lane inequality comparison producing vector/predicate mask.',
  'VCMP.LT': 'LANE_COMPUTE per-lane less-than comparison producing vector/predicate mask.',
  'VCMP.LE': 'LANE_COMPUTE per-lane less-or-equal comparison producing vector/predicate mask.',
  VSEL: 'LANE_COMPUTE per-lane predicated vector select.',
  VAND: 'LANE_COMPUTE per-lane bitwise AND across active lanes.',
  VOR: 'LANE_COMPUTE per-lane bitwise OR across active lanes.',
  VXOR: 'LANE_COMPUTE per-lane bitwise XOR across active lanes.',
  'WAVE.SHFL.ROT': 'LANE_COMPUTE subgroup rotational cross-lane shuffle.',
  VRSQRT: 'LANE_COMPUTE per-lane reciprocal square root approximation (1/sqrt(x)).',
  VEXP2: 'LANE_COMPUTE per-lane base-2 exponential approximation (2^x).',
  VLOG2: 'LANE_COMPUTE per-lane base-2 logarithm approximation (log2(x)).',
  'VLD.D': 'LANE_COMPUTE predicated 64-bit vector lane load.',
  'VST.D': 'LANE_COMPUTE predicated 64-bit vector lane store.',
  'VAMO.D': 'LANE_COMPUTE scoped 64-bit vector atomic read-modify-write.',
};

function describeInsn(mnemonic, profile) {
  if (SUMMARY_MAP[mnemonic]) return SUMMARY_MAP[mnemonic];
  if (mnemonic.startsWith('CMP.') && mnemonic.endsWith('.AND')) {
    return `Ratified v1.2 (BASE_PERF) predicate-combining compare: pd = pd & (rs1 ${mnemonic.split('.')[1]} rs2).`;
  }
  if (mnemonic.startsWith('CMP.') && mnemonic.endsWith('.OR')) {
    return `Ratified v1.2 (BASE_PERF) predicate-combining compare: pd = pd | (rs1 ${mnemonic.split('.')[1]} rs2).`;
  }
  if (mnemonic.startsWith('CMP.')) {
    return `Integer comparison setting explicit predicate pd (masks top 7 bits when MCTL.TBI=1).`;
  }
  if (mnemonic.startsWith('LDX.')) return `Predicated scaled-index synchronous load (${mnemonic.split('.')[1]}).`;
  if (mnemonic.startsWith('STX.')) return `Predicated scaled-index synchronous store (${mnemonic.split('.')[1]}).`;
  if (mnemonic.startsWith('LD.')) return `Predicated base+offset synchronous load (${mnemonic.split('.')[1]}). Predicated-off loads never fault.`;
  if (mnemonic.startsWith('ST.')) return `Predicated base+offset synchronous store (${mnemonic.split('.')[1]}).`;
  if (mnemonic.startsWith('AMO.')) return `Scoped atomic read-modify-write executed in home ALU with explicit ordering & scope.`;
  if (mnemonic.startsWith('WAVE.REDUCE.')) return `Cross-lane SIMT wave reduction (${mnemonic.split('.')[2]}).`;
  if (mnemonic.startsWith('MIN') || mnemonic.startsWith('MAX')) return `Ratified v1.2 (BASE_PERF) single-cycle integer ${mnemonic} operation.`;
  if (mnemonic.startsWith('P')) return `Boolean predicate register operation on p0-p7.`;
  return `${profile} canonical instruction (${mnemonic}).`;
}

function buildRows() {
  const rows = [];
  let idx = 0;

  const pushRow = (arr, profile) => {
    const [mnemonic, cls, opcode, selector, layout] = arr;
    const width = cls === 3 ? 64 : 32;
    const rawLayout = isa.layouts[layout] || {};
    const fields = [];

    // Fixed header bits
    fields.push({ name: 'class', start: 30, width: 2, kind: 'fixed', value: cls.toString(2).padStart(2, '0') });
    fields.push({ name: 'opcode', start: 24, width: 6, kind: 'fixed', value: `0x${opcode.toString(16).padStart(2, '0')}` });

    if (width === 64) {
      fields.push({ name: 'ext_tag', start: 62, width: 2, kind: 'fixed', value: '11' });
    }

    if (selector !== null && selector !== undefined) {
      const selSpec = isa.selector_bits[layout] || isa.selector_bits.default;
      fields.push({
        name: 'sel',
        start: selSpec[0],
        width: selSpec[1],
        kind: 'selector',
        value: `0x${selector.toString(16)}`,
      });
    }

    for (const [fname, slices] of Object.entries(rawLayout)) {
      const cleanName = fname.replace(/:s$/, '');
      const isSigned = fname.endsWith(':s');
      for (const [start, w] of slices) {
        fields.push({
          name: cleanName,
          start,
          width: w,
          kind: 'operand',
          signed: isSigned,
        });
      }
    }

    fields.sort((a, b) => b.start - a.start);

    const ratified = (idx <= 110 && profile !== 'GFX_PROVISIONAL') || profile === 'BASE_PERF';
    const status =
      idx <= 110 && profile !== 'GFX_PROVISIONAL'
        ? 'v1.0-RATIFIED'
        : profile === 'BASE_PERF'
          ? 'v1.2-RATIFIED'
          : profile === 'LANE_COMPUTE'
            ? 'EXT-DRAFT'
            : 'v1.1-PROVISIONAL';

    rows.push({
      index: idx,
      mnemonic,
      profile,
      category: CATEGORY_MAP(mnemonic, profile),
      cls,
      opcode,
      selector,
      layout,
      width,
      ratified,
      status,
      summary: describeInsn(mnemonic, profile),
      fields,
    });
    idx += 1;
  };

  for (const r of isa.instructions) pushRow(r, 'BASE');
  for (const [prof, list] of Object.entries(isa.profile_additions || {})) {
    for (const r of list) pushRow(r, prof);
  }
  return rows;
}

const instructions = buildRows();

const pdkList = Object.entries(pdks.profiles).map(([id, p]) => ({
  id,
  vendor: p.vendor,
  pdk: p.pdk,
  scl: p.scl,
  nodeNm: p.node_nm,
  coreVoltageV: p.core_voltage_v,
  ioVoltageV: p.io_voltage_v ?? p.core_voltage_v,
  tracks: p.tracks,
  description: p.description,
  drc: p.signoff?.drc ?? 'klayout',
  lvs: p.signoff?.lvs ?? 'netgen',
  caveat: p.signoff?.caveat ?? '',
  inSweep: pdks.sweep_profiles.includes(id),
}));

const output = `// AUTO-GENERATED from data/full-encoding.json and data/pdks.json via scripts/sync-data.mjs
// Do not edit by hand — run \`npm run sync-data\` to regenerate.

export interface BitField {
  name: string;
  start: number;
  width: number;
  kind: 'fixed' | 'selector' | 'operand';
  value?: string;
  signed?: boolean;
}

export interface InstructionRow {
  index: number;
  mnemonic: string;
  profile: string;
  category: string;
  cls: number;
  opcode: number;
  selector: number | null;
  layout: string;
  width: 32 | 64;
  ratified: boolean;
  status: 'v1.0-RATIFIED' | 'v1.2-RATIFIED' | 'v1.1-PROVISIONAL' | 'EXT-DRAFT';
  summary: string;
  fields: BitField[];
}

export interface PdkProfile {
  id: string;
  vendor: string;
  pdk: string;
  scl: string;
  nodeNm: number;
  coreVoltageV: number;
  ioVoltageV: number;
  tracks: number;
  description: string;
  drc: string;
  lvs: string;
  caveat: string;
  inSweep: boolean;
}

export const ISA_VERSION = ${JSON.stringify(isa.version)};
export const INSTRUCTIONS: InstructionRow[] = ${JSON.stringify(instructions, null, 2)};
export const FMT_REGISTRY: string[] = ${JSON.stringify(isa.fmt_registry, null, 2)};
export const SYS_INFO_QUERIES: Record<string, number> = ${JSON.stringify(isa.sys_info, null, 2)};
export const CSR_LIST: Record<string, { address: number; bits?: Record<string, number> }> = ${JSON.stringify(isa.csrs, null, 2)};
export const DESCRIPTOR_LAYOUT: Record<string, [number, number]> = ${JSON.stringify(isa.descriptor, null, 2)};
export const PDK_PROFILES: PdkProfile[] = ${JSON.stringify(pdkList, null, 2)};
`;

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, output, 'utf8');
console.log(`Synced ${instructions.length} canonical instructions and ${pdkList.length} PDK profiles to ${path.relative(portalRoot, outPath)}`);
