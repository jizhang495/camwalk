import type { Vec2 } from '../../geo'
import { absolute, type Kit } from '../kit'
import { coat, onWall, roof, slope, type Look } from '../regional/causewayParts' // prettier-ignore
import { above, bush, dim, elevation, garden, glass, pipe, plainDoor, retaining, slab, stand, white, yardWall, type Pane } from '../regional/parsonageParts' // prettier-ignore
import { on, yaw } from '../regional/napierPlan'
import { bank, bankAt, between, limes, screen } from '../regional/parsonagePlan'
import type { BuildingDetail } from './types'

// Midsummer Limes: pale brick, a slate skirt over the garden room, a dormer with a round light
// and a zinc lantern on the ridge. The side towards Midsummer Place is an estimate.
const look: Look = { brick: coat('gault:#cdb78e'), red: coat('gault:#c0a97f'), stone: '#e6e1d4', frame: white },
  cover = coat('slate:#535960'),
  floor = 3.97,
  render = coat('render:#d8d2c2')
const wide = 7.91,
  deep = 12.85,
  eaves = 5.4,
  ridge = 8.3,
  set = 1.4,
  wing = 2.1

function front(k: Kit) {
  // Garden room with five folding doors below the slate skirt.
  elevation(k, [0, 0], [wide, 0], 2.65, look, {
    base: -1,
    panes: [{ x: 5.25, w: 3.4, low: 0.06, top: 2.32, lights: [1, 1, 1, 1, 1], t: 0.085, sill: false }],
    more: (w) => {
      k.box(w / 2, 2.62, 0.12, w + 0.3, 0.16, 0.06, '#efede6')
      k.box(w / 2, 2.7, 0.2, w + 0.4, 0.1, 0.11, '#e4e2da')
      pipe(k, w - 0.18, 2.6, 0, '#eceae3')
      k.box(1.1, 1.9, 0.05, 0.12, 0.22, 0.1, '#8d8f8e')
      k.box(7.4, 1.9, 0.05, 0.12, 0.22, 0.1, '#8d8f8e')
    },
  })
  const e = 0.22,
    [a, b, c] = [2.62, 3.5, set]
  slope(k, [[-e, a, e], [wide + e, a, e], [wide - 0.7, b, -c], [0.7, b, -c]], cover) // prettier-ignore
  slope(k, [[-e, a, -c], [-e, a, e], [0.7, b, -c]], cover) // prettier-ignore
  slope(k, [[wide + e, a, e], [wide + e, a, -c], [wide - 0.7, b, -c]], cover) // prettier-ignore
  for (const [x, X] of [[-e, 0.7], [wide + e, wide - 0.7]]) k.rod(x, a + 0.03, e, X, b + 0.03, -c, 0.05, '#474c52', 5) // prettier-ignore
  // First floor set back.
  elevation(k, [wing, set], [wide, set], eaves, look, {
    base: 2.4,
    panes: [3.9, 6.15].map((x): Pane => ({ x: x - wing, w: 1.6, low: 3.85, top: 5.02, lights: [1, 1, 1], t: 0.085 })),
    more: (w) => {
      pipe(k, 0.12, 5.2, 3.4, '#eceae3')
      k.box(0.6, 4.95, 0.05, 0.24, 0.16, 0.1, '#f4f4f2')
    },
  })
  // Dormer: a round light between two lower ones under a white gable.
  k.at(4.85, 0, -(set + 1.05), 0, () => {
    const [half, y0, y1, top] = [0.92, 6.02, 6.72, 7.62]
    k.box(0, (y0 + y1) / 2, -0.9, 2 * half, y1 - y0, 1.8, '#5b6167')
    k.tri([-half, y1, 0], [half, y1, 0], [0, top - 0.12, 0], '#e9e7e0')
    k.box(0, y0 + 0.06, 0.05, 2 * half + 0.1, 0.12, 0.12, white)
    for (const s of [-1, 1]) {
      k.box(s * 0.58, (y0 + y1) / 2 + 0.05, 0.02, 0.42, 0.62, 0.03, glass)
      k.box(s * 0.86, (y0 + y1) / 2 + 0.04, 0.05, 0.12, 0.8, 0.09, white)
      k.box(s * 0.31, (y0 + y1) / 2 + 0.12, 0.05, 0.12, 0.96, 0.09, white)
      k.box(s * 0.58, y1 + 0.03, 0.05, 0.6, 0.09, 0.09, white)
      // Boards and slates of the small roof.
      const turn = Math.atan2(top - y1 + 0.18, half + 0.24)
      const long = Math.hypot(half + 0.24, top - y1 + 0.18)
      k.box(s * (half + 0.24) * 0.5, (top + y1) / 2 - 0.09, 0.12, long, 0.17, 0.05, white, 0, 0, -s * turn)
      slope(k, s > 0 ? [[half + 0.26, y1 - 0.16, 0.14], [half + 0.26, y1 - 0.16, -1.9], [0, top + 0.03, -2.4], [0, top + 0.03, 0.14]] : [[-half - 0.26, y1 - 0.16, -1.9], [-half - 0.26, y1 - 0.16, 0.14], [0, top + 0.03, 0.14], [0, top + 0.03, -2.4]], cover) // prettier-ignore
    }
    k.box(0, (y0 + y1) / 2 + 0.05, 0.02, 0.5, 0.7, 0.03, glass)
    k.cyl(0, y1 + 0.04, 0.02, 0.25, 0.25, 0.03, glass, 20, Math.PI / 2)
    for (let i = 0; i < 9; i++) {
      const t = (Math.PI * (i + 0.5)) / 9
      k.box(0.3 * Math.cos(t), y1 + 0.04 + 0.3 * Math.sin(t), 0.05, 0.1, 0.12, 0.08, white, 0, 0, t)
    }
  })
}

export default {
  id: limes.id,
  name: 'Midsummer Limes, Midsummer Place',
  view: [1028.6, -613.6, 1030, -590.8, 4.4],
  mass: (k, b) => {
    stand(k, limes, above(b, floor), () => {
      front(k)
      // Hipped main block, and the lower wing on the side of the drive.
      elevation(k, [wide, 0], [wide, deep], [[0, 2.65], [set, 2.65], [set + 0.01, eaves], [deep, eaves]], look, { base: -1, panes: [{ x: 9, w: 0.8, low: 3.8, top: 4.9 }] }) // prettier-ignore
      elevation(k, [wide, deep], [0, deep], [[0, eaves], [wide - wing, eaves], [wide - wing + 0.01, 4.2], [wide, 4.2]], look, { // prettier-ignore
        base: -1,
        panes: [
          { x: 1.8, w: 1.6, low: 3.7, top: 4.9, lights: [1, 1, 1] },
          { x: 4.4, w: 1.2, low: 3.7, top: 4.9, lights: [1, 1] },
          { x: 4.4, w: 1.6, low: 0.9, top: 2.2, lights: [1, 1, 1] },
        ],
        doors: [{ x: 2, w: 1.05, foot: 0.06, top: 2.2, deep: 0.3 }],
        more: () => {
          plainDoor(k, 2, 1.05, 0.06, 2.2, '#4c5a64', { z: -0.24, boards: 5, pane: [0.5, 0.88] })
          k.box(2, 2.42, 0.45, 1.8, 0.12, 0.9, '#5a6066')
        },
      })
      elevation(k, [0, deep], [0, 0], [[0, 4.2], [deep - 3.5, 4.2], [deep - 3.49, 3.5], [deep - set, 3.5], [deep - set + 0.01, 2.65], [deep, 2.65]], look, { // prettier-ignore
        base: -1,
        panes: [
          { x: 3, w: 1.2, low: 0.9, top: 2.1, lights: [1, 1] },
          { x: 7, w: 1.2, low: 0.9, top: 2.1, lights: [1, 1] },
        ],
      })
      elevation(k, [wing, deep], [wing, set], eaves, look, { base: 2.6 })
      elevation(k, [0, 3.5], [wing, 3.5], 4.2, look, { base: 2.4 })
      roof(k, { u: [wing, wide], v: [set, deep], along: 'v', eaves, ridge, ends: ['hip', 'hip'], hip: 4.4, over: 0.36, cover, board: '#efede6', gutter: '#e6e4dc' }) // prettier-ignore
      slope(k, [[-0.25, 4.05, -3.3], [-0.25, 4.05, -deep - 0.2], [wing, 5.35, -deep - 0.2], [wing, 5.35, -3.3]].reverse() as [number, number, number][], cover) // prettier-ignore
      elevation(k, [0, set], [wing, set], 3.5, look, { base: 2.4 })
      k.box(wing / 2 - 0.03, 3.5, -(set + 3.5) / 2, wing + 0.12, 0.09, 3.5 - set + 0.1, '#6c757b')
      k.box(-0.27, 4.02, -(deep + 3.3) / 2, 0.11, 0.1, deep - 3, '#e6e4dc')
      // Zinc lantern on the ridge.
      const [u, v] = [(wing + wide) / 2, 6.9]
      k.box(u, 8.55, -v, 1.05, 1.1, 1.15, '#7c868c')
      for (const s of [-1, 1]) {
        k.box(u + s * 0.535, 8.72, -v, 0.03, 0.6, 0.85, 'glass:#4d5f68')
        k.box(u, 8.72, -v + s * 0.585, 0.75, 0.6, 0.03, 'glass:#4d5f68')
        for (const t of [-0.25, 0, 0.25]) k.box(u + s * 0.54, 8.72, -v + t, 0.05, 0.62, 0.04, '#6a7379')
      }
      k.box(u, 9.14, -v, 1.3, 0.09, 1.4, '#6c757b')
      for (const w of [4.6, 9.2]) skylightSide(k, w)
    })
    if (k.scope === 'building') return true
    const [s0, s1] = [bank.ends[1], bank.ends[2]]
    const edge: Vec2 = [1036.6, -592.6]
    retaining(k, [bankAt(s0), bankAt(s1)])
    garden(k, [s0, s1], [on(limes, 8, 0), edge], floor - 0.02)
    absolute(k, () => {
      // Pale terrace before the folding doors, a planter wall and the walls to both neighbours.
      const at = (u: number, v: number, y: number): [number, number, number] => {
        const [x, z] = on(limes, u, v)
        return [x, y, z]
      }
      slab(k, [at(0.2, -0.02, floor), at(7.7, -0.02, floor), at(7.7, -3.1, floor), at(0.2, -3.1, floor)], 'flags:#d6cfc2') // prettier-ignore
      k.at(limes.left[0], floor, limes.left[1], yaw(limes), () => {
        k.box(3.95, -0.06, 3.12, 7.5, 0.16, 0.3, '#cfc8ba')
        k.box(6.9, 0.3, 2.5, 1.5, 0.6, 1.1, '#e2dfd6')
      })
    })
    absolute(k, () => {
      const fence = between.map(([x, z]): Vec2 => [x, -z])
      yardWall(k, fence, () => floor, (_, v) => (v < 592 ? 5.55 : v < 594 ? 5.2 : 4.75), render, '#ded8c9', 0.16) // prettier-ignore
      const gate = screen.map(([x, z]): Vec2 => [x, -z])
      onWall(k, gate[0], gate[1], (w) => boards(k, w))
      onWall(k, gate[1], gate[0], (w) => boards(k, w))
    })
    for (const [u, v, size, tint] of [[7.2, -2.5, 0.75, '#7f9150'], [6.5, -2.45, 0.7, '#8d9a5b'], [1.6, -5.4, 0.8, '#55713e'], [3.4, -5.7, 0.7, '#6f8a4c'], [5.6, -5.5, 0.85, '#4f6c3a'], [7.1, -5, 0.9, '#6b8450']] as const) // prettier-ignore
      bush(k, on(limes, u, v), v > -3 ? floor + 0.55 : floor - 0.03, size, tint)
    return true
  },
} satisfies BuildingDetail

/** Oak boards between the houses. */
function boards(k: Kit, w: number) {
  k.box(w / 2, 4.55, 0.02, w, 2.2, 0.05, '#a88d64')
  for (let x = 0.15; x < w; x += 0.15) k.box(x, 4.55, 0.047, 0.014, 2.2, 0.008, dim('#a88d64', 0.6))
  k.box(w / 2, 5.68, 0.02, w, 0.06, 0.12, '#8f7650')
}
function skylightSide(k: Kit, v: number) {
  // Panels lie on the slope to the drive.
  const pitch = Math.atan((ridge - eaves) / ((wide - wing) / 2)),
    u = wing + 1.35
  k.at(u, eaves + 1.35 * Math.tan(pitch), -v, 0, () => {
    k.box(0, 0.05, 0, 1.4, 0.07, 1.9, '#2c3138', 0, 0, pitch)
    k.box(0, 0.075, 0, 1.3, 0.05, 1.8, 'glass:#2d3a4d', 0, 0, pitch)
  })
}
