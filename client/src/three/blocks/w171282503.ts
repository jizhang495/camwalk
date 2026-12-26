import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { buffPot, door, eavesGutter, house, pierced, plate, sash, scanOf, stack, type Opening } from '../regional/johnStreetParts'
import { villaBay } from '../regional/johnStreetPlan'
import { rearSash } from '../regional/johnStreetRow'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import { block, box, scanOf as scan } from '../regional/tramYardParts'
import { wallIvy } from '../regional/wallIvy'
import type { BuildingDetail } from './types'

// 16 John Street, a gault villa at the corner of Adam and Eve Street. Two broad stacks
// stand on its long, nearly blank wall, over one small sash above another and three
// dark vents. The gable to John Street has a stone bay of two storeys with a pierced
// parapet.
// https://www.geograph.org.uk/photo/4372832 (16 February 2015, long wall and both stacks)
// https://www.geograph.org.uk/photo/7783953 (28 May 2024, bay, dentils and corner)
// The gable over the bay, the front door and the rear are estimates.
const eaves = 8,
  ridge = 10.45,
  brick = 'gault:#ab9d7a',
  dress = 'portland:#cbb793',
  pale = 'gault:#c3b48c',
  frame = '#ecebe4'
const segment = (x: number, foot: number, w: number, h: number, arch = 0.16): Opening => ({
  ...sash(x, foot, w, h, { paint: frame, reveal: undefined, ledge: false, deep: 0.16, cols: 1 }),
  arch,
})

const model: BuildingDetail = {
  id: 'w171282503',
  name: '16 John Street',
  view: [1021.6, -63.2, 1012.4, -66.4, 4.6],
  wall: scanOf(brick),
  roof: scanOf('slates:#5f6167'),
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 4) return false
    const f = axes(p[0], p[1])
    house(k, site, f, [0, 0, f.w, 6.25], { eaves, ridge, ends: 0.12, over: 0.24, cover: 'slates:#5f6167' }, (side, wall) => {
      const { w, ring, ground } = wall
      if (side === 'front') {
        const vent = (x: number, y: number, wide: number, high: number): Opening => ({
          x,
          sill: y,
          w: wide,
          h: high,
          deep: 0.1,
          fill(kit, o) {
            plate(kit, box(o.x - o.w / 2, o.sill, o.x + o.w / 2, o.sill + o.h), [], 'matte:#2b2826', -0.1)
            for (let i = 0; i < 4; i++) kit.box(o.x, o.sill + (o.h * (i + 0.5)) / 4, -0.06, o.w, 0.035, 0.05, 'metal:#2f2b29', 0.5)
          },
        })
        pierced(k, ring, brick, [
          { ...sash(4.25, 1.22, 0.82, 1.85, { reveal: undefined, ledge: 'stone:#cfc5b0' }), head: pale, high: 0.24 },
          { ...sash(4.25, 4.72, 0.82, 1.85, { reveal: undefined, ledge: 'stone:#cfc5b0' }), head: pale, high: 0.24 },
          vent(4.6, 7.22, 1.05, 0.34),
          vent(3.85, 3.86, 1.1, 0.34),
          vent(5.85, 3.86, 1.1, 0.34),
        ])
        dentils(k, w)
        eavesGutter(k, [-0.1, w + 0.1], eaves, 0.24)
        downpipe(k, w - 0.14, ground(w - 0.2), eaves - 0.5, 'metal:#242424', 0.09)
        wallIvy(
          k,
          1601,
          [
            [8.9, ground(9)],
            [w - 0.3, ground(10)],
            [w - 0.35, 3.4],
            [w - 0.6, 5.2],
            [w - 0.9, 4.4],
            [w - 1.1, 2.2],
          ],
          '#5d7a42',
          { close: false, size: 0.34, each: 2 }
        )
      } else if (side === 'right') {
        const foot = ground(4.8) + 0.42
        const way: Opening = {
          ...door(4.8, foot, 1, 2.95 - foot, '#33463f', { light: 0.45, frame, arch: 0.2 }),
          reveal: undefined,
          head: pale,
          high: 0.26,
        }
        pierced(k, ring, brick, [
          way,
          { ...segment(4.8, 4.35, 0.95, 1.95), head: pale, high: 0.26, ledge: 'stone:#cfc5b0' },
          { ...segment(3.12, 8.15, 0.72, 1.05), head: pale, high: 0.24, ledge: 'stone:#cfc5b0' },
        ])
        for (const [i, out] of [0.62, 0.32].entries()) k.box(4.8, ground(4.8) + 0.1 + i * 0.16, out / 2, 1.3, 0.32, out, 'stone:#b9ae9a')
        bay(k, wall.base)
        // Brick border of the gable below the slates.
        const mid = w / 2,
          run = Math.hypot(mid, ridge - eaves)
        for (const s of [-1, 1])
          k.box(mid + (s * mid) / 2, (eaves + ridge) / 2 - 0.13, 0.05, run, 0.16, 0.1, scan(pale), 0, 0, -s * Math.atan2(ridge - eaves, mid))
      } else {
        const list =
          side === 'rear' ? [rearSash(2.4, 4.6, 0.95, 1.8), rearSash(6.2, 4.6, 0.95, 1.8), rearSash(9, 4.6, 0.7, 1.3), rearSash(2.4, 0.95, 1.1, 1.9), rearSash(7.6, 0.95, 1.2, 1.9)] : [rearSash(3.1, 4.7, 0.9, 1.7)]
        pierced(k, ring, brick, list)
        if (side === 'rear') {
          dentils(k, w)
          eavesGutter(k, [-0.1, w + 0.1], eaves, 0.24)
        }
      }
    })
    for (const s of [2.9, 7.7])
      stack(k, f, [s, 0.4], [7.5, 11.35], [2.05, 0.92], 'gault:#a2946f', [buffPot, buffPot, buffPot, buffPot], 1)
    return true
  },
}
/** Two courses of bricks set out under the gutter. */
function dentils(k: Kit, w: number) {
  block(k, w / 2, 7.52, 0.02, w, 0.07, 0.07, brick)
  for (let x = 0.1; x < w; x += 0.225) k.box(x, 7.62, 0.045, 0.11, 0.13, 0.11, scan(brick))
  block(k, w / 2, 7.74, 0.06, w, 0.12, 0.15, brick)
}

/** Canted stone bay: a sash in each face on both floors, strings between them and a pierced parapet. */
function bay(k: Kit, base: number) {
  villaBay.slice(1).forEach((b, i) => {
    const a = villaBay[i],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      const wide = i === 1 ? 1.14 : 0.58
      const light = (foot: number, h: number): Opening => segment(w / 2, foot, wide, h, i === 1 ? 0.2 : 0.12)
      pierced(k, box(0, base, w, 6.72), dress, [light(0.78, 2.12), light(4.22, 2.1)])
      // Pierced panels of the parapet.
      const [l, r, low, high] = [0.17, w - 0.17, 6.87, 7.2]
      pierced(k, box(0, 6.72, w, 7.38), dress, [
        {
          x: w / 2,
          sill: low,
          w: r - l,
          h: high - low,
          deep: 0.12,
          fill(kit, o) {
            const n = Math.max(2, Math.round(o.w / 0.17))
            plate(kit, box(l, low, r, high), [], 'matte:#4c463c', -0.12)
            for (let j = 0; j < n; j++)
              for (const s of [-1, 1])
                kit.box(l + (o.w * (j + 0.5)) / n, (low + high) / 2, -0.04, 0.045, Math.hypot(o.w / n, high - low), 0.07, dress, 0, 0, s * Math.atan2(o.w / n, high - low))
          },
        },
      ])
      const e = 0.05
      for (const [y, h, out] of [
        [0.62, 0.14, 0.09],
        [3.42, 0.1, 0.07],
        [3.96, 0.12, 0.09],
        [4.12, 0.08, 0.05],
        [6.66, 0.14, 0.12],
        [7.36, 0.1, 0.12],
      ])
        k.box(w / 2, y, out / 2 - 0.02, w + 2 * e, h, out + 0.04, dress)
      k.box(w / 2, (base + 0.4) / 2, 0.02, w + 0.04, 0.4 - base, 0.05, dress)
    })
  })
  // Lead behind the parapet, and its inner faces.
  const inner: Vec2[] = villaBay
  k.at(0, 6.86, 0, 0, () => {
    const at = ([x, z]: Vec2): [number, number, number] => [x, 0, z]
    k.tri(at(inner[0]), at(inner[1]), at(inner[2]), 'metal:#7f858a')
    k.tri(at(inner[0]), at(inner[2]), at(inner[3]), 'metal:#7f858a')
  })
  villaBay.slice(1).forEach((a, i) => {
    const b = villaBay[i],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => plate(k, box(0, 6.8, w, 7.38), [], dress, 0.12))
  })
}
export default model
