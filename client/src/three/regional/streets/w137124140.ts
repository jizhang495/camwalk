import type { StreetStudy } from '../streetStudies'

// The two low yard lanes behind the eastern Abbey Road villas. Study tied
// to the west entrance, not Newmarket Road. Positions, widths, shared
// walls and service access from CamWalk OSM 774e0cc2a. EA 2022 composite
// ranges for w137124131, w171906780 and w171906782. All other heights,
// openings, materials, and the uses of the unlabelled rear ranges are
// estimates. Keep gates and doors in their walls on the narrow lanes.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/RIVERSIDE%20CAA.pdf#page=25

export default {
  homes: [
    // Detached frontage by the southern end of the Abbey House grounds.
    {
      type: 'lintelRow',
      edge: 3,
      road: 'w3875512',
      garden: 'paved',
      depth: 8.8,
      eaves: 6.5,
      ridge: 8.6,
      rear: [4.2, 5.31, 'gable'],
      outrigger: false,
      coat: 'render:#e4d7ba',
      stackWall: 'brick:#985741',
      paint: '#293e3a',
      lower: [[0.68, 1.55, 2]],
      upperWindows: [
        [0.25, 1.15, 2],
        [0.69, 1.35, 2],
      ],
      homes: [
        ['w137124131', 'L', { walls: { right: { lower: [[0.42, 0.88, 1]], upper: [[0.42, 0.88, 1]] } } }],
      ],
    },
  ],
  blocks: [
    // The substation on Beche Road. Double louvres and high vents,
    // no business or house entrance on the adjoining path.
    [
      'w137222378',
      'store',
      {
        front: 0,
        eaves: 3.27,
        ridge: 4.13,
        roof: 'gable',
        ridges: 'along',
        wall: 'gault:#ae9570',
        cover: 'plain:#74594c',
        door: '#454f4a',
        walls: { 0: ['sLLs'], 2: ['s..s'] },
        sizes: { s: [0.8, 0.43, 2] },
        overhang: 0.19,
      },
    ],
    // North and south of the cross lane. One steep return recorded
    // by the composite, with a lower pair of lock-ups abutting it.
    [
      'w171906782',
      'store',
      {
        front: 1,
        eaves: 3.6,
        ridge: 8.3,
        roof: 'gable',
        ridges: 'across',
        wall: 'brick:#98644d',
        cover: 'slate:#686764',
        door: '#455352',
        walls: { 0: ['nw'], 1: ['.s.', 'Ld.'], 3: ['n.'] },
      },
    ],
    [
      'w171906788',
      'store',
      {
        front: 1,
        eaves: 2.55,
        ridge: 3.39,
        roof: 'gable',
        ridges: 'along',
        wall: 'gault:#a39473',
        cover: 'concrete:#6f6962',
        garageDoor: '#666b67',
        walls: { 1: ['GGG'], 3: ['s.s'] },
      },
    ],
    [
      'w171906790',
      'store',
      {
        front: 0,
        eaves: 2.41,
        ridge: 2.68,
        roof: 'mono',
        wall: 'brick:#a77662',
        cover: 'zinc:#898980',
        garageDoor: '#65736e',
        walls: { 0: ['GGGL'] },
      },
    ],
    [
      'w171906791',
      'store',
      {
        front: 3,
        eaves: 2.64,
        ridge: 3.73,
        roof: 'gable',
        ridges: 'along',
        wall: 'gault:#a89774',
        cover: 'slate:#656365',
        door: '#626b64',
        walls: { 3: ['GsL'], 0: ['n.'], 1: ['s..'] },
      },
    ],
    [
      'w171906794',
      'store',
      {
        front: 1,
        eaves: 2.42,
        ridge: 2.68,
        roof: 'lean',
        wall: 'plank:#85735f',
        cover: 'felt:#515755',
        door: '#544538',
        walls: { 1: ['Ls'] },
      },
    ],
    [
      'w171906798',
      'store',
      {
        front: 1,
        eaves: 2.56,
        ridge: 3.12,
        roof: 'gable',
        ridges: 'along',
        wall: 'gault:#bba783',
        cover: 'zinc:#80807e',
        garageDoor: '#6a7779',
        walls: { 1: ['GGG'], 0: ['s.'] },
      },
    ],

    // Service buildings behind the north-side shops. Their yard faces the
    // rear returns of the parade. Both roofs stay below the shop ridges.
    [
      'w171906780',
      'store',
      {
        front: 0,
        eaves: 3.3,
        wall: 'brick:#946652',
        cover: 'felt:#545960',
        walls: { 0: ['L'], 1: ['.s.'], 3: ['ss'] },
        door: '#4a534c',
      },
    ],
    [
      'w171906785',
      'store',
      {
        front: 0,
        eaves: 2.72,
        ridge: 3.32,
        roof: 'gable',
        ridges: 'along',
        wall: 'painted:#d3cdbd',
        cover: 'concrete:#79665c',
        door: '#665c51',
        walls: { 0: ['.L'], 2: ['s.'] },
      },
    ],
  ],
} satisfies StreetStudy
