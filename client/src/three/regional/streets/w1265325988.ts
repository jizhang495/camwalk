import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// D10 B257. Five Trees Court, completed in March 2024. Each of the four
// footprints has a single tiled roof. All twelve front doors face the
// shared surface, including the pair with a gable towards Fen Road.
// https://www.geograph.org.uk/photo/7682091
// https://www.architectureplb.com/sectors/residential/fen-road-ditton-walk
// https://democracy.cambridge.gov.uk/documents/s66794/Appendix%204%20Passivhaus%20Pilot%20Study%20-%20Initial%20Report%20DRAFT%20V6.pdf#page=10

// Estimate the eaves and pitch from both sides of the court in John
// Sutton's photograph. The architect describes deep aluminium reveals
// and shortened upper lights. The private garden elevations are inferred.
const reveal = { deep: 0.24, sill: 0.025 }
const terrace = {
  floors: 2,
  eaves: 5.84,
  ground: 2.88,
  roof: 'gable',
  ridges: 'along',
  overhang: 0.065,
  wall: 'brick:#915747',
  cover: 'concrete:#41454d',
  trim: '#312f30',
  crest: '#424345',
  gutter: '#252326',
  door: '#25252a',
  frame: '#26252a',
  sill: '#424148',
  openProfiles: true,
  sheetFrames: true,
  head: 2.36,
  sizes: {
    W: [1.46, 1.96, 2],
    w: [1.04, 1.87, 1],
    n: [0.67, 1.87, 1],
    d: [1.24, 2.28, 1],
  },
  recesses: { 0: reveal, 1: reveal, 2: reveal, 3: reveal },
  usual: ['.'],
  canopy: 'none',
  // The block paving in places/fiveTreesCourt runs right up to the doors.
  paths: false,
} satisfies BlockOptions

export default {
  blocks: [
    [
      'w1182803048',
      'councilFlats',
      {
        ...terrace,
        front: 1,
        ridge: 9.57,
        walls: { 0: ['Wn..', 'Wn.w'], 1: ['WnnW', 'WddW'], 3: ['wWWw', 'WwwW'] },
        widths: { 0: [4, 1.09, 2.91, 2.65], 1: [3.9, 1.77, 1.77, 3.9] },
      },
    ],
    [
      'w1210265672',
      'councilFlats',
      {
        ...terrace,
        front: 1,
        ridge: 9.59,
        walls: { 1: ['Wnw.w.', 'wddwwd'], 2: ['.n.', '.w.'], 3: ['wWWwwW', 'WwwWWw'] },
      },
    ],
    [
      'w1182803047',
      'councilFlats',
      {
        ...terrace,
        front: 3,
        ridge: 9.45,
        walls: { 0: ['n..', 'w..'], 1: ['wWWwwW', 'WwwWWw'], 2: ['.n.', '.w.'], 3: ['wnWnnW', 'wdWddW'] },
      },
    ],
    [
      'w1182803046',
      'councilFlats',
      {
        ...terrace,
        front: 3,
        ridge: 9.39,
        walls: { 0: ['..nW', 'w.nW'], 1: ['wWwWwWwW', 'WwWwWwWw'], 3: ['wnwnwnwn', 'wdwdwdwd'] },
        widths: { 0: [2.65, 2.91, 1.09, 4], 3: [3.79, 1.62, 3.79, 1.62, 3.79, 1.62, 3.79, 1.62] },
      },
    ],
  ],
} satisfies StreetStudy
