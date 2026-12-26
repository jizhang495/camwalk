import type { StreetStudy } from '../streetStudies'

// Cheddars Lane, the two display courts and Brickfields.
// Fronts placed by the mapped access drives (OSM Dec 2026), EA 2022
// heights except the southern showroom, where the survey misses the roof.
// John Banks confirms 39 and 40. Glazing divisions, workshop shutters,
// painted fascia bands and back walls are estimates.
// https://www.johnbanks.co.uk/locations/honda-cambridge
// https://www.johnbanks.co.uk/locations/hyundai-cambridge
export default {
  blocks: [
    [
      'w1249994283',
      'store',
      {
        front: 2,
        eaves: 3.7,
        parapet: 0.13,
        wall: 'brick:#966044',
        door: '#525758',
        garageDoor: '#8d928f',
        walls: { 0: ['sL'], 1: ['.s'], 2: ['Gd'] },
      },
    ],
    // Deeper on the right where the workshop reaches back to the lane.
    [
      'w137328977',
      'store',
      {
        front: 0,
        eaves: 4.4,
        ridge: 6.4,
        roof: 'gable',
        wall: 'zinc:#beaca0',
        cover: 'zinc:#727776',
        frame: '#393c40',
        door: '#344651',
        garageDoor: '#8c9394',
        bands: [
          [3.73, 0.83, 'zinc:#665449'],
          [4.24, 0.14, 'zinc:#b3b5ad'],
        ],
        walls: { 0: ['XXXXXDXX.WGG'], 1: ['.ss.sL'], 2: ['G.GLd'], 3: ['.w'], 4: ['ss.XXD'], 5: ['XXXX'] },
        sizes: { G: [3.32, 3.02, 0] },
        widths: { 0: [1, 1, 1, 1, 1, 0.9, 1, 1, 0.47, 0.9, 1.4, 1.4] },
        bars: [
          { edge: 0, deep: 13.5 },
          { edge: 2, deep: 20, ridges: 'across' },
        ],
        roofLights: 5.4,
        canopy: 'slab',
        paths: undefined,
      },
    ],
    [
      'w137329823',
      'store',
      {
        front: 2,
        eaves: 4.4,
        ridge: 6.45,
        roof: 'gable',
        ridges: 'across',
        wall: 'zinc:#d9dad5',
        cover: 'zinc:#7f8784',
        frame: '#51565b',
        door: '#596468',
        garageDoor: '#a5a6a3',
        bands: [
          [3.76, 0.86, 'zinc:#ecece7'],
          [3.39, 0.15, 'zinc:#b33233'],
        ],
        walls: { 2: ['XXXXDXXXX'], 3: ['XXX.Wd'], 0: ['.ss.Lss.'], 1: ['GGL.s'] },
        canopy: 'slab',
        sizes: { G: [3.55, 3.02, 0] },
        roofLights: 5.5,
        paths: undefined,
      },
    ],
    // White metal and timber flanking the recessed approach in the
    // church's own exterior photo https://www.citychurchcambridge.org.uk/
    // Model the turning court and the prominent canopy, without posts in it.
    [
      'w137328978',
      'store',
      {
        front: 4,
        eaves: 3.8,
        ridge: 7.4,
        roof: 'gable',
        cover: 'zinc:#798184',
        wall: 'zinc:#e4e2dc',
        door: '#3c464a',
        frame: '#454c50',
        walls: {
          0: ['w.'],
          1: ['s'],
          2: ['.wXXW'],
          3: ['XXDX.w'],
          4: ['.ww..ww.'],
          5: ['..s.s.L..ss.'],
          6: ['.s.s.L.'],
          7: ['w.s'],
          9: ['L.s'],
          10: ['w.ws'],
        },
        clad: { 2: ['ttttt'], 3: ['tttt..'] },
        finishes: { t: 'plank:#a97651' },
        bars: [
          { edge: 4, deep: 32, more: [0.45, 0.58], ridges: 'across' },
          { edge: 2, deep: 15.5, more: [6.7, 1.2], ridge: 5.45 },
        ],
        canopy: 'slab',
        paths: undefined,
      },
    ],
    // Paired sheds with a blind shared wall. Daylight and loading
    // off the eastern yard, smaller openings towards the back.
    [
      'w137329822',
      'store',
      {
        front: 0,
        eaves: 4,
        ridge: 5.2,
        roof: 'gable',
        ridges: 'across',
        wall: 'brick:#925e44',
        cover: 'zinc:#838786',
        garageDoor: '#506479',
        door: '#384856',
        walls: { 0: ['GdW'], 1: ['.s.s.'], 2: ['.ssL'] },
        widths: { 0: [1.6, 0.62, 1] },
        roofLights: 4.2,
        paths: undefined,
      },
    ],
    [
      'w137329827',
      'store',
      {
        front: 0,
        eaves: 3.9,
        ridge: 5.2,
        roof: 'gable',
        ridges: 'across',
        wall: 'brick:#9e6952',
        cover: 'zinc:#838786',
        garageDoor: '#739187',
        door: '#275552',
        walls: { 0: ['WdWG'], 2: ['L.ss'], 3: ['.s.s'] },
        widths: { 0: [1, 0.66, 1, 1.65] },
        roofLights: 4.2,
        paths: [
          [
            [4, -0.4],
            [4, -4.2],
          ],
        ],
      },
    ],
    [
      'w137329825',
      'store',
      {
        front: 1,
        eaves: 4.4,
        ridge: 5.4,
        roof: 'gable',
        wall: 'brick:#a16f55',
        cover: 'zinc:#686c6c',
        door: '#505157',
        garageDoor: '#444951',
        frame: '#474849',
        walls: { 1: ['XdX'], 2: ['.s.s.'], 3: ['dL.'], 0: ['GG.WW'] },
        bands: [
          [3.62, 0.65, 'zinc:#353739'],
          [3.24, 0.13, 'zinc:#bf4d38'],
        ],
        paths: undefined,
      },
    ],
  ],
} satisfies StreetStudy
