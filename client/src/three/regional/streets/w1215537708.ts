import type { StreetStudy } from '../streetStudies'

// Gravel Hill Farm, along the track west of the yard. Building descriptions
// and historic survey photographs, pp.109–110 of the September 2025 report:
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_3.pdf#page=109
// CamWalk b4224293 footprints, Environment Agency 2022 composite roof ranges.
// The community room and cube lack roof fits. Their profiles, the roof
// divisions, yard doors and colours throughout are estimates. The map cannot
// show which of the farm buildings might have since been replaced.
export default {
  blocks: [
    // Long SE side of the house, return facing the farm track.
    [
      'w339770870',
      'store',
      {
        front: 0,
        floors: 2,
        eaves: 6.1,
        ridge: 7.4,
        roof: 'gable',
        wall: 'gault:#cab28c',
        cover: 'slate:#585a5b',
        overhang: 0.22,
        bars: [
          { edge: 0, deep: 10.1, more: [0.5, 0.8] },
          { edge: 11, deep: 10.5, more: [1.7, 0.6], ridge: 7.1 },
          { edge: 4, deep: 10.8, more: [3.1, 1.1], ridge: 7.1 },
          { edge: 6, deep: 4.6, more: [0.6, 7.9], ridge: 6.8, eaves: 5.76 },
        ],
        stacks: [
          [2.2, 4.5, 3],
          [15.5, 4.5, 3],
          [23.5, 8, 2],
        ],
        walls: {
          0: ['wwwww', 'wwdww'],
          16: ['wwwww', 'w.wsw'],
          17: ['ww', 'sw'],
          6: ['w', 'd'],
          8: ['ss', 'sL'],
        },
        frame: '#eae2d2',
        door: '#414f46',
        glazing: 'bars',
        lintel: 'brick:#a5735b',
        usual: ['w'],
        sizes: { w: [1.19, 1.61, 2] },
        canopy: 'hood',
      },
    ],
    // Brick Barn, inspected 13 August 2024 (report above, pp. 102, 109).
    // Zinc stands in for the new metal roof. The extent of the timber
    // cladding over the brickwork is unknown.
    [
      'w23438870',
      'store',
      {
        front: 1,
        eaves: 5.2,
        ridge: 6.8,
        roof: 'gable',
        cover: 'zinc:#686863',
        wall: 'brick:#a26347',
        bars: [{ edge: 3, deep: 8.85, more: [0.3, 0.3] }],
        piers: 0.16,
        walls: { 1: ['sGLs'], 3: ['.s.s.s.'], 2: ['ss'], 5: ['s.'] },
        trim: '#47423b',
        garageDoor: '#4d4a44',
        door: '#57554e',
        sizes: { G: [3.12, 3.66, 1] },
      },
    ],
    // Offset near end on a broad concrete and boarded cattle building.
    [
      'w23438860',
      'store',
      {
        front: 2,
        roof: 'gable',
        eaves: 4.3,
        ridge: 7.1,
        cover: 'concrete:#87867d',
        wall: 'plank:#796858',
        bars: [
          { at: [5.2, 46.2, 5, 25.9] },
          { at: [-0.22, 41.7, -0.2, 6.56], eaves: 3.5, ridge: 4.7, roof: 'mono' },
        ],
        bands: [[1.09, 2.15, 'render:#afa897']],
        piers: 0.18,
        trim: '#66635c',
        garageDoor: '#615b53',
        walls: { 2: ['GG.s.GG.s.GG.'], 5: ['.G..G.'], 6: ['..s...s...s.'], 7: ['LL..G.'], 1: ['L'] },
        sizes: { G: [2.79, 2.8, 1], s: [1.48, 0.57, 2] },
      },
    ],
    [
      'w339770865',
      'store',
      {
        front: 0,
        eaves: 3.2,
        ridge: 5.12,
        roof: 'gable',
        cover: 'plain:#845545',
        wall: 'brick:#ae7459',
        walls: { 0: ['WDW'], 1: ['wws'], 2: ['WsW'], 3: ['w.w'] },
        glazing: 'bars',
        door: '#3f494a',
        canopy: 'hood',
        lintel: 'brick:#924e38',
      },
    ],
    [
      'w375554312',
      'store',
      {
        front: 1,
        eaves: 6.35,
        floors: 2,
        roof: 'flat',
        wall: 'plank:#a9926f',
        frame: '#333b3e',
        walls: { 1: ['FFFW', 'FFDW'], 0: ['W.W', 'W.W'], 2: ['w.ww'], 3: ['sWs', 's.L'] },
        parapet: 0.16,
        canopy: 'slab',
        bands: [[3.16, 0.16, 'zinc:#626561']],
        cover: 'felt',
      },
    ],
  ],
} satisfies StreetStudy
