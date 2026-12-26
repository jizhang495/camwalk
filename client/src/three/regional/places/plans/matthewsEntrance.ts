import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The entrance of St Matthew's Gardens from York Street, with the lawns on both sides.
// Seen in photographs:
// - https://www.geograph.org.uk/photo/394222 (9 April 2007) and https://www.geograph.org.uk/photo/4025583
//   (April 2014): a name board on each side of the road, knee rails, young trees
// - https://www.geograph.org.uk/photo/4352984 (February 2015): both boards, the hedge and the rails
// - https://www.geograph.org.uk/photo/4813578 (20 June 2015) and https://www.geograph.org.uk/photo/5655022
//   (29 August 2017): the south lawn, the hedge at the corner
// - https://www.geograph.org.uk/photo/5708613 (16 March 2018): both lawns, trees bare

const mouth: Vec2 = [1601, -284.9],
  /** Direction of the entrance road, and of York Street from its mouth to the south. */
  inward: Vec2 = [0.943, -0.333],
  south: Vec2 = [0.264, 0.9645]
/** Metres along the entrance road, then to its north side. */
const road = (s: number, n: number): Vec2 => [
  mouth[0] + inward[0] * s + inward[1] * n,
  mouth[1] + inward[1] * s - inward[0] * n,
]
/** Metres along York Street, then to its east side. */
const york = (s: number, e: number): Vec2 => [
  mouth[0] + south[0] * s + south[1] * e,
  mouth[1] + south[1] * s - south[0] * e,
]

/** Clipped hedge round the northern corner. Line and height from the survey of 11 December 2019. */
export const cornerHedge = {
  line: [
    [1599.9, -302.6],
    [1600.3, -299.5],
    [1601.1, -296.5],
    [1601.8, -294.4],
    [1602.9, -293],
    [1604.3, -292.6],
    [1605.9, -292.9],
  ] as Vec2[],
  height: 1.75,
  depth: 1.35,
}
/**
 * Timber rails on short posts, about 2.5 m from post to post. The one on York Street
 * runs on beyond the pictures, and its length is an estimate. A second rail on the
 * north side, behind the paving there, is not drawn: the map has no such paving.
 */
export const rails: Vec2[][] = [
  [road(7.9, 5.5), road(10.2, 5.5)],
  [6.4, 8.9, 11.4, 13.9, 16.4].map((s) => york(s, 4.85)),
]
export const railHeight = 0.64
/** Middle of each name board, and the turn which lets it face the road. */
export const boards: [place: Vec2, turn: number][] = [
  [road(11.4, 5.4), 0.339],
  [road(5.5, -5.45), 0.339 + Math.PI],
]
export const board = { wide: 1.12, high: 0.21, top: 1.02 }

export default {
  bounds: [1598, -304, 1612, -269],
  // The map gives the places of the trees without a size, and the shared default is a tree of 8 to
  // 15 m, which hid both blocks of flats. The photographs show young trees with slim, pointed crowns.
  // The first on the south lawn is about 5.5 m high in 2015 and 6.5 m in 2017, measured by eye level.
  // The sizes below allow for a little growth since. The survey of 2019 caught no crown, because they
  // were bare. Sizes of single trees are estimates, and the kind of tree is not known.
  trees: [
    // South lawn, along the road and then behind
    [1609.6, -282.1, 7.4, 4.3],
    [1618.8, -285.4, 6.6, 3.9],
    [1628.4, -288.8, 6.2, 3.6],
    [1631.8, -285.6, 5.8, 3.4],
    [1609.3, -277.2, 6.9, 4.1],
    [1615.8, -279.4, 6.4, 3.8],
    [1624.2, -281.2, 6, 3.6],
    [1632.4, -281.2, 5.6, 3.2],
    [1619.6, -274.8, 6.5, 3.9],
    [1625.4, -276.1, 5.9, 3.4],
    // North lawn
    [1620.2, -299.2, 6.8, 4],
    [1627.8, -301.9, 6.3, 3.7],
    [1620.7, -303.6, 6, 3.5],
    [1627.9, -305.8, 5.8, 3.4],
    [1617.7, -306.9, 5.7, 3.3],
    [1627.1, -309.6, 5.6, 3.2],
  ],
  walls: [
    ['hedge', cornerHedge.line, cornerHedge.depth * 0.9, cornerHedge.height],
    ...rails.map((line, i): [string, Vec2[], number, number] => ['rail-' + i, line, 0.12, railHeight]),
    ...boards.map(([[x, z], turn], i): [string, Vec2[], number, number] => {
      const [u, v] = [(Math.cos(turn) * board.wide) / 2, (-Math.sin(turn) * board.wide) / 2]
      return [
        'board-' + i,
        [
          [x - u, z - v],
          [x + u, z + v],
        ],
        0.1,
        board.top,
      ]
    }),
  ],
} satisfies PlacePlan
