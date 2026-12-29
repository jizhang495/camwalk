import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Elsworth Place, north side of the cul-de-sac, with its backs to the
// service way. OSM 774e0cc2a, EA 2022 lidar composite and Bidwells CAM260124
// (No 2, for the brick and tiled character of the street).
// https://homes.bidwells.co.uk/properties/elsworth-place-cambridge/rps_bid-CAM260124/
// Also Cambridge City Council's Suburbs and Approaches, Hills Road
// (2012), p.22, for the gault tones on the Hills Road approach.
// https://www.greatercambridgeplanning.org/media/3q2l5vvm/suburbs-and-approaches-hills-road.pdf
// The doors face south into the original notches. Estimate the pattern
// from three equal pairings with 5 to 6 m wide entrance courts. Window
// divisions, colours, stack positions and the end extensions are inferred.

const close: BlockOptions = {
  floors: 2,
  wall: 'gault:#b9986b',
  roof: 'gable',
  cover: 'plain:#7b513f',
  frame: '#ece4d4',
  glazing: 'top',
  gutter: '#33312d',
  trim: '#ece1cf',
  canopy: 'hood',
  door: '#3d5255',
  lintel: 'brick:#8e4d39',
  stackWall: 'gault:#ad895f',
  bands: [[2.82, 0.12, 'gault:#ccad7e']],
  sizes: { W: [2.39, 1.25, 3], w: [1.46, 1.28, 2] },
}
// John Sutton, 1 February 2021, looking into the bend from Hills Road.
// https://www.geograph.org.uk/photo/6743615
// Two pairs of gables in ochre brick, pale panels over the recessed doors,
// dark casements and short runs of overlapping tile above the lower windows.
// Estimate the projection and depth of each hood from the width of the glass.
// U and V are the window centre on the wall in the frame of edge 8.
function windowHood(u: number, v: number): NonNullable<BlockOptions['add']>[number] {
  return {
    at: [u - 1.12, u + 1.12, v - 0.62, v + 0.04],
    above: 2.26,
    eaves: 2.46,
    ridge: 3.02,
    roof: 'mono',
    overhang: 0.05,
    wall: 'board:#42382e',
    street: ['.'],
  }
}

export default {
  blocks: [
    [
      'w172139888',
      'store',
      {
        front: 8,
        floors: 2,
        eaves: 5.7,
        ridge: 8.1,
        roof: 'gable',
        wall: 'brick:#99743a:#837450:0.82',
        cover: 'concrete:#514b42',
        frame: '#362e28',
        sill: '#704636',
        glazing: 'plain',
        gutter: '#302d28',
        trim: '#494039',
        door: '#71302d',
        sizes: { W: [2.02, 1.42, 3], w: [1.55, 1.36, 3], n: [0.87, 1.28, 2] },
        // Keep the long ridge and the previous peak heights of the two
        // broad cross roofs. Each now falls to a valley between the homes.
        bars: [
          { at: [-24.36, 19.77, 2.69, 9.93], ridges: 'along' },
          { at: [-24.21, -19.99, -1.19, 6.08], ridges: 'across', ridge: 7.72 },
          { at: [-14.44, -6.29, -0.29, 6.91], roof: 'zigzag', gables: 2, ridge: 8.4 },
          { at: [0.04, 8.98, 0, 6.91], roof: 'zigzag', gables: 2, ridge: 8.66 },
          { at: [15.13, 19.92, 0.21, 7.28], ridges: 'across', ridge: 7.68 },
          { at: [15.06, 22.43, 7.21, 11.72], roof: 'lean', eaves: 2.48, ridge: 3.28 },
        ],
        walls: {
          0: ['w', 'W'],
          2: ['nn', 'dd'],
          3: ['.', 'n'],
          4: ['ww', 'WW'],
          6: ['nn', 'dd'],
          7: ['.', 'n'],
          8: ['ww', 'WW'],
          10: ['nn', 'dd'],
          12: ['w', 'W'],
          13: ['wn', 'sw'],
          14: ['s'],
          16: ['dw'],
          18: ['WwnWwnWwnWwn', 'WdwwdWWdwwdW'],
          19: ['nsw', 'ns.'],
        },
        finishes: { r: 'render:#e1ded7' },
        clad: { 2: ['r', '.'], 6: ['r', '.'], 10: ['r', '.'] },
        add: [
          windowHood(-12.39, -0.32),
          windowHood(-8.31, -0.33),
          windowHood(2.25, 0),
          windowHood(6.76, 0),
          windowHood(17.57, 0.21),
        ],
        stacks: [
          [-17.07, 6.36, 4],
          [-3.2, 6.36, 4],
          [11.87, 6.36, 4],
        ],
        paths: [
          [
            [-18.56, 2.25],
            [-18.56, -4.73],
          ],
          [
            [-15.83, 2.31],
            [-15.83, -5.02],
          ],
          [
            [-4.82, 2.84],
            [-4.82, -3.28],
          ],
          [
            [-1.71, 2.87],
            [-1.71, -2.92],
          ],
          [
            [10.48, 3.7],
            [10.48, -3.37],
          ],
          [
            [13.42, 3.76],
            [13.42, -4.27],
          ],
        ],
      },
    ],
    [
      'w172139886',
      'store',
      {
        ...close,
        front: 1,
        eaves: 5.7,
        ridge: 8.3,
        door: '#4e493f',
        // Matching grey-brown tiles and dark joinery are estimates for
        // the partly obscured return just past the last gable in Sutton's view.
        cover: 'concrete:#554e45',
        frame: '#40362d',
        trim: '#4d443c',
        lintel: 'gault:#ae885a',
        bars: [
          { at: [-0.19, 7.24, 0, 8.55], ridges: 'along' },
          { at: [-0.22, 3.06, 8.41, 11.48], eaves: 2.41, ridge: 3.32, roof: 'lean' },
        ],
        walls: { 1: ['Wnw', 'Wdw'], 2: ['.ws'], 3: ['w'], 4: ['s'] },
        stacks: [[5.97, 4.31, 3]],
        paths: [
          [
            [3.61, 0],
            [3.61, -2.95],
          ],
        ],
      },
    ],
    [
      'w174447860',
      'store',
      {
        ...close,
        front: 2,
        eaves: 6.3,
        ridge: 8.3,
        door: '#363d49',
        roof: 'hip',
        wall: 'gault:#bb9c71',
        cover: 'plain:#784f40',
        gablets: [[2, 0.26, 3.37, 1.39]],
        walls: { 0: ['n', 'd'], 2: ['Ww', 'WW'], 3: ['wn', 'wn'], 5: ['s'] },
        paths: [
          [
            [-1.85, 1.79],
            [-1.85, -2.58],
          ],
        ],
        stacks: [[5.42, 2.84, 2]],
      },
    ],
    // No. 151 Hills Road. Mr Ignavy, 14 March 2026.
    // https://www.geograph.org.uk/photo/8271460
    // The white frontage at edge 9 has one low eave. EA returns rise
    // from about 3 m to the high range behind the two dormers.
    [
      'w172139893',
      'store',
      {
        ...close,
        front: 9,
        eaves: 6.1,
        ridge: 8.5,
        wall: 'painted:#f1efe7',
        cover: 'slate:#67666c',
        stackWall: 'gault:#a79371',
        frame: '#472523',
        trim: '#3d302b',
        door: '#552725',
        glazing: 'plain',
        lintel: 'painted:#efece2',
        canopy: 'none',
        bands: [],
        sizes: { ...close.sizes, W: [2.31, 1.23, 4], D: [2.23, 2.24, 2] },
        bars: [
          { at: [-0.41, 6.3, 7.8, 27.52], ridges: 'across' },
          { at: [8.5, 20, 0, 13.68], ridges: 'along', roof: 'hip', ridge: 8.5 },
          { at: [19.78, 22.98, 5.13, 13.68], roof: 'lean', eaves: 2.9, ridge: 3.51 },
          {
            at: [-0.41, 8.54, 0, 13.68],
            ridges: 'along',
            eaves: 2.94,
            rearEaves: 6.1,
            ridgeAt: 7.8,
            ridge: 8.5,
            cover: 'plain:#594033',
          },
        ],
        walls: {
          9: ['...', 'WD.'],
          1: ['wwnW', 'wWdw'],
          4: ['wds'],
          5: ['Wwnsw', 'Wwdww'],
          6: ['wsww', 'wdww'],
          7: ['s.'],
          8: ['.wwsw.ww', 'swdsw.wd'],
        },
        stacks: [
          [3.08, 21.9, 4],
          [15.67, 7.76, 4],
        ],
        paths: [
          [
            [4, 0],
            [4, -6.45],
          ],
        ],
      },
    ],
  ],
} satisfies StreetStudy
