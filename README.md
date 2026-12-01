# OKTACEL-64 Architecture Website

Modern multi-page technical documentation and interactive architecture portal for **OKTACEL-64** SoCs.

## Single Source of Truth

Before every dev server start or production build, `scripts/sync-data.mjs` reads directly from the canonical repository files:

- `../isa/full-encoding.json` → all 134 canonical instruction encodings (`0..110` frozen v1.0-ratified + `111..133` provisional v1.2 `BASE_PERF`), 64-entry `FMT[5:0]` registry, 128-bit `TILE` descriptor layout, `SYS.INFO` query IDs, and CSR addresses.
- `../asic/pdks.json` → open-source ASIC PDK profiles (`gf180mcuD` 5V/3.3V, `ihp-sg13g2`, `ihp-sg13cmos5l`, `ics55` SVT/HVT/LVT).

## Pages

- `/` — **Overview**: Interactive quad-chiplet silicon reticle, 3-domain state explorer (`BASE`/`LANE`/`TILE` + `T64-XLINK`), and verification triangle.
- `/#/cores` — **Cores & Microarchitecture**: Interactive 5-stage `t64_pipeline.sv` anatomy, Verilator RTL vs correlated wide-OoO CoreMark 2K charts, shader/matrix/`T64-DPU` subunits, and multi-PDK ASIC table.
- `/#/architecture` — **SoC Architecture & MMU**: Interactive SoC block diagram, live Scoped Memory + `MCTL.TSO` resolver, `T64_MMU48`/`T64_MMU57` VA & PTE bit diagrams, and 512 GiB reference physical map.
- `/#/isa` — **ISA & Profiles**: 32-bit Base and 64-bit aligned `EXT` packet layouts, interactive `PMASK` window simulator, major opcode map (`0x00`–`0x3F`), 64-entry `FMT` grid, and adversarial red-team review.
- `/#/instructions` — **Instruction Explorer**: Live search/filter across all 134 canonical instructions with a bit-accurate 32-bit/64-bit packet inspector.
- `/#/abi` — **ABI & LLVM 22**: Interactive register file & DWARF map (`r0–r31`, `p0–p7`, `v0–v31`, `t/d/b`), ELF64 (`e_machine 0x7464`) relocations, BASE medany sequence, CSR table, and LLVM 22 / Linux 7.3.6 workflow.
- `/#/buses` — **Buses & Memory Fabric**: Interactive Dual-Plane Radial (`L-Plane` + `B-Plane`) die floorplan, 4-VC deadlock rank, interactive 128b/256b flit inspector, home QoS ladder, and LPDDR6/HBM4 envelope.
- `/#/chiplets` — **Chiplets & `T64-XLINK`**: Interactive K4 All-to-All vs 2×2 XY routing simulator, 240-bit polymorphic compact beats, 3-horizon power management, and verified 50k-cycle Verilator stress + 20/20 formal proof telemetry.

## Commands

```powershell
cd web
npm install
npm run dev      # Syncs canonical JSON + starts Vite dev server on http://127.0.0.1:5173
npm run build    # Syncs canonical JSON + TypeScript check + static production bundle in web/dist/
npm run preview  # Serves web/dist/ locally
```
