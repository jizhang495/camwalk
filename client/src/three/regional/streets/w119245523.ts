import type { StreetStudy } from '../streetStudies'

// Huntingdon Road, behind the restaurant. The hotel is the long range facing
// the asphalt drive, not the separate roadside building in w13n16. The
// Greater Cambridge Hotel Study (2025, p.47) lists 36 rooms. A double-loaded
// corridor with nine rooms each side on two levels fits the measured 6/7.4 m
// section better than the single floor in the 16 Dec 2026 OSM extract.
// https://consultations.greatercambridgeplanning.org/sites/gcp/files/2025-11/EBGCLPGCFHNSNov25.pdf#page=47
// EA 2022 regional composite, flight date unknown. Roof ends, stair glazing,
// colour, entrance position and room arrangement are estimates. Keep the
// corner setback at the yard end and the space beside the service lane.
export default {
  blocks: [
    [
      'w151609812',
      'store',
      {
        front: 2,
        floors: 2,
        eaves: 6,
        ridge: 7.4,
        roof: 'hip',
        ridges: 'along',
        overhang: 0.32,
        cover: 'concrete:#665a52',
        wall: 'gault:#cbb28c',
        bands: [
          [0.42, 0.2, 'brick:#855643'],
          [3.05, 0.15, 'brick:#a77157'],
        ],
        lintel: 'brick:#aa755c',
        sill: '#e9dfc8',
        frame: '#f1eee3',
        trim: '#e2dbc8',
        door: '#4f3e54',
        canopy: 'slab',
        glazing: 'top',
        sizes: { w: [1.68, 1.44, 2], n: [0.72, 1.5, 1] },
        walls: {
          0: ['.'],
          1: ['.nn.', '.d..'],
          2: ['wwwwgwwwww', 'wwwwDwwwww'],
          3: ['.nng.'],
          4: ['wwwww.wwww', 'wwwwwLwwww'],
          5: ['s'],
        },
        widths: { 2: [1, 1, 1, 1, 1.45, 1, 1, 1, 1, 1] },
        clad: { 2: ['....a.....', '....a.....'] },
        finishes: { a: 'brick:#8d6352' },
      },
    ],
  ],
} satisfies StreetStudy
