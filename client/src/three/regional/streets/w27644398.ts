import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Coldhams Place. The walk here passes the garden sides. The 2020 townhouse
// at no. 3 has three floors, a roof light over the living area and folding
// doors opening to the south-east. Take this as evidence for the scheme,
// with dark framing from the local modern housing study.
// https://www.onthemarket.com/details/14262188/
// https://www.geograph.org.uk/photo/7109724 (2022, cited by homeEstateTypes)
// Heights from EA composite 2022, flight unknown, averaged along each run.
// w856816093 lacks a fit. The doors, finishes, skylight positions, parking
// and rear glazing are estimates on the December 2026 map.
const town = {
  edge: 2,
  road: 'w856816084',
  floors: 3,
  eaves: 7.47,
  ridge: 9.19,
  frame: '#35383b',
  cover: 'slate:#555b61',
  wall: 'gault:#b39a76',
  doorStyle: 'tall',
  paving: 'block',
  garden: 'open',
  flatBacks: true,
  tall: [1.58, 1.38],
  heads: [2.22, 4.54],
  lower: [[0.69, 1.48, 2]],
  upperWindows: [
    [0.22, 0.68, 1],
    [0.69, 1.51, 2],
  ],
  walls: {
    rear: {
      lower: [[0.5, 3.45, 4, 2.24, 2.13]],
      upper: [
        [0.26, 1.26, 2],
        [0.74, 1.26, 2],
      ],
    },
  },
} satisfies HomeChange

export default {
  homes: [
    // A short terrace of three under a single longer pitched roof.
    {
      type: 'flushRow',
      ...town,
      depth: 11.91,
      homes: [
        ['w856816093', 'R', { paint: '#49494a', bins: false }],
        ['w856816092', 'L', { paint: '#353e45', loft: ['light'] }],
        ['w856816091', 'R', { paint: '#505354', drive: 'front' }],
      ],
    },
    // The pairs stand further back. The second pair sits just beyond
    // the end of the mapped carriageway.
    {
      type: 'flushRow',
      ...town,
      depth: 10.93,
      eaves: 7.36,
      ridge: 9.13,
      wall: 'gault:#baa47f',
      porch: 'hood',
      hood: '#414346',
      drive: 'front',
      lower: [[0.68, 1.96, 3]],
      upperWindows: [
        [0.21, 0.92, 1],
        [0.68, 1.96, 3],
      ],
      walls: {
        rear: {
          lower: [[0.5, 4.05, 5, 2.25, 2.14]],
          upper: [
            [0.25, 1.47, 2],
            [0.75, 1.47, 2],
          ],
        },
      },
      homes: [
        ['w856816087', 'R', { paint: '#464b4d', garden: 'beds' }],
        ['w856816088', 'L', { paint: '#323c42' }],
        ['w856816089', 'R', { eaves: 7.23, ridge: 9, paint: '#363f45', plot: 6.55 }],
        ['w856816090', 'L', { eaves: 7.23, ridge: 9, paint: '#47494b', garden: 'beds', plot: 6.55 }],
      ],
    },
  ],
} satisfies StreetStudy
