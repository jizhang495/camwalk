import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { downpipe, side, type Item } from '../regional/catharineParts'
import { onFront, type Site } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'

import { flushDoors, item, metalSlope, P, shutter, steel, up } from '../regional/newStreetWorksParts'
import { warehouseId } from '../regional/newStreetWorksPlan'
import { shopPaving } from '../regional/shopPaving'
import type { BuildingDetail } from './types'

// Mackay's metals warehouse on New Street: two long sheds side by side with their gables to the
// street. The plan and the heights of the roofs come from the height survey of 2019. The gables
// are seen only from far away, light blue at the right edge of N Chadwick's view of 4 June 2016,
// https://www.geograph.org.uk/photo/5219965. Doors, windows and the brick below are estimates.
const brick = coat('gault:#94806a'),
  cladding = '#9dbccf',
  roof = 'metal:#a9aead',
  trim = '#dfe4e5',
  door = '#4e6f8e'

type Shed = {
  /** Front left, front right, back right, back left. */
  ring: [Vec2, Vec2, Vec2, Vec2]
  eaves: number
  ridge: number
  front?: Item[]
  right?: Item[]
  back?: Item[]
  left?: Item[]
  clad?: boolean
  /** Walls hidden by a neighbour of at least the same height. */
  hide?: number[]
}
function shed(k: Kit, s: Site, { ring, eaves, ridge, front, right, back, left, clad, hide = [] }: Shed) {
  const items = [front, right, back, left]
  const gap = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
  const mid = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  ring.forEach((p, i) => {
    if (hide.includes(i)) return
    const q = ring[(i + 1) % 4],
      w = gap(p, q),
      pitched = i % 2 === 0
    side(
      k,
      s,
      P(p),
      P(q),
      {
        tops: pitched
          ? [
              [0, eaves],
              [w / 2, ridge],
              [w, eaves],
            ]
          : eaves,
        bands: [[99, brick]],
        items: items[i],
        phase: i * 0.4,
      },
      () => {
        if (pitched) {
          if (clad && i === 0) {
            // Ribbed sheet over the doors, up to the verge.
            const n = Math.round(w / 0.3),
              y = (x: number) => eaves + (ridge - eaves) * (1 - Math.abs(x - w / 2) / (w / 2)),
              low = 3.75
            for (const [a, b] of [
              [0, w / 2],
              [w / 2, w],
            ]) {
              k.tri([a, low, 0.03], [b, low, 0.03], [b, y(b), 0.03], cladding)
              k.tri([a, low, 0.03], [b, y(b), 0.03], [a, y(a), 0.03], cladding)
            }
            for (let j = 0; j <= n; j++) {
              const x = 0.03 + ((w - 0.06) * j) / n
              k.box(x, (low + y(x)) / 2, 0.042, 0.06, y(x) - low, 0.03, '#8dadc2')
            }
            k.box(w / 2, low, 0.05, w, 0.12, 0.1, '#6f8ea3')
          }
          for (const [x0, x1, y0, y1] of [
            [0, w / 2, eaves, ridge],
            [w / 2, w, ridge, eaves],
          ])
            k.box((x0 + x1) / 2, (y0 + y1) / 2 - 0.05, 0.06, Math.hypot(x1 - x0, y1 - y0), 0.24, 0.1, trim, 0, 0, Math.atan2(y1 - y0, x1 - x0))
        } else {
          k.box(w / 2, eaves - 0.06, 0.12, w, 0.13, 0.16, '#6d7377')
          for (let x = 0.4; x < w; x += 11) downpipe(k, x, -0.05, eaves - 0.1, 0.08, '#6d7377', 0.05)
        }
      }
    )
  })
  const [fl, fr, br, bl] = ring,
    a = mid(fl, fr),
    b = mid(bl, br),
    out = 0.12
  const past = ([u, v]: Vec2, d: number): Vec2 => [u, v + d]
  metalSlope(k, up(past(fl, -out), eaves), up(past(bl, out), eaves), up(past(b, out), ridge), up(past(a, -out), ridge), roof, 1, 0.03)
  metalSlope(k, up(past(fr, -out), eaves), up(past(br, out), eaves), up(past(b, out), ridge), up(past(a, -out), ridge), roof, 1, 0.03)
  const [p, q] = [up(past(a, -out), ridge + 0.03), up(past(b, out), ridge + 0.03)]
  k.rod(p[0], p[1], p[2], q[0], q[1], q[2], 0.09, trim, 6)
}
const works: Item['paint'] = (k, o) => steel(k, o, { cols: 5, rows: 3, tint: '#49525a' })

function sheds(k: Kit, s: Site) {
  // The outer walls of the outline, and the valley between the two sheds.
  const west = (v: number): Vec2 => [(-5.86 * v) / 44.65, v],
    east = (v: number): Vec2 => [v < 12.57 ? 7.3 - (0.48 * v) / 12.57 : 6.82 - (3.77 * (v - 12.57)) / 33.18, v],
    step = 22.5
  const side = (from: number, to: number, bay: number) => {
    const list: Item[] = []
    for (let x = from; x < to; x += bay) list.push(item(x, 2.2, 3.4, 4.6, works))
    return list
  }
  shed(k, s, {
    ring: [[0, 0], [7.3, 0], east(step), west(step)],
    eaves: 5.8,
    ridge: 7.7,
    clad: true,
    front: [
      item(3.4, 3.9, undefined, 3.65, shutter('#7f9bb0'), { deep: 0.2 }),
      item(6.35, 0.95, undefined, 2.15, flushDoors(1, door)),
    ],
    left: side(2.5, 21, 4.4),
    right: [item(16.5, 2.2, 3.4, 4.6, works), item(20.3, 2.2, 3.4, 4.6, works)],
  })
  shed(k, s, {
    ring: [west(step), east(step), [3.05, 45.75], [-5.86, 44.65]],
    eaves: 5,
    ridge: 6.5,
    hide: [0],
    left: [...side(3, 11, 4.4), item(16.5, 3.4, undefined, 3.2, shutter('#7f9bb0'), { deep: 0.15 })],
    right: side(3, 21, 5.5),
    back: [item(4.5, 1, undefined, 2.1, flushDoors(1, door))],
  })
  shed(k, s, {
    ring: [[7.3, 0], [12.67, 0], [12.1, 12.89], [6.82, 12.57]],
    eaves: 5.8,
    ridge: 7.1,
    clad: true,
    hide: [3],
    front: [item(2.75, 3.2, undefined, 3.4, shutter('#7f9bb0'), { deep: 0.2 })],
    right: [item(3.5, 2.2, 3.4, 4.6, works), item(8.5, 2.2, 3.4, 4.6, works)],
    back: [item(2.6, 1, undefined, 2.1, flushDoors(1, door))],
  })
  k.box(6.95, 0.62, 0.07, 0.28, 1.3, 0.14, '#8b7a68')
}

export default {
  id: warehouseId,
  name: 'Mackay’s metals warehouse, New Street',
  view: [1402.4, -350.6, 1409.4, -358.2, 4],
  mass: (k, b) => {
    onFront(k, b, 0, (s) => sheds(k, s))
    if (k.scope === 'district') {
      const [p, q] = b.points,
        w = Math.hypot(q[0] - p[0], q[1] - p[1])
      const [x, z, yaw] = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, Math.atan2(p[1] - q[1], q[0] - p[0])]
      k.at(x, 0, z, yaw, () => terrain(k, () => shopPaving(k, b.id, { a: p, b: q, w, h: 5.8, x, z, yaw })))
    }
    return true
  },
} satisfies BuildingDetail
