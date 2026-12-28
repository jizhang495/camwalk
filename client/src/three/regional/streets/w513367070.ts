import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Terrington House, 13 to 15 Hills Road, on the corner of St Paul's Road.
//
// Measured: the flat roof at 13.5 m, the plant on it and the two shallow bays towards
// St Paul's Road, from the Environment Agency 1 m height survey flown on 11 December
// 2019.
// Dated: four storeys of offices of 1982, refurbished in 2005.
// https://www.loopnet.co.uk/Listing/13-15-Hills-Rd-Cambridge/21390088/
// The Hills Road suburbs study of 2012 calls it a very industrial looking office.
// https://www.greatercambridgeplanning.org/media/1627/hills-road-suburbs-and-approaches-study.pdf
//
// N Chadwick, 5 June 2021, looking along St Paul's Road from across Hills Road.
// https://commons.wikimedia.org/wiki/File:St_Paul%27s_Rd_-_geograph.org.uk_-_7061639.jpg
// Silver-grey spandrels alternate with three dark ribbons of glass above a shadowed base.
// Carry the dark strips across the posts. The block adds the projecting sunshades.
// Estimate the panel module, tints, entrance and the elevations behind the two street faces.
const office = {
  floors: 4,
  eaves: 13.1,
  ridge: 13.1,
  parapet: 0.4,
  wall: 'zinc:#c3c8ca',
  base: 'zinc:#50595c',
  frame: '#354147',
  sill: '#485258',
  trim: '#68747a',
  slab: '#434d51',
  sheetFrames: true,
  head: 2.7,
  bands: [
    [4.25, 1.65, 'zinc:#394449'],
    [7.45, 1.65, 'zinc:#394449'],
    [10.65, 1.65, 'zinc:#394449'],
  ],
} satisfies BlockOptions

const bay = {
  ...office,
  sizes: { W: [4.1, 1.65, 3], n: [1, 1.65, 1], F: [4.1, 2.4, 3], D: [1.8, 2.4, 2] },
} satisfies BlockOptions

export default {
  blocks: [
    [
      'w45826776',
      'cityFlats',
      {
        ...office,
        front: 0,
        sizes: { W: [6.3, 1.65, 4], F: [6.3, 2.4, 4] },
        // Leave the two runs behind the projections blank.
        widths: { 0: [5.8, 5.8, 5.8, 5.8, 7.8, 5, 5, 8.3] },
        walls: {
          0: ['WWWW.WW.', 'FFFF.FF.'],
          1: ['WW', 'FF'],
          2: ['WWWWWWWW'],
          3: ['WW', 'FF'],
        },
        plant: [
          [14.5, 6.4, 12.5, 6, 2.6],
          [36, 6.4, 3, 3, 1.2],
        ],
        add: [
          {
            type: 'cityFlats',
            ...bay,
            at: [23.2, 31, -1.2, -0.02],
            walls: { 0: ['WW', 'FD'], 1: ['n', '.'], 3: ['n', '.'], 2: ['.'] },
          },
          {
            type: 'cityFlats',
            ...bay,
            at: [41, 49.2, -1.2, -0.02],
            walls: { 0: ['WW', 'FF'], 1: ['n', '.'], 3: ['n', '.'], 2: ['.'] },
          },
        ],
      },
    ],
  ],
} satisfies StreetStudy
