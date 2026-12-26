import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// Churchill Road, north side. David Roberts' 1967 brick and concrete Wolfson
// ranges have 20 maisonettes and 20 upper flats looking into the play court.
// The 2010 alterations included new glazing, insulation and solar hot water.
// https://www.5thstudio.co.uk/projects/wolfson-flats-churchill-college/
// https://www.youtube.com/watch?v=cHpBzT_u5ws (College, 15 September 2023)
// OSM original edges and EA 2022 roof heights, 7.8–7.9 m. The split into
// six, eight and six doors, panel colours, solar positions and secondary
// lights are estimates. The short flags run from each estimated threshold
// to the corresponding segment of w148247913.2, leaving its corners open.
const wolfson: BlockOptions = {
  floors: 3,
  roof: 'flat',
  eaves: 7.8,
  ridge: 7.8,
  wall: 'brick:#9b745d',
  frame: '#ede6d9',
  cover: 'felt:#686765',
  trim: '#7d817f',
  panel: 'board:#94704e',
  canopy: 'none',
  door: '#514037',
  parapet: 0.15,
  head: 2.23,
  sizes: { W: [2.3, 1.46, 3], w: [1.32, 1.38, 2], F: [1.46, 1.97, 2], P: [1.23, 1.65, 2] },
  bands: [
    [2.49, 0.14, 'render:#b9b5ab'],
    [5.12, 0.14, 'render:#b9b5ab'],
  ],
}
// 36 Storey's Way. The three 2019 buildings use Douglas fir, concrete,
// red clay and copper in a staggered group beside the western path.
// https://www.archdaily.com/982819/36-storeys-way-churchill-college-cottrell-and-vermeulen-architecture
// https://www.chu.cam.ac.uk/timeline/new-graduate-housing-opened/
// EA roof ranges below. The low slopes, band depths, asymmetrical bays,
// door positions and window recesses are interpretations. No windows
// on the party wall between Wallace (edge 2) and Boyd (edge 3).
const storeys: BlockOptions = {
  wall: 'plank:#985e3c',
  base: 'render:#aaa79e',
  panel: 'plank:#bb8253',
  cover: 'zinc:#738f81',
  frame: '#493d32',
  trim: '#587469',
  gutter: '#5d7068',
  sill: '#bcb6a5',
  canopy: 'none',
  paths: false,
  overhang: 0.13,
  sizes: { P: [1.45, 1.93, 2], F: [1.93, 2.27, 2] },
  bands: [[3.03, 0.16, 'render:#c4beb0']],
}
export default {
  blocks: [
    [
      'w148247900',
      'councilFlats',
      {
        ...wolfson,
        front: 0,
        solar: 8,
        paths: [
          [
            [4.26, 0],
            [5.25, -3.77],
          ],
          [
            [9.95, 0],
            [9.95, -3.91],
          ],
          [
            [15.64, 0],
            [15.64, -4.09],
          ],
          [
            [21.32, 0],
            [21.32, -4.26],
          ],
          [
            [27.01, 0],
            [27.01, -4.43],
          ],
          [
            [32.69, 0],
            [28.61, -6.34],
          ],
        ],
        walls: {
          0: ['PwPwPwPwPwPw', 'WwWwWwWwWwWw', 'WdWdWdWdWdWd'],
          1: ['s..', 's..', '...'],
          2: ['WwWwWwWwWwWw', 'wWwWwWwWwWwW', 'wFwFwFwFwFwF'],
          3: ['.gg', '.gg', '.gg'],
        },
      },
    ],
    [
      'w148247905',
      'councilFlats',
      {
        ...wolfson,
        front: 1,
        solar: 14,
        paths: [
          [
            [1.42, 0],
            [5.91, -9.14],
          ],
          [
            [7.09, 0],
            [8.72, -6.87],
          ],
          [
            [12.77, 0],
            [12.77, -6.92],
          ],
          [
            [18.45, 0],
            [18.45, -6.98],
          ],
          [
            [24.12, 0],
            [24.12, -7.05],
          ],
          [
            [29.8, 0],
            [29.8, -7.12],
          ],
          [
            [35.47, 0],
            [35.47, -7.18],
          ],
          [
            [41.15, 0],
            [41.15, -7.25],
          ],
        ],
        walls: {
          1: ['wPwPwPwPwPwPwPwP', 'wWwWwWwWwWwWwWwW', 'dWdWdWdWdWdWdWdW'],
          2: ['.s.'],
          3: ['gWwWwWwWwWwWwWwWwg', 'gWwWwWwWwWwWwWwWwg', 'gFwFwFwFwFwFwFwFwg'],
          4: ['.g.'],
          5: ['W.', 'F.'],
        },
      },
    ],
    [
      'w148247899',
      'councilFlats',
      {
        ...wolfson,
        eaves: 7.9,
        ridge: 7.9,
        front: 6,
        solar: 8,
        paths: [
          [
            [1.4, 0],
            [5.11, -4.2],
          ],
          [
            [7.01, 0],
            [7.01, -2.68],
          ],
          [
            [12.61, 0],
            [12.61, -2.71],
          ],
          [
            [18.22, 0],
            [18.22, -2.73],
          ],
          [
            [23.82, 0],
            [23.82, -2.76],
          ],
          [
            [29.43, 0],
            [29.43, -2.78],
          ],
        ],
        walls: {
          0: ['.'],
          1: ['gg.'],
          2: ['gWwWwWwWwWwWwg', 'gWwWwWwWwWwWwg', 'gFwFwFwFwFwFwg'],
          3: ['s..'],
          4: ['g.'],
          6: ['wPwPwPwPwPwP', 'wWwWwWwWwWwW', 'dWdWdWdWdWdW'],
          7: ['.'],
        },
      },
    ],
    [
      'w695857779',
      'slopeFlats',
      {
        ...storeys,
        front: 4,
        eaves: 9.5,
        ridge: 11.4,
        walls: {
          0: ['PPP.', 'PPPg', 'FWWg'],
          1: ['FPP', 'XWW'],
          3: ['.PP', 'nPP'],
          4: ['PPwPP', 'PPwPP', 'WWDFF'],
        },
        clad: { 4: ['aa.aa', 'aa.aa', '.....'] },
        finishes: { a: 'tile:#ad6647' },
      },
    ],
    [
      'w740980691',
      'slopeFlats',
      {
        ...storeys,
        front: 0,
        eaves: 10,
        ridge: 11.1,
        roof: 'lean',
        walls: { 0: ['PPPwPP', 'PPPwPP', 'WWFDXX'], 1: ['P.wP', 'PwwP'], 2: ['PPPPPP', 'PPPPPP', 'PWWWWP'] },
        clad: { 2: ['a....a', 'a....a', '......'] },
        finishes: { a: 'tile:#9e583a' },
      },
    ],
    [
      'w740980690',
      'slopeFlats',
      {
        ...storeys,
        floors: 2,
        front: 3,
        eaves: 6.9,
        ridge: 8,
        walls: { 0: ['PPwPP', 'WFWFW'], 1: ['n.PP', 'w.WW'], 2: ['PPw', 'PPw'], 3: ['PPPP', 'FDFX'] },
        clad: { 1: ['a.aa', '....'] },
        finishes: { a: 'tile:#a5603b' },
      },
    ],
  ],
} satisfies StreetStudy
