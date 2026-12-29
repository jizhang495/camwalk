import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// Eastern Parkside. The first two ranges are the 1969–70 station
// and service yard. Use the nine-bay spacing of the Parkside elevation
// and a deep setback over the concrete frame. The later apartments
// turn the corner in six chords. Balcony spacing and spandrels estimated.
// https://www.greatercambridgeplanning.org/media/jayhhjxz/parkside.pdf#page=4
// https://democracy.cambridge.gov.uk/documents/s22224/Kite%20Appendix%202_CAA.pdf#page=67
const park: BlockOptions = {
  paths: false,
  wall: 'render:#d9ceba',
  base: 'render:#a8a39c',
  trim: '#ccc4b8',
  frame: '#454849',
  panel: 'zinc:#766e62',
  sill: '#888681',
  rail: 'glass',
  slab: '#b0a794',
  usual: ['FP'],
  parapet: 0.24,
  balcony: [0.66],
}
// Mr Ignavy, 27 October 2025. The tower has flush lights and a dark glazed
// base. Its neighbours have balconies. The curved light over the first two
// chords and the bronze panels are in places/parksideTower.ts.
// https://commons.wikimedia.org/wiki/File:Cambridge_Fire_Station_-_geograph.org.uk_-_8220138.jpg
const towerReveal = {
  deep: 0.4,
  sill: 0.018,
  screen: { deep: 0.23, frame: '#3a3734', glass: 'glass:#687d82', fullHeight: true },
}
export default {
  blocks: [
    [
      'w47379890',
      'studentRooms',
      {
        front: 9,
        eaves: 10,
        ridge: 10,
        floors: 3,
        ground: 3.75,
        wall: 'render:#c2bbaa',
        base: 'brick:#724a3f',
        // From the central entrance across the forecourt to Parkside.
        paths: [
          [
            [20.97, -0.35],
            [20.97, -10.97],
          ],
        ],
        parapet: 0.18,
        frame: '#413d39',
        trim: '#dcd6c8',
        usual: ['W'],
        pitch: 4.32,
        piers: 0.18,
        sizes: { W: [3.45, 1.68, 4] },
        walls: {
          9: ['WWWWWWWWW', 'XXWWDWWXX'],
          8: ['n..n'],
          7: ['WWgWWW', 'WWDWWW'],
          6: ['.WW.W'],
          3: ['WnWn'],
          2: ['WWWgWWWW', 'WWWdWWWW'],
          0: ['nWW'],
        },
        bands: [
          [3.54, 0.36, 'render:#dcd4c0'],
          [6.76, 0.34, 'render:#cfc5b3'],
          [9.65, 0.31, 'render:#d4cebd'],
        ],
        top: { back: 2.5, high: 2.57, wall: 'zinc:#716960', usual: ['W'] },
      },
    ],
    [
      'w47379891',
      'store',
      {
        front: 3,
        eaves: 6.2,
        ridge: 6.2,
        floors: 2,
        wall: 'render:#b6afa3',
        frame: '#4d4941',
        garageDoor: '#5b5c58',
        piers: 0.18,
        walls: { 3: ['WWWWWWWWWW', 'WGWWWWWWGW'], 2: ['.WW.', '.Gd.'], 1: ['WWWWWWWWWW'], 0: ['W.WW'] },
        sizes: { W: [3.6, 1.41, 1] },
        bands: [
          [2.91, 0.33, 'render:#ccc8be'],
          [5.83, 0.32, 'render:#ccc8be'],
        ],
        parapet: 0.67,
      },
    ],
    [
      'w992027356',
      'cityFlats',
      {
        ...park,
        front: 3,
        eaves: 27.4,
        ridge: 27.4,
        floors: 8,
        ground: 5.28,
        storey: 2.99,
        head: 2.7,
        sizes: { F: [2.06, 2.42, 1] },
        wall: 'render:#b7a288',
        base: 'render:#443d37',
        // Pale end pier beyond the bronze fascia at the East Road return.
        clad: { 5: ['..', 'SS'] },
        finishes: { S: 'render:#b7a288' },
        trim: '#58534e',
        frame: '#322e2a',
        sill: '#766957',
        sheetFrames: true,
        canopy: 'none',
        recesses: { 2: towerReveal, 3: towerReveal, 4: towerReveal, 5: towerReveal },
        walls: {
          0: ['.'],
          1: ['.'],
          2: ['FF', 'XX'],
          3: ['FFF', 'XDX'],
          4: ['FF', 'XX'],
          5: ['FF', '..'],
          6: ['gPg', 'gDg'],
          7: ['.'],
          8: ['.'],
          9: ['.'],
          10: ['.'],
        },
        bands: [[27.51, 0.074, 'zinc:#59514a']],
      },
    ],
    [
      'w992027358',
      'cityFlats',
      {
        ...park,
        front: 0,
        floors: 4,
        eaves: 13.8,
        ridge: 13.8,
        walls: {
          0: ['FFBFPFgPFFBFFPFgFF', 'FFXFPFDPFFXFFPFDFF'],
          1: ['FFPF'],
          2: ['PPFFPPgPPFFPPgPPFF', 'PPFFPPDPPFFPPDPPFF'],
          3: ['.'],
        },
        plant: [
          [13, 6, 6, 4, 1.94],
          [43, 6.22, 8.12, 4.74, 2.16],
        ],
      },
    ],
    [
      'w992027357',
      'cityFlats',
      {
        ...park,
        front: 0,
        floors: 6,
        eaves: 19.8,
        ridge: 19.8,
        ground: 4,
        walls: {
          0: ['BFPBFPFFgFFPFBPFB', 'XXXPPXXXDXXXPPXXX'],
          1: ['.'],
          2: ['PPFJPPFJPPFJPPFJ', 'PPFdPPFJPPFdPPFJ'],
          3: ['FFBFF', 'XXDXX'],
        },
        upper: 'zinc:#766b5b',
        bands: [
          [3.84, 0.16, 'render:#d8cfbf'],
          [16.43, 0.18, 'render:#d8cfbf'],
        ],
      },
    ],
  ],
} satisfies StreetStudy
