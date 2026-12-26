import type { StreetStudy } from '../streetStudies'

// North of Pym Court. The 8 February 2012 planning report (11/0902/REM
// §1.3) describes the fitness hall, shallow pitched roof and metal siding.
// https://democracy.cambridge.gov.uk/documents/s8872/171%20-%20211%20Cromwell%20Rd_lores.pdf
// Hall footprint and service loop from OSM December 2026. EA 1 m range,
// flight date unknown. Assume glazing and doors towards the car park,
// opaque service bays on the return behind the flats. The precise entrance,
// fascia, frame colours and internal floor heights are estimates.
export default {
  blocks: [
    [
      'w29262824',
      'store',
      {
        front: 1,
        roof: 'gable',
        ridges: 'along',
        floors: 2,
        eaves: 8.4,
        ridge: 11.3,
        ground: 4.3,
        wall: 'zinc:#b6bab9',
        base: 'brick:#9b705d',
        cover: 'zinc:#878e92',
        trim: '#535f61',
        gutter: '#434c4d',
        crest: '#7e8487',
        frame: '#354a4c',
        door: '#405a59',
        slab: '#7a8c8d',
        canopy: 'slab',
        panel: 'zinc:#8e9c9d',
        bands: [
          [3.94, 0.43, 'zinc:#586c70'],
          [7.87, 0.36, 'zinc:#718587'],
        ],
        walls: {
          0: ['..WWWWW..', '.LL...w..'],
          1: ['.WWWW.PXXXXP.WWWW..', '..ww..XXXDXX...ww.L'],
          2: ['.WW..W..', '..w...L.'],
          3: ['..s.s...WW..ss...', 'L......L..L.....L'],
        },
        sizes: { W: [3, 1.57, 4], w: [2.36, 1.68, 3], s: [1.2, 0.77, 2] },
      },
    ],
  ],
} satisfies StreetStudy
