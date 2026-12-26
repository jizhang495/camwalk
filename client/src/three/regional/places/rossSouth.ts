import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { broadTree } from '../castleEndTrees'
import { kerbside, type Kerbside } from '../kerbside'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { bollards as drawBollards, cycleLane, marksOn, pear, plantedBed, streetSigns } from '../rossRoad'
import type { Edge } from '../sturtonEdges'
import {
  bays,
  bed,
  bollards,
  east,
  end,
  island,
  laurel,
  lines,
  on,
  onto,
  screen,
  signs,
  trees,
  west,
} from './plans/rossSouth'

// The surface of Ross Street south of St Philip's Road and what stands on it. Photographs:
// - block-paved table with white triangles, double yellow lines and the mark for cycles at the
//   mouth of Mill Road: https://www.geograph.org.uk/photo/6927575 (3 October 2020)
// - cars half on tarmac pavements inside broken white marks on both sides, and the laurel
//   before 58 and 60:
//   https://www.geograph.org.uk/photo/7645964 (7 November 2023)
// - planted bed with a tree before 59, bollards with red bands, triangles on the ramp and the
//   white pierced wall beside 62: https://www.geograph.org.uk/photo/6307402 (27 October 2019)
// - the same from the other side with the no-entry signs:
//   https://www.geograph.org.uk/photo/5624391 (10 December 2017)
// - the trees in flower: https://www.geograph.org.uk/photo/6435737 (7 April 2020)
// Two of the trees are in the Environment Agency height survey of 11 December 2019. Estimated: the
// size of the beds, the ends of the bays and lines, and the pattern of the pierced blocks.
const way = 'w143755562'
const marks = marksOn(way, { [-1]: west, 1: east })
const side = (edge: Edge, mouths: Vec2[] = []): Kerbside => ({
  line: edge.map(([s, kerb, back]) => [s, kerb, kerb, back]),
  open: [[0, 5], ...mouths, [197.6, end + 1]],
  drives: [],
})

function pierced(k: Kit, a: Vec2, b: Vec2) {
  const w = length(a, b),
    n = Math.max(1, Math.round(w / 0.29)),
    white = 'render:#dfe1de'
  const [x, z] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  rigid(k, k.ground(x, z), () =>
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      k.box(w / 2, 0.33, 0, w, 0.76, 0.1, white)
      k.box(w / 2, 1.035, 0, w + 0.04, 0.05, 0.15, white)
      for (let i = 0; i < n; i++) {
        const u = ((i + 0.5) * w) / n,
          h = w / n / 2
        k.box(u - h + 0.02, 0.86, 0, 0.04, 0.3, 0.09, white)
        // One lozenge in each block.
        for (const [p, q] of [
          [-1, 1],
          [1, 1],
          [1, -1],
          [-1, -1],
        ])
          k.rod(u + p * h * 0.92, 0.86, 0, u, 0.86 + q * 0.135, 0, 0.022, '#dfe1de', 4)
      }
      k.box(w - 0.02, 0.86, 0, 0.04, 0.3, 0.09, white)
    })
  )
}

const place: Place = {
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, -1, side(west))
    kerbside(k, f, index, section, 1, side(east, [[33.2, 39.6]]))
    streetParking(k, f.id, index)
  },
  *paint(k) {
    terrain(k, () => {
      marks.band(k, 6.3, 9.6, 'setts:#c4c1ba', -0.005)
      marks.teeth(k, 5, 6.2, [-0.9, 0.75])
      marks.teeth(k, 187.4, 188.6, [0.5, 2.5])
      for (const [which, from, to] of lines) marks.double(k, which, from, to)
      for (const [which, from, to] of bays) marks.bay(k, which, from, to, onto)
      const [a, b] = [on(14, 2), on(12, 2)]
      cycleLane(k, on(13, 1.9), Math.atan2(a[0] - b[0], a[1] - b[1]))
    })
    yield
    plantedBed(k, bed)
    plantedBed(k, island, 0.46, 4)
    for (const tree of trees) {
      broadTree(k, { ...pear, ...tree })
      yield
    }
    const [x, z] = laurel.at
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.05, z], laurel.wide, laurel.high, foliage('#5f8238'), { size: 0.42, sides: 8, seed: 2 })
    )
    drawBollards(k, bollards)
    streetSigns(k, signs)
    screen.slice(1).forEach((b, i) => pierced(k, screen[i], b))
  },
}
export default place
