# OKTACEL-64 Architecture Portal (`oktacel.github.io`)

Interactive Vite + React + TypeScript documentation and architecture portal for the **OKTACEL-64** unified 64-bit SoC ecosystem.

## Single Source of Truth

Before every dev server start or production build, `scripts/sync-data.mjs` reads from canonical OKTACEL-64 JSON data (`data/full-encoding.json` synced from `oktacel-isa`, and `data/pdks.json` synced from `oktacel-soc`):

- `data/full-encoding.json` → all **156** canonical instruction encodings (`0..110` frozen `v1.0-ratified`, `111..133` `v1.2-ratified` `BASE_PERF`, `134..155` `LANE_COMPUTE` extensions), 64-entry `FMT[5:0]` registry, 128-bit `TILE` descriptor layout, `SYS.INFO` query IDs, and CSR addresses.
- `data/pdks.json` → open-source ASIC PDK profiles (`gf180mcuD` 5V/3.3V, `ihp-sg13g2`, `ihp-sg13cmos5l`, `ics55` 55 nm SVT/HVT/LVT).

## Pages

- `/` — **Overview**: Quad-chiplet silicon reticle, 4-pillar summary (`BASE`/`LANE`/`TILE` + `T64-XLINK`), and 5-layer ecosystem stack.
- `/#/cores` — **Cores & Microarchitecture**: 5/7-stage (`PIPE7=1`) scalar and 4-wide OoO RTL (`t64_ooo_core`), verified Verilator RTL CoreMark 2K results (`5.69` / `7.84` CM/MHz), 200 MHz `LANE` shader/AI/`T64-DPU` subunits, and 55 nm `ics55` / open-PDK silicon flows.
- `/#/architecture` — **SoC Architecture & MMU**: Coherent SoC block diagram, Scoped Memory + `MCTL.TSO`, `MMU48`/`MMU57` VA & PTE bit diagrams, and 512 GiB reference physical map (including ratified v1.4 Platform Interrupts & SoC PMU).
- `/#/isa` — **ISA & Profiles**: 32-bit and 64-bit aligned `EXT` packet layouts, `PMASK` execution examples, opcode map (`0x00`–`0x3F`), 64-entry `FMT` grid, and ratified `v1.0`/`v1.2`/`v1.4` profiles.
- `/#/instructions` — **Instruction Explorer**: Live search/filter across all 156 canonical instructions with a bit-accurate 32-bit/64-bit packet inspector.
- `/#/abi` — **ABI & LLVM 22.1.8**: Register file & DWARF map (`r0–r31`, `p0–p7`, `v0–v31`, `t/d/b`), ELF64 (`e_machine 0x7464`) relocations, BASE medany sequence, CSR table, and native LLVM 22.1.8 / musl 1.2.5 / Linux 7.3.6 workflow.
- `/#/buses` — **Buses & Memory Fabric**: Dual-Plane Radial (`L-Plane` + `B-Plane`) die floorplan, 4-VC deadlock rank, 128b/256b flit headers, home QoS ladder, and LPDDR6/HBM4 envelope.
- `/#/chiplets` — **Chiplets & `T64-XLINK`**: K4 All-to-All vs 2×2 XY mesh comparison, 240-bit compact beats, 3-stage power management, and 50k-cycle Verilator stress + 20/20 formal proof telemetry.
- `/#/licensing` — **Licensing & Commercial Silicon**: Multi-repo open-source boundaries vs commercial ASIC/PDK-approved RTL licensing.

## Commands

```powershell
npm install
npm run dev      # Syncs canonical JSON + starts Vite dev server on http://127.0.0.1:5173
npm run build    # Syncs canonical JSON + TypeScript check + static production bundle in dist/
npm run preview  # Serves dist/ locally
```

## GitHub Pages Deployment

Deployed automatically on pushes to `main` via `.github/workflows/pages.yml` (compiles TypeScript + Vite into static `dist/` artifacts and publishes via `actions/deploy-pages`).
