import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { broadTree } from '../castleEndTrees'
import { spears } from '../groveJudgeParts'
import type { Place } from '../placePainters'
import { alongParts } from '../placeParts'
import { agedWall, ivy } from '../tennisCourtWall'
import {
  at,
  copper,
  door,
  end,
  green,
  high,
  lamp,
  left,
  low,
  pier,
  piers,
  rail,
  right,
  shoulder,
  shrub,
  sill,
  start,
  thickness,
  yaw,
} from './plans/fellowsGarden'

// Both dated views in the plan show weathered gault, a low brick sill
// under screened spear railings and a curved shoulder on the north flank.
const brick = 'stock:#b7ae91',
  cap = 'stock:#948874',
  black = 'enamel:#242628'
const front = (u: number) => at(u, -thickness / 2)
const stock = { depth: thickness, brick: () => brick, coping: cap, soot: 0.98 }

function* southWall(k: Kit) {
  const from = left - pier / 2
  yield* agedWall(k, [front(from), front(start)], {
    ...stock,
    high: () => high,
    doors: [{ ...door, at: from - door.at }],
    seed: 5,
  })
  // The small green leaf in the October view is shut. Its position on the
  // stub is estimated, separate from the WC entrance inside the college.
  const [x, z] = at(door.at)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      const paint = 'enamel:#294d3d'
      k.box(0, 0.9, 0.04, door.w + 0.015, 2.26, 0.075, paint)
      for (const side of [-1, 1]) k.box(side * 0.407, 0.91, 0.112, 0.074, 2.17, 0.112, 'enamel:#374d40')
      k.box(0, 1.93, 0.112, door.w, 0.105, 0.112, 'enamel:#374d40')
      k.box(0, 0.84, 0.086, 0.17, 0.073, 0.022, 'metal:#57504c')
      k.cyl(0, 1.5, 0.088, 0.023, 0.023, 0.024, 'metal:#bbad84', 8, Math.PI / 2)
    })
  )
}

function* screen(k: Kit) {
  for (const [u, h] of piers) {
    const [x, z] = at(u)
    terrain(k, () =>
      k.at(x, 0, z, yaw, () => {
        k.box(0, h / 2 - 0.2, 0, pier, h + 0.13, pier, 'stock:#9b927e')
        k.box(0, h - 0.081, 0, pier + 0.116, 0.162, pier + 0.116, cap)
        k.box(0, 2.1, pier / 2, 0.264, 0.172, 0.024, 'stone:#b8a37d')
      })
    )
  }
  const a = left + pier / 2,
    b = right - pier / 2
  yield* agedWall(k, [front(b), front(a)], { ...stock, high: () => sill, seed: 4 })
  const line = [at(a), at(b)]
  spears(k, line, sill, rail)
  yield* alongParts(k, line, 2, (w) => {
    k.box(0, 1.416, -0.047, w, 1.19, 0.036, black)
    k.box(0, 2.013, -0.031, w, 0.038, 0.074, black)
    k.box(0, 2.254, 0, w, 0.033, 0.037, black)
  })
}

function* northWall(k: Kit) {
  // The coping eases down to the garden wall just beyond the right pier.
  // Sample the curve with the same control points used by the trailing growth.
  const spring = right + pier / 2,
    run = end - shoulder,
    span = shoulder - spring
  const top = (d: number) => {
    const t = Math.max(0, Math.min(1, (d - run) / span))
    return low + (high + 0.12 - low) * t * t * (3 - 2 * t)
  }
  const line = [front(end), front(spring)]
  const breaks = Array.from({ length: 8 }, (_, i) => run + (span * i) / 8)
  yield* agedWall(k, line, {
    ...stock,
    high: top,
    breaks,
    seed: 3,
  })
  // Sparse in December 2014. The October 2020 view shows the ivy reaching
  // from the shoulder over the first courses of the lower wall.
  for (const d of breaks) ivy(k, line, d, 0.44, top(d) - 0.04, 0.31, '#648041')
  for (const [along, wide, drop] of [
    [8.9, 2.8, 0.68],
    [10.96, 2.2, 0.51],
    [12.5, 2.4, 0.89],
  ]) {
    ivy(k, line, end - along, wide, top(end - along), drop, '#628340')
    yield
  }
}

export default {
  *paint(k) {
    yield* southWall(k)
    yield* screen(k)
    yield* northWall(k)
    // Two very different crowns frame the stone end. Spread and leaf tint
    // are estimates, keeping the trunks behind the wall and off the paths.
    broadTree(k, {
      at: green,
      h: 12.7,
      clear: 4.1,
      // The lower bough frames the upper pair of sashes from the south.
      r: 3.12,
      lean: [-0.78, 2.55],
      girth: 0.17,
      tints: ['#6f8742', '#8b964b', '#94aa56'],
      bark: '#514a41',
      limbs: 12,
      sprays: 62,
      size: 0.53,
      stems: 2,
    })
    yield
    broadTree(k, {
      at: copper,
      h: 13.45,
      clear: 2.3,
      r: 4.4,
      lean: [-0.15, -0.87],
      girth: 0.18,
      tints: ['#8d4c71', '#733a63', '#84416b'],
      bark: '#53443c',
      limbs: 15,
      sprays: 58,
      size: 0.68,
      stems: 2,
    })
    yield
    // The October view has a continuous darker lower crown behind the ivy.
    const [cx, cz] = copper
    rigid(k, k.ground(cx, cz), () =>
      leafyShrub(k, [cx, 2.43, cz], 4.27, 4.15, foliage('#654658'), { size: 0.51, cards: 245, seed: 4 })
    )
    const [x, z] = shrub
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0, z], 2.29, 4.28, foliage('#8a7843'), { size: 0.48, cards: 224 })
    )
    yield
    const [lx, lz] = lamp
    rigid(k, k.ground(lx, lz), () => {
      k.cyl(lx, 0.32, lz, 0.071, 0.092, 0.79, black, 9)
      k.cyl(lx, 2.71, lz, 0.032, 0.054, 4.09, black, 8)
      k.cyl(lx, 4.9, lz, 0.163, 0.073, 0.38, 'glass:#959c94', 6)
      k.cyl(lx, 5.17, lz, 0.036, 0.207, 0.16, black, 6)
    })
  },
} satisfies Place
