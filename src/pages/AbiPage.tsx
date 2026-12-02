import { Terminal, FileCode2 } from 'lucide-react';
import { PageHero, SectionTitle, CodeBlock, BitDiagram, ChapterNav } from '../components/UiPrimitives';
import { CSR_LIST } from '../data/generated';

const REGISTER_GROUPS = [
  { range: 'r0', role: 'Hardwired Zero', saved: 'Fixed', dwarf: '0', notes: 'Always reads as 0; writes are discarded.' },
  { range: 'r1', role: 'Link Register (lr)', saved: 'Caller-saved', dwarf: '1', notes: 'Holds function return addresses and anchors PC-relative symbol lookup.' },
  { range: 'r2', role: 'Stack Pointer (sp)', saved: 'Preserved', dwarf: '2', notes: '16-byte aligned, grows downwards, with no red zone.' },
  { range: 'r3', role: 'Thread Pointer (tp)', saved: 'Preserved', dwarf: '3', notes: 'Points to thread-local storage for OS and runtime libraries.' },
  { range: 'r4 – r5', role: 'Arguments 0–1 & Returns', saved: 'Caller-saved', dwarf: '4–5', notes: 'Carry the first two function arguments and return values (r4 returns Linux syscall results).' },
  { range: 'r6 – r11', role: 'Arguments 2–7 / Syscall #', saved: 'Caller-saved', dwarf: '6–11', notes: 'Remaining register arguments; Linux syscalls pass the call number in r11 and args in r4–r9.' },
  { range: 'r12 – r19', role: 'Temporary Scratch', saved: 'Caller-saved', dwarf: '12–19', notes: 'Free scratch registers available inside leaf and helper routines.' },
  { range: 'r20 – r31', role: 'Saved Registers', saved: 'Callee-saved', dwarf: '20–31', notes: 'Twelve preserved registers kept intact across function calls.' },
];

const RELOCATIONS = [
  { id: 0, name: 'R_T64_NONE', site: 'None', desc: 'No relocation action required.' },
  { id: 1, name: 'R_T64_ABS64', site: '64-bit data', desc: 'Writes a full 64-bit little-endian address into a data word.' },
  { id: 2, name: 'R_T64_BRANCH11', site: 'BR', desc: 'Short relative branch offset (signed 11-bit word displacement).' },
  { id: 3, name: 'R_T64_CALL21', site: 'CALL', desc: 'Short relative function call offset (signed 21-bit word displacement).' },
  { id: 4, name: 'R_T64_BRANCH_EXT32', site: 'BR.X', desc: 'Long 64-bit relative branch (signed 32-bit word displacement).' },
  { id: 5, name: 'R_T64_CALL_EXT32', site: 'CALL.X', desc: 'Long 64-bit relative call (signed 32-bit word displacement).' },
  { id: 6, name: 'R_T64_PCREL_EXT32', site: 'ADDI.X', desc: 'Signed 32-bit PC-relative byte offset immediately after a CALL.X anchor.' },
  { id: 7, name: 'R_T64_ALIGN_EXT', site: 'NOP pad', desc: 'Lets the linker keep or remove alignment padding before 64-bit instructions.' },
];

const MEDANY_CODE = `; Forming a PC-relative address within ±2 GiB (clean 8-byte-aligned pair)
CALL.X   disp=2                  ; places the address of pc_anchor into r1
pc_anchor:
ADDI.X   r4, r1, symbol@PCREL    ; adds signed 32-bit byte offset -> r4 = &symbol
LD.D     r5, [r4 + 0]            ; load value from the resolved address

; Linux 7.3.6 system call convention
; r11 = syscall number · r4..r9 = up to 6 arguments · r4 = return value
LI.X     r11, 64                 ; write()
ADDI     r4, r0, 1               ; stdout
ECALL                            ; enter Ring 1 kernel cleanly`;

const TOOLCHAIN_CMD = `# Check canonical ISA encodings (in oktacel-isa)
python -B -m tools.opcodes.parse --check

# Compile and run CoreMark 2K natively on Verilated RTL (in oktacel-soc)
python -B tools/task.py bench-coremark --march t64v1.0
python -B tools/task.py bench-coremark-rtl

# Boot Linux 7.3.6 to BusyBox on threaded Verilated RTL (t64_soc_top)
python -B tools/task.py linux-boot-rtl`;

export function AbiPage() {
  return (
    <div>
      <PageHero
        eyebrow="Software Standard · ELF64 & Native LLVM 22.1.8"
        title="Clean Calling Conventions, ELF Binaries and Native Tooling"
        subtitle="A practical 64-bit software standard designed so compilers produce tight, predictable machine code—backed by a native Clang/LLVM 22.1.8 compiler, LLD linker, musl 1.2.5 libc, BusyBox 1.37.0 and a booting Linux 7.3.6 kernel port on Verilated RTL."
        badges={['ELF64 (0x7464)', 'LLVM 22.1.8 NATIVE', 'LINUX 7.3.6 + MUSL 1.2.5']}
        jumpLinks={[
          { id: 'registers', label: 'Registers & Calling Rules' },
          { id: 'relocations', label: 'ELF Binaries & Addressing' },
          { id: 'toolchain', label: 'LLVM 22 & Control Registers' },
        ]}
      />

      {/* 1. ALL REGISTER BANKS VISIBLE DIRECTLY ON SCROLL */}
      <section id="registers" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle
          step="01"
          eyebrow="Register File & Calling Convention"
          title="Every Register Bank at a Glance"
          description="OKTACEL-64 keeps function calls simple and fast: eight registers pass arguments, twelve are preserved across calls, and the stack stays 16-byte aligned with no red zone. Below are all four architectural register files together—no tabs required."
        />

        {/* Scalar GPR Table */}
        <div className="die-card mb-6 overflow-hidden rounded-2xl">
          <div className="border-b border-slate-800 bg-slate-900/60 px-5 py-3.5 font-mono text-xs font-bold text-amber-300">
            Scalar General-Purpose Registers (r0–r31 · 64-bit · DWARF 0–31)
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-950/60 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-5 py-3">Registers</th>
                  <th className="px-5 py-3">Role</th>
                  <th className="px-5 py-3">Preservation</th>
                  <th className="px-5 py-3">DWARF</th>
                  <th className="px-5 py-3">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {REGISTER_GROUPS.map((g) => (
                  <tr key={g.range} className="transition hover:bg-slate-900/45">
                    <td className="px-5 py-3 font-mono text-xs font-bold text-amber-300">{g.range}</td>
                    <td className="px-5 py-3 font-medium text-white">{g.role}</td>
                    <td className="px-5 py-3 font-mono text-xs text-cyan-300">{g.saved}</td>
                    <td className="px-5 py-3 font-mono text-xs text-slate-400">{g.dwarf}</td>
                    <td className="px-5 py-3 text-xs text-slate-300">{g.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Predicate, Vector & Tile Banks side by side */}
        <div className="grid gap-5 md:grid-cols-3">
          <div className="die-card rounded-2xl border-rose-500/30 p-6">
            <div className="font-mono text-xs font-bold text-rose-300">Predicates · p0–p7 (DWARF 32–39)</div>
            <h3 className="mt-2 text-base font-bold text-white">Explicit Condition Registers</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              <code className="text-white">p0</code> is always true (1), whilst <code className="text-white">p1–p7</code> are caller-saved 1-bit predicates that automatically expand into per-lane masks inside vector and graphics code.
            </p>
          </div>
          <div className="die-card rounded-2xl border-cyan-500/30 p-6">
            <div className="font-mono text-xs font-bold text-cyan-300">Vectors &amp; FP · v0–v31 (DWARF 64–95)</div>
            <h3 className="mt-2 text-base font-bold text-white">Scalable Vectors &amp; Shared Floating-Point</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              32 vector registers that adapt automatically from 128-bit to 4096-bit hardware. Scalar IEEE floating-point maths runs in lane 0 of <code className="text-white">v0–v31</code>, avoiding a separate FP register file.
            </p>
          </div>
          <div className="die-card rounded-2xl border-emerald-500/30 p-6">
            <div className="font-mono text-xs font-bold text-emerald-300">Matrix State · t/d/b (DWARF 96–119)</div>
            <h3 className="mt-2 text-base font-bold text-white">Tiles, Descriptors &amp; Barrier Tickets</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Eight 2D matrix accumulators (<code className="text-white">t0–t7</code>), eight 128-bit memory descriptors (<code className="text-white">d0–d7</code>) and eight 16-bit countdown tickets (<code className="text-white">b0–b7</code>) manage AI workloads asynchronously.
            </p>
          </div>
        </div>
      </section>

      {/* 2. ELF64 BINARIES & RELOCATIONS */}
      <section id="relocations" className="border-y border-slate-800/80 bg-[#090d16]/75">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionTitle
            step="02"
            eyebrow="ELF64 Little-Endian · e_machine = 0x7464"
            title="Relocations and Position-Independent Addressing"
            description="OKTACEL-64 objects use standard little-endian ELF64 files with just eight clean relocation types. Linkers can also strip away unnecessary 32-bit alignment padding automatically as code shifts during linking."
          />

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="die-card overflow-hidden rounded-2xl lg:col-span-7">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-800 bg-slate-900/70 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    <tr>
                      <th className="px-4 py-3">ID</th>
                      <th className="px-4 py-3">Relocation</th>
                      <th className="px-4 py-3">Used On</th>
                      <th className="px-4 py-3">What It Does</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {RELOCATIONS.map((r) => (
                      <tr key={r.id} className="transition hover:bg-slate-900/45">
                        <td className="px-4 py-2.5 font-mono text-xs text-slate-400">{r.id}</td>
                        <td className="px-4 py-2.5 font-mono text-xs font-semibold text-amber-300">{r.name}</td>
                        <td className="px-4 py-2.5 font-mono text-xs text-cyan-300">{r.site}</td>
                        <td className="px-4 py-2.5 text-xs text-slate-300">{r.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <CodeBlock label="PC-Relative Symbol Lookup & Linux Syscall" code={MEDANY_CODE} />
              <div className="die-card rounded-xl p-4">
                <BitDiagram
                  title="32-Bit Extended Constant Layout"
                  totalBits={32}
                  segments={[
                    { label: 'Word 0 [1:0]', bits: '31:30', width: 4, tone: 'amber', sub: 'Top 2b' },
                    { label: 'Word 1 [29:0] (Lower 30 bits of signed value)', bits: '29:0', width: 28, tone: 'emerald' },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. NATIVE LLVM 22 TOOLCHAIN & CONTROL REGISTERS */}
      <section id="toolchain" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle
          step="03"
          eyebrow="Compiler & Operating System"
          title="Native Clang / LLVM 22 Toolchain, Linux 7.3.6 and Control Registers"
          description="Rather than translating binaries from another ISA, OKTACEL-64 compiles C and C++ natively through our upstream-structured LLVM 22 target, links directly with LLD, and boots Linux 7.3.6 to an interactive BusyBox shell."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="die-card rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-2">
                <FileCode2 className="h-5 w-5 text-cyan-400" />
                <h3 className="text-lg font-bold text-white">From C / C++ Source to Running Silicon</h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-4 font-mono text-xs">
                {[
                  { step: '01', name: 'Clang 22.1.8', desc: 'Targets oktacel64-unknown-linux-gnu & -elf' },
                  { step: '02', name: 'Optimiser', desc: 'Standard LLVM -O3 passes + PMASK if-conversion' },
                  { step: '03', name: 'Code Gen', desc: 'Native instruction selection & register allocation' },
                  { step: '04', name: 'LLD + musl', desc: 'Produces ELF64 binaries for Linux 7.3.6 & RTL' },
                ].map((s) => (
                  <div key={s.step} className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5">
                    <div className="font-bold text-amber-300">{s.step} · {s.name}</div>
                    <div className="mt-1.5 text-[11px] leading-relaxed text-slate-400">{s.desc}</div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-300">
                All eight LLVM 22.1.8 TableGen backends pass cleanly, and the native toolchain builds CoreMark 2K,
                Dhrystone, musl 1.2.5, BusyBox 1.37.0, Linux 7.3.6 and Vulkan 1.4.363.1 workloads (386/386 OCP-MX CTS passes).
              </p>
            </div>

            <CodeBlock label="Quick Commands in the OKTACEL-64 Repository" code={TOOLCHAIN_CMD} />
          </div>

          <div className="die-card rounded-2xl p-6 lg:col-span-5">
            <div className="mb-4 flex items-center gap-2">
              <Terminal className="h-5 w-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">System Control Registers (CSRs)</h3>
            </div>
            <div className="max-h-[360px] space-y-1.5 overflow-y-auto pr-1">
              {Object.entries(CSR_LIST).map(([name, info]) => (
                <div key={name} className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-slate-950/70 px-3 py-2 font-mono text-xs">
                  <span className="font-semibold text-slate-200">{name}</span>
                  <span className="text-amber-300">0x{info.address.toString(16)}</span>
                </div>
              ))}
              {[
                ['SATP (Page Table Root & ASID)', '0x180'],
                ['MMU_CTL (Memory Permissions)', '0x181'],
                ['TLB_VA (Invalidate Address)', '0x182'],
                ['TLB_CMD (TLB Maintenance)', '0x183'],
                ['MMU_CAP (Hardware Capabilities)', '0x184'],
              ].map(([name, addr]) => (
                <div key={name} className="flex items-center justify-between rounded-lg border border-cyan-500/25 bg-cyan-500/5 px-3 py-2 font-mono text-xs">
                  <span className="font-semibold text-cyan-200">{name}</span>
                  <span className="text-cyan-300">{addr}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ChapterNav
        prev={{ to: '/instructions', label: 'Instruction Explorer', subtitle: 'Browse all 156 canonical opcodes' }}
        next={{ to: '/buses', label: 'Buses & Fabric', subtitle: 'Dual-plane on-chip networks and memory paths' }}
      />
    </div>
  );
}
