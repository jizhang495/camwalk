import type { HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// The Terrace on St Peter's Street, Nos. 1 to 7, late Victorian by its style. Two groups of
// four in brown gault with red courses. The doors stand in pairs beside a downpipe, each with
// a narrow sash over it. The parlour has two sashes with a pointed stone pier between them.
// No. 8 beside the shop has a model of its own in terraceEnd.ts.
//
// Seen in photographs:
// - Nos. 1 to 4 from the south-east: https://www.geograph.org.uk/photo/6875163 (21 June 2021)
// - both groups from the north-west: https://www.geograph.org.uk/photo/4434924 (18 April 2015)
// - from the shop: https://www.geograph.org.uk/photo/5905495 (24 August 2018)
// Rooflines, ridges and the rear wings on the map follow the Environment Agency 1 m height survey.
// Most colours of the doors, the divisions between the gardens and all rear walls are
// estimates. The house numbers run up from the west end.
const brown = 'gault:#8d8268',
  red = 'brick:#b4705a',
  stone = '#d9cba6'

const terrace = {
  type: 'bandedRow',
  wall: brown,
  sides: 'gault:#b3a27c',
  band: red,
  bandAt: [2.5, 3.5, 5.1],
  bandHigh: [0.27, 0.08, 0.2],
  dentil: red,
  cogged: 'eaves',
  arch: 'gauged',
  lintel: red,
  sill: stone,
  gutter: '#25272a',
  frame: '#eceae2',
  glazing: 'sash',
  panes: [1, 1],
  heads: [2.5, 5.1],
  tall: [1.75, 1.5],
  lower: [[0.66, 1.62, 2]],
  upperWindows: [
    [0.2, 0.68, 1],
    [0.68, 0.9, 1],
  ],
  door: 0.2,
  doorStyle: 'panel',
  stack: 'door',
  stackWall: brown,
  stackBand: red,
  stackHigh: 1.3,
  stackRows: 1,
  pots: 4,
  potColour: '#a8452f',
  garden: 'wall',
  gardenWall: 'gault:#978a6c',
  divider: 'hedge',
} satisfies HomeOptions & { type: 'bandedRow' }

export default {
  homes: [
    {
      ...terrace,
      levels: [14.8, 17.45],
      homes: [
        ['w146351834', 'R', { edge: 3, depth: 9.2, paint: '#33506b', garden: 'hedge', rear: [4.9, 6.8, 'shed'] }],
        ['w146351830', 'L', { edge: 1, depth: 8.6, paint: '#24272b', panes: [3, 2], rear: [4.9, 6.8, 'shed'] }],
        ['w146351824', 'R', { edge: 3, depth: 8.5, paint: '#2d4a39', rear: 7.4 }],
        ['w146351832', 'L', { edge: 1, depth: 8.25, paint: '#55606a', garden: 'hedge', rear: 7.4 }],
      ],
    },
    {
      ...terrace,
      levels: [15.3, 17.9],
      homes: [
        ['w146196555', 'R', { edge: 3, depth: 8, paint: '#24272b', garden: 'hedge', rear: [4.8, 6.4, 'shed'] }],
        ['w146196547', 'L', { edge: 1, depth: 8.8, paint: '#6b2f2c', rear: [4.7, 6.3, 'shed'] }],
        ['w146196549', 'R', { edge: 3, depth: 8.8, paint: '#33506b', rear: [[2.7, 7.2], [9, 2.9]] }],
      ],
    },
  ],
} satisfies StreetStudy
