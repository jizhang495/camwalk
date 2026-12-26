import type { StreetStudy } from '../streetStudies'

// South side of Cranmer Road, King's College. Two new residences, built
// 2019. A three-storey brick villa to the street, and the long lower
// Stephen Taylor Building set at the back of the garden. The close piers,
// terracotta and pale framing recall the architect's garden elevation.
// https://www.passivhaustrust.org.uk/projects/detail/?cId=110
// Storey and wall heights follow the mapped levels and the EA survey.
// Bay counts, colours, roof pitch, access doors and service sides inferred.
export default {
  blocks: [
    [
      'w1302851206',
      'studentRooms',
      {
        front: 1,
        floors: 3,
        eaves: 8.9,
        ridge: 9.9,
        roof: 'hip',
        cover: 'zinc:#585451',
        crown: 4.7,
        wall: 'brick:#aa6245',
        panel: 'board:#874c39',
        frame: '#563f37',
        piers: 0.11,
        usual: ['F'],
        walls: { 1: ['FFPFFPF', 'FFPDFPF'], 0: ['PFFP'], 2: ['FPFP'], 3: ['FFPFFPF', 'XXPDXPF'] },
        bands: [
          [2.95, 0.155, 'brick:#8c4c36'],
          [5.89, 0.155, 'brick:#8c4c36'],
        ],
        door: '#564737',
        canopy: 'none',
        paths: false,
      },
    ],
    [
      'w1302851209',
      'studentRooms',
      {
        front: 9,
        floors: 2,
        eaves: 6.4,
        ridge: 7.3,
        roof: 'mono',
        cover: 'zinc:#73716c',
        wall: 'render:#ccc1ad',
        panel: 'tile:#af664c',
        frame: '#5f4941',
        piers: 0.23,
        usual: ['.'],
        walls: {
          9: ['PPPPPPPPXXXXPPPPPPPP', 'PPPDPPPPXDXDPPPPDPPP'],
          1: ['PPPPPPPP'],
          5: ['PPPPPPPP'],
          3: ['XXXX', 'XXDX'],
          8: ['PwwP'],
          10: ['PwwP'],
        },
        sizes: { P: [1.24, 2.2, 2] },
        bands: [
          [3.15, 0.24, 'render:#d6c9af'],
          [6.23, 0.24, 'render:#d6c9af'],
        ],
        head: 2.63,
        door: '#7c4e3b',
        canopy: 'none',
        paths: false,
      },
    ],
    // Grasshopper Lodge wraps the site's east end on Grange Road.
    [
      'w119225551',
      'gardenCourt',
      {
        front: 13,
        floors: 2,
        eaves: 7.7,
        ridge: 10.4,
        cover: 'plain:#704738',
        wall: 'brick:#ab6551',
        glazing: 'bars',
        lintel: 'brick:#af583f',
        walls: {
          13: ['wwwwWw', 'wwDwWw'],
          12: ['wwWww'],
          10: ['www'],
          8: ['ww'],
          5: ['wwww'],
          2: ['wwwww', 'wwwdw'],
          4: ['www'],
        },
        bars: [
          { at: [-0.1, 17.63, 0, 6.67] },
          { at: [-0.1, 15.13, 2, 17.1] },
          { at: [2.98, 11.95, 10, 28.1] },
          { at: [0.67, 10.66, 26.86, 37.33] },
          { at: [-2, 11, 33.88, 37.42], ridge: 9.31 },
        ],
        usual: ['n'],
        gablets: [
          [12, 0.51, 5.09, 2.68],
          [13, 0.73, 4.23, 2.31],
        ],
        stacks: [
          [12, 6, 4],
          [7.4, 20, 3],
          [5, 31, 4],
        ],
        door: '#364a41',
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
