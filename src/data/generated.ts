// AUTO-GENERATED from data/full-encoding.json and data/pdks.json via scripts/sync-data.mjs
// Do not edit by hand — run `npm run sync-data` to regenerate.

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

export const ISA_VERSION = "1.4-ratified+lane-compute-prov";
export const INSTRUCTIONS: InstructionRow[] = [
  {
    "index": 0,
    "mnemonic": "NOP",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 0,
    "selector": null,
    "layout": "none",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Canonical 32-bit no-operation (also used for EXT 8-byte alignment padding).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x00"
      }
    ]
  },
  {
    "index": 1,
    "mnemonic": "ADD",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 1,
    "selector": 0,
    "layout": "rrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "64-bit integer addition: rd = rs1 + rs2.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x0"
      }
    ]
  },
  {
    "index": 2,
    "mnemonic": "SUB",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 1,
    "selector": 1,
    "layout": "rrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "64-bit integer subtraction: rd = rs1 - rs2.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x1"
      }
    ]
  },
  {
    "index": 3,
    "mnemonic": "MUL",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 1,
    "selector": 2,
    "layout": "rrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "64-bit low multiply: rd = (rs1 * rs2)[63:0].",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x2"
      }
    ]
  },
  {
    "index": 4,
    "mnemonic": "MULH",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 1,
    "selector": 3,
    "layout": "rrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "64-bit signed high multiply: rd = (rs1 * rs2)[127:64].",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x3"
      }
    ]
  },
  {
    "index": 5,
    "mnemonic": "DIV",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 1,
    "selector": 4,
    "layout": "rrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "64-bit signed integer division.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x4"
      }
    ]
  },
  {
    "index": 6,
    "mnemonic": "REM",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 1,
    "selector": 5,
    "layout": "rrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "64-bit signed integer remainder.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x5"
      }
    ]
  },
  {
    "index": 7,
    "mnemonic": "AND",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 1,
    "selector": 6,
    "layout": "rrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Bitwise AND: rd = rs1 & rs2.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x6"
      }
    ]
  },
  {
    "index": 8,
    "mnemonic": "OR",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 1,
    "selector": 7,
    "layout": "rrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Bitwise OR: rd = rs1 | rs2.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x7"
      }
    ]
  },
  {
    "index": 9,
    "mnemonic": "XOR",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 1,
    "selector": 8,
    "layout": "rrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Bitwise XOR: rd = rs1 ^ rs2.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x8"
      }
    ]
  },
  {
    "index": 10,
    "mnemonic": "SHL",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 1,
    "selector": 9,
    "layout": "rrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Logical shift left by rs2[5:0].",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x9"
      }
    ]
  },
  {
    "index": 11,
    "mnemonic": "SHR",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 1,
    "selector": 10,
    "layout": "rrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Logical shift right by rs2[5:0].",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0xa"
      }
    ]
  },
  {
    "index": 12,
    "mnemonic": "SAR",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 1,
    "selector": 11,
    "layout": "rrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Arithmetic shift right by rs2[5:0].",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0xb"
      }
    ]
  },
  {
    "index": 13,
    "mnemonic": "CLZ",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 1,
    "selector": 12,
    "layout": "rr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Count leading zeros in 64-bit rs1.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0xc"
      }
    ]
  },
  {
    "index": 14,
    "mnemonic": "CTZ",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 1,
    "selector": 13,
    "layout": "rr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Count trailing zeros in 64-bit rs1.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0xd"
      }
    ]
  },
  {
    "index": 15,
    "mnemonic": "POPCNT",
    "profile": "BASE",
    "category": "Predicates & Select",
    "cls": 0,
    "opcode": 1,
    "selector": 14,
    "layout": "rr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Population count (number of set bits in rs1).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0xe"
      }
    ]
  },
  {
    "index": 16,
    "mnemonic": "BDEP",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 1,
    "selector": 15,
    "layout": "rrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Parallel bit deposit from rs1 under mask rs2.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0xf"
      }
    ]
  },
  {
    "index": 17,
    "mnemonic": "BEXT",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 0,
    "opcode": 1,
    "selector": 16,
    "layout": "rrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Parallel bit extract from rs1 under mask rs2.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x10"
      }
    ]
  },
  {
    "index": 18,
    "mnemonic": "CMP.EQ",
    "profile": "BASE",
    "category": "Predicates & Select",
    "cls": 0,
    "opcode": 2,
    "selector": 0,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Integer comparison setting explicit predicate pd (masks top 7 bits when MCTL.TBI=1).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x02"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x0"
      }
    ]
  },
  {
    "index": 19,
    "mnemonic": "CMP.NE",
    "profile": "BASE",
    "category": "Predicates & Select",
    "cls": 0,
    "opcode": 2,
    "selector": 1,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Integer comparison setting explicit predicate pd (masks top 7 bits when MCTL.TBI=1).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x02"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x1"
      }
    ]
  },
  {
    "index": 20,
    "mnemonic": "CMP.LT",
    "profile": "BASE",
    "category": "Predicates & Select",
    "cls": 0,
    "opcode": 2,
    "selector": 2,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Integer comparison setting explicit predicate pd (masks top 7 bits when MCTL.TBI=1).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x02"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x2"
      }
    ]
  },
  {
    "index": 21,
    "mnemonic": "CMP.LE",
    "profile": "BASE",
    "category": "Predicates & Select",
    "cls": 0,
    "opcode": 2,
    "selector": 3,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Integer comparison setting explicit predicate pd (masks top 7 bits when MCTL.TBI=1).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x02"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x3"
      }
    ]
  },
  {
    "index": 22,
    "mnemonic": "CMP.LTU",
    "profile": "BASE",
    "category": "Predicates & Select",
    "cls": 0,
    "opcode": 2,
    "selector": 4,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Integer comparison setting explicit predicate pd (masks top 7 bits when MCTL.TBI=1).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x02"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x4"
      }
    ]
  },
  {
    "index": 23,
    "mnemonic": "CMP.LEU",
    "profile": "BASE",
    "category": "Predicates & Select",
    "cls": 0,
    "opcode": 2,
    "selector": 5,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Integer comparison setting explicit predicate pd (masks top 7 bits when MCTL.TBI=1).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x02"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x5"
      }
    ]
  },
  {
    "index": 24,
    "mnemonic": "PAND",
    "profile": "BASE",
    "category": "Predicates & Select",
    "cls": 0,
    "opcode": 3,
    "selector": 0,
    "layout": "pb",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Boolean predicate register operation on p0-p7.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x03"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "ps",
        "start": 14,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "pt",
        "start": 9,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x0"
      }
    ]
  },
  {
    "index": 25,
    "mnemonic": "POR",
    "profile": "BASE",
    "category": "Predicates & Select",
    "cls": 0,
    "opcode": 3,
    "selector": 1,
    "layout": "pb",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Boolean predicate register operation on p0-p7.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x03"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "ps",
        "start": 14,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "pt",
        "start": 9,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x1"
      }
    ]
  },
  {
    "index": 26,
    "mnemonic": "PXOR",
    "profile": "BASE",
    "category": "Predicates & Select",
    "cls": 0,
    "opcode": 3,
    "selector": 2,
    "layout": "pb",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Boolean predicate register operation on p0-p7.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x03"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "ps",
        "start": 14,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "pt",
        "start": 9,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x2"
      }
    ]
  },
  {
    "index": 27,
    "mnemonic": "PNOT",
    "profile": "BASE",
    "category": "Predicates & Select",
    "cls": 0,
    "opcode": 3,
    "selector": 3,
    "layout": "pn",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Boolean predicate register operation on p0-p7.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x03"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "ps",
        "start": 14,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x3"
      }
    ]
  },
  {
    "index": 28,
    "mnemonic": "SEL",
    "profile": "BASE",
    "category": "Predicates & Select",
    "cls": 0,
    "opcode": 4,
    "selector": null,
    "layout": "sel",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Branchless predicated select: rd = ps ? rs1 : rs2.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x04"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "ps",
        "start": 0,
        "width": 3,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 29,
    "mnemonic": "PMASK",
    "profile": "BASE",
    "category": "Predicates & Select",
    "cls": 0,
    "opcode": 5,
    "selector": null,
    "layout": "pmask",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Sample predicate ps once and conditionally execute next 1..4 instructions using 4-bit inv_mask; saved in CSR_TRAP_PMASK on trap.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x05"
      },
      {
        "name": "ps",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "inv_mask",
        "start": 14,
        "width": 4,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "count_minus_one",
        "start": 12,
        "width": 2,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 30,
    "mnemonic": "ECALL",
    "profile": "BASE",
    "category": "Control Flow & Traps",
    "cls": 0,
    "opcode": 6,
    "selector": 0,
    "layout": "none",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Synchronous environment call / system call trap (syscall # in r11, args r4-r9, return r4).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x06"
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x0"
      }
    ]
  },
  {
    "index": 31,
    "mnemonic": "ERET",
    "profile": "BASE",
    "category": "Control Flow & Traps",
    "cls": 0,
    "opcode": 6,
    "selector": 1,
    "layout": "none",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Supervisor exception return restoring PC, privilege, and CSR_TRAP_PMASK.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x06"
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x1"
      }
    ]
  },
  {
    "index": 32,
    "mnemonic": "ADDI",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 1,
    "opcode": 1,
    "selector": null,
    "layout": "imm",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Add sign-extended 14-bit immediate: rd = rs1 + sext(imm14).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "01"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "imm",
        "start": 0,
        "width": 14,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 33,
    "mnemonic": "SYS.INFO",
    "profile": "BASE",
    "category": "System & Domains",
    "cls": 1,
    "opcode": 7,
    "selector": null,
    "layout": "info",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Native architectural discovery query (ABI_VERSION, PROFILE_BITS, VLEN, TLEN, CACHE_LINE_BYTES, WG_SRAM_BYTES, etc.).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "01"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x07"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "query_id",
        "start": 0,
        "width": 14,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 34,
    "mnemonic": "CSRRW",
    "profile": "BASE",
    "category": "System & Domains",
    "cls": 1,
    "opcode": 8,
    "selector": null,
    "layout": "csr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Atomic Control & Status Register read/write (MCTL, SATP, STVEC, CSR_TRAP_*).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "01"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x08"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "csr",
        "start": 0,
        "width": 12,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 35,
    "mnemonic": "BR",
    "profile": "BASE",
    "category": "Control Flow & Traps",
    "cls": 2,
    "opcode": 9,
    "selector": null,
    "layout": "branch",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated PC-relative short branch (signed 11-bit word displacement).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x09"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "disp",
        "start": 0,
        "width": 11,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 36,
    "mnemonic": "CALL",
    "profile": "BASE",
    "category": "Control Flow & Traps",
    "cls": 2,
    "opcode": 10,
    "selector": null,
    "layout": "call",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "PC-relative short call writing return address to r1 (signed 21-bit word displacement).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x0a"
      },
      {
        "name": "disp",
        "start": 0,
        "width": 21,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 37,
    "mnemonic": "RET",
    "profile": "BASE",
    "category": "Control Flow & Traps",
    "cls": 2,
    "opcode": 11,
    "selector": null,
    "layout": "none",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Return from subroutine via link register r1 (RAS-friendly).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x0b"
      }
    ]
  },
  {
    "index": 38,
    "mnemonic": "JMP",
    "profile": "BASE",
    "category": "Control Flow & Traps",
    "cls": 2,
    "opcode": 12,
    "selector": null,
    "layout": "jumpreg",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "BASE canonical instruction (JMP).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x0c"
      },
      {
        "name": "rs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 39,
    "mnemonic": "LD.B",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 16,
    "selector": null,
    "layout": "mem",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated base+offset synchronous load (B). Predicated-off loads never fault.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x10"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "offset",
        "start": 0,
        "width": 11,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 40,
    "mnemonic": "LD.H",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 17,
    "selector": null,
    "layout": "mem",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated base+offset synchronous load (H). Predicated-off loads never fault.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x11"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "offset",
        "start": 0,
        "width": 11,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 41,
    "mnemonic": "LD.W",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 18,
    "selector": null,
    "layout": "mem",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated base+offset synchronous load (W). Predicated-off loads never fault.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x12"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "offset",
        "start": 0,
        "width": 11,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 42,
    "mnemonic": "LD.D",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 19,
    "selector": null,
    "layout": "mem",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated base+offset synchronous load (D). Predicated-off loads never fault.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x13"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "offset",
        "start": 0,
        "width": 11,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 43,
    "mnemonic": "LD.BU",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 20,
    "selector": null,
    "layout": "mem",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated base+offset synchronous load (BU). Predicated-off loads never fault.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x14"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "offset",
        "start": 0,
        "width": 11,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 44,
    "mnemonic": "LD.HU",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 21,
    "selector": null,
    "layout": "mem",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated base+offset synchronous load (HU). Predicated-off loads never fault.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x15"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "offset",
        "start": 0,
        "width": 11,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 45,
    "mnemonic": "LD.WU",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 22,
    "selector": null,
    "layout": "mem",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated base+offset synchronous load (WU). Predicated-off loads never fault.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x16"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "offset",
        "start": 0,
        "width": 11,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 46,
    "mnemonic": "ST.B",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 23,
    "selector": null,
    "layout": "mem",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated base+offset synchronous store (B).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x17"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "offset",
        "start": 0,
        "width": 11,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 47,
    "mnemonic": "ST.H",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 24,
    "selector": null,
    "layout": "mem",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated base+offset synchronous store (H).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x18"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "offset",
        "start": 0,
        "width": 11,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 48,
    "mnemonic": "ST.W",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 25,
    "selector": null,
    "layout": "mem",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated base+offset synchronous store (W).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x19"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "offset",
        "start": 0,
        "width": 11,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 49,
    "mnemonic": "ST.D",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 26,
    "selector": null,
    "layout": "mem",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated base+offset synchronous store (D).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x1a"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "offset",
        "start": 0,
        "width": 11,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 50,
    "mnemonic": "LDX.B",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 15,
    "selector": 0,
    "layout": "idx",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated scaled-index synchronous load (B).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x0f"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "index",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "scale",
        "start": 4,
        "width": 2,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 0,
        "width": 4,
        "kind": "selector",
        "value": "0x0"
      }
    ]
  },
  {
    "index": 51,
    "mnemonic": "LDX.H",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 15,
    "selector": 1,
    "layout": "idx",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated scaled-index synchronous load (H).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x0f"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "index",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "scale",
        "start": 4,
        "width": 2,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 0,
        "width": 4,
        "kind": "selector",
        "value": "0x1"
      }
    ]
  },
  {
    "index": 52,
    "mnemonic": "LDX.W",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 15,
    "selector": 2,
    "layout": "idx",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated scaled-index synchronous load (W).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x0f"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "index",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "scale",
        "start": 4,
        "width": 2,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 0,
        "width": 4,
        "kind": "selector",
        "value": "0x2"
      }
    ]
  },
  {
    "index": 53,
    "mnemonic": "LDX.D",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 15,
    "selector": 3,
    "layout": "idx",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated scaled-index synchronous load (D).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x0f"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "index",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "scale",
        "start": 4,
        "width": 2,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 0,
        "width": 4,
        "kind": "selector",
        "value": "0x3"
      }
    ]
  },
  {
    "index": 54,
    "mnemonic": "LDX.BU",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 15,
    "selector": 4,
    "layout": "idx",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated scaled-index synchronous load (BU).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x0f"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "index",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "scale",
        "start": 4,
        "width": 2,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 0,
        "width": 4,
        "kind": "selector",
        "value": "0x4"
      }
    ]
  },
  {
    "index": 55,
    "mnemonic": "LDX.HU",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 15,
    "selector": 5,
    "layout": "idx",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated scaled-index synchronous load (HU).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x0f"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "index",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "scale",
        "start": 4,
        "width": 2,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 0,
        "width": 4,
        "kind": "selector",
        "value": "0x5"
      }
    ]
  },
  {
    "index": 56,
    "mnemonic": "LDX.WU",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 15,
    "selector": 6,
    "layout": "idx",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated scaled-index synchronous load (WU).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x0f"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "index",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "scale",
        "start": 4,
        "width": 2,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 0,
        "width": 4,
        "kind": "selector",
        "value": "0x6"
      }
    ]
  },
  {
    "index": 57,
    "mnemonic": "STX.B",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 15,
    "selector": 7,
    "layout": "idx",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated scaled-index synchronous store (B).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x0f"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "index",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "scale",
        "start": 4,
        "width": 2,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 0,
        "width": 4,
        "kind": "selector",
        "value": "0x7"
      }
    ]
  },
  {
    "index": 58,
    "mnemonic": "STX.H",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 15,
    "selector": 8,
    "layout": "idx",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated scaled-index synchronous store (H).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x0f"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "index",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "scale",
        "start": 4,
        "width": 2,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 0,
        "width": 4,
        "kind": "selector",
        "value": "0x8"
      }
    ]
  },
  {
    "index": 59,
    "mnemonic": "STX.W",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 15,
    "selector": 9,
    "layout": "idx",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated scaled-index synchronous store (W).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x0f"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "index",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "scale",
        "start": 4,
        "width": 2,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 0,
        "width": 4,
        "kind": "selector",
        "value": "0x9"
      }
    ]
  },
  {
    "index": 60,
    "mnemonic": "STX.D",
    "profile": "BASE",
    "category": "Load / Store",
    "cls": 2,
    "opcode": 15,
    "selector": 10,
    "layout": "idx",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Predicated scaled-index synchronous store (D).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x0f"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "reg",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "index",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "scale",
        "start": 4,
        "width": 2,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 0,
        "width": 4,
        "kind": "selector",
        "value": "0xa"
      }
    ]
  },
  {
    "index": 61,
    "mnemonic": "ADDI.X",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 3,
    "opcode": 1,
    "selector": null,
    "layout": "long",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "64-bit EXT add with signed 32-bit immediate (also anchors BASE medany symbol materialization with CALL.X).",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "imm",
        "start": 32,
        "width": 30,
        "kind": "operand",
        "signed": true
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x01"
      },
      {
        "name": "rd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "imm",
        "start": 0,
        "width": 2,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 62,
    "mnemonic": "LI.X",
    "profile": "BASE",
    "category": "Scalar Integer ALU",
    "cls": 3,
    "opcode": 2,
    "selector": null,
    "layout": "li",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "64-bit EXT load immediate with 32-bit relocated/extended immediate.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "imm",
        "start": 32,
        "width": 30,
        "kind": "operand",
        "signed": true
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x02"
      },
      {
        "name": "rd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "imm",
        "start": 0,
        "width": 2,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 63,
    "mnemonic": "BR.X",
    "profile": "BASE",
    "category": "Control Flow & Traps",
    "cls": 3,
    "opcode": 9,
    "selector": null,
    "layout": "longbranch",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "64-bit EXT predicated PC-relative long branch (signed 32-bit word displacement).",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "disp",
        "start": 32,
        "width": 30,
        "kind": "operand",
        "signed": true
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x09"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "disp",
        "start": 0,
        "width": 2,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 64,
    "mnemonic": "CALL.X",
    "profile": "BASE",
    "category": "Control Flow & Traps",
    "cls": 3,
    "opcode": 10,
    "selector": null,
    "layout": "longcall",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "64-bit EXT PC-relative long call (signed 32-bit word displacement; disp=2 anchors BASE medany).",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "disp",
        "start": 32,
        "width": 30,
        "kind": "operand",
        "signed": true
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x0a"
      },
      {
        "name": "disp",
        "start": 0,
        "width": 2,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 65,
    "mnemonic": "AMO.ADD",
    "profile": "BASE",
    "category": "Scoped Atomics",
    "cls": 3,
    "opcode": 16,
    "selector": null,
    "layout": "am",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Scoped atomic read-modify-write executed in home ALU with explicit ordering & scope.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "scope",
        "start": 35,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "order",
        "start": 32,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x10"
      },
      {
        "name": "rd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 66,
    "mnemonic": "AMO.CAS",
    "profile": "BASE",
    "category": "Scoped Atomics",
    "cls": 3,
    "opcode": 17,
    "selector": null,
    "layout": "cas",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Scoped atomic read-modify-write executed in home ALU with explicit ordering & scope.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "expected",
        "start": 38,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "scope",
        "start": 35,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "order",
        "start": 32,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x11"
      },
      {
        "name": "rd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 67,
    "mnemonic": "AMO.EXCH",
    "profile": "BASE",
    "category": "Scoped Atomics",
    "cls": 3,
    "opcode": 18,
    "selector": null,
    "layout": "am",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Scoped atomic read-modify-write executed in home ALU with explicit ordering & scope.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "scope",
        "start": 35,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "order",
        "start": 32,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x12"
      },
      {
        "name": "rd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 68,
    "mnemonic": "FENCE",
    "profile": "BASE",
    "category": "Fence & Cache Ops",
    "cls": 3,
    "opcode": 19,
    "selector": null,
    "layout": "fence",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Scoped memory ordering fence (RLX/ACQ/REL/ACQ_REL/SEQ_CST across THREAD/WAVE/WG/DEV/SYS).",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "scope",
        "start": 35,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "order",
        "start": 32,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x13"
      }
    ]
  },
  {
    "index": 69,
    "mnemonic": "FENCE.I",
    "profile": "BASE",
    "category": "Fence & Cache Ops",
    "cls": 0,
    "opcode": 20,
    "selector": null,
    "layout": "none",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Instruction fetch synchronization draining prior stores and invalidating L1I.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x14"
      }
    ]
  },
  {
    "index": 70,
    "mnemonic": "CBO.CLEAN",
    "profile": "BASE",
    "category": "Fence & Cache Ops",
    "cls": 0,
    "opcode": 21,
    "selector": null,
    "layout": "cbo",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Cache block clean by virtual address (strips VA[63:57] tag).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x15"
      },
      {
        "name": "base",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 71,
    "mnemonic": "CBO.INV",
    "profile": "BASE",
    "category": "Fence & Cache Ops",
    "cls": 0,
    "opcode": 22,
    "selector": null,
    "layout": "cbo",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Cache block invalidate by virtual address (respects MCTL.CBO_INV_UPGRADE).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x16"
      },
      {
        "name": "base",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 72,
    "mnemonic": "CBO.FLUSH",
    "profile": "BASE",
    "category": "Fence & Cache Ops",
    "cls": 0,
    "opcode": 23,
    "selector": null,
    "layout": "cbo",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Cache block clean and invalidate by virtual address.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x17"
      },
      {
        "name": "base",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 73,
    "mnemonic": "CBO.ZERO",
    "profile": "BASE",
    "category": "Fence & Cache Ops",
    "cls": 0,
    "opcode": 24,
    "selector": null,
    "layout": "cbo",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Zero full 64-byte cache line without fetching prior DRAM contents.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x18"
      },
      {
        "name": "base",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 74,
    "mnemonic": "DOM.SAVE",
    "profile": "BASE",
    "category": "System & Domains",
    "cls": 0,
    "opcode": 27,
    "selector": null,
    "layout": "domimg",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Byte-exact lazy state-domain save for BASE, LANE, or TILE.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x1b"
      },
      {
        "name": "base",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "domain",
        "start": 0,
        "width": 1,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 75,
    "mnemonic": "DOM.RESTORE",
    "profile": "BASE",
    "category": "System & Domains",
    "cls": 0,
    "opcode": 28,
    "selector": null,
    "layout": "domimg",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Byte-exact lazy state-domain restore for BASE, LANE, or TILE.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x1c"
      },
      {
        "name": "base",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "domain",
        "start": 0,
        "width": 1,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 76,
    "mnemonic": "DMA.QUIESCE",
    "profile": "TILE",
    "category": "Async DMA & Tickets",
    "cls": 0,
    "opcode": 25,
    "selector": null,
    "layout": "none",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Drain all active asynchronous TILE DMA transfers and verify completion.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x19"
      }
    ]
  },
  {
    "index": 77,
    "mnemonic": "TLOAD.2D",
    "profile": "TILE",
    "category": "Async DMA & Tickets",
    "cls": 3,
    "opcode": 28,
    "selector": null,
    "layout": "dma",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Asynchronous 1D/2D tile load via 128-bit descriptor d0-d7 at (rx, ry), incrementing barrier ticket b0-b7.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "local",
        "start": 36,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "wg",
        "start": 35,
        "width": 1,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "ticket",
        "start": 32,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x1c"
      },
      {
        "name": "tile",
        "start": 16,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "desc",
        "start": 11,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rx",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "ry",
        "start": 0,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 78,
    "mnemonic": "TSTORE.2D",
    "profile": "TILE",
    "category": "Async DMA & Tickets",
    "cls": 3,
    "opcode": 29,
    "selector": null,
    "layout": "dma",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Asynchronous 1D/2D tile store via 128-bit descriptor d0-d7 at (rx, ry), incrementing barrier ticket b0-b7.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "local",
        "start": 36,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "wg",
        "start": 35,
        "width": 1,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "ticket",
        "start": 32,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x1d"
      },
      {
        "name": "tile",
        "start": 16,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "desc",
        "start": 11,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rx",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "ry",
        "start": 0,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 79,
    "mnemonic": "BWAIT",
    "profile": "TILE",
    "category": "Async DMA & Tickets",
    "cls": 3,
    "opcode": 30,
    "selector": null,
    "layout": "wait",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Stall until barrier ticket b_ticket <= threshold, enabling double-buffered compute/DMA overlap.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "threshold",
        "start": 32,
        "width": 16,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x1e"
      },
      {
        "name": "ticket",
        "start": 16,
        "width": 3,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 80,
    "mnemonic": "DSET",
    "profile": "TILE",
    "category": "Async DMA & Tickets",
    "cls": 3,
    "opcode": 31,
    "selector": null,
    "layout": "dset",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Load 128-bit hardware descriptor d0-d7 from register pair (lo, hi).",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x1f"
      },
      {
        "name": "desc",
        "start": 16,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "lo",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "hi",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 81,
    "mnemonic": "TZERO",
    "profile": "TILE",
    "category": "Matrix & Format",
    "cls": 3,
    "opcode": 48,
    "selector": null,
    "layout": "td",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Zero 2D matrix accumulator tile register td (TLEN x TLEN bytes).",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x30"
      },
      {
        "name": "td",
        "start": 16,
        "width": 3,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 82,
    "mnemonic": "TMMA",
    "profile": "TILE",
    "category": "Matrix & Format",
    "cls": 3,
    "opcode": 49,
    "selector": null,
    "layout": "mma",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Dense 2D matrix multiply-accumulate into tile td using 6-bit indirect format FMT[5:0].",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "n_minus_one",
        "start": 38,
        "width": 6,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "m_minus_one",
        "start": 32,
        "width": 6,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x31"
      },
      {
        "name": "td",
        "start": 16,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 83,
    "mnemonic": "TMMA.MX",
    "profile": "TILE",
    "category": "Matrix & Format",
    "cls": 3,
    "opcode": 50,
    "selector": null,
    "layout": "mma4",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "OCP Microscaling (MXFP8/MXFP6/MXFP4/MXINT8) block-floating-point matrix multiply-accumulate.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "aux",
        "start": 44,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "n_minus_one",
        "start": 38,
        "width": 6,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "m_minus_one",
        "start": 32,
        "width": 6,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x32"
      },
      {
        "name": "td",
        "start": 16,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 84,
    "mnemonic": "TMMA.SP24",
    "profile": "TILE",
    "category": "Matrix & Format",
    "cls": 3,
    "opcode": 51,
    "selector": null,
    "layout": "mma4",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "2:4 structured-sparse matrix multiply-accumulate with compressed metadata register.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "aux",
        "start": 44,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "n_minus_one",
        "start": 38,
        "width": 6,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "m_minus_one",
        "start": 32,
        "width": 6,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x33"
      },
      {
        "name": "td",
        "start": 16,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 85,
    "mnemonic": "TCVT",
    "profile": "TILE",
    "category": "Matrix & Format",
    "cls": 3,
    "opcode": 52,
    "selector": null,
    "layout": "tcvt",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Convert and extract a row from tile ts into vector register vd across source/dest FMT[5:0].",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "row_hi",
        "start": 44,
        "width": 1,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "n_minus_one",
        "start": 38,
        "width": 6,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "src_fmt",
        "start": 32,
        "width": 6,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x34"
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "ts",
        "start": 11,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "row",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 86,
    "mnemonic": "TCVT.SR",
    "profile": "TILE",
    "category": "Matrix & Format",
    "cls": 3,
    "opcode": 53,
    "selector": null,
    "layout": "tcvt",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Stochastic-rounding tile-to-vector conversion using hardware PRNG state CSR_SR_STATE.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "row_hi",
        "start": 44,
        "width": 1,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "n_minus_one",
        "start": 38,
        "width": 6,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "src_fmt",
        "start": 32,
        "width": 6,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x35"
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "ts",
        "start": 11,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "row",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 87,
    "mnemonic": "IC.INV",
    "profile": "IC_RANGE",
    "category": "Cache Maintenance",
    "cls": 0,
    "opcode": 26,
    "selector": null,
    "layout": "icinv",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "IC_RANGE canonical instruction (IC.INV).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x1a"
      },
      {
        "name": "base",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "size",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 88,
    "mnemonic": "SETVL",
    "profile": "LANE",
    "category": "Vector ALU & Load",
    "cls": 1,
    "opcode": 32,
    "selector": null,
    "layout": "setvl",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Configure Vector-Length-Agnostic active lane count VL (up to hardware VLEN).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "01"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x20"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 4,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 89,
    "mnemonic": "PSET.LO",
    "profile": "LANE",
    "category": "Vector ALU & Load",
    "cls": 0,
    "opcode": 33,
    "selector": null,
    "layout": "pl",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Write low bits of predicate register from scalar register.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x21"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 90,
    "mnemonic": "VADD",
    "profile": "LANE",
    "category": "Vector ALU & Load",
    "cls": 0,
    "opcode": 32,
    "selector": 0,
    "layout": "vrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Vector-length-agnostic add across active lanes under FMT.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x20"
      },
      {
        "name": "vd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x0"
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 4,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 91,
    "mnemonic": "VSUB",
    "profile": "LANE",
    "category": "Vector ALU & Load",
    "cls": 0,
    "opcode": 32,
    "selector": 1,
    "layout": "vrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Vector-length-agnostic subtract across active lanes under FMT.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x20"
      },
      {
        "name": "vd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x1"
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 4,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 92,
    "mnemonic": "VMUL",
    "profile": "LANE",
    "category": "Vector ALU & Load",
    "cls": 0,
    "opcode": 32,
    "selector": 2,
    "layout": "vrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Vector-length-agnostic multiply across active lanes under FMT.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x20"
      },
      {
        "name": "vd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x2"
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 4,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 93,
    "mnemonic": "FADD.S",
    "profile": "LANE",
    "category": "Scalar FP (Lane 0)",
    "cls": 0,
    "opcode": 32,
    "selector": 3,
    "layout": "vrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "IEEE scalar floating-point add operating on lane 0 of vector registers v0-v31.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x20"
      },
      {
        "name": "vd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x3"
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 4,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 94,
    "mnemonic": "FSUB.S",
    "profile": "LANE",
    "category": "Scalar FP (Lane 0)",
    "cls": 0,
    "opcode": 32,
    "selector": 4,
    "layout": "vrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "IEEE scalar floating-point subtract operating on lane 0 of vector registers v0-v31.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x20"
      },
      {
        "name": "vd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x4"
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 4,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 95,
    "mnemonic": "FMUL.S",
    "profile": "LANE",
    "category": "Scalar FP (Lane 0)",
    "cls": 0,
    "opcode": 32,
    "selector": 5,
    "layout": "vrr",
    "width": 32,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "IEEE scalar floating-point multiply operating on lane 0 of vector registers v0-v31.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x20"
      },
      {
        "name": "vd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x5"
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 4,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 96,
    "mnemonic": "VFMA",
    "profile": "LANE",
    "category": "Vector ALU & Load",
    "cls": 3,
    "opcode": 32,
    "selector": null,
    "layout": "vext",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "64-bit EXT fused multiply-add across active vector lanes.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "vs3",
        "start": 32,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x20"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 97,
    "mnemonic": "VLD",
    "profile": "LANE",
    "category": "Vector ALU & Load",
    "cls": 3,
    "opcode": 33,
    "selector": null,
    "layout": "vld",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "64-bit EXT predicated vector load with stride/gather semantics.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x21"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 98,
    "mnemonic": "WAVE.BRANCH",
    "profile": "LANE",
    "category": "SIMT Wave & Reduction",
    "cls": 3,
    "opcode": 34,
    "selector": null,
    "layout": "wave",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Structured SIMT divergent branch pushing active mask onto hardware reconvergence stack.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "join",
        "start": 32,
        "width": 24,
        "kind": "operand",
        "signed": true
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x22"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "taken",
        "start": 0,
        "width": 16,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 99,
    "mnemonic": "WAVE.JOIN",
    "profile": "LANE",
    "category": "SIMT Wave & Reduction",
    "cls": 3,
    "opcode": 35,
    "selector": null,
    "layout": "none",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Structured SIMT reconvergence point popping hardware wave stack.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x23"
      }
    ]
  },
  {
    "index": 100,
    "mnemonic": "WAVE.REDUCE.ADD",
    "profile": "LANE",
    "category": "SIMT Wave & Reduction",
    "cls": 3,
    "opcode": 36,
    "selector": null,
    "layout": "red",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Cross-lane adjacent pairwise tree reduction sum.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x24"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 101,
    "mnemonic": "WAVE.REDUCE.OADD",
    "profile": "LANE",
    "category": "SIMT Wave & Reduction",
    "cls": 3,
    "opcode": 37,
    "selector": null,
    "layout": "red",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Ordered left-fold cross-lane floating-point reduction sum.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x25"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 102,
    "mnemonic": "WAVE.REDUCE.MIN",
    "profile": "LANE",
    "category": "SIMT Wave & Reduction",
    "cls": 3,
    "opcode": 39,
    "selector": null,
    "layout": "red",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Cross-lane SIMT wave reduction (MIN).",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x27"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 103,
    "mnemonic": "WAVE.REDUCE.MAX",
    "profile": "LANE",
    "category": "SIMT Wave & Reduction",
    "cls": 3,
    "opcode": 40,
    "selector": null,
    "layout": "red",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Cross-lane SIMT wave reduction (MAX).",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x28"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 104,
    "mnemonic": "WAVE.REDUCE.AND",
    "profile": "LANE",
    "category": "SIMT Wave & Reduction",
    "cls": 3,
    "opcode": 41,
    "selector": null,
    "layout": "red",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Cross-lane SIMT wave reduction (AND).",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x29"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 105,
    "mnemonic": "WAVE.REDUCE.OR",
    "profile": "LANE",
    "category": "SIMT Wave & Reduction",
    "cls": 3,
    "opcode": 42,
    "selector": null,
    "layout": "red",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Cross-lane SIMT wave reduction (OR).",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x2a"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 106,
    "mnemonic": "WAVE.SHFL",
    "profile": "LANE",
    "category": "SIMT Wave & Reduction",
    "cls": 3,
    "opcode": 38,
    "selector": null,
    "layout": "shuffle",
    "width": 64,
    "ratified": true,
    "status": "v1.0-RATIFIED",
    "summary": "Cross-lane register shuffle within a SIMT wave/subgroup.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "mode",
        "start": 32,
        "width": 2,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x26"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 107,
    "mnemonic": "TEX.SAMPLE",
    "profile": "GFX_PROVISIONAL",
    "category": "Graphics & Ray",
    "cls": 3,
    "opcode": 44,
    "selector": null,
    "layout": "tex",
    "width": 64,
    "ratified": false,
    "status": "v1.1-PROVISIONAL",
    "summary": "Provisional GFX filtered texture sample returning via asynchronous ticket.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "ticket",
        "start": 32,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x2c"
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "desc",
        "start": 11,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 108,
    "mnemonic": "BARY.INTERP",
    "profile": "GFX_PROVISIONAL",
    "category": "Graphics & Ray",
    "cls": 3,
    "opcode": 45,
    "selector": null,
    "layout": "vpred",
    "width": 64,
    "ratified": false,
    "status": "v1.1-PROVISIONAL",
    "summary": "Provisional GFX barycentric attribute interpolation.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x2d"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 109,
    "mnemonic": "RAY.AABB",
    "profile": "GFX_PROVISIONAL",
    "category": "Graphics & Ray",
    "cls": 3,
    "opcode": 46,
    "selector": null,
    "layout": "raybox",
    "width": 64,
    "ratified": false,
    "status": "v1.1-PROVISIONAL",
    "summary": "Provisional GFX hardware ray-vs-AABB bounding volume intersection.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "rs1",
        "start": 32,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x2e"
      },
      {
        "name": "pd",
        "start": 16,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 110,
    "mnemonic": "RAY.TRI",
    "profile": "GFX_PROVISIONAL",
    "category": "Graphics & Ray",
    "cls": 3,
    "opcode": 47,
    "selector": null,
    "layout": "raytri",
    "width": 64,
    "ratified": false,
    "status": "v1.1-PROVISIONAL",
    "summary": "Provisional GFX hardware ray-vs-triangle Möller–Trumbore intersection.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "rs1",
        "start": 32,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x2f"
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 111,
    "mnemonic": "MADD",
    "profile": "BASE_PERF",
    "category": "Scalar Perf ALU",
    "cls": 0,
    "opcode": 56,
    "selector": 0,
    "layout": "mac",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) 64-bit integer multiply-add: rd = rs1 * rs2 + rs3.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x38"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs3",
        "start": 4,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 0,
        "width": 4,
        "kind": "selector",
        "value": "0x0"
      }
    ]
  },
  {
    "index": 112,
    "mnemonic": "MSUB",
    "profile": "BASE_PERF",
    "category": "Scalar Perf ALU",
    "cls": 0,
    "opcode": 56,
    "selector": 1,
    "layout": "mac",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) 64-bit integer multiply-subtract: rd = rs3 - rs1 * rs2.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x38"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs3",
        "start": 4,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 0,
        "width": 4,
        "kind": "selector",
        "value": "0x1"
      }
    ]
  },
  {
    "index": 113,
    "mnemonic": "CLMUL",
    "profile": "BASE_PERF",
    "category": "Scalar Perf ALU",
    "cls": 0,
    "opcode": 56,
    "selector": 2,
    "layout": "clmul",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) carry-less multiply low (CRC / AES-GCM / polynomial arithmetic).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x38"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 0,
        "width": 4,
        "kind": "selector",
        "value": "0x2"
      }
    ]
  },
  {
    "index": 114,
    "mnemonic": "CLMULH",
    "profile": "BASE_PERF",
    "category": "Scalar Perf ALU",
    "cls": 0,
    "opcode": 56,
    "selector": 3,
    "layout": "clmul",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) carry-less multiply high.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x38"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 0,
        "width": 4,
        "kind": "selector",
        "value": "0x3"
      }
    ]
  },
  {
    "index": 115,
    "mnemonic": "CSINC",
    "profile": "BASE_PERF",
    "category": "Scalar Perf ALU",
    "cls": 0,
    "opcode": 57,
    "selector": 0,
    "layout": "csinc",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) conditional select-increment: rd = ps ? rs1 : rs2 + 1.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x39"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x0"
      },
      {
        "name": "ps",
        "start": 0,
        "width": 3,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 116,
    "mnemonic": "MIN",
    "profile": "BASE_PERF",
    "category": "Scalar Perf ALU",
    "cls": 0,
    "opcode": 57,
    "selector": 1,
    "layout": "minmax",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) single-cycle integer MIN operation.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x39"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x1"
      }
    ]
  },
  {
    "index": 117,
    "mnemonic": "MAX",
    "profile": "BASE_PERF",
    "category": "Scalar Perf ALU",
    "cls": 0,
    "opcode": 57,
    "selector": 2,
    "layout": "minmax",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) single-cycle integer MAX operation.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x39"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x2"
      }
    ]
  },
  {
    "index": 118,
    "mnemonic": "MINU",
    "profile": "BASE_PERF",
    "category": "Scalar Perf ALU",
    "cls": 0,
    "opcode": 57,
    "selector": 3,
    "layout": "minmax",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) single-cycle integer MINU operation.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x39"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x3"
      }
    ]
  },
  {
    "index": 119,
    "mnemonic": "MAXU",
    "profile": "BASE_PERF",
    "category": "Scalar Perf ALU",
    "cls": 0,
    "opcode": 57,
    "selector": 4,
    "layout": "minmax",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) single-cycle integer MAXU operation.",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x39"
      },
      {
        "name": "rd",
        "start": 19,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x4"
      }
    ]
  },
  {
    "index": 120,
    "mnemonic": "CMP.EQ.AND",
    "profile": "BASE_PERF",
    "category": "Predicated Compare",
    "cls": 0,
    "opcode": 58,
    "selector": 0,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) predicate-combining compare: pd = pd & (rs1 EQ rs2).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3a"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x0"
      }
    ]
  },
  {
    "index": 121,
    "mnemonic": "CMP.NE.AND",
    "profile": "BASE_PERF",
    "category": "Predicated Compare",
    "cls": 0,
    "opcode": 58,
    "selector": 1,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) predicate-combining compare: pd = pd & (rs1 NE rs2).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3a"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x1"
      }
    ]
  },
  {
    "index": 122,
    "mnemonic": "CMP.LT.AND",
    "profile": "BASE_PERF",
    "category": "Predicated Compare",
    "cls": 0,
    "opcode": 58,
    "selector": 2,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) predicate-combining compare: pd = pd & (rs1 LT rs2).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3a"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x2"
      }
    ]
  },
  {
    "index": 123,
    "mnemonic": "CMP.LE.AND",
    "profile": "BASE_PERF",
    "category": "Predicated Compare",
    "cls": 0,
    "opcode": 58,
    "selector": 3,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) predicate-combining compare: pd = pd & (rs1 LE rs2).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3a"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x3"
      }
    ]
  },
  {
    "index": 124,
    "mnemonic": "CMP.LTU.AND",
    "profile": "BASE_PERF",
    "category": "Predicated Compare",
    "cls": 0,
    "opcode": 58,
    "selector": 4,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) predicate-combining compare: pd = pd & (rs1 LTU rs2).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3a"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x4"
      }
    ]
  },
  {
    "index": 125,
    "mnemonic": "CMP.LEU.AND",
    "profile": "BASE_PERF",
    "category": "Predicated Compare",
    "cls": 0,
    "opcode": 58,
    "selector": 5,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) predicate-combining compare: pd = pd & (rs1 LEU rs2).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3a"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x5"
      }
    ]
  },
  {
    "index": 126,
    "mnemonic": "CMP.EQ.OR",
    "profile": "BASE_PERF",
    "category": "Predicated Compare",
    "cls": 0,
    "opcode": 58,
    "selector": 8,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) predicate-combining compare: pd = pd | (rs1 EQ rs2).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3a"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x8"
      }
    ]
  },
  {
    "index": 127,
    "mnemonic": "CMP.NE.OR",
    "profile": "BASE_PERF",
    "category": "Predicated Compare",
    "cls": 0,
    "opcode": 58,
    "selector": 9,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) predicate-combining compare: pd = pd | (rs1 NE rs2).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3a"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0x9"
      }
    ]
  },
  {
    "index": 128,
    "mnemonic": "CMP.LT.OR",
    "profile": "BASE_PERF",
    "category": "Predicated Compare",
    "cls": 0,
    "opcode": 58,
    "selector": 10,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) predicate-combining compare: pd = pd | (rs1 LT rs2).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3a"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0xa"
      }
    ]
  },
  {
    "index": 129,
    "mnemonic": "CMP.LE.OR",
    "profile": "BASE_PERF",
    "category": "Predicated Compare",
    "cls": 0,
    "opcode": 58,
    "selector": 11,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) predicate-combining compare: pd = pd | (rs1 LE rs2).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3a"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0xb"
      }
    ]
  },
  {
    "index": 130,
    "mnemonic": "CMP.LTU.OR",
    "profile": "BASE_PERF",
    "category": "Predicated Compare",
    "cls": 0,
    "opcode": 58,
    "selector": 12,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) predicate-combining compare: pd = pd | (rs1 LTU rs2).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3a"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0xc"
      }
    ]
  },
  {
    "index": 131,
    "mnemonic": "CMP.LEU.OR",
    "profile": "BASE_PERF",
    "category": "Predicated Compare",
    "cls": 0,
    "opcode": 58,
    "selector": 13,
    "layout": "cmp",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) predicate-combining compare: pd = pd | (rs1 LEU rs2).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "00"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3a"
      },
      {
        "name": "pd",
        "start": 19,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 14,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs2",
        "start": 9,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 4,
        "width": 5,
        "kind": "selector",
        "value": "0xd"
      }
    ]
  },
  {
    "index": 132,
    "mnemonic": "LDP.D",
    "profile": "BASE_PERF",
    "category": "Pair Load/Store",
    "cls": 2,
    "opcode": 56,
    "selector": 0,
    "layout": "pair",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) predicated 64-bit register-pair load (aligned even pair).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x38"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 20,
        "width": 1,
        "kind": "selector",
        "value": "0x0"
      },
      {
        "name": "n",
        "start": 16,
        "width": 4,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "offset",
        "start": 0,
        "width": 11,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 133,
    "mnemonic": "STP.D",
    "profile": "BASE_PERF",
    "category": "Pair Load/Store",
    "cls": 2,
    "opcode": 56,
    "selector": 1,
    "layout": "pair",
    "width": 32,
    "ratified": true,
    "status": "v1.2-RATIFIED",
    "summary": "Ratified v1.2 (BASE_PERF) predicated 64-bit register-pair store (aligned even pair).",
    "fields": [
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "10"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x38"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "sel",
        "start": 20,
        "width": 1,
        "kind": "selector",
        "value": "0x1"
      },
      {
        "name": "n",
        "start": 16,
        "width": 4,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "base",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "offset",
        "start": 0,
        "width": 11,
        "kind": "operand",
        "signed": true
      }
    ]
  },
  {
    "index": 134,
    "mnemonic": "WAVE.BALLOT",
    "profile": "LANE_COMPUTE",
    "category": "SIMT Wave & Reduction",
    "cls": 3,
    "opcode": 59,
    "selector": 5,
    "layout": "waveballot",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE subgroup ballot collecting per-lane predicate bits across active SIMT lanes into a bitmask.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0x5"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 135,
    "mnemonic": "VPOPCNT_LT",
    "profile": "LANE_COMPUTE",
    "category": "Vector Compute & Math",
    "cls": 3,
    "opcode": 59,
    "selector": 6,
    "layout": "vpopcntlt",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE exclusive prefix population count of active lanes below each lane index (for stream compaction).",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0x6"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "rs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 136,
    "mnemonic": "WAVE.SCAN.ADD",
    "profile": "LANE_COMPUTE",
    "category": "SIMT Wave & Reduction",
    "cls": 3,
    "opcode": 59,
    "selector": 7,
    "layout": "wavescan",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE cross-lane subgroup prefix-sum scan across active SIMT lanes.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0x7"
      },
      {
        "name": "excl",
        "start": 32,
        "width": 1,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 137,
    "mnemonic": "WAVE.MATCH",
    "profile": "LANE_COMPUTE",
    "category": "SIMT Wave & Reduction",
    "cls": 3,
    "opcode": 59,
    "selector": 8,
    "layout": "wavematch",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE subgroup value-match mask returning lanes with equal operand values.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0x8"
      },
      {
        "name": "mode",
        "start": 32,
        "width": 2,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 138,
    "mnemonic": "VBDEP",
    "profile": "LANE_COMPUTE",
    "category": "Vector Compute & Math",
    "cls": 3,
    "opcode": 59,
    "selector": 9,
    "layout": "vbdep",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE per-lane parallel bit deposit under lane mask.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0x9"
      },
      {
        "name": "mode",
        "start": 37,
        "width": 2,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs3",
        "start": 32,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 139,
    "mnemonic": "VMIN",
    "profile": "LANE_COMPUTE",
    "category": "Vector Compute & Math",
    "cls": 3,
    "opcode": 59,
    "selector": 10,
    "layout": "esc_vbin",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE per-lane vector minimum across active SIMT lanes.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0xa"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 140,
    "mnemonic": "VMAX",
    "profile": "LANE_COMPUTE",
    "category": "Vector Compute & Math",
    "cls": 3,
    "opcode": 59,
    "selector": 11,
    "layout": "esc_vbin",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE per-lane vector maximum across active SIMT lanes.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0xb"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 141,
    "mnemonic": "VCMP.EQ",
    "profile": "LANE_COMPUTE",
    "category": "Vector Compare & Select",
    "cls": 3,
    "opcode": 59,
    "selector": 12,
    "layout": "esc_vcmp",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE per-lane equality comparison producing vector/predicate mask.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0xc"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "pd",
        "start": 16,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 142,
    "mnemonic": "VCMP.NE",
    "profile": "LANE_COMPUTE",
    "category": "Vector Compare & Select",
    "cls": 3,
    "opcode": 59,
    "selector": 13,
    "layout": "esc_vcmp",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE per-lane inequality comparison producing vector/predicate mask.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0xd"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "pd",
        "start": 16,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 143,
    "mnemonic": "VCMP.LT",
    "profile": "LANE_COMPUTE",
    "category": "Vector Compare & Select",
    "cls": 3,
    "opcode": 59,
    "selector": 14,
    "layout": "esc_vcmp",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE per-lane less-than comparison producing vector/predicate mask.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0xe"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "pd",
        "start": 16,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 144,
    "mnemonic": "VCMP.LE",
    "profile": "LANE_COMPUTE",
    "category": "Vector Compare & Select",
    "cls": 3,
    "opcode": 59,
    "selector": 15,
    "layout": "esc_vcmp",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE per-lane less-or-equal comparison producing vector/predicate mask.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0xf"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "pd",
        "start": 16,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 145,
    "mnemonic": "VSEL",
    "profile": "LANE_COMPUTE",
    "category": "Vector Compare & Select",
    "cls": 3,
    "opcode": 59,
    "selector": 16,
    "layout": "esc_vbin",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE per-lane predicated vector select.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0x10"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 146,
    "mnemonic": "VAND",
    "profile": "LANE_COMPUTE",
    "category": "Vector Compute & Math",
    "cls": 3,
    "opcode": 59,
    "selector": 17,
    "layout": "esc_vbin",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE per-lane bitwise AND across active lanes.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0x11"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 147,
    "mnemonic": "VOR",
    "profile": "LANE_COMPUTE",
    "category": "Vector Compute & Math",
    "cls": 3,
    "opcode": 59,
    "selector": 18,
    "layout": "esc_vbin",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE per-lane bitwise OR across active lanes.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0x12"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 148,
    "mnemonic": "VXOR",
    "profile": "LANE_COMPUTE",
    "category": "Vector Compute & Math",
    "cls": 3,
    "opcode": 59,
    "selector": 19,
    "layout": "esc_vbin",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE per-lane bitwise XOR across active lanes.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0x13"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 149,
    "mnemonic": "WAVE.SHFL.ROT",
    "profile": "LANE_COMPUTE",
    "category": "SIMT Wave & Reduction",
    "cls": 3,
    "opcode": 59,
    "selector": 20,
    "layout": "esc_shfl_rot",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE subgroup rotational cross-lane shuffle.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0x14"
      },
      {
        "name": "delta",
        "start": 38,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "cluster_size",
        "start": 32,
        "width": 6,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 150,
    "mnemonic": "VRSQRT",
    "profile": "LANE_COMPUTE",
    "category": "Vector Compute & Math",
    "cls": 3,
    "opcode": 59,
    "selector": 21,
    "layout": "esc_vunary",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE per-lane reciprocal square root approximation (1/sqrt(x)).",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0x15"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 151,
    "mnemonic": "VEXP2",
    "profile": "LANE_COMPUTE",
    "category": "Vector Compute & Math",
    "cls": 3,
    "opcode": 59,
    "selector": 22,
    "layout": "esc_vunary",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE per-lane base-2 exponential approximation (2^x).",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0x16"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 152,
    "mnemonic": "VLOG2",
    "profile": "LANE_COMPUTE",
    "category": "Vector Compute & Math",
    "cls": 3,
    "opcode": 59,
    "selector": 23,
    "layout": "esc_vunary",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE per-lane base-2 logarithm approximation (log2(x)).",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0x17"
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 153,
    "mnemonic": "VLD.D",
    "profile": "LANE_COMPUTE",
    "category": "Vector Memory & Atomics",
    "cls": 3,
    "opcode": 59,
    "selector": 24,
    "layout": "esc_vld_d",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE predicated 64-bit vector lane load.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0x18"
      },
      {
        "name": "desc",
        "start": 37,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 154,
    "mnemonic": "VST.D",
    "profile": "LANE_COMPUTE",
    "category": "Vector Memory & Atomics",
    "cls": 3,
    "opcode": 59,
    "selector": 25,
    "layout": "esc_vst_d",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE predicated 64-bit vector lane store.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0x19"
      },
      {
        "name": "desc",
        "start": 37,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs3",
        "start": 32,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  },
  {
    "index": 155,
    "mnemonic": "VAMO.D",
    "profile": "LANE_COMPUTE",
    "category": "Vector Memory & Atomics",
    "cls": 3,
    "opcode": 59,
    "selector": 26,
    "layout": "esc_vamo_d",
    "width": 64,
    "ratified": false,
    "status": "EXT-DRAFT",
    "summary": "LANE_COMPUTE scoped 64-bit vector atomic read-modify-write.",
    "fields": [
      {
        "name": "ext_tag",
        "start": 62,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "sel",
        "start": 56,
        "width": 6,
        "kind": "selector",
        "value": "0x1a"
      },
      {
        "name": "amo_op",
        "start": 40,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "desc",
        "start": 37,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs3",
        "start": 32,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "class",
        "start": 30,
        "width": 2,
        "kind": "fixed",
        "value": "11"
      },
      {
        "name": "opcode",
        "start": 24,
        "width": 6,
        "kind": "fixed",
        "value": "0x3b"
      },
      {
        "name": "ps",
        "start": 21,
        "width": 3,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vd",
        "start": 16,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs1",
        "start": 11,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "vs2",
        "start": 6,
        "width": 5,
        "kind": "operand",
        "signed": false
      },
      {
        "name": "fmt",
        "start": 0,
        "width": 6,
        "kind": "operand",
        "signed": false
      }
    ]
  }
];
export const FMT_REGISTRY: string[] = [
  "FP64",
  "FP32",
  "FP16",
  "BF16",
  "INT64",
  "INT32",
  "INT16",
  "INT8",
  "UINT64",
  "UINT32",
  "UINT16",
  "UINT8",
  "FP8_E4M3",
  "FP8_E5M2",
  "RFSA",
  "RFSA",
  "MXFP8_E4M3",
  "MXFP8_E5M2",
  "MXFP6_E3M2",
  "MXFP6_E2M3",
  "MXFP4_E2M1",
  "MXINT8",
  "RFSA",
  "RFSA",
  "UNORM8",
  "SNORM8",
  "UNORM16",
  "SNORM16",
  "RGB10A2",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA",
  "RFSA"
];
export const SYS_INFO_QUERIES: Record<string, number> = {
  "ABI_VERSION": 0,
  "PROFILE_BITS": 1,
  "VLEN": 2,
  "TLEN": 3,
  "CACHE_LINE_BYTES": 4,
  "WG_SRAM_BYTES": 5,
  "PREFERRED_TILE_ALIGNMENT_BYTES": 6,
  "FMT_MASK": 7,
  "VENDOR_ID": 8,
  "WAVE_STACK_DEPTH": 9,
  "XSAVE_LANE_BYTES": 10,
  "XSAVE_TILE_BYTES": 11,
  "XSAVE_BASE_BYTES": 12,
  "ESCAPE_BITS": 13,
  "FEATURE2": 14
};
export const CSR_LIST: Record<string, { address: number; bits?: Record<string, number> }> = {
  "MCTL": {
    "address": 256,
    "bits": {
      "TSO": 0,
      "TBI": 1,
      "CBO_INV_UPGRADE": 2
    }
  },
  "CSR_TRAP_PC": {
    "address": 257
  },
  "CSR_TRAP_PMASK": {
    "address": 258
  },
  "CSR_TRAP_INST": {
    "address": 259
  },
  "CSR_TRAP_META": {
    "address": 260
  },
  "CSR_TRAP_ADDR": {
    "address": 261
  },
  "CSR_TRAP_STATUS": {
    "address": 262
  },
  "MSTATUS": {
    "address": 263
  },
  "STVEC": {
    "address": 264
  },
  "CSR_SR_STATE": {
    "address": 265
  },
  "CSR_DMA_FAULT_SELECT": {
    "address": 266
  },
  "CSR_DMA_FAULT_ADDR": {
    "address": 267
  },
  "CSR_DMA_FAULT_CAUSE": {
    "address": 268
  },
  "CSR_DMA_FAULT_ACK": {
    "address": 269
  },
  "CSR_HART_ID": {
    "address": 270
  },
  "CSR_SCOUNTEREN": {
    "address": 271,
    "bits": {
      "CY": 0,
      "TM": 1,
      "IR": 2
    }
  },
  "CSR_PRED": {
    "address": 272
  },
  "CSR_MCYCLE": {
    "address": 2816
  },
  "CSR_TIME": {
    "address": 2817
  },
  "CSR_MINSTRET": {
    "address": 2818
  }
};
export const DESCRIPTOR_LAYOUT: Record<string, [number, number]> = {
  "base": [
    0,
    64
  ],
  "fmt": [
    64,
    6
  ],
  "dim": [
    70,
    2
  ],
  "mem_policy": [
    72,
    3
  ],
  "oob": [
    75,
    3
  ],
  "width_minus_one": [
    78,
    16
  ],
  "height_minus_one": [
    94,
    16
  ],
  "stride_minus_one": [
    110,
    18
  ]
};
export const PDK_PROFILES: PdkProfile[] = [
  {
    "id": "gf180-5v",
    "vendor": "GlobalFoundries",
    "pdk": "gf180mcuD",
    "scl": "gf180mcu_fd_sc_mcu7t5v0",
    "nodeNm": 180,
    "coreVoltageV": 5,
    "ioVoltageV": 5,
    "tracks": 7,
    "description": "GlobalFoundries 180nm MCU (gf180mcuD) 5.0V 7-track foundry standard cells",
    "drc": "magic+klayout",
    "lvs": "netgen",
    "caveat": "Open-source gf180mcuD macro flow (5V 7T); tapeout requires foundry signoff checks and top-level padring.",
    "inSweep": false
  },
  {
    "id": "gf180-5v-9t",
    "vendor": "GlobalFoundries",
    "pdk": "gf180mcuD",
    "scl": "gf180mcu_fd_sc_mcu9t5v0",
    "nodeNm": 180,
    "coreVoltageV": 5,
    "ioVoltageV": 5,
    "tracks": 9,
    "description": "GlobalFoundries 180nm MCU (gf180mcuD) 5.0V 9-track foundry standard cells",
    "drc": "magic+klayout",
    "lvs": "netgen",
    "caveat": "Open-source gf180mcuD macro flow (5V 9T); tapeout requires foundry signoff checks and top-level padring.",
    "inSweep": false
  },
  {
    "id": "gf180-3v3",
    "vendor": "GlobalFoundries / Avalon",
    "pdk": "gf180mcuD",
    "scl": "gf180mcu_as_sc_mcu7t3v3",
    "nodeNm": 180,
    "coreVoltageV": 3.3,
    "ioVoltageV": 3.3,
    "tracks": 7,
    "description": "GlobalFoundries 180nm MCU (gf180mcuD) Avalon 3.3V 7-track standard cells",
    "drc": "magic+klayout",
    "lvs": "netgen",
    "caveat": "Avalon 3.3V 7T macro flow on gf180mcuD (tt_025C_3v30/ss_125C_3v00/ff_n40C_3v60). Future 3.3V chip integration: pass --pad gf180mcu_ocd_io (split core vdd/vss vs IO dvdd/dvss); note gf180mcu_ocd_ip_sram Verilog models still carry unrevised gf180mcu_fd_ip_sram timing.",
    "inSweep": true
  },
  {
    "id": "sg13g2",
    "vendor": "IHP Microelectronics",
    "pdk": "ihp-sg13g2",
    "scl": "sg13g2_stdcell",
    "nodeNm": 130,
    "coreVoltageV": 1.2,
    "ioVoltageV": 1.2,
    "tracks": 9,
    "description": "IHP Microelectronics 130nm BiCMOS (ihp-sg13g2) 1.2V standard cells (7-metal stack)",
    "drc": "klayout",
    "lvs": "netgen",
    "caveat": "Open-source IHP SG13G2 macro flow (KLayout streamout/DRC; stock sg13g2_stdcell).",
    "inSweep": true
  },
  {
    "id": "sg13cmos5l",
    "vendor": "IHP Microelectronics",
    "pdk": "ihp-sg13cmos5l",
    "scl": "sg13cmos5l_stdcell",
    "nodeNm": 130,
    "coreVoltageV": 1.2,
    "ioVoltageV": 1.2,
    "tracks": 9,
    "description": "IHP Microelectronics 130nm CMOS 5-metal (ihp-sg13cmos5l, M1-M4-TM1) 1.2V standard cells",
    "drc": "klayout",
    "lvs": "klayout",
    "caveat": "Open-source IHP SG13CMOS5L 5-metal macro flow (KLayout streamout/DRC; no Magic CMOS5L support).",
    "inSweep": true
  },
  {
    "id": "ics55",
    "vendor": "ICsprout",
    "pdk": "ics55",
    "scl": "ICsprout55_SC9T_BASIC_SVT",
    "nodeNm": 55,
    "coreVoltageV": 1.2,
    "ioVoltageV": 2.5,
    "tracks": 9,
    "description": "ICsprout 55nm LLULP 1P6M (ics55 v2, digital-only, 1.2V core / 2.5V IO) SVT 9-track standard cells",
    "drc": "klayout (ics55_klayout_drc / sak-drc -k)",
    "lvs": "klayout digital-only (sak-lvs -k)",
    "caveat": "PREVIEW PDK DISCLAIMER: ics55 (55LLULP 1P6M v2, 1.2V core / 2.5V IO, digital-only) is an education/research preview PDK; neither KLayout DRC (ics55_klayout_drc / sak-drc -k) nor digital-only KLayout LVS (sak-lvs -k) is foundry sign-off. No SPICE models, extraction rules, or Magic setup exist.",
    "inSweep": true
  },
  {
    "id": "ics55-hvt",
    "vendor": "ICsprout",
    "pdk": "ics55",
    "scl": "ICsprout55_SC9T_BASIC_HVT",
    "nodeNm": 55,
    "coreVoltageV": 1.2,
    "ioVoltageV": 2.5,
    "tracks": 9,
    "description": "ICsprout 55nm LLULP 1P6M (ics55 v2, digital-only) HVT 9-track standard cells",
    "drc": "klayout (ics55_klayout_drc / sak-drc -k)",
    "lvs": "klayout digital-only (sak-lvs -k)",
    "caveat": "PREVIEW PDK DISCLAIMER: ics55 (55LLULP 1P6M v2, 1.2V core / 2.5V IO, digital-only) is an education/research preview PDK; neither KLayout DRC (ics55_klayout_drc / sak-drc -k) nor digital-only KLayout LVS (sak-lvs -k) is foundry sign-off. No SPICE models, extraction rules, or Magic setup exist.",
    "inSweep": false
  },
  {
    "id": "ics55-lvt",
    "vendor": "ICsprout",
    "pdk": "ics55",
    "scl": "ICsprout55_SC9T_BASIC_LVT",
    "nodeNm": 55,
    "coreVoltageV": 1.2,
    "ioVoltageV": 2.5,
    "tracks": 9,
    "description": "ICsprout 55nm LLULP 1P6M (ics55 v2, digital-only) LVT 9-track standard cells",
    "drc": "klayout (ics55_klayout_drc / sak-drc -k)",
    "lvs": "klayout digital-only (sak-lvs -k)",
    "caveat": "PREVIEW PDK DISCLAIMER: ics55 (55LLULP 1P6M v2, 1.2V core / 2.5V IO, digital-only) is an education/research preview PDK; neither KLayout DRC (ics55_klayout_drc / sak-drc -k) nor digital-only KLayout LVS (sak-lvs -k) is foundry sign-off. No SPICE models, extraction rules, or Magic setup exist.",
    "inSweep": false
  }
];
