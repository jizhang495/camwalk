import type { StreetStudy } from '../streetStudies'

// Madingley Road, west from Conduit Head Road. At the north side The
// Redwoods presents two fronts at an angle, joined on the mapped plan.
// A pale horizontal frame with recessed dark glazing and a setback roof.
// https://www.cambridge2000.com/cambridge2000/html/2020/PA0720093.html
// https://www.wadys.co.uk/residential-the-redwoods/
// Heights from the EA 1 m composite. The shared footprint simplifies the
// gap between the blocks. Balcony depths, windows, neighbouring materials
// and the entrance positions are estimates.
export default {
  blocks: [
    [
      'w860345525',
      'boxFlats',
      {
        front: 7,
        floors: 2,
        eaves: 7.6,
        ground: 3.95,
        parapet: 0.28,
        base: 'render:#d4cec1',
        wall: 'render:#e7e2d7',
        frame: '#3c4141',
        panel: 'zinc:#625f58',
        piers: 0.16,
        head: 3.03,
        slab: '#dad8cf',
        balcony: [1.2],
        rail: 'glass',
        usual: ['F'],
        walls: {
          7: ['BFFBgBFFB', 'XFFXDXFFX'],
          1: ['FFBFFB', 'FFDFFF'],
          2: ['BFFBFF', 'XFFXFF'],
          3: ['FFBFFBFF', 'FFFFFFFF'],
          5: ['FFBFFBFF', 'FFFFFFFF'],
          6: ['PPgPP', 'PXDPP'],
          0: ['FFF'],
          4: ['FFFF'],
        },
        sizes: { F: [1.85, 2.6, 2] },
        bands: [
          [3.81, 0.34, 'render:#ece7db'],
          [7.35, 0.3, 'render:#ece7db'],
        ],
        top: {
          back: 2.04,
          high: 3.8,
          wall: 'zinc:#64635f',
          usual: ['FF'],
          walls: { 7: ['XFFXFFX'], 2: ['XFFXFF'] },
          overhang: 0.39,
        },
        paths: false,
      },
    ],
    [
      'w176206725',
      'gardenCourt',
      {
        front: 3,
        floors: 3,
        eaves: 8.2,
        ridge: 10.9,
        wall: 'gault:#b29c7c',
        cover: 'concrete:#5e524a',
        frame: '#ece7da',
        glazing: 'top',
        walls: { 3: ['wWgwW', 'wWDwW'], 0: ['WwwwwW'], 2: ['wwwwww'], 1: ['wnww'] },
        usual: ['w'],
        door: '#37484e',
        canopy: 'slab',
        paths: false,
      },
    ],
    [
      'w176206696',
      'gardenCourt',
      {
        front: 3,
        floors: 2,
        eaves: 5.7,
        ridge: 8.4,
        roof: 'gable',
        ridges: 'across',
        wall: 'brick:#a87051',
        cover: 'plain:#754c42',
        frame: '#ede9df',
        glazing: 'bars',
        walls: { 3: ['wwn', 'wwd'], 0: ['www..w'], 2: ['wn.ww'], 1: ['wWw'] },
        usual: ['.'],
        door: '#435949',
        stacks: [
          [3.49, 4.82, 3],
          [3.49, 13.62, 2],
        ],
        paths: false,
      },
    ],
    [
      'w1127528170',
      'store',
      { front: 1, eaves: 2.57, wall: 'brick:#8f624c', walls: { 1: ['L'] }, door: '#455545', paths: false },
    ],
  ],
} satisfies StreetStudy
