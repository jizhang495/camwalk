import type { Vec2 } from '../../geo'
import { both, brickwork, panel, reveals, steel, type Hole, type Point } from '../regional/jesusForumParts'
import { prism, slope } from '../regional/wesleyCourt'
import { above, rangeEdge } from '../regional/wesleyRanges'
import type { BuildingDetail } from './types'

// Squash courts and weights gym of Jesus College beside the hockey field. Only
// the corner towards the Forum is photographed: plain brown brick in blocks of
// three heights under thin copings, without windows.
// https://www.jesus.cam.ac.uk/articles/giving-old-building-new-lease-life (October 2020, right edge)
// The public laser survey of 2022 gives the heights. The door and the walls
// towards the field, the north and Park Street are estimates.
const brick = 'stock:#cdbfab',
  coping = 'portland:#b7ac99',
  felt = '#55585a'
const tall = 6.6,
  strip = 5.3,
  end = 4.95,
  /** Depth of the lower rooms on the field side, and the length of their lowest part. */
  deep = 2.5,
  short = 2.1,
  floor = 2.25

const model: BuildingDetail = {
  id: 'w86331874',
  name: 'Jesus College Squash Courts',
  view: [224.4, -564.2, 212, -564.4, 3],
  mass(k, site) {
    const p = site.points
    const side = (i: number, paint: (w: number, base: number, step: (x: number) => number) => void) =>
      rangeEdge(k, site, p[i], p[(i + 1) % p.length], paint, floor)
    const cap = (l: number, r: number, y: number) =>
      k.box((l + r) / 2, y + 0.03, -0.1, r - l + 0.08, 0.09, 0.32, coping)
    // Field side. The lowest block stands at the left, a white pipe marks the joint.
    side(5, (w, base) => {
      brickwork(k, 0, short, base, end, [], { tint: brick, foot: true })
      brickwork(k, short, w, base, strip, [], { tint: brick, foot: true })
      cap(0, short - 0.05, end)
      cap(short, w, strip)
      // The second block stands a few centimetres forward.
      k.box((short + w) / 2, (base + strip - 0.02) / 2, 0.005, w - short, strip - 0.02 - base, 0.06, brick)
      k.box(short, (end + strip) / 2, -deep / 2, 0.02, strip - end, deep, brick)
      k.cyl(short - 0.09, (base + 1.1) / 2, 0.07, 0.05, 0.05, 1.1 - base, '#8c8f90', 8)
      k.cyl(short - 0.09, 1.12, 0.07, 0.062, 0.062, 0.1, '#d6d5cf', 8)
      // Oval bulkhead lamp.
      k.cyl(short * 0.55, 2.35, 0.05, 0.14, 0.14, 0.1, '#33342f', 12, Math.PI / 2)
      k.ball(short * 0.55, 2.35, 0.1, 0.085, 0.11, 0.05, '#efe2b4')
    })
    side(4, (w, base, step) => {
      const x = w - 5,
        foot = step(x),
        door: Hole = { l: x - 0.5, r: x + 0.5, low: foot, high: foot + 2.12 }
      brickwork(k, 0, w - deep, base, tall, [door], { tint: brick, foot: true })
      brickwork(k, w - deep, w, base, end, [], { tint: brick, foot: true })
      cap(0, w - deep, tall)
      cap(w - deep, w, end)
      reveals(k, door, 0.14, brick)
      panel(k, x, foot + 1.06, -0.13, 1, 2.12, '#3c4a52')
      for (const s of both) k.box(x + s * 0.46, foot + 1.06, -0.1, 0.08, 2.12, 0.07, '#5c6a72')
      k.box(x, foot + 2.08, -0.1, 1, 0.08, 0.07, '#5c6a72')
      k.box(x + 0.32, foot + 1.02, -0.09, 0.03, 0.22, 0.06, steel)
    })
    side(6, (w, base) => {
      brickwork(k, 0, deep, base, strip, [], { tint: brick, foot: true })
      brickwork(k, deep, w, base, tall, [], { tint: brick, foot: true })
      cap(0, deep, strip)
      cap(deep, w, tall)
    })
    for (const i of [0, 1, 2, 3, 7])
      side(i, (w, base) => {
        brickwork(k, 0, w, base, tall, [], { tint: brick, foot: true })
        cap(0, w, tall)
      })
    above(
      k,
      site,
      () => {
        // Inner corners of the lower rooms, `deep` metres behind the field side.
        const [a, b] = [p[5], p[6]],
          w = Math.hypot(b[0] - a[0], b[1] - a[1]),
          [u, v] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
        const on = (along: number, back: number): Vec2 => [
          a[0] + u * along + v * back,
          a[1] + v * along - u * back,
        ]
        const lid = (points: Vec2[], y: number) => slope(k, felt, ...points.map(([x, z]): Point => [x, y, z]))
        const [s, n] = [on(0, deep), on(w, deep)]
        lid([a, on(short, 0), on(short, deep), s], end - 0.1)
        lid([on(short, 0), b, n, on(short, deep)], strip - 0.1)
        lid([p[4], s, n, p[7], p[0], p[3]], tall - 0.1)
        lid([p[0], p[1], p[2], p[3]], tall - 0.1)
        // Upper wall of the courts over the lower rooms.
        prism(k, [s, n, on(w, deep + 0.3), on(0, deep + 0.3)], end - 0.2, tall, brick)
        k.at((s[0] + n[0]) / 2, 0, (s[1] + n[1]) / 2, Math.atan2(s[1] - n[1], n[0] - s[0]), () =>
          k.box(0, tall + 0.03, -0.1, w + 0.06, 0.09, 0.32, coping)
        )
      },
      floor
    )
    return true
  },
}
export default model
