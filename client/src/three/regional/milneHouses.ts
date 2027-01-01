import type { HomeChange } from './homeTypes'

// Built elevations at Milne and Ayrton Avenues. Above a few courses of
// pale stretcher bond, the stretcher faces turn upright to the ridge.
// The tall and short first-floor windows exchange places on handed plans.
// https://www.presentmade.com/neighbourhoods/eddington
// https://www.apachecapital.co.uk/apache-capital-and-nuveen-real-estate-refinance-the-uks-first-purpose-built-single-family-development/
// https://bennettconstruction.co.uk/projects/prc-residential/project-present-made-of-eddington
const rear = (wideOnRight: boolean): NonNullable<HomeChange['walls']> => ({
  left: {},
  right: {},
  rear: {
    lower: [[0.5, 2.94, 3, 2.15, 2.08]],
    upper: [
      [wideOnRight ? 0.69 : 0.31, 1.54, 2, 5.38, 2.38],
      [wideOnRight ? 0.23 : 0.77, 0.83, 1, 5.17, 1.31],
    ],
  },
})
export const rightLight = rear(true)

const buff = {
  wall: 'gault:#c3a987',
  upper: 'uprightGault:#cbb69c',
  split: 2.55,
  band: 'gault:#ac9270',
  bandAt: [0.05],
  bandHigh: 0.21,
  trim: '#393b41',
  gutter: '#3b3c3f',
  sill: '#735c3e',
  frame: '#7a603a',
  paint: '#8e7045',
  juliet: '#896e40',
  heads: [2.47, 5.43],
  tall: [1.52, 2.37],
  flatBacks: true,
  walls: rear(false),
  drive: 'none',
  paving: 'flags',
  garden: 'beds',
  divider: 'rail',
} satisfies HomeChange

const pitched = {
  ...buff,
  type: 'ownGable',
  eaves: 6.05,
  ridge: 8.62,
  overhang: 0.025,
  cover: 'slate:#53565c',
  crest: '#45464e',
  gableWindows: [],
} satisfies HomeChange & { type: 'ownGable' }

// End houses and the narrow rows across Ayrton have a recessed bronze door
// under the short window. The glazed opening and Juliet form one tall bay.
export const narrow = {
  ...pitched,
  depth: 11,
  doorStyle: 'tall',
  porch: 'recess',
  door: 1.05,
  porchSize: [1.39, 0.44],
  lower: [[0.679, 2.34, 3]],
  upperWindows: [
    [0.22, 0.91, 1, 5.23, 1.43],
    [0.68, 2.06, 2],
  ],
  patches: [[0.22, 1.78, 0.03, 2.54, 'zinc:#927348']],
} satisfies HomeChange & { type: 'ownGable' }

// Entry is in the recessed link. Put its path on that axis, beyond the
// gable. The photo shows the wider four-light window across most of the
// ground floor and one Juliet per gable, on the side closer to the door.
const link = {
  eaves: 5.99,
  roof: 'flat',
  cover: 'felt:#898a84',
  trim: '#62594c',
  walls: {
    left: {},
    right: {},
    front: { door: 0.5, upper: [[0.5, 0.89, 1, 5.21, 1.54]] },
    rear: { lower: [[0.5, 0.88, 1, 2.18, 2.07]], upper: [[0.5, 0.82, 1, 5.18, 1.42]] },
  },
} satisfies HomeChange['side']

export const paired = {
  ...pitched,
  depth: 10,
  ridge: 8.5,
  doorStyle: 'none',
  porch: 'none',
  door: -1.09,
  lower: [[0.532, 3.55, 4]],
  upperWindows: [
    [0.38, 2.04, 2],
    [0.846, 0.84, 1, 5.27, 1.63],
  ],
  side: link,
} satisfies HomeChange & { type: 'ownGable' }

// The three-storey version has a narrower main front and a slightly
// wider link. The latter still stops below the top floor.
export const roofTerrace = {
  ...buff,
  type: 'cubeTown',
  eaves: 9.12,
  ridge: 9.12,
  parapet: 0.33,
  depth: 10,
  cover: 'felt:#989b99',
  overhang: 0.02,
  doorStyle: 'none',
  porch: 'none',
  door: -1.22,
  side: { ...link, eaves: 6.12 },
  lower: [[0.515, 3.28, 4]],
  upperWindows: [
    [0.347, 1.77, 2],
    [0.812, 0.85, 1, 5.29, 1.55],
  ],
} satisfies HomeChange & { type: 'cubeTown' }
