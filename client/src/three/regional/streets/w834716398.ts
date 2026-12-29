import type { StreetStudy } from '../streetStudies'

// The corner of Cheddars Lane and Newmarket Road, then the break
// in the frontage at the former Staples and Comet building.
// Cambridge City Council (2011), Newmarket Road, p 23:
// https://www.greatercambridgeplanning.org/media/zexlm0tk/suburbs-and-approaches-newmarket-road.pdf
// Occupation uncertain. EA 2022, OSM Dec 2026. Opening counts, party
// lines, fittings and rear pitches inferred. Footway runs tight to the terrace
// outline along the lane, so retain the unbroken paved walking surface.
export default {
  homes: [
    {
      type: 'plainRow',
      edge: 3,
      road: 'w211293386',
      garden: 'none',
      eaves: 5.9,
      ridge: 7.3,
      homes: [
        [
          'w137328260',
          'RLRLRLR',
          {
            wall: 'gault:#b39f79',
            each: {
              1: { paint: '#78443a' },
              2: { coat: 'painted:#dfd8c5' },
              3: { paint: '#415e5f' },
              5: { coat: 'render:#ebe4d2', paint: '#40504b' },
              6: { panes: [2, 1] },
            },
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      garden: 'none',
      homes: [
        [
          'w137331183',
          'R',
          {
            edge: 2,
            eaves: 5.7,
            ridge: 7.1,
            depth: 7,
            paint: '#455b63',
            outrigger: { side: 'right', wide: 3.3, two: 4.4 },
          },
        ],
        [
          'w1539687611',
          'L',
          {
            edge: 0,
            eaves: 5.6,
            ridge: 7.2,
            depth: 7.5,
            paint: '#763d39',
            coat: 'painted:#e3d6bc',
            outrigger: { side: 'left', wide: 3.1, two: 3.8 },
          },
        ],
      ],
    },
  ],
  blocks: [
    // Two floors on the map. Carry the nearby terrace's eaves over
    // the front rooms only and step the deep rear wing down to the yard.
    [
      'w137331185',
      'store',
      {
        front: 2,
        floors: 2,
        eaves: 5.8,
        ridge: 7.35,
        roof: 'gable',
        cover: 'slate:#53565c',
        wall: 'gault:#bfa780',
        lintel: 'render:#ede5d8',
        bars: [
          { edge: 2, deep: 8.65, ridges: 'along', more: [0.4, 0.92] },
          { edge: 4, deep: 16.6, more: [0.1, 0.47], eaves: 5.15, ridge: 6.6 },
        ],
        walls: { 2: ['ww', 'wd'], 3: ['..s.w..w', '....sw.w'], 4: ['ws', 'wd'], 5: ['.ws.', '.ws.'] },
        frame: '#edeadf',
        glazing: 'bars',
        door: '#344e49',
        paths: undefined,
        stacks: [[2.1, 4.2, 4]],
      },
    ],
    // Aldi, Mr Ignavy 12 August 2026, https://www.geograph.org.uk/photo/8383167
    // The central street pier replaces the inferred front door. Keep both
    // parking-side doors and the rear service bays. Six glazed openings
    // below the fascia, one storey of glass in a taller single-volume hall.
    // The EA profile rises from ~7.5 m at the front to 9 m behind it.
    [
      'w3875475',
      'store',
      {
        front: 0,
        eaves: 7.5,
        ridge: 9,
        roof: 'hip',
        ridges: 'across',
        ground: 3.95,
        wall: 'brick:#a36145',
        cover: 'zinc:#7e8382',
        piers: 0.11,
        trim: '#333b40',
        gutter: '#282e30',
        frame: '#292d2f',
        head: 3.7,
        sizes: { G: [3.15, 3.25, 0] },
        garageDoor: '#485b65',
        door: '#365462',
        walls: {
          0: ['.X.X.X.X.X.X.'],
          1: ['XXDX.XXXXDXX..s..Ls.'],
          2: ['.GGL..sGGL.'],
          3: ['.s...ss....L....s.'],
        },
        widths: { 0: [0.75, 5.78, 0.62, 5.78, 0.62, 5.78, 0.62, 6.03, 0.62, 6.03, 0.62, 6.03, 0.75] },
        recesses: {
          0: { deep: 0.24, sill: 0.075, screen: { deep: 0.24, frame: '#232524', glass: 'plateGlass:#889995' } },
        },
        clad: { 0: ['r'] },
        finishes: { r: 'render:#ddd8c9' },
        roofLights: 6,
        canopy: 'slab',
        paths: undefined,
      },
    ],
    // Across the road in the retail park. Three shallow parallel roof
    // pitches and loading on the back road. The curved canopy, sliding
    // doors and entrance displays are in blocks/w42232567.ts.
    [
      'w42232567',
      'store',
      {
        front: 1,
        eaves: 7.1,
        ridge: 8.3,
        roof: 'zigzag',
        gables: 3,
        wall: 'zinc:#d1d2ce',
        cover: 'zinc:#909492',
        frame: '#59615f',
        garageDoor: '#687477',
        door: '#454e4b',
        sizes: { G: [3.6, 3.4, 0] },
        bands: [
          [0.44, 0.8, 'brick:#9c694f'],
          [6.73, 0.36, 'zinc:#f17527'],
        ],
        walls: {
          1: ['..X...........d..L.'],
          2: ['..d....s...s...'],
          3: ['.G.G.d.'],
          5: ['G.G.L'],
          7: ['.sd..G'],
          8: ['.'],
          10: ['.s.'],
          12: ['.s.'],
          13: ['.'],
          14: ['.s...s.'],
          15: ['X.'],
        },
        bars: [
          { edge: 1, deep: 61.5, more: [0.5, 0.3] },
          { edge: 14, deep: 8.26, roof: 'flat', ridge: 7.1 },
          { edge: 10, deep: 3.1, roof: 'flat', ridge: 7.1 },
          { edge: 5, deep: 7.15, roof: 'mono', ridge: 7.65 },
        ],
      },
    ],
  ],
} satisfies StreetStudy
