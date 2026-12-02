import {
  Scale,
  CheckCircle2,
  Building2,
  Cpu,
  ShieldCheck,
  FileText,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import { PageHero, SectionTitle, StatusPill, ChapterNav, CodeBlock } from '../components/UiPrimitives';

const TIERS = [
  {
    name: 'Open Source & Research',
    price: '$0',
    cadence: 'CC-BY-4.0 (Specs) · Apache-2.0 (RTL/Sim/Vulkan) · LLVM-Exception · GPL-2.0 (Linux) · MIT (musl)',
    badge: 'OPEN SOURCE',
    highlight: false,
    accent: 'border-emerald-500/35',
    summary:
      'Designed for universities, students, hobbyists and software engineers who want to study the architecture, compile software, boot Linux or run simulations across the 11-repository ecosystem without any fee.',
    includes: [
      'Complete v1.0, v1.2 BASE_PERF and v1.4 Platform Interrupt specs & ELF64 ABI (CC-BY-4.0)',
      'Native Clang/LLVM 22.1.8 overlay (Apache-2.0 WITH LLVM-exception) and musl 1.2.5 (MIT)',
      'Linux 7.3.6 arch/oktacel kernel overlay (GPL-2.0-only) and reproducible OS builder (Apache-2.0)',
      'Threaded Verilator RTL simulator, Vulkan 1.4 ICD, demos and Bitwuzla formal proofs (Apache-2.0)',
      'Open-source process exploration configs (gf180mcuD, ihp-sg13g2 and ics55 55 nm preview)',
    ],
    note: 'Intended for open software, education and non-commercial research. Does not include commercial foundry signoff or PDK-approved ASIC RTL packages.',
  },
  {
    name: 'Commercial ASIC & PDK-Approved RTL',
    price: 'Commercial Fee',
    cadence: 'Per-Design or Per-Process-Node Licence',
    badge: 'COMMERCIAL FEE',
    highlight: true,
    accent: 'border-amber-400/60',
    summary:
      'Required for any company that wishes to use hardened, ASIC-ready or foundry PDK-approved OKTACEL-64 RTL files in commercial silicon products and foundry tape-outs.',
    includes: [
      'Foundry PDK-approved, lint-clean RTL drops (CPU cores, graphics lanes, AI tiles, display and memory fabric)',
      'Process-specific synthesis scripts, timing constraints and static timing closure guidance',
      'SRAM macro wrappers, clock-gating integration and I/O padring collateral',
      'Matched formal equivalence and verification signoff reports for your frozen release',
      'Commercial production rights and OKTACEL-64 conformance verification',
    ],
    note: 'Licence fees are scoped to the specific hardware blocks selected and your target foundry process node.',
  },
  {
    name: 'Enterprise SoC & Multi-Chiplet Partner',
    price: 'Custom Agreement',
    cadence: 'Multi-Chip · Multi-Node · Dedicated Support',
    badge: 'ENTERPRISE SILICON',
    highlight: false,
    accent: 'border-indigo-500/40',
    summary:
      'Built for semiconductor companies shipping families of custom OKTACEL-64 chips, wide out-of-order processors or four-chiplet coherent workstation packages.',
    includes: [
      'Multi-tape-out and multi-node commercial rights from 55 nm down to leading-edge nodes',
      'Full four-chiplet T64-XLINK package with OCP Bunch of Wires 2.0 integration support',
      'Custom core width, cache sizing and correlated performance modelling',
      'Direct RTL, formal verification and physical-design engineering support',
      'Early access to upcoming provisional extensions and v2.0 SoC candidates',
    ],
    note: 'Available with private repository delivery, joint foundry bring-up and commercial indemnification options.',
  },
];

const SCENARIOS = [
  {
    icon: Cpu,
    badge: 'OPEN SOURCE · $0',
    accent: 'text-emerald-300',
    border: 'border-emerald-500/30',
    title: 'Software, Compilers, Linux & Academic Research',
    prose:
      'If you are porting an operating system, writing compilers, benchmarking workloads in Verilator or teaching computer architecture at a university, everything you need is open source under Apache-2.0 and CC-BY-4.0 at zero cost.',
  },
  {
    icon: Building2,
    badge: 'COMMERCIAL FEE APPLIES',
    accent: 'text-amber-300',
    border: 'border-amber-400/45',
    title: 'Commercial Single-Die ASIC Tape-Out',
    prose:
      'If your company is manufacturing a commercial chip and needs ASIC-hardened or foundry PDK-approved OKTACEL-64 RTL files—complete with timing constraints, SRAM integration and signoff packs—a commercial per-design or per-node licence fee applies.',
  },
  {
    icon: ShieldCheck,
    badge: 'ENTERPRISE AGREEMENT',
    accent: 'text-indigo-300',
    border: 'border-indigo-500/35',
    title: 'Multi-Chiplet K4 Packages & Product Families',
    prose:
      'Organisations shipping multiple silicon products, targeting advanced commercial foundry nodes or integrating four-chiplet T64-XLINK systems work under a tailored multi-node enterprise agreement with dedicated engineering support.',
  },
];

const SCOPE_MATRIX = [
  {
    deliverable: 'ISA v1.0 / v1.2 / v1.4 ratified specifications, ELF ABI and governance documents',
    oss: 'Included (CC-BY-4.0)',
    commercial: 'Included with change tracking',
    feeRequired: false,
  },
  {
    deliverable: 'LLVM 22.1.8 compiler overlay, musl 1.2.5 libc and Linux 7.3.6 kernel overlay',
    oss: 'Included (LLVM-exc / MIT / GPL-2.0)',
    commercial: 'Included with release support',
    feeRequired: false,
  },
  {
    deliverable: 'Verilator simulation model, benchmarks and formal test harnesses',
    oss: 'Included (Apache-2.0)',
    commercial: 'Included with signoff suite',
    feeRequired: false,
  },
  {
    deliverable: 'Public reference RTL for study, simulation and non-commercial research',
    oss: 'Included (Apache-2.0)',
    commercial: 'Upgraded to hardened drop',
    feeRequired: false,
  },
  {
    deliverable: 'ASIC-ready and foundry PDK-approved RTL files for commercial silicon',
    oss: 'Not included',
    commercial: 'Commercial licence fee required',
    feeRequired: true,
  },
  {
    deliverable: 'Foundry timing constraints, SRAM/clock wrappers and DRC/LVS signoff pack',
    oss: 'Not included',
    commercial: 'Commercial licence fee required',
    feeRequired: true,
  },
  {
    deliverable: 'Commercial four-chiplet T64-XLINK and high-speed PHY integration kit',
    oss: 'Not included',
    commercial: 'Commercial / enterprise fee required',
    feeRequired: true,
  },
  {
    deliverable: 'Official OKTACEL-64 conformance mark and commercial indemnification',
    oss: 'Not included',
    commercial: 'Commercial / enterprise licence',
    feeRequired: true,
  },
];

const INQUIRY_TEMPLATE = `OKTACEL-64 Commercial Silicon & PDK-Approved RTL Enquiry
--------------------------------------------------------
Company / Organisation : <Your Company Name>
Target Silicon Scope   : <Single-Die ASIC / Quad-Chiplet K4 SoC>
Target Foundry & Node  : <e.g. gf180mcuD / 28nm / 12nm / Leading-Edge>
Blocks Required        : <BASE Core / LANE Graphics / TILE AI / DPU / Fabric / T64-XLINK>
Estimated Tape-Out     : <Quarter / Year>`;

const FAQS = [
  {
    q: 'Why is OKTACEL-64 open source yet charges a fee for ASIC or PDK-approved RTL?',
    a: 'Keeping the instruction set specification (CC-BY-4.0), compiler, Linux support, simulators and reference code (Apache-2.0) open makes the architecture transparent and easy for the community to adopt. Turning reference hardware into foundry-qualified, PDK-approved ASIC RTL—with timing closure scripts, SRAM integration, signoff reports and commercial support—takes dedicated silicon engineering funded by commercial licence fees.',
  },
  {
    q: 'Can our software team write code, port Linux or test workloads without paying?',
    a: 'Yes. All specifications, canonical instruction tables, the native LLVM 22 compiler, the Linux 7.3.6 kernel port and the Verilator simulators are completely free and open source under Apache-2.0 and CC-BY-4.0.',
  },
  {
    q: 'When does a company need a commercial licence?',
    a: 'Whenever a company wishes to license hardened, ASIC-ready or foundry PDK-approved OKTACEL-64 RTL files for commercial chip manufacturing, or requires official conformance certification, foundry signoff collateral and engineering support.',
  },
  {
    q: 'Which manufacturing process nodes are supported?',
    a: 'The open repository already contains exploratory flows for GlobalFoundries 180 nm (gf180mcuD), IHP 130 nm (ihp-sg13g2 and ihp-sg13cmos5l) and ICsprout 55 nm (ics55 preview). Commercial PDK-approved RTL packages can be prepared for these nodes as well as commercial 28 nm, 16/12 nm and leading-edge foundry processes under NDA.',
  },
];

export function LicensingPage() {
  return (
    <div>
      <PageHero
        eyebrow="Open Ecosystem · Commercial Silicon Licensing"
        title="Free to Learn and Build Software. Commercially Licensed for ASIC Silicon."
        subtitle="OKTACEL-64 is built on an open-source foundation so engineers, researchers and operating-system developers can work freely. Companies that wish to use hardened, ASIC-ready or foundry PDK-approved RTL files in commercial chips license those packages for a fee."
        badges={['APACHE-2.0 & CC-BY-4.0', 'COMMERCIAL ASIC RTL FEE', 'FOUNDRY PDK READY']}
        jumpLinks={[
          { id: 'tiers', label: 'Licence Tiers' },
          { id: 'when-fee', label: 'Which Licence Fits?' },
          { id: 'matrix', label: 'Open vs Commercial' },
          { id: 'faq', label: 'Common Questions' },
        ]}
      />

      {/* 1. THREE LICENCE TIERS */}
      <section id="tiers" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle
          step="01"
          eyebrow="Transparent Dual-Track Model"
          title="Three Clear Paths from Open Research to Foundry Tape-Out"
          description="We draw a clean, honest line between the public open-source ecosystem and fee-bearing commercial silicon deliverables."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`die-card relative flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${tier.accent} ${
                tier.highlight ? 'ring-1 ring-amber-400/35 shadow-xl shadow-amber-500/10' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <StatusPill status={tier.badge} size="xs" />
                  {tier.highlight && (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      <Sparkles className="h-3 w-3" />
                      Commercial Silicon
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-xl font-bold text-white">{tier.name}</h3>
                <div className="mt-3 font-display text-3xl font-bold text-amber-300">{tier.price}</div>
                <div className="mt-1 font-mono text-[11px] text-slate-400">{tier.cadence}</div>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">{tier.summary}</p>

                <ul className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-5">
                  {tier.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-xl border border-slate-800/90 bg-slate-950/75 p-3.5 text-xs leading-relaxed text-slate-400">
                {tier.note}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. SCROLL-FIRST SCENARIO GUIDE (NO CLICKING REQUIRED) */}
      <section id="when-fee" className="border-y border-slate-800/80 bg-[#090d16]/75">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionTitle
            step="02"
            eyebrow="At-a-Glance Guide"
            title="When Does a Commercial ASIC or PDK RTL Fee Apply?"
            description="Find your organisation's scenario below—no hidden clauses or surprise royalties on open software work."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {SCENARIOS.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className={`die-card rounded-2xl border p-6 ${s.border}`}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900">
                      <Icon className={`h-4 w-4 ${s.accent}`} />
                    </div>
                    <StatusPill status={s.badge} size="xs" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{s.prose}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 grid items-center gap-6 rounded-2xl border border-slate-800 bg-[#070b13] p-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
                <Scale className="h-4 w-4" />
                Planning a Commercial Tape-Out?
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Copy the short specification template opposite to share your target foundry node, required
                hardware blocks and schedule when requesting commercial PDK-approved RTL pricing.
              </p>
            </div>
            <div className="lg:col-span-7">
              <CodeBlock label="Commercial ASIC / PDK RTL Enquiry Template" code={INQUIRY_TEMPLATE} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. OPEN SOURCE VS COMMERCIAL MATRIX */}
      <section id="matrix" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionTitle
          step="03"
          eyebrow="Deliverable Breakdown"
          title="What Is Open Source vs What Carries a Commercial RTL Fee"
          description="A side-by-side look at what comes directly from the public repository and what is delivered under a commercial silicon licence."
        />

        <div className="die-card overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-900/70 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-5 py-3.5">Ecosystem Asset or Deliverable</th>
                  <th className="px-5 py-3.5">Open Source (Apache-2.0 / CC-BY-4.0)</th>
                  <th className="px-5 py-3.5">Commercial ASIC / PDK Licence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {SCOPE_MATRIX.map((row) => (
                  <tr key={row.deliverable} className="transition hover:bg-slate-900/45">
                    <td className="px-5 py-3.5 font-medium text-slate-100">
                      <span className="inline-flex items-center gap-2">
                        <FileText className={`h-4 w-4 shrink-0 ${row.feeRequired ? 'text-amber-400' : 'text-emerald-400'}`} />
                        {row.deliverable}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs">
                      <span className={row.feeRequired ? 'text-slate-500' : 'text-emerald-300'}>{row.oss}</span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs">
                      <span className={row.feeRequired ? 'font-semibold text-amber-300' : 'text-slate-300'}>
                        {row.commercial}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. LICENSING FAQ */}
      <section id="faq" className="border-t border-slate-800/80 bg-[#090d16]/75">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionTitle
            step="04"
            eyebrow="Common Questions"
            title="Licensing & Commercial Tape-Out FAQ"
          />

          <div className="grid gap-5 md:grid-cols-2">
            {FAQS.map((item) => (
              <div key={item.q} className="die-card rounded-2xl p-6">
                <div className="flex items-start gap-2.5">
                  <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <h3 className="text-base font-bold text-white">{item.q}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ChapterNav
        prev={{ to: '/chiplets', label: 'Chiplets & T64-XLINK', subtitle: 'How four chiplets connect in one hop' }}
        next={{ to: '/cores', label: 'Cores & Pipelines', subtitle: 'Processor designs, benchmarks and process nodes' }}
      />
    </div>
  );
}
