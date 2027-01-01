import type { BlockOptions } from './homeBlocks'
import type { Finish } from './homeTypes'

// The maisonettes either side of Chatsworth and Carisbrooke have separate
// front and back doors in a low wing. A square bay projects through both
// storeys and carries a strip of hanging tiles below the upper window.
// https://www.rightmove.co.uk/properties/96186195
// https://www.rightmove.co.uk/house-prices/details/42ca0829-d1a2-4544-8918-556ffaa74e35
// Two existing mapped paths meet the wing. Put the doors in
// their actual edges, so the path to the back door stays beside the wing.
type Projection = NonNullable<BlockOptions['add']>[number]

function tiledBay(middle: number, tile: Finish, rear = false): Projection {
  const face = rear ? 2 : 0
  return {
    at: [middle - 1.24, middle + 1.24, rear ? 10.8 : -0.39, rear ? 11.48 : 0.12],
    eaves: 5.37,
    ridge: 5.37,
    floors: 2,
    roof: 'flat',
    overhang: 0.045,
    cover: 'zinc:#6b6761',
    head: 2.37,
    street: ['.'],
    walls: { [face]: ['W'] },
    sizes: { W: [2.29, 1.31, 3] },
    finishes: { t: tile },
    clad: { [face]: ['t', '.'], 1: ['t', '.'], 3: ['t', '.'] },
  }
}

// Pairs west of the road and the buff pair across the green have flat
// slab hoods over separate entrances on the gables. Two mapped paths
// already reach each return, at 5.3 and 8 m behind the front wall.
// https://www.onthemarket.com/details/16757992/
// https://www.rightmove.co.uk/house-prices/details/63994740-c60b-478a-b99b-76d9b393dcbd
// White render to the garden follows the photograph of No. 11.
// https://media.onthemarket.com/properties/9750302/1334958911/document-0.pdf
export function panelled(side: 'left' | 'right', front: 0 | 2 | 3 = 0): BlockOptions {
  const left = side === 'left'
  const back = (front + 2) % 4
  const end = (front + (left ? 3 : 1)) % 4
  return {
    front,
    roof: 'gable',
    ridges: 'along',
    floors: 2,
    eaves: 5.55,
    ridge: 7.64,
    overhang: 0.19,
    wall: 'brick:#a17457',
    cover: 'concrete:#665d51',
    crest: '#756956',
    frame: '#eeeee7',
    head: 2.24,
    glazing: 'top',
    sill: '#e0ddd2',
    gutter: '#dfddd2',
    canopy: 'slab',
    slab: '#dedbcf',
    door: '#4b3b33',
    sizes: { W: [2.16, 1.32, 3], w: [1.39, 1.31, 2], s: [0.84, 0.79, 1] },
    finishes: { p: 'render:#deded5', b: 'board:#795442' },
    usual: ['.'],
    walls: {
      [front]: [left ? '.w.W.' : '.W.w.'],
      [end]: left ? ['..wss.', '.d.ds.'] : ['.ssw..', '.sd.d.'],
      [back]: left ? ['Ww', 'Ws'] : ['wW', 'sW'],
    },
    widths: {
      [front]: left ? [0.98, 1.91, 0.82, 2.53, 0.56] : [0.56, 2.53, 0.82, 1.91, 0.98],
      [end]: left ? [1.95, 1.43, 1.13, 1.45, 1.3, 3.35] : [3.35, 1.3, 1.45, 1.13, 1.43, 1.95],
    },
    clad: {
      [front]: [left ? '...p.' : '.p...'],
      [end]: ['..bb..', '......'],
      [back]: ['pp'],
    },
    stacks: left ? [] : [[0.61, 5.29, 1]],
    paths: false,
  }
}

export function bayedMaisonettes(
  side: 'left' | 'right',
  front: 3 | 5 | 6 | 7,
  width: number,
  board: Finish,
  tile: Finish
): BlockOptions {
  const left = side === 'left'
  // The eight-edge outline starts on the entrance wing in Farringford
  // Close. Count round from its street front in the same direction.
  const back = (front + (left ? 2 : 6)) % 8
  const wing = (front + (left ? 5 : 3)) % 8
  const near = (front + (left ? 7 : 1)) % 8
  const bayAt = left ? width - 2.13 : 2.13
  return {
    front,
    roof: 'gable',
    ridges: 'along',
    floors: 2,
    eaves: 5.51,
    ridge: 7.23,
    overhang: 0.16,
    wall: 'brick:#9c624a',
    cover: 'concrete:#665a49',
    frame: '#edece1',
    glazing: 'top',
    sill: '#cdc9b5',
    door: '#e6e5db',
    gutter: '#38373a',
    canopy: 'none',
    finishes: { b: board },
    sizes: { w: [1.44, 1.35, 2], s: [1.11, 0.75, 2] },
    bars: [
      { at: [0, width, 0, 11.1] },
      { at: [left ? -2.32 : width - 0.26, left ? 0.23 : width + 2.31, 5.56, 9.24], eaves: 2.33, ridge: 3.53 },
    ],
    usual: ['.'],
    walls: {
      [front]: [left ? 'w.' : '.w'],
      [back]: [left ? '.w' : 'w.'],
      [near]: left ? ['ss.', 's..'] : ['.ss', '..s'],
      [(wing + 7) % 8]: ['.', 'd'],
      [(wing + 1) % 8]: ['.', 'd'],
    },
    clad: { [front]: ['bb', '..'], [back]: ['bb', '..'] },
    add: [tiledBay(bayAt, tile), tiledBay(bayAt, tile, true)],
    stacks: left ? [[width - 1.08, 5.56, 1]] : [],
    paths: false,
  }
}
