import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// West side of Hills Road at Homerton Street. Cambridge City Council,
// Suburbs and Approaches: Hills Road (2012), p.23 and photo of The Levels.
// https://www.greatercambridgeplanning.org/media/3q2l5vvm/suburbs-and-approaches-hills-road.pdf
// Ochre brick wings flank the higher glazed stair and balcony wall. The
// rolled crown is simplified to a low metal roof over a recessed floor.
// Geometry from OSM 774e0cc2a and the EA 2022 lidar composite. East wing height,
// glazing, floor divisions, colours, plant and hidden elevations estimated.

const levels: BlockOptions = {
  wall: 'gault:#bc9463',
  base: 'brick:#9e7150',
  cover: 'zinc:#818387',
  gutter: '#464747',
  rail: 'glass:#687d85',
  frame: '#41474b',
  canopy: 'slab',
  trim: '#d1cbbf',
  slab: '#b3afa6',
  balcony: [1.07],
  pitch: 3.28,
  parapet: 0.36,
  panel: 'zinc:#58616b',
  door: '#46515c',
  paths: false,
  bands: [[3.13, 0.14, 'render:#c1b8a6']],
  sizes: { F: [1.88, 2.11, 2], w: [1.22, 1.66, 2] },
}
export default {
  blocks: [
    [
      'w159692927',
      'cityFlats',
      {
        ...levels,
        front: 2,
        eaves: 13.7,
        ridge: 13.7,
        floors: 5,
        top: { back: 1.68, high: 2.84, wall: 'zinc:#717677', roof: 'mono', rise: 0.72, usual: ['FFwF'] },
        walls: { 2: ['FPBwwBPF', 'FPFwwFPF'], 3: ['BwnwwB', 'FwnwwF'], 0: ['wBFwnFBw', 'wFFwnFFw'] },
        plant: [[4.4, 12.53, 3.27, 4.44, 1.1]],
      },
    ],
    [
      'w173299564',
      'cityFlats',
      {
        ...levels,
        front: 6,
        eaves: 17,
        ridge: 17,
        floors: 6,
        wall: 'gault:#b99461',
        balcony: [1.32],
        widths: { 6: [3.1, 3.64, 3, 2.27, 2.27, 3, 3.64, 3] },
        walls: { 6: ['wFBggBFw', 'wFFgDFFw'], 5: ['wn'], 0: ['BFw', 'FFw'] },
        finishes: { z: 'zinc:#6c737a' },
        clad: { 6: ['..zzzz..'] },
        plant: [
          [12.4, 10.25, 6.1, 7.52, 1.92],
          [6.87, 11.35, 2.93, 4.41, 0.86],
        ],
        bands: [
          [3.12, 0.17, 'render:#c5bdad'],
          [16.67, 0.22, 'zinc:#879298'],
        ],
        paths: [
          [
            [13.55, 0],
            [13.55, -4.05],
          ],
        ],
      },
    ],
    [
      'w173299563',
      'cityFlats',
      {
        ...levels,
        front: 3,
        eaves: 14.39,
        ridge: 14.39,
        floors: 5,
        walls: {
          3: ['BPFwFBP', 'FPFwFFP'],
          4: ['Fw'],
          1: ['wP'],
          0: ['FwBPw', 'FwFPw'],
          9: ['nwwWn'],
        },
        top: { back: 1.11, high: 2.62, wall: 'zinc:#767d80', usual: ['wFF'] },
      },
    ],
    // The council survey identifies a surviving piece of early C20
    // terrace between the apartments and the lodge. The stepped fronts
    // look south while a shallower gable faces the main road.
    [
      'w173297363',
      'store',
      {
        front: 3,
        roof: 'gable',
        eaves: 6.2,
        ridge: 8.1,
        floors: 2,
        wall: 'gault:#bda87c',
        cover: 'slate:#62646a',
        frame: '#eee9dd',
        trim: '#f6ebd3',
        lintel: 'brick:#904a36',
        glazing: 'bars',
        canopy: 'hood',
        door: '#35474c',
        bars: [
          { at: [0, 11.2, 0, 9.61], ridges: 'across' },
          { at: [1.58, 9.13, 9.35, 15.7], ridges: 'across' },
          { at: [1.63, 5.51, 15.5, 18.72], roof: 'lean', eaves: 2.56, ridge: 3.49 },
        ],
        walls: { 3: ['ww.w', 'ww.s'], 2: ['wnw', 'wdw'], 0: ['wws', 'dw.'], 4: ['.w.s'], 6: ['wn'], 8: ['s'] },
        stacks: [
          [5.6, 1.1, 4],
          [5.6, 8.93, 4],
        ],
        bands: [[2.97, 0.16, 'brick:#965541']],
        paths: [
          [
            [0, 4.66],
            [-3.52, 4.66],
          ],
          [
            [1.63, 17.18],
            [-2.44, 17.18],
          ],
        ],
      },
    ],
    [
      'w165231547',
      'store',
      {
        front: 3,
        roof: 'hip',
        eaves: 5.8,
        ridge: 7.3,
        floors: 2,
        wall: 'brick:#a1694c',
        cover: 'plain:#794c3d',
        frame: '#f2e9d4',
        gutter: '#393736',
        door: '#243f40',
        canopy: 'hood',
        walls: { 3: ['Wn', 'Wd'], 1: ['wn', 'Ww'], 0: ['wn', 'wn'], 4: ['ww.', 'ww.'], 5: ['wsw', 'sww'] },
        stacks: [[0.45, 4.26, 3]],
        bands: [[2.78, 0.19, 'gault:#dbbf8f']],
        glazing: 'bars',
        paths: [
          [
            [3.9, 0],
            [3.9, -3.27],
          ],
        ],
      },
    ],
  ],
} satisfies StreetStudy
