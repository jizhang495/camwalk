import type { Vec2 } from '../../geo'
import { downpipe, ground, side, type Item } from '../regional/catharineParts'
import { door, lights, onFront, sill } from '../regional/gwydirParts'
import { coat, face, type Point } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// Flat-roofed offices at the head of the yard, east of the gateway beside 235 Mill
// Road. No photograph was found. The survey of December 2019 shows two levels: 4 m for the
// square block and 3 m for the splayed part in front of it. The brick, the windows and
// the door are estimates.
const brick = coat('brick:#a08368'),
  felt = coat('felt:#707376')
const block = 4,
  low = 3
const bands: [number, typeof brick][] = [[99, brick]]

const office = (mid: number, w: number, top = 2.35): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  low: 0.95,
  top,
  deep: 0.1,
  paint: (k, o) => {
    lights(k, o, {
      frame: '#ecece7',
      parts: Math.max(2, Math.round(w / 0.8)),
      transom: o.top - 0.4,
      glass: 'glass:#55656b',
    })
    sill(k, o, '#b9b3a5', 0.06, 0.08, 0.06)
  },
})
const entry = (mid: number): Item => ({
  from: mid - 0.52,
  to: mid + 0.52,
  top: 2.35,
  deep: 0.14,
  paint: (k, o) => {
    door(k, o, { paint: '#3d5a66', frame: '#ecece7', over: 0.32, kind: 'plain', step: false })
    k.box(o.x, o.low - 0.065, 0.02 - o.deep / 2, o.w + 0.12, 0.16, o.deep + 0.22, '#a9a397')
    // Flat hood over the door.
    k.box(o.x, o.top + 0.12, 0.34, 1.5, 0.1, 0.72, '#e4e3dc')
  },
})

export default {
  id: 'w1445747693',
  name: 'Yard offices behind 247 Mill Road',
  tenantUnverified: true,
  view: [2147.4, 752.2, 2155.4, 744.9, 1.7],
  mass: (k, b) => {
    onFront(k, b, 8, (s) => {
      const r = s.ring,
        items: Record<number, Item[]> = {
          2: [office(2.4, 1.6), office(5.7, 1.6)],
          3: [office(2.6, 1.6), office(5.9, 1.6)],
          5: [office(1.25, 1.5), entry(3.35)],
          8: [office(1.7, 1.9), office(4.4, 1.9), office(6.9, 1.4)],
        }
      const cap = (p: Vec2, q: Vec2, y: number) => {
        const n = Math.hypot(q[0] - p[0], q[1] - p[1]),
          yaw = Math.atan2(p[1] - q[1], q[0] - p[0])
        k.at(p[0], 0, p[1], yaw, () => k.box(n / 2, y - 0.09, 0.02, n + 0.08, 0.2, 0.08, '#e4e3dc'))
      }
      // The square block runs from corner 0 to corner 5 of the outline, the splayed part fills the rest.
      r.forEach((p, i) => {
        const q = r[(i + 1) % r.length],
          y = i < 5 ? block : low
        side(k, s, p, q, { tops: y, bands, items: items[i] })
        cap(p, q, y)
      })
      side(k, s, r[5], r[0], { tops: block, bands, base: low - 0.3 })
      cap(r[5], r[0], block)
      const top = (ring: Vec2[], y: number) => {
        const flat = ring.map(([x, z]): Point => [x, y, z]),
          uv = ring.map(([x, z]): Vec2 => [x, -z])
        face(k, flat, felt, uv)
      }
      top([r[0], r[5], r[4], r[3], r[2], r[1]].reverse(), block - 0.12)
      top([r[8], r[7], r[6], r[5], r[0]].reverse(), low - 0.12)
      const [a, c] = [r[2], r[4]],
        [x, z] = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]
      k.box(x, block + 0.05, z, 1.1, 0.36, 1.1, '#d8dad7')
      k.box(x, block + 0.25, z, 0.96, 0.06, 0.96, 'glass:#8ea0a5')
      k.box(x + 2, block + 0.3, z - 1.6, 0.8, 0.8, 0.5, '#b7bbba')
      downpipe(k, 0.2, s.grade(0.2, 0.1), low - 0.15, 0.08, '#c9ccca')
      ground(k, 0.016, 'asphalt:#8f8b86', [r[8][0], 0.02], [r[0][0], 0.02], [r[0][0], 1.6], [r[8][0], 1.6])
    })
    return true
  },
} satisfies BuildingDetail
