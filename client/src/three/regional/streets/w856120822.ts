import type { BlockOptions } from '../homeBlocks'
import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Flamsteed Close, former Water Company site. Planning committee,
// 16 August 2006, 06/0590/REM §§2.2–2.11. The scheme put duplex decks
// and projecting stairs on the north, sliding doors onto balconies on
// the south and a set-back top floor. Smaller houses close the courts.
// https://democracy.cambridge.gov.uk/Data/Planning/20060816/Agenda/Item%204.5%20-%20060590REM%20Cambridge%20Water%20Company%2041%20-%2045%20Rustat%20Road.pdf
// Compare the completed development, brick, metal, south-facing terraces
// and undercroft parking in the 2017 particulars for 10 Flamsteed Close.
// https://assets.savills.com/properties/GBCARSCAS170210/CAS170210_CAS17002634.PDF
// The proposal differs from the built footprints. Follow the 16 December
// 2026 map and 2022 EA 1 m composite. The measured high roofs
// step down southwards. Share heights across the smaller paired outlines.
// Floor divisions, entrance positions, colours and glazing are estimates.
// Represent the podium at the bases of the tall blocks. The walks stay
// at their mapped levels and there are no assumed through passages.
const brick = 'brick:#ae805d'
const buff = 'gault:#c5a882'
const zinc = 'zinc:#6b7378'
const metal = '#474e52'

const flats = {
  front: 7,
  wall: buff,
  base: 'brick:#89654f',
  cover: 'felt:#6c7070',
  trim: '#91979a',
  frame: '#384147',
  gutter: metal,
  slab: '#73797d',
  rail: 'glass',
  balcony: [1.74],
  door: '#435358',
  garageDoor: '#545b60',
  panel: zinc,
  canopy: 'slab',
  pitch: 3.42,
  parapet: 0.85,
  head: 2.43,
  sizes: { F: [1.56, 2.17, 2], B: [2.35, 2.18, 3], w: [1.46, 1.39, 2], G: [3.35, 2.75, 0] },
  finishes: { m: zinc, c: 'render:#dedace' },
  clad: { 2: ['m'], 3: ['.c.'], 4: ['m'] },
} satisfies BlockOptions

const terrace = {
  back: 2.88,
  high: 3,
  keep: [1, 2, 3, 4, 5],
  wall: zinc,
  usual: ['FwF'],
  overhang: 0.23,
} satisfies BlockOptions['top']

// Each end facing Rustat Road is two adjoining 4.4–4.7 m outlines.
// Their west faces abut the larger blocks, their inner returns each other.
const end = {
  front: 0,
  wall: brick,
  upper: zinc,
  cover: 'felt:#65696a',
  parapet: 0.33,
  floors: 4,
  frame: metal,
  door: '#415258',
  trim: '#828789',
  usual: ['.'],
  rail: 'glass',
  sizes: { F: [1.35, 2.04, 2], J: [1.58, 2.07, 2] },
} satisfies BlockOptions
const endNorth = { 0: ['Jn', 'Fn', 'Fd'], 1: ['n.w', '..s'] } satisfies BlockOptions['walls']
const endSouth = { 0: ['nJ', 'nF', 'dF'], 3: ['w.F', 's.w'] } satisfies BlockOptions['walls']

// In the detached pairs and short terrace use separate thresholds.
// Low parapets are included within the measured height of each group.
const court = {
  edge: 0,
  cover: 'felt:#686d6d',
  parapet: 0.34,
  wall: brick,
  frame: metal,
  gutter: metal,
  trim: '#85898a',
  door: 1.01,
  doorStyle: 'plank',
  lower: [[0.7, 1.68, 2]],
  upperWindows: [
    [0.23, 0.74, 1],
    [0.7, 1.57, 2, 5.1, 2.01],
  ],
  garden: 'open',
  drive: 'none',
  paving: 'flags',
  flatBacks: true,
} satisfies HomeChange
const rustat = {
  ...court,
  road: 'w143731104',
  floors: 2,
  wall: buff,
  depth: 10.1,
  doorStyle: 'tall',
  garden: 'beds',
  divider: 'picket',
  paving: 'block',
  upperWindows: [
    [0.23, 0.86, 1],
    [0.7, 1.64, 2, 5.17, 2.1],
  ],
} satisfies HomeChange
const northSide = {
  lower: [[0.26, 0.84, 1]],
  upper: [
    [0.24, 0.8, 1],
    [0.7, 1.26, 2],
  ],
} satisfies NonNullable<HomeChange['walls']>['right']
const southSide = {
  lower: [
    [0.31, 1.5, 2],
    [0.74, 0.9, 1],
  ],
  upper: [
    [0.31, 1.53, 2],
    [0.73, 0.87, 1],
  ],
} satisfies NonNullable<HomeChange['walls']>['left']

export default {
  blocks: [
    // Garage doors at the head of the service ramp on edge 1. Stairs
    // occupy the central projection and the west end of the access deck.
    [
      'w439466047',
      'cityFlats',
      {
        ...flats,
        floors: 4,
        eaves: 14.3,
        ground: 4.15,
        top: terrace,
        widths: { 1: [5.3, 3, 3, 3.4, 3.2, 3] },
        walls: {
          0: ['.'],
          1: ['Wnnwnw', 'PAAAAA', 'Wnnwnw', 'GLwnsw'],
          2: ['ng'],
          3: ['ngn', 'sDs'],
          4: ['gn'],
          5: ['wnwwnwgW', 'AAAAAAgW', 'wnwwnwgW', 'wswnwsDW'],
          6: ['nwwn', 'swLs'],
          7: ['wFwPwwFwPwwFwPwwFw', 'FBwPBBFwPBBFwPBBFw', 'wFwPwwFwPwwFwPwwFw', 'FFwPFFFwPFFFwPFFFw'],
        },
      },
    ],
    ['w856120838', 'cityFlats', { ...end, eaves: 11.37, walls: endNorth }],
    ['w856120839', 'cityFlats', { ...end, eaves: 11.37, walls: endSouth }],

    // The middle court loses one bay east of the stair projection.
    [
      'w450355634',
      'cityFlats',
      {
        ...flats,
        floors: 4,
        eaves: 14.2,
        ground: 4.06,
        top: terrace,
        wall: 'brick:#b88766',
        walls: {
          0: ['.'],
          1: ['wnnww', 'AAAAA', 'wnnww', 'wswws'],
          2: ['n'],
          3: ['ngn', 'sDs'],
          4: ['g'],
          5: ['WwnwnwgW', 'AAAAAAgW', 'WwnwnwgW', 'wswswnDw'],
          6: ['swFw', 'sw.n'],
          7: ['wFwPwwFwPwwFwPFw', 'FBwPBBFwPBBFwPBF', 'wFwPwwFwPwwFwPFw', 'FFwPFFFwPFFFwPFF'],
        },
      },
    ],
    ['w856120845', 'cityFlats', { ...end, eaves: 11.17, wall: buff, walls: endNorth }],
    ['w856120844', 'cityFlats', { ...end, eaves: 11.17, wall: buff, walls: endSouth }],

    // Three floors plus the recessed terrace at the southern walk.
    [
      'w450355633',
      'cityFlats',
      {
        ...flats,
        floors: 3,
        eaves: 11.6,
        ground: 4.08,
        top: { ...terrace, high: 2.6, back: 2.62 },
        wall: buff,
        base: 'brick:#996d53',
        walls: {
          0: ['.'],
          1: ['wnwwnw', 'AAAAAA', 'wswswn'],
          2: ['g'],
          3: ['ngn', 'sDs'],
          4: ['n'],
          5: ['wnwwnwgW', 'AAAAAAgW', 'wLsnwsDW'],
          6: ['nWFw', 'swws'],
          7: ['wFPwwFwPwwFwPwwPFw', 'FBPBBFwPBBFwPBBPBF', 'FFPFFFwPFFFwPFFPFF'],
        },
      },
    ],
    ['w856120849', 'cityFlats', { ...end, eaves: 11.17, walls: { ...endNorth, 1: ['n.w', '..n'] } }],
    ['w856120850', 'cityFlats', { ...end, eaves: 11.17, walls: { ...endSouth, 3: ['F.w', 'w.s'] } }],
  ],
  homes: [
    // Rustat frontage. Each pair has a clear approach from the street
    // with a break either side for the paths into the courtyards.
    {
      ...rustat,
      type: 'cubeTown',
      eaves: 5.96,
      ridge: 5.96,
      homes: [
        ['w856120840', 'R', { paint: '#4f5c5b', walls: { right: northSide } }],
        ['w856120841', 'L', { paint: '#56453f', walls: { left: southSide }, garden: 'open' }],
      ],
    },
    {
      ...rustat,
      type: 'cubeTown',
      wall: brick,
      eaves: 5.76,
      ridge: 5.76,
      homes: [
        ['w856120848', 'R', { paint: '#454f54', walls: { right: northSide }, garden: 'open' }],
        ['w549982787', 'L', { paint: '#375051', walls: { left: southSide } }],
      ],
    },
    {
      ...rustat,
      type: 'cubeTown',
      depth: 9.84,
      eaves: 5.76,
      ridge: 5.76,
      homes: [
        ['w549982788', 'R', { paint: '#454548', walls: { right: northSide } }],
        ['w856120855', 'L', { paint: '#435456', walls: { left: southSide }, paving: 'flags' }],
      ],
    },
    // Along the western paths the first two pairs have the extra height
    // of a lower level. No raised front boundaries beside the narrow walks.
    {
      ...court,
      type: 'cubeTown',
      depth: 10.11,
      eaves: 8.16,
      ridge: 8.16,
      homes: [
        ['w856120842', 'R', { paint: '#455154', walls: { right: northSide } }],
        ['w856120843', 'L', { paint: '#405055', walls: { left: southSide } }],
      ],
    },
    {
      ...court,
      type: 'cubeTown',
      road: 'w856120823',
      wall: buff,
      depth: 10.08,
      eaves: 8.06,
      ridge: 8.06,
      homes: [
        ['w856120846', 'R', { paint: '#454c49', walls: { right: northSide } }],
        ['w856120847', 'L', { paint: '#5c4d43', walls: { left: southSide } }],
      ],
    },
    // Four narrow houses face the short cross path in the SW corner.
    {
      ...court,
      type: 'cubeTown',
      road: 'w856120826',
      depth: 10.53,
      eaves: 8.63,
      ridge: 8.63,
      upper: 'brick:#b88663',
      split: 2.74,
      porch: 'none',
      homes: [
        ['w856120854', 'R', { paint: '#3c484b', walls: { right: northSide } }],
        ['w856120853', 'L', { paint: '#52473e', panels: zinc }],
        ['w856120852', 'R', { paint: '#535d5b', panels: zinc }],
        ['w856120851', 'L', { paint: '#434a50', walls: { left: southSide } }],
      ],
    },
  ],
} satisfies StreetStudy
