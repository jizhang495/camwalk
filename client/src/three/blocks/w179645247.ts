import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, flat, on, panel, slope, wall, type Light, type Look, type Point } from '../regional/defrevilleParts'
import { apron, chimney, climb, eavesOn, onFront, pitched } from '../regional/mitchamsParts'
import { downpipe, leaves } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// Cloughmore House, flats on the corner of Trafalgar Street and Victoria Avenue.
// Pinkish buff brick, white sashes and plain white doors. The gable carries a
// broad stack, and the ground floor is cut back under the corner of the upper one.
// Estate agent's photograph without a date, Rightmove listing 94449483:
// https://www.rightmove.co.uk/properties/94449483 (withdrawn, its preview still carries the photograph)
// Trafalgar Street, 15 July 2015: https://www.geograph.org.uk/photo/4577980
// The same street, 24 September 2019: https://www.geograph.org.uk/photo/6666987
// Victoria Avenue, 28 July 2022: https://www.geograph.org.uk/photo/7240008
const brick = coat('gault:#cdb193'),
  slate = coat('slate:#59616c')
const look: Look = { brick, red: coat('gault:#bd9d80'), stone: '#a3937a', frame: '#efeeea' }
const eaves = 5.7,
  pitch = 0.95
/** Corners of the plan. The wing on the avenue is slightly askew. */
const nw: Vec2 = [21.22, 0],
  sw: Vec2 = [22.6, 12.63],
  se: Vec2 = [17.28, 12.7],
  inner: Vec2 = [16.9, 6.51],
  joint = 15.5,
  set = 0.35
const cut: [Vec2, Vec2] = [
  [19.82, 0],
  [21.36, 1.3],
]
const sash = (x: number, low: number, w = 0.92): Light => ({ x, w, low, top: low + 1.28, panes: [2, 1], head: 'brick' })
const door = (x: number): Light => ({ x, w: 0.95, low: 0.04, top: 2.12, panes: 'open', head: 'brick' })
function plainDoor(k: Kit, x: number) {
  leaves(k, x, 0.05, 0.93, 2.06, -0.06, 1, '#eceae6', [[0.18, 0.95, false], [1.08, 1.92, false]])
  k.box(x + 0.33, 1.02, -0.02, 0.1, 0.03, 0.05, 'metal:#b5b1a6')
  k.box(x, 0, 0.02, 1.0, 0.1, 0.24, '#96907f')
}
const cowl = (k: Kit, x: number, y: number) => {
  k.cyl(x, y, 0.09, 0.055, 0.055, 0.2, '#3a3634', 8, Math.PI / 2)
  k.box(x, y + 0.05, 0.16, 0.15, 0.05, 0.12, '#3a3634', 0.4)
}

const model: BuildingDetail = {
  id: 'w179645247',
  name: 'Cloughmore House',
  view: [559.8, -1105.2, 570.4, -1094.6, 4],
  wall: brick.tint,
  roof: 'slate:#666d76',
  eaves,
  mass(k) {
    onFront(k, [590.5, -1095.8], -3.033, () => {
      // Range along Trafalgar Street: two pairs of flats, each with its own door.
      wall(k, [0, set], [joint - 0.95, set], eaves, look, {
        base: -0.3,
        lights: [sash(0.85, 0.86, 0.8), door(2.5), sash(4.75, 0.86, 0.8), sash(7.35, 0.86, 0.8), door(9.4), sash(12.4, 0.86), sash(2.2, 3.72), sash(6.3, 3.72), sash(8.7, 3.72), sash(12.3, 3.72)],
        more: () => {
          for (const x of [2.5, 9.4]) plainDoor(k, x)
          for (const [x, y] of [
            [3.4, 2.55],
            [5.6, 2.5],
            [8.2, 2.5],
            [10.3, 2.6],
            [4.9, 5.05],
            [7.5, 5.1],
            [9.8, 5.1],
          ])
            cowl(k, x, y)
          downpipe(k, 0.1, eaves - 0.1, 0.02, '#e6e5e0', 0.09)
          for (const [x, w] of [
            [1.6, 0.3],
            [11, 0.3],
          ])
            k.box(x, 0.16, 0.005, w, 0.1, 0.02, '#8d7a63')
        },
      })
      // Recessed entry beside the gable, under a white slab.
      const l = joint - 0.95
      wall(k, [l, set], [joint, set], eaves, look, { base: 2.35 })
      wall(k, [l, 1.5], [joint, 1.5], 2.4, look, {
        base: -0.3,
        lights: [{ ...door(0.47), w: 0.88 }],
        more: () => plainDoor(k, 0.47),
      })
      on(k, [l, set], [l, 1.5], (w) => panel(k, 0, w, -0.3, 2.4, 0, brick))
      k.box(joint - 0.475, 2.37, -0.88, 0.95, 0.05, 1.3, '#dddbd3')
      k.box(joint - 0.475, 2.41, -0.3, 0.95, 0.07, 0.24, '#dddbd3')
      k.box(joint - 0.475, -0.05, -0.9, 0.95, 0.09, 1.25, '#8f8a80')

      // Gable of the wing. The stack rises straight from its top.
      const w = nw[0] - joint,
        m = w / 2,
        top = eaves + m * pitch
      const stackHalf = 0.95,
        shoulder = top - stackHalf * pitch
      wall(k, [joint, 0], [cut[0][0], 0], 2.75, look, {
        base: -0.3,
        lights: [sash(1.15, 0.86), sash(3.55, 0.86, 1.05)],
      })
      wall(k, [joint, 0], nw, [[0, eaves], [m, top], [w, eaves]], look, {
        base: 2.75,
        lights: [sash(1.15, 3.72), sash(3.6, 3.72, 1.05)],
        more: () => {
          cowl(k, 1.95, 5.35)
          cowl(k, 2.35, 5.3)
          panel(k, m - stackHalf, m + stackHalf, shoulder, 8.95, 0.004, brick)
          for (const s of [-1, 1]) {
            const run = m - stackHalf
            k.box(m + s * (stackHalf + run / 2), (eaves + shoulder) / 2 + 0.05, -0.02, Math.hypot(run, shoulder - eaves) + 0.1, 0.07, 0.22, '#c9c4b7', 0, 0, -s * Math.atan(pitch))
          }
        },
      })
      chimney(k, { u: [joint + m - stackHalf, joint + m + stackHalf], v: [0.005, 0.62], foot: shoulder - 0.3, top: 9.15, brick, pots: 5, tint: '#9c5a45', high: 0.3 })
      on(k, [joint, 1.5], [joint, 0], (d) => panel(k, 0, d, -0.3, 2.75, 0, brick))
      on(k, [joint, set + 0.05], [joint, 0], (d) => panel(k, 0, d, 2.4, eaves, 0, brick))
      // Cut corner of the ground floor, and the slab under the floor above it.
      wall(k, cut[0], cut[1], 2.75, look, { base: -0.35, more: (d) => k.box(d / 2, 0.18, 0.005, 0.26, 0.09, 0.02, '#c9c2b0') })
      slope(k, [[cut[0][0] - 0.1, 2.76, 0.05], [nw[0] + 0.06, 2.76, 0.05], [cut[1][0] + 0.06, 2.76, -cut[1][1] - 0.1]], flat('#dedcd4'))
      const under: Point[] = [
        [cut[0][0] - 0.1, 2.7, 0.05],
        [nw[0] + 0.06, 2.7, 0.05],
        [cut[1][0] + 0.06, 2.7, -cut[1][1] - 0.1],
      ]
      k.tri(under[0], under[2], under[1], '#dedcd4')
      on(k, [cut[0][0] - 0.1, -0.05], [nw[0] + 0.06, -0.05], (d) => k.box(d / 2, 2.73, 0, d, 0.07, 0.02, '#dedcd4'))
      on(k, [nw[0] + 0.05, -0.05], [cut[1][0] + 0.05, cut[1][1] + 0.1], (d) => k.box(d / 2, 2.73, 0, d, 0.07, 0.02, '#dedcd4'))

      // Front to Victoria Avenue.
      const start = Math.hypot(cut[1][0] - nw[0], cut[1][1])
      wall(k, cut[1], sw, 2.76, look, {
        base: -0.4,
        lights: [sash(2.15 - start, 0.86), door(3.75 - start), sash(5.75 - start, 0.86), sash(7.6 - start, 0.86), door(9.3 - start), sash(11 - start, 0.86)],
        more: () => {
          for (const x of [3.75, 9.3]) plainDoor(k, x - start)
          downpipe(k, 4.72 - start, eaves - 0.1, 0.02, '#e6e5e0', 0.09)
        },
      })
      wall(k, nw, sw, eaves, look, { base: 2.75, lights: [2.15, 5.75, 7.6, 11].map((x) => sash(x, 3.72)) })
      const south = Math.hypot(sw[0] - se[0], sw[1] - se[1])
      wall(k, sw, se, [[0, eaves], [south / 2, eaves + (south / 2) * pitch], [south, eaves]], look, { base: -0.4 })
      // Rear of both parts, toward the yard.
      wall(k, se, inner, eaves, look, { base: -0.3, lights: [sash(1.6, 3.72), sash(4.4, 3.72), sash(1.6, 0.86), door(4.3)], more: () => plainDoor(k, 4.3) })
      wall(k, inner, [0.11, 6.53], eaves, look, {
        base: -0.3,
        lights: [2, 5.4, 10.6, 14].flatMap((x) => [sash(x, 3.72), sash(x, 0.86)]).concat([door(7.6), door(8.9)]),
        more: () => {
          for (const x of [7.6, 8.9]) plainDoor(k, x)
          downpipe(k, 8.25, eaves - 0.1, 0.02, '#e6e5e0', 0.09)
        },
      })
      const half = (6.52 - set) / 2,
        peak = eaves + half * 0.87
      wall(k, [0.11, 6.53], [0, set], [[0, eaves], [half, peak], [2 * half, eaves]], look, { base: -0.3 })

      // Slates. The wing along the avenue crosses the range.
      pitched(k, [[-0.1, set - 0.2], [18.2, set - 0.2], [18.2, 6.72], [-0.1, 6.72]], [climb([0, set], [1, set], eaves, 0.87), climb([1, 6.52], [0, 6.52], eaves, 0.87)], slate)
      pitched(
        k,
        [[joint - 0.18, 0.02], [nw[0] + 0.18, 0.02], [sw[0] + 0.18, sw[1] + 0.05], [se[0] - 0.18, se[1] + 0.05]],
        [climb(nw, sw, eaves, pitch), climb(se, [joint, 0], eaves, pitch)],
        slate
      )
      k.rod(0, peak + 0.02, -set - half, 18, peak + 0.02, -set - half, 0.07, '#707780', 6)
      k.rod(joint + m, top + 0.02, -0.5, (sw[0] + se[0]) / 2, eaves + (south / 2) * pitch + 0.03, -12.66, 0.07, '#707780', 6)
      const gutter = '#e8e7e2'
      eavesOn(k, [0, set], [joint, set], eaves - 0.12, 0.16, gutter)
      eavesOn(k, nw, sw, eaves - 0.12, 0.16, gutter)
      eavesOn(k, inner, [0.11, 6.53], eaves - 0.12, 0.16, gutter)
      eavesOn(k, se, inner, eaves - 0.12, 0.16, gutter)
      for (const [u, v] of [
        [8, 5],
        [19.9, 9.5],
      ])
        k.cyl(u, 7.7, -v, 0.06, 0.06, 0.5, dim('#59616c', 0.8), 8)
      apron(k, [[-0.1, set + 0.05], [-0.1, -5.7], [nw[0] + 0.3, -5.6], [nw[0] + 0.3, set + 0.05]], 'asphalt:#77736d')
      apron(k, [[nw[0] - 1.6, 1.4], [nw[0] - 1.6, -5.6], [nw[0] + 2.1, -4.6], [sw[0] + 2.3, sw[1]], sw])
    })
    return true
  },
}
export default model
