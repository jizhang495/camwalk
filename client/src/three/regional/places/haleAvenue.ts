import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { along, boardFence, gardenWall, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { thicket } from '../ruralParts'
import plan, { at, tree } from './plans/haleAvenue'

// Estimate the broken white outlines from the April view in the plan.
// Stop short of the kerb and break the southern run at the garden path.
function stripe(k: Kit, a: number, b: number, l: number, r: number, tint = 'marking:#e2dfd2') {
  pave(k, [at(a, l), at(a, r), at(b, r), at(b, l)], 0.001, tint)
}
function bays(k: Kit, side: number, start: number, end: number) {
  const dash = (a: number, b: number, l: number, r: number) => stripe(k, a, b, side * l, side * r)
  const n = Math.round((end - start) / 1.2)
  for (let i = 0; i < n; i++) {
    const s = start + ((i + 0.5) * (end - start)) / n
    dash(s - 0.3, s + 0.3, 1.45, 1.52)
  }
  for (const s of [start, end]) {
    dash(s - 0.035, s + 0.035, 1.45, 2.1)
    dash(s - 0.035, s + 0.035, 2.75, 3.4)
  }
}

// A forked garden tree in the gap east of the bungalow's projecting
// wing. Estimate its shape and the spread of the white blossom.
function blossom(k: Kit) {
  const [x, z] = tree
  const bark = '#615044'
  const leaf = foliage('#778747')
  const white = foliage('#f1efe3')
  const cream = foliage('#e4dbc8')
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      k.rod(0, -0.12, 0, 0.04, 1.58, 0.02, 0.11, bark, 7)
      for (const [u, v, h, wide, tint] of [
        [-1.04, -0.44, 2.48, 1.91, white],
        [-0.34, 1.09, 2.28, 1.78, cream],
        [0.94, 0.61, 2.55, 2.06, white],
        [0.65, -0.87, 2.77, 1.82, cream],
        [-0.25, 0.08, 3.31, 2.1, white],
      ] as const) {
        k.rod(0.04, 1.49, 0.02, u * 0.63, h - 0.24, v * 0.63, 0.057, bark, 5)
        k.rod(u * 0.63, h - 0.24, v * 0.63, u, h + 0.37, v, 0.033, bark, 5)
        leafyShrub(
          k,
          [u, h - 0.18, v],
          wide,
          1.47,
          { ...tint, core: leaf.core },
          { seed: h * 3, size: 0.51, cards: 93 }
        )
      }
    })
  )
}

export default {
  *paint(k) {
    bays(k, 1, 12.6, 36.1)
    bays(k, -1, 13.2, 26.65)
    bays(k, -1, 30.9, 35.84)
    for (let s = 13; s < 36; s += 4.5) stripe(k, s, s + 1.3, -0.04, 0.04, 'marking:#b6b3ab')
    yield
    for (const [name, edge, depth, height] of plan.walls) {
      if (name === 'hedge') {
        thicket(k, edge, depth, height, { rough: 0.06, sprays: 3.8, size: 0.43 })
      } else if (name === 'boards') {
        boardFence(k, edge, height, '#5e493c')
      } else {
        const brick = 'brick:#a7745a',
          cap = 'stone:#ccc3ac'
        gardenWall(k, edge, height - 0.06, brick, cap, depth - 0.08)
        along(k, edge, 5.4, (w, i, last) => {
          const start = -w / 2 + (i ? 0 : 0.17)
          for (const x of last ? [start, w / 2 - 0.17] : [start]) {
            k.box(x, 0.31, 0, 0.29, 0.93, 0.27, brick)
            k.box(x, 0.81, 0, 0.34, 0.07, depth, cap)
          }
        })
      }
      yield
    }
    blossom(k)
  },
} satisfies Place
