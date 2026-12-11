/**
 * Filter compatibility extracted from "QUOTATION from LEFONG FILTER.pdf" (8 pages).
 *
 * Pages 1–2: brand, model, engine and air filter for 23 machines.
 * Pages 3–4: hydraulic, oil, fuel and fuel-water-separator filters, same 23 rows.
 * Pages 5–6: a second fuel-water-separator column, suction, pilot and a second hydraulic column.
 * Pages 7–8: two cabin filter columns and a breather filter.
 *
 * Every part number below is copied from the PDF. Blank cells are left out — nothing is filled in.
 * Unit prices from the PDF are supplier-confidential and are deliberately NOT stored in the
 * public site bundle. They belong in the private admin database.
 */
import type { BrandId } from '../../brands/data/brands'

export type FilterCategoryId =
  | 'air'
  | 'hydraulic'
  | 'oil'
  | 'fuel'
  | 'fuel-water-separator'
  | 'suction'
  | 'pilot'
  | 'cabin'
  | 'breather'

export interface MachineFilterRecord {
  /** Row number ("NO.") in the supplier PDF */
  sourceRow: number
  brand: BrandId
  model: string
  /** Model exactly as typed in the PDF, when it differs from the display model */
  sourceModel?: string
  engine?: string
  filters: Partial<Record<FilterCategoryId, string[]>>
  /** Data-quality note for the admin to confirm */
  note?: string
}

const SK_BRAND_NOTE =
  'Brand cell is blank in the supplier sheet (row sits between SUMITOMO and KOBELCO). Listed under Kobelco by SK-series model naming — please confirm.'

export const LEFONG_SOURCE = {
  supplier: 'Lefong Filter',
  document: 'QUOTATION from LEFONG FILTER.pdf',
  pages: 8,
}

export const machineFilters: MachineFilterRecord[] = [
  {
    sourceRow: 1, brand: 'komatsu', model: 'PC120-8', engine: '4D95',
    filters: {
      air: ['FK-4008AB'], hydraulic: ['FY-5279'], oil: ['FJ-3022'], fuel: ['FC-2129'],
      'fuel-water-separator': ['FU-1057', 'FUS-1030'], suction: ['FY-5011'], pilot: ['FY-5050'],
      cabin: ['FT-6808', 'FT-6812S'], breather: ['FY-5268'],
    },
  },
  {
    sourceRow: 2, brand: 'komatsu', model: 'PC200-8', engine: '6D107',
    filters: {
      air: ['FK-4004AB'], hydraulic: ['FY-5007'], oil: ['FJ-3011'], fuel: ['FC-2077'],
      'fuel-water-separator': ['FU-1009', 'FUS-1029'], suction: ['FY-5019'], pilot: ['FY-5050'],
      cabin: ['FT-6808', 'FT-6812S'], breather: ['FY-5268'],
    },
  },
  {
    sourceRow: 3, brand: 'komatsu', model: 'PC200-8 HYBRID', engine: '4D107',
    filters: {
      air: ['FK-4004AB'], hydraulic: ['FY-5007'], oil: ['FJ-3036'], fuel: ['FC-2077'],
      'fuel-water-separator': ['FU-1009'], suction: ['FY-5019'], pilot: ['FY-5050'],
    },
  },
  {
    sourceRow: 4, brand: 'komatsu', model: 'PC30-7', engine: '3D84N',
    filters: {
      air: ['FK-4114AB'], hydraulic: ['FY-5119'], oil: ['FJ-3079'], fuel: ['FC-2043'],
      'fuel-water-separator': ['FCO-2034'],
    },
  },
  {
    sourceRow: 5, brand: 'cat', model: '303CR',
    filters: {
      air: ['FK-4116AB'], hydraulic: ['FY-5078'], oil: ['FJ-3079'],
      'fuel-water-separator': ['FU-1102'], suction: ['FY-5143-1'],
    },
  },
  {
    sourceRow: 6, brand: 'cat', model: '312B',
    filters: {
      air: ['FK-4010AB'], hydraulic: ['FY-5028', 'FH-7003'], oil: ['FJ-3025'], fuel: ['FC-2013'],
      'fuel-water-separator': ['FU-1006'], suction: ['FY-5079'], pilot: ['FH-7009'],
    },
  },
  {
    sourceRow: 7, brand: 'cat', model: '312D',
    filters: {
      air: ['FK-4010AB'], hydraulic: ['FY-5028', 'FH-7003'], oil: ['FJ-3025'], fuel: ['FC-2013'],
      'fuel-water-separator': ['FU-1006'], suction: ['FY-5079'], pilot: ['FH-7009'],
    },
  },
  {
    sourceRow: 8, brand: 'cat', model: '312D2',
    filters: {
      air: ['FK-4010AB'], hydraulic: ['FY-5208-1', 'FH-7003'], oil: ['FJO-3203'], fuel: ['FC-2047'],
      'fuel-water-separator': ['FU-1076'], suction: ['FY-5079'], pilot: ['FH-7009'],
    },
  },
  {
    sourceRow: 9, brand: 'cat', model: '320D',
    filters: {
      air: ['FK-4013AB'], hydraulic: ['FY-5028', 'FH-7003'], oil: ['FJ-3025'], fuel: ['FC-2013'],
      'fuel-water-separator': ['FU-1006'], suction: ['FY-5023'], pilot: ['FH-7009'],
    },
  },
  {
    sourceRow: 10, brand: 'cat', model: '320D2',
    filters: {
      air: ['FK-4207AB'], hydraulic: ['FY-5028', 'FH-7003'], oil: ['FJO-3203'], fuel: ['FC-2047'],
      'fuel-water-separator': ['FU-1076'], suction: ['FY-5023'], pilot: ['FH-7009'],
    },
  },
  {
    sourceRow: 11, brand: 'doosan', model: 'DX225',
    filters: {
      air: ['FK-4004AB'], hydraulic: ['FY-5348'], oil: ['FJ-3217'], fuel: ['FC-2087'],
      'fuel-water-separator': ['FU-1099', 'FU-1107'], suction: ['FY-5018'], pilot: ['FY-5260'],
      cabin: ['FT-6858P', 'FT-6915P'], breather: ['FK-4240'],
    },
  },
  {
    sourceRow: 12, brand: 'volvo', model: 'EC210B', engine: 'D6E',
    filters: {
      air: ['FK-4015AB'], hydraulic: ['FY-5037', 'FH-7004'], oil: ['FJO-3131'], fuel: ['FCO-2064'],
      'fuel-water-separator': ['FC-2101', 'FU-1007'], suction: ['FY-5053'], pilot: ['FY-5050'],
      cabin: ['FT-6805P', 'FT-6806P'], breather: ['FT-6849'],
    },
  },
  {
    sourceRow: 13, brand: 'sumitomo', model: 'SH210-5',
    filters: {
      air: ['FK-4014AB'], hydraulic: ['FY-5245-1', 'FH-7003'], oil: ['FJ-3001'], fuel: ['FC-2049'],
      'fuel-water-separator': ['FC-2050'], suction: ['FY-5055'], pilot: ['FH-7009'],
      cabin: ['FT-6804', 'FT-6832P'],
    },
  },
  {
    sourceRow: 14, brand: 'kobelco', model: 'SK120-5', engine: '4BD1', note: SK_BRAND_NOTE,
    filters: {
      air: ['FK-4010AB'], hydraulic: ['FY-5074'], oil: ['FJ-3005'], fuel: ['FJ-3018'],
      'fuel-water-separator': ['FC-2004'], suction: ['FY-5011'], pilot: ['FY-5284'],
    },
  },
  {
    sourceRow: 15, brand: 'kobelco', model: 'SK120-6', engine: '4BG1', note: SK_BRAND_NOTE,
    filters: {
      air: ['FK-4010AB'], hydraulic: ['FY-5074'], oil: ['FJ-3005'], fuel: ['FJ-3018'],
      'fuel-water-separator': ['FC-2004'], suction: ['FY-5011'], pilot: ['FY-5284'],
    },
  },
  {
    sourceRow: 16, brand: 'kobelco', model: 'SK135SR', engine: '4BG1', note: SK_BRAND_NOTE,
    filters: {
      air: ['FK-4010AB'], hydraulic: ['FY-5039'], oil: ['FJ-3005'], fuel: ['FJ-3018'],
      'fuel-water-separator': ['FC-2004'], suction: ['FY-5011'], pilot: ['FY-5284'],
    },
  },
  {
    sourceRow: 17, brand: 'kobelco', model: 'SK200-10', engine: 'J05E', note: SK_BRAND_NOTE,
    filters: {
      air: ['FK-4219AB'], hydraulic: ['FY-5299'], oil: ['FJ-3024'], fuel: ['FC-2001'],
      'fuel-water-separator': ['FCO-2160', 'FCO-2161'], suction: ['FY-5011'], pilot: ['FY-5284'],
      cabin: ['FT-6907P', 'FT-6908P'], breather: ['FK-4074'],
    },
  },
  {
    sourceRow: 18, brand: 'kobelco', model: 'SK200-6', engine: '6D31T', note: SK_BRAND_NOTE,
    filters: {
      air: ['FK-4012AB'], hydraulic: ['FY-5005'], oil: ['FJ-3010'], fuel: ['FC-2004'],
      'fuel-water-separator': ['FY-5081'], suction: ['FY-5011'], pilot: ['FY-5050'],
      cabin: ['FT-6802P', 'FT-6816P'],
    },
  },
  {
    sourceRow: 19, brand: 'kobelco', model: 'SK200-6E', engine: '6D34TLU2D', note: SK_BRAND_NOTE,
    filters: {
      air: ['FK-4012AB'], hydraulic: ['FY-5039'], oil: ['FJ-3010'], fuel: ['FC-2004'],
      'fuel-water-separator': ['FC-2002', 'FY-5081'], suction: ['FY-5011'], pilot: ['FY-5284'],
    },
  },
  {
    sourceRow: 20, brand: 'kobelco', model: 'SK200-8', engine: 'J05E', note: SK_BRAND_NOTE,
    filters: {
      air: ['FK-4014AB'], hydraulic: ['FY-5039'], oil: ['FJ-3024'], fuel: ['FC-2049'],
      'fuel-water-separator': ['FC-2001', 'FU-1009'], suction: ['FY-5011'], pilot: ['FY-5284'],
      cabin: ['FT-6818P', 'FT-6820P'], breather: ['FK-4074'],
    },
  },
  {
    sourceRow: 21, brand: 'kobelco', model: 'SK30', engine: '3TN84',
    filters: {
      air: ['FK-4114AB'], hydraulic: ['FY-5030'], oil: ['FJ-3079'], fuel: ['FC-2043'],
    },
  },
  {
    sourceRow: 22, brand: 'kobelco', model: 'SK330-8', engine: 'J05E',
    filters: {
      air: ['FK-4005AB-1'], hydraulic: ['FY-5039'], oil: ['FJ-3024'], fuel: ['FC-2049'],
      'fuel-water-separator': ['FC-2001', 'FU-1009'], suction: ['FY-5053'], pilot: ['FY-5284'],
      cabin: ['FT-6818P', 'FT-6820P'], breather: ['FK-4074'],
    },
  },
  {
    sourceRow: 23, brand: 'hitachi', model: 'ZX200-5G', sourceModel: 'ZX2005G',
    filters: {
      air: ['FK-4005AB'], hydraulic: ['FY-5001A'], oil: ['FJ-3001'], fuel: ['FC-2151'],
      'fuel-water-separator': ['FCO-2169', 'FU-1095'], suction: ['FY-5171'], pilot: ['FH-7016'],
      cabin: ['FT-6893P', 'FT-6824P'],
    },
  },
]
