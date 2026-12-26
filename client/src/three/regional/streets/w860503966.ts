import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// Mount Pleasant Halls, opened 2019. The developer records brick-faced
// flat roofs around two courts. The 2020 photograph shows a patterned
// street elevation and different brickwork towards the back.
// https://www.howard-ventures.com/projects/our-projects/mount-pleasant-halls/
// https://www.cambridge2000.com/cambridge2000/html/2020/P32119997.html
// https://www.st-edmunds.cam.ac.uk/college-life/accommodation/
// OSM footprints and EA 1 m heights, 774e0cc2a. On the highest range
// follow the college's four floors with a recessed fifth. Window
// pitches, entrance positions, colours and setback depth estimated.
// Preserve both open courtyards, service drive and mapped footpaths.
const dark = '#393938'
const copper = 'brick:#a4745b'
const rooms = {
  roof: 'flat',
  cover: 'felt:#545657',
  parapet: 0.28,
  overhang: 0.074,
  sill: '#626467',
  frame: dark,
  gutter: dark,
  panel: 'zinc:#646360',
  head: 2.38,
  pitch: 3.07,
  door: dark,
  canopy: 'slab',
  slab: '#4d4d4d',
  sizes: { P: [1.17, 1.88, 1], F: [1.39, 1.97, 2] },
  paths: false,
} satisfies BlockOptions

export default {
  blocks: [
    [
      'w695857780',
      'studentRooms',
      {
        ...rooms,
        front: 3,
        eaves: 8.6,
        ridge: 8.6,
        floors: 3,
        wall: 'gault:#b2987b',
        ground: 2.93,
        walls: { 3: ['PPgPP', 'PPDPP'], 0: ['wF'], 1: ['PPPPP'], 2: ['Fn'] },
      },
    ],
    [
      'w695857781',
      'studentRooms',
      {
        ...rooms,
        front: 0,
        eaves: 11.5,
        ridge: 11.5,
        floors: 4,
        head: 2.49,
        wall: 'brick:#926857',
        base: 'brick:#806150',
        panel: 'zinc:#735e57',
        walls: {
          0: ['PPPFggFPPP', 'PPPFgDFPPP'],
          1: ['PPwP'],
          2: ['PFPPPPPPFP'],
          3: ['PggP', 'FgDF'],
        },
        plant: [[10.2, 8.31, 4.36, 2.73, 0.74]],
      },
    ],
    [
      'w695857782',
      'studentRooms',
      {
        ...rooms,
        front: 3,
        eaves: 5.9,
        ridge: 5.9,
        floors: 2,
        wall: 'gault:#c1a887',
        walls: { 3: ['FggF', 'FgDF'], 0: ['PPF'], 1: ['PPFP'], 2: ['wwg'] },
      },
    ],
    [
      'w695857783',
      'studentRooms',
      {
        ...rooms,
        front: 4,
        eaves: 14.3,
        ridge: 14.3,
        floors: 4,
        ground: 3.84,
        // The upper end of the frontage stands 89 cm above the median.
        // Keep a brick sill under the ground-floor panels on this side.
        head: 3.05,
        wall: copper,
        base: 'brick:#946652',
        bands: [
          [3.84, 0.154, 'brick:#c18e6c'],
          [13.86, 0.29, 'brick:#835847'],
        ],
        top: { back: 1.54, high: 2.96, wall: 'zinc:#625e59', usual: ['Fw'], overhang: 0.18 },
        // Set the repeated bays between the stair lights on both arms.
        walls: {
          4: ['PPFPgPPPPgPFPP', 'PFPPgPPPPgPPFP', 'PPFPDPPPPDPFPP'],
          5: ['PPPPgPFPPFPgPPPP', 'PPPPwPFPPFPwPPPP'],
          6: ['PPPPPPggPPPPPP'],
          7: ['FPPgF', 'FPPDF'],
          0: ['PPFFgPPPP', 'PPFXDPPPP'],
          1: ['PPPggPPP', 'PPPDgPPP'],
          2: ['PPPPgFFPP', 'PPPPDXFPP'],
          3: ['FgPF', 'FDPF'],
        },
        finishes: { a: 'brick:#925f48', b: 'brick:#b58163' },
        clad: { 4: ['.ab..abba..ba.', '.ba..baab..ab.', '..............'] },
      },
    ],
  ],
} satisfies StreetStudy
